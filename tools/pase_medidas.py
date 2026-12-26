#!/usr/bin/env python3
"""tools/pase_medidas.py: los km, el tiempo, los tramos y el camino de las rutas del «Pase» (RUTAS, en modulos/pase.js).

    python3 tools/pase_medidas.py            pide a OSRM las ocho rutas y dice que cambia
    python3 tools/pase_medidas.py --escribir y lo escribe en modulos/pase.js

Hace falta red. Se manda lo mismo que la app: solo las paradas (de places[], en index.html), y
continue_straight=false, para que deje dar la vuelta en una parada. Sin eso, la de Anaga daba un rodeo de
9 km: 43 km donde son 34 (26 de diciembre de 2026, nota 163). El tiempo lleva la regla de pedirTrazado() de
modulos/pase.js: cada tramo no baja de 35 km/h si es corto, de 42 hasta 40 km y de 60 por encima. El camino (c) es la
polilinea simplificada de OSRM (© colaboradores de OpenStreetMap, ODbL): se ve sin conexion y mientras llega el detalle.
"""
import io, json, os, re, sys, time, urllib.request

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PASE, INDEX = os.path.join(R, 'modulos', 'pase.js'), os.path.join(R, 'index.html')


def medir(tramos):
    s = 0
    for m, seg in tramos:
        km = m / 1000
        s += max(seg, km / (35 if km < 15 else 42 if km < 40 else 60) * 3600)
    return s


def main():
    pase, index = io.open(PASE, encoding='utf-8').read(), io.open(INDEX, encoding='utf-8').read()
    a = pase.index('var RUTAS = ['); bloque = pase[a:pase.index('];', a)]
    cambia = 0
    for r in re.finditer(r"\{ id: '(\w+)', paradas: \[([^\]]*)\], m: (\d+), s: (\d+), t: \[([^\]]*)\],\s*c: '((?:[^'\\]|\\.)*)' \}", bloque):
        pts = []
        for i in re.findall(r"'([^']+)'", r.group(2)):
            f = re.search(r'\{ id:"%s",.{0,400}?lat:(-?[\d.]+), lng:(-?[\d.]+)' % re.escape(i), index, re.S)
            if not f:
                sys.exit('no esta en places[]: ' + i)
            pts.append('%.5f,%.5f' % (float(f.group(2)), float(f.group(1))))
        url = 'https://router.project-osrm.org/route/v1/driving/' + ';'.join(pts) + '?overview=simplified&geometries=polyline&steps=false&continue_straight=false'
        with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'tenerife-go/pase_medidas'}), timeout=30) as q:
            d = json.load(q)
        ruta = d['routes'][0]; legs = [(x['distance'], x['duration']) for x in ruta['legs']]
        nueva = "{ id: '%s', paradas: [%s], m: %d, s: %d, t: %s,\n      c: '%s' }" % (r.group(1), r.group(2), round(ruta['distance']), round(medir(legs)), json.dumps([round(m) for m, _ in legs]), ruta['geometry'].replace('\\', '\\\\'))
        antes = r.group(0)
        print('%-6s %6.1f km  %s' % (r.group(1), ruta['distance'] / 1000, 'igual' if nueva == antes else 'CAMBIA (era %.1f km)' % (int(r.group(3)) / 1000)))
        if nueva != antes:
            cambia += 1
            pase = pase.replace(antes, nueva)
        time.sleep(1.2)   # el servidor de prueba de OSRM: como mucho, una por segundo
    if cambia and '--escribir' in sys.argv:
        io.open(PASE, 'w', encoding='utf-8').write(pase)
        print('escrito en modulos/pase.js')


if __name__ == '__main__':
    main()
