# B8 · Meterlo en la app (la J1, y después la J5)

**Para quién**: la sesión de la etapa J1 (el chat prepara, Code lo pone). **Léase antes** [`00-COMUN.md`](00-COMUN.md) y,
en el proyecto, `JUEGOS-PROYECTO.md` (la J1, el apartado 2 entero y el 6), `JUEGOS-PUZZLE-PROTOTIPO.md` y lo último de
`PLAN-JUEGOS.md`. Se abre, como dice el proyecto, con «Juegos, etapa J1: lee claude/JUEGOS-PROYECTO.md y arranca».

## 1 · Lo que ya está decidido (no se vuelve a preguntar)

- **La J1**: el salón «Juegos» (la tarjeta en «Viaje», la pantalla, lo conseguido, el sonido y el modo noche) y «Antes y
  ahora» como el prototipo aprobado, empezando por Los Cristianos.
- **Antes de nada**: la cámara en la política de privacidad y en su permiso, en los once idiomas
  (`idiomas/privacidad/<idioma>.json`, de donde salen la página y los textos del iPhone), por «su foto».
- `modulos/juegos.js` (el salón) y `modulos/juego-puzzle.js` (el puzzle), cargados al entrar, como el cielo o el Pase; en
  el precache del service worker, los módulos; **las fotos, no**: se guardan al usarlas, con «Descargar para jugar sin
  conexión», que dice cuánto pesa cada zona.
- Lo jugado, en el móvil (`tenerife.juegos`, con versión y leído campo a campo). Sin cuenta, sin anuncios, sin rastreo.
- La seguridad: nada de fuera (ni CDN ni dominios nuevos; el `connect-src` no cambia), los textos con `textContent` o
  `escapeHtml`, nunca `innerHTML` con datos; cada foto, un fichero del repositorio con su sha256 en el JSON, y la prueba
  lo comprueba.
- Las pruebas (`tools/probar_juegos.js`) y la auditoría (`tools/auditar.sh`) en verde; cada pantalla a 320, 360, 375 y 402
  px en los once idiomas.
- Se entrega en un zip con su parche, sus pruebas, sus capturas y su nota `PARA-CLAUDE-CODE-<n>.md`. **Sube Code, cuando
  Jerome diga «sube».**

## 2 · Lo nuevo de estos bloques

- **Los puzzles**: los JSON de `antes-y-ahora/entregas/` (formato en `00-COMUN.md`, 5), ya con sus once idiomas (`B7`).
- **«Para pensar»** (Jerome, 4-12-2026: «dejar algo que pensar a los jugadores»): una línea nueva al final de la
  historia, después de la fuente, con su propio estilo. En el prototipo no estaba: **se enseña a Jerome antes de
  integrarla**.
- **La clase de cada historia** (dato curioso, hecho histórico o leyenda), visible en la tarjeta: una leyenda nunca debe
  leerse como un hecho.
- **Con qué entra la J1** (propuesta del chat; **decide Jerome**): con lo de `B1` (Los Cristianos y Arona) y las 31
  parejas aéreas de `B2`, un puzzle por municipio desde el primer día. Jerome lo pidió: «3 puzzles no vamos a hacer».
  Las antiguas de los bloques `B3` a `B6`, en la J5, por zonas.

## 3 · Lo que no hace este bloque

- No baja fotos ni escribe historias: eso es de `B1` a `B7`.
- No usa nada que no esté en `../fotos-autorizaciones/README.md`, apartado 1.
