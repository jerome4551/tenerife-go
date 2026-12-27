/* modulos/entrenador/pecho.<huella>.js — Jérôme, el entrenador: las coreografías de «pecho» (42 ejercicios).
   Lo pide modulos/entrenador.js al abrir la ficha de uno de ellos (TG_ENTRENADOR.pedir); solo, no hace nada.
   <huella> son los 8 primeros caracteres del sha256 de este fichero: si cambia una coma, cambia el nombre, y cada
   motor pide los suyos. Recibe del motor lo que usa de él (N) y le devuelve las huellas de los pasos de sus fichas.

   NO EDITAR A MANO: lo hace tools/entrenador/construir.py con tools/entrenador/src/71-pecho.js. */
(function () {
  'use strict';
  var T = window.TG_ENTRENADOR;
  if (!T || typeof T._trozo !== 'function') return;
  T._trozo('pecho', function (N) {
    var ALTO_MUN = N.ALTO_MUN, C = N.C, COREO = N.COREO, CURVA = N.CURVA, D = N.D, EN_BARRA = N.EN_BARRA, EN_SUELO = N.EN_SUELO, PIE = N.PIE,
        PLANA_PARED = N.PLANA_PARED, PRONO = N.PRONO, RAD = N.RAD, SUELTA = N.SUELTA, Z_BIS = N.Z_BIS, aDosBrazos = N.aDosBrazos,
        aLosLados = N.aLosLados, aUnBrazo = N.aUnBrazo, abre = N.abre, apoyada = N.apoyada, arco = N.arco, bajaSube = N.bajaSube, busca = N.busca,
        colgando = N.colgando, cruz = N.cruz, cuelloEnLinea = N.cuelloEnLinea, dosLados = N.dosLados, el = N.el, entre = N.entre,
        estirado = N.estirado, flexion = N.flexion, girar = N.girar, inclinado = N.inclinado, largo = N.largo, lejos = N.lejos, linea = N.linea,
        mas = N.mas, mediaVuelta = N.mediaVuelta, menos = N.menos, plano = N.plano, por = N.por, punto = N.punto, refleja = N.refleja,
        resolver = N.resolver, sobre = N.sobre, tabla = N.tabla, tablaAlta = N.tablaAlta, une = N.une, unidad = N.unidad;
  /* ───────────────────────── las coreografías: PECHO (bloque 2) ─────────────────────────
     Las mismas reglas que en 70-coreografias.js: cada una sale de los pasos verificados de su ficha y no añade técnica
     que la ficha no diga. Aquí van por familias (tumbado en un banco, las poleas, las flexiones…), con sus ayudas. */
  (function () {
    /* ── tumbado en un banco ──
       ang: 0, plano (como el press de banca con barra); 45, inclinado; −15, declinado (la cabeza más baja que la cadera).
       Inclinado o declinado, el banco va con rumbo 180: el respaldo sale del asiento hacia −Z, que es donde queda la cabeza. */
    var Z_BIS = 24;                         /* la bisagra del banco (largo 124, asiento 38, en el centro) */
    function banco(ang) { return ang ? ['banco', { rumbo: 180, largo: 124, respaldo: ang }] : ['banco', { largo: 124 }]; }
    function tumbado(ang, extra) {
      var P;
      if (!ang) P = { pel: [0, 55, 30], giro: [0, -90, 0], p: { suelo: [17, 68], abre: 8, polo: [0.2, 1, 0.3] } };
      else {
        /* la espalda, a 11,5 cm del respaldo; la cadera, a 11 del asiento */
        var a = ang * RAD, c = Math.cos(a), s = Math.sin(a), k = (11 - 11.5 * c) / s;
        P = { pel: [0, 55, Z_BIS + 11.5 * s - k * c], giro: [0, -(90 - ang), 0], p: { suelo: [18, 70], abre: 8, polo: [0.2, 1, 0.3] } };
      }
      return sobre(P, extra || {});
    }
    /* el brazo, dicho desde el hombro y en el mundo (dx hacia fuera, dy hacia arriba, dz hacia los pies), para cualquier inclinación
       del tronco: así «los brazos estirados sobre el pecho» son verticales aunque el banco esté inclinado. polo: hacia dónde va el codo */
    function brazo(ang, d, polo) {
      var a = ang * RAD, c = Math.cos(a), s = Math.sin(a);
      var loc = function (v) { return [v[0], v[1] * s - v[2] * c, v[1] * c + v[2] * s]; }, q = loc(d);
      return { a: [D.hombroX + q[0], D.hombroY + q[1], q[2]], en: 'torax', polo: loc(polo || [1, -1, 0.2]) };
    }

    /* la mano, tumbado y con el codo hacia fuera: con prono 0 la palma mira a los pies (el agarre de un press) y la mancuerna
       queda atravesada; con −90, las palmas se miran (agarre neutro) y la mancuerna queda a lo largo del cuerpo */
    var HACIA_PIES = { tipo: 'puno', prono: 0 }, NEUTRO = { tipo: 'puno', prono: -90 };

    /* ── los press con mancuernas ── */
    /* abajo: las mancuernas a los lados del pecho; arriba: los brazos estirados */
    function pressMancuernas(ang, o) {
      o = o || {};
      var abajo = brazo(ang, o.abajo || [10, 6, 9], o.codo || [1, -1, 0.2]), arriba = brazo(ang, o.arriba || [1.5, 50.4, 3], o.codo || [1, -1, 0.2]), m = o.m || HACIA_PIES;
      return {
        vista: o.vista || [30, 0], picado: o.picado == null ? 32 : o.picado, rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [banco(ang), ['mancuernas']],
        posturas: { b: tumbado(ang, sobre(o.base || {}, { b: abajo, m: m })), a: tumbado(ang, sobre(o.base || {}, { b: arriba, m: m })) },
        inicio: 'b',
        rep: [['a', 1.2, 'empuje'], ['a', 0.3], ['b', 1.7, 'freno'], ['b', 0.45]],
        pasos: o.pasos || ['b', 'b', 'rep']
      };
    }
    COREO['press-banca-mancuernas'] = pressMancuernas(0, { pasos: ['b', 'b', 'rep', 'nota'] });
    COREO['press-inclinado-mancuernas'] = pressMancuernas(45, { abajo: [12, 3, 4], arriba: [1, 50.4, 2], vista: [52, 15], picado: 14 });
    /* con las palmas enfrentadas, los codos van más pegados */
    COREO['press-inclinado-mancuernas-agarre-neutro'] = pressMancuernas(45, { m: NEUTRO, abajo: [7, 1, 8], arriba: [0, 50.4, 2], codo: [0.45, -1, 0.3], vista: [20, 80], picado: 14 });
    /* declinado: los pies, arriba, en el asiento («la cabeza más baja que los pies») */
    var PIES_ARRIBA = { p: { suelo: [9, 50], alto: 44, abre: 4, polo: [0.1, 1, 0.2] } };
    COREO['press-declinado-mancuernas'] = (function () {
      var c = pressMancuernas(-15, { abajo: [9, 7, 10], codo: [0.6, -1, 0.3], vista: [98, 138], picado: 20, base: PIES_ARRIBA });
      /* su ficha las sube en el paso 2 («suba las mancuernas sobre el pecho») y la repetición empieza arriba: baja y sube */
      c.inicio = 'a'; c.encuadra = ['b']; c.esfuerzo = [2];
      c.rep = bajaSube('b', 'a', [1.7, 0.3, 1.2, 0.45]);
      c.pasos = ['b', { sec: [['a', 1.3, 'empuje']], desde: 'b' }, 'rep'];
      return c;
    })();
    /* a una mano: la otra descansa sobre el abdomen */
    var EN_ABDOMEN = { a: [-9, 9, 11.5], en: 'pelvis', polo: [-1, -0.2, -0.3] };
    COREO['press-mancuerna-un-brazo'] = (function () {
      var c = pressMancuernas(0, { base: { bd: EN_ABDOMEN, md: SUELTA } });
      c.posturas.b = tumbado(0, { bi: brazo(0, [10, 6, 9]), bd: EN_ABDOMEN, mi: HACIA_PIES, md: SUELTA });
      c.posturas.a = tumbado(0, { bi: brazo(0, [1.5, 50.4, 3]), bd: EN_ABDOMEN, mi: HACIA_PIES, md: SUELTA });
      c.posturas.r = tumbado(0, { bi: { a: [12, 7, 13], en: 'pelvis', polo: [1, -0.3, -0.4] }, bd: EN_ABDOMEN, mi: HACIA_PIES, md: SUELTA });
      c.material = [banco(0), ['mancuernas', { lado: 'i' }]]; c.rastro = 'mi'; c.encuadra = ['r'];
      c.pasos = ['r', { sec: [['b', 1.4, 'suave']], desde: 'r' }, 'rep'];
      return c;
    })();
    /* juntas: una contra otra, con las palmas enfrentadas, del pecho al techo */
    COREO['press-mancuernas-juntas'] = (function () {
      var abajo = brazo(0, [-5.8, 12, 14], [1, -0.6, 0.3]), arriba = brazo(0, [-9.4, 49.4, 6], [1, -0.6, 0.3]);
      return {
        vista: [30, 0], picado: 32, rastro: 'manos', esfuerzo: [2], clavos: ['ti', 'td'], material: [banco(0), ['mancuernas']],
        posturas: { b: tumbado(0, { b: abajo, m: NEUTRO }), a: tumbado(0, { b: arriba, m: NEUTRO }) },
        inicio: 'a', encuadra: ['b'],
        rep: bajaSube('b', 'a', [1.7, 0.3, 1.2, 0.45]),
        pasos: ['b', { sec: [['a', 1.3, 'empuje']], desde: 'b' }, 'rep']
      };
    })();
    var Y_CODO_SUELO = 4.8;                 /* tumbado en el suelo, a esa altura queda el codo cuando la parte de atrás del brazo lo toca */
    /* en el suelo: se sienta, se tumba, y los brazos bajan hasta que su parte de atrás toca el suelo */
    COREO['press-suelo-mancuernas'] = (function () {
      var pies = { suelo: [12, 62], abre: 5, polo: [0.1, 1, 0.2] }, suelo = { pel: [0, 11.5, 20], giro: [0, -90, 0], p: pies };
      var abajo = brazo(0, [22.7, 17.5, 13.1], [1, -1, 0.5]), arriba = brazo(0, [3, 49.6, 5], [1, -1, 0.5]);
      return {
        vista: [[112, 30], [150, 34]], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'], material: [['mancuernas']],
        posturas: {
          s: { pel: [0, 11.5, 20], giro: [0, -6, 0], p: pies, b: { a: [15, 6, 13], en: 'pelvis', polo: [1, 0.2, -0.6] }, m: HACIA_PIES },
          b: sobre(suelo, { b: abajo, m: HACIA_PIES }), a: sobre(suelo, { b: arriba, m: HACIA_PIES })
        },
        inicio: 'b', encuadra: ['s'],
        rep: [['a', 1.2, 'empuje'], ['a', 0.3], ['b', 1.7, 'freno'], ['b', 0.45]],
        pasos: [{ sec: [['s', 0.9], ['b', 2.0, 'suave']], desde: 's' }, 'b', 'rep']
      };
    })();
    /* (bloque 23) lo mismo con botellas: se tumba boca arriba con una en cada mano (las rodillas dobladas, como en su gemelo: su ficha
       no lo dice); «con los codos justo por debajo de los hombros, sin abrirlos hacia los lados»: los brazos, pegados al cuerpo, con el
       codo en el suelo junto al costado y el antebrazo a plomo; empuja hacia arriba y vuelve a bajar. Con los codos así las palmas se
       miran: la botella va a lo largo del cuerpo, con el tapón hacia la cabeza */
    COREO['press-suelo-botellas'] = (function () {
      var pies = { suelo: [12, 62], abre: 5, polo: [0.1, 1, 0.2] }, CARA = { tipo: 'puno', barra: [0, 0, 1], palma: [-1, 0, 0] };
      var suelo = { pel: [0, 11.5, 20], giro: [0, -90, 0], p: pies, m: CARA }, h = resolver(suelo).i.hom;
      var C = [h[0] + 6, Y_CODO_SUELO, h[2] + Math.sqrt(D.brazo * D.brazo - 36 - (h[1] - Y_CODO_SUELO) * (h[1] - Y_CODO_SUELO))];
      return {
        vista: [[78, 26], [140, 32]], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'], material: [['botellas']],
        posturas: {
          s: { pel: [0, 11.5, 20], giro: [0, -6, 0], p: pies, b: { a: [19, 6, 13], en: 'pelvis', polo: [1, 0.2, -0.6] }, m: CARA },
          b: sobre(suelo, { b: { a: [C[0], C[1] + D.antebrazo, C[2]], polo: menos(C, h) } }),
          a: sobre(suelo, { b: { a: [h[0] + 2, h[1] + 49.8, h[2] + 4], polo: [0.3, -0.5, 1] } })
        },
        inicio: 'b', encuadra: ['s'],
        rep: [['a', 1.2, 'empuje'], ['a', 0.3], ['b', 1.7, 'freno'], ['b', 0.45]],
        pasos: [{ sec: [['s', 0.9], ['b', 2.0, 'suave']], desde: 's' }, 'rep', { rep: 1.5 }]
      };
    })();

    /* ── los press con barra, inclinado y declinado: la barra espera en su soporte ──
       (los ganchos del soporte salen 7 cm hacia +Z desde el poste, a «alto»: el agarre de «sop» tiene que caer encima, a z + 3,5) */
    function pressBarra(ang, o) {
      var base = o.base || {};
      var P = function (d, codo) { return tumbado(ang, sobre(base, { b: brazo(ang, d, codo || o.codo || [0.8, -1, 0.1]), m: EN_BARRA })); };
      return {
        vista: o.vista, picado: o.picado, rastro: 'manos', esfuerzo: [2], clavos: ['mi', 'md', 'ti', 'td'],
        material: [banco(ang), ['soporte', o.soporte], ['barra', { discos: 17 }]],
        posturas: { sop: P(o.sop), a: P(o.arriba), b: P(o.abajo) },
        inicio: 'a', encuadra: ['sop'],
        rep: bajaSube('b', 'a', [1.8, 0.25, 1.1, 0.5]),
        pasos: ['sop', { sec: [['a', 1.7, 'suave']], desde: 'sop' }, 'rep']
      };
    }
    COREO['press-inclinado-barra'] = pressBarra(45, { sop: [11, 44, -19], arriba: [11, 48.5, 9], abajo: [11, -1.3, 14], soporte: { z: -26.5, alto: 137, ancho: 52 }, vista: [28, 72], picado: 14 });
    /* (20-12-2026, nota 145) declinado, arriba: «con los brazos estirados». La barra, a 48,9 por encima del hombro: en marcha el codo
       queda a 15°, como en el press de banca y en el inclinado (15°); a 48,5 quedaba a 21° (24° en la postura) */
    COREO['press-declinado-barra'] = pressBarra(-15, { sop: [11, 45.5, -18], arriba: [11, 48.9, 4], abajo: [11, 11.3, 13.4], codo: [0.5, -1, 0.3], soporte: { z: -45.5, alto: 96.5, ancho: 52 }, vista: [[150, 30], [105, 16]], base: PIES_ARRIBA });

    /* ── las aperturas con mancuernas: los brazos, por ángulos respecto al tronco, así valen en cualquier banco ──
       arriba, verticales sobre el pecho (e = 90 + la inclinación del banco); abiertos, en cruz. El codo, un poco doblado y sin cambiar */
    function aperturas(ang, o) {
      o = o || {};
      /* arriba, las mancuernas quedan una junto a otra, sin pisarse (cierra: cuánto se cruzan los brazos hacia dentro) */
      var arriba = { e: 90 + ang, z: o.cierra == null ? (ang === 45 ? -4.5 : -3.25) : o.cierra, g: 90, c: 16 }, abierto = { e: 90, z: o.abre == null ? 86 : o.abre, g: 90, c: 16 }, base = o.base || {};
      return {
        vista: o.vista || [30, 0], picado: o.picado == null ? 32 : o.picado, rastro: 'manos', esfuerzo: [2], clavos: ['ti', 'td'], material: [banco(ang), ['mancuernas']],
        posturas: {
          r: tumbado(ang, sobre(base, { b: brazo(ang, [8, 5, 9], [0.6, -1, 0.3]), m: NEUTRO })),       /* tumbado, con las mancuernas junto al pecho */
          a: tumbado(ang, sobre(base, { b: arriba, m: NEUTRO })), b: tumbado(ang, sobre(base, { b: abierto, m: NEUTRO }))
        },
        encuadra: ['r'],
        rep: bajaSube('b', 'a', [1.9, 0.3, 1.4, 0.45]),
        pasos: ['r', { sec: [['a', 1.4, 'suave']], desde: 'r' }, 'rep']
      };
    }
    COREO['aperturas-mancuernas'] = aperturas(0);
    COREO['aperturas-inclinadas-mancuernas'] = aperturas(45, { vista: [52, 15], picado: 14 });
    COREO['aperturas-declinadas-mancuernas'] = aperturas(-15, { vista: [140, [100, 14]], picado: 20, base: { p: { suelo: [22, 52], abre: 10, polo: [0.4, 1, 0.3] } } });

    /* ── (bloque 23) en el banco del parque, con botellas ── «Túmbese boca arriba a lo largo de un banco del parque plano, sin respaldo,
       con los pies bien apoyados en el suelo»: el banco (150 de largo, 40 de fondo y 44 de alto), de delante atrás; él, tumbado como en
       el de gimnasio, con las piernas colgando de su extremo (acaba 13 cm antes de los pies) */
    var BANCO_PARQUE_LARGO = ['banco_parque', { en: [0, -20], rumbo: 90 }], H_BAJOS = { hom: [-1.5, -2] };       /* «los hombros hacia abajo y atrás» */
    /* el brazo, dicho desde el hombro de la postura (dx hacia fuera, dy hacia arriba, dz hacia los pies): baja con él cuando lo baja */
    function desdeSuHombro(Q, d, polo) { var q = resolver(Q).i.hom; return sobre(Q, { b: { a: [q[0] + d[0], q[1] + d[1], q[2] + d[2]], polo: polo || [1, -1, 0.2] } }); }
    /* las aperturas: tumbado, con las botellas junto al pecho; lleva los hombros hacia abajo y atrás y las sube con los brazos estirados,
       separadas a la anchura de los hombros; dobla un poco los codos y las baja despacio y a la vez en un arco amplio, hasta la altura de
       los hombros; y las sube despacio por el mismo arco. Las palmas, enfrentadas (la ficha no lo dice: como en su gemelo) */
    COREO['aperturas-banco-parque-botellas'] = (function () {
      var arriba = function (c) { return { e: 90, z: 0, g: 90, c: c }; }, abierto = { e: 90, z: 86, g: 90, c: 16 };
      var junto = { b: brazo(0, [8, 5, 9], [0.6, -1, 0.3]), m: NEUTRO };
      return {
        vista: [30, 0], picado: 32, rastro: 'manos', esfuerzo: [2], clavos: ['ti', 'td'], material: [BANCO_PARQUE_LARGO, ['botellas']],
        posturas: {
          r: tumbado(0, junto), r2: tumbado(0, sobre(junto, H_BAJOS)),
          a: tumbado(0, sobre(H_BAJOS, { b: arriba(3), m: NEUTRO })), a2: tumbado(0, sobre(H_BAJOS, { b: arriba(16), m: NEUTRO })),
          b: tumbado(0, sobre(H_BAJOS, { b: abierto, m: NEUTRO }))
        },
        inicio: 'a2', encuadra: ['r'],
        rep: bajaSube('b', 'a2', [1.9, 0.3, 1.5, 0.45]),
        pasos: ['r', { sec: [['r2', 0.7, 'suave'], ['a', 1.4, 'suave']], desde: 'r' }, { sec: [['a2', 0.7, 'suave'], ['b', 1.9, 'freno']], desde: 'a' }, { rep: 2.2 }]
      };
    })();
    /* el press: tumbado, con las botellas arriba (el paso 3 empieza bajándolas); lleva los hombros hacia abajo y atrás; las baja despacio
       y a la vez hacia la mitad del pecho y las empuja con suavidad hasta estirar los codos. Las palmas, hacia los pies, como en su
       gemelo: la botella queda atravesada, con el fondo hacia dentro (alReves), para que los tapones no se toquen arriba */
    COREO['press-banca-banco-parque-botellas'] = (function () {
      var P0 = tumbado(0, { m: HACIA_PIES }), P = sobre(P0, H_BAJOS), ARRIBA_P = [1.5, 50.4, 3];
      return {
        vista: [30, 0], picado: 32, rastro: 'manos', esfuerzo: [2], clavos: ['ti', 'td'], material: [BANCO_PARQUE_LARGO, ['botellas', { alReves: true }]],
        posturas: { a: desdeSuHombro(P0, ARRIBA_P), a2: desdeSuHombro(P, ARRIBA_P), b: desdeSuHombro(P, [10, 6, 9]) },
        inicio: 'a2',
        rep: [['b', 1.9, 'freno'], ['b', 0.3], ['a2', 1.4, 'suave'], ['a2', 0.45]],
        pasos: ['a', { sec: [['a2', 1.0, 'suave']], desde: 'a' }, 'rep']
      };
    })();
    /* a una mano: la libre se sujeta al banco; empieza abierto y sube en arco al centro del pecho */
    COREO['apertura-mancuerna-un-brazo'] = (function () {
      var sujeta = { a: [-17.5, 43, 16], polo: [-1, -0.4, -0.6] }, mano = { tipo: 'puno', prono: 0 };
      return {
        vista: [30, 0], picado: 32, rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'], material: [banco(0), ['mancuernas', { lado: 'i' }]],
        posturas: {
          b: tumbado(0, { bi: { e: 90, z: 86, g: 90, c: 16 }, bd: sujeta, mi: NEUTRO, md: mano }),
          a: tumbado(0, { bi: { e: 90, z: -10.5, g: 90, c: 16 }, bd: sujeta, mi: NEUTRO, md: mano })
        },
        inicio: 'b',
        rep: [['a', 1.4, 'empuje'], ['a', 0.3], ['b', 1.9, 'freno'], ['b', 0.45]],
        pasos: ['b', 'rep', { rep: 1.7 }]
      };
    })();

    /* ── los pullover: tumbado, la carga baja en arco por detrás de la cabeza y vuelve sobre el pecho ──
       (29-11-2026, bloque 21) A medio arco hay una postura (m): de arriba a abajo de un tirón, cada hueso gira por su arco y las muñecas,
       que van a 4 cm del centro, se cruzaban a medio camino (hasta 1,6 cm al otro lado): un antebrazo atravesaba al otro junto a la
       muñeca dos veces en cada repetición. Con ella cada muñeca sigue en su lado todo el arco */
    COREO['pullover-mancuerna'] = (function () {
      var a = tumbado(0, { b: { a: [4, 102.6, -8], polo: [1, -0.3, 0.6] }, m: NEUTRO });       /* los codos, casi estirados (unos 20°), y así todo el arco */
      var b = tumbado(0, { b: { a: [5, 52, -61.6], polo: [1, 0.5, 0.3] }, m: NEUTRO });
      var h = resolver(a).i.hom, ra = menos(a.b.a, h), rb = menos(b.b.a, h), w = mas(h, por(unidad(mas(unidad(ra), unidad(rb))), (largo(ra) + largo(rb)) / 2));
      var m = tumbado(0, { b: { a: [4.5, w[1], w[2]], polo: [1, 0.1, 0.45] }, m: NEUTRO });
      return {
        vista: [82, 142], picado: 14, rastro: 'manos', esfuerzo: [3, 4], clavos: ['ti', 'td'],
        material: [banco(0), ['mancuernas', { lado: 'i', dos: true }]],       /* una, entre las dos manos, en línea con los antebrazos */
        posturas: { a: a, m: m, b: b },
        rep: [['m', 0.95, 'entra'], ['b', 0.95, 'sale'], ['b', 0.3], ['m', 0.75, 'entra'], ['a', 0.75, 'sale'], ['a', 0.4]],
        pasos: ['a', 'rep', { rep: 2.2 }]
      };
    })();
    /* con barra: la cabeza, algo por fuera del banco; las manos, a unos 35 cm una de otra */
    COREO['pullover-barra-brazos-flexionados'] = (function () {
      var t = { pel: [0, 55, 12], giro: [0, -90, 0], p: { suelo: [17, 50], abre: 8, polo: [0.2, 1, 0.3] }, m: PRONO };
      return {
        vista: [82, 142], picado: 14, rastro: 'manos', esfuerzo: [2], clavos: ['ti', 'td'],
        material: [banco(0), ['barra', { largo: 120, discos: 13 }]],
        posturas: {
          a: sobre(t, { b: { a: [17.5, 105.4, -28], polo: [-0.3, -0.3, 1] } }),
          b: sobre(t, { b: { a: [17.5, 41.4, -80.1], polo: [-0.3, 1, 0.3] } })
        },
        rep: [['b', 2.0, 'freno'], ['b', 0.3], ['a', 1.6, 'empuje'], ['a', 0.4]],
        pasos: ['a', 'a', 'rep']
      };
    })();

    /* ── las poleas ── */
    /* dos columnas, una a cada lado, con la polea mirando al centro: la de su izquierda va a su mano izquierda */
    function dosPoleas(alto, z, enc) { var x = 105; return [['polea', { en: [x, z || 0], rumbo: 90, alto: alto, a: 'i', encuadre: enc }], ['polea', { en: [-x, z || 0], rumbo: -90, alto: alto, a: 'd', encuadre: enc }]]; }
    /* de pie entre las dos: de brazos abiertos a las manos juntas por delante. Los brazos, por ángulos; el codo, un poco doblado */
    function cruce(alto, abierto, juntas, o) {
      o = o || {};
      var pies = o.pies || {}, m = { tipo: 'puno', prono: o.prono == null ? 0 : o.prono };
      return {
        vista: o.vista || [22, [-52, 26]], picado: 12, rastro: 'manos', esfuerzo: [0, 1], clavos: ['ti', 'td'], material: dosPoleas(alto, 0),
        posturas: { a: sobre(pies, { b: abierto, m: m }), b: sobre(pies, { b: juntas, m: m }) },
        rep: [['b', 1.3, 'empuje'], ['b', 0.5], ['a', 1.8, 'freno'], ['a', 0.4]],
        pasos: o.pasos || ['a', 'a', 'rep']
      };
    }
    /* a la altura de los hombros: primero da un paso al frente, con un pie adelantado */
    COREO['cruce-poleas'] = (function () {
      var abierto = { e: 86, z: 100, g: 90, c: 20 }, juntas = { e: 80, z: -1.5, g: 90, c: 24 }, m = { tipo: 'puno', prono: 0 };
      var paso = { pel: [0, 85, 15], pi: { suelo: [10, 36], abre: 4 }, pd: { suelo: [-10, 0], abre: 10 } };
      var c = cruce(140, abierto, juntas, { pies: paso });
      c.posturas.a0 = { pd: { suelo: [-10, 0], abre: 10 }, pi: { suelo: [10, 0], abre: 10 }, b: abierto, m: m };
      c.encuadra = ['a0'];
      c.pasos = ['a0', { sec: [['a', 1.1, 'suave', ['td']]], desde: 'a0' }, 'rep'];
      return c;
    })();
    /* de abajo arriba: las poleas, abajo; los brazos, abajo y algo por detrás; suben y se juntan ante la parte alta del pecho */
    COREO['cruce-poleas-bajo-alto'] = cruce(22, { e: 24, z: 122, g: 90, c: 14 }, { e: 84, z: -0.5, g: 90, c: 26 },
      { pies: { pel: [0, 83, 0], p: { suelo: [17, 0], abre: 8 } } });
    /* de arriba abajo: las poleas, en alto; los brazos, en Y; bajan en arco y se juntan ante la parte baja del pecho */
    COREO['cruce-poleas-alto-bajo'] = cruce(204, { e: 128, z: 92, g: 90, c: 18 }, { e: 72, z: -1.5, g: 90, c: 24 }, { pasos: ['a', 'rep', { rep: 2.0 }] });
    /* a una mano, de espaldas a la columna: del lado del pecho, al frente */
    COREO['press-pecho-polea-un-brazo'] = (function () {
      var base = { pel: [0, 83, 0], p: { suelo: [10, 0], abre: 6 }, mi: { tipo: 'puno', prono: 90 }, md: SUELTA };
      return {
        vista: [78, 28], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [['polea', { en: [34, -78], rumbo: 180, alto: 127, a: 'i' }]],       /* el cable pasa por fuera del brazo */
        posturas: {
          a: sobre(base, { bi: { a: [25, 119, 8], polo: [0.7, -0.3, -1] } }),
          b: sobre(base, { bi: { a: [21, 124, 49], polo: [0.7, -0.6, -0.4] } })
        },
        rep: [['b', 1.1, 'empuje'], ['b', 0.3], ['a', 1.6, 'freno'], ['a', 0.4]],
        pasos: ['a', 'a', 'rep']
      };
    })();
    /* las aperturas en polea, tumbado en un banco entre las dos columnas: como las de mancuernas, pero empieza abierto */
    function aperturasPolea(ang, zPolea, o) {
      o = o || {};
      var c = aperturas(ang, o);
      c.material = [banco(ang)].concat(dosPoleas(o.alto || 30, zPolea, o.encuadre || 150));
      c.inicio = 'b'; delete c.posturas.r; c.encuadra = ['a'];
      c.rep = [['a', 1.4, 'empuje'], ['a', 0.5], ['b', 1.9, 'freno'], ['b', 0.4]];
      c.esfuerzo = [0, 1];
      c.pasos = ['b', 'b', 'rep'];
      return c;
    }
    COREO['aperturas-polea-banco-plano'] = aperturasPolea(0, -13.5, { cierra: -6.5, abre: 103 });       /* las manos se juntan (más cerca que dos mancuernas) y bajan hasta la altura del banco */
    COREO['aperturas-polea-banco-inclinado'] = aperturasPolea(45, -1.5, { vista: [40, 8], picado: 16, encuadre: 175, cierra: -8 });
    /* sentado, con el respaldo vertical y las poleas a la altura del pecho: los brazos se juntan por delante */
    COREO['aperturas-polea-sentado'] = (function () {
      var sentado = function (b) { return tumbado(85, { p: { suelo: [12, 78], abre: 6, polo: [0.1, 0.3, 1] }, b: b, m: { tipo: 'puno', prono: -90 } }); };       /* las palmas, enfrentadas */
      return {
        vista: [24, [-52, 26]], picado: 12, rastro: 'manos', esfuerzo: [0, 1], clavos: ['ti', 'td'],
        material: [banco(85)].concat(dosPoleas(96, 36)),
        posturas: { a: sentado({ e: 84, z: 92, g: 90, c: 20 }), b: sentado({ e: 82, z: -1.5, g: 90, c: 24 }) },
        rep: [['b', 1.3, 'empuje'], ['b', 0.5], ['a', 1.8, 'freno'], ['a', 0.4]],
        pasos: ['a', 'a', 'rep']
      };
    })();

    /* ── las flexiones ──
       plancha(ang, alto): el cuerpo recto, sobre las puntas de los pies (que pisan a «alto» del suelo), a «ang» grados del suelo */
    function plancha(ang, alto, extra) {
      var c = tabla(ang, extra);
      if (alto) c.pel = [c.pel[0], c.pel[1] + alto, c.pel[2]];
      return c;
    }
    var T4 = ['mi', 'md', 'ti', 'td'];
    /* en la pared: de pie, a un brazo de distancia; el cuerpo, recto, gira sobre los pies */
    COREO['flexion-pared'] = (function () {
      /* las palmas, apoyadas de plano en la pared, con los dedos hacia arriba: las muñecas, a ALTO_MUN de ella */
      var ZP = 49.5 + ALTO_MUN, enPared = { a: [19, 120, 49.5] }, mp = PLANA_PARED;
      var recto = function (fi, polo) { return { pel: [0, 8 + 78 * Math.cos(fi * RAD), 78 * Math.sin(fi * RAD)], giro: [0, fi, 0], p: { suelo: [10, 0], abre: 4 }, b: { a: enPared.a, polo: polo }, m: mp }; };
      return {
        vista: [86, 146], rastro: 'pecho', esfuerzo: [2], clavos: T4,
        material: [['pared', { z: ZP, normal: [0, 0, -1], ancho: 130 }]],
        /* abajo, la cara queda a 2 cm de la pared: la cabeza no se inclina con el cuerpo (mira al frente) */
        posturas: { a: recto(0.5, [0.3, -1, -0.3]), b: sobre(recto(15, [0.25, -1, -0.6]), { cab: [-12, 0, 0] }) },
        rep: bajaSube('b', 'a'),
        pasos: ['a', 'rep', { rep: 1.9 }]
      };
    })();
    /* inclinada: las manos, en un banco */
    COREO['flexion-inclinada'] = (function () {
      var manos = { a: [25, 44 + ALTO_MUN, 18.5], polo: [0.7, 0.2, -1] };          /* las manos, apoyadas de plano en el banco (a 44 cm del suelo) */
      return {
        vista: [80, 36], picado: 12, rastro: 'pecho', esfuerzo: [2], clavos: T4,
        material: [['banco', { rumbo: 90, en: [0, 23], largo: 110 }]],
        posturas: { a: aUnBrazo(function (x) { return plancha(x, 0, { b: manos }); }, manos.a, 24, 56), b: plancha(22, 0, { b: manos, cab: [-20, 0, 0] }) },
        rep: bajaSube('b', 'a', [1.6, 0.2, 1.1, 0.5]),
        pasos: ['a', 'rep', { rep: 1.8 }]
      };
    })();
    /* declinada: los pies, en un banco */
    COREO['flexion-declinada'] = (function () {
      var manos = { a: [24, ALTO_MUN, 21.5], polo: [0.55, 0.25, -1] };
      return {
        vista: [80, [34, 30]], picado: 12, rastro: 'pecho', esfuerzo: [2], clavos: T4,
        material: [['banco', { rumbo: 90, en: [0, -100], largo: 110 }]],
        posturas: { a: aUnBrazo(function (x) { return plancha(x, 44, { b: manos }); }, manos.a, -14, 14), b: plancha(-17, 44, { b: manos, cab: [-26, 0, 0] }) },
        rep: bajaSube('b', 'a', [1.7, 0.2, 1.1, 0.5]),
        pasos: ['a', 'a', 'rep']
      };
    })();
    /* de rodillas: primero, a cuatro patas con la cadera alta; el peso va hacia delante hasta la línea recta de las rodillas a la cabeza */
    COREO['flexion-rodillas'] = (function () {
      var manos = { a: [19, ALTO_MUN, 13], polo: [0.55, 0.25, -1] }, m = EN_SUELO;
      var piernas = { a: [10, 7, -98], polo: [0, -1, 0.3] }, pies = { punta: [0, -0.1, -1], arriba: [0, -1, 0.1] };
      /* la línea de las rodillas (en z = −60, a 7 del suelo) a los hombros, a «ang» grados del suelo */
      var linea = function (ang, cab) { return { pel: [0, 7 + 40 * Math.sin(ang * RAD), -60 + 40 * Math.cos(ang * RAD)], giro: [0, 90 - ang, 0], cab: [cab, 0, 0], p: piernas, t: pies, b: manos, m: m }; };
      return {
        vista: [78, [32, 34]], picado: 16, rastro: 'pecho', esfuerzo: [2], clavos: T4,
        posturas: {
          c: aUnBrazo(function (g) { return { pel: [0, 39.8, -37.1], giro: [0, g, 0], cab: [-14, 0, 0], p: piernas, t: pies, b: manos, m: m }; }, manos.a, 60, 88),
          a: aUnBrazo(function (x) { return linea(x, -16); }, manos.a, 15, 50), b: linea(8, -24)
        },
        inicio: 'a', encuadra: ['c'],
        rep: bajaSube('b', 'a', [1.6, 0.2, 1.1, 0.5]),
        pasos: ['c', { sec: [['a', 1.5, 'suave']], desde: 'c' }, 'rep']
      };
    })();
    /* con las manos abiertas y los pies juntos */
    COREO['flexion-abierta'] = (function () {
      var manos = { a: [34, ALTO_MUN, 14], polo: [1, 0.2, -0.7] }, juntos = { e: 7, z: -90, c: 0 };
      return {
        vista: [78, [20, 34]], picado: 16, rastro: 'pecho', esfuerzo: [2], clavos: T4,
        posturas: { a: aUnBrazo(function (x) { return plancha(x, 0, { b: manos, p: juntos }); }, manos.a, 6, 36), b: plancha(1.5, 0, { b: manos, p: juntos, cab: [-24, 0, 0] }) },
        rep: bajaSube('b', 'a', [1.6, 0.2, 1.1, 0.5]),
        pasos: ['a', 'a', 'rep']
      };
    })();
    /* con las manos escalonadas: una se adelanta unos centímetros y la otra se va un poco hacia fuera */
    COREO['flexion-manos-escalonadas'] = (function () {
      var iguales = { a: [24, ALTO_MUN, 13.5], polo: [0.55, 0.25, -1] };
      var desiguales = { bi: { a: [24, ALTO_MUN, 23], polo: [0.55, 0.25, -1] }, bd: { a: [-32, ALTO_MUN, 13.5], polo: [-0.8, 0.25, -1] } };
      return {
        vista: [[30, 34], 78], picado: 16, rastro: 'pecho', esfuerzo: [2], clavos: T4,
        posturas: { a0: aUnBrazo(function (x) { return plancha(x, 0, { b: iguales }); }, iguales.a, 6, 36), a: aDosBrazos(function (x) { return plancha(x, 0, desiguales); }, desiguales.bi.a, desiguales.bd.a, 6, 36), b: plancha(1.5, 0, sobre(desiguales, { cab: [-24, 0, 0] })) },
        inicio: 'a', encuadra: ['a0'],
        rep: bajaSube('b', 'a', [1.7, 0.2, 1.1, 0.5]),
        pasos: ['a0', { sec: [['a0', 0.5], ['a', 1.2, 'suave', ['ti', 'td']]], desde: 'a0' }, 'rep']
      };
    })();
    /* arquero: al bajar, el peso va a un brazo, que se dobla; el otro queda casi estirado hacia su lado. Y alterna */
    COREO['flexion-arquero'] = (function () {
      var manos = { a: [40, ALTO_MUN, 14], polo: [1, 0.2, -0.6] };
      /* el pecho se va hacia la mano que carga, y la cadera, lo menos posible (la ficha: «sin girar ni desplazar la cadera»): el cuerpo
         gira solo unos grados sobre los pies (con k = 1, 6°: la cadera se va 8 cm) y el resto lo pone el tronco, que se inclina de lado
         (24°); no rota. Se va lo justo (k, se busca) para que el otro brazo quede casi estirado hacia su mano, que no se mueve del suelo */
      var haciaUnLado = function (k) {
        var c = plancha(6.5, 0, { cab: [-22, 0, 0] });
        c.pel = [8.2 * k, c.pel[1], c.pel[2]]; c.giro = [6 * k, c.giro[1], 0]; c.col = [0, 24 * k, 0];
        c.bd = { a: [-40, ALTO_MUN, 14], polo: [-1, 0.6, -0.2] }; c.bi = { a: [40, ALTO_MUN, 14], polo: [0.6, 0.3, -1] };
        return c;
      };
      var lado = haciaUnLado(busca(function (k) { return largo(menos(resolver(haciaUnLado(k)).d.hom, [-40, ALTO_MUN, 14])); }, D.brazo + D.antebrazo - 0.6, 0.5, 1.1));
      return {
        vista: [[24, 34], 78], picado: 16, rastro: 'pecho', esfuerzo: [2, 6], clavos: T4,
        posturas: { a: aUnBrazo(function (x) { return plancha(x, 0, { b: manos }); }, manos.a, 6, 36), b: lado, b2: refleja(lado) },
        rep: [['b', 1.5, 'freno'], ['b', 0.25], ['a', 1.1, 'empuje'], ['a', 0.3], ['b2', 1.5, 'freno'], ['b2', 0.25], ['a', 1.1, 'empuje'], ['a', 0.3]],
        pasos: ['a', 'rep', { rep: 1.75 }]
      };
    })();
    /* explosiva: baja despacio y sube lo más rápido que puede, sin despegar las manos */
    COREO['flexion-explosiva'] = (function () {
      var manos = { a: [19, ALTO_MUN, 13.3], polo: [0.55, 0.25, -1] };
      return {
        vista: [78, [32, 34]], picado: 16, rastro: 'pecho', esfuerzo: [0], clavos: T4,
        posturas: { a: aUnBrazo(function (x) { return plancha(x, 0, { b: manos }); }, manos.a, 6, 36), b: plancha(1.0, 0, { b: manos, cab: [-24, 0, 0] }) },
        inicio: 'b', encuadra: ['a'],
        rep: [['a', 0.42, 'sale'], ['a', 0.55], ['b', 2.0, 'freno'], ['b', 0.3]],
        pasos: ['a', { sec: [['b', 2.2, 'freno']], desde: 'a' }, 'rep']
      };
    })();
    /* en paralelas bajas: el pecho pasa por debajo del nivel de las manos */
    COREO['flexion-deficit'] = (function () {
      var manos = { a: [24, 28, 12], polo: [0.2, 0.3, -1] }, m = { tipo: 'puno', prono: 0 };
      return {
        vista: [78, [30, 30]], picado: 14, rastro: 'pecho', esfuerzo: [2], clavos: T4,
        material: [['paralelas', { alto: 20, ancho: 24, largo: 36, z: 12 }]],
        posturas: { a: plancha(31.4, 0, { b: manos, m: m }), b: plancha(4.7, 0, { b: manos, m: m, cab: [-24, 0, 0] }) },
        rep: bajaSube('b', 'a', [1.8, 0.2, 1.2, 0.5]),
        pasos: ['a', 'rep', { rep: 2.0 }]
      };
    })();
    /* ── los fondos en paralelas: se sube a brazos estirados; inclinado hacia delante, baja doblando los codos ── */
    COREO['fondos-paralelas'] = (function () {
      var m = { tipo: 'puno', prono: 0 }, cuelgan = { e: 10, z: 0, c: 72 }, M2 = ['mi@0:27', 'md@0:-27'];
      var B = function (polo) { return { a: [27, 126, 2], polo: polo }; };
      return {
        vista: [68, 20], rastro: 'hombros', esfuerzo: [2], clavos: M2,
        material: [['paralelas', { alto: 118, ancho: 27, largo: 110, manos: 2 }]],
        posturas: {
          s: { b: B([0.2, 0.4, -1]), m: m },
          a: { pel: [0, 132.6, 0], p: cuelgan, t: { tob: 20 }, b: B([0.3, 0.1, -1]), m: m },
          b: { pel: [0, 111.7, -2.3], giro: [0, 22, 0], cab: [-16, 0, 0], p: cuelgan, t: { tob: 20 }, b: B([0.2, 0.4, -1]), m: m }
        },
        inicio: 'a', encuadra: ['s'],
        rep: bajaSube('b', 'a', [1.7, 0.25, 1.2, 0.5]),
        pasos: [{ sec: [['s', 1.7, null, M2.concat(['ti', 'td'])], ['a', 1.2, 'empuje', M2]], desde: 's' }, 'rep', { rep: 1.95 }]
      };
    })();

    /* ── los estiramientos ── */
    /* sentado, separado del respaldo: los hombros atrás y abajo, los brazos en cruz y el pecho adelante */
    COREO['estiramiento-pecho-sentado'] = (function () {
      var sentado = { pel: [0, 55, 46], p: { suelo: [11, 85], abre: 6, polo: [0.1, 0.3, 1] } };
      return {
        vista: [36, 104], isometrico: 'b', clavos: ['ti', 'td'], material: [banco(85)],
        posturas: {
          a: sobre(sentado, { b: { a: [11, 5, 26], en: 'pelvis', polo: [1, 0, -0.5] }, m: SUELTA }),
          b: sobre(sentado, { col: [-9, 0, 0], cab: [-5, 0, 0], hom: [-1, -2.6], b: { e: 86, z: 104, g: 90, c: 12 }, m: { tipo: 'abierta', prono: -90 } })
        },
        pasos: ['a', { sec: [['b', 1.7, 'suave']], desde: 'a' }, 'b']
      };
    })();
    /* en el marco de una puerta (sus dos jambas, con la cara en z = 8): el antebrazo, en vertical contra él, con la palma apoyada de plano
       (la muñeca, a ALTO_MUN de la jamba); un paso adelante sin mover el brazo (el codo y la mano no se mueven de la jamba: el cuerpo
       se arrima lo justo, se busca, para que el hombro siga a un brazo del codo); y con el otro. Al cambiar, el brazo que deja la jamba
       baja por delante de ella, sin atravesarla (postura «m»: los dos brazos a media altura, en el plano del marco) */
    COREO['estiramiento-pecho-marco-puerta'] = (function () {
      var ZJ = 8, apoyo = { a: [46, 153.5, ZJ - ALTO_MUN], polo: [1, -0.4, 0] }, mano = PLANA_PARED;
      var a = { pi: { suelo: [10, 0], abre: 6 }, pd: { suelo: [-10, 0], abre: 6 }, bi: apoyo, mi: mano, md: SUELTA };
      var C = resolver(a).i.cod;
      var Pb = function (x) { return { pel: [x, 85, 13], pi: { suelo: [10, 32], abre: 4 }, pd: { suelo: [-10, 0], abre: 6, talon: 14 }, bi: apoyo, mi: mano, md: SUELTA }; };
      var xb = busca(function (x) { return largo(menos(resolver(Pb(x)).i.hom, C)); }, D.brazo, 0, 14);
      var b = sobre(Pb(xb), { bi: { a: apoyo.a, polo: menos(C, resolver(Pb(xb)).i.hom) } });
      /* la mano sale de la jamba sin girar, hacia dentro y hacia abajo, hasta quedar delante del hombro con el codo abierto; desde ahí
         el antebrazo baja por delante del cuerpo, lejos de la jamba */
      var m = { p: { suelo: [10, 0], abre: 6 }, b: { a: [26, 118, 6], polo: [1, -0.9, -0.1] }, m: mano };
      return {
        vista: [-30, 158], isometrico: 'b', clavos: ['ti', 'td'],
        material: [['pared', { x: 47, z: ZJ, normal: [0, 0, -1], ancho: 14 }], ['pared', { x: -47, z: ZJ, normal: [0, 0, -1], ancho: 14 }]],
        posturas: { a: a, b: b, a2: refleja(a), b2: refleja(b), m: m },
        encuadra: ['b', 'b2'],
        pasos: ['a', { sec: [['b', 1.4, 'suave', ['mi', 'td']]], desde: 'a' },
                { sec: [['b', 0.6, null, ['mi', 'ti', 'td']], ['a', 1.2, 'suave', ['mi', 'td']], ['m', 0.55, 'entra', ['ti', 'td', 'mi', 'md']], ['a2', 0.55, 'sale', ['ti', 'td', 'mi', 'md']], ['b2', 1.4, 'suave', ['md', 'ti']]], desde: 'b' }]
      };
    })();
    /* de lado junto a una pared, con la mano en ella y el brazo estirado a la altura del hombro: gira el cuerpo hacia el otro lado.
       Para cambiar de lado se da la vuelta: la pared queda a su derecha */
    COREO['estiramiento-pecho-pared'] = (function () {
      /* la mano, apoyada de plano en la pared (su cara, a ALTO_MUN de la muñeca), con los dedos hacia arriba: no se mueve de ahí */
      var punto = [68.5, 129, 0], mano = apoyada([0, 1, 0], [1, 0, 0]);
      var vuelto = { pi: { suelo: [-10, 0], abre: 6 }, pd: { suelo: [10, 0], abre: 6 }, bd: { a: punto, polo: [0.3, -1, 0.4] }, md: mano, mi: SUELTA };
      var posturas = {
        a: { bi: { a: punto, polo: [0.3, -1, -0.4] }, mi: mano, md: SUELTA },
        b: { pel: [6, 86, 2], giro: [-38, 0, 0], cab: [0, 10, 0], bi: { a: punto, polo: [0.3, -1, -0.4] }, mi: mano, md: SUELTA },
        a2: sobre(vuelto, { giro: [180, 0, 0] }),
        b2: sobre(vuelto, { pel: [6, 86, -2], giro: [218, 0, 0], cab: [0, -10, 0] })
      };
      /* para cambiar de lado se da la vuelta, con los brazos sueltos, y apoya la otra mano. (Nota 81) La da de espaldas a la pared y de cara a
         la cámara (antes, de cara a la pared), y la cámara pasa con él al otro lado: dosLados, al final del fichero */
      /* antes de girar baja el brazo (v0) y hasta haber girado (v3) no apoya la otra mano: girando de espaldas a la pared con una mano yendo
         o viniendo de ella, la mano se metía en la pared a medio camino (1,9 cm). Esa mano va clavada a su camino, que es recto */
      var SUELTOS = { b: aLosLados(8), m: SUELTA };
      posturas.v0 = SUELTOS; posturas.v3 = sobre({ pi: vuelto.pi, pd: vuelto.pd, giro: [180, 0, 0] }, SUELTOS);
      var vuelta = [['v0', 0.5, 'suave', ['mi', 'ti', 'td']]].concat(mediaVuelta(posturas, 'v', 1.4, SUELTOS, 'v3', -1), [['a2', 0.6, 'suave', ['md', 'ti', 'td']]]);
      return {
        vista: [-34, -150], isometrico: 'b', clavos: [],
        material: [['pared', { x: punto[0] + ALTO_MUN, z: 0, normal: [-1, 0, 0], ancho: 130 }]],
        posturas: posturas,
        encuadra: ['b', 'b2'],
        pasos: ['a', { sec: [['b', 1.7, 'suave', ['mi', 'ti', 'td']]], desde: 'a' },
                { sec: [['b', 0.4, null, ['mi', 'ti', 'td']], ['a', 1.0, 'suave', ['mi', 'ti', 'td']]].concat(vuelta, [['b2', 1.5, 'suave', ['md', 'ti', 'td']]]), desde: 'b', dura: 6.0 }]
      };
    })();
    /* ══════════ el bloque 20 (28-11-2026): tres flexiones sin material ══════════ */
    (function () {
      var W = [19, ALTO_MUN, 13.3], POLO = [0.55, 0.25, -1], MANOS = ['mi', 'md'], PIES = ['ti', 'td'], K4 = ['mi', 'md', 'ti', 'td'];
      var JUNTOS = { e: 4.5, z: -90, c: 0 };                              /* los pies, juntos */
      /* tumbado, las manos van algo más abiertas y más atrás que en la flexión del bloque 1, y el codo, encima de la mano: con las manos bajo
         los hombros y el pecho en el suelo el brazo no cabe doblado */
      var WS = [25, ALTO_MUN, 9], POLO_S = [0.25, 0.8, -1];
      var enSuelo = function (extra) { return tabla(-1.1, sobre({ b: { a: WS, polo: POLO_S }, cab: [-20, 0, 0] }, extra || {})); };        /* tumbado: el pecho, la cadera y los muslos, en el suelo */
      /* los brazos, en cruz y despegados del suelo: la T */
      var enT = function (extra) {
        var P = enSuelo(sobre({ hom: [0, -2.4], m: { tipo: 'plana', palma: [0, -1, 0] } }, extra || {})), h = resolver(P).i.hom, L = D.brazo + D.antebrazo - 0.5;
        return sobre(P, { b: { a: [h[0] + Math.sqrt(L * L - 16), h[1] + 4, h[2]], polo: [0, 0.3, -1] } });
      };
      /* la flexión con despegue de manos: desde el suelo, empuja todo el cuerpo de una vez hasta la plancha alta; baja hasta que el pecho,
         la cadera y los muslos llegan a la vez; y, sin mover nada más, despega las manos y abre los brazos en T; las vuelve a apoyar */
      /* (las manos se despegan primero en su sitio, «u», y después se abren: de un tirón, barrían el suelo) */
      var enAire = function () { return enSuelo({ b: { a: [WS[0], WS[1] + 6.5, WS[2]], polo: POLO_S }, m: une(EN_SUELO, { peso: 0.97 }), hom: [0, -1.6] }); };        /* la mano sigue de plano, como apoyada, para que los dedos no apunten al suelo; «peso» dice que va en el aire, de paso */
      COREO['flexion-despegue-manos'] = {
        vista: [78, [32, 34]], picado: 16, rastro: 'pecho', esfuerzo: [6], clavos: K4,
        posturas: { s: enSuelo(), u: enAire(), t: enT(), a: tablaAlta(WS, POLO) }, inicio: 's',
        rep: [['u', 0.35, 'suave', PIES], ['t', 0.7, 'suave', PIES], ['t', 0.5, null, PIES], ['u', 0.7, 'suave', PIES], ['s', 0.35, 'suave', PIES], ['s', 0.25],        /* de «u» a la T, las muñecas van clavadas a su camino (en línea recta, por encima del suelo) */
              ['a', 1.2, 'empuje'], ['a', 0.45], ['s', 1.6, 'freno'], ['s', 0.25]],
        pasos: [{ sec: [['s', 0.8], ['a', 1.3, 'empuje']], desde: 's' }, { sec: [['s', 1.7, 'freno']], desde: 'a' }, 'rep']
      };
      /* la flexión con una pierna elevada: en plancha alta, con los dedos separados y los pies juntos; baja hasta que los brazos quedan
         paralelos al suelo y, a la vez, levanta una pierna estirada hasta que la punta llega a la altura del otro talón; sube, y alterna */
      COREO['flexion-una-pierna'] = (function () {
        var m = apoyada([0, 0, 1], null, 'separados'), base = { p: JUNTOS, m: m };
        var a = tablaAlta(W, POLO, base);
        /* abajo: el hombro, a la altura del codo */
        var ang = busca(function (x) { var E = resolver(tabla(x, sobre(base, { b: { a: W, polo: POLO } }))); return E.i.hom[1] - E.i.cod[1]; }, 0, 1, 24);
        var b = tabla(ang, sobre(base, { b: { a: W, polo: POLO }, cab: [-22, 0, 0], pi: { e: -11, z: -90 + 68, c: 0 } }));
        return {
          vista: [78, [32, 34]], picado: 16, rastro: 'pecho', esfuerzo: [2, 6], clavos: K4, clavosEn: { b: ['mi', 'md', 'td'], b2: ['mi', 'md', 'ti'] },
          posturas: { a: a, b: b, b2: refleja(b) }, inicio: 'a',
          rep: [['b', 1.6, 'freno', ['mi', 'md', 'td']], ['b', 0.25, null, ['mi', 'md', 'td']], ['a', 1.2, 'empuje', ['mi', 'md', 'td']], ['a', 0.45],
                ['b2', 1.6, 'freno', ['mi', 'md', 'ti']], ['b2', 0.25, null, ['mi', 'md', 'ti']], ['a', 1.2, 'empuje', ['mi', 'md', 'ti']], ['a', 0.45]],
          pasos: ['a', { sec: [['b', 1.7, 'freno', ['mi', 'md', 'td']]], desde: 'a' }, { rep: 1.85 }]
        };
      })();
      /* la flexión en T de ocho tiempos: de firmes, baja en cuclillas, apoya las manos y lanza las piernas atrás hasta la plancha alta; baja
         al suelo y abre los brazos en T; empuja hasta la plancha; recoge las piernas en cuclillas y se pone de pie */
      COREO['flexion-en-t-ocho-tiempos'] = (function () {
        var ZF = -27, P = {};
        /* (de pie, las palmas van dichas, hacia dentro: sin decir, con el brazo casi estirado la mano giraba hasta 56° en un cuadro al bajar y al subir) */
        P.f = { pel: [0, PIE, ZF], p: { suelo: [6, ZF], abre: 4 }, b: { e: 8, z: 90, g: 0, c: 6 }, mi: { tipo: 'suelta', palma: [-1, 0, 0] }, md: { tipo: 'suelta', palma: [1, 0, 0] } };        /* (los brazos, 3° más abiertos que colgando: con la palma de cara al muslo, al mecerse lo rozaba) */
        /* en cuclillas, con las manos en el suelo: el tronco se inclina lo que piden los brazos */
        P.c = aUnBrazo(function (x) { return { pel: [0, 37, ZF - 17], giro: [0, x, 0], col: [16, 0, 0], cab: [-22, 0, 0], p: { suelo: [9, ZF], abre: 9, talon: 24, polo: [0.35, 0.2, 1] }, b: { a: WS, polo: [0.8, 0.2, -0.6] }, m: EN_SUELO }; }, WS, 30, 88);
        /* a medio bajar (y a medio subir): las manos van por delante de las rodillas, no a través de los muslos */
        P.c0 = { pel: [0, 62, ZF - 13], giro: [0, 40, 0], col: [8, 0, 0], cab: [-12, 0, 0], p: { suelo: [9, ZF], abre: 9, polo: [0.35, 0.2, 1] }, b: { a: [21, 36, ZF + 34], polo: [0.8, 0, -0.6] }, m: { tipo: 'suelta', palma: [0, -0.3, -1] } };        /* la palma, hacia atrás (de través al antebrazo, que apunta al suelo): dicha hacia abajo, a lo largo de él, giraba 55° en un cuadro */
        P.a = tablaAlta(WS, POLO); P.s = enSuelo(); P.u = enAire(); P.t = enT();
        var T = function (n, d, k, c) { return c ? [n, d, k || null, c] : [n, d, k || null]; };
        /* (nota 173) LANZAR LAS PIERNAS ATRÁS (Y RECOGERLAS), DE UNA PIEZA. Eran dos tramos por una postura a medio camino (v): salía
           de golpe («sale», desde parado: el tobillo, de 0 a 5,9 cm en un cuadro), se paraba en el aire con las rodillas a 10 cm del
           suelo y cruzadas por dentro, y llegaba a la plancha a toda velocidad («entra»: la rodilla, 7,5 cm en el último cuadro, y a
           cero: 448 cm/s, el tirón de la ficha 369 de la auditoría V13). Ahora es un solo gesto, con una postura cada 6 centésimas:
           arranca y llega sin golpe, la cadera sube al saltar (para que las rodillas pasen por encima del suelo) y baja al llegar, los
           pies van a ras de suelo (el tobillo, 9 cm más alto a medio camino) con la punta cada vez más hacia abajo, y las piernas se
           estiran según se van atrás. «w» va de 0 (en cuclillas, c) a 1 (en plancha, a) */
        var CA = resolver(P.c).i.tob, AA = resolver(P.a).i.tob, N_L = 10, T_L = 0.62, k, lerp = function (a, b, u) { return a + (b - a) * u; };
        var lanza = function (w) {
          var sw = w * w * (3 - 2 * w), wz = 0.25 * w + 0.75 * sw, bulto = Math.sin(Math.PI * w), ang = (24 + 46 * w) * RAD;
          var polo = [lerp(0.35, 0.08, w), lerp(0.2, -1, w), lerp(1, 0.25, w)], cab = P.c.cab[0] + (P.a.cab[0] - P.c.cab[0]) * w;
          return aUnBrazo(function (x) {
            return { pel: [0, lerp(P.c.pel[1], P.a.pel[1], w) + 17 * bulto, lerp(P.c.pel[2], P.a.pel[2], wz)], giro: [0, x, 0], col: [16 * (1 - w), 0, 0], cab: [cab, 0, 0],
              p: { a: [lerp(CA[0], AA[0], w), lerp(CA[1], AA[1], w) + 9 * bulto, lerp(CA[2], AA[2], wz)], polo: polo },
              t: { punta: [0, -Math.sin(ang), Math.cos(ang)], arriba: [0, Math.cos(ang), Math.sin(ang)], flex: 24 + 46 * w },
              b: { a: WS, polo: [lerp(0.8, POLO[0], w), lerp(0.2, POLO[1], w), lerp(-0.6, POLO[2], w)] }, m: EN_SUELO };
          }, WS, 30, 89);
        };
        var atras = [], adelante = [];
        for (k = 1; k < N_L; k++) P['l' + k] = lanza(CURVA.suave(k / N_L));
        for (k = 1; k <= N_L; k++) { atras.push(T(k < N_L ? 'l' + k : 'a', T_L / N_L, 'lineal', K4)); adelante.push(T(k < N_L ? 'l' + (N_L - k) : 'c', T_L / N_L, 'lineal', K4)); }
        var baja = [T('c0', 0.6, 'suave', PIES), T('c', 0.6, 'suave', PIES), T('c', 0.15)].concat(atras, [T('a', 0.3)]);        /* los tobillos, clavados a su camino */
        var alSuelo = [T('s', 1.4, 'freno'), T('s', 0.2), T('u', 0.35, 'suave', PIES), T('t', 0.7, 'suave', PIES), T('t', 0.45, null, PIES)];
        var sube = [T('u', 0.7, 'suave', PIES), T('s', 0.35, 'suave', PIES), T('s', 0.15), T('a', 1.2, 'empuje'), T('a', 0.3)];
        var recoge = adelante.concat([T('c', 0.2), T('c0', 0.55, 'suave', PIES), T('f', 0.65, 'suave', PIES), T('f', 0.5, null, PIES)]);
        var dura = function (q) { return q.reduce(function (x, y) { return x + y[1]; }, 0); };
        return {
          vista: [[72, 16], [28, 30]], rastro: 'pecho', esfuerzo: [baja.length + alSuelo.length + 3], clavos: K4, clavosEn: { f: PIES, c: K4 }, sobreManos: true, columnaSinDemora: true,        /* (nota 173) se sostiene en las manos: el tronco y la columna no van detrás de la cadera (al lanzar las piernas, los hombros quedaban hasta 4 cm fuera de alcance de las manos y el codo daba un salto) */
          posturas: P, inicio: 'f',
          rep: baja.concat(alSuelo, sube, recoge),
          pasos: [{ sec: [T('f', 0.6)].concat(baja), desde: 'f' }, { sec: alSuelo, desde: 'a' }, { sec: sube, desde: 't' }, { rep: dura(baja) + dura(alSuelo) + dura(sube) }]
        };
      })();
    })();

    /* ══════════ con la mochila a la espalda (bloque 25, nota 165) ══════════ */
    /* la flexión con mochila: con una mochila con algo de peso bien ajustada a la espalda; las manos, a la anchura de los hombros, y el
       cuerpo en línea recta, sobre las rodillas («o, si puede, sobre las puntas de los pies»: el vídeo enseña la primera, que es la
       que la ficha da por delante); baja el pecho con control hasta cerca del suelo, con los codos pegados a los costados y hacia
       atrás, y empuja para subir. Es la flexión de rodillas, con los codos más pegados */
    COREO['flexion-mochila'] = (function () {
      var manos = { a: [19, ALTO_MUN, 13], polo: [0.1, 0.3, -1] }, m = EN_SUELO;
      var piernas = { a: [10, 7, -98], polo: [0, -1, 0.3] }, pies = { punta: [0, -0.1, -1], arriba: [0, -1, 0.1] };
      var linea = function (ang, cab) { return { pel: [0, 7 + 40 * Math.sin(ang * RAD), -60 + 40 * Math.cos(ang * RAD)], giro: [0, 90 - ang, 0], cab: [cab, 0, 0], p: piernas, t: pies, b: manos, m: m }; };
      return {
        vista: [78, [32, 34]], picado: 16, rastro: 'pecho', esfuerzo: [2], clavos: T4, material: [['mochila']],
        posturas: {
          c: aUnBrazo(function (g) { return { pel: [0, 39.8, -37.1], giro: [0, g, 0], cab: [-14, 0, 0], p: piernas, t: pies, b: manos, m: m }; }, manos.a, 60, 88),
          a: aUnBrazo(function (x) { return linea(x, -16); }, manos.a, 15, 50), b: linea(8, -24)
        },
        inicio: 'a', encuadra: ['c'],
        rep: bajaSube('b', 'a', [1.7, 0.2, 1.2, 0.5]),
        pasos: ['c', { sec: [['a', 1.5, 'suave']], desde: 'c' }, 'rep']
      };
    })();

    /* ── (nota 81) cuando cambia de lado, cambia la cámara ── Los que hacen un lado y después el otro dándose la vuelta: el segundo se veía
       de espaldas. [el ejercicio, la última postura del primer lado, la primera del segundo] (dosLados, en 70-coreografias.js) */
    [['estiramiento-pecho-pared', 'v0', 'v3']].forEach(function (q) { COREO[q[0]] = dosLados(COREO[q[0]], q[1], q[2], q[3]); });


    /* ── (nota 141) el cuello, en línea con la espalda ── En tabla boca abajo la cabeza no se levanta (cuelloEnLinea, en 70-coreografias.js) */
    ['flexion-mochila', 'flexion-inclinada', 'flexion-declinada', 'flexion-rodillas', 'flexion-abierta', 'flexion-manos-escalonadas', 'flexion-arquero', 'flexion-explosiva', 'flexion-deficit', 'flexion-despegue-manos', 'flexion-una-pierna', 'flexion-en-t-ocho-tiempos'].forEach(function (id) { cuelloEnLinea(COREO[id]); });

  })();
    return {"press-banca-mancuernas": "ea7e2428539f", "press-inclinado-mancuernas": "ec72ffef0e80", "press-inclinado-mancuernas-agarre-neutro": "60d10b66214b", "press-declinado-mancuernas": "45c9428d0f5a", "press-mancuerna-un-brazo": "66bd8ec609e1", "press-mancuernas-juntas": "f091713b4a71", "press-suelo-mancuernas": "6dfbda271d6b", "press-suelo-botellas": "a5f843f97f83", "press-inclinado-barra": "55155a5da1b0", "press-declinado-barra": "f979c8c00d1e", "aperturas-mancuernas": "280ac673880f", "aperturas-inclinadas-mancuernas": "424fe64cf9dd", "aperturas-declinadas-mancuernas": "61480bf7b82e", "aperturas-banco-parque-botellas": "f54cf64a27c1", "press-banca-banco-parque-botellas": "31f3399b9518", "apertura-mancuerna-un-brazo": "07aab169f9f8", "pullover-mancuerna": "f95f5139fb5b", "pullover-barra-brazos-flexionados": "438b948a4041", "cruce-poleas": "bf3634bd668f", "cruce-poleas-bajo-alto": "b5881a421586", "cruce-poleas-alto-bajo": "31e1daaddc42", "press-pecho-polea-un-brazo": "f98b97747751", "aperturas-polea-banco-plano": "9b499a8c4931", "aperturas-polea-banco-inclinado": "90b53f929484", "aperturas-polea-sentado": "f38143f27693", "flexion-pared": "4fc6b2c075b4", "flexion-inclinada": "0d583fcb2245", "flexion-declinada": "9b633bee29db", "flexion-rodillas": "e04101fe4fe8", "flexion-abierta": "5ef35ab79883", "flexion-manos-escalonadas": "3d73f42d667e", "flexion-arquero": "552ca8b5da70", "flexion-explosiva": "dacd796e5eec", "flexion-deficit": "c09f9f22c1f2", "fondos-paralelas": "f581ec3ed8d1", "estiramiento-pecho-sentado": "9036a173b2a4", "estiramiento-pecho-marco-puerta": "608bc0ca7dd6", "estiramiento-pecho-pared": "1e80b89c616c", "flexion-despegue-manos": "a58981776f33", "flexion-una-pierna": "1a0aa82d92ee", "flexion-en-t-ocho-tiempos": "bdc4d6f46f09", "flexion-mochila": "43cef34393be"};
  });
})();
