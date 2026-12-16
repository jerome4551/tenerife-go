# Fotos de los juegos: de dónde se pueden bajar ya, y quién lo autorizó

Tenerife Go · empezado el 4-12-2026. La lista de las fuentes de las que se pueden bajar fotos para los juegos («Antes y
ahora»), con lo que cubre cada una, su crédito exacto y **la prueba de la autorización** en [`pruebas/`](pruebas/).

**La regla, de Jerome (4-12-2026, 13:03):** «Siempre que otro deja la autorización lo pone en este mismo archivo para
saber dónde quitarle las fotos. En este mismo archivo adjuntamos las pruebas de autorización en caso que un día nos
preguntan quien dejó autorización por usarlas.»

## 0 · Cómo se usa

- **Se baja solo lo del apartado 1.** Lo del 2 no, hasta que llegue su autorización y pase al 1 con su prueba. Lo del
  3, nunca.
- **Para «Antes y ahora» en Los Cristianos (J1)**, lo primero: el fotograma de 1982 y el PNOA de 2024 del CNIG (1.1).
- **Al bajar cada foto**:
  - de la fuente y por el camino que dice su apartado, nunca de una copia en otra web;
  - en su JSON: la fuente, la ficha o el fotograma, el día en que se bajó, la licencia, el crédito exacto y su sha256;
  - la copia que va a la app, sin metadatos;
  - el chat las revisa una a una antes de usarlas;
  - esta carpeta es solo para las autorizaciones y sus pruebas: las fotos van aparte.
- **Cuando llega una autorización nueva** (lo hace quien la recibe, chat o Code):
  1. la prueba, en `pruebas/`, con la fecha y la entidad en el nombre: el correo o el documento copiado sin datos
     personales de nadie (nombres de personas, DNI o NIE, direcciones, teléfonos o firmas particulares), y sus adjuntos
     (condiciones, capturas) tal cual llegaron, con su sha256;
     **si la prueba lleva información privada** (un correo marcado como restringido o confidencial, el enlace a una
     carpeta de otro), va entera a la carpeta privada «Tenerife Go — cerebro › permisos-fotos» del Google Drive de
     `tenerife.go.app@gmail.com`, donde la leen las otras sesiones, y aquí solo lo que se puede publicar y dónde está
     (Jerome, 16-12-2026: «si usa información privada, tiene que ser privado la carpeta, sí o sí»);
  2. la fuente, al apartado 1: quién lo dijo y cuándo, qué cubre y qué no, el crédito exacto y qué se baja;
  3. fuera del apartado 2;
  4. una línea en el registro (apartado 5).
- **El original de cada correo se queda en el buzón `tenerife.go.app@gmail.com`.** Aquí va una copia: el repositorio es
  público, y por eso no lleva nombres de personas ni datos personales.

## 1 · Autorizadas ya

### 1.1 · CNIG (Instituto Geográfico Nacional): fotos aéreas y mapas

- **Quién y cuándo**: el Servicio de Fototeca del CNIG (`fototeca@cnig.es`, Área de productos geográficos), por correo,
  el 3-12-2026 a las 12:32, 12:46 y 13:12 (hora de Canarias). Prueba:
  [`pruebas/2026-12-03_CNIG_correos.md`](pruebas/2026-12-03_CNIG_correos.md), con las tres capturas del crédito que mandó.
- **Lo que dijo** (12:32), a la pregunta de si podíamos usarlas en la app, también con fines comerciales: «nuestros datos
  son públicos y abiertos, están sujetos a una licencia compatible con CC-BY 4.0, por lo que no es necesario pedir una
  autorización expresa, puede usarlos, pero sí que es necesario y obligatorio mencionar la procedencia.»
- **La licencia** (los enlaces que dio): [condiciones de uso del IGN](http://www.ign.es/resources/licencia/Condiciones_licenciaUso_IGN.pdf)
  y [política de datos](http://www.ign.es/web/ign/portal/politica-datos).
- **Los vuelos sobre Los Cristianos** (12:32), en su visor, la [Fototeca Digital](https://fototeca.cnig.es/fototeca/):

  | Vuelo | Año | Fotograma | Visor |
  |---|---|---|---|
  | Interministerial | 1982 | `/Vuelos_Historicos/Vuelo_interministerial/HUSO_28/A-0004_1102_038_0002.jp2` | [abrir](https://fototeca.cnig.es/fototeca?center=-1859459.7713787556,3256342.896696035&zoom=14.479276907418468&srs=EPSG:3857&photogram=/Vuelos_Historicos/Vuelo_interministerial/HUSO_28/A-0004_1102_038_0002.jp2&baseLayer=0) |
  | Nacional | 1984 | `/Vuelos_Historicos/Vuelo_Nacional/HUSO_28/A-0005_1118-1124_00L_0005_cog.tif` | [abrir](https://fototeca.cnig.es/fototeca?center=-1859459.7713787556,3256342.896696035&zoom=14.479276907418468&srs=EPSG:3857&photogram=/Vuelos_Historicos/Vuelo_Nacional/HUSO_28/A-0005_1118-1124_00L_0005_cog.tif&baseLayer=0) |
  | Costas | 1989 | `/Vuelos_Historicos/vuelo89/1102/0110200186904.ecw` y `/Vuelos_Historicos/vuelo89/1102/0110200186906.ecw` | [abrir](https://fototeca.cnig.es/fototeca?center=-1859459.7713787556,3256342.896696035&zoom=14.479276907418468&srs=EPSG:3857&photogram=/Vuelos_Historicos/vuelo89/1102/0110200186904.ecw,/Vuelos_Historicos/vuelo89/1102/0110200186906.ecw&baseLayer=0) |
  | Quinquenal | 2002 | `/Vuelos_Historicos/vuelo_quinquenal/HUSO_28/A-0007_1102_001_8996_cog.tif` | [abrir](https://fototeca.cnig.es/fototeca?center=-1859459.7713787556,3256342.896696035&zoom=14.479276907418468&srs=EPSG:3857&photogram=/Vuelos_Historicos/vuelo_quinquenal/HUSO_28/A-0007_1102_001_8996_cog.tif&baseLayer=0) |
  | PNOA | 2005, 2012, 2015, 2018, 2021 y 2024 | en el mismo visor | — |

  En el visor hay un vídeo que explica cómo manejarlo y cómo sacar los certificados: en el icono del rectángulo, a la
  derecha (CNIG, 12:32).
- **Los otros 30 municipios** (13:12): el Interministerial, el Nacional y el Quinquenal cubren toda la isla; el de
  Costas, solo la costa. El fotograma de cada sitio se busca en el visor (la cobertura del Interministerial, por
  ejemplo, [aquí](https://fototeca.cnig.es/fototeca?center=-1854102.5044974582,3263182.232495037&zoom=12.050977681426325&srs=EPSG:3857&photogram=/Vuelos_Historicos/Vuelo_interministerial/HUSO_28/A-0004_1096_030_0003.jp2&baseLayer=0)).
- **Los mapas** (13:12), «con la misma licencia», cambiando en el crédito el nombre del producto:
  - mapas antiguos y cartas náuticas, en la [Cartoteca](https://www.ign.es/web/ign/portal/ctc-area-cartoteca) y su
    [catálogo](https://www.ign.es/web/catalogo-cartoteca/), filtrando por Tenerife;
  - las ediciones antiguas del MTN25 y del MTN50, en el [Centro de Descargas](https://centrodedescargas.cnig.es/CentroDescargas/mapa-topografico-nacional):
    [MTN25, ediciones impresas](https://centrodedescargas.cnig.es/CentroDescargas/mtn25-edicion-impresa) y
    [MTN50, ediciones impresas](https://centrodedescargas.cnig.es/CentroDescargas/mtn50-edicion-impresa);
  - los mapas de otros autores que guarda la Cartoteca (el turístico de 1983 con planos de Los Cristianos, por ejemplo),
    mirados uno a uno antes de usarlos.
- **Lo que no tiene** (13:12): vuelos de Tenerife anteriores al Interministerial (para esos, el CECAF, por si los tiene:
  apartado 2) ni fotos oblicuas.
- **El crédito**, obligatorio, junto a la imagen. Para cada producto, el de su fila en la
  [tabla del Sistema Cartográfico Nacional](https://www.scne.es/productos.php) (con su selector). Hay tres tipos: el 1 y
  el 2, si no se modifica; **el 3, si se genera un producto nuevo: es el del puzle, que recorta el fotograma y lo corta
  en piezas** (lo confirmó el CNIG a las 12:46). Los ya leídos, de las capturas del CNIG:

  | Producto | Crédito del puzle (tipo 3) |
  |---|---|
  | Vuelo Interministerial 1976-1986 (el fotograma de 1982) | «Obra derivada de VueloInterministerial 1976-1986 CC-BY 4.0 scne.es» |
  | PNOA 2024 (en el selector: Fotogramas › Fotogramas PNOA 2021-actualidad › 2024) | «Obra derivada de PNOA 2024 CC-BY 4.0 scne.es» |
  | MTN25 histórico 1994-2019 | «Obra derivada de MTN25_historico 1994-2019 CC-BY 4.0 ign.es» |

  Los demás (el Nacional, el de Costas, el Quinquenal, los otros PNOA, el MTN50, otras ediciones del MTN25): se lee su
  fila en la tabla al bajarlos y se copia tal cual, con el día, al JSON de la foto. Si se usara sin modificar: tipo 1 o
  2, en la misma fila.

### 1.2 · BVPB: las fotos antiguas de la colección José A. Pérez Cruz (FEDAC)

- **Quién**: nadie lo autoriza por correo: la licencia está publicada en cada ficha de la Biblioteca Virtual de
  Patrimonio Bibliográfico (Ministerio de Cultura): «La copia digital se distribuye bajo licencia Attribution 4.0
  International (CC BY 4.0)». Leído el 1-12-2026 en seis fichas. Prueba: [`pruebas/BVPB_licencia.md`](pruebas/BVPB_licencia.md).
- **La licencia es de la copia digital.** Además, la foto tiene que estar libre de derechos de autor: **la regla de la
  foto antigua** (una lectura prudente de la ley, no un consejo legal):
  - con autor: que muriera antes de 1946;
  - sin autor: que se publicara antes de 1946 (las postales y las imágenes impresas de antes de 1946 pasan);
  - sin autor y sin publicar: solo si es de antes de 1876 y está verificada (lo decidió Jerome el 1-12-2026);
  - los autores sin muerte conocida no pasan mientras no se sepa.
- **Qué se baja**: solo las fotos que ya pasan esa regla, una a una, en las listas del proyecto «Aplication mapa de
  Tenerife»: `JUEGOS-FOTOS-INVENTARIO.md` (apartados 5 y 6) y `JUEGOS-FOTOS-POSTALES.md` (apartados 2 y 7). En Arona, de
  momento, ninguna.
- **Cómo se encuentra cada una**: el número de la FEDAC es la signatura de la BVPB, y el registro de la ficha es la
  signatura más un desfase que cambia por lotes (`JUEGOS-FOTOS-INVENTARIO.md`, apartado 4). Se abre la ficha prevista,
  se mira que la signatura y el título son los de la foto, se baja su PDF y se saca la imagen sin recomprimirla.
- **Las copias pedidas a la BVPB**: para pedirle imágenes hay que rellenar su formulario, con el enlace permanente de
  cada una (su correo del 10-12-2026). Enviado el 11-12-2026 a las 12:48, con 93 imágenes. El 14-12-2026 contestó que
  toma nota de la solicitud y que las hará llegar en cuanto pueda: esperando las copias.
- **La web de la FEDAC** (`fotosantiguascanarias.org`) dice «Todos los derechos reservados»; desde el 16-12-2026 la
  FEDAC autoriza a usar sus imágenes citando su origen: apartado 1.5.
- **El crédito**: la licencia CC BY 4.0 pide reconocer la autoría (el autor, si se sabe) y la fuente, enlazar la
  licencia y decir si se ha modificado (el puzle la recorta y la corta en piezas). El texto exacto de cada foto lo fija el
  chat al revisarla, y va en su JSON.

### 1.3 · Biblioteca Nacional de España: sus imágenes de dominio público

- **Quién y cuándo**: su aviso legal autoriza a usar sus imágenes en dominio público, también con fines comerciales, con
  licencia CC BY 4.0 o equivalente, salvo que se diga expresamente otra cosa (leído el 1-12-2026 y otra vez el
  4-12-2026). **Y lo confirmó por correo** su Área de Colecciones Digitales (`bibliotecadigital@bne.es`) el 11-12-2026 a
  las 13:40: el uso es gratuito y no requiere autorización previa, sea comercial o no. Pruebas:
  [`pruebas/BNE_licencia.md`](pruebas/BNE_licencia.md) y
  [`pruebas/2026-12-11_BNE_correos.md`](pruebas/2026-12-11_BNE_correos.md).
- **El crédito**: «Imágenes procedentes de los fondos de la Biblioteca Nacional de España».
- **Lo que aclaró el 11-12-2026**, a nuestra pregunta:
  - la leyenda impresa que prohíbe la reproducción, en las postales de la 0000160559, no cambia nada: priman sus
    condiciones de uso;
  - la imagen se puede recortar y transformar, como permite la CC BY 4.0: la marca «© Biblioteca Nacional de España»
    puede quedar fuera del recorte, siempre con el crédito.
- **De dónde**: la Biblioteca Digital Hispánica (BDH) se cerró y pasó a **BNE Digital**, con enlaces nuevos (correo de la
  BNE del 9-12-2026). Se baja desde el visor de BNE Digital, en su pestaña de descarga; no de Europeana, que muestra otra
  licencia. Si hiciera falta más resolución, por su servicio de reproducción de documentos.
- **Qué se baja**:

  | Registro | Título | Fecha | Autor o editor | ¿Pasa la regla? |
  |---|---|---|---|---|
  | 0000160606 ([BNE Digital](https://bnedigital.bne.es/bd/card?id=375e0dab-6198-4ce2-936b-d692d78b343b)) | La Laguna (Tenerife): Paseo Alonso del Castillo | 1905 | sin autor; editor: Librería de Sucesor M. Curbelo | sí (postal sin autor) |
  | 0000160551 ([BNE Digital](https://bnedigital.bne.es/bd/card?id=9fbade94-67a9-416b-9534-b84f4a19264d)) | [Tenerife] | 1905 | sin autor; editor: Nobrega's English Bazar (juego de postales) | sí: ninguna de las 46 postales lleva otro autor (miradas una a una el 11-12-2026) |
  | 0000160559 ([BNE Digital](https://bnedigital.bne.es/bd/card?id=3954a20e-81ad-4a38-9d61-b32aa7b50f94)) | [Vistas Santa Cruz de Tenerife y La Laguna] | 1905 | sin autor; editor: Centro de Propaganda y Fomento del Turismo (juego de postales) | sí: ninguna de las 8 postales lleva otro autor (miradas una a una el 11-12-2026); la leyenda impresa no cuenta (BNE, 11-12) |
  | 0000160557 ([BNE Digital](https://bnedigital.bne.es/bd/card?id=3b96b2af-0aab-43ca-91bb-020c51321979)) | La Laguna de Tenerife | 1905 | «Fot. Rivero»: José González Rivero (1886–1933) | sí |
  | [0000164552](http://bdh-rd.bne.es/viewer.vm?id=0000164552&page=1) (enlace antiguo, de la BDH) | [Vistas de Santa Cruz de Tenerife] | 1920–1945 | Patronato Nacional del Turismo; dentro, «Foto Baena» y «JG» | **no**: no se baja |

  Al bajar cada una, se mira que su ficha en BNE Digital no diga otra licencia. En las cuatro, su apartado «Derechos»
  dice: «Obra en dominio público. CC BY 4.0 o equivalente. Atribución a la Biblioteca Nacional de España.» (leído el
  11-12-2026, al bajarlas).

### 1.4 · Turismo de Tenerife: una selección de sus fotos de hoy

- **Quién y cuándo**: su departamento de Marketing y Comunicación, por correo, el 15-12-2026 a las 10:00 (hora de
  Canarias), después de recibir los cuatro datos que pidió el 14-12 para dejar constancia de las condiciones de la
  cesión. **Su prueba no se copia aquí**: sus correos van marcados «Documento Restringido» y este repositorio es
  público. Está en el buzón (hilo de Gmail `1a23bc4ac9690b45`; la cesión, `1a27925be8ced74e`) y, copiada, en la
  carpeta privada «Tenerife Go — cerebro › permisos-fotos» del Google Drive de `tenerife.go.app@gmail.com`
  (`2026-12-15_TurismoTenerife_cesion.md`).
- **Qué cede**: una selección de fotos de hoy, de distintos puntos de la isla y sin personas (su carpeta «Fotos
  genéricas sin personas»). Fotos antiguas no tiene.
- **Para qué** (los cuatro datos que se le dieron el 15-12 son las condiciones de la cesión): la app Tenerife Go, en la
  web y en los móviles; el juego «Antes y ahora»; sin fecha de fin, mientras el juego esté publicado. Se le dijo que la
  app es gratuita pero sirve también para dar a conocer otras aplicaciones nuestras: su respuesta no menciona
  expresamente el uso comercial, ni lo excluye. Para usarlas fuera de «Antes y ahora», se le pregunta antes.
- **El crédito**: «Imagen cedida por Turismo de Tenerife» (es lo que pidió que se mencionara).
- **De dónde**: solo de esa carpeta, cuyo enlace está en su correo de la cesión. Se abre con un navegador: el 16-12, en
  el Chrome de Jerome, se abrió sin pedir cuenta, con doce carpetas por temas (su inventario,
  `2026-12-16_TurismoTenerife_carpeta_inventario.md`, en la misma carpeta privada de Google Drive). Las fotos originales
  se guardan en privado, en ese Google Drive, no en este repositorio: a la app va solo la copia que se use, con su
  crédito. Al bajar cada foto, en su JSON: el nombre del fichero en la carpeta, el día, el crédito y su sha256.

### 1.5 · FEDAC (Archivo de Fotografía Histórica de Canarias): las imágenes de su archivo

- **Quién y cuándo**: el técnico de fondos audiovisuales de la FEDAC (Cabildo de Gran Canaria), por correo, el
  16-12-2026 a las 10:54 (hora de Canarias), a nuestra petición del 3-12 y al recordatorio del 11-12. **Su prueba no se
  copia aquí**: su correo lleva un aviso legal de confidencialidad. Está en el buzón (hilo de Gmail `1a23bae4f7a96780`;
  la autorización, `1a27e7d5b3dabeee`) y, copiada, en la carpeta privada «Tenerife Go — cerebro › permisos-fotos» del
  Google Drive de `tenerife.go.app@gmail.com` (`2026-12-16_FEDAC_autorizacion.md`).
- **Qué autoriza**: usar sus imágenes, citando su origen. Se le habían pedido las 17 fotografías de Arona de su archivo
  (entre ellas la 784, «Arona», 1890-1895) y otras de Tenerife, para el juego «Antes y ahora», también con fines
  comerciales (la app es gratuita, pero sirve también para dar a conocer otras aplicaciones nuestras): su respuesta no
  pone más condición que la cita, y no menciona expresamente el uso comercial.
- **El crédito**: «Archivo de Fotografía Histórica de Canarias. Cabildo de Gran Canaria. FEDAC», con el enlace a la
  ficha de cada foto (así se le dijo el 16-12, al darle las gracias).
- **Lo que no contestó**: la tasa, las copias en buena resolución y las fotos de particulares o de fotógrafos. El 16-12
  se le preguntó cómo pedir más resolución. Si la ficha de una foto da un fotógrafo o un particular, se mira antes de
  usarla.
- **De dónde**: de las fichas de su archivo (`fotosantiguascanarias.org`); las de la colección José A. Pérez Cruz que
  publica la BVPB, por la BVPB (1.2), con su licencia. Al bajar cada foto, en su JSON: el número de la FEDAC, la ficha,
  el día, el crédito y su sha256.

## 2 · Pedidas, sin autorización todavía: no se baja nada

Estado del 16-12-2026, a las 14:31: cotejado con el buzón el 13-12, el 14-12 (dos veces), el 15-12 y el 16-12 (dos
veces). Desde el 11-12 han contestado la Real Sociedad Económica (12-12) y la Autoridad Portuaria (14-12), que lo están
consultando; Turismo de Tenerife, que el 15-12 cedió una selección de sus fotos de hoy (pasa al apartado 1.4); y la
FEDAC, que el 16-12 autorizó a usar sus imágenes (pasa al 1.5). El detalle de cada petición, en
`JUEGOS-FOTOS-PERMISOS.md` (proyecto «Aplication mapa de Tenerife»); los correos, en el buzón. El 11-12, a las 13:07, se
mandó un recordatorio a todas las que no habían contestado, por el cauce que se dice en cada fila.

| Entidad | Qué tiene | Cómo va | Lo siguiente |
|---|---|---|---|
| Autoridad Portuaria de Santa Cruz de Tenerife | Fotos antiguas del puerto de Los Cristianos | Instancia firmada, registrada el 4-12 (E-GEN-2026/009510, a la Secretaría General). El 11-12, la Secretaría: la tramita el archivo general. **El 14-12 escribió su Sección Archivo**: tiene unas cuatrocientas imágenes antiguas digitalizadas del puerto de Los Cristianos, pero lo está gestionando con sus responsables, por la publicación en una app y el uso con fines comerciales, y seguirá informando. Contestado el 15-12: gracias, y que no hacen falta las cuatrocientas, bastan unas pocas (la construcción del puerto, el temporal de 1979, los primeros ferris). No es una autorización todavía | Su decisión y sus condiciones: las decide Jerome antes de aceptar nada. No se baja nada hasta entonces |
| CECAF (Centro Cartográfico y Fotográfico del Ejército del Aire) | Vuelos sobre Tenerife anteriores a 1982 | Es de pago. Su formulario, enviado el 4-12. El 11-12: antes de pagar nada mandan un presupuesto, que tardará más de lo habitual; para difundir las imágenes no hay modelo de autorización desde 2020, pero es obligatorio citar «España. Ministerio de Defensa. Archivo … (signatura correspondiente)» ([prueba](pruebas/2026-12-11_CECAF_difusion.md)) | Su presupuesto: decide Jerome antes de pagar nada. Preguntado el 11-12 el nombre exacto del archivo para el crédito |
| Catastro (Dirección General del Catastro) | Fotos aéreas de 1956, en su cartografía histórica (gratis, en su Sede Electrónica, con certificado o Cl@ve) | Su ayuda remite a la Resolución de 23-3-2011, que no cubre el uso público de la información original sin transformar. Consulta a la Gerencia Territorial de Santa Cruz de Tenerife (`gerencia.tenerife@catastro.hacienda.gob.es`), 11-12 | Esperar: hasta su respuesta, no se usa |
| Archivo Histórico Provincial de Santa Cruz de Tenerife | Fotos en otros fondos, menos descritas | Contestó el 4-12: intentará localizar alguna de Los Cristianos (y para las aéreas de 1956, remite al Catastro). El 11-12, preguntado el trámite y la tasa, y si el permiso de las aéreas de 1956 lo da el Archivo o el Catastro | Esperar |
| Ayuntamiento de Arona | Fotos antiguas de Arona y Los Cristianos | Patrimonio Histórico, sin respuesta: recordatorio el 11-12 (con copia a `portalweb@arona.org`), ofreciendo presentar instancia si la piden. La oficina de turismo de Las Vistas lo pasó el 3-12 a la Concejalía de Turismo: el 11-12, pedida la dirección de la Concejalía | Esperar. Si piden instancia, la presenta Jerome (registro o sede electrónica) |
| Diario de Avisos y El Día | Sus archivos fotográficos | Sin respuesta (a El Día, reenviado a otra dirección el 3-12). Recordatorio el 11-12 | Esperar |
| Real Sociedad Económica de Amigos del País de Tenerife | Su fondo fotográfico | Recordatorio el 11-12, con copia a `secretaria@rseapt.com`. **Contestó el 12-12**, desde su archivo y biblioteca: es una petición distinta de las que suelen recibir (copias para un uso particular o para una publicación puntual), está consultando la parte legal y, con ese asesoramiento, la llevará a su director y a su junta directiva para mandarnos las condiciones. Contestado el 13-12: gracias, sin prisa, y el resumen de lo pedido (el juego, por qué se pide el uso comercial, y que pueden ser pocas fotos, de Los Cristianos y Arona). No se ha aceptado nada | Sus condiciones: las decide Jerome antes de aceptar nada. Sin más recordatorios |
| Museos de Tenerife (Museo de Historia y Antropología, CEDOCAM) | Fotos antiguas | Sin respuesta: el 3-12 fue a una dirección de reservas. El 11-12, al CEDOCAM (`cedocam@museosdetenerife.org`). Su formulario «Solicitud de copias y reproducciones» pide DNI, dirección y firma, y las referencias de cada foto; el uso comercial necesita una autorización aparte del Organismo Autónomo de Museos y Centros | Que digan qué fotos tienen y adónde se manda; entonces, el formulario, firmado por Jerome |
| Turismo de Islas Canarias | Su banco de imágenes | Recordatorio el 11-12: preguntado si su Canary Islands Brand Centre es el cauce y si sus licencias cubren este uso. Sin respuesta. (A Turismo de Tenerife se le escribió a la vez: el 15-12 cedió una selección de sus fotos de hoy, apartado 1.4) | Esperar |
| Cofradía de Pescadores de Las Mercedes (Los Cristianos) | El muelle, los barcos, la playa; fotos de las familias | Sin respuesta. Recordatorio el 11-12, ofreciendo pasar a fotografiarlas o escanearlas allí mismo | Esperar |

## 3 · No se bajan para la app

- **Europeana**: sirve para buscar; las copias se bajan de quien las publica (la BVPB, la BNE).
- **Wikimedia Commons**, para las fotos de hoy: no (`PLAN-JUEGOS.md`, apartado 1).
- **Las 3 fotos antiguas sacadas de internet el 2-12-2026**: solo para el prototipo privado.
- **GRAFCAN (la Fototeca y las ortofotos de IDECanarias)**: solo para usos no comerciales, citando a Grafcan e
  IDECanarias; «No existiendo la opción de reutilización con fines comerciales» (11-12-2026, incidencia 204569). Prueba:
  [`pruebas/2026-12-11_GRAFCAN_respuesta.md`](pruebas/2026-12-11_GRAFCAN_respuesta.md). Las fotos aéreas, del CNIG
  (1.1).
- **El Centro de Fotografía Isla de Tenerife (TEA)**: para un fin lucrativo no cede sus archivos, ni deja reutilizar sus
  imágenes para otros fines (11-12-2026). Prueba:
  [`pruebas/2026-12-11_CFIT_respuesta.md`](pruebas/2026-12-11_CFIT_respuesta.md).
- A los dos se les pidió el uso comercial, porque la app sirve también para dar a conocer otras aplicaciones. Si un día
  Jerome decidiera otra cosa, se les vuelve a preguntar antes de usar nada.

## 4 · Las pruebas

| Archivo | Qué prueba | El original |
|---|---|---|
| [`pruebas/2026-12-03_CNIG_correos.md`](pruebas/2026-12-03_CNIG_correos.md) | El CNIG: que se pueden usar, citando la procedencia; los vuelos; los mapas; el crédito | El hilo del 3-12-2026, en `tenerife.go.app@gmail.com` |
| [`pruebas/2026-12-03_CNIG_credito-vuelo-interministerial.png`](pruebas/2026-12-03_CNIG_credito-vuelo-interministerial.png) | El crédito del Interministerial | Adjunto del correo de las 12:32 |
| [`pruebas/2026-12-03_CNIG_credito-PNOA-2024.png`](pruebas/2026-12-03_CNIG_credito-PNOA-2024.png) | El crédito del PNOA 2024 | Adjunto del correo de las 12:46 |
| [`pruebas/2026-12-03_CNIG_credito-MTN25-historico.png`](pruebas/2026-12-03_CNIG_credito-MTN25-historico.png) | El crédito del MTN25 histórico | Adjunto del correo de las 13:12 |
| [`pruebas/BVPB_licencia.md`](pruebas/BVPB_licencia.md) | La licencia de las copias de la BVPB | Sus fichas, leídas el 1-12-2026 |
| [`pruebas/BNE_licencia.md`](pruebas/BNE_licencia.md) | La licencia de la Biblioteca Nacional | Su aviso legal, leído el 1-12-2026 y el 4-12-2026 |
| [`pruebas/2026-12-11_BNE_correos.md`](pruebas/2026-12-11_BNE_correos.md) | La Biblioteca Nacional, por correo: los enlaces de BNE Digital (9-12); el uso sin autorización previa, también comercial; el recorte; la leyenda impresa (11-12) | El hilo del 4-12 al 11-12-2026, en `tenerife.go.app@gmail.com` |
| [`pruebas/2026-12-11_CECAF_difusion.md`](pruebas/2026-12-11_CECAF_difusion.md) | El CECAF: presupuesto antes de pagar; para difundir, sin modelo de autorización desde 2020 y con cita obligatoria | El hilo del 3-12 al 11-12-2026 y su adjunto (sha256 en la prueba), en el buzón |
| [`pruebas/2026-12-11_GRAFCAN_respuesta.md`](pruebas/2026-12-11_GRAFCAN_respuesta.md) | GRAFCAN: solo usos no comerciales (apartado 3) | La incidencia 204569, en el buzón |
| [`pruebas/2026-12-11_CFIT_respuesta.md`](pruebas/2026-12-11_CFIT_respuesta.md) | El Centro de Fotografía Isla de Tenerife: no, para un fin lucrativo (apartado 3) | El hilo del 3-12 al 11-12-2026, en el buzón |
| No se copia aquí: sus correos van marcados «Documento Restringido» | Turismo de Tenerife: los cuatro datos que pidió para la cesión (14-12) y la cesión de su selección de fotos de hoy, con su crédito (15-12) | El hilo del 3-12 al 15-12-2026, en `tenerife.go.app@gmail.com`; una copia, en la carpeta privada «Tenerife Go — cerebro › permisos-fotos» del Google Drive de `tenerife.go.app@gmail.com` (`2026-12-15_TurismoTenerife_cesion.md`) |
| No se copia aquí: su correo lleva un aviso legal de confidencialidad | La FEDAC: autoriza a usar sus imágenes citando su origen, y su crédito (16-12) | El hilo del 3-12 al 16-12-2026, en `tenerife.go.app@gmail.com`; una copia, en la carpeta privada «Tenerife Go — cerebro › permisos-fotos» del Google Drive de `tenerife.go.app@gmail.com` (`2026-12-16_FEDAC_autorizacion.md`) |

## 5 · Registro

- **4-12-2026, 14:45**: creado, con el CNIG (su sí del 3-12), la BVPB y la Biblioteca Nacional. Está en la rama
  `fotos-autorizaciones`; a `main` va cuando Jerome diga «sube».
- **4-12-2026, tarde**: el trabajo por bloques del puzzle «Antes y ahora», que baja y prepara las fotos de estas fuentes,
  en [`../antes-y-ahora/README.md`](../antes-y-ahora/README.md).
- **9-12-2026**: la BNE da los enlaces nuevos de sus cuatro registros: la BDH pasó a BNE Digital (1.3).
- **11-12-2026, 12:48**: a la BVPB, su formulario de copias, con 93 imágenes (1.2).
- **11-12-2026, 13:07**: recordatorio a todas las entidades del apartado 2 que no habían contestado, por el cauce de cada
  una, y consulta nueva al Catastro.
- **11-12-2026, 14:30**: la BNE lo confirma por correo (1.3); GRAFCAN y el Centro de Fotografía, no para uso comercial
  (al apartado 3); el CECAF manda el oficio de 2020 (sin modelo de autorización, con cita obligatoria) y el presupuesto
  tardará; la Autoridad Portuaria contestará el lunes 14-12. Lo apunta el chat.
- **11-12-2026, tarde**: bajadas y preparadas las 57 postales de los cuatro registros de la BNE
  (`../antes-y-ahora/entregas/B0/`). La prueba de los correos de la BNE la copiaron a la vez el chat y Code: se queda
  la del chat, con los mismos cinco correos (cotejados con el original).
- **12-12-2026, 10:58**: contesta la Real Sociedad Económica de Amigos del País de Tenerife, desde su archivo y
  biblioteca: está consultando la parte legal y mandará sus condiciones (apartado 2). No es una autorización: no se baja
  nada, y todavía no lleva prueba.
- **13-12-2026, 16:05**: contestado a la Real Sociedad Económica (gracias y el resumen de lo pedido). A las 17:45, el
  archivo entero, cotejado con el buzón, entidad por entidad: nadie más había contestado desde el 11-12.
- **14-12-2026, 08:28**: contesta Turismo de Tenerife (Marketing y Comunicación): antes de mandar el enlace con las
  fotos pide cuatro datos, para dejar constancia de las condiciones de cesión (apartado 2). No es una autorización
  todavía. A las 10:20, el buzón, mirado otra vez: nadie más ha escrito. Lo apunta el chat (Jerome, 10:13: «súbelo»).
- **14-12-2026, 11:10 y 14:15**: la BVPB toma nota de la solicitud de las 93 imágenes y las hará llegar en cuanto pueda
  (11:10). La Sección Archivo de la Autoridad Portuaria (14:15): tiene unas cuatrocientas imágenes antiguas del puerto
  de Los Cristianos y lo está viendo con sus responsables (apartado 2). Ninguna de las dos es una autorización nueva.
- **15-12-2026, 00:51**: contestados Turismo de Tenerife (los cuatro datos que pedía) y la Autoridad Portuaria (gracias;
  bastan unas pocas fotos). Jerome, a las 00:49: «sí, envía las respuestas». Lo apunta el chat.
- **15-12-2026, 10:00**: Turismo de Tenerife cede una selección de sus fotos de hoy, de distintos puntos de la isla y
  sin personas, con el crédito «Imagen cedida por Turismo de Tenerife»; antiguas no tiene. Pasa al apartado 1 (1.4). Su
  prueba no se copia aquí, porque sus correos van marcados «Documento Restringido»: está en el buzón y en la carpeta
  privada de Google Drive. Lo apunta el chat el 16-12, por la regla de Jerome del 4-12 y su sí del 16-12.
- **16-12-2026, 09:24**: regla nueva de Jerome para las pruebas con información privada: enteras, en la carpeta privada
  de Google Drive; aquí, solo lo que se puede publicar (apartado 0).
- **16-12-2026, 10:54**: la FEDAC autoriza a usar sus imágenes citando su origen, con el crédito «Archivo de Fotografía
  Histórica de Canarias. Cabildo de Gran Canaria. FEDAC». Pasa al apartado 1 (1.5), y su web sale del apartado 3. Su
  prueba no se copia aquí (su correo lleva un aviso legal de confidencialidad): está en el buzón y en la carpeta privada
  de Google Drive. A las 14:29, contestado (gracias, el crédito y cómo pedir más resolución). Lo apunta el chat.
