#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""auditar_fuente_ro.py — el rumano, contra su fuente (idiomas/ro-fuente/).

Cada texto rumano de la app tiene su fuente en idiomas/ro-fuente/, al lado del
castellano que traduce. Cada clase de fuente tiene ya su herramienta, que sabe
decir si la fuente y la app siguen diciendo lo mismo; pero se pasaban a mano,
nota a nota y solo sobre el fichero que tocaba cada una, y no estaban en la
auditoria. Asi estuvo en rojo, de nota en nota, desde que se encendio el
rumano, la palabra de la bienvenida («1 problema, el de siempre»), y asi se
quedaron cinco errores del revisor en las fichas: se anotaban como «de la
herramienta» y se dejaban (notas 92 y 95). La nota 104 (4-12-2026) lo dejo
todo en cero.

Aqui se pasan todas, sobre todos los ficheros, y se dice en una linea por
fichero:

  · filas de index.html o de un modulo (interfaz*.json, cielo.json, perfil.json…)
        node tools/poner_traduccion.js F --probar --estricto
        python3 tools/revisar_rumano.py F
  · fichas de los lugares (lugares-*.json)
        python3 tools/revisar_rumano.py F
        node tools/lugares_traduccion.js ro --probar          (una vez)
        y que idiomas/ro.json dice lo que dicen sus fuentes, texto a texto
        (lugares_traduccion.js no tiene «--comprobar»: se mira aqui)
  · el asistente de «Su cuerpo» (asistente-*.json)
        node tools/asistente_traduccion.js ro --comprobar     (una vez)
  · los ejercicios (ejercicios-*.json)
        node tools/ejercicios_traduccion.js ro --comprobar    (una vez)

Tres ficheros no tienen control permanente: los metio el script de su entrega
(SIN_CONTROL, cada uno con su motivo). Se dicen en la salida, para que no
parezca que se han mirado. Y un fichero de una clase que este control no
conoce es un fallo: una fuente nueva tiene que entrar aqui con su control.

    python3 tools/auditar_fuente_ro.py            todo
    python3 tools/auditar_fuente_ro.py --detalle  y la salida entera de cada herramienta

Sale con 1 si algo no casa o si el revisor encuentra un error. Los avisos del
revisor no ponen nada en rojo (se leen al entregar cada bloque): se cuentan.
"""
import glob
import json
import os
import re
import subprocess
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FUENTE = os.path.join(RAIZ, 'idiomas', 'ro-fuente')
DETALLE = '--detalle' in sys.argv[1:]

# Lo que no tiene control permanente, con su motivo. Si un dia lo tiene, sale de aqui.
SIN_CONTROL = {
    'cuerpo-datos.json': 'las guias de los deportes, las rutinas y los estiramientos: lo metio poner_r13_ro.py (zip del bloque 13 del rumano)',
    'frases.json': 'la frase de cada mañana: lo metio poner_r12_ro.py (zip del bloque 12 del rumano)',
    'paginas.json': 'las paginas fijas y la politica: lo metio poner_r12_ro.py (zip del bloque 12 del rumano)',
}

fallos = []


def pasar(orden):
    """Lanza una herramienta del repositorio y devuelve (estado, salida)."""
    try:
        p = subprocess.run(orden, cwd=RAIZ, capture_output=True, text=True, encoding='utf-8', errors='replace', timeout=600)
    except (OSError, subprocess.TimeoutExpired) as e:
        return 1, '%s: %s' % (type(e).__name__, e)
    return p.returncode, (p.stdout + p.stderr).strip()


def ultima(salida):
    lineas = [l.strip() for l in salida.splitlines() if l.strip()]
    return lineas[-1] if lineas else ''


def falla(que, salida):
    fallos.append(que)
    print('  *** %s ***' % que)
    for l in salida.splitlines()[-25:]:
        print('      ' + l)


def clase(d):
    filas = d.get('filas')
    if isinstance(filas, list) and filas and isinstance(filas[0], dict) and 'tabla' in filas[0]:
        return 'lugares' if d.get('fichero') == 'idiomas/ro.json' else 'filas'
    if 'respuestas' in d:
        return 'asistente'
    if 'fichas' in d:
        return 'ejercicios'
    return None


def revisor(nombre):
    """revisar_rumano.py sobre un fichero: (bien, 'N filas · 0 errores · M avisos')."""
    rc, out = pasar([sys.executable, os.path.join('tools', 'revisar_rumano.py'), os.path.join('idiomas', 'ro-fuente', nombre)])
    m = re.search(r'(\d+) filas · (\d+) errores · (\d+) avisos', out)
    if rc != 0 or not m or m.group(2) != '0':
        falla('revisar_rumano.py %s' % nombre, out)
        return False, (m.group(0) if m else 'no ha dicho sus cifras')
    if DETALLE:
        print('\n'.join('      ' + l for l in out.splitlines()))
    return True, m.group(0)


def main():
    ficheros = sorted(glob.glob(os.path.join(FUENTE, '*.json')))
    if not ficheros:
        print('no hay nada en idiomas/ro-fuente/')
        return 1
    print('=== el rumano, contra su fuente: %d ficheros de idiomas/ro-fuente/ ===' % len(ficheros))
    por = {'filas': [], 'lugares': [], 'asistente': [], 'ejercicios': [], 'sin': []}
    for f in ficheros:
        nombre = os.path.basename(f)
        try:
            with open(f, encoding='utf-8') as h:
                d = json.load(h)
        except (OSError, ValueError) as e:
            falla('%s no se puede leer' % nombre, str(e))
            continue
        if d.get('idioma') != 'ro':
            falla('%s no dice que es rumano («idioma»: %r)' % (nombre, d.get('idioma')), '')
            continue
        c = clase(d)
        if c is None:
            if nombre in SIN_CONTROL:
                por['sin'].append(nombre)
            else:
                falla('%s es de una clase que este control no conoce' % nombre,
                      'Una fuente nueva tiene que entrar en tools/auditar_fuente_ro.py con su control (o en SIN_CONTROL, con su motivo).')
            continue
        por[c].append((nombre, d))

    # ── las filas de index.html y de los modulos ──
    filas_r = avisos = 0
    for nombre, d in por['filas']:
        rc, out = pasar(['node', os.path.join('tools', 'poner_traduccion.js'), os.path.join('idiomas', 'ro-fuente', nombre), '--probar', '--estricto'])
        casa = rc == 0 and 'todo casa' in out
        if not casa:
            falla('poner_traduccion.js %s --probar --estricto' % nombre, out)
        elif DETALLE:
            print('\n'.join('      ' + l for l in out.splitlines()))
        m = re.search(r'textos a meter: (\d+) .*ya estaban: (\d+)', out)
        bien, cifras = revisor(nombre)
        mm = re.search(r'(\d+) filas · \d+ errores · (\d+) avisos', cifras)
        if mm:
            filas_r += int(mm.group(1)); avisos += int(mm.group(2))
        print('  %-3s %-22s %-40s %s · revisor: %s' % ('OK' if casa and bien else 'MAL', nombre, d.get('fichero') or 'index.html',
              ('casa (%s textos)' % m.group(2)) if casa and m else ('casa' if casa else 'NO CASA'), cifras))

    # ── las fichas de los lugares ──
    en_fuente = {}
    lug_r = lug_av = 0
    lug_bien = True
    for nombre, d in por['lugares']:
        bien, cifras = revisor(nombre)
        lug_bien = lug_bien and bien
        mm = re.search(r'(\d+) filas · \d+ errores · (\d+) avisos', cifras)
        if mm:
            lug_r += int(mm.group(1)); lug_av += int(mm.group(2))
        for r in d['filas']:
            if r.get('clave') in en_fuente:
                falla('la ficha %s esta en dos fuentes' % r.get('clave'), '%s y %s' % (en_fuente[r['clave']][0], nombre))
                lug_bien = False
            en_fuente[r.get('clave')] = (nombre, r.get('ro'))
    if por['lugares']:
        rc, out = pasar(['node', os.path.join('tools', 'lugares_traduccion.js'), 'ro', '--probar'])
        casan = rc == 0 and 'todo lo que hay casa' in out
        if not casan:
            falla('lugares_traduccion.js ro --probar', out)
        elif DETALLE:
            print('\n'.join('      ' + l for l in out.splitlines()))
        # idiomas/ro.json, texto a texto contra sus fuentes
        distintos = []
        try:
            with open(os.path.join(RAIZ, 'idiomas', 'ro.json'), encoding='utf-8') as h:
                ro = json.load(h)
            montado = set()
            for i, campos in ro.items():
                for campo, texto in campos.items():
                    k = '%s.%s' % (i, campo)
                    montado.add(k)
                    if k not in en_fuente:
                        distintos.append('%s: esta en idiomas/ro.json y en ninguna fuente' % k)
                    elif en_fuente[k][1] != texto:
                        distintos.append('%s: idiomas/ro.json no dice lo que dice %s' % (k, en_fuente[k][0]))
            for k in en_fuente:
                if k not in montado:
                    distintos.append('%s: esta en %s y no en idiomas/ro.json' % (k, en_fuente[k][0]))
        except (OSError, ValueError) as e:
            distintos.append('idiomas/ro.json no se puede leer: %s' % e)
        if distintos:
            falla('idiomas/ro.json no es lo que montan sus fuentes (%d textos): falta pasar «node tools/lugares_traduccion.js ro»' % len(distintos),
                  '\n'.join(distintos[:20]))
        m = re.search(r'casan (\d+) de (\d+) textos', out)
        print('  %-3s %-22s %-40s %s · idiomas/ro.json %s · revisor: %d filas · %s · %d avisos'
              % ('OK' if casan and lug_bien and not distintos else 'MAL', 'lugares-*.json (%d)' % len(por['lugares']), 'idiomas/ro.json',
                 ('casan %s de %s con index.html' % (m.group(1), m.group(2))) if m else 'NO CASAN',
                 'al dia' if not distintos else 'NO ESTA AL DIA', lug_r, '0 errores' if lug_bien else 'CON ERRORES', lug_av))

    # ── el asistente y los ejercicios de «Su cuerpo» ──
    for cual, herramienta, destino in (('asistente', 'asistente_traduccion.js', 'datos/cuerpo/asistente-ro.json'),
                                       ('ejercicios', 'ejercicios_traduccion.js', 'datos/cuerpo/ejercicios-ro.json')):
        if not por[cual]:
            continue
        rc, out = pasar(['node', os.path.join('tools', herramienta), 'ro', '--comprobar'])
        bien = rc == 0 and 'al dia' in out
        if not bien:
            falla('%s ro --comprobar' % herramienta, out)
        elif DETALLE:
            print('\n'.join('      ' + l for l in out.splitlines()))
        print('  %-3s %-22s %-40s %s' % ('OK' if bien else 'MAL', '%s-*.json (%d)' % (cual, len(por[cual])), destino,
              ultima(out)[:90] if bien else 'NO ESTA AL DIA'))

    for nombre in por['sin']:
        print('  --  %-22s sin control permanente: %s' % (nombre, SIN_CONTROL[nombre]))

    print()
    print('  ficheros....................................... %d' % len(ficheros))
    print('  con control.................................... %d' % (len(ficheros) - len(por['sin'])))
    print('  sin control permanente (dichos arriba)......... %d' % len(por['sin']))
    print('  filas que lee el revisor....................... %d (avisos: %d)' % (filas_r + lug_r, avisos + lug_av))
    print('  controles en rojo.............................. %d' % len(fallos))
    if fallos:
        print('\n*** EL RUMANO NO CASA CON SU FUENTE: %s ***' % ' · '.join(fallos))
        return 1
    print('\n  el rumano casa con su fuente')
    return 0


if __name__ == '__main__':
    sys.exit(main())
