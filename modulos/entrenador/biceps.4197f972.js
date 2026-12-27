/* modulos/entrenador/biceps.<huella>.js — Jérôme, el entrenador: las coreografías de «biceps» (51 ejercicios).
   Lo pide modulos/entrenador.js al abrir la ficha de uno de ellos (TG_ENTRENADOR.pedir); solo, no hace nada.
   <huella> son los 8 primeros caracteres del sha256 de este fichero: si cambia una coma, cambia el nombre, y cada
   motor pide los suyos. Recibe del motor lo que usa de él (N) y le devuelve las huellas de los pasos de sus fichas.

   NO EDITAR A MANO: lo hace tools/entrenador/construir.py con tools/entrenador/src/75-biceps.js. */
(function () {
  'use strict';
  var T = window.TG_ENTRENADOR;
  if (!T || typeof T._trozo !== 'function') return;
  T._trozo('biceps', function (N) {
    var ALTO_BARRA = N.ALTO_BARRA, ALTO_MUN = N.ALTO_MUN, BANCO_DETRAS = N.BANCO_DETRAS, BRAZO = N.BRAZO, C = N.C, COLGADO = N.COLGADO,
        COREO = N.COREO, D = N.D, EN_BARRA_SUP = N.EN_BARRA_SUP, EN_SUELO = N.EN_SUELO, PIE = N.PIE, RAD = N.RAD, SUELTA = N.SUELTA,
        SUPINO = N.SUPINO, SUPINO_SUELO = N.SUPINO_SUELO, aLosLados = N.aLosLados, aUnBrazo = N.aUnBrazo, abre = N.abre, activo = N.activo,
        agarreDe = N.agarreDe, apoyada = N.apoyada, arco = N.arco, bancoParque = N.bancoParque, barraD = N.barraD, busca = N.busca,
        clavosB = N.clavosB, colgando = N.colgando, conAgarre = N.conAgarre, cuelga = N.cuelga, curva = N.curva, dosLados = N.dosLados, el = N.el,
        entre = N.entre, estirado = N.estirado, flexion = N.flexion, flexionG = N.flexionG, girar = N.girar, inclinado = N.inclinado,
        largo = N.largo, mas = N.mas, mediaVuelta = N.mediaVuelta, menos = N.menos, mezcla = N.mezcla, miraBarra = N.miraBarra,
        paradasDe = N.paradasDe, plano = N.plano, por = N.por, punto = N.punto, quieto = N.quieto, refleja = N.refleja, reflejo = N.reflejo,
        resolver = N.resolver, sentadoAlBorde = N.sentadoAlBorde, sentadoEnParque = N.sentadoEnParque, sentadoEnRespaldo = N.sentadoEnRespaldo,
        silla5 = N.silla5, sinParte = N.sinParte, sobre = N.sobre, unidad = N.unidad;
  /* ───────────────────────── las coreografías: BÍCEPS (bloque 6) ─────────────────────────
     Las mismas reglas que en 70-coreografias.js: cada una sale de los pasos verificados de su ficha y no añade técnica
     que la ficha no diga. Van por familias: de pie con una barra, de pie con mancuernas (y con la pesa rusa), en un banco
     (sentado, inclinado, tumbado), el banco predicador y la araña, las poleas, la barra fija y el estiramiento.
     En casi todas el codo no se mueve («sin mover los codos», «sin despegar el brazo»): se fija el codo en su sitio y el
     antebrazo gira sobre él (codoDe + doblado). */
  (function () {
    /* ── las manos: en un curl giran con el antebrazo, así que se dicen por su giro (prono): −90, la palma hacia arriba (hacia delante,
       con el brazo colgando); 0, enfrentadas; 90, hacia abajo. Si agarran una barra recta, además, a lo largo de qué va ── */
    var SUP = { tipo: 'puno', prono: -90 }, NEU = { tipo: 'puno', prono: 0 }, PRO = { tipo: 'puno', prono: 90 };
    var SUP_BARRA = { tipo: 'puno', prono: -90, barra: [1, 0, 0] }, PRO_BARRA = { tipo: 'puno', prono: 90, barra: [1, 0, 0] };
    var SEMI = { tipo: 'puno', prono: -65 };          /* en una rampa de la barra Z: la muñeca, a medio girar */
    var LIBRE = { bd: aLosLados(10), md: SUELTA };    /* el brazo que no trabaja */

    /* ── el curl ──
       codoDe(P, ade, fuera): dónde queda el codo izquierdo de la postura P, con el brazo colgando del hombro «ade» grados hacia
       delante y «fuera» hacia el lado. De ahí no se mueve.
       doblado(P, C, fi, dx): el brazo con el codo en C y el antebrazo a «fi» grados de la plomada (0, cuelga; 90, horizontal hacia
       delante; 150, casi en el hombro), girando sobre el eje que va de lado a lado. dx: cuánto se abre el antebrazo hacia fuera (el
       seno). Si no se dice, lo mismo que se abre el brazo: así el codo se dobla solo hacia delante (si además se doblase hacia dentro,
       con el brazo casi estirado la mano no sabría hacia dónde mira). Con una barra las manos no cambian de sitio en ella y el
       antebrazo gira en un cono: dx es entonces lo que haga falta (abre) y el codo se pone en la línea del hombro al puño (codoHacia) */
    function codoDe(P, ade, fuera) {
      var h = resolver(P).i.hom, a = (ade || 0) * RAD, f = (fuera || 0) * RAD;
      return mas(h, por(unidad([Math.sin(f), -Math.cos(a) * Math.cos(f), Math.sin(a) * Math.cos(f)]), D.brazo));
    }
    function hacia(fi, dx) { var k = Math.sqrt(1 - (dx || 0) * (dx || 0)); return [dx || 0, -k * Math.cos(fi * RAD), k * Math.sin(fi * RAD)]; }
    function caida(P, C) { return (C[0] - resolver(P).i.hom[0]) / D.brazo; }
    function doblado(P, C, fi, dx) { return { a: mas(C, por(hacia(fi, dx == null ? caida(P, C) : dx), D.antebrazo)), polo: menos(C, resolver(P).i.hom) }; }
    /* el codo de un brazo que baja recto del hombro al puño, con el puño a G del centro y a «z» (delante de la cadera) y el codo doblado
       «flex» grados: queda un poco por detrás de esa línea, y el antebrazo, un poco por delante */
    function codoHacia(P, G, z, flex) {
      var h = resolver(P).i.hom, f = (flex == null ? 12 : flex) * RAD, L = D.antebrazo + D.mano;
      var d = Math.sqrt(D.brazo * D.brazo + L * L + 2 * D.brazo * L * Math.cos(f));
      var g = [G, h[1] - Math.sqrt(d * d - (G - h[0]) * (G - h[0]) - (z - h[2]) * (z - h[2])), z];
      var w = unidad(menos(g, h)), ade = unidad(sinParte([0, 0, 1], w)), al = Math.asin(L * Math.sin(f) / d);
      return mas(h, por(mas(por(w, Math.cos(al)), por(ade, -Math.sin(al))), D.brazo));
    }
    /* cuando el brazo no cuelga a plomo (apoyado en un cojín, en un muslo): flexion, flexionG y abre, en 70-coreografias.js (las usa
       también el bloque 7) */
    /* el puño (el centro de lo que agarra) de ese brazo */
    function punoEn(C, fi, dx) { return mas(C, por(hacia(fi, dx), D.antebrazo + D.mano)); }
    /* el ángulo con el que el puño queda a «z» (la barra, apoyada en los muslos) */
    function fiPara(C, z, dx) { return Math.asin(entre((z - C[2]) / ((D.antebrazo + D.mano) * Math.sqrt(1 - (dx || 0) * (dx || 0))), -1, 1)) / RAD; }

    /* ══════════ de pie, con una barra ══════════ */
    var FLEX = { pel: [0, PIE - 2.5, -1.5], giro: [0, 1, 0], p: { suelo: [15, 0], abre: 8 } };       /* «con las rodillas algo flexionadas» */
    var RECTO = { p: { suelo: [13, 0], abre: 8 } };
    var Z_MUSLO = 13.2;                               /* a esa distancia por delante de la cadera queda la barra apoyada en los muslos */
    /* o: { base, G (cada mano, del centro), mano, barra (el material), arriba (hasta dónde: grados), pausa, baja, pared (nota 81: la z de una
       pared a su espalda, para las fichas que dicen «si se balancea, apóyese en una pared»: queda a un par de dedos, y no se apoya) } */
    function curlBarra(o) {
      var P = sobre(o.base || FLEX, { m: o.mano || SUP_BARRA }), zb = resolver(P).pel[2] + Z_MUSLO, C = codoHacia(P, o.G, zb, 12);
      var dx = abre(C, o.G), fa = fiPara(C, zb, dx), fb = o.arriba || 146, pausa = o.pausa == null ? 0.3 : o.pausa;
      return {
        vista: o.vista || [50, 0], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [o.barra].concat(o.pared == null ? [] : [['pared', { z: o.pared, normal: [0, 0, 1], ancho: 190 }]]),
        posturas: { a: sobre(P, { b: doblado(P, C, fa, dx) }), b: sobre(P, { b: doblado(P, C, fb, dx) }) },
        rep: [['b', 1.25, 'empuje'], ['b', pausa], ['a', o.baja || 2.0, 'freno'], ['a', 0.45]],
        pasos: ['a', 'rep', { rep: 1.25 }]
      };
    }
    /* con la barra Z, en las rampas de fuera: apoyada en los muslos, sube hasta el pecho sin mover los codos y baja despacio */
    COREO['curl-barra-z'] = curlBarra({ G: 22.5, mano: SEMI, barra: ['barra', { z: true }], pared: -19.5 });
    /* la barra Z «por la parte más interior»: las manos, a unos 10 cm una de otra; arriba, una pausa breve */
    COREO['curl-barra-z-agarre-estrecho'] = curlBarra({ base: RECTO, G: 9.5, mano: SEMI, barra: ['barra', { z: true }], pausa: 0.7 });
    /* con las manos tan abiertas como resulte cómodo */
    COREO['curl-barra-agarre-ancho'] = curlBarra({ G: 36, barra: ['barra', { largo: 170, discos: 13 }], pausa: 0.7, vista: [24, 72] });
    /* con las manos a unos 30 centímetros */
    COREO['curl-barra-agarre-estrecho'] = curlBarra({ G: 15, barra: ['barra', { largo: 150, discos: 13 }], pausa: 0.7, pared: -19.5 });
    /* invertido: las palmas hacia abajo, a la anchura de los hombros; los codos, abajo y pegados a los costados */
    COREO['curl-invertido-barra'] = curlBarra({ base: RECTO, G: 20, mano: PRO_BARRA, barra: ['barra', { largo: 150, discos: 13 }], arriba: 142 });
    /* a una mano: una barra sin discos, cogida por el centro para que quede equilibrada; la mano libre, a un lado; sube hasta que el
       antebrazo toca el bíceps y baja despacio */
    COREO['curl-barra-una-mano'] = (function () {
      var P = sobre(RECTO, sobre(LIBRE, { mi: SUP })), C = codoDe(P, 4, 3), fa = fiPara(C, Z_MUSLO, caida(P, C));
      return {
        vista: [34, -8], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'], material: [['barra', { largo: 150, discos: 0, una: 'i' }]],
        posturas: { a: sobre(P, { bi: doblado(P, C, fa) }), b: sobre(P, { bi: doblado(P, C, 152) }) },
        rep: [['b', 1.3, 'empuje'], ['b', 0.3], ['a', 2.0, 'freno'], ['a', 0.45]],
        pasos: ['a', 'rep', { rep: 1.3 }]
      };
    })();

    /* ══════════ de pie, con mancuernas ══════════ */
    /* una y luego la otra: en el paso 2 sube una y se queda arriba; en el 3 la baja y repite con el otro brazo.
       o: { base, mano, ade, fuera, abajo, arriba (grados del antebrazo), vista; y (bloque 22) sube, baja (lo que tarda), material } */
    function alterno(o) {
      var P = sobre(o.base, { m: o.mano }), C = codoDe(P, o.ade, o.fuera);
      var ab = doblado(P, C, o.abajo), ar = doblado(P, C, o.arriba);
      var i = sobre(P, { bi: ar, bd: reflejo(ab) }), su = o.sube || 1.2, ba = o.baja || 1.6;
      return {
        vista: o.vista || [44, 0], rastro: 'mi', esfuerzo: [2, 6], clavos: ['ti', 'td'], material: o.material || [['mancuernas']],
        posturas: { a: sobre(P, { b: ab }), i: i, d: refleja(i) },
        inicio: 'i',
        rep: [['a', ba, 'freno'], ['a', 0.25], ['d', su, 'empuje'], ['d', 0.35], ['a', ba, 'freno'], ['a', 0.25], ['i', su, 'empuje'], ['i', 0.35]],
        pasos: ['a', { sec: [['i', su, 'empuje']], desde: 'a' }, 'rep']
      };
    }
    var SEPARADOS = { pel: [0, PIE - 2.5, -1.5], giro: [0, 1, 0], p: { suelo: [18, 0], abre: 9 } };       /* los pies separados y las rodillas algo flexionadas */
    /* el curl alterno: las mancuernas cuelgan con los brazos estirados; sube una hacia el hombro doblando el codo */
    COREO['curl-alterno-mancuernas'] = alterno({ base: SEPARADOS, mano: SUP, ade: 3, fuera: 6, abajo: 12, arriba: 146 });
    /* el martillo alterno: las palmas, enfrentadas; sube en arco hacia el hombro del mismo lado, sin girar la muñeca */
    COREO['curl-martillo-alterno'] = alterno({ base: FLEX, mano: NEU, ade: 2, fuera: 3, abajo: 7, arriba: 144 });
    /* el martillo cruzado: las palmas miran al cuerpo; sin girar el brazo, una mancuerna sube cruzando por delante hasta tocar el hombro
       contrario (el codo se adelanta lo justo para llegar); baja despacio, y la otra */
    COREO['curl-martillo-cruzado'] = (function () {
      var P = sobre(RECTO, { m: NEU }), C = codoDe(P, 2, 3), ab = doblado(P, C, 7), h = resolver(P).i.hom;
      var i = conAgarre(sobre(P, { bd: reflejo(ab) }), [-h[0] + 9.5, h[1] - 7.5, h[2] + 13.5], [1, -1, 0.5], 'bi');
      return {
        vista: [18, 62], rastro: 'mi', esfuerzo: [2, 6], clavos: ['ti', 'td'], material: [['mancuernas']],
        posturas: { a: sobre(P, { b: ab }), i: i, d: refleja(i) },
        inicio: 'i',
        rep: [['a', 1.9, 'freno'], ['a', 0.25], ['d', 1.25, 'empuje'], ['d', 0.35], ['a', 1.9, 'freno'], ['a', 0.25], ['i', 1.25, 'empuje'], ['i', 0.35]],
        pasos: ['a', { sec: [['i', 1.25, 'empuje']], desde: 'a' }, 'rep']
      };
    })();
    /* las mancuernas con las palmas hacia delante, a los lados: algo abiertas y adelantadas, para que no tropiecen con los muslos */
    function aLosLadosSup(P, mano) { var Q = sobre(P, { m: mano || SUP }), C = codoDe(Q, 5, 7); return { P: Q, C: C, b: doblado(Q, C, 12) }; }
    /* de arrastre: los codos van hacia atrás mientras las mancuernas suben pegadas al tronco hasta la altura del pecho; una pausa, y
       bajan despacio por el mismo camino */
    COREO['curl-arrastre'] = (function () {
      var L = aLosLadosSup(RECTO), P = L.P, h = resolver(P).i.hom, g0 = agarreDe(sobre(P, { b: L.b }));
      var g1 = [h[0] + 4, h[1] - 15.5, h[2] + 18.5];
      var en = function (k, polo) { return conAgarre(P, mezcla(g0, g1, k), polo); };
      return {
        vista: [64, 14], rastro: 'mi', esfuerzo: [0, 1], clavos: ['ti', 'td'], material: [['mancuernas']],
        posturas: { a: sobre(P, { b: L.b }), m: en(0.5, [0.35, -0.75, -1]), b: sobre(en(1, [0.3, -0.55, -1]), { hom: [0, -1.5] }) },
        rep: [['m', 0.7, 'entra'], ['b', 0.7, 'sale'], ['b', 0.7], ['m', 1.0, 'lineal'], ['a', 1.0, 'sale'], ['a', 0.45]],
        pasos: ['a', 'rep', { rep: 1.4 }]
      };
    })();
    /* Zottman: sube con las palmas hacia delante (hacia arriba); arriba las gira hacia abajo y baja despacio; y abajo las vuelve a girar
       hacia delante antes de la siguiente */
    COREO['curl-zottman'] = (function () {
      var L = aLosLadosSup(RECTO), P = L.P, C = L.C, Pp = sobre(P, { m: PRO });
      var arriba_ = doblado(P, C, 144);
      return {
        vista: [40, -4], rastro: 'mi', esfuerzo: [2], clavos: ['ti', 'td'], material: [['mancuernas']],
        posturas: { a: sobre(P, { b: L.b }), u: sobre(P, { b: arriba_ }), up: sobre(Pp, { b: arriba_ }), ap: sobre(Pp, { b: L.b }) },
        inicio: 'ap', encuadra: ['a'],
        rep: [['a', 0.8, 'suave'], ['a', 0.3], ['u', 1.25, 'empuje'], ['u', 0.2], ['up', 0.8, 'suave'], ['up', 0.2], ['ap', 2.3, 'freno'], ['ap', 0.3]],
        pasos: ['a', { sec: [['u', 1.25, 'empuje']], desde: 'a' }, { sec: [['up', 0.8, 'suave'], ['up', 0.2], ['ap', 2.3, 'freno']], desde: 'u' }, 'rep']
      };
    })();
    /* invertido: las palmas hacia abajo; con los brazos a los lados y los codos quietos, suben hacia los hombros; una pausa breve */
    COREO['curl-invertido-mancuernas'] = (function () {
      var L = aLosLadosSup(FLEX, PRO), P = L.P;
      return {
        vista: [46, 0], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'], material: [['mancuernas']],
        posturas: { a: sobre(P, { b: L.b }), b: sobre(P, { b: doblado(P, L.C, 140) }) },
        rep: [['b', 1.25, 'empuje'], ['b', 0.7], ['a', 1.9, 'freno'], ['a', 0.45]],
        pasos: ['a', 'rep', { rep: 1.25 }]
      };
    })();

    /* ══════════ con la pesa rusa ══════════ */
    /* a dos manos: las piernas algo separadas, los brazos estirados; dobla los codos hasta que las manos llegan a la altura de los
       hombros, y baja despacio hasta estirarlos */
    COREO['curl-kettlebell'] = (function () {
      var G = 5.5, P = { p: { suelo: [16, 0], abre: 9 }, m: SUP_BARRA }, h = resolver(P).i.hom;
      return {
        vista: [52, 4], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'], material: [['kettlebell', { cuelga: true }]],
        posturas: {
          a: estirado(P, [G, h[1] - 100, h[2] + 22], 'b', 0.5, [1, 0.1, -0.5]),
          b: conAgarre(P, [G, h[1] - 1.5, h[2] + 17], [1, -1, 0.15])
        },
        rep: [['b', 1.3, 'empuje'], ['b', 0.3], ['a', 2.1, 'freno'], ['a', 0.45]],
        pasos: ['a', 'rep', { rep: 1.3 }]
      };
    })();
    /* a una mano: el brazo estirado; dobla el codo hasta que la mano llega a la altura del hombro, y baja despacio */
    COREO['curl-kettlebell-una-mano'] = (function () {
      var P = sobre(RECTO, sobre(LIBRE, { mi: SUP })), C = codoDe(P, 6, 7), h = resolver(P).i.hom;
      var dx = caida(P, C), fb = busca(function (x) { return punoEn(C, x, dx)[1]; }, h[1] - 1.5, 110, 165);
      return {
        vista: [50, 2], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'], material: [['kettlebell', { lado: 'i', cuelga: true }]],
        posturas: { a: sobre(P, { bi: doblado(P, C, 14) }), b: sobre(P, { bi: doblado(P, C, fb) }) },
        rep: [['b', 1.3, 'empuje'], ['b', 0.3], ['a', 2.1, 'freno'], ['a', 0.45]],
        pasos: ['a', 'rep', { rep: 1.3 }]
      };
    })();

    /* ══════════ en un banco ══════════ */
    /* sentado, con la espalda recta y los pies en el suelo: las mancuernas cuelgan con las palmas enfrentadas; suben girando las palmas
       hacia arriba; aprieta arriba y baja despacio */
    COREO['curl-mancuernas-sentado'] = (function () {
      var P = sentadoAlBorde(0), C = codoDe(P, 2, 7);
      return {
        vista: [-40, 6], rastro: 'mi', esfuerzo: [0, 1], clavos: ['ti', 'td'], material: [BANCO_DETRAS, ['mancuernas']],
        posturas: { a: sobre(P, { b: doblado(P, C, 6), m: NEU }), b: sobre(P, { b: doblado(P, C, 146), m: SUP }) },
        rep: [['b', 1.3, 'empuje'], ['b', 0.7], ['a', 2.0, 'freno'], ['a', 0.45]],
        pasos: ['a', 'rep', { rep: 1.3 }]
      };
    })();
    /* inclinado: en un banco a 45 o 60 grados, con la espalda apoyada y los brazos colgando a plomo; con las palmas hacia delante y los
       brazos quietos, las mancuernas suben hacia los hombros y bajan sin que los brazos se balanceen */
    COREO['curl-inclinado-mancuernas'] = (function () {
      var ANG = 55, P = sentadoEnRespaldo(ANG, { cab: [8, 0, 0], m: SUP }), C = codoDe(P, 0, 5);
      return {
        vista: [58, 14], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'], material: [silla5(ANG), ['mancuernas']],
        posturas: { a: sobre(P, { b: doblado(P, C, 7) }), b: sobre(P, { b: doblado(P, C, 142) }) },
        rep: [['b', 1.3, 'empuje'], ['b', 0.3], ['a', 2.0, 'freno'], ['a', 0.45]],
        pasos: ['a', 'rep', { rep: 1.3 }]
      };
    })();
    /* tumbado boca arriba en un banco plano: los brazos cuelgan a los lados, hacia el suelo; sin mover los codos, las mancuernas suben
       hasta que los antebrazos quedan verticales, y bajan despacio hasta casi tocar el suelo */
    COREO['curl-tumbado-banco'] = (function () {
      var P = { pel: [0, 55, 30], giro: [0, -90, 0], p: { suelo: [17, 68], abre: 8, polo: [0.2, 1, 0.3] }, m: SUP }, h = resolver(P).i.hom;
      var CAE = 52, C = mas(h, por(unidad([0.14, -Math.sin(CAE * RAD), Math.cos(CAE * RAD)]), D.brazo));        /* el brazo cae 52 grados por debajo del banco, hacia los pies */
      return {
        vista: [-62, -112], picado: 12, rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'], material: [['banco', { largo: 124 }], ['mancuernas']],
        posturas: { a: sobre(P, { b: doblado(P, C, 90 - CAE + 7) }), b: sobre(P, { b: doblado(P, C, 180) }) },
        rep: [['b', 1.4, 'empuje'], ['b', 0.3], ['a', 2.1, 'freno'], ['a', 0.45]],
        pasos: ['a', 'rep', { rep: 1.4 }]
      };
    })();
    /* la araña: boca abajo en un banco a 45 grados, con los pies en el suelo; deja colgar los brazos con las mancuernas y las sube hacia
       la cabeza, sin que los brazos se balanceen */
    COREO['curl-arana-mancuernas'] = (function () {
      var ANG = 45, LARGO = 124, ASIENTO = 38, ZB = -22;
      var s = Math.sin(ANG * RAD), c = Math.cos(ANG * RAD), bis = [0, 44, ZB - LARGO / 2 + ASIENTO];              /* la bisagra; de ahí el respaldo sube hacia +Z */
      var enRespaldo = function (t, fuera) { return [0, bis[1] + t * s + fuera * c, bis[2] + t * c - fuera * s]; };   /* a «t» de la bisagra y a «fuera» de la tapicería */
      var P = { pel: enRespaldo(37.5, 11.5), giro: [0, ANG, 0], cab: [-30, 0, 0], p: { suelo: [20, bis[2] - 31], abre: 4, talon: 58, polo: [0.2, -0.3, 1] }, m: SUP };
      var C = codoDe(P, 0, 5);
      return {
        vista: [-58, -122], rastro: 'mi', esfuerzo: [0, 1], clavos: ['ti', 'td'],
        material: [['banco', { en: [0, ZB], largo: LARGO, respaldo: ANG, asiento: ASIENTO }], ['mancuernas']],
        posturas: { s: sobre(P, { b: doblado(P, C, 118) }), a: sobre(P, { b: doblado(P, C, 7) }), b: sobre(P, { b: doblado(P, C, 142) }) },
        encuadra: ['s'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.6], ['a', 2.0, 'freno'], ['a', 0.45]],
        pasos: ['s', { sec: [['a', 1.6, 'freno']], desde: 's' }, 'rep']
      };
    })();

    /* de pie detrás de un banco inclinado (a 45 grados; su respaldo sube hacia él): se inclina sobre el canto y apoya el brazo en la parte
       alta del respaldo, estirado hacia abajo (la mancuerna, de momento, en la otra mano); en el paso 2 se la pasa y la coge con la
       palma hacia arriba; y, sin despegar el brazo del banco, la sube hacia la cabeza, una pausa, y la baja despacio */
    COREO['curl-banco-inclinado-de-pie'] = (function () {
      var ANG = 45, INC = 32, ZC = 60, XP = -14, sn = Math.sin(ANG * RAD), cs = Math.cos(ANG * RAD);
      var T = [0, 40.5 + 86 * sn + 3.5 * cs, ZC - (-24 + 86 * cs - 3.5 * sn)];                  /* el canto de arriba de la tapicería */
      var FUERA = [0, cs, sn];
      /* el hombro izquierdo: sobre el respaldo, a 4,4 cm de la tapicería; cuánto antes del canto, lo dice la altura a la que queda */
      var d0 = resolver({ pel: [0, 0, 0], giro: [0, INC, 0] }).i.hom, hy = 84 + d0[1], antes = (hy - T[1] - 4.4 * cs) / sn, hz = T[2] + 4.4 * sn - antes * cs;
      var P = { pel: [XP, 84, hz - d0[2]], giro: [0, INC, 0], cab: [-INC * 0.6, 0, 0], p: { suelo: [11, hz - d0[2] - 4], abre: 8, polo: [0.25, 0.1, 1] } };
      var hi = resolver(P).i.hom, C = mas(hi, por([0, -sn, cs], D.brazo));
      var cuelgaD = { bd: { cuelga: [2, 0], largo: 50 } };
      var en = function (fi, extra) { return sobre(P, sobre({ bi: flexion(P, C, fi, FUERA), mi: SUP }, extra)); };
      var g0 = en(114, {}), pg = agarreDe(g0, 'i');
      var g = conAgarre(sobre(g0, { md: { tipo: 'puno', barra: [1, 0, 0], palma: [0, 0, -1] } }), pg, [-1, -0.7, 0.1], 'bd');
      var libre = sobre(cuelgaD, { md: SUELTA });
      return {
        vista: [52, 128], rastro: 'mi', esfuerzo: [0, 1], clavos: ['ti', 'td'], reposo: ['s'],
        material: [['banco', { en: [0, ZC], rumbo: 180, largo: 124, respaldo: ANG, tapa: true }], ['mancuernas', { lado: 'i', otra: 'd', reposo: {} }]],
        posturas: {
          s: en(5, sobre(cuelgaD, { mi: SUELTA, md: { tipo: 'puno', barra: [0, 0, 1], palma: [1, 0, 0] } })),
          g: g, a: en(5, libre), b: en(106, libre)
        },
        encuadra: ['s', 'g'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.6], ['a', 2.1, 'freno'], ['a', 0.4]],
        pasos: ['s', { sec: [['g', 1.1, 'suave'], ['g', 0.3], ['a', 1.4, 'suave']], desde: 's' }, 'rep']
      };
    })();

    /* ── el curl concentrado: sentado en el extremo de un banco, con las piernas separadas ── */
    function abierto(pies) { return function (inc, extra) { return sobre({ pel: [0, 55, 0], giro: [0, inc, 0], cab: [-inc * 0.5, 0, 0], p: pies }, extra || {}); }; }
    /* el punto de la cara interna del muslo izquierdo donde se apoya el codo: a «k» del muslo (de la cadera a la rodilla) */
    function enMusloDentro(P, k, dentro, abajo) { var E = resolver(P), q = mezcla(E.i.cad, E.i.rod, k); return [q[0] - (dentro == null ? 10.5 : dentro), q[1] - (abajo == null ? 1.5 : abajo), q[2] + 1]; }
    /* el antebrazo, descansando a lo largo del muslo de su lado (con el tronco tan inclinado, la mano en la rodilla dejaría el codo en alto):
       el del lado izquierdo; el derecho es su reflejo */
    function sobreMuslo(P) {
      var E = resolver(P), q = function (k) { var v = mezcla(E.i.cad, E.i.rod, k); return [v[0], v[1] + 9.5, v[2]]; };
      var w = q(0.86), c = q(0.3);
      return { a: [w[0] + 1, w[1], w[2]], polo: menos([c[0] + 5, c[1] + 2, c[2]], E.i.hom) };
    }
    var EN_MUSLO = { tipo: 'abierta', prono: 90, mun: -12 };
    /* con mancuerna: en el paso 1, sentado, con la mancuerna en una mano y la palma hacia delante; en el 2 se inclina y apoya la parte
       de atrás del brazo en la cara interna del muslo; y la sube hacia el hombro sin despegarlo */
    COREO['curl-concentrado'] = (function () {
      var S = abierto({ suelo: [29, 34], abre: 24 }), C = enMusloDentro(S(0), 0.8);
      var inc = busca(function (x) { return largo(menos(resolver(S(x)).i.hom, C)); }, D.brazo, 30, 88);
      var P = S(inc, { mi: SUP }), u = unidad(menos(C, resolver(P).i.hom)), f0 = Math.acos(entre(-u[1], -1, 1)) / RAD;
      var P0 = S(14, { mi: { tipo: 'puno', palma: [0, 0, 1] } }), h0 = resolver(P0).i.hom;      /* «con la palma hacia delante» */
      var con = function (Q) { return sobre(Q, { bd: reflejo(sobreMuslo(Q)), md: EN_MUSLO }); };
      return {
        vista: [-28, 44], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'], material: [BANCO_DETRAS, ['mancuernas', { lado: 'i' }]],
        posturas: {
          s: con(estirado(P0, [3, h0[1] - 100, h0[2] + 34], 'bi', 0.5, [1, 0.2, -0.4])),
          a: con(sobre(P, { bi: flexion(P, C, f0, [0, -1, 0]) })),
          b: con(sobre(P, { bi: flexion(P, C, 140, [0, -1, 0]) }))
        },
        encuadra: ['s'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.35], ['a', 2.0, 'freno'], ['a', 0.45]],
        pasos: ['s', { sec: [['a', 1.6, 'suave']], desde: 's' }, 'rep', 'rep']
      };
    })();
    /* con barra: inclina el tronco con la espalda recta; coge la barra (que espera en el suelo, ante él) con las palmas hacia arriba y
       las manos a unos 15 cm, los codos contra la cara interna de los muslos; la sube hacia el pecho y la baja hasta cerca del suelo */
    COREO['curl-concentrado-barra'] = (function () {
      var G = 9, S = abierto({ suelo: [27, 28], abre: 20 }), C = enMusloDentro(S(0), 0.82, 9.5, 0);
      var inc = busca(function (x) { return largo(menos(resolver(S(x)).i.hom, C)); }, D.brazo, 30, 88);
      var P = S(inc, { m: SUP_BARRA }), u = unidad(menos(C, resolver(P).i.hom)), f0 = Math.acos(entre(-u[1], -1, 1)) / RAD;
      var doblar = function (fi) { return sobre(P, { b: flexionG(P, C, fi, [0, -1, 0], G) }); };
      var a = doblar(f0), R = Math.round((agarreDe(a)[1] - 0.3) * 10) / 10, Ps = S(inc);      /* con el antebrazo a plomo, los discos tocan el suelo */
      return {
        vista: [-38, 40], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'], reposo: ['s'],
        material: [BANCO_DETRAS, ['barra', { largo: 150, discos: R, reposo: [0, R + 0.3, agarreDe(a)[2]] }]],
        posturas: { s: sobre(Ps, { b: sobreMuslo(Ps), m: EN_MUSLO }), a: a, a2: doblar(f0 + 17), b: doblar(132) },
        inicio: 'a2', encuadra: ['s', 'a'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.3], ['a2', 2.1, 'freno'], ['a2', 0.45]],
        pasos: ['s', { sec: [['a', 1.4, 'suave'], ['a', 0.3], ['a2', 0.6, 'suave']], desde: 's' }, 'rep']
      };
    })();

    /* ══════════ el banco predicador ══════════
       Sentado, con el tronco algo inclinado y el pecho contra el cojín. El cojín se coloca para ese cuerpo («ajuste el asiento para que
       los brazos queden a la altura del apoyo»): su canto, bajo las axilas; la cara inclinada, bajo los brazos, que bajan por ella a 45
       grados. El codo descansa en el cojín y de ahí no se mueve: el antebrazo sube «hacia la cabeza» (flexion, hacia fuera del cojín). */
    var ARRIBA_PRED = 108;                            /* hasta dónde sube el antebrazo «hacia la cabeza»: las manos, ante la barbilla */
    var PRED = (function () {
      var ANG = 45, INC = 20, ASIENTO = 50, LARGO = 32, sn = Math.sin(ANG * RAD), cs = Math.cos(ANG * RAD);
      var R_BRAZO = 4.4, ANTES = 14.3;                /* el brazo va a 4,4 cm de la tapicería, y el hombro queda 14,3 cm antes del canto */
      var sen = function (inc, extra) { return sobre({ pel: [0, ASIENTO + 11, 0], giro: [0, inc, 0], cab: [-inc * 0.7, 0, 0], p: { suelo: [17, 24], abre: 14, polo: [0.3, 0.2, 1] } }, extra || {}); };
      var P = sen(INC), h = resolver(P).i.hom;
      var T = [0, h[1] - R_BRAZO * cs - ANTES * sn, h[2] - R_BRAZO * sn + ANTES * cs];           /* el canto de la cara inclinada */
      var EN = T[2] - 3, FUERA = [0, cs, sn];
      return {
        P: P, sen: sen, T: T, FUERA: FUERA, ANG: ANG, LARGO: LARGO,
        /* el banco; ganchos: dónde espera la barra (un punto del mundo) */
        banco: function (o) {
          o = o || {};
          var m = { en: [0, EN], alto: T[1], ang: ANG, largo: LARGO, asiento: [EN + 8, ASIENTO] };
          if (o.ganchos) { m.ganchos = [o.ganchos[1], o.ganchos[2] - EN]; m.sep = o.sep || 33; }
          return ['predicador', m];
        },
        /* el codo izquierdo, sobre el cojín (fuera: cuánto se abre el brazo) */
        codo: function (Q, fuera) { var q = resolver(Q || P).i.hom; return mas(q, por(unidad([fuera || 0, -sn, cs]), D.brazo)); },
        /* las manos, por encima del canto (sentado, antes de apoyar los brazos) */
        sobreCanto: function (G, extra, alto) { var Q = sen(5, extra); return conAgarre(Q, [G, T[1] + (alto == null ? 8 : alto), T[2] + 1], [1, -1, -0.25]); }
      };
    })();
    /* hacia dónde sube el extremo de fuera de cada puño: el plano de la W de la barra Z, para cuando espera en sus ganchos */
    function planoZ(Q) {
      var E = resolver(Q), e = unidad(menos(E.i.agarre, E.d.agarre), [1, 0, 0]), ui = E.i.mano.eje, ud = E.d.mano.eje;
      if (punto(ui, e) < 0) ui = por(ui, -1);
      if (punto(ud, e) > 0) ud = por(ud, -1);
      return unidad(mas(sinParte(ui, e), sinParte(ud, e)), [0, 0, 1]);
    }
    /* con barra (la Z, en sus rampas de fuera), que espera en los ganchos del banco: en el paso 2 apoya los brazos estirados y la coge;
       sin despegarlos, la sube hacia la cabeza, una pausa breve, y la baja despacio hasta estirar los codos */
    COREO['curl-predicador-barra'] = (function () {
      var G = 22.5, P = sobre(PRED.P, { m: SEMI }), C = PRED.codo(P, 0.06);
      var en = function (fi) { return sobre(P, { b: flexionG(P, C, fi, PRED.FUERA, G) }); };
      var a = en(5), g = agarreDe(a);
      return {
        vista: [-58, -18], rastro: 'manos', esfuerzo: [0, 1], clavos: ['ti', 'td'], reposo: ['s'],
        material: [PRED.banco({ ganchos: [0, g[1], g[2]], sep: 33 }), ['barra', { z: true, reposo: [0, g[1], g[2]], w: planoZ(a) }]],
        posturas: { s: PRED.sobreCanto(15, { m: { tipo: 'suelta', prono: 60 } }, 5), a: a, b: en(ARRIBA_PRED) },
        encuadra: ['s'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.6], ['a', 2.1, 'freno'], ['a', 0.4]],
        pasos: ['s', { sec: [['a', 1.6, 'suave']], desde: 's' }, 'rep']
      };
    })();
    /* a una mano, con mancuerna: la tiene ya cogida, con la palma hacia arriba; en el paso 2 apoya el brazo estirado en el cojín (la otra
       mano descansa sobre él); la sube hacia la cabeza sin despegar el brazo y la baja despacio */
    function unBrazoPred(extraS) {
      var P = sobre(PRED.P, { mi: SUP }), C = PRED.codo(P, 0), T = PRED.T;
      /* la mano libre, descansando sobre el canto del cojín */
      var descansa = { bd: { a: [-20, T[1] + 3.6, T[2] + 0.5], polo: [-1, -0.42, -0.4] }, md: { tipo: 'abierta', prono: 90 } };
      return { P: sobre(P, descansa), C: C, descansa: descansa };
    }
    COREO['curl-predicador-mancuerna'] = (function () {
      var U = unBrazoPred(), P = U.P, C = U.C;
      var en = function (fi) { return sobre(P, { bi: flexion(P, C, fi, PRED.FUERA) }); };
      return {
        vista: [-56, -14], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [PRED.banco(), ['mancuernas', { lado: 'i' }]],
        posturas: { s: sobre(PRED.sobreCanto(19, { mi: SUP }, 11), { bd: aLosLados(16), md: SUELTA }), a: en(5), b: en(ARRIBA_PRED) },
        encuadra: ['s'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.3], ['a', 2.1, 'freno'], ['a', 0.4]],
        pasos: ['s', { sec: [['a', 1.6, 'suave']], desde: 's' }, 'rep']
      };
    })();
    /* martillo: una mancuerna en cada mano, con las palmas enfrentadas; los brazos, estirados sobre el cojín a la anchura de los hombros;
       sin despegar brazos ni codos, suben hacia la cabeza, una pausa, y bajan despacio */
    COREO['curl-predicador-martillo'] = (function () {
      var P = sobre(PRED.P, { m: NEU }), C = PRED.codo(P, 0);
      var en = function (fi) { return sobre(P, { b: flexion(P, C, fi, PRED.FUERA) }); };
      return {
        vista: [-56, -14], rastro: 'manos', esfuerzo: [0, 1], clavos: ['ti', 'td'],
        material: [PRED.banco(), ['mancuernas']],
        posturas: { s: PRED.sobreCanto(19, { m: NEU }, 11), a: en(5), b: en(ARRIBA_PRED) },
        encuadra: ['s'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.6], ['a', 2.1, 'freno'], ['a', 0.4]],
        pasos: ['s', { sec: [['a', 1.6, 'suave']], desde: 's' }, 'rep']
      };
    })();
    /* Zottman en el predicador, a una mano: empieza con el brazo estirado sobre el cojín y la palma hacia arriba; sube y, al acercarse al
       pecho, gira la muñeca hasta que la palma mira hacia abajo; una pausa, y vuelve a la posición inicial */
    COREO['curl-zottman-predicador'] = (function () {
      var U = unBrazoPred(), P = U.P, C = U.C;
      var en = function (fi, m) { return sobre(P, { bi: flexion(P, C, fi, PRED.FUERA), mi: m || SUP }); };
      return {
        vista: [-56, -14], rastro: 'mi', esfuerzo: [0, 1], clavos: ['ti', 'td'],
        material: [PRED.banco(), ['mancuernas', { lado: 'i' }]],
        posturas: { a: en(5), m: en(82), b: en(ARRIBA_PRED, PRO) },
        rep: [['m', 1.0, 'entra'], ['b', 0.7, 'sale'], ['b', 0.7], ['a', 2.2, 'freno'], ['a', 0.4]],
        pasos: ['a', 'rep', { rep: 1.7 }]
      };
    })();
    /* en polea: el banco, frente a la polea baja, con una barra corta enganchada, que espera en los ganchos; apoya los brazos estirados y
       la coge con las palmas hacia arriba y las manos a unos 15 cm; tira hacia la cabeza, una pausa breve, y baja despacio */
    COREO['curl-predicador-polea'] = (function () {
      var G = 9, P = sobre(PRED.P, { m: SUP_BARRA }), C = PRED.codo(P, -0.17);
      var en = function (fi) { return sobre(P, { b: flexionG(P, C, fi, PRED.FUERA, G) }); };
      var a = en(5), g = agarreDe(a);
      return {
        vista: [-62, -22], rastro: 'manos', esfuerzo: [0, 1], clavos: ['ti', 'td'], reposo: ['s'],
        material: [PRED.banco({ ganchos: [0, g[1], g[2]], sep: 17 }), ['polea', { en: [0, g[2] + 92], alto: 20, a: 'manos', agarre: 'barra', reposo: [0, g[1], g[2]], ancho0: G, sobra: 13, encuadre: 150 }]],
        posturas: { s: PRED.sobreCanto(15, { m: { tipo: 'suelta', prono: 60 } }, 5), a: a, b: en(ARRIBA_PRED) },
        encuadra: ['s'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.6], ['a', 2.1, 'freno'], ['a', 0.4]],
        pasos: ['s', { sec: [['a', 1.6, 'suave']], desde: 's' }, 'rep']
      };
    })();

    /* la araña con barra: el mismo banco, usado desde el otro lado. De pie, el pecho sobre la cara inclinada y los hombros por encima del
       canto: los brazos cuelgan a plomo por la cara vertical. La barra espera atravesada en el asiento, justo debajo de las manos: la
       coge con las palmas hacia arriba y las manos a unos 15 cm, y la sube hasta que el bíceps toca el antebrazo */
    COREO['curl-arana-barra'] = (function () {
      var G = 9, H = 89, ANG = PRED.ANG, ZT = 25, sn = Math.sin(ANG * RAD), cs = Math.cos(ANG * RAD);
      /* el hombro: a 11,5 cm de la tapicería (el pecho descansa en ella) y 6 cm más allá de la cara vertical */
      var hz = ZT + 6, hy = H + (11.5 + (hz - ZT + 3) * sn) / cs;
      var d0 = resolver({ pel: [0, 0, 0], giro: [0, ANG, 0] }).i.hom;
      var P = { pel: [0, hy - d0[1], hz - d0[2]], giro: [0, ANG, 0], cab: [-30, 0, 0], p: { suelo: [12, hz - d0[2] - 16], abre: 8, polo: [0.2, 0.1, 1] }, m: SUP_BARRA };
      var C = codoHacia(P, G, hz + 2.6, 8), dx = abre(C, G);
      var en = function (fi) { return sobre(P, { b: doblado(P, C, fi, dx) }); };
      var a = en(fiPara(C, hz + 2.6, dx)), g = agarreDe(a);
      return {
        vista: [-66, -124], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'], reposo: ['s'],
        material: [['predicador', { en: [0, ZT], rumbo: 180, alto: H, ang: ANG, largo: PRED.LARGO, asiento: [g[2] - ZT + 10, g[1] - 1.5] }],
                   ['barra', { largo: 120, discos: 9.5, reposo: [0, g[1], g[2]] }]],          /* discos pequeños: «empiece con poco peso» */
        posturas: { s: sobre(P, { b: doblado(P, codoDe(P, 0, 4), 6), m: SUELTA }), a: a, b: en(150) },
        encuadra: ['s'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.3], ['a', 2.1, 'freno'], ['a', 0.45]],
        pasos: ['s', { sec: [['a', 1.1, 'suave']], desde: 's' }, 'rep']
      };
    })();

    /* ══════════ las poleas ══════════ */
    /* de pie ante la polea baja, que queda delante: se agacha (lo justo: se busca) hasta que las manos llegan al agarre, que espera junto
       a la polea */
    function aLaPoleaBaja(R, G, mano) {
      var Pg = function (k) { return { pel: [0, PIE - 2 - k * 0.42, -k * 0.38], giro: [0, k, 0], cab: [-k * 0.5, 0, 0], p: { suelo: [15, 0], abre: 9, polo: [0.3, 0.1, 1] }, m: mano }; };
      var k = busca(function (x) { return largo(menos(resolver(Pg(x)).i.hom, [G, R[1], R[2]])); }, BRAZO - 1, 10, 88);
      return conAgarre(Pg(k), [G, R[1], R[2]], [0.5, 0.3, -1]);
    }
    /* con una barra corta: de pie a 30 o 40 cm de la polea, las rodillas algo flexionadas; la coge con las palmas hacia arriba y las manos
       bastante juntas, los brazos estirados ante los muslos; sube hasta la parte alta del pecho doblando solo los codos; pausa, y vuelve */
    COREO['curl-polea-baja'] = (function () {
      var G = 8, ZC = 64, R = [0, 29, ZC - 25], P = sobre(FLEX, { m: SUP_BARRA }), zb = resolver(P).pel[2] + Z_MUSLO + 1;
      var C = codoHacia(P, G, zb, 12), dx = abre(C, G), fa = fiPara(C, zb, dx);
      return {
        vista: [-58, 20], rastro: 'manos', esfuerzo: [0, 1], clavos: ['ti', 'td'], reposo: ['s'],
        material: [['polea', { en: [0, ZC], alto: 20, a: 'manos', agarre: 'barra', reposo: R, ancho0: G, sobra: 13, encuadre: 150 }]],
        posturas: { s: sobre(FLEX, { b: aLosLados(8), m: SUELTA }), g: aLaPoleaBaja(R, G, SUP_BARRA), a: sobre(P, { b: doblado(P, C, fa, dx) }), b: sobre(P, { b: doblado(P, C, 150, dx) }) },
        encuadra: ['s', 'g'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.7], ['a', 2.0, 'freno'], ['a', 0.45]],
        pasos: ['s', { sec: [['g', 1.3, 'suave'], ['g', 0.25], ['a', 1.3, 'suave']], desde: 's' }, 'rep']
      };
    })();
    /* martillo, con la cuerda: la sujeta con las dos manos, las palmas enfrentadas y el cuerpo recto; con los codos quietos a los lados,
       sube la carga; y baja despacio sin llegar a estirar del todo los brazos */
    COREO['curl-martillo-polea-cuerda'] = (function () {
      var G = 7, ZC = 66, R = [0, 30, ZC - 27], P = sobre(RECTO, { m: NEU }), C = codoHacia(P, G, 11, 14), dx = abre(C, G);
      return {
        vista: [-56, 22], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'], reposo: ['s'],
        material: [['polea', { en: [0, ZC], alto: 20, a: 'manos', agarre: 'cuerda', reposo: R, encuadre: 150 }]],
        posturas: {
          s: sobre(RECTO, { b: aLosLados(8), m: SUELTA }), g: aLaPoleaBaja(R, G, NEU),
          a: sobre(P, { b: doblado(P, C, fiPara(C, 11, dx), dx) }), a2: sobre(P, { b: doblado(P, C, 36, dx) }), b: sobre(P, { b: doblado(P, C, 142, abre(C, 10)) })
        },
        inicio: 'a2', encuadra: ['s', 'g', 'a'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.3], ['a2', 2.1, 'freno'], ['a2', 0.4]],
        pasos: [{ sec: [['s', 0.8], ['g', 1.3, 'suave'], ['g', 0.25], ['a', 1.3, 'suave']], desde: 's' }, 'rep', { rep: 1.3 }]
      };
    })();
    /* a una mano, de lado a la máquina (queda a su izquierda): con las rodillas algo flexionadas, coge el estribo con la palma hacia
       arriba y lleva la mano junto a los muslos; sin mover el codo, lo sube hacia el pecho y lo baja despacio */
    COREO['curl-polea-una-mano'] = (function () {
      var XL = 52, R = [XL - 17, 30, 3], P = sobre(FLEX, sobre(LIBRE, { mi: SUP })), C = codoDe(P, 4, 5);
      var Pg = function (k) { return sobre(LIBRE, { pel: [5, PIE - 2 - k * 0.5, -k * 0.3], giro: [0, k, 0], col: [3, 16, 0], cab: [-k * 0.4, -8, 0], p: { suelo: [15, 0], abre: 9, polo: [0.3, 0.1, 1] }, mi: SUP }); };
      var k = busca(function (x) { return largo(menos(resolver(Pg(x)).i.hom, R)); }, BRAZO - 1, 5, 80);
      return {
        vista: [-34, 28], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'], reposo: ['s'],
        material: [['polea', { en: [XL, 3], rumbo: 90, alto: 22, a: 'i', agarre: 'asa', reposo: R, encuadre: 150 }]],
        posturas: {
          s: sobre(FLEX, { b: aLosLados(8), m: SUELTA }), g: conAgarre(Pg(k), R, [0.6, 0.3, -1], 'bi'),
          a: sobre(P, { bi: doblado(P, C, 13) }), b: sobre(P, { bi: doblado(P, C, 146) })
        },
        encuadra: ['s', 'g'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.3], ['a', 2.0, 'freno'], ['a', 0.45]],
        pasos: ['s', { sec: [['g', 1.2, 'suave'], ['g', 0.25], ['a', 1.2, 'suave']], desde: 's' }, 'rep']
      };
    })();
    /* entre dos poleas altas: coge un estribo con cada mano, las palmas hacia arriba; estira los brazos hacia los lados, a la altura de
       los hombros; y, sin mover los codos, lleva las manos hacia los lados de la cabeza */
    COREO['curl-polea-alta'] = (function () {
      var X = 106, HP = 190, Ri = [X - 26, HP - 32, 0], Rd = [-Ri[0], Ri[1], 0];
      var centro = { p: { suelo: [13, 0], abre: 8 } }, h = resolver(centro).i.hom, C = [h[0] + D.brazo, h[1] + 0.5, h[2]];
      var enCruz = function (fi) { return flexion(centro, C, fi, [0, 1, 0]); };
      /* un paso hacia la polea de su izquierda: lo que haga falta para que esa mano llegue al estribo */
      var paso = function (k) { return { pel: [k, PIE - 1, 0], giro: [0, 0, 5], col: [0, 8, 0], pi: { suelo: [k + 15, 0], abre: 14 }, pd: { suelo: [k - 13, 0], abre: 6 } }; };
      var k = busca(function (x) { return largo(menos(resolver(paso(x)).i.hom, Ri)); }, BRAZO - 1.5, 0, 60);
      var dob = enCruz(128);
      var g1 = conAgarre(sobre(paso(k), { mi: SUP, bd: aLosLados(12), md: SUELTA }), Ri, [0.5, -1, 0.2], 'bi');
      var g2 = conAgarre(sobre(refleja(paso(k)), { md: SUP, bi: { a: [dob.a[0] - k * 0.6, dob.a[1] - 6, dob.a[2] + 3], polo: [1, -0.8, 0] }, mi: SUP }), Rd, [-0.5, -1, 0.2], 'bd');
      return {
        vista: [0, [34, 14]], rastro: 'manos', esfuerzo: [0, 1], clavos: ['ti', 'td'],
        material: [['polea', { en: [X, 0], rumbo: 90, alto: HP, a: 'i', agarre: 'asa', reposo: Ri, reposoEn: ['s'], encuadre: HP + 14 }],
                   ['polea', { en: [-X, 0], rumbo: -90, alto: HP, a: 'd', agarre: 'asa', reposo: Rd, reposoEn: ['s', 'g1'], encuadre: HP + 14 }]],
        posturas: {
          s: sobre(centro, { b: aLosLados(8), m: SUELTA }), g1: g1, g2: g2,
          b: sobre(centro, { b: dob, m: SUP }), a: sobre(centro, { b: enCruz(9), m: SUP })
        },
        encuadra: ['s', 'g1', 'g2'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.6], ['a', 2.0, 'freno'], ['a', 0.45]],
        pasos: [{ sec: [['s', 0.5, null, []], ['g1', 1.2, 'suave', []], ['g1', 0.2, null, []], ['g2', 1.7, 'suave', []], ['g2', 0.2, null, []], ['b', 1.3, 'suave', []]], desde: 's' },
                { sec: [['a', 1.6, 'freno']], desde: 'b' }, 'rep']
      };
    })();
    /* tumbado boca arriba en el suelo, con los pies hacia la máquina: la barra corta de la polea más baja espera sobre los muslos; la
       coge con las palmas hacia arriba, los brazos estirados y los codos a los lados, y tira de ella en arco hasta el pecho.
       Con los brazos estirados hasta lo alto de los muslos, el codo no toca el suelo; al doblarlos baja a apoyarse en él, junto al
       costado, y de ahí gira el antebrazo: es la única forma de que la barra acabe en el pecho y no en el cuello */
    COREO['curl-tumbado-polea'] = (function () {
      var G = 19, ZC = 140, YB = 24.3;                /* la barra, encima de los muslos (el pantalón llega a 23 cm del suelo) */
      var P = sobre(SUPINO_SUELO, { cab: [8, 0, 0], p: { a: [10, 6.8, 117.4], polo: [0, 1, 0] }, t: { punta: [0, 1, 0.12], arriba: [0, 0.12, -1] }, m: SUP_BARRA });
      var h = resolver(P).i.hom, L = D.antebrazo + D.mano;
      /* estirados: el codo, doblado 12 grados hacia arriba, sobre la línea del hombro al puño */
      var f = 12 * RAD, d = Math.sqrt(D.brazo * D.brazo + L * L + 2 * D.brazo * L * Math.cos(f));
      var g = [G, YB, h[2] + Math.sqrt(d * d - (G - h[0]) * (G - h[0]) - (YB - h[1]) * (YB - h[1]))];
      var w = unidad(menos(g, h)), arr = unidad(sinParte([0, 1, 0], w)), al = Math.asin(L * Math.sin(f) / d);
      var Ca = mas(h, por(mas(por(w, Math.cos(al)), por(arr, -Math.sin(al))), D.brazo));
      var a = sobre(P, { b: { a: mas(Ca, por(unidad(menos(g, Ca)), D.antebrazo)), polo: menos(Ca, h) } });
      /* doblados: el codo, en el suelo, junto al costado */
      var C = [h[0] + 3.5, 6.2, h[2] + Math.sqrt(D.brazo * D.brazo - 3.5 * 3.5 - (h[1] - 6.2) * (h[1] - 6.2))];
      var en = function (fi) { return sobre(P, { b: flexionG(P, C, fi, [0, 1, 0], G) }); };
      return {
        vista: [-55, -140], picado: 20, rastro: 'manos', esfuerzo: [0, 1], reposo: ['s'],
        material: [['polea', { en: [0, ZC], alto: 14, a: 'manos', agarre: 'barra', reposo: g, ancho0: G, sobra: 6, encuadre: 60 }]],
        /* para coger la barra, primero levanta las manos del suelo (s1) y después las gira: girándolas a ras de suelo, el canto lo rozaba */
        posturas: { s: sobre(P, { b: { a: [C[0] + 4, ALTO_MUN, C[2] + 23], polo: [0.4, -0.2, 1] }, m: EN_SUELO }),
          s1: sobre(P, { b: { a: [C[0] + 2.5, 13.5, C[2] + 24], polo: [0.4, -0.2, 1] }, m: { tipo: 'abierta', palma: [0, -1, 0] } }), a: a, m: en(84), b: en(142) },
        encuadra: ['s'],
        rep: [['m', 0.75, 'entra'], ['b', 0.65, 'sale'], ['b', 0.7], ['m', 0.9, 'entra'], ['a', 1.1, 'sale'], ['a', 0.45]],
        pasos: ['s', { sec: [['s1', 0.6, 'entra'], ['a', 0.9, 'sale']], desde: 's' }, 'rep']
      };
    })();

    /* ══════════ en la barra fija ══════════ */
    /* el remo invertido con las palmas hacia él: cuelga bajo la barra con los brazos estirados y el cuerpo recto, sobre los talones; en el
       paso 2 afirma los hombros y empieza a doblar los codos; en el 3 tira hasta acercar el pecho a la barra y baja con control */
    COREO['remo-invertido-supino'] = (function () {
      var HB = 80, ZT = 88, G = 20;
      var bajo = function (ang, hom, polo) {
        var s = Math.sin(ang * RAD), c = Math.cos(ang * RAD);
        return { pel: [0, 8 + 78 * s, ZT - 78 * c], giro: [0, -(90 - ang), 0], hom: hom, p: { e: 0, z: 0, c: 0 }, t: { punta: [0, 0.97, 0.24], arriba: [0, 0.24, -0.97] }, m: EN_BARRA_SUP, b: { a: [G, HB - 8, 0], polo: polo || [0.4, -1, 0.1] } };
      };
      /* el ángulo del cuerpo con el que el hombro queda a «d» del agarre */
      var con = function (d, hom) { return busca(function (x) { return largo(menos(resolver(bajo(x, hom)).i.hom, [G, HB, 0])); }, d, 4, 60); };
      var a0 = con(BRAZO - 0.3, [1, 2.4]), a2 = con(BRAZO - 0.3, [0, -2]), b = con(23.5, [0, -2.4]);
      return {
        vista: [-72, -28], rastro: 'pecho', esfuerzo: [0, 4], clavos: ['mi@0:' + G, 'md@0:' + (-G), 'ti', 'td'],
        material: [['barra_dominadas', { alto: HB, ancho: 62 }]],
        posturas: { a: bajo(a0, [1, 2.4]), a2: bajo(a2, [0, -2]), m: bajo(a2 + (b - a2) * 0.5, [0, -2.2]), b: bajo(b, [0, -2.4]) },
        inicio: 'm', encuadra: ['a'],
        rep: [['b', 0.6, 'sale'], ['b', 0.4], ['a2', 1.8, 'freno'], ['a2', 0.4], ['m', 0.6, 'entra']],
        pasos: ['a', { sec: [['a2', 0.9, 'suave'], ['m', 0.9, 'entra']], desde: 'a' }, 'rep']
      };
    })();
    /* el curl con el peso del cuerpo: bajo una barra a la altura del pecho, con los pies por delante de ella, la coge con las palmas hacia
       él; se echa hacia atrás hasta estirar los brazos (el cuerpo, recto e inclinado, sobre los talones); y dobla los codos, que quedan
       altos y cerca de la barra, para acercar el tronco a ella: arriba la barra queda ante la cara, como la mancuerna al final de un curl */
    COREO['curl-biceps-peso-corporal'] = (function () {
      var HB = 110, ZT = 50, G = 19, M = [G, HB, 0], YT = 10;
      var HACIA_EL = { tipo: 'puno', barra: [1, 0, 0], palma: [0, 0.7, -0.7] };
      var cuerpo = function (beta, extra) {
        var s = Math.sin(beta * RAD), c = Math.cos(beta * RAD);
        return sobre({ pel: [0, YT + 78 * s, ZT - 78 * c], giro: [0, -(90 - beta), 0], p: { e: 0, z: 0, c: 0 }, t: { punta: [0, c, s], arriba: [0, s, -c] }, m: HACIA_EL }, extra || {});
      };
      /* el ángulo del cuerpo con el que el hombro queda a «d» de la barra */
      var con = function (d, extra) { return busca(function (x) { return largo(menos(resolver(cuerpo(x, extra)).i.hom, M)); }, d, 20, 75); };
      var b0 = con(BRAZO - 0.4, { hom: [0, 1] }), b1 = con(22);
      return {
        vista: [70, 24], rastro: 'pecho', esfuerzo: [0], clavos: ['mi@0:' + G, 'md@0:' + (-G), 'ti', 'td'],
        material: [['barra_dominadas', { alto: HB, ancho: 62 }]],
        posturas: {
          s: conAgarre(cuerpo(b0 + (b1 - b0) * 0.72), M, [0.5, -1, 0]),
          a: conAgarre(cuerpo(b0, { hom: [0, 1] }), M, [0.6, -0.5, 0.3]),
          b: conAgarre(cuerpo(b1, { cab: [8, 0, 0] }), M, [0.45, 0.35, 1])
        },
        encuadra: ['s'],
        rep: [['b', 1.25, 'empuje'], ['b', 0.4], ['a', 1.9, 'freno'], ['a', 0.4]],
        pasos: ['s', { sec: [['a', 1.6, 'suave']], desde: 's' }, 'rep']
      };
    })();
    /* el muscle-up, en sus tres tiempos: una dominada explosiva (la enseña dos veces: la segunda se queda arriba, con la barra ante la
       parte alta del pecho); el giro rápido de las muñecas, con el que los antebrazos pasan por encima de la barra; y, con el cuerpo
       inclinado hacia delante, estirar los codos hasta quedar con la barra a la altura de la cintura y los brazos rectos */
    COREO['muscle-up'] = (function () {
      var G = 28, M = [G, ALTO_BARRA, 0];
      var ENCIMA = { tipo: 'puno', barra: [1, 0, 0], palma: [0, -1, -0.2] }, APOYO = { tipo: 'puno', barra: [1, 0, 0], palma: [0, -0.3, -1] };
      var p = conAgarre(sobre(COLGADO, { pel: [0, 178.8, -9.5], giro: [0, -14, 0], hom: [-1, -1.5], col: [-4, 0, 0], cab: [5, 0, 0], p: { e: 22, z: 0, c: 14 } }), M, [1, -1, -0.3]);
      var t_ = conAgarre({ pel: [0, 207.3, -20.75], giro: [0, 30, 0], cab: [-20, 0, 0], p: { e: 34, z: 0, c: 16 }, t: { tob: 30 }, m: ENCIMA }, M, [0.8, 0.5, -1]);
      var s = conAgarre({ pel: [0, 241, -12], giro: [0, 8, 0], cab: [-4, 0, 0], hom: [-1.5, 0], p: { e: 14, z: 0, c: 4 }, t: { tob: 34 }, m: APOYO }, M, [1, -0.1, -0.6]);
      return {
        vista: [66, 18], rastro: 'hombros', clavos: clavosB(G),
        material: [barraD({ ancho: 64 })],
        posturas: { a: miraBarra(cuelga(G), -4, -10), a2: miraBarra(activo(G), -5, -14), p: p, t: t_, s: s },
        encuadra: ['p', 't', 's'],
        /* (nota 173) La dominada explosiva y el paso por encima de la barra iban con «sale», que es la curva de los saltos: arranca ya
           lanzada. Desde parado, el codo pasaba de 0 a 8,1 cm de un cuadro al siguiente (486 cm/s: el tirón de la ficha 461 de la
           auditoría V13), y nadie arranca así colgado de una barra. Van con «empuje», la curva de las subidas medidas a personas
           (nota 143): arranca sin golpe, llega a su punta antes de la mitad (1,7 veces la media) y frena largo. Sigue siendo
           «más rápida de lo normal»: medio segundo, por 1,25 de la dominada de siempre. Y antes de la primera se queda un instante
           con los hombros activos (a2, 0,2 s, que se quitan de la espera colgado): sin esa parada el motor no sabe que arranca de
           parado (paradasDe) y «empuje» salía lanzada igual */
        pasos: [{ sec: [['a', 0.7], ['a2', 0.45, 'suave'], ['a2', 0.2], ['p', 0.5, 'empuje'], ['p', 0.25], ['a2', 1.2, 'freno'], ['a2', 0.35], ['p', 0.5, 'empuje']], desde: 'a' },
                { sec: [['p', 0.5], ['t', 0.6, 'empuje']], desde: 'p' },
                { sec: [['t', 0.4], ['s', 1.3, 'empuje']], desde: 't' }]
      };
    })();

    /* ══════════ el estiramiento ══════════ */
    /* de pie, con un brazo cerca de una pared (queda a su izquierda): lo estira y apoya la mano en ella; gira el cuerpo con suavidad hacia
       el otro lado; y cambia de brazo (se da la vuelta: la pared queda a su derecha) */
    COREO['estiramiento-biceps-pared'] = (function () {
      var L = D.brazo + D.antebrazo - 0.35;           /* del hombro a la muñeca, con el brazo estirado */
      var punto = [D.hombroX + Math.sqrt(L * L - 2.5 * 2.5 - 2 * 2), 127, -2], punto2 = [punto[0], punto[1], -punto[2]];
      var mano = apoyada([0, 1, 0], [1, 0, 0]);          /* apoyada de plano en la pared, con los dedos hacia arriba: la muñeca, a ALTO_MUN de ella */
      var estira = { bi: { a: punto, polo: [0.3, -1, -0.4] }, mi: mano, md: SUELTA };
      var vuelto = { pi: { suelo: [-10, 0], abre: 6 }, pd: { suelo: [10, 0], abre: 6 }, bd: { a: punto2, polo: [0.3, -1, 0.4] }, md: mano, mi: SUELTA };
      /* al girar el cuerpo, se arrima a la pared lo justo para que el brazo siga estirado y la mano no se mueva */
      var girado = function (x) { return sobre(estira, { pel: [x, 86, 2], giro: [-38, 0, 0], cab: [0, 10, 0] }); };
      var girado2 = function (x) { return sobre(vuelto, { pel: [x, 86, -2], giro: [218, 0, 0], cab: [0, -10, 0] }); };
      var x2 = busca(function (x) { return largo(menos(resolver(girado2(x)).d.hom, punto2)); }, L, 0, 14);
      var posturas = {
        s: { b: aLosLados(8), m: SUELTA },
        a: estira,
        b: aUnBrazo(girado, punto, 0, 14),
        a2: sobre(vuelto, { giro: [180, 0, 0] }),
        b2: girado2(x2)
      };
      /* la media vuelta, con los brazos sueltos: los pies giran con el cuerpo, sin atravesar el suelo. (Nota 81) La da de espaldas a la pared y
         de cara a la cámara (antes, de cara a la pared), y la cámara pasa con él al otro lado (dosLados, al final del fichero). Antes de
         girar baja el brazo (v0) y hasta haber girado (v3) no apoya la otra mano: si no, a medio camino la mano se metía en la pared
         (1,6 cm). Esa mano va clavada a su camino, que es recto */
      var SUELTOS = { b: aLosLados(8), m: SUELTA }, T2 = ['ti', 'td'];
      posturas.v0 = SUELTOS; posturas.v3 = sobre({ pi: vuelto.pi, pd: vuelto.pd, giro: [180, 0, 0] }, SUELTOS);
      var vuelta = [['v0', 0.5, 'suave', ['mi', 'ti', 'td']]].concat(mediaVuelta(posturas, 'v', 1.1, SUELTOS, 'v3', -1), [['a2', 0.6, 'suave', ['md', 'ti', 'td']]]);
      return {
        vista: [-34, -150], isometrico: 'b2', clavos: [],
        material: [['pared', { x: punto[0] + ALTO_MUN, z: 0, normal: [-1, 0, 0], ancho: 130 }]],
        posturas: posturas,
        inicio: 's', encuadra: ['b', 'b2'],
        pasos: ['s', { sec: [['a', 1.4, 'suave', T2]], desde: 's' },
                { sec: [['b', 1.4, 'suave', ['mi', 'ti', 'td']], ['b', 0.7, null, ['mi', 'ti', 'td']], ['a', 0.7, 'suave', ['mi', 'ti', 'td']]].concat(vuelta, [['b2', 1.1, 'suave', ['md', 'ti', 'td']]]), desde: 'a', dura: 6.7 }]
      };
    })();

    /* ══════════ con botellas, garrafas o latas (bloque 22): el peso que hay en casa ══════════
       Las mismas posturas que con mancuernas donde la ficha dice lo mismo; lo que cambia es lo que lleva en la mano (50-material.js, botellas)
       y lo que cada ficha diga de más o de menos (los pies, la silla, el banco del parque). Donde la ficha no dice hacia dónde miran las
       palmas, van hacia delante todo el camino (el curl de siempre), sin giros que no pida */
    var CADERA = { p: { suelo: [10.5, 0], abre: 7 } };                /* «con los pies a la anchura de la cadera» */
    var PIE_ADELANTADO = { pi: { suelo: [10, 8], abre: 5 }, pd: { suelo: [-10, -5], abre: 5 } };       /* «con un pie algo adelantado» */
    /* una botella en cada mano, a los lados: cruzada ante el muslo si las palmas miran hacia delante o hacia atrás (con el fondo hacia
       dentro), y de delante atrás junto a él si miran al cuerpo; el brazo, un poco más abierto que con una mancuerna, para que no tropiece
       con el muslo */
    function conBotellas(P, mano, ade, fuera, fi) { var Q = sobre(P, { m: mano || SUP }), C = codoDe(Q, ade == null ? 5 : ade, fuera == null ? 8 : fuera); return { P: Q, C: C, b: doblado(Q, C, fi == null ? 14 : fi) }; }
    /* con botellas de agua: de pie, una en cada mano; con los brazos pegados a los costados, dobla los codos despacio hasta que llegan a los
       hombros; y las baja despacio */
    COREO['curl-biceps-botellas'] = (function () {
      var L = conBotellas(CADERA), P = L.P;
      return {
        vista: [46, 0], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'], material: [['botellas']],
        posturas: { a: sobre(P, { b: L.b }), b: sobre(P, { b: doblado(P, L.C, 146) }) },
        rep: [['b', 1.7, 'empuje'], ['b', 0.3], ['a', 2.1, 'freno'], ['a', 0.45]],
        pasos: ['a', 'rep', { rep: 2.0 }]
      };
    })();
    /* el alterno con garrafas: una en cada mano, con las palmas hacia arriba (hacia delante, con los brazos colgando) y los codos cerca del
       cuerpo; sube despacio una; la baja despacio y sube la otra. La garrafa cuelga de su asa, a plomo */
    COREO['curl-alterno-garrafas'] = alterno({ base: RECTO, mano: SUP, ade: 3, fuera: 9, abajo: 12, arriba: 140, sube: 1.7, baja: 1.9, material: [['botellas', { forma: 'garrafa' }]] });
    /* el martillo alterno: con un pie algo adelantado, una botella en cada mano junto a los muslos y las palmas mirando al cuerpo; sube una
       hacia la parte delantera del hombro sin girar la muñeca, mientras el otro brazo se queda abajo; la baja despacio hasta estirar el
       codo, y el otro brazo */
    COREO['curl-martillo-alterno-botellas'] = alterno({ base: PIE_ADELANTADO, mano: NEU, ade: 2, fuera: 7, abajo: 5, arriba: 144, baja: 1.9, vista: [50, 0], material: [['botellas']] });
    /* el martillo: lo mismo, con los dos brazos a la vez; los hombros, abajo y atrás; los codos no se adelantan */
    COREO['curl-martillo-botellas'] = (function () {
      var P = sobre(PIE_ADELANTADO, { hom: [-1, -1], m: NEU }), C = codoDe(P, 2, 7);
      return {
        vista: [52, 0], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'], material: [['botellas']],
        posturas: { a: sobre(P, { b: doblado(P, C, 5) }), b: sobre(P, { b: doblado(P, C, 142) }) },
        rep: [['b', 1.3, 'empuje'], ['b', 0.3], ['a', 2.0, 'freno'], ['a', 0.45]],
        pasos: ['a', 'rep', { rep: 1.6 }]
      };
    })();
    /* de arrastre: las palmas hacia delante; los codos van hacia atrás y las botellas suben rozando el tronco hasta la altura del pecho;
       una pausa arriba, y bajan despacio por el mismo camino */
    COREO['curl-arrastre-botellas'] = (function () {
      var L = conBotellas(RECTO), P = L.P, h = resolver(P).i.hom, g0 = agarreDe(sobre(P, { b: L.b }));
      var g1 = [h[0] + 5, h[1] - 15.5, h[2] + 14];
      var en = function (k, polo) { return conAgarre(P, mezcla(g0, g1, k), polo); };
      return {
        vista: [64, 14], rastro: 'mi', esfuerzo: [0, 1], clavos: ['ti', 'td'], material: [['botellas']],
        posturas: { a: sobre(P, { b: L.b }), m: en(0.5, [0.35, -0.75, -1]), b: sobre(en(1, [0.3, -0.55, -1]), { hom: [0, -1.5] }) },
        rep: [['m', 0.7, 'entra'], ['b', 0.7, 'sale'], ['b', 0.7], ['m', 1.0, 'lineal'], ['a', 1.0, 'sale'], ['a', 0.45]],
        pasos: ['a', 'rep', { rep: 1.4 }]
      };
    })();
    /* invertido: las palmas hacia abajo (hacia atrás, con los brazos colgando) y los brazos estirados; con los codos abajo y pegados a los
       costados, las botellas suben hacia los hombros; y bajan despacio. El fondo de la botella, hacia dentro, como en los demás */
    COREO['curl-invertido-botellas'] = (function () {
      var L = conBotellas(RECTO, PRO), P = L.P;
      return {
        vista: [46, 0], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'], material: [['botellas', { alReves: true }]],
        posturas: { a: sobre(P, { b: L.b }), b: sobre(P, { b: doblado(P, L.C, 140) }) },
        rep: [['b', 1.3, 'empuje'], ['b', 0.3], ['a', 2.0, 'freno'], ['a', 0.45]],
        pasos: ['a', 'rep', { rep: 1.6 }]
      };
    })();
    /* el martillo cruzado: los brazos a los lados y las palmas mirando hacia dentro; una botella sube hacia el hombro contrario, cruzando
       el brazo por delante del tronco, y baja; y el otro brazo, hacia el otro hombro */
    COREO['curl-martillo-cruzado-botellas'] = (function () {
      /* las palmas, hacia dentro: dicho en el mundo en todas las posturas (abajo es lo mismo que el giro neutro; mezclado con él, la mano
         daba un tironcito al pasar de uno a otro) */
      var P = sobre(RECTO, { m: { tipo: 'puno', palma: [-1, 0, 0] } }), C = codoDe(P, 2, 7), ab = doblado(P, C, 6), h = resolver(P).i.hom, Q = sobre(P, { bd: reflejo(ab) });
      /* arriba, la palma mira al pecho y la botella queda de pie ante él, con el tapón hacia arriba (dicho en el mundo: con el antebrazo
         cruzado, el giro del codo la echaría contra el cuello). Y de camino pasa por delante de la cadera, no a través de ella (im) */
      var i = conAgarre(sobre(Q, { mi: { tipo: 'puno', palma: [0, 0, -1] } }), [-h[0] + 8, h[1] - 12, h[2] + 19.5], [1, -1, 0.5], 'bi');
      var im = conAgarre(sobre(Q, { mi: { tipo: 'puno', palma: [-0.8, 0, -0.6] } }), [h[0] - 7, h[1] - 37, h[2] + 25], [1, -1, 0.2], 'bi');
      return {
        vista: [18, 62], rastro: 'mi', esfuerzo: [0, 1, 6, 7], clavos: ['ti', 'td'], material: [['botellas']],
        posturas: { a: sobre(P, { b: ab }), i: i, d: refleja(i), im: im, dm: refleja(im) },
        rep: [['dm', 0.6, 'entra'], ['d', 0.7, 'sale'], ['d', 0.35], ['dm', 0.9, 'entra'], ['a', 1.0, 'sale'], ['a', 0.25],
              ['im', 0.6, 'entra'], ['i', 0.7, 'sale'], ['i', 0.35], ['im', 0.9, 'entra'], ['a', 1.0, 'sale'], ['a', 0.25]],
        pasos: ['a', { sec: [['im', 0.6, 'entra'], ['i', 0.7, 'sale'], ['i', 0.35], ['im', 0.9, 'entra'], ['a', 1.0, 'sale']], desde: 'a' }, 'rep']
      };
    })();
    /* Zottman: sube con las palmas hacia delante; arriba, una pausa, las gira hacia abajo y baja; abajo, otra pausa, y las vuelve a girar
       hacia delante */
    COREO['curl-zottman-botellas'] = (function () {
      /* (abajo, el antebrazo algo más adelantado: con las palmas hacia atrás el tapón queda hacia dentro, ante el muslo) */
      var L = conBotellas(RECTO, SUP, 5, 8, 20), P = L.P, C = L.C, Pp = sobre(P, { m: PRO }), arriba_ = doblado(P, C, 144);
      return {
        vista: [40, -4], rastro: 'mi', esfuerzo: [2], clavos: ['ti', 'td'], material: [['botellas']],
        posturas: { a: sobre(P, { b: L.b }), u: sobre(P, { b: arriba_ }), up: sobre(Pp, { b: arriba_ }), ap: sobre(Pp, { b: L.b }) },
        inicio: 'ap', encuadra: ['a'],
        rep: [['a', 0.9, 'suave'], ['a', 0.3], ['u', 1.3, 'empuje'], ['u', 0.5], ['up', 0.9, 'suave'], ['up', 0.2], ['ap', 2.3, 'freno'], ['ap', 0.5]],
        pasos: ['a', { sec: [['u', 1.3, 'empuje']], desde: 'a' }, { sec: [['u', 0.5], ['up', 0.9, 'suave'], ['up', 0.2], ['ap', 2.3, 'freno']], desde: 'u' }, { rep: 6.4 }]
      };
    })();

    /* el curl y el press con latas: una en cada mano, a los lados, con las palmas hacia delante; con los codos pegados al cuerpo las sube y,
       arriba, abre los codos hacia los lados (los brazos, en ángulo recto; las latas, a la altura de los ojos); estira los brazos y las junta
       por sus bordes encima de la cabeza; y deshace el camino. De la subida a los codos abiertos la palma gira de mirar al hombro a mirar
       hacia delante: de paso mira hacia dentro (ce), para que no dude por dónde. Arriba, como en los tríceps: Jérôme tiene la cabeza grande
       y los brazos estirados con las manos juntas no caben a sus lados; sube los hombros, mete la barbilla y los lleva algo hacia atrás */
    COREO['curl-press-latas'] = (function () {
      var L = conBotellas(RECTO, SUP, 5, 6, 12), P = L.P, h = resolver(P).i.hom;
      var DENTRO = { tipo: 'puno', barra: [0, 0, 1], palma: [-1, 0, 0] }, DELANTE = { tipo: 'puno', barra: [1, 0, 0], palma: [0, 0, 1] };
      var Pu = sobre(P, { hom: [4, 0], cab: [10, 0, 0], m: DELANTE }), hu = resolver(Pu).i.hom;
      var c = sobre(P, { b: doblado(P, L.C, 150) });
      var ce = conAgarre(sobre(P, { m: DENTRO }), [h[0] + 13, h[1] + 13, h[2] + 12], [1, -0.9, 0.1]);
      var e = conAgarre(sobre(P, { m: DELANTE }), [h[0] + 25.6, h[1] + 23.5, h[2] + 2], [1, -0.5, 0]);
      var u = conAgarre(Pu, [5.7, hu[1] + 55, hu[2] - 13.7], [1, -0.2, 0.5]);
      return {
        vista: [30, 80], rastro: 'manos', clavos: ['ti', 'td'], material: [['botellas', { forma: 'lata' }]],
        posturas: { a: sobre(P, { b: L.b }), c: c, ce: ce, e: e, u: u },
        pasos: ['a',
          { sec: [['c', 1.7, 'empuje'], ['c', 0.3], ['ce', 0.7, 'entra'], ['e', 0.75, 'sale']], desde: 'a' },
          { sec: [['u', 1.3, 'empuje']], desde: 'e' },
          { sec: [['e', 1.4, 'freno'], ['ce', 0.55, 'entra'], ['c', 0.55, 'sale'], ['a', 1.7, 'freno']], desde: 'u' }]
      };
    })();
    /* con una garrafa a dos manos: de pie, con los pies a la anchura de la cadera, la sujeta delante del cuerpo con las dos manos; mete un
       poco la pelvis; dobla los codos y la sube despacio hasta el pecho, con las palmas hacia el techo; y la baja despacio estirándolos.
       La garrafa va tumbada sobre las dos palmas («con el tapón bien cerrado»), que la sujetan por debajo: abajo, con la muñeca doblada
       hacia ella; arriba, con las palmas hacia el techo. Las manos no cambian de sitio bajo ella: el antebrazo gira en un cono, como con una
       barra (codoHacia, abre). «Meta la pelvis»: la pelvis gira 6° hacia atrás y la zona lumbar se aplana lo mismo; el tronco sigue derecho */
    COREO['curl-garrafa-dos-manos'] = (function () {
      var G = 7.5, Z = 17.5, palma = function (mun) { return { tipo: 'suelta', prono: -90, mun: mun }; };
      var en = function (Q, fi, mun) {
        var R = sobre(Q, { m: palma(mun) }), zb = resolver(R).pel[2] + Z, C = codoHacia(R, G, zb, 14), dx = abre(C, G);
        return sobre(R, { b: doblado(R, C, fi == null ? fiPara(C, zb, dx) : fi, dx) });
      };
      var METIDA = sobre(CADERA, { giro: [0, -6, 0], col: [6, 0, 0] });
      return {
        vista: [40, 84], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'], material: [['botellas', { forma: 'garrafa', dos: true, tumbada: true }]],
        posturas: { a: en(CADERA, null, 42), a2: en(METIDA, null, 42), b: en(METIDA, 112, 6) },
        inicio: 'a2',
        rep: [['b', 1.9, 'empuje'], ['b', 0.3], ['a2', 2.2, 'freno'], ['a2', 0.45]],
        pasos: ['a', { sec: [['a2', 1.2, 'suave']], desde: 'a' }, 'rep', { rep: 2.2 }]
      };
    })();

    /* ── sentado, con botellas ── */
    var SILLA_DETRAS = ['silla', { en: [0, -2], sesgo: -20 }];       /* la silla de casa: sentado en su mitad de delante, sin tocar el respaldo */
    /* en una silla: erguido, sin apoyarse en el respaldo, con los pies en el suelo y una botella pequeña en cada mano; con los brazos a los
       lados y los codos pegados al cuerpo, las lleva hacia los hombros; y vuelve despacio. Los brazos cuelgan por fuera del asiento */
    COREO['curl-biceps-sentado-silla-botellas'] = (function () {
      var P = sobre(sentadoAlBorde(0), { m: SUP }), C = codoDe(P, 3, 11);
      return {
        vista: [-40, 6], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'], material: [SILLA_DETRAS, ['botellas', { forma: 'pequena' }]],
        posturas: { a: sobre(P, { b: doblado(P, C, 8) }), b: sobre(P, { b: doblado(P, C, 146) }) },
        rep: [['b', 1.3, 'empuje'], ['b', 0.3], ['a', 2.0, 'freno'], ['a', 0.45]],
        pasos: ['a', 'rep', { rep: 1.6 }]
      };
    })();
    /* en el banco del parque, con la espalda apoyada en el respaldo y una botella en cada mano (junto a los muslos, por encima del asiento:
       el banco es ancho y los brazos no cuelgan); dobla despacio los dos codos a la vez y las lleva hacia el pecho; y las baja con suavidad */
    COREO['curl-sentado-botellas-banco-parque'] = (function () {
      var P = sentadoEnParque(true, 0, { m: SUP }), C = codoDe(P, 4, 12.5);
      return {
        vista: [-36, 12], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'], material: [bancoParque(true), ['botellas']],
        posturas: { a: sobre(P, { b: doblado(P, C, 52) }), b: sobre(P, { b: doblado(P, C, 138) }) },
        rep: [['b', 1.8, 'empuje'], ['b', 0.3], ['a', 2.1, 'freno'], ['a', 0.45]],
        pasos: ['a', 'rep', { rep: 2.1 }]
      };
    })();
    /* ── el curl concentrado, en casa y en el parque: de un brazo y después del otro ──
       Sentado con las piernas separadas y el peso en una mano, colgando entre las piernas (s); apoya la parte de atrás de ese brazo en la
       cara interna del muslo del mismo lado (a); con la palma hacia delante lo sube hacia el hombro sin despegarlo y lo baja despacio (la
       repetición); y cambia de brazo: las dos manos se juntan entre las piernas, la otra lo coge (t) y hace lo mismo del otro lado, que la
       cámara pasa a ver como veía el primero (dosLados).
       La botella va con el fondo hacia fuera (alReves): con la palma hacia delante queda cruzada entre las piernas, y lo largo de ella
       (el cuello y el tapón) cabe hacia dentro, no contra la espinilla.
       o: { asiento, forma, vista; cuelga: lo que cuelga por debajo del puño (una garrafa pequeña: 23 cm): abajo el antebrazo no llega a
       plomo: se queda adelantado lo justo para que no toque el suelo, y hacia delante, entre los pies } */
    function concentradoCasa(o) {
      var S = abierto({ suelo: [29, 34], abre: 24 }), C = enMusloDentro(S(0), 0.8);
      var inc = busca(function (x) { return largo(menos(resolver(S(x)).i.hom, C)); }, D.brazo, 30, 88);
      var P = S(inc, { mi: SUP }), hP = resolver(P).i.hom;
      /* abajo: el antebrazo, a plomo; o, con algo que cuelga, adelantado lo justo para que eso quede a 3 cm del suelo */
      var ta = o.cuelga ? Math.acos(entre((C[1] - o.cuelga - 3) / (D.antebrazo + D.mano), -1, 1)) : 0;
      /* (la botella, cruzada, con el antebrazo un dedo hacia dentro de la plomada: su fondo no roza la espinilla) */
      var abajo = { a: mas(C, por(o.cuelga ? [0, -Math.cos(ta), Math.sin(ta)] : unidad([-0.08, -1, 0]), D.antebrazo)), polo: menos(C, hP) };
      var AL_CENTRO = { tipo: 'puno', palma: [-1, 0, 0] };         /* las palmas, una frente a otra (dicho en el mundo: con el brazo colgando estirado el codo no lo dice) */
      var P0 = S(14, { mi: AL_CENTRO }), h0 = resolver(P0).i.hom;
      var con = function (Q) { return sobre(Q, { bd: reflejo(sobreMuslo(Q)), md: EN_MUSLO }); };
      var a = con(sobre(P, { bi: abajo })), b = con(sobre(P, { bi: flexion(P, C, 140, [0, -1, 0]) }));
      /* el cambio: las dos manos, juntas entre las piernas (a 9 cm una de otra), con el tronco como estaba; van y vienen en línea recta (K4) */
      var T0 = S(inc, { m: AL_CENTRO }), yT = Math.max(o.cuelga ? 34 : 30, hP[1] - 54), zT = hP[2] + 6, K4 = ['mi', 'md', 'ti', 'td'];
      var t = conAgarre(conAgarre(T0, [4.5, yT, zT], [1, 0.1, -0.5], 'bi'), [-4.5, yT, zT], [-1, 0.1, -0.5], 'bd');
      return dosLados({
        vista: o.vista || [-28, 44], rastro: 'mi', rastroB: 'md', esfuerzo: [0], aguanta: ['b2'], clavos: ['ti', 'td'],
        material: [o.asiento, ['botellas', { forma: o.forma, lado: 'i', alReves: !o.cuelga, cambia: { d: ['t', 'a2', 'b2'] } }]],
        posturas: { s: con(estirado(P0, [3, h0[1] - 100, h0[2] + 34], 'bi', 0.5, [1, 0.2, -0.4])), a: a, b: b, t: t, a2: refleja(a), b2: refleja(b) },
        inicio: 'a', encuadra: ['s'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.35], ['a', 2.0, 'freno'], ['a', 0.45]],
        pasos: ['s', { sec: [['a', 1.6, 'suave']], desde: 's' }, 'rep',
                { sec: [['a', 0.7, 'suave'], ['t', 1.1, 'suave', K4], ['t', 0.3], ['a2', 1.2, 'suave', K4], ['a2', 0.25], ['b2', 1.3, 'empuje'], ['b2', 0.35], ['a2', 2.0, 'freno']], desde: 'a', dura: 8 }]
      }, 'a', 'a2');
    }
    COREO['curl-concentrado-botella-silla'] = concentradoCasa({ asiento: ['silla', { en: [0, -4], sesgo: -20 }], forma: 'botella' });
    COREO['curl-concentrado-garrafa-banco-parque'] = concentradoCasa({ asiento: bancoParque(false, { en: [0, 0] }), forma: 'garrafita', cuelga: 23 });

    /* ── con la mochila (bloque 25, nota 165) ── el curl: la mochila (o una bolsa de deporte) llena de arena o de libros, cogida con
       las dos manos, con las palmas hacia arriba y a la anchura de los hombros; la sube hacia los hombros doblando los codos, que no
       se separan del cuerpo; y la baja despacio, con el pecho quieto y moviendo solo los brazos. La mochila cuelga a plomo de los
       dos puños, atravesada, cogida por un costado (50-material.js): abajo queda delante de los muslos y arriba, delante del pecho,
       así que las manos suben hasta la altura de los hombros a un palmo por delante de ellos (más cerca, la mochila se metería en él) */
    COREO['curl-biceps-mochila'] = (function () {
      var base = { pel: [0, PIE - 1.5, 0], p: { suelo: [12, 0], abre: 7 }, m: SUPINO };
      return {
        vista: [50, 0], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'], material: [['mochila', { a: 'manos', agarre: 'costado', cuelga: 3.5, en: [0, 0, 3] }]],
        posturas: { a: sobre(base, { b: { e: 13, z: 0, g: 0, c: 8 } }), b: sobre(base, { b: { e: 13, z: 0, g: 0, c: 136 } }) },
        rep: [['b', 1.4, 'empuje'], ['b', 0.4], ['a', 2.0, 'freno'], ['a', 0.45]],
        pasos: ['a', { sec: [['b', 1.4, 'empuje']], desde: 'a' }, { rep: 1.4 }]
      };
    })();

    /* ── (nota 81) cuando cambia de lado, cambia la cámara ── Los que hacen un lado y después el otro dándose la vuelta: el segundo se veía
       de espaldas. [el ejercicio, la última postura del primer lado, la primera del segundo] (dosLados, en 70-coreografias.js) */
    [['estiramiento-biceps-pared', 'v0', 'v3']].forEach(function (q) { COREO[q[0]] = dosLados(COREO[q[0]], q[1], q[2], q[3]); });

  })();
    return {"curl-barra-z": "49740a9b2d10", "curl-barra-z-agarre-estrecho": "eb2b9b031c69", "curl-barra-agarre-ancho": "1f335f883347", "curl-barra-agarre-estrecho": "552503d97091", "curl-invertido-barra": "b72937f3eca8", "curl-barra-una-mano": "0eaeef2420ca", "curl-alterno-mancuernas": "e0813f593947", "curl-martillo-alterno": "d65bb4ec6dd1", "curl-martillo-cruzado": "2aedcef6da17", "curl-arrastre": "601c945889d7", "curl-zottman": "a5630f582437", "curl-invertido-mancuernas": "a2976149a923", "curl-kettlebell": "7d0f8cc88b8a", "curl-kettlebell-una-mano": "bfb012b8a84d", "curl-mancuernas-sentado": "4eab367d82de", "curl-inclinado-mancuernas": "baf6b1f07685", "curl-tumbado-banco": "985003b5b2f6", "curl-arana-mancuernas": "f62c806f3260", "curl-banco-inclinado-de-pie": "10c87c0fc965", "curl-concentrado": "ab3e48cb2803", "curl-concentrado-barra": "0719d317d3e5", "curl-predicador-barra": "ff9b97fde86d", "curl-predicador-mancuerna": "f3acfd9d5da0", "curl-predicador-martillo": "251f0121bf57", "curl-zottman-predicador": "1544293924b5", "curl-predicador-polea": "8bb7bba25bd7", "curl-arana-barra": "dcfaaa10bcd1", "curl-polea-baja": "73d6ab0fc69d", "curl-martillo-polea-cuerda": "398bb612444a", "curl-polea-una-mano": "835a1293eae0", "curl-polea-alta": "7de691557dd4", "curl-tumbado-polea": "c8a6c33bdb7f", "remo-invertido-supino": "0b52f2b036d3", "curl-biceps-peso-corporal": "45052903ce6b", "muscle-up": "3df16b708d6a", "estiramiento-biceps-pared": "47b10edc0fc6", "curl-biceps-botellas": "8408eea61e51", "curl-alterno-garrafas": "5830338dc2e6", "curl-martillo-alterno-botellas": "a164b0cf9f74", "curl-martillo-botellas": "9a574ac2cb83", "curl-arrastre-botellas": "1e35c47a9a38", "curl-invertido-botellas": "95fc7a06c6fe", "curl-martillo-cruzado-botellas": "8646d4b8d315", "curl-zottman-botellas": "fa9d81517b0f", "curl-press-latas": "b548fc58a1be", "curl-garrafa-dos-manos": "fa14c2e90d80", "curl-biceps-sentado-silla-botellas": "1e148c79f306", "curl-sentado-botellas-banco-parque": "e48d75c132f9", "curl-concentrado-botella-silla": "a0808d400f91", "curl-concentrado-garrafa-banco-parque": "ea3fbf674039", "curl-biceps-mochila": "2d303728d064"};
  });
})();
