#!/usr/bin/env node
/* El cartel de «sin conexión» no tapa nada (nota 155, 25-12-2026).
 *
 * Esta fijo arriba, por encima de todo. La barra de siempre ya bajaba lo que mide, pero no los paneles a pantalla completa: sin
 * red, la ✕ del SOS y la de «Antes de salir» quedaban debajo, y con los modos puestos, tambien el SOS y las pildoras de arriba. Y en un movil con la
 * hora encima de la pagina (iPhone con la app instalada), el cartel mismo quedaba debajo de la hora. Ahora todo lo que llega arriba usa --tg-arriba:
 * lo que ocupa la barra del telefono o el cartel, lo que sea mayor.
 *
 *   1. en el movil y en pantalla grande, y en el movil con cada modo: se abre cada pantalla sin conexion y se mira que ningun boton ni enlace a la
 *      vista tenga encima el cartel;
 *   2. con la hora del telefono encima (59 px, un iPhone con isla), el texto del cartel queda debajo de ella, y lo demas, debajo del cartel;
 *   3. al volver la conexion, la barra vuelve a su sitio.
 *
 *     node tools/probar_cartel.js PUERTO      (con la app servida en ese puerto, como en tools/auditar.sh) */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2] || '8766', APP = 'http://127.0.0.1:' + PUERTO + '/index.html';
let bien = 0, malos = 0; const errores = [];
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)).slice(0, 700) : '')); }
};
/* pantalla: [como se abre, que tiene que estar a la vista, y que con un modo puesto si es otra cosa (notas 157, 162 y 163)] */
const PANTALLAS = {
  inicio: ['', 'body'],
  mar: ["document.getElementById('mar-btn').click()", '#mar-panel', '#mo-hoy.open .v-mar'],
  tiempo: ["document.getElementById('mc-btn').click()", '#mc-panel', '#mo-hoy.open .v-tiempo'],
  fiestas: ["document.getElementById('fi-btn').click()", '#fi-panel', '#mo-hoy.open .v-fiestas'],
  filtros: ['toggleCategorySheet()', '#cat-sheet'],
  rutas: ['openRoutePanel()', '#route-panel'],
  guaguas: ['toggleBusPanel()', '#bus-panel'],
  asistente: ['openChatPanel()', '#chat-panel'],
  sos: ['abrirSOS()', '#sos-panel, .sos-panel, [id^="sos"]', '#mo-hoy.open .v-sos'],
  /* las capas a pantalla entera del SOS de los modos: en el monte, sin conexion, es donde mas falta hacen (nota 162) */
  ritmo: ["TG_MODOS.hoy.abrir('guia', { id: 'auxilios' }); setTimeout(() => TG_MODOS.sos.ritmo(), 500)", null, '.ms-capa.ms-rit'],
  senal: ["TG_MODOS.hoy.abrir('senales'); setTimeout(() => document.querySelector('#mo-hoy [data-op=\"empieza\"]').click(), 500)", null, '.ms-capa.ms-luz'],
  frase: ["TG_MODOS.hoy.abrir('pedir'); setTimeout(() => document.querySelector('#mo-hoy [data-op=\"grande\"]').click(), 500)", null, '.ms-capa.ms-gra'],
  antes: ["abrirAntes({ pest: 'hoy' })", '#antes-panel, [id^="antes"]', '#mo-hoy.open .v-antes'],
  coche: ['abrirCoche()', '[id*="coche"]', '#mo-hoy.open .v-coche'],
  perfil: ['abrirPerfil()', '#perfil-panel', '#mo-hoy.open .v-viaje'],
  pase: ['abrirPase()', '[id*="pase"]', '#mo-hoy.open .v-pase'],
  /* la barra de la ruta en marcha, encima de la de abajo: en el Teide no hay cobertura (nota 163) */
  marcha: ["TG_PASE_CARGAR().then(() => { TG_PASE.motor.empezar(TG_PASE.motor.ruta('teide'), 1); TG_MODOS.hoy.abrir('marcha'); })", null, '#mo-hoy.open .v-marcha'],
  cielo: ["document.getElementById('cielo-btn').click()", '#cielo-panel', '#mo-hoy.open .v-cielo'],
  cielo_carta: ["TG_MODOS.cielo.abrir('cicarta')", null, '#mo-hoy.open .v-cicarta .mn-car'],      // arriba no hay cobertura: es donde mas se ve (nota 174)
  /* con un modo puesto, «Su cuerpo» se abre por su portada, y dentro es la pantalla de siempre con la cabecera del modo (nota 168) */
  cuerpo: ['abrirCuerpo()', '[id*="cuerpo"]', '#mo-hoy.open .v-cuerpo'],
  cuerpo_dentro: ["TG_MODOS.cuerpo.ira('grupos')", null, '#cuerpo-panel #mb-cab'],
  cuenta: ['openAuthModal()', '.auth-modal-backdrop', '#mo-hoy.open .v-entrar'],
};
const SIN_RED = () => { Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => false }); window.dispatchEvent(new Event('offline')); };
/* los botones y enlaces a la vista que el cartel tapa: en su centro, lo que se tocaria es el cartel */
const TAPADOS = () => {
  const c = document.getElementById('offline-banner'), b = c.getBoundingClientRect(), mal = []; let n = 0;
  if (!c.classList.contains('visible') || b.height < 10) return { cartel: 0, n: 0, mal: ['no sale el cartel'] };
  document.querySelectorAll('button, a[href], [role="button"], input, select').forEach(e => {
    const q = e.getBoundingClientRect(); if (q.width < 4 || q.height < 4 || q.bottom < 2 || q.top > b.bottom + 60 || q.right < 2 || q.left > innerWidth - 2 || c.contains(e)) return;
    const s = getComputedStyle(e); if (s.visibility === 'hidden' || s.pointerEvents === 'none' || +s.opacity === 0) return; n++;
    const x = Math.min(innerWidth - 2, Math.max(2, q.left + q.width / 2)), hay = [0.2, 0.5, 0.8].some(f => { const y = q.top + q.height * f; if (y < 1 || y > b.bottom) return false; const t = document.elementFromPoint(x, y); return t && c.contains(t); });
    if (!hay) return;
    /* lo que ya estaba debajo de otro panel no cuenta: se quita el cartel un momento y se mira si se tocaria */
    c.style.pointerEvents = 'none'; const v = c.style.visibility; c.style.visibility = 'hidden'; const t = document.elementFromPoint(x, Math.max(1, q.top + q.height / 2)); c.style.visibility = v; c.style.pointerEvents = '';
    if (t && (t === e || e.contains(t))) mal.push((e.id || e.className || e.tagName).toString().slice(0, 40) + ' «' + (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 24) + '»');
  });
  return { cartel: Math.round(b.height), n, mal };
};

(async () => {
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-proxy-server', '--use-angle=swiftshader'] });
  const contexto = async (w, h) => { const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 768, hasTouch: w < 768, serviceWorkers: 'block' }); await ctx.route('**/*', r => (r.request().url().startsWith('http://127.0.0.1:' + PUERTO + '/') ? r.continue() : r.abort())); return ctx; };
  const abrir = async (ctx, modo) => {
    const p = await ctx.newPage(); p.on('pageerror', e => errores.push((modo || 'sin modo') + ': ' + String(e && e.stack || e).slice(0, 200)));
    await p.addInitScript(m => { localStorage.clear(); localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tg_lang', 'es'); localStorage.setItem('tgo_cielo_guia', '1'); if (m) { localStorage.setItem('tenerife.modos', '1'); localStorage.setItem('tenerife.modo', JSON.stringify({ v: 1, m })); } }, modo);
    await p.goto(APP, { waitUntil: 'load' }); if (modo) { await p.waitForFunction(() => window.TG_MODOS && TG_MODOS.modo(), null, { timeout: 30000 }); await p.waitForFunction(() => TG_MODOS.dia && TG_MODOS.hoy && TG_MODOS.sos && TG_MODOS.viaje && TG_MODOS.cuenta && TG_MODOS.cuerpo && TG_MODOS.cielo, null, { timeout: 12000 }).catch(() => {}); }
    await p.waitForTimeout(500); await p.evaluate(() => { const x = document.getElementById('v19-welcome-start'); if (x) x.click(); }); await p.waitForTimeout(900); return p;
  };

  console.log('\n1. Cada pantalla, sin conexion');
  for (const [que, w, h, modo] of [['en el movil', 390, 844, null], ['en pantalla grande', 1280, 800, null], ['en Modo aventura', 390, 844, 'aventura'], ['en Oro volcánico', 390, 844, 'oro'], ['en Jérôme le guía', 390, 844, 'jerome']]) {
    const cola = Object.keys(PANTALLAS).filter(k => modo || PANTALLAS[k][1]), cuantas = cola.length, mal = []; let n = 0, alto = 0;
    await Promise.all([0, 1, 2].map(async () => {
      const ctx = await contexto(w, h);
      while (cola.length) {
        const id = cola.shift(), [hace, deSiempre, conModo] = PANTALLAS[id], ve = modo && conModo || deSiempre, p = await abrir(ctx, modo); await p.evaluate(SIN_RED); await p.waitForTimeout(350);
        try { if (hace) await p.evaluate(hace); } catch (e) { mal.push(id + ': no se abre (' + String(e).slice(0, 80) + ')'); }
        await p.waitForTimeout(id.startsWith('cuerpo') || id.startsWith('cielo') || id === 'perfil' ? 3600 : 1700);
        if (!await p.evaluate(q => [...document.querySelectorAll(q)].some(e => e.getClientRects().length > 0), ve)) mal.push(id + ': no esta a la vista');
        const r = await p.evaluate(TAPADOS); n += r.n; alto = Math.max(alto, r.cartel); r.mal.forEach(x => mal.push(id + ': ' + x)); await p.close();
      }
      await ctx.close();
    }));
    ok(!mal.length && n > 20, que + ': ' + cuantas + ' pantallas y ' + n + ' botones cerca de arriba, ninguno debajo del cartel (' + alto + ' px)', mal.slice(0, 8));
  }

  console.log('\n2. Con la hora del telefono encima, y al volver la conexion');
  for (const modo of [null, 'oro']) {
    const ctx = await contexto(390, 844), p = await abrir(ctx, modo), cdp = await ctx.newCDPSession(p);
    const siHay = await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 59, topMax: 59, bottom: 34, bottomMax: 34 } }).then(() => true, () => false); await p.waitForTimeout(300);
    /* lo primero de la barra que se puede tocar */
    const arriba = () => p.evaluate(() => ({ barra: Math.min(...[...document.querySelectorAll('button, a[href]')].filter(e => { const q = e.getBoundingClientRect(), s = getComputedStyle(e); return q.width > 20 && q.height > 20 && q.bottom > 4 && s.visibility !== 'hidden' && +s.opacity > 0 && !e.closest('#offline-banner') && (t => t && (t === e || e.contains(t)))(document.elementFromPoint(q.left + q.width / 2, Math.max(1, q.top + q.height / 2))); }).map(e => e.getBoundingClientRect().top)) }));
    const antes = await arriba(); await p.evaluate(SIN_RED); await p.waitForTimeout(500);
    const r = await p.evaluate(() => { const c = document.getElementById('offline-banner'), g = document.createRange(); g.selectNodeContents(c); return { texto: g.getBoundingClientRect().top, alto: c.getBoundingClientRect().bottom }; }), con = await arriba(), t = await p.evaluate(TAPADOS);
    if (siHay) ok(r.texto >= 58 && !t.mal.length && con.barra >= r.alto - 1, (modo || 'sin modo') + ': el cartel, debajo de la hora; y la barra, debajo del cartel', { r, con, t });
    await p.evaluate(() => { Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => true }); window.dispatchEvent(new Event('online')); }); await p.waitForTimeout(4200);
    const d = await arriba(), ac = await p.evaluate(() => ({ v: document.getElementById('offline-banner').classList.contains('visible'), a: getComputedStyle(document.documentElement).getPropertyValue('--ac-cartel').trim() }));
    ok(!ac.v && ac.a === '0px' && Math.abs(d.barra - antes.barra) < 4, (modo || 'sin modo') + ': al volver la conexion, todo a su sitio', { antes, d, ac }); await ctx.close();
  }
  ok(!errores.length, 'cero errores de pagina', [...new Set(errores)].slice(0, 4));
  await b.close(); console.log('\n' + bien + ' bien, ' + malos + ' mal'); process.exit(malos ? 1 : 0);
})().catch(e => { console.log('  MAL la prueba se ha parado: ' + (e && e.stack || e)); process.exit(1); });
