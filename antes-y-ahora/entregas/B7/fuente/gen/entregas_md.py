#!/usr/bin/env python3
"""Escribe los ENTREGA.md de B1 a B6 y las listas de descarga, a partir de los JSON ya generados.

Uso: python3 entregas_md.py <carpeta antes-y-ahora/entregas>
"""
import json, os, sys, glob

SAL = sys.argv[1]
AQUI = os.path.dirname(os.path.abspath(__file__))
H = json.load(open(os.path.join(AQUI, '..', 'datos', 'historias-es.json'), encoding='utf-8'))
CLASE = {'dato': 'dato curioso', 'hecho': 'hecho histórico', 'leyenda': 'leyenda'}


def puzzles(b):
    out = []
    for f in sorted(glob.glob(os.path.join(SAL, b, 'puzzles', '*.json'))):
        out.append(json.load(open(f, encoding='utf-8')))
    return out


def tit(p):
    h = p.get('historia')
    return '«%s» (%s)' % (h['titulo']['es'], CLASE[h['clase']]) if h else '— (sin historia)'


def foto_estado(p):
    if p.get('tipo') == 'hoy':
        return 'lista (foto de Jerome, %s)' % p['hoy']['fichero']
    a = p.get('antigua') or {}
    if a.get('sha256'):
        return 'lista'
    if p.get('tipo') == 'aire':
        return 'por bajar (CNIG)'
    return 'por bajar (BVPB)'


def notas_historias(ids):
    filas = []
    for hid in ids:
        h = H[hid]
        filas.append('- **%s** (`%s`, %s): %s' % (h['titulo'], hid, CLASE[h['clase']], h.get('notas') or 'sin dudas abiertas.'))
    return '\n'.join(filas)


COMUN_FIN = '''
## Cómo se ha hecho

- Cada frase de cada historia sale de su fuente leída entera el 4-12-2026 (las de Los Cristianos del prototipo, el
  2-12-2026), escrita con palabras propias; las fuentes van en cada parte del JSON (nombre y enlace) y lo leído, frase a
  frase, en `../B7/fuente/notas-historias.md`.
- Los once idiomas ya están dentro de cada JSON (`B7`): traducidos a mano por el chat, sin leer por un nativo
  (`../B7/IDIOMAS.md`).
- «Para pensar» es una propuesta: **Jerome lo ve antes de que entre en la app** (`B8`, apartado 2).
- Los JSON se generan con `../B7/fuente/gen/generar.py` a partir de `../B7/fuente/datos/`: para cambiar un texto, se
  cambia ahí y se vuelve a generar (así el castellano y los otros diez idiomas no se separan).
'''


def tabla(ps, cols):
    filas = ['| ' + ' | '.join(c[0] for c in cols) + ' |', '|' + '---|' * len(cols)]
    for p in ps:
        filas.append('| ' + ' | '.join(c[1](p) for c in cols) + ' |')
    return '\n'.join(filas)


def bvpb_lista(ps):
    filas = []
    for p in ps:
        a = p['antigua']
        if a['ficha']:
            reg = '%s (%s)' % (a['ficha'], a['ficha_estado'])
        else:
            reg = 'registro %s; si no es, buscar por la signatura' % a['ficha_estado']
        filas.append('- [ ] **%s** «%s», %s%s → `%s`. Ficha: %s. Regla: %s.' % (
            a['signatura'], a['titulo'], a['fecha'], (', ' + a['autor']) if a.get('autor') else '', p['id'], reg, a['regla']))
    return '\n'.join(filas)


def escribir(b, texto):
    with open(os.path.join(SAL, b, 'ENTREGA.md'), 'w', encoding='utf-8') as fh:
        fh.write(texto.strip() + '\n')


# ---------------- B1 ----------------
ps = puzzles('B1')
hoy = [p for p in ps if p.get('tipo') == 'hoy']
aire = [p for p in ps if p.get('tipo') == 'aire']
escribir('B1', '''
# B1 · Los Cristianos y Arona — entrega

Sesión del chat del 4-12-2026 (la que hizo todos los bloques, `B1` a `B8`). Rama `fotos-autorizaciones`.

## Estado

**Hecho**: las 11 historias de Los Cristianos y Arona, leídas en sus fuentes y en los once idiomas; los 3 puzzles con
las fotos de Jerome (sus ficheros en `fotos/`, con su sha256); los 7 puzzles aéreos preparados (punto, vuelo, fotograma
cuando se sabe, enlace al visor, crédito); «su foto» con sus dos zonas (Los Cristianos y el Teide).

**Falta**: bajar las fotos aéreas del CNIG (esta sesión no tiene internet para programas: lista en
`../B2/DESCARGAS-CNIG.md`), los originales de Jerome para la copia de 2000 px y tres decisiones de Jerome (abajo).

## Los puzzles

%s

«Su foto» (`aa-su-foto`): la foto no sale del móvil; si está a menos de 1,5 km del centro de Los Cristianos se cuenta
«%s»; a menos de 9 km del Teide, «%s»; si no, «Aún no tenemos la historia de este sitio».

## Las historias

%s

## Lo que decide Jerome

1. **Con qué entra la J1**: la propuesta es Los Cristianos (sus 3 fotos y «su foto») ya, y los puzzles aéreos cuando
   estén bajados.
2. **Los «antes» de más de Los Cristianos**: la de 1982 (el temporal) está; se proponen tres más, la de 1984 (los
   suecos), la de 1989 (de caserío a ciudad) y la de 2002 (los piratas), cada una contra el PNOA de 2024.
3. **Su crédito**: «Foto: Jérôme Bourgeois · Tenerife Go» (en los once idiomas en cada JSON). Si prefiere otro, se cambia
   en `../B7/fuente/datos/creditos-idiomas.json` y se genera de nuevo.

## Las fotos de Jerome

Son las copias del prototipo: 1600 × 1200, JPEG, sin metadatos (comprobado). La copia de trabajo pide 2000 px de lado
largo: hacen falta los originales (IMG_3493, IMG_3500 e IMG_3506). Si no llegan, valen las de 1600 px.

## Cambios respecto al prototipo

- Guayota: la segunda parte empieza ahora por «Cuenta la leyenda que», para que se lea como leyenda.
- El temporal de 1979: solo el año (el artículo da dos meses que no casan).
- «De caserío a ciudad»: la fuente primaria (el diccionario de Pedro de Olive, 1865) no se ha encontrado en línea; la
  frase se apoya en Wikipedia.
%s'''.strip() % (
    tabla(ps[:0] + [p for p in ps if p.get('tipo') in ('hoy', 'aire')],
          [('Puzzle', lambda p: '`%s`' % p['id']), ('Sitio (ficha)', lambda p: '%s (`%s`)' % (p.get('nucleo') or p['municipio'], p['ficha_app'])),
           ('Foto', lambda p: foto_estado(p) + ((' · ' + p['antigua']['vuelo'] + (' %s' % p['antigua']['año'] if p['antigua'].get('año') else '')) if p.get('antigua') else '')),
           ('Historia', tit)]),
    H['h-nombre-los-cristianos']['titulo'], H['h-guayota']['titulo'],
    notas_historias([k for k, v in H.items() if v['bloque'] == 'B1']),
    COMUN_FIN))

# ---------------- B2 ----------------
ps = puzzles('B2')
escribir('B2', '''
# B2 · Desde el aire, un puzzle por municipio — entrega

Sesión del chat del 4-12-2026. Rama `fotos-autorizaciones`.

## Estado

**Hecho**: un JSON por municipio (los 30 de aquí; Arona está en `../B1/puzzles/aa-arona-aire.json`) y por núcleo
(El Médano, San Andrés, Taganana y las pirámides de Güímar; Los Cristianos, Las Américas y Las Galletas están en `B1`;
la basílica de Candelaria va en el puzzle de Candelaria, a 150 m). Cada uno con su punto, el enlace al visor, los dos
créditos, su historia (de `B3` a `B6`) y la frase de población con sus dos fuentes, todo en los once idiomas.

**Falta**: **bajar las fotos** (lista en `DESCARGAS-CNIG.md`): esta sesión no puede, porque la cuenta tiene apagado el
acceso a internet de los programas. Lo puede hacer Claude Code, o un chat nuevo con ese acceso encendido.

## Los puzzles

%s

## La frase de población

- **Entonces**: censo de 1981, «población de hecho» de la tabla 3071 del INE (de 1900 a 1991, provincia de Santa Cruz de
  Tenerife), leída el 4-12-2026. Contaba a quien pasó allí la noche del censo, también a los visitantes (INE,
  metodología de «Alteraciones de los municipios»).
- **Hoy**: padrón de 2026 (cifras oficiales a 1 de enero, «Definitivo»), tabla 2892 del INE, leída el 4-12-2026.
- Cada JSON lleva las dos cifras, sus fuentes, la serie de censos de 1960 a 1991 y una nota que explica la diferencia.
- **Dos casos que dan que pensar**: Puerto de la Cruz (39.241 en 1981, más que los 31.198 de hoy: los visitantes) y El
  Rosario (de 15.783 en 1970 a 5.570 en 1981: la cesión de 1972 a Santa Cruz, su historia).
- Si el fotograma no es de 1980 a 1986, la frase se cambia al censo más cercano (`serie_censos` ya está en el JSON).

## «Para pensar» en las parejas aéreas

- Si la historia solo va en la pareja aérea, su propio «Para pensar».
- Si su pregunta habla de otra foto (una postal, la de 1893), el de B2: «Busque en la foto antigua dónde está hoy su
  hotel, su calle o su playa. ¿Qué había allí?» (Granadilla, Tacoronte, San Andrés, Santa Úrsula y Taganana).
- Dos propios para el aire: Puerto de la Cruz («En el censo de 1981 se contaron aquí más personas de las que hoy viven.
  ¿Quiénes cree que eran?») y Santa Cruz («Cuando se hizo la foto antigua, los restos del castillo seguían ocultos bajo
  la plaza…»).

## Lo que no se pudo, y las dudas

- **Santa Úrsula y Taganana**: sin historia con fuente sólida (el origen del nombre de Santa Úrsula no se ha podido
  verificar). Entran con la frase de población (Taganana no es municipio: sin frase).
- **Créditos de otros vuelos** (Costas 1989, Nacional, Quinquenal): se copian de su fila de `scne.es/productos.php` al
  bajarlos; el del Interministerial y el del PNOA 2024 son los de la captura del CNIG del 3-12-2026.
- **Historias repetidas**: Güímar y las pirámides comparten «¿Pirámides?»; Granadilla y El Médano, «Camellos en
  Tenerife». Si el encuadre del pueblo ya enseña lo mismo, basta uno (decide Jerome).
- **Arafo**: su «Para pensar» pide buscar la colada entre Arafo y Güímar; al bajar la foto hay que mirar que se vea.
%s'''.strip() % (
    tabla(ps, [('Puzzle', lambda p: '`%s`' % p['id']), ('Municipio / núcleo', lambda p: p.get('nucleo') or p['municipio']),
               ('Ficha', lambda p: '`%s`' % p['ficha_app']), ('Historia', tit),
               ('1981 → 2026', lambda p: ('%s → %s' % (p['poblacion']['censo']['personas'], p['poblacion']['padron']['personas'])) if p.get('poblacion') else '—')]),
    COMUN_FIN))

# lista de descargas del CNIG (B1 y B2)
aire = [p for p in puzzles('B1') + puzzles('B2') if p.get('tipo') == 'aire']
filas = []
for p in aire:
    a = p['antigua']
    filas.append('| `%s` | %s | %.5f, %.5f | [visor](%s) | %s | %s |' % (
        p['id'], p.get('nucleo') or p['municipio'], p['coordenadas'][0], p['coordenadas'][1], a['visor'],
        ('%s %s: `%s`' % (a['vuelo'], a['año'], a['fotograma'])) if a.get('fotograma') else a['vuelo'] + ': elegir en el visor',
        a.get('nota') or ''))
with open(os.path.join(SAL, 'B2', 'DESCARGAS-CNIG.md'), 'w', encoding='utf-8') as fh:
    fh.write('''# Lo que falta bajar del CNIG (B1 y B2)

Para una sesión con internet (Claude Code, o un chat con el acceso de los programas a internet encendido). Autorización:
`../../../fotos-autorizaciones/README.md`, 1.1 (CNIG, 3-12-2026). Formato y pasos: `../../00-COMUN.md`, 3.

## Por cada fila, dos fotos

1. **Antes**: el fotograma del vuelo de la columna que cubre el punto (si ya está, ese). Apuntar en el JSON su ruta
   (`antigua.fotograma`) y su año (`antigua.año`), el que dé el visor.
2. **Hoy**: el PNOA de 2024 del mismo sitio.
3. **Los originales, fuera del repositorio** (pesan cientos de megas), con su nombre, tamaño y sha256 en
   `antigua.original` y `hoy.original`.
4. **El mismo encuadre** en las dos, centrado en el punto, con el pueblo entero si cabe. Los fotogramas antiguos no
   están ortorrectificados: alinear a mano con tres o cuatro puntos fijos (el muelle, una iglesia, un cruce).
5. **Copia de trabajo**: JPEG, lado largo 2000 px, calidad 90, sin metadatos (comprobarlo), y una miniatura de 400 px; en
   `fotos/<id>-antigua.jpg` y `fotos/<id>-hoy.jpg` de su bloque, con su sha256 en `fichero` y `sha256`.
6. **Crédito**: el del Interministerial y el del PNOA 2024 ya están; para Costas, Nacional o Quinquenal, el tipo 3 de su
   fila en `scne.es/productos.php`, copiado tal cual.
7. Si el año del fotograma no es de 1980 a 1986, cambiar la frase de población al censo más cercano (`B2`, apartado 4).

Los enlaces del visor llevan el punto en coordenadas EPSG:3857 (zoom 15); si el visor no los abre, buscar por las
coordenadas de la columna.

| Puzzle | Sitio | Punto | Visor | Vuelo antiguo | Nota |
|---|---|---|---|---|---|
%s
''' % '\n'.join(filas))

# ---------------- B3 a B6 ----------------
TEXTOS = {
 'B3': ('Norte', '''
**Excluido**: Santa Úrsula (el origen de su nombre no se ha podido verificar con una fuente sólida).
**Corregido al verificar**: Taoro, la fecha de su reapertura no casa entre las fuentes (se dice solo «ha vuelto a
abrir»); el tranvía dejó de circular en 1956 (Diario de Avisos y Metrotenerife; Wikipedia en inglés dice 1951); la
segunda batalla de Acentejo, sin año (1494 o 1495).
**Más fotos** de cada sitio, por si hacen falta: las de `../../B3-NORTE.md` («Más de…»).'''),
 'B4': ('Metropolitana', '''
**Excluido**: M4, la plaza de la Candelaria y sus muchos nombres: no se encontró una fuente sólida. El puzzle está
(`aa-santa-cruz-candelaria-1890`) pero sin historia: no entra hasta tenerla.
**Por mirar**: la postal 1789 «Camino de Taganana» (¿es Taganana?) antes de ponerla en `nucleo-taganana`.
**Corregido al verificar**: el cañón Tigre se cuenta como tradición: según Rumeu de Armas, pudo ser cualquiera de los 67
cañones. La casa Lercaro: no se cuenta cómo murió Catalina; sí lo que dijo la investigación de 2012.'''),
 'B5': ('Noroeste y oeste', '''
**Corregido al verificar**: Garachico ya no era en 1706 el puerto principal de Tenerife (lo perdió en 1633, según
Romero Ruiz y Beltrán Yanes, 2015): no se dice. Y sale solo el azúcar (uvas, no vino). El Drago: «más de 800 años», del
Ayuntamiento de Icod, y la duda dicha.
**Sin foto a pie de calle que pase la regla**: Los Silos, Guía de Isora, La Guancha, El Tanque, Buenavista del Norte y
Santiago del Teide: su puzzle es la pareja aérea (`B2`).'''),
 'B6': ('Sur y este', '''
**Arico**: la postal 1575 «IGLESIA DE ARICO» está (`aa-arico-iglesia-1905`), sin historia de la iglesia; la historia de
Arico, el hospital de Abades, va en su pareja aérea (`B2`).
**S3 y S5** (las pirámides y Candelaria desde el aire) están en `B2`.
**Las erupciones** (Fasnia, Arafo), con calma y sin víctimas contadas. **El Hermano Pedro**: el día de su nacimiento no
casa (19 o 21 de marzo): solo el año. **Los camellos**: sin «única raza de camélido reconocida en Europa» (no
verificado).'''),
}
for b, (zona, extra) in TEXTOS.items():
    ps = puzzles(b)
    ids = [k for k, v in H.items() if v['bloque'] == b]
    escribir(b, '''
# %s · %s — entrega

Sesión del chat del 4-12-2026. Rama `fotos-autorizaciones`.

## Estado

**Hecho**: las %d historias de la zona, leídas en sus fuentes y en los once idiomas; un JSON por cada foto antigua
elegida (%d), con su ficha de la BVPB, su regla, su licencia y su crédito propuesto. Las historias de los municipios sin
foto antigua van en su pareja aérea (`B2`).

**Falta**: **las fotos**. La BVPB no deja que un programa lea sus fichas (su robots.txt lo prohíbe, y no se le da la
vuelta): las baja Jerome desde el móvil (lista abajo). Y la foto de hoy de cada sitio, que hace Jerome desde el mismo
punto. Estos puzzles son de la J5 (`B8`).

## Los puzzles

%s

## Lo que baja Jerome (desde el móvil)

Por cada una: abrir la ficha, comprobar que la signatura y el título son los de la lista, que la licencia dice
«Attribution 4.0 International (CC BY 4.0)», bajar el PDF y pasárselo a la sesión que prepare las fotos. Si la ficha no
es esa, buscar por la signatura en la BVPB.

%s

## Las historias

%s

## Lo que no se pudo, y las dudas

%s
%s'''.strip() % (b, zona, len(ids), len(ps),
                   tabla(ps, [('Puzzle', lambda p: '`%s`' % p['id']), ('Foto', lambda p: '%s «%s», %s' % (p['antigua']['signatura'], p['antigua']['titulo'], p['antigua']['fecha'])),
                              ('Ficha', lambda p: '`%s`' % p['ficha_app']), ('Historia', tit)]),
                   bvpb_lista(ps), notas_historias(ids), extra.strip(), COMUN_FIN))
print('ok')
