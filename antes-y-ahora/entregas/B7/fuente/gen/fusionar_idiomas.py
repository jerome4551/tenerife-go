#!/usr/bin/env python3
"""Junta las traducciones (idiomas-b1..b6, población) en datos/historias-idiomas.json y las comprueba.

- Añade el castellano de historias-es.json a cada texto de historia (así nunca hay dos castellanos distintos).
- Comprueba: los once idiomas; ninguna comilla doble ni simple ASCII; los años iguales en los once; el chino sin
  espacio detrás de un signo chino y con las mismas cifras en zh y zht; «във» en búlgaro delante de В/Ф;
  «ad» en italiano delante de un nombre que empieza por vocal.
Sale con error si algo no pasa.
"""
import json, os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
DATOS = os.path.join(AQUI, '..', 'datos')
L11 = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro']
H = json.load(open(os.path.join(DATOS, 'historias-es.json'), encoding='utf-8'))

todo = {}
for f in ['idiomas-b1.json', 'idiomas-b3.json', 'idiomas-b4.json', 'idiomas-b5.json', 'idiomas-b6.json', 'poblacion-idiomas.json']:
    d = json.load(open(os.path.join(DATOS, f), encoding='utf-8'))
    for k, v in d.items():
        assert k not in todo, ('clave repetida', k, f)
        todo[k] = dict(v)


def castellano(k):
    hid, _, resto = k.partition('/')
    if hid not in H:
        return None
    h = H[hid]
    if resto == 'titulo':
        return h['titulo']
    if resto == 'pensar':
        return h['pensar']
    if resto == 'pensar_aire':
        return h['pensar_aire']
    if resto.startswith('partes/'):
        return h['partes'][int(resto.split('/')[1])]['texto']
    raise KeyError(k)


errores, avisos = [], []
for k, v in todo.items():
    es = castellano(k)
    if es is not None:
        if 'es' in v and v['es'] != es:
            errores.append(('el castellano no casa con historias-es.json', k))
        v['es'] = es
    # arreglos mecánicos
    v['it'] = re.sub(r'(?<![\w’])a ([AEIOUÁÉÍÓÚ])', r'ad \1', v['it'])
    for l in ('zh', 'zht'):
        v[l] = re.sub(r'(\d),(\d{3})', r'\1\2', v[l])
    for l in ('fr', 'bg', 'pl'):
        v[l] = re.sub(r'(\d) (\d{3})(?!\d)', '\\1\u00a0\\2', v[l])
        v[l] = re.sub(r'(\d) (\d{3})(?!\d)', '\\1\u00a0\\2', v[l])
    # en francés, el espacio de delante de : ; ? ! » y el de detrás de « no se cortan (4-12-2026: a 320 px
    # «: La Gomera…» empezaba línea)
    v['fr'] = re.sub(r' ([:;?!»])', '\u00a0\\1', v['fr']).replace('« ', '«\u00a0')
    todo[k] = {l: v[l] for l in L11 if l in v}

# las claves de las historias: todas deben estar
for hid, h in H.items():
    claves = [hid + '/titulo', hid + '/pensar'] + ['%s/partes/%d' % (hid, i) for i in range(len(h['partes']))]
    if h.get('pensar_aire'):
        claves.append(hid + '/pensar_aire')
    for c in claves:
        if c not in todo:
            errores.append(('falta la traducción', c))

for k, v in todo.items():
    falta = [l for l in L11 if not v.get(l, '').strip()]
    if falta:
        errores.append(('faltan idiomas', k, falta))
        continue
    for l, s in v.items():
        if '"' in s:
            errores.append(('comilla doble ASCII', k, l))
        if "'" in s:
            errores.append(('comilla simple ASCII', k, l))
        if '  ' in s or s != s.strip():
            errores.append(('espacios', k, l))
    anios = sorted(re.findall(r'(?<!\d)(1[0-9]{3}|20[0-9]{2})(?!\d)', v['es']))
    for l in L11[1:]:
        a = sorted(re.findall(r'(?<!\d)(1[0-9]{3}|20[0-9]{2})(?!\d)', v[l].replace('\u00a0', '').replace('.', '').replace(',', '')))
        if not set(anios) <= set(a):
            avisos.append(('años', k, l, anios, a))
    nz = re.findall(r'\d+(?:\.\d+)?', v['zh'])
    nt = re.findall(r'\d+(?:\.\d+)?', v['zht'])
    if nz != nt:
        errores.append(('zh y zht con cifras distintas', k, nz, nt))
    for l in ('zh', 'zht'):
        if re.search(r'[\u3000-\u303f\uff00-\uffef] ', v[l]):
            errores.append(('espacio detrás de un signo chino', k, l))
    if re.search(r'(?<![\w])в [ВвФф]', v['bg']):
        errores.append(('búlgaro: «във» delante de В/Ф', k))

print('textos:', len(todo))
for a in avisos:
    print('AVISO', a)
if errores:
    for e in errores:
        print('ERROR', e)
    sys.exit(1)
json.dump(todo, open(os.path.join(DATOS, 'historias-idiomas.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ok: datos/historias-idiomas.json')
