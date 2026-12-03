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
 * QUE MIRA.
 *   Sin navegador:
 *   1. que ningún L.popup de index.html ni de modulos/ lleva keepInView: true;
 *   2. que el mapa sigue con su maxBounds (si no, este control no probaría nada);
 *   2b. que index.html lleva el arreglo del globo que no cabe, y que vendor/leaflet.js sigue siendo la Leaflet 1.9.4
 *      con las piezas que usa (_limitCenter, _panAnim, _animatingZoom y _flyToFrame): si un día se cambia, avisa.
 *   Con PUERTO, en la app servida:
 *   3. los tres lugares más cerca de cada lado del límite del mapa (norte, este, sur y oeste), en escritorio
 *      (1280 x 900) y en el móvil (390 x 844): se abre de cero index.html#lugar=ID y se mira que sale su globo, que no
 *      hay ningún error de página y que, entre el segundo 3 y el 6, el mapa no se mueve solo;
 *   4. que el control sabe ver el fallo: con keepInView puesto a mano en el globo del lugar más al norte, en
 *      escritorio, vuelve el error.
 *   5. en esas mismas aperturas, el globo entero dentro del mapa: ni por arriba (debajo de la barra) ni su marcador
 *      por abajo; su ✕ a la vista; nada cortado por los lados; y, si se ha acortado, que su contenido se desliza;
 *   6. lo mismo en un portátil (1366 x 768) con los globos altos que se salían por abajo;
 *   7. que el control sabe ver el corte: sin el arreglo (TG_GLOBO.activo = false), el globo del lugar más al norte, en
 *      escritorio, vuelve a quedar cortado por arriba, y el del kayak de Punta de Teno, en el portátil, por abajo;
 *   8. que un globo que cabe no cambia: abierto con el arreglo y sin él, el mismo sitio, el mismo alto y el mapa en
 *      el mismo punto;
 *   9. que un globo acortado se lee entero: con la rueda, encima del globo, se llega a lo último (el botón del coche)
 *      y el mapa no se mueve.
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

const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const BASE = 'http://127.0.0.1:' + PUERTO + '/index.html';
const VISTAS = [{ nombre: 'escritorio', width: 1280, height: 900, movil: false }, { nombre: 'móvil', width: 390, height: 844, movil: true }];

async function abrir(b, vista, id, conKeepInView, sinArreglo) {
  const ctx = await b.newContext({ viewport: { width: vista.width, height: vista.height }, isMobile: vista.movil, hasTouch: vista.movil, serviceWorkers: 'block' });
  await ctx.route('**/*', r => { let h = ''; try { h = new URL(r.request().url()).host; } catch (e) {} return h === '127.0.0.1:' + PUERTO ? r.continue() : r.abort(); });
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
    await p.evaluate(([id, apagado]) => { if (typeof TG_GLOBO !== 'undefined') TG_GLOBO.activo = !apagado; location.hash = 'lugar=' + id; }, [id, sinArreglo]);
  } else {
    /* la prueba del fallo: la app abierta sin enlace, keepInView puesto a mano en el globo y luego el enlace */
    await p.goto(BASE + '?v=' + Date.now(), { waitUntil: 'load', timeout: 90000 });
    await p.waitForFunction(() => typeof markerMap === 'object' && Object.keys(markerMap).length > 100, null, { timeout: 60000 });
    await p.waitForTimeout(1500);
    await p.evaluate(id => {
      const ponKeep = () => { const m = markerMap[id]; if (m && m.getPopup()) m.getPopup().options.keepInView = true; };
      ponKeep(); map.on('layeradd', ponKeep);   // si el grupo de marcadores lo vuelve a crear
      location.hash = 'lugar=' + id;
    }, id);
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
    const m = markerMap[o.globo];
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
  const r = await abrir(b, VISTAS[0], norte, true);
  ok(r.err.some(e => /Maximum call stack/.test(e)), 'con keepInView puesto a mano, #lugar=' + norte + ' en escritorio vuelve a dar «Maximum call stack size exceeded»', r.err);

  console.log('\n=== 7. el control sabe ver el corte: sin el arreglo ===');
  const sinN = await abrir(b, VISTAS[0], norte, false, true);
  ok(sinN.globo === norte && sinN.arriba < 0, 'sin el arreglo, ' + norte + ' en escritorio vuelve a quedar cortado por arriba (' + sinN.arriba + ' px)', sinN);
  const sinK = await abrir(b, PORTATIL, 'kayak-punta-teno', false, true);
  ok(sinK.globo === 'kayak-punta-teno' && sinK.abajo < 0, 'sin el arreglo, el kayak de Punta de Teno en el portátil vuelve a quedar cortado por abajo (' + sinK.abajo + ' px)', sinK);

  console.log('\n=== 8. un globo que cabe no cambia: con el arreglo y sin él ===');
  for (const [vista, id] of [[VISTAS[0], 'almaciga'], [VISTAS[0], 'faro-rasca'], [VISTAS[1], 'faro-teno'], [PORTATIL, 'loro-parque']]) {
    const con = await abrir(b, vista, id, false, false), sin = await abrir(b, vista, id, false, true);
    ok(entero(sin) && !con.recortado && Math.abs(con.top - sin.top) <= 1 && Math.abs(con.alto - sin.alto) <= 1 && con.zoom === sin.zoom &&
       Math.abs(con.centro[0] - sin.centro[0]) < 2e-5 && Math.abs(con.centro[1] - sin.centro[1]) < 2e-5,
      vista.nombre + ', ' + id + ': igual con el arreglo y sin él (arriba ' + con.top + ' px, alto ' + con.alto + ' px)', { con, sin });
  }

  console.log('\n=== 9. un globo acortado se lee entero, con la rueda ===');
  {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
    await ctx.route('**/*', q => { let h = ''; try { h = new URL(q.request().url()).host; } catch (e) {} return h === '127.0.0.1:' + PUERTO ? q.continue() : q.abort(); });
    await ctx.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); localStorage.setItem('tg_lang', 'es'); } catch (e) {} });
    const p = await ctx.newPage();
    await p.goto(BASE + '?v=' + Date.now() + '#lugar=' + norte, { waitUntil: 'load', timeout: 90000 });
    await p.waitForTimeout(1200);
    await p.evaluate(() => { const c = document.getElementById('v19-welcome-start'); if (c && c.offsetParent) c.click(); }).catch(() => {});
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
      norte + ' en escritorio, acortado: con la rueda se llega a lo último (' + fin.ultimo + ') y el mapa no se mueve', { antes, fin });
    await ctx.close();
  }
  await b.close();
  console.log('\n' + bien + ' bien, ' + malos + ' mal');
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error('ERROR', e && e.stack || e); process.exit(2); });
