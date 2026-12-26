#!/usr/bin/env node
/* probar_organiza_botones.js — lo que hacen los botones de «Organice su día» y de «Ruta del día», con el dedo, con el
 * teclado y con un lector de pantalla (7 de diciembre de 2026; la lectura línea por línea del planificador, tanda L2 de
 * claude/PLAN-AUDITORIA-04-12.md).
 *
 * POR QUE EXISTE. Al leer el planificador linea por linea salieron cosas que probar_organiza.js no podia ver, porque
 * llama a las funciones y no toca los botones:
 *   · «📍 Ver mapa» de una parada no ensenaba el lugar en el movil: el panel de Rutas se quedaba abierto encima del
 *     mapa (dpFlyToPlace cerraba el planificador de antes, el que ya no abre nada); y con un filtro de categorias que
 *     escondia el lugar, no abria nada en ningun ancho. Y lo mismo 📍 e ℹ️ de «Ruta del día», con el panel;
 *   · «⭐+» (guardar el itinerario en Favoritos) no los subia a la cuenta: era el unico sitio de la app que anadia
 *     favoritos sin pasar por toggleFavorite, que es quien los sube;
 *   · «🔄 Otro», cuando no queda otro lugar, no hacia nada y no decia nada;
 *   · con dos tipos de dia elegidos, cambiar de idioma dejaba «Crear itinerario →» sin el numero;
 *   · nada del planificador se podia usar con el teclado ni con un lector de pantalla: las tarjetas y las acciones de
 *     cada parada eran div y span sin rol ni foco, y la ✕ de quitar una parada no tenia nombre;
 *   · y en italiano, «Un po di tutto», sin el apostrofo de «po’».
 *
 * QUE MIRA, con el azar fijo:
 *   1. «📍 Ver mapa», con el dedo, en un movil (390 × 844): el panel de Rutas se cierra, el globo del lugar se abre y se
 *      ve (lo que hay en su centro es el globo); al volver a Rutas, el itinerario sigue igual. En una pantalla ancha
 *      (1280 × 800), donde el panel va a un lado, el panel se queda abierto y el globo tambien se ve. Y en los dos, con
 *      un filtro de categorias que esconde el lugar del mapa (solo playas), tambien: antes no se abria nada.
 *   2. «Ruta del día» (390): «🗓️+» la llena; 📍 cierra el panel y pone el lugar en el centro; ℹ️ cierra el panel y abre
 *      el globo del lugar.
 *   3. «⭐+» con la sesion iniciada (un Supabase de mentira, como probar_cuenta.js): una sola peticion a favorites con
 *      los lugares del itinerario, cada uno una vez; sin sesion, ninguna; y el contador de favoritos al dia.
 *   4. «🔄 Otro» sin otro (Museos en el Sur por la mañana, con los demas museos ya usados): el boton dice «😅 Sin más
 *      opciones» un momento y vuelve a «🔄 Otro»; las paradas no cambian. En los once idiomas, con su fila.
 *   5. Con dos y con tres tipos elegidos, al cambiar de idioma el boton dice los tipos, en los once idiomas; con uno,
 *      «Crear itinerario →».
 *   6. Teclado y lector de pantalla: cada tarjeta de los cuatro pasos es un boton (rol y foco; su icono, escondido al
 *      lector), y las de los tipos dicen si estan elegidas (aria-pressed), tambien con «Sorpréndeme», al volver atras,
 *      al empezar de nuevo y al cambiar de idioma; los cuatro pasos y el itinerario, solo con Intro y Espacio; cada
 *      accion de una parada es un boton, la ✕ se llama «Quitar del itinerario» en su idioma; «🔄 Otro» y «✕» con el
 *      teclado dejan el foco en la parada.
 *   7. El italiano de «Sorpréndeme»: «Un po’ di tutto».
 *
 * Y lo que decidio Jerome de la nota 119 (7 de diciembre de 2026, nota 120: «1 arréglalo 2 arréglalo 3 arréglalo
 * 4 únelo 5 arréglalo»):
 *   8. Medio día y día completo sin parada para comer: en un barrido (las catorce tarjetas, los cuatro tiempos, los
 *      cuatro transportes, las tres zonas, un azar) la linea «🍽️ Este itinerario no lleva parada para comer…» sale
 *      justo en esos, y en ninguno mas; en los once idiomas, con su fila; y con el dedo, al quitar la comida con su ✕.
 *   9. Las tarjetas de tiempo dicen «hasta N paradas», con N el tope del codigo (DP_STOPS), en los once idiomas; y en el
 *      mismo barrido ningun itinerario pasa de N visitas.
 *  10. «Ruta del día» se guarda en el movil (tenerife.rutaDia): «🗓️+», la ✕ de la lista y el «+» de las sugerencias la
 *      guardan; al volver a abrir la app sigue igual, en su orden, con su numero en el boton de Rutas; lo guardado que
 *      no es un lugar del mapa, repetido o roto no entra; y con el almacenamiento lleno la app sigue sin error.
 *  11. La tarjeta de las mascotas se llama como la categoria (🐾 y su nombre, en los once idiomas), y el titulo del
 *      itinerario tambien.
 *  12. Los avisos de AEMET de hoy que tocan las paradas (con los ficheros de prueba de tools/avisos_prueba.js, servidos
 *      en lugar de datos/avisos-aemet.json): con un costero naranja en el sur, un itinerario de playas del sur lo dice
 *      igual que el panel del tiempo (sus lineas y su pie), en los once idiomas, y uno en Las Cañadas no; tocar el
 *      aviso o «Antes de salir ›» abre esa pantalla en «Hoy»; uno sin contorno cuenta para todas las paradas; los de
 *      mañana y los caducados no salen; con el fichero viejo lo dice, y sin fichero tambien; y si el fichero llega
 *      despues del itinerario, sale al llegar.
 *   Y ningun error de pagina.
 *
 *     node tools/probar_organiza_botones.js PUERTO      (con la app servida en ese puerto, como en tools/auditar.sh) */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2] || '8766';
const ORIGEN = 'http://127.0.0.1:' + PUERTO;
const APP = ORIGEN + '/index.html';
const IDIOMAS = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
const AVISOS = require('./avisos_prueba.js');

let bien = 0, malos = 0;
const errores = [];
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)).slice(0, 400) : '')); }
  return c;
};

/* una sesion como las de Supabase, como en probar_cuenta.js: un JWT sin caducar (la firma no la mira el navegador) */
const USUARIO = { id: '3f0c1a52-7a0e-4b3e-9d2a-0d5b8a6c1e77', email: 'prueba@tenerifego.app' };
const b64 = o => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url');
const AHORA = Math.floor(Date.now() / 1000);
const ACCESO = b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: USUARIO.id, aud: 'authenticated', role: 'authenticated',
  email: USUARIO.email, iat: AHORA, exp: AHORA + 3600, session_id: '0b7e7a0e-55aa-4c11-8f0e-6f1d2c3b4a59' }) + '.' + b64('firma-de-mentira');
const usuario = () => ({ id: USUARIO.id, aud: 'authenticated', role: 'authenticated', email: USUARIO.email,
  email_confirmed_at: '2026-11-01T10:00:00Z', app_metadata: { provider: 'email', providers: ['email'] }, user_metadata: {},
  identities: [], created_at: '2026-11-01T10:00:00Z', updated_at: '2026-12-04T10:00:00Z' });
const sesion = () => ({ access_token: ACCESO, token_type: 'bearer', expires_in: 3600, expires_at: AHORA + 3600, refresh_token: 'refresco-de-mentira', user: usuario() });
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };

let navegador;
/* Una pagina: op.ancho, op.alto, op.dentro (con la sesion iniciada), op.raton (un escritorio: raton y sin dedo),
   op.avisos (una funcion que da el fichero de avisos de AEMET que se sirve, o 404; puede esperar), op.rutaDia (lo que
   hay guardado de «Ruta del día» al abrir, solo la primera vez). Lo de fuera no sale; Supabase se contesta aqui y se
   apunta lo que se le manda a favorites. */
async function abrir(op) {
  op = op || {};
  const ctx = await navegador.newContext({ viewport: { width: op.ancho || 390, height: op.alto || 844 }, isMobile: !op.raton,
    hasTouch: !op.raton, locale: 'es-ES', serviceWorkers: 'block', reducedMotion: 'reduce' });
  abiertas.push(ctx);
  const p = await ctx.newPage();
  const favoritos = [];
  p.on('pageerror', e => errores.push((op.nombre || '') + ' ' + e.message));
  await p.route(u => new URL(u).origin !== ORIGEN, r => r.abort());
  await p.route(u => { const x = new URL(u); return x.origin !== ORIGEN && /\/rest\/v1\//.test(x.pathname); }, r => {
    const q = r.request();
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (/\/rest\/v1\/favorites/.test(q.url()) && q.method() !== 'GET') {
      let cuerpo = null; try { cuerpo = JSON.parse(q.postData() || 'null'); } catch (e) {}
      favoritos.push({ metodo: q.method(), url: q.url(), cuerpo });
    }
    return r.fulfill({ status: 200, headers: Object.assign({ 'content-type': 'application/json' }, CORS), body: /\/rpc\//.test(q.url()) ? 'false' : '[]' });
  });
  await p.route(u => { const x = new URL(u); return x.origin !== ORIGEN && /\/auth\/v1\//.test(x.pathname); }, r => {
    const q = r.request(), camino = new URL(q.url()).pathname.replace(/^.*\/auth\/v1\//, '');
    const json = (estado, cuerpo) => r.fulfill({ status: estado, headers: Object.assign({ 'content-type': 'application/json' }, CORS), body: JSON.stringify(cuerpo) });
    if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: CORS });
    if (camino === 'token') return json(200, sesion());
    if (camino === 'user') return json(200, usuario());
    if (camino === 'logout') return r.fulfill({ status: 204, headers: CORS });
    return json(400, { code: 400, error_code: 'validation_failed', msg: 'no esperado por el control' });
  });
  if (op.avisos) await p.route('**/datos/avisos-aemet.json', async r => {
    const f = await op.avisos();
    return f === 404 ? r.fulfill({ status: 404, contentType: 'text/plain', body: 'no' })
      : r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(f) });
  });
  await p.addInitScript(s => {
    try {
      localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tenerife.welcome.seen', '1'); localStorage.setItem('tg_lang', 'es');
      localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() }));
      if (s) localStorage.setItem('tenerife-go-auth', s);
    } catch (e) {}
  }, op.dentro ? JSON.stringify(sesion()) : null);
  // lo guardado de «Ruta del día», solo al abrir: al recargar se queda lo que la app guardo
  if (op.rutaDia !== undefined) await p.addInitScript(v => {
    try { if (!sessionStorage.getItem('prueba.rutaDia')) { localStorage.setItem('tenerife.rutaDia', v); sessionStorage.setItem('prueba.rutaDia', '1'); } } catch (e) {}
  }, op.rutaDia);
  await p.goto(APP, { waitUntil: 'load' });
  await p.waitForFunction(() => window.AppAuth && typeof window.setLang === 'function' && typeof window.dpiGenerate === 'function' &&
    (window.AppAuth.isReady() || !window.supabase), null, { timeout: 20000 });
  await p.evaluate(() => { const c = document.getElementById('v19-welcome-start'); if (c && c.offsetParent) c.click(); });
  // el azar fijo (mulberry32), como en probar_organiza.js: el mismo itinerario cada vez
  await p.evaluate(() => {
    window.__sem = { v: 42 };
    Math.random = () => { let t = (window.__sem.v += 0x6D2B79F5); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  });
  await p.waitForTimeout(400);
  return { ctx, p, favoritos };
}
const espera = ms => new Promise(r => setTimeout(r, ms));
/* tocar como un dedo (o pulsar como un raton): en el centro de lo que se ve del elemento */
async function toca(p, sel) {
  const el = await p.$(sel);
  if (!el) throw new Error('no esta: ' + sel);
  if (!(await el.isVisible())) throw new Error('no se ve: ' + sel);
  await el.scrollIntoViewIfNeeded({ timeout: 3000 });
  const b = await el.boundingBox();
  const x = b.x + b.width / 2, y = b.y + b.height / 2;
  if ((p.viewportSize() || {}).width < 600) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y);
}
/* un itinerario con el dedo, como lo haria alguien: Rutas, el tiempo, los tipos, la zona y el transporte */
async function planear(p, tiempo, tipos, zona, modo) {
  if (!(await p.evaluate(() => routePanelOpen))) await toca(p, '#v19-nav-routes');
  await espera(400);
  if (!(await p.evaluate(() => document.getElementById('dpi-step-1').classList.contains('active')))) await p.evaluate(() => dpiReset());
  await toca(p, `#dpi-time-grid [data-opt="${tiempo}"]`);
  for (const t of tipos) await toca(p, `#dpi-zone-grid [data-zone="${t}"]`);
  await toca(p, '#dpi-confirm-btn');
  await toca(p, `#dpi-zona-grid [data-opt="${zona}"]`);
  await toca(p, `#dpi-transport-grid [data-opt="${modo}"]`);
  await p.waitForFunction(() => document.getElementById('dpi-result').style.display === 'block', null, { timeout: 15000 });
  await espera(200);
  return p.evaluate(() => dpCurrentStops.map(x => x.id));
}
/* el globo abierto, de que lugar es, y si se ve: lo que hay en su centro es el globo, no otra cosa encima */
const globo = p => p.evaluate(() => {
  const g = document.querySelector('.leaflet-popup');
  if (!g) return null;
  const r = g.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + Math.min(r.height / 2, 40);
  const arriba = document.elementFromPoint(x, y);
  return { texto: g.textContent.replace(/\s+/g, ' ').trim(), seVe: !!(arriba && g.contains(arriba)), dentro: x >= 0 && y >= 0 && x <= innerWidth && y <= innerHeight };
});

/* cada parte en su seccion: si algo se para (un boton que no se ve, una espera que no llega), es un MAL con su motivo,
   se cierra su pagina y se sigue con la siguiente */
const abiertas = [];
async function seccion(titulo, f) {
  console.log(titulo);
  try { await f(); }
  catch (e) { ok(false, titulo.replace(/^\d+\. /, '') + ': se ha parado', String(e && e.message || e).split('\n')[0]); }
  while (abiertas.length) { try { await abiertas.pop().close(); } catch (_) {} }
}

(async () => {
  navegador = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium' });

  await seccion('1. «📍 Ver mapa» de una parada', async () => {
  for (const [ancho, alto, raton, tapa] of [[390, 844, false, true], [1280, 800, true, false]]) {
    const { ctx, p } = await abrir({ ancho, alto, raton, nombre: 'ver mapa ' + ancho });
    const ids = await planear(p, 'fullday', ['cultura'], 'norte', 'coche');
    const i = ids.length > 1 ? 1 : 0;
    const nombre = await p.evaluate(id => nombreLugar(places.find(x => x.id === id)), ids[i]);
    await toca(p, `#dpi-stop-${i} .dp-stop-tag`);
    await p.waitForFunction(() => !!document.querySelector('.leaflet-popup'), null, { timeout: 5000 }).catch(() => {});
    await espera(500);
    const panel = await p.evaluate(() => document.getElementById('route-panel').classList.contains('open'));
    const g = await globo(p);
    ok(panel === !tapa, `${ancho} px: el panel de Rutas ${tapa ? 'se cierra (tapaba el mapa)' : 'se queda (va a un lado)'}`, { panel });
    ok(!!g && g.texto.includes(nombre), `${ancho} px: se abre el globo de «${nombre}»`, g && g.texto.slice(0, 120));
    ok(!!g && g.seVe && g.dentro, `${ancho} px: y el globo se ve, sin nada encima`, g);
    if (tapa) {
      if (!(await p.evaluate(() => routePanelOpen))) { await toca(p, '#v19-nav-routes'); await espera(500); }
      const sigue = await p.evaluate(() => ({ abierto: routePanelOpen, resultado: document.getElementById('dpi-result').style.display, ids: dpCurrentStops.map(x => x.id) }));
      ok(sigue.abierto && sigue.resultado === 'block' && sigue.ids.join() === ids.join(), `${ancho} px: al volver a Rutas, el itinerario sigue igual`, sigue);
    }
    // con un filtro de categorias que lo esconde del mapa (solo playas): antes no se abria nada, en ningun ancho
    if (!(await p.evaluate(() => routePanelOpen))) { await toca(p, '#v19-nav-routes'); await espera(500); }
    await p.evaluate(() => { map.closePopup(); if (typeof clearCategoryFilter === 'function') clearCategoryFilter(); selectCategory('playa'); });
    await espera(700);
    const escondido = await p.evaluate(id => !markerMap[id] || !clusterGroup.hasLayer(markerMap[id]), ids[i]);
    await toca(p, `#dpi-stop-${i} .dp-stop-tag`);
    await p.waitForFunction(() => !!document.querySelector('.leaflet-popup'), null, { timeout: 5000 }).catch(() => {});
    await espera(500);
    const g2 = await globo(p);
    ok(escondido && !!g2 && g2.texto.includes(nombre) && g2.seVe, `${ancho} px: con un filtro que lo esconde (solo playas), tambien se abre y se ve`, { escondido, g2: g2 && g2.texto.slice(0, 60) });
    await ctx.close();
  }
  });

  await seccion('2. «Ruta del día»: 📍 e ℹ️ con el panel encima del mapa (390 px)', async () => {
    const { ctx, p } = await abrir({ nombre: 'ruta del dia' });
    const ids = await planear(p, 'morning', ['cultura'], 'norte', 'coche');
    await toca(p, '.dpi-footer [onclick="dpiSaveToRoute()"]');
    await p.waitForFunction(() => activeRouteTab === 'day', null, { timeout: 3000 }).catch(() => {});
    await espera(400);
    ok((await p.evaluate(() => dayTripStops.slice())).join() === ids.join(), '«🗓️+» pone el itinerario en «Ruta del día»');
    await toca(p, '#daytrip-myroute-list .myroute-item:nth-child(1) .myroute-item-btn:nth-child(1)');
    await espera(900);
    const centro = await p.evaluate(id => { const x = places.find(q => q.id === id), c = map.getCenter();
      return { panel: routePanelOpen, metros: Math.round(map.distance([x.lat, x.lng], c)) }; }, ids[0]);
    ok(!centro.panel && centro.metros < 30, '📍: el panel se cierra y el lugar queda en el centro del mapa', centro);
    if (!(await p.evaluate(() => routePanelOpen))) { await toca(p, '#v19-nav-routes'); await espera(500); }
    if (!(await p.evaluate(() => activeRouteTab === 'day'))) await p.evaluate(() => switchRouteTab('day'));
    await toca(p, '#daytrip-myroute-list .myroute-item:nth-child(2) .myroute-item-btn:nth-child(2)');
    await p.waitForFunction(() => !!document.querySelector('.leaflet-popup'), null, { timeout: 5000 }).catch(() => {});
    await espera(400);
    const nombre = await p.evaluate(id => nombreLugar(places.find(x => x.id === id)), ids[1]);
    const g = await globo(p), panel = await p.evaluate(() => routePanelOpen);
    ok(!panel && !!g && g.texto.includes(nombre) && g.seVe, 'ℹ️: el panel se cierra y se ve el globo del lugar', { panel, g });
    await ctx.close();
  });

  await seccion('3. «⭐+»: los favoritos del itinerario, a la cuenta', async () => {
  for (const dentro of [true, false]) {
    const { ctx, p, favoritos } = await abrir({ dentro, nombre: 'favoritos ' + dentro });
    if (dentro) await p.waitForFunction(() => window.AppAuth.isLoggedIn(), null, { timeout: 10000 }).catch(() => {});
    ok((await p.evaluate(() => window.AppAuth.isLoggedIn())) === dentro, dentro ? 'con la sesion iniciada' : 'sin sesion');
    const ids = await planear(p, 'halfday', ['playa'], 'sur', 'coche');
    favoritos.length = 0;
    await toca(p, '.dpi-footer [onclick="dpiSaveToFavs()"]');
    await espera(1500);
    const subidos = [];
    favoritos.forEach(f => { const c = Array.isArray(f.cuerpo) ? f.cuerpo : [f.cuerpo]; c.forEach(x => { if (x && x.place_id) subidos.push(x.place_id); }); });
    const enLaApp = await p.evaluate(() => ({ favs: [...favorites], badge: document.getElementById('fav-badge').textContent.trim() }));
    ok(ids.every(id => enLaApp.favs.includes(id)), (dentro ? 'con sesion' : 'sin sesion') + ': los lugares, en Favoritos del movil');
    if (dentro) {
      ok(favoritos.length === 1 && subidos.slice().sort().join() === ids.slice().sort().join(),
        'con sesion: una peticion a la cuenta con los lugares del itinerario, cada uno una vez', { peticiones: favoritos.length, subidos, ids });
      ok(favoritos.length > 0 && favoritos.every(f => /on_conflict=user_id%2Cplace_id|on_conflict=user_id,place_id/.test(f.url)),
        'con sesion: sin repetir los que ya tuviera (upsert por usuario y lugar)', favoritos.map(f => f.url));
      // otra vez, cuando el boton vuelve (dice «✅ +4» y se queda quieto dos segundos)
      await p.waitForFunction(() => !document.querySelector('.dpi-footer [onclick="dpiSaveToFavs()"]').disabled, null, { timeout: 6000 });
      favoritos.length = 0;
      await toca(p, '.dpi-footer [onclick="dpiSaveToFavs()"]');
      await espera(1500);
      ok(favoritos.length === 0, 'con sesion: pulsar otra vez, con todos ya guardados, no manda nada', favoritos.length);
    } else {
      ok(favoritos.length === 0, 'sin sesion: nada a la cuenta', favoritos.length);
    }
    ok(enLaApp.badge === String(enLaApp.favs.length), (dentro ? 'con sesion' : 'sin sesion') + ': el contador de favoritos, al dia', enLaApp);
    await ctx.close();
  }
  });

  await seccion('4. «🔄 Otro» cuando no queda otro (Museos, en el Sur, por la mañana)', async () => {
    const { ctx, p } = await abrir({ nombre: 'otro' });
    const ids = await planear(p, 'morning', ['museo'], 'sur', 'coche');
    /* los demas museos de la zona, como ya usados: asi no queda otro, haya los que haya. Hasta la nota 167 eran dos justos, y
       con el Museo Juan Évora quedaba uno por ofrecer */
    await p.evaluate(() => { window.__sinOtro = () => places.forEach(x => { if (dpiCategorias().includes(x.category) && dpiEnZona(x)) dpUsedIds.add(x.id); }); window.__sinOtro(); });
    await toca(p, '#dpi-stop-0 .dp-swap-btn');
    await espera(250);
    const r = await p.evaluate(() => ({ boton: document.querySelector('#dpi-stop-0 .dp-swap-btn').textContent.trim(), fila: tx('sinMasOpciones'), ids: dpCurrentStops.map(x => x.id) }));
    ok(r.boton === r.fila, 'el boton dice «' + r.fila + '»', r.boton);
    ok(r.ids.join() === ids.join(), 'y las paradas no cambian', r.ids);
    await espera(2200);
    const despues = await p.evaluate(() => ({ boton: document.querySelector('#dpi-stop-0 .dp-swap-btn').textContent.trim(), fila: dpT('otroLugar') }));
    ok(despues.boton === despues.fila, 'y vuelve a «' + despues.fila + '»', despues.boton);
    const idiomas = await p.evaluate(async L => {
      const mal = [];
      for (const l of L) {
        setLang(l); await new Promise(r => setTimeout(r, 60));
        window.__sinOtro(); dpiSwapOne(0);      // al cambiar de idioma se vuelve a pintar, y los usados se cuentan otra vez
        const b = document.querySelector('#dpi-stop-0 .dp-swap-btn');
        const fila = tx('sinMasOpciones');
        if (!fila || !b || b.textContent.trim() !== fila) mal.push(l + ': ' + (b && b.textContent.trim()));
      }
      setLang('es');
      return mal;
    }, IDIOMAS);
    ok(idiomas.length === 0, 'en los once idiomas, con su fila', idiomas);
    await ctx.close();
  });

  await seccion('5. Con varios tipos elegidos, el boton «Crear…» al cambiar de idioma', async () => {
    const { ctx, p } = await abrir({ nombre: 'idioma' });
    await toca(p, '#v19-nav-routes'); await espera(400);
    await toca(p, '#dpi-time-grid [data-opt="halfday"]');
    await toca(p, '#dpi-zone-grid [data-zone="naturaleza"]');
    await toca(p, '#dpi-zone-grid [data-zone="playa"]');
    const r = await p.evaluate(async L => {
      const mal = [];
      const boton = () => document.getElementById('dpi-confirm-btn').textContent.trim();
      const crear = l => (DP_UI.createBtn[l] || DP_UI.createBtn.es);
      for (const l of L) {
        setLang(l); await new Promise(r => setTimeout(r, 60));
        if (boton() !== tx('dpiCrearVarios', { n: 2 })) mal.push(l + ' con dos: ' + boton());
      }
      dpiToggleZone(document.querySelector('#dpi-zone-grid [data-zone="cultura"]'));
      for (const l of L) {
        setLang(l); await new Promise(r => setTimeout(r, 60));
        if (boton() !== tx('dpiCrearVarios', { n: 3 })) mal.push(l + ' con tres: ' + boton());
      }
      ['playa', 'cultura'].forEach(z => dpiToggleZone(document.querySelector('#dpi-zone-grid [data-zone="' + z + '"]')));
      for (const l of L) {
        setLang(l); await new Promise(r => setTimeout(r, 60));
        if (boton() !== crear(l)) mal.push(l + ' con uno: ' + boton());
      }
      setLang('es');
      return mal;
    }, IDIOMAS);
    ok(r.length === 0, 'con dos y con tres tipos dice cuantos, y con uno «Crear itinerario →», en los once idiomas', r);
    await ctx.close();
  });

  await seccion('6. Con el teclado y con un lector de pantalla', async () => {
    const { ctx, p } = await abrir({ ancho: 1280, alto: 800, raton: true, nombre: 'teclado' });
    await p.evaluate(() => { if (!routePanelOpen) toggleRoutePanel(); switchRouteTab('planner'); dpiReset(); });
    await espera(300);
    const tarjetas = await p.evaluate(() => {
      const mal = [];
      for (const g of ['dpi-time-grid', 'dpi-zone-grid', 'dpi-zona-grid', 'dpi-transport-grid']) {
        const cs = [...document.querySelectorAll('#' + g + ' > *')];
        if (!cs.length) mal.push(g + ': sin tarjetas');
        cs.forEach(c => {
          const ic = c.querySelector('.dp-time-icon, .dp-zone-icon'), fl = c.querySelector('.dp-time-arrow');
          if (c.getAttribute('role') !== 'button' || c.tabIndex !== 0) mal.push(g + ' ' + (c.dataset.opt || c.dataset.zone) + ': sin rol o sin foco');
          if (!ic || ic.getAttribute('aria-hidden') !== 'true' || (fl && fl.getAttribute('aria-hidden') !== 'true')) mal.push(g + ' ' + (c.dataset.opt || c.dataset.zone) + ': el icono, al lector');
        });
      }
      return mal;
    });
    ok(tarjetas.length === 0, 'las tarjetas de los cuatro pasos son botones, y su icono no se lee', tarjetas);
    // aria-pressed: lo que se ve elegido es lo que dice el lector
    const pulsadas = () => p.evaluate(() => [...document.querySelectorAll('#dpi-zone-grid .dp-zone-card')]
      .filter(c => (c.getAttribute('aria-pressed') === 'true') !== c.classList.contains('selected') || !c.hasAttribute('aria-pressed')).map(c => c.dataset.zone));
    const pasos = [
      ['al empezar', () => {}],
      ['al elegir Naturaleza y Playa', () => { dpiSelectTime('halfday'); ['naturaleza', 'playa'].forEach(z => dpiToggleZone(document.querySelector('#dpi-zone-grid [data-zone="' + z + '"]'))); }],
      ['al elegir «Sorpréndeme» (quita las demas)', () => dpiToggleZone(document.querySelector('#dpi-zone-grid [data-zone="mix"]'))],
      ['al elegir otra con «Sorpréndeme» elegida', () => dpiToggleZone(document.querySelector('#dpi-zone-grid [data-zone="museo"]'))],
      ['al cambiar de idioma', () => setLang('fr')],
      ['al volver al paso 1', () => dpiGoBack(1)],
      ['al empezar de nuevo', () => { dpiSelectTime('morning'); dpiToggleZone(document.querySelector('#dpi-zone-grid [data-zone="cultura"]')); dpiReset(); setLang('es'); }],
    ];
    for (const [que, f] of pasos) {
      await p.evaluate(f);
      const m = await pulsadas();
      const n = await p.evaluate(() => document.querySelectorAll('#dpi-zone-grid .dp-zone-card[aria-pressed="true"]').length);
      ok(m.length === 0, 'los tipos dicen si estan elegidos ' + que + ' (' + n + ' elegidos)', m);
    }
    // los cuatro pasos y el itinerario, solo con el teclado
    await p.evaluate(() => dpiReset());
    const foco = sel => p.evaluate(s => { const e = document.querySelector(s); if (e) e.focus(); return document.activeElement === e; }, sel);
    const paso = () => p.evaluate(() => (document.querySelector('.dpi-step.active') || {}).id);
    ok(await foco('#dpi-time-grid [data-opt="halfday"]'), 'el tiempo se puede enfocar');
    await p.keyboard.press('Enter'); await espera(150);
    ok((await paso()) === 'dpi-step-2', 'Intro en «Medio día»: paso 2', await paso());
    await foco('#dpi-zone-grid [data-zone="cultura"]'); await p.keyboard.press(' '); await espera(100);
    const cultura = await p.evaluate(() => { const c = document.querySelector('#dpi-zone-grid [data-zone="cultura"]'); return { sel: c.classList.contains('selected'), aria: c.getAttribute('aria-pressed'), scroll: scrollY }; });
    ok(cultura.sel && cultura.aria === 'true', 'Espacio en «Cultura»: elegida, y lo dice', cultura);
    await foco('#dpi-confirm-btn'); await p.keyboard.press('Enter'); await espera(150);
    ok((await paso()) === 'dpi-step-zona', 'Intro en «Crear itinerario»: la zona', await paso());
    await foco('#dpi-zona-grid [data-opt="igual"]'); await p.keyboard.press('Enter'); await espera(150);
    ok((await paso()) === 'dpi-step-3', 'Intro en «Me da igual»: el transporte', await paso());
    await foco('#dpi-transport-grid [data-opt="coche"]'); await p.keyboard.press(' ');
    await p.waitForFunction(() => document.getElementById('dpi-result').style.display === 'block', null, { timeout: 15000 }).catch(() => {});
    await espera(200);
    ok((await p.evaluate(() => document.getElementById('dpi-result').style.display)) === 'block', 'Espacio en «Coche»: el itinerario');
    const acciones = await p.evaluate(() => {
      const mal = [];
      if (!document.querySelectorAll('#dpi-itinerary .dp-stop').length) mal.push('no hay itinerario');
      document.querySelectorAll('#dpi-itinerary .dp-stop').forEach((s, i) => {
        s.querySelectorAll('.dp-stop-actions > *').forEach(a => { if (a.tagName !== 'BUTTON' && (a.getAttribute('role') !== 'button' || a.tabIndex !== 0)) mal.push(i + ' ' + a.className + ': sin rol o sin foco'); });
        const x = s.querySelector('.dp-remove-btn');
        if (!x || x.getAttribute('aria-label') !== dpT('quitarDeRuta')) mal.push(i + ': la ✕ se llama «' + (x && x.getAttribute('aria-label')) + '»');
      });
      return mal;
    });
    ok(acciones.length === 0, 'cada accion de una parada es un boton, y la ✕ se llama «' + (await p.evaluate(() => dpT('quitarDeRuta'))) + '»', acciones);
    const xIdiomas = await p.evaluate(async L => {
      const mal = [];
      for (const l of L) { setLang(l); await new Promise(r => setTimeout(r, 60));
        const x = document.querySelector('#dpi-stop-0 .dp-remove-btn');
        if (!x || x.getAttribute('aria-label') !== DP_UI.quitarDeRuta[l]) mal.push(l + ': ' + (x && x.getAttribute('aria-label'))); }
      setLang('es');
      return mal;
    }, IDIOMAS);
    ok(xIdiomas.length === 0, 'la ✕, con su nombre en los once idiomas', xIdiomas);
    const antes = await p.evaluate(() => dpCurrentStops.map(x => x.id));
    const iO = antes.length > 1 ? 1 : 0;
    await foco(`#dpi-stop-${iO} .dp-swap-btn`); await p.keyboard.press('Enter'); await espera(300);
    const otro = await p.evaluate(i => ({ ids: dpCurrentStops.map(x => x.id), foco: document.activeElement && document.activeElement.matches('#dpi-stop-' + i + ' .dp-swap-btn') }), iO);
    ok(otro.ids[iO] !== antes[iO] && otro.foco, 'Intro en «🔄 Otro»: otra parada, y el foco sigue en su «Otro»', { antes: antes[iO], despues: otro.ids[iO], foco: otro.foco });
    const n0 = otro.ids.length;
    await foco('#dpi-stop-0 .dp-remove-btn'); await p.keyboard.press('Enter'); await espera(300);
    const quitar = await p.evaluate(() => ({ n: dpCurrentStops.length, foco: !!(document.activeElement && document.activeElement.closest && document.activeElement.closest('#dpi-itinerary')) }));
    ok(quitar.n === n0 - 1 && quitar.foco, 'Intro en «✕»: una parada menos, y el foco sigue en el itinerario', quitar);
    await ctx.close();
  });

  await seccion('7. El italiano de «Sorpréndeme»', async () => {
    const { ctx, p } = await abrir({ nombre: 'italiano' });
    const it = await p.evaluate(() => DP_CARDS.find(c => c.id === 'mix').tx.it[1]);
    ok(it === 'Un po’ di tutto', '«Un po’ di tutto», con el apostrofo de «po’»', it);
    await ctx.close();
  });

  /* ── Lo que decidio Jerome de la nota 119 (nota 120) ───────────────────────────────────────────────────────────── */

  /* un barrido corto, como el de la nota 119 con un azar: las catorce tarjetas, los cuatro tiempos, los cuatro
     transportes y las tres zonas (672 itinerarios), llamando a las funciones */
  const barrido = p => p.evaluate(() => {
    if (!routePanelOpen) toggleRoutePanel(); switchRouteTab('planner');
    const r = { n: 0, sin: 0, con: 0, mal: [], pasan: [], sinComida: [], maxVisitas: {} };
    for (const c of DP_CARDS) for (const tiempo of ['morning', 'afternoon', 'halfday', 'fullday'])
    for (const modo of ['coche', 'guagua', 'pie', 'bici']) for (const zona of ['norte', 'sur', 'igual']) {
      window.__sem.v = 5001;
      dpiReset(); dpiTime = tiempo; dpiSelectedZones = [c.id]; dpiZone = c.id; dpiZona = zona; dpiTransport = modo;
      dpiGenerate(); r.n++;
      const st = dpCurrentStops, l = document.getElementById('dpi-sin-comida'), nombre = [c.id, tiempo, modo, zona].join('/');
      const conComida = tiempo === 'halfday' || tiempo === 'fullday';
      const debe = conComida && st.length > 0 && !st.some(dpEsComida);
      if (debe) { r.sin++; r.sinComida.push(nombre); } else if (conComida && st.length) r.con++;
      const sale = !l.hidden && !!l.textContent && l.textContent === dpT('sinParadaComida');
      if (sale !== debe || (!debe && (!l.hidden || l.textContent))) r.mal.push(nombre + (debe ? ': sin la linea' : ': con la linea'));
      const visitas = st.length - (conComida ? st.filter(dpEsComida).length : 0);
      r.maxVisitas[tiempo] = Math.max(r.maxVisitas[tiempo] || 0, visitas);
      if (visitas > DP_STOPS[tiempo]) r.pasan.push(nombre + ': ' + visitas + ' de ' + DP_STOPS[tiempo]);
    }
    return r;
  });

  await seccion('8. Medio día y día completo sin parada para comer: lo dice', async () => {
    const { ctx, p } = await abrir({ nombre: 'sin comida' });
    const b = await barrido(p);
    ok(b.n === 672 && b.sin > 0 && b.con > 0 && b.mal.length === 0,
      `en ${b.n} itinerarios, la linea en los ${b.sin} de medio día o día completo sin sitio de comer, y en ninguno mas (${b.con} con comida, ni en los de mañana o tarde)`, b.mal.slice(0, 6));
    /* La misma semilla no da siempre el mismo itinerario: al optimizar, el motor redondea distinto el ultimo decimal de una distancia
       y dos sitios empatados se cambian el orden (el 26 de diciembre de 2026, 86 de 504 hechos dos veces; sin optimizar, ninguno).
       Asi que se coge el primero de los que salieron sin sitio de comer que tampoco lo lleva ahora. */
    const { caso, mal: idiomas } = await p.evaluate(async ([L, casos]) => {
      const caso = casos.find(x => {
        const [tipo, tiempo, modo, zona] = x.split('/');
        window.__sem.v = 5001;
        dpiReset(); dpiTime = tiempo; dpiSelectedZones = [tipo]; dpiZone = tipo; dpiZona = zona; dpiTransport = modo; dpiGenerate();
        return dpCurrentStops.length > 0 && !dpCurrentStops.some(dpEsComida);
      });
      const mal = caso ? [] : ['ninguno de los ' + casos.length + ' sale ahora sin sitio de comer'];
      for (const l of L) {
        setLang(l); await new Promise(r => setTimeout(r, 60));
        const e = document.getElementById('dpi-sin-comida'), fila = DP_UI.sinParadaComida && DP_UI.sinParadaComida[l];
        if (!fila || e.hidden || e.textContent !== fila) mal.push(l + ': ' + (e.hidden ? '(no sale)' : e.textContent));
      }
      setLang('es');
      return { caso, mal };
    }, [IDIOMAS, b.sinComida]);
    ok(idiomas.length === 0, `la linea, con su fila, en los once idiomas (${caso})`, idiomas);
    // con el dedo: uno con su comida, y se quita la comida con su ✕
    const conComida = await p.evaluate(() => {
      for (let k = 1; k <= 40; k++) {
        window.__sem.v = 7000 + k;
        dpiReset(); dpiTime = 'fullday'; dpiSelectedZones = ['cultura']; dpiZone = 'cultura'; dpiZona = 'norte'; dpiTransport = 'coche'; dpiGenerate();
        const i = dpCurrentStops.findIndex(dpEsComida);
        if (i >= 0) {
          // a la vista, como cuando se llega con el dedo (dpiSelectTransport): el paso del itinerario
          document.querySelectorAll('.dpi-step').forEach(s => s.classList.remove('active'));
          document.getElementById('dpi-step-4').classList.add('active');
          document.getElementById('dpi-loading').style.display = 'none';
          return { i, id: dpCurrentStops[i].id, sale: !document.getElementById('dpi-sin-comida').hidden };
        }
      }
      return null;
    });
    ok(!!conComida && !conComida.sale, 'con su comida, la linea no sale', conComida);
    if (conComida) {
      await toca(p, `#dpi-stop-${conComida.i} .dp-remove-btn`);
      await espera(300);
      const quitada = await p.evaluate(() => { const e = document.getElementById('dpi-sin-comida');
        return { sale: !e.hidden, txt: e.textContent, fila: dpT('sinParadaComida'), comida: dpCurrentStops.some(dpEsComida) }; });
      ok(!quitada.comida && quitada.sale && quitada.txt === quitada.fila, `al quitar la comida (${conComida.id}) con su ✕, la linea sale`, quitada);
    }
    await ctx.close();
  });

  await seccion('9. Las tarjetas de tiempo: «hasta N paradas», con el tope del codigo', async () => {
    const { ctx, p } = await abrir({ nombre: 'hasta' });
    const r = await p.evaluate(async L => {
      if (!routePanelOpen) toggleRoutePanel(); switchRouteTab('planner'); dpiReset();
      const mal = [], vistos = [];
      for (const l of L) {
        setLang(l); await new Promise(r => setTimeout(r, 60));
        for (const o of DP_TIMES) {
          const c = document.querySelector('#dpi-time-grid [data-opt="' + o.id + '"] .dp-time-sub');
          const sub = c ? c.textContent : '', paradas = sub.split(' · ')[1] || '';
          const cifras = paradas.match(/\d+/g) || [];
          if (sub !== o.tx[l][1] || cifras.length !== 1 || +cifras[0] !== DP_STOPS[o.id]) mal.push(l + ' ' + o.id + ': ' + sub);
          if (l === 'es') vistos.push(sub);
        }
      }
      setLang('es');
      return { mal, vistos };
    }, IDIOMAS);
    ok(r.mal.length === 0, `en los once idiomas, una cifra de paradas, la de DP_STOPS (${r.vistos.join(' / ')})`, r.mal);
    const b = await barrido(p);
    ok(b.n === 672 && b.pasan.length === 0, `en ${b.n} itinerarios, ninguno con mas visitas que su tarjeta (como mucho: ${JSON.stringify(b.maxVisitas)})`, b.pasan.slice(0, 6));
    await ctx.close();
  });

  await seccion('10. «Ruta del día» se guarda en el movil', async () => {
    const guardada = p => p.evaluate(() => ({ app: dayTripStops.slice(), movil: JSON.parse(localStorage.getItem('tenerife.rutaDia') || 'null') }));
    const reabrir = async p => {
      await p.reload({ waitUntil: 'load' });
      await p.waitForFunction(() => typeof window.dpiGenerate === 'function' && typeof window.setLang === 'function', null, { timeout: 20000 });
      // la bienvenida sale al abrir, como en abrir()
      await p.evaluate(() => { const c = document.getElementById('v19-welcome-start'); if (c && c.offsetParent) c.click(); });
      await espera(700);
      return p.evaluate(() => ({ ids: dayTripStops.slice(), boton: (document.getElementById('route-badge') || {}).textContent,
        lista: [...document.querySelectorAll('#daytrip-myroute-list .myroute-item .myroute-item-name')].map(x => x.textContent),
        nombres: dayTripStops.map(id => nombreLugar(places.find(x => x.id === id))), cuenta: document.getElementById('daytrip-count-pill').textContent }));
    };
    const { ctx, p } = await abrir({ nombre: 'ruta guardada' });
    const ids = await planear(p, 'morning', ['cultura'], 'norte', 'coche');
    await toca(p, '.dpi-footer [onclick="dpiSaveToRoute()"]');
    await espera(500);
    const g1 = await guardada(p);
    ok(g1.app.join() === ids.join() && JSON.stringify(g1.movil) === JSON.stringify(ids), '«🗓️+»: la ruta, en el movil (tenerife.rutaDia), en su orden', g1);
    const t1 = await reabrir(p);
    ok(t1.ids.join() === ids.join() && t1.boton === String(ids.length) && t1.cuenta === String(ids.length) && t1.lista.join() === t1.nombres.join(),
      `al volver a abrir la app, la ruta sigue: las ${ids.length} paradas, en su orden, en la lista y con su numero en el boton de Rutas`, t1);
    // la ✕ de la lista, con el dedo
    if (!(await p.evaluate(() => routePanelOpen))) { await toca(p, '#v19-nav-routes'); await espera(400); }
    await p.evaluate(() => switchRouteTab('day')); await espera(300);
    await toca(p, '#daytrip-myroute-list .myroute-item:nth-child(1) .myroute-item-btn.remove');
    await espera(300);
    const g2 = await guardada(p);
    ok(g2.app.join() === ids.slice(1).join() && JSON.stringify(g2.movil) === JSON.stringify(ids.slice(1)), 'la ✕ de la lista la quita tambien del movil', g2);
    const t2 = await reabrir(p);
    ok(t2.ids.join() === ids.slice(1).join() && t2.boton === String(ids.length - 1), 'y al volver a abrir, sigue sin ella', t2);
    // el «+» de las sugerencias de «Ruta del día»
    if (!(await p.evaluate(() => routePanelOpen))) { await toca(p, '#v19-nav-routes'); await espera(400); }
    await p.evaluate(() => switchRouteTab('day')); await espera(300);
    await toca(p, '.daytrip-zone[data-zone="north"]'); await espera(300);
    const nuevo = await p.evaluate(() => [...document.querySelectorAll('#daytrip-catalog-list .catalog-item-add')]
      .map(x => (x.getAttribute('onclick').match(/'([^']+)'/) || [])[1]).find(id => id && !dayTripStops.includes(id)) || null);
    if (nuevo) await toca(p, `#daytrip-catalog-list .catalog-item-add[onclick="toggleDayTripStop('${nuevo}')"]`);
    await espera(300);
    const g3 = await guardada(p);
    ok(!!nuevo && g3.app.includes(nuevo) && JSON.stringify(g3.movil) === JSON.stringify(g3.app), `el «+» de las sugerencias (${nuevo}) la guarda tambien`, g3);
    // con el almacenamiento lleno: la ruta cambia en la app, sin error
    const lleno = await p.evaluate(() => {
      const orig = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) { if (k === 'tenerife.rutaDia') throw new DOMException('lleno', 'QuotaExceededError'); return orig.call(this, k, v); };
      const antes = dayTripStops.length;
      try { removeDayTripStop(dayTripStops[0]); } finally { Storage.prototype.setItem = orig; }
      return { antes, despues: dayTripStops.length, lista: document.querySelectorAll('#daytrip-myroute-list .myroute-item').length };
    });
    ok(lleno.despues === lleno.antes - 1 && lleno.lista === lleno.despues, 'con el almacenamiento lleno, la ruta cambia en la app, sin error', lleno);
    await ctx.close();
    // lo guardado que no vale: lugares que no estan, repetidos, cosas que no son un nombre, y un fichero roto
    for (const [que, guardado, espera_] of [
      ['un lugar que ya no esta, uno repetido y cosas que no son un nombre', JSON.stringify(['no-existe', 'teide', 'teide', 5, null, 'masca']), ['teide', 'masca']],
      ['un texto roto', '{"teide"', []],
      ['algo que no es una lista', JSON.stringify({ teide: 1 }), []],
    ]) {
      const a = await abrir({ nombre: 'guardado ' + que, rutaDia: guardado });
      const r = await a.p.evaluate(() => ({ ids: dayTripStops.slice(), boton: (document.getElementById('route-badge') || {}).textContent, lista: document.querySelectorAll('#daytrip-myroute-list .myroute-item').length }));
      ok(r.ids.join() === espera_.join() && r.lista === espera_.length, `guardado ${que}: ${espera_.length ? 'entran ' + espera_.join(', ') : 'no entra nada'}, sin error`, r);
      await a.ctx.close();
    }
  });

  await seccion('11. La tarjeta de las mascotas se llama como la categoria', async () => {
    const { ctx, p } = await abrir({ nombre: 'mascotas' });
    const r = await p.evaluate(async L => {
      if (!routePanelOpen) toggleRoutePanel(); switchRouteTab('planner'); dpiReset();
      const mal = [], vistos = [];
      for (const l of L) {
        setLang(l); await new Promise(r => setTimeout(r, 60));
        const c = document.querySelector('#dpi-zone-grid [data-zone="petfriendly"]');
        const icono = c ? c.querySelector('.dp-zone-icon').textContent : '', nombre = c ? c.querySelector('.dp-zone-label').textContent : '';
        const cat = String((t().categories || {}).petfriendly || '');
        if (!c || icono !== categoriesBase.petfriendly.icon || cat !== nombre + ' ' + icono) mal.push(l + ': ' + icono + ' ' + nombre + ' | la categoria: ' + cat);
        vistos.push(nombre);
      }
      setLang('es');
      return { mal, vistos };
    }, IDIOMAS);
    ok(r.mal.length === 0, `${'🐾'} y el nombre de la categoria, en los once idiomas (${r.vistos.join(' · ')})`, r.mal);
    await planear(p, 'morning', ['petfriendly'], 'igual', 'coche');
    const titulo = await p.evaluate(() => ({ t: document.getElementById('dpi-result-title').textContent.trim(), cat: t().categories.petfriendly }));
    ok(titulo.t === '🐾 ' + titulo.cat.replace(/ 🐾$/, ''), 'y el titulo del itinerario: «' + titulo.t + '»', titulo);
    await ctx.close();
  });

  await seccion('12. Los avisos de AEMET de hoy que tocan las paradas', async () => {
    const F = AVISOS.ficheros();
    const con = avisos => Object.assign({}, F.sinAvisos, { avisos });
    let servir = con([F.naranjaCosta]);
    const { ctx, p } = await abrir({ nombre: 'aemet', avisos: () => servir });
    const leer = () => p.evaluate(() => {
      const c = document.getElementById('dpi-aemet'), mc = document.getElementById('mc-avisos');
      return { sale: !c.hidden, txt: c.textContent, lineas: [...c.querySelectorAll('.wx-linea-btn')].map(x => x.className + ' | ' + x.textContent),
        ir: (c.querySelector('.dpi-aemet-ir') || {}).textContent || null, panel: mc ? mc.textContent : null, antes: tx('antesTitulo') + ' ›', estado: wxEstado };
    });
    const traer = async f => { servir = f; await p.evaluate(() => fetchWxAlerts()); await espera(150); };
    await traer(con([F.naranjaCosta]));
    const playas = await planear(p, 'halfday', ['playa'], 'sur', 'coche');
    const sur = await leer();
    ok(sur.sale && sur.lineas.length === 1 && /wx-naranja/.test(sur.lineas[0]) && sur.ir === sur.antes && sur.txt === sur.panel + sur.antes,
      'un costero naranja en el sur y playas del sur: el aviso, igual que en el panel del tiempo (linea y pie), y «' + sur.antes + '»', sur);
    const idiomas = await p.evaluate(async L => {
      const mal = [];
      for (const l of L) {
        setLang(l); await new Promise(r => setTimeout(r, 80));
        const c = document.getElementById('dpi-aemet'), mc = document.getElementById('mc-avisos'), antes = tx('antesTitulo') + ' ›';
        if (c.hidden || !c.querySelector('.wx-linea-btn') || c.textContent !== mc.textContent + antes) mal.push(l + ': ' + c.textContent + ' | ' + mc.textContent);
      }
      setLang('es');
      return mal;
    }, IDIOMAS);
    ok(idiomas.length === 0, 'en los once idiomas, lo mismo que el panel', idiomas);
    // tocar el aviso, y «Antes de salir ›»: esa pantalla, en «Hoy»
    for (const [que, sel] of [['el aviso', '#dpi-aemet .wx-linea-btn'], ['«Antes de salir ›»', '#dpi-aemet .dpi-aemet-ir']]) {
      await toca(p, sel);
      await p.waitForFunction(() => { const a = document.getElementById('antes-panel'), h = document.getElementById('antes-pest-hoy');
        return a && !a.hidden && h && h.getAttribute('aria-selected') === 'true'; }, null, { timeout: 8000 }).catch(() => {});
      const a = await p.evaluate(() => { const a = document.getElementById('antes-panel'), h = document.getElementById('antes-pest-hoy');
        return { abierta: !!a && !a.hidden, hoy: !!h && h.getAttribute('aria-selected') === 'true' }; });
      ok(a.abierta && a.hoy, 'tocar ' + que + ' abre «Antes de salir», en «Hoy»', a);
      await p.evaluate(() => { if (window.TG_ANTES) window.TG_ANTES.cerrar(); });
      await espera(300);
    }
    // un itinerario en Las Cañadas, lejos de esa costa: no sale
    const canadas = ['roques-garcia', 'mirador-la-ruleta', 'llano-ucanca'];
    const lejos = await p.evaluate(ids => {
      dpiRenderResult(ids.map(id => places.find(x => x.id === id)));
      const a = wxVigentes()[0], cs = a.zonas[0].poligonos.map(wxLeerContorno);
      return { km: dpCurrentStops.map(x => Math.round(Math.min(...cs.map(c => wxKmAlBorde(c, x.lat, x.lng))) * 10) / 10), sale: !document.getElementById('dpi-aemet').hidden };
    }, canadas);
    ok(lejos.km.length === 3 && lejos.km.every(k => k > 2) && !lejos.sale, `en Las Cañadas (a ${lejos.km.join(', ')} km de esa costa): no sale`, lejos);
    // uno que llega sin contorno cuenta para todas las paradas, como en el panel del mar
    await traer(con([F.amarillo]));
    const sinContorno = await leer();
    ok(sinContorno.sale && sinContorno.lineas.length === 1 && /wx-amarillo/.test(sinContorno.lineas[0]), 'uno sin contorno (lluvias, amarillo) cuenta tambien en Las Cañadas', sinContorno);
    /* mañana, caducado, ninguno: nada. Con las playas del sur, que el costero toca: con las de Las Cañadas no saldria
       por la zona, no por el dia (asi lo hacia la primera version de esta prueba, y no veia que se quitara «hoy»). */
    for (const [que, f] of [['el costero, de mañana', F.deManana], ['uno caducado', F.caducado], ['ninguno', F.sinAvisos]]) {
      await traer(f);
      const r = Object.assign(await p.evaluate(ids => {
        dpiRenderResult(ids.map(id => places.find(x => x.id === id)));
        return { toca: wxVigentes().some(a => dpCurrentStops.some(q => wxAvisoEn(a, q.lat, q.lng))) };
      }, playas), await leer());
      ok(!r.sale && !r.txt && r.estado === 'ok' && (que !== 'el costero, de mañana' || r.toca),
        'con ' + que + ': no sale nada' + (que === 'el costero, de mañana' ? ' (toca las playas del itinerario: no sale por ser de mañana)' : ''), r);
    }
    // el costero de mañana sale en el panel con su hora, y aqui no: comprobado arriba; ahora el fichero viejo
    await traer(F.viejo);
    const viejo = await leer();
    const dice = await p.evaluate(() => tx('wxSinComprobar', { h: wxDesdeCuando(wxDatos.consultado) }) + ' ' + tx('wxVerAemet'));
    ok(viejo.sale && viejo.estado === 'viejo' && viejo.txt === dice && !viejo.ir, 'con el fichero de hace siete horas: «' + dice + '», sin mas', viejo);
    await ctx.close();
    // sin fichero
    const s = await abrir({ nombre: 'aemet sin fichero', avisos: () => 404 });
    await s.p.waitForFunction(() => wxEstado !== 'cargando', null, { timeout: 15000 }).catch(() => {});
    await planear(s.p, 'morning', ['cultura'], 'norte', 'coche');
    const sin = await s.p.evaluate(() => { const c = document.getElementById('dpi-aemet');
      return { sale: !c.hidden, txt: c.textContent, estado: wxEstado, dice: '⚠️ ' + tx('wxNoDisponible') + ' ' + tx('wxVerAemet'), enlace: (c.querySelector('a') || {}).href || null }; });
    ok(sin.sale && sin.estado === 'error' && sin.txt === sin.dice && /^https:\/\/www\.aemet\.es\//.test(sin.enlace || ''), 'sin el fichero: «' + sin.dice + '», con el enlace a aemet.es', sin);
    await s.ctx.close();
    // el fichero llega despues del itinerario
    let soltar;
    const llega = new Promise(r => { soltar = r; });
    const t = await abrir({ nombre: 'aemet tarde', avisos: async () => { await llega; return con([F.naranjaCosta]); } });
    const antesDe = await t.p.evaluate(() => {
      if (!routePanelOpen) toggleRoutePanel(); switchRouteTab('planner');
      window.__sem.v = 42; dpiReset(); dpiTime = 'halfday'; dpiSelectedZones = ['playa']; dpiZone = 'playa'; dpiZona = 'sur'; dpiTransport = 'coche'; dpiGenerate();
      return { estado: wxEstado, sale: !document.getElementById('dpi-aemet').hidden, n: dpCurrentStops.length };
    });
    soltar();
    await t.p.waitForFunction(() => wxEstado !== 'cargando', null, { timeout: 15000 }).catch(() => {});
    await espera(200);
    const despues = await t.p.evaluate(() => ({ estado: wxEstado, sale: !document.getElementById('dpi-aemet').hidden, lineas: document.querySelectorAll('#dpi-aemet .wx-linea-btn').length }));
    ok(antesDe.estado === 'cargando' && !antesDe.sale && antesDe.n > 0 && despues.estado === 'ok' && despues.sale && despues.lineas === 1,
      'si el fichero llega despues del itinerario, el aviso sale al llegar', { antesDe, despues });
    await t.ctx.close();
  });

  ok(errores.length === 0, 'ningun error de pagina', errores);
  await navegador.close();
  console.log('\n' + bien + ' bien, ' + malos + ' mal');
  process.exit(malos ? 1 : 0);
})().catch(async e => { console.error('ERROR', e); try { await navegador.close(); } catch (_) {} process.exit(2); });
