#!/usr/bin/env node
/* probar_lupa.js — la lupa del mapa encuentra lo que se escribe como lo escribe la gente (nota 167, 26-12-2026).
 *
 *     node tools/probar_lupa.js PUERTO      (con la app servida en ese puerto, como en tools/auditar.sh)
 *
 * POR QUE. De la auditoria de Jerome del 26 de diciembre de 2026: «el buscador no lo encuentra», por el mirador del Tabonal Negro. No
 * tenia ficha; pero, con ficha y todo, «mirador tabonal negro» tampoco lo encontraba: lo escrito tenia que salir tal cual, seguido y en
 * un solo sitio de la ficha. Escribiendo el nombre de cada lugar sin «de» ni «la» salian 256 de 1.147; y con el espacio que deja el
 * teclado del movil al elegir una palabra, 2. «playa teresitas», «siam park » o «farmacias» daban «No se encontraron lugares».
 *
 * QUE MIRA, en la app servida:
 *   1. cada lugar, por su nombre: tal cual, con el espacio detras, sin las palabras de enlace ni los signos, y con las dos primeras
 *      palabras; y con el nombre entero sale entre los ocho que se ensenan;
 *   2. no se pierde nada: la regla de antes, escrita aqui, y la de ahora, con cada palabra de las fichas y con trozos de sus nombres;
 *   3. lo que se escribe de verdad, tecla a tecla: lo primero de la lista, las marcas del mapa, que son los mismos lugares, y lo marcado;
 *   4. el nombre exacto de un sitio («Puerto de la Cruz») no trae lo de otro: los municipios, como antes;
 *   5. en los once idiomas, cada categoria con el nombre que le da el menu encuentra todos sus lugares; y el Tabonal Negro, con el nombre
 *      que le da el panel del cielo; y los miradores del Parque Nacional (nota 172), cada uno con el nombre que le da su mapa;
 *   6. Intro: se quedan esos, y el mapa va a ellos;
 *   7. la otra caja que busca lugares, la de elegir mirador en «¿Qué estoy viendo?» (modulos/horizonte.js), con la misma regla;
 *   8. el buscador de «Guaguas», con las lineas y las paradas: «puerto cruz», «plaza españa» o «playa teresitas» daban «Sin
 *      resultados»; lo que salia sigue saliendo, lo primero y en su orden;
 *   9. lo que cuesta cada tecla, en las dos cajas, con la CPU cuatro veces mas lenta.
 * Sale con 1 si algo falla. */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2] || '8766', APP = 'http://127.0.0.1:' + PUERTO + '/index.html';
let bien = 0, malos = 0;
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)).slice(0, 700) : '')); }
};

/* lo que se escribe, y el lugar que tiene que salir el primero */
const DE_VERDAD = [
  ['playa teresitas', 'teresitas'], ['playa las teresitas ', 'teresitas'], ['siam park ', 'siam-park'], ['siam park adeje', 'siam-park'], ['mirador ruleta', 'mirador-la-ruleta'],
  ['pirámides güímar', 'piramides-guimar'], ['faro teno', 'faro-teno'], ['teleferico teide', 'teide-teleforico'], ['puerto cruz', 'ciudad-puerto-cruz'],
  ['cueva viento', 'cueva-viento'], ['roques garcia', 'roques-garcia'], ['mirador humboldt', 'mirador-humboldt'], ['mirador tabonal negro', 'mir-tabonal-negro'],
  ['teide', 'teide'], ['loro parque', 'loro-parque']
];

/* y en «Guaguas»: lo que se escribe, el numero de una linea que tiene que salir y el nombre de una parada, el primero (null: ninguna) */
const GUAGUAS = [
  ['puerto cruz', '103', 'Puerto de la Cruz'], ['playa teresitas', '910', null], ['plaza españa', '914', 'Plaza de España'], ['cruz carmen', '273', 'Cruz del Carmen'],
  ['punta hidalgo', '050', 'Punta del Hidalgo'], ['hospital candelaria', '126', 'Hospital la Candelaria'], ['hospital icod', '357', 'Hospital del Norte'], ['costa adeje', '111', 'Estación Costa Adeje']
];

(async () => {
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-proxy-server', '--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  const p = await ctx.newPage(), errores = [];
  p.on('pageerror', e => errores.push(String(e && e.message || e).slice(0, 200)));
  await p.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tg_lang', 'es'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); } catch (e) {} });
  await p.goto(APP, { waitUntil: 'load', timeout: 60000 });
  await p.waitForTimeout(800);
  await p.evaluate(() => { const x = document.getElementById('v19-welcome-start'); if (x) x.click(); });
  await p.waitForTimeout(800);
  const IDI = await p.evaluate(() => SUPPORTED_LANGS.slice());
  await p.evaluate(() => {
    const pliega = s => String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    window.__L = {
      halla: q => places.filter(x => buscaEnLugar(x, pliega(q))).map(x => x.id),
      /* la regla de antes de la nota 167, palabra por palabra */
      antes: q => places.filter(x => pliega(x.name).includes(q) || (!!x.alias && pliega(x.alias).includes(q)) || pliega(localized(x.cat)).includes(q) || etiquetasBuscables(x).includes(q)).map(x => x.id),
      /* un nombre como lo escribe la gente: sin enlaces, sin signos y sin emoji */
      natural: n => pliega(n).replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(' ').filter(w => !/^(de|del|la|las|el|los|y|en|a|al|con|para)$/.test(w)).join(' '),
      lista: () => [...document.querySelectorAll('#search-suggestions .suggestion:not([data-cielo])')].map(x => ((x.getAttribute('onclick') || '').match(/'([^']+)'/) || [])[1]),
      escribe: q => { const i = document.getElementById('search-input'); i.value = q; i.dispatchEvent(new Event('input', { bubbles: true })); },
      pliega
    };
  });

  console.log('\n1. Cada lugar, por su nombre');
  const nombres = await p.evaluate(() => {
    const L = window.__L, r = { n: places.length, tal: [], espacio: [], natural: [], dos: [], ocho: [], conDos: 0 };
    places.forEach(x => {
      if (!L.halla(x.name).includes(x.id)) r.tal.push(x.id);
      if (!L.halla(x.name + ' ').includes(x.id)) r.espacio.push(x.id);
      const q = L.natural(x.name), w = q.split(' ');
      if (!L.halla(q).includes(x.id)) r.natural.push(x.id + ' («' + q + '»)');
      if (w.length > 1) { r.conDos++; if (!L.halla(w[0] + ' ' + w[1]).includes(x.id)) r.dos.push(x.id + ' («' + w[0] + ' ' + w[1] + '»)'); }
    });
    return r;
  });
  ok(nombres.n > 1000 && !nombres.tal.length && !nombres.espacio.length, 'los ' + nombres.n + ', con su nombre tal cual y con el espacio que deja el teclado del móvil', nombres.tal.concat(nombres.espacio).slice(0, 8).join(', '));
  ok(!nombres.natural.length, 'los ' + nombres.n + ', sin «de» ni «la», sin guiones ni paréntesis', nombres.natural.slice(0, 8).join(', '));
  ok(!nombres.dos.length, 'los ' + nombres.conDos + ' de más de una palabra, con las dos primeras', nombres.dos.slice(0, 8).join(', '));
  const enLista = await p.evaluate(() => {
    const L = window.__L, fuera = [];
    places.forEach(x => { const q = L.natural(x.name); L.escribe(q); if (!L.lista().includes(x.id)) fuera.push(x.id + ' («' + q + '»)'); });
    clearSearch(); return fuera;
  });
  ok(!enLista.length, 'y con el nombre entero, cada uno sale entre los ocho que se enseñan', enLista.slice(0, 8).join(', '));

  console.log('\n2. No se pierde nada de lo que se encontraba');
  const pierde = [];
  let miradas = 0;
  for (const l of ['es', 'en', 'zh']) {
    const r = await p.evaluate(async l => {
      setLang(l); for (let i = 0; i < 40 && l !== 'es' && !places[0].cat[l]; i++) await new Promise(x => setTimeout(x, 100));
      const L = window.__L, qs = new Set();
      places.forEach((x, i) => {
        const n = L.pliega(x.name);
        L.pliega(localized(x.cat)).split(/\s*·\s*/).forEach(w => { if (w.length > 1) qs.add(w); });
        n.split(/\s+/).forEach(w => { if (w.length > 1) qs.add(w); });
        if (i % 4 === 0) { qs.add(n.slice(0, 7)); qs.add(n.slice(3, 12)); qs.add(n.slice(-6)); }
      });
      const mal = [];
      qs.forEach(q => { if (q.length < 2) return; const hoy = new Set(L.halla(q)), falta = L.antes(q).filter(id => !hoy.has(id)); if (falta.length) mal.push('«' + q + '»: ' + falta.slice(0, 3)); });
      return { n: qs.size, mal };
    }, l);
    miradas += r.n; pierde.push(...r.mal.map(x => l + ' ' + x));
  }
  ok(miradas > 3000 && !pierde.length, miradas + ' búsquedas (palabras y trozos de las fichas, en castellano, inglés y chino): todo lo que salía sigue saliendo', pierde.slice(0, 5).join(' · '));

  console.log('\n3. Lo que se escribe de verdad');
  await p.evaluate(() => { setLang('es'); openSearch(); }); await p.waitForTimeout(500);
  const malV = [], malM = [];
  for (const [q, id] of DE_VERDAD) {
    await p.evaluate(() => { const i = document.getElementById('search-input'); i.value = ''; i.dispatchEvent(new Event('input', { bubbles: true })); i.focus(); });
    await p.keyboard.type(q); await p.waitForTimeout(260);
    const r = await p.evaluate(q => ({ l: window.__L.lista(), m: Object.keys(markerMap).filter(k => markerMap[k]).sort(), h: window.__L.halla(q).sort(), marcado: [...document.querySelectorAll('#search-suggestions .suggestion:not([data-cielo])')].slice(0, 1).map(x => [...x.querySelectorAll('.suggestion-name mark')].map(y => y.textContent).join('|'))[0] }), q);
    if (r.l[0] !== id) malV.push('«' + q + '»: ' + r.l.slice(0, 3));
    if (r.m.join() !== r.h.join()) malM.push('«' + q + '»: ' + r.m.length + ' marcas y ' + r.h.length + ' lugares');
    if (q === 'playa teresitas') ok(r.marcado === 'Playa|Teresitas', 'en «Playa Las Teresitas» se marca lo escrito, y nada más: ' + r.marcado, r.marcado);
  }
  ok(!malV.length, 'tecla a tecla, ' + DE_VERDAD.length + ' búsquedas: sale el primero el que se busca (' + DE_VERDAD.slice(0, 4).map(x => '«' + x[0] + '»').join(', ') + '…)', malV.join(' · '));
  ok(!malM.length, 'y en el mapa quedan esos mismos lugares', malM.join(' · '));
  const nada = await p.evaluate(() => { const L = window.__L, r = {}; ['xyzzy', 'playa xyzzy', 'teide qwerty'].forEach(q => { L.escribe(q); r[q] = [L.halla(q).length, !!document.querySelector('#search-suggestions .no-results-icon')]; }); L.escribe(' '); r[' '] = [L.halla(' ').length === places.length, true]; clearSearch(); return r; });
  ok(['xyzzy', 'playa xyzzy', 'teide qwerty'].every(q => nada[q][0] === 0 && nada[q][1]) && nada[' '][0], 'lo que no existe no sale: tienen que estar todas las palabras; y un espacio solo no esconde nada', nada);

  console.log('\n4. El nombre exacto de un sitio no trae lo de otro');
  const exactos = await p.evaluate(() => {
    const L = window.__L, r = [];
    places.filter(x => ['ciudad', 'municipio'].includes(x.category)).forEach(x => {
      const q = L.pliega(x.name), a = L.antes(q), h = L.halla(q), deMas = h.filter(id => !a.includes(id) && !rotulosDeCategoria(places.find(y => y.id === id)).split('\n').some(t => L.pliega(t).includes(q)));
      r.push({ n: x.name, antes: a.length, ahora: h.length, deMas });
    });
    return r;
  });
  const conMas = exactos.filter(x => x.deMas.length);
  ok(exactos.length > 40 && !conMas.length, 'con el nombre de cada pueblo (' + exactos.length + '), los mismos lugares que antes: «Puerto de la Cruz», ' + (exactos.find(x => x.n === 'Puerto de la Cruz') || {}).ahora, conMas.slice(0, 5));

  console.log('\n5. En los once idiomas');
  const malC = [], malT = [];
  let cuantas = 0;
  for (const l of IDI) {
    const r = await p.evaluate(async l => {
      setLang(l); for (let i = 0; i < 60 && l !== 'es' && !(places[0].cat[l] && places[places.length - 1].cat[l]); i++) await new Promise(x => setTimeout(x, 100));
      const L = window.__L, cats = t().categories, mal = []; let n = 0;
      Object.keys(cats).forEach(k => {
        const suyos = places.filter(x => x.category === k || (x.cats || []).includes(k)); if (!suyos.length) return; n++;
        const hay = new Set(L.halla(cats[k])), faltan = suyos.filter(x => !hay.has(x.id));
        if (faltan.length) mal.push(cats[k] + ': faltan ' + faltan.length + ' de ' + suyos.length);
      });
      const panel = await (async () => { await window.TG_CIELO_CARGAR(); return tx('cieloSitioTabonal'); })();
      return { n, mal, panel, sale: L.halla(panel).includes('mir-tabonal-negro') && L.halla(panel).length <= 3 };
    }, l);
    cuantas += r.n; malC.push(...r.mal.map(x => l + ' ' + x));
    if (!r.panel || !r.sale) malT.push(l + ': «' + r.panel + '»');
  }
  ok(cuantas > 45 * IDI.length && !malC.length, 'cada categoría, con el nombre que le da el menú, encuentra todos sus lugares («Farmacias», «Museums», «Aussichtspunkte»…): ' + cuantas + ' rótulos', malC.slice(0, 6).join(' · '));
  ok(!malT.length, 'el mirador del Tabonal Negro sale con el nombre entero que le da el panel del cielo en cada idioma', malT.join(' · '));

  /* los miradores del mapa del Parque Nacional del Teide, con el nombre que les da el Parque: el primero de la lista */
  const parque = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, 'datos', 'miradores-parque.json'), 'utf8')).miradores.filter(m => m.ficha);
  const malParque = await p.evaluate(async ms => {
    const mal = [];
    for (const m of ms) for (const q of [m.nombre, __L.natural(m.nombre)]) {
      __L.escribe(q); await new Promise(r => setTimeout(r, 60));
      const l = __L.lista(); if (l[0] !== m.ficha) mal.push(q + ': ' + (l.slice(0, 3).join(', ') || 'nada') + ' (y no ' + m.ficha + ')');
    }
    __L.escribe(''); return mal;
  }, parque);
  ok(parque.length === 44 && malParque.length === 0, 'los ' + parque.length + ' miradores del mapa del Parque que tienen ficha, con el nombre que les da el Parque y sin sus «de» y «la»: su ficha, la primera', malParque);

  console.log('\n6. Intro');
  await p.evaluate(() => { setLang('es'); openSearch(); map.setView([28.05, -16.72], 12, { animate: false }); }); await p.waitForTimeout(500);
  await p.fill('#search-input', 'playa teresitas'); await p.waitForTimeout(300); await p.press('#search-input', 'Enter'); await p.waitForTimeout(1800);
  const intro = await p.evaluate(() => ({ fijada: searchLocked, m: Object.keys(markerMap).filter(k => markerMap[k]).sort().join(), h: window.__L.halla('playa teresitas').sort().join(), dentro: [...searchLockedIds].every(id => { const x = places.find(y => y.id === id); return map.getBounds().contains([x.lat, x.lng]); }) }));
  ok(intro.fijada && intro.m === intro.h && intro.dentro, '«playa teresitas» e Intro: quedan esos lugares, y el mapa va a donde están', intro);
  await p.evaluate(() => clearSearch());

  console.log('\n7. Elegir mirador en «¿Qué estoy viendo?»');
  const elegir = await p.evaluate(async ms => {
    const espera = ms => new Promise(r => setTimeout(r, ms));
    await window.TG_HORIZONTE_CARGAR(); await TG_HORIZONTE.abrir({ desde: 'mirador-humboldt' }); await espera(900);
    document.querySelector('.hz-desde').click(); await espera(400);
    const i = document.querySelector('.hz-hoja input[type="search"]'), r = {};
    const filas = q => { i.value = q; i.dispatchEvent(new Event('input', { bubbles: true })); return [...document.querySelectorAll('.hz-hoja .hz-fila b')].map(x => x.textContent); };
    for (const q of ['tabonal', 'mirador tabonal', 'Mirador de Humboldt ', 'xyzzy', '']) r[q] = filas(q);
    r.mapa = places.filter(x => x.category === 'mirador' || (x.cats || []).includes('mirador')).length;
    r.parque = ms.filter(m => { const x = places.find(y => y.id === m.ficha), n = nombreLugar(x).replace(/\s*\([^)]*\)\s*$/, ''); return !filas(m.nombre).includes(n); }).map(m => m.nombre);
    TG_HORIZONTE.cerrar(); await espera(300);
    return r;
  }, parque);
  const soloEl = (q, n) => (elegir[q] || []).length === 1 && elegir[q][0].includes(n);
  ok(soloEl('tabonal', 'Tabonal Negro') && soloEl('mirador tabonal', 'Tabonal Negro') && soloEl('Mirador de Humboldt ', 'Humboldt') && !elegir['xyzzy'].length && elegir[''].length > 30,
    'con «mirador tabonal», el Mirador del Tabonal Negro; y sin escribir nada, todos (' + (elegir[''] || []).length + ' filas)', elegir);
  ok(elegir[''].length === elegir.mapa + 1 && !elegir.parque.length, 'son los mismos ' + elegir.mapa + ' de «Miradores» en el mapa, más «Mi posición»; y los del Parque, también con el nombre que les da', { filas: elegir[''].length, mapa: elegir.mapa, faltan: elegir.parque });

  console.log('\n8. El buscador de «Guaguas»');
  const gua = await p.evaluate(async () => {
    for (let i = 0; i < 60 && !(typeof TITSA_LINES !== 'undefined' && TITSA_LINES.length && busTodasLasParadas().length > 2000); i++) await new Promise(r => setTimeout(r, 250));
    const L = window.__L, todas = busTodasLasParadas(), clave = s => s.lat.toFixed(4) + ',' + s.lng.toFixed(4), donde = {}, r = { faltan: [], cambia: [], miradas: 0, nuevas: 0 };
    todas.forEach(o => { (donde[o.stop.nombre] = donde[o.stop.nombre] || []).push(clave(o.stop)); });
    const nombres = Object.keys(donde), hoy = q => { const x = busBuscar(q); return { l: x.lineas.map(l => l.id), p: x.paradas.map(o => clave(o.stop)) }; };
    r.n = nombres.length;
    nombres.forEach(n => { const q = L.natural(n); if (q.length < 2) return; const h = new Set(hoy(q).p); if (!donde[n].every(k => h.has(k))) r.faltan.push(n + ' («' + q + '»)'); });
    /* la regla de antes de la nota 167, palabra por palabra: lo que salia, lo primero y en su orden */
    const antes = q => ({ l: TITSA_LINES.filter(l => L.pliega(l.numero).includes(q) || L.pliega(l.nombre).includes(q)).map(l => l.id),
      p: [...new Set(todas.filter(o => L.pliega(o.stop.nombre).includes(q) || L.pliega(o.stop.municipio || '').includes(q)).map(o => clave(o.stop)))] });
    const qs = new Set(TITSA_LINES.map(l => L.pliega(l.numero)));
    todas.forEach(o => qs.add(L.pliega(o.stop.municipio || '')));
    nombres.forEach((n, i) => { const x = L.pliega(n); if (i % 3 === 0) qs.add(x); if (i % 7 === 0) { qs.add(x.slice(0, 5)); qs.add(x.slice(2, 9).trim()); } });
    TITSA_LINES.forEach(l => L.pliega(l.nombre).split(/\s+—\s+/).forEach(x => qs.add(x)));
    qs.forEach(q => {
      if (q.length < 2) return; r.miradas++;
      const a = antes(q), h = hoy(q);
      if (h.l.slice(0, a.l.length).join() !== a.l.join() || h.p.slice(0, a.p.length).join() !== a.p.join()) r.cambia.push('«' + q + '»');
    });
    return r;
  });
  ok(gua.n > 1500 && !gua.faltan.length, 'los ' + gua.n + ' nombres de parada, sin «de» ni «la» ni signos', gua.faltan.slice(0, 8).join(', '));
  ok(gua.miradas > 1000 && !gua.cambia.length, gua.miradas + ' búsquedas (números, municipios, nombres y trozos): lo que salía sigue saliendo, lo primero y en el mismo orden', gua.cambia.slice(0, 8).join(', '));
  await p.evaluate(() => { if (!busPanelOpen) toggleBusPanel(); }); await p.waitForTimeout(500);
  const malG = [];
  for (const [q, linea, parada] of GUAGUAS) {
    await p.fill('#bus-search-input', ''); await p.focus('#bus-search-input'); await p.keyboard.type(q); await p.waitForTimeout(120);
    const r = await p.evaluate(() => ({ l: [...document.querySelectorAll('#bus-lines-list .bus-line-badge')].map(x => x.textContent.trim()), p: [...document.querySelectorAll('#bus-lines-list .bus-stop-result-name')].map(x => x.textContent.trim()) }));
    if (!r.l.includes(linea) || (r.p[0] || null) !== parada) malG.push('«' + q + '»: líneas ' + r.l.slice(0, 5).join(',') + ' · paradas ' + r.p.slice(0, 2).join(' | '));
  }
  ok(!malG.length, 'tecla a tecla, ' + GUAGUAS.length + ' búsquedas: «playa teresitas», la 910; «puerto cruz», la 103 y la parada «Puerto de la Cruz»; «hospital icod», el Hospital del Norte…', malG.join(' · '));
  const nadaG = await p.evaluate(() => ['xyzzy', 'plaza xyzzy'].map(q => { const x = busBuscar(q); return x.lineas.length + x.paradas.length; }));
  ok(nadaG.join() === '0,0', 'y lo que no existe no sale', nadaG);

  console.log('\n9. Lo que cuesta cada tecla');
  const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const ms = await p.evaluate(async () => {
    const t = [];
    for (const q of ['playa teresitas', 'farmacias adeje', 'puerto de la cruz']) for (let k = 1; k <= q.length; k++) { const a = performance.now(); window.__L.escribe(q.slice(0, k)); t.push(performance.now() - a); await new Promise(r => setTimeout(r, 120)); }
    clearSearch(); t.sort((a, b) => a - b); return { media: Math.round(t[t.length >> 1]), peor: Math.round(t[t.length - 1]) };
  });
  const msG = await p.evaluate(async () => {
    const t = [], i = document.getElementById('bus-search-input');
    for (const q of ['puerto cruz', 'plaza españa', 'hospital candelaria']) for (let k = 2; k <= q.length; k++) { i.value = q.slice(0, k); const a = performance.now(); onBusSearchInput(); t.push(performance.now() - a); await new Promise(r => setTimeout(r, 120)); }
    clearBusSearch(); closeBusPanel(); t.sort((a, b) => a - b); return { media: Math.round(t[t.length >> 1]), peor: Math.round(t[t.length - 1]) };
  });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  ok(ms.media < 100, 'en la lupa, con la CPU cuatro veces más lenta, ' + ms.media + ' ms por tecla (la peor, ' + ms.peor + ')', ms);
  ok(msG.media < 100, 'y en «Guaguas», ' + msG.media + ' ms (la peor, ' + msG.peor + ')', msG);

  ok(!errores.length, 'sin errores de página', errores.slice(0, 3).join(' · '));
  await b.close();
  console.log('\nprobar_lupa: ' + bien + ' bien, ' + malos + ' mal');
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error('ROTO:', e && e.stack || e); process.exit(2); });
