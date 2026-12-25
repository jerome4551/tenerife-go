#!/usr/bin/env node
/* probar_fiestas.js — el panel de Fiestas y tradiciones (🎉), con el calendario y con el teclado.
 *
 *     node tools/probar_fiestas.js PUERTO     con la app servida en 127.0.0.1:PUERTO
 *
 * POR QUE. El 24 de diciembre de 2026, «Navidad y belenes» salía la última de las 18, detrás de noviembre de 2027 y sin
 * «Pronto»: las fiestas que solo tienen mes se contaban desde el día 1, y del 5 en adelante eran las del año siguiente.
 * Y cada fila decía que era un botón y tomaba el foco con el tabulador, pero Intro y Espacio no hacían nada (nota 151).
 *
 * QUE MIRA.
 *   1. los 365 días de 2027 y los dos últimos meses de 2026: la lista, en el orden del año desde ese día; las que solo
 *      tienen mes, las primeras y con «Pronto» todo su mes, y ni un día más;
 *   2. con el teclado, Intro y Espacio en cada fila hacen lo mismo que un toque: el mapa va a su sitio, el panel se cierra
 *      y el foco vuelve a 🎉;
 *   3. con la app abierta de un día a otro, la lista se rehace;
 *   4. en los once idiomas, las mismas fiestas, con su nombre, su sitio y su fecha.
 *   5. las que caen por una regla, contra los días en que se celebraron de verdad (nota 157): la romería de San Isidro de La
 *      Orotava, setenta días después de Pascua, y la embarcación del Puerto de la Cruz, el martes anterior al 16 de julio (o ese
 *      día). La app las ponía el sábado de antes y siempre el 16. En 2024 la romería se movió por las elecciones europeas (iba
 *      el 9 y fue el 16 de junio): ese año no sale de ninguna regla, y no se mira.
 * Sale con 1 si algo falla.
 */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path');
const PUERTO = process.argv[2];
if (!PUERTO) { console.error('uso: node tools/probar_fiestas.js PUERTO'); process.exit(2); }
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const IDIOMAS = ((html.match(/SUPPORTED_LANGS\s*=\s*\[([^\]]*)\]/) || [, ''])[1]).split(',').map(x => x.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
let bien = 0, mal = 0;
const ok = (c, que, det) => { if (c) { bien++; console.log('  OK  ' + que); } else { mal++; console.log('  MAL ' + que + (det === undefined ? '' : '   -> ' + JSON.stringify(det).slice(0, 700))); } };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-proxy-server'] });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, locale: 'es-ES', timezoneId: 'Atlantic/Canary', serviceWorkers: 'block', reducedMotion: 'reduce' });
  const p = await ctx.newPage(), errores = [];
  p.on('pageerror', e => errores.push(e.message));
  await p.clock.setFixedTime(new Date('2026-12-24T15:00:00Z'));
  await p.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tenerife.welcome.seen', '1'); localStorage.setItem('tg_lang', 'es');
    localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); } catch (e) {} });
  await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  await p.goto('http://127.0.0.1:' + PUERTO + '/index.html', { waitUntil: 'load', timeout: 60000 });
  await p.waitForFunction(() => typeof map !== 'undefined' && typeof setLang === 'function' && document.getElementById('fi-btn'), null, { timeout: 60000 });
  await p.evaluate(() => { const c = document.getElementById('v19-welcome-start'); if (c && c.offsetParent) c.click(); });
  await p.waitForTimeout(900);
  const filas = () => p.evaluate(() => { const P = document.getElementById('fi-panel'), B = document.getElementById('fi-btn'); if (P.style.display === 'flex') B.click(); B.click();
    const r = [...document.querySelectorAll('#fi-list .fi-row')].map(x => ({ n: x.querySelector('.fi-name').childNodes[0].textContent, l: x.querySelector('.fi-place').textContent, f: x.querySelector('.fi-date').textContent, p: x.classList.contains('fi-soon') })); B.click(); return r; });

  console.log('1. El orden del año');
  const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'], LARGO = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const DIA = 864e5, malos = { orden: [], mes: [], pronto: [], cuantas: [] };
  let dias = 0, deMes = new Set();
  for (let t = Date.UTC(2026, 10, 1); t < Date.UTC(2028, 0, 1); t += DIA) {
    const hoy = new Date(t), iso = hoy.toISOString().slice(0, 10), y = hoy.getUTCFullYear(), m = hoy.getUTCMonth(); dias++;
    await p.clock.setFixedTime(new Date(iso + 'T12:00:00Z'));
    const fs_ = await filas();
    if (fs_.length !== 18) malos.cuantas.push([iso, fs_.length]);
    const cuando = fs_.map(x => { const k = LARGO.indexOf(x.f); if (k >= 0) { deMes.add(x.n); return k === m ? t : Date.UTC(k > m ? y : y + 1, k, 1); }
      const q = /^(\d+) (\S+?)\.?(?: (\d{4}))?$/.exec(x.f); return q ? Date.UTC(q[3] ? +q[3] : y, MES.indexOf(q[2]), +q[1]) : NaN; });
    if (cuando.some((x, i) => !Number.isFinite(x) || (i && x < cuando[i - 1]) || x < t - 3 * DIA)) malos.orden.push([iso, fs_.map(x => x.f).join(', ')]);
    fs_.forEach((x, i) => { const k = LARGO.indexOf(x.f); if (k === m && fs_.slice(0, i).some((z, j) => cuando[j] > t)) malos.mes.push([iso, x.n, i + 1]);
      if (x.p !== (cuando[i] - t <= 21 * DIA && cuando[i] - t >= -3 * DIA)) malos.pronto.push([iso, x.n, x.f, x.p]); });
  }
  ok(!malos.cuantas.length, dias + ' días seguidos, las 18 fiestas', malos.cuantas.slice(0, 3));
  ok(!malos.orden.length, 'cada día, por orden, de lo más cercano a lo más lejano', malos.orden.slice(0, 2));
  ok(deMes.size === 2 && !malos.mes.length, 'las que solo tienen mes (' + [...deMes].join(' y ') + '), arriba todo su mes', malos.mes.slice(0, 4));
  ok(!malos.pronto.length, '«Pronto», las de los 21 días siguientes, y solo esas', malos.pronto.slice(0, 4));
  await p.clock.setFixedTime(new Date('2026-12-24T15:00:00Z'));
  const nav = await filas();
  ok(/^Navidad/.test(nav[0].n) && nav[0].p && nav[0].f === 'Diciembre', 'el 24 de diciembre, la primera es la Navidad, con «Pronto»', nav.slice(0, 2));

  console.log('2. El teclado');
  /* el mapa hace su zoom en un cuarto de segundo, y mientras tanto Leaflet no hace caso de otro setView: sin esperar a que pare,
     la fila siguiente, tocada a los 60 ms, dejaba el mapa en la de antes (18 de 184 toques; con el mapa parado, 0 de 235) */
  const parado = () => p.waitForFunction(() => !map._animatingZoom, null, { timeout: 5000 });
  const toque = async (i, como) => {
    await parado();
    await p.evaluate(() => { map.setView([28.2755, -16.5302], 10, { animate: false }); const P = document.getElementById('fi-panel'); if (P.style.display !== 'flex') document.getElementById('fi-btn').click(); });
    // el panel entra deslizándose un cuarto de segundo: un toque de ratón a medio camino cae en la fila de al lado
    await p.evaluate(() => Promise.all(document.getElementById('fi-panel').getAnimations().map(x => x.finished.catch(() => {}))));
    const f = p.locator('#fi-list .fi-row').nth(i);
    if (como === 'toque') await f.click(); else { await f.focus(); await p.keyboard.press(como); }
    await p.waitForTimeout(60); await parado();
    return p.evaluate(() => ({ c: [map.getCenter().lat.toFixed(4), map.getCenter().lng.toFixed(4), map.getZoom()].join(), abierto: document.getElementById('fi-panel').style.display === 'flex', foco: document.activeElement.id }));
  };
  const dif = [], foco = [];
  for (let i = 0; i < nav.length; i++) {
    const t = await toque(i, 'toque');
    for (const k of ['Enter', ' ']) { const x = await toque(i, k); if (x.c !== t.c || x.abierto || t.abierto) dif.push([nav[i].n, k, x, t]); if (x.foco !== 'fi-btn') foco.push([nav[i].n, k, x.foco]); }
  }
  ok(!dif.length, 'Intro y Espacio en las ' + nav.length + ' filas, como un toque: el mapa va a su sitio y el panel se cierra', dif.slice(0, 2));
  ok(!foco.length, 'y el foco vuelve al botón 🎉', foco.slice(0, 3));

  console.log('3. De un día a otro');
  await p.clock.setFixedTime(new Date('2026-12-31T23:30:00Z')); const a = await filas();
  await p.clock.setFixedTime(new Date('2027-01-01T00:30:00Z')); const z = await filas();
  ok(/^Navidad/.test(a[0].n) && !/^Navidad/.test(z[0].n) && /^Navidad/.test(z[z.length - 1].n), 'con la app abierta, al empezar el año la lista se rehace: la Navidad pasa al final', [a[0], z[0], z[z.length - 1]]);

  console.log('4. Los idiomas');
  const vacias = [], iguales = [];
  for (const lg of IDIOMAS) { await p.evaluate(l => setLang(l), lg); await p.waitForTimeout(120); const x = await filas(); if (x.length !== 18 || x.some(q => !q.n || q.l.length < 4 || !q.f)) vacias.push([lg, x.length]); if (lg !== 'es' && x.every((q, i) => q.n === z[i].n)) iguales.push(lg); }
  ok(!vacias.length && !iguales.length, 'en los ' + IDIOMAS.length + ' idiomas, las 18 con su nombre, su sitio y su fecha', [vacias, iguales]);
  console.log('5. Las que caen por una regla');
  const REALES = { 'san-isidro': ['2023-06-18', '2025-06-29', '2026-06-14'], 'carmen': ['2022-07-12', '2023-07-11', '2024-07-16', '2025-07-15', '2026-07-14'] };
  const caen = await p.evaluate(r => Object.keys(r).map(id => [id, r[id].map(d => (TGO_FIESTAS.ano(+d.slice(0, 4)).find(f => f.id === id) || {}).iso)]), REALES);
  ok(caen.every(([id, l]) => l.join() === REALES[id].join()), 'la romería de San Isidro y la Virgen del Carmen, los días en que fueron: ' + Object.keys(REALES).map(k => REALES[k].length).join(' y ') + ' años', caen);
  const v27 = await p.evaluate(() => TGO_FIESTAS.ano(2027).map(f => [f.id, f.iso, f.del, f.al, f.sabe]).filter(f => /^(san-isidro|carmen|carnaval)$/.test(f[0])));
  ok(JSON.stringify(v27.sort()) === JSON.stringify([['carmen', '2027-07-13', '2027-07-13', '2027-07-13', 'calculada'], ['carnaval', '2027-02-23', '2027-02-19', '2027-02-28', 'confirmada'], ['san-isidro', '2027-06-06', '2027-06-06', '2027-06-06', 'calculada']]), 'y en 2027: el Carnaval, en la calle del 19 al 28 de febrero; San Isidro, el 6 de junio, y el Carmen, el 13 de julio', v27);
  ok(!errores.length, 'ningún error de página', errores);
  await b.close();
  console.log('\n' + bien + ' bien, ' + mal + ' mal');
  process.exit(mal ? 1 : 0);
})().catch(e => { console.error('ERROR', e); process.exit(2); });
