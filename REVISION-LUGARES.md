# Revisión de los 1144 lugares

**9 de diciembre de 2026.** Generado con `node tools/informe_lugares.js`.
Barre los 1144, no una muestra. Lo que no se puede comprobar desde aquí sale
contado y listado, no callado.

## 0 · El estado de cada área, de un vistazo

Lo primero, porque es lo que evita repetir trabajo. **Un área en «cerrado»
no se vuelve a pedir.** Cerrado no quiere decir perfecto: quiere decir que
la verificación se hizo, que se agotó lo que se podía comprobar y que el
techo está escrito. Un área cerrada con un dato deducido **está cerrada**:
el «deducida» es el resultado honesto, no una tarea pendiente.

| área | estado | qué hay |
|---|---|---|
| `orientacion_playa` | **cerrado** | verificadas abriendo la fuente 11 · heredadas por vecindad 1 · deduccion auditada 53 · escritas a mano antes 12 · total en la tabl |
| `calidad_del_agua` | **cerrado** | 46 fichas con aguaCalidad y su ano. El ano va en el dato para que se vea cuando caduca. |
| `bandera_azul` | **cerrado** | 11 fichas con blueFlag:true, cifra exacta comprobada contra la lista. |
| `red_titsa` | **cerrado** | 183 lineas, 6.263 referencias de parada sobre 2.514 marquesinas, trazados regenerados del GTFS. La parada mas lejos de su trazado, |
| `idiomas` | **cerrado** | Diez idiomas. auditar_idioma.js da 0 hallazgos en los diez sobre 1.705 textos de lugar y 544 de interfaz cada uno. 0 etiquetas sin |
| `asistente` | **cerrado** | 122 respuestas x 10 idiomas = 1220, todas alcanzables desde el buscador; ninguna en un solo idioma (CHAT_KB fuera, 12/10/2026). La |
| `mapa_sin_conexion` | **cerrado** | 76 controles en verde, 99,77 % de pixeles pintados con el estilo de la app, 12 teselas sin red. |
| `coordenadas` | abierto | 347 verificadas con su fuente · 797 sin mirar · 20 puestas a ojo · 15 redondas a proposito |
| `municipio_de_cada_ficha` | **cerrado** | Aqui NO se escriben las cifras: las cuenta `node tools/auditar_municipio.js` al ejecutarse, porque un numero escrito a mano se que |
| `lugares_en_el_mar` | **cerrado** | 0 fichas fuera de tierra que no sean puertos, marinas o charcos. |
| `avisos_aemet` | **cerrado** | tools/probar_avisos_aemet.py 24 de 24 con copias reales de AEMET (tools/pruebas/aemet/); tools/probar_avisos.js 75 de 75 en un nav |

**Lo único que queda por hacer está en el área abierta que queda:**

- **`coordenadas`** — Las que estan escritas con 3 decimales significativos o menos en los dos ejes, o sea puestas a ojo. El informe las cuenta y las lista una a una.

### Las 10 cerradas, con su techo escrito

**`orientacion_playa`** · 2026-09-08
- qué se hizo: Se buscaron fuentes publicadas para la orientacion de las 65 zonas de bano que no la tenian, y se auditaron una por una las que produjo un modelo de lenguaje.
- **el techo**: La orientacion de playa NO es un campo publicado en ninguna base de datos oficial espanola ni canaria. No es una suposicion: se comprobo abriendo cada fuente.
- fuentes que se abrieron y no sirven:
  - **surf-forecast.com** — SIRVE pero solo cubre rompientes: 26 spots en Tenerife, ~12 coinciden con puntos de bano. De ahi salen las 11 verificadas. Las playas abrigadas, que son las que la gente usa para banarse, no son spots de surf y no tienen ficha.
  - **AEMET prediccion de playas** — NO SIRVE. Sus campos son cielo, viento SOLO EN INTENSIDAD (sin rumbo), mar de fondo, temperatura, agua, UV y mareas. Comprobado abriendo la ficha de San Marcos (3802201).
  - **MITECO Guia de Playas** — NO SIRVE. Base completa del Estado, ~3.000 playas, nueve secciones y la orientacion no es ninguna.
  - **Catalogo Decreto 116/2018 (Canarias)** — El decreto fue ANULADO por el Tribunal Supremo. Todo lo que se apoyara en el ha perdido su base legal.
- método automático: PROBADO Y RECHAZADO. tools/orientacion_playa.py deduce ori del poligono de arena de OSM. Reproduce 7 de las 12 escritas a mano y el umbral, fijado antes de mirar, era 10. Segun ORDENorientaciones.md: «si sale que no, se para y la respuesta queda cerrada para siempre».
- auditoría: Las 4 filas que el modelo dijo tener respaldo en surf-forecast se abrieron una por una: las 4 dicen lo que decia. Se cazo un error real de 90 grados (playa-grande-abades, SE -> NE) y una contradiccion en el badWind de Poris, por la que badWind va vacio en las 65.
- resultado: verificadas abriendo la fuente 11 · heredadas por vecindad 1 · deduccion auditada 53 · escritas a mano antes 12 · total en la tabla 100
- precisión: El dato es fiable a +-45 grados, no mas. La verificacion con surf-forecast caza errores de 90 grados pero no distingue N de NW.
- lo único que quedó abierto de esta área:
  - playa-grande-abades: corregida de SE a NE, pero puede ser una playa distinta de la de Poris
  - benijo: la fuente da N y NW a la vez
  - piscina-gigantes: el modelo dijo W y luego NW; las dos caen dentro del +-45 de la fuente

**`calidad_del_agua`** · 2026-09-05
- fuente: Censo Nacional de Zonas de Aguas de Bano 2025, Servicio Canario de la Salud. 49 zonas en Tenerife.
- resultado: 46 fichas con aguaCalidad y su ano. El ano va en el dato para que se vea cuando caduca.

**`bandera_azul`** · 2026-08-31
- fuente: Galardones Bandera Azul 2026, Gobierno de Canarias. 11 en Tenerife.
- resultado: 11 fichas con blueFlag:true, cifra exacta comprobada contra la lista.

**`red_titsa`** · 2026-08-21
- fuente: GTFS oficial de TITSA (routes.txt, trips.txt, stop_times.txt) y CSV oficial de Metropolitano de Tenerife para el tranvia.
- resultado: 183 lineas, 6.263 referencias de parada sobre 2.514 marquesinas, trazados regenerados del GTFS. La parada mas lejos de su trazado, a menos de 200 m.

**`idiomas`** · 2026-09-21
- resultado: Diez idiomas. auditar_idioma.js da 0 hallazgos en los diez sobre 1.705 textos de lugar y 544 de interfaz cada uno. 0 etiquetas sin traducir ni declarar. 0 textos que se queden en el idioma de arranque.

**`asistente`** · 2026-10-12
- resultado: 122 respuestas x 10 idiomas = 1220, todas alcanzables desde el buscador; ninguna en un solo idioma (CHAT_KB fuera, 12/10/2026). La 122, app-23, es «ordena mis favoritos por distancia», que exc-03 prometia y desde el 12/10/2026 el asistente hace de verdad.

**`mapa_sin_conexion`** · 2026-09-12
- resultado: 76 controles en verde, 99,77 % de pixeles pintados con el estilo de la app, 12 teselas sin red.

**`municipio_de_cada_ficha`** · 2026-09-28
- qué se hizo: Point-in-polygon de cada ficha contra el poligono municipal del Cabildo (tools/datos/municipios-tenerife-2015.shp.zip), no contra las paradas de alrededor.
- **el techo**: El poligono municipal del Cabildo YA ESTA en el repositorio (tools/datos/municipios-tenerife-2015.shp.zip, entregado el 27 de septiembre). La comprobacion es point-in-polygon exacto, no una aproximacion. Calibrado contra las 2.514 paradas de TITSA: coincide en 2.514, el 100,00 %. La unica trampa del fichero es que el anillo de La Laguna envuelve a Tegueste sin recortarle el hueco; se resuelve con «si un punto cae en varios, gana el mas pequeño», que es lo que pasa siempre con un enclave. Lo que el poligono NO puede decidir: las fichas que nombran una ZONA de varios municipios («Las Americas», «Teno»). Esas se cuentan y se listan aparte, sin pasar ni fallar.
- resultado: Aqui NO se escriben las cifras: las cuenta `node tools/auditar_municipio.js` al ejecutarse, porque un numero escrito a mano se queda viejo al dia siguiente.

**`lugares_en_el_mar`** · 2026-09-26
- qué se hizo: Las 6 fichas que caian fuera de tierra se cerraron una a una. Cuatro con una coordenada de fuente (Wikidata, Wikipedia, la ficha oficial de la playa, el propio OSM del repositorio), una por la regla de aparcamientos y una -whale-watching- exenta por id con su motivo escrito. De paso, puerto-colon-adeje estaba 150 m en mar abierto, no en la darsena, y la exencion por categoria lo tapaba: movido al punto de la marina en OSM.
- **el techo**: Overpass sigue cerrado desde aqui. El extracto OSM del repositorio es a z14 y NO lo trae todo: dio 0 faros en toda la isla y la Farola SI esta en OSM (way 193798986). Un 0 en el extracto significa «no lo trae», nunca «no existe». Los POIs que en OSM son una via o un poligono llegan aqui como un punto de rotulo, asi que la distancia a ese punto no es la distancia al sitio.
- resultado: 0 fichas fuera de tierra que no sean puertos, marinas o charcos.
- lo único que quedó abierto de esta área:
  - puertito-poris-abona: 241 m mar adentro. Exento por categoria, pero un embarcadero pequeño no tiene una darsena de 241 m. En 600 m no hay ningun muelle, marina ni puerto en el extracto. Hace falta Overpass o la coordenada publicada.
  - faro-santa-cruz-puerto: cuando haya Overpass, leer el way 193798986 de OSM y usar su geometria en vez del empuje de 15 m.

**`avisos_aemet`** · 2026-10-12
- fuente: AEMET, Plan Meteoalerta. Canal sin clave de la isla de Tenerife: https://www.aemet.es/documentos_d/eltiempo/prediccion/avisos/rss/CAP_AFAP6596_RSS.xml (listado en https://www.aemet.es/es/rss_info/avisos/coo). Formato: anexo 3, METEOALERTA_ANX3_CAP.pdf (31-may-2022). Zonas de Tenerife: 659601 Norte, 659602 Area metropolitana, 659603 Este, sur y oeste; con C al final, su costa.
- qué se hizo: La pildora de avisos llevaba meses sin salir: pedia desde el navegador la prevision de Santa Cruz (localidad_38038.xml), que no son avisos, y aemet.es no deja que otra web lea sus ficheros (sin CORS). Ahora .github/workflows/avisos-aemet.yml baja cada hora el canal oficial de la isla y la app lee datos/avisos-aemet.json de su propio dominio.
- **el techo**: AEMET da el texto de cada aviso solo en castellano y en ingles: en los otros ocho idiomas se traducen nivel, fenomeno, parametro, zona y horas por su codigo, y el texto oficial sale en castellano y lo dice. GitHub no lanza los cron a su hora: la comprobacion es mas o menos cada hora, no exacta; a las 6 horas sin comprobar la app lo dice y manda a aemet.es.
- resultado: tools/probar_avisos_aemet.py 24 de 24 con copias reales de AEMET (tools/pruebas/aemet/); tools/probar_avisos.js 75 de 75 en un navegador, en los diez idiomas; cinco fallos metidos a proposito, los cinco en rojo.

## 0 · Lo verificado, separado de lo que no

Esto es lo primero porque es lo que faltaba. Antes se comprobaba un sitio y
la comprobación no se guardaba en ninguna parte: se quedaba en los mensajes
y en los commits. El siguiente control volvía a sacarlo en la lista, y
parecía que todo fallaba siempre.

| | fichas |
|---|---|
| **Coordenada verificada**, con su fuente apuntada en `datos/verificado.json` | **347** |
| Coordenada nunca comprobada por nadie | **797** |

**Lo que no está verificado no es que esté mal: es que nadie lo ha mirado
todavía.** Son dos cosas distintas y este informe no las mezcla.

De dónde viene cada una:

| id | fecha | de dónde sale |
|---|---|---|
| `abama` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `acc-piscina-jover` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `acc-playa-duque` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `acc-playa-fanabe` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `acc-playa-las-vistas` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `acc-playa-los-cristianos` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `acc-playa-poris` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `acc-playa-teresitas` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `acc-playa-torviscas` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `acc-playa-troya` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `alcala` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `almaciga` | 2026-09-01 | Cuatro playas vuelven a su sitio, y sus satélites con ellas |
| `ar-la-quebrada` | 2026-09-25 | Parche municipios-bloque1-B (sha256 cf3094e6...). Tenerife ON (Cabildo de Tenerife), ficha oficial del area recreativa: enlace de acceso 28.532069688519, -16.300710533935. Acceso por el Camino de El Batan (TF-143), km 0,4, Cruce El Moquinal. Se mueve 4.068 m desde el punto viejo, que caia en un barrio de La Laguna. |
| `ar-las-lajas` | 2026-09-28 | Cabildo de Tenerife, Tenerife ON, enlace «Acceso» de la ficha del area recreativa: tenerifeon.es/equipamientos/area-recreativa/las-lajas. Aportada por Jerome el 28 de septiembre de 2026. |
| `bano-valleseco-bloque` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Baño 2025 (nombre oficial y calidad del agua) · Google Places (coordenada)  [playastenerife.json · altas] |
| `benijo` | 2026-09-01 | Cuatro playas vuelven a su sitio, y sus satélites con ellas |
| `bici-puerto-pico-ingles` | 2026-10-11 | La subida acaba en el Mirador Pico del Inglés: el mismo punto oficial de Turismo de Tenerife (UTM huso 28 X 376352 Y 3156846 -> 28.5325194, -16.2637869). Aportada por Jerome el 11 de octubre de 2026. |
| `bollullo` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `boxeo-camacho-laguna` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 26-11-2026 (28.4476084, -16.2986208; «Dirección cercana: …, Av. Taco, 170, 38108 La Laguna») |
| `boxeo-fighters-laguna` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 26-11-2026 (28.4477611, -16.2976015; «Dirección cercana: The Fighters club, C. París, 2, 4, 38108 La Laguna») |
| `boxeo-genio-realejos` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.3980126, -16.5778143; «Dirección cercana: Genio Team, C. la Longuera, 39, 38418 Longuera») |
| `boxeo-gioboxe-sct` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 26-11-2026 (28.4497418, -16.2878450; «Dirección cercana: …, C. Los Arcangeles, 18, 38010 Santa Cruz de Tenerife») |
| `boxeo-kerchak-sanmiguel` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.0444844, -16.6363847; «Dirección cercana: KERCHAK FIGHTERS TEAM, C. Nuestra Señora del Rosario, 2, C, 38639 Oroteanda Baja») |
| `boxeo-kratos-realejos` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.3965300, -16.5771628; «Cerca de Estadio de Atletismo Iván R. Ramallo, Los Realejos»; «Dirección cercana: Kratos Gym, C. República Dominicana, 38418 Los Realejos») |
| `boxeo-laesquina-arona` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.0791203, -16.6825542; «Dirección cercana: LA ESQUINA BOXING, C. Grama, 2, Loc 2, 38627 La Camella») |
| `boxeo-lagunajab-laguna` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 26-11-2026 (28.4861573, -16.3178546; «Dirección cercana: C. San Juan, 45D, 38204 La Laguna») |
| `boxeo-numa-guiaisora` | 2026-11-28 | Marcador de Jerome en Google Maps, captura del 28-11-2026 (28.1808576, -16.8182679; «Dirección cercana: Boxing Numa Club, C. Isla de Gran Canaria, 24b, 38687 Playa San Juan»); el nombre, el de su web (numaboxing.com: «Numa Boxing Club»), y de alias el de Google |
| `boxeo-oyateam-sct` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 26-11-2026 (28.4560860, -16.2840235; «Dirección cercana: Escuela de boxeo OYA TEAM, Av. Príncipes de España, 10, 38010 Santa Cruz de Tenerife») |
| `boxeo-povedano-arona` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.0599860, -16.7270537; «Junto a Estadio Antonio Domínguez Alfonso, Arona»; «Dirección cercana: …, Av. Arquitecto Gómez Cuesta, 17, 38660 Arona») |
| `boxeo-powerkick-candelaria` | 2026-11-29 | Marcador de Jerome en Google Maps, captura del 29-11-2026 (28.3589460, -16.3678999; «Dirección cercana: …, C. la Piscina, 13, 38530 Candelaria») |
| `boxeo-proteam-tacoronte` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.4838873, -16.4109155; «Dirección cercana: …, Ctra. Gral. Tejina-Tacoronte, 56B, 38350 Tacoronte») |
| `boxeo-richikb-sct` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 26-11-2026 (28.4663835, -16.2612566; «Dirección cercana: …, C. Ramón y Cajal, 51, 38004 Santa Cruz de Tenerife») |
| `boxeo-teamsamuel-granadilla` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.0583285, -16.5856768; «Dirección cercana: …, C. la Pastilla, 38611») |
| `calistenia-abrigos-granadilla` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Calle La Gaviota, s/n, 38618 Granadilla de Abona, referencia «Los Abrigos» (28.03109349, -16.59269149; dado de alta el 02-11-2023); en OpenStreetMap, a 9 m de una pista deportiva. que.es (20-02-2019): un circuito de workout y un parque de calistenia en Los Abrigos, junto al polideportivo |
| `calistenia-alcala-guiaisora` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Paseo Maritimo Gabriel Escarrer, 3, 38686 Guía de Isora, referencia «Alcala» (28.20258474, -16.83228601; dado de alta el 24-10-2023), y en la misma dirección, a 20 m, una fila «Gimnasio al aire libre»; en OpenStreetMap, a 5 m de «Street Workout Alcalá» (una zona de ejercicio al aire libre) y a 7 m de un parque, junto al Paseo Marítimo Gabriel Escarrer (55 m) |
| `calistenia-arenales-arona` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Calle Arenales, s/n, 38650 Arona (28.06036646, -16.72409066; dado de alta el 24-10-2023); en OpenStreetMap cae dentro de un parque, a 48 m de la calle Arenales |
| `calistenia-caleta-garachico` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Calle Islas Canarias, 6, 38460, referencia «La Caleta» (28.37222055, -16.79154285; dado de alta el 23-10-2023). El fichero la pone en Los Silos, pero el punto cae en Garachico por el polígono del municipio (La Caleta de Interián está repartida entre los dos), y otra fila del mismo fichero, «Gimnasio aire libre», Avenida Daute, referencia «La Caleta de Interian», en Garachico, está a 8 m (28.37225528, -16.79161842; dada de alta el 27-09-2024). Y calisthenics-parks.com (el sitio 19423, «Calisthenics Park Garachico», Calle Sabino Berthelot 10, 38460 Garachico): barras de dominadas, paralelas, espaldera, barras bajas y anillas. En OpenStreetMap, a 23 m de un parque sin nombre, a 28 m de la calle Islas Canarias y a 44 m de la calle Sabino Berthelot |
| `calistenia-calvario-santaursula` | 2026-12-01 | Marcador de Jerome en Google Maps, captura del 01-12-2026 (28.4230077, -16.5000738; «Dirección cercana: Calistenia El Calvario, C. el Tamganillo, 11, 38390 Sta Úrsula»; el «Cerca de…» nombra un negocio y no se copia); no está en el fichero del Cabildo; en OpenStreetMap, a 5 m de una pista deportiva, a 66 m de la calle el Tanganillo y a 81 m del Terrero de El Calvario |
| `calistenia-elmolino-icod` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Calle Antonio Perez Diaz, 22, 38430 Icod de los Vinos (28.37492489, -16.71196255; dado de alta el 23-10-2023); y calisthenics-parks.com (el sitio 3263, «Icod de los Vinos - Calisthenics Station - Estadio el Molino», Camino Las Charnecas 9, San Felipe): barras de dominadas, paralelas y espaldera. En OpenStreetMap, a 5 m de una pista, a 37 m del Pabellón Municipal José Leonardo Rodríguez García y a 62 m del Estadio el Molino |
| `calistenia-elpaso-laguna` | 2026-11-30 | Marcador de Jerome en Google Maps, captura del 30-11-2026 (28.4556818, -16.3029646; «Dirección cercana: Parque de barras calistenia El Paso, Av. el Paso, 56, 38108 La Laguna»); no está en el fichero del Cabildo ni en OpenStreetMap; en OpenStreetMap, el marcador cae dentro de un parque |
| `calistenia-hoyamachado-tacoronte` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Parque Hoya Machado, s/n, 38350 Tacoronte (28.48001205, -16.41423084; dado de alta el 23-10-2023); en OpenStreetMap cae dentro de un parque, y el «Parque urbano deportivo Hoya Machado» está a 35 m |
| `calistenia-iberoamericana-orotava` | 2026-12-01 | Marcador de Jerome en Google Maps, captura del 01-12-2026 (28.3937228, -16.5244085; «Cerca de CEIP San Agustín, La Orotava»; la «Dirección cercana» no nombra el parque y no se copia); no está en el fichero del Cabildo; en OpenStreetMap cae dentro de un parque sin nombre, a 49 m de una pista, a 66 m de la Avenida de la Comunidad Iberoamericana y a 80 m del CEIP San Agustín |
| `calistenia-lapalmita-guimar` | 2026-12-02 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Parque La Palmita, s/n, 38500 Güímar (28.3089272, -16.38766085; dado de alta el 24-10-2023), y a 50 m otra fila del mismo parque, «Parque La Palmita», Camino La Planta (dada de alta el 27-09-2024); y calisthenics-parks.com (el sitio 781, «Güimar - Outdoor Gym - Tenerife», diseminado Hoya del Cerco, 6, 38500 Güímar; Hoya del Cerco, en GeoNames, a unos 230 m): una barra alta y espaldera, en un parque infantil. En OpenStreetMap, a 57 m del Parque Recreativo La Palmita y a 117 m de la Carretera del Puertito |
| `calistenia-lasabiertas-icod` | 2026-12-02 | Marcador de Jerome en Google Maps, captura del 02-12-2026 (28.3412330, -16.7296166; «Junto a Ermita de Nuestra Señora del Carmen, Icod de los Vinos»; «Dirección cercana: Espacio de Ocio y Deporte Las Abiertas, Caserio las Abiertas, 7, 38439 Icod de los Vinos»). No está en el fichero del Cabildo ni en calisthenics-parks.com: entra con el marcador de Jerome, que lo mete (02-12, hacia las 09:35; se le dijo que en la vista de la calle de su captura solo se veía el parque infantil). En OpenStreetMap, el caserío Las Abiertas a 118 m, una escuela a 123 m y una pista a 132 m |
| `calistenia-lascanteras-buenavista` | 2026-12-02 | Marcador de Jerome en Google Maps, captura del 02-12-2026 (28.3665979, -16.8367986; el «Cerca de…» nombra un restaurante y no se copia; «Dirección cercana: Parque biosaludable Las Canteras, C. Trans. San Juan de Taco, 1, 38480 Buenavista del Nte.»). No está en el fichero del Cabildo ni en calisthenics-parks.com: entra con el marcador de Jerome, que lo mete (02-12, hacia las 09:35; en la vista de la calle de su captura se ven barras). En OpenStreetMap, a 30 m de la calle Doña Clotilde, a 59 m de la calle San Juan de Taco y a 66 m de un parque sin nombre; el barrio, Las Canteras (a 194 m) |
| `calistenia-lasindias-sct` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Parque Las Indias, s/n, 38008 Santa Cruz de Tenerife (28.46802532, -16.27185945; dado de alta el 23-10-2023) |
| `calistenia-lasrosas-arona` | 2026-12-01 | Marcador de Jerome en Google Maps, captura del 01-12-2026 (28.0199253, -16.6541456; «Junto a Parque Urbano de las Rosas Calistenia, Arona»; «Dirección cercana: Parque Urbano de las Rosas Calistenia, C. Cefeo, 4, 38631 Arona»); no está en el fichero del Cabildo; en OpenStreetMap, el marcador cae dentro de un parque. El Ayuntamiento inauguró el parque urbano de Las Rosas el 18-03-2022, con un sector de actividad física con calistenia (Diario de Avisos, «Cuatro parques en uno en Las Rosas», 03-2022; El Día) |
| `calistenia-lasrosas-rosario` | 2026-11-30 | Marcador de Jerome en Google Maps, captura del 30-11-2026 (28.4395461, -16.3702961; «Cerca de Centro integral de Formación y Empleo Lomo Pelado, La Esperanza»; «Dirección cercana: Parque Juvenil de Las Rosas, Calle Ronda, 6, 38290 La Esperanza»); no está en el fichero del Cabildo; en OpenStreetMap, el marcador cae dentro de una zona de juegos |
| `calistenia-losroques-fasnia` | 2026-12-02 | Marcador de Jerome en Google Maps, captura del 02-12-2026 (28.2219844, -16.4148318; el «Cerca de…» nombra una cafetería y restaurante y no se copia; «Dirección cercana: Parque de calistenia, Av. Los Roques, 38570 Fasnia»). No está en calisthenics-parks.com; en el fichero del Cabildo, a 14 m, la fila «Polideportivo Los Roques» (Urbanización Los Roques, s/n, 38570 Fasnia; dada de alta el 27-09-2024), que no dice qué hay. Entra con el marcador de Jerome, que lo mete (02-12, hacia las 21:41). En OpenStreetMap, a 8 m de una pista sin nombre y a 27 m de la Avenida Los Roques; el caserío, Los Roques (a 217 m) |
| `calistenia-madronal-adeje` | 2026-12-01 | Marcador de Jerome en Google Maps, captura del 01-12-2026 (28.0956571, -16.7247685; «Dirección cercana: Calistenia El Madroñal, Av. Kurt Konrad Mayer, 33, 38670 Costa Adeje»); no está en el fichero del Cabildo; en OpenStreetMap, el marcador queda a 18 m de una pista deportiva y a 25 m de la calle El Sauce |
| `calistenia-medano-granadilla` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Plaza de Galicia, s/n, 38612 Granadilla de Abona, referencia «El Medano» (28.04631515, -16.53601192; dado de alta el 24-10-2023); en OpenStreetMap cae dentro de un parque con zona de juegos, a 25 m del punto de la plaza de Galicia. El Ayuntamiento lo anunció en 2021 (Tenerife Weekly, 24-10-2021: un parque de calistenia en la plaza Galicia) |
| `calistenia-nateros-matanza` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Calle San Cristobal, s/n, 38379 La Matanza, referencia «Los Nateros» (28.4429778, -16.44120564; dado de alta el 24-10-2023); en OpenStreetMap, a 7 m de la calle San Cristóbal y a 11 m del «Circuito de Jogging Los Nateros» |
| `calistenia-nazareno-realejos` | 2026-12-01 | Marcador de Jerome en Google Maps, captura del 01-12-2026 (28.3798197, -16.5831451; «Cerca de Ayuntamiento de Los Realejos, Los Realejos»; «Dirección cercana: Calistenia El Nazareno, C. Reyes Catolicos, 3, 38410 Los Realejos»); no está en el fichero del Cabildo; el texto de mayo de la app (el de deporte-realejos-street-workout) ya decía que Los Realejos tiene parques «en El Nazareno»; en OpenStreetMap, a 22 m de la calle Reyes Católicos y del Paseo las Pasteleras, y a 58 m de la Avenida de Los Remedios |
| `calistenia-palmeras-santaursula` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Avenida Las Palmeras, s/n, 38390 Santa Úrsula (28.42708063, -16.49122554; dado de alta el 23-10-2023); en OpenStreetMap cae dentro de una zona deportiva, a 25 m de la avenida; calisthenics-parks.com tiene un sitio de ejercicio en la Avenida Las Palmeras de Santa Úrsula |
| `calistenia-pinar-victoria` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Calle Domingo Salazar, s/n, 38380 La Victoria (28.43231667, -16.473231; dado de alta el 23-10-2023); en OpenStreetMap cae dentro de un parque, a 87 m de una zona de juegos y a 190 m del Complejo Deportivo El Pinar; calisthenics-parks.com pone sus dos sitios de La Victoria de Acentejo en la calle Domingo Salazar, uno con el nombre de «Parque el pinar» |
| `calistenia-playaarena-santiagoteide` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Calle Lajial, s/n, 38683, referencia «Puerto de Santiago» (28.232415, -16.83829426; dado de alta el 24-10-2023). El fichero la pone en Guía de Isora, pero el punto cae en Santiago del Teide por el polígono del municipio. Y calisthenics-parks.com (el sitio 5746, «Santiago del Teide - Parque Calistenia - Calle Leonardo Torriani», Calle Leonardo Torriani 2, Playa de la Arena): barras de dominadas, paralelas, escalera horizontal y espaldera. En OpenStreetMap, a 14 m de un parque sin nombre, a 23 m de una pista, a 29 m de la calle el Lajial y a 40 m de la calle Leonardo Torriani; el barrio, Playa de la Arena |
| `calistenia-playasanjuan-guiaisora` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Calle Marejadilla, s/n, 38687 Guía de Isora, referencia «Playa San Juan» (28.18285604, -16.82005947; dado de alta el 24-10-2023); y calisthenics-parks.com (el sitio 17882, «Outdoor gym Boardwalk San Juan», Calle Marejadilla 14, 38687 Guía de Isora): barras de dominadas, paralelas, escalera horizontal, espaldera, barras bajas y bancos. En OpenStreetMap, a 40 m de la calle Marejadilla y a 46 m de un parque |
| `calistenia-puertito-guimar` | 2026-12-02 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Rambla de Los Pescadores, s/n, 38508 Güímar, referencia «Puertito de Guimar» (28.29194893, -16.37852375; dado de alta el 24-10-2023); y calisthenics-parks.com (el sitio 2386, «Puertito de Güímar - Calisthenics Park - Kenguru.PRO», Urbanización Las Palmeras 3, Puertito de Güímar): barras de dominadas, paralelas y espaldera. En OpenStreetMap, a 19 m del parque Rambla de los Pescadores y a 36 m de la Urbanización Las Palmeras; el pueblo, Puertito de Güímar (a 624 m) |
| `calistenia-puerto-sanmiguel` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», zona Puerto de San Miguel, s/n, 38639, referencia «Amarilla Golf» (28.02197436, -16.61147499; dado de alta el 02-11-2023). El fichero lo pone en Arona, pero el punto cae en San Miguel de Abona (por el polígono del municipio); en OpenStreetMap, junto al paseo de la costa |
| `calistenia-puertosantiago-santiagoteide` | 2026-12-02 | Marcador de Jerome en Google Maps, captura del 02-12-2026 (28.2386704, -16.8392213; el «Cerca de…» nombra un supermercado y no se copia; «Dirección cercana: Plaza de calistenia, Av. Quinto Centenario, 66, 38683 Santiago del Teide»); y calisthenics-parks.com (el sitio 31300, «Parque Calistenia Santiago Del Teide», Rotonda Pescadora, 38683 Santiago del Teide): barras de dominadas, paralelas, escalera horizontal y espaldera. No está en el fichero del Cabildo (su fila de Puerto de Santiago, la de Playa de la Arena, está a 701 m). En OpenStreetMap, a 9 m de un parque sin nombre, a 57 m de la Avenida Quinto Centenario y a 61 m de la Rotonda Pescadora; el barrio, Puerto Santiago (a 177 m) |
| `calistenia-realejobajo-realejos` | 2026-12-01 | Marcador de Jerome en Google Maps, captura del 01-12-2026 (28.3848830, -16.5896589; «Dirección cercana: Parque de Perros, Cam. de Icod el Alto, 1, 38419 Los Realejos»; el «Cerca de…» nombra un espacio que no consta como público y no se copia); y calisthenics-parks.com (el sitio 32569, «Parque de Perros», Camino de Icod el Alto, 1): barra de dominadas, paralelas y escalera horizontal de dos alturas, con fotos de marzo de 2026. No está en el fichero del Cabildo; en OpenStreetMap, a 12 m del borde de un parque sin nombre, a 31 m de una zona de juegos y a 67 m del Camino de Icod el Alto; el barrio, Realejo Bajo |
| `calistenia-santabarbara-icod` | 2026-12-02 | Marcador de Jerome en Google Maps, captura del 02-12-2026 (28.3716862, -16.6902518; «Cerca de Iglesia de Santa Bárbara, Icod de los Vinos»; «Dirección cercana: Parque de calistenia, C. Pérez Rijo, 9, 38434 Icod de los Vinos»). No está en el fichero del Cabildo ni en calisthenics-parks.com: entra con el marcador de Jerome, que lo mete (02-12, hacia las 09:35). En OpenStreetMap, a 19 m de la calle Pérez Rijo, a 27 m de una pista y a 52 m del Polideportivo Santa Bárbara; el barrio, Santa Bárbara (a 298 m) |
| `calistenia-taco-laguna` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Calle El Cristo, 26, 38108 La Laguna, referencia «Parque Las Torres de Taco» (28.45413962, -16.29473149; dado de alta el 23-10-2023); en OpenStreetMap cae dentro del parque. El Ayuntamiento lo inauguró en julio de 2023 en el Complejo Deportivo Parque Las Torres de Taco (Diario de Avisos: «La Laguna inaugura un parque de calistenia en el complejo deportivo de Taco»). El marcador de Jerome en Google Maps, captura del 30-11-2026 (28.4534106, -16.2948928; «Dirección cercana: Compejo Deportivo Parque Las Torres, 38108 La Laguna») queda a 83 m, en una pista del complejo |
| `calistenia-taoro-puertocruz` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Camino La Sortija, s/n, 38400 Puerto de la Cruz, referencia «Parque Taoro» (28.40997816, -16.54774634; dado de alta el 23-10-2023); en OpenStreetMap cae dentro de un parque, a 28 m del Camino de las Sortijas y a 47 m del parque canino Taoro Can |
| `calistenia-toscal-realejos` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Gimnasio al aire libre», Calle Ecuador, s/n, 38418 Los Realejos (28.3962815, -16.57369141; dado de alta el 23-10-2023); y calisthenics-parks.com (el sitio 13473, «Outdoor gym - Los Realejos», calle Los Potreros, 38417): barras de dominadas, paralelas, escalera horizontal, espaldera y barras bajas. En OpenStreetMap, el punto cae dentro de un parque, en el cruce de la calle Ecuador (26 m) con la calle Los Potreros (24 m); el barrio, Toscal-Longuera |
| `calistenia-zamorano-tegueste` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Carretera General TF-13, s/n, 38280 Tegueste (28.52061381, -16.33515593; dado de alta el 23-10-2023); en OpenStreetMap cae dentro de un parque, junto a la carretera de La Laguna a Punta del Hidalgo |
| `camping-las-lajas` | 2026-09-28 | Cabildo de Tenerife, Tenerife ON, enlace «Acceso» de la ficha de la zona de acampada: tenerifeon.es/equipamientos/zona-de-acampada/las-lajas. Aportada por Jerome el 28 de septiembre de 2026. |
| `castillo-san-miguel-garachico` | 2026-10-17 | OSM area/195580026 «Castillo de San Miguel» (fort), a 0 m. Sin fuente oficial: con el OK de Jerome, que vive en la isla y conoce el sitio («vivo aquí y conozco estos lugares», 17/10/2026)  [datos/entregas/lanzamiento-lugares.json, pendiente_de_jerome] |
| `charco-abrigos` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `charco-archile` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `charco-chochos` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `charco-diablo` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `charco-don-gabino` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `charco-faro-buenavista` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `charco-golete` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `charco-gomero` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `charco-laja` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `charco-laja-bajamar` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `charco-roque` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `charco-verde-guancha` | 2026-09-21 | El Dia + duenno del proyecto: 28°24'00"N 16°39'32"W. Municipio contrastado con las paradas de TITSA (4 de las 6 mas cercanas son de La Guancha, la mas proxima «Santa Catalina») |
| `charco-viento` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `convento-san-francisco-garachico` | 2026-11-22 | Catastro (ovc.catastro.meh.es, 22-11-2026): el punto cae en la parcela 7297128CS2379N, «GL San Francisco 4», edificio público, la del convento (la de antes caía en la de al lado, «CL Esteban de Ponte 11»); el punto, de OpenStreetMap |
| `cueva-santo-hermano-pedro` | 2026-10-17 | OSM node/313038499 «Cueva del Santo Hermano Pedro» (cave_entrance); Turismo de Tenerife, ficha de la cueva: «TF-643, 38600 Granadilla», cerca del aeropuerto  [datos/entregas/lanzamiento-lugares.json] |
| `cueva-viento` | 2026-09-27 | OSM del repositorio: «Cueva del Viento Centro de Visitantes» (attraction), a 2 m de la coordenada redonda anterior. Elemento unico con ese nombre en el extracto. |
| `deporte-candelaria-paseo` | 2026-12-02 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Avenida Maritima, s/n, 38530 Candelaria, referencia «La Hornilla» (28.36029866, -16.36727911; dado de alta el 24-10-2023); y calisthenics-parks.com (el sitio 2991, «Candelaria - Street Workout Park - Kenguru.PRO», Avenida Marítima, 38530 Candelaria, junto al puerto): barras de dominadas, paralelas y espaldera. El texto de mayo de la app ya hablaba de una zona de calistenia en el paseo marítimo de Candelaria; su punto (28.3589, -16.3695), a 267 m, en el pueblo, no tenía fuente. En OpenStreetMap, a 20 m de la Avenida Marítima, a 38 m de la Playa de la Hornilla, a 96 m de la Piscina Municipal Nadador Juan Pérez Cruz y a 168 m del Puerto Deportivo La Galera |
| `deporte-orotava-parque` | 2026-09-27 | OSM del repositorio: «Complejo Deportivo El Mayorazgo» (sports_centre), a 1 m del pin redondo: el punto ya estaba encima, lo que faltaba eran los decimales. Es el complejo deportivo municipal de La Orotava. |
| `deporte-parque-granja` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Parque La Granja, s/n, 38007 Santa Cruz de Tenerife (28.46235418, -16.2655509; dado de alta el 23-10-2023). El marcador de Jerome en Google Maps, captura del 30-11-2026 (28.4623310, -16.2655129) queda a 4 m; el punto que tenía la ficha (28.4631, -16.2653, de mayo, sin fuente), a 86 m |
| `deporte-puerto-cruz-piscina` | 2026-12-01 | Marcador de Jerome en Google Maps, captura del 01-12-2026 (28.4179513, -16.5416852; «Cerca de Playa Martiánez, Puerto de la Cruz»; «Dirección cercana: Parque de Calistenia "Playa Martianez", Av. de Cristobal Colón, 18A, 38400 Puerto de la Cruz»); y calisthenics-parks.com (el sitio 31354, «Paseo Marítimo de Cristobal Colon», Avenida de Cristóbal Colón 22, 38400 Puerto de la Cruz): barras de dominadas y paralelas. No está en el fichero del Cabildo; en OpenStreetMap, a 48 m de la Playa Martiánez y a 58 m de la Avenida Cristóbal Colón |
| `deporte-realejos-street-workout` | 2026-12-01 | Marcador de Jerome en Google Maps, captura del 01-12-2026 (28.3891738, -16.5632197; «Dirección cercana: Street Workout Los Realejos, C. los Afligidos, 121, 38419 Los Realejos»; el «Cerca de…» nombra una finca que no consta como sitio público y no se copia); no está en el fichero del Cabildo; el texto de mayo de la app hablaba de un parque de calistenia en ese barrio (lo llamaba «La Montaña»); en OpenStreetMap, a 16 m de un parque sin nombre, a 23 m de la calle Barbuzano y a 24 m de la calle Los Afligidos; el barrio, La Montañeta (a 174 m) |
| `deporte-san-isidro-zona` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Avenida Santa Cruz, 32, 38611 Granadilla de Abona, referencia «San Isidro» (28.08151372, -16.56141722; dado de alta el 24-10-2023); en OpenStreetMap, a 13 m del paseo de Cha Joaquina. El Ayuntamiento lo anunció en 2021 en el parque Cha Joaquina (Tenerife Weekly, 24-10-2021). El punto que tenía la ficha (28.0815, -16.5614, de mayo, sin fuente) quedaba a 2 m |
| `deporte-sc-plaza-espana` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Avenida Marítima, s/n, 38003 Santa Cruz de Tenerife, referencia «Plaza Cabildo de Tenerife» (28.46597559, -16.24628699; dado de alta el 23-10-2023). El punto que tenía la ficha (28.4674, -16.2502, de mayo, sin fuente) quedaba a 414 m |
| `deporte-valle-san-lorenzo-kenguru` | 2026-12-01 | Cabildo de Tenerife, datos abiertos: «Centros deportivos y de ocio en Tenerife» (CC BY; el portal lo da actualizado el 31-05-2026; leído el 01-12-2026): «Parque calistenia», Zona Recreativa El Almendro, s/n, 38626 Arona, referencia «Valle San Lorenzo» (28.09103436, -16.64902071; dado de alta el 24-10-2023); en OpenStreetMap cae dentro de un parque, a 28 m del punto del parque El Almendro. El punto que tenía la ficha (28.091, -16.649, de mayo, sin fuente) quedaba a 4 m |
| `el-duque` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `el-medano` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `el-pris` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `ermita-san-telmo` | 2026-09-26 | Wikidata Q2220075 (Ermita de San Telmo): 28.417550,-16.545617 = 28°25′03.18″N 16°32′44.22″O. En tierra, a 18,0 m del borde, asi que se usa tal cual sin empujar. Se mueve 155 m al este del pin viejo, que estaba 18,6 m mar adentro. CONTROL DE SENSATEZ: pasa la primera condicion -a 90 m de la «Playa de San Telmo» del extracto, limite 150- y NO se pudo evaluar la segunda como estaba escrita: el «Paseo de San Telmo» no esta en el extracto como via, sino como UN PUNTO de rotulo, y a ese punto hay 218 m. Un paseo maritimo reducido a un punto no dice a que distancia esta su recorrido. Lo que si hay al lado del punto: una zona peatonal a 31 m y la «Avenida Cristobal Colon» a 98 m, que son ese mismo paseo. |
| `escal-guaria` | 2026-09-28 | theCrag.com, escuela «Guaria»: ubicacion central de las paredes, dentro del Monumento Natural de la Montana de Tejina. Aportada por Jerome el 28 de septiembre de 2026 junto con el aparcamiento de Acojeja (28.196091,-16.763203) y el inicio del sendero (28.197601,-16.760102). |
| `fanabe` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `faro-santa-cruz-puerto` | 2026-09-26 | Wikidata Q5966669 (La Farola del Mar): 28.469439,-16.245831 = 28°28′09.98″N 16°14′44.99″O. La misma ficha da el elemento de OSM: way 193798986. Esa coordenada cae en el AGUA contra la capa earth a z14 -7,6 m del borde-, asi que se aplico la regla del dueño: empujar hasta 5 m tierra adentro sin moverse mas de 15. Dentro de esos 15 m el mejor margen alcanzable es 4,78 m, y se alcanza justo en el tope: 15,00 m de empuje. El resultado esta en tierra con 4,78 m de margen, a 15 m de la coordenada de Wikidata y a 4,7 m del pin anterior (que salia de la lista de Wikipedia). Las tres referencias -Wikidata, Wikipedia y la foto de Commons- difieren hasta 30 m entre si, asi que el empuje cae dentro de la incertidumbre del propio dato. CUANDO HAYA OVERPASS: leer el way 193798986 y usar su geometria. |
| `funcional-coliseum-santacruz` | 2026-12-09 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Coliseumbox», node/13580028182, fitness_centre (28.467209, -16.259604); no está en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), a 2 m de la calle Porlier y a menos de 1 m del borde de un edificio. Segunda fuente: su página de reservas (coliseumbox.wodbuster.com: sus actividades, crosstraining, halterofilia, musculación, GAP, kickboxing, gimnásticos, yoga y Hyrox; y entre sus bonos, «1 sesión: 10,00 €»), su web (coliseumbox.com: los mismos tres planes y «Primera clase GRATIS») y fresha.com (Coliseumbox, C. Porlier, 42, 38003 Santa Cruz de Tenerife); leídas el 08-12-2026 |
| `funcional-crossfit-santaursula` | 2026-12-09 | Marcador de Jerome en Google Maps, captura del 09-12-2026 (28.4227774, -16.4995947; el «Cerca de…» nombra un negocio y no se copia; «Dirección cercana: CrossFit Santa Ursula, C. las Folías, 6, Local 2, 38390 Sta Úrsula, Santa Cruz de Tenerife»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), a 3 m del borde de un edificio, a 5 m del camino Antiguo Calvario y a 53 m de la calle las Folías, la de su dirección. Fuentes: su página de reservas (santaursula.wodbuster.com: sus clases de CrossFit, halterofilia y gimnásticos, y el open box; y entre sus bonos, «Clase suelta: 15,00 €» y «Open suelto : 10,00 €»), el directorio oficial de CrossFit (crossfit.com/gym/22544: CrossFit Santa Ursula, Santa Úrsula), solodeboxeo.com (CrossFit Santa Ursula, C. las Folías, 6, Local 2, 38390 Sta Úrsula; web, santaursula.wodbuster.com) y badgie.es (CrossFit Santa Ursula, entre las escuelas de CrossFit de Santa Úrsula); leídas el 08-12-2026 |
| `funcional-fbox-realejos` | 2026-12-09 | el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv): «FBox Crosstraining», Calle Los Herreros, 6, PI La Gañania (28.38271036, -16.5758389; dado de alta y actualizado el 18-10-2023); no está en OpenStreetMap; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), a 19 m de la calle Los Herreros y a 14 m del borde de un edificio. Segunda fuente: su página de reservas (fboxcrosstraining.wodbuster.com: sus actividades, cross training, funcional, open box, endurance, iniciación al crosstraining, entrenamiento híbrido y beach wod; y entre sus bonos, «Drop in: 10,00 €»); leída el 08-12-2026 |
| `funcional-omicron-laguna` | 2026-12-09 | Marcador de Jerome en Google Maps, captura del 09-12-2026 (28.4577897, -16.3007401; el «Cerca de…» nombra un negocio y no se copia; «Dirección cercana: CrossFit Omicron, Pol. Ind, Calle Tijarafe, Av. de los Majuelos, 18, 38108 La Laguna, Santa Cruz de Tenerife»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), dentro de un edificio, a 8 m de la calle Tijarafe. Fuentes: su web (crossfit-omicron.com: sus servicios, CrossFit, endurance, programación personalizada y fisioterapia; y en sus tarifas, «Drop In 10€») y el directorio oficial de CrossFit (crossfit.com/gym/22726: CrossFit Omicron, San Cristóbal de La Laguna; la dirección, calle Tijarafe 18, en el polígono de Los Majuelos); leídas el 08-12-2026 |
| `funcional-snybox-laguna` | 2026-12-09 | Marcador de Jerome en Google Maps, captura del 09-12-2026 (28.4525631, -16.2952623; «Cerca de Oficina de Correos, La Laguna»; «Dirección cercana: 38108 La Laguna, Santa Cruz de Tenerife»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), a 1 m del borde de un edificio y a 25 m de la calle Los Pescadores. Fuentes: su página de reservas (sny.wodbuster.com: las clases de La Laguna, crosstraining, iniciación (fundamentals), funcional, open box, halterofilia, gimnásticos y entrenamiento híbrido; y en el resumen del buscador, «Clase suelta: 9,00 €»: la página no se deja leer desde el chat), badgie.es (Sny box La laguna, «C. los Pescadores, 9, 38108 La Laguna») y hycoach.ai (SNY BOX LA LAGUNA, afiliado HYROX: crosstraining, halterofilia y clases funcionales; «Calle los pescadores n9 NAVE 1»); en el fichero del Cabildo, el número 9 de esa calle es el de 360 Padel Indoor (nave 1A); leídas el 08-12-2026 |
| `funcional-snybox-santacruz` | 2026-12-09 | Marcador de Jerome en Google Maps, captura del 09-12-2026 (28.4437474, -16.2867067; el «Cerca de…» nombra primero un negocio, que no se copia, y luego «Cerca de Mayorazgo, Santa Cruz de Tenerife»; la «Dirección cercana» nombra otro negocio y se copia su calle: «El Mayorazgo, Calle Ing. Cervera, 18, 38108 Santa Cruz de Tenerife»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), dentro de un edificio, a 13 m de la calle Ingeniero Cervera. Fuentes: su web (snybox.com: «C/ Ingeniero Cervera, 16. Polígono Industrial El Mayorazgo S/C Tenerife»; sus clases de iniciación (fundamentals), crosstraining y open box; y «Clase / Open Box suelto», «9€/Por clase», «realizado de forma individual y esporádica»), su página de reservas (sny.wodbuster.com: las clases de Santa Cruz, con el entrenamiento híbrido) y vidacrossfit.com (Sny Box Santa Cruz, Poligono industrial El Mayorazgo, Calle Ing. Cervera, 16, 38110 Santa Cruz de Tenerife); leídas el 08-12-2026 |
| `funcional-tnfbox-santacruz` | 2026-12-09 | Marcador de Jerome en Google Maps, captura del 09-12-2026 (28.4593387, -16.2580913; el «Cerca de…» nombra un hotel y no se copia, y sí «En La Salle, Santa Cruz de Tenerife»; la «Dirección cercana» nombra otro negocio y se copia su calle: «C. Lepanto, 3, 38005 Santa Cruz de Tenerife»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), dentro de un edificio, a 19 m de la calle Lepanto. Fuentes: su web (tnfbox.com: «TNF Box · C/ Lepanto 3 · 38005 Santa Cruz de Tenerife», «Box de CrossTraining en Santa Cruz de Tenerife desde 2012», sus clases de crosstraining, halterofilia, gimnásticos y movilidad, el open box y, para quien está de visita, «Aceptamos drop-ins a 10€ la sesión»; su sociedad, CROSSFIT TNF, S.L.), norepok.com (Tnf Box, Calle Lepanto, 3, 38005 Santa Cruz de Tenerife: «ACTIVO») y wodconnect.com (Tnf Box, c/ Lepanto 3); leídas el 08-12-2026 |
| `funcional-vbox-orotava` | 2026-12-09 | Marcador de Jerome en Google Maps, captura del 09-12-2026 (28.3946377, -16.5417131; «Frente a V box, San Jeronimo»; «Dirección cercana: Cl I, 17, 38312 San Jeronimo, Santa Cruz de Tenerife»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), en la calle Albañilería (a 2 m de su eje), delante del box: a 10 m del borde de un edificio. Fuentes: norepok.com (Crossfit v 173, C/ Albañilería, 20, La Orotava 38312: «ACTIVO»), badgie.es (V box, «C. Albañileria, 20, 38312 La Orotava»: centro de entrenamiento funcional) y cylex.es (V box, C. Albañileria 20, 38312 La Orotava); su web (crossfitv173.com) no abría el 08-12-2026 y no hay precio publicado de su clase suelta: lo mete Jerome (08-12-2026); leídas el 08-12-2026 |
| `gas-tf82-guia-isora` | 2026-10-03 | Registro del MITECO, IDEESS 9176 (Shell · Avenida Isora). Regla del LEEME de gasolineras: misma marca a 150-300 m -> coordenada del registro. Antes 28.2137, -16.7829, a 166 m. |
| `golf-amarilla` | 2026-09-27 | OSM del repositorio: «Amarilla Golf» (golf_course), el UNICO con ese nombre en toda la isla, y cae en San Miguel de Abona, que es lo que dice la ficha (tools/municipio_raya.py: 13 de 14 paradas sin raya en medio, todas de San Miguel). El pin redondo estaba a 1.919 m. |
| `golf-del-sur` | 2026-09-19 | OpenStreetMap, golf_course «Golf del Sur» |
| `gr131-etapa2-caldera-portillo` | 2026-11-08 | Webtenerife, track oficial (GPX) del tramo Area Recreativa La Caldera - El Portillo del GR 131: primer punto 28.357870, -16.502259, redondeado a 4 decimales (8-11-2026) |
| `gym-360-sanmiguel` | 2026-11-21 | Marcador de Jerome en Google Maps, captura del 21-11-2026 (28.0550251, -16.6196406; «Junto a 360 Fitness Tenerife», Av. Lucio Díaz Flores Feo, Las Chafiras) |
| `gym-acropolis-orotava` | 2026-11-22 | Marcador de Jerome en Google Maps, captura del 22-11-2026 (28.3964055, -16.5231911; «Junto a Acropolis Gym, La Orotava»; «Dirección cercana: C. el Drago, 48, 38300 La Orotava») |
| `gym-arnoldfit-arona` | 2026-11-21 | Marcador de Jerome en Google Maps, captura del 21-11-2026 (28.0563908, -16.7173156; «Dirección cercana: Gimnasio Arnold Fit Gym Los Cristianos, Av. de Chayofita, 13, Port 2, 38650 Los Cristianos») |
| `gym-arnoldfit-puertosantiago` | 2026-11-26 | Marcador de Jerome en Google Maps, captura enviada el 26-11-2026 (28.2396141, -16.8409326; «En Vigilia Park, Puerto de Santiago»; «Dirección cercana: Restaurante Sir Route, Av. Quinto Centenario, 58, 38683 Puerto de Santiago») |
| `gym-atenea-santaursula` | 2026-11-22 | Marcador de Jerome en Google Maps, captura del 22-11-2026 (28.4222137, -16.4996084; «Dirección cercana: Atenea Gym, Santa Úrsula, C. las Folías, 4, 38390 Sta Úrsula») |
| `gym-bahia-puerto` | 2026-11-26 | Marcador de Jerome en Google Maps, captura enviada el 26-11-2026 (28.4111348, -16.5583176; «Dirección cercana: Cafetería Bahía Frescos, Paseo Fermín Rodriguez, 38400 Puerto de la Cruz»); el cartel del gimnasio, en Street View de agosto de 2026 |
| `gym-bulldog-sanmiguel` | 2026-11-21 | Marcador de Jerome en Google Maps, captura del 21-11-2026 (28.0474290, -16.6191924; «Dirección cercana: Bulldog Gym, 8 - 10, C. Caracas, 38639») |
| `gym-canariasfit-tegueste` | 2026-11-20 | Censo de instalaciones deportivas de la isla de Tenerife (Cabildo de Tenerife, datos.tenerife.es, CC BY), instalación 380466015 «Gimnasio Canarias», dato de 2019 |
| `gym-casablanca-puerto` | 2026-11-22 | Censo de instalaciones deportivas de la isla de Tenerife (Cabildo de Tenerife, datos.tenerife.es, CC BY), instalación 380282007 «Gimnasio Casablanca», dato de 2019 |
| `gym-clan-adeje` | 2026-11-21 | OpenStreetMap, node/7149225665 («Clan Fitness»), extracto de Geofabrik del 26-09-2026 |
| `gym-dorian-medano` | 2026-11-21 | OpenStreetMap, node/12416757375 («Gimnasio Dorian»), extracto de Geofabrik del 26-09-2026 |
| `gym-duke-adeje` | 2026-11-21 | Marcador de Jerome en Google Maps, captura del 21-11-2026 (28.0924775, -16.7356328: en The Duke Shops, Av. de Bruselas, 14, Costa Adeje, junto a la ficha «Duke Gym Tenerife») |
| `gym-duragym-isora` | 2026-11-26 | Censo de instalaciones deportivas de la isla de Tenerife (Cabildo de Tenerife, datos.tenerife.es, CC BY), instalación 380197012 «Gimnasio Duragym», dato de 2019 |
| `gym-fasniafit-fasnia` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 26-11-2026 (28.2379314, -16.4424884; «Dirección cercana: …, Callejon Alto, 16, 38570 Fasnia») |
| `gym-felipe-victoria` | 2026-11-22 | Marcador de Jerome en Google Maps, captura del 22-11-2026 (28.4348333, -16.4720591; «Dirección cercana: Gym Felipe Sport, 38380 La Victoria de Acentejo») |
| `gym-fenix-candelaria` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 26-11-2026 (28.3652080, -16.3647128; «Dirección cercana: …, Av. Maritima, 29, portal B1, local 2, 38530 Candelaria») |
| `gym-fitnesspark-chafiras` | 2026-11-21 | Marcador de Jerome en Google Maps, captura del 21-11-2026 (28.0575033, -16.6137626; «Dirección cercana: Fitness Park Tenerife - La Gran Manzana, Av. Lucio Diaz Flores Feo, S/N, Planta Alta Local 1.11, 38639 Las Chafiras») |
| `gym-fitnesspark-cuesta` | 2026-11-20 | Marcador de Jerome en Google Maps, captura del 20-11-2026 («Dirección cercana: Fitness Park Tenerife - La Cuesta, Carr. Gral. la Cuesta, 28, 38320 La Laguna») |
| `gym-garage-tegueste` | 2026-11-20 | OpenStreetMap, node/14196556400 («Garage Gym»), extracto de Geofabrik del 26-09-2026 |
| `gym-gymarico-arico` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 26-11-2026 (28.1833614, -16.4797037; «Dirección cercana: GIMNASIO GYMARICO (DEPORTES ARICO), C. la Morra, 2, 38589 Arico Viejo») |
| `gym-hammer-arona` | 2026-11-21 | Marcador de Jerome en Google Maps, captura del 21-11-2026 (28.0527935, -16.7125409; «Dirección cercana: Unlimited Hammer Strength Gym, Multicentro Club, Av. Juan Carlos I, 21, 6 local 18 bajo, 38650 Arona») |
| `gym-imagen-sct` | 2026-11-20 | Marcador de Jerome en Google Maps, captura del 20-11-2026 («Dirección cercana: Gimnasio Imagen, C. Eric Lionel Fox, 5, 38005 Santa Cruz de Tenerife») |
| `gym-impacto-guimar` | 2026-11-26 | Censo de instalaciones deportivas de la isla de Tenerife (Cabildo de Tenerife, datos.tenerife.es, CC BY), instalación 380201019 «Gimnasio Impacto», dato de 2019 |
| `gym-intergym-puerto` | 2026-11-22 | Censo de instalaciones deportivas de la isla de Tenerife (Cabildo de Tenerife, datos.tenerife.es, CC BY), instalación 380282003 «Intergym», dato de 2019 |
| `gym-keepstrong-guancha` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 25-11-2026 (28.3738961, -16.6500904; «Dirección cercana: Gimnasio Keep Strong La Guancha, Av. Hipólito Sinforiano, 38440 La Guancha») |
| `gym-level-sct` | 2026-11-20 | OpenStreetMap, node/11055251389 («Fitness center level»), extracto de Geofabrik del 26-09-2026 |
| `gym-logo-sanisidro` | 2026-11-21 | OpenStreetMap, node/5502220321 («LOGO GYM»), extracto de Geofabrik del 26-09-2026 |
| `gym-manufit-sct` | 2026-11-20 | Marcador de Jerome en Google Maps, captura del 20-11-2026 (en El Toscal, junto a la ficha «Manu fit GYM») |
| `gym-maram-tacoronte` | 2026-11-22 | Marcador de Jerome en Google Maps, captura del 22-11-2026 (28.4792593, -16.4008089; «Dirección cercana: Maram Fitwork, C. Álvaro Ramos, 33B, 38357 Tacoronte») |
| `gym-minimal-arona` | 2026-11-21 | Marcador de Jerome en Google Maps, captura del 21-11-2026 (28.0577137, -16.7290509; «Dirección cercana: Minimal Fitness Club, Centro Comercial Zentral Center, Av. Arquitecto Gómez Cuesta, 22, 38650 Arona») |
| `gym-naefit-icod` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 26-11-2026 (28.3802469, -16.6881530; «Dirección cercana: …, NAE FIT, Carr. General, 24, 38434 Icod de los Vinos») |
| `gym-ocadila-tegueste` | 2026-11-20 | OpenStreetMap, node/4886591107 («Ocadilla Sport Center»), extracto de Geofabrik del 26-09-2026 |
| `gym-poligono-icod` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 25-11-2026 (28.3793501, -16.6958003; «Dirección cercana: Poligono Sport Fitness Center, C. las Almenas, 5, 38434 Icod de los Vinos») |
| `gym-profitness-orotava` | 2026-11-22 | Marcador de Jerome en Google Maps, captura del 22-11-2026 (28.3953243, -16.5453723; «Dirección cercana: Profitness Tenerife, Calle Calados Centro Comercial San Jerónimo Local Número 6, 38300 La Orotava») |
| `gym-realgym-realejos` | 2026-11-22 | Marcador de Jerome en Google Maps, captura del 22-11-2026 (28.3871905, -16.5841761; «Junto a Real Gym, Los Realejos»; «Dirección cercana: Real Gym, C. San Isidro, 55, 38410 Los Realejos») |
| `gym-redgym-adeje` | 2026-11-21 | OpenStreetMap, node/10061771503 («RED GYM»), extracto de Geofabrik del 26-09-2026 |
| `gym-rh-orotava` | 2026-11-22 | Marcador de Jerome en Google Maps, captura del 22-11-2026 (28.3953402, -16.5198940; «Dirección cercana: ProGO Vending, Carr. Enlace el Ramal, 2, 38300 La Orotava», la misma dirección que la ficha de Fitness Center RH) |
| `gym-rhapsody-candelaria` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 26-11-2026 (28.3755029, -16.3625117; «Dirección cercana: Av. Maritima, 38530 Candelaria»), y Street View de abril de 2026, con el marcador en la fachada de Rhapsody Gym, 172 Av. Maritima |
| `gym-starfit-laguna` | 2026-11-20 | Marcador de Jerome en Google Maps, captura del 20-11-2026 («Dirección cercana: Fitness Club Starfit La Laguna, Calle Ntra. Sra. de la Ternura, 5, 38108 La Laguna») |
| `gym-teamricardo-realejos` | 2026-11-22 | Marcador de Jerome en Google Maps, captura del 22-11-2026 (28.3829722, -16.5763112; «Dirección cercana: TEAM RICARDO GYM, C. los Herreros, 1, 38419 Los Realejos») |
| `gym-trifit-santaursula` | 2026-11-22 | Marcador de Jerome en Google Maps, captura del 22-11-2026 (28.4211244, -16.5010260; «Dirección cercana: TriFit Pro, C. Sorondongo, 1, 38390 Sta Úrsula») |
| `gym-urban-laguna` | 2026-11-20 | Marcador de Jerome en Google Maps, captura del 20-11-2026 («Dirección cercana: La Laguna Urban Fitness, Av. de los Menceyes, 151, 38205 La Laguna») |
| `gym-wee-guimar` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 26-11-2026 (28.3149790, -16.4040470; «Dirección cercana: Wee Fitness Center, C. Lomo del Molino, 21, 38500 Güímar») |
| `gym-worldfitness-abrigos` | 2026-11-21 | OpenStreetMap, area/1173771656 («Gimnasio World Fitness Gym»), extracto de Geofabrik del 26-09-2026 |
| `gym-zona0-rosario` | 2026-11-20 | Marcador de Jerome en Google Maps, captura del 20-11-2026 («Dirección cercana: Zona 0 Training, JP Watt, Nave 5, Número 8, 38109») |
| `hiperdino-los-realejos` | 2026-09-29 | SuperDino, ficha de la propia empresa en Google: «SuperDino Los Realejos, Pl. Mencey Bencomo, s/n, 38410 Los Realejos», tel. 922 44 16 81. Captura de Jerome del 29 de septiembre de 2026. El elemento de OSM (node/8428054218) esta a 27 m de la Plaza Mencey Bencomo. |
| `jardines-victoria-orotava` | 2026-10-17 | OSM area/25092134 «Jardines del marquesado de la Quinta Roja», punto dentro del poligono; Turismo de Tenerife, ficha «Victoria Gardens»: «C/ Tomás Pérez s/n - Plaza de la Constitución, s/n»  [datos/entregas/lanzamiento-lugares.json] |
| `las-vistas` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `lidl-granadilla` | 2026-09-29 | Lidl, ficha de la propia empresa en Google: «Av. de la Democracia, S/N, 38611 San Isidro». Captura de Jerome del 29 de septiembre de 2026. La descripcion de la ficha ya nombraba esa avenida, y el elemento de OSM (area/462719671) esta a 70 m de ella. |
| `lidl-la-laguna` | 2026-09-29 | Lidl, ficha de la propia empresa en Google: «Calle Ntra. Sra. de la Ternura, 1, 38108 La Laguna». Captura de Jerome del 29 de septiembre de 2026. El elemento de OSM esta a 29 m de esa calle. |
| `lidl-puerto-cruz` | 2026-09-26 | OSM del repositorio: el unico Lidl a menos de 2,5 km, a 81 m de la «Carretera Gral. Icod-Santa Cruz». La direccion del establecimiento es Ctra. General Icod-Santa Cruz s/n, via de servicio Las Arenas, 38400 Puerto de la Cruz, y el edificio en OSM lleva esa misma direccion. El municipio lo confirma tools/municipio_raya.py: 8 paradas sin raya en medio, todas de Puerto de la Cruz. Esta pegado a la raya con La Orotava y hay directorios que lo situan alli; manda la direccion postal. |
| `lidl-santa-cruz` | 2026-09-19 | OpenStreetMap, supermarket «Lidl», el mas cercano al centro |
| `marcial-bjjaborigen-adeje` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.0845729, -16.7228577; «Junto a RED GYM, Costa Adeje»; «Dirección cercana: RED GYM, C. Alemania, 10, 38660 Costa Adeje»); Jerome, el 27-11: «Red gym será el de jiu jistu» |
| `marcial-canaryjj-guimar` | 2026-11-29 | Marcador de Jerome en Google Maps, captura del 29-11-2026 (28.2954422, -16.3749182; «Cerca de CP El Puertito, Puertito de Güímar»; «Dirección cercana: Canary Islands Jiu Jitsu, C. Juan Sebastián Elcano, 3, 38508 Puertito de Güímar») |
| `marcial-graciebarra-granadilla` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.0733559, -16.5574888; «Dirección cercana: Gracie Barra Granadilla Jiu Jitsu & Defensa Personal, de Abona, C. Hermano Pedro, No. 38, 38611 San Isidro») |
| `marcial-halcon-sct` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 26-11-2026 (28.4658639, -16.2716740; «Dirección cercana: Judo Halcón, C. de Santiago Beyro, 14, 38007 Santa Cruz de Tenerife») |
| `marcial-jjsur-guiaisora` | 2026-11-28 | Marcador de Jerome en Google Maps, captura del 28-11-2026 (28.2026344, -16.8287912; «Dirección cercana: Jiu Jitsu Tenerife Sur, C. Mirador, 13, 38686 Alcalá») |
| `marcial-karatecanarias-realejos` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.3812640, -16.5839632; «Cerca de Ayuntamiento de Los Realejos, Los Realejos»; «Dirección cercana: KarateCanariastudio, edificio doctor, Avenida Canarias, Calle Dr. Antonio Gonzalez, 2, 38410 Los Realejos») |
| `marcial-kunshinoken-adeje` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.1213527, -16.7385942; «Cerca de Pabellon las Torres- Fyffes, Adeje»; «Dirección cercana: Kunshi No Ken CD, 38670 Adeje») |
| `marcial-kuubukan-sauzal` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.4817160, -16.4299605; «Dirección cercana: …, C. la Ermita, 15, 38360 El Sauzal») |
| `marcial-samgukestrella-arona` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.0164318, -16.6742571; «Dirección cercana: Club TaeKwonDo Samguk La Estrella, C. Lomo Negro, 18, 38632 La Estrella») |
| `marcial-samgukvalle-arona` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.0911740, -16.6608746; «Dirección cercana: Club Taekwondo Samguk Valle San Lorenzo, C. Era del Balo, 48, 38627 Valle de San Lorenzo») |
| `marcial-sanchezbjj-orotava` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.3889620, -16.5216478; «Cerca de Jardines del Marquesado de la Quinta Roja, La Orotava»; «Dirección cercana: …, Ed. Usos Múltiples La Torrita, C. Educadora Lucía Mesa, 2, 38300 La Orotava») |
| `marcial-shudokan-guimar` | 2026-11-29 | Marcador de Jerome en Google Maps, captura del 29-11-2026 (28.3152942, -16.4134297; «Dirección cercana: Club Shudokan, C. Pablo Iglesias, 17, 38500 Güímar») |
| `marcial-tora-granadilla` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.0723214, -16.5537974; «Dirección cercana: …, C. Arguayoda, 9, 38611 San Isidro») |
| `marcial-valhalla-orotava` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.3895150, -16.5203637; «Cerca de CEIP Santo Tomás De Aquino, La Orotava»; «Dirección cercana: Valhalla Contact Sports - Artes marciales, Av. la Torrita, 40, 38300 La Orotava») |
| `marcial-zinkin-arona` | 2026-11-27 | Marcador de Jerome en Google Maps, captura del 27-11-2026 (28.0105706, -16.6410121; «Junto a Alondras Park, Costa del Silencio»; «Dirección cercana: …, Minerva, 16 - Alondras Park, c 106, 38630 Costa del Silencio») |
| `mercadillo-la-victoria` | 2026-09-25 | Parche municipios-bloque1-B, metodo DERIVADO (no hay coordenada publicada). Punto medio entre «Casa de la Castana» (museo, OSM, 28.432695,-16.471387) y «Terrero Municipal de Lucha y Deportes» (OSM, 28.433360,-16.471129), separados 78 m, que es como el Ayuntamiento situa el mercadillo. Los tres pasos del parche se resolvieron con el OSM del propio repositorio (tools/osm_cerca.py) porque Overpass esta cerrado desde aqui: paso 1 exactamente 1 elemento, paso 2 ningun amenity=marketplace a 250 m (y 15 en toda la isla, asi que el extracto no los filtra), paso 3 exactamente 1. Se mueve 2.109 m. DERIVADO, no medido: si aparece la coordenada publicada, se cambia. |
| `mercadona-granadilla` | 2026-09-27 | OSM del repositorio: «Mercadona» (supermarket), el unico de esa marca en 6 km, y cae en Granadilla de Abona como dice la ficha (14 paradas sin raya en medio, todas de Granadilla). El pin redondo estaba a 1.028 m. |
| `mesa-mar` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `mir-cherfe` | 2026-10-17 | OSM node/314031941 «Mirador Cherfe» (viewpoint), a 0 m; a 12 m de la raya entre Buenavista del Norte y Santiago del Teide, por eso la ficha no dice municipio. Sin fuente oficial: con el OK de Jerome, que vive en la isla y conoce el sitio («vivo aquí y conozco estos lugares», 17/10/2026)  [datos/entregas/lanzamiento-lugares.json, pendiente_de_jerome] |
| `mir-la-garanona` | 2026-10-17 | OSM area/496120712 «Mirador de La Garañona» (viewpoint), a 0 m. Sin fuente oficial: con el OK de Jerome, que vive en la isla y conoce el sitio («vivo aquí y conozco estos lugares», 17/10/2026)  [datos/entregas/lanzamiento-lugares.json, pendiente_de_jerome] |
| `mir-rambla-castro` | 2026-10-17 | Turismo de Tenerife, ficha «Mirador de San Pedro»: «TF-5 Km pt. 41. Los Realejos», UTM 28N 0343842/3142082; OSM area/129728824 «Mirador de San Pedro» a 6 m  [datos/entregas/lanzamiento-lugares.json] |
| `mirador-pico-ingles` | 2026-10-11 | Turismo de Tenerife, Mirador Pico del Inglés: UTM huso 28 X 376352 Y 3156846. Pasado a WGS84 con pyproj (EPSG:32628 y EPSG:4083 dan lo mismo): 28.5325194, -16.2637869. Aportada por Jerome el 11 de octubre de 2026. Sustituye al pico «Pico del Inglés» de OSM, que esta a 116 m. |
| `montana-amarilla` | 2026-09-27 | OSM del repositorio: «Monumento Natural de Montaña Amarilla» (nature_reserve), a 71 m de la coordenada redonda anterior. Unico con ese nombre en el extracto. |
| `montana-taco` | 2026-09-28 | Wikipedia en español, «Montaña de Taco (embalse)», coordenadas del articulo 28 22 26 N 16 50 01 O. Aportada por Jerome el 28 de septiembre de 2026. |
| `natacion-acidalio-santacruz` | 2026-12-04 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Piscina Municipal Acidalio Lorenzo», area/2587949, swimming_pool (28.458016, -16.263869); el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv) la pone a 10 m («Piscina Municipal Acidalio Lorenzo», Calle Benito Pérez Armas, 1). Segunda fuente: la «Revisión del Plan Insular de Piscinas de Tenerife» del Cabildo (deportestenerife.es, diciembre de 2015; tomo II, las fichas de las instalaciones) (SC-PUB-02, «Piscina Municipal de Santa Cruz – Acidalio Lorenzo», pública) y el Ayuntamiento de Santa Cruz (el proyecto de adecuación de la piscina de 2015, en su perfil del contratante: «los dos vasos actualmente existentes (de 50 y 25…»); leídos el 04-12-2026 |
| `natacion-anaza-santacruz` | 2026-12-04 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Piscina Municipal Dácil Cabrera Flores», area/130091867, sports_centre (28.425976, -16.299325); el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv) la pone a 5 m («Piscina Municipal Dacil Cabrera Añaza», Añaza, 20). Segunda fuente: la «Revisión del Plan Insular de Piscinas de Tenerife» del Cabildo (deportestenerife.es, diciembre de 2015; tomo II, las fichas de las instalaciones) (SC-PUB-06, «Piscina Municipal de Añaza – Dácil Cabrera», pública) y la ordenanza de precios públicos de la piscina de Añaza del Ayuntamiento de Santa Cruz (17-10-2018, con su «entrada puntual»); leídos el 04-12-2026 |
| `natacion-cdat-puerto` | 2026-12-04 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Centro De Deportes Acuaticos De Tenerife», area/984745881 (28.414945, -16.557908); el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv) tiene a 14 m la piscina municipal de antes, en la misma parcela («Piscina Municipal Puerto de la Criz», Luis Lavaggi, 6). Segunda fuente: el Gobierno de Canarias (sus noticias del Centro de Deportes Acuáticos de Tenerife, CDAT, en Puerto de la Cruz, sede del Campeonato de España de natación artística y del Mundial júnior femenino de waterpolo de 2026) y teneriffa-news (el «Centro Insular de Deportes Acuáticos»: la piscina nueva, al aire libre, con una de 50 metros y otra de 25 y gradas para unas 500 personas). Que es del Cabildo: su Consejo de Gobierno aprobó la licitación de la «Remodelación de la piscina de Puerto de la Cruz en el Centro de Deportes Acuáticos» (que.es, 28-11-2019), y su presidente visitó las obras del Centro Insular, en la parcela de la antigua piscina municipal (Diario de Avisos, septiembre de 2022); leídos el 04-12-2026 |
| `natacion-galeon-adeje` | 2026-12-05 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Centro Deportivo El Galeón», area/170235851, sports_centre (28.113582, -16.729826); en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), dentro de un edificio, con la natación de deporte; el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv) lo pone a 33 m («Nexsport Club El Galeon», Palo Mayor, 7, El Galeón; dado de alta el 03-10-2016). Segunda fuente: la «Revisión del Plan Insular de Piscinas de Tenerife» del Cabildo (deportestenerife.es, diciembre de 2015; tomo II, las fichas de las instalaciones) (ADE-PUB-01, «Piscina Municipal El Galeón», Av Palo Mayor, 7, pública) y swimmersguide.com (la piscina del Nexsport Club El Galeón, de 25 m, con su entrada por horas; precios de julio de 2018); leídos el 05-12-2026 |
| `natacion-icod` | 2026-12-05 | el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv): «Piscina Municipal», Antonio Pérez Díaz, 12, La Centinela, Icod de los Vinos (28.37482404, -16.71189764; dada de alta el 09-05-2016); en OpenStreetMap no está: en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), cae a 7 m de un edificio, y el Pabellón Municipal José Leonardo Rodríguez García (area/237142798 en el extracto de Geofabrik) queda a 46 m. Segunda fuente: la «Revisión del Plan Insular de Piscinas de Tenerife» del Cabildo (deportestenerife.es, diciembre de 2015; tomo II, las fichas de las instalaciones) (ICO-PUB-01, «Piscina Municipal de Icod de los Vinos», Calle Antonio Pérez Díaz, 15, pública) y El Día (28-05-2023, en Tenerife Weekly: en uso, cubierta); leídos el 05-12-2026 |
| `natacion-jurada-granadilla` | 2026-12-05 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Centro Deportivo La Jurada», area/539766206, fitness_centre (28.075062, -16.551815); el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv) pone el complejo a 51 m («Complejo Deportivo Granadilla de Abona», Las Acacias, San Isidro; dado de alta el 09-05-2016). Segunda fuente: la «Revisión del Plan Insular de Piscinas de Tenerife» del Cabildo (deportestenerife.es, diciembre de 2015; tomo II, las fichas de las instalaciones) (GRA-PUB-02, «Piscina Municipal La Jurada», C/ Las Acacias, s/n, 38611, pública) y el Ayuntamiento de Granadilla de Abona (el reglamento de uso de sus centros deportivos municipales, Los Hinojeros y La Jurada; y en su portal de transparencia, junio de 2025, las tarifas y los horarios del centro deportivo La Jurada); leídos el 05-12-2026 |
| `natacion-lacuesta-laguna` | 2026-12-04 | el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv): «Complejo Deportivo La Cuesta», Laurisilva, s/n, La Cuesta (28.470193, -16.290923); en OpenStreetMap no está. Segunda fuente: «La Laguna Inclusiva», la guía del Ayuntamiento de La Laguna (aytolalaguna.es; «Centros deportivos accesibles») (el Complejo deportivo Fitness4all La Cuesta, Calle Laurisilva s/n: una piscina de agua climatizada y otra pequeña) y la «Revisión del Plan Insular de Piscinas de Tenerife» del Cabildo (deportestenerife.es, diciembre de 2015; tomo II, las fichas de las instalaciones) (LAG-PUB-04, pública); leídos el 04-12-2026 |
| `natacion-lamatanza` | 2026-12-04 | el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv): «Piscina Municipal La Matanza de Acentejo», La Resbala, 37 (28.446671, -16.451099); en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), OpenStreetMap la nombra a 32 m («Piscina Municipal de La Matanza de Acentejo»). Segunda fuente: la «Revisión del Plan Insular de Piscinas de Tenerife» del Cabildo (deportestenerife.es, diciembre de 2015; tomo II, las fichas de las instalaciones) (LMA-PUB-01, pública) y El Día (28-05-2023, en Tenerife Weekly: reabierta en mayo de 2023, cubierta, tras once meses de obras); leídos el 04-12-2026 |
| `natacion-loscristianos-arona` | 2026-12-05 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Piscina Municipal», area/124416828, swimming_pool (28.057208, -16.715546), en el «Polideportivo Jesús Domínguez "El Grillo"» (area/124419837, a 40 m); en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), el vaso mide unos 51 × 22 m, y a 41 m hay otro de unos 25 × 13 m; el fichero del Cabildo no la tiene. Segunda fuente: la «Revisión del Plan Insular de Piscinas de Tenerife» del Cabildo (deportestenerife.es, diciembre de 2015; tomo II, las fichas de las instalaciones) (ARO-PUB-01, «Complejo Deportivo Jesús Domínguez Grillo», Av Chayofita, 12, pública), swimmersguide.com (un vaso de 50 m al aire libre y otro de 25 m para los cursos; precios de julio de 2018) y RTVC (19-11-2026: el programa de ejercicio acuático que el Ayuntamiento de Arona hace en la piscina municipal de Los Cristianos); leídos el 05-12-2026 |
| `natacion-mayorazgo-orotava` | 2026-12-04 | Marcador de Jerome en Google Maps, captura del 04-12-2026 (28.3940561, -16.5311961; el «Junto a…» nombra un gimnasio y no se copia; «Dirección cercana: Piscina del Complejo Mayorazgo, C. Pintor Hernández Quintana, s/n, 38314 La Orotava»). En las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), cae dentro de un edificio, a 15 m de la calle Pintor Hernández Quintana; OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL) («Complejo Deportivo El Mayorazgo», area/552919474) y el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv) («Complejo Deportivo El Mayorazgo», Pintor Hernández Quintana, 7) ponen el complejo a 20 y 22 m. Segunda fuente: la «Revisión del Plan Insular de Piscinas de Tenerife» del Cabildo (deportestenerife.es, diciembre de 2015; tomo II, las fichas de las instalaciones) (ORO-PUB-01, «Complejo Deportivo El Mayorazgo», Pintor Hernández Quintana, s/n, pública); el Ayuntamiento de La Orotava (el reglamento de uso del complejo, BOP del 16-06-2011: una piscina polivalente con al menos dos calles de uso libre); El Día (28-05-2023, en Tenerife Weekly: en uso, cubierta) y Diario de Avisos (09-2023: una instalación de carácter municipal); leídos el 04-12-2026 |
| `natacion-ofra-santacruz` | 2026-12-04 | el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv): «Piscina Concha Fernandez de Misa», Diego de Almagro, 1, Las Delicias (28.451308, -16.278984); la fila del complejo («Complejo Deportivo de Tenerife Santa Cruz-Ofra») queda a 19 m y el complejo en OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL) («Complejo Deportivo Insular Santa Cruz-Ofra», area/153593894), a 81 m. Segunda fuente: el Cabildo (tenerife.es: el Complejo Deportivo de Tenerife Santa Cruz-Ofra, en la calle Diego de Almagro, 1, con el Centro Insular de Tenis Salvador Lecuona, el pabellón Sergio Rodríguez y la piscina Concha Fernández de Misa, con cursos de natación y natación para bebés) y la «Revisión del Plan Insular de Piscinas de Tenerife» del Cabildo (deportestenerife.es, diciembre de 2015; tomo II, las fichas de las instalaciones) (SC-PUB-03, pública); leídos el 04-12-2026 |
| `natacion-pancracio-santiagoteide` | 2026-12-05 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Complejo Deportivo Pancracio Socas García», area/375583221, sports_centre (28.231785, -16.837128); en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), dentro de un edificio; el fichero del Cabildo no lo tiene. Segunda fuente: la «Revisión del Plan Insular de Piscinas de Tenerife» del Cabildo (deportestenerife.es, diciembre de 2015; tomo II, las fichas de las instalaciones) (STA-PUB-01, «Complejo Deportivo Pancracio Socas García», calle Lajial, 8, Puerto de Santiago, pública) y El Día (12-03-2025, en Tenerife Weekly: la piscina del complejo, en Puerto de Santiago, entra en la red EPIC de piscinas inteligentes, con la mitad pagada por el Ayuntamiento, y la inaugura el alcalde); leídos el 05-12-2026 |
| `natacion-polvorin-laguna` | 2026-12-04 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Piscina Municipal El Polvorín», area/153717001, sports_centre (28.449010, -16.295200); el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv) pone el complejo a 99 m («Complejo Deportivo El Polvorín de Taco», Carretera General TF-194 La Cuesta-Taco). Segunda fuente: «La Laguna Inclusiva», la guía del Ayuntamiento de La Laguna (aytolalaguna.es; «Centros deportivos accesibles») (el Centro deportivo El Polvorín de Taco, Ctra. Gral. La Cuesta-Taco s/n: una piscina de agua climatizada y otra pequeña) y la «Revisión del Plan Insular de Piscinas de Tenerife» del Cabildo (deportestenerife.es, diciembre de 2015; tomo II, las fichas de las instalaciones) (LAG-PUB-05, «Piscina Municipal de El Polvorín de Taco», pública); leídos el 04-12-2026 |
| `natacion-sanbenito-laguna` | 2026-12-04 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Complejo Deportivo San Benito», node/9563433661, sports_centre (28.491351, -16.328426); el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv) lo pone a 7 m («Complejo Deportivo San Benito», Leopoldo de la Rosa Olivera, 4). Segunda fuente: «La Laguna Inclusiva», la guía del Ayuntamiento de La Laguna (aytolalaguna.es; «Centros deportivos accesibles») (el Centro deportivo San Benito, C/ Leopoldo de La Rosa s/n: una piscina de agua climatizada con calles de nado libre y otra pequeña con hidroterapia) y la «Revisión del Plan Insular de Piscinas de Tenerife» del Cabildo (deportestenerife.es, diciembre de 2015; tomo II, las fichas de las instalaciones) (LAG-PUB-03, pública); leídos el 04-12-2026 |
| `natacion-t3-adeje` | 2026-12-05 | OpenStreetMap, en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles): el centro del vaso de 50 m (unos 51 × 25 m) del recinto de Tenerife Top Training (28.106846, -16.751174; la tesela 14/7429/6858); OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL) pone el recinto («Tenerife Top Training», area/170337124, sports_centre) a 125 m, en una de sus pistas, y el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv), a 176 m («Tenerife Top Training Centro Deportivo», Los Acantilados, La Caleta; dado de alta el 21-08-2017). Segunda fuente: la «Revisión del Plan Insular de Piscinas de Tenerife» del Cabildo (deportestenerife.es, diciembre de 2015; tomo II, las fichas de las instalaciones) (ADE-PRI-02, «T3 Tenerife Top Training», Av. de los Acantilados, s/n, privada) y su web (tenerifetoptraining.com: piscinas al aire libre, una olímpica de 50 m con 10 calles y otra de 25 m con 6; y sus precios de acceso diario para no residentes, con el gimnasio y la piscina según la disponibilidad); leídos el 05-12-2026. Entra por decisión de Jerome (05-12-2026): es privado y vende accesos de un día |
| `natacion-tasagaya-guimar` | 2026-12-05 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Piscina de Güímar Tasagaya», area/264653915, sports_centre (28.317131, -16.404961); el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv) la pone a 4 m («Piscina Municipal Alfredo Roen Martin», Poeta Arístides Hernández Mora, 13; dada de alta el 27-09-2024). Segunda fuente: la «Revisión del Plan Insular de Piscinas de Tenerife» del Cabildo (deportestenerife.es, diciembre de 2015; tomo II, las fichas de las instalaciones) (GUI-PUB-01, «Piscina Municipal Tasagaya Güímar», Calle del Poeta Arístides Hernández Mora, 15, pública) y el Ayuntamiento de Güímar (el reglamento de uso de la piscina municipal, en guimar.es, 21-04-2026: la piscina municipal cubierta de Tasagaya, con calles de uso libre); leídos el 05-12-2026 |
| `nucleo-costa-adeje` | 2026-09-19 | OpenStreetMap, neighbourhood «Costa Adeje» |
| `nucleo-los-gigantes` | 2026-09-19 | OpenStreetMap, neighbourhood «Los Gigantes» |
| `nucleo-playa-san-juan` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `nucleo-san-andres` | 2026-09-19 | OpenStreetMap, locality «San Andres» |
| `pino-gordo-vilaflor` | 2026-10-17 | OSM node/313301148 «Pino Gordo» (tree); Turismo de Tenerife, ficha «Árboles leyenda» (Vilaflor)  [datos/entregas/lanzamiento-lugares.json] |
| `piscina-gigantes` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `piscina-guimar` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `piscina-hidalgo-norte` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `piscina-jover-tejina` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `piscinas-alcala-jaquita` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `piscinas-bajamar` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `piscinas-garachico` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `piscinas-muelle` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `piscinas-poris` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `pk-bajamar-piscinas` | 2026-09-26 | Misma regla. «Avenida del Sol», a 63 m del ancla (piscinas-bajamar, 28.5564,-16.3445; limite 150) y a 33,5 m del borde. La via de servicio que quedaba a 30 m NO cumple el margen de 3 m -esta a 2,9- y la regla entera la descarta. |
| `pk-poris-abona` | 2026-09-26 | Regla de aparcamientos sin red: la via rodada CON NOMBRE mas cercana al ancla oficial (28.164247,-16.431573, ficha de Playa El Poris) que cumpla el limite y el margen de 3 m. Es «Calle Martin Rodriguez», a 58 m del ancla (limite 80) y a 46,8 m del borde. La ficha oficial de la playa da su direccion en esa misma calle, Martin Rodriguez 14. La via sin nombre que quedaba a 35 m se descarta: el extracto no trae access ni service, asi que no se puede saber si es privada. |
| `playa-abriguitos` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Baño 2025 (nombre oficial y calidad del agua) · Google Places (coordenada)  [playastenerife.json · altas] |
| `playa-agua-dulce` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `playa-americas` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-antequera` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-barqueros-buenavista` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-beril` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `playa-bobo` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Baño 2025 (nombre oficial y calidad del agua) · Google Places (coordenada)  [playastenerife.json · altas] |
| `playa-cabezo` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-cabezo-medano` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Baño 2025 (nombre oficial y calidad del agua) · Google Places (coordenada)  [playastenerife.json · altas] |
| `playa-caleton-sauzal` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `playa-callao` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-callao-arona` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-camison` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-candelaria` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Baño 2025 (nombre oficial y calidad del agua) · Google Places (coordenada)  [playastenerife.json · altas] |
| `playa-charcada` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Baño 2025 (nombre oficial y calidad del agua) · Google Places (coordenada)  [playastenerife.json · altas] |
| `playa-chimisay` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `playa-confital` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-diego-hernandez` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-enramada` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Baño 2025 (nombre oficial y calidad del agua) · Google Places (coordenada)  [playastenerife.json · altas] |
| `playa-fajana-realejos` | 2026-09-21 | Ficha de la playa con UTM 28N X 344.464,66 Y 3.142.340,56 y DMS 28°23'53.6"N 16°35'15.6"W. Coincide al septimo decimal con la que ya traia la ficha |
| `playa-galletas` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Baño 2025 (nombre oficial y calidad del agua) · Google Places (coordenada)  [playastenerife.json · altas] |
| `playa-grande-abades` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `playa-guincho` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `playa-guios` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-igueste-san-andres` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-jaca` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `playa-jaquita` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-jaquita-medano` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Baño 2025 (nombre oficial y calidad del agua) · Google Places (coordenada)  [playastenerife.json · altas] |
| `playa-jardin` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-la-caleta-adeje` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-las-aguas` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `playa-las-bajas` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-las-gaviotas` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-los-patos` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-martianez` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Baño 2025 (nombre oficial y calidad del agua) · Google Places (coordenada)  [playastenerife.json · altas] |
| `playa-muelle-garachico` | 2026-11-22 | Turismo de Tenerife (webtenerife.co.uk, Playa del Muelle: 28° 22' 15.09'' N 16° 46' 4.87'' W, consultado el 21-11-2026); cae en la parcela del Catastro 38015A00109019 «EL GUINCHO» (ovc.catastro.meh.es, 22-11-2026) |
| `playa-nea` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Baño 2025 (nombre oficial y calidad del agua) · Google Places (coordenada)  [playastenerife.json · altas] |
| `playa-pinta` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Baño 2025 (nombre oficial y calidad del agua) · Google Places (coordenada)  [playastenerife.json · altas] |
| `playa-puertito` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-puertito-adeje` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-puerto-santiago` | 2026-09-01 | Cuatro playas vuelven a su sitio, y sus satélites con ellas |
| `playa-punta-fraile` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `playa-punta-larga` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Baño 2025 (nombre oficial y calidad del agua) · Google Places (coordenada)  [playastenerife.json · altas] |
| `playa-radazul` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `playa-rambla` | 2026-09-01 | Cuatro playas vuelven a su sitio, y sus satélites con ellas |
| `playa-rincon` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `playa-rojas` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `playa-roques-rambla` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `playa-san-telmo` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Baño 2025 (nombre oficial y calidad del agua) · Google Places (coordenada)  [playastenerife.json · altas] |
| `playa-socorro` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `playa-socorro-guimar` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `playa-tabaiba` | 2026-09-06 | Google Places (nombre, coordenada y contenido de las reseñas)  [playastenerife.json · altas] |
| `playa-torviscas` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `puerto-colon-adeje` | 2026-09-26 | OSM del repositorio: el punto de la marina «Puerto Colon». El pin viejo estaba 384 m mas alla, en mar abierto, no en la darsena. |
| `puerto-guimar` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `punta-hidalgo` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `raqueta-360-laguna` | 2026-12-05 | el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv): «360 Padel Indoor», Camino Los Pescadores, 9, Z. I. Las Torres de Taco, nave 1A (28.45226057, -16.29578344; dado de alta el 15-02-2017). Segunda fuente: su página de reservas en Playtomic (playtomic.com/clubs/360-padel-indoor: seis pistas de pádel de cristal bajo techo, en el Camino Los Pescadores, 9); leídos el 05-12-2026 |
| `raqueta-barrancosantos-santacruz` | 2026-12-05 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Complejo deportivo Barranco de Santos», area/1431040914, sports_centre (28.464574, -16.257497); en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), a 13 y a 21 m de dos pistas. Segunda fuente: Diario de Avisos (27-06-2026: el complejo del Servicio de Deportes del Ayuntamiento de Santa Cruz, con cinco pistas de pádel, tres de ellas cubiertas, que se reservan en santacruzentrena.es); leído el 05-12-2026 |
| `raqueta-camel-sanmiguel` | 2026-12-06 | Marcador de Jerome en Google Maps, captura del 06-12-2026 (28.0527385, -16.6152995; el «Cerca de…» nombra un negocio y no se copia; «Dirección cercana: Camel Padel Indoor, C. la Isa, 38, 38639 Llano del Camello, Santa Cruz de Tenerife»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), a 16 m de la calle La Isa. Segunda fuente: su página de reservas en Playtomic (playtomic.com/clubs/camel-padel-indoor: «CAMEL PADEL INDOOR», calle La Isa, 38, 38639, con cinco pistas de pádel cubiertas, clases y escuela de pádel); leída el 06-12-2026 |
| `raqueta-cdo-puerto` | 2026-12-05 | el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv): «Club de Tenis Puerto de la Cruz», calle Hibisco, 4 (28.40954031, -16.53973164; dado de alta el 09-05-2016; su web, cdopuertodelacruz.com, no se ha podido leer). Segunda fuente: padeldir.com (el «Centro Deportivo y de Ocio Puerto de la Cruz», en la calle Hibisco, 4, con sus pistas al aire libre); leídos el 05-12-2026 |
| `raqueta-chafiras-sanmiguel` | 2026-12-06 | Marcador de Jerome en Google Maps, captura del 06-12-2026 (28.0540853, -16.6088001; el «Cerca de…» nombra un negocio y no se copia; «Dirección cercana: INDOOR CHAFIRAS CLUB DE PADEL, C. Arujo, 16, 38639, Santa Cruz de Tenerife»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), dentro de un edificio, a 25 m de la calle Arujo. Segunda fuente: su página de reservas en Playtomic (playtomic.com/clubs/indoor-chafiras: «INDOOR CHAFIRAS», calle Arujo, 16, Las Chafiras, con tres pistas de pádel panorámicas cubiertas); leída el 06-12-2026 |
| `raqueta-greenpadel-arona` | 2026-12-06 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Green Padel», node/9137049918, fitness_centre (28.058639, -16.698960). Segunda fuente: su página de reservas en Playtomic (playtomic.com/clubs/green-padel: «Green Padel», urbanización Colinas de Guaza, 6, Los Cristianos, con cuatro pistas de pádel al aire libre e iluminación para jugar de noche); leídos el 06-12-2026 |
| `raqueta-happydays-arona` | 2026-12-06 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Happy Days Tennis», area/110955704, pitch (28.014017, -16.649948, el centro). Segunda fuente: su página de reservas en Playtomic (playtomic.com/clubs/happy-days: «Happy Days», calle Otero, 4, Arona, tenis) y livetheworld.com (sus tres pistas de tenis de césped artificial); leídos el 06-12-2026 |
| `raqueta-laflorida-arona` | 2026-12-06 | el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv): «Club de Tenis La Florida», carretera general TF-28 Sur, 1, Valle San Lorenzo-La Florida (28.08550767, -16.66856802; dado de alta el 09-05-2016); en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), a 40 m de las pistas. Segunda fuente: su página de reservas en Playtomic (playtomic.com/clubs/club-de-padel-la-florida: «Club de Pádel La Florida», calle Tamargada, 105, Arona, con cuatro pistas de pádel panorámicas al aire libre, y pickleball); leídos el 06-12-2026 |
| `raqueta-lasarenas-puerto` | 2026-12-05 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Club de tenis y padel Las Arenas», area/86039889, sports_centre (28.398914, -16.547958); el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv) lo pone a 4 m («Club Tenis y Padel Las Arenas», carretera general TF-312 Puerto de la Cruz-Las Arenas, 129; dado de alta el 30-01-2019). Segunda fuente: su página de reservas en Playtomic (playtomic.com/clubs/club-padel-y-pickleball-las-arenas: tres pistas de pádel y dos de tenis); leídos el 05-12-2026 |
| `raqueta-laspalmeras-guimar` | 2026-12-05 | el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv): «Club de Padel Las Palmeras», avenida Ingeniero Manuel González, 2 (28.29470135, -16.37759483; dado de alta el 27-09-2024; su web, tiendapadelpoint.com). Segunda fuente: su página de reservas en Playtomic (playtomic.com/clubs/las-palmeras-guimar-2-0: «Las Palmeras Guimar 2.0», cinco pistas de pádel al aire libre, en la avenida Ingeniero Manuel González, 1); leídos el 05-12-2026 |
| `raqueta-miramar-realejos` | 2026-12-05 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Club Miramar», area/707934556, sports_centre (28.401847, -16.577109); en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), las pistas más cercanas quedan a 74 m. Segunda fuente: su página de reservas en Playtomic (playtomic.com/clubs/club-miramar: tres pistas de tenis, tres de pádel de cristal, un espacio de fútbol sala, un jardín con piscina y su cafetería, en la calle Tulipanes, 2); leídos el 05-12-2026 |
| `raqueta-miraverde-adeje` | 2026-12-06 | el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv): «Tenis Club Miraverde», calle El Laurel, 6, Miraverde (28.09170567, -16.72655178; dado de alta el 09-05-2016); OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL) tiene a 30 m «Tennisplatz» (node/7154144753, como restaurante); en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), tres pistas del tamaño de una de tenis a menos de 31 m (y otra, de 40 × 20 m, a 47 m). Segunda fuente: la guía de empresas del Ayuntamiento de Adeje (empresas.adeje.es: «Club de Tenis Miraverde», calle Laurel (El), 6, Miraverde, Fañabé); leídos el 06-12-2026 |
| `raqueta-northpadel-icod` | 2026-12-06 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «North Padel Club», node/13947773501, sports_centre (28.368117, -16.702758). Sin segunda fuente: no está en el fichero del Cabildo ni en Playtomic (la página «north-padel-club» de Playtomic es de un club de Toronto). Entra con una sola fuente porque lo decidió Jerome (06-12-2026, 13:47, «North Padel Club»); leído el 06-12-2026 |
| `raqueta-principes-realejos` | 2026-12-05 | Marcador de Jerome en Google Maps, captura del 05-12-2026 (28.3793277, -16.5883902; el «Cerca de…» nombra un negocio y no se copia; «Dirección cercana: Club de Pádel Los Príncipes, C. Pablo García García, 27, 38416 Los Realejos»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), a 27 m de la calle Pablo García García y a 55 m de una pista. Segunda fuente: su página de reservas en Playtomic (playtomic.com/clubs/club-de-padel-los-principes: «Club de Pádel Los Príncipes», calle Pablo García García, 27, Los Realejos, con tres pistas de pádel e iluminación para jugar de noche); leída el 05-12-2026 |
| `raqueta-sanmiguel-sanmiguel` | 2026-12-06 | el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv): «Club de Padel San Miguel», avenida Lucio Díaz Flores Feo, 45, Z. I. Llano del Camello (28.05534365, -16.61731248; dado de alta el 15-02-2017; su web, clubdepadelsanmiguel.com); en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), a 5 m de las pistas. Segunda fuente: su página de reservas en Playtomic (playtomic.com/clubs/club-de-padel-san-miguel: «Club De Pádel San Miguel», avenida Lucio Díaz Flores Feo, s/n, con siete pistas de pádel de cristal al aire libre); leídos el 06-12-2026 |
| `raqueta-tecnisur-laguna` | 2026-12-05 | Marcador de Jerome en Google Maps, captura del 05-12-2026 (28.4584644, -16.2996652; el «Cerca de…» nombra un negocio y no se copia; «Dirección cercana: Tecnisur padel, C. Puntagorda, 9B, 38108 La Laguna»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), dentro de un edificio, a 6 m de la calle Garafía y a 102 m de la calle Puntagorda. Segunda fuente: su página de reservas en Playtomic (playtomic.com/clubs/tecnisur: «Tecnisur», calle Garafía, 6, 38108 La Laguna, con seis pistas de pádel cubiertas); leída el 05-12-2026 |
| `raqueta-tenier-santacruz` | 2026-12-05 | el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv): «Canarias Tennis Academy», Camino El Llanito, Los Campitos (28.48503497, -16.26072383; dado de alta el 20-02-2017); en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), a 5 m de una pista. Segunda fuente: su página de reservas en Playtomic (playtomic.com/clubs/tenier-tennis-academy: «TENIER Los Campitos», cinco pistas de tenis de tierra batida, en la calle El Llanito, junto al campo de fútbol, y sus torneos); leídos el 05-12-2026 |
| `raqueta-tenisur-adeje` | 2026-12-06 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Centro Deportivo Tenisur», node/1452242213, sports_centre (28.077816, -16.727811); el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv) lo pone a 26 m («Centro Deportivo Tenisur», avenida Austria, 9, San Eugenio Alto; 28.07804438, -16.72774262; dado de alta el 05-07-2016; su web, centrodeportivotenisur.com, no se ha podido leer); en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), tres pistas del tamaño de una de tenis, a 8, 19 y 20 m de la fila del fichero. Segunda fuente: el Ayuntamiento de Adeje (adeje.es, sus clubes deportivos: en squash, el «C.D. Juan Dámaso Sport Center (TENISUR)»; y su guía de empresas, empresas.adeje.es: «Centro Deportivo Tenisur», avenida Austria, 9, Costa Adeje-San Eugenio) y padeldir.com («Tenisur», avenida Austria, 9, con sus pistas de pádel); leídos el 06-12-2026 |
| `raqueta-toppadel-adeje` | 2026-12-06 | Marcador de Jerome en Google Maps, captura del 06-12-2026 (28.1043207, -16.7516013; el «Cerca de…» nombra un negocio y no se copia; «Dirección cercana: Top Padel Adeje, Tenerife Top Training T3 ( al lado de la rotonda, Av. de los Acantatilados s/n. La Caleta ,Adeje La entrada a Top Padel Adeje es por la parte, baja del Centro, 38679 Adeje, Santa Cruz de Tenerife» (así, en la captura)); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), a 12 m de la avenida de los Acantilados. Segunda fuente: su página de reservas en Playtomic (playtomic.com/clubs/top-padel-adeje: «Top Pádel Adeje», avenida de los Acantilados, s/n, La Caleta, con la entrada por la parte de abajo del centro Tenerife Top Training; cuatro pistas de pádel de cristal al aire libre) y la del Tenerife Top Training (tenerifetoptraining.com: «4 crystal padel courts»); leídas el 06-12-2026 |
| `raqueta-wurko-santacruz` | 2026-12-05 | el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv): «Helth Spacenta Cruz Padel» (así, en el fichero), Subida al Mayorazgo, 27, P. I. El Mayorazgo (28.44393812, -16.28527337; dado de alta el 15-02-2017; su web, wurkopadeltenerife.com). Segunda fuente: su página de reservas en Playtomic (playtomic.com/clubs/wurkopadel: 11 pistas de cristal y su escuela de pádel, en la Subida al Mayorazgo, 27); leídos el 05-12-2026 |
| `rocodromo-centroescalada-laguna` | 2026-12-03 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Centro de escalada tenerife», node/11051517751, fitness_centre (28.475118, -16.306112); la guía de turismo de Barceló («Escalada en Tenerife»: el Centro de Escalada Tenerife, Avda. de los Menceyes, 113, San Cristóbal de La Laguna, con 250 m² escalables y 8.000 presas, entre vías y zona de boulder) y Yumping (el Rocódromo El Muro, Avenida Los Menceyes, 113, 38205 La Laguna: 20 vías de unos 11 m de altura media y una zona de búlder), las dos leídas el 03-12-2026. En las teselas de OpenStreetMap de la app, dentro de un edificio, a 28 m de la Avenida de los Menceyes y a 91 m de la Parroquia de Nuestra Señora de Gracia |
| `rocodromo-laroquita-laguna` | 2026-12-05 | Marcador de Jerome en Google Maps, captura del 05-12-2026 (28.4938765, -16.3114652; «Cerca de Real Santuario del Santísimo Cristo de La Laguna»; «Dirección cercana: Rocódromo La Roquita, Cam. la Rúa, 16, 38201 La Laguna»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), a 6 m del Camino La Rúa. Segunda fuente: canariasclimb.com («Rocódromos de Tenerife», actualizada el 29-06-2026: el «Rocódromo La roquita», en La Laguna, en el camino la Rúa, entre los rocódromos privados, orientado a familias, niños y eventos); y la ficha de Infoisinfo, que lo pone en el Camino La Rúa, 16; leídas el 05-12-2026 |
| `rocodromo-racoon-santacruz` | 2026-12-03 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Racoon Climbing», node/12519434005, sports_centre (28.463608, -16.254069); y climbing.place (la ficha de Racoon Climbing: un rocódromo de búlder en el centro de Santa Cruz de Tenerife, en la Avenida de San Sebastián, 38005; leída el 03-12-2026). En las teselas de OpenStreetMap de la app, dentro de un edificio, a 6 m de la Avenida de San Sebastián y a 113 m de la Plaza de San Sebastián |
| `roque-bodegas` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `ruta-anaga-taganana` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `san-juan` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `san-marcos` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `sendero-roque-bodegas` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `sendero-roque-conde` | 2026-09-28 | Ayuntamiento de Adeje, costa-adeje.es/es/naturaleza/roque-del-conde: «Inicio: Calle Vento (Arona)». Coordenada publicada por el propio ayuntamiento. |
| `super-mercadona-tacoronte` | 2026-09-28 | Jerome, 28 de septiembre de 2026: captura de Google Street View (junio de 2026) con el rotulo de MERCADONA y la entrada a la vista, coordenada del propio visor 28 28 43.0 N 16 24 47.7 W. Coincide a 1,2 m con el nodo de OSM node/903016696. |
| `surf-almaciga` | 2026-09-01 | Cuatro playas vuelven a su sitio, y sus satélites con ellas |
| `surf-benijo` | 2026-09-01 | Cuatro playas vuelven a su sitio, y sus satélites con ellas |
| `surf-bollullo` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `surf-callao-salvaje` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `surf-playa-socorro` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `tea-tenerife` | 2026-09-27 | OSM del repositorio: «Tenerife Espacio de las Artes» (arts_centre), el nombre exacto de la ficha, a 45 m del pin redondo. Unico con ese nombre en la isla. |
| `tejita` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `teresitas` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `terrero-alvarez-santaursula` | 2026-11-27 | Censo de instalaciones deportivas de la isla de Tenerife (Cabildo de Tenerife, datos.tenerife.es, CC BY), instalación 380393011 «Terrero de Lucha El Calvario», dato de 2019; OpenStreetMap (extracto de Geofabrik del 26-09-2026) lo pone a 6 m (area/356779260, «Terrero de El Calvario»); el nombre, el de RTVC («el terrero de lucha José Álvarez Gutiérrez de Santa Úrsula», final del Trofeo «Pancho Camurria», 19-04-2026) |
| `terrero-araya-candelaria` | 2026-11-30 | Marcador de Jerome en Google Maps, captura del 30-11-2026 (28.3624849, -16.3956081; «Junto a CEIP Araya, Araya»; «Dirección cercana: Terrero de Lucha Canaria de Araya, 38540 Araya, Santa Cruz de Tenerife»; 9J63+XQR Araya); OpenStreetMap (extracto de Geofabrik del 26-09-2026) pone el centro de su área (area/572107039 «Terrero de Lucha Araya») a 22 m; la dirección, la de la página del Ayuntamiento de Candelaria («Terrero de lucha canaria de Araya»: «Calle Simón Higuera Mederos, s/n. Araya»); el nombre, el de esa página |
| `terrero-benildofrias-fasnia` | 2026-11-29 | Marcador de Jerome en Google Maps, captura del 29-11-2026 (28.2352883, -16.4393429; «Cerca de Consultorio Local Fasnia, Fasnia»; «Dirección cercana: Campo de Lucha "Benildo Frías", C. Emiliano Diaz Castro, 32, 38570 Fasnia»); en OpenStreetMap no está; el nombre, el de eldiario.es («el terrero Benildo Frías de Fasnia», junio de 2026) |
| `terrero-canteras-laguna` | 2026-11-26 | Censo de instalaciones deportivas de la isla de Tenerife (Cabildo de Tenerife, datos.tenerife.es, CC BY), instalación 380239013 «Terrero Lucha Las Canteras», dato de 2019; el nombre, el de la página del Club de Lucha Canaria UniVlag (Universidad de La Laguna) |
| `terrero-cesarrodriguez-arafo` | 2026-11-29 | Marcador de Jerome en Google Maps, captura del 29-11-2026 (28.3343380, -16.4215209; «Dirección cercana: Terrero Lucha Canaria César Rodriguez, Av. Reyes de España, 51, 38550 Arafo»); en OpenStreetMap no está; el nombre, el del programa de las fiestas de Arafo de 2026 («Terrero César Rodríguez», 16-08-2026) y el de las jornadas de los Juegos Cabildo de 2025-26 («César Rodríguez (Arafo)») |
| `terrero-chaval-laguna` | 2026-11-27 | Guía agroturística «La Laguna Ecotours: Valle de Guerra» (Ayuntamiento de San Cristóbal de La Laguna, turismo.aytolalaguna.es, 2023), parada A del itinerario complementario, «Terrero de lucha de Valle de Guerra»: X 364837, Y 3156170 (UTM 28N); sus paradas de la iglesia del Rosario y de la Casa de Carta casan con OpenStreetMap a 3 y 7 m. El marcador de Jerome («Cerca de Terrero de Lucha Valle de Guerra») queda a 117 m |
| `terrero-marianito-guimar` | 2026-11-29 | Marcador de Jerome en Google Maps, captura del 29-11-2026 (28.3172939, -16.4053465; «Frente a Biblioteca Pública Municipal, Güímar»; «Dirección cercana: C. del Poeta Aristides Hernandez Mora, 13, 38500 Güímar»); OpenStreetMap (extracto de Geofabrik del 26-09-2026) lo pone a 22 m, y el marcador cae dentro del rectángulo de su área (area/193045283, «Terrero Insular de Lucha»); el nombre, el de la placa de 2017 (Diario de Avisos, junio de 2017: «la nueva denominación del terrero de lucha de Güímar como terrero Mariano Díaz Hernández “Marianito”») y el alias, el de RTVC («El Terrero Mariano Díaz de Tasagaya», final de la Liga CaixaBank de Tenerife de Segunda Categoría, 28-02-2026) |
| `terrero-mencey-tegueste` | 2026-11-28 | Censo de instalaciones deportivas de la isla de Tenerife (Cabildo de Tenerife, datos.tenerife.es, CC BY), instalación 380466008 «Terrero Insular Mencey Tegueste», dato de 2019; OpenStreetMap (extracto de Geofabrik del 26-09-2026) lo pone a 7 m (area/496986244, «Terrero Insular Mencey Tegueste») |
| `terrero-municipal-victoria` | 2026-11-27 | Censo de instalaciones deportivas de la isla de Tenerife (Cabildo de Tenerife, datos.tenerife.es, CC BY), instalación 380511006 «Terrero Municipal de Lucha La Victoria», dato de 2019; OpenStreetMap (extracto de Geofabrik del 26-09-2026) lo pone a 5 m (area/432734354, «Terrero Municipal de Lucha y Deportes»); el alias, el de RTVC («el Terrero de Acentejo, en La Victoria», Torneo DISA-Gobierno de Canarias de 2026) |
| `terrero-panchosuarez-sct` | 2026-11-26 | Marcador de Jerome en Google Maps, captura del 26-11-2026 (28.4812111, -16.2601237; «Dirección cercana: Terrero Insular de lucha Pancho Suárez., Carr. los Campitos, s/nº, 38170 Santa Cruz de Tenerife») |
| `terrero-pollito-granadilla` | 2026-11-27 | Censo de instalaciones deportivas de la isla de Tenerife (Cabildo de Tenerife, datos.tenerife.es, CC BY), instalación 380178022 «Terrero Municipal de Lucha Polito», dato de 2019; OpenStreetMap (area/4804644, «Terrero de lucha Pollito de la Barriada», extracto de Geofabrik del 26-09-2026) lo pone a 22 m; el nombre, el de RTVC («el terrero de Ángel Armas "Pollito de la barriada" de San Isidro», 2025) |
| `terrero-santiagoyanes-puerto` | 2026-11-27 | Censo de instalaciones deportivas de la isla de Tenerife (Cabildo de Tenerife, datos.tenerife.es, CC BY), instalación 380282037 «Terrero Lucha "Santiago Yanes"», dato de 2019; OpenStreetMap (extracto de Geofabrik del 26-09-2026) lo pone a 10 m (area/210830800, «Terrero de Lucha Santiago Yanes»); el nombre, el de RTVC (fase previa del Trofeo «Pancho Camurria», abril de 2026) y el alias, el de Diario de Avisos («el terrero Santiago Yanes de Punta Brava», 2019) |
| `terrero-tomasgonzalez-sanmiguel` | 2026-11-27 | Censo de instalaciones deportivas de la isla de Tenerife (Cabildo de Tenerife, datos.tenerife.es, CC BY), instalación 380355026 «Terrero Municipal de Lucha Canaria San Miguel de Abona», dato de 2019; el nombre, el de RTVC («el terrero Tomás González de San Miguel de Abona», 2025) |
| `turismo-cv-pedregales` | 2026-09-27 | OSM del repositorio: «Centro de Visitantes Los Pedregales» (information), a 21 m de la coordenada redonda anterior. Elemento unico con ese nombre en el extracto. |
| `wc-benijo` | 2026-09-01 | Cuatro playas vuelven a su sitio, y sus satélites con ellas |
| `wc-duque` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `wc-garachico` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `wc-gigantes` | 2026-09-19 | OpenStreetMap, neighbourhood «Los Gigantes» (misma que nucleo-los-gigantes) |
| `wc-las-vistas` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `wc-medano` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `wc-punta-hidalgo` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `wc-san-juan` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `wc-teresitas` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `wc-troya` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `windsurf-el-poris` | 2026-09-20 | Turismo de Tenerife, ficha Playa Grande (Arico), DMS y UTM 28N; empujada 8 m a tierra sobre el segmento de costa |
| `windsurf-la-tejita` | 2026-09-06 | Censo Nacional de Zonas de Aguas de Bano 2025 · Bandera Azul 2026 · Google Places (listas de playas y charcos, «ninguna coordenada estimada»)  [listasplayascharcos.md] |
| `yoga-abora-arona` | 2026-12-07 | Marcador de Jerome en Google Maps, captura del 07-12-2026 (28.0532364, -16.7174454; el «Cerca de…» nombra un negocio y no se copia; «Dirección cercana: C. Barranquillo, 38650 Los Cristianos, Santa Cruz de Tenerife»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), dentro de un edificio, a 11 m de la calle Barranquillo. Fuentes: su web (aborayoga.com: «C/Barranquillo, 22, Los Cristianos, Arona»; una asociación sin ánimo de lucro con clases de kundalini yoga, vinyasa yoga, pilates y chi kung, todas en español y algunas también en inglés y en italiano; y la clase suelta, a 10 €) y el directorio de yogaes.com (Abora Yoga Asociación, «C/ Barranquillo nº 22, Los Cristianos Arona»); leídas el 07-12-2026 |
| `yoga-acrosense-laguna` | 2026-12-07 | Marcador de Jerome en Google Maps, captura del 07-12-2026 (28.4857444, -16.3179186; el «Frente a…» nombra un negocio y no se copia; la «Dirección cercana» nombra otro negocio y solo se copia su calle: «C. San Juan, 53, 38203 La Laguna»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), dentro de un edificio, a 9 m de la calle San Juan. Fuentes: su web (acrosense.yoga: calle San Juan 53, sus clases de vinyasa, hatha y acroyoga, y una clase a 15 € entre sus bonos) y wellna2020.com («Acrosense Yoga Studio», C/ San Juan, 53, con vinyasa, hatha y acroyoga); leídas el 07-12-2026 |
| `yoga-almazen-arona` | 2026-12-07 | el fichero «Centros deportivos y de ocio en Tenerife» de los datos abiertos del Cabildo (CC BY; datos/cabildo/centros-deportivos-y-de-ocio-en-tenerife.csv): «Gimnasio El Almazen», Calle Noruega, 66, Los Cristianos, Ed. Primavera (28.05515739, -16.72337293; dado de alta el 09-05-2016 y actualizado el 09-07-2018); no está en OpenStreetMap; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), a 7 m de la calle Noruega y a 1 m del borde de un edificio. Su web y las otras fuentes dan el 68 de la misma calle; Jerome, el 07-12-2026, eligió el punto del fichero. Segunda fuente: su web (almazen.info: «¿Estás de paso en Tenerife, de vacaciones o solo quieres participar en una clase? Puedes asistir también en clases sueltas.», la clase suelta a 12 €, y los talleres de yoga o de iniciación a las artes marciales) y yogafinder.com (Alma Zen, C/Noruega 68, Los Cristianos: una asociación cultural sin ánimo de lucro con yoga, aikido y artes marciales chinas, kung fu y taijiquan; «People in holidays are welcome and can get a single class or an 8 class voucher»); leídas el 07-12-2026 |
| `yoga-ashtangashala-santacruz` | 2026-12-07 | Marcador de Jerome en Google Maps, captura del 07-12-2026 (28.4663932, -16.2508858; «Cerca de Consulado de la República Argentina En Tenerife, En Zona Centro, Santa Cruz de Tenerife»; «Dirección cercana: Tenerife Ashtanga Shala, C. Imeldo Serís, 52, 38003 Santa Cruz de Tenerife»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), dentro de un edificio, a 10 m de la calle de Imeldo Serís. Fuentes: su web (tenerifeashtangashala.com: «C/ Imeldo Serís, 52», el estilo Mysore, y en sus horarios y tarifas, la clase suelta y las clases ilimitadas de una semana) y el directorio de yogaes.com («Ashtanga Yoga Santa Cruz de Tenerife», C/ Imeldo Serís 52: «Clases diarias estilo mysore»); leídas el 07-12-2026 |
| `yoga-salanativa-medano` | 2026-12-07 | Marcador de Jerome en Google Maps, captura del 07-12-2026 (28.0459006, -16.5383087; el «Junto a…» nombra un negocio y no se copia; la «Dirección cercana» nombra otro negocio y solo se copia su calle: «C. Viera y Clavijo, 4, 38612 El Médano»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), a 3 m de la calle Viera y Clavijo y a 2 m del borde de un edificio. Fuentes: su web (esencianativa.es/sala-nativa: «Calle Viera y Clavijo 4, 38612, El Medano»; clases de vinyasa, yin yoga y hatha vinyasa, pequeñas, con esterillas y accesorios en la sala; y la clase suelta, de 60 minutos, a 20 €; es la dirección de la tienda Esencia Nativa, y en la web la sala va en una sección propia, junto a la tienda: Jerome, el 07-12-2026, la mete), elmedanolive.com («Sala Nativa Yoga», C. Viera y Clavijo, 4, El Médano) y la web de Magma Yoga (magmayoga.com: su clase de vinyasa en la Sala Nativa, en la calle Viera y Clavijo); leídas el 07-12-2026 |
| `yoga-tushala-puerto` | 2026-12-07 | Marcador de Jerome en Google Maps, captura del 07-12-2026 (28.3990092, -16.5498351; el «Cerca de…» nombra un negocio y no se copia; la «Dirección cercana» nombra otro negocio y solo se copia su calle: «Carretera las arenas, 120, 38409 Puerto de la Cruz»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), dentro de un edificio, a 47 m de la carretera general Puerto Cruz-Las Arenas y a 23 m de la calle de José Artesano. Fuentes: su web (tushala.com: «Crta. General Puerto Cruz-Las Arenas 124, local 6», sus estilos, la clase suelta y que en el centro del Puerto atienden en español, inglés y polaco), la de su programa de ashtanga (ashtangayogatenerifenorte.com: el Studio TuShala, en la misma dirección, con su clase suelta) y wellna2020.com (sus estilos, y que enseñan en inglés cuando hace falta); leídas el 07-12-2026 |
| `yoga-vitalzen-santacruz` | 2026-12-07 | Marcador de Jerome en Google Maps, captura del 07-12-2026 (28.4694726, -16.2518317; el «Cerca de…» nombra un negocio y no se copia; «Dirección cercana: VitalZen Pilates, C. el Pilar, 20, 38002 Santa Cruz de Tenerife»); no está en OpenStreetMap ni en el fichero del Cabildo; en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), a 7 m de la calle de El Pilar. Fuentes: su web (vitalzenpilates.es: el centro, en la calle El Pilar, 20, con máquinas Reformer, grupos de siete como mucho, la primera clase gratis y bonos de cuatro sesiones) y la de su centro hermano (vitalzenfitness.com: «Studio Calle El Pilar, 20 · Santa Cruz»); leídas el 07-12-2026 |
| `yoga-yogasastra-puerto` | 2026-12-07 | OpenStreetMap, el extracto de Geofabrik con datos del 26-09-2026 (datos/osm-geofabrik/osm/osm_pois_tenerife.json; ODbL): «Yogasastra», node/5792895382, fitness_centre (28.412549, -16.530245); en las teselas de OpenStreetMap de la app (mapa/tenerife-osm.pmtiles), dentro de un edificio, a 13 m de la calle Doctor Celestino González Padrón; el marcador de Jerome (captura del 07-12-2026: 28.4125909, -16.5302252; «Frente a Iglesia de Nuestra Señora de la Paz, Puerto de la Cruz»; la «Dirección cercana» nombra otro negocio y solo se copia su calle: «Calle Dr. Celestino Gonzàlez Padrón, 10, 38400 Puerto de la Cruz») cae a 5 m. Segunda fuente: su web (yogasastra.com: la sede del Puerto, C/ Dr. Celestino González Padrón, local 4, Residencial Costa de la Paz; profesores de yoga Iyengar; clases de iniciación, intermedias y de terapéutico; y la clase suelta) y el directorio de yogaes.com (Yogasastra: «Disciplina: Yoga Iyengar»); leídas el 07-12-2026 |

**Estas no se vuelven a pedir.** `auditar_redondeo.py` las deja en paz aunque
estén escritas con pocos decimales: la precisión de una fuente es la que es.

Y no hace falta acordarse de apuntarlas: `tools/fijar_coordenada.py` escribe
el apunte solo cuando aplica una coordenada, con la fuente que se le pase
detrás de la `#`. Si no se le da fuente, avisa de que no la apunta.

### De dónde salieron las 130 primeras (21 de septiembre)

No se han inventado: se han sacado de los ficheros de fuente que ya se
habían entregado y aplicado, y **se ha comprobado que la coordenada de hoy
sigue siendo la que traía la fuente**. De 119 así, ninguna había cambiado
después y ninguna había desaparecido.

| fichero de origen | qué traía |
|---|---|
| `playastenerife.json` | 40 altas y 4 correcciones de coordenada, cada una con su campo `fuente`: Censo Nacional de Zonas de Aguas de Baño 2025 del Servicio Canario de la Salud, Bandera Azul 2026 y Google Places |
| `listasplayascharcos.md` | las tablas de playas y charcos con su coordenada, bajo la línea «**ninguna coordenada estimada**» |
| `parche2coordenadas.md` | las 4 de Anaga y Rambla de Castro que estaban corridas, con la comprobación cruzada contra `mir-rambla-castro` |
| el historial de git | las 14 corregidas a propósito, con el commit que dice por qué |

Las que vinieron después llevan su fuente en la tabla de arriba, una a una.

**Una precisión, para no decir más de lo que es.** `listasplayascharcos.md`
lista las playas por nombre y coordenada, no por id, así que el
emparejamiento se hizo por **coordenada exacta**. Una ficha que comparte
punto con una playa verificada —su webcam, su ficha de accesibilidad, el
spot de surf que está en esa misma arena— hereda la verificación **del
punto**. Lo verificado es que ese punto es el de esa playa; que la ficha
deba estar ahí es otra cosa y no se afirma.

### Una cosa que conviene saber: las orientaciones de playa

De las **99** filas de `PLAYAS_ORIENTACION`, **87 son deducidas**, no
verificadas. Lo dice el propio fichero que las trajo,
`orientaciones65.json`: *«las 65 las produjo un modelo de lenguaje
(Gemini). 11 tienen respaldo publicado que verifiqué abriendo la fuente, 1
se hereda por vecindad de una verificada, y 53 son deducción auditada por
coherencia con las vecinas»*. Por eso van todas con `deducida:true`, que es
lo honesto.

`ori` alimenta el cálculo de si una playa está resguardada del viento de
hoy. **No es un dato decorativo.** Las 12 escritas a mano sí están
comprobadas; de las otras 87, once tienen respaldo y el fichero no dice
cuáles, así que desde aquí no se pueden separar.

### Lo que SÍ tiene fuente oficial dentro de la propia ficha

| dato | fichas |
|---|---|
| Calidad del agua del censo de zonas de baño, con su año | **46** |
| Bandera Azul declarada | **11** |
| Socorrista declarado (sí o no, no «se desconoce») | **35** |
| Orientación de playa escrita a mano (las otras 87 son deducidas) | **12** |

## 1 · Con cuánta precisión está escrita cada coordenada

Decimales **significativos** —los ceros de la derecha no cuentan— del eje
menos preciso de cada ficha. Es la cuenta entera de los 1144, no un umbral:

| decimales | cuadrícula | fichas |
|---|---|---|
| 1 | ~11 km | **2** |
| 2 | ~1,1 km | **29** |
| 3 | ~110 m | **131** |
| 4 | ~11 m | **542** |
| 5 | ~1 m | **62** |
| 6 | ~10 cm | **349** |
| 7 | ~1 cm | **28** |
| 15 |  | **1** |

**14 son redondas a propósito**: su coordenada es un rótulo, no una
posición. El Parque Rural de Anaga son 14.419 hectáreas y la Caldera de Las
Cañadas tiene 16 km de diámetro; un sendero es un recorrido. Están declaradas
una a una con su motivo en `coordenada_de_zona`, y no se vuelven a pedir:

- `acc-paseo-cristianos` — Paseo maritimo: un recorrido de varios kilometros.
- `acc-paseo-garachico` — Paseo costero: un recorrido.
- `anaga` — Parque Rural de Anaga: 14.419 ha.
- `bici-bc5-vilaflor` — Ruta MTB: un recorrido.
- `caldeira-canadas` — La Caldera de Las Cañadas entera, unos 16 km de diametro.
- `corona-forestal` — Parque Natural Corona Forestal, el mayor espacio protegido de Canarias.
- `escal-canada-capricho` — Zona de escalada: varias vias en un sector.
- `gr131-tramo1-esperanza-caldera` — Tramo de un GR: un recorrido de kilometros.
- `kayak-punta-teno` — Tramo de costa, no un embarcadero concreto.
- `lajiales-fasnia` — Malpais: una extension.
- `nucleo-torviscas` — Barrio: la coordenada es su centro aproximado, como en los demas nucleos.
- `prtf-6-chamorga-roque-bermejo` — Sendero circular: el punto es la chincheta del recorrido.
- `riscos-chio` — Paisaje volcanico: una extension, no un punto.
- `sendero-la-orotava` — Un sendero es un recorrido.

**20 fichas tienen los dos ejes con 3 decimales o menos**: eso no es una
coordenada sacada de una fuente, es un marcador puesto a ojo. Que los dos
caigan a la vez por casualidad es una entre un millón.

### Las 10 peores: algún eje con 2 decimales o menos (~1,1 km)

| id | qué es | escrita | municipio |
|---|---|---|---|
| `ar-las-hayas` | Área Recreativa Las Hayas | 28.3500, -16.6900 | Icod de los Vinos |
| `buceo-los-gigantes` | Buceo Los Gigantes — Diving Centre | 28.2440, -16.8400 | Santiago del Teide |
| `kayak-los-gigantes` | Kayak & SUP Los Gigantes — Acantilados | 28.2440, -16.8400 | Santiago del Teide |
| `minimarket-24h-las-americas` | Seven Ways Supermarket 24h (Las Américas) | 28.066, -16.73 | Adeje |
| `mir-rambleta-teide` | Mirador La Rambleta (Teide · 3.555 m) | 28.27, -16.639 | La Orotava |
| `mirador-pino-galdo` | Mirador del Pino Galdo | 28.5600, -16.2650 | Santa Cruz de Tenerife |
| `pesca-los-gigantes` | Pesca Deportiva Los Gigantes | 28.2440, -16.8400 | Santiago del Teide |
| `pp-el-tanque` | Parapente — Despegue El Tanque (Noroeste) | 28.3450, -16.8100 | El Tanque |
| `pp-guimar` | Parapente — Ladera de Güímar (Este) | 28.3100, -16.4050 | Güímar |
| `sala-westerdahl` | Museo de Arte Contemporáneo Eduardo Westerdahl (MACEW) | 28.418, -16.55 | Puerto de la Cruz |

### Las otras 10, con 3 decimales (~110 m)

| id | qué es | escrita | municipio |
|---|---|---|---|
| `bici-agua-vilaflor` | Vilaflor — Agua y Descanso Ciclistas (1.400 m) | 28.1570, -16.6340 | Vilaflor |
| `bici-bc2-inicio` | BC-2 Ruta MTB Principiantes — Corona Forestal | 28.3720, -16.4890 | La Orotava |
| `buceo-puerto-cruz` | Buceo Puerto de la Cruz — Centro Atlantik | 28.4150, -16.5480 | Puerto de la Cruz |
| `deporte-skatepark-laguna-copernico` | Skatepark La Laguna (C/ Copérnico) | 28.4930, -16.3150 | San Cristóbal de La Laguna |
| `hiperdino-arona-montaneta` | HiperDino Valle San Lorenzo (Arona) | 28.0980, -16.6820 | Arona |
| `mercadillo-santa-cruz` | Rastro de Santa Cruz | 28.4580, -16.2490 | Santa Cruz de Tenerife |
| `parkinson-tf-granadilla` | Párkinson Tenerife — Unidad Granadilla 🤝 | 28.122, -16.579 | Granadilla de Abona |
| `parque-canino-laguna-via-ronda` | Parque Canino La Laguna (Vía Ronda) 🐾 | 28.4850, -16.3180 | San Cristóbal de La Laguna |
| `pp-izana` | Parapente — Despegue Izaña (2.200 m) | 28.3090, -16.4990 | — |
| `puerto-granadilla-comercial` | Puerto de Granadilla (Comercial) | 28.073, -16.499 | Granadilla de Abona |

## 2 · Fichas que comparten coordenada exacta

**62 grupos, 135 fichas.** La mayoría es a propósito: una playa y su
webcam, una playa y su ficha de accesibilidad, un área recreativa y su
zona de acampada, un puerto y los tres negocios que salen de él.

### 42 grupos que se explican solos

Son pares o tríos donde las acompañantes llevan prefijo conocido (`wc-`,
`acc-`, `camping-`, `surf-`, `deporte-`, `bici-`, `kayak-`, `buceo-`,
`pesca-`). No son un error.

- `teide` = `wc-teide-hoy`
- `teresitas` = `acc-playa-teresitas` = `wc-teresitas`
- `el-duque` = `acc-playa-duque` = `wc-duque`
- `benijo` = `surf-benijo` = `wc-benijo`
- `el-medano` = `wc-medano`
- `bollullo` = `surf-bollullo`
- `las-vistas` = `acc-playa-las-vistas` = `wc-las-vistas`
- `playa-socorro` = `surf-playa-socorro`
- `tejita` = `windsurf-la-tejita`
- `fanabe` = `acc-playa-fanabe`
- `almaciga` = `surf-almaciga`
- `punta-hidalgo` = `wc-punta-hidalgo`
- `sendero-chinyero` = `bici-chinyero-ruta`
- `mirador-pico-ingles` = `bici-puerto-pico-ingles`
- `siam-park` = `acc-siam-park`
- `nucleo-los-cristianos` = `wc-los-cristianos`
- `mirador-teide` = `wc-teide-parque`
- `piscinas-garachico` = `wc-garachico`
- `piscina-jover-tejina` = `acc-piscina-jover`
- `lago-martianez` = `wc-martianez`
- `loro-parque` = `acc-loro-parque`
- `playa-callao` = `surf-callao-salvaje`
- `playa-torviscas` = `acc-playa-torviscas`
- `puertito-los-abrigos` = `pesca-los-abrigos`
- `kayak-la-caleta` = `nucleo-la-caleta`
- `bici-agua-la-esperanza` = `ciudad-rosario`
- `bici-ruta-norte-garachico` = `ciudad-garachico`
- `bici-ruta-norte-buenavista` = `ciudad-buenavista`
- `bici-circular-santa-cruz` = `ciudad-santa-cruz`
- `bici-mtb-arico-volcan` = `ciudad-arico`
- `bici-puerto-bailadero` = `mir-bailadero`
- `ar-la-caldera` = `camping-la-caldera`
- `ar-ramon-caminero` = `camping-ramon-caminero`
- `ar-las-calderetas` = `camping-las-calderetas`
- `ar-la-tahona` = `camping-la-tahona`
- `ar-arenas-negras` = `camping-arenas-negras`
- `ar-san-jose-llanos` = `camping-san-jose-llanos`
- `ar-el-lagar` = `camping-el-lagar`
- `ar-los-pedregales` = `camping-los-pedregales`
- `ar-el-contador` = `camping-el-contador`
- `ciudad-orotava` = `wc-orotava`
- `nucleo-los-gigantes` = `wc-gigantes`

### 20 grupos que conviene mirar

Aquí dos fichas distintas comparten punto sin que el prefijo lo explique.
Puede ser correcto —dos cosas en el mismo sitio— o una coordenada copiada.

- `bosque-esperanza` = `ar-las-raices` = `camping-las-raices`  ·  `28.4198,-16.3784`
- `mirador-la-ruleta` = `mirador-ruleta-canadas`  ·  `28.2231,-16.6313`
- `san-juan` = `nucleo-playa-san-juan` = `wc-san-juan`  ·  `28.1816,-16.8171`
- `sendero-sentidos` = `sendero-bosque-enigmas` = `bici-anaga-cruz-carmen` = `turismo-cv-cruz-carmen`  ·  `28.53115,-16.27984`
- `sendero-afur-taganana` = `prtf-9-afur-carboneras`  ·  `28.5554,-16.2481`
- `sendero-roque-bodegas` = `roque-bodegas`  ·  `28.569,-16.2051`
- `gr131-tramo2-portillo-guajara` = `acc-teide-portillo` = `turismo-cv-portillo`  ·  `28.3045,-16.5666`
- `mercado-lagunero` = `mercadillo-la-laguna`  ·  `28.4929,-16.3135`
- `parque-garcia-sanabria` = `parque-garcia-sanabria-pet`  ·  `28.472,-16.2535`
- `parque-la-granja` = `parque-la-granja-sct`  ·  `28.4631,-16.2653`
- `park-montillo` = `parque-el-montillo`  ·  `28.4454,-16.4542`
- `mujer-san-miguel` = `ciudad-san-miguel`  ·  `28.0968,-16.616`
- `playa-puertito` = `playa-cabezo`  ·  `28.2906,-16.3779`
- `puerto-mesa-del-mar` = `nucleo-mesa-mar`  ·  `28.5025,-16.4234`
- `buceo-los-gigantes` = `kayak-los-gigantes` = `pesca-los-gigantes`  ·  `28.244,-16.84`
- `buceo-los-cristianos` = `kayak-los-cristianos` = `pesca-deportiva-los-cristianos`  ·  `28.049,-16.7195`
- `buceo-puerto-colon` = `pesca-deportiva-puerto-colon`  ·  `28.0795,-16.738`
- `deporte-medano-playa` = `bici-ruta-medano-teide`  ·  `28.0475,-16.539`
- `faro-punta-hidalgo` = `mir-punta-hidalgo`  ·  `28.5763,-16.3287`
- `acc-playa-troya` = `wc-troya`  ·  `28.0682,-16.7329`

## 3 · Pares a menos de 25 m que no comparten coordenada

**23 pares.** A esa distancia los dos pines se solapan en el mapa.

- 10 m · `gym-redgym-adeje` y `marcial-bjjaborigen-adeje`
- 10 m · `pp-la-corona` y `mir-la-corona-guimar`
- 11 m · `puertito-los-abrigos` y `zona-mariscos-los-abrigos`
- 11 m · `pesca-los-abrigos` y `zona-mariscos-los-abrigos`
- 11 m · `turismo-sct` y `pk-plaza-espana`
- 11 m · `ciudad-candelaria` y `pk-plaza-patrona-candelaria`
- 13 m · `calistenia-elmolino-icod` y `natacion-icod`
- 14 m · `rest-tipico-mirador-abona` y `pk-poris-abona`
- 15 m · `kayak-punta-teno` y `faro-teno`
- 19 m · `gas-7856-la-orotava` y `super-mercadona-orotava`
- 19 m · `deporte-orotava-parque` y `natacion-mayorazgo-orotava`
- 20 m · `deporte-arona-multideporte` y `super-hiperdino-arona-pueblo`
- 20 m · `surf-playa-jardin` y `natacion-cdat-puerto`
- 22 m · `gas-7853-adeje` y `buceo-puerto-colon`
- 22 m · `gas-7853-adeje` y `pesca-deportiva-puerto-colon`
- 22 m · `sendero-sentidos` y `acc-sendero-sentidos`
- 22 m · `sendero-bosque-enigmas` y `acc-sendero-sentidos`
- 22 m · `bici-anaga-cruz-carmen` y `acc-sendero-sentidos`
- 22 m · `acc-sendero-sentidos` y `turismo-cv-cruz-carmen`
- 22 m · `pk-plaza-europa-pc` y `playa-san-telmo`
- 23 m · `cs-arona` y `hiperdino-arona-montaneta`
- 23 m · `cs-santiago-teide` y `gas-9664-santiago-del-teide`
- 24 m · `parkinson-tf-silos` y `mercadillo-los-silos`

## 4 · El municipio que dice la ficha, contra donde cae el punto

Para cada ficha que declara un municipio —en un tramo del `cat` o en el
paréntesis del nombre— `tools/municipio.py` mira dentro de qué municipio
cae el punto, contra el polígono municipal del Cabildo. Si no es el que
dice la ficha, el punto no está donde el texto dice, o el texto se equivoca.

Salida de `node tools/auditar_municipio.js`:

```
=== el municipio que dice la ficha, contra donde cae el punto ===
  lugares....................................... 1144
    que nombran un municipio.................... 678
    de esos, comprobados contra el POLIGONO del Cabildo 668
    y con el punto en el agua: no cae en ningun municipio 10
  solo nombran una zona de varios municipios.... 15
  no declaran municipio......................... 451

  nombran una ZONA, que no es un municipio: no hay nada que comprobar
      bici-alquiler-sur             dice «Las Américas»  ·  el poligono dice «Adeje»
      ciudad-buenavista             dice «Teno»  ·  el poligono dice «Buenavista del Norte»
      hosp-hospiten-sur             dice «Las Américas»  ·  el poligono dice «Arona»
      mercadillo-las-americas       dice «Las Américas»  ·  el poligono dice «Arona»
      minigolf-parque-santiago      dice «Las Américas»  ·  el poligono dice «Arona»
      minigolf-vivo-americas        dice «Las Américas»  ·  el poligono dice «Arona»
      minimarket-24h-las-americas   dice «Las Américas»  ·  el poligono dice «Arona»
      mir-baracan                   dice «Teno»  ·  el poligono dice «Buenavista del Norte»
      mir-cherfe                    dice «Teno»  ·  el poligono dice «Buenavista del Norte»
      mir-ermita-palmar             dice «Teno»  ·  el poligono dice «Buenavista del Norte»
      mirador-maska                 dice «Teno»  ·  el poligono dice «Buenavista del Norte»
      pr-tf-52-monte-agua           dice «Teno»  ·  el poligono dice «Los Silos»
      surf-las-americas             dice «Las Américas»  ·  el poligono dice «Arona»
      turismo-cv-pedregales         dice «Teno»  ·  el poligono dice «Buenavista del Norte»
      wc-troya                      dice «Las Américas»  ·  el poligono dice «Adeje»

  LA FICHA SE CONTRADICE A SI MISMA............. 0

  EL MUNICIPIO NO CUADRA........................ 0

  OK  AUDITORIA-FINAL.md dice lo mismo

ninguna ficha nombra un municipio que no le toque

```

## 5 · Lo que NO se puede comprobar desde aquí, y por qué

Esto es la parte que faltaba en las revisiones anteriores y la que hacía
que cada semana saliera una lista nueva.

| no se puede | por qué |
|---|---|
| **Que una coordenada sea la correcta** | sólo se comprueba que caiga en tierra, dentro de Tenerife y en el municipio que dice. Un punto puede cumplir las tres cosas y estar a 300 m del sitio |
| **Que el sitio exista** | pasó con `charco-infierno-arafo` y con `montana-colorada`, que se dieron de baja. No hay forma de saberlo sin una fuente de fuera |
| **Horarios, precios y teléfonos** | cambian y no hay contra qué contrastarlos |
| **Lo que dice cada descripción** | que un pueblo sea «famoso por sus aguacates» no se puede verificar con lo que hay dentro del repositorio |
| **El municipio de 451 fichas** | no declaran ninguno en el `cat` ni en el nombre, así que no hay nada que contrastar |
| **El de 15 más** | solo nombran una zona que abarca varios municipios, no un municipio |
| **El de 10 que sí lo nombran** | el punto cae en el agua, fuera de todos los polígonos: no hay con qué compararlo |

**Las fuentes de fuera están bloqueadas** en este entorno: Wikipedia,
tenerife.es, webtenerife.com, eldia.es y los dos endpoints de Overpass dan
`000` o `403`. Todo lo de arriba sale de cruzar datos que ya estaban dentro
del repositorio.

## 6 · Lo que sí queda comprobado sobre los 1144

| comprobación | resultado |
|---|---|
| Caen dentro de la caja de Tenerife | **1144 de 1144** |
| Caen en tierra (capa `earth` de OSM) | **1135** de 1144; 9 en el agua a propósito, exentas con su motivo, y **0** que tendrían que estar en tierra (`auditar_en_el_mar.py`) |
| Ids únicos y con el formato `[a-z0-9-]` | **1144** de 1144 |
| Tienen `desc` y `cat` en los once idiomas | **1144** de 1144 |
| Referencias huérfanas desde el planificador | **0** de 161 |
| Zonas de baño sin orientación | **0** de 99 |
| `lifeguard` con un valor que no sea true/false/null | **0** |
| Colores fuera de `#rrggbb` | **0** |
| Avisos `warn` cuyo tipo no existe | **0** de 117 |
