#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""El vigia de los estados: una vez por semana mira las fuentes oficiales de los
lugares cerrados, restringidos, solo con reserva o abiertos con aviso, y avisa a
quien mantiene la app cuando cambian, cuando no se pueden leer o cuando hace
demasiado que no se comprueban.

POR QUE EXISTE (11 de diciembre de 2026). Al rehacer las notas 97 y 99 (los
senderos), el PR-TF 6.2 que la nota 97 daba por cerrado (Tenerife ON, 3-12)
habia pasado a «itinerario con aviso»: precaucion por desprendimientos. Nadie
se habia enterado. Jerome, a la pregunta de si en «Senderos de la isla» se
quitaban los senderos cerrados o se marcaba su estado: «B que después se abren
y no lo sabemos. Necesitamos que se verifica y si entera cuando se abren».
Un estado no puede cambiarse solo, sin que una persona lea la fuente; lo que si
puede hacer un robot es darse cuenta y avisar. Como el vigia del SOS y el de
TITSA, no toca la app.

QUE MIRA, cada vez:
  1. Los lugares de index.html con estado («cerrado», «restringido»,
     «solo_reserva» o «abierto»), cada uno con su fuente (https) y su fecha de
     verificacion. Uno sin fuente o sin fecha es una alarma: el estado no se
     puede comprobar.
  2. Las fuentes que son paginas de estado (las de Tenerife ON, la web de
     senderos y equipamientos del Cabildo, y la del camino de Masca): de cada
     una saca su señal y la compara con la de la vuelta anterior.
       · En Tenerife ON, los avisos de incidencia de la ficha («Route
         temporarily closed», «Route with Notice», «Itinerario con tramos
         cerrados»...), cada uno con su texto. Lo demas de la pagina (menus,
         noticias, el pie) no cuenta: cambia a diario y solo daria falsas
         alarmas (por eso el vigia del SOS no mira Tenerife ON).
       · En las demas, las frases que hablan de cerrar, abrir, prohibir,
         restringir, desprendimientos o avisos.
     La prensa, los decretos en PDF y las webs de reservas no se miran asi:
     no dicen cuando se abre algo. Para esos esta el punto 4.
  3. La lista de incidencias de Tenerife ON (/incidencias): los codigos de los
     senderos que salen en ella (PR-TF, GR, PNT, SL-TF). Si sale o se va uno
     que tiene ficha en la app, lo dice: asi se entera tambien de los senderos
     que se cierran y no tenian estado.
  4. La fecha de cada estado: pasados VIEJO_DIAS dias sin comprobarlo (los
     mismos que «Antes de salir», modulos/antes.js, tarda en decirle al
     usuario «Puede haber cambiado: confírmelo antes de ir»), lo pide.
  5. Se revisa a si mismo: vuelve a leer lo que ha guardado y comprueba que
     cuadra con lo que ha visto. Si no cuadra, es una alarma.

COMO AVISA. Siempre escribe su informe (--informe), tambien cuando todo esta
en orden, y su nivel (--nivel): «en-orden», «aviso» o «alarma».
  · alarma: no puede leer index.html o no encuentra los lugares, un estado sin
    fuente o sin fecha, o el vigia no cuadra consigo mismo. Sale con 1: el
    flujo abre una incidencia y se pone en rojo.
  · aviso: una señal que ha cambiado, una pagina que no responde (o que su
    robots.txt no deja leer, o de un sitio que no deja entrar a los robots),
    un sendero de la app que entra o sale de la
    lista de incidencias, o un estado que lleva mas de VIEJO_DIAS dias sin
    comprobar. El flujo abre (o comenta) una incidencia.
  · Nunca se queda callado: cada vuelta guarda su fecha y lo que ha visto en
    tools/datos/vigia-estados.json, aunque no cambie nada mas; si el script se
    cae sin dejar su informe, el flujo lo cuenta como alarma.
  · La primera vez solo apunta las señales: no hay con que compararlas. La
    fecha de los estados y las paginas que no responden si las dice ya.
  · Respeta el robots.txt de cada sitio y su Crawl-delay. Si el robots.txt
    contesta 401 o 403, urllib.robotparser da el sitio entero por prohibido:
    no se lee, y se dice que el sitio no deja entrar a los robots, no que su
    robots.txt lo prohiba. Asi Tenerife ON el 12 de diciembre de 2026: su
    robots.txt contestaba 403 con la pagina de comprobacion de Cloudflare
    («Just a moment...»), y la primera vuelta decia «su robots.txt no deja
    leerla» de sus cinco paginas.

EL FLUJO (.github/workflows/vigia-estados.yml): los lunes; con alarma o aviso
abre una incidencia en GitHub (o comenta la abierta), con alarma se pone en
rojo, y guarda la vuelta en el repo.

Uso:
  python3 tools/vigia_estados.py --informe /tmp/estados.md --nivel /tmp/estados.nivel
  python3 tools/vigia_estados.py --probar          (sus controles, sin red)
"""
import argparse
import datetime as dt
import hashlib
import html as htmlmod
import json
import os
import re
import sys
import tempfile
import time
import urllib.parse
import urllib.request
import urllib.robotparser

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX = os.path.join(RAIZ, 'index.html')
ANTES = os.path.join(RAIZ, 'modulos', 'antes.js')
ESTADO = os.path.join(RAIZ, 'tools', 'datos', 'vigia-estados.json')
UA = 'TenerifeGo/1.0 (+https://tenerifego.app/)'
TOPE = 15_000_000
INCIDENCIAS = 'https://www.tenerifeon.es/incidencias'
ESTADOS = ('cerrado', 'restringido', 'solo_reserva', 'abierto')
# Las paginas de estado: las que dicen hoy si algo esta abierto o cerrado
PAGINAS_DE_ESTADO = ('www.tenerifeon.es', 'tenerifeon.es', 'www.caminobarrancodemasca.com', 'caminobarrancodemasca.com')
SEÑAL_MAX = 60          # frases de una señal (lo demas se corta)
FRASE_MAX = 400         # largo de una frase de la señal
PAUSA_MIN = 2           # segundos entre dos paginas del mismo sitio, si su robots.txt no pide mas
NO_ROBOTS = 'su robots.txt no deja leerla'
NO_ENTRAR = 'el sitio no deja entrar a los robots: hasta su robots.txt contesta 401 o 403'

# Los avisos de incidencia de Tenerife ON, en ingles, castellano y aleman (sus fichas salen en los tres)
RE_AVISO = re.compile(
    r'\b(?:Route|Itinerario|Itinerary|Equipamiento|Facility|Instalaci[oó]n|Route mit|Weg)\s+'
    r'(?:temporarily\s+closed|partially\s+closed|closed|with\s+(?:some\s+sections?\s+closed|notice|restrictions?)|'
    r'cerrad[oa]s?(?:\s+(?:temporalmente|parcialmente))?|con\s+(?:tramos\s+cerrados|aviso|restricciones)|'
    r'vor[uü]bergehend\s+gesperrt|gesperrt)', re.I)
RE_FIN_AVISO = re.compile(r'\b(?:Description|Descripci[oó]n|Beschreibung|Route information|Informaci[oó]n de la ruta)\b')
RE_PALABRAS = re.compile(
    r'(cerrad|cierre|clausur|abiert|reabr|reapert|prohib|restring|restric|suspend|desprend|cortad|aviso|incidenc|'
    r'closed|closure|reopen|prohibit|restrict|rockfall|landslide|notice|incident|warning|gesperrt|sperrung|geschlossen)', re.I)
RE_CODIGO = re.compile(r'\b(PR|SL)[\s-]?TF[\s-]?(\d{1,3})(?:\.(\d{1,2}))?\b|\bGR[\s-]?(131)\b|\bPNT[\s-]?(\d{1,2})\b')


def hoy_utc():
    return dt.datetime.now(dt.timezone.utc)


def viejo_dias(js):
    """VIEJO_DIAS de modulos/antes.js: lo que la app tarda en decir «Puede haber cambiado»."""
    m = re.search(r'\bvar VIEJO_DIAS = (\d+);', js)
    if not m:
        raise ValueError('no encuentro VIEJO_DIAS en modulos/antes.js')
    return int(m.group(1))


def lugares(index):
    """Los lugares con estado: [{id, nombre, estado, verificado, fuente}]. Y los senderos con codigo: {codigo: [id]}."""
    a = index.find('const places = [')
    if a < 0:
        raise ValueError('no encuentro const places = [ en index.html')
    fin = index.find('\n];', a)
    out, codigos = [], {}
    for m in re.finditer(r'\n  \{ id:"([^"]+)"', index[a:fin]):
        ini = a + m.start() + 1
        sig = index.find('\n  { id:"', ini + 5)
        if sig < 0 or sig > fin:
            sig = fin
        b = index[ini:sig]
        i = m.group(1)
        nombre = (re.search(r'\bname:"([^"]*)"', b) or [None, ''])[1]
        cat = (re.search(r'\bcategory:"([^"]*)"', b) or [None, ''])[1]
        e = re.search(r'\bestado:"([^"]*)"', b)
        if e:
            v = re.search(r'\bverificado:"([^"]*)"', b)
            f = re.search(r'\bfuente:"([^"]*)"', b)
            out.append({'id': i, 'nombre': nombre, 'estado': e.group(1), 'verificado': v.group(1) if v else '',
                        'fuente': f.group(1) if f else ''})
        if cat == 'senderismo':
            for c in sorted(set(codigos_de(nombre))):
                codigos.setdefault(c, []).append(i)
    return out, codigos


def codigos_de(t):
    """Los codigos de sendero de un texto, escritos siempre igual: «PR TF 06.2» y «PR-TF 6.2» son «PR-TF 6.2»."""
    out = []
    for m in RE_CODIGO.finditer(t or ''):
        if m.group(1):
            n = str(int(m.group(2))) + ('.' + str(int(m.group(3))) if m.group(3) else '')
            out.append('%s-TF %s' % (m.group(1).upper(), n))
        elif m.group(4):
            out.append('GR-131')
        else:
            out.append('PNT %s' % str(int(m.group(5))).zfill(2))
    return out


def texto_html(b):
    s = b.decode('utf-8', 'replace')
    s = re.sub(r'(?is)<(script|style|noscript|template)\b.*?</\1\s*>', ' ', s)
    s = re.sub(r'(?s)<!--.*?-->', ' ', s)
    s = re.sub(r'(?i)<br\s*/?>|</(p|div|li|h\d|tr|section|article)>', '\n', s)
    s = re.sub(r'(?s)<[^>]+>', ' ', s)
    s = htmlmod.unescape(s)
    s = re.sub(r'[ \t\r\f\v\u00a0]+', ' ', s)
    return re.sub(r'\s*\n\s*', '\n', s).strip()


def limpio(t):
    return re.sub(r'\s+', ' ', t).strip()


def frases(texto):
    """Las frases que hablan de cerrar, abrir, prohibir, desprendimientos o avisos, sin repetir y en orden."""
    out = []
    for f in re.split(r'(?<=[.!?])\s+|\n+', texto):
        f = limpio(f)
        if 8 <= len(f) <= FRASE_MAX and RE_PALABRAS.search(f) and f not in out:
            out.append(f)
    return out[:SEÑAL_MAX]


def avisos_tenerife_on(texto):
    """Los avisos de incidencia de una ficha de Tenerife ON: cada uno, con su texto hasta el siguiente aviso, hasta la
    descripcion o hasta 300 caracteres."""
    t = limpio(texto)
    pos = [m.start() for m in RE_AVISO.finditer(t)]
    out = []
    for k, p in enumerate(pos):
        fin = min([x for x in pos[k + 1:]] + [p + 300])
        d = RE_FIN_AVISO.search(t, p + 1)
        if d and d.start() < fin:
            fin = d.start()
        a = limpio(t[p:fin])
        if a and a not in out:
            out.append(a)
    return out[:SEÑAL_MAX]


def señal(url, b, tipo):
    """(clase, lista): la señal de una pagina de estado."""
    host = urllib.parse.urlsplit(url).hostname or ''
    if 'html' not in (tipo or '') and not b[:300].lstrip().lower().startswith((b'<!doctype html', b'<html')):
        return 'bytes', ['sha256:' + hashlib.sha256(b).hexdigest()]
    texto = texto_html(b)
    if host.endswith('tenerifeon.es'):
        a = avisos_tenerife_on(texto)
        if a:
            return 'avisos', a
        if re.search(r'/routes/|/rutas/|/itinerarios/|/equipamientos/|/facilities/', url):
            return 'avisos', []        # una ficha sin ningun aviso: eso tambien es una señal (abierta)
    return 'frases', frases(texto)


def huella(lista):
    return hashlib.sha256('\n'.join(lista).encode('utf-8')).hexdigest()[:16]


_ROBOTS = {}


def robots(url):
    """(se puede leer, segundos de espera, por que no) segun el robots.txt del sitio. Si no se puede leer el robots.txt
    (sin red, un 404...), se lee. Si contesta 401 o 403, urllib.robotparser pone disallow_all: nada se lee, y el por
    que es NO_ENTRAR (el sitio no deja entrar a los robots), no NO_ROBOTS (su robots.txt lo prohibe)."""
    p = urllib.parse.urlsplit(url)
    if p.netloc not in _ROBOTS:
        rp = urllib.robotparser.RobotFileParser('%s://%s/robots.txt' % (p.scheme, p.netloc))
        try:
            rp.read()
        except Exception:
            rp = None
        _ROBOTS[p.netloc] = rp
    rp = _ROBOTS[p.netloc]
    if rp is None:
        return True, PAUSA_MIN, ''
    if getattr(rp, 'disallow_all', False):
        return False, PAUSA_MIN, NO_ENTRAR
    d = rp.crawl_delay(UA)
    puede = rp.can_fetch(UA, url)
    return puede, max(PAUSA_MIN, int(d) if d else 0), '' if puede else NO_ROBOTS


def bajar(url):
    ultimo = None
    for intento in range(2):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'es,en;q=0.8'})
            with urllib.request.urlopen(req, timeout=60) as r:
                b = r.read(TOPE + 1)
                tipo = r.headers.get('Content-Type', '')
            if len(b) > TOPE:
                raise IOError('mas de %d bytes' % TOPE)
            return b, tipo
        except Exception as e:
            ultimo = e
            time.sleep(5 * (intento + 1))
    raise IOError(str(ultimo)[:200])


def es_pagina_de_estado(url):
    return (urllib.parse.urlsplit(url).hostname or '') in PAGINAS_DE_ESTADO


def vigilar(index, antes_js, guardado, ahora, bajar_fn=bajar, robots_fn=robots, dormir=time.sleep):
    """Devuelve (estado nuevo, hallazgos). hallazgos: dict con las listas que van al informe."""
    H = {'alarmas': [], 'cambios': [], 'fallos': [], 'cerradas_robots': [], 'viejos': [], 'incidencias': [],
         'primera': not any((v or {}).get('huella') for v in (guardado.get('paginas') or {}).values()),
         'miradas': 0, 'lugares': 0}
    try:
        L, codigos = lugares(index)
    except Exception as e:
        H['alarmas'].append('No se pueden leer los lugares de index.html: %s' % e)
        return {'vuelta': ahora, 'paginas': guardado.get('paginas', {}), 'incidencias': guardado.get('incidencias', {})}, H
    H['lugares'] = len(L)
    if not L:
        H['alarmas'].append('index.html no tiene ningún lugar con estado: algo no cuadra (los avisos de la app salen de ahí).')
    try:
        VIEJO = viejo_dias(antes_js)
    except Exception as e:
        H['alarmas'].append(str(e))
        VIEJO = 14
    hoy = dt.date.fromisoformat(ahora[:10])
    por_url = {}
    for p in L:
        if p['estado'] not in ESTADOS:
            H['alarmas'].append('%s: estado «%s», que no es ninguno de los de la app (%s).' % (p['id'], p['estado'], ', '.join(ESTADOS)))
        if not p['fuente'].startswith('https://'):
            H['alarmas'].append('%s: estado «%s» sin fuente https: no se puede comprobar.' % (p['id'], p['estado']))
            continue
        try:
            v = dt.date.fromisoformat(p['verificado'])
        except ValueError:
            H['alarmas'].append('%s: estado «%s» sin fecha de verificación (AAAA-MM-DD).' % (p['id'], p['estado']))
            continue
        dias = (hoy - v).days
        if dias > VIEJO:
            H['viejos'].append((p['id'], p['nombre'], p['estado'], p['verificado'], dias, p['fuente']))
        if es_pagina_de_estado(p['fuente']):
            por_url.setdefault(p['fuente'], []).append(p['id'])
    H['viejo_dias'] = VIEJO
    # 2. las paginas de estado
    antes_p = guardado.get('paginas', {})
    nuevo_p = {}
    ultimo_host = {}
    for url in sorted(por_url):
        ids = por_url[url]
        previo = antes_p.get(url) or {}
        ok, pausa, porque = robots_fn(url)
        if not ok:
            H['cerradas_robots'].append((url, ids, porque or NO_ROBOTS))
            nuevo_p[url] = dict(previo, ids=ids, error=porque or NO_ROBOTS)
            continue
        host = urllib.parse.urlsplit(url).netloc
        if host in ultimo_host:
            dormir(pausa)
        ultimo_host[host] = True
        try:
            b, tipo = bajar_fn(url)
        except Exception as e:
            fallos = int(previo.get('fallos', 0)) + 1
            nuevo_p[url] = dict(previo, ids=ids, fallos=fallos, error=str(e)[:200])
            H['fallos'].append((url, ids, str(e)[:200], fallos))
            continue
        clase, lista = señal(url, b, tipo)
        h = huella(lista)
        reg = {'ids': ids, 'clase': clase, 'huella': h, 'señal': lista, 'fallos': 0,
               'cambiado': previo.get('cambiado') or ahora[:10]}
        if previo.get('huella') and previo['huella'] != h:
            reg['cambiado'] = ahora[:10]
            H['cambios'].append((url, ids, previo.get('señal') or [], lista))
        nuevo_p[url] = reg
        H['miradas'] += 1
    # 3. la lista de incidencias de Tenerife ON: los codigos de sendero que salen en ella
    previo = guardado.get('incidencias') or {}
    inc = dict(previo)
    ok, pausa, porque = robots_fn(INCIDENCIAS)
    if not ok:
        H['cerradas_robots'].append((INCIDENCIAS, [], porque or NO_ROBOTS))
    else:
        if urllib.parse.urlsplit(INCIDENCIAS).netloc in ultimo_host:
            dormir(pausa)
        try:
            b, tipo = bajar_fn(INCIDENCIAS)
            hay = sorted(set(codigos_de(limpio(texto_html(b)))))
            inc = {'codigos': hay, 'fallos': 0, 'cambiado': previo.get('cambiado') or ahora[:10]}
            if previo.get('codigos') is not None and previo['codigos'] != hay:
                inc['cambiado'] = ahora[:10]
                entran = [c for c in hay if c not in previo['codigos']]
                salen = [c for c in previo['codigos'] if c not in hay]
                for c in entran:
                    if c in codigos:
                        H['incidencias'].append(('entra', c, codigos[c]))
                for c in salen:
                    if c in codigos:
                        H['incidencias'].append(('sale', c, codigos[c]))
            H['miradas'] += 1
        except Exception as e:
            fallos = int(previo.get('fallos', 0)) + 1
            inc = dict(previo, fallos=fallos, error=str(e)[:200])
            H['fallos'].append((INCIDENCIAS, [], str(e)[:200], fallos))
    return {'vuelta': ahora, 'paginas': nuevo_p, 'incidencias': inc}, H


def nivel(H):
    if H['alarmas']:
        return 'alarma'
    if H['cambios'] or H['fallos'] or H['cerradas_robots'] or H['viejos'] or H['incidencias']:
        return 'aviso'
    return 'en-orden'


def citar(t):
    """Como en el vigia del SOS: el trozo de la pagina, como codigo (ni @menciones ni #enlaces de GitHub)."""
    t = t.replace('\n', ' ')
    tira = max([len(x) for x in re.findall(r'`+', t)] or [0])
    v = '`' * (tira + 1)
    if t.startswith('`') or t.endswith('`'):
        t = ' ' + t + ' '
    return v + t + v


def informe(H, ahora):
    n = nivel(H)
    l = ['# Estados: revisar los cierres de los lugares (%s)' % n, '',
         'El vigía de los estados (`tools/vigia_estados.py`, %s) mira las fuentes de los lugares con estado de '
         '`index.html` (cerrado, restringido, solo con reserva o abierto con aviso). Un estado no se cambia solo: '
         'hay que leer la fuente y, si ha cambiado, cambiar en la ficha su estado, su fecha (`verificado`) y su aviso en '
         'los once idiomas. Si no cambia nada, se apunta la fecha nueva de `verificado` y se cierra esta incidencia '
         'diciendo por qué.' % ahora[:10], '']
    if H['alarmas']:
        l += ['## Alarma', ''] + ['- ' + a for a in H['alarmas']] + ['']
    if H['cambios']:
        l += ['## Han cambiado', '']
        for url, ids, viejo, nuevo in H['cambios']:
            l.append('- **%s**: %s' % (', '.join(ids), url))
            quita = [x for x in viejo if x not in nuevo]
            pone = [x for x in nuevo if x not in viejo]
            for x in quita[:8]:
                l.append('  - ya no dice: ' + citar(x))
            for x in pone[:8]:
                l.append('  - ahora dice: ' + citar(x))
            if not nuevo:
                l.append('  - ahora no tiene ningún aviso: ¿se ha abierto?')
        l.append('')
    if H['incidencias']:
        l += ['## La lista de incidencias de Tenerife ON', '', 'Senderos de la app que entran o salen de %s:' % INCIDENCIAS, '']
        for que, c, ids in H['incidencias']:
            l.append('- **%s** (%s): %s' % (c, ', '.join(ids), 'aparece en la lista: ¿se ha cerrado o tiene un aviso nuevo?'
                                              if que == 'entra' else 'ya no está en la lista: ¿se ha abierto?'))
        l.append('')
    if H['fallos'] or H['cerradas_robots']:
        l += ['## No se han podido leer', '', 'Míralas a mano: un estado que no se puede comprobar es peor que ninguno.', '']
        for url, ids, e, veces in H['fallos']:
            l.append('- %s%s: %s (%d %s seguida%s)' % (url, ' (%s)' % ', '.join(ids) if ids else '', e, veces,
                                                     'vez' if veces == 1 else 'veces', '' if veces == 1 else 's'))
        for url, ids, porque in H['cerradas_robots']:
            l.append('- %s%s: %s' % (url, ' (%s)' % ', '.join(ids) if ids else '', porque))
        l.append('')
    if H['viejos']:
        l += ['## Sin comprobar desde hace más de %d días' % H.get('viejo_dias', 14), '',
              'Pasado ese plazo, «Antes de salir» le dice a quien lo lee «Puede haber cambiado: confírmelo antes de ir». '
              'Compruébelos con su fuente y ponga la fecha de hoy en `verificado`.', '']
        for i, nom, est, ver, dias, fu in sorted(H['viejos'], key=lambda x: -x[4]):
            l.append('- **%s** (%s), «%s», comprobado el %s (%d días): %s' % (i, nom, est, ver, dias, fu))
        l.append('')
    if n == 'en-orden':
        l += ['Todo en orden: %d lugares con estado, %d páginas leídas y ninguna novedad.%s' % (
            H['lugares'], H['miradas'], ' Primera vuelta: las señales quedan apuntadas para la próxima.' if H['primera'] else ''), '']
    elif H['primera'] and H['miradas']:
        l += ['Primera vuelta que lee las páginas: sus señales quedan apuntadas; los cambios se verán desde la próxima.', '']
    elif H['primera']:
        l += ['Todavía no se ha podido leer ninguna página: no hay señales con que comparar. Los cambios se verán desde la '
              'vuelta siguiente a la primera que las lea.', '']
    return '\n'.join(l)


def leer_estado(ruta):
    try:
        with open(ruta, encoding='utf-8') as f:
            d = json.load(f)
        return d if isinstance(d, dict) else {}
    except Exception:
        return {}


def guardar_estado(ruta, d):
    os.makedirs(os.path.dirname(os.path.abspath(ruta)), exist_ok=True)
    tmp = ruta + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, indent=1, sort_keys=True)
        f.write('\n')
    os.replace(tmp, ruta)


def revisar(ruta, d):
    """Se revisa a si mismo: lo guardado es lo visto."""
    return leer_estado(ruta) == json.loads(json.dumps(d, ensure_ascii=False))


# ── controles, sin red ──────────────────────────────────────────────────────────────────────────────────────────────
def probar():
    fallos = []

    def ok(c, txt):
        print(('  OK  ' if c else '  MAL ') + txt)
        if not c:
            fallos.append(txt)

    antes_js = 'var REVISADO = "x";\n  var VIEJO_DIAS = 14;\n'
    idx = ('const places = [\n'
           '  { id:"sendero-a", category:"senderismo", name:"PR-TF 6.2 · Uno — Dos", lat:1, lng:1,\n'
           '    estado:"cerrado", verificado:"2099-01-01",\n'
           '    fuente:"https://www.tenerifeon.es/en/routes/hiking/a",\n'
           '    desc:{ es:"⚠️ Cerrado." } },\n'
           '  { id:"playa-b", category:"playa", name:"Playa B", lat:1, lng:1,\n'
           '    estado:"cerrado", verificado:"2098-11-01",\n'
           '    fuente:"https://prensa.example/b",\n'
           '    desc:{ es:"⚠️ Cerrada." } },\n'
           '  { id:"sendero-c", category:"senderismo", name:"PR-TF 2 · Taborno — Valleseco", lat:1, lng:1,\n'
           '    desc:{ es:"Sin estado." } },\n'
           '];\n')
    cerrada = (b'<!doctype html><html><body><nav>Incidents</nav><h1>PR TF 06.2</h1><div class="inc">Route temporarily closed - '
               b'Landslides</div><div>Desprendimientos</div><h2>Description</h2><p>It starts in Roque de las Bodegas.</p>'
               b'<script>var visitas=1</script></body></html>')
    aviso = cerrada.replace(b'Route temporarily closed - Landslides', b'Route with Notice - Notice for Hikers').replace(
        b'Desprendimientos', b'ES: Precauci\xc3\xb3n: incidencia por desprendimientos.')
    lista = b'<html><body><ul><li>Sendero PR TF 06.2 Roque - Draguillo</li><li>Sendero GR 131 Anaga - Chasna</li></ul></body></html>'
    paginas = {'https://www.tenerifeon.es/en/routes/hiking/a': cerrada, INCIDENCIAS: lista}

    def red(contenidos, caidas=()):
        def f(url):
            if url in caidas or url not in contenidos:
                raise IOError('HTTP 403')
            return contenidos[url], 'text/html; charset=utf-8'
        return f

    deja = lambda u: (True, 2, '')
    sin_pausa = lambda s: None

    ok(codigos_de('Sendero PR TF 06.2 Roque') == ['PR-TF 6.2'] and codigos_de('GR 131 y PR-TF 10.1') == ['GR-131', 'PR-TF 10.1']
       and set(codigos_de('PNT 7 y SL TF 26')) == {'PNT 07', 'SL-TF 26'},
       'los codigos se escriben siempre igual («PR TF 06.2» es «PR-TF 6.2», «PNT 7» es «PNT 07»)')
    L, cod = lugares(idx)
    ok([p['id'] for p in L] == ['sendero-a', 'playa-b'] and cod.get('PR-TF 2') == ['sendero-c'] and cod.get('PR-TF 6.2') == ['sendero-a'],
       'los lugares con estado salen de index.html, y los senderos con su codigo')
    a0 = avisos_tenerife_on(texto_html(cerrada))
    ok(a0 and a0[0].startswith('Route temporarily closed') and 'Description' not in a0[0] and 'Incidents' not in ' '.join(a0),
       'de una ficha de Tenerife ON solo cuentan sus avisos: %s' % a0)
    e1, h1 = vigilar(idx, antes_js, {}, '2099-01-05T06:31:00Z', red(paginas), deja, sin_pausa)
    ok(h1['primera'] and not h1['cambios'] and not h1['incidencias'], 'la primera vez solo apunta las señales')
    ok([x[0] for x in h1['viejos']] == ['playa-b'], 'pero ya dice el estado sin comprobar desde hace más de 14 días')
    ok(nivel(h1) == 'aviso' and 'playa-b' in informe(h1, '2099-01-05'), 'y eso es un aviso, con su ficha en el informe')
    f1, g1 = vigilar(idx, antes_js, {}, '2099-01-05T06:31:00Z', red({}), deja, sin_pausa)
    f2, g2 = vigilar(idx, antes_js, f1, '2099-01-12T06:31:00Z', red(paginas), deja, sin_pausa)
    ok(g1['primera'] and 'ninguna página' in informe(g1, '2099-01-05') and 'quedan apuntadas' not in informe(g1, '2099-01-05')
       and g2['primera'] and not g2['cambios'] and 'Primera vuelta que lee' in informe(g2, '2099-01-12'),
       'si la primera vuelta no lee nada, lo dice (no que apunta señales); y la primera que lee, solo las apunta')
    otra = dict(paginas, **{'https://www.tenerifeon.es/en/routes/hiking/a': cerrada.replace(b'visitas=1', b'visitas=2').replace(
        b'<nav>Incidents</nav>', b'<nav>Incidents - News: closed roads today</nav>')})
    e2, h2 = vigilar(idx, antes_js, e1, '2099-01-12T06:31:00Z', red(otra), deja, sin_pausa)
    ok(not h2['cambios'], 'lo que no es un aviso de la ficha (un menú, un contador, el pie) no salta')
    nueva = dict(paginas, **{'https://www.tenerifeon.es/en/routes/hiking/a': aviso})
    e3, h3 = vigilar(idx, antes_js, e2, '2099-01-19T06:31:00Z', red(nueva), deja, sin_pausa)
    inf3 = informe(h3, '2099-01-19')
    ok([c[1] for c in h3['cambios']] == [['sendero-a']] and 'Route with Notice' in inf3 and 'ya no dice' in inf3,
       'de «cerrado» a «con aviso», salta, con lo que ya no dice y lo que dice ahora')
    sin = dict(paginas, **{'https://www.tenerifeon.es/en/routes/hiking/a': b'<html><body><h1>PR TF 06.2</h1><h2>Description</h2></body></html>'})
    e4, h4 = vigilar(idx, antes_js, e3, '2099-01-26T06:31:00Z', red(sin), deja, sin_pausa)
    ok(h4['cambios'] and 'se ha abierto' in informe(h4, '2099-01-26'), 'una ficha que se queda sin avisos: «¿se ha abierto?»')
    lista2 = lista.replace(b'</ul>', b'<li>Sendero PR TF 02 Taborno - Valleseco</li></ul>').replace(b'<li>Sendero PR TF 06.2 Roque - Draguillo</li>', b'')
    e5, h5 = vigilar(idx, antes_js, e4, '2099-02-02T06:31:00Z', red(dict(sin, **{INCIDENCIAS: lista2})), deja, sin_pausa)
    ok(('entra', 'PR-TF 2', ['sendero-c']) in h5['incidencias'] and ('sale', 'PR-TF 6.2', ['sendero-a']) in h5['incidencias'],
       'un sendero de la app que entra en la lista de incidencias (sin estado en la app) o sale de ella, salta')
    e6, h6 = vigilar(idx, antes_js, e5, '2099-02-09T06:31:00Z', red(dict(sin, **{INCIDENCIAS: lista2}),
                                                                       caidas=('https://www.tenerifeon.es/en/routes/hiking/a',)), deja, sin_pausa)
    ok(h6['fallos'] and nivel(h6) == 'aviso' and e6['paginas']['https://www.tenerifeon.es/en/routes/hiking/a']['huella'] ==
       e5['paginas']['https://www.tenerifeon.es/en/routes/hiking/a']['huella'],
       'una página que no responde se dice la primera vez (no se queda mudo), y su señal buena se guarda')
    e7, h7 = vigilar(idx, antes_js, e6, '2099-02-16T06:31:00Z', red(dict(sin, **{INCIDENCIAS: lista2})), deja, sin_pausa)
    ok(not h7['cambios'] and e7['paginas']['https://www.tenerifeon.es/en/routes/hiking/a']['fallos'] == 0,
       'cuando vuelve igual, no hay cambio')
    e8, h8 = vigilar(idx, antes_js, e7, '2099-02-23T06:31:00Z', red(dict(sin, **{INCIDENCIAS: lista2})), lambda u: (False, 2, NO_ROBOTS), sin_pausa)
    inf8 = informe(h8, '2099-02-23')
    ok(len(h8['cerradas_robots']) == 2 and nivel(h8) == 'aviso' and inf8.count(': ' + NO_ROBOTS) == 2 and NO_ENTRAR not in inf8,
       'lo que su robots.txt no deja leer no se lee, y se dice: «%s»' % NO_ROBOTS)
    e8b, h8b = vigilar(idx, antes_js, e7, '2099-02-23T06:31:00Z', red(dict(sin, **{INCIDENCIAS: lista2})), lambda u: (False, 2, NO_ENTRAR), sin_pausa)
    inf8b = informe(h8b, '2099-02-23')
    ok(len(h8b['cerradas_robots']) == 2 and nivel(h8b) == 'aviso' and inf8b.count(': ' + NO_ENTRAR) == 2 and NO_ROBOTS not in inf8b
       and e8b['paginas']['https://www.tenerifeon.es/en/routes/hiking/a']['error'] == NO_ENTRAR,
       'un sitio que no deja entrar a los robots no se lee, y se dice así (en el informe y en lo guardado), no que lo prohíba su robots.txt')
    # robots(), sin red: lo que dice urllib.robotparser con un 403, con «Disallow: /» y con Crawl-delay
    import io, urllib.error
    guardados = dict(_ROBOTS)
    abrir = urllib.request.urlopen
    try:
        def con_403(u, *a, **k):
            raise urllib.error.HTTPError(getattr(u, 'full_url', u), 403, 'Forbidden', {}, io.BytesIO(b'Just a moment...'))
        urllib.request.urlopen = con_403
        _ROBOTS.clear()
        r403 = robots('https://bloqueado.example/a')
        def con_404(u, *a, **k):
            raise urllib.error.HTTPError(getattr(u, 'full_url', u), 404, 'Not Found', {}, io.BytesIO(b''))
        urllib.request.urlopen = con_404
        r404 = robots('https://sin-robots.example/a')
        def sin_red(u, *a, **k):
            raise urllib.error.URLError('sin red')
        urllib.request.urlopen = sin_red
        rsin = robots('https://caido.example/a')
        urllib.request.urlopen = abrir
        for host, txt in (('prohibe.example', 'User-agent: *\nDisallow: /\n'), ('espera.example', 'User-agent: *\nCrawl-delay: 10\nDisallow: /privado\n')):
            rp = urllib.robotparser.RobotFileParser('https://%s/robots.txt' % host)
            rp.parse(txt.splitlines())
            _ROBOTS[host] = rp
        rpro, resp, rpriv = robots('https://prohibe.example/a'), robots('https://espera.example/a'), robots('https://espera.example/privado/x')
    finally:
        urllib.request.urlopen = abrir
        _ROBOTS.clear()
        _ROBOTS.update(guardados)
    ok(r403 == (False, PAUSA_MIN, NO_ENTRAR), 'un robots.txt que contesta 403: nada se lee, «%s» %s' % (NO_ENTRAR, r403))
    ok(r404 == (True, PAUSA_MIN, '') and rsin == (True, PAUSA_MIN, ''), 'sin robots.txt (404) o sin red, se lee: %s %s' % (r404, rsin))
    ok(rpro == (False, PAUSA_MIN, NO_ROBOTS) and resp == (True, 10, '') and rpriv == (False, 10, NO_ROBOTS),
       '«Disallow: /» no deja leer («%s»), y se espera su Crawl-delay: %s %s %s' % (NO_ROBOTS, rpro, resp, rpriv))
    mal = idx.replace('fuente:"https://prensa.example/b"', 'fuente:""')
    e9, h9 = vigilar(mal, antes_js, e7, '2099-03-02T06:31:00Z', red(dict(sin, **{INCIDENCIAS: lista2})), deja, sin_pausa)
    ok(nivel(h9) == 'alarma' and 'sin fuente' in informe(h9, '2099-03-02'), 'un estado sin fuente es una alarma')
    e10, h10 = vigilar('nada', antes_js, e7, '2099-03-02T06:31:00Z', red({}), deja, sin_pausa)
    ok(nivel(h10) == 'alarma', 'sin los lugares de index.html, alarma')
    e11, h11 = vigilar(idx, 'sin la constante', e7, '2099-03-02T06:31:00Z', red(dict(sin, **{INCIDENCIAS: lista2})), deja, sin_pausa)
    ok(nivel(h11) == 'alarma', 'sin VIEJO_DIAS de modulos/antes.js, alarma (no se inventa el plazo)')
    pausas = []
    idx2 = idx.replace('fuente:"https://prensa.example/b"', 'fuente:"https://www.tenerifeon.es/en/routes/hiking/b"')
    vigilar(idx2, antes_js, e7, '2099-03-09T06:31:00Z', red(dict(sin, **{INCIDENCIAS: lista2, 'https://www.tenerifeon.es/en/routes/hiking/b': aviso})),
            lambda u: (True, 10, ''), pausas.append)
    ok(pausas == [10, 10], 'entre dos páginas del mismo sitio espera lo que pide su robots.txt (Crawl-delay): %s' % pausas)
    e12, h12 = vigilar(idx, antes_js, e7, '2099-01-10T06:31:00Z', red(dict(sin, **{INCIDENCIAS: lista2})), deja, sin_pausa)
    inf12 = informe(dict(h12, viejos=[]), '2099-01-10')
    ok('Todo en orden' in inf12 and nivel(dict(h12, viejos=[])) == 'en-orden', 'sin nada que decir: «en-orden», y el informe lo dice')
    inf = informe(dict(h3, cambios=[('u', ['x'], [], ['Siga a @alguien y la nota #12'])]), '2099-01-19')
    ok('`Siga a @alguien y la nota #12`' in inf, 'el texto de la página va como código: ni @menciones ni #enlaces')
    with tempfile.TemporaryDirectory() as tmp:
        ruta = os.path.join(tmp, 'v.json')
        guardar_estado(ruta, e7)
        ok(revisar(ruta, e7), 'lo guardado es lo visto (se revisa a sí mismo)')
        with open(ruta, 'a', encoding='utf-8') as f:
            f.write(' ')
        ok(revisar(ruta, e7), 'un espacio de más no cambia lo guardado')
        open(ruta, 'w', encoding='utf-8').write('{"vuelta": "otra"}')
        ok(not revisar(ruta, e7), 'y si lo guardado no es lo visto, lo nota')
    # Con el index.html de verdad: los lugares con estado, sus fuentes y las paginas que se miraran
    if os.path.exists(INDEX) and os.path.exists(ANTES):
        idx_real = open(INDEX, encoding='utf-8').read()
        Lr, codr = lugares(idx_real)
        sin_f = [p['id'] for p in Lr if not p['fuente'].startswith('https://') or not re.match(r'\d{4}-\d{2}-\d{2}$', p['verificado'])]
        pags = sorted({p['fuente'] for p in Lr if es_pagina_de_estado(p['fuente'])})
        ok(Lr and not sin_f, '%d lugares con estado en index.html, todos con su fuente https y su fecha%s' % (
            len(Lr), (': faltan en ' + ', '.join(sin_f)) if sin_f else ''))
        ok(pags, '%d páginas de estado que mirar (Tenerife ON y el camino de Masca)' % len(pags))
        ok('PR-TF 6.2' in codr and 'GR-131' in codr, '%d códigos de sendero de la app (el PR-TF 6.2, el GR-131...)' % len(codr))
        ok(viejo_dias(open(ANTES, encoding='utf-8').read()) > 0, 'el plazo, el de «Antes de salir»: %d días' % viejo_dias(open(ANTES, encoding='utf-8').read()))
    print('RESULTADO: ' + ('EN VERDE' if not fallos else '%d fallo(s)' % len(fallos)))
    return 1 if fallos else 0


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument('--informe', help='donde escribir el informe en Markdown (siempre se escribe)')
    ap.add_argument('--nivel', help='donde escribir el nivel: en-orden, aviso o alarma')
    ap.add_argument('--estado', default=ESTADO)
    ap.add_argument('--probar', action='store_true')
    a = ap.parse_args(argv)
    if a.probar:
        return probar()
    ahora = hoy_utc().strftime('%Y-%m-%dT%H:%M:%SZ')
    guardado = leer_estado(a.estado)
    try:
        index = open(INDEX, encoding='utf-8').read()
    except Exception as e:
        index = ''
        print('no se puede leer index.html: %s' % e)
    try:
        antes_js = open(ANTES, encoding='utf-8').read()
    except Exception:
        antes_js = ''
    nuevo, H = vigilar(index, antes_js, guardado, ahora)
    guardar_estado(a.estado, nuevo)
    if not revisar(a.estado, nuevo):
        H['alarmas'].append('El vigía no cuadra consigo mismo: lo que ha guardado en %s no es lo que ha visto.' % os.path.relpath(a.estado, RAIZ))
    n = nivel(H)
    txt = informe(H, ahora)
    if a.informe:
        with open(a.informe, 'w', encoding='utf-8') as f:
            f.write(txt)
    if a.nivel:
        with open(a.nivel, 'w', encoding='utf-8') as f:
            f.write(n)
    print('%s: %d lugares con estado, %d páginas leídas, %d cambios, %d sin leer, %d en la lista de incidencias, %d sin comprobar'
          % (n, H['lugares'], H['miradas'], len(H['cambios']), len(H['fallos']) + len(H['cerradas_robots']),
             len(H['incidencias']), len(H['viejos'])))
    return 1 if n == 'alarma' else 0


if __name__ == '__main__':
    sys.exit(main())
