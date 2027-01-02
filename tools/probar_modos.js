#!/usr/bin/env node
/* Los tres modos (nota 154, 24-12-2026): modulos/modos.js, modulos/modos.css y el interruptor de index.html.
 *
 * El contrato de la V9 (Claude/01_Integracion_y_pruebas_V9.md) es que cambiar de modo cambia el aspecto y nada mas. Aqui se mira:
 *   1. el interruptor: apagado, no se pide ni un fichero de los modos y no hay ni un atributo; con #modos se enciende
 *      en ese movil, y con #modos-no se quita;
 *   2. los seis cambios de modo con cosas a medias: una ruta de tres paradas, un filtro, el mapa en su sitio, una
 *      busqueda escrita, los favoritos, una pregunta sin mandar y el idioma. Todo sigue igual y la pagina no se recarga;
 *   3. la previa no guarda; «Cancelar» y Escape devuelven el de antes; «Usar este estilo» guarda; «Deshacer» deshace;
 *      si el movil no deja guardar, se dice y el modo vale hasta cerrar;
 *   4. el camino de «atras»: tarjeta, mapa, Inicio, salir; y los paneles abiertos desde el Inicio vuelven al Inicio, y
 *      los que mueven el mapa acaban en el mapa; y las tres ventanas de los modos (el selector, los creditos de las fotos y
 *      las capas) se cierran con «atras» y con Escape, sin mover lo de debajo, y el foco entra en ellas y vuelve;
 *   5. cinco anchos (320 a 430), once idiomas y tres modos: nada se sale de la pantalla, nada se corta en la barra ni en
 *      las tarjetas, ninguna palabra se parte por la mitad ni se sale de su boton (tampoco en la bienvenida, en el selector
 *      ni en la tarjeta del lugar), y todo lo que se toca mide 44 px o mas;
 *   6. el contraste de los textos de las pantallas nuevas (WCAG AA), en los tres modos;
 *   7. la visita guiada: los pasos señalan un boton que se ve;
 *   8. la hora del Sol de «Hoy en la isla», contra Astronomy Engine (vendor/), los 365 dias: menos de 2 minutos; y la
 *      misma que dicen el panel del tiempo (la puesta) y las playas del mar (la salida), al minuto, uno de cada cinco dias del año;
 *   9. los textos, en los once idiomas; y cero errores de pagina;
 *  10. que nadie los encienda para todos sin meterlos antes en el precache (sw.js).
 *  11. lo que la V9 pide que no se toque: con el video de la «Flexion diamante» a camara lenta y en pausa, y despues en
 *      marcha, los seis cambios no quitan, mueven ni repintan un solo nodo de fuera de los modos, no vuelven a pedir la
 *      ubicacion ni tocan la voz; un enlace a un lugar (#lugar=) acaba en su tarjeta en los tres modos; y un modo
 *      guardado que no existe no entra en la pagina.
 *  13. en pantalla grande (tableta y ordenador): el boton «Modo» en la barra, la muestra de cada estilo y el contraste;
 *  12. el dia que se enciendan para todos: quien llega nuevo elige en la bienvenida; a quien ya usaba la app se le propone elegir
 *      al entrar, sin guardar ninguno por el (nota 155).
 *
 *     node tools/probar_modos.js PUERTO [rapido]      (con la app servida en ese puerto, como en tools/auditar.sh) */
'use strict';
const path = require('path');
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2] || '8766', RAPIDO = process.argv[3] === 'rapido';
const APP = 'http://127.0.0.1:' + PUERTO + '/index.html';
const MODOS = ['aventura', 'oro', 'jerome'], IDIOMAS = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
let bien = 0, malos = 0; const errores = [];
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)).slice(0, 400) : '')); }
};
const espera = (p, ms) => p.waitForTimeout(ms);

(async () => {
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-proxy-server'] });
  async function contexto(w, h) {
    const ctx = await b.newContext({ viewport: { width: w || 390, height: h || 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block', geolocation: { latitude: 28.4682, longitude: -16.2546, accuracy: 20 }, permissions: ['geolocation'] });
    await ctx.route('**/*', r => (r.request().url().startsWith('http://127.0.0.1:' + PUERTO + '/') ? r.continue() : r.abort()));
    return ctx;
  }
  async function abrir(ctx, m, lg, opc) {
    opc = opc || {};
    const p = await ctx.newPage(); p.pedidos = [];
    p.on('pageerror', e => errores.push((m || 'sin modo') + ': ' + String(e).slice(0, 160)));
    p.on('request', r => p.pedidos.push(r.url()));
    await p.addInitScript(([m, l, nada]) => {
      if (location.protocol === 'about:' || sessionStorage.getItem('puesto')) return; sessionStorage.setItem('puesto', '1');
      localStorage.clear(); localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tg_lang', l); localStorage.setItem('tgo_cielo_guia', '1');
      if (m) { localStorage.setItem('tenerife.modos', '1'); if (!nada) localStorage.setItem('tenerife.modo', JSON.stringify({ v: 1, m: m })); }
    }, [m, lg || 'es', opc.sinGuardar]);
    await p.goto(APP + (opc.hash || ''), { waitUntil: 'load' });
    if (m || opc.hash === '#modos') await p.waitForFunction(() => window.TG_MODOS && TG_MODOS.modo());
    await espera(p, 350);
    if (!opc.bienvenida) { await p.tap('#v19-welcome-start'); await espera(p, 750); }
    return p;
  }
  const est = p => p.evaluate(() => TG_MODOS.estado());

  console.log('\n1. El interruptor');
  {
    const ctx = await contexto(); let p = await abrir(ctx, null, 'es');
    ok(!p.pedidos.some(u => /\/modulos\/modos/.test(u)), 'apagado: no se pide ningun fichero de los modos', p.pedidos.filter(u => /modos/.test(u)));
    ok(await p.evaluate(() => !document.documentElement.hasAttribute('data-modo') && !document.documentElement.hasAttribute('data-vista') && !window.TG_MODOS && !document.querySelector('.mo-capa')), 'apagado: ni un atributo ni una capa');
    ok(await p.evaluate(() => getComputedStyle(document.querySelector('.topbar')).display !== 'none' && document.querySelectorAll('.v19-nav-item').length === 7), 'apagado: la barra de arriba y la de abajo, las de siempre');
    await p.close(); p = await abrir(ctx, null, 'es', { hash: '#modos' });
    ok(await p.evaluate(() => TG_MODOS.modo() === 'aventura' && localStorage.getItem('tenerife.modos') === '1'), '#modos lo enciende en ese movil, con «Modo aventura» de entrada');
    await p.goto('about:blank'); await p.goto(APP + '#modos-no', { waitUntil: 'load' }); await espera(p, 300);
    ok(await p.evaluate(() => !document.documentElement.hasAttribute('data-modo') && !localStorage.getItem('tenerife.modos') && !localStorage.getItem('tenerife.modo')), '#modos-no lo quita y no deja nada guardado');
    await ctx.close();
  }

  console.log('\n2. Los seis cambios, con cosas a medias');
  const foto = p => p.evaluate(() => ({
    ruta: (typeof dayTripStops !== 'undefined' ? dayTripStops : []).map(x => x.id || x).join(), filtro: Array.from(selectedCategories).join(), zoom: map.getZoom(), centro: map.getCenter().toString(),
    busca: document.getElementById('search-input').value, q: searchQuery, fav: Array.from(favorites).sort().join(), chat: (document.querySelector('.chat-input') || {}).value, lg: currentLang, marca: window.__sigueAqui, rutas: document.getElementById('route-panel').classList.contains('open')
  }));
  {
    const ctx = await contexto(), p = await abrir(ctx, 'aventura', 'fr');
    await p.evaluate(() => {
      window.__sigueAqui = 'si'; ['teide', 'masca', 'el-medano'].forEach(i => toggleDayTripStop(i)); ['teide', 'teresitas'].forEach(i => favorites.add(i)); saveFavorites();
      selectCategory('playa'); TG_MODOS.ir('mapa'); map.setView([28.05, -16.7], 11, { animate: false });
      const s = document.getElementById('search-input'); s.value = 'médano'; s.dispatchEvent(new Event('input', { bubbles: true }));
      const c = document.querySelector('.chat-input'); if (c) c.value = 'Où se baigner ?';
    });
    await espera(p, 900); const antes = await foto(p);
    ok(antes.ruta.split(',').length === 3 && antes.fav.split(',').length === 2 && antes.filtro === 'playa' && !!antes.busca, 'la app, a medias: tres paradas, dos favoritos, un filtro y una busqueda', antes);
    for (const [de, a] of [['aventura', 'oro'], ['oro', 'jerome'], ['jerome', 'aventura'], ['aventura', 'jerome'], ['jerome', 'oro'], ['oro', 'aventura']]) {
      await p.evaluate(() => TG_MODOS.elegir()); await espera(p, 330);
      await p.tap('.mo-op[data-m="' + a + '"]'); await espera(p, 120); await p.tap('.mo-si'); await espera(p, 260);
      const e = await est(p), ahora = await foto(p);
      ok(e.modo === a && e.guardado === a && e.vista === 'mapa' && JSON.stringify(ahora) === JSON.stringify(antes), de + ' → ' + a + ': guardado, en la misma vista y sin perder nada', { e: e, distinto: Object.keys(antes).filter(k => antes[k] !== ahora[k]).map(k => [k, antes[k], ahora[k]]) });
    }
    await p.evaluate(() => { toggleRoutePanel(); }); await espera(p, 400); await p.evaluate(() => TG_MODOS.aplicar('jerome')); await espera(p, 200);
    ok(await p.evaluate(() => document.getElementById('route-panel').classList.contains('open')), 'con «Mi día» abierto, sigue abierto al cambiar');
    await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => window.TG_MODOS && TG_MODOS.modo()); await espera(p, 300);
    ok((await est(p)).modo === 'jerome' && await p.evaluate(() => favorites.size === 2 && currentLang === 'fr'), 'al volver a abrir la app: el modo, los favoritos y el idioma');
    await ctx.close();
  }

  console.log('\n3. Previa, cancelar, usar, deshacer y no poder guardar');
  {
    const ctx = await contexto(), p = await abrir(ctx, 'oro');
    await p.tap('.mo-modo'); await espera(p, 330); await p.tap('.mo-op[data-m="jerome"]'); await espera(p, 120); let e = await est(p);
    ok(e.modo === 'jerome' && e.guardado === 'oro' && e.eligiendo, 'tocar uno lo pone delante, sin guardarlo', e);
    await p.tap('.mo-elegir .mo-no'); await espera(p, 120); e = await est(p); ok(e.modo === 'oro' && e.guardado === 'oro' && !e.eligiendo, '«Cancelar» devuelve el de antes', e);
    await p.tap('.mo-modo'); await espera(p, 330); await p.tap('.mo-op[data-m="aventura"]'); await espera(p, 120); await p.keyboard.press('Escape'); await espera(p, 150); e = await est(p); ok(e.modo === 'oro' && !e.eligiendo, 'Escape, lo mismo', e);
    await p.tap('.mo-modo'); await espera(p, 330); await p.tap('.mo-op[data-m="aventura"]'); await espera(p, 120); await p.tap('.mo-si'); await espera(p, 250); e = await est(p); ok(e.modo === 'aventura' && e.guardado === 'aventura', '«Usar este estilo» lo guarda', e);
    await p.tap('.mo-aviso button'); await espera(p, 200); e = await est(p); ok(e.modo === 'oro' && e.guardado === 'oro', '«Deshacer» vuelve al de antes', e);
    await p.evaluate(() => { Storage.prototype.setItem = function () { throw new DOMException('lleno', 'QuotaExceededError'); }; });
    await p.tap('.mo-modo'); await espera(p, 330); await p.tap('.mo-op[data-m="jerome"]'); await espera(p, 120); await p.tap('.mo-si'); await espera(p, 250); e = await est(p);
    ok(e.modo === 'jerome' && await p.evaluate(() => document.querySelector('.mo-aviso.ab').textContent.indexOf(TG_MODOS.filas.modoNoGuardado.es) === 0), 'sin sitio para guardar: el modo se queda puesto y se dice', e);
    await ctx.close();
  }

  console.log('\n4. El camino de «atrás» y los paneles');
  {
    const ctx = await contexto(), p = await abrir(ctx, 'jerome'); await p.waitForFunction(() => TG_MODOS.hoy, null, { timeout: 45000 });
    /* el boton del movil: goBack y no history.back(), que index.html toma por el «atras» de un modulo */
    const atras = async () => { await p.goBack({ timeout: 2500 }).catch(() => {}); await espera(p, 480); };
    await p.tap('#mo-nav-mapa'); await espera(p, 400); await p.evaluate(() => { setStyle('isla'); TG_MODOS.abrirLugar('teresitas'); }); await p.waitForFunction(() => TG_MODOS.estado().ficha === 'teresitas', null, { timeout: 8000 }); await espera(p, 500);
    ok(await p.evaluate(() => { const f = document.querySelector('.mo-ficha'), r = f.getBoundingClientRect(); return r.top < innerHeight - 150 && !!f.querySelector('[data-action="fav"]') && !!f.querySelector('.popup-visit-btn') && !!f.querySelector('.popup-sea-toggle'); }), 'la tarjeta del lugar lleva los botones del globo, tambien los que ponen los modulos');
    await p.evaluate(() => document.querySelector('.mo-ficha [data-action="fav"]').click()); await espera(p, 500);
    ok(await p.evaluate(() => favorites.has('teresitas') && TG_MODOS.estado().ficha === 'teresitas'), 'guardar en favoritos desde la tarjeta, y sigue abierta');
    await p.evaluate(() => document.querySelector('.mo-ficha .mo-dia').click()); await espera(p, 250);
    ok(await p.evaluate(() => dayTripStops.join() === 'teresitas' && document.querySelector('.mo-ficha .mo-dia').getAttribute('aria-pressed') === 'true'), '«Añadir a mi día», desde la propia tarjeta');
    { const hay = () => p.evaluate(() => !!document.querySelector('.mo-aviso.ab')), uno = await hay(); await p.evaluate(() => TG_MODOS.ir('mas')); const dos = await hay(); await p.evaluate(() => TG_MODOS.abrirLugar('teresitas')); await p.waitForFunction(() => TG_MODOS.estado().ficha === 'teresitas'); await espera(p, 500); ok(uno && !dos, 'el aviso se dice, y se va al cambiar de vista', [uno, dos]); }
    await atras(); let e = await est(p); ok(!e.ficha && e.vista === 'mapa', '«atras» cierra la tarjeta y deja el mapa', e);
    await atras(); e = await est(p); ok(e.vista === 'inicio', 'otro «atras», al Inicio', e);
    ok(await p.evaluate(() => { const c = document.querySelector('#mo-inicio .mo-ch.mio'); return !!c && /· 1/.test(c.textContent); }), 'el Inicio enseña lo que se dejo a medias: el dia, con su parada');
    const sos = () => p.evaluate(() => { const v = Array.from(document.querySelectorAll('.mo-sos, .mo-sosm')).filter(e => { const r = e.getBoundingClientRect(); if (!r.width || getComputedStyle(e).display === 'none') return false; const q = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!q && (q === e || e.contains(q)); }).map(e => e.getBoundingClientRect()); return v.length === 1 && v[0].width >= 44 && v[0].height >= 44 && v[0].right > innerWidth - 24 && v[0].top < 40; });
    const conSos = []; for (const v of ['inicio', 'mapa', 'mas', 'favoritos']) { await p.evaluate(x => TG_MODOS.ir(x), v); await espera(p, 200); if (await sos()) conSos.push(v); }
    for (const [n, f, c] of [['guaguas', () => toggleBusPanel(), () => closeBusPanel()], ['mi día', () => openRoutePanel(), () => closeRoutePanel()], ['mar', () => document.getElementById('mar-btn').click(), () => TG_MODOS.hoy.cerrar()], ['tiempo', () => document.getElementById('mc-btn').click(), () => TG_MODOS.hoy.cerrar()], ['fiestas', () => document.getElementById('fi-btn').click(), () => TG_MODOS.hoy.cerrar()], ['avisos', () => { document.getElementById('wx-panel').style.display = 'block'; }, () => TG_MODOS.hoy.cerrar()]]) { await p.evaluate(f); await espera(p, 380); if (await sos()) conSos.push(n); await p.evaluate(c); await espera(p, 380); }
    ok(conSos.length === 10, 'el SOS, a un toque y en el mismo sitio en las diez pantallas', conSos); await p.evaluate(() => TG_MODOS.ir('inicio')); await espera(p, 350);
    for (const [n, f, abierto] of [['las guaguas', () => toggleBusPanel(), () => document.getElementById('bus-panel').classList.contains('open')], ['«Mi día»', () => document.getElementById('v19-nav-routes').click(), () => document.getElementById('route-panel').classList.contains('open')], ['el mar', () => document.getElementById('mar-btn').click(), () => TG_MODOS.hoy.paginas().join() === 'mar'], ['las fiestas', () => document.getElementById('fi-btn').click(), () => TG_MODOS.hoy.paginas().join() === 'fiestas']]) {
      await p.evaluate(f); await espera(p, 450); const si = await p.evaluate(abierto); await atras(); e = await est(p); ok(si && !await p.evaluate(abierto) && e.vista === 'inicio', n + ' desde el Inicio: se abre, «atras» lo cierra y vuelve al Inicio', e);
    }
    await p.evaluate(() => { toggleBusPanel(); }); await espera(p, 300); await p.evaluate(() => { map.fitBounds([[28.4, -16.4], [28.5, -16.2]]); }); await espera(p, 200); e = await est(p); ok(e.vista === 'inicio' && e.panel, 'algo mueve el mapa con un panel delante: el panel no se quita', e);
    await p.evaluate(() => closeBusPanel()); await espera(p, 450); e = await est(p); ok(e.vista === 'mapa', '…y al cerrarlo, a la vista el mapa', e);
    for (const [n, v, boton] of [['el selector', 'mas', () => TG_MODOS.elegir()], ['los créditos de las fotos', 'mas', '.mo-legal > button:last-child'], ['las capas', 'mapa', '.mo-mapa-lado .mo-cps']]) {
      const abre = async () => { await p.evaluate(v => TG_MODOS.ir(v), v); await espera(p, 350); if (typeof boton === 'string') await p.evaluate(s => { const b = document.querySelector(s); b.focus(); b.click(); }, boton); else await p.evaluate(boton); await espera(p, 350); };
      const mira = () => p.evaluate(s => { const c = document.querySelector('.mo-elegir.ab'), f = document.activeElement; return { abierta: !!c, foco: c ? c.contains(f) : !s || f === document.querySelector(s), vista: TG_MODOS.vista(), modo: TG_MODOS.modo(), de: document.querySelectorAll('.mo-elegir').length }; }, typeof boton === 'string' ? boton : null);
      const malas = [];
      for (const [q, cierra] of [['atrás', atras], ['Escape', async () => { await p.keyboard.press('Escape'); await espera(p, 350); }]]) {
        await abre(); const uno = await mira(); if (n === 'el selector') { await p.evaluate(() => document.querySelector('.mo-elegir [data-m="oro"]').click()); await espera(p, 250); } await cierra(); const dos = await mira();
        if (!uno.abierta || uno.de !== 1 || !uno.foco || dos.abierta || !dos.foco || dos.vista !== v || dos.modo !== 'jerome') malas.push([q, uno, dos]);
      }
      await atras(); const casa = await est(p); if (casa.vista !== 'inicio') malas.push(['y otro «atrás», al Inicio', casa]);
      ok(!malas.length, n + ': «atrás» y Escape la cierran, lo de debajo sigue igual y el foco entra y vuelve; otro «atrás», al Inicio', malas);
    }
    await p.tap('#v19-nav-fav'); await espera(p, 250); ok(await p.evaluate(() => document.querySelectorAll('#mo-favoritos .mo-fav').length === 1), 'los favoritos, en lista');
    await p.tap('#mo-favoritos .mo-fav > button:last-child'); await espera(p, 700); e = await est(p); ok(e.vista === 'favoritos' && await p.evaluate(() => favorites.size === 0 && !!document.querySelector('#mo-favoritos .mo-vac')), 'quitar uno desde la lista no se lleva a nadie al mapa', e);
    await p.tap('.mo-aviso button'); await espera(p, 250); ok(await p.evaluate(() => favorites.has('teresitas')), '…y se puede deshacer');
    await p.evaluate(() => { document.getElementById('route-panel').classList.contains('open') || openRoutePanel(); switchRouteTab('ab'); }); await espera(p, 200); await p.evaluate(() => { const o = document.querySelector('#route-origin, .route-point'); if (o) o.click(); }); await espera(p, 400);
    ok(await p.evaluate(() => !document.getElementById('route-panel').classList.contains('picking-mode') || TG_MODOS.vista() === 'mapa'), 'elegir un punto en el mapa para una ruta enseña el mapa');
    /* lo que el Inicio propone por su nombre mira tambien si el lugar esta abierto (nota 155) */
    const o = await abrir(ctx, 'oro'), que = () => o.evaluate(() => Array.from(document.querySelectorAll('#mo-inicio .mo-ft > span')).map(e => e.firstChild.textContent)), antes = await que();
    await o.evaluate(() => { places.find(q => q.id === 'teresitas').estado = 'cerrado'; TG_MODOS.aplicar('jerome'); TG_MODOS.aplicar('oro'); }); await espera(o, 400); const luego = await que();
    ok(antes.length === 4 && luego.length === 4 && /Teresitas/.test(antes[0]) && !luego.some(x => /Teresitas/.test(x)), 'un lugar cerrado no sale en «Para descubrir», y en su sitio va otro', [antes, luego]);
    await ctx.close();
  }

  console.log('\n5. Anchos, idiomas y tamaño de lo que se toca');
  const anchos = RAPIDO ? [320, 390] : [320, 360, 375, 390, 430], lgs = RAPIDO ? ['es', 'de', 'nl', 'bg', 'pl'] : IDIOMAS; const fuera = [], chicos = [], cortados = [], palabras = [];
  /* palabras enteras. El 24 de diciembre salian «Sorpréndam-e» a 375 px y «Предупрежд-ения» a todos los anchos, y en la bienvenida
     el nombre del modo se salia de su boton en neerlandes y en bulgaro: el control de arriba no lo veia, porque con
     overflow-wrap una palabra partida no se sale de ningun sitio. Un guion blando («Avontuur-modus») si vale */
  const enteras = sel => { const o = [], D = document, r = D.createRange();
    D.querySelectorAll(sel).forEach(raiz => { if (!raiz.getClientRects().length) return; const w = D.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); let n, m;
      while ((n = w.nextNode())) { const e = n.parentElement, re = /[\p{L}\p{M}\p{N}'’]{4,}/gu; if (!n.data.trim() || !e.getClientRects().length || getComputedStyle(e).visibility === 'hidden') continue;
        while ((m = re.exec(n.data))) { if (/[\u3400-\u9fff]/.test(m[0]) || n.data[m.index - 1] === '\u00ad') continue; r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
          if (new Set([...r.getClientRects()].filter(q => q.width > .5).map(q => Math.round(q.top / 4))).size > 1) o.push('partida «' + m[0] + '»'); }
        const b = e.closest('button, a'); if (!b || !raiz.contains(b)) continue; const R = b.getBoundingClientRect(); r.selectNodeContents(n);
        if ([...r.getClientRects()].some(q => q.width > 1 && (q.left < R.left - .6 || q.right > R.right + .6))) o.push('fuera de su boton «' + n.data.trim().slice(0, 24) + '»'); } });
    return o; };
  let nEnteras = 0; const mirarEnteras = async (p, id, sel) => { nEnteras++; (await p.evaluate(enteras, sel)).forEach(x => palabras.push(id + ': ' + x)); };
  for (const w of anchos) {
    const ctx = await contexto(w, w < 350 ? 568 : 844), p = await abrir(ctx, 'aventura');
    for (const lg of lgs) { await p.evaluate(l => setLang(l), lg); await espera(p, 60);
      for (const m of MODOS) { await p.evaluate(x => TG_MODOS.aplicar(x, true), m);
        for (const v of ['inicio', 'mas', 'favoritos', 'mapa']) {
          await p.evaluate(x => TG_MODOS.ir(x), v); await espera(p, 25);
          const r = await p.evaluate(v => {
            const o = { f: [], c: [], t: [] }, raiz = v === 'mapa' ? [document.querySelector('.mo-mapa-arriba'), document.querySelector('.mo-mapa-lado')] : [document.getElementById('mo-' + v)]; raiz.push(document.querySelector('.v19-bottom-nav'));
            const q = e => (e.className && e.className.baseVal === undefined ? String(e.className).split(' ').slice(0, 2).join('.') : e.tagName) + ' «' + (e.textContent || '').trim().slice(0, 22) + '»';
            raiz.forEach(c => { if (c.scrollWidth > c.clientWidth + 1 && !c.classList.contains('mo-mapa-arriba')) o.f.push(q(c).slice(0, 30) + ' ' + c.scrollWidth + '>' + c.clientWidth);
              c.querySelectorAll('button, a[href], [role="button"]').forEach(e => { const r = e.getBoundingClientRect(); if (!r.width || getComputedStyle(e).display === 'none') return; if (r.width < 43.5 || r.height < 43.5) o.c.push(q(e) + ' ' + Math.round(r.width) + '×' + Math.round(r.height)); });
              c.querySelectorAll('.v19-nav-item > span:not(.v19-nav-badge), .mo-tar span, .mo-tar small, .mo-az span, .mo-pas span, .mo-li .t, .mo-gordo span, .mo-pil, .mo-ci span:last-child, h1, .mo-guia h2, .mo-guia p, .mo-guia button span').forEach(e => { if (!e.getClientRects().length) return; if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') o.t.push(q(e)); else { const r = e.getBoundingClientRect(), pa = e.closest('button, .mo-guia, .mo-hoja, .mo-capa').getBoundingClientRect(); if (r.right > pa.right + 1 || r.bottom > pa.bottom + 1 && !e.matches('h1')) o.t.push(q(e) + ' se sale'); } }); });
            return o;
          }, v);
          const id = w + '/' + lg + '/' + m + '/' + v + ': '; r.f.forEach(x => fuera.push(id + x)); r.c.forEach(x => chicos.push(id + x)); r.t.forEach(x => cortados.push(id + x));
          await mirarEnteras(p, w + '/' + lg + '/' + m + '/' + v, v === 'mapa' ? '.mo-mapa-arriba, .mo-mapa-lado, .v19-bottom-nav' : '#mo-' + v);
        } }
      await p.evaluate(() => TG_MODOS.elegir()); await espera(p, 60); await mirarEnteras(p, w + '/' + lg + '/selector', '.mo-elegir'); await p.keyboard.press('Escape');
      await p.evaluate(() => { TG_MODOS.ir('mapa'); goToPlace('teresitas'); }); await p.waitForFunction(() => document.documentElement.classList.contains('mo-hay-ficha')); await espera(p, 60);
      await mirarEnteras(p, w + '/' + lg + '/tarjeta', '.mo-ficha'); await p.evaluate(() => map.closePopup()); await p.waitForFunction(() => !document.documentElement.classList.contains('mo-hay-ficha')); }
    const pb = await abrir(ctx, 'aventura', 'es', { bienvenida: true });
    for (const lg of lgs) { await pb.evaluate(l => setLang(l), lg); for (const m of MODOS) { await pb.evaluate(x => TG_MODOS.aplicar(x, true), m); await espera(pb, 25); await mirarEnteras(pb, w + '/' + lg + '/' + m + '/bienvenida', '#mo-bienv'); } }
    await ctx.close();
  }
  const n5 = anchos.length + ' anchos × ' + lgs.length + ' idiomas × 3 modos × 4 vistas';
  ok(!fuera.length, 'nada se sale por los lados (' + n5 + ')', fuera.length + ' · ' + fuera.slice(0, 5).join(' | ')); ok(!cortados.length, 'ningun texto cortado', cortados.length + ' · ' + cortados.slice(0, 6).join(' | '));
  ok(!palabras.length, 'ninguna palabra partida ni fuera de su boton (' + nEnteras + ' pantallas, con la bienvenida, el selector y la tarjeta)', palabras.length + ' · ' + palabras.slice(0, 6).join(' | ')); ok(!chicos.length, 'todo lo que se toca, de 44 px o mas', chicos.length + ' · ' + chicos.slice(0, 6).join(' | '));

  console.log('\n6. El contraste de lo nuevo (WCAG AA)');
  for (const m of MODOS) {
    const ctx = await contexto(), p = await abrir(ctx, m), bajos = []; let n = 0;
    await p.evaluate(() => { ['teide', 'masca'].forEach(i => favorites.add(i)); saveFavorites(); });
    for (const v of ['inicio', 'mas', 'favoritos', 'mapa', 'elegir']) {
      await p.evaluate(v => (v === 'elegir' ? TG_MODOS.elegir() : TG_MODOS.ir(v)), v); await espera(p, 350);
      const r = await p.evaluate(v => {
        const col = s => { const m = /rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)/.exec(s); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : [0, 0, 0, 0]; };
        const lin = x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }, lum = c => .2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]);
        const sobre = (a, b) => [0, 1, 2].map(i => a[i] * a[3] + b[i] * (1 - a[3])); const out = []; let n = 0;
        const raiz = v === 'elegir' ? '#mo-elegir' : v === 'mapa' ? '.mo-mapa-arriba' : '#mo-' + v;
        [document.querySelector(raiz), document.querySelector('.v19-bottom-nav')].forEach(c => { const w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT); let t; while ((t = w.nextNode())) {
          const s = t.nodeValue.trim(), e = t.parentElement; if (!s || !e.getClientRects().length || e.closest('.mo-or-lug, .mo-ft, .mo-av-cielo') || /^[\p{Extended_Pictographic}\uFE0F]+$/u.test(s)) continue;
          const pila = []; for (let x = e; x; x = x.parentElement) { const g = col(getComputedStyle(x).backgroundColor); if (g[3] > 0) pila.push(g); if (g[3] === 1) break; } let f = [13, 25, 52]; pila.reverse().forEach(g => { f = sobre(g, f); });
          const cs = getComputedStyle(e), k = sobre(col(cs.color), f), a = lum(k), z = lum(f), q = (Math.max(a, z) + .05) / (Math.min(a, z) + .05), g = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.6 && +cs.fontWeight >= 700); n++;
          if (q < (g ? 3 : 4.5)) out.push(v + ' «' + s.slice(0, 24) + '» ' + q.toFixed(2)); } });
        return { n: n, out: out };
      }, v);
      n += r.n; bajos.push(...r.out);
    }
    ok(!bajos.length, m + ': ' + n + ' textos, todos con contraste AA', bajos.slice(0, 6)); await ctx.close();
  }

  console.log('\n7. La visita guiada');
  for (const m of RAPIDO ? ['aventura'] : MODOS) {
    const ctx = await contexto(), p = await abrir(ctx, m); await p.evaluate(() => { setStyle('isla'); return TG_GUIA_CARGAR(); }); await p.evaluate(() => TG_GUIA.iniciar('app')); await espera(p, 700);
    const total = await p.evaluate(() => TG_GUIA.estado().pasos), malos7 = []; let vistos = 0;
    for (let i = 0; i < total; i++) {
      await espera(p, 620);
      const r = await p.evaluate(() => { const s = TG_GUIA.estado(), paso = TG_GUIA.tours.app.capitulos.reduce((a, c) => a.concat(c.pasos), []).find(x => x.k === s.paso); if (!paso || !paso.sel) return { k: s.paso, bien: true };
        let ns = typeof paso.sel === 'function' ? paso.sel() : document.querySelectorAll(paso.sel); ns = !ns ? [] : ns.length !== undefined && !ns.tagName ? Array.from(ns) : [ns];
        const ve = ns.some(n => { const q = n.getBoundingClientRect(); if (!(q.width > 4 && q.bottom > 0 && q.top < innerHeight && q.right > 0 && q.left < innerWidth)) return false; const capa = { inicio: 'mo-inicio', mas: 'mo-mas' }[TG_MODOS.vista()]; return n.closest('.v19-bottom-nav, #route-panel') ? true : capa ? document.getElementById(capa).contains(n) : !n.closest('.mo-capa'); });
        return { k: s.paso, bien: ve, vista: TG_MODOS.vista() }; });
      if (r.k === 'tourRutaDia' && !await p.evaluate(() => { const t = tx('mdVisitaDia'); return !!t && document.querySelector('.v19t-next').parentElement.parentElement.textContent.indexOf(t) >= 0; })) malos7.push('«Mi día» se explica como la pantalla de antes');
      if (r.bien) vistos++; else malos7.push(r); if (i < total - 1) await p.evaluate(() => document.querySelector('.v19t-next').click());
    }
    ok(total >= 20 && !malos7.length, m + ': ' + vistos + ' de ' + total + ' pasos señalan algo que se ve', malos7); await ctx.close();
  }

  console.log('\n8. La hora del Sol');
  {
    const ctx = await contexto(), p = await abrir(ctx, 'oro'), A = require(path.join(__dirname, '..', 'vendor', 'astronomy.browser.min.js')), dias = [];
    const ini = Date.UTC(2027, 0, 1); for (let d = 0; d < 365; d++) dias.push(ini + d * 864e5 + 432e5);
    const nuestros = await p.evaluate(ds => ds.map(d => TG_MODOS.sol(d)), dias), obs = new A.Observer(28.29, -16.6, 0); let peor = 0;
    dias.forEach((d, i) => { const t0 = new Date(d - 432e5), s = A.SearchRiseSet(A.Body.Sun, obs, 1, t0, 1), q = A.SearchRiseSet(A.Body.Sun, obs, -1, t0, 1); peor = Math.max(peor, Math.abs(s.date - nuestros[i].sale), Math.abs(q.date - nuestros[i].pone)); });
    ok(peor < 12e4, '365 dias contra Astronomy Engine: la mayor diferencia, ' + Math.round(peor / 1000) + ' s');
    /* la app dice la hora del Sol en tres sitios. La de cada uno, leida en pantalla, con el reloj puesto a mediodia (la puesta de
       hoy) y a las diez de la noche (la salida de mañana). Hasta el 25-12-2026 salian de dos cuentas, y una la redondeaba */
    const otras = await p.evaluate(async ds => {
      const D = Date, malas = [], hhmm = s => (String(s).match(/\d{1,2}[:.h]\d{2}/) || [''])[0]; let ahora = 0;
      const R = class extends D { constructor(...a) { if (a.length) super(...a); else super(ahora); } static now() { return ahora; } }; window.Date = R;
      const chip = ic => { TG_MODOS.ir('mapa'); TG_MODOS.ir('inicio'); const l = Array.from(document.querySelectorAll('#mo-inicio .mo-hoy .mo-ch')); return hhmm((l.find(c => ic.some(x => c.textContent.includes(x))) || {}).textContent); };
      const pre = k => TG_MODOS.filas[k].es.split('{h}')[0].trim();
      const mc = document.getElementById('mc-btn'), mcp = document.getElementById('mc-panel'), mar = document.getElementById('mar-panel');
      try {
        for (const d of ds) {
          ahora = d; const a = chip([pre('modoAtardecer')]); if (mcp.style.display === 'block') mc.click(); mc.click(); const b = hhmm(document.querySelector('.mc-sunset-time').textContent); mc.click();
          ahora = d + 36e6; const c = chip([pre('modoAmanecer')]); mar.style.display = 'block'; await renderBanoHoy(); const e = hhmm(document.getElementById('bano-hoy-holder').textContent); mar.style.display = 'none';
          if (!a || !c || a !== b || c !== e) malas.push([new D(d).toISOString().slice(0, 10), a, b, c, e]);
        }
      } finally { window.Date = D; }
      return malas;
    }, dias.filter((d, i) => i % 5 === 0));
    ok(!otras.length, 'la misma hora, al minuto, en «Hoy en la isla», en el panel del tiempo y en las playas del mar: 73 dias del año', otras.length + ' · ' + JSON.stringify(otras.slice(0, 4))); await ctx.close();
  }

  console.log('\n9. Los textos');
  {
    const ctx = await contexto(), p = await abrir(ctx, 'jerome', 'es', { bienvenida: true });
    const f = await p.evaluate(ids => { const o = []; Object.keys(TG_MODOS.filas).forEach(k => ids.forEach(l => { if (!TG_MODOS.filas[k][l]) o.push(k + '/' + l); })); return { n: Object.keys(TG_MODOS.filas).length, o: o }; }, IDIOMAS);
    ok(!f.o.length, f.n + ' textos, en los once idiomas', f.o);
    ok(await p.evaluate(() => document.querySelectorAll('#mo-bienv button').length === 3 && document.querySelector('#mo-bienv [aria-checked="true"]').getAttribute('data-m') === 'jerome'), 'la bienvenida deja elegir el estilo y marca el que hay');
    await p.tap('#mo-bienv [data-m="oro"]'); await espera(p, 150); ok((await est(p)).guardado === 'oro', 'elegirlo ahi lo guarda'); await ctx.close();
  }
  console.log('\n10. Encenderlos para todos');
  {
    const fs = require('fs'), R = path.join(__dirname, '..'), ix = fs.readFileSync(path.join(R, 'index.html'), 'utf8'), sw = fs.readFileSync(path.join(R, 'sw.js'), 'utf8');
    const publico = /^var MODOS_PUBLICO = true;$/m.test(ix), core = sw.slice(sw.indexOf('const CORE = ['), sw.indexOf('];', sw.indexOf('const CORE = [')));
    const hace = ['modulos/modos.js', 'modulos/modos.css', 'modulos/modos-dia.js', 'modulos/modos-dia.css', 'modulos/modos-hoy.js', 'modulos/modos-hoy.css', 'modulos/modos-sos.js', 'modulos/modos-sos.css', 'modulos/modos-viaje.js', 'modulos/modos-viaje.css', 'modulos/modos-cuenta.js', 'modulos/modos-cuenta.css', 'modulos/modos-cuerpo.js', 'modulos/modos-cuerpo.css', 'modulos/modos-cielo.js', 'modulos/modos-cielo.css', 'datos/cuerpo/isla-relieve-dia.webp'].concat(fs.readdirSync(path.join(R, 'modulos/modos')).map(f => 'modulos/modos/' + f), fs.readdirSync(path.join(R, 'vendor/fuentes-modos')).filter(f => !/cyrillic/.test(f)).map(f => 'vendor/fuentes-modos/' + f));
    const faltan = hace.filter(f => core.indexOf("'./" + f + "'") < 0);
    ok(/^var MODOS_PUBLICO = (true|false);$/m.test(ix) && (!publico || !faltan.length), publico ? 'encendidos, y todo en el precache: tambien sin cobertura' : 'apagados para todos (MODOS_PUBLICO = false); al encenderlos, ' + hace.length + ' ficheros van a CORE', faltan);
    /* tools/fuente.js lee en modos.js que ficheros llevan textos: el que no este apuntado no lo mira ningun control de idioma (paso con dos en la nota 163) */
    const mo = fs.readFileSync(path.join(R, 'modulos/modos.js'), 'utf8'), tro = (/function pedirTrozos\(\) \{ \[([^\]]+)\]/.exec(mo) || ['', ''])[1].split(',').map(x => x.replace(/[' ]/g, '')).filter(Boolean), sinLinea = tro.filter(n => mo.indexOf('CARGA-PEREZOSA: modulos/modos-' + n + '.js ') < 0);
    ok(tro.length >= 5 && !sinLinea.length, 'los controles de idioma miran los ' + tro.length + ' trozos (CARGA-PEREZOSA, en modos.js)', [tro, sinLinea]);
    /* (nota 168) un trozo nuevo que no estuviera en estas dos reglas se quedaba viejo en el movil de quien ya lo tuviera, o sin su hoja en la app de las tiendas */
    const trozos = [...fs.readFileSync(path.join(R, 'modulos/modos.js'), 'utf8').matchAll(/CARGA-PEREZOSA: (modulos\/modos-[a-z]+)\.js/g)].map(m => m[1]), regla = (s, re) => { const m = re.exec(s); return m ? new RegExp(m[1]) : /^$/; };
    const enSw = regla(sw, /\/(\\\/modulos\\\/modos[^\n]*?\$)\/\.test\(url\.pathname\)/), enApp = regla(fs.readFileSync(path.join(R, 'tools/app_preparar.js'), 'utf8'), /\['modulos', f => \/(\^modos[^\n]*?\$)\/\.test\(f\)\]/);
    const fuera = trozos.filter(t => !['.js', '.css'].every(x => fs.existsSync(path.join(R, t + x)) && enSw.test('/' + t + x)) || !enApp.test(path.basename(t) + '.css') || hace.indexOf(t + '.js') < 0 || hace.indexOf(t + '.css') < 0);
    ok(trozos.length >= 6 && !fuera.length, 'los ' + trozos.length + ' trozos, con su hoja: van «red primero» en sw.js (una version nueva llega a quien ya tenia la vieja), a la app de las tiendas y a la lista de CORE', fuera);
  }
  console.log('\n11. Lo demas, sin tocar');
  {
    const ctx = await contexto(), p = await abrir(ctx, 'aventura', 'es'), SEIS = ['oro', 'jerome', 'aventura', 'jerome', 'oro', 'aventura'];
    await p.evaluate(() => abrirCuerpo({ modo: 'musculos' })); await p.waitForSelector('.tgc-fila[data-g="pecho"]', { timeout: 20000, state: 'attached' });
    await p.evaluate(() => document.querySelector('.tgc-fila[data-g="pecho"]').click()); await p.waitForSelector('.tgc-ej-fila[data-id="flexion-diamante"]', { timeout: 20000, state: 'attached' });
    await p.evaluate(() => document.querySelector('.tgc-ej-fila[data-id="flexion-diamante"]').click()); await p.waitForSelector('#tgc-ej-video .tgv-gran', { timeout: 20000, state: 'attached' });
    await p.evaluate(() => {
      const b = t => Array.from(document.querySelectorAll('#tgc-ej-video .tgv-btn')).find(x => x.title === t || x.getAttribute('aria-label') === t);
      document.querySelector('#tgc-ej-video .tgv-gran').click(); b('Paso siguiente').click(); b('A cámara lenta').click(); b('Girar').click();
    });
    await espera(p, 2600); await p.evaluate(() => document.querySelector('#tgc-ej-video .tgv-zona.cen').click()); await espera(p, 700);
    /* lo de los modos y la barra de abajo, que los modos si pintan, no cuentan; lo demas, nodo a nodo */
    const MIO = '.mo-d,.mo-velo,.mo-capa,.mo-ficha,.mo-elegir,.mo-aviso,.mo-mapa-arriba,.mo-mapa-lado,#mo-sosf,#mo-bienv,.v19-bottom-nav,script,style,link,meta,title';
    await p.evaluate(mio => {
      window.__n = { gps: 0, voz: 0 };
      ['getCurrentPosition', 'watchPosition', 'clearWatch'].forEach(k => { const f = Geolocation.prototype[k]; Geolocation.prototype[k] = function () { window.__n.gps++; return f.apply(this, arguments); }; });
      if (window.SpeechSynthesis) ['speak', 'cancel', 'pause', 'resume'].forEach(k => { const f = SpeechSynthesis.prototype[k]; if (f) SpeechSynthesis.prototype[k] = function () { window.__n.voz++; return f.apply(this, arguments); }; });
      const pinta = e => Array.from(e.attributes).map(a => a.name + '=' + a.value).join('\u0001');
      window.__foto = () => { window.__f = Array.from(document.body.querySelectorAll('*')).filter(e => !e.closest(mio)).map(e => [e, e.parentNode, pinta(e), e.childElementCount]); return window.__f.length; };
      window.__mira = () => { const o = []; window.__f.forEach(x => { const e = x[0]; if (!e.isConnected || e.parentNode !== x[1]) o.push('fuera ' + e.tagName + '.' + (e.id || e.getAttribute('class') || '')); else if (pinta(e) !== x[2]) o.push('cambia ' + e.tagName + '#' + e.id + '.' + (e.getAttribute('class') || '')); else if (e.childElementCount !== x[3]) o.push('hijos ' + e.tagName + '#' + e.id); }); return o; };
      window.__video = () => { const v = document.querySelector('#tgc-ej-video .tgv'), b = Array.from(v.querySelectorAll('.tgv-btn')); return { ej: document.getElementById('tgc-ej-nom').textContent, paso: v.querySelector('.tgv-chip').textContent, lento: b.filter(x => x.getAttribute('aria-pressed') === 'true').map(x => x.title).join(), dibujo: v.querySelector('.tge-actores').innerHTML }; };
    }, MIO);
    const n = await p.evaluate(() => window.__foto()), v0 = await p.evaluate(() => window.__video()), mal = [];
    for (const m of SEIS) { await p.evaluate(x => TG_MODOS.aplicar(x), m); await espera(p, 260); const r = await p.evaluate(() => ({ n: window.__mira(), v: window.__video() })); if (r.n.length) mal.push(m + ': ' + r.n.slice(0, 3).join(' | ')); if (JSON.stringify(r.v) !== JSON.stringify(v0)) mal.push(m + ': el video ha cambiado'); }
    ok(n > 3000 && !mal.length, 'el video en pausa (' + v0.ej + ', ' + v0.paso + ', ' + v0.lento + '): seis cambios y ninguno de los ' + n + ' nodos de la app se quita, se mueve ni cambia', mal);
    const marcha = await p.evaluate(async modos => {
      const v = document.querySelector('#tgc-ej-video .tgv'), a = v.querySelector('.tge-actores'), pausa = ms => new Promise(f => setTimeout(f, ms)), quieto = [];
      v.querySelector('.tgv-gran').click(); await pausa(400);
      for (const m of modos) { TG_MODOS.aplicar(m); const uno = a.innerHTML; await pausa(300); if (!a.isConnected || a.innerHTML === uno || document.querySelector('#tgc-ej-video .tgv') !== v) quieto.push(m); }
      return { quieto: quieto, lento: window.__video().lento, n: window.__n };
    }, SEIS);
    ok(!marcha.quieto.length && marcha.lento === v0.lento, 'el video en marcha: sigue moviendose, el mismo y a la misma velocidad', marcha);
    ok(marcha.n.gps === 0 && marcha.n.voz === 0, 'doce cambios: ni una peticion de ubicacion ni una orden a la voz', marcha.n);
    await ctx.close();
    const sin = []; for (const m of MODOS) { const c = await contexto(), q = await abrir(c, m, 'es', { hash: '#lugar=teresitas' }); const va = await q.waitForFunction(() => TG_MODOS.estado().ficha === 'teresitas' && TG_MODOS.estado().vista === 'mapa', null, { timeout: 9000 }).then(() => true, () => false); if (!va) sin.push([m, await est(q)]); await c.close(); }
    ok(!sin.length, 'un enlace a un lugar acaba en su tarjeta, en los tres modos', sin);
    /* en un movil seis veces mas lento, el globo del enlace sale antes de que llegue modos.js, que recolocaba la isla y lo cerraba */
    { const c = await contexto(), q = await c.newPage(); q.on('pageerror', e => errores.push('enlace, despacio: ' + String(e).slice(0, 160))); await (await c.newCDPSession(q)).send('Emulation.setCPUThrottlingRate', { rate: 6 });
      await q.addInitScript(() => { localStorage.clear(); localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tg_lang', 'es'); localStorage.setItem('tenerife.modos', '1'); localStorage.setItem('tenerife.modo', JSON.stringify({ v: 1, m: 'oro' })); });
      await q.goto(APP + '#lugar=teresitas', { waitUntil: 'load', timeout: 90000 }); await q.waitForFunction(() => window.TG_MODOS && TG_MODOS.modo(), null, { timeout: 30000 }); await espera(q, 1500); await q.evaluate(() => document.getElementById('v19-welcome-start').click()); await espera(q, 6000);
      const e = await est(q); ok(e.ficha === 'teresitas' && e.vista === 'mapa', 'y en un movil seis veces mas lento, tambien', e); await c.close(); }
    { const c = await contexto(), q = await abrir(c, 'oro', 'es', { hash: '#bus=101' }); await espera(q, 1200); ok(await q.evaluate(() => TG_MODOS.vista() === 'mapa'), 'y el de una linea de guagua, en el mapa', await est(q)); await c.close(); }
    const c = await contexto(), q = await c.newPage(); q.on('pageerror', e => errores.push('modo inventado: ' + String(e).slice(0, 160)));
    await q.addInitScript(() => { localStorage.clear(); localStorage.setItem('tenerife.modos', '1'); localStorage.setItem('tenerife.modo', JSON.stringify({ v: 1, m: '"><img src=x>' })); });
    await q.goto(APP, { waitUntil: 'load' }); await q.waitForFunction(() => window.TG_MODOS && TG_MODOS.modo()); ok(await q.evaluate(() => TG_MODOS.modo() === 'aventura' && document.documentElement.getAttribute('data-modo') === 'aventura'), 'un modo guardado que no existe: el de entrada, y nada mas'); await c.close();
  }
  console.log('\n12. El dia que se enciendan para todos');
  {
    /* la misma app con MODOS_PUBLICO en true, sin tocar el fichero. «propone que eligen es mejor» (Jerome, 25-12-2026) */
    const ctx = await contexto(); await ctx.route(/\/index\.html/, async r => { const x = await r.fetch(); await r.fulfill({ response: x, body: (await x.text()).replace('var MODOS_PUBLICO = false;', 'var MODOS_PUBLICO = true;') }); });
    const entra = async (antes, nada) => { const p = await ctx.newPage(); p.on('pageerror', e => errores.push('encendidos: ' + String(e).slice(0, 160)));
      await p.addInitScript(a => { if (sessionStorage.getItem('puesto')) return; sessionStorage.setItem('puesto', '1'); localStorage.clear(); Object.keys(a).forEach(k => localStorage.setItem(k, a[k])); }, antes); await p.goto(APP, { waitUntil: 'load' }); await p.waitForFunction(() => window.TG_MODOS && TG_MODOS.modo()); await espera(p, 350); if (!nada) { await p.tap('#v19-welcome-start'); await espera(p, 1500); } return p; };
    let p = await entra({}, true); ok(await p.evaluate(() => TG_MODOS.modo() === 'aventura' && !window.MODOS_PROPONER && document.querySelectorAll('#mo-bienv button').length === 3), 'quien llega nuevo elige en la bienvenida');
    await p.tap('#v19-welcome-start'); await espera(p, 1500); const n1 = await p.evaluate(() => TG_MODOS.modo() + ' ' + !!document.getElementById('mo-elegir')); await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => window.TG_MODOS && TG_MODOS.modo()); await espera(p, 350); await p.tap('#v19-welcome-start'); await espera(p, 1500);
    const n2 = await p.evaluate(() => TG_MODOS.modo() + ' ' + !!document.getElementById('mo-elegir')); ok(n1 === 'aventura false' && n2 === 'aventura false', '…y si entra sin tocarlo, la vez siguiente sigue en el que vio, sin preguntas', [n1, n2]); await p.close();
    p = await entra({ 'tenerife.tour.seen': '99', tg_lang: 'es', tgo_cielo_guia: '1' });
    ok(await p.evaluate(() => { const e = document.getElementById('mo-elegir'); return TG_MODOS.modo() === 'oro' && !!e && !document.getElementById('mo-bienv') && e.textContent.indexOf(TG_MODOS.filas.modoPropTxt.es) > 0 && e.textContent.indexOf(TG_MODOS.filas.modoEnUso.es) < 0 && e.querySelectorAll('.mo-bts button').length === 1 && !localStorage.getItem('tenerife.modo'); }), 'a quien ya usaba la app se le propone elegir, y no se guarda ninguno por el');
    await p.goBack({ timeout: 2500 }).catch(() => {}); await espera(p, 500); ok(await p.evaluate(() => !document.getElementById('mo-elegir') && !localStorage.getItem('tenerife.modo') && TG_MODOS.vista() === 'inicio'), '«atras» cierra la propuesta sin elegir');
    await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => window.TG_MODOS && TG_MODOS.modo()); await espera(p, 350); await p.tap('#v19-welcome-start'); await espera(p, 1500); ok(await p.evaluate(() => !!document.getElementById('mo-elegir')), '…y se vuelve a proponer la proxima vez');
    await p.tap('.mo-op[data-m="jerome"]'); await espera(p, 150); await p.tap('.mo-si'); await espera(p, 350); const e = await est(p); ok(e.modo === 'jerome' && e.guardado === 'jerome' && !e.eligiendo, 'elegir uno lo guarda', e);
    await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => window.TG_MODOS && TG_MODOS.modo()); await espera(p, 350); await p.tap('#v19-welcome-start'); await espera(p, 1500); ok(await p.evaluate(() => TG_MODOS.modo() === 'jerome' && !document.getElementById('mo-elegir')), '…y ya no se pregunta mas'); await ctx.close();
  }
  console.log('\n13. En pantalla grande: los colores y la letra, y su boton');
  {
    /* la V9 no dibuja tableta ni ordenador: el Inicio de cada modo es del movil. Aqui, la app de siempre vestida, y el boton «Modo» en su barra */
    for (const [w, h] of [[768, 1024], [1280, 800]]) {
      const ctx = await contexto(w, h), p = await abrir(ctx, 'oro'), mal = [];
      for (const l of IDIOMAS) { await p.evaluate(l => setLang(l), l); await espera(p, 260); const r = await p.evaluate(l => { const b = document.getElementById('mo-modo-ancho'), t = b.parentNode, x = b.getBoundingClientRect(), i = document.getElementById('lang-btn').getBoundingClientRect(); return { v: x.width > 30 && x.height > 28 && x.left >= 0 && i.right <= innerWidth + 1 && x.right <= i.left && t.scrollWidth <= t.clientWidth + 1, t: b.title === TG_MODOS.filas.modoElija[l] }; }, l); if (!r.v || !r.t) mal.push(l + JSON.stringify(r)); }
      ok(!mal.length, w + ' px: el boton «Modo» cabe en la barra de arriba en los once idiomas, y lo dice en cada uno', mal);
      await p.evaluate(() => setLang('es')); await espera(p, 260); await p.click('#mo-modo-ancho'); await espera(p, 350); const e1 = await p.evaluate(() => [document.querySelectorAll('#mo-elegir .mo-mues').length, document.querySelectorAll('#mo-elegir img').length].join());
      await p.click('.mo-op[data-m="jerome"]'); await espera(p, 120); await p.click('.mo-si'); await espera(p, 300); const e2 = await est(p); ok(e1 === '3,0' && e2.guardado === 'jerome' && !e2.eligiendo, w + ' px: enseña el color y la letra de cada uno, no el Inicio del movil, y se elige', [e1, e2]); await ctx.close();
    }
    const EST = { principal: () => {}, rutas: () => { toggleRoutePanel(); switchRouteTab('day'); }, plan: () => { toggleRoutePanel(); switchRouteTab('planner'); }, ab: () => { toggleRoutePanel(); switchRouteTab('ab'); }, guaguas: () => toggleBusPanel(), categorias: () => toggleCategorySheet(), mar: () => document.getElementById('mar-btn').click(), fiestas: () => document.getElementById('fi-btn').click(), micro: () => document.getElementById('mc-btn').click(), globo: () => goToPlace('teresitas'), perfil: () => abrirPerfil(), sos: () => abrirSOS() };
    for (const m of MODOS) {
      const ctx = await contexto(1280, 800), bajos = []; let n = 0;
      for (const v of Object.keys(EST)) { const p = await abrir(ctx, m); await p.evaluate(EST[v]); await espera(p, 900); if (v === 'globo') { await p.evaluate(() => { const c = document.querySelector('.leaflet-popup .popup-car-btn'); c.scrollIntoView({ block: 'nearest' }); }); await espera(p, 200); }
        const r = await p.evaluate(v => {
          const col = s => { const m = /rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)/.exec(s); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : [0, 0, 0, 0]; }, lin = x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }, lum = c => .2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]), sobre = (a, b) => [0, 1, 2].map(i => a[i] * a[3] + b[i] * (1 - a[3]));
          const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), out = []; let t, n = 0;
          while ((t = w.nextNode())) { const s = t.nodeValue.trim(), e = t.parentElement; if (!/[\p{L}\p{N}]/u.test(s) || e.closest('script, style, .leaflet-marker-icon, .leaflet-control-attribution, .pp-pie, .bus-line-badge, .is-locked, [data-sin-traducir^="eslogan"]')) continue;   // el mapa, el logotipo, los colores de cada linea y lo que esta bloqueado
            const q = document.createRange(); q.selectNodeContents(t); const c = q.getBoundingClientRect(); if (c.width < 2 || c.bottom < 0 || c.top > innerHeight || c.right < 0 || c.left > innerWidth) continue; const top = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, c.left + c.width / 2)), Math.min(innerHeight - 1, Math.max(0, c.top + c.height / 2))); if (!top || !(top === e || e.contains(top) || top.contains(e))) continue;
            let op = 1, foto = false; const pila = []; for (let x = e; x; x = x.parentElement) { const z = getComputedStyle(x); op *= +z.opacity; if (foto || (pila.length && pila[pila.length - 1][3] === 1)) continue; if (z.backgroundImage !== 'none') foto = true; const g = col(z.backgroundColor); if (g[3] > 0) pila.push(g); } if (foto || op < .3) continue;
            let f = [255, 255, 255]; pila.reverse().forEach(g => { f = sobre(g, f); }); const z = getComputedStyle(e), k0 = col(z.color); k0[3] *= op; const k = sobre(k0, f), a = lum(k), y = lum(f), r = (Math.max(a, y) + .05) / (Math.min(a, y) + .05), g = parseFloat(z.fontSize) >= 24 || (parseFloat(z.fontSize) >= 18.6 && +z.fontWeight >= 700); n++; if (r < (g ? 3 : 4.5)) out.push(v + ' «' + s.slice(0, 24) + '» ' + r.toFixed(2)); }
          return { n: n, out: [...new Set(out)] }; }, v);
        n += r.n; bajos.push(...r.out); await p.close(); }
      ok(!bajos.length && n > 250, m + ' a 1280 px: ' + n + ' textos en ' + Object.keys(EST).length + ' pantallas de siempre, todos con contraste AA', bajos.slice(0, 8)); await ctx.close();
    }
  }
  ok(!errores.length, 'cero errores de pagina', [...new Set(errores)].slice(0, 5));
  await b.close(); console.log('\n' + bien + ' bien, ' + malos + ' mal'); process.exit(malos ? 1 : 0);
})().catch(e => { console.log('  MAL la prueba se ha parado: ' + (e && e.stack || e)); process.exit(1); });
