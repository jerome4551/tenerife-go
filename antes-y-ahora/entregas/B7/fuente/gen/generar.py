#!/usr/bin/env python3
"""«Antes y ahora»: genera los JSON de los puzzles de los bloques B1 a B6, con los once idiomas (B7).

Uso: python3 generar.py <carpeta antes-y-ahora/entregas> [<carpeta con las fotos de Jerome>]
Lee datos/historias-es.json, datos/historias-idiomas.json (de fusionar_idiomas.py), datos/fuentes.json,
datos/poblacion-ine.json y datos/creditos-idiomas.json. Formato: 00-COMUN.md, apartado 5, y B7, apartado 3.
"""
import json, math, os, sys, hashlib, shutil

AQUI = os.path.dirname(os.path.abspath(__file__))
DATOS = os.path.join(AQUI, '..', 'datos')
SAL = sys.argv[1]
FOTOS_JEROME = sys.argv[2] if len(sys.argv) > 2 else None
L11 = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']

F = json.load(open(os.path.join(DATOS, 'fuentes.json'), encoding='utf-8'))
H = json.load(open(os.path.join(DATOS, 'historias-es.json'), encoding='utf-8'))
TR = json.load(open(os.path.join(DATOS, 'historias-idiomas.json'), encoding='utf-8'))
POB = json.load(open(os.path.join(DATOS, 'poblacion-ine.json'), encoding='utf-8'))
CRED = json.load(open(os.path.join(DATOS, 'creditos-idiomas.json'), encoding='utf-8'))

HOY = '2026-12-04'
CRED_INTER = 'Obra derivada de VueloInterministerial 1976-1986 CC-BY 4.0 scne.es'
CRED_PNOA24 = 'Obra derivada de PNOA 2024 CC-BY 4.0 scne.es'
PENSAR_AIRE = 'Busque en la foto antigua dónde está hoy su hotel, su calle o su playa. ¿Qué había allí?'
# Historias cuyo «Para pensar» habla de otra foto (una postal, la de 1893): en la pareja aérea, el de B2.
PENSAR_DE_OTRA_FOTO = {'h-camellos', 'h-tranvia', 'h-san-andres', 'h-martianez', 'h-san-telmo', 'h-guimera'}
AUT_CNIG = '../../../fotos-autorizaciones/README.md'
AUT_BVPB = '../../../fotos-autorizaciones/README.md'


def m3857(lat, lon):
    x = lon * 20037508.34 / 180
    y = math.log(math.tan((90 + lat) * math.pi / 360)) / (math.pi / 180) * 20037508.34 / 180
    return round(x, 1), round(y, 1)


def visor(lat, lon):
    x, y = m3857(lat, lon)
    return 'https://fototeca.cnig.es/fototeca?center=%s,%s&zoom=15&srs=EPSG:3857' % (x, y)


def once(es, clave):
    """El objeto de los once idiomas de un texto; el castellano tiene que ser el mismo."""
    t = TR[clave]
    assert t['es'] == es, ('el castellano no casa', clave)
    return {l: t[l] for l in L11}


def igual_en_los_once(s):
    return {l: s for l in L11}


def fuentes(claves):
    return [{'nombre': F[k]['nombre'], 'url': F[k]['url']} for k in claves]


def historia(hid, pensar='propio'):
    if not hid:
        return None
    h = H[hid]
    partes = []
    for i, p in enumerate(h['partes']):
        d = {'texto': once(p['texto'], '%s/partes/%d' % (hid, i)), 'fuentes': fuentes(p['fuentes'])}
        if p.get('leyenda'):
            d['leyenda'] = True
        partes.append(d)
    if pensar == 'aire' and h.get('pensar_aire'):
        pz = once(h['pensar_aire'], hid + '/pensar_aire')
    elif pensar == 'aire' and hid in PENSAR_DE_OTRA_FOTO:
        pz = once(PENSAR_AIRE, '_comun/pensar_aire')
    else:
        pz = once(h['pensar'], hid + '/pensar')
    est = h['estado']
    out = {'id': hid, 'clase': h['clase'], 'titulo': once(h['titulo'], hid + '/titulo'), 'partes': partes, 'pensar': pz,
           'estado': 'leída en sus fuentes',
           'leida': '2026-12-02' if 'prototipo' in est else '2026-12-04',
           'en_el_prototipo': 'prototipo' in est,
           'pensar_estado': 'propuesta: Jerome la ve antes de integrarla (B8, apartado 2)',
           'idiomas': 'traducida por el chat a mano el 4-12-2026; sin leer por un nativo (IDIOMAS.md)'}
    if h.get('notas'):
        out['notas'] = h['notas']
    return out


def poblacion(mun):
    m = POB['municipios'][mun]
    n0, n1 = m['censo_hecho']['1981'], m['padron']['2026']
    es = 'En el censo de 1981 se contaron en %s %s personas; según el padrón de 2026, hoy viven %s.' % (
        mun, '{:,}'.format(n0).replace(',', '.'), '{:,}'.format(n1).replace(',', '.'))
    return {
        'censo': {'año': 1981, 'personas': n0, 'tipo': 'población de hecho (quien pasó allí la noche del censo)',
                  'fuente': fuentes(['ine-3071'])[0]},
        'padron': {'año': 2026, 'personas': n1, 'tipo': 'cifra oficial del padrón a 1 de enero', 'fuente': fuentes(['ine-2892'])[0]},
        'frase': once(es, 'poblacion/' + mun),
        'nota': once('El censo contaba a quien pasó allí la noche del censo, también a los visitantes; el padrón cuenta a quien vive allí.',
                     'poblacion/_nota'),
        'nota_fuente': fuentes(['ine-metodologia-alteraciones'])[0],
        'aviso': 'El censo es el más cercano al fotograma (1981, si es de 1980 a 1986). Si el fotograma es de otro año, se cambia (B2, apartado 4).',
        'serie_censos': m['censo_hecho'],
    }


def aerea_antigua(vuelo, anio, fotograma, credito, lat, lon, nota=None):
    d = {'fuente': 'CNIG, Fototeca Digital', 'autorizacion': AUT_CNIG + ' (1.1)', 'vuelo': vuelo, 'año': anio,
         'fotograma': fotograma, 'visor': visor(lat, lon), 'licencia': 'CC BY 4.0',
         'licencia_texto': 'Uso libre citando la procedencia (CNIG, correo del 3-12-2026)',
         'credito': igual_en_los_once(credito) if credito.startswith('Obra derivada') else None,
         'credito_leido': ('captura del CNIG del 3-12-2026' if credito in (CRED_INTER, CRED_PNOA24)
                           else 'por leer en scne.es/productos.php al bajarlo: ' + credito),
         'original': None, 'fichero': None, 'sha256': None,
         'estado': ('fotograma dado por el CNIG: falta bajarlo' if fotograma else 'falta elegir el fotograma en el visor y bajarlo')}
    if nota:
        d['nota'] = nota
    return d


def aerea_hoy(lat, lon):
    return {'fuente': 'CNIG, PNOA', 'año': 2024, 'visor': visor(lat, lon), 'licencia': 'CC BY 4.0',
            'credito': igual_en_los_once(CRED_PNOA24), 'credito_leido': 'captura del CNIG del 3-12-2026',
            'original': None, 'fichero': None, 'sha256': None,
            'estado': 'falta bajar el PNOA 2024 con el mismo encuadre que la antigua'}


def credito_bvpb(autor, fecha):
    fl = CRED['fechas'].get(fecha, igual_en_los_once(fecha))
    out = {}
    for l in L11:
        cab = ('%s, %s' % (autor, fl[l])) if autor else fl[l]
        out[l] = ' · '.join([cab, 'Biblioteca Virtual de Patrimonio Bibliográfico', 'CC BY 4.0', CRED['modificada'][l]])
    return out


def bvpb(sig, titulo, fecha, autor, registro, regla, editor=None):
    autor_nombre = autor.split(' (')[0] if autor else None
    reg = registro.split(' ')[0]
    unico = reg.isdigit() and ' o ' not in registro and 'entre' not in registro and 'hacia' not in registro
    d = {'fuente': 'BVPB (copia digital de la colección José A. Pérez Cruz, FEDAC)', 'autorizacion': AUT_BVPB + ' (1.2)',
         'signatura': sig, 'titulo': titulo, 'fecha': fecha, 'fecha_mostrar': CRED['fechas'].get(fecha, igual_en_los_once(fecha)),
         'autor': autor, 'editor': editor,
         'ficha': ('https://bvpb.mcu.es/es/consulta/registro.do?id=' + reg) if unico else None,
         'ficha_estado': registro,
         'regla': regla, 'licencia': 'CC BY 4.0',
         'licencia_texto': 'La copia digital se distribuye bajo licencia Attribution 4.0 International (CC BY 4.0)',
         'licencia_leida': None,
         'credito': credito_bvpb(autor_nombre, fecha),
         'credito_estado': 'propuesto: se confirma con la ficha al bajarla',
         'original': None, 'fichero': None, 'sha256': None,
         'estado': ('falta bajarla: la BVPB no deja que un programa lea sus fichas; Jerome abre la ficha en el móvil, '
                    'comprueba la signatura y el título, baja el PDF y lo manda (DESCARGAS.md)')}
    if not unico:
        d['ficha_buscar'] = 'Buscar en la BVPB por la signatura %s («%s»).' % (sig, titulo)
    return d


def escribir(bloque, pid, obj):
    d = os.path.join(SAL, bloque, 'puzzles')
    os.makedirs(d, exist_ok=True)
    o = {'id': pid, 'bloque': bloque}
    o.update(obj)
    o['preparado'] = HOY
    with open(os.path.join(d, pid + '.json'), 'w', encoding='utf-8') as fh:
        json.dump(o, fh, ensure_ascii=False, indent=1)
        fh.write('\n')
    return o


def sha(p):
    h = hashlib.sha256()
    with open(p, 'rb') as fh:
        h.update(fh.read())
    return h.hexdigest()


PUZ = []

# ---------- B1 · Los Cristianos y Arona ----------
LC = (28.0489, -16.7116)
for pid, img, origen, fich, hid, ficha, coord in [
        ('aa-los-cristianos-playa-hoy', 'IMG_3493', 'hoy-playa.jpg', 'aa-los-cristianos-playa-hoy.jpg', 'h-nombre-los-cristianos', 'nucleo-los-cristianos', LC),
        ('aa-los-cristianos-bahia-hoy', 'IMG_3500', 'hoy-bahia.jpg', 'aa-los-cristianos-bahia-hoy.jpg', 'h-puerto-islas', 'puerto-los-cristianos', (28.0489, -16.7145)),
        ('aa-los-cristianos-cardones-hoy', 'IMG_3506', 'hoy-cardones.jpg', 'aa-los-cristianos-cardones-hoy.jpg', 'h-cardones', 'nucleo-los-cristianos', LC)]:
    hoy = {'fuente': 'Jerome (foto propia)', 'foto': img, 'fichero': 'fotos/' + fich,
           'credito': CRED['jerome'], 'credito_estado': 'propuesto en B1: lo confirma Jerome',
           'nota': 'Copia del prototipo (1600 × 1200, sin metadatos). Para la copia de trabajo de 2000 px hace falta el original de Jerome.'}
    dst_dir = os.path.join(SAL, 'B1', 'fotos')
    dst = os.path.join(dst_dir, fich)
    if FOTOS_JEROME:
        os.makedirs(dst_dir, exist_ok=True)
        shutil.copyfile(os.path.join(FOTOS_JEROME, origen), dst)
    if os.path.exists(dst):
        hoy['sha256'] = sha(dst)
        hoy['bytes'] = os.path.getsize(dst)
        hoy['ancho'], hoy['alto'] = 1600, 1200
    PUZ.append(escribir('B1', pid, {
        'municipio': 'Arona', 'ine': '38006', 'nucleo': 'Los Cristianos', 'ficha_app': ficha, 'coordenadas': list(coord),
        'tipo': 'hoy', 'antigua': None, 'hoy': hoy, 'historia': historia(hid)}))

for pid, nucleo, ficha, coord, vuelo, anio, fot, cred, hid, nota in [
        ('aa-los-cristianos-aire-1982', 'Los Cristianos', 'nucleo-los-cristianos', LC, 'Interministerial', 1982,
         '/Vuelos_Historicos/Vuelo_interministerial/HUSO_28/A-0004_1102_038_0002.jp2', CRED_INTER, 'h-temporal-1979', None),
        ('aa-los-cristianos-aire-1984', 'Los Cristianos', 'nucleo-los-cristianos', LC, 'Nacional', 1984,
         '/Vuelos_Historicos/Vuelo_Nacional/HUSO_28/A-0005_1118-1124_00L_0005_cog.tif', 'vuelo Nacional',
         'h-suecos', 'Propuesta del chat: un «antes» más de Los Cristianos (lo decide Jerome).'),
        ('aa-los-cristianos-aire-1989', 'Los Cristianos', 'nucleo-los-cristianos', LC, 'Costas', 1989,
         '/Vuelos_Historicos/vuelo89/1102/0110200186904.ecw y /Vuelos_Historicos/vuelo89/1102/0110200186906.ecw', 'vuelo de Costas',
         'h-caserio-ciudad', 'El de Costas (1:5.000) es el más detallado. Son dos fotogramas: mirar cuál cubre el pueblo entero.'),
        ('aa-los-cristianos-aire-2002', 'Los Cristianos', 'nucleo-los-cristianos', LC, 'Quinquenal', 2002,
         '/Vuelos_Historicos/vuelo_quinquenal/HUSO_28/A-0007_1102_001_8996_cog.tif', 'vuelo Quinquenal',
         'h-piratas-1746', 'Propuesta del chat: un «antes» más de Los Cristianos (lo decide Jerome).'),
        ('aa-las-americas-aire', 'Playa de las Américas', 'playa-americas', (28.062, -16.7342), 'Interministerial', None, None, CRED_INTER, 'h-despegue-sur', None),
        ('aa-las-galletas-aire', 'Las Galletas', 'nucleo-las-galletas', (28.0072, -16.654), 'Interministerial', None, None, CRED_INTER,
         'h-las-galletas', 'En la costa: mirar también el de Costas (1989).')]:
    PUZ.append(escribir('B1', pid, {
        'municipio': 'Arona', 'ine': '38006', 'nucleo': nucleo, 'ficha_app': ficha, 'coordenadas': list(coord), 'tipo': 'aire',
        'antigua': aerea_antigua(vuelo, anio, fot, cred, coord[0], coord[1], nota), 'hoy': aerea_hoy(*coord), 'historia': historia(hid)}))

AR = (28.0999, -16.68)
PUZ.append(escribir('B1', 'aa-arona-aire', {
    'municipio': 'Arona', 'ine': '38006', 'nucleo': None, 'ficha_app': 'ciudad-arona', 'coordenadas': list(AR), 'tipo': 'aire',
    'antigua': aerea_antigua('Interministerial', None, None, CRED_INTER, *AR), 'hoy': aerea_hoy(*AR),
    'historia': historia('h-los-cristianos-arona'), 'poblacion': poblacion('Arona'),
    'nota': 'Es también el puzzle del municipio de Arona en B2.'}))

sf = escribir('B1', 'aa-su-foto', {
    'tipo': 'su-foto',
    'como': ('El jugador hace o elige una foto; se corta en piezas en el móvil y no sale de él. '
             'Si está cerca de un sitio con historia, se le cuenta.'),
    'zonas': [
        {'nombre': 'Los Cristianos', 'centro': list(LC), 'radio_m': 1500, 'historia': historia('h-nombre-los-cristianos')},
        {'nombre': 'El Teide', 'centro': [28.2724, -16.6425], 'radio_m': 9000, 'historia': historia('h-guayota')}],
    'sin_historia': once('Aún no tenemos la historia de este sitio.', '_comun/sin_historia'),
    'nota': 'Cada historia de B3 a B6 puede servir aquí con las coordenadas de su ficha (B1, apartado 3).'})

# ---------- B2 · un puzzle por municipio desde el aire ----------
MUN = [
 ('Adeje', '38001', 'ciudad-adeje', 28.1221, -16.7338, 'h-casa-fuerte'),
 ('Arafo', '38004', 'ciudad-arafo', 28.3402, -16.4184, 'h-arafo'),
 ('Arico', '38005', 'ciudad-arico', 28.1657, -16.5009, 'h-abades'),
 ('Buenavista del Norte', '38010', 'ciudad-buenavista', 28.3718, -16.851, 'h-buenavista'),
 ('Candelaria', '38011', 'ciudad-candelaria', 28.3513, -16.3694, 'h-candelaria'),
 ('El Rosario', '38032', 'ciudad-rosario', 28.451, -16.3672, 'h-rosario'),
 ('El Sauzal', '38041', 'ciudad-sauzal', 28.4793, -16.4345, 'h-sauzal'),
 ('El Tanque', '38044', 'ciudad-tanque', 28.3562, -16.7792, 'h-tanque'),
 ('Fasnia', '38012', 'ciudad-fasnia', 28.2366, -16.4409, 'h-fasnia'),
 ('Garachico', '38015', 'ciudad-garachico', 28.3755, -16.7627, 'h-garachico'),
 ('Granadilla de Abona', '38017', 'ciudad-granadilla', 28.1218, -16.5775, 'h-camellos'),
 ('Guía de Isora', '38019', 'nucleo-guia-isora', 28.2111, -16.7788, 'h-guia-isora'),
 ('Güímar', '38020', 'ciudad-guimar', 28.3106, -16.4126, 'h-piramides'),
 ('Icod de los Vinos', '38022', 'ciudad-icod', 28.3671, -16.7138, 'h-drago'),
 ('La Guancha', '38018', 'ciudad-guancha', 28.3729, -16.6534, 'h-guancha'),
 ('La Matanza de Acentejo', '38025', 'ciudad-matanza', 28.4481, -16.458, 'h-matanza'),
 ('La Orotava', '38026', 'ciudad-orotava', 28.3915, -16.5226, 'h-humboldt'),
 ('La Victoria de Acentejo', '38051', 'ciudad-victoria', 28.434, -16.4709, 'h-victoria'),
 ('Los Realejos', '38031', 'ciudad-realejos', 28.3852, -16.5841, 'h-realejos'),
 ('Los Silos', '38042', 'ciudad-silos', 28.3655, -16.8169, 'h-silos'),
 ('Puerto de la Cruz', '38028', 'ciudad-puerto-cruz', 28.416, -16.5506, 'h-taoro'),
 ('San Cristóbal de La Laguna', '38023', 'ciudad-laguna', 28.4879, -16.3159, 'h-laguna'),
 ('San Juan de la Rambla', '38034', 'ciudad-san-juan-rambla', 28.3935, -16.6492, 'h-san-juan-rambla'),
 ('San Miguel de Abona', '38035', 'ciudad-san-miguel', 28.0968, -16.616, 'h-san-miguel'),
 ('Santa Cruz de Tenerife', '38038', 'ciudad-santa-cruz', 28.4671, -16.2472, 'h-castillo'),
 ('Santa Úrsula', '38039', 'ciudad-santa-ursula', 28.4252, -16.4915, None),
 ('Santiago del Teide', '38040', 'ciudad-santiago-teide', 28.2974, -16.8155, 'h-chinyero'),
 ('Tacoronte', '38043', 'ciudad-tacoronte', 28.4808, -16.4127, 'h-tranvia'),
 ('Tegueste', '38046', 'ciudad-tegueste', 28.5228, -16.3379, 'h-tegueste'),
 ('Vilaflor de Chasna', '38052', 'ciudad-vilaflor', 28.1589, -16.637, 'h-hermano-pedro'),
]
COSTA = {'Adeje', 'Candelaria', 'Garachico', 'Puerto de la Cruz', 'Santa Cruz de Tenerife', 'Los Silos', 'Buenavista del Norte'}
for mun, ine, ficha, la, lo, hid in MUN:
    pid = 'aa-%s-aire' % ficha.replace('ciudad-', '').replace('nucleo-', '')
    nota = 'Cerca de la costa: mirar también el de Costas (1989).' if mun in COSTA else None
    obj = {'municipio': mun, 'ine': ine, 'nucleo': None, 'ficha_app': ficha, 'coordenadas': [la, lo], 'tipo': 'aire',
           'antigua': aerea_antigua('Interministerial', None, None, CRED_INTER, la, lo, nota), 'hoy': aerea_hoy(la, lo),
           'historia': historia(hid, pensar='aire'), 'historia_bloque': H[hid]['bloque'] if hid else None,
           'poblacion': poblacion(mun)}
    if not hid:
        obj['pensar'] = once(PENSAR_AIRE, '_comun/pensar_aire')
        obj['pendiente'] = ['Sin historia con fuente sólida todavía: entra con la frase de población y el «Para pensar» de B2.']
    if mun == 'Candelaria':
        obj['fichas_app_tambien'] = ['candelaria']
        obj['nota'] = ('La basílica (ficha «candelaria», 28.3525, −16.37) está a unos 150 m del punto del municipio: '
                       'un solo puzzle sirve para los dos (B2, apartado 3; B6, S5).')
    if mun == 'Arafo':
        obj['comprobar'] = 'Al bajar la foto: que la colada entre Arafo y Güímar se vea en el encuadre; si no, el «Para pensar» de B2.'
    PUZ.append(escribir('B2', pid, obj))

for pid, nucleo, mun, ine, ficha, la, lo, hid, nota in [
        ('aa-el-medano-aire', 'El Médano', 'Granadilla de Abona', '38017', 'el-medano', 28.0443, -16.5384, 'h-camellos',
         'Su postal antigua está en B6 (S1). Misma historia que el puzzle de Granadilla: decide Jerome si van los dos.'),
        ('aa-san-andres-aire', 'San Andrés', 'Santa Cruz de Tenerife', '38038', 'nucleo-san-andres', 28.5055, -16.1925, 'h-san-andres',
         'Su postal del castillo está en B4 (M5).'),
        ('aa-taganana-aire', 'Taganana', 'Santa Cruz de Tenerife', '38038', 'nucleo-taganana', 28.5606, -16.2182, None,
         'Historia por buscar. La postal 1789 «Camino de Taganana» está por mirar (B4).'),
        ('aa-piramides-guimar-aire', 'Pirámides de Güímar', 'Güímar', '38020', 'piramides-guimar', 28.3208, -16.4138, 'h-piramides',
         'B6, S3. Misma historia que el puzzle de Güímar: si el encuadre del pueblo ya las muestra, basta uno (decide Jerome).')]:
    obj = {'municipio': mun, 'ine': ine, 'nucleo': nucleo, 'ficha_app': ficha, 'coordenadas': [la, lo], 'tipo': 'aire',
           'antigua': aerea_antigua('Interministerial', None, None, CRED_INTER, la, lo,
                                    None if nucleo == 'Pirámides de Güímar' else 'En la costa: mirar también el de Costas (1989).'),
           'hoy': aerea_hoy(la, lo), 'historia': historia(hid, pensar='aire'), 'nota': nota}
    if not hid:
        obj['pensar'] = once(PENSAR_AIRE, '_comun/pensar_aire')
        obj['pendiente'] = ['Sin historia con fuente sólida todavía.']
    PUZ.append(escribir('B2', pid, obj))

# ---------- B3 a B6 · las fotos antiguas a pie de calle (la J5) ----------
NORMAN = 'Carl Norman (1861–1936)'
R_AUT = 'autor muerto antes de 1946'
R_POST = 'sin autor, publicada antes de 1946 (postal o impresa)'
R_1876 = 'sin autor ni publicación conocida, de antes de 1876 y verificada'
FOTOS = [
 ('B3', 'aa-puerto-taoro-1893', 'Puerto de la Cruz', '38028', 'park-taoro', 28.4133, -16.5483, 'h-taoro', ('1605', 'HOTEL TAORO Y JARDINES', '1893', NORMAN, '495055 (prevista)', R_AUT, None)),
 ('B3', 'aa-puerto-botanico-1893', 'Puerto de la Cruz', '38028', 'jardin-botanico-puerto-cruz', 28.4116, -16.5358, 'h-botanico', ('1704', 'JARDÍN BOTÁNICO', '1893', NORMAN, '495154 (prevista)', R_AUT, None)),
 ('B3', 'aa-puerto-martianez-1893', 'Puerto de la Cruz', '38028', 'lago-martianez', 28.4188, -16.5443, 'h-martianez', ('1659', 'MARTIÁNEZ', '1893', NORMAN, '495109 (prevista)', R_AUT, None)),
 ('B3', 'aa-puerto-san-telmo-1893', 'Puerto de la Cruz', '38028', 'ermita-san-telmo', 28.41755, -16.545617, 'h-san-telmo', ('1609', 'SAN TELMO, EL TAORO Y TEIDE', '1893', NORMAN, '495059 (prevista)', R_AUT, None)),
 ('B3', 'aa-orotava-valle-1890', 'La Orotava', '38026', 'ciudad-orotava', 28.3915, -16.5226, 'h-humboldt', ('562', 'VALLE DE LA OROTAVA', '1890–1895', 'Rodrigo de la Puerta y Vila (1853–1931)', '494155 (abierta)', R_AUT, None)),
 ('B3', 'aa-orotava-alfombra-1905', 'La Orotava', '38026', 'ciudad-orotava', 28.3915, -16.5226, 'h-alfombras', ('1452', 'ALFOMBRA DE FLORES EN LA OROTAVA', '1905', None, '494902 (abierta)', R_POST, None)),
 ('B3', 'aa-teide-1900', 'La Orotava', '38026', 'caldeira-canadas', 28.22, -16.62, 'h-guayota', ('1561', 'EL TEIDE', 'hacia 1900', None, '495011 (prevista)', R_POST, 'Maison Alexandre')),
 ('B3', 'aa-realejos-1893', 'Los Realejos', '38031', 'ciudad-realejos', 28.3852, -16.5841, 'h-realejos', ('2416', 'LOS REALEJOS', '1893', NORMAN, '495866 (prevista)', R_AUT, None)),
 ('B3', 'aa-matanza-teide-1893', 'La Matanza de Acentejo', '38025', 'ciudad-matanza', 28.4481, -16.458, 'h-matanza', ('1587', 'PANORÁMICA DEL TEIDE DESDE LA MATANZA', '1893', NORMAN, '495037 (prevista)', R_AUT, None)),
 ('B3', 'aa-tacoronte-tranvia-1915', 'Tacoronte', '38043', 'ciudad-tacoronte', 28.4808, -16.4127, 'h-tranvia', ('2451', 'CARRETERA DE TACORONTE Y TRANVÍA', '1915–1920', None, '495901 (prevista)', R_POST, None)),
 ('B4', 'aa-santa-cruz-castillo-1868', 'Santa Cruz de Tenerife', '38038', 'castillo-san-cristobal', 28.4677, -16.2476, 'h-castillo', ('790', 'SANTA CRUZ, PUERTO Y CASTILLO DE SAN CRISTÓBAL', '1868', None, 'hacia 494407 (aproximada)', R_1876, None)),
 ('B4', 'aa-santa-cruz-tigre-1925', 'Santa Cruz de Tenerife', '38038', 'castillo-san-cristobal', 28.4677, -16.2476, 'h-tigre', ('2214', 'CAÑÓN TIGRE', 'décadas de 1920–1930', None, '495664 (prevista)', R_POST, 'Centro de Propaganda y Fomento del Turismo')),
 ('B4', 'aa-santa-cruz-teatro-1866', 'Santa Cruz de Tenerife', '38038', 'teatro-guimera', 28.4669, -16.2517, 'h-guimera', ('737', 'VISTA PARCIAL: TEATRO Y RECOVA', '1866', 'Juan González Méndez (1824–1907)', 'entre 494330 y 494354', R_AUT, None)),
 ('B4', 'aa-santa-cruz-candelaria-1890', 'Santa Cruz de Tenerife', '38038', 'ciudad-santa-cruz', 28.4671, -16.2472, None, ('2158', 'SANTA CRUZ, PLAZA DE LA CANDELARIA (DE LA CONSTITUCIÓN)', '1890–1895', None, '495608 (prevista)', R_POST, None)),
 ('B4', 'aa-san-andres-castillo-1895', 'Santa Cruz de Tenerife', '38038', 'nucleo-san-andres', 28.5055, -16.1925, 'h-san-andres', ('1440', 'CASTILLO DE SAN ANDRÉS', '1895–1900', None, 'entre 494890 y 495057', R_POST, None)),
 ('B4', 'aa-laguna-adelantado-1890', 'San Cristóbal de La Laguna', '38023', 'plaza-adelantado-laguna', 28.4875, -16.3135, 'h-laguna', ('1463', 'LA LAGUNA, FUENTE DE LA PLAZA DEL ADELANTADO', '1890–1895', None, '494913 (prevista)', R_POST, None)),
 ('B4', 'aa-laguna-lercaro-1930', 'San Cristóbal de La Laguna', '38023', 'casa-lercaro', 28.4895, -16.3149, 'h-lercaro', ('1470', 'CASA LERCARO', 'década de 1930', None, '494920 (prevista)', R_POST, None)),
 ('B5', 'aa-icod-drago-1893', 'Icod de los Vinos', '38022', 'icod', 28.3665, -16.7222, 'h-drago', ('7913', 'DRAGO', '1893', NORMAN, '512267 o 512266 (prevista)', R_AUT, None)),
 ('B5', 'aa-garachico-roque-1893', 'Garachico', '38015', 'ciudad-garachico', 28.3755, -16.7627, 'h-garachico', ('7910', 'ROQUE DE GARACHICO', '1893', NORMAN, '512264 o 512263 (prevista)', R_AUT, None)),
 ('B6', 'aa-el-medano-1890', 'Granadilla de Abona', '38017', 'el-medano', 28.0443, -16.5384, 'h-camellos', ('1785', 'EL MÉDANO', '1890–1895', None, '495235 (prevista)', R_POST, None)),
 ('B6', 'aa-vilaflor-1914', 'Vilaflor de Chasna', '38052', 'ciudad-vilaflor', 28.1589, -16.637, 'h-hermano-pedro', ('1828', 'VILAFLOR. PANORÁMICA', 'antes de 1914', 'Marcos Baeza Carrillo (1858–1914)', '495278 (prevista)', R_AUT, None)),
 ('B6', 'aa-arico-iglesia-1905', 'Arico', '38005', 'ciudad-arico', 28.1657, -16.5009, None, ('1575', 'IGLESIA DE ARICO', '1905–1910', None, '495025 (prevista)', R_POST, None)),
 ('B6', 'aa-guimar-1893', 'Güímar', '38020', 'ciudad-guimar', 28.3106, -16.4126, 'h-piramides', ('7911', 'PANORÁMICA DE GÜÍMAR', '1893', NORMAN, '512265 o 512264 (prevista)', R_AUT, None)),
]
for b, pid, mun, ine, ficha, la, lo, hid, ph in FOTOS:
    sig, tit, fecha, autor, reg, regla, editor = ph
    obj = {'municipio': mun, 'ine': ine, 'nucleo': None, 'ficha_app': ficha, 'coordenadas': [la, lo], 'tipo': 'antigua',
           'etapa': 'J5', 'antigua': bvpb(sig, tit, fecha, autor, reg, regla, editor),
           'hoy': {'fuente': 'pendiente: la hace Jerome desde el mismo sitio', 'fichero': None},
           'historia': historia(hid)}
    if not hid:
        obj['pendiente'] = ['Sin historia con fuente sólida: no entra hasta tenerla.']
    if pid == 'aa-guimar-1893':
        obj['nota'] = 'Comparte la historia de las «pirámides» con las parejas aéreas de Güímar: decide Jerome si van todas.'
    if pid in ('aa-san-andres-castillo-1895',):
        obj['comprobar'] = 'Al mirar la postal: que se vea la torre (rota o entera) para que el «Para pensar» tenga respuesta.'
    PUZ.append(escribir(b, pid, obj))

indice = [{'id': p['id'], 'bloque': p['bloque'], 'tipo': p.get('tipo'), 'municipio': p.get('municipio'),
           'nucleo': p.get('nucleo'), 'historia': (p.get('historia') or {}).get('id'),
           'foto_lista': bool((p.get('hoy') or {}).get('sha256')) and (p.get('antigua') is None or bool(p['antigua'].get('sha256')))}
          for p in PUZ] + [{'id': sf['id'], 'bloque': 'B1', 'tipo': 'su-foto'}]
json.dump({'preparado': HOY, 'puzzles': indice}, open(os.path.join(SAL, 'indice-puzzles.json'), 'w', encoding='utf-8'),
          ensure_ascii=False, indent=1)
print('puzzles:', len(indice))
