#!/usr/bin/env node
/* tools/modos_colores.js — LOS COLORES DE LA APP, POR PAPELES (nota 154, 24-12-2026)

   QUE HACE
   La app llevaba sus colores escritos a mano en cada regla: 1.700 en index.html. Para que los tres modos
   (aventura, oro, jerome) puedan cambiar el aspecto sin tocar una regla más, este guion cambia cada color por
   su papel, y deja el color de siempre como valor de reserva:

       background: rgba(212,175,55,.2)   ->   background: rgb(var(--m-ac, 212 175 55) / .2)
       color: rgba(255,255,255,.5)       ->   color: rgb(var(--m-tx, 255 255 255) / calc(.5 + var(--m-k, 0)))

   Sin modo no hay ninguna variable --m-*, manda la reserva y la app se ve exactamente igual que antes. No es
   una promesa: «--comprobar» lee la version anterior y la de ahora, resuelve las reservas y exige que las dos
   digan el mismo color en las mismas declaraciones, una por una.

   USO
     node tools/modos_colores.js --aplicar            cambia los ficheros (se puede repetir: lo ya cambiado no se toca)
     node tools/modos_colores.js --comprobar [BASE]   coteja con BASE (de entrada, HEAD) y sale con 1 si algo difiere
     node tools/modos_colores.js --pendientes         dice los colores sin papel y sale con 1 si hay (va en auditar.sh: una nota que
                                                      traiga uno a mano se veria mal en los modos, y sin esto no se sabria)
     node tools/modos_colores.js --contar             cuantos quedan a mano, por fichero

   PAPELES (los valores de cada modo estan en modulos/modos.css)
     --m-tx texto   --m-velo velo claro (rellenos y rayas)   --m-k cuanto se refuerza el texto suave
     --m-ac acento   --m-ac-t acento como texto   --m-sac texto sobre el acento
     --m-f0 --m-f1 --m-f2 fondos: pantalla, tarjeta, tarjeta resaltada
     --m-ok --m-in --m-av --m-pe  bien, informacion, aviso, peligro   (y -t, como texto)
     --m-so sombra   --m-ks cuanto pesa la sombra

   QUE NO TOCA: comentarios, url(...), las variables que ya existian (--gold, --panel…: las cambia modos.css), los
   selectores de FIJOS (lo que va sobre una foto, sobre el mapa o es siempre de noche) y el texto blanco de una regla
   con su propio fondo de color (un boton rojo lo lleva blanco en los tres modos).

   QUE NO VE: los colores de un style="..." y los de una cadena de JavaScript. Esos se ponen a mano, con su papel. */
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const RAIZ = path.join(__dirname, '..');

/* los ficheros y, en los modulos, donde llevan el CSS */
const FICHEROS = {
  'index.html': { style: true },
  'modulos/antes.js': { vars: ['CSS'] },
  'modulos/micoche.js': { vars: ['CSS'] },
  'modulos/perfil.js': { vars: ['ESTILOS'] },
  'modulos/emergencias.js': { vars: ['CSS'] },
};

/* selectores que se quedan como estan en los tres modos */
const FIJOS = [
  /cielo/i, /#tgci|\.tgci/, /apunta/i, /horizonte|\.hz-/i, /isla3d/i, /#v19-welcome|\.v19-w/, /v19-star|v19-shoot/,
  /\.bn-/, /custom-marker|marker-cluster|poi-active|gps-(?!toast|btn)|bus-stop|leaflet-marker/, /popup-photo-credit|detail-photo-credit/,
  /admin|#ad-|\.ad-|adm-/, /shop|cart|checkout|promo/, /tgg-|#v19-tour/, /\.auth-|#auth-/, /\.sos-112/,
];

const F = {};
function familia(papel, lista) { lista.split(' ').forEach(function (c) { F[c] = papel; }); }
familia('ac', '212,175,55 201,168,76 245,199,107 227,197,109 184,148,63 160,120,48 184,145,47 232,204,122 233,196,88 255,158,61 232,217,168 230,198,116');
familia('sac', '26,18,9 22,18,10 23,17,6 17,17,17 26,20,8 26,20,7');
familia('sok', '10,26,10 5,46,22');
familia('tx', '255,255,255 240,236,228 238,238,238 232,232,232 229,231,235 221,221,221');
familia('tx2', '148,163,184 215,220,230 226,232,240 187,187,187 203,213,225 156,163,175 204,204,204 119,119,119 136,136,136 138,142,149');
familia('f0', '15,17,23 13,16,24 8,10,16 13,20,32 10,10,20 12,12,24 17,17,24 13,13,20 10,16,28 18,21,30 10,13,20');
familia('f1', '27,35,48 14,14,14 18,24,35 17,24,39 26,26,46 20,20,40 28,28,28 20,28,40 20,22,26 14,25,40');
familia('f2', '45,58,74 28,33,44');
familia('ok', '74,222,128 134,239,172 155,226,158 120,230,170 126,203,143 110,231,183 159,240,192 76,175,80 52,211,153 46,204,113 129,199,132 102,187,106 187,247,208 110,231,160 110,231,168 42,122,90');
familia('in', '96,165,250 59,130,246 147,197,253 156,205,250 143,211,255 33,150,243 100,181,246 20,184,166 153,246,228 77,182,172 37,99,235 94,234,212');
familia('av', '245,158,11 249,115,22 234,179,8 251,191,36 253,224,71 253,230,138 252,211,77 251,146,60 253,186,116 250,204,21 255,193,7 255,183,77 255,213,79 229,115,28');
familia('pe', '239,68,68 248,113,113 252,165,165 220,80,80 255,179,179 255,107,107 255,80,80 229,115,115 255,138,101 255,112,67 254,202,202 220,140,140');
familia('so', '0,0,0');

const COLOR = /#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{4}\b|#[0-9a-fA-F]{3}\b|rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,\s*[\d.]+%?\s*)?\)/g;

function leer(c) {
  let m = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+%?)\s*)?\)$/.exec(c);
  if (m) return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? null : m[4] };
  let h = c.slice(1); if (h.length < 5) h = h.split('').map(function (x) { return x + x; }).join('');
  const n = function (i) { return parseInt(h.substr(i, 2), 16); };
  return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? String(Math.round(n(6) / 255 * 10000) / 10000) : null };
}
const alfa = function (a) { return a === null ? 1 : /%$/.test(a) ? parseFloat(a) / 100 : parseFloat(a); };
const sat = function (c) { const M = Math.max(c.r, c.g, c.b), m = Math.min(c.r, c.g, c.b); return M ? (M - m) / M : 0; };

function grupo(p) {
  if (/^(color|fill|stroke|caret-color|-webkit-text-fill-color|text-decoration-color|-webkit-text-stroke-color)$/.test(p)) return 'texto';
  if (/^background/.test(p)) return 'fondo';
  if (/shadow|^filter$/.test(p)) return 'sombra';
  if (/border|outline|accent-color|column-rule|scrollbar/.test(p)) return 'borde';
  return '';
}

/* el color de una declaracion, ya por papeles (o null si se queda como esta) */
function convertir(txt, prop, ctx) {
  const c = leer(txt), k = c.r + ',' + c.g + ',' + c.b, fam = F[k], g = grupo(prop);
  if (!fam || !g) return null;
  const base = c.r + ' ' + c.g + ' ' + c.b, a = c.a;
  const con = function (papel, al) { return 'rgb(var(--m-' + papel + ', ' + base + ')' + (al ? ' / ' + al : '') + ')'; };
  const suave = a === null || alfa(a) >= 1 ? '' : 'calc(' + a + ' + var(--m-k, 0))';
  if (fam === 'so') {
    if (g === 'sombra') return con('so', 'calc(' + (a === null ? '1' : a) + ' * var(--m-ks, 1))');
    if (g === 'texto') return con('sac', a || '');          // negro sobre el acento (un boton dorado)
    return null;                                            // el velo negro de detras de una hoja es el mismo en los tres
  }
  if (fam === 'tx') {
    if (g === 'texto') return ctx.sobreColor ? null : con('tx', suave);
    if (g === 'sombra') return null;
    if (a !== null && alfa(a) <= 0.5) return con('velo', a);
    return ctx.sobreColor ? null : (g === 'borde' ? con('velo', a || '') : null);   // un fondo blanco entero es un papel de verdad (un pomo, un QR)
  }
  if (fam === 'tx2') return g === 'texto' ? con('tx2', suave) : g !== 'sombra' && a !== null && alfa(a) <= 0.5 ? con('velo', a) : null;
  if (fam === 'sac' || fam === 'sok') return g === 'texto' ? con(fam, a || '') : null;
  if (fam === 'f0' || fam === 'f1' || fam === 'f2') {
    if (g === 'texto') return con('sac', a || '');          // texto oscuro: va sobre el acento
    if (g === 'fondo' || g === 'borde') return con(fam, a || '');
    return null;
  }
  if (g === 'texto') return con(fam + '-t', suave);
  return con(fam, a || '');
}

/* recorre el CSS: llama a cb(prop, valor, ini, fin, selectores, regla) con cada declaracion */
function recorrer(css, cb) {
  let i = 0, ini = 0; const pila = [];
  const reglas = [];
  const limpio = css.replace(/\/\*[\s\S]*?\*\//g, function (x) { return x.replace(/[^\n]/g, ' '); });
  const N = limpio.length; let com = null, par = 0;
  const cerrarDecl = function (fin) {
    const t = limpio.slice(ini, fin), m = /^\s*([\w-]+)\s*:/.exec(t);
    if (m && pila.length) {
      const v0 = ini + m[0].length;
      const r = pila[pila.length - 1]; r.decl.push({ prop: m[1].toLowerCase(), v0: v0, v1: fin });
    }
  };
  for (; i < N; i++) {
    const ch = limpio[i];
    if (com) { if (ch === '\\') i++; else if (ch === com) com = null; continue; }
    if (ch === '\\') { i++; continue; }                     // una comilla escapada, dentro del CSS que va en una cadena de JavaScript
    if (ch === '"' || ch === "'") { com = ch; continue; }
    if (ch === '(') { par++; continue; } if (ch === ')') { par--; continue; }
    if (par > 0) continue;
    if (ch === '{') { const sel = limpio.slice(ini, i).trim(); const r = { sel: sel, decl: [], padre: pila[pila.length - 1] || null }; pila.push(r); reglas.push(r); ini = i + 1; }
    else if (ch === '}') { cerrarDecl(i); pila.pop(); ini = i + 1; }
    else if (ch === ';') { cerrarDecl(i); ini = i + 1; }
  }
  reglas.forEach(function (r) {
    const sels = []; for (let q = r; q; q = q.padre) sels.push(q.sel);
    r.decl.forEach(function (d) { cb(d.prop, css.slice(d.v0, d.v1), d.v0, d.v1, sels.join(' « '), r, css); });
  });
  return limpio;
}

/* ¿la regla lleva su propio fondo de color, entero? Entonces su texto blanco es blanco en los tres modos */
function sobreColor(r, css) {
  return r.decl.some(function (d) {
    if (!/^background(-color|-image)?$/.test(d.prop)) return false;
    const v = css.slice(d.v0, d.v1).replace(/\/\*[\s\S]*?\*\//g, '');
    /* los que ya van por papeles cuentan con su reserva: asi pasarlo dos veces da lo mismo que pasarlo una */
    const cs = (v.match(COLOR) || []).concat((v.match(/--m-[\w-]+, \d+ \d+ \d+\)(?: \/ [\d.]+)?/g) || []).map(function (x) {
      const n = x.match(/, (\d+) (\d+) (\d+)\)(?: \/ ([\d.]+))?/); return 'rgba(' + n[1] + ',' + n[2] + ',' + n[3] + ',' + (n[4] || '1') + ')';
    }));
    return cs.some(function (c) { const k = leer(c); return alfa(k.a) > 0.75 && sat(k) > 0.45 && Math.max(k.r, k.g, k.b) > 90 && F[k.r + ',' + k.g + ',' + k.b] !== 'ac'; });
  });
}

function cambiarCss(css, cuenta) {
  const cambios = [];
  recorrer(css, function (prop, val, v0, v1, sel, r) {
    if (prop.indexOf('--') === 0) return;
    if (/url\(/.test(val)) return;
    if (FIJOS.some(function (x) { return x.test(sel); })) return;
    const ctx = { sobreColor: sobreColor(r, css) };
    const re = new RegExp(COLOR.source, 'g'); let m;
    const sin = val.replace(/\/\*[\s\S]*?\*\//g, function (x) { return ' '.repeat(x.length); });
    while ((m = re.exec(sin))) {
      const n = convertir(m[0], prop, ctx);
      if (n) cambios.push([v0 + m.index, v0 + m.index + m[0].length, n]);
    }
  });
  cambios.sort(function (a, b) { return b[0] - a[0]; });
  let s = css; cambios.forEach(function (c) { s = s.slice(0, c[0]) + c[2] + s.slice(c[1]); });
  if (cuenta) cuenta.n += cambios.length;
  return s;
}

/* los trozos de CSS de un fichero: [ini, fin] */
function trozos(nombre, s) {
  const cfg = FICHEROS[nombre], out = [];
  if (cfg.style) { const re = /<style[^>]*>([\s\S]*?)<\/style>/g; let m; while ((m = re.exec(s))) { const a = m.index + m[0].indexOf('>') + 1; out.push([a, a + m[1].length]); } }
  (cfg.vars || []).forEach(function (v) {
    const re = new RegExp('var ' + v + ' = ([`"\\[])'), m = re.exec(s); if (!m) throw new Error(nombre + ': no encuentro ' + v);
    const a = m.index + m[0].length;
    if (m[1] === '`') { let i = a; while (s[i] !== '`') { if (s[i] === '\\') i++; i++; } out.push([a, i]); }
    else { const fin = s.indexOf(';\n', a); out.push([a, fin]); }
  });
  return out;
}
/* en un modulo que escribe su CSS como "…\n" + "…", cada linea es una cadena: se cambian los colores uno a uno, sin mover comillas */
function cambiarTrozo(nombre, t, cuenta) { return cambiarCss(t, cuenta); }

function aplicar(seco) {
  let total = 0;
  Object.keys(FICHEROS).forEach(function (f) {
    const p = path.join(RAIZ, f); let s = fs.readFileSync(p, 'utf8'); const cuenta = { n: 0 }, antes = s.split('\n');
    trozos(f, s).reverse().forEach(function (t) { s = s.slice(0, t[0]) + cambiarTrozo(f, s.slice(t[0], t[1]), cuenta) + s.slice(t[1]); });
    total += cuenta.n;
    if (seco) {
      console.log((cuenta.n ? 'MAL ' : 'ok  ') + f + ': ' + cuenta.n + ' colores sin papel');
      s.split('\n').forEach(function (l, i) { if (l !== antes[i]) console.log('      ' + f + ':' + (i + 1) + '  ' + antes[i].trim().slice(0, 150)); });
      return;
    }
    if (cuenta.n) fs.writeFileSync(p, s);
    console.log(f + ': ' + cuenta.n + ' colores por papeles');
  });
  if (seco && total) console.log('\nnode tools/modos_colores.js --aplicar los pasa a papeles; sin modo se ven igual.');
  return total;
}

/* la reserva de cada var(--m-*) y las cuentas con sus reservas, resueltas: el color que se ve sin modo */
function resolver(v) {
  return v.replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/rgb\(var\(--m-[\w-]+, (\d+) (\d+) (\d+)\)(?: \/ ([^()]+|calc\([^()]*(?:\([^()]*\)[^()]*)*\)))?\)/g, function (_, r, g, b, a) {
      if (a) { a = a.replace(/var\(--m-\w+, ([\d.]+)\)/g, '$1'); const m = /^calc\(([\d.]+) ([+*]) ([\d.]+)\)$/.exec(a); if (m) a = String(m[2] === '+' ? +m[1] + +m[3] : +m[1] * +m[3]); }
      return 'C(' + [r, g, b, Math.round(alfa(a || null) * 10000) / 10000].join(',') + ')';
    })
    .replace(new RegExp(COLOR.source, 'g'), function (c) { const k = leer(c); return 'C(' + [k.r, k.g, k.b, Math.round(alfa(k.a) * 10000) / 10000].join(',') + ')'; })
    .replace(/\s+/g, ' ').trim();
}
function declaraciones(nombre, s) {
  const out = [];
  trozos(nombre, s).forEach(function (t) { recorrer(s.slice(t[0], t[1]), function (p, v, a, b, sel) { out.push(sel.replace(/\s+/g, ' ') + ' {' + p + ': ' + resolver(v) + '}'); }); });
  return out;
}
function comprobar(base) {
  let mal = 0;
  Object.keys(FICHEROS).forEach(function (f) {
    const antes = execFileSync('git', ['show', base + ':' + f], { cwd: RAIZ, maxBuffer: 64e6 }).toString('utf8'), hoy = fs.readFileSync(path.join(RAIZ, f), 'utf8');
    const A = declaraciones(f, antes), H = declaraciones(f, hoy);
    /* lo que haya de mas en la version de hoy (una regla nueva) no es un fallo; lo que falte o cambie de color, si */
    const cuenta = new Map(); H.forEach(function (x) { cuenta.set(x, (cuenta.get(x) || 0) + 1); });
    const faltan = A.filter(function (x) { const n = cuenta.get(x) || 0; if (n) { cuenta.set(x, n - 1); return false; } return true; });
    console.log((faltan.length ? 'MAL ' : 'ok  ') + f + ': ' + A.length + ' declaraciones, ' + faltan.length + ' distintas');
    faltan.slice(0, 12).forEach(function (x) { console.log('      ' + x.slice(0, 220)); });
    mal += faltan.length;
  });
  return mal;
}
function contar() {
  Object.keys(FICHEROS).forEach(function (f) {
    const s = fs.readFileSync(path.join(RAIZ, f), 'utf8'); let lit = 0, pap = 0;
    trozos(f, s).forEach(function (t) { const c = s.slice(t[0], t[1]).replace(/\/\*[\s\S]*?\*\//g, ''); lit += (c.match(COLOR) || []).length; pap += (c.match(/var\(--m-(?!k|ks)[\w-]+,/g) || []).length; });
    console.log(f + ': ' + pap + ' por papeles, ' + lit + ' a mano');
  });
}

module.exports = { recorrer: recorrer, trozos: trozos, FICHEROS: FICHEROS, resolver: resolver, declaraciones: declaraciones };
if (require.main === module) {
  const q = process.argv[2];
  if (q === '--aplicar') aplicar();
  else if (q === '--pendientes') process.exit(aplicar(true) ? 1 : 0);
  else if (q === '--comprobar') process.exit(comprobar(process.argv[3] || 'HEAD') ? 1 : 0);
  else if (q === '--contar') contar();
  else { console.log('uso: node tools/modos_colores.js --aplicar | --comprobar [BASE] | --pendientes | --contar'); process.exit(2); }
}
