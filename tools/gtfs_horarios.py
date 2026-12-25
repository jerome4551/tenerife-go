#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Los horarios de las lineas de pocas salidas, parada por parada, del GTFS oficial de TITSA:
datos/titsa-horarios.json.

Nota 122 (8 de diciembre de 2026; Jerome, sobre las lineas de horario fijo de la nota 121: «verifica los horarios
exacto para estar preciso»). Las lineas cuya «frecuencia» en datos/titsa.js no es una frecuencia (no dice «cada N min»
ni «N h»: «09:30 · vuelta 16:00», «6 salidas · solo laborables», «Madrugada», «Continua»…) llevan sus salidas de
verdad: cada viaje del GTFS, con la hora a la que pasa por cada parada de su recorrido en la app. Con eso la app
espera hasta la salida de verdad y dice a que hora sale. Fuera de las fechas del fichero, la app sigue como antes.

Solo las fechas del horario completo, con la regla de tools/vigia_titsa.py: el GTFS de TITSA trae meses por delante,
pero a partir de un dia le faltan lineas de todos los dias (en el del 8 de diciembre de 2026, del 22 de diciembre en
adelante: 4.022 viajes cada laborable, el dia de Navidad tambien, y las madrugadas desaparecen), y lo que viene despues
no esta entero. Desde el 24 de diciembre de 2026 se mira que esten las lineas de cada dia (horario_cargado), no cuantos
viajes trae: contando viajes, un viernes festivo parecia un dia a medio cargar, y la Navidad de 2026 se quedo fuera. Por eso el fichero hay que rehacerlo con cada GTFS nuevo: lo hace el robot de
.github/workflows/horarios-titsa.yml, todos los dias (hasta el 15 de diciembre de 2026, los lunes y los jueves).

Como casa cada viaje con su linea: por el numero (route_short_name, sin ceros delante) y por sus paradas. Cada stop_id
del viaje pasa a su clave de TITSA_PARADAS (la clave o una de las de su campo «s», la parada de enfrente) o, si esa no
esta en el recorrido de la linea en la app, a la parada del recorrido que tenga a menos de 120 m (la de enfrente que
no es su pareja); el viaje va en el sentido del recorrido (+1) o al reves (-1) segun el orden en que pasa por ellas.
Un viaje entra con las paradas que comparte con el recorrido, si son dos o mas: a esas pasa a esas horas. Si dos lineas
de la app tuvieran el mismo numero (una de dia y otra de madrugada), los viajes que salen entre las 22:00 y las 06:59
serian de la de madrugada, y los demas de la otra.

Las horas son las del GTFS, parada por parada. Las salidas de cabecera son las de la web de TITSA; en las paradas de
paso la web da a veces otras (el 8 de diciembre de 2026: la 342 de vuelta por el Parador, 15:43 en el GTFS y 16:00 en
la web; la 325 por Icod, 09:37 y 09:25). Por eso la app pide estar en la parada unos minutos antes.

Uso:
  python3 tools/gtfs_horarios.py ZIP                  informe; no escribe nada
  python3 tools/gtfs_horarios.py ZIP --emitir         escribe datos/titsa-horarios.json
  python3 tools/gtfs_horarios.py ZIP --comprobar      sale 1 si el de datos/ no es el que sale del ZIP
  python3 tools/gtfs_horarios.py --bajar --emitir --informe F.md --nivel F
                                                      lo del robot: baja el GTFS como el vigia (su certificado
                                                      intermedio y su robots.txt) y deja su informe y su nivel
          ... --guardar G.zip --estado E.json         y, para tools/robot_recorridos.py (nota 136), guarda el ZIP
                                                      que ha bajado y deja su estado: si hay recorridos que rehacer
  python3 tools/gtfs_horarios.py ZIP --rehacer-no-pasa
                                                      rehace el noPasa de las lineas de frecuencia en datos/titsa.js
                                                      con ese ZIP (nota 127): solo eso
  python3 tools/gtfs_horarios.py --probar             sus controles, sin red

Las frecuencias del panel (nota 125, 11 de diciembre de 2026; Jerome, a la pregunta 1 de la nota 124: «sí»): de cada
linea cuya frecuencia en datos/titsa.js es de salidas al dia («L-S, 3-11 salidas/día», nota 124), la frase de su
horario, con la misma regla, va en «frecuencias», y el panel de guaguas ensena esa dentro de las fechas del fichero
(fuera de ellas, o sin el fichero, la de datos/titsa.js). Solo con un horario completo de 7 dias o mas, y solo las
frases que la app sabe decir en sus once idiomas (de todos los dias, «L-V», «L-S» o «S-D y festivos»).

Nota 127 (11 de diciembre de 2026; Jerome, a las preguntas de la nota 125: «Si a las 3 arréglalo»). Dos cosas mas en
el fichero: «festivos», los dias de lunes a viernes del horario completo con menos de tres cuartos de los viajes de un
laborable (la regla de la nota 124), para que la app aplique las notas de TITSA de los laborables solo esos dias; y
«no_pasa», de cada linea de frecuencia y sentido, las paradas de su recorrido por las que no pasa ni la mitad de sus
guaguas (no_pasa: muchas vuelven por otras calles), que la app no ofrece en esas fechas. Fuera de ellas, o sin el
fichero, la app usa el noPasa de datos/titsa.js, que es el de un GTFS anterior: el robot lo compara con el del GTFS
nuevo y lo dice en su informe, y avisa si una linea deja de pasar por todo un sentido, o vuelve a pasar (entonces hay
que rehacerlo: --rehacer-no-pasa).

Las lineas que TITSA no da (24 de diciembre de 2026; Jerome: «este robot debe verificar por el mismo»). Lo que no sale
en las fechas del horario va en «sin_viajes», tambien de las lineas de pocas salidas y de las que ya no estan en el GTFS;
y de estas, el robot lee su pagina de titsa.com (mirar_web): si es de dias lectivos (las lanzaderas de la universidad),
va en el informe y no es un aviso. «sin_ruta»: las lineas de la app que el GTFS no trae en ninguna de sus fechas, que
llegan a meses vista: la app tampoco las ofrece pasado el horario del fichero (Jerome, el 24-12-2026, de la 475:
«Déjala con «Hoy no sale» hasta que TITSA lo confirme»), y si TITSA las repone, vuelven solas en la vuelta siguiente.
«festivos_oficiales»: los festivos de Tenerife que vienen
(tools/datos/festivos-tenerife.json), para la app fuera de las fechas del fichero.

El nivel: «en-orden»; «aviso» si el horario completo se acaba en menos de 2 dias (TITSA carga por semanas; hasta el 24 de
diciembre de 2026, 7), si una linea de pocas salidas que TITSA da se queda sin horario (menos si es TITSA quien no pone
sus horas de paso), si se acaban los festivos oficiales, si una hora que dice la frecuencia de una linea en datos/titsa.js («09:30 · vuelta 16:00») ya no es
la salida de ningun viaje suyo, si
la frecuencia de salidas al dia de una linea no casa con el horario nuevo y su frase no se puede escribir (unos dias
que el panel no sabe decir: el panel ensena entonces la de datos/titsa.js, que hay que cambiar a mano, en los once
idiomas), o si una linea de frecuencia deja de pasar por todo un sentido, o vuelve a pasar, y el noPasa de
datos/titsa.js aun no lo dice (nota 127), o si el GTFS tiene una linea con viajes en el horario completo que la app no
tiene, o la app una que el GTFS ya no tiene y cuya pagina no dice que es de dias lectivos (lineas_del_gtfs, 19 de
diciembre de 2026; una que la app tiene «fuera de servicio», con fueraDeServicio, no cuenta: ya no la ofrece), o si una de esas lleva mas de FUERA_DIAS dias sin que nadie
mire su fuente (avisos_fuera); «alarma» si no se pudo bajar o leer el GTFS, si el horario completo ya se
acabo, si TITSA no tiene cargado ni el primer dia, o si el fichero nuevo perderia mas de 2 lineas que TITSA si da, o la
mitad de los viajes de los dias que estan en los dos. Con alarma no se escribe
nada (salvo con --forzar) y sale 1; ABORTADO (el ZIP sin sus ficheros, datos/titsa.js que no se lee entero, ninguna
linea) es alarma y sale 2.
"""
import csv, datetime as dt, hashlib, io, json, os, re, sys, time, zipfile
from collections import defaultdict

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import vigia_titsa                          # noqa: E402
from vigia_titsa import horario_completo, SinAcceso, UMBRAL_COMPLETO   # la misma regla del horario completo que el vigia  # noqa: E402

SALIDA = os.path.join(RAIZ, 'datos', 'titsa-horarios.json')
CASA_MIN = 2              # paradas de un viaje que tienen que estar en el recorrido de la app, en su orden, para que
                          # entre: con dos, se puede subir en una y bajar en la otra. Un viaje que va por otro camino
                          # en parte (la 104 de madrugada por la carretera general de Santa Ursula, que el recorrido de
                          # la app no lleva) entra con las paradas que si comparte: a esas pasa a esas horas.
CERCA = 120               # metros: una parada del viaje que no es del recorrido cuenta como la del recorrido mas
                          # cercana si esta a menos de esto (la de enfrente, en la vuelta, si no es su pareja en «s»)
MISMO_NOMBRE = 300        # metros (nota 127): para las paradas por las que no pasa una linea de frecuencia, una parada
                          # de la app que no es del recorrido cuenta tambien como la del recorrido que se llama igual,
                          # si esta a menos de esto: la de enfrente en la autopista o en una avenida ancha, u otra
                          # darsena del mismo intercambiador
MINORITARIO = 0.10        # nota 128: un sentido de una linea de frecuencia con menos de esto de sus viajes-dia no es de
                          # frecuencia en ese sentido: no pasa por ninguna parada (la 934: 13 de 792, al reves)
UMBRAL_NO_PASA = 0.5      # nota 127: una parada del recorrido de una linea de frecuencia por la que, en un sentido, no
                          # pasa ni la mitad de sus guaguas, no se ofrece en ese sentido
SIN_HORAS_MIN = 3         # 19-12-2026: un viaje de tres paradas o mas con la misma hora en todas no trae sus horas de paso
SIN_HORAS = 'TITSA no da sus horas de paso'   # el motivo de una linea cuyos viajes no traen sus horas (24-12-2026: no es un aviso)
NOCHE = (22 * 60, 7 * 60)  # de las 22:00 a las 06:59: viajes de la linea de madrugada, si hay dos con el numero
HUECO = 120               # nota 139: minutos; dos salidas seguidas de un sentido de una linea de frecuencia mas separadas
                          # que esto son de dos ventanas de servicio distintas: en el hueco, la linea no esta en servicio
AVISO_DIAS = 2            # 24-12-2026: TITSA carga su horario por semanas, el viernes o el sabado hasta el domingo o el lunes
                          # de despues; si lo cargado llega a menos de dos dias vista, aviso (hasta entonces, siete: avisaba
                          # casi todos los dias, y lo importante se perdia entre los avisos)
FESTIVOS_DIAS = 60        # los festivos oficiales (tools/datos/festivos-tenerife.json) se acaban en menos de esto: aviso
VENTANA_FRASES = 7        # dias del horario completo para escribir las frecuencias del panel (nota 125): con menos,
                          # puede faltar un sabado o un domingo, y diria «L-V» de una linea que sale todos los dias
PIERDE_LINEAS = 2         # un fichero nuevo con mas de 2 lineas menos que el de ahora no se escribe (alarma)
PIERDE_VIAJES = 0.5       # ni uno con menos de la mitad de sus viajes
TITULO_INCIDENCIA = 'TITSA: revisar los horarios de las guaguas'
FLUJO = os.path.join(RAIZ, '.github', 'workflows', 'horarios-titsa.yml')


def num_linea(s):
    """«054» y «54» son la misma linea."""
    s = (s or '').strip()
    return s.lstrip('0') or s


def metros(a, b):
    import math
    x = (b[1] - a[1]) * 111320 * math.cos(math.radians((a[0] + b[0]) / 2))
    y = (b[0] - a[0]) * 110540
    return (x * x + y * y) ** 0.5


def nombre_normal(n):
    """«San Nicolás» y «San Nicolas», «TF 47 - Playa Paraiso» y «TF-47 Playa Paraíso»: el mismo nombre."""
    import unicodedata
    n = unicodedata.normalize('NFKD', n or '').encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', ' ', n).strip()


def es_frecuencia(f):
    """Lo mismo que mira la app: «cada 30 min», «20-30 min», «1 h»… es una frecuencia; lo demas, no."""
    t = (f or '').lower()
    return bool(re.search(r'(\d+(?:[.,]\d+)?)\s*h\b', t) or re.search(r'\d+\s*min', t))


class Abortado(Exception):
    pass


def abortar(msg):
    raise Abortado(msg)


# ───────────────────────────────────────────── la red de la app (datos/titsa.js), sin ejecutar JS

def bloque(s, desde):
    """El texto de un [ … ] o { … } que empieza en «desde», saltando cadenas y comentarios."""
    abre = s[desde]
    cierra = {'[': ']', '{': '}'}[abre]
    d, q, k = 0, None, desde
    while k < len(s):
        c = s[k]
        if q:
            if c == '\\':
                k += 2
                continue
            if c == q:
                q = None
        elif c in '"\'`':
            q = c
        elif c == '/' and s[k + 1:k + 2] == '*':
            k = s.index('*/', k + 2) + 2
            continue
        elif c == '/' and s[k + 1:k + 2] == '/':
            k = s.index('\n', k)
            continue
        elif c == abre:
            d += 1
        elif c == cierra:
            d -= 1
            if d == 0:
                return s[desde:k + 1]
        k += 1
    abortar('un bloque de datos/titsa.js no se cierra')


def no_pasa_de(trozo, lid):
    """Nota 127: el noPasa del texto de una linea de datos/titsa.js, [(sentido, desde, hasta)], o None si no lleva; si
    no se lee entero, ABORTADO (lo compara el robot con el del GTFS)."""
    npm = re.search(r'\bnoPasa:\[', trozo)
    if not npm:
        return None
    npb = bloque(trozo, npm.end() - 1)
    out = [(int(a), int(b), int(c)) for a, b, c in re.findall(
        r'\{\s*sentido:(-?1),\s*desde:(\d+),\s*hasta:(\d+),\s*claves:\["[^"]+","[^"]+"\]\s*\}', npb)]
    if len(out) != len(re.findall(r'\bsentido:', npb)):
        abortar('leo %d tramos de %d en el noPasa de %s' % (len(out), len(re.findall(r'\bsentido:', npb)), lid))
    return out


# 19-12-2026: una linea que TITSA no da (la 948, de verano; la 369, por el corte de la TF-445) lleva en datos/titsa.js
# fueraDeServicio:{ fuente:"https://…", visto:"AAAA-MM-DD" }: la app no la ofrece en A→B. Pasados FUERA_DIAS dias desde
# «visto», el robot pide volver a mirar su fuente (los mismos dias que el vigia de los estados, tools/vigia_estados.py,
# da a los de los lugares): una linea que vuelve no se queda fuera de la app sin que nadie se entere
RE_FUERA = re.compile(r'\bfueraDeServicio:\{\s*fuente:"(https://[^"\s\\]+)",\s*visto:"(\d{4}-\d{2}-\d{2})"\s*\}')
FUERA_DIAS = 14


def fuera_de(trozo, lid):
    """El fueraDeServicio del texto de una linea de datos/titsa.js, {'fuente', 'visto'}, o None si no lleva; si no se
    lee entero (dos, una fuente que no es https, un «visto» que no es una fecha), ABORTADO."""
    n = len(re.findall(r'\bfueraDeServicio\s*:', trozo))
    if not n:
        return None
    m = RE_FUERA.search(trozo)
    if n != 1 or not m:
        abortar('no leo entero el fueraDeServicio de %s' % lid)
    try:
        dt.date.fromisoformat(m.group(2))
    except ValueError:
        abortar('el fueraDeServicio de %s: «visto» no es una fecha (%s)' % (lid, m.group(2)))
    return {'fuente': m.group(1), 'visto': m.group(2)}


def leer_red_app(nombres=None):
    """(lineas, alias, coords) de datos/titsa.js; con nombres (un dict), ademas el nombre de cada parada."""
    s = io.open(os.path.join(RAIZ, 'datos', 'titsa.js'), encoding='utf-8').read()
    # las paradas: cada clave y sus parejas (campo «s», la parada de enfrente)
    i = s.index('const TITSA_PARADAS = {')
    cat = bloque(s, s.index('{', i))
    alias, coords = {}, {}
    claves = 0
    for m in re.finditer(r'^\s*"([^"]+)":\s*\{([^\n]*)\}', cat, re.M):
        k = m.group(1)
        claves += 1
        alias[k] = k
        la, lo = re.search(r'\bla:\s*([-\d.]+)', m.group(2)), re.search(r'\blo:\s*([-\d.]+)', m.group(2))
        coords[k] = (float(la.group(1)), float(lo.group(1)))
        if nombres is not None:
            nm = re.search(r'\bn:"((?:[^"\\]|\\.)*)"', m.group(2))
            nombres[k] = nm.group(1) if nm else ''
        sm = re.search(r'\bs:\[([^\]]*)\]', m.group(2))
        for x in re.findall(r'"([^"]+)"', sm.group(1)) if sm else []:
            alias.setdefault(x, k)
    if claves != len(re.findall(r'\bla:', cat)) or claves < 1000:
        abortar('leo %d paradas de %d en TITSA_PARADAS' % (claves, len(re.findall(r'\bla:', cat))))
    # las lineas de guagua: id, numero, frecuencia y el recorrido (las claves de TITSA_PARADAS, en orden)
    j = s.index('const TITSA_LINES = [')
    lin = bloque(s, s.index('[', j))
    lineas = []
    # el comentario, hasta su primer «*/» y ni un caracter mas: con «/\*[\s\S]*?\*/» la expresion puede alargarlo,
    # al deshacer, por encima de una linea entera hasta el comentario de la siguiente, y esa linea se pierde
    for m in re.finditer(r'\{(?:\s|/\*(?:[^*]|\*(?!/))*\*/|//[^\n]*\n)*id:"(bus-[^"]+)",\s*numero:"([^"]*)"', lin):
        trozo = bloque(lin, m.start())
        fr = re.search(r'\bfrecuencia:"([^"]*)"', trozo)
        pa = re.search(r'\bparadas:\[', trozo)
        recorrido = re.findall(r'"([^"]+)"', bloque(trozo, pa.end() - 1)) if pa else []
        lineas.append({'id': m.group(1), 'numero': m.group(2), 'frecuencia': fr.group(1) if fr else '',
                       'paradas': recorrido, 'no_pasa': no_pasa_de(trozo, m.group(1)), 'fuera': fuera_de(trozo, m.group(1))})
    if len(lineas) != len(re.findall(r'\bid:"bus-', lin)) or len(lineas) < 100:
        abortar('leo %d lineas de guagua de %d' % (len(lineas), len(re.findall(r'\bid:"bus-', lin))))
    return lineas, alias, coords


# ───────────────────────────────────────────── el GTFS

def leer_csv(z, nombre, filtro=None):
    for n in z.namelist():
        if os.path.basename(n).lower() == nombre:
            with z.open(n) as f:
                txt = io.TextIOWrapper(f, encoding='utf-8-sig', newline='')
                return [r for r in csv.DictReader(txt) if filtro is None or filtro(r)]
    abortar('el ZIP no trae %s' % nombre)


def minutos(hhmmss):
    h, m, s = (int(x) for x in hhmmss.strip().split(':'))
    return h * 60 + m + (1 if s >= 30 else 0)


def casar(claves, recorrido, sentido):
    """Las paradas de un viaje (ya como claves de la app) por el recorrido, en un sentido: [(indice, i_del_viaje)].
    Cada parada del viaje va al siguiente indice del recorrido con esa clave (las circulares repiten parada)."""
    pos = defaultdict(list)
    for i, k in enumerate(recorrido):
        pos[k].append(i)
    out, ultimo = [], -1 if sentido > 0 else len(recorrido)
    for n, k in enumerate(claves):
        if k is None or k not in pos:
            continue
        cand = [i for i in pos[k] if (i > ultimo if sentido > 0 else i < ultimo)]
        if not cand:
            continue
        i = cand[0] if sentido > 0 else cand[-1]
        out.append((i, n))
        ultimo = i
    return out


# 19-12-2026: las paradas que el GTFS de TITSA pone a una linea y TITSA, en su web, no (la 2233, Pico Ingles, en la
# 673: su web y su aviso dicen Las Quinteras - Cruz del Carmen; Jerome: «Sí, quita el Pico del Inglés»). leer_gtfs
# quita esas filas de los viajes de esa linea al leer el GTFS: lo que lee de el cualquier herramienta (los horarios,
# los recorridos y su catalogo, las lineas nuevas) ya no las tiene, y nadie las vuelve a poner. Cada regla con sus
# fuentes; si una ya no quita nada, avisos_quitadas lo dice.
QUITADAS = os.path.join('tools', 'datos', 'paradas-quitadas.json')
QUITADA_CAMPOS = {'linea', 'parada', 'nombre', 'desde', 'fuentes', 'jerome'}


def leer_quitadas(raiz=None):
    """{(numero de linea, stop_id): regla} de tools/datos/paradas-quitadas.json. Entero o ABORTADO: sin el fichero, una
    regla sin fuentes, con un campo de mas o de menos, o dos veces la misma, no se sigue."""
    ruta = os.path.join(raiz or RAIZ, QUITADAS)
    try:
        d = json.load(io.open(ruta, encoding='utf-8'))
    except (OSError, ValueError) as e:
        abortar('no se puede leer %s: %s' % (QUITADAS, e))
    out = {}
    for q in d.get('quitar') if isinstance(d, dict) and isinstance(d.get('quitar'), list) else abortar('%s sin «quitar»' % QUITADAS):
        if not isinstance(q, dict) or set(q) != QUITADA_CAMPOS:
            abortar('%s: una regla con otros campos que %s' % (QUITADAS, ', '.join(sorted(QUITADA_CAMPOS))))
        if not (isinstance(q['linea'], str) and re.fullmatch(r'\d{1,3}', q['linea'])
                and isinstance(q['parada'], str) and re.fullmatch(r'\d+', q['parada'])):
            abortar('%s: una regla sin linea o sin parada (%r, %r)' % (QUITADAS, q.get('linea'), q.get('parada')))
        try:
            dt.date.fromisoformat(q['desde'])
        except (TypeError, ValueError):
            abortar('%s: la regla de la %s: «desde» no es una fecha' % (QUITADAS, q['linea']))
        if not (isinstance(q['fuentes'], list) and q['fuentes'] and all(isinstance(x, str) and x.strip() for x in q['fuentes'])
                and isinstance(q['nombre'], str) and q['nombre'].strip() and isinstance(q['jerome'], str) and q['jerome'].strip()):
            abortar('%s: la regla de la %s (%s): sin fuentes, sin nombre o sin quien lo decidio' % (QUITADAS, q['linea'], q['parada']))
        clave = (num_linea(q['linea']), q['parada'])
        if clave in out:
            abortar('%s: la regla de la %s y la %s, dos veces' % (QUITADAS, q['linea'], q['parada']))
        out[clave] = q
    return out


def leer_gtfs(fuente, lineas, alias, quitar=None):
    """fuente: la ruta del ZIP o el ZIP ya en memoria (io.BytesIO). quitar: las paradas quitadas (leer_quitadas; si no
    se da, las del repositorio)."""
    if quitar is None:
        quitar = leer_quitadas()
    try:
        z = zipfile.ZipFile(fuente)
    except zipfile.BadZipFile:
        abortar('lo que llega no es un ZIP')
    fijas = [l for l in lineas if not es_frecuencia(l['frecuencia'])]
    frecuentes = [l for l in lineas if es_frecuencia(l['frecuencia'])]
    por_numero = defaultdict(list)
    for l in lineas:
        por_numero[num_linea(l['numero'])].append(l)
    routes = leer_csv(z, 'routes.txt')
    rutas = defaultdict(list)
    nombre_ruta = {}
    for r in routes:
        rutas[num_linea(r['route_short_name'])].append(r['route_id'])
        nombre_ruta.setdefault(num_linea(r['route_short_name']), (r.get('route_long_name') or '').strip())
    # las de pocas salidas, para sus horarios; y las de frecuencia, para las paradas por las que no pasan (nota 127)
    queridas = {rid for l in lineas for rid in rutas.get(num_linea(l['numero']), [])}
    trips = leer_csv(z, 'trips.txt')
    todos_trips = len(trips)
    viajes_servicio = defaultdict(int)
    servicios_ruta = defaultdict(set)     # las lineas nuevas y las quitadas (lineas_del_gtfs): los dias de todas las rutas
    for t in trips:
        viajes_servicio[t['service_id']] += 1
        servicios_ruta[t['route_id']].add(t['service_id'])
    trips = {t['trip_id']: t for t in trips if t['route_id'] in queridas}
    paradas_gtfs = {r['stop_id'].strip(): (float(r['stop_lat']), float(r['stop_lon'])) for r in leer_csv(z, 'stops.txt')}
    st = defaultdict(list)
    num_ruta = {r['route_id']: num_linea(r['route_short_name']) for r in routes}
    quitadas = {k: 0 for k in quitar}
    enteros = defaultdict(list)     # los viajes a los que se quita alguna parada: todas sus filas, tambien las quitadas
    for r in leer_csv(z, 'stop_times.txt', lambda r: r['trip_id'] in trips):
        clave = (num_ruta.get(trips[r['trip_id']]['route_id']), r['stop_id'].strip())
        fila = (int(r['stop_sequence']), r['stop_id'].strip(), minutos(r['departure_time']))
        enteros[r['trip_id']].append(fila)
        if clave in quitadas:
            quitadas[clave] += 1
            continue
        st[r['trip_id']].append(fila)
    # solo los que han perdido alguna fila: si un viaje no trae sus horas de paso en el GTFS entero (todas sus paradas
    # con la misma hora), sigue sin traerlas aunque se le quite una (construir, SIN_HORAS_MIN): la vuelta de la 673 sin el
    # Pico Ingles se quedaba con dos paradas a la misma hora, y el robot le daba 0 minutos de Cruz del Carmen a Quinteras
    enteros = {tid: sorted(f) for tid, f in enteros.items() if len(f) != len(st.get(tid, ()))}
    fechas = defaultdict(set)
    dias = defaultdict(set)
    for r in leer_csv(z, 'calendar_dates.txt'):
        d = dt.date(int(r['date'][:4]), int(r['date'][4:6]), int(r['date'][6:]))
        if r['exception_type'] == '1':
            fechas[r['service_id']].add(d)
            dias[d].add(r['service_id'])
        elif r['exception_type'] == '2':
            fechas[r['service_id']].discard(d)
            dias[d].discard(r['service_id'])
    viajes_dia = {d: sum(viajes_servicio[s] for s in ss) for d, ss in dias.items() if ss}
    return {'z': z, 'fijas': fijas, 'frecuentes': frecuentes, 'por_numero': por_numero, 'rutas': rutas, 'trips': trips, 'st': st,
            'paradas_gtfs': paradas_gtfs, 'fechas': fechas, 'viajes_dia': viajes_dia, 'todos_trips': todos_trips,
            'servicios_ruta': servicios_ruta, 'nombre_ruta': nombre_ruta, 'quitadas': quitadas, 'reglas_quitadas': quitar,
            'enteros': enteros}


def es_noche(m):
    m %= 1440
    return m >= NOCHE[0] or m < NOCHE[1]


def claves_del_viaje(g, filas, en_rec):
    """Cada parada de un viaje (filas: (orden, stop_id, minutos)) como clave del recorrido de la linea (en_rec): la suya o
    la de la parada que la tiene de pareja en «s»; si esa no esta en el recorrido, la del recorrido a menos de CERCA
    metros; None si ninguna. Y cuantas han ido por cercania."""
    claves, cerca = [], 0
    for _, sid, _ in filas:
        k = g['alias'].get(sid)
        if k not in en_rec:
            k = None
            p = g['paradas_gtfs'].get(sid)
            if p:
                d, kk = min((metros(p, g['coords'][x]), x) for x in en_rec)
                if d <= CERCA:
                    k = kk
                    cerca += 1
        claves.append(k)
    return claves, cerca


def casar_mejor(claves, rec):
    """El sentido del viaje: el (1, el del recorrido; -1, al reves) en que mas paradas suyas casan, en orden; si empatan,
    el 1. (sentido, lo casado)."""
    mejor = None
    for sentido in (1, -1):
        c = casar(claves, rec, sentido)
        if mejor is None or len(c) > len(mejor[1]):
            mejor = (sentido, c)
    return mejor


def construir(g, desde, hasta):
    """Los viajes de cada linea de pocas salidas, entre desde y hasta (incluidos)."""
    n_dias = (hasta - desde).days + 1
    servicios, lineas, sin, informe = {}, {}, {}, {}
    for l in g['fijas']:
        rids = g['rutas'].get(num_linea(l['numero']), [])
        if not rids:
            sin[l['id']] = 'el GTFS no tiene ninguna ruta %s' % num_linea(l['numero'])
            continue
        hermanas = [x for x in g['por_numero'][num_linea(l['numero'])] if x['id'] != l['id']]
        noche = l['id'].endswith('N') or 'madrugada' in l['frecuencia'].lower()
        rec = l['paradas']
        en_rec = set(rec)
        inf = {'trips': 0, 'casan': 0, 'ida': 0, 'vuelta': 0, 'sin_casar': [], 'de_la_hermana': 0, 'fuera_de_fechas': 0,
               'por_cercania': 0, 'proporciones': [], 'sin_horas': 0}
        viajes, crudos = [], []
        for tid, t in g['trips'].items():
            if t['route_id'] not in rids:
                continue
            inf['trips'] += 1
            filas = sorted(g['st'][tid])
            if not filas:
                inf['sin_casar'].append((tid, 'sin paradas'))
                continue
            if hermanas and es_noche(filas[0][2]) != noche:
                inf['de_la_hermana'] += 1
                continue
            claves, cerca = claves_del_viaje(g, filas, en_rec)
            inf['por_cercania'] += cerca
            sentido, c = casar_mejor(claves, rec)
            utiles = sum(1 for k in claves if k is not None)
            inf['proporciones'].append(round(len(c) / len(filas), 2))
            if len(c) < CASA_MIN:
                inf['sin_casar'].append((tid, '%d de %d paradas en el recorrido (%d conocidas)' % (len(c), len(filas), utiles)))
                continue
            dentro = sorted(d for d in g['fechas'][t['service_id']] if desde <= d <= hasta)
            if not dentro:
                inf['fuera_de_fechas'] += 1
                continue
            mascara = ''.join('1' if (desde + dt.timedelta(days=k)) in g['fechas'][t['service_id']] else '0' for k in range(n_dias))
            # la hora en cada indice del recorrido, del primero al ultimo que toca, en su sentido
            horas = {i: filas[n][2] for i, n in c}
            i0, i1 = c[0][0], c[-1][0]
            idxs = range(i0, i1 + 1) if sentido > 0 else range(i0, i1 - 1, -1)
            cadena, prev = [], None
            for i in idxs:
                if i not in horas:
                    cadena.append('')
                    continue
                cadena.append(str(horas[i]) if prev is None else str(horas[i] - prev))
                prev = horas[i]
            crudos.append((sentido, mascara, i0, ','.join(cadena)))
            # sin horas de paso (19 de diciembre de 2026): TITSA da en el GTFS de las urbanas de Granadilla (401 a 405), la
            # 487 y la mitad de la 673 la hora de salida en todas sus paradas (el viaje de las 06:00 de la 401 «pasa» a las
            # 06:00 por sus 23 paradas; la web de TITSA dice que tarda 30 minutos). Esas horas no se dan: ver abajo
            entero = g.get('enteros', {}).get(tid, filas)     # con sus paradas quitadas, si se le quito alguna
            if len(entero) >= SIN_HORAS_MIN and len({m for _, _, m in entero}) == 1:
                inf['sin_horas'] += 1
            inf['casan'] += 1
            inf['ida' if sentido > 0 else 'vuelta'] += 1
        # el mismo viaje (mismo sentido, mismo primer indice, mismas horas) de servicios distintos, uno solo con los dias
        # de todos: TITSA repite cada viaje por periodo de servicio (la 348, siete veces en dos semanas)
        juntos = {}
        for sentido, mascara, i0, cad in crudos:
            k = (sentido, i0, cad)
            juntos[k] = mascara if k not in juntos else ''.join('1' if '1' in (x, y) else '0' for x, y in zip(juntos[k], mascara))
        for (sentido, i0, cad), mascara in juntos.items():
            viajes.append([sentido, servicios.setdefault(mascara, str(len(servicios))), i0, cad])
        inf['distintos'] = len(viajes)
        viajes.sort(key=lambda v: (v[0], int(v[3].split(',')[0]), v[1], v[2]))
        if viajes and inf['sin_horas']:
            # una linea con algun viaje sin horas de paso no lleva horario: con el de sus otros viajes, la app diria que la
            # linea no hace el sentido de esos (la 673 de vuelta), y con las de TITSA, que pasa por todas a la hora de
            # salida. Va a «sin_horario» (la app sigue con su estimacion, y el robot lo avisa cada dia) y sus viajes, a
            # «viajes_sin_horas» del informe: con ellos, la frase de su frecuencia (calcular). Cuando TITSA de sus horas
            # de paso, el robot le pone el horario solo.
            sin[l['id']] = (SIN_HORAS + ': %d de sus %d viajes llevan la hora de salida en todas sus paradas'
                            % (inf['sin_horas'], inf['casan']))
            inf['viajes_sin_horas'] = viajes
        elif viajes:
            lineas[l['id']] = viajes
        else:
            sin[l['id']] = 'ningun viaje casa con su recorrido entre %s y %s' % (desde, hasta)
        informe[l['id']] = inf
    servicios = {v: k for k, v in servicios.items()}
    return servicios, lineas, sin, informe


def cadena_mas_larga(claves, pos, sentido):
    """Cuantas paradas de un viaje (claves, en su orden) casan con el recorrido en un sentido: la cadena mas larga con
    los indices del recorrido (pos: clave -> sus indices) subiendo (1) o bajando (-1), una por parada, saltando las que
    no casan. A diferencia de casar, que va parada a parada, no se deja enganar por una primera parada que tambien es
    la ultima (la 934 sale del Intercambiador, da la vuelta al reves que su recorrido en la app y vuelve a el)."""
    import bisect
    colas = []
    for k in claves:
        if k is None or k not in pos:
            continue
        # los de una misma parada, de mayor a menor: asi no se encadenan entre si
        for v in sorted((i * sentido for i in pos[k]), reverse=True):
            j = bisect.bisect_left(colas, v)
            if j == len(colas):
                colas.append(v)
            else:
                colas[j] = v
    return len(colas)


def cadena_indices(claves, pos, sentido):
    """Nota 128: la cadena mas larga de cadena_mas_larga, con sus indices del recorrido (en el orden en que pasa la
    guagua). Asi, de una parada que esta dos veces en el recorrido (los dos sentidos en la misma lista desde la nota 128,
    o una vuelta), se sabe por cual de las dos pasa el viaje."""
    import bisect
    colas, ult, prev, vals = [], [], [], []
    for k in claves:
        if k is None or k not in pos:
            continue
        for v in sorted((i * sentido for i in pos[k]), reverse=True):
            j = bisect.bisect_left(colas, v)
            vals.append(v)
            prev.append(ult[j - 1] if j > 0 else -1)
            if j == len(colas):
                colas.append(v)
                ult.append(len(vals) - 1)
            else:
                colas[j] = v
                ult[j] = len(vals) - 1
    out, e = [], (ult[-1] if ult else -1)
    while e >= 0:
        out.append(vals[e] * sentido)
        e = prev[e]
    return out[::-1]


def huella(claves):
    """Nota 128: la huella de un recorrido (FNV-1a de 32 bits de sus claves separadas por comas, en hexadecimal), la misma
    que calcula la app (busHuella, en index.html). El fichero la lleva de cada linea («red»), y la app no usa lo de una
    linea cuyo recorrido ya no es el de esa huella: sus indices serian de otro recorrido."""
    h = 0x811c9dc5
    for c in ','.join(claves):
        h ^= ord(c)
        h = (h * 0x01000193) & 0xffffffff
    return '%08x' % h


def tramos_de(indices):
    """[3, 4, 5, 9] -> [[3, 5], [9, 9]]."""
    out = []
    for i in sorted(indices):
        if out and out[-1][1] == i - 1:
            out[-1][1] = i
        else:
            out.append([i, i])
    return out


def no_pasa(g, desde, hasta):
    """Nota 127 (11 de diciembre de 2026; Jerome, a la pregunta 2 de la nota 125: «Si a las 3 arréglalo»): de cada linea
    de frecuencia (las que no llevan horario en el fichero), por cada sentido, las paradas de su recorrido en la app por
    las que no pasa ni la mitad de sus guaguas en el horario completo. La app guarda un recorrido por linea y en las de
    frecuencia ofrecia la vuelta por las mismas paradas, al reves, y muchas vuelven por otras calles: la 102 y la 108,
    hacia el Puerto o Icod, no pasan por Meridiano.

    Cada viaje entre desde y hasta cuenta por los dias que sale (viajes-dia), en su sentido: el de la cadena mas larga
    de sus paradas en el recorrido (cadena_mas_larga; si empatan, el 1; una circular, la primera parada es la ultima, va
    solo en el sentido 1, como en la app; con menos de CASA_MIN paradas en cadena, no cuenta). Y pasa por las paradas del
    recorrido que toca, en cualquier orden: la suya, la de enfrente o la del recorrido a menos de CERCA metros
    (claves_del_viaje, como los horarios), y tambien la del recorrido que se llama igual que ella a menos de
    MISMO_NOMBRE metros. En cualquier orden porque la 054 da la vuelta de Ravelo unas veces en el orden del recorrido y
    otras al reves, y pasa igual por sus paradas. Una parada no pasa en un sentido si la tocan menos de UMBRAL_NO_PASA
    (la mitad) de sus viajes-dia; un sentido sin ningun viaje (la linea no sale, o solo va en el otro), por ninguna.

    Nota 128 (12 de diciembre de 2026): el recorrido de una linea de frecuencia lleva sus dos sentidos en la misma lista
    (tools/gtfs_recorridos.py), y una parada puede estar dos veces (una por sentido, o una vuelta). Se cuenta por indice:
    de una clave que esta dos veces, el viaje pasa por la de su cadena (cadena_indices); si ninguna esta en ella (pasa
    fuera de orden), por las dos. Un sentido con menos de MINORITARIO de los viajes-dia de la linea no pasa por ninguna
    (no es de frecuencia en ese sentido). Y se cuentan las paradas de cada viaje que no son de su recorrido (ni a menos de
    CERCA metros de una suya, ni con una suya del mismo nombre a menos de MISMO_NOMBRE): si por una pasa al menos
    UMBRAL_NO_PASA de los viajes-dia del sentido, el recorrido de la app ya no es el de la guagua (faltan).

    Devuelve (marcas, conteo, faltan): marcas = {id: {'1': [[a, b], ...], '-1': [...]}}, los tramos de indices seguidos,
    de menor a mayor, solo de las lineas y sentidos que tienen alguno; conteo = {id: {'1': (viajes-dia, {clave: viajes-dia
    que pasan por ella}), ...}}, para el informe; faltan = {id: {'1': [clave o «stop_id:…», ...], ...}}, solo los que
    tienen alguna."""
    marcas, conteo, faltan = {}, {}, {}
    por_ruta = defaultdict(list)
    for tid, t in g['trips'].items():
        por_ruta[t['route_id']].append((tid, t))
    nombres = g.get('nombres') or {}
    for l in g['frecuentes']:
        rec = l['paradas']
        if not rec:
            continue
        en_rec = set(rec)
        pos = defaultdict(list)
        for i, k in enumerate(rec):
            pos[k].append(i)
        por_nombre = defaultdict(list)
        for k in en_rec:
            if nombre_normal(nombres.get(k)):
                por_nombre[nombre_normal(nombres.get(k))].append(k)
        igual = {}

        def del_mismo_nombre(ka):
            """Las paradas del recorrido que se llaman como ka (una de la app que no es del recorrido), a menos de
            MISMO_NOMBRE metros."""
            if ka not in igual:
                n = nombre_normal(nombres.get(ka))
                igual[ka] = [k for k in por_nombre.get(n, []) if metros(g['coords'][k], g['coords'][ka]) <= MISMO_NOMBRE] if n else []
            return igual[ka]
        circular = len(rec) >= 4 and rec[0] == rec[-1]
        sentidos = (1,) if circular else (1, -1)
        hermanas = [x for x in g['por_numero'][num_linea(l['numero'])] if x['id'] != l['id']]
        noche = l['id'].endswith('N') or 'madrugada' in l['frecuencia'].lower()
        total = {s: 0 for s in sentidos}
        pasan = {s: defaultdict(int) for s in sentidos}      # por clave, para el informe
        pasan_i = {s: defaultdict(int) for s in sentidos}    # por indice (nota 128)
        fuera = {s: defaultdict(int) for s in sentidos}      # las del viaje que no son del recorrido (nota 128)
        for rid in g['rutas'].get(num_linea(l['numero']), []):
            for tid, t in por_ruta.get(rid, []):
                filas = sorted(g['st'][tid])
                if not filas or (hermanas and es_noche(filas[0][2]) != noche):
                    continue
                dias = sum(1 for d in g['fechas'][t['service_id']] if desde <= d <= hasta)
                if not dias:
                    continue
                claves, _ = claves_del_viaje(g, filas, en_rec)
                largo = {s: cadena_mas_larga(claves, pos, s) for s in sentidos}
                sentido = 1 if largo[1] >= largo.get(-1, 0) else -1
                if largo[sentido] < CASA_MIN:
                    continue
                total[sentido] += dias
                toca = {k for k in claves if k is not None}
                for _, sid, _ in filas:
                    ka = g['alias'].get(sid)
                    if ka is not None and ka not in en_rec and ka in g['coords']:
                        toca.update(del_mismo_nombre(ka))
                cad = set(cadena_indices(claves, pos, sentido))
                for k in toca:
                    pasan[sentido][k] += dias
                    idx = pos[k]
                    if len(idx) > 1:
                        idx = [i for i in idx if i in cad] or idx
                    for i in idx:
                        pasan_i[sentido][i] += dias
                fuera_viaje = set()       # una vez por viaje, aunque pase dos veces (la vuelta de Ravelo de la 054)
                for (_, sid, _), k in zip(filas, claves):
                    if k is None:
                        ka = g['alias'].get(sid)
                        if ka is None:
                            fuera_viaje.add('stop_id:' + sid)
                        elif not (ka in g['coords'] and del_mismo_nombre(ka)):
                            fuera_viaje.add(ka)
                for k in fuera_viaje:
                    fuera[sentido][k] += dias
        m, f = {}, {}
        todos = sum(total.values())
        for s in sentidos:
            menor = len(sentidos) > 1 and total[s] < MINORITARIO * todos
            malos = [i for i in range(len(rec)) if menor or not total[s] or pasan_i[s][i] < UMBRAL_NO_PASA * total[s]]
            if malos:
                m[str(s)] = tramos_de(malos)
            ff = sorted({k for k, v in fuera[s].items() if not menor and total[s] and v >= UMBRAL_NO_PASA * total[s]})
            if ff:
                f[str(s)] = ff
        if m:
            marcas[l['id']] = m
        if f:
            faltan[l['id']] = f
        conteo[l['id']] = {str(s): (total[s], dict(pasan[s])) for s in sentidos}
    return marcas, conteo, faltan


def salidas_por_dia(g, desde, hasta, lineas=None, sin_ruta=False):
    """De cada linea de frecuencia con ruta en el GTFS, la hora de su primera salida de cada dia de servicio del horario
    completo (de desde a hasta, los dos incluidos) en que sale alguna de sus guaguas: {id: {fecha: minutos desde las
    00:00 de ese dia de servicio (pasan de 1440 despues de medianoche)}}; los dias sin ninguna, no van. Lo usan
    sin_viajes (nota 132) y primeras (nota 137).

    Las guaguas de una linea, como en no_pasa: las de sus rutas del GTFS (por su numero) y, si otra linea de la app
    lleva el mismo numero, solo las de su noche o las de su dia (es_noche de su primera salida). Cuenta cualquier viaje
    de la linea ese dia de servicio (su servicio en calendar_dates), pase por donde pase: si va por otras paradas lo dice
    no_pasa; su salida, la de su primera parada. Una linea de frecuencia sin ninguna ruta en el GTFS (la 948) no va: de
    ella no se sabe. Con sin_ruta (24-12-2026: el horario esta cargado, vigia_titsa.horario_cargado), va sin ningun dia:
    TITSA no la da en esas fechas; menos si la app ya la tiene fuera de servicio. lineas: las que se miran; si no se dice,
    las de frecuencia."""
    por_ruta = defaultdict(list)
    for tid, t in g['trips'].items():
        por_ruta[t['route_id']].append((tid, t))
    out = {}
    for l in (g['frecuentes'] if lineas is None else lineas):
        rids = g['rutas'].get(num_linea(l['numero']), [])
        if not rids:
            if sin_ruta and not l.get('fuera'):
                out[l['id']] = {}
            continue
        hermanas = [x for x in g['por_numero'][num_linea(l['numero'])] if x['id'] != l['id']]
        noche = l['id'].endswith('N') or 'madrugada' in l['frecuencia'].lower()
        primera = {}
        for rid in rids:
            for tid, t in por_ruta.get(rid, []):
                filas = sorted(g['st'][tid])
                if not filas or (hermanas and es_noche(filas[0][2]) != noche):
                    continue
                for d in g['fechas'][t['service_id']]:
                    if desde <= d <= hasta and (d not in primera or filas[0][2] < primera[d]):
                        primera[d] = filas[0][2]
        out[l['id']] = primera
    return out


def sin_viajes(g, desde, hasta, spd=None):
    """Nota 132 (12 de diciembre de 2026; Jerome, a la pregunta 2 de la nota 128: «si»): de cada linea de frecuencia, los
    dias del horario completo (de desde a hasta, los dos incluidos) en que no sale ninguna de sus guaguas. La app solo
    miraba la hora de una linea de frecuencia (lineaDisponibleAhora, con su servicio), no el dia, y las ofrecia los dias
    que no salen. En el GTFS del 8 de diciembre de 2026 (horario completo del 8 al 21), once: la 448 y la 915, del 14 al
    21; la 105, la 127, la 128, la 385, la 923 y la 940, los sabados, los domingos y el 8 (festivo); la 253, los domingos
    y el 8; la 901, el 19 y el 20; y la 546, ningun dia (sale desde el 22).

    Las guaguas de cada linea y sus dias, los de salidas_por_dia (spd, si ya se tienen).

    Devuelve {id: ['AAAA-MM-DD', ...]}, los dias de menor a mayor, solo de las lineas que tienen alguno."""
    spd = salidas_por_dia(g, desde, hasta) if spd is None else spd
    dias = [desde + dt.timedelta(days=k) for k in range((hasta - desde).days + 1)]
    out = {}
    for lid, primera in spd.items():
        sin = [d.isoformat() for d in dias if d not in primera]
        if sin:
            out[lid] = sin
    return out


def primeras(sv, spd, desde, hasta):
    """Nota 137 (13 de diciembre de 2026; Jerome, a la pregunta de la nota 134: «Si pero tiene que verificar cuando empieza
    a salir y tener un bot que actualiza las informaciones!»): de cada linea de frecuencia con dias sin viajes (sv, los de
    sin_viajes), la hora de su primera salida de cada dia del horario completo, para que la app diga cuando vuelve a
    salir: [minutos desde las 00:00 del dia de servicio, o None si ese dia no sale], un valor por dia desde «desde».
    Las que no salen ningun dia (la 546 en el GTFS del 8 de diciembre de 2026) no van: no hay nada que decir de ellas.
    Las de pocas salidas no van: la app lo saca de sus viajes."""
    dias = [desde + dt.timedelta(days=k) for k in range((hasta - desde).days + 1)]
    out = {}
    for lid in sorted(sv):
        p = spd.get(lid) or {}
        v = [p.get(d) for d in dias]
        if any(x is not None for x in v):
            out[lid] = v
    return out


def ventanas(g, desde, hasta):
    """Nota 139 (14 de diciembre de 2026; Jerome, a la pregunta de la nota 137: «Sí, que lo haga»): de cada linea de
    frecuencia, por sentido, cuando esta en servicio cada dia del horario completo, para que A→B no la ofrezca fuera de
    sus horas. La app miraba su «servicio» de datos/titsa.js, puesto a mano, y no es el de TITSA: con el GTFS del 8 de
    diciembre de 2026, el miercoles 16, de las 102 lineas de frecuencia que salen, 74 tienen su primera salida a 10
    minutos o mas de la de su servicio (la 127, a las 09:10 y no a las 06:25), y 88 la ultima.

    Por sentido, porque las dos puntas de una linea no empiezan ni acaban a la misma hora: ese miercoles, la ultima
    salida de un sentido y la del otro se llevan 15 minutos o mas en 65 lineas (la 105, a las 20:15 en el sentido 1 y a
    las 19:10 en el -1), y con una hora por linea la app la ofreceria en el sentido cuya ultima guagua ya ha salido. Y
    en ventanas, no de la primera salida a la ultima, porque algunas tienen huecos de horas: ese miercoles, en el
    sentido 1, la 346 no sale de las 17:10 a las 22:50, ni la 103 de las 19:15 a las 00:10; y la 711N, la de madrugada,
    hacia Santa Cruz sale de las 22:10 a las 06:25 (TITSA pone las dos ultimas, las de las 05:55 y las 06:25, en el dia
    siguiente). Una ventana va de una salida a otra mientras entre dos seguidas no pasen mas de HUECO minutos (dos
    horas); si pasan mas, son dos.

    Las salidas de cada sentido, como en no_pasa: los viajes de sus rutas del GTFS (por su numero; si otra linea de la
    app lleva el mismo numero, solo los de su noche o los de su dia), cada uno en el sentido de la cadena mas larga de
    sus paradas en el recorrido (si empatan, el 1; en una circular, solo el 1; con menos de CASA_MIN en cadena, no
    cuenta), y su salida, la de su primera parada. Las de todos los dias van en una sola linea de tiempo, para que una
    ventana pueda pasar de la medianoche; cada una, en el dia en que empieza, en minutos desde las 00:00 de ese dia (su
    final pasa de 1440 si acaba al dia siguiente).

    Devuelve {id: {'1': [las del primer dia, las del segundo, ...], '-1': [...]}}: un valor por dia, de desde a hasta,
    y cada uno una lista de [primera salida, ultima salida], vacia si ese dia no empieza ninguna. Solo las lineas de
    frecuencia con ruta en el GTFS y recorrido en la app: de las demas no se sabe, y la app sigue con su servicio."""
    n = (hasta - desde).days + 1
    por_ruta = defaultdict(list)
    for tid, t in g['trips'].items():
        por_ruta[t['route_id']].append((tid, t))
    out = {}
    for l in g['frecuentes']:
        rids = g['rutas'].get(num_linea(l['numero']), [])
        rec = l['paradas']
        if not rids or not rec:
            continue
        pos = defaultdict(list)
        for i, k in enumerate(rec):
            pos[k].append(i)
        en_rec = set(rec)
        sentidos = (1,) if len(rec) >= 4 and rec[0] == rec[-1] else (1, -1)
        hermanas = [x for x in g['por_numero'][num_linea(l['numero'])] if x['id'] != l['id']]
        noche = l['id'].endswith('N') or 'madrugada' in l['frecuencia'].lower()
        salidas = {s: set() for s in sentidos}
        for rid in rids:
            for tid, t in por_ruta.get(rid, []):
                filas = sorted(g['st'][tid])
                if not filas or (hermanas and es_noche(filas[0][2]) != noche):
                    continue
                dias = [(d - desde).days for d in g['fechas'][t['service_id']] if desde <= d <= hasta]
                if not dias:
                    continue
                claves, _ = claves_del_viaje(g, filas, en_rec)
                largo = {s: cadena_mas_larga(claves, pos, s) for s in sentidos}
                sentido = 1 if largo[1] >= largo.get(-1, 0) else -1
                if largo[sentido] < CASA_MIN:
                    continue
                salidas[sentido].update(k * 1440 + filas[0][2] for k in dias)
        de_la_linea = {}
        for s in sentidos:
            por_dia = [[] for _ in range(n)]
            v = sorted(salidas[s])
            i = 0
            while i < len(v):
                j = i
                while j + 1 < len(v) and v[j + 1] - v[j] <= HUECO:
                    j += 1
                k = v[i] // 1440
                if k < n:
                    por_dia[k].append([v[i] - k * 1440, v[j] - k * 1440])
                i = j + 1
            de_la_linea[str(s)] = por_dia
        out[l['id']] = de_la_linea
    return out


def no_pasa_del_respaldo(l):
    """El noPasa de una linea en datos/titsa.js, como las marcas del GTFS: {'1': set(indices), '-1': set(indices)}."""
    out = {'1': set(), '-1': set()}
    for s, a, b in l.get('no_pasa') or []:
        out[str(s)].update(range(min(a, b), max(a, b) + 1))
    return out


def sin_ningun_dia(sv, desde, hasta):
    """Las lineas que no salen ningun dia del horario completo (sv: su «sin_viajes»): {id, ...}. De ellas el GTFS no dice por
    donde pasan, dice que esos dias no hay ninguna: su recorrido y su noPasa de datos/titsa.js se quedan como estan
    (tools/gtfs_recorridos.py ya los deja), y la app no las ofrece por «sin_viajes». 25 de diciembre de 2026: la 546, sin
    ninguna del 25 de diciembre al 3 de enero y otra vez desde el 4. El robot leia que «ya no pasa» por ninguna de sus
    paradas, le quitaba todas, verificar_red.js lo veia (sus tiempos, en paradas por las que no pasa) y no se rehacia
    ningun recorrido, tampoco los de la 012, la 271 y la 380."""
    n = (hasta - desde).days + 1
    return {lid for lid, dias in sv.items() if len(dias) == n}


def comparar_no_pasa(marcas, frecuentes, pausa=()):
    """Lo que dice el GTFS distinto del respaldo de datos/titsa.js: [(linea, sentido, solo del GTFS, solo del respaldo,
    el GTFS no la deja en ninguna parada de ese sentido, el respaldo tampoco)], con los indices de menor a mayor. Las de
    pausa (sin_ningun_dia), no."""
    out = []
    for l in frecuentes:
        n = len(l['paradas'])
        if not n or l['id'] in pausa:
            continue
        circular = n >= 4 and l['paradas'][0] == l['paradas'][-1]
        resp = no_pasa_del_respaldo(l)
        for s in (('1',) if circular else ('1', '-1')):
            gt = {i for a, b in marcas.get(l['id'], {}).get(s, []) for i in range(a, b + 1)}
            if gt != resp[s]:
                out.append((l, int(s), sorted(gt - resp[s]), sorted(resp[s] - gt), len(gt) == n, len(resp[s]) == n))
    return out


COMENTARIO_NO_PASA = '    /* Nota 127: donde no pasa, del GTFS de TITSA (lo explica la cabecera de este fichero). */\n'


def texto_no_pasa(m, rec):
    """El campo noPasa de una linea (m: sus marcas, {'1': [[a, b], ...], '-1': ...}), con su comentario: cada tramo en el
    orden en que pasa la guagua (en el sentido -1, desde es el indice mayor), con las claves de sus dos puntas."""
    filas = []
    for s in ('1', '-1'):
        ts = sorted(m.get(s, []), reverse=(s == '-1'))
        for a, b in ts:
            d, h = (a, b) if s == '1' else (b, a)
            filas.append('      { sentido:%s, desde:%d, hasta:%d, claves:["%s","%s"] },\n' % (s, d, h, rec[d], rec[h]))
    return COMENTARIO_NO_PASA + '    noPasa:[\n' + ''.join(filas) + '    ],\n' if filas else ''


def escribir_no_pasa(s, marcas, frecuentes, pausa=()):
    """El texto de datos/titsa.js (s) con el noPasa de cada linea de frecuencia segun marcas (las del GTFS): lo pone,
    lo cambia o lo quita, despues de su linea de «terminales» (o de «paradas», si no tiene). Lo demas, tal cual, y las de
    pausa (sin_ningun_dia), tambien."""
    for l in frecuentes:
        if l['id'] in pausa:
            continue
        i = s.find('id:"%s",' % l['id'])
        if i < 0:
            abortar('no encuentro la linea %s en datos/titsa.js' % l['id'])
        fin = s.find('\n  },', i)
        trozo = s[i:fin]
        viejo = re.search(r'\n' + re.escape(COMENTARIO_NO_PASA.rstrip('\n')) + r'\n    noPasa:\[\n(?:      \{[^\n]*\},\n)*    \],', trozo)
        if viejo:
            trozo = trozo[:viejo.start()] + trozo[viejo.end():]
        elif 'noPasa:' in trozo:
            abortar('el noPasa de %s no tiene la forma de siempre: hay que mirarlo a mano' % l['id'])
        ancla = re.search(r'\n    terminales:\[[^\n]*\n', trozo) or re.search(r'\n    paradas:\[[^\n]*\n', trozo)
        if not ancla:
            abortar('la linea %s no tiene su «paradas» en una linea' % l['id'])
        nuevo = texto_no_pasa(marcas.get(l['id'], {}), l['paradas'])
        trozo = trozo[:ancla.end()] + nuevo + trozo[ancla.end():]
        s = s[:i] + trozo + s[fin:]
    return s


def hora(m):
    return '%02d:%02d' % ((m // 60) % 24, m % 60)


def lineas_por_dia(g):
    """{dia: los numeros de las lineas de frecuencia de la app (sin las que van fuera de servicio) con algun viaje}."""
    out = defaultdict(set)
    for l in g['frecuentes']:
        num = num_linea(l['numero'])
        if l.get('fuera'):
            continue
        for rid in g['rutas'].get(num, []):
            for sv in g['servicios_ruta'].get(rid, ()):
                for d in g['fechas'][sv]:
                    out[d].add(num)
    return out


def cargado(g, desde, ofic=None):
    """Hasta que dia tiene TITSA cargado su horario: por las lineas de cada dia (vigia_titsa.horario_cargado, 24 de
    diciembre de 2026) y, si el GTFS no trae lineas para saberlo asi (los de prueba), por los viajes, como antes
    (horario_completo). Con la referencia, los viajes de un laborable que no es festivo oficial (None si no hay)."""
    ofic = vigia_titsa.leer_festivos()[0] if ofic is None else ofic
    por_dia = lineas_por_dia(g)
    hc = vigia_titsa.horario_cargado(g['viajes_dia'], por_dia, set().union(*por_dia.values()) if por_dia else set(), desde)
    if hc is None:
        return horario_completo(g['viajes_dia'], desde)
    hc['referencia'] = vigia_titsa.viajes_laborable(g['viajes_dia'], desde, hc['hasta'], ofic)
    return hc


def laborables_normales(dias, desde, hasta, fest, ofic):
    """Cuantos dias de lunes a viernes que no son festivos (ni por sus viajes ni en la lista oficial) trae lo cargado."""
    return sum(1 for d in dias if desde <= d <= hasta and d.weekday() < 5 and d not in fest and d not in ofic)


def referencia_de(hc, memoria, cuantos):
    """Los viajes de un laborable: los de lo cargado o, si no trae ninguno (o uno solo, que es menos de 3/4 de los del
    fichero de antes: un viernes festivo que no esta en la lista oficial), los del fichero de antes (memoria)."""
    if not hc:
        return None
    ref = hc['referencia']
    if hc.get('por_lineas') and memoria and (ref is None or (cuantos <= 1 and ref < 0.75 * memoria)):
        return memoria
    return ref


WEB_LINEA = 'https://www.titsa.com/index.php/tus-guaguas/lineas-y-horarios/linea-%s'
WEB_TOPE = 20             # como mucho, tantas paginas por vuelta


def pedir_pagina():
    """Lo que lee la pagina de una linea en titsa.com: su texto, con el certificado y el robots.txt del vigia."""
    ctx = vigia_titsa.contexto_tls()
    def pedir(url):
        if not vigia_titsa.permitido(url, ctx):
            raise SinAcceso('el robots.txt de titsa.com no deja leer %s' % url)
        datos, _ = vigia_titsa.bajar(url, 3000000, ctx)
        time.sleep(1)
        return vigia_titsa.texto_html(datos, 200000)
    return pedir


def mirar_web(numeros, pedir):
    """El robot lo mira el mismo (24 de diciembre de 2026; Jerome: «este robot debe verificar por el mismo»): de cada
    linea de la app que ya no esta en el GTFS, lo que dice su pagina de titsa.com. {numero: (que, direccion)}; que:
    «lectivos» (su horario es de los dias lectivos: en vacaciones no sale, y vuelve), «sigue» (su pagina esta y no lo
    dice), «no esta» (da un 404) o «no se sabe» (no contesta)."""
    out = {}
    for num in numeros[:WEB_TOPE]:
        url = WEB_LINEA % num_linea(num).zfill(3)
        try:
            texto = pedir(url)
            que = 'lectivos' if re.search(r'\blectiv[oa]s?\b', texto, re.I) else 'sigue'
        except (SinAcceso, OSError) as e:
            que = 'no esta' if re.search(r'\bHTTP 404\b', str(e)) else 'no se sabe'
        out[num] = (que, url)
    return out


def hoy_canarias():
    try:
        from zoneinfo import ZoneInfo
        return dt.datetime.now(ZoneInfo('Atlantic/Canary')).date()
    except Exception:
        return dt.datetime.now(dt.timezone.utc).date()


def bajar_gtfs():
    """El ZIP de TITSA, como lo baja el vigia: con el certificado intermedio guardado y mirando su robots.txt."""
    ctx = vigia_titsa.contexto_tls()
    if not vigia_titsa.permitido(vigia_titsa.GTFS_URL, ctx):
        raise SinAcceso('el robots.txt de titsa.com no deja leer %s' % vigia_titsa.GTFS_URL)
    datos, cab = vigia_titsa.bajar(vigia_titsa.GTFS_URL, vigia_titsa.TOPE_ZIP, ctx)
    if vigia_titsa.parece_html(datos, cab.get('tipo', '')):
        raise SinAcceso('en lugar del ZIP llega una página que dice: ' + vigia_titsa.citar(vigia_titsa.texto_html(datos)))
    return datos


def calcular(datos, memoria=None):
    """Del ZIP (bytes) al fichero de la app: {'salida', 'texto', 'g', 'informe', 'hc'}. memoria: los viajes de un
    laborable del fichero de antes, para los dias en que lo cargado no trae ninguno (de un viernes festivo al domingo)."""
    sha = hashlib.sha256(datos).hexdigest()
    nombres = {}
    lineas, alias, coords = leer_red_app(nombres)
    g = leer_gtfs(io.BytesIO(datos), lineas, alias)
    g['alias'] = alias
    g['coords'] = coords
    g['nombres'] = nombres
    if not g['fijas']:
        abortar('ninguna linea de pocas salidas en datos/titsa.js')
    if not g['viajes_dia']:
        abortar('el GTFS no trae ningun dia con viajes')
    desde = min(g['viajes_dia'])
    ofic, ofic_hasta = vigia_titsa.leer_festivos()
    hc = cargado(g, desde, ofic)
    hasta = hc['hasta'] if hc else max(g['viajes_dia'])
    por_lineas = bool(hc and hc.get('por_lineas'))
    laborable = referencia_de(hc, memoria, sum(1 for d in g['viajes_dia'] if desde <= d <= hasta and d.weekday() < 5 and d not in ofic))
    servicios, viajes, sin, informe = construir(g, desde, hasta)
    fest = festivos(g['viajes_dia'], desde, hasta, laborable if por_lineas else None)
    fecha_zip = max(i.date_time for i in g['z'].infolist())
    salida = {
        '_': ('Las salidas de las lineas de pocas salidas de la app (las que no tienen frecuencia), parada por parada, '
              'del GTFS oficial de TITSA. Lo hace tools/gtfs_horarios.py (nota 122); no se edita a mano. Cada viaje: '
              '[sentido (1, el del recorrido de la linea en datos/titsa.js; -1, al reves), servicio (los dias, en '
              '«servicios»: un caracter por dia desde «desde», 1 si va; un viaje que TITSA repite en varios periodos va una vez, '
              'con los dias de todos), primer indice del recorrido, y la hora en cada '
              'parada desde ese indice en su sentido: minutos desde las 00:00 del dia de servicio en la primera (pasan de '
              '1440 despues de medianoche), y despues lo que se tarda desde la anterior; vacio si no para]. Solo las '
              'fechas del horario completo; fuera de ellas la app sigue con su estimacion. «frecuencias» (nota 125): la '
              'frase de cada linea de salidas al dia, con la regla de la nota 124, que el panel de guaguas ensena en '
              'esas fechas. «festivos» (nota 127): los dias de lunes a viernes del horario completo con menos de tres '
              'cuartos de los viajes de un laborable; la app no aplica en ellos las notas de TITSA que son solo de los '
              'laborables. «no_pasa» (nota 127): de cada linea de frecuencia, por sentido, los tramos de indices de su '
              'recorrido (de menor a mayor, los dos incluidos) por los que no pasa ni la mitad de sus guaguas del horario '
              'completo; la app no ofrece subir ni bajar alli en ese sentido, en esas fechas (fuera de ellas, el noPasa '
              'de datos/titsa.js). «red» (nota 128): la huella del recorrido de cada linea en datos/titsa.js con el que se '
              'ha hecho este fichero; la app no usa los viajes ni el no_pasa de una linea cuyo recorrido ya no es ese. '
              '«sin_viajes» (nota 132): de cada linea de frecuencia, los dias del horario completo en que no sale ninguna '
              'de sus guaguas; la app no la ofrece esos dias en A→B. «primeras» (nota 137): de las lineas de «sin_viajes», '
              'la hora de la primera salida de cada dia del horario completo (minutos desde las 00:00 del dia de servicio; '
              'null si ese dia no sale); la app dice con ella cuando vuelve a salir. «ventanas» (nota 139): de cada linea '
              'de frecuencia, por sentido (1 y -1, como en «lineas»), cuando esta en servicio cada dia del horario '
              'completo: [primera salida, ultima salida] de cada tramo de salidas sin huecos de mas de dos horas, en el '
              'dia en que empieza (minutos desde las 00:00 de ese dia; pasan de 1440 si acaba al dia siguiente); la app '
              'ofrece la linea en A→B solo dentro de ellas, en el sentido del viaje. «fuente»: el GTFS (su huella, sus '
              'bytes y la fecha de sus ficheros) y «viajes_laborable», los viajes de un laborable del horario completo '
              '(la referencia de su regla); el robot no escribe un fichero nuevo con menos del 80 % de esos viajes. '
              'Desde el 24-12-2026, «sin_viajes» lleva tambien las lineas de pocas salidas sin viajes en «lineas», y '
              '«festivos_oficiales» son los festivos de Tenerife que vienen (BOE), que la app usa fuera de estas fechas. '
              '«sin_ruta»: las lineas de la app que el GTFS no trae en ninguna de sus fechas; la app tampoco las ofrece '
              'despues de «hasta».'),
        'fuente': {'sha256': sha, 'bytes': len(datos), 'fecha_del_zip': '%04d-%02d-%02d %02d:%02d' % fecha_zip[:5],
                   'viajes_laborable': laborable},
        'desde': desde.isoformat(), 'hasta': hasta.isoformat(),
        'servicios': servicios,
        'lineas': viajes,
        'sin_horario': sin,
    }
    # la frase de la frecuencia, tambien de las lineas sin horas de paso (19-12-2026): sus dias y sus salidas si son de
    # verdad, y el panel la sigue diciendo al dia
    con_todas = dict(salida, lineas=dict(viajes, **{lid: i['viajes_sin_horas'] for lid, i in informe.items() if i.get('viajes_sin_horas')}))
    salida['frecuencias'] = frases_del_horario(con_todas, g['fijas'], fest)
    salida['festivos'] = sorted(d.isoformat() for d in fest)
    marcas, conteo, faltan = no_pasa(g, desde, hasta)
    salida['no_pasa'] = marcas
    # nota 128: la huella del recorrido de cada linea con el que se ha hecho todo esto
    salida['red'] = {l['id']: huella(l['paradas']) for l in g['fijas'] + g['frecuentes'] if l['paradas']}
    # nota 132: los dias sin ningun viaje de cada linea de frecuencia; y nota 137: de esas, la primera salida de cada dia.
    # Desde el 24-12-2026, tambien los de las de pocas salidas sin viajes en «lineas» (las que no casan o no traen sus
    # horas) y, con el horario cargado, las que el GTFS ya no trae (las lanzaderas de la universidad en vacaciones): esos
    # dias no salen, y la app las seguia ofreciendo por su frecuencia
    sin_ficha = [l for l in g['fijas'] if l['id'] not in viajes and not l.get('fuera')]
    spd = salidas_por_dia(g, desde, hasta, g['frecuentes'] + sin_ficha, sin_ruta=por_lineas)
    salida['sin_viajes'] = sin_viajes(g, desde, hasta, spd)
    salida['primeras'] = primeras(salida['sin_viajes'], spd, desde, hasta)
    # nota 139: de cada linea de frecuencia, por sentido, cuando esta en servicio cada dia
    salida['ventanas'] = ventanas(g, desde, hasta)
    # 24-12-2026: los festivos oficiales que vienen, para la app fuera de las fechas de este fichero
    salida['festivos_oficiales'] = sorted(d.isoformat() for d in ofic if d >= desde)
    # 24-12-2026: las que el GTFS no trae en ninguna fecha (la 475): la app no las ofrece tampoco despues de estas fechas
    del_gtfs = lineas_del_gtfs(g, desde, hasta)
    salida['sin_ruta'] = sorted(lid for lid, _ in del_gtfs[1]) if por_lineas else []
    pausa = sin_ningun_dia(salida['sin_viajes'], desde, hasta)
    texto = json.dumps(salida, ensure_ascii=False, separators=(',', ':'), sort_keys=True) + '\n'
    return {'salida': salida, 'texto': texto, 'g': g, 'informe': informe, 'hc': hc, 'festivos': fest,
            'no_pasa_conteo': conteo, 'no_pasa_distinto': comparar_no_pasa(marcas, g['frecuentes'], pausa), 'faltan': faltan, 'sin_ningun_dia': pausa,
            'lineas_del_gtfs': del_gtfs, 'fuera_de_servicio': fuera_de_servicio(g, desde, hasta),
            'sin_ficha': {l['id']: len(spd[l['id']]) for l in sin_ficha if l['id'] in spd}, 'festivos_hasta': ofic_hasta}


def hacia(l, sentido, nombres):
    """El nombre de la parada donde acaba la linea en ese sentido (1: la ultima del recorrido; -1: la primera)."""
    rec = l['paradas']
    return nombres.get(rec[-1] if sentido == 1 else rec[0]) or '?'


def avisos_no_pasa(r):
    """Los avisos de la nota 127: una linea de frecuencia que en un sentido deja de pasar por todas sus paradas, o vuelve
    a pasar, y el noPasa de datos/titsa.js (lo que la app usa fuera de las fechas del fichero) aun no lo dice."""
    out, s, nombres = [], r['salida'], r['g'].get('nombres') or {}
    for l, sentido, solo_g, solo_r, todas_g, todas_r in r['no_pasa_distinto']:
        if todas_g == todas_r:
            continue
        vd = r['no_pasa_conteo'].get(l['id'], {}).get(str(sentido), (0, {}))[0]
        cuantos = 'sin ningún viaje en ese sentido' if not vd else 'con %d viajes-día en ese sentido' % vd
        out.append('La %s, hacia %s, %s en el horario nuevo de TITSA (del %s al %s; %s): en esas fechas la app %s, '
                   'pero fuera de ellas %s, con el noPasa de datos/titsa.js, que hay que rehacer con el GTFS '
                   '(python3 tools/gtfs_horarios.py ZIP --rehacer-no-pasa).'
                   % (l['numero'], hacia(l, sentido, nombres),
                      'ya no pasa por ninguna de sus paradas' if todas_g else 'vuelve a pasar por sus paradas',
                      s['desde'], s['hasta'], cuantos,
                      'no la ofrece en ese sentido' if todas_g else 'la ofrece en ese sentido',
                      'sí' if todas_g else 'no'))
    return out


def lineas_del_gtfs(g, desde, hasta):
    """Las lineas nuevas y las quitadas (19 de diciembre de 2026; Jerome, sobre las cinco urbanas de Granadilla, en
    servicio desde el 14 y que el robot no vio: «si hazlo»). Una linea nueva de TITSA no entra sola en la app (se mete con
    tools/gtfs_lineas_nuevas.py), y el vigia (tools/vigia_titsa.py) solo mira la red el dia 22 de cada mes: el robot lo
    dice ahora cada dia. (nuevas, quitadas): nuevas, las del GTFS con algun viaje entre desde y hasta (el horario
    completo) cuyo numero no es el de ninguna linea de guagua de la app: [(numero, su nombre en el GTFS)]; quitadas, las
    de guagua de la app cuyo numero ya no tiene ninguna ruta en el GTFS: [(id, numero)], sin las que la app tiene fuera
    de servicio (fueraDeServicio: ya no las ofrece; de esas, fuera_de_servicio y avisos_fuera). El tranvia no esta en
    este GTFS ni cuenta."""
    app = {num_linea(l['numero']) for l in g['fijas'] + g['frecuentes']}
    orden = lambda x: (len(x[0]), x[0])
    nuevas = []
    for num, rids in g['rutas'].items():
        if num in app:
            continue
        ss = set().union(*(g['servicios_ruta'].get(rid, set()) for rid in rids))
        if any(desde <= d <= hasta for sv in ss for d in g['fechas'][sv]):
            nuevas.append((num, g['nombre_ruta'].get(num, '')))
    quitadas = [(l['id'], l['numero']) for l in g['fijas'] + g['frecuentes']
                if not g['rutas'].get(num_linea(l['numero'])) and not l.get('fuera')]
    return sorted(nuevas, key=orden), sorted(quitadas, key=lambda x: (len(x[1]), x[1], x[0]))


def fuera_de_servicio(g, desde, hasta):
    """Las lineas que la app tiene fuera de servicio (fueraDeServicio, 19-12-2026): [(id, numero, visto, fuente,
    viajes)]; viajes: si el GTFS trae alguno suyo entre desde y hasta (el horario completo). TITSA puede seguir
    trayendolos con la linea parada (la 369 a Punta de Teno, con la carretera cortada): eso solo no la saca de aqui."""
    out = []
    for l in g['fijas'] + g['frecuentes']:
        f = l.get('fuera')
        if not f:
            continue
        ss = set().union(*(g['servicios_ruta'].get(rid, set()) for rid in g['rutas'].get(num_linea(l['numero']), [])))
        out.append((l['id'], l['numero'], f['visto'], f['fuente'], any(desde <= d <= hasta for sv in ss for d in g['fechas'][sv])))
    return sorted(out, key=lambda x: (len(x[1]), x[1], x[0]))


def avisos_quitadas(r):
    """Una regla de tools/datos/paradas-quitadas.json que ya no quita nada: el GTFS de TITSA ya no lleva esa parada en
    ningun viaje de esa linea. Se mira (si TITSA lo ha corregido, se borra la regla); el robot no la borra."""
    g = r['g']
    out = []
    for (num, parada), n in sorted(g.get('quitadas', {}).items()):
        if n == 0:
            q = g['reglas_quitadas'][(num, parada)]
            out.append('La regla de %s que quita la parada %s (%s) de la %s ya no quita nada: el GTFS de TITSA ya no la lleva '
                       'en ningún viaje de esa línea. Hay que mirar si TITSA lo ha corregido y, si es así, borrar la regla.'
                       % (QUITADAS, parada, q['nombre'], q['linea']))
    return out


def avisos_fuera(r, hoy):
    """Una linea fuera de servicio cuyo «visto» tiene mas de FUERA_DIAS dias (o es de despues de hoy): que se vuelva a
    mirar su fuente. El robot no la devuelve a la app: lo hace una persona que lo ha leido."""
    out = []
    for lid, num, visto, fuente, viajes in r.get('fuera_de_servicio') or []:
        dias = (hoy - dt.date.fromisoformat(visto)).days
        gtfs = 'trae viajes suyos en el horario completo' if viajes else 'no trae ningún viaje suyo en el horario completo'
        if dias < 0:
            out.append('La %s va «fuera de servicio» en la app con un «visto» de después de hoy (%s; hoy es %s): hay que '
                       'corregir esa fecha en su fueraDeServicio de datos/titsa.js.' % (num, visto, hoy))
        elif dias > FUERA_DIAS:
            out.append('La %s va «fuera de servicio» en la app (fueraDeServicio en datos/titsa.js) y nadie lo ha '
                       'comprobado desde el %s (hace %d días; el GTFS de TITSA %s): hay que volver a mirar su fuente, %s. '
                       'Si TITSA la da otra vez, se le quitan fueraDeServicio y su nota; si sigue igual, se pone la fecha '
                       'de hoy en «visto».' % (num, visto, dias, gtfs, fuente))
    return out


def avisos_lineas(r):
    """Las lineas nuevas y las quitadas (lineas_del_gtfs), en dos avisos: con todas, si son pocas (12), y si no, las
    primeras y cuantas mas."""
    nuevas, quitadas = r.get('lineas_del_gtfs') or ([], [])
    s, out = r['salida'], []
    def lista(xs):
        return ', '.join(xs[:12]) + (' y %d más' % (len(xs) - 12) if len(xs) > 12 else '')
    if nuevas:
        out.append('Líneas con viajes en el horario completo del GTFS de TITSA (del %s al %s) que no están en la app (%d): %s. '
                   'La app no las ofrece: hay que meterlas, cada una con su entrada en tools/datos/lineas-nuevas.json (lo que '
                   'el GTFS no trae, con su fuente) y python3 tools/gtfs_lineas_nuevas.py ZIP --escribir.'
                   % (s['desde'], s['hasta'], len(nuevas), lista(['la %s («%s»)' % (n, nm) if nm else 'la %s' % n for n, nm in nuevas])))
    webs = r.get('webs') or {}
    mirar = [(n, webs.get(n, ('no se sabe', None))) for _, n in quitadas]
    mirar = [(n, que, url) for n, (que, url) in mirar if que != 'lectivos']   # las de dias lectivos no son un aviso
    if mirar:
        dice = {'no esta': 'su página de titsa.com ya no existe', 'sigue': 'su página de titsa.com sigue ahí, %s',
                'no se sabe': 'no se ha podido leer su página de titsa.com'}
        out.append('Líneas de la app que ya no están en el GTFS de TITSA (%d): %s. En las fechas del horario la app no las '
                   'ofrece; si TITSA las ha quitado del todo, hay que quitarlas (no se borran solas).'
                   % (len(mirar), lista(['la %s (%s)' % (n, dice[que] % url if '%s' in dice[que] else dice[que]) for n, que, url in mirar])))
    return out


def en_pausa(r):
    """Las lineas de la app que ya no estan en el GTFS y cuya pagina de titsa.com dice que son de dias lectivos (24-12-2026):
    en vacaciones no salen y vuelven solas. No es un aviso: va en el informe, con su pagina."""
    webs = r.get('webs') or {}
    return [(n,) + webs[n] for _, n in (r.get('lineas_del_gtfs') or ([], []))[1] if webs.get(n, ('',))[0] == 'lectivos']


def perdidas(g, salida, viejo):
    """Las lineas de pocas salidas con horario en el fichero de ahora que en el nuevo se quedan sin el AUNQUE TITSA si las
    da en sus fechas (tienen viajes en el GTFS): eso es que algo va mal al leerlas. Las que TITSA no da esos dias no se
    han perdido: no salen (24-12-2026; hasta entonces contaban, y por las vacaciones de la universidad no se escribio el
    horario de Navidad)."""
    desde, hasta = dt.date.fromisoformat(salida['desde']), dt.date.fromisoformat(salida['hasta'])
    out = []
    por_id = {l['id']: l for l in g['fijas']}
    for lid in sorted(set(viejo.get('lineas') or {}) - set(salida['lineas'])):
        l = por_id.get(lid)
        if l is None:
            continue
        sv = set().union(*(g['servicios_ruta'].get(rid, set()) for rid in g['rutas'].get(num_linea(l['numero']), [])))
        if any(desde <= d <= hasta for s in sv for d in g['fechas'][s]):
            out.append(lid)
    return out


def viajes_de_los_dias(h, dias, lineas):
    """Cuantos viajes de esas lineas de pocas salidas lleva un fichero en esos dias (AAAA-MM-DD, de los suyos)."""
    k = [(dt.date.fromisoformat(d) - dt.date.fromisoformat(h['desde'])).days for d in dias]
    return sum(1 for lid, vs in h['lineas'].items() if lid in lineas for v in vs for i in k if h['servicios'][v[1]][i] == '1')


def avisos_recorridos(r):
    """Nota 128: una linea de frecuencia que en un sentido pasa por paradas que no estan en su recorrido de la app (la app
    no las ofrece): hay que rehacer los recorridos con el GTFS."""
    out, s, nombres = [], r['salida'], r['g'].get('nombres') or {}
    por_id = {l['id']: l for l in r['g']['frecuentes']}
    for lid, f in sorted(r.get('faltan', {}).items()):
        l = por_id[lid]
        for sentido, ks in sorted(f.items(), reverse=True):
            ej = ', '.join(('%s %s' % (k, nombres.get(k, '')) if not k.startswith('stop_id:') else k).strip() for k in ks[:4])
            out.append('La %s, hacia %s, pasa por %d parada%s que no está%s en su recorrido de la app (%s%s) en el horario nuevo '
                       'de TITSA (del %s al %s): la app no la%s ofrece. Hay que rehacer los recorridos con el GTFS (python3 '
                       'tools/gtfs_recorridos.py ZIP --escribir, y después python3 tools/gtfs_horarios.py ZIP --rehacer-no-pasa).'
                       % (l['numero'], hacia(l, int(sentido), nombres), len(ks), '' if len(ks) == 1 else 's',
                          '' if len(ks) == 1 else 'n', ej, '…' if len(ks) > 4 else '', s['desde'], s['hasta'],
                          '' if len(ks) == 1 else 's'))
    return out


def informe_no_pasa(r):
    """Lo que dice el GTFS de las paradas por las que no pasan las lineas de frecuencia (nota 127), para la consola."""
    m, nombres = r['salida']['no_pasa'], r['g'].get('nombres') or {}
    out = ['paradas por las que no pasan las lineas de frecuencia (nota 127): %d tramos en %d sentidos de %d lineas; '
           'distinto del noPasa de datos/titsa.js: %d sentidos'
           % (sum(len(t) for x in m.values() for t in x.values()), sum(len(x) for x in m.values()), len(m), len(r['no_pasa_distinto']))]
    for l, sentido, solo_g, solo_r, todas_g, todas_r in r['no_pasa_distinto']:
        out.append('  %-9s hacia %-28s el GTFS dice ademas %s; ya no %s' % (
            l['id'], hacia(l, sentido, nombres)[:28], tramos_de(solo_g) or '-', tramos_de(solo_r) or '-'))
    f = r.get('faltan', {})
    out.append('paradas por las que pasan y no estan en su recorrido (nota 128): %d sentidos de %d lineas' % (
        sum(len(x) for x in f.values()), len(f)))
    for lid, x in sorted(f.items()):
        for sentido, ks in sorted(x.items(), reverse=True):
            out.append('  %-9s %+d: %s' % (lid, int(sentido), ', '.join(ks)))
    return out


def informe_lineas(r):
    """El informe de siempre, linea a linea (lo que se ve en la consola)."""
    g, salida, informe, hc = r['g'], r['salida'], r['informe'], r['hc']
    viajes, sin = salida['lineas'], salida['sin_horario']
    out = ['GTFS %s (%s bytes, ficheros del %s), %d viajes en total' % (salida['fuente']['sha256'][:16], salida['fuente']['bytes'],
                                                                      salida['fuente']['fecha_del_zip'], g['todos_trips']),
           'fechas: del %s al %s (horario completo hasta %s%s)' % (salida['desde'], max(g['viajes_dia']), salida['hasta'],
           '' if not hc or hc['hasta_el_final'] else '; despues, los laborables bajan de %d a %d viajes' % (hc['referencia'], hc['despues'])),
           '%d lineas de pocas salidas; con horario, %d; sin, %d' % (len(g['fijas']), len(viajes), len(sin))]
    for l in g['fijas']:
        inf = informe.get(l['id'])
        v = viajes.get(l['id'], [])
        if not inf:
            out.append('  %-9s %-28s SIN: %s' % (l['id'], l['frecuencia'][:28], sin.get(l['id'])))
            continue
        salidas = sorted({hora(int(x[3].split(',')[0])) + ('>' if x[0] > 0 else '<') for x in v})
        out.append('  %-9s %-28s %3d viajes: %3d casan (%d ida, %d vuelta; %d distintos), %d sin casar, %d de la otra del numero, %d fuera de fechas; salidas %s'
                   % (l['id'], l['frecuencia'][:28], inf['trips'], inf['casan'], inf['ida'], inf['vuelta'], inf.get('distintos', 0), len(inf['sin_casar']),
                      inf['de_la_hermana'], inf['fuera_de_fechas'], ' '.join(salidas[:14]) + (' …' if len(salidas) > 14 else '')))
        pr = sorted(inf['proporciones'])
        if pr:
            bandas = [sum(1 for x in pr if lo <= x < hi) for lo, hi in ((0, .5), (.5, .8), (.8, .95), (.95, 1.01))]
            out.append('             parte de sus paradas en el recorrido: menos de la mitad %d, de 0,5 a 0,8 %d, de 0,8 a 0,95 %d, mas %d; %d paradas por cercania'
                       % (bandas[0], bandas[1], bandas[2], bandas[3], inf['por_cercania']))
        for tid, por in inf['sin_casar'][:3]:
            out.append('             sin casar: viaje %s, %s' % (tid, por))
        if l['id'] in sin:
            out.append('             SIN: ' + sin[l['id']])
    out.append('datos/titsa-horarios.json: %d bytes, %d servicios' % (len(r['texto'].encode('utf-8')), len(salida['servicios'])))
    return out


def n_viajes(h):
    return sum(len(v) for v in (h.get('lineas') or {}).values())


def horas_sin_salida(salida, fijas):
    """Las horas que dice la frecuencia de una linea en datos/titsa.js («09:30 · vuelta 16:00», «23:30 · 01:05 · 03:05»)
    y que en el horario nuevo ya no son la primera parada de ningun viaje suyo: [(linea, frecuencia, [horas])]. Esas
    frases las ensena el panel de guaguas, y la app fuera de las fechas del fichero; el robot no las cambia."""
    out = []
    for l in fijas or []:
        viajes = salida['lineas'].get(l['id'])
        horas = re.findall(r'\b\d{1,2}:\d{2}\b', l.get('frecuencia') or '')
        if not viajes or not horas:
            continue
        cab = {'%02d:%02d' % ((int(v[3].split(',')[0]) % 1440) // 60, int(v[3].split(',')[0]) % 60) for v in viajes}
        malas = [h for h in horas if h.zfill(5) not in cab]
        if malas:
            out.append((l, malas))
    return out


# La frecuencia de las lineas de pocas salidas en el panel (nota 124, 9 de diciembre de 2026; Jerome: «Si a los 3»):
# «[dias, ]N salidas/día», «A-B salidas/día» o «1 salida/día». Por cada dia del horario completo y cada sentido en que
# sale, sus salidas: de la que menos a la que mas. Los dias, delante: «L-V, » si no sale sabados ni domingos ni
# festivos, «L-S, » si no sale domingos ni festivos, «S-D y festivos, » si no sale de lunes a viernes, nada si sale
# todos. Un festivo es un dia de lunes a viernes con menos de tres cuartos de los viajes de toda la red de la mediana
# de los laborables (el 8 de diciembre de 2026, 4.322; la mediana, 6.204): cuenta como domingo.
FRASE_SALIDAS = re.compile(r'(L-V, |L-S, |S-D y festivos, )?(\d+)(?:-(\d+))? salidas?/día')
DIAS_DE = {'LSD': '', 'L': 'L-V, ', 'LS': 'L-S, ', 'SD': 'S-D y festivos, '}


def festivos(viajes_dia, desde, hasta, laborable=None):
    """Los dias de lunes a viernes de desde a hasta con menos de 3/4 de los viajes de un laborable: los que se dan (24 de
    diciembre de 2026: de un viernes festivo al domingo no hay otro laborable con que compararlo) o la mediana de esos
    dias."""
    dias = [desde + dt.timedelta(days=k) for k in range((hasta - desde).days + 1)]
    lab = sorted(viajes_dia.get(d, 0) for d in dias if d.weekday() < 5)
    if not lab:
        return set()
    med = laborable or lab[len(lab) // 2]
    return {d for d in dias if d.weekday() < 5 and viajes_dia.get(d, 0) < 0.75 * med}


def regla_salidas(salida, lid, fest):
    """La frecuencia de la linea con la regla de la nota 124: (dias, la que menos, la que mas). dias es «L», «LS», «SD»,
    «LSD» u otra combinacion; None si la linea no tiene viajes en el fichero."""
    desde = dt.date.fromisoformat(salida['desde'])
    n = (dt.date.fromisoformat(salida['hasta']) - desde).days + 1
    cuenta = defaultdict(int)
    for s, sid, i0, cad in salida['lineas'].get(lid, []):
        m = salida['servicios'][sid]
        for k in range(n):
            if m[k] == '1':
                cuenta[(k, s)] += 1
    if not cuenta:
        return None
    def cat(k):
        d = desde + dt.timedelta(days=k)
        return 'D' if d.weekday() == 6 or d in fest else ('S' if d.weekday() == 5 else 'L')
    vistos = {cat(k) for k, s in cuenta}
    return ''.join(x for x in 'LSD' if x in vistos), min(cuenta.values()), max(cuenta.values())


def frase_salidas(dias, a, b):
    """La frase de la regla: «L-S, 3-11 salidas/día»; con unos dias que no tienen frase, se dicen («(dias L, D) …»)."""
    n = '1 salida/día' if a == b == 1 else ('%d salidas/día' % a if a == b else '%d-%d salidas/día' % (a, b))
    return DIAS_DE[dias] + n if dias in DIAS_DE else '(días %s) %s' % (', '.join(dias), n)


def frases_del_horario(salida, fijas, fest):
    """Nota 125: la frase de la frecuencia de cada linea de pocas salidas cuya frecuencia en datos/titsa.js es de
    salidas al dia, con la regla de la nota 124: {id: frase}. El panel de guaguas ensena esa, y no la de datos/titsa.js,
    dentro de las fechas del fichero. Solo con un horario completo de VENTANA_FRASES dias o mas, y solo las frases que la
    app sabe decir en sus once idiomas: «(días S) 5 salidas/día» no se escribe, y el panel sigue con la suya."""
    desde, hasta = dt.date.fromisoformat(salida['desde']), dt.date.fromisoformat(salida['hasta'])
    if (hasta - desde).days + 1 < VENTANA_FRASES:
        return {}
    out = {}
    for l in fijas or []:
        if not FRASE_SALIDAS.fullmatch(l.get('frecuencia') or ''):
            continue
        r = regla_salidas(salida, l['id'], fest)
        if r and r[0] in DIAS_DE:
            out[l['id']] = frase_salidas(*r)
    return out


def salidas_que_no_casan(salida, fijas, fest):
    """Las lineas de pocas salidas cuya frecuencia de datos/titsa.js es de salidas al dia y no casa con el horario nuevo:
    otros dias, o un numero que no se toca con el de ahora («6 salidas/día» y ahora 2-3; «6» y ahora 5-7 si casa).
    Desde la nota 125, sin las que tienen su frase en «frecuencias» (el panel ensena esa). [(linea, la frase de ahora)]."""
    out = []
    frases = salida.get('frecuencias') or {}
    for l in fijas or []:
        if l['id'] in frases:
            continue
        m = FRASE_SALIDAS.fullmatch(l.get('frecuencia') or '')
        r = regla_salidas(salida, l['id'], fest) if m else None
        if not r:
            continue
        dias, a, b = r
        a_t = int(m.group(2))
        b_t = int(m.group(3) or a_t)
        if DIAS_DE.get(dias) != (m.group(1) or '') or b < a_t or a > b_t:
            out.append((l, frase_salidas(dias, a, b)))
    return out


def juzgar(salida, viejo, hoy, fijas=None, fest=None, extra=None, perdidas=None, sin_ficha=None, festivos_hasta=None):
    """(nivel, motivos): lo que el robot tiene que decir de este fichero. Con las lineas de pocas salidas de
    datos/titsa.js (fijas), mira tambien lo que dicen sus frecuencias: las horas, y las salidas al dia (con fest, los
    festivos del horario, que cuentan como domingo). extra: mas avisos (los de avisos_no_pasa, nota 127). perdidas: las
    lineas que se quedan sin horario aunque TITSA las da (si no se dice, todas las que tenia el fichero de antes y no el
    nuevo); sin_ficha: {id: en cuantos dias sale} de las que van sin horario; festivos_hasta: hasta que dia llega la lista
    de los festivos oficiales."""
    alarma, aviso = [], []
    hasta = dt.date.fromisoformat(salida['hasta'])
    quedan = (hasta - hoy).days
    if quedan < 0:
        alarma.append('El horario completo de TITSA se acabó el %s: la app ha vuelto a su estimación en las líneas de pocas salidas.' % hasta)
    elif quedan < AVISO_DIAS:
        aviso.append('El horario completo de TITSA solo llega hasta el %s (%d días desde hoy, %s).' % (hasta, quedan, hoy))
    # 24-12-2026: las que TITSA no da en esas fechas (0 dias) y las que van sin sus horas de paso (TITSA no las pone) no
    # son un aviso: no hay nada que mirar, y van en el informe
    malas = {k: v for k, v in salida['sin_horario'].items()
             if sin_ficha is None or (sin_ficha.get(k) != 0 and not v.startswith(SIN_HORAS))}
    if malas:
        aviso.append('Líneas de pocas salidas sin horario: ' + '; '.join('%s (%s)' % (k, v) for k, v in sorted(malas.items())) + '.')
    if festivos_hasta and (festivos_hasta - hoy).days < FESTIVOS_DIAS:
        aviso.append('Los festivos oficiales (tools/datos/festivos-tenerife.json) solo llegan hasta el %s: hay que añadir los del '
                     'año siguiente, del BOE, que los publica en octubre.' % festivos_hasta)
    for l, malas in horas_sin_salida(salida, fijas):
        aviso.append('La frecuencia de la %s en datos/titsa.js dice «%s», y en el horario nuevo de TITSA %s ya no %s la salida '
                     'de ningún viaje suyo: hay que cambiarla a mano (la enseña el panel de guaguas, y la app fuera de las '
                     'fechas del fichero).' % (l['numero'], l['frecuencia'], ', '.join(malas), 'es' if len(malas) == 1 else 'son'))
    corto = (dt.date.fromisoformat(salida['hasta']) - dt.date.fromisoformat(salida['desde'])).days + 1 < VENTANA_FRASES
    for l, ahora in ([] if corto else salidas_que_no_casan(salida, fijas, fest or set())):
        aviso.append('La frecuencia de la %s en datos/titsa.js dice «%s», y el horario nuevo de TITSA (del %s al %s) da «%s», '
                     'que el panel de guaguas no sabe decir: enseña la de datos/titsa.js, y hay que cambiarla a mano, con su '
                     'fila de FREQ_I18N en los once idiomas si es una frase nueva.' % (l['numero'], l['frecuencia'], salida['desde'], salida['hasta'], ahora))
    aviso.extend(extra or [])
    if viejo:
        lv, ln = len(viejo.get('lineas') or {}), len(salida['lineas'])
        vv, vn = n_viajes(viejo), n_viajes(salida)
        faltan = sorted(set(viejo.get('lineas') or {}) - set(salida['lineas'])) if perdidas is None else perdidas
        # los viajes, dia a dia (24-12-2026): solo los dias que estan en los dos ficheros; con otros dias (un puente, un
        # festivo) el total no dice nada
        comunes = []
        if horario_entero(viejo) and horario_entero(salida):
            d = max(viejo['desde'], salida['desde'])
            while d <= min(viejo['hasta'], salida['hasta']):
                comunes.append(d)
                d = (dt.date.fromisoformat(d) + dt.timedelta(days=1)).isoformat()
            # las que siguen en el nuevo y las que se han perdido; las que TITSA no da esos dias, no
            suyas = set(salida['lineas']) | set(faltan)
            dv, dn = viajes_de_los_dias(viejo, comunes, suyas), viajes_de_los_dias(salida, comunes, suyas)
        else:
            dv, dn = vv, vn
        if len(faltan) > PIERDE_LINEAS or dn < PIERDE_VIAJES * dv:
            alarma.append('El fichero nuevo tendría %d líneas y %d viajes; el de ahora tiene %d y %d. %sNo se escribe: hay que mirar '
                          'el GTFS de TITSA antes.' % (ln, vn, lv, vv,
                                                       'Se quedan sin horario, y TITSA las da: %s. ' % ', '.join(faltan[:12]) if faltan else ''))
        # 24-12-2026: que TITSA tenga cargado el primer dia: las lineas de frecuencia del fichero de ahora, en el nuevo
        fv, fn = set(viejo.get('ventanas') or {}), set(salida.get('ventanas') or {})
        if fv and len(fv - fn) > vigia_titsa.FALTAN_LINEAS * len(fv):
            alarma.append('Al horario nuevo de TITSA (del %s al %s) le faltan %d de las %d líneas de frecuencia del fichero de ahora '
                          '(%s…): TITSA no tiene cargado ni el primer día. No se escribe: la app sigue con el fichero de ahora, '
                          'hasta el %s.' % (salida['desde'], salida['hasta'], len(fv - fn), len(fv),
                                             ', '.join(sorted(fv - fn)[:8]), viejo.get('hasta')))
        # la memoria (16 de diciembre de 2026): los viajes de un laborable del horario completo, contra los del fichero de
        # ahora. Cuando el GTFS ya no trae entero lo que viene y el corte llega a hoy, su propia referencia es la de despues
        # del corte, y la regla del horario completo no lo puede ver: el fichero de ahora, si.
        antes, ahora = (viejo.get('fuente') or {}).get('viajes_laborable'), (salida.get('fuente') or {}).get('viajes_laborable')
        if antes and ahora and ahora < UMBRAL_COMPLETO * antes and sin_ficha is not None:
            # 24-12-2026: con el horario cargado por sus lineas, menos viajes son menos viajes (un horario nuevo): se escribe
            aviso.append('TITSA pasa de %d a %d viajes cada laborable, con sus líneas cargadas: es un horario nuevo, y se ha escrito.' % (antes, ahora))
        elif antes and ahora and ahora < UMBRAL_COMPLETO * antes:
            alarma.append('El horario completo de TITSA baja de %d a %d viajes cada laborable (menos del %d %% de los del fichero '
                          'de ahora): es lo que pasa cuando su GTFS ya no trae entero lo que viene (el del 16-12-2026, 37 líneas '
                          'sin ningún viaje desde el 22-12). No se escribe: la app sigue con el fichero de ahora, hasta el %s, y '
                          'después con su estimación. Si es un horario nuevo de TITSA de verdad, se mira en una nota.'
                          % (antes, ahora, round(UMBRAL_COMPLETO * 100), viejo.get('hasta')))
    return ('alarma' if alarma else 'aviso' if aviso else 'en-orden'), alarma + aviso


def horario_entero(h):
    """Si un fichero trae sus fechas y sus servicios (los de prueba, a veces no)."""
    return isinstance(h.get('servicios'), dict) and isinstance(h.get('desde'), str) and isinstance(h.get('hasta'), str)


def leer_actual(ruta):
    try:
        h = json.load(io.open(ruta, encoding='utf-8'))
        return h if isinstance(h, dict) and isinstance(h.get('lineas'), dict) else None
    except Exception:
        return None


def ejecutar(a, bajar_fn=bajar_gtfs, hoy=None, salida_ruta=SALIDA, pedir=None):
    """Lo que hace el programa con sus opciones. Devuelve (codigo de salida, nivel, informe en Markdown)."""
    hoy = hoy or hoy_canarias()
    def valor(op):
        return a[a.index(op) + 1] if op in a and a.index(op) + 1 < len(a) else None
    informe_f, nivel_f = valor('--informe'), valor('--nivel')
    guardar_f, estado_f = valor('--guardar'), valor('--estado')   # nota 136
    webs_f = valor('--webs')   # 24-12-2026: lo que ya se ha leido de titsa.com en esta vuelta (tools/robot_recorridos.py)
    valores = {informe_f, nivel_f, guardar_f, estado_f, webs_f}
    zip_ruta = next((x for x in a if not x.startswith('-') and x not in valores), None)
    emitir, comprobar, bajar, forzar = ('--emitir' in a), ('--comprobar' in a), ('--bajar' in a), ('--forzar' in a)
    rehacer = '--rehacer-no-pasa' in a
    md = []
    codigo = 0
    estado = {'nivel': 'alarma', 'escrito': False, 'faltan': {}, 'no_pasa_entero': []}   # nota 136
    try:
        if bajar:
            datos = bajar_fn()
            if guardar_f:
                open(guardar_f, 'wb').write(datos)
        elif zip_ruta:
            datos = open(zip_ruta, 'rb').read()
        else:
            print(__doc__)
            return 2, None, ''
        viejo = leer_actual(salida_ruta)
        r = calcular(datos, ((viejo or {}).get('fuente') or {}).get('viajes_laborable'))
        # 24-12-2026: las lineas que ya no estan en el GTFS, en su pagina de titsa.com (solo el robot, que tiene la red)
        fuera = [n for _, n in r['lineas_del_gtfs'][1]]
        if webs_f and not bajar:
            with open(webs_f, encoding='utf-8') as f:
                r['webs'] = {k: tuple(v) for k, v in json.load(f).items()}
        else:
            r['webs'] = mirar_web(fuera, pedir or pedir_pagina()) if fuera and (pedir or (bajar and bajar_fn is bajar_gtfs)) else {}
    except (Abortado, SinAcceso, OSError) as e:
        abortado = isinstance(e, Abortado)
        motivo = ('ABORTADO: ' if abortado else 'No se pudo bajar el GTFS de TITSA: ' if bajar and isinstance(e, SinAcceso) else '') + str(e)
        print(motivo)
        nivel = 'alarma'
        md = ['# %s (alarma)' % TITULO_INCIDENCIA, '', motivo, '',
              'No se ha escrito nada: la app sigue con datos/titsa-horarios.json de antes y, fuera de sus fechas, con su estimación.']
        codigo = 2 if abortado else 1
    else:
        if rehacer:
            # nota 127: solo el noPasa de datos/titsa.js, con lo que dice este GTFS
            ruta = os.path.join(RAIZ, 'datos', 'titsa.js')
            antes = io.open(ruta, encoding='utf-8').read()
            despues = escribir_no_pasa(antes, r['salida']['no_pasa'], r['g']['frecuentes'], r['sin_ningun_dia'])
            m = r['salida']['no_pasa']
            print('noPasa del GTFS %s (horario completo del %s al %s): %d lineas, %d sentidos, %d tramos; datos/titsa.js %s'
                  % (r['salida']['fuente']['sha256'][:16], r['salida']['desde'], r['salida']['hasta'], len(m),
                     sum(len(x) for x in m.values()), sum(len(t) for x in m.values() for t in x.values()),
                     'ya lo decia: sin cambios' if despues == antes else 'reescrito'))
            if despues != antes:
                io.open(ruta, 'w', encoding='utf-8', newline='\n').write(despues)
            return 0, None, ''
        for x in informe_lineas(r):
            print(x)
        for x in informe_no_pasa(r):
            print(x)
        print('festivos (cuentan como domingo): ' + (', '.join(d.isoformat() for d in sorted(r['festivos'])) or 'ninguno'))
        nivel, motivos = juzgar(r['salida'], viejo, hoy, r['g']['fijas'], r['festivos'], avisos_no_pasa(r) + avisos_recorridos(r) + avisos_lineas(r)
                                + avisos_fuera(r, hoy) + avisos_quitadas(r), perdidas(r['g'], r['salida'], viejo) if viejo else None,
                                r['sin_ficha'] if (r['hc'] or {}).get('por_lineas') else None, r['festivos_hasta'])
        s = r['salida']
        de_salidas = sum(1 for l in r['g']['fijas'] if FRASE_SALIDAS.fullmatch(l.get('frecuencia') or ''))
        print('frecuencias del panel (nota 125): %d de las %d lineas de salidas al dia' % (len(s['frecuencias']), de_salidas))
        sv = s['sin_viajes']
        print('dias sin ningun viaje de las lineas de frecuencia (nota 132): %d lineas%s' % (len(sv), ''.join(
            '; %s, %d (%s)' % (k, len(v), ' '.join(v)) for k, v in sorted(sv.items()))))
        vt = s['ventanas']
        partidas = sorted(k for k, v in vt.items() if any(len(d) > 1 for x in v.values() for d in x))
        print('ventanas de servicio de las lineas de frecuencia (nota 139): %d lineas; con algun dia de dos o mas en un '
              'sentido (huecos de mas de %d minutos), %d' % (len(vt), HUECO, len(partidas)))
        npm = s['no_pasa']
        md = ['# %s (%s)' % (TITULO_INCIDENCIA, nivel), '',
              '- GTFS de TITSA: sha256 `%s`, %d bytes, ficheros del %s.' % (s['fuente']['sha256'], s['fuente']['bytes'], s['fuente']['fecha_del_zip']),
              '- Horario completo: del %s al %s (hoy es %s)%s.' % (s['desde'], s['hasta'], hoy, ''
                  if (dt.date.fromisoformat(s['hasta']) - dt.date.fromisoformat(s['desde'])).days + 1 >= VENTANA_FRASES else
                  '; de menos de %d días: no lleva las frecuencias del panel de guaguas, que enseña las de datos/titsa.js' % VENTANA_FRASES),
              '- Líneas de pocas salidas: %d; con horario, %d; viajes, %d.' % (len(r['g']['fijas']), len(s['lineas']), n_viajes(s)),
              '- Festivos (cuentan como domingo): %s.' % (', '.join(d.isoformat() for d in sorted(r['festivos'])) or 'ninguno'),
              '- Frecuencias del panel, del horario (nota 125): %d de las %d líneas de salidas al día.' % (len(s['frecuencias']), de_salidas),
              '- Paradas por las que no pasan las líneas de frecuencia (nota 127): %d tramos en %d sentidos de %d líneas; distinto '
              'del noPasa de datos/titsa.js en %d sentidos.' % (sum(len(t) for x in npm.values() for t in x.values()),
                                                                 sum(len(x) for x in npm.values()), len(npm), len(r['no_pasa_distinto'])),
              '- Sentidos que pasan por paradas que no están en su recorrido de la app (nota 128): %d.' % sum(len(x) for x in r['faltan'].values()),
              '- Líneas de frecuencia con días del horario completo sin ningún viaje (nota 132; la app no las ofrece esos días): %d%s.'
              % (len(sv), ''.join('%s%s (%s)' % ('; ' if i else ': ', k, ', '.join(v)) for i, (k, v) in enumerate(sorted(sv.items())))),
              '- Ventanas de servicio de las líneas de frecuencia (nota 139; A→B no las ofrece fuera de ellas): %d líneas; '
              'con algún día con dos o más en un sentido (huecos de más de dos horas), %d.' % (len(vt), len(partidas)),
              '- Líneas del GTFS con viajes en el horario completo que la app no tiene: %d; líneas de la app que el GTFS ya no '
              'tiene: %d (líneas nuevas y quitadas, 19-12-2026).' % (len(r['lineas_del_gtfs'][0]), len(r['lineas_del_gtfs'][1])),
              '- Líneas que la app tiene fuera de servicio (fueraDeServicio; A→B no las ofrece): %d%s.' % (
                  len(r['fuera_de_servicio']), ''.join('%sla %s (comprobado el %s; el GTFS %s)' % (
                      '; ' if i else ': ', num, visto, 'trae viajes suyos' if viajes else 'no trae ninguno')
                      for i, (lid, num, visto, fuente, viajes) in enumerate(r['fuera_de_servicio']))),
              '- Paradas que la app no da a una línea aunque el GTFS las lleve (tools/datos/paradas-quitadas.json): %d%s.' % (
                  len(r['g']['quitadas']), ''.join('%sla %s de la %s (%s; %d filas de viajes quitadas)' % (
                      '; ' if i else ': ', parada, r['g']['reglas_quitadas'][(num, parada)]['linea'],
                      r['g']['reglas_quitadas'][(num, parada)]['nombre'], n)
                      for i, ((num, parada), n) in enumerate(sorted(r['g']['quitadas'].items()))))]
        pausa, quietas = en_pausa(r), sorted(k for k, n in r['sin_ficha'].items() if n == 0)
        if pausa:
            md.append('- Líneas de días lectivos que TITSA no da ahora (vacaciones; lo dice su página): %s. La app dice «Hoy no sale», '
                      'no las ofrece, y vuelven solas con el GTFS.' % ', '.join('[la %s](%s)' % (n, url) for n, _, url in pausa))
        if quietas:
            md.append('- Líneas de pocas salidas sin ningún viaje en estas fechas (la app dice «Hoy no sale»): %s.' % ', '.join(quietas))
        if motivos:
            md += ['', 'Lo que hay que mirar:', ''] + ['- ' + m for m in motivos]
        md += ['', 'Lo hace tools/gtfs_horarios.py (nota 122).']
        for m in motivos:
            print(('ALARMA: ' if nivel == 'alarma' else 'AVISO: ') + m)
        if comprobar:
            actual = io.open(salida_ruta, encoding='utf-8').read() if os.path.exists(salida_ruta) else ''
            if actual != r['texto']:
                print('DISTINTO: datos/titsa-horarios.json no es el que sale de este ZIP')
                codigo = 1
            else:
                print('IGUAL: datos/titsa-horarios.json es el que sale de este ZIP')
        if emitir:
            if nivel == 'alarma' and not forzar:
                print('NO ESCRITO: con alarma no se escribe (--forzar para escribirlo igual)')
                md += ['', 'No se ha escrito el fichero nuevo.']
            else:
                io.open(salida_ruta, 'w', encoding='utf-8', newline='\n').write(r['texto'])
                print('escrito ' + os.path.relpath(salida_ruta, RAIZ))
                estado['escrito'] = True
        if nivel == 'alarma' and (emitir or bajar):
            codigo = max(codigo, 1)
        # nota 136: lo que tools/robot_recorridos.py mira para saber si hay recorridos que rehacer: las paradas por las
        # que pasa una linea de frecuencia y no estan en su recorrido (nota 128), y los sentidos que dejan de pasar, o
        # vuelven a pasar, por todas sus paradas (nota 127)
        # 24-12-2026: y cuantos laborables normales trae lo cargado: con pocos, los recorridos no se rehacen todavia
        estado.update(nivel=nivel, webs=r['webs'], faltan=r['faltan'], desde=s['desde'], hasta=s['hasta'], sha256=s['fuente']['sha256'],
                      no_pasa_entero=[[l['id'], sentido, bool(todas_g)] for l, sentido, solo_g, solo_r, todas_g, todas_r
                                      in r['no_pasa_distinto'] if todas_g != todas_r],
                      laborables=laborables_normales(r['g']['viajes_dia'], dt.date.fromisoformat(s['desde']), dt.date.fromisoformat(s['hasta']),
                                                     r['festivos'], vigia_titsa.leer_festivos()[0]))
    if informe_f:
        io.open(informe_f, 'w', encoding='utf-8').write('\n'.join(md) + '\n')
    if nivel_f:
        io.open(nivel_f, 'w', encoding='utf-8').write(nivel + '\n')
    if estado_f:
        io.open(estado_f, 'w', encoding='utf-8').write(json.dumps(estado, ensure_ascii=False, sort_keys=True) + '\n')
    return codigo, nivel, '\n'.join(md)


# ───────────────────────────────────────────── sus controles, sin red

def zip_de_prueba(viajes, dias=14, inicio=dt.date(2099, 1, 5), extra_paradas=None, solo_dias=None, rutas_sin_viajes=()):
    """Un GTFS pequeño: viajes = [(numero, trip_id, [(stop_id, 'HH:MM:SS'), ...])], todos los dias del rango; los de
    solo_dias ({trip_id: [k, ...]}, nota 127), solo esos dias (k desde inicio), con su propio servicio. Y las rutas de
    rutas_sin_viajes (numeros, nota 132), sin ningun viaje."""
    lineas, alias, coords = leer_red_app()
    solo_dias = solo_dias or {}
    b = io.BytesIO()
    with zipfile.ZipFile(b, 'w') as z:
        z.writestr('agency.txt', 'agency_id,agency_name,agency_url,agency_timezone\nTITSA,TITSA,https://titsa.com,Atlantic/Canary\n')
        nums = sorted({v[0] for v in viajes} | set(rutas_sin_viajes))
        z.writestr('routes.txt', 'route_id,agency_id,route_short_name,route_long_name,route_type\n' +
                   ''.join('R%s,TITSA,%s,prueba,3\n' % (n, n) for n in nums))
        z.writestr('trips.txt', 'route_id,service_id,trip_id,trip_headsign,shape_id\n' +
                   ''.join('R%s,%s,%s,prueba,\n' % (v[0], ('S_' + v[1]) if v[1] in solo_dias else 'S1', v[1]) for v in viajes))
        st = 'trip_id,arrival_time,departure_time,stop_id,stop_sequence\n'
        usadas = set()
        for v in viajes:
            for n, (sid, t) in enumerate(v[2]):
                st += '%s,%s,%s,%s,%d\n' % (v[1], t, t, sid, n + 1)
                usadas.add(sid)
        z.writestr('stop_times.txt', st)
        pos = dict(coords)
        pos.update(extra_paradas or {})
        z.writestr('stops.txt', 'stop_id,stop_name,stop_lat,stop_lon\n' +
                   ''.join('%s,parada,%.6f,%.6f\n' % (sid, pos[sid][0], pos[sid][1]) for sid in sorted(usadas)))
        z.writestr('calendar_dates.txt', 'service_id,date,exception_type\n' +
                   ''.join('S1,%s,1\n' % (inicio + dt.timedelta(days=k)).strftime('%Y%m%d') for k in range(dias)) +
                   ''.join('S_%s,%s,1\n' % (t, (inicio + dt.timedelta(days=k)).strftime('%Y%m%d')) for t, ks in sorted(solo_dias.items()) for k in ks))
    return b.getvalue()


def probar():
    import tempfile
    fallos = []

    def ok(c, txt):
        print(('  OK  ' if c else '  MAL ') + txt)
        if not c:
            fallos.append(txt)

    lineas, alias, coords = leer_red_app()
    L = {l['id']: l for l in lineas}
    rec = L['bus-348']['paradas']
    hhmm = lambda m: '%02d:%02d:00' % (m // 60, m % 60)
    # la 348: un viaje en el sentido del recorrido (16:00, un minuto por parada), otro al reves (09:30), uno que solo
    # toca una parada del recorrido (no casa) y uno con una parada que no es de TITSA_PARADAS a 50 m de la sexta
    ida = [(k, hhmm(960 + n)) for n, k in enumerate(rec)]
    vuelta = [(k, hhmm(570 + n)) for n, k in enumerate(reversed(rec))]
    suelto = [(rec[3], '12:00:00'), ('X1', '12:05:00'), ('X2', '12:10:00')]
    la, lo = coords[rec[5]]
    cerca = {'X1': (la + 0.3, lo + 0.3), 'X2': (la + 0.31, lo + 0.31), 'X50': (la + 50 / 110540, lo)}
    otro = [(k, hhmm(1200 + n)) for n, k in enumerate(rec)]
    otro[5] = ('X50', otro[5][1])
    datos = zip_de_prueba([('348', 'T1', ida), ('348', 'T2', vuelta), ('348', 'T3', suelto), ('348', 'T4', otro)], extra_paradas=cerca)
    r = calcular(datos)
    s = r['salida']
    v = s['lineas'].get('bus-348', [])
    ok(len(v) == 3, 'la 348: casan los tres viajes que tocan su recorrido (%d)' % len(v))
    ok([x[0] for x in v].count(1) == 2 and [x[0] for x in v].count(-1) == 1, 'dos en el sentido del recorrido y uno al revés')
    t1 = next((x for x in v if x[0] == 1 and x[3].startswith('960,')), None)
    ok(t1 is not None and t1[2] == 0 and t1[3] == ','.join(['960'] + ['1'] * (len(rec) - 1)), 'el de las 16:00: desde el índice 0, un minuto por parada')
    t2 = next((x for x in v if x[0] == -1), None)
    ok(t2 is not None and t2[2] == len(rec) - 1 and t2[3].split(',')[0] == '570', 'el de las 09:30, al revés: desde el último índice')
    t4 = next((x for x in v if x[0] == 1 and x[3].startswith('1200,')), None)
    ok(t4 is not None and t4[3].split(',')[5] == '1', 'la parada a 50 m de la sexta cuenta como la sexta (por cercanía)')
    ok(len(r['informe']['bus-348']['sin_casar']) == 1, 'el que solo toca una parada del recorrido no entra')
    ok(s['desde'] == '2099-01-05' and s['hasta'] == '2099-01-18' and list(s['servicios'].values()) == ['1' * 14], 'las fechas y el servicio de los 14 días')
    ok('bus-342' in s['sin_horario'], 'una línea de pocas salidas sin rutas en el GTFS va a «sin_horario»')
    # el nivel
    n, m = juzgar(s, None, dt.date(2099, 1, 5))
    ok(n == 'aviso' and any('sin horario' in x for x in m), 'líneas sin horario: aviso')
    s2 = dict(s, sin_horario={})
    ok(juzgar(s2, None, dt.date(2099, 1, 5))[0] == 'en-orden', 'todo con horario y 13 días por delante: en orden')
    ok(juzgar(s2, None, dt.date(2099, 1, 16))[0] == 'en-orden' and juzgar(s2, None, dt.date(2099, 1, 17))[0] == 'aviso',
       'el horario completo se acaba en 2 días: en orden (TITSA carga por semanas); en 1: aviso')
    ok(juzgar(s2, None, dt.date(2099, 1, 19))[0] == 'alarma', 'el horario completo ya se acabó: alarma')
    # la memoria (16-12-2026): los viajes de un laborable, contra los del fichero de ahora
    ok(isinstance(s['fuente'].get('viajes_laborable'), int) and s['fuente']['viajes_laborable'] > 0,
       'el fichero lleva los viajes de un laborable de su horario completo (%s)' % s['fuente'].get('viajes_laborable'))
    con = lambda h, v: dict(h, fuente=dict(h['fuente'], viajes_laborable=v))
    n, m = juzgar(con(s2, 4022), con(s2, 6420), dt.date(2099, 1, 5))
    ok(n == 'alarma' and any('de 6420 a 4022' in x and 'No se escribe' in x and 'hasta el 2099-01-18' in x for x in m),
       'con menos del 80 % de los viajes de un laborable del fichero de ahora (6420 → 4022, como el 22-12-2026): alarma, no se escribe')
    ok(juzgar(con(s2, 6166), con(s2, 6420), dt.date(2099, 1, 5))[0] == 'en-orden', 'con el 96 % (6420 → 6166): en orden')
    viejo_sin = dict(s2, fuente={k: v for k, v in s2['fuente'].items() if k != 'viajes_laborable'})
    ok(juzgar(con(s2, 4022), viejo_sin, dt.date(2099, 1, 5))[0] == 'en-orden', 'un fichero de antes sin la cifra: no se compara')
    # las horas de las frecuencias de datos/titsa.js: la de la 348 de verdad («09:30 · vuelta 16:00»), con sus dos salidas
    # en el GTFS de prueba, en orden; con otra hora, aviso con la línea y la hora
    f348 = [L['bus-348']]
    ok(re.findall(r'\d{1,2}:\d{2}', L['bus-348']['frecuencia']) == ['09:30', '16:00'] and juzgar(s2, None, dt.date(2099, 1, 5), f348)[0] == 'en-orden',
       'la frecuencia de la 348 («%s»): sus horas son salidas del GTFS, en orden' % L['bus-348']['frecuencia'])
    n, m = juzgar(s2, None, dt.date(2099, 1, 5), [dict(L['bus-348'], frecuencia='09:45 · vuelta 16:00')])
    ok(n == 'aviso' and any('348' in x and '09:45' in x and '16:00' not in x.split('TITSA')[-1] for x in m),
       'una frecuencia con una hora que ya no es una salida («09:45 · vuelta 16:00»): aviso, con la línea y esa hora')
    # las frecuencias de salidas al dia (nota 124): del 5 (lunes) al 18 de enero de 2099, con el miercoles 7 festivo
    lun = dt.date(2099, 1, 5)
    vd = {lun + dt.timedelta(days=k): (4000 if (lun + dt.timedelta(days=k)).weekday() >= 5 else 6000) for k in range(14)}
    ok(festivos(vd, lun, lun + dt.timedelta(days=13)) == set(), 'sin un laborable con pocos viajes, ningún festivo')
    vd[lun + dt.timedelta(days=2)] = 4300
    vd[lun + dt.timedelta(days=3)] = 4800
    fest = festivos(vd, lun, lun + dt.timedelta(days=13))
    ok(fest == {lun + dt.timedelta(days=2)}, 'el miércoles con 4.300 viajes es festivo (menos de 3/4 de 6.000); el jueves con 4.800, no')
    mascara = lambda f: ''.join('1' if f(lun + dt.timedelta(days=k)) else '0' for k in range(14))
    serv = {'lv': mascara(lambda d: d.weekday() < 5 and d not in fest), 'ls': mascara(lambda d: d.weekday() < 6 and d not in fest),
            'sd': mascara(lambda d: d.weekday() >= 5 or d in fest), 'to': mascara(lambda d: True), 'sa': mascara(lambda d: d.weekday() == 5)}
    def sal(*viajes):   # viajes: (sentido, servicio, cuantos)
        return {'desde': lun.isoformat(), 'hasta': (lun + dt.timedelta(days=13)).isoformat(), 'servicios': serv,
                'sin_horario': {}, 'lineas': {'bus-X': [[s, sid, 0, '600'] for s, sid, c in viajes for _ in range(c)]}}
    def linea(f):
        return [{'id': 'bus-X', 'numero': 'X', 'frecuencia': f}]
    def aviso_de(f, *viajes):
        return salidas_que_no_casan(sal(*viajes), linea(f), fest)
    ok(regla_salidas(sal((1, 'lv', 3), (-1, 'lv', 3)), 'bus-X', fest) == ('L', 3, 3) and not aviso_de('L-V, 3 salidas/día', (1, 'lv', 3), (-1, 'lv', 3)),
       '«L-V, 3 salidas/día» y sale 3 veces cada laborable en cada sentido: sin aviso')
    x = aviso_de('L-V, 3 salidas/día', (1, 'ls', 3))
    ok(len(x) == 1 and x[0][1] == 'L-S, 3 salidas/día', '… y si ahora sale también los sábados: aviso, con la frase de ahora (%s)' % (x and x[0][1]))
    ok(not aviso_de('6 salidas/día', (1, 'to', 5), (-1, 'to', 7)), '«6 salidas/día» y ahora de 5 a 7: se tocan, sin aviso')
    x = aviso_de('6 salidas/día', (1, 'to', 2), (-1, 'to', 3))
    ok(len(x) == 1 and x[0][1] == '2-3 salidas/día', '«6 salidas/día» y ahora de 2 a 3: aviso (%s)' % (x and x[0][1]))
    ok(not aviso_de('S-D y festivos, 5 salidas/día', (1, 'sd', 5)), '«S-D y festivos»: sale sábados, domingos y el festivo, sin aviso')
    x = aviso_de('S-D y festivos, 5 salidas/día', (1, 'sa', 5))
    ok(len(x) == 1 and x[0][1] == '(días S) 5 salidas/día', 'y si ahora solo sale los sábados: aviso, con los días (%s)' % (x and x[0][1]))
    x = aviso_de('L-V, 1 salida/día', (1, 'lv', 1), (1, 'sd', 1))
    ok(len(x) == 1 and x[0][1] == '1 salida/día', '«L-V, 1 salida/día» y ahora sale todos los días: aviso, «1 salida/día»')
    ok(not aviso_de('09:30 · vuelta 16:00', (1, 'to', 1)) and not aviso_de('Madrugada', (1, 'to', 1)) and not aviso_de('L-V, 3 salidas/día'),
       'una frecuencia que no es de salidas al día, o una línea sin viajes: no la mira')
    # las frecuencias del panel (nota 125): la frase de cada línea de salidas al día va en «frecuencias», con 7 días o más
    # de horario completo y unos días que el panel sabe decir; el aviso, solo de las que no se pueden escribir
    s14 = sal((1, 'to', 2), (-1, 'to', 2))
    ok(frases_del_horario(s14, linea('6 salidas/día'), fest) == {'bus-X': '2 salidas/día'},
       'frecuencias: «6 salidas/día» y ahora sale 2 veces al día en cada sentido: la del horario, «2 salidas/día»')
    ok(frases_del_horario(sal((1, 'lv', 3), (-1, 'ls', 4)), linea('L-V, 3 salidas/día'), fest) == {'bus-X': 'L-S, 3-4 salidas/día'},
       'frecuencias: con sus días y de la que menos a la que más («L-S, 3-4 salidas/día»)')
    ok(frases_del_horario(s14, linea('09:30 · vuelta 16:00'), fest) == {} and frases_del_horario(s14, linea('Madrugada'), fest) == {},
       'frecuencias: una que no es de salidas al día no se cambia')
    ok(frases_del_horario(sal((1, 'sa', 5)), linea('S-D y festivos, 5 salidas/día'), fest) == {},
       'frecuencias: solo los sábados, «(días S) 5 salidas/día», no se escribe (el panel no lo sabe decir)')
    s6 = dict(s14, hasta=(lun + dt.timedelta(days=5)).isoformat(), servicios={k: v[:6] for k, v in serv.items()})
    ok(frases_del_horario(s6, linea('6 salidas/día'), fest) == {}, 'frecuencias: con 6 días de horario completo, ninguna')
    n, m = juzgar(dict(s14, frecuencias=frases_del_horario(s14, linea('6 salidas/día'), fest)), None, lun, linea('6 salidas/día'), fest)
    ok(n == 'en-orden', 'juzgar: «6 salidas/día» y el horario da «2 salidas/día», con su frase en «frecuencias»: sin aviso (el panel enseña esa)')
    ssa = sal((1, 'sa', 5))
    n, m = juzgar(dict(ssa, frecuencias=frases_del_horario(ssa, linea('S-D y festivos, 5 salidas/día'), fest)), None, lun,
                  linea('S-D y festivos, 5 salidas/día'), fest)
    ok(n == 'aviso' and any('«S-D y festivos, 5 salidas/día»' in y and '«(días S) 5 salidas/día»' in y and 'no sabe decir' in y
                            and 'FREQ_I18N' in y for y in m),
       'juzgar: solo los sábados, sin frase: aviso con la línea, la de datos/titsa.js (la que enseña el panel) y la de ahora')
    n, m = juzgar(dict(s6, frecuencias={}), None, lun, linea('6 salidas/día'), fest)
    ok(n == 'en-orden' and not any('«2 salidas/día»' in y for y in m),
       'juzgar: 6 días de horario completo no es un aviso (TITSA carga por semanas; el informe dice que no lleva las frecuencias)')
    # y calcular: una línea de salidas al día del GTFS de prueba lleva su frase; con 5 días de horario, ninguna
    lsal = next(l for l in lineas if FRASE_SALIDAS.fullmatch(l['frecuencia']) and len(l['paradas']) >= 2
                and len(set(l['paradas'])) == len(l['paradas']) and all(k in coords for k in l['paradas']))
    dos = [(lsal['numero'], 'F%d' % k, [(p, hhmm(480 + 300 * k + n)) for n, p in enumerate(lsal['paradas'])]) for k in range(2)]
    sf = calcular(zip_de_prueba(dos))['salida']
    ok(sf['frecuencias'] == {lsal['id']: '2 salidas/día'},
       'calcular: la %s («%s») sale 2 veces al día en el GTFS de prueba, y «frecuencias» dice «2 salidas/día»' % (lsal['numero'], lsal['frecuencia']))
    sf5 = calcular(zip_de_prueba(dos, dias=5))['salida']
    ok(sf5['frecuencias'] == {} and sf5['hasta'] == '2099-01-09', 'calcular: con 5 días de horario completo, «frecuencias» va vacío')
    ok(s['frecuencias'] == {}, 'calcular: la 348 («%s») no es de salidas al día: no va en «frecuencias»' % L['bus-348']['frecuencia'])
    viejo = {'lineas': {'bus-%d' % k: [[1, '0', 0, '600']] * 10 for k in range(45)}}
    n, m = juzgar(s2, viejo, dt.date(2099, 1, 5))
    ok(n == 'alarma' and any('No se escribe' in x for x in m), 'un fichero nuevo que pierde líneas y viajes: alarma')
    # ejecutar: con alarma no escribe; sin red, alarma con su motivo; el informe y el nivel siempre
    with tempfile.TemporaryDirectory() as d:
        dest = os.path.join(d, 'h.json')
        io.open(dest, 'w', encoding='utf-8').write(json.dumps(viejo))
        antes = io.open(dest, encoding='utf-8').read()
        zr = os.path.join(d, 'g.zip')
        open(zr, 'wb').write(datos)
        inf, niv = os.path.join(d, 'i.md'), os.path.join(d, 'n.txt')
        c, n, md = ejecutar([zr, '--emitir', '--informe', inf, '--nivel', niv], hoy=dt.date(2099, 1, 5), salida_ruta=dest)
        ok(c == 1 and n == 'alarma' and io.open(dest, encoding='utf-8').read() == antes, 'con alarma no se escribe y sale 1')
        ok(io.open(niv, encoding='utf-8').read().strip() == 'alarma' and TITULO_INCIDENCIA in io.open(inf, encoding='utf-8').read(),
           'deja su nivel y su informe, con el título de la incidencia')
        os.remove(dest)
        c, n, md = ejecutar([zr, '--emitir'], hoy=dt.date(2099, 1, 5), salida_ruta=dest)
        ok(c == 0 and os.path.exists(dest) and json.load(io.open(dest, encoding='utf-8')) == s, 'sin fichero de antes y con aviso, lo escribe')
        c, n, md = ejecutar([zr, '--comprobar'], hoy=dt.date(2099, 1, 5), salida_ruta=dest)
        ok(c == 0, '--comprobar con el mismo ZIP: igual, sale 0')
        def caida():
            raise SinAcceso('el servidor responde HTTP 503')
        c, n, md = ejecutar(['--bajar', '--emitir', '--informe', inf, '--nivel', niv], bajar_fn=caida, hoy=dt.date(2099, 1, 5), salida_ruta=dest)
        ok(c == 1 and n == 'alarma' and 'HTTP 503' in io.open(inf, encoding='utf-8').read(), 'sin poder bajar el GTFS: alarma, con el motivo en el informe')
        ok(io.open(niv, encoding='utf-8').read().strip() == 'alarma', '… y su nivel')
        roto = os.path.join(d, 'roto.zip')
        open(roto, 'wb').write(b'<html>no es un zip</html>')
        c, n, md = ejecutar([roto, '--emitir', '--nivel', niv], hoy=dt.date(2099, 1, 5), salida_ruta=dest)
        ok(c == 2 and n == 'alarma' and 'ABORTADO' in md, 'un ZIP que no es un ZIP: ABORTADO, alarma, sale 2')
        # nota 136: --guardar deja el ZIP que ha bajado, y --estado, lo que mira tools/robot_recorridos.py
        gz, est = os.path.join(d, 'bajado.zip'), os.path.join(d, 'estado.json')
        c, n, md = ejecutar(['--bajar', '--emitir', '--informe', inf, '--nivel', niv, '--guardar', gz, '--estado', est],
                            bajar_fn=lambda: datos, hoy=dt.date(2099, 1, 5), salida_ruta=dest)
        e = json.load(io.open(est, encoding='utf-8')) if os.path.exists(est) else {}
        r_ = calcular(datos)
        npe = [[l['id'], sentido, bool(tg)] for l, sentido, sg, sr, tg, tr in r_['no_pasa_distinto'] if tg != tr]
        ok(os.path.exists(gz) and open(gz, 'rb').read() == datos and e.get('nivel') == n and e.get('escrito') is True
           and e.get('faltan') == r_['faltan'] and e.get('no_pasa_entero') == npe and len(npe) > 10 and all(x[2] is True for x in npe)
           and e.get('desde') == s['desde'] and e.get('hasta') == s['hasta'] and e.get('sha256') == s['fuente']['sha256']
           and e.get('laborables') == 10,
           'nota 136: con --guardar, el ZIP bajado, tal cual; con --estado, el nivel, que se escribió, las fechas, sus diez laborables, y lo que '
           'hay que rehacer (en el GTFS de prueba las lineas de frecuencia de verdad no tienen viajes: %d sentidos que «ya no '
           'pasan»)' % len(npe))
        if os.path.exists(gz):
            os.remove(gz)
        c, n, md = ejecutar(['--bajar', '--emitir', '--guardar', gz, '--estado', est], bajar_fn=caida, hoy=dt.date(2099, 1, 5), salida_ruta=dest)
        e = json.load(io.open(est, encoding='utf-8')) if os.path.exists(est) else {}
        ok(not os.path.exists(gz) and e == {'nivel': 'alarma', 'escrito': False, 'faltan': {}, 'no_pasa_entero': []},
           'nota 136: sin poder bajarlo, ni ZIP ni nada que rehacer, y el estado dice alarma y que no se escribió')
    # nota 127: los festivos en el fichero
    ok(s['festivos'] == [], 'nota 127: «festivos» va en el fichero (en el GTFS de prueba, todos los días igual: ninguno)')
    extra = [('348', 'E%d' % k, [(rec[0], hhmm(700 + k)), (rec[1], hhmm(701 + k))]) for k in range(8)]
    sfe = calcular(zip_de_prueba([('348', 'T1', ida)] + extra, solo_dias={'E%d' % k: [x for x in range(14) if x != 2] for k in range(8)}))['salida']
    ok(sfe['festivos'] == ['2099-01-07'], 'el miércoles 7, con 1 viaje y los demás laborables con 9, es festivo, y va en «festivos»: %s' % sfe['festivos'])
    # nota 127: las paradas por las que no pasa una linea de frecuencia (no_pasa), con la 103. Nota 128: desde que
    # tools/gtfs_recorridos.py rehace los recorridos con el GTFS, los de la 103 y la 100 de datos/titsa.js son otros;
    # estas pruebas siguen con los de la nota 127, fijos aqui (con_recorridos), para no depender de los datos
    de_verdad = leer_red_app
    R103 = ['5090', '4042', '4043', '4044', '2521', '9413', '9181']
    R100 = ['9181', '9385', '9386', '9387', '1279', '1280', '1281', '1282', '2393', '2625', '2549', '4048', '4046', '4150',
            '4151', '4044', '4043', '4042', '5090']

    def con_recorridos(cambios):
        def leer(nombres=None):
            lineas, alias, coords = de_verdad(nombres)
            for l in lineas:
                if l['id'] in cambios:
                    l['paradas'], l['no_pasa'] = list(cambios[l['id']][0]), cambios[l['id']][1]
            return lineas, alias, coords
        globals()['leer_red_app'] = leer
    con_recorridos({'bus-103': (R103, [(1, 4, 6), (-1, 6, 4)]), 'bus-100': (R100, None)})
    try:
        probar_no_pasa(ok, L, coords, hhmm, R103, R100, con_recorridos)
    finally:
        globals()['leer_red_app'] = de_verdad
    probar_128(ok, s, rec, de_verdad)
    # lo que se compara con el noPasa de datos/titsa.js, y los avisos
    lin = lambda np: {'id': 'bus-T', 'numero': 'T', 'frecuencia': '30 min', 'paradas': ['a', 'b', 'c', 'd', 'e'], 'no_pasa': np}
    probar_comparar(ok, lin, s2, de_verdad)
    # nota 132: los dias sin ningun viaje de las lineas de frecuencia
    probar_132(ok, de_verdad)
    probar_137(ok, de_verdad)
    probar_139(ok, de_verdad)
    # las lineas nuevas y las quitadas, y los viajes sin horas de paso (19-12-2026)
    probar_lineas(ok)
    probar_fuera(ok)
    probar_quitadas(ok)
    probar_sin_horas(ok)
    # el horario cargado, por las lineas de cada dia (24-12-2026)
    probar_cargado(ok)
    # el flujo
    probar_flujo(ok)
    print('RESULTADO: ' + ('EN VERDE' if not fallos else '%d fallo(s)' % len(fallos)))
    return 1 if fallos else 0


def probar_lineas(ok):
    """Las lineas nuevas y las quitadas (lineas_del_gtfs, 19 de diciembre de 2026): un GTFS de prueba con la 348 de la app,
    la 999 (que la app no tiene) todos los dias, la 998 solo un dia despues del horario completo y la 997 sin ningun
    viaje, y sin ninguna ruta de la 342 (que la app si tiene); y otro con una ruta de cada linea de guagua de la app y
    ninguna mas, que no tiene que avisar de nada."""
    lineas, alias, coords = leer_red_app()
    rec = next(l for l in lineas if l['id'] == 'bus-348')['paradas']
    hh = lambda m: '%02d:%02d:00' % (m // 60, m % 60)
    inicio = dt.date(2099, 1, 5)
    vs = [('348', 'C1', [(k, hh(960 + n)) for n, k in enumerate(rec)]),
          ('999', 'N1', [(rec[0], hh(600)), (rec[1], hh(605))]),
          ('998', 'N2', [(rec[0], hh(700)), (rec[1], hh(705))])]
    # como TITSA: 14 dias de horario completo (con diez viajes mas de la 348) y despues 14 de plantilla, con menos
    llenos = [('348', 'H%d' % k, [(rec[0], hh(800 + k)), (rec[1], hh(805 + k))]) for k in range(10)]
    sd = dict({'H%d' % k: list(range(14)) for k in range(10)}, N2=[20])
    r = calcular(zip_de_prueba(vs + llenos, dias=28, solo_dias=sd, rutas_sin_viajes=('997',)))
    s = r['salida']
    nuevas, quitadas = r['lineas_del_gtfs']
    ok(s['hasta'] == (inicio + dt.timedelta(days=13)).isoformat(),
       'lineas nuevas: el dia de la 998 (%s) va despues del horario completo (hasta el %s)' % (inicio + dt.timedelta(days=20), s['hasta']))
    ok(nuevas == [('999', 'prueba')], 'la 999, con viajes en el horario completo y que la app no tiene, es nueva; la 998 (solo '
       'despues) y la 997 (sin viajes), no; la 348 (de la app), tampoco (%s)' % nuevas)
    ids = [x[0] for x in quitadas]
    ok('bus-342' in ids and 'bus-348' not in ids and not any(x.startswith('tram') for x in ids),
       'la 342 de la app, sin ruta en el GTFS: quitada; la 348, no; el tranvia no cuenta (%d quitadas)' % len(ids))
    av = avisos_lineas(r)
    ok(len(av) == 2 and 'la 999 («prueba»)' in av[0] and 'tools/datos/lineas-nuevas.json' in av[0] and 'gtfs_lineas_nuevas.py' in av[0]
       and ('(%d)' % len(quitadas)) in av[1] and (' más.' in av[1]) == (len(quitadas) > 12) and 'no se borran solas' in av[1],
       'dos avisos: la nueva, con su nombre y como meterla; las quitadas, como mucho 12 y cuantas mas')
    n, m = juzgar(dict(s, sin_horario={}), None, inicio, extra=av)
    ok(n == 'aviso' and any('999' in x for x in m), 'juzgar, con ellos: aviso')
    # una ruta de cada linea de guagua de la app, con un viaje entre sus dos primeras paradas, y ninguna mas: nada que decir
    todas = [(l['numero'], 'T%d' % k, [(l['paradas'][0], hh(600)), (l['paradas'][1], hh(610))]) for k, l in enumerate(lineas)
             if len(l['paradas']) >= 2]
    r2 = calcular(zip_de_prueba(todas))
    ok(r2['lineas_del_gtfs'] == ([], []) and avisos_lineas(r2) == [],
       'con todas las lineas de la app en el GTFS (%d rutas) y ninguna mas: ni nuevas ni quitadas, ningun aviso' % len({x[0] for x in todas}))


def probar_fuera(ok):
    """Las lineas fuera de servicio (fueraDeServicio, 19 de diciembre de 2026): se leen enteras o ABORTADO; no son
    «quitadas» (la app ya no las ofrece); y pasados FUERA_DIAS dias desde «visto», un aviso que pide volver a mirar su
    fuente, diga el GTFS lo que diga."""
    s = io.open(os.path.join(RAIZ, 'datos', 'titsa.js'), encoding='utf-8').read()
    lineas, alias, coords = leer_red_app()
    con = [l for l in lineas if l['fuera']]
    ok(len(con) == len(re.findall(r'\bfueraDeServicio:', s)) and all(l['fuera']['fuente'].startswith('https://') for l in con),
       'datos/titsa.js: %d lineas con fueraDeServicio, todas leidas, con su fuente https y su fecha (%s)'
       % (len(con), ', '.join(l['numero'] for l in con)))
    bien = '    fueraDeServicio:{ fuente:"https://www.titsa.com/x", visto:"2099-01-01" },\n'
    ok(fuera_de('{ id:"bus-T", ' + bien + '}', 'bus-T') == {'fuente': 'https://www.titsa.com/x', 'visto': '2099-01-01'}
       and fuera_de('{ id:"bus-T", frecuencia:"30 min" }', 'bus-T') is None, 'fuera_de: lee el campo; sin el, None')
    malos = [('una fuente http', bien.replace('https', 'http')), ('un «visto» que no es una fecha', bien.replace('01-01"', '13-40"')),
             ('sin «visto»', '    fueraDeServicio:{ fuente:"https://www.titsa.com/x" },\n'), ('dos', bien + bien)]
    for nombre, t in malos:
        try:
            fuera_de('{ id:"bus-T", ' + t + '}', 'bus-T')
            ok(False, 'fuera_de: %s tendria que ser ABORTADO' % nombre)
        except Abortado:
            ok(True, 'fuera_de: %s, ABORTADO' % nombre)
    # en un GTFS de prueba sin la 342 y con la 348: las dos, fuera de servicio en la app
    de_verdad = leer_red_app
    def leer(nombres=None):
        ls, a, c = de_verdad(nombres)
        for l in ls:
            l['fuera'] = {'fuente': 'https://www.titsa.com/%s' % l['numero'], 'visto': '2099-01-01'} if l['id'] in ('bus-342', 'bus-348') else None
        return ls, a, c
    rec = next(l for l in lineas if l['id'] == 'bus-348')['paradas']
    hh = lambda m: '%02d:%02d:00' % (m // 60, m % 60)
    globals()['leer_red_app'] = leer
    try:
        r = calcular(zip_de_prueba([('348', 'C1', [(k, hh(960 + n)) for n, k in enumerate(rec)])]))
    finally:
        globals()['leer_red_app'] = de_verdad
    nuevas, quitadas = r['lineas_del_gtfs']
    fs = r['fuera_de_servicio']
    ok('bus-342' not in [x[0] for x in quitadas] and len(quitadas) > 10,
       'la 342, sin ruta en el GTFS pero fuera de servicio en la app: no es «quitada» (la app ya no la ofrece); las demas '
       'sin ruta, si (%d)' % len(quitadas))
    ok(fs == [('bus-342', '342', '2099-01-01', 'https://www.titsa.com/342', False), ('bus-348', '348', '2099-01-01', 'https://www.titsa.com/348', True)],
       'fuera_de_servicio: la 342 sin viajes en el GTFS y la 348 con ellos (%s)' % fs)
    a14, a15 = avisos_fuera(r, dt.date(2099, 1, 15)), avisos_fuera(r, dt.date(2099, 1, 16))
    ok(a14 == [] and len(a15) == 2 and 'La 342 ' in a15[0] and 'https://www.titsa.com/342' in a15[0] and 'no trae ningún viaje' in a15[0]
       and 'La 348 ' in a15[1] and 'trae viajes suyos' in a15[1] and 'hace 15 días' in a15[1],
       'avisos_fuera: a los %d dias de «visto», nada; al dia siguiente, uno por linea, con su fuente y lo que dice el GTFS' % FUERA_DIAS)
    af = avisos_fuera(r, dt.date(2098, 12, 31))
    ok(len(af) == 2 and all('después de hoy' in x for x in af), 'un «visto» de despues de hoy: un aviso que pide corregirlo')
    n, m = juzgar(dict(r['salida'], sin_horario={}), None, dt.date(2099, 1, 5), extra=a15)
    ok(n == 'aviso' and any('fuera de servicio' in x for x in m), 'juzgar, con ellos: aviso')


def probar_quitadas(ok):
    """Las paradas quitadas (tools/datos/paradas-quitadas.json, 19 de diciembre de 2026): el fichero de verdad, entero; uno
    mal hecho, ABORTADO; leer_gtfs quita las filas de esa parada en esa linea (y no las de otra linea en esa parada); y
    una regla que ya no quita nada, un aviso."""
    import tempfile
    q = leer_quitadas()
    ok(('673', '2233') in q and all(x['fuentes'] for x in q.values()),
       'tools/datos/paradas-quitadas.json: %d regla(s), con sus fuentes; entre ellas la 2233 (Pico Ingles) de la 673' % len(q))
    bien = {'linea': '348', 'parada': '1', 'nombre': 'x', 'desde': '2099-01-01', 'fuentes': ['f'], 'jerome': 'j'}
    malos = [('sin fuentes', [dict(bien, fuentes=[])]), ('un campo de mas', [dict(bien, otro=1)]),
             ('sin quien lo decidio', [{k: v for k, v in bien.items() if k != 'jerome'}]), ('dos veces', [bien, bien]),
             ('una fecha que no es', [dict(bien, desde='2099-13-40')]), ('una parada que no es', [dict(bien, parada='x')])]
    for nombre, reglas in malos:
        with tempfile.TemporaryDirectory() as d:
            os.makedirs(os.path.join(d, 'tools', 'datos'))
            io.open(os.path.join(d, QUITADAS), 'w', encoding='utf-8').write(json.dumps({'quitar': reglas}))
            try:
                leer_quitadas(d)
                ok(False, 'leer_quitadas: %s tendria que ser ABORTADO' % nombre)
            except Abortado:
                ok(True, 'leer_quitadas: %s, ABORTADO' % nombre)
    with tempfile.TemporaryDirectory() as d:
        try:
            leer_quitadas(d)
            ok(False, 'leer_quitadas: sin el fichero tendria que ser ABORTADO')
        except Abortado:
            ok(True, 'leer_quitadas: sin el fichero, ABORTADO (sin el, el Pico Ingles volveria a la 673 sin que nadie lo viera)')
    # un GTFS de prueba: la 348 y la 349 por las mismas paradas; se quita la segunda de la 348, y una parada que no lleva
    lineas, alias, coords = leer_red_app()
    rec = next(l for l in lineas if l['id'] == 'bus-348')['paradas']
    hh = lambda m: '%02d:%02d:00' % (m // 60, m % 60)
    datos = zip_de_prueba([('348', 'A1', [(rec[0], hh(600)), (rec[1], hh(605)), (rec[2], hh(610))]),
                           ('342', 'B1', [(rec[0], hh(700)), (rec[1], hh(705))])])
    regla = lambda par: dict(bien, linea='348', parada=par)
    quitar = {('348', rec[1]): regla(rec[1]), ('348', '99999'): regla('99999')}
    g = leer_gtfs(io.BytesIO(datos), lineas, alias, quitar)
    st_a = [x[1] for x in sorted(g['st']['A1'])]
    st_b = [x[1] for x in sorted(g['st']['B1'])]
    ok(st_a == [rec[0], rec[2]] and st_b == [rec[0], rec[1]] and g['quitadas'] == {('348', rec[1]): 1, ('348', '99999'): 0},
       'leer_gtfs: quita la parada %s de la 348 y no de la 342, que tambien para alli (%s; %s; %s)' % (rec[1], st_a, st_b, g['quitadas']))
    av = avisos_quitadas({'g': g})
    ok(len(av) == 1 and '99999' in av[0] and 'ya no quita nada' in av[0], 'avisos_quitadas: la regla que no quita nada, un aviso')
    # un viaje sin horas de paso (tres paradas a la misma hora) sigue sin ellas aunque se le quite una: como la vuelta de
    # la 673 sin el Pico Ingles. Con dos de verdad, la linea lleva horario; con el tercero, aunque le quede una parada
    # menos, no (sin la regla de los viajes enteros, le quedaban dos a la misma hora y la linea seguia con horario)
    l2 = next(x for x in lineas if not es_frecuencia(x['frecuencia']) and FRASE_SALIDAS.fullmatch(x['frecuencia'] or '')
              and len(x['paradas']) >= 4 and len(set(x['paradas'])) == len(x['paradas']))
    rec2, num2, lid2 = l2['paradas'], l2['numero'], l2['id']
    buenos = [(num2, 'B1', [(k, hh(480 + 2 * n)) for n, k in enumerate(rec2)]), (num2, 'B2', [(k, hh(900 + 2 * n)) for n, k in enumerate(rec2)])]
    malo = (num2, 'M1', [(rec2[0], hh(700)), (rec2[1], hh(700)), (rec2[2], hh(700))])
    de_verdad = globals()['leer_quitadas']
    globals()['leer_quitadas'] = lambda raiz=None: {(num2, rec2[2]): regla(rec2[2])}
    try:
        rq = calcular(zip_de_prueba(buenos + [malo]))
    finally:
        globals()['leer_quitadas'] = de_verdad
    sq = rq['salida']
    ok(lid2 not in sq['lineas'] and 'TITSA no da sus horas de paso: 1 de sus 3 viajes' in (sq['sin_horario'].get(lid2) or '')
       and rq['g']['quitadas'].get((num2, rec2[2])) == 3,
       'un viaje de tres paradas a la misma hora, con una quitada, sigue sin horas de paso: la %s, sin horario (%s)'
       % (num2, sq['sin_horario'].get(lid2)))
    g0 = leer_gtfs(io.BytesIO(datos), lineas, alias, {})
    ok([x[1] for x in sorted(g0['st']['A1'])] == [rec[0], rec[1], rec[2]] and avisos_quitadas({'g': g0}) == [],
       'sin reglas: el viaje entero y ningun aviso')


def probar_sin_horas(ok):
    """Los viajes sin horas de paso (19 de diciembre de 2026): una linea de salidas al dia de la app con dos viajes de
    verdad lleva su horario; con un tercero que tiene la misma hora en todas sus paradas (como los de la 401 en el GTFS
    de TITSA), no: va a «sin_horario» con el motivo, y su frase de frecuencia sale igual, con los tres. Un viaje de dos
    paradas con la misma hora no cuenta (no se sabe)."""
    lineas, alias, coords = leer_red_app()
    l = next(x for x in lineas if not es_frecuencia(x['frecuencia']) and FRASE_SALIDAS.fullmatch(x['frecuencia'] or '')
             and len(x['paradas']) >= 4 and len(set(x['paradas'])) == len(x['paradas']))
    rec, num, lid = l['paradas'], l['numero'], l['id']
    hh = lambda m: '%02d:%02d:00' % (m // 60, m % 60)
    buenos = [(num, 'B1', [(k, hh(480 + 2 * n)) for n, k in enumerate(rec)]), (num, 'B2', [(k, hh(900 + 2 * n)) for n, k in enumerate(rec)])]
    r = calcular(zip_de_prueba(buenos))
    s = r['salida']
    ok(lid in s['lineas'] and lid not in s['sin_horario'] and s['frecuencias'].get(lid) == '2 salidas/día',
       'sin horas de paso: la %s con dos viajes de verdad lleva su horario y su frase (%s)' % (num, s['frecuencias'].get(lid)))
    malo = (num, 'M1', [(k, hh(700)) for k in rec])
    r = calcular(zip_de_prueba(buenos + [malo]))
    s = r['salida']
    ok(lid not in s['lineas'] and 'TITSA no da sus horas de paso: 1 de sus 3 viajes' in (s['sin_horario'].get(lid) or ''),
       'con un tercero con la misma hora en sus %d paradas: sin horario, con el motivo (%s)' % (len(rec), s['sin_horario'].get(lid)))
    ok(s['frecuencias'].get(lid) == '3 salidas/día', '… y su frase sale con los tres viajes, en el mismo sentido (%s)' % s['frecuencias'].get(lid))
    n, m = juzgar(s, None, dt.date(2099, 1, 5))
    ok(n == 'aviso' and any('TITSA no da sus horas de paso' in x for x in m), '… y el robot lo avisa')
    corto = (num, 'C1', [(rec[0], hh(700)), (rec[1], hh(700))])
    r = calcular(zip_de_prueba(buenos + [corto]))
    ok(lid in r['salida']['lineas'], 'un viaje de dos paradas con la misma hora no cuenta: la linea sigue con su horario')


def probar_no_pasa(ok, L, coords, hhmm, R103, R100, con_recorridos):
    """Las pruebas del no_pasa de la nota 127, con los recorridos de antes de la 103 y la 100 (los de R103 y R100)."""
    r103 = R103                                         # 5090 4042 4043 4044 2521 9413 9181
    ok(es_frecuencia(L['bus-103']['frecuencia']) and len(r103) == 7, 'la 103 es de frecuencia y, en la prueba, tiene sus 7 paradas de la nota 127')
    la2, lo2 = coords[r103[2]]
    la4, lo4 = coords[r103[4]]
    raras = {'X60': (la2 + 60 / 110540, lo2), 'Y150': (la4 + 150 / 110540, lo4)}
    ida103 = lambda t, ps: ('103', t, [(p, hhmm(600 + n)) for n, p in enumerate(ps)])
    vuelta = list(reversed(r103))                      # 9181 9413 2521 4044 4043 4042 5090
    vs = [ida103('I1', r103), ida103('I2', r103),
          # al reves: R1 y R2 no pasan por la 2521 ni por la 9413 (2 de 4 en la 2521, 1 de 4 en la 9413)
          ida103('R1', [vuelta[0], vuelta[3], vuelta[4], vuelta[5], vuelta[6]]),
          ida103('R2', [vuelta[0], vuelta[3], vuelta[4], vuelta[5], vuelta[6]]),
          ida103('R3', [vuelta[0], vuelta[2], vuelta[3], vuelta[4], vuelta[5], vuelta[6]]),
          # R4: la 9413, y en vez de la 4043, una a 60 m; y en vez de la 9181, la 2418 (se llama igual, a 139 m)
          ida103('R4', ['2418', vuelta[1], vuelta[2], vuelta[3], 'X60', vuelta[5], vuelta[6]]),
          # I3: hacia la 9181, con la 4044 antes que la 4043 (al reves que el recorrido), y en vez de la 2521, una a 150 m
          ida103('I3', [r103[0], r103[1], r103[3], r103[2], 'Y150', r103[5], r103[6]])]
    rn = calcular(zip_de_prueba(vs, extra_paradas=raras))
    m103, c103 = rn['salida']['no_pasa'].get('bus-103'), rn['no_pasa_conteo']['bus-103']
    ok(c103['1'][0] == 42 and c103['-1'][0] == 56, 'los viajes-día: 3 hacia Santa Cruz y 4 al revés, 14 días cada uno (%s y %s)' % (c103['1'][0], c103['-1'][0]))
    ok(m103 == {'-1': [[5, 5]]}, 'la 103 no pasa, al revés, por la 9413 (1 de 4): sí por la 2521 (2 de 4, la mitad), ni por la 4043 '
       '(una a 60 m), ni por la 9181 (la 2418, que se llama igual a 139 m); hacia Santa Cruz, por todas: %s' % m103)
    ok(c103['1'][1].get(r103[2]) == 42 and c103['1'][1].get(r103[3]) == 42,
       'el que pasa por la 4044 antes que por la 4043 pasa por las dos (en cualquier orden)')
    ok(c103['-1'][1].get(r103[2]) == 56 and c103['-1'][1].get(r103[6]) == 56,
       'al revés, los cuatro pasan por la 4043 (uno, por la de 60 m) y por la 9181 (uno, por la 2418, que se llama igual)')
    ok(c103['1'][1].get(r103[4]) == 28, 'la parada a 150 m de la 2521, sin su nombre, no cuenta como ella (28 de 42)')
    ok(rn['salida']['no_pasa'].get('bus-100') == {'1': [[0, 18]], '-1': [[0, 18]]},
       'una línea de frecuencia sin ningún viaje (la 100, en el GTFS de prueba) no pasa por ninguna parada, en los dos sentidos')
    # nota 128: un sentido con menos de MINORITARIO de los viajes-dia de la linea no pasa por ninguna; con eso justo, si
    v10 = [ida103('M%d' % k, r103) for k in range(10)] + [ida103('V', vuelta)]
    v9 = [ida103('M%d' % k, r103) for k in range(9)] + [ida103('V', vuelta)]
    m10 = calcular(zip_de_prueba(v10))['salida']['no_pasa'].get('bus-103')
    m9 = calcular(zip_de_prueba(v9))['salida']['no_pasa'].get('bus-103')
    ok(m10 == {'-1': [[0, 6]]} and not m9,
       'nota 128: al revés, 1 viaje de 11 (9 %%, menos del 10 %%): no pasa por ninguna; 1 de 10 (el 10 %%), pasa por todas (%s; %s)' % (m10, m9))
    # nota 128: una parada dos veces en el recorrido (los dos sentidos en una lista: A B C B D), cada sentido pasa por la
    # de su cadena; contando por clave, las dos B pasaban en los dos sentidos
    A_, B_, C_, D_ = '5090', '4042', '2521', '9181'
    con_recorridos({'bus-103': ([A_, B_, C_, B_, D_], None), 'bus-100': (R100, None)})
    vd2 = [ida103('I%d' % k, [A_, B_, C_, D_]) for k in range(2)] + [ida103('V%d' % k, [D_, B_, C_, A_]) for k in range(2)]
    r2 = calcular(zip_de_prueba(vd2))
    ok(r2['salida']['no_pasa'].get('bus-103') == {'1': [[3, 3]], '-1': [[1, 1]]},
       'nota 128: A B C B D, la ida A B C D no pasa por la segunda B; la vuelta D B C A, por la primera (%s)' % r2['salida']['no_pasa'].get('bus-103'))
    # nota 128: una parada por la que pasa la mitad de los viajes de un sentido y no esta en el recorrido (faltan): aviso
    con_recorridos({'bus-103': (R103, None), 'bus-100': (R100, None)})
    con_tfs = [r103[0], r103[1], '7571'] + r103[2:]
    vf = [ida103('F%d' % k, con_tfs) for k in range(3)] + [ida103('F3', r103)]
    rf = calcular(zip_de_prueba(vf))
    av = avisos_recorridos(rf)
    ok(rf['faltan'] == {'bus-103': {'1': ['7571']}} and len(av) == 1 and av[0].startswith('La 103, hacia ')
       and 'pasa por 1 parada que no está en su recorrido de la app (7571 ' in av[0] and 'gtfs_recorridos.py ZIP --escribir' in av[0]
       and '--rehacer-no-pasa' in av[0],
       'nota 128: 3 de 4 viajes por la 7571, que no está en el recorrido: «faltan», y el aviso de rehacer los recorridos (%s)' % rf['faltan'])
    s0 = dict(rf['salida'], sin_horario={})
    ok(juzgar(s0, None, dt.date(2099, 1, 5), extra=av)[0] == 'aviso', 'nota 128: con ese aviso, el nivel es aviso')
    inf = informe_no_pasa(rf)
    ok(any(x.endswith('(nota 128): 1 sentidos de 1 lineas') for x in inf) and any('bus-103' in x and '+1: 7571' in x for x in inf),
       'nota 128: y el informe lo dice')
    con_recorridos({'bus-103': (R103, [(1, 4, 6), (-1, 6, 4)]), 'bus-100': (R100, None)})
    # el sentido de un viaje que sale de la primera parada y va al revés (como la 934): por la cadena más larga
    r100 = R100
    vd = [('100', 'C1', [(p, hhmm(600 + n)) for n, p in enumerate(r100)]),
          ('100', 'C2', [(r100[0], hhmm(700))] + [(r100[k], hhmm(701 + n)) for n, k in enumerate(range(18, 9, -1))])]
    m100 = calcular(zip_de_prueba(vd))['salida']['no_pasa'].get('bus-100')
    ok(m100 == {'-1': [[1, 9]]}, 'el que sale de la primera parada y sigue de la 18 a la 10 va al revés: no pasa, al revés, de la 1 a la 9 (%s)' % m100)
    n051 = len(L['bus-051']['paradas'])
    ok(rn['salida']['no_pasa'].get('bus-051') == {'1': [[0, n051 - 1]]}, 'una circular (la 051), solo en el sentido 1')
    ok('bus-348' not in rn['salida']['no_pasa'] and 'bus-348' not in rn['no_pasa_conteo'], 'las de pocas salidas no llevan no_pasa')
    pos = {'A': [0], 'B': [1], 'C': [2], 'D': [3], 'E': [4], 'F': [5]}
    ok(cadena_mas_larga(['A', 'E', 'D', 'C', 'B'], pos, 1) == 2 and cadena_mas_larga(['A', 'E', 'D', 'C', 'B'], pos, -1) == 4
       and len(casar(['A', 'E', 'D', 'C', 'B'], list('ABCDEF'), -1)) == 1,
       'el sentido, por la cadena más larga: A E D C B va al revés (4 contra 2), y casar, parada a parada, se queda en 1')
    ok(cadena_mas_larga(['A', 'B', 'C', 'A'], {'A': [0, 3], 'B': [1], 'C': [2]}, 1) == 4, 'una parada que está dos veces en el recorrido cuenta en las dos')
    ok(tramos_de([9, 3, 4, 5]) == [[3, 5], [9, 9]], 'tramos_de: los índices seguidos, juntos')


def probar_comparar(ok, lin, s2, de_verdad):
    """Lo que se compara con el noPasa de datos/titsa.js, los avisos, el noPasa escrito y leido."""
    ok(comparar_no_pasa({'bus-T': {'-1': [[1, 2]]}}, [lin([(-1, 2, 1)])]) == [], 'igual que el respaldo: nada')
    dif = comparar_no_pasa({'bus-T': {'1': [[0, 4]], '-1': [[1, 2]]}}, [lin([(-1, 2, 1), (-1, 4, 4)])])
    ok(len(dif) == 2 and dif[0][1:] == (1, [0, 1, 2, 3, 4], [], True, False) and dif[1][1:] == (-1, [], [4], False, False),
       'distinto: el sentido 1 entero (el GTFS) y la 4 del -1 (el respaldo)')
    rr = {'salida': {'desde': '2099-01-05', 'hasta': '2099-01-18', 'no_pasa': {'bus-T': {'1': [[0, 4]], '-1': [[1, 2]]}}},
          'g': {'nombres': {'a': 'Uno', 'e': 'Cinco'}}, 'no_pasa_conteo': {'bus-T': {'1': (0, {}), '-1': (20, {})}}, 'no_pasa_distinto': dif}
    av = avisos_no_pasa(rr)
    ok(len(av) == 1 and av[0].startswith('La T, hacia Cinco, ya no pasa por ninguna de sus paradas') and 'sin ningún viaje' in av[0]
       and '--rehacer-no-pasa' in av[0], 'aviso: la T, hacia Cinco, ya no pasa por ninguna parada; lo de la 4, no')
    rr2 = dict(rr, no_pasa_distinto=comparar_no_pasa({'bus-T': {}}, [lin([(1, 0, 4)])]),
               no_pasa_conteo={'bus-T': {'1': (14, {}), '-1': (20, {})}})
    av2 = avisos_no_pasa(rr2)
    ok(comparar_no_pasa({'bus-T': {'1': [[0, 4]], '-1': [[0, 4]]}}, [lin([(1, 0, 4)])], {'bus-T'}) == []
       and len(comparar_no_pasa({'bus-T': {'1': [[0, 4]], '-1': [[0, 4]]}}, [lin([(1, 0, 4)])], {'bus-U'})) == 1,
       'una línea sin ningún viaje en esas fechas (en pausa): nada que comparar; si la que está en pausa es otra, sí')
    ok(len(av2) == 1 and 'vuelve a pasar' in av2[0] and 'la ofrece en ese sentido' in av2[0] and 'con 14 viajes-día' in av2[0], 'aviso: vuelve a pasar')
    ok(juzgar(s2, None, dt.date(2099, 1, 5), extra=av)[0] == 'aviso', 'con esos avisos, el nivel es aviso')
    inr = informe_no_pasa(rr)
    ok(any('distinto del noPasa' in x for x in inr) and len(inr) == 4 and inr[3].endswith('(nota 128): 0 sentidos de 0 lineas'),
       'el informe dice las dos diferencias (y ninguna parada que falte)')
    # escribir el noPasa en datos/titsa.js (--rehacer-no-pasa), sobre un texto de prueba
    js = ('  {\n    id:"bus-T", numero:"T", nombre:"x",\n    paradas:["a","b","c","d","e"],\n    terminales:["a","e"],\n'
          '    via:[[1,2]],\n  },\n  {\n    id:"bus-U", numero:"U", nombre:"y",\n    paradas:["a","b"],\n    terminales:["a","b"],\n  },\n')
    lt = [lin(None), {'id': 'bus-U', 'numero': 'U', 'frecuencia': '30 min', 'paradas': ['a', 'b'], 'no_pasa': None}]
    j1 = escribir_no_pasa(js, {'bus-T': {'1': [[0, 1]], '-1': [[1, 2], [4, 4]]}}, lt)
    ok('    noPasa:[\n      { sentido:1, desde:0, hasta:1, claves:["a","b"] },\n      { sentido:-1, desde:4, hasta:4, claves:["e","e"] },\n'
       '      { sentido:-1, desde:2, hasta:1, claves:["c","b"] },\n    ],\n    via:' in j1 and j1.count('noPasa') == 1,
       'escribir_no_pasa: después de «terminales», en el orden en que pasa; la U, sin tramos, sin noPasa')
    ok(no_pasa_de(j1[:j1.index('bus-U')], 'bus-T') == [(1, 0, 1), (-1, 4, 4), (-1, 2, 1)], 'y el robot lo lee igual')
    ok(escribir_no_pasa(j1, {'bus-T': {'1': [[0, 1]], '-1': [[1, 2], [4, 4]]}}, lt) == j1, 'otra vez con lo mismo: igual')
    j2 = escribir_no_pasa(j1, {'bus-T': {'1': [[3, 4]]}}, lt)
    ok('desde:3, hasta:4, claves:["d","e"]' in j2 and j2.count('sentido:') == 1, 'con otros tramos: los cambia')
    ok(escribir_no_pasa(j2, {}, lt) == js, 'sin tramos: lo quita, y queda como estaba')
    entera = {'bus-T': {'1': [[0, 4]], '-1': [[0, 4]]}, 'bus-U': {'-1': [[0, 1]]}}
    jp = escribir_no_pasa(j2, entera, lt, {'bus-T'})
    ok(jp[:jp.index('bus-U')] == j2[:j2.index('bus-U')] and 'desde:1, hasta:0, claves:["b","a"]' in jp[jp.index('bus-U'):]
       and escribir_no_pasa(j2, entera, lt) != jp, 'la que está en pausa se queda con el noPasa que tenía; la otra, con lo que dice el GTFS')
    try:
        escribir_no_pasa(js.replace('    via:', '    noPasa:[ { sentido:1 } ],\n    via:'), {}, lt)
        ok(False, 'escribir_no_pasa: un noPasa con otra forma, ABORTADO')
    except Abortado:
        ok(True, 'escribir_no_pasa: un noPasa con otra forma, ABORTADO')
    try:
        no_pasa_de('noPasa:[ { sentido:1, desde:0, hasta:1, claves:["a","b"] }, { sentido:-1, desde:x } ],', 'bus-T')
        ok(False, 'no_pasa_de: un tramo que no se lee, ABORTADO')
    except Abortado:
        ok(True, 'no_pasa_de: un tramo que no se lee, ABORTADO')
    # leer_red_app lee el noPasa de datos/titsa.js: de cada linea, tantos tramos como lleva, y las claves de cada tramo son
    # las de su recorrido en sus dos indices (sin datos fijos: los recorridos y su noPasa cambian con cada GTFS)
    lr, _, _ = de_verdad()
    txt = io.open(os.path.join(RAIZ, 'datos', 'titsa.js'), encoding='utf-8').read()
    j0 = txt.index('const TITSA_LINES = [')
    malos, n = [], 0
    for l in lr:
        if not l['no_pasa']:
            continue
        n += 1
        m = re.search(r'\bid:"%s",' % re.escape(l['id']), txt[j0:])
        tr = bloque(txt, txt.rindex('{', 0, j0 + m.start()))
        bl = bloque(tr, tr.index('[', tr.index('noPasa:[')))
        cl = re.findall(r'claves:\["([^"]+)","([^"]+)"\]', bl)
        if len(cl) != len(l['no_pasa']) or any((l['paradas'][a], l['paradas'][b]) != c for (_, a, b), c in zip(l['no_pasa'], cl)):
            malos.append(l['id'])
    ok(n > 0 and not malos, 'leer_red_app lee el noPasa de datos/titsa.js: %d líneas, cada tramo con las claves de su recorrido (mal: %s)' % (n, malos or 'ninguna'))


def probar_132(ok, de_verdad):
    """Nota 132: «sin_viajes», los dias del horario completo sin ningun viaje de cada linea de frecuencia."""
    import tempfile
    lineas, alias, coords = de_verdad()
    L = {l['id']: l for l in lineas}
    hhmm = lambda m: '%02d:%02d:00' % (m // 60, m % 60)
    viaje = lambda num, tid, ps, m0: (num, tid, [(p, hhmm(m0 + n)) for n, p in enumerate(ps)])
    f1, f2, f3, fija = L['bus-105'], L['bus-103'], L['bus-546'], L['bus-348']
    ok(all(es_frecuencia(x['frecuencia']) for x in (f1, f2, f3)) and not es_frecuencia(fija['frecuencia'])
       and all(len(x['paradas']) >= 4 for x in (f1, f2, fija)),
       'nota 132: la 105, la 103 y la 546 son de frecuencia y la 348 de pocas salidas, con su recorrido')
    inicio = dt.date(2099, 1, 5)
    fecha = lambda k: (inicio + dt.timedelta(days=k)).isoformat()
    laborables = [k for k in range(14) if (inicio + dt.timedelta(days=k)).weekday() < 5]
    finde = [fecha(k) for k in range(14) if k not in laborables]
    vs = [viaje('105', 'A1', f1['paradas'][:4], 600), viaje('103', 'B1', f2['paradas'][:4], 600), viaje('348', 'C1', fija['paradas'], 960)]
    r = calcular(zip_de_prueba(vs, solo_dias={'A1': laborables}, rutas_sin_viajes=('546',)))
    s, sv = r['salida'], r['salida']['sin_viajes']
    ok(s['desde'] == fecha(0) and s['hasta'] == fecha(13), 'nota 132: el horario completo de la prueba, del %s al %s' % (s['desde'], s['hasta']))
    ok(sv.get('bus-105') == finde, 'la 105, solo de lunes a viernes: sus días sin viajes, los sábados y los domingos (%s)' % sv.get('bus-105'))
    ok('bus-103' not in sv, 'la 103, todos los días: no va')
    ok('bus-348' not in sv, 'la 348, de pocas salidas, no va: su horario ya dice qué días sale')
    ok(sv.get('bus-546') == [fecha(k) for k in range(14)], 'la 546, con su ruta en el GTFS y ningún viaje: los 14 días')
    ok(r['sin_ningun_dia'] == {'bus-546'} and 'bus-105' not in r['sin_ningun_dia'] and not any(x[0]['id'] == 'bus-546' for x in r['no_pasa_distinto'])
       and any(x[0]['id'] == 'bus-105' for x in r['no_pasa_distinto']) and not any('La 546,' in x for x in avisos_no_pasa(r)),
       'la 546, en pausa: ni «ya no pasa» por ninguna de sus paradas ni nada que rehacer; la 105, que solo descansa el fin de semana, se compara como siempre')
    ok(sin_ningun_dia({'a': ['x'] * 13, 'b': ['x'] * 14}, inicio, inicio + dt.timedelta(days=13)) == {'b'}, 'sin_ningun_dia: con un solo día de servicio ya no lo está')
    sin_ruta = [l['id'] for l in lineas if es_frecuencia(l['frecuencia']) and num_linea(l['numero']) not in ('105', '103', '546')]
    ok(sin_ruta and not any(x in sv for x in sin_ruta), 'las de frecuencia sin ruta en el GTFS (%d) no van: de ellas no se sabe' % len(sin_ruta))
    ok(json.loads(r['texto'])['sin_viajes'] == sv and '"sin_viajes":{' in r['texto'], 'y en el texto del fichero, «sin_viajes» como lo calcula')
    ok(all(v == sorted(v) and all(s['desde'] <= x <= s['hasta'] for x in v) for v in sv.values()), 'los días, de menor a mayor y dentro del horario completo')
    ok('«sin_viajes» (nota 132)' in s['_'], 'el «_» del fichero dice qué es «sin_viajes»')
    # un viaje de fuera de las fechas no cuenta: la 105, con un solo viaje, el dia 20; del dia 0 al 13, ninguno
    g2 = calcular(zip_de_prueba([vs[1], vs[2], viaje('105', 'A2', f1['paradas'][:4], 600)], solo_dias={'A2': [20]}))['g']
    sv2 = sin_viajes(g2, inicio, inicio + dt.timedelta(days=13))
    ok(sv2.get('bus-105') == [fecha(k) for k in range(14)] and 'bus-103' not in sv2,
       'un viaje de fuera de las fechas no cuenta: la 105, con uno solo el día 20, del 0 al 13 no sale ningún día')
    # dos lineas de la app con el mismo numero: la de noche cuenta solo los viajes de noche, y la otra los de dia
    def con_hermana(nombres=None):
        ls, a, c = de_verdad(nombres)
        ls.append({'id': 'bus-105N', 'numero': '105', 'frecuencia': '60 min', 'paradas': list(f1['paradas'][:4]), 'no_pasa': None})
        return ls, a, c
    globals()['leer_red_app'] = con_hermana
    try:
        noche = viaje('105', 'N1', f1['paradas'][:4], 90)                 # a la 01:30, todos los dias
        r3 = calcular(zip_de_prueba(vs + [noche], solo_dias={'A1': laborables}))['salida']['sin_viajes']
        r4 = calcular(zip_de_prueba([noche, vs[1], vs[2]]))['salida']['sin_viajes']
    finally:
        globals()['leer_red_app'] = de_verdad
    ok(r3.get('bus-105') == finde and 'bus-105N' not in r3,
       'con una 105N de noche: los viajes de la 01:30 son de ella (ningún día sin viajes) y la 105 sigue sin los sábados ni los domingos')
    ok(r4.get('bus-105') == [fecha(k) for k in range(14)] and 'bus-105N' not in r4, '… y sin los de día, la 105, los 14 días')
    def escribe(sv):
        with tempfile.TemporaryDirectory() as d:
            zr, dest = os.path.join(d, 'g.zip'), os.path.join(d, 'h.json')
            open(zr, 'wb').write(zip_de_prueba(vs, solo_dias={'A1': laborables}, rutas_sin_viajes=('546',)))
            c, n, md = ejecutar([zr, '--emitir'], hoy=inicio, salida_ruta=dest)
            return c, md, json.load(io.open(dest, encoding='utf-8')) if os.path.exists(dest) else None
    c, md, h = escribe(sv)
    ok(h is not None and h.get('sin_viajes') == sv and 'nota 132' in md and 'bus-105 (' + ', '.join(finde) + ')' in md,
       'ejecutar lo escribe en el fichero y lo dice en el informe' + ('' if h and 'nota 132' in md else ': ' + md[-300:]))


def probar_137(ok, de_verdad):
    """Nota 137: «primeras», la hora de la primera salida de cada dia de las lineas de frecuencia con dias sin viajes."""
    lineas, alias, coords = de_verdad()
    L = {l['id']: l for l in lineas}
    hhmm = lambda m: '%02d:%02d:00' % (m // 60, m % 60)
    viaje = lambda num, tid, ps, m0: (num, tid, [(p, hhmm(m0 + n)) for n, p in enumerate(ps)])
    f1, f2, fija = L['bus-105'], L['bus-103'], L['bus-348']
    inicio = dt.date(2099, 1, 5)
    laborables = [k for k in range(14) if (inicio + dt.timedelta(days=k)).weekday() < 5]
    martes = [k for k in laborables if (inicio + dt.timedelta(days=k)).weekday() == 1]
    # la 105, de lunes a viernes a las 10:00, y los martes tambien a las 07:00; la 103, todos los dias; la 546, ninguno
    vs = [viaje('105', 'A1', f1['paradas'][:4], 600), viaje('105', 'A2', f1['paradas'][:4], 420), viaje('103', 'B1', f2['paradas'][:4], 600),
          viaje('348', 'C1', fija['paradas'], 960)]
    r = calcular(zip_de_prueba(vs, solo_dias={'A1': laborables, 'A2': martes}, rutas_sin_viajes=('546',)))
    s = r['salida']
    pr, sv = s.get('primeras'), s['sin_viajes']
    espera = [(420 if k in martes else 600) if k in laborables else None for k in range(14)]
    ok(pr is not None and pr.get('bus-105') == espera,
       'nota 137: la 105, de lunes a viernes: su primera salida de cada día, a las 10:00 y los martes a las 07:00, y null los sábados y los domingos (%s)'
       % (pr or {}).get('bus-105'))
    ok(set(pr or {}) == {'bus-105'}, 'solo las de «sin_viajes» que salen algún día: ni la 103 (sale todos los días), ni la 546 (ninguno), ni la 348 (de pocas salidas): %s' % sorted(pr or {}))
    ok(all([d for d, x in zip([(inicio + dt.timedelta(days=k)).isoformat() for k in range(14)], v) if x is None] == sv.get(lid) for lid, v in (pr or {}).items()),
       'los días sin primera salida son los de «sin_viajes»')
    ok(json.loads(r['texto']).get('primeras') == pr and '"primeras":{"bus-105":[600,420,600,600,600,null,null,600,420,' in r['texto'],
       'y en el texto del fichero, «primeras» como la calcula, con null los días que no sale')
    ok('«primeras» (nota 137)' in s['_'], 'el «_» del fichero dice qué es «primeras»')
    # con una 105N de noche (todos los dias a la 01:30): la 105 sigue con sus salidas de dia, y la 105N no va (sale todos los dias)
    def con_hermana(nombres=None):
        ls, a, c = de_verdad(nombres)
        ls.append({'id': 'bus-105N', 'numero': '105', 'frecuencia': '60 min', 'paradas': list(f1['paradas'][:4]), 'no_pasa': None})
        return ls, a, c
    globals()['leer_red_app'] = con_hermana
    try:
        r2 = calcular(zip_de_prueba(vs + [viaje('105', 'N1', f1['paradas'][:4], 90)], solo_dias={'A1': laborables, 'A2': martes}))['salida']['primeras']
    finally:
        globals()['leer_red_app'] = de_verdad
    ok(r2.get('bus-105') == espera and 'bus-105N' not in r2, 'con una 105N de noche a la 01:30: la 105, con sus salidas de día (no la de la 01:30), y la 105N no va')
    # salidas_por_dia, a mano: la primera de cada dia es la mas temprana de las del dia, pase por donde pase
    spd = salidas_por_dia(r['g'], inicio, inicio + dt.timedelta(days=13))
    ok(spd.get('bus-105', {}).get(inicio + dt.timedelta(days=martes[0])) == 420 and spd.get('bus-546') == {} and 'bus-348' not in spd,
       'salidas_por_dia: la 105 el primer martes, a las 07:00; la 546, con su ruta y sin viajes, ningún día; la 348, de pocas salidas, no va')


def probar_139(ok, de_verdad):
    """Nota 139: «ventanas», cuando esta en servicio cada linea de frecuencia, por sentido y dia."""
    import tempfile
    lineas, alias, coords = de_verdad()
    L = {l['id']: l for l in lineas}
    hhmm = lambda m: '%02d:%02d:00' % (m // 60, m % 60)
    viaje = lambda num, tid, ps, m0: (num, tid, [(p, hhmm(m0 + n)) for n, p in enumerate(ps)])
    f1, noct, fija = L['bus-105'], L['bus-711N'], L['bus-348']
    circ = next(l for l in lineas if es_frecuencia(l['frecuencia']) and len(l['paradas']) >= 4 and l['paradas'][0] == l['paradas'][-1])
    ida, vuelta = f1['paradas'][:4], list(reversed(f1['paradas'][:4]))
    inicio = dt.date(2099, 1, 5)
    # la 105, todos los dias: hacia un lado a las 06:00, 07:00 y 08:00, a las 10:01 (121 minutos despues: otra ventana) y
    # 11:00, y a las 23:30 y a las 24:30 (la 00:30 del dia siguiente, en el servicio de este); hacia el otro, a las 06:30,
    # a las 08:30 (120 minutos despues: la misma ventana) y a las 09:00. La 711N, de madrugada: hacia un lado de las 22:10
    # a las 28:00, y hacia el otro, ademas, a las 05:55 y las 06:25 (en el GTFS, con el dia de esa mañana, como TITSA)
    m105 = [(1, x) for x in (360, 420, 480, 601, 660, 1410, 1470)] + [(-1, x) for x in (390, 510, 540)]
    vs = [viaje('105', 'V%d' % n, ida if s == 1 else vuelta, x) for n, (s, x) in enumerate(m105)]
    m711 = [(1, x) for x in (1330, 1395, 1450, 1550, 1640, 1680)] + [(-1, x) for x in (355, 385, 1330, 1395, 1450, 1550, 1640, 1680)]
    vs += [viaje('711', 'N%d' % n, noct['paradas'][:4] if s == 1 else list(reversed(noct['paradas'][:4])), x) for n, (s, x) in enumerate(m711)]
    vs += [viaje(circ['numero'], 'C1', circ['paradas'][:4], 600), viaje('348', 'F1', fija['paradas'], 960)]
    # y uno de la 105 a las 12:00 que solo toca una parada de su recorrido (las otras dos, lejos): no cuenta (CASA_MIN)
    la, lo = coords[ida[0]]
    lejos = {'X1': (la + 0.3, lo + 0.3), 'X2': (la + 0.31, lo + 0.31)}
    vs += [('105', 'S1', [(ida[0], hhmm(720)), ('X1', hhmm(725)), ('X2', hhmm(730))])]
    # y el GTFS trae el dia de despues del ultimo (el 14, un lunes con solo dos viajes: fuera del horario completo, como
    # los meses que trae el de TITSA) la 711N hacia el otro lado a las 05:55 y las 06:25: no cuentan
    vs += [viaje('711', 'NM%d' % n, list(reversed(noct['paradas'][:4])), x) for n, x in enumerate((355, 385))]
    sd = {'NM0': [14], 'NM1': [14]}
    r = calcular(zip_de_prueba(vs, rutas_sin_viajes=('546',), extra_paradas=lejos, solo_dias=sd))
    s = r['salida']
    vt = s.get('ventanas') or {}
    v105, v711 = vt.get('bus-105') or {}, vt.get('bus-711N') or {}
    ok(len(v105.get('1') or []) == 14 and all(d == [[360, 480], [601, 660], [1410, 1470]] for d in v105.get('1') or [None]),
       'nota 139: la 105, en su sentido, cada día tres ventanas: 06:00-08:00, 10:01-11:00 (121 minutos después de la de las '
       '08:00: otra) y 23:30-00:30; la de las 12:00, que solo toca una parada de su recorrido, no cuenta (%s)' % (v105.get('1') or [None])[0])
    ok(all(d == [[390, 540]] for d in v105.get('-1') or [None]) and len(v105.get('-1') or []) == 14,
       'y al revés, una: 06:30-09:00 (las 08:30, 120 minutos después de las 06:30: la misma) (%s)' % (v105.get('-1') or [None])[0])
    ok((v711.get('1') or [None] * 14)[3] == [[1330, 1680]] and (v711.get('-1') or [None] * 14)[3] == [[1330, 1825]]
       and (v711.get('-1') or [None] * 14)[0] == [[355, 385], [1330, 1825]] and (v711.get('-1') or [None] * 14)[13] == [[1330, 1680]],
       'la 711N, de madrugada: de las 22:10 a las 04:00 hacia un lado; hacia el otro, de las 22:10 a las 06:25 del día '
       'siguiente (las 05:55 y las 06:25 de esa mañana son de esa ventana); el primer día, también su mañana, y el último, '
       'sin la mañana siguiente, que el GTFS trae pero es de después del horario completo (%s, %s)' % ((v711.get('-1') or [None] * 14)[0], (v711.get('-1') or [None] * 14)[13]))
    vc = vt.get(circ['id']) or {}
    ok(list(vc) == ['1'] and vc['1'][0] == [[600, 600]],
       'la %s, circular: solo el sentido 1, y una salida sola es una ventana de un minuto (%s)' % (circ['numero'], vc))
    ok(vt.get('bus-546') == {'1': [[] for _ in range(14)], '-1': [[] for _ in range(14)]} and 'bus-348' not in vt
       and not any(l['id'] in vt for l in lineas if es_frecuencia(l['frecuencia']) and num_linea(l['numero']) not in ('105', '711', '546', num_linea(circ['numero']))),
       'la 546, con su ruta y sin viajes: sin ninguna ventana; la 348, de pocas salidas, y las de frecuencia sin ruta en el GTFS, no van')
    ok(json.loads(r['texto']).get('ventanas') == vt and '"ventanas":{' in r['texto'] and '«ventanas» (nota 139)' in s['_'],
       'y en el texto del fichero, «ventanas» como las calcula; el «_» del fichero dice qué son')
    # un viaje que solo va unos dias: la 105, el de las 08:00 solo el lunes y el martes (dias 0 y 1): el miercoles, el de
    # las 10:01 ya no esta a 121 minutos de otro sino a 181 del de las 07:00. Otro a las 27:00 (las 03:00 del dia
    # siguiente, en el servicio de este), a mas de dos horas de los demas, solo el sabado y el ultimo dia (dias 5 y 13):
    # el del sabado empieza una ventana del domingo, a las 03:00; el del ultimo, una del dia de despues, fuera de las
    # fechas, y no va (con el GTFS del 8 de diciembre de 2026, ocho, de seis lineas: la 103, a las 00:10 del dia 22). Y
    # uno a las 12:00, solo el jueves (dia 3), que va de la segunda parada a la tercera y vuelve a la segunda: sus dos
    # cadenas, de dos paradas; si empatan, el sentido 1, como en no_pasa
    vs2 = [viaje('105', 'V%d' % n, ida if s == 1 else vuelta, x) for n, (s, x) in enumerate(m105)] + [viaje('348', 'F1', fija['paradas'], 960)]
    vs2 += [viaje('105', 'V27', ida, 1620), viaje('105', 'VE', [ida[1], ida[2], ida[1]], 720)]
    try:
        r2 = (calcular(zip_de_prueba(vs2, solo_dias={'V2': [0, 1], 'V27': [5, 13], 'VE': [3]}))['salida'].get('ventanas') or {}).get('bus-105', {})
        r2, cae = r2.get('1') or [None] * 14, ''
    except IndexError as e:
        r2, cae = [None] * 14, '; se cae: %r' % e
    ok(r2[0] == r2[1] == [[360, 480], [601, 660], [1410, 1470]] and r2[2] == [[360, 420], [601, 660], [1410, 1470]],
       'un viaje que solo sale unos días cuenta solo esos días: sin el de las 08:00, el miércoles la primera acaba a las 07:00')
    ok(len(r2) == 14 and r2[6] == [[180, 180], [360, 420], [601, 660], [1410, 1470]] and r2[5] == r2[13] == [[360, 420], [601, 660], [1410, 1470]],
       'uno a las 27:00 del sábado empieza una ventana del domingo, a las 03:00; el del último día, una del día de después, '
       'fuera de las fechas: no va (%s; %s%s)' % (r2[6], r2[13], cae))
    ok(r2[3] == [[360, 420], [601, 720], [1410, 1470]],
       'uno que va de la segunda parada a la tercera y vuelve (sus dos cadenas, de dos paradas): en el sentido 1, como en no_pasa (%s)' % r2[3])
    # con una 105N de noche (todos los dias a la 01:30) y la 105 a las 10:00 y a las 11:00: las de la 105, sin la de la
    # 01:30; la 105N, solo con ella
    def con_hermana(nombres=None):
        ls, a, c = de_verdad(nombres)
        ls.append({'id': 'bus-105N', 'numero': '105', 'frecuencia': '60 min', 'paradas': list(ida), 'no_pasa': None})
        return ls, a, c
    globals()['leer_red_app'] = con_hermana
    try:
        r3 = calcular(zip_de_prueba([viaje('105', 'D1', ida, 600), viaje('105', 'D2', ida, 660), viaje('105', 'N1', ida, 90),
                                     viaje('348', 'F1', fija['paradas'], 960)]))['salida'].get('ventanas') or {}
    finally:
        globals()['leer_red_app'] = de_verdad
    ok((r3.get('bus-105', {}).get('1') or [None] * 14)[5] == [[600, 660]] and (r3.get('bus-105N', {}).get('1') or [None] * 14)[5] == [[90, 90]],
       'con una 105N de noche: la 105 sigue sin la de la 01:30, y la 105N lleva solo esa (%s)' % (r3.get('bus-105N', {}).get('1') or [None] * 14)[5])
    # ejecutar lo escribe y lo dice en el informe
    with tempfile.TemporaryDirectory() as d:
        zr, dest = os.path.join(d, 'g.zip'), os.path.join(d, 'h.json')
        open(zr, 'wb').write(zip_de_prueba(vs, rutas_sin_viajes=('546',), extra_paradas=lejos, solo_dias=sd))
        c, n, md = ejecutar([zr, '--emitir'], hoy=inicio, salida_ruta=dest)
        h = json.load(io.open(dest, encoding='utf-8')) if os.path.exists(dest) else None
    ok(h is not None and h.get('ventanas') == vt and 'nota 139' in md and 'huecos de más de dos horas), 2.' in md,
       'ejecutar lo escribe en el fichero y lo dice en el informe (las ventanas de %d líneas; con dos o más algún día, 2: la 105 y la 711N)' % len(vt))


def probar_cargado(ok):
    import tempfile
    """El horario cargado de TITSA, por las lineas de cada dia (24 de diciembre de 2026: el robot tomo la Navidad por un
    laborable a medio cargar y dejo a la app sin su horario)."""
    D = dt.date.fromisoformat
    with open(os.path.join(RAIZ, 'tools', 'pruebas', 'titsa', 'cargado-diciembre-2026.json'), encoding='utf-8') as f:
        real = json.load(f)
    frec = set(real['frecuencia'])
    for x in real['ficheros']:
        viajes = {D(d): n for d, n, _ in x['dias']}
        lineas = {D(d): frec - set(faltan.split()) for d, _, faltan in x['dias']}
        desde = min(viajes)
        hc = vigia_titsa.horario_cargado(viajes, lineas, frec, desde)
        ok(hc is not None and hc['hasta'].isoformat() == x['cargado_hasta'] and hc['por_lineas'] and not hc['hasta_el_final'],
           'cargado: el GTFS de verdad %s (desde el %s), cargado hasta el %s: %s' % (x['sha256'], desde, x['cargado_hasta'], hc and hc['hasta']))
    ult = real['ficheros'][-1]
    viajes = {D(d): n for d, n, _ in ult['dias']}
    vieja = horario_completo(viajes, min(viajes))
    ok(vieja and vieja['hasta'] == dt.date(2026, 12, 24), 'cargado: con la regla de antes, la de los viajes, el del 24-12 se cortaba el 24, sin la Navidad (%s)'
       % (vieja and vieja['hasta']))
    # el limite: de 100 lineas de todos los dias, faltan 15 (cargado) o 16 (no); con pocas lineas no se sabe
    hoy = dt.date(2099, 1, 5)
    dia = lambda k: hoy + dt.timedelta(days=k)
    cien = {'L%d' % k for k in range(100)}
    menos = lambda n: {'L%d' % k for k in range(n, 100)}
    vv = {dia(k): 100 for k in range(5)}
    h = lambda ls: vigia_titsa.horario_cargado(vv, dict(zip(sorted(vv), ls)), cien, hoy)
    ok(h([cien, menos(15), cien, menos(16), cien])['hasta'] == dia(2), 'cargado: faltan 15 de 100, cargado; faltan 16, no, y lo de después tampoco cuenta')
    ok(h([cien] * 5) == {'hasta': dia(4), 'referencia': None, 'despues': None, 'hasta_el_final': True, 'por_lineas': True}, 'cargado: con todo, hasta el final')
    ok(vigia_titsa.horario_cargado(vv, {d: {'L1'} for d in vv}, cien, hoy) is None, 'cargado: con una sola línea no se sabe por las líneas (None)')
    # los festivos oficiales: el fichero, bien escrito y con sus fuentes
    ofic, fin = vigia_titsa.leer_festivos()
    with open(vigia_titsa.FESTIVOS, encoding='utf-8') as f:
        crudo = json.load(f)
    ok(len(ofic) >= 12 and all(isinstance(v, str) and v for v in ofic.values()) and max(ofic) <= fin and crudo['fuentes']
       and all(x['url'].startswith('https://') and D(x['visto']) for x in crudo['fuentes']), 'festivos: %d días, hasta el %s, con sus fuentes' % (len(ofic), fin))
    ok(all(dt.date(a, m, d) in ofic for a in range(min(ofic).year + 1, fin.year + 1)
           for m, d in ((1, 1), (1, 6), (2, 2), (5, 1), (10, 12), (11, 1), (12, 6), (12, 8), (12, 25)) if dt.date(a, m, d).weekday() != 6),
       'festivos: en cada año entero, los de fecha fija que no caen en domingo (y el 2 de febrero, el de Tenerife)')
    # calcular: un GTFS con todas las lineas de frecuencia de la app; el viernes 9 es festivo (menos viajes) y desde el lunes
    # 12 faltan 30 lineas; la lanzadera (de lunes a viernes) no esta; otra de pocas salidas solo sale el martes
    lineas, alias, coords = leer_red_app()
    hh = lambda m: '%02d:%02d:00' % (m // 60, m % 60)
    buenas = [l for l in lineas if len(l['paradas']) >= 2 and not l['fuera'] and all(k in coords for k in l['paradas'][:2])]
    fr = [l for l in buenas if es_frecuencia(l['frecuencia'])]
    fi = [l for l in buenas if not es_frecuencia(l['frecuencia']) and len([x for x in lineas if num_linea(x['numero']) == num_linea(l['numero'])]) == 1]
    lanza = next(l for l in fi if l['id'] == 'bus-605')
    martes = next(l for l in fi if l['id'] != 'bus-605' and FRASE_SALIDAS.fullmatch(l['frecuencia'] or ''))
    todos, solo = [], {}
    for k, l in enumerate(fr):
        par = [(l['paradas'][0], hh(600)), (l['paradas'][1], hh(610))]
        todos.append((l['numero'], 'A%d' % k, par))
        solo['A%d' % k] = list(range(14)) if k >= 30 else list(range(7))
        for j in range(3):
            todos.append((l['numero'], 'B%d_%d' % (k, j), par))
            solo['B%d_%d' % (k, j)] = [0, 1, 2, 3] if k < 30 else [0, 1, 2, 3, 7, 8, 9, 10, 11]
    todos.append((martes['numero'], 'M', [(p, hh(700 + n)) for n, p in enumerate(martes['paradas'][:2])]))
    solo['M'] = [1]
    # las demas de pocas salidas, con su ruta y sin viajes: la 605 es la unica que ya no esta en el GTFS (y la 948, fuera de
    # servicio en la app)
    con_ruta = sorted({num_linea(l['numero']) for l in lineas if not l['fuera']} - {'605'})
    datos = zip_de_prueba(todos, inicio=hoy, solo_dias=solo, rutas_sin_viajes=[x for x in con_ruta if x not in {num_linea(v[0]) for v in todos}])
    ok([n for _, n in calcular(datos)['lineas_del_gtfs'][1]] == ['605'], 'calcular: la única que ya no está en el GTFS de prueba es la 605')
    r = calcular(datos)
    s = r['salida']
    ok(s['desde'] == '2099-01-05' and s['hasta'] == '2099-01-11' and r['hc']['por_lineas'],
       'calcular: el viernes festivo no corta el horario: cargado del lunes 5 al domingo 11 (%s a %s)' % (s['desde'], s['hasta']))
    d_ = lambda a: dt.date.fromisoformat(a)
    ln = lambda a, b, fest=(): laborables_normales([d_(a) + dt.timedelta(days=k) for k in range(-3, 20)], d_(a), d_(b), {d_(x) for x in fest},
                                                   vigia_titsa.leer_festivos()[0])
    ok((ln('2026-12-24', '2026-12-27'), ln('2026-12-28', '2027-01-03'), ln('2027-01-11', '2027-01-17'), ln('2027-01-11', '2027-01-17', ('2027-01-13',)))
       == (1, 4, 5, 4), 'laborables_normales: del 24 al 27 de diciembre, uno (el 25 es fiesta); la semana de Año Nuevo, cuatro; una normal, '
       'cinco; y con un día que por sus viajes es festivo, cuatro')
    ok(s['festivos'] == ['2099-01-09'], 'calcular: el viernes 9, con menos viajes, va en «festivos»: %s' % s['festivos'])
    ok(len(s['sin_viajes'].get('bus-605') or []) == 7 and 'bus-605' not in s['lineas'] and 'bus-605' not in s['primeras'],
       'calcular: la lanzadera, que TITSA no da en esas fechas, en «sin_viajes» los siete días: la app no la ofrece')
    ok('bus-948' not in s['sin_viajes'], 'calcular: una línea que la app ya tiene fuera de servicio no va en «sin_viajes»')
    ok(s['festivos_oficiales'] == [], 'calcular: los festivos oficiales de antes de sus fechas no van')
    ok(s['sin_ruta'] == ['bus-605'], 'calcular: la que el GTFS no trae en ninguna fecha, en «sin_ruta»; ni una con ruta y sin viajes, ni la 948, '
       'fuera de servicio (%s)' % s['sin_ruta'])
    vuelve = calcular(zip_de_prueba(todos, inicio=hoy, solo_dias=solo, rutas_sin_viajes=[x for x in con_ruta + ['605'] if x not in {num_linea(v[0]) for v in todos}]))
    ok(vuelve['salida']['sin_ruta'] == [], 'calcular: si TITSA la repone, sale sola de «sin_ruta»')
    # el sabado: lo cargado, del viernes festivo al domingo, sin ningun laborable con que comparar: vale el del fichero de antes
    solo2 = {k: [d - 4 for d in ds if d >= 4] for k, ds in solo.items()}
    datos2 = zip_de_prueba([v for v in todos if solo2[v[1]]], inicio=dia(4), solo_dias={k: v for k, v in solo2.items() if v})
    s2 = calcular(datos2, memoria=s['fuente']['viajes_laborable'])['salida']
    ok(s2['desde'] == '2099-01-09' and s2['hasta'] == '2099-01-11' and s2['festivos'] == ['2099-01-09']
       and s2['fuente']['viajes_laborable'] == s['fuente']['viajes_laborable'],
       'calcular: del viernes festivo al domingo, con los viajes de un laborable del fichero de antes: el viernes sigue siendo festivo (%s)' % s2['festivos'])
    # juzgar: lo que no da TITSA no se ha perdido; lo que da y no se ha sabido leer, si; y un GTFS sin cargar ni el primer dia
    viejo = json.loads(json.dumps(s))
    for l in fi[:8]:
        viejo['lineas'][l['id']] = [[1, '0', 0, '600,5']]
    viejo['servicios'].setdefault('0', '1111111')
    pp = perdidas(r['g'], s, viejo)
    n, m = juzgar(s, viejo, hoy, r['g']['fijas'], r['festivos'], [], pp, r['sin_ficha'], r['festivos_hasta'])
    ok(pp == [] and not any('No se escribe' in x for x in m), 'juzgar: ocho líneas que TITSA no da esos días: no se han perdido, se escribe (%s)' % n)
    ok(len(perdidas(r['g'], dict(s, lineas={}), dict(viejo, lineas={martes['id']: []}))) == 1, 'perdidas: una que TITSA sí da y se queda sin horario, sí')
    n, m = juzgar(s, viejo, hoy, r['g']['fijas'], r['festivos'], [], ['a', 'b', 'c'], r['sin_ficha'], r['festivos_hasta'])
    ok(n == 'alarma' and any('TITSA las da: a, b, c' in x for x in m), 'juzgar: tres líneas que TITSA da y se quedan sin horario: alarma')
    manco = dict(s, ventanas={k: v for i, (k, v) in enumerate(sorted(s['ventanas'].items())) if i % 5})
    n, m = juzgar(manco, s, hoy, r['g']['fijas'], r['festivos'], [], [], r['sin_ficha'], r['festivos_hasta'])
    ok(n == 'alarma' and any('no tiene cargado ni el primer día' in x for x in m), 'juzgar: al primer día le falta una línea de frecuencia de cada cinco: alarma, no se escribe')
    n, m = juzgar(s, None, hoy, r['g']['fijas'], r['festivos'], [], None, r['sin_ficha'], hoy + dt.timedelta(days=59))
    ok(any('festivos oficiales' in x for x in m), 'juzgar: los festivos oficiales se acaban en 59 días: aviso')
    n, m = juzgar(dict(s, fuente=dict(s['fuente'], viajes_laborable=100)), dict(s, fuente=dict(s['fuente'], viajes_laborable=200)), hoy,
                  r['g']['fijas'], r['festivos'], [], [], r['sin_ficha'], r['festivos_hasta'])
    ok(n == 'aviso' and any('de 200 a 100 viajes' in x for x in m), 'juzgar: la mitad de viajes con sus líneas cargadas: es un horario nuevo, aviso y se escribe')
    ok(referencia_de({'referencia': 50, 'por_lineas': True}, 100, 1) == 100 and referencia_de({'referencia': 50, 'por_lineas': True}, 100, 2) == 50
       and referencia_de({'referencia': 80, 'por_lineas': True}, 100, 1) == 80 and referencia_de({'referencia': None, 'por_lineas': True}, 100, 0) == 100
       and referencia_de({'referencia': 50}, 100, 1) == 50 and referencia_de(None, 100, 1) is None,
       'referencia: un solo laborable flojo, el del fichero de antes; dos, el suyo (un horario nuevo); ninguno, el de antes')
    # mirar_web: lo que dice la pagina de cada linea que ya no esta
    paginas = {'605': 'LÍNEA 605 LABORABLES, LECTIVOS UNIVERSIDAD DE LA LAGUNA', '010': 'LÍNEA 10 LABORABLES'}
    pedidas = []
    def pedir(url):
        pedidas.append(url)
        num = url.rsplit('-', 1)[1]
        if num in paginas:
            return paginas[num]
        raise SinAcceso('el servidor responde HTTP 404, con una página' if num == '475' else 'el servidor responde HTTP 503')
    w = mirar_web(['605', '10', '475', '7'], pedir)
    ok({k: v[0] for k, v in w.items()} == {'605': 'lectivos', '10': 'sigue', '475': 'no esta', '7': 'no se sabe'} and pedidas[1].endswith('linea-010'),
       'mirar_web: de días lectivos, sigue, no está (404) y no se sabe (503); con sus tres cifras (%s)' % w)
    ok(len(mirar_web([str(k) for k in range(100, 160)], pedir)) == WEB_TOPE, 'mirar_web: como mucho %d páginas por vuelta' % WEB_TOPE)
    falso = {'lineas_del_gtfs': ([], [('bus-605', '605'), ('bus-475', '475')]), 'webs': w, 'salida': s}
    av = avisos_lineas(falso)
    ok(len(av) == 1 and 'la 475 (su página de titsa.com ya no existe)' in av[0] and '605' not in av[0] and [x[0] for x in en_pausa(falso)] == ['605'],
       'avisos: la 475, sin página, sí; la 605, de días lectivos, no es un aviso: va en el informe, en pausa')
    # ejecutar, entero: escribe la Navidad y lo cuenta
    with tempfile.TemporaryDirectory() as d:
        dest, zr = os.path.join(d, 'h.json'), os.path.join(d, 'g.zip')
        open(zr, 'wb').write(datos)
        cod, n, md = ejecutar([zr, '--emitir'], hoy=hoy, salida_ruta=dest, pedir=pedir)
        ok(cod == 0 and n != 'alarma' and json.load(io.open(dest, encoding='utf-8'))['hasta'] == '2099-01-11' and '2099-01-09' in md
           and 'Líneas de días lectivos que TITSA no da ahora' in md and '[la 605](https://www.titsa.com/' in md,
           'ejecutar: con el festivo y las lanzaderas en pausa, escribe el fichero y el informe lo dice')
        wf = os.path.join(d, 'webs.json')
        with open(wf, 'w', encoding='utf-8') as f:
            json.dump({'605': ['lectivos', WEB_LINEA % '605']}, f)
        cod, n, md2 = ejecutar([zr, '--emitir', '--webs', wf], hoy=hoy, salida_ruta=dest)
        ok(cod == 0 and '[la 605](https://www.titsa.com/' in md2 and md2 == md, 'ejecutar --webs: con lo ya leído de titsa.com, el mismo informe sin volver a preguntar')


def probar_flujo(ok):
    """El flujo de GitHub que corre el robot."""
    if os.path.exists(FLUJO):
        y = open(FLUJO, encoding='utf-8').read()
        ok(re.findall(r"cron:\s*'([^']+)'", y) == ['47 5 * * *', '17 17 * * *'] and 'workflow_dispatch:' in y,
           'el flujo: todos los días a las 05:47 y a las 17:17 UTC, y a mano')
        ok(TITULO_INCIDENCIA in y, 'el flujo abre la incidencia con el mismo título que el informe')
        ok(re.search(r'id: avisar\s*\n\s*if: always\(\)', y) is not None and re.search(r'name: En rojo si hay alarma\s*\n\s*if: always\(\)', y) is not None
           and "if: always() && steps.avisar.outcome == 'success' && steps.rehacer.outcome == 'success'" in y,
           'el flujo avisa aunque el programa se caiga, y sube el fichero solo si salió bien y después de avisar')
        ok('NIVEL=alarma' in y and 'exit 1' in y, 'el flujo: sin informe o sin nivel, alarma; con alarma, en rojo')
        ok(re.search(r'permissions:\s*\n\s*contents: write\s*\n\s*issues: write\s*\n', y) is not None, 'el flujo: solo los permisos que necesita')
        ok('${{ github.event' not in y, 'el flujo no mete en sus órdenes nada que venga del evento')
        ok('python3 tools/gtfs_horarios.py --bajar --emitir --informe' in y and 'git add datos/titsa-horarios.json datos/titsa.js' in y,
           'el flujo corre este programa y sube datos/titsa-horarios.json y, si los rehace el robot de los recorridos, datos/titsa.js')
        # nota 136: el robot de los recorridos, con el mismo ZIP y el estado de este programa
        ok('--guardar "$RUNNER_TEMP/gtfs.zip" --estado "$RUNNER_TEMP/horarios-estado.json"' in y
           and 'python3 tools/robot_recorridos.py "$RUNNER_TEMP/gtfs.zip" --estado "$RUNNER_TEMP/horarios-estado.json" --informe "$RUNNER_TEMP/horarios.md" --nivel "$RUNNER_TEMP/horarios.nivel"' in y
           and re.search(r"id: recorridos\s*\n\s*if: steps\.rehacer\.outcome == 'success'", y) is not None,
           'nota 136: el flujo guarda el ZIP y el estado, y rehace los recorridos solo si los horarios salieron bien, con ese ZIP')
        ok('cp "$RUNNER_TEMP/titsa.js.antes" datos/titsa.js' in y and 'cp "$RUNNER_TEMP/titsa-horarios.json.antes" datos/titsa-horarios.json' in y,
           'nota 136: si el robot de los recorridos se cae, el flujo deja los dos ficheros como estaban y lo dice en el informe')
        orden = [y.find(x) for x in ('id: recorridos', 'id: avisar', 'id: guardar', 'gh issue close')]
        ok(-1 not in orden and orden == sorted(orden)
           and "if: always() && steps.guardar.outcome == 'success' && steps.avisar.outputs.nivel == 'en-orden'" in y,
           'nota 136: los recorridos, antes del aviso; y la incidencia se cierra sola solo con todo en orden y lo de esta vuelta ya subido')
        ok('uses: actions/setup-node@v4' in y, 'nota 136: el flujo tiene node, para tools/verificar_red.js')
        i, j = y.find('id: guardar'), y.find('name: Cerrar la incidencia')
        g = y[i:j] if 0 <= i < j else ''
        orden = [g.find(x) for x in ('git pull --rebase', 'node tools/verificar_red.js', 'git push')]
        ok('RECORRIDOS=si' in g and -1 not in orden and orden == sorted(orden) and '[ -n "$RECORRIDOS" ] && ! node tools/verificar_red.js' in g,
           'nota 136: con los recorridos del robot, la red se comprueba otra vez después del pull y antes de subir')
    else:
        ok(False, 'el flujo .github/workflows/horarios-titsa.yml existe')


def probar_128(ok, s, rec, de_verdad):
    """Nota 128: la cadena con sus indices, la huella (FNV-1a de 32 bits, la misma que la de la app) y «red»."""
    ok(cadena_indices(['A', 'B', 'C', 'A'], {'A': [0, 3], 'B': [1], 'C': [2]}, 1) == [0, 1, 2, 3]
       and cadena_indices(['A', 'E', 'D', 'C', 'B'], {k: [i] for i, k in enumerate('ABCDE')}, -1) == [4, 3, 2, 1],
       'cadena_indices: A B C A por los dos A; A E D C B, al revés, por E D C B')
    ok(huella([]) == '811c9dc5' and huella(['a']) == 'e40c292c' and huella(['foobar']) == 'bf9cf968' and huella(['foo', 'bar']) == huella(['foo,bar']),
       'huella: los valores de FNV-1a de 32 bits de «», «a» y «foobar» (811c9dc5, e40c292c, bf9cf968), con las claves separadas por comas')
    lr, _, _ = de_verdad()
    ids = {l['id'] for l in lr if l['paradas']}
    ok(s['red'].get('bus-348') == huella(rec) and set(s['red']) == ids,
       '«red»: la huella de cada línea de guagua con recorrido (%d), la de la 348 la de su recorrido' % len(ids))


def main():
    a = sys.argv[1:]
    if '--probar' in a:
        return probar()
    if not a:
        print(__doc__)
        return 2
    return ejecutar(a)[0]


if __name__ == '__main__':
    sys.exit(main())
