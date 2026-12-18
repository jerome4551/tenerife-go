#!/usr/bin/env bash
# Trae las fuentes de Google al proyecto. Se ejecuta a mano, cuando cambie
# la familia o los pesos; no hace falta en cada despliegue.
#
#     bash tools/bajar_fuentes.sh
#
# POR QUE ESTAN AQUI Y NO SE PIDEN A GOOGLE:
#   1. El <link> a fonts.googleapis.com BLOQUEA EL PRIMER PINTADO. En un
#      movil son DNS + TLS + la hoja + los woff2 desde otro dominio, antes
#      de que se vea nada.
#   2. La app es offline-first y las fuentes NO lo eran: sin cobertura, el
#      turista veia la app con la tipografia del sistema.
#   3. Es una peticion menos a un tercero desde el navegador del usuario.
#
# Se piden con User-Agent de movil moderno para que Google sirva woff2.
# Cormorant Garamond (los titulos) trae cirilico. DM Sans (el texto) NO: Google
# la da solo en latin y latin-ext, porque la familia no tiene cirilico.
#
# EL CIRILICO DEL TEXTO (18 de diciembre de 2026). Sin el, cada movil pintaba
# el bulgaro con la letra de su sistema: la de Apple en el iPhone, otra en
# Android, Inter en la nube de las pruebas. Anchos distintos: lo que cabia en
# la prueba no cabia en un iPhone de 320 px (una pestaña partida, la X de una
# hoja fuera de la pantalla), y la auditoria no lo podia ver. Ahora se trae el
# trozo «cyrillic» de Inter (licencia OFL, como DM Sans) y se declara con el
# nombre 'DM Sans' y su unicode-range: cada letra cirilica de un texto en DM
# Sans sale de Inter, la misma en todos los aparatos y en las pruebas. Las
# letras latinas siguen saliendo de DM Sans. Lo comprueba
# tools/auditar_letras_fuentes.js --todo, en la auditoria.
#
# LA HUELLA EN sw.js. El service worker sirve las fuentes de su cache, y solo
# las vuelve a pedir cuando cambia sw.js. Por eso este script escribe en sw.js
# «const FUENTES_HUELLA = '<huella>';»: los 16 primeros caracteres del sha256
# de vendor/fuentes.css y de cada fichero de vendor/fuentes/. Una fuente nueva
# cambia sw.js, y los moviles que ya tienen la app la reciben. La coteja
# tools/auditar_letras_fuentes.js --todo.
set -eu
cd "$(dirname "$0")/.."
DEST=vendor/fuentes
UA='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
URL='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=DM+Sans:wght@300;400;500&display=swap'
URL_CIRILICO='https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap'

grep -q "^const FUENTES_HUELLA = '[^']*';$" sw.js || { echo "PARA: sw.js no tiene la linea «const FUENTES_HUELLA = '...';»"; exit 1; }
mkdir -p "$DEST"
tmp=$(mktemp)
tmp_cir=$(mktemp)
trap 'rm -f "$tmp" "$tmp_cir"' EXIT
curl -sS -A "$UA" "$URL" -o "$tmp"
curl -sS -A "$UA" "$URL_CIRILICO" -o "$tmp_cir"

# Cada woff2 se guarda con un nombre que se lee: familia-peso-rango.woff2
python3 - "$tmp" "$DEST" "$tmp_cir" <<'PY'
import hashlib, io, os, re, subprocess, sys
css_txt, dest, cir_txt = io.open(sys.argv[1], encoding='utf-8').read(), sys.argv[2], io.open(sys.argv[3], encoding='utf-8').read()
partes, n = [], 0
for m in re.finditer(r'(/\*\s*([a-z-]+)\s*\*/\s*)?@font-face\s*\{([\s\S]*?)\}', css_txt):
    rango, cuerpo = (m.group(2) or 'x'), m.group(3)
    fam = re.search(r"font-family:\s*'([^']+)'", cuerpo).group(1)
    peso = re.search(r'font-weight:\s*(\d+)', cuerpo).group(1)
    url = re.search(r'url\((https://[^)]+)\)', cuerpo).group(1)
    nom = '%s-%s-%s.woff2' % (fam.lower().replace(' ', ''), peso, rango)
    ruta = os.path.join(dest, nom)
    subprocess.run(['curl', '-sS', url, '-o', ruta], check=True)
    n += 1
    partes.append('@font-face {%s}' % cuerpo.replace(url, 'fuentes/' + nom))
# El cirilico de Inter con el nombre de DM Sans: solo el trozo «cyrillic» (el del bulgaro; el «cyrillic-ext» son
# letras de otras lenguas). Google da el mismo fichero variable para los tres pesos: se baja una vez y lo nombran
# las tres caras, asi el navegador tampoco lo pide tres veces.
caras_cir, nombres = [], {}
for m in re.finditer(r'/\*\s*([a-z-]+)\s*\*/\s*@font-face\s*\{([\s\S]*?)\}', cir_txt):
    if m.group(1) != 'cyrillic':
        continue
    cuerpo = m.group(2)
    fam = re.search(r"font-family:\s*'([^']+)'", cuerpo).group(1)
    peso = re.search(r'font-weight:\s*(\d+)', cuerpo).group(1)
    url = re.search(r'url\((https://[^)]+)\)', cuerpo).group(1)
    if fam != 'Inter':
        sys.exit('PARA: Google no ha dado Inter, sino «%s»' % fam)
    if url not in nombres:
        nombres[url] = 'inter-cyrillic.woff2' if not nombres else 'inter-%s-cyrillic.woff2' % peso
        subprocess.run(['curl', '-sS', url, '-o', os.path.join(dest, nombres[url])], check=True)
        n += 1
    caras_cir.append('@font-face {%s}' % cuerpo.replace("'Inter'", "'DM Sans'").replace(url, 'fuentes/' + nombres[url]))
if len(caras_cir) != 3:
    sys.exit('PARA: se esperaban 3 caras cirilicas de Inter (300, 400 y 500) y hay %d' % len(caras_cir))
partes.append('/* El cirilico del texto (el bulgaro): Inter, con el nombre de DM Sans, que no tiene cirilico. */')
partes.extend(caras_cir)
io.open(os.path.join(dest, '..', 'fuentes.css'), 'w', encoding='utf-8').write(
    '/* Generado por tools/bajar_fuentes.sh — no editar a mano. */\n' + '\n'.join(partes) + '\n')
print('%d ficheros woff2' % n)
# La huella para sw.js: la hoja y cada fichero de la carpeta, por orden de nombre (la misma cuenta que
# tools/auditar_letras_fuentes.js --todo).
h = hashlib.sha256()
for rel in ['fuentes.css'] + ['fuentes/' + f for f in sorted(os.listdir(dest))]:
    h.update(rel.encode('utf-8') + b'\0' + hashlib.sha256(open(os.path.join(dest, '..', rel), 'rb').read()).hexdigest().encode() + b'\n')
huella = h.hexdigest()[:16]
sw = io.open('sw.js', encoding='utf-8').read()
sw2, k = re.subn(r"^const FUENTES_HUELLA = '[^']*';$", "const FUENTES_HUELLA = '%s';" % huella, sw, flags=re.M)
if k != 1:
    sys.exit('PARA: sw.js tiene %d lineas FUENTES_HUELLA' % k)
io.open('sw.js', 'w', encoding='utf-8', newline='').write(sw2)
print('sw.js: FUENTES_HUELLA = %s' % huella)
PY
du -sh "$DEST" vendor/fuentes.css
