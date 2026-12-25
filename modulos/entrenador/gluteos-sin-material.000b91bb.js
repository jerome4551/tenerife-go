/* modulos/entrenador/gluteos-sin-material.<huella>.js — Jérôme, el entrenador: las coreografías de «gluteos-sin-material» (24 ejercicios).
   Lo pide modulos/entrenador.js al abrir la ficha de uno de ellos (TG_ENTRENADOR.pedir); solo, no hace nada.
   <huella> son los 8 primeros caracteres del sha256 de este fichero: si cambia una coma, cambia el nombre, y cada
   motor pide los suyos. Recibe del motor lo que usa de él (N) y le devuelve las huellas de los pasos de sus fichas.

   NO EDITAR A MANO: lo hace tools/entrenador/construir.py con tools/entrenador/src/7i-gluteos-sin-material.js. */
(function () {
  'use strict';
  var T = window.TG_ENTRENADOR;
  if (!T || typeof T._trozo !== 'function') return;
  T._trozo('gluteos-sin-material', function (N) {
    var ABRE = N.ABRE, ALTO_MUN = N.ALTO_MUN, ANCHO = N.ANCHO, C = N.C, COREO = N.COREO, D = N.D, Director = N.Director, EN_SUELO = N.EN_SUELO,
        HOMBRO = N.HOMBRO, MATERIAL = N.MATERIAL, PIE = N.PIE, RAD = N.RAD, SUELTA = N.SUELTA, SUPINO_SUELO = N.SUPINO_SUELO,
        aLosLados = N.aLosLados, abre = N.abre, aplicar = N.aplicar, apoyada = N.apoyada, bajoZapa = N.bajoZapa, busca = N.busca, cruz = N.cruz,
        cruzadosEnPecho = N.cruzadosEnPecho, cruzandoEnPecho = N.cruzandoEnPecho, cuelga = N.cuelga, el = N.el, enSusMuslos = N.enSusMuslos,
        entre = N.entre, estirado = N.estirado, girar = N.girar, huecoPelota = N.huecoPelota, idaYVuelta = N.idaYVuelta, inclinado = N.inclinado,
        largo = N.largo, lejos = N.lejos, manoAPlano = N.manoAPlano, manoHacia = N.manoHacia, mas = N.mas, menos = N.menos, plano = N.plano,
        pon = N.pon, por = N.por, punto = N.punto, quieto = N.quieto, refleja = N.refleja, reflejo = N.reflejo, resolver = N.resolver,
        sinParte = N.sinParte, sobre = N.sobre, une = N.une, unidad = N.unidad;
  /* ───────────────────────── las coreografías: SIN MATERIAL, GLÚTEOS Y CADERA (bloque 19) ─────────────────────────
     Las fichas de casa y de fuera que trabajan los glúteos y la cadera sin pedir nada (o una pared): boca arriba sobre las manos o los
     antebrazos, los equilibrios sobre una pierna, los pasos con los brazos, y los desplazamientos de lado. Las mismas reglas que en
     70-coreografias.js: cada una sale de los pasos verificados de su ficha y no añade técnica que la ficha no diga.
     (Del mismo bloque, en el trozo cuyas herramientas usan: las cuestas, las rodillas altas y el cangrejo en la escalera, en
     7h-piernas-sin-material.js; las zancadas y la recogida tumbado de lado, en 79-gluteos.js; y las marchas, en 7g-estiramientos-piernas.js) */
  (function () {
    var T2 = ['ti', 'td'], K4 = ['mi', 'md', 'ti', 'td'], M2 = ['mi', 'md'], NADA = [], HY = D.hombroY;
    var L_BRAZO = D.brazo + D.antebrazo - 0.35;      /* del hombro a la muñeca, con el brazo estirado */
    var L_PIERNA = 77.95;                             /* de la cadera al tobillo, con la pierna estirada */

    /* ══════════════════════════════ BOCA ARRIBA, SOBRE LAS MANOS O LOS ANTEBRAZOS ══════════════════════════════
       La cabeza, hacia −Z; los pies, hacia +Z. Lo que se apoya no se mueve del sitio (va clavado) y la cadera sube girando sobre ello. */
    /* un pie posado en su talón, con la punta hacia arriba y «g» grados hacia delante (dicho en el mundo: dicho por el tobillo sigue a la
       rodilla, y con la pierna casi recta el pie gira de golpe: 7b-abdomen.js, el L-sit) */
    function pieEn(g) { var r = g * RAD; return { punta: [0, Math.cos(r), Math.sin(r)], arriba: [0, Math.sin(r), -Math.cos(r)] }; }
    /* la postura P con los dos pies posados en el talón: el tobillo, en tob = [x, y, z] (el izquierdo), y el pie, girado lo justo para
       que la zapatilla siga posada (se busca) */
    /* las dos manos, posadas de plano en el suelo con los dedos hacia «dedos» (hacia los pies, si no se dice): dichas en el mundo y con el
       giro y la muñeca que les tocan en su postura, para que lleguen planas desde el aire (como en 7g-estiramientos-piernas.js) */
    function enElSuelo(P, dedos) {
      var d = dedos || [0, 0, 1], c = {};
      ['i', 'd'].forEach(function (k) { c['m' + k] = une(manoHacia(P, k, k === 'i' ? d : [-d[0], d[1], d[2]], [0, -1, 0], 'abierta'), apoyada(k === 'i' ? d : [-d[0], d[1], d[2]])); });
      return sobre(P, c);
    }
    function sobreTalones(P, tob) {
      var con = function (g) { return sobre(P, { p: { a: tob, polo: [0, 1, 0] }, t: pieEn(g) }); };
      return con(busca(function (g) { return bajoZapa(resolver(con(g)).i, 'i'); }, -0.2, -30, 40));
    }

    /* la mesa invertida: sentado en el suelo, con las rodillas dobladas y los pies apoyados delante, pone las manos en el suelo detrás, con
       los dedos hacia los glúteos; empuja con pies y manos para subir la cadera hasta formar una mesa, con rodillas, cadera y hombros en
       línea recta, y con el abdomen sube un poco más; vuelve a sentarse y repite.
       La mesa sale de una cuenta: los brazos, estirados y a plomo sobre las manos (el hombro, a un brazo de la muñeca); la cadera, en la
       recta que va del hombro a la rodilla; y la rodilla, sobre el tobillo. Con las medidas de Jérôme la mesa no queda del todo llana: el
       brazo (53 cm con la muñeca) es más largo que la pierna de la rodilla al suelo (46), y baja unos 5° de los hombros a las rodillas */
    COREO['mesa-invertida'] = (function () {
      var ZH = -16.3, XM = 19, XP = 10, W = [XM, ALTO_MUN, ZH], brazos = { b: { a: W, polo: [0.12, 0.3, -1] } };
      /* el tronco, «al» grados sobre el suelo (la cabeza, más alta), con el hombro justo encima de la muñeca y a un brazo de ella */
      var tronco = function (al, extra) {
        var Q = sobre({ pel: [0, 0, 0], giro: [0, al - 90, 0], cab: [24, 0, 0], hom: [0, -1.5] }, extra || {}), h = resolver(Q).i.hom;
        return sobre(Q, { pel: [0, ALTO_MUN + L_BRAZO - h[1], ZH - h[2]] });
      };
      /* la rodilla, a un muslo de la cadera siguiendo la recta del tronco: ¿a qué altura queda sobre su tobillo? */
      var AL = busca(function (al) { var c = resolver(tronco(al)).i.cad; return c[1] - D.muslo * Math.sin(al * RAD); }, D.tobillo + D.pierna, 0, 14);
      var c0 = resolver(tronco(AL)).i.cad, ZF = c0[2] + D.muslo * Math.cos(AL * RAD), pies = { p: { suelo: [XP, ZF], abre: 4, polo: [0.1, 1, 0.3] } };
      var mesa = enElSuelo(sobre(tronco(AL), sobre(brazos, pies))), mas_ = enElSuelo(sobre(tronco(AL - 2.2, { cab: [20, 0, 0] }), sobre(brazos, pies)));
      var sen = enElSuelo(sobre(pies, sobre(brazos, { pel: [0, 11.5, 0], giro: [0, -22, 0], cab: [8, 0, 0] })));
      /* antes: sentado, algo más derecho, con las manos en las rodillas; van al suelo por los lados (m: a medio camino, ya atrás y en el aire) */
      var s0 = enSusMuslos(sobre(pies, { pel: [0, 11.5, 0], giro: [0, -9, 0], col: [10, 0, 0], cab: [2, 0, 0] }));
      var m = sobre(pies, { pel: [0, 11.5, 0], giro: [0, -16, 0], col: [5, 0, 0], cab: [6, 0, 0], b: { a: [XM + 5, ALTO_MUN + 9, ZH + 5], polo: [0.4, 0.3, -1] } });
      m = sobre(m, { mi: manoHacia(m, 'i', [0, 0, 1], [0, -1, 0], 'abierta'), md: manoHacia(m, 'd', [0, 0, 1], [0, -1, 0], 'abierta') });
      var rep = [['mesa', 1.4, 'empuje'], ['mas', 0.55, 'suave'], ['mas', 0.75], ['sen', 1.6, 'freno'], ['sen', 0.55]];
      return {
        vista: [[-64, 16], [-20, 26]], picado: 16, rastro: 'pel', esfuerzo: [0, 1, 2], clavos: K4,
        posturas: { s0: s0, m: m, sen: sen, mesa: mesa, mas: mas_ }, inicio: 'sen', encuadra: ['s0', 'sen', 'mas'],
        rep: rep,
        pasos: [{ sec: [['s0', 1.1, null, T2], ['m', 0.8, 'entra', T2], ['sen', 0.7, 'sale', T2]], desde: 's0' },
                { sec: [['mesa', 1.4, 'empuje'], ['mas', 0.6, 'suave']], desde: 'sen' },
                { rep: 2.7 }]
      };
    })();

    /* ── la plancha invertida sobre los antebrazos ── Tumbado boca arriba, con las piernas estiradas, se incorpora sobre los antebrazos (los
       codos, bajo los hombros; los antebrazos, tendidos hacia los pies); y sube la cadera hasta que el cuerpo es una recta de los tobillos a
       los hombros. Los talones y los codos no se mueven del sitio: el hombro queda un poco por delante del codo incorporado y un poco por
       detrás en la plancha (de una postura a otra el cuerpo se alarga 3 cm sobre el suelo) */
    function planchaInvertida() {
      var X = 8, ZP = 20, Y_CODO = 6, Y_HOM = Y_CODO + D.brazo - 0.1;
      var tum0 = sobre(SUPINO_SUELO, { pel: [0, 11.5, ZP], cab: [0, 0, 0] });
      /* el tobillo, con el talón posado y la pierna estirada desde la cadera (tumbado): a la altura que deja la zapatilla en el suelo */
      var con = function (y) { return sobre(tum0, { p: { a: [X, y, ZP + Math.sqrt(L_PIERNA * L_PIERNA - (10 - X) * (10 - X) - (11.5 - y) * (11.5 - y))], polo: [0, 1, 0] }, t: pieEn(0) }); };
      var ya = busca(function (y) { return bajoZapa(resolver(con(y)).i, 'i'); }, -0.2, 3, 14), TOB = con(ya).p.a;
      /* incorporado: la cadera, en el suelo; el tronco, levantado hasta dejar el hombro a la altura de un brazo sobre el codo */
      var inc = function (th) { return { pel: [0, 11.5, ZP], giro: [0, th - 90, 0], col: [6, 0, 0], cab: [6, 0, 0], hom: [1, 0] }; };
      var TH = busca(function (th) { return resolver(inc(th)).i.hom[1]; }, Y_HOM - 0.15, 10, 60);
      /* en plancha: el cuerpo, recto del tobillo al hombro, «al» grados sobre el suelo */
      var recta = function (al, extra) { var r = al * RAD, d = Math.sqrt(L_PIERNA * L_PIERNA - (10 - X) * (10 - X)); return sobre({ pel: [0, TOB[1] + d * Math.sin(r), TOB[2] - d * Math.cos(r)], giro: [0, al - 90, 0], cab: [22, 0, 0], hom: [1, -1] }, extra || {}); };
      var AL = busca(function (al) { return resolver(recta(al)).i.hom[1]; }, Y_HOM - 0.15, 4, 30);
      var hI = resolver(inc(TH)).i.hom, hP = resolver(recta(AL)).i.hom, ZC = (hI[2] + hP[2]) / 2;
      var apoyo = { b: { a: [hI[0] + 1.5, ALTO_MUN + 0.2, ZC + Math.sqrt(D.antebrazo * D.antebrazo - (Y_CODO - ALTO_MUN - 0.2) * (Y_CODO - ALTO_MUN - 0.2))], polo: [0.25, -1, -0.2] }, m: EN_SUELO };
      var R = { TOB: TOB, AL: AL, apoyo: apoyo };
      R.tum = sobreTalones(sobre(tum0, { b: { a: [26, ALTO_MUN, ZP - 2], polo: [1, -0.3, 0] }, m: EN_SUELO }), TOB);
      /* a medio incorporarse: los codos ya atrás y las manos, que resbalan por el suelo hacia su sitio */
      R.med = sobreTalones(sobre(inc(TH * 0.5), { b: { a: [(26 + apoyo.b.a[0]) / 2 + 1, ALTO_MUN + 0.1, (ZP - 2 + apoyo.b.a[2]) / 2 + 1], polo: [0.7, -0.75, -0.1] }, m: EN_SUELO }), TOB);
      R.inc = sobreTalones(sobre(inc(TH), apoyo), TOB);
      R.pl = sobreTalones(recta(AL, apoyo), TOB);
      R.recta = function (extra) { return sobreTalones(recta(AL, sobre(apoyo, extra || {})), TOB); };
      return R;
    }

    /* la plancha invertida sobre antebrazos: tumbado boca arriba con las piernas estiradas, se incorpora sobre los antebrazos; empuja con los
       talones y los antebrazos para subir la cadera hasta que el cuerpo forma una línea recta de los tobillos a los hombros; y levanta un
       poco la mirada para no forzar el cuello (sube mirándose los pies, con la barbilla hacia el pecho; arriba, la cabeza vuelve a la
       línea del cuerpo), sin olvidarse de respirar */
    COREO['plancha-invertida-antebrazos'] = (function () {
      var Q = planchaInvertida(), P = { tum: Q.tum, med: Q.med, inc: Q.inc, pl: Q.pl, mira: Q.recta({ cab: [4, 0, 0] }) };
      return {
        vista: [[-66, 14], [-22, 26]], picado: 16, rastro: 'pel', isometrico: 'mira', clavos: K4, clavosEn: { tum: T2 },
        posturas: P, inicio: 'tum', encuadra: ['tum', 'inc', 'pl'],
        pasos: [{ sec: [['tum', 0.8, null, T2], ['med', 0.9, 'entra', T2], ['inc', 0.9, 'sale', T2]], desde: 'tum' },
                { sec: [['pl', 1.7, 'empuje']], desde: 'inc' },
                { sec: [['pl', 0.5], ['mira', 1.2, 'suave']], desde: 'pl' }]
      };
    })();

    /* con elevación de pierna: en plancha invertida sobre los antebrazos, con el cuerpo en línea recta de los tobillos a los hombros, despega
       una pierna del suelo (estirada: el talón, a un palmo y medio), la baja y levanta después la otra. La cadera no se mueve */
    COREO['plancha-invertida-elevacion-pierna'] = (function () {
      var Q = planchaInvertida(), E = resolver(Q.pl), SUBE = 9, r = SUBE * RAD;
      var una = function (k) {
        var c = E[k].cad, sg = k === 'i' ? 1 : -1, cam = {};
        cam['p' + k] = { a: [sg * Q.TOB[0], c[1] + L_PIERNA * Math.sin(r), c[2] + L_PIERNA * Math.cos(r)], polo: [0, 1, 0] };
        cam['t' + k] = pieEn(-SUBE - 4);
        return sobre(Q.pl, cam);
      };
      var P = { inc: Q.inc, pl: Q.pl, li: una('i'), ld: una('d') }, KI = ['mi', 'md', 'td'], KD = ['mi', 'md', 'ti'];
      return {
        vista: [[-66, 14], [-22, 26]], picado: 16, rastro: 'ti', esfuerzo: [0, 1, 4, 5], clavos: K4,
        posturas: P, inicio: 'pl', encuadra: ['inc', 'pl', 'li'],
        rep: [['li', 0.9, 'empuje', KI], ['li', 0.5, null, KI], ['pl', 1.0, 'freno', KI], ['pl', 0.3], ['ld', 0.9, 'empuje', KD], ['ld', 0.5, null, KD], ['pl', 1.0, 'freno', KD], ['pl', 0.3]],
        pasos: [{ sec: [['inc', 1.2], ['pl', 1.7, 'empuje']], desde: 'inc' }, 'rep']
      };
    })();

    /* ══════════════════════════════ DE PIE: LOS EQUILIBRIOS SOBRE UNA PIERNA ══════════════════════════════
       Se escriben con el apoyo en la pierna derecha (su pie no se mueve: en x = −9) y el gesto en la izquierda; el otro lado, reflejado
       (espejo). Sobre una pierna la cadera se va hacia ese pie (3,5 cm) y no se ladea. Mientras se mantiene, solo va clavado el pie de apoyo. */
    var PIES = { suelo: [9, 0], abre: 5 }, SUELTO = { b: aLosLados(8), m: SUELTA };
    function aTorax(x, y, z, polo) { return { a: [x, y, z], en: 'torax', polo: polo }; }
    /* las dos manos, abiertas y al aire, con los dedos hacia «dedos» y la palma hacia «palma» (dichos para la izquierda; la derecha, reflejada) */
    function manos(P, dedos, palma, tipo) {
      return sobre(P, { mi: manoHacia(P, 'i', dedos, palma, tipo || 'abierta'), md: manoHacia(P, 'd', [-dedos[0], dedos[1], dedos[2]], [-palma[0], palma[1], palma[2]], tipo || 'abierta') });
    }
    /* la postura del otro lado (refleja() no sabe de los pies dichos en el mundo para los dos a la vez: como el espejo de 7b-abdomen.js) */
    function espejo(P) {
      var R = refleja(P), mx = function (v) { return [-v[0], v[1], v[2]]; };
      if (P.t && P.t.punta) R.t = { punta: mx(P.t.punta), arriba: mx(P.t.arriba), flex: P.t.flex };
      return R;
    }
    function dePie(extra) { return sobre({ pel: [0, PIE - 0.3, 0], p: PIES }, extra || SUELTO); }
    /* sobre la pierna derecha: «pierna», lo que hace la izquierda (pi, ti); baja: cuánto cede la rodilla de apoyo (cm de cadera) */
    function sobreLaDerecha(pierna, extra, baja) { return sobre({ pel: [-3.5, PIE - (baja == null ? 0.5 : baja), 0.5], pd: { suelo: [-9, 0], abre: 5 } }, sobre(pierna, extra || {})); }
    /* un pie en el aire, mirando «g» grados hacia fuera y con la punta algo caída (el izquierdo; el derecho, con −g) */
    function alAire(g, cae) { var c = cae == null ? 0.14 : cae, k = Math.sqrt(1 - c * c), t = g * RAD; return { punta: [k * Math.sin(t), -c, k * Math.cos(t)], arriba: [c * Math.sin(t), k, c * Math.cos(t)] }; }
    /* los brazos, cruzados sobre el pecho: cada mano, en el hombro contrario; el izquierdo, por encima. (29-11-2026, bloque 21) Es la
       receta común, de 70-coreografias.js. De camino, las manos llegan por delante (m) y el brazo derecho se coloca antes que el
       izquierdo (m1): los dos a la vez, la muñeca derecha pasaba por dentro del antebrazo izquierdo */
    function cruzados(P) { return cruzadosEnPecho(P); }
    function cruzando(P, f) { return cruzandoEnPecho(P, f); }
    /* los brazos en cruz, a la altura de los hombros, con las palmas hacia abajo */
    var EN_CRUZ = { b: { e: 89, z: 90, g: 90, c: 6 }, m: { tipo: 'abierta', prono: 90 } };

    /* el equilibrio a una pierna con apoyo: de cara a una pared, con los brazos estirados y las yemas de los dedos apoyadas en ella;
       levanta un pie del suelo manteniendo la cadera nivelada y la otra rodilla ligeramente flexionada; mantiene la postura entre 5 y 10
       segundos, apoya el pie con suavidad y cambia de pierna. La pared va donde llegan las yemas con los brazos estirados.
       (20-12-2026, nota 145) «de cara a una pared con los brazos estirados»: la pared, donde llegan las yemas con el brazo estirado
       (L_BRAZO: el codo, a 13,5° con los dos pies en el suelo). Iba 1 cm más cerca: el codo, a 26°, y con el peso ya en una pierna
       (el cuerpo se va 3,5 cm a ese lado y las manos no se mueven), a 29° y 32°; ahora, a 18° y 23°. Los tirones no cambian.
       (25-12-2026, nota 160) Los tirones: las manos subían lanzadas («entra»), seguían a paso fijo hasta 8 cm de la pared y frenaban
       en ella, y en cada empalme cambiaban de velocidad y de rumbo de golpe (107 cm/s en las muñecas); el pie se levantaba y se
       posaba igual, torciendo en la postura de paso con el talón despegado (49 cm/s en el tobillo). Ahora cada cosa va en su tiempo y
       llega parada: las manos suben delante del pecho y, de ahí, van derechas a la pared (clavadas: en línea recta); el talón se
       despega y, después, el pie sube. Lo más, 21 cm/s en la mano y 10 en la rodilla (con el ajuste «p» del Director) */
    COREO['equilibrio-una-pierna-apoyo'] = (function () {
      var YM = HOMBRO - 4, XM = 16, P = {}, base = dePie({}), h = resolver(base).i.hom, LB = L_BRAZO;
      var W = [XM, YM, h[2] + Math.sqrt(LB * LB - (YM - h[1]) * (YM - h[1]) - (XM - h[0]) * (XM - h[0]))];
      var tienda = function (Q) { return sobre(Q, { mi: manoHacia(Q, 'i', [0, 0.94, 0.34], [0, -0.34, 0.94], 'yemas', 0), md: manoHacia(Q, 'd', [0, 0.94, 0.34], [0, -0.34, 0.94], 'yemas', 0) }); };
      var enPared = function (Q, dz) { return tienda(sobre(Q, { b: { a: [W[0], W[1] - (dz ? 2 : 0), W[2] - (dz || 0)], polo: [0.5, -1, -0.3] } })); };
      P.p0 = dePie();
      P.m = sobre(base, { b: { a: [XM + 1, 108, W[2] - 26], polo: [0.5, -1, -0.3] }, m: { tipo: 'suelta', prono: 20 } });
      P.y = enPared(base);
      var Ey = resolver(P.y), ZP = busca(function (zp) { return manoAPlano(Ey.i, Ey.S.m.i, [0, 0, zp], [0, 0, -1]); }, -0.15, W[2] + 2, W[2] + 24);
      /* el pie izquierdo, levantado: la rodilla, algo adelante, y el pie, a un palmo del suelo; la rodilla de apoyo cede un poco */
      P.u = enPared(sobreLaDerecha({ pi: { e: 33, z: 2, c: 66 }, ti: { tob: 14 } }, {}, 1.6));
      /* de camino, el talón ya despegado y la punta aún en el suelo */
      P.k = enPared(sobre({ pel: [-2, PIE - 0.9, 0.3], pd: { suelo: [-9, 0], abre: 5 } }, { pi: { suelo: [9, 0], abre: 5, talon: 36 } }));
      P.u2 = espejo(P.u); P.k2 = espejo(P.k);
      var KD = ['td', 'mi', 'md'], KI = ['ti', 'mi', 'md'];
      return {
        vista: [[112, 10], [156, 14]], isometrico: 'u', clavos: K4, clavosEn: { p0: T2, u: KD, u2: KI }, zoom: 0.94,
        material: [['pared', { z: ZP, normal: [0, 0, -1], ancho: 130 }]],
        posturas: P, inicio: 'p0', encuadra: ['p0', 'y', 'u'],
        pasos: [{ sec: [['p0', 0.7, null, T2], ['m', 1.0, 'suave', T2], ['y', 0.9, 'suave']], desde: 'p0' },
                { sec: [['k', 0.6, 'suave'], ['u', 0.75, 'suave', KD]], desde: 'y' },
                { sec: [['u', 3.0, null, KD], ['k', 0.75, 'suave', KD], ['y', 0.6, 'suave'], ['y', 0.3], ['k2', 0.6, 'suave'], ['u2', 0.75, 'suave', KI], ['u2', 2.4, null, KI]], desde: 'u', dura: 9 }]
      };
    })();

    /* con los brazos cruzados: de pie (con una silla cerca, por si hace falta: no la toca), cruza los brazos sobre el pecho; dobla una
       pierna mientras la otra sigue estirada y mantiene el pie levantado contando hasta 10; lo baja y repite con la otra */
    COREO['equilibrio-una-pierna-brazos-cruzados'] = (function () {
      var P = {};
      P.de = dePie(); P.m = cruzando(dePie({})); P.m1 = cruzando(dePie({}), 1); P.x = cruzados(dePie({}));
      /* la rodilla, doblada (el muslo, casi a plomo; el pie, atrás y arriba); la pierna de apoyo, estirada */
      var arriba_ = sobreLaDerecha({ pi: { e: 16, z: 3, c: 86 }, ti: { tob: 20 } }, {}, 0.3);
      P.u = cruzados(arriba_);
      /* de camino, el talón ya despegado y la punta aún en el suelo */
      var punta_ = sobre({ pel: [-2, PIE - 0.3, 0.3], pd: { suelo: [-9, 0], abre: 5 } }, { pi: { suelo: [9, 0], abre: 5, talon: 38 } });
      P.k = cruzados(punta_);
      /* (29-11-2026, bloque 20) con la otra pierna, los brazos siguen cruzados como estaban (el izquierdo, por encima). Antes se
         reflejaba la postura entera, también los brazos: al cambiar de pierna pasaban en 0,4 s a tener el derecho por encima, y un
         antebrazo atravesaba al otro (los ejes, a 0,0 cm) */
      P.u2 = cruzados(espejo(arriba_)); P.k2 = cruzados(espejo(punta_));
      var KD = ['td'], KI = ['ti'];
      return {
        vista: [[-58, 10], [-14, 12]], isometrico: 'u', clavos: T2, clavosEn: { u: KD, u2: KI },
        /* (29-11-2026, bloque 21) «con una mesa o una silla cerca»: la silla, a su izquierda y un paso por delante, con el respaldo a mano */
        material: [['silla', { en: [60, 24], rumbo: 90 }]],
        posturas: P, inicio: 'de', encuadra: ['de', 'u'],
        pasos: [{ sec: [['de', 0.7], ['m', 0.75, 'entra'], ['m1', 0.5, 'lineal'], ['x', 0.65, 'sale']], desde: 'de' },
                { sec: [['k', 0.4, 'entra'], ['u', 0.8, 'sale', KD]], desde: 'x' },
                { sec: [['u', 0.6, null, KD], ['k', 0.75, 'entra', KD], ['x', 0.4, 'sale'], ['x', 0.3], ['k2', 0.4, 'entra'], ['u2', 0.8, 'sale', KI], ['u2', 2.2, null, KI]], desde: 'u', dura: 5.8 }]
      };
    })();

    /* la cigüeña: se apoya en un pie y levanta la rodilla contraria, con la mirada fija en un punto a la altura de los ojos; sin bajar el
       pie, abre los brazos en cruz, los lleva después al pecho e inclina el tronco hacia el lado de la pierna de apoyo; por último, vuelve
       a abrir los brazos en cruz y cierra los ojos; y repite la secuencia sobre el otro pie */
    COREO['la-ciguena-equilibrio'] = (function () {
      var P = {}, arriba_ = { pi: { e: 82, z: 2, c: 88 }, ti: { tob: 16 } }, de = dePie();
      P.de = de;
      P.kp = sobreLaDerecha({ pi: { suelo: [9, 0], abre: 5, talon: 40 } }, SUELTO, 0.4);            /* el talón, ya arriba; la punta, aún en el suelo */
      P.k = sobreLaDerecha(arriba_, SUELTO);
      P.c = sobreLaDerecha(arriba_, EN_CRUZ);
      P.m = cruzando(sobreLaDerecha(arriba_)); P.m1 = cruzando(sobreLaDerecha(arriba_), 1);
      P.x = cruzados(sobreLaDerecha(arriba_));
      P.t = cruzados(sobreLaDerecha(arriba_, { col: [0, -14, 0], cab: [0, 0, 5] }));
      P.o = sobreLaDerecha(arriba_, EN_CRUZ);                                                      /* otra vez en cruz: con los ojos cerrados */
      ['kp', 'k', 'c', 'm', 'm1', 'x', 't', 'o'].forEach(function (n) { P[n + '2'] = espejo(P[n]); });
      var KD = ['td'], KI = ['ti'];
      var S = function (l, K) { return l.map(function (q) { return [q[0], q[1], q[2], K]; }); };
      return {
        vista: [[-50, 10], [-8, 12]], clavos: T2, clavosEn: { k: KD, c: KD, x: KD, t: KD, o: KD, k2: KI, c2: KI, x2: KI, t2: KI, o2: KI }, ojosCerrados: ['o', 'o2'], zoom: 0.94,
        posturas: P, inicio: 'de', encuadra: ['de', 'c', 'c2', 't'],
        pasos: [{ sec: [['de', 0.7], ['kp', 0.4, 'entra']].concat(S([['k', 0.9, 'sale']], KD)), desde: 'de' },
                { sec: S([['c', 1.1, 'suave'], ['c', 0.75], ['m', 0.55, 'entra'], ['m1', 0.4, 'lineal'], ['x', 0.5, 'sale'], ['x', 0.4], ['t', 1.3, 'suave']], KD), desde: 'k' },
                { sec: S([['m1', 0.45, 'entra'], ['m', 0.4, 'lineal'], ['o', 0.6, 'sale'], ['o', 2.25], ['k', 0.8, 'suave'], ['kp', 0.6, 'entra']], KD).concat([['de', 0.35, 'sale'], ['de', 0.25], ['kp2', 0.35, 'entra']],
                    S([['k2', 0.7, 'sale'], ['c2', 0.9, 'suave'], ['c2', 0.4], ['m2', 0.5, 'entra'], ['m12', 0.35, 'lineal'], ['x2', 0.45, 'sale'], ['t2', 1.1, 'suave'], ['t2', 0.3], ['m12', 0.4, 'entra'], ['m2', 0.35, 'lineal'], ['o2', 0.5, 'sale'], ['o2', 1.55]], KI)), desde: 't', dura: 14.4 }]
      };
    })();

    /* ══════════════════════════════ DE PIE: UN PASO Y LOS BRAZOS ══════════════════════════════ */
    /* el paso atrás con toque de punta y elevación frontal de brazos: de pie y erguido; lleva una pierna atrás y toca el suelo con la punta
       del pie mientras sube los brazos por delante (hasta la altura de los hombros); vuelve a la posición inicial y repite (con la otra).
       La pierna de atrás, casi estirada (se busca hasta dónde llega la punta); el peso, en la otra, que cede un poco */
    COREO['paso-atras-elevacion-frontal'] = (function () {
      var pies = { suelo: [10, 0], abre: 6 }, cuelgan = { b: { e: 7, z: 0, g: 0, c: 10 }, m: SUELTA }, alFrente = { b: { e: 90, z: 0, g: 0, c: 8 }, m: { tipo: 'abierta', prono: 90 } };
      var a = sobre({ pel: [0, PIE - 0.3, 0], p: pies }, cuelgan);
      var con = function (z) { return sobre({ pel: [-2.2, PIE - 2.4, 1.5], giro: [0, 2, 0], cab: [-1, 0, 0], pd: reflejo(pies), pi: { suelo: [10.5, z], abre: 3, talon: 58 } }, alFrente); };
      var b = con(busca(function (z) { var L = resolver(con(z)).i; return largo(menos(L.cad, L.tob)); }, 77.4, -75, -15));
      /* de camino: el pie, en el aire y ya atrás, con la punta hacia el suelo; los brazos, a media altura */
      var m = sobre({ pel: [-1.4, PIE - 1.2, 0.8], pd: reflejo(pies), pi: { a: [10.3, D.tobillo + 8.5, -20], polo: [0, 0.15, 1] }, ti: { punta: [0, -0.3, 0.954], arriba: [0, 0.954, 0.3] } }, { b: { e: 46, z: 0, g: 0, c: 9 }, m: { tipo: 'suelta', prono: 60 } });
      var P = { a: a, mi_: m, bi_: b, md_: refleja(m), bd_: refleja(b) };
      var uno = function (k, K) { return [['m' + k + '_', 0.32, 'entra'], ['b' + k + '_', 0.4, 'sale'], ['b' + k + '_', 0.4], ['m' + k + '_', 0.36, 'entra'], ['a', 0.36, 'sale'], ['a', 0.22]]; };
      return {
        vista: [[-62, 10], [-16, 12]], rastro: 'mi', clavos: T2, zoom: 0.94,
        posturas: P, inicio: 'a', encuadra: ['a', 'bi_'],
        rep: uno('i', ['td']).concat(uno('d', ['ti'])),
        pasos: ['a', { rep: 0 }, 'rep']
      };
    })();

    /* el paso lateral con elevación lateral de brazos: de pie y erguido; da un paso largo hacia un lado mientras sube los brazos hacia los
       lados (hasta la altura de los hombros); vuelve a la posición inicial y repite hacia el otro lado */
    COREO['paso-lateral-elevacion-brazos'] = (function () {
      var ABRE = 46, pies = { suelo: [10, 0], abre: 6 }, cuelgan = { b: { e: 6, z: 90, g: 90, c: 10 }, m: SUELTA };
      var a = sobre({ pel: [0, PIE - 0.3, 0], p: pies }, cuelgan);
      var b = sobre({ pel: [ABRE / 2, 8 + Math.sqrt(L_PIERNA * L_PIERNA - ABRE * ABRE / 4) - 1.4, 0], pi: { suelo: [10 + ABRE, 0], abre: 9 }, pd: reflejo(pies), hom: [-1, 0] }, { b: { e: 89, z: 89, g: 72, c: 8 }, m: { tipo: 'abierta', prono: 90 } });
      var m = sobre({ pel: [ABRE * 0.17, PIE - 1.3, 0], pi: { a: [10 + ABRE * 0.5, D.tobillo + 7, 0.5], polo: [0, 0.15, 1] }, ti: alAire(8, 0.1), pd: reflejo(pies) }, { b: { e: 44, z: 90, g: 82, c: 9 }, m: { tipo: 'suelta', prono: 60 } });
      var P = { a: a, mi_: m, bi_: b, md_: refleja(m), bd_: refleja(b) };
      var uno = function (k, K) { return [['m' + k + '_', 0.32, 'entra', K], ['b' + k + '_', 0.4, 'sale', K], ['b' + k + '_', 0.42, null, T2], ['m' + k + '_', 0.36, 'entra', K], ['a', 0.36, 'sale', K], ['a', 0.24]]; };
      return {
        vista: [[-20, 10], [-64, 12]], rastro: 'mi', clavos: T2, zoom: 0.84,
        posturas: P, inicio: 'a', encuadra: ['a', 'bi_', 'bd_'],
        rep: uno('i', ['td']).concat(uno('d', ['ti'])),
        pasos: ['a', { rep: 0 }, 'rep']
      };
    })();

    /* el péndulo de pierna hacia el lado, sobre un pie: de pie, con las piernas separadas y los brazos relajados a los lados; manteniendo
       el equilibrio sobre la pierna derecha, balancea la izquierda hacia el lado; la devuelve a la posición inicial, balancea después la
       derecha hacia su lado y sigue alternando. Va como un péndulo: por el centro pasa deprisa y arriba se para */
    COREO['pendulo-pierna-lateral'] = (function () {
      var X = 15, AB = 36, r = AB * RAD, pies = { suelo: [X, 0], abre: 8 };
      var a = sobre({ pel: [0, PIE - 0.8, 0], p: pies }, { b: aLosLados(9), m: SUELTA });
      /* sobre la derecha: la cadera, hacia ese pie; la izquierda, estirada y abierta «AB» grados (dicha por su tobillo) */
      var Q = { pel: [-9.5, PIE - 0.5, 0], col: [0, -5, 0], cab: [0, 0, 3], pd: reflejo(pies), bi: { e: 24, z: 90, g: 90, c: 12 }, bd: { e: 9, z: 90, g: 90, c: 14 }, m: SUELTA }, c = resolver(Q).i.cad;
      var iz = sobre(Q, { pi: { a: [c[0] + L_PIERNA * Math.sin(r), c[1] - L_PIERNA * Math.cos(r), 1.5], polo: [0.1, 0.1, 1] }, ti: alAire(10, 0.2) });
      var P = { a: a, iz: iz, de: refleja(iz) };
      return {
        vista: [[-16, 10], [-60, 12]], rastro: 'ti', clavos: T2, zoom: 0.9,
        posturas: P, inicio: 'a', encuadra: ['a', 'iz', 'de'],
        rep: [['iz', 0.62, 'sale', ['td']], ['a', 0.58, 'entra', ['td']], ['de', 0.62, 'sale', ['ti']], ['a', 0.58, 'entra', ['ti']]],
        /* en el paso 2 la balancea dos veces: una sola, y el resto del paso de pie, se quedaba en poco */
        pasos: ['a', { sec: [['iz', 0.75, 'sale', ['td']], ['iz', 0.35, null, ['td']], ['a', 0.65, 'entra', ['td']], ['a', 0.25, null, T2], ['iz', 0.62, 'sale', ['td']], ['iz', 0.25, null, ['td']], ['a', 0.62, 'entra', ['td']]], desde: 'a' }, { rep: 1.2 }]
      };
    })();

    /* ══════════════════════════════ DE PIE: ALCANZAR LEJOS SOBRE UNA PIERNA ══════════════════════════════ */
    /* el centro: sobre la pierna derecha, con la rodilla algo flexionada, y el pie izquierdo, a un dedo del suelo junto al otro */
    function enElCentro(brazos, baja) { return sobreLaDerecha({ pi: { a: [8, D.tobillo + 4.5, 1], polo: [0, 0.2, 1] }, ti: alAire(4, 0.08) }, brazos, baja == null ? 1.6 : baja); }
    /* de camino al centro desde de pie: el talón izquierdo, ya arriba; la punta, aún en el suelo */
    function alCentro(brazos) { return sobre({ pel: [-2, PIE - 0.9, 0.3], pd: { suelo: [-9, 0], abre: 5 } }, sobre({ pi: { suelo: [9, 0], abre: 5, talon: 30 } }, brazos)); }

    /* el equilibrio en estrella: sobre una pierna, estira la otra hacia delante todo lo que puede y toca el suelo suavemente con la punta
       del pie; vuelve al centro y repite hacia otras direcciones a su alrededor, como las horas de un reloj (aquí: al lado y atrás).
       Para llegar lejos la rodilla de apoyo se dobla y la cadera baja; la pierna que alcanza va estirada (a 4 mm de estirarse del todo)
       y su tobillo, a la altura que deja la punta rozando el suelo (se busca). Los brazos, sueltos y algo abiertos: la ficha no los dice */
    COREO['equilibrio-estrella'] = (function () {
      var P = {}, br = function (e) { return { b: { e: e, z: 78, g: 84, c: 18 }, m: SUELTA }; };
      /* la pierna izquierda de Q, estirada hacia el rumbo «fi» (0, al frente; 90, a su izquierda; 180, atrás) hasta tocar el suelo con la
         punta: el pie, caído «cae» grados y mirando hacia «fp» */
      var alcanza = function (Q, fi, cae, fp) {
        var c = resolver(Q).i.cad, L = L_PIERNA - 0.4, r = fi * RAD, t = cae * RAD, f = fp * RAD;
        var pie = { punta: [Math.sin(f) * Math.cos(t), -Math.sin(t), Math.cos(f) * Math.cos(t)], arriba: [Math.sin(f) * Math.sin(t), Math.cos(t), Math.cos(f) * Math.sin(t)] };
        var con = function (y) { var d = Math.sqrt(L * L - (c[1] - y) * (c[1] - y)); return sobre(Q, { pi: { a: [c[0] + d * Math.sin(r), y, c[2] + d * Math.cos(r)], polo: [Math.sin(r) * 0.3, 0.3, 1] }, ti: pie }); };
        return con(busca(function (y) { return bajoZapa(resolver(con(y)).i, 'i'); }, -0.1, 6, 34));
      };
      var apoyo = { suelo: [-9, 0], abre: 5 };
      P.de = dePie(); P.kp = alCentro(br(12)); P.c = enElCentro(br(14));
      P.f = alcanza(sobre({ pel: [-3.5, PIE - 10, -7], giro: [0, 3, 0], cab: [4, 0, 0], pd: apoyo }, br(26)), 0, 34, 0);
      P.l = alcanza(sobre({ pel: [-6, PIE - 10, -2], giro: [0, 6, 0], col: [0, -7, 0], cab: [2, 12, 4], pd: apoyo }, br(28)), 90, 30, 24);
      P.t = alcanza(sobre({ pel: [-3.5, PIE - 9, 5], giro: [0, 24, 0], cab: [-10, 0, 0], pd: apoyo }, br(24)), 180, 62, 0);
      var KD = ['td'], va = function (n, d) { return [[n, d, 'suave'], [n, 0.55], ['c', d - 0.15, 'suave'], ['c', 0.3, null, KD]]; };
      return {
        vista: [[-52, 12], [-8, 14]], rastro: 'ti', clavos: T2, clavosEn: { c: KD }, zoom: 0.9,
        posturas: P, inicio: 'de', encuadra: ['de', 'f', 'l', 't'],
        pasos: [{ sec: [['de', 0.6], ['kp', 0.4, 'entra'], ['c', 0.5, 'sale']], desde: 'de' },
                { sec: va('f', 1.6), desde: 'c' },
                { sec: va('l', 1.2).concat(va('t', 1.25)), desde: 'c' }]
      };
    })();

    /* los alcances a una pierna, en reloj: sobre una pierna, con la rodilla ligeramente flexionada, lleva la mano hacia delante todo lo
       lejos que puede, mirando hacia donde la lleva, y vuelve al centro; repite alcanzando en distintas direcciones, como las horas de un
       reloj (aquí: hacia las diez y hacia las dos). Alcanza con la mano contraria a la pierna de apoyo; el tronco se inclina desde la
       cadera y la pierna libre se va atrás, que es lo que lo equilibra; la otra mano, suelta */
    COREO['alcances-una-pierna-reloj'] = (function () {
      var P = {}, INC = 44, apoyo = { suelo: [-9, 0], abre: 5 };
      var centro = { bi: { e: 10, z: 30, g: 30, c: 26 }, bd: { e: 8, z: 90, g: 90, c: 12 }, m: SUELTA };
      /* inclinado «INC» grados y vuelto «rum» grados hacia su izquierda (la mitad, la cadera; la otra mitad, la cintura): la mano izquierda,
         estirada hacia delante del pecho y algo hacia abajo; la pierna izquierda, atrás, en línea con el tronco y con la rodilla algo doblada */
      var alcance = function (rum) {
        var k = Math.sin(INC * RAD), g = rum * RAD;
        var Q = { pel: [-3.5 - 4 * Math.sin(g), PIE - 5.5, -13 * k], giro: [rum * 0.5, INC, 0], col: [4, 0, rum * 0.5], cab: [-24, rum * 0.25, 0], pd: apoyo, bd: { e: 28, z: 150, g: 150, c: 24 }, md: SUELTA };
        var E = resolver(Q), c = E.i.cad, a = (INC + 10) * RAD, at = aplicar(E.Bp, [0, -Math.cos(a - INC * RAD), -Math.sin(a - INC * RAD)]);
        Q = sobre(Q, { pi: { a: mas(c, por(at, 74.5)), polo: aplicar(E.Bp, [0, 0.2, 1]) }, ti: { tob: 26 } });
        var h = E.i.hom, dir = unidad(aplicar(E.Bt, [-0.12, 0.985, 0.13])), R = sobre(Q, { bi: { a: mas(h, por(dir, L_BRAZO - 0.5)), polo: [0.3, -1, 0] } });
        return sobre(R, { mi: manoHacia(R, 'i', dir, sinParte([0, -1, 0], dir), 'abierta') });
      };
      P.de = dePie(); P.kp = alCentro(SUELTO);
      P.c = sobreLaDerecha({ pi: { e: 10, z: 0, c: 66 }, ti: { tob: 4 } }, centro, 2.2);
      P.r12 = alcance(0); P.r10 = alcance(34); P.r2 = alcance(-34);
      var KD = ['td'], va = function (n, d) { return [[n, d, 'suave', KD], [n, 0.6, null, KD], ['c', d - 0.2, 'suave', KD], ['c', 0.3, null, KD]]; };
      return {
        vista: [[-56, 12], [-12, 16]], rastro: 'mi', clavos: T2, clavosEn: { c: KD, r12: KD, r10: KD, r2: KD }, zoom: 0.9,
        posturas: P, inicio: 'de', encuadra: ['de', 'r12', 'r10', 'r2'],
        pasos: [{ sec: [['de', 0.6], ['kp', 0.45, 'entra'], ['c', 0.7, 'sale']], desde: 'de' },
                { sec: va('r12', 1.6), desde: 'c' },
                { sec: va('r10', 1.2).concat(va('r2', 1.2)), desde: 'c', dura: 6.5 }]
      };
    })();

    /* ── con un balón ── La muñeca queda del centro del balón a lo que haga falta (se busca) para que la mano, tal como se dibuja, lo coja
       (los dedos, algo curvados, se le hunden 3 mm): conBalon, con el centro dicho en el mundo (en x = 0: las dos manos, a los lados);
       alCuerpo, con el centro, el codo y los dedos dichos en el tórax (el balón va con él). Como en 7e-accesorios.js */
    function conBalon(P, C, R, polo, dedos) {
      var d = unidad(dedos);
      var con = function (x) { return sobre(P, { b: { a: [C[0] + R + x, C[1] - D.mano * d[1], C[2] - D.mano * d[2]], polo: polo }, m: { tipo: 'abierta', palma: [-1, 0, 0], dedos: d } }); };
      return con(busca(function (x) { return huecoPelota(resolver(con(x)), [['mano', 'i']], C, R); }, -0.3, -2, 7));
    }
    function alCuerpo(P, c, R, polo, dedos) {
      var E0 = resolver(P), Bt = E0.Bt, d = unidad(dedos), dm = aplicar(Bt, d), C = mas(E0.tor, aplicar(Bt, c));
      var con = function (x) {
        return sobre(P, { b: { a: [c[0] + R + x, c[1] - D.mano * d[1], c[2] - D.mano * d[2]], en: 'torax', polo: polo },
          mi: { tipo: 'abierta', palma: por(Bt[0], -1), dedos: dm }, md: { tipo: 'abierta', palma: Bt[0], dedos: dm } });
      };
      return con(busca(function (x) { return huecoPelota(resolver(con(x)), [['mano', 'i']], C, R); }, -0.3, -2, 7));
    }

    /* recoger un objeto del suelo a una pierna: de pie y erguido, con un objeto en el suelo delante de los pies (aquí, una pelota),
       mantiene el equilibrio sobre una pierna; dobla despacio la rodilla de apoyo, alineada con el segundo dedo del pie; baja a coger el
       objeto mientras estira la otra pierna hacia atrás para equilibrarse, y vuelve a ponerse de pie (con él en las manos).
       La pelota espera en su sitio hasta que las manos llegan a ella (reposoEn). Para llegar al suelo sin doblar más la rodilla, el
       tronco baja algo más que la horizontal, y la pierna de atrás sube hasta ella */
    COREO['recoger-objeto-una-pierna'] = (function () {
      var R = 9, ZB = 31, C = [0, R, ZB], P = {}, apoyo = { suelo: [-9, 0], abre: 5 }, cuelgan = { b: { cuelga: [1, 2], largo: 49 }, m: SUELTA };
      /* sobre la derecha, con la cadera en [y, z] y el tronco inclinado «inc»; la pierna izquierda, atrás, a «pierna» grados de la
         vertical (90: horizontal) y doblada lo que deje «largo» (de la cadera al tobillo) */
      var con = function (y, z, inc, pierna, largo_, extra, tob) {
        var Q = sobre({ pel: [-3.5, y, z], giro: [0, inc, 0], cab: [-inc * 0.32, 0, 0], pd: apoyo }, extra || {}), c = resolver(Q).i.cad, a = pierna * RAD;
        return sobre(Q, { pi: { a: mas(c, por([0, -Math.cos(a), -Math.sin(a)], largo_)), polo: [0, -Math.sin(a) * 0.6, 1] }, ti: { tob: tob == null ? 20 : tob } });
      };
      P.de = dePie(); P.kp = alCentro(SUELTO); P.c = enElCentro(SUELTO, 1.2);
      P.q = con(PIE - 9.5, -6.5, 18, 32, 61, sobre(cuelgan, { cab: [8, 0, 0] }), 4);
      P.m = con(PIE - 12.5, -10, 62, 66, 77, cuelgan);
      P.g = conBalon(con(PIE - 16.5, -14, 97, 89, 77.7, { cab: [-34, 0, 0] }), C, R, [1, 0.2, -0.6], [0, -0.64, 0.77]);
      /* de vuelta, con la pelota: a media subida, sobre una pierna y de pie */
      var lleva = function (Q, y, z) { return alCuerpo(Q, [0, y, z + R], R, [0.8, -1, 0.1], [0, -0.45, 0.89]); };
      P.mb = lleva(con(PIE - 12, -9.5, 58, 62, 77, {}), -4, 22);
      P.qb = lleva(con(PIE - 7, -5, 14, 30, 62, {}, 4), -3, 15);
      P.cb = lleva(enElCentro({}, 1.2), -3, 14.5);
      P.kb = lleva(alCentro({}), -3, 14.5);
      P.fb = lleva(dePie({}), -3, 14.5);
      var KD = ['td'], S = function (l) { return l.map(function (q) { return [q[0], q[1], q[2], KD]; }); };
      return {
        vista: [[-58, 12], [-104, 14]], rastro: 'pel', esfuerzo: [], clavos: T2, clavosEn: { c: KD, q: KD, g: KD, cb: KD }, zoom: 0.88,
        material: [['balon_medicinal', { radio: R, reposo: [C[0], C[2]], reposoEn: ['de', 'kp', 'c', 'q', 'm'] }]],
        posturas: P, inicio: 'de', encuadra: ['de', 'g', 'q'],
        pasos: [{ sec: [['de', 0.8], ['kp', 0.45, 'entra'], ['c', 0.6, 'sale']], desde: 'de' },
                { sec: [['q', 2.0, 'suave']], desde: 'c' },
                { sec: S([['m', 0.9, 'entra'], ['g', 1.0, 'sale'], ['g', 0.55], ['mb', 0.85, 'entra'], ['qb', 0.85, 'sale']]).concat([['cb', 0.8, 'suave'], ['cb', 0.3, null, KD], ['kb', 0.45, 'entra'], ['fb', 0.4, 'sale']]), desde: 'q' }]
      };
    })();

    /* ══════════════════════════════ DE LADO ══════════════════════════════
       Se desplaza de lado (hacia su izquierda, +X, o hacia su derecha) mirando al frente, y vuelve: anda de verdad, no en el sitio. Cada
       movimiento lleva un pie de donde está a otro sitio por el aire: la postura a medio camino (…m) y la de llegada; los dos tobillos
       van clavados a su camino, el del pie que viaja también (va en línea recta de una postura a otra). La cadera queda entre los dos pies
       (con uno en el aire, sobre el que apoya), a la altura que se diga y nunca más alta de lo que dejan las piernas. Los pies miran
       siempre al frente, gire lo que gire la cadera (rumbo: 0).
       lateral(o) → { P, S, quieto(extra), mueve(k, hasta, q), gira(g) }.
         o: pies: { i: [x, z], d: [x, z] }, alto, lean, col, cab, talon, abre, cede (lo que baja la cadera con un pie en el aire; negativo,
            sube: un botecito), tm, tl, pausa, cuadra (cuánto deshace la cintura el giro de la cadera: 1, los hombros no giran),
            brazos(tipo: 'm' | 'l', k, postura) → lo que se le pone encima, pre (el prefijo de los nombres)
         mueve(k, hasta, q): q.antes (uno o varios puntos de paso antes del de en medio), q.alto (lo que sube el tobillo: 6), q.por (cuánto se aparta hacia delante, +, o hacia atrás, −, a medio
            camino: para cruzar por delante o por detrás del otro pie), q.a (el tobillo a medio camino, si se quiere decir entero),
            q.polo, q.pie (el pie en el aire), q.gira (el giro de la cadera al llegar), q.tm, q.tl, q.pausa, q.extraM, q.extra */
    function lateral(o) {
      var P = {}, S = { i: o.pies.i.slice(), d: o.pies.d.slice() }, n = 0, giro = 0, pre = o.pre || 'q';
      var postura = function (aire, extra) {
        var px = (S.i[0] + S.d[0]) / 2, pz = (S.i[1] + S.d[1]) / 2 * 0.6 + (o.dz || 0), y = o.alto, Q;
        if (aire) { var s = aire.k === 'i' ? 'd' : 'i', sg = s === 'i' ? 1 : -1; px = (S[s][0] - sg * 6.5) * 0.6 + (S[s][0] + aire.a[0]) / 2 * 0.4; pz = S[s][1] * 0.7 + (o.dz || 0); y -= (o.cede || 0); }
        ['i', 'd'].forEach(function (k) {
          if (aire && aire.k === k) return;
          var sg = k === 'i' ? 1 : -1, dx = S[k][0] - (px + sg * D.caderaX), dz = S[k][1] - pz;
          y = Math.min(y, D.tobillo + Math.sqrt(Math.max(1, 77.4 * 77.4 - dx * dx - dz * dz)));
        });
        Q = { pel: [px, y, pz], giro: [giro, o.lean || 0, 0], col: [o.col || 0, 0, -giro * (o.cuadra == null ? 1 : o.cuadra)], cab: [-(o.lean || 0) * 0.7 + (o.cab || 0), 0, 0] };
        ['i', 'd'].forEach(function (k) {
          var sg = k === 'i' ? 1 : -1;
          if (aire && aire.k === k) { Q['p' + k] = { a: aire.a, polo: aire.polo || [0.1 * sg, 0.15, 1] }; Q['t' + k] = aire.pie || (k === 'i' ? alAire(3, 0.1) : reflejo(alAire(3, 0.1))); }
          else Q['p' + k] = { suelo: [S[k][0], S[k][1]], abre: (o.abre == null ? 4 : o.abre), rumbo: 0, talon: o.talon || 0, polo: [0.1 * sg, 0.1, 1] };
        });
        return sobre(Q, extra || {});
      };
      var con = function (tipo, k, Q) { return o.brazos ? sobre(Q, o.brazos(tipo, k, Q)) : Q; };
      var R = { P: P, S: S };
      R.quieto = function (nombre, extra) { P[nombre] = con('l', null, postura(null, extra)); return nombre; };
      R.gira = function (g) { giro = g; };
      R.mueve = function (k, hasta, q) {
        q = q || {}; n++;
        var de = S[k], nm = pre + n + 'm', nl = q.llega || (pre + n), g0 = giro, g1 = q.gira == null ? giro : q.gira;
        var mid = q.a || [(de[0] + hasta[0]) / 2, D.tobillo + (q.alto == null ? 6 : q.alto), (de[1] + hasta[1]) / 2 + (q.por || 0)];
        var r = [];
        /* q.antes: otro punto de paso, antes del de en medio (el pie que sale de detrás del otro: primero se aparta, bajo, y después sube) */
        if (q.antes) (q.antes[0].length ? q.antes : [q.antes]).forEach(function (pt, j, l) {
          giro = g0 + (g1 - g0) * 0.5 * (j + 1) / (l.length + 1);
          P[pre + n + 'n' + (j || '')] = con('m', k, postura({ k: k, a: pt }, q.extraM)); r.push([pre + n + 'n' + (j || ''), q.tn || (q.tm || o.tm || 0.3) * 0.7, j ? 'lineal' : 'entra', T2]);
        });
        giro = (g0 + g1) / 2;
        P[nm] = con('m', k, postura({ k: k, a: mid, polo: q.polo, pie: q.pie }, q.extraM));
        S[k] = hasta.slice(); giro = g1;
        if (!q.llega) P[nl] = con('l', k, postura(null, q.extra));
        r.push([nm, q.tm || o.tm || 0.3, q.antes ? 'lineal' : 'entra', T2], [nl, q.tl || o.tl || 0.3, 'sale', T2]);
        var pa = q.pausa == null ? o.pausa : q.pausa;
        if (pa) r.push([nl, pa, null, T2]);
        return r;
      };
      return R;
    }
    function juntar(listas) { var r = []; listas.forEach(function (l) { r = r.concat(l); }); return r; }

    /* unas piedrecillas en la arena, quietas, de x0 a x1 (por detrás y por delante de por donde pisa): para que se vea que se desplaza
       (el material pista sin «av»: no se mueve) */
    function arena(x0, x1) {
      var m = [], r = 13, az = function () { r = (r * 16807) % 2147483647; return r / 2147483647; }, x;
      for (x = x0; x <= x1; x += 24) m.push([-48 - 34 * az(), x + 12 * az(), 1.5 + 1.9 * az()], [46 + 40 * az(), x + 9 + 12 * az(), 1.5 + 1.9 * az()]);
      return ['pista', { marcas: m, periodo: 1e6 }];
    }
    /* la misma postura, dada la vuelta (180°) alrededor de la vertical que pasa por x = cx, z = 0: todo lo dicho en el mundo */
    function girada(Q, cx) {
      var R = {}, k, pt = function (a) { return [2 * cx - a[0], a[1], -a[2]]; }, vec = function (v) { return [-v[0], v[1], -v[2]]; };
      for (k in Q) R[k] = Q[k];
      R.pel = pt(Q.pel); R.giro = [(Q.giro ? Q.giro[0] : 0) + 180, Q.giro ? Q.giro[1] : 0, Q.giro ? Q.giro[2] : 0];
      ['pi', 'pd'].forEach(function (q) {
        var a = Q[q], n = {}, j; if (!a) return;
        for (j in a) n[j] = a[j];
        if (a.suelo) { n.suelo = [2 * cx - a.suelo[0], -a.suelo[1]]; n.rumbo = (a.rumbo || 0) + 180; }
        if (a.a) n.a = pt(a.a);
        if (a.polo) n.polo = vec(a.polo);
        R[q] = n;
      });
      ['ti', 'td'].forEach(function (q) { var a = Q[q]; if (a && a.punta) R[q] = { punta: vec(a.punta), arriba: vec(a.arriba), flex: a.flex }; });
      return R;
    }
    /* la media vuelta en el sitio, deprisa: de mirar a +Z a mirar a −Z (o al revés: «de» = 180), girando hacia su izquierda sobre la
       parte delantera de los pies, alrededor de x = cx; los pies, a «w» del centro. Añade a P las dos posturas de en medio (pre1, pre2;
       «base(g)» da el cuerpo con ese rumbo) y devuelve los tramos hasta «llega».
       (Nota 84) sentido −1: hacia su derecha (de «de» a «de» − 180). Los que van y vuelven de lado tienen la cámara delante y a su
       derecha: al darse la vuelta pasa al otro lado por −90 (idaYVuelta, 70-coreografias.js), así que la primera media vuelta va de 0 a
       −180 por −90, de cara a ella, y la segunda, de 180 a 360 por 270, que es otra vez de cara a −X */
    function mediaGiro(P, pre, cx, w, de, base, llega, seg, sentido) {
      [60, 120].forEach(function (g, i) {
        g *= sentido === -1 ? -1 : 1;
        var t = (de + g) * RAD, c = Math.cos(t), sn = Math.sin(t), Q = base(de + g);
        P[pre + (i + 1)] = sobre(Q, { pel: [cx, Q.pel[1] + 1.2, 0], pi: { suelo: [cx + w * c, -w * sn], abre: 2, rumbo: de + g, talon: 16 }, pd: { suelo: [cx - w * c, w * sn], abre: 2, rumbo: de + g, talon: 16 } });
      });
      var d = (seg || 0.45) / 5;
      return [[pre + '1', 2 * d, 'entra', T2], [pre + '2', d, 'lineal', T2], [llega, 2 * d, 'sale', T2]];
    }

    /* caminar de lado: de pie, con los pies juntos y las rodillas algo flexionadas; da un paso lateral lento y controlado con un pie y
       después junta el otro, sin dejar caer la cadera (va siempre a la misma altura y sin ladearse); avanza así de un lado a otro de la
       habitación y vuelve hacia el otro lado */
    COREO['caminar-de-lado'] = (function () {
      var PASO = 30, N = 3, W = lateral({ pies: { i: [6, 0], d: [-6, 0] }, alto: PIE - 3.2, lean: 2, abre: 3, tm: 0.55, tl: 0.6, pausa: 0.16, brazos: function () { return { b: aLosLados(10), m: SUELTA }; } });
      var rep = [], i;
      W.quieto('a');
      for (i = 0; i < N; i++) rep = rep.concat(W.mueve('i', [W.S.i[0] + PASO, 0], { alto: 5 }), W.mueve('d', [W.S.d[0] + PASO, 0], { alto: 5 }));
      rep.push([rep[rep.length - 1][0], 0.35, null, T2]);
      for (i = 0; i < N; i++) rep = rep.concat(W.mueve('d', [W.S.d[0] - PASO, 0], { alto: 5 }), W.mueve('i', [W.S.i[0] - PASO, 0], i === N - 1 ? { alto: 5, llega: 'a' } : { alto: 5 }));
      rep.push(['a', 0.35, null, T2]);
      W.P.de = dePie({ b: aLosLados(10), m: SUELTA }); W.P.de.p = { suelo: [6, 0], abre: 3 };
      return {
        vista: [[-18, 10], [-64, 12]], rastro: 'pel', clavos: T2, sinCuenta: true, zoom: 0.92, material: [arena(-40, PASO * N + 40)],
        posturas: W.P, inicio: 'a', encuadra: ['a', 'de', 'q' + (2 * N)],
        rep: rep,
        pasos: [{ sec: [['de', 0.9], ['a', 1.1, 'suave']], desde: 'de' }, { rep: 0 }, 'rep']
      };
    })();

    /* el desplazamiento lateral: de lado al sentido de la marcha, con los pies al ancho de los hombros, algo agachado, los codos doblados a
       90 grados y las palmas hacia delante; da un paso lateral con la pierna que guía y acerca a ella la otra, con los pies paralelos, las
       puntas al frente y el peso sobre la parte delantera de los pies; mira siempre hacia el mismo lado: recorre un tramo hacia un lado y
       vuelve hacia el otro, con el abdomen firme; y va más rápido cuando domina el gesto (la segunda ida y vuelta) */
    function enGuardia(Q) {
      var R = sobre(Q, { b: aTorax(D.hombroX + 4, HY - 6, 27, [1, -0.75, -0.25]), hom: [0, 1] });
      return sobre(R, { mi: manoHacia(R, 'i', [0, 0.9, 0.44], [0, -0.44, 0.9], 'abierta'), md: manoHacia(R, 'd', [0, 0.9, 0.44], [0, -0.44, 0.9], 'abierta') });
    }
    COREO['desplazamiento-lateral'] = (function () {
      var PASO = 34, N = 3, ANCHO = 19;
      var W = lateral({ pies: { i: [ANCHO, 0], d: [-ANCHO, 0] }, alto: PIE - 13, lean: 22, col: 4, cab: 3, talon: 9, abre: 1, cede: -1.2, brazos: function (t, k, Q) { return enGuardia(Q); } });
      var rep = [], i, ida = function (t, ultima) {
        var q = { alto: 5, tm: t, tl: t };
        for (i = 0; i < N; i++) rep = rep.concat(W.mueve('i', [W.S.i[0] + PASO, 0], q), W.mueve('d', [W.S.d[0] + PASO, 0], q));
        rep.push([rep[rep.length - 1][0], 0.22, null, T2]);
        for (i = 0; i < N; i++) rep = rep.concat(W.mueve('d', [W.S.d[0] - PASO, 0], q), W.mueve('i', [W.S.i[0] - PASO, 0], ultima && i === N - 1 ? { alto: 5, tm: t, tl: t, llega: 'a' } : q));
        rep.push([rep[rep.length - 1][0], 0.22, null, T2]);
      };
      W.quieto('a');
      ida(0.21); ida(0.15, true);
      W.P.de = dePie(); W.P.de.p = { suelo: [ANCHO, 0], abre: 4 };
      return {
        vista: [[-16, 12], [-62, 12]], rastro: 'pel', clavos: T2, sinCuenta: true, zoom: 0.84, material: [arena(-50, PASO * N + 60)],
        posturas: W.P, inicio: 'a', encuadra: ['a', 'de', 'q' + (2 * N)],
        rep: rep,
        pasos: [{ sec: [['de', 0.9], ['a', 1.2, 'suave']], desde: 'de' }, { rep: 0 }, 'rep']
      };
    })();

    /* la misma postura, corrida «dx» hacia su izquierda (lo dicho en el mundo) */
    function corridaX(Q, dx) {
      var R = {}, k, tr = function (q) { var n = {}, j; for (j in q) n[j] = q[j]; if (q.suelo) n.suelo = [q.suelo[0] + dx, q.suelo[1]]; if (q.a && !q.en) n.a = [q.a[0] + dx, q.a[1], q.a[2]]; return n; };
      for (k in Q) R[k] = Q[k];
      R.pel = [Q.pel[0] + dx, Q.pel[1], Q.pel[2]]; ['pi', 'pd'].forEach(function (q) { if (Q[q]) R[q] = tr(Q[q]); });
      return R;
    }
    function duraDe(sec) { var t = 0; sec.forEach(function (q) { t += q[1]; }); return t; }
    /* el brazo izquierdo, como al correr: de atrás (f = −1) a delante (f = 1), con el codo en ángulo recto (como en 7h-piernas-sin-material.js) */
    function brazoCorre(f) {
      var t = (2.5 + 37.5 * f) * RAD, c = t + (75 + 15 * f) * RAD, x = 19 - 5 * f;
      return { a: [x + 2, D.hombroY - D.brazo * Math.cos(t) - D.antebrazo * Math.cos(c), D.brazo * Math.sin(t) + D.antebrazo * Math.sin(c)], en: 'torax', polo: [0.3, -0.2, -1] };
    }
    function brazosCorre(i, d) { return { bi: brazoCorre(i), bd: reflejo(brazoCorre(d)), m: SUELTA }; }
    /* un pie en el aire con la punta hacia arriba «g» grados (la rodilla, alta) */
    function puntaArriba(g) { var r = g * RAD; return { punta: [0, Math.sin(r), Math.cos(r)], arriba: [0, Math.cos(r), -Math.sin(r)] }; }

    /* el paso cruzado lateral: se desplaza de lado cruzando un pie por delante del otro; después lleva el otro pie a su lado para
       juntarlo y sigue avanzando; los pasos, pequeños (cuanto más cortos, más trabaja el equilibrio; si lo necesita, puede apoyar los
       dedos en una pared); y repite hacia el otro lado. El pie que cruza rodea la punta del otro y se posa pasado él, un
       palmo más adelante; el otro sale de detrás y se pone a su lado. Al acabar cada tramo, los pies se igualan.
       (Nota 81; Jerome: «si es necesario usar la pared o barandilla tiene que aparecer en el vídeo».) La pared va delante de él, a lo largo
       de por donde se desplaza: de frente (que es desde donde se ve cómo cruza los pies) queda entre él y la cámara y no se pinta, como
       todas (una pared no tapa a Jérôme). Así que el paso 3, el que la nombra, se ve desde detrás (vistaB): levanta las manos, apoya las
       yemas en ella y sigue desplazándose con las manos en la pared (van con los hombros: resbalan por ella); al acabar las baja y la
       cámara vuelve delante para el otro lado. Las posturas de ese paso son las mismas de la ida, con las manos en la pared (…w) */
    COREO['paso-cruzado-lateral'] = (function () {
      var AV = 23.5, CR = 10.5, ZC = 17, N = 4;
      var W = lateral({ pies: { i: [6.5, 0], d: [-6.5, 0] }, alto: PIE - 2.4, lean: 1, abre: 3, tm: 0.5, tl: 0.55, pausa: 0.14, brazos: function () { return { b: { e: 11, z: 90, g: 90, c: 14 }, m: SUELTA }; } });
      var cruza = function (dir) {
        var k1 = dir > 0 ? 'i' : 'd', k2 = dir > 0 ? 'd' : 'i', x1 = W.S[k1][0];
        return [W.mueve(k2, [x1 + dir * CR, ZC], { a: [x1 + dir * 3.5, D.tobillo + 10.5, 31], gira: dir * 9 }),
                W.mueve(k1, [x1 + dir * AV, 0], { antes: [x1 - dir * 1, D.tobillo + 5, -9], tn: 0.3, a: [x1 + dir * 13, D.tobillo + 5.5, -9.5], tm: 0.34, gira: 0, tl: 0.42 })];
      };
      var iguala = function (dir, llega) { var k2 = dir > 0 ? 'd' : 'i'; return W.mueve(k2, [W.S[k2][0], 0], { alto: 4, tm: 0.3, tl: 0.3, pausa: 0.5, llega: llega }); };
      var i, c1, ida = [], vuelta = [];
      W.quieto('a');
      c1 = cruza(1);
      for (i = 1; i < N; i++) ida = ida.concat(juntar(cruza(1)));
      ida = ida.concat(iguala(1));
      for (i = 0; i < N; i++) vuelta = vuelta.concat(juntar(cruza(-1)));
      vuelta = vuelta.concat(iguala(-1, 'a'));
      var t1 = duraDe(c1[0]) + duraDe(c1[1]);
      /* la pared, por delante de donde pasa por el aire el pie que cruza; y las yemas en ella: la muñeca, a lo que mide la mano en tienda */
      var ZW = 56, P = W.P, YEMAS = { tipo: 'yemas', palma: [0, 0, 1], dedos: [0, 1, 0] }, ladoB = {}, enB = [];
      var conManos = function (Q, d) {
        var E = resolver(Q), c = {};
        ['i', 'd'].forEach(function (k) { var sg = k === 'i' ? 1 : -1, h = E[k].hom; c['b' + k] = { a: [h[0] + sg * 4, h[1] - 10, ZW - d], polo: [sg * 0.7, -1, -0.4] }; c['m' + k] = YEMAS; });
        return sobre(Q, c);
      };
      /* a qué distancia de la pared va la muñeca para que la mano (las yemas, que es lo que más sale) la toque sin meterse: 2 mm */
      var DM = busca(function (d) { var E = resolver(conManos(P.q2, d)); return manoAPlano(E.i, E.S.m.i, [0, 0, ZW], [0, 0, -1]); }, 0.2, 2, 26);
      /* con las manos clavadas a su camino (de un sitio de la pared a otro, en línea recta): sueltas, entre postura y postura se metían en ella */
      var M2 = ['mi', 'md'];
      var idaW = ida.map(function (q) { var n = q[0] + 'w'; if (!P[n]) { P[n] = conManos(P[q[0]], DM); ladoB[n] = 1; enB.push(n); } return [n, q[1], q[2], (q[3] || T2).concat(M2)]; });
      P.q2w = conManos(P.q2, DM); ladoB.q2w = 1;
      var ultima = ida[ida.length - 1][0];
      /* (nota 129) la cámara se va detrás de él, y vuelve, repartida también por el tramo de al lado: al poner las manos en la pared
         llega al 70 % del camino (la pared, que solo se pinta de cara, ya se ve) y acaba en el primer paso; y empieza a volver en el
         último, antes de quitarlas. En el segundo que tarda en ponerlas (y en los 0,9 de quitarlas) barría 128° de golpe, a 131 y 146°/s */
      ladoB.q2w = 0.7; ladoB[idaW[0][0]] = 0.85; ladoB[idaW[idaW.length - 3][0]] = 0.85; ladoB[ultima + 'w'] = 0.7;
      /* y en las vistas de ese lado tiene que seguir cabiendo el recorrido entero, de la primera postura con las manos en la pared a la
         última. Esas dos son ahora de paso (la cámara aún va, o ya vuelve) y encuadraB solo admite las que son del segundo lado del
         todo: van con otro nombre («e»), que no sale en ningún tramo. Son las mismas posturas: el encuadre no cambia */
      P.q2e = P.q2w; P[ultima + 'e'] = P[ultima + 'w']; ladoB.q2e = 1; ladoB[ultima + 'e'] = 1;
      return {
        vista: [[-18, 12], [-64, 12]], vistaB: [[-150, 14], [-116, 12]], ladoB: ladoB, rastro: 'pel', clavos: T2, sinCuenta: true, zoom: 0.9,
        material: [arena(-40, AV * N + 50), ['pared', { x: AV * N / 2, z: ZW, normal: [0, 0, -1], ancho: 340, soloDeCara: true }]],
        posturas: P, inicio: 'a', encuadra: ['a', 'q' + (2 * N)], encuadraB: ['q2e', ultima + 'e'],
        rep: c1[0].concat(c1[1], ida, vuelta),
        pasos: [{ sec: [['a', 0.7]].concat(c1[0]), desde: 'a' }, { sec: c1[1], desde: 'q1' },
                { sec: [['q2w', 1.0, 'suave', T2]].concat(idaW, [[ultima, 0.9, 'suave', T2]]), desde: 'q2', dura: Math.ceil((1.9 + duraDe(ida)) * 10) / 10 + 0.3 },
                { rep: t1 + duraDe(ida), dura: Math.ceil(duraDe(vuelta) * 10) / 10 + 0.3 }]
      };
    })();

    /* la carioca: de lado al sentido de la marcha, algo agachado, con la espalda recta y los brazos a los lados; avanza de lado: cruza la
       pierna de atrás por delante de la que guía; en el paso siguiente, esta pasa por detrás para descruzarlas; luego la de atrás cruza
       por detrás y, en el cuarto paso, la que guía pasa por delante para descruzarlas; repite el ciclo levantando los pies y moviéndose
       sobre la parte delantera del pie, con la espalda recta y el tronco perpendicular a la dirección de la marcha (la cadera gira con
       cada cruce y la cintura lo deshace: los hombros no giran); aumenta la velocidad cuando domina el gesto y lo hace hacia los dos lados */
    function cariocas(o) {
      var A = o.A, C = o.C, ZX = o.ZX, G = o.G == null ? 26 : o.G;
      var W = lateral(une({ pies: { i: [A / 2, 0], d: [-A / 2, 0] }, alto: PIE - 8, lean: 12, col: 2, cab: 2, talon: 11, abre: 2, cede: -0.8 }, o.estilo || {}));
      /* por delante (lado = 1) o por detrás (−1): la pierna de atrás cruza y se posa pasado el pie que guía; q: lo que se le quiera decir */
      W.cruza = function (dir, lado, q) {
        var k1 = dir > 0 ? 'i' : 'd', k2 = dir > 0 ? 'd' : 'i', x1 = W.S[k1][0];
        return W.mueve(k2, [x1 + dir * C, lado * ZX], une({ a: [x1 + dir * (lado > 0 ? 4 : 6.5), D.tobillo + (o.alto || 9) + 2, lado > 0 ? 29 : -30], gira: dir * lado * G }, q || {}));
      };
      /* la que guía sale de detrás (o de delante) y da su paso de lado */
      W.sale = function (dir, q) {
        var k1 = dir > 0 ? 'i' : 'd', k2 = dir > 0 ? 'd' : 'i', lado = W.S[k2][1] > 0 ? 1 : -1;
        return W.mueve(k1, [W.S[k2][0] + dir * A, 0], une({ a: [W.S[k1][0] - dir * 1, D.tobillo + (o.alto || 9), -14 * lado], gira: 0 }, q || {}));
      };
      W.iguala = function (dir, q) { var k2 = dir > 0 ? 'd' : 'i'; return W.mueve(k2, [W.S[k2][0], 0], une({ alto: 4 }, q || {})); };
      return W;
    }
    COREO.carioca = (function () {
      var brazos = function () { return { b: { e: 34, z: 86, g: 86, c: 30 }, m: SUELTA }; };
      var W = cariocas({ A: 26, C: 10, ZX: 15, estilo: { brazos: brazos } }), lento = [], rep = [];
      var ciclo = function (dir, t, pausa) { var q = { tm: t, tl: t, pausa: pausa }; return juntar([W.cruza(dir, 1, q), W.sale(dir, q), W.cruza(dir, -1, q), W.sale(dir, q)]); };
      var tramo = function (dir, n, t, pausa, llega) { var r = [], i; for (i = 0; i < n; i++) r = r.concat(ciclo(dir, t, pausa)); return r.concat(W.iguala(dir, { tm: t, tl: t, pausa: 0.3, llega: llega })); };
      W.quieto('a');
      lento = tramo(1, 1, 0.62, 0.3).concat(tramo(-1, 1, 0.5, 0.12, 'a'));
      rep = tramo(1, 2, 0.27, 0).concat(tramo(-1, 2, 0.27, 0, 'a'), tramo(1, 2, 0.18, 0), tramo(-1, 2, 0.18, 0, 'a'));
      W.P.de = dePie(); W.P.de.p = { suelo: [14, 0], abre: 4 };
      return {
        vista: [[-38, 13], [-8, 12]], rastro: 'pel', clavos: T2, sinCuenta: true, zoom: 0.94, material: [arena(-50, 200)],
        posturas: W.P, inicio: 'a', encuadra: ['a', 'de'].concat(Object.keys(W.P).filter(function (k, i) { return i % 7 === 0; })),
        rep: rep,
        pasos: [{ sec: [['de', 0.9], ['a', 1.2, 'suave']], desde: 'de' }, { sec: lento, desde: 'a', dura: duraDe(lento) + 0.4 }, { rep: 0 }, 'rep']
      };
    })();

    /* con elevación de rodilla: de lado al sentido de la marcha, cruza la pierna de atrás por detrás de la que guía y da un paso lateral
       con esta para volver a la posición inicial; cruza después la pierna de atrás por delante, subiendo la rodilla hacia el pecho, y
       vuelve a dar un paso lateral con la que guía; sigue así hasta el final del tramo y vuelve mirando hacia el otro lado (da media
       vuelta: a la vuelta guía la misma pierna; son las mismas posturas, giradas 180° sobre el centro del tramo) */
    COREO['carioca-elevacion-rodilla'] = (function () {
      var A = 26, C = 10, brazos = function () { return { b: { e: 30, z: 84, g: 84, c: 34 }, m: SUELTA }; };
      var W = cariocas({ A: A, C: C, ZX: 15, G: 22, estilo: { brazos: brazos, alto: PIE - 6, lean: 8 } });
      var rodilla = function (x1) { return { a: [x1 + 3, D.tobillo + 41, 31], polo: [0.25, 0.5, 1], pie: reflejo(puntaArriba(8)), tm: 0.36, tl: 0.34, extraM: { col: [5, 0, 0] } }; };
      var ciclo = function () { var q = { tm: 0.3, tl: 0.3 }; return juntar([W.cruza(1, -1, q), W.sale(1, q), W.cruza(1, 1, rodilla(W.S.i[0])), W.sale(1, q)]); };
      W.quieto('a');
      var ida = ciclo().concat(ciclo(), W.iguala(1, { tm: 0.2, tl: 0.2, pausa: 0.2 })), fin = ida[ida.length - 1][0], DX = W.S.i[0] - A / 2, P = W.P, n, vuelta;
      /* (nota 129) las tres pausas de junto a las medias vueltas (antes de cada una y después de la primera), con otro nombre: son la
         misma postura que la que las precede (él no se mueve), pero la cámara, que cambia de lado repartida por los pasos de antes y de
         después, sigue moviéndose mientras él espera; con un solo nombre no puede llevar dos pesos y se paraba con él */
      P[fin + 'p'] = P[fin]; ida[ida.length - 1][0] = fin + 'p';
      for (n in W.P) P[n + 'r'] = girada(W.P[n], DX / 2);
      P.arp = P.ar; P.ap = P.a;
      var base = function (g) { return { pel: [0, PIE - 6.5, 0], giro: [g, 8, 0], col: [2, 0, 0], cab: [-4, 0, 0], b: { e: 30, z: 84, g: 84, c: 34 }, m: SUELTA }; };
      vuelta = ida.map(function (q) { return [q[0] + 'r', q[1], q[2], q[3]]; });
      var rep = ida.concat(mediaGiro(P, 'u', DX, A / 2, 0, base, 'ar', 0.6, -1), [['arp', 0.2, null, T2]], vuelta, mediaGiro(P, 'v', 0, A / 2, 180, base, 'ap', 0.6), [['a', 0.2, null, T2]]);
      /* (nota 84) a la vuelta mira a −Z: la cámara cambia de lado con él y lo ve de frente, como a la ida.
         (Nota 129) Y lo cambia repartido: en la primera media vuelta, desde el último paso lateral (cuatro tramos antes) hasta el primer
         medio paso de la vuelta (dos después); en la segunda, desde que iguala los pies (tres antes) hasta la pausa con la que acaba la
         repetición (uno después: lo que viene detrás es el primer paso de la ida, que es también el del principio del vídeo, cuando la
         cámara aún no se ha movido). En los 0,6 s de cada media vuelta barría 102° (162° con «Girar») */
      return idaYVuelta({
        vista: [[-38, 13], [-8, 12]], rastro: 'rodillas', clavos: T2, sinCuenta: true, zoom: 0.94, material: [arena(-50, DX + 60)],
        posturas: P, inicio: 'a', encuadra: ['a', fin, 'u1', 'q3m'],
        rep: rep,
        pasos: [{ rep: 0 }, 'rep', 'rep']
      }, [fin + 'p', 'ar'], [fin + 'pr', 'ap'], { reparte: [[4, 2], [3, 1]] });
    })();

    /* las rodillas altas en desplazamiento lateral: se desplaza de lado subiendo las rodillas, con la rodilla arriba y la punta del pie
       hacia arriba; mueve bien los brazos y mantiene el abdomen firme; va hasta el punto marcado y vuelve */
    COREO['rodillas-altas-laterales'] = (function () {
      var PASO = 17, N = 4, f = 0.85;
      var W = lateral({ pies: { i: [11, 0], d: [-11, 0] }, alto: PIE - 1.4, lean: 3, talon: 15, abre: 2, cede: -1.6, tm: 0.19, tl: 0.17,
        brazos: function (t, k) { return t === 'm' ? (k === 'i' ? brazosCorre(-f, f) : brazosCorre(f, -f)) : (k === 'i' ? brazosCorre(-0.25, 0.25) : k === 'd' ? brazosCorre(0.25, -0.25) : brazosCorre(0, 0)); } });
      var sube = function (k, dir) { var x = W.S[k][0]; return W.mueve(k, [x + dir * PASO, 0], { a: [x + dir * PASO * 0.55, D.tobillo + 37, 23], polo: [0, 0.4, 1], pie: puntaArriba(10) }); };
      var rep = [], i;
      W.quieto('a');
      for (i = 0; i < N; i++) rep = rep.concat(sube('i', 1), sube('d', 1));
      for (i = 0; i < N; i++) rep = rep.concat(sube('d', -1), sube('i', -1));
      rep[rep.length - 1][0] = 'a'; delete W.P['q' + (4 * N)];
      return {
        vista: [[-18, 12], [-66, 12]], rastro: 'rodillas', clavos: T2, sinCuenta: true, zoom: 0.9, material: [arena(-50, PASO * N + 60)],
        posturas: W.P, inicio: 'a', encuadra: ['a', 'q' + (2 * N), 'q1m'],
        rep: rep,
        pasos: [{ rep: 0 }, 'rep']
      };
    })();

    /* el skipping lateral con cruce: avanza de lado con skipping, subiendo recta la rodilla de la pierna que guía (que da su paso de
       lado); cruza la otra pierna por delante con la rodilla alta y sigue alternando así hasta el final del tramo (y vuelve, guiando la otra) */
    COREO['skipping-lateral-cruzado'] = (function () {
      var A = 24, C = 10, ZX = 15, N = 3, f = 0.85;
      var W = cariocas({ A: A, C: C, ZX: ZX, G: 20, estilo: { alto: PIE - 1.6, lean: 3, col: 0, cab: 0, talon: 15, cede: -1.6, tm: 0.2, tl: 0.18,
        brazos: function (t, k) { return t === 'm' ? (k === 'i' ? brazosCorre(-f, f) : brazosCorre(f, -f)) : (k === 'i' ? brazosCorre(-0.25, 0.25) : k === 'd' ? brazosCorre(0.25, -0.25) : brazosCorre(0, 0)); } } });
      var alta = function (k, x, z) { return { a: [x, D.tobillo + 37, z], polo: [0, 0.4, 1], pie: puntaArriba(10) }; };
      var par = function (dir) {
        var k1 = dir > 0 ? 'i' : 'd', k2 = dir > 0 ? 'd' : 'i', x1 = W.S[k1][0], x2 = W.S[k2][0], cruzada = W.S[k2][1] > 1;
        /* si la otra está cruzada por delante, la que guía sale primero de detrás de ella (baja) y después sube la rodilla, ya a su lado */
        var r = W.sale(dir, une(alta(k1, cruzada ? x2 + dir * (A - 4) : x1 + dir * 4, 22), cruzada ? { antes: [[x1 - dir * 2, D.tobillo + 7, -13], [x2 + dir * 13, D.tobillo + 15, -7]], tn: 0.1 } : {}));
        return r.concat(W.cruza(dir, 1, alta(k2, W.S[k1][0] - dir * 3, 31)));
      };
      var rep = [], i;
      W.quieto('a');
      for (i = 0; i < N; i++) rep = rep.concat(par(1));
      rep = rep.concat(W.sale(1, une(alta('i', W.S.d[0] + A - 4, 22), { antes: [[W.S.i[0] - 2, D.tobillo + 7, -13], [W.S.d[0] + 13, D.tobillo + 15, -7]], tn: 0.1 })), W.iguala(1, { tm: 0.14, tl: 0.14 }));
      for (i = 0; i < N; i++) rep = rep.concat(par(-1));
      rep = rep.concat(W.sale(-1, une(alta('d', W.S.i[0] - A + 4, 22), { antes: [[W.S.d[0] + 2, D.tobillo + 7, -13], [W.S.i[0] - 13, D.tobillo + 15, -7]], tn: 0.1 })), W.iguala(-1, { tm: 0.14, tl: 0.14, llega: 'a' }));
      return {
        vista: [[-36, 13], [-8, 12]], rastro: 'rodillas', clavos: T2, sinCuenta: true, zoom: 0.94, material: [arena(-50, 170)],
        posturas: W.P, inicio: 'a', encuadra: ['a'].concat(Object.keys(W.P).filter(function (k, i) { return i % 5 === 0; })),
        rep: rep,
        pasos: [{ rep: 0 }, 'rep']
      };
    })();

    /* el desplazamiento lateral con media vuelta: de lado al sentido de la marcha, se desplaza con pasos laterales rápidos; al acercarse a
       la mitad del tramo, da media vuelta rápida y sigue desplazándose de lado hasta el final (guiando ahora la otra pierna). La
       repetición: el tramo de ida y el de vuelta, cada uno con su media vuelta a la mitad */
    COREO['desplazamiento-lateral-con-giro'] = (function () {
      var PASO = 34, N = 2, ANCHO = 19, M = PASO * N, T = 0.17, P = {}, n;
      var hace = function (dir, pre) {
        var W = lateral({ pre: pre, pies: { i: [ANCHO, 0], d: [-ANCHO, 0] }, alto: PIE - 13, lean: 22, col: 4, cab: 3, talon: 9, abre: 1, cede: -1.2, tm: T, tl: T, brazos: function (t, k, Q) { return enGuardia(Q); } });
        var r = [], i, k1 = dir > 0 ? 'i' : 'd', k2 = dir > 0 ? 'd' : 'i';
        W.quieto(pre + '0');
        for (i = 0; i < N; i++) r = r.concat(W.mueve(k1, [W.S[k1][0] + dir * PASO, 0], { alto: 5 }), W.mueve(k2, [W.S[k2][0] + dir * PASO, 0], { alto: 5 }));
        return { P: W.P, sec: r };
      };
      var I = hace(1, 'i'), D_ = hace(-1, 'd');
      var pon = function (W, suf, f) { for (n in W.P) P[n + suf] = f(W.P[n]); return W.sec.map(function (q) { return [q[0] + suf, q[1], q[2], q[3]]; }); };
      var s1 = pon(I, 'a', function (Q) { return Q; });                              /* de 0 a M, mirando a +Z: guía la izquierda */
      var s2 = pon(D_, 'b', function (Q) { return girada(Q, M / 2); });              /* de M a 2M, mirando a −Z: guía la derecha */
      var s3 = pon(I, 'c', function (Q) { return girada(Q, M); });                   /* de 2M a M, mirando a −Z: guía la izquierda */
      var s4 = pon(D_, 'e', function (Q) { return corridaX(Q, M); });                /* de M a 0, mirando a +Z: guía la derecha */
      /* (las manos se dicen mirando al frente y giran con el cuerpo: dichas en el mundo con el cuerpo ya girado, las muñecas se retorcían) */
      var guardia0 = enGuardia({ pel: [0, PIE - 11, 0], giro: [0, 18, 0], col: [4, 0, 0], cab: [-10, 0, 0] });
      var base = function (g) { return sobre(guardia0, { giro: [g, 18, 0] }); };
      var fin1 = s1[s1.length - 1][0], fin2 = s2[s2.length - 1][0], fin3 = s3[s3.length - 1][0];
      s4[s4.length - 1][0] = 'i0a';
      var rep = s1.concat(mediaGiro(P, 'u', M, ANCHO, 0, base, 'd0b', 0.56, -1), s2, [[fin2, 0.3, null, T2]], s3, mediaGiro(P, 'v', M, ANCHO, 180, base, 'd0e', 0.56), s4, [['i0a', 0.3, null, T2]]);
      /* (nota 84) tras cada media vuelta la cámara cambia de lado con él: lo que hace mirando a −Z (s2 y s3) se ve de frente, como lo demás.
         (Nota 129) Y lo cambia repartido: desde el último paso lateral de antes de la media vuelta (cuatro tramos: el pie que guía y el
         que le sigue) hasta el primer pie del paso siguiente (dos tramos). Más antes que después porque la cámara va un poco por detrás
         de donde se le manda: así se le ve igual de ladeado al empezar a girar que al acabar. En el medio segundo de la media vuelta
         barría 105° (162° con «Girar») */
      return idaYVuelta({
        vista: [[-36, 13], [-8, 12]], rastro: 'pel', clavos: T2, sinCuenta: true, zoom: 0.94, material: [arena(-50, 2 * M + 60)],
        posturas: P, inicio: 'i0a', encuadra: ['i0a', fin1, fin2, 'u1'],
        rep: rep,
        pasos: [{ rep: 0 }, 'rep']
      }, [fin1, 'd0b'], [fin3, 'd0e'], { reparte: [4, 2] });
    })();

    /* ══════════════════════════════ EL GIRO Y LA ZANCADA ══════════════════════════════ */
    /* el giro y zancada con alcance al suelo: de pie, con las piernas separadas y las manos en la cintura; gira 90 grados a la izquierda
       pivotando sobre el pie derecho (sobre su parte delantera: el talón sube y gira) y da una zancada al frente con el izquierdo,
       llevando la mano derecha al suelo entre las piernas y el brazo izquierdo atrás; con la cabeza alineada con la columna, se levanta
       girando para volver a la posición inicial y repite hacia la derecha.
       Girado a su izquierda mira hacia +X; lo de su izquierda queda entonces hacia −Z. El pie derecho no se mueve del sitio: gira sobre
       su bola, que es lo que va clavado (su tobillo va de una postura a otra en línea recta: 15 cm) */
    COREO['giro-y-zancada'] = (function () {
      var X = 20, EN_CINTURA = { a: [16, 13, 6], en: 'pelvis', polo: [1, 0, -0.3] }, P = {};
      var a = { pel: [0, PIE - 1.2, 0], p: { suelo: [X, 0], abre: 8 }, b: EN_CINTURA, m: SUELTA };
      /* la bola del pie derecho, de pie; y dónde iría su tobillo, plano, mirando «g» grados a la izquierda */
      var BOLA = [-X - D.bola * Math.sin(8 * RAD), D.bola * Math.cos(8 * RAD)], atras = function (g, talon) { var r = g * RAD; return { suelo: [BOLA[0] - D.bola * Math.sin(r), BOLA[1] - D.bola * Math.cos(r)], abre: 0, rumbo: g, talon: talon, polo: [Math.sin(r), -0.5, Math.cos(r)] }; };
      /* al empezar a girar: el talón derecho, ya algo arriba (rueda sobre la bola: de plano a girado de un tirón, la zapatilla cortaba el
         suelo); el izquierdo, soltando el talón */
      var k = { pel: [0.5, PIE - 2.2, 0.8], giro: [14, 4, 0], cab: [-2, 0, 0], pd: atras(10, 20), pi: { suelo: [X, 0], abre: 8, talon: 22 }, b: EN_CINTURA, m: SUELTA };
      /* a medio giro: el peso, en el pie derecho, que ya gira; el izquierdo, en el aire, hacia donde va a pisar */
      var m = { pel: [3, PIE - 5, 2], giro: [48, 12, 0], col: [3, 0, 6], cab: [-6, 0, 0], pd: atras(44, 40), pi: { a: [34, D.tobillo + 9, -5], polo: [0.8, 0.3, 0.5] }, ti: { punta: [0.83, -0.18, 0.53], arriba: [0.15, 0.98, 0.1] },
        bi: { e: 26, z: 110, g: 110, c: 40 }, bd: { e: 28, z: 30, g: 30, c: 46 }, m: SUELTA };
      /* la zancada, hacia +X: el pie izquierdo, delante; la cadera, baja; el tronco, sobre el muslo de delante y vuelto hacia él; la mano
         derecha, de plano en el suelo entre las piernas, y el brazo izquierdo, atrás y arriba */
      var XD = 46, zancada = (function () {
        var Q = { pel: [XD - 37, 47, 2], giro: [90, 79, 0], col: [5, 0, 30], cab: [-12, 0, 0], hom: [0, 0],
          pi: { suelo: [XD, -7], abre: 3, rumbo: 90, polo: [1, 0.3, -0.1] }, pd: atras(90, 60) };
        Q = sobre(Q, { bd: { a: [XD - 6, ALTO_MUN, 6], polo: [-0.4, 0.3, 1] } });
        Q = sobre(Q, { md: une(manoHacia(Q, 'd', [1, 0, 0], [0, -1, 0], 'abierta'), apoyada([1, 0, 0])) });
        var h = resolver(Q).i.hom, u = unidad([-0.82, 0.52, -0.24]);
        Q = sobre(Q, { bi: { a: mas(h, por(u, L_BRAZO - 0.8)), polo: [0, -0.2, -1] } });
        return sobre(Q, { mi: manoHacia(Q, 'i', u, [0, 0, -1], 'abierta') });
      })();
      P.a = a; P.ki_ = k; P.mi_ = m; P.gi_ = zancada; P.kd_ = espejo(k); P.md_ = espejo(m); P.gd_ = espejo(zancada);
      var KI = ['ti', 'td', 'md'], KD = ['ti', 'td', 'mi'];
      var una = function (k, K) { return [['k' + k + '_', 0.24, 'entra'], ['m' + k + '_', 0.34, 'lineal'], ['g' + k + '_', 0.75, 'sale'], ['g' + k + '_', 0.9, null, K], ['m' + k + '_', 0.65, 'entra'], ['k' + k + '_', 0.32, 'lineal'], ['a', 0.28, 'sale'], ['a', 0.35]]; };
      return {
        vista: [[-14, 15], [-60, 13]], rastro: 'pel', esfuerzo: [4, 12], clavos: T2, clavosEn: { gi_: KI, gd_: KD }, zoom: 0.92,
        posturas: P, inicio: 'a', encuadra: ['a', 'gi_', 'gd_'],
        rep: una('i', KI).concat(una('d', KD)),
        pasos: ['a', { sec: una('i', KI).concat(una('i', KI).slice(0, 3)), desde: 'a' }, { rep: 2.23 }]
      };
    })();

    /* ══════════════════════════════ EL BLOQUE 20: TRES EQUILIBRIOS (dos, con los ojos cerrados) ══════════════════════════════ */
    /* (Son de la pantorrilla; van aquí porque usan lo de este archivo: de pie, sobre una pierna, los brazos cruzados.)
       Con los ojos cerrados el cuerpo se mece: dos posturas casi iguales (la cadera, un dedo a un lado y al otro; el tronco, un par de
       grados al contrario) entre las que va y viene despacio. Las dos son de ojos cerrados, y de una a otra no los abre.
       La pared «por si pierde el equilibrio» va a su izquierda, a un palmo del codo: no la toca */
    function mece(Q, dx, dz) { return sobre(Q, { pel: [Q.pel[0] + dx, Q.pel[1], Q.pel[2] + (dz || 0)], col: [0, -dx * 1.8, 0], cab: [0, 0, dx * 1.3] }); }
    var X_PARED = 42;

    /* a una pierna, con los brazos cruzados y los ojos cerrados: de pie junto a una pared; se apoya en una sola pierna, cruza los brazos
       sobre el pecho y cierra los ojos; mantiene el equilibrio cuanto puede (hasta 60 segundos por pierna) y cambia de pierna. Al cambiar,
       abre los ojos y los brazos siguen cruzados como estaban */
    COREO['apoyo-una-pierna-ojos-cerrados'] = (function () {
      var P = {}, arriba_ = { pi: { e: 16, z: 3, c: 86 }, ti: { tob: 20 } }, punta_ = { pi: { suelo: [9, 0], abre: 5, talon: 38 } };
      P.de = dePie();
      P.kp = sobreLaDerecha(punta_, SUELTO, 0.3);                      /* el talón, ya arriba; la punta, aún en el suelo */
      P.k = sobreLaDerecha(arriba_, SUELTO, 0.3);
      P.m = cruzando(sobreLaDerecha(arriba_, {}, 0.3)); P.m1 = cruzando(sobreLaDerecha(arriba_, {}, 0.3), 1);
      P.x = cruzados(sobreLaDerecha(arriba_, {}, 0.3));
      P.o = mece(P.x, 1.0, 0.3); P.ow = mece(P.x, -0.9, -0.2);
      P.xp = cruzados(sobreLaDerecha(punta_, {}, 0.3));
      P.xd = cruzados(dePie({}));
      P.xp2 = cruzados(espejo(sobreLaDerecha(punta_, {}, 0.3)));
      P.x2 = cruzados(espejo(sobreLaDerecha(arriba_, {}, 0.3)));
      P.o2 = mece(P.x2, -1.0, 0.3); P.ow2 = mece(P.x2, 0.9, -0.2);
      var KD = ['td'], KI = ['ti'];
      return {
        vista: [[-52, 10], [-14, 12]], clavos: T2, ojosCerrados: ['o', 'ow', 'o2', 'ow2'], zoom: 0.96,
        material: [['pared', { x: X_PARED, z: 0, normal: [-1, 0, 0], ancho: 130 }]],
        posturas: P, inicio: 'de', encuadra: ['de', 'x', 'x2'],
        pasos: ['de',
                { sec: [['kp', 0.4, 'entra'], ['k', 0.8, 'sale', KD], ['k', 0.25, null, KD], ['m', 0.55, 'entra', KD], ['m1', 0.4, 'lineal', KD], ['x', 0.5, 'sale', KD], ['x', 0.15, null, KD], ['o', 0.9, 'suave', KD]], desde: 'de' },
                { sec: [['ow', 1.2, 'suave', KD], ['o', 1.2, 'suave', KD], ['x', 0.5, 'suave', KD], ['xp', 0.65, 'entra', KD], ['xd', 0.4, 'sale'], ['xd', 0.2], ['xp2', 0.4, 'entra'], ['x2', 0.75, 'sale', KI],
                        ['o2', 0.8, 'suave', KI], ['ow2', 1.2, 'suave', KI], ['o2', 1.2, 'suave', KI]], desde: 'o', dura: 8.9 }]
      };
    })();

    /* con los pies juntos y los ojos cerrados: de pie junto a una pared, con los pies juntos y los brazos cruzados; cierra los ojos y
       mantiene el equilibrio 20-30 segundos. Junta los pies llevando el izquierdo junto al derecho (las zapatillas, a medio centímetro) */
    COREO['equilibrio-pies-juntos-ojos-cerrados'] = (function () {
      var P = {}, JX = -9 + 10.6, pd = { suelo: [-9, 0], abre: 5 };
      var juntos = function (extra) { return sobre({ pel: [-3.7, PIE - 0.3, 0], pd: pd, pi: { suelo: [JX, 0], abre: 5 } }, extra || SUELTO); };
      P.de = dePie();
      P.l = sobre({ pel: [-3, PIE - 0.5, 0.3], pd: pd, pi: { a: [5.5, D.tobillo + 3.2, 0.6], polo: [0.1, 0.2, 1] }, ti: { punta: [0.087, -0.05, 0.995], arriba: [0, 0.999, 0.05] } }, SUELTO);
      P.j = juntos();
      P.m = cruzando(juntos({})); P.m1 = cruzando(juntos({}), 1);
      P.x = cruzados(juntos({}));
      P.o = mece(P.x, 0.8, 0.5); P.ow = mece(P.x, -0.8, -0.4);
      return {
        vista: [[-52, 10], [-14, 12]], clavos: T2, ojosCerrados: ['o', 'ow'], zoom: 0.96,
        material: [['pared', { x: X_PARED, z: 0, normal: [-1, 0, 0], ancho: 130 }]],
        posturas: P, inicio: 'de', encuadra: ['de', 'x'],
        /* el pie que va por el aire también va clavado a su camino (de una postura a otra, en línea recta): suelto, al bajar se hundía 4,3 cm en el suelo */
        pasos: [{ sec: [['de', 0.5], ['l', 0.45, 'entra'], ['j', 0.45, 'sale'], ['j', 0.25], ['m', 0.6, 'entra'], ['m1', 0.4, 'lineal'], ['x', 0.5, 'sale']], desde: 'de' },
                { sec: [['o', 0.9, 'suave'], ['ow', 1.4, 'suave'], ['o', 1.4, 'suave'], ['ow', 1.4, 'suave'], ['o', 1.4, 'suave']], desde: 'x', dura: 6.8 }]
      };
    })();

    /* la posición tándem: de pie, coloca un pie justo delante del otro, de forma que solo se toquen el talón del de delante y la punta
       del de atrás; mantiene la posición y, si puede, cierra los ojos; y lo repite con el otro pie delante. El izquierdo va por el aire a
       ponerse delante del derecho, en su misma línea (de talón a punta, una zapatilla mide 24 cm: quedan a 4 mm); la cadera, entre los dos */
    COREO['posicion-tandem'] = (function () {
      var P = {}, X = 8, LP = D.talon + D.punta + 0.4, br = { b: aLosLados(11), m: SUELTA }, pd = { suelo: [-X, 0], abre: 0 };
      P.de = sobre({ pel: [0, PIE - 0.3, 0], p: { suelo: [X, 0], abre: 0 } }, br);
      P.l0 = sobre({ pel: [-3.5, PIE - 0.4, 1], pd: pd, pi: { suelo: [X, 0], abre: 0, talon: 34 } }, br);
      P.l1 = sobre({ pel: [-5.5, PIE - 0.7, 4.5], pd: pd, pi: { a: [7, 15, 19], polo: [0.1, 0.2, 1] }, ti: { tob: 8 } }, br);
      P.l2 = sobre({ pel: [-6.8, PIE - 0.9, 8.5], pd: pd, pi: { a: [-X + 1, 12.5, LP + 1.5], polo: [0.1, 0.2, 1] }, ti: { tob: 4 } }, br);
      P.t = sobre({ pel: [-X + 0.6, PIE - 1.3, LP / 2], pd: pd, pi: { suelo: [-X, LP], abre: 0 } }, br);
      P.o = mece(P.t, 1.0, 0.2); P.ow = mece(P.t, -0.9, -0.2);
      /* (29-11-2026, bloque 21) y después, con el otro pie delante (Jerome: «de un lado y después del otro, que si no solo trabaja un
         lado»): abre los ojos, el pie izquierdo vuelve a su sitio por donde vino y es el derecho el que va a ponerse delante del
         izquierdo. Las posturas del otro lado son las mismas, reflejadas */
      ['l0', 'l1', 'l2', 't', 'o', 'ow'].forEach(function (n) { P[n + '2'] = espejo(P[n]); });
      var KD = ['td'], KI = ['ti'];
      return {
        vista: [[-64, 12], [-22, 14]], clavos: T2, ojosCerrados: ['o', 'ow', 'o2', 'ow2'], zoom: 0.96,
        posturas: P, inicio: 'de', encuadra: ['de', 't', 't2'],
        pasos: [{ sec: [['de', 0.5], ['l0', 0.35, 'entra'], ['l1', 0.42, 'lineal', KD], ['l2', 0.42, 'lineal', KD], ['t', 0.4, 'sale', KD], ['t', 0.3]], desde: 'de' },
                { sec: [['t', 0.8], ['o', 0.7, 'suave'], ['ow', 1.2, 'suave'], ['o', 1.2, 'suave'], ['t', 0.6, 'suave'],
                        ['l2', 0.4, 'entra', KD], ['l1', 0.42, 'lineal', KD], ['l0', 0.42, 'lineal', KD], ['de', 0.35, 'sale'], ['de', 0.25],
                        ['l02', 0.35, 'entra'], ['l12', 0.42, 'lineal', KI], ['l22', 0.42, 'lineal', KI], ['t2', 0.4, 'sale', KI], ['t2', 0.4],
                        ['o2', 0.7, 'suave'], ['ow2', 1.2, 'suave'], ['o2', 1.2, 'suave'], ['ow2', 1.2, 'suave']], desde: 't', dura: 12.8 }]
      };
    })();

  })();
    return {"mesa-invertida": "cb419e7d02b4", "plancha-invertida-antebrazos": "1eabd1e9febb", "plancha-invertida-elevacion-pierna": "87f30c07ffe1", "equilibrio-una-pierna-apoyo": "5a598974dde6", "equilibrio-una-pierna-brazos-cruzados": "ad3a7efae946", "la-ciguena-equilibrio": "86bc146d7a8c", "paso-atras-elevacion-frontal": "ac7f6ff9c9b3", "paso-lateral-elevacion-brazos": "d900af382bd3", "pendulo-pierna-lateral": "62e80907334a", "equilibrio-estrella": "cb70cbde1efb", "alcances-una-pierna-reloj": "88f153ef99b2", "recoger-objeto-una-pierna": "36cac93e6213", "caminar-de-lado": "bca949278757", "desplazamiento-lateral": "28445482cd1c", "paso-cruzado-lateral": "2b9b65165d10", "carioca": "ef4f4bd2051b", "carioca-elevacion-rodilla": "d6422d582e3d", "rodillas-altas-laterales": "58d3aff58d84", "skipping-lateral-cruzado": "31d0c646d95d", "desplazamiento-lateral-con-giro": "c48068807776", "giro-y-zancada": "4ce09ff76a15", "apoyo-una-pierna-ojos-cerrados": "e59a5ca236c5", "equilibrio-pies-juntos-ojos-cerrados": "996ec289e41e", "posicion-tandem": "e8777d9cc39e"};
  });
})();
