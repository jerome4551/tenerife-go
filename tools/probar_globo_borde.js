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
 * QUE MIRA.
 *   Sin navegador:
 *   1. que ningún L.popup de index.html ni de modulos/ lleva keepInView: true;
 *   2. que el mapa sigue con su maxBounds (si no, este control no probaría nada).
 *   Con PUERTO, en la app servida:
 *   3. los tres lugares más cerca de cada lado del límite del mapa (norte, este, sur y oeste), en escritorio
 *      (1280 x 900) y en el móvil (390 x 844): se abre de cero index.html#lugar=ID y se mira que sale su globo, que no
 *      hay ningún error de página y que, entre el segundo 3 y el 6, el mapa no se mueve solo;
 *   4. que el control sabe ver el fallo: con keepInView puesto a mano en el globo del lugar más al norte, en
 *      escritorio, vuelve el error.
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

async function abrir(b, vista, id, conKeepInView) {
  const ctx = await b.newContext({ viewport: { width: vista.width, height: vista.height }, isMobile: vista.movil, hasTouch: vista.movil, serviceWorkers: 'block' });
  await ctx.route('**/*', r => { let h = ''; try { h = new URL(r.request().url()).host; } catch (e) {} return h === '127.0.0.1:' + PUERTO ? r.continue() : r.abort(); });
  await ctx.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); localStorage.setItem('tg_lang', 'es'); } catch (e) {} });
  const p = await ctx.newPage(), err = [];
  p.on('pageerror', e => err.push(String(e && e.message || e).slice(0, 80)));
  if (!conKeepInView) {
    await p.goto(BASE + '?v=' + Date.now() + '#lugar=' + id, { waitUntil: 'load', timeout: 90000 });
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
  await p.waitForTimeout(3000);
  await p.evaluate(() => { window.__tgMovs = 0; map.on('moveend', () => { window.__tgMovs++; }); });
  await p.waitForTimeout(3000);
  const r = await p.evaluate(() => {
    const g = document.querySelector('.leaflet-popup .popup-inner');
    return { globo: g ? g.getAttribute('data-place-id') : null, movs: window.__tgMovs };
  });
  await ctx.close();
  return { ...r, err };
}

(async () => {
  const b = await chromium.launch();
  console.log('\n=== 3. los lugares junto al límite del mapa, abiertos con su enlace ===');
  for (const vista of VISTAS) {
    for (const { lado, id } of elegidos) {
      const r = await abrir(b, vista, id, false);
      ok(r.globo === id && r.err.length === 0 && r.movs === 0,
        vista.nombre + ' (' + vista.width + ' px), ' + lado + ', #lugar=' + id + ': su globo, sin errores de página y el mapa quieto',
        { globo: r.globo, errores: r.err, moveend: r.movs });
    }
  }
  console.log('\n=== 4. el control sabe ver el fallo ===');
  const norte = elegidos.find(x => x.lado === 'norte').id;
  const r = await abrir(b, VISTAS[0], norte, true);
  ok(r.err.some(e => /Maximum call stack/.test(e)), 'con keepInView puesto a mano, #lugar=' + norte + ' en escritorio vuelve a dar «Maximum call stack size exceeded»', r.err);
  await b.close();
  console.log('\n' + bien + ' bien, ' + malos + ' mal');
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error('ERROR', e && e.stack || e); process.exit(2); });
