#!/usr/bin/env python3
"""Juegos · «Antes y ahora» (etapa J1, 4 de diciembre de 2026): los datos del puzzle.

Lee los puzzles preparados en antes-y-ahora/entregas/B*/puzzles/*.json (formato de 00-COMUN.md, 5, con los
once idiomas de B7) y escribe, entre /*@@DATOS*/ y /*DATOS@@*/ de modulos/juego-puzzle.js, lo que el juego
necesita: los puzzles que ya tienen sus fotos, las historias, las fuentes, los sitios de «su foto» y los
nombres de los municipios. Copia cada foto a juegos/fotos/<id>.<huella>.jpg con su miniatura
(<id>-min.<huella>.jpg, 400 px, sin metadatos) y apunta su sha256. La huella son los 8 primeros caracteres del
sha256 de cada fichero: una foto cambiada es un fichero nuevo, y el móvil no se queda con la de antes en el caché
de las fotos (sw.js, tgo-juegos-fotos, cache primero); lo que ya no está en los datos lo quita el salón.

Entra un puzzle solo si sus fotos están: los de Jerome (tipo «hoy») con su fichero y su sha256; las
parejas (aéreas y antiguas) con las dos, la antigua y la de hoy. Las demás historias sirven para «su foto».

    python3 tools/juegos_construir.py              escribe los datos y las fotos
    python3 tools/juegos_construir.py --comprobar  no escribe nada: falla si algo no casa

La miniatura se hace una vez (con Pillow) y luego se conserva: si la foto no ha cambiado (el mismo sha256 que en
los datos de ahora), se usa la que ya está en juegos/fotos/ con el sha256 que dicen los datos. Así --comprobar no
necesita Pillow ni depende de su versión (otra versión de libjpeg daría otros bytes): mira sumas y medidas.
"""
import glob, hashlib, io, json, os, re, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENTREGAS = os.path.join(RAIZ, 'antes-y-ahora', 'entregas')
MODULO = os.path.join(RAIZ, 'modulos', 'juego-puzzle.js')
FOTOS = os.path.join(RAIZ, 'juegos', 'fotos')
L11 = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']
COMPROBAR = '--comprobar' in sys.argv

# Los nombres que cambian de escritura (los demás idiomas, en castellano, como en la app): en chino, los de
# MAPA_NOMBRES_ZH de index.html; en búlgaro, los de las fichas (idiomas/bg.json).
NOMBRES = {
    'Adeje': ('阿德赫', '阿德赫', 'Адехе'), 'Arafo': ('阿拉福', '阿拉福', 'Арафо'), 'Arico': ('阿里科', '阿里科', 'Арико'),
    'Arona': ('阿罗纳', '阿羅納', 'Арона'), 'Buenavista del Norte': ('布埃纳维斯塔', '布埃納維斯塔', 'Буенависта дел Норте'),
    'Candelaria': ('坎德拉里亚', '坎德拉里亞', 'Канделария'), 'El Rosario': ('埃尔罗萨里奥', '埃爾羅薩里奧', 'Ел Росарио'),
    'El Sauzal': ('埃尔绍萨尔', '埃爾紹薩爾', 'Ел Саусал'), 'El Tanque': ('埃尔坦克', '埃爾坦克', 'Ел Танке'),
    'Fasnia': ('法斯尼亚', '法斯尼亞', 'Фасния'), 'Garachico': ('加拉奇科', '加拉奇科', 'Гарачико'),
    'Granadilla de Abona': ('格拉纳迪利亚', '格拉納迪利亞', 'Гранадиля де Абона'),
    'Guía de Isora': ('圭亚德伊索拉', '圭亞德伊索拉', 'Гия де Исора'), 'Güímar': ('圭马尔', '圭馬爾', 'Гуимар'),
    'Icod de los Vinos': ('伊科德', '伊科德', 'Икод де лос Винос'), 'La Guancha': ('拉关查', '拉關查', 'Ла Гуанча'),
    'La Matanza de Acentejo': ('拉马坦萨', '拉馬坦薩', 'Ла Матанса де Асентехо'),
    'La Orotava': ('拉奥罗塔瓦', '拉奧羅塔瓦', 'Ла Оротава'),
    'La Victoria de Acentejo': ('维多利亚德阿森特霍', '維多利亞德阿森特霍', 'Ла Виктория де Асентехо'),
    'Los Realejos': ('洛斯雷亚莱霍斯', '洛斯雷亞萊霍斯', 'Лос Реалехос'), 'Los Silos': ('洛斯西洛斯', '洛斯西洛斯', 'Лос Силос'),
    'Puerto de la Cruz': ('克鲁斯港', '克魯斯港', 'Пуерто де ла Крус'),
    'San Cristóbal de La Laguna': ('拉拉古纳', '拉拉古納', 'Сан Кристобал де ла Лагуна'),
    'San Juan de la Rambla': ('圣胡安德拉兰布拉', '聖胡安德拉蘭布拉', 'Сан Хуан де ла Рамбла'),
    'San Miguel de Abona': ('圣米格尔德阿博纳', '聖米格爾德阿博納', 'Сан Мигел де Абона'),
    'Santa Cruz de Tenerife': ('圣克鲁斯', '聖克魯斯', 'Санта Крус де Тенерифе'), 'Santa Úrsula': ('圣乌苏拉', '聖烏蘇拉', 'Санта Урсула'),
    'Santiago del Teide': ('圣地亚哥德尔泰德', '聖地亞哥德爾泰德', 'Сантяго дел Тейде'),
    'Tacoronte': ('塔科龙特', '塔科龍特', 'Такоронте'), 'Tegueste': ('特格斯特', '特格斯特', 'Тегесте'),
    'Vilaflor de Chasna': ('比拉弗洛尔', '比拉弗洛爾', 'Вилафлор де Часна'),
    'Los Cristianos': ('洛斯克里斯蒂亚诺斯', '洛斯克里斯蒂亞諾斯', 'Лос Кристианос'),
    'Playa de las Américas': ('美洲海滩', '美洲海灘', 'Плая де лас Америкас'),
    'Las Galletas': ('拉斯加列塔斯', '拉斯加列塔斯', 'Лас Гайетас'), 'El Médano': ('埃尔梅达诺', '埃爾梅達諾', 'Ел Медано'),
    'San Andrés': ('圣安德烈斯', '聖安德烈斯', 'Сан Андрес'), 'Taganana': ('塔加纳纳', '塔加納納', 'Таганана'),
    'Pirámides de Güímar': ('圭马尔金字塔', '圭馬爾金字塔', 'Пирамидите на Гуимар'), 'El Teide': ('泰德峰', '泰德峰', 'Тейде'),
}


def nombre11(n):
    zh, zht, bg = NOMBRES[n]
    o = {l: n for l in L11}
    o.update({'zh': zh, 'zht': zht, 'bg': bg})
    return o


def sha(b):
    return hashlib.sha256(b).hexdigest()


def once(o, que):
    assert isinstance(o, dict) and all(isinstance(o.get(l), str) and o[l].strip() for l in L11), ('faltan idiomas', que)
    for l in L11:
        assert '"' not in o[l] and '*/' not in o[l], ('comilla doble o fin de comentario', que, l)
    return {l: o[l] for l in L11}


def slug(s):
    s = s.lower()
    for a, b in (('á', 'a'), ('é', 'e'), ('í', 'i'), ('ó', 'o'), ('ú', 'u'), ('ü', 'u'), ('ñ', 'n')):
        s = s.replace(a, b)
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


def miniatura(datos):
    """La miniatura: 400 px de lado largo, sin metadatos, determinista (las mismas fotos dan los mismos bytes)."""
    from PIL import Image
    im = Image.open(io.BytesIO(datos)).convert('RGB')
    im.thumbnail((400, 400), Image.LANCZOS)
    o = io.BytesIO()
    im.save(o, 'JPEG', quality=82, optimize=True, progressive=True)
    return o.getvalue(), im.size


def medidas_jpeg(datos):
    """Ancho y alto de un JPEG, de su cabecera SOFn (sin Pillow)."""
    i = 2
    while i + 9 <= len(datos) and datos[i] == 0xFF:
        m = datos[i + 1]
        n = int.from_bytes(datos[i + 2:i + 4], 'big')
        if m in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
            return int.from_bytes(datos[i + 7:i + 9], 'big'), int.from_bytes(datos[i + 5:i + 7], 'big')
        i += 2 + n
    raise AssertionError('JPEG sin medidas')


def sin_metadatos(datos, que):
    """Que la foto no lleve EXIF, XMP, ICC ni comentarios (segmentos APP1..APP15 y COM)."""
    i = 2
    assert datos[:2] == b'\xff\xd8', ('no es un JPEG', que)
    while i + 4 <= len(datos) and datos[i] == 0xFF:
        m = datos[i + 1]
        if m == 0xDA:
            return
        n = int.from_bytes(datos[i + 2:i + 4], 'big')
        assert not (0xE1 <= m <= 0xEF or m == 0xFE), ('la foto lleva metadatos (segmento %02X)' % m, que)
        i += 2 + n


def leer_entregas():
    ps = []
    for f in sorted(glob.glob(os.path.join(ENTREGAS, 'B*', 'puzzles', '*.json'))):
        d = json.load(open(f, encoding='utf-8'))
        d['_carpeta'] = os.path.dirname(os.path.dirname(f))
        ps.append(d)
    return ps


salidas = {}  # ruta -> bytes (para escribir o comprobar)
VIEJAS = {}   # sha256 de una foto -> lo que dicen de ella los datos de ahora (para conservar su miniatura)


def cargar_viejas():
    try:
        mod = open(MODULO, encoding='utf-8').read()
        d = json.loads(mod[mod.index('/*@@DATOS*/') + len('/*@@DATOS*/'):mod.index('/*DATOS@@*/')])
    except (OSError, ValueError):
        return
    for p in d.get('puzzles', []):
        for k in ('foto', 'par'):
            if p.get(k):
                VIEJAS[p[k]['sha256']] = p[k]


def foto(p, cual, pid):
    """Copia la foto (de la entrega) a juegos/fotos/ y hace la miniatura; devuelve lo que va en los datos."""
    f = p[cual]
    src = os.path.join(p['_carpeta'], f['fichero'])
    datos = open(src, 'rb').read()
    assert sha(datos) == f['sha256'], ('el sha256 de la entrega no casa', src)
    sin_metadatos(datos, src)
    w, h = medidas_jpeg(datos)
    base = pid + ('' if cual == 'hoy' and p.get('tipo') == 'hoy' else '-' + cual)
    # la miniatura de antes, si la foto es la misma; si no, una nueva (con --comprobar, eso es que falta)
    mini, v = None, VIEJAS.get(sha(datos))
    if v and v.get('min', '').startswith('juegos/fotos/%s-min.' % base) and os.path.exists(os.path.join(RAIZ, v['min'])):
        b = open(os.path.join(RAIZ, v['min']), 'rb').read()
        if sha(b) == v.get('min_sha256'):
            mini = b
    if mini is None:
        assert not COMPROBAR, ('falta la miniatura de la foto (pase tools/juegos_construir.py)', src)
        mini, _ = miniatura(datos)
    sin_metadatos(mini, src + ' (miniatura)')
    assert max(medidas_jpeg(mini)) <= 400, ('la miniatura pasa de 400 px', src)
    nombre, nmin = '%s.%s.jpg' % (base, sha(datos)[:8]), '%s-min.%s.jpg' % (base, sha(mini)[:8])
    salidas[os.path.join(FOTOS, nombre)] = datos
    salidas[os.path.join(FOTOS, nmin)] = mini
    return {'src': 'juegos/fotos/' + nombre, 'min': 'juegos/fotos/' + nmin,
            'sha256': sha(datos), 'bytes': len(datos), 'w': w, 'h': h,
            'min_sha256': sha(mini), 'min_bytes': len(mini),
            'credito': once(f['credito'], pid + ' crédito')}


FUENTES, POR_URL = [], {}


def fuente(x):
    if x['url'] not in POR_URL:
        POR_URL[x['url']] = len(FUENTES)
        FUENTES.append({'n': x['nombre'], 'u': x['url']})
    return POR_URL[x['url']]


HIST = {}


def historia(h):
    if not h:
        return None
    hid = h['id']
    if hid not in HIST:
        HIST[hid] = {'clase': h['clase'], 't': once(h['titulo'], hid),
                     'p': [{'t': once(x['texto'], hid), 'f': [fuente(y) for y in x['fuentes']]} for x in h['partes']]}
    # el «Para pensar» depende de la foto (el de la pareja aérea puede ser otro): va en el puzzle
    return hid


# Los pies de las fotos de Jerome (lo que se ve en cada una), en los once idiomas; las parejas aéreas llevan el suyo
# («Desde el aire, <año> y hoy») en el juego
PIES = {
    'aa-los-cristianos-playa-hoy': {'es': 'La playa y el pueblo', 'en': 'The beach and the town', 'fr': 'La plage et la ville', 'de': 'Der Strand und der Ort', 'it': 'La spiaggia e il paese', 'nl': 'Het strand en het dorp', 'zh': '海滩和小镇', 'zht': '海灘和小鎮', 'bg': 'Плажът и градчето', 'pl': 'Plaża i miasteczko', 'ro': 'Plaja și orășelul'},
    'aa-los-cristianos-bahia-hoy': {'es': 'La bahía y el puerto, desde la montaña', 'en': 'The bay and the port, from the mountain', 'fr': 'La baie et le port, depuis la montagne', 'de': 'Die Bucht und der Hafen vom Berg aus', 'it': 'La baia e il porto, dalla montagna', 'nl': 'De baai en de haven, vanaf de berg', 'zh': '从山上看海湾和港口', 'zht': '從山上看海灣和港口', 'bg': 'Заливът и пристанището, от планината', 'pl': 'Zatoka i port widziane z góry', 'ro': 'Golful și portul, de pe munte'},
    'aa-los-cristianos-cardones-hoy': {'es': 'Cardones y tuneras sobre el pueblo', 'en': 'Cardón spurges and prickly pears above the town', 'fr': 'Cardons et figuiers de Barbarie au-dessus de la ville', 'de': 'Cardón und Feigenkakteen über dem Ort', 'it': 'Cardoni e fichi d’India sopra il paese', 'nl': 'Cardón en vijgcactussen boven het dorp', 'zh': '小镇上方的加那利大戟与仙人掌', 'zht': '小鎮上方的加那利大戟與仙人掌', 'bg': 'Кардони и опунции над градчето', 'pl': 'Kardony i opuncje nad miasteczkiem', 'ro': 'Cardoni și smochini indieni deasupra orășelului'},
}
ORDEN = ['aa-los-cristianos-playa-hoy', 'aa-los-cristianos-bahia-hoy', 'aa-los-cristianos-cardones-hoy']
INE_SITIO = {'Los Cristianos': '38006', 'El Teide': '38026'}

# «Para pensar» con la foto del jugador: el de la historia, pero no uno que hable de otra foto («Busque en la foto
# antigua…», «En la postal…»), que con su foto no tiene sentido. Se busca, entre los de esa historia en todos los
# puzzles (el de la pareja aérea, el de la foto antigua), uno que no hable de fotos; si no hay, sin «Para pensar».
HABLA_DE_FOTO = re.compile(r'\b(foto|fotos|postal|postales)\b', re.I)   # «imagen», no: en Candelaria es la de la Virgen
VARIANTES = {}


def pensar_su_foto(hid, primero):
    for o in [primero] + VARIANTES.get(hid, []):
        if o and not HABLA_DE_FOTO.search(o['es']):
            return o
    return None


def main():
    cargar_viejas()
    ps = leer_entregas()
    ps.sort(key=lambda p: (0 if p.get('tipo') == 'su-foto' else 1, ORDEN.index(p['id']) if p.get('id') in ORDEN else 99, p.get('id', '')))
    for p in ps:
        for h in ([z['historia'] for z in p['zonas']] if p.get('tipo') == 'su-foto' else [p.get('historia')]):
            if h and h.get('pensar'):
                VARIANTES.setdefault(h['id'], []).append(once(h['pensar'], h['id']))
    puzzles, sitios, muni_hist, zonas = [], [], {}, {}
    for p in ps:
        tipo = p.get('tipo')
        if tipo == 'su-foto':
            for z in p['zonas']:
                hid = historia(z['historia'])
                sitios.append({'id': slug(z['nombre']), 'n': nombre11(z['nombre']), 'h': hid, 'ine': INE_SITIO[z['nombre']],
                               'r': z['radio_m'] / 1000, 'pts': [z['centro']], 'todos': z['nombre'] == 'El Teide',
                               'pensar': pensar_su_foto(hid, once(z['historia']['pensar'], hid))})
            continue
        h = p.get('historia')
        # la historia de cada municipio (su pareja aérea, sin núcleo) sirve para «su foto»
        if tipo == 'aire' and not p.get('nucleo') and h:
            muni_hist[p['ine']] = {'h': historia(h), 'pensar': pensar_su_foto(h['id'], once(h['pensar'], p['id']))}
        if tipo == 'aire' and p.get('nucleo') and h and slug(p['nucleo']) not in [x['id'] for x in sitios]:
            sitios.append({'id': slug(p['nucleo']), 'n': nombre11(p['nucleo']), 'h': historia(h), 'ine': p['ine'],
                           'r': 2.2, 'pts': [p['coordenadas']], 'pensar': pensar_su_foto(h['id'], once(h['pensar'], p['id']))})
        lista = False
        if tipo == 'hoy':
            lista = bool(p['hoy'].get('sha256'))
        elif tipo in ('aire', 'antigua'):
            lista = bool((p.get('antigua') or {}).get('sha256')) and bool((p.get('hoy') or {}).get('sha256'))
        if not lista or not h:
            continue
        zona = p.get('nucleo') or p['municipio']
        z = zonas.setdefault(slug(zona), {'id': slug(zona), 'n': nombre11(zona), 'puzzles': [], 'bytes': 0})
        o = {'id': p['id'], 'tipo': tipo, 'ine': p['ine'], 'muni': p['municipio'], 'nucleo': slug(p['nucleo']) if p.get('nucleo') else None,
             'zona': z['id'], 'h': historia(h), 'pensar': once(h['pensar'], p['id']), 'c': p['coordenadas']}
        if p['id'] in PIES:
            o['pie'] = once(PIES[p['id']], p['id'] + ' pie')
        if tipo == 'hoy':
            o['foto'] = foto(p, 'hoy', p['id'])
        else:
            o['foto'] = foto(p, 'antigua', p['id'])
            o['par'] = foto(p, 'hoy', p['id'])
            o['anio'] = p['antigua'].get('año')
        for k in ('foto', 'par'):
            if k in o:
                z['bytes'] += o[k]['bytes'] + o[k]['min_bytes']
        z['puzzles'].append(o['id'])
        puzzles.append(o)
    # los nombres de los 31 municipios, para la lista de «su foto»
    nombres = {}
    for p in ps:
        if p.get('ine') and p.get('municipio'):
            nombres[p['ine']] = nombre11(p['municipio'])
    assert len(nombres) == 31, ('faltan municipios', len(nombres))
    for x in sitios + list(muni_hist.values()):
        if x['pensar'] is None:
            del x['pensar']
    datos = {'v': 1, 'zonas': list(zonas.values()), 'puzzles': puzzles, 'historias': HIST, 'fuentes': FUENTES,
             'sitios': sitios, 'municipios': muni_hist, 'nombres': nombres}
    texto = json.dumps(datos, ensure_ascii=False, separators=(',', ':'), sort_keys=True)
    mod = open(MODULO, encoding='utf-8').read()
    a, b = mod.index('/*@@DATOS*/') + len('/*@@DATOS*/'), mod.index('/*DATOS@@*/')
    nuevo = mod[:a] + texto + mod[b:]
    salidas[MODULO] = nuevo.encode('utf-8')
    mal = 0
    for ruta, cont in sorted(salidas.items()):
        actual = open(ruta, 'rb').read() if os.path.exists(ruta) else None
        if actual == cont:
            continue
        if COMPROBAR:
            print('  NO CASA:', os.path.relpath(ruta, RAIZ)); mal += 1
        else:
            os.makedirs(os.path.dirname(ruta), exist_ok=True)
            open(ruta, 'wb').write(cont)
            print('  escrito:', os.path.relpath(ruta, RAIZ))
    # en juegos/fotos/ no sobra nada (al escribir, lo que sobra se borra: una foto cambiada deja la vieja)
    for f in sorted(glob.glob(os.path.join(FOTOS, '*'))):
        if f not in salidas:
            if COMPROBAR:
                print('  SOBRA:', os.path.relpath(f, RAIZ)); mal += 1
            else:
                os.remove(f); print('  borrado:', os.path.relpath(f, RAIZ))
    print('puzzles con fotos: %d · historias: %d · fuentes: %d · sitios de «su foto»: %d · municipios con historia: %d'
          % (len(puzzles), len(HIST), len(FUENTES), len(sitios), len(muni_hist)))
    if mal:
        sys.exit(1)


if __name__ == '__main__':
    main()
