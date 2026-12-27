  /* ───────────────────────── el director ─────────────────────────
     Toma una coreografía (posturas clave, la repetición, lo que va clavado) y la interpreta:
     dónde está Jérôme en cada instante, qué cara pone, cómo brillan los músculos, por dónde va
     la estela. No sabe de textos ni de botones: eso es del reproductor. */
  function refleja(P) {
    /* la misma postura, del otro lado */
    var R = {}, k;
    for (k in P) R[k] = P[k];
    if (P.pel) R.pel = [-P.pel[0], P.pel[1], P.pel[2]];
    if (P.giro) R.giro = [-(P.giro[0] || 0), P.giro[1] || 0, -(P.giro[2] || 0)];
    if (P.col) R.col = [P.col[0] || 0, -(P.col[1] || 0), -(P.col[2] || 0)];
    if (P.cab) { R.cab = [P.cab[0] || 0, -(P.cab[1] || 0), -(P.cab[2] || 0)]; if (P.cab[3] || P.cab[4]) { R.cab[3] = P.cab[3] || 0; R.cab[4] = P.cab[4] || 0; } }   /* el deslizamiento de la cabeza no cambia de lado */
    if (P.hom && !P.hom.length) R.hom = { i: P.hom.d, d: P.hom.i };
    ['b', 'm', 'p', 't'].forEach(function (q) {
      delete R[q + 'i']; delete R[q + 'd'];
      if (P[q + 'i']) R[q + 'd'] = reflejo(P[q + 'i']);
      if (P[q + 'd']) R[q + 'i'] = reflejo(P[q + 'd']);
    });
    return R;
  }
  /* (29-11-2026) rotada(P, g, c): la misma postura, vuelta «g» grados sobre la vertical que pasa por c = [x, z] (el origen, si no se dice): la pelvis, hacia
     dónde mira (g positivo: hacia +X, como el rumbo) y todo lo que va dicho en el mundo (dónde pisa un pie, a dónde va una mano o un
     tobillo, hacia dónde mira una palma, una punta o una barra). Lo que va dicho en el cuerpo (ángulos, o «en» el tórax o la pelvis)
     gira con él y no se toca. Lo que se escribe una vez para los dos lados (b, m, p, t) se parte en sus dos lados: reflejar y girar
     no da lo mismo que girar y reflejar. Si no trae piernas, se le ponen las de por defecto (que pisan en ±X del mundo). No sabe
     girar una postura con «base»: esa trae su orientación dicha de otra manera.
     Con d = [dx, dz], además, corrida eso por el suelo después de girarla (movida(P, d) es solo eso, y vale también con «base») */
  function rotada(P, g, c, d) {
    if (P.base && g) throw new Error('rotada: la postura trae «base»');
    var R = {}, k, cs = Math.cos(g * RAD), sn = Math.sin(g * RAD), cx = c ? c[0] : 0, cz = c ? c[1] : 0, dx = d ? d[0] : 0, dz = d ? d[1] : 0;
    var dir = function (v) { return [v[0] * cs + v[2] * sn, v[1], -v[0] * sn + v[2] * cs]; };
    var pos = function (v) { var w = dir([v[0] - cx, v[1], v[2] - cz]); return [w[0] + cx + dx, w[1], w[2] + cz + dz]; };
    var miembro = function (q, brazo, s) {
      var r = {}, n, d;
      for (n in q) r[n] = q[n];
      if (q.a && !q.en) r.a = pos(q.a);
      if (q.polo && !q.en) r.polo = dir(q.polo);
      /* el codo de un brazo que va a un punto del mundo y no dice hacia dónde: el esqueleto lo pone hacia fuera, abajo y atrás, en los
         ejes del mundo; aquí se dice ya, vuelto. Y el brazo que cuelga lleva sus ejes vueltos */
      if (brazo && q.a && !q.en && !q.polo) r.polo = dir([s * 0.5, -1, -0.4]);
      if (q.cuelga) r.gira = (q.gira || 0) + g;
      if (q.suelo) { d = pos([q.suelo[0], 0, q.suelo[1]]); r.suelo = [d[0], d[2]]; if (q.rumbo != null) r.rumbo = q.rumbo + g; }
      ['punta', 'arriba', 'palma', 'barra', 'dedos'].forEach(function (n) { if (q[n]) r[n] = dir(q[n]); });
      return r;
    };
    for (k in P) R[k] = P[k];
    R.pel = pos(P.pel || [0, D.pelvis, 0]);
    if (g || !P.base) R.giro = [((P.giro && P.giro[0]) || 0) + g, (P.giro && P.giro[1]) || 0, (P.giro && P.giro[2]) || 0];
    if (!P.p && !P.pi && !P.pd) R.p = { suelo: [D.caderaX, 0], abre: 6 };
    ['b', 'm', 'p', 't'].forEach(function (q) {
      var los = R[q];
      delete R[q];
      if (los && !R[q + 'i']) R[q + 'i'] = los;
      if (los && !R[q + 'd']) R[q + 'd'] = reflejo(los);
      if (R[q + 'i']) R[q + 'i'] = miembro(R[q + 'i'], q === 'b', 1);
      if (R[q + 'd']) R[q + 'd'] = miembro(R[q + 'd'], q === 'b', -1);
    });
    return R;
  }
  /* la misma postura, corrida d = [dx, dz] por el suelo: la pelvis y todo lo dicho en el mundo (para lo que anda sobre la pista: la
     postura «de viaje», llevada a su sitio) */
  function movida(P, d) { return rotada(P, 0, null, d); }
  /* la misma postura, vista en un espejo puesto de través (el plano Z = z0; 0 si no se dice): del otro lado y mirando hacia atrás. Es
     reflejarla y darle media vuelta. Para lo que se hace primero de un lado y después del otro junto a algo que no se mueve (una pared,
     una polea): el cuerpo se da la vuelta y lo de fuera sigue donde estaba */
  function deVuelta(P, z0) {
    var R = refleja(P);
    /* el pie plantado que dice hacia dónde apunta («rumbo»): reflejo() no lo toca (hay coreografías que cuentan con eso), y en un espejo
       apunta hacia el otro lado */
    ['p', 'pi', 'pd'].forEach(function (k) { var q = R[k], r, n; if (q && q.rumbo != null) { r = {}; for (n in q) r[n] = q[n]; r.rumbo = -q.rumbo; R[k] = r; } });
    return rotada(R, 180, [0, z0 || 0]);
  }
  /* una postura sobre otra: lo que diga la segunda manda */
  function sobre(base, cambios) {
    var R = {}, k;
    for (k in base) R[k] = base[k];
    for (k in cambios) {
      R[k] = cambios[k];
      /* si se da un lado, el compartido deja de valer para ese lado; y al revés */
      if (/^[bmpt][id]$/.test(k) && R[k.charAt(0)] && !cambios[k.charAt(0)]) {
        var o = k.charAt(1) === 'i' ? 'd' : 'i';
        if (!R[k.charAt(0) + o]) R[k.charAt(0) + o] = o === 'i' ? R[k.charAt(0)] : reflejo(R[k.charAt(0)]);
        delete R[k.charAt(0)];
      } else if (/^[bmpt]$/.test(k)) { delete R[k + 'i']; delete R[k + 'd']; if (cambios[k + 'i']) R[k + 'i'] = cambios[k + 'i']; if (cambios[k + 'd']) R[k + 'd'] = cambios[k + 'd']; }
    }
    return R;
  }
  var PUNTOS = {
    mi: function (E) { return E.i.agarre; }, md: function (E) { return E.d.agarre; }, manos: function (E) { return mezcla(E.i.agarre, E.d.agarre, 0.5); },
    ci: function (E) { return E.i.cod; }, cd: function (E) { return E.d.cod; }, codos: function (E) { return mezcla(E.i.cod, E.d.cod, 0.5); },
    hi: function (E) { return E.i.hom; }, hd: function (E) { return E.d.hom; }, hombros: function (E) { return mezcla(E.i.hom, E.d.hom, 0.5); },
    ti: function (E) { return E.i.tob; }, td: function (E) { return E.d.tob; }, pies: function (E) { return mezcla(E.i.suela, E.d.suela, 0.5); },
    pi: function (E) { return mas(E.i.suela, por(E.i.punta, 6)); }, pd: function (E) { return mas(E.d.suela, por(E.d.punta, 6)); },
    tli: function (E) { return E.i.talon; }, tld: function (E) { return E.d.talon; }, dpi: function (E) { return E.i.dedosPie; }, dpd: function (E) { return E.d.dedosPie; },
    ri: function (E) { return E.i.rod; }, rd: function (E) { return E.d.rod; }, rodillas: function (E) { return mezcla(E.i.rod, E.d.rod, 0.5); },
    pel: function (E) { return E.pel; }, cab: function (E) { return mas(E.cab, aplicar(E.Bc, [0, 16, 2])); }, pecho: function (E) { return mas(E.tor, aplicar(E.Bt, [0, 12, 12])); },
    espalda: function (E) { return mas(E.lum, aplicar(E.Bl, [0, 6, -10])); }, abdomen: function (E) { return mas(E.lum, aplicar(E.Bl, [0, 3, 10.5])); },
    gluteos: function (E) { return mas(E.pel, aplicar(E.Bp, [0, -2, -12])); }, cadera: function (E) { return E.pel; }, barbilla: function (E) { return mas(E.cab, aplicar(E.Bc, [0, 1, 9])); }
  };

  /* ── el presentador (el busto, de frente) ──
     Las posturas clave de sus gestos. Se escriben como las de un ejercicio; lo que no se dice, cuelga suelto. */
  var PRESENTA = {
    listo: { m: { tipo: 'suelta' } },
    /* se asoma por un lado, ladeado (así espera en la portada); se recoge un poco, entra pasándose y se endereza */
    asoma: { pel: [-60, D.pelvis - 1, 0], giro: [0, 0, 21], cab: [-2, 6, 7], hom: { i: [1.5, 0], d: [0, 0] }, m: { tipo: 'suelta' } },
    asoma0: { pel: [-65, D.pelvis - 2, 0], giro: [0, 0, 25], cab: [-3, 8, 9], hom: { i: [2, 0], d: [0, 0] }, m: { tipo: 'suelta' } },
    entra: { pel: [5, D.pelvis, 0], giro: [0, 0, -5], cab: [0, 0, -3], m: { tipo: 'suelta' } },
    /* la misma entrada, con la mano ya subiendo: llega saludando */
    entraS: { pel: [5, D.pelvis, 0], giro: [0, 0, -5], cab: [0, 0, -3], hom: { i: [1.2, 0], d: [0, 0] }, bi: { e: 70, z: 48, g: 0, c: 118 }, mi: { tipo: 'abierta', prono: 0 }, md: { tipo: 'suelta' } },
    /* saluda con la mano: el antebrazo va y viene, y la muñeca llega un poco después */
    saluda1: { cab: [-2, 0, 5], col: [0, 2.5, 0], hom: { i: [2.4, 0], d: [0, 0] }, bi: { e: 126, z: 66, g: 0, c: 46 }, mi: { tipo: 'abierta', prono: 0, lat: -13 }, md: { tipo: 'suelta' } },
    saluda2: { cab: [-2, 0, 7], col: [0, 3.5, 0], hom: { i: [2.8, 0], d: [0, 0] }, bi: { e: 122, z: 66, g: 0, c: 88 }, mi: { tipo: 'abierta', prono: 0, lat: 13 }, md: { tipo: 'suelta' } },
    /* el saludo de visera: sube el codo, la mano plana a la ceja (la cabeza mide desde la barbilla: la ceja queda a 161 cm), y sale */
    visera0: { cab: [0, -3, 2], hom: { i: [1.2, 0], d: [0, 0] }, bi: { e: 68, z: 58, g: 22, c: 100 }, mi: { tipo: 'plana', prono: -60 }, md: { tipo: 'suelta' } },
    visera1: { cab: [-3, -5, 4], hom: { i: [2, 0], d: [0, 0] }, bi: { e: 100, z: 55, g: 20, c: 122 }, mi: { tipo: 'plana', prono: -90 }, md: { tipo: 'suelta' } },
    visera2: { cab: [-5, 4, 5], hom: { i: [1.2, 0], d: [0, 0] }, bi: { e: 104, z: 58, g: 16, c: 88 }, mi: { tipo: 'plana', prono: -70 }, md: { tipo: 'suelta' } },
    /* «¡vamos!»: recoge el puño y lo sube */
    vamos0: { pel: [0, D.pelvis - 3.2, 0], giro: [0, 5, 0], cab: [5, 0, 0], bi: { e: 26, z: 26, g: 0, c: 104 }, mi: { tipo: 'puno', prono: -20 }, md: { tipo: 'suelta' } },
    vamos1: { pel: [0, D.pelvis + 1.6, 0], giro: [0, -4, 0], col: [-2, 0, 0], cab: [-7, 0, 4], hom: { i: [3, 0], d: [0, 0] }, bi: { e: 100, z: 52, g: 0, c: 122 }, mi: { tipo: 'puno', prono: -20 }, md: { tipo: 'puno' } },
    vamos2: { cab: [-3, 0, 3], hom: { i: [1.6, 0], d: [0, 0] }, bi: { e: 90, z: 52, g: 0, c: 114 }, mi: { tipo: 'puno', prono: -20 }, md: { tipo: 'suelta' } },
    /* un consejo: el índice arriba, y lo menea */
    consejo0: { cab: [3, 0, 0], bi: { e: 24, z: 30, g: 0, c: 92 }, mi: { tipo: 'indice', prono: 0 }, md: { tipo: 'suelta' } },
    consejo: { cab: [2, 0, 4], hom: { i: [1.2, 0], d: [0, 0] }, bi: { e: 42, z: 36, g: 0, c: 118 }, mi: { tipo: 'indice', prono: 0 }, md: { tipo: 'suelta' } },
    consejoA: { cab: [2, 3, 5], hom: { i: [1.2, 0], d: [0, 0] }, bi: { e: 43, z: 36, g: 0, c: 118 }, mi: { tipo: 'indice', prono: 0, lat: 15 }, md: { tipo: 'suelta' } },
    consejoB: { cab: [2, -3, 3], hom: { i: [1.2, 0], d: [0, 0] }, bi: { e: 43, z: 36, g: 0, c: 118 }, mi: { tipo: 'indice', prono: 0, lat: -15 }, md: { tipo: 'suelta' } },
    /* o lo explica con la palma abierta, hacia arriba */
    explica0: { cab: [3, 0, 0], bi: { e: 18, z: 26, g: 0, c: 72 }, mi: { tipo: 'suelta', prono: -50 }, md: { tipo: 'suelta' } },
    explica: { cab: [1, 4, 4], col: [0, 2, 0], hom: { i: [1.4, 0], d: [0, 0] }, bi: { e: 34, z: 34, g: 0, c: 108 }, mi: { tipo: 'abierta', prono: -90 }, md: { tipo: 'suelta' } },
    /* el pulgar arriba: lo recoge, lo saca pasándose y lo asienta */
    pulgar0: { cab: [3, 0, 0], bi: { e: 22, z: 26, g: 0, c: 86 }, mi: { tipo: 'puno', prono: 0 }, md: { tipo: 'suelta' } },
    pulgar1: { cab: [-3, 0, 7], hom: { i: [2.6, 0], d: [0, 0] }, bi: { e: 56, z: 42, g: 0, c: 110 }, mi: { tipo: 'pulgar', prono: 0 }, md: { tipo: 'suelta' } },
    pulgar: { cab: [0, 0, 5], hom: { i: [1.2, 0], d: [0, 0] }, bi: { e: 46, z: 40, g: 0, c: 104 }, mi: { tipo: 'pulgar', prono: 0 }, md: { tipo: 'suelta' } },
    /* los dos pulgares */
    dos0: { cab: [4, 0, 0], b: { e: 20, z: 28, g: 0, c: 84 }, m: { tipo: 'puno', prono: 0 } },
    dos1: { cab: [-5, 0, 0], hom: [2.6, 0], b: { e: 55, z: 50, g: 0, c: 110 }, m: { tipo: 'pulgar', prono: 0 } },
    dos: { cab: [-2, 0, 0], hom: [1.2, 0], b: { e: 46, z: 47, g: 0, c: 105 }, m: { tipo: 'pulgar', prono: 0 } },
    /* saca bíceps */
    fuerza0: { cab: [3, 0, 0], b: { e: 50, z: 76, g: 0, c: 132 }, m: { tipo: 'puno', prono: 0 } },
    fuerza1: { cab: [-4, 0, 0], hom: [2.4, 0], b: { e: 95, z: 84, g: 0, c: 130 }, m: { tipo: 'puno', prono: 0 } },
    fuerza: { cab: [-2, 0, 0], hom: [1.4, 0], b: { e: 92, z: 84, g: 0, c: 118 }, m: { tipo: 'puno', prono: 0 } }
  };
  /* los gestos: de qué postura salen, la secuencia ([postura, segundos, curva]) y la cara de cada momento ([segundo, cara]).
     Como en el dibujo animado de siempre: antes del gesto, lo recoge; llega pasándose un poco; y se asienta. */
  var GESTOS = {
    saludo: { desde: 'asoma', sec: [['asoma0', 0.17, 'sale'], ['entraS', 0.42, 'suave'], ['saluda1', 0.3, 'suave'], ['saluda2', 0.2], ['saluda1', 0.2], ['saluda2', 0.2], ['saluda1', 0.2], ['saluda2', 0.2], ['listo', 0.6]],
      cara: [[0, 'ilusion'], [2.3, 'contento']] },
    visera: { desde: 'asomaD', sec: [['asomaD0', 0.17, 'sale'], ['entraD', 0.4, 'suave'], ['listo', 0.2], ['visera0', 0.3], ['visera1', 0.17, 'sale'], ['visera1', 0.32], ['visera2', 0.17, 'sale'], ['visera2', 0.4], ['listo', 0.6]],
      cara: [[0, 'ilusion'], [1.1, 'guino'], [2.1, 'contento']] },
    vamos: { desde: 'asoma', sec: [['asoma0', 0.17, 'sale'], ['entra', 0.4, 'suave'], ['vamos0', 0.3], ['vamos1', 0.25, 'sale'], ['vamos2', 0.2], ['vamos2', 0.5], ['listo', 0.6]],
      cara: [[0, 'ilusion'], [0.85, 'concentra'], [1.2, 'risa'], [2.1, 'contento']] },
    consejo: { desde: 'listo', sec: [['consejo0', 0.26], ['consejo', 0.24, 'sale'], ['consejoA', 0.2], ['consejoB', 0.24], ['consejoA', 0.24], ['consejo', 0.26]], cara: [[0, 'atento']] },
    explica: { desde: 'listo', sec: [['explica0', 0.26], ['explica', 0.34, 'sale']], cara: [[0, 'atento']] },
    pulgar: { desde: 'listo', sec: [['pulgar0', 0.28], ['pulgar1', 0.17, 'sale'], ['pulgar', 0.2]], cara: [[0, 'contento'], [0.42, 'guino']] },
    dos: { desde: 'listo', sec: [['dos0', 0.28], ['dos1', 0.17, 'sale'], ['dos', 0.2]], cara: [[0, 'contento'], [0.42, 'risa']] },
    fuerza: { desde: 'listo', sec: [['fuerza0', 0.34], ['fuerza1', 0.22, 'sale'], ['fuerza', 0.22], ['fuerza1', 0.24], ['fuerza', 0.26]], cara: [[0, 'contento'], [0.36, 'esfuerzo'], [0.9, 'guino']] }
  };
  /* el plano de cerca: la escala, a dónde mira, y cuánto se acerca (y baja) mientras dura */
  var BUSTO = { esc: 3.5, picado: 4, mira: [0, D.pelvis + 44, 0], oy: 268, acerca: 0.04, baja: 5 };
  var GESTOS_DE = { cabecera: ['saludo', 'visera', 'vamos'], consejo: ['consejo', 'explica'], cierre: ['pulgar', 'dos', 'fuerza'] };
  function Director(esc) {
    this.esc = esc; this.K = {}; this.rep = []; this.T = 1; this.clavos = [];
    this.modo = 'postura'; this.meta = null; this.tau = 0; this.w = 1; this.Eprev = null; this.E = null;
    this.vel = 1; this.t = 0; this.reps = 0; this.esf = 0;
    this.rastro = []; this.rastroDe = null; this.marcas = [];
    this.gRastro = crear('g', { 'class': 'tge-rastro' }, esc.detras);
    this.pRastro = [0, 1, 2, 3].map(function (i) { return crear('path', { fill: 'none', stroke: '#F5C76B', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': 2 + i * 1.1, opacity: 0.16 + i * 0.2 }, this.gRastro); }, this);
    this.pPunta = crear('circle', { r: 4.2, fill: '#fff6d8', stroke: '#F5C76B', 'stroke-width': 1.6 }, this.gRastro);
    this.gMarcas = crear('g', { 'class': 'tge-marcas' }, esc.encima);
    this.cMarcas = [0, 1, 2, 3].map(function () { var g = crear('g', { opacity: 0 }, this.gMarcas); g._o = [0, 1].map(function () { return crear('circle', { r: 1, fill: 'none', stroke: '#F5C76B', 'stroke-linecap': 'round', opacity: 0 }, g); }); return g; }, this);
    this.vistas = [{ rumbo: 35 }]; this.vista = 0; this.busto = false; this.tBusto = 0;
    this.vida = new Vida(); this.gestoDe = null; this.gestoN = ''; this.tGesto = 0; this.metas = []; this.cortes = 0;
  }
  /* (nota 141) las paradas de una lista de tramos (la repetición, que da la vuelta, o una secuencia). Un tramo que mueve EMPIEZA con
     parada si el anterior es de espera (de una postura a ella misma), si no hay anterior (una secuencia sale de una postura quieta)
     o si vuelve por donde vino (de A a B y de B a A: en B la velocidad pasa por cero); y ACABA con parada por lo mismo, mirando el
     siguiente. Con parada, su curva arranca o llega a velocidad cero (curvaConParadas, en 00-nucleo.js). Solo mira «lineal», «freno»
     y «empuje», y solo en los tramos de la repetición y de las secuencias: los gestos del presentador van como iban. */
  function paradasDe(L, vuelta) {
    var n = L.length, i, s, ant, sig, nombre;
    for (i = 0; i < n; i++) {
      s = L[i]; if (s.de === s.a) continue;
      nombre = (s.src && s.src[2]) || 'suave';
      if (nombre !== 'lineal' && nombre !== 'freno' && nombre !== 'empuje') continue;
      ant = i > 0 ? L[i - 1] : (vuelta && n > 1 ? L[n - 1] : null); sig = i < n - 1 ? L[i + 1] : (vuelta && n > 1 ? L[0] : null);
      s.curva = curvaConParadas(nombre, s.curva, !ant || ant.de === ant.a || ant.de === s.a, !sig || sig.de === sig.a || sig.a === s.de);
    }
  }
  /* carga una coreografía */
  /* (nota 142) LOS AJUSTES FINOS, POR COREOGRAFÍA. Siete arreglos del movimiento que no valen para todas: en unas quitan un tirón y
     en otras lo ponen. Cada uno se aplica solo en las coreografías de esta tabla, que son aquellas en las que, MEDIDO, mejora y
     no empeora nada (ni los tirones ni ninguna medida de la batería de contactos):
       p · el peso: lo que despejar aparta una mano no cambia de velocidad de golpe (suave, paso 2);
       r · el rodeo liso: el rodeo de un muslo entra y sale con la pendiente del camino (cilRodeo);
       s · la salida seguida: al salir del rodeo (y antes de entrar) la mano conserva su velocidad y la cambia poco a poco (fueraDeRodeo);
       a · el rodeo ancho: el rodeo empieza y acaba más lejos del muslo (RODEO_ANCHO cm en vez de RODEO_CERCA);
       t · (nota 143) el tope blando: el brazo clavado a algo fijo llega a su tope poco a poco, y el cuerpo se arrima lo justo (clavar);
       h · (nota 143) la bisagra recordada: el brazo tendido a un punto que se vuelve a resolver (al apartarlo de un muslo) se acuerda de
           hacia dónde se doblaba, y la mano no se da la vuelta cuando queda recto (clavar, en 10-esqueleto.js).
       e · (nota 143) el empuje de antes: la curva de «empuje» de parado lleva el exponente de las notas 141 y 142 (3,38) en vez del
           de ahora (2,8). Con 2,8 se llega más deprisa a la postura final, y donde esa postura deja una pierna o un brazo recto del
           todo, la rodilla o el codo dan un tirón mayor al llegar. Solo la llevan las coreografías en las que, medido, con la curva
           nueva alguna medida quedaba peor que en la app (00-nucleo.js, EXP_EMPUJE).
     La tabla la escribe `node tools/entrenador/pruebas/tirones.js --elegir` (mide las 799 con cada arreglo y sin él): no se toca a
     mano. Si cambia una coreografía, el cuerpo o este fichero, `node tools/entrenador/pruebas/tirones.js` dice si alguna ha
     empeorado respecto a lo apuntado (pruebas/tirones-apuntados.json), y entonces se vuelve a elegir. */
  var FINO = {
    /*FINO*/
    'abrir-cerrar-manos': 'p', 'angeles-en-pared': 't', 'apertura-codos-manos-nuca': 'p', 'apertura-inversa-polea-un-brazo': 'rt',
    'aperturas-inversas-polea': 'ph', 'buenos-dias-piernas-abiertas': 'p', 'caminar-de-lado': 'p', 'circulos-codos-manos-hombros': 'p',
    'circulos-hombros': 'p', 'circulos-munecas-dedos-entrelazados': 'p', 'contractor-pecho': 'p', 'crunch-isometrico-pies-pared': 'p',
    'crunch-lateral-de-pie': 't', 'curl-banda-cruzado': 'ps', 'curl-barra-z-agarre-estrecho': 'ph', 'curl-concentrado-barra': 'r',
    'curl-femoral-de-pie-maquina': 'p', 'curl-femoral-de-pie-polea': 'ph', 'curl-fitball': 'ph', 'curl-martillo-alterno-botellas': 't',
    'curl-martillo-cruzado': 'ps', 'curl-martillo-polea-cuerda': 'rt', 'curl-muneca-polea': 'p', 'curl-nordico': 'p', 'curl-polea-baja': 'p',
    'curl-polea-una-mano': 'ph', 'curl-predicador-mancuerna': 'r', 'curl-suspension-una-mano': 'p', 'curl-tumbado-polea': 'p',
    'desplazamiento-lateral': 'pt', 'dominada-con-toallas': 'ph', 'dominadas': 't', 'dominadas-agarre-ancho': 't', 'dominadas-arquero': 't',
    'dominadas-comando': 't', 'dominadas-escapulares': 't', 'dominadas-lastradas': 't', 'dominadas-parciales': 't', 'dominadas-supinas': 't',
    'elevacion-lateral-pierna-pie': 't', 'elevacion-lateral-polea': 'pt', 'elevacion-lateral-una-mano-bolsa': 'ph', 'elevacion-rodilla-de-pie': 'p',
    'elevacion-talones-banda': 'ph', 'elevacion-talones-barra': 't', 'elevacion-talones-sentado-mancuernas': 'a', 'elevacion-tibial-de-pie': 't',
    'encogimientos-sin-peso': 'ph', 'equilibrio-puntillas-talones': 't', 'equilibrio-una-pierna-apoyo': 'p', 'estiramiento-cuadriceps-de-pie': 'pr',
    'estiramiento-cuadriceps-tumbado': 'pr', 'estiramiento-cuello-botella': 'sa', 'estiramiento-dorsal-rodillas-banco': 't',
    'estiramiento-durmiente-de-pie-pared': 'p', 'estiramiento-flexor-cadera-de-pie': 'p', 'estiramiento-hombro-cruzado': 'p',
    'estiramiento-isquios-sentado': 'pt', 'estiramiento-lateral-brazos-arriba': 'p', 'estiramiento-pecho-manos-entrelazadas-espalda': 'ph',
    'estiramiento-pecho-sentado': 'r', 'estiramiento-rana': 't', 'estiramiento-tobillo-sentado': 'p', 'estiramiento-trapecio-superior': 'p',
    'estiramiento-triceps': 'r', 'extension-triceps-botella-una-mano': 'p', 'extension-triceps-cinta-suspension': 't',
    'extension-triceps-polea-barra-v': 'p', 'flexion-arquero': 't', 'flexion-codos-pegados': 'e', 'flexion-despegue-manos': 'e', 'flexion-pica': 't',
    'flexion-una-pierna': 't', 'fondos-anillas': 'e', 'fondos-maquina': 'ps', 'fondos-paralelas': 't', 'front-lever': 't',
    'front-lever-agrupado': 't', 'giro-ruso': 'pr', 'hip-thrust-banco': 'p', 'hip-thrust-mancuernas': 'p', 'inclinacion-lateral-de-pie': 'pt',
    'lanzamiento-balon-medicinal-suelo': 't', 'lanzamiento-balon-pared': 'e', 'limpiaparabrisas-colgado': 't', 'marcha-con-alcance-al-pie': 'pht',
    'marcha-talon-punta': 'p', 'muscle-up': 't', 'ochos-brazo-tumbado': 'p', 'pajaros-de-pie-botellas': 'p', 'paseo-granjero': 'a',
    'paseo-granjero-toalla': 'pr', 'patada-triceps-banco-inclinado': 'p', 'patada-triceps-botella': 'p', 'patada-triceps-dos-botellas': 'pe',
    'patada-triceps-dos-mancuernas': 'p', 'patada-triceps-mancuerna': 'p', 'patada-triceps-polea': 'p', 'peso-muerto-barra': 'pht',
    'peso-muerto-bolsa': 'p', 'peso-muerto-una-pierna-salto': 'ph', 'pies-a-la-barra': 't', 'pinza-discos': 'pe', 'plancha-alta-rotacion': 't',
    'plancha-antebrazos': 't', 'plancha-lateral-pared': 'rt', 'press-banca-agarre-cerrado': 'e', 'press-declinado-maquina': 'p',
    'press-hombro-una-mano-botella': 'ph', 'press-jm': 'e', 'press-pecho-maquina': 'p', 'press-suelo-botellas': 'sa', 'press-suelo-mancuernas': 'p',
    'pull-through-polea': 'p', 'remo-alto-inclinado-mancuernas': 'pt', 'remo-barra-t': 'a', 'remo-deltoides-posterior-barra': 'pt',
    'remo-invertido': 't', 'remo-meadows': 's', 'remo-menton-sentado-silla-latas': 'p', 'remo-polea-baja-una-mano': 'p', 'remo-renegado': 'e',
    'remo-sentado-banda': 'p', 'retraccion-escapular-banda': 's', 'retraccion-escapular-codos-altos': 'p', 'rotacion-de-pie-brazos-cruzados': 'ph',
    'rotacion-de-pie-brazos-largos': 'p', 'rotacion-externa-polea': 'pht', 'rotacion-interna-polea': 'ps', 'rotacion-tronco-de-pie': 'p',
    'salto-desde-primer-escalon': 'p', 'salto-horizontal': 'pt', 'salto-rodillas-pecho': 'p', 'sentadilla-banco-parque-mochila': 'p',
    'sentadilla-con-banda': 'pt', 'sentadilla-deslizando-pared': 'pt', 'sentadilla-hack-barra': 'p', 'sentadilla-hack-maquina': 'p',
    'sentadilla-mancuernas': 'ph', 'sentadilla-mochila-espalda': 'p', 'sentadilla-multipower': 't', 'sentadilla-peso-corporal': 'pt',
    'sentadilla-prisionero': 'pt', 'sentadilla-salto': 'pt', 'sentarse-levantarse': 'pt', 'subida-lateral-escalon': 'p', 'swing-kettlebell': 'p',
    'tiron-dedos-enganchados': 'ps', 'toques-talon-laterales': 'p', 'torsion-tumbado-una-rodilla': 'p', 'zancada-estatica': 'p',
    'zancada-lateral-mancuernas': 'p'
    /*FIN-FINO*/
  };
  Director.prototype.cargar = function (co) {
    var yo = this, n;
    this.co = co; this.K = {};
    this.conPeso = this.rodeoLiso = this.rodeoSigue = this.rodeoAncho = this.topeBlando = this.bisagra = this.empuje141 = false;
    for (n in COREO) if (COREO[n] === co) { n = FINO[n] || ''; this.conPeso = n.indexOf('p') >= 0; this.rodeoLiso = n.indexOf('r') >= 0; this.rodeoSigue = n.indexOf('s') >= 0; this.rodeoAncho = n.indexOf('a') >= 0; this.topeBlando = n.indexOf('t') >= 0; this.bisagra = n.indexOf('h') >= 0; this.empuje141 = n.indexOf('e') >= 0; break; }
    RECUERDA_BISAGRA = this.bisagra;
    EXP_EMPUJE = this.empuje141 ? EXP_EMPUJE_141 : EXP_EMPUJE_NUEVO;      /* (nota 143) antes de paradasDe, que es quien hace las curvas */
    for (n in PRESENTA) this.K[n] = resolver(PRESENTA[n]);
    /* y por el otro lado */
    ['asoma', 'asoma0', 'entra'].forEach(function (q) { yo.K[q + 'D'] = resolver(refleja(PRESENTA[q])); });
    this.K.asomaD0 = this.K.asoma0D;
    for (n in co.posturas) this.K[n] = this.clave(co.posturas[n], co, n);
    this.esc.poner(co.material || []);
    /* la repetición: de dónde sale cada tramo */
    var desde = co.inicio || 'a', t0 = 0;
    this.rep = (co.rep || []).map(function (s, i) {
      var r = { de: desde, a: s[0], t0: t0, dur: s[1], curva: CURVA[s[2] || (s[0] === desde ? 'lineal' : 'suave')] || CURVA.suave, esf: (co.esfuerzo || []).indexOf(i) >= 0, clavos: s[3], src: s };
      desde = s[0]; t0 += s[1]; return r;
    });
    paradasDe(this.rep, true);
    this.T = t0 || 1;
    this.inicio = co.inicio || 'a';
    this.clavos = (co.clavos || []).map(clavo);
    this.rastroDe = co.rastro || null; this.rastro = [];
    this.modo = 'postura'; this.meta = this.inicio; this.tau = 0; this.w = 1; this.Eprev = null; this.reps = 0; this.sec = null;
    this.vida.corte(); this.cortes++; this.gestoDe = null; this.ap = null; this.gm = null;
    /* los rodeos de la repetición, mirados ya; salvo en las muy largas (un paseo, unos saltos de lado a lado: decenas de tramos),
       que se miran al llegar a cada uno: ahí mirarlos todos de golpe tardaría más que lo que ahorra */
    this.metas = [];
    if (this.rep.length <= RODEO_REP) this.rodeos(this.rep);
    this.encuadrar();
  };
  /* cuánto se dobla el codo (o la rodilla) cuando del hombro a la muñeca (o de la cadera al tobillo) hay d centímetros, en grados */
  function dobladoA(d, brazo) { var a = brazo ? D.brazo : D.muslo, b = brazo ? D.antebrazo : D.pierna; return Math.acos(entre((d * d - a * a - b * b) / (2 * a * b), -1, 1)) / RAD; }
  function clavo(s) {
    /* 'ti' · 'mi' (en línea recta entre posturas) · 'mi@0:31' (al agarre del material 0, a 31 cm del centro) · 'mi=x,y,z' (a un punto) */
    var m = /^([mt][id])(?:@(\d+):(-?[\d.]+))?(?:=(-?[\d.]+),(-?[\d.]+),(-?[\d.]+))?$/.exec(s);
    return m ? { que: m[1], mat: m[2] == null ? null : Number(m[2]), x: Number(m[3] || 0), en: m[4] == null ? null : [Number(m[4]), Number(m[5]), Number(m[6])] } : null;
  }
  /* las posturas en las que ya no hay nada clavado (se ha soltado de la barra) */
  Director.prototype.suelto = function (n) { return !!(this.co && this.co.sinClavos && this.co.sinClavos.indexOf(n) >= 0); };
  /* lo clavado mientras mantiene una postura: lo de la coreografía, salvo que esa postura traiga su lista (clavosEn: { postura: [...] }).
     Una mano solo se clava donde agarra o apoya: la que cuelga suelta mientras espera, no (clavada en el aire, el cuerpo, que respira
     y se balancea, se le echaría encima) */
  Director.prototype.clavosDe = function (n) {
    var en = this.co && this.co.clavosEn && this.co.clavosEn[n];
    return en ? en.map(clavo) : this.clavos;
  };
  /* el esqueleto de la repetición en el instante tau, aún sin clavar, y con qué se clava */
  Director.prototype.mezclaRep = function (tau) {
    var i, s = this.rep[this.rep.length - 1];
    for (i = 0; i < this.rep.length; i++) if (tau < this.rep[i].t0 + this.rep[i].dur) { s = this.rep[i]; break; }
    var u = entre((tau - s.t0) / s.dur, 0, 1), e = s.curva(u), A = this.K[s.de], B = this.K[s.a];
    this.tramo = s; this.tramoU = u;
    return { E: s.de === s.a ? A : mezclar(A, B, e), A: A, B: B, e: e, clavos: s.clavos ? s.clavos.map(clavo) : this.clavos };
  };
  /* (nota 143; con el tope blando: FINO, la t) LO MENOS QUE HAY QUE MOVER EL CUERPO para que cada miembro clavado quede dentro de
     su tope: el desplazamiento más corto (c) con el que, para todos, de la raíz (el hombro o la cadera, que se mueven con el
     cuerpo) a su meta no hay más que su tope. Cada condición es una bola y juntas un trozo convexo del espacio: el punto más
     cercano es uno solo y cambia sin saltos cuando cambian las metas. Se resuelve con cada bola cambiada por el plano que la toca
     (n · c ≥ b), y se repite con los planos puestos al día (los miembros miden medio metro y el cuerpo se mueve milímetros: a la
     segunda vuelta ya no cambia). Con planos, el punto más cercano está donde aprietan uno, dos o tres a la vez: se prueban todos
     los grupos (son cuatro miembros como mucho) y vale el más corto de los que cumplen con todos. Si ninguno cumple (cuatro
     miembros que piden cosas que no caben juntas), lo que más falta.
     Y nunca más de tres veces lo que le falta al que más: dos miembros que tiran casi en contra solo «caben» apartando el cuerpo
     de lado varios centímetros por unas décimas de milímetro. Ahí se queda en eso, y lo que falte lo pone el miembro, que llega
     hasta donde llega. */
  function arrimar(raices, metas, topes) {
    var n = raices.length, c = [0, 0, 0], N = [], b = [], vuelta, i, j, k, v, l, f, peor, peor0 = 0, mejor, x, g, d;
    var prueba = function (y) {
      for (var q = 0; q < n; q++) if (punto(N[q], y) < b[q] - 1e-7) return;
      if (!mejor || punto(y, y) < punto(mejor, mejor)) mejor = y;
    };
    for (vuelta = 0; vuelta < 4; vuelta++) {
      peor = 0;
      for (i = 0; i < n; i++) {
        v = menos(metas[i], mas(raices[i], c)); l = largo(v); f = l - topes[i];
        N[i] = l > 1e-6 ? por(v, 1 / l) : [0, 1, 0]; b[i] = f + punto(N[i], c);
        if (f > peor) peor = f;
      }
      if (peor <= 0.0005) break;
      if (!vuelta) peor0 = peor;
      mejor = null;
      for (i = 0; i < n; i++) {
        prueba(por(N[i], b[i]));
        for (j = i + 1; j < n; j++) {
          g = punto(N[i], N[j]); d = 1 - g * g;
          if (d > 1e-9) prueba(mas(por(N[i], (b[i] - g * b[j]) / d), por(N[j], (b[j] - g * b[i]) / d)));
          for (k = j + 1; k < n; k++) {
            x = cruz(N[j], N[k]); d = punto(N[i], x);
            if (Math.abs(d) > 1e-6) prueba(por(mas(mas(por(x, b[i]), por(cruz(N[k], N[i]), b[j])), por(cruz(N[i], N[j]), b[k])), 1 / d));
          }
        }
      }
      if (!mejor) { j = 0; for (i = 1; i < n; i++) if (b[i] - punto(N[i], c) > b[j] - punto(N[j], c)) j = i; mejor = mas(c, por(N[j], b[j] - punto(N[j], c))); }
      l = largo(mejor);
      if (l > 3 * peor0) { c = por(mejor, 3 * peor0 / l); break; }
      c = mejor;
    }
    return c;
  }
  /* (nota 169) EL CUERPO QUE GIRA SOBRE UN CANTO (sobreCanto: { c: [z, y], s, r }: el hip thrust, con la espalda contra el canto de un
     banco atravesado). Las posturas lo dejan apoyado: el canto, a «s» cm de la cadera por el tronco y a «r» por detrás de su eje (la
     espalda). Pero de una postura a otra la cadera iba por la recta, y girando 56° sobre el canto esa recta pasa hasta 4 cm por
     dentro del arco: a media subida la espalda se metía 2,5 cm en el banco. Entre dos posturas que están apoyadas en el canto (a
     menos de medio centímetro), la cadera va donde la deja el tronco tal como va girado en ese instante: el canto no se mueve de la
     espalda. Si una de las dos no está apoyada (se echa hacia delante a coger la barra), va como siempre. Lo que va clavado se clava
     después: los pies no se mueven. Solo cambia en las coreografías que lo piden */
  Director.prototype.enCanto = function (E, A, B) {
    var q = this.co && this.co.sobreCanto; if (!q || !A || !B) return E;
    var apoya = function (P) { var w = mas(P.S.p, aplicar(P.Bp, [0, q.s, -q.r])); return Math.abs(w[1] - q.c[1]) < 0.5 && Math.abs(w[2] - q.c[0]) < 0.5; };
    if (!apoya(A) || !apoya(B)) return E;
    var w = aplicar(E.Bp, [0, q.s, -q.r]), p = [E.S.p[0], q.c[1] - w[1], q.c[0] - w[2]];
    if (largo(menos(p, E.S.p)) < 0.002) return E;
    return armar({ p: p, B: E.S.B, col: E.S.col, cab: E.S.cab, hom: E.S.hom, b: { i: E.S.b.i, d: E.S.b.d }, q: { i: E.S.q.i, d: E.S.q.d }, m: E.S.m, t: E.S.t });
  };
  Director.prototype.clavar = function (E, A, B, e, clavos) {
    if (!clavos || !clavos.length) return E;
    E = this.enCanto(E, A, B);
    var mats = this.esc.material, i, S, lista = [];
    /* (nota 169) EL PIE QUE GIRA SOBRE SU BOLA (enBola: ['ti', 'td'], de lo que la coreografía lleva clavado). Un pie clavado va en línea
       recta de un tobillo al otro; si entre las dos posturas gira sobre la bola (sube o baja el talón), el tobillo de verdad va por un
       arco, y por la recta ataja: a medio camino queda más cerca de la bola de lo que mide el pie, y la bola se hunde en lo que pisa
       (hasta 1,3 cm con 49° de giro: las elevaciones de talones en el escalón). Con enBola, el pie cuya bola está en el mismo sitio en
       las dos posturas (a menos de medio centímetro: gira sobre ella) lleva la bola quieta, y el tobillo, donde lo deja el pie tal como
       va girado en ese instante: a D.bola por detrás de ella y a D.tobillo por encima. Si la bola cambia de sitio (el pie da un paso,
       o se levanta), va como siempre. Solo cambia en las coreografías que lo piden.
       Y EL CUERPO VA CON EL TOBILLO: las posturas dejan la cadera donde la lleva el pie al girar (deTalon: «la pierna sigue como
       estaba»), pero entre una y otra la cadera también iba por la recta. Si solo el tobillo fuera por el arco, a medio camino la
       pierna tendría que medir hasta 1 cm más: no llega, el cuerpo se arrima, y la rodilla sale de recta de golpe (medido: el tirón
       junto al tope, de 1,3 a 6,4 cm/s). Así que la cadera se aparta de su recta lo mismo que el tobillo de la suya (la media de los
       pies clavados: el que no gira sobre su bola cuenta con cero): pie, pierna y cadera giran juntos sobre la bola, como una pieza.
       Eso, con la pierna recta en las dos
       posturas (del todo, hasta 25° de rodilla; nada, desde 40°: la misma cuenta que «lo tenso», más abajo): sentado, con la rodilla
       doblada, el cuerpo no se mueve del asiento y es la rodilla la que sube y baja con el talón */
    var enBola = A && B && this.co && this.co.enBola, bA, bB, dB = null, nB = 0, c, k, v;
    if (enBola) {
      for (i = 0; i < clavos.length; i++) {
        c = clavos[i]; if (!c || c.que.charAt(0) !== 't') continue;
        nB++; if (c.en || enBola.indexOf(c.que) < 0) continue;
        k = c.que.charAt(1); bA = mas(A[k].suela, por(A[k].punta, D.bola)); bB = mas(B[k].suela, por(B[k].punta, D.bola));
        if (largo(menos(bA, bB)) >= 0.5) continue;
        v = menos(mas(mezcla(bA, bB, e), mas(por(E[k].arriba, D.tobillo), por(E[k].punta, -D.bola))), mezcla(A[k].tob, B[k].tob, e));
        v = por(v, 1 - CURVA.suave(entre((Math.max(dobladoA(largo(menos(A[k].tob, A[k].cad)), false), dobladoA(largo(menos(B[k].tob, B[k].cad)), false)) - 25) / 15, 0, 1)));
        dB = dB ? mas(dB, v) : v;
      }
      if (dB && largo(dB) > 0.002 * nB) E = armar({ p: mas(E.S.p, por(dB, 1 / nB)), B: E.S.B, col: E.S.col, cab: E.S.cab, hom: E.S.hom, b: { i: E.S.b.i, d: E.S.b.d }, q: { i: E.S.q.i, d: E.S.q.d }, m: E.S.m, t: E.S.t });
    }
    for (i = 0; i < mats.length; i++) if (mats[i].antes) mats[i].colocar(E);
    /* a dónde va cada cosa */
    for (i = 0; i < clavos.length; i++) {
      c = clavos[i]; if (!c) continue;
      k = c.que.charAt(1); var meta;
      if (c.que.charAt(0) === 't') {
        meta = c.en || mezcla(A[k].tob, B[k].tob, e);
        if (!c.en && enBola && enBola.indexOf(c.que) >= 0) {
          bA = mas(A[k].suela, por(A[k].punta, D.bola)); bB = mas(B[k].suela, por(B[k].punta, D.bola));
          if (largo(menos(bA, bB)) < 0.5) meta = mas(mezcla(bA, bB, e), mas(por(E[k].arriba, D.tobillo), por(E[k].punta, -D.bola)));
        }
      }
      else if (c.mat != null && mats[c.mat] && mats[c.mat].agarre) meta = munecaPara(E, k, mats[c.mat].agarre(c.x));
      else meta = c.en || mezcla(A[k].mun, B[k].mun, e);
      lista.push([c.que, meta, c]);
    }
    if (!lista.length) return E;
    var corr = [0, 0, 0], l, peor, falta, tope, vuelta, q, L, brazo;
    /* (21-11-2026) lo tenso. De una postura a otra la cadera va derecha, por la cuerda; si el cuerpo gira sobre los pies clavados (una
       flexión, un remo colgado de la cinta) o lleva las manos clavadas a lo que rueda, lo suyo es el arco: por la cuerda queda más
       cerca, y la rodilla o el codo, que en las dos posturas van rectos, se doblaban de paso (hasta 35° en el bloque 15). El brazo o
       la pierna tensos llegan a su sitio tan estirados como en las posturas: lo que miden del hombro a la muñeca, o de la cadera al
       tobillo, va de lo que mide en una a lo que mide en la otra, y es la cadera (el cuerpo entero, lo mismo) la que se aparta lo que
       haga falta.
       (22-11-2026) Y ya no hay que pedirlo: va tenso solo lo clavado que, entre dos posturas distintas, está recto en las dos (del
       todo, hasta 25° de rodilla o de codo; nada, desde 40°) y cuyo clavo no viaja (el pie o la mano que se quedan donde están: hasta
       2 cm; desde 5, nada. Lo clavado a un agarre del material o a un punto dicho no viaja: lo lleva lo que lo lleva). La mano que
       va de un sitio a otro en línea recta (se suelta del suelo y se tiende al frente) dobla el codo por el camino, como al alcanzar
       algo, y eso no se toca. Lo que la coreografía dice tenso (tensos: ['ti', 'td', 'mi', 'md']) lo va siempre, también quieto */
    var tensos = this.co && this.co.tensos, ct, dA, dB, kt, hayT = false, wT, cT, mA, mB, deMat, E0;
    if (A && B) for (i = 0; i < lista.length; i++) {
      q = lista[i]; kt = q[0].charAt(1); brazo = q[0].charAt(0) === 'm'; cT = q[2];
      /* a dónde va clavado en cada punta (y de ahí, lo que mide el miembro en ella: lo que mide clavado, no lo que diga la postura) */
      deMat = cT.mat != null && mats[cT.mat] && mats[cT.mat].agarre;
      if (deMat) { mA = munecaPara(A, kt, mats[cT.mat].agarre(cT.x)); mB = munecaPara(B, kt, mats[cT.mat].agarre(cT.x)); }
      else if (cT.en) mA = mB = cT.en;
      else { mA = brazo ? A[kt].mun : A[kt].tob; mB = brazo ? B[kt].mun : B[kt].tob; }
      dA = largo(menos(mA, brazo ? A[kt].hom : A[kt].cad)); dB = largo(menos(mB, brazo ? B[kt].hom : B[kt].cad));
      if (tensos && tensos.indexOf(q[0]) >= 0) wT = 1;
      /* solo entre dos posturas distintas; y a un agarre del material, solo si ese agarre no se mueve (una barra fija, unas paralelas:
         el de una máquina o el de una barra que va en las manos siguen al cuerpo, y tirar de él no tiene sentido) */
      else if (A === B || tensos === false || (deMat && !mats[cT.mat].agarreFijo)) wT = 0;
      else {
        wT = 1 - CURVA.suave(entre((Math.max(dobladoA(dA, brazo), dobladoA(dB, brazo)) - 25) / 15, 0, 1));
        if (wT > 0 && !deMat && !cT.en) wT *= 1 - CURVA.suave(entre((largo(menos(mA, mB)) - 2) / 3, 0, 1));
      }
      q[3] = wT; q[4] = dA; q[5] = dB; if (wT > 0) hayT = true;
    }
    if (hayT) {
      /* lo que hay que apartar la cadera se mide en la mezcla limpia de las dos posturas (sin la vida: el aire y el peso mueven los
         hombros y la cadera un poco, y eso no se corrige; corregirlo levantaba del suelo, al empezar a moverse, al que está tumbado
         con las manos apoyadas). Así, en las dos puntas del tramo no se aparta nada, y enlaza con la postura quieta sin un salto */
      E0 = A === B ? A : mezclar(A, B, e); ct = [0, 0, 0];
      for (vuelta = 0; vuelta < 60; vuelta++) {
        peor = 0;
        for (i = 0; i < lista.length; i++) {
          q = lista[i]; if (!(q[3] > 0)) continue;
          kt = q[0].charAt(1); brazo = q[0].charAt(0) === 'm';
          v = menos(q[1], mas(brazo ? E0[kt].hom : E0[kt].cad, ct)); l = largo(v); falta = (l - (q[4] + (q[5] - q[4]) * e)) * q[3];
          if (Math.abs(falta) > peor) peor = Math.abs(falta);
          if (l > 1e-6) ct = mas(ct, por(v, falta / l));
        }
        if (peor < 0.002) break;
      }
      l = largo(ct);
      if (l > 0.002) {
        if (l > 8) ct = por(ct, 8 / l);
        E = armar({ p: mas(E.S.p, ct), B: E.S.B, col: E.S.col, cab: E.S.cab, hom: E.S.hom, b: { i: E.S.b.i, d: E.S.b.d }, q: { i: E.S.q.i, d: E.S.q.d }, m: E.S.m, t: E.S.t });
      }
    }
    /* si la vida (el aire, el peso) deja algo un pelo fuera de alcance, es el cuerpo el que se arrima: la mano no suelta
       la barra. Mover la cadera mueve hombros y caderas lo mismo, así que se va corrigiendo lo que más falta, unas vueltas.
       (nota 143) Con el tope blando (FINO, la t) se arrima POCO A POCO, y LO JUSTO:
       · poco a poco: el brazo clavado a una barra fija o a un punto dicho (lo que no depende de la postura: es a lo que una postura
         puede no llegar) se deja estirar según lo lejos que le quede su agarre (topeBlando, en 10-esqueleto.js), no hasta un tope
         fijo. Con el tope fijo, al salir de una postura a la que no llegaba pasaba, de un cuadro al siguiente, de recto a doblarse:
         el codo se apartaba de golpe. Las piernas, las manos apoyadas (clavadas donde las deja su postura: ya llegan) y lo que se
         agarra a algo que va con el cuerpo (la barra que se lleva en las manos, una máquina) siguen con su tope de siempre;
       · lo justo: el cuerpo se mueve lo MENOS que hace falta para que todo lo clavado quede dentro de su tope (arrimar, más arriba).
         Corrigiendo «lo que más falta», con las dos manos en la barra y a las dos faltándoles casi lo mismo, se arrima del todo
         hacia una y la otra se queda con lo que sobre (los dos brazos de una postura simétrica, distintos); y cuando la que más
         falta pasa a ser la otra, la cadera da un saltito de lado (0,16 cm de un cuadro al siguiente en el limpiaparabrisas colgado). */
    if (this.topeBlando) {
      var raices = [], dest = [], topes = [];
      for (i = 0; i < lista.length; i++) {
        q = lista[i]; L = E[q[0].charAt(1)]; brazo = q[0].charAt(0) === 'm'; c = q[2];
        raices[i] = brazo ? L.hom : L.cad; dest[i] = q[1];
        topes[i] = brazo && (c.en || (c.mat != null && mats[c.mat] && mats[c.mat].agarre && mats[c.mat].agarreFijo))
          ? topeBlando(largo(menos(dest[i], raices[i])), D.brazo + D.antebrazo)
          : (brazo ? D.brazo + D.antebrazo : D.muslo + D.pierna) - 0.02;
      }
      corr = arrimar(raices, dest, topes);
    } else for (vuelta = 0; vuelta < 4; vuelta++) {
      peor = null; falta = 0.004;
      for (i = 0; i < lista.length; i++) {
        q = lista[i]; L = E[q[0].charAt(1)]; brazo = q[0].charAt(0) === 'm'; tope = (brazo ? D.brazo + D.antebrazo : D.muslo + D.pierna) - 0.02;
        v = menos(q[1], mas(brazo ? L.hom : L.cad, corr)); l = largo(v);
        if (l - tope > falta) { falta = l - tope; peor = por(v, falta / l); }
      }
      if (!peor) break;
      corr = mas(corr, peor);
    }
    /* se trabaja sobre una copia del estado: la postura clave no se toca */
    S = { p: E.S.p, B: E.S.B, col: E.S.col, cab: E.S.cab, hom: E.S.hom, b: { i: E.S.b.i, d: E.S.b.d }, q: { i: E.S.q.i, d: E.S.q.d }, m: E.S.m, t: E.S.t };
    l = largo(corr);
    if (l > 0) { if (l > 3) corr = por(corr, 3 / l); S.p = mas(S.p, corr); E = armar(S); }
    var E2 = { S: S, Bt: E.Bt, Bp: E.Bp, i: E.i, d: E.d };
    for (i = 0; i < lista.length; i++) clavar(E2, lista[i][0], lista[i][1]);
    /* la mano en un agarre del material: la muñeca se calculó con el codo de antes de clavar; con el codo ya en su sitio se
       afina (segunda pasada), y el centro del puño cae en la barra aunque el brazo esté muy doblado */
    var afina = false;
    for (i = 0; i < clavos.length; i++) if (clavos[i] && clavos[i].que.charAt(0) === 'm' && clavos[i].mat != null && mats[clavos[i].mat] && mats[clavos[i].mat].agarre) afina = true;
    if (afina) {
      E = armar(S); E2 = { S: S, Bt: E.Bt, Bp: E.Bp, i: E.i, d: E.d }; var n = 0;
      for (i = 0; i < clavos.length; i++) {
        c = clavos[i]; if (!c) continue;
        if (c.que.charAt(0) === 'm' && c.mat != null && mats[c.mat] && mats[c.mat].agarre) { lista[n][1] = munecaPara(E, c.que.charAt(1), mats[c.mat].agarre(c.x)); clavar(E2, lista[n][0], lista[n][1]); }
        n++;
      }
    }
    for (i = 0; i < lista.length; i++) this.metas.push(lista[i]);
    return armar(S);
  };
  /* las manos no se meten en los muslos (20-figura.js, apartaMano): la que roza uno o se mete un poco (y no va clavada a nada: la que
     agarra una barra fija o apoya en el suelo se queda donde está) se aparta hasta sacarla, y el brazo se vuelve a resolver hacia
     donde ya se doblaba. Solo lo que roza o se mete poco: si lo más metido de la mano no pasa de la mitad del radio del muslo (unos
     6 cm), se saca del todo; de ahí hacia el eje, cada vez menos, y la mano que cruza un muslo por el centro no se toca (ahí «hacia
     fuera» no dice nada: eso se arregla en su coreografía). Cuánto, se decide con la mano donde estaba, antes de moverla: así, de un
     instante al siguiente, no da saltos. «clavos», lo clavado en este cuadro */
  Director.prototype.despejar = function (E, clavos) {
    var libre = { i: true, d: true }, i, k, n, r, a, S, E2, c, R = null;
    if (clavos) for (i = 0; i < clavos.length; i++) { c = clavos[i]; if (c && c.que.charAt(0) === 'm') libre[c.que.charAt(1)] = false; }
    for (i = 0; i < 2; i++) {
      k = LADOS[i]; if (!libre[k]) continue;
      r = apartaMano(E, k); if (!r) continue;
      a = entre((r.c - 0.25) / 0.25, 0, 1); if (a <= 0) continue;
      /* hasta sacarla (unas vueltas: al apartarla de un muslo puede rozar otra parte)… */
      S = { p: E.S.p, B: E.S.B, col: E.S.col, cab: E.S.cab, hom: E.S.hom, b: { i: E.S.b.i, d: E.S.b.d }, q: E.S.q, m: E.S.m, t: E.S.t }; E2 = E;
      for (n = 0; n < 6 && r && (r.v[0] * r.v[0] + r.v[1] * r.v[1] + r.v[2] * r.v[2]) > 1e-4; n++) {
        clavar({ S: S, Bt: E2.Bt, Bp: E2.Bp, i: E2.i, d: E2.d }, 'm' + k, mas(E2[k].mun, r.v));
        E2 = armar(S); r = apartaMano(E2, k);
      }
      /* … y de ese camino, la parte que toca */
      if (!R) R = { p: E.S.p, B: E.S.B, col: E.S.col, cab: E.S.cab, hom: E.S.hom, b: { i: E.S.b.i, d: E.S.b.d }, q: E.S.q, m: E.S.m, t: E.S.t };
      clavar({ S: R, Bt: E.Bt, Bp: E.Bp, i: E.i, d: E.d }, 'm' + k, mas(E[k].mun, por(menos(E2[k].mun, E[k].mun), a)));
    }
    return R ? armar(R) : E;
  };
  /* ── la mano no cruza un muslo por dentro ──
     Entre dos posturas la mano va por donde la lleva el brazo (se mezclan los ángulos), y ese camino a veces atraviesa un muslo de
     parte a parte. Ahí apartar no vale (por el centro, «hacia fuera» no dice nada): hay que rodearlo. De cada tramo se mira una
     vez el camino de cada mano libre; si se mete hondo en un muslo (más de la mitad de su radio), el trozo del camino que pasa cerca
     de él se cambia por otro que lo rodea: de donde entraba a donde salía, girando alrededor del muslo y a la distancia de su eje
     que traía y que lleva (todo en el marco del muslo, que también se mueve). Lo que aún roce, lo quita despejar.
     s, el tramo ({ de, a, … }); guarda en él lo que encuentra (s.rodeo: null, o por mano { m, e1, e2, c1, c2, df }) */
  var RODEO_N = 24, RODEO_M = 12, RODEO_CERCA = 5, RODEO_REP = 16, RODEO_ENTRA = 1 / RODEO_M;
  Director.prototype.rodeoDe = function (s, A, B, clavos) {
    RECUERDA_BISAGRA = !!this.bisagra;
    if (s.rodeo !== undefined) return s.rodeo;
    /* ya mirado en esta coreografía (otra vez el mismo paso, o el vídeo montado de nuevo): se guarda en el tramo tal como viene escrito */
    var o = s.src;
    if (o && o._rodeoCo === this.co && o._rodeoDe === s.de) return (s.rodeo = o._rodeo);
    var yo = this, metas = this.metas, libre = { i: true, d: true }, R = null, E = [], i, j, c, q;
    if (clavos) for (i = 0; i < clavos.length; i++) { c = clavos[i]; if (c && c.que.charAt(0) === 'm') libre[c.que.charAt(1)] = false; }
    this.metas = [];            /* lo que se clava al probar el camino no cuenta como clavado en este cuadro */
    for (j = 0; j <= RODEO_N; j++) { q = mezclar(A, B, j / RODEO_N); if (clavos && clavos.length) q = this.clavar(q, A, B, j / RODEO_N, clavos); E.push(q); }
    LADOS.forEach(function (k) {
      if (!libre[k]) return;
      var m = null, j, a, j1 = 0, j2 = RODEO_N, c1, c2, df, medio, otro;
      /* el muslo que rodea: el primero en el que se mete hondo (si después cruza también el otro, el mismo rodeo, que se abre lo que
         haga falta, le pasa por encima) */
      for (j = 0; j <= RODEO_N && !m; j++) { a = apartaMano(E[j], k); if (a && a.c < 0.5) m = a.m; }
      if (!m) return;
      var cerca = function (j) { return Math.max(manoEnMuslo(E[j], k, 'i', 0, 44), manoEnMuslo(E[j], k, 'd', 0, 44)) > -(yo.rodeoAncho ? RODEO_ANCHO : RODEO_CERCA); };
      while (j1 < RODEO_N && !cerca(j1)) j1++;
      while (j2 > 0 && !cerca(j2)) j2--;
      j1 = Math.max(0, j1 - 1); j2 = Math.min(RODEO_N, j2 + 1);
      if (j2 <= j1) return;
      c1 = cilMuslo(E[j1], k, m); c2 = cilMuslo(E[j2], k, m); df = c2[2] - c1[2];
      while (df > 180) df -= 360;
      while (df <= -180) df += 360;
      /* por qué lado: por el que ya iba (la vuelta que da el camino sin rodeo alrededor del eje del muslo, sumada punto a punto);
         y si pasaba casi por el mismo eje (ahí la vuelta no dice nada), por el más corto o, si es casi media vuelta, por delante */
      var dis = 0, romin = 1e9, ant = c1, ac;
      for (j = j1 + 1; j <= j2; j++) { ac = cilMuslo(E[j], k, m); medio = ac[2] - ant[2]; while (medio > 180) medio -= 360; while (medio <= -180) medio += 360; dis += medio; romin = Math.min(romin, ac[1]); ant = ac; }
      if (romin > 7) { if (Math.abs(dis - df) > 180) df = dis > df ? df + 360 : df - 360; }
      else {
        /* por el más corto; pero por detrás del muslo (por debajo, si está sentado) solo si la mano viene de detrás del cuerpo o va
           allí; y si es casi media vuelta, por delante */
        medio = c1[2] + df / 2; otro = c1[2] + (df > 0 ? df - 360 : df + 360) / 2;
        var detras = function (j) { return punto(menos(E[j][k].mun, E[j].S.p), E[j].Bp[2]) < -9; };
        if (Math.sin(medio * RAD) < -0.5 ? !(detras(j1) || detras(j2)) : (Math.abs(df) > 165 && Math.sin(otro * RAD) > Math.sin(medio * RAD))) df = df > 0 ? df - 360 : df + 360;
      }
      /* y a esa distancia se le suma, punto a punto, lo que haga falta para que la mano entera (los dedos van por delante de la
         muñeca) pase sin tocarlo: se prueba el camino y, donde aún se mete, se abre un poco más (unas vueltas) */
      var q = { m: m, e1: j1 / RODEO_N, e2: j2 / RODEO_N, c1: c1, c2: c2, df: df, mas: [], iba: dis, eje: romin }, n, v, u, P, S, z, hubo;
      for (n = 0; n <= RODEO_M; n++) q.mas.push(0);
      /* (nota 142) con el rodeo liso (FINO), la punta que cae en mitad del tramo: con qué pendiente llega a ella (o sale de ella)
         el camino sin rodeo, visto desde el muslo, menos la del rodeo recto. La usa cilRodeo. La punta que cae en el principio o
         en el final del tramo se queda como estaba. Va antes de abrir el rodeo, para que al abrirlo ya cuente con ella */
      var pteRodeo = function (e, lado) {
        var h = lado * 0.25 / RODEO_N, L = (q.e2 - q.e1) / h, Pa = mezclar(A, B, e), Pb = mezclar(A, B, e + h), ca, cb, g;
        if (clavos && clavos.length) { Pa = yo.clavar(Pa, A, B, e, clavos); Pb = yo.clavar(Pb, A, B, e + h, clavos); }
        ca = cilMuslo(Pa, k, m); cb = cilMuslo(Pb, k, m); g = cb[2] - ca[2];
        while (g > 180) g -= 360;
        while (g <= -180) g += 360;
        return [(cb[0] - ca[0]) * L - (c2[0] - c1[0]), (cb[1] - ca[1]) * L - (c2[1] - c1[1]), g * L - df];
      };
      if (yo.rodeoLiso) { q.t0 = j1 > 0 ? pteRodeo(q.e1, -1) : null; q.t1 = j2 < RODEO_N ? pteRodeo(q.e2, 1) : null; }
      for (v = 0; v < 5; v++) {
        hubo = false;
        for (n = 1; n < RODEO_M; n++) {
          u = n / RODEO_M; P = yo.clavar(mezclar(A, B, q.e1 + (q.e2 - q.e1) * u), A, B, q.e1 + (q.e2 - q.e1) * u, clavos);
          S = { p: P.S.p, B: P.S.B, col: P.S.col, cab: P.S.cab, hom: P.S.hom, b: { i: P.S.b.i, d: P.S.b.d }, q: P.S.q, m: P.S.m, t: P.S.t };
          clavar({ S: S, Bt: P.Bt, Bp: P.Bp, i: P.i, d: P.d }, 'm' + k, deCilMuslo(P, m, cilRodeo(q, u)));
          P = armar(S); z = Math.max(manoEnMuslo(P, k, 'i', 2, 39), manoEnMuslo(P, k, 'd', 2, 39));
          if (z > -0.4 && q.mas[n] < 30) { q.mas[n] += z + 0.9; hubo = true; }
        }
        if (!hubo) break;
      }
      /* (nota 141) y por dónde iba la muñeca SIN rodeo en el primer y en el último doceavo (cuatro puntos de cada uno), vista desde
         el muslo (munEnMuslo). Lo usa rodear para entrar y salir sin salto */
      q.d0 = []; q.d1 = [];
      for (n = 0; n <= 3; n++) {
        u = q.e1 + (q.e2 - q.e1) * RODEO_ENTRA * n / 3; q.d0.push(munEnMuslo(yo.clavar(mezclar(A, B, u), A, B, u, clavos), k, m));
        u = q.e2 - (q.e2 - q.e1) * RODEO_ENTRA * (3 - n) / 3; q.d1.push(munEnMuslo(yo.clavar(mezclar(A, B, u), A, B, u, clavos), k, m));
      }
      if (q.d0.indexOf(null) >= 0 || q.d1.indexOf(null) >= 0) q.d0 = q.d1 = null;
      /* (nota 142) con la salida seguida (FINO), de la punta que cae en mitad del tramo: lo que la velocidad del rodeo se aparta de
         la del camino del brazo justo en la punta (g, vista desde el muslo y por unidad de tramo), y cuánto tramo son RODEO_SIGUE
         segundos a ese lado de la punta (x). Lo usa fueraDeRodeo */
      if (yo.rodeoSigue && typeof s.curva === 'function') {       /* (un tramo suelto, de los de medir sin la vida, no trae su curva: ahí, el rodeo de siempre) */
        var vistaDesdeMuslo = function (P, pos) { var M = marcoRodeo(P, m), w = menos(pos, P[m].cad); return M ? [punto(w, M.e), punto(w, M.s), punto(w, M.f)] : null; };
        var posturaEn = function (e) { var P = mezclar(A, B, e); return clavos && clavos.length ? yo.clavar(P, A, B, e, clavos) : P; };
        var cuandoEs = function (e) { var a = 0, b = 1, c, i; for (i = 0; i < 28; i++) { c = (a + b) / 2; if (s.curva(c) < e) a = c; else b = c; } return (a + b) / 2; };
        var puntaDe = function (e0, lado) {
          var h = 0.25 / RODEO_N, Pa = posturaEn(e0), Pr = posturaEn(e0 - lado * h), Pd = posturaEn(e0 + lado * h), ur = lado > 0 ? 1 - h / (q.e2 - q.e1) : h / (q.e2 - q.e1);
          var a0 = vistaDesdeMuslo(Pa, Pa[k].mun), r1 = vistaDesdeMuslo(Pr, deCilMuslo(Pr, m, cilRodeo(q, ur))), d1 = vistaDesdeMuslo(Pd, Pd[k].mun), t0 = cuandoEs(e0), T = RODEO_SIGUE / (s.dur || 1), x, j, g = [];
          if (!a0 || !r1 || !d1) return null;
          x = lado > 0 ? s.curva(Math.min(1, t0 + T)) - e0 : e0 - s.curva(Math.max(0, t0 - T));
          if (!(x > 1e-4)) return null;
          for (j = 0; j < 3; j++) g[j] = lado * ((a0[j] - r1[j]) - (d1[j] - a0[j])) / h;
          return { g: g, x: x };
        };
        if (j1 > 0 && (v = puntaDe(q.e1, -1))) { q.g1 = v.g; q.x1 = v.x; }
        if (j2 < RODEO_N && (v = puntaDe(q.e2, 1))) { q.g2 = v.g; q.x2 = v.x; }
      }
      (R = R || {})[k] = q;
    });
    this.metas = metas;
    if (o) { o._rodeoCo = this.co; o._rodeoDe = s.de; o._rodeo = R; }
    return (s.rodeo = R);
  };
  /* los rodeos de unos tramos, mirados de antemano (al cargar la coreografía, los de la repetición; al empezar una secuencia, los
     suyos): mirar un tramo son unas decenas de posturas, y hecho en mitad del movimiento sería un cuadro que llega tarde */
  Director.prototype.rodeos = function (tramos) {
    var metas = this.metas, i, t;
    for (i = 0; i < tramos.length; i++) {
      t = tramos[i];
      if (t.de === t.a || !this.K[t.de] || !this.K[t.a]) continue;
      /* si aún no se puede (un material que todavía no está en su sitio), se mirará al llegar a ese tramo, como antes */
      try { this.rodeoDe(t, this.K[t.de], this.K[t.a], t.clavos ? t.clavos.map(clavo) : this.clavos); } catch (e) { t.rodeo = undefined; this.metas = metas; }
    }
  };
  /* el punto u (de 0 a 1) de un rodeo, visto desde su muslo */
  /* (nota 142) EL RODEO LISO. El rodeo va recto (visto desde el muslo: a lo largo, a qué distancia del eje y con qué ángulo) de
     donde la mano entra a donde sale. La mano no salta de sitio, pero sí de dirección: en cada punta venía por un lado y de un
     cuadro al siguiente tira por otro. Con el rodeo liso (q.t0 y q.t1, que apunta rodeoDe) empieza con la pendiente que traía el
     camino sin rodeo y acaba con la que lleva después: una curva de Hermite en vez de una recta. No vale para todas: donde la
     mano sale de dentro del muslo, entrar en la punta con su pendiente es acercarse a él, el rodeo tiene que abrirse más y sale
     peor. Por eso va por coreografía (FINO): solo donde, medido, mejora. */
  function cilRodeo(q, u) {
    var x = u * RODEO_M, n = Math.min(RODEO_M - 1, Math.floor(x)), f = x - n, h;
    var c = [q.c1[0] + (q.c2[0] - q.c1[0]) * u, q.c1[1] + (q.c2[1] - q.c1[1]) * u + q.mas[n] + (q.mas[n + 1] - q.mas[n]) * f, q.c1[2] + q.df * u];
    if (q.t0) { h = u * (1 - u) * (1 - u); c[0] += q.t0[0] * h; c[1] += q.t0[1] * h; c[2] += q.t0[2] * h; }
    if (q.t1) { h = u * u * (u - 1); c[0] += q.t1[0] * h; c[1] += q.t1[1] * h; c[2] += q.t1[2] * h; }
    return c;
  }
  /* (nota 141) EL RODEO ENTRA Y SALE SIN SALTO. El rodeo dice dónde va la muñeca respecto al MUSLO; fuera de él, la muñeca va
     donde la lleva el brazo. Sin la vida las dos cosas coinciden en las dos puntas del rodeo. Con ella (respira, el tronco llega
     un instante tarde) se separan, de unos milímetros a un centímetro, y en el cuadro en que el rodeo empieza o acaba la muñeca
     saltaba de una a otra. A la muñeca se le nota poco; al codo, mucho: con el brazo casi estirado, acortarlo 3 mm le mueve el
     codo 2 o 3 cm de lado. En el curl cruzado con banda el codo daba un salto de 2,3 cm en un cuadro cada vez que el brazo acababa
     de bajar.
     Ahora, en el primer y en el último doceavo del rodeo, a lo que dice el rodeo se le suma lo que la vida aparta la muñeca de
     donde iría sin ella (comparado con lo apuntado en q.d0 y q.d1: rodeoDe), entero en la punta y nada al acabar el doceavo: en
     la punta la muñeca está donde la trae el brazo, y de ahí pasa a su rodeo con suavidad. Sin la vida no cambia nada: el camino
     es el de antes (una décima de milímetro).
     Solo en las puntas LIMPIAS: donde el rodeo no ha tenido que abrirse en ese doceavo (q.mas vale 0 también en el punto de al
     lado de la punta). Donde sí (la mano sale de encima del muslo, o llega a él: el estiramiento de cuádriceps tumbado), la mano
     va tan justa que un milímetro de más o de menos cambia lo que después la aparta `despejar`, y ahí no se toca nada.
     Eso se mide visto desde el muslo, pero no con el marco del dibujo (marcoMuslo), que con la rodilla casi recta gira deprisa
     (su frente pasa del del cuerpo al de la rodilla: 23° mientras la rodilla se dobla de 14° a 21°): con el eje del muslo y el
     costado de la pelvis, que no dan saltos. Solo deja de valer con el muslo abierto del todo hacia un lado (el eje, sobre el
     costado): ahí la corrección se apaga sola. */
  function marcoRodeo(E, m) {
    var e = E[m].qu, s = sinParte(E.Bp[0], e), l = largo(s);
    return l < 0.05 ? null : { e: e, s: por(s, 1 / l), f: cruz(e, por(s, 1 / l)), l: l };
  }
  function munEnMuslo(E, k, m) { var M = marcoRodeo(E, m), v = menos(E[k].mun, E[m].cad); return M ? [punto(v, M.e), punto(v, M.s), punto(v, M.f)] : null; }
  /* (nota 142) LA SALIDA SEGUIDA. En la punta del rodeo que cae en mitad del tramo la mano está en el mismo sitio venga por el rodeo
     o por el camino del brazo, pero no lleva la misma velocidad: de un cuadro al siguiente cambiaba de dirección. Dentro del rodeo
     no hay sitio para arreglarlo (acercarse a la punta con la dirección del brazo es acercarse al muslo); fuera, sí. Durante
     RODEO_SIGUE segundos después de salir (y antes de entrar) la mano va por el camino del brazo más lo que le queda de la
     velocidad del rodeo, que se apaga sin golpes (frena a ritmo constante y vuelve a ritmo constante: lo que menos aceleración
     pide): sale del rodeo con su misma velocidad y se une al camino del brazo sin esquina. Se aparta de él, como mucho, una
     quinta parte de lo que recorrería esa diferencia de velocidad en ese tiempo (uno o dos centímetros) */
  var RODEO_SIGUE = 0.16, RODEO_ANCHO = 9, SIGUE_S = Math.SQRT1_2, SIGUE_A = 1 / (2 * Math.SQRT1_2 - 1);
  function fueraDeRodeo(E, k, q, e) {
    var n, w, g, M;
    if (q.g2 && e > q.e2 && e < q.e2 + q.x2) { n = q.x2; w = (e - q.e2) / n; g = q.g2; }
    else if (q.g1 && e < q.e1 && e > q.e1 - q.x1) { n = -q.x1; w = (q.e1 - e) / q.x1; g = q.g1; }
    else return null;
    M = marcoRodeo(E, q.m); if (!M) return null;
    /* lo que queda de esa velocidad, sumado: al principio crece con ella; de ahí frena, da la vuelta y llega a cero parado */
    w = w <= SIGUE_S ? w - SIGUE_A * w * w / 2 : SIGUE_A * (1 - w) * (1 - w) / 2;
    return mas(E[k].mun, por(mas(por(M.e, g[0]), mas(por(M.s, g[1]), por(M.f, g[2]))), n * w));
  }
  Director.prototype.rodear = function (E, s, A, B, e, clavos) {
    var r = this.rodeoDe(s, A, B, clavos), R = null, i, k, q, u, w, meta, D0, x, n, M, v;
    if (!r) return E;
    for (i = 0; i < 2; i++) {
      k = LADOS[i]; q = r[k]; if (!q) continue;
      if (e <= q.e1 || e >= q.e2) {
        meta = fueraDeRodeo(E, k, q, e); if (!meta) continue;
        if (!R) R = { p: E.S.p, B: E.S.B, col: E.S.col, cab: E.S.cab, hom: E.S.hom, b: { i: E.S.b.i, d: E.S.b.d }, q: E.S.q, m: E.S.m, t: E.S.t };
        clavar({ S: R, Bt: E.Bt, Bp: E.Bp, i: E.i, d: E.d }, 'm' + k, meta); continue;
      }
      u = (e - q.e1) / (q.e2 - q.e1); w = CURVA.suave(entre(Math.min(u, 1 - u) / RODEO_ENTRA, 0, 1));
      meta = deCilMuslo(E, q.m, cilRodeo(q, u));
      if (w < 1 && q.d0 && !(u < 0.5 ? q.mas[1] : q.mas[RODEO_M - 1]) && (M = marcoRodeo(E, q.m))) {
        D0 = u < 0.5 ? q.d0 : q.d1; x = (u < 0.5 ? u : u - (1 - RODEO_ENTRA)) / RODEO_ENTRA * 3; n = Math.min(2, Math.floor(x));
        v = menos(munEnMuslo(E, k, q.m), mezcla(D0[n], D0[n + 1], x - n));
        meta = mas(meta, por(mas(por(M.e, v[0]), mas(por(M.s, v[1]), por(M.f, v[2]))), (1 - w) * entre((M.l - 0.2) / 0.3, 0, 1)));
      }
      if (!R) R = { p: E.S.p, B: E.S.B, col: E.S.col, cab: E.S.cab, hom: E.S.hom, b: { i: E.S.b.i, d: E.S.b.d }, q: E.S.q, m: E.S.m, t: E.S.t };
      clavar({ S: R, Bt: E.Bt, Bp: E.Bp, i: E.i, d: E.d }, 'm' + k, meta);
    }
    return R ? armar(R) : E;
  };
  /* un tramo (de la repetición o de una secuencia) en su punto e (de 0 a 1, ya con su curva): mezclado, con lo clavado en su sitio, el
     rodeo y lo apartado (sin la vida: para medir y comprobar) */
  Director.prototype.enTramo = function (s, e) {
    RECUERDA_BISAGRA = !!this.bisagra;
    var A = this.K[s.de], B = this.K[s.a], cl = s.clavos ? s.clavos.map(clavo) : this.clavos, E = s.de === s.a ? A : mezclar(A, B, e);
    E = this.clavar(E, A, B, e, cl);
    if (s.de !== s.a) E = this.rodear(E, s, A, B, e, cl);
    return this.despejar(E, cl);
  };
  /* LO APARTADO NO DA TIRONES. A una mano libre la aparta de los muslos despejar, y a veces de golpe: la mano cruza el borde de la
     pernera (un escalón de centímetro y medio), pasa de un lado del muslo al otro, el muslo le sale al paso, o el brazo, casi
     estirado, se vuelve a resolver (acortarlo 3 mm le mueve el codo 2 o 3 cm de lado). E0 es el esqueleto antes de despejar; E1,
     despejado del todo. Dos pasos:
     1) EL TOPE DE SIEMPRE. Lo que despejar mueve la muñeca cambia como mucho VAP cm/s (1,5 cm por cuadro a 60 por segundo): con
        más, el brazo se resuelve hacia donde llega. En una postura mantenida, exacto.
     2) EL PESO (nota 142; solo en las coreografías que lo tienen apuntado: FINO, más arriba). Con solo el tope, un escalón de centímetro y medio cabía entero en un cuadro: en el peso muerto con
        barra, donde las manos suben rozando los muslos, la mano saltaba cada vez que cruzaba el borde de la pernera; y el codo
        del brazo casi estirado saltaba aunque la muñeca casi no se moviera. Ahora el brazo que se ve sigue al del paso 1, pero
        no cambia de velocidad de golpe si el de E0 no lo hace:
        · mientras el del paso 1 se mueva con suavidad (su velocidad cambia menos de AAP cm/s cada segundo), va con él, exacto;
        · si cambia de velocidad de golpe y E0 no, el golpe lo ha puesto despejar: el brazo cambia de velocidad lo que cambie E0
          y, de lo demás, solo AAP; y lo que le quede para estar donde el del paso 1 lo recorre como algo con peso (todo lo deprisa
          que pueda sin pasarse: la velocidad desde la que aún frena a tiempo). Un escalón de 1,5 cm lo cubre en una décima de
          segundo, arrancando y frenando;
        · si E0 también cambia de golpe (el movimiento es así: un salto, un tramo que arranca, un rodeo que empieza o acaba), va
          con él tal cual, y lo que le faltara por llegar espera a otro cuadro.
        Se mide en el giro de los dos huesos del brazo respecto al tórax (no en la muñeca: no se vuelve a resolver el brazo, que
        es lo que movía el codo), en centímetros de muñeca. AAP crece:
        · en lo rápido, con el cuadrado de la velocidad (la del brazo sin despejar o la de las rodillas respecto al tórax, la
          mayor, y de cada una la menor de dos cuadros: un salto no es ir deprisa; hasta VAP cm/s no crece): un muslo que sube
          deprisa hacia la mano hay que esquivarlo deprisa, y ahí no se ve;
        · y, si al acabar el tramo esa mano queda clavada (this.plazo: por mano, los segundos que faltan; finDe), lo que haga
          falta para haber llegado para entonces: lo clavado es exacto, y la mano que aún venía de camino saltaría a su sitio.
        Y NUNCA A COSTA DE METERSE EN UN MUSLO: ir más despacio que el despejado es quedarse atrás, y atrás puede ser dentro. Si
        la mano del brazo que se ve se mete en un muslo una décima de centímetro más que la del paso 1, el brazo se le acerca lo justo.
     En el primer cuadro tras un corte, y con la mano clavada, es exacto. */
  var VAP = 90, AAP = 600;
  /* el giro (un vector: su eje, por su ángulo en radianes) que lleva una dirección a otra por el camino corto; y una dirección, girada */
  function giroDe(a, b) { var c = cruz(a, b), s = largo(c); return s < 1e-9 ? [0, 0, 0] : por(c, Math.atan2(s, punto(a, b)) / s); }
  function conGiro(a, g) { var n = largo(g); return n < 1e-9 ? a : unidad(girar(a, por(g, 1 / n), n / RAD), a); }
  /* los giros de los dos huesos de un brazo, en lo que mueven (cm; con f, por segundo): el brazo entero, medido en la muñeca, y el
     antebrazo sobre él */
  function giroBrazo(gu, gl, f) {
    var W = (D.brazo + D.antebrazo) * f, w = D.antebrazo * f;
    return [W * gu[0], W * gu[1], W * gu[2], w * (gl[0] - gu[0]), w * (gl[1] - gu[1]), w * (gl[2] - gu[2])];
  }
  function largo6(x) { return Math.sqrt(x[0] * x[0] + x[1] * x[1] + x[2] * x[2] + x[3] * x[3] + x[4] * x[4] + x[5] * x[5]); }
  Director.prototype.suave = function (E0, E1, dt, clavos) {
    var ap = this.ap, exacto = !ap || !(dt > 0) || dt > 0.25, quieto = this.modo === 'postura' && this.w >= 1, fija = {}, R = null, W = D.brazo + D.antebrazo, rod = {}, vr = 0, fin = this.plazo;
    var i, j, k, c, a, b, p, g0u, g0l, g1u, g1l, m0, m1, fu, fl, f1, dobla, d, l, h, f, V, VB, e, x, y, z, s, su, Ex, acel, bisP, tope = VAP * dt;
    if (!ap) ap = this.ap = { i: [0, 0, 0], d: [0, 0, 0], s: { i: null, d: null, rod: null } };
    if (clavos) for (i = 0; i < clavos.length; i++) { c = clavos[i]; if (c && c.que.charAt(0) === 'm') fija[c.que.charAt(1)] = true; }
    /* 1) el tope de siempre: lo que despejar mueve la muñeca cambia como mucho VAP cm/s */
    for (i = 0; i < 2; i++) {
      k = LADOS[i]; p = menos(E1[k].mun, E0[k].mun); d = menos(p, ap[k]); l = largo(d);
      if (exacto || quieto || fija[k] || l <= tope) { ap[k] = p; continue; }
      ap[k] = mas(ap[k], por(d, tope / l));
      if (!R) R = { p: E1.S.p, B: E1.S.B, col: E1.S.col, cab: E1.S.cab, hom: E1.S.hom, b: { i: E1.S.b.i, d: E1.S.b.d }, q: E1.S.q, m: E1.S.m, t: E1.S.t };
      clavar({ S: R, Bt: E1.Bt, Bp: E1.Bp, i: E1.i, d: E1.d }, 'm' + k, mas(E0[k].mun, ap[k]));
    }
    if (R) { E1 = armar(R); R = null; }
    if (!this.conPeso) return E1;
    /* 2) el peso. Lo deprisa que van las rodillas respecto al tórax */
    ap = ap.s;
    for (i = 0; i < 2; i++) { k = LADOS[i]; rod[k] = aLocal(E1.Bt, menos(E1[k].rod, E1.tor)); if (ap.rod && !exacto) vr = Math.max(vr, largo(menos(rod[k], ap.rod[k])) / dt); }
    ap.rod = rod; x = vr; vr = Math.min(vr, ap.vr || 0); ap.vr = x;      /* (la menor de dos cuadros: un salto no es ir deprisa) */
    for (i = 0; i < 2; i++) {
      k = LADOS[i]; a = E0.S.b[k]; b = E1.S.b[k]; c = ap[k];
      if (exacto || fija[k] || !c) { ap[k] = { u: b.u, l: b.l, a: a, b: b, V: null, ap: mas(por(menos(b.u, a.u), D.brazo), por(menos(b.l, a.l), D.antebrazo)) }; continue; }
      /* (nota 143; con la bisagra recordada) la bisagra del brazo del paso 1, que es según la que va a mirar la mano del que se ve */
      bisP = null;
      if (this.bisagra) { x = cruz(b.u, b.l); if (largo(x) < 0.05) x = cruz(b.u, b.b || b.h || aLocal(E1.Bt, [0, 0, 1])); bisP = unidad(x, [1, 0, 0]); }
      /* lo que se han movido desde el cuadro anterior el brazo sin despejar (m0) y el despejado (m1), en cm/s */
      g0u = giroDe(c.a.u, a.u); g0l = giroDe(c.a.l, a.l); m0 = giroBrazo(g0u, g0l, 1 / dt);
      g1u = giroDe(c.b.u, b.u); g1l = giroDe(c.b.l, b.l); m1 = giroBrazo(g1u, g1l, 1 / dt);
      /* el brazo que se ve, movido lo mismo que el despejado; y lo que le falta para estar donde él */
      fu = conGiro(c.u, g1u); fl = conGiro(c.l, g1l);
      d = giroBrazo(giroDe(fu, b.u), giroDe(fl, b.l), 1); l = largo6(d);
      x = Math.max(vr, c.V ? Math.min(largo6(m0), largo6(c.m0)) : 0) / VAP;
      acel = Math.max(AAP * Math.max(1, x * x), fin && fin[k] > 0 ? 4 * l / (fin[k] * fin[k]) : 0); tope = acel * dt;
      /* la velocidad con la que iría con él y llegaría a él: la suya, más la mayor desde la que, frenando, aún no se pasa */
      h = tope / 2; f = l > 1e-9 ? Math.min(l / dt, Math.sqrt(h * h + 2 * acel * l) - h) / l : 0;
      V = []; for (j = 0; j < 6; j++) V[j] = m1[j] + d[j] * f;
      VB = null;
      if (c.V) {
        /* lo que cambia de velocidad de más sobre lo que cambia el brazo sin despejar (e), y lo que cambia en total */
        e = []; x = 0; y = 0;
        for (j = 0; j < 6; j++) { e[j] = V[j] - c.V[j] - (m0[j] - c.m0[j]); x += e[j] * e[j]; y += (V[j] - c.V[j]) * (V[j] - c.V[j]); }
        x = Math.sqrt(x); y = Math.sqrt(y);
        if (y > tope) {
          /* cambia de golpe. Si es más de lo que cambia el brazo sin despejar, lo pone despejar: lo que cambie aquel y, de lo demás, AAP */
          if (x > tope) { VB = []; s = 0; for (j = 0; j < 6; j++) { VB[j] = V[j] - e[j] * (1 - tope / x); s += (VB[j] - c.V[j]) * (VB[j] - c.V[j]); } }
          /* y si no (el golpe es del movimiento), va con el despejado tal cual: lo que le faltara por llegar espera a otro cuadro */
          V = VB && Math.sqrt(s) < y ? VB : m1;
        }
      }
      /* de ir con el despejado, lo que se desvía */
      s = []; for (j = 0; j < 6; j++) s[j] = (V[j] - m1[j]) * dt;
      su = [s[0] / W, s[1] / W, s[2] / W];
      fu = conGiro(fu, su); fl = conGiro(fl, [su[0] + s[3] / D.antebrazo, su[1] + s[4] / D.antebrazo, su[2] + s[5] / D.antebrazo]);
      if (largo6(giroBrazo(giroDe(fu, b.u), giroDe(fl, b.l), 1)) < 0.005) { fu = b.u; fl = b.l; }                 /* ya está en su sitio */
      else {
        /* no a costa de meterse en un muslo: si la mano entra una décima de centímetro más que la del paso 1, el brazo se le acerca lo justo
           (se mezclan sus ángulos; unas vueltas de tanteo). Ahí puede dar un tirón: lo primero es no atravesarlo */
        if (largo(mas(por(menos(b.u, fu), D.brazo), por(menos(b.l, fl), D.antebrazo))) > 0.1) {
          z = Math.max(manoEnMuslo(E1, k, 'i'), manoEnMuslo(E1, k, 'd'), 0) + 0.1;
          x = 0; y = 1; su = fu; s = fl;
          for (j = 0; j < 5; j++) {
            h = j ? (x + y) / 2 : 0;
            fu = h ? arco(su, b.u, h) : su; fl = h ? arco(s, b.l, h) : s;
            Ex = { u: fu, l: fl, b: b.b }; if (bisP) { Ex.h = b.h; Ex.bis = bisP; }        /* (nota 143) la mano, como se va a ver */
            Ex = armar({ p: E1.S.p, B: E1.S.B, col: E1.S.col, cab: E1.S.cab, hom: E1.S.hom, b: k === 'i' ? { i: Ex, d: E1.S.b.d } : { i: E1.S.b.i, d: Ex }, q: E1.S.q, m: E1.S.m, t: E1.S.t });
            if (Math.max(manoEnMuslo(Ex, k, 'i'), manoEnMuslo(Ex, k, 'd')) > z) x = h; else { y = h; if (!j) break; }
          }
          if (y > 0) { fu = y < 1 ? arco(su, b.u, y) : b.u; fl = y < 1 ? arco(s, b.l, y) : b.l; }        /* (la velocidad que llevaba no cambia por esto) */
        }
        /* el codo, del lado del despejado. Girando cada hueso por su cuenta, un brazo casi estirado puede quedar doblado hacia otro
           lado que el del paso 1, y la mano, que mira según se dobla el codo, se daría la vuelta: si lo que se dobla uno y otro
           (fb, f1: lo que el antebrazo se aparta de la línea del brazo) apuntan a más de 40° uno de otro, o el del paso 1 va recto y
           este no, el brazo se le acerca lo justo */
        f1 = sinParte(b.l, b.u); z = largo(f1);
        dobla = function (u, l) { var fb = sinParte(l, u), n = largo(fb); return z > 0.04 ? (n > 0.04 && punto(fb, f1) < 0.766 * n * z) : n > 0.1; };
        if (dobla(fu, fl)) {
          x = 0; y = 1; su = fu; s = fl;
          for (j = 0; j < 5; j++) { h = (x + y) / 2; if (dobla(arco(su, b.u, h), arco(s, b.l, h))) x = h; else y = h; }
          fu = y < 1 ? arco(su, b.u, y) : b.u; fl = y < 1 ? arco(s, b.l, y) : b.l;
        }
      }
      /* y, como en el paso 1, lo que la muñeca queda apartada de donde la lleva el brazo sin despejar cambia como mucho VAP cm/s: si con
         todo lo anterior cambia más, el brazo se queda entre el del cuadro de antes (movido como el brazo sin despejar) y este */
      p = mas(por(menos(fu, a.u), D.brazo), por(menos(fl, a.l), D.antebrazo));
      if (c.ap) {
        l = largo(menos(p, c.ap));
        if (l > VAP * dt * 1.02) {
          su = conGiro(c.u, g0u); s = conGiro(c.l, g0l); h = VAP * dt / l;
          fu = arco(su, fu, h); fl = arco(s, fl, h); p = mas(por(menos(fu, a.u), D.brazo), por(menos(fl, a.l), D.antebrazo));
        }
      }
      if (fu !== b.u) {
        if (!R) R = { p: E1.S.p, B: E1.S.B, col: E1.S.col, cab: E1.S.cab, hom: E1.S.hom, b: { i: E1.S.b.i, d: E1.S.b.d }, q: E1.S.q, m: E1.S.m, t: E1.S.t };
        R.b[k] = { u: fu, l: fl, b: b.b };
        /* (nota 143; con la bisagra recordada: FINO, la h) la mano de este brazo mira según la bisagra del brazo del paso 1 (b), no
           según la suya: girando cada hueso por su cuenta, a un brazo casi recto le queda una doblez mínima hacia cualquier lado, y
           la mano, que mira según se dobla el codo, se da la vuelta con ella (150° en la sentadilla con mancuernas: por eso no
           podía llevar «el peso») */
        if (bisP) { R.b[k].h = b.h; R.b[k].bis = bisP; }
      }
      ap[k] = { u: fu, l: fl, a: a, b: b, V: V, m0: m0, ap: p };
    }
    return R ? armar(R) : E1;
  };
  /* a cada mano que el tramo siguiente (o la postura en la que acaba la secuencia) va a clavar, los segundos de reloj que le quedan a este */
  Director.prototype.finDe = function (tr, v) {
    var L = this.modo === 'rep' ? this.rep : this.sec, i = L ? L.indexOf(tr) : -1, sig, cs, c, j, fin = null, queda = (tr.t0 + tr.dur - this.tau) / v;
    if (i < 0 || !(v > 0)) return null;
    sig = this.modo === 'rep' ? L[(i + 1) % L.length] : L[i + 1];
    cs = sig ? (sig.clavos ? sig.clavos.map(clavo) : this.clavos) : (this.co && this.meta !== 'listo' && !this.suelto(this.meta) ? this.clavosDe(this.meta) : null);
    if (cs) for (j = 0; j < cs.length; j++) { c = cs[j]; if (c && c.que.charAt(0) === 'm') (fin = fin || {})[c.que.charAt(1)] = queda; }
    return fin;
  };
  /* (22-11-2026) la mano no gira de golpe. Hacia dónde mira la palma sale de la bisagra del codo, del prono y de lo que la postura
     diga en el mundo, y hay momentos en que eso cambia de un cuadro al siguiente: el brazo que llega a estirarse del todo (de ahí
     en adelante la bisagra ya no la dicen sus dos huesos), la palma dicha que pasa por detrás del antebrazo… En 83 de los 534 la
     mano daba un giro de 25° a 180° en un solo cuadro. Aquí, en lo que se ve, la mano gira sobre su antebrazo como mucho VGM
     grados por segundo: llega a donde iba en dos o tres décimas en vez de saltar. Quieta es exacta, y también en el primer cuadro
     tras un corte. (La que en plena repetición va y vuelve se arregla en su coreografía: lo mira la auditoría.) */
  var VGM = 600;
  Director.prototype.sinGolpe = function (E, dt) {
    var gm = this.gm, exacto = !gm || !(dt > 0) || dt > 0.25, tope = VGM * dt, R = null, i, k, L, p0, p1, a, d, m, c, toca = [];
    if (!gm) gm = this.gm = { i: null, d: null };
    for (i = 0; i < 2; i++) {
      k = LADOS[i]; L = E[k]; p1 = sinParte(L.mano.palma, L.lw); p0 = gm[k] ? sinParte(gm[k], L.lw) : null;
      if (exacto || !p0 || largo(p1) < 0.3 || largo(p0) < 0.3) { gm[k] = L.mano.palma; continue; }
      /* de la que se enseñó a la que sale ahora, girando sobre el antebrazo */
      a = Math.atan2(punto(cruz(p0, p1), L.lw), punto(p0, p1)) / RAD;
      if (Math.abs(a) <= tope) { gm[k] = L.mano.palma; continue; }
      d = a - (a > 0 ? tope : -tope);
      if (!R) R = { p: E.S.p, B: E.S.B, col: E.S.col, cab: E.S.cab, hom: E.S.hom, b: E.S.b, q: E.S.q, m: { i: E.S.m.i, d: E.S.m.d }, t: E.S.t };
      m = {}; for (c in E.S.m[k]) m[c] = E.S.m[k][c];
      m.giro = (m.giro || 0) - d; R.m[k] = m; toca.push(k);
    }
    if (R) { E = armar(R); for (i = 0; i < toca.length; i++) gm[toca[i]] = E[toca[i]].mano.palma; }
    return E;
  };
  /* una postura clave de una coreografía, resuelta: con las manos fuera de los muslos. Aquí, quieta, se saca del todo la mano que
     esté metida en uno, por honda que esté (en movimiento, despejar solo aparta lo que roza): hacia fuera del eje del muslo, hasta que
     no lo toque. Menos las manos que la coreografía lleva clavadas en esa postura (agarran algo fijo o apoyan en el suelo) */
  Director.prototype.clave = function (P, co, nombre) {
    RECUERDA_BISAGRA = !!this.bisagra;
    var E = resolver(P), fijas = {}, i, k, n, r, S = null;
    var suelta = !!(co && co.sinClavos && co.sinClavos.indexOf(nombre) >= 0);
    (suelta ? [] : (co && ((co.clavosEn && co.clavosEn[nombre]) || co.clavos)) || []).forEach(function (q) { if (typeof q === 'string' && q.charAt(0) === 'm') fijas[q.charAt(1)] = true; });
    for (n = 0; n < 12; n++) {
      var movio = false;
      for (i = 0; i < 2; i++) {
        k = LADOS[i]; if (fijas[k]) continue;
        r = apartaMano(E, k); if (!r || r.v[0] * r.v[0] + r.v[1] * r.v[1] + r.v[2] * r.v[2] < 1e-4) continue;
        if (!S) S = { p: E.S.p, B: E.S.B, col: E.S.col, cab: E.S.cab, hom: E.S.hom, b: { i: E.S.b.i, d: E.S.b.d }, q: E.S.q, m: E.S.m, t: E.S.t };
        clavar({ S: S, Bt: E.Bt, Bp: E.Bp, i: E.i, d: E.d }, 'm' + k, mas(E[k].mun, r.v)); movio = true;
      }
      if (!movio) break;
      E = armar(S);
    }
    return E;
  };
  /* el esqueleto de la repetición en el instante tau, con lo clavado en su sitio (sin la vida: para medir y comprobar) */
  Director.prototype.enRep = function (tau) { var r = this.mezclaRep(tau); return this.enTramo(this.tramo, r.e); };
  /* ── qué hace ── */
  Director.prototype.aPostura = function (nombre, seg) {
    if (!this.K[nombre]) return;
    this.Eprev = this.E; this.w = this.E && seg !== 0 ? 0 : 1; this.durW = seg || 0.7;
    this.metaPrev = this.meta; this.modo = 'postura'; this.meta = nombre; this.sec = null; this.gestoDe = null;
    this.vida.linea = []; if (seg === 0) { this.vida.corte(); this.cortes++; this.ap = null; this.gm = null; }
  };
  Director.prototype.aRep = function (seg) {
    if (!this.rep.length) return this.aPostura(this.inicio, seg);
    if (this.modo === 'rep') return;
    this.Eprev = this.E; this.w = this.E && seg !== 0 ? 0 : 1; this.durW = seg || 0.6;
    this.modo = 'rep'; this.tau = 0; this.rastro = []; this.sec = null; this.gestoDe = null;
    this.vida.linea = [];
  };
  /* una secuencia que se toca una vez (por ejemplo, sacar la barra del soporte): [[postura, segundos, curva], …] */
  Director.prototype.aSecuencia = function (lista, desde) {
    var de = desde || this.meta || this.inicio, t0 = 0;
    this.sec = lista.map(function (s) { var r = { de: de, a: s[0], t0: t0, dur: s[1], curva: CURVA[s[2] || 'suave'] || CURVA.suave, clavos: s[3], src: s }; de = s[0]; t0 += s[1]; return r; });
    EXP_EMPUJE = this.empuje141 ? EXP_EMPUJE_141 : EXP_EMPUJE_NUEVO; paradasDe(this.sec, false);
    this.rodeos(this.sec);
    this.secT = t0; this.tau = 0; this.modo = 'sec'; this.Eprev = this.E; this.w = this.E ? 0 : 1; this.durW = 0.45; this.rastro = [];
    this.metaPrev = this.meta;
    this.meta = lista[lista.length - 1][0];
    this.vida.linea = []; this.gestoDe = null;
  };
  /* un gesto del presentador: sale de su postura, toca la secuencia y va poniendo las caras */
  Director.prototype.gesto = function (nombre, deGolpe) {
    var g = GESTOS[nombre]; if (!g) return;
    var desde = g.desde, sec = g.sec;
    /* con «reducir movimiento» del sistema no entra deslizándose por un lado: ya está ahí, y hace su gesto */
    if (quieto() && /^asoma/.test(desde)) { desde = 'listo'; sec = sec.filter(function (q) { return !/^(asoma|entra)/.test(q[0]); }); }
    /* de golpe (tras un corte, o en la portada): arranca en su primera postura; si no, llega a ella desde donde esté */
    if (deGolpe || !this.E) { this.aPostura(desde, 0); this.E = this.K[desde]; }
    this.aSecuencia(sec, desde); if (deGolpe) this.w = 1;
    this.gestoDe = g; this.gestoN = nombre; this.tGesto = 0; this.caraN = 0;
  };
  /* cuánto dura un gesto */
  Director.prototype.duraGesto = function (nombre) { var g = GESTOS[nombre], t = 0; if (g) g.sec.forEach(function (q) { t += q[1]; }); return t; };
  /* el gesto que le toca a un momento (cabecera, consejo, cierre): uno fijo por ejercicio, para que no sean todos iguales */
  Director.prototype.gestoPara = function (momento, n) { var l = GESTOS_DE[momento] || []; return l.length ? l[(n >>> 0) % l.length] : null; };
  /* un cuadro: avanza el tiempo y pinta */
  Director.prototype.cuadro = function (dt, parado) {
    RECUERDA_BISAGRA = !!this.bisagra;      /* (nota 143) la de esta coreografía: 10-esqueleto.js, clavar */
    /* la cámara lenta («½×») es para el ejercicio: de cerca, el presentador saluda y aconseja a su velocidad */
    var esc = this.esc, E, v = parado ? 0 : this.busto ? 1 : this.vel, yo = this, A, B, e = 0, clavos = null, i, tr = null;
    this.t += dt;
    if (this.modo === 'rep') {
      this.tau += dt * v;
      if (this.tau >= this.T) { this.tau -= this.T; this.reps++; if (this.alRepetir) this.alRepetir(this.reps); }
      var r = this.mezclaRep(this.tau); E = r.E; A = r.A; B = r.B; e = r.e; clavos = r.clavos; tr = this.tramo;
      this.esf += ((this.tramo.esf ? 1 : 0) - this.esf) * (this.posando ? 1 : 1 - Math.exp(-dt * 7));
    } else if (this.modo === 'sec') {
      this.tau = Math.min(this.secT, this.tau + dt * v);
      var s = this.sec[this.sec.length - 1];
      for (i = 0; i < this.sec.length; i++) if (this.tau < this.sec[i].t0 + this.sec[i].dur) { s = this.sec[i]; break; }
      e = s.curva(entre((this.tau - s.t0) / s.dur, 0, 1)); A = this.K[s.de]; B = this.K[s.a];
      this.secDe = s.de; this.secA = s.a; this.secU = entre((this.tau - s.t0) / s.dur, 0, 1);
      E = s.de === s.a ? A : mezclar(A, B, e); clavos = s.clavos ? s.clavos.map(clavo) : this.clavos; tr = s;
      /* (29-11-2026) co.aguanta: las posturas que se mantienen dentro de una secuencia (el segundo lado de lo que se hace de un lado y
         después del otro) enseñan el esfuerzo como la isométrica */
      var agu = s.de === s.a && this.co && this.co.aguanta && this.co.aguanta.indexOf(s.a) >= 0;
      this.esf += ((agu ? 0.8 : 0) - this.esf) * (this.posando ? 1 : 1 - Math.exp(-dt * (agu ? 4 : 5)));
      if (this.tau >= this.secT) { this.modo = 'postura'; this.w = 1; }
    } else {
      E = this.K[this.meta] || this.K.listo; A = B = E;
      if (this.co && this.meta !== 'listo' && !this.suelto(this.meta)) clavos = this.clavosDe(this.meta);
      this.esf += ((this.co && this.co.isometrico && this.meta === this.co.isometrico ? 0.8 : 0) - this.esf) * (this.posando ? 1 : 1 - Math.exp(-dt * 4));
    }
    /* de cerca presenta: ahí no hay barra que agarrar ni suelo que pisar */
    if (this.busto) clavos = null;
    /* el gesto del presentador va poniendo sus caras */
    if (this.gestoDe) {
      this.tGesto += dt * v;
      var caras = this.gestoDe.cara || [];
      while (this.caraN < caras.length && caras[this.caraN][0] <= this.tGesto) { esc.cab.emocion(caras[this.caraN][1]); if (this.caraN) esc.cab.parpadea(); this.caraN++; }
    }
    /* la vida (respira, llega por partes, cabecea al frenar), antes de clavar: lo clavado no se mueve */
    var libres = { i: true, d: true }, dePie = false;
    if (clavos) for (i = 0; i < clavos.length; i++) if (clavos[i] && clavos[i].que.charAt(0) === 'm') libres[clavos[i].que.charAt(1)] = false;
    /* de pie: el tronco derecho y la cadera a su altura (sentado o tumbado, descansa en algo: no se balancea) */
    dePie = E.S.B[1][1] > 0.94 && E.S.p[1] > D.pelvis - 9 && this.modo === 'postura' && this.w >= 1 && !(this.co && this.co.isometrico === this.meta && !this.busto);
    E = this.vida.paso(E, parado ? 0 : dt, { busto: this.busto, esf: this.esf, rep: this.modo === 'rep', dePie: dePie, habla: this.busto && esc.cab.habla > esc.cab.t, libres: libres, sobreManos: !this.busto && !!(this.co && (this.co.sobreManos || this.co.sinDemora)), sinColumna: !this.busto && !!(this.co && this.co.columnaSinDemora) });
    this.metas = [];            /* lo que se clava en este cuadro, y dónde (lo coteja la auditoría: lo clavado no se mueve) */
    if (clavos && clavos.length) E = this.clavar(E, A, B, e, clavos);
    /* la mano que iba a cruzar un muslo por dentro, lo rodea */
    if (tr && tr.de !== tr.a && !this.busto) E = this.rodear(E, tr, A, B, e, clavos);
    /* de donde estaba a donde va */
    if (this.w < 1 && this.Eprev) {
      this.w = Math.min(1, this.w + dt / this.durW);
      var Eahora = E, wf = CURVA.suave(this.w), enB = this.co && this.co.enBola, deBola = [], cb, kb;
      E = mezclar(this.Eprev, E, wf);
      /* (nota 169) el pie que gira sobre su bola (enBola), también en este fundido: de donde estaba (a media subida del talón, por
         ejemplo) a donde va, si la bola no ha cambiado de sitio, el tobillo sigue a un pie de ella (clavar). Sin esto, al pasar de un
         paso al siguiente la suela se hundía 0,8 cm en el bloque durante tres décimas (la elevación de talón sentado a una pierna) */
      if (enB && clavos) for (i = 0; i < clavos.length; i++) {
        cb = clavos[i]; if (!cb || cb.en || cb.que.charAt(0) !== 't' || enB.indexOf(cb.que) < 0) continue;
        kb = cb.que.charAt(1);
        if (largo(menos(mas(this.Eprev[kb].suela, por(this.Eprev[kb].punta, D.bola)), mas(Eahora[kb].suela, por(Eahora[kb].punta, D.bola)))) < 0.5) deBola.push(cb);
      }
      if (deBola.length) E = this.clavar(E, this.Eprev, Eahora, wf, deBola);
      /* y el que gira sobre un canto (sobreCanto): si de donde estaba y a donde va está apoyado en él, sigue apoyado, y con los pies
         clavados donde estaban (al mover la cadera se irían con ella) */
      else if (this.co && this.co.sobreCanto && clavos && clavos.length && this.enCanto(E, this.Eprev, Eahora) !== E) E = this.clavar(E, this.Eprev, Eahora, wf, clavos);
    }
    /* (nota 142) para el peso de suave: a qué mano la van a clavar al acabar el tramo, y cuánto le queda */
    this.plazo = this.conPeso && tr && !this.busto ? this.finDe(tr, v) : null;
    E = this.sinGolpe(this.suave(E, this.despejar(E, clavos), dt, clavos), dt);
    this.E = E;
    this.vida.mide(E, parado ? 0 : dt);
    this.eCam = e; this.trCam = tr;        /* con qué se ha hecho esta postura: la vuelve a mirar foto(), en pausa */
    return this.mirar(E, dt, parado, v);
  };
  /* mira una postura y la pinta: la cámara, la cara, el material, la figura, la estela y los avisos. Sale de cuadro() y, en pausa, de
     foto() (nota 168): la misma postura desde otro sitio, sin que avance nada */
  Director.prototype.mirar = function (E, dt, parado, v) {
    var esc = this.esc, e = this.eCam, tr = this.trCam;
    /* la cámara: hacia su vista, con suavidad; de cerca, se va acercando muy despacio */
    var cam = esc.cam, V = this.vistas[this.vista], kk = 1 - Math.exp(-dt * 5.5);
    /* del otro lado (co.vistaB y co.ladoB): la cámara va de un juego de vistas al otro a la vez que el cuerpo se da la vuelta. Sin memoria:
       sale de las dos posturas entre las que está, así que saltar a un paso con los mandos la deja en su sitio */
    if (this.vistasB) {
      var LB = this.co.ladoB || {}, pb = function (n) { return LB[n] || 0; }, VB = this.vistasB[this.vista];
      /* (nota 129) de una postura a otra el peso va por el tiempo del tramo y no por su curva: la cámara cambia de lado A PASO
         CONSTANTE. Con la curva de cada tramo iba a tirones, al compás del cuerpo (arrancaba y frenaba con cada giro, con cada paso):
         barría lo mismo en el mismo tiempo, con puntas de hasta el doble de su paso medio. En los cambios de tramo vale lo mismo que
         antes (el peso de cada postura no cambia); arrancar y frenar lo redondea el seguimiento de la cámara (kk, arriba) */
      var uB = !tr ? e : this.modo === 'rep' ? this.tramoU : this.modo === 'sec' ? this.secU : e;
      var wB = this.modo === 'postura' ? pb(this.meta) : tr ? pb(tr.de) + (pb(tr.a) - pb(tr.de)) * uB : 0;
      this.wB = wB;
      if (wB >= 1) V = VB;
      else if (wB > 0) V = { rumbo: V.rumbo + (VB.rumbo - V.rumbo) * wB, picado: V.picado + (VB.picado - V.picado) * wB, esc: V.esc + (VB.esc - V.esc) * wB, mira: mezcla(V.mira, VB.mira, wB), ox: V.ox + (VB.ox - V.ox) * wB, oy: V.oy + (VB.oy - V.oy) * wB };
    }
    if (this.busto) {
      if (!parado) this.tBusto += dt;
      var cerca = quieto() ? 0 : CURVA.suave(entre(this.tBusto / 5, 0, 1));
      V = { rumbo: this.vBusto.rumbo, picado: this.vBusto.picado, esc: this.vBusto.esc * (1 + BUSTO.acerca * cerca), mira: this.vBusto.mira, ox: this.vBusto.ox, oy: this.vBusto.oy + BUSTO.baja * cerca };
    } else if (this.lupa) V = this.conLupa(E, V);
    if (this.salto) { kk = 1; this.salto = false; }
    var dr = V.rumbo - cam.rumbo; while (dr > 180) dr -= 360; while (dr < -180) dr += 360;
    /* lo que le falta para llegar, en puntos del dibujo (foto, en pausa, para cuando ya no se ve que se mueva) */
    this.faltaCam = Math.max(Math.abs(dr) * 2, Math.abs(V.esc - cam.esc) * 90, Math.abs(V.ox - cam.ox), Math.abs(V.oy - cam.oy), Math.abs(V.picado - cam.picado) * 2);
    cam.rumbo += dr * kk; cam.esc += (V.esc - cam.esc) * kk; cam.ox += (V.ox - cam.ox) * kk; cam.oy += (V.oy - cam.oy) * kk; cam.picado += (V.picado - cam.picado) * kk;
    cam.mira = mezcla(cam.mira, V.mira, kk);
    /* la mirada: a quien le escucha; cuando el paso nombra algo, un vistazo a eso; y, de cerca, no se queda clavada */
    var cab = esc.cab, mx = 0, my = 0, edad = this.t - (this.tMarca || 0);
    if (!this.busto && this.marcas.length && edad > 0.3 && edad < 1.7 && cam.k) {
      var pm = cam.p(PUNTOS[this.marcas[0]](E)), pc = cam.p(E.cab), up = cam.d(E.Bc[1]), ru = Math.atan2(up[0], -up[1]);
      var gx = pm[0] - pc[0], gy = pm[1] - pc[1], gl = Math.sqrt(gx * gx + gy * gy);
      if (gl > 16 * cam.esc) { gx /= gl; gy /= gl; mx = gx * Math.cos(ru) + gy * Math.sin(ru); my = -gx * Math.sin(ru) + gy * Math.cos(ru); }
    } else if (this.busto && !quieto()) {
      var ciclo = this.t / 3.1, fz = ciclo - Math.floor(ciclo), nn = Math.floor(ciclo);
      if (fz > 0.86) { mx = 0.5 * Math.sin(nn * 12.9898 + 4.1); my = 0.28 * Math.sin(nn * 78.233 + 1.7); }
    }
    cab.m.mx = mx; cab.m.my = my;
    /* lo que aún no se ha cogido (la barra en el suelo) se queda en su sitio */
    this.ctx = this.ctx || {};
    this.ctx.sueloY = 0;        /* la altura del suelo bajo Jérôme, para las sombras: lo dice el material que lo levanta (la cuesta de una pista) */
    var rp = this.co && this.co.reposo;
    this.ctx.reposo = !!rp && !this.busto && ((this.modo === 'postura' && rp.indexOf(this.meta) >= 0) ||
      (this.modo === 'sec' && rp.indexOf(this.secDe) >= 0 && this.secU < 0.97) ||
      (this.modo === 'postura' && this.w < 0.96 && rp.indexOf(this.metaPrev) >= 0));
    /* y cuando dos cosas se cogen en momentos distintos (un asa y después la otra), cada una trae su lista (reposoEn, en su material):
       espera mientras la postura de salida esté en ella; y, si la de llegada también lo está, hasta el final del tramo */
    var dir_ = this;
    this.ctx.enLista = function (l) {
      return !!l && !dir_.busto && ((dir_.modo === 'postura' && l.indexOf(dir_.meta) >= 0) ||
        (dir_.modo === 'sec' && l.indexOf(dir_.secDe) >= 0 && (dir_.secU < 0.97 || l.indexOf(dir_.secA) >= 0)) ||
        (dir_.modo === 'postura' && dir_.w < 0.96 && l.indexOf(dir_.metaPrev) >= 0));
    };
    /* de qué postura sale lo que está haciendo: hay material que va de una manera u otra según el tramo (una toalla que pasa de un pie al otro) */
    this.ctx.de = this.busto ? null : this.modo === 'sec' ? this.secDe : this.modo === 'rep' ? (this.tramo ? this.tramo.de : this.inicio) : this.meta;
    /* (20-11-2026) y a cuál va y por dónde anda el tramo (de 0 a 1, en tiempo): lo que se lanza y vuelve (el balón medicinal) lo necesita */
    this.ctx.a = this.busto ? null : this.modo === 'sec' ? this.secA : this.modo === 'rep' ? (this.tramo ? this.tramo.a : null) : this.meta;
    this.ctx.u = this.busto ? null : this.modo === 'sec' ? this.secU : this.modo === 'rep' ? (this.tramo ? this.tramoU : 0) : 1;
    /* (bloque 19) los ojos, cerrados: en las posturas que la coreografía diga (ojosCerrados), al llegar a ellas y mientras las mantiene.
       (Bloque 20) Y de una de ellas a otra (el cuerpo que se mece con los ojos cerrados) no los abre */
    var oc = !this.busto && this.co && this.co.ojosCerrados;
    esc.cab.cerrar(!!oc && oc.indexOf(this.ctx.a) >= 0 && (oc.indexOf(this.ctx.de) >= 0 || this.ctx.u > 0.7));
    /* el material, la figura y lo demás */
    var mats = esc.material, j;
    for (j = 0; j < mats.length; j++) { mats[j].colocar(E, this.ctx); mats[j].oculto = this.busto; }
    esc.fig.pulso = this.busto ? 0 : 0.72 + 0.28 * this.esf + 0.06 * Math.sin(this.t * 5);
    esc.fig.aire = this.vida.aire;
    esc.cab.paso(dt, parado);
    esc.soloFigura = this.busto;
    esc.pintar(E, this.ctx);
    this.pintarRastro(E, dt, v);
    this.pintarMarcas(E);
    return E;
  };
  /* ───────────────────────── EN PAUSA (nota 168, 26 de diciembre de 2026) ─────────────────────────
     Con el vídeo parado se estudia: se lee el paso, se mira su postura desde un lado y desde el otro, de cerca, y se pasa el movimiento
     con el dedo. Hasta aquí, parado, la cámara no se movía («Girar» no hacía nada hasta reanudar) y, al ir de un paso a otro con los
     mandos, el dibujo se quedaba en la postura del paso de antes: en 483 de los 826 vídeos, a más de 5 cm de la suya; en 385, a más de 20.
     · foto(dt): la misma postura, con la cámara un poco más cerca de donde va. No avanza el reloj, ni el movimiento, ni la vida.
       Devuelve si todavía le falta.
     · posar(tau, sale): se queda en un instante de lo que esté haciendo (la repetición, la secuencia o un gesto), llegando de golpe: la
       cámara en su sitio, el esfuerzo puesto y la estela de ese momento, desde donde salió su paso (sale; si no, desde el principio).
     · poses(pasos): de cada paso, de qué instante sale su movimiento y a cuál llega. El que llega es el que enseña la pausa: «baje
       despacio hasta casi tocar el suelo» enseña a Jérôme abajo, y no arriba, que es donde empieza. */
  Director.prototype.foto = function (dt) {
    if (!this.E) return false;
    var ya = !(dt > 0) || quieto(); if (ya) this.salto = true;
    this.mirar(this.E, dt || 0, true, 0);
    if (!ya && this.faltaCam < 0.6) { this.salto = true; this.mirar(this.E, 0, true, 0); return false; }
    return !ya;
  };
  Director.prototype.dura = function () { return this.modo === 'rep' ? this.T : this.modo === 'sec' ? this.secT : 0; };
  Director.prototype.posar = function (tau, sale) {
    var fin = this.dura();
    if (fin) this.tau = entre(tau || 0, 0, fin - 0.001);        /* nunca al final del todo: ahí la repetición vuelve a empezar y la secuencia se acaba */
    if (this.gestoDe) { this.tGesto = this.tau; this.caraN = 0; }
    this.w = 1; this.Eprev = null; this.vida.corte(); this.cortes++; this.ap = null; this.gm = null; this.esc.cab.corte = true; this.salto = true;
    this.posando = true; this.cuadro(0, true); this.posando = false;
    if (fin && !this.busto) { this.estela(this.modo === 'rep' && sale <= this.tau ? this.tau - sale : this.tau); this.pintarRastro(this.E, 0, 0); }
  };
  /* la estela que habría si hubiera llegado hasta aquí andando: lo que lleva hecho de su paso (segundos), y no más de lo que se ve en
     marcha (pintarRastro). Un punto cada 40 ms: con menos, el camino de una mano salía a trazos rectos */
  Director.prototype.estela = function (hecho) {
    var f = PUNTOS[this.rastroAhora], L = this.modo === 'rep' ? this.rep : this.sec, yo = this, P = [], k, t, metas = this.metas;
    this.rastro = []; if (!f || !L) return;
    var LB = this.co.rastroB && this.vistasB ? (this.co.ladoB || {}) : null, largoT = Math.min(hecho, this.T * 0.92, 4), n = Math.ceil(largoT * 25);
    for (k = 0; k < n; k++) {
      t = this.tau - largoT * (1 - k / n); if (t < 0) t += this.T;
      var s = L[L.length - 1], i, u, e, A, B, E, c;
      for (i = 0; i < L.length; i++) if (t < L[i].t0 + L[i].dur) { s = L[i]; break; }
      u = entre((t - s.t0) / s.dur, 0, 1); e = s.curva(u); A = this.K[s.de]; B = this.K[s.a];
      /* del otro lado se sigue otro punto: la estela empieza donde cambia */
      if (LB && (((LB[s.de] || 0) + ((LB[s.a] || 0) - (LB[s.de] || 0)) * u >= 0.5) !== (this.rastroAhora === this.co.rastroB))) { P = []; continue; }
      E = s.de === s.a ? A : mezclar(A, B, e); c = s.clavos ? s.clavos.map(clavo) : this.clavos;
      P.push(f(c && c.length ? this.clavar(E, A, B, e, c) : E));
    }
    P.push(f(this.E));
    this.rastro = P; this.metas = metas;
    /* el material, donde estaba (al clavar una mano a una barra, la barra va con la postura que se mira) */
    this.esc.material.forEach(function (m) { m.colocar(yo.E, yo.ctx); });
  };
  /* lo lejos que están dos posturas: lo que más se mueve de la cabeza (la barbilla, el tupé y la nariz), la cadera, los brazos hasta la punta
     de los dedos y las piernas hasta la del pie (cm). Con los dedos y las puntas, también se ve lo que solo mueve la muñeca o el tobillo; y
     con la palma, lo que solo gira la mano */
  var PARTES = ['hom', 'cod', 'mun', 'dedos', 'rod', 'tob', 'talon', 'dedosPie'];
  function puntosDe(E, espejo) {
    var o = [E.pel, E.cab, mas(E.cab, aplicar(E.Bc, [0, 36, 0])), mas(E.cab, aplicar(E.Bc, [0, 14, 15]))];
    (espejo ? ['d', 'i'] : LADOS).forEach(function (k) { PARTES.forEach(function (q) { o.push(E[k][q]); }); o.push(mas(E[k].mun, por(E[k].mano.palma, 8))); });
    return o;
  }
  function cmEntre(A, B) { var m = 0, i; for (i = 0; i < A.length; i++) m = Math.max(m, largo(menos(A[i], B[i]))); return m; }
  function lejosUna(A, B) { return cmEntre(puntosDe(A), puntosDe(B)); }
  /* a cuánto está de donde empieza un paso (cm). Entre dos pasos de la misma repetición, a nada: sigue por donde iba */
  Director.prototype.lejosDe = function (a) {
    var n = this.inicio, t, i;
    if (a === 'rep' || (a && a.rep != null)) {
      if (this.modo === 'rep') return 0;
      t = a.rep || 0; for (i = 0; i < this.rep.length; i++) if (t >= this.rep[i].t0 - 0.002) n = this.rep[i].de;
    } else n = a && a.sec ? a.desde || n : a;
    return this.E && this.K[n] ? lejosUna(this.E, this.K[n]) : 0;
  };
  /* adónde llega el movimiento que empieza en el instante «desde» de la repetición: sus tramos hasta la primera espera (un tramo de una
     postura a ella misma) y, de sus posturas, la más lejana a la de salida; si varias lo están casi igual, la última (en una zancada, abajo
     y no al apoyar el talón). Si no hay ninguna espera en toda la vuelta (una carrera), solo se mira hasta donde empieza el paso siguiente
     («hasta», en segundos) o, si eso es largo, un segundo y pico, y vale la primera: esa zancada, y no la de otro momento de la carrera */
  Director.prototype.llegada = function (desde, hasta) {
    var L = this.rep, n = L.length, i = 0, k, r, sale, l, c = [], mx = 0, seguido = L.every(function (r) { return r.de !== r.a; }), t = 0;
    while (i < n - 1 && desde >= L[i].t0 + L[i].dur - 0.002) i++;
    if (desde >= L[n - 1].t0 + L[n - 1].dur - 0.002) i = 0;
    if (L[i].de === L[i].a) i = (i + 1) % n;
    if (!(hasta > 0)) hasta = this.T;
    if (hasta > 3) hasta = 1.2;
    sale = this.K[L[i].de];
    for (k = 0; k < n; k++) {
      r = L[(i + k) % n]; t += r.dur; if (r.de === r.a || (seguido && c.length && t > hasta + 0.01)) break;
      l = lejosUna(sale, this.K[r.a]); mx = Math.max(mx, l); c.push([r.t0 + r.dur, l]);
    }
    if (seguido) c.reverse();
    for (k = c.length - 1; k >= 0; k--) if (c[k][1] >= mx * 0.9) return c[k][0];
    return L[i].t0 + L[i].dur;
  };
  /* LA FORMA de una postura, esté donde esté y mire adonde mire: cada punto visto desde la cadera (adelante, a un lado y arriba), y a qué
     altura está la cadera. espejo: la misma con el lado izquierdo por el derecho */
  function figuraDe(E, espejo) {
    var f = E.Bp[2], n, l, P = puntosDe(E, espejo);
    if (Math.abs(f[1]) > 0.75) f = por(E.Bp[1], f[1] > 0 ? -1 : 1);        /* tumbado: hacia dónde quedan la cabeza o los pies */
    n = unidad([f[0], 0, f[2]], [0, 0, 1]); l = [n[2], 0, -n[0]];
    return P.map(function (q, i) { if (!i) return [0, 0, q[1]]; var d = menos(q, E.pel); return [punto(d, n), punto(d, l) * (espejo ? -1 : 1), d[1]]; });
  }
  /* LO QUE MANDA EL PASO, por su texto en castellano: lo primero que dice que se haga, ¿es subir (1) o bajar (−1)? 0 si es otra cosa («tire…»,
     «empuje… y bájela») o si no habla de eso. Lo que dice que NO se haga («no baje de los 90 grados») no cuenta */
  var RE_SUBE = /\b(suba|s[uú]b[ae]l[oa]s?|eleve|el[eé]vel[oa]s?|levante|lev[aá]ntel[oa]s?|despegue|desp[eé]guel[oa]s?|salte|incorp[oó]rese|p[oó]ngase de pie|vuelva arriba|vuelva a subir)\b/i, RE_BAJA = /\b(baje|b[aá]j[ae]l[oa]s?|descienda|ag[aá]chese|d[eé]jese (caer|bajar)|vuelva a bajar)\b/i;
  var OTRA_COSA = /\b(emp[uú]j[ae]\w*|tire|doble|d[oó]bl[ae]l[oa]s?|estire|est[ií]r[ae]l[oa]s?|gire|g[ií]r[ae]l[oa]s?|junte|lleve|ll[eé]vel[oa]s?|extienda|flexione|acerque|haga|aterrice|agarre|coja|sujete|salte de nuevo)\b/i;
  function subeOBaja(texto) {
    var t = String(texto || '').replace(/\bno (baje|suba|levante|eche)\b/gi, ''), s = RE_SUBE.exec(t), b = RE_BAJA.exec(t), o = OTRA_COSA.exec(t), i = Math.min(s ? s.index : 1e9, b ? b.index : 1e9);
    if (i === 1e9 || (o && o.index <= i)) return 0;
    return /\bsalte\b/i.test(t) || (s && s.index === i) ? 1 : -1;
  }
  /* de una postura a otra, ¿se sube o se baja? (cm: lo que más cambia de altura de la cadera, la cabeza, las manos y los pies) */
  function subidaDe(A, B) {
    var m = 0, v = function (a, b) { if (Math.abs(b[1] - a[1]) > Math.abs(m)) m = b[1] - a[1]; };
    v(A.pel, B.pel); v(A.cab, B.cab); LADOS.forEach(function (k) { v(A[k].mun, B[k].mun); v(A[k].tob, B[k].tob); });
    return m;
  }
  /* de una secuencia, qué instante enseña el paso. Lo normal es lo último, que es lo que deja hecho: «agárrela y bájela hasta el pecho»,
     «mantenga y cambie de pierna» (ya en la otra). Pero si acaba como empezó, o en lo mismo con el otro lado, y por el camino hace lo suyo
     («suba el brazo hasta la altura del hombro y bájelo; luego cambie de lado»), es lo más lejos que llega la primera vez.
     texto: el del paso, en castellano. Si lo primero que manda es mantener, volver o cambiar, no hay nada suyo por el camino */
  var SOLO_VUELVE = /^(mantenga|mant[eé]ng|aguante|cambie|repita|termine|al (terminar|acabar)|vuelva|haga (una|otra) (breve )?pausa|b[aá]j[ae]l[oa]s?\b|suba despacio hasta quedar)/i;
  Director.prototype.finSec = function (sec, desde, texto) {
    var yo = this, t = 0, n = sec.length - 1, A = this.K[desde] || this.K[this.inicio], fin = sec[n][0], F = this.K[fin] || A, de = figuraDe(A), c, k, mx = 0, coge, ido;
    /* de cada parada, cuándo llega y cuánto se aparta su forma de la de salida (d) o de ella y su espejo (v) */
    c = sec.map(function (s) { var f = yo.K[s[0]] || A, d = cmEntre(de, figuraDe(f)); t += s[1]; return { t: t, d: d, v: Math.min(d, cmEntre(de, figuraDe(f, true))) }; });
    for (k = 0; k <= n; k++) mx = Math.max(mx, c[k].v);
    /* «baje hasta que la rodilla casi toque el suelo, aguante un momento y vuelva» acaba de pie, y «vuelva arriba y cambie de pierna», otra vez
       abajo. Si lo que manda es bajar (o subir), es lo primero que hace y al final no queda casi nada de eso: lo que más baja (o sube) esa
       primera vez */
    var manda = subeOBaja(texto), al = manda * subidaDe(A, F), mejor = null, x;
    for (k = 0; manda && k <= n; k++) {
      x = manda * subidaDe(A, this.K[sec[k][0]] || A);
      if (mejor ? x < mejor[1] * 0.35 : x < -2) break;
      if (x > 2 && (!mejor || x > mejor[1] + 1)) mejor = [c[k].t, x];
    }
    if (mejor && al < mejor[1] * 0.35 && mejor[1] > -al * 0.8) return mejor[0];
    if (SOLO_VUELVE.test(texto || '')) return t;
    if (c[n].v >= 12 || c[n].v >= mx * 0.35) return t;
    /* empieza quieto en su postura y acaba en la del otro lado: el paso era mantenerla y cambiar */
    if (sec[0][0] === desde && c[n].d >= 12 && /manteng|aguante/i.test(texto || '')) return t;
    /* ha cogido algo que estaba esperando en su sitio (reposo), o ha dado unos pasos para colocarse: lo último */
    coge = function (l) { return !!l && l.indexOf(desde) >= 0 && l.indexOf(fin) < 0; };
    if (coge(this.co.reposo) || (this.co.material || []).some(function (m) { return m[1] && coge(m[1].reposoEn); })) return t;
    ido = largo([F.pel[0] - A.pel[0], 0, F.pel[2] - A.pel[2]]);
    if (ido > 15 && ido < 70) return t;
    /* la primera vez que se va, hasta que vuelve */
    for (k = 0, mx = 0; k <= n; k++) { if (mx > 3 && c[k].v < mx * 0.35) break; mx = Math.max(mx, c[k].v); }
    for (n = k, k = 0; k < n; k++) if (c[k].v >= mx * 0.9) return c[k].t;
    return t;
  };
  /* LO QUE SE DICE A MANO: en estos pasos el movimiento no dice bastante (saltos con cinco posturas en medio segundo, o el cambio de mano a mitad
     del paso). De cada ejercicio, qué postura enseña cada paso: el nombre que tiene en su coreografía; la primera vez que se llega a ella */
  var ENSENA = {
    'aduccion-tumbado-lado': { 3: 'd' }, 'curl-muneca-inverso-lata-mesa': { 3: 'b' }, 'curl-muneca-botella-mesa': { 3: 'b' }, 'pronacion-supinacion-botella-mesa': { 3: 'pr' },
    'elevacion-talon-una-pierna-escalon': { 3: 'a' }, 'puente-gluteos-una-pierna': { 3: 'b2' }, 'hip-thrust-una-pierna': { 3: 'b' }, 'escalador': { 2: 'b' },
    'marcha-con-alcance-al-pie': { 3: 'a1' }, 'saltos-diagonales-adelante-atras': { 2: 'h2' }, 'zancada-salto': { 2: 's', 3: 'x', 4: 'b2' }, 'salto-cajon': { 3: 'l' },
    'salto-horizontal': { 2: 'v', 3: 'l' }, 'salto-rodillas-pecho': { 3: 'l' }, 'salto-desde-primer-escalon': { 2: 'v', 3: 'l' }, 'salto-lateral-un-pie': { 2: 'v' },
    'impulso-una-pierna-escalon': { 3: 'q' } /* (nota 173) el fondo del aterrizaje tiene ahora su postura: «c» es solo la flexión de antes de saltar */, 'giro-ruso': { 3: 'g2' }, 'remo-inclinado-mancuernas': { 3: 'b' }, 'remo-meadows': { 4: 'b' }, 'elevaciones-laterales-mancuernas': { 4: 'b' },
    'peso-muerto-una-pierna': { 4: 'a' },
    /* «repita con la otra pierna», «en otras direcciones»: haciéndolo, y no quieto donde empieza y acaba */
    'zancada-botellas': { 4: 'baja2' }, 'zancada-curl-botellas': { 4: 'baja2' }, 'alcances-una-pierna-reloj': { 3: 'r2' }, 'equilibrio-estrella': { 3: 't' }
  };
  /* pasos: las acciones de la coreografía. Los de repetición que van seguidos cuentan la misma repetición por partes («baje…», «suba…»):
     cada uno sale de donde llega el anterior, o de su propio punto de partida ({ rep: tau }). Si son más que las llegadas de una vuelta,
     los primeros se reparten el camino hasta la primera («lleve la cadera atrás», «baje hasta…», «suba»). Y si el paso manda subir y ahí
     lo que viene es bajar (o al revés: «suba hasta donde pueda y bájela despacio», cuando el anterior ya había subido), enseña la siguiente */
  Director.prototype.poses = function (pasos, textos) {
    var out = [], i, j, k, t, a, n, m, q, ya, libre, antes, primera, manda, T = this.T, esRep = function (x) { return x === 'rep' || !!(x && x.rep != null); };
    var L = this.rep, dicho = {}, llegaA = function (lista, nombre, desde) { var i, x = null; for (i = 0; i < lista.length; i++) if (lista[i].a === nombre) { x = lista[i].t0 + lista[i].dur; if (x >= desde - 0.002) return x; } return x; };
    for (i in COREO) if (COREO[i] === this.co) dicho = ENSENA[i] || dicho;
    for (i = 0; i < pasos.length; i++) {
      a = pasos[i];
      if (a && a.sec) { out[i] = { sale: 0, llega: this.finSec(a.sec, a.desde, textos && textos[i]) }; if (dicho[i + 1]) { t = 0; out[i].llega = llegaA(a.sec.map(function (q) { t += q[1]; return { a: q[0], t0: t - q[1], dur: q[1] }; }), dicho[i + 1], 0) || out[i].llega; } continue; }
      if (!esRep(a) || !this.rep.length) { out[i] = null; continue; }
      for (j = i; j < pasos.length && esRep(pasos[j]); j++) {}
      n = j - i; libre = true; for (k = i + 1; k < j; k++) if (pasos[k].rep != null) libre = false;
      t = a.rep || 0;
      /* las llegadas de una vuelta, contando desde donde sale el primero */
      m = 0; if (libre) { q = t; ya = {}; while (m < 40) { q = this.llegada(q); if (ya[q]) break; ya[q] = 1; m++; } }
      antes = libre ? Math.max(0, n - Math.max(1, m)) : 0; primera = this.llegada(t);
      var de0 = t, tramo = primera > t ? primera - t : primera + T - t;
      for (k = i; k < j; k++) {
        if (k > i && pasos[k].rep != null) t = pasos[k].rep;
        if (k - i < antes) { q = de0 + tramo * (k - i + 1) / (antes + 1); if (q > T) q -= T; }
        else {
          q = this.llegada(t, k < j - 1 && pasos[k + 1].rep > t ? pasos[k + 1].rep - t : 0); manda = subeOBaja(textos && textos[k]);
          if (manda && manda * subidaDe(this.enRep(t), this.enRep(q)) < -2) { ya = this.llegada(q); if (manda * subidaDe(this.enRep(q), this.enRep(ya)) > 2) { t = q; q = ya; } }
        }
        if (dicho[k + 1]) q = llegaA(L, dicho[k + 1], t) || q;
        out[k] = { sale: t >= T - 0.002 ? 0 : t, llega: q }; t = q;
      }
      i = j - 1;
    }
    return out;
  };
  /* LA LUPA. Lo que nombra el paso (this.lupa: nombres de PUNTOS), al doble o más y en el centro, desde la vista que esté puesta. Sigue a
     lo que mira si se mueve. Sin nada que mirar, la vista entera */
  Director.prototype.conLupa = function (E, V) {
    var c = this.camL || (this.camL = new Camara()), a = [1e9, 1e9], b = [-1e9, -1e9], n = 0;
    c.rumbo = V.rumbo; c.picado = V.picado; c.esc = 1; c.ox = 0; c.oy = 0; c.mira = V.mira; c.calc();
    this.lupa.forEach(function (k) { if (!PUNTOS[k]) return; var q = c.p(PUNTOS[k](E)); n++; a = [Math.min(a[0], q[0]), Math.min(a[1], q[1])]; b = [Math.max(b[0], q[0]), Math.max(b[1], q[1])]; });
    if (!n) return V;
    var esc = entre(Math.min(ANCHO * 0.86 / (b[0] - a[0] + 62), ALTO * 0.66 / (b[1] - a[1] + 52)), V.esc * 1.3, V.esc * 2.6);
    return { rumbo: V.rumbo, picado: V.picado, esc: esc, mira: V.mira, ox: ANCHO / 2 - (a[0] + b[0]) / 2 * esc, oy: 236 - (a[1] + b[1]) / 2 * esc };
  };
  /* la estela del punto que se sigue */
  Director.prototype.pintarRastro = function (E, dt, v) {
    /* (nota 129) co.rastroB: el punto que se sigue en el segundo lado, cuando la cámara ya está más cerca de sus vistas que de las del
       primero (lo que se hace de un brazo y después del otro: la estela pasa a la mano que trabaja; con «rastro» solo, se quedaba en la
       que ya no se mueve). Al cambiar de punto, la estela empieza de nuevo */
    var cual = this.co && this.co.rastroB && this.vistasB && (this.wB || 0) >= 0.5 ? this.co.rastroB : this.rastroDe;
    if (cual !== this.rastroAhora) { this.rastroAhora = cual; this.rastro = []; }
    var f = cual && PUNTOS[cual], cam = this.esc.cam, yo = this;
    var ve = f && (this.modo === 'rep' || this.modo === 'sec') && !this.busto && this.rastroVisible !== false;
    if (!ve) { if (this.gRastro._v !== 0) { this.gRastro._v = 0; this.gRastro.setAttribute('opacity', 0); } this.rastro = this.modo === 'rep' ? this.rastro : []; if (!f || this.busto) return; }
    else if (this.gRastro._v !== 1) { this.gRastro._v = 1; this.gRastro.setAttribute('opacity', 1); }
    if (f && v > 0 && (this.modo === 'rep' || this.modo === 'sec')) {
      this.rastro.push(f(E));
      var max = Math.round(this.T * 0.92 / Math.max(dt, 1 / 120) / Math.max(v, 0.25));
      max = entre(max, 12, 260);
      while (this.rastro.length > max) this.rastro.shift();
    }
    if (!ve) return;
    var n = this.rastro.length, P = this.rastro.map(function (p) { return cam.p(p); });
    this.pRastro.forEach(function (el, i) {
      var a = Math.floor(n * i / 4), b = Math.min(n, Math.floor(n * (i + 1) / 4) + 1), d = '';
      for (var q = a; q < b; q++) d += (q === a ? 'M' : 'L') + n1(P[q][0]) + ',' + n1(P[q][1]);
      pon(el, 'd', d);
    });
    if (n) { pon(this.pPunta, 'cx', n1(P[n - 1][0])); pon(this.pPunta, 'cy', n1(P[n - 1][1])); pon(this.pPunta, 'opacity', '1'); } else pon(this.pPunta, 'opacity', '0');
  };
  /* el aviso sobre lo que nombra el paso: dos ondas que se abren desde el punto y se apagan, como cuando se toca un
     mapa. Dura lo que una mirada (MARCA_DUR): no se queda encima del cuerpo mientras trabaja. Con «reducir
     movimiento», un aro quieto que aparece y se va. En pausa (enPausa, nota 168) el reloj no anda y no salía ninguno: un aro quieto en
     cada cosa que nombra el paso; con la lupa, ninguno, que ya está en el centro. */
  var MARCA_DUR = 2.1;
  Director.prototype.marcar = function (nombres) { this.marcas = (nombres || []).filter(function (n) { return PUNTOS[n]; }).slice(0, 4); this.tMarca = this.t; };
  Director.prototype.pintarMarcas = function (E) {
    var cam = this.esc.cam, yo = this, edad = this.t - (this.tMarca || 0) - 0.25, fijo = quieto();
    this.cMarcas.forEach(function (g) {
      var nom = yo.marcas[yo.cMarcas.indexOf(g)];
      if (!nom || yo.busto || (yo.enPausa ? !!yo.lupa : edad < 0 || edad > MARCA_DUR)) { pon(g, 'opacity', '0'); return; }
      var p = cam.p(PUNTOS[nom](E));
      pon(g, 'transform', 'translate(' + n1(p[0]) + ',' + n1(p[1]) + ')'); pon(g, 'opacity', '1');
      g._o.forEach(function (c, j) {
        if (yo.enPausa) { pon(c, 'r', '11'); pon(c, 'stroke-width', '2.2'); pon(c, 'opacity', j ? '0' : '0.95'); return; }
        /* cada onda: 1,15 s; la segunda sale 0,75 s después */
        var u = fijo ? (j ? -1 : edad / MARCA_DUR) : (edad - j * 0.75) / 1.15;
        if (u < 0 || u > 1) { pon(c, 'opacity', '0'); return; }
        var r = fijo ? 11 : 4 + 13 * (1 - (1 - u) * (1 - u)), op = fijo ? Math.min(1, u * 6, (1 - u) * 3) : Math.min(1, u * 8) * Math.pow(1 - u, 1.4);
        pon(c, 'r', n1(r)); pon(c, 'stroke-width', n2(fijo ? 2.2 : 3 - 1.9 * u)); pon(c, 'opacity', n2(op * 0.95));
      });
    });
  };
  /* ── el encuadre: que todo lo que pasa quepa, visto desde cada vista ──
     (29-11-2026) Lo que se hace de un lado y después del otro dando media vuelta lleva dos juegos de vistas: co.vista, para el primer
     lado, y co.vistaB, para el segundo (los mismos rumbos vistos desde el otro extremo, para que se le siga viendo de frente y no de
     espaldas). co.ladoB dice de qué lado es cada postura: { postura: 1 } si ya es del segundo, y entre 0 y 1 las de paso, mientras se da
     la vuelta (la cámara va con él). En cada juego cabe lo de su lado: co.encuadra y co.encuadraB. «Girar» cambia de vista dentro del
     juego que toque. Los rumbos de vistaB se escriben seguidos de los de vista (de −12 a −168 se va por −90; por el otro lado sería 192) */
  Director.prototype.encuadrar = function () {
    var co = this.co, n, yo = this, mats = this.esc.material, LB = co.vistaB ? (co.ladoB || {}) : {};
    var usadas = {}; usadas[this.inicio] = 1;
    (co.rep || []).forEach(function (s) { usadas[s[0]] = 1; });
    (co.encuadra || []).forEach(function (s) { usadas[s] = 1; });
    var deB = {}; (co.encuadraB || []).forEach(function (s) { deB[s] = 1; });
    for (n in usadas) if (LB[n] >= 1) { deB[n] = 1; delete usadas[n]; }
    var picado = co.picado == null ? 9 : co.picado, cam = new Camara();
    /* (nota 173) plano: 'medio' — el ejercicio es solo de manos (abrir y cerrar las manos) y de cuerpo entero una mano mide lo que una
       uña del pulgar en la pantalla: lo que tiene que caber es de la cadera para arriba (la cabeza, los hombros, los codos y las manos de
       todas las posturas que se usan), sin las piernas ni el suelo, y puede acercarse hasta donde se acerca el primer plano del
       presentador (BUSTO.esc), que es hasta donde el dibujo está probado. Las piernas quedan cortadas por abajo a propósito, como en ese
       plano; la auditoría lo sabe (pruebas/auditoria.html: en un plano medio, lo de abajo no cuenta como salirse del cuadro). */
    var medio = co.plano === 'medio';
    /* las vistas de un juego: lo que tiene que caber (unas posturas) y desde dónde se mira */
    var juego = function (nombres, rumbos) {
      var pts = [], n;
      for (n in nombres) {
        var E = yo.suelto(n) ? yo.K[n] : yo.clavar(yo.K[n], yo.K[n], yo.K[n], 0, yo.clavos);
        /* la cabeza: lo alto del tupé (a 43 cm de la barbilla) y sus lados */
        pts.push(mas(E.cab, aplicar(E.Bc, [0, 43, 3])), mas(E.cab, aplicar(E.Bc, [0, 18, 14])), mas(E.cab, aplicar(E.Bc, [0, 18, -14])), E.pel);
        LADOS.forEach(function (k) { pts.push(E[k].dedos, E[k].cod, E[k].hom); if (!medio) pts.push(E[k].rod, E[k].dedosPie, E[k].talon); });
        mats.forEach(function (m) { m.colocar(E); if (m.extremos) pts = pts.concat(m.extremos(E)); });
      }
      var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
      pts.forEach(function (p) { for (var i = 0; i < 3; i++) { mn[i] = Math.min(mn[i], p[i]); mx[i] = Math.max(mx[i], p[i]); } });
      if (!medio) mn[1] = Math.min(mn[1], 0);
      var mira = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2];
      /* cada vista, con su escala: lo que se ve cabe entre la barra de arriba y el borde de abajo */
      return rumbos.map(function (r) {
        /* una vista es un rumbo, o [rumbo, picado] si esa se mira desde otra altura */
        var pic = r.length ? r[1] : picado; if (r.length) r = r[0];
        cam.rumbo = r; cam.picado = pic; cam.esc = 1; cam.ox = 0; cam.oy = 0; cam.mira = mira; cam.calc();
        var a = [1e9, 1e9], b = [-1e9, -1e9];
        pts.forEach(function (p) { var q = cam.p(p); a[0] = Math.min(a[0], q[0]); a[1] = Math.min(a[1], q[1]); b[0] = Math.max(b[0], q[0]); b[1] = Math.max(b[1], q[1]); });
        var e = entre(Math.min((ANCHO - 36) / (b[0] - a[0] + 12), (ALTO - 96) / (b[1] - a[1] + 8)) * (co.zoom || 1), 0.9, medio ? BUSTO.esc : 2.6);
        /* corre: [dx, dy], si lo que importa cae justo bajo las etiquetas de los músculos (en un pino, la cabeza y las manos): el encuadre se corre eso */
        var cr = co.corre || [0, 0];
        return { rumbo: r, picado: pic, esc: e, mira: mira, ox: ANCHO / 2 - (a[0] + b[0]) / 2 * e + cr[0], oy: 58 + (ALTO - 96) / 2 - (a[1] + b[1]) / 2 * e + 4 + cr[1], cx: (a[0] + b[0]) / 2, cy: (a[1] + b[1]) / 2 };
      });
    };
    this.vistas = juego(usadas, co.vista || [35, 90]);
    this.vistasB = co.vistaB ? juego(deB, co.vistaB) : null; this.wB = 0;
    /* los dos juegos, a la misma escala (la menor de las dos, vista a vista): al pasar al otro lado no se acerca ni se aleja. Y un 2 %
       más lejos: cada juego encuadra lo suyo desde su rumbo, y mientras la cámara va de uno a otro lo que le queda más cerca se ve más
       bajo (el picado); en el Pallof de rodillas, a media vuelta, le quedaban 3,9 px por abajo (el límite son 4) */
    /* (nota 173) escalaPropia: true — cada vista se queda con su escala. Es para cuando el segundo juego no es «el otro lado» sino
       otra manera de mirar lo mismo (el paso de las manos de la flexión diamante, desde arriba y de cerca): ahí acercarse es lo que
       se quiere, y la cámara se aleja al volver al perfil */
    if (this.vistasB && !co.escalaPropia) this.vistas.forEach(function (v, i) {
      var w = yo.vistasB[i], e = Math.min(v.esc, w.esc) * 0.98, cr = co.corre || [0, 0];
      [v, w].forEach(function (q) { q.esc = e; q.ox = ANCHO / 2 - q.cx * e + cr[0]; q.oy = 58 + (ALTO - 96) / 2 - q.cy * e + 4 + cr[1]; });
    });
    /* el busto: de frente, de cerca, para saludar y para los consejos */
    this.vBusto = { rumbo: 0, picado: BUSTO.picado, esc: BUSTO.esc, mira: BUSTO.mira, ox: ANCHO / 2, oy: BUSTO.oy };
    this.vista = Math.min(this.vista, this.vistas.length - 1);
    this.salto = true;
  };
  Director.prototype.girar = function () { this.vista = (this.vista + 1) % this.vistas.length; return this.vista; };
  Director.prototype.aBusto = function (si) { if (this.busto !== !!si) { this.busto = !!si; this.salto = true; this.tBusto = 0; this.vida.corte(); this.cortes++; this.ap = null; this.gm = null; this.esc.cab.corte = true; } };
