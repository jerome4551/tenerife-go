#!/usr/bin/env node
/* tirones.js — los tirones de cada coreografía (nota 142, 18 de diciembre de 2026).

   Un tirón es un cambio brusco de velocidad: algo que iba a una velocidad y al cuadro siguiente va a otra (frena de golpe, arranca
   de golpe o cambia de dirección de golpe). Es lo que hace que un movimiento se vea «a saltos».

     node tools/entrenador/pruebas/tirones.js                 mide las 799 y las compara con lo apuntado (tirones-apuntados.json);
                                                              sale con 1 si alguna ha empeorado
     node tools/entrenador/pruebas/tirones.js id [id…]        solo esas, con sus cifras
     node tools/entrenador/pruebas/tirones.js --apuntar       apunta lo medido como lo bueno (después de un cambio querido)
     node tools/entrenador/pruebas/tirones.js --elegir        vuelve a elegir los ajustes finos (FINO, en src/60-director.js) y
                                                              escribe la tabla. Después: construir.py y --apuntar. Tarda: mide
                                                              cada ajuste en las 799 (de media hora a hora y media, según el equipo)

   CÓMO SE MIDE. El Director del módulo construido (modulos/entrenador.js), con la vida puesta, a 60 cuadros por segundo: la
   repetición (dos vueltas: el empalme también cuenta) y cada secuencia de los pasos. De cada punto del cuerpo, el cambio de
   velocidad como VECTOR (cm/s), de dos maneras:
     · de un cuadro al siguiente (t, tc, ta);
     · en dos cuadros (t2, tc2, ta2): la velocidad de un cuadro menos la de dos cuadros antes.
   Grupos: t, las puntas (pelvis, cabeza, muñecas, tobillos); tc, el cuerpo (pelvis y cabeza); ta, las articulaciones de en medio
   (codos y rodillas). Y r, la media cuadrática del tirón de un cuadro en las puntas: todo el movimiento, no su peor instante.
   (nota 143) Y tt, EL TIRÓN JUNTO AL TOPE: de cada miembro clavado (una mano en la barra, un pie en el suelo), lo que se aparta su
   codo o su rodilla de la línea del hombro a la muñeca (de la cadera al tobillo), y cuánto cambia la velocidad de eso de un cuadro
   al siguiente (cm/s), mientras al miembro le falte menos de 0,35 cm para estar recto en alguno de los tres cuadros de la cuenta.
   Es «salir de recto de golpe» (y llegar): ta no lo ve cuando la coreografía tiene un tirón mayor en otro sitio.

   LA FASE. Una esquina del camino no cae justo en un cuadro: cae entre dos, y se reparte entre los dos según el instante. La
   MISMA coreografía con el MISMO motor da de un cuadro al siguiente desde la mitad hasta todo (medido: la mediana de las 799 cambia
   un 46 %). Por eso todo se mide cuatro veces, empezando 0, 1/4, 1/2 y 3/4 de cuadro más tarde, y de cada medida se toma la mayor.
   (La nota 141 midió con una sola fase y dijo «14 empeoran»: de esas 14, la más citada, el peso muerto con barra, no empeoraba.)

   PEOR Y MEJOR. Una medida está peor que otra si la pasa en más de 2 cm/s y en más de un 5 %; mejor, lo mismo al revés.

   LOS AJUSTES FINOS (--elegir). Siete arreglos del Director que en unas coreografías quitan un tirón y en otras lo ponen (p, r,
   s, a, t, h, e: están explicados en src/60-director.js, sobre la tabla FINO). De los cuatro primeros se prueba cada uno, y unas
   cuantas parejas, puesto en las 799. Los dos de la nota 143 (t, el tope blando; h, la bisagra recordada) solo cambian algo en unas
   pocas coreografías (las que clavan un brazo a algo fijo; las que vuelven a resolver un brazo tendido a un punto): primero se
   mira en cuáles (con el ajuste y sin él, a ver si algún cuadro sale distinto) y solo en esas se prueban, solos y con cada uno de
   los demás.
   Una coreografía se queda con un ajuste si, con él:
     1) ninguna medida de tirón queda peor que sin ajustes, y la media de todo el movimiento no sube. (nota 143) Sin excepción: la
        nota 142 lo dejaba pasar si aun así no quedaba peor que ANTES, y «sin ajustes» es, medida a medida, la app de hoy (la nota
        141): una coreografía (giro-y-zancada) quedó con un ajuste que la dejaba mejor que antes de la 141 y peor que la app;
     2) queda con menos medidas peor que ANTES (lo apuntado como «antes»: la app antes de las notas 141 y 142), o con las mismas
        y gana (sumando lo que baja y lo que sube en las catorce medidas) 10 cm/s o más, con 5 o más en alguna;
     3) pasa la batería de contactos (contactos.js) dentro de sus límites y ninguna de sus medidas empeora respecto a sin ajustes
        (más de 0,25 cm en las de centímetros; más de un 2 % del límite en las demás; «tiron», que mide otra cosa —lo que cambia lo
        apartado—, solo tiene que seguir dentro de su límite).
   De los que valen, el que deja menos medidas peor que antes; a igualdad, el que más gana; a igualdad, el de menos letras. Un
   ajuste de la nota 143 (t, h) solo se añade a otro si con él gana 2 cm/s más: si da lo mismo, no se pone.

   LA CURVA DE EMPUJE DE ANTES (e). La nota 143 cambió el exponente de «empuje» de 3,38 a 2,8 (00-nucleo.js): con 2,8 se llega
   más deprisa a la postura final, y donde esa postura deja una pierna o un brazo recto del todo, la rodilla o el codo dan un
   tirón mayor al llegar. «e» deja en esa coreografía la curva de antes. Con «e» y sin más ajustes, el motor mueve la coreografía
   como la app con la nota 141: eso es LA APP, y se mide (las 799, cuatro fases). Después de elegir como arriba, se mira cada
   coreografía: si ha quedado con alguna medida peor que LA APP, o peor que lo APUNTADO (lo que había antes de elegir), se
   prueban también los ajustes de siempre con «e» (que valen si no empeoran nada respecto a «e» sola, ni en tirones ni en la
   batería), y de todo lo que vale —lo de la curva nueva y lo de la de antes— se queda:
     1) solo lo que no deja NINGUNA medida peor que LA APP (con «e» sola eso se cumple siempre);
     2) de eso, lo que deja menos medidas peor que ANTES; a igualdad, menos medidas peor que lo APUNTADO; a igualdad, lo que más
        gana respecto a LA APP; a igualdad, la curva nueva; a igualdad, menos letras. */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), crypto = require('crypto');
const AQUI = __dirname, RAIZ = path.join(AQUI, '..', '..', '..'), MODULO = path.join(RAIZ, 'modulos', 'entrenador.js');
const APUNTADOS = path.join(AQUI, 'tirones-apuntados.json'), DIRECTOR = path.join(AQUI, '..', 'src', '60-director.js');
const FPS = 60, FASES = [0, 0.25, 0.5, 0.75], MAX = ['t', 'tc', 'ta', 't2', 'tc2', 'ta2'], MAS = ['tt'], TODAS = MAX.concat(MAS), PARTES = ['rep', 'sec'];
const AJUSTES = ['p', 'r', 's', 'a', 'ps', 'pa', 'pr', 'sa'];
/* (nota 143) los ajustes que solo se prueban donde cambian algo, y con qué se mira dónde: [sin él, con él] */
const EXTRA = { h: [['', 'h'], ['p', 'ph']], t: [['', 't']] }, ZONA = 0.35;
const extras = a => (a.indexOf('h') >= 0 ? 1 : 0) + (a.indexOf('t') >= 0 ? 1 : 0);
const peor = (y, x) => y > x + 2 && y > x * 1.05, mejor = (y, x) => y < x - 2 && y < x * 0.95;

/* ───────── medir: un ajuste (null: los de la tabla; '': ninguno; 'p'…: ese, en todas) y una fase, en las coreografías que se digan ───────── */
function motor(ajuste) {
  const C = require('./contactos.js'), T = C.carga();
  if (ajuste != null) { if (!T.FINO) throw new Error('este motor no tiene ajustes finos (FINO)'); for (const k of Object.keys(T.FINO)) delete T.FINO[k]; if (ajuste) for (const id of Object.keys(T.COREO)) T.FINO[id] = ajuste; }
  return { C, T };
}
function medir(ajuste, fase, solo) {
  const { C, T } = motor(ajuste), sal = {};
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = a => Math.hypot(a[0], a[1], a[2]);
  const RB = T.D.brazo + T.D.antebrazo, RP = T.D.muslo + T.D.pierna;
  const MIEMBROS = [['mi', 'i', 'hom', 'cod', 'mun', RB], ['md', 'd', 'hom', 'cod', 'mun', RB], ['ti', 'i', 'cad', 'rod', 'tob', RP], ['td', 'd', 'cad', 'rod', 'tob', RP]];
  /* de cada cuadro: los diez puntos y, de cada miembro, lo que se aparta su codo o su rodilla (h), lo que le falta para recto (f) y si va clavado (c) */
  const puntos = d => { const E = d.E, cl = {}, P = [E.pel, E.cab, E.i.mun, E.d.mun, E.i.tob, E.d.tob, E.i.cod, E.d.cod, E.i.rod, E.d.rod].map(x => x.slice());
    (d.metas || []).forEach(m => { cl[m[0]] = true; });
    P.m = MIEMBROS.map(m => { const L = E[m[1]], eje = sub(L[m[4]], L[m[2]]), le = len(eje) || 1, w = sub(L[m[3]], L[m[2]]), a = (w[0] * eje[0] + w[1] * eje[1] + w[2] * eje[2]) / le;
      return { h: Math.sqrt(Math.max(0, w[0] * w[0] + w[1] * w[1] + w[2] * w[2] - a * a)), f: m[5] - le, c: !!cl[m[0]] }; });
    return P; };
  const cero = () => ({ t: 0, tc: 0, ta: 0, t2: 0, tc2: 0, ta2: 0, tt: 0, v: 0, s2: 0, n: 0 });
  function mide(F, r) {
    for (let i = 2; i < F.length; i++) {
      for (let j = 0; j < 10; j++) {
        const w1 = sub(F[i][j], F[i - 1][j]), w0 = sub(F[i - 1][j], F[i - 2][j]), v1 = len(w1) * FPS, dv = len(sub(w1, w0)) * FPS;
        const dv2 = i >= 3 ? len(sub(w1, sub(F[i - 2][j], F[i - 3][j]))) * FPS : 0;
        if (j < 6) { if (dv > r.t) r.t = dv; if (dv2 > r.t2) r.t2 = dv2; r.s2 += dv * dv; r.n++; } else { if (dv > r.ta) r.ta = dv; if (dv2 > r.ta2) r.ta2 = dv2; }
        if (j < 2) { if (dv > r.tc) r.tc = dv; if (dv2 > r.tc2) r.tc2 = dv2; }
        if (v1 > r.v) r.v = v1;
      }
      for (let j = 0; j < 4; j++) {
        const a = F[i].m[j], b = F[i - 1].m[j], c = F[i - 2].m[j];
        if (a.c && b.c && c.c && Math.min(a.f, b.f, c.f) < ZONA) { const dh = Math.abs(a.h - 2 * b.h + c.h) * FPS; if (dh > r.tt) r.tt = dh; }
      }
    }
  }
  for (const id of Object.keys(T.COREO)) {
    if (solo && !solo.has(id)) continue;
    const co = T.COREO[id], r = cero(), s = cero(); let hayRep = false, haySec = false;
    try {
      if (co.rep && co.rep.length) {
        hayRep = true; const d = C.director(T, co), N = Math.max(2, Math.round(co.rep.reduce((x, q) => x + q[1], 0) * FPS)), F = [];
        d.aPostura(d.inicio, 0); d.cuadro(0.001, true); d.aRep(0); d.salto = true; d.cuadro(0.0001, true);
        if (fase) d.cuadro(fase / FPS, false);
        for (let q = 0; q < 2 * N; q++) { d.cuadro(1 / FPS, false); if (q >= N - 4) F.push(puntos(d)); }
        mide(F, r);
      }
      for (const a of co.pasos || []) {
        if (!a || !a.sec || !a.sec.length) continue; haySec = true;
        const d = C.director(T, co), N = Math.round((a.sec.reduce((x, q) => x + q[1], 0) + 0.3) * FPS), F = [];
        d.aPostura(a.desde || d.inicio, 0); d.cuadro(0.001, true); d.aSecuencia(a.sec, a.desde);
        if (fase) d.cuadro(fase / FPS, false);
        for (let q = 0; q < N; q++) { d.cuadro(1 / FPS, false); F.push(puntos(d)); }
        mide(F, s);
      }
      const f = o => ({ t: +o.t.toFixed(2), tc: +o.tc.toFixed(2), ta: +o.ta.toFixed(2), t2: +o.t2.toFixed(2), tc2: +o.tc2.toFixed(2), ta2: +o.ta2.toFixed(2), tt: +o.tt.toFixed(2), r: +(o.n ? Math.sqrt(o.s2 / o.n) : 0).toFixed(3), v: +o.v.toFixed(1) });
      sal[id] = { rep: hayRep ? f(r) : null, sec: haySec ? f(s) : null };
    } catch (e) { sal[id] = { error: String(e.message || e).slice(0, 100) }; }
  }
  return sal;
}
/* (nota 143) en qué coreografías da algo distinto el ajuste b que el ajuste a: la repetición (una vuelta) y cada secuencia, a 30
   cuadros por segundo; los diez puntos y las palmas de las manos, cuadro a cuadro */
function distintas(a, b) {
  const firma = aj => { const { C, T } = motor(aj), sal = {};
    for (const id of Object.keys(T.COREO)) { if (SOLO && !SOLO.includes(id)) continue; const co = T.COREO[id]; let h = 0;
      const mete = d => { const E = d.E; for (const p of [E.pel, E.cab, E.i.mun, E.d.mun, E.i.tob, E.d.tob, E.i.cod, E.d.cod, E.i.rod, E.d.rod, E.i.mano.palma, E.d.mano.palma]) for (let k = 0; k < 3; k++) h = (Math.imul(h, 31) + Math.round(p[k] * 1e6)) | 0; };
      try {
        if (co.rep && co.rep.length) { const d = C.director(T, co), N = Math.max(2, Math.round(co.rep.reduce((x, q) => x + q[1], 0) * 30)); d.aPostura(d.inicio, 0); d.cuadro(0.001, true); d.aRep(0); d.salto = true; d.cuadro(0.0001, true); for (let q = 0; q < N + 8; q++) { d.cuadro(1 / 30, false); mete(d); } }
        for (const s of co.pasos || []) { if (!s || !s.sec || !s.sec.length) continue; const d = C.director(T, co), N = Math.round((s.sec.reduce((x, q) => x + q[1], 0) + 0.3) * 30); d.aPostura(s.desde || d.inicio, 0); d.cuadro(0.001, true); d.aSecuencia(s.sec, s.desde); for (let q = 0; q < N; q++) { d.cuadro(1 / 30, false); mete(d); } }
        sal[id] = h;
      } catch (e) { sal[id] = 'error'; } }
    return sal; };
  const A = firma(a), B = firma(b); return Object.keys(A).filter(id => A[id] !== B[id]);
}
/* la batería de contactos de unas coreografías, con un ajuste puesto en todas (como contactos.js: lo fijo y el vídeo) */
function bateria(ajuste, solo) {
  const { C, T } = motor(ajuste), ES = JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos', 'cuerpo', 'ejercicios-es.json'), 'utf8')), sal = {};
  for (const id of Object.keys(T.COREO)) {
    if (solo && !solo.has(id)) continue;
    try { const m = C.mide(T, id), v = C.video(T, id, (ES[id] || ['', []])[1]), mal = C.juzga(m, v), r = {};
      for (const c of Object.keys(C.LIMITES)) { const x = (c in m ? m : v)[c]; if (x && x[0] > -1e8 && x[0] < 1e8) r[c] = x[0]; }
      sal[id] = { r, mal: mal.map(q => q.que + ' ' + q.v + ' (' + q.donde + ')') };
    } catch (e) { sal[id] = { error: String(e.message || e).slice(0, 90) }; }
  }
  return sal;
}

/* ───────── los trabajos, repartidos entre los procesadores; lo medido se guarda por si hay que seguir otro día ───────── */
/* TG_SOLO=id,id…: todo (medir, elegir) solo con esas coreografías. Es para probar esta herramienta en un minuto: lo que elija así
   deja la tabla FINO solo con ellas, y no vale para entregar */
const SOLO = process.env.TG_SOLO ? process.env.TG_SOLO.split(',').filter(Boolean) : null;
function carpeta() {
  const h = crypto.createHash('sha256'); h.update(fs.readFileSync(MODULO));
  for (const f of fs.readdirSync(MODULO.replace(/\.js$/, '')).sort()) h.update(f);
  if (SOLO) h.update(SOLO.join(','));
  const d = path.join(os.tmpdir(), 'tg-tirones-' + h.digest('hex').slice(0, 12)); fs.mkdirSync(d, { recursive: true }); return d;
}
const nombre = (que, ajuste, x) => que + '-' + (ajuste == null ? 'tabla' : ajuste || 'nada') + (que === 'm' ? '-f' + Math.round(x * 100) : que === 'd' ? '-' + x : '') + '.json';
function trabajos(lista, dir, hecho) {       /* lista: [{ que: 'm' (medir) | 'b' (batería) | 'd' (distintas: ajuste, sin él; fase, con él), ajuste, fase, ids }] */
  const faltan = lista.filter(t => !fs.existsSync(path.join(dir, nombre(t.que, t.ajuste, t.fase)))), N = Math.max(1, Math.min(os.cpus().length, 8)); let i = 0, vivos = 0, mal = null;
  if (!faltan.length) return hecho();
  process.stderr.write('  ' + faltan.length + ' medidas, de ' + N + ' en ' + N + '…\n');
  const sigue = () => {
    if (mal) { if (!vivos) { console.error(mal); process.exit(2); } return; }
    while (vivos < N && i < faltan.length) { const t = faltan[i++], f = path.join(dir, nombre(t.que, t.ajuste, t.fase)); vivos++;
      const h = cp.spawn(process.execPath, [__filename, '--trabajo', JSON.stringify({ que: t.que, ajuste: t.ajuste, fase: t.fase, ids: t.ids ? t.ids : null, sal: f })], { stdio: ['ignore', 'ignore', 'inherit'] });
      h.on('exit', c => { vivos--; if (c) mal = 'una medida ha fallado (' + path.basename(f) + ')'; else process.stderr.write('  · ' + path.basename(f) + '\n'); sigue(); }); }
    if (!vivos && i >= faltan.length) hecho();
  };
  sigue();
}
const lee = f => JSON.parse(fs.readFileSync(f, 'utf8'));
function mayor(dir, ajuste) {                /* de cada medida, la mayor de las cuatro fases */
  const J = FASES.map(f => lee(path.join(dir, nombre('m', ajuste, f)))), sal = {};
  for (const id of Object.keys(J[0])) { const e = J.find(j => !j[id] || j[id].error); if (e) { sal[id] = { error: (e[id] && e[id].error) || 'sin medir' }; continue; } sal[id] = {}; for (const g of PARTES) { const a = J.map(j => j[id] && j[id][g]); if (a.some(x => !x)) { sal[id][g] = null; continue; } const o = {}; for (const c of TODAS.concat('r')) o[c] = Math.max(...a.map(x => x[c] == null ? 0 : x[c])); sal[id][g] = o; } }
  return sal;
}
const fila = x => PARTES.map(g => x[g] ? MAX.concat('r', MAS).map(c => x[g][c]) : null);      /* como se apunta: [[t, tc, ta, t2, tc2, ta2, r, tt] de la repetición, ídem de las secuencias] (tt, desde la nota 143: «antes» no lo trae) */
const deFila = f => { const o = {}; PARTES.forEach((g, i) => { o[g] = f[i] ? Object.fromEntries(MAX.concat('r', MAS).map((c, j) => [c, f[i][j]]).filter(q => q[1] != null)) : null; }); return o; };

/* ───────── las órdenes ───────── */
const args = process.argv.slice(2);
if (args[0] === '--trabajo') {
  const t = JSON.parse(args[1]), solo = t.ids ? new Set(SOLO ? t.ids.filter(id => SOLO.includes(id)) : t.ids) : SOLO ? new Set(SOLO) : null;
  fs.writeFileSync(t.sal + '.tmp', JSON.stringify(t.que === 'm' ? medir(t.ajuste, t.fase, solo) : t.que === 'd' ? distintas(t.ajuste, t.fase) : bateria(t.ajuste, solo))); fs.renameSync(t.sal + '.tmp', t.sal); process.exit(0);
}
const dir = carpeta(), ap = fs.existsSync(APUNTADOS) ? lee(APUNTADOS) : null;

if (args[0] === '--elegir') {
  if (!ap || !ap.antes) { console.error('falta «antes» en ' + path.basename(APUNTADOS)); process.exit(2); }
  const B0 = [''].concat(AJUSTES), ANTES = {}; for (const id of Object.keys(ap.antes)) ANTES[id] = deFila(ap.antes[id]);
  const sondas = [].concat(...Object.keys(EXTRA).map(x => EXTRA[x].map(q => ({ que: 'd', ajuste: q[0], fase: q[1] }))));
  /* 1) los ajustes de siempre, en las 799, y dónde cambian algo los de la nota 143 */
  trabajos([].concat(...B0.concat('e').map(a => FASES.map(f => ({ que: 'm', ajuste: a, fase: f })))).concat(sondas), dir, () => {
    const donde = {}; for (const x of Object.keys(EXTRA)) { const u = new Set(); EXTRA[x].forEach(q => lee(path.join(dir, nombre('d', q[0], q[1]))).forEach(id => u.add(id))); donde[x] = u; }
    process.stderr.write('  cambian algo: ' + Object.keys(donde).map(x => x + ' en ' + donde[x].size).join(', ') + '\n');
    /* 2) esos, solos y con cada uno de los demás, solo donde cambian algo (los dos juntos, donde cambian los dos) */
    const mas = [];
    const pon = (letras, ids) => { if (ids.length) for (const a of B0) mas.push({ ajuste: a + letras, ids }); };
    const H = [...donde.h], Tt = [...donde.t]; pon('h', H); pon('t', Tt); pon('ht', H.filter(id => donde.t.has(id)));
    const parte = [].concat(...mas.map(c => FASES.map(f => ({ que: 'm', ajuste: c.ajuste, fase: f, ids: c.ids }))));
    for (const t of parte) { const f = path.join(dir, nombre(t.que, t.ajuste, t.fase)); if (fs.existsSync(f)) { const j = lee(f); if (t.ids.some(id => !j[id])) fs.unlinkSync(f); } }
    trabajos(parte, dir, () => {
      const TODOS = AJUSTES.concat(mas.map(c => c.ajuste)), N = mayor(dir, ''), T = {}; TODOS.forEach(a => { T[a] = mayor(dir, a); });
      const mira = (id, Y) => { let w = 0, mal = false, gan = 0, may = 0;
        for (const g of PARTES) { const h = ANTES[id] && ANTES[id][g], n = N[id][g], y = Y[id][g]; if (!n || !y) continue;
          for (const c of TODAS) { const hc = h && h[c] != null ? h[c] : n[c]; if (peor(y[c], hc)) w++; if (peor(y[c], n[c])) mal = true; gan += n[c] - y[c]; may = Math.max(may, n[c] - y[c]); }
          if (y.r > n.r * 1.05 + 0.05) mal = true; }
        return { w, mal, gan, may }; };
      const cand = {};
      for (const id of Object.keys(N)) { if (N[id].error) continue; const base = mira(id, N);
        for (const a of TODOS) { if (!T[a][id] || T[a][id].error) continue; const m = mira(id, T[a]); if (!m.mal && (m.w < base.w || (m.w === base.w && m.gan >= 10 && m.may >= 5))) (cand[id] = cand[id] || {})[a] = m; } }
      const ids = Object.keys(cand); process.stderr.write('  candidatas por tirones: ' + ids.length + '\n');
      /* la batería: cada candidata con su ajuste, y todas sin ajustes */
      const bat = [{ que: 'b', ajuste: '', ids }].concat(TODOS.map(a => ({ que: 'b', ajuste: a, ids: ids.filter(id => cand[id][a]) })).filter(t => t.ids.length));
      for (const t of bat) { const f = path.join(dir, nombre('b', t.ajuste)); if (fs.existsSync(f)) { const j = lee(f); if (t.ids.some(id => !j[id])) fs.unlinkSync(f); } }
      trabajos(bat, dir, () => {
        const C = require('./contactos.js'), L = C.LIMITES, B0b = lee(path.join(dir, nombre('b', ''))), B = {}; bat.slice(1).forEach(t => { B[t.ajuste] = lee(path.join(dir, nombre('b', t.ajuste))); });
        const tol = m => Math.abs(L[m]) <= 6 ? 0.25 : 0.02 * Math.abs(L[m]);
        const pega = (id, a) => { const b = B[a][id], x = B0b[id]; if (!b || b.error || !x || x.error) return ['sin medir']; if (b.mal.length) return b.mal;
          return Object.keys(x.r).filter(m => b.r[m] != null && m !== 'tiron' && (m === 'apoyada' ? Math.abs(b.r[m]) > Math.abs(x.r[m]) + tol(m) : L[m] < 0 ? b.r[m] < x.r[m] - tol(m) : Math.max(b.r[m], 0) > Math.max(x.r[m], 0) + tol(m))).map(m => m + ' ' + x.r[m] + '→' + b.r[m]); };
        /* de dos que valen: el que deja menos medidas peor que antes; a igualdad, el que más gana; a igualdad, el de menos letras. Y el
           que lleva más ajustes de la nota 143 tiene que ganar 2 cm/s más que el que lleva menos */
        const gana = (a, m, e, n) => { if (m.w !== n.w) return m.w < n.w; const k = extras(a) - extras(e);
          if (k > 0) return m.gan > n.gan + 2; if (k < 0) return !(n.gan > m.gan + 2);
          return m.gan > n.gan + 1e-9 || (Math.abs(m.gan - n.gan) <= 1e-9 && a.length < e.length); };
        const tabla = {}, fuera = [];
        for (const id of ids) { let el = null;
          for (const a of Object.keys(cand[id])) { const q = pega(id, a); if (q.length) { fuera.push(id + ' (' + a + '): ' + q.join(' · ')); continue; } const m = cand[id][a];
            if (!el || gana(a, m, el[0], el[1])) el = [a, m]; }
          if (el) tabla[id] = el[0]; }
        /* 3) (nota 143) la curva de empuje de antes, donde con la nueva algo queda peor que la app o que lo apuntado */
        const APP = mayor(dir, 'e'), APUN = {}; if (ap.ahora) for (const id of Object.keys(ap.ahora)) APUN[id] = deFila(ap.ahora[id]);
        const peores = (Y, R, cs) => { let n = 0; if (!Y || !R) return 0; for (const g of PARTES) { if (!Y[g] || !R[g]) continue; for (const c of cs) if (R[g][c] != null && Y[g][c] != null && peor(Y[g][c], R[g][c])) n++; } return n; };
        const final = id => (tabla[id] ? T[tabla[id]] : N)[id];
        const prob = Object.keys(N).filter(id => !N[id].error && APP[id] && !APP[id].error && (peores(final(id), APP[id], TODAS) || peores(final(id), APUN[id], MAX)));
        process.stderr.write('  con alguna medida peor que la app o que lo apuntado: ' + prob.length + '\n');
        const AE = AJUSTES.map(a => a + 'e'), parteE = prob.length ? [].concat(...AE.map(a => FASES.map(f => ({ que: 'm', ajuste: a, fase: f, ids: prob })))) : [];
        for (const t of parteE) { const f = path.join(dir, nombre(t.que, t.ajuste, t.fase)); if (fs.existsSync(f)) { const j = lee(f); if (t.ids.some(id => !j[id])) fs.unlinkSync(f); } }
        trabajos(parteE, dir, () => {
          const TE = {}; if (prob.length) AE.forEach(a => { TE[a] = mayor(dir, a); });
          /* un ajuste con «e» vale si no empeora nada respecto a «e» sola (la app) */
          const miraE = (id, Y) => { let mal = false; for (const g of PARTES) { const n = APP[id][g], y = Y[g]; if (!n || !y) continue; for (const c of TODAS) if (peor(y[c], n[c])) mal = true; if (y.r > n.r * 1.05 + 0.05) mal = true; } return !mal; };
          const candE = {}; for (const id of prob) { candE[id] = AE.filter(a => TE[a][id] && !TE[a][id].error && miraE(id, TE[a][id])); }
          const batE = prob.length ? [{ que: 'b', ajuste: 'e', ids: prob }].concat(AE.map(a => ({ que: 'b', ajuste: a, ids: prob.filter(id => candE[id].includes(a)) })).filter(t => t.ids.length)) : [];
          for (const t of batE) { const f = path.join(dir, nombre('b', t.ajuste)); if (fs.existsSync(f)) { const j = lee(f); if (t.ids.some(id => !j[id])) fs.unlinkSync(f); } }
          trabajos(batE, dir, () => {
            const BE = {}; batE.forEach(t => { BE[t.ajuste] = lee(path.join(dir, nombre('b', t.ajuste))); });
            const pegaE = (id, a) => { const b = BE[a][id], x = BE.e[id]; if (!b || b.error || !x || x.error) return ['sin medir']; if (b.mal.length) return b.mal;
              return Object.keys(x.r).filter(m => b.r[m] != null && m !== 'tiron' && (m === 'apoyada' ? Math.abs(b.r[m]) > Math.abs(x.r[m]) + tol(m) : L[m] < 0 ? b.r[m] < x.r[m] - tol(m) : Math.max(b.r[m], 0) > Math.max(x.r[m], 0) + tol(m))).map(m => m + ' ' + x.r[m] + '→' + b.r[m]); };
            const conE = [], sinArreglo = [];
            for (const id of prob) {
              /* todo lo que vale: sin ajustes y lo que pasó la elección de arriba (curva nueva); «e» sola y lo que vale con ella (curva de antes) */
              const pozo = [['', N[id]]];
              if (cand[id]) for (const a of Object.keys(cand[id])) if (!pega(id, a).length) pozo.push([a, T[a][id]]);
              const be = BE.e[id]; if (be && !be.error && !be.mal.length) pozo.push(['e', APP[id]]);
              for (const a of candE[id]) { const q = pegaE(id, a); if (q.length) { fuera.push(id + ' (' + a + '): ' + q.join(' · ')); continue; } pozo.push([a, TE[a][id]]); }
              let el = null;
              for (const [a, Y] of pozo) { if (peores(Y, APP[id], TODAS)) continue;
                let w = 0, gan = 0; for (const g of PARTES) { const h = ANTES[id] && ANTES[id][g], n = APP[id][g], y = Y[g]; if (!n || !y) continue; for (const c of TODAS) { const hc = h && h[c] != null ? h[c] : n[c]; if (peor(y[c], hc)) w++; gan += n[c] - y[c]; } }
                const k = [w, peores(Y, APUN[id], MAX), -gan, a.indexOf('e') >= 0 ? 1 : 0, a.length];
                if (!el || k.some((x, i) => x !== el[1][i] && k.slice(0, i).every((y, j) => y === el[1][j]) && x < el[1][i])) el = [a, k]; }
              if (!el) { sinArreglo.push(id); continue; }
              if (el[0]) tabla[id] = el[0]; else delete tabla[id];
              if (el[0].indexOf('e') >= 0) conE.push(id + ' (' + el[0] + ')');
            }
            Object.assign(T, TE); T.e = APP;
            /* la tabla, al Director */
            const filas = Object.keys(tabla).sort(); let txt = '', linea = '    ';
            filas.forEach((k, i) => { const trozo = "'" + k + "': '" + tabla[k] + "'" + (i < filas.length - 1 ? ', ' : ''); if (linea.length + trozo.length > 150) { txt += linea.replace(/\s+$/, '') + '\n'; linea = '    '; } linea += trozo; });
            if (filas.length) txt += linea.replace(/\s+$/, '') + '\n';
            const src = fs.readFileSync(DIRECTOR, 'utf8'), a = src.indexOf('    /*FINO*/\n'), b = src.indexOf('    /*FIN-FINO*/');
            if (a < 0 || b < a) { console.error('no encuentro la tabla FINO en src/60-director.js'); process.exit(2); }
            const nuevo = src.slice(0, a) + '    /*FINO*/\n' + txt + src.slice(b); if (nuevo !== src) fs.writeFileSync(DIRECTOR, nuevo);
            const cuenta = {}; for (const k of Object.values(tabla)) cuenta[k] = (cuenta[k] || 0) + 1;
            console.log('Con ajuste: ' + filas.length + ' coreografías (' + Object.keys(cuenta).sort().map(k => k + ': ' + cuenta[k]).join(', ') + ').' + (nuevo !== src ? ' La tabla FINO de src/60-director.js ha cambiado.' : ' La tabla FINO no cambia.'));
            console.log('Los de la nota 143 cambian algo: ' + Object.keys(donde).map(x => x + ' en ' + donde[x].size).join(', ') + '. Se quedan con ellos: ' + Object.keys(donde).map(x => x + ' ' + filas.filter(k => tabla[k].indexOf(x) >= 0).length).join(', ') + '.');
            console.log('Con la curva nueva quedaban peor que la app o que lo apuntado: ' + prob.length + '. Se quedan con la curva de empuje de antes (e): ' + conE.length + (conE.length ? ' — ' + conE.join(', ') : ''));
            if (sinArreglo.length) console.log('SIN ARREGLO (nada de lo probado las deja sin ninguna medida peor que la app): ' + sinArreglo.join(', '));
            console.log('Descartadas por la batería: ' + fuera.length); for (const f of fuera) console.log('   ' + f.slice(0, 220));
            const fin = id => (tabla[id] ? T[tabla[id]] : N)[id];
            const queda = Object.keys(N).filter(id => !N[id].error && mira(id, tabla[id] ? T[tabla[id]] : N).w > 0);
            console.log('Quedan peor que antes en alguna medida: ' + queda.length + (queda.length ? ' (' + queda.join(', ') + ')' : ''));
            const qApp = Object.keys(N).filter(id => !N[id].error && APP[id] && !APP[id].error && peores(fin(id), APP[id], TODAS)), qAp = Object.keys(N).filter(id => !N[id].error && peores(fin(id), APUN[id], MAX));
            console.log('Quedan peor que la app (la nota 141) en alguna medida: ' + qApp.length + (qApp.length ? ' (' + qApp.join(', ') + ')' : ''));
            console.log('Quedan peor que lo apuntado en alguna medida: ' + qAp.length + (qAp.length ? ' (' + qAp.join(', ') + ')' : ''));
            console.log('Ahora: python3 tools/entrenador/construir.py  y  node tools/entrenador/pruebas/tirones.js --apuntar');
          });
        });
      });
    });
  });
} else {
  const apuntar = args[0] === '--apuntar', solo = args.filter(a => a.charAt(0) !== '-');
  trabajos(FASES.map(f => ({ que: 'm', ajuste: null, fase: f })), dir, () => {
    const M = mayor(dir, null), ids = Object.keys(M).filter(id => !M[id].error && (!solo.length || solo.includes(id)));
    const errores = Object.keys(M).filter(id => M[id].error);
    if (apuntar) {
      const ahora = {}; for (const id of Object.keys(M)) if (!M[id].error) ahora[id] = fila(M[id]);
      const o = { _: 'Los tirones de cada coreografía (tools/entrenador/pruebas/tirones.js): de la repetición y de las secuencias, [t, tc, ta, t2, tc2, ta2, r, tt], la mayor de cuatro fases (tt, el tirón junto al tope, desde la nota 143: «antes» no lo trae). «antes»: la app antes de las notas 141 y 142 (no se toca). «ahora»: lo que da el módulo construido (lo escribe --apuntar).', antes: ap && ap.antes ? ap.antes : ahora, ahora };
      fs.writeFileSync(APUNTADOS, '{\n "_": ' + JSON.stringify(o._) + ',\n "antes": {\n' + Object.keys(o.antes).map(id => '  ' + JSON.stringify(id) + ': ' + JSON.stringify(o.antes[id])).join(',\n') + '\n },\n "ahora": {\n' + Object.keys(o.ahora).map(id => '  ' + JSON.stringify(id) + ': ' + JSON.stringify(o.ahora[id])).join(',\n') + '\n }\n}\n');
      console.log('Apuntadas ' + Object.keys(ahora).length + ' coreografías en ' + path.relative(RAIZ, APUNTADOS)); return;
    }
    if (solo.length) for (const id of ids) { console.log(id); for (const g of PARTES) if (M[id][g]) console.log('   ' + (g === 'rep' ? 'repetición ' : 'secuencias ') + TODAS.concat('r').map(c => c + ' ' + M[id][g][c]).join(' · ')); }
    if (!ap) { console.log('No hay nada apuntado (' + path.basename(APUNTADOS) + '): --apuntar'); return; }
    const contra = (ref, que) => { const P = [], Mj = []; let np = 0, nm = 0;
      for (const id of ids) { const x = ref[id] && deFila(ref[id]); if (!x) continue; const p = [], m = [];
        for (const g of PARTES) { if (!x[g] || !M[id][g]) continue; for (const c of TODAS) { if (x[g][c] == null) continue; if (peor(M[id][g][c], x[g][c])) p.push(g + ' ' + c + ' ' + x[g][c] + '→' + M[id][g][c]); if (mejor(M[id][g][c], x[g][c])) m.push(c); } }
        if (p.length) { np++; P.push('   ' + id + ': ' + p.join(' · ')); } if (m.length) nm++; }
      console.log('Respecto a ' + que + ': ' + np + ' peor en alguna medida, ' + nm + ' mejor en alguna (de ' + ids.length + ').'); P.forEach(l => console.log(l)); return np; };
    if (ap.antes) contra(ap.antes, 'ANTES de las notas 141 y 142');
    const n = contra(ap.ahora, 'lo APUNTADO');
    if (errores.length) console.log('Sin medir (error): ' + errores.join(', '));
    process.exit(n || errores.length ? 1 : 0);
  });
}
