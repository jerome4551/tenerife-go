// Tenerife Go SW v6 - endurecido + notificaciones - 2026-08-07
/* Subir la version no es cosmetico: el manejador de 'activate' borra todo
   cache cuyo nombre no sea este. Hace falta para tirar las respuestas del
   tiempo que la v5 dejo guardadas para siempre. Si se quedara en v5, quien
   ya tenga la app instalada seguiria viendo la prevision del dia que la
   abrio por primera vez. */
const CACHE = 'tgo-v7-2026-09-01-teselas';

/* La huella del relieve de «La isla en 3D» (31 de octubre de 2026): los 16
   primeros caracteres del sha256 de mapa/tenerife-relieve.json, o «ninguno»
   mientras no se haya generado. Dos cosas:
   · con «ninguno», el precache no pide los tres ficheros del relieve (serian
     tres 404 en cada instalacion);
   · cambia con el relieve, y un sw.js distinto es lo que hace que los moviles
     que ya tienen la app instalen otra vez el service worker y bajen el
     relieve nuevo al precache (CORE), aunque no abran el 3D con conexion.
   La escriben tools/relieve_construir.py y el workflow generar-relieve.yml,
   en el mismo commit que el relieve, y la coteja relieve_construir.py
   --comprobar. La misma va en index.html. */
const RELIEVE_HUELLA = '68fa0d571081d04e';

/* La huella del mapa base (31 de octubre de 2026, tarde): los 16 primeros caracteres del
   sha256 de mapa/tenerife-base.pmtiles. El mapa base se sirve del precache (cache primero), y
   el precache solo se rehace cuando cambia este fichero: sin la huella, un mapa base nuevo (el
   workflow generar-mapa.yml lo rehace con cada mapa detallado nuevo) no llegaria nunca a los
   moviles que ya tienen la app. La escribe tools/mapa_base.py y la coteja su --comprobar. */
const MAPA_BASE_HUELLA = '2bc177440a93d319';

/* La huella de las fuentes (18 de diciembre de 2026): los 16 primeros caracteres del sha256 de vendor/fuentes.css y
   de cada fichero de vendor/fuentes/. La hoja de las fuentes se sirve del precache (cache primero), y el precache solo
   se rehace cuando cambia este fichero: sin la huella, una hoja nueva (ese dia, la que trae el cirilico del bulgaro)
   no llegaria nunca a los moviles que ya tienen la app. La escribe tools/bajar_fuentes.sh y la coteja
   tools/auditar_letras_fuentes.js --todo. */
const FUENTES_HUELLA = '77704caa1905bb9d';

/* El cache del mapa va aparte y a proposito.

   Aparte del CACHE de la app porque el manejador de 'activate' borra todo
   cache cuyo nombre no sea el suyo: si las teselas vivieran ahi, cada
   actualizacion de la app dejaria al usuario otra vez sin mapa offline.
   Aqui sobreviven a las subidas de version; solo se van con el boton de
   vaciar del panel de informacion.

   El tope es por numero de teselas, no por bytes: una respuesta opaca no
   deja leer su tamano. La isla entera de z8 a z13 son 600 teselas contadas
   sobre la caja de navegacion del mapa, asi que 1.200 deja sitio de sobra
   para todo eso y para lo que se haya mirado de cerca. */
const TESELAS = 'tgo-teselas-v1';
const TESELAS_TOPE = 1200;

/* El mapa detallado de OSM, si el usuario lo ha descargado. Lo gestiona
   entero la app; aqui solo hace falta saber que este cache NO se borra al
   actualizar. Son decenas de megas y volver a pedirlos porque ha salido una
   version nueva de la app seria una tomadura de pelo. */
const MAPA_OSM = 'tgo-mapa-osm-v1';
const CORE = [
  './', './index.html', './manifest.webmanifest',
  /* La red de guaguas y tranvia: salio de index.html el 9 de octubre de 2026
     y la app la carga al arrancar, antes de su codigo. Sin ella aqui, quien
     abriera la app sin conexion se quedaria sin guaguas. */
  './datos/titsa.js',
  /* Las salidas de verdad de las lineas de pocas salidas (8 de diciembre de 2026, nota 122): sin conexion tambien,
     que es cuando mas falta saber a que hora pasa la guagua. «Red primero» abajo: lo rehace un robot. */
  './datos/titsa-horarios.json',
  /* El panel «Cielo de Tenerife» (17 de octubre de 2026): su modulo, el motor
     de calculo y el catalogo no se piden al arrancar, pero tienen que estar
     sin conexion, porque donde se usan es en el Teide. */
  './modulos/cielo.js', './vendor/astronomy.browser.min.js', './datos/cielo.json',
  /* El perfil (22 de octubre de 2026): el catalogo de avatares se pide al
     arrancar si hay uno elegido, para pintarlo en el boton de la cuenta, y al
     abrir el perfil; la pantalla, al tocar «Cuenta». Sin conexion tienen que
     estar. Van tambien «red primero» abajo, como el cielo: sin subir el
     nombre de la cache, el service worker nuevo los precarga al instalarse
     con cache: 'reload'. */
  './modulos/avatares.js', './modulos/perfil.js',
  /* «Su cuerpo» (31 de octubre de 2026), que va dentro de la pestaña Cuerpo del perfil desde el
     1 de noviembre: el modulo, aqui y «red primero» abajo, como el perfil. Sus datos
     (datos/cuerpo/*.json: los 533 ejercicios, uno comun y uno por idioma, y desde el 3 de
     noviembre las respuestas del asistente y las guias de los deportes, uno por idioma) no se
     precargan: son los once idiomas y cada persona lee uno. Se guardan al usarlos, tambien
     «red primero», y asi sin conexion sale lo ultimo que se abrio. Lo mismo el fondo del mapa
     de «Cruce la isla» (9 de noviembre de 2026, bloque 8: datos/cuerpo/isla-relieve-dia.webp y
     -noche.webp, unos 41 y 28 kB, de tools/cuerpo_isla_relieve.py): se guarda la primera vez que
     se ve con red; si no hay, el mapa sale con la costa que el modulo dibuja debajo. */
  './modulos/cuerpo.js',
  /* Jérôme, el entrenador (11 de noviembre de 2026): el vídeo de cada ejercicio de «Su cuerpo»
     (el motor y las coreografías, unos 320 kB con los 75 ejercicios del bloque 2; no hay archivos
     de vídeo). Lo pide modulos/cuerpo.js al abrir la ficha de un ejercicio, y donde se mira es en
     el gimnasio o en la calle: tiene que estar sin conexión desde el primer día. Aquí y «red
     primero» abajo, como el módulo de «Su cuerpo». */
  './modulos/entrenador.js',
  /* El panel de EMERGENCIAS (22 de octubre de 2026): tiene que estar sin
     conexion desde el primer dia, y no esperar a la red: va abajo con su
     propia estrategia (cache al instante, red por detras). */
  './modulos/emergencias.js',
  /* La isla en 3D (31 de octubre de 2026): el modulo y el relieve, tres
     ficheros de mapa/ que hace tools/relieve_construir.py. Tienen que estar
     sin conexion desde el primer dia, como el cielo: el 3D se mira en el
     monte. Van tambien «red primero» abajo, y los tres juntos: el .json lleva
     las sumas con las que el modulo comprueba los dos PNG, asi que uno nuevo
     con los PNG de antes no se dibuja (lo dice, en vez de pintar mal). */
  './modulos/isla3d.js', './mapa/tenerife-relieve.json', './mapa/tenerife-relieve.png', './mapa/tenerife-relieve-ao.png',
  /* Jérôme y sus tours (10 de noviembre de 2026): el presentador, el motor y los tours de la
     app, del cielo y de «Su cuerpo». No se pide al arrancar, pero tiene que estar sin conexion:
     el tour del cielo se abre donde se mira el cielo. Va tambien «red primero» abajo, como los demas. */
  './modulos/guia.js',
  /* «Antes de salir» y «Mi coche y mi posición» (20 de noviembre de 2026): se
     miran antes de salir o en un aparcamiento, a veces ya sin cobertura. Van
     tambien «red primero» abajo, como los demas modulos. */
  './modulos/antes.js', './modulos/micoche.js',
  /* El «Pase de viaje» y «¿Qué estoy viendo?» (21 de noviembre de 2026): las rutas se usan ya
     en el coche y la vista, en un mirador, muchas veces sin cobertura. «Red primero» abajo. */
  './modulos/pase.js', './modulos/horizonte.js',
  /* Los satelites (21 de octubre de 2026): el motor SGP4 y los elementos
     orbitales que renueva el robot cada dia. Los elementos van tambien «red
     primero» abajo: cambian a diario. */
  './vendor/satellite.js', './datos/satelites.json',
  /* Los nombres del mapa para «A→B» (4 de diciembre de 2026, nota 102): los pueblos, barrios y
     parajes del mapa base, con los que la caja de la direccion sugiere mientras se escribe sin
     preguntar a nadie. Sin conexion tienen que estar, como el mapa del que salen. Van tambien
     «red primero» abajo: los escribe tools/localidades.py, y con `cached || fetch` unos nuevos
     no llegarian a quien ya tuviera los de antes. */
  './datos/localidades.json',
  // Leaflet y MarkerCluster ya no vienen de un CDN: viven en ./vendor/.
  // Al ser del propio origen se precachean aqui, asi el mapa tambien
  // arranca sin conexion.
  './vendor/leaflet.js', './vendor/leaflet.css',
  './vendor/leaflet.markercluster.js', './vendor/MarkerCluster.css',
  // El motor del mapa vectorial. Va aqui desde el primer momento para que
  // cuando haga falta ya este: sin conexion no se puede ir a buscarlo.
  './vendor/pmtiles.js', './vendor/protomaps-leaflet.js',
  // La libreria de la cuenta (Supabase), alojada aqui desde el 22 de octubre
  // de 2026: sin conexion, la cuenta tambien arranca.
  './vendor/supabase.js',
  /* El mapa base de la isla: 1,1 MB de OpenStreetMap (la costa, las
     carreteras, los pueblos, los picos y las playas), recortado del mapa
     detallado que ya esta en el repositorio (tools/mapa_base.py; su huella,
     arriba). Va en el precache a proposito, no en una descarga aparte: quien
     se pierde en el monte no tuvo antes la precaucion de pulsar "descargar
     mapa". */
  './mapa/tenerife-base.pmtiles',
  /* Las fuentes. Antes venian de fonts.googleapis.com, asi que sin
     cobertura la app se veia con la tipografia del sistema: una app
     offline-first que perdia su cara al quedarse sin datos.
     Van LATIN y LATIN-EXT, que son las que necesitan los nueve idiomas de
     alfabeto latino -el polaco usa latin-ext: a, c, e, l, n, s, z con
     signo-. El CIRILICO del bulgaro y el vietnamita NO se precachean: son
     63 kB que la mayoria no pide nunca, y el manejador de abajo los guarda
     solo la primera vez que alguien los usa. Desde el 18 de diciembre de
     2026 el cirilico son dos: el de Cormorant Garamond (los titulos) y el
     de Inter con el nombre de DM Sans (el texto, 18 kB mas), y van igual.
     (Aqui habia otro comentario de antes, que decia que el cirilico se
     precacheaba: no era asi, y se quito ese dia.) */
  './vendor/fuentes.css',
  './vendor/fuentes/cormorantgaramond-400-latin-ext.woff2',
  './vendor/fuentes/cormorantgaramond-400-latin.woff2',
  './vendor/fuentes/cormorantgaramond-600-latin-ext.woff2',
  './vendor/fuentes/cormorantgaramond-600-latin.woff2',
  './vendor/fuentes/cormorantgaramond-700-latin-ext.woff2',
  './vendor/fuentes/cormorantgaramond-700-latin.woff2',
  './vendor/fuentes/dmsans-300-latin-ext.woff2',
  './vendor/fuentes/dmsans-300-latin.woff2',
  './vendor/fuentes/dmsans-400-latin-ext.woff2',
  './vendor/fuentes/dmsans-400-latin.woff2',
  './vendor/fuentes/dmsans-500-latin-ext.woff2',
  './vendor/fuentes/dmsans-500-latin.woff2'
];

self.addEventListener('install', e => {
  // Uno a uno en vez de addAll: addAll es atomico y un solo fichero que
  // faltara tumbaria toda la instalacion.
  e.waitUntil(
    caches.open(CACHE).then(c => Promise.all(
      CORE.filter(u => RELIEVE_HUELLA !== 'ninguno' || !/\/mapa\/tenerife-relieve/.test(u))
        .map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))
    )).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== TESELAS && k !== MAPA_OSM).map(k => caches.delete(k))))
      // las teselas de OSM que guardaron las versiones de antes se van: ver esTeselaOSM()
      .then(() => caches.open(TESELAS).then(c => c.keys().then(ks =>
        Promise.all(ks.filter(k => { try { return esTeselaOSM(new URL(k.url)); } catch (_) { return false; } })
          .map(k => c.delete(k))))).catch(() => {}))
      .then(() => recortarTeselas())
      .then(() => self.clients.claim())
  );
});

/* Que se puede guardar en el cache.

   Para la app (index.html) se exige ademas que sea del propio origen y
   sin redirecciones: antes valia cualquier respuesta, asi que una pagina
   de error 404/500 de GitHub Pages, o el portal cautivo del wifi de un
   hotel, quedaban grabados como si fueran la app y se seguian mostrando
   sin conexion hasta limpiar el cache a mano. */
function guardableShell(res) {
  return res && res.ok && res.type === 'basic' && !res.redirected;
}
function guardable(res) {
  return res && res.ok && (res.type === 'basic' || res.type === 'cors');
}
/* Un fallo del servidor que se pasa solo: un 5xx, un 429 (GitHub Pages, con
   demasiadas visitas a la vez) o un 408. Con copia guardada vale lo mismo que
   no tener red: sale la copia. Hasta la nota 147 (20 de diciembre de 2026)
   salia el error: con un 503, la app ya instalada abria en blanco con su copia
   al lado. Un 404 no entra: dice que ese fichero ya no esta, y con la copia
   seguiria vivo para siempre. */
function falloPasajero(res) {
  return res.status >= 500 || res.status === 429 || res.status === 408;
}

/* El clon hay que hacerlo YA, no dentro del .then: para cuando ese
   callback corre, el navegador puede haber empezado a leer el cuerpo y
   res.clone() lanza "Response body is already used". */
function guardar(req, res) {
  const copia = res.clone();
  caches.open(CACHE).then(c => c.put(req, copia)).catch(() => {});
}

/* Una tesela del mapa que se guarda: las de Esri (satelite y topo), y solo
   esas. Las de OpenStreetMap, no: ver esTeselaOSM(). */
function esTesela(url) {
  return url.hostname === 'server.arcgisonline.com';
}

/* Una tesela de OpenStreetMap (16 de octubre de 2026, LANZAMIENTO-PLAY.md
   1.6). Su politica de teselas
   (https://operations.osmfoundation.org/policies/tiles/) dice: «Offline use
   is not permitted on tile.openstreetmap.org». Volver a ver lo ya visto
   desde una cache que respete sus cabeceras si vale, y eso ya lo hace la
   cache HTTP del navegador: estas teselas van solo por red y este service
   worker no las guarda ni las sirve. Sin conexion la app pasa sola a la capa
   «Isla offline», que es nuestra (irAIslaSinRed, en index.html).

   El patron tiene que dejar fuera a nominatim.openstreetmap.org, que es un
   geocodificador: se compara el dominio entero y no con
   includes('openstreetmap'), que cogia a los dos. */
function esTeselaOSM(url) {
  return /(^|\.)tile\.openstreetmap\.org$/.test(url.hostname);
}

/* El recorte no puede correr en cada tesela: keys() recorre el cache entero
   y al mover el mapa entran teselas a docenas. Corre cada 50 y ademas en
   cada 'activate'. El service worker puede morirse entre medias y reiniciar
   la cuenta, asi que el tope es un techo aproximado, no exacto: lo que
   importa es que exista y que 'activate' lo aplique siempre. */
let _desdeRecorte = 0;
function recortarTeselas() {
  return caches.open(TESELAS)
    .then(c => c.keys().then(ks => {
      if (ks.length <= TESELAS_TOPE) return;
      // keys() devuelve en orden de insercion: se van las mas viejas.
      return Promise.all(ks.slice(0, ks.length - TESELAS_TOPE).map(k => c.delete(k)));
    }))
    .catch(() => {});
}

function guardarTesela(req, res) {
  const copia = res.clone();
  return caches.open(TESELAS)
    .then(c => c.put(req, copia))
    .then(() => { if (++_desdeRecorte >= 50) { _desdeRecorte = 0; return recortarTeselas(); } })
    .catch(() => {});
}

self.addEventListener('fetch', e => {
  const req = e.request;

  // Solo GET. Un POST (login, guardar favoritos) no se toca; ademas
  // cache.put() con un POST lanza excepcion.
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (_) { return; }

  // Solo http/https: con chrome-extension:// y similares, cache.put falla.
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  /* El mapa: red primero, cache de respaldo.

     Estaba en la lista de "no cachear nunca" junto a las APIs del tiempo,
     con el argumento de "siempre fresco". Pero una tesela no es un dato
     vivo: es contenido, igual que la Wikipedia, que esa lista ya deja pasar.
     Era el motivo de que la app se abriera sin mapa en un avion —el resto
     respondia y lo unico que importa, no— y de que "Mapa interactivo
     offline" fuera mentira.

     Se pide siempre a la red primero, asi que con conexion se comporta
     exactamente igual que antes. Sin conexion sale lo que el usuario ya haya
     mirado. Desde el 16 de octubre de 2026, solo las teselas de Esri
     (satelite y topo): las de OpenStreetMap no se guardan, porque su
     politica no permite usarlas sin conexion (ver esTeselaOSM). Y una
     tesela mala que se colara nunca se queda pegada: en linea se vuelve a
     pedir siempre.

     Se guarda tambien la respuesta opaca (type 'opaque', status 0). Las
     capas de index.html no piden CORS y no se les toca: cambiar crossOrigin
     arriesga romper el mapa en linea, que hoy funciona, y no hay forma de
     comprobar desde aqui que el servidor mande las cabeceras. Una
     opaca no se puede mirar por dentro, pero para servirsela a un <img>
     vale igual. */
  /* El mapa detallado no pasa por aqui. Lo descarga la app y lo guarda en su
     cache; si ademas lo cachease este manejador, el movil acabaria con dos
     copias de decenas de megas. */
  if (url.pathname.endsWith('/mapa/tenerife-osm.pmtiles')) return;

  /* «Tenerife Go a traves del tiempo» (28 de diciembre de 2026): el juego va aparte, en isla/, y pide unos
     100 MB de datos a trozos, segun se anda. No se guarda nada suyo en la cache de la app: lo lleva el
     navegador. Solo se mira que su pagina llegue: sin red, la app instalada enseñaria el error del sistema, y en
     el iPhone ahi no hay flecha atras. En vez de eso se vuelve a la app, que abre con lo guardado y dice que no
     hay conexion. */
  if (/\/isla\//.test(url.pathname)) {
    if (req.mode === 'navigate') e.respondWith(fetch(req).catch(() => Response.redirect(self.registration.scope)));
    return;
  }

  // Las teselas de OpenStreetMap: solo red, sin pasar por aqui (esTeselaOSM).
  if (esTeselaOSM(url)) return;

  /* El interruptor de los servicios de fuera (datos/servicios.json; 4 de diciembre de 2026, nota
     102): solo red, sin pasar por aqui. Con el la app deja de preguntar direcciones a Nominatim
     cuando haga falta, sin publicar otra version, y eso solo vale si lo que lee es lo que hay hoy
     en la web: una copia guardada seguiria diciendo «activo» para siempre. Sin red no se lee, y
     entonces la app no pregunta. */
  if (url.pathname.endsWith('/datos/servicios.json')) return;

  if (esTesela(url)) {
    e.respondWith(
      fetch(req).then(res => {
        if (res && (res.type === 'opaque' || guardable(res))) e.waitUntil(guardarTesela(req, res));
        return res;
      }).catch(() => caches.open(TESELAS)
        .then(c => c.match(req))
        .then(r => r || Response.error()))
    );
    return;
  }

  /* Lo que NO se cachea nunca.

     A la lista de siempre -supabase, mapas y geocodificador- se le anaden
     el tiempo y las rutas, que es de donde venia un fallo que no se veia.

     Las URLs del tiempo no llevan fecha: el panel del sol pide siempre
     exactamente
       api.open-meteo.com/v1/forecast?latitude=<las 6 zonas>&current=...
     byte a byte la misma cadena hoy, manana y dentro de un mes. Como este
     manejador responde `cached || fetch(req)`, en cuanto esa respuesta
     entraba una vez en el cache ya no se volvia a preguntar a la red jamas.
     La app tiene su propio cache de 30 minutos y lo hace bien: cuando
     caducaba, llamaba a fetch... y el service worker le devolvia la misma
     prevision del primer dia. De ahi que saliera "la misma prevision
     durante muchos dias".

     Afecta a lo mismo en el estado del mar, el "donde me bano" y a las
     rutas de OSRM. (Los avisos de AEMET ya no se piden a aemet.es desde el
     12 de octubre de 2026: van en datos/avisos-aemet.json, mas abajo.)

     Aqui no se pone caducidad ni se cambia a red-primero: no hace falta.
     Cada modulo ya guarda su ultima lectura buena en localStorage con 30
     minutos de vida y tira de ella en el catch si no hay red. El cache del
     service worker solo estorbaba. Lo que si se queda cacheado es
     Wikipedia: eso es contenido, no un dato vivo, y ahi ayuda sin mentir. */
  /* Los precios de las gasolineras, desde el 7 de octubre, se piden en vivo al
     Ministerio como el tiempo a Open-Meteo: tampoco se cachean aqui. */
  /* Y desde el 10 de noviembre, la comprobación de las contraseñas filtradas (api.pwnedpasswords.com): ni se guarda
     ni se sirve de la cache, que dejaría en el móvil el principio de la huella. */
  const EN_VIVO = ['open-meteo.com', 'project-osrm.org', 'serviciosmin.gob.es', 'minetur.gob.es', 'pwnedpasswords.com'];
  if (url.hostname.includes('supabase.co') || url.hostname.includes('nominatim') ||
      EN_VIVO.some(h => url.hostname === h || url.hostname.endsWith('.' + h))) {
    return; // no cachear apis, tiempo ni rutas - siempre fresco
  }

  e.respondWith(
    caches.match(req).then(cached => {
      /* El panel de EMERGENCIAS (22 de octubre de 2026): de la cache al
         instante y la red por detras. En una emergencia la red puede ir
         saturada: con «red primero» el panel esperaria a que la peticion
         fallase, sin plazo, y con `cached || fetch` una version nueva no
         llegaria nunca. Asi abre ya con lo que tenga y la siguiente vez
         trae lo nuevo. Sin copia, a la red como cualquier otro. */
      if (url.pathname.endsWith('/modulos/emergencias.js')) {
        const red = fetch(req).then(res => {
          if (guardableShell(res)) guardar(req, res);
          return res;
        });
        if (cached) { e.waitUntil(red.catch(() => {})); return cached; }
        return red.catch(() => Response.error());
      }
      /* Las curiosidades de las 88 constelaciones (idiomas/cielo/<lang>.json,
         22 de octubre de 2026) van igual: una por idioma, la de quien mira,
         que el panel del cielo pide al abrirse y que tiene que estar en el
         Teide. */
      /* Los idiomas de los lugares van con index.html, no por su cuenta.
         idiomas/<lang>.json lleva las descripciones de los 804 lugares en ese
         idioma, y idiomas/etiquetas/<lang>.json los chips del globo, en ese
         idioma. faq/<lang>.json son las 122 respuestas del asistente en ese
         idioma, y las tres cosas cambian con la app aunque vayan aparte;
         index.html solo trae el castellano. Si este manejador los
         sirviera con `cached || fetch` -lo de por defecto-, una version nueva
         de la app jamas veria las traducciones nuevas: el primer fichero que
         entrase en el cache se quedaria ahi para siempre, que es exactamente
         el fallo que ya tuvo la prevision del tiempo. Red primero y cache de
         respaldo, igual que el armazon, porque son la misma cosa. */
      // Network first for index.html to get updates fast
      /* Los precios de las gasolineras, tambien red primero: se rehacen a las
         7:00 y a las 15:00, y con `cached || fetch` el primero que entrase se
         quedaria para siempre. Sin red sale el ultimo, y la app no lo ensena
         si tiene mas de 2 dias. El municipio de cada gasolinera (con el que la
         app calcula en vivo las mas baratas) tambien: cambia si cambia una
         ficha, y con `cached || fetch` se quedaria el primero. */
      /* La red de guaguas (datos/titsa.js) tambien: es un trozo de index.html
         que vive aparte, y con `cached || fetch` una red nueva no llegaria
         nunca a quien ya tuviera la vieja. Y sus horarios
         (datos/titsa-horarios.json, nota 122), que rehace un robot los lunes
         y los jueves: con `cached || fetch` se quedarian los primeros, y a
         las dos semanas ya no servirian. */
      /* Y los avisos de AEMET (12 de octubre de 2026): el fichero se rehace
         cada hora; con `cached || fetch` el primero que entrase se quedaria
         para siempre, que es justo lo que no puede pasar con un aviso. Sin
         red sale el ultimo, con su hora, y la app dice desde cuando no se ha
         podido comprobar. */
      /* Y los tres robots del panel de EMERGENCIAS (22 de octubre de 2026):
         los terremotos del IGN cerca de Tenerife y las alertas del Gobierno
         de Canarias, que se rehacen cada hora, y el semaforo del boletin
         semanal de INVOLCAN. Con `cached || fetch` el primero que entrase se
         quedaria para siempre. Sin red sale el ultimo, con su hora, y el
         panel lo dice o lo esconde. Mientras esten apagados
         (window.SOS_DATOS vacio) nadie los pide. */
      /* Y las dos paginas fijas que pide Google Play (16 de octubre de 2026,
         LANZAMIENTO-PLAY.md 1.2 y 1.3): borrar-cuenta.html y privacidad.html.
         Son texto legal; con `cached || fetch` el primer texto que entrase
         se quedaria para siempre aunque la politica cambiara. */
      /* Y «Su cuerpo» (31 de octubre de 2026): el modulo, como el perfil, y
         sus datos (datos/cuerpo/*.json). Cambian con el modulo, y con
         `cached || fetch` unas respuestas nuevas del asistente no llegarian
         nunca a quien ya tuviera las viejas. */
      /* Y el personaje en 3D (7 de noviembre de 2026, bloque 3): su motor
         (modulos/cuerpo3d.js) y el indice de sus datos (datos/cuerpo3d/indice.json),
         red primero por lo mismo. Los demas ficheros de datos/cuerpo3d/ (las mallas en
         .bin y las texturas) llevan en el nombre la huella de su contenido: un dato
         nuevo es un fichero nuevo, que nombra un indice nuevo, asi que esos se guardan
         con lo de por defecto (cache primero) y no se piden dos veces. Ni el motor ni
         los datos se precargan: se piden al abrir «Su cuerpo», si hay WebGL 2. */
      /* Y los tres modos (24 de diciembre de 2026, nota 154): modulos/modos.js y su hoja, y los trozos de cada grupo de
         pantallas (modulos/modos-dia.js, modos-hoy.js, modos-sos.js, modos-viaje.js, modos-cuenta.js, modos-cuerpo.js
         y modos-cielo.js; notas 155, 157, 162, 163, 168 y 174), red primero por lo mismo: todos los que se llamen modos-<algo>, para que ninguno
         nuevo se quede fuera de la regla.
         No estan en el precache mientras index.html diga MODOS_PUBLICO = false: solo los pide quien los prueba con
         #modos, y se quedan guardados al usarlos. Al encenderlos para todos van arriba, en CORE, con sus dibujos
         (modulos/modos/) y sus letras (vendor/fuentes-modos/): tools/probar_modos.js no deja encenderlos sin eso. */
      /* Y los nombres del mapa para «A→B» (4 de diciembre de 2026, nota 102; datos/localidades.json):
         red primero por lo mismo, y en el precache, arriba. */
      if (req.url.endsWith('index.html') || req.url.endsWith('/') ||
          url.pathname.endsWith('/borrar-cuenta.html') ||
          url.pathname.endsWith('/privacidad.html') ||
          url.pathname.endsWith('/datos/titsa.js') ||
          url.pathname.endsWith('/datos/titsa-horarios.json') ||
          url.pathname.endsWith('/modulos/cielo.js') ||
          url.pathname.endsWith('/modulos/avatares.js') ||
          url.pathname.endsWith('/modulos/perfil.js') ||
          url.pathname.endsWith('/modulos/cuerpo.js') ||
          /\/datos\/cuerpo\/[a-z0-9-]+\.(json|webp)$/.test(url.pathname) ||
          url.pathname.endsWith('/modulos/entrenador.js') ||
          url.pathname.endsWith('/modulos/cuerpo3d.js') ||
          url.pathname.endsWith('/datos/cuerpo3d/indice.json') ||
          url.pathname.endsWith('/modulos/isla3d.js') ||
          url.pathname.endsWith('/modulos/guia.js') ||
          url.pathname.endsWith('/modulos/antes.js') ||
          url.pathname.endsWith('/modulos/micoche.js') ||
          url.pathname.endsWith('/modulos/pase.js') ||
          url.pathname.endsWith('/modulos/horizonte.js') ||
          /\/modulos\/modos(-[a-z]+)?\.(js|css)$/.test(url.pathname) ||
          /\/mapa\/tenerife-relieve(-ao)?\.(png|json)$/.test(url.pathname) ||
          url.pathname.endsWith('/datos/cielo.json') ||
          url.pathname.endsWith('/datos/satelites.json') ||
          url.pathname.endsWith('/datos/localidades.json') ||
          url.pathname.endsWith('/datos/precios-gasolineras.json') ||
          url.pathname.endsWith('/datos/gasolineras-municipio.json') ||
          url.pathname.endsWith('/datos/avisos-aemet.json') ||
          url.pathname.endsWith('/datos/sismos-ign.json') ||
          url.pathname.endsWith('/datos/semaforo-involcan.json') ||
          url.pathname.endsWith('/datos/alertas-canarias.json') ||
          /\/(idiomas\/(etiquetas\/|cielo\/)?|faq\/)[a-z]{2,3}\.json$/.test(url.pathname)) {
        /* Sin copia (la primera vez): como siempre, a la red y sin plazo. */
        if (!cached) return fetch(req).then(res => {
          if (guardableShell(res)) guardar(req, res);
          return res;
        }).catch(() => cached);
        /* Con copia (20 de noviembre de 2026, prueba de los dos moviles, bloque 1): la red tiene 3 s para traer la
           respuesta ENTERA. Con una barra de cobertura la app ya guardada tardaba 45 s en abrir, y con la red colgada
           90 s: la copia solo salia si la red fallaba, no si iba lenta o no contestaba. Se espera al cuerpo entero y no
           a las cabeceras, porque con 100 kbit/s las cabeceras llegan enseguida y el cuerpo un minuto despues. Si no
           llega a tiempo, sale la copia, y la red sigue por detras y la deja guardada para la vez siguiente. Y si el
           servidor contesta con un fallo pasajero (falloPasajero, arriba), la copia tambien, y enseguida. Lo demas que
           no se puede guardar (un 404, una redireccion) se devuelve como antes, sin pisar la copia.
           Comprobado en tools/auditar_sw.js (9h y 12). */
        const entera = fetch(req).then(res => {
          if (falloPasajero(res)) return cached;
          if (!guardableShell(res)) return res;
          return res.blob().then(b => {
            const nueva = new Response(b, { status: res.status, statusText: res.statusText, headers: res.headers });
            guardar(req, nueva);
            return nueva;
          });
        });
        e.waitUntil(entera.catch(() => {}));
        return Promise.race([
          entera.catch(() => cached),
          new Promise(r => setTimeout(() => r(cached), 3000))
        ]);
      }
      return cached || fetch(req).then(res => {
        if (guardable(res)) guardar(req, res);
        return res;
      });
    })
  );
});

/* ── MENSAJES DESDE LA APP ─────────────────────────────────────────
   index.html lleva tiempo mandando tres mensajes por postMessage y aqui
   no habia nadie escuchando, asi que los tres caian al vacio:

     SKIP_WAITING  lo manda el boton "hay una version nueva". Sin esto el
                   service worker nuevo se quedaba esperando y la app solo
                   se actualizaba por el recargar de emergencia de 1,5 s.
     GET_VERSION   por eso la pantalla de informacion enseñaba "?".
     CLEAR_CACHES  el boton de limpiar cache. Este es el peor de los tres:
                   la app esperaba 2 segundos, no recibia respuesta, y se
                   iba a un plan B que borra las caches cuyo nombre empieza
                   por "tenerife-". La nuestra se llama "tgo-...". No
                   coincidia ninguna. O sea que el boton decia que habia
                   limpiado y no borraba absolutamente nada.

   Se responde siempre por e.ports[0], que es el canal que abre la app. */
self.addEventListener('message', e => {
  const d = e.data || {};
  const responder = msg => { try { if (e.ports && e.ports[0]) e.ports[0].postMessage(msg); } catch (_) {} };

  if (d.type === 'SKIP_WAITING') { self.skipWaiting(); responder({ ok: true }); return; }
  if (d.type === 'GET_VERSION')  { responder({ version: CACHE }); return; }
  if (d.type === 'CLEAR_CACHES') {
    e.waitUntil(
      caches.keys()
        .then(keys => Promise.all(keys.map(k => caches.delete(k))))
        .then(() => responder({ ok: true }))
        .catch(() => responder({ ok: false }))
    );
    return;
  }
});

/* ── NOTIFICACIONES ────────────────────────────────────────────────
   Sin estos dos manejadores la cadena de la notificacion diaria se
   cortaba en el ultimo paso: la app suscribia el dispositivo, el
   workflow enviaba el aviso con las claves VAPID... y aqui no habia
   nadie escuchando. El navegador acaba mostrando su propio mensaje
   generico de "este sitio se actualizo en segundo plano", y Chrome
   puede llegar a cancelar la suscripcion si eso se repite.

   El servidor manda {title, body, url, lang} desde
   enviar-notificacion.js. Se leen con tolerancia: si el cuerpo no es
   JSON valido se usa el texto tal cual, y si no hay nada se cae a un
   titulo por defecto, porque una notificacion vacia es peor que una
   escueta. */
self.addEventListener('push', e => {
  let d = {};
  if (e.data) {
    try { d = e.data.json() || {}; }
    catch (_) { try { d = { body: e.data.text() }; } catch (__) { d = {}; } }
  }
  const titulo = d.title || 'Tenerife Go';
  const opciones = {
    body: d.body || '',
    icon: './icon-192.png',
    badge: './icon-192.png',
    lang: d.lang || 'es',
    /* El tag hace que una notificacion nueva sustituya a la anterior en vez
       de amontonarse. Por defecto sigue siendo 'tgo-diaria', que es lo que
       se quiere para la frase de cada dia.

       Pero ahora puede venir en el mensaje: un aviso puntual -el eclipse-
       no debe borrar la frase del dia ni que la frase del dia siguiente lo
       borre a el. Cada cosa con su tag. */
    tag: (typeof d.tag === 'string' && d.tag) ? d.tag.slice(0, 40) : 'tgo-diaria',
    renotify: true,
    data: { url: d.url || './index.html' }
  };
  e.waitUntil(self.registration.showNotification(titulo, opciones));
});

/* Al tocar la notificacion: si la app ya esta abierta se trae al frente
   en vez de abrir una pestana mas.
   El consejo del domingo y el aviso del semaforo (24 de octubre de 2026)
   llevan a una guia del panel SOS (#sos-...). Con la app ya abierta, traerla
   al frente no basta: se le dice a la pagina que la abra (el bloque
   EMERGENCIAS de index.html lo escucha). Cerrada, se abre con esa direccion
   y el panel la lee al arrancar. */

/* SOLO SE ABRE UNA DIRECCION DE LA APP (6 de diciembre de 2026; auditoria
   del 4-12, B2). La direccion viene dentro del aviso, y se abria tal cual,
   fuera de donde fuera. Quien lograra enviar un aviso -le harian falta la
   clave VAPID privada y las claves de la suscripcion- podia llevar a quien
   lo tocara a cualquier web, con el nombre y el icono de Tenerife Go encima.
   Ahora la direccion se resuelve contra el sitio de este service worker (su
   ambito, self.registration.scope) y solo vale si cae dentro: mismo origen
   -protocolo, dominio y puerto- y dentro de su carpeta. Si no, o si no se
   entiende, se abre la app y nada mas. Se mira al tocar y no al recibir: asi
   vale tambien para un aviso que mostro una version anterior. */
function destinoDeLaApp(pedida) {
  const ambito = self.registration.scope;
  const inicio = new URL('./index.html', ambito).href;
  if (typeof pedida !== 'string' || !pedida) return inicio;
  try {
    const u = new URL(pedida, ambito);
    if (u.origin === new URL(ambito).origin && u.href.indexOf(ambito) === 0) return u.href;
  } catch (_) {}
  return inicio;
}

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const destino = destinoDeLaApp(e.notification.data && e.notification.data.url);
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(lista => {
      for (const c of lista) {
        if (c.url.indexOf(self.registration.scope) === 0 && 'focus' in c) {
          try { c.postMessage({ tgo: 'abrir', url: destino }); } catch (_) {}
          return c.focus();
        }
      }
      return self.clients.openWindow(destino);
    })
  );
});
