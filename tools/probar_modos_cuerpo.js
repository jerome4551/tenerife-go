#!/usr/bin/env node
/* Los tres modos: «Su cuerpo» (nota 168, 26-12-2026). modulos/modos-cuerpo.js y .css.
 *
 *   1. el trozo se pide solo con los modos; sin ellos, la pantalla de siempre; si no llega, tambien, y se vuelve a pedir; ningun texto,
 *      dibujo ni pagina le quita el nombre a otro de los modos;
 *   2. la portada: el dibujo con lo de los ultimos 7 dias (contra lo anotado), y cada boton, a su pagina;
 *   3. cada pagina enseña su trozo y nada mas, y entre todas no falta ninguno de los de la pantalla entera;
 *   4. «atras», con la flecha y con el boton del movil: una hoja, una pagina de dentro, la portada y lo que habia; los botones de dentro
 *      que llevan a otra pagina; la barra de abajo; el SOS encima, y se vuelve;
 *   5. la abra quien la abra: el Inicio, «Más», abrirCuerpo() con lo que le pidan, el asistente, el perfil; y la visita guiada, entera;
 *   6. lo anotado no se toca al pasear; anotar una serie se ve en la portada; el modo y el idioma cambian con la pantalla abierta; el tema
 *      de dia o de noche que se eligio sigue guardado, y sin modos es el que manda;
 *   7. anchos, idiomas y modos: nada se sale, nada se corta, ninguna palabra se parte, y lo que se toca mide 44 px;
 *   8. el contraste (WCAG AA), en las paginas, en las hojas (con las de la sesion guiada), en el video y en el aviso de abajo;
 *   9. los textos, en los once idiomas; un titulo por pagina y todos los botones con nombre.
 *
 *     node tools/probar_modos_cuerpo.js PUERTO [rapido]      (con la app servida en ese puerto, como en tools/auditar.sh)
 * Para mirar un trozo: SOLO=7 (secciones), ANCHOS=320, IDI=de, PAGS=grupos y TODO=1 (la lista entera de lo que falla), delante de la orden. */
'use strict';
const path = require('path'), fs = require('fs');
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2] || '8766', RAPIDO = process.argv[3] === 'rapido', SOLO = (process.env.SOLO || '').split(',').filter(Boolean);
const BASE = 'http://127.0.0.1:' + PUERTO + '/', APP = BASE + 'index.html', RAIZ = path.join(__dirname, '..');
const MODOS = ['aventura', 'oro', 'jerome'], IDIOMAS = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
let bien = 0, malos = 0; const errores = [];
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)).slice(0, process.env.TODO ? 20000 : 460) : '')); }
};
const espera = (p, ms) => p.waitForTimeout(ms), toca1 = n => !SOLO.length || SOLO.indexOf(String(n)) >= 0;

/* unas cuantas series, un rato andando y dos ejercicios con peso, de los ultimos dias: lo que lee modulos/cuerpo.js */
const ANOTADO = () => {
  const d = n => { const f = new Date(Date.now() - n * 864e5); return f.getFullYear() + '-' + String(f.getMonth() + 1).padStart(2, '0') + '-' + String(f.getDate()).padStart(2, '0'); }, t = n => Date.now() - n * 864e5;
  localStorage.setItem('tenerife.cuerpo', JSON.stringify({ v: 1, series: [{ d: d(0), g: 'pecho', n: 3, t: t(0) }, { d: d(1), g: 'dorsal', n: 6, t: t(1) }, { d: d(2), g: 'cuadriceps', n: 11, t: t(2) }, { d: d(20), g: 'biceps', n: 5, t: t(20) }], mov: [{ d: d(1), tipo: 'senderismo', min: 90, km: 9.5, int: 'm', t: t(1) }] }));
};
/* …y, para corregirlo (27-12-2026), un ejercicio de dos grupos y las flexiones, de ayer: se ponen al ir a ver sus dos formularios */
const CON_EJERCICIO = () => {
  const s = JSON.parse(localStorage.getItem('tenerife.cuerpo')), a = s.series[1]; if (s.series.some(x => x.e)) return;
  [['pecho', 'press-mancuernas-juntas', 0, 12.5], ['triceps', 'press-mancuernas-juntas', 1, 12.5], ['pecho', 'flexion', 5000]].forEach(([g, e, k, kg]) => s.series.push({ d: a.d, g, n: 3, t: a.t + 1000 + k, e, r: 12, kg }));
  localStorage.setItem('tenerife.cuerpo', JSON.stringify(s));
};

(async () => {
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-proxy-server'] });
  async function contexto(w, h, quieto) {
    const ctx = await b.newContext({ viewport: { width: w || 390, height: h || 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block', timezoneId: 'Atlantic/Canary', locale: 'es-ES', reducedMotion: quieto ? 'reduce' : 'no-preference' });
    await ctx.route('**/*', r => { const u = r.request().url(); return u.startsWith(BASE) || /^(blob|data):/.test(u) ? r.continue() : r.abort(); }); return ctx;
  }
  async function abrir(ctx, m, lg, o) {
    o = o || {}; const p = await ctx.newPage();
    p.on('pageerror', e => errores.push((m || 'sin modo') + ': ' + String(e && e.stack || e).slice(0, 260))); p.on('console', x => { if (/\[modos\]/.test(x.text()) && !o.conAvisos) errores.push('aviso: ' + x.text().slice(0, 200)); });
    await p.addInitScript(([m, l, g]) => {
      if (location.protocol === 'about:' || sessionStorage.getItem('puesto')) return; sessionStorage.setItem('puesto', '1');
      localStorage.clear(); localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tg_lang', l); localStorage.setItem('tenerife.cuerpo.3d', 'no'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); Object.keys(g).forEach(k => localStorage.setItem(k, g[k]));
      if (m) { localStorage.setItem('tenerife.modos', '1'); localStorage.setItem('tenerife.modo', JSON.stringify({ v: 1, m: m })); }
    }, [m, lg || 'es', o.guardado || {}]);
    if (o.anotado) await p.addInitScript(ANOTADO);
    await p.addInitScript(() => { window.TG_CUERPO_SIN_FIESTA = true; });
    await p.goto(APP + (o.hash || ''), { waitUntil: 'load' }); if (m) await p.waitForFunction(() => window.TG_MODOS && TG_MODOS.modo());
    if (m && !o.sinTrozo) await p.waitForFunction(() => TG_MODOS.cuerpo, null, { timeout: 25000 });
    await espera(p, 300); await p.tap('#v19-welcome-start').catch(() => {}); await espera(p, 650); return p;
  }
  const pag = p => p.evaluate(() => TG_MODOS.hoy.paginas().join('>') + (window.TG_CUERPO && TG_CUERPO.abierto() ? '|' + (TG_MODOS.cuerpo.paginas().join('>') || 'entera') + (document.getElementById('tgc-hoja').hidden ? '' : '|hoja') : ''));
  const portada = async p => { await p.evaluate(() => { if (window.TG_CUERPO && TG_CUERPO.abierto()) TG_CUERPO.cerrar(); }); await espera(p, 120); await p.evaluate(() => TG_MODOS.util.ABRE.cuerpo()); await p.waitForSelector('.mb-mus svg', { timeout: 20000 }); await espera(p, 200); };
  const ve = async (p, v) => { if (v === 'portada') { await portada(p); return; } await p.evaluate(v => TG_MODOS.cuerpo.ira(v), v); await p.waitForFunction(v => window.TG_CUERPO && TG_CUERPO.abierto() && TG_MODOS.cuerpo.paginas().slice(-1)[0] === v, v, { timeout: 20000 }); await espera(p, 260); };
  const atras = async p => { await p.goBack({ timeout: 2500 }).catch(() => {}); await espera(p, 420); }, txt = (p, s) => p.evaluate(x => { const e = document.querySelector(x); return e ? e.innerText.replace(/\s+/g, ' ').trim() : null; }, s);
  const encima = (p, s) => p.evaluate(s => { const e = document.elementFromPoint(innerWidth / 2, innerHeight / 3); return !!e && !!e.closest(s); }, s);
  const toca = async (p, s) => { await p.evaluate(x => { const e = document.querySelector(x); if (!e) throw new Error('no hay ' + x); if (!e.closest('.mo-pie, .mo-cab2, .v19-bottom-nav')) e.scrollIntoView({ block: 'center' }); }, s); await espera(p, 80); await p.tap(s, { timeout: 4000 }); await espera(p, 450); };
  const VISTAS = ['grupos', 'buscar', 'sesion', 'deportes', 'sellos', 'figura', 'comida', 'evolucion', 'preguntar'];
  /* las hojas, y lo que hay que hacer para verlas; y la sesion, con su sitio y su nivel elegidos */
  const HOJAS = {
    'h-grupo': async p => { await ve(p, 'grupos'); await p.evaluate(() => document.querySelector('#tgc-lista button[data-g="pecho"]').click()); await p.waitForSelector('#tgc-ej-lista .tgc-ej-fila', { timeout: 20000 }); await p.evaluate(() => { const b = document.querySelector('#tgc-ej-niv [data-v="0"]'); if (b.getAttribute('aria-pressed') !== 'true') b.click(); }); },
    'h-filtros': async p => { await HOJAS['h-grupo'](p); await p.evaluate(() => { document.querySelector('#tgc-ej-niv [data-v="1"]').click(); const q = document.getElementById('tgc-ej-buscar'); q.value = document.querySelector('#tgc-ej-lista .tgc-ej-nombre') ? 'zzz' : ''; q.dispatchEvent(new Event('input', { bubbles: true })); q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); }); },
    'h-ejercicio': async p => { await HOJAS['h-grupo'](p); await p.evaluate(() => document.querySelector('#tgc-ej-lista [data-id="flexion"]').click()); await p.waitForSelector('.tgv-escena svg', { timeout: 20000 }); await espera(p, 200); },
    'h-pausa': async p => { await HOJAS['h-ejercicio'](p); await p.evaluate(() => { const s = document.querySelectorAll('.tgv-mandos .tgv-btn')[2]; s.click(); s.click(); s.click(); }); await espera(p, 200); },
    'h-corregir': async p => { await p.evaluate(CON_EJERCICIO); await HOJAS['h-grupo'](p); await p.evaluate(() => [...document.querySelectorAll('#tgc-hist .tgc-hist-ed')].find(b => b.dataset.i === '4').click()); await espera(p, 150); },
    'h-corregir-ej': async p => { await p.evaluate(CON_EJERCICIO); await HOJAS['h-ejercicio'](p); await p.evaluate(() => document.getElementById('tgc-ej-corregir').click()); await espera(p, 150); },
    'h-mov': async p => { await ve(p, 'deportes'); await p.evaluate(() => TG_CUERPO.anotarMovimiento()); await espera(p, 200); },
    'h-cifras': async p => { await ve(p, 'deportes'); await p.evaluate(() => document.getElementById('tgc-cifras-link').click()); await espera(p, 200); },
    's-sesion': async p => { await ve(p, 'sesion'); await p.evaluate(async () => { const e = ms => new Promise(f => setTimeout(f, ms)); document.querySelector('#tgc-plan-sitios button[data-v="casa"], #tgc-plan-sitios button:nth-child(2)').click(); await e(500); const n = document.querySelector('#tgc-plan-niveles button'); if (n) n.click(); await e(700); }); await espera(p, 300); },
    /* la sesion guiada (27-12-2026): una serie, su descanso y el final. Lo que anota se quita de lo guardado nada mas verlo: la hoja sigue igual, y la
       siguiente vez que se abre «Su cuerpo» lee lo de siempre */
    's-guia': async p => { await HOJAS['s-sesion'](p); await p.evaluate(() => document.getElementById('tgc-ses-guia').click()); await p.waitForSelector('#tgc-pag-guia:not([hidden])', { timeout: 20000 }); await espera(p, 760); },
    's-guia-descanso': async p => { await HOJAS['s-guia'](p); await p.evaluate(() => { const a = localStorage.getItem('tenerife.cuerpo'); document.getElementById('tgc-guia-si').click(); localStorage.setItem('tenerife.cuerpo', a); if (document.getElementById('tgc-guia-cifra').hidden) throw new Error('la primera serie de la sesion no da paso a su descanso'); }); await espera(p, 120); },
    's-guia-final': async p => { await HOJAS['s-guia-descanso'](p); await p.evaluate(() => { const $ = i => document.getElementById(i); while (!$('tgc-guia-sig').disabled) $('tgc-guia-sig').click(); }); await espera(p, 760); await p.evaluate(() => document.getElementById('tgc-guia-otro').click()); await p.waitForSelector('#tgc-guia-fin:not([hidden])', { timeout: 20000 }); await espera(p, 120); },
    's-buscar': async p => { await ve(p, 'buscar'); await p.evaluate(() => { const q = document.getElementById('tgc-todo-buscar'); q.value = '1'; q.dispatchEvent(new Event('input', { bubbles: true })); }); await p.waitForFunction(() => !/…/.test(document.getElementById('tgc-todo-estado').textContent), null, { timeout: 20000 }); await p.evaluate(() => { const q = document.getElementById('tgc-todo-buscar'); q.value = document.querySelector('#tgc-lista .tgc-fila-nom, #tgc-lista button').textContent.trim().slice(0, 3); q.dispatchEvent(new Event('input', { bubbles: true })); }); await espera(p, 150); },
    's-comida': async p => { await ve(p, 'comida'); await p.evaluate(() => { const b = document.getElementById('tgc-com-empezar'); if (b.getClientRects().length) b.click(); }); await espera(p, 150); },
    's-respuesta': async p => { await ve(p, 'preguntar'); await p.waitForSelector('#tgc-sugeridas button', { timeout: 20000 }); await p.evaluate(() => document.querySelector('#tgc-sugeridas button').click()); await espera(p, 300); }
  };
  const pon = async (p, g) => { await p.evaluate(() => { if (window.TG_CUERPO && TG_CUERPO.abierto()) TG_CUERPO.cerrar(); }); await espera(p, 60); if (HOJAS[g]) await HOJAS[g](p); else await ve(p, g); };
  const TODAS = ['portada'].concat(VISTAS, Object.keys(HOJAS));

  if (toca1(1)) {
    console.log('\n1. El trozo');
    const trozos = fs.readdirSync(path.join(RAIZ, 'modulos')).filter(f => /^modos.*\.js$/.test(f)).map(f => fs.readFileSync(path.join(RAIZ, 'modulos', f), 'utf8'));
    const choca = re => { const v = {}, r = []; trozos.forEach(s => [...s.matchAll(re)].map(m => m[1]).forEach(k => { if (v[k]) r.push(k); v[k] = 1; })); return Object.keys(v).length > 20 ? r : ['no se leen']; };
    const chocan = [choca(/\bPINTA\.([a-z]+) *=(?!=)/g).filter(k => k !== 'casa' && k !== 'ab'), choca(/^\s*'?([a-z][a-z0-9-]*)'?: '<(?:path|circle|rect|line|poly|ellipse)/gm), choca(/^\s*"([A-Za-z0-9_]+)": \{"es":/gm)];
    ok(!chocan[1].length && !chocan[2].length && chocan[0].indexOf('cuerpo') < 0, 'ninguna pagina, ningun dibujo y ningun texto le quita el nombre a otro de los modos', chocan);
    const ctx = await contexto(); let p = await abrir(ctx, null, 'es', { guardado: { 'tenerife.cuerpo.tema': 'noche' } });
    ok(await p.evaluate(async () => { await abrirCuerpo(); await new Promise(f => setTimeout(f, 500)); const e = document.getElementById('cuerpo-panel'), ve = s => document.querySelector(s).getClientRects().length > 0; return !performance.getEntriesByType('resource').some(r => /modos-cuerpo/.test(r.name)) && !document.getElementById('mo-hoy') && TG_CUERPO.abierto() && ve('#tgc-top') && ve('#tgc-modos') && ve('#tgc-plan-btn') && ve('#tgc-grupos-tit') && !document.getElementById('mb-cab') && e.dataset.tema === 'noche' && getComputedStyle(e).backgroundColor === 'rgb(15, 17, 23)'; }), 'sin modos: ni se pide, y la pantalla es la de siempre, con su tema de noche');
    await ctx.route(/modos-cuerpo\.js/, r => r.abort()); p = await abrir(ctx, 'oro', 'es', { sinTrozo: true, conAvisos: true }); await espera(p, 1700); await p.evaluate(() => TG_MODOS.util.ABRE.cuerpo()); await p.waitForFunction(() => window.TG_CUERPO && TG_CUERPO.abierto(), null, { timeout: 20000 }); await espera(p, 300);
    ok(await p.evaluate(() => !TG_MODOS.cuerpo && document.querySelector('#tgc-modos').getClientRects().length > 0), 'si el trozo no llega, la pantalla de siempre'); await p.evaluate(() => { TG_CUERPO.cerrar(); if (window.TG_PERFIL) TG_PERFIL.cerrar(); });
    await ctx.unroute(/modos-cuerpo\.js/); ok(await p.waitForFunction(() => window.TG_MODOS.cuerpo, null, { timeout: 60000 }).then(() => true, () => false), '…y se vuelve a pedir hasta que llega');
    /* recien subida una version, el service worker puede dar el cuerpo.js de la de antes: sin lo que usan las paginas nuevas */
    await ctx.route(/modulos\/cuerpo\.js/, r => { const t = fs.readFileSync(path.join(RAIZ, 'modulos/cuerpo.js'), 'utf8'), v = t.replace(/^    mapa: mapa,$/m, ''); r.fulfill({ status: 200, contentType: 'text/javascript; charset=utf-8', body: v === t ? 'throw new Error("la prueba no quita nada")' : v }); });
    p = await abrir(ctx, 'jerome', 'es', { sinTrozo: true }); await p.waitForFunction(() => window.TG_MODOS && TG_MODOS.cuerpo, null, { timeout: 60000 }); const viejo = []; for (const f of [() => abrirCuerpo({ modo: 'comida' }), () => { TG_MODOS.util.ABRE.cuerpo(); }]) { await p.evaluate(f); await p.waitForFunction(() => window.TG_CUERPO && TG_CUERPO.abierto(), null, { timeout: 20000 }).catch(() => {}); await espera(p, 300); viejo.push(await p.evaluate(() => [TG_CUERPO.abierto(), document.querySelector('#tgc-modos').getClientRects().length > 0, TG_MODOS.hoy.paginas().length].join())); await p.evaluate(() => TG_CUERPO.cerrar()); await espera(p, 300); }
    ok(viejo.every(x => x === 'true,true,0'), 'con el cuerpo.js de la version de antes, la pantalla de siempre', viejo); await ctx.close();
  }

  if (toca1(2)) {
    console.log('\n2. La portada');
    const ctx = await contexto(), p = await abrir(ctx, 'aventura', 'es', { anotado: true }); await portada(p);
    const q = await p.evaluate(() => { const R = {}; document.querySelectorAll('.mb-dib [data-g]').forEach(e => { R[e.getAttribute('data-g')] = (e.getAttribute('class') || '') + ' ' + (e.getAttribute('data-n') || ''); }); return { n: document.querySelector('.mb-mus .n').textContent, gs: Object.keys(R).length, mudo: document.querySelector('.mb-dib svg').getAttribute('aria-hidden'), nombre: document.querySelector('.mb-dib').getAttribute('aria-label'), html: document.querySelector('.mb-dib').innerHTML.length }; });
    ok(q.n === '20 series' && q.mudo === 'true' && q.nombre && q.html > 5000, 'el dibujo entero y las series de los ultimos 7 dias (3 + 6 + 11, y no las 5 de hace 20)', q);
    for (const [op, debe] of [['buscar', 'cuerpo|buscar'], ['dibujo', 'cuerpo|grupos'], ['grupos', 'cuerpo|grupos'], ['figura', 'cuerpo|figura'], ['evolucion', 'cuerpo|evolucion'], ['deportes', 'cuerpo|deportes'], ['comida', 'cuerpo|comida'], ['sellos', 'cuerpo|sellos'], ['preguntar', 'cuerpo|preguntar'], ['principal', 'cuerpo|sesion']]) {
      await portada(p); await toca(p, '#mo-hoy [data-op="' + op + '"]'); await espera(p, 300); const r = await pag(p); if (r !== debe) ok(false, 'el boton «' + op + '»', [r, debe]); else bien++;
      if (op === 'buscar') ok(await p.evaluate(() => document.activeElement.id === 'tgc-todo-buscar'), 'el buscador se abre con el cursor puesto');
      if (op === 'principal') ok(await p.evaluate(() => !document.getElementById('tgc-plan-cuerpo').hidden && document.querySelectorAll('#tgc-plan-lista li').length > 0), '«¿Qué entreno hoy?», ya abierto');
    }
    console.log('  OK  cada boton, a su pagina'); await ctx.close();
  }

  if (toca1(3)) {
    console.log('\n3. Cada pagina, su trozo');
    const ctx = await contexto(), p = await abrir(ctx, 'jerome', 'es', { anotado: true }), vistos = {};
    const DEBE = { grupos: 'tgc-escena tgc-leyenda tgc-grupos', buscar: 'tgc-grupos', sesion: 'tgc-plan', deportes: 'tgc-deporte tgc-resumen tgc-hoy-isla tgc-isla tgc-send', sellos: 'tgc-sellos tgc-postal', figura: 'tgc-escena tgc-editor', comida: 'tgc-com', evolucion: 'tgc-evo-montaje tgc-fuerza', preguntar: 'tgc-asis' };
    for (const v of VISTAS) { await ve(p, v); const l = await p.evaluate(() => [...document.querySelectorAll('#tgc-escena, #tgc > div[id^="tgc-vista"] > *')].filter(e => e.getClientRects().length && e.getBoundingClientRect().height > 1).map(e => e.id)); l.forEach(x => { vistos[x] = 1; }); if (l.join(' ') !== DEBE[v]) ok(false, v, l); else bien++;
      const c = await p.evaluate(() => { const P = document.getElementById('cuerpo-panel'), r = P.getBoundingClientRect(), n = document.querySelector('.v19-bottom-nav').getBoundingClientRect(), e = document.elementFromPoint(innerWidth / 2, innerHeight - 20); return [Math.abs(r.bottom - n.top) < 14, !!e && !!e.closest('.v19-bottom-nav'), P.querySelectorAll('.mo-cab2 .mo-pil').length, (document.querySelector('.v19-nav-item.active') || {}).id, P.getAttribute('aria-labelledby') === 'mb-h1' && document.getElementById('mb-h1').textContent.length > 3, document.activeElement.id]; }); if (!c[0] || !c[1] || c[2] !== 4 || c[3] !== 'mo-nav-mas' || !c[4]) ok(false, v + ': la cabecera, el titulo y la barra', c); }
    ok(true, 'las nueve, con lo suyo y nada mas, con la cabecera y la barra de abajo de todos');
    const faltan = await p.evaluate(v => [...document.querySelectorAll('#tgc > div[id^="tgc-vista"] > *')].map(e => e.id).filter(id => !v[id]), vistos); ok(!faltan.length, 'y entre las nueve, la pantalla entera', faltan);
    ok(await p.evaluate(() => ['tgc-borrar', 'tgc-aviso', 'tgc-ia', 'tgc-privacidad'].every(i => document.getElementById(i).getClientRects().length > 0)), 'los avisos y «Borrar los datos», al pie');
    const altura = []; for (const m of MODOS) { await p.evaluate(x => TG_MODOS.aplicar(x, true), m); await ve(p, 'deportes'); const t = await p.evaluate(() => { const c = id => { const R = document.createRange(); R.selectNodeContents(document.getElementById(id)); const r = R.getClientRects()[0]; return (r.top + r.bottom) / 2; }; return Math.round((c('tgc-cifras-link') - c('tgc-resumen-tit')) * 10) / 10; });
      await ve(p, 'sellos'); const s = await p.evaluate(() => { const x = q => document.querySelector(q).getBoundingClientRect().left; return Math.round(x('#tgc-sellos-lista .tgc-sello') - x('#tgc-sellos-tit')); }); altura.push([m, t, s]); }
    ok(altura.every(x => Math.abs(x[1]) < 2 && Math.abs(x[2]) < 2), '«Las cifras», a la altura de su titulo, y el primer sello, debajo del suyo', altura); await ctx.close();
  }

  if (toca1(4)) {
    console.log('\n4. «Atrás»');
    const ctx = await contexto(), p = await abrir(ctx, 'oro', 'es', { anotado: true }), pasos = async (t, l) => { for (const [hace, debe] of l) { if (hace === 'atras') await atras(p); else if (typeof hace === 'string') await toca(p, hace); else { await p.evaluate(hace); await espera(p, 500); } const r = await pag(p); if (r !== debe) { ok(false, t, [String(hace).slice(0, 70), 'sale', r, 'y era', debe]); return; } } ok(true, t); };
    await p.evaluate(() => TG_MODOS.ir('mas')); await portada(p);
    await pasos('con el boton del movil: la ficha, el grupo, la pagina, la portada y «Más»', [['#mo-hoy [data-op="grupos"]', 'cuerpo|grupos'], ['#tgc-lista button[data-g="pecho"]', 'cuerpo|grupos|hoja'], [() => document.querySelector('#tgc-ej-lista [data-id="flexion"]').click(), 'cuerpo|grupos|hoja'], ['atras', 'cuerpo|grupos|hoja'], ['atras', 'cuerpo|grupos'], ['atras', 'cuerpo'], ['atras', '']]);
    ok(await p.evaluate(() => TG_MODOS.vista()) === 'mas', '…donde se estaba', await p.evaluate(() => TG_MODOS.vista()));
    /* abierta de golpe en una pagina, desde fuera: la portada queda debajo, tambien en el historial */
    await p.evaluate(() => TG_MODOS.ir('inicio')); await espera(p, 200); await pasos('abierta de golpe en una pagina, y con una hoja: «atrás» pasa por cada una, una sola vez', [[() => abrirCuerpo({ modo: 'comida' }), 'cuerpo|comida'], ['atras', 'cuerpo'], ['atras', ''], [() => TG_MODOS.cuerpo.ira('grupos'), 'cuerpo|grupos'], ['#tgc-lista button[data-g="biceps"]', 'cuerpo|grupos|hoja'], ['atras', 'cuerpo|grupos'], ['atras', 'cuerpo'], ['atras', '']]); ok(await p.evaluate(() => TG_MODOS.vista()) === 'inicio', '…y se acaba donde se estaba');
    await portada(p); await pasos('con la flecha de la cabecera', [['#mo-hoy [data-op="comida"]', 'cuerpo|comida'], ['#mb-cab .mo-atras', 'cuerpo'], ['#mo-hoy .mo-atras', '']]);
    await portada(p); await pasos('una pregunta desde la sesion es otra pagina, y se vuelve a la sesion', [['#mo-hoy [data-op="principal"]', 'cuerpo|sesion'], ['#tgc-plan-porque', 'cuerpo|sesion>preguntar'], ['atras', 'cuerpo|sesion'], ['#tgc-plan-porque', 'cuerpo|sesion>preguntar'], ['#mb-cab .mo-atras', 'cuerpo|sesion'], ['atras', 'cuerpo'], ['atras', '']]);
    await portada(p); await pasos('un musculo desde una respuesta: su hoja encima de los grupos, y vuelta', [['#mo-hoy [data-op="preguntar"]', 'cuerpo|preguntar'], [() => { const b = document.createElement('button'); b.dataset.g = 'pecho'; b.id = 'prueba-g'; document.getElementById('tgc-vista-preguntar').appendChild(b); b.click(); b.remove(); }, 'cuerpo|preguntar>grupos|hoja'], ['atras', 'cuerpo|preguntar>grupos'], ['atras', 'cuerpo|preguntar'], ['atras', 'cuerpo'], ['atras', '']]);
    await portada(p); await pasos('«Listo» del aspecto lleva a los musculos', [['#mo-hoy [data-op="figura"]', 'cuerpo|figura'], ['#tgc-listo', 'cuerpo|figura>grupos'], ['atras', 'cuerpo|figura'], ['atras', 'cuerpo'], ['atras', '']]);
    /* la barra de abajo, con dos paginas de dentro: se cierra todo, y «atras» no tropieza con lo que habia */
    await p.evaluate(() => TG_MODOS.ir('inicio')); await espera(p, 200); await portada(p); await toca(p, '#mo-hoy [data-op="principal"]'); await toca(p, '#tgc-plan-porque'); await toca(p, '#mo-nav-mapa'); await espera(p, 700); ok(await pag(p) === '' && await p.evaluate(() => TG_MODOS.vista()) === 'mapa' && await encima(p, '#map'), 'la barra de abajo lo cierra y va a lo suyo', [await pag(p), await p.evaluate(() => TG_MODOS.vista())]);
    await atras(p); ok(await p.evaluate(() => TG_MODOS.vista()) === 'inicio' && await pag(p) === '', '…y «atrás» desde el mapa va al Inicio, a la primera', [await p.evaluate(() => TG_MODOS.vista()), await pag(p)]);
    /* el SOS, encima */
    await portada(p); await toca(p, '#mo-hoy [data-op="sellos"]'); await toca(p, '#mb-cab .mo-sos'); await espera(p, 500); ok(await encima(p, '#mo-hoy.alto') && /^cuerpo>sos\|sellos/.test(await pag(p)), 'el SOS se abre encima', [await pag(p)]); await atras(p); ok(await encima(p, '#cuerpo-panel') && await pag(p) === 'cuerpo|sellos', '…y al volver esta lo que habia', [await pag(p), await p.evaluate(() => document.getElementById('mo-hoy').className)]); await atras(p); ok(await pag(p) === 'cuerpo' && await encima(p, '#mo-hoy'), '…y luego la portada', await pag(p));
    /* cerrada de golpe con una ficha abierta: ni una entrada de mas en el historial. Y recargada la pagina con ella abierta (Safari lo hace solo
       si le falta memoria): el historial vuelve con las marcas de antes, y al abrirla otra vez «atrás» no la cerraba */
    const sin = () => p.evaluate(async () => { for (let i = 0; i < 60 && (history.state || {}).tgPanel; i++) await new Promise(f => setTimeout(f, 50)); return history.state; });
    await p.evaluate(() => { TG_MODOS.hoy.cerrar(); TG_MODOS.ir('inicio'); }); await espera(p, 500); await HOJAS['h-ejercicio'](p); const abierta = await pag(p); await p.evaluate(() => TG_CUERPO.cerrar()); await espera(p, 400); await p.evaluate(() => TG_MODOS.hoy.cerrar()); await espera(p, 500); const limpio = await sin(); ok(abierta === 'cuerpo|grupos|hoja' && limpio === null, 'cerrada con una ficha abierta, no queda nada suyo en el historial', [abierta, limpio]);
    await ve(p, 'comida'); await p.reload({ waitUntil: 'load' }); await p.waitForFunction(() => window.TG_MODOS && TG_MODOS.cuerpo, null, { timeout: 60000 }); await espera(p, 500);
    await pasos('recargada la pagina con ella abierta, y abierta otra vez: «atrás» la cierra igual', [[() => abrirCuerpo({ modo: 'comida' }), 'cuerpo|comida'], ['atras', 'cuerpo'], ['atras', '']]);
    await ctx.close();
  }

  if (toca1(5)) {
    console.log('\n5. Quien la abre');
    const ctx = await contexto(), p = await abrir(ctx, 'aventura', 'es', { anotado: true }), cierra = async () => { await p.evaluate(() => { if (TG_CUERPO.abierto()) TG_CUERPO.cerrar(); }); await espera(p, 200); await p.evaluate(() => { TG_MODOS.hoy.cerrar(); const f = document.getElementById('perfil-panel'); if (f && !f.hidden) TG_PERFIL.cerrar(); }); await espera(p, 300); };
    await p.evaluate(() => [...document.querySelectorAll('#mo-inicio button')].find(x => /Entrenar/.test(x.textContent)).click()); await p.waitForSelector('.mb-mus svg', { timeout: 20000 }); ok(await pag(p) === 'cuerpo', 'el Inicio'); await cierra();
    await p.evaluate(() => { TG_MODOS.ir('mas'); document.querySelector('#mo-mas [data-f="cuerpo"]').click(); }); await espera(p, 500); ok(await pag(p) === 'cuerpo', '«Más»'); await cierra();
    for (const [t, f, debe] of [['abrirCuerpo()', () => abrirCuerpo(), 'cuerpo'], ['abrirCuerpo({ modo: comida })', () => abrirCuerpo({ modo: 'comida' }), 'cuerpo|comida'], ['abrirCuerpo({ modo: evolucion, mov })', () => abrirCuerpo({ modo: 'evolucion', mov: true }), 'cuerpo|evolucion|hoja'], ['TG_CUERPO.abrir()', () => TG_CUERPO.abrir(), 'cuerpo'], ['TG_CUERPO.preguntar', () => TG_CUERPO.preguntar('agujetas'), 'cuerpo|preguntar']]) { await p.evaluate(f); await espera(p, 900); const r = await pag(p); ok(r === debe, t, [r, debe]); if (/preguntar/.test(t)) ok(await p.evaluate(() => document.querySelectorAll('#tgc-charla > li').length > 0), '…con la pregunta ya hecha'); await cierra(); }
    /* desde el perfil de siempre (hasta que tenga sus paginas) */
    await p.evaluate(() => { abrirPerfil(); }); await p.waitForFunction(() => { const f = document.getElementById('perfil-panel'); return f && !f.hidden; }, null, { timeout: 9000 }).catch(() => {}); if (await p.evaluate(() => { const f = document.getElementById('perfil-panel'); return !!f && !f.hidden && !!document.getElementById('tgp-cuerpo-abrir'); })) { await p.evaluate(() => { TG_PERFIL.pestana('cuerpo'); document.getElementById('tgp-cuerpo-abrir').click(); }); await espera(p, 800); ok(await pag(p) === 'cuerpo' && await encima(p, '#mo-hoy'), '«Abrir» del perfil: la portada, a la vista', await pag(p)); } await cierra();
    /* con algo abierto debajo que la taparia (las guaguas), la portada sube por encima de todo; y lo de dentro, por encima de ella: la tapaba */
    await p.evaluate(() => toggleBusPanel()); await p.waitForFunction(() => { const e = document.getElementById('bus-panel'); return !!e && e.getClientRects().length > 0; }, null, { timeout: 20000 }); await espera(p, 600);
    await p.evaluate(() => abrirCuerpo({ modo: 'comida' })); await espera(p, 1000); const capas = [await encima(p, '#cuerpo-panel')]; await atras(p); await espera(p, 200); capas.push(await pag(p) === 'cuerpo' && await encima(p, '#mo-hoy')); await atras(p); await espera(p, 200); capas.push(await pag(p) === '' && await encima(p, '#bus-panel'));
    ok(capas.every(Boolean), 'con las guaguas abiertas debajo: la pagina de dentro, encima; «atras», la portada; y «atras», las guaguas', capas); await atras(p); await espera(p, 400);
    /* y desde las paginas del cielo (nota 174) */
    await p.evaluate(() => document.getElementById('cielo-btn').click()); await p.waitForFunction(() => TG_MODOS.hoy.paginas().join() === 'cielo', null, { timeout: 20000 }); await espera(p, 400); await p.evaluate(() => abrirCuerpo({ modo: 'comida' })); await espera(p, 1000); const del = [await pag(p)]; await atras(p); del.push(await pag(p)); await atras(p); del.push(await pag(p)); ok(del.join() === 'cielo>cuerpo|comida,cielo>cuerpo,cielo', 'y desde el cielo: la pagina, la portada y otra vez el cielo', del); await cierra();
    /* la visita guiada baja por la pantalla entera */
    await p.evaluate(() => TG_GUIA_CARGAR().then(() => TG_GUIA.iniciar('cuerpo'))); await p.waitForFunction(() => window.TG_GUIA && TG_GUIA.estado().abierto, null, { timeout: 20000 }); await espera(p, 900); const vio = [], sin = [];
    for (let i = 0; i < 40; i++) { const e = await p.evaluate(() => { const s = TG_GUIA.estado(), t = TG_GUIA.tours.cuerpo, l = [].concat(...t.capitulos.map(c => c.pasos)), q = l.find(x => x.k === s.paso); return { ab: s.abierto, k: s.paso, ve: !q || !q.sel || [...document.querySelectorAll(q.sel)].some(x => { const r = x.getBoundingClientRect(); return r.width > 4 && r.bottom > 0 && r.top < innerHeight; }) }; }); if (!e.ab) break; if (vio.indexOf(e.k) < 0) { vio.push(e.k); if (!e.ve) sin.push(e.k); } await p.keyboard.press('ArrowRight'); await espera(p, 650); if (e.k === 'guiaCuFin') break; }
    ok(vio.length >= 15 && !sin.length && vio.indexOf('guiaCuArriba') < 0 && vio.indexOf('guiaCuFin') >= 0, 'la visita guiada, entera: ' + vio.length + ' pasos, y lo que señala esta a la vista', [vio, sin]); await p.evaluate(() => TG_GUIA.cerrar()); await cierra(); await ctx.close();
  }

  if (toca1(6)) {
    console.log('\n6. Lo anotado, el modo y el idioma');
    const ctx = await contexto(), p = await abrir(ctx, 'jerome', 'es', { anotado: true, guardado: { 'tenerife.cuerpo.tema': 'noche' } }), lee = () => p.evaluate(() => { const d = JSON.parse(localStorage.getItem('tenerife.cuerpo')); return JSON.stringify([d.series, d.mov]); }), antes = await lee();
    for (const v of VISTAS) await ve(p, v); ok(await lee() === antes, 'pasear por las nueve paginas no anota ni cambia nada');
    ok(await p.evaluate(() => localStorage.getItem('tenerife.cuerpo.tema')) === 'noche' && await p.evaluate(() => document.getElementById('cuerpo-panel').dataset.tema) === 'dia', 'el tema de noche sigue guardado, y aqui no manda');
    await portada(p); await ve(p, 'grupos'); await p.evaluate(() => document.querySelector('#tgc-lista button[data-g="biceps"]').click()); await espera(p, 400); await p.evaluate(() => document.getElementById('tgc-guardar').click()); await espera(p, 300); await atras(p); await atras(p); await espera(p, 200); ok(await pag(p) === 'cuerpo' && await txt(p, '.mb-mus .n') === '21 series', 'una serie mas, y la portada la cuenta al volver', [await pag(p), await txt(p, '.mb-mus .n')]);
    await ve(p, 'comida'); await p.evaluate(() => TG_MODOS.aplicar('aventura', true)); await espera(p, 400); const c1 = await p.evaluate(() => { const e = document.getElementById('cuerpo-panel'); return [getComputedStyle(e).backgroundColor, !!e.querySelector('#mb-tit .mo-int-f'), TG_MODOS.cuerpo.paginas().join()]; }); ok(c1[0] === 'rgb(13, 25, 52)' && c1[1] && c1[2] === 'comida', 'cambiar de modo con la pagina abierta: sigue en ella, vestida del nuevo', c1);
    await p.evaluate(() => setLang('de')); await espera(p, 600); const c2 = await p.evaluate(() => [document.getElementById('mb-h1').textContent, document.querySelector('#mb-cab .mo-marca').textContent, document.getElementById('tgc-com-empezar').textContent.trim()]); ok(c2[0] === 'Ihre Ernährung' && c2[1] === 'Ihr Körper' && c2[2] === 'Mit dem Notieren beginnen', 'y de idioma', c2);
    /* en pantalla grande: la colocacion de siempre, con los colores del modo */
    await p.setViewportSize({ width: 1100, height: 800 }); await espera(p, 500); ok(await p.evaluate(() => { const v = s => document.querySelector(s).getClientRects().length > 0; return v('#tgc-top') && v('#tgc-modos') && !v('#mb-cab') && !v('#tgc-tema') && getComputedStyle(document.getElementById('cuerpo-panel')).backgroundColor === 'rgb(13, 25, 52)'; }), 'al pasar a pantalla grande, la colocacion de siempre con los colores del modo'); await ctx.close();
  }

  /* lo que se mira en las paginas, en las hojas y en el video */
  const caja = () => document.querySelector('#cuerpo-panel:not([hidden]) .tgc-hoja:not([hidden])') || document.querySelector('#cuerpo-panel:not([hidden])') || document.querySelector('#mo-hoy.open');
  if (toca1(7)) {
    console.log('\n7. Los anchos, los idiomas y lo que se toca');
    const de = k => (process.env[k] || '').split(',').filter(Boolean), anchos = de('ANCHOS').length ? de('ANCHOS').map(Number) : RAPIDO ? [320, 390] : [320, 360, 375, 390, 430], lgs = de('IDI').length ? de('IDI') : RAPIDO ? ['es', 'de', 'bg'] : IDIOMAS, paginas = de('PAGS').length ? de('PAGS') : TODAS, fuera = new Map(), chicos = new Map(), cortados = new Map(), partidas = new Map(); let n = 0; const pon2 = (M, k, id) => { if (!M.has(k)) M.set(k, []); M.get(k).push(id); };
    /* y con la letra al 130 % y mas contraste, que se eligen en «Accesibilidad» (nota 163; sin ella, solo la de siempre), en los idiomas de palabras mas largas */
    const LARGOS = ['es', 'fr', 'de', 'bg', 'pl', 'ro'];
    const GRANDE = !de('LETRA').length || de('LETRA')[0] !== '100', grandes = !GRANDE || !/TG_LECTURA/.test(require('fs').readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8')) ? [] : anchos.filter(w => w === 320 || w === 390).map(w => -w);
    const cola = (de('LETRA')[0] === '130' ? [] : anchos).concat(grandes), uno = async () => { let w; while ((w = cola.shift())) { const gr = w < 0; w = Math.abs(w); const ctx = await contexto(w, w < 350 ? 640 : 844, true), p = await abrir(ctx, 'aventura', 'es', { anotado: true }); if (gr) await p.evaluate(() => TG_LECTURA.poner({ t: 130, c: true }));
      for (const lg of gr && !de('IDI').length ? lgs.filter(l => LARGOS.indexOf(l) >= 0) : lgs) { await p.evaluate(l => setLang(l), lg); await espera(p, 250); for (const g of paginas) { await pon(p, g); for (const m of MODOS) { await p.evaluate(x => TG_MODOS.aplicar(x, true), m); await espera(p, 90); n++;
        const r = await p.evaluate(([sacar, grande]) => { const o = { f: [], c: [], t: [], p: [] }, c = eval('(' + sacar + ')')(), W = innerWidth, R = document.createRange(); if (!c) return { f: ['no hay pagina'], c: [], t: [], p: [] };
          const q = e => (e.id ? '#' + e.id : e.className && e.className.baseVal === undefined ? String(e.className).split(' ').slice(0, 2).join('.') : e.tagName) + ' «' + (e.textContent || '').trim().slice(0, 26) + '»', ve = e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden' && !e.closest('.tgc-sr, .tgv-solo-lector'), rueda = e => { for (let x = e; x && x !== c; x = x.parentElement) { const s = getComputedStyle(x); if (/auto|scroll/.test(s.overflowX) && x.scrollWidth > x.clientWidth) return true; } return false; };
          if (c.scrollWidth > c.clientWidth + 1) o.f.push('la pagina entera ' + c.scrollWidth + '>' + c.clientWidth);
          c.querySelectorAll('*').forEach(e => { if (!ve(e) || e.closest('svg, .mo-int-f, .tgc-escena, .tgc-mapa, .tgv-escena, .tgc-postal-mini, .mb-dib')) return; if (c.id === 'cuerpo-panel' && e.closest('.tgc-hoja, .tgc-velo')) return; const r = e.getBoundingClientRect(); if ((r.left < -1 || r.right > W + 1) && !rueda(e)) o.f.push(q(e) + ' ' + Math.round(r.left) + '..' + Math.round(r.right)); if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth && /hidden|clip/.test(getComputedStyle(e).overflowX) && !(e.classList.contains('mo-marca') && getComputedStyle(e).visibility === 'hidden')) o.t.push(q(e)); });
          c.querySelectorAll('button, a[href], input, select, summary').forEach(e => { if (!ve(e) || (c.id === 'cuerpo-panel' && e.closest('.tgc-hoja'))) return; const s = e.matches('.tgc-chip input, .tgc-color input') ? e.parentNode : e, r = s.getBoundingClientRect(), txt = getComputedStyle(e).display === 'inline'; /* los siete dias de la semana y los siete mandos del video van en una fila: en 320 px no caben de 44 de ancho; si de alto */
            const fila = e.matches('.tgc-dia, .tgv-btn'); if (!txt && !e.closest('.tgv-desliza') && (r.width < (fila ? 33.5 : 43.5) || r.height < 43.5)) o.c.push(q(e) + ' ' + Math.round(r.width) + '×' + Math.round(r.height)); });
          /* lo que dice un campo vacio, que quepa en el. Con la letra al 130 % puede acabar en puntos */
          if (!grande) c.querySelectorAll('input[placeholder]').forEach(e => { if (!ve(e) || e.value || !e.placeholder || (c.id === 'cuerpo-panel' && e.closest('.tgc-hoja'))) return; const s = getComputedStyle(e), z = getComputedStyle(e, '::placeholder'), g = document.createElement('canvas').getContext('2d'); g.font = z.fontWeight + ' ' + z.fontSize + ' ' + z.fontFamily; const a = g.measureText(e.placeholder).width, b = e.getBoundingClientRect().width - ['paddingLeft', 'paddingRight', 'borderLeftWidth', 'borderRightWidth'].reduce((t, k) => t + (parseFloat(s[k]) || 0), 0); if (a > b + 1) o.t.push('la ayuda de #' + e.id + ' «' + e.placeholder + '» ' + Math.round(a) + '>' + Math.round(b)); });
          const t = document.createTreeWalker(c, NodeFilter.SHOW_TEXT); let x, m; while ((x = t.nextNode())) { const e = x.parentElement, re = /[\p{L}\p{M}\p{N}'’]{4,}/gu; if (!x.data.trim() || !e || !ve(e) || e.closest('svg, select, option') || (c.id === 'cuerpo-panel' && e.closest('.tgc-hoja'))) continue; while ((m = re.exec(x.data))) { if (/[\u3400-\u9fff]/.test(m[0]) || x.data[m.index - 1] === '\u00ad') continue; R.setStart(x, m.index); R.setEnd(x, m.index + m[0].length); if (new Set([...R.getClientRects()].filter(k => k.width > .5).map(k => Math.round(k.top / 4))).size > 1) o.p.push('partida «' + m[0] + '»'); } const B = e.closest('button, a'); if (B) { const k = B.getBoundingClientRect(); R.selectNodeContents(x); if ([...R.getClientRects()].some(z => z.width > 1 && (z.left < k.left - .6 || z.right > k.right + .6))) o.p.push('fuera de su boton «' + x.data.trim().slice(0, 26) + '»'); } }
          return o; }, [caja.toString(), gr]);
        const id = w + (gr ? ' al 130 %' : '') + '/' + lg + '/' + m + '/' + g; r.f.forEach(x => pon2(fuera, x.replace(/ -?\d+\.\.\d+$/, ''), id)); r.c.forEach(x => pon2(chicos, x, id)); r.t.forEach(x => pon2(cortados, x, id)); r.p.forEach(x => pon2(partidas, x, id)); } } }
      await ctx.close(); } };
    await Promise.all([uno(), uno()]); const di = M => M.size + ' · ' + [...M].slice(0, process.env.TODO ? 400 : 5).map(([k, v]) => k + ' [' + v.length + ': ' + v[0] + ']').join(process.env.TODO ? '\n        ' : ' | '), que = n + ' pantallas: ' + anchos.length + ' anchos' + (grandes.length ? ' (y dos, con la letra al 130 %) × ' : ' × ') + lgs.length + ' idiomas × 3 modos × ' + paginas.length + ' paginas y hojas';
    const dice = (M, t) => { ok(!M.size, t, di(M)); }; dice(fuera, 'nada se sale por los lados (' + que + ')'); dice(cortados, 'ningun texto cortado'); dice(partidas, 'ninguna palabra partida ni fuera de su boton'); dice(chicos, 'todo lo que se toca, de 44 px o mas');
  }

  /* lo que se abre con una transicion (una hoja), ya abierto del todo: a medio abrir la letra va mas clara, y con la maquina cargada 120 ms no bastaban */
  const quieta = p => p.evaluate(() => Promise.race([Promise.all(document.getAnimations().filter(a => a.effect && a.effect.getComputedTiming().endTime !== Infinity).map(a => a.finished.catch(() => {}))), new Promise(si => setTimeout(si, 4000))]).then(() => 1));
  if (toca1(8)) {
    console.log('\n8. El contraste (WCAG AA)');
    for (const m of MODOS) { const ctx = await contexto(null, null, true), p = await abrir(ctx, m, 'es', { anotado: true }), bajos = new Map(); let n = 0;
      for (const g of (process.env.PAGS || '').split(',').filter(Boolean).concat(process.env.PAGS ? [] : TODAS)) { await pon(p, g); await espera(p, 120); await quieta(p);
        const r = await p.evaluate(sacar => { const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), col = s => { const m = /rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)/.exec(s); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : [0, 0, 0, 0]; }, lin = x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }, lum = c => .2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]), sobre = (a, b) => [0, 1, 2].map(i => a[i] * a[3] + b[i] * (1 - a[3])), out = []; let n = 0; void cv;
          const c = eval('(' + sacar + ')')(), w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT); let t; while ((t = w.nextNode())) { const s = t.nodeValue.trim(), e = t.parentElement; if (!s || !e.getClientRects().length || getComputedStyle(e).visibility === 'hidden' || e.closest('svg, .mo-int:not(.liso), .mo-int-f, [disabled], :disabled, .tgc-sr, .tgv-solo-lector, .tgc-escena, .tgv-escena, .tgc-mapa, option, .tgv-oculto') || /^[\p{Extended_Pictographic}\uFE0F]+$/u.test(s) || (c.id === 'cuerpo-panel' && e.closest('.tgc-hoja'))) continue; let op = 1; const pila = []; for (let x = e; x; x = x.parentElement) { const cs = getComputedStyle(x); op *= +cs.opacity; const g = col(cs.backgroundColor); if (/gradient/.test(cs.backgroundImage)) { const k = col(/rgba?\([^)]+\)(?![\s\S]*rgba?\()/.exec(cs.backgroundImage)[0]); if (k[3] === 1) { pila.push(k); break; } pila.push(k); } if (g[3] > 0) pila.push(g); if (g[3] === 1) break; } let f = [13, 25, 52]; pila.reverse().forEach(g => { f = sobre(g, f); }); const cs = getComputedStyle(e), k0 = col(cs.color); k0[3] *= op; const k = sobre(k0, f), a = lum(k), z = lum(f), q = (Math.max(a, z) + .05) / (Math.min(a, z) + .05), g = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.6 && +cs.fontWeight >= 700); n++; if (q < (g ? 3 : 4.5) - .01) out.push([(e.id ? '#' + e.id : (e.closest('[class]') || e).className) + ' «' + s.slice(0, 24) + '»', q.toFixed(2)]); } return { n, out }; }, caja.toString());
        n += r.n; r.out.forEach(([k, q]) => { if (!bajos.has(k)) bajos.set(k, g + ' ' + q); }); }
      ok(!bajos.size, m + ': ' + n + ' textos, todos con contraste AA', bajos.size + ' · ' + [...bajos].slice(0, process.env.TODO ? 200 : 9).map(x => x.join(' ')).join(' | '));
      /* y el aviso de abajo, que no es una pagina ni una hoja: lo que dice y su «Deshacer» (27-12-2026: el boton iba en el color vivo del modo, sobre el
         fondo del aviso, que es el de la letra: 1,15 en Aventura, 1,44 en Oro y 1,81 en Jérôme) */
      await pon(p, 'h-grupo'); await p.evaluate(() => document.querySelector('#tgc-hist .tgc-hist-x').click()); await espera(p, 120); await quieta(p);
      const av = await p.evaluate(() => { const $ = i => document.getElementById(i), lin = x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }, lum = s => { const c = s.match(/[\d.]+/g).map(Number); return c.length > 3 && c[3] < 1 ? NaN : .2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]); };
        const t = $('tgc-toast'), f = lum(getComputedStyle(t).backgroundColor), q = i => { const a = lum(getComputedStyle($(i)).color); return +((Math.max(a, f) + .05) / (Math.min(a, f) + .05)).toFixed(2); }; return { ve: t.classList.contains('show') && getComputedStyle(t).opacity === '1', dice: $('tgc-toast-txt').textContent, boton: $('tgc-toast-btn').hidden ? '' : $('tgc-toast-btn').textContent, q: [q('tgc-toast-txt'), q('tgc-toast-btn')] }; });
      ok(av.ve && av.dice && av.boton === 'Deshacer' && av.q.every(x => x >= 4.5), m + ': el aviso de abajo y su «Deshacer» tambien se leen', av); await ctx.close(); }
  }

  if (toca1(9)) {
    console.log('\n9. Los textos');
    const ctx = await contexto(), p = await abrir(ctx, 'jerome', 'es', { anotado: true }); await portada(p); const F = await p.evaluate(() => TG_MODOS.cuerpo.filas), mal = [];
    Object.keys(F).forEach(k => { const ci = s => (s.match(/\d+/g) || []).sort().join(); IDIOMAS.forEach(l => { const s = F[k][l]; if (!s) { mal.push(k + '/' + l + ' falta'); return; } if (ci(s) !== ci(F[k].es)) mal.push(k + '/' + l + ' cifras ' + ci(s) + ' / ' + ci(F[k].es)); if (l !== 'es' && s === F[k].es) mal.push(k + '/' + l + ' igual que en castellano'); }); });
    ok(Object.keys(F).length > 14 && !mal.length, Object.keys(F).length + ' textos en once idiomas, con las mismas cifras', mal.slice(0, 6));
    const sueltos = [], raros = []; for (const lg of IDIOMAS) { await p.evaluate(l => setLang(l), lg); await espera(p, 200); for (const g of ['portada'].concat(VISTAS)) { await pon(p, g); const x = await p.evaluate(sacar => { const c = eval('(' + sacar + ')')(), v = [...c.querySelectorAll('*')].filter(e => e.getClientRects().length); return { s: ((c.innerText + ' ' + v.filter(e => e.hasAttribute('aria-label')).map(e => e.getAttribute('aria-label')).join(' ')).match(/\{\w+\}|undefined|NaN|\[object|null\b|\b(mb|mh|modo|cuerpo)[A-Z]\w+/g) || []).join(), i: v.filter(e => e.matches('svg.mo-ic') && !e.childNodes.length).length, h: v.filter(e => e.tagName === 'H1').length, b: v.filter(e => { if (!e.matches('button, a[href], input, select, summary')) return false; /* lo que oye un lector de pantalla: sin lo que es decorado, y sin el texto de ejemplo de un campo, que se va al escribir; y nada que se toque, dentro de una imagen */
      const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let t, s = e.getAttribute('aria-label') || [].concat(...(e.labels || [])).map(l => l.textContent).join(' '); while ((t = w.nextNode())) if (!t.parentElement.closest('[aria-hidden="true"]')) s += t.data; return !/[\p{L}\p{N}]/u.test(s) || !!e.parentElement.closest('[role="img"], [aria-hidden="true"]'); }).map(e => e.id || String(e.className)).join() }; }, caja.toString()); if (x.s) sueltos.push(lg + '/' + g + ': ' + x.s); if (x.i || x.h !== 1 || x.b) raros.push([lg, g, x]); } }
    ok(!sueltos.length, 'ni un hueco sin rellenar en ninguna pagina', sueltos.slice(0, 5)); ok(!raros.length, 'un titulo por pagina, todos los dibujos, y todo lo que se toca, con un nombre que oye un lector de pantalla', raros.slice(0, 4)); await ctx.close();
  }
  ok(!errores.length, 'cero errores de pagina', [...new Set(errores)].slice(0, 5));
  await b.close(); console.log('\n' + bien + ' bien, ' + malos + ' mal'); process.exit(malos ? 1 : 0);
})().catch(e => { console.log('  MAL la prueba se ha parado: ' + (e && e.stack || e)); process.exit(1); });
