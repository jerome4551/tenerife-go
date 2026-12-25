#!/usr/bin/env node
/* «Dónde ir», en el panel del cielo, dice lo que avisa hoy la ficha de cada sitio (nota 161, 25-12-2026).
 *
 * El planetario del Museo de la Ciencia y el Cosmos esta cerrado por mantenimiento: lo avisa la web del museo. La app lo seguia
 * dando como el plan de las noches nubladas, y su ficha tambien. El aviso va una sola vez, en la ficha (estado, fecha, fuente y la
 * primera frase, con «⚠️»), y de ahi lo toma «Dónde ir»: el dia que abra, se quita de la ficha y se va de los dos sitios.
 *
 *   1. la ficha del museo: «abierto» (el museo abre), con su fecha, su fuente y el aviso en los once idiomas;
 *   2. la frase del aviso, la misma regla para todos: la de «Antes de salir» y la de «Dónde ir» dan la misma, entera y en su
 *      idioma, en todas las fichas que llevan aviso;
 *   3. en la pantalla, en los once idiomas: el museo sale con su aviso debajo, y ningun otro sitio lleva uno que no tenga; si
 *      otro se cierra, sale el suyo; y si el aviso se quita, desaparece.
 *
 *     node tools/probar_cielo_sitios.js PUERTO      (con la app servida en ese puerto, como en tools/auditar.sh) */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2] || '8766', APP = 'http://127.0.0.1:' + PUERTO + '/index.html';
let bien = 0, malos = 0;
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)).slice(0, 700) : '')); }
};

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

  console.log('\n1. La ficha del museo');
  const ficha = await p.evaluate(() => { const x = places.find(q => q.id === 'museo-ciencia-cosmos'); return { estado: x.estado, verificado: x.verificado, fuente: x.fuente, sale: lugarSugerible(x) }; });
  ok(ficha.estado === 'abierto' && ficha.sale, 'el museo abre: se sigue proponiendo (lo cerrado es el planetario)', ficha);
  ok(/^\d{4}-\d{2}-\d{2}$/.test(ficha.verificado) && /^https:\/\/www\.museosdetenerife\.org\//.test(ficha.fuente), 'con la fecha en que se comprobó (' + ficha.verificado + ') y su fuente, la web del museo', ficha);

  console.log('\n2. La frase del aviso, una sola regla');
  if (!await p.evaluate(() => typeof primeraFraseAviso === 'function')) {
    ok(false, 'falta la nota 158: de ahí sale primeraFraseAviso, y sin ella «Dónde ir» no enseña ningún aviso');
    await b.close(); console.log('\nprobar_cielo_sitios: ' + bien + ' bien, ' + malos + ' mal'); process.exit(1);
  }
  await p.evaluate(() => new Promise((si, no) => { if (window.TG_ANTES) return si(); const s = document.createElement('script'); s.src = './modulos/antes.js'; s.onload = si; s.onerror = no; document.head.appendChild(s); }));
  const frases = {}, malF = [];
  let cuantas = 0;
  for (const l of IDI) {
    const r = await p.evaluate(async l => {
      setLang(l);
      for (let i = 0; i < 40 && l !== 'es' && !places.find(q => q.id === 'museo-ciencia-cosmos').desc[l]; i++) await new Promise(x => setTimeout(x, 100));
      return places.filter(x => x.estado).map(x => ({ id: x.id, de: localized(x.desc), a: primeraFraseAviso(x), b: TG_ANTES.primeraFrase(x) }));
    }, l);
    r.forEach(x => {
      if (x.a !== x.b) malF.push(l + ' ' + x.id + ': dos frases distintas');
      if (!x.a) return;
      cuantas++;
      /* entera: acaba en punto, y lo que sigue en la ficha empieza otra frase (o no hay mas) */
      if (!/[.!?。！？]$/.test(x.a)) malF.push(l + ' ' + x.id + ': cortada: …' + x.a.slice(-30));
      if (!x.de.replace(/^⚠️?\s*/, '').startsWith(x.a)) malF.push(l + ' ' + x.id + ': no es la primera frase');
      if (x.id === 'museo-ciencia-cosmos') frases[l] = x.a;
    });
  }
  ok(!malF.length && cuantas >= 11 * 10, '«Antes de salir» y «Dónde ir» sacan la misma frase, entera, de cada ficha con aviso (' + cuantas + ' frases en ' + IDI.length + ' idiomas)', malF.slice(0, 6).join(' · '));
  ok(IDI.every(l => frases[l]) && new Set(Object.values(frases)).size === IDI.length, 'la del museo, en los ' + IDI.length + ' idiomas y cada una en el suyo', frases);
  ok(/planetario está cerrado por mantenimiento/.test(frases.es) && /diciembre de 2026/.test(frases.es) && /el resto del museo sigue abierto\.$/.test(frases.es) && IDI.every(l => /2026/.test(frases[l])),
     'dice qué está cerrado, desde cuándo se sabe y que el resto abre: «' + frases.es + '»');

  console.log('\n3. En la pantalla');
  const lee = l => p.evaluate(async l => {
    if (l) setLang(l);
    await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar(); await TG_CIELO.ver('donde'); await new Promise(r => setTimeout(r, 120));
    const t = document.querySelector('#cielo-cuerpo [data-guia="sitios"]'), panel = document.getElementById('cielo-cuerpo');
    return { filas: [...t.querySelectorAll('.cielo-item')].map(x => ({ nom: x.querySelector('.cielo-item-nom').textContent, av: [...x.querySelectorAll('.cielo-aviso')].map(y => y.textContent), px: x.querySelector('.cielo-aviso') ? parseFloat(getComputedStyle(x.querySelector('.cielo-aviso')).fontSize) : null, boton: !!x.querySelector('.cielo-boton') })), ancho: panel.scrollWidth <= panel.clientWidth + 1 };
  }, l);
  const malP = [];
  for (const l of IDI) {
    const r = await lee(l), con = r.filas.filter(x => x.av.length), museo = r.filas[r.filas.length - 1];
    if (r.filas.length !== 7) malP.push(l + ': ' + r.filas.length + ' sitios');
    if (con.length !== 1 || con[0] !== museo || museo.av[0] !== '⚠️ ' + frases[l]) malP.push(l + ': ' + JSON.stringify(con.map(x => x.nom + ': ' + x.av)));
    if (museo.px < 10.99 || !museo.boton || !r.ancho) malP.push(l + ': letra ' + museo.px + ', botón ' + museo.boton + ', cabe ' + r.ancho);
  }
  ok(!malP.length, 'en los ' + IDI.length + ' idiomas, el museo lleva debajo el aviso de su ficha, a 11 px como mínimo y sin salirse; los otros seis sitios, ninguno', malP.slice(0, 4).join(' · '));
  /* un sitio que se cierra mañana: su aviso sale solo, sin tocar el panel */
  const otro = await p.evaluate(() => { setLang('es'); const x = places.find(q => q.id === 'sendero-guajara'); window.__g = [x.estado, x.desc.es]; x.estado = 'cerrado'; x.desc.es = '⚠️ Cerrado por obras desde el 1. de prueba. ' + x.desc.es; return primeraFraseAviso(x); });
  const conOtro = (await lee()).filas.filter(x => x.av.length).map(x => x.av[0]);
  await p.evaluate(() => { const x = places.find(q => q.id === 'sendero-guajara'); if (window.__g[0]) x.estado = window.__g[0]; else delete x.estado; x.desc.es = window.__g[1]; });
  ok(otro === 'Cerrado por obras desde el 1. de prueba.' && conOtro.length === 2 && conOtro.includes('⚠️ ' + otro), 'si se cierra otro (de prueba, el sendero de Guajara), su aviso sale también', { otro, conOtro });
  /* y el dia que el planetario abra: se quita de la ficha y se va de aqui */
  const abre = await p.evaluate(() => { const x = places.find(q => q.id === 'museo-ciencia-cosmos'); window.__m = [x.estado, x.desc.es]; delete x.estado; x.desc.es = x.desc.es.replace(/^⚠️[^.]*\. /, ''); return x.desc.es.slice(0, 40); });
  const sin = (await lee()).filas.filter(x => x.av.length).length;
  await p.evaluate(() => { const x = places.find(q => q.id === 'museo-ciencia-cosmos'); x.estado = window.__m[0]; x.desc.es = window.__m[1]; });
  ok(/^Museo interactivo/.test(abre) && sin === 0, 'el día que el planetario abra, basta con quitar el aviso de la ficha: desaparece también de «Dónde ir»', { abre, sin });

  ok(!errores.length, 'sin errores de página', errores.slice(0, 3).join(' · '));
  await b.close();
  console.log('\nprobar_cielo_sitios: ' + bien + ' bien, ' + malos + ' mal');
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error('ROTO:', e && e.stack || e); process.exit(2); });
