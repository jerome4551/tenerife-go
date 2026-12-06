#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Los robots de .github/workflows/: que un secreto no coincida nunca con una instalacion.
    python3 tools/auditar_flujos.py

6 de diciembre de 2026 (auditoria del 4-12, B1). En semaforo-involcan.yml, «npm install
web-push@3.6.7» iba dentro del paso que lleva la service_role de Supabase y la VAPID privada: lo que
un paquete ejecutara al instalarse las tenia a mano. Y solo web-push iba fijo; sus dependencias, no.
Ningun control leia los flujos. Este los lee todos, sin red y sin nada instalado, y mira:

  1. cada flujo dice sus permisos y solo se lanza por horario o a mano;
  2. los secretos solo se nombran dentro de un paso, nunca en el «env» de un job o del flujo
     (ahi los verian todos los pasos, tambien los que instalan);
  3. un paso que lleva secretos no instala ni baja nada para ejecutarlo, y no es una accion
     de fuera («uses:»);
  4. los flujos que envian avisos (node enviar-notificacion.js) instalan antes, en un paso sin
     secretos, con «npm ci --ignore-scripts», y nadie hace ya «npm install web-push»;
  5. package.json fija web-push en una version exacta y package-lock.json fija todo lo demas:
     cada paquete con su huella sha512, bajado del registro de npm y sin guion de instalacion.

Lee el YAML a mano (no hay PyYAML en tools/requisitos.txt): le basta con saber donde empieza y
donde acaba cada paso, y para si un flujo no tiene la forma que espera.
"""
import io, json, os, re, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FLUJOS = os.path.join(RAIZ, '.github', 'workflows')

hechos = fallos = 0
def ok(cond, txt, detalle=''):
    global hechos, fallos
    hechos += 1
    if cond:
        print('  OK  ' + txt)
    else:
        fallos += 1
        print('  MAL ' + txt + ('   -> ' + str(detalle) if detalle != '' else ''))

SECRETO = re.compile(r'\bsecrets\s*\.\s*[A-Za-z_]|\bsecrets\s*\[|\bsecrets\s*:\s*inherit')
# Lo que instala, o baja algo y lo ejecuta. «bundle exec» y «node fichero.js» no estan: ejecutan lo
# que ya hay. «npx» si: baja el paquete si no esta.
INSTALA = re.compile(r'''
    \bnpm\s+(?:install|i|ci|add|update|exec|x)\b | \bnpx\b | \byarn\b | \bpnpm\b
  | \bpip3?\s+install\b | -m\s+pip\s+install\b
  | \bbundle\s+(?:install|update|add)\b | \bgem\s+install\b
  | \bapt(?:-get)?\s+(?:-\S+\s+)*install\b | \bbrew\s+install\b
  | \b(?:curl|wget)\b[^\n|]*\|\s*(?:sudo\s+)?(?:ba|z)?sh\b
''', re.X)
NPM_CI = re.compile(r'^\s*(?:run:\s*)?npm\s+ci\b(?=[^\n]*\s--ignore-scripts\b)[^\n]*$', re.M)
ENVIA = re.compile(r'\bnode\s+enviar-notificacion\.js\b(?![^\n]*--semaforo-decidir)')
SOLO_ASI = {'schedule', 'workflow_dispatch'}


def sangria(linea):
    return len(linea) - len(linea.lstrip(' '))


def leer(nombre):
    """El flujo sin comentarios: {'on': claves, 'permisos': bool, 'fuera': texto que no es de ningun
    paso, 'pasos': [(job, nombre, texto)]}. Un comentario es una linea que empieza por # (tambien
    dentro de un «run: |», donde es un comentario del shell)."""
    crudo = io.open(os.path.join(FLUJOS, nombre), encoding='utf8').read()
    if '\t' in crudo:
        raise ValueError('lleva tabuladores')
    lineas = [l.rstrip() for l in crudo.split('\n') if not l.lstrip().startswith('#')]
    lineas = [l for l in lineas if l.strip()]
    # las claves de arriba del todo
    arriba = {}
    clave = None
    for l in lineas:
        if sangria(l) == 0:
            m = re.match(r"^['\"]?([A-Za-z_-]+)['\"]?\s*:(.*)$", l)
            if not m:
                raise ValueError('linea de arriba que no es una clave: ' + l[:60])
            clave = m.group(1)
            arriba[clave] = [m.group(2).strip()]
        elif clave is not None:
            arriba[clave].append(l)
        else:
            raise ValueError('empieza con una linea sangrada')
    if 'on' not in arriba or 'jobs' not in arriba:
        raise ValueError('sin «on:» o sin «jobs:»')
    # como se lanza: las claves de «on:», o lo que diga en su misma linea
    on = arriba['on']
    if on[0]:
        lanza = set(re.findall(r'[A-Za-z_]+', on[0]))
    else:
        dentro = [l for l in on[1:]]
        s0 = min(sangria(l) for l in dentro)
        lanza = set()
        for l in dentro:
            if sangria(l) == s0:
                m = re.match(r"^\s*-?\s*['\"]?([A-Za-z_]+)['\"]?\s*:?", l)
                lanza.add(m.group(1) if m else l.strip())
    # los jobs y sus pasos
    cuerpo = arriba['jobs'][1:]
    sj = min(sangria(l) for l in cuerpo)
    pasos, fuera, job = [], [], None
    i = 0
    while i < len(cuerpo):
        l = cuerpo[i]
        if sangria(l) == sj:
            m = re.match(r'^\s*([A-Za-z0-9_-]+)\s*:\s*$', l)
            if not m:
                raise ValueError('job que no se entiende: ' + l[:60])
            job = m.group(1)
            fuera.append(l)
            i += 1
            continue
        if re.match(r'^\s*steps\s*:\s*$', l):
            ss = sangria(l)
            i += 1
            if i >= len(cuerpo) or not cuerpo[i].lstrip().startswith('- '):
                raise ValueError('«steps:» sin pasos en ' + str(job))
            sp = sangria(cuerpo[i])
            if sp < ss:
                raise ValueError('pasos con menos sangria que «steps:» en ' + str(job))
            while i < len(cuerpo) and (sangria(cuerpo[i]) > sp or (sangria(cuerpo[i]) == sp and cuerpo[i].lstrip().startswith('- '))):
                if sangria(cuerpo[i]) == sp:
                    pasos.append([job, '', []])
                pasos[-1][2].append(cuerpo[i])
                i += 1
            continue
        fuera.append(l)
        i += 1
    listos = []
    for job, _n, ls in pasos:
        texto = '\n'.join(ls)
        m = re.search(r'^\s*(?:-\s+)?name:\s*(.+)$', texto, re.M) or re.search(r'^\s*(?:-\s+)?uses:\s*(.+)$', texto, re.M)
        listos.append((job, m.group(1).strip() if m else '(sin nombre)', texto))
    if not listos:
        raise ValueError('sin ningun paso')
    fuera_txt = '\n'.join(fuera + [l for k, v in arriba.items() if k != 'jobs' for l in v])
    return {'on': lanza, 'permisos': 'permissions' in arriba, 'fuera': fuera_txt, 'pasos': listos}


nombres = sorted(f for f in os.listdir(FLUJOS) if f.endswith(('.yml', '.yaml')))
ok(len(nombres) > 0, 'hay flujos en .github/workflows/ (%d)' % len(nombres))
flujos = {}
for n in nombres:
    try:
        flujos[n] = leer(n)
    except Exception as e:      # un flujo que no se puede leer no se ha mirado: en rojo
        ok(False, n + ': se puede leer paso a paso', e)

print('=== cada flujo: permisos, como se lanza y donde nombra los secretos ===')
for n, f in flujos.items():
    ok(f['permisos'], n + ': dice sus permisos arriba del todo (permissions:)')
    ok(f['on'] and f['on'] <= SOLO_ASI, n + ': solo se lanza por horario o a mano', ', '.join(sorted(f['on'])))
    ok(not SECRETO.search(f['fuera']), n + ': ningun secreto fuera de un paso (el «env» de un job lo verian todos sus pasos)')

print('=== los pasos que llevan secretos ===')
con = [(n, job, nombre, texto) for n, f in flujos.items() for job, nombre, texto in f['pasos'] if SECRETO.search(texto)]
ok(len(con) > 0, 'hay pasos con secretos que mirar (%d)' % len(con))
for n, job, nombre, texto in con:
    m = INSTALA.search(texto)
    ok(not m, '%s · %s: lleva secretos y no instala ni baja nada para ejecutarlo' % (n, nombre), m and m.group(0).strip())
    ok(not re.search(r'^\s*(?:-\s+)?uses\s*:', texto, re.M), '%s · %s: lleva secretos y es un guion del repositorio, no una accion de fuera' % (n, nombre))

print('=== los flujos que envian avisos: web-push, de package-lock.json y sin secretos al instalarlo ===')
todo = '\n'.join(texto for f in flujos.values() for _j, _n, texto in f['pasos'])
ok(not re.search(r'\bnpm\s+(?:install|i|add)\b[^\n]*\bweb-push\b', todo), 'ningun flujo hace ya «npm install web-push»')
envian = 0
for n, f in flujos.items():
    for job in sorted(set(j for j, _n, _t in f['pasos'])):
        pasos = [(nombre, texto) for j, nombre, texto in f['pasos'] if j == job]
        idx = [k for k, (_n, t) in enumerate(pasos) if ENVIA.search(t)]
        if not idx:
            continue
        envian += 1
        antes = pasos[:idx[0]]
        instala = [(nombre, t) for nombre, t in antes if re.search(r'\bnpm\b', t)]
        ok(len(instala) == 1 and bool(NPM_CI.search(instala[0][1])) and not re.search(r'\bnpm\s+(?!ci\b)', instala[0][1]),
           '%s · %s: antes de enviar, un solo paso de npm, y es «npm ci --ignore-scripts»' % (n, job),
           ' / '.join(nombre for nombre, _t in instala) or 'ninguno')
        ok(all(not SECRETO.search(t) for _n, t in instala), '%s · %s: el paso que instala no lleva ningun secreto' % (n, job))
        ok(all(SECRETO.search(pasos[k][1]) for k in idx), '%s · %s: el paso que envia es el que lleva las claves' % (n, job))
        # si uno se salta, se saltan los dos: un «if» en el de enviar que no este en el de instalar deja
        # el envio sin web-push (rojo), y al reves solo instala de mas
        cond = lambda t: (re.search(r'^\s*(?:-\s+)?if:\s*(.+)$', t, re.M) or [None, ''])[1].strip()
        ok(all(cond(pasos[k][1]) == cond(instala[0][1]) for k in idx) if instala else False,
           '%s · %s: instalar y enviar llevan la misma condicion' % (n, job),
           (cond(instala[0][1]) if instala else '') + ' / ' + ' / '.join(cond(pasos[k][1]) for k in idx))
ok(envian == 2, 'envian avisos dos flujos: la notificacion diaria y el semaforo', envian)

print('=== package.json y package-lock.json ===')
try:
    pj = json.load(io.open(os.path.join(RAIZ, 'package.json'), encoding='utf8'))
    pl = json.load(io.open(os.path.join(RAIZ, 'package-lock.json'), encoding='utf8'))
except Exception as e:
    pj = pl = None
    ok(False, 'package.json y package-lock.json estan y son JSON', e)
if pj is not None:
    dep = pj.get('dependencies') or {}
    ok(list(dep) == ['web-push'] and re.match(r'^\d+\.\d+\.\d+$', dep.get('web-push', '')) is not None,
       'package.json: solo web-push, en una version exacta (sin ^ ni ~)', json.dumps(dep))
    ok(not pj.get('devDependencies') and not pj.get('optionalDependencies') and not pj.get('scripts'),
       'package.json: sin dependencias de desarrollo ni guiones')
    ok(pj.get('private') is True, 'package.json: «private», no se publica en npm por error')
    paq = pl.get('packages') or {}
    ok(pl.get('lockfileVersion', 0) >= 2 and '' in paq, 'package-lock.json: del formato que lee «npm ci» (lockfileVersion %s)' % pl.get('lockfileVersion'))
    ok((paq.get('', {}).get('dependencies') or {}) == dep, 'package-lock.json: pide lo mismo que package.json', json.dumps(paq.get('', {}).get('dependencies')))
    ok(paq.get('node_modules/web-push', {}).get('version') == dep.get('web-push'), 'package-lock.json: web-push, en la version de package.json', paq.get('node_modules/web-push', {}).get('version'))
    otros = {k: v for k, v in paq.items() if k}
    sin_huella = sorted(k for k, v in otros.items() if not str(v.get('integrity', '')).startswith('sha512-'))
    ok(len(otros) > 1 and not sin_huella, 'package-lock.json: los %d paquetes, cada uno con su huella sha512' % len(otros), ', '.join(sin_huella))
    de_fuera = sorted(k for k, v in otros.items() if not str(v.get('resolved', '')).startswith('https://registry.npmjs.org/'))
    ok(not de_fuera, 'package-lock.json: todos, del registro de npm', ', '.join(de_fuera))
    con_guion = sorted(k for k, v in otros.items() if v.get('hasInstallScript'))
    ok(not con_guion, 'package-lock.json: ninguno trae guion de instalacion (con --ignore-scripts no correria, y le haria falta)', ', '.join(con_guion))
    # lo que cada paquete pide esta en el fichero, en una version que le vale: «npm ci» lo exige, y asi
    # se ve aqui, sin red, si alguien toco el fichero a mano
    def vale(pide, hay):
        """Si la version `hay` (a.b.c) cumple lo que se `pide`: exacta, parcial (4, 4.3, 4.x), ^, ~ o >=.
        Lo que no entiende no vale: sale en rojo y se mira."""
        h = re.match(r'^(\d+)\.(\d+)\.(\d+)$', hay or '')
        m = re.match(r'^(\^|~|>=|=)?\s*v?(\d+|[xX*])(?:\.(\d+|[xX*]))?(?:\.(\d+|[xX*]))?$', pide.strip())
        if not h or not m:
            return False
        q = tuple(int(x) for x in h.groups())
        partes = [None if (g is None or g in 'xX*') else int(g) for g in m.groups()[1:]]
        if partes[0] is None:
            return True
        n = 3 if None not in partes else partes.index(None)        # cuantas partes dice
        p = tuple(0 if x is None else x for x in partes)
        op = m.group(1) or '='
        if op == '=':
            return q[:n] == p[:n]
        if op == '>=':
            return q >= p
        if op == '~':
            return q >= p and (q[:2] == p[:2] if n >= 2 else q[0] == p[0])
        if p[0] > 0 or n == 1:                                      # ^
            return q >= p and q[0] == p[0]
        if p[1] > 0 or n == 2:
            return q >= p and q[:2] == p[:2]
        return q == p
    cojos = []
    for k, v in otros.items():
        for d, pide in (v.get('dependencies') or {}).items():
            hay = (paq.get(k + '/node_modules/' + d) or paq.get('node_modules/' + d) or {}).get('version')
            if not vale(pide, hay):
                cojos.append('%s pide %s %s y hay %s' % (k.split('node_modules/')[-1], d, pide, hay))
    ok(not cojos, 'package-lock.json: lo que pide cada paquete esta, en una version que le vale', ' · '.join(cojos))
    gi = io.open(os.path.join(RAIZ, '.gitignore'), encoding='utf8').read()
    ok(re.search(r'^/?node_modules/?$', gi, re.M) is not None, '.gitignore: node_modules/ de la raiz no entra en git')

print()
print('%d comprobaciones, %d mal' % (hechos, fallos))
sys.exit(1 if fallos else 0)
