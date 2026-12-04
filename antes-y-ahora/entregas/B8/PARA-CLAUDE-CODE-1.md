# PARA CLAUDE CODE · 1 · «Antes y ahora» en la app (B1 a B8, la J1)

Del chat, 4-12-2026. Desde el chat no se sube nada (así lo quiere Jerome, y el terminal del chat no tiene red): todo
va en este zip. **Se sube cuando Jerome diga «sube»**, a la rama `fotos-autorizaciones`. **Nada a `main`.**

## Qué trae el zip

| Qué | Dónde |
|---|---|
| Los bloques B1 a B7 (puzzles, historias en once idiomas, población, fotos de Jerome): el commit del chat, sin subir | `parches/0001-*.patch` |
| B8, la J1 en la app: el salón, el puzzle, la tarjeta del pasaporte, el service worker, la privacidad, las pruebas | `parches/0002-*.patch` |
| La verificación antes de mandarlo: las historias contra sus fuentes, los textos en los once idiomas, las decisiones de Jerome | `parches/0003-*.patch` |
| Lo que dijeron las pruebas en el chat: el resumen, y la salida de cada una | `pruebas/RESUMEN.md`, `pruebas/probar_juegos.txt`, `pruebas/auditar.txt`, `pruebas/aparte/`, `pruebas/verificacion/` |
| 396 capturas: once idiomas × 320, 360, 375 y 402 px × nueve pantallas | `capturas/<idioma>/<ancho>-<n>-<pantalla>.jpg` |
| Los «Para pensar», para Jerome | `PARA-PENSAR.md` (también dentro de los parches) |
| La entrega de B8: qué hay y qué falta | `ENTREGA.md` (también dentro de los parches) |

## 1 · Aplicarlo

```sh
git fetch origin
git checkout fotos-autorizaciones
git pull --rebase origin fotos-autorizaciones
git am --3way <zip>/parches/0001-*.patch <zip>/parches/0002-*.patch <zip>/parches/0003-*.patch
```

Los parches se hicieron sobre `cc243a7` («el trabajo por bloques»). Si `git am` se para: `git am --show-current-patch`,
se arregla, `git add` y `git am --continue`. Llevan fotos (binarios): no aplicarlos con `patch`, solo con `git am`.

## 2 · Comprobarlo

```sh
pip install -r tools/requisitos.txt        # si falta algo
python3 tools/juegos_construir.py --comprobar
python3 -m http.server 8766 &              # desde la raíz
node tools/probar_juegos.js 8766           # 161 controles; --capturas <carpeta> para rehacer las capturas
bash tools/auditar.sh 8780                 # entera: tiene que acabar en «AUDITORIA EN VERDE»
```

Si `auditar.sh` saca algo en rojo, mirar primero `pruebas/RESUMEN.md`: lo que ya salió en el chat, cómo se arregló y
lo que no se pudo pasar allí (sin red, faltaba `pmtiles`).

## 3 · Lo que ya ha decidido Jerome (4-12-2026)

1. **Los «Para pensar»**: sí a los tres de sus fotos (`PARA-PENSAR.md`, apartado 1). Los de «su foto» (apartado 2)
   salen también con la J1: si quiere cambiar alguno, antes de publicarla.
2. **La J1 espera a las 31 parejas aéreas** de `B2`: no sale con tres puzzles. Los parches se aplican y se suben a la
   rama cuando diga «sube», como siempre; **a `main` no va nada** hasta que estén las aéreas y Jerome lo diga.
3. **El crédito de sus fotos**: sí, «Foto: Jérôme Bourgeois · Tenerife Go».

Antes de mandarlo, el chat verificó las historias contra sus fuentes, los textos en los once idiomas y las capturas:
cuatro frases corregidas, dos verbos en búlgaro, una frase en polaco, el francés que cortaba línea delante de «:» y el
crédito que dejaba «Go» solo (`ENTREGA.md`, apartado 3). Todo va ya corregido en los parches (el 0003).

Cuando diga **«sube»**:

```sh
git pull --rebase origin fotos-autorizaciones
git push origin fotos-autorizaciones
```

## 4 · Si hay que cambiar algo

- **Un «Para pensar» o un texto de una historia**: en `antes-y-ahora/entregas/B7/fuente/` (el castellano en
  `datos/historias-es.json` y su traducción en el `idiomas-bN.json` de su bloque), y se rehacen los JSON (los pasos, en
  `B7/ENTREGA.md`). Luego `python3 tools/juegos_construir.py` y `node tools/probar_juegos.js`. En los once idiomas,
  siempre: el castellano solo no pasa.
- **Un texto del juego o del salón**: en la tabla `PUZZLE_TX` de `modulos/juego-puzzle.js` o en `SALON_TX` de
  `modulos/juegos.js`, en los once idiomas (la prueba mira que estén, con las mismas `{marcas}`). En francés, con
  espacio que no se corta (U+00A0) delante de «:», «;», «?», «!» y «»», y detrás de «« »: en los datos de las
  historias lo pone solo `fusionar_idiomas.py`; en estas dos tablas, a mano.
- **El código del puzzle**: se edita `modulos/juego-puzzle.js` directamente; lo único que se genera es lo que va entre
  `/*@@DATOS*/` y `/*DATOS@@*/`.

## 5 · Las fotos aéreas (B2), con red

Son las que espera la J1 para salir. Si Code puede bajarlas: `antes-y-ahora/entregas/B2/DESCARGAS-CNIG.md` dice
cuáles, de dónde y cómo (autorización del CNIG en `fotos-autorizaciones/README.md`, 1.1). Con `fichero` y `sha256` en
cada JSON, `python3 tools/juegos_construir.py` las mete en el juego solas (parejas con cortina; se va la tarjeta
«pronto»), y `probar_juegos.js` las comprueba. **Antes, el peso**: a 2000 px serían, calculado a ojo, unos 40-60 MB en
`juegos/fotos/`, y la app de las tiendas los lleva todos dentro (`ENTREGA.md`, 5). Que lo decida Jerome.

## 6 · Lo que no se toca

- `antes-y-ahora/README.md` (lo dice el propio README).
- `main`.
- Ninguna foto que no venga de `fotos-autorizaciones/README.md`, apartado 1.
