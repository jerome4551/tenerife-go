#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""El robot de los horarios rehace el solo los recorridos de las guaguas cuando TITSA los cambia (nota 136, 13 de
diciembre de 2026).

Jerome, el 13 de diciembre de 2026, al primer aviso del robot (la incidencia #5: con el GTFS del 12 de diciembre, la
385, la 904 y la 914 pasaban por paradas que no estaban en su recorrido de la app): «tener un bot que actualiza las
informaciones! Que si no siempre tendré que hacer las verificaciones»; y, a si el robot rehace tambien los recorridos:
«Sí, que los rehaga». Hasta ahora el robot solo avisaba (nota 128), y cada aviso era una nota que rehacia los
recorridos con tools/gtfs_recorridos.py y el GTFS, que Jerome tenia que mandar.

    python3 tools/robot_recorridos.py ZIP --estado E.json --informe F.md --nivel F [--lineas L.txt]
                                            lo del robot, despues de
                                            python3 tools/gtfs_horarios.py --bajar --guardar ZIP --estado E.json ...
    python3 tools/robot_recorridos.py --probar
                                            sus controles, sin red y sin GTFS (con pasos de mentira)

QUE HACE. Mira el estado que deja tools/gtfs_horarios.py con el GTFS de esta vuelta. Si una linea de frecuencia pasa
por paradas que no estan en su recorrido de la app (nota 128) o deja de pasar, o vuelve a pasar, por todo un sentido
(nota 127), rehace lo mismo que haria una nota, con las mismas herramientas y el mismo GTFS:

  1. los recorridos (python3 tools/gtfs_recorridos.py ZIP --escribir: las paradas de cada sentido, lo que tarda la
     guagua, el trazado, las paradas nuevas del catalogo...);
  2. por donde no pasa cada sentido (python3 tools/gtfs_horarios.py ZIP --rehacer-no-pasa);
  3. y otra vez los horarios, con los recorridos nuevos (python3 tools/gtfs_horarios.py ZIP --emitir), porque sus
     viajes y su «red» van por los indices de cada recorrido.

Y despues lo comprueba, como una nota antes de entregarse:

  · la red, con sus controles (node tools/verificar_red.js: los indices, los tiempos, por donde no pasa, los dos
    sentidos, los nombres, y lo que dicen las fichas y el asistente de las guaguas);
  · que con el mismo GTFS las dos herramientas ya no cambian nada (lo que acaba de escribir es lo que sale de el);
  · que los horarios son los que salen de ese GTFS con esos recorridos (python3 tools/gtfs_horarios.py ZIP --comprobar);
  · que en su informe nuevo ya no queda nada de esto que rehacer, y que no es una alarma;
  · y que no es un cambio grande: ninguna linea de frecuencia desaparece, ninguna se queda con menos de la mitad de
    sus paradas, y entre todas no cambian mas de una de cada cinco. Un cambio asi (una red nueva de TITSA) se mira en
    una nota;
  · y, ya con las cifras de la documentacion al dia, los datos de la app enteros, con el mismo control que la auditoria
    (node tools/auditar_datos.js: que cada parada este cerca del trazado de su linea, entre otras cosas; 24-12-2026).

Con menos de LABORABLES_MIN laborables que no sean festivos en lo cargado, no los rehace todavia (24 de diciembre de 2026):
la semana de Navidad de 2026 solo traia uno (el 24), y el recorrido que salia era el de los domingos (la 381 perdia
cinco paradas de La Longuera por las que pasa cada dia de diario). Y tampoco si los laborables no son mas de la mitad de los
dias cargados (25 de diciembre de 2026: del 25 al 3 de enero, cuatro de diez, y la 381 salia con paradas a 773 m de su
trazado; una semana corriente trae cinco de siete). Lo dice en su informe y los rehace en la vuelta en que TITSA cargue una
semana corriente.

Y con todo eso en orden, pone al dia las cifras de la red que dice la documentacion (las marquesinas, las paradas de
los recorridos, los puntos del trazado...: node tools/cifras_red.js --escribir, en README.md y AUDITORIA-FINAL.md), que
suben en el mismo commit (17 de diciembre de 2026; Jerome: «A pero verifica que el robot sea correcto»: el 16, con los
primeros recorridos rehechos, se quedaron viejas y la auditoria salio en rojo). Si no puede (una de sus frases no esta
una sola vez, o las lineas no cuadran), es un fallo como los de arriba.

Si todo sale bien, el robot sube los recorridos con los horarios, y su informe dice que lineas ha rehecho (y la
incidencia, si no queda nada mas, se cierra sola). Si algo falla, deja datos/titsa.js y datos/titsa-horarios.json como
los habia dejado tools/gtfs_horarios.py (los horarios de esta vuelta, con los recorridos de antes), y su informe dice
que no se ha podido y por que: entonces si hace falta una nota, como antes. README.md y AUDITORIA-FINAL.md, tambien
como estaban.

Lo que no rehace: las lineas de pocas salidas (sus horas van por los indices de su recorrido; tools/gtfs_recorridos.py
no las toca), los nombres de las lineas, las fichas y los textos de la app. Si un recorrido nuevo deja mal una ficha
(la parada de una guagua que la ficha nombra), verificar_red.js lo ve y el robot no lo sube.

En la app de las tiendas datos/titsa.js va dentro: los recorridos que rehaga el robot le llegan con la version
siguiente. Hasta entonces, para esas lineas, la app de las tiendas no usa lo del fichero de los horarios (su «red» ya
no es la de su recorrido, nota 128) y sigue con lo de dentro. En la web llegan al momento.

Nada se inventa: todo sale del GTFS de TITSA, con las herramientas de las notas 127 y 128."""
import datetime as dt, io, json, os, re, subprocess, sys, tempfile

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
QUEDAN_MIN = 0.5          # cada linea de frecuencia tiene que quedarse por lo menos con la mitad de sus paradas
CAMBIO_MAX = 0.2          # y entre todas, las paradas de sus recorridos no cambian en mas de una de cada cinco
LABORABLES_MIN = 3        # 24-12-2026: laborables que no son festivos que tiene que traer lo cargado para rehacerlos
ESPERA = 900              # segundos que puede tardar cada paso (con el GTFS de TITSA, unos 15 cada uno)
TITULO = 'TITSA: revisar los horarios de las guaguas'


def lee(ruta):
    return io.open(ruta, encoding='utf-8').read() if os.path.exists(ruta) else None


def escribe(ruta, texto):
    io.open(ruta, 'w', encoding='utf-8', newline='\n').write(texto)


def _G():
    """tools/gtfs_horarios.py (el de al lado de este), para leer datos/titsa.js como lo lee el robot."""
    if AQUI not in sys.path:
        sys.path.insert(0, AQUI)
    import gtfs_horarios   # noqa: E402
    return gtfs_horarios


def lineas_de(texto):
    """De un datos/titsa.js: {id: (numero, [paradas], frecuencia)} de cada linea, leidas como las lee el robot de los
    horarios (leer_red_app: cada bloque de TITSA_LINES, con sus comentarios delante)."""
    G, out = _G(), {}
    j = texto.find('const TITSA_LINES = [')
    if j < 0:
        return out
    lin = G.bloque(texto, texto.index('[', j))
    for m in re.finditer(r'\{(?:\s|/\*(?:[^*]|\*(?!/))*\*/|//[^\n]*\n)*id:"(bus-[^"]+)",\s*numero:"([^"]*)"', lin):
        trozo = G.bloque(lin, m.start())
        fr = re.search(r'\bfrecuencia:"([^"]*)"', trozo)
        pa = re.search(r'\bparadas:\[', trozo)
        out[m.group(1)] = (m.group(2), re.findall(r'"([^"]+)"', G.bloque(trozo, pa.end() - 1)) if pa else [], fr.group(1) if fr else '')
    return out


def frecuentes_de(lineas):
    """Las lineas de frecuencia con recorrido (las que rehace tools/gtfs_recorridos.py), de lo que da lineas_de."""
    G = _G()
    return {lid for lid, (num, ps, fr) in lineas.items() if ps and G.es_frecuencia(fr)}


def motivos_de(estado):
    """Lo que dice el estado de tools/gtfs_horarios.py que hay que rehacer, en frases."""
    out = []
    for lid, f in sorted((estado.get('faltan') or {}).items()):
        for sentido, ks in sorted(f.items(), reverse=True):
            out.append('la %s, en el sentido %s, pasa por %d parada%s que no está%s en su recorrido (%s)' % (
                lid.replace('bus-', ''), sentido, len(ks), '' if len(ks) == 1 else 's', '' if len(ks) == 1 else 'n', ', '.join(ks[:6]) + ('…' if len(ks) > 6 else '')))
    for lid, sentido, todas in estado.get('no_pasa_entero') or []:
        out.append('la %s, en el sentido %s, %s por todas sus paradas' % (lid.replace('bus-', ''), sentido, 'ya no pasa' if todas else 'vuelve a pasar'))
    return out


def pocos_laborables(estado):
    """Por que con lo que TITSA tiene cargado no se rehacen todavia los recorridos, o '' si se puede: tienen que ser
    LABORABLES_MIN laborables que no sean festivos, y mas de la mitad de los dias. Con menos, el recorrido que sale (el de
    la mayoria de los viajes de cada linea) es el de los domingos y los festivos."""
    lab = estado.get('laborables')
    if not isinstance(lab, int):
        return ''
    cuantos = '1 laborable que no es festivo' if lab == 1 else '%d laborables que no son festivos' % lab
    if lab < LABORABLES_MIN:
        return 'solo trae %s, y hacen falta %d' % (cuantos, LABORABLES_MIN)
    try:
        dias = (dt.date.fromisoformat(estado['hasta']) - dt.date.fromisoformat(estado['desde'])).days + 1
    except (KeyError, TypeError, ValueError):
        return ''
    return 'solo trae %s en %d días, y tienen que ser más de la mitad' % (cuantos, dias) if 2 * lab <= dias else ''


def comandos_de_verdad(zipf, tmp):
    """Los pasos y las comprobaciones, con las herramientas del repositorio."""
    py, t = sys.executable, os.path.join(RAIZ, 'tools')
    return {
        'pasos': [
            ('los recorridos (tools/gtfs_recorridos.py --escribir)', [py, '-I', os.path.join(t, 'gtfs_recorridos.py'), zipf, '--escribir']),
            ('por donde no pasa cada sentido (tools/gtfs_horarios.py --rehacer-no-pasa)', [py, '-I', os.path.join(t, 'gtfs_horarios.py'), zipf, '--rehacer-no-pasa']),
            ('los horarios, con los recorridos nuevos (tools/gtfs_horarios.py --emitir)',
             [py, '-I', os.path.join(t, 'gtfs_horarios.py'), zipf, '--emitir', '--informe', os.path.join(tmp, 'informe.md'),
              '--nivel', os.path.join(tmp, 'nivel'), '--estado', os.path.join(tmp, 'estado.json'), '--webs', os.path.join(tmp, 'webs.json')]),
        ],
        'red': ('la red (node tools/verificar_red.js)', ['node', os.path.join(t, 'verificar_red.js')]),
        'otra_vez': [
            ('los recorridos, otra vez con el mismo GTFS', [py, '-I', os.path.join(t, 'gtfs_recorridos.py'), zipf, '--escribir']),
            ('por donde no pasa, otra vez con el mismo GTFS', [py, '-I', os.path.join(t, 'gtfs_horarios.py'), zipf, '--rehacer-no-pasa']),
        ],
        'comprobar': ('los horarios, los que salen de ese GTFS (tools/gtfs_horarios.py --comprobar)',
                      [py, '-I', os.path.join(t, 'gtfs_horarios.py'), zipf, '--comprobar']),
        'cifras': ('las cifras de la red en la documentación (node tools/cifras_red.js --escribir)',
                   ['node', os.path.join(t, 'cifras_red.js'), '--escribir']),
        # el mismo control que la auditoria (24-12-2026): cada parada cerca de su trazado, entre otras cosas
        'datos': ('los datos de la app con los recorridos nuevos (node tools/auditar_datos.js)', ['node', os.path.join(t, 'auditar_datos.js')]),
        'informe': os.path.join(tmp, 'informe.md'), 'nivel': os.path.join(tmp, 'nivel'), 'estado': os.path.join(tmp, 'estado.json'),
    }


def correr(nombre, orden, registro):
    """Un paso: su salida al registro (y a la consola, que es el registro de la vuelta en Actions)."""
    print('── %s' % nombre)
    try:
        p = subprocess.run(orden, cwd=RAIZ, capture_output=True, text=True, timeout=ESPERA)
    except (OSError, subprocess.TimeoutExpired) as e:
        registro.append('%s: no se pudo correr (%s)' % (nombre, e))
        print('   no se pudo correr: %s' % e)
        return False
    salida = (p.stdout + p.stderr).strip()
    for x in salida.splitlines()[-40:]:
        print('   ' + x)
    if p.returncode != 0:
        registro.append('%s: salió con %d%s' % (nombre, p.returncode, (' (%s)' % por_que(salida)) if salida else ''))
        return False
    return True


MARCAS = re.compile(r'FALLO|ABORTADO|DISTINTO|ALARMA|Error|error:')


def por_que(salida):
    """De la salida de un paso que sale mal, lo que dice por que: sus renglones de fallo (FALLO de verificar_red.js,
    ABORTADO, DISTINTO, ALARMA, un error de Python), los tres primeros, y el ultimo renglon; sin ninguno, los tres
    ultimos. No solo los ultimos: con la nota 133, el control 13 de verificar_red.js ya no es el ultimo."""
    lineas = [x.strip() for x in salida.splitlines() if x.strip()]
    marcadas = [x for x in lineas if MARCAS.search(x)][:3]
    ult = (marcadas + [x for x in lineas[-1:] if x not in marcadas]) if marcadas else lineas[-3:]
    texto = ' | '.join(ult)
    return texto if len(texto) <= 600 else texto[:599] + '…'


def juzgar_cambio(antes, despues, frecuentes):
    """Que no sea un cambio grande. Devuelve (fallos, lineas cuyas paradas cambian)."""
    fallos, cambian = [], []
    viejas = {k: v[:2] for k, v in antes.items() if k in frecuentes}
    nuevas = {k: v[:2] for k, v in despues.items() if k in frecuentes and v[1]}
    for lid in sorted(set(viejas) - set(nuevas)):
        fallos.append('la %s ya no tiene recorrido' % viejas[lid][0])
    total_antes = total_cambia = 0
    for lid, (num, pv) in sorted(viejas.items()):
        if lid not in nuevas:
            continue
        pn = nuevas[lid][1]
        total_antes += len(pv)
        if pv != pn:
            cambian.append(num)
            quedan = len(set(pv) & set(pn)) / float(len(set(pv)) or 1)
            total_cambia += len(set(pv) ^ set(pn))
            if quedan < QUEDAN_MIN:
                fallos.append('la %s se queda con %d de sus %d paradas' % (num, len(set(pv) & set(pn)), len(set(pv))))
    if total_antes and total_cambia > CAMBIO_MAX * total_antes:
        fallos.append('cambian %d paradas de los recorridos de %d (más de una de cada cinco)' % (total_cambia, total_antes))
    return fallos, cambian


def ejecutar(av, comandos=None):
    """Lo del robot. Siempre sale 0 si ha podido leer su estado: lo que pase va a su informe y a su nivel."""
    def valor(op):
        return av[av.index(op) + 1] if op in av and av.index(op) + 1 < len(av) else None
    estado_f, informe_f, nivel_f, lineas_f = valor('--estado'), valor('--informe'), valor('--nivel'), valor('--lineas')
    valores = {estado_f, informe_f, nivel_f, lineas_f}
    zipf = next((x for x in av if not x.startswith('-') and x not in valores), None)
    if not (zipf and estado_f and informe_f and nivel_f):
        print(__doc__.split('\n\n')[2])
        return 2
    if lineas_f:
        escribe(lineas_f, '')
    try:
        estado = json.loads(lee(estado_f) or 'null')
    except ValueError:
        estado = None
    if not isinstance(estado, dict):
        print('sin el estado de tools/gtfs_horarios.py: no se rehace nada (el flujo ya avisa de que el programa se cayó)')
        return 0
    if estado.get('nivel') == 'alarma' or not estado.get('escrito'):
        print('con alarma, o sin los horarios de esta vuelta escritos, no se rehace nada')
        return 0
    motivos = motivos_de(estado)
    if not motivos:
        print('nada que rehacer: los recorridos de la app son los que dice el GTFS de esta vuelta')
        return 0
    # 24-12-2026: con pocos laborables normales cargados (la semana de Navidad: uno, un festivo y el fin de semana), el
    # recorrido que sale es el de los domingos: la 381 perdia cinco paradas de La Longuera por las que pasa cada dia de
    # diario. No se rehacen hasta que TITSA cargue una semana de verdad; esos dias, por donde no pasa cada linea lo dice el
    # horario (no_pasa)
    pocos = pocos_laborables(estado)
    if pocos:
        print('no se rehacen los recorridos: lo cargado (del %s al %s) %s: '
              'saldrian los de los domingos. Se mira en la vuelta en que TITSA cargue una semana corriente. Pendiente: %s'
              % (estado.get('desde'), estado.get('hasta'), pocos, '; '.join(motivos)))
        md = (lee(informe_f) or '').rstrip('\n')
        md += '\n\n## Los recorridos no se rehacen todavía\n\nLo que habría que rehacer:\n\n' + ''.join('- %s.\n' % m for m in motivos)
        md += ('\nLo que TITSA tiene cargado (del %s al %s) %s: saldrían '
               'los recorridos de los domingos y los festivos. El robot los rehace solo en la vuelta en que TITSA cargue una '
               'semana corriente; no hay que hacer nada. Los horarios de esta vuelta sí se ponen al día.\n'
               % (estado.get('desde'), estado.get('hasta'), pocos))
        escribe(informe_f, md)
        return 0
    print('hay que rehacer los recorridos: ' + '; '.join(motivos))
    titsa, horarios = os.path.join(RAIZ, 'datos', 'titsa.js'), os.path.join(RAIZ, 'datos', 'titsa-horarios.json')
    docs = [os.path.join(RAIZ, 'README.md'), os.path.join(RAIZ, 'AUDITORIA-FINAL.md')]
    copia = {titsa: lee(titsa), horarios: lee(horarios)}
    copia.update({f: lee(f) for f in docs})
    informe0, nivel0 = lee(informe_f) or '', (lee(nivel_f) or '').strip()
    fallos, cambian = [], []
    with tempfile.TemporaryDirectory() as tmp:
        # 24-12-2026: lo que el robot ya ha leido de titsa.com en esta vuelta, para no preguntarlo otra vez
        escribe(os.path.join(tmp, 'webs.json'), json.dumps(estado.get('webs') or {}))
        c = comandos(zipf, tmp) if comandos else comandos_de_verdad(zipf, tmp)
        try:
            for nombre, orden in c['pasos']:
                if not correr(nombre, orden, fallos):
                    break
            if not fallos:
                hecho = lee(titsa)
                correr(*c['red'], fallos)
                for nombre, orden in c['otra_vez']:
                    if correr(nombre, orden, fallos) and lee(titsa) != hecho:
                        fallos.append('%s: cambia datos/titsa.js otra vez (no es lo que sale del GTFS)' % nombre)
                        break
                correr(*c['comprobar'], fallos)
                try:
                    e2 = json.loads(lee(c['estado']) or 'null') or {}
                except ValueError:
                    e2 = {}
                n2 = (lee(c['nivel']) or '').strip()
                if not e2 or not n2:
                    fallos.append('los horarios con los recorridos nuevos no dejaron su informe')
                else:
                    if n2 == 'alarma':
                        fallos.append('los horarios con los recorridos nuevos dan alarma')
                    queda = motivos_de(e2)
                    if queda:
                        fallos.append('con los recorridos nuevos sigue habiendo que rehacer: ' + '; '.join(queda))
                antes = lineas_de(copia[titsa] or '')
                grande, cambian = juzgar_cambio(antes, lineas_de(lee(titsa) or ''), frecuentes_de(antes))
                fallos += grande
                if not fallos:
                    correr(*c['cifras'], fallos)
                if not fallos:
                    correr(*c['datos'], fallos)
        except Exception as e:   # noqa: BLE001 — que nada se quede a medias
            fallos.append('el robot de los recorridos se cayó: %s: %s' % (type(e).__name__, e))
        if fallos:
            for ruta, texto in copia.items():
                if texto is not None:
                    escribe(ruta, texto)
            nivel = 'aviso' if nivel0 in ('', 'en-orden') else nivel0
            md = re.sub(r'^# %s \([^)]*\)' % re.escape(TITULO), '# %s (%s)' % (TITULO, nivel), informe0.rstrip('\n'), count=1)
            md += '\n\n## Los recorridos no se han podido rehacer solos (nota 136)\n\n'
            md += 'Lo que había que rehacer:\n\n' + ''.join('- %s.\n' % m for m in motivos)
            md += '\nPor qué no se ha hecho:\n\n' + ''.join('- %s.\n' % f.rstrip('.') for f in fallos)
            md += ('\nSe ha dejado todo como estaba: los horarios de esta vuelta, con los recorridos de antes. Hay que '
                   'hacerlo en una nota, con este GTFS (python3 tools/gtfs_recorridos.py ZIP --escribir, y después '
                   'python3 tools/gtfs_horarios.py ZIP --rehacer-no-pasa).\n')
            escribe(informe_f, md)
            escribe(nivel_f, nivel + '\n')
            print('NO REHECHOS: ' + ' | '.join(fallos))
            return 0
        md = (lee(c['informe']) or '').rstrip('\n')
        nivel = n2
        md += '\n\n## Recorridos rehechos por el robot (nota 136)\n\n'
        md += 'Lo que había que rehacer:\n\n' + ''.join('- %s.\n' % m for m in motivos)
        md += ('\nRehechos con este GTFS, como en una nota (tools/gtfs_recorridos.py y tools/gtfs_horarios.py), y comprobados '
               '(tools/verificar_red.js, el mismo GTFS otra vez sin cambios, los horarios con --comprobar, y que no es un cambio '
               'grande). Líneas con paradas distintas en su recorrido: %s. Se suben con los horarios, y con las cifras de la red '
               'que dice la documentación, puestas al día (tools/cifras_red.js, en README.md y AUDITORIA-FINAL.md).\n'
               % (', '.join(cambian) if cambian else 'ninguna (solo por dónde no pasa cada sentido, o lo que tarda)'))
        escribe(informe_f, md + '\n')
        escribe(nivel_f, nivel + '\n')
        if lineas_f:
            escribe(lineas_f, ', '.join(cambian))
        print('REHECHOS: %s; nivel %s' % (', '.join(cambian) or 'sin cambios de paradas', nivel))
        return 0


# ───────────────────────────────────────────── sus controles, sin red ni GTFS

def probar():
    """Con un datos/titsa.js de mentira en una carpeta aparte y pasos de mentira (pequenos programas de Python que
    escriben lo que escribiria cada herramienta, o salen mal): cuando no hay que hacer nada, cuando sale bien, y cada
    manera de salir mal, que tiene que dejar los dos ficheros como estaban, letra por letra."""
    global RAIZ
    fallos = []

    def ok(c, txt):
        print(('  OK  ' if c else '  MAL ') + txt)
        if not c:
            fallos.append(txt)

    py = sys.executable
    linea = lambda lid, f, ps: ('  {\n    id:"%s", numero:"%s", nombre:"Prueba %s",\n    frecuencia:"%s",\n    paradas:[%s],\n  },'
                                % (lid, lid[4:], lid[4:], f, ','.join('"%s"' % p for p in ps)))
    red0 = 'const TITSA_LINES = [\n' + '\n'.join([
        linea('bus-901', '20 min', ['1', '2', '3', '4', '5', '6']),
        linea('bus-902', '30 min', ['7', '8', '9', '10']),
        linea('bus-903', 'L-V, 3 salidas/día', ['11', '12'])]) + '\n];\n'
    red1 = red0.replace('"4","5","6"', '"4","5","66"')                 # la 901 cambia una parada
    red_grande = red0.replace('"1","2","3","4","5","6"', '"1","21","31","41","51","61"')   # se queda con 1 de 6
    red_sin = red0.replace('    paradas:["7","8","9","10"],\n', '    paradas:[],\n')         # la 902 sin recorrido
    hor0 = '{"desde": "2099-01-05"}\n'
    hor1 = '{"desde": "2099-01-05", "rehecho": 1}\n'
    doc0 = ('# README\n\n2.516 marquesinas\n', '# AUDITORIA\n\n| Paradas | **6.506** |\n')
    doc1 = ('# README\n\n2.517 marquesinas\n', '# AUDITORIA\n\n| Paradas | **6.505** |\n')

    def pon(ruta, texto):
        return [py, '-c', 'import io,sys; io.open(sys.argv[1], "w", encoding="utf-8", newline="\\n").write(sys.argv[2])', ruta, texto]

    def comandos(red_nueva=red1, falla=None, otra_vez_cambia=False, nivel2='en-orden', estado2=None):
        def c(zipf, tmp):
            t, h = os.path.join(RAIZ, 'datos', 'titsa.js'), os.path.join(RAIZ, 'datos', 'titsa-horarios.json')
            rd, au = os.path.join(RAIZ, 'README.md'), os.path.join(RAIZ, 'AUDITORIA-FINAL.md')
            # las cifras: escribe las dos; la que sale mal escribe una y se cae (lo escrito tiene que volver a como estaba)
            cifras = [py, '-c', 'import io,sys\nfor r,x in zip(sys.argv[1:3], sys.argv[3:5]): io.open(r,"w",encoding="utf-8").write(x)\n'
                                'sys.exit(1 if sys.argv[5] == "mal" else 0)', rd, au, doc1[0], doc1[1], 'mal' if falla == 'cifras' else 'bien']
            mal = [py, '-c', 'import sys; print("mal"); sys.exit(1)']
            e2 = json.dumps(estado2 if estado2 is not None else {'nivel': nivel2, 'escrito': True, 'faltan': {}, 'no_pasa_entero': []})
            return {
                'pasos': [('recorridos', mal if falla == 'recorridos' else pon(t, red_nueva)),
                          ('no pasa', mal if falla == 'no pasa' else [py, '-c', 'pass']),
                          ('horarios', mal if falla == 'horarios' else [py, '-c', 'import io,sys\nfor r,x in zip(sys.argv[1::2], sys.argv[2::2]): io.open(r,"w",encoding="utf-8").write(x)',
                                                                       h, hor1, os.path.join(tmp, 'informe.md'), '# %s (%s)\n\n- nuevo\n' % (TITULO, nivel2),
                                                                       os.path.join(tmp, 'nivel'), nivel2 + '\n', os.path.join(tmp, 'estado.json'), e2])],
                'red': ('red', mal if falla == 'red' else [py, '-c', 'pass']),
                'otra_vez': [('otra vez', pon(t, red_nueva + '// otra\n') if otra_vez_cambia else [py, '-c', 'pass']),
                             ('no pasa otra vez', [py, '-c', 'pass'])],
                'comprobar': ('comprobar', mal if falla == 'comprobar' else [py, '-c', 'pass']),
                'cifras': ('cifras', cifras),
                'datos': ('datos', mal if falla == 'datos' else [py, '-c', 'pass']),
                'informe': os.path.join(tmp, 'informe.md'), 'nivel': os.path.join(tmp, 'nivel'), 'estado': os.path.join(tmp, 'estado.json'),
            }
        return c

    raiz0 = RAIZ
    try:
        for caso, estado, cmd, espera in [
            ('con alarma no hace nada', {'nivel': 'alarma', 'escrito': False, 'faltan': {'bus-901': {'1': ['66']}}}, comandos(), 'nada'),
            ('sin los horarios escritos no hace nada', {'nivel': 'aviso', 'escrito': False, 'faltan': {'bus-901': {'1': ['66']}}}, comandos(), 'nada'),
            ('con alarma no hace nada, aunque se hayan escrito (--forzar)', {'nivel': 'alarma', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}}, comandos(), 'nada'),
            ('sin nada que rehacer no hace nada', {'nivel': 'en-orden', 'escrito': True, 'faltan': {}, 'no_pasa_entero': []}, comandos(), 'nada'),
            ('una parada nueva: rehace y sube', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}}, comandos(), 'bien'),
            ('un sentido que deja de pasar: rehace', {'nivel': 'aviso', 'escrito': True, 'faltan': {}, 'no_pasa_entero': [['bus-902', -1, True]]},
             comandos(red_nueva=red0.replace('"9","10"', '"9","10"') + '// noPasa\n'), 'bien'),
            ('los recorridos salen mal', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}}, comandos(falla='recorridos'), 'mal'),
            ('el noPasa sale mal', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}}, comandos(falla='no pasa'), 'mal'),
            ('los horarios salen mal', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}}, comandos(falla='horarios'), 'mal'),
            ('la red sale mal (verificar_red.js)', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}}, comandos(falla='red'), 'mal'),
            ('con --comprobar no casa', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}}, comandos(falla='comprobar'), 'mal'),
            # con algo que rehacer, tools/gtfs_horarios.py ya da aviso; pero si dijera en-orden, sin rehacer tampoco se queda en orden
            ('aunque diga en-orden, si no se rehace', {'nivel': 'en-orden', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}}, comandos(falla='red'), 'mal'),
            ('otra vez con el mismo GTFS cambia', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}}, comandos(otra_vez_cambia=True), 'mal'),
            ('con los recorridos nuevos, alarma', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}}, comandos(nivel2='alarma'), 'mal'),
            ('con los recorridos nuevos sigue faltando', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}},
             comandos(estado2={'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['67']}}, 'no_pasa_entero': []}), 'mal'),
            ('un cambio grande: una linea con 1 de sus 6 paradas', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['21']}}},
             comandos(red_nueva=red_grande), 'mal'),
            ('una linea de frecuencia sin recorrido', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-902': {'1': ['11']}}},
             comandos(red_nueva=red_sin), 'mal'),
            ('un paso que no se puede correr', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}},
             lambda z, tmp: dict(comandos()(z, tmp), pasos=[('no existe', ['/no/existe/programa'])]), 'mal'),
            ('las cifras de la documentación salen mal (escriben una y se caen)', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}},
             comandos(falla='cifras'), 'mal'),
            ('los datos de la app salen mal: una parada lejos de su trazado (auditar_datos.js)', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}},
             comandos(falla='datos'), 'mal'),
            ('con dos laborables cargados (la semana de Navidad) no se rehace', {'nivel': 'aviso', 'escrito': True, 'laborables': 2, 'faltan': {'bus-901': {'1': ['66']}}}, comandos(), 'luego'),
            ('con uno solo', {'nivel': 'aviso', 'escrito': True, 'laborables': 1, 'faltan': {'bus-901': {'1': ['66']}}}, comandos(), 'luego'),
            ('con tres, una parada nueva: rehace y sube', {'nivel': 'aviso', 'escrito': True, 'laborables': 3, 'faltan': {'bus-901': {'1': ['66']}}}, comandos(), 'bien'),
            ('con cuatro laborables de diez días (del 25-12 al 3-1) no se rehace', {'nivel': 'aviso', 'escrito': True, 'laborables': 4, 'desde': '2026-12-25', 'hasta': '2027-01-03',
                                                                                  'faltan': {'bus-901': {'1': ['66']}}}, comandos(), 'luego'),
            ('con cuatro de siete (una semana con un festivo), una parada nueva: rehace y sube', {'nivel': 'aviso', 'escrito': True, 'laborables': 4, 'desde': '2027-01-04', 'hasta': '2027-01-10',
                                                                                                  'faltan': {'bus-901': {'1': ['66']}}}, comandos(), 'bien'),
            ('sin el paso de los datos de la app', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}},
             lambda z, tmp: {k: v for k, v in comandos()(z, tmp).items() if k != 'datos'}, 'mal'),
            ('sin el paso de las cifras', {'nivel': 'aviso', 'escrito': True, 'faltan': {'bus-901': {'1': ['66']}}},
             lambda z, tmp: {k: v for k, v in comandos()(z, tmp).items() if k != 'cifras'}, 'mal'),
        ]:
            with tempfile.TemporaryDirectory() as d:
                os.makedirs(os.path.join(d, 'datos'))
                RAIZ = d
                escribe(os.path.join(d, 'datos', 'titsa.js'), red0)
                escribe(os.path.join(d, 'datos', 'titsa-horarios.json'), hor0)
                escribe(os.path.join(d, 'README.md'), doc0[0])
                escribe(os.path.join(d, 'AUDITORIA-FINAL.md'), doc0[1])
                inf, niv, est, lin = (os.path.join(d, x) for x in ('informe.md', 'nivel', 'estado.json', 'lineas.txt'))
                escribe(inf, '# %s (%s)\n\n- lo de esta vuelta\n' % (TITULO, estado['nivel']))
                escribe(niv, estado['nivel'] + '\n')
                escribe(est, json.dumps(estado))
                rc = ejecutar(['g.zip', '--estado', est, '--informe', inf, '--nivel', niv, '--lineas', lin], comandos=cmd)
                t, h, md, n, ls = (lee(os.path.join(d, 'datos', 'titsa.js')), lee(os.path.join(d, 'datos', 'titsa-horarios.json')),
                                   lee(inf), (lee(niv) or '').strip(), lee(lin))
                dc = (lee(os.path.join(d, 'README.md')), lee(os.path.join(d, 'AUDITORIA-FINAL.md')))
                if espera == 'nada':
                    ok(rc == 0 and t == red0 and h == hor0 and dc == doc0 and md.endswith('- lo de esta vuelta\n') and n == estado['nivel'] and ls == '',
                       caso + ': los dos ficheros, la documentación, el informe y el nivel, como estaban')
                elif espera == 'luego':
                    ok(rc == 0 and t == red0 and h == hor0 and dc == doc0 and '- lo de esta vuelta\n\n## Los recorridos no se rehacen todavía' in md
                       and {1: 'solo trae 1 laborable que no es festivo, y hacen falta 3', 2: 'solo trae 2 laborables que no son festivos, y hacen falta 3',
                            4: '(del 2026-12-25 al 2027-01-03) solo trae 4 laborables que no son festivos en 10 días, y tienen que ser más de la mitad'}[estado['laborables']] in md and 'pasa por 1 parada que no está' in md
                       and n == estado['nivel'] and ls == '',
                       caso + ': los ficheros y el nivel, como estaban, y el informe dice por qué y cuándo')
                elif espera == 'bien':
                    ok(rc == 0 and t != red0 and h == hor1 and dc == doc1 and '## Recorridos rehechos por el robot (nota 136)' in md and '- nuevo' in md
                       and 'tools/cifras_red.js' in md and n == 'en-orden' and md.startswith('# %s (en-orden)' % TITULO),
                       caso + ': escritos, con las cifras de la documentación al día, su informe y el nivel nuevo')
                    if 'parada nueva' in caso:
                        ok(ls == '901' and 'Líneas con paradas distintas en su recorrido: 901.' in md and 'la 901, en el sentido 1, pasa por 1 parada que no está en su recorrido (66)' in md,
                           caso + ': dice que la 901 tiene paradas distintas, y por qué se rehizo')
                    else:
                        ok(ls == '' and 'ninguna (solo por dónde no pasa cada sentido, o lo que tarda)' in md and 'la 902, en el sentido -1, ya no pasa por todas sus paradas' in md,
                           caso + ': ninguna linea con paradas distintas, y por qué se rehizo')
                else:
                    ok(rc == 0 and t == red0 and h == hor0 and dc == doc0 and '## Los recorridos no se han podido rehacer solos (nota 136)' in md
                       and md.startswith('# %s (aviso)' % TITULO) and '- lo de esta vuelta' in md and n == 'aviso' and ls == '',
                       caso + ': los dos ficheros y la documentación como estaban, letra por letra, y un aviso que dice por qué')
        # el nivel de antes, si era peor que aviso, se queda (no hay otro peor sin ser alarma, pero que no lo baje)
        ok(motivos_de({'faltan': {'bus-904': {'1': ['a', 'b'], '-1': ['c']}}, 'no_pasa_entero': [['bus-385', 1, False]]}) ==
           ['la 904, en el sentido 1, pasa por 2 paradas que no están en su recorrido (a, b)',
            'la 904, en el sentido -1, pasa por 1 parada que no está en su recorrido (c)',
            'la 385, en el sentido 1, vuelve a pasar por todas sus paradas'], 'motivos_de: las frases de lo que hay que rehacer')
        RAIZ, reg = raiz0, []          # correr() corre en RAIZ; la carpeta del ultimo caso ya no existe
        sal_red = '  OK     12 · uno\n  FALLO  13 · la ficha del Parque\n' + ''.join('  OK     %d · otro\n' % k for k in range(14, 30)) + '\n1 CONTROL(ES) FALLIDO(S)\n'
        correr('red', [py, '-c', 'import sys; sys.stdout.write(sys.argv[1]); sys.exit(1)', sal_red], reg)
        correr('sin marcas', [py, '-c', 'import sys; print("a\\nb\\nc\\nd"); sys.exit(2)'], reg)
        correr('se cae', [py, '-c', 'raise RuntimeError("roto")'], reg)
        ok(reg[0] == 'red: salió con 1 (FALLO  13 · la ficha del Parque | 1 CONTROL(ES) FALLIDO(S))' and reg[1] == 'sin marcas: salió con 2 (b | c | d)'
           and reg[2].startswith('se cae: salió con 1 (') and reg[2].endswith('RuntimeError: roto)') and por_que('x' * 700).endswith('…') and len(por_que('x' * 700)) == 600,
           'por_que: el renglón del control que falla aunque no sea el último (con la 133, el 13 va antes del 14 y el 15), o los tres últimos; el error de Python')
        ok(juzgar_cambio({'bus-1': ('1', list('abcdefghij'))}, {'bus-1': ('1', list('abcdefghiX'))}, {'bus-1'}) == ([], ['1']),
           'juzgar_cambio: una parada de diez, se rehace')
        ok('la 1 se queda con 1 de sus 4 paradas' in juzgar_cambio({'bus-1': ('1', list('abcd'))}, {'bus-1': ('1', list('aXYZ'))}, {'bus-1'})[0],
           'juzgar_cambio: con menos de la mitad de sus paradas, no')
        L = {'bus-%d' % k: (str(k), [str(k * 100 + j) for j in range(10)]) for k in range(10)}
        M = {k: (n, ps[:8] + ['x' + k, 'y' + k]) for k, (n, ps) in L.items()}
        ok(any('más de una de cada cinco' in f for f in juzgar_cambio(L, M, set(L))[0]), 'juzgar_cambio: 40 de 100 paradas cambian entre todas, no')
        ok(lineas_de(red0) == {'bus-901': ('901', list('123456'), '20 min'), 'bus-902': ('902', ['7', '8', '9', '10'], '30 min'),
                               'bus-903': ('903', ['11', '12'], 'L-V, 3 salidas/día')} and frecuentes_de(lineas_de(red0)) == {'bus-901', 'bus-902'},
           'lineas_de: las lineas de datos/titsa.js con su numero, sus paradas y su frecuencia; frecuentes_de, la 901 y la 902')
        RAIZ = raiz0
        lv = lineas_de(lee(os.path.join(RAIZ, 'datos', 'titsa.js')) or '')
        G = _G()
        lr = G.leer_red_app()[0]
        ok(len(lv) == len(lr) and all(lv[l['id']][:2] == (l['numero'], l['paradas']) for l in lr),
           'lineas_de, con el datos/titsa.js de verdad: las %d lineas, con su numero y sus paradas, como las lee el robot de los horarios' % len(lv))
        fr = frecuentes_de(lv)
        ok(fr == {l['id'] for l in lr if l['paradas'] and G.es_frecuencia(l['frecuencia'])} and {'bus-385', 'bus-904', 'bus-914'} <= fr and 'bus-468' not in fr,
           'frecuentes_de, con el de verdad: %d lineas de frecuencia con recorrido, entre ellas la 385, la 904 y la 914, y no la 468' % len(fr))
    finally:
        RAIZ = raiz0
    print('RESULTADO: %s' % ('todo bien' if not fallos else '%d fallo(s)' % len(fallos)))
    return 1 if fallos else 0


def main():
    a = sys.argv[1:]
    if '--probar' in a:
        return probar()
    return ejecutar(a)


if __name__ == '__main__':
    sys.exit(main())
