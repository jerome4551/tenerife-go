#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Las lineas que TITSA tiene en su GTFS y la app no tenia, enteras y del GTFS (19 de diciembre de 2026; Jerome, a la
propuesta de meter las cinco de Granadilla y las tres que faltaban desde antes: «si hazlo»).

    python3 tools/gtfs_lineas_nuevas.py GTFS.zip              # el informe: que escribiria; no toca nada
    python3 tools/gtfs_lineas_nuevas.py GTFS.zip --escribir   # las escribe en datos/titsa.js
    python3 tools/gtfs_lineas_nuevas.py --probar              # sus pruebas, con un GTFS de mentira

POR QUE. Una linea nueva de TITSA no entraba sola en la app: el robot de los horarios rehace las salidas y los
recorridos de las lineas que la app ya tiene, y tools/gtfs_red.py, que hizo la red en agosto, solo informa de las que
faltan. Asi, las cinco urbanas de Granadilla (401 a 405, en servicio desde el lunes 14 de diciembre de 2026) no salian
en el buscador; y la 464, la 487 y la 673 llevaban semanas en el GTFS (la 464 la dio el vigia el 22 de noviembre, en la
incidencia n.º 2) sin entrar. Esta herramienta las mete con los mismos datos y las mismas reglas que las demas, y el
robot de los horarios avisa ahora el mismo dia que TITSA saca o quita una linea (lineas_del_gtfs, en
tools/gtfs_horarios.py).

QUE HACE, con cada linea de tools/datos/lineas-nuevas.json que aun no esta en datos/titsa.js:

  · sus viajes del horario completo del GTFS (la regla de tools/vigia_titsa.py, la de los recorridos: R.tramos);
  · el sentido de cada patron de paradas, con las reglas de tools/gtfs_recorridos.py (sentidos_de) pero las puntas
    primero: si empieza cerca de donde empieza el patron que mas viajes-dia hace y acaba cerca de donde acaba, o al
    reves; si no se sabe, el orden de sus paradas comunes con el; y si tampoco, su cartel. En estas, una vuelta por un
    barrio la hacen la ida y la vuelta en el mismo orden (la 487 por Los Cardones y Sand Club, la 402 por Chimiche), y
    con el orden primero la ida y la vuelta de la 487 salian del mismo sentido. Una linea es circular si ese patron
    empieza y acaba en la misma parada; una que no lo es y se queda con un solo sentido, PARA;
  · las paradas de cada sentido: TODAS las de todos sus patrones, en su orden (la supersecuencia comun mas corta de
    todos, scs), no solo las de la mitad de los viajes como en las de frecuencia. Estas son de pocas salidas: su
    horario (datos/titsa-horarios.json) dice por que paradas pasa cada viaje, y un viaje que no cabe entero en el
    recorrido perderia paradas (la 404 de las 06:00 y de las 16:00 entra en el Poligono de Granadilla; la de las 06:00
    sale de la Estacion de Granadilla). Y los dos sentidos en una sola lista, como las de frecuencia: la scs de la ida
    y de la vuelta al reves. Con «empieza» en el JSON, el sentido 1 es el que sale de esa parada;
  · la comprobacion que manda: cada patron de cada viaje del horario completo va entero y en su orden en la lista
    (al derecho el sentido 1, al reves el -1), y el robot de los horarios (tools/gtfs_horarios.py, construir) casa
    todos sus viajes con todas sus paradas; si no, PARA y no escribe nada;
  · los viajes sin horas de paso: TITSA da en el GTFS de las 401 a 405, la 487 y la mitad de la 673 la hora de salida en
    todas sus paradas. El robot de los horarios (construir, SIN_HORAS_MIN) no les da horario parada por parada: van a
    «sin_horario», la app sigue con su estimacion, y el dia que TITSA las de, el robot se lo pone solo. Aqui, sus minutos
    no salen de esas horas: los de la web de TITSA («minutos» en el JSON, con su fuente) o ninguno;
  · los minutos de cada sentido (tiempos_sentido, la mediana por viajes-dia de cada tramo; si no, minutos_sentido); las
    horas de servicio (la primera y la ultima salida de cabecera del horario completo); la frecuencia, con la frase del
    robot de los horarios (regla_salidas y frase_salidas, nota 124: «L-V, 7 salidas/día»), que el panel sabe decir en
    los once idiomas; el trazado de cada sentido, la forma (shapes.txt) del patron que mas viajes-dia hace, con
    Douglas-Peucker a 12 m, y viaVuelta donde la vuelta va por otro sitio (tramos_aparte), como las de frecuencia; y
    en viaVuelta tambien los ramales de algunos viajes (la 404 de las 06:00, desde la Estacion de Granadilla, y la de
    las 16:00, por el Poligono): la forma de cada patron, donde se aparta mas de 30 m de lo dibujado (la app dibuja
    viaVuelta en la misma polilinea). Una parada de la linea a mas de LEJOS_M metros de lo dibujado, PARA;
  · las paradas del GTFS que la app no tenia: la de enfrente de una suya (mismo nombre a menos de 80 m) a su campo «s»,
    las demas al catalogo con su nombre, su coordenada y el municipio de la parada mas cercana a menos de 3 km (la
    regla de tools/gtfs_red.py, paradas_nuevas); y el campo «l» del catalogo (las lineas que paran en cada parada) con la
    nueva donde para algun viaje suyo y en las paradas de su recorrido, como lo rehace tools/gtfs_recorridos.py.

Lo que no sale del GTFS (el nombre, el tipo del panel, el color, el precio y los avisos) viene del JSON, cada cosa con
su fuente; sin fuente, o con un aviso que no esta en los once idiomas, PARA. Una linea del JSON que ya esta en la app no
se toca (se puede volver a pasar: deja datos/titsa.js igual). Una del JSON que no esta en el GTFS, o sin viajes en el
horario completo, PARA. Nada se inventa: cada parada, cada orden, cada minuto, cada hora y cada coordenada salen del
GTFS. Despues: python3 tools/gtfs_horarios.py GTFS.zip --emitir, para sus horarios (el robot lo hace cada dia).

LAS PARADAS QUITADAS (19 de diciembre de 2026). Una parada que el GTFS pone a una linea y TITSA, en su web, no (la 2233,
Pico Ingles, en la 673: Jerome, «Sí, quita el Pico del Inglés») va en tools/datos/paradas-quitadas.json, con sus
fuentes, y el lector del GTFS (tools/gtfs_horarios.py, leer_gtfs) la quita de los viajes de esa linea. Aqui, ademas: el
trazado de cada sentido se corta en sus paradas de las puntas (la forma del GTFS sigue hasta la quitada), la linea sale
del campo «l» de las paradas por las que ya no pasa, y su comentario lo dice. Para rehacer una linea que ya esta en la
app: se quita su objeto de datos/titsa.js y se vuelve a pasar esta herramienta con el GTFS con el que se hizo."""
import io, json, math, os, re, shutil, subprocess, sys
import datetime as dt
from collections import Counter, defaultdict

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import gtfs_horarios as G      # noqa: E402
import gtfs_recorridos as R    # noqa: E402

RAIZ = os.path.dirname(AQUI)
ESPEC = os.path.join('tools', 'datos', 'lineas-nuevas.json')
RED = os.path.join('datos', 'titsa.js')
TIPOS = ('norte', 'sur', 'aeropuerto', 'teide', 'municipal', 'lanzadera', 'nocturna')
IDIOMAS = ('es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro')
CABECERA = '  /* LINEAS NUEVAS DE TITSA (19 de diciembre de 2026)'
LEJOS_M = 200.0     # una parada mas lejos que esto de su trazado: la que mira tools/auditar_datos.js


class Para(Exception):
    pass


def para(msg):
    raise Para(msg)


# ───────────────────────────────────────────── lo que no sale del GTFS

def texto_bien(t):
    return isinstance(t, str) and t.strip() == t and t != '' and '\n' not in t and '\\' not in t


def leer_espec(raiz):
    """Las lineas de tools/datos/lineas-nuevas.json, comprobadas: [{numero, nombre, tipo, color, fuentes, y si las
    tienen, empieza, precio, precioDesde, nota}]."""
    try:
        d = json.load(io.open(os.path.join(raiz, ESPEC), encoding='utf-8'))
    except (OSError, ValueError) as e:
        para('no se puede leer %s: %s' % (ESPEC, e))
    out, vistos = [], set()
    for e in d.get('lineas') or []:
        n = e.get('numero')
        if not isinstance(n, str) or not re.fullmatch(r'\d{1,3}', n):
            para('un numero de linea que no es un numero: %r' % (n,))
        if G.num_linea(n) in vistos:
            para('la %s sale dos veces en %s' % (n, ESPEC))
        vistos.add(G.num_linea(n))
        if not texto_bien(e.get('nombre')) or '"' in e['nombre']:
            para('la %s: el nombre falta o no se puede escribir tal cual' % n)
        if e.get('tipo') not in TIPOS:
            para('la %s: el tipo %r no es ninguno del panel (%s)' % (n, e.get('tipo'), ', '.join(TIPOS)))
        if not re.fullmatch(r'#[0-9A-F]{6}', e.get('color') or ''):
            para('la %s: el color %r no es #RRGGBB (en mayusculas)' % (n, e.get('color')))
        f = e.get('fuentes')
        if not isinstance(f, list) or not f or not all(texto_bien(x) for x in f):
            para('la %s: sin fuentes' % n)
        if 'precio' in e and not (isinstance(e['precio'], str) and re.fullmatch(r'\d+,\d{2} €', e['precio'])):
            para('la %s: el precio %r no es «1,45 €»' % (n, e['precio']))
        if 'precioDesde' in e and (e['precioDesde'] is not True or 'precio' not in e):
            para('la %s: precioDesde solo vale true, y con precio' % n)
        if 'nota' in e:
            nt = e['nota']
            if not isinstance(nt, dict) or set(nt) != set(IDIOMAS) or not all(texto_bien(nt[k]) and '"' not in nt[k] for k in IDIOMAS):
                para('la %s: el aviso no esta en los once idiomas (%s), o alguno no se puede escribir tal cual' % (n, ', '.join(IDIOMAS)))
        if 'minutos' in e and not (isinstance(e['minutos'], int) and not isinstance(e['minutos'], bool) and 1 <= e['minutos'] <= 300):
            para('la %s: «minutos» no es un numero de minutos (1 a 300)' % n)
        if 'empieza' in e and not (isinstance(e['empieza'], str) and re.fullmatch(r'\d+', e['empieza'])):
            para('la %s: «empieza» no es una parada' % n)
        sobran = set(e) - {'numero', 'nombre', 'tipo', 'color', 'fuentes', 'precio', 'precioDesde', 'nota', 'empieza', 'minutos'}
        if sobran:
            para('la %s: campos que no se conocen: %s' % (n, ', '.join(sorted(sobran))))
        out.append(e)
    if not out:
        para('%s no tiene ninguna linea' % ESPEC)
    return out


# ───────────────────────────────────────────── el calculo

def sin_seguidas(seq):
    out = []
    for k in seq:
        if not out or out[-1] != k:
            out.append(k)
    return out


def no_caben(W, sW, lista):
    """Los patrones (de W) que no van enteros y en su orden en la lista: al derecho los del sentido 1, al reves los del
    -1. Tiene que salir vacio."""
    return [p for p in R.por_patron(W) if not R.es_subsecuencia(p, lista if sW[p] == 1 else lista[::-1])]


def leer(zipf, raiz):
    """La red de la app con las lineas nuevas del JSON que aun no tiene (sin recorrido), y el GTFS, como lo leen el robot
    de los horarios y tools/gtfs_recorridos.py."""
    texto = io.open(os.path.join(raiz, RED), encoding='utf-8').read()
    espec = leer_espec(raiz)
    nombres = {}
    viejo = G.RAIZ
    G.RAIZ = raiz
    try:
        lineas, alias, coords = G.leer_red_app(nombres)
    finally:
        G.RAIZ = viejo
    en_app = {G.num_linea(l['numero']) for l in lineas}
    ids = {l['id'] for l in lineas}
    ya = [e for e in espec if G.num_linea(e['numero']) in en_app]
    pend = [e for e in espec if G.num_linea(e['numero']) not in en_app]
    nuevas = []
    for e in pend:
        lid = 'bus-' + e['numero']
        if lid in ids:
            para('ya hay una linea %s con otro numero' % lid)
        nuevas.append({'id': lid, 'numero': e['numero'], 'frecuencia': '', 'paradas': [], 'no_pasa': {}, 'e': e})
    g = G.leer_gtfs(zipf, lineas + nuevas, alias, G.leer_quitadas(raiz))
    cat, orden = R.leer_catalogo(texto)
    g['alias'], g['coords'], g['nombres'], g['lineas_app'] = alias, coords, nombres, lineas + nuevas
    g['cat'], g['cat_orden'] = cat, orden
    g['stops'] = {r['stop_id'].strip(): r for r in G.leer_csv(g['z'], 'stops.txt')}
    return texto, g, ya, nuevas, en_app, set(G.num_linea(e['numero']) for e in espec)


def sentidos(W, ref, circular, coords):
    """{patron: 1 o -1}, y los viajes-dia de sentido dudoso: como R.sentidos_de, pero las puntas antes que el orden de
    las paradas comunes (lo cuenta la cabecera: la 487)."""
    pp = R.por_patron(W)
    s = {p: (1 if circular else (R.por_puntas(p, ref, coords) or R.orden_con(p, ref))) for p in pp}
    cartel = defaultdict(Counter)
    for (p, h, _), n in W.items():
        if s[p]:
            cartel[h][s[p]] += n
    dudosos = 0
    for (p, h, _), n in W.items():
        if not s[p]:
            c = cartel.get(h)
            s[p] = c.most_common(1)[0][0] if c else 1
            if not c:
                dudosos += n
    return s, dudosos


def linea_nueva(g, l, alias, coords, desde, hasta):
    """El recorrido de una linea nueva: {'paradas', 'circular', 'sec' (las paradas de cada sentido, ya en el sentido de
    la lista), 'W', 'sW', 'formas', 'minutos', 'dudosos'}. Los sentidos, como los de la lista (si se le da la vuelta para
    que empiece en «empieza», se cambian)."""
    W = R.patrones(g, l, alias, desde, hasta)
    if not W:
        para('la %s no tiene ningun viaje en el horario completo del GTFS (del %s al %s)' % (l['numero'], desde, hasta))
    pp = R.por_patron(W)
    ref = pp.most_common(1)[0][0]
    circular = len(ref) >= 4 and ref[0] == ref[-1]
    sW, dudosos = sentidos(W, ref, circular, coords)
    sec, dom = {}, {}
    for s in ((1,) if circular else (1, -1)):
        ps = sorted(((p, n) for p, n in pp.items() if sW[p] == s), key=lambda x: (-x[1], x[0]))
        if not ps:
            sec[s] = []
            continue
        seq = list(ps[0][0])
        for p, _ in ps[1:]:
            seq = R.scs(seq, list(p))
        sec[s] = sin_seguidas(seq)
        dom[s] = ps[0][0]
    if circular:
        lista = list(sec[1])
        if lista[0] != lista[-1]:
            lista.append(lista[0])
    else:
        ida, vu = sec[1], sec[-1]
        if not ida or not vu:
            para('la %s no es circular y todos sus viajes van en el mismo sentido: no se sabe por donde vuelve' % l['numero'])
        lista = R.scs(ida, vu[::-1]) if (ida and vu) else (ida or vu[::-1])
    lista = sin_seguidas(lista)
    mal = no_caben(W, sW, lista)
    if mal:
        para('la %s: %d patrones no caben enteros en su recorrido (el primero: %s)' % (l['numero'], len(mal), ' > '.join(mal[0])))
    # lo que tarda cada sentido, y su forma (con los sentidos del GTFS: tiempos_sentido los busca en sW)
    minutos, formas = {}, {}
    for s, seq in sec.items():
        if not seq:
            continue
        t = R.tiempos_sentido(g, l, alias, desde, hasta, seq, s, sW, coords)
        m = t[-1] if t else R.minutos_sentido(g, l, alias, desde, hasta, seq, s, sW, coords)
        # sin horas de paso (todas las paradas con la hora de salida), lo que tarda sale 0: no se sabe
        minutos[s] = m if (m is not None and m >= 1) else None
        pats_s = Counter({k: n for k, n in W.items() if sW.get(k[0]) == s})
        formas[s] = R.forma_de(g, pats_s, dom[s])
    # el sentido 1, el que sale de «empieza»
    emp = l['e'].get('empieza')
    if emp:
        k = alias.get(emp, emp)
        if circular:
            if lista[0] != k:
                para('la %s es circular y no empieza en %s, sino en %s' % (l['numero'], emp, lista[0]))
        elif lista[-1] == k and lista[0] != k:
            lista = lista[::-1]
            sec = {1: sec.get(-1, []), -1: sec.get(1, [])}
            sW = {p: -s for p, s in sW.items()}
            minutos = {-s: m for s, m in minutos.items()}
            formas = {-s: f for s, f in formas.items()}
        elif lista[0] != k:
            para('la %s: «empieza» (%s) no es ninguna de sus dos puntas (%s y %s)' % (l['numero'], emp, lista[0], lista[-1]))
    if no_caben(W, sW, lista):
        para('la %s: al darle la vuelta, los patrones ya no caben (no deberia pasar)' % l['numero'])
    return {'paradas': lista, 'circular': circular, 'sec': sec, 'W': W, 'sW': sW, 'formas': formas,
            'minutos': minutos, 'dudosos': dudosos, 'todas_formas': sorted({f for (_, _, f) in W if f})}


def horas_de_servicio(g, l, desde, hasta):
    """(la primera salida de cabecera, la ultima, en minutos desde las 00:00 del dia de servicio) del horario completo."""
    ms = []
    for tid, t, filas in R.viajes_de(g, l):
        if any(desde <= d <= hasta for d in g['fechas'][t['service_id']]):
            ms.append(filas[0][2])
    return min(ms), max(ms)


def calcular(zipf, raiz=None):
    raiz = raiz or RAIZ
    texto, g, ya, nuevas, en_app, del_json = leer(zipf, raiz)
    desde, hasta, _ = R.tramos(g)
    if (hasta - desde).days + 1 < G.VENTANA_FRASES:
        para('el horario completo del GTFS es de %d dias (del %s al %s): con menos de %d no se sabe que dias sale cada linea'
             % ((hasta - desde).days + 1, desde, hasta, G.VENTANA_FRASES))
    sin_ruta = [l['numero'] for l in nuevas if not g['rutas'].get(G.num_linea(l['numero']))]
    if sin_ruta:
        para('en el JSON y no en el GTFS: %s' % ', '.join(sin_ruta))
    alias, a_s, cat_nuevas = R.paradas_nuevas(g, nuevas, desde, hasta)
    coords, nombres = dict(g['coords']), dict(g['nombres'])
    for k, e in cat_nuevas.items():
        coords[k] = (e['la'], e['lo'])
        nombres[k] = e['n']
    res = {}
    for l in nuevas:
        x = linea_nueva(g, l, alias, coords, desde, hasta)
        x['servicio'] = horas_de_servicio(g, l, desde, hasta)
        # las paradas que el lector del GTFS le ha quitado (tools/datos/paradas-quitadas.json), con su nombre
        x['quitadas'] = sorted(p for (num, p), n in g['quitadas'].items() if num == G.num_linea(l['numero']) and n)
        res[l['id']] = x
    # los horarios, con el robot (construir): todos los viajes, con todas sus paradas; y la frase de la frecuencia
    g2 = dict(g)
    g2['alias'], g2['coords'] = alias, coords
    g2['fijas'] = [dict(l, paradas=res[l['id']]['paradas']) for l in nuevas]
    servicios, lineas_h, sin, inf = G.construir(g2, desde, hasta)
    salida = {'desde': desde.isoformat(), 'hasta': hasta.isoformat(), 'servicios': servicios, 'lineas': lineas_h}
    fest = G.festivos(g['viajes_dia'], desde, hasta)
    for l in nuevas:
        i = inf[l['id']]
        partidos = [p for p in i['proporciones'] if p != 1.0]
        sin_horas = bool(i.get('viajes_sin_horas'))
        if (l['id'] in sin and not sin_horas) or i['sin_casar'] or partidos or i['de_la_hermana']:
            para('la %s: el robot de los horarios no casa todos sus viajes enteros (%s; sin casar %d; %d con paradas fuera)'
                 % (l['numero'], sin.get(l['id'], 'con viajes'), len(i['sin_casar']), len(partidos)))
        con = dict(salida, lineas=dict(lineas_h, **({l['id']: i['viajes_sin_horas']} if sin_horas else {})))
        r = G.regla_salidas(con, l['id'], fest)
        if not r or r[0] not in G.DIAS_DE:
            para('la %s: sus dias (%s) no tienen frase que la app sepa decir' % (l['numero'], r and r[0]))
        res[l['id']]['frecuencia'] = G.frase_salidas(*r)
        res[l['id']]['viajes'] = i['casan']
        res[l['id']]['distintos'] = i['distintos']
        res[l['id']]['sin_horas'] = i['sin_horas']
    # las paradas nuevas del catalogo: las que entran en algun recorrido (todas: los recorridos llevan todos los patrones)
    usadas = {k for x in res.values() for k in x['paradas']}
    fuera = {k: e for k, e in cat_nuevas.items() if k not in usadas}
    cat_nuevas = {k: e for k, e in cat_nuevas.items() if k in usadas}
    # el campo «l»: donde para algun viaje suyo del primer dia del horario completo en adelante, y las paradas de su
    # recorrido (las de pocas salidas, como en tools/gtfs_recorridos.py)
    pasan = defaultdict(set)
    for l in nuevas:
        for tid, t, filas in R.viajes_de(g, l):
            if not any(d >= desde for d in g['fechas'][t['service_id']]):
                continue
            for _, sid, _ in filas:
                k = alias.get(sid)
                if k is not None:
                    pasan[k].add(l['numero'])
        for k in res[l['id']]['paradas']:
            pasan[k].add(l['numero'])
    orden_l = lambda n: (len(n), n)
    cambia = {}
    for k, e in cat_nuevas.items():
        e2 = dict(e)
        e2['l'] = sorted(pasan.get(k, set()), key=orden_l) or None
        cambia[k] = e2
    for k, sids in a_s.items():
        e2 = dict(g['cat'][k])
        e2['s'] = sorted(set(g['cat'][k]['s']) | set(sids), key=orden_l)
        cambia[k] = e2
    for k, ns in pasan.items():
        if k in cat_nuevas:
            continue
        e = cambia.get(k, g['cat'][k])
        nuevo = sorted(set(e['l'] or []) | ns, key=orden_l)
        if nuevo != (e['l'] or []):
            e2 = dict(e)
            e2['l'] = nuevo
            cambia[k] = e2
    # y una linea que se escribe no se queda en el «l» de una parada por la que ya no pasa (al rehacer la 673 sin el Pico
    # Ingles, la 2233 la seguia llevando)
    nums = {l['numero'] for l in nuevas}
    for k, e in g['cat'].items():
        e0 = cambia.get(k, e)
        sobran = [n for n in (e0['l'] or []) if n in nums and n not in pasan.get(k, set())]
        if sobran:
            e2 = dict(e0)
            e2['l'] = [n for n in e0['l'] if n not in sobran] or None
            cambia[k] = e2
    formas = R.leer_formas(g['z'], {f for x in res.values() for f in list(x['formas'].values()) + x['todas_formas'] if f})
    # las lineas del GTFS con viajes en el horario completo que no estan ni en la app ni en el JSON (para el informe; las
    # del JSON que aun no estan ya van como de la app, sin recorrido), con la regla del robot de los horarios
    otras = ['%s («%s»)' % (n, nm) for n, nm in G.lineas_del_gtfs(g, desde, hasta)[0] if n not in del_json]
    return {'texto': texto, 'g': g, 'ya': ya, 'nuevas': nuevas, 'res': res, 'tramos': (desde, hasta), 'alias': alias,
            'coords': coords, 'nombres': nombres, 'cat_nuevas': cat_nuevas, 'cambia': cambia, 'fuera': fuera,
            'formas': formas, 'otras': otras, 'raiz': raiz}


# ───────────────────────────────────────────── lo que se escribe

def recortar(pts, a, b):
    """La parte de la forma pts (en el sentido del viaje) entre su punto mas cercano a la parada a y su punto mas cercano a
    la b (19-12-2026: la forma de la 673 sigue hasta el Pico Ingles, que se le ha quitado). Si b no va despues de a, PARA."""
    d = lambda p, q: (p[0] - q[0]) ** 2 + ((p[1] - q[1]) * math.cos(math.radians(q[0]))) ** 2
    i = min(range(len(pts)), key=lambda k: d(pts[k], a))
    j = min(range(len(pts)), key=lambda k: d(pts[k], b))
    if j <= i:
        para('al cortar una forma en sus paradas, la ultima no va despues de la primera')
    return pts[i:j + 1]


def trazado_de(r, x):
    """(via, viaVuelta o None, comentario) de una linea nueva."""
    f1, f2 = x['formas'].get(1), x['formas'].get(-1)
    F = r['formas']
    if x.get('quitadas'):
        # con una parada quitada, la forma del GTFS sigue hasta ella: cada sentido, cortado en sus dos puntas
        if f1 == f2 or [f for f in x['todas_formas'] if f not in (f1, f2)]:
            para('una linea con paradas quitadas y la misma forma en los dos sentidos, o con ramales: no se sabe cortarla')
        F = dict(F)
        for s_, f in ((1, f1), (-1, f2)):
            if f in F and x['sec'].get(s_):
                F[f] = recortar(F[f], r['coords'][x['sec'][s_][0]], r['coords'][x['sec'][s_][-1]])
    if f1 in F:
        via = R.trazado(F[f1])
    elif f2 in F:
        via = R.trazado(F[f2][::-1])
    else:
        para('una linea nueva sin ninguna forma en shapes.txt')
    via_v = None
    if not x['circular'] and f1 in F and f2 in F:
        via_v = R.tramos_aparte(R.trazado(F[f2]), via) or None
    # los ramales: las formas de los otros patrones, donde se apartan de lo dibujado
    ramales = []
    if not x['circular']:
        for f in x['todas_formas']:
            if f in (f1, f2) or f not in F:
                continue
            t = tramos_lejos(R.trazado(F[f]), [via] + list(via_v or []) + ramales)
            if t:
                ramales.extend(t)
                via_v = (via_v or []) + t
    # ninguna parada lejos de lo dibujado
    dibujado = [via] + list(via_v or [])
    lejos = [(k, round(min(R.a_polilinea_m(r['coords'][k], t) for t in dibujado))) for k in dict.fromkeys(x['paradas'])]
    lejos = [(k, d) for k, d in lejos if d > LEJOS_M]
    if lejos:
        para('paradas a mas de %d m de su trazado: %s' % (LEJOS_M, ', '.join('%s %s (%d m)' % (k, r['nombres'].get(k, ''), d) for k, d in lejos[:6])))
    crudo = F.get(f1) or F.get(f2)
    medias = []
    for s in ((1,) if x['circular'] else (1, -1)):
        lineas = [via] + (list(via_v or []) if s == -1 else [])
        ds = [min(R.a_polilinea_m(r['coords'][k], t) for t in lineas) for k in x['sec'].get(s) or [] if k in r['coords']]
        if ds:
            medias.append('%d m' % round(sum(ds) / len(ds)))
    formas = 'la forma %s del GTFS de TITSA' % (f1 if f1 in F else f2)
    if via_v:
        formas = 'la forma %s del GTFS de TITSA%s%s (viaVuelta: %d tramo%s, %d puntos)' % (
            f1, (', donde la vuelta va por otro sitio, la %s' % f2) if len(via_v) > len(ramales) else '',
            (', y los ramales de algunos viajes, de sus formas (%d tramo%s)' % (len(ramales), '' if len(ramales) == 1 else 's')) if ramales else '',
            len(via_v), '' if len(via_v) == 1 else 's', sum(len(t) for t in via_v))
    c = R.envolver('Trazado real de la carretera: %s, con Douglas-Peucker a %d m: %d puntos de %d, %.1f km; las paradas, a %s'
                   ' de media.' % (formas, R.DP_M, len(via), len(crudo), R.largo_km(via), ' y '.join(medias)))
    return via, via_v, c


def tramos_lejos(pts, dibujado):
    """Los tramos de pts que van a mas de R.VUELTA_M metros de todo lo dibujado (una lista de polilineas), seguidos, con
    el punto de antes y el de despues (como R.tramos_aparte, contra varias)."""
    lejos = [min(R.a_polilinea_m(p, t) for t in dibujado) > R.VUELTA_M for p in pts]
    quedan = [False] * len(pts)
    for i, x in enumerate(lejos):
        if x:
            for j in (i - 1, i, i + 1):
                if 0 <= j < len(pts):
                    quedan[j] = True
    out, cur = [], []
    for p, q in zip(pts, quedan):
        if q:
            cur.append(p)
        elif cur:
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    return [t for t in out if len(t) >= 2]


def comentario(r, l, x):
    nm = lambda k: r['nombres'].get(k, k)
    d, h = r['tramos']
    if x['circular']:
        partes = ['circular, desde %s, %d paradas' % (nm(x['paradas'][0]), len(x['paradas']))]
    else:
        partes = ['el %d, hacia %s, %d paradas' % (s, nm(x['sec'][s][-1]), len(x['sec'][s])) for s in (1, -1) if x['sec'].get(s)]
    sin = ''
    if x['sin_horas']:
        m1, _ = minutos_de(l, x)
        de_web = x['minutos'].get(1) is None and x['minutos'].get(-1) is None
        sin = (' TITSA no da en el GTFS sus horas de paso (%d de sus %d viajes llevan la hora de salida en todas sus paradas):'
               ' el robot de los horarios no le da horario parada por parada hasta que las de%s.' % (
                   x['sin_horas'], x['viajes'],
                   ('; los minutos, de la web de TITSA' if (de_web and m1 is not None) else '; sin minutos: no se saben' if m1 is None
                    else '; los minutos, de los viajes que si las traen')))
    quit = ''
    if x.get('quitadas'):
        quit = (' Sin %s: el GTFS la lleva y la web de TITSA no (tools/datos/paradas-quitadas.json, con sus fuentes); su'
                ' trazado, cortado en las paradas de las puntas.' % ', '.join('la %s (%s)' % (k, nm(k)) for k in x['quitadas']))
    t = ('Linea nueva (tools/gtfs_lineas_nuevas.py): recorrido, terminales, minutos, horas de servicio, frecuencia y trazado'
         ' del GTFS de TITSA (horario completo del %s al %s): %s; sus %d viajes de esas fechas, todos con todas sus paradas en'
         ' el recorrido.%s%s El nombre, el tipo, el color%s: tools/datos/lineas-nuevas.json, con sus fuentes.' % (
             d.strftime('%d-%m-%Y'), h.strftime('%d-%m-%Y'), '; '.join(partes), x['viajes'], quit, sin,
             (', el precio' if 'precio' in l['e'] else '') + (' y el aviso' if 'nota' in l['e'] else '')))
    return R.envolver(t)


def minutos_de(l, x):
    """(minutos del sentido 1, del -1): los del GTFS; si uno no se sabe, los del otro (la regla de
    tools/gtfs_recorridos.py); si no se sabe ninguno (sin horas de paso), los de la web de TITSA («minutos» del JSON) o
    ninguno (None, None)."""
    m1, m2 = x['minutos'].get(1), x['minutos'].get(-1)
    m1 = m1 if m1 is not None else m2
    m2 = m2 if m2 is not None else m1
    if m1 is None and 'minutos' in l['e']:
        m1 = m2 = l['e']['minutos']
    return m1, m2


def entrada(r, l):
    """El objeto de la linea en TITSA_LINES, con el formato de las demas."""
    e, x = l['e'], r['res'][l['id']]
    via, via_v, cvia = trazado_de(r, x)
    m1, m2 = minutos_de(l, x)
    mins = ''
    if m1 is not None:
        mins = ' minutos:%d,' % max(1, int(round(m1)))
        if not x['circular']:
            mins += ' minutosVuelta:%d,' % max(1, int(round(m2)))
    precio = ''
    if 'precio' in e:
        precio = ' precio:%s,' % json.dumps(e['precio'], ensure_ascii=False) + (' precioDesde:true,' if e.get('precioDesde') else '')
    a, b = x['servicio']
    out = ['  {\n',
           '    id:"%s", numero:"%s", nombre:%s,\n' % (l['id'], l['numero'], json.dumps(e['nombre'], ensure_ascii=False)),
           '    color:"%s", tipo:"%s", frecuencia:%s,%s%s\n' % (e['color'], e['tipo'], json.dumps(x['frecuencia'], ensure_ascii=False),
                                                              precio, mins),
           '    servicio:{ desde:"%s", hasta:"%s" },\n' % (G.hora(a), G.hora(b))]
    if 'nota' in e:
        out.append('    nota:{ %s },\n' % ', '.join('%s:%s' % (k, json.dumps(e['nota'][k], ensure_ascii=False)) for k in IDIOMAS))
    out.append(comentario(r, l, x))
    out.append('    paradas:%s,\n' % R.js_lista(x['paradas']))
    out.append('    terminales:%s,\n' % R.js_lista([x['paradas'][0], x['paradas'][-1]]))
    out.append(cvia)
    out.append('    via:%s,\n' % R.js_puntos(via))
    if via_v:
        out.append('    viaVuelta:[%s],\n' % ','.join(R.js_puntos(t) for t in via_v))
    out.append('  },\n')
    return ''.join(out)


def cabecera():
    """El comentario que abre el bloque de las lineas nuevas en TITSA_LINES (una vez), como los de los otros bloques."""
    t = ('Las que TITSA tiene en su GTFS y la app no tenia, enteras y del GTFS, con tools/gtfs_lineas_nuevas.py: todas las '
         'paradas de todos sus viajes, en su orden (son de pocas salidas: su horario, en datos/titsa-horarios.json, dice por '
         'cuales pasa cada uno). Lo que el GTFS no trae (el nombre, el tipo, el color, el precio y los avisos), con sus '
         'fuentes, en tools/datos/lineas-nuevas.json. Las primeras: las cinco urbanas de Granadilla (401 a 405, en servicio '
         'desde el lunes 14 de diciembre de 2026) y la 464, la 487 y la 673, que ya estaban en el GTFS. Jerome: «si hazlo».')
    renglones, cur = [], ''
    for w in t.split(' '):
        if cur and len(cur) + 1 + len(w) > 108:
            renglones.append(cur)
            cur = w
        else:
            cur = (cur + ' ' + w) if cur else w
    renglones.append(cur)
    return CABECERA + '\n' + '\n'.join('     ' + x for x in renglones) + ' */\n'


def escribir(r, ruta):
    s = io.open(ruta, encoding='utf-8').read()
    if s != r['texto']:
        para('%s ha cambiado desde que se leyo' % ruta)
    if not r['nuevas']:
        return False
    i = s.index('const TITSA_LINES = [')
    j = s.index('\n];', i)
    # la linea de antes acaba en «}» sin coma (la ultima de la lista): se la pone, o el fichero no es JavaScript
    k = j
    while s[k - 1] in ' \n':
        k -= 1
    if s[k - 1] == '}':
        s = s[:k] + ',' + s[k:]
        j += 1
    bloque = '' if CABECERA in s else cabecera()
    bloque += ''.join(entrada(r, l) for l in r['nuevas'])
    s = s[:j + 1] + bloque + s[j + 1:]
    lista = s[s.index('const TITSA_LINES = ['):s.index('\n];', s.index('const TITSA_LINES = ['))]
    if re.search(r'\}\s*(?:/\*(?:[^*]|\*(?!/))*\*/\s*)*\{', lista):
        para('dos lineas de TITSA_LINES sin coma entre ellas: no se escribe')
    # el catalogo
    i = s.index('const TITSA_PARADAS = {')
    j = s.index('\n};', i)
    cuerpo = s[i:j]
    g = r['g']
    for k, e in r['cambia'].items():
        if k in g['cat']:
            viejo = g['cat'][k]['_renglon']
            if cuerpo.count(viejo) != 1:
                para('el renglon de la parada %s no esta una vez' % k)
            cuerpo = cuerpo.replace(viejo, R.renglon_catalogo(k, e))
    for k in sorted(r['cat_nuevas'], key=lambda x: (len(x), x)):
        renglones = cuerpo.split('\n')
        pos = None
        for n, rg in enumerate(renglones):
            m = re.match(r'  "([^"]+)": \{', rg)
            if m and (len(m.group(1)), m.group(1)) > (len(k), k):
                pos = n
                break
        if pos is None:
            pos = len(renglones)
        renglones.insert(pos, R.renglon_catalogo(k, r['cambia'][k]))
        cuerpo = '\n'.join(renglones)
    s = s[:i] + cuerpo + s[j:]
    io.open(ruta, 'w', encoding='utf-8', newline='\n').write(s)
    return True


def es_js(ruta):
    """Si datos/titsa.js (ruta) se deja leer como JavaScript, con node, como lo lee tools/verificar_red.js: (True, cuantas
    lineas), (False, el error) o (None, 'sin node')."""
    node = shutil.which('node')
    if not node:
        return None, 'sin node'
    js = ("const fs=require('fs');const s=fs.readFileSync(process.argv[1],'utf8');"
          "const L=new Function(s+';return TITSA_LINES;')();const P=new Function(s+';return TITSA_PARADAS;')();"
          "process.stdout.write(String(L.length)+' '+String(Object.keys(P).length));")
    p = subprocess.run([node, '-e', js, ruta], capture_output=True, text=True, timeout=120)
    return (p.returncode == 0, p.stdout.strip() if p.returncode == 0 else (p.stderr.strip().splitlines() or ['?'])[-1])


def informe(r):
    d, h = r['tramos']
    out = ['Lineas nuevas (tools/gtfs_lineas_nuevas.py), con el horario completo del GTFS del %s al %s' % (d, h)]
    for e in r['ya']:
        out.append('  la %s ya esta en la app: no se toca' % e['numero'])
    nm = lambda k: r['nombres'].get(k, k)
    for l in r['nuevas']:
        x = r['res'][l['id']]
        e = l['e']
        out.append('  la %s «%s» (%s, %s): %s; %d paradas en la lista (%s); %s; servicio %s-%s; %d viajes en esas fechas'
                   ' (%d distintos), todos enteros; minutos %s%s' % (
                       l['numero'], e['nombre'], e['tipo'], e['color'], 'circular' if x['circular'] else 'dos sentidos',
                       len(x['paradas']), ' · '.join('el %d: %s > %s, %d' % (s, nm(v[0]), nm(v[-1]), len(v)) for s, v in sorted(x['sec'].items(), reverse=True) if v),
                       x['frecuencia'], G.hora(x['servicio'][0]), G.hora(x['servicio'][1]), x['viajes'], x['distintos'],
                       (', '.join('%d: %.1f' % (s, m) for s, m in sorted(x['minutos'].items(), reverse=True) if m is not None) or 'no se saben del GTFS')
                       + ('; SIN HORAS DE PASO en %d de %d viajes (minutos que se escriben: %s)' % (x['sin_horas'], x['viajes'], minutos_de(l, x)) if x['sin_horas'] else ''),
                       '' if not x['dudosos'] else '; %d viajes-dia de sentido dudoso' % x['dudosos']))
    out.append('  paradas nuevas en el catalogo: %d%s' % (len(r['cat_nuevas']), (' (' + ', '.join(
        '%s %s, %s' % (k, e['n'], e['m'] or 'sin municipio') for k, e in sorted(r['cat_nuevas'].items())) + ')') if r['cat_nuevas'] else ''))
    out.append('  paradas del catalogo que cambian (su «s» o su «l»): %d' % len([k for k in r['cambia'] if k not in r['cat_nuevas']]))
    if r['fuera']:
        out.append('  paradas del GTFS que no entran en ningun recorrido (no van al catalogo): %s' % ', '.join(sorted(r['fuera'])))
    if r['otras']:
        out.append('  OJO: en el GTFS, con viajes en el horario completo, y ni en la app ni en el JSON: %s' % ', '.join(r['otras']))
    return '\n'.join(out)


def main(av):
    if '--probar' in av:
        return probar()
    zips = [a for a in av if not a.startswith('--')]
    if len(zips) != 1 or any(a not in ('--escribir',) for a in av if a.startswith('--')):
        print(__doc__.split('\n\n')[1])
        return 2
    try:
        r = calcular(zips[0])
        print(informe(r))
        if '--escribir' in av:
            if escribir(r, os.path.join(RAIZ, RED)):
                print('escrito %s: ahora sus horarios, con python3 tools/gtfs_horarios.py %s --emitir' % (RED, zips[0]))
            else:
                print('nada que escribir: todas las del JSON ya estan en la app')
    except (Para, G.Abortado) as e:
        print('PARA: %s' % e)
        return 2
    return 0


# ───────────────────────────────────────────── las pruebas

def probar():
    """De punta a punta, sobre una copia de datos/titsa.js y con un GTFS de mentira: una linea de dos sentidos con un
    ramal de un solo viaje (que tiene que entrar entero, con su parada), una parada nueva y la de enfrente de una del
    catalogo; una circular; otra vez lo mismo, que deja el fichero igual; y lo que tiene que parar. No toca datos/."""
    import shutil, tempfile
    fallos = []

    def ok(c, txt):
        print(('  OK  ' if c else '  MAL ') + txt)
        if not c:
            fallos.append(txt)

    base = io.open(os.path.join(RAIZ, RED), encoding='utf-8').read()
    cat, _ = R.leer_catalogo(base)
    A, B, C, D, E = '5090', '4042', '2625', '9181', '1279'
    Gs = ['7142', '7151', '7451', '7463']
    if not all(k in cat for k in [A, B, C, D, E] + Gs) or any(k in cat for k in ('99001', '99002', '99004')) \
            or re.search(r'numero:"99[0123]"', base):
        ok(False, 'las paradas de la prueba estan en el catalogo (y las 99001, 99002 y 99004, y las lineas 990 y 991, no)')
        print('RESULTADO: %d fallo(s)' % len(fallos))
        return 1
    kx = lambda la: 111320 * math.cos(math.radians(la))
    gt = {k: (cat[k]['n'].upper(), cat[k]['la'], cat[k]['lo']) for k in [A, B, C, D, E] + Gs}
    gt['99001'] = (cat[B]['n'].upper(), cat[B]['la'] + 50 / 110540, cat[B]['lo'])                   # enfrente de la B
    gt['99002'] = ('PRUEBA NUEVA', cat[C]['la'], cat[C]['lo'] + 600 / kx(cat[C]['la']))              # nueva, a 600 m de C
    gt['99004'] = ('PRUEBA RAMAL', cat[B]['la'], cat[B]['lo'] + 900 / kx(cat[B]['la']))              # la del ramal

    def tramo(*ks):
        pts = [(gt[k][1], gt[k][2]) for k in ks]
        out = []
        for i in range(len(pts) - 1):
            for t in range(20):
                out.append((pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t / 20, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t / 20))
        return out + [pts[-1]]
    viajes = []
    for k in range(5):
        viajes.append(('990', 'i%d' % k, 'IDA', 'F1', 'W', [A, B, C, D], 4))
        viajes.append(('990', 'v%d' % k, 'VUELTA', 'F2', 'W', [D, '99002', '99001', A], 4))
    viajes.append(('990', 'r0', 'IDA', 'F3', 'W', [A, B, '99004', C, D], 4))      # el ramal: un viaje de seis
    for k in range(3):
        viajes.append(('991', 'c%d' % k, 'CIRCULAR', 'F4', 'W', Gs + [Gs[0]], 3))
    # la 993, sin horas de paso (como la 401): todas sus paradas con la hora de salida (paso 0)
    for k in range(2):
        viajes.append(('993', 'h%d' % k, 'IDA', 'F7', 'W', [A, C, D], 0))
        viajes.append(('993', 'j%d' % k, 'VUELTA', 'F8', 'W', [D, C, A], 0))
    # la 992, como la 487: la ida A B C D E F y la vuelta F B C D E A, con B C D E en el mismo orden en las dos
    for k in range(2):
        viajes.append(('992', 'b%d' % k, 'IDA', 'F5', 'W', [A, B, C, D, E, Gs[1]], 3))
        viajes.append(('992', 'm%d' % k, 'VUELTA', 'F6', 'W', [Gs[1], B, C, D, E, A], 3))
    formas = {'F1': tramo(A, B, C, D), 'F2': tramo(D, '99002', '99001', A), 'F3': tramo(A, B, '99004', C, D),
              'F4': tramo(*(Gs + [Gs[0]])), 'F5': tramo(A, B, C, D, E, Gs[1]), 'F6': tramo(Gs[1], B, C, D, E, A), 'F7': tramo(A, C, D), 'F8': tramo(D, C, A)}
    zipb = R.gtfs_de_prueba(viajes, gt, formas)
    nota = {k: 'Aviso de prueba (%s).' % k for k in IDIOMAS}
    espec = {'_': ['de prueba'], 'lineas': [
        {'numero': '990', 'nombre': 'Prueba — Ramal', 'tipo': 'municipal', 'color': '#1A237E', 'empieza': D,
         'precio': '1,45 €', 'precioDesde': True, 'nota': nota, 'fuentes': ['de prueba']},
        {'numero': '991', 'nombre': 'Prueba — Circular', 'tipo': 'lanzadera', 'color': '#004D40', 'empieza': Gs[0],
         'fuentes': ['de prueba']},
        {'numero': '992', 'nombre': 'Prueba — Vuelta por el barrio', 'tipo': 'sur', 'color': '#B71C1C', 'empieza': A,
         'fuentes': ['de prueba']},
        {'numero': '993', 'nombre': 'Prueba — Sin horas de paso', 'tipo': 'municipal', 'color': '#0D47A1', 'empieza': A,
         'minutos': 25, 'fuentes': ['de prueba']}]}
    tmp = tempfile.mkdtemp(prefix='lineas-nuevas-')
    try:
        os.makedirs(os.path.join(tmp, 'datos'))
        os.makedirs(os.path.join(tmp, 'tools', 'datos'))
        ruta = os.path.join(tmp, RED)
        quit_ruta = os.path.join(tmp, G.QUITADAS)
        io.open(quit_ruta, 'w', encoding='utf-8').write(json.dumps({'quitar': []}))

        def copia():
            # la ultima linea de TITSA_LINES sin coma detras, como en main el 19-12-2026: lo nuevo se la tiene que poner
            t = io.open(os.path.join(RAIZ, RED), encoding='utf-8').read()
            j = t.index('\n];', t.index('const TITSA_LINES = ['))
            k = j
            while t[k - 1] in ' \n':
                k -= 1
            if t[k - 1] == ',':
                t = t[:k - 1] + t[k:]
            io.open(ruta, 'w', encoding='utf-8', newline='\n').write(t)
            return t
        base = copia()
        ok(re.search(r'\}\n\];', base[base.index('const TITSA_LINES = ['):]) is not None and es_js(ruta)[0] is not False,
           'la copia de la prueba acaba en «}» sin coma, como main, y es JavaScript')

        def con_espec(e):
            io.open(os.path.join(tmp, ESPEC), 'w', encoding='utf-8').write(json.dumps(e, ensure_ascii=False))

        def corre(e=None):
            con_espec(e or espec)
            return calcular(io.BytesIO(zipb), tmp)

        con_espec(espec)
        r = corre()
        x0, x1 = r['res'].get('bus-990'), r['res'].get('bus-991')
        ok(x0 is not None and x1 is not None, 'las dos lineas de prueba se calculan')
        ok(x0['paradas'][0] == D and x0['paradas'][-1] in (D, A) and not x0['circular'],
           'la 990 empieza en «empieza» (%s), de dos sentidos: %s' % (D, ' '.join(x0['paradas'])))
        ok('99004' in x0['paradas'], 'el ramal de UN viaje de seis entra entero, con su parada (la de frecuencia lo dejaria fuera)')
        ok('99002' in x0['paradas'] and '99001' not in x0['paradas'] and B in x0['paradas'],
           'la parada nueva entra y la de enfrente de la B va como la B')
        ok(not no_caben(x0['W'], x0['sW'], x0['paradas']), 'todos los patrones caben enteros, en su orden')
        malo = [k for k in x0['paradas'] if k != '99004']
        ok(no_caben(x0['W'], x0['sW'], malo) != [], 'sin la parada del ramal, la comprobacion lo ve (no_caben no esta vacio)')
        ok(x0['frecuencia'] == '5-6 salidas/día' and x1['frecuencia'] == '3 salidas/día',
           'la frecuencia, con la frase del robot: %s y %s' % (x0['frecuencia'], x1['frecuencia']))
        ok(x0['viajes'] == 11 and x1['viajes'] == 3, 'el robot de los horarios casa los 11 y los 3 viajes enteros')
        ok(x1['circular'] and x1['paradas'] == Gs + [Gs[0]] and 1 in x1['minutos'], 'la 991 es circular, en su orden')
        x2 = r['res'].get('bus-992')
        W2 = x2['W']
        pp2 = R.por_patron(W2)
        ref2 = pp2.most_common(1)[0][0]
        viejo2, _ = R.sentidos_de(W2, ref2, False, r['coords'])
        ok(len(set(viejo2.values())) == 1, 'la 992 (como la 487): con el orden de las paradas comunes primero, la ida y la vuelta '
           'salen del mismo sentido (%s)' % sorted(viejo2.values()))
        ok(sorted(x2['sW'].values()) == [-1, 1] and x2['paradas'][0] == A and x2['paradas'][-1] == Gs[1] and len(x2['sec'][1]) == 6
           and len(x2['sec'][-1]) == 6 and not no_caben(W2, x2['sW'], x2['paradas']),
           'con las puntas primero, cada una en su sentido, seis paradas cada uno: %s' % ' '.join(x2['paradas']))
        x3 = r['res'].get('bus-993')
        ok(x3['sin_horas'] == 4 and x3['minutos'] == {1: None, -1: None} and minutos_de(next(l for l in r['nuevas'] if l['id'] == 'bus-993'), x3) == (25, 25)
           and x3['frecuencia'] == '2 salidas/día',
           'la 993, sin horas de paso: sus 4 viajes se ven, sus minutos del GTFS no se saben (0) y van los de «minutos» '
           '(25); su frase, de sus viajes (%s)' % x3['frecuencia'])
        ok(x0['sin_horas'] == 0 and x0['minutos'][1] and x0['minutos'][-1], 'la 990, con horas de paso: sus minutos, del GTFS')
        ok(G.hora(x0['servicio'][0]) == '08:00', 'el servicio empieza con la primera salida (%s)' % G.hora(x0['servicio'][0]))
        ok(set(r['cat_nuevas']) == {'99002', '99004'} and r['cambia'][B]['s'] and '99001' in r['cambia'][B]['s'],
           'al catalogo, la nueva y la del ramal; la de enfrente, al «s» de la B')
        ok(r['cambia']['99004']['l'] == ['990'] and '990' in r['cambia'][B]['l'] and '991' in r['cambia'][Gs[1]]['l'],
           'el campo «l»: la nueva lleva la 990, la B tambien, y la circular sus paradas')
        ok(escribir(r, ruta), 'se escribe')
        s = io.open(ruta, encoding='utf-8').read()
        bien, dice = es_js(ruta)
        n_base = len(re.findall(r'\bid:"(?:bus|tram)-', base))
        ok(bien is True and dice.split()[0] == str(n_base + 4),
           'el fichero escrito es JavaScript, con node, y lleva las %d lineas de antes y las 4 nuevas (%s)' % (n_base, dice))
        viejo = G.RAIZ
        G.RAIZ = tmp
        try:
            lineas, _, _ = G.leer_red_app({})
        finally:
            G.RAIZ = viejo
        l990 = [l for l in lineas if l['id'] == 'bus-990']
        ok(len(l990) == 1 and l990[0]['paradas'] == x0['paradas'] and l990[0]['frecuencia'] == '5-6 salidas/día',
           'el robot de los horarios la lee del fichero, con su recorrido y su frecuencia')
        v990 = s[s.index('id:"bus-990"'):]
        v990 = v990[:v990.index('\n  },')]
        ok('los ramales de algunos viajes' in ' '.join(v990.replace('\n       ', ' ').split()),
           'el ramal de la 990 (un viaje de seis, por la parada a 900 m) se dibuja en viaVuelta')
        ok('nota:{ es:"Aviso de prueba (es).", en:"Aviso de prueba (en).",' in s and 'precio:"1,45 €", precioDesde:true,' in s
           and 'viaVuelta:' in s and s.count(CABECERA) == 1, 'el aviso en los once idiomas, el precio, viaVuelta y la cabecera')
        ok(s.count('"99002": {') == 1 and s.count('"99004": {') == 1, 'las dos paradas nuevas, una vez en el catalogo')
        b993 = s[s.index('id:"bus-993"'):]
        b993 = b993[:b993.index('\n  },')]
        b993 = ' '.join(b993.replace('\n       ', ' ').split())     # el comentario, en renglones: junto
        ok('minutos:25, minutosVuelta:25,' in b993 and 'TITSA no da en el GTFS sus horas de paso (4 de sus 4 viajes' in b993
           and 'los minutos, de la web de TITSA' in b993, 'la 993 se escribe con los minutos de «minutos» y lo dice su comentario')
        r2 = corre()
        ok(not r2['nuevas'] and len(r2['ya']) == 4 and not escribir(r2, ruta) and io.open(ruta, encoding='utf-8').read() == s,
           'otra vez: las dos ya estan, no se escribe nada y el fichero queda igual')
        # lo que tiene que parar
        copia()
        for desc, cambio in (
                ('una del JSON que no esta en el GTFS', lambda e: e['lineas'].append({'numero': '995', 'nombre': 'X', 'tipo': 'sur', 'color': '#000000', 'fuentes': ['p']})),
                ('un aviso sin el rumano', lambda e: e['lineas'][0]['nota'].pop('ro')),
                ('sin fuentes', lambda e: e['lineas'][1].update(fuentes=[])),
                ('un tipo que no es del panel', lambda e: e['lineas'][1].update(tipo='urbana')),
                ('un color en minusculas', lambda e: e['lineas'][1].update(color='#004d40')),
                ('«empieza» que no es una punta', lambda e: e['lineas'][0].update(empieza=B)),
                ('la circular sin empezar en «empieza»', lambda e: e['lineas'][1].update(empieza=Gs[2])),
                ('un precio mal escrito', lambda e: e['lineas'][0].update(precio='1.45€')),
                ('unos minutos que no son un numero', lambda e: e['lineas'][3].update(minutos='30 min'))):
            e = json.loads(json.dumps(espec))
            cambio(e)
            try:
                corre(e)
                ok(False, 'PARA con %s' % desc)
            except Para as p:
                ok(True, 'PARA con %s (%s)' % (desc, str(p)[:90]))
        ok(io.open(ruta, encoding='utf-8').read() == base, 'y despues de parar, el fichero sigue como estaba')
        # 19-12-2026: una parada quitada, como la 2233 (Pico Ingles) de la 673: la 994 va de A a C por B y vuelve, y se le
        # quita la C; la C la lleva ya en su «l», como la 2233 llevaba la 673
        v994 = [('994', 'q%d' % k, 'IDA', 'F9', 'W', [A, B, C], 4) for k in range(3)] + \
               [('994', 'u%d' % k, 'VUELTA', 'F10', 'W', [C, B, A], 4) for k in range(3)]
        zip4 = R.gtfs_de_prueba(v994, gt, {'F9': tramo(A, B, C), 'F10': tramo(C, B, A)})
        copia()
        t = io.open(ruta, encoding='utf-8').read()
        rg = re.search(r'\n  "%s": \{[^\n]*\}' % C, t).group(0)
        rg2 = rg.replace('l:[', 'l:["994",') if 'l:[' in rg else rg[:-1].rstrip() + ', l:["994"] }'
        io.open(ruta, 'w', encoding='utf-8', newline='\n').write(t.replace(rg, rg2))
        io.open(quit_ruta, 'w', encoding='utf-8').write(json.dumps({'quitar': [
            {'linea': '994', 'parada': C, 'nombre': 'la C', 'desde': '2099-01-01', 'fuentes': ['de prueba'], 'jerome': 'de prueba'}]}))
        con_espec({'_': ['de prueba'], 'lineas': [{'numero': '994', 'nombre': 'Prueba — Sin su ultima parada', 'tipo': 'municipal',
                                                   'color': '#33691E', 'empieza': A, 'fuentes': ['de prueba']}]})
        r4 = calcular(io.BytesIO(zip4), tmp)
        x4 = r4['res']['bus-994']
        ok(x4['paradas'] == [A, B] and x4['quitadas'] == [C] and x4['viajes'] == 6,
           'una parada quitada (la C de la 994, como el Pico Ingles de la 673): fuera del recorrido (%s), y los 6 viajes casan'
           % ' '.join(x4['paradas']))
        via4, via4v, _ = trazado_de(r4, x4)
        dm = lambda p, k: G.metros(tuple(r4['coords'][k]), tuple(p))
        ok(dm(via4[0], A) < 30 and dm(via4[-1], B) < 30 and R.a_polilinea_m(r4['coords'][C], via4) > dm(via4[-1], B) + 100
           and not via4v, 'el trazado, cortado en sus puntas: de A (%d m) a B (%d m), sin llegar a la C (%d m), y sin vuelta aparte'
           % (dm(via4[0], A), dm(via4[-1], B), R.a_polilinea_m(r4['coords'][C], via4)))
        lC = (r4['cambia'].get(C) or r4['g']['cat'][C])['l'] or []     # el «l» que va a tener la C: el nuevo o el de antes
        ok('994' not in lC and '994' in r4['cambia'][B]['l'],
           'el «l»: la C ya no la lleva (la llevaba), la B si')
        ok(escribir(r4, ruta), 'se escribe')
        s4 = io.open(ruta, encoding='utf-8').read()
        b994 = s4[s4.index('id:"bus-994"'):]
        b994 = ' '.join(b994[:b994.index('\n  },')].replace('\n       ', ' ').split())
        rc = re.search(r'\n  "%s": \{[^\n]*\}' % C, s4).group(0)
        ok('Sin la %s (' % C in b994 and 'tools/datos/paradas-quitadas.json' in b994 and '"994"' not in rc and es_js(ruta)[0] is not False,
           'se escribe sin la C, lo dice su comentario, el renglon de la C ya no la lleva y el fichero es JavaScript')
        io.open(quit_ruta, 'w', encoding='utf-8').write(json.dumps({'quitar': []}))
        r5 = calcular(io.BytesIO(zip4), tmp)
        ok(not r5['nuevas'], 'otra vez, ya esta: no se toca')
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    print('RESULTADO: %d fallo(s)' % len(fallos))
    return 1 if fallos else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
