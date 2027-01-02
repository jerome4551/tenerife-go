/* modos_mirar.js — SOLO PARA LAS PRUEBAS (nota 163): lo que tools/probar_modos_viaje.js y tools/probar_modos_cuenta.js miran igual en todas sus
 * páginas. Son las mismas comprobaciones que tools/probar_modos_sos.js lleva dentro, sacadas aquí para no escribirlas tres veces.
 *
 *   mirar(p, { grande })     lo que se sale por los lados, lo cortado, las palabras partidas o fuera de su botón, lo que se toca y mide menos de 44 px,
 *                            y si el SOS está a la vista arriba, en medio y abajo del todo
 *   contraste(p)             los textos con menos contraste del que pide WCAG AA con el fondo que tienen de verdad
 *   suelto(p)                huecos sin rellenar, claves sin texto, dibujos vacíos, y lo que se toca sin nombre o donde un lector de pantalla no lo oye
 *   barrido({…})             todo lo de mirar(), por anchos, idiomas, modos y páginas
 *   textos(filas, IDIOMAS)   los once idiomas, con sus huecos y sus cifras */
'use strict';
const MODOS = ['aventura', 'oro', 'jerome'], IDIOMAS = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
const AHI = "document.querySelector('.mo-hoj') || document.querySelector('#mo-hoy.open')";

const mirar = (p, o) => p.evaluate(([AHI, grande]) => {
  const o = { f: [], c: [], t: [], p: [], u: [] }, c = eval(AHI), W = innerWidth, R = document.createRange(); if (!c) return { f: ['no hay pagina'], c: [], t: [], p: [], u: [] };
  const q = e => (e.className && e.className.baseVal === undefined ? String(e.className).split(' ').slice(0, 2).join('.') : e.tagName) + ' «' + (e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 26) + '»';
  const ve = e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden', rueda = e => { for (let x = e; x && x !== c; x = x.parentElement) { const s = getComputedStyle(x); if (/auto|scroll/.test(s.overflowX) && x.scrollWidth > x.clientWidth) return true; } return false; };
  /* el SOS: su centro, sin nada encima y de buen tamaño */
  if (!c.matches('.mo-hoj')) { const y = c.scrollTop, m = cuando => { const l = [...c.querySelectorAll('.mo-sos')].filter(a => { const r = a.getBoundingClientRect(); if (!r.width || r.height < 43.5) return false; const e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!e && a.contains(e); }); if (!l.length) o.u.push('sin el SOS, ' + cuando); }; [[0, 'arriba'], [1e6, 'abajo'], [260, 'en medio']].forEach(([n, t]) => { c.scrollTop = n; c.dispatchEvent(new Event('scroll')); m(t); }); c.scrollTop = y; c.dispatchEvent(new Event('scroll')); }
  if (c.scrollWidth > c.clientWidth + 1) o.f.push('la pagina entera ' + c.scrollWidth + '>' + c.clientWidth);
  c.querySelectorAll('*').forEach(e => { if (!ve(e) || e.closest('svg, .mo-int-f, .decorado')) return; const r = e.getBoundingClientRect(); if ((r.left < -1 || r.right > W + 1) && !rueda(e)) o.f.push(q(e) + ' ' + Math.round(r.left) + '..' + Math.round(r.right));
    if (e.tagName !== 'INPUT' && e.scrollWidth > e.clientWidth + 1 && e.clientWidth && /hidden|clip/.test(getComputedStyle(e).overflowX) && !e.closest('.mo-isla, .mv-pai') && !(e.classList.contains('mo-marca') && getComputedStyle(e).visibility === 'hidden')) o.t.push(q(e)); });
  /* lo que dice un campo vacio («Mínimo 6 caracteres»), que quepa en el. Con la letra al 130 %, un buscador puede acabar en puntos: lo dice entero su nombre */
  c.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(e => { if (!ve(e) || e.value || !e.placeholder || (grande && e.type === 'search')) return; const s = getComputedStyle(e), g = document.createElement('canvas').getContext('2d'), n = k => parseFloat(s[k]) || 0, z = getComputedStyle(e, '::placeholder'); g.font = z.fontWeight + ' ' + z.fontSize + ' ' + z.fontFamily; const a = g.measureText(e.placeholder).width, w = e.getBoundingClientRect().width - n('paddingLeft') - n('paddingRight') - n('borderLeftWidth') - n('borderRightWidth'); if (a > w + 1) o.t.push('la ayuda de un campo «' + e.placeholder + '» ' + Math.round(a) + '>' + Math.round(w)); });
  c.querySelectorAll('button, a[href], input, summary').forEach(e => { if (!ve(e)) return; const r = e.getBoundingClientRect(); if (r.width < 43.5 || r.height < 43.5) o.c.push(q(e) + ' ' + Math.round(r.width) + '×' + Math.round(r.height)); });
  const t = document.createTreeWalker(c, NodeFilter.SHOW_TEXT); let x, m;
  while ((x = t.nextNode())) { const e = x.parentElement, re = /[\p{L}\p{M}\p{N}'’]{4,}/gu; if (!x.data.trim() || !e || !ve(e) || e.closest('svg, .mk-mail, [data-sin-traducir="el correo de la cuenta"]')) continue;
    while ((m = re.exec(x.data))) { if (/[\u3400-\u9fff]/.test(m[0]) || x.data[m.index - 1] === '\u00ad') continue; R.setStart(x, m.index); R.setEnd(x, m.index + m[0].length); if (new Set([...R.getClientRects()].filter(k => k.width > .5).map(k => Math.round(k.top / 4))).size > 1 && !(grande && m[0].length > 13)) o.p.push('partida «' + m[0] + '»'); }
    const B = e.closest('button, a'); if (!B) continue; const k = B.getBoundingClientRect(); R.selectNodeContents(x); if ([...R.getClientRects()].some(z => z.width > 1 && (z.left < k.left - .6 || z.right > k.right + .6))) o.p.push('fuera de su boton «' + x.data.trim().slice(0, 26) + '»');
    if ([...B.querySelectorAll('svg')].some(v => { const d = v.getBoundingClientRect(); return d.width && !v.closest('.mv-av') && [...R.getClientRects()].some(z => Math.min(z.right, d.right) - Math.max(z.left, d.left) > 1.5 && Math.min(z.bottom, d.bottom) - Math.max(z.top, d.top) > 3); })) o.p.push('encima de su dibujo «' + x.data.trim().slice(0, 26) + '»'); }
  return o;
}, [AHI, !!(o && o.grande)]);

const contraste = p => p.evaluate(AHI => {
  const col = s => { const m = /rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)/.exec(s); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : [0, 0, 0, 0]; }, lin = x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); };
  const lum = c => .2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]), sobre = (a, b) => [0, 1, 2].map(i => a[i] * a[3] + b[i] * (1 - a[3])), out = [], c = eval(AHI), w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT); let n = 0, t;
  while ((t = w.nextNode())) { const s = t.nodeValue.trim(), e = t.parentElement; if (!s || !/[\p{L}\p{N}]/u.test(s) || !e.getClientRects().length || getComputedStyle(e).visibility === 'hidden' || e.closest('svg, .mo-int:not(.liso), .mo-ft, .mv-por, .mv-pai, .mo-isla, [disabled], :disabled')) continue;
    let op = 1; const pila = []; for (let x = e; x; x = x.parentElement) { const cs = getComputedStyle(x); op *= +cs.opacity; const g = col(cs.backgroundColor); if (/gradient/.test(cs.backgroundImage) && x.matches('.mo-pri')) { pila.push([239, 192, 121, 1]); break; } if (g[3] > 0) pila.push(g); if (g[3] === 1) break; }
    let f = [13, 25, 52]; pila.reverse().forEach(g => { f = sobre(g, f); }); const cs = getComputedStyle(e), k0 = col(cs.color); k0[3] *= op; const k = sobre(k0, f), a = lum(k), z = lum(f), q = (Math.max(a, z) + .05) / (Math.min(a, z) + .05), g = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.6 && +cs.fontWeight >= 700);
    n++; if (q < (g ? 3 : 4.5) - .01) out.push([(e.closest('[class]') || e).className + ' «' + s.slice(0, 24) + '»', q.toFixed(2)]); }
  return { n, out };
}, AHI);

const suelto = p => p.evaluate(AHI => {
  const c = eval(AHI), r = []; if (!c) return ['no hay pagina'];
  const x = ((c.innerText + ' ' + [...c.querySelectorAll('[aria-label], [placeholder], [aria-valuetext]')].map(e => [e.getAttribute('aria-label'), e.getAttribute('placeholder'), e.getAttribute('aria-valuetext')].join(' ')).join(' ')).match(/\{\w\}|undefined|NaN|\[object|null\b|\b(mv|mk|mh|md|ms|mn|cielo|guiaCi|modo|pase|perfil|hz|auth)[A-Z]\w+/g) || []).join(); if (x) r.push(x);
  if ([...c.querySelectorAll('svg.mo-ic')].some(x => !x.childNodes.length)) r.push('un dibujo vacio'); if (!c.matches('.mo-hoj') && c.querySelectorAll('h1').length !== 1) r.push('titulos: ' + c.querySelectorAll('h1').length);
  /* el nombre que oye un lector de pantalla: sin lo que esta marcado como decorado. Y nada que se toque, dentro de una imagen o de un decorado */
  const oye = e => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let t, s = e.getAttribute('aria-label') || [...(e.labels || [])].map(l => l.textContent).join(' '); while ((t = w.nextNode())) if (!t.parentElement.closest('[aria-hidden="true"]')) s += t.data; return s; };
  [...c.querySelectorAll('button, a[href], input, summary')].filter(e => e.getClientRects().length).forEach(e => { if (!/[\p{L}\p{N}]/u.test(oye(e))) r.push('sin nombre: ' + (e.getAttribute('data-op') || e.className)); if (e.closest('[role="img"], [aria-hidden="true"]')) r.push('un lector de pantalla no lo oye: ' + (e.getAttribute('data-op') || e.className)); });
  const ks = [...c.querySelectorAll('[data-k]')].map(e => e.getAttribute('data-k')); if (new Set(ks).size !== ks.length) r.push('dos con el mismo data-k: ' + ks.filter((k, i) => ks.indexOf(k) !== i)[0]);
  if (/\.\.(?!\.)/.test(c.innerText.replace(/\.\.\./g, ''))) r.push('dos puntos seguidos'); return r;
}, AHI);

/* abre(ancho, alto): una app ya en su sitio; pon(p, g): enseña la pagina g; quita(p): cierra lo que haya encima */
async function barrido(o) {
  const M = { fuera: new Map(), chicos: new Map(), cortados: new Map(), partidas: new Map(), sinSos: new Map() }, pon2 = (m, k, id) => { if (!m.has(k)) m.set(k, []); m.get(k).push(id); }; let n = 0;
  await Promise.all(o.anchos.map(async w => { const p = await o.abre(w, w < 350 ? 568 : 844); if (o.letra) await p.evaluate(x => { document.documentElement.style.webkitTextSizeAdjust = x; document.documentElement.style.textSizeAdjust = x; }, o.letra);
    for (const lg of o.lgs) { if (o.quita) await o.quita(p); await p.evaluate(l => setLang(l), lg); await p.waitForTimeout(160);
      for (const g of o.paginas) { await o.pon(p, g); for (const m of MODOS) { await p.evaluate(x => TG_MODOS.aplicar(x, true), m); if (/^h-/.test(g)) await o.pon(p, g); await p.waitForTimeout(45); await p.evaluate(() => document.fonts.ready.then(() => new Promise(r => requestAnimationFrame(() => r())))); n++;   // la letra de cada modo llega despues de pintar: se mide con la suya
        const r = await mirar(p, { grande: !!o.letra }), id = w + '/' + lg + '/' + m + '/' + g; r.f.forEach(x => pon2(M.fuera, x.replace(/ -?\d+\.\.\d+$/, ''), id)); r.c.forEach(x => pon2(M.chicos, x, id)); r.t.forEach(x => pon2(M.cortados, x, id)); r.p.forEach(x => pon2(M.partidas, x, id)); r.u.forEach(x => pon2(M.sinSos, x, id)); } } }
    await p.context().close(); }));
  const di = m => m.size + ' · ' + [...m].slice(0, process.env.TODO ? 400 : 5).map(([k, v]) => k + ' [' + v.length + ': ' + v[0] + ']').join(process.env.TODO ? '\n        ' : ' | '), dice = (m, t) => { o.ok(!m.size, t, di(m)); if (process.env.TODO && m.size) console.log(di(m)); }, y = o.letra ? '…' : '';
  dice(M.sinSos, (o.letra ? 'con la letra al ' + o.letra.replace('%', ' %') + ', el' : 'el') + ' SOS a la vista, arriba, en medio y abajo del todo (' + n + ' pantallas: ' + o.anchos.length + ' anchos × ' + o.lgs.length + ' idiomas × 3 modos × ' + o.paginas.length + ' paginas)');
  dice(M.fuera, y + 'nada se sale por los lados'); dice(M.cortados, y + 'ningun texto cortado'); dice(M.partidas, y + 'ninguna palabra partida, ni fuera de su boton, ni encima de un dibujo'); dice(M.chicos, y + 'todo lo que se toca, de 44 px o mas');
}

function textos(F, lenguas) {
  const mal = [], h = s => [...new Set(s.match(/\{\w\}/g) || [])].sort().join(), ci = s => (s.match(/\d+/g) || []).sort().join();
  Object.keys(F).forEach(k => (lenguas || IDIOMAS).forEach(l => { const s = F[k][l], es = F[k].es; if (!s) { mal.push(k + '/' + l + ' falta'); return; } if (h(s) !== h(es)) mal.push(k + '/' + l + ' huecos ' + h(s) + ' / ' + h(es)); if (ci(s) !== ci(es)) mal.push(k + '/' + l + ' cifras ' + ci(s) + ' / ' + ci(es));
    if (/\{n\}/.test(es) && /\d/.test(s)) mal.push(k + '/' + l + ' una cifra en una fila con plural'); if (l.startsWith('zh') && !/[\u3400-\u9fff]/.test(s) && !/^\{\w\}/.test(s)) mal.push(k + '/' + l + ' sin una letra china'); if (l === 'fr' && /\S[:?;!](\s|$)/.test(s.replace(/https?:/g, '')) ) mal.push(k + '/fr sin su espacio: ' + s.slice(0, 40)); if (l === 'pl' && /\b(Pan|Pani|Państwo|Twój|Twoje|Twoja|jesteś)\b/.test(s)) mal.push(k + '/pl trata de ' + s.slice(0, 30)); }));
  return mal;
}
module.exports = { MODOS, IDIOMAS, mirar, contraste, suelto, barrido, textos };
