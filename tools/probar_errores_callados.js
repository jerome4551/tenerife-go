#!/usr/bin/env node
/* probar_errores_callados.js — lo que la app lanza por dentro y se calla (6 de diciembre de 2026; auditoría del
 * 4-12, D1).
 *
 * «Parking cercano», en la ficha de un lugar, filtraba una lista PARKINGS y llamaba a fetchParkingTeresitas(), y
 * ninguna de las dos existe. Iba dentro de un «try { … } catch (e) {}»: cada ficha que se abría lanzaba un
 * ReferenceError que no llegaba a ningún sitio. No lo veía la consola ni lo veía ningún control, porque todos
 * miran los errores que LLEGAN a la página, y este se quedaba en el try. Llevaba así desde que se quitó la lista.
 *
 * Aquí Chromium se para en cada excepción, atrapada o no (el depurador, «pausar en todas»), se apunta y sigue:
 *   · al arrancar, al cambiar de idioma y al abrir la ficha de un lugar de cada categoría, la app no nombra
 *     nada que no exista: ningún ReferenceError, tampoco dentro de un try.
 * Lo demás que se lanza y se atrapa (una red que no contesta, un dato guardado que no se puede leer) se cuenta
 * y se enseña, sin ponerse en rojo: atraparlo es lo correcto. Un nombre que no existe no es eso: es código que
 * no puede funcionar nunca.
 *
 * Ningún nombre de fuera resuelve (la red no se toca) y el service worker no se registra: se mira la página.
 *
 * Cada cosa que se le pide a la página (cambiar de idioma, abrir una ficha, cerrarla) se deja en un temporizador
 * y no se llama desde la propia orden. Lo que llega por el protocolo de depuración mientras Chromium está parado
 * en otra excepción (una red que no contesta, de la ficha anterior) se ejecuta DENTRO de esa pausa, y ahí
 * Chromium no vuelve a pararse: un ReferenceError lanzado en ese momento no se vería. Un temporizador espera su
 * turno, con el depurador ya en marcha. (Medido dos veces sobre el main de antes, con la máquina cargada, seis
 * pasadas cada vez: llamando desde la propia orden, tres de las seis contaron menos fichas con el error de las
 * 48 que eran; así, las seis contaron las 48.)
 *
 *     node tools/probar_errores_callados.js PUERTO      (lo corre auditar.sh)
 */
'use strict';
let chromium;
try { chromium = require('playwright').chromium; } catch (e) { chromium = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright').chromium; }

const PUERTO = process.argv[2] || '8766';
const BASE = 'http://127.0.0.1:' + PUERTO + '/index.html';

let fallos = 0, hechos = 0;
function ok(c, txt, det) {
  hechos++;
  if (c) console.log('  OK  ' + txt);
  else { fallos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)) : '')); }
}

(async () => {
  const nav = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'] });
  const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  await ctx.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tenerife.welcome.seen', '1'); } catch (e) {} });
  const pg = await ctx.newPage();
  const cdp = await ctx.newCDPSession(pg);
  const vistas = [];
  let fase = 'al arrancar';
  /* de qué fichero es cada guion: Chromium ya no lo dice en la pausa (callFrames[].url llega vacío), lo dice al
     leer el guion */
  const guiones = new Map();
  cdp.on('Debugger.scriptParsed', g => { guiones.set(g.scriptId, g.url || ''); });
  cdp.on('Debugger.paused', ev => {
    const d = ev.data || {}, f = (ev.callFrames || [])[0] || {}, sitio = f.location || {};
    const fichero = (f.url || guiones.get(sitio.scriptId) || '').split('#')[0].split('?')[0].split('/').pop();
    vistas.push({
      fase,
      que: String(d.description || d.value || d.className || ev.reason || '').split('\n')[0].slice(0, 160),
      donde: (fichero || '(guion sin fichero)') + ':' + ((sitio.lineNumber || 0) + 1) + (f.functionName ? ' (' + f.functionName + ')' : '')
    });
    cdp.send('Debugger.resume').catch(() => {});
  });
  await cdp.send('Debugger.enable');
  await cdp.send('Debugger.setPauseOnExceptions', { state: 'all' });
  /* un nombre que no existe: «X is not defined» (y, por si acaso, lo mismo con otro texto) */
  const sinNombre = f => vistas.filter(v => v.fase === f && /^ReferenceError\b/.test(v.que));
  const lista = xs => [...new Set(xs.map(v => v.que + ' · ' + v.donde))].slice(0, 6).join(' | ');
  /* llama a una función de la app en su turno (arriba, por qué); si lanza algo que nadie atrapa, lo devuelve */
  const enSuTurno = (nombre, dato) => pg.evaluate(([n, d]) => new Promise(fin => setTimeout(() => {
    try { if (d === undefined) window[n](); else window[n](d); fin(''); } catch (e) { fin(n + '(): ' + String((e && e.message) || e)); }
  }, 0)), [nombre, dato]).then(mal => { if (mal) throw new Error(mal); });

  let listo = true;
  try {
    await pg.goto(BASE, { waitUntil: 'load' });
    await pg.waitForFunction(() => typeof setLang === 'function' && typeof places !== 'undefined' && typeof openDetailSheet === 'function', null, { timeout: 120000 });
    await pg.waitForTimeout(3000);
  } catch (e) { listo = false; }
  ok(listo, 'la app arranca con el depurador puesto');
  ok(sinNombre('al arrancar').length === 0, 'al arrancar, la app no nombra nada que no exista (ningún ReferenceError, ni atrapado)', lista(sinNombre('al arrancar')));

  fase = 'al cambiar de idioma';
  let cambia = true;
  try {
    for (const l of ['en', 'es']) { await enSuTurno('setLang', l); await pg.waitForTimeout(700); }
  } catch (e) { cambia = false; }
  ok(cambia && sinNombre(fase).length === 0, 'al cambiar de idioma (a inglés y de vuelta), tampoco', lista(sinNombre(fase)));

  fase = 'al abrir una ficha';
  let ids = [], abiertas = 0, rota = '';
  try {
    ids = await pg.evaluate(() => { const v = new Map(); for (const p of places) if (!v.has(p.category)) v.set(p.category, p.id); return [...v.values()]; });
    /* Una detrás de otra, sin cerrar entre medias (como quien toca otro marcador con la ficha abierta), y se
       cierra al final. Cerrando cada una, el historial de los paneles trabajaba 48 veces (cada cierre es un
       «atrás» que la app pide y que tarda en llegar), y con el depurador parando a cada paso alguna ficha se
       abría con ese «atrás» a medias y la página acababa fuera de la app: un rojo que no era de la app (visto
       sobre el main de antes, en la ficha 47). El «atrás» de los paneles tiene su control: probar_atras.js. */
    for (const id of ids) {
      await enSuTurno('openDetailSheet', id);
      await pg.waitForTimeout(80);
      if (await pg.evaluate(i => document.getElementById('detail-sheet').classList.contains('open') && _detailPlaceId === i, id)) abiertas++;
    }
    await enSuTurno('closeDetailSheet');
    await pg.waitForFunction(() => !document.getElementById('detail-sheet').classList.contains('open'), null, { timeout: 5000 });
    await pg.waitForTimeout(600);
  } catch (e) { rota = e.message.split('\n')[0].slice(0, 120); }
  ok(ids.length >= 40 && abiertas === ids.length && !rota, 'se abre la ficha de un lugar de cada categoría (' + ids.length + '), una detrás de otra, y se cierra', rota || (abiertas + ' de ' + ids.length));
  ok(sinNombre(fase).length === 0, 'y ninguna nombra nada que no exista (ningún ReferenceError, ni atrapado)', sinNombre(fase).length + ' veces: ' + lista(sinNombre(fase)));

  /* lo demás que se lanza y se atrapa: se enseña, no se juzga */
  const otras = vistas.filter(v => !/^ReferenceError\b/.test(v.que));
  const cuenta = new Map();
  for (const v of otras) { const k = v.fase + ': ' + v.que + ' · ' + v.donde; cuenta.set(k, (cuenta.get(k) || 0) + 1); }
  console.log('  (otras excepciones lanzadas y atrapadas por dentro: ' + otras.length + (otras.length ? ', no se juzgan)' : ')'));
  [...cuenta].sort((a, b) => b[1] - a[1]).slice(0, 8).forEach(([k, n]) => console.log('      ' + n + ' × ' + k));

  await nav.close();
  console.log('\n' + hechos + ' comprobaciones, ' + fallos + ' mal');
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
