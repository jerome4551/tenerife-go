#!/usr/bin/env node
/* ¿Desde dónde ve la cámara a Jérôme? (nota 81; Jerome: «de espalda no se verá correctamente. Cuando cambia de lado, cambia la cámara o el
   ángulo de vista».) Dos cuentas, sin navegador:
     node tools/entrenador/pruebas/camara.js                     las posturas principales de los vídeos, una a una (segundos)
     node tools/entrenador/pruebas/camara.js video [id,id…]      el vídeo entero, cuadro a cuadro, con el Director de verdad (sin ids: los que llevan vistaB)
   Se mide el ángulo entre hacia dónde da el pecho (el frente del tórax, si tiene 0,5 o más de horizontal: tumbado boca arriba o boca abajo
   no se mide) y hacia dónde queda la cámara: 0°, de frente; 90°, de perfil; 180°, de espaldas.
   · Sin argumentos: de cada vídeo, las posturas principales (las de la repetición, las que un paso mantiene, la última de cada secuencia y la
     de inicio), con la vista de su lado (vista; vistaB para las que ladoB da por del segundo lado; y, desde la nota 129, las de paso,
     entre las dos, tanto como diga su ladoB: desde donde la cámara las ve al llegar a ellas). Lista los vídeos en los que, en una
     misma vista, unas se ven de frente (menos de 80°) y otras de espaldas (más de 115°): los que se dan la vuelta a media película y la
     cámara no los sigue. No es un control (sale con 0): hay quien va y vuelve por un camino, y ejercicios en los que el pecho cambia de lado
     en cada repetición.
   · «video»: por vista, lo más de espaldas que se le ve y dónde, los segundos que pasa a más de 100° y por dónde anda la cámara. Y
     (nota 84) lo mismo en una vuelta entera de la repetición, si la tiene: quien va y vuelve por un camino dentro de la repetición
     (las zancadas caminando, los de la arena) puede no llegar a dar la vuelta en lo que dura el vídeo en castellano, y sí en otro idioma. */
'use strict';
const fs = require('fs'), path = require('path');
const C = require('./contactos.js'), T = C.carga(), RAD = Math.PI / 180, RAIZ = path.resolve(__dirname, '../../..');
const rum = v => typeof v === 'number' ? v : v[0], dif = (x, y) => Math.abs(((x - y) % 360 + 540) % 360 - 180);
/* el frente del tórax: de hombro derecho a hombro izquierdo (X) por la columna (Y) da el frente (Z) */
function frente(E) {
  const x = [E.i.hom[0] - E.d.hom[0], E.i.hom[1] - E.d.hom[1], E.i.hom[2] - E.d.hom[2]], y = [E.cue[0] - E.lum[0], E.cue[1] - E.lum[1], E.cue[2] - E.lum[2]];
  const z = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], l = Math.hypot(z[0], z[1], z[2]) || 1;
  return [z[0] / l, z[1] / l, z[2] / l];
}
function posturas() {
  const vuelta = [], siempre = []; let n = 0, conB = 0;
  for (const id of Object.keys(T.COREO)) {
    const co = T.COREO[id], pr = {}, V = co.vista || [35, 90], VB = co.vistaB || null, LB = co.ladoB || {}, filas = []; n++; if (VB) conB++;
    (co.rep || []).forEach(q => { pr[q[0]] = 1; });
    (co.pasos || []).forEach(a => { if (typeof a === 'string' && co.posturas[a]) pr[a] = 1; else if (a && a.sec && a.sec.length) pr[a.sec[a.sec.length - 1][0]] = 1; });
    if (co.inicio) pr[co.inicio] = 1;
    for (const nom of Object.keys(pr)) {
      let E; try { E = T.resolver(co.posturas[nom]); } catch (e) { continue; }
      const f = frente(E), h = Math.hypot(f[0], f[2]); if (h < 0.5) continue;
      /* (nota 129) las posturas de paso (ladoB entre 0 y 1) se miden desde donde la cámara las ve al llegar a ellas: entre un juego de
         vistas y el otro, tanto como diga su peso, que es como la lleva el Director. Antes se medían desde la vista del primer lado; con
         el cambio de lado repartido por los tramos de junto a la media vuelta (idaYVuelta, reparte), las posturas de al lado son de paso,
         y contadas así salían como vistos de espaldas cuatro vídeos a los que la cámara no ve de espaldas en ningún cuadro */
      const mira = Math.atan2(f[0], f[2]) / RAD, w = VB ? Math.max(0, Math.min(1, LB[nom] || 0)) : 0;
      filas.push([nom].concat(V.map((v, i) => Math.round(dif(mira, w ? rum(v) + (rum(VB[i]) - rum(v)) * w : rum(v))))));
    }
    if (!filas.length) continue;
    const por = V.map((v, i) => { const a = filas.map(f => f[1 + i]); return { min: Math.min(...a), max: Math.max(...a), frente: filas.filter(f => f[1 + i] < 80).length, esp: filas.filter(f => f[1 + i] > 115).map(f => f[0]) }; });
    const fila = '  ' + id.padEnd(46) + por.map((p, i) => 'vista ' + (i + 1) + ': ' + p.min + '°–' + p.max + '°' + (p.frente && p.esp.length ? ' (de espaldas: ' + p.esp.slice(0, 6).join(' ') + (p.esp.length > 6 ? '…' : '') + ')' : '')).join(' · ') + (VB ? ' · con vistaB' : '') + ((co.material || []).length ? ' · ' + co.material.map(m => m[0]).join('+') : '');
    if (por.some(p => p.frente && p.esp.length)) vuelta.push(fila); else if (por[0].min > 115) siempre.push(fila);
  }
  console.log('== se da la vuelta y en alguna vista queda de espaldas (unas posturas, a menos de 80°; otras, a más de 115°): ' + vuelta.length); vuelta.forEach(f => console.log(f));
  console.log('\n== de espaldas en la primera vista de principio a fin (adrede: lo que trabaja es la espalda, o va de cara a algo): ' + siempre.length); siempre.forEach(f => console.log(f));
  console.log('\n' + n + ' vídeos · con segundo juego de vistas (vistaB): ' + conB + ' · se dan la vuelta y quedan de espaldas en alguna vista: ' + vuelta.length + ' · de espaldas en la primera vista todo el vídeo: ' + siempre.length);
}
function video(ids) {
  const TX = JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos/cuerpo/ejercicios-es.json'), 'utf8')), DT = 1 / 30;
  const paso = (d, a, i, LL) => {       /* como el reproductor (80-reproductor.js) y movimiento.js */
    const deCerca = i === 0 || LL[i - 1] === 'nota';
    if (a === 'rep' || (a && a.rep != null)) { if (deCerca) { d.aPostura(d.inicio, 0); d.cuadro(0.001, true); } if (d.modo !== 'rep') { d.aRep(deCerca ? 0 : 0.6); if (a.rep != null) d.tau = a.rep; } }
    else if (a && a.sec) { if (deCerca || !d.E) { d.aPostura(a.desde || d.inicio, 0); d.cuadro(0.001, true); } d.aSecuencia(a.sec, a.desde); }
    else d.aPostura(typeof a === 'string' ? a : d.inicio, deCerca ? 0 : 0.7);
  };
  for (const id of ids) {
    const co = T.COREO[id]; if (!co) { console.log(id + ': SIN COREOGRAFÍA'); process.exitCode = 1; continue; }
    const pasos = (TX[id] || [0, []])[1], pp = co.pasos || ['a'], res = [];
    for (let v = 0; v < (co.vista || [35, 90]).length; v++) {
      const d = C.director(T, co); d.vista = v; d.salto = true;
      let peor = 0, donde = '', seg = 0, rmin = 1e9, rmax = -1e9;
      for (let i = 0; i < pp.length; i++) {
        if (pp[i] === 'nota') continue;
        const du = Math.max(4.4, 1.9 + (pasos[i] || '').length * 0.058, (pp[i] && pp[i].dura) || 0);
        paso(d, pp[i], i, pp);
        for (let q = 0, N = Math.round(du / DT); q < N; q++) {
          d.cuadro(DT, false);
          const r = d.esc.cam.rumbo, f = frente(d.E), h = Math.hypot(f[0], f[2]); if (r < rmin) rmin = r; if (r > rmax) rmax = r;
          if (h < 0.5) continue;
          const ang = dif(Math.atan2(f[0], f[2]) / RAD, r); if (ang > peor) { peor = ang; donde = 'paso ' + (i + 1) + ', ' + (q * DT).toFixed(2) + ' s'; } if (ang > 100) seg += DT;
        }
      }
      let vue = '';
      if (co.rep && co.rep.length) {       /* una vuelta entera de la repetición, desde su principio */
        let Tr = 0, p2 = 0, s2 = 0; co.rep.forEach(q => { Tr += q[1]; });
        const d2 = C.director(T, co); d2.vista = v; d2.salto = true; d2.aPostura(d2.inicio, 0); d2.cuadro(0.001, true); d2.aRep(0);
        for (let q = 0, N = Math.round(Tr / DT); q < N; q++) {
          d2.cuadro(DT, false);
          const f = frente(d2.E), h = Math.hypot(f[0], f[2]); if (h < 0.5) continue;
          const ang = dif(Math.atan2(f[0], f[2]) / RAD, d2.esc.cam.rumbo); if (ang > p2) p2 = ang; if (ang > 100) s2 += DT;
        }
        vue = ' · la repetición entera (' + Tr.toFixed(1) + ' s): lo más, ' + p2.toFixed(0) + '°; a más de 100°, ' + s2.toFixed(1) + ' s';
      }
      res.push('vista ' + (v + 1) + ': lo más, ' + peor.toFixed(0) + '° (' + donde + ') · a más de 100°, ' + seg.toFixed(1) + ' s · la cámara, de ' + rmin.toFixed(0) + '° a ' + rmax.toFixed(0) + '°' + vue);
    }
    console.log(id.padEnd(44) + res.join(' · '));
  }
}
if (process.argv[2] === 'video') video(process.argv[3] ? process.argv[3].split(',') : Object.keys(T.COREO).filter(id => T.COREO[id].vistaB)); else posturas();
