#!/usr/bin/env node
/* El mapa del arranque, sin teselas (20 de noviembre de 2026, prueba de los dos moviles, bloque 4).
 * Con cobertura mala o el wifi de un hotel sin internet, el movil dice que hay red (navigator.onLine) pero las teselas
 * de OpenStreetMap no llegan: el mapa se quedaba gris. El paso solo a la «Isla offline» estaba en setStyle(), y la capa
 * del arranque entra con addTo(), sin ese aviso. Aqui, con la app de verdad:
 *   · las teselas de OSM no llegan: la capa pasa sola a la isla, con su aviso;
 *   · llegan: se queda en las calles;
 *   · una de cada tres falla: se queda en las calles (hacen falta seis fallos seguidos);
 *   · cero errores de pagina.
 * Y desde el 6 de diciembre de 2026 (nota 114), el nombre del boton de capas cuando la app cambia de capa sola: sin
 * red seguia diciendo «Calles» con el mapa ya en la isla, y al volver la red, «Isla offline» con el mapa en las calles
 * (en pantallas de mas de 500 px; en el movil de pie ese nombre no sale, pero el texto es el mismo):
 *   · al pasar sola a la isla, el boton dice «Isla offline», en castellano y en ingles («Island offline»);
 *   · con red, «Calles»; si se cae la red a mitad (evento offline), la isla y «Isla offline»; si vuelve (online), las
 *     calles y «Calles»;
 *   · los avisos de las capas, al esconderse, se quedan sin texto, como avisoApp: el normal a los 1,6 s, el rojo a los
 *     5 s, y el normal tambien cuando lo quita un error (antes se quedaba escondido en la pagina, en su idioma).
 *     node tools/probar_sin_teselas.js PUERTO      (con la app servida en ese puerto, como en tools/auditar.sh) */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2] || '8766';
const APP = 'http://127.0.0.1:' + PUERTO + '/index.html';
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
let bien = 0, malos = 0;
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)).slice(0, 300) : '')); }
};

(async () => {
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium' });
  const errores = [];
  /* modo: 'nada' (no llega ninguna), 'todas' (llegan), 'una-de-tres' (falla una de cada tres) */
  async function abrir(modo, lang) {
    const ctx = await b.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, locale: 'es-ES', serviceWorkers: 'block' });
    let n = 0, pedidas = 0;
    await ctx.route('**/*', r => {
      const u = r.request().url();
      if (u.startsWith('http://127.0.0.1:' + PUERTO + '/')) return r.continue();
      if (/^https:\/\/[abc]\.tile\.openstreetmap\.org\//.test(u)) {
        pedidas++;
        if (modo === 'nada' || (modo === 'una-de-tres' && ++n % 3 === 0)) return r.abort('internetdisconnected');
        return r.fulfill({ status: 200, contentType: 'image/png', body: PNG });
      }
      return r.abort();
    });
    await ctx.addInitScript(l => { try {
      localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() }));
      localStorage.setItem('tg_lang', l);
    } catch (e) {} }, lang || 'es');
    const p = await ctx.newPage();
    p.on('pageerror', e => errores.push(e.message));
    await p.goto(APP, { waitUntil: 'load', timeout: 90000 });
    await p.waitForFunction(() => typeof setLang === 'function' && typeof map !== 'undefined', null, { timeout: 60000 });
    return { ctx, p, pedidas: () => pedidas };
  }
  const capa = p => p.evaluate(() => ({ capa: currentLayer, enLinea: navigator.onLine }));
  /* el nombre del boton de capas y el que le toca a la capa que se ve, en el idioma de la app */
  const boton = p => p.evaluate(() => {
    const lb = document.getElementById('layers-active-label');
    return { capa: currentLayer, idioma: currentLang, dice: lb ? lb.textContent : null, toca: etiquetasCapas()[currentLayer] };
  });
  const esperaCapa = (p, c) => p.waitForFunction(x => currentLayer === x, c, { timeout: 20000, polling: 200 }).then(() => true).catch(() => false);

  /* 1) no llega ninguna: a la isla, sola, y el boton lo dice */
  {
    const { ctx, p, pedidas } = await abrir('nada');
    const fue = await esperaCapa(p, 'isla');
    const r = await capa(p);
    ok(fue && r.enLinea, 'sin teselas de OSM y con el movil «en linea», la capa del arranque pasa sola a la isla (' + pedidas() + ' teselas pedidas)', r);
    const bt = await boton(p);
    ok(fue && bt.dice === bt.toca && bt.dice === 'Isla offline', 'y el boton de capas dice «' + bt.toca + '», no «Calles»', bt);
    await ctx.close();
  }
  /* 1b) lo mismo arrancando en ingles: el nombre va en el idioma de la app */
  {
    const { ctx, p } = await abrir('nada', 'en');
    const fue = await esperaCapa(p, 'isla');
    const bt = await boton(p);
    ok(fue && bt.idioma === 'en' && bt.dice === bt.toca && bt.dice === 'Island offline', 'en ingles, el boton dice «' + bt.toca + '», no «Streets»', bt);
    await ctx.close();
  }
  /* 2) llegan todas: se queda en las calles; y los avisos de las capas, al esconderse, sin texto */
  {
    const { ctx, p, pedidas } = await abrir('todas');
    await p.waitForTimeout(8000);
    const r = await capa(p);
    ok(r.capa === 'streets', 'con las teselas llegando, se queda en las calles (' + pedidas() + ' teselas)', r);
    const bt = await boton(p);
    ok(bt.dice === bt.toca && bt.dice === 'Calles', 'y el boton dice «' + bt.toca + '»', bt);
    const av = await p.evaluate(async () => {
      const espera = ms => new Promise(r => setTimeout(r, ms));
      const lee = id => { const e = document.getElementById(id); return e ? { se: e.style.display, txt: e.textContent } : null; };
      const o = {};
      showLayerToast('aviso de prueba'); o.normal = lee('layer-toast');
      await espera(1800); o.normalDespues = lee('layer-toast');
      showLayerToast('aviso de prueba 2'); showLayerMsg('error de prueba'); o.quitado = lee('layer-toast'); o.rojo = lee('layer-msg');
      await espera(5200); o.rojoDespues = lee('layer-msg');
      return o;
    });
    ok(av.normal && av.normal.se === 'block' && av.normal.txt === 'aviso de prueba' && av.normalDespues.se === 'none' && av.normalDespues.txt === '',
       'el aviso normal sale con su texto y, a los 1,6 s, se esconde sin texto', av);
    ok(av.quitado.se === 'none' && av.quitado.txt === '' && av.rojo.se === 'block' && av.rojo.txt === 'error de prueba'
       && av.rojoDespues.se === 'none' && av.rojoDespues.txt === '', 'un error quita el aviso normal, sin texto; y el rojo, a los 5 s, tambien se esconde sin texto', av);
    await ctx.close();
  }
  /* 3) falla una de cada tres: se queda en las calles */
  {
    const { ctx, p, pedidas } = await abrir('una-de-tres');
    await p.evaluate(() => map.setZoom(map.getZoom() + 1));
    await p.waitForTimeout(8000);
    const r = await capa(p);
    ok(r.capa === 'streets', 'si falla una de cada tres, no cambia: hacen falta seis fallos seguidos (' + pedidas() + ' teselas)', r);
    await ctx.close();
  }
  /* 4) con red, se cae a mitad y vuelve: el boton, siempre con la capa que se ve */
  {
    const { ctx, p } = await abrir('todas');
    await p.waitForTimeout(3000);
    await p.evaluate(() => window.dispatchEvent(new Event('offline')));
    const fue = await esperaCapa(p, 'isla');
    const caida = await boton(p);
    ok(fue && caida.dice === caida.toca && caida.dice === 'Isla offline', 'se cae la red a mitad: pasa a la isla y el boton dice «' + caida.toca + '»', caida);
    await p.evaluate(() => window.dispatchEvent(new Event('online')));
    const volvio = await esperaCapa(p, 'streets');
    const vuelta = await boton(p);
    ok(volvio && vuelta.dice === vuelta.toca && vuelta.dice === 'Calles', 'vuelve la red: vuelve a las calles y el boton dice «' + vuelta.toca + '»', vuelta);
    await ctx.close();
  }
  ok(errores.length === 0, 'cero errores de pagina', errores.slice(0, 3).join(' | '));
  console.log('\n' + bien + ' bien, ' + malos + ' mal');
  await b.close();
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error('FALLO', e.message); process.exit(2); });
