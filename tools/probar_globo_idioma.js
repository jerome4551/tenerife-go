#!/usr/bin/env node
/* probar_globo_idioma.js — el globo de un lugar, abierto antes de que lleguen los textos de su idioma, se pone en ese
 * idioma en cuanto llegan.
 *
 *     node tools/probar_globo_idioma.js PUERTO     con la app servida en 127.0.0.1:PUERTO
 *
 * POR QUE. El 7 de diciembre de 2026, al comprobar en la web publicada las fichas nuevas en los once idiomas, el globo
 * de Acrosense Yoga Studio, abierto con su enlace (index.html#lugar=yoga-acrosense-laguna) en chino tradicional, salió
 * en castellano: su descripción y su línea de categoría. Las traducciones estaban en idiomas/zht.json. Los textos de
 * los lugares en los otros diez idiomas viven en idiomas/<idioma>.json, que la app pide sin parar el arranque
 * (TG_LUGARES_I18N) y pega en cuanto llega; el globo se fabrica al abrirlo (htmlGlobo), y nada lo rehacía si ya estaba
 * abierto. Con el fichero de vuelta antes de abrirse el globo (lo normal, con la red buena, o con los textos ya
 * guardados en el aparato) no se ve; con la red lenta, en un aparato que todavía no los tenía, el globo se quedaba en
 * castellano hasta cerrarlo y volver a abrirlo. Desde el 8 de diciembre de 2026, al llegar los textos con la app ya
 * pintada, el globo abierto se cierra y se vuelve a abrir (repintarGloboAbierto, en index.html).
 *
 * QUE MIRA, en un móvil (390 x 844), en cada uno de los diez idiomas que no son el castellano, con su fichero de
 * textos de lugares retrasado 4 segundos y sin nada guardado en el aparato:
 *   1. que el globo del enlace se abre ANTES de que lleguen los textos (si no, la prueba no ve el caso, y lo dice);
 *   2. que, al llegar, el mismo globo sigue abierto y dice la descripción y la categoría de ese idioma, las del
 *      fichero, y ya no la descripción en castellano;
 *   3. y ningún error de página.
 * Lo de fuera del propio servidor no sale: se corta, como sin red. */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2];
if (!PUERTO) { console.error('uso: node tools/probar_globo_idioma.js PUERTO'); process.exit(2); }
const ORIGEN = 'http://127.0.0.1:' + PUERTO;
const LUGAR = 'yoga-acrosense-laguna';
const IDIOMAS = ['en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
const RETRASO = 4000;

let bien = 0, malos = 0;
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + JSON.stringify(det).slice(0, 400) : '')); }
  return c;
};
const norm = s => String(s || '').replace(/\s+/g, ' ').trim();

(async () => {
  const b = await chromium.launch();
  for (const L of IDIOMAS) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: 'es-ES' });
    await ctx.route(u => new URL(u).origin !== ORIGEN, r => r.abort());
    await ctx.route('**/idiomas/' + L + '.json', async r => { await new Promise(z => setTimeout(z, RETRASO)); try { await r.continue(); } catch (e) {} });
    await ctx.addInitScript(l => {
      try {
        localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tenerife.welcome.seen', '1'); localStorage.setItem('tg_lang', l);
        localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); localStorage.setItem('tf_pwa_install_dismissed', '1');
      } catch (e) {}
    }, L);
    const p = await ctx.newPage();
    const errores = [];
    p.on('pageerror', e => errores.push(e.message));
    await p.goto(ORIGEN + '/index.html#lugar=' + LUGAR, { waitUntil: 'load' });
    const abierto = await p.waitForFunction(() => !!document.querySelector('.leaflet-popup'), null, { timeout: 20000 }).then(() => true, () => false);
    const antes = await p.evaluate(([id, l]) => {
      const x = places.find(q => q.id === id), g = document.querySelector('.leaflet-popup');
      return { dentro: TG_LUGARES_I18N.dentro(l), texto: g ? g.textContent : '', es: x.desc.es };
    }, [LUGAR, L]);
    ok(abierto && !antes.dentro && norm(antes.texto).includes(norm(antes.es)),
      L + ': el globo se abre antes de que lleguen los textos, en castellano (el caso que se prueba)', { abierto, dentro: antes.dentro });
    const llegaron = await p.waitForFunction(l => TG_LUGARES_I18N.dentro(l), L, { timeout: RETRASO + 15000 }).then(() => true, () => false);
    await p.waitForTimeout(1200);
    const despues = await p.evaluate(([id, l]) => {
      const x = places.find(q => q.id === id), g = document.querySelector('.leaflet-popup');
      return { abierto: !!g, texto: g ? g.textContent : '', desc: x.desc[l] || null, cat: x.cat[l] || null, es: x.desc.es,
        nombre: nombreLugar(x), puerta: TG_LUGARES_I18N.momento(l) };
    }, [LUGAR, L]);
    const t = norm(despues.texto);
    ok(llegaron && despues.puerta === 'repintando' && despues.abierto && !!despues.desc && !!despues.cat && t.includes(norm(despues.nombre)) &&
      t.includes(norm(despues.desc)) && t.includes(norm(despues.cat)) && !t.includes(norm(despues.es)),
      L + ': al llegar los textos, el mismo globo, abierto, con la descripción y la categoría en ' + L,
      { llegaron, puerta: despues.puerta, abierto: despues.abierto, texto: t.slice(0, 200) });
    ok(errores.length === 0, L + ': ningún error de página', errores);
    await ctx.close();
  }
  await b.close();
  console.log('\n' + bien + ' bien, ' + malos + ' mal');
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error('ERROR', e); process.exit(2); });
