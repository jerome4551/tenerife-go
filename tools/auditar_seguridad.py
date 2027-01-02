#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Barrido de seguridad y codificacion. Solo lee.
    python3 tools/auditar_seguridad.py
Marca con <-- lo que hay que mirar a mano: no todo lo marcado es un fallo."""
import io, re, os, sys, json, hashlib, unicodedata, collections, glob

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# index.html Y los ficheros de datos que carga (datos/titsa.js, desde el 9 de
# octubre de 2026): la codificacion y la inyeccion se miran en todo lo que el
# navegador ejecuta, no solo en lo que queda dentro de index.html. Los numeros
# de linea de index.html no se mueven: ver tools/fuente.py.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fuente
s  = fuente.html()
sw = io.open(os.path.join(RAIZ, 'sw.js'), encoding='utf8').read()

print('=== codificacion ===')
print('  NFC puro                     : %s' % ('si' if s == unicodedata.normalize('NFC', s) else 'NO'))
print('  U+FFFD / controles / CRLF    : %d / %d / %d'
      % (s.count('�'),
         sum(1 for c in s if ord(c) < 32 and c not in '\n\t'),
         s.count('\r\n')))
print('  subrogados sueltos           : %d' % sum(1 for c in s if 0xD800 <= ord(c) <= 0xDFFF))
print('  tabuladores                  : %d' % s.count('\t'))
INV = {0x00A0:'NBSP', 0x200B:'ZWSP', 0x200D:'ZWJ', 0xFEFF:'BOM', 0x00AD:'SHY', 0x202F:'NNBSP'}
inv = ['U+%04X %s x%d' % (c, n, s.count(chr(c))) for c, n in sorted(INV.items()) if s.count(chr(c))]
print('  invisibles                   : %s' % (', '.join(inv) or 'ninguno'))
# Estos tres no tienen sitio en un texto: no se ven y no hacen falta (los NBSP de la
# tipografia francesa y los ZWJ de los emojis compuestos, si). El 23 de octubre de 2026
# quedaba uno, un guion blando dentro de «salonikach», en polaco, desde septiembre, y
# nada lo paraba. Se mira el fuente entero y los textos que la app lee aparte
# (idiomas/<idioma>.json y faq/<idioma>.json). Este SI tumba la auditoria.
NUNCA = {0x00AD: 'SHY', 0x200B: 'ZWSP', 0xFEFF: 'BOM'}
_re_nunca = re.compile('[%s]' % ''.join(chr(c) for c in NUNCA))
_textos = [('el fuente', s)] + [(os.path.relpath(f, RAIZ), io.open(f, encoding='utf8').read())
           for f in sorted(glob.glob(os.path.join(RAIZ, 'idiomas', '*.json')) + glob.glob(os.path.join(RAIZ, 'faq', '*.json')))]
sueltos = []
for _n, _t in _textos:
    for _m in _re_nunca.finditer(_t):
        _ctx = _t[max(0, _m.start() - 30):_m.start() + 15].replace('\n', ' ')
        for _c, _nom in NUNCA.items():
            _ctx = _ctx.replace(chr(_c), '[' + _nom + ']')
        sueltos.append('%s, linea %d: %s' % (_n, _t.count('\n', 0, _m.start()) + 1, _ctx))
print('  guion blando, ancho cero o BOM: %d%s' % (len(sueltos), '   <-- en rojo' if sueltos else ''))
for _x in sueltos[:10]:
    print('    <--  ' + _x)
print('  mojibake (Ã©, Ã±, â€)         : %d' % sum(s.count(x) for x in ('Ã©','Ã±','â€','Ã¡','Ã³')))
# Un atributo dos veces en la misma etiqueta (17 de noviembre de 2026): el buscador del mapa llevaba maxlength="100"
# dos veces, desde no se sabe cuándo, y nada lo veía. El navegador se queda con el primero sin avisar, así que el día que
# alguien cambie uno el otro manda sin que se note. Se mira cada página de la raíz (index.html y las demás). Este SI
# tumba la auditoría.
from html.parser import HTMLParser
class _Repetidos(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True); self.hallados = []
    def _mira(self, tag, attrs):
        vistos = set()
        for k, _v in attrs:
            if k in vistos: self.hallados.append((self.getpos()[0], tag, k))
            vistos.add(k)
    handle_starttag = handle_startendtag = _mira
repetidos = []
for _f in sorted(glob.glob(os.path.join(RAIZ, '*.html')) + [os.path.join(RAIZ, 'isla', 'index.html')]):   # y la del juego (28-12-2026)
    _p = _Repetidos(); _p.feed(io.open(_f, encoding='utf8').read()); _p.close()
    repetidos += ['%s, linea %d: <%s> lleva «%s» dos veces' % (os.path.relpath(_f, RAIZ), _l, _t, _k) for _l, _t, _k in _p.hallados]
print('  atributo repetido en una etiqueta: %d%s' % (len(repetidos), '   <-- en rojo' if repetidos else ''))
for _x in repetidos[:10]:
    print('    <--  ' + _x)

print('\n=== inyeccion ===')
for f in ('eval(', 'new Function(', 'document.write('):
    print('  %-18s           : %d' % (f, s.count(f)))
proto = len(re.findall(r'__proto__|constructor\s*\[|prototype\s*\[', s))
print('  __proto__ / constructor[]    : %d' % proto)
anc = re.findall(r'<a\b[^>]*>', s)
tb  = [a for a in anc if 'target' in a and '_blank' in a]
print('  target="_blank" sin noopener : %d de %d' % (len([a for a in tb if 'noopener' not in a]), len(tb)))
# el argumento puede llevar parentesis dentro (encodeURIComponent), asi que
# se equilibran en vez de cortar en el primer ')': si no, marca falsos positivos
def args_de(txt, ini):
    d = 0
    for k in range(ini, len(txt)):
        if txt[k] == '(': d += 1
        elif txt[k] == ')':
            d -= 1
            if d == 0: return txt[ini+1:k]
    return ''
wo = [args_de(s, m.end()-1) for m in re.finditer(r'window\.open\s*\(', s)]
print('  window.open sin noopener     : %d de %d' % (len([o for o in wo if 'noopener' not in o]), len(wo)))

print('\n  interpolacion dentro de atributos peligrosos (revisar a mano):')
for atr in ('href', 'src', 'action', 'formaction', 'srcdoc', 'style'):
    hits = re.findall(r'%s\s*=\s*"[^"]*\$\{[^"]*"' % atr, s)
    vistos = set()
    for h in hits:
        for i in re.findall(r'\$\{([^}]*)\}', h):
            k = i.strip()[:64]
            if k in vistos: continue
            vistos.add(k)
            seguro = ('escapeAttr' in i or 'encodeURI' in i
                      or re.fullmatch(r"[\w.]+\s*\?\s*'[^']*'\s*:\s*'[^']*'", i.strip()) is not None
                      or re.fullmatch(r'[\w.]+\s*(?:\*|\+|-)?\s*[\w.\'"]*', i.strip()) is not None)
            print('    %-6s %-8s %s' % ('' if seguro else '<--', atr, k))

print('\n=== bloque de guaguas: nada sin escapar ===')
# El escapado puede estar en la LINEA SIGUIENTE, cuando la plantilla parte el
# ternario. Cortando en \n, `${stop.municipio` salia como interpolacion sin
# escapar y el escapeHtml estaba justo debajo: un aviso que siempre es mentira
# ensena a ignorar el control entero. Se mira la interpolacion completa,
# emparejando las llaves.
def interp_completa(txt, i):
    d = 0
    for k in range(i, min(len(txt), i + 400)):
        if txt[k] == '{': d += 1
        elif txt[k] == '}':
            d -= 1
            if d == 0: return txt[i:k + 1]
    return txt[i:i + 400]

crudo = []
for m in re.finditer(r'\$\{(?:stop|line|l)\.(?:nombre|numero|municipio|color)', s):
    t = interp_completa(s, m.start() + 1)
    if 'escapeHtml' not in t and 'escapeAttr' not in t:
        crudo.append(t.replace('\n', ' ')[:110])
print('  interpolaciones sin escapar  : %d' % len(crudo))
for c in crudo[:5]: print('    ' + c.strip())

print('\n=== textos visibles escritos a pelo ===')
# La auditoria de idiomas solo mira las tablas: no ve un literal en español
# metido en una plantilla. Este control es el que caza esos.
#
# La primera version solo miraba .textContent/.innerText/.placeholder y una
# lista corta de palabras. Se le escaparon los 25 textos del modulo PWA, que
# iban por innerHTML, confirm() y alert(): el panel de informacion entero
# salia en español en los ocho idiomas. Ahora mira tambien los dialogos y los
# atributos, y decide si un texto es español por acentos o por dos palabras
# funcionales, en vez de por una lista de sustantivos que siempre se queda
# corta -'⏳ Localizando…' no tiene ninguna-.
# showLayerMsg y showLayerToast pintan en pantalla igual que un alert. Se
# suman a la lista porque los cuatro avisos de cambio de capa estaban fijos en
# español y ningun control los veia. Y avisoApp, que desde el 20 de noviembre
# de 2026 (prueba de los dos moviles, bloque 7) pinta lo que pintaban los alert.
# innerHTML se anadio despues: por ahi salian el "Sin foto en Wikipedia" rojo
# de 270 fichas y los dos rotulos del panel de rutas, los tres fijos en
# castellano para los ocho idiomas. Un texto pintado por innerHTML se lee
# igual que uno pintado por textContent.
CTX = (r'(?:\.(?:textContent|innerText|innerHTML|placeholder|title|ariaLabel)\s*=\s*'
       r'|(?:confirm|alert|prompt|showLayerMsg|showLayerToast|showGpsToast|avisoApp)\s*\(\s*'
       r"|insertAdjacentHTML\s*\(\s*'[a-zA-Z]+'\s*,\s*"
       r"|setAttribute\s*\(\s*'(?:aria-label|title|placeholder|alt)'\s*,\s*)")
PAL = (r'\b(?:el|la|los|las|un|una|de|del|que|no|se|su|tu|con|para|por|en|y|o|es|'
       r'est[aá]|hay|más|sin|al|lo|te|ya|muy|pero|como|cuando|donde|desde|hasta|'
       r'sobre|entre|todo|toda|esta|este|esa|ese)\b')

def ini_sentencia(txt, pos):
    """Principio de la sentencia que contiene `pos`.

    La version anterior miraba 140 caracteres hacia atras a pelo, y con eso
    un `L_.clave || 'respaldo'` de DOS LINEAS MAS ARRIBA hacia que el control
    se callara ante un literal que no tenia nada que ver. Asi se le escaparon
    "Buscando paradas y lineas..." y los dos "Servicio no configurado
    todavia.": ninguno pasaba por el idioma, los tres salian en castellano en
    los ocho, y el control los daba por buenos."""
    return max(txt.rfind(';', 0, pos), txt.rfind('{', 0, pos),
               txt.rfind('}', 0, pos), txt.rfind('\n', 0, pos)) + 1

def es_espanol(t):
    if re.search(r'[áéíóúñ¿¡ÁÉÍÓÚÑ]', t):
        return True
    return len(re.findall(PAL, t, re.I)) >= 2

# El panel de administracion va SOLO en español, por decision de producto.
# Se localiza por sus marcas y no por numero de linea, que se mueve solo.
try:
    adm_ini = s.index('PANEL DE ADMINISTRACIÓN')
    adm_fin = s.index('<!-- \u2550', s.index('SISTEMA DE ADMINISTRACIÓN'))
except ValueError:
    adm_ini = adm_fin = -1

fijos = []
for m in re.finditer(CTX + r'(`[^`]{0,300}`|\'[^\']{0,300}\'|"[^"]{0,300}")', s):
    lit = m.group(1)
    if not es_espanol(lit[1:-1]): continue
    if adm_ini <= m.start() <= adm_fin: continue
    # el acceso al idioma puede ir ANTES del literal, como fallback
    ctx = s[ini_sentencia(s, m.start()):m.end()]
    if re.search(r'L_\.|\bL\(\)\.|\bt\(\)|\btx\(|\bptx\(|LANGS|\|\|', ctx): continue
    # una fila de tabla de idiomas (es:'...') no es un literal suelto
    if re.search(r"\b(?:es|en|fr|de|it|nl|zh|zht)\s*:\s*$", s[:m.end() - len(lit)]): continue
    fijos.append((s.count('\n', 0, m.start()) + 1, lit.replace('\n', ' ')[:88]))
# Plurales construidos a mano dentro de una plantilla. Es la forma que mas se
# escapa: `${n} lugar${n !== 1 ? 'es' : ''}` no tiene acentos ni dos palabras
# funcionales, asi que ninguna de las dos reglas de arriba lo ve, y sale en
# español en los ocho idiomas. Habia tres en el buscador de lugares.
SUSTANTIVOS = (r'lugar|resultado|l[ií]nea|parada|d[ií]a|hora|plaza|mesa|punto|'
               r'sitio|playa|opci[oó]n|coincidencia|elemento|foto')
for m in re.finditer(r'[^\n]*\$\{[^}]*\}\s*(?:' + SUSTANTIVOS + r')[a-z]*[^\n]{0,60}', s):
    t = m.group(0).strip()
    if re.match(r'^(?:es|en|fr|de|it|nl|zh|zht)\s*:', t):
        continue
    if re.search(r'\bL\.\w+|\btx\(|\bplural\(', t):
        continue
    fijos.append((s.count('\n', 0, m.start()) + 1, t[:88]))

# Tercera regla. Las dos de arriba no ven una palabra suelta: "Calculando…"
# no lleva acento ni dos palabras funcionales, y era el rotulo del boton de
# calcular ruta en los ocho idiomas. La lista es corta a proposito -solo
# verbos y sustantivos de interfaz- y solo se aplica donde se pinta.
INTERFAZ = (r'\b(?:cargando|buscando|guardando|enviando|calculando|descargando|'
            r'localizando|generando|comprobando|abriendo|cerrando|borrando|'
            r'copiado|guardado|enviado|reintentar|cancelar|aceptar)\b')
for m in re.finditer(CTX + r'(`[^`]{0,200}`|\'[^\'\n]{0,200}\'|"[^"\n]{0,200}")', s):
    lit = m.group(1)
    cuerpo = re.sub(r'<[^>]*>', ' ', lit[1:-1])
    cuerpo = re.sub(r'\$\{[^}]*\}', ' ', cuerpo)          # lo interpolado ya se mira aparte
    if not re.search(INTERFAZ, cuerpo, re.I): continue
    if adm_ini <= m.start() <= adm_fin: continue
    ctx = s[ini_sentencia(s, m.start()):m.end()]
    if re.search(r'L_\.|\bL\(\)\.|\bt\(\)|\btx\(|\bptx\(|LANGS|\|\|', ctx): continue
    if re.search(r"\b(?:es|en|fr|de|it|nl|zh|zht)\s*:\s*$", s[:m.end() - len(lit)]): continue
    par = (s.count('\n', 0, m.start()) + 1, lit.replace('\n', ' ')[:88])
    if par not in fijos: fijos.append(par)

# Cuarta regla: avisadores cuyo texto NO es el primer argumento
# -showMessage(elemento, tipo, texto)-. Con una expresion regular sola no
# vale: se para en el primer literal de la llamada, que es 'error', lo
# descarta por no ser español y se salta el que de verdad se lee. Aqui se
# miran TODOS los literales de la llamada.
AVISADORES = r'\b(?:showMessage|showToast|showBusToast|showShareToast|pushToast)\s*\('
for m in re.finditer(AVISADORES, s):
    fin_llamada = s.find(';', m.end())
    salto = s.find('\n', m.end())
    if fin_llamada < 0 or (0 <= salto < fin_llamada): fin_llamada = salto
    if fin_llamada < 0: continue
    llamada = s[m.end():fin_llamada]
    if re.search(r'L_\.|\bL\(\)\.|\bt\(\)|\btx\(|\bptx\(|LANGS', llamada): continue
    for lm in re.finditer(r'(`[^`]{0,300}`|\'[^\'\n]{0,300}\'|"[^"\n]{0,300}")', llamada):
        cuerpo = lm.group(1)[1:-1]
        if not es_espanol(cuerpo): continue
        if adm_ini <= m.start() <= adm_fin: continue
        par = (s.count('\n', 0, m.start()) + 1, lm.group(1)[:88])
        if par not in fijos: fijos.append(par)

print('  literales en español sin pasar por el idioma: %d' % len(fijos))
for ln, t in fijos[:12]:
    print('    <--  linea %-6d %s' % (ln, t))
# Este control SI tumba la auditoria. Un aviso que solo se imprime acaba
# ignorandose, y esto es justo lo que se cuela sin que nadie lo vea.
CON_FALLO = bool(fijos) or bool(sueltos) or bool(repetidos)

print('\n=== marcas data-tx fuera de sitio ===')
# El marcado masivo de data-tx busca un texto y le pega el atributo al
# elemento que lo contiene. Si ese texto vive dentro de una CADENA de
# JavaScript -y hay HTML dentro de cadenas, como el panel de instalar la
# app- el atributo se cuela EN EL DATO en vez de en el marcado: la frase ya
# esta traducida entera por idioma y encima lleva una marca pidiendo que se
# traduzca un trozo. Paso de verdad en TX.ios y lo destapo de rebote el
# control de etiquetas HTML descuadradas. Aqui se caza directo.
# LOS COMENTARIOS NO CUENTAN, Y ES IMPORTANTE QUE NO CUENTEN.
# Lo que hace dano es un data-tx dentro de una CADENA: ahi acaba en el dato
# y sale impreso. Dentro de un comentario no llega a ninguna parte, y es
# justo donde hay que poder escribirlo para explicar por que un elemento lo
# lleva. Un control que salta con los comentarios se acaba esquivando
# escribiendo peores comentarios, que es peor que no tenerlo.
# Se tapan con espacios en vez de borrarlos para que los numeros de linea
# del resto del informe sigan siendo los de verdad.
def _sin_comentarios(t):
    def _tapar(m):
        return re.sub(r'[^\n]', ' ', m.group(0))
    t = re.sub(r'/\*[\s\S]*?\*/', _tapar, t)
    return re.sub(r'(?m)^[ \t]*//[^\n]*', _tapar, t)

_en_script = []
for _m in re.finditer(r'<script\b[^>]*>([\s\S]*?)</script>', s, re.I):
    _cuerpo = _sin_comentarios(_m.group(1))
    _base = _m.start(1)
    for _x in re.finditer(r'data-tx(?:-aria|-title|-ph)?=', _cuerpo):
        _ln = s[:_base + _x.start()].count('\n') + 1
        _en_script.append((_ln, s[_base + _x.start() - 60:_base + _x.start() + 40].replace('\n', ' ')))
print('  data-tx dentro de un <script>            : %d' % len(_en_script))
for _ln, _t in _en_script[:6]:
    print('    <--  linea %-6d %s' % (_ln, _t))
if _en_script:
    CON_FALLO = True

print('\n=== tipografia china ===')
# En chino no se deja espacio detras de los signos de ancho completo, ni se
# usan los latinos pegados a un hanzi. Lo segundo lo mira auditar_web.js
# sobre las tablas; esto barre el fuente entero, plantillas incluidas.
esp = re.findall(r'[\u3002\uff0c\uff1b\uff1a\uff01\uff1f] [\u3400-\u9fff]', s)
print('  espacio detras de un signo chino : %d' % len(esp))
for e in sorted(set(esp))[:6]:
    i = s.find(e)
    print('    <--  ...%s...' % s[max(0,i-28):i+12].replace('\n', ' '))

print('\n=== service worker ===')
print('  tipos de mensaje aceptados   : %s' % ', '.join(sorted(set(re.findall(r"d\.type === '(\w+)'", sw))) or ['-']))
print('  clients.claim / skipWaiting  : %s / %s' % ('si' if 'clients.claim' in sw else 'no',
                                                    'si' if 'skipWaiting' in sw else 'no'))

print('\n=== CSP ===')
m = re.search(r'Content-Security-Policy" content="([^"]+)"', s)
if not m: print('  *** no hay meta CSP ***')
else:
    for d in [x.strip() for x in m.group(1).split(';') if x.strip()]:
        aviso = ''
        if d.startswith('script-src') and "'unsafe-inline'" in d: aviso = '  <-- permite JS inline'
        if "'unsafe-eval'" in d: aviso = '  <-- permite eval'
        print('    %s%s' % (d[:92], aviso))
    for falta in ('frame-ancestors', 'form-action', 'base-uri', 'object-src'):
        print('    %-16s %s' % (falta, 'presente' if falta in m.group(1) else 'AUSENTE'))


print('\n=== isla/, el juego ===')
# «Tenerife Go a través del tiempo» (28 de diciembre de 2026) es otra pagina del mismo origen que la app: lo que corra alli puede leer lo que la app
# guarda en el dispositivo, la sesion de la cuenta incluida. No pide nada a otros servidores, y su CSP lo deja dicho: solo lo suyo. Su pagina se
# monta en otra sesion (herramientas/para_la_app.py): si un dia llega sin su CSP, con otra mas abierta o con algo de fuera, sale en rojo.
_isla = io.open(os.path.join(RAIZ, 'isla', 'index.html'), encoding='utf8').read()
_mal_isla = []
_mc = re.search(r'<meta http-equiv="Content-Security-Policy" content="([^"]+)">', _isla)
if not _mc:
    _mal_isla.append('no hay meta CSP')
else:
    if re.search(r'<(script|style|link|img|iframe)\b', _isla[:_mc.start()], re.I):
        _mal_isla.append('la CSP va despues de algo que ya carga: solo vale para lo que tiene debajo')
    _dir = {}
    for _d in [x.split() for x in _mc.group(1).split(';') if x.strip()]:
        _dir[_d[0]] = _d[1:]
    _deben = {"default-src": ["'self'"], "connect-src": ["'self'"], "object-src": ["'none'"], "frame-src": ["'none'"], "base-uri": ["'self'"], "form-action": ["'none'"]}
    for _k, _v in _deben.items():
        if _dir.get(_k) != _v:
            _mal_isla.append('%s es «%s» y debe ser «%s»' % (_k, ' '.join(_dir.get(_k, ['(no esta)'])), ' '.join(_v)))
    for _k, _v in _dir.items():
        # los guiones, solo de sus ficheros: desde la version 45 (nota 176) su pagina no lleva ninguno suelto, y «'unsafe-inline'» ya no entra
        _caben = {"'self'", "'none'"} | ({"'unsafe-inline'"} if _k == 'style-src' else set()) | ({'data:', 'blob:'} if _k == 'img-src' else set())
        _sobran = [x for x in _v if x not in _caben]
        if _sobran:
            _mal_isla.append('%s deja entrar «%s»' % (_k, ' '.join(_sobran)))
for _m in re.finditer(r'<(?:script|link|img|iframe|source|audio|video)\b[^>]*?\b(?:src|href)=["\']((?:https?:)?//[^"\']+)', _isla, re.I):
    _mal_isla.append('carga algo de fuera: %s' % _m.group(1)[:80])
# Y lleva dentro three.js y fflate, de licencia MIT: su aviso va con ellas, en isla/LICENCIAS.txt.
_rl = os.path.join(RAIZ, 'isla', 'LICENCIAS.txt')
_lic = io.open(_rl, encoding='utf8').read() if os.path.exists(_rl) else ''
_vj = re.search(r'three\.js r\$\{"(\d+)"\}', io.open(os.path.join(RAIZ, 'isla', 'isla.js'), encoding='utf8').read())
if _lic.count('Permission is hereby granted, free of charge') != 2 or 'three.js authors' not in _lic or 'Arjun Barrett' not in _lic:
    _mal_isla.append('en isla/LICENCIAS.txt falta el aviso de three.js o el de fflate')
elif _vj and ('three    0.%s.' % _vj.group(1)) not in _lic:
    _mal_isla.append('isla.js lleva three.js r%s y isla/LICENCIAS.txt dice otra version' % _vj.group(1))
# (?<=...) y (?<!...): Safari no las entiende hasta iOS 16.4, y no falla esa linea, no se lee el fichero entero. isla.js llego con una, y en esos iPhone
# la portada se quedaba en «0 %», sin decir nada. No lo ve ninguna prueba: el Chromium que las pasa si las entiende.
for _c, _, _fs in os.walk(os.path.join(RAIZ, 'isla')):
    for _f in sorted(_fs):
        if _f.endswith(('.js', '.html')) and re.search(r'\(\?<[=!]', io.open(os.path.join(_c, _f), encoding='utf8').read()):
            _mal_isla.append('%s lleva una expresion (?<...): en un iPhone de antes de iOS 16.4 no se lee el fichero entero' % os.path.relpath(os.path.join(_c, _f), RAIZ))
# El aviso del autor, a la vista en la portada (Jerome, 28 de diciembre de 2026: «Si ponlo en la portada»). La pagina llega montada de otra sesion: si un dia
# viene sin el, en rojo.
if not re.search(r'<div id="inicio">(?:(?!</div>).)*?<small id="derechos">© 2026 Jérôme B\. Todos los derechos reservados\.</small>', _isla, re.S):
    _mal_isla.append('la portada no lleva «© 2026 Jérôme B. Todos los derechos reservados.»')
# «Sin conexion» (version 45, nota 176): isla/lista.json lleva el tamaño y la huella (sha256, 16 cifras) de cada fichero del juego. Si uno se cambia a mano
# o llega a medias, el juego va igual, pero la descarga no acaba nunca, y no lo ve ninguna otra prueba. Y una sola version, la de la lista y la que pide
# la pagina (isla.js?48): sw.js solo sirve lo descargado si coinciden.
_dir_isla = os.path.join(RAIZ, 'isla')
try:
    _lista = json.load(io.open(os.path.join(_dir_isla, 'lista.json'), encoding='utf8'))
    _hay = {os.path.relpath(os.path.join(_c, _f), _dir_isla).replace(os.sep, '/') for _c, _, _fs in os.walk(_dir_isla) for _f in _fs}
    _fuera = {'LICENCIAS.txt', 'baja.js', 'lista.json', 'sw.js'}            # no se descargan: los avisos, y lo que hace la descarga
    for _f in sorted(set(_lista['f']) - _hay):
        _mal_isla.append('lista.json nombra %s, que no esta' % _f)
    for _f in sorted(_hay - set(_lista['f']) - _fuera):
        _mal_isla.append('%s no esta en lista.json: sin conexion faltaria' % _f)
    for _f in sorted(set(_lista['f']) & _hay):
        _b = open(os.path.join(_dir_isla, _f), 'rb').read()
        if [len(_b), hashlib.sha256(_b).hexdigest()[:16]] != _lista['f'][_f]:
            _mal_isla.append('%s no es el de lista.json (tamaño o huella): la descarga «Sin conexion» no acabaria' % _f)
    _vp = re.findall(r'<script src="isla\.js\?(\d+)"></script>', _isla)
    if _vp != [str(_lista['ver'])]:
        _mal_isla.append('la pagina pide isla.js?%s y lista.json es de la version %s' % ('/'.join(_vp) or '(nada)', _lista['ver']))
except (OSError, ValueError, KeyError, TypeError) as _e:
    _mal_isla.append('isla/lista.json no se puede leer: %r' % _e)
print('  su CSP, nada de fuera, sus licencias, el aviso del autor, que lo lea un iPhone de antes de iOS 16.4, y su lista para jugar sin conexion: %s' % ('en rojo' if _mal_isla else 'bien'))
for _x in _mal_isla:
    print('    <--  ' + _x)
if _mal_isla:
    CON_FALLO = True

print('\n=== supabase/ ===')
# Dos avisos del linter de Supabase que se arreglaron el 4 de noviembre de 2026
# (supabase/linter_es_admin_sin_public_y_politicas_select_auth_uid.sql), para que
# no vuelvan por un fichero que se ejecute otra vez:
#  · una funcion SECURITY DEFINER sin quitarle EXECUTE a PUBLIC se puede llamar
#    sin sesion, aunque se le quite a anon: Postgres se lo da a PUBLIC al crearla
#    (lint 0028). Cada una que se crea en supabase/ lleva su revoke ... from public.
#  · auth.uid() a secas en una policy se calcula fila a fila; dentro de
#    (select ...), una vez por consulta (lint 0003, auth_rls_initplan).
# Solo se mira el SQL, quitados los comentarios.
_sql = {}
for _f in sorted(glob.glob(os.path.join(RAIZ, 'supabase', '*.sql'))):
    _sql[os.path.basename(_f)] = re.sub(r'--[^\n]*', '', io.open(_f, encoding='utf8').read())
_definer_sin_revoke = []
for _n, _t in _sql.items():
    for _m in re.finditer(r'create\s+(?:or\s+replace\s+)?function\s+(public\.\w+)\s*\(([^)]*)\)[\s\S]*?;', _t, re.I):
        if not re.search(r'\bsecurity\s+definer\b', _m.group(0), re.I):
            continue
        _rev = re.compile(r'revoke\s+(?:all|execute)\s+on\s+function\s+' + re.escape(_m.group(1)) + r'\s*\([^)]*\)\s+from\s+public\b', re.I)
        if not _rev.search(_t):
            _definer_sin_revoke.append('%s: %s' % (_n, _m.group(1)))
print('  security definer sin revoke de PUBLIC    : %d%s' % (len(_definer_sin_revoke), '   <-- en rojo' if _definer_sin_revoke else ''))
for _x in _definer_sin_revoke:
    print('    <--  ' + _x)
_uid_a_secas = []
for _n, _t in _sql.items():
    for _m in re.finditer(r'(?:create|alter)\s+policy\b[\s\S]*?;', _t, re.I):
        for _u in re.finditer(r'auth\.uid\(\)', _m.group(0)):
            if not re.search(r'\(\s*select\s+$', _m.group(0)[:_u.start()], re.I):
                _uid_a_secas.append('%s: %s' % (_n, ' '.join(_m.group(0).split())[:90]))
                break
print('  policies con auth.uid() a secas          : %d%s' % (len(_uid_a_secas), '   <-- en rojo' if _uid_a_secas else ''))
for _x in _uid_a_secas:
    print('    <--  ' + _x)
#  · una policy que deja escribir a anon sin condicion: «with check (true)», o
#    «using (true)» al cambiar o borrar. Asi era "push_subs alta anon": con la
#    clave publica se metian filas en push_subs sin pasar por guardar_push_sub(),
#    sin sus comprobaciones ni su tope (5 de noviembre de 2026,
#    push_subs_solo_por_guardar_push_sub.sql).
_anon_sin_condicion = []
for _n, _t in _sql.items():
    for _m in re.finditer(r'create\s+policy\b[\s\S]*?;', _t, re.I):
        _p = ' '.join(_m.group(0).split())
        _roles = re.search(r'\bto\s+(.*?)(?:\s+using\b|\s+with\s+check\b|;)', _p, re.I)
        if not _roles or not re.search(r'\b(anon|public)\b', _roles.group(1), re.I):
            continue
        _cmd = (re.search(r'\bfor\s+(all|insert|update|delete|select)\b', _p, re.I) or [None, 'all'])[1].lower()
        if re.search(r'with\s+check\s*\(\s*true\s*\)', _p, re.I) or (
                _cmd in ('all', 'update', 'delete') and re.search(r'\busing\s*\(\s*true\s*\)', _p, re.I)):
            _anon_sin_condicion.append('%s: %s' % (_n, _p[:90]))
print('  policies que dejan escribir a anon sin condicion: %d%s' % (len(_anon_sin_condicion), '   <-- en rojo' if _anon_sin_condicion else ''))
for _x in _anon_sin_condicion:
    print('    <--  ' + _x)
if _definer_sin_revoke or _uid_a_secas or _anon_sin_condicion:
    CON_FALLO = True

print('\n=== flujos de GitHub ===')
# Desde el 20 de noviembre de 2026 (prueba de los dos moviles, bloque 8): app-store.yml usaba ruby/setup-ruby@v1, una
# accion de fuera, por su etiqueta, en el flujo que maneja la firma de Apple. Una etiqueta se puede mover y lo que
# corre cambiaria sin que nadie lo vea; un commit no. Las de fuera van fijadas por su commit de 40 cifras (con la
# version en un comentario); las de GitHub (actions/*), las locales (./) y las de docker:// pueden ir por etiqueta.
_sin_fijar = []
for _f in sorted(glob.glob(os.path.join(RAIZ, '.github', 'workflows', '*.yml')) +
                 glob.glob(os.path.join(RAIZ, '.github', 'workflows', '*.yaml'))):
    for _i, _l in enumerate(io.open(_f, encoding='utf8').read().split('\n'), 1):
        _m = re.match(r'\s*(?:-\s*)?uses:\s*([^\s#]+)', _l)
        if not _m:
            continue
        _u = _m.group(1).strip('\'"')
        if _u.startswith('./') or _u.startswith('docker://'):
            continue
        _quien, _, _ref = _u.partition('@')
        if _quien.split('/')[0] == 'actions':
            continue
        if not re.fullmatch(r'[0-9a-f]{40}', _ref):
            _sin_fijar.append('%s:%d: %s' % (os.path.relpath(_f, RAIZ), _i, _u))
print('  acciones de fuera sin fijar por su commit: %d%s' % (len(_sin_fijar), '   <-- en rojo' if _sin_fijar else ''))
for _x in _sin_fijar:
    print('    <--  ' + _x)
if _sin_fijar:
    CON_FALLO = True

import sys
sys.exit(1 if CON_FALLO else 0)
