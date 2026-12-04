# B5 · Noroeste y oeste — entrega

Sesión del chat del 4-12-2026. Rama `fotos-autorizaciones`.

## Estado

**Hecho**: las 8 historias de la zona, leídas en sus fuentes y en los once idiomas; un JSON por cada foto antigua
elegida (2), con su ficha de la BVPB, su regla, su licencia y su crédito propuesto. Las historias de los municipios sin
foto antigua van en su pareja aérea (`B2`).

**Falta**: **las fotos**. La BVPB no deja que un programa lea sus fichas (su robots.txt lo prohíbe, y no se le da la
vuelta): las baja Jerome desde el móvil (lista abajo). Y la foto de hoy de cada sitio, que hace Jerome desde el mismo
punto. Estos puzzles son de la J5 (`B8`).

## Los puzzles

| Puzzle | Foto | Ficha | Historia |
|---|---|---|---|
| `aa-garachico-roque-1893` | 7910 «ROQUE DE GARACHICO», 1893 | `ciudad-garachico` | «El puerto que tapó la lava» (hecho histórico) |
| `aa-icod-drago-1893` | 7913 «DRAGO», 1893 | `icod` | «¿Cuántos años tiene el Drago?» (dato curioso) |

## Lo que baja Jerome (desde el móvil)

Por cada una: abrir la ficha, comprobar que la signatura y el título son los de la lista, que la licencia dice
«Attribution 4.0 International (CC BY 4.0)», bajar el PDF y pasárselo a la sesión que prepare las fotos. Si la ficha no
es esa, buscar por la signatura en la BVPB.

- [ ] **7910** «ROQUE DE GARACHICO», 1893, Carl Norman (1861–1936) → `aa-garachico-roque-1893`. Ficha: registro 512264 o 512263 (prevista); si no es, buscar por la signatura. Regla: autor muerto antes de 1946.
- [ ] **7913** «DRAGO», 1893, Carl Norman (1861–1936) → `aa-icod-drago-1893`. Ficha: registro 512267 o 512266 (prevista); si no es, buscar por la signatura. Regla: autor muerto antes de 1946.

## Las historias

- **¿Cuántos años tiene el Drago?** (`h-drago`, dato curioso): Fuente de divulgación que cita al Ayuntamiento de Icod. Sin el estudio botánico leído: no se da otra cifra.
- **El puerto que tapó la lava** (`h-garachico`, hecho histórico): CORREGIDA: en 1706 Garachico ya no era el principal puerto de Tenerife (lo perdió en 1633, según el artículo académico); no se dice.
- **Un pueblo con nombre de estanque** (`h-tanque`, dato curioso): sin dudas abiertas.
- **Los tres silos** (`h-silos`, dato curioso): La sección de la bandera de esa página tiene datos inventados (lo avisa su propia nota): no se usa.
- **Un pueblo con acta de nacimiento** (`h-buenavista`, dato curioso): sin dudas abiertas.
- **La última erupción** (`h-chinyero`, hecho histórico): sin dudas abiertas.
- **Un apellido para el pueblo** (`h-guia-isora`, dato curioso): El significado de «Isora» (princesa o malpaís) no se da: no hay fuente académica.
- **La fuente de la guancha** (`h-guancha`, leyenda): Para todas las edades: no se cuenta el final de la tradición. Hispanopedia cita al Ayuntamiento de La Guancha y a Díaz Pérez (1985).

## Lo que no se pudo, y las dudas

**Corregido al verificar**: Garachico ya no era en 1706 el puerto principal de Tenerife (lo perdió en 1633, según
Romero Ruiz y Beltrán Yanes, 2015): no se dice. Y sale solo el azúcar (uvas, no vino). El Drago: «más de 800 años», del
Ayuntamiento de Icod, y la duda dicha.
**Sin foto a pie de calle que pase la regla**: Los Silos, Guía de Isora, La Guancha, El Tanque, Buenavista del Norte y
Santiago del Teide: su puzzle es la pareja aérea (`B2`).

## Cómo se ha hecho

- Cada frase de cada historia sale de su fuente leída entera el 4-12-2026 (las de Los Cristianos del prototipo, el
  2-12-2026), escrita con palabras propias; las fuentes van en cada parte del JSON (nombre y enlace) y lo leído, frase a
  frase, en `../B7/fuente/notas-historias.md`.
- Los once idiomas ya están dentro de cada JSON (`B7`): traducidos a mano por el chat, sin leer por un nativo
  (`../B7/IDIOMAS.md`).
- «Para pensar» es una propuesta: **Jerome lo ve antes de que entre en la app** (`B8`, apartado 2).
- Los JSON se generan con `../B7/fuente/gen/generar.py` a partir de `../B7/fuente/datos/`: para cambiar un texto, se
  cambia ahí y se vuelve a generar (así el castellano y los otros diez idiomas no se separan).
