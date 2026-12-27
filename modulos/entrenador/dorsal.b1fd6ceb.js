/* modulos/entrenador/dorsal.<huella>.js — Jérôme, el entrenador: las coreografías de «dorsal» (46 ejercicios).
   Lo pide modulos/entrenador.js al abrir la ficha de uno de ellos (TG_ENTRENADOR.pedir); solo, no hace nada.
   <huella> son los 8 primeros caracteres del sha256 de este fichero: si cambia una coma, cambia el nombre, y cada
   motor pide los suyos. Recibe del motor lo que usa de él (N) y le devuelve las huellas de los pasos de sus fichas.

   NO EDITAR A MANO: lo hace tools/entrenador/construir.py con tools/entrenador/src/72-dorsal.js. */
(function () {
  'use strict';
  var T = window.TG_ENTRENADOR;
  if (!T || typeof T._trozo !== 'function') return;
  T._trozo('dorsal', function (N) {
    var ALTO = N.ALTO, ALTO_BARRA = N.ALTO_BARRA, ALTO_CANTO = N.ALTO_CANTO, ALTO_MUN = N.ALTO_MUN, BRAZO = N.BRAZO, COLGADO = N.COLGADO,
        COREO = N.COREO, D = N.D, DE_PIE = N.DE_PIE, Director = N.Director, EN_BARRA = N.EN_BARRA, EN_BARRA_SUP = N.EN_BARRA_SUP,
        EN_SUELO = N.EN_SUELO, MOCHILA = N.MOCHILA, PIE = N.PIE, PLANA_PARED = N.PLANA_PARED, RAD = N.RAD, SUELTA = N.SUELTA, V = N.V,
        aLocal = N.aLocal, aLosLados = N.aLosLados, abre = N.abre, activo = N.activo, agarreDe = N.agarreDe, anteTronco = N.anteTronco,
        aplicar = N.aplicar, apoyada = N.apoyada, arco = N.arco, bancoParque = N.bancoParque, barraD = N.barraD, busca = N.busca, clavar = N.clavar,
        clavosB = N.clavosB, colgando = N.colgando, conAgarre = N.conAgarre, cruz = N.cruz, cuelga = N.cuelga, cuelloEnLinea = N.cuelloEnLinea,
        dosLados = N.dosLados, el = N.el, entre = N.entre, estirado = N.estirado, girar = N.girar, giroY = N.giroY, inclinado = N.inclinado,
        largo = N.largo, lejos = N.lejos, mas = N.mas, menos = N.menos, mezcla = N.mezcla, miraBarra = N.miraBarra, movida = N.movida,
        plano = N.plano, pon = N.pon, por = N.por, punto = N.punto, refleja = N.refleja, reflejo = N.reflejo, resolver = N.resolver,
        rotada = N.rotada, sobre = N.sobre, tabla = N.tabla, une = N.une, unidad = N.unidad, yColgado = N.yColgado;
  /* ───────────────────────── las coreografías: DORSAL (bloque 3) ─────────────────────────
     Las mismas reglas que en 70-coreografias.js: cada una sale de los pasos verificados de su ficha y no añade técnica
     que la ficha no diga. Van por familias: colgado de la barra, el front lever, los jalones, los remos, la polea a una
     mano y los estiramientos. */
  (function () {

    /* ── colgado de la barra de dominadas (a 225 cm) ── */
    var ALTO = ALTO_BARRA;                                       /* cuelga, activo, barraD y clavosB, en 70-coreografias.js */
    /* arriba: la cadera a «y», el tronco un poco hacia atrás y los codos hacia el suelo */
    /* (22-11-2026) y mira al frente y algo hacia arriba (antes, con la barbilla recogida 6°: el tupé se iba hacia la barra) */
    function arriba(G, y, extra) { return sobre(COLGADO, sobre({ pel: [0, y, -11], giro: [0, -8, 0], hom: [-2, -1.5], col: [-3, 0, 0], cab: [-4, 0, 0], b: { a: [G, ALTO - 8, 0], polo: [1, -1, 0.1] } }, extra || {})); }
    var SUBE_BAJA = [['b', 1.3, 'empuje'], ['b', 0.5], ['a2', 1.9, 'freno'], ['a2', 0.45]];
    /* (20-11-2026) colgado «dz» cm más atrás (dz < 0), con los brazos igual de estirados (la cadera sube lo que haga falta). Al subir,
       la cabeza se echa atrás con el tronco; si sale de justo debajo de la barra, a media subida el pelo se le mete en ella (hasta
       3,8 cm en estas; lo mide la auditoría: «la cabeza y las barras»). Las que suben más (el agarre ancho cuelga más alto) o salen
       de colgado muerto, empiezan un poco más atrás */
    function masAtras(P, dz) {
      var h = resolver(P).i.hom, a = ALTO - h[1], b = P.b.a[2] - h[2];
      return sobre(P, { pel: [P.pel[0], P.pel[1] + a - Math.sqrt(a * a + b * b - (b - dz) * (b - dz)), P.pel[2] + dz] });
    }
    /* la mano en la barra (EN_BARRA, en 70-coreografias.js): con la palma hacia delante (el agarre de una dominada) o hacia él
       (supino); y en un agarre que va de delante atrás, con las palmas enfrentadas */
    var DELANTE = EN_BARRA, HACIA_EL = EN_BARRA_SUP, DENTRO = { tipo: 'puno', barra: [0, 0, 1], palma: [-1, 0, 0] };

    /* con las manos claramente más separadas que los hombros */
    COREO['dominadas-agarre-ancho'] = {
      vista: [22, 158], rastro: 'barbilla', esfuerzo: [0], clavos: clavosB(46),
      material: [barraD({ ancho: 70 })],
      posturas: { a: miraBarra(cuelga(46), -6, -12), a2: miraBarra(activo(46), -6, -14), b: arriba(46, 170, { b: { a: [46, ALTO - 8, 0], polo: [1, -1, 0] } }) },
      inicio: 'a2', rep: SUBE_BAJA,
      pasos: ['a', { sec: [['a2', 1.0, 'suave']], desde: 'a' }, 'rep', 'rep']
    };
    /* en los agarres paralelos (salen de la barra hacia delante: la cabeza sube por delante de ella), con las palmas enfrentadas:
       los codos bajan y van hacia atrás, y el pecho se acerca a las manos.
       (20-11-2026) Cuelga justo debajo de las manos (antes, 2 cm más atrás) y arriba el tronco se echa atrás 4° y no 8: con 8, la
       nuca quedaba en el sitio de la barra de detrás, y al pasar a su altura se le metía 4,8 cm en el pelo */
    COREO['dominadas-agarre-neutro'] = (function () {
      var G = 23, zm = 18, m = DENTRO;
      var mano = function (polo) { return { a: [G, ALTO - 8, zm], polo: polo }; };
      return {
        vista: [36, 148], rastro: 'barbilla', esfuerzo: [0], clavos: clavosB(G),
        material: [barraD({ paralelos: G })],
        posturas: {
          a: cuelga(G, { pel: [0, yColgado(G, 3.5), zm], b: mano([0.5, -0.2, 1]), m: m }),
          a2: activo(G, { pel: [0, yColgado(G, -2), zm], b: mano([0.5, -0.3, 1]), m: m }),
          b: arriba(G, 171, { pel: [0, 171, zm + 7.5], giro: [0, -4, 0], hom: [-2, -2.2], cab: [6, 0, 0], b: mano([0.22, -1, 0.6]), m: m })
        },
        inicio: 'a2',
        rep: [['b', 1.3, 'empuje'], ['b', 0.7], ['a2', 1.9, 'freno'], ['a2', 0.45]],      /* arriba, una pausa breve */
        pasos: ['a', 'rep', 'rep']
      };
    })();
    /* con las manos más juntas que los hombros */
    COREO['dominadas-agarre-estrecho'] = {
      vista: [42, 150], rastro: 'barbilla', esfuerzo: [0], clavos: clavosB(10),
      material: [barraD()],
      posturas: {
        a: miraBarra(cuelga(10, { b: { a: [10, ALTO - 8, 0], polo: [0.8, -0.2, 0.7] } }), -3, -10),
        a2: miraBarra(activo(10, { b: { a: [10, ALTO - 8, 0], polo: [0.8, -0.3, 0.7] } }), -5, -14),
        b: arriba(10, 172, { b: { a: [10, ALTO - 8, 0], polo: [1, -0.9, 0.55] } })
      },
      inicio: 'a2', rep: SUBE_BAJA,
      pasos: ['a', 'rep', 'rep']
    };
    /* solo la bajada: de un cajón, con un saltito, arriba; y de ahí, despacio, hasta colgar con los brazos estirados.
       (20-11-2026) El cajón, 16 cm más atrás: subido a él la barra le queda a la altura de la frente, y con el cajón justo debajo
       (como estaba) se quedaba de pie con la barra dentro de la cabeza (11 cm). Ahora espera detrás de ella, y de ahí salta arriba,
       que también es detrás. En el cajón, los pies van clavados (al agacharse para saltar se le iban 2,5 cm).
       (28-11-2026) Para volver al cajón desde abajo, primero posa los pies en él (ea: colgado aún, con las rodillas dobladas) y después
       se pone de pie con los pies ya clavados. Antes iba de colgar a estar de pie de un tirón: las piernas se estiraban antes de que
       subiera la cadera y los pies se hundían en el cajón (12 cm) */
    COREO['dominadas-negativas'] = (function () {
      var H = 60, ZC = -20, G = 28, T = clavosB(G).concat(['ti', 'td']);
      var recogidas = { p: { e: 4, z: 0, c: 96 }, t: { tob: 18 } };       /* las piernas dobladas hacia atrás: no tocan el cajón */
      var enCajon = function (y, extra) { return sobre({ pel: [0, y, ZC + 1], p: { suelo: [10, ZC], alto: H, abre: 6 }, m: DELANTE, hom: [1, 0], b: { a: [G, ALTO - 8, 0], polo: [1, -0.6, 0.5] } }, extra || {}); };
      return {
        vista: [34, 146], rastro: 'barbilla', esfuerzo: [0], clavos: clavosB(G), clavosEn: { e: T, e0: T },
        material: [barraD(), ['escalon', { en: [0, ZC], med: [64, H, 42], madera: true }]],
        posturas: {
          e: enCajon(H + D.pelvis),
          e0: enCajon(H + D.pelvis - 11, { giro: [0, 4, 0], cab: [-10, 0, 0] }),
          b: sobre(arriba(G, 174), recogidas),
          b2: sobre(arriba(G, 174, { hom: [-3, -2.6] }), recogidas),
          a: sobre(miraBarra(cuelga(G), -5, -12), recogidas),
          /* los pies vienen de atrás por encima del cajón, ya de plano (em), y se posan (ea) */
          em: sobre(miraBarra(cuelga(G), -5, -12), { pi: { a: [10, H + 19, ZC - 8], polo: [0.1, 0.3, 1] }, pd: { a: [-10, H + 19, ZC - 8], polo: [-0.1, 0.3, 1] }, t: { punta: [0, -0.1, 0.995], arriba: [0, 0.995, 0.1] } }),
          ea: sobre(miraBarra(cuelga(G), -5, -12), { p: { suelo: [10, ZC], alto: H, abre: 6, polo: [0.1, 0.3, 1] } })
        },
        inicio: 'b2', encuadra: ['e'],
        rep: [['a', 4.4, 'freno'], ['a', 0.6], ['em', 0.24, 'entra', T], ['ea', 0.16, 'sale', T], ['e', 0.5, 'suave', T], ['e0', 0.4, 'suave', T], ['b2', 0.6, 'empuje'], ['b2', 0.8]],
        pasos: [{ sec: [['e', 1.5], ['e0', 0.45, 'suave', T], ['b', 0.6, 'empuje']], desde: 'e' }, 'b2', 'rep']
      };
    })();
    /* aguantar arriba */
    COREO['dominada-isometrica'] = {
      vista: [26, 154], isometrico: 'b', clavos: clavosB(28),
      material: [barraD()],
      posturas: { a: miraBarra(cuelga(28), -5, -12), b: arriba(28, 175, { hom: [-3, -2] }) },
      inicio: 'a', encuadra: ['b'],
      pasos: [{ sec: [['a', 1.0], ['b', 1.5, 'empuje']], desde: 'a' }, 'b', { sec: [['b', 0.9], ['a', 3.4, 'freno']], desde: 'b' }]
    };
    /* medio recorrido: la mitad baja en la repetición; la mitad alta, en su paso */
    COREO['dominadas-parciales'] = (function () {
      var medio = sobre(COLGADO, { pel: [0, 148, -8], giro: [0, -4, 0], hom: [-2, -1.5], col: [-3, 0, 0], cab: [-9, 0, 0], b: { a: [28, ALTO - 8, 0], polo: [1, -0.7, 0.2] } });
      return {
        vista: [26, 154], rastro: 'barbilla', esfuerzo: [0], clavos: clavosB(28),
        material: [barraD()],
        posturas: { a2: miraBarra(activo(28), -5, -14), m: medio, b: arriba(28, 172) },
        inicio: 'a2', encuadra: ['b'],
        rep: [['m', 1.0, 'empuje'], ['m', 0.3], ['a2', 1.4, 'freno'], ['a2', 0.4]],
        pasos: ['a2', 'rep', { sec: [['b', 1.0, 'empuje'], ['b', 0.6], ['m', 1.4, 'freno'], ['m', 0.3], ['b', 1.0, 'empuje']], desde: 'm' }]
      };
    })();
    /* hacia una mano, con el otro brazo casi estirado; y a la siguiente, hacia la otra */
    COREO['dominadas-arquero'] = (function () {
      var G = 48, lado = function (s) {
        /* s: +1, hacia su mano izquierda */
        var P = sobre(COLGADO, { pel: [s * 23.5, 166.5, -9], giro: [0, -7, 0], hom: [-2, -1.5], col: [-3, 0, 0], cab: [6, s * 10, 0] });
        var cerca = { a: [s * G, ALTO - 8, 0], polo: [s * 0.7, -1, 0.15] }, lejos = { a: [-s * G, ALTO - 8, 0], polo: [-s * 0.2, -1, 0.3] };
        P[s > 0 ? 'bi' : 'bd'] = cerca; P[s > 0 ? 'bd' : 'bi'] = lejos;
        return P;
      };
      return {
        vista: [14, 166], rastro: 'barbilla', esfuerzo: [0, 4], clavos: clavosB(G),
        material: [barraD({ ancho: 72 })],
        posturas: { a: miraBarra(cuelga(G), -6, -12), a2: miraBarra(activo(G), -6.5, -14), bi: lado(1), bd: lado(-1) },
        inicio: 'a2',
        rep: [['bi', 1.4, 'empuje'], ['bi', 0.5], ['a2', 1.8, 'freno'], ['a2', 0.4], ['bd', 1.4, 'empuje'], ['bd', 0.5], ['a2', 1.8, 'freno'], ['a2', 0.4]],
        pasos: ['a', 'rep', 'rep']
      };
    })();
    /* arriba, de un lado al otro sin bajar */
    COREO['dominadas-maquina-de-escribir'] = (function () {
      var G = 42, Y = 173, lado = function (s) {
        var P = sobre(COLGADO, { pel: [s * 29, Y, -11], giro: [0, -8, 0], hom: [-2, -1.5], col: [-3, 0, 0], cab: [6, 0, 0] });
        var cerca = { a: [s * G, ALTO - 8, 0], polo: [s * 0.8, -1, 0.15] }, lejos = { a: [-s * G, ALTO - 8, 0], polo: [-s * 0.2, -1, 0.4] };
        P[s > 0 ? 'bi' : 'bd'] = cerca; P[s > 0 ? 'bd' : 'bi'] = lejos;
        return P;
      };
      return {
        vista: [14, 166], rastro: 'barbilla', clavos: clavosB(G),
        material: [barraD({ ancho: 70 })],
        posturas: { a: miraBarra(cuelga(G), -6.5, -13), b: arriba(G, Y, { b: { a: [G, ALTO - 8, 0], polo: [1, -1, 0] } }), bi: lado(1), bd: lado(-1) },
        inicio: 'a', encuadra: ['b', 'bi', 'bd'],
        pasos: [
          { sec: [['a', 1.0], ['b', 1.4, 'empuje']], desde: 'a' },
          { sec: [['b', 0.8], ['bi', 1.5, 'suave']], desde: 'b' },
          { sec: [['bd', 1.6, 'suave'], ['bd', 0.25], ['bi', 1.6, 'suave'], ['bi', 0.25], ['b', 0.8, 'suave'], ['b', 0.2], ['a', 2.2, 'freno']], desde: 'bi' }
        ]
      };
    })();
    /* de lado bajo la barra (mira a lo largo de ella; su izquierda es −Z), una mano delante de la otra, cada una cogiéndola desde su
       lado. Sube sin girar el tronco: la cabeza pasa por un lado de la barra y, a la siguiente, por el otro.
       (20-11-2026) La cabeza se aparta ANTES de llegar a la barra: cuelga justo debajo, y si se va a un lado al paso que sube (como
       estaba: de una postura a la otra, en línea recta), a media subida la barra se le metía 5,9 cm por el pelo y la oreja. Ahora hay
       una postura intermedia a cada lado (ni, nd): a los 17 cm de subida ya está apartado del todo, y desde ahí sube recto, con la
       barra sobre el hombro. Arriba queda 2,5 cm más apartado que antes. Los tiempos son los mismos: el primer tramo va a velocidad
       constante y el segundo frena desde esa misma velocidad (lineal y sale), así que no se nota la costura; y baja igual, al revés.
       Los codos, en la postura intermedia, a un tercio de su giro (como la subida): con el de atrás ya girado del todo, al acabar de
       bajar, con el brazo casi recto, cambiaba de lado de golpe (11 cm en un cuadro) */
    COREO['dominadas-comando'] = (function () {
      var G = 9, mi = { tipo: 'puno', barra: [1, 0, 0], palma: [0, 0, 1] }, md = { tipo: 'puno', barra: [1, 0, 0], palma: [0, 0, -1] };
      var brazos = function (pi, pd) { return { bi: { a: [G, ALTO - 8, 0], polo: pi }, bd: { a: [-G, ALTO - 8, 0], polo: pd }, mi: mi, md: md }; };
      var cuelgaL = sobre(COLGADO, sobre({ pel: [0, yColgado(D.hombroX + Math.sqrt(G * G + D.hombroX * D.hombroX), 3.5), 0], giro: [90, 0, 0], hom: [3.5, 0], cab: [9, 0, 0] }, brazos([0.3, -1, -0.3], [-0.3, -1, 0.3])));      /* colgado justo debajo, con la barbilla algo recogida: derecha, las púas del tupé rozaban la barra */
      /* s: +1, la cabeza pasa por su izquierda */
      var lado = function (s) { return sobre(COLGADO, sobre({ pel: [-10, 170, -s * 10.5], giro: [90, -9, s * 8], hom: [-2, -1.5], cab: [4, 0, 0] }, brazos([0.5, -1, -0.5], [0.5, -1, 0.5]))); };
      /* (22-11-2026) apartado del todo a los 13 cm de subida (antes, a los 17: en esa diagonal las púas del tupé aún rozaban la barra, 0,9 cm) */
      /* (22-11-2026, por la tarde) y con el brazo de lejos llegando a la barra: a esa altura, apartado 11 cm, a ese brazo le faltaban
         6,4 cm para llegar (más de lo que el Director arregla al clavar la mano: se quedaba a 1,5 cm de su sitio). Con los hombros aún
         arriba y el tronco casi sin ladear, llega justo */
      var medio = function (s) { return sobre(COLGADO, sobre({ pel: [-1, 137, -s * 12.5], giro: [90, -2, s * 5], hom: [2.5, -1], cab: [2, 0, 0] }, brazos([0.37, -1, -0.37], [0, -1, 0.37]))); };
      /* (22-11-2026) arranca y acaba con suavidad: colgado con los brazos casi rectos, el primer centímetro que sube la cadera dobla
         el codo de golpe; arrancando a velocidad constante el codo saltaba 7 cm en el primer cuadro (y otro tanto, al revés, al acabar
         de bajar). Ahora acelera hasta la velocidad con la que sigue (entra) y, al bajar, frena hasta quedarse colgado (sale) */
      var a_lado = function (n, b) { return [[n, 0.55, 'entra'], [b, 1.0, 'sale'], [b, 0.45], [n, 1.0, 'lineal'], ['a', 1.1, 'sale'], ['a', 0.4]]; };
      return {
        vista: [62, 12], rastro: 'cab', esfuerzo: [0, 1, 6, 7], clavos: clavosB(G),
        material: [barraD({ ancho: 78 })],
        posturas: { a: cuelgaL, ni: medio(1), bi: lado(1), nd: medio(-1), bd: lado(-1) },
        rep: a_lado('ni', 'bi').concat(a_lado('nd', 'bd')),
        pasos: ['a', 'rep', 'rep']
      };
    })();

    /* ── el front lever: colgado, el cuerpo horizontal, boca arriba, con los brazos estirados ──
       La barra queda sobre el centro del cuerpo, así que los brazos van inclinados: «ang» grados desde la vertical. La cadera se
       calcula para que el hombro quede a un brazo de la barra, sea cual sea la inclinación del tronco. */
    var GL = 24, TORRE = barraD({ voladizo: 104 }), V_FL = [84, [50, 20]];      /* en una torre: de lado, ningún poste se cruza por delante */
    function palanca(cabeceo, ang, extra) {
      var c = cabeceo * RAD, a = ang * RAD, r = BRAZO - 0.6;
      var hom = [ALTO - r * Math.cos(a), -r * Math.sin(a)];                      /* el hombro: [y, z] */
      /* del hombro a la cadera: 43,5 − 2 (los hombros, bajos) a lo largo del tronco, que apunta a (cos, −sin) */
      var l = 43.5 - 2;
      return sobre({ pel: [0, hom[0] - l * Math.cos(c), hom[1] + l * Math.sin(c)], giro: [0, -cabeceo, 0], hom: [-2, 0], cab: [8, 0, 0],
        p: { e: 0, z: 0, c: 0 }, t: { tob: 30 }, m: DELANTE, b: { a: [GL, ALTO - 8, 0], polo: [1, -0.4, -0.6] } }, extra || {});
    }
    var RECOGIDAS = { p: { e: 126, z: 0, c: 148 }, t: { tob: 20 } };
    var cuelgaFL = cuelga(GL, { p: { e: 3, z: 0, c: 4 }, t: { tob: 30 } });
    /* la subida y la bajada pasan por una postura intermedia (los brazos siguen estirados) sin pararse en ella */
    function sube(de, m, f, t) { return { sec: [[de, t == null ? 0.8 : t], [m, 1.3, 'entra'], [f, 1.3, 'sale']], desde: de }; }
    function aguantaYBaja(f, m, a, t) { return { sec: [[f, t == null ? 2.2 : t], [m, 1.5, 'entra'], [a, 1.5, 'sale']], desde: f }; }       /* t: lo que aguanta, si el paso es corto */
    COREO['front-lever'] = {
      vista: V_FL, isometrico: 'f', clavos: clavosB(GL),
      material: [TORRE],
      posturas: { a: cuelgaFL, m: palanca(45, 18.5), f: palanca(90, 37) },
      inicio: 'a', encuadra: ['f'],
      pasos: ['a', sube('a', 'm', 'f', 0.01), aguantaYBaja('f', 'm', 'a')]
    };
    /* agrupado: con las rodillas recogidas hacia el pecho */
    COREO['front-lever-agrupado'] = {
      vista: V_FL, isometrico: 'f', clavos: clavosB(GL),
      material: [TORRE],
      posturas: {
        a: cuelgaFL,
        t: cuelga(GL, sobre(RECOGIDAS, { giro: [0, -6, 0], col: [12, 0, 0], p: { e: 108, z: 0, c: 124 } })),
        m: palanca(45, 15, RECOGIDAS),
        f: palanca(90, 30, RECOGIDAS)
      },
      inicio: 'a', encuadra: ['f', 't'],
      pasos: [{ sec: [['a', 0.9], ['t', 1.1, 'suave']], desde: 'a' }, sube('t', 'm', 'f', 0.01), aguantaYBaja('f', 'm', 't', 1.3)]
    };
    /* la dominada en front lever: sin perder la horizontal, el pecho sube hacia la barra */
    COREO['dominada-front-lever'] = (function () {
      var f = palanca(90, 37);
      return {
        vista: V_FL, rastro: 'pecho', esfuerzo: [0], clavos: clavosB(GL),
        material: [TORRE],
        posturas: { a: cuelgaFL, m: palanca(45, 18.5), f: f, fb: sobre(f, { pel: [0, 205, f.pel[2] + 9], hom: [-2, -1.5], b: { a: [GL, ALTO - 8, 0], polo: [1, -1, -0.2] } }) },
        inicio: 'f', encuadra: ['a'],
        rep: [['fb', 1.2, 'empuje'], ['fb', 0.4], ['f', 1.7, 'freno'], ['f', 0.5]],
        pasos: [sube('a', 'm', 'f'), 'rep', 'rep']
      };
    })();
    /* de la posición alta de la dominada al front lever, y vuelta */
    COREO['ice-cream-maker'] = {
      vista: V_FL, rastro: 'pel', esfuerzo: [0, 2], clavos: clavosB(GL),
      material: [TORRE],
      posturas: { a: miraBarra(cuelga(GL), -5.5, -12), b: arriba(GL, 173, { hom: [-2, -2] }), f: palanca(90, 37) },
      inicio: 'b', encuadra: ['a'],
      rep: [['f', 1.5, 'suave'], ['f', 0.5], ['b', 1.4, 'suave'], ['b', 0.5]],
      pasos: [{ sec: [['a', 0.8], ['b', 1.4, 'empuje']], desde: 'a' }, 'rep', 'rep']
    };

    /* (conAgarre, estirado y agarreDe, las ayudas para colocar las manos, están en 70-coreografias.js) */

    /* ── los jalones: sentado en la máquina, de cara a la columna, con los muslos bajo el rodillo ──
       La barra cuelga de la polea, que queda por delante de la cara: baja por delante de ella hasta la parte alta del pecho. */
    var YS = 56, ZP = 22;                     /* la cadera, sentado; y a cuánto por delante queda la polea */
    function maquina(o) { return ['polea', une({ en: [0, 86], alto: 206, brazo: 86 - ZP, torre: 224, asiento: [86, YS - 11], rodillo: [58, 62], sobra: 22 }, o)]; }
    /* sentado, con el tronco «atras» grados hacia atrás */
    function sentado(atras, extra) { return sobre({ pel: [0, YS, 0], giro: [0, -atras, 0], cab: [atras * 0.6, 0, 0], p: { suelo: [11, 37], abre: 5 } }, extra || {}); }
    /* los brazos arriba, estirados hacia la barra, que cuelga bajo la polea: las manos, a G de cada lado */
    function arribaJ(P, G) {
      var h = resolver(P).i.hom, r = BRAZO - 0.7, dx = G - h[0], dz = ZP - h[2];
      return estirado(P, [G, h[1] + Math.sqrt(r * r - dx * dx - dz * dz), ZP], 'b', 0.25, [1, -0.2, 0.3]);
    }
    /* abajo: la barra, ante la parte alta del pecho */
    function abajoJ(P, G, codo, mas_z) {
      var E = resolver(P), alt = mas(E.tor, aplicar(E.Bt, [0, 16.5, 11]));
      return conAgarre(P, [G, alt[1], alt[2] + (mas_z == null ? 6 : mas_z)], codo);
    }
    function jalon(G, m, o) {
      o = o || {};
      var atras = o.atras == null ? 9 : o.atras, atras0 = o.atras0 == null ? 3 : o.atras0;
      var a = arribaJ(sentado(0, { hom: [3, 0], m: m }), G);
      return {
        vista: o.vista || [38, 148], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [maquina(une({ agarre: o.agarre || 'barra' }, o.maquina))],
        posturas: {
          a: a,
          a2: arribaJ(sentado(atras0, { hom: [-1.5, -2], col: [-4, 0, 0], m: m }), G),
          b: abajoJ(sentado(atras, { hom: [-1.5, o.hombros == null ? -2.4 : o.hombros], col: [-4, 0, 0], m: m }), G, o.codo || [0.7, -1, -0.6])
        },
        inicio: 'a2',
        rep: [['b', 1.2, 'empuje'], ['b', o.pausa || 0.4], ['a2', 1.9, 'freno'], ['a2', 0.45]],
        pasos: o.pasos || ['a', 'rep', 'rep']
      };
    }
    /* al pecho: las manos algo más abiertas que los hombros; primero junta los omóplatos, y la barra baja a la parte alta del pecho */
    COREO['jalon-al-pecho'] = jalon(30, DELANTE, { pasos: ['a', { sec: [['a2', 1.0, 'suave']], desde: 'a' }, 'rep', 'rep'] });
    /* con las manos más juntas que los hombros: un poco hacia atrás, y los codos pegados a los costados */
    COREO['jalon-agarre-estrecho'] = jalon(10, DELANTE, { atras: 14, atras0: 11, codo: [0.25, -1, -0.5], hombros: -3, maquina: { sobra: 30 } });
    /* con las palmas hacia él, a la anchura de los hombros: erguido, y los codos cerca del cuerpo */
    COREO['jalon-supino'] = jalon(19, HACIA_EL, { atras: 4, atras0: 0, codo: [0.2, -1, -0.5], maquina: { sobra: 26 } });
    /* con el agarre en V (el triángulo): primero se sienta; luego lo coge, con las palmas enfrentadas, y tira hasta la parte alta del pecho */
    COREO['jalon-agarre-neutro'] = (function () {
      var G = 5.5, base = sentado(2, { m: DENTRO });
      var a = arribaJ(sobre(base, { hom: [3, 0] }), G), b = abajoJ(sobre(base, { hom: [-1.5, -2.2], col: [-3, 0, 0] }), G, [0.5, -1, -0.3], 3.5);
      var s0 = sobre(base, { b: { a: [15, 64, 20], polo: [1, -0.2, -0.6] }, m: { tipo: 'abierta', prono: 90 } });        /* las manos, en los muslos */
      return {
        vista: [38, 148], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [maquina({ agarre: 'v', reposo: mezcla(agarreDe(a, 'i'), agarreDe(a, 'd'), 0.5) })],
        posturas: { s: s0, a: a, b: b },
        inicio: 'a', reposo: ['s'], encuadra: ['s'],
        rep: [['b', 1.2, 'empuje'], ['b', 0.6], ['a', 1.9, 'freno'], ['a', 0.45]],
        pasos: ['s', { sec: [['a', 1.0, 'suave'], ['a', 0.35], ['b', 1.2, 'empuje']], desde: 's' }, { rep: 1.2 }]
      };
    })();
    /* a una mano, cruzado: sentado en diagonal (girado hacia su izquierda y algo atrás en el asiento), con solo la pierna derecha
       bajo el rodillo; tira el brazo izquierdo, el contrario. La polea le queda delante y a su derecha: el brazo sube por delante de
       la cara, y el cable cruza por delante del cuerpo */
    COREO['jalon-unilateral-cruzado'] = (function () {
      var R = 35, B = giroY(R), enCuerpo = function (v) { return aplicar(B, v); };
      var base = { pel: [-6, YS, -10], giro: [R, 0, 0],
        pd: { suelo: [-4, 40], abre: 0, rumbo: 8, polo: [0.1, 0.3, 1] },                     /* bajo el rodillo */
        pi: { suelo: [27, 20], abre: 0, rumbo: 44, polo: enCuerpo([0.2, 0.3, 1]) },          /* por fuera */
        bd: { a: [-11, 63.5, 16], polo: enCuerpo([-1, -0.2, -0.5]) }, md: { tipo: 'abierta', prono: 90 },
        mi: { tipo: 'puno', palma: enCuerpo([-0.5, -0.5, 0.7]) } };
      var arr = sobre(base, { hom: { i: [3.5, 1.5], d: [0, 0] }, col: [0, -3, 0], cab: [-8, -10, 0] });
      var h = resolver(arr).i.hom, r = BRAZO - 0.4, dx = -h[0], dz = ZP - h[2];
      var a = estirado(arr, [0, h[1] + Math.sqrt(r * r - dx * dx - dz * dz), ZP], 'bi', 0.3, enCuerpo([1, -0.3, 0.2]));
      var Pb = sobre(base, { hom: { i: [-2, -2.2], d: [0, 0] }, col: [0, 3, 0] }), Eb = resolver(Pb);
      var b = conAgarre(Pb, mas(Eb.i.hom, aplicar(Eb.Bt, [4, -6, 19])), enCuerpo([0.5, -1, -0.5]), 'bi');
      var s0 = sobre(base, { bi: { a: [14, 62.5, 2], polo: enCuerpo([1, -0.2, -0.5]) }, mi: { tipo: 'abierta', prono: 90 } });
      return {
        vista: [-38, 150], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [maquina({ a: 'i', agarre: 'asa', reposo: agarreDe(a, 'i') })],
        posturas: { s: s0, a: a, b: b },
        inicio: 'a', reposo: ['s'], encuadra: ['s'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.5], ['a', 2.0, 'freno'], ['a', 0.5]],
        pasos: ['s', { sec: [['a', 1.0, 'suave'], ['a', 0.35], ['b', 1.3, 'empuje']], desde: 's' }, { rep: 1.3 }]
      };
    })();
    /* a una mano, con una rodilla en el suelo, frente a la polea alta: el codo baja hacia el costado */
    COREO['jalon-unilateral-rodilla'] = (function () {
      var POLEA = [0, 204, 91];
      var base = { pel: [0, 45.5, 0], giro: [0, 5, 0], cab: [-6, 0, 0],
        pi: { a: [10, 7, -37.5], polo: [0, -1, 0.6] }, ti: { punta: [0, -0.3, -1], arriba: [0, -1, 0.3] },      /* la rodilla izquierda, en el suelo */
        pd: { suelo: [-12, 39], abre: 4 },
        bd: { a: [-13, 55.5, 29], polo: [-1, -0.2, -0.6] }, md: { tipo: 'abierta', prono: 90 },
        mi: { tipo: 'puno', barra: [1, 0, 0], palma: [0, -0.7, 0.7] } };
      var a = estirado(sobre(base, { hom: { i: [3.5, 2], d: [0, 0] } }), POLEA, 'bi', 0.3, [1, -0.4, -0.2]);
      var Pb = sobre(base, { hom: { i: [-2, -2.2], d: [0, 0] } }), Eb = resolver(Pb);
      var b = conAgarre(Pb, mas(Eb.i.hom, aplicar(Eb.Bt, [4, -6, 19])), [0.45, -1, -0.55], 'bi');
      return {
        vista: [-40, 124], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'],      /* desde su derecha: el brazo que sube no le tapa la cara */
        material: [['polea', { en: [0, 100], alto: 204, a: 'i', agarre: 'asa' }]],
        posturas: { a: a, b: b },
        rep: [['b', 1.3, 'empuje'], ['b', 0.4], ['a', 1.9, 'freno'], ['a', 0.5]],
        pasos: ['a', 'rep', 'rep']
      };
    })();
    /* con los brazos rectos y una barra: de pie ante la polea alta; un paso atrás, el tronco algo inclinado, y la barra baja en arco a los muslos */
    COREO['jalon-brazos-rectos'] = (function () {
      var ZC = 112, POLEA = [0, 204, ZC - 9], Z0 = 56, Z1 = 30;
      var m = { tipo: 'puno', barra: [1, 0, 0], palma: [0, -0.9, -0.45] };          /* las palmas, hacia abajo (y, con la barra en los muslos, hacia ellos) */
      var haciaPolea = function (P) { return estirado(P, [D.hombroX, POLEA[1], POLEA[2]], 'b', 0.3, [1, -0.3, -0.2]); };
      var cerca = { pel: [0, PIE, Z0], p: { suelo: [10, Z0], abre: 6 }, m: m };
      var h0 = resolver(cerca).i.hom, r = BRAZO - 0.4, dz = POLEA[2] - h0[2];
      var inc = { pel: [0, 83.5, Z1 - 6], giro: [0, 20, 0], cab: [-14, 0, 0], p: { suelo: [10, Z1], abre: 6 }, m: m };
      var hi = resolver(inc).i.hom;
      return {
        vista: [72, 122], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [['polea', { en: [0, ZC], alto: 204, agarre: 'barra', sobra: 12 }]],
        posturas: {
          a0: estirado(cerca, [D.hombroX, h0[1] + Math.sqrt(r * r - dz * dz), POLEA[2]], 'b', 0.3, [1, -0.3, -0.2]),
          p1: haciaPolea({ pel: [0, 85, (Z0 + Z1) / 2 - 3], giro: [0, 10, 0], cab: [-7, 0, 0], pi: { suelo: [10, Z0], abre: 6 }, pd: { suelo: [-10, Z1], abre: 6 }, m: m }),
          a: haciaPolea(inc),
          b: estirado(inc, [D.hombroX, hi[1] - 58, hi[2] + 3.8], 'b', 0.3, [1, -0.3, -0.2])       /* la barra, delante de los muslos */
        },
        inicio: 'a', encuadra: ['a0'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.35], ['a', 1.9, 'freno'], ['a', 0.45]],
        pasos: ['a0', { sec: [['p1', 0.6, 'suave', ['ti']], ['a', 0.7, 'suave', ['td']]], desde: 'a0' }, 'rep']
      };
    })();
    /* con los brazos rectos y la cuerda: un extremo en cada mano, los brazos estirados al frente; sin doblar los codos, a las caderas */
    COREO['jalon-brazos-rectos-cuerda'] = (function () {
      var POLEA = [0, 204, 112];
      var base = { pel: [0, PIE, 0], p: { suelo: [10, 0], abre: 6 }, m: { tipo: 'puno', palma: [-1, 0, 0] } };
      var h = resolver(base).i.hom;
      return {
        vista: [70, 128], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [['polea', { en: [0, POLEA[2] + 9], alto: POLEA[1], agarre: 'cuerda' }]],
        posturas: {
          a: estirado(base, [D.hombroX * 0.42, POLEA[1], POLEA[2]], 'b', 0.3, [1, -0.3, -0.2]),
          b: estirado(sobre(base, { hom: [-1.5, -1.5] }), [h[0] + 6, h[1] - 57, h[2] + 8], 'b', 0.3, [1, -0.3, -0.2])       /* a los lados de las caderas */
        },
        rep: [['b', 1.3, 'empuje'], ['b', 0.35], ['a', 1.9, 'freno'], ['a', 0.45]],
        pasos: ['a', 'rep', 'rep']
      };
    })();

    /* ── los remos inclinados: de pie, el tronco inclinado desde la cadera (inclinado, colgando y anteTronco, en 70-coreografias.js) ── */

    /* con mancuernas: el pecho, paralelo al suelo; las mancuernas, por debajo de las rodillas; y suben hacia las caderas, con los codos cerca */
    COREO['remo-inclinado-mancuernas'] = (function () {
      var m = { tipo: 'puno', barra: [0, 0, 1], palma: [-1, 0, 0] };                 /* las palmas, enfrentadas */
      var inc = inclinado(86, { m: m }), a = colgando(inc, 21);
      var arriba_ = sobre(inc, { hom: [-1.5, -2.6] }), g = anteTronco(arriba_, 6, 2, 22.5);
      return {
        vista: [-70, -128], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [['mancuernas']],
        posturas: { de: sobre(DE_PIE, { b: { cuelga: [2, 2], largo: 50 }, m: m }), a: a, b: conAgarre(arriba_, g, [0.25, 1, -0.5]) },
        inicio: 'a', encuadra: ['de'],
        rep: [['b', 1.1, 'empuje'], ['b', 0.6], ['a', 1.7, 'freno'], ['a', 0.4]],
        pasos: [{ sec: [['de', 0.9], ['a', 1.7, 'suave']], desde: 'de' }, 'rep', 'rep']
      };
    })();
    /* con barra: de pie con ella delante; se inclina con la espalda plana y la barra colgando; y tira hacia el ombligo */
    function remoBarra(m, G, o) {
      o = o || {};
      var ang = o.ang || 58, inc = inclinado(ang, { m: m }), arriba_ = sobre(inc, { hom: [-1.5, -2.4], col: [o.pecho || 0, 0, 0] });
      var g = anteTronco(arriba_, 11, 16.5, G);                 /* ante el ombligo */
      return {
        vista: o.vista || [-66, -126], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [['barra', { discos: 17 }]],
        posturas: {
          de: colgando(sobre(DE_PIE, { m: m }), G, 9),
          a: colgando(sobre(inc, { col: [o.pecho || 0, 0, 0] }), G, 2),
          b: conAgarre(arriba_, g, o.codo || [0.6, 1, -0.4])
        },
        inicio: 'a', encuadra: ['de'],
        rep: [['b', 1.1, 'empuje'], ['b', o.pausa || 0.35], ['a', 1.8, 'freno'], ['a', 0.45]],
        pasos: ['de', { sec: [['a', 1.6, 'suave']], desde: 'de' }, 'rep', 'rep']
      };
    }
    /* las palmas, hacia abajo (hacia atrás, con la barra colgando): el agarre prono */
    COREO['remo-inclinado-barra'] = remoBarra({ tipo: 'puno', barra: [1, 0, 0], palma: [0, -0.5, -0.87] }, 26);
    /* las palmas, hacia delante: el agarre supino; el pecho fuera, los codos cerca de los costados y una pausa arriba */
    COREO['remo-inclinado-barra-supino'] = remoBarra({ tipo: 'puno', barra: [1, 0, 0], palma: [0, 0.5, 0.87] }, 24, { codo: [0.25, 1, -0.5], pausa: 0.7, pecho: -5 });
    /* ── (bloque 23) los remos inclinados con lo que hay en casa ── */
    var CARA_B = { tipo: 'puno', barra: [0, 0, 1], palma: [-1, 0, 0] };                /* las palmas, hacia dentro: la botella, de delante atrás */
    /* con dos garrafas: de pie, con los pies cómodamente separados y una garrafa con asa en cada mano; dobla las rodillas e inclina el
       tronco desde la cadera con la espalda recta y los brazos estirados hacia el suelo; las sube despacio hasta que los codos quedan
       justo por debajo de los hombros; y las baja despacio. Las garrafas (de cinco litros: 35,6 cm por debajo del puño) cuelgan a plomo
       de su asa: con el tronco a 58° quedan a un palmo del suelo. Las manos, más abiertas que con mancuernas, para que no den en los muslos */
    COREO['remo-inclinado-garrafas'] = (function () {
      var inc = inclinado(58, { p: { suelo: [14, 0], abre: 8 }, m: CARA_B }), arriba_ = sobre(inc, { hom: [-1, -2] }), h = resolver(arriba_).i.hom;
      return {
        vista: [-62, -124], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [['botellas', { forma: 'garrafa' }]],
        posturas: {
          de: sobre(DE_PIE, { p: { suelo: [14, 0], abre: 8 }, b: { cuelga: [9, 2], largo: 50 }, m: CARA_B }),
          a: colgando(inc, 30, 0),
          b: conAgarre(arriba_, [32, h[1] - 33.5, h[2] - 9], [0.75, 1, -0.75])
        },
        inicio: 'a', encuadra: ['de'],
        rep: [['b', 1.8, 'empuje'], ['b', 0.4], ['a', 2.0, 'freno'], ['a', 0.4]],
        pasos: ['de', { sec: [['a', 1.7, 'suave']], desde: 'de' }, 'rep', { rep: 2.2 }]
      };
    })();
    /* con agarre supino: de pie, con una botella en cada mano y las palmas hacia delante; lleva la cadera atrás e inclina el tronco con
       la espalda recta; las sube hacia el tronco con los codos pegados a las costillas; y las baja más despacio de lo que las subió */
    COREO['remo-inclinado-supino-botellas'] = (function () {
      var m = { tipo: 'puno', barra: [1, 0, 0], palma: [0, 0.5, 0.87] }, G = 27;
      var inc = inclinado(58, { m: m }), arriba_ = sobre(inc, { hom: [-1.5, -2.4] }), g = anteTronco(arriba_, 13, 17, G);
      return {
        vista: [-66, -126], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [['botellas']],
        posturas: { de: colgando(sobre(DE_PIE, { m: m }), G, 9), a: colgando(inc, G, 2), b: conAgarre(arriba_, g, [0.25, 1, -0.5]) },
        inicio: 'a', encuadra: ['de'],
        rep: [['b', 1.1, 'empuje'], ['b', 0.35], ['a', 2.2, 'freno'], ['a', 0.45]],
        pasos: ['de', { sec: [['a', 1.6, 'suave']], desde: 'de' }, 'rep', { rep: 1.45 }]
      };
    })();
    /* a una pierna: con una botella en cada mano, se apoya sobre una sola pierna (el otro pie se despega un poco); se inclina hacia delante
       y eleva la otra pierna estirada hacia atrás hasta que el cuerpo forma una línea, con la rodilla de apoyo un poco doblada y los
       brazos colgando; dobla los codos y sube las botellas hacia el pecho juntando los omóplatos, y las baja despacio; y vuelve a apoyar
       la pierna levantada y lo repite con la otra (la cámara pasa por delante al otro lado: dosLados).
       Escrito con el apoyo en la pierna izquierda, como el peso muerto a una pierna (7a-isquiotibiales.js): la derecha va atrás, recta y
       en línea con el tronco; el primer lado es lo reflejado (el apoyo, en la derecha, que es la que ve la cámara) */
    COREO['remo-inclinado-una-pierna-botellas'] = (function () {
      var APOYO = { suelo: [9, 0], abre: 4, polo: [0.05, 0.1, 1] }, T2 = ['ti', 'td'], KI = ['ti'], KD = ['td'], ANG = 76, I = {}, P = {}, n;
      var dePie = { pel: [0, PIE - 2, 0], pi: APOYO, pd: reflejo(APOYO), m: CARA_B };
      var despegado = { pel: [3, PIE - 2.5, -1.5], giro: [0, 7, 0], cab: [-2, 0, 0], pi: APOYO, pd: { a: [-9, D.tobillo + 6, -17], polo: [0, 0.1, 1] }, td: { punta: [0, -0.24, 0.971], arriba: [0, 0.971, 0.24] }, m: CARA_B };
      var k = Math.sin(ANG * RAD), g = ANG * RAD;
      var enUna = sobre({ pel: [3, PIE - 3 - 3.5 * k, -15 * k], giro: [0, ANG, 0], cab: [-ANG * 0.3, 0, 0], pi: APOYO, m: CARA_B }, {}), c = resolver(enUna).d.cad;
      enUna = sobre(enUna, { pd: { a: mas(c, por([0, -Math.cos(g), -Math.sin(g)], 77.8)), polo: [0, -Math.sin(g), Math.cos(g)] }, td: { tob: 24 } });
      var arriba_ = sobre(enUna, { hom: [-0.5, -2.4] });
      I.de = colgando(dePie, 25, 2); I.m = colgando(despegado, 25, 2); I.a = colgando(enUna, 23, 0);
      I.b = conAgarre(arriba_, anteTronco(arriba_, 31, 9, 23.5), [0.6, 1, -0.2]);
      P.de = I.de; P.dv = I.de;
      for (n in I) if (n !== 'de') { P[n] = refleja(I[n]); P[n + '2'] = I[n]; }
      P.mv = P.m;                              /* la misma, con otro nombre: la del cambio de pierna (la cámara ya va de camino) */
      return dosLados({
        vista: [[-64, 12], [-116, 14]], rastro: 'manos', esfuerzo: [0], clavos: T2, clavosEn: { m: KD, a: KD, b: KD, m2: KI, a2: KI, b2: KI },
        material: [['botellas']],
        posturas: P, inicio: 'a', encuadra: ['de', 'a'],
        rep: [['b', 1.1, 'empuje', KD], ['b', 0.4, null, KD], ['a', 1.9, 'freno', KD], ['a', 0.4, null, KD]],
        pasos: [{ sec: [['m', 0.9, 'suave', KD]], desde: 'de' }, { sec: [['a', 1.6, 'suave', KD]], desde: 'm' }, 'rep',
                { sec: [['a', 0.6, 'suave', KD], ['mv', 1.3, 'suave', KD], ['dv', 0.5, 'suave', KD], ['dv', 0.2, null, T2], ['m2', 0.5, 'suave', KI], ['a2', 1.5, 'suave', KI], ['a2', 0.2, null, KI],
                        ['b2', 1.1, 'empuje', KI], ['b2', 0.4, null, KI], ['a2', 1.9, 'freno', KI]], desde: 'a', dura: 8.6 }]
      }, 'a', 'a2', { por: [0, 180] });
    })();
    /* ── (bloque 23) los remos a una mano, apoyado en algo: de un brazo y después del otro ──
       (Jerome: «tienen que hacerlo de un lado y después del otro», y «cuando cambia de lado, cambia la cámara».) Todos igual: tira una vez
       de un lado; se endereza, junta los pies y se pasa la botella a la otra mano por delante, a la vista (t); cambia el apoyo y tira del
       otro lado, que es el primero en un espejo. La cámara pasa al otro costado: en la vista de entrada, de perfil, por delante de él; en
       «Girar», que lo ve por detrás, por detrás, que es su camino corto (dosLados, por: [0, 180]). El segundo lado se ve como se veía
       el primero. El último paso dura lo que eso tarda (dura) */
    var T2B = ['ti', 'td'], SOLO_D = ['td'], SOLO_I = ['ti'], PIE_PLANO = { punta: [0, -0.1, 0.995], arriba: [0, 0.995, 0.1] }, PALMA_DENTRO = { tipo: 'puno', palma: [-1, 0, 0] };
    /* las dos manos, juntas ante el vientre, una frente a otra (a 9 cm): la botella pasa de una a otra */
    function manosJuntas(Q, baja, ade) { var q = resolver(Q).i.hom; return conAgarre(conAgarre(Q, [4.5, q[1] - baja, q[2] + ade], [0.9, -1, 0], 'bi'), [-4.5, q[1] - baja, q[2] + ade], [-0.9, -1, 0], 'bd'); }
    /* y de camino: cada una a «x» del centro */
    function manosDeCamino(Q, x, baja, ade) { var q = resolver(Q).i.hom; return conAgarre(conAgarre(Q, [x, q[1] - baja, q[2] + ade], [1, -0.6, -0.3], 'bi'), [-x, q[1] - baja, q[2] + ade], [-1, -0.6, -0.3], 'bd'); }
    /* el brazo de la botella, colgando a plomo del hombro (izquierdo) */
    function aPlomo(Q, dz) { var q = resolver(Q).i.hom; return estirado(Q, [q[0] + 2, q[1] - 100, q[2] + (dz || 0)], 'bi', 0.3, [1, 0.2, -0.6]); }
    /* (nota 129) la misma postura, con las dos manos dichas en el mundo tal como salen (su palma y el eje de su agarre). De una postura en que
       la mano dice su barra a otra que solo decía la palma, la mezcla se quedaba con la barra todo el tramo y, al llegar, la mano giraba de
       golpe (hasta 91° en un cuadro, que el freno repartía en cuatro o cinco); dichas las dos, va de una a otra. «solo»: 'mi' o 'md',
       si es una sola mano la que hay que decir así */
    function manosDichas(P, solo) {
      var E = resolver(P), R = {}, k;
      for (k in P) if (k !== 'm') R[k] = P[k];
      [['mi', 'i'], ['md', 'd']].forEach(function (q) {
        var m = P[q[0]] || P.m || {};
        R[q[0]] = solo && solo !== q[0] ? m : { tipo: m.tipo || 'suelta', barra: E[q[1]].mano.eje, palma: E[q[1]].mano.palma };
      });
      return R;
    }

    /* (nota 165) el cambio de mano, sin que ninguna gire de golpe: «em», las dos manos de camino a juntarse (la izquierda lleva la
       botella; la derecha viene de estar apoyada); «t», juntas. De la mano que dice su barra (la de la botella) a la que solo decía la
       palma, la mezcla se queda con la barra todo el tramo y la mano giraba de golpe al llegar o al salir (de 31° a 41° en un cuadro,
       dos veces en cada uno de estos remos). La mano que lleva la botella va dicha en el mundo tal como sale (manosDichas) de camino y
       al juntarlas, donde también lo va la que la recibe. Y esa, que de camino solo dice su palma, la dice ya como la dejará la barra
       de «t»: de través a esa barra y a su antebrazo. Devuelve [em, t] */
    function cambioSinGolpe(em, t) {
      var T_ = manosDichas(t), Ee = resolver(em), p = unidad(cruz(resolver(T_).d.mano.eje, Ee.d.lw));
      return [sobre(manosDichas(em, 'mi'), { md: { tipo: 'puno', palma: punto(p, Ee.d.mano.palma) < 0 ? por(p, -1) : p } }), T_];
    }

    /* en la pared: de pie ante ella, con un pie adelantado y esa rodilla flexionada, la otra pierna estirada atrás y la espalda recta, y
       una mano apoyada en la pared (la del lado del pie de delante: la ficha no lo dice; la de la mesa, sí); en la otra mano, la botella,
       con la palma hacia dentro y el brazo estirado hacia abajo; la lleva hacia la axila con el codo hacia atrás, y vuelve a estirar.
       La pared solo se pinta vista de cara (soloDeCara): cuando la cámara pasa por delante, no se cruza */
    COREO['remo-botella-apoyo-pared'] = (function () {
      var ZP = 78.5, K3 = ['ti', 'td', 'md'], K3B = ['ti', 'td', 'mi'];
      var pieD = { suelo: [-10, 26], abre: 4 }, zancada = { pd: pieD, pi: { suelo: [10, -40], abre: 6, polo: [0, 0, 1] } };
      var J = { pel: [0, PIE - 0.4, 25], pd: pieD, pi: { suelo: [10, 26], abre: 4 }, m: PALMA_DENTRO };
      var M = { pel: [0, PIE - 4, 12], giro: [0, 12, 0], pd: pieD, pi: { a: [10, 13, -8], polo: [0.1, 0, 1] }, ti: PIE_PLANO, m: PALMA_DENTRO };
      var S = sobre(zancada, { pel: [0, 74, 0], giro: [0, 38, 0], cab: [-14, 0, 0], mi: CARA_B, bd: { a: [-17, 109, ZP - ALTO_MUN], polo: [-0.6, -1, -0.3] }, md: PLANA_PARED });
      /* (la mano que va a ir a la pared dice su palma ya mientras cuelga, hacia dentro: si no la dice, de colgar a tenderse hacia la pared la
         mezcla se queda todo el tramo con la de llegada, y la mano giraba un cuarto de vuelta de golpe al salir) */
      var Sb = sobre(S, { hom: { i: [0, -2.2], d: [0, 0] } }), hS = resolver(S).i.hom, SUELTO_D = { bd: aLosLados(10), md: { tipo: 'suelta', palma: [1, 0, 0] } };
      var a = aPlomo(S), b = conAgarre(Sb, anteTronco(Sb, 33, 6, 24), [0.35, 1, -1], 'bi');
      var em = manosDeCamino(M, 15, 38, 22), t = manosJuntas(J, 23, 27);
      return dosLados({
        vista: [[95, 8], [136, 12]], rastro: 'mi', rastroB: 'md', clavos: T2B, aguanta: ['b', 'b2'],
        material: [['pared', { z: ZP, normal: [0, 0, -1], ancho: 130, soloDeCara: true }], ['botellas', { lado: 'i', cambia: { d: ['t', 'em2', 'a2', 'b2'] } }]],
        posturas: {
          /* (al dar el paso atrás ya lleva la mano hacia la pared: llega de frente, sin pasarse) */
          j: aPlomo(sobre(J, SUELTO_D)), jm: aPlomo(sobre(M, { bd: { a: [-17, 107, ZP - ALTO_MUN - 13], polo: [-0.6, -1, -0.3] }, md: PLANA_PARED })),
          s: sobre(S, { bi: { a: [hS[0] + 4, hS[1] - 45, hS[2] - 12], polo: [1, 0.2, -0.6] } }), a: a, b: b,
          em: em, t: t, em2: refleja(em), a2: refleja(a), b2: refleja(b)
        },
        inicio: 'a', encuadra: ['j', 'a'],
        /* (en el cambio, la mano que deja la pared y la que va a ella, clavadas a su camino: van derechas y no se meten en la pared) */
        pasos: [{ sec: [['jm', 0.7, 'entra', SOLO_D], ['s', 1.0, 'sale', ['td', 'md']]], desde: 'j' }, { sec: [['a', 0.9, 'suave', K3]], desde: 's' },
                { sec: [['b', 1.1, 'empuje', K3], ['b', 0.4, null, K3], ['a', 1.7, 'freno', K3], ['a', 0.3, null, K3],
                        ['em', 0.9, 'entra', ['td', 'md']], ['t', 0.6, 'sale', SOLO_D], ['t', 0.3, null, T2B], ['em2', 0.7, 'entra', SOLO_I], ['a2', 0.9, 'sale', ['ti', 'mi']], ['a2', 0.2, null, K3B],
                        ['b2', 1.1, 'empuje', K3B], ['b2', 0.4, null, K3B], ['a2', 1.7, 'freno', K3B]], desde: 'a', dura: 10.7 }]
      }, 'a', 'em2', { por: [0, 180] });         /* la cámara llega al otro costado antes de que la mano llegue a la pared: cuando la toca, la pared ya se ve */
    })();

    /* en una mesa: de pie ante ella (su borde, a 45 cm de los tobillos), se apoya con una mano en el tablero (a 73 cm: para llegar con el
       brazo estirado se inclina 33°, con la cadera 3 cm por delante de los tobillos) y deja colgar el otro brazo, con la botella;
       adelanta el pie del lado del apoyo (17 cm) e inclina el tronco (36°) doblando esa rodilla, con la mano algo más adentro del
       tablero; dobla el codo y lo lleva hacia atrás, por detrás de la espalda, juntando los omóplatos; vuelve despacio y cambia de lado.
       (nota 165) La mesa estaba 11 cm más cerca (a 34) y, ya inclinado, la pelvis 6 cm más adelante: el hombro quedaba encima del canto
       del tablero y el brazo que cuelga lo atravesaba (el antebrazo, 5,2 cm; la botella, 5,3, y la mano al bajar a su sitio, 3,7).
       Ahora cuelga por delante del canto, a 15 cm de él: la botella, que mide 25 y va de delante atrás, no llega al faldón. Y al
       enderezarse para cambiar de mano ese brazo sube a su lado, con el codo algo doblado (em), antes de llevar la botella al centro:
       no pasa por el tablero */
    COREO['remo-una-mano-de-pie-apoyado-mesa'] = (function () {
      var ZM = 45, Y_M = 73 + ALTO_MUN, K3 = ['ti', 'td', 'md'], K3B = ['ti', 'td', 'mi'];
      var pieI = { suelo: [10, 0], abre: 6 }, juntos = { pi: pieI, pd: { suelo: [-10, 0], abre: 6 } }, CODO_AP = [-0.7, 0.1, -1];
      var J = sobre(juntos, { pel: [0, PIE - 0.4, 0], m: PALMA_DENTRO });
      var S = sobre(juntos, { pel: [0, PIE - 1, 3], giro: [0, 33, 0], cab: [-11, 0, 0], mi: CARA_B, bd: { a: [-17, Y_M, ZM + 2.5], polo: CODO_AP }, md: EN_SUELO });
      var A = { pel: [0, 82, 4], giro: [0, 36, 0], cab: [-13, 0, 0], pi: pieI, pd: { suelo: [-10, 17], abre: 4 }, mi: CARA_B, bd: { a: [-17, Y_M, ZM + 5], polo: CODO_AP }, md: EN_SUELO };
      /* el paso: el pie derecho, a medio camino y a 5 cm del suelo */
      var M = { pel: [0, PIE - 2.5, 2], giro: [0, 14, 0], pi: pieI, pd: { a: [-10, 13, 9], polo: [-0.1, 0, 1] }, td: PIE_PLANO, m: PALMA_DENTRO };
      var Ab = sobre(A, { hom: { i: [0, -2.5], d: [0, 0] } });
      var a = aPlomo(A), b = conAgarre(Ab, anteTronco(Ab, 22, 3, 24), [0.3, 1, -1], 'bi');
      var hM = resolver(M).i.hom, emQ = conAgarre(manosDeCamino(M, 15, 36, 20), [hM[0] + 1, hM[1] - 45, hM[2] + 4.5], [1, -0.2, -0.6], 'bi');
      var CM = cambioSinGolpe(emQ, manosJuntas(J, 23, 24)), em = CM[0], t = CM[1];
      return dosLados({
        vista: [[84, 10], [130, 14]], rastro: 'mi', rastroB: 'md', clavos: T2B, aguanta: ['b', 'b2'],
        material: [['mesa', { en: [0, ZM + 23] }], ['botellas', { lado: 'i', cambia: { d: ['t', 'em2', 'a2', 'b2'] } }]],
        posturas: {
          s: aPlomo(S), sm: aPlomo(sobre(M, { giro: [0, 34.5, 0], pel: [0, 83.5, 3.5], cab: [-12, 0, 0], mi: CARA_B, bd: { a: [-17, Y_M, ZM + 3.7], polo: CODO_AP }, md: EN_SUELO })),
          a: a, b: b, em: em, t: t, em2: refleja(em), a2: refleja(a), b2: refleja(b)
        },
        inicio: 'a', encuadra: ['s', 'a', 't'],
        pasos: ['s', { sec: [['sm', 0.6, 'entra', ['ti', 'md']], ['a', 0.8, 'sale', ['ti', 'md']]], desde: 's' },
                { sec: [['b', 1.2, 'empuje', K3], ['b', 0.6, null, K3]], desde: 'a' },
                { sec: [['a', 1.9, 'freno', K3], ['a', 0.3, null, K3],
                        ['em', 1.0, 'entra', ['ti', 'md']], ['t', 0.65, 'sale', SOLO_I], ['t', 0.3, null, T2B], ['em2', 0.65, 'entra', SOLO_D], ['a2', 1.1, 'sale', ['td', 'mi']], ['a2', 0.2, null, K3B],
                        ['b2', 1.2, 'empuje', K3B], ['b2', 0.6, null, K3B], ['a2', 1.9, 'freno', K3B]], desde: 'b', dura: 10.1 }]
      }, 'a', 'a2', { por: [0, 180] });
    })();

    /* en el banco del parque, con una garrafa: junto al banco (de cara a su asiento), con los pies a la anchura de la cadera, apoya una mano
       en el asiento; coge con la otra la garrafa, que espera en el suelo, y mantiene el cuerpo en una línea diagonal, con los hombros algo
       más altos que la cadera; con el brazo bien pegado al cuerpo, tira del codo hacia arriba; baja despacio y cambia de lado (se
       endereza, se pasa la garrafa por delante y apoya la otra mano).
       La garrafa es la pequeña, de dos litros: con una mano en el asiento (a 44 cm) los hombros quedan a 90, y la de cinco litros, que
       cuelga 35,6 cm del puño, no cabe entre la mano y el suelo. Para cogerla del suelo dobla más las rodillas (g) */
    COREO['remo-una-mano-garrafa-banco-parque-de-pie'] = (function () {
      var ZB = 53, Y_A = 44 + ALTO_MUN, K3 = ['ti', 'td', 'md'], K3B = ['ti', 'td', 'mi'], EN_REPOSO = [21, 0, 24], F_ASA = 23;      /* el asa, a 23 cm de su base */
      var pies = { p: { suelo: [10.5, 0], abre: 5 } }, CODO_AP = [-0.7, 0.3, -1];
      var en = function (y, z, g, cab, extra) { return sobre(pies, sobre({ pel: [0, y, z], giro: [0, g, 0], cab: [cab, 0, 0], mi: CARA_B, bd: { a: [-17, Y_A, ZB - 20 + 6], polo: CODO_AP }, md: EN_SUELO }, extra || {})); };
      var S = en(80, -18, 76, -30), G = en(74, -18, 80, -26), Sb = sobre(S, { hom: { i: [0, -2.4], d: [0, 0] } }), hS = resolver(S).i.hom;
      var J = sobre(pies, { pel: [0, PIE - 0.4, 0], m: PALMA_DENTRO }), M = sobre(pies, { pel: [0, 84, -9], giro: [0, 32, 0], cab: [-10, 0, 0], m: PALMA_DENTRO });
      var a = aPlomo(S), g = conAgarre(G, [EN_REPOSO[0], F_ASA, EN_REPOSO[2]], [1, 0.2, -0.6], 'bi');
      var b = conAgarre(Sb, anteTronco(Sb, 17, 1, 26), [0.3, 1, -0.5], 'bi');
      /* (nota 165) al enderezarse para cambiar de mano, el brazo de la garrafa sigue colgando, a plomo de su hombro (em), y la sube ya
         erguido, por delante del banco. Antes iba derecho de donde colgaba a delante del pecho, y de camino la mano y la garrafa
         atravesaban el canto del asiento (3,5 y 7,4 cm) */
      var CM = cambioSinGolpe(aPlomo(manosDeCamino(M, 15, 40, 20), 6), manosJuntas(J, 23, 26)), em = CM[0], t = CM[1];
      return dosLados({
        vista: [[84, 10], [130, 14]], rastro: 'mi', rastroB: 'md', clavos: T2B, aguanta: ['b', 'b2'],
        material: [bancoParque(false, { en: [0, ZB], rumbo: 180 }), ['botellas', { forma: 'garrafita', lado: 'i', reposo: { i: EN_REPOSO }, reposoEn: ['s', 'g'], cambia: { d: ['t', 'em2', 'a2', 'b2'] } }]],
        posturas: {
          s: sobre(S, { bi: { a: [hS[0] + 3, hS[1] - 47, hS[2] - 3], polo: [1, 0.2, -0.6] }, mi: SUELTA }), g: g, gp: g,
          a: a, b: b, em: em, t: t, em2: refleja(em), a2: refleja(a), b2: refleja(b)
        },
        inicio: 'a', encuadra: ['s', 'a', 't'],
        pasos: ['s', { sec: [['g', 1.0, 'suave', K3], ['gp', 0.2, null, K3], ['a', 1.1, 'suave', K3]], desde: 's' },
                { sec: [['b', 1.2, 'empuje', K3], ['b', 0.6, null, K3]], desde: 'a' },
                { sec: [['a', 1.9, 'freno', K3], ['a', 0.3, null, K3],
                        ['em', 0.9, 'entra', K3], ['t', 0.5, 'sale', T2B], ['t', 0.3, null, T2B], ['em2', 0.5, 'entra', T2B], ['a2', 0.9, 'sale', K3B], ['a2', 0.2, null, K3B],
                        ['b2', 1.2, 'empuje', K3B], ['b2', 0.6, null, K3B], ['a2', 1.9, 'freno', K3B]], desde: 'b', dura: 9.7 }]
      }, 'a', 'a2', { por: [0, 180] });
    })();

    /* con la rodilla en una silla: apoya una rodilla en el asiento de una silla firme (que tiene delante, con el respaldo al otro lado) y
       la mano de ese lado en lo alto del respaldo; la otra pierna, estirada en el suelo, junto a la silla; y la botella, en el brazo
       libre, estirado. Con la espalda recta lleva hacia atrás ese codo, cerca del tronco, hasta la altura del hombro; vuelve despacio a
       estirar el brazo; y cambia de lado: baja la rodilla, da un paso de lado mientras se pasa la botella por delante (t), y sube la
       otra. La silla está en el centro (x = 0) y él, corrido 9 cm hacia el lado de la pierna que queda en el suelo: el otro lado es el
       reflejo, sin más. El respaldo está a 88 cm: con la mano en él, el tronco queda a 38° y el codo de ese brazo, bien doblado */
    COREO['remo-botella-rodilla-en-silla'] = (function () {
      var ZS = 40, XP = 9, RAIL = [-10, 89.5, ZS + 21.5], EN_RAIL = { tipo: 'puno', barra: [1, 0, 0], palma: [0, -1, 0] }, EMPEINE = { punta: [0, -0.2, -1], arriba: [0, -1, 0.2] };
      var K3 = ['ti', 'td', 'md'], K3B = ['ti', 'td', 'mi'];
      var pieI = { suelo: [27, ZS - 34], abre: 5, polo: [0.05, 0, 1] }, pieD = { suelo: [-3, ZS - 50], abre: 3 }, pieFuera = { suelo: [-27, ZS - 34], abre: 5 };
      /* de rodillas en el asiento (la rodilla derecha, a 10 cm de su borde; la espinilla, tendida hacia atrás, con el pie fuera) */
      var R = { pel: [XP, 85, ZS - 30], giro: [0, 38, 0], cab: [-14, 0, 0], pi: pieI, pd: { a: [-7, 52.5, ZS - 48], polo: [0, -0.3, 1] }, td: EMPEINE, mi: CARA_B, md: EN_RAIL };
      var conRail = function (Q) { return conAgarre(Q, RAIL, [-0.9, -0.2, -0.6], 'bd'); };
      var A = conRail(R), Ab = conRail(sobre(R, { hom: { i: [0, -2.4], d: [0, 0] } }));
      var a = aPlomo(A), b = conAgarre(Ab, anteTronco(Ab, 21, 3, 24.5), [0.3, 1, -1], 'bi');
      /* de pie junto a la silla, un paso por detrás de donde acabará (el pie izquierdo, ya en su sitio; el derecho, atrás); y con la
         rodilla a medio subir */
      var E = { pel: [XP, PIE - 1.8, ZS - 46], pi: pieI, pd: pieD, m: PALMA_DENTRO };
      /* (a medio subir, la punta del pie mira al suelo: de plano en el suelo a tendido en el asiento sin pasar por clavarla en él) */
      var Km = { pel: [XP, PIE - 0.2, ZS - 33], giro: [0, 14, 0], cab: [-5, 0, 0], pi: pieI, pd: { a: [-5, 58, ZS - 40], polo: [0, 0.2, 1] }, td: { punta: [0, -0.9, -0.44], arriba: [0, -0.44, 0.9] }, m: PALMA_DENTRO };
      /* y antes, con la rodilla ya en alto pero aún sin pasar del borde del asiento: sube primero y avanza después (derecha de un sitio
         al otro, la rodilla cortaba el canto del asiento) */
      var K0 = { pel: [XP, PIE - 1.5, ZS - 46], giro: [0, 6, 0], cab: [-2, 0, 0], pi: pieI, pd: { a: [-4, 33, ZS - 56], polo: [0, 0.3, 1] }, td: { punta: [0, -0.8, 0.6], arriba: [0, 0.6, 0.8] }, m: PALMA_DENTRO };
      /* y con los pies abiertos, uno a cada lado de donde estaba: las manos, juntas ante el vientre */
      var Tt = { pel: [0, PIE - 2, ZS - 34], pi: pieI, pd: pieFuera, m: PALMA_DENTRO };
      var SUELTO_D = { bd: aLosLados(10), md: SUELTA };
      var e = aPlomo(sobre(E, SUELTO_D)), km = aPlomo(sobre(Km, { bd: { a: [-12, 100, ZS + 2], polo: [-0.9, -0.5, -0.4] }, md: EN_RAIL }));
      var k0 = aPlomo(sobre(K0, { bd: { e: 20, z: 30, g: 60, c: 40 }, md: SUELTA })), k0v = manosDichas(manosDeCamino(K0, 16, 34, 22));
      /* (recién soltada del respaldo, la mano va todavía a medio girar, con la palma hacia abajo y hacia dentro: del agarre del respaldo a la
         palma hacia dentro hay un cuarto de vuelta justo, y la mezcla no sabía hacia qué lado darlo) */
      var kv = manosDichas(manosDeCamino(sobre(Km, { md: { tipo: 'puno', palma: [0.7, -0.7, 0] } }), 18, 40, 18)), ev = manosDichas(manosDeCamino(E, 13, 30, 24)), t = manosDichas(manosJuntas(Tt, 23, 26));
      return dosLados({
        vista: [[72, 12], [124, 14]], rastro: 'mi', rastroB: 'md', clavos: T2B, aguanta: ['b', 'b2'],
        material: [['silla', { en: [0, ZS], rumbo: 180 }], ['botellas', { lado: 'i', cambia: { d: ['t', 'ev2', 'k0v2', 'kv2', 'a2', 'b2'] } }]],
        posturas: { e: e, k0: k0, km: km, a: a, b: b, kv: kv, k0v: k0v, ev: ev, t: t, ev2: refleja(ev), k0v2: refleja(k0v), kv2: refleja(kv), a2: refleja(a), b2: refleja(b) },
        inicio: 'a', encuadra: ['e', 'a', 't'],
        pasos: [{ sec: [['k0', 0.5, 'entra', T2B], ['km', 0.45, 'lineal', T2B], ['a', 0.8, 'sale', T2B]], desde: 'e' },
                { sec: [['b', 1.2, 'empuje', K3], ['b', 0.6, null, K3]], desde: 'a' },
                { sec: [['a', 1.9, 'freno', K3], ['a', 0.3, null, K3],
                        ['kv', 0.6, 'entra', T2B], ['k0v', 0.4, 'lineal', T2B], ['ev', 0.45, 'sale', T2B], ['t', 0.6, 'suave', SOLO_I], ['t', 0.3, null, T2B],
                        ['ev2', 0.6, 'suave', SOLO_D], ['k0v2', 0.45, 'entra', T2B], ['kv2', 0.4, 'lineal', T2B], ['a2', 0.7, 'sale', T2B], ['a2', 0.2, null, K3B],
                        ['b2', 1.2, 'empuje', K3B], ['b2', 0.6, null, K3B], ['a2', 1.9, 'freno', K3B]], desde: 'b', dura: 11 }]
      }, 'a', 'a2', { por: [0, 180] });
    })();

    /* Pendlay: la barra, en el suelo; la espalda, paralela al suelo; se agarra, sube al pecho moviendo solo los brazos y vuelve al suelo cada vez */
    COREO['remo-pendlay'] = (function () {
      var m = { tipo: 'puno', barra: [1, 0, 0], palma: [0, -0.2, -1] }, G = 19, ZB = 9, R = 21;
      var inc = { pel: [0, 76.5, ZB - 44.6], giro: [0, 85, 0], cab: [-26, 0, 0], p: { suelo: [11, -2], abre: 7 } };
      var g0 = [G, R, ZB], arriba_ = sobre(inc, { hom: [-1.5, -2.4], m: m });
      return {
        vista: [-66, -126], zoom: 0.88, rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'], reposo: ['i'],
        material: [['barra', { discos: R, reposo: [0, R, ZB] }]],
        posturas: {
          i: sobre(inc, { b: { a: [15, 46, -2], polo: [1, 0.2, -0.6] }, m: { tipo: 'abierta', prono: 90 } }),       /* inclinado, con las manos en las rodillas */
          a: conAgarre(sobre(inc, { hom: [1.5, 0], m: m }), g0, [1, 0.2, -0.5]),
          b: conAgarre(arriba_, anteTronco(arriba_, 37, 16, G), [0.7, 1, -0.3])                                      /* ante el pecho */
        },
        inicio: 'a',
        rep: [['b', 1.0, 'empuje'], ['b', 0.3], ['a', 1.5, 'freno'], ['a', 0.7]],
        pasos: ['i', { sec: [['a', 1.3, 'suave']], desde: 'i' }, 'rep', 'rep']
      };
    })();
    /* la barra T: un extremo, anclado al suelo detrás de él; el otro, con los discos, sube y baja entre las piernas. La mano va
       siempre a la misma distancia del anclaje: el agarre se mueve en un arco */
    function enArco(piv, desde, y) { var r = largo(menos(desde, piv)), dy = y - piv[1]; return [desde[0], y, piv[2] + Math.sqrt(r * r - dy * dy - (desde[0] - piv[0]) * (desde[0] - piv[0]))]; }
    /* hasta dónde sube el agarre (desde «ga», en su arco) antes de que los discos, que van «zd» cm más allá, toquen el pecho */
    function hastaElPecho(P, piv, ga, R, zd, tope) {
      var E = resolver(P), y, H, d, n, alto, rel;
      for (y = ga[1]; y < tope; y += 0.5) {
        H = enArco(piv, ga, y + 0.5); d = unidad(menos(H, piv)); n = unidad(menos([0, 1, 0], por(d, d[1])));
        alto = mas(mas(H, por(d, zd)), por(n, R));                    /* lo más alto del disco */
        rel = aLocal(E.Bt, menos(alto, E.tor));
        if (rel[2] < 13 && rel[1] > -24 && rel[1] < 30) break;        /* a menos de un dedo del pecho */
      }
      return enArco(piv, ga, y);
    }
    var PIV_T = [0, 5, -92], PIES_T = { suelo: [17, 0], abre: 12 };
    /* con el agarre estrecho (las asas, bajo la barra, por detrás de los discos): primero, a un lado y otro de la barra; luego la
       coge, se inclina hasta dejar el pecho paralelo al suelo, y tira hasta donde los discos tocan el pecho */
    COREO['remo-barra-t'] = (function () {
      var R = 12, SOBRA = 20, ZD = SOBRA - 9 + 5.4, m = { tipo: 'puno', barra: [0, 0, 1], palma: [-1, 0, 0] };            /* las palmas, enfrentadas */
      var inc = inclinado(86, { p: PIES_T, m: m }), a = colgando(inc, 7), ga = [0, agarreDe(a)[1], agarreDe(a)[2]];
      var arriba_ = sobre(inc, { hom: [-1.5, -2.6] }), gb = hastaElPecho(arriba_, PIV_T, ga, R, ZD, anteTronco(arriba_, 30, 16.5)[1]);
      var s0 = { p: PIES_T, pel: [0, PIE - 3, -2], b: aLosLados(8), m: SUELTA };
      /* en el suelo, la barra descansa sobre sus discos: para cogerla, baja la cadera */
      var g0 = enArco(PIV_T, ga, R - 1.2), coge = { pel: [0, 62, -31], giro: [0, 80, 0], cab: [-26, 0, 0], p: PIES_T, m: m };
      return {
        vista: [-70, -128], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'], reposo: ['s'],
        material: [['landmine', { pivote: [PIV_T[0], PIV_T[2]], asas: 'v', sobra: SOBRA, discos: R, reposo: g0 }]],
        posturas: { s: s0, g: conAgarre(coge, [7, g0[1], g0[2]], [1, 0.2, -0.5]), a: a, b: conAgarre(arriba_, [7, gb[1], gb[2]], [0.55, 1, -0.4]) },
        inicio: 'a', encuadra: ['s'],
        rep: [['b', 1.1, 'empuje'], ['b', 0.6], ['a', 1.7, 'freno'], ['a', 0.4]],
        pasos: ['s', { sec: [['g', 1.3, 'suave'], ['g', 0.3], ['a', 1.2, 'suave']], desde: 's' }, 'rep']
      };
    })();
    /* con el agarre ancho (el travesaño va en la punta de la barra, por fuera de los discos): el tronco, inclinado sin llegar a
       paralelo; el pecho fuera; y la barra, hacia el ombligo, no más arriba */
    COREO['remo-barra-t-agarre-ancho'] = (function () {
      var G = 26, m = { tipo: 'puno', barra: [1, 0, 0], palma: [0, -0.5, -0.87] };
      var inc = inclinado(58, { p: PIES_T, m: m }), a = colgando(inc, G, 2);
      var fuera = sobre(inc, { col: [-7, 0, 0], hom: [-1, -2.2], cab: [-10, 0, 0] }), a2 = colgando(fuera, G, 2);
      var gb = enArco(PIV_T, [0, agarreDe(a2)[1], agarreDe(a2)[2]], anteTronco(fuera, 11, 16.5)[1]);
      return {
        vista: [-68, -126], zoom: 0.88, rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [['landmine', { pivote: [PIV_T[0], PIV_T[2]], asas: 'ancha', sobra: 5, dentro: 13, discos: 12 }]],
        posturas: { a: a, a2: a2, b: conAgarre(fuera, [G, gb[1], gb[2]], [0.6, 1, -0.4]) },
        inicio: 'a2',
        rep: [['b', 1.1, 'empuje'], ['b', 0.35], ['a2', 1.9, 'freno'], ['a2', 0.45]],
        pasos: ['a', { sec: [['a2', 1.1, 'suave']], desde: 'a' }, 'rep']
      };
    })();
    /* Helms: de pie, el pecho apoyado en el extremo alto de un banco inclinado (con algo blando debajo); los codos van hacia atrás */
    COREO['remo-helms'] = (function () {
      var m = { tipo: 'puno', barra: [0, 0, 1], palma: [-1, 0, 0] }, ANG = 80, G = 23.5;
      var base = { pel: [0, 84, -14], giro: [0, ANG, 0], cab: [-22, 0, 0], p: { suelo: [11, 0], abre: 7 }, m: m };
      var E = resolver(base), apoyo = mas(E.tor, aplicar(E.Bt, [0, 8, 11.5]));          /* el pecho, a la altura de los pezones */
      var a = colgando(base, G), arriba_ = sobre(base, { hom: [-1.5, -2.8] });
      var RESP = 22, alto = apoyo[1] - 3, zc = apoyo[2] - 4 - 24 + 86 * Math.cos(RESP * RAD);    /* el extremo alto del respaldo, bajo el pecho */
      return {
        vista: [68, 128], zoom: 0.92, rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'],      /* la cadera, atrás del todo: que no toque el borde */
        material: [['banco', { en: [0, zc], rumbo: 180, largo: 124, respaldo: RESP, alto: alto - 86 * Math.sin(RESP * RAD) }],
                   ['toalla', { en: [0, alto + 1.2 - 3 * Math.sin(RESP * RAD), apoyo[2] + 3.5], cabeceo: RESP, med: [26, 3, 15] }], ['mancuernas']],
        posturas: { a: a, b: conAgarre(arriba_, anteTronco(arriba_, 16, 13, G), [0.3, 1, -0.5]) },
        rep: [['b', 1.1, 'empuje'], ['b', 0.5], ['a', 1.8, 'freno'], ['a', 0.45]],
        pasos: ['a', 'rep', 'rep']
      };
    })();
    /* renegado: en posición de flexión sobre dos mancuernas; una flexión, y arriba rema un brazo; otra flexión, y el otro */
    COREO['remo-renegado'] = (function () {
      var m = { tipo: 'puno', barra: [0, 0, 1], palma: [-1, 0, 0] }, RM = 6.6, G = 21;
      var ARR = 25.1, ABA = 9;
      var sh = function (ang) { return [14 + 121.5 * Math.sin(ang * RAD), -100 + 121.5 * Math.cos(ang * RAD)]; };      /* el hombro: [y, z] */
      var zm = sh(ARR)[1], g = [G, RM, zm];
      var en = function (ang, extra) { return conAgarre(tabla(ang, sobre({ m: m }, extra || {})), g, [0.75, 0.3, -1]); };
      var a = en(ARR), b = en(ABA, { cab: [-22, 0, 0] });
      /* rema un brazo: el codo, atrás y arriba; la mancuerna, junto al costado (la otra mano y los pies no se mueven) */
      var rema = function (k) {
        var s = k === 'bi' ? 1 : -1, E = resolver(a), q = mas(E.tor, aplicar(E.Bt, [s * 23, 2, 9])), hom = {};
        hom[s > 0 ? 'i' : 'd'] = [-1.5, -2.6]; hom[s > 0 ? 'd' : 'i'] = [0, 0];
        return conAgarre(sobre(a, { hom: hom, cab: [-16, s * 10, 0] }), q, [s * 0.4, 1, -0.5], k);
      };
      var T4 = ['mi', 'md', 'ti', 'td'], SIN_I = ['md', 'ti', 'td'], SIN_D = ['mi', 'ti', 'td'];
      return {
        vista: [62, [124, 22]], picado: 14, rastro: 'pecho', esfuerzo: [2, 4, 10, 12], clavos: T4,
        material: [['mancuernas']],
        posturas: { a: a, b: b, ri: rema('bi'), rd: rema('bd') },
        rep: [['b', 1.1, 'freno'], ['b', 0.15], ['a', 0.9, 'empuje'], ['a', 0.25], ['ri', 0.8, 'empuje', SIN_I], ['ri', 0.4, null, SIN_I], ['a', 0.9, 'freno', SIN_I], ['a', 0.25],
              ['b', 1.1, 'freno'], ['b', 0.15], ['a', 0.9, 'empuje'], ['a', 0.25], ['rd', 0.8, 'empuje', SIN_D], ['rd', 0.4, null, SIN_D], ['a', 0.9, 'freno', SIN_D], ['a', 0.25]],
        pasos: ['a', { sec: [['b', 1.1, 'freno'], ['b', 0.15], ['a', 0.9, 'empuje'], ['a', 0.25], ['ri', 0.8, 'empuje', SIN_I]], desde: 'a' }, { rep: 3.6 }]
      };
    })();
    /* Meadows: junto al extremo de una barra anclada (el anclaje, a su derecha y algo atrás), con el pie izquierdo adelantado; el
       antebrazo izquierdo, en la pierna de delante; la mano derecha coge la punta de la barra, con la palma hacia abajo, y tira
       hacia la cadera de atrás hasta que el codo llega a la altura del tronco. (Se escribe con el brazo izquierdo y se refleja.) */
    COREO['remo-meadows'] = (function () {
      var R = 17, PIV = [128, 5, -78];
      var pies = { pd: { suelo: [-12, 30], abre: 6 }, pi: { suelo: [12, -42], abre: 14 } };
      /* el antebrazo del otro lado, cruzado sobre la rodilla de delante */
      var inc = sobre(pies, { pel: [0, 70, -11], giro: [0, 80, 0], cab: [-26, 0, 0],
        bd: { a: [-3, 39.5, 37], polo: [-1, 0.2, -0.8] }, md: SUELTA });
      var h = resolver(inc).i.hom, ga = [h[0] + 2, 19.2, h[2] + 1], uB = unidad(menos(PIV, ga));
      var m = { tipo: 'puno', barra: uB, palma: [-0.55, 0, -0.83] };
      var a = conAgarre(sobre(inc, { mi: m, hom: { i: [2, 0], d: [0, 0] } }), ga, [1, 0.3, -0.4], 'bi');
      /* arriba: el codo, a la altura del tronco; la punta de la barra ha subido en su arco */
      var arr = sobre(inc, { mi: m, hom: { i: [-2, -2.6], d: [0, 0] } }), r = largo(menos(ga, PIV));
      var yb = 58, hb = Math.sqrt(r * r - (yb - PIV[1]) * (yb - PIV[1])), uH = unidad([ga[0] - PIV[0], 0, ga[2] - PIV[2]]);
      var gb = [PIV[0] + uH[0] * hb, yb, PIV[2] + uH[2] * hb];
      var s0 = sobre(pies, { pel: [0, PIE - 3, -6], b: aLosLados(8), m: SUELTA });
      return {
        vista: [-34, -150], rastro: 'md', esfuerzo: [0], clavos: ['ti', 'td'], reposo: ['s'],
        material: [['landmine', { pivote: [-PIV[0], PIV[2]], a: 'd', sobra: 4, dentro: 15, discos: R, reposo: [-ga[0], ga[1], ga[2]] }]],
        posturas: { s: refleja(s0), a: refleja(a), b: refleja(conAgarre(arr, gb, [0.35, 1, -0.6], 'bi')) },
        inicio: 'a', encuadra: ['s'],
        rep: [['b', 1.1, 'empuje'], ['b', 0.5], ['a', 1.8, 'freno'], ['a', 0.45]],
        pasos: ['s', { sec: [['a', 1.6, 'suave']], desde: 's' }, 'rep', 'rep']
      };
    })();

    /* ── la polea, a una mano ── */
    var PALMA_ABAJO_I = { tipo: 'puno', palma: [-0.5, -0.8, -0.3] }, PALMA_ARRIBA_I = { tipo: 'puno', palma: [-0.5, 0.85, 0.1] }, PALMA_DENTRO_I = { tipo: 'puno', palma: [-1, 0, 0] };
    /* de pie ante la polea baja, a unos 60 cm, con una pierna delante y otra detrás: del brazo estirado y el hombro adelantado, a
       llevar el hombro atrás y doblar el codo, girando la palma hacia arriba */
    COREO['remo-polea-de-pie-una-mano'] = (function () {
      var POLEA = [19, 24, 90];
      var pies = { pd: { suelo: [-12, 30], abre: 6 }, pi: { suelo: [12, -32], abre: 14 } };
      var base = function (inc, giro, extra) { return sobre(pies, sobre({ pel: [0, 80, -3], giro: [0, inc, 0], col: [0, 0, giro], cab: [-inc * 0.5, -giro * 0.5, 0],
        bd: { a: [-21, 78, 2], polo: [-1, -0.2, -0.7] }, md: SUELTA }, extra || {})); };
      var a0 = estirado(base(12, 0, { mi: PALMA_ABAJO_I }), POLEA, 'bi', 3.2, [1, -0.4, -0.5]);
      var a = estirado(base(24, -14, { mi: PALMA_ABAJO_I, hom: { i: [0, 3.2], d: [0, 0] } }), POLEA, 'bi', 0.3, [1, -0.4, -0.5]);
      var Pb = base(10, 10, { mi: PALMA_ARRIBA_I, hom: { i: [-1.5, -2.8], d: [0, 0] } });
      return {
        vista: [72, 126], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [['polea', { en: [POLEA[0], POLEA[2] + 9], alto: POLEA[1], a: 'i', agarre: 'asa', encuadre: 176 }]],
        posturas: { a0: a0, a: a, b: conAgarre(Pb, anteTronco(Pb, 13, 4, 23.5), [0.3, 0.2, -1], 'bi') },
        inicio: 'a', encuadra: ['a0'],
        rep: [['b', 1.2, 'empuje'], ['b', 0.6], ['a', 1.9, 'freno'], ['a', 0.45]],
        pasos: ['a0', { sec: [['a', 1.2, 'suave']], desde: 'a0' }, 'rep', 'rep']
      };
    })();
    /* de pie ante la polea alta, a un metro: la coge a la altura de la cabeza, da un paso atrás con el pie de ese lado y tira del codo
       hacia el tronco, con un ligero giro */
    COREO['remo-polea-alta-una-mano'] = (function () {
      var POLEA = [19, 204, 100];
      var manoD = { bd: { e: 6, z: 80, g: 60, c: 14 }, md: SUELTA };
      var junto = sobre(manoD, { p: { suelo: [10, 0], abre: 6 }, mi: PALMA_ABAJO_I });
      var atras = sobre(manoD, { pel: [0, PIE - 4, -16], giro: [0, 6, 0], pd: { suelo: [-10, 0], abre: 6 }, pi: { suelo: [11, -38], abre: 12 } });
      var Pb = sobre(atras, { col: [0, 0, 12], cab: [0, -6, 0], hom: { i: [-2, -2.8], d: [0, 0] }, mi: PALMA_DENTRO_I });
      var Eb = resolver(Pb);
      return {
        vista: [72, 126], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [['polea', { en: [POLEA[0], POLEA[2] + 9], alto: POLEA[1], a: 'i', agarre: 'asa' }]],
        posturas: {
          a0: estirado(junto, POLEA, 'bi', 2.2, [1, -0.5, -0.2]),
          a: estirado(sobre(atras, { mi: PALMA_ABAJO_I, hom: { i: [2, 2], d: [0, 0] }, col: [0, 0, -6] }), POLEA, 'bi', 1.6, [1, -0.5, -0.2]),
          b: conAgarre(Pb, mas(Eb.i.hom, aplicar(Eb.Bt, [5, -4, 19.5])), [0.4, -1, -0.25], 'bi')        /* el antebrazo, en la línea del cable */
        },
        inicio: 'a', encuadra: ['a0'],
        rep: [['b', 1.2, 'empuje'], ['b', 0.5], ['a', 1.9, 'freno'], ['a', 0.45]],
        pasos: ['a0', { sec: [['a', 1.1, 'suave', ['td']]], desde: 'a0' }, 'rep', 'rep']
      };
    })();
    /* sentado en un banco, de cara a la polea baja, con un asa en una mano: tira hacia el cuerpo, despacio, y vuelve estirando el brazo */
    COREO['remo-polea-baja-una-mano'] = (function () {
      var POLEA = [19, 46, 132];
      var base = function (inc, extra) { return sobre({ pel: [0, 55, 2], giro: [0, inc, 0], cab: [-inc * 0.6, 0, 0], p: { suelo: [13, 43], abre: 6 },
        bd: { a: [-14, 61.5, 24], polo: [-1, -0.2, -0.6] }, md: { tipo: 'abierta', prono: 90 } }, extra || {}); };
      var a = estirado(base(9, { mi: PALMA_DENTRO_I, hom: { i: [0, 3], d: [0, 0] }, col: [0, 0, -8] }), POLEA, 'bi', 0.3, [1, -0.4, -0.5]);
      var Pb = base(-3, { mi: PALMA_DENTRO_I, hom: { i: [-1.5, -2.8], d: [0, 0] }, col: [-3, 0, 6] });
      return {
        vista: [70, 126], rastro: 'mi', esfuerzo: [0], clavos: ['ti', 'td'],
        material: [['banco', { en: [0, -38], largo: 110 }], ['polea', { en: [POLEA[0], POLEA[2] + 9], alto: POLEA[1], a: 'i', agarre: 'asa', encuadre: 150 }]],
        posturas: { a: a, b: conAgarre(Pb, anteTronco(Pb, 14, 3, 23.5), [0.3, 0.1, -1], 'bi') },
        rep: [['b', 1.9, 'suave'], ['b', 0.5], ['a', 2.1, 'freno'], ['a', 0.5]],
        pasos: ['a', 'rep', 'rep', 'nota']
      };
    })();

    /* ── los estiramientos del dorsal: de rodillas ante un banco ──
       Las rodillas, en el suelo (en z = 0), separadas a la anchura de las caderas; los empeines, apoyados atrás. La cadera gira sobre
       las rodillas: va hacia atrás por un arco de 40 cm. */
    var DE_RODILLAS = { p: { a: [10, 7, -37.5], polo: [0.1, -1, 0.6] }, t: { punta: [0, -0.3, -1], arriba: [0, -1, 0.3] } };
    function arrodillado(atras, cabeceo, extra) {
      return sobre(DE_RODILLAS, sobre({ pel: [0, 5.5 + Math.sqrt(1600 - atras * atras), -atras], giro: [0, cabeceo, 0] }, extra || {}));
    }
    var T4R = ['ti', 'td', 'mi', 'md'];
    /* con las manos en el banco y los brazos estirados: la cadera va hacia atrás, la cabeza sigue en línea y los pulgares giran hacia arriba.
       (28-11-2026, Jerome: «arréglalo, no quiero problema escondido») Medido con la cuenta del dibujo (herramientas de la nota 77,
       manos_banco.js), las manos se metían en el asiento más de lo que se dijo en la nota 69: al ir a apoyarse iban derechas desde los
       costados y atravesaban el canto del banco (14 cm dentro), y apoyadas seguían la línea del antebrazo, que baja hacia el banco: los
       dedos, hasta 10 cm dentro del cojín (no se veía: la mano se pinta encima del banco). Ahora: van al banco por arriba (s: pasan
       por encima del canto, ya planas, y se posan); apoyadas, la palma y los dedos se dicen en el mundo (planas sobre la tapa; después,
       de canto, con los pulgares arriba), haga lo que haga el antebrazo; y de canto la muñeca sube a su altura (ALTO_CANTO), pasando
       por una postura a medio girar (g) algo más alta: en línea recta, a mitad de giro el canto del meñique se hundía 1,2 cm */
    COREO['estiramiento-dorsal-rodillas-banco'] = (function () {
      var TAPA = 44, X = 19, ZM = 80, CODO = [0.6, -1, -0.2];
      var plana = EN_SUELO, canto = apoyada([0, 0, 1], [-1, 0, 0]);
      var porArriba = { a: [X, TAPA + 16, ZM - 30.5], polo: CODO }, enBanco = { a: [X, TAPA + ALTO_MUN, ZM], polo: CODO }, deCanto = { a: [X, TAPA + ALTO_CANTO, ZM], polo: CODO };
      var aMedias = { a: [X, TAPA + 4.7, ZM], polo: CODO }, medioGiro = apoyada([0, 0, 1], [-0.707, -0.707, 0]);
      return {
        vista: [74, [40, 22]], isometrico: 'e', clavos: T4R, clavosEn: { k: ['ti', 'td'] },      /* de rodillas, antes de apoyarlas, las manos cuelgan sueltas */
        material: [['banco', { rumbo: 90, en: [0, ZM + 6], largo: 110 }]],
        posturas: {
          k: arrodillado(0, 0, { b: aLosLados(8), m: SUELTA }),
          s: arrodillado(0, 30, { cab: [-10, 0, 0], b: porArriba, m: plana }),
          h: arrodillado(0, 55, { cab: [-18, 0, 0], b: enBanco, m: plana }),
          g: arrodillado(8, 63.3, { cab: [-15, 0, 0], hom: [1.5, 0], b: aMedias, m: medioGiro }),
          e: arrodillado(16, 78, { cab: [-13, 0, 0], hom: [3, 0], b: deCanto, m: canto })
        },
        inicio: 'k', encuadra: ['h', 'e'],
        pasos: ['k', { sec: [['s', 1.0, 'entra'], ['h', 0.8, 'sale']], desde: 'k' }, { sec: [['g', 1.15, 'entra'], ['e', 1.15, 'sale']], desde: 'h' }, 'e']
      };
    })();
    /* con los codos en el banco (en su borde: la cabeza queda por encima del asiento), las palmas juntas y las manos hacia arriba: el
       pecho baja hacia el suelo y las manos van hacia los hombros, sin mover los codos */
    COREO['estiramiento-dorsal-codos-banco'] = (function () {
      var juntas = { tipo: 'plana', palma: [-1, 0, 0] }, CODO = [15, 48.5, 68.6];
      return {
        vista: [74, [40, 24]], isometrico: 'e', clavos: ['ti', 'td'],
        material: [['banco', { rumbo: 90, en: [0, CODO[2] + 10], largo: 110 }]],
        posturas: {
          k: arrodillado(0, 0, { b: aLosLados(8), m: SUELTA }),
          c: arrodillado(1.25, 78, { cab: [-14, 0, 0], hom: [1.5, 0], b: { a: [4.6, 70, 67.5], polo: [0.2, -0.7, 0.7] }, m: juntas }),
          e: arrodillado(3, 86, { cab: [-22, 0, 0], hom: [1.5, 0], b: { a: [5, 58.5, 49.2], polo: [0.13, -0.2, 1] }, m: juntas })
        },
        inicio: 'k', encuadra: ['c', 'e'],
        pasos: ['k', { sec: [['c', 1.9, 'suave']], desde: 'k' }, { sec: [['e', 2.2, 'suave']], desde: 'c' }, 'e']
      };
    })();

    /* ══════════════════════════════ CON MOCHILA O CON BOLSAS DE LA COMPRA (bloque 25, nota 165) ══════════════════════════════ */
    /* el remo inclinado con dos bolsas de la compra, con el mismo peso: una en cada mano; lleva la cadera atrás e inclina el tronco
       (58°, como con las garrafas) con la espalda recta y el abdomen firme: las bolsas cuelgan a plomo de los puños, a un palmo del
       suelo; dobla los codos y las sube hacia el pecho, con los codos pegados al cuerpo y juntando los omóplatos; y las baja despacio.
       Los codos van hacia atrás, por detrás de la espalda, y no hacia los lados (medido: el brazo, a menos de 1 cm del costado; con el
       codo hacia fuera quedaba a 12). Los puños suben por fuera de los muslos, a 27,5 cm del eje: más adentro, la bolsa los roza */
    COREO['remo-inclinado-bolsas'] = (function () {
      var pies = { suelo: [12, 0], abre: 7 }, inc = inclinado(58, { p: pies, m: CARA_B }), arriba_ = sobre(inc, { hom: [-1.5, -2.4] });
      return {
        vista: [-62, -124], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td'], material: [['bolsas']],
        posturas: {
          de: sobre(DE_PIE, { p: pies, b: { e: 10, z: 90, g: 90, c: 4 }, m: CARA_B }),
          a: colgando(inc, 26.5, 0),
          b: conAgarre(arriba_, anteTronco(arriba_, 27, 7, 27.5), [-0.3, 0.82, -0.57])
        },
        inicio: 'a', encuadra: ['de'],
        rep: [['b', 1.7, 'empuje'], ['b', 0.4], ['a', 2.0, 'freno'], ['a', 0.4]],
        pasos: ['de', { sec: [['a', 1.7, 'suave']], desde: 'de' }, 'rep', { rep: 2.1 }]
      };
    })();

    /* el remo inclinado con la mochila: en el suelo, delante de él, cargada solo con lo que pueda levantar con comodidad, y cogida con
       las dos manos por los lados (una palma en cada extremo, atravesada: 50-material.js, «lados» y «conLasManos»; la fuente, ACE,
       dice cogerla «laterally»); inclina el tronco desde la cadera (58°, como los remos con barra, con garrafas y con bolsas), con el
       abdomen firme, la espalda recta y las rodillas un poco dobladas; tira de ella hacia el ombligo con los codos pegados a los
       costados (van hacia atrás: el brazo, a 3,5 cm del costado); y la baja con control hasta la altura de las espinillas.
       La mochila va con las manos: abajo cuelga de canto, por delante de las rodillas (su centro, 3 cm por debajo de ellas, y su borde,
       a media espinilla: con los brazos casi estirados no baja más sin tender más el tronco); arriba queda de plano sobre los muslos y
       contra el vientre, a la altura del ombligo (su centro, 15,6 cm por encima de las caderas): más abajo no cabe entre el tronco y
       los muslos (mide 28 × 14 cm de canto). Con el tronco más tendido bajaría más, pero arriba quedaría a la altura del pecho.
       (nota 169) LAS MANOS VAN CLAVADAS: suben y bajan por la recta que va de abajo a arriba, sin posturas de paso. En la nota 165 la
       recta se hacía con una postura a seis décimas del camino («m»), y en ella se juntaban dos arcos del brazo: la mano hacía un
       codo (su camino giraba 18° de un cuadro al siguiente, yendo a 45 cm/s; ahora, 0,9°: herramientas/camino_mano.js). Sueltas del
       todo, las manos se arrimaban 4 cm a las piernas a media subida y la mochila se metía 2,2 cm en los muslos.
       Clavada la mano, el codo sale de donde lo deje el brazo: abajo el brazo cuelga a 1 cm de estirarse del todo (el codo, doblado
       23°) y con el codo ya hacia atrás, hacia donde se va a doblar. Estirado del todo (0,3 cm, como «colgando») el codo daba un
       latigazo al llegar abajo (37 cm/s de un cuadro al siguiente; con 1 cm, 4); y con el codo de «colgando», que mira hacia fuera,
       los codos se abrían a media bajada (6,4 cm de aire con el costado; ahora, lo más, 3,7, y eso al levantarla del suelo) */
    COREO['remo-inclinado-mochila'] = (function () {
      var pies = { suelo: [12, 0], abre: 7 }, GX = 19 + 2, PALMAS = { tipo: 'suelta', palma: [-1, 0, 0] }, OM = { a: 'manos', agarre: 'lados', conLasManos: true };
      var inc = inclinado(58, { p: pies, m: PALMAS }), arriba_ = sobre(inc, { hom: [-1.5, -2.4] });
      /* para cogerla del suelo: la cadera baja y va atrás y el tronco queda casi tendido (80°): la mochila, de canto en el suelo */
      var cogida = function (y) { return colgando({ pel: [0, y, -30], giro: [0, 80, 0], cab: [-40, 0, 0], p: sobre(pies, { polo: [0.25, 0.1, 1] }), m: PALMAS }, GX, 9); };
      var sue = cogida(busca(function (y) { return agarreDe(cogida(y))[1]; }, 15.9, 50, 80)), CODO_ATRAS = [0.06, 0.85, -0.53];
      var a0_ = sobre(inc, { hom: [0, 2.5] }), ha_ = resolver(a0_).i.hom, a = estirado(a0_, [GX, ha_[1] - BRAZO, ha_[2] + 4], 'b', 1, CODO_ATRAS), b = conAgarre(arriba_, anteTronco(arriba_, 17, 24.5, GX), CODO_ATRAS);
      var T_S = 1.3, T_B = 1.9;
      return {
        vista: [-62, -124], rastro: 'manos', esfuerzo: [0], clavos: ['ti', 'td', 'mi', 'md'], material: [['mochila', OM]],
        posturas: { sue: sue, a: a, b: b },
        inicio: 'a', encuadra: ['sue', 'a'],
        rep: [['b', T_S, 'empuje'], ['b', 0.4], ['a', T_B, 'freno'], ['a', 0.45]],
        pasos: ['sue', { sec: [['a', 1.7, 'suave']], desde: 'sue' }, { sec: [['b', T_S, 'empuje']], desde: 'a' }, { rep: 1.7 }]
      };
    })();

    /* el remo a una mano con una bolsa, apoyado en la mesa: de pie, se inclina y apoya una mano en una mesa firme; con la otra sujeta
       una bolsa con objetos dentro, con el brazo colgando, estirado y relajado; dobla el codo llevándolo por detrás de la espalda y
       junta los omóplatos; y vuelve a bajar la bolsa despacio y con control. Después, el otro lado (la ficha no lo dice; un lado
       solo no se queda sin hacer: Jerome, 22-12-2026), y la cámara cambia con él. Es el remo a una mano de pie, apoyado en una mesa,
       del bloque 23: sus posturas, sus tiempos y su cambio de mano, con la bolsa en vez de la botella */
    COREO['remo-una-mano-bolsa-mesa'] = (function () {
      var S = COREO['remo-una-mano-de-pie-apoyado-mesa'], R = {}, k;
      for (k in S) R[k] = S[k];
      R.material = [S.material[0], ['bolsas', { lado: 'i', cambia: S.material[1][1].cambia, dentro: ['lata', 'botella'] }]];
      R.pasos = [{ sec: [['s', 0.5]].concat(S.pasos[1].sec), desde: 's' }, 'a', S.pasos[2], S.pasos[3]];
      /* la bolsa es más ancha que la botella (26 cm, de delante atrás): de pie y a medio paso el brazo cuelga 4 cm más afuera que con
         ella (a plomo del hombro, la bolsa rozaba el muslo), y ya inclinado, 4. Al enderezarse para cambiar de mano la sube a su lado,
         con el codo doblado y apartada del muslo (em), y de ahí la lleva al centro; colgando como la botella se metía en el muslo y en
         la rodilla (5 cm) */
      R.posturas = {};
      for (k in S.posturas) R.posturas[k] = S.posturas[k];
      var cuelga = function (n, dx, dz) { var q = resolver(S.posturas[n]).i.hom; return estirado(S.posturas[n], [q[0] + dx, q[1] - 100, q[2] + dz], 'bi', 0.3, [1, 0.2, -0.6]); };
      R.posturas.s = cuelga('s', 7, 4); R.posturas.sm = cuelga('sm', 7, 4); R.posturas.a = cuelga('a', 10, 0);
      var he = resolver(S.posturas.em).i.hom;
      R.posturas.em = conAgarre(S.posturas.em, [he[0] + 10, he[1] - 30, he[2] + 10], [1, -0.3, -0.6], 'bi');
      /* y arriba, el puño queda 4,8 cm más afuera: la bolsa cuelga junto al muslo sin meterse en él */
      R.posturas.b = conAgarre(S.posturas.b, mas(agarreDe(S.posturas.b, 'i'), [4.8, 0, 0]), [0.3, 1, -1], 'bi');
      ['em', 'a', 'b'].forEach(function (n) { R.posturas[n + '2'] = refleja(R.posturas[n]); });
      return R;
    })();

    /* el remo a una mano con la mochila, apoyado en el banco del parque: una rodilla y la mano del mismo lado, en el asiento (el banco,
       a lo largo, a su izquierda: se pone como en un banco de gimnasio); con la espalda plana y la cabeza alineada con la columna,
       sujeta la mochila con la otra mano y deja ese brazo estirado hacia el suelo; tira de ella hacia arriba doblando el codo y
       llevando el brazo hacia atrás, sin girar el tronco; la baja con suavidad y, al terminar, cambia de lado.
       La mochila cuelga de un puño, cogida por el medio de un costado, como una maleta (50-material.js): cogida por el asa de arriba
       no cabría entre la mano y el suelo. El tronco y el brazo que rema, los del remo con mancuerna a una mano (el banco, más adelante:
       el pie que apoya queda en z = 0); la rodilla, la mano del banco y la manera de subir, las de más abajo. Para cambiar de lado se baja del banco, da media vuelta sobre sus pies hacia su derecha (de cara a
       la cámara; a mitad de giro, con las dos manos juntas, se pasa la mochila) y sube la otra rodilla: el segundo lado es el primero
       en un espejo y dado la vuelta (rotada y refleja), y la cámara cambia con él (dosLados) */
    COREO['remo-una-mano-mochila-banco-parque'] = (function () {
      var OX = -6.5, K3 = ['ti', 'td', 'mi'], K3B = ['ti', 'td', 'md'], P = {};
      /* las dos manos, para un cuerpo que mira a «g» grados: los puños, con su eje hacia delante y las palmas hacia dentro, como quien
         lleva una maleta. Así van todo el rato, también al pasársela de una mano a otra por delante de la cadera (la mochila no gira:
         va siempre de delante atrás). Antes se la pasaba delante del pecho, atravesada, y las palmas se daban la vuelta de golpe por
         el camino (cuatro veces, casi 180° en un cuadro) */
      var manos = function (g) {
        var f = [Math.sin(g * RAD), 0, Math.cos(g * RAD)], l = [Math.cos(g * RAD), 0, -Math.sin(g * RAD)];
        var mano = function (sg) { return { tipo: 'puno', barra: f, palma: por(l, sg) }; };
        return { mi: mano(-1), md: mano(1) };
      };
      /* (la mano del banco, dicha en el mundo: de plano, con la palma hacia abajo y los dedos hacia delante, haga lo que haga el antebrazo;
         dicha por su giro, con el brazo casi estirado la mano giraba a saltos: de 22° a 27° en un cuadro, seis veces) */
      var suelo = { suelo: [-13, 0], abre: 5 }, EMPEINE = { punta: [0, -0.2, -1], arriba: [0, -1, 0.2] }, EN_BANCO = apoyada([1, 0, 0]);
      var LLEVA = { e: 15, z: 90, g: 90, c: 4 };
      P.de = sobre(manos(0), { pel: [OX, PIE - 0.8, 0], pi: { suelo: [0, 0], abre: 3 }, pd: suelo, bd: LLEVA, bi: aLosLados(7), mi: SUELTA });
      /* (nota 165) la rodilla, de verdad encima del asiento: su centro, a 6 cm de los listones (como en la silla del bloque 23); con
         el muslo a plomo quedaba a 1 cm, hundida en la madera. Para eso va 19 cm por delante de la cadera (el muslo, echado adelante;
         el pie de apoyo no deja subir más la pelvis), con la espinilla tendida en el asiento. Sube levantando el pie por detrás (k0),
         después la rodilla, con la espinilla ya tendida hacia atrás y por encima del asiento (k1), y la posa desde arriba (km): antes
         el pie entraba por debajo y la pierna atravesaba el canto del asiento (6,7 cm). El banco, 8 cm más apartado: de pie junto a
         él, la rodilla quedaba metida en el listón de delante. Y la mano apoya con los dedos hacia el respaldo, bajo el hombro: con los dedos hacia delante
         quedaba debajo del brazo de hierro del banco, y lo atravesaba al ir a posarse */
      P.k0 = sobre(P.de, { pel: [OX + 1.5, PIE - 0.6, 0.5], giro: [0, 8, 0], cab: [-3, 0, 0], pi: { a: [1, 36, -12], polo: [0.15, 0.3, 1] }, ti: { punta: [0, -0.75, 0.66], arriba: [0, 0.66, 0.75] } });
      P.k1 = sobre(P.de, { pel: [OX + 2.5, PIE - 0.55, 1.2], giro: [0, 16, 0], cab: [-6, 0, 0], pi: { a: [3, 58, -17], polo: [0.15, 0.3, 1] }, ti: { punta: [0, -0.45, -0.89], arriba: [0, -0.89, 0.45] } });
      /* (la mano que va al banco, dicha ya en el mundo tal como cuelga: de aquí a km, donde va dicha, gira de una a otra; suelta, la
         mezcla le ponía de golpe la de km al empezar el tramo: 34° en un cuadro) */
      var mK1 = resolver(P.k1).i.mano; P.k1 = sobre(P.k1, { mi: apoyada(mK1.dir, mK1.palma) });
      P.km = sobre(P.de, { pel: [-3, PIE - 0.5, 2], giro: [0, 26, 0], cab: [-9, 0, 0], pi: { a: [15.5, 57, -16], polo: [0.1, -0.3, 1] }, ti: { punta: [0, -0.3, -0.95], arriba: [0, -0.95, 0.3] },
                             bi: { a: [17, 73, 40], polo: [0.5, 0, -1] }, mi: apoyada([0, -0.45, 0.89], [-0.25, -0.86, -0.44]) });
      var apoyo = sobre(manos(0), { pel: [0, 85, 4], giro: [0, 78, 0], cab: [-30, 0, 0], pi: { a: [16, 50, -15.3], polo: [0.1, -0.3, 1] }, ti: EMPEINE, pd: { suelo: [-13, 0], abre: 6 },
                                    bi: { a: [17, 44 + ALTO_MUN, 48], polo: [0.4, 0.1, -1] }, mi: EN_BANCO });
      var hd = resolver(apoyo).d.hom;
      P.a = estirado(apoyo, [hd[0] - 9, hd[1] - 100, hd[2]], 'bd', 0.3, [-1, 0.2, -0.6]);
      P.b = sobre(apoyo, { hom: { i: [0, 0], d: [0, -2.2] }, bd: { a: [-29.5, 80, 21], polo: [-0.3, 1, -0.5] } });
      /* la media vuelta, hacia su derecha, sobre sus pies (como las de los paseos, más despacio: la mochila cuelga lejos del eje) */
      var giro = function (g, x, y, z, pd, pi, ti, bd, bi) { var Q = sobre(manos(g), { pel: [OX + x, PIE - y, z], giro: [g, 0, 0], pd: pd, pi: pi, bd: bd, bi: bi }); if (ti) Q.ti = ti; return Q; };
      /* (el pie que se abre va 19 cm atrás y el otro cae por delante de donde estaban, como en los paseos: nota 165, 77: más cerca,
         la punta del segundo quedaba encima de la zapatilla del primero. Aquí, con los pies más juntos, cae 8 cm por delante; el segundo
         lado queda por eso 8 cm más adelante en el banco) */
      var ZG = 8, abre = { suelo: [OX - 2, -19], rumbo: -96, abre: 0 }, ante = function (s, x, y, z) { return { a: [s * x, y, z], en: 'torax', polo: [s, -0.2, -0.6] }; };
      /* (la mano que lleva la mochila va por delante y por fuera del muslo, baja, con el brazo casi estirado. Mientras el pie izquierdo va
         por el aire (cm), la mochila sigue en la derecha, por delante de ese lado: delante de la cadera, el muslo que da el paso se
         metía 7,5 cm en ella. Con los dos pies ya en el suelo (c2) la tiene delante, algo más alta, y se juntan en ella las dos manos, una
         a cada lado de su canto; acaba de girar con ella en la izquierda (c3: a su derecha queda ya el banco) y se la lleva a su lado
         por delante y por fuera de ese muslo (c4)) */
      var JUNTAS = [5.5, -15, 33], FUERA = [31, -33, 27];
      P.c1 = giro(-48, -1, 1.8, -5, abre, { suelo: [0, 0], rumbo: 0, abre: 3 }, null, ante(-1, FUERA[0], FUERA[1], FUERA[2]), ante(1, 11, -25, 25));
      P.cm = giro(-92, -1.5, 1.6, -5, abre, { a: [OX + 2, 15.5, 9], polo: [-1, 0.1, 0.1] }, { punta: [-0.99, -0.14, 0], arriba: [-0.14, 0.99, 0] }, ante(-1, JUNTAS[0], JUNTAS[1], JUNTAS[2]), ante(1, JUNTAS[0], JUNTAS[1], JUNTAS[2]));
      P.c2 = giro(-136, -2, 2.4, -5.5, abre, { suelo: [OX - 6.5, ZG], rumbo: -180, abre: 5 }, null, ante(-1, 14, -29, 24), ante(1, JUNTAS[0], JUNTAS[1], JUNTAS[2]));
      ['de', 'k0', 'k1', 'km', 'a', 'b'].forEach(function (n) { P[n + '2'] = movida(rotada(refleja(P[n]), -180), [0, ZG]); });
      P.c3 = sobre(P.de2, { bi: ante(1, JUNTAS[0], JUNTAS[1], JUNTAS[2]) });
      P.c4 = sobre(P.de2, { bi: ante(1, 28, -28, 28) });
      return dosLados({
        vista: [-66, -18], rastro: 'md', rastroB: 'mi', clavos: T2B, aguanta: ['b', 'b2'],
        material: [['banco_parque', { en: [32, ZG / 2], rumbo: -90, respaldo: true }], ['mochila', { a: 'manos', agarre: 'costado', lado: 'd', cuelga: 4.5, cambia: { i: ['cm', 'c2', 'c3', 'c4', 'de2', 'k02', 'k12', 'km2', 'a2', 'b2'] } }]],
        posturas: P, inicio: 'a', encuadra: ['de', 'a', 'de2', 'a2'],
        pasos: [{ sec: [['de', 0.6, null, T2B], ['k0', 0.45, 'entra', SOLO_D], ['k1', 0.35, 'lineal', SOLO_D], ['km', 0.4, 'lineal', SOLO_D], ['a', 0.8, 'sale', SOLO_D]], desde: 'de' }, 'a',
                { sec: [['b', 1.2, 'empuje', K3], ['b', 0.6, null, K3]], desde: 'a' },
                { sec: [['a', 1.9, 'freno', K3], ['a', 0.3, null, K3], ['km', 0.6, 'entra', SOLO_D], ['k1', 0.35, 'lineal', SOLO_D], ['k0', 0.35, 'lineal', SOLO_D], ['de', 0.45, 'sale', SOLO_D],
                        ['c1', 0.5, 'suave', SOLO_I], ['cm', 0.4, 'suave', SOLO_D], ['cm', 0.15, null, SOLO_D], ['c2', 0.4, 'suave', SOLO_D], ['c3', 0.45, 'suave', SOLO_I], ['c4', 0.4, 'entra', T2B], ['de2', 0.4, 'sale', T2B],
                        ['k02', 0.45, 'entra', SOLO_I], ['k12', 0.35, 'lineal', SOLO_I], ['km2', 0.4, 'lineal', SOLO_I], ['a2', 0.8, 'sale', SOLO_I], ['a2', 0.2, null, K3B],
                        ['b2', 1.2, 'empuje', K3B], ['b2', 0.6, null, K3B], ['a2', 1.9, 'freno', K3B]], desde: 'b', dura: 13.9 }]
      }, 'de', 'de2');
    })();

    /* ── (nota 141) el cuello, en línea con la espalda ── En tabla boca abajo la cabeza no se levanta (cuelloEnLinea, en 70-coreografias.js) */
    ['remo-renegado'].forEach(function (id) { cuelloEnLinea(COREO[id]); });

  })();
    return {"dominadas-agarre-ancho": "fba4da55be73", "dominadas-agarre-neutro": "d0e12bbbec58", "dominadas-agarre-estrecho": "85eb11091c5f", "dominadas-negativas": "709903d33f83", "dominada-isometrica": "18851cccd5c8", "dominadas-parciales": "587f42fd5661", "dominadas-arquero": "1581c086412c", "dominadas-maquina-de-escribir": "5b93a8131f7d", "dominadas-comando": "4a0f3cf52fdf", "front-lever": "132e6e529225", "front-lever-agrupado": "e52f4ee659b0", "dominada-front-lever": "9f25c8deed07", "ice-cream-maker": "4a67bfa775af", "jalon-al-pecho": "08895809932c", "jalon-agarre-estrecho": "cc6c54922d1d", "jalon-supino": "7d6ca62d30ec", "jalon-agarre-neutro": "95db1b1ad675", "jalon-unilateral-cruzado": "a9cf4006112b", "jalon-unilateral-rodilla": "d2abe390e093", "jalon-brazos-rectos": "961d7de9fd7a", "jalon-brazos-rectos-cuerda": "7dd10194f44b", "remo-inclinado-mancuernas": "bf7b2a0d1e3b", "remo-inclinado-barra": "4bb81adce53a", "remo-inclinado-barra-supino": "0adea53ee006", "remo-inclinado-garrafas": "40bbdcdb3180", "remo-inclinado-supino-botellas": "0f5ffa32c4e6", "remo-inclinado-una-pierna-botellas": "6f6e600a59dc", "remo-botella-apoyo-pared": "8eb22a0c2c10", "remo-una-mano-de-pie-apoyado-mesa": "aa04442cdc73", "remo-una-mano-garrafa-banco-parque-de-pie": "4b18536491f2", "remo-botella-rodilla-en-silla": "448a98ccfae9", "remo-pendlay": "94a18296bc46", "remo-barra-t": "8d3a930c2ccd", "remo-barra-t-agarre-ancho": "17e82c4bc999", "remo-helms": "4cad677e2c09", "remo-renegado": "81ee483467fa", "remo-meadows": "b04ab17e43a0", "remo-polea-de-pie-una-mano": "23738fda0132", "remo-polea-alta-una-mano": "1a41ee852675", "remo-polea-baja-una-mano": "43db63b4f1b3", "estiramiento-dorsal-rodillas-banco": "94ce817076df", "estiramiento-dorsal-codos-banco": "ece271a71996", "remo-inclinado-bolsas": "80dbc40fc9d6", "remo-inclinado-mochila": "c54eaf8a9cb2", "remo-una-mano-bolsa-mesa": "e319714effdf", "remo-una-mano-mochila-banco-parque": "333deaa323d0"};
  });
})();
