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
pero a partir de un dia los laborables bajan de golpe (en el del 8 de diciembre de 2026, del 22 de diciembre en
adelante: 4.022 viajes cada laborable, el dia de Navidad tambien, y las madrugadas desaparecen), y lo que viene despues
no esta entero. Por eso el fichero hay que rehacerlo con cada GTFS nuevo: lo hace el robot de
.github/workflows/horarios-titsa.yml, los lunes y los jueves.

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
  python3 tools/gtfs_horarios.py --probar             sus controles, sin red

Las frecuencias del panel (nota 125, 11 de diciembre de 2026; Jerome, a la pregunta 1 de la nota 124: «sí»): de cada
linea cuya frecuencia en datos/titsa.js es de salidas al dia («L-S, 3-11 salidas/día», nota 124), la frase de su
horario, con la misma regla, va en «frecuencias», y el panel de guaguas ensena esa dentro de las fechas del fichero
(fuera de ellas, o sin el fichero, la de datos/titsa.js). Solo con un horario completo de 7 dias o mas, y solo las
frases que la app sabe decir en sus once idiomas (de todos los dias, «L-V», «L-S» o «S-D y festivos»).

El nivel: «en-orden»; «aviso» si el horario completo se acaba en menos de 7 dias, si una linea de pocas salidas se
queda sin horario, si una hora que dice la frecuencia de una linea en datos/titsa.js («09:30 · vuelta 16:00») ya no es
la salida de ningun viaje suyo, si el horario completo es de menos de 7 dias (no lleva las frecuencias del panel), o si
la frecuencia de salidas al dia de una linea no casa con el horario nuevo y su frase no se puede escribir (unos dias
que el panel no sabe decir: el panel ensena entonces la de datos/titsa.js, que hay que cambiar a mano, en los once
idiomas); «alarma» si no se pudo bajar o leer el GTFS, si el horario completo ya se acabo, o si el fichero nuevo
perderia mas de 2 lineas o la mitad de los viajes del de ahora. Con alarma no se escribe nada (salvo con --forzar) y
sale 1; ABORTADO (el ZIP sin sus ficheros, datos/titsa.js que no se lee entero, ninguna linea) es alarma y sale 2.
"""
import csv, datetime as dt, hashlib, io, json, os, re, sys, zipfile
from collections import defaultdict

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import vigia_titsa                          # noqa: E402
from vigia_titsa import horario_completo, SinAcceso   # la misma regla del horario completo que el vigia  # noqa: E402

SALIDA = os.path.join(RAIZ, 'datos', 'titsa-horarios.json')
CASA_MIN = 2              # paradas de un viaje que tienen que estar en el recorrido de la app, en su orden, para que
                          # entre: con dos, se puede subir en una y bajar en la otra. Un viaje que va por otro camino
                          # en parte (la 104 de madrugada por la carretera general de Santa Ursula, que el recorrido de
                          # la app no lleva) entra con las paradas que si comparte: a esas pasa a esas horas.
CERCA = 120               # metros: una parada del viaje que no es del recorrido cuenta como la del recorrido mas
                          # cercana si esta a menos de esto (la de enfrente, en la vuelta, si no es su pareja en «s»)
NOCHE = (22 * 60, 7 * 60)  # de las 22:00 a las 06:59: viajes de la linea de madrugada, si hay dos con el numero
AVISO_DIAS = 7            # el horario completo tiene que llegar por lo menos a una semana vista; si no, aviso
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


def leer_red_app():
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
                       'paradas': recorrido})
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


def leer_gtfs(fuente, lineas, alias):
    """fuente: la ruta del ZIP o el ZIP ya en memoria (io.BytesIO)."""
    try:
        z = zipfile.ZipFile(fuente)
    except zipfile.BadZipFile:
        abortar('lo que llega no es un ZIP')
    fijas = [l for l in lineas if not es_frecuencia(l['frecuencia'])]
    por_numero = defaultdict(list)
    for l in lineas:
        por_numero[num_linea(l['numero'])].append(l)
    routes = leer_csv(z, 'routes.txt')
    rutas = defaultdict(list)
    for r in routes:
        rutas[num_linea(r['route_short_name'])].append(r['route_id'])
    queridas = {rid for l in fijas for rid in rutas.get(num_linea(l['numero']), [])}
    trips = leer_csv(z, 'trips.txt')
    todos_trips = len(trips)
    viajes_servicio = defaultdict(int)
    for t in trips:
        viajes_servicio[t['service_id']] += 1
    trips = {t['trip_id']: t for t in trips if t['route_id'] in queridas}
    paradas_gtfs = {r['stop_id'].strip(): (float(r['stop_lat']), float(r['stop_lon'])) for r in leer_csv(z, 'stops.txt')}
    st = defaultdict(list)
    for r in leer_csv(z, 'stop_times.txt', lambda r: r['trip_id'] in trips):
        st[r['trip_id']].append((int(r['stop_sequence']), r['stop_id'].strip(), minutos(r['departure_time'])))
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
    return {'z': z, 'fijas': fijas, 'por_numero': por_numero, 'rutas': rutas, 'trips': trips, 'st': st, 'paradas_gtfs': paradas_gtfs,
            'fechas': fechas, 'viajes_dia': viajes_dia, 'todos_trips': todos_trips}


def es_noche(m):
    m %= 1440
    return m >= NOCHE[0] or m < NOCHE[1]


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
               'por_cercania': 0, 'proporciones': []}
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
            claves = []
            for _, sid, _ in filas:
                k = g['alias'].get(sid)
                if k not in en_rec:
                    k = None
                    p = g['paradas_gtfs'].get(sid)
                    if p:
                        d, kk = min((metros(p, g['coords'][x]), x) for x in en_rec)
                        if d <= CERCA:
                            k = kk
                            inf['por_cercania'] += 1
                claves.append(k)
            mejor = None
            for sentido in (1, -1):
                c = casar(claves, rec, sentido)
                if mejor is None or len(c) > len(mejor[1]):
                    mejor = (sentido, c)
            sentido, c = mejor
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
        if viajes:
            lineas[l['id']] = viajes
        else:
            sin[l['id']] = 'ningun viaje casa con su recorrido entre %s y %s' % (desde, hasta)
        informe[l['id']] = inf
    servicios = {v: k for k, v in servicios.items()}
    return servicios, lineas, sin, informe


def hora(m):
    return '%02d:%02d' % ((m // 60) % 24, m % 60)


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


def calcular(datos):
    """Del ZIP (bytes) al fichero de la app: {'salida', 'texto', 'g', 'informe', 'hc'}."""
    sha = hashlib.sha256(datos).hexdigest()
    lineas, alias, coords = leer_red_app()
    g = leer_gtfs(io.BytesIO(datos), lineas, alias)
    g['alias'] = alias
    g['coords'] = coords
    if not g['fijas']:
        abortar('ninguna linea de pocas salidas en datos/titsa.js')
    if not g['viajes_dia']:
        abortar('el GTFS no trae ningun dia con viajes')
    desde = min(g['viajes_dia'])
    hc = horario_completo(g['viajes_dia'], desde)
    hasta = hc['hasta'] if hc else max(g['viajes_dia'])
    servicios, viajes, sin, informe = construir(g, desde, hasta)
    fest = festivos(g['viajes_dia'], desde, hasta)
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
              'esas fechas.'),
        'fuente': {'sha256': sha, 'bytes': len(datos), 'fecha_del_zip': '%04d-%02d-%02d %02d:%02d' % fecha_zip[:5]},
        'desde': desde.isoformat(), 'hasta': hasta.isoformat(),
        'servicios': servicios,
        'lineas': viajes,
        'sin_horario': sin,
    }
    salida['frecuencias'] = frases_del_horario(salida, g['fijas'], fest)
    texto = json.dumps(salida, ensure_ascii=False, separators=(',', ':'), sort_keys=True) + '\n'
    return {'salida': salida, 'texto': texto, 'g': g, 'informe': informe, 'hc': hc, 'festivos': fest}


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


def festivos(viajes_dia, desde, hasta):
    """Los dias de lunes a viernes de desde a hasta con menos de 3/4 de los viajes de la mediana de los laborables."""
    dias = [desde + dt.timedelta(days=k) for k in range((hasta - desde).days + 1)]
    lab = sorted(viajes_dia.get(d, 0) for d in dias if d.weekday() < 5)
    if not lab:
        return set()
    med = lab[len(lab) // 2]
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


def juzgar(salida, viejo, hoy, fijas=None, fest=None):
    """(nivel, motivos): lo que el robot tiene que decir de este fichero. Con las lineas de pocas salidas de
    datos/titsa.js (fijas), mira tambien lo que dicen sus frecuencias: las horas, y las salidas al dia (con fest, los
    festivos del horario, que cuentan como domingo)."""
    alarma, aviso = [], []
    hasta = dt.date.fromisoformat(salida['hasta'])
    quedan = (hasta - hoy).days
    if quedan < 0:
        alarma.append('El horario completo de TITSA se acabó el %s: la app ha vuelto a su estimación en las líneas de pocas salidas.' % hasta)
    elif quedan < AVISO_DIAS:
        aviso.append('El horario completo de TITSA solo llega hasta el %s (%d días desde hoy, %s).' % (hasta, quedan, hoy))
    if salida['sin_horario']:
        aviso.append('Líneas de pocas salidas sin horario: ' + '; '.join('%s (%s)' % (k, v) for k, v in sorted(salida['sin_horario'].items())) + '.')
    for l, malas in horas_sin_salida(salida, fijas):
        aviso.append('La frecuencia de la %s en datos/titsa.js dice «%s», y en el horario nuevo de TITSA %s ya no %s la salida '
                     'de ningún viaje suyo: hay que cambiarla a mano (la enseña el panel de guaguas, y la app fuera de las '
                     'fechas del fichero).' % (l['numero'], l['frecuencia'], ', '.join(malas), 'es' if len(malas) == 1 else 'son'))
    corto = (dt.date.fromisoformat(salida['hasta']) - dt.date.fromisoformat(salida['desde'])).days + 1 < VENTANA_FRASES
    if corto:
        aviso.append('El horario completo de TITSA (del %s al %s) es de menos de %d días: no lleva las frecuencias del panel '
                     'de guaguas, que enseña las de datos/titsa.js.' % (salida['desde'], salida['hasta'], VENTANA_FRASES))
    for l, ahora in ([] if corto else salidas_que_no_casan(salida, fijas, fest or set())):
        aviso.append('La frecuencia de la %s en datos/titsa.js dice «%s», y el horario nuevo de TITSA (del %s al %s) da «%s», '
                     'que el panel de guaguas no sabe decir: enseña la de datos/titsa.js, y hay que cambiarla a mano, con su '
                     'fila de FREQ_I18N en los once idiomas si es una frase nueva.' % (l['numero'], l['frecuencia'], salida['desde'], salida['hasta'], ahora))
    if viejo:
        lv, ln = len(viejo.get('lineas') or {}), len(salida['lineas'])
        vv, vn = n_viajes(viejo), n_viajes(salida)
        if ln < lv - PIERDE_LINEAS or vn < PIERDE_VIAJES * vv:
            alarma.append('El fichero nuevo tendría %d líneas y %d viajes; el de ahora tiene %d y %d. No se escribe: hay que mirar '
                          'el GTFS de TITSA antes.' % (ln, vn, lv, vv))
    return ('alarma' if alarma else 'aviso' if aviso else 'en-orden'), alarma + aviso


def leer_actual(ruta):
    try:
        h = json.load(io.open(ruta, encoding='utf-8'))
        return h if isinstance(h, dict) and isinstance(h.get('lineas'), dict) else None
    except Exception:
        return None


def ejecutar(a, bajar_fn=bajar_gtfs, hoy=None, salida_ruta=SALIDA):
    """Lo que hace el programa con sus opciones. Devuelve (codigo de salida, nivel, informe en Markdown)."""
    hoy = hoy or hoy_canarias()
    def valor(op):
        return a[a.index(op) + 1] if op in a and a.index(op) + 1 < len(a) else None
    informe_f, nivel_f = valor('--informe'), valor('--nivel')
    valores = {informe_f, nivel_f}
    zip_ruta = next((x for x in a if not x.startswith('-') and x not in valores), None)
    emitir, comprobar, bajar, forzar = ('--emitir' in a), ('--comprobar' in a), ('--bajar' in a), ('--forzar' in a)
    md = []
    codigo = 0
    try:
        if bajar:
            datos = bajar_fn()
        elif zip_ruta:
            datos = open(zip_ruta, 'rb').read()
        else:
            print(__doc__)
            return 2, None, ''
        r = calcular(datos)
    except (Abortado, SinAcceso, OSError) as e:
        abortado = isinstance(e, Abortado)
        motivo = ('ABORTADO: ' if abortado else 'No se pudo bajar el GTFS de TITSA: ' if bajar and isinstance(e, SinAcceso) else '') + str(e)
        print(motivo)
        nivel = 'alarma'
        md = ['# %s (alarma)' % TITULO_INCIDENCIA, '', motivo, '',
              'No se ha escrito nada: la app sigue con datos/titsa-horarios.json de antes y, fuera de sus fechas, con su estimación.']
        codigo = 2 if abortado else 1
    else:
        for x in informe_lineas(r):
            print(x)
        viejo = leer_actual(salida_ruta)
        print('festivos (cuentan como domingo): ' + (', '.join(d.isoformat() for d in sorted(r['festivos'])) or 'ninguno'))
        nivel, motivos = juzgar(r['salida'], viejo, hoy, r['g']['fijas'], r['festivos'])
        s = r['salida']
        de_salidas = sum(1 for l in r['g']['fijas'] if FRASE_SALIDAS.fullmatch(l.get('frecuencia') or ''))
        print('frecuencias del panel (nota 125): %d de las %d lineas de salidas al dia' % (len(s['frecuencias']), de_salidas))
        md = ['# %s (%s)' % (TITULO_INCIDENCIA, nivel), '',
              '- GTFS de TITSA: sha256 `%s`, %d bytes, ficheros del %s.' % (s['fuente']['sha256'], s['fuente']['bytes'], s['fuente']['fecha_del_zip']),
              '- Horario completo: del %s al %s (hoy es %s).' % (s['desde'], s['hasta'], hoy),
              '- Líneas de pocas salidas: %d; con horario, %d; viajes, %d.' % (len(r['g']['fijas']), len(s['lineas']), n_viajes(s)),
              '- Festivos (cuentan como domingo): %s.' % (', '.join(d.isoformat() for d in sorted(r['festivos'])) or 'ninguno'),
              '- Frecuencias del panel, del horario (nota 125): %d de las %d líneas de salidas al día.' % (len(s['frecuencias']), de_salidas)]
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
        if nivel == 'alarma' and (emitir or bajar):
            codigo = max(codigo, 1)
    if informe_f:
        io.open(informe_f, 'w', encoding='utf-8').write('\n'.join(md) + '\n')
    if nivel_f:
        io.open(nivel_f, 'w', encoding='utf-8').write(nivel + '\n')
    return codigo, nivel, '\n'.join(md)


# ───────────────────────────────────────────── sus controles, sin red

def zip_de_prueba(viajes, dias=14, inicio=dt.date(2099, 1, 5), extra_paradas=None):
    """Un GTFS pequeño: viajes = [(numero, trip_id, [(stop_id, 'HH:MM:SS'), ...])], todos los dias del rango."""
    lineas, alias, coords = leer_red_app()
    b = io.BytesIO()
    with zipfile.ZipFile(b, 'w') as z:
        z.writestr('agency.txt', 'agency_id,agency_name,agency_url,agency_timezone\nTITSA,TITSA,https://titsa.com,Atlantic/Canary\n')
        nums = sorted({v[0] for v in viajes})
        z.writestr('routes.txt', 'route_id,agency_id,route_short_name,route_long_name,route_type\n' +
                   ''.join('R%s,TITSA,%s,prueba,3\n' % (n, n) for n in nums))
        z.writestr('trips.txt', 'route_id,service_id,trip_id,trip_headsign,shape_id\n' +
                   ''.join('R%s,S1,%s,prueba,\n' % (v[0], v[1]) for v in viajes))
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
                   ''.join('S1,%s,1\n' % (inicio + dt.timedelta(days=k)).strftime('%Y%m%d') for k in range(dias)))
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
    ok(juzgar(s2, None, dt.date(2099, 1, 14))[0] == 'aviso', 'el horario completo se acaba en 4 días: aviso')
    ok(juzgar(s2, None, dt.date(2099, 1, 19))[0] == 'alarma', 'el horario completo ya se acabó: alarma')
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
    ok(n == 'aviso' and any('menos de 7 días' in y for y in m) and not any('«2 salidas/día»' in y for y in m),
       'juzgar: 6 días de horario completo: aviso de que no lleva las frecuencias, sin las de cada línea')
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
    # el flujo
    if os.path.exists(FLUJO):
        y = open(FLUJO, encoding='utf-8').read()
        ok(re.search(r"cron:\s*'47 5 \* \* 1,4'", y) is not None and 'workflow_dispatch:' in y, 'el flujo: lunes y jueves a las 05:47 UTC, y a mano')
        ok(TITULO_INCIDENCIA in y, 'el flujo abre la incidencia con el mismo título que el informe')
        ok(re.search(r'id: avisar\s*\n\s*if: always\(\)', y) is not None and re.search(r'name: En rojo si hay alarma\s*\n\s*if: always\(\)', y) is not None
           and "if: always() && steps.avisar.outcome == 'success' && steps.rehacer.outcome == 'success'" in y,
           'el flujo avisa aunque el programa se caiga, y sube el fichero solo si salió bien y después de avisar')
        ok('NIVEL=alarma' in y and 'exit 1' in y, 'el flujo: sin informe o sin nivel, alarma; con alarma, en rojo')
        ok(re.search(r'permissions:\s*\n\s*contents: write\s*\n\s*issues: write\s*\n', y) is not None, 'el flujo: solo los permisos que necesita')
        ok('${{ github.event' not in y, 'el flujo no mete en sus órdenes nada que venga del evento')
        ok('python3 tools/gtfs_horarios.py --bajar --emitir --informe' in y and 'git add datos/titsa-horarios.json' in y,
           'el flujo corre este programa y sube solo datos/titsa-horarios.json')
    else:
        ok(False, 'el flujo .github/workflows/horarios-titsa.yml existe')
    print('RESULTADO: ' + ('EN VERDE' if not fallos else '%d fallo(s)' % len(fallos)))
    return 1 if fallos else 0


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
