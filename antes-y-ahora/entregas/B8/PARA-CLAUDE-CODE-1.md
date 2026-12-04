# PARA CLAUDE CODE · 1 · «Antes y ahora» en la app (B1 a B8, la J1)

Del chat, 4-12-2026. El chat no tiene red y no ha podido subir nada: todo va en este zip. **Se sube cuando Jerome diga
«sube»**, a la rama `fotos-autorizaciones`. **Nada a `main`.**

## Qué trae el zip

| Qué | Dónde |
|---|---|
| Los bloques B1 a B7 (puzzles, historias en once idiomas, población, fotos de Jerome): el commit que el chat no pudo subir | `parches/0001-*.patch` |
| B8, la J1 en la app: el salón, el puzzle, la tarjeta del pasaporte, el service worker, la privacidad, las pruebas | `parches/0002-*.patch` |
| Lo que dijeron las pruebas en el chat: el resumen, y la salida de cada una | `pruebas/RESUMEN.md`, `pruebas/probar_juegos.txt`, `pruebas/auditar.txt`, `pruebas/aparte/` |
| 396 capturas: once idiomas × 320, 360, 375 y 402 px × nueve pantallas | `capturas/<idioma>/<ancho>-<n>-<pantalla>.jpg` |
| Los «Para pensar», para Jerome | `PARA-PENSAR.md` (también dentro del parche 0002) |
| La entrega de B8: qué hay y qué falta | `ENTREGA.md` (también dentro del parche 0002) |

## 1 · Aplicarlo

```sh
git fetch origin
git checkout fotos-autorizaciones
git pull --rebase origin fotos-autorizaciones
git am --3way <zip>/parches/0001-*.patch <zip>/parches/0002-*.patch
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

## 3 · Antes de subir: lo que decide Jerome

**No se sube hasta que Jerome haya dicho estas tres cosas** (regla de B8, apartado 2):

1. **Los «Para pensar»**: los ha visto (`PARA-PENSAR.md`) y le valen, o dice cuáles cambiar.
2. **Con qué sale la J1**: hoy son tres puzzles (sus fotos de Los Cristianos) y «su foto». Dijo «3 puzzles no vamos a
   hacer»: la propuesta es esperar a las 31 parejas aéreas de `B2`.
3. **El crédito de sus fotos**: «Foto: Jérôme Bourgeois · Tenerife Go».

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
- **Un texto del juego o del salón**: en la tabla `TX` de `modulos/juego-puzzle.js` o de `modulos/juegos.js`, en los
  once idiomas (la prueba mira que estén, con las mismas `{marcas}`).
- **El código del puzzle**: se edita `modulos/juego-puzzle.js` directamente; lo único que se genera es lo que va entre
  `/*@@DATOS*/` y `/*DATOS@@*/`.

## 5 · Las fotos aéreas (B2), con red

Si Code puede bajarlas: `antes-y-ahora/entregas/B2/DESCARGAS-CNIG.md` dice cuáles, de dónde y cómo (autorización del
CNIG en `fotos-autorizaciones/README.md`, 1.1). Con `fichero` y `sha256` en cada JSON, `python3 tools/juegos_construir.py`
las mete en el juego solas (parejas con cortina; se va la tarjeta «pronto»), y `probar_juegos.js` las comprueba. **Antes,
el peso**: a 2000 px serían unos 40-60 MB en `juegos/fotos/`, y la app de las tiendas los lleva todos dentro
(`ENTREGA.md`, 5). Que lo decida Jerome.

## 6 · Lo que no se toca

- `antes-y-ahora/README.md` (lo dice el propio README).
- `main`.
- Ninguna foto que no venga de `fotos-autorizaciones/README.md`, apartado 1.
