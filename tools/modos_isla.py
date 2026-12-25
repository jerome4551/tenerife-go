#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
modos_isla.py — la isla de los tres modos (modulos/modos-dia.js), del poligono oficial.

    python3 tools/modos_isla.py               # escribe el bloque ISLA en modulos/modos-dia.js (pide shapely)
    python3 tools/modos_isla.py --comprobar   # el dibujo que hay, ¿es la isla y su reparto? (Python solo)

QUE ES
  Las dos mitades de Tenerife, Norte y Sur, que se tocan en «¿Por qué zona?» del
  planificador, y la raya que las separa: tres trazos SVG encima del relieve de
  «Cruce la isla» (datos/cuerpo/isla-relieve-dia.webp), en su misma proyeccion
  (islaP() de modulos/cuerpo.js, leida del modulo). Con esos numeros se pone
  tambien cada parada de la ruta del dia en su sitio, por su latitud y longitud.

DE DONDE SALE
  Del poligono oficial de los municipios (Cabildo; tools/municipio.py), con el
  reparto de tools/zonas_lugares.py: 19 municipios al Norte y 12 al Sur. Nada
  dibujado a ojo.

COMO SE HACE
  Se unen los municipios de cada zona; la isla entera y la raya que las separa se
  simplifican por separado, y la isla se parte por la raya: asi las dos mitades
  casan sin hueco ni solape. Los islotes no salen (la raya de un movil no los ve).

QUE COMPRUEBA --comprobar (en auditar.sh)
  0. La proyeccion es la de hoy en modulos/cuerpo.js: si alli cambia, el relieve se
     vuelve a pintar y esto tambien.
  1. El area de cada mitad es la del poligono (con menos del 1,5 % de diferencia).
  2. Cada lugar de la app cae en la mitad de su municipio, o a menos de 1 km de
     ella: lo que se pierde al simplificar la costa y la raya.
"""
import io
import json
import math
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cuerpo_isla_relieve as R  # noqa: E402
import municipio as M  # noqa: E402
import zonas_lugares as Z  # noqa: E402

JS = os.path.join(M.RAIZ, 'modulos', 'modos-dia.js')
INI, FIN = '/* >>> isla: la escribe tools/modos_isla.py */', '/* <<< isla */'
KM_MAX = 1.0


def proyeccion():
    p = R.proyeccion()
    return {'x0': p['ISLA_LON'][0], 'y0': p['ISLA_LAT'][1], 'kx': round(p['k'] * p['esc'], 4), 'ky': round(p['esc'], 4),
            'm': p['ISLA_M'], 'w': p['ISLA_W'], 'h': p['ISLA_H']}


def anillos():
    """{'norte': [anillo, …], 'sur': […]}: los de cada municipio, en (lng, lat)"""
    por, _ = M.cargar()
    out = {'norte': [], 'sur': []}
    for n, ans in por.items():
        out[Z.ZONA[M.ALIAS.get(n, n)]].extend(ans)
    return out


def hacer():
    from shapely.geometry import LineString, Polygon
    from shapely.ops import linemerge, split, unary_union
    mayor = lambda g: max(g.geoms, key=lambda x: x.area) if hasattr(g, 'geoms') else g
    larga = lambda g: max(g.geoms, key=lambda x: x.length) if hasattr(g, 'geoms') else g
    an = anillos()
    N, S = [mayor(unary_union([Polygon(a).buffer(0) for a in an[z]]).buffer(4e-4).buffer(-4e-4)) for z in ('norte', 'sur')]
    isla = Polygon(mayor(unary_union([N, S]).buffer(12e-4).buffer(-12e-4)).exterior)
    d = N.exterior.intersection(isla.buffer(-18e-4))
    raya = larga(linemerge(d) if d.geom_type == 'MultiLineString' else d).simplify(24e-4)
    cs = list(raya.coords)

    def alarga(p, q, f=.02):
        dx, dy = p[0] - q[0], p[1] - q[1]
        n = math.hypot(dx, dy)
        return (p[0] + dx / n * f, p[1] + dy / n * f)
    raya = LineString([alarga(cs[0], cs[2])] + cs + [alarga(cs[-1], cs[-3])])
    dos = sorted(split(isla.simplify(19e-4), raya).geoms, key=lambda x: -x.area)[:2]
    nn = max(dos, key=lambda x: x.intersection(N).area / x.area)
    ss = [x for x in dos if x is not nn][0]
    r = proyeccion()

    def camino(cs, fin=''):
        out, ant = [], None
        for x, y in cs:
            X, Y = round((x - r['x0']) * r['kx'] + r['m'], 1), round((r['y0'] - y) * r['ky'] + r['m'], 1)
            out.append('M%g %g' % (X, Y) if ant is None else 'l%g %g' % (round(X - ant[0], 1), round(Y - ant[1], 1)))
            ant = (X, Y)
        return ''.join(out).replace(' -', '-') + fin
    r['norte'], r['sur'] = [camino(list(p.exterior.coords)[:-1], 'z') for p in (nn, ss)]
    r['raya'] = camino(larga(raya.intersection(nn.buffer(1e-4))).coords)
    return r


def bloque(r):
    return '%s\n  var ISLA = {\n    x0: %s, y0: %s, kx: %s, ky: %s, m: %s, w: %g, h: %g,\n    norte: %s,\n    sur: %s,\n    raya: %s\n  };\n  %s' % (
        INI, r['x0'], r['y0'], r['kx'], r['ky'], r['m'], r['w'], r['h'], json.dumps(r['norte']), json.dumps(r['sur']), json.dumps(r['raya']), FIN)


def leer(s):
    i, j = s.find(INI), s.find(FIN)
    if i < 0 or j < i:
        sys.exit('  no encuentro el bloque de la isla en modulos/modos-dia.js')
    b = s[i:j]
    r = {k: float(re.search(r'\b%s: (-?[\d.]+)' % k, b).group(1)) for k in ('x0', 'y0', 'kx', 'ky', 'm', 'w', 'h')}
    for z in ('norte', 'sur'):
        r[z] = re.search(r'\b%s: "([^"]+)"' % z, b).group(1)
    return r


def puntos(camino):
    """de «M4 112.4l1.4-0.7…z» a [(x, y), …]"""
    out = []
    for letra, resto in re.findall(r'([Ml])([^Mlz]*)', camino):
        x, y = [float(v) for v in re.findall(r'-?\d*\.?\d+', resto)]
        out.append((x, y) if letra == 'M' else (out[-1][0] + x, out[-1][1] + y))
    return out


def area(p):
    return abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))) / 2


def dentro(x, y, p):
    si = False
    for i in range(len(p)):
        (x1, y1), (x2, y2) = p[i], p[i - 1]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            si = not si
    return si


def lejos(x, y, p):
    m = 1e9
    for i in range(len(p)):
        (x1, y1), (x2, y2) = p[i], p[i - 1]
        dx, dy = x2 - x1, y2 - y1
        t = max(0, min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy or 1)))
        m = min(m, math.hypot(x - x1 - t * dx, y - y1 - t * dy))
    return m


def enclave(an, ans):
    """un municipio rodeado por otro (en el poligono, el de fuera no lleva el hueco): ya cuenta en el"""
    ps = an[::max(1, len(an) // 24)]
    return any(o is not an and area(o) > area(an) and all(dentro(x, y, o) or lejos(x, y, o) < .3 for x, y in ps) for o in ans)


def comprobar():
    r = leer(io.open(JS, encoding='utf-8').read())
    P = {z: puntos(r[z]) for z in ('norte', 'sur')}
    px = lambda lng, lat: ((lng - r['x0']) * r['kx'] + r['m'], (r['y0'] - lat) * r['ky'] + r['m'])
    km = 111.2 / r['ky']
    mal = 0
    hoy = proyeccion()
    if any(abs(r[k] - hoy[k]) > 1e-4 for k in hoy):
        mal += 1
        print('  LA PROYECCION NO ES LA DE modulos/cuerpo.js (%s): hay que volver a pasar el guion' % hoy)
    else:
        print('  la proyeccion es la del relieve de «Cruce la isla»: si')
    for z, ans in anillos().items():
        ans = [[px(x, y) for x, y in an] for an in ans]
        a, b = area(P[z]), sum(area(an) for an in ans if not enclave(an, ans))
        d = 100 * (a - b) / b
        ok = abs(d) < 1.5
        mal += not ok
        print('  %-6s %4d puntos; area frente al poligono oficial: %+.2f %%%s' % (z, len(P[z]), d, '' if ok else '   <-- NO ES ESA MITAD'))
    peor, n, lug = (0, ''), 0, M._lugares()
    for i, (zs, m, _) in sorted(Z.calcular().items()):
        p = lug[i]
        x, y = px(p['lng'], p['lat'])
        d = min(0 if dentro(x, y, P[z]) else lejos(x, y, P[z]) * km for z in zs)
        n += 1
        peor = max(peor, (d, i))
        if d > KM_MAX:
            mal += 1
            print('    <--  %s (%s) cae a %.1f km de su mitad' % (i, m, d))
    print('  lugares: %d; el que mas lejos cae de la mitad de su municipio: %s, a %.2f km' % (n, peor[1], peor[0]))
    print('  todo en orden' if not mal else '  *** %d cosa(s) que mirar ***' % mal)
    return 1 if mal else 0


def main():
    if '--comprobar' in sys.argv[1:]:
        return comprobar()
    r = hacer()
    if '--ver' in sys.argv[1:]:
        print(bloque(r))
        return 0
    s = io.open(JS, encoding='utf-8').read()
    leer(s)
    io.open(JS, 'w', encoding='utf-8').write(s[:s.find(INI)] + bloque(r) + s[s.find(FIN) + len(FIN):])
    print('  escrito en modulos/modos-dia.js: Norte %d y Sur %d caracteres' % (len(r['norte']), len(r['sur'])))
    return comprobar()


if __name__ == '__main__':
    sys.exit(main())
