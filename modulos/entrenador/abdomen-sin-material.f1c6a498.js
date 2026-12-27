/* modulos/entrenador/abdomen-sin-material.<huella>.js — Jérôme, el entrenador: las coreografías de «abdomen-sin-material» (27 ejercicios).
   Lo pide modulos/entrenador.js al abrir la ficha de uno de ellos (TG_ENTRENADOR.pedir); solo, no hace nada.
   <huella> son los 8 primeros caracteres del sha256 de este fichero: si cambia una coma, cambia el nombre, y cada
   motor pide los suyos. Recibe del motor lo que usa de él (N) y le devuelve las huellas de los pasos de sus fichas.

   NO EDITAR A MANO: lo hace tools/entrenador/construir.py con tools/entrenador/src/7j-abdomen-sin-material.js. */
(function () {
  'use strict';
  var T = window.TG_ENTRENADOR;
  if (!T || typeof T._trozo !== 'function') return;
  T._trozo('abdomen-sin-material', function (N) {
    var ALTO_MUN = N.ALTO_MUN, C = N.C, COREO = N.COREO, CRUZ_SUELTA = N.CRUZ_SUELTA, CURVA = N.CURVA, D = N.D, EN_SUELO = N.EN_SUELO,
        MATERIAL = N.MATERIAL, PIE = N.PIE, PIES_PUNTA = N.PIES_PUNTA, RAD = N.RAD, SUELTA = N.SUELTA, SUPINO_SUELO = N.SUPINO_SUELO,
        TOB_PUNTA = N.TOB_PUNTA, V = N.V, aDosBrazos = N.aDosBrazos, aLosLados = N.aLosLados, aUnBrazo = N.aUnBrazo, abre = N.abre,
        aplicar = N.aplicar, apoyada = N.apoyada, arco = N.arco, bajoZapa = N.bajoZapa, baseDe = N.baseDe, baseEjes = N.baseEjes, busca = N.busca,
        colgando = N.colgando, cruz = N.cruz, cruzadosEnPecho = N.cruzadosEnPecho, cruzandoEnPecho = N.cruzandoEnPecho, cuelga = N.cuelga,
        cuelloEnLinea = N.cuelloEnLinea, curva = N.curva, deTalon = N.deTalon, deVuelta = N.deVuelta, dosLados = N.dosLados, el = N.el,
        enSusMuslos = N.enSusMuslos, entre = N.entre, estirado = N.estirado, girar = N.girar, inclinado = N.inclinado, largo = N.largo,
        lejos = N.lejos, linea = N.linea, manoHacia = N.manoHacia, mas = N.mas, mediaVuelta = N.mediaVuelta, menos = N.menos, mezcla = N.mezcla,
        miembroAPlano = N.miembroAPlano, movida = N.movida, plano = N.plano, pon = N.pon, por = N.por, punto = N.punto, quieto = N.quieto,
        refleja = N.refleja, reflejo = N.reflejo, resolver = N.resolver, rotada = N.rotada, signo = N.signo, sinParte = N.sinParte, sobre = N.sobre,
        tabla = N.tabla, tablaAlta = N.tablaAlta, troncoAPlano = N.troncoAPlano, unidad = N.unidad, zapaAPlano = N.zapaAPlano;
  /* ───────────────────────── las coreografías: SIN MATERIAL, ABDOMEN Y LUMBARES (bloque 21) ─────────────────────────
     Las fichas de casa y de fuera que trabajan el abdomen y las lumbares sin pedir nada (o una pared, o un banco del parque): las planchas
     sobre las manos y sobre los antebrazos, las de rodillas, las laterales, lo de boca arriba, lo de sentado sobre las manos y lo de pie.
     Las mismas reglas que en 70-coreografias.js: cada una sale de los pasos verificados de su ficha y no añade técnica que la ficha no diga.
     (Del mismo bloque, en el trozo cuyas herramientas usan: las dos carreras, en 7h-piernas-sin-material.js; y los dos saltos, en
     77-antebrazo-pantorrilla.js) */
  (function () {
    var T2 = ['ti', 'td'], K4 = ['mi', 'md', 'ti', 'td'], M2 = ['mi', 'md'], NADA = [], HY = D.hombroY;
    var SIN_I = ['mi', 'md', 'td'], SIN_D = ['mi', 'md', 'ti'];      /* lo clavado con un pie en el aire (el izquierdo, el derecho) */
    var L_BRAZO = D.brazo + D.antebrazo - 0.35;      /* del hombro a la muñeca, con el brazo estirado */
    var L_PIERNA = 77.95;                             /* de la cadera al tobillo, con la pierna estirada */
    /* la postura del otro lado (refleja() no sabe de «base» ni de los pies dichos en el mundo para los dos a la vez: como en 7b-abdomen.js) */
    function espejo(P) {
      var R = refleja(P), mx = function (v) { return [-v[0], v[1], v[2]]; };
      if (P.base) R.base = baseEjes(mx(P.base[1]), mx(P.base[2]));
      if (P.t && P.t.punta) R.t = { punta: mx(P.t.punta), arriba: mx(P.t.arriba), flex: P.t.flex };
      return R;
    }
    /* la secuencia «l» con lo mismo clavado en todos sus tramos */
    function con(l, K) { return l.map(function (q) { return [q[0], q[1], q[2], K]; }); }
    /* ENCAJAR una postura que depende de varios números a la vez. encaja(P, x0, res): los números x (desde x0) con los que la postura P(x)
       cumple res(resolver(P(x)), x) = 0 (una lista de errores, en cm; los que sobran se reparten: mínimos cuadrados). Gauss-Newton con las
       derivadas a pulso y el paso partido si no mejora. Devuelve [la postura, x, el error que queda]. Con «busca» (70-coreografias.js) se
       halla un número; esto es para cuando son varios y dependen unos de otros (la cadera que gira con los hombros y los pies en su sitio) */
    function lineal(A, b) {
      var n = b.length, i, j, k, M = A.map(function (f, q) { return f.concat([b[q]]); }), x = [];
      for (i = 0; i < n; i++) {
        var p = i; for (j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j;
        var t = M[i]; M[i] = M[p]; M[p] = t;
        if (Math.abs(M[i][i]) < 1e-12) continue;
        for (j = i + 1; j < n; j++) { var f = M[j][i] / M[i][i]; for (k = i; k <= n; k++) M[j][k] -= f * M[i][k]; }
      }
      for (i = n - 1; i >= 0; i--) { var s = M[i][n]; for (j = i + 1; j < n; j++) s -= M[i][j] * x[j]; x[i] = Math.abs(M[i][i]) < 1e-12 ? 0 : s / M[i][i]; }
      return x;
    }
    function encaja(P, x0, res, vueltas) {
      var x = x0.slice(), m = x.length, it, i, j, k;
      var f = function (v) { return res(resolver(P(v)), v); }, e2 = function (r) { return r.reduce(function (s, a) { return s + a * a; }, 0); };
      var r = f(x), e = e2(r);
      for (it = 0; it < (vueltas || 30) && e > 1e-9; it++) {
        var J = [], A = [], b = [];
        for (j = 0; j < m; j++) { var v = x.slice(); v[j] += 1e-3; J.push(f(v).map(function (a, n) { return (a - r[n]) / 1e-3; })); }
        for (i = 0; i < m; i++) {
          A.push([]);
          for (j = 0; j < m; j++) { var s = 0; for (k = 0; k < r.length; k++) s += J[i][k] * J[j][k]; A[i].push(s + (i === j ? 1e-4 : 0)); }
          var t = 0; for (k = 0; k < r.length; k++) t -= J[i][k] * r[k]; b.push(t);
        }
        var d = lineal(A, b), paso = 1, mejor = null;
        for (k = 0; k < 8 && !mejor; k++) { var y = x.map(function (a, n) { return a + d[n] * paso; }), ry = f(y), ey = e2(ry); if (ey < e) mejor = [y, ry, ey]; paso /= 2; }
        if (!mejor) break;
        x = mejor[0]; r = mejor[1]; e = mejor[2];
      }
      return [P(x), x, Math.sqrt(e)];
    }

    /* LA MANO QUE DEJA DE ESTAR APOYADA (o que va a apoyarse). De una mano dicha en el mundo (apoyada: la palma y los dedos) a otra suelta, el
       motor mezcla las dos maneras de decirla; si la suelta de partida (sin giro dicho) mira al revés que la apoyada, a mitad de camino la
       mezcla pasa por cero y la mano se da la vuelta en un cuadro. apoyadaYLibre(P, k): la mano «k» de la postura P, que está apoyada, con
       además el giro del antebrazo y lo que se dobla la muñeca (prono y mun: se encajan, desde varios arranques) que la dejan lo más
       parecida estando suelta: las dos maneras dicen casi lo mismo, y de ahí a la mano suelta de la postura siguiente no hay salto */
    function apoyadaYLibre(P, k) {
      var M = P['m' + k] || P.m, E0 = resolver(P)[k].mano, c = {};
      var Q = function (x) { c['m' + k] = { tipo: M.tipo, prono: x[0], mun: x[1] }; return sobre(P, c); };
      var mejor = null;
      [[40, -60], [40, 60], [-60, -60], [-60, 60], [130, -60], [130, 60]].forEach(function (x0) {
        var q = encaja(Q, x0, function (E, x) { var m = E[k].mano; return menos(m.palma, E0.palma).concat(por(menos(m.dir, E0.dir), 0.5), [Math.max(0, Math.abs(x[1]) - 85) * 0.1, Math.max(0, Math.abs(x[0]) - 170) * 0.1]); }, 40);
        if (!mejor || q[2] < mejor[2]) mejor = q;
      });
      var x = mejor[1], r = {};
      r['m' + k] = { tipo: M.tipo, palma: M.palma, dedos: M.dedos, prono: x[0], mun: x[1] };
      return sobre(P, r);
    }

    /* ══════════════════════════════ LAS PLANCHAS SOBRE LAS MANOS ══════════════════════════════
       Como las del bloque 12 (7b-abdomen.js) y la V invertida del 17 (7g-estiramientos-piernas.js): las manos, de plano bajo los hombros
       (W), y las bolas de los pies, en z = ZB, no se mueven. V(beta, g, extra): la cadera, a una pierna del tobillo; el tronco baja desde
       ella a «beta» grados de la horizontal (con −BP es la plancha: una recta de los tobillos a los hombros); el talón, «g» grados
       sobre la bola del pie (70, de puntillas); y los brazos, estirados: se busca la inclinación de las piernas que deja el hombro a un
       brazo justo de la mano */
    var CODO_V = [0.5, 0.65, 0.6], POLO_W = [0.5, 0.2, -1];
    function enV(w, ZB) {
      return function (beta, g, extra, L) {
        var dt = deTalon(g), ya = D.tobillo + dt[1], za = ZB - D.bola + dt[0], s = Math.sin(g * RAD), c = Math.cos(g * RAD);
        L = L || L_PIERNA;
        return aUnBrazo(function (fi) {
          return sobre({ pel: [0, ya + L * Math.sin(fi * RAD), za + L * Math.cos(fi * RAD)], giro: [0, 90 + beta, 0], p: { a: [10, ya, za], polo: [0, -0.64, 0.77] },
            t: { punta: [0, -s, c], arriba: [0, c, s], flex: g }, b: { a: w, polo: CODO_V }, m: EN_SUELO }, extra || {});
        }, w, -30, 85);
      };
    }
    var ZB = -100 - deTalon(70)[0] + D.bola, plAlta = function (z) { return tablaAlta([19, ALTO_MUN, z], POLO_W); };
    var W = [19, ALTO_MUN, resolver(plAlta(resolver(plAlta(14)).i.hom[2])).i.hom[2]];      /* las manos, justo bajo los hombros */
    var V = enV(W, ZB), BP = 90 - tablaAlta(W, POLO_W).giro[1];                             /* BP: lo que sube la plancha de los pies a los hombros */
    var PLANCHA = V(-BP, 70, { cab: [-16, 0, 0] });

    /* ── la cadera, abajo y arriba (las tres «hip raise push-up») ── Sin doblar los codos: la cadera baja hacia el suelo (el cuerpo se hunde
       por el centro: la pelvis, casi tendida, y la columna, extendida) y sube deprisa hasta quedar flexionada, en V invertida. Las manos y
       las bolas de los pies no se mueven; entre la plancha y la V van dos posturas de paso, porque la cadera sube por un arco */
    /* hundido «u» de lo que se hunde (0, la plancha; 1, abajo): de una a otra van tres posturas de paso, porque con las manos clavadas y
       los brazos estirados el hombro va por un arco (con una sola, a media subida quedaba 3 cm fuera de alcance) */
    function hundido(u) { return V(-BP + (BP - 10) * u, 70, { col: [-36 * u, 0, 0], cab: [-16 - 5 * u, 0, 0], hom: [-1.2 * u, -1.6 * u] }); }
    function subidaCadera() {
      return {
        pl: PLANCHA, h1: hundido(0.25), b1: hundido(0.5), h3: hundido(0.75), b: hundido(1),
        m1: V(-BP + 19, 60, { cab: [-14, 0, 0] }), m2: V(-BP + 38, 48, { cab: [-12, 0, 0] }),
        v: V(34, 36, { cab: [-12, 0, 0] })
      };
    }
    /* la vuelta: baja (0,76 s), una pausa corta, sube deprisa (0,87 s), una pausa, y vuelve a la plancha. s: el sufijo de las posturas
       (con un pie en el aire, 'I' o 'D'); K: lo clavado */
    function vueltaCadera(s, K) {
      var n = function (q) { return q + (s || ''); };
      return con([[n('h1'), 0.24, 'entra'], [n('b1'), 0.14, 'lineal'], [n('h3'), 0.14, 'lineal'], [n('b'), 0.24, 'sale'], [n('b'), 0.18],
                  [n('h3'), 0.16, 'entra'], [n('b1'), 0.09, 'lineal'], [n('h1'), 0.09, 'lineal'], [n('pl'), 0.09, 'lineal'], [n('m1'), 0.12, 'lineal'], [n('m2'), 0.12, 'lineal'], [n('v'), 0.2, 'sale'],
                  [n('v'), 0.32], [n('m2'), 0.2, 'entra'], [n('m1'), 0.17, 'lineal'], [n('pl'), 0.2, 'sale'], [n('pl'), 0.14]], K);
    }
    var N_ARRIBA = 12, T_ARRIBA = 0.24 + 0.14 + 0.14 + 0.24 + 0.18 + 0.16 + 0.09 * 3 + 0.12 * 2 + 0.2;      /* cuántos tramos hasta llegar arriba, y cuándo llega */

    /* la plancha con bajada y subida rápida de cadera: en plancha alta, con los codos completamente estirados; sin doblarlos, baja la cadera
       hacia el suelo y la lleva rápidamente hacia arriba, a la posición de cadera flexionada; y repite */
    COREO['plancha-subida-cadera-rapida'] = (function () {
      var P = subidaCadera(), rep = vueltaCadera('', K4);
      return {
        vista: [[-80, 10], [-138, 22]], rastro: 'pel', esfuerzo: [5, 6, 7, 8, 9, 10, 11], clavos: K4, sobreManos: true, columnaSinDemora: true,
        posturas: P, inicio: 'pl', encuadra: ['pl', 'v', 'b'],
        rep: rep,
        pasos: ['pl', { sec: rep.slice(0, N_ARRIBA), desde: 'pl' }, { rep: T_ARRIBA }]
      };
    })();

    /* la pierna «k», en el aire: en la línea de la otra, con el pie «sube» cm más arriba (hacia la espalda) y, si se dice, «abre» grados
       hacia su lado. La rodilla, casi recta, dobla hacia el frente de la pelvis; el pie, estirado */
    function piernaAlAire(Q, k, sube, abre) {
      var E = resolver(Q), S = E[k === 'i' ? 'd' : 'i'], L = E[k], u = unidad(menos(S.tob, S.cad)), dorsal = unidad(sinParte(por(E.Bp[2], -1), u));
      var a = Math.asin(sube / L_PIERNA), d = mas(por(u, Math.cos(a)), por(dorsal, Math.sin(a))), b = (abre || 0) * RAD, c = {};
      if (b) d = unidad(mas(por(d, Math.cos(b)), por(unidad(sinParte(por(E.Bp[0], k === 'i' ? 1 : -1), d)), Math.sin(b))));
      c['p' + k] = { a: mas(L.cad, por(d, L_PIERNA - 0.2)), polo: mas(E.Bp[2], por(u, -0.2)) };
      c['t' + k] = { tob: 24 };
      return sobre(Q, c);
    }
    /* las tres con un pie en el aire: las posturas de la subida de cadera con el pie izquierdo levantado (…I) y, reflejadas, con el derecho (…D) */
    function aUnaPierna(sube, abre) {
      var P = subidaCadera(), n;
      for (n in { pl: 1, h1: 1, b1: 1, h3: 1, b: 1, m1: 1, m2: 1, v: 1 }) { P[n + 'I'] = piernaAlAire(P[n], 'i', sube, abre); P[n + 'D'] = espejo(P[n + 'I']); }
      return P;
    }
    function coreoUnaPierna(P) {
      var rep = vueltaCadera('I', SIN_I), otra = vueltaCadera('D', SIN_D);
      var cambio = [['plI', 0.3, null, SIN_I], ['pl', 0.6, 'suave', SIN_I], ['pl', 0.2, null, K4], ['plD', 0.6, 'suave', SIN_D], ['plD', 0.2, null, SIN_D]].concat(otra);
      var dura = cambio.reduce(function (t, q) { return t + q[1]; }, 0) + 0.3;
      return {
        vista: [[-80, 10], [-138, 22]], rastro: 'pel', esfuerzo: [5, 6, 7, 8, 9, 10, 11], clavos: SIN_I, clavosEn: { pl: K4, plD: SIN_D, vD: SIN_D }, sobreManos: true, columnaSinDemora: true,
        posturas: P, inicio: 'plI', encuadra: ['pl', 'vI', 'vD', 'bI'],
        rep: rep,
        pasos: [{ sec: [['pl', 0.6, null, K4], ['plI', 0.8, 'suave', SIN_I]], desde: 'pl' }, { rep: 0 }, { sec: cambio, desde: 'plI', dura: Math.round(dura * 10) / 10 }]
      };
    }
    /* a una pierna: en plancha alta con un pie despegado del suelo unos 20-30 cm; con los codos estirados y el pie en el aire, baja la cadera
       hacia el suelo y la sube rápido a la posición de cadera flexionada; cambia de apoyo y repite con el otro pie levantado */
    COREO['plancha-subida-cadera-una-pierna'] = coreoUnaPierna(aUnaPierna(25, 0));
    /* y con la pierna abierta: el pie, despegado unos 20-30 cm y separado hacia el lado */
    COREO['plancha-subida-cadera-pierna-abierta'] = coreoUnaPierna(aUnaPierna(24, 24));

    /* ── con una rodilla recogida ── La cadera, en CAD; el tronco, de ella a los hombros, con los brazos estirados sobre W (se busca su
       inclinación: manda el brazo que más pide, y el otro queda un pelo doblado); la pierna de atrás, estirada hasta la punta del pie */
    var WD = [-W[0], W[1], W[2]];
    function recogido(cad, extra) {
      return aDosBrazos(function (cab) { return sobre({ pel: cad, giro: [0, cab, 0], cab: [-18, 0, 0], b: { a: W, polo: POLO_W }, m: EN_SUELO, t: PIES_PUNTA }, extra || {}); }, W, WD, 55, 100);
    }
    function atras(cad, x) { return { a: [x, TOB_PUNTA, cad[2] - Math.sqrt(L_PIERNA * L_PIERNA - (cad[1] - TOB_PUNTA) * (cad[1] - TOB_PUNTA) - (Math.abs(x) - D.caderaX) * (Math.abs(x) - D.caderaX))], polo: [0, -1, 0.3] }; }

    /* el escalador: en plancha alta, con el pie izquierdo bajo el pecho y la rodilla izquierda entre los brazos; carga el peso en las manos
       y cambia la posición de los pies: adelanta el derecho y lleva atrás el izquierdo; y sigue alternando con la espalda recta, sin que
       la cadera suba ni baje. El cambio es un saltito: los dos pies van un instante por el aire (m), clavados a su camino (en línea recta de
       una postura a la siguiente: sueltos, el que va atrás cortaba el suelo al estirarse), y la cadera no se mueve */
    COREO.escalador = (function () {
      var CAD = [0, 51, -28], ZF = -17.5, P = {};
      var delante = { suelo: [7, ZF], abre: 0, talon: 52, polo: [0.12, 0.5, 1] };
      P.a = recogido(CAD, { pi: delante, pd: reflejo(atras(CAD, 10)) });
      P.b = espejo(P.a);
      /* a medio cambio: el de delante, ya atrás y recogido; el de atrás, que viene; los dos, a un palmo del suelo */
      var za = atras(CAD, 10).a[2], aire = function (x, z, y) { return { a: [x, y, z], polo: [0, -0.2, 1] }; };
      P.m = recogido(CAD, { pi: aire(8, ZF - 34, TOB_PUNTA + 7), pd: aire(-8, za + 40, TOB_PUNTA + 8) });
      P.m2 = espejo(P.m);
      return {
        vista: [[-74, 12], [-132, 24]], rastro: 'rodillas', esfuerzo: [0, 1, 3, 4], clavos: K4, sobreManos: true,
        posturas: P, inicio: 'a', encuadra: ['a', 'b'],
        rep: [['m', 0.17, 'entra'], ['b', 0.17, 'sale'], ['b', 0.26], ['m2', 0.17, 'entra'], ['a', 0.17, 'sale'], ['a', 0.26]],
        pasos: ['a', { sec: [['a', 0.5], ['m', 0.2, 'entra'], ['b', 0.2, 'sale']], desde: 'a' }, { rep: 0.6 }]
      };
    })();

    /* con rodilla al codo contrario: en plancha alta, con los brazos estirados; lleva la rodilla izquierda cruzando por debajo del cuerpo
       hasta intentar tocar el codo derecho; vuelve a la plancha y hace lo mismo con la derecha hacia el codo izquierdo. La cadera sube un
       palmo y la espalda se redondea para dejar pasar la rodilla bajo ella (con la cadera a la altura de la plancha, la rodilla, al
       pasar a plomo bajo la cadera, tocaría el suelo); el pie viaja clavado a su camino */
    COREO['plancha-rodilla-codo-contrario'] = (function () {
      var P = { a: PLANCHA }, Ea = resolver(PLANCHA), CAD = [1.5, Ea.pel[1] + 7.5, Ea.pel[2] + 2];
      var b0 = recogido(CAD, { col: [18, 0, -10], cab: [-10, 0, 0], pd: reflejo(atras([0, CAD[1], CAD[2]], 10)) }), E0 = resolver(b0);
      /* la rodilla izquierda, hacia el codo derecho: hasta donde llega el muslo; y el pie, detrás de ella, recogido */
      var K = mas(E0.i.cad, por(unidad(menos(mas(E0.d.cod, [3, 0, -4]), E0.i.cad)), D.muslo)), tob = mas(K, por(unidad([0.42, -0.2, -0.9]), D.pierna));
      P.b = sobre(b0, { pi: { a: tob, polo: menos(K, E0.i.cad) }, ti: { tob: 18 } });
      /* de camino: el pie, ya despegado y a medio viaje, con la rodilla bajo la cadera */
      var CM = [0.7, Ea.pel[1] + 8, Ea.pel[2] + 1.6];
      var m0 = recogido(CM, { col: [12, 0, -4], cab: [-13, 0, 0], pd: reflejo(atras([0, CM[1], CM[2]], 10)) });
      P.m = sobre(m0, { pi: { a: [12, TOB_PUNTA + 10, Ea.i.tob[2] + 38], polo: [0.15, -0.6, 1] }, ti: { tob: 20 } });
      P.b2 = espejo(P.b); P.m2 = espejo(P.m);
      return {
        vista: [[-70, 14], [-128, 26]], rastro: 'ri', esfuerzo: [0, 1, 5, 6], clavos: K4, clavosEn: { b: SIN_I, b2: SIN_D },
        posturas: P, inicio: 'a', encuadra: ['a', 'b'],
        rep: [['m', 0.4, 'entra'], ['b', 0.45, 'sale'], ['b', 0.4, null, SIN_I], ['m', 0.45, 'entra'], ['a', 0.4, 'sale'], ['a', 0.25],
              ['m2', 0.4, 'entra'], ['b2', 0.45, 'sale'], ['b2', 0.4, null, SIN_D], ['m2', 0.45, 'entra'], ['a', 0.4, 'sale'], ['a', 0.25]],
        pasos: ['a', { sec: [['m', 0.45, 'entra'], ['b', 0.5, 'sale']], desde: 'a' }, { rep: 0.85 }]
      };
    })();

    /* ── el gusano ── De las manos a los pies, en V, con cada mano y cada pie donde se diga. uve(o): las bolas de los pies, en o.zi y o.zd (el
       talón, «g» grados sobre ellas; yi o yd, el pie que va por el aire y cuánto); las muñecas, en o.wi y o.wd; la cadera, a una pierna
       del tobillo que manda (el de más atrás de los que pisan) y con el ángulo «eta» entre las piernas y el tronco (180, la plancha; 30,
       doblado del todo). El cuerpo entero gira sobre ese tobillo: se busca la inclinación de la pierna que deja estirado el brazo que
       más pide, con los hombros del lado de acá de las manos */
    function uve(o) {
      var pie = function (z, y) { var dt = deTalon(o.g), sn = Math.sin(o.g * RAD), cs = Math.cos(o.g * RAD); return { tob: [0, D.tobillo + dt[1] + (y || 0), z - D.bola + dt[0]], t: { punta: [0, -sn, cs], arriba: [0, cs, sn], flex: o.g } }; };
      /* (nota 173) o.manda: el pie al que se ata la cadera (si no se dice, el que pisa; de los dos, el de más atrás) y o.largo, a
         cuánto de su tobillo (si no, a una pierna estirada); o.brazo: el brazo que se mide (si no, el que más pide) y o.largoBrazo,
         cuánto mide (si no, estirado). Es lo que deja ir de un paso al siguiente poco a poco: sin ello, la pierna o el brazo que
         manda cambia de golpe, y el que deja de mandar sale de recto (o llega) de un cuadro al siguiente */
      var Fi = pie(o.zi, o.yi), Fd = pie(o.zd, o.yd), R = (o.manda === 'i' ? Fi : o.manda === 'd' ? Fd : o.yi ? Fd : o.yd ? Fi : (Fi.tob[2] < Fd.tob[2] ? Fi : Fd)).tob;
      var LP = o.largo || L_PIERNA, LB = o.largoBrazo || L_BRAZO;
      var P = function (fi) {
        return { pel: [0, R[1] + LP * Math.sin(fi * RAD), R[2] + LP * Math.cos(fi * RAD)], giro: [0, 270 - o.eta - fi, 0], cab: [o.cab || 0, 0, 0],
          pi: { a: [10, Fi.tob[1], Fi.tob[2]], polo: [0, -0.4, 1] }, pd: { a: [-10, Fd.tob[1], Fd.tob[2]], polo: [0, -0.4, 1] }, ti: Fi.t, td: Fd.t,
          bi: { a: o.wi, polo: CODO_V }, bd: { a: o.wd, polo: [-CODO_V[0], CODO_V[1], CODO_V[2]] }, mi: o.mi || EN_SUELO, md: o.md || EN_SUELO };
      };
      var d = function (fi) { var E = resolver(P(fi)); return o.brazo === 'i' ? largo(menos(E.i.hom, o.wi)) : o.brazo === 'd' ? largo(menos(E.d.hom, o.wd)) : Math.max(largo(menos(E.i.hom, o.wi)), largo(menos(E.d.hom, o.wd))); }, mejor = 0, dm = 1e9, f, v, lo, hi;
      /* (o.cerca: el ángulo de la postura de al lado; la de ahora queda a un paso corto, y se busca ahí sin recorrerlo todo) */
      if (o.cerca != null && d(o.cerca - 8) < LB && d(o.cerca + 8) > LB) {
        lo = o.cerca - 8; hi = o.cerca + 8;
        for (f = 0; f < 20; f++) { v = (lo + hi) / 2; if (d(v) > LB) hi = v; else lo = v; }
        uve.fi = (lo + hi) / 2;
      } else {
        for (f = -10; f <= 120; f += 2.5) { v = d(f); if (v < dm) { dm = v; mejor = f; } }
        uve.fi = dm > LB ? mejor : busca(d, LB, mejor, Math.min(mejor + 100, 125));
      }
      return P(uve.fi);
    }
    /* el gusano: de pie, tensa el abdomen y se inclina desde la cadera, con las rodillas casi estiradas, hasta apoyar las manos en el suelo
       delante de él; avanza con las manos a pasos cortos, sin mover los pies, hasta quedar en plancha alta, con la espalda, la cadera y la
       cabeza alineadas; hace una flexión completa, sin hundir la zona lumbar ni subir la cadera; y acerca los pies a las manos a pasos
       cortos, sin mover las manos (y repetiría avanzando unos metros).
       De doblado (las manos, a 38 cm de las bolas de los pies) a la plancha (a 117), el ángulo de la cadera se abre a medida que avanzan las
       manos (de 30° a 180°) y los talones se van levantando; con los pies, lo mismo al revés. Cada mano da un paso de 26 cm (el primero
       y el último, la mitad) mientras la otra apoya; cada pie, de 20. Las manos y los pies van por el aire a su sitio siguiente, a un
       palmo corto del suelo, y la pierna que adelanta se dobla lo que haga falta */
    COREO.gusano = (function () {
      var D0 = 38, TR = W[2] - ZB - D0, P = {}, EN_AIRE = { tipo: 'abierta', palma: [0, -1, 0], dedos: [0, 0, 1], peso: 0.9 };
      var de_u = function (u) { return { eta: 30 + 150 * u, g: 70 * Math.pow(entre(u, 0, 1), 1.2), cab: -40 + 24 * u }; };
      var mano = function (sg, z, y) { return [sg * 19, ALTO_MUN + (y || 0), z]; };
      /* las manos salen: los pies, en ZB; zi y zd, dónde va cada mano */
      var conManos = function (zi, zd, sube, alto, ata) {
        var o = de_u(((zi + zd) / 2 - ZB - D0) / TR), y = alto == null ? 7 : alto, k;
        o.zi = ZB; o.zd = ZB; o.wi = mano(1, zi, sube === 'i' ? y : 0); o.wd = mano(-1, zd, sube === 'd' ? y : 0);
        if (sube === 'i') o.mi = EN_AIRE; if (sube === 'd') o.md = EN_AIRE;
        for (k in (ata || {})) o[k] = ata[k];
        return uve(o);
      };
      /* los pies vienen: las manos, en W; zi y zd, dónde va la bola de cada pie */
      var conPies = function (zi, zd, sube, alto, ata) {
        var o = de_u(1 - ((zi + zd) / 2 - ZB) / TR), y = alto == null ? 5 : alto, k;
        o.zi = zi; o.zd = zd; o.wi = mano(1, W[2]); o.wd = mano(-1, W[2]);
        if (sube === 'i') o.yi = y; if (sube === 'd') o.yd = y;
        for (k in (ata || {})) o[k] = ata[k];
        if (o.masEta) o.eta += o.masEta;
        return uve(o);
      };
      /* los pasos de dos que se turnan: el primero y el último de «a», de medio paso; devuelve la lista de [quién, de dónde, a dónde] */
      var turnos = function (z0, total, n) {
        var h = total / (2 * n), z = { a: z0, b: z0 }, l = [], k, q, dz;
        for (k = 0; k < 2 * n + 1; k++) { q = k % 2 ? 'b' : 'a'; dz = k === 0 || k === 2 * n ? h : 2 * h; l.push([q, z[q], z[q] + dz, z[q === 'a' ? 'b' : 'a']]); z[q] += dz; }
        return l;
      };
      /* (nota 173) CADA PASO, DE UNA PIEZA. Cada paso de una mano o de un pie eran dos tramos por una postura a medio camino («entra»
         y «sale»): ahí la mano o el pie cambiaban de sentido en vertical a toda velocidad, y la pierna (o el brazo) que apoya, que es
         la que manda, quedaba recta de golpe justo en esa postura: la rodilla daba 6,5 cm en un cuadro y se paraba (356 cm/s: el
         tirón de la ficha 413 de la auditoría V13; en los brazos, hasta 175). Ahora cada paso son N_G posturas seguidas:
         · la mano o el pie que avanza arranca y llega sin golpe (suave) y sube y baja a su altura de siempre sin esquina; va
           SUELTO (no clavado a una recta): así la rodilla o el codo se doblan poco a poco desde rectos, que clavados salían de
           recto de golpe (cerca de recto, un pelo de acortar es mucho de doblar);
         · la pierna que apoya se va estirando durante todo el paso y llega a recta frenando; con las manos, el brazo que apoya se
           va doblando desde recto, igual. Lo que se reparte es lo que la rodilla o el codo se apartan de su recta (h), no lo que
           mide el miembro: h va con la raíz de lo que se acorta, y repartiendo el largo llegaba a recto a toda velocidad */
      var N_G = 6, T_G = 0.34, lejos = function (E, k, brazo) { return largo(menos(brazo ? E[k].hom : E[k].cad, brazo ? E[k].mun : E[k].tob)); };
      /* lo que se aparta la articulación de en medio cuando el miembro (de huesos a y b) mide L; y al revés */
      var aparta = function (L, a, b) { var p = (a + b + L) / 2; return L >= a + b ? 0 : 2 * Math.sqrt(Math.max(0, p * (p - a) * (p - b) * (p - L))) / L; };
      var mide = function (h, a, b) { return Math.sqrt(a * a - h * h) + Math.sqrt(b * b - h * h); };
      var FI = {}, hecha = function (n, Q) { P[n] = Q; FI[n] = uve.fi; return Q; };
      var deUna = function (lista, pre, k, q, antes, deManos) {
        var izq = q[0] === 'a', A = izq ? 'i' : 'd', B = izq ? 'd' : 'i', fin = pre + k, j, t, S, z, y, ata, h0, h1, n, a = deManos ? D.brazo : D.muslo, b = deManos ? D.antebrazo : D.pierna;
        var cl = K4.filter(function (c) { return c !== (deManos ? 'm' : 't') + A; });
        hecha(fin, deManos ? (izq ? conManos(q[2], q[3], null, 0, { cerca: FI[antes] }) : conManos(q[3], q[2], null, 0, { cerca: FI[antes] })) : (izq ? conPies(q[2], q[3], null, 0, { cerca: FI[antes] }) : conPies(q[3], q[2], null, 0, { cerca: FI[antes] })));
        var fiFin = FI[fin];
        var Ea = resolver(P[antes]), giraB = 0;
        h0 = aparta(lejos(Ea, B, deManos), a, b); h1 = aparta(lejos(resolver(P[fin]), B, deManos), a, b);
        /* (con los pies) el ángulo entre las piernas y el tronco se cuenta desde la pierna que manda: al pasar a mandar la de delante,
           que está doblada y sube más derecha, el tronco giraría de golpe lo que va de una a otra. Se lo descuenta al empezar, y lo
           va devolviendo durante el paso (al acabar, la que manda vuelve a ser la de atrás, recta) */
        if (!deManos) giraB = Math.atan2(Ea[B].cad[1] - Ea[B].tob[1], Ea[B].cad[2] - Ea[B].tob[2]) / RAD - FI[antes];
        for (j = 1; j < N_G; j++) {
          t = j / N_G; S = CURVA.suave(t); z = q[1] + (q[2] - q[1]) * S; y = Math.pow(Math.sin(Math.PI * t), 2); n = pre + k + '_' + j;
          ata = { cerca: FI[j === 1 ? antes : pre + k + '_' + (j - 1)] };
          if (deManos) { ata.brazo = B; ata.largoBrazo = mide(h0 + (h1 - h0) * S, a, b); hecha(n, izq ? conManos(z, q[3], 'i', 7 * y, ata) : conManos(q[3], z, 'd', 7 * y, ata)); }
          else { ata.manda = B; ata.largo = mide(h0 + (h1 - h0) * S, a, b); ata.masEta = -giraB * (1 - S); ata.cerca = (j === 1 ? FI[antes] + giraB : FI[pre + k + '_' + (j - 1)]); hecha(n, izq ? conPies(z, q[3], 'i', 5 * y, ata) : conPies(q[3], z, 'd', 5 * y, ata)); }
          lista.push([n, T_G / N_G, 'lineal', cl]);
        }
        FI[fin] = fiFin;
        lista.push([fin, T_G / N_G, 'lineal', cl]);
        return fin;
      };
      hecha('f', conManos(ZB + D0, ZB + D0)); hecha('pl', conManos(W[2], W[2]));
      var sale = [], viene = [], ult = 'f';
      turnos(ZB + D0, TR, 3).forEach(function (q, k) { ult = deUna(sale, 'n', k, q, ult, true); });
      ult = 'pl';
      turnos(ZB, TR, 4).forEach(function (q, k) { ult = deUna(viene, 'q', k, q, ult, false); });
      P.ab = tabla(1.0, { b: { a: W, polo: POLO_W }, cab: [-24, 0, 0] });
      /* de pie, con los pies donde van a estar, y a medio inclinarse: la cadera, atrás, y los brazos, colgando */
      var ZT = ZB - D.bola, pies = { p: { a: [10, D.tobillo, ZT], polo: [0, -0.2, 1] }, t: { punta: [0, 0, 1], arriba: [0, 1, 0] } };
      P.de = sobre({ pel: [0, D.tobillo + L_PIERNA - 0.25, ZT], b: aLosLados(8), m: SUELTA }, pies);
      P.h = sobre({ pel: [0, D.tobillo + L_PIERNA - 2.2, ZT - 15], giro: [0, 50, 0], cab: [-20, 0, 0], b: { cuelga: [1, 6], largo: 49.5 }, m: SUELTA }, pies);
      return {
        vista: [[-78, 10], [-134, 20]], rastro: 'pel', esfuerzo: [], clavos: K4, clavosEn: { de: T2, h: T2 }, sobreManos: true, zoom: 0.84,
        posturas: P, inicio: 'de', encuadra: ['de', 'pl', 'q8'],
        pasos: [{ sec: [['de', 0.6, null, T2], ['h', 0.8, 'entra', T2], ['f', 0.9, 'sale', T2]], desde: 'de' },
                { sec: [['f', 0.3, null, K4]].concat(sale), desde: 'f' },
                { sec: [['pl', 0.3, null, K4], ['ab', 1.5, 'freno', K4], ['ab', 0.2, null, K4], ['pl', 1.1, 'empuje', K4]], desde: 'pl' },
                { sec: [['pl', 0.3, null, K4]].concat(viene), desde: 'pl' }]
      };
    })();

    /* el gateo Spiderman en la arena: en plancha, en un extremo del recorrido, baja el cuerpo hacia la arena; a la vez, lleva la mano izquierda
       hacia delante y hacia fuera, y la rodilla derecha hacia la mano derecha; con la cadera baja y el abdomen firme, sigue alternando
       hasta cubrir el recorrido marcado, ida y vuelta.
       El cuerpo va tendido y bajo (la cadera, a 30 cm de la arena, y los hombros, a 28), con los codos doblados. Cada mano pisa 36 cm por
       delante de su hombro y 30 cm fuera del centro, y ahí sigue mientras el cuerpo avanza hasta tenerla debajo; cada pie pisa junto a
       su cadera, por fuera, con la rodilla muy doblada y adelantada hasta su mano, y se queda atrás 36 cm antes de volver. La mano y el
       pie contrarios van a la vez por el aire. En el primer paso el cuerpo no avanza: sale de la plancha, y la pierna de atrás sigue
       estirada.
       (Nota 81; Jérôme: «El gateo arréglalo y busca la mejor manera de enseñar el ejercicio».) Se enseña entero y de cerca: va sobre la
       pista (la arena pasa por debajo y él no se va del cuadro), con las dos rayas del recorrido. Sale de detrás de la primera; tras el
       cuarto paso junta manos y pies (un paso corto) con las manos ante la segunda; ahí da media vuelta sobre manos y pies, por −X (de
       cara a la cámara): en cinco tiempos, con la mano y el pie contrarios por el aire cada vez (45°, 90°, 90°, 90° y 45°: el cuerpo
       queda siempre a 22,5° de lo que tiene apoyado); y vuelve igual, hasta cruzar la raya de salida. A la vuelta la cámara pasa al
       otro juego de vistas (vistaB): se le ve de cara los dos viajes, desde el mismo lado del recorrido.
       Las posturas se escriben «de viaje» (V: por donde iría sin pista) con lo recorrido de cada una (AV), y a la coreografía van
       llevadas a su sitio (movida). Sobre la pista los tramos son lineales: el suelo pasa a paso constante y lo apoyado va con él */
    COREO['gateo-spiderman-arena'] = (function () {
      var A = 36, YH = 30, XM = 30, XP = 30, ZH0 = -70, DS = resolver({ pel: [0, YH, 0], giro: [0, 92, 0] }).i.hom[2], P = {}, V = {}, AV = {}, EN_AIRE = { tipo: 'abierta', palma: [0, -1, 0], dedos: [0, 0, 1], peso: 0.9 };
      var ZPL = ZH0 - Math.sqrt(L_PIERNA * L_PIERNA - (YH - TOB_PUNTA) * (YH - TOB_PUNTA));      /* los tobillos, en la plancha */
      /* una mano: z y, si va por el aire, cuánto sube; un pie: z, lo que sube y cuánto levanta el talón; o «recta»: la pierna de la plancha */
      var cuerpo = function (zh, mi, md, pi, pd, extra) {
        var Q = { pel: [0, YH, zh], giro: [0, 92, 0], cab: [-40, 0, 0] };
        [['i', mi, pi, 1], ['d', md, pd, -1]].forEach(function (q) {
          var k = q[0], m = q[1], f = q[2], sg = q[3];
          Q['b' + k] = { a: [sg * (m.x || XM), ALTO_MUN + (m.y || 0), m.z], polo: [sg, 0.55, -0.5] }; Q['m' + k] = m.y ? EN_AIRE : EN_SUELO;
          if (f.recta) { Q['p' + k] = { a: [sg * 10, TOB_PUNTA, ZPL], polo: [0, -1, 0.3] }; Q['t' + k] = PIES_PUNTA; }
          else if (f.y) { Q['p' + k] = { a: [sg * (XP - 3), TOB_PUNTA + f.y, f.z], polo: [sg * 0.5, 0.2, 1] }; Q['t' + k] = { punta: [sg * 0.3, -0.75, 0.6], arriba: [0, 0.62, 0.78], flex: 20 }; }
          else Q['p' + k] = { suelo: [sg * XP, f.z], abre: 22, talon: f.talon, polo: [sg * 0.5, 0.1, 1] };
        });
        return sobre(Q, extra || {});
      };
      /* la plancha alta y la baja (las manos, bajo los hombros y algo abiertas) */
      var zs0 = ZH0 + DS, recta = { recta: 1 }, ang = Math.asin((YH - TOB_PUNTA) / L_PIERNA) / RAD;
      V.pl = aUnBrazo(function (x) { var s_ = Math.sin(x * RAD), c_ = Math.cos(x * RAD); return { pel: [0, TOB_PUNTA + L_PIERNA * s_, ZPL + L_PIERNA * c_], giro: [0, 90 - x, 0], cab: [-16, 0, 0], p: { a: [10, TOB_PUNTA, ZPL], polo: [0, -1, 0.3] }, t: PIES_PUNTA, b: { a: [26, ALTO_MUN, zs0 + 6], polo: [1, 0.3, -0.6] }, m: EN_SUELO }; }, [26, ALTO_MUN, zs0 + 6], 6, 40);
      V.lo = cuerpo(ZH0, { x: 26, z: zs0 + 6 }, { x: 26, z: zs0 + 6 }, recta, recta, { giro: [0, 90 - ang + 3, 0], cab: [-30, 0, 0] });
      AV.pl = AV.lo = 0;
      /* el gateo desde una postura de salida, hacia +Z. El estado k (1, 2…): la cadera, en zh1 + (k − 1)·A; la mano y el pie que acaban de pisar
         (k impar: la mano izquierda y el pie derecho) y los otros dos. «plancha»: sale de la plancha baja (el primer paso, con las manos donde
         las tenía y la pierna de atrás estirada); si no, de la postura recogida (manos bajo los hombros y pies atrás) */
      var estado = function (k, zh1, plancha) {
        var zh = zh1 + (k - 1) * A, zs = zh + DS, izq = k % 2 === 1, de1 = plancha && k === 1;
        var delante = { z: zs + 36 }, detras = de1 ? { x: 26, z: zs0 + 6 } : { z: zs }, piso = { z: zh + 2, talon: 42 }, atras = de1 ? recta : { z: zh + 2 - A, talon: 66 };
        return izq ? cuerpo(zh, delante, detras, atras, piso) : cuerpo(zh, detras, delante, piso, atras);
      };
      /* de camino al estado k: el cuerpo, a medias; la mano y el pie que van a pisar, por el aire */
      var medio = function (k, zh1, plancha) {
        var zhB = zh1 + (k - 1) * A, zh = k === 1 ? zhB : zhB - A / 2, zsB = zhB + DS, izq = k % 2 === 1, manoA, manoQ, pieA, pieQ;
        if (k === 1 && plancha) { manoA = { x: 28, z: zs0 + 6 + 15, y: 8 }; manoQ = { x: 26, z: zs0 + 6 }; pieA = { z: (ZPL + zh + 2) / 2, y: 5 }; pieQ = recta; }
        else if (k === 1) { manoA = { z: zsB + 18, y: 8 }; manoQ = { z: zsB }; pieA = { z: zhB + 2 - A / 2, y: 7 }; pieQ = { z: zhB + 2 - A, talon: 66 }; }
        else { manoA = { z: zsB, y: 8 }; manoQ = { z: zsB }; pieA = { z: zhB + 2 - A, y: 7 }; pieQ = { z: zhB + 2 - A, talon: 54 }; }
        return izq ? cuerpo(zh, manoA, manoQ, pieQ, pieA) : cuerpo(zh, manoQ, manoA, pieA, pieQ);
      };
      /* recogido: tras el estado n, un paso corto que junta las manos bajo los hombros y los pies atrás (lo da la pareja a la que le toca: la
         del estado n + 1), con la cadera un paso más allá; y de camino a él */
      var recogido = function (n, zh1, y) {
        var zh = zh1 + n * A, zs = zh + DS, m = y ? { z: zs, y: 8 } : { z: zs }, f = y ? { z: zh + 2 - A, y: 7 } : { z: zh + 2 - A, talon: 66 };
        return cuerpo(zh, m, m, f, f);
      };
      var aRecogido = function (n, zh1) {
        var zhN = zh1 + (n - 1) * A, zh = zhN + A / 2, zsN = zhN + DS, izq = (n + 1) % 2 === 1;
        var manoA = { z: zsN + 18, y: 8 }, manoQ = { z: zsN + 36 }, pieA = { z: zhN + 2 - A / 2, y: 7 }, pieQ = { z: zhN + 2, talon: 54 };
        return izq ? cuerpo(zh, manoA, manoQ, pieQ, pieA) : cuerpo(zh, manoQ, manoA, pieA, pieQ);
      };
      /* la ida: la salida y tres pasos más, y el corto que recoge. T, lo que avanza la cadera */
      var N = 4, T = N * A, ida = [], k, lin = function (n, seg) { return [n, seg, 'lineal', K4]; };
      for (k = 1; k <= N; k++) {
        V['m' + k] = medio(k, ZH0, true); V['e' + k] = estado(k, ZH0, true); AV['m' + k] = k === 1 ? 0 : (k - 1.5) * A; AV['e' + k] = (k - 1) * A;
        if (k > 1) ida.push(lin('m' + k, 0.4), lin('e' + k, 0.4));
      }
      V.sm = aRecogido(N, ZH0); V.s = recogido(N, ZH0); AV.sm = (N - 0.5) * A; AV.s = T; ida.push(lin('sm', 0.4), lin('s', 0.4));
      /* la media vuelta, en torno al centro de lo apoyado: la pareja 1 (la mano derecha y el pie izquierdo, que es a la que le toca) y la 2,
         cada una a su ángulo y, si va por el aire, levantada; el cuerpo, al suyo */
      var zhS = ZH0 + T, C0 = [0, zhS + (DS + 2 - A) / 2], SL = recogido(N, ZH0, true), giro = [];
      var vuelto = function (beta, a1, y1, a2, y2) {
        var B = rotada(V.s, beta, C0), R1 = rotada(y1 ? SL : V.s, a1, C0), R2 = rotada(y2 ? SL : V.s, a2, C0), Q = {};
        [['bd', R1], ['md', R1], ['pi', R1], ['ti', R1], ['bi', R2], ['mi', R2], ['pd', R2], ['td', R2]].forEach(function (q) { if (q[1][q[0]]) Q[q[0]] = q[1][q[0]]; else delete B[q[0]]; });
        return sobre(B, Q);
      };
      /* [el cuerpo, la pareja 1, la pareja 2] al acabar cada tiempo */
      var TIEMPOS = [[-22.5, -45, 0], [-67.5, -45, -90], [-112.5, -135, -90], [-157.5, -135, -180], [-180, -180, -180]], antes = [0, 0, 0], ladoB = {};
      TIEMPOS.forEach(function (q, i) {
        var una = i % 2 === 0, mb = (antes[0] + q[0]) / 2, m1 = (antes[1] + q[1]) / 2, m2 = (antes[2] + q[2]) / 2, corto = i === 0 || i === TIEMPOS.length - 1;
        V['g' + (i + 1) + 'm'] = vuelto(mb, m1, una, m2, !una); V['g' + (i + 1)] = vuelto(q[0], q[1], false, q[2], false);
        AV['g' + (i + 1) + 'm'] = AV['g' + (i + 1)] = T;
        ladoB['g' + (i + 1) + 'm'] = -mb / 180; ladoB['g' + (i + 1)] = -q[0] / 180;
        giro.push(lin('g' + (i + 1) + 'm', corto ? 0.2 : 0.26), lin('g' + (i + 1), corto ? 0.2 : 0.26));
        antes = q;
      });
      /* la vuelta: el mismo gateo desde la postura recogida, dado la vuelta en torno a ese centro; lo recorrido baja */
      var vuelta = [], alReves = function (Q) { return rotada(Q, -180, C0); };
      for (k = 1; k <= N; k++) {
        V['r' + k + 'm'] = alReves(medio(k, zhS, false)); V['r' + k] = alReves(estado(k, zhS, false));
        AV['r' + k + 'm'] = T - (k === 1 ? 0 : (k - 1.5) * A); AV['r' + k] = T - (k - 1) * A;
        vuelta.push(lin('r' + k + 'm', 0.4), lin('r' + k, 0.4));
      }
      V.rsm = alReves(aRecogido(N, zhS)); V.rs = alReves(recogido(N, zhS)); AV.rsm = A / 2; AV.rs = 0; vuelta.push(lin('rsm', 0.4), lin('rs', 0.4));
      /* a su sitio: cada postura, corrida hacia atrás lo que lleva recorrido; y la pista, con las dos rayas (ante las yemas en la salida y
         al recoger) y unas piedras a los lados, fuera de donde pisan las manos */
      var av = {}, t = 0, YEMA = resolver(V.s).i.dedos[2] - (zhS + DS);
      Object.keys(V).forEach(function (n) { P[n] = movida(V[n], [0, -AV[n]]); av[n] = [AV[n], 0]; if (n.charAt(0) === 'r') ladoB[n] = 1; });
      var RAYAS = [{ en: zs0 + 6 + YEMA + 7, largo: 170 }, { en: zs0 + T + YEMA + 7, largo: 170 }];
      var PIEDRAS = [[20, 70, 2.6], [64, -82, 3.2], [118, 88, 1.9], [150, -66, 2.4], [196, 74, 3.3], [238, -90, 2.1], [262, 64, 1.7], [286, -72, 2.8]];
      return {
        vista: [[-72, 13], [-128, 26]], vistaB: [[-108, 13], [-52, 26]], ladoB: ladoB, clavos: K4, sobreManos: true,
        material: [['pista', { av: av, rayas: RAYAS, marcas: PIEDRAS, periodo: 300 }]],
        posturas: P, inicio: 'pl', encuadra: ['pl', 'lo', 'e1', 'e2', 'e3', 's'], encuadraB: ['g5', 'r1', 'r2', 'r3', 'rs'],
        pasos: [{ sec: [['pl', 0.8, null, K4], ['lo', 1.4, 'freno', K4]], desde: 'pl' },
                { sec: [['m1', 0.42, 'entra', K4], ['e1', 0.42, 'sale', K4]], desde: 'lo' },
                { sec: [['e1', 0.3, null, K4]].concat(ida, [['s', 0.25, null, K4]], giro, [['g5', 0.15, null, K4]], vuelta), desde: 'e1', dura: 11.2 }]
      };
    })();

    /* ══════════════════════════════ LAS PLANCHAS SOBRE LOS ANTEBRAZOS ══════════════════════════════
       Como la del bloque 1 (70-coreografias.js): los codos, en el suelo y bajo los hombros (a 5 cm de él: el antebrazo descansa tendido hacia
       delante, con la palma abajo); el cuerpo, recto de los tobillos (en z = −100, sobre las puntas de los pies) a los hombros */
    var ANG_F = 8.5, ANTE = { a: [19, ALTO_MUN + 0.2, -100 + 121.5 * Math.cos(ANG_F * RAD) + 24], polo: [0, -1, -0.25] };
    var P_ANTE = { pel: [0, TOB_PUNTA + 78 * Math.sin(ANG_F * RAD), -100 + 78 * Math.cos(ANG_F * RAD)], giro: [0, 90 - ANG_F, 0], cab: [-12, 0, 0],
      p: { a: [10, TOB_PUNTA, -100], polo: [0, -1, 0.3] }, t: PIES_PUNTA, b: ANTE, m: EN_SUELO };
    var E_ANTE = resolver(P_ANTE), CODO = E_ANTE.i.cod, CODO_D = E_ANTE.d.cod;
    /* los antebrazos, en su sitio, con los codos donde estaban (el hombro puede haberse movido: el brazo gira sobre el codo) */
    function sobreCodos(Q) {
      var E = resolver(Q);
      return sobre(Q, { bi: { a: ANTE.a, polo: menos(CODO, E.i.hom) }, bd: { a: reflejo(ANTE).a, polo: menos(CODO_D, E.d.hom) }, m: EN_SUELO });
    }

    /* la plancha arcoíris: en plancha sobre los antebrazos, con la espalda recta y los codos bajo los hombros; gira la cadera hacia un lado
       intentando tocar el suelo con ella; gira después hacia el otro lado hasta tocarlo, y sigue alternando.
       Los codos y las puntas de los pies no se mueven. La pelvis rueda sobre el eje largo del cuerpo (60°) y baja (7 cm: el muslo de ese
       lado llega al suelo), y la columna gira al revés: los hombros siguen a la misma altura, cada uno a un brazo de su codo (se van 2 cm
       hacia los pies: el brazo gira sobre el codo, y eso da la holgura para que baje la cadera); las piernas, rectas, y los pies ruedan
       con ellas sobre las puntas. Son varios números que dependen unos de otros: se encajan (encaja), cada etapa desde la anterior */
    COREO['plancha-arcoiris'] = (function () {
      var B0 = E_ANTE.Bp, RHO = 60, BAJA = 6.9;
      /* el pie «k», rodado «a» grados sobre la línea de la pierna: el tobillo, a la altura que deja la zapatilla posada */
      var pieRodado = function (k, a) {
        var t = { punta: girar(PIES_PUNTA.punta, [0, 0, 1], a), arriba: girar(PIES_PUNTA.arriba, [0, 0, 1], a), flex: PIES_PUNTA.flex }, sg = k === 'i' ? 1 : -1;
        var con = function (y) { var c = {}; c['p' + k] = { a: [sg * 10, y, -100], polo: [0, -1, 0.3] }; c['t' + k] = t; return sobre({ pel: P_ANTE.pel, giro: P_ANTE.giro }, c); };
        return { tob: [sg * 10, busca(function (y) { return bajoZapa(resolver(con(y))[k], k); }, -0.2, 4, 22), -100], t: t };
      };
      /* girada «u» de lo que gira (de 0 a 1) hacia su izquierda. x: dónde va la pelvis (3), lo que gira sobre los tres ejes del mundo (3) y la columna (3) */
      var girada = function (u, x0) {
        var rho = RHO * u, Fi = pieRodado('i', -rho * 0.7), Fd = pieRodado('d', -rho * 0.7), yPel = P_ANTE.pel[1] - BAJA * u;
        var P = function (x) {
          var g = function (v) { return girar(girar(girar(v, [1, 0, 0], x[3]), [0, 1, 0], x[4]), [0, 0, 1], x[5]); };
          return sobreCodos({ pel: [x[0], x[1], x[2]], base: baseEjes(g(B0[1]), g(B0[2])), col: [x[6], x[7], x[8]], cab: [-12, 0, -rho * 0.12],
            pi: { a: Fi.tob, polo: g([0, -1, 0.3]) }, pd: { a: Fd.tob, polo: g([0, -1, 0.3]) }, ti: Fi.t, td: Fd.t });
        };
        var res = function (E, x) {
          return [largo(menos(E.i.hom, CODO)) - D.brazo, largo(menos(E.d.hom, CODO_D)) - D.brazo, E.i.hom[1] - E.d.hom[1], E.i.hom[2] - E.d.hom[2], (E.i.hom[0] + E.d.hom[0]) / 2,
            largo(menos(E.i.cad, Fi.tob)) - L_PIERNA, largo(menos(E.d.cad, Fd.tob)) - L_PIERNA, E.pel[1] - yPel, (E.Bp[0][1] + Math.sin(rho * RAD)) * 10, x[6] * 0.03];
        };
        return encaja(P, x0 || [0, yPel, P_ANTE.pel[2], 0, 0, rho, 0, 0, 0], res);
      };
      var P = { a: P_ANTE }, x = null;
      [1, 2, 3].forEach(function (n) { var Q = girada(n / 3, x); x = Q[1]; P['i' + n] = Q[0]; P['d' + n] = espejo(Q[0]); });
      return {
        vista: [[-64, 16], [-150, 30]], rastro: 'pel', esfuerzo: [0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12], clavos: K4, sobreManos: true, columnaSinDemora: true,
        posturas: P, inicio: 'i3', encuadra: ['a', 'i3', 'd3'],
        rep: [['i2', 0.24, 'entra'], ['i1', 0.17, 'lineal'], ['a', 0.17, 'lineal'], ['d1', 0.17, 'lineal'], ['d2', 0.17, 'lineal'], ['d3', 0.26, 'sale'], ['d3', 0.3],
              ['d2', 0.24, 'entra'], ['d1', 0.17, 'lineal'], ['a', 0.17, 'lineal'], ['i1', 0.17, 'lineal'], ['i2', 0.17, 'lineal'], ['i3', 0.26, 'sale'], ['i3', 0.3]],
        pasos: ['a', { sec: [['a', 0.4], ['i1', 0.3, 'entra'], ['i2', 0.24, 'lineal'], ['i3', 0.36, 'sale']], desde: 'a' }, { rep: 1.18 }]
      };
    })();

    /* la V sobre los antebrazos: los codos no se mueven del suelo; la cadera, a una pierna del tobillo; el tronco baja de ella a «beta» grados
       de la horizontal (−ANG_F, la plancha); el talón, «g» grados sobre la bola del pie, que tampoco se mueve; se busca la inclinación de
       las piernas que deja el hombro a un brazo justo de su codo: el brazo gira sobre él y el hombro se va hacia los pies */
    function enVcodos(beta, g, extra) {
      var dt = deTalon(g), ya = D.tobillo + dt[1], za = ZB - D.bola + dt[0], sn = Math.sin(g * RAD), cs = Math.cos(g * RAD);
      var P = function (fi) {
        return sobre({ pel: [0, ya + L_PIERNA * Math.sin(fi * RAD), za + L_PIERNA * Math.cos(fi * RAD)], giro: [0, 90 + beta, 0], p: { a: [10, ya, za], polo: [0, -0.64, 0.77] },
          t: { punta: [0, -sn, cs], arriba: [0, cs, sn], flex: g } }, extra || {});
      };
      return sobreCodos(P(busca(function (fi) { return largo(menos(resolver(P(fi)).i.hom, CODO)); }, D.brazo, beta < 10 ? 4 : 12, 60)));
    }

    /* con elevación de cadera en V invertida: en plancha sobre los antebrazos; sube la cadera hasta formar una V invertida; desde lo más alto
       vuelve a bajar a la plancha y repite. Los pies no caminan: con los codos y las puntas en su sitio la cadera sube hasta medio metro
       del suelo (las piernas, a 25° de él, y el tronco, a 28°: más cerrada, los hombros se hunden detrás de los codos y la cabeza da en el
       suelo); la cabeza se levanta lo que el tronco baja, y sigue mirando al suelo, por delante de los antebrazos */
    COREO['plancha-cadera-arriba-v-invertida'] = (function () {
      var P = { a: enVcodos(-ANG_F, 70, { cab: [-12, 0, 0] }), m1: enVcodos(1, 67, { cab: [-16, 0, 0] }), m2: enVcodos(11, 63, { cab: [-22, 0, 0] }), m3: enVcodos(20, 59, { cab: [-28, 0, 0] }), v: enVcodos(28, 55, { cab: [-34, 0, 0] }) };
      return {
        vista: [[-80, 10], [-138, 22]], rastro: 'pel', esfuerzo: [0, 1, 2, 3], clavos: K4, sobreManos: true,
        posturas: P, inicio: 'a', encuadra: ['a', 'v'],
        rep: [['m1', 0.36, 'entra'], ['m2', 0.3, 'lineal'], ['m3', 0.3, 'lineal'], ['v', 0.42, 'sale'], ['v', 0.6],
              ['m3', 0.44, 'entra'], ['m2', 0.36, 'lineal'], ['m1', 0.36, 'lineal'], ['a', 0.5, 'sale'], ['a', 0.45]],
        pasos: ['a', { sec: [['m1', 0.4, 'entra'], ['m2', 0.32, 'lineal'], ['m3', 0.32, 'lineal'], ['v', 0.46, 'sale']], desde: 'a' }, { rep: 1.98 }]
      };
    })();

    /* ══════════════════════════════ SOBRE LOS ANTEBRAZOS Y LAS RODILLAS ══════════════════════════════
       Los codos, donde en la plancha (bajo los hombros); las rodillas, en el suelo (a 7 cm de él, en z = ZK), con las espinillas tendidas y
       los empeines apoyados; el cuerpo, recto de las rodillas a los hombros (se busca su inclinación: 17°) */
    var EMPEINE = { punta: [0, -0.1, -1], arriba: [0, -1, 0.1] };
    var DE_RODILLAS = (function () {
      var linea = function (ang, zk) { return { pel: [0, 7 + D.muslo * Math.sin(ang * RAD), zk + D.muslo * Math.cos(ang * RAD)], giro: [0, 90 - ang, 0], cab: [-10, 0, 0] }; };
      var ang = busca(function (x) { return resolver(linea(x, 0)).i.hom[1]; }, CODO[1] + D.brazo, 5, 40), zk = CODO[2] - resolver(linea(ang, 0)).i.hom[2];
      return { zk: zk, P: sobreCodos(sobre(linea(ang, zk), { p: { a: [10, 7, zk - D.pierna], polo: [0, -1, 0.3] }, t: EMPEINE })) };
    })();
    var ZK = DE_RODILLAS.zk, P_RODILLAS = DE_RODILLAS.P;
    /* tumbado boca abajo, apoyado en los antebrazos, con el pecho levantado: los codos y las rodillas, ya en su sitio (la cadera, en el suelo,
       a un muslo de las rodillas); se encajan la inclinación de la pelvis y la curva de la espalda que dejan los hombros sobre los codos */
    var P_TUMBADO = encaja(function (x) {
      return sobreCodos({ pel: [0, 11.5, ZK + Math.sqrt(D.muslo * D.muslo - 4.5 * 4.5)], giro: [0, x[0], 0], col: [x[1], 0, 0], cab: [-16, 0, 0], p: { a: [10, 7, ZK - D.pierna], polo: [0, -1, 0.3] }, t: EMPEINE });
    }, [84, -36], function (E) { return [E.i.hom[1] - CODO[1] - D.brazo, E.i.hom[2] - CODO[2]]; })[0];

    /* la plancha sobre rodillas con presión de codos y rodillas: tumbado boca abajo, se eleva hasta apoyarse en los antebrazos y las rodillas,
       con los hombros justo encima de los codos y la cabeza y el cuello alineados con la espalda; aprieta el abdomen y hace fuerza como si
       quisiera juntar codos y rodillas, sin que se muevan del sitio; mantiene tres respiraciones profundas y vuelve a bajar */
    COREO['plancha-rodillas-presion'] = {
      vista: [[-78, 12], [-136, 24]], isometrico: 'k', clavos: K4, sobreManos: true,
      posturas: { t: P_TUMBADO, k0: P_RODILLAS, k: sobre(P_RODILLAS, {}) }, inicio: 't', encuadra: ['k', 't'],
      pasos: [{ sec: [['t', 0.9], ['k0', 1.5, 'suave']], desde: 't' }, 'k', { sec: [['k', 3.4], ['t', 1.6, 'suave']], desde: 'k', dura: 5.4 }]
    };

    /* con elevación de brazo o pierna: apoyado en antebrazos y rodillas, con los hombros sobre los codos; despega un brazo del suelo y mantiene
       tres respiraciones profundas; repite con el otro brazo y después con cada pierna; para hacerlo más difícil, levanta a la vez un brazo
       y la pierna contraria. El brazo se despega un palmo, sin cambiar de forma; la pierna, también: la rodilla sube a la altura de la cadera */
    COREO['plancha-rodillas-brazo-pierna'] = (function () {
      var E = resolver(P_RODILLAS), SUBE = 13, TH = Math.asin((E.i.cad[1] - 7) / D.muslo) / RAD;
      var brazo = { bi: { a: [ANTE.a[0], ANTE.a[1] + SUBE, ANTE.a[2]], polo: menos(mas(CODO, [0, SUBE + 1, 0]), E.i.hom) }, mi: { tipo: 'abierta', palma: [0, -1, 0], dedos: [0, 0, 1], peso: 0.6 } };
      /* la pierna entera gira sobre la cadera lo que el muslo tiene de inclinado: la rodilla queda a su altura y el pie, más arriba */
      var gp = function (v) { return mas(E.i.cad, girar(menos(v, E.i.cad), [1, 0, 0], TH)); };
      var pierna = { pi: { a: gp(E.i.tob), polo: [0, -1, 0.3] }, ti: { punta: girar(EMPEINE.punta, [1, 0, 0], TH), arriba: girar(EMPEINE.arriba, [1, 0, 0], TH) } };
      var P = { k: P_RODILLAS, bi: sobre(P_RODILLAS, brazo), pi: sobre(P_RODILLAS, pierna) };
      P.bd = refleja(P.bi); P.pd = refleja(P.pi);
      P.x = sobre(P.bi, { pd: P.pd.pd, td: P.pd.td }); P.x2 = refleja(P.x);
      var SIN = { bi: ['md', 'ti', 'td'], bd: ['mi', 'ti', 'td'], pi: ['mi', 'md', 'td'], pd: ['mi', 'md', 'ti'], x: ['md', 'ti'], x2: ['mi', 'td'] };
      var uno = function (n, t) { return [[n, 0.55, 'suave', K4], [n, t, null, SIN[n]], ['k', 0.55, 'suave', K4], ['k', 0.2, null, K4]]; };
      var paso2 = uno('bi', 1.3).concat(uno('bd', 1.3), uno('pi', 1.3), uno('pd', 1.3));
      return {
        vista: [[-74, 14], [-134, 26]], rastro: 'mi', clavos: K4, clavosEn: SIN, sobreManos: true,
        posturas: P, inicio: 'k', encuadra: ['k', 'pi', 'x'],
        rep: uno('x', 1.5).concat(uno('x2', 1.5)),
        pasos: ['k', { sec: paso2, desde: 'k', dura: 10.6 }, { rep: 0.55 }]
      };
    })();

    /* ══════════════════════════════ DE LADO, SOBRE LA MANO ══════════════════════════════
       Las ayudas de la plancha lateral del bloque 12 (7b-abdomen.js), con el brazo de abajo estirado. Se hacen sobre el lado derecho (la
       cabeza hacia −Z, de cara a −X) y el otro lado sale reflejado; de uno a otro se da la vuelta rodando sobre la espalda */
    var X_LADO = -12, EN_SUELO_PIERNA = -2.3, EN_CINTURA = { a: [16, 13, 6], en: 'pelvis', polo: [1, 0, -0.3] }, Y_CODO = 5.8, AL_REC = 74;
    function recostado() {
      var P = function (L) { return { pel: [X_LADO, 11.55 + D.caderaX * Math.sin(AL_REC * RAD), 0], giro: [-90, 0, -AL_REC], col: [0, L, 0], cab: [0, 0, -L * 0.35], bi: EN_CINTURA, mi: SUELTA }; };
      return P(busca(function (L) { return resolver(P(L)).d.hom[1]; }, Y_CODO + D.brazo, 0, 80));
    }
    function enLinea(beta, S, extra) {
      var g = [-90, 0, -(90 - beta)];
      return sobre({ pel: menos(S, aplicar(baseDe(g), [-D.hombroX, D.lumbar + D.torax + D.hombroY, 0])), giro: g, bi: EN_CINTURA, mi: SUELTA }, extra || {});
    }
    function piernaAbajo(P, adelante, sube) {
      var c = resolver(P).d.cad, d = 77.6, x = -2 - (adelante || 0);
      var con = function (y) { return sobre(P, { pd: { a: [c[0] + x, y, c[2] + Math.sqrt(d * d - x * x - (c[1] - y) * (c[1] - y))], polo: [-1, 0, 0] }, td: { tob: 8 } }); };
      return con(busca(function (y) { return bajoZapa(resolver(con(y)).d, 'd'); }, -0.3, 3, 11) + (sube || 0));
    }
    function piernaArriba(P, ang) {
      var E = resolver(P), ci = E.i.cad, t = resolver(piernaAbajo(P)).d.tob, u0 = unidad(menos([t[0], t[1] + 11, t[2] + 1], ci));
      return sobre(P, { pi: { a: mas(ci, por(girar(u0, [-1, 0, 0], ang), 77.8)), polo: [-1, 0, 0] }, ti: { tob: 8 } });
    }
    function medioRodar(sg) {
      var tr = { pel: [X_LADO * 0.5 * sg, 17.4, 0], base: baseEjes([0, 0.05, -1], [-0.7 * sg, 0.72, 0]), cab: [0, 0, 2 * sg], t: { tob: 8 }, m: { tipo: 'suelta', prono: 40 } };
      var abajo = { a: [-3, 5, 16.5], en: 'torax', polo: [-0.25, -1, 0.4] }, arriba = { a: [10, 3, 16], en: 'torax', polo: [0.5, -1, 0.3] }, k = sg > 0 ? 'd' : 'i';
      tr[sg > 0 ? 'bd' : 'bi'] = sg > 0 ? abajo : reflejo(abajo); tr[sg > 0 ? 'bi' : 'bd'] = sg > 0 ? arriba : reflejo(arriba);
      var con = function (e) { return sobre(tr, { p: { e: e, z: 0, c: 2 } }); };
      return con(busca(function (e) { return bajoZapa(resolver(con(e))[k], k); }, 0.4, -6, 14));
    }
    /* darse la vuelta, del lado derecho al izquierdo: añade a «P» las posturas (vq, recostado y con el brazo de abajo ya recogido; vas, vs y
       vsa, rodando sobre la espalda; vq2) y devuelve los tramos hasta vq2. Rueda a paso constante, como en el bloque 12 */
    function darLaVuelta(P) {
      var A = recostado(), S = resolver(A).d.hom, cq = mas(S, por(unidad([-0.96, (5.85 - S[1]) / D.brazo, 0.27]), D.brazo));
      var q = sobre(A, { cab: [0, 0, -3], bd: { a: mas(cq, por(unidad([0.35, 0.8, 0.49]), D.antebrazo)), polo: menos(cq, S) }, md: { tipo: 'suelta', prono: 40 } });
      /* la mano recogida va dicha también en el mundo, tal como queda suelta (y de paso: no se apoya en nada): desde la que estaba apoyada,
         la palma y los dedos van girando poco a poco; dicha solo con el giro del antebrazo, quería dar 90° en un cuadro */
      var Mq = resolver(q).d.mano;
      q = sobre(q, { md: { tipo: 'suelta', prono: 40, palma: Mq.palma, dedos: Mq.dir, peso: 0.9 } });
      P.vq = piernaArriba(piernaAbajo(q, 0, 6), 2); P.vq2 = refleja(P.vq);
      P.vas = medioRodar(1); P.vsa = medioRodar(-1);
      P.vs = sobre(SUPINO_SUELO, { pel: [0, 11.5, 0], p: { e: EN_SUELO_PIERNA, z: 0, c: 0 }, t: { tob: 8 }, b: { a: [8, 5, 14.5], en: 'torax', polo: [0.8, -0.7, -0.5] }, m: { tipo: 'plana', prono: 70 } });
      return [['vas', 0.44, 'entra', NADA], ['vs', 0.22, 'lineal', NADA], ['vsa', 0.22, 'lineal', NADA], ['vq2', 0.44, 'sale', NADA]];
    }

    /* la plancha lateral sobre la mano con el brazo arriba: tumbado sobre el costado izquierdo, se apoya en la mano izquierda, con hombros,
       cadera y rodillas en línea recta; sube la cadera del suelo y estira la mano derecha hacia arriba; mantiene tres respiraciones profundas
       y repite sobre el otro lado.
       La mano de abajo (W) y el tobillo de abajo (T) no se mueven. Arriba (b), el cuerpo va recto del hombro a los pies y el brazo de apoyo,
       a plomo (se busca la inclinación que deja el tobillo posado: 23°). Abajo (a), la cadera está en el suelo, a una pierna de T, y el
       brazo sigue estirado pero ya no a plomo: el hombro queda a un brazo de la mano y a un tronco de la cadera (se buscan el alabeo de
       la pelvis y la altura a la que la cadera toca el suelo; el tronco se dobla de lado 24°) */
    COREO['plancha-lateral-mano-brazo-arriba'] = (function () {
      var YS = ALTO_MUN + L_BRAZO, CURVA_A = 24, Pr = {}, P = {}, n;
      var yT = resolver(piernaAbajo(recostado())).d.tob[1];
      var linea = function (x, z) { return enLinea(x, [X_LADO, YS, z]); };
      var tobDe = function (x, z) { var Q = linea(x, z); return mas(resolver(Q).d.cad, por(baseDe(Q.giro)[1], -77.7)); };
      var beta = busca(function (x) { return tobDe(x, 0)[1]; }, yT, 5, 50);
      /* el hombro, en z = ZS: el que deja la cadera, sentada, donde en el bloque 12 (a 7,5 cm por detrás del origen) */
      var ZS = -7.5 + 77.6 - tobDe(beta, 0)[2], T = tobDe(beta, ZS), W = [X_LADO, ALTO_MUN, ZS];
      var apoyo = { bd: { a: W, polo: [1, 0, 0.2] }, md: apoyada([0, 0, -1]) };
      /* sentado sobre la cadera, con ella en H (su altura, «y»): el alabeo que deja el hombro de abajo a un brazo de la mano */
      var sentado = function (y) {
        var H = [X_LADO, y, T[2] - Math.sqrt(77.7 * 77.7 - (y - T[1]) * (y - T[1]))];
        var con = function (al) {
          var g = [-90, 0, -al];
          return sobre({ pel: menos(H, resolver({ pel: [0, 0, 0], giro: g }).d.cad), giro: g, col: [0, CURVA_A, 0], cab: [0, 0, -CURVA_A * 0.35], bi: EN_CINTURA, mi: SUELTA,
            pd: { a: T, polo: [-1, 0, 0] }, td: { tob: 8 } }, apoyo);
        };
        return con(busca(function (al) { return largo(menos(resolver(con(al)).d.hom, W)); }, L_BRAZO, 5, 70));
      };
      var toca = function (Q) { var E = resolver(Q); return Math.min(troncoAPlano(E, [0, 0, 0], [0, 1, 0]), miembroAPlano(E, 'd', 'muslo', [0, 0, 0], [0, 1, 0])); };
      var a0 = sentado(busca(function (y) { return toca(sentado(y)); }, -0.9, 6, 16)), Ea = resolver(a0);      /* el muslo se hunde 0,9 cm, como en el bloque 12: se aplasta */
      var PIE_ABAJO = { punta: Ea.d.punta, arriba: Ea.d.arriba };
      Pr.a = sobre(a0, { td: PIE_ABAJO, pi: { a: [T[0] - 0.5, T[1] + 10.8, T[2] + 2.5], polo: [-1, 0.25, 0] }, ti: { tob: 8 } });
      /* arriba: en línea, con el brazo de arriba estirado hacia el techo y la palma al frente */
      var b0 = piernaArriba(sobre(linea(beta, ZS), sobre(apoyo, { pd: { a: T, polo: [-1, 0, 0] }, td: PIE_ABAJO, mi: { tipo: 'abierta', palma: [-1, 0, 0] } })), 0);
      Pr.b = estirado(b0, mas(resolver(b0).i.hom, [0, 100, 0]), 'bi', 0.3, [1, 0, 0.2]);
      var rueda = darLaVuelta(Pr);
      /* para tumbarse: baja el tronco doblando el codo (hacia los pies: los dedos miran a la cabeza), con la mano aún en su sitio (vp),
         y solo entonces la recoge (vq) y rueda */
      Pr.vp = apoyadaYLibre(piernaArriba(piernaAbajo(sobre(recostado(), { bd: { a: W, polo: [0.5, 0, 1] }, md: apoyada([0, 0, -1]) })), 0), 'd');
      /* la ficha empieza por el costado izquierdo: todo, reflejado (…2: sobre el derecho) */
      for (n in Pr) P[n] = espejo(Pr[n]);
      P.a2 = Pr.a; P.b2 = Pr.b; P.vp2 = Pr.vp;
      var KI = ['mi', 'ti', 'td'], KD = ['md', 'ti', 'td'];
      return {
        vista: [[62, 14], [18, 26]], rastro: 'pel', isometrico: 'b', clavos: KI, clavosEn: { a2: KD, b2: KD },
        posturas: P, inicio: 'a', encuadra: ['a', 'b', 'a2', 'b2', 'vs'],
        pasos: ['a', { sec: [['b', 1.7, 'empuje', KI]], desde: 'a' },
          { sec: [['b', 1.3, null, KI], ['a', 1.4, 'freno', KI], ['a', 0.2, null, KI], ['vp', 0.7, 'suave', KI], ['vq', 0.36, 'suave', NADA]].concat(rueda, [['vp2', 0.36, 'suave', NADA], ['a2', 0.7, 'suave', KD], ['a2', 0.15, null, KD], ['b2', 1.5, 'empuje', KD]]), desde: 'b', dura: 9.2 }]
      };
    })();

    /* la plancha lateral de pie contra la pared: de pie, de lado junto a una pared (queda a su izquierda), apoya en ella el antebrazo a la
       altura del hombro; separa los pies de la pared mientras carga más peso sobre el antebrazo; aprieta el abdomen y mantiene; y acerca
       los pies a la pared para volver.
       El codo (CW) y la mano no se mueven de la pared: el antebrazo, tendido en ella hacia delante. Los pies se van en dos pasos cortos
       (de 13 cm: primero el de fuera, y el otro lo sigue) y el cuerpo se va inclinando, recto de los pies a la cabeza (17°; más lejos, el
       hombro queda colgando por debajo del codo, que sigue donde se apoyó: a la altura del hombro de pie): se encajan dónde va la
       cadera y lo que se dobla la cintura para que el hombro siga a un brazo del codo, las piernas lleguen estiradas a los pies y el
       tronco siga la línea de las piernas (con los pies juntos, la pelvis se inclina la mitad que ellas).
       (29-11-2026) Y después, del otro lado (Jerome: «de un lado y después del otro»; «de espalda no se verá correctamente: cuando cambia
       de lado, cambia la cámara»): de vuelta junto a la pared baja el brazo, se da media vuelta en el sitio (por el lado de fuera: de
       cara a quien mira) y repite con el otro antebrazo. Las posturas del segundo lado son las del primero en un espejo puesto de través
       (deVuelta), y la cámara se va con él al otro extremo (vistaB): se le sigue viendo de frente y la pared pasa de un lado al otro */
    COREO['plancha-lateral-pared'] = (function () {
      var SEP = 5.3, PASO = 13, YT = 8.15, P = {}, de0 = { pel: [0, PIE - 0.3, 0], p: { suelo: [SEP, 0], abre: 0 } };
      var h = resolver(de0).i.hom, CW = [h[0] + D.brazo, h[1], h[2]], XW = CW[0] + 4.96, WW = [XW - 2.9, CW[1], CW[2] + 23.92];
      var enPared = function (Q) { return sobre(Q, { bi: { a: WW, polo: menos(CW, resolver(Q).i.hom) }, mi: apoyada([0, 0, 1], [1, 0, 0]), bd: reflejo(EN_CINTURA), md: SUELTA }); };
      /* los pies, en xi y xd (o en el aire, a yi o yd cm del suelo, de paso) */
      var ladeado = function (xi, xd, yi, yd, x0) {
        var xm = (xi + xd) / 2, aire = function (x, y) { return { a: [x, YT + y, 0.5], polo: [0, 0.15, 1] }; }, AL_AIRE = { punta: [0, -0.1, 0.995], arriba: [0, 0.995, 0.1] };
        var pies = { pi: yi ? aire(xi, yi) : { suelo: [xi, 0], abre: 0 }, pd: yd ? aire(xd, yd) : { suelo: [xd, 0], abre: 0 }, ti: AL_AIRE, td: AL_AIRE };
        var Q = function (x) {
          var th = Math.atan2(x[0] - xm, x[1] - YT) / RAD;
          return enPared(sobre({ pel: [x[0], x[1], 0], giro: [0, 0, th * 0.5], col: [0, x[2], 0], cab: [0, 0, -th * 0.35] }, pies));
        };
        var res = function (E, x) {
          var th = Math.atan2(x[0] - xm, x[1] - YT), u = menos(mezcla(E.i.hom, E.d.hom, 0.5), E.pel);
          return [largo(menos(E.i.hom, CW)) - D.brazo, Math.max(yi ? 0 : largo(menos(E.i.cad, [xi, YT, 0])), yd ? 0 : largo(menos(E.d.cad, [xd, YT, 0]))) - L_PIERNA, (Math.atan2(u[0], u[1]) - th) * 40];
        };
        return encaja(Q, x0 || [0, PIE - 0.3, 0], res);
      };
      var ida = [], xi = SEP, xd = -SEP, x = null, k, q;
      var pon = function (n, r) { P[n] = r[0]; x = r[1]; ida.push(n); };
      P.d0 = sobre(de0, { b: aLosLados(9), m: SUELTA });
      P.dm = sobre(de0, { bi: { a: [h[0] + 14, h[1] - 12, h[2] + 22], polo: [1, -0.5, -0.2] }, mi: { tipo: 'abierta', palma: [1, 0, 0], dedos: [0, 0.3, 1], peso: 0.6 }, bd: aLosLados(9), md: SUELTA });
      q = ladeado(xi, xd, 0, 0); P.de = q[0]; x = q[1];
      for (k = 1; k <= 2; k++) {
        pon('r' + k + 'm', ladeado(xi, xd - PASO / 2, 0, 6, x)); xd -= PASO; pon('r' + k, ladeado(xi, xd, 0, 0, x));
        pon('l' + k + 'm', ladeado(xi - PASO / 2, xd, 6, 0, x)); xi -= PASO; pon('l' + k, ladeado(xi, xd, 0, 0, x));
      }
      P.b = sobre(P.l2, {});
      var K = ['mi', 'ti', 'td'], T2s = ['ti', 'td'], KB = ['md', 'ti', 'td'], n;
      var tramos = function (lista, k) { return lista.map(function (n, i) { return [n, i % 2 ? 0.34 : 0.3, i % 2 ? 'sale' : 'entra', k]; }); };
      var vuelta = ida.slice(0, -1).reverse().concat(['de']);
      /* las del otro lado llevan una B detrás; el último paso lateral llega a la que se mantiene (bB), que así se mantiene de verdad: de bB a bB */
      var idaB = ida.map(function (n, i) { return i === ida.length - 1 ? 'bB' : n + 'B'; }), vueltaB = vuelta.map(function (n) { return n + 'B'; });
      /* el otro lado: cada postura, de vuelta; y la media vuelta, por −X (de cara a la cámara), en tres giros de 60° con los tobillos
         clavados a su camino, como la del motor (mediaVuelta), que va por +X */
      /* (nota 129) la cámara cambia de lado repartida por los tres giros de la media vuelta y por el tramo siguiente, en el que sube el
         brazo hacia la pared (2,1 s; cada peso, por el tiempo: 0,5, 0,4, 0,5 y 0,7 s): con v1 a 0,12, v2 a 0,55 y todo lo demás ya del
         otro lado barría 153° en 1,6 s, con puntas de 199°/s. Sigue yendo por detrás de su giro, para que se le vea girar */
      var clavosEn = { d0: T2s, dm: T2s, v1: T2s, v2: T2s, d0B: T2s, dmB: T2s }, ladoB = { v1: 0.238, v2: 0.429 };
      Object.keys(P).forEach(function (n) { P[n + 'B'] = deVuelta(P[n]); ladoB[n + 'B'] = 1; if (!clavosEn[n + 'B']) clavosEn[n + 'B'] = KB; });
      ladoB.d0B = 0.667;
      P.v1 = rotada(P.d0, -60); P.v2 = rotada(P.d0, -120);
      return {
        vista: [[-12, 10], [-52, 12]], vistaB: [[-168, 10], [-128, 12]], ladoB: ladoB,
        isometrico: 'b', aguanta: ['bB'], clavos: K, clavosEn: clavosEn,
        material: [['pared', { x: XW, z: 6, normal: [-1, 0, 0], ancho: 150 }]],
        posturas: P, inicio: 'd0', encuadra: ['de', 'b'], encuadraB: ['deB', 'bB'],
        pasos: [{ sec: [['d0', 0.7, null, T2s], ['dm', 0.7, 'entra', T2s], ['de', 0.7, 'sale', T2s]], desde: 'd0' },
                { sec: [['de', 0.5, null, K]].concat(tramos(ida, K)), desde: 'de' },
                'b',
                /* vuelve; baja el brazo, media vuelta y el otro antebrazo a la pared; separa los pies, mantiene y vuelve */
                { sec: [['b', 0.6, null, K]].concat(tramos(vuelta, K),
                    [['dm', 0.6, 'entra', T2s], ['d0', 0.6, 'sale', T2s], ['v1', 0.5, 'entra', T2s], ['v2', 0.4, 'lineal', T2s], ['d0B', 0.5, 'sale', T2s],
                     ['dmB', 0.7, 'entra', T2s], ['deB', 0.7, 'sale', T2s], ['deB', 0.3, null, KB]],
                    tramos(idaB, KB), [['bB', 2.4, null, KB]], tramos(vueltaB, KB)), desde: 'b', dura: 15.4 }]
      };
    })();

    /* ══════════════════════════════ BOCA ARRIBA ══════════════════════════════
       En el suelo, con la cabeza hacia −Z (SUPINO_SUELO: la cadera, en z = 20, y los hombros, en z = −23,5). Los brazos, en el suelo: junto
       al cuerpo (AL_LADO), separados de él unos 45° (A_45) o en cruz (EN_CRUZ), con las palmas abajo; las piernas, tendidas o con los pies
       apoyados */
    var S_SUP = resolver(SUPINO_SUELO).i.hom, TENDIDAS = { e: EN_SUELO_PIERNA, z: 0, c: 0 }, PIES_APOYADOS = { suelo: [11, 60], abre: 4, polo: [0.1, 1, 0.2] };
    var AL_LADO = { b: { a: [26, ALTO_MUN, 18], polo: [1, -0.3, 0] }, m: EN_SUELO };
    var A_45 = { b: { a: [S_SUP[0] + L_BRAZO * 0.7, ALTO_MUN, S_SUP[2] + L_BRAZO * 0.7], polo: [1, -0.3, -0.5] }, m: apoyada([0.7, 0, 0.7]) };
    /* (nota 173) el codo dobla hacia la cabeza y descansa en el suelo (antes, hacia los pies y a la altura del hombro): con la palma
       en el suelo, hacia los pies el antebrazo tendría que girar de 131° a 175° (pruebas/muneca.js: «el codo dobla al revés de como
       mira la palma», nota 143; la ficha 409 de la auditoría V13); hacia la cabeza, queda dentro de lo que gira un antebrazo. El
       polo, un pelo hacia arriba: quieto, el codo queda a 8 cm del suelo, y cuando el hombro de ese lado baja al rodar la pelvis,
       a no menos de 4: más bajo, el brazo se hundía en el suelo. Y la mano sigue al antebrazo (los dedos, 20° hacia los pies; antes,
       derechos hacia fuera): la muñeca quedaba ladeada hasta 24° */
    var EN_CRUZ = { b: { a: [S_SUP[0] + L_BRAZO - 3, ALTO_MUN, S_SUP[2]], polo: [0, 0.15, -1] }, m: apoyada([0.94, 0, 0.34]) };      /* con el codo un pelo doblado: da para seguir en su sitio si el hombro se mueve */

    /* el giro de piernas flexionadas en el aire: boca arriba, con los brazos en cruz y las palmas en el suelo, levanta las piernas con cadera y
       rodillas en ángulo recto, juntas; las gira hacia la izquierda, bajándolas hacia el suelo, sin despegar la parte alta de la espalda ni
       los brazos; vuelve al centro y repite hacia la derecha. Como la rotación de rodillas del bloque 12, con los pies en el aire: la
       pelvis rueda sobre la cadera de ese lado (62°) y la columna gira lo mismo al revés (se busca): el pecho sigue mirando al techo y
       los hombros, en el suelo; las piernas van con la pelvis, sin cambiar de forma.
       (25-12-2026, nota 160) La pelvis, al rodar, se va 6 cm hacia ese lado, y el tronco entero se iba con ella: el hombro de ese lado
       se arrimaba a su mano y el otro se le escapaba a la suya (a 54 cm, con un brazo de 51): esa mano resbalaba 3,4 cm y el codo
       llegaba a recto de golpe (84 cm/s de tirón junto al tope, en cada giro). Ahora la columna se inclina de lado lo que hace falta
       (12°) para que ningún hombro se aparte de su mano (de lado, menos de 1 cm; a lo largo del cuerpo, hasta 5, que al brazo no le
       cambia el largo): las manos no resbalan y el codo no llega a recto. «Sin despegar la parte alta de la espalda ni los brazos» */
    COREO['giro-piernas-flexionadas-tumbado'] = (function () {
      var piernas = { p: { e: 90, z: -4, c: 90 }, t: { tob: 0 } };
      var a = sobre(SUPINO_SUELO, sobre(EN_CRUZ, piernas)), y0 = resolver(a).i.hom[1];
      var girado = function (f) {
        var rho = 62 * f, sr = Math.sin(rho * RAD), cr = Math.cos(rho * RAD);
        var G = function (tau) {
          var Q = function (tw) { return sobre(EN_CRUZ, sobre(piernas, { pel: [6 * f, 11.5 - 0.9 * f + D.caderaX * sr, 20], base: baseEjes([0, -Math.sin(tau * RAD), -Math.cos(tau * RAD)], [sr, cr, 0]), col: [0, -12 * f, tw], cab: [tau * 1.3, 0, 0] })); };
          return Q(busca(function (tw) { return aplicar(resolver(Q(tw)).Bt, [0, 0, 1])[0]; }, 0, -89, 89));
        };
        return G(busca(function (tau) { var E = resolver(G(tau)); return (E.i.hom[1] + E.d.hom[1]) / 2; }, y0, 0, 25));
      };
      var t = sobre(SUPINO_SUELO, sobre(EN_CRUZ, { p: TENDIDAS, t: { tob: 8 } })), m = girado(0.5), b = girado(1);
      return {
        vista: [[40, 24], [-28, 36]], rastro: 'rodillas', esfuerzo: [0, 1, 3, 4, 6, 7, 9, 10], clavos: M2,
        posturas: { t: t, a: a, m: m, b: b, m2: espejo(m), b2: espejo(b) }, inicio: 'b', encuadra: ['t', 'a', 'b', 'b2'],
        rep: [['m', 0.65, 'entra'], ['a', 0.6, 'sale'], ['a', 0.15], ['m2', 0.6, 'entra'], ['b2', 0.75, 'sale'], ['b2', 0.45],
              ['m2', 0.65, 'entra'], ['a', 0.6, 'sale'], ['a', 0.15], ['m', 0.6, 'entra'], ['b', 0.75, 'sale'], ['b', 0.45]],
        pasos: [{ sec: [['t', 0.8], ['a', 1.5, 'suave']], desde: 't' }, { sec: [['m', 0.8, 'entra'], ['b', 0.9, 'sale']], desde: 'a' }, { rep: 1.4 }]
      };
    })();

    /* ── los V-up ── Sentado sobre los glúteos, con el tronco y las piernas en el aire: la pelvis rueda hacia atrás sobre el suelo (queda a 12 cm
       de él) y el tronco sube a «alfa» grados de la horizontal; los brazos, a los lados y bajos, sin tocar el suelo, hacen de balancín */
    function enUve(alfa, extra) {
      var Q = sobre({ pel: [0, 12, 20], giro: [0, -(90 - alfa), 0], m: { tipo: 'abierta', palma: [0, -1, 0] } }, extra || {}), h = resolver(Q).i.hom;
      /* la mano queda a un palmo largo del suelo (a menos de 6 cm parecería que se apoya sin llegar) */
      return sobre(Q, { b: { a: mas(h, por(unidad([0.5, -(h[1] - 22) / (L_BRAZO - 1), 0.8]), L_BRAZO - 1)), polo: [1, 0.2, -0.6] } });
    }
    /* con las rodillas dobladas: boca arriba, con los brazos en el suelo, separados del cuerpo unos 45°, las rodillas dobladas y los pies
       apoyados; eleva a la vez las piernas, con las rodillas dobladas, y el tronco, acercando las rodillas al pecho y usando los brazos
       para equilibrarse; y vuelve con control a apoyar los pies, sin dejar caer las piernas */
    COREO['v-up-rodillas-flexionadas'] = (function () {
      var a = sobre(SUPINO_SUELO, sobre(A_45, { p: PIES_APOYADOS }));
      var m = enUve(22, { col: [22, 0, 0], cab: [6, 0, 0], p: { e: 84, z: 0, c: 104 }, t: { tob: 6 } });
      var b = enUve(44, { col: [24, 0, 0], cab: [2, 0, 0], p: { e: 124, z: 0, c: 112 }, t: { tob: 6 } });
      return {
        vista: [[60, 16], [-22, 30]], rastro: 'rodillas', esfuerzo: [0, 1],
        posturas: { a: a, m: m, b: b }, inicio: 'a', encuadra: ['a', 'b'],
        rep: [['m', 0.6, 'entra'], ['b', 0.6, 'sale'], ['b', 0.5], ['m', 0.8, 'entra'], ['a', 0.9, 'sale'], ['a', 0.45]],
        pasos: ['a', { sec: [['m', 0.65, 'entra'], ['b', 0.65, 'sale']], desde: 'a' }, { rep: 1.2 }]
      };
    })();
    /* el V-up: boca arriba, con los brazos en el suelo, separados unos 45°, las rodillas dobladas en ángulo recto y la cabeza un poco
       despegada del suelo; eleva a la vez las piernas y el tronco hasta formar una V, con las rodillas estiradas, usando los brazos para
       equilibrarse y con la cabeza alineada con el tronco; y vuelve con control a la posición inicial, sin dejar caer las piernas.
       De partida, los pies en el suelo y las rodillas a 90° (el muslo, a 38° del suelo: se busca dónde pisa el pie) */
    COREO['v-up'] = (function () {
      var pies = function (z) { return { suelo: [11, z], abre: 4, polo: [0.1, 1, 0.2] }; }, con = function (z) { return sobre(SUPINO_SUELO, sobre(A_45, { cab: [14, 0, 0], p: pies(z) })); };
      var a = con(busca(function (z) { var L = resolver(con(z)).i; return punto(L.qu, L.ql); }, 0, 62, 92));
      var m = enUve(22, { col: [14, 0, 0], cab: [8, 0, 0], p: { e: 74, z: 0, c: 50 }, t: { tob: 10 } });
      var b = enUve(46, { col: [8, 0, 0], p: { e: 88, z: 0, c: 0 }, t: { tob: 14 } });
      return {
        vista: [[60, 16], [-22, 30]], rastro: 'pies', esfuerzo: [0, 1],
        posturas: { a: a, m: m, b: b }, inicio: 'a', encuadra: ['a', 'b'],
        rep: [['m', 0.6, 'entra'], ['b', 0.65, 'sale'], ['b', 0.5], ['m', 0.85, 'entra'], ['a', 0.95, 'sale'], ['a', 0.45]],
        pasos: ['a', { sec: [['m', 0.65, 'entra'], ['b', 0.7, 'sale']], desde: 'a' }, { rep: 1.25 }]
      };
    })();

    /* el remero tumbado: boca arriba, con las piernas estiradas y juntas, los brazos estirados por encima de la cabeza con las palmas hacia
       dentro y la cabeza un poco despegada del suelo; se incorpora doblando cadera y rodillas mientras lleva los brazos al frente,
       paralelos al suelo, hasta quedar sentado con los pies apoyados y las rodillas entre los brazos; y deshace el movimiento.
       Los pies vienen hacia los glúteos a ras de suelo (los tobillos van clavados a su camino). A medio camino el tobillo va 6 cm más alto:
       la zapatilla pasa de tener la punta hacia el techo a pisar de plano girando sobre el talón, que sobresale por detrás del tobillo,
       y con el tobillo a la misma altura el talón se hundía 2 cm en el suelo */
    COREO['remero-tumbado'] = (function () {
      var XP = 5.4, L = L_BRAZO - 0.3, DENTRO = { tipo: 'plana', palma: [-1, 0, 0] }, Y_MANO = 11;      /* con las palmas hacia dentro, el pulgar queda hacia el suelo: las muñecas, a 11 cm de él (los brazos, un poco despegados, como la cabeza) */
      var a0 = sobre(SUPINO_SUELO, { cab: [14, 0, 0], p: { a: [XP, 8.4, 20 + Math.sqrt(L_PIERNA * L_PIERNA - 3.1 * 3.1 - (D.caderaX - XP) * (D.caderaX - XP))], polo: [0, 1, 0] }, t: { punta: [0, 1, 0], arriba: [0, 0, -1] } });
      var a = sobre(a0, { b: { a: [S_SUP[0] + 2, Y_MANO, S_SUP[2] - Math.sqrt(L * L - 4 - (S_SUP[1] - Y_MANO) * (S_SUP[1] - Y_MANO))], polo: [0.5, 0.3, 1] }, m: DENTRO });
      /* sentado: el tronco, un poco echado hacia delante; los pies, de plano, y los brazos, al frente por fuera de las rodillas */
      var sentado = function (g, col, zp, talon, extra) { return sobre({ pel: [0, 11.8, 20], giro: [0, g, 0], col: [col, 0, 0], p: { suelo: [XP + 1.2, zp], abre: 2, talon: talon || 0, polo: [0.05, 1, 0.2] } }, extra || {}); };
      var alFrente = function (Q, sube) { var h = resolver(Q).i.hom; return sobre(Q, { b: { a: [h[0] + 3, h[1] + (sube || 0), h[2] + Math.sqrt(L * L - 9 - (sube || 0) * (sube || 0))], polo: [1, -0.5, -0.2] }, m: { tipo: 'plana', palma: [-1, 0, 0] } }); };
      var b = alFrente(sentado(6, 16, 20 + 47, 0, { cab: [-8, 0, 0] }));
      /* a medio camino: el tronco, a 45°, redondo; las rodillas, a medio doblar; los brazos, hacia arriba y adelante */
      var m0 = sobre({ pel: [0, 11.8, 20], giro: [0, -46, 0], col: [30, 0, 0], cab: [6, 0, 0] }, {}), Em = resolver(m0);
      var m = sobre(m0, { p: { a: [XP + 0.6, 14.5, 20 + 74], polo: [0, 1, 0.1] }, t: { punta: [0, 0.8, 0.6], arriba: [0, 0.6, -0.8] },
        b: { a: mas(Em.i.hom, por(unidad([0.05, 0.75, 0.66]), L)), polo: [1, -0.3, -0.5] }, m: { tipo: 'plana', palma: [-1, 0, 0] } });
      return {
        vista: [[62, 14], [22, 28]], rastro: 'manos', esfuerzo: [0, 1], clavos: T2,
        posturas: { a: a, m: m, b: b }, inicio: 'a', encuadra: ['a', 'b'],
        rep: [['m', 0.75, 'entra'], ['b', 0.75, 'sale'], ['b', 0.45], ['m', 0.85, 'entra'], ['a', 0.9, 'sale'], ['a', 0.45]],
        pasos: ['a', { sec: [['m', 0.8, 'entra'], ['b', 0.8, 'sale']], desde: 'a' }, { sec: [['b', 0.5], ['m', 0.9, 'entra'], ['a', 0.95, 'sale']], desde: 'b' }]
      };
    })();

    /* el crunch isométrico con los pies en la pared: boca arriba junto a una pared, apoya en ella los pies, con rodillas y caderas en ángulo
       recto; cruza los brazos sobre el pecho, aprieta el abdomen y despega del suelo la cabeza y los hombros; mantiene tres respiraciones
       profundas y vuelve a bajar */
    COREO['crunch-isometrico-pies-pared'] = (function () {
      var EN_PARED = { p: { e: 90, z: 0, c: 90 }, t: { punta: [0, 1, 0], arriba: [0, 0, -1] } };
      var a = sobre(SUPINO_SUELO, sobre(AL_LADO, EN_PARED)), ZW = -zapaAPlano(resolver(a).i, 'i', [0, 0, 0], [0, 0, -1]) - 0.2;
      var x = cruzadosEnPecho(sobre(SUPINO_SUELO, EN_PARED)), c = sobre(x, { col: [32, 0, 0], cab: [10, 0, 0] });
      return {
        vista: [[100, 14], [136, 28]], isometrico: 'c', clavos: T2, clavosEn: { a: K4 },      /* de lado y desde detrás de la cabeza: desde los pies la pared se vería por detrás, y de ella solo se pinta el canto */
        material: [['pared', { z: ZW, normal: [0, 0, -1], ancho: 130 }]],
        /* l: los antebrazos se levantan sobre los codos antes de ir al pecho (de un tirón, el antebrazo cortaba el suelo) */
        posturas: { a: a, l: sobre(a, { b: { a: [25, 28, 6], polo: [0.2, -0.25, 1] }, m: CRUZ_SUELTA }), m: cruzandoEnPecho(sobre(SUPINO_SUELO, EN_PARED)), m1: cruzandoEnPecho(sobre(SUPINO_SUELO, EN_PARED), 1), x: x, c: c }, inicio: 'a', encuadra: ['a', 'c'],
        pasos: ['a', { sec: [['l', 0.5, 'entra'], ['m', 0.45, 'lineal'], ['m1', 0.4, 'lineal'], ['x', 0.5, 'sale'], ['x', 0.2], ['c', 1.3, 'empuje']], desde: 'a' },
                { sec: [['c', 3.2], ['x', 1.5, 'freno']], desde: 'c', dura: 5.2 }]
      };
    })();

    /* ── las presiones de mano contra rodilla (isométricas) ── Boca arriba, con las rodillas dobladas y los pies apoyados (TUMBADO: las manos,
       en el suelo junto al cuerpo; dichas también como manos sueltas, para que al levantarse no se den la vuelta). Una pierna sube hasta
       que la cadera y la rodilla quedan en ángulo recto, y una mano se apoya en esa rodilla: no se mueve nada más */
    var TUMBADO = apoyadaYLibre(apoyadaYLibre(sobre(SUPINO_SUELO, sobre(AL_LADO, { p: PIES_APOYADOS })), 'i'), 'd');
    function piernaA90(P, k, e, z) { var c = {}; c['p' + k] = { e: e == null ? 90 : e, z: z || 0, c: 90 }; c['t' + k] = { tob: 0 }; return sobre(P, c); }
    /* la mano «km» en la rodilla «kp» de la postura P: la palma, sobre la piel de la rodilla, en el punto que mira hacia «n» desde su centro;
       los dedos siguen al brazo, que llega desde su hombro (el codo, hacia fuera y abajo) */
    function manoEnRodilla(P, km, kp, n) {
      var E = resolver(P), K = E[kp].rod, S = E[km].hom, nn = unidad(n), C = mas(K, por(nn, 6.4)), dir = unidad(sinParte(menos(C, S), nn)), c = {}, m = {};
      c['b' + km] = { a: mas(C, mas(por(nn, 1.6), por(dir, -D.mano))), polo: [km === 'i' ? 1 : -1, -0.5, -0.3] };
      var Q = sobre(P, c);
      m['m' + km] = manoHacia(Q, km, dir, por(nn, -1), 'plana');
      return sobre(Q, m);
    }
    /* lo que hay que doblar la cadera (cerca del ángulo recto) para que el brazo «km» llegue estirado a esa rodilla: pose(e) da la postura */
    function conBrazoEstirado(pose, km) {
      return pose(busca(function (e) { var Q = pose(e); return largo(menos(resolver(Q)[km].hom, Q['b' + km].a)); }, L_BRAZO - 0.4, 78, 122));
    }
    var ENCIMA = [0, 0.75, -0.66], K_TODO = ['mi', 'md', 'ti', 'td'];
    function coreoPrension(P, pasos, extra) {
      return sobre({ vista: [[58, 20], [-24, 34]], isometrico: 'b', clavos: NADA, clavosEn: { a: K_TODO }, posturas: P, inicio: 'a', encuadra: ['a', 'b'], pasos: pasos }, extra || {});
    }
    /* la mano va a la rodilla (y vuelve de ella) dando un rodeo por fuera y por arriba (h: «por», la muñeca de paso): en línea recta desde el
       suelo atravesaba el muslo. sube(): los tramos de la pierna y la mano que suben, desde «a»; cambioDeLado(): mantiene, baja, y sube las
       del otro lado. K1 y K2: lo clavado con un lado arriba y con el otro; m1 y m2: la mano que sube en cada uno */
    function dePaso(l, b, km, por) { var c = {}; c['b' + km] = { a: por, polo: [km === 'i' ? 1 : -1, -0.4, -0.4] }; c['m' + km] = b['m' + km]; return sobre(l, c); }
    function sube(s, K, m, t) { return [['l' + s, t || 0.9, 'suave', K.concat([m])], ['h' + s, 0.5, 'entra', K], ['b' + s, 0.5, 'sale', K]]; }
    function cambioDeLado(K1, K2, m1, m2) {
      return [['b', 2.5, null, K1], ['h', 0.45, 'entra', K1], ['l', 0.45, 'sale', K1], ['a', 0.8, 'suave', K_TODO], ['a', 0.2, null, K_TODO]].concat(sube('2', K2, m2), [['b2', 1.2, null, K2]]);
    }

    /* a una pierna: boca arriba, con las rodillas dobladas y la espalda neutra; levanta una pierna hasta que cadera y rodilla forman ángulos
       rectos y apoya encima de esa rodilla la mano del mismo lado; empuja la rodilla con la mano y la mano con la rodilla, con el brazo
       estirado; mantiene tres respiraciones profundas y cambia de lado. Para que el brazo llegue estirado, la cadera se dobla unos grados
       más que el ángulo recto (se busca) */
    COREO['prensa-abdominal-una-pierna'] = (function () {
      var b = conBrazoEstirado(function (e) { return manoEnRodilla(piernaA90(TUMBADO, 'i', e), 'i', 'i', ENCIMA); }, 'i');
      var l = sobre(TUMBADO, { pi: b.pi, ti: b.ti }), h = dePaso(l, b, 'i', [28, 47, 2]), KI = ['md', 'td'], KD = ['mi', 'ti'];
      var P = { a: TUMBADO, l: l, h: h, b: b, l2: refleja(l), h2: refleja(h), b2: refleja(b) };
      return coreoPrension(P, ['a', { sec: sube('', KI, 'mi'), desde: 'a' }, { sec: cambioDeLado(KI, KD, 'mi', 'md'), desde: 'b', dura: 8.3 }]);
    })();
    /* por fuera de la rodilla: boca arriba, levanta una pierna con cadera y rodilla en ángulo recto; apoya la mano del mismo lado en el exterior
       de la rodilla y la empuja hacia dentro mientras la rodilla hace fuerza hacia fuera, sin moverse; mantiene tres respiraciones profundas
       y cambia de lado */
    COREO['prensa-abdominal-rodilla-hacia-fuera'] = (function () {
      var l = piernaA90(TUMBADO, 'i'), b = manoEnRodilla(l, 'i', 'i', [1, 0.1, -0.3]), h = dePaso(l, b, 'i', [34, 34, 6]), KI = ['md', 'td'], KD = ['mi', 'ti'];
      var P = { a: TUMBADO, l: l, h: h, b: b, l2: refleja(l), h2: refleja(h), b2: refleja(b) };
      return coreoPrension(P, [{ sec: [['a', 0.9, null, K_TODO], ['l', 1.1, 'suave', KI.concat(['mi'])]], desde: 'a' }, { sec: [['h', 0.55, 'entra', KI], ['b', 0.55, 'sale', KI]], desde: 'l' },
        { sec: cambioDeLado(KI, KD, 'mi', 'md'), desde: 'b', dura: 8.3 }], { encuadra: ['a', 'b', 'l'] });
    })();
    /* cruzada: boca arriba; levanta la pierna izquierda con cadera y rodilla en ángulo recto y apoya la mano derecha en esa rodilla; empuja la
       rodilla con la mano mientras tira de la rodilla hacia la mano, cruzando el centro del cuerpo; mantiene tres respiraciones profundas
       y cambia de lado. La rodilla se arrima un poco al centro, y la cadera se dobla lo justo para que la mano contraria llegue */
    COREO['prensa-abdominal-cruzada'] = (function () {
      var b = conBrazoEstirado(function (e) { return manoEnRodilla(piernaA90(TUMBADO, 'i', e, -9), 'd', 'i', [-0.55, 0.65, -0.52]); }, 'd');
      var l = sobre(TUMBADO, { pi: b.pi, ti: b.ti }), h = dePaso(l, b, 'd', [-20, 40, -6]), KI = ['mi', 'td'], KD = ['md', 'ti'];
      var P = { a: TUMBADO, l: l, h: h, b: b, l2: refleja(l), h2: refleja(h), b2: refleja(b) };
      return coreoPrension(P, ['a', { sec: sube('', KI, 'md'), desde: 'a' }, { sec: cambioDeLado(KI, KD, 'md', 'mi'), desde: 'b', dura: 8.3 }]);
    })();
    /* a dos piernas: boca arriba; levanta las piernas de una en una hasta que caderas y rodillas forman ángulos rectos y apoya las manos sobre
       las rodillas; empuja las rodillas con las manos mientras tira de ellas hacia las manos, con los brazos estirados; y mantiene tres
       respiraciones profundas */
    COREO['prensa-abdominal-dos-piernas'] = (function () {
      var bi = conBrazoEstirado(function (e) { return manoEnRodilla(piernaA90(TUMBADO, 'i', e), 'i', 'i', ENCIMA); }, 'i');
      var l1 = sobre(TUMBADO, { pi: bi.pi, ti: bi.ti }), l2 = sobre(l1, { pd: reflejo(bi.pi), td: bi.ti });
      var b = sobre(l2, { bi: bi.bi, mi: bi.mi, bd: reflejo(bi.bi), md: reflejo(bi.mi) });
      return coreoPrension({ a: TUMBADO, l1: l1, l2: l2, b0: b, b: sobre(b, {}) },
        ['a', { sec: [['l1', 0.9, 'suave', ['mi', 'md', 'td']], ['l2', 0.9, 'suave', M2], ['l2', 0.15, null, M2], ['b0', 0.95, 'suave']], desde: 'a' }, 'b']);
    })();

    /* ══════════════════════════════ SENTADO, RECLINADO SOBRE LAS MANOS ══════════════════════════════
       Sentado en el suelo (la cadera, a 11,8 cm), con el tronco echado hacia atrás y las manos apoyadas detrás de los hombros (W), con las
       palmas abajo y los brazos estirados. girado(f, piernas): la pelvis rueda «f» de lo que rueda (28°) sobre el glúteo izquierdo, girando
       sobre la línea del tronco, y la columna gira lo mismo al revés (se busca): los hombros siguen de frente; el tronco se reclina lo que
       haga falta (se busca) para que el brazo que más pide llegue estirado a su mano */
    var YS = 11.8, W_REC = [23, ALTO_MUN, -52], W_REC_D = [-23, ALTO_MUN, -52];
    function reclinado(f, piernas) {
      var rho = 28 * f;
      var G = function (tau) {
        var up = [0, Math.cos(tau * RAD), -Math.sin(tau * RAD)], fr = girar([0, Math.sin(tau * RAD), Math.cos(tau * RAD)], up, rho);
        if (fr[0] * f < 0) fr = girar([0, Math.sin(tau * RAD), Math.cos(tau * RAD)], up, -rho);
        var Q = function (tw) {
          return sobre(piernas, { pel: [2.5 * f, YS + 1.2 * Math.abs(f), 0], base: baseEjes(up, fr), col: [10, 0, tw], cab: [-tau * 0.55, 0, 0],
            b: { a: W_REC, polo: [0.4, 0.1, -1] }, m: apoyada([0.5, 0, 0.87]) });
        };
        return f ? Q(busca(function (tw) { return aplicar(resolver(Q(tw)).Bt, [0, 0, 1])[0]; }, 0, -70, 70)) : Q(0);
      };
      return G(busca(function (tau) { var E = resolver(G(tau)); return Math.max(largo(menos(E.i.hom, W_REC)), largo(menos(E.d.hom, W_REC_D))); }, L_BRAZO - 0.35, 12, 70));
    }
    /* las piernas, recogidas: las rodillas, hacia el hombro del lado al que se gira (sg = 1, el izquierdo) */
    function recogidas(sg) { return { pi: { e: 146, z: 9 * sg, c: 128 }, pd: { e: 146, z: -9 * sg, c: 128 }, t: { tob: 10 } }; }      /* los muslos, a 34° de la línea del tronco */
    function coreoRecogida(a, m, extra) {
      var b = reclinado(1, recogidas(1)), P = { a: a, m: m, b: b, m2: espejo(m), b2: espejo(b) };
      return sobre({
        vista: [[52, 16], [-30, 28]], rastro: 'rodillas', esfuerzo: [0, 1, 6, 7], clavos: M2,
        posturas: P, inicio: 'b', encuadra: ['a', 'b', 'b2'],
        rep: [['m', 0.55, 'entra'], ['a', 0.6, 'sale'], ['a', 0.25], ['m2', 0.6, 'entra'], ['b2', 0.6, 'sale'], ['b2', 0.45],
              ['m2', 0.55, 'entra'], ['a', 0.6, 'sale'], ['a', 0.25], ['m', 0.6, 'entra'], ['b', 0.6, 'sale'], ['b', 0.45]],
        pasos: ['a', { sec: [['m', 0.7, 'entra'], ['b', 0.7, 'sale']], desde: 'a' }, { rep: 1.15 }]
      }, extra || {});
    }
    /* la recogida de piernas con giro, sentado: reclinado hacia atrás, apoyado en las manos detrás de los hombros con las palmas abajo, con las
       piernas estiradas, juntas y algo despegadas del suelo; sube las piernas girando sobre el glúteo izquierdo y lleva las rodillas hacia
       el hombro izquierdo; vuelve a estirar las piernas sin apoyar los pies y repite hacia el lado derecho */
    COREO['recogida-piernas-con-giro'] = (function () {
      var a = reclinado(0, { p: { a: [5.3, 17, Math.sqrt(L_PIERNA * L_PIERNA - 5.2 * 5.2 - 4.7 * 4.7) - 0.3], polo: [0, 1, 0] }, t: { tob: 14 } });      /* los tobillos, a un palmo del suelo */
      /* a medio camino: las rodillas, a medio doblar, y la pelvis, a medio rodar */
      var m = reclinado(0.5, { pi: { e: 102, z: 3, c: 78 }, pd: { e: 102, z: -7, c: 78 }, t: { tob: 12 } });
      return coreoRecogida(a, m);
    })();
    /* desde pies apoyados: reclinado, apoyado en las manos detrás de los hombros, con las rodillas dobladas y los pies en el suelo; levanta las
       piernas girando sobre el glúteo izquierdo y lleva las rodillas hacia el hombro izquierdo, sin perder el control de las rodillas
       dobladas ni del tronco; vuelve a la posición inicial y repite hacia la derecha */
    COREO['recogida-piernas-giro-pies-apoyados'] = (function () {
      var a = reclinado(0, { p: { suelo: [9, 50], abre: 3, polo: [0, 1, 0.15] } });
      var m = reclinado(0.5, { pi: { e: 122, z: 3, c: 114 }, pd: { e: 122, z: -7, c: 114 }, t: { tob: 8 } });
      return coreoRecogida(a, m, { clavosEn: { a: K4 } });
    })();

    /* ══════════════════════════════ DE PIE ══════════════════════════════ */
    /* de pie, con los brazos colgando: las palmas van dichas, hacia dentro (sin decir, con el brazo casi estirado la mano gira de golpe) */
    var SUELTO = { b: aLosLados(8), mi: { tipo: 'suelta', palma: [-1, 0, 0] }, md: { tipo: 'suelta', palma: [1, 0, 0] } };

    /* la elevación lenta de rodilla de pie, sin apoyo: de pie, con los pies separados a la anchura de la cadera y la mirada al frente; sube
       despacio una rodilla tan alto como puede, sin dejar de mirar al frente; la baja poco a poco y repite con la otra pierna.
       Sobre una pierna la cadera se va hacia ese pie (4 cm) y no se ladea; el pie se despega por el talón (k) y se posa por la punta */
    COREO['elevacion-rodilla-de-pie'] = (function () {
      var PIES_C = { suelo: [10, 0], abre: 5 }, apoyo = { suelo: [-10, 0], abre: 5 }, P = {};
      P.de = sobre({ pel: [0, PIE - 0.3, 0], p: PIES_C }, SUELTO);
      P.k = sobre({ pel: [-2.4, PIE - 0.4, 0.3], pd: apoyo, pi: { suelo: [10, 0], abre: 5, talon: 40 } }, SUELTO);
      P.u = sobre({ pel: [-4.2, PIE - 0.5, 0.8], pd: apoyo, pi: { e: 106, z: 2, c: 108 }, ti: { tob: 12 } }, SUELTO);
      P.k2 = refleja(P.k); P.u2 = refleja(P.u);
      var KD = ['td'], KI = ['ti'];
      return {
        vista: [[-56, 10], [-14, 12]], rastro: 'ri', esfuerzo: [11, 5], clavos: T2, clavosEn: { u: KD, u2: KI },
        posturas: P, inicio: 'u', encuadra: ['de', 'u'],
        rep: [['u', 0.5, null, KD], ['k', 1.8, 'freno', KD], ['de', 0.4, 'sale'], ['de', 0.3], ['k2', 0.4, 'entra'], ['u2', 1.8, 'suave', KI],
              ['u2', 0.5, null, KI], ['k2', 1.8, 'freno', KI], ['de', 0.4, 'sale'], ['de', 0.3], ['k', 0.4, 'entra'], ['u', 1.8, 'suave', KD]],
        pasos: ['de', { sec: [['k', 0.45, 'entra'], ['u', 1.9, 'suave', KD]], desde: 'de' }, 'rep']
      };
    })();

    /* el leñador sin peso: de pie, con los brazos al frente, las palmas juntas y la cadera mirando hacia delante; con los brazos estirados
       gira la parte alta del cuerpo y lleva los brazos hacia abajo, hacia un lado (el izquierdo); después los sube en diagonal hasta arriba,
       hacia el lado contrario, sin girar la cadera. La pelvis y los pies no se mueven: gira la columna (36°), y la cabeza la sigue a medias.
       La ficha cuenta una diagonal; el vídeo hace una y después la otra (Jerome, 29-11-2026, por la posición tándem: «de un lado y después
       del otro, que si no solo trabaja un lado»): baja, cambia de lado por abajo y sube hacia el otro */
    COREO['lenador-sin-peso'] = (function () {
      var base = { pel: [0, PIE - 1.2, 0], p: { suelo: [15, 0], abre: 9 } };
      /* las manos, juntas (las muñecas, a 2,4 cm del plano medio), a «x» cm de él, «y» sobre el tórax y «z» por delante; los codos, hacia fuera */
      var juntas = function (x, y, z) { return { bi: { a: [x + 2.4, y, z], en: 'torax', polo: [1, -0.15, -0.4] }, bd: { a: [x - 2.4, y, z], en: 'torax', polo: [-1, -0.15, -0.4] } }; };
      /* las palmas, una contra otra: cada una mira al plano medio del tórax, esté girado como esté (dichas con el giro del antebrazo, al pasar
         el brazo por recto la mano se daba la vuelta) */
      var girado = function (g, col, brazos) {
        var Q = sobre(base, sobre(brazos, { col: [col, 0, g], cab: [0, -g * 0.5, 0] })), Bt = resolver(Q).Bt;
        return sobre(Q, { mi: { tipo: 'plana', palma: aplicar(Bt, [-1, 0, 0]) }, md: { tipo: 'plana', palma: aplicar(Bt, [1, 0, 0]) } });
      };
      /* el signo del giro que lleva las manos hacia +X (su izquierda) */
      var sg = resolver(girado(30, 0, juntas(0, D.hombroY, 46))).i.mun[0] > resolver(girado(-30, 0, juntas(0, D.hombroY, 46))).i.mun[0] ? 1 : -1;
      /* «con los brazos estirados»: las manos van siempre en el plano medio del tórax, a un brazo de los hombros (los codos, a unos 163°: del
         todo rectos, el codo no sabe hacia dónde doblar), y adonde apuntan lo pone el giro del tronco. Con las manos echadas a un lado del
         tórax, un brazo llegaba estirado y el otro doblado 50°, y arriba el antebrazo le rozaba la frente */
      var a = girado(0, 0, juntas(0, D.hombroY - 1, 47.7));
      /* abajo, hacia un lado (s = 1, su izquierda), y arriba, hacia el contrario */
      var abajo = function (s) { return sobre(girado(s * sg * 36, 12, juntas(0, D.hombroY - 37, 30)), { pel: [0, PIE - 3, 0] }); };
      var arriba = function (s) { return girado(-s * sg * 36, -4, juntas(0, D.hombroY + 38, 28.8)); };
      /* una diagonal: de abajo a arriba pasando por delante, un momento arriba, y vuelta */
      var diagonal = function (B, C) { return [[B, 0.3], ['a', 0.55, 'entra'], [C, 0.6, 'sale'], [C, 0.4], ['a', 0.65, 'entra'], [B, 0.7, 'sale']]; };
      return {
        /* una vista desde cada lado: desde el lado al que suben las manos, arriba los brazos le tapan la cara; desde el contrario se le ve.
           La primera, desde su izquierda, que es desde donde se ve bien la primera diagonal */
        vista: [[30, 10], [-30, 10]], rastro: 'manos', esfuerzo: [1, 2], clavos: T2,
        posturas: { a: a, b: abajo(1), c: arriba(1), b2: abajo(-1), c2: arriba(-1) }, inicio: 'b', encuadra: ['a', 'b', 'c', 'b2', 'c2'],
        rep: diagonal('b', 'c').concat([['b2', 0.9, 'suave']], diagonal('b2', 'c2'), [['b', 0.9, 'suave']]),
        /* el tercer paso dura lo que una vuelta entera (las dos diagonales: 8,2 s) y un poco más */
        pasos: ['a', { sec: [['b', 1.3, 'suave']], desde: 'a' }, { rep: 0, dura: 8.6 }]
      };
    })();

    /* ══════════════════════════════ EN UN BANCO ══════════════════════════════ */
    /* el encogimiento de rodillas sentado en el borde de un banco: sentado en el borde, con las piernas estiradas por delante, un poco por
       debajo de la horizontal; se echa hacia atrás hasta que el cuerpo forma unos 45 grados y se agarra a los lados del banco; soltando el
       aire, endereza el tronco a la vez que lleva las rodillas hacia el pecho; aguanta un momento y vuelve a la posición de partida */
    COREO['encogimiento-rodillas-borde-banco'] = (function () {
      var H = 44, YB = H + 11, AGARRE = { tipo: 'puno', barra: [0, 0, 1], palma: [-1, 0, 0] }, G = [15.6, H - 2.5, -16];
      /* las piernas, estiradas (la rodilla, un pelo doblada: así dice hacia dónde dobla) y juntas, 9° por debajo de la horizontal, esté el
         tronco como esté (g: lo que se echa hacia atrás). Juntas es con las zapatillas tocándose (a 10,8 cm de eje a eje, como en el remero
         tumbado): cerradas 4,5° se metían una en otra 3,7 cm (lo dice herramientas/piernas.js) */
      var tendidas = function (g) { return { p: { e: 81 + g, z: -3, c: 3 }, t: { tob: 14 } }; };
      var s = enSusMuslos(sobre({ pel: [0, YB, 0], giro: [0, -3, 0] }, tendidas(-3)));
      /* de camino a los lados del banco, las manos se abren por fuera de los muslos */
      var sm = sobre({ pel: [0, YB, 0], giro: [0, -22, 0], b: { a: [27, YB + 6, -6], polo: [1, -0.3, -0.6] }, m: { tipo: 'suelta', prono: 10 } }, tendidas(-22));
      var a = sobre({ pel: [0, YB + 0.3, 0], giro: [0, -45, 0], cab: [10, 0, 0], b: { a: G, polo: [0.5, 0.1, -1] }, m: AGARRE }, tendidas(-45));
      /* arriba: el tronco se endereza hasta donde los brazos llegan estirados a los cantos del banco (se busca: queda a 62° del suelo) */
      var arriba = function (g) { return sobre(a, { giro: [0, g, 0], col: [20, 0, 0], cab: [-2, 0, 0], p: { e: 128, z: 0, c: 122 }, t: { tob: 8 } }); };
      var b = arriba(busca(function (g) { return largo(menos(resolver(arriba(g)).i.hom, G)); }, L_BRAZO - 0.6, -45, -8));
      var m = sobre(a, { giro: [0, (b.giro[1] - 45) / 2, 0], col: [10, 0, 0], cab: [4, 0, 0], p: { e: 96, z: 0, c: 66 }, t: { tob: 10 } });
      var rep = [['m', 0.5, 'entra'], ['b', 0.55, 'sale'], ['b', 0.6], ['m', 0.75, 'entra'], ['a', 0.8, 'sale'], ['a', 0.4]];
      return {
        vista: [[62, 12], [26, 24]], rastro: 'rodillas', esfuerzo: [0, 1], clavos: M2, clavosEn: { s: NADA, sm: NADA },
        material: [['banco', { en: [0, -38], largo: 96 }]],
        posturas: { s: s, sm: sm, a: a, m: m, b: b }, inicio: 'a', encuadra: ['s', 'a', 'b'],
        rep: rep,
        pasos: ['s', { sec: [['sm', 0.8, 'entra', NADA], ['a', 0.9, 'sale', NADA]], desde: 's' }, { sec: rep.slice(0, 2), desde: 'a' }, { rep: 1.05 }]
      };
    })();

    /* ── (nota 81) cuando cambia de lado, cambia la cámara ── Los que hacen un lado y después el otro dándose la vuelta: el segundo se veía
       de espaldas. [el ejercicio, la última postura del primer lado, la primera del segundo] (dosLados, en 70-coreografias.js) */
    [['plancha-lateral-mano-brazo-arriba', 'a', 'a2']].forEach(function (q) { COREO[q[0]] = dosLados(COREO[q[0]], q[1], q[2], q[3]); });


    /* ── (nota 141) el cuello, en línea con la espalda ── En tabla boca abajo la cabeza no se levanta (cuelloEnLinea, en 70-coreografias.js) */
    ['plancha-subida-cadera-rapida', 'plancha-subida-cadera-una-pierna', 'plancha-subida-cadera-pierna-abierta', 'escalador', 'plancha-rodilla-codo-contrario', 'gusano', 'plancha-arcoiris', 'plancha-cadera-arriba-v-invertida', 'plancha-rodillas-presion', 'plancha-rodillas-brazo-pierna'].forEach(function (id) { cuelloEnLinea(COREO[id]); });

  })();
    return {"plancha-subida-cadera-rapida": "01e9d7214309", "plancha-subida-cadera-una-pierna": "e1797ba6dcb7", "plancha-subida-cadera-pierna-abierta": "406e7da2d175", "escalador": "ecca4b6981a0", "plancha-rodilla-codo-contrario": "0aa5e9b57834", "gusano": "4ba7b2a4a9fe", "gateo-spiderman-arena": "0659483de7a7", "plancha-arcoiris": "85c58495c7fb", "plancha-cadera-arriba-v-invertida": "6aa6c2b7e6e5", "plancha-rodillas-presion": "45f3b91ee1c4", "plancha-rodillas-brazo-pierna": "49a336f986fe", "plancha-lateral-mano-brazo-arriba": "8da6892f75f1", "plancha-lateral-pared": "2ee868b6d042", "giro-piernas-flexionadas-tumbado": "878a17d305e3", "v-up-rodillas-flexionadas": "0cd3a945515b", "v-up": "c06718c03a64", "remero-tumbado": "a2b3542c9cc4", "crunch-isometrico-pies-pared": "eced9475f8ba", "prensa-abdominal-una-pierna": "cd6ff97576be", "prensa-abdominal-rodilla-hacia-fuera": "91172108e9b2", "prensa-abdominal-cruzada": "d9fbb09b2575", "prensa-abdominal-dos-piernas": "93786c872a90", "recogida-piernas-con-giro": "e0ac596f1fa4", "recogida-piernas-giro-pies-apoyados": "d734d96233fa", "elevacion-rodilla-de-pie": "2bb97f2a0742", "lenador-sin-peso": "d93e6351041e", "encogimiento-rodillas-borde-banco": "aae2857f3cd3"};
  });
})();
