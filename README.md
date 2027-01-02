# Tenerife Go

Guía de Tenerife en forma de PWA: un mapa con lugares de toda la isla y la
red entera de guaguas y tranvía, traducida a once idiomas, que funciona sin
conexión una vez cargada.

Publicada en GitHub Pages, en su dominio: <https://tenerifego.app/> (desde el
28 de octubre de 2026; la dirección de antes,
<https://jerome4551.github.io/tenerife-go/>, lleva a la nueva)

---

## Qué hay en el repositorio

| Fichero | Qué es |
|---|---|
| `index.html` | **La aplicación**: HTML, CSS y JavaScript en un solo fichero, y dentro los 1.169 lugares (1.150 hasta la nota 172: los miradores del Parque Nacional del Teide que no tenían ficha; 1.151 hasta el cuarto parche de la nota 167: La Ruleta, que salía dos veces; 1.148 hasta el tercer parche de la nota 167: Minas de San José, Los Azulejos y el Museo Etnográfico Juan Évora, las paradas de la ruta de los paneles del cielo que no tenían ficha; 1.147 hasta la nota 167: el mirador del Tabonal Negro, en el Teide; 1.144 hasta el bloque 6n: tres boxes de «Entrenamiento funcional» del sur, en Adeje, San Miguel de Abona y Granadilla de Abona; 1.136 hasta el bloque 6m: la categoría «Entrenamiento funcional» y ocho boxes de Santa Cruz, La Laguna, Los Realejos, Santa Úrsula y La Orotava; 1.133 hasta el bloque 6l: tres estudios de «Yoga y Pilates» del sur, en Arona y Granadilla de Abona; 1.128 hasta el bloque 6k: la categoría «Yoga y Pilates» y cinco estudios de Santa Cruz, La Laguna y Puerto de la Cruz, y las etiquetas «Yoga» y «Pilates»; 1.118 hasta el bloque 6j: diez clubes de «Pádel, tenis y squash» del sur y del noroeste, en Adeje, Arona, San Miguel de Abona e Icod de los Vinos, y la etiqueta «Squash»; 1.115 hasta el resto del bloque 6i: Tecnisur y el Club de Pádel Los Príncipes en «Pádel, tenis y squash», y La Roquita en «Escalada»; 1.107 hasta el bloque 6i: la categoría «Pádel, tenis y squash» y ocho clubes del área metropolitana, del norte y del este; 1.100 hasta el bloque 6h: siete piscinas del resto de la isla en la capa «Natación»; 1.091 hasta el bloque 6g: la categoría «Natación» y nueve piscinas del área metropolitana y del norte; 1.089 hasta el bloque 6f: dos rocódromos nuevos en la capa de escalada; 1.086 hasta el bloque 6e: tres parques de calistenia nuevos del este, y un sitio de «Deporte al aire libre» que pasa a ser parque de calistenia; 1.077 hasta el bloque 6d: nueve parques de calistenia nuevos del noroeste y el oeste; 1.067 hasta el bloque 6c: diez parques de calistenia nuevos del norte, y dos sitios de «Deporte al aire libre» que pasan a ser parques de calistenia; 1.063 hasta el bloque 6b: seis parques de calistenia nuevos del sur y dos sitios de «Deporte al aire libre» fuera; 1.062 hasta el bloque 6a: cinco parques de calistenia nuevos del área metropolitana y cuatro sitios de «Deporte al aire libre» fuera; 1.055 hasta que entraron los siete sitios de combate del este; 1.053 hasta que entraron los dos sitios de combate de Guía de Isora; 1.043 hasta que entraron los diez sitios de combate del norte; 1.044 el 27 de noviembre, hasta que se quitó Fitness work, en Candelaria, que espera a que se confirme su nombre; 1.031 con los once sitios de combate del área metropolitana, hasta que entraron los trece del sur; 1.020 con los siete gimnasios del este, hasta que entraron los once sitios de combate del área metropolitana; 1.013 con los cinco del noroeste y del oeste, hasta que entraron los siete del este; 1.008 con los doce del norte, hasta que entraron los cinco del noroeste y del oeste; 996 desde el 24 de noviembre, cuando entraron los doce gimnasios del sur, hasta que entraron los doce del norte; 984 desde el 23 de noviembre, cuando se quitó la ficha «Faro de Garachico», de la que no se encontró ninguna fuente, hasta que entraron los doce gimnasios del sur; 985 entre el 22 y el 23 de noviembre, desde que entraron los diez primeros gimnasios del mapa; 975 entre el 17 y el 22 de noviembre; 979 entre el 31 de octubre, cuando se quitó una bodega cerrada, y el 8 de noviembre, cuando entró la etapa 2 del GR-131; 980 hasta el 17 de noviembre, cuando se juntaron tres fichas repetidas con la suya y se quitaron el mirador abandonado del Pico de las Flores y la ficha «Cumbre Dorsal — Mirador La Jardina», que repetía el punto del Mirador La Jardina). Medido el 24 de octubre de 2026, con el panel del cielo, «Apunta al cielo», lo que piden las reseñas, los satélites, la noche guiada, el modo nativo de la App Store, el perfil y el botón SOS con sus robots encendidos: 35.785 líneas, 2,5 MB (763 kB con gzip). |
| `datos/titsa.js` | La red de guaguas y tranvía: las 191 líneas y las 2.561 marquesinas, con sus notas de origen. Solo datos; lo carga `index.html`. |
| `datos/titsa-horarios.json` | Las salidas de verdad de las líneas de pocas salidas (las que en `datos/titsa.js` no tienen una frecuencia: «09:30 · vuelta 16:00», «4 salidas/día», «Madrugada»…), parada por parada, del GTFS oficial de TITSA (8 de diciembre de 2026, nota 122; desde la nota 124, también las que tenían una frecuencia y salen pocas veces, que ahora dicen las salidas de TITSA: «L-S, 3-11 salidas/día»; desde la nota 125, también la frase de esas frecuencias con el horario de cada semana, en `frecuencias`, que es la que enseña el panel de guaguas; desde la nota 127, también los festivos de esas fechas, en `festivos`, y las paradas por las que no pasan las líneas de frecuencia, en `no_pasa`; desde la nota 128, la huella del recorrido de cada línea con el que se hizo, en `red`; desde la nota 132, los días en que no sale ninguna guagua de cada línea de frecuencia, en `sin_viajes`; desde la nota 137, la hora de la primera salida de cada día de esas, en `primeras`; y desde la nota 139, cuándo está en servicio cada línea de frecuencia, por sentido y día, en `ventanas`). Lo escribe `tools/gtfs_horarios.py` y lo rehace el robot `horarios-titsa.yml` todos los días: TITSA solo publica el horario completo de unas dos semanas. Con él, A→B espera hasta la salida de verdad y dice a qué hora pasa la guagua; sin él, o fuera de sus fechas, la estimación de siempre. Solo datos. |
| `modulos/cielo.js` | El panel 🔭 «Cielo de Tenerife»: su código y sus textos en los once idiomas. No se carga al arrancar: lo pide `index.html` la primera vez que alguien abre el panel. |
| `modulos/perfil.js` | La pantalla «Su perfil», la que abre «Cuenta»: el avatar y el nombre y, en tres pestañas, Viaje (el avatar y su isla con los logros), Cuerpo (la tarjeta que abre «Su cuerpo», con su personaje en pequeño; los datos con el IMC y la evolución del peso y de los kilómetros que anota la persona) y Cuenta (con la nube solo con permiso y, arriba, el botón del juego de `isla/`). Su código, sus estilos y sus textos en los once idiomas. Se pide la primera vez que alguien toca «Cuenta». |
| `modulos/avatares.js` | Los 235 avatares del perfil, dibujos SVG propios en 47 sets de cinco: uno por cada idioma de la app, el de Tenerife, que se abre con 10 visitas comprobadas, y uno por cada uno de 36 países de Europa. Y 49 de oro, uno por set y tres en Tenerife, que solo se cogen el día de su fiesta (la fecha la calcula el móvil, sin red) y se quedan. Todos se mueven un segundo al tocarlos. Se pide al abrir el perfil, o al arrancar si ya hay uno elegido, para el botón de la cuenta. |
| `modulos/cuerpo.js` | «Su cuerpo», a pantalla completa encima del perfil, con su flecha de vuelta: arriba, la escena (el cielo que pasa del alba al día según se cumple la semana, un sol con un rayo por cada día activo (con series o con movimiento), el Teide, el mar de nubes y Las Cañadas con sus tajinastes; en dos temas, Día y Noche, que se eligen en la propia pantalla) y, dentro de ella, un personaje grande, en 3D si el navegador tiene WebGL 2 (`modulos/cuerpo3d.js`) y, si no o mientras llega, en SVG propio, con el aspecto que elige cada persona y «Girar» para verlo de espaldas; unos 35 músculos en 12 grupos, que se iluminan en rosa, naranja y amarillo con las series anotadas en los últimos 7 días, sobre un maniquí que lleva la cabeza de la persona: un toque en un músculo abre su hoja, y «+ 1 serie» anota una; lo ya anotado se corrige con el lápiz de «Lo último anotado» o desde la ficha del ejercicio (las series, las repeticiones, el peso y el día); la sesión de «¿Qué entreno hoy?», que se puede seguir ejercicio a ejercicio (cada serie con un toque, el descanso de su pauta contado y un cronómetro para lo que se aguanta); las tres metas de la semana (los días con fuerza, los minutos de movimiento y los grupos trabajados, con las cifras de la OMS para adultos y de 5 a 17 años), la semana día a día y «Anotar movimiento», catorce deportes, cada uno con sus datos (los minutos y la intensidad, moderada o intensa, que para la meta de un adulto cuenta por dos, como dice la OMS; la distancia, en kilómetros o, a nado, en metros; el desnivel en el monte y corriendo), con la semana por deporte (las veces, el tiempo, la distancia, el ritmo o la velocidad, el desnivel y, tras bucear, lo que aconseja la DAN antes de volar); «Hoy en la isla», el tiempo de una de seis zonas de la isla que elige la persona (Open-Meteo: el índice UV con su categoría de la OMS, la temperatura, el mar, el viento, la lluvia o la nieve), los avisos de AEMET vigentes que la tocan y el consejo del día (lo que le falta a la semana y, desde un UV de 3, las horas de sombra alrededor del mediodía solar, calculadas para la zona); «Cruce la isla», el GR 131 de La Esperanza a Arona (85,55 km) con los kilómetros anotados a pie y, si la persona lo elige, en bici (por el agua la isla se rodea, no se cruza: el nado y el kayak suman a la semana, no a la travesía), sobre el mapa de la isla con su relieve y su suelo (`datos/cuerpo/isla-relieve-dia.webp` y `-noche.webp`, que pinta `tools/cuerpo_isla_relieve.py` con el relieve del 3D y la capa landuse del mapa OSM), las seis paradas en su sitio y una curva entre ellas (si llega el trazado oficial, `datos/cuerpo/gr131-trazado.json`, se dibuja ese), y un compañero que avanza con los kilómetros (a pie, senderista, presa canario o lagarto tizón; en bici, de carretera, de montaña o eléctrica), según lo último anotado; «Senderos de la isla», los senderos de la guía (las fichas de senderismo) por zonas, para marcar los que se hacen hasta el 100 %, con un punto por sendero en el mapa; los 12 grupos en una rejilla; «Sus sellos», once sellos que se consiguen una vez y se quedan con su fecha (el primer paso, los días de fuerza y los minutos de la semana, el sol entero, los 12 grupos, 10 km de travesía y las cinco paradas del GR 131), con una tarjeta que celebra cada uno; «Su postal», una imagen de la semana (la escena, el personaje y las tres cifras) para guardarla en el carrete o compartirla desde el móvil; «Las cifras», con la recomendación de su edad, la referencia de las 10 series por semana del ACSM para los adultos y las fuentes; la biblioteca de 958 ejercicios, con sus pasos y sus fuentes, y un buscador que los encuentra por el nombre, el músculo o el material, como los llama la gente; «Su deporte», el entreno según el deporte que practica cada persona (ocho deportes y «Otro deporte»); «Comida», un diario por raciones, como las cuenta la AESAN, apagado hasta que la persona lo enciende; y «Preguntar», un asistente que responde sin conexión con 179 respuestas escritas de antemano, cada una con sus fuentes. Lo anotado se queda en el dispositivo. Su código, sus estilos y sus textos en los once idiomas; lo hace el `construir.py` de su entrega. Lo abre la tarjeta de la pestaña Cuerpo del perfil (que lo pide al enseñarse, para dibujar el personaje en pequeño); si no llega, la tarjeta lo dice al tocar «Abrir». |
| `modulos/cuerpo3d.js` | El personaje de «Su cuerpo» en 3D: un motor propio sobre WebGL 2, sin bibliotecas, que dibuja un cuerpo de MakeHuman (CC0) con su pelo, su ropa, su calzado, sus gafas, su audífono y su prótesis, y encima el mapa de los 35 músculos; respira, parpadea y sonríe al anotar una serie, y se gira con el dedo. Lo pide `modulos/cuerpo.js` al abrir «Su cuerpo», si el navegador tiene WebGL 2 (el iPhone, desde iOS 15); si no, o mientras llega, queda el dibujo en SVG. Todo se calcula en el dispositivo. 30 kB comprimidos. |
| `datos/cuerpo3d/` | Los datos del personaje en 3D: los seis cuerpos (silueta × complexión), los seis peinados, las zapatillas, los ojos, las cejas y las pestañas, las texturas, el mapa de músculos y los gestos, en 71 ficheros sueltos (2,6 MB en total) con la huella de su contenido en el nombre, y `indice.json`, que los nombra. La pantalla pide solo los del aspecto elegido (unos 0,8 MB) y, al entrar en «Aspecto», el resto; el service worker los guarda al usarlos. Los hace `tools/cuerpo3d/construir3d.py` con los datos de MakeHuman (CC0; `tools/cuerpo3d/LEEME.md` dice de dónde sale cada pieza) y los empaqueta `tools/cuerpo3d/empaqueta3d.py`. |
| `datos/cuerpo/` | Los datos de «Su cuerpo»: los 958 ejercicios (`ejercicios.json`, con sus grupos, su material, su nivel y sus fuentes, y `ejercicios-<idioma>.json`, con su nombre y sus pasos), las 179 respuestas del asistente (`asistente-<idioma>.json`) y las guías de los deportes (`deportes-<idioma>.json`), uno por idioma; y, en un fichero cada uno, con sus textos en los once idiomas, las 68 sesiones de «¿Qué entreno hoy?» (`rutinas.json`) y las 26 listas de estiramientos (`estiramientos.json`). La pantalla pide solo los de su idioma, al abrir la biblioteca o la hoja de un grupo, «Preguntar» o un deporte; las rutinas, al elegir el sitio y el nivel en «¿Qué entreno hoy?», y los estiramientos, al elegirlos. El service worker los guarda al usarlos. |
| `modulos/emergencias.js` | El panel «Emergencias» del botón SOS: qué hacer ante una erupción, un terremoto u otra emergencia en Tenerife y a quién llamar, con sus fuentes oficiales y sus textos en los once idiomas. Se pide al abrirlo y el service worker lo guarda desde el primer día; la barra del 112 está en `index.html` y llama aunque el módulo no llegue. |
| `modulos/isla3d.js` | «La isla en 3D», el botón «3D» del mapa: el relieve de verdad de la isla con el mapa encima, los nombres, la luz del sol de ahora con sus sombras (o la luna) y los gestos, en WebGL a mano y sin bibliotecas, con sus textos en los once idiomas. Se pide al tocar el botón y el service worker lo guarda con el relieve, para que abra sin conexión. |
| `isla/` | «Tenerife Go a través del tiempo» (28 de diciembre de 2026), el juego en tres dimensiones: una página aparte, en pruebas y solo en castellano. La abren la tarjeta de la bienvenida y, en los tres modos, la del Inicio y el cuadro «Juego 3D» de «Más» (1 de enero de 2027; antes, el primer botón de «Cuenta»): `tgoJuego`, en `index.html`, y `tools/probar_juego.js`. Sin conexión esas puertas no dejan salir de la app, salvo a quien tenga el juego descargado (la marca `tgo-isla-lista` de `localStorage`, que pone el propio juego desde que se puede bajar entero: su versión 45, nota 176; hoy va la 48). `isla.js` es su programa ya compilado (con three.js y fflate dentro) y `datos/`, unos 100 MB que se bajan a trozos según se anda. Su botón «Sin conexión» lo baja entero: `baja.js` lo pide, `sw.js` (otro trabajador de servicio, solo para `isla/`) lo sirve sin red, y `lista.json` lleva la huella de cada fichero. **Ninguno se edita a mano**: con uno cambiado, esa descarga no acaba (lo mira `tools/auditar_seguridad.py`). No pide nada a otros servidores, el service worker de la app no la guarda y no va en la app de las tiendas. Las fuentes y las licencias de sus datos, dentro del juego, en «Archivo». |
| `modulos/guia.js` | Jérôme, el presentador de los tours: un dibujo SVG propio con el aspecto de Jerome, articulado (gira la cabeza, mira, parpadea, mueve la boca con lo que dice, saluda y señala con el brazo el botón que explica) y con sus atuendos; el motor de tours (el foco sobre la interfaz de verdad, el bocadillo, la voz opcional con las voces del móvil) y los tres tours, el de la app por capítulos, el del panel del cielo y el de «Su cuerpo», con sus textos en los once idiomas. Se pide al ofrecer el tour a quien no lo ha visto, al tocar «Ver el tour» en la leyenda o el botón de Jérôme del panel del cielo o de «Su cuerpo», y la primera vez que se abre uno de los dos (para ofrecerse desde su botón); el service worker lo guarda desde el primer día. |
| `modulos/antes.js` | «Antes de salir» (20 de noviembre de 2026), la tarjeta de arriba del panel de Rutas: en «Hoy», los avisos de AEMET y las alertas del Gobierno de Canarias que la app ya baja, y los lugares que hoy están cerrados, restringidos o solo con reserva, con su estado, la frase del aviso, la fecha en que se comprobó y su fuente; en «Reservas», los que piden reserva, con el enlace oficial para hacerla y tres notas generales verificadas. No añade datos de lugares: enseña los de las fichas (`estado`, `fuente`, `verificado`, `reserva`). Sus textos en once idiomas. Se pide al tocar la tarjeta (o con `#antes` y `#antes-reservas`) y el service worker lo guarda desde el primer día. |
| `modulos/micoche.js` | «Mi coche y mi posición» (20 de noviembre de 2026), el botón del coche del mapa, debajo del «3D»: «Aparqué aquí» guarda dónde se deja el coche (y una nota) solo en el dispositivo, lo marca en el mapa y lleva de vuelta a pie con la app de mapas del móvil; «Enviar mi posición» da las coordenadas y un enlace al mapa para mandarlos a quien uno elija. Sus textos en once idiomas. Se pide al tocar el botón (o con `#coche`) y, si hay un coche guardado, en un rato libre tras arrancar, para pintar el 🚗; el service worker lo guarda desde el primer día. |
| `modulos/pase.js` | El «Pase de viaje» (21 de noviembre de 2026), gratis por ahora: la primera tarjeta de la pestaña «Viaje» del pasaporte. Reúne «¿Qué estoy viendo?» (`modulos/horizonte.js`), ocho rutas en coche con audio, las de Turismo de Tenerife (el Teide; Anaga; Teno, con Masca y Garachico; el norte; y, desde el 1 de diciembre de 2026, la ruta del vino, el sur, la costa este y el oeste), cuyas paradas son lugares de la app y se leen con su ficha al llegar, con las voces del propio móvil (en los dos sentidos y en el orden en que se pasen, desde el 1 de diciembre de 2026; sin ubicación, con «Estoy aquí»; en la app de iPhone, también con la pantalla apagada, con el plugin nativo de `app/ios/plantillas/nativo/` y la misma lógica, que `tools/pase_ruta_casos.json` prueba en las dos), y la búsqueda del tesoro de Garachico: tres pistas a pie, cada sitio con su fuente. Cada modo lleva su «Cómo funciona», la leyenda de lo que hace cada botón y cada color. El dibujo y los kilómetros de cada ruta los da el servidor público de OSRM, al que solo van las paradas, nunca la posición. No cobra nada. Sus textos en once idiomas. Se pide al tocar la tarjeta (o con `#pase`, `#pase-rutas` y `#pase-tesoro`) y el service worker lo guarda desde el primer día. |
| `modulos/horizonte.js` | «¿Qué estoy viendo?» (21 de noviembre de 2026), dentro del «Pase de viaje»: se apunta el móvil al horizonte y dice qué cima, pueblo o isla se ve. Lo calcula el móvil con el relieve de «La isla en 3D» (`mapa/tenerife-relieve.png`), la curvatura de la Tierra y la refracción; los nombres son los de la app y los de OpenStreetMap, y las cimas de Gran Canaria, La Gomera, La Palma y El Hierro, las de las reseñas del IGN. Va con la brújula y la cámara (lo que ve la cámara no se guarda) o arrastrando con el dedo, desde la posición o desde un mirador elegido. Sus textos en once idiomas. Se pide al entrar y el service worker lo guarda desde el primer día. |
| `modulos/modos.js`, `modulos/modos.css` | Los tres modos (24 de diciembre de 2026), apagados: `MODOS_PUBLICO` |
| `modulos/modos-dia.js`, `modulos/modos-dia.css` | De los tres modos: Mi día, guaguas y A→B |
| `modulos/modos-hoy.js`, `modulos/modos-hoy.css` | De los tres modos: el tiempo, el mar, los avisos, las fiestas, las gasolineras y el coche |
| `modulos/modos-sos.js`, `modulos/modos-sos.css` | De los tres modos: el SOS |
| `modulos/modos-viaje.js`, `modulos/modos-viaje.css` | De los tres modos: el pase, las rutas, el tesoro, los miradores y «Mi viaje» |
| `modulos/modos-cuenta.js`, `modulos/modos-cuenta.css` | De los tres modos: la cuenta y los ajustes |
| `modulos/modos-cuerpo.js`, `modulos/modos-cuerpo.css` | De los tres modos: «Su cuerpo» |
| `modulos/modos-cielo.js`, `modulos/modos-cielo.css` | De los tres modos: el cielo, en treinta páginas |
| `mapa/tenerife-relieve*.png` y `.json` | El relieve de «La isla en 3D»: una celda de 60 m del MDT05 del IGN (el terreno de los vuelos LiDAR, 5 m) o, si ese no sale, del Copernicus DEM GLO-30 (ESA / Unión Europea), con la costa del mapa detallado. Lo hace `tools/relieve_construir.py` desde el workflow «Generar relieve 3D»; mientras no exista, el botón no sale. El de ahora sale del MDT05 del IGN, con lo bajado el 17 de noviembre de 2026 (`fuente` en `mapa/tenerife-relieve.json`); el primero, del 1 de noviembre, salía del Copernicus DEM (`AUDITORIA-FINAL.md`). Qué es cada fichero, la licencia y cómo se rehace: `mapa/RELIEVE.md`. |
| `datos/cielo.json` | El catálogo del cielo: estrellas, constelaciones, cielo profundo, dobles, variables y lluvias de estrellas, solo números y designaciones. Lo hace `tools/cielo_construir.js`. |
| `datos/satelites.json` | Los elementos orbitales (TLE) de la Estación Espacial Internacional, de Tiangong y del Hubble, de CelesTrak, con su época. Los renueva el robot `tools/satelites_traer.py` dos veces al día; el panel calcula con ellos los pasos visibles. |
| `datos/planetas.json` | Las cifras de la NASA (NSSDCA) de los ocho planetas, la Luna y el Sol —diámetro, día, año sideral, lunas, temperatura, gravedad, anillos, masa, densidad—, con la fecha de cada tabla. El panel del cielo lleva una copia (`CIELO_PLANETAS`) para la ficha del planeta y las curiosidades. |
| `datos/constelaciones.json` | Las 88 constelaciones de la UAI: área y puesto por tamaño, origen y estrella más brillante (las dos tablas de la UAI en Wikipedia), la página de donde sale la curiosidad de cada una (Star Tales de Ian Ridpath; Orión, Wikipedia) y lo que dice esa página, entre «» (`cita`). El panel del cielo lleva una copia sin las citas (`CIELO_CONS`). |
| `idiomas/cielo/<idioma>.json` | Las curiosidades de las 88 constelaciones, un fichero por idioma (de 16 a 19 kB comprimido): el panel del cielo pide solo el del idioma de quien mira. |
| `sw.js` | Service worker. Caché offline y notificaciones push. Lo que se pide primero a la red (la app, los módulos, los datos) sale de la copia guardada si no hay red, si tarda más de 3 s o si el servidor falla (un 5xx, un 429). |
| `manifest.webmanifest` | Manifiesto PWA: iconos, color de tema, `display: standalone`, y la identidad de la app instalada (`id`) y su ámbito (`scope`), escritos con los valores que ya tenían. Lo coteja `tools/auditar_manifiesto.js`. |
| `enviar-notificacion.js` | Script de Node que envía la notificación diaria. Corre en GitHub Actions, nunca en el navegador. |
| `frases.json` | Las 365 frases de la notificación diaria, una por día del año. |
| `vendor/` | Leaflet 1.9.4 y Leaflet.markercluster 1.5.3, alojados aquí en vez de en un CDN; las dos librerías del mapa sin conexión (`pmtiles.js` y `protomaps-leaflet.js`), las tipografías, Astronomy Engine (MIT), el motor de cálculo del panel del cielo, y satellite.js 7.1.0 (MIT), el SGP4 de los pasos de los satélites, compilado desde su fuente por `tools/satelites_construir.js` (se pide solo al abrir el panel). |
| `supabase/*.sql` | Las tablas y sus políticas de seguridad, para poder recrear el proyecto. |
| `supabase/functions/` | `precios-carburantes`: les baja a los robots, desde Irlanda, los precios del Ministerio. |
| `.github/workflows/` | Los robots: la notificación diaria, los avisos de AEMET, los precios de las gasolineras, el mapa y los elementos orbitales de los satélites (`satelites.yml`, dos veces al día); y los cuatro del panel de emergencias: los terremotos del IGN cerca de Tenerife (`sismos-ign.yml`, cada hora), el semáforo del boletín semanal de INVOLCAN (`semaforo-involcan.yml`, cuatro veces al día), las alertas del Gobierno de Canarias (`alertas-canarias.yml`, cada hora) y el vigía de las páginas oficiales del panel (`vigia-sos.yml`, los lunes). Y el vigía de TITSA (`vigia-titsa.yml`, el día 22 de cada mes), que mira el GTFS oficial de las guaguas y avisa con una incidencia, y el de los horarios de TITSA (`horarios-titsa.yml`, todos los días), que con ese GTFS rehace `datos/titsa-horarios.json` y avisa con una incidencia si algo no cuadra; desde la nota 136, si TITSA cambia los recorridos, los rehace él solo en `datos/titsa.js` y los sube solo si pasan sus comprobaciones (`tools/robot_recorridos.py`), y con todo en orden cierra la incidencia. Y el vigía de los estados (`vigia-estados.yml`, los lunes), que mira las fuentes oficiales de los lugares cerrados, restringidos, solo con reserva o abiertos con aviso y avisa con una incidencia si cambian, si no se pueden leer o si llevan demasiado sin comprobarse: no toca la app. Y dos que no son robots: «Generar relieve 3D» (`generar-relieve.yml`), que se lanza a mano y hace el relieve de «La isla en 3D», y `app-store.yml`: se lanza a mano y compila, firma y sube la app a TestFlight y su ficha a App Store Connect en una máquina macOS de GitHub (la App Store sin Mac). Y `comprobar-dominio.yml`, que tampoco es un robot: se lanza a mano y mira desde fuera que la web responde bien en su dominio (`tenerifego.app`). |
| `package.json` y `package-lock.json` | Lo que `enviar-notificacion.js` necesita para enviar: `web-push`, en su versión exacta, y los paquetes que trae debajo, cada uno con su versión y su huella. Los dos robots que envían lo instalan con `npm ci --ignore-scripts`, en un paso que no lleva ningún secreto (lo vigila `tools/auditar_flujos.py`). La app no usa nada de esto. |
| `tools/` | Los controles y las herramientas; `bash tools/auditar.sh` los pasa todos. Entre ellos, `verificar_red.js` (la red de guaguas), `extract_js.py`, `gtfs_red.py` y `auditar_readme.js`, que coteja las cifras de este fichero. En `tools/vendor/`, acorn 8.18.0 (licencia MIT), el analizador de JavaScript de varios controles, para que también lo tenga el robot de los horarios en GitHub (`verificar_red.js`, al rehacer los recorridos: nota 136); la app no lo carga. |
| `app/` | La misma aplicación para la App Store: el proyecto de Capacitor (`capacitor.config.json`, `package.json`), las plantillas de iOS (permisos en los once idiomas, manifiesto de privacidad, icono, arranque y, desde el 1 de diciembre de 2026, el código nativo de la ruta del «Pase de viaje» con la pantalla apagada, `ios/plantillas/nativo/`) y `LEEME.md`. `tools/app_preparar.js` monta `app/www/` desde la raíz; `datos/app-store/ficha.json` es la ficha de la tienda en los once idiomas. Los pasos, en `LANZAMIENTO-APP-STORE.md`. |
| `AUDITORIA-FINAL.md` | Estado del proyecto, auditoría, lo que falta y las trampas conocidas. |

Es un monolito a propósito, no un proyecto a medio modularizar. No hay
build, ni dependencias que instalar, ni paso de compilación: se sirve
`index.html` y funciona. Las piezas aparte son ocho. La red de guaguas, que son
datos y no código: 1 MB que solo se usa con las guaguas y que dentro de la
página había que leer y compilar en cada apertura. El panel del cielo
(`modulos/cielo.js`, con su motor y su catálogo), que se pide solo cuando
alguien lo abre: dentro de `index.html` habría sumado unos 100 kB comprimidos
a la primera descarga de todo el mundo. El perfil (`modulos/perfil.js` y
sus avatares, `modulos/avatares.js`), que se pide la primera vez que alguien
toca «Cuenta», por lo mismo. Y el panel de emergencias
(`modulos/emergencias.js`, 236 kB comprimidos, con sus textos en los once
idiomas), que el service worker guarda desde el primer día para que abra sin
conexión. Y «Su cuerpo» (`modulos/cuerpo.js`, 251 kB comprimidos, medido el
14-11-2026), que se pide al abrir la pestaña Cuerpo del perfil, cuya tarjeta lo
abre. Sus datos van aparte, en `datos/cuerpo/`, y cada fichero se pide al
usarlo. Comprimidos (medido el 14-11-2026), los ejercicios pesan de 54 a 90 kB
por fichero, las respuestas del asistente de 137 a 174 kB por idioma, los
deportes de 10 a 12 kB, las rutinas 19 kB y los estiramientos 7 kB. Y el
personaje de «Su cuerpo» en 3D
(`modulos/cuerpo3d.js`, 30 kB comprimidos, y sus datos en `datos/cuerpo3d/`),
que la pantalla pide al abrirse si el navegador tiene WebGL 2: el motor, el
índice y solo las piezas del aspecto elegido, unos 0,8 MB de los 2,6 que hay.
Y «La isla en 3D»
(`modulos/isla3d.js`, con su relieve en `mapa/`), que se pide al tocar «3D» y
que el service worker también guarda desde el primer día.
Y Jérôme, el presentador de los tours (`modulos/guia.js`, con el motor, los tres
tours y sus textos en los once idiomas), que se pide al ofrecer el tour o al
tocar «Ver el tour» y que el service worker guarda igual, desde el primer día.

### Probarlo en local

```
python3 -m http.server 8801
```

Y abrir `http://localhost:8801/index.html`. Hace falta un servidor —no
vale abrir el fichero directamente— porque el service worker y el
manifiesto necesitan un origen `http://`.

---

## Los datos

### Lugares

Los lugares viven en el array `places[]` dentro de `index.html`, en
castellano. Cada uno es un objeto así:

```js
{ id:"teresitas", category:"playa", cats:["parking"],
  name:"Playa Las Teresitas", emoji:"🏝️", lat:28.5097, lng:-16.1847,
  parking:{ gratis:true, aviso:{ es:"…" } },
  desc:{ es:"…" },
  cat:{ es:"…" },
  tags:["Arena Sahara","Familiar","Santa Cruz"] }
```

- `category` es la principal. `cats[]` añade categorías extra: así una
  playa puede aparecer también en el filtro de parkings sin duplicar el
  pin en el mapa.
- Los otros diez idiomas de `desc`, `cat` y `aviso` viven en
  `idiomas/<idioma>.json`, una línea por lugar; el polaco se escribe en
  `idiomas/pl-lugares/` y se monta con `tools/lugares_idioma.js montar pl`, y
  el rumano, en `idiomas/ro-fuente/lugares-1…5.json`, cada texto con el
  castellano que traduce, y se monta con `tools/lugares_traduccion.js ro`.
  Si a un idioma le falta uno, ese lugar sale en otro idioma sin avisar: lo
  vigilan los controles de `tools/auditar.sh`.
- El `id` se usa dentro de manejadores `onclick`, así que solo puede
  llevar letras, dígitos, punto y guion.

Reparto actual: 52 categorías en 11 pestañas de filtro. Las que más lugares
tienen, contando solo la categoría principal de cada uno: gasolineras (211),
playas (73), gimnasios (45), miradores (44), parkings (40), parques de
calistenia (40), senderismo (37) y gastronomía (37). Todas estas cifras las coteja
`tools/auditar_readme.js` contra los datos: si cambian y este fichero no, la
auditoría se pone en rojo.

Los filtros del mapa (las categorías, el buscador, los favoritos y
«Accesible en bus (500 m)») van por una sola regla, `lugarVisible()`: la
usan las marcas del mapa y el contador del panel de categorías. Lo que
enseña qué filtros hay puestos lo pone `pintarFiltros()` al final de cada
repintado, y `quitarFiltrosQueEsconden()` quita los que esconden un lugar
al que se va (el ℹ️ de «Ruta del día», un enlace, el buscador), y solo
esos. **Un filtro nuevo va en esa regla**: si no, el mapa y el contador
dejan de decir lo mismo, como le pasó a «Accesible en bus» hasta el 21 de
diciembre de 2026. Lo vigila `tools/probar_filtros_mapa.js`.

Lo que se escribe en la lupa se compara con cada lugar en un solo sitio,
`buscaEnLugar()`: tal cual y, desde el 26 de diciembre de 2026 (nota 167),
también palabra a palabra. Cada una tiene que ser el principio de alguna
palabra de la ficha (el nombre, sus otros nombres, la categoría, las
etiquetas y el rótulo del menú), en el idioma de la app; «de», «las» o
«the» no cuentan, y un plural encuentra su singular. Hasta ese día, «playa
teresitas», «farmacias» o «siam park » (con el espacio que deja el teclado
del móvil) daban «No se encontraron lugares». La caja de elegir mirador, en
«¿Qué estoy viendo?», usa la misma regla. Lo vigila `tools/probar_lupa.js`.

El buscador de «Guaguas» compara con esa regla las líneas y las paradas, en
`busBuscar()`: hasta el 27 de diciembre, «puerto cruz», «plaza españa» o «playa
teresitas» (la 910) daban «Sin resultados». Lo que ya salía va lo primero.

### Idiomas

Dos estructuras distintas, y conviene no confundirlas:

- **`LANGS`** — 130 claves de interfaz por idioma, en mapas planos:
  `LANGS.es.searchPlaceholder`. Dentro va `categories`, con el nombre de
  las 52 categorías.
- **`UI_TX`** — el formato inverso, `{clave: {idioma: texto}}`, para lo
  que se fue añadiendo después. Se lee con `tx(clave, vars)`.

Al cambiar de idioma, `setLang()` repinta marcadores, filtros, panel del
mar, panel de baño y panel de guaguas. **Una sección nueva tiene que
repintarse ahí también**: si no, se queda en el idioma anterior hasta
recargar. El panel de guaguas llevaba tiempo sin estar en esa lista y
sus rótulos de grupo se quedaban colgados.

Una categoría sin nombre en un idioma **no da error: el chip
desaparece**. Ese silencio ya escondió los parkings una vez, y seis
categorías en italiano otra. Merece la pena comprobarlo al añadir una.

### Guaguas y tranvía

La red vive en **`datos/titsa.js`**, fuera de `index.html` desde el 9 de octubre
de 2026: 1 MB que el móvil ya no tiene que leer y compilar dentro de la página.
Lo carga su propia etiqueta, justo antes del código; el service worker lo
precarga y lo sirve red primero; y si no llegara, la app arranca igual, sin
guaguas (`TITSA_SIN_DATOS`). Son **solo datos**: `tools/verificar_red.js`
comprueba que no entre código ahí y que `index.html` lo cargue.

**El vigía de los estados** (`tools/vigia_estados.py`, desde el 11 de diciembre de 2026)
mira los lunes las fuentes de los lugares con `estado` en `index.html`: de las fichas de
Tenerife ON, solo sus avisos de incidencia («Route temporarily closed», «Route with Notice»...);
de la lista de incidencias de Tenerife ON, los senderos de la app que entran o salen de ella; y de
cada estado, su fecha: pasados los días de «Antes de salir» (`VIEJO_DIAS`), pide comprobarlo. No
toca la app. Un cambio, una página que no responde o un estado viejo es un aviso; un estado sin
fuente o sin fecha, una alarma. Lo que no se puede leer va con su porqué: que su robots.txt no lo
deja o que el sitio no deja entrar a los robots (hasta su robots.txt contesta 401 o 403, como
Tenerife ON el 12 de diciembre de 2026). Avisa con una incidencia en GitHub, deja cada vuelta en
`tools/datos/vigia-estados.json` y vuelve a leer lo que ha guardado. Jerome, 11-12-2026: «B que
después se abren y no lo sabemos. Necesitamos que se verifica y si entera cuando se abren».

**El vigía de TITSA** (`tools/vigia_titsa.py`, desde el 22 de noviembre de 2026)
mira el día 22 de cada mes el GTFS oficial
(`https://www.titsa.com/Google_transit.zip`, el que enlaza la ficha del portal
de datos abiertos del Cabildo): que se baja y se lee, las fechas que cubre,
hasta qué día llega el horario completo (deducido, desde el 24 de diciembre de
2026, de las líneas que trae cada día), la licencia de la ficha (cc-by, la del crédito del panel),
la red contra `datos/titsa.js` y, desde la nota 164, lo que TITSA pide para subir, en las páginas
de sus líneas («condicion», más abajo). No toca la app. Si no puede llegar a los datos,
o si caducan, es una alarma: abre una incidencia en GitHub y el flujo sale en
rojo; los avisos abren o comentan la misma incidencia. Cada vuelta deja su fecha
en `tools/datos/vigia-titsa.json`, y vuelve a leer lo que ha guardado para
comprobar que cuadra. `www.titsa.com` no manda su certificado intermedio: va en
`tools/certificados/`, comprobado por su huella, sin quitar ninguna
verificación.

`TITSA_LINES` tiene **191 líneas y 6.735 paradas**: las 189 del GTFS oficial de
TITSA más L1 y L2 del tranvía. Ese número **no se escribe en ninguna parte**: el
subtítulo del panel lleva `{n}` en los once idiomas y el render lo sustituye por
`TITSA_LINES.length`. Una de las 189, la 948 (Azanos — Taganana — Playa de Almáciga), ya
no está en el GTFS: es de verano, y con el fin del verano TITSA la desactivó (RTVC y
Diario de Avisos, 7 de septiembre de 2026, sin decir el día); el robot de los horarios lo
avisa cada día.

Desde el 19 de diciembre de 2026, una línea que TITSA no da lleva `fueraDeServicio`
(la fuente y el día que se vio) y su `nota` en los once idiomas: A→B no la ofrece
(`lineaDisponibleAhora`), y su ficha y el panel de la parada la dicen «fuera de
servicio» en vez de dar su frecuencia. Son dos: la 948 («Línea de verano: TITSA no la da
ahora.») y la 369 a Punta de Teno, que su página de titsa.com da «FUERA DE SERVICIO
DEBIDO A DESPRENDIMIENTOS» aunque su GTFS siga trayendo sus viajes. Se quita el campo
el día que TITSA la vuelva a dar: para que nadie se olvide, el robot de los horarios
pide volver a mirar su fuente cuando su fecha («visto») tiene más de 14 días, como el vigía
de los estados con los lugares; y ya no cuenta como «quitada» una línea que la app tiene
fuera de servicio.

**A→B con la carretera cortada** (desde el 19 de diciembre de 2026). La TF-445 a Punta de
Teno está cortada por un desprendimiento desde el 29 de octubre de 2026, sin fecha de
reapertura, y A→B daba 28 min en coche de Buenavista al Faro de Teno. `CORTES_CARRETERA`
dice qué lugares deja sin carretera un corte: si A o B está a menos de 1,5 km del Faro de
Teno o del kayak de Punta de Teno, y alguno de los dos sigue «cerrado», la tarjeta del
coche no pregunta al OSRM ni da tiempo: dice el corte, con la fuente del lugar. El día que
el lugar deja de estar «cerrado» (lo vigila el vigía de los estados), el corte deja de contar
solo. De los senderos no se infiere nada. Y al cambiar A o B, el resultado de antes
desaparece (`checkRouteReady`): la tarjeta seguía con el tiempo y la guagua del destino
anterior hasta volver a calcular. En la caja de la dirección, lo que nombra una estación
(«Estación de Guaguas de Costa Adeje», «Costa Adeje bus station», «Busbahnhof…») da primero
las estaciones e intercambiadores del catálogo de TITSA; «Estación de bombeo» no las da, y
lo de OpenStreetMap sigue debajo. Lo comprueba `tools/probar_ab.js`, en los once idiomas.

**«Cómo llegar», ni a lo cerrado ni a donde no llega el coche** (desde el 26 de diciembre de 2026, nota 164). Mientras un
lugar esté «cerrado», su globo y su ficha no llevan ninguno de los dos botones de llegada, sino el aviso y su fuente
(`comoLlegar`): vuelven solos el día que deje de estarlo. `COCHE_HASTA` dice a qué sitios no llega el coche de cualquiera, hasta
dónde va y por qué: Punta de Teno (coche en Buenavista, y la 369 o un taxi: el Ayuntamiento no deja pasar coches, bicis ni a pie
ningún día), el barranco de Masca (en el control no dejan entrar a quien llega en coche), los acantilados de Los Gigantes, el
Faro de Anaga, Antequera, el Faro de La Rasca y el Paisaje Lunar; y una que solo avisa, la de los senderos de Cruz del Carmen
(el Cabildo pide transporte público y reserva para cuatro y no dice cuáles; Tenerife ON aún da los once como de acceso libre). El
enlace del coche va hasta ahí, A→B calcula el viaje hasta ahí («P» en el mapa) y «Organice su día» no manda en coche a donde no
se llega (`dpSeLlega`). En los otros tres estilos, «Mi día» deja en la lista lo cerrado, con su aviso, y se lo salta en el camino,
el mapa, el GPX y lo que se comparte; A→B no da mapa a lo cerrado; y la ficha no ofrece añadirlo al día (`abiertas`, `alMapa` y
`cuidado`, en `modulos/modos-dia.js`). Para otro sitio, una línea más en `COCHE_HASTA`, con su texto en los once idiomas y su
fuente. Lo comprueba `tools/probar_llegar.js`, ficha a ficha y estilo a estilo.

**El Asistente y lo cerrado** (desde el 25 de diciembre de 2026). Mientras el lugar que nombra una
respuesta esté «cerrado» en su ficha, la respuesta de siempre no sale: va la frase del cierre y otra,
escrita para el cierre, que no manda allí y propone algo en su lugar (`faq/fuente/cerrado/respuestas.json`,
en los once idiomas; `generar_faq.py` exige una por cada entrada con «lugares»). Si ese algo se cierra
también, va la frase sola. Quien nombra un lugar cerrado («playa de Benijo», «plage de Benijo», «¿está
abierta…?») lee primero que lo está, con la frase de su ficha. El día que la ficha deja de estar «cerrado»,
vuelve sola la de siempre. Lo comprueba `tools/probar_estado.js`.

**El aviso del hielo en el Teide** (desde el 27 de diciembre de 2026). Cuando el Cabildo restringe los senderos altos por hielo y
nieve, el aviso va en seis fichas y tres respuestas del Asistente, en los once idiomas. No se pone ni se quita a mano:
`node tools/teide_hielo.js --poner AAAA-MM-DD https://fuente` y `node tools/teide_hielo.js --quitar`; sin nada detrás, dice cómo
está. Solo se quita con una fuente que diga que se ha levantado. Los textos, en `tools/datos/teide-hielo.json`.

Cada línea lleva su `nombre`: los sitios por los que pasa, separados por « — ».
Desde el 12 de diciembre de 2026 (nota 131), quince que decían sitios por los que
no pasan (la 111, «Santa Cruz — Los Cristianos (Autopista)», acaba en Costa Adeje;
la 103 va de La Laguna, no de Santa Cruz, al Puerto de la Cruz) llevan el del GTFS
de TITSA (`route_long_name`), con las tildes del castellano y como lo escribe la
web de TITSA. `tools/verificar_red.js` comprueba esos quince, que ninguna línea se
quede sin nombre ni dos tengan el mismo (control 12), y que la ficha del Parque
Marítimo César Manrique diga, en los once idiomas, las guaguas que pasan a menos
de 600 m (control 13).

Tres fichas más dicen sus guaguas con la parada y la distancia (nota 133): Playa
del Duque, Playa Amarilla y el Parque Natural El Montillo. El control 14 mira que
cada una lo diga en los once idiomas y que esas paradas estén en el recorrido de
la app de sus líneas, a esa distancia como mucho; el 15, que el asistente
(`faq/`) no diga de la 111 lo que depende del horario de TITSA: del 8 al 21 de
diciembre de 2026 casi ninguno de sus viajes pasa por Los Cristianos ni entra en
el Aeropuerto Sur, y en la plantilla del 22 en adelante, todos.

**Las paradas no se guardan en la línea.** `TITSA_PARADAS` es un catálogo de
2.561 marquesinas físicas, con los `stop_id` del GTFS agrupados por par
ida/vuelta en el campo `s`. Cada línea guarda `paradas` como lista de claves y
`terminales` como par, y un IIFE de `index.html` —donde empieza el código de
las guaguas— los hidrata a objetos al arrancar. **Un script que lea el fichero
sin hidratar no falla: devuelve `undefined`.** `tools/cargar.js` lee la red ya
hidratada. Y para barrer el fuente buscando textos o idiomas, `tools/fuente.js`
(o `.py`): `index.html` solo ya no es todo el fuente.

Cada línea lleva además `via`: el trazado real de la carretera, sacado de
`shapes.txt` y simplificado con Douglas-Peucker a 12 m. Son 26.398 puntos entre
las 191. Se dibuja como **una sola polilínea**; trocearla subía el botón de
aeropuerto de 31 a 467 ms. Desde el 12 de diciembre de 2026 (nota 128), las de
frecuencia que rehace `tools/gtfs_recorridos.py` llevan también `viaVuelta`, los
tramos de la vuelta que van por otra calle que la ida: 86 líneas, 424 tramos y
2.868 puntos, en la misma polilínea.

Algunas llevan también `restricciones` (nota 124, 9 de diciembre de 2026; y la
nota 125, el 11, con las 106 líneas que quedaban por leer: 17 líneas, 32 tramos): los
tramos donde, según la web de TITSA, la guagua no recoge o no deja («A partir de
la parada 4254 AGUAMANSA en sentido Puerto de la Cruz, NO REALIZA PARADAS PARA
RECOGER»). El GTFS no lo trae. Cada tramo lleva su sentido (1, el del
recorrido; -1, al revés), `subir` o `bajar`, los índices del recorrido con las
claves de esas paradas, y la cita de la web. El planificador (`busTramoHasta` y
`busTramoDesde`) no ofrece un tramo que suba o baje ahí, ni en A→B ni en
«Organice su día». Desde el 11 de diciembre de 2026 (nota 127), las siete que la
web dice solo de los laborables llevan `dias:"laborables"` y valen solo de lunes
a viernes que no sean festivos (los festivos, de `festivos` en
`datos/titsa-horarios.json`, en sus fechas; fuera de ellas o sin él, los
oficiales de Tenerife, `busEsFestivo`); en «Organice su día», que no tiene
día, siempre.

Y las líneas de frecuencia llevan `noPasa` (nota 127): por sentido, los tramos
de su recorrido por los que no pasa ni la mitad de sus guaguas en el GTFS de
TITSA. La app guarda un recorrido por línea y ofrecía la vuelta por las mismas
paradas, y muchas vuelven por otras calles: hacia el Puerto de la Cruz y hacia
Icod, la 102 y la 108 no pasan por Meridiano. Cuenta como que pasa por una
parada la suya, la de enfrente (`s`), la del recorrido a menos de 120 m y la que
se llama igual a menos de 300 m. Con el GTFS del 8 de diciembre de 2026 y los
recorridos de la nota 128: 90 líneas, 631 tramos. Lo cuenta `tools/gtfs_horarios.py` (`no_pasa`), que lo
rehace con cada GTFS en `no_pasa` de `datos/titsa-horarios.json`: la app usa
ese en sus fechas, y el de `datos/titsa.js` fuera de ellas o sin él. El robot
avisa si una línea deja de pasar por todo un sentido, o vuelve a pasar, y el de
`datos/titsa.js` aún no lo dice; se rehace con `python3 tools/gtfs_horarios.py
ZIP --rehacer-no-pasa`. El planificador no ofrece subir ni bajar ahí en ese
sentido, y de una línea cuya parada más cercana es de esas, mira también la más
cercana por la que sí pasa (`paradasPorLinea`).

**Hasta qué día vale el horario de TITSA** (24 de diciembre de 2026). TITSA carga su
GTFS por semanas, hasta un domingo o un lunes; lo de después es una base vieja a la
que le faltan líneas de todos los días. El robot de los horarios
(`tools/gtfs_horarios.py`, con `horario_cargado` de `tools/vigia_titsa.py`) mira día a
día si **están las líneas** de frecuencia de la app: a los días cargados les falta como
mucho el 9 %, también los sábados, los domingos y los festivos, y a los otros del 23 al
38 % (medido en seis GTFS de diciembre de 2026, guardados día a día en
`tools/pruebas/titsa/`); corta en el 15 %. Antes contaba viajes, y tomó el viernes 25 de
diciembre, festivo, por un día a medio cargar: la app se quedaba sin el horario de
Navidad. Lo que TITSA no da esos días va en `sin_viajes`, también de las líneas de pocas
salidas (las lanzaderas de la universidad en vacaciones): la app no lo ofrece y dice «Hoy
no sale». De una línea que ya no está en el GTFS, el robot lee él mismo su página de
titsa.com: si dice que es de días lectivos, no es un aviso y vuelve sola; si su página ya
no existe, lo avisa. Las que el GTFS no trae en ninguna de sus fechas, que llegan a meses
vista, van también en `sin_ruta`: la app no las ofrece ni siquiera pasado el horario
cargado (la 475, que TITSA ya no trae; Jerome, el 24 de diciembre: «Déjala con «Hoy no
sale» hasta que TITSA lo confirme»), y si TITSA las repone, vuelven solas. Y
`festivos_oficiales` lleva los festivos de Tenerife que vienen
(`tools/datos/festivos-tenerife.json`, del BOE), para los días que TITSA aún no ha
cargado. Pasa dos veces al día, a las 05:47 y a las 17:17 UTC.

Y el día (nota 132, 12 de diciembre de 2026). De una línea de frecuencia la app
solo miraba la hora (`lineaDisponibleAhora`, con su `servicio`), y la ofrecía los
días que no sale. El robot de los horarios escribe en `sin_viajes` de
`datos/titsa-horarios.json`, de cada línea de frecuencia, los días de su horario
completo en que no sale ninguna de sus guaguas: con el GTFS del 8 de diciembre de
2026, once líneas (la 448 y la 915, del 14 al 21; la 105, la 127, la 128, la 385,
la 923 y la 940, los sábados, los domingos y el festivo del 8; la 253, los
domingos y el 8; la 901, el 19 y el 20; y la 546, ningún día). Dentro de las
fechas del fichero, ese día la línea no se ofrece en A→B (`busNoSaleHoy`), y la
tarjeta sin guagua dice el primer día que sale («448 (lunes 06:40–21:30)»); fuera
de ellas, o sin el fichero, como antes. En las que pasan de la medianoche, de
madrugada cuenta el día de antes, que es el de sus guaguas. «Organice su día», que
no tiene día, no lo mira. Y fuera de A→B lo dice (nota 134): en el panel de las
guaguas, la línea sigue con su frecuencia y lleva debajo «Hoy no sale»; en el globo
de cada parada y en «Paradas cerca», debajo de las líneas, «Hoy no sale: 448», en
los once idiomas (`busHoyNoSale` y `busHoyNoSaleLineas`). Desde la nota 137 (13 de
diciembre de 2026), de todas las líneas con su horario en el fichero, también las 75
de pocas salidas (ninguno de sus viajes va hoy), y con cuándo vuelve a salir: el día
y la hora de su primera salida (`busHoyNoSaleInfo`). El sábado 12 de diciembre de
2026, en el panel, «Hoy no sale · vuelve a salir: lunes 14, 07:25» (la 461), y en el
globo de la parada 1281 (Nuevo Obrero) y en «Paradas cerca», «Hoy no salen: 105
(lunes 14, 06:15), 106 (lunes 14, 08:45)» (con el GTFS del 8 de diciembre). La hora
de las de frecuencia la escribe el robot en `primeras` (la primera salida de cada
día de las de `sin_viajes`; su `servicio` de `datos/titsa.js` no sirve: con el GTFS
del 8 de diciembre de 2026, la 448 sale a las 07:20 y no a las 06:40); la de las de
pocas salidas sale de sus viajes. A→B sigue con lo de la nota 132.

Y un día que el fichero no trae (nota 151, 24 de diciembre de 2026). TITSA solo da
entero el horario de unos días: el fichero del 22 acababa el 24, y la madrugada de
Navidad A→B ofrecía la 711 y la 104, suspendidas esa noche, y a las 06:30 la 111,
que empezaba a las 08:10. Fuera de las fechas del fichero, o sin él, los días de una
línea salen de su frecuencia («L-V, …») o de `BUS_DIAS_FRECUENCIA` (las siete de
frecuencia que no salen todos los días); los festivos, de `busEsFestivo` (fechas
fijas, el Jueves y el Viernes Santo y, en `BUS_FESTIVOS_MOVIDOS`, el que el decreto
del año pasa a otro día; y, con el fichero, también los de su `festivos_oficiales`,
que el robot saca del BOE); y lo que TITSA y el tranvía avisan aparte (Nochebuena,
Navidad, Año Nuevo y Reyes), de `BUS_AVISOS_DIA`, con su fuente. En sus fechas manda
el fichero. **Cada diciembre hay que poner los avisos del año y, con el decreto del
BOC, los festivos movidos.** Lo mira la sección 23 de `tools/probar_guaguas.js`.

Y las horas de A→B (nota 139, 14 de diciembre de 2026). De una línea de frecuencia,
A→B miraba su `servicio` de `datos/titsa.js`, puesto a mano, y no es el de TITSA:
con el GTFS del 8 de diciembre de 2026, el miércoles 16, de las 102 que salen, 74
tienen su primera salida a 10 minutos o más de la de su `servicio` (la 127, a las
09:10 y no a las 06:25), y 88 la última. El robot de los horarios escribe en
`ventanas`, de cada línea de frecuencia y sentido, cuándo está en servicio cada
día de su horario completo: de su primera salida a su última mientras entre dos
seguidas no pasen más de dos horas (si pasan más, son dos ventanas), en minutos
desde las 00:00 del día en que empieza (pasan de 1440 si acaba al día siguiente).
Por sentido, porque las dos puntas no empiezan ni acaban a la misma hora: ese
miércoles, la 105 sale hacia Punta del Hidalgo hasta las 19:10, y hacia Santa Cruz
hasta las 20:15. Con ellas, en A→B, una línea de frecuencia se ofrece si está en
servicio en el sentido del viaje al llegar a la parada, y en un transbordo, la
segunda al llegar al cambio (`lineaDisponibleAhora` y `busEnServicio`); de
madrugada cuenta la de ayer mientras siga (`busDiaDeServicio`), y la tarjeta sin
guagua dice las que le quedan hoy, «127 (16:05–22:25)», o las del primer día que
tenga, con su nombre (`busVentanasTexto`). Las horas son las de su salida de la
cabecera: en una parada del medio, la guagua pasa más tarde. Fuera de las fechas
del fichero, sin él, o con un recorrido que ya no es el del fichero, su
`servicio`, como antes.

Desde el 12 de diciembre de 2026 (nota 128), los recorridos de las 104 líneas de
frecuencia con viajes en el horario completo son los del GTFS de TITSA, con sus
dos sentidos: `tools/gtfs_recorridos.py ZIP --escribir` pone en una sola lista
las paradas por las que pasa al menos la mitad de los viajes de cada sentido, en
su orden (la ida de menor a mayor índice y la vuelta al revés), y cada sentido
salta las del otro con su `noPasa`, que se rehace después con
`--rehacer-no-pasa`. Antes había un recorrido por línea, el del viaje con más
paradas del GTFS de agosto, en un sentido, y a 78 líneas les faltaban 389
paradas por las que pasan (403 contando cada sentido). Rehace también sus
terminales, su trazado, los índices de sus `restricciones` y lo que tarda la
guagua: hasta cada parada (`tiempos`, el sentido 1, y `tiemposVuelta`, el -1: en
cada tramo entre dos paradas, la mediana de sus viajes del horario completo) y
cada sentido entero (`minutos` y `minutosVuelta`). `busTimeBetween` da la
diferencia entre las dos paradas; donde no hay, los minutos por los km de las
paradas de ese sentido. Contra lo que tardan los viajes del GTFS, en 7.932 pares
de paradas que ya estaban, el error mediano pasa de 2,5 minutos a 0, y el de uno
de cada diez, de más de 10 a 1. Y el catálogo: las paradas nuevas que entran en
algún recorrido y el campo `l`. El robot de los horarios escribe en `red` la
huella de cada recorrido (FNV-1a de sus claves) y la app no usa los viajes ni el
`no_pasa` de una línea cuyo recorrido ya no es ese; y avisa si un horario
completo pasa por paradas que no están en el recorrido de una línea («faltan»):
entonces se vuelve a pasar `tools/gtfs_recorridos.py`, que con el mismo GTFS
deja el fichero igual. Desde el 13 de diciembre de 2026 (nota 136) lo hace el
propio robot (`tools/robot_recorridos.py`): con «faltan», o con un sentido que
deja de pasar, o vuelve a pasar, por todas sus paradas, rehace los recorridos,
el `noPasa` y los horarios con el GTFS de esa vuelta, y los sube solo si pasan
`tools/verificar_red.js`, el mismo GTFS otra vez sin cambios, los horarios con
`--comprobar` y que no es un cambio grande (ninguna línea de frecuencia sin
recorrido o con menos de la mitad de sus paradas, ni más de una de cada cinco
paradas distintas entre todas); si no, deja todo como estaba y lo dice en la
incidencia, y entonces sí hace falta una nota. Desde el 24 de diciembre de 2026
pasa también `tools/auditar_datos.js` (que cada parada esté cerca del trazado de
su línea, entre otras cosas), y no los rehace mientras lo que TITSA tenga cargado
traiga menos de tres laborables que no sean festivos, o no sean más de la mitad
de los días: en Navidad salían los recorridos de los domingos (la 381 perdía
cinco paradas de La Longuera). Lo dice en la incidencia y los rehace solo cuando
TITSA carga una semana corriente. Y la línea que no sale ningún día de los
cargados (la 546, del 25 de diciembre al 3 de enero) se queda como está. Justo
antes de subirlos, con lo que se haya subido mientras tanto, vuelve a pasar `tools/verificar_red.js`: si
no pasa, no sube nada y el flujo sale en rojo. En la app de las tiendas
`datos/titsa.js` va dentro: los recorridos rehechos le llegan con la versión
siguiente. Los botones del aeropuerto encienden las líneas que paran
allí, con la misma regla que A→B (`busParaAlli`); y el mapa, los globos y el
buscador no ponen una línea de frecuencia en una parada por la que no pasa
(`busParaEnClave`).

`frecuencia` y `precio` son texto libre, y `parseFrequencyMinutes()` saca de ahí
los minutos de espera para el planificador. Reconoce tres formas, por este
orden: horas (`~1 h`), rangos y valores en minutos (`30-60 min`, `30 min`) y
expediciones al día (`4 salidas/día`, `L-S, 3-11 salidas/día`). Lo último no es
una frecuencia sino un horario, así que reparte los viajes en una jornada de
12 h; sin cifra asume 2. Antes caía al valor por defecto y **una guagua que pasa
una vez al día se ofrecía como si viniera cada media hora**. Si no reconoce nada
usa 30 minutos. Las nocturnas (`Madrugada`) siguen cayendo en ese valor por
defecto: es lo que queda por hacer aquí. Desde el 8 de diciembre de 2026 (nota
122), las líneas que no tienen frecuencia (las de «N salidas/día», las nocturnas
de «Madrugada», las de hora fija…) llevan sus salidas de verdad en
`datos/titsa-horarios.json`: con ese fichero y dentro de sus fechas, el
planificador no usa para ellas esta estimación, sino la hora a la que sale cada
guagua. Desde el 9 de diciembre de 2026 (nota 124), esas frecuencias son las de
TITSA, contadas en su horario completo: por cada día y sentido, sus salidas, de la
que menos a la que más («3-11 salidas/día»), y delante «L-V», «L-S» o «S-D y
festivos» si no sale todos los días. Desde el 11 de diciembre de 2026 (nota 125),
el robot de los horarios escribe la de cada una, con la misma regla, en
`frecuencias` de `datos/titsa-horarios.json`, y el panel de guaguas enseña esa
dentro de las fechas del fichero, en los once idiomas (una frase sin fila en
`FREQ_I18N`, con la forma de cada idioma: `busFrecuenciaGenerada`); fuera de ellas,
o sin el fichero, la de `datos/titsa.js`. El robot avisa solo de la que no puede
escribir (unos días que el panel no sabe decir, o un horario completo de menos de
7 días): esa se cambia a mano, con su fila de `FREQ_I18N` en los once idiomas.

Las líneas nuevas de TITSA (19 de diciembre de 2026) las mete
`tools/gtfs_lineas_nuevas.py`, enteras y del GTFS: todas las paradas de todos sus
viajes, el trazado (con los ramales de algunos viajes en `viaVuelta`), los minutos y
la frase de su frecuencia. Lo que el GTFS no trae (el nombre, el tipo, el color, el
precio y los avisos) va en `tools/datos/lineas-nuevas.json`, cada cosa con su fuente.
Así entraron la 401 a la 405 (las urbanas de Granadilla), la 464, la 487 y la 673. El
robot de los horarios avisa cada día de las líneas que TITSA tiene y la app no, y al
revés; y una línea a la que TITSA no da sus horas de paso (todas sus paradas con la
hora de salida) va sin horario parada por parada hasta que las dé. Sin su horario de
hoy, A→B la ofrece solo los días que dice su frecuencia («L-V, …»).

Una parada que el GTFS pone a una línea y TITSA, en su web, no, va en
`tools/datos/paradas-quitadas.json`, con sus fuentes y quién lo decidió. Es la 2233 (Pico Ingles)
en la 673: la web de TITSA y su aviso dicen Las Quinteras — Cruz del Carmen, y su GTFS lleva
todos los viajes hasta el Pico del Inglés (Jérôme, 19 de diciembre de 2026: «Sí, quita el Pico del
Inglés»). El lector del GTFS que comparten las herramientas quita esas filas, así que ni el robot de
los horarios, ni el de los recorridos, ni `tools/gtfs_lineas_nuevas.py` la vuelven a poner. Si a un
viaje le quedan así paradas a la misma hora, sigue contando como «sin horas de paso» (se mira el viaje
entero). El robot avisa el día que una regla ya no quita nada. La 673 se rehízo con su herramienta:
dos paradas, el trazado cortado en Cruz del Carmen y 17 minutos (los del GTFS; la web no da la
duración).

**Todas las líneas llevan `precio` menos 5.** TITSA no cobra por línea sino por
trayecto: en las 131 que llevan `precioDesde`, el importe es el mínimo y se
pinta con «desde»; las otras 55 llevan el suyo. Las 5 sin precio son las urbanas de
Granadilla (401 a 405): ni el GTFS ni su página de titsa.com lo dicen, y no se inventa
(`tools/datos/lineas-nuevas.json`). El de la 673, 1,45 € (1,15 € con la tarjeta Ten+
Monedero), es el del aviso de TITSA «Nueva lanzadera en Anaga»; el de la 369, 1 €, el de
su página («Línea con tarifa especial, 1€»). El porqué está en «El precio»,
en `AUDITORIA-FINAL.md`. Si algún día falta el campo, `busPrecioTexto()` no se
inventa nada: devuelve vacío.

El planificador agrupa las paradas por coordenada redondeada a cuatro decimales,
así que **dos líneas solo hacen transbordo si comparten la coordenada exacta**.
Como todas las paradas salen ahora del mismo catálogo, eso ya no depende de
copiar coordenadas a mano. Alcalá llegó a figurar con dos coordenadas separadas
3,7 km y el planificador la trataba como dos pueblos.

Si no hay directa ni con un transbordo, o si se ahorra más de media hora, A→B busca
con dos (`busPlanDosTransbordos`, nota 155). Se cambia solo donde paran cuatro líneas
o más (`busNodos`), en la misma parada o en otra a la vuelta de la esquina, y lo que
se anda cuenta; a igualdad, gana la estación. Entre los pueblos y las ciudades de la
app hay 930 viajes: un lunes a las 10:00, 540 salían ya y 287 más salen así, como el
de Los Cristianos a Masca. Lo comprueba `tools/probar_dos_transbordos.js`, guagua a
guagua, contra `datos/titsa-horarios.json`.

**Lo que TITSA pide para subir** no viene en su GTFS: está en la página de cada línea, y va en
`condicion` (`datos/titsa.js`, nota 164). «prioridad», la 355 y la 462: en unas salidas suben primero
quienes enseñan la entrada del barranco de Masca; A→B lo dice si la suya es de esas, con la hora de la
siguiente que no, y si TITSA cambia una hora y no está en las listas, avisa sin asegurarlo. «reserva»,
la 673: no es el plan si hay otra forma de ir, y se dice debajo para quien ya la tenga (hace falta una
para la ida y otra para la vuelta). «unaVuelta», la
342 y la 348: a qué hora vuelve la única del día. Lo comprueban `tools/verificar_red.js` (control 16) y
`tools/probar_llegar.js`, y cada mes el vigía de TITSA lee las 186 páginas de línea y avisa si otra
línea empieza a pedir algo o si cambian esas salidas.

Día y noche sí son nodos distintos a propósito: las búho paran en los cruces de
la autopista (`Cruce Arico`) y las diurnas en el casco (`Arico`), a kilómetros de
distancia. No se deben unificar.

Lo que distingue dos entradas con el mismo número es el `id` —`bus-711` frente a
`bus-711N`—, que es lo que usan todas las búsquedas del código; `numero` solo se
pinta. Hoy no hay ningún número compartido por dos líneas.

Las líneas se agrupan en el panel por `tipo`: `tranvia`, `norte`, `sur`,
`aeropuerto`, `teide`, `municipal`, `nocturna` y `lanzadera`.

### El cielo de Tenerife

El panel 🔭 tiene cinco pestañas: **esta noche** (el índice de la noche de
0 a 10 con su fórmula a la vista, Sol, Luna, nubes, las horas dorada y azul,
planetas, Vía Láctea y lo mejor para ver a simple vista, con prismáticos y
con telescopio), el **calendario** (lluvias de estrellas, eclipses,
oposiciones, conjunciones, retrógrados, equinoccios y las fases de cada mes,
con «añadir a mi calendario» en cada evento), el **catálogo** por
instrumento, la **carta del cielo** y **dónde ir**. Tiene luz roja para la
noche, y cualquier noche se elige con 📅.

**Todo, a un toque** (nota 166). «Esta noche» empieza por «Apunte al cielo» y
por una fila de etiquetas, una por apartado y con su mismo nombre, que se queda
arriba al bajar, marca por dónde se va y lleva a cada uno; «Dónde ir», igual, y
con los sitios primero (antes, solo lo que falte por guardar para cuando no haya
cobertura). Una tarjeta nueva entra en la fila al pasarla por `apartado()`. En el
calendario y en el catálogo se quedan arriba el filtro y la búsqueda
(`.cielo-fija`). Y **la lupa de la app** también sabe del cielo: «luna»,
«perseidas», «estación espacial» o «Sirio», con o sin tildes y en los once
idiomas, llevan a su apartado, a su filtro o a su ficha (`BUSCA_CIELO`, en
`index.html`, y `TG_CIELO.ir`). Los nombres de esa tabla son los del panel, letra
a letra; si aquí cambia uno, allí también. `tools/probar_cielo_encontrar.js` los
escribe y toca todo como un dedo, a 320 y a 390 píxeles.

**Con uno de los tres modos puesto** (nota 174; apagados), en el móvil este panel
no sale: lo mismo se ve en las páginas de `modulos/modos-cielo.js`. Los cálculos,
la carta, la voz, los avisos y los textos son los de aquí (`TG_CIELO.piezas`);
`TG_CIELO.otro()` le dice al módulo que hay una página delante. Si aquí se añade
un apartado, hace falta su página, y su línea en `DESTINO`.

**La carta** pinta el cielo como se ve: el color del crepúsculo hacia donde
se puso el Sol, la Vía Láctea, cada estrella con el color de su temperatura
(B−V, Ballesteros 2012) y apagándose hacia el horizonte (extinción de las
cumbres canarias, 0,113 mag por masa de aire), la Luna con su fase bien
girada y sus mares (Gazetteer de la UAI), el suelo y los puntos cardinales.
Se arrastra, se pellizca, corre la noche con ▶ (y sigue corriendo al cambiar
las figuras, los nombres, el rumbo o la vista), se guarda o comparte con 📸
y, tocando cualquier astro, sale su **ficha**: dónde está ahora, cuándo sale
y se pone, su recorrido de esa noche pintado en la carta si se pide, y lo
que se sabe de él calculado de datos con fuente —la luz que ves salió hace N
años, su clase y color, cuánto brilla en soles, las lunas de Júpiter ahora,
los anillos de Saturno— más el resumen de Wikipedia en el idioma del lector
(CC BY-SA) o, si no hay artículo en ese idioma, el aviso de que no lo hay,
pedido al abrirla y guardado 30 días en el móvil.

**La Vía Láctea y el suelo, en su sitio** (nota 166). Los contornos de la Vía
Láctea (d3-celestial, tres niveles) pasan una vez a un mapa de su brillo en
coordenadas galácticas (`mapaVia`), y la carta mira ese mapa punto a punto: con
sus huecos, como la Gran Grieta, y nada fuera de la banda. Antes se rellenaba cada
contorno en la pantalla, y como los dos bordes de la banda dan la vuelta al cielo,
se aclaraba media esfera y quedaba una franja oscura a cada lado. El suelo se
recorta por donde pasa el horizonte (`pintarSuelo`), no en casillas de diez
píxeles. `tools/probar_cielo_pintura.js` lo mira en los píxeles, contra una cuenta
aparte.

**«Apunta al cielo»** es la carta a pantalla completa orientada con los
sensores del móvil (brújula, giroscopio, acelerómetro; en iOS pide permiso
en el mismo toque): se levanta el móvil hacia una estrella y el círculo del
centro dice cuál es. Los modos van abajo, en una barra a mano del pulgar y cada
uno con su nombre (nota 166): buscar, cámara, hora, luz roja y compartir. Con la
cámara, su imagen va detrás; con la búsqueda, una flecha lleva hasta el astro, y
el móvil vibra al centrarlo (si está bajo el horizonte, lo dice y no vibra).
La brújula marca el norte magnético: se corrige con la declinación del
WMM2025 en Izaña (`datos/cielo.json`, `declinacion`, calculada por
`tools/cielo_wmm.js` y comprobada contra la tabla de prueba de la NOAA).
Como la brújula de cualquier móvil se descalibra sola —es la queja número
uno de todas las apps del cielo—, la primera vez sale una guía de 20
segundos (lejos de imanes, el ocho en el aire) y el chip «Comprobar la
brújula» pone la Luna, el Sol, un planeta o la estrella más brillante en el
círculo y, al tocar «Ya», mide cuánto se desvía y la corrige; en iOS el chip
de los sensores lleva además la precisión que da el sistema (±N°). Si aun
así no cuadra se arrastra el cielo hasta que encaje. Nada de la cámara ni de
los sensores sale del móvil (política de privacidad, 2). La comprobación
elige solo entre lo que la carta pinta en ese momento: en el crepúsculo, lo
que ya se ve; y nada a más de 65° de altura, donde un grado de pulso son
muchos de rumbo.

**El norte se mide cuando se puede medir** (nota 166). Un iPhone da el rumbo de
su borde de arriba, que con el móvil levantado apunta a cualquier sitio; el
primero que da puede ser el de la última vez, y a veces dice él mismo que no
vale. `BRUJULA`, el bloque común de `modulos/cielo.js` y `modulos/horizonte.js`
(el mismo, letra a letra), lo mide con la pantalla hacia arriba y el móvil
quieto, y levantado sigue con el giroscopio; aprende qué rumbo da ese móvil
levantado y con eso corrige lo que el giroscopio se va yendo. Al volver de otra
app los sensores arrancan de nuevo, con el cero donde les toque: se mide otra
vez. **Si no se sabe dónde está el norte, se dice**, y el aviso se queda hasta
que se sepa: baje un momento el móvil, haga el ocho, o póngalo usted con un
astro o con el dedo (un Android sin brújula también sigue al móvil). Arriba van
el rumbo y la altura del círculo («SE 135° ↑ 48°»); sin norte, solo la altura,
y el círculo no nombra nada. Lo que se ajusta con el dedo vale una hora:
corrige una brújula aquí y ahora. Todo lo que lea el rumbo o el giro de la
pantalla pasa por ese bloque. `tools/probar_brujula.js` lo prueba con un iPhone
simulado que da los datos como los de WebKit, 1.200 ratos al azar, y en la
pantalla con ocho estrellas calculadas aparte.

**Tu noche guiada.** Arriba de «Esta noche», las paradas de la noche
calculadas de lo que está en el cielo a esa hora (ahora, si ya es de noche;
si no, media hora después de la noche cerrada): la Luna si está, los
planetas más brillantes, tres estrellas con nombre, lo mejor a simple
vista, la Vía Láctea si no hay Luna, el primer paso de satélite y la lluvia
de estrellas activa; cada una con dónde está, qué es y «Llévame», que abre
«Apunta al cielo» con la flecha puesta en ella. Es la respuesta a «los
principiantes no saben dónde mirar», la queja que las reseñas repiten. Los
planetas, las estrellas, lo mejor a simple vista y la Vía Láctea salen solo si
la carta los pinta a esa hora: en el crepúsculo, ni el cielo profundo ni lo que
aún no se ve.

«Llévame», como «Encuéntrelo en el cielo» en la ficha del mapa, es siempre el
**cielo en directo**: se apunta con el móvil, y delante está el de ahora. Con
otra noche elegida la guía lo dice, pone delante el mapa de esa noche y el botón
lleva «en directo»; y si se toca, «Apunte al cielo» se abre con la fecha y la
hora de lo que se miraba y un botón a su mapa (nota 147).

**Y en voz alta.** «Leer en voz alta» lee la noche guiada parada a parada
con las voces del propio móvil, las mismas de la audioguía de los lugares
(`speechSynthesis`): «Parada 2 de 8. Saturno. Planeta, en Ballena. Mire
hacia el este, a 18 grados sobre el horizonte…», y deja 30 segundos para
buscarla antes de la siguiente; «Pausa» la detiene, «Seguir» la vuelve a
leer y «Siguiente» no espera. Así se mira el cielo y no la pantalla. Lo que
se oye es lo que pone la tarjeta, más la entrada, la hora de las paradas que
tienen la suya (un paso de satélite, una lluvia cuyo radiante sube más
tarde), «Mire hacia…, a … grados» y «Fin de la noche guiada». Solo usa voces
instaladas en el dispositivo (`localService`), así que lee sin red y el
texto no sale del móvil; si no hay ninguna para el idioma, lo dice y explica
que se puede instalar en los ajustes. Mientras lee, la pantalla no se apaga
(con ella apagada el móvil deja de leer); se para al cerrar el panel o al
cambiar de noche o de idioma, y se queda en pausa al abrir «Apunta al
cielo», al salir de «Esta noche» o si la página deja de verse. No guarda
nada. `tools/auditar_cielo.js` (parte 15) lo comprueba con una voz falsa
que apunta cada frase, en los once idiomas, y que lo que se oye concuerda
con el número («1 grado», «32 stopnie», «5 przystanków»).

**El sistema solar hoy**, al final de «Esta noche»: las órbitas y las
posiciones reales vistas desde encima del polo norte del Sol (Astronomy
Engine), «Hasta Marte» o «Hasta Neptuno», con la noche de la Tierra y
Tenerife sobre ella; se toca un planeta y dice a cuánto está del Sol y de
nosotros, cuánto tarda su luz, a cuántos grados del Sol se ve y dónde está
ahora; el tiempo corre un mes por segundo, y «− 1 mes» y «+ 1 mes» son meses del
calendario: del 31 de enero, al 28 de febrero, y de ahí al 31 de marzo.
`tools/auditar_cielo.js` coteja
cada posición con los elementos keplerianos de la JPL
(`tools/elementos_planetas.json`) calculados aparte.

**La historia de Teide 1** (nota 161). La primera enana marrón confirmada se
descubrió con imágenes tomadas en enero de 1994 desde el Observatorio del Teide,
y está en las Pléyades. La cuentan una tarjeta plegada de «Esta noche» (la fila
de las Pléyades, en el catálogo, lleva ahí) y la ficha de las Pléyades: su sitio
en una carta dibujada con las estrellas del catálogo, qué es una enana marrón,
los cuatro momentos del descubrimiento, una foto de Wikimedia Commons con su
autor y su licencia, una pregunta que se puede repetir y un botón para apuntar
que se han visto las Pléyades. Acertar apunta la historia, nunca la observación;
todo queda en el móvil (`tgo_cielo_mio_v1`: el día y nada más) y se quita ahí
mismo. Cada dato lleva su fuente encima de las filas `cieloT1*`, y el sitio y
las cifras van en `TEIDE1`, en `modulos/cielo.js`. El IAC es la fuente, no un
colaborador: ningún texto puede dar a entender otra cosa. Lo comprueba
`tools/probar_teide1.js`, que proyecta la carta con una cuenta aparte.

**Con el teclado.** Todo el panel se usa con Tab, Intro y Espacio. Casi todo se
rehace al tocar algo, y el foco sigue en su sitio: en el mismo control, o en el
de delante si ha desaparecido («Hoy», al volver a hoy), con su aro a la vista.
Lo lleva `conFoco()`, en `modulos/cielo.js`: **lo que rehaga o esconda un control
pasa por ahí**, y lo que cambie en cada cuadro no se rehace, solo cambia de
texto. `tools/auditar_cielo.js` (parte 18) activa con Intro cada control de las
cinco pestañas, uno a uno, y mira dónde queda el foco (nota 147).

**La luz roja** tiñe toda la pantalla (no solo el panel) y lleva un
regulador de brillo, en el panel y en «Apunta al cielo»; la barra del
sistema se pone en rojo oscuro; y si se abre el panel de noche con la luz
blanca, una pista lo ofrece una vez. Con la luz roja, en un móvil de menos
de 390 px de ancho la cabecera va en dos renglones (el título y la ✕;
debajo, Jérôme, «Luz roja» y el regulador). **Sin cobertura**, el panel sigue
calculándolo todo: «Esta noche» dice qué falta sin red (las nubes y
Wikipedia) y de cuándo son los elementos de los satélites, y «Dónde ir»
comprueba antes de subir que los ficheros del panel están guardados en el
móvil.

**«Dónde ir», con las normas del Parque.** Los cinco sitios que recomienda
Turismo de Tenerife, Izaña (el Observatorio se visita de día y con reserva;
de noche, no) y el Museo de la Ciencia y el Cosmos; el brillo del cielo que
mide el IAC en el Observatorio del Teide (21,20 magnitudes por segundo de
arco cuadrado) y la ruta de paneles entre El Portillo y Chío. Y las normas
del Parque Nacional para la noche, del Plan Rector de Uso y Gestión
(Decreto 182/2025): dónde se puede montar un telescopio, qué luces se
permiten (el láser, solo en las observaciones guiadas), que no se acampa ni
se duerme en el coche y que el vivac se reserva antes en Tenerife ON. El
consejo de antes de subir enlaza la predicción de AEMET para el Teide y, para
ver si arriba está despejado en ese momento, sus cámaras de Izaña (de cielo
completo, una de día y otra de noche, con una foto cada 10 minutos); en «Esta
noche», también debajo de la previsión de nubes (nota 161). Si la
ficha de un sitio lleva un aviso (`estado`, `verificado`, `fuente` y la primera
frase, con «⚠️»), «Dónde ir» lo enseña debajo, con la misma frase
(`primeraFraseAviso`, en `index.html`, la del Asistente y la de «Antes de salir»): así
se dice que el planetario del museo está cerrado, y se quita de un solo sitio
el día que abra (nota 161, `tools/probar_cielo_sitios.js`). Toda la letra del
panel va a 11 px como mínimo, lo que pide Apple para iOS.
`tools/auditar_cielo.js` (partes 16a y 16) lo coteja con sus fuentes y lo
mide en la pantalla, en los once idiomas.

**Los avisos no llegan solos y se quitan de verdad.** En cada evento del
calendario, «Añadir a mi calendario» crea un `.ics` (RFC 5545, con alarma el
día antes) que abre el calendario del móvil, y «Recordármelo en la app» lo
apunta en el móvil para enseñarlo arriba del todo los dos días de antes.
El `.ics` no lleva sitio (ni `LOCATION` ni `GEO`): Izaña es para donde se
calcula, y así lo dice su descripción; el destino lo elige cada uno (nota 158).
Nada por defecto, nada en ningún servidor, y «Quitar todos los avisos» los
quita.

**Un eclipse de Luna, con lo que se ve desde Izaña.** Si la Luna sale o se
pone a mitad, la ficha dice primero el tramo que se ve, con sus horas, y si un
eclipse total se queda aquí en parcial; el horario global va aparte, con su
rótulo. El `.ics` lleva solo ese tramo: el total del 31 de diciembre de 2028
es en Izaña un final de parcial, de 18:20 a 18:36 y con la Luna a 3° como
mucho (nota 147; hasta entonces se exportaba desde las 15:07).

**El buscador**, en el catálogo y con 🔍 en «Apunte al cielo», encuentra una
designación con espacio, con guion o sin nada: «M 42», «m42» y «Messier 42»
son la misma ficha, y «NGC1976» y «NGC 1976», también.

**«¿Sabía que…?», con su fuente.** Cada ficha lleva una curiosidad y, al
final, de dónde sale, como enlace: la de cada planeta trae además la hoja de
la NASA (diámetro en Tierras, cuánto dura su día y su año, lunas conocidas,
temperatura, gravedad, anillos; `datos/planetas.json`, de la Planetary Fact
Sheet de la NSSDCA) y una frase que solo combina esas cifras —Venus gira al
revés y tarda más en dar una vuelta sobre sí mismo que al Sol, Saturno
flotaría, Urano rueda tumbado, la luz tarda 4 h 11 min en llegar a
Neptuno—; la Luna, el perigeo y el apogeo que vienen, la misma cara, los
3,8 cm al año y las huellas del Apolo; el Sol, la Sun Fact Sheet (y en «El
sistema solar hoy», la hoja de cada planeta, la Tierra incluida, lleva la
suya plegada); las estrellas y objetos del sur (Canopus, Omega Centauri…), al norte de qué
latitud ya no salen y a qué altura culminan aquí, y la Polar, que su altura
es la latitud; la Estación Espacial, Tiangong y el Hubble, lo que dicen la
NASA, Wikipedia y The Planetary Society; cada lluvia del calendario, de qué
cometa o asteroide son restos (lista de la IMO) y su historia (NASA, AMS,
Wikipedia; las Perseidas, «lágrimas de San Lorenzo», UCM), plegada tras
«¿Sabía que…?». «Para fotos» añade la luz zodiacal en su temporada
(febrero-marzo al anochecer, septiembre-octubre de madrugada, con si la Luna
molesta esa noche; Britannica) y la sombra triangular del Teide con la hora
de la puesta (TWAN, APOD). `tools/auditar_cielo.js` (parte 13) comprueba que
la copia es la del JSON, que los períodos cumplen la tercera ley de Kepler
con la *a* de la JPL, que cada comparación de las frases se cumple en sus
cifras, el perigeo contra la distancia del motor, la geometría del sur y la
luz zodiacal con la Luna recalculada aparte.

**Las 88 constelaciones, con su historia.** La ficha de cada constelación
dice de dónde viene («una de las 48 constelaciones de Ptolomeo», «dibujada
por los navegantes Keyser y De Houtman», «introducida por Lacaille desde el
cabo de Buena Esperanza»…) y cuánto ocupa («594 grados cuadrados, la n.º 26
de 88»), de las dos tablas de la UAI en Wikipedia (`datos/constelaciones.json`),
y «¿Sabía que…?» con una curiosidad de cada una en los once idiomas —quién
la puso en el cielo, su mito, lo que merece la pena mirar—, escrita a partir
de su página en Star Tales de Ian Ridpath (Orión, de Wikipedia), con las
fuentes como enlace. Van un fichero por idioma (`idiomas/cielo/`), y cada
móvil baja solo el suyo; lo que dice cada página, entre «», queda en la
`cita` de `datos/constelaciones.json`. `tools/auditar_cielo.js` (parte 14) coteja la copia,
que las áreas sumen la esfera, el origen y la estrella más brillante con el
catálogo, los nombres que la UAI ha aprobado después de Star Tales (Uridim,
Alaybasan) y lo que cuatro de ellas dicen de Tenerife con la latitud.

**Todo lo que cambia se calcula en el móvil**, en hora de Canarias y para el
Observatorio del Teide (la ficha `observatorio`, a 2.390 m): ninguna fecha
está escrita en el fuente, así que el calendario de 2031 sale igual de bien
que el de este año. Lo calcula Astronomy Engine (`vendor/`); las lluvias,
desde la longitud solar de su máximo según la IMO, y si la Luna (a más del
30 %) está arriba parte de la noche, se dice desde cuándo o hasta cuándo hay
cielo oscuro: las Perseidas de 2027, «Buenas condiciones desde que se pone
la Luna (03:58)». Las nubes de esta noche
vienen de Open-Meteo, como el resto del tiempo, y si no hay dato la tarjeta
no sale. Los cometas no se predicen: cambian de un día para otro, y el panel
lleva a las fuentes que los siguen.

**La Estación Espacial y los satélites brillantes** sí: la tarjeta de esta
noche y el filtro «🛰️ Satélites» del calendario dan los pasos visibles desde
el Teide de la Estación Espacial Internacional, de la estación china Tiangong
y del telescopio Hubble en las próximas siete noches —a qué hora y por dónde
aparece, lo más alto que sube, dónde se pierde o entra en la sombra de la
Tierra, cuánto dura y cómo brilla—, y cada paso se ve en la carta y en
«Apunta al cielo», con su ficha, su `.ics` (alarma media hora antes) y su
aviso. Un paso «visible» es el de siempre en las tablas de pasos: más de 10°
sobre el horizonte, satélite al Sol y cielo ya oscuro (Sol a más de 6° bajo
el horizonte). Lo calcula el móvil con SGP4 (`vendor/satellite.js`, MIT,
compilado desde su fuente con commit fijado y cotejado con los 33 casos de
verificación oficiales) a partir de los elementos orbitales de
`datos/satelites.json`, que un robot (`.github/workflows/satelites.yml`,
`tools/satelites_traer.py`) renueva dos veces al día de CelesTrak: comprueba
cada línea (longitud, número de catálogo, suma de control) y, si algo no
cuadra, no escribe nada. Con elementos de más de 7 días el panel no enseña
pasos y dice por qué. Starlink no está: son trenes de días. Nada sale del
móvil: lee el fichero de su propio dominio.

**Lo fijo vive en `datos/cielo.json`**, que se rehace desde sus fuentes con
commit fijado (HYG, OpenNGC, d3-celestial, Stellarium, el Bright Star
Catalogue de Yale, los coeficientes del WMM2025):

```
bash tools/cielo_fuentes.sh /tmp/fuentes-cielo
node tools/cielo_construir.js /tmp/fuentes-cielo
node tools/cielo_uai.js /tmp/fuentes-cielo
```

`tools/cielo_uai.js` escribe en `modulos/cielo.js` la tabla `CIELO_UAI`: el
nombre en chino, chino tradicional y búlgaro de las estrellas de la carta con
nombre de la UAI que no están en el catálogo, sacado de las traducciones de
Stellarium, con la misma regla que `CIELO_EST`. Lo que Stellarium no traduce
se queda con el nombre de la UAI (y va en `idiomas/pantalla-aceptado.json`).

El nivel de cada objeto —simple vista, prismáticos o telescopio— **no se
escribe a mano**: sale de su magnitud y de la altura máxima a la que llega
desde Tenerife. En una variable, de su brillo máximo, y su fila dice de cuánto a
cuánto va; en una nova recurrente (T CrB), del mínimo, que es como está salvo en
una erupción cada 80 años.

**Cada cosa abre su ficha.** «Ver en el mapa del cielo» le dice a la carta qué
se tocó, no solo dónde: en el centro de las Pléyades está Alcíone. Hasta la nota
161, 103 de los 375 botones del catálogo abrían otra ficha o una vacía, y cuatro
variables sin sitio en los datos (χ Cyg, R Leo, R CrB y T CrB) salían en el punto
0,0 del cielo, con sus horas y sus alturas mal. `tools/probar_cielo_mapa.js` los
toca uno a uno, mira que cada cosa caiga en la constelación que dice y coteja su
altura con una cuenta aparte.

**Los textos van en `modulos/cielo.js`** (`CIELO_UI` y las tablas `CIELO_*`),
con la misma forma que `UI_TX`; solo las ocho filas que hacen falta antes de
cargarlo (el botón, el título, «cargando» y el botón de la visita guiada) están
en `index.html`. Lo que dicen
de leyes, certificaciones y sitios lleva encima su fuente.
`tools/auditar_cielo.js` comprueba los textos contra el código y el catálogo,
abre las cinco pestañas en los once idiomas, coteja los cálculos con el IMCCE,
la IMO y otros, y abre el panel con el servidor apagado; y, desde la nota 130
(partes 17a y 17), que en el crepúsculo la brújula (minuto a minuto) y la noche
guiada pidan solo lo que la carta pinta, y el teclado en las listas del panel;
y, desde la 147 (parte 18), los eclipses que corta el horizonte, la carta con ▶,
los dos buscadores, el foco del teclado, «Llévame» en otra noche y los meses del
sistema solar.
Como el módulo no tiene etiqueta, se declara con un comentario
`CARGA-PEREZOSA:` para que `tools/fuente.js` lo pegue al fuente y las
herramientas de idiomas lo vean.

### Los tours, con Jérôme de presentador

Tres visitas guiadas, y las tres las hace **Jérôme**: un dibujo SVG propio con el
aspecto de Jerome (`modulos/guia.js`, que no se pide al arrancar). Está
articulado —gira la cabeza, mira, parpadea, respira, mueve la boca con lo que
dice, saluda y señala con el brazo el botón que explica— y cambia de atuendo
según el paso: gafas de sol para el tiempo y el mar, gorra y mochila para el
mapa y las rutas, antifaz para las fiestas, gorro con frontal para el cielo,
cinta en el pelo y toalla al cuello para «Su cuerpo».

- **Las manos son manos.** La que señala es un índice: sale del lado del
  pulgar, que se ve, y los otros tres dedos van doblados y marcados; nunca
  pasa por delante de la cara. Un botón se señala con el índice; algo grande
  (una tarjeta, un tramo de pantalla) se enseña con la mano abierta, de
  presentador. La primera versión llevaba un dedo solo en el centro del puño
  y parecía otro gesto: el control mira que no vuelva.
- **Doce caras** (contento, risa, guiño, pícaro, asombro, ilusión, pensativo,
  serio, cariño, apuro, frío y fiesta): cada paso lleva la suya. Los
  párpados y las cejas se mueven por su cuenta, y con una exclamación
  levanta las cejas.
- **Algunos chistes**: dieciséis pasos acaban con un aparte de Jérôme, en
  cursiva, que cuenta con otra cara («Aquí al autobús se le dice “guagua”.
  Dígalo y ya parecerá de la isla»). Ninguno en los pasos serios: el mar,
  las emergencias, la comida, lo que se guarda.

- **El tour de la app**, por capítulos (el mapa, hoy en la isla, moverse, su
  viaje y por si acaso). Se ofrece una vez al cerrar la bienvenida; quien vio
  uno anterior lo ve ofrecido una vez, como novedades. Un botón que hoy no
  existe (el 3D sin relieve, el «ⓘ» en la app de las tiendas) no se enseña.
- **El tour del cielo**, por las pestañas del panel 🔭, con la luz roja
  encendida un momento en su paso. No pregunta al abrir el panel: la primera
  vez, el botón con la cara de Jérôme late y un globito lo dice, una sola vez.
  De noche, la barra que ofrece la luz roja se aparta mientras dura la visita
  y vuelve al acabar.
- **El tour de «Su cuerpo»**, bajando por la pantalla: el personaje y sus
  colores, el deporte, las metas de la semana, anotar movimiento, «Hoy en la
  isla», «Cruce la isla» y su compañero, los senderos, los grupos, los
  sellos, la postal, lo que se guarda (solo en el dispositivo) y, en la barra
  de abajo, «Aspecto», «Comida», «Evolución» y «Preguntar». No anota nada, no
  abre hojas y
  no cambia de vista: entrar en «Aspecto» o en «Preguntar» pide sus datos a
  la red, y eso no lo decide un tour. Se ofrece como el del cielo: el botón
  con la cara de Jérôme, dentro de la escena (abajo a la izquierda, frente a
  «Girar»), late la primera vez. Ese botón lo pone el cargador de
  `index.html` cada vez que la pantalla se abre: `modulos/cuerpo.js` no se
  toca. Escape cierra el tour y nada más; «atrás» cierra la pantalla y el
  tour se va con ella.
- **«Ver el tour»**, en la leyenda del mapa, abre el menú de visitas: la app
  entera, un capítulo, el cielo o «Su cuerpo».
- **La voz** es opcional (el altavoz del bocadillo): lee cada paso con las
  voces instaladas en el móvil, las de la audioguía (`speechSynthesis`, solo
  `localService`), y pasa sola al siguiente. No se guarda: cada tour empieza
  callado.
- Las cifras se cuentan, no se escriben (los lugares, los idiomas, las
  costas, los pasos), y lo que se señala es la interfaz de verdad.
- En un móvil pequeño, donde no cabe, el bocadillo se aprieta y Jérôme se queda
  en miniatura; con el móvil tumbado, el bocadillo va al lado de lo que
  señala; con «reducir movimiento» no se mueve nada.
- Se guarda solo si ya se vio cada uno, o si el del cielo o el de «Su
  cuerpo» ya se ofreció (`tenerife.tour.seen`, `tenerife.tour.cielo` y
  `tenerife.tour.cuerpo`).

`tools/auditar_tour.js` los recorre enteros en los once idiomas y en cuatro
tamaños de móvil, con la voz (una voz falsa que apunta lo que se lee), con
movimiento, con el móvil lento (un cuadro cada 50 ms: los muelles de Jérôme no
se desbocan) y sin el módulo. Antes de abrir el navegador mira que cada texto
que el módulo pide exista, que cada frase que nombra «Su cuerpo» la llame
como su pantalla, que lo que su tour señala siga estando en
`modulos/cuerpo.js` con ese nombre, que los chistes sigan ahí (y no en los
pasos serios), que cada cara que pide un paso exista y que la mano que
señala siga siendo un índice.

### Emergencias (SOS)

El botón **SOS** de la barra de abajo, entre Rutas y Asistente, abre qué hacer
ante una emergencia en Tenerife —volcán, terremoto, maremoto, incendio,
temporal o un problema en el mar— y a quién llamar. Se hizo el 22 de octubre
de 2026, el día del simulacro VOLCANEX, que mandó a los móviles de la isla un
ES-Alert con un semáforo naranja simulado; esa misma tarde se le sumaron el
maremoto y los otros riesgos, el mar y «la app atenta»; y por la noche, todo
verificado línea a línea contra su fuente oficial vigente («No quiero nada
inventado. Ni que no sea de actualidad más»), los primeros auxilios, el fuego
en un edificio, el apagón y las aglomeraciones.

**La app no decide nunca si hay peligro ni de qué color está el semáforo.**
«Qué pasa ahora» enseña lo oficial, con su fecha y su fuente: los avisos de
AEMET para Tenerife (los mismos que la app ya baja; tocar uno abre el
panel de los avisos) y, con sus robots encendidos, las alertas del Gobierno de
Canarias, el semáforo del último boletín de INVOLCAN y los terremotos del IGN.
Debajo, siempre, los enlaces a cada fuente, y el recordatorio de que si hay
una emergencia en la zona llega un ES-Alert. Si hay algo, una franja arriba
del panel lo resume: los avisos de AEMET, un semáforo que no sea verde, las
alertas de las últimas 24 horas o un terremoto de magnitud 3 o más. No hay
notificaciones push.

- **El 112 no depende del módulo.** La barra roja «Llamar al 112» (`tel:112`)
  y las ocho filas de texto que hacen falta antes de cargarlo están en
  `index.html`. Si `modulos/emergencias.js` no llega, el panel lo dice,
  ofrece reintentar y el 112 sigue ahí.
- **Sin conexión desde el primer día**: el módulo va en `CORE` y el service
  worker lo sirve de la caché al instante, con la red por detrás. En una
  emergencia la red puede ir saturada y el panel no puede esperarla.
- **Veinticinco guías.** «Qué hacer si…», diecinueve en siete grupos: si se
  lo piden las autoridades (evacuar, no salir de casa), si alguien se
  encuentra mal (primeros auxilios: la reanimación, el atragantamiento, el
  infarto, el ictus, una hemorragia, las quemaduras), en el mar (alguien en
  apuros en el agua, con socorrista y sin él; las picaduras; la playa y sus
  siete banderas), el volcán (el semáforo, la ceniza, los gases), el
  terremoto y el maremoto, el incendio, el tiempo y la montaña (incendio,
  lluvias e inundaciones, viento y tormentas, calor y calima, montaña), y en
  el edificio y en la calle (fuego en un edificio, apagón, fiestas y
  aglomeraciones). Y seis para prepararse: la mochila (quince cosas que se
  marcan y se guardan solo en el móvil), el plan familiar, si está de
  visita, ES-Alert, los planes oficiales y los canales oficiales; además,
  «Hospitales en el mapa».
- **Los planes oficiales**: los nueve del Gobierno de Canarias (PLATECA,
  PEVOLCA, PESICAN, INFOCA, PEFMA, PEINCA, PEMERCA, RISQCAN y RADICAN), el
  plan estatal de maremotos (BOE, 2021), el plan insular del Cabildo (PEIN) y
  los de los ayuntamientos, con sus puntos de encuentro; y las directrices
  estatales de riesgo volcánico y de terremotos de octubre de 2026.
- **Cada guía lleva debajo sus fuentes, 90 en total, comprobadas línea a
  línea el 22 de octubre de 2026**: el PEVOLCA, las directrices básicas de
  riesgo volcánico y de terremotos (Órdenes INT/1071/2026 e INT/1069/2026),
  la guía de Protección Civil para las familias (2025), el plan estatal de
  maremotos, los consejos del Gobierno de Canarias, 112 Canarias, INVOLCAN,
  el IGN, la IVHHN, el Ministerio de Sanidad, las guías de 2025 del Consejo
  Europeo de Resucitación, el NHS, la Asociación Española de Pediatría,
  Salvamento Marítimo, la norma canaria de las playas, Tenerife ON, la AESAN
  y el Servicio de Información Toxicológica. Lo que no se pudo comprobar en
  una fuente oficial vigente no está.
- **A quién llamar**: con el 112, las coordenadas del GPS para leérselas
  (no se guardan ni se envían); el 012 para informarse, por su número largo
  (+34 922 470 012), que vale también desde un móvil extranjero; el
  900 202 202 de Salvamento Marítimo (en el mar, también el canal 16 de
  VHF); y el Servicio de Información Toxicológica (+34 91 562 04 20).
- `#sos` abre el panel, `#sos-<guía>` una guía (`#sos-maremoto`), `#sos-ahora`
  el panel bajado hasta «Qué pasa ahora» (adonde lleva el consejo del domingo
  que dice dónde informarse), y en Android el icono tiene el atajo «SOS».
- Los textos, de usted en los once idiomas, van en `modulos/emergencias.js`
  (`EMERG_UI`); se declara con `CARGA-PEREZOSA:` para que `tools/fuente.js`
  lo pegue al fuente y las herramientas de idiomas lo vean. Los titulares de
  las alertas del Gobierno se enseñan como los da él, en castellano, y en
  los otros idiomas una línea lo dice.

Cuatro robots lo tienen al día (se encendieron después de lanzar cada uno a
mano y comprobar lo que escribe). Tres le dan al panel lo que pasa: los terremotos de los últimos diez días cerca de
Tenerife, del canal del IGN (`tools/sismos_ign.py`); el semáforo del
boletín semanal de INVOLCAN (`tools/semaforo_involcan.py`); y las alertas
del Gobierno de Canarias, del canal de su categoría «Alertas»
(`tools/alertas_canarias.py`). Con ellos encendidos, el panel enseña cada
dato con su fecha y su fuente, lo esconde cuando envejece (6 horas los
terremotos y las alertas, 8 días el boletín), y el botón SOS lleva un punto
solo con un boletín que no sea verde o con un terremoto de magnitud 3 o
más en las últimas 24 horas. Si algo no cuadra, no escriben nada. El
cuarto, el vigía (`tools/vigia_sos.py`), no toca la app: una vez por semana
mira las páginas oficiales de las que sale lo que dice el panel y, si una
cambia —un plan nuevo, un consejo distinto— o deja de responder, abre una
incidencia en GitHub para que una persona lo revise.

`tools/auditar_emergencias.js` comprueba en Node las filas, las fuentes de
cada guía, los enlaces, el armazón, el service worker y el manifiesto;
`tools/probar_emergencias.js` abre el panel en un navegador en los once
idiomas, sin el módulo y sin conexión.

---

## Servicios externos

| Servicio | Para qué | Si falla |
|---|---|---|
| OpenStreetMap · ArcGIS | Teselas del mapa | El mapa se queda gris |
| Open-Meteo | Clima y microclimas, y las nubes de esta noche en el panel del cielo | No se muestra el tiempo; en el cielo, sin la tarjeta de nubes |
| Marine Open-Meteo | Estado del mar en 7 costas y, con el viento, «Báñese hoy aquí» | Son dos consultas, que se hacen al abrir el panel (al arrancar, solo el valor de ahora de las 7 costas, para el aviso del botón): si fallan las costas, el panel 🌊 lo dice y las playas siguen con la hora de sus datos (media hora como mucho); si fallan las playas, lo dice y no se recomienda ninguna. De noche, tampoco: de la puesta a la salida del sol (`TGO_SOL`, calculado en el móvil). La advertencia de la bandera y el socorrista está siempre |
| Nominatim | Búsqueda de una dirección en «A→B», solo cuando se pide (el botón «→» o la fila «Buscar «…» en OpenStreetMap»). Mientras se escribe sugiere la propia app, con sus lugares y los pueblos del mapa (`datos/localidades.json`). Se apaga sin publicar nada desde `datos/servicios.json` | La caja sigue sugiriendo lugares y pueblos; al buscar una calle dice que no se pudo |
| OSRM | Rutas A→B; y, en el «Pase de viaje», el dibujo, los kilómetros y el tiempo de cada ruta en coche (solo van sus paradas, nunca la posición; se guarda en el dispositivo y no se vuelve a pedir) | No se calculan rutas; en el «Pase», el mapa pequeño une las paradas en línea recta, sin kilómetros |
| Wikipedia | Fotos de los lugares; en el cielo, el resumen del astro que se abre | Las fichas salen sin foto; la del astro, sin resumen (lo ya leído se guarda 30 días) |
| Supabase | Cuentas y favoritos, el perfil en la cuenta (solo con permiso), anuncios, panel admin, suscripciones push (la tienda está oculta: `TIENDA_ACTIVA = false`) | Esas secciones quedan vacías; el perfil sigue en el dispositivo y se sube cuando vuelve |
| Resend | Los correos de la cuenta: el de confirmarla y el de poner una contraseña nueva. No los pide la app: Supabase los manda por su SMTP propio (`smtp.resend.com`, puerto 465), desde `no-reply@auth.tenerifego.app`, un subdominio verificado en Resend con sus registros DNS en Porkbun. La clave de Resend está solo en el panel de Supabase. El plan gratis manda 100 correos al día y 3.000 al mes, y Supabase, con SMTP propio, deja 30 por hora mientras no se cambie (Authentication → Rate Limits) | No se puede crear una cuenta (Supabase la deshace si no sale el correo de confirmación) ni pedir una contraseña nueva |

**Los créditos de Open-Meteo.** Junto a cada dato suyo (el panel del mar,
los microclimas, «El mar aquí» y el mar de los charcos en el globo, y las
nubes y el índice de la noche en el panel del cielo, también escrito en la
imagen que se comparte) va el crédito que pide su licencia: «Open-Meteo.com»
y «CC BY 4.0» con sus enlaces, quien hace los modelos (DWD, NOAA y ECMWF para
el tiempo) y, con el mar, la frase de Copernicus Marine, «Generated using
E.U. Copernicus Marine Service Information». Son nombres propios y una
fórmula de licencia: iguales en todos los idiomas. Lo vigila `probar_play.js`.

Los dos paneles que dependen del tiempo —el del mar y el de «Báñate aquí
hoy»— **se ocultan si no hay dato real**. Es deliberado: una
recomendación inventada manda a alguien al agua.

---

## Supabase

Once tablas. El esquema y las políticas están en `supabase/`.

| Tabla | Quién puede leer | Quién puede escribir |
|---|---|---|
| `anuncios` | cualquiera, si `visible = true` | solo admin |
| `anuncios_privado` | solo admin (datos de facturación) | solo admin |
| `souvenirs`, `excursiones` | cualquiera, si `visible = true` | solo admin |
| `favorites` | cada usuario los suyos | cada usuario los suyos |
| `perfiles` | cada usuario el suyo | cada usuario el suyo; la fila es su permiso: la crea «Acepto» y retirarlo la borra (`perfil.sql`) |
| `pesos`, `caminatas` | cada usuario los suyos | cada usuario los suyos, y solo con su fila de `perfiles`: caen con ella |
| `push_subs` | **nadie desde el cliente** | alta mediante función (`guardar_push_sub`) |
| `push_sends` | **nadie desde el cliente** | solo el servidor (`enviar-notificacion.js`): un día, una fila, para no enviar dos veces |
| `admins` | RLS activa sin políticas: nadie | nadie |

«Admin» es la función `es_admin()`, que comprueba si el `auth.uid()`
está en `admins`. Es `SECURITY DEFINER` con `search_path` fijo, y solo la
pueden ejecutar `authenticated` y `service_role`: sin sesión, no.

**El panel de administración no es un control de seguridad.** Es una
comodidad de interfaz; quien manda es la RLS del servidor. Si se añade
una tabla nueva, la protección va en la política, no en el JavaScript.

**Y en los permisos de tabla.** Supabase da todos los permisos a `anon`
y a `authenticated` en cada tabla nueva de `public`, así que el fichero
de una tabla nueva empieza por `revoke all … from anon, authenticated` y
da después solo lo que usa la app, como `perfil.sql`. Las tablas de antes
quedaron así el 7 de diciembre de 2026 (`supabase/permisos_minimos.sql`):
la RLS ya no dejaba pasar nada, y ahora además los permisos de tabla son
los justos, también para `TRUNCATE`, que la RLS no cubre.

---

## Notificación diaria

Cadena completa, y los tres eslabones tienen que estar:

1. **La app** pide permiso y suscribe el dispositivo
   (`pushManager.subscribe`), y guarda la suscripción llamando a
   `guardar_push_sub()`, con el idioma de la app; cuando el idioma cambia,
   vuelve a llamarla y la función se lo pone a la suscripción que ya hay
   (`supabase/push-servicios.sql`). La tarjeta que lo propone solo sale con la app
   instalada en la pantalla de inicio: en iOS es obligatorio y en Android es
   lo sensato. El botón «Activar notificaciones» está siempre: en el perfil
   (lo que abre «Cuenta»), con sesión y sin ella, y en la ficha de la cuenta
   (con la sesión iniciada y en «Continuar como invitado»). Con los avisos
   encendidos, el mismo botón los apaga: anula la suscripción y deja una marca
   (`tgo_push_no`) para que la app instalada no la vuelva a crear al abrirse.
   La suscripción no va unida a ninguna cuenta.
2. **El workflow** se lanza doce veces, de las 00:07 a las 15:07 UTC:
   nueve de madrugada, porque GitHub retrasa sus crons varias horas, y tres
   de reserva a las 09:07, 12:07 y 15:07, porque a veces lanza los primeros
   a su hora y se salta los demás (el 2 de diciembre de 2026 ninguno cayó
   dentro y no salió). Envía el primero que cae dentro de la ventana (de 7
   a 16 h en Canarias): coge la frase del día de
   `frases.json` y la envía firmada con las claves VAPID; `push_sends`
   impide que salga dos veces el mismo día. Borra las suscripciones que
   devuelven 404 o 410.
3. **El service worker** escucha `push` y muestra la notificación, y
   `notificationclick` enfoca la app si ya está abierta. Al tocarla solo
   se abre una dirección de la propia app: si el aviso trae otra, se abre
   la app y nada más.

Si falta el paso 3 no se ve nada: el navegador enseña su propio mensaje
genérico y Chrome puede acabar cancelando la suscripción.

Las claves privadas —VAPID y `service_role`— viven **solo en GitHub
Secrets**. Nunca en el repositorio. Y el paso del robot que las lleva no
instala nada: `web-push` se instala antes, en un paso sin secretos, con
`npm ci --ignore-scripts`, que pone lo que dice `package-lock.json` y nada
más, sin dejar que ningún paquete ejecute nada al instalarse.

---

## Seguridad: qué protege y qué no

**La clave de Supabase incrustada es la `anon`, y es pública por
diseño.** Está en el HTML a la vista y no pasa nada: lo que protege los
datos es la RLS. Lo que nunca puede aparecer aquí es la `service_role`.

**La CSP lleva `'unsafe-inline'` en `script-src`**, y no es un descuido:
la app tiene manejadores `onclick` por todas partes y sin eso no
arranca. La consecuencia práctica es que **la CSP no frena un XSS**.
Quien lo frena es el escapado, y por eso importa tanto.

**`connect-src` nombra, uno a uno, los dominios con los que la app
habla.** El de Supabase es el del proyecto de la app
(`aupjvdrubjytryzqirdn.supabase.co`, en https y en wss), no
`*.supabase.co`: si el proyecto cambia, cambia ahí también. Los únicos
comodines son los de Wikipedia.

**Las tres páginas fijas llevan su propia CSP, y esa sí frena.**
`404.html`, `borrar-cuenta.html` y `privacidad.html` no piden nada fuera:
su política es `default-src 'none'`, con el icono de casa y con su
estilo y su guion por la huella sha256 de su texto, sin
`'unsafe-inline'`. La huella la calcula `tools/pagina_fija.py` al generar
la página: tocarlas a mano las rompe. `tools/probar_csp.js` vigila las
cuatro políticas, en los ficheros y en un navegador.

Al escribir HTML:

- `escapeHtml()` para el texto, `escapeAttr()` para los atributos.
- **Nunca metas un dato dentro de un `onclick`.** Ni escapado. El
  navegador convierte `&#39;` en `'` *antes* de compilar el JavaScript,
  así que el escapado se deshace justo antes de ejecutarse. Usa
  `data-algo="…"` y engánchalo con `addEventListener`.
- Los enlaces externos, por `bindExternalLink()`, que valida el
  protocolo y añade `noopener`.

**Leaflet y MarkerCluster están alojados aquí**, no en un CDN: al ser
del mismo origen los cubre `script-src 'self'`, y el mapa arranca aunque
el CDN esté caído. El SDK de Supabase también, desde el 22 de octubre de
2026 (`vendor/supabase.js`, la versión exacta con su `integrity`): ningún
script viene ya de un CDN.

Estas cabeceras **no** funcionan dentro de un `<meta>` y el navegador
las ignora: `X-Content-Type-Options`, `Permissions-Policy` y
`frame-ancestors`. Contra el clickjacking hay un guardia en JavaScript,
porque GitHub Pages no permite cabeceras propias.

### Lo que está pendiente

Conocido y sin resolver:

- **Las coordenadas GPS exactas del usuario** se envían a
  `router.project-osrm.org`, que es un servidor de demostración público.
  (A `nominatim.openstreetmap.org` no van coordenadas: va el texto de una
  dirección, y solo cuando se pide buscarla. Desde el 4 de diciembre de 2026
  la app sigue su política de uso: no le pregunta mientras se escribe, cada
  dispositivo hace una petición por segundo como mucho y no pregunta dos
  veces lo mismo, da el crédito, se puede apagar desde `datos/servicios.json`
  y dice quién es: la web, con su dirección —el Referer—, y la app de las
  tiendas, con su nombre detrás del User-Agent desde la próxima compilación.)
- **`leaflet.markercluster` desborda la pila** en `zoomToShowLayer` con
  ciertos marcadores. Es anterior a la revisión de seguridad y sigue
  ahí.

---

## La app para las tiendas

Desde el 21 de octubre de 2026 la misma PWA se empaqueta para la App Store
con Capacitor (`app/`, `LANZAMIENTO-APP-STORE.md`). No hay una segunda app:
`tools/app_preparar.js` copia a `app/www/` lo que `index.html` pide en el
móvil (medido el 22 de octubre de 2026: 96 ficheros, 26,0 MB, con los dos
mapas) y le pone a `index.html` una sola línea, `window.TGO_NATIVO = true`.
Con esa marca la app no registra service worker (todo viaja dentro, también
la librería de la cuenta), no ofrece instalarse,
esconde los dos botones de avisos push, el de la cuenta y el de
«Continuar como invitado» (WKWebView no tiene Web Push), y pide a
la web viva los datos que cambian a diario —precios, avisos de AEMET,
elementos de los satélites— con los de dentro de respaldo
(`tgoFetchDatos`, en la cabecera de `index.html`). Y lleva un poco de código
nativo, uno solo: la ruta del «Pase de viaje» sigue con la pantalla
apagada (`app/ios/plantillas/nativo/`: la ubicación y la voz del iPhone
en segundo plano, con la misma lógica que `modulos/pase.js`, probada
con los mismos casos, `tools/pase_ruta_casos.json`, en el Mac del flujo
antes de compilar). En la web eso no se puede: con la pantalla apagada
el navegador para la página. Y dice lo que es verdad
dentro de ella: el asistente lleva su propia respuesta en tres preguntas
—sin conexión, instalar la app y la frase de cada mañana—
(`faq/fuente/nativo/`), y el aviso del cielo sin permiso de cámara o de
sensores no manda a los ajustes del navegador. En la web la marca no
existe y nada cambia: `tools/probar_app.js` abre las dos en Chromium y lo
comprueba. Las frases de los permisos de iOS salen de la política de
privacidad de cada idioma, y `tools/auditar_app_store.js` coteja la ficha de
la tienda con los límites de Apple, con las cifras de hoy y con el nombre
que cada función lleva en la app. Compilar,
firmar y subir no necesita un Mac en casa: `.github/workflows/app-store.yml`
y `app/fastlane/Fastfile` lo hacen en una máquina macOS de GitHub (gratis en
repositorios públicos), y `tools/app_store_metadata.js` pone la ficha y las
capturas en el formato que `fastlane deliver` sube (y, desde la 1.1.0, las
novedades de cada versión, de `datos/app-store/novedades.json`). Lo que Jerome tiene que
decidir y hacer desde el móvil, y el paso a paso con Mac y sin él, está en
`LANZAMIENTO-APP-STORE.md`.

---

## Antes de dar por buena una tanda de cambios

Por orden de lo que más ha dolido:

1. **Cero `pageerrors`** al cargar. Un error de sintaxis dentro de
   `places[]` se lleva por delante la aplicación entera.
2. **Los once idiomas**, no solo el español. Cambiar de idioma en vivo y
   mirar que la sección nueva se repinta.
3. **Ningún idioma vacío** en `desc` ni en `cat`, y ninguna categoría
   sin nombre: las dos cosas fallan en silencio.
4. **Ids únicos** y coordenadas dentro de la isla.
5. **Los avisos ⚠️ traducidos.** Si el español avisa de algo y la
   traducción no, quien lee en otro idioma no se entera.

Y una regla sobre los datos: **si no hay fuente, no se inventa el
dato**. Ya se retiró una función que generaba avisos meteorológicos
ficticios y los mostraba como si fueran oficiales. Es mejor una ficha
incompleta que una que miente.
