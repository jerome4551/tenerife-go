/* modulos/entrenador/antebrazo-pantorrilla.<huella>.js — Jérôme, el entrenador: las coreografías de «antebrazo-pantorrilla» (65 ejercicios).
   Lo pide modulos/entrenador.js al abrir la ficha de uno de ellos (TG_ENTRENADOR.pedir); solo, no hace nada.
   <huella> son los 8 primeros caracteres del sha256 de este fichero: si cambia una coma, cambia el nombre, y cada
   motor pide los suyos. Recibe del motor lo que usa de él (N) y le devuelve las huellas de los pasos de sus fichas.

   NO EDITAR A MANO: lo hace tools/entrenador/construir.py con tools/entrenador/src/77-antebrazo-pantorrilla.js. */
(function () {
  'use strict';
  var T = window.TG_ENTRENADOR;
  if (!T || typeof T._trozo !== 'function') return;
  T._trozo('antebrazo-pantorrilla', function (N) {
    var ALTO_MUN = N.ALTO_MUN, BANCO_DETRAS = N.BANCO_DETRAS, BRAZO = N.BRAZO, C = N.C, COREO = N.COREO, D = N.D, GESTOS = N.GESTOS,
        MOCHILA = N.MOCHILA, PIE = N.PIE, PLANA_PARED = N.PLANA_PARED, PRONO = N.PRONO, RAD = N.RAD, SUELTA = N.SUELTA, V = N.V,
        aLosLados = N.aLosLados, aUnBrazo = N.aUnBrazo, abre = N.abre, aplicar = N.aplicar, apoyada = N.apoyada, bajaSube = N.bajaSube,
        bajoZapa = N.bajoZapa, barraD = N.barraD, busca = N.busca, colgando = N.colgando, conAgarre = N.conAgarre, conPuno = N.conPuno,
        cruz = N.cruz, cuelga = N.cuelga, cuelloEnLinea = N.cuelloEnLinea, curva = N.curva, deTalon = N.deTalon, dosLados = N.dosLados, el = N.el,
        enPunta = N.enPunta, enSuMuslo = N.enSuMuslo, enSusMuslos = N.enSusMuslos, entre = N.entre, estirado = N.estirado, flexion = N.flexion,
        girar = N.girar, giroY = N.giroY, idaYVuelta = N.idaYVuelta, inclinado = N.inclinado, largo = N.largo, lejos = N.lejos,
        manoAPlano = N.manoAPlano, manoHacia = N.manoHacia, marcoMochila = N.marcoMochila, mas = N.mas, menos = N.menos, mezcla = N.mezcla,
        n1 = N.n1, n2 = N.n2, plano = N.plano, por = N.por, porArco = N.porArco, punto = N.punto, puntoEnMuslo = N.puntoEnMuslo, quieto = N.quieto,
        refleja = N.refleja, reflejo = N.reflejo, resolver = N.resolver, rotada = N.rotada, sentadoAlBorde = N.sentadoAlBorde, sinParte = N.sinParte,
        sobre = N.sobre, tabla = N.tabla, une = N.une, unidad = N.unidad;
  /* ───────────────────────── las coreografías: ANTEBRAZO Y PANTORRILLA (bloque 8) ─────────────────────────
     Las mismas reglas que en 70-coreografias.js: cada una sale de los pasos verificados de su ficha y no añade técnica
     que la ficha no diga. Van por familias. El antebrazo: los curls de muñeca (sentado con barra, de rodillas ante un banco
     con mancuernas, en la polea), los giros y las desviaciones de la muñeca, los paseos con carga, la dominada con toallas,
     las flexiones sobre las yemas y los estiramientos. La pantorrilla: las elevaciones de talón (de pie, en escalón, con
     barra, sentado), el tibial, los saltos y los estiramientos.
     En casi todo el antebrazo lo que se mueve es la muñeca y nada más: el brazo se escribe igual en todas las posturas de la
     repetición y solo cambia la mano (mun: cuánto se dobla hacia la palma, +, o hacia el dorso, −; lat: hacia el pulgar, +, o
     hacia el meñique, −; prono: el giro del antebrazo). En casi toda la pantorrilla, el tobillo: el pie gira sobre su bola
     (talon) o, para el tibial, sobre el talón (enTalon). */
  (function () {
    var T2 = ['ti', 'td'];
    /* la misma mano, con otra muñeca */
    function con(m, cambios) { return une(m, cambios); }

    /* ══════════════════════════════ EL ANTEBRAZO ══════════════════════════════ */

    /* ══════════ los curls de muñeca ══════════ */
    /* ── sentado en el extremo de un banco, con la barra ──
       Los antebrazos descansan a lo largo de los muslos: el codo, a 25 cm de la cadera por la línea del muslo y 14,9 por encima de su
       eje; la muñeca, 9,6 por encima y pasada la rodilla. El tronco se inclina lo justo (se busca) para que el hombro quede a un brazo
       del codo. Las manos, a la anchura de los hombros, que es por donde va el muslo */
    var SENTADO = { pel: [0, 55, 0], p: { suelo: [17, 40], abre: 8, polo: [0.1, 1, 0.35] } };
    function sentado(inc, extra) { return sobre(SENTADO, sobre({ giro: [0, inc, 0], cab: [-inc * 0.55, 0, 0] }, extra || {})); }
    function enMuslos(mano) {
      var E = resolver(SENTADO), u = unidad(menos(E.i.rod, E.i.cad)), n = unidad(sinParte([0, 1, 0], u));
      var C = mas(E.i.cad, mas(por(u, 25), por(n, 14.9))), sw = 25 + Math.sqrt(D.antebrazo * D.antebrazo - 5.3 * 5.3 - 1.7 * 1.7), W = mas(E.i.cad, mas(por(u, sw), mas(por(n, 9.6), [-1.7, 0, 0])));
      var inc = busca(function (x) { return largo(menos(resolver(sentado(x)).i.hom, C)); }, D.brazo, 10, 60);
      return { P: sentado(inc, { b: { a: W, polo: menos(C, resolver(sentado(inc)).i.hom) }, m: mano }), C: C, W: W, inc: inc, fuera: sw - D.muslo };
    }
    /* o: { palma: 1 (hacia arriba) o −1 (hacia abajo), abajo, arriba (la muñeca, en cada extremo), sube, baja, pausa, vista } */
    function curlMunecaBarra(o) {
      var mano = { tipo: 'puno', barra: [1, 0, 0], palma: [0, o.palma, 0], prono: -90 * o.palma };
      var M = enMuslos(mano), P = M.P;
      /* antes de apoyarse: erguido, con la barra en las manos por encima de los muslos */
      var s = conAgarre(sentado(10, { m: mano }), [19, 67.5, 35], [0.4, -0.5, -1]);
      return {
        vista: o.vista || [56, [22, 16]], picado: 12, rastro: 'manos', esfuerzo: [0, 1], clavos: T2,
        material: [BANCO_DETRAS, ['barra', { largo: 150, discos: 9.5 }]],
        posturas: { s: s, a: sobre(P, { m: con(mano, { mun: o.abajo }) }), b: sobre(P, { m: con(mano, { mun: o.arriba }) }) },
        inicio: 'a', encuadra: ['s'],
        rep: [['b', o.sube || 1.1, 'empuje'], ['b', o.pausa || 0.6], ['a', o.baja || 1.9, 'freno'], ['a', 0.4]],
        pasos: ['s', { sec: [['a', 1.6, 'suave']], desde: 's' }, 'rep']
      };
    }
    /* con las palmas hacia arriba: flexiona las muñecas para subir la barra, una pausa breve, y la baja despacio */
    COREO['curl-muneca-barra'] = curlMunecaBarra({ palma: 1, abajo: -22, arriba: 52 });
    /* inverso, con las palmas hacia abajo: sube los nudillos hacia la cara extendiendo las muñecas, una pausa, y baja despacio */
    COREO['curl-muneca-inverso-barra'] = curlMunecaBarra({ palma: -1, abajo: 28, arriba: -48, pausa: 0.7 });

    /* ── de rodillas ante un banco atravesado, con los antebrazos encima y las manos por fuera del borde de delante ──
       Las rodillas, en el suelo (en z = 0), a la anchura de las caderas; los empeines, apoyados atrás (el tobillo, a 3,6 cm del suelo: así es
       el empeine de la zapatilla lo que descansa en él). El banco queda delante, a lo ancho
       (de z = 18 a z = 46, a 44 cm del suelo). El codo descansa cerca del borde de atrás y la muñeca pasa 1,4 cm del de delante: la
       mano queda fuera. El tronco se inclina lo justo (se busca) para que el hombro quede a un brazo del codo */
    var DE_RODILLAS = { p: { a: [10, 3.6, -37.5], polo: [0.1, -1, 0.6] }, t: { punta: [0, -0.04, -1], arriba: [0, -1, 0.04] } };
    function arrodillado(atras, cabeceo, extra) { return sobre(DE_RODILLAS, sobre({ pel: [0, 5.5 + Math.sqrt(1600 - atras * atras), -atras], giro: [0, cabeceo, 0] }, extra || {})); }
    var ZB = 32, BANCO_ANTE = ['banco', { rumbo: 90, en: [0, ZB], largo: 110 }];
    var COD_B = [17.5, 44 + 5.9, ZB - 8.5], MUN_B = [19, 44 + 4.2, ZB - 8.5 + Math.sqrt(D.antebrazo * D.antebrazo - 1.5 * 1.5 - 1.7 * 1.7)];
    var INC_B = busca(function (x) { return largo(menos(resolver(arrodillado(8, x)).i.hom, COD_B)); }, D.brazo, 20, 70);
    function anteBanco(extra) {
      var P = arrodillado(8, INC_B, { cab: [-INC_B * 0.45, 0, 0] });
      return sobre(P, sobre({ b: { a: MUN_B, polo: menos(COD_B, resolver(P).i.hom) } }, extra || {}));
    }
    /* o: { palma: 1 o −1, abajo, arriba, pasos } con una mancuerna en cada mano */
    function curlMunecaMancuernas(o) {
      var mano = { tipo: 'puno', prono: -90 * o.palma };
      var en = function (mun) { return anteBanco({ m: con(mano, { mun: mun }) }); };
      return {
        vista: [[58, 18], [-24, 30]], rastro: 'mi', esfuerzo: [0, 1], clavos: T2,
        material: [BANCO_ANTE, ['mancuernas', { radio: 5.6 }]],
        posturas: { n: en(0), a: en(o.abajo), b: en(o.arriba) },
        inicio: 'a', encuadra: ['n'],
        rep: [['b', 1.1, 'empuje'], ['b', 0.45], ['a', 1.8, 'freno'], ['a', 0.4]],
        pasos: ['n', { sec: [['a', 1.7, 'suave']], desde: 'n' }, 'rep']
      };
    }
    /* con las palmas hacia arriba: deja bajar las mancuernas doblando las muñecas hacia el suelo, y las sube flexionándolas */
    COREO['curl-muneca-mancuernas'] = curlMunecaMancuernas({ palma: 1, abajo: -46, arriba: 52 });
    /* inverso, con las palmas hacia abajo: las muñecas se doblan hacia el suelo y las sube extendiéndolas */
    COREO['curl-muneca-inverso-mancuernas'] = curlMunecaMancuernas({ palma: -1, abajo: 46, arriba: -46 });

    /* ── la desviación radial y cubital: el antebrazo izquierdo, de lado en el banco (el pulgar hacia arriba), la mano por fuera del borde
       con un peso ligero. Levanta la mano llevando el pulgar hacia el techo, sin despegar el antebrazo, y la baja despacio hacia el suelo.
       El otro antebrazo descansa también en el banco, con la mano suelta ── */
    COREO['desviacion-radial-cubital-peso'] = (function () {
      var en = function (lat) { return anteBanco({ mi: { tipo: 'puno', prono: 0, lat: lat }, md: { tipo: 'suelta', prono: 90, mun: 12 } }); };
      return {
        vista: [[58, 18], [-24, 30]], rastro: 'mi', esfuerzo: [3], clavos: T2,
        material: [BANCO_ANTE, ['mancuernas', { lado: 'i', radio: 4.8 }]],
        posturas: { n: en(0), b: en(24), a: en(-32) },
        inicio: 'b', encuadra: ['n'],
        rep: [['a', 2.0, 'freno'], ['a', 0.35], ['b', 1.2, 'empuje'], ['b', 0.45]],
        pasos: ['n', { sec: [['b', 1.4, 'suave']], desde: 'n' }, 'rep']
      };
    })();

    /* ── en la polea baja, a una mano: de pie ante la polea; coge el asa (que espera junto a la polea) con la palma hacia arriba y se
       queda con el codo junto al cuerpo y el antebrazo algo elevado. Flexiona la muñeca para subir el asa, una pausa, y la baja despacio ── */
    COREO['curl-muneca-polea'] = (function () {
      var XH = 21, ZC = 84, R = [XH, 30, ZC - 26], mano = { tipo: 'puno', prono: -90 };
      var base = { pel: [0, PIE - 1, 0], p: { suelo: [12, 0], abre: 8 }, bd: aLosLados(8), md: SUELTA };
      var en = function (mun) { return sobre(base, { bi: { e: 4, z: 0, g: 0, c: 68 }, mi: con(mano, { mun: mun }) }); };      /* el antebrazo, recto hacia la polea */
      var Pg = function (k) { return sobre(base, { pel: [4, PIE - 2 - k * 0.45, -k * 0.34], giro: [0, k, 0], col: [3, 10, 0], cab: [-k * 0.45, -6, 0], p: { suelo: [14, 0], abre: 9, polo: [0.3, 0.1, 1] }, mi: mano }); };
      var k = busca(function (x) { return largo(menos(resolver(Pg(x)).i.hom, R)); }, BRAZO - 1, 5, 85);
      return {
        vista: [[-52, 14], [36, 20]], rastro: 'mi', esfuerzo: [0, 1], clavos: T2, reposo: ['s'],
        material: [['polea', { en: [XH, ZC], alto: 20, a: 'i', agarre: 'asa', reposo: R, encuadre: 150 }]],
        posturas: { s: sobre(base, { bi: aLosLados(8), mi: SUELTA }), g: conAgarre(Pg(k), R, [0.6, 0.3, -1], 'bi'), a: en(-18), b: en(54) },
        inicio: 'a', encuadra: ['s', 'g'],
        rep: [['b', 1.0, 'empuje'], ['b', 0.6], ['a', 1.9, 'freno'], ['a', 0.4]],
        pasos: [{ sec: [['s', 0.7], ['g', 1.3, 'suave'], ['g', 0.25], ['a', 1.4, 'suave']], desde: 's' }, 'rep']
      };
    })();

    /* ══════════ la muñeca, de pie: doblarla y girarla ══════════ */
    var CODOS_90 = { pel: [0, PIE - 0.5, 0], p: { suelo: [11, 0], abre: 7 } };
    /* flexión y extensión con mancuernas ligeras: los codos doblados junto al cuerpo y las palmas hacia abajo; dobla las muñecas hacia
       arriba y mantiene (cuenta hasta cinco); las baja y mantiene otra vez. No hay repetición: son dos pausas largas */
    COREO['flexoextension-muneca-de-pie'] = (function () {
      var en = function (mun) { return sobre(CODOS_90, { b: aLosLados(88), m: { tipo: 'puno', prono: 90, mun: mun } }); };
      return {
        vista: [[60, 12], [18, 16]], clavos: T2,
        material: [['mancuernas', { radio: 4.8 }]],
        posturas: { a: en(0), u: en(-56), d: en(58) },
        encuadra: ['u', 'd'],
        pasos: ['a', { sec: [['u', 1.6, 'suave']], desde: 'a' }, { sec: [['d', 2.3, 'suave']], desde: 'u' }]
      };
    })();
    /* pronación y supinación: el codo doblado, pegado al costado, y una mancuerna ligera con la palma hacia abajo; gira el antebrazo
       despacio hasta que la palma mira hacia arriba, una pausa, y gira de nuevo hasta que mira hacia abajo, sin mover el codo */
    COREO['pronacion-supinacion-mancuerna'] = (function () {
      var en = function (prono) { return sobre(CODOS_90, { bi: aLosLados(88), mi: { tipo: 'puno', prono: prono }, bd: aLosLados(8), md: SUELTA }); };
      return {
        vista: [[26, 14], [72, 12]], clavos: T2,
        material: [['mancuernas', { lado: 'i', radio: 4.8 }]],
        posturas: { a: en(90), b: en(-90) },
        pasos: ['a', { sec: [['b', 2.6, 'suave']], desde: 'a' }, { sec: [['a', 2.6, 'suave']], desde: 'b' }]
      };
    })();

    /* ══════════ los paseos con carga ══════════
       Anda de verdad: sale de su sitio, llega al final del tramo, da la vuelta y regresa. Cada paso son dos posturas: el doble apoyo (el pie
       de delante, plano; el de atrás, ya de puntillas; la cadera, en lo más bajo) y el apoyo en una pierna (la cadera, en lo más alto y
       sobre el pie que pisa; el otro pie pasa por el aire). El pie que pisa va clavado; la cadera avanza a velocidad constante.
       Se escribe en el marco de quien anda (mira a +Z y sale del origen) y se lleva al mundo: a la ida, tal cual; a la vuelta, girado 180° */
    var ZANCA = 50, N_PASOS = 4, SEP = 9;
    function enMarco(P, r, z0) {
      var B = giroY(r), R = {}, k;
      var pto = function (a) { var q = aplicar(B, [a[0], 0, a[2]]); return [q[0], a[1], q[2] + z0]; }, vec = function (a) { return aplicar(B, a); };
      for (k in P) R[k] = P[k];
      if (P.pel) R.pel = pto(P.pel);
      R.giro = [((P.giro && P.giro[0]) || 0) + r, (P.giro && P.giro[1]) || 0, (P.giro && P.giro[2]) || 0];
      ['pi', 'pd'].forEach(function (q) {
        var a = P[q], n = {}, j; if (!a) return;
        for (j in a) n[j] = a[j];
        if (a.suelo) { var su = pto([a.suelo[0], 0, a.suelo[1]]); n.suelo = [su[0], su[2]]; if (a.rumbo != null) n.rumbo = a.rumbo + r; }
        if (a.a) n.a = pto(a.a);
        if (a.polo) n.polo = vec(a.polo);
        R[q] = n;
      });
      ['ti', 'td'].forEach(function (q) { var a = P[q]; if (a && a.punta) R[q] = { punta: vec(a.punta), arriba: vec(a.arriba), flex: a.flex }; });
      return R;
    }
    /* las posturas de un tramo de N pasos (en su marco) y su secuencia: [postura, segundos, curva, lo clavado] */
    function tramo(base, pre) {
      var z = [0], k, P = {}, sec = [];
      for (k = 1; k <= N_PASOS; k++) z.push(ZANCA * (k - 0.4));
      var pie = function (lado, zz, talon) { return { suelo: [lado === 'i' ? SEP : -SEP, zz], abre: 5, talon: talon || 0 }; };
      P[pre + '0'] = sobre(base, { pel: [0, PIE - 0.6, 3], pi: pie('i', 0), pd: pie('d', 0) });
      for (k = 1; k <= N_PASOS; k++) {
        var s = k % 2 ? 'i' : 'd', o = s === 'i' ? 'd' : 'i', sg = s === 'i' ? 1 : -1, medio = (z[k] - z[k - 1]) / 2, d = {}, m = {};
        /* el doble apoyo: la pierna de delante, casi estirada (77,6 de la cadera al tobillo) */
        d.pel = [0, D.tobillo + Math.sqrt(77.6 * 77.6 - (medio - 3) * (medio - 3)), z[k - 1] + medio + 3]; d.giro = [-3 * sg, 0, 0]; d.col = [0, 0, 3 * sg];
        d['p' + s] = pie(s, z[k]); d['p' + o] = pie(o, z[k - 1], 30);
        P[pre + 'd' + k] = sobre(base, d);
        /* el apoyo en una pierna: el otro pie pasa por el aire (el tobillo, a 16,5 cm), con la punta algo caída */
        m.pel = [1.2 * sg, PIE - 1, z[k] + 3.5];
        m['p' + s] = pie(s, z[k]); m['p' + o] = { a: [-sg * (SEP - 1), 16.5, z[k] - 5], polo: [0, 0.1, 1] }; m['t' + o] = { punta: [0, -0.14, 0.99], arriba: [0, 0.99, 0.14] };
        P[pre + 'm' + k] = sobre(base, m);
        sec.push([pre + 'd' + k, k === 1 ? 0.46 : 0.25, k === 1 ? 'entra' : 'lineal', ['t' + (k === 1 ? 'd' : o)]], [pre + 'm' + k, 0.28, 'lineal', ['t' + s]]);
      }
      P[pre + 'f'] = sobre(base, { pel: [0, PIE - 0.6, z[N_PASOS] + 3], pi: pie('i', z[N_PASOS]), pd: pie('d', z[N_PASOS]) });
      sec.push([pre + 'f', 0.38, 'sale', ['t' + (N_PASOS % 2 ? 'i' : 'd')]]);
      return { P: P, sec: sec, largo: z[N_PASOS] };
    }
    /* la media vuelta, sobre el sitio y hacia su izquierda, en tres apoyos: el pie izquierdo se abre hacia atrás, el derecho lo rodea por
       delante (pasando por el aire) y el izquierdo se le junta. Sale de pie, mirando a +Z, con los tobillos en z = 0; acaba mirando a −Z, con los tobillos en z = Z_VUELTA.
       (Nota 84) derecha: la misma, hacia su derecha (en un espejo: se abre el pie derecho y lo rodea el izquierdo). «junta»: el pie que
       sigue plantado mientras el otro se le junta, en el tramo que llega a la primera postura de lo que venga después */
    var Z_VUELTA = 6;        /* lo que avanza en la media vuelta: acaba con los tobillos en z = 6 */
    function vuelta(base, pre, derecha) {
      /* (nota 165) el pie que se abre va 19 cm atrás (antes, 12) y el otro cae 6 cm por delante de donde estaban (antes, 1): con
         aquellas medidas, al caer el segundo pie su punta quedaba encima de la zapatilla del primero, que sigue de través (los ejes
         de las dos zapatillas se cruzaban; ahora pasan a 8,5 cm uno de otro: herramientas/piernas.js) */
      var s = derecha ? -1 : 1, A = derecha ? 'd' : 'i', B = derecha ? 'i' : 'd', P = {}, abre = { suelo: [2 * s, -19], rumbo: 96 * s, abre: 0 }, c1, cm, c2;
      c1 = { pel: [1 * s, PIE - 1.8, -5], giro: [48 * s, 0, 0] }; c1['p' + A] = abre; c1['p' + B] = { suelo: [-SEP * s, 0], rumbo: 0, abre: 5 };
      /* el otro pie, a medio camino: en el aire y mirando ya de lado (así gira por el plano del suelo y no por debajo de él) */
      cm = { pel: [1.5 * s, PIE - 1.6, -5], giro: [92 * s, 0, 0] }; cm['p' + A] = abre; cm['p' + B] = { a: [-2 * s, 15.5, 9], polo: [1 * s, 0.1, 0.1] }; cm['t' + B] = { punta: [0.99 * s, -0.14, 0], arriba: [0.14 * s, 0.99, 0] };
      c2 = { pel: [2 * s, PIE - 2.4, -5.5], giro: [136 * s, 0, 0] }; c2['p' + A] = abre; c2['p' + B] = { suelo: [SEP * s, Z_VUELTA], rumbo: 180 * s, abre: 5 };
      P[pre + '1'] = sobre(base, c1); P[pre + 'm'] = sobre(base, cm); P[pre + '2'] = sobre(base, c2);
      return { P: P, sec: [[pre + '1', 0.32, 'suave', ['t' + B]], [pre + 'm', 0.19, 'entra', ['t' + A]], [pre + '2', 0.19, 'sale', ['t' + A]]], junta: ['t' + B] };
    }
    /* todo el paseo: ida (a…), media vuelta (g…), vuelta (v…) y otra media vuelta (h…), que lo deja como empezó. Devuelve las posturas,
       ya en el mundo, y los cuatro trozos de la secuencia.
       (Nota 84; Jerome: «Sí, cambia la cámara».) alaDerecha: las dos medias vueltas se dan de cara a −X, que es donde tienen la cámara
       los paseos con mancuernas: la primera, hacia su derecha; la segunda (ya mira a −Z), hacia su izquierda, deshaciendo la primera. Sin
       eso, las dos son hacia su izquierda y la segunda sigue el giro de la primera (el paseo con garrafas, que tiene la cámara a su
       izquierda, solo da la primera) */
    function paseo(base, alaDerecha) {
      var A = tramo(base, 'a'), V = tramo(base, 'v'), G = vuelta(base, 'g', alaDerecha), H = vuelta(base, 'h'), P = {}, n, L = A.largo;
      for (n in A.P) P[n] = enMarco(A.P[n], 0, 0);
      for (n in G.P) P[n] = enMarco(G.P[n], 0, L);
      for (n in V.P) P[n] = enMarco(V.P[n], 180, L + Z_VUELTA);
      for (n in H.P) P[n] = enMarco(H.P[n], 180, Z_VUELTA);
      /* al acabar cada media vuelta está en la primera postura del tramo siguiente */
      return { P: P, ida: A.sec, giro1: G.sec.concat([['v0', 0.32, 'suave', G.junta]]), regreso: V.sec, giro2: H.sec.concat([['a0', 0.32, 'suave', H.junta]]), largo: L };
    }
    /* cómo se agacha a coger lo que espera en el suelo, a cada lado: la cadera baja y va hacia atrás, y el tronco se inclina, lo justo (se
       busca) para que el hombro quede a un brazo del agarre g */
    function aCoger(base, g, polo, k) {
      var Pg = function (x) { return sobre(base, { pel: [0, PIE - x, 3 - 0.42 * x], giro: [0, 12 + 0.8 * x, 0], cab: [-(8 + 0.5 * x), 0, 0], p: { suelo: [SEP + 2, 0], abre: 12, polo: [0.4, 0.1, 1] } }); };
      var x = busca(function (q) { return largo(menos(resolver(Pg(q)).i.hom, g)); }, BRAZO - 0.8, 8, 60);
      /* (22-11-2026) a medio agacharse (k, la parte del camino): las manos, ya por fuera de los muslos, encima de lo que van a coger. De
         un tirón desde el costado, la mano cruzaba el muslo por dentro y había que rodearlo: en los primeros cuadros se iba hacia atrás
         de golpe (9 cm en 0,17 s) y el codo, con el brazo casi recto, cambiaba de lado */
      if (k) { var Q = Pg(k * x); return conAgarre(Q, [g[0], resolver(Q).i.hom[1] - 50, g[2]], polo || [1, 0.3, -0.5]); }
      return conAgarre(Pg(x), g, polo || [1, 0.3, -0.5]);
    }
    var NEUTRA = { tipo: 'puno', prono: 0 }, AL_CUERPO = { tipo: 'puno', palma: [-1, 0, 0] };
    var CARGA = { b: aLosLados(5), m: NEUTRA };       /* los brazos colgando a los lados, con una mancuerna en cada mano */

    /* el paseo del granjero: coge una mancuerna en cada mano (esperan en el suelo, a los lados) y deja los brazos colgando, con las pesas
       junto a la cadera; con la espalda recta, anda el tramo; y al llegar da la vuelta y regresa al punto de partida sin soltarlas.
       (Nota 84; Jerome: «Sí, cambia la cámara».) Da la media vuelta hacia su derecha, de cara a la cámara, y a la vuelta la cámara cambia
       de lado y lo ve venir, como a la ida (idaYVuelta). Acaba donde empezó, como dice la ficha («regrese al punto de partida»): ya no da
       la segunda media vuelta, que no enseñaba nada (como el paseo con garrafas del bloque 22) */
    COREO['paseo-granjero'] = (function () {
      var W = paseo(CARGA, true), R = [26, 6.6, 6], P = W.P;
      delete P.h1; delete P.hm; delete P.h2;
      P.s = { pel: [0, PIE, 3], p: { suelo: [SEP, 0], abre: 5 }, b: aLosLados(8), m: SUELTA };
      P.g = aCoger({ m: AL_CUERPO }, R); P.g0 = aCoger({ m: AL_CUERPO }, R, null, 0.4);
      return idaYVuelta({
        vista: [[-38, 14], [142, 12]], reposo: ['s', 'g0'],
        material: [['mancuernas', { reposo: { i: R, d: [-R[0], R[1], R[2]] } }]],
        posturas: P, inicio: 's', encuadra: ['s', 'g', 'a0', 'af'],
        pasos: [{ sec: [['s', 0.6], ['g0', 0.6, 'entra', T2], ['g', 0.85, 'sale', T2], ['g', 0.3, null, T2], ['a0', 1.4, 'suave', T2]], desde: 's' },
                { sec: W.ida, desde: 'a0' },
                { sec: W.giro1.concat(W.regreso), desde: 'af' }]
      }, ['af', 'v0']);
    })();
    /* con toalla: enrolla una toalla en el asa de cada mancuerna (esperan en el suelo con la toalla caída encima: al cerrar la mano sobre
       ella se enrolla), para que el agarre sea más grueso; las coge por la toalla y deja los brazos colgando; y anda con la espalda recta */
    COREO['paseo-granjero-toalla'] = (function () {
      var W = paseo(CARGA, true), R = [33, 6.6, 9], P = W.P;
      P.s = { pel: [0, PIE, 3], p: { suelo: [SEP, 0], abre: 5 }, b: aLosLados(8), m: SUELTA };
      P.k1 = aCoger({ m: { tipo: 'abierta', palma: [-1, 0, 0] } }, [R[0], R[1] + 5.4, R[2]]);
      P.k0 = aCoger({ m: { tipo: 'abierta', palma: [-1, 0, 0] } }, [R[0], R[1] + 5.4, R[2]], null, 0.4);
      P.k2 = aCoger({ m: AL_CUERPO }, R);
      /* (nota 84) va y vuelve en la repetición: a la vuelta la cámara cambia de lado, y las dos medias vueltas son de cara a ella (paseo) */
      return idaYVuelta({
        vista: [[-38, 14], [142, 12]], reposo: ['s', 'k0', 'k1'],
        material: [['mancuernas', { toalla: true, reposo: { i: R, d: [-R[0], R[1], R[2]] } }]],
        posturas: P, inicio: 'a0', encuadra: ['s', 'k1'],
        rep: W.ida.concat(W.giro1, W.regreso, W.giro2),
        pasos: [{ sec: [['s', 0.8], ['k0', 0.7, 'entra', T2], ['k1', 1.0, 'sale', T2], ['k1', 0.3, null, T2], ['k2', 1.6, 'suave', T2]], desde: 's' },
                { sec: [['k2', 0.4, null, T2], ['a0', 1.5, 'suave', T2]], desde: 'k2' }, 'rep']
      }, ['af', 'v0'], ['vf', 'a0']);
    })();
    /* agarrando la mancuerna por un extremo: las dos esperan de pie en el suelo, a los lados; las coge por el disco de arriba, con la mano
       en garra, y las deja colgando junto al cuerpo; y anda con la espalda recta, sin dejar que se le escurran */
    COREO['paseo-mancuerna-por-extremo'] = (function () {
      var GARRA = { tipo: 'yemas', prono: 0 }, base = { b: { e: 13, z: 90, g: 90, c: 4 }, m: GARRA };
      var W = paseo(base, true), R = [31, 13.2, 6], P = W.P;
      P.s = { pel: [0, PIE, 3], p: { suelo: [SEP, 0], abre: 5 }, b: aLosLados(8), m: SUELTA };
      /* la mano, sobre el disco de arriba (su centro, a 10,5 de la mitad de la mancuerna): el centro del agarre queda 5 cm por encima de él y
         1 hacia fuera (el disco va adonde llegan las yemas: a 13 de la muñeca) */
      P.g = aCoger({ m: { tipo: 'yemas', palma: [-1, 0, 0] } }, [R[0] + 1, R[1] + 10.5 + 5, R[2]]); P.g0 = aCoger({ m: { tipo: 'yemas', palma: [-1, 0, 0] } }, [R[0] + 1, R[1] + 10.5 + 5, R[2]], null, 0.4);
      /* (nota 84) va y vuelve en la repetición: a la vuelta la cámara cambia de lado, y las dos medias vueltas son de cara a ella (paseo).
         zoom: mientras la cámara pasa de un lado al otro ve el tramo de través, entero, y él está en una punta: con los brazos algo
         abiertos (lleva las mancuernas por un extremo) le quedaban 4,9 px hasta el borde en la segunda vista (el límite son 4) */
      return idaYVuelta({
        vista: [[-38, 14], [142, 12]], reposo: ['s', 'g0'], zoom: 0.95,
        material: [['mancuernas', { extremo: true, radio: 5.6, reposo: { i: R, d: [-R[0], R[1], R[2]] }, ejeReposo: [0, 1, 0] }]],
        posturas: P, inicio: 'a0', encuadra: ['s', 'g'],
        rep: W.ida.concat(W.giro1, W.regreso, W.giro2),
        pasos: [{ sec: [['s', 0.6], ['g0', 0.6, 'entra', T2], ['g', 0.85, 'sale', T2], ['g', 0.3, null, T2], ['a0', 1.5, 'suave', T2]], desde: 's' }, 'rep']
      }, ['af', 'v0'], ['vf', 'a0']);
    })();

    /* ══════════ la dominada con toallas ══════════
       Dos toallas pasadas por encima de la barra (a 225 cm): cuelgan hasta 182, que es adonde llega de pie. Las agarra con las palmas
       enfrentadas, con el centro del puño a 190; se cuelga con los brazos estirados (las rodillas dobladas: los pies no llegan al suelo),
       sube tirando de ellas hasta que la barbilla llega a la altura de las manos y baja con control hasta estirar los brazos */
    COREO['dominada-con-toallas'] = (function () {
      /* la palma, hacia dentro y algo hacia delante: al subir, con el antebrazo ya inclinado, la mano que abraza la toalla solo puede mirar
         hacia delante o hacia atrás, y «hacia dentro» a secas no decía cuál (según se inclinara el antebrazo un pelo adelante o atrás, la
         mano daba media vuelta de golpe: dos veces en cada repetición). Con los codos abiertos, mira hacia delante */
      var G = 22, YG = 190, m = { tipo: 'puno', barra: [0, 1, 0], palma: [-1, 0, 0.6] }, ag = [G, YG, 0];
      var yCuelga = function (hom) { return YG - Math.sqrt((BRAZO - 0.3) * (BRAZO - 0.3) - (G - D.hombroX) * (G - D.hombroX)) - 43.5 - hom; };
      var colgado = { p: { e: 10, z: 0, c: 84 }, t: { tob: 22 }, m: m }, brazos = { a: [G, YG - D.mano, 0], polo: [1, -0.2, 0.5] };
      var tira = function (s) { return { de: [s * G, 226.7, 0], a: s > 0 ? 'i' : 'd', cola: 7, reposo: [s * G, YG - 8, 0], sobre: [0, 225, 0] }; };
      return {
        vista: [[24, 10], [152, 12]], rastro: 'barbilla', esfuerzo: [1], clavos: ['mi@1:' + G, 'md@1:' + (-G)], sinClavos: ['s'], reposo: ['s'],
        material: [barraD(), ['toallas', { ancho: 5.5, agarreY: YG, tiras: [tira(1), tira(-1)] }]],
        posturas: {
          s: { pel: [0, PIE, -2], cab: [-22, 0, 0], p: { suelo: [10, -2], abre: 6 }, b: aLosLados(8), m: SUELTA },
          g: conAgarre({ pel: [0, PIE, -2], cab: [-14, 0, 0], hom: [3.5, 0], p: { suelo: [10, -2], abre: 6 }, m: m }, ag, [1, -0.2, 0.5]),
          h: sobre(colgado, { pel: [0, yCuelga(3.5), -2], hom: [3.5, 0], b: brazos }),
          a2: sobre(colgado, { pel: [0, yCuelga(-2), -2], hom: [-2, -1.5], col: [-3, 0, 0], b: { a: brazos.a, polo: [1, -0.3, 0.4] } }),
          b: sobre(colgado, { pel: [0, YG - 53, -11], giro: [0, -8, 0], hom: [-2, -1.5], col: [-3, 0, 0], cab: [6, 0, 0], b: { a: brazos.a, polo: [1, -1, 0.1] } })
        },
        inicio: 'a2', encuadra: ['s', 'g'],
        rep: [['a2', 0.5], ['b', 1.4, 'empuje'], ['b', 0.45], ['a2', 2.0, 'freno']],
        pasos: [{ sec: [['s', 0.7, null, T2], ['g', 1.3, 'suave', T2]], desde: 's' }, 'rep', 'rep']
      };
    })();

    /* ══════════ las flexiones sobre las yemas de los dedos ══════════
       En plancha alta, con las manos bajo los hombros y los dedos bien separados; levanta las palmas poco a poco hasta apoyarse solo en las
       yemas y los pulgares (la mano, en tienda: la muñeca sube de 3 a 10 cm del suelo y el cuerpo con ella); y, con el cuerpo recto,
       baja el pecho doblando los codos y empuja para subir. Las manos no se mueven del suelo: en cada postura se les da el giro que haga
       falta para que sigan igual (manoHacia) */
    COREO['flexiones-yemas-dedos'] = (function () {
      var polo = [0.55, 0.25, -1], W0 = [19, 3, 13.3], W1 = [19, 10, 12.4];
      var sen = function (g) { return Math.sin(g * RAD); }, cos = function (g) { return Math.cos(g * RAD); };
      var mano = function (P, tipo, cae) {
        var d = [0, -sen(cae), cos(cae)], q = [0, -cos(cae), -sen(cae)];
        return sobre(P, { mi: manoHacia(P, 'i', d, q, tipo), md: manoHacia(P, 'd', d, q, tipo) });
      };
      var tab = function (w, extra) { return function (x) { return tabla(x, sobre({ b: { a: w, polo: polo } }, extra || {})); }; };
      var p0 = mano(aUnBrazo(tab(W0), W0, 8, 34), 'separados', 0.5), a = mano(aUnBrazo(tab(W1), W1, 8, 34), 'yemas', 10);
      var b = mano(tab(W1, { cab: [-24, 0, 0] })(5.4), 'yemas', 10);
      return {
        vista: [78, [32, 34]], picado: 16, rastro: 'pecho', esfuerzo: [2], clavos: ['mi', 'md', 'ti', 'td'],
        posturas: { p: p0, a: a, b: b },
        inicio: 'a', encuadra: ['p'],
        rep: bajaSube('b', 'a', [1.7, 0.2, 1.1, 0.5]),
        pasos: ['p', { sec: [['a', 2.6, 'suave']], desde: 'p' }, 'rep']
      };
    })();

    /* ══════════ los estiramientos de la muñeca ══════════ */
    var DE_PIE_E = { pel: [0, PIE, 0], p: { suelo: [10, 0], abre: 6 } };
    /* El brazo izquierdo, estirado hacia delante con el codo recto: Jérôme tiene los brazos cortos, así que el brazo va algo hacia dentro
       (lo justo, se busca) para que la otra mano llegue a cogerle la mano. o.palma: 1, la palma hacia arriba (la otra mano la sujeta por
       la palma y lleva la muñeca hacia atrás: los flexores); −1, hacia abajo (la otra mano presiona el dorso y la dobla hacia abajo: los
       extensores). o.mun: cuánto se dobla */
    function estiraMuneca(o) {
      var libre = sobre(DE_PIE_E, { bd: aLosLados(10), md: SUELTA }), girado = sobre(DE_PIE_E, { hom: { i: [0, 0], d: [0, 3.5] }, col: [0, 0, 6], cab: [4, 0, -6] });
      /* la mano izquierda se dice en el mundo: hacia dónde mira la palma antes de doblar la muñeca (hacia arriba o hacia abajo) y cuánto se
         dobla: con el codo recto, el antebrazo no sabría decirlo */
      var mano = function (mun) { return { tipo: 'plana', palma: [0, o.palma, 0], mun: mun }; };
      var hacer = function (x) {
        var Q = [x, 113, 44], brazo = function (P) { return estirado(P, Q, 'bi', 0.25, [0.4, -1, -0.2]); };
        var coge = function (mun) {
          var P = sobre(brazo(girado), { mi: mano(mun) }), L = resolver(P).i, g = mas(L.mun, mas(por(L.mano.dir, 8.5), por(L.mano.palma, 1.7 * o.palma)));
          var dirD = L.mano.eje[0] > 0 ? L.mano.eje : por(L.mano.eje, -1), palD = por(L.mano.palma, -o.palma);
          var Pd = sobre(P, { bd: { a: menos(g, por(dirD, D.mano)), polo: [-0.5, -1, 0.2] } });
          /* la mano que ayuda no cruza la otra en ángulo recto (la muñeca se ladearía casi 50°): va en diagonal, a medio camino entre
             atravesarla y seguir su propio antebrazo */
          dirD = unidad(mas(dirD, por(unidad(sinParte(resolver(Pd).d.lw, palD)), 0.6)));
          Pd = sobre(P, { bd: { a: menos(g, por(dirD, D.mano)), polo: [-0.5, -1, 0.2] } });
          return sobre(Pd, { md: manoHacia(Pd, 'd', dirD, palD, 'suelta') });
        };
        return { a: sobre(brazo(libre), { mi: mano(0) }), c: coge(0), b: coge(o.mun) };
      };
      /* cuánto le falta a la mano derecha para llegar, en la peor de las dos posturas en que coge */
      var falta = function (x) { var K = hacer(x), r = 0; ['c', 'b'].forEach(function (n) { r = Math.max(r, largo(menos(K[n].bd.a, resolver(K[n]).d.hom))); }); return r; };
      return hacer(busca(falta, D.brazo + D.antebrazo - 1.6, -16, 12));
    }
    /* los flexores: estira el brazo con el codo recto; con la otra mano sujeta la palma y lleva la muñeca hacia atrás; y mantiene */
    COREO['estiramiento-flexores-muneca'] = (function () {
      var K = estiraMuneca({ palma: 1, mun: -68 });
      return {
        vista: [[58, 14], [-38, 12]], isometrico: 'b', clavos: T2,
        posturas: K, inicio: 'a', encuadra: ['b'],
        pasos: ['a', { sec: [['c', 1.3, 'suave'], ['c', 0.3], ['b', 1.9, 'suave']], desde: 'a' }, 'b']
      };
    })();
    /* los extensores: estira el brazo con el codo recto; con la otra mano presiona el dorso de la mano para doblar la muñeca hacia abajo;
       mantiene unos segundos y suelta despacio */
    COREO['estiramiento-extensores-muneca'] = (function () {
      var K = estiraMuneca({ palma: -1, mun: 70 });
      return {
        vista: [[58, 14], [-38, 12]], isometrico: 'b', clavos: T2,
        posturas: K, inicio: 'a', encuadra: ['b'],
        pasos: ['a', { sec: [['c', 1.3, 'suave'], ['c', 0.3], ['b', 1.9, 'suave']], desde: 'a' }, { sec: [['b', 2.2], ['c', 1.7, 'suave'], ['a', 1.0, 'suave']], desde: 'b' }]
      };
    })();
    /* en posición de oración: junta las palmas delante del pecho; sin separarlas, baja las manos poco a poco (los codos se abren y los
       antebrazos se acercan a la horizontal: la muñeca pasa de 51° a 80° de extensión); mantiene unos segundos y vuelve a subirlas.
       Los antebrazos van en el plano de las manos (el codo, a la misma distancia por delante que la muñeca): así las palmas siguen
       juntas, una contra otra, y lo único que cambia es cuánto se dobla la muñeca */
    COREO['estiramiento-oracion'] = (function () {
      var ZM = 14, XM = 2.3, h = resolver(DE_PIE_E).i.hom;
      var en = function (fuera, sube) {
        var C = [h[0] + fuera, h[1] - Math.sqrt(D.brazo * D.brazo - (ZM - h[2]) * (ZM - h[2]) - fuera * fuera), ZM], dx = C[0] - XM;
        var W = [XM, C[1] + sube * Math.sqrt(D.antebrazo * D.antebrazo - dx * dx), ZM];
        var P = sobre(DE_PIE_E, { b: { a: W, polo: menos(C, h) } }), arriba = [0, 1, 0];
        return sobre(P, { mi: manoHacia(P, 'i', arriba, [-1, 0, 0], 'plana'), md: manoHacia(P, 'd', arriba, [1, 0, 0], 'plana') });
      };
      /* (29-11-2026, bloque 20) de camino, las manos llegan por delante de la cintura, separadas y ya de canto, y de ahí se juntan:
         derechas desde donde cuelgan, las dos muñecas se pasaban 2,5 cm cada una al lado de la otra (5 cm metidas una en otra) */
      var A = en(2, 1), Wa = A.b.a, M0 = sobre(DE_PIE_E, { b: { a: [9, Wa[1] - 13, ZM + 4], polo: A.b.polo } });
      M0 = sobre(M0, { mi: manoHacia(M0, 'i', [0, 0.8, 0.6], [-1, 0, 0], 'plana'), md: manoHacia(M0, 'd', [0, 0.8, 0.6], [1, 0, 0], 'plana') });
      return {
        vista: [[24, 12], [78, 12]], isometrico: 'b', clavos: T2,
        posturas: { s: sobre(DE_PIE_E, { b: aLosLados(8), m: SUELTA }), m: M0, a: A, b: en(6.9, 1) },
        inicio: 'a', encuadra: ['s', 'b'],
        pasos: [{ sec: [['s', 0.5], ['m', 0.8, 'entra'], ['a', 0.7, 'sale']], desde: 's' }, { sec: [['b', 2.8, 'suave']], desde: 'a' }, { sec: [['b', 1.9], ['a', 1.8, 'suave']], desde: 'b' }]
      };
    })();

    /* ══════════════════════════════ LA PANTORRILLA ══════════════════════════════ */

    /* las manos en la pared de delante, a la altura del pecho, apoyadas de plano y con los dedos hacia arriba (70-coreografias.js,
       PLANA_PARED): la muñeca, en z = 43,5, y la cara de la pared, a ALTO_MUN de ella */
    var PARED = ['pared', { z: 43.5 + ALTO_MUN, normal: [0, 0, -1], ancho: 130 }], EN_PARED = { a: [17, 120, 43.5], polo: [0.7, -1, -0.5] }, M_PARED = PLANA_PARED;
    var MI_MD = ['mi', 'md'], K_I = ['mi', 'md', 'ti'], K_D = ['mi', 'md', 'td'], K_2 = ['mi', 'md', 'ti', 'td'];
    /* la pierna que no apoya: la rodilla doblada y el pie atrás, en el aire */
    var RECOGIDA = { e: 12, z: 0, c: 76 }, PIE_SUELTO = { tob: 22 };

    /* ══════════ de pie: elevaciones de talón ══════════ */
    var SUBE = 44;        /* «todo lo que pueda» */
    /* a una pierna, con las manos en la pared: levanta un pie; con la rodilla de apoyo estirada y el cuerpo erguido, sube el talón todo lo
       que puede; una pausa, baja despacio; y repite con la otra pierna */
    COREO['elevacion-talon-una-pierna'] = (function () {
      var q = deTalon(SUBE), base = { b: EN_PARED, m: M_PARED };
      var d = sobre(base, { pel: [0, PIE, 0], p: { suelo: [9, 0], abre: 5 } });
      var dq = sobre(base, { pel: [1.2, PIE, 0], pi: { suelo: [9, 0], abre: 5 }, pd: enPunta(-9, 28) });
      var dp = sobre(base, { pel: [2.5, PIE, 0], pi: { suelo: [9, 0], abre: 5 }, pd: enPunta(-9) });
      var a = sobre(base, { pel: [4, PIE, 0], pi: { suelo: [9, 0], abre: 5 }, pd: RECOGIDA, td: PIE_SUELTO });
      var b = sobre(base, { pel: [4, PIE + q[1], q[0]], pi: { suelo: [9, 0], abre: 5, talon: SUBE }, pd: RECOGIDA, td: PIE_SUELTO });
      return {
        vista: [[100, 10], [146, 12]], rastro: 'tli', esfuerzo: [0, 1], clavos: K_I,
        material: [PARED],
        posturas: { d: d, dq: dq, dp: dp, a: a, b: b, dq2: refleja(dq), dp2: refleja(dp), a2: refleja(a), b2: refleja(b) },
        inicio: 'a', encuadra: ['d'],
        rep: [['b', 1.3, 'suave'], ['b', 0.5], ['a', 1.7, 'freno'], ['a', 0.35]],
        pasos: [{ sec: [['d', 0.5, null, K_2], ['dq', 0.2, 'entra', K_2], ['dp', 0.25, 'sale', K_2], ['a', 0.7, 'suave', K_I]], desde: 'd' }, 'rep',
                { sec: [['b', 0.4, null, K_I], ['a', 1.5, 'freno', K_I], ['dp', 0.35, 'suave', K_I], ['dq', 0.12, 'entra', K_2], ['d', 0.13, 'sale', K_2], ['dq2', 0.14, 'entra', K_2], ['dp2', 0.16, 'sale', K_2], ['a2', 0.4, 'suave', K_D], ['b2', 1.2, 'suave', K_D]], desde: 'b' }]
      };
    })();
    /* con bajada a una pierna: sube de puntillas con los dos pies; pasa el peso a una pierna, levanta la otra y aguanta arriba un momento;
       baja despacio sobre esa pierna hasta apoyar el talón; y repite cambiando de lado */
    COREO['elevacion-talones-bajada-una-pierna'] = (function () {
      var q = deTalon(SUBE), base = { b: EN_PARED, m: M_PARED }, pies = function (t) { return { suelo: [9, 0], abre: 5, talon: t }; };
      var d = sobre(base, { pel: [0, PIE, 0], p: pies(0) }), u2 = sobre(base, { pel: [0, PIE + q[1], q[0]], p: pies(SUBE) });
      var u1 = sobre(base, { pel: [4, PIE + q[1], q[0]], pi: pies(SUBE), pd: RECOGIDA, td: PIE_SUELTO });
      var l1 = sobre(base, { pel: [4, PIE, 0], pi: pies(0), pd: RECOGIDA, td: PIE_SUELTO });
      var p1 = sobre(base, { pel: [2.5, PIE, 0], pi: pies(0), pd: enPunta(-9) });           /* el pie que baja se posa por la punta… */
      var q1 = sobre(base, { pel: [1.2, PIE, 0], pi: pies(0), pd: enPunta(-9, 28) });       /* …y rueda hasta el talón */
      return {
        vista: [[100, 10], [146, 12]], rastro: 'tli', esfuerzo: [0, 7], clavos: K_2,
        material: [PARED],
        posturas: { d: d, u2: u2, u1: u1, l1: l1, p1: p1, q1: q1, v1: refleja(u1), m1: refleja(l1), r1: refleja(p1), s1: refleja(q1) },
        inicio: 'u1', encuadra: ['d'],
        rep: [['l1', 2.1, 'freno', K_I], ['p1', 0.3, 'suave', K_I], ['q1', 0.12, 'entra', K_2], ['d', 0.13, 'sale', K_2], ['u2', 1.0, 'suave', K_2], ['v1', 0.8, 'suave', K_D], ['v1', 0.45, null, K_D],
              ['m1', 2.1, 'freno', K_D], ['r1', 0.3, 'suave', K_D], ['s1', 0.12, 'entra', K_2], ['d', 0.13, 'sale', K_2], ['u2', 1.0, 'suave', K_2], ['u1', 0.8, 'suave', K_I], ['u1', 0.45, null, K_I]],
        pasos: [{ sec: [['d', 0.5, null, K_2], ['u2', 1.2, 'suave', K_2]], desde: 'd' }, { sec: [['u1', 0.9, 'suave', K_I]], desde: 'u2' }, 'rep']
      };
    })();

    /* ── en el escalón (20 cm): la parte delantera del pie en el borde, el talón en el aire ── */
    /* (nota 169) el canto del escalón, a 1 cm de la bola del pie (antes, a 2,5: en [0, 19,5]): con el talón 9° por debajo, la suela, que
       baja desde la bola, se metía 0,3 cm en ese canto */
    var ALTO_E = 20, ESCALON = ['escalon', { med: [86, ALTO_E, 40], en: [0, 21] }], Z_PIE = -10;
    function enBorde(x, talon) { return { suelo: [x, Z_PIE], abre: 3, alto: ALTO_E, talon: talon }; }
    /* a una pierna: el otro pie, cruzado por detrás del tobillo del que apoya (va con él: sube y se adelanta lo mismo). Sube el talón tanto
       como le resulte cómodo, una pausa, y baja despacio; y repite con la otra pierna. Los brazos, algo abiertos: aquí no se sujeta a nada */
    COREO['elevacion-talon-una-pierna-escalon'] = (function () {
      var brazos = { b: { e: 17, z: 86, g: 80, c: 16 }, m: SUELTA };
      var en = function (talon) {
        var q = deTalon(talon), P = sobre(brazos, { pel: [4, PIE + ALTO_E + q[1] - 0.4, Z_PIE + q[0]], pi: enBorde(9, talon) }), t = resolver(P).i.tob;
        return sobre(P, { pd: { a: [t[0] - 3.5, t[1] + 6.5, t[2] - 9.5], polo: [-0.5, 0, 1] }, td: { tob: 34 } });
      };
      var d = sobre(brazos, { pel: [0, PIE + ALTO_E - 0.4, Z_PIE], p: enBorde(9, 0) }), a = en(0), b = en(40);
      /* (28-11-2026) el pie que se cruza por detrás del otro tobillo (y el que vuelve al borde) se levanta primero del escalón, de plano
         (d1), con los dos tobillos clavados a ese camino: de un tirón y suelto, la punta bajaba antes de salir y atravesaba el canto
         (3,6 cm). Los tiempos de cada paso son los de antes */
      var d1 = sobre(brazos, { pel: [1.5, PIE + ALTO_E - 0.6, Z_PIE], pi: enBorde(9, 0), pd: { a: [-9, ALTO_E + D.tobillo + 10, Z_PIE - 6], polo: [-0.2, 0, 1] }, td: { punta: [-0.03, -0.12, 0.992], arriba: [0, 0.992, 0.12] } });
      return {
        vista: [[100, 10], [150, 14]], rastro: 'tli', esfuerzo: [0, 1], clavos: ['ti'], enBola: T2,
        material: [ESCALON],
        posturas: { d: d, d1: d1, a: a, b: b, d2: refleja(d1), a2: refleja(a), b2: refleja(b) },
        inicio: 'a', encuadra: ['d'],
        rep: [['b', 1.3, 'suave'], ['b', 0.55], ['a', 1.8, 'freno'], ['a', 0.35]],
        pasos: [{ sec: [['d', 0.5, null, T2], ['d1', 0.55, 'entra', T2], ['a', 0.75, 'sale', T2]], desde: 'd' }, 'rep',
                { sec: [['b', 0.4, null, ['ti']], ['a', 1.5, 'freno', ['ti']], ['d1', 0.3, 'entra', T2], ['d', 0.3, 'sale', T2], ['d2', 0.3, 'entra', T2], ['a2', 0.4, 'sale', T2], ['b2', 1.2, 'suave', ['td']]], desde: 'b' }]
      };
    })();
    /* con una mancuerna en una mano: la otra mano se apoya de plano en la pared, que queda delante, justo pasado el escalón (la muñeca, a
       z = 37,5, y la cara de la pared, a ALTO_MUN de ella). Sube los talones tanto como
       le resulte cómodo, una pausa, y baja despacio hasta notar el estiramiento (los talones, por debajo del escalón) */
    COREO['elevacion-talones-escalon-mancuerna'] = (function () {
      var enPared = { a: [-17, PIE + ALTO_E + 34, 37.5], polo: [-0.7, -1, -0.4] }, K = ['ti', 'td', 'md'];
      var en = function (talon, extra) { var q = deTalon(talon); return sobre({ pel: [0, PIE + ALTO_E + q[1] - 0.4, Z_PIE + q[0]], p: enBorde(10, talon), bi: aLosLados(5), mi: NEUTRA }, extra); };
      var apoyada = { bd: enPared, md: M_PARED };
      return {
        vista: [[104, 10], [152, 14]], rastro: 'tli', esfuerzo: [3], clavos: K, clavosEn: { s: ['ti', 'td'] }, enBola: T2,      /* en s la mano aún cuelga suelta */
        material: [ESCALON, ['pared', { z: 37.5 + ALTO_MUN, normal: [0, 0, -1], ancho: 130 }], ['mancuernas', { lado: 'i' }]],
        posturas: { s: en(0, { bd: aLosLados(8), md: SUELTA }), n: en(0, apoyada), a: en(-9, apoyada), b: en(40, apoyada) },
        inicio: 'b', encuadra: ['s', 'a'],
        rep: [['b', 0.5], ['a', 1.9, 'freno'], ['a', 0.35], ['b', 1.3, 'suave']],
        pasos: ['s', { sec: [['n', 1.0, 'suave', K], ['b', 1.3, 'suave', K]], desde: 's' }, 'rep']        /* la mano va derecha a la pared: no se pasa */
      };
    })();
    /* con barra: la saca del soporte apoyada en la parte alta de la espalda, retrocede y separa los pies a la anchura de la cadera; con el
       pecho alto y las rodillas un poco flexionadas, empuja con la parte delantera de los pies y sube los talones; una pausa arriba, y baja
       despacio. El soporte queda delante: sus ganchos miran hacia él, y al retroceder se aleja de los postes */
    COREO['elevacion-talones-barra'] = (function () {
      var atras = -34, q = deTalon(42), mb = { a: [34, 21, -9], en: 'torax', polo: [0.6, -1, -0.5] }, M = ['mi@1:34', 'md@1:-34'];
      var pies = function (z, t) { return { suelo: [10, z], abre: 6, talon: t || 0 }; }, alta = { hom: [0, -1.5], b: mb, m: PRONO };
      return {
        vista: [[142, 10], [40, 14]], rastro: 'tli', esfuerzo: [0, 1], clavos: ['ti', 'td', 'mi@1:34', 'md@1:-34'],
        material: [['soporte', { z: -6, alto: 128.5, ancho: 56, haciaAtras: true }], ['barra', { ancla: 'torax', en: [0, 23, -9.5], discos: 17 }]],
        posturas: {
          sop: { pel: [0, 82, 0], p: pies(0), b: mb, m: PRONO },
          arr: sobre(alta, { pel: [0, PIE, 0], p: pies(0) }),
          p1: sobre(alta, { pel: [0, PIE - 2.2, atras / 2], pi: pies(0), pd: { suelo: [-10, atras], abre: 6 } }),
          a: sobre(alta, { pel: [0, PIE - 0.6, atras], p: pies(atras) }),
          b: sobre(alta, { pel: [0, PIE - 0.6 + q[1], atras + q[0]], p: pies(atras, 42) })
        },
        inicio: 'a', encuadra: ['sop'],
        rep: [['b', 1.3, 'empuje'], ['b', 0.7], ['a', 1.9, 'freno'], ['a', 0.4]],
        pasos: [{ sec: [['sop', 0.7], ['arr', 0.9, 'suave', M.concat(T2)], ['p1', 0.7, 'suave', M.concat(['ti'])], ['a', 0.7, 'suave', M.concat(['td'])]], desde: 'sop' }, 'rep', 'rep']
      };
    })();

    /* ══════════ sentado: elevaciones de talón ══════════
       En el extremo de un banco (la cadera, a 55 cm del suelo). Con los pies en un bloque o en un escalón bajo, la bola del pie se apoya 3 cm
       dentro de su borde y el talón queda en el aire; la rodilla, en ángulo recto. Lo que se lleva sobre los muslos (una barra, unas
       mancuernas, los codos) sube y baja con las rodillas: en cada postura se coloca sobre el muslo tal como queda */
    var BLOQUE = 10, Z_TOB = 40;                  /* el alto del bloque; y dónde cae el tobillo con la espinilla a plomo */
    /* (nota 169) el canto del bloque, a 1 cm de la bola del pie (antes, a 3): con el talón 15° por debajo del bloque, la suela, que baja
       desde la bola, se metía 0,8 cm en ese canto; con la bola casi en el canto, que es como se apoya, 0,3 */
    function bloque(madera, ancho) { return ['escalon', { med: [ancho || 70, BLOQUE, 24], en: [0, Z_TOB + 12 - 1 + 12], madera: madera }]; }
    function pieEnBloque(x, talon) { return { suelo: [x, Z_TOB], abre: 4, alto: BLOQUE, talon: talon, polo: [0.1, 1, 0.4] }; }
    function pieEnSuelo(x, z, talon) { return { suelo: [x, z == null ? 30 : z], abre: 5, talon: talon || 0, polo: [0.1, 1, 0.4] }; }
    /* el pie que va del suelo al bloque (o vuelve), en el aire: por encima del borde y de plano (28-11-2026) */
    var PIE_AL_BLOQUE = { a: [12, BLOQUE + D.tobillo + 5, 31], polo: [0.1, 1, 0.4] }, PIE_PASA = { punta: [0.07, -0.05, 0.996], arriba: [0, 0.999, 0.05] };
    function sentadoEn(inc, extra) { return sobre({ pel: [0, 55, 0], giro: [0, inc, 0], cab: [-inc * 0.5, 0, 0] }, extra || {}); }
    /* y en un banco bajo (35 cm), con los pies en el suelo: la cadera queda a la altura de las rodillas y la espinilla a plomo, que es como
       las rodillas hacen ángulo recto con los pies planos (en el banco de 44, a Jérôme los muslos le bajan hacia las rodillas) */
    var BANCO_BAJO = ['banco', { en: [0, -20], largo: 96, alto: 35 }], Y_BAJO = D.tobillo + D.pierna;
    function sentadoBajo(inc, extra) { return sobre({ pel: [0, Y_BAJO, 0], giro: [0, inc, 0], cab: [-inc * 0.5, 0, 0] }, extra || {}); }
    function pieBajo(x, talon) { return { suelo: [x, D.muslo], abre: 5, talon: talon || 0, polo: [0.1, 1, 0.4] }; }

    /* con barra: un bloque delante del banco y la barra apoyada sobre los muslos (las manos la sujetan encima); apoya la parte delantera de
       los pies en el bloque; y sube y baja los talones despacio todo lo que puede, sin que los pies se separen del bloque */
    COREO['elevacion-talones-sentado-barra'] = (function () {
      var G = 27, mano = { tipo: 'puno', barra: [1, 0, 0], palma: [0, -1, 0] };
      var con2 = function (piernas) {
        var P = sentadoEn(10, sobre(piernas, { m: mano })), c = puntoEnMuslo(P, 31, 9.4);
        return conAgarre(P, [G, c[1], c[2]], [1, 0.2, -0.8]);
      };
      var s = con2({ p: pieEnSuelo(12, 28) }), f1 = con2({ pi: pieEnBloque(12, 0), pd: reflejo(pieEnSuelo(12, 28)) }), n = con2({ p: pieEnBloque(12, 0) });
      /* (28-11-2026) cada pie pasa al bloque por el aire, por encima de su borde (f0, f2), con los dos tobillos clavados a ese camino: del
         suelo al bloque de un tirón, y con ese pie suelto, la punta atravesaba la esquina del bloque (4 cm). Los tiempos, los de antes */
      var f0 = con2({ pi: PIE_AL_BLOQUE, ti: PIE_PASA, pd: reflejo(pieEnSuelo(12, 28)) }), f2 = con2({ pi: pieEnBloque(12, 0), pd: reflejo(PIE_AL_BLOQUE), td: reflejo(PIE_PASA) });
      return {
        vista: [[70, 10], [26, 16]], rastro: 'tli', esfuerzo: [0, 1], clavos: T2, enBola: T2,
        material: [BANCO_DETRAS, bloque(true), ['barra', { largo: 150, discos: 13 }]],
        posturas: { s: s, f0: f0, f1: f1, f2: f2, n: n, a: con2({ p: pieEnBloque(12, -15) }), b: con2({ p: pieEnBloque(12, 34) }) },
        inicio: 'a', encuadra: ['s'],
        rep: [['b', 1.6, 'suave'], ['b', 0.4], ['a', 1.9, 'freno'], ['a', 0.4]],
        pasos: ['s', { sec: [['f0', 0.45, 'entra'], ['f1', 0.35, 'sale'], ['f2', 0.4, 'entra'], ['n', 0.4, 'sale']], desde: 's' }, 'rep']
      };
    })();
    /* con mancuernas: la parte delantera de los pies, en el borde de un escalón bajo; coloca las mancuernas de pie sobre las rodillas (hasta
       entonces las lleva en las manos, a los lados) y sube los talones tanto como le resulte cómodo; una pausa, y baja despacio */
    var DE_PIE_EN_MANO = { tipo: 'puno', barra: [0, 1, 0], palma: [-1, 0, 0] };      /* la mano que sujeta una mancuerna puesta de pie */
    function mancuernaEnRodilla(P, k, polo) { var c = puntoEnMuslo(P, 33, 7.2 + 13.2, k === 'bd' ? 'd' : 'i'); return conAgarre(P, c, polo || [k === 'bd' ? -1 : 1, -0.6, -0.8], k); }
    COREO['elevacion-talones-sentado-mancuernas'] = (function () {
      var en = function (talon) { var P = sentadoEn(12, { p: pieEnBloque(12, talon), m: DE_PIE_EN_MANO }), c = puntoEnMuslo(P, 33, 7.2 + 13.2); return conAgarre(P, c, [1, -0.6, -0.8]); };
      return {
        vista: [[66, 10], [24, 16]], rastro: 'tli', esfuerzo: [3], clavos: T2, enBola: T2,
        material: [BANCO_DETRAS, ['escalon', { med: [80, BLOQUE, 30], en: [0, Z_TOB + 12 - 3 + 15] }], ['mancuernas']],
        posturas: { s: sentadoEn(4, { p: pieEnBloque(12, 0), b: { e: 11, z: 90, g: 90, c: 5 }, m: NEUTRA }), a: en(0), b: en(34) },
        inicio: 'b', encuadra: ['s', 'a'],
        rep: [['b', 0.5], ['a', 1.8, 'freno'], ['a', 0.35], ['b', 1.3, 'suave']],
        pasos: ['s', { sec: [['a', 1.5, 'suave'], ['a', 0.2], ['b', 1.3, 'suave']], desde: 's' }, 'rep']
      };
    })();
    /* a una pierna: una mancuerna de pie sobre un muslo, y la parte delantera de ese pie en un bloque; sube y baja el talón despacio todo lo
       que puede; al terminar, cambia la mancuerna de lado (se la pasa a la otra mano por delante) y repite con el otro pie */
    COREO['elevacion-talon-sentado-una-pierna'] = (function () {
      /* la mano que no lleva la mancuerna descansa en su muslo; del otro lado se vuelve a colocar (no se refleja: el ladeo de la muñeca
         no es el mismo número en una mano que en la otra) */
      var con1 = function (talon) { return mancuernaEnRodilla(sentadoEn(10, { pi: pieEnBloque(12, talon), pd: reflejo(pieEnSuelo(13, 27)), mi: DE_PIE_EN_MANO }), 'bi'); };
      var en = function (talon) { return enSuMuslo(con1(talon), 'd'); }, alReves = function (talon) { return enSuMuslo(refleja(con1(talon)), 'i'); };
      var s = en(0), a = en(-15), b = en(34);
      /* el cambio: los dos pies en el suelo y la mancuerna en el centro, por encima de los muslos; primero la tiene la izquierda (x) y, en
         el mismo sitio, la coge la derecha (x2) */
      var medio = [0, 82, 27], centro = sentadoEn(10, { p: pieEnSuelo(13, 27), m: DE_PIE_EN_MANO });
      var x = conAgarre(conAgarre(centro, medio, [1, -0.6, -0.6], 'bi'), medio, [-1, -0.6, -0.6], 'bd');
      /* (28-11-2026) el pie que deja el bloque, y el que va a él, pasa por el aire por encima de su borde (sx, sx2: con las manos ya en
         el centro), con los dos tobillos clavados a ese camino: de un tirón y suelto, la punta atravesaba la esquina del bloque (4 cm) */
      var sx = sobre(x, { pi: PIE_AL_BLOQUE, ti: PIE_PASA }), sx2 = sobre(x, { pd: reflejo(PIE_AL_BLOQUE), td: reflejo(PIE_PASA) });
      return {
        vista: [[62, 10], [-30, 16]], rastro: 'tli', esfuerzo: [0, 1], clavos: T2, enBola: T2,
        material: [BANCO_DETRAS, bloque(true), ['mancuernas', { lado: 'i', otra: 'd', reposo: {}, reposoEn: ['x2', 'sx2', 's2', 'b2'] }]],
        posturas: { s: s, a: a, b: b, sx: sx, x: x, x2: x, sx2: sx2, s2: alReves(0), b2: alReves(34) },
        inicio: 'a', encuadra: ['s'],
        rep: [['b', 1.6, 'suave'], ['b', 0.35], ['a', 1.9, 'freno'], ['a', 0.35]],
        pasos: ['s', 'rep', { sec: [['s', 0.5, 'suave'], ['sx', 0.45, 'entra'], ['x', 0.45, 'sale'], ['x2', 0.05, null], ['sx2', 0.45, 'entra'], ['s2', 0.45, 'sale'], ['b2', 1.3, 'suave']], desde: 'a' }]
      };
    })();
    /* sin peso: sentado, con las rodillas en ángulo recto y los pies en el suelo; sube los talones cargando el peso sobre la base de los
       dedos gordos y los baja, a un ritmo cómodo; para aumentar la carga, apoya los codos en las rodillas y empuja hacia abajo */
    COREO['elevacion-talones-sentado'] = (function () {
      var en = function (talon) { return enSusMuslos(sentadoBajo(4, { p: pieBajo(12, talon) })); };          /* las manos, sobre los muslos */
      /* los codos, sobre los muslos junto a las rodillas (el codo, a 11,7 del eje del muslo): el tronco se inclina lo justo (se busca) */
      var conCodos = function (talon) {
        var piernas = { p: pieBajo(12, talon), m: SUELTA }, C = puntoEnMuslo(sentadoBajo(0, piernas), 35, 11.7);
        var inc = busca(function (g) { return largo(menos(resolver(sentadoBajo(g, piernas)).i.hom, C)); }, D.brazo, 10, 75), P = sentadoBajo(inc, sobre(piernas, { cab: [-inc * 0.6, 0, 0] }));
        return sobre(P, { b: flexion(P, C, 62, [-0.45, -0.25, 1]) });
      };
      return {
        vista: [[68, 10], [24, 16]], rastro: 'tli', esfuerzo: [0], clavos: T2,
        posturas: { a: en(0), b: en(33), c: conCodos(0), d: conCodos(33) },
        material: [BANCO_BAJO],
        rep: [['b', 1.0, 'suave'], ['b', 0.3], ['a', 1.2, 'suave'], ['a', 0.3]],
        pasos: ['a', 'rep', { sec: [['c', 1.2, 'suave'], ['d', 1.1, 'suave'], ['d', 0.45], ['c', 1.5, 'freno'], ['c', 0.3], ['d', 1.1, 'suave']], desde: 'a' }]
      };
    })();

    /* ══════════ el tibial: la punta del pie se levanta y el talón no se mueve ══════════
       enTalon(k, [x, z], g, abre): la pierna y el pie del lado k con el pie apoyado solo en el talón y la punta levantada g grados (gira
       sobre el canto de atrás del tacón); [x, z], dónde cae el tobillo con el pie plano */
    function enTalon(k, xz, g, abre) {
      var sg = k === 'i' ? 1 : -1, a = sg * (abre || 0) * RAD, pt = [Math.sin(a), 0, Math.cos(a)], c = Math.cos(g * RAD), sn = Math.sin(g * RAD);
      var canto = [xz[0] - pt[0] * 6.5, 0, xz[1] - pt[2] * 6.5], punta = [pt[0] * c, sn, pt[2] * c], arriba = [-pt[0] * sn, c, -pt[2] * sn];
      var tob = mas(canto, mas(por(punta, 6.5), por(arriba, D.tobillo)));
      tob[1] -= bajoZapa({ suela: menos(tob, por(arriba, D.tobillo)), punta: punta, arriba: arriba, flex: 0 }, k);       /* que el tacón, tal como se dibuja, toque el suelo justo */
      return { a: tob, punta: punta, arriba: arriba };
    }
    function piesEnTalon(x, z, g, abre, polo) {
      var i = enTalon('i', [x, z], g, abre), d = enTalon('d', [-x, z], g, abre);
      return { pi: { a: i.a, polo: polo }, pd: { a: d.a, polo: polo && [-polo[0], polo[1], polo[2]] }, ti: { punta: i.punta, arriba: i.arriba }, td: { punta: d.punta, arriba: d.arriba } };
    }
    /* de pie: erguido, levanta la parte delantera de los pies y se queda apoyado solo en los talones; y la baja despacio */
    COREO['elevacion-tibial-de-pie'] = (function () {
      var G = 20, t = enTalon('i', [10, 0], G, 6).a;
      return {
        vista: [[84, 10], [34, 12]], rastro: 'dpi', esfuerzo: [0, 1], clavos: T2,
        posturas: {
          a: { pel: [0, PIE, 0], p: { suelo: [10, 0], abre: 6 } },
          b: sobre({ pel: [0, PIE + t[1] - D.tobillo - 0.15, t[2] - 0.4], giro: [0, 2.5, 0], cab: [-2, 0, 0], b: { e: 8, z: 30, g: 70, c: 12 }, m: SUELTA }, piesEnTalon(10, 0, G, 6))
        },
        rep: [['b', 0.9, 'suave'], ['b', 0.45], ['a', 1.6, 'freno'], ['a', 0.4]],
        pasos: ['a', 'rep']
      };
    })();
    /* sentado: con los pies planos, levanta las puntas sin despegar los talones y las baja, en un golpeteo continuo */
    COREO['toques-puntas-sentado'] = (function () {
      var polo = [0.1, 1, 0.4], base = sentadoBajo(4);
      return {
        vista: [[68, 10], [24, 16]], rastro: 'dpi', esfuerzo: [0], clavos: T2,
        material: [BANCO_BAJO],
        posturas: { a: enSusMuslos(sobre(base, { p: pieBajo(12) })), b: enSusMuslos(sobre(base, piesEnTalon(12, D.muslo, 17, 5, polo))) },
        rep: [['b', 0.24, 'sale'], ['a', 0.24, 'entra'], ['a', 0.08]],
        pasos: ['a', 'rep']
      };
    })();

    /* ══════════ los saltos ══════════ */
    /* los pogo altos: como los pogo (los pies separados, las rodillas casi estiradas), pero buscando altura; se impulsa con los tobillos,
       sin apoyar los talones, y los contactos con el suelo son lo más breves posible */
    COREO['saltos-pogo-altos'] = {
      vista: [72, 0], rastro: 'tli', esfuerzo: [1], zoom: 0.94,
      posturas: {
        a: { p: { suelo: [12, 0], abre: 5 }, b: aLosLados(26), m: SUELTA },
        q: { pel: [0, PIE + 0.6, 3.4], p: { suelo: [12, 0], abre: 5, talon: 22 }, b: aLosLados(48), m: SUELTA },
        s: { pel: [0, PIE + 24, 3.4], p: { e: 3, z: 0, c: 8 }, t: { tob: 50 }, b: aLosLados(72), m: SUELTA }
      },
      inicio: 'q', encuadra: ['a'],
      rep: [['q', 0.11, null, T2], ['s', 0.21, 'sale', []], ['q', 0.21, 'entra', []]],
      pasos: ['a', 'rep', 'rep']
    };
    /* los pogo laterales: sobre la parte delantera de los pies, se desplaza hacia un lado con saltos cortos y rápidos (12 de 13 cm), sin
       apoyar los talones; y, al terminar el tramo, vuelve saltando en sentido contrario */
    COREO['saltos-pogo-laterales'] = (function () {
      var N = 12, DX = 13, P = {}, ida = [], vuelta = [], k;
      var en = function (x) { return { pel: [x, PIE + 1.6, 3.6], pi: { suelo: [x + 10, 0], abre: 5, talon: 24 }, pd: { suelo: [x - 10, 0], abre: 5, talon: 24 }, b: aLosLados(40), m: SUELTA }; };
      var aire = function (x) { return { pel: [x, PIE + 10, 3.6], p: { e: 3, z: 0, c: 7 }, t: { tob: 36 }, b: aLosLados(50), m: SUELTA }; };
      for (k = 0; k <= N; k++) { P['q' + k] = en(k * DX); if (k < N) P['s' + k] = aire((k + 0.5) * DX); }
      for (k = 0; k < N; k++) ida.push(['q' + k, 0.1, null, T2], ['s' + k, 0.15, 'sale', []], ['q' + (k + 1), 0.15, 'entra', []]);
      for (k = N; k > 0; k--) vuelta.push(['q' + k, 0.1, null, T2], ['s' + (k - 1), 0.15, 'sale', []], ['q' + (k - 1), 0.15, 'entra', []]);
      var T = N * 0.4;
      return {
        vista: [[12, 8], [-62, 10]], rastro: 'tli', esfuerzo: [],
        posturas: P, inicio: 'q0',
        rep: ida.concat(vuelta),
        pasos: ['q0', { sec: ida, desde: 'q0' }, { rep: T }]
      };
    })();
    /* laterales a una pierna: apoyado en una pierna, se impulsa hacia un lado y cae sobre la otra; recupera el equilibrio antes de saltar de
       nuevo hacia el lado contrario. Los apoyos, a 30 cm a cada lado del centro */
    COREO['saltos-laterales-una-pierna'] = (function () {
      var X = 30;
      /* de pie sobre la izquierda (eI), cargando para saltar o recibiendo la caída (cI) y en el aire yendo hacia su derecha (vD) */
      var eI = { pel: [X - 5, PIE - 4, -2], giro: [0, 8, 0], cab: [-5, 0, 0], pi: { suelo: [X, 0], abre: 6 }, pd: { e: 4, z: 0, c: 66 }, td: { tob: 20 },
                 bi: { e: 14, z: 70, g: 80, c: 34 }, bd: { e: 12, z: 60, g: 80, c: 40 }, m: SUELTA };
      var cI = { pel: [X - 8, PIE - 15, -8], giro: [0, 20, 0], col: [4, 0, 0], cab: [-14, 0, 0], pi: { suelo: [X, 0], abre: 6, polo: [0.2, 0.1, 1] }, pd: { e: -8, z: 0, c: 74 }, td: { tob: 24 },
                 bi: { e: 30, z: 150, g: 40, c: 50 }, bd: { e: 34, z: 20, g: 60, c: 62 }, m: SUELTA };
      var vD = { pel: [0, PIE + 10, -2], giro: [0, 8, -6], cab: [-5, 0, 0], pi: { a: [20, 22, -6], polo: [0.2, 0, 1] }, ti: { tob: 34 }, pd: { a: [-21, 20, 2], polo: [-0.2, 0.1, 1] }, td: { tob: 0 },
                 bi: { e: 30, z: 90, g: 70, c: 30 }, bd: { e: 28, z: 80, g: 70, c: 34 }, m: SUELTA };
      /* el despegue: la pierna que empuja, casi estirada y ya de puntillas (el otro pie sigue en el aire) */
      var dI = { pel: [X - 13, PIE + 2, -4], giro: [0, 12, -8], cab: [-8, 0, 0], pi: { suelo: [X, 0], abre: 6, talon: 46 }, pd: { e: 6, z: 30, c: 60 }, td: { tob: 0 },
                 bi: { e: 30, z: 120, g: 60, c: 40 }, bd: { e: 30, z: 50, g: 70, c: 46 }, m: SUELTA };
      var eD = refleja(eI), cD = refleja(cI), vI = refleja(vD), dD = refleja(dI), I = ['ti'], Dd = ['td'];
      return {
        vista: [[10, 10], [-66, 12]], rastro: 'pel', esfuerzo: [2, 8],
        posturas: { eI: eI, cI: cI, dI: dI, vD: vD, eD: eD, cD: cD, dD: dD, vI: vI },
        inicio: 'eI',
        rep: [['eI', 0.7, null, I], ['cI', 0.3, 'suave', I], ['dI', 0.18, 'entra', I], ['vD', 0.15, 'lineal', []], ['cD', 0.24, 'entra', []], ['eD', 0.5, 'suave', Dd],
              ['eD', 0.7, null, Dd], ['cD', 0.3, 'suave', Dd], ['dD', 0.18, 'entra', Dd], ['vI', 0.15, 'lineal', []], ['cI', 0.24, 'entra', []], ['eI', 0.5, 'suave', I]],
        pasos: [{ sec: [['eD', 0.6, null, Dd], ['cD', 0.3, 'suave', Dd], ['dD', 0.18, 'entra', Dd], ['vI', 0.15, 'lineal', []], ['cI', 0.24, 'entra', []], ['eI', 0.5, 'suave', I]], desde: 'eD' }, 'rep']
      };
    })();

    /* ══════════ los estiramientos de la pantorrilla ══════════ */
    /* el sóleo, en la pared: como en el del gemelo (una pierna atrás, con el talón en el suelo y la rodilla estirada); dobla ligeramente la
       rodilla de atrás (de 165° a 148°) sin despegar el talón; mantiene, y cambia de pierna (junta los pies y lleva atrás el otro) */
    COREO['estiramiento-soleo-pared'] = (function () {
      var base = { b: EN_PARED, m: M_PARED }, del = { suelo: [10, 24], abre: 0, polo: [0, 0.2, 1] }, det = { suelo: [-10, -33], abre: 0, polo: [0, 0, 1] };
      var a = sobre(base, { pel: [0, 79.5, -3.5], giro: [0, 12, 0], pi: del, pd: det }), b = sobre(base, { pel: [0, 76.5, -2.5], giro: [0, 13, 0], pi: del, pd: det });
      var m = sobre(base, { pel: [0, PIE - 1, 21], pi: { suelo: [10, 24], abre: 0 }, pd: { suelo: [-10, 24], abre: 0 } });
      /* el pie de atrás viene a juntarse (y el otro irá atrás) pasando por el aire */
      var n = sobre(base, { pel: [1.5, PIE - 2.5, 10], giro: [0, 6, 0], pi: del, pd: { a: [-10, 15, -6], polo: [0, 0.1, 1] }, td: { punta: [0, -0.2, 0.98], arriba: [0, 0.98, 0.2] } });
      return {
        vista: [[100, 10], [146, 12]], isometrico: 'b', clavos: K_2,
        material: [PARED],
        posturas: { a: a, b: b, n: n, m: m, n2: refleja(n), a2: refleja(a), b2: refleja(b) },
        inicio: 'a', encuadra: ['b'],
        pasos: ['a', { sec: [['b', 1.7, 'suave']], desde: 'a' },
                { sec: [['b', 0.5], ['a', 0.6, 'suave'], ['n', 0.4, 'entra', K_I], ['m', 0.35, 'sale', K_I], ['n2', 0.35, 'entra', K_D], ['a2', 0.4, 'sale', K_D], ['b2', 1.2, 'suave']], desde: 'b' }]
      };
    })();
    /* el sóleo, en un escalón: apoya un pie entero en el escalón, mirando hacia delante; sin despegar el talón, lleva la rodilla hacia delante;
       mantiene, y repite con la otra pierna. Las manos, en la cintura (sujetarse es «si lo necesita») */
    COREO['estiramiento-soleo-escalon'] = (function () {
      var cintura = { b: { a: [16, 13, 6], en: 'pelvis', polo: [1, 0, -0.3] }, m: SUELTA };      /* en la cintura, por encima del pliegue de la cadera: al subir la rodilla, el muslo no les llega */
      var enEsc = { suelo: [10, 26], abre: 2, alto: ALTO_E, polo: [0, 0.2, 1] }, atras = { suelo: [-10, -8], abre: 4 };
      var s = sobre(cintura, { pel: [0, PIE, -8], pi: { suelo: [10, -8], abre: 4 }, pd: atras });
      var a = sobre(cintura, { pel: [0, PIE - 2, 3], pi: enEsc, pd: atras }), b = sobre(cintura, { pel: [0, 81.7, 14.8], giro: [0, 4, 0], pi: enEsc, pd: atras });
      /* (28-11-2026) el pie que sube al escalón, y el que baja de él, pasa por el aire por delante del canto (r), con los dos tobillos
         clavados a ese camino: de la postura de abajo a la de arriba de un tirón, y con ese pie suelto, la zapatilla atravesaba el
         escalón (la punta, hasta 14 cm dentro). Los tiempos de cada paso son los de antes */
      var r = sobre(cintura, { pel: [-1.5, PIE - 0.6, -6.5], giro: [0, 2, 0], pd: atras, pi: { a: [10, ALTO_E + 14, -4], polo: [0.05, 0.2, 1] }, ti: { punta: [0.03, -0.06, 0.998], arriba: [0, 0.998, 0.06] } });
      return {
        vista: [[96, 10], [40, 14]], isometrico: 'b', clavos: T2,
        /* (nota 81) «sujétese a la barandilla o a la pared si lo necesita»: la barandilla, a su derecha y a mano (al otro lado de la cámara) */
        material: [['escalon', { med: [86, ALTO_E, 40], en: [0, 36] }], ['barandilla', { de: [-50, -56], a: [-50, 74], alto: 94 }]],
        posturas: { s: s, r: r, a: a, b: b, r2: refleja(r), a2: refleja(a), b2: refleja(b) },
        inicio: 's', encuadra: ['b'],
        pasos: [{ sec: [['s', 0.5], ['r', 0.6, 'entra'], ['a', 0.7, 'sale']], desde: 's' }, { sec: [['b', 2.0, 'suave']], desde: 'a' },
                { sec: [['b', 0.5], ['a', 0.8, 'suave'], ['r', 0.4, 'entra'], ['s', 0.4, 'sale'], ['r2', 0.45, 'entra'], ['a2', 0.45, 'sale'], ['b2', 1.4, 'suave']], desde: 'b' }]
      };
    })();
    /* con toalla, sentado en el suelo: una pierna estirada (la otra, recogida, con el pie en el suelo) y una toalla por la planta del pie, con
       un extremo en cada mano; tira suavemente de ella hacia sí, con la rodilla recta (la punta del pie viene 20°); mantiene, y cambia de
       pierna: se inclina, saca la toalla, estira la otra pierna y se la pasa por la planta */
    COREO['estiramiento-pantorrilla-toalla'] = (function () {
      var Y = 10.5, Z_T = 77.8, recta = { a: [10, 7, Z_T], polo: [0, 1, 0] }, recogida = { suelo: [-15, 33], abre: 12, polo: [-0.35, 1, 0.2] };
      var pie = function (g) { var c = Math.cos(g * RAD), sn = Math.sin(g * RAD); return { punta: [0, c, -sn], arriba: [0, -sn, -c] }; };      /* la punta, hacia arriba y g grados hacia él */
      var puno = { tipo: 'puno', barra: [0, 0.35, 1], palma: [-1, 0, 0] };
      var sentado = function (inc, g, mano, extra) { return sobre({ pel: [0, Y, 0], giro: [0, inc, 0], pi: recta, ti: pie(g), pd: recogida, m: puno, b: { a: mano, polo: [1, -0.6, -0.3] } }, extra || {}); };
      /* la bola del pie (por donde pasa la toalla) y la mano que deja la toalla igual de larga cuando el pie viene */
      var bola = function (P) { var L = resolver(P).i; return mas(L.suela, mas(por(L.punta, 12.5), por(L.arriba, -0.9))); };
      var M0 = [13, 31, 45], a = sentado(2, -8, M0);
      var tira = function (z) { var P = sentado(-3, 12, [13, 33, z], { cab: [3, 0, 0] }); return largo(menos(bola(P), resolver(P).i.agarre)); };
      var l1 = largo(menos(bola(a), resolver(a).i.agarre)), zb = busca(tira, l1, 20, 46), b = sentado(-3, 12, [13, 33, zb], { cab: [3, 0, 0] });
      /* a quitarla y a ponerla: inclinado sobre la pierna estirada, con una mano a cada lado del pie */
      var alPie = function (lado) {
        var x = lado * 10, P = { pel: [0, Y, 0], giro: [0, 52, 0], col: [26, 0, 0], cab: [-18, 0, 0], m: puno };
        P[lado > 0 ? 'pi' : 'pd'] = { a: [x, 7, Z_T], polo: [0, 1, 0] }; P[lado > 0 ? 'ti' : 'td'] = pie(-8);
        P[lado > 0 ? 'pd' : 'pi'] = { suelo: [-lado * 15, 33], abre: 12, polo: [-lado * 0.35, 1, 0.2] };
        P.bi = { a: [x + 8.5, 17, Z_T + 1], polo: [1, 0.4, -0.2] }; P.bd = { a: [x - 8.5, 17, Z_T + 1], polo: [-1, 0.4, -0.2] };
        return P;
      };
      var yI = alPie(1), yD = alPie(-1);
      /* entre una pierna y otra: las dos a medio doblar, y la toalla tendida entre las manos */
      var x = { pel: [0, Y, 0], giro: [0, 30, 0], col: [14, 0, 0], cab: [-10, 0, 0], m: puno, pi: { a: [12, 12.5, 60], polo: [0.2, 1, 0] }, ti: pie(-40), pd: { a: [-12, 12.5, 60], polo: [-0.2, 1, 0] }, td: pie(-40),
                bi: { a: [12, 30, 52], polo: [1, -0.4, -0.3] }, bd: { a: [-12, 30, 52], polo: [-1, -0.4, -0.3] } };
      var EN_I = ['a', 'b'], EN_D = ['yD', 'a2', 'b2'], EN_M = ['yI', 'x'];
      return {
        vista: [[74, 14], [20, 22]], isometrico: 'b',
        material: [['toallas', { ancho: 6, tiras: [{ de: 'pie-i', a: 'i', cola: 9, en: EN_I }, { de: 'pie-i', a: 'd', cola: 9, en: EN_I },
                                                    { de: 'pie-d', a: 'i', cola: 9, en: EN_D }, { de: 'pie-d', a: 'd', cola: 9, en: EN_D }, { de: 'mano-d', a: 'i', cola: 9, en: EN_M }] }]],
        posturas: { a: a, b: b, yI: yI, x: x, yD: yD, a2: refleja(a), b2: refleja(b) },
        inicio: 'a', encuadra: ['b', 'yI'],
        pasos: ['a', { sec: [['b', 2.1, 'suave']], desde: 'a' },
                { sec: [['b', 0.3], ['yI', 0.8, 'suave'], ['x', 0.65, 'suave'], ['yD', 0.6, 'suave'], ['a2', 0.7, 'suave'], ['b2', 1.15, 'suave']], desde: 'b' }]
      };
    })();
    /* el tibial anterior, de rodillas: las rodillas a la anchura de la cadera y los empeines en el suelo, con los dedos hacia atrás; con el
       tronco erguido, lleva la cadera despacio hacia los talones y apoya las yemas de los dedos en el suelo por detrás; mantiene y, si nota
       molestias en las rodillas, sale despacio */
    COREO['estiramiento-tibial-rodillas'] = (function () {
      var k = arrodillado(0, 0, { b: aLosLados(8), m: SUELTA });
      /* sentado en los talones: la cadera, a 22,5 cm del suelo. Las manos bajan por detrás hasta el suelo: el tronco se echa atrás lo justo
         (se busca) para que las yemas lleguen */
      var ATRAS = 36.2, mano = { tipo: 'abierta', palma: [0, 0, 1] }, Q = [23, D.dedos * 0.16 + 1.2, -ATRAS - 27];
      var P = function (g) { return arrodillado(ATRAS, -g, { hom: [-2.5, -2], cab: [g * 0.6, 0, 0], m: mano }); };
      var g = busca(function (q) { return largo(menos(resolver(P(q)).i.hom, Q)); }, D.brazo + D.antebrazo + D.dedos - 0.9, -8, 30);
      var e = estirado(P(g), Q, 'b', 0.6, [1, 0.2, -0.6]);
      /* de arrodillado a sentado en los talones (y de vuelta), la cadera gira sobre las rodillas, que están en el suelo, en z = 0 */
      var posturas = { k: k, e: e }, K = [5.5, 0], baja = porArco(posturas, 'ke', k, e, 'e', 2, 2.6, K), sube = porArco(posturas, 'ek', e, k, 'k', 2, 2.4, K);
      return {
        vista: [[96, 12], [146, 16]], isometrico: 'e',
        posturas: posturas,
        inicio: 'k', encuadra: ['e'],
        pasos: ['k', { sec: baja, desde: 'k' }, { sec: [['e', 3.6]].concat(sube), desde: 'e' }]
      };
    })();
    /* el tobillo, sentado: erguido en un banco, sujeto al asiento con las manos; estira una pierna y la levanta del suelo; lleva la punta del
       pie hacia delante y después hacia sí; y repite con la otra pierna */
    COREO['estiramiento-tobillo-sentado'] = (function () {
      var asiento = { a: [15.5, 46.5, 3], polo: [1, 0.1, -0.8] }, agarra = { tipo: 'puno', barra: [0, 0, 1], palma: [-1, 0, 0] };
      var base = sentadoEn(0, { b: asiento, m: agarra }), suelo = pieEnSuelo(12, 30), alta = { a: [11, 46, 77.2], polo: [0, 1, 0] };
      var con2 = function (tob) { return sobre(base, { pi: alta, ti: { tob: tob }, pd: reflejo(suelo) }); };
      var s = sobre(base, { p: suelo }), l = con2(8), p = con2(46), d = con2(-18);
      return {
        vista: [[72, 10], [26, 16]],
        material: [BANCO_DETRAS],
        posturas: { s: s, l: l, p: p, d: d, l2: refleja(l), p2: refleja(p), d2: refleja(d) },
        inicio: 's', encuadra: ['p'],
        pasos: ['s', { sec: [['l', 1.5, 'suave']], desde: 's' },
                { sec: [['p', 0.9, 'suave'], ['p', 0.3], ['d', 1.0, 'suave'], ['d', 0.3], ['l', 0.35, 'suave'], ['s', 0.6, 'suave'], ['l2', 0.8, 'suave'], ['p2', 0.8, 'suave']], desde: 'l' }]
      };
    })();
    /* ══════════ el bloque 20 (28-11-2026): sin material ══════════
       Las manos (abrir y cerrar, el tirón con los dedos enganchados) y la pantorrilla sin material: de puntillas y de talones, el saltador
       alto sin salto y los saltos en el sitio (el medio salto de tijera, con giro, cruzando los pies y a la pata coja). */
    (function () {
      var NADA = [], PIES_E = { p: { suelo: [10, 0], abre: 6 } }, QUIETO = { b: aLosLados(8), m: SUELTA };
      var T = function (n, d, k, c) { return c ? [n, d, k || null, c] : [n, d, k || null]; };
      var dura = function (q) { return q.reduce(function (x, y) { return x + y[1]; }, 0); };
      /* abrir y cerrar las manos: delante de los hombros, con las palmas al frente; se abren del todo, con los dedos separados, y se cierran */
      COREO['abrir-cerrar-manos'] = (function () {
        var arriba = function (tipo) { return sobre(PIES_E, { b: { a: [27, 15.5, 17], en: 'torax', polo: [0.6, -1, -0.2] }, m: { tipo: tipo, palma: [0, 0, 1] } }); };
        return {
          /* (nota 173, auditoría V13: «añadir una toma de detalle a los dedos») todo el ejercicio está en los dedos y de cuerpo entero
             una mano medía 36 px de los 400 del cuadro: va en plano medio (de la cadera para arriba; 60-director.js, encuadrar) */
          vista: [[14, 10], [-48, 12]], rastro: 'manos', plano: 'medio',
          /* (de pie, las palmas van dichas, hacia dentro: sin decir, a medio camino la mano pasaba de golpe a mirar al frente, 98° en un cuadro) */
          posturas: { s: sobre(sobre(PIES_E, QUIETO), { mi: { tipo: 'suelta', palma: [-1, 0, 0] }, md: { tipo: 'suelta', palma: [1, 0, 0] } }), a: arriba('separados'), b: arriba('puno') }, inicio: 'a', encuadra: ['s'],
          rep: [['b', 0.55, 'suave'], ['b', 0.35], ['a', 0.55, 'suave'], ['a', 0.35]],
          pasos: [{ sec: [['s', 0.6], ['a', 1.5, 'suave']], desde: 's' }, 'rep']
        };
      })();
      /* el tirón isométrico: los dedos de una mano, enganchados con los de la otra delante del pecho; las manos intentan separarse tirando
         hacia fuera, sin soltarse; y los hombros, relajados y bajos. No se mueve casi nada: los codos se abren un poco */
      COREO['tiron-dedos-enganchados'] = (function () {
        var gancho = function (x, hom, polo) {
          return sobre(PIES_E, { hom: hom, b: { a: [x, 14, 21], en: 'torax', polo: polo }, mi: { tipo: 'puno', palma: [0, -1, 0] }, md: { tipo: 'puno', palma: [0, 1, 0] } });
        };
        return {
          vista: [[16, 10], [-52, 14]], isometrico: 'c', clavos: ['ti', 'td'],
          posturas: { s: sobre(PIES_E, QUIETO), a: gancho(8.4, [0, 0], [1, -0.35, -0.1]), b: gancho(9, [0.6, -1.2], [1, -0.1, -0.25]), c: gancho(9, [-1.6, -1.2], [1, -0.2, -0.25]) },
          inicio: 'a', encuadra: ['s'],
          pasos: [{ sec: [['s', 0.6], ['a', 1.7, 'suave']], desde: 's' }, { sec: [['b', 1.5, 'empuje']], desde: 'a' }, { sec: [['c', 1.5, 'suave']], desde: 'b' }]
        };
      })();
      /* de puntillas y de talones: sube a las puntas de los pies y mantiene; después apoya solo los talones, con las puntas levantadas, y
         mantiene; y alterna. De talones, el pie gira sobre su talón.
         (29-11-2026, bloque 21) El apoyo «por si necesita apoyarse» es una silla, a su izquierda y con el respaldo a mano (la ficha decía
         «una mesa o una barandilla»; Jerome: la silla es lo que todos tienen en casa, y una mesa es más alta e incómoda). No la toca.
         (Nota 81) La ficha ya lo dice, en los once idiomas: «junto a una silla firme» (Jerome: «si se puede hacer con silla cambia el texto») */
      COREO['equilibrio-puntillas-talones'] = (function () {
        var G = 36, q = deTalon(G), TH = 17 * RAD, X = 10;
        var a = sobre({ pel: [0, PIE, 0], p: { suelo: [X, 0], abre: 5 } }, QUIETO);
        var p = sobre({ pel: [0, PIE + q[1], q[0]], p: { suelo: [X, 0], abre: 5, talon: G } }, { b: aLosLados(14), m: SUELTA });
        /* de talones: el punto del talón no se mueve; el tobillo queda sobre él (6 cm por delante y 8 por encima, girados) */
        var zt = -D.talon + D.talon * Math.cos(TH) - D.tobillo * Math.sin(TH), yt = D.talon * Math.sin(TH) + D.tobillo * Math.cos(TH);
        var t = { pel: [0, PIE + yt - D.tobillo - 1.6, zt - 4.5], giro: [0, 7, 0], cab: [-5, 0, 0], p: { a: [X, yt, zt], polo: [0, 0.1, 1] },
                  t: { punta: [0, Math.sin(TH), Math.cos(TH)], arriba: [0, Math.cos(TH), -Math.sin(TH)] }, b: { e: 22, z: 20, g: 0, c: 14 }, m: SUELTA };
        return {
          vista: [[-62, 10], [-18, 12]], rastro: 'tli', clavos: ['ti', 'td'], material: [['silla', { en: [60, 24], rumbo: 90 }]],
          posturas: { a: a, p: p, t: t }, inicio: 'a',
          rep: [['p', 1.2, 'suave'], ['p', 1.7], ['a', 0.9, 'suave'], ['t', 1.0, 'suave'], ['t', 1.7], ['a', 0.9, 'suave']],
          pasos: ['a', { sec: [['p', 1.3, 'suave']], desde: 'a' }, { rep: 2.9 }]
        };
      })();
      /* el saltador alto sin salto: algo inclinado y con las rodillas un poco flexionadas; los brazos van al frente hasta la horizontal mientras
         suben un poco los talones; después se balancean por encima de la cabeza; y vuelve bajando los talones */
      COREO['saltador-alto-sin-salto'] = (function () {
        var sp = function (g) { return { suelo: [10, 0], abre: 6, talon: g || 0 }; }, br = function (e, c) { return { b: { e: e, z: e < 0 ? -10 : 8, g: 0, c: c == null ? 16 : c }, m: { tipo: 'suelta', palma: [-1, 0, 0] } }; };
        var q1 = deTalon(16), q2 = deTalon(30);
        var a = sobre({ pel: [0, 81.5, -5.5], giro: [0, 14, 0], cab: [-10, 0, 0], p: sp() }, { b: aLosLados(12), m: SUELTA });
        var b = sobre({ pel: [0, PIE + q1[1] - 3, q1[0] - 2.5], giro: [0, 9, 0], cab: [-6, 0, 0], p: sp(16) }, br(90, 14));
        var c = sobre({ pel: [0, PIE + q2[1] - 1, q2[0] - 1], giro: [0, 3, 0], cab: [-8, 0, 0], p: sp(30) }, br(168, 14));
        return {
          vista: [[-64, 10], [-22, 12]], rastro: 'manos', esfuerzo: [0, 2], clavos: ['ti', 'td'],
          posturas: { a: a, b: b, c: c }, inicio: 'a',
          rep: [['b', 0.8, 'suave'], ['b', 0.25], ['c', 0.75, 'suave'], ['c', 0.35], ['a', 1.1, 'suave'], ['a', 0.4]],
          pasos: ['a', { sec: [['b', 0.9, 'suave']], desde: 'a' }, { rep: 1.05 }]
        };
      })();

      /* ── los saltos en el sitio ──
         De una postura de pie a otra: cede (q), sube a las puntas (p), va por el aire sin nada clavado (v) y cae sobre las puntas de la otra (p),
         cede (q) y se endereza. Cada postura de pie dice dónde va cada pie ([x, z]), hacia dónde mira la cadera y qué hacen los brazos. */
      function dePie2(pi, pd, o) {
        o = o || {};
        var g = deTalon(o.talon || 0), r = (o.rumbo || 0) * RAD, cx = (pi[0] + pd[0]) / 2 + (o.dx || 0), cz = (pi[1] + pd[1]) / 2 + (o.dz || 0);
        return sobre({ pel: [cx + g[0] * Math.sin(r), PIE - (o.baja || 0) + g[1], cz + g[0] * Math.cos(r)], giro: [o.rumbo || 0, o.inc || 0, 0],
                       pi: { suelo: pi, abre: o.abre == null ? 5 : o.abre, talon: o.talon || 0 }, pd: { suelo: pd, abre: o.abre == null ? 5 : o.abre, talon: o.talon || 0 } }, o.extra || QUIETO);
      }
      function enAire(pi, pd, alto, o) {
        o = o || {};
        return sobre({ pel: [(pi[0] + pd[0]) / 2 + (o.dx || 0), PIE + alto - 0.8, (pi[1] + pd[1]) / 2 + 1 + (o.dz || 0)], giro: [o.rumbo || 0, o.inc || 0, 0],
                       pi: { a: [pi[0], D.tobillo + alto + (o.yi || 0), pi[1]], polo: [0, 0.2, 1] }, pd: { a: [pd[0], D.tobillo + alto + (o.yd || 0), pd[1]], polo: [0, 0.2, 1] }, t: { tob: 20 } }, o.extra || QUIETO);        /* las puntas, algo hacia abajo: más, y a esta altura rozarían el suelo */
      }
      /* una postura de pie, con sus tres momentos: n (de pie), nq (cede) y np (de puntillas, al despegar y al caer) */
      function planta(P, n, pi, pd, o) {
        o = o || {};
        P[n] = dePie2(pi, pd, o);
        P[n + 'q'] = dePie2(pi, pd, une(o, { baja: (o.baja || 0) + 5.5, inc: (o.inc || 0) + 4 }));
        P[n + 'p'] = dePie2(pi, pd, une(o, { talon: 26, baja: (o.baja || 0) + 1 }));
      }
      /* el salto de «de» a «a» por las posturas del aire que se digan: los tiempos de cada trozo */
      function salto(de, a, aire, pausa) {
        var q = [T(de + 'q', 0.15, 'suave'), T(de + 'p', 0.09, 'lineal')], n = aire.length, i;
        for (i = 0; i < n; i++) q.push(T(aire[i], (i ? 0.11 : 0.14), i ? 'lineal' : 'sale', NADA));
        q.push(T(a + 'p', n > 1 ? 0.12 : 0.15, 'entra', NADA), T(a + 'q', 0.12, 'suave'), T(a, 0.17, 'suave'));
        if (pausa) q.push(T(a, pausa));
        return q;
      }
      /* el medio salto de tijera: de firmes, salta y cae con los pies separados a la anchura de los hombros mientras abre los brazos
         estirados hacia los lados, con las palmas abajo, sin pasar de la horizontal; y salta otra vez para volver a firmes */
      COREO['medio-salto-tijera'] = (function () {
        var P = {}, J = [5.5, 0], A = [19, 0], cruz = { b: { e: 86, z: 90, g: 0, c: 5 }, m: { tipo: 'plana', palma: [0, -1, 0] } }, medio = { b: { e: 46, z: 90, g: 0, c: 8 }, m: { tipo: 'plana', palma: [0, -1, 0] } };
        var d = function (v) { return [-v[0], v[1]]; };
        planta(P, 'f', J, d(J), { abre: 2, extra: { b: aLosLados(5), m: SUELTA } });
        planta(P, 'l', A, d(A), { abre: 0, extra: cruz });
        P.v = enAire([12.5, 0], [-12.5, 0], 10.5, { extra: medio });
        /* (29-11-2026) los brazos empiezan a abrirse al empujar el suelo y acaban de abrirse al caer (y al revés al cerrar): 5° de pie,
           22° de puntillas, 46° en el aire, 70° al caer y 86° abiertos. Todo en el vuelo, la muñeca salía de parada a 5 m/s (17 cm en un
           cuadro) y la mano giraba 30° en un cuadro. De pie y de puntillas las palmas van dichas (hacia dentro y a medio girar) */
        var palmas = function (x, y) { return { mi: { tipo: 'suelta', palma: [-x, -y, 0] }, md: { tipo: 'suelta', palma: [x, -y, 0] } }; };
        ['f', 'fq'].forEach(function (n) { P[n] = sobre(P[n], palmas(1, 0)); });
        P.fp = sobre(P.fp, sobre({ b: { e: 22, z: 90, g: 0, c: 7 } }, palmas(0.8, 0.6)));
        P.lp = sobre(P.lp, { b: { e: 70, z: 90, g: 0, c: 6 } });
        var abre = salto('f', 'l', ['v'], 0.3), cierra = salto('l', 'f', ['v'], 0.3);
        return {
          vista: [[10, 10], [-58, 12]], rastro: 'manos', esfuerzo: [0, 7], clavos: ['ti', 'td'],
          posturas: P, inicio: 'f',
          rep: abre.concat(cierra),
          pasos: ['f', { sec: abre, desde: 'f' }, { rep: dura(abre) }]
        };
      })();
      /* el salto con giro: de pie, con las piernas separadas; salta girando la cadera y las piernas hacia la izquierda y cae con los pies
         escalonados, el izquierdo delante; vuelve; y lo mismo hacia la derecha. El tronco sigue mirando al frente */
      COREO['salto-con-giro-alterno'] = (function () {
        var P = {}, G = 38, r = G * RAD, f = [Math.sin(r), Math.cos(r)], l = [Math.cos(r), -Math.sin(r)], S = 11, E = 12;
        var pI = [S * l[0] + E * f[0], S * l[1] + E * f[1]], pD = [-pI[0], -pI[1]];
        var frente = function (g, bi, bd) { return { col: [0, 0, -g * 0.8], cab: [0, -g * 0.2, 0], bi: bi, bd: bd, mi: { tipo: 'suelta', palma: [-1, 0, 0] }, md: { tipo: 'suelta', palma: [1, 0, 0] } }; };        /* las palmas, dichas (hacia dentro): sin decir, al balancear los brazos la mano giraba hasta 26° por cuadro */
        var bal = function (e) { return { e: e, z: e < 0 ? -10 : 8, g: 0, c: 26 }; };
        planta(P, 'a', [13, 0], [-13, 0], { extra: { b: aLosLados(10), mi: { tipo: 'suelta', palma: [-1, 0, 0] }, md: { tipo: 'suelta', palma: [1, 0, 0] } } });
        planta(P, 'g', pI, pD, { rumbo: G, baja: 2, extra: frente(G, bal(-22), bal(34)) });
        planta(P, 'h', [-pD[0], pD[1]], [-pI[0], pI[1]], { rumbo: -G, baja: 2, extra: frente(-G, bal(34), bal(-22)) });
        P.v1 = enAire([13.5, 0.5], [-13.5, -0.5], 10.5, { rumbo: G * 0.5, extra: frente(G * 0.5, bal(8), bal(8)) });
        P.v2 = enAire([13.5, -0.5], [-13.5, 0.5], 10.5, { rumbo: -G * 0.5, extra: frente(-G * 0.5, bal(8), bal(8)) });
        var ida = salto('a', 'g', ['v1'], 0.3), vuelve = salto('g', 'a', ['v1'], 0.2), ida2 = salto('a', 'h', ['v2'], 0.3), vuelve2 = salto('h', 'a', ['v2'], 0.2);
        return {
          vista: [[8, 12], [-56, 16]], rastro: 'pel', esfuerzo: [0, 14], clavos: ['ti', 'td'],
          posturas: P, inicio: 'a',
          rep: ida.concat(vuelve, ida2, vuelve2),
          pasos: ['a', { sec: ida, desde: 'a' }, { rep: dura(ida) }]
        };
      })();
      /* los saltos cruzando los pies: de pie, con las piernas separadas; salta y cae con el pie izquierdo cruzado por delante del derecho; salta
         enseguida y cae con el derecho por delante; y alterna. En el aire los pies se descruzan abriéndose, cambian de delante atrás ya
         separados y se cruzan otra vez: cada uno pasa con un pie entero de sitio por delante o por detrás del otro */
      COREO['saltos-cruzando-pies'] = (function () {
        var P = {}, X = 7, Z = 14, XA = 13.5;
        var iz = [-X, Z], de = [X, -Z];                     /* el izquierdo, delante y cruzado (a la derecha); el derecho, detrás */
        planta(P, 'a', [13, 0], [-13, 0], { extra: { b: aLosLados(12), m: SUELTA } });
        planta(P, 'c', iz, de, { abre: 3, extra: { b: aLosLados(16), m: SUELTA } });
        planta(P, 'd', [-de[0], de[1]], [-iz[0], iz[1]], { abre: 3, extra: { b: aLosLados(16), m: SUELTA } });       /* el derecho, delante y cruzado */
        var br = { b: aLosLados(22), m: SUELTA };
        P.v0 = enAire([XA, Z * 0.5], [-XA, -Z * 0.5], 11, { extra: br });                    /* de separados a cruzados: el izquierdo ya va delante */
        P.v1 = enAire([XA, Z], [-XA, -Z], 12.5, { extra: br });                              /* descruzados, el izquierdo aún delante */
        P.v2 = enAire([XA, -Z], [-XA, Z], 12.5, { extra: br });                              /* cambian: el derecho, delante */
        var entra = salto('a', 'c', ['v0'], 0.25), cd = salto('c', 'd', ['v1', 'v2']), dc = salto('d', 'c', ['v2', 'v1']);
        return {
          vista: [[10, 14], [-60, 18]], rastro: 'tli', esfuerzo: [0, 8], clavos: ['ti', 'td'],
          posturas: P, inicio: 'c', encuadra: ['a'],
          rep: cd.concat(dc),
          pasos: ['a', { sec: entra, desde: 'a' }, 'rep']
        };
      })();
      /* a la pata coja: de pie, recoge una pierna doblando la rodilla, con el pie bajo la cadera; salta en el sitio sobre la otra; hace una
         pausa y cambia de pierna */
      COREO['saltos-pata-coja-en-el-sitio'] = (function () {
        /* recogida, con el pie bajo la cadera: la rodilla, algo adelante (34°), y el pie, a plomo bajo la cadera, a un palmo largo del suelo */
        var XP = -6, REC = { e: 34, z: 0, c: 76 }, SUELTO = { tob: 18 }, br = { b: aLosLados(24), m: SUELTA };
        var sobreD = function (talon, baja, extra) {            /* sobre la pierna derecha, con la izquierda recogida */
          var g = deTalon(talon || 0);
          return sobre({ pel: [XP + 4.2, PIE - (baja || 0) + g[1], g[0]], giro: [0, 2, 3], pd: { suelo: [XP, 0], abre: 3, talon: talon || 0 }, pi: REC, ti: SUELTO }, extra || br);
        };
        var P = { a: sobre({ p: { suelo: [12, 0], abre: 5 } }, QUIETO) };
        P.k = sobre({ pel: [-1.5, PIE - 0.6, 0.3], pd: { suelo: [-10, 0], abre: 5 }, pi: { suelo: [10, 0], abre: 5, talon: 34 } }, QUIETO);       /* de camino: el talón, ya arriba */
        P.u = sobreD(0, 0, QUIETO); P.q = sobreD(24, 1.2); P.b = sobreD(0, 4.5);
        P.s = sobre({ pel: [XP + 4.2, PIE + 9.5, 1.5], giro: [0, 2, 3], pd: { a: [XP, D.tobillo + 9.5, 1], polo: [0, 0.2, 1] }, td: { tob: 36 }, pi: REC, ti: SUELTO }, br);
        ['k', 'u', 'q', 'b', 's'].forEach(function (n) { P[n + '2'] = refleja(P[n]); });
        var bote = function (z) { return [T('q' + z, 0.1, null, [z ? 'ti' : 'td']), T('s' + z, 0.17, 'sale', NADA), T('q' + z, 0.17, 'entra', NADA)]; };
        var KD = ['td'], KI = ['ti'], T2 = ['ti', 'td'];
        var botes2 = bote('2').concat(bote('2'), bote('2'), bote('2'));
        var cambia = [T('b', 0.2, 'suave', KD), T('u', 0.35, 'suave', KD), T('u', 0.5, null, KD), T('k', 0.5, 'suave', T2), T('a', 0.35, 'suave', T2), T('k2', 0.35, 'suave', T2), T('u2', 0.5, 'suave', KI), T('q2', 0.3, 'suave', KI)].concat(botes2, [T('b2', 0.2, 'suave', KI), T('u2', 0.4, 'suave', KI)]);
        return {
          vista: [[14, 10], [-56, 12]], rastro: 'pel', esfuerzo: [1], clavos: T2, clavosEn: { u: KD, q: KD, b: KD, u2: KI, q2: KI, b2: KI },
          posturas: P, inicio: 'q', encuadra: ['a'],
          rep: bote(''),
          pasos: [{ sec: [T('a', 0.5), T('k', 0.5, 'suave', T2), T('u', 0.6, 'suave', KD)], desde: 'a' }, { rep: 0 },
                  { sec: cambia, desde: 'q', dura: dura(cambia) + 0.4 }]
        };
      })();

      /* ══════════ el bloque 21 (29-11-2026): dos saltos del abdomen ══════════
         (Van aquí porque saltan con lo de arriba: dePie2, enAire y sus tiempos.) */
      /* el salto con cuarto de giro alterno: de pie, con las piernas separadas, en media sentadilla y con las manos a la altura del pecho, mirando
         al frente; salta hacia arriba y gira la cadera para llevar las piernas 90 grados a la izquierda, sin dejar que gire el tronco (la cabeza
         y el pecho siguen mirando al frente); salta de nuevo para volver, con los pies a la misma anchura, y repite hacia la derecha.
         La pelvis y los pies giran 90° (los pies quedan en la misma línea, uno delante de otro para quien mira de frente); la columna gira 72° al
         revés y la cabeza, el resto: la cara sigue de frente. De cada media sentadilla cede, se estira hasta las puntas, vuela y cae */
      COREO['salto-cuarto-de-giro-alterno'] = (function () {
        var P = {}, S = 14, HY = D.hombroY, XZ = function (g, sg) { var r = g * RAD; return [sg * S * Math.cos(r), -sg * S * Math.sin(r)]; };
        var manos = function (Q) { var Bt = resolver(Q).Bt; return sobre(Q, { mi: { tipo: 'puno', palma: aplicar(Bt, [-1, 0, 0]) }, md: { tipo: 'puno', palma: aplicar(Bt, [1, 0, 0]) } }); };
        var arriba = function (g) { return { col: [0, 0, -g * 0.8], cab: [0, -g * 0.2, 0], bi: { a: [7.5, HY - 8, 23], en: 'torax', polo: [1, -0.9, -0.2] }, bd: { a: [-7.5, HY - 8, 23], en: 'torax', polo: [-1, -0.9, -0.2] } }; };
        /* una media sentadilla mirando a «g» grados, con sus cuatro momentos: n, nq (cede), np (estirado, de puntillas: al despegar) y nc (al caer) */
        var planta4 = function (n, g) {
          var de = function (o) { return manos(dePie2(XZ(g, 1), XZ(g, -1), une({ rumbo: g, abre: 6, extra: arriba(g) }, o))); };
          P[n] = de({ baja: 14, inc: 13 }); P[n + 'q'] = de({ baja: 19.5, inc: 17 }); P[n + 'p'] = de({ baja: 1.2, inc: 4, talon: 28 }); P[n + 'c'] = de({ baja: 5, inc: 8, talon: 12 });
        };
        planta4('a', 0); planta4('g', 90); planta4('h', -90);
        var vuelo = function (g) { return manos(enAire(XZ(g, 1), XZ(g, -1), 14, { rumbo: g, inc: 3, extra: une(arriba(g), { t: { tob: 9 } }) })); };      /* las puntas, casi planas: girando, la zapatilla que cae de punta cortaba el suelo */
        P.v1 = vuelo(45); P.v2 = vuelo(-45);
        var brinco = function (de, a, v, pausa) {
          return [T(de + 'q', 0.16, 'suave'), T(de + 'p', 0.11, 'lineal'), T(v, 0.15, 'sale', NADA), T(a + 'c', 0.15, 'entra', NADA), T(a + 'q', 0.13, 'suave'), T(a, 0.2, 'suave'), T(a, pausa)];
        };
        var ida = brinco('a', 'g', 'v1', 0.35), rep = ida.concat(brinco('g', 'a', 'v1', 0.25), brinco('a', 'h', 'v2', 0.35), brinco('h', 'a', 'v2', 0.25));
        return {
          vista: [[8, 12], [-56, 16]], rastro: 'pel', esfuerzo: [0, 1, 7, 8, 14, 15, 21, 22], clavos: ['ti', 'td'],
          posturas: P, inicio: 'a', encuadra: ['a', 'g', 'v1'],
          rep: rep,
          pasos: ['a', { sec: ida, desde: 'a' }, { rep: dura(ida) }]
        };
      })();

      /* la rodilla al pecho saltando de un pie a otro: de pie, con las piernas separadas y las manos en la cintura; da un pequeño salto para caer
         sobre el pie izquierdo mientras sube la rodilla derecha hacia el pecho (la mano derecha baja hacia el tobillo derecho y la izquierda
         toca la rodilla derecha); salta al pie derecho subiendo la rodilla izquierda, con las manos al revés, y sigue alternando.
         Sobre un pie (a 13 cm del centro), la cadera se va hacia él; el tronco se inclina y se redondea para que las manos lleguen */
      COREO['rodilla-al-pecho-saltando-de-lado'] = (function () {
        var P = {}, XS = 13, CINT = { a: [16, 13, 6], en: 'pelvis', polo: [1, 0, -0.3] }, enCintura = { b: CINT, m: SUELTA };
        /* de camino (al despegar y en el aire), las manos no van en línea recta de un sitio al siguiente (atravesaban el muslo que baja o
           el que sube): la que deja la rodilla sube primero por delante del pecho (ALTA) y luego baja por fuera (FUERA); la que deja el
           tobillo sale por fuera y pasa después por delante del pecho, camino de la otra rodilla. FUERA va baja, con el codo hacia fuera
           y atrás, como dobla después al alcanzar el tobillo (más arriba, el brazo se estiraba del todo y el codo cambiaba de lado) */
        var HYs = D.hombroY, ALTA = function (sg) { return { a: [sg * 8, HYs - 14, 31], en: 'torax', polo: [sg, -0.7, -0.2] }; }, FUERA = function (sg, y) { return { a: [sg * 29, HYs - (y || 38), 23], en: 'torax', polo: [sg, -0.3, -0.5] }; };
        /* (las manos de camino van sueltas, sin la palma dicha: dichas —hacia dentro, o hacia abajo la que va a la rodilla—, al cambiar de
           sitio tan deprisa el antebrazo giraba bajo una palma quieta y la mano quería girar hasta 46° en un cuadro; sueltas, 27°) */
        var DE_PASO = FUERA(1);      /* bajas, con el codo hacia fuera y atrás: como dobla después al alcanzar el tobillo (más arriba, de camino el brazo se estiraba del todo y el codo cambiaba de lado) */
        P.a = sobre({ pel: [0, PIE - 0.4, 0], p: { suelo: [16, 0], abre: 6 } }, enCintura);
        P.aq = sobre({ pel: [1.5, PIE - 5.5, 0], giro: [0, 4, 0], p: { suelo: [16, 0], abre: 6 } }, enCintura);
        /* sobre el pie izquierdo, con la rodilla derecha arriba: «baja», lo que cede la pierna de apoyo; «talon», lo que sube su talón */
        var sobreI = function (talon, baja, e, manos) {
          var g = deTalon(talon || 0);
          var Q = { pel: [XS - 4.5, PIE - (baja || 0) + g[1], g[0]], giro: [0, 8, -3], col: [20, 0, 0], cab: [-8, 0, 0], pi: { suelo: [XS, 0], abre: 4, talon: talon || 0 }, pd: { e: e, z: 0, c: 96 }, td: { tob: 12 }, b: DE_PASO, m: SUELTA };
          if (!manos) return Q;
          var E = resolver(Q), K = E.d.rod, tob = E.d.tob;
          /* la izquierda, sobre la rodilla derecha (su cara de arriba); la derecha, estirada hacia el tobillo derecho, por fuera */
          var n = unidad([0.25, 0.8, 0.3]), C = mas(K, por(n, 6.6)), dir = unidad(sinParte(menos(C, E.i.hom), n));
          Q = sobre(Q, { bi: { a: mas(C, mas(por(n, 1.6), por(dir, -D.mano))), polo: [1, -0.4, -0.3] } });
          Q = sobre(Q, { mi: manoHacia(Q, 'i', dir, por(n, -1), 'plana') });
          Q = estirado(Q, mas(tob, [-13, 10, 2]), 'bd', 3, [-1, -0.2, -0.4]);      /* por fuera de la pierna, a un palmo del tobillo: más cerca, de camino la mano rozaba el muslo por debajo y el motor, al apartarla, estiraba el brazo de golpe */
          return sobre(Q, { md: { tipo: 'suelta', palma: [1, 0, 0.2] } });
        };
        P.i = sobreI(0, 3.2, 112, true); P.iq = sobreI(0, 6.5, 104, true); P.ip = sobre(sobreI(24, 1.5, 96), { bi: ALTA(1), bd: FUERA(-1) });
        P.d = refleja(P.i); P.dq = refleja(P.iq); P.dp = refleja(P.ip);
        /* en el aire, de un pie al otro: el que venía arriba baja y el que pisaba sube; las manos, de camino */
        var enVuelo = function (x, yi, yd, zi, zd) {
          return { pel: [x, PIE + 5.5, 1], giro: [0, 6, 0], col: [10, 0, 0], cab: [-5, 0, 0], pi: { a: [11, D.tobillo + yi, zi], polo: [0.05, 0.3, 1] }, pd: { a: [-11, D.tobillo + yd, zd], polo: [-0.05, 0.3, 1] }, t: { tob: 22 },
            b: DE_PASO, m: SUELTA };
        };
        P.v0 = sobre(enVuelo(2.5, 9, 20, 0, 9), { ti: { tob: 7 } });           /* de los dos pies al izquierdo, que cae casi plano */
        P.vid = sobre(enVuelo(-1.5, 22, 10, 8, 0), { td: { tob: 7 }, bi: FUERA(1, 31), bd: ALTA(-1) });        /* del izquierdo al derecho: el izquierdo ya sube, el derecho baja a pisar */
        P.vdi = refleja(P.vid);
        var KI = ['ti'], KD = ['td'], T2_ = ['ti', 'td'];
        var entra = [T('aq', 0.2, 'suave', T2_), T('v0', 0.17, 'sale', NADA), T('iq', 0.17, 'entra', NADA), T('i', 0.2, 'suave', KI), T('i', 0.25, null, KI)];
        var cambio = function (de, a, v, Kde, Ka) { return [T(de + 'q', 0.14, 'suave', Kde), T(de + 'p', 0.1, 'lineal', Kde), T(v, 0.16, 'sale', NADA), T(a + 'q', 0.17, 'entra', NADA), T(a, 0.2, 'suave', Ka), T(a, 0.25, null, Ka)]; };
        return {
          vista: [[14, 10], [-52, 12]], rastro: 'rodillas', esfuerzo: [0, 1, 6, 7], clavos: T2_, clavosEn: { i: KI, iq: KI, ip: KI, d: KD, dq: KD, dp: KD },
          posturas: P, inicio: 'i', encuadra: ['a', 'i', 'd'],
          rep: cambio('i', 'd', 'vid', KI, KD).concat(cambio('d', 'i', 'vdi', KD, KI)),
          pasos: ['a', { sec: entra, desde: 'a' }, 'rep']
        };
      })();
    })();
    /* ══════════════════════════════ CON BOTELLAS, EN CASA Y EN EL PARQUE (bloque 22) ══════════════════════════════
       El peso que hay en casa (50-material.js, botellas): una botella pequeña, una lata, una garrafa. Las mismas posturas que con
       mancuernas donde la ficha dice lo mismo, y lo que cada ficha diga de más: la mesa, el banco del parque */
    var NADIE = [];
    /* ── de pie: la flexión y la extensión de muñeca con botellas pequeñas: los brazos a los lados, los codos doblados y las palmas hacia
       abajo; moviendo solo la muñeca, las sube y mantiene; las baja y mantiene de nuevo ── */
    COREO['flexoextension-muneca-botellas'] = (function () {
      var en = function (mun) { return sobre(CODOS_90, { b: aLosLados(88), m: { tipo: 'puno', prono: 90, mun: mun } }); };
      return {
        vista: [[60, 12], [18, 16]], clavos: T2, material: [['botellas', { forma: 'pequena' }]],
        posturas: { a: en(0), u: en(-56), d: en(58) },
        encuadra: ['u', 'd'],
        pasos: ['a', { sec: [['u', 1.6, 'suave']], desde: 'a' }, { sec: [['d', 2.3, 'suave']], desde: 'u' }]
      };
    })();

    /* ── de rodillas ante un banco del parque (sin respaldo: los antebrazos lo cruzan), con los codos en el asiento y las botellas por
       fuera del borde de delante ── Como ante el banco del gimnasio (arrodillado), pero el asiento mide 40 cm de fondo (de z = 14 a
       z = 54): el codo descansa a 22,5 del borde de delante y la muñeca lo pasa 1,4. El tronco se inclina lo justo (se busca) */
    var ZP = 34, BANCO_P = ['banco_parque', { en: [0, ZP], largo: 120 }];
    var COD_P = [17.5, 44 + 5.9, ZP + 20 - 22.5], MUN_P = [19, 44 + 4.2, COD_P[2] + Math.sqrt(D.antebrazo * D.antebrazo - 1.5 * 1.5 - 1.7 * 1.7)];
    var INC_P = busca(function (x) { return largo(menos(resolver(arrodillado(8, x)).i.hom, COD_P)); }, D.brazo, 20, 75);
    function anteParque(mano) {
      var P = arrodillado(8, INC_P, { cab: [-INC_P * 0.45, 0, 0] });
      return sobre(P, { b: { a: MUN_P, polo: menos(COD_P, resolver(P).i.hom) }, m: mano });
    }
    /* el curl de muñeca (palma: 1, hacia arriba; −1, hacia abajo): se arrodilla con una botella en cada mano y apoya los codos, doblados
       más o menos en ángulo recto (n0: los pulgares hacia arriba, las botellas de pie); gira los antebrazos para dejar las palmas hacia
       arriba (o hacia abajo), con las muñecas rectas (n); deja que se doblen despacio hacia el suelo y las vuelve a subir */
    function curlMunecaParque(palma, abajo, arriba) {
      var en = function (prono, mun) { return anteParque({ tipo: 'puno', prono: prono, mun: mun || 0 }); };
      return {
        vista: [[58, 18], [-24, 30]], rastro: 'mi', esfuerzo: [2], clavos: T2, material: [BANCO_P, ['botellas']],
        posturas: { n0: en(0), n: en(-90 * palma), a: en(-90 * palma, abajo), b: en(-90 * palma, arriba) },
        inicio: 'b', encuadra: ['n0'],
        rep: [['a', 1.9, 'freno'], ['a', 0.4], ['b', 1.2, 'empuje'], ['b', 0.45]],
        pasos: ['n0', { sec: [['n', 1.5, 'suave']], desde: 'n0' }, 'rep']
      };
    }
    COREO['curl-muneca-botellas-banco-parque'] = curlMunecaParque(1, -46, 52);
    COREO['curl-muneca-inverso-botellas-banco-parque'] = curlMunecaParque(-1, 46, -46);
    /* la pronación y la supinación: con las muñecas rectas gira despacio los antebrazos y lleva las botellas hacia el suelo (las palmas,
       hacia abajo: quedan tumbadas hacia dentro); los gira hacia el otro lado, hacia arriba, mantiene un momento y repite */
    COREO['pronacion-supinacion-botellas-banco-parque'] = (function () {
      var en = function (prono) { return anteParque({ tipo: 'puno', prono: prono }); };
      return {
        vista: [[58, 18], [-24, 30]], rastro: 'mi', clavos: T2, material: [BANCO_P, ['botellas']],
        posturas: { n: en(0), pr: en(80), su: en(-80) },
        inicio: 'pr', encuadra: ['n'],
        rep: [['su', 2.6, 'suave'], ['su', 1.0], ['pr', 2.6, 'suave'], ['pr', 0.4]],
        pasos: ['n', { sec: [['pr', 2.2, 'suave']], desde: 'n' }, 'rep']
      };
    })();

    /* ── sentado junto a una mesa, con un antebrazo encima y la muñeca por fuera del borde: de un brazo y después del otro ──
       Sentado derecho en un taburete, con la mesa a su izquierda (a lo largo de x). El antebrazo izquierdo descansa en el tablero y apunta
       hacia delante: el codo, a 5,9 cm del tablero; la muñeca, a 4,2, pasa 1,4 del borde de delante. El brazo se abre lo que pide la altura
       de la mesa (73 cm). La otra mano, en su muslo.
       Las fichas no dicen que cambie de brazo, pero se hace de un lado y después del otro (Jerome): acabado el primero, lleva la mano al
       regazo, pasa el peso a la otra (t), gira en el taburete media vuelta alejándose de la mesa, con los pies en el aire, y queda con la
       mesa a su derecha: como la mesa mide de fondo lo que dos antebrazos (47 cm), su otro borde le queda donde le quedaba el primero. Las
       posturas del segundo lado son las del primero, reflejadas y vueltas (rotada). La cámara pasa a verlo como veía el primero (dosLados, en enMesa).
       manos: { nombre: la mano que trabaja } (n, la de partida); devuelve las posturas, cómo llega a la mesa (sube) y el cambio (de «n» a «n2»).
       o: { forma, bolsa, yT: a qué altura se pasa el peso (con una bolsa, más arriba: cuelga) } */
    var MESA_ALTO = 73, MESA_FONDO = 47, COD_M = [37.5, MESA_ALTO + 5.9, 1], MUN_M = [38.5, MESA_ALTO + 4.2, MESA_FONDO / 2 + 1.4];
    var MESA = ['mesa', { en: [COD_M[0] - 6.5 + 35, 0], alto: MESA_ALTO, ancho: 70, fondo: MESA_FONDO }], TABURETE = ['silla', { en: [0, 0], sinRespaldo: true, sesgo: -20 }];
    var EN_TABURETE = { pel: [0, 55, 0], p: { suelo: [12, 40], abre: 8 } };
    function juntoAMesa(manos, o) {
      o = o || {};
      var E = resolver(EN_TABURETE), q = mezcla(E.d.cad, E.d.rod, 0.6), enMuslo = { tipo: 'abierta', prono: 90, mun: -10 }, AL_OTRO = { tipo: 'puno', palma: [-1, 0, 0] };
      /* la mano libre, en su muslo */
      var libre = function (Q) { return conAgarre(sobre(Q, { md: enMuslo }), [q[0], q[1] + 10.6, q[2]], [-1, -0.2, -0.6], 'bd'); };
      var M = libre(sobre(EN_TABURETE, { bi: { a: MUN_M, polo: menos(COD_M, E.i.hom) } })), P = {}, n, yT = o.yT || 66;
      for (n in manos) { P[n] = sobre(M, { mi: manos[n] }); P[n + '2'] = rotada(refleja(P[n]), 180); }
      /* antes de apoyarlo: el peso, en la mano izquierda, sobre su muslo */
      P.s = conAgarre(libre(sobre(EN_TABURETE, { mi: AL_OTRO })), [-q[0] + 3, yT + 3, q[2] + 2], [0.25, -0.5, -1], 'bi');          /* (el codo, hacia atrás: hacia fuera se metía en la mesa) */
      /* y entre el regazo y la mesa (nq). El codo no puede ir derecho de un sitio al otro: colgando, queda a la altura del tablero y a
         2 cm de su canto, y abriendo el brazo sin más pasa por el canto mismo (el canto está a 28 cm del hombro y el brazo mide 27).
         (nota 169) Así que son DOS GESTOS, cada uno en su tiempo («suave» y «suave»: se llega parado a la postura de paso, como haría
         una persona: levanta el brazo y, después, lo apoya):
           1. levanta el brazo por delante: el codo se adelanta pegado al costado (no sale hacia la mesa: 24,4 cm, lo que cabe junto
              al canto) hasta quedar NQ_ALTO cm por encima del tablero, con el antebrazo apuntando hacia delante, arriba y adentro;
           2. y desde ahí lo abre y lo deja caer en la mesa, por encima del canto.
         Antes eran tres tramos seguidos («entra», «lineal», «sale») por dos posturas de paso (nq, con el codo ya abierto: a: [12,
         yT + 8, 22], polo: [8, −16,5, 19,8]; y nl, el antebrazo 9 cm por encima de donde descansa): el codo salía hacia la mesa antes
         de haber subido y rozaba el canto del tablero (el brazo, 2,3 cm dentro, y el antebrazo, 2,7; con la bolsa, 1,0 y 1,4); y en
         cada postura de paso el brazo torcía de golpe (la muñeca cambiaba 106 cm/s en un cuadro, y 133 al volver) */
      var NQ_ALTO = 11, NQ_X = 24.4, NQ_SUBE = 35, NQ_DENTRO = 30;
      var nqY = MESA_ALTO + NQ_ALTO - E.i.hom[1], nqX = NQ_X - E.i.hom[0], nqC = [nqX, nqY, Math.sqrt(D.brazo * D.brazo - nqX * nqX - nqY * nqY)];
      var nqA = [-Math.sin(NQ_DENTRO * RAD) * Math.cos(NQ_SUBE * RAD), Math.sin(NQ_SUBE * RAD), Math.cos(NQ_DENTRO * RAD) * Math.cos(NQ_SUBE * RAD)];
      P.nq = sobre(M, { bi: { a: mas(mas(E.i.hom, nqC), por(nqA, D.antebrazo)), polo: nqC }, mi: manos.n }); P.nq2 = rotada(refleja(P.nq), 180);
      /* el cambio: las dos manos, juntas ante él; y la media vuelta, con los pies a 7 cm del suelo.
         (nota 169) La media vuelta ARRANCA Y FRENA: levanta los pies (tl), gira un cuarto de vuelta cada vez más deprisa (gm, «entra») y
         el otro cuarto cada vez más despacio (tl2, «sale»), y los posa (t2). La cámara cambia de lado solo mientras gira, y a la vez
         que él (dosLados, de tl a tl2: con dos tramos iguales, «entra» y «sale», su paso no da saltos). Antes eran tres tramos de 60°
         a paso fijo: echaba a girar de golpe, a 150°/s, y paraba de golpe (la rodilla cambiaba 67 cm/s en un cuadro), y la cámara, que
         iba repartida de t a t2, perdía la mitad de su paso al acabar de levantar los pies y lo doblaba al ir a posarlos */
      var T0 = sobre(EN_TABURETE, { m: AL_OTRO }), junta = function (Q) { return conAgarre(conAgarre(Q, [4.5, yT, 24], [0.35, -0.6, -1], 'bi'), [-4.5, yT, 24], [-0.35, -0.6, -1], 'bd'); };
      var L = junta(sobre(T0, { p: { a: [12, 15, 37], polo: [0.1, 1, 0.3] }, t: { punta: [0, -0.06, 0.998], arriba: [0, 0.998, 0.06] } }));
      P.t = junta(T0); P.tl = L; P.gm = rotada(L, -90); P.tl2 = rotada(L, -180); P.t2 = rotada(P.t, 180);
      return { P: P, sube: [['nq', 0.9, 'suave'], ['n', 1.1, 'suave']],
               cambio: [['n', 0.8, 'suave'], ['nq', 0.9, 'suave'], ['t', 0.7, 'suave'], ['t', 0.3], ['tl', 0.3, 'suave', NADIE], ['gm', 0.75, 'entra', NADIE],
                        ['tl2', 0.75, 'sale', NADIE], ['t2', 0.3, 'suave', NADIE], ['nq2', 0.75, 'suave'], ['n2', 0.9, 'suave']],
               material: [MESA, TABURETE, ['botellas', { forma: o.forma || 'pequena', bolsa: o.bolsa, lado: 'i', cambia: { d: ['t', 'tl', 'gm', 'tl2', 't2', 'nq2'].concat(Object.keys(manos).map(function (k) { return k + '2'; })) } }]] };
    }
    /* la cámara, del lado contrario a la mesa (la mesa queda detrás de él, y el antebrazo que trabaja se ve encima de ella): al girar en el
       taburete se aleja de la mesa, o sea que gira hacia la cámara y se le ve siempre de frente. Desde el lado de la mesa (como estuvo al
       principio), la media vuelta se veía de espaldas y con la mesa por delante: «de espaldas no se verá correctamente» (Jerome) */
    function enMesa(J, pasos, extra) {
      return dosLados(une({ vista: [[-52, 20], [-18, 34]], rastro: 'mi', rastroB: 'md', clavos: T2, material: J.material, posturas: J.P, inicio: 's', encuadra: ['s', 'n'], pasos: pasos }, extra || {}), 'tl', 'tl2', { por: -90 });
    }
    /* el curl de muñeca: la palma hacia arriba y una botella pequeña en la mano; deja bajar la mano despacio hacia el suelo; y dobla la
       muñeca para subirla de nuevo, con el antebrazo quieto sobre la mesa */
    COREO['curl-muneca-botella-mesa'] = (function () {
      var m = function (mun) { return { tipo: 'puno', prono: -90, mun: mun }; }, J = juntoAMesa({ n: m(0), a: m(-46), b: m(52) });
      return enMesa(J, [{ sec: J.sube, desde: 's' }, { sec: [['a', 2.0, 'freno']], desde: 'n' },
        { sec: [['b', 1.2, 'empuje'], ['b', 0.5]].concat(J.cambio, [['a2', 2.0, 'freno'], ['a2', 0.3], ['b2', 1.2, 'empuje'], ['b2', 0.5]]), desde: 'a', dura: 12.5 }], { aguanta: ['b', 'b2'] });
    })();
    /* inverso, con una lata dentro de una bolsa: la palma hacia abajo y la bolsa colgando del puño por fuera del borde; deja que la muñeca
       se doble despacio hacia el suelo; y sube la mano estirándola, lenta y controlada */
    COREO['curl-muneca-inverso-lata-mesa'] = (function () {
      var m = function (mun) { return { tipo: 'puno', prono: 90, mun: mun }; }, J = juntoAMesa({ n: m(0), a: m(46), b: m(-46) }, { forma: 'lata', bolsa: true, yT: 88 });
      return enMesa(J, [{ sec: J.sube, desde: 's' }, { sec: [['a', 2.0, 'freno']], desde: 'n' },
        { sec: [['b', 1.8, 'empuje'], ['b', 0.5]].concat(J.cambio, [['a2', 2.0, 'freno'], ['a2', 0.3], ['b2', 1.8, 'empuje'], ['b2', 0.5]]), desde: 'a', dura: 13.7 }], { aguanta: ['b', 'b2'] });
    })();
    /* la desviación radial y cubital: el antebrazo, de lado en la mesa, con el pulgar hacia arriba; inclina la mano hacia el suelo y después
       hacia el techo, sin despegar el antebrazo */
    COREO['desviacion-radial-cubital-botella-mesa'] = (function () {
      var m = function (lat) { return { tipo: 'puno', prono: 0, lat: lat }; }, J = juntoAMesa({ n: m(0), a: m(-32), b: m(24) });
      return enMesa(J, [{ sec: J.sube, desde: 's' },
        { sec: [['a', 1.8, 'freno'], ['a', 0.4], ['b', 1.6, 'empuje'], ['b', 0.5]].concat(J.cambio, [['a2', 1.8, 'freno'], ['a2', 0.4], ['b2', 1.6, 'empuje'], ['b2', 0.5]]), desde: 'n', dura: 15.5 }], { aguanta: ['b', 'b2'] });
    })();
    /* la pronación y la supinación: el antebrazo, de lado en la mesa; lo gira despacio hasta que la palma mira hacia arriba, y una pausa; y
       después hasta que mira hacia abajo, con el antebrazo apoyado */
    COREO['pronacion-supinacion-botella-mesa'] = (function () {
      var m = function (prono) { return { tipo: 'puno', prono: prono }; }, J = juntoAMesa({ n: m(0), su: m(-85), pr: m(85) });
      return enMesa(J, [{ sec: J.sube, desde: 's' }, { sec: [['su', 2.4, 'suave']], desde: 'n' },
        { sec: [['pr', 2.8, 'suave'], ['pr', 0.5]].concat(J.cambio, [['su2', 2.4, 'suave'], ['su2', 0.6], ['pr2', 2.8, 'suave']]), desde: 'su', dura: 16.2 }]);
    })();

    /* ── el paseo del granjero con garrafas: coge una garrafa llena en cada mano (esperan en el suelo, a los lados) y deja los brazos a los
       lados, con las garrafas junto a la cadera (cuelgan de su asa: los brazos, algo más abiertos que con mancuernas, para que no rocen
       las piernas); con la espalda recta, anda el tramo; y al llegar da la vuelta y vuelve al punto de partida. A la vuelta la cámara
       cambia de lado y lo ve venir, como a la ida (dosLados). La cámara, a su izquierda (el gemelo con mancuernas la tiene a la derecha):
       la media vuelta es hacia su izquierda, así que gira hacia la cámara y no se le ve la espalda ni un momento ── */
    COREO['paseo-granjero-garrafas'] = (function () {
      var W = paseo({ b: { e: 12.5, z: 90, g: 90, c: 5 }, m: NEUTRA }), R = [32.5, 0, 6], ASA = 27.6 + 8, P = W.P;
      delete P.h1; delete P.hm; delete P.h2;
      /* (de pie, las palmas ya hacia el cuerpo, dichas en el mundo como al coger: sin decirlas, al abrir los brazos hacia las asas las yemas daban un tirón) */
      P.s = { pel: [0, PIE, 3], p: { suelo: [SEP, 0], abre: 5 }, b: aLosLados(8), m: { tipo: 'suelta', palma: [-1, 0, 0] } };
      P.g = aCoger({ m: AL_CUERPO }, [R[0], ASA, R[2]]); P.g0 = aCoger({ m: AL_CUERPO }, [R[0], ASA, R[2]], null, 0.4);
      return dosLados({
        vista: [[38, 14], [-142, 12]], reposo: ['s', 'g0'], clavos: T2,
        material: [['botellas', { forma: 'garrafa', reposo: { i: R, d: [-R[0], R[1], R[2]] } }]],
        posturas: P, inicio: 's', encuadra: ['s', 'g', 'a0', 'af'],
        pasos: [{ sec: [['s', 0.6], ['g0', 0.6, 'entra', T2], ['g', 0.85, 'sale', T2], ['g', 0.3, null, T2], ['a0', 1.4, 'suave', T2]], desde: 's' },
                { sec: W.ida, desde: 'a0' },
                { sec: W.giro1.concat(W.regreso), desde: 'af' }]
      }, 'af', 'v0');
    })();

    /* ══════════════════════════════ CON BOTELLAS Y GARRAFAS (bloque 24) ══════════════════════════════ */
    /* la elevación de talones de pie con botellas: de pie y sin apoyo, con una botella en cada mano y los brazos a los lados (las palmas,
       hacia el cuerpo); sube los dos talones tanto como le resulte cómodo, de forma lenta y controlada, y los baja despacio */
    COREO['elevacion-talones-botellas'] = (function () {
      var q = deTalon(40), pies = function (t) { return { suelo: [10, 0], abre: 6, talon: t || 0 }; }, manos = { b: aLosLados(8), m: AL_CUERPO };
      return {
        vista: [[96, 10], [36, 14]], rastro: 'tli', esfuerzo: [0], clavos: T2, material: [['botellas']],
        posturas: { a: sobre(manos, { pel: [0, PIE - 0.6, 0], p: pies(0) }), b: sobre(manos, { pel: [0, PIE - 0.6 + q[1], q[0]], p: pies(40) }) },
        inicio: 'a',
        rep: [['b', 1.7, 'suave'], ['b', 0.6], ['a', 1.9, 'freno'], ['a', 0.4]],
        pasos: ['a', 'rep']
      };
    })();

    /* sentado en una silla, con botellas: erguido, con los pies en el suelo a la anchura de la cadera y una botella en cada mano, de pie
       sobre el muslo (la mano la sujeta: como las mancuernas de su gemelo); sube los dos talones empujando el suelo con las puntas, solo
       hasta donde resulte cómodo (las rodillas suben, y las botellas con ellas); y los baja despacio */
    COREO['elevacion-talones-sentado-botellas-silla'] = (function () {
      var en = function (talon) { var P = sentadoAlBorde(0, { p: { suelo: [10, 42], abre: 4, talon: talon, polo: [0.1, 1, 0.4] }, m: DE_PIE_EN_MANO }); return conAgarre(P, puntoEnMuslo(P, 30, 8.5 + 7.8 + talon * 0.05), [1, -0.6, -0.8]); };      /* (con el muslo inclinado, el canto del fondo de la botella, que sigue de pie, baja: sube lo que eso) */
      return {
        /* (las manos, clavadas a su camino con los pies: van con el muslo; sueltas, a media subida la botella se metía 1,6 cm en él) */
        vista: [[62, 10], [24, 16]], rastro: 'tli', esfuerzo: [0], clavos: ['ti', 'td', 'mi', 'md'], material: [['silla', { en: [0, -2], sesgo: -20 }], ['botellas']],
        posturas: { a: en(0), b: en(34) }, inicio: 'a',
        rep: [['b', 1.4, 'suave'], ['b', 0.5], ['a', 1.9, 'freno'], ['a', 0.4]],
        pasos: ['a', 'rep', { rep: 1.9 }]
      };
    })();

    /* a una pierna, en un escalón de la calle junto a una pared, con garrafa: la parte delantera de un pie, en el borde, con el talón en
       el aire; dobla la otra rodilla para levantar ese pie (cruzado por detrás del tobillo, como en su gemelo sin peso), pone las yemas
       de una mano en la pared (la derecha; la pared, delante, donde llegan las yemas) y lleva una garrafa en la otra (colgando junto a la
       cadera, del lado de la cámara); sube despacio el talón con la rodilla estirada, aguanta un momento arriba y lo baja despacio. Y el
       otro pie: la ficha no dice qué mano lleva la garrafa, así que no cambia de mano; cambian los pies (las piernas, reflejadas) ── */
    COREO['elevacion-talon-una-pierna-escalon-garrafa'] = (function () {
      var lleva = { bi: { e: 12.5, z: 90, g: 90, c: 5 }, mi: NEUTRA }, W = [-17, PIE + ALTO_E + 30, 26], P = {};
      var suelta = function (Q) { return sobre(lleva, sobre(Q, { bd: aLosLados(8), md: SUELTA })); };
      /* (dz: la muñeca, a eso de donde acaba y un par de dedos más abajo: la mano, de camino) */
      var enPared = function (Q, dz) { var R = sobre(lleva, sobre(Q, { bd: { a: [W[0], W[1] - (dz ? 2 : 0), W[2] - (dz || 0)], polo: [-0.5, -1, -0.3] } })); return sobre(R, { md: manoHacia(R, 'd', [0, 0.94, 0.34], [0, -0.34, 0.94], 'yemas', 0) }); };
      /* s: 1, sobre el pie izquierdo; −1, sobre el derecho. El otro, cruzado por detrás de su tobillo (o levantado de plano del escalón: d1) */
      var en = function (talon, s) {
        var q = deTalon(talon), A = s > 0 ? 'i' : 'd', B = s > 0 ? 'd' : 'i', c = { pel: [4 * s, PIE + ALTO_E + q[1] - 0.4, Z_PIE + q[0]] }, e = {}, t;
        c['p' + A] = enBorde(9 * s, talon); t = resolver(sobre(lleva, c))[A].tob;
        e['p' + B] = { a: [t[0] - 3.5 * s, t[1] + 6.5, t[2] - 9.5], polo: [-0.5 * s, 0, 1] }; e['t' + B] = { tob: 34 };
        return enPared(sobre(c, e));
      };
      var d1 = function (s) {
        var A = s > 0 ? 'i' : 'd', B = s > 0 ? 'd' : 'i', c = { pel: [1.5 * s, PIE + ALTO_E - 0.6, Z_PIE] };
        c['p' + A] = enBorde(9 * s, 0); c['p' + B] = { a: [-9 * s, ALTO_E + D.tobillo + 10, Z_PIE - 6], polo: [-0.2 * s, 0, 1] }; c['t' + B] = { punta: [-0.03 * s, -0.12, 0.992], arriba: [0, 0.992, 0.12] };
        return enPared(c);
      };
      var dosPies = { pel: [0, PIE + ALTO_E - 0.4, Z_PIE], pi: enBorde(9, 0), pd: enBorde(-9, 0) };
      /* la mano va a la pared por delante (n1) y llega de frente (n2): de un tirón desde el costado, las yemas la atravesaban 3,8 cm */
      P.n1 = sobre(lleva, sobre(dosPies, { bd: { a: [W[0] - 1, W[1] - 22, W[2] - 26], polo: [-0.5, -1, -0.3] }, md: { tipo: 'suelta', prono: 20 } })); P.n2 = enPared(dosPies, 8);
      P.s = suelta(dosPies); P.d = enPared(dosPies); P.d1 = d1(1); P.a = en(0, 1); P.b = en(40, 1); P.dv = P.d; P.d2 = d1(-1); P.a2 = en(0, -1); P.b2 = en(40, -1); P.a2f = P.a2;
      var Ed = resolver(P.d), ZP = busca(function (zp) { return manoAPlano(Ed.d, Ed.S.m.d, [0, 0, zp], [0, 0, -1]); }, -0.15, W[2] + 2, W[2] + 24);
      var KI = ['ti', 'md'], KD = ['td', 'md'], K2 = ['ti', 'td', 'md'];
      return {
        /* (la estela, en la cadera, que sube y baja con el talón de cualquiera de los dos pies: en el talón izquierdo se quedaría quieta en el segundo) */
        vista: [[96, 10], [150, 14]], rastro: 'pel', clavos: K2, clavosEn: { s: T2, a: KI, b: KI, a2: KD, b2: KD, a2f: KD }, enBola: T2,
        material: [ESCALON, ['pared', { z: ZP, normal: [0, 0, -1], ancho: 130 }], ['botellas', { forma: 'garrafa', lado: 'i' }]],
        posturas: P, inicio: 's', encuadra: ['s', 'b'],
        pasos: ['s', { sec: [['n1', 0.7, 'entra', T2], ['n2', 0.55, 'lineal', T2], ['d', 0.4, 'sale', T2], ['d1', 0.55, 'entra', K2], ['a', 0.75, 'sale', K2]], desde: 's' },
                { sec: [['b', 1.4, 'suave', KI], ['b', 0.7, null, KI], ['a', 1.8, 'freno', KI], ['d1', 0.35, 'entra', K2], ['dv', 0.35, 'sale', K2], ['d2', 0.35, 'entra', K2], ['a2', 0.45, 'sale', K2],
                        ['b2', 1.4, 'suave', KD], ['b2', 0.7, null, KD], ['a2f', 1.8, 'freno', KD]], desde: 'a', dura: 9.6 }]
      };
    })();

    /* ── el paseo de maleta con garrafa: una garrafa llena en una sola mano (la derecha: del lado de la cámara), con el brazo a lo largo
       del cuerpo y la garrafa junto a la cadera (cuelga de su asa, con el brazo algo abierto); con la espalda recta, anda el tramo, da la
       vuelta y vuelve al punto de partida; y se cambia la garrafa de mano (da la otra media vuelta, que deshace la primera, y se la pasa
       por delante con las dos manos en el asa) y repite el recorrido. Las medias vueltas, de cara a la cámara (paseo(…, true)); la cámara
       cambia de lado con él, según hacia dónde mira cada postura (idaYVuelta, porRumbo). Las posturas del segundo recorrido llevan «w» ── */
    COREO['paseo-maleta-garrafa'] = (function () {
      var brazo = { e: 14, z: 90, g: 90, c: 5 }, W = paseo({ bd: brazo, md: NEUTRA, bi: aLosLados(9), mi: SUELTA }, true), V = paseo({ bi: brazo, mi: NEUTRA, bd: aLosLados(9), md: SUELTA }, true), P = W.P, n, deI = ['x'];
      for (n in V.P) if (n.charAt(0) !== 'h' && n !== 'a0') { P[n + 'w'] = V.P[n]; deI.push(n + 'w'); }
      var ren = function (l) { return l.map(function (q) { return [q[0] + 'w', q[1], q[2], q[3]]; }); };
      /* las medias vueltas, un 15 % más despacio que con mancuernas: la garrafa cuelga más lejos del eje del cuerpo y, al girar, se movía 8,1 cm en un cuadro */
      var lenta = function (l) { return l.map(function (q) { return [q[0], Math.round(q[1] * 115) / 100, q[2], q[3]]; }); };
      P.x = conAgarre(sobre(P.a0, { m: { tipo: 'puno', barra: [1, 0, 0], palma: [0, 0, -1] }, mi: null, md: null, bi: null, bd: null }), [4.4, PIE - 5, 34], [1, -0.2, -0.6]);
      /* antes y después de pasársela, las manos dichas en el mundo tal como salen (su palma y el eje de su agarre), como en el asa: de
         una mano dicha por su giro a otra dicha por su barra, giraba de golpe (26° en un cuadro) */
      var enMundo = function (Q) { var E = resolver(Q), c = {}; ['i', 'd'].forEach(function (k) { c['m' + k] = { tipo: (Q['m' + k] || Q.m || SUELTA).tipo, barra: E[k].mano.eje, palma: E[k].mano.palma }; }); return sobre(Q, c); };
      P.a0m = enMundo(P.a0); P.a0wm = enMundo(V.P.a0); deI.push('a0wm');
      var g2 = lenta(W.giro2); g2[g2.length - 1][0] = 'a0m';
      return idaYVuelta({
        vista: [[-38, 14], [142, 12]], rastro: 'pel', clavos: T2, sinCuenta: true,
        material: [['botellas', { forma: 'garrafa', lado: 'd', cambia: { i: deI } }]],
        posturas: P, inicio: 'a0', encuadra: ['a0', 'af'],
        pasos: ['a0', { sec: W.ida.concat(lenta(W.giro1), W.regreso), desde: 'a0', dura: 6.9 },
                { sec: g2.concat([['x', 0.8, 'suave', T2], ['x', 0.25, null, T2], ['a0wm', 0.8, 'suave', T2]], ren(V.ida), lenta(ren(V.giro1)), ren(V.regreso)), desde: 'vf', dura: 10 }]
      }, ['af', 'v0'], null, { porRumbo: true });
    })();

    /* ── caminar haciendo ochos: dos botellas en el suelo, a 1,10 m una de otra; de pie entre las dos, anda alrededor de ellas dibujando
       un ocho (dos círculos de 55 cm de radio, uno alrededor de cada botella, que se tocan donde empieza: el primero, girando hacia su
       derecha; el segundo, hacia su izquierda), y al acabar se para y descansa de pie. Los pasos (nueve por círculo, de 38 cm) son los
       de un paseo (tramo, más arriba), puestos sobre la curva: cada pie cae a su lado del camino y mira hacia donde este va; la cadera,
       sobre el camino y mirando igual. El ocho se anda entero una vez, dure lo que dure el texto (dura): si no, lo dejaría a medias
       donde le pillase. Desde arriba y de lado (se ve el ocho, que el rastro va dibujando); en un ocho se le ve por todos los lados ── */
    COREO['caminar-haciendo-ochos'] = (function () {
      var R = 55, N = 9, L = 2 * Math.PI * R, PASO = L / N, SEP_O = 8, base = { b: aLosLados(9), m: SUELTA }, P = {}, sec = [], k;
      /* el camino: a «s» cm del principio, dónde está y hacia dónde va (el rumbo: 90, hacia +X); el primer círculo, alrededor de la botella de +Z */
      var camino = function (s) {
        var f = s / R;
        if (s <= L) return { x: R * Math.sin(f), z: R - R * Math.cos(f), r: 90 - f / RAD };
        f = (s - L) / R; return { x: R * Math.sin(f), z: -R + R * Math.cos(f), r: -270 + f / RAD };
      };
      /* un punto del camino, «lat» cm a su izquierda */
      var en = function (s, lat) { var c = camino(s), g = c.r * RAD; return [c.x + lat * Math.cos(g), c.z - lat * Math.sin(g)]; };
      var pie = function (lado, s, talon) { return { suelo: en(s, lado === 'i' ? SEP_O : -SEP_O), rumbo: camino(s).r, abre: 5, talon: talon || 0 }; };
      var cadera = function (s, lat, y) { var q = en(s, lat || 0); return [q[0], y, q[1]]; };
      P.s = sobre(base, { pel: cadera(3, 0, PIE - 0.6), giro: [90, 0, 0], pi: pie('i', 0), pd: pie('d', 0) });
      for (k = 1; k <= 2 * N; k++) {
        var a = k % 2 ? 'i' : 'd', o = a === 'i' ? 'd' : 'i', sg = a === 'i' ? 1 : -1, s1 = PASO * (k - 1), s2 = PASO * k, medio = PASO / 2, d = {}, m = {}, cm, g;
        /* el doble apoyo: el pie de delante, plano; el de atrás, ya de puntillas */
        d.pel = cadera(s1 + medio + 3, 0, D.tobillo + Math.sqrt(77.6 * 77.6 - (medio - 3) * (medio - 3))); d.giro = [camino(s1 + medio + 3).r - 3 * sg, 0, 0]; d.col = [0, 0, 3 * sg];
        d['p' + a] = pie(a, s2); d['p' + o] = k === 1 ? pie(o, 0, 30) : pie(o, s1, 30);
        P['d' + k] = sobre(base, d);
        /* el apoyo en una pierna: el otro pie pasa por el aire, con la punta algo caída y mirando hacia donde va */
        cm = camino(s2 - 5); g = cm.r * RAD;
        m.pel = cadera(s2 + 3.5, 1.2 * sg, PIE - 1); m.giro = [camino(s2 + 3.5).r, 0, 0];
        m['p' + a] = pie(a, s2); m['p' + o] = { a: cadera(s2 - 5, -sg * (SEP_O - 1), 16.5), polo: [Math.sin(g), 0.1, Math.cos(g)] };
        m['t' + o] = { punta: [0.99 * Math.sin(g), -0.14, 0.99 * Math.cos(g)], arriba: [0.14 * Math.sin(g), 0.99, 0.14 * Math.cos(g)] };
        P['m' + k] = sobre(base, m);
        sec.push(['d' + k, k === 1 ? 0.46 : 0.25, k === 1 ? 'entra' : 'lineal', ['t' + (k === 1 ? 'd' : o)]], ['m' + k, 0.28, 'lineal', ['t' + a]]);
      }
      P.f = sobre(base, { pel: cadera(2 * L + 3, 0, PIE - 0.6), giro: [90, 0, 0], pi: pie('i', 2 * L), pd: pie('d', 2 * L) });
      sec.push(['f', 0.38, 'sale', ['td']]);
      return {
        vista: [[62, 26], [124, 30]], rastro: 'pel', clavos: T2, sinCuenta: true, zoom: 0.8,
        material: [['botellas', { reposo: { i: [0, 0, R], d: [0, 0, -R] }, siempreEnReposo: true }]],
        posturas: P, inicio: 's', encuadra: ['s', 'm4', 'm5', 'm13', 'm14', 'm2', 'm7', 'm11', 'm16'],
        pasos: ['s', { sec: [['s', 0.5, null, T2]].concat(sec), desde: 's', dura: 11.2 }, 'f']
      };
    })();

    /* ══════════════════════════════ CON MOCHILA, CON BOLSAS DE LA COMPRA Y CON EL CUBO DE ARROZ (bloque 25, nota 165) ══════════════════════════════ */
    /* la elevación de talones de pie con la mochila a la espalda: los pies, a la anchura de la cadera, bien apoyados y con las puntas al
       frente; con el pecho alto y las rodillas un poco dobladas, empuja el suelo con la parte delantera de los pies y sube los talones;
       una pausa arriba, y los baja despacio. Los brazos, sueltos a los lados (ni la ficha ni sus fuentes dicen otra cosa) */
    COREO['elevacion-talones-mochila'] = (function () {
      var q = deTalon(40), pies = function (t) { return { suelo: [10, 0], abre: 1.5, talon: t || 0 }; }, manos = { b: aLosLados(8), m: SUELTA };
      return {
        vista: [[96, 10], [36, 14]], rastro: 'tli', esfuerzo: [0], clavos: T2, material: [['mochila']],
        posturas: { a: sobre(manos, { pel: [0, PIE - 1.5, 0], p: pies(0) }), b: sobre(manos, { pel: [0, PIE - 1.5 + q[1], q[0]], p: pies(40) }) },
        inicio: 'a',
        rep: [['b', 1.7, 'suave'], ['b', 0.7], ['a', 1.9, 'freno'], ['a', 0.4]],
        pasos: ['a', { sec: [['b', 1.7, 'suave']], desde: 'a' }, { rep: 1.7 }]
      };
    })();

    /* sentado, con la mochila sobre los muslos: erguido en una silla, con los pies en el suelo a la anchura de la cadera y la mochila
       cargada atravesada sobre los muslos (50-material.js), sujeta por sus dos extremos; sube los dos talones empujando el suelo con
       las puntas, solo hasta donde resulte cómodo (las rodillas suben, y la mochila con ellas); y los baja despacio */
    COREO['elevacion-talones-sentado-mochila-silla'] = (function () {
      var OM = { a: 'muslos', donde: 0.62 };
      var en = function (talon) {
        var P = sentadoAlBorde(0, { p: { suelo: [10, 42], abre: 4, talon: talon, polo: [0.1, 1, 0.4] }, m: { tipo: 'suelta', palma: [-1, 0, 0] } }), F = marcoMochila(resolver(P), OM);
        return conAgarre(P, mas(F.o, aplicar(F.B, [-1, 38 + 1.4, 7.5])), [1, -0.5, -0.7]);
      };
      return {
        vista: [[62, 10], [24, 16]], rastro: 'tli', esfuerzo: [0], clavos: ['ti', 'td', 'mi', 'md'], material: [['silla', { en: [0, -2], sesgo: -20 }], ['mochila', OM]],
        posturas: { a: en(0), b: en(34) }, inicio: 'a',
        rep: [['b', 1.4, 'suave'], ['b', 0.5], ['a', 1.9, 'freno'], ['a', 0.4]],
        pasos: ['a', 'rep', { rep: 1.9 }]
      };
    })();

    /* ── las bolsas de la compra (50-material.js, bolsas): cuelgan a plomo del puño; con los brazos a los lados y las palmas hacia el
       cuerpo, su ancho va de delante atrás, junto a la pierna ── */
    var Y_BOLSA = 29 + 9;                 /* a qué altura queda el puño que coge la bolsa que espera en el suelo: su alto y sus asas */

    /* el paseo del granjero con dos bolsas de la compra, con el mismo peso (dos botellas cada una): esperan en el suelo, a los lados;
       se agacha, coge una en cada mano con un agarre firme y se pone de pie; con los brazos a los lados y la espalda recta, anda el
       tramo; al llegar da la vuelta (hacia su izquierda, de cara a la cámara) y vuelve al punto de partida. Como el de las garrafas
       del bloque 24: sus pasos y su media vuelta; a la vuelta, la cámara cambia de lado */
    COREO['paseo-granjero-bolsas'] = (function () {
      var W = paseo({ b: { e: 12.5, z: 90, g: 90, c: 5 }, m: NEUTRA }), R = [32.5, 6], P = W.P;
      delete P.h1; delete P.hm; delete P.h2;
      P.s = { pel: [0, PIE, 3], p: { suelo: [SEP, 0], abre: 5 }, b: aLosLados(8), m: { tipo: 'suelta', palma: [-1, 0, 0] } };
      P.g = aCoger({ m: AL_CUERPO }, [R[0], Y_BOLSA, R[1]]); P.g0 = aCoger({ m: AL_CUERPO }, [R[0], Y_BOLSA, R[1]], null, 0.4);
      /* al ponerse de pie, las manos dichas en el mundo tal como quedan en a0 (su palma y el eje del puño): de la mano dicha por su palma
         (al coger) a la dicha por su giro (al andar), el puño giraba por el camino y la bolsa, que va con él, se metía 1,9 cm en el muslo */
      P.a0m = (function (Q) { var E = resolver(Q), c = {}; ['i', 'd'].forEach(function (k) { c['m' + k] = { tipo: 'puno', barra: E[k].mano.eje, palma: E[k].mano.palma }; }); return sobre(Q, c); })(P.a0);
      return dosLados({
        vista: [[38, 14], [-142, 12]], reposo: ['s', 'g0'], clavos: T2,
        material: [['bolsas', { reposo: { i: R, d: [-R[0], R[1]] } }]],
        posturas: P, inicio: 's', encuadra: ['s', 'g', 'a0', 'af'],
        pasos: [{ sec: [['s', 0.6], ['g0', 0.6, 'entra', T2], ['g', 0.85, 'sale', T2], ['g', 0.3, null, T2], ['a0m', 1.4, 'suave', T2]], desde: 's' },
                { sec: W.ida, desde: 'a0' },
                { sec: W.giro1.concat(W.regreso), desde: 'af' }]
      }, 'af', 'v0');
    })();

    /* el paseo de maleta con una bolsa de la compra (unas latas y una botella): la coge con una mano; erguido y con el cuerpo centrado,
       anda hasta un extremo de la habitación y vuelve; y repite con la bolsa en la otra mano (se la pasa por delante, con las dos manos
       juntas en las asas). Como el de la garrafa del bloque 24: sus pasos, sus medias vueltas (de cara a la cámara) y su cambio de mano;
       la cámara cambia de lado con él (idaYVuelta, porRumbo). Las posturas del segundo recorrido llevan «w» */
    COREO['paseo-maleta-bolsa'] = (function () {
      var brazo = { e: 14, z: 90, g: 90, c: 5 }, W = paseo({ bd: brazo, md: NEUTRA, bi: aLosLados(9), mi: SUELTA }, true), V = paseo({ bi: brazo, mi: NEUTRA, bd: aLosLados(9), md: SUELTA }, true), P = W.P, n, deI = ['x'];
      for (n in V.P) if (n.charAt(0) !== 'h' && n !== 'a0') { P[n + 'w'] = V.P[n]; deI.push(n + 'w'); }
      var ren = function (l) { return l.map(function (q) { return [q[0] + 'w', q[1], q[2], q[3]]; }); };
      var lenta = function (l) { return l.map(function (q) { return [q[0], Math.round(q[1] * 115) / 100, q[2], q[3]]; }); };
      P.x = conAgarre(sobre(P.a0, { m: { tipo: 'puno', barra: [0, 0, 1], palma: [-1, 0, 0] }, mi: null, md: null, bi: null, bd: null }), [4.4, PIE - 5, 34], [1, -0.2, -0.6]);
      var enMundo = function (Q) { var E = resolver(Q), c = {}; ['i', 'd'].forEach(function (k) { c['m' + k] = { tipo: (Q['m' + k] || Q.m || SUELTA).tipo, barra: E[k].mano.eje, palma: E[k].mano.palma }; }); return sobre(Q, c); };
      P.a0m = enMundo(P.a0); P.a0wm = enMundo(V.P.a0); deI.push('a0wm');
      /* de un costado a las dos manos, y de ellas al otro costado, la bolsa (26 cm de ancho) rodea el muslo: la mano que la lleva
         pasa por delante y por fuera de él (xv, xw). En línea recta, su canto se metía 2,4 cm en el muslo */
      P.xv = conAgarre(P.a0m, [-30, PIE - 9.5, 23], [-1, -0.1, -0.6], 'bd'); P.xw = conAgarre(P.a0wm, [30, PIE - 9.5, 23], [1, -0.1, -0.6], 'bi'); deI.push('xw');
      var g2 = lenta(W.giro2); g2[g2.length - 1][0] = 'a0m';
      return idaYVuelta({
        vista: [[-38, 14], [142, 12]], rastro: 'pel', clavos: T2, sinCuenta: true,
        material: [['bolsas', { lado: 'd', cambia: { i: deI }, dentro: ['lata', 'botella', 'lata'] }]],
        posturas: P, inicio: 'a0', encuadra: ['a0', 'af'],
        pasos: ['a0', { sec: W.ida.concat(lenta(W.giro1), W.regreso), desde: 'a0', dura: 6.9 },
                { sec: g2.concat([['xv', 0.4, 'entra', T2], ['x', 0.55, 'sale', T2], ['x', 0.25, null, T2], ['xw', 0.55, 'entra', T2], ['a0wm', 0.4, 'sale', T2]], ren(V.ida), lenta(ren(V.giro1)), ren(V.regreso)), desde: 'vf', dura: 10.2 }]
      }, ['af', 'v0'], null, { porRumbo: true });
    })();

    /* ══════════ el cubo de arroz ══════════
       De rodillas, sentado hacia los talones, con el cubo delante, en el suelo (50-material.js, cubo: se trasluce, para que la mano se
       vea dentro). Las fichas no dicen cómo se pone ni dónde va el cubo (sus fuentes tampoco: Nationwide Children's, CommonSpirit Health
       y el hospital de Bath, que usa un cuenco): el único material de la ficha es el cubo, así que va en el suelo, y de rodillas es
       como la mano le llega al fondo. Trabaja una mano y la otra descansa en su muslo; después, la otra mano, y la cámara cambia de lado.
       anteCubo(s, inc, g, mano): s, −1 la mano derecha y 1 la izquierda; inc, lo que se inclina el tronco; g, dónde va el centro de
       esa mano ([x hacia su lado, y, z desde el centro del cubo]); mano, cómo va */
    var Z_CUBO = 22.5, CUBO_ARROZ = 19;
    function anteCubo(s, inc, g, mano) {
      var k = s < 0 ? 'd' : 'i', o = s < 0 ? 'i' : 'd', c = {};
      c['m' + k] = mano; c['m' + o] = { tipo: 'suelta', palma: [0, -1, 0] };
      var P = arrodillado(30, inc, sobre({ cab: [-inc * 0.5, 0, 0], hom: [0, 0] }, c));
      P = conAgarre(P, puntoEnMuslo(P, 21, 9.3 + 1.6, o), [-s, -0.2, -0.8], 'b' + o);
      return g ? conPuno(P, [s * g[0], g[1], Z_CUBO + g[2]], [s, 0.25, -0.7], 'b' + k) : conAgarre(P, puntoEnMuslo(P, 21, 9.3 + 1.6, k), [s, -0.2, -0.8], 'b' + k);
    }
    /* la mano que trabaja en el cubo (s, como en anteCubo), dicha en el mundo: la palma mira hacia dentro (hacia la otra mano) y «gira»
       grados hacia abajo y atrás (la palma se vuelve hacia abajo: hacia dentro) o, en negativo, hacia arriba y delante (hacia fuera);
       mun, lo que se dobla la muñeca. Dicha por el giro del antebrazo saltaba: con el brazo estirado del todo, en el fondo, el codo no
       dice hacia dónde mira la mano (65° en un cuadro), y de una manera de decirla a otra giraba de golpe (hasta 90°) */
    function enCubo(s, tipo, mun, gira) { var g = (gira || 0) * RAD; return { tipo: tipo, palma: [-s * Math.cos(g), -0.5 * Math.sin(g), -0.87 * Math.sin(g)], mun: mun || 0 }; }

    /* hundir la mano y agarrar: mete la mano en el arroz, intentando llegar hasta el fondo; con la mano dentro, agarra el arroz y lo va
       pasando por la mano para que caiga por un lado (cierra el puño, lo saca, y el arroz cae por el lado del meñique); y lo hace con
       las dos manos */
    COREO['cubo-arroz-hundir-y-agarrar'] = (function () {
      var P = {}, una = function (s, r) {
        P['k' + r] = sobre(anteCubo(s, 8), { mi: { tipo: 'suelta', palma: [0, -1, 0] }, md: { tipo: 'suelta', palma: [0, -1, 0] } });
        P['v' + r] = anteCubo(s, 28, [0.5, CUBO_ARROZ + 17, 0], enCubo(s, 'abierta'));
        P['f' + r] = anteCubo(s, 47, [0.5, 9.6, 1.5], enCubo(s, 'abierta'));
        P['c' + r] = anteCubo(s, 47, [0.5, 9.6, 1.5], enCubo(s, 'puno'));
        P['s' + r] = anteCubo(s, 36, [0.5, CUBO_ARROZ + 10.5, 0], enCubo(s, 'puno'));
      };
      una(-1, ''); una(1, '2'); P.km = P.k; P.sf = P.s; P.s2f = P.s2;
      var agarra = function (r, fin) { return [['c' + r, 0.5, 'suave'], ['c' + r, 0.25], ['s' + r, 0.85, 'suave'], [fin || 's' + r, 1.5]]; };
      return dosLados({
        vista: [[-52, 24], [-96, 18]], rastro: 'manos', clavos: T2,
        material: [['cubo', { en: [0, Z_CUBO], arroz: CUBO_ARROZ, cae: { d: ['s', 'sf'], i: ['s2', 's2f'] } }]],
        posturas: P, inicio: 'k', encuadra: ['k', 'f'],
        pasos: [{ sec: [['k', 0.6], ['v', 0.9, 'suave'], ['f', 1.2, 'suave']], desde: 'k' },
                { sec: agarra('').concat([['f', 0.9, 'suave']], agarra('', 'sf')), desde: 'f', dura: 7.4 },
                { sec: [['km', 1.0, 'suave'], ['v2', 1.0, 'suave'], ['f2', 1.2, 'suave']].concat(agarra('2'), [['f2', 0.9, 'suave']], agarra('2', 's2f')), desde: 'sf', dura: 10.6 }]
      }, 'sf', 'v2');
    })();

    /* la muñeca, los giros y los dedos: con la mano cerrada en puño, la hunde en el arroz mientras dobla y estira la muñeca; repite
       el movimiento con la mano abierta; con la mano dentro del arroz, la gira hacia dentro y hacia fuera, y abre los dedos con
       fuerza; los hace seguidos y después los repite con la otra mano */
    COREO['cubo-arroz-muneca-giros-dedos'] = (function () {
      var P = {}, G = 34;
      var una = function (s, r) {
        var m = function (tipo, mun, gira) { return enCubo(s, tipo, mun, gira); };
        P['k' + r] = sobre(anteCubo(s, 8), { mi: { tipo: 'suelta', palma: [0, -1, 0] }, md: { tipo: 'suelta', palma: [0, -1, 0] } });
        /* el puño: arriba; y hundiéndose en tres tiempos, doblando y estirando la muñeca */
        P['p0' + r] = anteCubo(s, 28, [0.5, CUBO_ARROZ + 15, 0], m('puno', 0));
        P['p1' + r] = anteCubo(s, 38, [-1, 16, 2.5], m('puno', G)); P['p2' + r] = anteCubo(s, 43, [-1, 12.5, 2.5], m('puno', -G)); P['p3' + r] = anteCubo(s, 46, [-1, 10, 2.5], m('puno', G));
        /* la mano abierta: lo mismo */
        P['q0' + r] = anteCubo(s, 28, [0.5, CUBO_ARROZ + 15, 0], m('abierta', 0));
        P['q1' + r] = anteCubo(s, 38, [-1, 16.5, 2.5], m('abierta', G)); P['q2' + r] = anteCubo(s, 43, [-1, 13.5, 2.5], m('abierta', -G)); P['q3' + r] = anteCubo(s, 46, [-1, 11.5, 2.5], m('abierta', G));
        /* dentro del arroz: gira hacia dentro y hacia fuera; y abre los dedos con fuerza */
        P['g0' + r] = anteCubo(s, 46, [-1, 11.5, 2.5], m('abierta', 0));
        P['gi' + r] = anteCubo(s, 46, [-1, 11.5, 2.5], m('abierta', 0, 62)); P['go' + r] = anteCubo(s, 46, [-1, 11.5, 2.5], m('abierta', 0, -62));
        P['dp' + r] = anteCubo(s, 46, [-1, 11.5, 2.5], m('puno', 0)); P['ds' + r] = anteCubo(s, 46, [-1, 11.5, 2.5], m('separados', 0));
      };
      una(-1, ''); una(1, '2'); P.km = P.k; P.dsf = P.ds; P.q0f = P.q0;
      var T = function (n, t, c) { return [n, t, c]; };
      var puno = function (r) { return [T('p1' + r, 0.7, 'suave'), T('p2' + r, 0.7, 'suave'), T('p3' + r, 0.7, 'suave')]; };
      var abierta = function (r) { return [T('q1' + r, 0.7, 'suave'), T('q2' + r, 0.7, 'suave'), T('q3' + r, 0.7, 'suave')]; };
      var giros = function (r) { return [T('gi' + r, 0.6, 'suave'), T('go' + r, 0.8, 'suave'), T('gi' + r, 0.8, 'suave'), T('g0' + r, 0.5, 'suave')]; };
      var dedos = function (r, fin) { return [T('dp' + r, 0.4, 'suave'), T('ds' + r, 0.35, 'empuje'), T('ds' + r, 0.3), T('dp' + r, 0.4, 'suave'), T(fin || 'ds' + r, 0.35, 'empuje')]; };
      return dosLados({
        vista: [[-52, 24], [-96, 18]], rastro: 'manos', clavos: T2,
        material: [['cubo', { en: [0, Z_CUBO], arroz: CUBO_ARROZ }]],
        posturas: P, inicio: 'k', encuadra: ['k', 'p3'],
        pasos: [{ sec: [T('k', 0.5), T('p0', 0.9, 'suave')].concat(puno(''), [T('p3', 0.3)]), desde: 'k' },
                { sec: [T('q0', 0.9, 'suave')].concat(abierta(''), [T('q3', 0.3)]), desde: 'p3' },
                { sec: [T('g0', 0.4, 'suave')].concat(giros(''), dedos('', 'dsf')), desde: 'q3', dura: 5.6 },
                { sec: [T('q0f', 0.7, 'suave'), T('km', 1.0, 'suave'), T('p02', 1.0, 'suave')].concat(puno('2'), [T('q02', 0.8, 'suave')], abierta('2'), [T('g02', 0.4, 'suave')], giros('2'), dedos('2')), desde: 'dsf', dura: 13.8 }]
      }, 'q0f', 'p02');
    })();

    /* ── (nota 141) el cuello, en línea con la espalda ── En tabla boca abajo la cabeza no se levanta (cuelloEnLinea, en 70-coreografias.js) */
    ['flexiones-yemas-dedos'].forEach(function (id) { cuelloEnLinea(COREO[id]); });

  })();
    return {"curl-muneca-barra": "4266eb432a67", "curl-muneca-inverso-barra": "1fd63d360b95", "curl-muneca-mancuernas": "7aa0fc37af51", "curl-muneca-inverso-mancuernas": "d0445519b44b", "desviacion-radial-cubital-peso": "83ea64be8000", "curl-muneca-polea": "018ea2199778", "flexoextension-muneca-de-pie": "79bcff36bf27", "pronacion-supinacion-mancuerna": "e089843c5818", "paseo-granjero": "4f3f01c25ab8", "paseo-granjero-toalla": "000ab7b0d711", "paseo-mancuerna-por-extremo": "78c12ff57d0e", "dominada-con-toallas": "c4ac5564db96", "flexiones-yemas-dedos": "e44fd2e78a14", "estiramiento-flexores-muneca": "06005f8d2c7e", "estiramiento-extensores-muneca": "c07b3c3e48c4", "estiramiento-oracion": "b2bcc0aff59b", "elevacion-talon-una-pierna": "523e85ee24f5", "elevacion-talones-bajada-una-pierna": "d24b81b2acdc", "elevacion-talon-una-pierna-escalon": "c7735180efe2", "elevacion-talones-escalon-mancuerna": "76908d2c4260", "elevacion-talones-barra": "008a1f756a34", "elevacion-talones-sentado-barra": "17d31911ca5b", "elevacion-talones-sentado-mancuernas": "1414ec21b015", "elevacion-talon-sentado-una-pierna": "cbc69b5a115b", "elevacion-talones-sentado": "d16c9e155f78", "elevacion-tibial-de-pie": "4d6423829fc2", "toques-puntas-sentado": "4d727ce9db67", "saltos-pogo-altos": "a11de34fcb70", "saltos-pogo-laterales": "0f9b5ac44cd7", "saltos-laterales-una-pierna": "6347536b32d7", "estiramiento-soleo-pared": "fc149250bd1f", "estiramiento-soleo-escalon": "a2991f81025c", "estiramiento-pantorrilla-toalla": "adef27d88a3c", "estiramiento-tibial-rodillas": "a5082796d817", "estiramiento-tobillo-sentado": "29969aaebf7c", "abrir-cerrar-manos": "9f07a9909db7", "tiron-dedos-enganchados": "53e1d5a77fef", "equilibrio-puntillas-talones": "e10c2ad1e104", "saltador-alto-sin-salto": "024e4328e0f4", "medio-salto-tijera": "f1a64eecc70f", "salto-con-giro-alterno": "c66e6d2469b3", "saltos-cruzando-pies": "c0a93d6e55ac", "saltos-pata-coja-en-el-sitio": "e3e2b872a64d", "salto-cuarto-de-giro-alterno": "ccdb4e60fce3", "rodilla-al-pecho-saltando-de-lado": "b9a60f9d0638", "flexoextension-muneca-botellas": "3144ecc5e3af", "curl-muneca-botellas-banco-parque": "19406359e990", "curl-muneca-inverso-botellas-banco-parque": "ab331deb078b", "pronacion-supinacion-botellas-banco-parque": "663cddb15c30", "curl-muneca-botella-mesa": "247e89da642d", "curl-muneca-inverso-lata-mesa": "20e1ac46bc9f", "desviacion-radial-cubital-botella-mesa": "43b216c13efe", "pronacion-supinacion-botella-mesa": "dedc57447c25", "paseo-granjero-garrafas": "61ea96a6d608", "elevacion-talones-botellas": "3ff48717b89c", "elevacion-talones-sentado-botellas-silla": "5a4586fb1ace", "elevacion-talon-una-pierna-escalon-garrafa": "3ca2372fa4aa", "paseo-maleta-garrafa": "674dcc8dddde", "caminar-haciendo-ochos": "7e599aefd1a6", "elevacion-talones-mochila": "7d186f434780", "elevacion-talones-sentado-mochila-silla": "484cd8fc05af", "paseo-granjero-bolsas": "84b6da5a76b2", "paseo-maleta-bolsa": "e0f81405d703", "cubo-arroz-hundir-y-agarrar": "0372db34a515", "cubo-arroz-muneca-giros-dedos": "386fce8f7ec2"};
  });
})();
