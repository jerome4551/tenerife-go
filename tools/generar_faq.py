#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Convierte los bloques de la base de conocimiento en un fichero por idioma.

Entrada : faq/fuente/*.json             los bloques tal y como se redactaron
          faq/fuente/bg/*.json          el suplemento en bulgaro, por id
          faq/fuente/intenciones/*.json el vocabulario de intencion de cada
                                        idioma: «donde esta», «que hacer»,
                                        «cerca de mi», «cuantos lugares»
          faq/fuente/claves/<idioma>.json claves de busqueda de mas para
                                        entradas que ya existen, por id
          faq/fuente/ro/*.json          el rumano, por id y con el castellano que
                                        traduce; solo se funde con «ro» en
                                        SUPPORTED_LANGS (ver rumano())
          faq/fuente/nativo/respuestas.json la respuesta de la app de las tiendas
                                        (window.TGO_NATIVO), por id y por
                                        idioma, donde la de la web no seria
                                        verdad dentro de ella; sale como "n"
          faq/fuente/cerrado/respuestas.json lo que se contesta mientras el
                                        lugar que nombra la respuesta esta
                                        «cerrado», por id y por idioma, y los
                                        lugares que propone en su lugar; sale
                                        como "x" y "r"

Salida  : faq/<idioma>.json  lo que descarga el movil, solo su idioma
          faq/indice.json    cat/volatil/bloque; solo lo leen los controles

El bulgaro va aparte a proposito. Los bloques llegan escritos de una pieza
y se vuelven a mandar corregidos; si el bulgaro estuviera dentro se perderia
en cada reenvio y el diff no dejaria ver que cambio. Asi el bloque original
se queda como llego y el suplemento se funde al generar.

Las claves de mas van aparte por lo mismo: al retirar CHAT_KB (12/10/2026)
hubo que darle a entradas de los bloques preguntas que antes contestaba el, y
meterlas dentro del bloque las perderia en el siguiente reenvio. Son solo
claves de busqueda, ningun texto que lea el usuario.

Una entrada con "contacto": true sale con "c": 1 y el asistente pinta debajo
el boton para escribirle a Jerome (la de «algo falla»).

Una entrada con "lugares": [id] (25/12/2026) nombra un lugar que hoy puede
estar cerrado; sale con "s": [id] y, mientras su ficha diga «cerrado», el
asistente no da la respuesta de siempre: da la frase del cierre (AVISO_CIERRE,
en index.html) y la de faq/fuente/cerrado/, que no manda alli. La frase sola
delante de la de siempre no bastaba: decia que la carretera de Punta de Teno
esta cortada y, a renglon seguido, que se va en la guagua lanzadera. Por eso
aqui se exige que cada entrada con "lugares" traiga la suya, en todos los
idiomas y distinta de la de siempre, y que nombre UN lugar: con dos, la que se
escribe para el cierre de uno mandaria al otro. El dia que la ficha cambie, la
respuesta vuelve sola a ser la de siempre.

No inventa nada: si un idioma le falta a una entrada, se planta.
"""
import json, glob, os, sys, collections

RAIZ   = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FUENTE = os.path.join(RAIZ, 'faq', 'fuente')
DESTINO= os.path.join(RAIZ, 'faq')

def rumano(entradas, bloque_de):
    """El rumano (ro), desde el bloque 10 del rumano: faq/fuente/ro/<bloque>.json, como el bulgaro, y cada entrada
    con el castellano que traduce («es»: l y a). Devuelve True si «ro» esta en SUPPORTED_LANGS de index.html (y
    entonces lo ha fundido en las entradas: se escribe faq/ro.json), False si no (solo se ha comprobado lo que hay:
    faq/ro.json no se escribe hasta el interruptor) y None si algo esta mal."""
    import re
    m = re.search(r'SUPPORTED_LANGS\s*=\s*\[([^\]]*)\]', open(os.path.join(RAIZ, 'index.html'), encoding='utf-8').read())
    activo = bool(m) and 'ro' in [x.strip().strip('\'"') for x in m.group(1).split(',')]
    carpeta = os.path.join(FUENTE, 'ro')
    if not os.path.isdir(carpeta):
        if activo: print('ro esta en SUPPORTED_LANGS y no hay faq/fuente/ro/'); return None
        return False
    porid = {e['id']: e for e in entradas}
    cortos = set(bloque_de.values())
    ro, fallos, cambiados, vistas = {}, [], [], {}
    for f in sorted(glob.glob(os.path.join(carpeta, '*.json'))):
        corto = os.path.basename(f)
        if corto not in cortos: fallos.append(f'ro/{corto}: no hay ningun bloque que se llame asi'); continue
        for id_, v in json.load(open(f, encoding='utf-8')).items():
            if id_.startswith('_'): continue
            if bloque_de.get(id_) != corto: fallos.append(f'ro/{corto}: {id_} no es una entrada de ese bloque'); continue
            if not isinstance(v, dict) or set(v) != {'es', 'l', 'k', 'a'} or not isinstance(v['es'], dict): fallos.append(f'ro/{corto}: {id_} no trae es, l, k y a'); continue
            if not str(v['l']).strip() or not str(v['a']).strip() or not v['k']: fallos.append(f'ro/{id_} vacio'); continue
            for k in v['k']:
                kn = str(k).strip().lower()
                if k != kn: fallos.append(f'ro/{id_}: la clave «{k}» no esta normalizada')
                if kn in vistas and vistas[kn] != id_: fallos.append(f'ro: la clave «{kn}» esta en {vistas[kn]} y en {id_}')
                vistas[kn] = id_
            e = porid[id_]
            if v['es'].get('l') != e['label']['es'] or v['es'].get('a') != e['a']['es']: cambiados.append(id_)
            ro[id_] = v
    fc = os.path.join(FUENTE, 'claves', 'ro.json')
    if os.path.exists(fc):
        for id_, ks in json.load(open(fc, encoding='utf-8')).items():
            if id_.startswith('_'): continue
            if id_ not in porid: fallos.append(f'claves/ro.json: {id_} no es ninguna entrada'); continue
            if id_ in ro and any(k in ro[id_]['k'] for k in ks): fallos.append(f'claves/ro.json: {id_} repite claves que la entrada ya tiene')
    fi = os.path.join(FUENTE, 'intenciones', 'ro.json')
    if os.path.exists(fi):
        d = json.load(open(fi, encoding='utf-8'))
        INTENCIONES = ('where', 'what', 'near', 'nearTok', 'count', 'favs', 'orden', 'ayuda')
        if set(d) - set(INTENCIONES) - {'cats', 'zonas'}: fallos.append(f'intenciones/ro.json: claves que no existen: {sorted(set(d) - set(INTENCIONES) - {"cats", "zonas"})}')
        fallos += [f'intenciones/ro.json: no trae «{c}»' for c in INTENCIONES if not d.get(c)]
        if d.get('zonas') and set(d['zonas']) != {'norte', 'sur', 'este', 'oeste', 'centro'}: fallos.append('intenciones/ro.json: las zonas son norte, sur, este, oeste y centro')
    if fallos:
        print('\n'.join(fallos[:40])); print(f'({len(fallos)} fallos en el rumano)'); return None
    if not activo:
        print(f'  ro (sin encender): {len(ro)} de {len(entradas)} entradas en faq/fuente/ro/; faq/ro.json no se escribe hasta el interruptor')
        if cambiados: print(f'  ro: {len(cambiados)} con el castellano cambiado desde que se tradujeron (se traducen otra vez): {" ".join(cambiados)}')
        return False
    faltan = [e['id'] for e in entradas if e['id'] not in ro]
    if faltan: print(f'falta el rumano de {len(faltan)} entradas: {" ".join(faltan[:20])}'); return None
    if cambiados: print(f'ro: el castellano de {" ".join(cambiados)} no es el que se tradujo: hay que traducirlo otra vez'); return None
    if not os.path.exists(fi): print('falta faq/fuente/intenciones/ro.json'); return None
    for e in entradas:
        v = ro[e['id']]
        e['label']['ro'], e['keys']['ro'], e['a']['ro'] = v['l'], v['k'], v['a']
    return True

def main():
    ficheros = sorted(glob.glob(os.path.join(FUENTE, '*.json')))
    if not ficheros:
        print('No hay bloques en faq/fuente/'); return 1

    entradas, indice, idiomas = [], {}, None
    bloque_de = {}                    # id -> fichero del bloque, para el rumano
    for f in ficheros:
        d = json.load(open(f, encoding='utf-8'))
        meta = d['meta']
        langs = list(meta['idiomas'])
        if idiomas is None: idiomas = langs
        elif idiomas != langs:
            print('Los bloques no declaran los mismos idiomas:', idiomas, 'vs', langs); return 1
        if meta['entradas'] != len(d['entradas']):
            print(f'{os.path.basename(f)}: meta dice {meta["entradas"]} entradas y hay {len(d["entradas"])}'); return 1

        # suplemento en bulgaro: mismo nombre de bloque, dentro de fuente/bg/
        corto = os.path.basename(f).replace('faq-kb-bloque-', '')
        sup_r = os.path.join(FUENTE, 'bg', corto)
        if not os.path.exists(sup_r):
            print(f'falta el bulgaro de {corto} en faq/fuente/bg/'); return 1
        sup = json.load(open(sup_r, encoding='utf-8'))
        sobran = set(sup) - {e['id'] for e in d['entradas']}
        if sobran:
            print(f'{corto}: el bulgaro trae ids que el bloque no tiene: {sorted(sobran)}'); return 1

        for e in d['entradas']:
            b = sup.get(e['id'])
            if not b:
                print(f'falta el bulgaro de {e["id"]}'); return 1
            e['label']['bg'], e['keys']['bg'], e['a']['bg'] = b['l'], b['k'], b['a']
            entradas.append(e)
            bloque_de[e['id']] = corto
            indice[e['id']] = {'cat': e['cat'], 'volatil': bool(e['volatil']),
                               'bloque': meta['bloque'], 'version': meta['version']}
            # los rotulos de la app que cita la respuesta: los mira auditar_faq.js
            if e.get('rotulos'): indice[e['id']]['rotulos'] = e['rotulos']
            if e.get('contacto'): indice[e['id']]['contacto'] = True
            if e.get('lugares'): indice[e['id']]['lugares'] = e['lugares']

    idiomas = idiomas + ['bg']

    # el rumano: hasta el interruptor solo se comprueba; con «ro» en SUPPORTED_LANGS, se funde y sale faq/ro.json
    ro_activo = rumano(entradas, bloque_de)
    if ro_activo is None: return 1
    if ro_activo: idiomas = idiomas + ['ro']

    # claves de mas, por idioma y por id; un id que no existe es un error
    porid = {e['id']: e for e in entradas}
    for L in idiomas:
        f = os.path.join(FUENTE, 'claves', L + '.json')
        if not os.path.exists(f): continue
        extra = json.load(open(f, encoding='utf-8'))
        for id_, ks in extra.items():
            if id_.startswith('_'): continue
            if id_ not in porid:
                print(f'claves/{L}.json: {id_} no es ninguna entrada'); return 1
            ya = porid[id_]['keys'][L]
            nuevas = [k for k in ks if k not in ya]
            if len(nuevas) != len(ks):
                print(f'claves/{L}.json: {id_} repite claves que la entrada ya tiene'); return 1
            porid[id_]['keys'][L] = ya + nuevas

    # la respuesta de la app de las tiendas: dentro no hay Web Push ni service
    # worker y no se instala desde el navegador. Un id que no existe o un
    # idioma que falta es un error, como en las claves.
    nativo = {}
    fn = os.path.join(FUENTE, 'nativo', 'respuestas.json')
    if os.path.exists(fn):
        for id_, porL in json.load(open(fn, encoding='utf-8')).items():
            if id_.startswith('_'): continue
            if id_ not in porid:
                print(f'nativo/respuestas.json: {id_} no es ninguna entrada'); return 1
            faltan = [L for L in idiomas if not str(porL.get(L, '')).strip()]
            # el rumano puede llegar antes del interruptor: se acepta y se comprueba, y sale con el
            sobran = sorted(set(porL) - set(idiomas) - (set() if ro_activo else {'ro'}))
            if not ro_activo and 'ro' in porL and not str(porL['ro']).strip():
                print(f'nativo/respuestas.json: {id_} trae el rumano vacio'); return 1
            if faltan or sobran:
                print(f'nativo/respuestas.json: {id_} sin {faltan} o con idiomas que la app no tiene {sobran}'); return 1
            nativo[id_] = porL
            indice[id_]['nativo'] = True

    # lo que se contesta mientras el lugar que nombra una entrada esta cerrado:
    # una por cada entrada con «lugares», ni mas ni menos
    cerrado = {}
    fc = os.path.join(FUENTE, 'cerrado', 'respuestas.json')
    app = open(os.path.join(RAIZ, 'index.html'), encoding='utf-8').read()
    for id_, v in (json.load(open(fc, encoding='utf-8')) if os.path.exists(fc) else {}).items():
        if id_.startswith('_'): continue
        if id_ not in porid:
            print(f'cerrado/respuestas.json: {id_} no es ninguna entrada'); return 1
        e, porL = porid[id_], {k: t for k, t in v.items() if k != 'en_su_lugar'}
        if len(e.get('lugares') or []) != 1:
            print(f'cerrado/respuestas.json: {id_} tiene que nombrar un lugar, y uno solo, en «lugares» (nombra {e.get("lugares")})'); return 1
        faltan = [L for L in idiomas if not str(porL.get(L, '')).strip()]
        sobran = sorted(set(porL) - set(idiomas) - (set() if ro_activo else {'ro'}))
        if faltan or sobran:
            print(f'cerrado/respuestas.json: {id_} sin {faltan} o con idiomas que la app no tiene {sobran}'); return 1
        iguales = [L for L in idiomas if porL[L].strip() == e['a'][L].strip()]
        if iguales:
            print(f'cerrado/respuestas.json: {id_} es la respuesta de siempre en {iguales}'); return 1
        otros = v.get('en_su_lugar') or []
        malos = [x for x in otros if x in e['lugares'] or f'{{ id:"{x}"' not in app]
        if not otros or malos:
            print(f'cerrado/respuestas.json: {id_}, «en_su_lugar»: al menos un lugar de la app, y otro que el cerrado {malos}'); return 1
        cerrado[id_] = v
        indice[id_]['en_su_lugar'] = otros
    faltan = [e['id'] for e in entradas if e.get('lugares') and e['id'] not in cerrado]
    if faltan:
        print(f'faq/fuente/cerrado/respuestas.json no dice que contestar con el lugar cerrado en: {" ".join(faltan)}'); return 1

    # ── controles antes de escribir nada ──────────────────────────────
    ids = [e['id'] for e in entradas]
    rep = [i for i, c in collections.Counter(ids).items() if c > 1]
    if rep: print('ids repetidos:', rep); return 1
    conj = set(ids)

    fallos = []
    for e in entradas:
        for campo in ('label', 'keys', 'a'):
            for L in idiomas:
                v = e[campo].get(L)
                if not v: fallos.append(f'{e["id"]}.{campo}.{L} vacio')
        for fo in e.get('follow', []):
            if fo not in conj: fallos.append(f'{e["id"]}.follow -> {fo} no existe')
    if fallos:
        print('\n'.join(fallos[:40])); print(f'({len(fallos)} fallos)'); return 1

    # una clave no puede estar en dos entradas del mismo idioma
    choques = collections.defaultdict(list)
    for e in entradas:
        for L, ks in e['keys'].items():
            for k in ks: choques[(L, k.strip().lower())].append(e['id'])
    col = {k: v for k, v in choques.items() if len(v) > 1}
    if col:
        for k, v in list(col.items())[:20]: print('clave repetida', k, v)
        print(f'({len(col)} choques)'); return 1

    # ── escritura ─────────────────────────────────────────────────────
    for L in idiomas:
        filas = []
        for e in entradas:
            fila = {'id': e['id'], 'p': e['prio'],
                    'k': [k.strip().lower() for k in e['keys'][L]],
                    'l': e['label'][L], 'a': e['a'][L],
                    'f': e.get('follow', [])}
            if e.get('contacto'): fila['c'] = 1
            if e.get('lugares'): fila['s'] = e['lugares']
            if e['id'] in nativo: fila['n'] = nativo[e['id']][L]
            if e['id'] in cerrado: fila['x'], fila['r'] = cerrado[e['id']][L], cerrado[e['id']]['en_su_lugar']
            filas.append(fila)
        salida = {'v': 1, 'lang': L, 'e': filas}

        # vocabulario de intencion y sinonimos de categoria de ese idioma.
        # El castellano y el ingles no lo llevan: los suyos estan dentro de
        # index.html desde siempre y duplicarlos seria mantener dos listas.
        inte = os.path.join(FUENTE, 'intenciones', L + '.json')
        if L in ('es', 'en'):
            if os.path.exists(inte):
                print(f'{L}: el vocabulario de intencion del castellano y el ingles vive en index.html'); return 1
        elif not os.path.exists(inte):
            print(f'falta faq/fuente/intenciones/{L}.json'); return 1
        else:
            d = json.load(open(inte, encoding='utf-8'))
            # favs y orden (12/10/2026): «ordena mis favoritos por distancia»,
            # que exc-03 prometia y el asistente no sabia hacer. ayuda: la
            # palabra de ayuda a secas, frases enteras (112, emergencia o la
            # ayuda de la app, para elegir).
            INTENCIONES = ('where', 'what', 'near', 'nearTok', 'count', 'favs', 'orden', 'ayuda')
            sobran = set(d) - set(INTENCIONES) - {'cats', 'zonas'}
            if sobran:
                print(f'{L}: claves que no existen en el vocabulario: {sorted(sobran)}'); return 1
            for campo in INTENCIONES:
                if not d.get(campo):
                    print(f'{L}: el vocabulario no trae «{campo}»'); return 1
            salida['i'] = {k: d[k] for k in INTENCIONES}
            if d.get('cats'):
                salida['c'] = d['cats']
            # las zonas («nord», «Süden», «北部»): las de castellano e ingles
            # viven en index.html (CHAT_ZONE_W)
            if d.get('zonas'):
                if set(d['zonas']) != {'norte', 'sur', 'este', 'oeste', 'centro'}:
                    print(f'{L}: las zonas son norte, sur, este, oeste y centro: {sorted(d["zonas"])}'); return 1
                salida['z'] = d['zonas']

        ruta = os.path.join(DESTINO, L + '.json')
        with open(ruta, 'w', encoding='utf-8') as fh:
            json.dump(salida, fh, ensure_ascii=False, separators=(',', ':'))
        print(f'  faq/{L}.json  {len(filas)} entradas  {os.path.getsize(ruta)//1024} kB')

    with open(os.path.join(DESTINO, 'indice.json'), 'w', encoding='utf-8') as fh:
        json.dump({'v': 1, 'idiomas': idiomas, 'entradas': indice}, fh, ensure_ascii=False, indent=1)
    print(f'{len(entradas)} entradas, {len(idiomas)} idiomas: {" ".join(idiomas)}')
    return 0

sys.exit(main())
