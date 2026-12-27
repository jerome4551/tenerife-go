#!/usr/bin/env node
/* teide_hielo.js — el aviso de hielo y nieve de los senderos altos del Teide: lo pone y lo quita en todos los sitios donde va, en los
 * once idiomas, y dice si algo no cuadra.
 *
 *   node tools/teide_hielo.js                                 dice como esta y si cuadra (0 si cuadra); no escribe nada
 *   node tools/teide_hielo.js --poner 2026-12-27 https://...  el Cabildo restringe: el aviso, delante, y cada ficha con su estado, ese
 *                                                             dia de comprobado y esa fuente. Si ya estaba puesto, cambia dia y fuente
 *   node tools/teide_hielo.js --quitar                        el Cabildo lo levanta: fuera el aviso y el estado
 *
 * QUE ES CADA COSA. Con la restriccion en vigor, cada texto empieza por el aviso (con ⚠️ y su fecha) y no se propone ir. Sin ella, acaba con
 * la regla de siempre, sin fecha (con hielo o nieve el Cabildo puede cerrar...). Las dos no van juntas: dicen lo mismo. Los textos, los
 * senderos, las fichas y las respuestas estan en tools/datos/teide-hielo.json.
 *
 * POR QUE EXISTE (27 de diciembre de 2026, nota 172). Son seis fichas y tres respuestas del Asistente por once idiomas, en veintitantos
 * ficheros, y pasa todos los inviernos. Se puso a mano con la nota 48; la 172 lo quitaba porque Tenerife ON ya no enseñaba la noticia, pero
 * nadie habia publicado que se hubiera levantado, y la nota del Cabildo dice que sigue «hasta que una nueva resolucion deje sin efecto las
 * medidas». Que ya no se encuentre no es que ya no este: SOLO SE QUITA CON UNA FUENTE QUE DIGA QUE SE HA LEVANTADO.
 *
 * COMO TRABAJA. Primero lo mira todo y despues escribe: si un texto no esta como se espera (alguien lo cambio a mano, falta en un idioma,
 * sale dos veces), se para, dice cual y no toca nada. El polaco, el rumano y el Asistente los monta con las herramientas de siempre.
 */
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const RAIZ = path.join(__dirname, '..');
const DATOS = JSON.parse(fs.readFileSync(path.join(__dirname, 'datos', 'teide-hielo.json'), 'utf8'));
const IDIOMAS = Object.keys(DATOS.aviso), FICHAS = Object.keys(DATOS.fichas);
const args = process.argv.slice(2);
const morir = m => { console.error('teide_hielo: ' + m); process.exit(2); };
const PONER = args[0] === '--poner', QUITAR = args[0] === '--quitar';
if (args.length && !PONER && !QUITAR) morir('uso: node tools/teide_hielo.js [--poner AAAA-MM-DD https://... | --quitar]');
if (PONER && !(/^20\d\d-[01]\d-[0-3]\d$/.test(args[1] || '') && /^https:\/\/[^\s"\\]+$/.test(args[2] || ''))) morir('--poner pide el dia (AAAA-MM-DD) y la fuente (https://...)');

const sep = L => (L === 'zh' || L === 'zht') ? '' : ' ';
/* como esta un texto: 'puesto' (el aviso delante), 'quitado' (la regla al final) o null (ni una cosa ni la otra, o las dos) */
function comoEsta(L, t) {
  const con = t.startsWith(DATOS.aviso[L] + sep(L)), sin = t.endsWith(sep(L) + DATOS.regla[L]) && !t.startsWith('⚠');
  return con && !t.includes(DATOS.regla[L]) ? 'puesto' : sin && !con ? 'quitado' : null;
}
/* el texto de la ficha, sin el aviso ni la regla */
function pelado(L, t) {
  return comoEsta(L, t) === 'puesto' ? t.slice((DATOS.aviso[L] + sep(L)).length) : t.slice(0, t.length - (sep(L) + DATOS.regla[L]).length);
}
const vestido = (L, t, puesto) => puesto ? DATOS.aviso[L] + sep(L) + t : t + sep(L) + DATOS.regla[L];

/* los ficheros, en memoria: se escriben al final, todos o ninguno */
const FICH = {};
const lee = f => f in FICH ? FICH[f] : (FICH[f] = fs.readFileSync(path.join(RAIZ, f), 'utf8'));
const viejos = {};
function cambia(f, viejo, nuevo, que) {
  const s = lee(f), n = s.split(viejo).length - 1;
  if (n !== 1) morir(que + ': en ' + f + ' su texto sale ' + n + ' veces, y tenia que salir una. No se ha escrito nada.');
  if (!(f in viejos)) viejos[f] = s;
  FICH[f] = s.replace(viejo, () => nuevo);
}
const lista = (dir, re) => fs.readdirSync(path.join(RAIZ, dir)).filter(x => re.test(x)).sort().map(x => dir + '/' + x);

/* 1 · las fichas: el castellano en index.html, y los demas en su fuente */
const BLOQUE = id => {
  const s = lee('index.html'), i = s.indexOf('\n  { id:"' + id + '"');
  if (i < 0 || s.indexOf('\n  { id:"' + id + '"', i + 5) >= 0) morir('no encuentro la ficha ' + id + ' en index.html, o sale dos veces');
  let f = s.indexOf('\n  { id:"', i + 5); if (f < 0) f = s.indexOf('\n];', i);
  return s.slice(i, f);
};
const deBloque = (b, re) => (b.match(re) || [])[1];
const TX = {};                             // idioma -> clave -> texto
IDIOMAS.forEach(L => { TX[L] = {}; });
const EST = {};
FICHAS.forEach(id => {
  const b = BLOQUE(id);
  TX.es[id] = deBloque(b, /\n {4}desc:\{ es:"([^"]*)"/) || morir(id + ': no encuentro su descripcion en index.html');
  EST[id] = { estado: deBloque(b, /\bestado:"([^"]*)"/), verificado: deBloque(b, /\bverificado:"([^"]*)"/), fuente: deBloque(b, /\bfuente:"([^"]*)"/) };
});
IDIOMAS.filter(L => L !== 'es').forEach(L => {
  const d = JSON.parse(lee('idiomas/' + L + '.json'));
  FICHAS.forEach(id => { TX[L][id] = (d[id] || {}).desc || morir(L + ': ' + id + ' no tiene descripcion en idiomas/' + L + '.json'); });
});
/* 2 · las respuestas del Asistente, como las lee la app */
const RESPUESTAS = Object.keys(DATOS.respuestas).reduce((a, f) => a.concat(DATOS.respuestas[f].map(id => [f, id])), []);
IDIOMAS.forEach(L => {
  const e = JSON.parse(lee('faq/' + L + '.json')).e;
  RESPUESTAS.forEach(([, id]) => { TX[L][id] = (e.find(x => x.id === id) || {}).a || morir(L + ': no encuentro la respuesta ' + id + ' en faq/' + L + '.json'); });
});

/* COMO ESTA, y si cuadra */
const CLAVES = FICHAS.concat(RESPUESTAS.map(r => r[1])), mal = [];
const cuenta = { puesto: 0, quitado: 0 };
IDIOMAS.forEach(L => CLAVES.forEach(k => {
  const c = comoEsta(L, TX[L][k]);
  if (c) cuenta[c]++; else mal.push(L + ' ' + k + ': ni empieza por el aviso ni acaba con la regla (o tiene las dos cosas): ' + TX[L][k].slice(0, 50) + '…');
}));
const total = IDIOMAS.length * CLAVES.length, puesto = cuenta.puesto === total;
if (!mal.length && !puesto && cuenta.quitado !== total) mal.push('a medias: ' + cuenta.puesto + ' textos con el aviso y ' + cuenta.quitado + ' sin el');
if (puesto) FICHAS.forEach(id => {
  const e = EST[id];
  if (e.estado !== DATOS.fichas[id] || !/^20\d\d-\d\d-\d\d$/.test(e.verificado || '') || !/^https:\/\//.test(e.fuente || '')) mal.push(id + ': con el aviso puesto, su estado, su dia o su fuente no son los que tocan: ' + JSON.stringify(e));
});
else if (!mal.length) FICHAS.forEach(id => { if (EST[id].estado) mal.push(id + ': sin el aviso, y sigue con estado «' + EST[id].estado + '»'); });

if (!PONER && !QUITAR) {
  mal.forEach(m => console.log('  MAL  ' + m));
  if (!mal.length) console.log(puesto ? 'puesto: ' + total + ' textos empiezan por el aviso (' + FICHAS.length + ' fichas y ' + RESPUESTAS.length + ' respuestas, en ' + IDIOMAS.length
    + ' idiomas); comprobado el ' + EST[FICHAS[0]].verificado + ' en ' + EST[FICHAS[0]].fuente : 'quitado: ' + total + ' textos acaban con la regla de siempre, sin fecha');
  process.exit(mal.length ? 1 : 0);
}

/* PONER Y QUITAR */
if (mal.length && !(puesto && PONER)) { mal.forEach(m => console.error('  MAL  ' + m)); morir('no esta como se espera. No se ha escrito nada.'); }
const j = JSON.stringify;
FICHAS.forEach(id => {
  /* el estado, detras de la primera linea (y de «reserva», si la lleva) */
  const b = BLOQUE(id), limpio = b.replace(/\n {4}estado:"[^"]*", verificado:"[^"]*",\n {4}fuente:"[^"]*",/, '');
  if (/\b(?:estado|verificado|fuente):"/.test(limpio)) morir(id + ': su estado no esta escrito como en las demas fichas. No se ha escrito nada.');
  const t = TX.es[id], n = vestido('es', pelado('es', t), PONER), linea = '\n    desc:{ es:"';
  if (limpio.split(linea).length !== 2) morir(id + ': no encuentro donde va su estado. No se ha escrito nada.');
  const nuevo = limpio.replace(linea + t + '"', () => (PONER ? '\n    estado:"' + DATOS.fichas[id] + '", verificado:"' + args[1] + '",\n    fuente:"' + args[2] + '",' : '') + linea + n + '"');
  if (nuevo === limpio && t !== n) morir(id + ': no he podido cambiar su descripcion. No se ha escrito nada.');
  cambia('index.html', b, nuevo, id);
});
const PL = lista('idiomas/pl-lugares', /\.json$/), RO = lista('idiomas/ro-fuente', /^lugares-\d+\.json$/);
const donde = (fs_, tx, que) => { const c = fs_.filter(f => lee(f).includes(tx)); if (c.length !== 1) morir(que + ': su texto esta en ' + c.length + ' ficheros de la fuente, y tenia que estar en uno. No se ha escrito nada.'); return c[0]; };
IDIOMAS.forEach(L => {
  if (L !== 'es') FICHAS.forEach(id => {
    const t = TX[L][id], n = vestido(L, pelado(L, t), PONER);
    if (t === n) return;
    if (L === 'pl') cambia(donde(PL, j(t), 'pl ' + id), j(t), j(n), 'pl ' + id);
    else if (L === 'ro') {
      const f = donde(RO, j(t), 'ro ' + id), e = TX.es[id];
      cambia(f, j(t), j(n), 'ro ' + id); cambia(f, j(e), j(vestido('es', pelado('es', e), PONER)), 'ro ' + id + ', su castellano');
    } else cambia('idiomas/' + L + '.json', j(t), j(n), L + ' ' + id);
  });
  RESPUESTAS.forEach(([f, id]) => {
    const t = TX[L][id], n = vestido(L, pelado(L, t), PONER), corto = f.replace(/^faq-kb-bloque-/, '');
    if (t === n) return;
    if (L === 'bg' || L === 'ro') cambia('faq/fuente/' + L + '/' + corto, j(t), j(n), L + ' ' + id);
    else cambia('faq/fuente/' + f, j(t), j(n), L + ' ' + id);
    if (L === 'es') cambia('faq/fuente/ro/' + corto, j(t), j(n), 'ro ' + id + ', su castellano');
  });
});
Object.keys(viejos).forEach(f => fs.writeFileSync(path.join(RAIZ, f), FICH[f]));
console.log((PONER ? 'puesto' : 'quitado') + ' en ' + Object.keys(viejos).length + ' ficheros; ahora, el polaco, el rumano y el Asistente');
const corre = (que, ...a) => { const s = execFileSync(que, a, { cwd: RAIZ, encoding: 'utf8' }).trim().split('\n'); console.log('  ' + s[s.length - 1]); };
corre(process.execPath, 'tools/lugares_idioma.js', 'montar', 'pl');
corre(process.execPath, 'tools/lugares_traduccion.js', 'ro');
corre('python3', 'tools/generar_faq.py');
corre(process.execPath, 'tools/teide_hielo.js');
