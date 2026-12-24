#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Los recorridos de las lineas de frecuencia de datos/titsa.js, de nuevo con el GTFS oficial de TITSA y con sus dos
sentidos (nota 128, 12 de diciembre de 2026; Jerome, a las dos preguntas de la nota 127: «Si a las dos preguntas. Pero
verifica tus recomendaciones solo para que sean segura»).

    python3 tools/gtfs_recorridos.py GTFS.zip              # el informe: que cambiaria; no toca nada
    python3 tools/gtfs_recorridos.py GTFS.zip --escribir   # reescribe datos/titsa.js
    python3 tools/gtfs_recorridos.py --probar              # sus pruebas, con un GTFS de mentira

POR QUE. La app guardaba un recorrido por linea: el viaje con mas paradas de cada ruta del GTFS de agosto de 2026
(tools/gtfs_red.py), que a veces era un viaje raro (el de la 102, 12 viajes; el de la 127, uno que ya no pasa por Santa
Cruz), y en un solo sentido. La vuelta se daba por las mismas paradas, al reves. Desde la nota 127 la app no ofrece las
paradas por las que no pasa cada sentido (noPasa), pero tampoco podia ofrecer las de la vuelta que no estaban en el
recorrido: la 102 hacia el Puerto sale de Santa Cruz por Chamberi y el Hospital Universitario. Con el GTFS del 8 de
diciembre de 2026, a 78 de las 106 lineas de frecuencia les faltaban paradas por las que pasan sus guaguas, a mas de
120 m de cualquier parada de su recorrido (389; 403 contando cada sentido), y 51 llevaban paradas por las que no pasa
ninguna (tambien 389, por casualidad; 423 contando las que salen dos veces en su lista).

QUE HACE, con cada linea de frecuencia (las de «frecuencia» en minutos u horas, como el robot de los horarios):

  · sus viajes del horario completo del GTFS (la regla de tools/vigia_titsa.py): de ellos sale todo. El GTFS de TITSA
    trae meses por delante, pero solo unas dos semanas de horario completo; lo de despues es una plantilla (menos
    viajes) y puede ser otro recorrido (en el del 8 de diciembre, la 111 no entra en el aeropuerto del sur hasta el 21 y
    entra en todos sus viajes desde el 22; la 103 va del Puerto a Santa Cruz desde el 22, en un solo sentido). Mezclarlo
    con el horario completo daria caminos que no hace ninguna guagua (de un ramal a otro), asi que solo se cuenta en el
    informe (DESPUES_DIAS dias); cuando un horario completo nuevo pase por paradas que no estan en el recorrido, el
    robot de los horarios avisa (nota 128: «faltan»);
  · el sentido de cada viaje (el GTFS de TITSA no trae direction_id): el patron de paradas que mas viajes-dia hace es
    la referencia; otro patron va en su sentido si sus paradas comunes van en el mismo orden (la cadena creciente mas
    larga es mas larga que la decreciente), al reves si van al reves; si no se sabe, por sus puntas (empieza cerca de
    donde empieza la referencia, o de donde acaba) y, si tampoco, como la mayoria de los viajes de su mismo cartel
    (trip_headsign). Una linea es circular si su patron de referencia empieza y acaba en la misma parada, como en la
    app (busEsCircular): un solo sentido;
  · de cada sentido, las paradas por las que pasa al menos UMBRAL de sus viajes-dia, en el orden de su patron mas
    frecuente (las que no estan en el, detras de la parada que mas veces va antes de ellas); y despues el robot de los
    horarios, de juez: las paradas por las que, con su manera de contar (nota 127), pasa al menos la mitad de los
    viajes de un sentido y no estan, se ponen igual (en la 380, tres);
  · un sentido con menos de MINORITARIO de los viajes-dia de la linea no se pone (la 934: 13 de 792; el robot de los
    horarios lo marca entero como no pasa: no es de frecuencia en ese sentido);
  · los dos sentidos en una sola lista (la supersecuencia comun mas corta de la ida y de la vuelta al reves): cada
    sentido recorre sus paradas en su orden (el 1 de menor a mayor indice; el -1 de mayor a menor), y las del otro
    sentido las salta, porque el noPasa las marca. Asi la app y el robot siguen con un recorrido por linea, sus indices
    y su noPasa (nota 127); el tiempo en guagua (busTimeBetween, en index.html) solo cuenta las paradas del sentido;
  · el mismo sentido 1 que el recorrido de antes (si van al reves, se le da la vuelta): las restricciones de la web de
    TITSA (notas 124 y 125) siguen con su sentido; sus indices se rehacen con sus claves (las que ya no tienen ninguna
    parada en su sentido se quitan, y el informe lo dice);
  · lo que tarda la guagua: hasta cada parada de cada sentido («tiempos», el 1, y «tiemposVuelta», el -1, por indice
    de la lista, null donde no para), con lo que tarda en cada tramo entre dos paradas seguidas del sentido: la
    mediana, por viajes-dia, de sus viajes del horario completo que paran en las dos (si ninguno, lo de los que pasan
    sin parar, por los km: tiempos_sentido); y cada sentido entero («minutos» y «minutosVuelta»): hasta su ultima
    parada o, si un tramo no lo hace ningun viaje, la mediana de lo que tardarian sus viajes en hacerlo entero, cada
    uno a su velocidad (minutos_sentido). Los de antes eran los de punta a punta del recorrido de antes; con las
    terminales nuevas no valian (la 127: 60 minutos, y del GTFS, 22 hacia Guimar y 18 hacia Candelaria);
  · el trazado de cada sentido (via y, si la vuelta se aparta de la ida mas de VUELTA_M metros, viaVuelta, por tramos):
    la forma (shapes.txt) que mas usan los viajes del patron mas frecuente de cada sentido, con Douglas-Peucker a DP_M
    metros, como el de antes, con su comentario;
  · las paradas que la app no tenia: la de enfrente de una suya (mismo nombre a menos de 80 m, la regla de
    tools/gtfs_red.py) va a su campo «s»; las demas, al catalogo, con el nombre, la coordenada y el municipio de la
    parada mas cercana a menos de 3 km (la misma regla), si entran en algun recorrido (las que no, solo en el informe);
  · y el campo «l» del catalogo (las lineas que paran en cada parada, que dice el globo de la parada y usa el buscador)
    de nuevo, para todas las lineas con viajes: las que paran alli en algun viaje del GTFS, del primer dia del horario
    completo en adelante (como el de antes, del GTFS de agosto: todos sus viajes), y las de pocas salidas, ademas, en
    las paradas de su recorrido. La app no ensena una de frecuencia en una parada por la que no pasa (busParaEnClave).

Las lineas de pocas salidas (con horario en datos/titsa-horarios.json) no se tocan: sus horas van por los indices de su
recorrido. Las de frecuencia sin ningun viaje en el horario completo (la 948 y la 546) tampoco. El noPasa se rehace
despues con python3 tools/gtfs_horarios.py GTFS.zip --rehacer-no-pasa, y el robot de los horarios lo rehace en el
fichero con cada GTFS. Se puede volver a pasar: con el mismo GTFS deja datos/titsa.js igual (sus comentarios se
cambian, no se repiten). Nada se inventa: cada parada, cada orden, cada minuto y cada coordenada salen del GTFS."""
import bisect, csv, io, json, math, os, re, sys, zipfile
import datetime as dt
from collections import Counter, defaultdict

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import gtfs_horarios as G   # noqa: E402
import gtfs_red as R        # noqa: E402

RAIZ = os.path.dirname(AQUI)
UMBRAL = G.UMBRAL_NO_PASA   # 0.5: la regla de la nota 127, la misma que el noPasa
MINORITARIO = G.MINORITARIO # 0.10: un sentido con menos de esto de los viajes-dia de la linea no se pone (ni pasa)
DESPUES_DIAS = 28           # dias del GTFS despues del horario completo que se cuentan en el informe (no en el recorrido)
DP_M = 12.0                 # metros de Douglas-Peucker para el trazado, como el de antes (README)
VUELTA_M = 30.0             # el trazado de la vuelta que queda a mas de esto del de la ida va aparte (viaVuelta), por tramos
PAREJA_M = R.UMBRAL_PAREJA_M   # 80 m: la de enfrente, con el mismo nombre
# Restricciones de la web de TITSA cuya parada de verdad no estaba en el recorrido de antes y en el nuevo si: (linea,
# sentido, no, las dos claves de antes) -> las dos de ahora. La 460: la web dice «a partir de la parada 7513 (Fañabé -
# Policía de Adeje)», que la nota 125 puso en la 7451, la del otro sentido a unos 100 m, porque la 7513 no estaba; ahora
# esta en el recorrido hacia Costa Adeje.
PUNTAS = {('bus-460', -1, 'subir', '7451', '7142'): ('7513', '7142')}
MUNI_KM = R.UMBRAL_MUNI_KM     # 3 km: el municipio, el de la parada mas cercana


# ───────────────────────────────────────────────────────────── utilidades

def lis(xs):
    """Largo de la cadena estrictamente creciente mas larga."""
    t = []
    for x in xs:
        i = bisect.bisect_left(t, x)
        if i == len(t):
            t.append(x)
        else:
            t[i] = x
    return len(t)


def orden_con(p, ref):
    """+1 si las paradas comunes de p van en el orden de ref, -1 si van al reves, 0 si no se sabe."""
    pos = {}
    for i, k in enumerate(ref):
        pos.setdefault(k, i)
    xs = [pos[k] for k in p if k in pos]
    if len(set(xs)) < 2:
        return 0
    a, b = lis(xs), lis([-x for x in xs])
    return 1 if a > b else (-1 if b > a else 0)


def scs(a, b):
    """La supersecuencia comun mas corta de a y b: una lista en la que a y b van cada una en su orden."""
    n, m = len(a), len(b)
    L = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            L[i][j] = L[i + 1][j + 1] + 1 if a[i] == b[j] else max(L[i + 1][j], L[i][j + 1])
    out, i, j = [], 0, 0
    while i < n and j < m:
        if a[i] == b[j]:
            out.append(a[i]); i += 1; j += 1
        elif L[i + 1][j] >= L[i][j + 1]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    out.extend(a[i:])
    out.extend(b[j:])
    return out


def es_subsecuencia(p, q):
    it = iter(q)
    return all(any(x == y for y in it) for x in p)


def seg_m(p, a, b):
    """Metros de p al segmento ab (aproximacion plana local, como la de G.metros)."""
    kx = 111320 * math.cos(math.radians(p[0]))
    ky = 110540
    ax, ay = (a[1] - p[1]) * kx, (a[0] - p[0]) * ky
    bx, by = (b[1] - p[1]) * kx, (b[0] - p[0]) * ky
    dx, dy = bx - ax, by - ay
    L2 = dx * dx + dy * dy
    t = 0.0 if L2 == 0 else max(0.0, min(1.0, -(ax * dx + ay * dy) / L2))
    x, y = ax + t * dx, ay + t * dy
    return (x * x + y * y) ** 0.5


def a_polilinea_m(p, linea):
    if len(linea) == 1:
        return G.metros(p, linea[0])
    return min(seg_m(p, linea[i], linea[i + 1]) for i in range(len(linea) - 1))


def douglas_peucker(pts, tol):
    if len(pts) < 3:
        return list(pts)
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    pila = [(0, len(pts) - 1)]
    while pila:
        i, j = pila.pop()
        if j <= i + 1:
            continue
        dmax, k = -1.0, None
        for x in range(i + 1, j):
            d = seg_m(pts[x], pts[i], pts[j])
            if d > dmax:
                dmax, k = d, x
        if dmax > tol:
            keep[k] = True
            pila.append((i, k))
            pila.append((k, j))
    return [p for p, s in zip(pts, keep) if s]


def largo_km(pts):
    return sum(G.metros(pts[i], pts[i + 1]) for i in range(len(pts) - 1)) / 1000.0


# ───────────────────────────────────────────────────── la red de la app

def leer_catalogo(texto):
    """El catalogo TITSA_PARADAS de datos/titsa.js, entrada a entrada (una por renglon): {clave: {n, la, lo, m, s, l,
    _renglon}}, y el orden de las claves."""
    i = texto.index('const TITSA_PARADAS = {')
    j = texto.index('\n};', i)
    cat, orden = {}, []
    for m in re.finditer(r'^  "([^"]+)": \{ (.*) \},$', texto[i:j], re.M):
        k, cuerpo = m.group(1), m.group(2)
        e = {'_renglon': m.group(0)}
        e['n'] = json.loads(re.search(r'\bn:("(?:[^"\\]|\\.)*")', cuerpo).group(1))
        e['la'] = float(re.search(r'\bla:([-\d.]+)', cuerpo).group(1))
        e['lo'] = float(re.search(r'\blo:([-\d.]+)', cuerpo).group(1))
        e['m'] = json.loads(re.search(r'\bm:("(?:[^"\\]|\\.)*")', cuerpo).group(1))
        sm = re.search(r'\bs:\[([^\]]*)\]', cuerpo)
        e['s'] = re.findall(r'"([^"]+)"', sm.group(1)) if sm else []
        lm = re.search(r'\bl:\[([^\]]*)\]', cuerpo)
        e['l'] = re.findall(r'"([^"]+)"', lm.group(1)) if lm else None
        cat[k] = e
        orden.append(k)
    if len(cat) != texto[i:j].count('": { n:"') or len(cat) < 1000:
        G.abortar('leo %d paradas del catalogo de %d renglones' % (len(cat), texto[i:j].count('": { n:"')))
    return cat, orden


def renglon_catalogo(k, e):
    """El renglon de una parada del catalogo, con el mismo formato que los demas (5 decimales)."""
    campos = ['n:%s' % json.dumps(e['n'], ensure_ascii=False), 'la:%.5f' % e['la'], 'lo:%.5f' % e['lo'],
              'm:%s' % json.dumps(e['m'], ensure_ascii=False)]
    if e.get('s'):
        campos.append('s:[%s]' % ','.join('"%s"' % x for x in e['s']))
    if e.get('l'):
        campos.append('l:[%s]' % ','.join('"%s"' % x for x in e['l']))
    return '  "%s": { %s },' % (k, ', '.join(campos))


def bloque_linea(texto, lid):
    """(inicio, fin) del objeto de una linea en TITSA_LINES: desde el «{» que lo abre (antes del id solo hay espacios y
    comentarios, el de su origen) hasta su «}»."""
    i = texto.index('id:"%s",' % lid)
    j = i - 1
    while True:
        while j >= 0 and texto[j] in ' \t\r\n':
            j -= 1
        if texto[j - 1:j + 1] == '*/':
            j = texto.rfind('/*', 0, j - 1) - 1
            continue
        break
    if texto[j] != '{':
        G.abortar('no encuentro el «{» de la linea %s' % lid)
    return j, j + len(G.bloque(texto, j))


# ────────────────────────────────────────────────────────────── el GTFS

def leer_todo(zipf, texto):
    """La red de la app y el GTFS: g del robot de los horarios, con el catalogo entero, los nombres y coordenadas de las
    paradas del GTFS y las formas (shapes.txt) que se piden despues."""
    nombres = {}
    lineas, alias, coords = G.leer_red_app(nombres)
    cat, orden = leer_catalogo(texto)
    g = G.leer_gtfs(zipf, lineas, alias)
    g['alias'], g['coords'], g['nombres'], g['lineas_app'] = alias, coords, nombres, lineas
    g['cat'], g['cat_orden'] = cat, orden
    g['stops'] = {r['stop_id'].strip(): r for r in G.leer_csv(g['z'], 'stops.txt')}
    g['rutas_num'] = {}
    for r in G.leer_csv(g['z'], 'routes.txt'):
        g['rutas_num'][r['route_id']] = G.num_linea(r['route_short_name'])
    return g


def tramos(g):
    """(desde, hasta del horario completo, hasta del tramo de despues)."""
    desde = min(g['viajes_dia'])
    hc = G.cargado(g, desde)   # 24-12-2026: por las lineas de cada dia, como el robot de los horarios
    hasta = hc['hasta'] if hc else max(g['viajes_dia'])
    return desde, hasta, min(max(g['viajes_dia']), hasta + dt.timedelta(days=DESPUES_DIAS))


def viajes_de(g, l):
    """Los viajes de una linea de la app (sus rutas, y si comparte numero con otra, los de su noche o su dia, como el
    robot de los horarios)."""
    hermanas = [x for x in g['por_numero'][G.num_linea(l['numero'])] if x['id'] != l['id']]
    noche = l['id'].endswith('N') or 'madrugada' in (l['frecuencia'] or '').lower()
    rids = set(g['rutas'].get(G.num_linea(l['numero']), []))
    for tid, t in g['trips'].items():
        if t['route_id'] not in rids:
            continue
        filas = sorted(g['st'][tid])
        if not filas or (hermanas and G.es_noche(filas[0][2]) != noche):
            continue
        yield tid, t, filas


def claves_de(g, filas, alias):
    out = []
    for _, sid, _ in filas:
        k = alias.get(sid)
        if k is None:
            continue
        if out and out[-1] == k:
            continue
        out.append(k)
    return tuple(out)


def paradas_nuevas(g, frecuentes, desde, hasta):
    """Los stop_id de los viajes de las lineas de frecuencia (entre desde y hasta) que no estan en el catalogo, del
    menor al mayor: el que tiene una del catalogo (o una nueva de antes) con el mismo nombre a menos de PAREJA_M metros
    va a su «s»; los demas son claves nuevas, con su nombre, su coordenada y el municipio de la parada del catalogo mas
    cercana a menos de MUNI_KM km. Devuelve (alias ampliado, {clave: stop_id nuevos de su «s»}, {clave nueva: entrada})."""
    faltan = set()
    for l in frecuentes:
        for tid, t, filas in viajes_de(g, l):
            if not any(desde <= d <= hasta for d in g['fechas'][t['service_id']]):
                continue
            for _, sid, _ in filas:
                if sid not in g['alias']:
                    faltan.add(sid)
    alias = dict(g['alias'])
    a_s, nuevas = defaultdict(list), {}
    cat = g['cat']
    pos = {k: (e['la'], e['lo']) for k, e in cat.items()}
    por_nombre = defaultdict(list)
    for k, e in cat.items():
        por_nombre[R.norm(e['n'])].append(k)
    for sid in sorted(faltan, key=lambda x: (len(x), x)):
        st = g['stops'].get(sid)
        if not st:
            continue
        p = (float(st['stop_lat']), float(st['stop_lon']))
        nom = R.norm(st['stop_name'])
        cerca = sorted((R.metros(p, pos[k]), k) for k in por_nombre.get(nom, []))
        if cerca and cerca[0][0] <= PAREJA_M:
            k = cerca[0][1]
            alias[sid] = k
            (nuevas[k]['s'] if k in nuevas else a_s[k]).append(sid)
            continue
        d, kk = min((R.metros(p, (e['la'], e['lo'])), k) for k, e in cat.items())
        nuevas[sid] = {'n': R.titulo(st['stop_name']), 'la': round(p[0], 5), 'lo': round(p[1], 5),
                       'm': cat[kk]['m'] if d <= MUNI_KM * 1000 else '', 's': [], 'l': None,
                       '_gtfs': st['stop_name'], '_cerca': (round(d), kk)}
        alias[sid] = sid
        pos[sid] = p
        por_nombre[nom].append(sid)
    return alias, dict(a_s), nuevas


# ───────────────────────────────────────────────────────── el recorrido

def patrones(g, l, alias, a, b):
    """Counter((patron, cartel, forma) -> viajes-dia) de los viajes de la linea entre a y b."""
    out = Counter()
    for tid, t, filas in viajes_de(g, l):
        n = sum(1 for d in g['fechas'][t['service_id']] if a <= d <= b)
        if not n:
            continue
        p = claves_de(g, filas, alias)
        if len(p) < 2:
            continue
        out[(p, (t.get('trip_headsign') or '').strip(), (t.get('shape_id') or '').strip())] += n
    return out


def por_patron(pats):
    c = Counter()
    for (p, _, _), n in pats.items():
        c[p] += n
    return c


def por_puntas(p, ref, coords):
    """+1 si p empieza cerca de donde empieza ref y acaba cerca de donde acaba, -1 si al reves, 0 si no se sabe: la
    suma de las dos distancias de un emparejamiento tiene que ser menos de la mitad de la del otro."""
    if not all(k in coords for k in (p[0], p[-1], ref[0], ref[-1])):
        return 0
    igual = G.metros(coords[p[0]], coords[ref[0]]) + G.metros(coords[p[-1]], coords[ref[-1]])
    cruz = G.metros(coords[p[0]], coords[ref[-1]]) + G.metros(coords[p[-1]], coords[ref[0]])
    if igual < 0.5 * cruz:
        return 1
    if cruz < 0.5 * igual:
        return -1
    return 0


def sentidos_de(pats, ref, circular, coords):
    """{patron: 1 o -1}: el del orden de sus paradas comunes con la referencia; si no se sabe (menos de dos comunes, o
    empate), el de sus puntas (empieza cerca de donde empieza la referencia, o de donde acaba); si tampoco, el de la
    mayoria de los viajes de su mismo cartel; y si tampoco, 1 (y cuenta como dudoso)."""
    pp = por_patron(pats)
    s = {p: (1 if circular else (orden_con(p, ref) or por_puntas(p, ref, coords))) for p in pp}
    cartel = defaultdict(Counter)
    for (p, h, _), n in pats.items():
        if s[p]:
            cartel[h][s[p]] += n
    dudosos = 0
    for (p, h, _), n in pats.items():
        if not s[p]:
            c = cartel.get(h)
            s[p] = c.most_common(1)[0][0] if c else 1
            if not c:
                dudosos += n
    return s, dudosos


def recorrido_sentido(pats_s):
    """La lista de paradas de un sentido (pats_s: Counter(patron -> viajes-dia) del horario completo): las que tocan al
    menos UMBRAL de sus viajes-dia, en el orden de su patron mas frecuente, y las que no estan en el, detras de la parada
    suya que mas veces va antes (por viajes-dia)."""
    tot = sum(pats_s.values())
    if not tot:
        return []
    c = Counter()
    for p, n in pats_s.items():
        for k in set(p):
            c[k] += n
    quedan = {k for k, v in c.items() if v >= UMBRAL * tot}
    dom = pats_s.most_common(1)[0][0]
    seq = [k for k in dom if k in quedan]
    # una parada repetida en el patron (una vuelta: la 102 por la estacion de La Orotava) se queda las veces que salga
    seq = insertar(seq, [k for k in quedan if k not in seq], pats_s)
    # sin la misma clave seguida
    out = []
    for k in seq:
        if not out or out[-1] != k:
            out.append(k)
    return out


def insertar(seq, falta, todos):
    """seq con las paradas de falta, cada una detras de la parada de seq que mas viajes-dia de todos (Counter(patron ->
    viajes-dia)) tienen antes de ella; si ninguno tiene una antes, al principio."""
    seq, falta = list(seq), list(falta)
    for _ in range(len(falta) + 1):
        if not falta:
            break
        puestos = []
        for x in sorted(falta):
            votos = Counter()
            for p, n in todos.items():
                if x not in p:
                    continue
                i = p.index(x)
                antes = [k for k in p[:i] if k in seq]
                votos[antes[-1] if antes else None] += n
            if not votos:
                continue
            prev = votos.most_common(1)[0][0]
            if prev is None:
                seq.insert(0, x)
            else:
                seq.insert(len(seq) - seq[::-1].index(prev), x)
            puestos.append(x)
        falta = [k for k in falta if k not in puestos]
        if not puestos:
            break
    return seq


def km_de(seq, coords):
    """Los km de una lista de claves, parada a parada (en linea recta, como busTimeBetween)."""
    return sum(G.metros(coords[seq[i]], coords[seq[i + 1]]) for i in range(len(seq) - 1)) / 1000.0


def mediana(pares):
    """La mediana de [(valor, peso)]: el primer valor (de menor a mayor) con la mitad del peso o mas hasta el."""
    pares = sorted(pares)
    tot, acc = sum(n for _, n in pares), 0
    for v, n in pares:
        acc += n
        if 2 * acc >= tot:
            return v
    return None


def minutos_sentido(g, l, alias, desde, hasta, seq, sentido, sW, coords):
    """Lo que tarda un sentido entero (seq: su lista de paradas, en su orden): la mediana, por viajes-dia, de lo que
    tardarian sus viajes del horario completo (los de sus patrones: sW[patron] == sentido) en hacerlo entero, cada uno a
    su velocidad: lo que tarda de su primera parada de la lista a la ultima, por los km de la lista entre ellas y los de
    toda la lista (busTimeBetween reparte los minutos por los km). None si no se sabe."""
    if len(seq) < 2:
        return None
    acc = [0.0]
    for i in range(len(seq) - 1):
        acc.append(acc[-1] + G.metros(coords[seq[i]], coords[seq[i + 1]]) / 1000.0)
    pares = []
    for tid, t, filas in viajes_de(g, l):
        n = sum(1 for d in g['fechas'][t['service_id']] if desde <= d <= hasta)
        if not n or sW.get(claves_de(g, filas, alias)) != sentido:
            continue
        # cada parada del viaje, con su hora, en la siguiente posicion de la lista con esa clave (con una de la lista que
        # ya ha quedado atras, el viaje da la vuelta a la lista, como el que empieza a mitad de una circular: hasta ahi)
        j, prim, ult, prevk, en = 0, None, None, None, set(seq)
        for _, sid, m in filas:
            k = alias.get(sid)
            if k is None or k == prevk:
                continue
            prevk = k
            jj = j
            while jj < len(seq) and seq[jj] != k:
                jj += 1
            if jj < len(seq):
                prim = prim or (jj, m)
                ult = (jj, m)
                j = jj + 1
            elif k in en:
                break
        if not prim or ult[0] <= prim[0] or acc[ult[0]] <= acc[prim[0]]:
            continue
        pares.append(((ult[1] - prim[1]) * acc[-1] / (acc[ult[0]] - acc[prim[0]]), n))
    return mediana(pares)


def tiempos_sentido(g, l, alias, desde, hasta, seq, sentido, sW, coords):
    """Lo que tarda la guagua de la primera parada de un sentido a cada una de las suyas (seq, en su orden): [0, minutos,
    ...], la suma de lo que tarda en cada tramo entre dos paradas seguidas de la lista, la mediana, por viajes-dia, de sus
    viajes del horario completo que paran en sus dos paradas (los de sus patrones: sW[patron] == sentido). Si ninguno
    para en las dos, lo que tardan los que van de una parada de antes a una de despues sin parar en ellas, repartido
    entre sus tramos por los km: un viaje que se salta una vuelta entera (la 330 por Las Llanadas) no cuenta en los
    tramos de esa vuelta, que si hacen otros. Un viaje cuenta hasta que pasa por una parada de la lista que ya ha
    quedado atras (empieza a mitad de una circular y le da la vuelta). Asi la 100, directa por la TF-5, no se lleva por los km lo mismo en la
    autopista que en el Puerto. None si algun tramo no lo hace ningun viaje (busTimeBetween usa entonces los minutos,
    por los km)."""
    m = len(seq)
    if m < 2:
        return None
    km = [G.metros(coords[seq[i]], coords[seq[i + 1]]) / 1000.0 for i in range(m - 1)]
    directos, repartidos = [[] for _ in range(m - 1)], [[] for _ in range(m - 1)]
    for tid, t, filas in viajes_de(g, l):
        n = sum(1 for d in g['fechas'][t['service_id']] if desde <= d <= hasta)
        if not n or sW.get(claves_de(g, filas, alias)) != sentido:
            continue
        puntos, j, prevk, en = [], 0, None, set(seq)
        for _, sid, mm in filas:
            k = alias.get(sid)
            if k is None or k == prevk:
                continue
            prevk = k
            jj = j
            while jj < m and seq[jj] != k:
                jj += 1
            if jj < m:
                puntos.append((jj, mm))
                j = jj + 1
            elif k in en:
                break      # da la vuelta a la lista (empieza a mitad de una circular): hasta ahi
        for (p0, t0), (p1, t1) in zip(puntos, puntos[1:]):
            if p1 == p0 + 1:
                directos[p0].append((t1 - t0, n))
                continue
            largo = sum(km[p0:p1])
            for e in range(p0, p1):
                repartidos[e].append(((t1 - t0) * (km[e] / largo if largo > 0 else 1.0 / (p1 - p0)), n))
    out = [0.0]
    for e in range(m - 1):
        v = mediana(directos[e] or repartidos[e])
        if v is None:
            return None
        out.append(out[-1] + v)
    return out


def forma_de(g, pats_s, dom):
    """La forma (shape_id) que mas viajes-dia del patron dom usan; si ninguno trae forma, la mas usada del sentido."""
    c = Counter()
    for (p, _, f), n in pats_s.items():
        if p == dom and f:
            c[f] += n
    if not c:
        for (p, _, f), n in pats_s.items():
            if f:
                c[f] += n
    return c.most_common(1)[0][0] if c else None


def recorrido(g, l, alias, desde, hasta, hasta2, coords):
    """El recorrido nuevo de una linea de frecuencia, con sus viajes del horario completo (entre desde y hasta):
    {'paradas', 'sentidos': {1|-1: {...}}, 'circular', 'formas', 'vuelto', 'dudosos', 'tot', 'despues'}, o None si no
    tiene viajes en el. 'despues': lo que dice el tramo del GTFS de despues del horario completo (hasta hasta2), que no
    entra en el recorrido (es una plantilla, y puede ser otro recorrido: en el GTFS del 8 de diciembre, la 103 va del
    Puerto a Santa Cruz desde el 22, en un solo sentido): por sentido, las paradas por las que pasa al menos UMBRAL de
    sus viajes-dia y no estan en el recorrido nuevo, para el informe."""
    W = patrones(g, l, alias, desde, hasta)
    if not W:
        return None
    ref = por_patron(W).most_common(1)[0][0]
    circular = len(ref) >= 4 and ref[0] == ref[-1]
    sW, dudW = sentidos_de(W, ref, circular, coords)
    tot = sum(W.values())
    sent = {}
    for s in ((1,) if circular else (1, -1)):
        pw = Counter({p: n for p, n in por_patron(W).items() if sW.get(p) == s})
        nw = sum(pw.values())
        menor = (not circular) and nw < MINORITARIO * tot
        sent[s] = {'W': pw, 'viajes_dia': nw, 'minoritario': bool(menor),
                   'paradas': [] if menor else recorrido_sentido(pw)}
    if circular:
        lista = sent[1]['paradas']
        if lista and lista[0] != lista[-1]:
            lista.append(lista[0])         # la circular acaba donde empieza, como en la app
    else:
        ida, vuelta = sent[1]['paradas'], sent[-1]['paradas']
        lista = scs(ida, vuelta[::-1]) if (ida and vuelta) else (ida or vuelta[::-1])
    # sin la misma clave seguida (la ida acaba donde empieza la vuelta)
    lista = [k for i, k in enumerate(lista) if i == 0 or lista[i - 1] != k]
    # la forma de cada sentido: la que mas usan los viajes de su patron mas frecuente
    formas = {}
    for s, v in sent.items():
        if v['paradas']:
            pats_s = Counter({k: n for k, n in W.items() if sW.get(k[0]) == s})
            formas[s] = forma_de(g, pats_s, v['W'].most_common(1)[0][0])
    # lo que trae el tramo de despues, por sentido (el de la referencia)
    D = patrones(g, l, alias, hasta + dt.timedelta(days=1), hasta2)
    despues = {}
    if D:
        sD, _ = sentidos_de(D, ref, circular, coords)
        for s in sent:
            pd = Counter({p: n for p, n in por_patron(D).items() if sD.get(p) == s})
            nd = sum(pd.values())
            c = Counter()
            for p, n in pd.items():
                for k in set(p):
                    c[k] += n
            despues[s] = {'viajes_dia': nd, 'pasan_y_no_estan': sorted(k for k, v in c.items() if nd and v >= UMBRAL * nd and k not in lista)}
    # el sentido 1, el del recorrido de antes
    vuelto = False
    if not circular and orden_con(lista, l['paradas']) < 0:
        lista = lista[::-1]
        sent = {1: sent[-1], -1: sent[1]}
        formas = {s: f for s, f in ((1, formas.get(-1)), (-1, formas.get(1))) if f}
        despues = {s: d for s, d in ((1, despues.get(-1)), (-1, despues.get(1))) if d}
        vuelto = True
    return {'paradas': lista, 'sentidos': sent, 'circular': circular, 'formas': formas, 'vuelto': vuelto,
            'dudosos': dudW, 'tot': tot, 'despues': despues, 'sW': sW}


def leer_formas(z, ids):
    """{shape_id: [[lat, lon], ...]} de shapes.txt, solo de las que se piden."""
    pts = defaultdict(list)
    for r in G.leer_csv(z, 'shapes.txt', lambda r: r['shape_id'].strip() in ids):
        pts[r['shape_id'].strip()].append((int(r['shape_pt_sequence']), float(r['shape_pt_lat']), float(r['shape_pt_lon'])))
    return {k: [[la, lo] for _, la, lo in sorted(v)] for k, v in pts.items()}


def tramos_aparte(vuelta, ida):
    """Los tramos del trazado de la vuelta que van por otro sitio que la ida: los puntos a mas de VUELTA_M metros de ella,
    seguidos, con el punto de antes y el de despues, para que cada tramo salga y vuelva a la ida. [[punto, ...], ...]."""
    lejos = [a_polilinea_m(p, ida) > VUELTA_M for p in vuelta]
    quedan = [False] * len(vuelta)
    for i, x in enumerate(lejos):
        if x:
            for j in (i - 1, i, i + 1):
                if 0 <= j < len(vuelta):
                    quedan[j] = True
    out, cur = [], []
    for p, q in zip(vuelta, quedan):
        if q:
            cur.append(p)
        elif cur:
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    return [t for t in out if len(t) >= 2]


def trazado(puntos):
    """Douglas-Peucker a DP_M metros, con 5 decimales, y sin dos puntos iguales seguidos."""
    s = douglas_peucker(puntos, DP_M)
    out = []
    for la, lo in s:
        p = [round(la, 5), round(lo, 5)]
        if not out or out[-1] != p:
            out.append(p)
    return out


# ─────────────────────────────────────────────────────── restricciones

def encaje(seq, lista):
    """Los indices de lista en que va cada parada de seq, en orden (el primero que sirve, de izquierda a derecha)."""
    out, j = [], 0
    for k in seq:
        while j < len(lista) and lista[j] != k:
            j += 1
        if j == len(lista):
            return None
        out.append(j)
        j += 1
    return out


def reindexar(r, viejo, nuevo, suyos, nombres=None, coords=None, no_pasa_viejo=None):
    """Los indices nuevos de una restriccion (sentido, desde, hasta: indices del recorrido de antes) en la lista nueva:
    el tramo de su sentido (suyos: los indices del encaje de ese sentido, en su orden) que va de la primera a la ultima de
    sus paradas que estaban en el tramo de antes (por su clave). Si las dos puntas siguen, es el mismo tramo; si una no
    sigue (la guagua ya no para alli), el tramo llega hasta la ultima suya que sigue. ((desde, hasta, claves, nuevas,
    perdidas), None) o (None, el porque): nuevas, las paradas del sentido que entran en el tramo y no estaban en el de
    antes; perdidas, las del tramo de antes que ya no estan en el sentido. Una parada del tramo de antes cuenta tambien
    como la que se llama igual a menos de G.MISMO_NOMBRE metros (la misma marquesina con otro codigo, o la de enfrente).
    Del tramo de antes cuentan solo las paradas por las que pasaba su sentido (no_pasa_viejo: el noPasa de antes,
    [(sentido, desde, hasta)]): en una lista de los dos sentidos, las del otro sentido que caen dentro no son suyas (sin
    esto, una de su sentido que se llama como una del otro entraria, y al volver a pasarlo el tramo creceria)."""
    s = r['sentido']
    a, b = sorted((r['desde'], r['hasta']))
    sirve = lambda i: not any(t[0] == s and min(t[1], t[2]) <= i <= max(t[1], t[2]) for t in (no_pasa_viejo or []))
    dentro = {viejo[i] for i in range(a, b + 1) if sirve(i)}
    nombres, coords = nombres or {}, coords or {}
    p = r.get('puntas')
    if p:
        orden = suyos if s == 1 else suyos[::-1]
        d = [x for x in orden if nuevo[x] == p[0]]
        h = [x for x in orden if nuevo[x] == p[1]]
        if not d or not h or orden.index(d[0]) > orden.index(h[-1]):
            return None, 'sus puntas de la web (%s, %s) no estan en ese orden en el recorrido nuevo de su sentido' % p
        tramo = orden[orden.index(d[0]):orden.index(h[-1]) + 1]
        return (d[0], h[-1], [nuevo[d[0]], nuevo[h[-1]]], [nuevo[x] for x in tramo if nuevo[x] not in dentro],
                sorted(k for k in dentro if k not in {nuevo[x] for x in tramo})), None
    def esta(k):
        if k in dentro:
            return True
        n = G.nombre_normal(nombres.get(k))
        return bool(n) and k in coords and any(G.nombre_normal(nombres.get(y)) == n and y in coords
                                                and G.metros(coords[k], coords[y]) <= G.MISMO_NOMBRE for y in dentro)
    orden = suyos if s == 1 else suyos[::-1]          # en el orden en que pasa la guagua
    en = [x for x in orden if esta(nuevo[x])]
    if not en:
        return None, 'ninguna de sus paradas (%s) esta en el recorrido nuevo de su sentido' % ', '.join(sorted(dentro))
    d, h = en[0], en[-1]
    i0, i1 = orden.index(d), orden.index(h)
    tramo = orden[i0:i1 + 1]
    nuevas = [nuevo[x] for x in tramo if not esta(nuevo[x])]
    perdidas = sorted(k for k in dentro if k not in {nuevo[x] for x in tramo}
                      and not any(G.nombre_normal(nombres.get(nuevo[x])) == G.nombre_normal(nombres.get(k)) and nombres.get(k)
                                  and nuevo[x] in coords and k in coords and G.metros(coords[k], coords[nuevo[x]]) <= G.MISMO_NOMBRE
                                  for x in tramo))
    return (d, h, [nuevo[d], nuevo[h]], nuevas, perdidas), None


# ─────────────────────────────────────────────────────────── principal

def calcular(zipf):
    texto = io.open(os.path.join(RAIZ, 'datos', 'titsa.js'), encoding='utf-8').read()
    g = leer_todo(zipf, texto)
    desde, hasta, hasta2 = tramos(g)
    frecuentes = [l for l in g['frecuentes'] if l['paradas']]
    alias, a_s, nuevas = paradas_nuevas(g, frecuentes, desde, hasta)
    coords = dict(g['coords'])
    nombres = dict(g['nombres'])
    for k, e in nuevas.items():
        coords[k] = (e['la'], e['lo'])
        nombres[k] = e['n']
    res, sin = {}, []
    for l in frecuentes:
        r = recorrido(g, l, alias, desde, hasta, hasta2, coords)
        if r is None or len(r['paradas']) < 2:
            sin.append(l['id'])
            continue
        res[l['id']] = r
    # el robot de los horarios, de juez: con su manera de contar (el sentido de cada viaje, por su cadena mas larga en el
    # recorrido nuevo), las paradas por las que pasa al menos la mitad de los viajes de un sentido y que no estan en el
    # recorrido van a ese sentido, detras de la que mas veces va antes de ellas (en la 380, la vuelta de La Corujera por
    # Pino Alto: 35 % de los viajes de un sentido con una cuenta, mas de la mitad con la del robot). Hasta 3 vueltas.
    g2 = dict(g)
    g2['alias'], g2['coords'], g2['nombres'] = alias, coords, nombres
    juez = []
    for vuelta in range(3):
        g2['frecuentes'] = [dict(l, paradas=res[l['id']]['paradas']) if l['id'] in res else l for l in g['frecuentes']]
        _, _, faltan = G.no_pasa(g2, desde, hasta)
        faltan = {lid: f for lid, f in faltan.items() if lid in res}
        if not faltan:
            break
        for lid, f in faltan.items():
            x = res[lid]
            todos = patrones(g, next(l for l in frecuentes if l['id'] == lid), alias, desde, hasta)
            todos = por_patron(todos)
            for sen, ks in f.items():
                v = x['sentidos'][int(sen)]
                ks = [k for k in ks if not k.startswith('stop_id:')]
                if not ks or v['minoritario']:
                    continue
                v['paradas'] = insertar(v['paradas'], ks, todos)
                juez.append((lid, int(sen), ks))
            if x['circular']:
                x['paradas'] = list(x['sentidos'][1]['paradas'])
            else:
                ida, vu = x['sentidos'][1]['paradas'], x['sentidos'][-1]['paradas']
                lista = scs(ida, vu[::-1]) if (ida and vu) else (ida or vu[::-1])
                x['paradas'] = [k for i, k in enumerate(lista) if i == 0 or lista[i - 1] != k]
    # las paradas nuevas del catalogo, solo las que entran en algun recorrido; las demas (un viaje raro), al informe
    usadas = {k for x in res.values() for k in x['paradas']}
    fuera = {k: e for k, e in nuevas.items() if k not in usadas}
    nuevas = {k: e for k, e in nuevas.items() if k in usadas}
    # lo que tarda cada sentido, con su lista ya hecha (sW va con los sentidos de antes de darle la vuelta, si se le dio)
    for lid, x in res.items():
        l = next(l for l in frecuentes if l['id'] == lid)
        for s, v in x['sentidos'].items():
            v['tiempos'] = v['minutos'] = None
            if v['minoritario'] or not v['paradas']:
                continue
            so = -s if x['vuelto'] else s
            v['tiempos'] = tiempos_sentido(g, l, alias, desde, hasta, v['paradas'], so, x['sW'], coords)
            v['minutos'] = v['tiempos'][-1] if v['tiempos'] else minutos_sentido(g, l, alias, desde, hasta, v['paradas'], so, x['sW'], coords)
    # el campo «l» del catalogo: de cada parada, las lineas de la app (todas) que paran en ella en algun viaje del GTFS, del
    # primer dia del horario completo en adelante (como el de antes, del GTFS de agosto: todos sus patrones). Ademas, en
    # preparar: las de las lineas que no se rehacen siguen en las paradas de su recorrido (el globo de una parada dice las
    # lineas que la dibujan), y las de las lineas sin ningun viaje (la 948) se quedan como estaban
    pasan, con_viajes = defaultdict(set), set()
    for l in g['lineas_app']:
        for tid, t, filas in viajes_de(g, l):
            if not any(d >= desde for d in g['fechas'][t['service_id']]):
                continue
            con_viajes.add(l['numero'])
            for _, sid, _ in filas:
                k = alias.get(sid)
                if k is not None:
                    pasan[k].add(l['numero'])
    formas = leer_formas(g['z'], {f for r in res.values() for f in r['formas'].values() if f})
    return {'g': g, 'texto': texto, 'tramos': (desde, hasta, hasta2), 'res': res, 'sin': sin, 'alias': alias,
            'a_s': a_s, 'nuevas': nuevas, 'coords': coords, 'nombres': nombres, 'pasan': pasan, 'formas': formas,
            'frecuentes': frecuentes, 'con_viajes': con_viajes, 'juez': juez, 'fuera': fuera}


# ───────────────────────────────────────────────── lo que se escribe

def preparar(r):
    """De cada linea rehecha, lo que va a datos/titsa.js: {'paradas', 'terminales', 'via', 'viaVuelta' (o None),
    'restricciones' (las de antes, con sus indices y claves nuevos), 'avisos', 'resumen'}. Y las paradas del catalogo
    que cambian: {clave: entrada nueva} (las nuevas, las de «s» nuevos y las de «l» distinto)."""
    g, res = r['g'], r['res']
    texto = r['texto']
    out = {}
    for l in r['frecuentes']:
        x = res.get(l['id'])
        if not x:
            continue
        lista = x['paradas']
        avisos = []
        # cada sentido, en su orden, dentro de la lista: el 1 de menor a mayor, el -1 de mayor a menor
        suyos = {}
        for s, v in x['sentidos'].items():
            if not v['paradas']:
                continue
            e = encaje(v['paradas'] if s == 1 else v['paradas'][::-1], lista)
            if e is None:
                avisos.append('el sentido %d no va en orden en la lista' % s)
                e = []
            suyos[s] = e
        if any(lista[i] == lista[i + 1] for i in range(len(lista) - 1)):
            avisos.append('una parada seguida dos veces')
        # el trazado
        f1, f2 = x['formas'].get(1), x['formas'].get(-1)
        via = trazado(r['formas'][f1]) if f1 in r['formas'] else (trazado(r['formas'][f2][::-1]) if f2 in r['formas'] else None)
        via_v = None
        if not x['circular'] and f1 in r['formas'] and f2 in r['formas']:
            via_v = tramos_aparte(trazado(r['formas'][f2]), via) or None
        # las restricciones: sus indices, con sus claves, en la lista nueva
        a, b = bloque_linea(texto, l['id'])
        bl = texto[a:b]
        rest = []
        for m in re.finditer(r'\{ sentido:(-?1), no:"(subir|bajar)", desde:(\d+), hasta:(\d+), claves:\["([^"]+)","([^"]+)"\]', bl):
            rr = {'sentido': int(m.group(1)), 'claves': [m.group(5), m.group(6)], 'desde': int(m.group(3)), 'hasta': int(m.group(4)),
                  'no': m.group(2), 'texto': m.group(0)}
            rr['puntas'] = PUNTAS.get((l['id'], rr['sentido'], rr['no'], rr['claves'][0], rr['claves'][1]))
            nuevo, porque = reindexar(rr, l['paradas'], lista, suyos.get(rr['sentido'], []), r['nombres'], r['coords'],
                                      l.get('no_pasa'))
            if nuevo is None:
                avisos.append('restriccion %s %s %s-%s: %s' % (rr['sentido'], rr['no'], rr['claves'][0], rr['claves'][1], porque))
            elif nuevo[3] or nuevo[4]:
                avisos.append('restriccion %s %s %s-%s: ahora %d-%d; entran %s; salen %s' % (
                    rr['sentido'], rr['no'], rr['claves'][0], rr['claves'][1], nuevo[0], nuevo[1],
                    ', '.join(nuevo[3]) or '-', ', '.join(nuevo[4]) or '-'))
            rest.append((rr, nuevo))
        # los minutos: los del sentido 1 y los del -1; si uno no se sabe (o no se pone), los del otro
        m1, m2 = (x['sentidos'].get(1) or {}).get('minutos'), (x['sentidos'].get(-1) or {}).get('minutos')
        if m1 is None and m2 is None:
            minutos = None
            avisos.append('no se sabe lo que tarda: se quedan sus minutos de antes')
        else:
            m1 = m1 if m1 is not None else m2
            m2 = m2 if m2 is not None else m1
            minutos = (max(1, int(round(m1))), None if x['circular'] else max(1, int(round(m2))))
        # lo que tarda hasta cada parada, por indice de la lista (null donde no para ese sentido): el 1, de menor a mayor
        # indice desde su primera; el -1, de mayor a menor
        tiempos = {}
        for s, v in x['sentidos'].items():
            if v.get('tiempos') and s in suyos and len(suyos[s]) == len(v['paradas']):
                t = [None] * len(lista)
                orden = suyos[s] if s == 1 else suyos[s][::-1]
                for i, mm in zip(orden, v['tiempos']):
                    t[i] = round(mm, 1)
                tiempos[s] = t
        out[l['id']] = {'paradas': lista, 'terminales': [lista[0], lista[-1]], 'via': via, 'viaVuelta': via_v,
                        'restricciones': rest, 'avisos': avisos, 'x': x, 'encaje': suyos, 'minutos': minutos, 'tiempos': tiempos,
                        'comentario_via': comentario_via(r, x, f1, f2, via, via_v, lista)}
    # el catalogo
    cat = g['cat']
    cambia = {}
    for k, e in r['nuevas'].items():
        e2 = dict(e)
        e2['l'] = sorted(r['pasan'].get(k, set()), key=lambda n: (len(n), n)) or None
        cambia[k] = e2
    for k, sids in r['a_s'].items():
        e2 = dict(cat[k]); e2['s'] = sorted(set(cat[k]['s']) | set(sids), key=lambda x: (len(x), x))
        cambia[k] = e2
    fijos = {n for n in R.NO_REGENERAR}
    rehechas = {l['numero'] for l in r['frecuentes'] if l['id'] in out}
    en_recorrido = defaultdict(set)
    for l in g['lineas_app']:
        if l['numero'] not in rehechas:
            for k in l['paradas']:
                en_recorrido[k].add(l['numero'])
    for k, e in cat.items():
        viejo = e['l'] or []
        nuevo = set(r['pasan'].get(k, set())) | en_recorrido.get(k, set())
        # las del numero que no se regenera (otra linea con su numero en el GTFS) y las de las lineas sin ningun viaje se
        # quedan como estaban
        quedan = lambda n: G.num_linea(n) in fijos or n not in r['con_viajes']
        nuevo = {n for n in nuevo if not quedan(n)} | {n for n in viejo if quedan(n)}
        nuevo = sorted(nuevo, key=lambda n: (len(n), n))
        if nuevo != viejo:
            e2 = dict(cambia.get(k, e)); e2['l'] = nuevo or None
            cambia[k] = e2
    return out, cambia


def informe(r, prep, cambia):
    g = r['g']
    d, h, h2 = r['tramos']
    nm = lambda k: r['nombres'].get(k, '?')
    L = ['# Los recorridos de las lineas de frecuencia, con el GTFS (nota 128) — no toca nada', '',
         'GTFS: horario completo del %s al %s (el recorrido sale de el); el tramo de despues, que solo se cuenta aqui, hasta el %s.' % (d, h, h2),
         'Lineas de frecuencia con paradas: %d; se rehacen %d; sin viajes en el horario completo (se quedan como estan): %s.'
         % (len(r['frecuentes']), len(prep), ', '.join(r['sin']) or 'ninguna'), '']
    antes = sum(len(l['paradas']) for l in r['frecuentes'] if l['id'] in prep)
    ahora = sum(len(p['paradas']) for p in prep.values())
    L.append('Paradas en sus recorridos: antes %d, ahora %d.' % (antes, ahora))
    L.append('Con trazado de la vuelta aparte (viaVuelta): %d lineas.' % sum(1 for p in prep.values() if p['viaVuelta']))
    L.append('Circulares: %d. Del reves para ir como antes: %d. Sentidos que no se ponen por minoritarios: %s.' % (
        sum(1 for p in prep.values() if p['x']['circular']), sum(1 for p in prep.values() if p['x']['vuelto']),
        ', '.join('%s %d' % (i, s) for i, p in prep.items() for s, v in p['x']['sentidos'].items() if v['minoritario']) or 'ninguno'))
    L.append('Paradas que ha puesto el juez (el robot de los horarios, que cuenta el sentido de otra manera): %s.' % (
        '; '.join('%s %+d: %s' % (i, s, ', '.join('%s %s' % (k, nm(k)) for k in ks)) for i, s, ks in r['juez']) or 'ninguna'))
    L.append('Viajes de sentido dudoso (como el 1): %s.' % (', '.join('%s %d viajes-dia' % (i, p['x']['dudosos']) for i, p in prep.items() if p['x']['dudosos']) or 'ninguno'))
    av = [(i, a) for i, p in prep.items() for a in p['avisos']]
    L.append('AVISOS: %d' % len(av))
    for i, a in av:
        L.append('  %s: %s' % (i, a))
    L.append('')
    L.append('Catalogo: %d paradas nuevas, %d con stop_id nuevos en «s», %d con «l» distinto.' % (
        len(r['nuevas']), len(r['a_s']), sum(1 for k, e in cambia.items() if k in g['cat'] and e['l'] != g['cat'][k]['l'])))
    if r['fuera']:
        L.append('  no entran en ningun recorrido (no se ponen): %s' % '; '.join(
            '%s «%s» (%s, a %d m de %s)' % (k, e['n'], e['_gtfs'], e['_cerca'][0], e['_cerca'][1]) for k, e in sorted(r['fuera'].items())))
    for k, e in r['nuevas'].items():
        L.append('  nueva %s «%s» (%s), %s, lineas %s; la del catalogo mas cercana, %s «%s», a %d m' % (
            k, e['n'], e['_gtfs'], e['m'] or '(sin municipio)', ','.join(cambia[k]['l'] or []), e['_cerca'][1], nm(e['_cerca'][1]), e['_cerca'][0]))
    L.append('')
    L.append('%-9s %5s %5s %9s  %s' % ('linea', 'antes', 'ahora', 'minutos', 'sentido 1 / sentido -1 (paradas, viajes-dia del horario completo, hacia)'))
    for l in r['frecuentes']:
        p = prep.get(l['id'])
        if not p:
            continue
        x = p['x']
        ss = []
        for s in sorted(x['sentidos'], reverse=True):
            v = x['sentidos'][s]
            ss.append('%+d: %s' % (s, 'minoritario' if v['minoritario'] else '%d paradas, %d viajes-dia, hacia %s' % (
                len(v['paradas']), v['viajes_dia'], nm(v['paradas'][-1]) if v['paradas'] else '?')))
        mi = re.search(r'\bminutos:(\d+)', r['texto'][slice(*bloque_linea(r['texto'], l['id']))])
        mm = '-' if not p['minutos'] else ('%d' % p['minutos'][0] if p['minutos'][1] is None else '%d/%d' % p['minutos'])
        L.append('%-9s %5d %5d %9s  %s%s' % (l['id'], len(l['paradas']), len(p['paradas']), (mi.group(1) if mi else '-') + '>' + mm,
                                               ' · '.join(ss), ' · circular' if x['circular'] else ''))
    L.append('')
    L.append('Lo que trae el GTFS despues del horario completo (del %s al %s; no entra en el recorrido): paradas por las que '
             'pasa al menos la mitad de los viajes-dia de un sentido y que no estan en su recorrido nuevo.' % (h + dt.timedelta(days=1), h2))
    n = 0
    for l in r['frecuentes']:
        p = prep.get(l['id'])
        if not p:
            continue
        for s, v in sorted(p['x']['despues'].items(), reverse=True):
            if v['pasan_y_no_estan']:
                n += 1
                L.append('  %-9s %+d (%d viajes-dia): %s' % (l['id'], s, v['viajes_dia'], ', '.join('%s %s' % (k, nm(k)) for k in v['pasan_y_no_estan'])))
    L.append('  (%d sentidos)' % n)
    return '\n'.join(L) + '\n'


def comentario_via(r, x, f1, f2, via, via_v, lista):
    """El comentario del trazado (como el de antes, «Trazado real de la carretera»), con la forma de cada sentido."""
    if not via:
        return None
    crudo = r['formas'].get(f1) or r['formas'].get(f2) or []
    co = r['coords']
    medias = []
    for s, v in sorted(x['sentidos'].items(), reverse=True):
        if not v['paradas']:
            continue
        lineas = [via] + (list(via_v or []) if s == -1 else [])
        ds = [min(a_polilinea_m(co[k], t) for t in lineas) for k in v['paradas'] if k in co]
        if ds:
            medias.append('%d m' % round(sum(ds) / len(ds)))
    formas = 'la forma %s del GTFS de TITSA' % (f1 if f1 in r['formas'] else f2)
    if via_v:
        formas = 'la forma %s del GTFS de TITSA y, donde la vuelta va por otro sitio, la %s (viaVuelta: %d tramo%s, %d puntos)' % (
            f1, f2, len(via_v), '' if len(via_v) == 1 else 's', sum(len(t) for t in via_v))
    t = ('Trazado real de la carretera (nota 128): %s, con Douglas-Peucker a %d m: %d puntos de %d, %.1f km; las paradas, a '
         '%s de media.' % (formas, DP_M, len(via), len(crudo), largo_km(via), ' y '.join(medias)))
    return envolver(t)


def envolver(t):
    """Un comentario de bloque de la linea, en renglones de 112 caracteres como mucho."""
    renglones, cur = [], ''
    for w in t.split(' '):
        if len(cur) + 1 + len(w) > 112 and cur:
            renglones.append(cur)
            cur = w
        else:
            cur = (cur + ' ' + w) if cur else w
    renglones.append(cur)
    return '    /* ' + '\n       '.join(renglones) + ' */\n'


def js_lista(xs):
    return '[%s]' % ','.join('"%s"' % x for x in xs)


def js_tiempos(t):
    """[0, 1.5, null, 3, ...]: minutos con un decimal (sin «.0»), null donde no para."""
    return '[%s]' % ','.join('null' if x is None else ('%d' % x if x == int(x) else '%.1f' % x) for x in t)


def js_puntos(pts):
    return '[%s]' % ','.join('[%s,%s]' % (repr(p[0]), repr(p[1])) for p in pts)


def comentario(l, p, r):
    """El comentario de la nota 128 de una linea, corto (el metodo lo cuenta la cabecera de datos/titsa.js): de donde
    sale, y cada sentido, hacia donde va, con cuantas paradas y de cuantos viajes-dia es su patron mas frecuente."""
    x, nm = p['x'], lambda k: r['nombres'].get(k, k)
    d, h, _ = r['tramos']
    partes = []
    for s in ((1,) if x['circular'] else (1, -1)):
        v = x['sentidos'][s]
        if v['minoritario']:
            partes.append('el %d no se pone (%d de %d viajes-dia)' % (s, v['viajes_dia'], x['tot']))
            continue
        n = v['W'].most_common(1)[0][1]
        partes.append('%s, hacia %s, %d paradas (%d de %d viajes-dia)' % (
            'circular' if x['circular'] else 'el %d' % s, nm(v['paradas'][-1]), len(v['paradas']), n, v['viajes_dia']))
    t = ('Nota 128: recorrido, terminales, minutos, tiempos y trazado del GTFS de TITSA (horario completo del %s al %s; '
         'tools/gtfs_recorridos.py), no los del comentario de arriba: %s.' % (d.strftime('%d-%m-%Y'), h.strftime('%d-%m-%Y'),
                                                                            '; '.join(partes)))
    return envolver(t)


def escribir(r, prep, cambia, ruta):
    """datos/titsa.js con los recorridos nuevos (paradas, terminales, via y viaVuelta, el indice de sus restricciones y
    el comentario de la nota 128) y el catalogo nuevo (las paradas nuevas, sus «s» y sus «l»). El noPasa se rehace
    despues con tools/gtfs_horarios.py --rehacer-no-pasa."""
    s = io.open(ruta, encoding='utf-8').read()
    for l in r['frecuentes']:
        p = prep.get(l['id'])
        if not p:
            continue
        a, b = bloque_linea(s, l['id'])
        bl = s[a:b]
        nuevo = bl
        # el recorrido y sus terminales, con el comentario delante (el de la nota 128 de otra vez se cambia)
        m = re.search(r'\n(?:    /\* Nota 128: (?:[^*]|\*(?!/))*\*/\n)?    paradas:\[[^\]]*\],\n'
                      r'(?:    tiempos:\[[^\n]*\],\n)?(?:    tiemposVuelta:\[[^\n]*\],\n)?', nuevo)
        if not m:
            G.abortar('la linea %s no tiene su «paradas» en una linea' % l['id'])
        tt = ''.join('    %s:%s,\n' % (nombre, js_tiempos(p['tiempos'][s])) for s, nombre in ((1, 'tiempos'), (-1, 'tiemposVuelta'))
                     if s in p['tiempos'])
        nuevo = nuevo[:m.start()] + '\n' + comentario(l, p, r) + '    paradas:%s,\n' % js_lista(p['paradas']) + tt + nuevo[m.end():]
        # los minutos de cada sentido
        if p['minutos']:
            mins = 'minutos:%d,' % p['minutos'][0] + ('' if p['minutos'][1] is None else ' minutosVuelta:%d,' % p['minutos'][1])
            nuevo, k = re.subn(r'\bminutos:\d+,(?: minutosVuelta:\d+,)?', mins, nuevo, count=1)
            if k != 1:
                G.abortar('la linea %s no tiene «minutos»' % l['id'])
        nuevo, k = re.subn(r'\n    terminales:\[[^\]]*\]', '\n    terminales:%s' % js_lista(p['terminales']), nuevo, count=1)
        if k != 1:
            G.abortar('la linea %s no tiene «terminales»' % l['id'])
        # las restricciones: sus indices y sus claves nuevos; las que se quedan sin ninguna parada, fuera
        for rr, nv in p['restricciones']:
            i = nuevo.index(rr['texto'])
            if nv is None:
                j0 = nuevo.rfind('\n', 0, i) + 1
                j1 = nuevo.index('" },\n', i) + len('" },\n')
                nuevo = nuevo[:j0] + nuevo[j1:]
                continue
            d, h, cl = nv[0], nv[1], nv[2]
            nuevo = nuevo[:i] + '{ sentido:%d, no:"%s", desde:%d, hasta:%d, claves:["%s","%s"]' % (
                rr['sentido'], rr['no'], d, h, cl[0], cl[1]) + nuevo[i + len(rr['texto']):]
        nuevo = re.sub(r'\n    /\* Nota 124:[^*]*(?:\*(?!/)[^*]*)*\*/\n    restricciones:\[\n    \],', '', nuevo)
        # el trazado: su comentario (el de antes, si va justo encima, se cambia), via, y viaVuelta si la vuelta va por
        # otro sitio (el viaVuelta de otra vez se cambia)
        m = re.search(r'(?:\n    /\* Trazado real de la carretera(?:[^*]|\*(?!/))*\*/)?\n    via:\[\[[^\n]*\]\]'
                      r'(?:,\n    viaVuelta:\[[^\n]*\])?', nuevo)
        if not m or not p['via']:
            G.abortar('la linea %s no tiene «via» en una linea, o no hay trazado nuevo' % l['id'])
        via = '\n' + p['comentario_via'].rstrip('\n') + '\n    via:%s' % js_puntos(p['via'])
        if p['viaVuelta']:
            via += ',\n    viaVuelta:[%s]' % ','.join(js_puntos(t) for t in p['viaVuelta'])
        nuevo = nuevo[:m.start()] + via + nuevo[m.end():]
        s = s[:a] + nuevo + s[b:]
    # el catalogo
    i = s.index('const TITSA_PARADAS = {')
    j = s.index('\n};', i)
    cuerpo = s[i:j]
    for k, e in cambia.items():
        if k in r['g']['cat']:
            viejo = r['g']['cat'][k]['_renglon']
            if cuerpo.count(viejo) != 1:
                G.abortar('el renglon de la parada %s no esta una vez' % k)
            cuerpo = cuerpo.replace(viejo, renglon_catalogo(k, e))
    claves = sorted(r['nuevas'], key=lambda x: (len(x), x))
    for k in claves:
        renglones = cuerpo.split('\n')
        pos = None
        for n, rg in enumerate(renglones):
            m = re.match(r'  "([^"]+)": \{', rg)
            if m and (len(m.group(1)), m.group(1)) > (len(k), k):
                pos = n
                break
        if pos is None:
            pos = len(renglones)
        renglones.insert(pos, renglon_catalogo(k, cambia[k]))
        cuerpo = '\n'.join(renglones)
    s = s[:i] + cuerpo + s[j:]
    io.open(ruta, 'w', encoding='utf-8', newline='\n').write(s)


def main(av):
    if '--probar' in av:
        return probar()
    zips = [a for a in av if not a.startswith('--')]
    if len(zips) != 1:
        print(__doc__.split('\n\n')[1])
        return 2
    r = calcular(zips[0])
    prep, cambia = preparar(r)
    print(informe(r, prep, cambia))
    av_ = [a for p in prep.values() for a in p['avisos'] if 'no va en orden' in a or 'seguida' in a]
    if av_:
        G.abortar('el recorrido de alguna linea no se puede escribir: %s' % '; '.join(av_))
    if '--escribir' in av:
        escribir(r, prep, cambia, os.path.join(RAIZ, 'datos', 'titsa.js'))
        print('escrito datos/titsa.js: ahora el noPasa, con python3 tools/gtfs_horarios.py %s --rehacer-no-pasa' % zips[0])
    return 0


# ─────────────────────────────────────────────────────────────── pruebas

def gtfs_de_prueba(viajes, paradas, formas, inicio=dt.date(2099, 1, 5), dias=14, despues=14):
    """Un GTFS pequeño para las pruebas: viajes = [(numero, trip_id, cartel, forma, tramo, [stop_id, ...], paso)]: el
    tramo «W», todos los dias del horario completo (dias, desde inicio); el «D», los despues dias siguientes, con muchos
    menos viajes (la plantilla). Cada viaje sale a las 08:00 mas su orden en la lista, y tarda paso minutos de parada a
    parada. paradas = {stop_id: (nombre, lat, lon)}; formas = {shape_id: [(lat, lon), ...]}."""
    def tabla(cab, filas):
        o = io.StringIO()
        w = csv.writer(o, lineterminator='\n')
        w.writerow(cab)
        w.writerows(filas)
        return o.getvalue()
    b = io.BytesIO()
    with zipfile.ZipFile(b, 'w') as z:
        z.writestr('agency.txt', tabla(['agency_id', 'agency_name', 'agency_url', 'agency_timezone'],
                                       [['TITSA', 'TITSA', 'https://titsa.com', 'Atlantic/Canary']]))
        z.writestr('routes.txt', tabla(['route_id', 'agency_id', 'route_short_name', 'route_long_name', 'route_type'],
                                       [['R' + n, 'TITSA', n, 'prueba', '3'] for n in sorted({v[0] for v in viajes})]))
        z.writestr('trips.txt', tabla(['route_id', 'service_id', 'trip_id', 'trip_headsign', 'shape_id'],
                                      [['R' + v[0], 'S' + v[4], v[1], v[2], v[3]] for v in viajes]))
        st = []
        for k, v in enumerate(viajes):
            for n, sid in enumerate(v[5]):
                m = 480 + k + n * v[6]
                hh = '%02d:%02d:00' % (m // 60, m % 60)
                st.append([v[1], hh, hh, sid, n + 1])
        z.writestr('stop_times.txt', tabla(['trip_id', 'arrival_time', 'departure_time', 'stop_id', 'stop_sequence'], st))
        z.writestr('stops.txt', tabla(['stop_id', 'stop_name', 'stop_lat', 'stop_lon'],
                                      [[k, n, '%.6f' % la, '%.6f' % lo] for k, (n, la, lo) in sorted(paradas.items())]))
        z.writestr('shapes.txt', tabla(['shape_id', 'shape_pt_lat', 'shape_pt_lon', 'shape_pt_sequence'],
                                       [[f, '%.6f' % la, '%.6f' % lo, n + 1] for f, pts in sorted(formas.items())
                                        for n, (la, lo) in enumerate(pts)]))
        z.writestr('calendar_dates.txt', tabla(['service_id', 'date', 'exception_type'],
                                               [['SW', (inicio + dt.timedelta(days=k)).strftime('%Y%m%d'), '1'] for k in range(dias)] +
                                               [['SD', (inicio + dt.timedelta(days=k)).strftime('%Y%m%d'), '1'] for k in range(dias, dias + despues)]))
    return b.getvalue()


def probar():
    """Las pruebas: las funciones sueltas y, de punta a punta, tres lineas de prueba (dos sentidos, uno minoritario y una
    circular) sobre una copia de datos/titsa.js, con un GTFS de mentira; el noPasa, con el robot de los horarios; y otra
    vez con lo mismo, que deja el fichero igual. No toca datos/titsa.js."""
    import tempfile
    global RAIZ
    fallos = []

    def ok(c, txt):
        print(('  OK  ' if c else '  MAL ') + txt)
        if not c:
            fallos.append(txt)

    # ── las funciones sueltas
    ok(lis([3, 1, 2, 5, 4]) == 3, 'lis: la cadena creciente mas larga de 3 1 2 5 4 es de 3')
    ok(orden_con(['A', 'C', 'D'], list('ABCDE')) == 1 and orden_con(['D', 'C', 'A'], list('ABCDE')) == -1
       and orden_con(['A', 'X'], list('ABCDE')) == 0, 'orden_con: en orden, al reves, y con una sola comun no se sabe')
    sc = scs(list('ABCD'), list('ACBD'))
    ok(len(sc) == 5 and es_subsecuencia(list('ABCD'), sc) and es_subsecuencia(list('ACBD'), sc),
       'scs: A B C D y A C B D en %s (5), las dos en su orden' % ''.join(sc))
    ok(scs(list('ABCD'), list('ABXCED')) == list('ABXCED') and not es_subsecuencia(list('BA'), list('ABC')),
       'scs: la ida A B C D y la vuelta al reves A B X C E D dan A B X C E D')
    linea = [(28.4, -16.5 + k * 0.001) for k in range(11)]
    ok(douglas_peucker(linea, DP_M) == [linea[0], linea[-1]], 'douglas_peucker: 11 puntos en linea recta, los dos de las puntas')
    codo = list(linea)
    codo[5] = (28.4 + 20 / 110540, codo[5][1])
    ok(codo[5] in douglas_peucker(codo, 12) and codo[5] not in douglas_peucker(codo, 30),
       'douglas_peucker: un punto a 20 m de la recta se queda con 12 m y se va con 30')
    ok(tramos_aparte(linea, linea) == [], 'tramos_aparte: la vuelta por el mismo sitio, ninguno')
    desvio = [(la + (100 / 110540 if 4 <= k <= 6 else 0), lo) for k, (la, lo) in enumerate(linea)]
    ta = tramos_aparte(desvio, linea)
    ok(len(ta) == 1 and ta[0] == desvio[3:8], 'tramos_aparte: un desvio de 100 m, un tramo, con el punto de antes y el de despues')
    ok(encaje(['b', 'd'], list('abcd')) == [1, 3] and encaje(['d', 'b'], list('abcd')) is None, 'encaje: en orden si; al reves, no')
    ok(insertar(['A', 'C'], ['B'], Counter({('A', 'B', 'C'): 5, ('C', 'B'): 1})) == ['A', 'B', 'C']
       and insertar(['A', 'C'], ['Z'], Counter({('Z', 'A', 'C'): 3})) == ['Z', 'A', 'C'],
       'insertar: detras de la que mas veces va antes; si ninguna va antes, al principio')
    ok(recorrido_sentido(Counter({('A', 'B', 'C', 'D'): 10, ('A', 'B', 'X', 'C', 'D'): 3, ('A', 'C', 'D'): 2})) == list('ABCD'),
       'recorrido_sentido: la B (13 de 15) se queda; la X (3 de 15), no')
    ok(mediana([(5, 1), (1, 1), (3, 1)]) == 3 and mediana([(10, 1), (20, 3)]) == 20 and mediana([]) is None,
       'mediana: con pesos (10 una vez y 20 tres, 20)')
    # reindexar: en una lista de los dos sentidos, del tramo de antes cuentan solo las de su sentido (si no, una suya
    # que se llama como una del otro sentido entraria: la 102 en Los Perales, al volver a pasarlo)
    nom = {'L': 'Las Arenas', 'S1': 'San Nicolas', 'P1': 'Los Perales', 'S2': 'San Nicolas', 'P2': 'Los Perales'}
    co = {'L': (28.3960, -16.5420), 'S1': (28.3961, -16.5392), 'P1': (28.3981, -16.5289), 'S2': (28.3972, -16.5388),
          'P2': (28.3981, -16.5290)}
    lista = ['L', 'S1', 'P1', 'S2', 'P2']
    rr = {'sentido': -1, 'desde': 3, 'hasta': 0, 'claves': ['S2', 'L'], 'no': 'subir'}
    con = reindexar(rr, lista, lista, [0, 3, 4], nom, co, [(-1, 2, 1)])[0]
    sin = reindexar(rr, lista, lista, [0, 3, 4], nom, co, None)[0]
    ok(con is not None and con[:3] == (3, 0, ['S2', 'L']) and sin is not None and sin[:2] == (4, 0),
       'reindexar: con el noPasa de antes, el mismo tramo (3-0); sin el, crece a Los Perales del otro sentido (4-0)')

    # ── de punta a punta: tres lineas de prueba en una copia de datos/titsa.js
    base = io.open(os.path.join(RAIZ, 'datos', 'titsa.js'), encoding='utf-8').read()
    cat, _ = leer_catalogo(base)
    A, B, F, C, D, E = '5090', '4042', '2549', '2625', '9181', '1279'
    Gs, Hs = ['7142', '7151', '7451', '7463'], ['4358', '4432', '4643']
    if not all(k in cat for k in [A, B, F, C, D, E] + Gs + Hs) or any(k in cat for k in ('99001', '99002', '99003')):
        ok(False, 'las paradas de la prueba estan en el catalogo (y las 99001-99003, no)')
        print('RESULTADO: %d fallo(s)' % len(fallos))
        return 1
    xy = lambda k: (cat[k]['la'], cat[k]['lo'])
    kx = 111320 * math.cos(math.radians(cat[C]['la']))
    gt = {k: (cat[k]['n'].upper(), cat[k]['la'], cat[k]['lo']) for k in [A, B, F, C, D, E] + Gs + Hs}
    gt['99001'] = (cat[B]['n'].upper(), cat[B]['la'] + 50 / 110540, cat[B]['lo'])          # la de enfrente de la B, a 50 m
    gt['99002'] = ('PRUEBA NUEVA', cat[C]['la'], cat[C]['lo'] + 600 / kx)                  # una nueva, a 600 m de la C
    gt['99003'] = ('PRUEBA RARA', 28.6, -16.0)                                             # en el mar: un viaje raro
    def tramo(*ks):
        pts = [(gt[k][1], gt[k][2]) for k in ks]
        out = []
        for i in range(len(pts) - 1):
            for t in range(20):
                out.append((pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t / 20, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t / 20))
        return out + [pts[-1]]
    formas = {'SH1': tramo(A, B, C, D), 'SH2': tramo(D, E, C, '99002', '99001', A), 'SH3': tramo(*Gs), 'SH4': tramo(*(Hs + Hs[:1]))}
    vs = ([('999', 'P1_%d' % k, 'PRUEBA HACIA D', 'SH1', 'W', [A, B, C, D], 3) for k in range(6)] +
          [('999', 'P1b', 'PRUEBA HACIA D', 'SH1', 'W', [A, B, '99003', C, D], 3)] +
          [('999', 'Q1_%d' % k, 'PRUEBA HACIA A', 'SH2', 'W', [D, E, C, '99001', A], 2) for k in range(2)] +
          [('999', 'Q2_%d' % k, 'PRUEBA HACIA A', 'SH2', 'W', [D, E, C, '99002', '99001', A], 2) for k in range(5)] +
          [('999', 'Q3', 'PRUEBA HACIA A', '', 'W', [E, '99002'], 2)] +
          [('998', 'G_%d' % k, 'PRUEBA HACIA G4', 'SH3', 'W', Gs, 2) for k in range(10)] +
          # y otros que se saltan una de las dos de en medio: en cada tramo cuentan los que paran en sus dos paradas
          [('998', 'Gb_%d' % k, 'PRUEBA HACIA G4', 'SH3', 'W', [Gs[0], Gs[1], Gs[3]], 2) for k in range(8)] +
          [('998', 'Gc_%d' % k, 'PRUEBA HACIA G4', 'SH3', 'W', [Gs[0], Gs[2], Gs[3]], 2) for k in range(8)] +
          [('998', 'Gr', 'PRUEBA HACIA G1', '', 'W', Gs[::-1], 2)] +
          [('997', 'H_%d' % k, 'PRUEBA CIRCULAR', 'SH4', 'W', Hs + Hs[:1], 4) for k in range(5)] +
          [('999', 'D_%d' % k, 'PRUEBA HACIA D', 'SH1', 'D', [A, B, F, C, D], 3) for k in range(2)])
    datos = gtfs_de_prueba(vs, gt, formas)
    bloques = ('''
  {
    id:"bus-999", numero:"999", nombre:"Prueba de dos sentidos",
    color:"#000000", tipo:"norte", frecuencia:"30 min", precio:"1,45 €", minutos:60,
    servicio:{ desde:"06:00", hasta:"22:00" },
    paradas:["%(A)s","%(B)s","%(F)s","%(C)s","%(D)s"],
    terminales:["%(A)s","%(D)s"],
    /* Nota 124: prueba. */
    restricciones:[
      { sentido:1, no:"bajar", desde:1, hasta:3, claves:["%(B)s","%(C)s"], fuente:"prueba 1" },
      { sentido:-1, no:"subir", desde:4, hasta:1, claves:["%(D)s","%(B)s"], fuente:"prueba 2" },
      { sentido:1, no:"subir", desde:2, hasta:2, claves:["%(F)s","%(F)s"], fuente:"prueba 3" },
    ],
    /* Trazado real de la carretera. Prueba. */
    via:[[28.41,-16.55],[28.47,-16.25]],
  },
  {
    id:"bus-998", numero:"998", nombre:"Prueba de un sentido",
    color:"#000000", tipo:"sur", frecuencia:"20 min", precio:"1,45 €", minutos:30,
    servicio:{ desde:"06:00", hasta:"22:00" },
    paradas:["%(G1)s","%(G2)s","%(G3)s","%(G4)s"],
    terminales:["%(G1)s","%(G4)s"],
    /* Nota 124: prueba. */
    restricciones:[
      { sentido:-1, no:"subir", desde:2, hasta:2, claves:["%(G3)s","%(G3)s"], fuente:"prueba 4" },
    ],
    via:[[28.07,-16.72],[28.13,-16.74]],
  },
  {
    id:"bus-997", numero:"997", nombre:"Prueba circular",
    color:"#000000", tipo:"norte", frecuencia:"60 min", precio:"1,45 €", minutos:40,
    servicio:{ desde:"06:00", hasta:"22:00" },
    paradas:["%(H1)s","%(H2)s","%(H3)s","%(H1)s"],
    terminales:["%(H1)s","%(H1)s"],
    via:[[28.36,-16.71],[28.37,-16.72]],
  },''' % dict(A=A, B=B, F=F, C=C, D=D, G1=Gs[0], G2=Gs[1], G3=Gs[2], G4=Gs[3], H1=Hs[0], H2=Hs[1], H3=Hs[2]))
    i = base.index('const TITSA_LINES = [') + len('const TITSA_LINES = [')
    texto = base[:i] + bloques + base[i:]
    raiz, raiz_g = RAIZ, G.RAIZ
    with tempfile.TemporaryDirectory() as d:
        os.makedirs(os.path.join(d, 'datos'))
        ruta = os.path.join(d, 'datos', 'titsa.js')
        io.open(ruta, 'w', encoding='utf-8', newline='\n').write(texto)
        # las paradas quitadas (tools/datos/paradas-quitadas.json, 19-12-2026): las de verdad, como las lee el robot
        os.makedirs(os.path.join(d, 'tools', 'datos'))
        io.open(os.path.join(d, G.QUITADAS), 'w', encoding='utf-8').write(io.open(os.path.join(raiz_g, G.QUITADAS), encoding='utf-8').read())
        zp = os.path.join(d, 'g.zip')
        open(zp, 'wb').write(datos)
        RAIZ = G.RAIZ = d
        try:
            r = calcular(zp)
            prep, cambia = preparar(r)
            x9, x8, x7 = r['res'].get('bus-999'), r['res'].get('bus-998'), r['res'].get('bus-997')
            ok(r['tramos'][1] == dt.date(2099, 1, 18) and r['tramos'][2] == dt.date(2099, 2, 1),
               'el horario completo, del 5 al 18 de enero de 2099; el tramo de despues, hasta el 1 de febrero')
            ok(x9 is not None and x9['paradas'] == [A, B, '99002', C, E, D] and not x9['vuelto'] and not x9['circular'],
               'la 999: la ida A B C D y la vuelta D E C N B A (la B por su pareja, a 50 m) en una lista: %s' % (x9 and x9['paradas']))
            ok(x9 is not None and x9['sentidos'][1]['paradas'] == [A, B, C, D] and x9['sentidos'][-1]['paradas'] == [D, E, C, '99002', B, A],
               'la 999: cada sentido, sus paradas (la rara, en 1 de 7 viajes, fuera; la nueva, en 6 de 8, dentro)')
            ok(x9 is not None and x9['dudosos'] == 0 and x9['sentidos'][-1]['viajes_dia'] == 8 * 14,
               'la 999: el viaje de la vuelta sin paradas comunes con la ida va por su cartel (8 viajes de vuelta, ninguno dudoso)')
            ok(x8 is not None and x8['paradas'] == Gs and x8['sentidos'][-1]['minoritario'] and not x8['sentidos'][1]['minoritario'],
               'la 998: el sentido -1 (14 de 378 viajes-dia) no se pone')
            ok(x7 is not None and x7['circular'] and x7['paradas'] == Hs + Hs[:1] and list(x7['sentidos']) == [1],
               'la 997: circular, un sentido, acaba donde empieza')
            ok(r['juez'] == [], 'el juez no pone ninguna (el robot cuenta lo mismo)')
            p9, p8, p7 = prep['bus-999'], prep['bus-998'], prep['bus-997']
            ok(p9['minutos'] == (9, 10) and p8['minutos'] == (6, 6) and p7['minutos'] == (12, None),
               'los minutos: la 999, 9 y 10 (3 y 2 minutos por parada; el viaje raro y los cortos, por sus km); la 998, 6 los dos; la circular, 12: %s %s %s'
               % (p9['minutos'], p8['minutos'], p7['minutos']))
            ok(p9['tiempos'] == {1: [0, 3, None, 6, None, 9], -1: [10, 8, 6, 4, 2, 0]} and p8['tiempos'] == {1: [0, 2, 4, 6]}
               and p7['tiempos'] == {1: [0, 4, 8, 12]},
               'los tiempos hasta cada parada, por indice de la lista: la 999, [0,3,-,6,-,9] y, de vuelta, [10,8,6,4,2,0]; la 998, solo '
               'el 1, [0,2,4,6] (los que se saltan una parada no cuentan en sus tramos); la circular, [0,4,8,12]: %s %s %s'
               % (p9['tiempos'], p8['tiempos'], p7['tiempos']))
            r1 = next(nv for rr, nv in p9['restricciones'] if 'prueba 1' in bl_de(r['texto'], 'bus-999', rr))
            r2 = next(nv for rr, nv in p9['restricciones'] if 'prueba 2' in bl_de(r['texto'], 'bus-999', rr))
            r3 = next(nv for rr, nv in p9['restricciones'] if 'prueba 3' in bl_de(r['texto'], 'bus-999', rr))
            ok(r1 is not None and r1[:3] == (1, 3, [B, C]) and r1[4] == [F], 'la restriccion 1 (sentido 1, B-C): 1-3, y la F sale')
            ok(r2 is not None and r2[:3] == (5, 1, [D, B]) and r2[3] == [E, '99002'] and r2[4] == [F],
               'la restriccion 2 (sentido -1, D-B): 5-1, entran E y la nueva, sale la F')
            ok(r3 is None, 'la restriccion 3 (solo la F, por la que ya no pasa): se quita')
            ok(p8['restricciones'][0][1] is None, 'la de la 998, en su sentido minoritario: se quita')
            ok(p9['viaVuelta'] and all(len(t) >= 2 for t in p9['viaVuelta']) and p8['viaVuelta'] is None and p7['viaVuelta'] is None,
               'viaVuelta: la 999, %d tramo%s; la 998 y la circular, ninguno' % (len(p9['viaVuelta'] or []), '' if len(p9['viaVuelta'] or []) == 1 else 's'))
            co = r['coords']
            def cerca(k, lineas):
                return min(a_polilinea_m(co[k], t) for t in lineas)
            lejos = [(s, k) for s, v in x9['sentidos'].items() for k in v['paradas']
                     if cerca(k, [p9['via']] + (list(p9['viaVuelta']) if s == -1 else [])) > 60]
            ok(not lejos, 'cada parada de cada sentido, a menos de 60 m de su trazado (el -1, con viaVuelta): %s' % lejos)
            n = cambia.get('99002')
            dm = min((G.metros((gt['99002'][1], gt['99002'][2]), xy(k)), k) for k in cat)
            ok(n is not None and n['n'] == R.titulo('PRUEBA NUEVA') and n['l'] == ['999'] and (n['la'], n['lo']) == (round(gt['99002'][1], 5), round(gt['99002'][2], 5))
               and n['m'] == (cat[dm[1]]['m'] if dm[0] <= MUNI_KM * 1000 else ''),
               'la parada nueva: su nombre, su coordenada, el municipio de la mas cercana y la 999 en «l»')
            ok('99001' in cambia.get(B, {}).get('s', []), 'la de enfrente de la B, en su «s»')
            ok('99003' not in cambia and '99003' in r['fuera'], 'la del viaje raro no entra en ningun recorrido: no va al catalogo')
            mas = lambda k, n: sorted(set(cat[k]['l'] or []) | {n}, key=lambda x: (len(x), x))
            ok(all(cambia.get(k, {}).get('l') == mas(k, '999') for k in (A, B, C, D, E)),
               '«l»: la 999 en sus paradas, y las demas lineas (sin viajes en este GTFS) como estaban')
            ok(cambia.get(F, {}).get('l') == mas(F, '999'), '«l»: tambien en la F, por la que pasa despues del horario completo')
            inf = informe(r, prep, cambia)
            ok('nueva 99002' in inf and '99003' in inf and re.search(r'bus-999 +\+1 \(28 viajes-dia\): %s' % F, inf) is not None,
               'el informe: la nueva, la que no entra, y lo de despues del horario completo (la 999 por la F)')
            # escribir, el noPasa (como --rehacer-no-pasa) y otra vez lo mismo
            escribir(r, prep, cambia, ruta)
            t1 = io.open(ruta, encoding='utf-8').read()
            b9 = t1[slice(*bloque_linea(t1, 'bus-999'))]
            b8 = t1[slice(*bloque_linea(t1, 'bus-998'))]
            b7 = t1[slice(*bloque_linea(t1, 'bus-997'))]
            ok('paradas:["%s","%s","99002","%s","%s","%s"],' % (A, B, C, E, D) in b9 and 'terminales:["%s","%s"]' % (A, D) in b9
               and b9.count('Nota 128:') == 1 and 'minutos:9, minutosVuelta:10,' in b9,
               'escrito: la 999 con su lista, sus terminales, su comentario y sus minutos')
            ok('desde:1, hasta:3, claves:["%s","%s"], fuente:"prueba 1"' % (B, C) in b9 and 'desde:5, hasta:1, claves:["%s","%s"], fuente:"prueba 2"' % (D, B) in b9
               and 'prueba 3' not in b9, 'escrito: sus restricciones, con sus indices nuevos, y sin la que se quita')
            ok(b9.count('Trazado real de la carretera') == 1 and 'Prueba.' not in b9 and b9.count('\n    viaVuelta:') == 1,
               'escrito: un comentario del trazado (el nuevo) y un viaVuelta')
            ok('restricciones' not in b8 and 'Nota 124' not in b8 and 'minutos:6, minutosVuelta:6,' in b8,
               'escrito: la 998 sin su bloque de restricciones vacio (ni su comentario)')
            ok('minutos:12,' in b7 and 'minutosVuelta' not in b7, 'escrito: la circular, sin minutosVuelta')
            ok('    tiempos:[0,3,null,6,null,9],\n    tiemposVuelta:[10,8,6,4,2,0],\n    terminales:' in b9
               and '    tiempos:[0,4,8,12],\n    terminales:' in b7 and '    tiempos:[0,2,4,6],\n    terminales:' in b8,
               'escrito: sus tiempos, detras de «paradas» (la 998 y la circular, sin tiemposVuelta)')
            ren = [l for l in t1.split('\n') if l.startswith('  "99002": {')]
            claves = re.findall(r'^  "([^"]+)": \{', t1[t1.index('const TITSA_PARADAS'):t1.index('\n};', t1.index('const TITSA_PARADAS'))], re.M)
            ok(len(ren) == 1 and claves == sorted(claves, key=lambda x: (len(x), x)) and '"99001"' in [l for l in t1.split('\n') if l.startswith('  "%s": {' % B)][0],
               'escrito: la nueva en el catalogo, en su sitio (las claves siguen en orden), y la pareja en la «s» de la B')
            rh = G.calcular(datos)
            np_ = rh['salida']['no_pasa']
            ok(np_.get('bus-999') == {'1': [[2, 2], [4, 4]]} and np_.get('bus-998') == {'-1': [[0, 3]]} and 'bus-997' not in np_,
               'el robot de los horarios con la lista nueva: la 999 hacia D no pasa por la nueva ni por la E; la 998, de vuelta, por ninguna: %s'
               % {k: np_.get(k) for k in ('bus-999', 'bus-998', 'bus-997')})
            ok(rh['faltan'] == {} and rh['salida']['red'].get('bus-999') == G.huella([A, B, '99002', C, E, D]),
               'y no le falta ninguna, y su «red» es la huella de la lista nueva')
            t2 = G.escribir_no_pasa(t1, np_, rh['g']['frecuentes'])
            io.open(ruta, 'w', encoding='utf-8', newline='\n').write(t2)
            r2_ = calcular(zp)
            prep2, cambia2 = preparar(r2_)
            escribir(r2_, prep2, cambia2, ruta)
            t3 = io.open(ruta, encoding='utf-8').read()
            ok(t3 == t2 and not cambia2 and not r2_['nuevas'], 'otra vez con el mismo GTFS: el fichero, igual (y nada que cambiar en el catalogo)')
            rh2 = G.calcular(datos)
            ok(G.escribir_no_pasa(t3, rh2['salida']['no_pasa'], rh2['g']['frecuentes']) == t3, 'y el noPasa, igual')
        except G.Abortado as e:
            ok(False, 'ABORTADO: %s' % e)
        finally:
            RAIZ, G.RAIZ = raiz, raiz_g
    print('RESULTADO: ' + ('EN VERDE' if not fallos else '%d fallo(s)' % len(fallos)))
    return 1 if fallos else 0


def bl_de(texto, lid, rr):
    """El texto de una restriccion de la linea (de su «{» a su «},»), para saber cual es."""
    a, b = bloque_linea(texto, lid)
    bl = texto[a:b]
    i = bl.index(rr['texto'])
    return bl[i:bl.index('},', i)]


if __name__ == '__main__':
    try:
        sys.exit(main(sys.argv[1:]))
    except G.Abortado as e:
        print('ABORTADO: %s' % e, file=sys.stderr)
        sys.exit(1)
