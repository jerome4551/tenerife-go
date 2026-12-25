#!/usr/bin/env node
/* «Ver en el mapa del cielo» abre la ficha de lo que se toco, y cada cosa esta donde esta (nota 161, 25-12-2026).
 *
 * El catalogo llevaba a la carta solo con el sitio, y la carta buscaba que habia alli. En el centro de las Pleyades esta Alcione:
 * se abria la ficha de Alcione. Las 82 constelaciones que salen aqui y nueve variables abrian una ficha vacia. Y cuatro variables
 * que no llegan a la carta (χ Cyg, R Leo, R CrB y T CrB) no tenian sitio: iban al punto 0,0 del cielo, en Piscis, y de ahi salian
 * sus horas y sus alturas. Ningun control lo veia: todo eran numeros.
 *
 *   1. los datos: cada estrella, doble, variable y objeto cae en la constelacion que dice (limites de la UAI, con el motor), y su
 *      altura maxima es la de su declinacion;
 *   2. en la pantalla: todas las filas del catalogo, una a una; la ficha es de lo tocado, dice que es, y la altura que da es la que
 *      sale de una cuenta hecha aqui aparte (tiempo sidereo y precesion), no con el codigo del panel;
 *   3. lo mismo con «Lo mejor para esta noche»;
 *   4. en los once idiomas, las que fallaban;
 *   5. el brillo de una variable, de cuanto a cuanto, y con que se ve: T CrB, con telescopio, que solo sube cada 80 años;
 *   6. con el datos/cielo.json de antes guardado en el movil: las cuatro sin sitio no salen, y las demas, donde estan.
 *
 *     node tools/probar_cielo_mapa.js PUERTO        (con la app servida en ese puerto, como en tools/auditar.sh) */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path');
const PUERTO = process.argv[2] || '8766', APP = 'http://127.0.0.1:' + PUERTO + '/index.html';
const D = JSON.parse(fs.readFileSync(path.join(path.dirname(__dirname), 'datos/cielo.json'), 'utf8'));
const SIN_CARTA = ['χ Cyg', 'R Leo', 'R CrB', 'T CrB'];
let bien = 0, malos = 0;
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)).slice(0, 700) : '')); }
};

/* la altura de un astro sobre Izaña, en grados y sin refraccion: precesion desde J2000, tiempo sidereo de Greenwich y el triangulo */
const R = Math.PI / 180;
function altura(ra, dec, ms) {
  const d = ms / 86400000 + 2440587.5 - 2451545, a = d / 365.25;
  const ra2 = ra + (46.1244 + 20.0431 * Math.sin(ra * R) * Math.tan(dec * R)) * a / 3600, dec2 = dec + 20.0431 * Math.cos(ra * R) * a / 3600;
  const H = (280.46061837 + 360.98564736629 * d + D.obs.lon - ra2) * R, L = D.obs.lat * R;
  return Math.asin(Math.sin(L) * Math.sin(dec2 * R) + Math.cos(L) * Math.cos(dec2 * R) * Math.cos(H)) / R;
}

async function abrir(b, datos) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  if (datos) await ctx.route(/\/datos\/cielo\.json/, r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(datos) }));
  const p = await ctx.newPage(); p.errores = [];
  p.on('pageerror', e => p.errores.push(String(e && e.message || e).slice(0, 200)));
  await p.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tg_lang', 'es'); localStorage.setItem('tgo_consent', JSON.stringify({ v: 'denied', t: Date.now() })); } catch (e) {} });
  await p.goto(APP, { waitUntil: 'load', timeout: 60000 });
  await p.waitForTimeout(800);
  await p.evaluate(() => { const x = document.getElementById('v19-welcome-start'); if (x) x.click(); });
  await p.waitForTimeout(800);
  await p.evaluate(async () => {
    await window.TG_CIELO_CARGAR(); await TG_CIELO.cargar();
    const S = TG_CIELO.estado;
    S.cat.tipo = 'todo'; S.cat.nivel = 0; S.cat.estaNoche = false;
    window.__ficha = () => {
      const f = document.querySelector('#cielo-cuerpo .cielo-ficha');
      return f ? { nom: f.querySelector('.cielo-ficha-nom').textContent, tipo: f.querySelector('.cielo-ficha-tipo').textContent, ahora: (f.querySelector('.cielo-ficha-ahora') || {}).textContent || '', txt: f.innerText,
        ms: ((S.mapa.t || new Date()).getTime ? (S.mapa.t || new Date()).getTime() : +S.mapa.t) + (S.mapa.desfase || 0) } : null;
    };
    /* la fila de algo en el catalogo, y su boton de la carta */
    window.__carta = async x => {
      S.cat.busca = x.des || x.nombre; await TG_CIELO.ver('catalogo');
      const pega = s => s.replace(/\s/g, ''), nom = pega(x.nombre && x.des && x.des !== x.nombre ? x.nombre + x.des : (x.nombre || x.des));
      const it = [...document.querySelectorAll('#cielo-cuerpo .cielo-item')].find(y => y.querySelector('.cielo-item-ico').textContent === x.ico && pega(y.querySelector('.cielo-item-nom').textContent) === nom);
      S.cat.busca = '';
      if (!it) return { fila: false };
      const bt = [...it.querySelectorAll('button')].find(y => /^🗺️/.test(y.textContent));
      if (!bt) return { fila: true, boton: false };
      const sub = it.querySelector('.cielo-item-sub').textContent;
      bt.click();
      return { fila: true, boton: true, sub, ficha: window.__ficha() };
    };
    /* que tiene que decir que es: una variable es una estrella */
    window.__tipo = x => x.k === 'dob' ? tx('cieloTipoDoble') : x.k === 'con' ? tx('cieloTipoConstelacion') : x.k === 'obj' ? '' : tx('cieloTipoEstrella');
  });
  return p;
}

(async () => {
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-proxy-server', '--no-sandbox'] });
  const p = await abrir(b);
  const IDI = await p.evaluate(() => SUPPORTED_LANGS.slice());

  console.log('\n1. Los datos: cada cosa, en su constelación');
  const listas = { estrellas: D.estrellas, dobles: D.dobles, variables: D.variables, objetos: D.objetos };
  const donde = await p.evaluate(l => Object.keys(l).map(k => [k, l[k].map(o => { try { return Astronomy.Constellation(o.ra / 15, o.dec).symbol; } catch (e) { return String(e.message || e); } })]),
    Object.fromEntries(Object.entries(listas).map(([k, v]) => [k, v.map(o => ({ ra: o.ra, dec: o.dec }))])));
  const malD = []; let cuantas = 0;
  donde.forEach(([k, simbolos]) => simbolos.forEach((s, i) => {
    const o = listas[k][i], q = k + ' ' + (o.des || o.n || o.b || o.id);
    cuantas++;
    if (s !== o.c.replace(/^Se[12]$/, 'Ser')) malD.push(q + ': dice ' + o.c + ' y cae en ' + s);        // OpenNGC parte la Serpiente en dos: la cabeza y la cola
    if (Math.abs(90 - Math.abs(D.obs.lat - o.dec) - o.alt) > 0.06) malD.push(q + ': altura máxima ' + o.alt + ' con declinación ' + o.dec);
  }));
  ok(!malD.length, cuantas + ' estrellas, dobles, variables y objetos: cada uno cae en la constelación que dice, y su altura máxima es la de su declinación', malD.slice(0, 8).join(' · '));

  console.log('\n2. Del catálogo a la carta');
  const filas = await p.evaluate(async () => {
    const out = [];
    for (const x of TG_CIELO.catalogo()) out.push(Object.assign({ k: x.k, nombre: x.nombre, des: x.des, vis: x.vis, alt: x.alt, ra: x.o.ra, dec: x.o.dec, tipo: window.__tipo(x) }, await window.__carta(x)));
    return out;
  });
  const malF = [], alturas = [], vistas = {};
  const num = s => Number(s.replace('−', '-').replace(',', '.'));
  filas.forEach(x => {
    const q = x.k + ' ' + (x.nombre || x.des);
    if (!x.fila) { if (x.vis !== 'n') malF.push(q + ': sin fila'); return; }        // las seis constelaciones que no salen no tienen fila
    if (!x.boton) { if (!(x.alt <= 0)) malF.push(q + ': sin botón'); return; }
    vistas[x.k] = (vistas[x.k] || 0) + 1;
    const f = x.ficha, espera = x.nombre || x.des;
    if (!f || !f.nom.includes(espera)) return malF.push(q + ' → ' + (f ? f.nom : 'nada'));
    const tipo = f.tipo.split(' · ')[0];
    if (!tipo || (x.tipo ? tipo !== x.tipo : !x.sub.startsWith(tipo))) malF.push(q + ': la ficha dice «' + f.tipo + '»');
    if (x.k === 'var' && !f.txt.includes(x.sub.split(' · ')[0])) malF.push(q + ': la ficha no dice «' + x.sub.split(' · ')[0] + '»');       // que clase de variable es
    if (x.ra === undefined) return;
    const h = altura(x.ra, x.dec, f.ms), m = f.ahora.match(/a (−?[\d,]+)° de altura/);
    if (m ? Math.abs(num(m[1]) - h) > 1.2 : h > 1.2) malF.push(q + ': «' + f.ahora + '» y está a ' + h.toFixed(1) + '°');
    if (m) alturas.push(q);
  });
  const total = Object.values(vistas).reduce((s, n) => s + n, 0);
  ok(!malF.length && vistas.con === 82 && vistas.var === D.variables.length && vistas.dob === D.dobles.length && total > 370,
     'las ' + total + ' filas con «Ver en el mapa del cielo» abren su ficha (' + vistas.est + ' estrellas, ' + vistas.dob + ' dobles, ' + vistas.var + ' variables, ' + vistas.con + ' constelaciones y ' + vistas.obj + ' objetos), y ninguna vacía',
     malF.length + ': ' + malF.slice(0, 8).join(' · ') + ' ' + JSON.stringify(vistas));
  ok(alturas.length > 60, 'y las ' + alturas.length + ' que están por encima del horizonte a esa hora, a la altura que sale de la cuenta hecha aparte', alturas.length);

  console.log('\n3. De «Lo mejor para esta noche» a la carta');
  const mejores = await p.evaluate(async () => {
    const out = [];
    for (const f of ['2026-12-25', '2027-04-10', '2027-07-15', '2027-10-05']) {
      for (let i = 0; ; i++) {
        await TG_CIELO.ver('noche', f);
        const t = [...document.querySelectorAll('#cielo-cuerpo .cielo-tarjeta')].find(x => x.querySelector('h3') && x.querySelector('h3').textContent.includes(tx('cieloMejores')));
        const it = t && [...t.querySelectorAll('.cielo-item')][i];
        if (!it) break;
        const nom = it.querySelector('.cielo-item-nom').textContent, tipo = it.querySelector('.cielo-item-sub').textContent.split(' · ')[0];
        it.click(); const r = window.__ficha();
        out.push({ f, nom, tipo, da: r && r.nom, daTipo: r && r.tipo.split(' · ')[0] });
      }
    }
    return out;
  });
  const malM = mejores.filter(x => x.nom !== x.da || x.tipo !== x.daTipo);
  ok(!malM.length && mejores.length > 30, 'en cuatro noches del año, ' + mejores.length + ' filas, y cada una abre la suya', malM.slice(0, 5));

  console.log('\n4. En los once idiomas');
  const malI = [];
  for (const l of IDI) {
    const r = await p.evaluate(async l => {
      setLang(l); await new Promise(x => setTimeout(x, 60));
      const cat = TG_CIELO.catalogo(), out = [];
      for (const des of ['M45', 'ζ UMa · 80 UMa', 'Orion', 'R CrB', 'T CrB', 'R Sct']) {
        const x = cat.find(y => y.des === des), c = await window.__carta(x);
        out.push([des, x.nombre || x.des, c.ficha && c.ficha.nom, c.ficha && c.ficha.tipo, window.__tipo(x)]);
      }
      return out;
    }, l);
    r.forEach(([des, nom, da, tipo, espera]) => { if (!da || !da.includes(nom) || !tipo || (espera && tipo.split(' · ')[0] !== espera)) malI.push(l + ' ' + des + ' → ' + da + ' (' + tipo + ')'); });
  }
  ok(!malI.length, 'Pléyades, Mizar y Alcor, Orión, R CrB, T CrB y R Sct abren la suya, con su nombre y lo que es, en los ' + IDI.length, malI.slice(0, 6).join(' · '));

  console.log('\n5. El brillo de una variable');
  const malV = [];
  for (const l of IDI) {
    const r = await p.evaluate(async l => {
      setLang(l); const S = TG_CIELO.estado; S.cat.tipo = 'variables'; S.cat.busca = ''; await TG_CIELO.ver('catalogo');
      const it = [...document.querySelectorAll('#cielo-cuerpo .cielo-item')], L = TG_CIELO.catalogo().filter(x => x.k === 'var'), panel = document.getElementById('cielo-cuerpo');
      const n = x => (Math.round(x * 10) / 10).toLocaleString(typeof TG_LOCALES !== 'undefined' && TG_LOCALES[l] || l, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
      const out = it.map((y, i) => ({ des: L[i].des, max: L[i].o.max, min: L[i].o.min, sub: y.querySelector('.cielo-item-sub').textContent, niv: y.querySelector('.cielo-niv').textContent, cabe: y.scrollWidth <= y.clientWidth + 1 }));
      S.cat.tipo = 'todo';
      return { out, n1: tx('cieloNiv1'), n3: tx('cieloNiv3'), cabe: panel.scrollWidth <= panel.clientWidth + 1 };
    }, l);
    if (r.out.length !== D.variables.length || !r.cabe) malV.push(l + ': ' + r.out.length + ' filas, cabe ' + r.cabe);
    r.out.forEach(x => {
      const cifras = (x.sub.match(/\d+[.,]\d–\d+[.,]\d/) || [''])[0].split('–').map(num);
      if (Math.abs(cifras[0] - x.max) > 0.051 || Math.abs(cifras[1] - x.min) > 0.051) malV.push(l + ' ' + x.des + ': «' + x.sub + '»');
      if (x.niv !== (x.des === 'T CrB' ? r.n3 : r.n1) || !x.cabe) malV.push(l + ' ' + x.des + ': ' + x.niv);
    });
  }
  ok(!malV.length, 'en los ' + IDI.length + ' idiomas, cada fila dice de cuánto a cuánto va (no solo el máximo), y T CrB pide telescopio: solo llega a la magnitud 2 en una erupción', malV.slice(0, 6).join(' · '));
  ok(!p.errores.length, 'sin errores de página', p.errores.slice(0, 3).join(' · '));

  console.log('\n6. Con los datos de antes guardados en el móvil');
  const viejo = JSON.parse(JSON.stringify(D)); viejo.variables.forEach(v => { delete v.ra; delete v.dec; });
  const q = await abrir(b, viejo);
  const r6 = await q.evaluate(() => { setLang('es'); return TG_CIELO.catalogo().filter(x => x.k === 'var').map(x => ({ des: x.des, ra: x.o.ra, dec: x.o.dec })); });
  const lejos = r6.filter(x => { const v = D.variables.find(y => y.des === x.des); return Math.abs(v.ra - x.ra) > 0.02 || Math.abs(v.dec - x.dec) > 0.02; });
  ok(r6.length === D.variables.length - SIN_CARTA.length && !r6.some(x => SIN_CARTA.includes(x.des)) && !lejos.length && !q.errores.length,
     'las cuatro sin sitio (' + SIN_CARTA.join(', ') + ') no salen; las otras ' + r6.length + ', donde están', { r6, errores: q.errores });

  await b.close();
  console.log('\nprobar_cielo_mapa: ' + bien + ' bien, ' + malos + ' mal');
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error('ROTO:', e && e.stack || e); process.exit(2); });
