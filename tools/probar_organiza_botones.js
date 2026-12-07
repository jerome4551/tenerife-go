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
 *   4. «🔄 Otro» sin otro (Museos en el Sur por la mañana: son dos): el boton dice «😅 Sin más opciones» un momento y
 *      vuelve a «🔄 Otro»; las paradas no cambian. En los once idiomas, con su fila.
 *   5. Con dos y con tres tipos elegidos, al cambiar de idioma el boton dice los tipos, en los once idiomas; con uno,
 *      «Crear itinerario →».
 *   6. Teclado y lector de pantalla: cada tarjeta de los cuatro pasos es un boton (rol y foco; su icono, escondido al
 *      lector), y las de los tipos dicen si estan elegidas (aria-pressed), tambien con «Sorpréndeme», al volver atras,
 *      al empezar de nuevo y al cambiar de idioma; los cuatro pasos y el itinerario, solo con Intro y Espacio; cada
 *      accion de una parada es un boton, la ✕ se llama «Quitar del itinerario» en su idioma; «🔄 Otro» y «✕» con el
 *      teclado dejan el foco en la parada.
 *   7. El italiano de «Sorpréndeme»: «Un po’ di tutto».
 *   Y ningun error de pagina.
 *
 *     node tools/probar_organiza_botones.js PUERTO      (con la app servida en ese puerto, como en tools/auditar.sh) */
'use strict';
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2] || '8766';
const ORIGEN = 'http://127.0.0.1:' + PUERTO;
const APP = ORIGEN + '/index.html';
const IDIOMAS = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];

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
/* Una pagina: op.ancho, op.alto, op.dentro (con la sesion iniciada), op.raton (un escritorio: raton y sin dedo).
   Lo de fuera no sale; Supabase se contesta aqui y se apunta lo que se le manda a favorites. */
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
  await p.addInitScript(s => {
    try {
      localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tenerife.welcome.seen', '1'); localStorage.setItem('tg_lang', 'es');
      localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() }));
      if (s) localStorage.setItem('tenerife-go-auth', s);
    } catch (e) {}
  }, op.dentro ? JSON.stringify(sesion()) : null);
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
  navegador = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });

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
        dpiSwapOne(0);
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

  ok(errores.length === 0, 'ningun error de pagina', errores);
  await navegador.close();
  console.log('\n' + bien + ' bien, ' + malos + ' mal');
  process.exit(malos ? 1 : 0);
})().catch(async e => { console.error('ERROR', e); try { await navegador.close(); } catch (_) {} process.exit(2); });
