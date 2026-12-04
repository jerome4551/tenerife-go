# B8 · «Antes y ahora» en la app (la J1) — entrega

Sesión del chat del 4-12-2026 (la que hizo todos los bloques). Rama `fotos-autorizaciones`. **Desde el chat no se ha
subido nada**: así lo quiere Jerome (sube Code), y además el terminal del chat no tiene red. Va en un zip con sus tres
parches, sus pruebas y sus capturas, y lo pone Code con la nota [`PARA-CLAUDE-CODE-1.md`](PARA-CLAUDE-CODE-1.md),
**cuando Jerome diga «sube»**. Nada a `main`.

## Estado

**Hecho y probado**: el salón «Juegos» y «Antes y ahora» como el prototipo aprobado el 3-12-2026 («Perfecto»), en los
once idiomas, con lo nuevo de los bloques (la clase de cada historia y «Para pensar»).

**Decidido por Jerome el 4-12-2026** (apartado 4): los «Para pensar» de sus tres fotos, sí; la J1 **espera** a las 31
parejas aéreas (no sale con tres puzzles); el crédito de sus fotos, sí.

**Verificado antes de mandarlo** (apartado 3): las historias contra sus fuentes, los textos en los once idiomas y las
capturas. Salieron cuatro frases que no decían exactamente lo que dice su fuente, dos verbos en búlgaro, una frase en
polaco y dos cosas de lo que se ve (el francés y el crédito de las fotos): corregidas.

## 1 · Lo que hay

- **El salón** (`modulos/juegos.js`): la tarjeta «Juegos» en la pestaña «Viaje» del pasaporte, detrás del «Pase», y el
  enlace `#juegos`. Dentro: el juego, con lo hecho; lo conseguido (el primer puzzle, cada zona entera, 48 piezas, un
  puzzle con su foto); el sonido y los colores (día, noche o como el móvil); «Jugar sin conexión», que baja las fotos de
  cada zona y dice cuánto pesan; «Borrar lo jugado», con dos toques, y que todo se queda en el móvil.
- **El puzzle** (`modulos/juego-puzzle.js`): el del prototipo (piezas de verdad, 12, 24 o 48; la historia sale por
  partes en la cinta mientras se forma; «¡Hecho!»; la historia entera al final; la cortina para comparar antes y
  ahora; «su foto», que no sale del móvil). Lo nuevo:
  - **la clase de cada historia** (dato curioso, hecho histórico o leyenda), en la tarjeta de cada foto, en la cinta,
    en su hoja y al final: una leyenda nunca se lee como un hecho;
  - **«Para pensar»** al final, después de las fuentes, en su recuadro;
  - las **fuentes** (enlaces que se abren aparte) y el **crédito** de cada foto (los dos de una pareja);
  - **«Siguiente»**, que sigue por la misma zona, y lo hecho de todas;
  - **«su foto»**: el sitio sale del GPS de la foto (se lee en el móvil y no se guarda), del mapa o de la lista de los
    31 municipios; con él, la historia de ese sitio o la de su municipio. Si la foto es de fuera de Tenerife, lo dice.
    Con su foto no sale un «Para pensar» que hable de otra foto («Busque en la foto antigua…»): se usa otro de la misma
    historia o ninguno;
  - las **parejas** (antigua y de hoy) ya funcionan: en cuanto lleguen las fotos aéreas, salen solas, con su cortina y
    sus dos créditos, y se va la tarjeta «Los 31 municipios, desde el aire: pronto».
- **Los datos**: `tools/juegos_construir.py` los escribe en el módulo (entre `/*@@DATOS*/` y `/*DATOS@@*/`) desde los
  JSON de `B1` a `B7`, y copia las fotos a `juegos/fotos/` con la huella de su contenido en el nombre y su sha256 (la
  miniatura, de 400 px, sin metadatos). Entra un puzzle solo si sus fotos están. `--comprobar` no escribe nada, no
  necesita Pillow y falla si algo no casa.
- **El service worker** (`sw.js`): los dos módulos en el precache y «red primero»; las fotos no: se guardan al jugar
  (o con «Jugar sin conexión») en su propio caché, `tgo-juegos-fotos`, que una versión nueva de la app no borra.
- **La política de privacidad** en los once idiomas (`idiomas/privacidad/`): la cámara (y el GPS de la foto) en «Antes y
  ahora», y lo que guardan los Juegos. Rehechos con ella `privacidad.html` y los textos de los permisos del iPhone
  (`app/ios/plantillas/*/InfoPlist.strings`).
- **La app de las tiendas** (`tools/app_preparar.js`): lleva las fotos dentro (allí no hay service worker), y el salón no
  ofrece descargarlas.
- **Los controles de idiomas de la app** pidieron tres arreglos en los textos de `B7` (los siglos en italiano con
  números romanos, como en las fichas; «la década de 1860» con el año en todos; «cinco millones» con letras en chino:
  `B7/IDIOMAS.md`), y lo que se queda igual a propósito se declaró con su motivo: en `idiomas/castellano-aceptado.json`,
  las palabras castellanas que las historias explican («galletas», «malpaís», «calheta», «silos», «tanque») y las de
  otros idiomas que se escriben igual («silos», «norias», «orientales», «puzzles»); en `tools/auditar_idioma.js`, los
  nombres enteros de cuatro sitios y el crédito de las fotos de Jerome. Y en `AUDITORIA-FINAL.md`, las cifras de
  «Idiomas» (63 tablas, 4122 filas y 6.741) y su apartado.

## 2 · Con qué fotos

**Hoy**: las tres fotos de Jerome de Los Cristianos (la playa, la bahía y los cardones), «su foto» y las historias de
los 31 municipios para «su foto». **Las 31 parejas aéreas** (`B2`) no se pudieron bajar desde el chat (su terminal no tiene red);
lo que falta está en [`../B2/DESCARGAS-CNIG.md`](../B2/DESCARGAS-CNIG.md). Cuando estén (con `fichero` y `sha256` en
cada JSON), `python3 tools/juegos_construir.py` las mete solas, y la prueba también las mira.

## 3 · Comprobado

- `tools/probar_juegos.js`: **161 de 161** (sin navegador: los datos, las fotos, el service worker, los enganches, la
  política y el código; en Chromium: todo lo que se toca, «su foto» con y sin GPS, lo guardado roto, el módulo que no
  llega, `#juegos`, sin red, y los once idiomas a 320, 360, 375 y 402 px).
- `tools/auditar.sh`, en el chat (sin red y con su límite de dos horas): llegó hasta «lo que se ve en pantalla, en los
  once idiomas». Lo que salió en rojo (las cifras de «Idiomas» de `AUDITORIA-FINAL.md` y `auditar_idioma.js` en nueve
  idiomas) está arreglado o declarado con su motivo, y pasado otra vez en verde; lo que la batería no alcanzó, se pasó
  aparte. El detalle, en el zip (`pruebas/RESUMEN.md` y `pruebas/auditar.txt`). **Code la pasa entera antes de subir.**
- Las capturas: 396 (once idiomas, cuatro anchos, nueve pantallas), en el zip.
- La seguridad: nada de fuera (ni CDN ni dominios nuevos; el CSP no cambia); en el código nuevo, los textos van con
  `textContent`, y no hay ningún `innerHTML`.

**La verificación antes de mandarlo** (4-12-2026, pedida por Jerome: «verificas tu trabajo para no mandar falsas
informaciones»):

- **Las cinco historias de la J1**, frase a frase, contra sus fuentes, abiertas otra vez: el nombre de Los Cristianos
  (Diario de Avisos y Guanchismos de la ULPGC), el puerto (Turismo de Tenerife), los cardones y la cochinilla (MITECO,
  RTVC y Xataka), Guayota (Parque Nacional del Teide) y Los Cristianos y Arona (Wikipedia y Ayuntamiento de Arona).
  Una precisión: la fuente dice que Los Cristianos va tomando el relevo de Arona como centro **administrativo** del
  sur, y el texto decía solo «centro del sur». Y la etiqueta de esa fuente decía «cita a Pedro de Olive», pero Olive se
  cita allí para otra cosa (una descripción del siglo XIX): ahora dice solo «Wikipedia (en), Los Cristianos».
- **Las otras historias** (las de los municipios, para «su foto»): se abrieron otra vez las fuentes de once, sobre
  todo de fechas, cifras y frases con «hoy» (El Rosario, Fasnia, San Andrés, La Laguna, Tegueste, Adeje, Arico, Los
  Realejos, el Taoro, el despegue del sur y las pirámides de Güímar). Tres corregidas: **El Rosario** decía que aquellas
  tierras «son hoy dos distritos» de Santa Cruz, y la fuente dice que en 1972 pasaron a ser los distritos Once y Doce y
  que hoy son el distrito Suroeste; **Fasnia** decía que su volcán llegó «semanas después» del de Siete Fuentes, y
  fueron días (31-12-1704 y 5-1-1705): ahora dice «poco después»; **la torre de San Andrés** decía «hoy está en la
  Lista Roja», con una fuente de 2018 y un proyecto de rehabilitación desde 2023: ahora dice que entró en la lista por
  su abandono, que sigue siendo cierto. Las otras veintiuna se leyeron en sus fuentes al escribirlas (B1 a B6) y esta
  vez no se volvieron a abrir.
- **Las traducciones**: las cuatro frases corregidas, en los once idiomas, a mano. Las cinco historias de la J1,
  releídas en los once; las 37, enteras, en inglés, búlgaro, polaco y rumano. Salieron dos cosas: en búlgaro, «Por qué
  se llama Los Cristianos» tenía dos verbos en presente en un relato en pasado (ya van en pasado), y en polaco, La
  Victoria empezaba con «Później» («después»), sin decir de qué (ahora, «después de la primera batalla de Acentejo»,
  como el castellano). Los textos del juego y del salón, repasados en los once idiomas (lo cambiado, en
  `pruebas/RESUMEN.md`). Y otra vez los controles de idiomas de la app.
- **Lo que se ve**: las 396 capturas, rehechas después de todos los cambios y miradas una a una en hojas por idioma
  (a 320 px, el ancho más estrecho, en los once; a 402 px, en francés). Salieron dos cosas, ya arregladas: en
  francés, «:», «?» o «»» podían empezar línea («: La Gomera…», «: 1 sur 31»), porque iban detrás de un espacio
  normal: ahora es un espacio que no se corta, como manda el francés; y el crédito de las fotos se cortaba a 320 px
  dejando «Go» solo en la segunda línea: ahora se corta «Foto: Jérôme Bourgeois ·» / «Tenerife Go». La cinta del
  puzzle corta con «…» una parte larga (en búlgaro, a 320 px): es así en el prototipo aprobado, para que la mesa no
  salte, y al tocarla se lee entera.

## 4 · Lo que ha decidido Jerome (4-12-2026)

1. **Los «Para pensar»** ([`PARA-PENSAR.md`](PARA-PENSAR.md)): **sí** a los tres de sus fotos de Los Cristianos
   (apartado 1). Los de «su foto» (apartado 2) también saldrán con la J1: están en el mismo documento, y si quiere
   cambiar alguno, se cambia antes de publicarla. Los de las aéreas y los de las fotos antiguas, cuando lleguen sus
   fotos.
2. **Con qué sale la J1**: **espera** a las 31 parejas aéreas (un puzzle por municipio). No sale con tres puzzles.
   Esto no cambia lo de la rama: el zip se aplica y se sube a `fotos-autorizaciones` cuando diga «sube»; a `main`
   no va nada hasta que estén las aéreas y él lo diga.
3. **El crédito de sus fotos**: **sí**, «Foto: Jérôme Bourgeois · Tenerife Go» (en los once idiomas, en `B1`). Las fotos
   son suyas.

## 5 · Lo que queda

- **Un nativo** que lea los textos nuevos de cada idioma (los del juego, la tarjeta y la política): están hechos a mano,
  sin traductor, pero nadie de esos idiomas los ha leído todavía (como en `B7/IDIOMAS.md`).
- **Las 31 parejas aéreas** (`B2/DESCARGAS-CNIG.md`): son las que esperan para que salga la J1. Hay que bajarlas con
  red (Code).
- **El peso, con las aéreas**: a 2000 px (`B2/DESCARGAS-CNIG.md`), 62 fotos serían, calculado a ojo (sin las fotos
  delante), unos 40-60 MB en `juegos/fotos/`. En la web no importa (se bajan al jugar, por zonas), pero la app de las
  tiendas las lleva todas. Opciones: una copia de 1600 px para el juego, o que la app de las tiendas las pida a la web
  con red. Lo deciden Jerome y Code cuando estén.
- **La J5** (las fotos antiguas de `B3` a `B6`): sus JSON ya están; con sus fotos, entran igual.
- **Fuera de esta entrega, para que se sepa**: el resto de la app escribe el francés con espacio normal delante de
  «:» (454 veces en `idiomas/fr.json`), y en una pantalla estrecha puede pasar lo mismo que pasaba aquí. No se ha
  tocado: es otra tarea, y la decide Jerome.
