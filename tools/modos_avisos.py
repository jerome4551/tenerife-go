#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
modos_avisos.py — las tres zonas de aviso de AEMET en la isla de los modos (modulos/modos-hoy.js).

    python3 tools/modos_avisos.py               # escribe el bloque en modulos/modos-hoy.js (pide shapely)
    python3 tools/modos_avisos.py --comprobar   # lo que hay, ¿son las zonas de AEMET? (Python solo)

QUE ES
  La isla de «Avisos oficiales», en sus tres zonas: Norte de Tenerife (659601), Área metropolitana (659602) y Este, sur y
  oeste (659603), cada una con su costa, que tiene sus propios avisos (659601C…). Y los 31 municipios: su ficha en la app,
  su codigo del INE (el de su pagina en aemet.es) y su zona.

DE DONDE SALE
  El reparto lo dice AEMET: cada municipio va a la zona que mas lo cubre en los contornos que ella manda con sus avisos
  (tools/pruebas/aemet/, los del 11 de octubre de 2026). El que menos, Santiago del Teide, cae un 83 % en la suya; los
  demas, un 85 % o mas. La forma, del poligono oficial de los municipios (Cabildo; tools/municipio.py), que tiene la costa
  de verdad: los contornos de AEMET van con dos decimales, y encima del relieve se salian al mar. El codigo, de
  datos/osm-geofabrik/municipios/ (cod_ine).

QUE COMPRUEBA --comprobar (en auditar.sh)
  1. La proyeccion es la de la isla de «Mi día» (modulos/modos-dia.js).
  2. Cada municipio esta en la zona que mas lo cubre en los contornos de AEMET.
  3. El area dibujada de cada zona es la de sus municipios (menos del 2 % de diferencia), y cada pueblo cae dentro de la suya.
  4. Los 31 municipios, con su ficha en la app y el codigo que les da el INE.
"""
import io
import json
import math
import os
import re
import sys
import tarfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import modos_isla as I  # noqa: E402
import municipio as M  # noqa: E402

JS = os.path.join(M.RAIZ, 'modulos', 'modos-hoy.js')
INI, FIN = '/* >>> avisos: los escribe tools/modos_avisos.py */', '/* <<< avisos */'
AEMET = os.path.join(M.RAIZ, 'tools', 'pruebas', 'aemet', 'Z_CAP_C_LEMM_20261011215001_AFAP6596.tar.gz')
INE = os.path.join(M.RAIZ, 'datos', 'osm-geofabrik', 'municipios', 'municipios_tenerife_simplificado.geojson')
ZONAS = (('n', '659601'), ('m', '659602'), ('e', '659603'))


def contornos():
    """{'659601': [(lng, lat), …], …}: los de AEMET, de sus mensajes de lluvia (los de tierra)"""
    out = {}
    with tarfile.open(AEMET) as t:
        for n in t.getnames():
            if 'PRP1' not in n:
                continue
            s = t.extractfile(n).read().decode('utf-8')
            for b in re.findall(r'<area>(.*?)</area>', s, re.S):
                c = re.search(r'<value>(65960[123])</value>', b)
                p = re.search(r'<polygon>([^<]*)</polygon>', b)
                if c and p:
                    out[c.group(1)] = [(float(x.split(',')[1]), float(x.split(',')[0])) for x in p.group(1).split()]
    return out


def codigos():
    d = json.load(io.open(INE, encoding='utf-8'))
    return {f['properties']['nombre']: f['properties']['cod_ine'] for f in d['features']}


def pueblos():
    """{municipio: (id de su ficha, lat, lng)}: las 31 de «ciudad»"""
    s = io.open(os.path.join(M.RAIZ, 'index.html'), encoding='utf-8').read()
    ids = re.findall(r"id:\s*['\"]([a-z0-9-]+)['\"][^\n]{0,160}?category:\s*['\"]ciudad['\"]", s)
    l, out = M._lugares(), {}
    for i in ids:
        p = l[i]
        # un pueblo pegado al mar puede caer unos metros fuera del poligono: el municipio mas cercano
        m = M.de(p['lat'], p['lng']) or min((M.ALIAS.get(n, n) for n in M.cargar()[0]), key=lambda n: M.metros_a(p['lat'], p['lng'], n))
        out[m] = (i, p['lat'], p['lng'])
    return out


def reparto():
    """{municipio: (zona, tanto por ciento que cubre)}, con una rejilla de puntos dentro de cada uno: sin shapely"""
    por = {n: [a[::max(1, len(a) // 220)] for a in ans if len(a) > 40] for n, ans in M.cargar()[0].items()}   # con 220 vertices sobra para un porcentaje
    z, out = contornos(), {}
    for n, ans in por.items():
        an = max(ans, key=I.area)
        xs, ys = [p[0] for p in an], [p[1] for p in an]
        cuenta, todos, N = {k: 0 for k, _ in ZONAS}, 0, 26
        otros = [max(a, key=I.area) for m, a in por.items() if m != n and I.area(max(a, key=I.area)) < I.area(an)]
        for i in range(N):
            for j in range(N):
                x, y = min(xs) + (max(xs) - min(xs)) * (i + .5) / N, min(ys) + (max(ys) - min(ys)) * (j + .5) / N
                if not I.dentro(x, y, an) or any(I.dentro(x, y, o) for o in otros):
                    continue
                todos += 1
                for k, c in ZONAS:
                    if I.dentro(x, y, z[c]):
                        cuenta[k] += 1
        k = max(cuenta, key=cuenta.get)
        out[M.ALIAS.get(n, n)] = (k, 100.0 * cuenta[k] / todos)
    return out


def hacer():
    from shapely.geometry import LineString, Point, Polygon
    from shapely.ops import linemerge, split, unary_union
    mayor = lambda g: max(g.geoms, key=lambda x: x.area) if hasattr(g, 'geoms') else g
    larga = lambda g: max(g.geoms, key=lambda x: x.length) if hasattr(g, 'geoms') else g
    por, _ = M.cargar()
    rep = reparto()
    U = {k: mayor(unary_union([Polygon(a).buffer(0) for n, ans in por.items() if rep[M.ALIAS.get(n, n)][0] == k for a in ans]).buffer(4e-4).buffer(-4e-4)) for k, _ in ZONAS}
    isla = Polygon(mayor(unary_union(list(U.values())).buffer(12e-4).buffer(-12e-4)).exterior)
    dentro = isla.buffer(-18e-4)

    def raya(k):
        d = U[k].exterior.intersection(dentro)
        return larga(linemerge(d) if d.geom_type == 'MultiLineString' else d).simplify(24e-4)

    def alarga(l, f=.02):
        cs = list(l.coords)

        def mas(p, q):
            dx, dy = p[0] - q[0], p[1] - q[1]
            n = math.hypot(dx, dy)
            return (p[0] + dx / n * f, p[1] + dy / n * f)
        return LineString([mas(cs[0], cs[2])] + cs + [mas(cs[-1], cs[-3])])
    sim = isla.simplify(19e-4)
    rm = raya('m')
    dos = sorted(split(sim, alarga(rm)).geoms, key=lambda x: -x.area)[:2]
    m = max(dos, key=lambda x: x.intersection(U['m']).area / x.area)
    resto = [x for x in dos if x is not m][0]
    # la raya entre el Norte y el resto: la del Norte que no toca el Area metropolitana, llevada hasta la de esta
    d = U['n'].exterior.intersection(dentro).difference(U['m'].buffer(30e-4))
    cs = list(larga(linemerge(d) if d.geom_type == 'MultiLineString' else d).simplify(24e-4).coords)
    if Point(cs[0]).distance(rm) > Point(cs[-1]).distance(rm):
        cs.reverse()
    q = rm.interpolate(rm.project(Point(cs[0])))
    cs = [(q.x + (q.x - cs[0][0]) * 2, q.y + (q.y - cs[0][1]) * 2)] + cs + [(cs[-1][0] + (cs[-1][0] - cs[-3][0]) * 3, cs[-1][1] + (cs[-1][1] - cs[-3][1]) * 3)]
    dos = sorted(split(resto, LineString(cs)).geoms, key=lambda x: -x.area)[:2]
    n = max(dos, key=lambda x: x.intersection(U['n']).area / x.area)
    e = [x for x in dos if x is not n][0]
    r = I.proyeccion()

    def camino(cs, fin=''):
        out, ant = [], None
        for x, y in cs:
            X, Y = round((x - r['x0']) * r['kx'] + r['m'], 1), round((r['y0'] - y) * r['ky'] + r['m'], 1)
            out.append('M%g %g' % (X, Y) if ant is None else 'l%g %g' % (round(X - ant[0], 1), round(Y - ant[1], 1)))
            ant = (X, Y)
        return ''.join(out).replace(' -', '-') + fin
    Z, borde = {}, sim.exterior.buffer(2e-5)
    for (k, c), g in zip(ZONAS, (n, m, e)):
        co = g.exterior.intersection(borde)
        co = larga(linemerge(co) if co.geom_type == 'MultiLineString' else co)
        q = g.representative_point() if not g.contains(g.centroid) else g.centroid
        # el punto mas hondo de la zona: ahi va su letrero
        x0, y0, x1, y1 = g.bounds
        q = max((Point(x0 + (x1 - x0) * i / 40, y0 + (y1 - y0) * j / 40) for i in range(1, 40) for j in range(1, 40)),
                key=lambda p: g.exterior.distance(p) if g.contains(p) else -1)
        Z[k] = {'c': c, 'p': camino(list(g.exterior.coords)[:-1], 'z'), 'o': camino(list(co.coords)), 'lat': round(q.y, 4), 'lng': round(q.x, 4)}
    ine, pu = codigos(), pueblos()
    mu = []
    for nombre, (i, _, _) in pu.items():
        cod = [v for k, v in ine.items() if k == nombre or k.startswith(nombre)]
        mu.append([i, cod[0], rep[nombre][0], nombre])
    return Z, sorted(mu, key=lambda x: x[1])


def bloque(Z, mu):
    a = ',\n'.join('    %s: { c: %s, lat: %s, lng: %s,\n      p: %s,\n      o: %s }' % (k, json.dumps(z['c']), z['lat'], z['lng'], json.dumps(z['p']), json.dumps(z['o'])) for k, z in Z.items())
    b = ',\n    '.join(', '.join("['%s', '%s', '%s']" % (i, c, z) for i, c, z, _ in mu[j:j + 5]) for j in range(0, len(mu), 5))
    return '%s\n  /* cada zona: su codigo, donde va su letrero, su dibujo y su costa */\n  var ZONAS = {\n%s\n  };\n  /* cada municipio: su ficha, su codigo del INE (el de su pagina en aemet.es) y su zona de aviso */\n  var MUNIS = [\n    %s\n  ];\n  %s' % (INI, a, b, FIN)


def leer(s):
    i, j = s.find(INI), s.find(FIN)
    if i < 0 or j < i:
        sys.exit('  no encuentro el bloque de los avisos en modulos/modos-hoy.js')
    b = s[i:j]
    Z = {k: {'c': c, 'lat': float(la), 'lng': float(lo), 'p': p, 'o': o} for k, c, la, lo, p, o in
         re.findall(r'\b([nme]): \{ c: "(\d+)", lat: ([\d.-]+), lng: ([\d.-]+),\s*p: "([^"]+)",\s*o: "([^"]+)" \}', b)}
    return Z, [list(x) for x in re.findall(r"\['([a-z0-9-]+)', '(\d{5})', '([nme])'\]", b)]


def comprobar():
    Z, mu = leer(io.open(JS, encoding='utf-8').read())
    dia = I.leer(io.open(I.JS, encoding='utf-8').read())
    r, mal = I.proyeccion(), 0
    ok = all(abs(dia[k] - r[k]) < 1e-4 for k in r)
    mal += not ok
    print('  la proyeccion es la de la isla de «Mi día»: %s' % ('si' if ok else 'NO'))
    px = lambda lng, lat: ((lng - r['x0']) * r['kx'] + r['m'], (r['y0'] - lat) * r['ky'] + r['m'])
    rep, ine, pu, por = reparto(), codigos(), pueblos(), M.cargar()[0]
    P = {k: I.puntos(z['p']) for k, z in Z.items()}
    for k, c in ZONAS:
        ans = [[px(x, y) for x, y in an] for n, a in por.items() if rep[M.ALIAS.get(n, n)][0] == k for an in a]
        a, b = I.area(P[k]), sum(I.area(an) for an in ans if not I.enclave(an, ans))
        d = 100 * (a - b) / b
        ok = Z[k]['c'] == c and abs(d) < 2 and I.dentro(*px(Z[k]['lng'], Z[k]['lat']), P[k])
        mal += not ok
        print('  %s %3d puntos; area frente a sus municipios: %+.2f %%%s' % (c, len(P[k]), d, '' if ok else '   <-- NO ES ESA ZONA'))
    porid = {i: (n, la, lo) for n, (i, la, lo) in pu.items()}
    peor = (101, '')
    if len(mu) != 31 or set(i for i, _, _ in mu) != set(porid):
        mal += 1
        print('  *** no son los 31 municipios: %d' % len(mu))
    for i, c, z in mu:
        n, la, lo = porid.get(i, ('?', 0, 0))
        k, p = rep.get(n, ('?', 0))
        peor = min(peor, (p, n))
        if k != z or not any((a == n or a.startswith(n)) and v == c for a, v in ine.items()):
            mal += 1
            print('    <--  %s: %s, zona %s; el INE y AEMET dicen otra cosa (%s)' % (i, c, z, k))
        x, y = px(lo, la)
        if not I.dentro(x, y, P[z]) and I.lejos(x, y, P[z]) * 111.2 / r['ky'] > .6:
            mal += 1
            print('    <--  %s cae fuera de su zona' % i)
    print('  31 municipios; el que menos cae en su zona de AEMET: %s, un %.0f %%' % (peor[1], peor[0]))
    print('  todo en orden' if not mal else '  *** %d cosa(s) que mirar ***' % mal)
    return 1 if mal else 0


def main():
    if '--comprobar' in sys.argv[1:]:
        return comprobar()
    Z, mu = hacer()
    if '--ver' in sys.argv[1:]:
        print(bloque(Z, mu))
        return 0
    s = io.open(JS, encoding='utf-8').read()
    leer(s)
    io.open(JS, 'w', encoding='utf-8').write(s[:s.find(INI)] + bloque(Z, mu) + s[s.find(FIN) + len(FIN):])
    print('  escrito en modulos/modos-hoy.js: ' + ', '.join('%s %d caracteres' % (z['c'], len(z['p'])) for z in Z.values()))
    return comprobar()


if __name__ == '__main__':
    sys.exit(main())
