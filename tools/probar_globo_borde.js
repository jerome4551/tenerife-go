#!/usr/bin/env node
/* probar_globo_borde.js — el globo de un lugar del borde de la isla, abierto con su enlace, sin errores.
 *
 *     node tools/probar_globo_borde.js            sin navegador
 *     node tools/probar_globo_borde.js PUERTO     y, con la app servida en 127.0.0.1:PUERTO, en un navegador
 *
 * POR QUE. El 3 de diciembre de 2026, al comprobar en la web la serie del «Pase de viaje», abrir en escritorio
 * (1280 px) el enlace de Benijo, index.html#lugar=benijo, daba un error de página: «RangeError: Maximum call stack
 * size exceeded». Igual con Almáciga, Roque de las Bodegas, el faro de Anaga, Punta del Hidalgo y Antequera: los
 * lugares más al norte y al este, junto al límite del mapa. El globo se abría, pero con la pila reventada por debajo.
 * La causa: los globos llevaban keepInView, que los vuelve a encuadrar en cada «moveend», y el mapa lleva maxBounds,
 * que no deja salir de la isla. En el borde, las dos reglas se pisaban: el globo paraba la animación de maxBounds, eso
 * daba otro «moveend», maxBounds empezaba otra, el globo la paraba... sin fin. Ningún control lo veía: abren los
 * globos desde el buscador, en el móvil o con lugares de en medio. Sin keepInView, autoPan los sigue encuadrando al
 * abrirse y se ven igual que antes. Un freno a la repetición dentro de Leaflet también quitaba el error, pero dejaba
 * el mapa moviéndose solo (17 «moveend» en tres segundos): por eso aquí se mira también que el mapa se quede quieto.
 *
 * EL GLOBO QUE NO CABE (nota 96, 3 de diciembre de 2026). Sin keepInView quedaba el corte que Code dejó dicho: en
 * escritorio, el globo de los lugares del norte, cortado por arriba (el faro de Anaga, 121 px: el título y la ✕ debajo
 * de la barra), porque maxBounds no deja subir el mapa. Y dos más del mismo tipo: los globos que crecen al abrirse,
 * unos px debajo de la barra, y en las pantallas bajas los globos altos, con los botones y el marcador debajo de la
 * barra de abajo. Jérôme: arreglarlo sin hacer daño a la app ni cambiar nada más. index.html, «EL GLOBO QUE NO CABE»:
 * mientras se abre, si el globo o su marcador se salen del mapa, el mapa se mueve lo justo (sin salir de maxBounds) y
 * lo que no se puede mover se le quita al alto del globo, que se desliza por dentro, como en el móvil.
 *
 * EL GLOBO DEL ANCHO DE LO QUE LLEVA DENTRO (nota 98, 3 de diciembre de 2026). En escritorio, desde 1200 px, los
 * botones y las etiquetas del globo se salían 33 px por la derecha (de 768 a 1199, se comían el margen derecho):
 * .popup-inner mide 280 px desde 768 y 320 desde 1200, y Leaflet le daba al contenido del globo 261 (maxWidth: 260).
 * Jérôme: «Arréglalo ya». index.html, .globo-lugar: el contenido del globo, del ancho de .popup-inner; lo de dentro,
 * igual que antes, y el globo, centrado en su marcador.
 *
 * QUE MIRA.
 *   Sin navegador:
 *   1. que ningún L.popup de index.html ni de modulos/ lleva keepInView: true;
 *   2. que el mapa sigue con su maxBounds (si no, este control no probaría nada);
 *   2b. que index.html lleva el arreglo del globo que no cabe, y que vendor/leaflet.js sigue siendo la Leaflet 1.9.4
 *      con las piezas que usa (_limitCenter, _panAnim, _animatingZoom y _flyToFrame): si un día se cambia, avisa.
 *   2c. que los dos globos que llevan .popup-inner (el de los lugares y el de los anuncios) llevan la clase globo-lugar,
 *      y que el ancho que .globo-lugar le da al contenido es, en cada tamaño, el de .popup-inner (si uno cambia y el
 *      otro no, lo de dentro vuelve a salirse o el globo queda más ancho que lo suyo).
 *   Con PUERTO, en la app servida:
 *   3. los tres lugares más cerca de cada lado del límite del mapa (norte, este, sur y oeste), en escritorio
 *      (1280 x 900) y en el móvil (390 x 844): se abre de cero index.html#lugar=ID y se mira que sale su globo, que no
 *      hay ningún error de página y que, entre el segundo 3 y el 6, el mapa no se mueve solo;
 *   4. que el control sabe ver el fallo: con keepInView puesto a mano en el globo del lugar más al norte, abierto en
 *      escritorio mientras el mapa se mueve hacia él, vuelve el error.
 *   5. en esas mismas aperturas, el globo entero dentro del mapa: ni por arriba (debajo de la barra) ni su marcador
 *      por abajo; su ✕ a la vista; nada cortado por los lados; y, si se ha acortado, que su contenido se desliza;
 *   6. lo mismo en un portátil (1366 x 768) con los globos altos que se salían por abajo;
 *   7. que el control sabe ver el corte: sin el arreglo (TG_GLOBO.activo = false), el globo del lugar más al norte,
 *      abierto en escritorio mientras el mapa se mueve hacia él, vuelve a quedar cortado por arriba, y el del kayak de
 *      Punta de Teno, en el portátil, por abajo;
 *   7b. que con su enlace, que lo abre con el mapa quieto (abrirGlobo, nota 149), el del norte cabe aunque falte el
 *      arreglo;
 *   8. que un globo que cabe no cambia: abierto con el arreglo y sin él, el mismo sitio, el mismo alto y el mapa en
 *      el mismo punto;
 *   9. que un globo acortado se lee entero: con la rueda, encima del globo, se llega a lo último (el botón del coche)
 *      y el mapa no se mueve (el del norte, abierto mientras el mapa se mueve, que es como se acorta en escritorio).
 *  10. que nada de lo de dentro se sale del globo por los lados, en el móvil (390 px), en una tableta (768 px) y en
 *      escritorio (1280 px), con un lugar de en medio, el del norte y un anuncio de prueba (sin red: se pinta
 *      con renderAdMarkers); que el margen de la derecha no es menor que el de la izquierda (de 768 a 1199 px se
 *      quedaba en 7 px, y el de la izquierda, en 22); que lo de dentro mide lo que mide .popup-inner en ese tamaño
 *      (280 y 320 px), y que el globo está centrado en su marcador;
 *  11. que el control sabe ver el fallo: sin la clase globo-lugar, en escritorio, lo de dentro vuelve a salirse.
 *
 * EL GLOBO QUE SE CERRABA SOLO (nota 101, 4 de diciembre de 2026). La auditoría lo vio tocando de verdad un marcador:
 * en una pantalla baja (un iPhone SE dentro de Safari, 375 x 553; un Android de 360 x 560; cualquier móvil tumbado; una
 * tableta tumbada con un globo alto) el globo salía y, un cuarto de segundo después, desaparecía. autoPan baja el mapa
 * para enseñar el globo; si es más alto que el hueco, su marcador queda por debajo del borde, y el grupo de marcadores,
 * que en el móvil retira lo que no se ve, lo quitaba, y con él su globo, antes de que «El globo que no cabe» llegara
 * a encajarlo. Ningún control lo veía: abren los globos en pantallas altas, con el enlace o desde el buscador.
 * index.html, «EL GLOBO, SU MARCADOR Y LOS BOTONES FLOTANTES»: el marcador del globo abierto cuenta como visible.
 *   2d. (sin navegador) que index.html lleva ese arreglo y que vendor/leaflet.markercluster.js sigue teniendo lo que usa;
 *  12. en cinco pantallas bajas, con el marcador en el centro del mapa y un toque de verdad en él: el globo sale, no se
 *      cierra, cabe en el mapa (ni cortado por arriba ni con su marcador por debajo del borde) y su ✕ se puede tocar;
 *  13. que el control sabe ver el fallo: sin sujetar el marcador (TG_GLOBO.sujeta = false), en el iPhone SE dentro de
 *      Safari el globo vuelve a cerrarse solo.
 *
 * EL GLOBO, CON EL MAPA QUIETO (nota 149, 21 de diciembre de 2026). Desde abrirGlobo(), el enlace #lugar= abre el globo
 * cuando el mapa ha terminado de moverse, y no a la vez. El corte de arriba del lugar más al norte y el bucle de
 * keepInView salían de abrirlo con el mapa aún en marcha: con el mapa quieto, autoPan hace sitio y en escritorio el globo
 * cabe entero, también sin el arreglo (7b). Pero un globo puede seguir abriéndose con el mapa en marcha: un toque en un
 * marcador mientras el mapa aún se desliza. Por eso el 4, el 7 (el del norte) y el 9 lo abren así, a propósito, como lo
 * abría antes el enlace: el arreglo y la falta de keepInView se siguen probando donde hacen falta.
 *
 * LA FOTO DEL GLOBO (28 de diciembre de 2026). El 8 salió en rojo una vez, con la máquina muy cargada: loro-parque en el
 * portátil, 12 px más abajo con el arreglo que sin él. Era la prueba: el globo nace con el hueco de la foto (524 px), que
 * ahí no cabe por 4, y encoge a 385 cuando Wikipedia dice que no la hay. Sin internet, eso era antes de que el mapa se
 * parara; con el procesador lento, después, y entonces el arreglo lo bajaba, como debe. Ahora cada caso se pide:
 *   8. un globo que se sabe sin foto (lo que guarda la app en wikiPhotoCache) y que cabe: igual con el arreglo y sin él;
 *  8b. con la foto aún por llegar (Wikipedia no contesta): sin el arreglo, el globo queda cortado por arriba; con él, entero.
 * Sale con 1 si algo falla.
 */
'use strict';
const fs = require('fs'), path = require('path');
const RAIZ = path.join(__dirname, '..');
const PUERTO = process.argv[2];
let malos = 0, bien = 0;
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)).slice(0, 400) : '')); }
};
const leer = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');

/* 1 y 2 — sin keepInView, y con maxBounds */
const html = leer('index.html');
const fuentes = ['index.html'].concat(fs.readdirSync(path.join(RAIZ, 'modulos')).filter(f => /\.js$/.test(f)).map(f => 'modulos/' + f));
const conKeep = fuentes.filter(f => /keepInView\s*:\s*true/.test(leer(f)));
ok(conKeep.length === 0, 'ningún globo lleva keepInView: true (index.html y modulos/)', conKeep);
const mb = html.match(/const tenerifeBounds = L\.latLngBounds\(L\.latLng\((-?[\d.]+), (-?[\d.]+)\), L\.latLng\((-?[\d.]+), (-?[\d.]+)\)\);/);
ok(!!mb && /maxBounds: tenerifeBounds,/.test(html), 'el mapa lleva maxBounds: tenerifeBounds', mb && mb[0]);
if (!mb) { console.log('\n' + bien + ' bien, ' + malos + ' mal'); process.exit(1); }
/* 2b — el globo que no cabe (nota 96): su código y su estilo, y lo que usa de Leaflet 1.9.4 */
ok(/const TG_GLOBO = \{ activo: true/.test(html) && /\.popup-inner\.globo-encajado \{/.test(html) && /map\.on\('popupopen', function \(e\) \{\n    const el = e\.popup/.test(html),
  'index.html lleva «EL GLOBO QUE NO CABE»: el código y su estilo');
const vendor = leer('vendor/leaflet.js');
const piezas = ['_limitCenter:function', '_panAnim', '_inProgress', '_animatingZoom', '_flyToFrame'];
ok(/Leaflet 1\.9\.4/.test(vendor) && piezas.every(k => vendor.includes(k)),
  'vendor/leaflet.js sigue siendo Leaflet 1.9.4, con _limitCenter, _panAnim, _animatingZoom y _flyToFrame', piezas.filter(k => !vendor.includes(k)));
/* 2d — el globo, su marcador y los botones flotantes (nota 101): su código, su estilo y lo que usa del grupo de marcadores */
const grupo = leer('vendor/leaflet.markercluster.js');
ok(/sujeta: true, aparta: true/.test(html) && /clusterGroup\._getExpandedVisibleBounds = function \(\) \{/.test(html) && /\.cede-al-globo \{ visibility: hidden; pointer-events: none; \}/.test(html)
  && grupo.includes('_getExpandedVisibleBounds:function') && grupo.includes('_mapBoundsInfinite'),
  'index.html lleva «EL GLOBO, SU MARCADOR Y LOS BOTONES FLOTANTES», y vendor/leaflet.markercluster.js, _getExpandedVisibleBounds y _mapBoundsInfinite');
/* 2c — el globo del ancho de lo que lleva dentro (nota 98) */
const opcionesPopup = [...html.matchAll(/window\.L\.popup\(\{([^}]*)\}\)/g)].map(m => m[1]);
ok(opcionesPopup.length === 2 && opcionesPopup.every(o => /className: 'globo-lugar'/.test(o)) && (html.match(/class="popup-inner"/g) || []).length === 2,
  'los dos globos con .popup-inner (lugares y anuncios) llevan la clase globo-lugar', opcionesPopup.map(o => o.replace(/\s+/g, ' ')));
const anchoDentro = [...html.matchAll(/@media \(min-width: (\d+)px\) \{\n    \.popup-inner \{ min-width: (\d+)px;/g)].map(m => m[1] + ':' + m[2]);
const anchoGlobo = [...html.matchAll(/@media \(min-width: (\d+)px\) \{ \.globo-lugar \.leaflet-popup-content \{ width: (\d+)px !important; \} \}/g)].map(m => m[1] + ':' + m[2]);
ok(anchoGlobo.join(' ') === '768:280 1200:320' && anchoDentro.length >= 2 && anchoDentro.every(x => anchoGlobo.includes(x)),
  'el contenido del globo, del ancho de .popup-inner en cada tamaño (' + anchoGlobo.join(', ') + ' px)', { globo: anchoGlobo, dentro: anchoDentro });
const [S, O, N, E] = mb.slice(1).map(Number);

/* los tres lugares más cerca de cada lado del límite */
const ini = html.indexOf('const places = ['), fin = html.indexOf('\n];', ini);
const LUG = [...html.slice(ini, fin).matchAll(/\{ id:"([a-z0-9-]+)"[^\n]*?lat:(-?[\d.]+), lng:(-?[\d.]+)/g)].map(m => ({ id: m[1], lat: +m[2], lng: +m[3] }));
const LADOS = { norte: q => N - q.lat, este: q => E - q.lng, sur: q => q.lat - S, oeste: q => q.lng - O };
const elegidos = [];
for (const [lado, dist] of Object.entries(LADOS)) {
  for (const q of LUG.slice().sort((a, b) => dist(a) - dist(b))) {
    if (elegidos.filter(x => x.lado === lado).length === 3) break;
    if (!elegidos.some(x => x.id === q.id)) elegidos.push({ lado, id: q.id });
  }
}
console.log('  ' + LUG.length + ' lugares; junto al límite: ' + elegidos.map(x => x.id + ' (' + x.lado + ')').join(', '));

if (!PUERTO) { console.log('\n' + bien + ' bien, ' + malos + ' mal (sin navegador)'); process.exit(malos ? 1 : 0); }

const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const BASE = 'http://127.0.0.1:' + PUERTO + '/index.html';
const VISTAS = [{ nombre: 'escritorio', width: 1280, height: 900, movil: false }, { nombre: 'móvil', width: 390, height: 844, movil: true }];

/* enMovimiento: el globo, abierto mientras el mapa se mueve hacia el lugar, como un toque en su marcador con el mapa aún
   deslizándose, o como lo abría el enlace antes de abrirGlobo() (nota 149).
   foto: 'no hay', la app ya sabe que el lugar no tiene; 'en camino', Wikipedia no contesta y el globo guarda su hueco */
async function abrir(b, vista, id, conKeepInView, sinArreglo, enMovimiento, foto) {
  const ctx = await b.newContext({ viewport: { width: vista.width, height: vista.height }, isMobile: vista.movil, hasTouch: vista.movil, serviceWorkers: 'block' });
  await ctx.route('**/*', r => { let h = ''; try { h = new URL(r.request().url()).host; } catch (e) {} if (foto === 'en camino' && /\.wikipedia\.org$/.test(h)) return; return h === '127.0.0.1:' + PUERTO ? r.continue() : r.abort(); });
  await ctx.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); localStorage.setItem('tg_lang', 'es'); } catch (e) {} });
  const p = await ctx.newPage(), err = [];
  p.on('pageerror', e => err.push(String(e && e.message || e).slice(0, 80)));
  if (!conKeepInView && sinArreglo === undefined) {
    await p.goto(BASE + '?v=' + Date.now() + '#lugar=' + id, { waitUntil: 'load', timeout: 90000 });
  } else if (!conKeepInView) {
    /* 7 y 8: la app abierta sin enlace, el arreglo encendido o apagado, y luego el enlace (igual en los dos) */
    await p.goto(BASE + '?v=' + Date.now(), { waitUntil: 'load', timeout: 90000 });
    await p.waitForFunction(() => typeof markerMap === 'object' && Object.keys(markerMap).length > 100, null, { timeout: 60000 });
    await p.waitForTimeout(1500);
    if (foto === 'no hay') await p.evaluate(id => { wikiPhotoCache[id + '|es'] = null; }, id);
    await p.evaluate(([id, apagado, mov]) => {
      if (typeof TG_GLOBO !== 'undefined') TG_GLOBO.activo = !apagado;
      if (!mov) { location.hash = 'lugar=' + id; return; }
      const x = places.find(q => q.id === id), m = markerMap[id];
      map.setView([x.lat, x.lng], 14, { animate: true }); clusterGroup.zoomToShowLayer(m, () => m.openPopup());
    }, [id, sinArreglo, !!enMovimiento]);
  } else {
    /* la prueba del fallo: la app abierta sin enlace, keepInView puesto a mano en el globo y luego el enlace */
    await p.goto(BASE + '?v=' + Date.now(), { waitUntil: 'load', timeout: 90000 });
    await p.waitForFunction(() => typeof markerMap === 'object' && Object.keys(markerMap).length > 100, null, { timeout: 60000 });
    await p.waitForTimeout(1500);
    await p.evaluate(([id, mov]) => {
      const ponKeep = () => { const m = markerMap[id]; if (m && m.getPopup()) m.getPopup().options.keepInView = true; };
      ponKeep(); map.on('layeradd', ponKeep);   // si el grupo de marcadores lo vuelve a crear
      if (!mov) { location.hash = 'lugar=' + id; return; }
      const x = places.find(q => q.id === id), m = markerMap[id];
      map.setView([x.lat, x.lng], 14, { animate: true }); clusterGroup.zoomToShowLayer(m, () => m.openPopup());
    }, [id, !!enMovimiento]);
  }
  /* la bienvenida sale en cada apertura: se entra con «Comenzar», como cualquiera, para ver lo que se ve */
  await p.waitForTimeout(1200);
  await p.evaluate(() => { const c = document.getElementById('v19-welcome-start'); if (c && c.offsetParent) c.click(); }).catch(() => {});
  await p.waitForTimeout(1800);
  await p.evaluate(() => { window.__tgMovs = 0; map.on('moveend', () => { window.__tgMovs++; }); });
  await p.waitForTimeout(3000);
  const r = await p.evaluate(() => {
    const pop = document.querySelector('.leaflet-popup'), g = pop && pop.querySelector('.popup-inner');
    const o = { globo: g ? g.getAttribute('data-place-id') : null, movs: window.__tgMovs };
    if (!g) return o;
    const caja = map.getContainer().getBoundingClientRect(), rg = pop.getBoundingClientRect();
    const m = markerMap[o.globo], fo = g.querySelector('.popup-photo'); o.foto = fo ? fo.offsetHeight : 0;
    o.arriba = Math.round(rg.top - caja.top);   // del borde de arriba del mapa al del globo: si es negativo, cortado
    o.abajo = m ? Math.round(caja.bottom - caja.top - map.latLngToContainerPoint(m.getLatLng()).y) : null;   // del pie del marcador al borde de abajo
    const x = pop.querySelector('.leaflet-popup-close-button'), rx = x && x.getBoundingClientRect();
    const e = rx && document.elementFromPoint(rx.left + rx.width / 2, rx.top + rx.height / 2);
    o.cruz = !!(e && x.contains(e));
    o.recortado = g.classList.contains('globo-encajado');
    /* lo que se desliza: el cuerpo acortado, o el del móvil (max-height 55vh); en escritorio, sin acortar, nada */
    const sc = o.recortado ? g : (/(auto|scroll)/.test(getComputedStyle(g.parentNode).overflowY) ? g.parentNode : null);
    o.lados = sc ? sc.scrollWidth - sc.clientWidth : 0;
    o.desliza = sc ? sc.scrollHeight - sc.clientHeight : 0;
    o.top = Math.round(rg.top); o.alto = Math.round(rg.height); o.zoom = map.getZoom();
    const c = map.getCenter(); o.centro = [+c.lat.toFixed(6), +c.lng.toFixed(6)];
    return o;
  });
  await ctx.close();
  return { ...r, err };
}

/* 10 y 11 — lo de dentro, sin salirse del globo por los lados (nota 98) */
const ANUNCIO = { visible: true, lat: 28.1569, lng: -16.6372, name: 'Anuncio de prueba', tagline: 'Un anuncio de prueba, con dos líneas de texto, para ver el ancho del globo', zone: 'Vilaflor', contact: '922 000 000', promoText: '10 % en la segunda visita', promoUntil: '2026-12-31', emoji: '🍽' };
async function abrirAncho(b, vista, id, sinClase) {
  const ctx = await b.newContext({ viewport: { width: vista.width, height: vista.height }, isMobile: vista.movil, hasTouch: vista.movil, serviceWorkers: 'block' });
  await ctx.route('**/*', r => { let h = ''; try { h = new URL(r.request().url()).host; } catch (e) {} return h === '127.0.0.1:' + PUERTO ? r.continue() : r.abort(); });
  await ctx.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); localStorage.setItem('tg_lang', 'es'); } catch (e) {} });
  const p = await ctx.newPage(), err = [];
  p.on('pageerror', e => err.push(String(e && e.message || e).slice(0, 80)));
  const anuncio = id === '@anuncio';
  await p.goto(BASE + '?v=' + Date.now() + (anuncio ? '' : '#lugar=' + id), { waitUntil: 'load', timeout: 90000 });
  await p.waitForTimeout(1200);
  await p.evaluate(() => { const c = document.getElementById('v19-welcome-start'); if (c && c.offsetParent) c.click(); }).catch(() => {});
  if (anuncio) {
    await p.waitForTimeout(1500);
    await p.evaluate(a => { adsPublicCache = [a]; renderAdMarkers(); const m = adMarkers[0]; map.setView([a.lat, a.lng], 15, { animate: false }); clusterGroup.zoomToShowLayer(m, () => m.openPopup()); }, ANUNCIO);
  }
  await p.waitForTimeout(anuncio ? 3000 : 4200);
  if (sinClase) { await p.evaluate(() => { map._popup.getElement().classList.remove('globo-lugar'); map._popup.update(); }); await p.waitForTimeout(400); }
  const r = await p.evaluate(() => {
    const pop = map._popup; if (!pop || !pop.isOpen() || !pop.getElement().querySelector('.popup-inner')) return { globo: false };
    const el = pop.getElement(), W = el.querySelector('.leaflet-popup-content-wrapper').getBoundingClientRect(), I = el.querySelector('.popup-inner').getBoundingClientRect();
    let dcha = -1e9, izda = 1e9;
    for (const e of el.querySelectorAll('.leaflet-popup-content *')) {
      const q = e.getBoundingClientRect();
      if (q.width < 0.5 || q.height < 0.5 || getComputedStyle(e).visibility === 'hidden') continue;
      dcha = Math.max(dcha, q.right); izda = Math.min(izda, q.left);
    }
    const T = el.querySelector('.leaflet-popup-tip-container').getBoundingClientRect(), ic = pop._source && pop._source._icon && pop._source._icon.getBoundingClientRect();
    return { globo: true, clase: el.classList.contains('globo-lugar'), sale: Math.round(dcha - W.right), saleIzda: Math.round(W.left - izda), dentro: Math.round(I.width), ancho: Math.round(W.width),
      margenIzda: Math.round(I.left - W.left), margenDcha: Math.round(W.right - I.right),
      punta: ic ? Math.round((T.left + T.right) / 2 - (ic.left + ic.right) / 2) : null, mide: pop._containerWidth === el.offsetWidth };
  });
  await ctx.close();
  return { ...r, err };
}

const entero = r => r.globo && r.arriba >= 0 && r.abajo >= 0 && r.cruz && r.lados <= 1 && (!r.recortado || r.desliza > 0);
const cuenta = r => 'arriba ' + r.arriba + ' px, abajo ' + r.abajo + ' px' + (r.recortado ? ', acortado: se desliza ' + r.desliza + ' px' : '');

(async () => {
  const b = await chromium.launch();
  console.log('\n=== 3. los lugares junto al límite del mapa, abiertos con su enlace ===');
  const vistos = [];
  for (const vista of VISTAS) {
    for (const { lado, id } of elegidos) {
      const r = await abrir(b, vista, id, false);
      vistos.push({ vista, lado, id, r });
      ok(r.globo === id && r.err.length === 0 && r.movs === 0,
        vista.nombre + ' (' + vista.width + ' px), ' + lado + ', #lugar=' + id + ': su globo, sin errores de página y el mapa quieto',
        { globo: r.globo, errores: r.err, moveend: r.movs });
    }
  }
  console.log('\n=== 5. en esas aperturas, el globo entero dentro del mapa ===');
  for (const { vista, lado, id, r } of vistos) {
    ok(entero(r), vista.nombre + ', ' + lado + ', ' + id + ': entero (' + cuenta(r) + '), con su ✕ y nada cortado por los lados', r);
  }
  console.log('\n=== 6. en un portátil (1366 x 768), los globos altos que se salían por abajo ===');
  const PORTATIL = { nombre: 'portátil', width: 1366, height: 768, movil: false };
  for (const id of ['kayak-punta-teno', 'buceo-las-galletas', 'playa-antequera', 'teide-teleforico']) {
    const r = await abrir(b, PORTATIL, id, false);
    ok(r.err.length === 0 && r.movs === 0 && entero(r), 'portátil, #lugar=' + id + ': entero (' + cuenta(r) + '), sin errores y el mapa quieto', r);
  }
  console.log('\n=== 4. el control sabe ver el fallo ===');
  const norte = elegidos.find(x => x.lado === 'norte').id;
  const r = await abrir(b, VISTAS[0], norte, true, undefined, true);
  ok(r.err.some(e => /Maximum call stack/.test(e)), 'con keepInView puesto a mano, el globo de ' + norte + ' abierto en escritorio mientras el mapa se mueve vuelve a dar «Maximum call stack size exceeded»', r.err);

  console.log('\n=== 7. el control sabe ver el corte: sin el arreglo ===');
  const sinN = await abrir(b, VISTAS[0], norte, false, true, true);
  ok(sinN.globo === norte && sinN.arriba < 0, 'sin el arreglo, ' + norte + ' abierto en escritorio mientras el mapa se mueve vuelve a quedar cortado por arriba (' + sinN.arriba + ' px)', sinN);
  const sinQ = await abrir(b, VISTAS[0], norte, false, true);
  ok(sinQ.globo === norte && sinQ.arriba >= 0, '7b. con su enlace, que lo abre con el mapa quieto (nota 149), ' + norte + ' en escritorio cabe aunque falte el arreglo (arriba ' + sinQ.arriba + ' px)', sinQ);
  const sinK = await abrir(b, PORTATIL, 'kayak-punta-teno', false, true);
  ok(sinK.globo === 'kayak-punta-teno' && sinK.abajo < 0, 'sin el arreglo, el kayak de Punta de Teno en el portátil vuelve a quedar cortado por abajo (' + sinK.abajo + ' px)', sinK);

  console.log('\n=== 8. un globo que cabe no cambia: con el arreglo y sin él ===');
  for (const [vista, id] of [[VISTAS[0], 'almaciga'], [VISTAS[0], 'faro-rasca'], [VISTAS[1], 'faro-teno'], [PORTATIL, 'loro-parque']]) {
    const con = await abrir(b, vista, id, false, false, false, 'no hay'), sin = await abrir(b, vista, id, false, true, false, 'no hay');
    ok(entero(sin) && !con.foto && !sin.foto && !con.recortado && Math.abs(con.top - sin.top) <= 1 && Math.abs(con.alto - sin.alto) <= 1 && con.zoom === sin.zoom &&
       Math.abs(con.centro[0] - sin.centro[0]) < 2e-5 && Math.abs(con.centro[1] - sin.centro[1]) < 2e-5,
      vista.nombre + ', ' + id + ': igual con el arreglo y sin él (arriba ' + con.top + ' px, alto ' + con.alto + ' px)', { con, sin });
  }
  {
    const con = await abrir(b, PORTATIL, 'loro-parque', false, false, false, 'en camino'), sin = await abrir(b, PORTATIL, 'loro-parque', false, true, false, 'en camino');
    ok(con.foto > 0 && sin.foto === con.foto && sin.arriba < 0 && con.arriba >= 0 && entero(con) && !con.recortado && con.err.length === 0,
      '8b. portátil, loro-parque con la foto aún por llegar (alto ' + con.alto + ' px): sin el arreglo queda cortado por arriba (' + sin.arriba + ' px); con él, entero (' + cuenta(con) + ')', { con, sin });
  }

  console.log('\n=== 9. un globo acortado se lee entero, con la rueda ===');
  {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
    await ctx.route('**/*', q => { let h = ''; try { h = new URL(q.request().url()).host; } catch (e) {} return h === '127.0.0.1:' + PUERTO ? q.continue() : q.abort(); });
    await ctx.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); localStorage.setItem('tg_lang', 'es'); } catch (e) {} });
    const p = await ctx.newPage();
    await p.goto(BASE + '?v=' + Date.now(), { waitUntil: 'load', timeout: 90000 });
    await p.waitForFunction(() => typeof markerMap === 'object' && Object.keys(markerMap).length > 100, null, { timeout: 60000 });
    await p.waitForTimeout(1200);
    await p.evaluate(() => { const c = document.getElementById('v19-welcome-start'); if (c && c.offsetParent) c.click(); }).catch(() => {});
    await p.waitForTimeout(800);
    /* abierto mientras el mapa se mueve, que es como se acorta en escritorio (nota 149) */
    await p.evaluate(id => {
      const x = places.find(q => q.id === id), m = markerMap[id];
      map.setView([x.lat, x.lng], 14, { animate: true }); clusterGroup.zoomToShowLayer(m, () => m.openPopup());
    }, norte);
    await p.waitForTimeout(4800);
    const antes = await p.evaluate(() => { const g = document.querySelector('.leaflet-popup .popup-inner'), r = g.getBoundingClientRect(), c = map.getCenter();
      return { recortado: g.classList.contains('globo-encajado'), x: r.left + r.width / 2, y: r.top + r.height / 2, zoom: map.getZoom(), centro: [c.lat, c.lng] }; });
    await p.mouse.move(antes.x, antes.y);
    for (let i = 0; i < 10; i++) { await p.mouse.wheel(0, 120); await p.waitForTimeout(80); }
    await p.waitForTimeout(700);
    const fin = await p.evaluate(() => {
      const g = document.querySelector('.leaflet-popup .popup-inner'), c = map.getCenter();
      const ult = [...g.children].filter(h => h.offsetHeight > 0).pop(), r = ult.getBoundingClientRect();
      const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return { alFinal: g.scrollTop + g.clientHeight >= g.scrollHeight - 1, ultimo: ult.className, seVe: !!(e && ult.contains(e)), zoom: map.getZoom(), centro: [c.lat, c.lng] };
    });
    ok(antes.recortado && fin.alFinal && fin.seVe && fin.zoom === antes.zoom && Math.abs(fin.centro[0] - antes.centro[0]) < 1e-9 && Math.abs(fin.centro[1] - antes.centro[1]) < 1e-9,
      norte + ' en escritorio, abierto mientras el mapa se mueve y acortado: con la rueda se llega a lo último (' + fin.ultimo + ') y el mapa no se mueve', { antes, fin });
    await ctx.close();
  }

  console.log('\n=== 10. lo de dentro no se sale del globo por los lados ===');
  const TABLETA = { nombre: 'tableta', width: 768, height: 1024, movil: false };
  for (const vista of [VISTAS[1], TABLETA, VISTAS[0]]) {
    for (const id of ['castillo-san-felipe', norte, '@anuncio']) {
      const r = await abrirAncho(b, vista, id);
      const debe = vista.width >= 1200 ? 320 : vista.width >= 768 ? 280 : null;
      ok(r.globo && r.err.length === 0 && r.sale <= 0 && r.saleIzda <= 0 && r.margenDcha >= r.margenIzda && (debe === null || r.dentro === debe) && Math.abs(r.punta || 0) <= 1 && r.mide,
        vista.nombre + ' (' + vista.width + ' px), ' + (id === '@anuncio' ? 'un anuncio' : id) + ': nada se sale por los lados y el margen de la derecha es el de Leaflet (lo de dentro, ' + r.dentro + ' px; el globo, ' + r.ancho + '; márgenes ' + r.margenIzda + ' y ' + r.margenDcha + ' px), centrado en su marcador', r);
    }
  }
  console.log('\n=== 11. el control sabe ver el fallo: sin la clase globo-lugar ===');
  const sinC = await abrirAncho(b, VISTAS[0], 'castillo-san-felipe', true);
  ok(sinC.globo && !sinC.clase && sinC.sale > 20, 'sin globo-lugar, en escritorio, lo de dentro del castillo de San Felipe vuelve a salirse por la derecha (' + sinC.sale + ' px)', sinC);

  console.log('\n=== 12. en una pantalla baja, el globo se queda abierto y entero (nota 101) ===');
  const UA_MOVIL = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
  const BAJAS = [
    { nombre: 'un iPhone SE dentro de Safari', width: 375, height: 553, id: 'loro-parque' },
    { nombre: 'un Android pequeño dentro del navegador', width: 360, height: 560, id: 'loro-parque' },
    { nombre: 'un móvil de 320 px dentro del navegador', width: 320, height: 460, id: 'loro-parque' },
    { nombre: 'un móvil tumbado', width: 740, height: 360, id: 'loro-parque' },
    { nombre: 'una tableta tumbada', width: 1024, height: 690, id: 'teresitas' },
  ];
  /* el marcador, en el centro del mapa, y un toque de verdad en él (ni el enlace ni el buscador) */
  async function tocar(vista, sinSujetar) {
    const ctx = await b.newContext({ viewport: { width: vista.width, height: vista.height }, isMobile: true, hasTouch: true, userAgent: UA_MOVIL, serviceWorkers: 'block' });
    await ctx.route('**/*', r => { let h = ''; try { h = new URL(r.request().url()).host; } catch (e) {} return h === '127.0.0.1:' + PUERTO ? r.continue() : r.abort(); });
    await ctx.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tg_lang', 'es'); localStorage.setItem('tf_pwa_install_dismissed', '1'); } catch (e) {} });
    const p = await ctx.newPage(), err = [];
    p.on('pageerror', e => err.push(String(e && e.message || e).slice(0, 80)));
    await p.goto(BASE + '?v=' + Date.now(), { waitUntil: 'load', timeout: 90000 });
    await p.waitForFunction(() => typeof markerMap === 'object' && Object.keys(markerMap).length > 100, null, { timeout: 60000 });
    await p.waitForTimeout(1200);
    await p.evaluate(() => { const c = document.getElementById('v19-welcome-start'); if (c && c.offsetParent) c.click(); }).catch(() => {});
    await p.waitForTimeout(1200);
    const donde = await p.evaluate(([id, suelto]) => {
      if (suelto) TG_GLOBO.sujeta = false;
      const q = places.find(x => x.id === id);
      map.setView([q.lat, q.lng], 15, { animate: false });
      window.__tgGlobos = { abiertos: 0, cerrados: 0 };
      map.on('popupopen', () => { window.__tgGlobos.abiertos++; });
      map.on('popupclose', () => { window.__tgGlobos.cerrados++; });
      return new Promise(listo => setTimeout(() => {
        const m = markerMap[id], el = m && m.getElement && m.getElement();
        if (!el) return listo(null);
        const r = el.getBoundingClientRect(); listo({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }, 1500));
    }, [vista.id, !!sinSujetar]);
    if (!donde) { await ctx.close(); return { marcador: false, err }; }
    await p.touchscreen.tap(donde.x, donde.y);
    await p.waitForTimeout(3500);
    const r = await p.evaluate(() => {
      const o = { abiertos: window.__tgGlobos.abiertos, cerrados: window.__tgGlobos.cerrados };
      const pop = document.querySelector('.leaflet-popup'), g = pop && pop.querySelector('.popup-inner');
      o.sigue = !!g;
      if (!g) return o;
      const caja = map.getContainer().getBoundingClientRect(), rg = pop.getBoundingClientRect();
      o.globo = g.getAttribute('data-place-id');
      o.arriba = Math.round(rg.top - caja.top);                                                             // negativo: cortado por arriba
      o.pie = Math.round(caja.height - map.latLngToContainerPoint(map._popup.getLatLng()).y);              // negativo: el marcador, por debajo del borde
      const x = pop.querySelector('.leaflet-popup-close-button'), rx = x.getBoundingClientRect();
      const e = document.elementFromPoint(rx.left + rx.width / 2, rx.top + rx.height / 2);
      o.cruz = !!(e && x.contains(e));
      return o;
    });
    await ctx.close();
    return { marcador: true, ...r, err };
  }
  for (const vista of BAJAS) {
    const r = await tocar(vista);
    ok(r.marcador && r.abiertos >= 1 && r.cerrados === 0 && r.sigue && r.globo === vista.id && r.arriba >= 0 && r.pie >= 0 && r.cruz && r.err.length === 0,
      vista.nombre + ' (' + vista.width + ' x ' + vista.height + '), ' + vista.id + ': al tocar su marcador el globo sale, se queda abierto y cabe en el mapa (a ' + r.arriba + ' px del borde de arriba; su marcador, a ' + r.pie + ' del de abajo), con su ✕ a la vista', r);
  }
  console.log('\n=== 13. el control sabe ver el fallo: sin sujetar el marcador del globo abierto ===');
  const suelto = await tocar(BAJAS[0], true);
  ok(suelto.marcador && suelto.abiertos >= 1 && suelto.cerrados >= 1 && !suelto.sigue,
    'sin sujetar el marcador (TG_GLOBO.sujeta = false), en el iPhone SE dentro de Safari el globo sale y se cierra solo', suelto);

  /* «Cómo llegar en coche» y la web del lugar son enlaces, y vendor/leaflet.css pinta de azul (#0078A8) los de sus globos: hasta
     el 25 de diciembre de 2026 (nota 155) salían en azul oscuro sobre el fondo oscuro, con un contraste de 2,6 */
  console.log('\n=== 14. los enlaces del globo se leen ===');
  {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
    await ctx.route('**/*', q => { let h = ''; try { h = new URL(q.request().url()).host; } catch (e) {} return h === '127.0.0.1:' + PUERTO ? q.continue() : q.abort(); });
    await ctx.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tg_lang', 'es'); } catch (e) {} });
    const p = await ctx.newPage(); await p.goto(BASE + '?v=' + Date.now(), { waitUntil: 'load', timeout: 90000 }); await p.click('#v19-welcome-start').catch(() => {}); await p.waitForTimeout(900);
    const mirar = async id => { await p.evaluate(i => goToPlace(i), id); await p.waitForTimeout(900); return p.evaluate(() => {
      const col = s => { const m = /rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)/.exec(s); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : [0, 0, 0, 0]; }, lin = x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }, lum = c => .2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]);
      return Array.from(document.querySelectorAll('.leaflet-popup-content a')).map(a => { const pila = []; for (let x = a; x; x = x.parentElement) { const g = col(getComputedStyle(x).backgroundColor); if (g[3] > 0) pila.push(g); if (g[3] === 1) break; } let f = [15, 17, 23]; pila.reverse().forEach(g => { f = [0, 1, 2].map(i => g[i] * g[3] + f[i] * (1 - g[3])); });
        const u = lum(col(getComputedStyle(a).color)), v = lum(f); return [a.textContent.trim().replace(/\s+/g, ' '), Math.round((Math.max(u, v) + .05) / (Math.min(u, v) + .05) * 10) / 10]; }); }); };
    const l = [...await mirar('teresitas'), ...await mirar('wc-las-vistas')], bajos = l.filter(x => x[1] < 4.5);
    ok(l.length >= 3 && l.some(x => /coche/.test(x[0])) && !bajos.length, l.length + ' enlaces en dos globos: ' + l.map(x => '«' + x[0] + '» ' + x[1]).join(' · '), bajos);
    await p.addStyleTag({ content: '.leaflet-container a.popup-howto-btn { color: #0078A8 !important; }' }); const azul = (await mirar('teresitas')).find(x => /coche/.test(x[0]));
    ok(azul && azul[1] < 4.5, 'el control sabe ver el fallo: con el azul de Leaflet, ' + (azul && azul[1]), azul); await ctx.close();
  }

  await b.close();
  console.log('\n' + bien + ' bien, ' + malos + ' mal');
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error('ERROR', e && e.stack || e); process.exit(2); });
