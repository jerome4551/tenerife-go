#!/usr/bin/env node
/* probar_cielo_encontrar.js — lo del cielo, a mano (nota 166).
 *
 * Jerome, 26 de diciembre de 2026: «Que se encuentra fácil las informaciones y los modos». Lo que habia, medido: «Esta
 * noche», diez pantallas de movil seguidas y sin indice; «Apunte al cielo», solo en «Mapa» y debajo de la carta; «Dónde
 * ir» empezaba por cuatro parrafos de por que este cielo; la lupa de la app no sabia nada del cielo («luna»: no se
 * encontraron lugares); y los modos de «Apunte al cielo», cuatro redondos sin una palabra, con 📷 y 📸 juntos. Esto mira
 * que siga estando a mano, como lo haria un dedo:
 *
 *   1. la lupa: cada palabra de BUSCA_CIELO, en los once idiomas, con el nombre que lleva en el panel, y a su sitio;
 *   2. el panel: «Apunte al cielo» lo primero y a la vista, y cada apartado a un toque, sin que la fila lo tape;
 *   3. «Dónde ir»: los sitios primero; y si falta guardar algo para cuando no haya cobertura, eso; y en el calendario y
 *      el catalogo, el filtro y la busqueda a mano tambien a mitad de la lista;
 *   4. «Apunte al cielo»: los modos con su nombre, enteros, a mano y sin pisarse, en los once idiomas y a 320 pixeles.
 *
 *     node tools/probar_cielo_encontrar.js 8766
 */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = Number(process.argv[2] || 8766), IDI = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
let bien = 0, mal = 0;
const ok = (si, que, dato) => { if (si) { bien++; console.log('  OK  ' + que); } else { mal++; console.log('  MAL ' + que + (dato ? '   -> ' + dato : '')); } };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-proxy-server', '--no-sandbox'] });
  const abre = async (w, h, rutas) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, serviceWorkers: 'block', timezoneId: 'Atlantic/Canary' });
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort()); if (rutas) await rutas(ctx);
    const p = await ctx.newPage(); p.err = []; p.on('pageerror', e => p.err.push(e.message));
    await p.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); localStorage.setItem('tgo_cielo_rojo_pista', '1'); localStorage.setItem('tgo_cielo_guia', '1'); localStorage.setItem('tg_lang', 'es'); } catch (e) {} });
    await p.goto('http://127.0.0.1:' + PUERTO + '/index.html', { waitUntil: 'load' });
    await p.waitForFunction(() => typeof updateSearchSuggestions === 'function' && typeof places !== 'undefined' && places.length > 0 && !!window.TG_CIELO_IR);
    await p.evaluate(() => { const x = document.getElementById('v19-welcome-start'); if (x) x.click(); }); await p.waitForTimeout(700);
    await p.evaluate(() => setLang('es'));
    return p;
  };
  const p = await abre(390, 844);

  console.log('\n1. La lupa');
  const escribe = async q => { await p.evaluate(() => openSearch()); await p.fill('#search-input, .search-wrap input', q); await p.waitForTimeout(40);
    return p.evaluate(() => { const s = document.getElementById('search-suggestions'), c = s.querySelector('[data-cielo]'), l = [...s.querySelectorAll('.suggestion:not(.suggestion-cielo)')]; return { cielo: c ? { id: c.dataset.cielo, que: c.dataset.que, nombre: c.querySelector('.suggestion-name').textContent.trim(), meta: c.querySelector('.suggestion-cat').textContent.trim(), primero: s.firstElementChild === c } : null, lugares: l.length, nada: !!s.querySelector('.no-results-icon'), abierta: s.classList.contains('open') }; }); };
  const limpia = () => p.evaluate(() => { vaciarBusqueda(); updateMarkers({ immediate: true }); });
  /* la primera vez, con el modulo del cielo aun sin cargar: escribir, tocar la fila y estar donde se queria */
  const sinModulo = await p.evaluate(() => !window.TG_CIELO), luna = await escribe('luna');
  await p.locator('#search-suggestions [data-cielo]').tap();
  await p.waitForFunction(() => window.TG_CIELO && TG_CIELO.estado.abierto && document.querySelector('[data-ir="luna"]'), null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(900);
  const enSuSitio = (id, de) => (de || p).evaluate(id => { const c = document.getElementById('cielo-cuerpo'), x = c.querySelector('[data-ir="' + id + '"]'), f = c.querySelector('.cielo-ir'); if (!x || !f) return null; const h = x.querySelector('h3').getBoundingClientRect(), k = c.getBoundingClientRect(), r = f.getBoundingClientRect(); return { titulo: Math.round(h.top - r.bottom), fondo: Math.round(k.bottom - h.bottom), alFinal: c.scrollTop + c.clientHeight >= c.scrollHeight - 2, marcada: (f.querySelector('[aria-current="true"]') || { getAttribute: () => '' }).getAttribute('data-foco'), foco: document.activeElement === x.querySelector('h3'), buscador: document.getElementById('search-suggestions').classList.contains('open'), mapa: searchQuery }; }, id);
  const s1 = await enSuSitio('luna');
  ok(sinModulo && luna.cielo && luna.cielo.id === 'luna' && luna.cielo.primero && luna.cielo.nombre === 'Luna' && luna.cielo.meta === 'Cielo de Tenerife' && luna.lugares > 0 && s1 && s1.titulo >= 0 && s1.titulo < 40 && s1.foco && !s1.buscador && s1.mapa === '',
     '«luna»: la Luna del panel, lo primero, y debajo los ' + luna.lugares + ' lugares; un toque, y está delante, con la búsqueda recogida', JSON.stringify([sinModulo, luna, s1]));
  /* lo mismo en un iPhone: alli un boton no coge el foco al tocarlo, y cuando llega el modulo lo tiene todavia la casilla de la
     lupa. El panel lo tomaba por teclado y, al llegar los satelites, se iba al boton de antes: la Luna, 380 px mas abajo (26 de
     diciembre de 2026; en esta maquina, solo a veces). Y con el teclado de verdad, escribir y darle a Intro: a su sitio tambien */
  for (const [como, escrito, id] of [['en un iPhone, donde un botón no coge el foco', 'luna', 'luna'], ['con el teclado, escribir y darle a Intro', 'vía láctea', 'vialactea']]) {
    const q = await abre(390, 844), intro = /Intro/.test(como);
    if (!intro) await q.evaluate(() => document.addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault(); }, true));
    await q.evaluate(() => openSearch()); await q.waitForTimeout(400);
    if (intro) { await q.keyboard.type(escrito); await q.keyboard.press('Enter'); } else { await q.fill('#search-input', escrito); await q.waitForTimeout(40); await q.locator('#search-suggestions [data-cielo]').tap(); }
    await q.waitForFunction(id => window.TG_CIELO && TG_CIELO.estado.abierto && TG_CIELO.estado.sat.datos && document.querySelector('[data-ir="' + id + '"]'), id, { timeout: 15000 }).catch(() => {}); await q.waitForTimeout(1500);
    const s = await enSuSitio(id, q), aro = await q.evaluate(id => getComputedStyle(document.querySelector('[data-ir="' + id + '"] h3')).outlineStyle, id);
    ok(s && (intro || aro === 'none') && s.titulo >= 0 && s.titulo < 40 && s.foco && !s.buscador && !q.err.length, '   y ' + como + ': «' + escrito + '», y su apartado, delante también cuando han llegado los satélites' + (intro ? '' : ', y sin el cerco del teclado'), JSON.stringify([s, aro, q.err]));
    await q.context().close();
  }
  await p.evaluate(() => TG_CIELO.cerrar());
  const frases = [];
  for (const [q, id, que] of [['perseidas', 'lluvia', ''], ['ver la luna llena', 'luna', ''], ['donde ver las estrellas', 'donde', ''], ['estacion espacial', 'satelites', ''], ['via lactea', 'vialactea', ''], ['puesta de sol', 'sol', ''], ['ECLIPSE', 'eclipse', ''], ['sirio', 'catalogo', 'Sirio'], ['osa mayor', 'catalogo', 'Osa Mayor'], ['constelac', 'catalogo', ''], ['full moon', 'luna', ''], ['teide 1', 'teide1', ''], ['saturno', 'planetas', ''], ['hora azul', 'fotos', '']]) {
    const r = await escribe(q); if (!r.cielo || r.cielo.id !== id || r.cielo.que !== que || r.nada) frases.push(q + ': ' + JSON.stringify(r));
  }
  ok(!frases.length, 'sin tildes, con la frase alrededor, a medio escribir o en inglés: 14 búsquedas, cada una a su apartado', frases.slice(0, 3).join(' · '));
  const ajenas = [];
  for (const q of ['teide', 'playa', 'la laguna', 'mart', 'museo', 'sol', 'zzzz', 'lu']) { const r = await escribe(q); if (r.cielo) ajenas.push(q + ' → ' + r.cielo.id); if (q === 'zzzz' && !r.nada) ajenas.push('zzzz sin decir que no hay nada'); }
  ok(!ajenas.length, 'y no se mete donde no le llaman: «teide», «playa», «la laguna», «museo»… salen como siempre, y lo que no existe lo sigue diciendo', ajenas.join(' · '));
  await escribe('perseidas'); await p.keyboard.press('Enter'); await p.waitForTimeout(500);
  const intro = await p.evaluate(() => ({ pestana: TG_CIELO.estado.pestana, cal: TG_CIELO.estado.cal, abierto: TG_CIELO.estado.abierto, filas: document.querySelectorAll('#cielo-cuerpo .cielo-item').length }));
  ok(intro.abierto && intro.pestana === 'calendario' && intro.cal === 'lluvia' && intro.filas >= 3, '«perseidas» e Intro: el calendario, con las ' + intro.filas + ' lluvias de estrellas', JSON.stringify(intro));
  await p.evaluate(() => TG_CIELO.cerrar());
  /* en los once: cada nombre, el del panel; y cada fila, a un sitio que existe */
  const malN = [], malD = []; let nombres = 0, saltos = 0;
  for (const l of IDI) {
    await p.evaluate(async l => { setLang(l); await TG_CIELO.cargar(); }, l); await p.waitForTimeout(150);
    const r = await p.evaluate(async l => {
      const DE = { luna: 'cieloLuna', planetas: 'cieloPlanetas', satelites: 'cieloCalSatelites', vialactea: 'cieloViaLactea', sol: 'cieloOscuridad', fotos: 'cieloParaFotos', lluvia: 'cieloCalLluvias', eclipse: 'cieloCalEclipses', catalogo: 'cieloCatConstelaciones', donde: 'cieloSitios', noche: 'cieloTitulo' };
      const malN = [], malD = []; let nombres = 0, saltos = 0; const espera = ms => new Promise(r => setTimeout(r, ms));
      const f = id => BUSCA_CIELO.find(x => x[0] === id)[2][l].split('|');
      Object.keys(DE).forEach(id => { nombres++; if (f(id)[0] !== tx(DE[id])) malN.push(l + ' ' + id + ': ' + f(id)[0] + ' ≠ ' + tx(DE[id])); });
      /* los astros, las lluvias y las fichas, como los llama el panel: con su nombre, el catalogo o el buscador del cielo los encuentra */
      const todas = new Set([l, 'es', 'en'].flatMap(k => BUSCA_CIELO.flatMap(x => x[2][k].split('|'))).map(plegarBusqueda));
      ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'].forEach(k => { nombres++; const n = TG_CIELO.cosa({ planeta: k }).nombre; if (!todas.has(plegarBusqueda(n))) malN.push(l + ' ' + k + ': ' + n); });
      TG_CIELO.eventos('2027-01-01').filter(e => e.tipo === 'lluvia').slice(0, 11).forEach(e => { nombres++; if (![...todas].some(w => plegarBusqueda(e.titulo || e.nombre || e.txt || JSON.stringify(e)).includes(w) && w.length > 1)) malN.push(l + ' lluvia ' + (e.titulo || e.nombre)); });
      for (const [id] of BUSCA_CIELO) {
        const listas = id === 'ficha' ? f('ficha') : [f(id)[0]];
        for (const w of listas) {
          const a = apartadoDeLaBusqueda(w); saltos++;
          if (!a || !a.exacta || a.id !== (id === 'ficha' ? 'catalogo' : id) || a.rotulo !== w) { malD.push(l + ' «' + w + '» → ' + JSON.stringify(a)); continue; }
          if (id === 'ficha' && f('ficha').indexOf(w) % 4 && l !== 'es') continue;       // las fichas, todas en castellano y una de cada cuatro en los demas
          await TG_CIELO.ir(a.id, a.que); await espera(15); const S = TG_CIELO.estado, c = document.getElementById('cielo-cuerpo');
          const llega = id === 'ficha' ? S.pestana === 'catalogo' && S.cat.busca === a.que && c.querySelectorAll('.cielo-item').length > 0 : id === 'catalogo' ? S.pestana === 'catalogo' && S.cat.tipo === 'constelaciones' && c.querySelectorAll('.cielo-item').length > 20
            : id === 'lluvia' || id === 'eclipse' ? S.pestana === 'calendario' && S.cal === id : id === 'donde' ? S.pestana === 'donde' : id === 'noche' ? S.pestana === 'noche' && c.scrollTop === 0 : S.pestana === 'noche' && document.activeElement === c.querySelector('[data-ir="' + id + '"] h3');
          if (!llega) malD.push(l + ' «' + w + '»: no llega (' + S.pestana + ', ' + S.cal + ', ' + S.cat.tipo + ', ' + S.cat.busca + ')');
        }
      }
      TG_CIELO.cerrar(); return { malN, malD, nombres, saltos };
    }, l);
    malN.push(...r.malN); malD.push(...r.malD); nombres += r.nombres; saltos += r.saltos;
  }
  ok(!malN.length && nombres > 200, 'en los ' + IDI.length + ' idiomas, los rótulos y los nombres de la lupa son los del panel (' + nombres + ')', malN.slice(0, 4).join(' · '));
  ok(!malD.length && saltos > 280, 'y cada uno lleva a su sitio: ' + saltos + ' palabras, y su apartado, su filtro o su ficha', malD.slice(0, 4).join(' · '));
  await p.evaluate(() => setLang('es')); await limpia();

  console.log('\n2. «Esta noche»');
  for (const [w, h] of [[390, 844], [320, 568]]) {
    await p.setViewportSize({ width: w, height: h }); await p.evaluate(() => TG_CIELO.cerrar()); await p.evaluate(() => { TG_CIELO.estado.pestana = 'noche'; TG_CIELO.estado.cacheListo = true; });
    await p.tap('#cielo-btn'); await p.waitForTimeout(500);
    const r = await p.evaluate(() => { const c = document.getElementById('cielo-cuerpo'), k = c.getBoundingClientRect(), a = c.querySelector('.cielo-apunta').getBoundingClientRect(), f = c.querySelector('.cielo-ir').getBoundingClientRect(); return { apunta: Math.round(a.bottom - k.top), fila: Math.round(f.bottom - k.top), alto: Math.round(k.height), etiquetas: [...c.querySelectorAll('.cielo-ir button')].map(x => x.getAttribute('data-foco').slice(3)), tarjetas: [...c.querySelectorAll('.cielo-tarjeta')].map(x => x.getAttribute('data-ir')), pantallas: +(c.scrollHeight / k.height).toFixed(1) }; });
    ok(r.apunta <= r.alto && r.fila <= r.alto && r.apunta < 190, 'a ' + w + '×' + h + ', nada más abrir el panel se ven «Apunte al cielo» (a dos toques del mapa; antes, tres y bajar) y la fila de los apartados', JSON.stringify(r));
    ok(r.etiquetas.length >= 10 && JSON.stringify(r.etiquetas) === JSON.stringify(r.tarjetas.filter(Boolean)) && r.tarjetas.filter(x => !x).length <= 1, '   una etiqueta por apartado, en su orden: ' + r.etiquetas.length + ', para ' + r.pantallas + ' pantallas', JSON.stringify(r));
    const malA = [];
    for (const id of r.etiquetas) {
      await p.locator('.cielo-ir button[data-foco="ir ' + id + '"]').scrollIntoViewIfNeeded(); await p.locator('.cielo-ir button[data-foco="ir ' + id + '"]').tap(); await p.waitForTimeout(750);
      const x = await enSuSitio(id); if (!x || x.titulo < 0 || (x.titulo > 40 && !x.alFinal) || x.fondo < 0 || (x.marcada !== 'ir ' + id && !x.alFinal)) malA.push(id + ' ' + JSON.stringify(x));
    }
    ok(!malA.length, '   cada una, de un toque, deja el suyo debajo de la fila, sin taparle el título, y queda marcada', malA.slice(0, 3).join(' · '));
  }
  await p.setViewportSize({ width: 390, height: 844 });
  /* si llega algo mientras se va, se sigue yendo; y si quien mira toca, manda el */
  const terco = await p.evaluate(async () => { const c = document.getElementById('cielo-cuerpo'), e = ms => new Promise(r => setTimeout(r, ms)), y = () => { const f = c.querySelector('.cielo-ir').getBoundingClientRect(); return Math.round(c.querySelector('[data-ir="mejores"] h3').getBoundingClientRect().top - f.bottom); };
    await TG_CIELO.ir('mejores'); const s = document.createElement('div'); s.style.height = '900px'; c.querySelector('[data-ir="luna"]').appendChild(s); window.dispatchEvent(new Event('online')); await e(200); const a = y();
    await TG_CIELO.ir('mejores'); c.dispatchEvent(new Event('touchstart')); c.scrollTop = 40; window.dispatchEvent(new Event('online')); await e(200); return [a, c.scrollTop]; });
  ok(terco[0] >= 0 && terco[0] < 40 && terco[1] === 40, 'si el panel se repinta por el camino, se llega igual; y si se toca, se queda donde se deja', JSON.stringify(terco));

  /* lo que llega tarde no mueve lo que se lee. Como en la calle, con las nubes y los satelites aun de camino: se baja a leer, y
     llegan; ponen o hacen crecer su tarjeta por encima, y el titulo que se tenia delante sigue donde estaba */
  let vanNubes, vanSat; const nubes = new Promise(r => { vanNubes = r; }), satelites = new Promise(r => { vanSat = r; });
  const q = await abre(390, 844, async ctx => {
    await ctx.route('**/datos/satelites.json*', async r => { await satelites; await r.continue(); });
    await ctx.route(/api\.open-meteo\.com.*cloud_cover_low/, async r => { await nubes; const t0 = Math.floor(Date.now() / 36e5) * 36e5 - 24 * 36e5, H = [...Array(96)].map((_, i) => new Date(t0 + i * 36e5).toISOString().slice(0, 16)); await r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ hourly: { time: H, cloud_cover_low: H.map(() => 40), cloud_cover_mid: H.map(() => 10), cloud_cover_high: H.map(() => 20) } }) }); });
  });
  await q.tap('#cielo-btn'); await q.waitForFunction(() => document.querySelector('#cielo-cuerpo [data-ir="planetas"]'), null, { timeout: 20000 }); await q.waitForTimeout(300);
  const lee = async (sel, llega, suelta) => {
    const mide = () => q.evaluate(sel => { const c = document.getElementById('cielo-cuerpo'); return { y: c.querySelector(sel).getBoundingClientRect().top, alto: c.scrollHeight }; }, sel);
    await q.evaluate(sel => { const c = document.getElementById('cielo-cuerpo'); c.dispatchEvent(new Event('touchstart')); c.scrollTop += c.querySelector(sel).getBoundingClientRect().top - c.getBoundingClientRect().top - 170; }, sel); await q.waitForTimeout(80);
    const antes = await mide(), ya = await q.evaluate(llega); suelta(); await q.waitForFunction(llega, null, { timeout: 15000 }).catch(() => {}); await q.waitForTimeout(200); const luego = await mide();
    return { sel, ya, llega: await q.evaluate(llega), crece: luego.alto - antes.alto, salta: Math.round(luego.y - antes.y) };
  };
  const tarde = [await lee('[data-ir="planetas"] h3', () => !!document.querySelector('#cielo-cuerpo [data-ir="nubes"]'), vanNubes),
                 await lee('[data-ir="mejores"] h3', () => !!TG_CIELO.estado.sat.datos && !document.querySelector('[data-ir="satelites"]').textContent.includes(tx('cieloCargando')), vanSat)];
  ok(tarde.every(x => !x.ya && x.llega && Math.abs(x.salta) <= 1) && tarde[0].crece > 60, 'mientras se lee, llegan las nubes (' + tarde[0].crece + ' px más arriba) y los satélites (' + tarde[1].crece + '), y lo que se lee no se mueve', JSON.stringify(tarde));
  /* y al poner un aviso crece la tarjeta de arriba, y el boton sigue bajo el dedo */
  const aviso = await q.evaluate(async () => { const e = ms => new Promise(r => setTimeout(r, ms)), c = document.getElementById('cielo-cuerpo'); c.style.overflowAnchor = 'none';      // como Safari, que no lo hace solo
    TG_CIELO.quitarAvisos(); TG_CIELO.estado.cal = 'todo'; await TG_CIELO.ver('calendario'); const txt = tx('cieloAvisoAqui'), x = [...c.querySelectorAll('.cielo-aviso-btns button')].filter(x => x.textContent.includes(txt))[4];
    c.scrollTop += x.getBoundingClientRect().top - c.getBoundingClientRect().top - 300; await e(80); const y = x.getBoundingClientRect().top, alto = c.scrollHeight; x.click(); await e(250); const r = { salta: Math.round(x.getBoundingClientRect().top - y), crece: c.scrollHeight - alto, puesto: x.getAttribute('aria-pressed') }; TG_CIELO.quitarAvisos(); c.style.overflowAnchor = ''; return r; });
  ok(aviso.puesto === 'true' && aviso.crece > 60 && Math.abs(aviso.salta) <= 1, 'y al poner un aviso, aunque arriba salga «Mis avisos» (' + aviso.crece + ' px), el botón sigue bajo el dedo', JSON.stringify(aviso));
  ok(!q.err.length, '   sin errores de página', q.err.slice(0, 3).join(' · ')); await q.context().close();

  console.log('\n3. «Dónde ir», el calendario y el catálogo');
  const donde = async listo => p.evaluate(async listo => { TG_CIELO.estado.cacheListo = listo; await TG_CIELO.ver('donde'); TG_CIELO.estado.cacheListo = listo; await TG_CIELO.ver('donde'); return [...document.querySelectorAll('#cielo-cuerpo [data-ir]')].map(x => x.getAttribute('data-ir')); }, listo);
  const si = await donde(true), no = await donde(false);
  ok(si[0] === 'sitios' && si.indexOf('sinred') === 1 && si.indexOf('porque') > 4, 'guardado todo, primero los sitios: ' + si.join(', '), JSON.stringify(si));
  ok(no[0] === 'sinred' && no[1] === 'sitios', 'y si falta algo por guardar antes de subir, eso antes que nada', JSON.stringify(no));

  /* el calendario y el catalogo: el filtro y la busqueda, a la vista en mitad de la lista; otro filtro, desde el principio, y el elegido a la vista */
  const fijas = await p.evaluate(async () => { const e = ms => new Promise(r => setTimeout(r, ms)), c = document.getElementById('cielo-cuerpo'), ve = x => { const a = x.getBoundingClientRect(), k = c.getBoundingClientRect(), d = document.elementFromPoint(a.left + a.width / 2, a.top + a.height / 2); return a.top >= k.top - 1 && a.bottom <= k.bottom && a.left >= k.left - 1 && a.right <= k.right + 1 && !!d && x.contains(d); }, out = {};
    TG_CIELO.estado.cal = 'todo'; await TG_CIELO.ver('calendario'); c.scrollTop = 4000; await e(60); const eclipses = () => [...c.querySelectorAll('.cielo-chips button')].find(x => x.textContent.includes(tx('cieloCalEclipses'))); out.calendario = [c.scrollTop > 3000, ve(eclipses())];
    eclipses().click(); await e(60); out.arriba = c.scrollTop === 0 && ve(eclipses()) && !!c.querySelector('.cielo-tarjeta'); const ult = () => [...c.querySelectorAll('.cielo-chips button')].pop(); ult().click(); await e(120); out.ultima = ult().getAttribute('aria-pressed') === 'true' && ve(ult());
    TG_CIELO.estado.cal = 'todo'; Object.assign(TG_CIELO.estado.cat, { tipo: 'todo', nivel: 0, estaNoche: false, busca: '' }); await TG_CIELO.ver('catalogo'); c.scrollTop = 4000; await e(60); const q = c.querySelector('.cielo-busca'); out.catalogo = [c.scrollTop > 3000, ve(q)]; q.value = 'orion'; q.dispatchEvent(new Event('input')); await e(60); const f = c.querySelector('.cielo-item'); out.encuentra = !!f && ve(f); q.value = ''; q.dispatchEvent(new Event('input')); return out; });
  ok(Object.values(fijas).flat().every(Boolean), 'en el calendario y en el catálogo, el filtro y la búsqueda siguen a mano a mitad de la lista, y al usarlos se ve lo que sale', JSON.stringify(fijas));

  console.log('\n4. Los modos de «Apunte al cielo»');
  const malM = []; let medidas = 0;
  for (const [w, h] of [[320, 568], [390, 844], [844, 390]]) {
    await p.setViewportSize({ width: w, height: h });
    for (const l of IDI) {
      await p.evaluate(l => { setLang(l); TG_CIELO.cerrarVista(); }, l); await p.waitForTimeout(60);
      const r = await p.evaluate(async () => {
        const e = ms => new Promise(r => setTimeout(r, ms)), V = TG_CIELO.vista({ sinGuia: true }); await e(60); for (let i = 0; i < 100 && !V.tipoEv && !V.sinSensor; i++) await e(10);
        for (let i = 0; i < 8; i++) { const x = new Event('deviceorientationabsolute'); Object.assign(x, { alpha: 200, beta: 125, gamma: 0, absolute: true }); window.dispatchEvent(x); await e(20); }
        const v = document.getElementById('cielo-vista'), q = s => v.querySelector(s), out = [];
        const mira = que => { const L = [...v.querySelectorAll('.cv-modo')].map(x => ({ id: x.dataset.modo, x, r: x.getBoundingClientRect(), t: x.querySelector('.cv-modo-txt') })), W = innerWidth, H = innerHeight, cab = q('.cv-abajo').getBoundingClientRect(), n = q('.cv-nombre').getBoundingClientRect(), malo = [];
          if (L.map(x => x.id).join() !== 'buscar,camara,hora,rojo,capturar') malo.push('modos: ' + L.map(x => x.id).join());
          L.forEach((x, i) => { const t = x.t.getBoundingClientRect(), f = parseFloat(getComputedStyle(x.t).fontSize); if (!x.t.textContent.trim() || f < 11) malo.push(x.id + ' sin nombre legible'); if (x.r.height < 44 || x.r.width < 44) malo.push(x.id + ' de ' + Math.round(x.r.width) + '×' + Math.round(x.r.height)); if (t.left < x.r.left - 1 || t.right > x.r.right + 1 || t.bottom > x.r.bottom + 1 || x.t.scrollWidth > x.t.clientWidth + 1) malo.push(x.id + ': «' + x.t.textContent + '» no cabe'); if (x.r.left < 0 || x.r.right > W || x.r.bottom > H) malo.push(x.id + ' fuera'); if (i && x.r.left < L[i - 1].r.right - 1) malo.push(x.id + ' pisa al de al lado');
            const d = document.elementFromPoint(x.r.left + x.r.width / 2, x.r.top + x.r.height / 2); if (!d || !x.x.contains(d)) malo.push(x.id + ' tapado'); });
          [...v.querySelectorAll('.cv-estado > *, .cv-tiempo')].filter(x => x.getClientRects().length).forEach(x => { const a = x.getBoundingClientRect(); L.forEach(y => { if (a.left < y.r.right - 1 && a.right > y.r.left + 1 && a.top < y.r.bottom - 1 && a.bottom > y.r.top + 1) malo.push((x.className || x.tagName) + ' encima de ' + y.id); }); if (a.left < -1 || a.right > W + 1) malo.push((x.className || x.tagName) + ' fuera'); });
          if (n.height && n.bottom > cab.top + 12 && que === 'de entrada') malo.push('la barra tapa el nombre: ' + Math.round(n.bottom) + ' y ' + Math.round(cab.top));
          const ph = parseFloat(getComputedStyle(v).getPropertyValue('--cv-pie')); if (Math.abs(ph - cab.height) > 1.5) malo.push('--cv-pie ' + ph + ' y mide ' + cab.height);
          malo.forEach(m => out.push(que + ': ' + m)); };
        await e(80); mira('de entrada');
        q('[data-modo="hora"]').click(); const rg = q('.cv-tiempo input'); rg.value = 330; rg.dispatchEvent(new Event('input')); await e(60); mira('con la hora');
        q('[data-modo="rojo"]').click(); await e(60); mira('con la luz roja y la hora');
        const filas = new Set([...v.querySelectorAll('.cv-estado > *')].filter(x => x.getClientRects().length).map(x => { const a = x.getBoundingClientRect(); return Math.round((a.top + a.bottom) / 2 / 6); })); if (filas.size > 1) out.push('los chips y el brillo, en ' + filas.size + ' filas');
        q('[data-modo="rojo"]').click(); q('[data-modo="hora"]').click();
        const nombres = [...v.querySelectorAll('.cv-modo')].map(x => x.getAttribute('aria-label')); TG_CIELO.cerrarVista(); return { out, nombres };
      });
      medidas += 3; r.out.forEach(x => malM.push(w + '×' + h + ' ' + l + ' ' + x)); if (r.nombres.some(x => !x || /^cielo|undefined/.test(x))) malM.push(l + ' sin nombre para el lector: ' + r.nombres.join());
    }
  }
  ok(!malM.length, 'buscar, cámara, hora, luz roja y compartir: cada uno con su nombre entero, de 44 píxeles por lo menos y sin pisarse, también con la hora abierta y la luz roja puesta (' + medidas + ' pantallas: ' + IDI.length + ' idiomas, a 320, a 390 y apaisado)', malM.length + ' · ' + malM.slice(0, 6).join(' · '));
  await p.setViewportSize({ width: 390, height: 844 }); await p.evaluate(() => { setLang('es'); });
  const hacen = await p.evaluate(async () => { const e = ms => new Promise(r => setTimeout(r, ms)); TG_CIELO.vista({ sinGuia: true }); await e(150); const v = document.getElementById('cielo-vista'), q = s => v.querySelector(s), o = {};
    q('[data-modo="buscar"]').click(); o.buscar = !q('.cv-busqueda').hidden; q('.cv-busqueda .cv-btn').click(); q('[data-modo="hora"]').click(); o.hora = !q('.cv-tiempo').hidden; q('[data-modo="hora"]').click(); o.horaFuera = q('.cv-tiempo').hidden;
    q('[data-modo="rojo"]').click(); o.rojo = TG_CIELO.estado.rojo && q('[data-modo="rojo"]').getAttribute('aria-pressed') === 'true' && !q('.cv-brillo').hidden; q('[data-modo="rojo"]').click(); o.rojoFuera = !TG_CIELO.estado.rojo; TG_CIELO.cerrarVista(); return o; });
  ok(Object.values(hacen).every(Boolean), 'y cada uno hace lo que dice', JSON.stringify(hacen));
  /* lo que se busca y no se puede ver: a la misma hora, un astro que esta, otro que se acaba de poner y otro tan abajo que la vista a mano no
     llega (−30 grados): a los dos ultimos, que estan bajo el horizonte, dicho desde el principio. Con estrellas, los hay a cualquier hora */
  await p.setViewportSize({ width: 320, height: 568 });
  const buscado = await p.evaluate(async () => {
    const e = ms => new Promise(r => setTimeout(r, ms)), A = Astronomy, t = new Date(), o = new A.Observer(28.3009, -16.5106, 2390), alt = k => { const q = A.Equator(A.Body[k], t, o, true, true); return A.Horizon(t, o, q.ra, q.dec, 'normal').altitude; };
    const L = ['Sun', 'Moon', 'Venus', 'Mars', 'Jupiter', 'Saturn'].map(k => [{ planeta: k }, alt(k)]).concat(TG_CIELO.estado.datos.est.slice(0, 150).map(s => [{ est: s }, A.Horizon(t, o, s[0] / 15, s[1], 'normal').altitude]));
    const arriba = L.filter(x => x[1] > 20 && x[1] < 80)[0], abajo = L.filter(x => x[1] < -6 && x[1] > -25)[0], hondo = L.filter(x => x[1] < -36)[0], out = { vibra: 0 };
    const v0 = navigator.vibrate; try { Object.defineProperty(navigator, 'vibrate', { value: () => { out.vibra++; return true; }, configurable: true }); } catch (x) {}
    for (const [que, x] of [['arriba', arriba], ['abajo', abajo], ['hondo', hondo]]) { out.vibra = 0; const V = TG_CIELO.vista({ sinGuia: true, objetivo: Object.assign({}, x[0]) }); await e(120); const pronto = document.querySelector('.cv-objetivo').textContent; for (let i = 0; i < 80 && !V.sinSensor; i++) await e(50); await e(250); const b = document.querySelector('.cv-objetivo'), k = b.getBoundingClientRect(), y = b.querySelector('button').getBoundingClientRect(), av = document.querySelector('.cv-aviso').getBoundingClientRect();
      out[que] = { alt: Math.round(x[1]), txt: b.textContent, verde: b.classList.contains('cerca'), vibra: out.vibra, pronto, cabe: k.left >= 0 && k.right <= innerWidth && y.right <= k.right + 1, aviso: !document.querySelector('.cv-aviso').classList.contains('visto') || av.top >= k.bottom }; TG_CIELO.cerrarVista(); }
    try { Object.defineProperty(navigator, 'vibrate', { value: v0, configurable: true }); } catch (x) {}
    out.si = tx('cieloAhiEsta'); out.no = tx('cieloBajoHorizonte'); return out;
  });
  ok(buscado.arriba.txt.includes(buscado.si) && buscado.arriba.verde && buscado.arriba.cabe && buscado.arriba.aviso && [buscado.abajo, buscado.hondo].every(x => x.txt.includes(buscado.no) && !x.txt.includes(buscado.si) && !x.verde && !x.vibra && x.cabe && x.aviso),
     'lo que se busca: si está, «¡Ahí está!»; si se ha puesto, lo dice, y no lo celebra; y su ✕, siempre a la vista', JSON.stringify(buscado));
  ok(!buscado.arriba.pronto.includes(buscado.si) && !/\d°/.test(buscado.arriba.pronto), '   y nada más abrir, antes del primer dato de los sensores, no dice que ya lo ha encontrado', buscado.arriba.pronto);
  /* un iPhone que no sabe donde esta el norte da una vuelta entera a la altura de lo que se busca: pasa por donde cree que esta, y no puede decirlo */
  const perdido = await p.evaluate(async () => {
    const e = ms => new Promise(r => setTimeout(r, ms)), A = Astronomy, t = A.MakeTime(new Date()), o = new A.Observer(28.3009, -16.5106, 2390); let vibra = 0; const v0 = navigator.vibrate, out = {};
    try { Object.defineProperty(navigator, 'vibrate', { value: () => { vibra++; return true; }, configurable: true }); } catch (x) {}
    localStorage.removeItem('tgo_brujula_v1'); const st = TG_CIELO.estado.datos.est.slice(0, 150).map(s => [s, A.Horizon(t, o, s[0] / 15, s[1], 'normal')]).find(x => x[1].altitude > 25 && x[1].altitude < 60), alto = st[1].altitude, az0 = st[1].azimuth;
    const manda = (az, alt, h) => { const x = new Event('deviceorientation'); Object.assign(x, { alpha: ((360 - az + 77) % 360 + 360) % 360, beta: 90 + alt, gamma: 0, absolute: false, webkitCompassHeading: (h % 360 + 360) % 360, webkitCompassAccuracy: 12 }); window.dispatchEvent(x); };
    const V = TG_CIELO.vista({ sinGuia: true, evento: 'deviceorientation', objetivo: { est: st[0] } }), q = s => document.querySelector('#cielo-vista ' + s), dice = () => q('.cv-objetivo').textContent, dichos = new Set(), nombres = new Set(); await e(150);
    for (let i = 0; i < 330; i++) { const az = az0 + 20 + i * 1.2; manda(az, alto, az + 180 + 3.6 + (i % 3) * 0.3); await e(14); if (i > 5) { dichos.add(dice()); nombres.add(q('.cv-nombre').textContent); } }
    out.dichos = [...dichos]; out.nombres = [...nombres]; out.vibra = vibra; out.norte = V.norte;
    for (let i = 0; i < 70; i++) { manda(az0, -50, az0 + 3.6 + (i % 3) * 0.3); await e(14); } for (let i = 0; i < 90; i++) { manda(az0, alto, az0 + 180 + 3.6); await e(14); } await e(500); for (let i = 0; i < 20; i++) { manda(az0, alto, az0 + 180 + 3.6); await e(20); }
    out.luego = dice(); out.nombre = q('.cv-nombre').textContent; out.vibraLuego = vibra; out.si = tx('cieloAhiEsta'); TG_CIELO.cerrarVista(); try { Object.defineProperty(navigator, 'vibrate', { value: v0, configurable: true }); } catch (x) {} return out;
  });
  ok(perdido.dichos.every(x => !x.includes(perdido.si) && !/\d°/.test(x)) && perdido.nombres.join('') === '' && !perdido.vibra && perdido.luego.includes(perdido.si) && perdido.nombre && perdido.vibraLuego === 1, 'sin saber dónde está el norte no dice «¡Ahí está!», ni cuánto falta, ni nombra nada; se baja el móvil, se levanta hacia él, y ahora sí', JSON.stringify(perdido));
  /* comprobar la brujula en un movil pequeno: el aviso de antes no se queda encima del nombre */
  const compr = await p.evaluate(async () => { const e = ms => new Promise(r => setTimeout(r, ms)), V = TG_CIELO.vista({ sinGuia: true }); await e(60); for (let i = 0; i < 100 && !V.tipoEv && !V.sinSensor; i++) await e(10);
    for (let i = 0; i < 8; i++) { const x = new Event('deviceorientationabsolute'); Object.assign(x, { alpha: 200, beta: 125, gamma: 0, absolute: true }); window.dispatchEvent(x); await e(20); }
    const v = document.getElementById('cielo-vista'), antes = v.querySelector('.cv-aviso').classList.contains('visto'); v.querySelector('[data-modo="comprobar"]').click(); await e(120); const r = { antes, caja: !v.querySelector('.cv-comprobar').hidden, aviso: v.querySelector('.cv-aviso').classList.contains('visto') }; TG_CIELO.cerrarVista(); return r; });
  ok(compr.antes && (!compr.caja || !compr.aviso), 'al comprobar la brújula, el aviso de antes se quita de en medio', JSON.stringify(compr));
  await p.setViewportSize({ width: 390, height: 844 });
  ok(!p.err.length, 'sin errores de página', p.err.slice(0, 3).join(' · '));
  await b.close();
  console.log('\nprobar_cielo_encontrar: ' + bien + ' bien, ' + mal + ' mal');
  process.exit(mal ? 1 : 0);
})().catch(e => { console.log('  MAL la prueba se ha parado: ' + String(e && e.message || e).split('\n')[0]); process.exit(1); });
