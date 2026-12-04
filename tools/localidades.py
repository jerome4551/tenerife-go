#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
localidades.py — los pueblos, barrios y parajes del mapa de la isla, para sugerirlos en «A→B».

    python3 tools/localidades.py               # escribe datos/localidades.json
    python3 tools/localidades.py --comprobar   # datos/localidades.json, ¿al dia?

POR QUE (4 de diciembre de 2026, nota 102)
  El buscador de direcciones de «A→B» pedia sugerencias a Nominatim, el buscador
  de OpenStreetMap, a cada pausa al escribir. Su politica de uso lo prohibe
  (del autocompletado dice «you must not implement such a service on the
  client side») y pide como mucho una peticion por segundo entre todos los
  usuarios de la app (https://operations.osmfoundation.org/policies/nominatim/).
  Ahora, mientras se escribe, la app sugiere con lo que ya lleva dentro: sus
  lugares y los nombres de este fichero. A Nominatim solo se le pregunta cuando
  el usuario lo pide (el boton «→» o la fila «Buscar … en OpenStreetMap»).

DE DONDE SALE CADA NOMBRE
  De mapa/tenerife-base.pmtiles, el mapa de OpenStreetMap que viaja dentro de la
  app (capa «places», propiedad «name»): los mismos rotulos que pinta el mapa de
  la isla, de la ciudad al paraje. Nada se escribe a mano. Cada nombre lleva:
  - su punto, el del nodo de OpenStreetMap, sacado de la tesela de mas detalle
    en que sale (z13: una unidad de tesela son unos 1,1 m);
  - su clase, la de OpenStreetMap (city, town, village, suburb, hamlet,
    quarter, neighbourhood, isolated_dwelling, farm, locality);
  - su municipio, por el poligono del Cabildo (tools/municipio.py, el mismo que
    usan las fichas).
  El mismo nodo sale en varias teselas y niveles: se queda una vez. Dos sitios
  con el mismo nombre (hay un San Isidro en Granadilla y otro en El Rosario) son
  dos filas: por eso la sugerencia ensena el municipio.

LO QUE NO ENTRA
  - Lo que cae fuera de los 31 municipios (un bajo en el mar, un pueblo de otra
    isla): desde ahi no se puede trazar una ruta. Se cuenta y se dice. El
    poligono del Cabildo corta la costa unos metros tierra adentro, asi que una
    punta o un muelle a menos de 50 m de su raya si entra, con ese municipio.
  - Las calles: el mapa base solo trae las carreteras y las calles principales, y
    una carretera no es un punto. Para una direccion con su calle, la app
    pregunta a OpenStreetMap cuando se le pide.

EL FICHERO
  datos/localidades.json, una fila por linea para que los cambios se lean:
    "tipos":      las clases, en el orden en que se sugieren los que casan igual
                  de bien: de la ciudad al paraje, y las zonas turisticas (que en
                  OpenStreetMap son «suburb»: Costa Adeje, El Medano) antes que
                  los caserios y los barrios. Entre los caserios y los barrios
                  la app pone sus propios lugares
    "municipios": los 31, por orden alfabetico
    "lugares":    [nombre, latitud, longitud, clase, municipio] (los dos ultimos,
                  la posicion en las listas de arriba), por nombre y de norte a sur
  Sale byte a byte igual cada vez. Lleva la huella del mapa del que salio: si el
  mapa base se rehace (tools/mapa_base.py), --comprobar se pone en rojo hasta
  que se rehaga este. El credito es el del mapa: © OpenStreetMap (ODbL).

Sin paquetes: lee con tools/pmtiles_ligero.py, como tools/mapa_base.py.
"""
import hashlib
import json
import math
import os
import sys
import unicodedata

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
sys.path.insert(0, AQUI)
from pmtiles_ligero import PMTiles, decodificar   # noqa: E402
import municipio                                  # noqa: E402

MAPA = os.path.join(RAIZ, 'mapa', 'tenerife-base.pmtiles')
SALIDA = os.path.join(RAIZ, 'datos', 'localidades.json')
# de mas a menos: en ese orden se sugieren los que casan igual de bien. index.html pone los lugares
# de la app entre «hamlet» y «quarter» (ORDEN_LUGAR, 4.5): si cambia este orden, mirar ese numero.
TIPOS = ['city', 'town', 'village', 'suburb', 'hamlet', 'quarter', 'neighbourhood', 'isolated_dwelling', 'farm', 'locality']
MISMO_SITIO = 400.0   # metros: el mismo nombre mas cerca que esto es el mismo nodo, visto en otra tesela
ORILLA = 50.0         # metros: fuera de todo municipio, pero a menos de esto de su raya, es su costa


def plegar(s):
    """Sin tildes y en minusculas, como sinTildes() de index.html."""
    return ''.join(c for c in unicodedata.normalize('NFD', s) if not unicodedata.combining(c)).lower()


def a_lonlat(z, x, y, ext, px, py):
    n = 2.0 ** z
    lon = (x + px / ext) / n * 360.0 - 180.0
    lat = math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + py / ext) / n))))
    return lon, lat


def metros(a, b):
    kx = 111320.0 * math.cos(math.radians((a[1] + b[1]) / 2))
    return math.hypot((a[0] - b[0]) * kx, (a[1] - b[1]) * 110540.0)


def cosechar():
    """Cada nombre de la capa «places», con el punto de su tesela de mas detalle."""
    p = PMTiles(MAPA)
    vistos = {}          # (nombre, clase) -> [(z, lon, lat)]
    otras = {}           # clases que no estan en TIPOS: se dicen, no se callan
    for z, x, y, datos in p.todas():
        capas = decodificar(datos)
        if 'places' not in capas:
            continue
        ext, rasgos = capas['places']
        for tipo, props, partes in rasgos:
            nombre = props.get('name')
            if not nombre or not partes:
                continue
            clase = props.get('kind_detail') or props.get('kind')
            if clase not in TIPOS:
                otras[clase] = otras.get(clase, 0) + 1
                continue
            px, py = partes[0][0] if isinstance(partes[0][0], (list, tuple)) else partes[0]
            if not (0 <= px < ext and 0 <= py < ext):
                continue             # en el margen de la tesela: el nodo es de la de al lado, y alli sale
            lon, lat = a_lonlat(z, x, y, ext, px, py)
            vistos.setdefault((str(nombre).strip(), clase), []).append((z, lon, lat))
    return vistos, otras


def construir():
    vistos, otras = cosechar()
    filas, sueltos, fuera = [], [], []
    for (nombre, clase), puntos in vistos.items():
        puntos.sort(key=lambda t: (-t[0], t[2], t[1]))          # primero el de mas detalle
        unicos = []
        for z, lon, lat in puntos:
            if all(metros((lon, lat), (u[1], u[2])) > MISMO_SITIO for u in unicos):
                unicos.append((z, lon, lat))
        for z, lon, lat in unicos:
            muni = municipio.de(lat, lon)
            if not muni:
                sueltos.append((nombre, clase, lat, lon))
                continue
            filas.append((nombre, round(lat, 5), round(lon, 5), clase, muni))
    munis = sorted({f[4] for f in filas}, key=plegar)
    for nombre, clase, lat, lon in sueltos:
        cerca = min(((municipio.metros_a(lat, lon, m), m) for m in munis), key=lambda t: t[0])
        if cerca[0] <= ORILLA:
            filas.append((nombre, round(lat, 5), round(lon, 5), clase, cerca[1]))
        else:
            fuera.append((nombre, clase, round(lat, 5), round(lon, 5)))
    filas.sort(key=lambda f: (plegar(f[0]), f[0], -f[1], f[2]))
    with open(MAPA, 'rb') as f:
        huella = hashlib.sha256(f.read()).hexdigest()[:16]
    cab = {
        '_': ['Los pueblos, barrios y parajes del mapa de la isla, para sugerirlos en «A→B» sin preguntar fuera.',
              'Lo escribe tools/localidades.py con los nombres de mapa/tenerife-base.pmtiles: no se edita a mano.'],
        'credito': '© OpenStreetMap (ODbL)',
        'mapa': huella,
        'tipos': TIPOS,
        'municipios': munis,
    }
    lineas = ['{']
    for k, v in cab.items():
        lineas.append(' %s: %s,' % (json.dumps(k, ensure_ascii=False), json.dumps(v, ensure_ascii=False)))
    lineas.append(' "lugares": [')
    cuerpo = ['  ' + json.dumps([f[0], f[1], f[2], TIPOS.index(f[3]), munis.index(f[4])], ensure_ascii=False, separators=(',', ':'))
              for f in filas]
    lineas.append(',\n'.join(cuerpo))
    lineas.append(' ]')
    lineas.append('}')
    return '\n'.join(lineas) + '\n', filas, fuera, otras, munis


def main():
    texto, filas, fuera, otras, munis = construir()
    por_clase = {}
    for f in filas:
        por_clase[f[3]] = por_clase.get(f[3], 0) + 1
    print('  nombres con su punto y su municipio......... %d' % len(filas))
    print('  por clase................................... %s' % ', '.join('%s %d' % (t, por_clase.get(t, 0)) for t in TIPOS if por_clase.get(t)))
    print('  municipios con algun nombre................. %d' % len(munis))
    print('  fuera de los 31 municipios (no entran)...... %d%s' % (len(fuera), (': ' + ', '.join(sorted({x[0] for x in fuera}))) if fuera else ''))
    if otras:
        print('  clases del mapa que no se sugieren.......... %s' % ', '.join('%s %d' % kv for kv in sorted(otras.items(), key=lambda kv: str(kv[0]))))
    mal = [f for f in filas if not (27.9 < f[1] < 28.7 and -17.0 < f[2] < -16.0)]
    if mal:
        print('  *** fuera del recuadro de Tenerife que admite la ruta: %s' % mal[:5])
        return 1
    if len(munis) != 31:
        print('  *** se esperaban los 31 municipios y salen %d' % len(munis))
        return 1
    if '--comprobar' in sys.argv[1:]:
        try:
            with open(SALIDA, encoding='utf-8', newline='') as f:
                actual = f.read()
        except OSError:
            actual = None
        if actual != texto:
            print('  *** datos/localidades.json no es el que sale de mapa/tenerife-base.pmtiles: python3 tools/localidades.py')
            return 1
        print('  datos/localidades.json al dia con el mapa base (%d bytes)' % len(texto.encode('utf-8')))
        return 0
    with open(SALIDA, 'w', encoding='utf-8', newline='') as f:
        f.write(texto)
    print('  escrito datos/localidades.json (%d bytes)' % len(texto.encode('utf-8')))
    return 0


if __name__ == '__main__':
    sys.exit(main())
