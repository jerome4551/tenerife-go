# B0 · Entrega: las 57 postales de la Biblioteca Nacional (las 96 de la BVPB, pendientes)

Tenerife Go, 11-12-2026 (hora de Canarias). La sesión de [`B0-DESCARGA.md`](../../B0-DESCARGA.md), que baja y prepara
las 100 entradas de [`B0-fotos.csv`](../../B0-fotos.csv).

**Estado**:

- **Biblioteca Nacional (entradas 97 a 100): hecha.** Los 4 registros, con sus 57 postales: el índice
  ([`indice.csv`](indice.csv)), las copias de trabajo (`fotos/`) y las miniaturas (`fotos/miniaturas/`).
- **BVPB (entradas 1 a 96): todavía sin fotos.** Ver el apartado 5.

## 1 · Cómo se bajaron

- **De BNE Digital**, que es donde está ahora lo que era la Biblioteca Digital Hispánica: lo dijo la BNE por correo el
  9-12-2026, con los enlaces nuevos de los cuatro registros
  ([`fotos-autorizaciones/README.md`](../../../fotos-autorizaciones/README.md), 1.3).
- **Con el Chrome de Jerome**: Claude en Chrome, en su Mac, el 11-12-2026, desde el visor de cada registro y su pestaña
  de descarga, que es el camino que indicó la BNE.
- **Se bajaron los dos formatos del visor**, el PDF del volumen y el zip de JPEG (el visor da como mucho 25 páginas por
  zip: la 0000160551, de 92 páginas, en 4 zips). Se usa el de **mayor resolución** de cada registro: el zip en tres; en
  la 0000160606, la imagen del PDF, sacada byte a byte sin recomprimir (1752 × 1176 px, el doble que la del zip). Más no
  da el visor; la BNE dice que las copias de más resolución se piden a su servicio de reproducción.
- **239 ficheros**, cada uno con sus bytes y su sha256 (en `bne.csv`, dentro del zip de los originales: apartado 4). En
  `indice.csv`, cada fila dice de qué fichero bajado sale (`original`) y qué imagen de dentro se usó (`imagen`), con los
  dos sha256; el de cada `imagen` se ha vuelto a calcular y es el mismo que se anotó al bajarla.
- **La licencia**, leída en las cuatro fichas («Derechos»), la misma: «Obra en dominio público. CC BY 4.0 o
  equivalente. Atribución a la Biblioteca Nacional de España.» La BNE la confirmó por correo el 11-12-2026, también para
  el uso comercial, sin autorización previa y citando la procedencia (la prueba:
  [`2026-12-11_BNE_correos.md`](../../../fotos-autorizaciones/pruebas/2026-12-11_BNE_correos.md)).

## 2 · Cómo se prepararon

- **Una fila por postal**: 1 en la 0000160606, 2 en la 0000160557, 8 en la 0000160559 y 46 en la 0000160551. Las
  páginas van anverso y reverso, una tras otra, y cada copia sale del anverso. Las 57 llevan detrás, escrita a mano, su
  signatura, en orden (`17/TP/135/1` a `/46`, `17/TP/146/1` y `/2`, `17/TP/147/1` a `/8`; la 0000160606, `17/TP/145`):
  va en `signatura_leida`. En las 6 con el título impreso detrás, el título es el de la foto de delante.
- **Ningún nombre de fotógrafo** en las 57, mirados anverso y reverso. El único, «Fot. Rivero.», en los reversos de la
  0000160557: José González Rivero (1886–1933), que pasa la regla (`00-COMUN.md`, 2).
- **El recorte**: lo que se ve, sin el marco ni el reverso (`00-COMUN.md`, 3).
  - En las 49 postales que llenan la cara, la postal entera, cerrada unos píxeles hasta que no quede en ningún borde el
    fondo negro del escáner (las postales están un poco torcidas y tienen las esquinas redondas).
  - En las 8 con marco o franja de texto, solo la foto: la franja de abajo (pie y editor) de 6 postales de la
    0000160559, la franja vertical con el título de la 0000160551-2 y el marco crema de la 0000160606.
  - **La marca «© Biblioteca Nacional de España»** que pone el visor (abajo a la derecha, dentro de la imagen) **queda
    fuera** en 43, cortando por encima de ella: lo aceptó la BNE el 11-12-2026. En 12 cae ya fuera del recorte. **Se
    queda en 2**, porque quitarla cortaría el pie impreso de la postal: la 0000160551-6 («Tenerife. Campesinos.») y la
    0000160559-1 (la última línea de su pie). Nada se ha borrado ni retocado: solo se recorta.
  - Una, a mano: a la 0000160551-22 le falta un trozo del canto de abajo (17 × 12 px de fondo negro), y se ha quitado
    esa franja.
  - El recorte de cada una, en píxeles del original, va en su `nota`.
- **La copia de trabajo**: JPEG de calidad 90, a su tamaño (el lado largo de todas está entre 700 y 1524 px: ninguna
  llega a 2000), sin colorear ni «restaurar», y **sin metadatos**, comprobado en cada fichero: solo los marcadores de la
  imagen y el JFIF, nada de EXIF, XMP, ICC, IPTC ni comentarios. **La miniatura**: 400 px de lado largo, calidad 85,
  comprobada igual.

## 3 · El índice: lo que hay que saber de cada columna

- `titulo`: **el pie impreso en la postal, copiado tal cual** (« / » es un cambio de línea). En 6 de la 0000160551 el
  anverso no lleva pie y el título va impreso en el reverso; en la 0000160551-2, en la franja vertical. El título del
  registro («[Tenerife]», «[Vistas Santa Cruz de Tenerife y La Laguna]») está en su ficha (`url_ficha`).
  - **Tildes que no se ven con seguridad** a esta resolución, dichas en su `nota`: «CAMPANA» (0000160551-2),
    «Constitucion» (-14), «Concepcion» (-41), «estación» y «tranvía» (0000160559-1), «magnifica» (0000160559-7). Se ha
    copiado lo que se lee, sin añadir ni quitar.
  - Así en el pie: «expléndida» (0000160559-5) y «pasageros» (0000160559-7).
- `municipio`: **solo donde el pie nombra el lugar** (Santa Cruz, La Laguna, Puerto de la Cruz, San Juan de la Rambla,
  Arafo, el Realejo) o, en la Rambla de Castro, como la fila 40 de la lista. **En 26 queda en blanco**, con el porqué en
  su `nota` («Valle Guerra», «Puerto Orotava», «La Esperanza», o un pie que no dice el lugar): lo fijan `B3` a `B6`.
- `ficha_app`: la de la lista (`ciudad-laguna` en la 97 y la 98); en los dos juegos, en blanco: la eligen `B3` a `B6`.
- `fecha`: la de la ficha, «[ca. 1905]».
- `autor` y `regla`: como en `B0-fotos.csv`.
- `credito` (**propuesta**: la fija el chat al revisar cada foto): «Postal, <editor>, hacia 1905» o, en la 0000160557,
  «José González Rivero, hacia 1905», y detrás «Imágenes procedentes de los fondos de la Biblioteca Nacional de España
  · CC BY 4.0 · modificada».
- `mirada`: lo que se ve, en una frase, mirado en la copia. No pone nombre a edificios ni sitios que el pie no nombra.
- No hay ninguna **[REVISAR]** entre las de la BNE.

## 4 · Lo que no va al repositorio

- **Los originales** (`00-COMUN.md`, 3): los 239 ficheros bajados, con `bne.csv`, este `ENTREGA.md` y el `indice.csv`,
  en un zip para Jerome, `fotos-antes-y-ahora-B0-BNE.zip`, en su Mac (`Documentos/fotos-antes-y-ahora/`). Su tamaño y
  su sha256 van en el mensaje del commit que trae esta entrega.

## 5 · La BVPB (entradas 1 a 96): pendiente

- El 4-12-2026, la BVPB y la BDH rechazaban las descargas desde un servidor (BVPB: `429`; BDH: comprobación de
  persona), y se les escribió. La BNE contestó (apartado 1).
- El 11-12-2026, con el Chrome de Jerome, se buscó en la BVPB el enlace de cada una de las 96: hay 95, con su licencia
  leída («La copia digital se distribuye bajo licencia "Attribution 4.0 International (CC BY 4.0)"»). La fila 31 (1547,
  «ROQUE DEL PERAL») no está: en el registro 494997, la signatura 1547 tiene otro título. En las filas 38 (7548) y 94
  (8681), el título de la ficha no es el de la lista: no se dan por buenas. El detalle, en `bvpb-enlaces.csv`, en el Mac
  de Jerome.
- **Ese mismo día se mandó a la BVPB su formulario de petición de imágenes**, con 93 de ellas, desde el buzón del
  proyecto. **Se espera su respuesta**: lo que manden se trata igual que lo de la BNE (el sha256 del original, la
  mirada, el recorte, la copia sin metadatos, la miniatura y su fila en el índice).

## 6 · `revision/`: para la mirada del chat (se quita después)

Lo pidió el chat el 11-12-2026 («PARA-CLAUDE-CODE.md», 2), para mirar todo lo bajado, también los reversos:

- **`revision/bne/<registro>-<nnn>.jpg`**: una copia de cada página de los cuatro registros (114: anversos y
  reversos; `nnn`, su orden en el visor), hecha de la imagen de mayor resolución de esa página. JPEG de calidad 75, lado
  largo 1200 px o el suyo si es menor (no se agranda: solo la 0000160606 pasa de 1200), sin metadatos (comprobado).
- **`revision/indice.csv`**: una fila por fichero bajado (los 239), con las columnas que pidió el chat
  (`fuente,registro,ficha,orden,original,bytes,sha256,ancho,alto,revision`). Cada página está bajada dos veces (del zip
  y del PDF): las dos filas llevan la misma copia. Los 11 PDF y zips no llevan copia.
- Va aparte del `indice.csv` de arriba porque cuentan cosas distintas: aquel, una fila por postal (la que pide
  `B0-DESCARGA.md`, 3); este, una por fichero bajado.
- Cuando el chat acabe de mirar, se quita la carpeta entera.
