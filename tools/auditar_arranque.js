#!/usr/bin/env node
/* auditar_arranque.js — el texto que se queda en el idioma de ARRANQUE.
 *
 * EL HUECO QUE TAPA: auditar_sin_traducir.js pinta la pagina y luego llama a
 * setLang. Eso mide el CAMBIO de idioma, que es el camino que funciona. El
 * que falla es el otro: arrancar YA en un idioma. El idioma se resuelve al
 * principio del fichero y despues applyLateTexts() solo hace una pasada de
 * applyUiTx() -los nodos con data-tx-. Todo lo que setLang escribe leyendo
 * LANGS a mano (el rotulo de la capa del mapa, entre otros) no lo toca nadie
 * al arrancar, asi que se queda con el castellano que trae el marcado.
 *
 * No se ve nunca probando a mano, porque en cuanto tocas el selector de
 * idioma se arregla solo y ya no vuelve a pasar en esa sesion. Lo sufre
 * justo quien nunca toca el selector: el que entra con el movil en su idioma
 * y lo ve bien todo menos ese boton.
 *
 * COMO SE MIDE SIN ADIVINAR: se carga la pagina dos veces por idioma. Una
 * arrancando en el (localStorage tg_lang) y otra arrancando en castellano y
 * pidiendo el idioma con setLang. Lo que salga distinto entre las dos fotos
 * es texto que el arranque no repinta. No hace falta saber que textos son:
 * el propio setLang es la referencia.
 *
 * CON RED Y SIN RED, LAS DOS, SIEMPRE (6-12-2026, nota 114). Las teselas de
 * las calles se pedian de verdad, y lo que salia dependia de la red de la
 * maquina de las pruebas: con red, en verde; sin red, la app pasaba sola a la
 * isla y esto salia en rojo, y se apunto como cosa de la red (notas 107 y
 * 110). No lo era: el boton de capas seguia diciendo «Calles» con el mapa ya
 * en la isla, un fallo de verdad. Ahora se mira dos veces, sin depender de la
 * red de nadie: «con red», con las teselas respondidas aqui (un PNG de un
 * pixel), y «sin red», con las teselas cortadas, que es cuando la app cambia
 * de capa sola. En cada carga se comprueba ademas que la app esta de verdad
 * en esa capa (las calles o la isla) y que se han respondido o cortado
 * teselas: si no, el control no estaria mirando lo que dice, y sale en rojo.
 *
 *     node tools/auditar_arranque.js [puerto] [--lista]
 */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2] && process.argv[2][0] !== '-' ? process.argv[2] : '8777';
const LISTA = process.argv.indexOf('--lista') !== -1;
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');

const FOTO = () => {
  const FUERA = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE']);
  const camino = el => {
    const partes = [];
    for (let n = el; n && n.tagName && n.tagName !== 'BODY'; n = n.parentElement) {
      const i = n.parentElement ? [].indexOf.call(n.parentElement.children, n) : 0;
      partes.unshift(n.tagName + (n.id ? '#' + n.id : '') + ':' + i);
    }
    return partes.join('/');
  };
  const exento = el => !!(el.closest && el.closest('[data-sin-traducir]'));
  const out = {};
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    const el = n.parentElement;
    if (!el || FUERA.has(el.tagName) || exento(el)) continue;
    const t = (n.textContent || '').replace(/\s+/g, ' ').trim();
    if (t.length < 2) continue;
    out[camino(el) + '#' + [].indexOf.call(el.childNodes, n)] = t;
  }
  for (const el of document.querySelectorAll('*')) {
    if (FUERA.has(el.tagName) || exento(el)) continue;
    for (const a of ['title', 'aria-label', 'placeholder', 'alt']) {
      const v = el.getAttribute(a);
      if (!v) continue;
      const t = v.replace(/\s+/g, ' ').trim();
      if (t.length >= 2) out[camino(el) + '@' + a] = t;
    }
  }
  return out;
};

(async () => {
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium' });
  const url = 'http://127.0.0.1:' + PUERTO + '/index.html';

  /* Los idiomas salen del fuente, no de una lista aqui: el dia que entre uno
     nuevo este control lo mira sin que nadie se acuerde de tocarlo.
     Se lee del fichero, que es de donde lo leen los demas controles.

     Los de IDIOMAS_INCOMPLETOS se quedan fuera a proposito: setLang los
     rechaza y devuelve ingles, asi que pintarlos aqui solo mediria que el
     rechazo funciona, y de eso ya se encarga el control de datos. */
  const html = require('fs').readFileSync(
    require('path').join(__dirname, '..', 'index.html'), 'utf8');
  const lista = re => (html.match(re) || [, ''])[1]
    .split(',').map(x => x.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
  const SOP = lista(/SUPPORTED_LANGS\s*=\s*\[([^\]]*)\]/);
  const MEDIAS = lista(/IDIOMAS_INCOMPLETOS\s*=\s*\[([^\]]*)\]/);
  const IDIOMAS = SOP.filter(l => l !== 'es' && !MEDIAS.includes(l));
  if (!IDIOMAS.length) { console.log('no se encontro SUPPORTED_LANGS'); process.exit(1); }
  if (MEDIAS.length) console.log('  (a medias, no se miran: ' + MEDIAS.join(' ') + ')');

  /* El tiempo y el mar los da Open-Meteo, en vivo, y cambian cada cuarto de hora. El 12 de noviembre de 2026, hacia
     las 04:00, el viento cambió entre las dos cargas de un idioma («💨 N 8 km/h» al arrancar, «💨 NW 11 km/h» tras
     setLang) y esto salió en rojo sin que nada se hubiera quedado en otro idioma. Ahora cada respuesta de Open-Meteo
     se pide una vez y todas las cargas, de todos los idiomas, reciben la misma; si no llega, la misma falta para
     todas. Lo que se compara es el idioma, no el tiempo que hace. */
  const MEMO = new Map();
  function memo(r) {
    const k = r.request().url();
    /* 18-11-2026: si la carga que la pidió se cierra antes de leer la respuesta, Playwright la descarta
       («Response has been disposed») y la promesa fallaba sin que nadie la recogiera: la prueba se caía entera
       (la auditoría r12n55). Ahora un fallo al leerla cuenta como uno al pedirla: la misma falta para todas las
       cargas; y si la página ya no está cuando llega, no hay nada que contestar. */
    if (!MEMO.has(k)) MEMO.set(k, r.fetch().then(async rs => ({ status: rs.status(), body: await rs.body(),
      headers: { 'content-type': rs.headers()['content-type'] || 'application/json', 'access-control-allow-origin': '*' } }))
      .catch(() => ({ status: 503, body: '', headers: { 'access-control-allow-origin': '*' } })));
    return MEMO.get(k).then(m => r.fulfill(m)).catch(() => {});
  }

  /* Las teselas de las calles, del servidor que pone index.html en layers.streets (6-12-2026, nota 114): «con red»
     se responden aqui y «sin red» se cortan. */
  const TESELAS = (() => {
    const m = html.match(/streets: L\.tileLayer\('https:\/\/([^/']+)\//);
    return m ? new RegExp('^https://' + m[1].replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace('{s}', '[a-z0-9-]+') + '/') : null;
  })();
  if (!TESELAS) { console.log('no se encontro en index.html el servidor de las teselas de las calles (layers.streets)'); process.exit(1); }

  async function pinta(lang, arrancando, red) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route(u => /(^|\.)open-meteo\.com$/.test(u.hostname), memo);
    let teselas = 0;
    await ctx.route(TESELAS, r => {
      teselas++;
      return red === 'con' ? r.fulfill({ status: 200, contentType: 'image/png', body: PNG }) : r.abort('internetdisconnected');
    });
    await ctx.addInitScript(l => {
      try { localStorage.setItem('tg_lang', l); } catch (e) {}
    }, arrancando ? lang : 'es');
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', e => errs.push(String(e)));
    await p.goto(url, { waitUntil: 'load' });
    await p.waitForTimeout(3200);
    if (!arrancando) {
      await p.evaluate(l => setLang(l), lang);
      await p.waitForTimeout(1200);
    }
    const f = await p.evaluate(FOTO);
    const capa = await p.evaluate(() => typeof currentLayer !== 'undefined' ? currentLayer : '?');
    await ctx.close();
    return { f, errs, capa, teselas };
  }

  let total = 0, errores = 0;
  const fuera = [];               // cargas que no estan en la capa de su red: el control no miraria lo que dice
  for (const red of ['con', 'sin']) {
    const debe = red === 'con' ? 'streets' : 'isla';
    console.log((red === 'sin' ? '\n' : '') + '=== texto que se queda en el idioma de arranque, ' + red + ' red ('
      + (red === 'con' ? 'las teselas, respondidas aqui: el mapa de calles' : 'las teselas, cortadas: la app pasa sola a la isla') + ') ===');
    let mirados = 0;
    const vistos = new Map();     // texto congelado -> idiomas donde pasa
    for (const lang of IDIOMAS) {
      const A = await pinta(lang, true, red);    // arranca en el idioma
      const B = await pinta(lang, false, red);   // arranca en es y cambia
      errores += A.errs.length + B.errs.length;
      for (const [cual, X] of [['arrancando en el', A], ['arrancando en es y con setLang', B]])
        if (X.capa !== debe || !X.teselas)
          fuera.push(red + ' red, ' + lang + ', ' + cual + ': capa «' + X.capa + '» (tendria que ser «' + debe + '»), '
            + X.teselas + ' teselas ' + (red === 'con' ? 'respondidas' : 'cortadas'));
      let n = 0;
      for (const k in B.f) {
        if (!(k in A.f)) continue;          // el nodo no existe en las dos: no se compara
        mirados++;
        if (A.f[k] === B.f[k]) continue;
        n++;
        const clave = B.f[k] + '  <=  ' + A.f[k];
        if (!vistos.has(clave)) vistos.set(clave, []);
        vistos.get(clave).push(lang);
      }
      console.log('  ' + lang.padEnd(4) + (n ? n + ' nodo(s) sin repintar' : 'igual que tras setLang'));
    }
    console.log('  nodos comparados............................. ' + mirados);
    console.log('  textos distintos al arrancar................. ' + vistos.size);
    if (vistos.size) {
      console.log('\n  deberia · se queda:');
      for (const [t, ls] of vistos) {
        console.log('   [' + ls.join(' ') + ']  ' + t.slice(0, 120));
        if (!LISTA && vistos.size > 12) break;
      }
    }
    total += vistos.size;
  }
  console.log('\n  errores de pagina............................ ' + errores);
  console.log('  cargas en la capa de su red.................. ' + (IDIOMAS.length * 4 - fuera.length) + ' de ' + IDIOMAS.length * 4
    + (fuera.length ? '   <--  MAL: el control no estaria mirando lo que dice' : ''));
  fuera.slice(0, 12).forEach(x => console.log('   ' + x));
  await b.close();
  process.exit(total || errores || fuera.length ? 1 : 0);
})();
