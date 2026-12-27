/* modulos/entrenador/piernas-sin-material.<huella>.js — Jérôme, el entrenador: las coreografías de «piernas-sin-material» (50 ejercicios).
   Lo pide modulos/entrenador.js al abrir la ficha de uno de ellos (TG_ENTRENADOR.pedir); solo, no hace nada.
   <huella> son los 8 primeros caracteres del sha256 de este fichero: si cambia una coma, cambia el nombre, y cada
   motor pide los suyos. Recibe del motor lo que usa de él (N) y le devuelve las huellas de los pasos de sus fichas.

   NO EDITAR A MANO: lo hace tools/entrenador/construir.py con tools/entrenador/src/7h-piernas-sin-material.js. */
(function () {
  'use strict';
  var T = window.TG_ENTRENADOR;
  if (!T || typeof T._trozo !== 'function') return;
  T._trozo('piernas-sin-material', function (N) {
    var ABRE = N.ABRE, ALTO_MUN = N.ALTO_MUN, ANCHO = N.ANCHO, C = N.C, COREO = N.COREO, D = N.D, Director = N.Director, EN_SUELO = N.EN_SUELO,
        MATERIAL = N.MATERIAL, NS = N.NS, PIE = N.PIE, PIES_PUNTA = N.PIES_PUNTA, RAD = N.RAD, SUELTA = N.SUELTA, V = N.V, aLosLados = N.aLosLados,
        aUnBrazo = N.aUnBrazo, abre = N.abre, activo = N.activo, aplicar = N.aplicar, apoyada = N.apoyada, arco = N.arco, bajaSube = N.bajaSube,
        busca = N.busca, colgando = N.colgando, conPuno = N.conPuno, cruz = N.cruz, curva = N.curva, deTalon = N.deTalon, el = N.el,
        enSusMuslos = N.enSusMuslos, entre = N.entre, estirado = N.estirado, flexion = N.flexion, idaYVuelta = N.idaYVuelta, inclinado = N.inclinado,
        largo = N.largo, lejos = N.lejos, manoHacia = N.manoHacia, mas = N.mas, menos = N.menos, mezcla = N.mezcla, plano = N.plano, pon = N.pon,
        por = N.por, punto = N.punto, quieto = N.quieto, refleja = N.refleja, reflejo = N.reflejo, resolver = N.resolver, sobre = N.sobre,
        tablaAlta = N.tablaAlta, une = N.une, unidad = N.unidad;
  /* ───────────────────────── las coreografías: SIN MATERIAL, CUÁDRICEPS E ISQUIOTIBIALES (bloque 18) ─────────────────────────
     Las fichas de casa y de fuera que trabajan las piernas sin pedir nada (o un escalón, o una escalera): las carreras y sus
     ejercicios de técnica, las escaleras, las marchas, las sentadillas y los saltos. Las mismas reglas que en 70-coreografias.js:
     cada una sale de los pasos verificados de su ficha y no añade técnica que la ficha no diga. */
  (function () {
    var T2 = ['ti', 'td'], HY = D.hombroY;
    function lerp(a, b, u) { return a + (b - a) * u; }
    function suave01(u) { u = entre(u, 0, 1); return u * u * (3 - 2 * u); }

    /* ══════════════════════════════ CORRER ══════════════════════════════
       Corre sin moverse del sitio: la cámara va con él, y lo que pasa hacia atrás es el suelo (las marcas de la pista: 50-material.js).
       El pie que pisa va clavado a su camino, que es el del suelo: llega por delante de la cadera, pasa por debajo y se va por detrás a
       la velocidad a la que corre. Todo sale de unas cuentas (carrera): cuándo pisa cada pie y cuánto dura el apoyo, a qué velocidad
       pasa el suelo, cuánto se dobla la rodilla al caer, a medio apoyo y al despegar (de ahí sale la altura de la cadera, y en el
       vuelo sube y baja como lo que es: algo que cae), por dónde pasa el tobillo en el aire, y los brazos, al revés que las piernas. */
    var G_CM = 981;
    function largoPierna(k) { return Math.sqrt(D.muslo * D.muslo + D.pierna * D.pierna + 2 * D.muslo * D.pierna * Math.cos(k * RAD)); }
    /* el pie apoyado en su bola, con el talón levantado «g» grados: lo que la bola queda por delante del tobillo, y la altura del tobillo */
    function bolaZ(g) { return D.bola * Math.cos(g * RAD) - D.tobillo * Math.sin(g * RAD); }
    function tobY(g) { return D.bola * Math.sin(g * RAD) + D.tobillo * Math.cos(g * RAD); }
    /* lo más bajo de una zapatilla en el aire (sobre el suelo): el tobillo a «h», la punta mirando al suelo «g» grados y doblada «fx» por la bola */
    function bajoPie(h, g, fx) {
      var a = g * RAD, s = h - D.tobillo * Math.cos(a), bola = s - D.bola * Math.sin(a);
      return Math.min(s + D.talon * Math.sin(a), bola, bola - (D.punta - D.bola) * Math.sin((g - (fx || 0)) * RAD));
    }
    /* una curva por puntos [[w, a, b…], …] (w creciente), suave (Catmull-Rom), con la pendiente dicha en las dos puntas (por unidad de w) */
    function porPuntos(pts, w, m0, m1) {
      var n = pts.length, i = 0, d = pts[0].length - 1, r = [], j;
      while (i < n - 2 && w > pts[i + 1][0]) i++;
      var A = pts[i], B = pts[i + 1], h = B[0] - A[0], u = entre((w - A[0]) / h, 0, 1);
      var h00 = 2 * u * u * u - 3 * u * u + 1, h10 = u * u * u - 2 * u * u + u, h01 = -2 * u * u * u + 3 * u * u, h11 = u * u * u - u * u;
      for (j = 1; j <= d; j++) {
        var ma = i === 0 ? (m0 ? m0[j - 1] : (B[j] - A[j]) / h) : (B[j] - pts[i - 1][j]) / (B[0] - pts[i - 1][0]);
        var mb = i === n - 2 ? (m1 ? m1[j - 1] : (B[j] - A[j]) / h) : (pts[i + 2][j] - A[j]) / (pts[i + 2][0] - A[0]);
        r.push(h00 * A[j] + h10 * h * ma + h01 * B[j] + h11 * h * mb);
      }
      return r;
    }
    /* cómo corre: todo lo que se puede decir de una manera de correr, en números (los grados, en grados; lo demás, en cm y en segundos) */
    var TROTE = {
      v: 255, a: 17, b: 34, tf: 0.115, tcMax: 0.5, sep: 5, abre: 4,   /* a cuánto pasa el suelo; a cuánto de la cadera cae el tobillo, por delante, y a cuánto queda la bola del pie, por detrás, al despegar; lo que dura el vuelo (negativo: lo que se pisa con los dos pies, andando); el apoyo más largo; los pies, a cada lado; y lo que apuntan hacia fuera */
      kL: 16, kM: 40, kO: 16, pm: 0.42,                           /* la rodilla al caer, a medio apoyo y al despegar */
      thL: 5, thM: 0, thO: 56, p1: 0.2, p2: 0.5,                  /* el talón: al caer, apoyado y al despegar; y hasta cuándo baja y desde cuándo sube */
      w1: 0.16, e1: 6, r1: 15, w2: 0.38, zh: -34, yh: 43, w3: 0.6, zm: 1, ym: 35, w4: 0.84, zf: 11, yf: 13,   /* el tobillo, en el aire */
      psi1: 70, psiH: 62, psiM: 24, psiPre: -3, vy0: 60, vy1: -45, garra: 0,   /* la punta del pie (cuánto mira al suelo) y a qué velocidad sube y baja en las dos puntas del vuelo */
      lean: 6, colF: 2, cabG: 5, grav: 1,
      aF: 27, aB: -37, cF: 98, cB: 78, abd: 11, gam: 22, fase: 0.03, prono: 0,     /* el brazo: delante, atrás; el codo; lo que se abre; lo que el antebrazo va hacia dentro */
      yawP: 4, yawS: 6, sway: 1.2, rum: 0, zp: 0, baja: 0, homS: 0, homA: 0, puno: 0
    };
    function estilo(base, cambios) { var r = {}, k; for (k in base) r[k] = base[k]; for (k in (cambios || {})) r[k] = cambios[k]; return r; }
    /* el ritmo: cómo se corre en cada instante (claves: [[t, estilo], …]; entre dos, todo va en línea recta) y lo que se lleva corrido */
    function ritmo(claves) {
      function est(t) {
        var i = 0, n = claves.length, r = {}, k;
        if (t <= claves[0][0]) return claves[0][1];
        if (t >= claves[n - 1][0]) return claves[n - 1][1];
        while (t > claves[i + 1][0]) i++;
        var A = claves[i][1], B = claves[i + 1][1], u = (t - claves[i][0]) / (claves[i + 1][0] - claves[i][0]);
        for (k in A) r[k] = A[k] + (B[k] - A[k]) * u;
        return r;
      }
      /* lo que lleva corrido en el instante t (cm): la velocidad va en línea recta de una clave a la siguiente */
      function av(t) {
        var s = 0, i, n = claves.length, ta, tb, va, vb;
        if (t <= claves[0][0]) return claves[0][1].v * (t - claves[0][0]);
        for (i = 0; i < n - 1; i++) {
          ta = claves[i][0]; tb = claves[i + 1][0]; va = claves[i][1].v; vb = claves[i + 1][1].v;
          if (t >= tb) s += (va + vb) / 2 * (tb - ta);
          else { var u = (t - ta) / (tb - ta); return s + (va + lerp(va, vb, u)) / 2 * (t - ta); }
        }
        return s + claves[n - 1][1].v * (t - claves[n - 1][0]);
      }
      /* lo que dura el apoyo del paso que pisa en t: hasta que el suelo ha pasado lo que hay de donde cae la bola del pie a donde despega */
      function apoyoDe(t) {
        var e = est(t), d = Math.abs(e.a + bolaZ(e.thL) + e.b), tc = 0.03, s0 = av(t);
        while (tc < e.tcMax && Math.abs(av(t + tc) - s0) < d) tc += 0.004;
        return Math.min(tc, e.tcMax);
      }
      /* los pasos, uno tras otro, desde que pisa «lado» en t0 hasta pasar de t1 (n: si se dice, justo n pasos). Devuelve la lista y, en
         «sig», cuándo pisaría el siguiente */
      function pasos(t0, t1, lado, n) {
        var r = [], t = t0, tc;
        while (n ? r.length < n : t < t1 - 1e-6) { tc = apoyoDe(t); r.push({ lado: lado, t: t, tc: tc }); t += tc + est(t + tc).tf; lado = lado === 'i' ? 'd' : 'i'; }
        r.sig = t; r.lado = lado;
        return r;
      }
      return { est: est, av: av, pasos: pasos, apoyoDe: apoyoDe, claves: claves };
    }
    /* plan: { ritmo (de ritmo(claves)), pasos: [{ lado, t, … }, …], t0, t1, pre, dt, ciclo, en: [instantes que tienen que ser postura] }
       Un paso: { lado, t (cuándo pisa), tc (lo que dura el apoyo), a (a cuánto de la cadera cae el tobillo, por delante), x (y a
       cuánto del centro, hacia su lado) }: lo que falte sale del estilo de ese instante. Y además:
       · th: [al caer, apoyado, al despegar] y k: [al caer, a medio apoyo, al despegar], si ese paso no es como los del estilo;
       · desde: -Infinity, el pie que ya estaba plantado antes de empezar: pos: [x, z] (dónde cae su tobillo en t0), rum (hacia dónde
         apunta) y g0 (cuánto tiene levantado el talón); «t» es entonces cuándo empieza a despegar y «tc» lo que tarda;
       · hasta: Infinity, el pie que ya no se levanta (se queda plantado al acabar).
       El estilo lleva también «rum» (hacia dónde mira el cuerpo, en grados: 0, hacia +Z) y «v» es la velocidad a lo largo de la pista
       (hacia +Z): corriendo de espaldas, o de frente hacia −Z, es negativa.
       Devuelve { P (las posturas), sec ([[postura, segundos, 'lineal', lo clavado], …]: de la primera a la última), ini, fin,
       av: { postura: [cm, segundo] }, huellas, ciclo } */
    function carrera(plan) {
      var OR = plan.origen || [0, 0], pre = plan.pre || 'c', dtMax = plan.dt || 0.05, EPS = 1e-6, PEND = plan.cuesta || 0, TANC = Math.tan(PEND * RAD);
      /* el suelo, a la altura de z (la cuesta baja hacia delante); y lo que la cuesta inclina el pie que apunta hacia «g» */
      function ySuelo(z) { return PEND ? (plan.alto || 0) - TANC * z : 0; }
      function pend(g) { return PEND * Math.cos(g * RAD); }
      var est = plan.ritmo.est, av = plan.ritmo.av;
      /* del marco de quien corre (x, hacia su izquierda; z, hacia delante) al de la pista, mirando hacia «g» grados */
      function gira(g, x, z) { var c = Math.cos(g * RAD), s = Math.sin(g * RAD); return [x * c + z * s, -x * s + z * c]; }
      function vec(g, v) { var q = gira(g, v[0], v[2]); return [q[0], v[1], q[1]]; }
      var pasos = plan.pasos.map(function (q) {
        var e = est(q.t), r = { lado: q.lado, t: q.t, e: e, sg: q.lado === 'i' ? 1 : -1, sinFase: q.sinFase };
        r.tc = q.tc == null ? e.tc : q.tc; r.u = r.t + r.tc; r.eu = est(r.u);
        r.desde = q.desde == null ? r.t : q.desde; r.hasta = q.hasta == null ? r.u : q.hasta;
        r.th = q.th || [e.thL, e.thM, r.eu.thO]; r.k = q.k || [e.kL, e.kM, r.eu.kO];
        if (q.pos) { r.rum = q.rum || 0; r.g0 = q.g0 || 0; r.th = q.th || [r.g0, r.g0, r.eu.thO]; }
        else { r.rum = q.rum == null ? e.rum : q.rum; r.a = q.a == null ? e.a : q.a; r.x = q.x == null ? r.sg * e.sep : q.x; }
        r.ang = r.rum + r.sg * e.abre; r.abre = e.abre;
        /* la bola del pie, en la pista: ahí se queda mientras pisa */
        /* (a cuánto cae se dice en el marco del cuerpo, que al pisar puede no mirar hacia donde apunta el pie: girando) */
        var d = q.pos ? gira(r.ang, 0, bolaZ(r.g0)) : gira(r.ang, 0, bolaZ(r.th[0])), o = q.pos ? q.pos : gira(e.rum, r.x, r.a);
        r.B = [o[0] + d[0], o[1] + d[1] + av(q.pos ? plan.t0 : r.t)];
        /* queda: [x, z], dónde tiene que acabar ese pie (el que ya no se levanta) cuando todo se pare; de ahí sale a cuánto cae */
        if (q.queda) { o = gira(r.ang, 0, D.bola); r.B = [q.queda[0] + o[0], q.queda[1] + o[1] + av(plan.t1)]; o = gira(-e.rum, r.B[0] - d[0], r.B[1] - d[1] - av(r.t)); r.x = o[0]; r.a = o[1]; }
        return r;
      });
      var de = { i: pasos.filter(function (q) { return q.lado === 'i'; }), d: pasos.filter(function (q) { return q.lado === 'd'; }) };
      function pisa(q, t) { return q.desde - EPS <= t && t <= q.hasta + EPS; }
      /* el apoyo: cuánto lleva (0 a 1), el talón, dónde está la bola y dónde el tobillo (en el suelo que pasa), y lo que mide la pierna */
      function apoyo(q, t) {
        var p = entre((t - q.t) / q.tc, 0, 1), e = q.e, g, k;
        if (p < e.p1) g = lerp(q.th[0], q.th[1], suave01(p / e.p1)); else if (p < e.p2) g = q.th[1]; else g = lerp(q.th[1], q.th[2], Math.pow((p - e.p2) / (1 - e.p2), 1.5));
        k = p < e.pm ? lerp(q.k[0], q.k[1], Math.sin(Math.PI / 2 * p / e.pm)) : lerp(q.k[1], q.k[2], 1 - Math.cos(Math.PI / 2 * (p - e.pm) / (1 - e.pm)));
        var b = [q.B[0], q.B[1] - av(t)], gt = g + pend(q.ang), d = gira(q.ang, 0, bolaZ(gt));
        return { p: p, g: gt, b: b, yb: ySuelo(b[1]), tob: [b[0] - d[0], ySuelo(b[1]) + tobY(gt), b[1] - d[1]], L: largoPierna(k) };
      }
      function cadera(q, t) { var c = gira(est(t).rum, q.sg * D.caderaX, 0); return c; }
      function alturaCon(q, t, L) { var s = apoyo(q, t), c = cadera(q, t), dx = s.tob[0] - c[0], dz = s.tob[2] - c[1], l = L || s.L; return s.tob[1] + Math.sqrt(Math.max(1, l * l - dx * dx - dz * dz)); }
      /* la cadera: sobre la pierna que pisa, a lo que da de sí; con los dos pies en el suelo, de la una a la otra (y nunca más alta de
         lo que da una pierna estirada); y en el aire, de la altura a la que despegó a la altura a la que cae, como lo que cae */
      function altura(t) {
        var act = pasos.filter(function (q) { return pisa(q, t); }), i, TOPE = D.muslo + D.pierna - 0.5;
        if (act.length === 1) return alturaCon(act[0], t);
        if (act.length > 1) {
          var a = act[0], b = act[1]; if (a.t > b.t) { a = act[1]; b = act[0]; }
          var w = b.desde === -Infinity ? 0.5 : suave01((t - b.t) / Math.max(0.02, Math.min(a.hasta, b.t + b.tc) - b.t));
          if (a.hasta === Infinity && b.hasta === Infinity) w = Math.max(w, 0.5);
          return Math.min(lerp(alturaCon(a, t), alturaCon(b, t), w), alturaCon(a, t, TOPE), alturaCon(b, t, TOPE));
        }
        var qa = null, qb = null;
        for (i = 0; i < pasos.length; i++) { if (pasos[i].hasta < t) { if (!qa || pasos[i].hasta > qa.hasta) qa = pasos[i]; } else if (pasos[i].desde > t && (!qb || pasos[i].desde < qb.desde)) qb = pasos[i]; }
        if (!qa) return alturaCon(qb, qb.t); if (!qb) return alturaCon(qa, qa.u);
        var H0 = alturaCon(qa, qa.u), H1 = alturaCon(qb, qb.t), u = (t - qa.u) / (qb.t - qa.u);
        return lerp(H0, H1, u) + 0.5 * G_CM * est(t).grav * (t - qa.u) * (qb.t - t);
      }
      /* una pierna en el instante t: lo que hay que decir de ella en la postura */
      function pierna(lado, t, R, rum) {
        var L = de[lado], i, q = null, qa = null, qb = null, sg = lado === 'i' ? 1 : -1;
        for (i = 0; i < L.length; i++) {
          if (pisa(L[i], t)) q = L[i];
          if (L[i].hasta < t - EPS) qa = L[i];
          if (L[i].desde > t + EPS && !qb) qb = L[i];
        }
        if (q) {
          var s = apoyo(q, t), d = gira(q.ang, 0, D.bola);
          R['p' + lado] = { suelo: [s.b[0] - d[0], s.b[1] - d[1]], talon: s.g, abre: q.abre, rumbo: q.rum, polo: vec(rum, [0.1 * sg, 0.2, 1]) };
          if (PEND) R['p' + lado].alto = s.yb;
          return s.tob;
        }
        /* en el aire, del apoyo que deja (qa) al que viene (qb): el camino se dice en el marco de quien corre, y gira con él */
        var T = qb.t - qa.u, w = (t - qa.u) / T, e = est((qa.u + qb.t) / 2), s0 = apoyo(qa, qa.u), o = gira(-est(qa.u).rum, s0.tob[0], s0.tob[2]);
        var z0 = o[1], y0 = s0.tob[1] - ySuelo(s0.tob[2]), z1 = qb.a, y1 = tobY(qb.th[0] + pend(qb.ang));
        var vb0 = gira(-est(qa.u).rum, 0, -est(qa.u).v)[1], vb1 = gira(-est(qb.t).rum, 0, -est(qb.t).v)[1] - e.garra;
        /* el pie que no sale de atrás (el primer paso desde parado) no va antes hacia atrás: sube y va derecho a donde pisa */
        var kd = suave01((z0 - e.zh) / 25), dz = z1 - z0;
        /* (lo que sube nada más despegar, no más de lo que da su velocidad al despegar: con un vuelo corto, de golpe, la rodilla daba un respingo) */
        var r1 = Math.min(e.r1, 1.7 * e.vy0 * T * e.w1);
        var c = porPuntos([[0, z0, y0], [e.w1, lerp(z0 - e.e1, z0 + dz * 0.05, kd), y0 + r1], [e.w2, lerp(e.zh, z0 + dz * 0.3, kd), e.yh], [e.w3, lerp(e.zm, z0 + dz * 0.65, kd), e.ym], [e.w4, z1 + e.zf * (1 - 0.5 * kd), y1 + e.yf], [1, z1, y1]], w, [vb0 * T, e.vy0 * T], [vb1 * T, e.vy1 * T]);
        var fx = qa.th[2] * Math.max(0, 1 - w / (1.7 * e.w1)), psg = porPuntos([[0, qa.th[2]], [e.w1, lerp(e.psi1, Math.min(e.psi1, qa.th[2] + 14), kd)], [e.w2, e.psiH], [e.w3, e.psiM], [e.w4, e.psiPre], [1, qb.th[0]]], w)[0], psi, n;
        /* y la punta (o el talón) no baja del suelo: el pie se inclina lo que su altura le deja */
        for (n = 0; n < 40 && bajoPie(c[1], psg, fx) < 0.7; n++) psg *= 0.9;
        psi = psg * RAD;
        var p = gira(rum, lerp(o[0], qb.x, suave01(w)), c[0]), gp = rum + sg * e.abre;
        psi += pend(gp) * RAD * suave01(Math.abs(2 * w - 1) * 2 - 1);
        R['p' + lado] = { a: [p[0], c[1] + ySuelo(p[1]), p[1]], polo: vec(rum, [0.1 * sg, 0.2, 1]) };
        /* la zapatilla, que al despegar va doblada por la bola, se endereza poco a poco: tiesa de golpe, la punta se hundiría en el suelo */
        R['t' + lado] = { punta: vec(gp, [0, -Math.sin(psi), Math.cos(psi)]), arriba: vec(gp, [0, Math.cos(psi), Math.sin(psi)]), flex: fx };
        return R['p' + lado].a;
      }
      /* la fase de la zancada: 0 cuando pisa el izquierdo, 0,5 cuando pisa el derecho (solo cuentan los pasos de verdad: antes del
         primero y después del último, como mucho medio paso) */
      var reales = pasos.filter(function (q) { return q.desde !== -Infinity && !q.sinFase; });
      function fase(t) {
        var i, k = -1, n = reales.length;
        for (i = 0; i < n; i++) if (reales[i].t <= t + EPS) k = i;
        var f0 = function (q) { return q.lado === 'i' ? 0 : 0.5; };
        if (k < 0) return f0(reales[0]) - 0.5 * entre((reales[0].t - t) / (n > 1 ? reales[1].t - reales[0].t : 0.4), 0, 1);
        if (k > n - 2) return f0(reales[k]) + 0.5 * entre((t - reales[k].t) / (n > 1 ? reales[k].t - reales[k - 1].t : 0.4), 0, 1);
        return f0(reales[k]) + 0.5 * (t - reales[k].t) / (reales[k + 1].t - reales[k].t);
      }
      function brazo(sg, al, c, e) {
        /* el antebrazo va hacia dentro solo cuando el brazo está delante (la mano, ante el pecho): al pasar junto a la cadera, por fuera */
        var a = al * RAD, b = e.abd * RAD, f = (al + c) * RAD, g = e.gam * entre((al - 6) / (Math.abs(e.aF - 6) + 0.01), 0, 1) * RAD;
        var u = [sg * Math.sin(b), -Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b)], fz = Math.sin(f), l = [-sg * fz * Math.sin(g), -Math.cos(f), fz * Math.cos(g)];
        return { a: [sg * D.hombroX + D.brazo * u[0] + D.antebrazo * l[0], HY + D.brazo * u[1] + D.antebrazo * l[1], D.brazo * u[2] + D.antebrazo * l[2]], en: 'torax', polo: u };
      }
      function postura(t) {
        var e = est(t), F = fase(t), DP = 2 * Math.PI, c2 = Math.cos(DP * F), rum = e.rum;
        var yaw = -e.yawP * c2, tw = (e.yawS + e.yawP) * c2, sw = gira(rum, e.sway * Math.cos(DP * (F - 0.08)), e.zp);
        /* la altura, algo alisada (la media de cinco instantes): con pasos muy seguidos, de un apoyo al siguiente daba un respingo */
        var R = { pel: [sw[0], (altura(t - 0.04) + 2 * altura(t - 0.02) + 3 * altura(t) + 2 * altura(t + 0.02) + altura(t + 0.04)) / 9 - e.baja, sw[1]], giro: [rum + yaw, e.lean, 0], col: [e.colF, 0, tw], cab: [e.cabG - e.lean * 0.7 - e.colF, -(yaw + tw) * 0.85, 0], hom: [e.homS, e.homA] };
        /* y la cadera, nunca más alta de lo que da de sí una pierna estirada, pise o vaya por el aire (el pie que va a pisar lejos la baja antes de pisar) */
        var TOPE = D.muslo + D.pierna - 0.5;
        [['i', 1], ['d', -1]].forEach(function (q) {
          var tb = pierna(q[0], t, R, rum), c = gira(rum, q[1] * D.caderaX, 0), dx = tb[0] - (R.pel[0] + c[0]), dz = tb[2] - (R.pel[2] + c[1]);
          R.pel[1] = Math.min(R.pel[1], tb[1] + Math.sqrt(Math.max(1, TOPE * TOPE - dx * dx - dz * dz)) - e.baja);
        });
        var am = (e.aF + e.aB) / 2, aa = (e.aF - e.aB) / 2, cm = (e.cF + e.cB) / 2, ca = (e.cF - e.cB) / 2;
        var ki = Math.cos(DP * (F - 0.5 - e.fase)), kd = Math.cos(DP * (F - e.fase));
        R.bi = brazo(1, am + aa * ki, cm + ca * ki, e); R.bd = brazo(-1, am + aa * kd, cm + ca * kd, e);
        R.m = { tipo: e.puno > 0.5 ? 'puno' : 'suelta', prono: e.prono };
        return R;
      }
      /* los instantes: donde pisa y donde despega cada pie, y entre medias, cada dtMax como mucho */
      var ts = [plan.t0, plan.t1].concat(plan.en || []), i, j;
      pasos.forEach(function (q) { [q.t, q.u].forEach(function (x) { if (x > plan.t0 + 0.012 && x < plan.t1 - 0.012) ts.push(x); }); });
      ts.sort(function (a, b) { return a - b; });
      var T = [ts[0]];
      for (i = 1; i < ts.length; i++) {
        if (ts[i] - T[T.length - 1] < 0.012 && i < ts.length - 1) continue;
        var a0 = T[T.length - 1], n = Math.ceil((ts[i] - a0) / dtMax - 1e-9);
        for (j = 1; j <= n; j++) T.push(a0 + (ts[i] - a0) * j / n);
      }
      var P = {}, sec = [], AV = {}, nom = function (k) { return plan.ciclo && k === T.length - 1 ? pre + '0' : pre + k; };
      for (i = 0; i < T.length; i++) {
        if (!(plan.ciclo && i === T.length - 1)) { P[nom(i)] = postura(T[i]); AV[nom(i)] = [av(T[i]) + OR[0], T[i] + OR[1]]; }
        if (i > 0) {
          var cl = [];
          ['i', 'd'].forEach(function (lado) { de[lado].forEach(function (q) { if (q.desde - EPS <= T[i - 1] && T[i] <= q.hasta + EPS) cl.push('t' + lado); }); });
          sec.push([nom(i), T[i] - T[i - 1], 'lineal', cl]);
        }
      }
      /* las huellas que deja: cuándo pisa, y dónde queda el centro de la zapatilla (en la pista, y a qué lado) */
      var hue = pasos.filter(function (q) { return q.desde !== -Infinity && q.t >= plan.t0 - EPS && q.t < plan.t1 - EPS; }).map(function (q) { var d = gira(q.ang, 0, 6); return [q.t + OR[1], q.B[1] - d[1] + OR[0], q.B[0] - d[0], q.ang]; });
      return { P: P, sec: sec, ini: pre + '0', fin: nom(T.length - 1), av: AV, huellas: hue, ciclo: [av(plan.t1) - av(plan.t0), plan.t1 - plan.t0], postura: postura, est: est, sigue: [av(plan.t1) + OR[0], plan.t1 + OR[1]], T: T, pasos: pasos };
    }
    /* deprisa (un sprint, como se puede enseñar: a 4,5 m/s, con la zancada de quien esprinta): el apoyo, corto y sobre la parte de
       delante del pie; el talón sube hasta el glúteo y la rodilla, alta; los brazos, amplios */
    var RAPIDO = estilo(TROTE, {
      v: 450, a: 13, b: 36.5, tf: 0.113, sep: 4, abre: 2, kL: 22, kM: 36, kO: 14, thL: 14, thM: 7, thO: 60, p1: 0.25, p2: 0.45,
      w1: 0.14, e1: 5, r1: 19, w2: 0.36, zh: -15, yh: 60, w3: 0.58, zm: 12, ym: 49, w4: 0.82, zf: 13, yf: 21,
      psi1: 74, psiH: 56, psiM: 12, psiPre: -8, vy0: 120, vy1: -80, lean: 10, cabG: 4,
      aF: 52, aB: -58, cF: 104, cB: 72, abd: 16, gam: 24, yawP: 6, yawS: 9, sway: 0.8, puno: 1
    });
    /* suave (un trote corto), vivo (rápido, sin llegar al sprint) y andando */
    function entreEstilos(A, B, u, extra) { var r = {}, k; for (k in A) r[k] = A[k] + (B[k] - A[k]) * u; for (k in (extra || {})) r[k] = extra[k]; return r; }
    var SUAVE = estilo(TROTE, { v: 215, a: 16, b: 32, tf: 0.105, kM: 38, zh: -32, yh: 39, aF: 24, aB: -32, lean: 5 });
    var VIVO = entreEstilos(TROTE, RAPIDO, 0.62, { puno: 0 });
    var ANDA = estilo(TROTE, {
      v: 88, a: 20, b: 21, tf: -0.11, tcMax: 0.9, sep: 8, abre: 6, kL: 6, kM: 9, kO: 22, pm: 0.45, thL: 0, thM: 0, thO: 42, p1: 0.1, p2: 0.55,
      w1: 0.2, e1: 3, r1: 4.5, w2: 0.42, zh: -17, yh: 15.5, w3: 0.62, zm: 3, ym: 13.5, w4: 0.86, zf: 4, yf: 3.5,
      psi1: 42, psiH: 28, psiM: 8, psiPre: -6, vy0: 20, vy1: -12, lean: 2, colF: 0, cabG: 2, grav: 0,
      aF: 17, aB: -14, cF: 22, cB: 12, abd: 7, gam: 5, yawP: 4, yawS: 4, sway: 1.6
    });
    /* (28-11-2026, bloque 19) andando, con los codos algo más doblados. Con el brazo casi estirado (de 12° a 22°), al acabar el braceo
       hacia atrás el codo se quedaba en 2° y la palma daba un giro de 22° a 27° en un cuadro, que el motor tenía que frenar: 66 veces
       en el fartlek, 42 en la carrera lanzada y 32 andando sobre obstáculos (y 190 en las aceleraciones en cuesta, al hacerlas). Lo
       llevan esos cuatro; los demás que andan no lo tenían y siguen como estaban */
    var ANDA_CODOS = estilo(ANDA, { cF: 34, cB: 24 });
    /* frenando: aún al trote, con el pie cayendo más por delante */
    var FRENA = estilo(SUAVE, { v: 180, a: 21, lean: 1, kL: 12, aF: 20, aB: -26 });
    /* de pie y quieto: los brazos, colgando */
    var QUIETO = estilo(ANDA, { v: 0, a: 0, b: 20, tf: 0, tcMax: 0.5, sep: 9, abre: 6, kL: 5, kM: 5, kO: 5, thL: 0, thO: 0, lean: 0, colF: 0, cabG: 0, aF: 3, aB: 3, cF: 12, cB: 12, abd: 7, gam: 0, yawP: 0, yawS: 0, sway: 0 });

    /* arrancando: muy inclinado, con la cadera baja; el pie cae bajo la cadera y empuja hasta muy atrás; el talón casi no sube */
    var ARRANCA = estilo(RAPIDO, {
      v: 210, a: 2, b: 42, tf: 0.03, lean: 40, colF: 4, cabG: 14, kL: 48, kM: 56, kO: 18, thL: 22, thM: 16,
      zh: -24, yh: 33, zm: 9, ym: 36, zf: 6, yf: 9, psiH: 50, aF: 60, aB: -68, yawP: 7, yawS: 10
    });
    /* en la salida de pie: un pie adelantado, las rodillas dobladas, el tronco inclinado y el brazo contrario delante */
    var EN_SALIDA = estilo(ARRANCA, { v: 0, lean: 34, cabG: 18, aF: 42, aB: -46, cF: 96, cB: 84, yawP: 0, yawS: 0, sway: 0 });
    function otro(k) { return k === 'i' ? 'd' : 'i'; }
    /* una carrera que sale de parado (los dos pies plantados) y, si se dice, acaba parado. o: { claves, pies: { i: { pos: [x, z], g0,
       k: [rodilla] }, d: … }, primero ('i' | 'd': el pie que sale antes), sale (cuándo empieza a despegar), rodar (lo que tarda en
       despegar: 0,16 s), vuelo (lo que tarda en caer su primer paso: 0,3 s), n (cuántos pasos de verdad), parar (los dos últimos pasos
       se quedan plantados), fin (cuánto dura todo) } */
    function tramo(o, extra) {
      var R = ritmo(o.claves), A = o.primero || 'd', B = otro(A), tA = o.sale == null ? 0.3 : o.sale, uA = tA + (o.rodar || 0.16), pb = o.pies[B], pa = o.pies[A], todos = [];
      /* si antes se coloca (atras: { t, a, th, k, x }): el pie A da un paso atrás en «t», se queda plantado y es el que sale en «sale» */
      if (o.atras) {
        todos.push({ lado: A, pos: pa.pos, g0: pa.g0, k: pa.k, th: pa.th, rum: pa.rum, desde: -Infinity, t: o.atras.t, tc: 0.16 });
        todos.push({ lado: A, t: o.atras.t + 0.16 + (o.atras.vuelo || 0.34), tc: uA - (o.atras.t + 0.16 + (o.atras.vuelo || 0.34)), a: o.atras.a, x: o.atras.x, th: o.atras.th, k: o.atras.k, sinFase: true });
      } else todos.push({ lado: A, pos: pa.pos, g0: pa.g0, k: pa.k, rum: pa.rum, desde: -Infinity, t: tA, tc: uA - tA });
      var t1 = uA + (o.vuelo || 0.3), reales = R.pasos(t1, 0, A, o.n), uB = t1;
      if (o.retoca) reales.forEach(function (q, i) { o.retoca(q, R.est(q.t), i, reales.length); });
      /* el otro pie despega cuando el suelo se lo ha llevado atrás lo que toca; como muy tarde, un momento antes de que le toque pisar */
      while (uB < reales[1].t - 0.2 && (o.sentido || 1) * (R.av(uB) - pb.pos[1]) < bolaZ(pb.g0 || 0) + Math.abs(R.est(uB).b)) uB += 0.004;
      var rb = Math.min(o.rodarB || 0.2, uB - 0.05);
      todos.push({ lado: B, pos: pb.pos, g0: pb.g0, k: pb.k, rum: pb.rum, desde: -Infinity, t: uB - rb, tc: rb });
      todos = todos.concat(reales);
      if (o.parar) { reales[reales.length - 1].hasta = Infinity; reales[reales.length - 2].hasta = Infinity; }
      var W = carrera(une({ ritmo: R, pasos: todos, t0: 0, t1: o.fin, pre: o.pre, origen: o.origen }, extra || {}));
      W.R = R; W.reales = reales;
      /* como repetición (sale de parado y acaba parado en el mismo sitio y de la misma manera): su pista, que se repite con la vuelta */
      W.pista = function (q) {
        var L = W.sigue[0], partes = Math.max(1, Math.round(L / 700));
        return ['pista', une({ av: W.av, ciclo: [L, o.fin], huellas: W.huellas, periodo: L / partes, marcas: Math.round(L / partes / 34) }, q || {})];
      };
      return W;
    }

    /* por un sendero: la zancada, corta, y la mirada, más lejos */
    var SENDERO = estilo(TROTE, { v: 205, a: 12, b: 27, tf: 0.1, kL: 20, kM: 40, lean: 5, cabG: 1, zh: -28, yh: 37, aF: 24, aB: -32 });
    /* la marcha en el sitio: no avanza; el pie sube y baja donde estaba, y el peso pasa de un pie al otro */
    var MARCHA = estilo(ANDA, {
      v: 0, a: 0, b: 20, tf: -0.05, tcMax: 0.62, sep: 9, abre: 6, kL: 5, kM: 5, kO: 8, thO: 30, p2: 0.72,
      w1: 0.2, e1: 0, r1: 9, w2: 0.42, zh: 6, yh: 26, w3: 0.6, zm: 10, ym: 31, w4: 0.82, zf: 4, yf: 14, psi1: 40, psiH: 34, psiM: 22, psiPre: 4, vy0: 40, vy1: -40,
      lean: 0, cabG: 0, aF: 16, aB: -12, cF: 26, cB: 14, yawP: 0, yawS: 2, sway: 3.2
    });
    /* el skipping B: la rodilla, alta, con la punta del pie hacia arriba; desde arriba la pierna se estira un poco hacia delante y baja de un zarpazo, a pisar bajo la cadera */
    var SKIP_B = estilo(RAPIDO, {
      v: 120, a: 5, b: 13, tf: 0.1, tcMax: 0.3, kL: 14, kM: 26, kO: 10, thL: 16, thM: 10, thO: 50,
      w1: 0.14, e1: 2, r1: 12, w2: 0.34, zh: 2, yh: 40, w3: 0.52, zm: 20, ym: 52, w4: 0.76, zf: 35, yf: 28, psi1: 55, psiH: 20, psiM: -12, psiPre: -14, vy0: 110, vy1: -120, garra: 220,
      lean: 3, cabG: 2, aF: 40, aB: -45, cF: 100, cB: 78, puno: 0
    });
    /* la marcha B: andando, la rodilla sube por encima de la cintura; desde arriba la pierna se estira hacia delante y baja de un zarpazo, a pisar bajo la cadera */
    var MARCHA_B = estilo(ANDA, {
      v: 34, a: 6, b: 16, tf: -0.1, tcMax: 1.3, kL: 6, kM: 6, kO: 14, thO: 34, p2: 0.7,
      w1: 0.14, e1: 1, r1: 10, w2: 0.36, zh: 8, yh: 40, w3: 0.54, zm: 36, ym: 62, w4: 0.76, zf: 62, yf: 45, psi1: 50, psiH: 22, psiM: -8, psiPre: -10, vy0: 60, vy1: -90, garra: 160,
      lean: 0, cabG: 0, aF: 28, aB: -30, cF: 96, cB: 80, abd: 11, gam: 20, sway: 2.4
    });
    /* corriendo en el sitio, con pasos rápidos: el pie sube y baja donde estaba, sobre su parte de delante */
    var EN_SITIO = estilo(TROTE, {
      v: 0, a: 0, b: 20, tf: 0.07, tcMax: 0.15, sep: 10, kL: 16, kM: 25, kO: 23, thL: 16, thM: 12, thO: 30,
      w1: 0.24, e1: 0, r1: 5, w2: 0.42, zh: -2, yh: 20, w3: 0.6, zm: 2, ym: 22, w4: 0.82, zf: 1, yf: 9, psi1: 46, psiH: 40, psiM: 30, psiPre: 18, vy0: 70, vy1: -70,
      lean: 3, aF: 22, aB: -28, sway: 0.6, yawP: 2, yawS: 3
    });
    /* de espaldas: algo echado hacia atrás; el pie se alarga hacia atrás, cae sobre su parte de delante y despega por delante de la cadera */
    var ATRAS = estilo(TROTE, {
      v: -190, a: -24, b: -13, tf: 0.09, sep: 7, kL: 30, kM: 38, kO: 16, thL: 30, thM: 12, thO: 8, p1: 0.4, p2: 0.6,
      w1: 0.18, e1: 2, r1: 8, w2: 0.4, zh: 4, yh: 24, w3: 0.62, zm: -12, ym: 26, w4: 0.84, zf: -5, yf: 11, psi1: 26, psiH: 40, psiM: 46, psiPre: 40, vy0: 70, vy1: -60,
      lean: -5, colF: 0, cabG: -2, aF: 22, aB: -30
    });
    /* agachado: la cadera baja y el tronco inclinado; pasos cortos, y los brazos casi quietos por delante, como si llevara algo en las manos */
    var AGACHADO = estilo(TROTE, {
      v: 230, a: 14, b: 24, tf: 0.05, kL: 60, kM: 76, kO: 50, thL: 8, thM: 2, thO: 50, lean: 40, colF: 12, cabG: 26, baja: 3,
      zh: -26, yh: 30, zm: 4, ym: 28, zf: 9, yf: 10, aF: 40, aB: 30, cF: 96, cB: 92, abd: 10, gam: 38, yawP: 3, yawS: 3
    });
    /* una carrera que se repite: «zancadas» ciclos seguidos a ritmo fijo (el dibujo del suelo se repite con la vuelta: con una sola
       zancada pasarían siempre las mismas dos piedras), o un cuento con cambios de ritmo (claves, desde t = 0: acaba como empieza, en el
       mismo estilo y ya asentado). Pisa el izquierdo en t = 0 y otra vez al cerrar la vuelta; los pasos de antes y de después son los
       del estilo del principio. Devuelve lo de carrera() y «pista(o)», el material, con sus huellas y sus piedras */
    function vuelta(claves, extra) {
      extra = extra || {};
      var e0 = claves[0][1], n = claves.length, fin = claves[n - 1][0], R = ritmo(claves.concat([[fin + 99, claves[n - 1][1]]]));
      var p = n === 1 ? R.pasos(0, 0, 'i', 2 * (extra.zancadas || 6)) : R.pasos(0, fin, 'i');
      if (p.length % 2) p = R.pasos(0, 0, 'i', p.length + 1);
      if (extra.retoca) p.forEach(function (q) { extra.retoca(q, R.est(q.t)); });
      var T = p.sig, tc0 = R.apoyoDe(-9), ts0 = tc0 + e0.tf, todos = p.slice(), k;
      for (k = 1; k <= 3; k++) { todos.unshift({ lado: k % 2 ? 'd' : 'i', t: -k * ts0, tc: tc0 }); todos.push({ lado: k % 2 ? 'i' : 'd', t: T + (k - 1) * ts0, tc: tc0 }); }
      var R2 = ritmo(claves.length === 1 ? claves : claves.slice(0, n - 1).concat([[Math.max(fin, T), claves[n - 1][1]]]));
      var W = carrera(une({ ritmo: R2, pasos: todos, t0: 0, t1: T, ciclo: true }, extra));
      W.R = R2; W.T = T;
      W.pista = function (o) {
        var L = W.ciclo[0], partes = Math.max(1, Math.round(Math.abs(L) / 700));
        return ['pista', une({ av: W.av, ciclo: W.ciclo, huellas: W.huellas, periodo: Math.abs(L) / partes, marcas: Math.round(Math.abs(L) / partes / 34) }, o || {})];
      };
      return W;
    }

    /* la carrera continua, con buena técnica: corre con la cabeza erguida y en línea con los hombros, mirando un poco hacia abajo y
       adelante; los brazos, doblados a unos 90 grados, sin cruzarlos por delante del pecho, y las manos relajadas; el tronco,
       ligeramente inclinado hacia delante, sin encorvarse, con el pecho alto; y sin alargar la zancada: el pie se apoya bajo la cadera o
       un poco por delante, entre el arco y la parte delantera */
    COREO['carrera-continua-buena-tecnica'] = (function () {
      var W = vuelta([[0, TROTE]]);
      return {
        vista: [[-78, 9], [-24, 12]], clavos: [], zoom: 0.82, sinCuenta: true, posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista()],
        pasos: ['rep', 'rep', 'rep', 'rep']
      };
    })();

    /* el sprint largo, manteniendo el ritmo: alcanza una velocidad alta y trata de mantenerla, conservando el ritmo de zancada (sin
       querer acelerar la frecuencia cuando nota que pierde fuerza). Lo tercero es un consejo: las señales de fatiga */
    COREO['sprint-largo'] = (function () {
      var W = vuelta([[0, RAPIDO]], { zancadas: 5 });
      return {
        vista: [[-78, 9], [-24, 12]], clavos: [], zoom: 0.8, sinCuenta: true, posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista()],
        pasos: ['rep', 'rep', 'nota']
      };
    })();

    /* la carrera cuesta abajo: al bajar, el tronco erguido, con el pecho sobre las rodillas, sin echarse hacia atrás; pasos cortos y
       rápidos, apoyando suave la mitad del pie, con las rodillas algo flexionadas, como amortiguadores; y el abdomen activo y los
       omóplatos juntos */
    COREO['carrera-cuesta-abajo'] = (function () {
      var E = estilo(TROTE, { v: 290, a: 13, b: 30, tf: 0.105, kL: 24, kM: 46, kO: 22, thL: 3, thO: 46, lean: 1, colF: 0, cabG: 7, homA: -2, zh: -28, yh: 38, ym: 32, zf: 8, yf: 11, aF: 22, aB: -30, grav: 0.7 });
      var W = vuelta([[0, E]], { cuesta: 9, alto: 30 });
      return {
        vista: [[-78, 9], [-30, 13]], clavos: [], zoom: 0.8, sinCuenta: true, posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista({ cuesta: 9, alto: 30 })],
        pasos: ['rep', 'rep', 'rep']
      };
    })();

    /* ── cuesta arriba (bloque 19) ── La misma cuenta con la cuesta al revés (negativa: sube hacia delante). La rampa se dibuja entera, así
       que su pie queda detrás de él, fuera del cuadro: «alto» (lo que mide bajo su cadera) da para eso */
    function cuestaArriba(g, alto) { var t = Math.tan(g * RAD); return { cuesta: -g, alto: alto, rampa: [-(alto - 0.6) / t, 250] }; }

    /* la carrera cuesta arriba: al subir se inclina desde los tobillos y no desde la cintura (el pie cae bajo la cadera y empuja hasta
       muy atrás: el cuerpo entero va echado hacia delante, con la espalda recta); acorta los pasos sin perder cadencia y sube las
       rodillas un poco más que en llano; y bracea algo más de lo normal, de delante atrás y sin cruzar los brazos, con el tronco erguido y
       la mirada al frente */
    COREO['carrera-cuesta-arriba'] = (function () {
      var E = estilo(TROTE, { v: 196, a: 10, b: 30, tf: 0.05, kL: 54, kM: 54, kO: 20, grav: 0.5, thL: 12, thM: 5, thO: 58, lean: 10, colF: 0, cabG: 4, zh: -28, yh: 40, zm: 8, ym: 43, zf: 12, yf: 17, aF: 38, aB: -46, cF: 96, cB: 80, gam: 10, abd: 10 });
      var C = cuestaArriba(8, 34), W = vuelta([[0, E]], C);
      return {
        vista: [[-78, 9], [-30, 13]], clavos: [], zoom: 0.8, sinCuenta: true, posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista(C)],
        pasos: ['rep', 'rep', 'rep']
      };
    })();

    /* las aceleraciones en cuesta suave: en una cuesta de pendiente suave hace aceleraciones cortas cuesta arriba; se inclina desde los
       tobillos y acorta los pasos, sin alargar la zancada por delante del cuerpo; y recupera bien entre una aceleración y la siguiente
       (andando) para que cada una salga limpia. La repetición son dos aceleraciones y la recuperación; cada parte dura lo que su texto */
    COREO['aceleraciones-en-cuesta'] = (function () {
      var ANDA_C = estilo(ANDA, { v: 76, a: 12, b: 24, kL: 38, kM: 30, kO: 20, pm: 0.5, lean: 5, cabG: 4, aF: 15, aB: -12, cF: 34, cB: 24 });
      var VIVO_C = estilo(RAPIDO, { v: 330, a: 9, b: 35, tf: 0.07, kL: 44, kM: 46, kO: 14, thL: 14, lean: 14, colF: 0, cabG: 6, zh: -20, yh: 52, zm: 11, ym: 47, aF: 50, aB: -56, grav: 0.5, puno: 0 });
      var SALE_C = estilo(VIVO_C, { v: 190, a: 4, b: 38, tf: 0.04, lean: 24, cabG: 10, kL: 50, kM: 54, zh: -22, yh: 38, ym: 40 });
      var FRENA_C = estilo(SUAVE, { v: 170, a: 14, tf: 0.03, lean: 4, kL: 30, kM: 36, kO: 20, aF: 20, aB: -26, grav: 0.5 });
      var C = cuestaArriba(5, 28);
      var W = vuelta([[0, ANDA_C], [0.9, ANDA_C], [1.7, SALE_C], [2.7, VIVO_C], [5.0, VIVO_C], [5.8, FRENA_C], [6.5, ANDA_C], [7.6, ANDA_C], [8.4, SALE_C], [9.4, VIVO_C], [12.3, VIVO_C], [13.1, FRENA_C], [13.9, ANDA_C], [20.6, ANDA_C]], C);
      return {
        vista: [[-78, 9], [-30, 13]], clavos: [], zoom: 0.8, posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista(C)],
        pasos: [{ rep: 0 }, { rep: 6.5 }, { rep: 13.9 }]
      };
    })();

    /* las rodillas altas al trote: trota con pasos cortos y rápidos subiendo las rodillas por encima de la cintura; con la rodilla
       arriba, lleva también el talón y la punta del pie hacia arriba; y mueve los brazos desde el hombro, con los codos fijos en ángulo
       recto, avanzando despacio a lo largo de un tramo corto */
    var RODILLAS = estilo(SKIP_B, {
      v: 62, a: 3, b: 9, tf: 0.085, tcMax: 0.24, kL: 14, kM: 22, kO: 9, thL: 18, thM: 12, thO: 46,
      w1: 0.14, e1: 0, r1: 14, w2: 0.32, zh: 7, yh: 42, w3: 0.52, zm: 23, ym: 68, w4: 0.78, zf: 9, yf: 30, psi1: 50, psiH: 12, psiM: -14, psiPre: -6, vy0: 130, vy1: -130, garra: 0,
      lean: 1, colF: 0, cabG: 1, aF: 44, aB: -40, cF: 90, cB: 90, abd: 8, gam: 6, yawP: 2, yawS: 3, sway: 0.8, puno: 0
    });
    COREO['rodillas-altas-trote'] = (function () {
      var W = vuelta([[0, RODILLAS]], { zancadas: 6 });
      return { vista: [[-74, 9], [-26, 12]], clavos: [], zoom: 0.84, sinCuenta: true, rastro: 'rodillas', posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista()], pasos: ['rep', 'rep', 'rep'] };
    })();

    /* caminar cuesta arriba a paso potente: en las cuestas empinadas cambia la carrera por una marcha rápida y potente, con pasos más
       cortos y rápidos; se inclina un poco desde los tobillos, no desde la cintura, y empuja cada paso con los glúteos; y, si la pendiente
       es muy fuerte, puede apoyar las manos en la parte baja de los muslos para ayudarse. La repetición es la historia entera (sube
       corriendo, pasa a la marcha, y al final apoya las manos), y cada parte dura lo que su texto.
       Con las manos en los muslos el tronco se echa mucho más adelante: de pie derecho, el brazo de Jérôme no llega a la parte baja del
       muslo. Cada mano va en su muslo, por delante y a 24 cm de la cadera, mientras llega (con el muslo adelantado, que es cuando empuja);
       con la pierna ya atrás el brazo se estira del todo y la mano resbala muslo arriba hasta donde alcanza */
    /* cada postura de una vuelta, con su instante: f(nombre, segundo) */
    function cadaPostura(W, f) { var t = 0; f(W.ini, 0); W.sec.forEach(function (q, i) { t += q[1]; if (i < W.sec.length - 1) f(q[0], t); }); }
    function manosEnMuslos(W, t0, t1, dt) {
      var LB = D.brazo + D.antebrazo - 0.6;
      cadaPostura(W, function (n, t) {
        var Q = W.P[n], w = suave01((t - t0) / dt) * suave01((t1 - t) / dt);
        if (w <= 0) return;
        var E = resolver(Q), c = {};
        ['i', 'd'].forEach(function (k) {
          var L = E[k], sg = k === 'i' ? 1 : -1;
          var en = function (s_) { return mas(L.cad, mas(por(L.qu, s_), mas(por(L.frenteMuslo, 11.6), [sg * 1.5, 0, 0]))); };
          var s_ = 24, alc = function (x) { return largo(menos(en(x), L.hom)); };
          if (alc(s_) > LB) s_ = alc(6) > LB ? 6 : busca(alc, LB, 6, 24);
          var q = en(s_), d = menos(q, L.hom), l = largo(d);
          if (l > LB) q = mas(L.hom, por(d, LB / l));
          var A = mezcla(L.mun, q, w), polo = unidad(mezcla(unidad(menos(L.cod, L.hom)), [0.5 * sg, -0.2, -1], w));
          c['b' + k] = { a: A, polo: polo };
        });
        var R = sobre(Q, c), m = {};
        ['i', 'd'].forEach(function (k) {
          var L = E[k], sg = k === 'i' ? 1 : -1, h = manoHacia(R, k, mas(mas(por(L.qu, 0.95), por(L.frenteMuslo, -0.18)), [-0.2 * sg, 0, 0]), mas(mas(por(L.frenteMuslo, -0.96), por(L.qu, -0.18)), [0.25 * sg, 0, 0]), 'plana', 0);
          m['m' + k] = { tipo: w > 0.5 ? 'plana' : 'suelta', prono: h.prono * w, mun: h.mun * w, lat: h.lat * w };
        });
        W.P[n] = sobre(R, m);
      });
      return W;
    }
    COREO['caminar-cuesta-arriba-paso-potente'] = (function () {
      var CORRE = estilo(TROTE, { v: 150, a: 9, b: 28, tf: 0.045, kL: 56, kM: 56, kO: 20, thL: 14, thM: 6, thO: 56, lean: 13, colF: 0, cabG: 5, zh: -24, yh: 38, zm: 9, ym: 44, zf: 11, yf: 18, aF: 36, aB: -42, gam: 10, abd: 10, grav: 0.5 });
      var POTENTE = estilo(ANDA, { v: 104, a: 15, b: 25, tf: -0.07, tcMax: 0.9, kL: 54, kM: 40, kO: 16, pm: 0.5, thO: 46, lean: 13, colF: 0, cabG: 6, zh: -15, yh: 20, zm: 6, ym: 22, zf: 5, yf: 9, aF: 34, aB: -28, cF: 58, cB: 34, abd: 9, gam: 8, sway: 1.8 });
      var FRENO = estilo(CORRE, { v: 128, tf: 0.0, aF: 30, aB: -34 });
      var MANOS = estilo(POTENTE, { v: 92, lean: 44, colF: 8, cabG: 24, kL: 58, aF: 20, aB: -6, cF: 30, cB: 20 });
      var C = cuestaArriba(13, 52);
      var W = vuelta([[0, CORRE], [2.3, CORRE], [2.9, FRENO], [3.5, POTENTE], [15.3, POTENTE], [16.2, MANOS], [21.7, MANOS], [22.4, POTENTE], [23.2, CORRE]], C);
      manosEnMuslos(W, 15.7, 22.2, 0.6);
      return {
        vista: [[-78, 9], [-30, 13]], clavos: [], zoom: 0.78, posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista(C)],
        pasos: [{ rep: 0 }, { rep: 8.2 }, { rep: 15.6 }]
      };
    })();

    /* el skipping con la rodilla hacia fuera: hace un skipping normal llevando la rodilla al frente a lo largo de un tramo corto; vuelve
       al inicio y repite, esta vez llevando la rodilla hacia fuera, de lado, abriendo la cadera. La repetición son las dos pasadas
       seguidas (cada una dura lo que su texto): en la segunda, la pierna que va por el aire abre la rodilla hacia su lado tanto más
       cuanto más sube (rodillaFuera: el tobillo se aparta, la rodilla apunta al lado y el pie gira con ella) */
    function rodillaFuera(W, peso) {
      cadaPostura(W, function (n, t) {
        var Q = W.P[n], w = peso(t), c = {};
        if (w <= 0) return;
        ['i', 'd'].forEach(function (k) {
          var p = Q['p' + k], pie = Q['t' + k], sg = k === 'i' ? 1 : -1;
          if (!p || !p.a || !pie) return;
          var q = w * suave01((p.a[1] - 12) / 38), g = sg * 58 * q * RAD, cs = Math.cos(g), sn = Math.sin(g);
          var gy = function (v) { return [v[0] * cs + v[2] * sn, v[1], -v[0] * sn + v[2] * cs]; };
          c['p' + k] = { a: [p.a[0] + sg * 21 * q, p.a[1] - 5 * q, p.a[2] * (1 - 0.5 * q)], polo: unidad([sg * (0.1 + 1.7 * q), 0.2, 1 - 0.78 * q]) };
          c['t' + k] = { punta: gy(pie.punta), arriba: gy(pie.arriba), flex: pie.flex };
        });
        W.P[n] = sobre(Q, c);
      });
      return W;
    }
    COREO['skipping-rodilla-hacia-fuera'] = (function () {
      var SKIP = estilo(RODILLAS, { v: 84, a: 4, b: 11, ym: 64, zm: 22 });
      var W = vuelta([[0, SKIP]], { zancadas: 26 }), T = W.ciclo[1];
      rodillaFuera(W, function (t) { return suave01((t - 6.45) / 0.5) * suave01((T - 0.1 - t) / 0.45); });
      return { vista: [[-34, 10], [-76, 9]], clavos: [], zoom: 0.84, rastro: 'rodillas', posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista()], pasos: [{ rep: 0 }, { rep: 6.7 }] };
    })();

    /* los progresivos (rectas de aceleración): empieza a correr suave al principio de un tramo corto y aumenta la velocidad poco a poco a
       lo largo del tramo, sin llegar a esprintar. La repetición es un progresivo entero: suave, cada vez más deprisa, y vuelta al trote */
    COREO.progresivos = (function () {
      var W = vuelta([[0, SUAVE], [4.4, SUAVE], [9.4, VIVO], [10.2, VIVO], [11.8, SUAVE], [13.1, SUAVE]]);
      return {
        vista: [[-78, 9], [-24, 12]], clavos: [], zoom: 0.8, posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista()],
        pasos: [{ rep: 0 }, { rep: 4.6 }]
      };
    })();

    /* el trote con arrancada explosiva: trota suave hacia el final del tramo y, a una señal, pasa de golpe a un sprint a toda velocidad */
    COREO['trote-y-arrancada'] = (function () {
      var W = vuelta([[0, SUAVE], [4.0, SUAVE], [4.45, entreEstilos(SUAVE, RAPIDO, 0.7, { lean: 20 })], [5.1, RAPIDO], [7.6, RAPIDO], [9.2, SUAVE], [10.4, SUAVE]]);
      return {
        vista: [[-78, 9], [-24, 12]], clavos: [], zoom: 0.8, posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista()],
        pasos: [{ rep: 0 }, { rep: 3.9 }]
      };
    })();

    /* el fartlek (cambios de ritmo): durante una carrera a su ritmo normal, elige un punto a lo lejos y corre lo más fuerte que puede
       hasta llegar a él; camina hasta que el pulso y la respiración bajan y vuelve a su ritmo normal de carrera */
    COREO.fartlek = (function () {
      var W = vuelta([[0, TROTE], [2.4, TROTE], [3.1, RAPIDO], [7.0, RAPIDO], [8.0, FRENA], [8.7, ANDA_CODOS], [12.8, ANDA_CODOS], [13.9, TROTE], [15.6, TROTE]]);
      return {
        vista: [[-78, 9], [-24, 12]], clavos: [], zoom: 0.8, posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista()],
        pasos: [{ rep: 0 }, { rep: 8.4 }]
      };
    })();

    /* para el encuadre de un vídeo hecho de secuencias (60-director.js solo mira la postura de inicio y las de la repetición): una de cada «cada» posturas */
    function unasCuantas(P, cada) { return Object.keys(P).filter(function (k, i) { return i % (cada || 3) === 0; }); }
    /* de pie, con los pies a la anchura de la cadera, antes de echar a correr; y los pies de una postura en la que acabó parado, para salir de ella */
    var PIES_JUNTOS = { i: { pos: [9, 0], k: [5, 5, 14] }, d: { pos: [-9, 0], k: [5, 5, 14] } };
    function piesDe(P, k) { return { i: { pos: P.pi.suelo, rum: P.pi.rumbo, k: k || [5, 5, 14] }, d: { pos: P.pd.suelo, rum: P.pd.rumbo, k: k || [5, 5, 14] } }; }
    /* varios tramos, uno tras otro: las posturas de todos, lo corrido y las huellas, seguidos */
    function juntos(Ws) {
      var P = {}, av = {}, hue = [];
      Ws.forEach(function (W) { var k; for (k in W.P) { P[k] = W.P[k]; av[k] = W.av[k]; } hue = hue.concat(W.huellas); });
      return { P: P, pista: function (o) { return ['pista', une({ av: av, huellas: hue }, o || {})]; } };
    }

    /* el sprint corto: corre lo más rápido que puede un tramo corto; acelera a lo largo de todo el tramo, sin intentar ganarlo todo en los
       primeros metros; y descansa por completo antes de repetir */
    COREO['sprint-corto'] = (function () {
      var FRENO = [FRENA, estilo(ANDA, { v: 40 })];
      var A = tramo({ claves: [[0, QUIETO], [0.3, QUIETO], [0.75, estilo(ARRANCA, { v: 190, lean: 30 })], [1.5, entreEstilos(ARRANCA, RAPIDO, 0.6)], [2.1, RAPIDO], [2.9, RAPIDO], [3.6, FRENO[0]], [3.95, FRENO[1]], [4.1, QUIETO], [9, QUIETO]],
        pies: PIES_JUNTOS, primero: 'd', sale: 0.3, n: 14, parar: true, fin: 5.1, pre: 'a' });
      var B = tramo({ claves: [[0, QUIETO], [0.3, QUIETO], [1.0, estilo(ARRANCA, { v: 150, lean: 26 })], [2.3, entreEstilos(ARRANCA, RAPIDO, 0.55)], [3.7, RAPIDO], [4.1, RAPIDO], [4.8, FRENO[0]], [5.15, FRENO[1]], [5.3, QUIETO], [9, QUIETO]],
        pies: piesDe(A.P[A.fin]), primero: 'd', sale: 0.3, n: 18, parar: true, fin: 6.3, pre: 'b', origen: A.sigue });
      var J = juntos([A, B]);
      return {
        vista: [[-78, 9], [-24, 12]], clavos: T2, zoom: 0.8, posturas: J.P, inicio: A.ini, encuadra: unasCuantas(J.P), material: [J.pista()],
        pasos: [{ sec: A.sec, desde: A.ini, dura: 5.4 }, { sec: B.sec, desde: A.fin, dura: 6.9 }, B.fin]
      };
    })();

    /* la carrera lanzada: toma carrerilla aumentando la velocidad, para entrar lanzado en un tramo corto que hace a velocidad máxima (entre
       las dos rayas): ahí, la cadera alta, el pie justo debajo del cuerpo, y relajado. Después recupera largo (andando) antes de repetir */
    COREO['carrera-lanzada'] = (function () {
      var LANZADO = estilo(RAPIDO, { a: 9, kM: 32, lean: 7, puno: 0, aF: 46, aB: -52 });
      /* cada parte dura lo que su texto en pantalla (en castellano: 9,5 s, 7,2 s y 4,4 s): la carrerilla, el tramo lanzado y la recuperación */
      var W = vuelta([[0, SUAVE], [1.6, SUAVE], [8.6, RAPIDO], [9.5, LANZADO], [16.5, LANZADO], [17.5, FRENA], [18.2, ANDA_CODOS], [20.0, ANDA_CODOS], [20.8, SUAVE], [21.1, SUAVE]]);
      return {
        vista: [[-78, 9], [-24, 12]], clavos: [], zoom: 0.8, posturas: W.P, inicio: W.ini, rep: W.sec,
        material: [W.pista({ rayas: [{ en: W.R.av(9.5) }, { en: W.R.av(16.5) }] })],
        pasos: [{ rep: 0 }, { rep: 9.5 }, { rep: 16.7 }]
      };
    })();

    /* la carrera por sendero: en terreno irregular, la zancada más corta, con el centro de gravedad sobre la mitad del pie; la mirada, en el
       camino unos metros por delante (no en los pies), para anticipar piedras y raíces; y en las bajadas, el tronco erguido y pasos cortos */
    COREO['carrera-por-sendero'] = (function () {
      var W = vuelta([[0, SENDERO]], { zancadas: 7 }), L = W.ciclo[0], r = 11, azar = function () { r = (r * 16807) % 2147483647; return r / 2147483647; }, M = [], i, c, x, libre;
      /* las piedras y las raíces del camino: nunca donde pisa */
      for (i = 0; i < 20; i++) {
        c = (i + 0.2 + 0.6 * azar()) * L / 20; x = (azar() * 2 - 1) * 42;
        libre = W.huellas.every(function (h) { var d = Math.abs(h[1] - c); d = Math.min(d, L - d); return d > 24 || Math.abs(h[2] - x) > 15; });
        if (!libre) x = (x < 0 ? -1 : 1) * (24 + 20 * azar());
        M.push(i % 5 === 3 ? [c, x, 13 + 6 * azar(), 'raiz'] : [c, x, 3 + 4.5 * azar()]);
      }
      return {
        vista: [[-78, 10], [-24, 13]], clavos: [], zoom: 0.8, sinCuenta: true, posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista({ marcas: M, periodo: L })],
        pasos: ['rep', 'rep', 'rep']
      };
    })();

    /* la marcha en el sitio: de pie, en el mismo sitio y sin desplazarse, sube las rodillas de forma alterna, a un ritmo que pueda mantener */
    COREO['marcha-en-el-sitio'] = (function () {
      var W = vuelta([[0, MARCHA]], { zancadas: 1 });
      return { vista: [[-62, 10], [-18, 12]], clavos: [], rastro: 'rodillas', sinCuenta: true, posturas: W.P, inicio: W.ini, rep: W.sec, pasos: ['rep', 'rep'] };
    })();

    /* el skipping B: un skipping con la rodilla alta y la punta del pie hacia arriba; desde arriba, estira un poco la pierna hacia delante y la
       baja con un gesto de zarpazo, para apoyar el pie debajo de la cadera, no por delante; alterna las piernas */
    COREO['skipping-b'] = (function () {
      var W = vuelta([[0, SKIP_B]], { zancadas: 6 });
      return { vista: [[-78, 9], [-28, 12]], clavos: [], zoom: 0.84, sinCuenta: true, rastro: 'ti', posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista()], pasos: ['rep', 'rep'] };
    })();

    /* la marcha B: camina erguido subiendo la rodilla por encima de la cintura; desde arriba, estira la pierna hacia delante y la baja con un
       gesto de zarpazo, para apoyar el pie debajo de la cadera; y repite con la otra pierna */
    COREO['marcha-b'] = (function () {
      var W = vuelta([[0, MARCHA_B]], { zancadas: 4 });
      return { vista: [[-78, 9], [-28, 12]], clavos: [], zoom: 0.84, sinCuenta: true, rastro: 'ti', posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista()], pasos: ['rep', 'rep'] };
    })();

    /* la salida por caída: de pie y erguido, se inclina hacia delante con el cuerpo recto, sin doblar la cintura, hasta casi caer; y justo
       entonces arranca empujando con fuerza: los primeros pasos, muy potentes. La repetición es la salida entera, y acaba parado */
    COREO['salida-por-caida'] = (function () {
      /* cae de una pieza, girando sobre los pies: la cadera se adelanta 24 cm (la cámara va con ella: lo que se ve irse atrás son los pies) y el tronco sigue la línea de las piernas */
      var CAE = estilo(QUIETO, { v: 34, lean: 18, cabG: 12.6, kL: 3, kM: 3, kO: 3 });
      var W = tramo({ claves: [[0, QUIETO], [0.9, QUIETO], [2.3, CAE], [2.75, estilo(ARRANCA, { v: 170, lean: 36 })], [3.9, entreEstilos(ARRANCA, RAPIDO, 0.55)], [4.6, entreEstilos(ARRANCA, RAPIDO, 0.8)], [5.4, FRENA], [5.8, estilo(ANDA, { v: 40 })], [5.95, QUIETO], [9, QUIETO]],
        pies: { i: { pos: [9, 0], k: [3, 3, 14] }, d: { pos: [-9, 0], k: [3, 3, 14] } }, primero: 'd', sale: 2.3, rodar: 0.14, vuelo: 0.26, n: 14, parar: true, fin: 7.2 });
      return {
        vista: [[-78, 9], [-24, 12]], clavos: T2, zoom: 0.8, posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista()],
        pasos: [{ rep: 0 }, { rep: 2.2 }]
      };
    })();

    /* las aceleraciones cortas, desde parado: desde una salida de pie, arranca proyectándose hacia delante y empujando el suelo hacia atrás,
       con los primeros pasos decididos; sigue empujando sin enderezarse de golpe: el cuerpo se va irguiendo a medida que gana velocidad, a
       lo largo de un tramo corto; y recupera bien entre una y otra. En el segundo paso se coloca otra vez (un pie atrás) antes de salir */
    COREO['aceleraciones-cortas'] = (function () {
      var LISTO = estilo(EN_SALIDA, { baja: 7 }), FRENO = [FRENA, estilo(ANDA, { v: 40 })];
      var A = tramo({ claves: [[0, LISTO], [1.0, LISTO], [1.35, estilo(ARRANCA, { v: 200 })], [2.4, entreEstilos(ARRANCA, RAPIDO, 0.45)], [3.0, entreEstilos(ARRANCA, RAPIDO, 0.6)], [3.7, FRENO[0]], [4.1, FRENO[1]], [4.25, QUIETO], [9, QUIETO]],
        pies: { i: { pos: [6, 12], k: [5, 5, 12] }, d: { pos: [-7, -30], g0: 40, k: [5, 5, 14] } }, primero: 'd', sale: 1.0, vuelo: 0.26, n: 12, parar: true, fin: 5.3, pre: 'a' });
      var B = tramo({ claves: [[0, QUIETO], [0.3, QUIETO], [1.2, LISTO], [1.8, LISTO], [2.15, estilo(ARRANCA, { v: 200 })], [3.7, entreEstilos(ARRANCA, RAPIDO, 0.5)], [5.1, RAPIDO], [5.6, RAPIDO], [6.3, FRENO[0]], [6.7, FRENO[1]], [6.85, QUIETO], [12, QUIETO]],
        pies: piesDe(A.P[A.fin]), primero: 'd', atras: { t: 0.3, a: -32, x: -7, th: [40, 40, 62] }, sale: 1.8, vuelo: 0.26, n: 19, parar: true, fin: 7.9, pre: 'b', origen: A.sigue });
      var J = juntos([A, B]);
      return {
        vista: [[-78, 9], [-24, 12]], clavos: T2, zoom: 0.8, posturas: J.P, inicio: A.ini, encuadra: unasCuantas(J.P), material: [J.pista()],
        pasos: [{ sec: A.sec, desde: A.ini, dura: 5.8 }, { sec: B.sec, desde: A.fin, dura: 8.4 }, B.fin]
      };
    })();

    /* la carrera de espaldas: de pie, con los pies al ancho de los hombros, corre en el sitio con pasos rápidos; se deja caer ligeramente
       hacia atrás y corre de espaldas un tramo corto, alargando hacia atrás el pie en cada paso, con un gesto de carrera completo; y, sin
       detenerse, da media vuelta y sigue corriendo hacia delante (hacia donde iba). Para repetir, frena y se vuelve otra vez en el sitio.
       (Nota 84; Jerome: «Sí, cambia la cámara».) Las dos medias vueltas, hacia su derecha y de cara a la cámara, que está a ese lado: la
       primera, de 0 a −180 por −90; la segunda la deshace, de −180 a 0 (hasta la nota 83 giraba hacia su izquierda, de 0 a 360, y se le
       veía la espalda en las dos). Y mientras corre mirando a −Z la cámara está del otro lado (idaYVuelta, por el rumbo de cada postura) */
    COREO['carrera-de-espaldas'] = (function () {
      var al = alRumbo;
      var W = vuelta([[0, EN_SITIO], [6.4, EN_SITIO], [7.0, ATRAS], [16.9, ATRAS], [17.7, al(TROTE, -180, { v: -250 })], [21.2, al(TROTE, -180, { v: -250 })], [21.8, al(FRENA, -180, { v: -120 })], [22.2, al(EN_SITIO, -180)], [23.2, al(EN_SITIO, 0)], [23.6, al(EN_SITIO, 0)]], {
        dt: 0.055,
        /* en la media vuelta, cada pie cae hacia donde va (que primero es atrás, luego su derecha y al final delante) */
        retoca: function (q, e) { var g = e.rum * RAD, sg = q.lado === 'i' ? 1 : -1; if (q.t > 16.8 && q.t < 17.8) { q.a = -20 * Math.cos(g); q.x = sg * 7 + 12 * Math.sin(g); } }
      });
      var deVuelta_ = Object.keys(W.P).filter(function (k) { var g = W.P[k].giro; return g && Math.abs(Math.abs(g[0]) - 180) < 3; })[0];
      return idaYVuelta({
        vista: [[-78, 9], [-30, 12]], clavos: [], zoom: 0.8, sinDemora: true, posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista()],
        pasos: [{ rep: 0 }, { rep: 6.4 }, { rep: 16.8 }]
      }, [W.ini, deVuelta_], null, { porRumbo: true, reparte: 0.45 });       /* (nota 129) con «Girar» barría 112° en un segundo (186°/s) */
    })();

    /* ── ida y vuelta ── Al llegar a la raya frena, se pone de lado (hacia −X: de cara a la cámara), planta el pie de ese lado junto a ella
       y, agachándose, la toca con la mano de ese mismo lado. Agachado y de lado, parado: el estilo en que acaba y del que vuelve a salir */
    var DE_LADO = estilo(QUIETO, { tcMax: 0.3, rum: -90, lean: 30, colF: 14, baja: 24, cabG: 26, aF: 30, aB: 30, cF: 70, cB: 70, abd: 14, gam: 10 });
    /* un estilo, mirando hacia «g» grados; y hacia dónde cae cada pie mientras gira: hacia donde va (sentido 1, hacia +Z; −1, hacia −Z).
       finales: dónde quedan plantados los dos últimos pasos, [[[x, z], rumbo], [[x, z], rumbo]] */
    function alRumbo(e, g, extra) { return estilo(e, une({ rum: g }, extra || {})); }
    function haciaDonde(sentido, t0, t1, finales) {
      return function (q, e, i, n) {
        var g = e.rum * RAD, sg = q.lado === 'i' ? 1 : -1;
        if (q.t > t0 && q.t < t1) { q.a = sentido * 14 * Math.cos(g); q.x = sg * 8 - sentido * 14 * Math.sin(g); }
        if (finales && i >= n - 2) { q.queda = finales[i - n + 2][0]; q.rum = finales[i - n + 2][1]; }
      };
    }
    /* el toque: desde la postura agachada P (de lado, con el pie «k» hacia la raya), baja más y lleva las yemas de esa mano al suelo, junto al pie */
    function toque(P, k, dz, libre) {
      var sg = k === 'i' ? 1 : -1, pie = P['p' + k].suelo, w = [pie[0] - 20, D.dedos + 3.4, pie[1] + sg * (dz || 20)], Q, c = {}, m = {};
      var con = function (f) {
        var R = sobre(P, { pel: [P.pel[0] + 5, P.pel[1] - 0.42 * f, P.pel[2] + sg * 0.16 * f], giro: [-90, 30 + 0.5 * f, 0], col: [14 + 0.5 * f, sg * 0.4 * f, 0], cab: [-(24 + 0.5 * f), sg * 14, 0] });
        return R;
      };
      var f = busca(function (x) { return largo(menos(resolver(con(x))[k].hom, w)); }, D.brazo + D.antebrazo - 1.5, 0, 60);
      Q = con(f); c['b' + k] = { a: w, polo: [sg * 0.3, 0.2, sg * 1] };
      c['b' + otro(k)] = libre || { e: 34, z: 40, g: 0, c: 78 };
      Q = sobre(Q, c); m['m' + k] = manoHacia(Q, k, [0, -1, 0], [1, 0, 0], 'abierta'); m['m' + otro(k)] = SUELTA;
      return sobre(Q, m);
    }

    /* el sprint de ida y vuelta, tocando el suelo: marca una raya de salida y, más adelante, un punto de giro; se coloca con un pie
       adelantado, la cabeza alta, las rodillas algo flexionadas y el brazo contrario delante. Corre rápido hasta el punto de giro, gira
       apoyando un pie y, agachándose, toca el suelo con la mano de ese mismo lado; vuelve rápido a la salida, gira hacia el otro lado
       tocando el suelo con la otra mano y corre de nuevo hasta el punto de giro, acelerando al máximo hasta el final */
    COREO['sprint-ida-vuelta-toque-suelo'] = (function () {
      var LISTO = estilo(EN_SALIDA, { lean: 22, baja: 5, cabG: 15 }), al = alRumbo, hacia = haciaDonde;
      var mix = function (u, v, g) { return entreEstilos(ARRANCA, RAPIDO, u, { v: v, rum: g }); };
      var A = tramo({ claves: [[0, LISTO], [0.5, LISTO], [0.85, estilo(ARRANCA, { v: 200 })], [1.7, mix(0.6, 350, 0)], [2.2, mix(0.75, 390, 0)], [2.6, al(FRENA, -10, { v: 200 })], [2.9, al(estilo(DE_LADO, { v: 60 }), -60)], [3.05, DE_LADO], [9, DE_LADO]],
        pies: { i: { pos: [6, 12], k: [5, 5, 12] }, d: { pos: [-7, -30], g0: 40, k: [5, 5, 14] } }, primero: 'd', sale: 0.5, vuelo: 0.26, n: 8, parar: true, fin: 3.4, pre: 'a',
        retoca: hacia(1, 2.55, 9, [[[-3, -32], -72], [[-3, 33], -90]]) });
      var B = tramo({ claves: [[0, DE_LADO], [0.2, DE_LADO], [0.75, al(ARRANCA, -150, { v: -170 })], [1.5, mix(0.6, -350, -180)], [1.82, mix(0.75, -390, -180)], [2.22, al(FRENA, -170, { v: -200 })], [2.55, al(DE_LADO, -120, { v: -60 })], [2.7, DE_LADO], [9, DE_LADO]],
        pies: piesDe(A.P[A.fin]), primero: 'd', sale: 0.2, rodar: 0.12, vuelo: 0.2, n: 9, parar: true, fin: 3.2, pre: 'b', origen: A.sigue, sentido: -1,
        retoca: function (q, e, i, n) { hacia(-1, 0, 1.0)(q, e, i, n); hacia(-1, 2.2, 9, [[[-3, 32], -108], [[-3, -33], -90]])(q, e, i, n); } });
      var C = tramo({ claves: [[0, DE_LADO], [0.2, DE_LADO], [0.75, al(ARRANCA, -30, { v: 170 })], [1.5, mix(0.6, 350, 0)], [2.2, RAPIDO], [2.9, RAPIDO], [3.6, FRENA], [4.0, estilo(ANDA, { v: 40 })], [4.15, QUIETO], [9, QUIETO]],
        pies: piesDe(B.P[B.fin]), primero: 'i', sale: 0.2, rodar: 0.12, vuelo: 0.2, n: 14, parar: true, fin: 5.2, pre: 'c', origen: B.sigue, sentido: 1,
        retoca: hacia(1, 0, 1.0) });
      var J = juntos([A, B, C]), P = J.P, RAYAS = [{ en: B.sigue[0] - 56, largo: 150 }, { en: A.sigue[0] + 56, largo: 150 }], pista = J.pista({ rayas: RAYAS });
      P.t1 = toque(A.P[A.fin], 'i'); P.t2 = toque(B.P[B.fin], 'd');
      pista[1].av.t1 = A.sigue; pista[1].av.t2 = B.sigue;
      return {
        vista: [[-78, 10], [-30, 13]], clavos: T2, zoom: 0.8, sinDemora: true, posturas: P, inicio: A.ini, encuadra: unasCuantas(P), material: [pista],
        pasos: [A.ini, { sec: A.sec.concat([['t1', 0.4, 'suave', T2]]), desde: A.ini },
                { sec: [['t1', 0.3, null, T2], [B.ini, 0.35, 'suave', T2]].concat(B.sec, [['t2', 0.4, 'suave', T2], ['t2', 0.3, null, T2], [C.ini, 0.35, 'suave', T2]], C.sec), desde: 't1', dura: 10.9 }]
      };
    })();

    /* una postura, corrida «d» = [dx, dz] por el suelo (como en 7g-estiramientos-piernas.js) */
    function corrida(P, d) {
      var R = {}, k, tr = function (a) {
        var n = {}, q;
        for (q in a) n[q] = a[q];
        if (a.suelo) n.suelo = [a.suelo[0] + d[0], a.suelo[1] + d[1]];
        if (a.a && !a.en) n.a = [a.a[0] + d[0], a.a[1], a.a[2] + d[1]];
        return n;
      };
      for (k in P) R[k] = P[k];
      R.pel = [P.pel[0] + d[0], P.pel[1], P.pel[2] + d[1]];
      ['b', 'p'].forEach(function (q) {
        if (P[q]) { delete R[q]; R[q + 'i'] = tr(P[q]); R[q + 'd'] = tr(reflejo(P[q])); }
        else { if (P[q + 'i']) R[q + 'i'] = tr(P[q + 'i']); if (P[q + 'd']) R[q + 'd'] = tr(P[q + 'd']); }
      });
      return R;
    }

    /* la carrera agachado: en plancha alta, con un pie adelantado bajo el pecho y la rodilla entre los brazos, hace un escalador completo
       (cambia de pie dos veces) antes de arrancar; corre hacia delante agachado a lo largo de un tramo, moviendo poco los brazos, como si
       llevara un objeto en las manos; al final gira, toca el suelo con una mano sin dejar de estar agachado y vuelve agachado; y en la
       salida gira tocando el suelo con la otra mano y acelera erguido, a tope, hasta el final */
    COREO['carrera-agachado'] = (function () {
      var T4 = ['mi', 'md', 'ti', 'td'], al = alRumbo, hacia = haciaDonde;
      /* la plancha alta (las muñecas, bajo los hombros), llevada a que la cadera quede en z = 0; y con un pie adelantado bajo el pecho */
      var pl0 = tablaAlta([19, ALTO_MUN, 15], [1, 0.1, -0.5]), dz = -pl0.pel[2], pl = corrida(pl0, [0, dz]), wm = [19, ALTO_MUN, 15 + dz];
      var adelantado = { suelo: [8, 20], talon: 26, abre: 4, polo: [0.3, 0.4, 1] };
      var conPie = function (k) { var c = {}; c['p' + k] = k === 'i' ? adelantado : reflejo(adelantado); c['t' + otro(k)] = PIES_PUNTA; return sobre(pl, c); };
      var P = { pl: conPie('i'), pr: conPie('d') };
      /* un pie en el aire, con la punta mirando al suelo «g» grados y la zapatilla doblada «fx» por la bola */
      var pieAire = function (g, fx) { var a = g * RAD; return { punta: [0, -Math.sin(a), Math.cos(a)], arriba: [0, Math.cos(a), Math.sin(a)], flex: fx || 0 }; };
      /* el cambio de pie, de un salto: los dos pies en el aire, a medio camino; la cadera sube, y los hombros siguen sobre las manos */
      var enAire = function (zi, zd) {
        return aUnBrazo(function (x) { return sobre(pl, { pel: [0, pl.pel[1] + 5, 0], giro: [0, x, 0], pi: { a: [8.5, 18, zi], polo: [0.3, 0.6, 1] }, pd: { a: [-8.5, 18, zd], polo: [-0.3, 0.6, 1] }, ti: pieAire(50, 30), td: pieAire(50, 30) }); }, wm, 60, 89);
      };
      P.s1 = enAire(-12, -34); P.s2 = enAire(-34, -12);
      var E0 = resolver(P.pl);
      /* arranca: el pie de atrás viene bajo la cadera, con las manos aún en el suelo (g1); las suelta y sale corriendo, agachado */
      var LISTO = estilo(AGACHADO, { v: 0, lean: 52, cabG: 34, yawP: 0, yawS: 0, sway: 0, baja: 0 });
      var FRENO = al(estilo(AGACHADO, { v: 130, a: 22 }), -20), LADO = estilo(DE_LADO, { baja: 26 });
      var A = tramo({ claves: [[0, LISTO], [0.2, LISTO], [0.55, estilo(AGACHADO, { v: 150, lean: 48 })], [0.95, AGACHADO], [2.6, AGACHADO], [2.95, FRENO], [3.25, al(estilo(LADO, { v: 50 }), -65)], [3.4, LADO], [9, LADO]],
        pies: { i: { pos: [E0.i.tob[0], E0.i.tob[2]], g0: 26, k: [104, 100, 56] }, d: { pos: [-8, -22], g0: 45, k: [90, 90, 84] } }, primero: 'd',
        sale: 0.2, rodar: 0.12, vuelo: 0.26, rodarB: 0.3, n: 12, parar: true, fin: 4.4, pre: 'a',
        retoca: hacia(1, 2.9, 9, [[[-3, -32], -72], [[-3, 33], -90]]) });
      var A0 = A.P[A.ini];
      /* las manos, aún en el suelo; la cadera, a la altura que dejan las piernas, y los hombros sobre las manos */
      var g1 = function (alto, extra) { return aUnBrazo(function (x) { return sobre(pl, sobre({ pel: [0, alto, 0], giro: [0, x, 0], cab: [-34, 0, 0], pi: A0.pi, pd: A0.pd }, extra || {})); }, wm, 60, 100); };
      P.g1 = g1(50);
      P.g0 = g1(45, { pd: { a: [-8.5, 21, -47], polo: [-0.2, 0.5, 1] }, td: pieAire(56, 40) });
      /* la vuelta, agachado, hasta la salida; y de allí, erguido y a tope, hasta el final */
      var VUELVE = al(AGACHADO, -180, { v: -230 }), mix = function (u, v, g) { return entreEstilos(ARRANCA, RAPIDO, u, { v: v, rum: g }); };
      var B = tramo({ claves: [[0, LADO], [0.2, LADO], [0.75, al(estilo(AGACHADO, { v: -150, lean: 46 }), -150)], [1.2, VUELVE], [2.22, VUELVE], [2.57, al(estilo(AGACHADO, { v: -130, a: 22 }), -160)], [2.87, al(estilo(LADO, { v: -50 }), -115)], [3.02, LADO], [9, LADO]],
        pies: piesDe(A.P[A.fin]), primero: 'd', sale: 0.2, rodar: 0.12, vuelo: 0.2, n: 11, parar: true, fin: 3.9, pre: 'b', origen: A.sigue, sentido: -1,
        retoca: function (q, e, i, n) { hacia(-1, 0, 1.0)(q, e, i, n); hacia(-1, 2.52, 9, [[[-3, 32], -108], [[-3, -33], -90]])(q, e, i, n); } });
      var C = tramo({ claves: [[0, LADO], [0.2, LADO], [0.75, al(ARRANCA, -30, { v: 170 })], [1.5, mix(0.6, 350, 0)], [2.2, RAPIDO], [3.1, RAPIDO], [3.8, FRENA], [4.2, estilo(ANDA, { v: 40 })], [4.35, QUIETO], [9, QUIETO]],
        pies: piesDe(B.P[B.fin]), primero: 'i', sale: 0.2, rodar: 0.12, vuelo: 0.2, n: 15, parar: true, fin: 5.4, pre: 'c', origen: B.sigue, sentido: 1,
        retoca: hacia(1, 0, 1.0) });
      var J = juntos([A, B, C]), k, pista = J.pista({ rayas: [{ en: B.sigue[0] - 56, largo: 150 }, { en: A.sigue[0] + 56, largo: 150 }] });
      for (k in J.P) P[k] = J.P[k];
      var LIBRE = { e: 30, z: 40, g: 0, c: 100 };   /* la otra mano, más recogida: tan agachado, colgando rozaba el suelo */
      P.t1 = toque(A.P[A.fin], 'i', 20, LIBRE); P.t2 = toque(B.P[B.fin], 'd', 20, LIBRE);
      ['pl', 'pr', 's1', 's2', 'g0', 'g1'].forEach(function (n) { pista[1].av[n] = [0, 0]; }); pista[1].av.t1 = A.sigue; pista[1].av.t2 = B.sigue;
      return {
        vista: [[-78, 10], [-30, 13]], clavos: T2, zoom: 0.92, sinDemora: true, posturas: P, inicio: 'pl', encuadra: unasCuantas(P),
        clavosEn: { pl: T4, pr: T4, g1: T4 },
        material: [pista],
        pasos: [{ sec: [['pl', 0.9, null, T4], ['s1', 0.17, 'entra', T4], ['pr', 0.17, 'sale', T4], ['pr', 0.45, null, T4], ['s2', 0.17, 'entra', T4], ['pl', 0.17, 'sale', T4]], desde: 'pl' },
                { sec: [['pl', 0.3, null, T4], ['g0', 0.17, 'entra', T4], ['g1', 0.17, 'sale', T4], ['g1', 0.1, null, T4], [A.ini, 0.3, 'suave', T2]].concat(A.sec), desde: 'pl' },
                { sec: [['t1', 0.4, 'suave', T2], ['t1', 0.3, null, T2], [B.ini, 0.35, 'suave', T2]].concat(B.sec, [['t2', 0.4, 'suave', T2], ['t2', 0.3, null, T2], [C.ini, 0.35, 'suave', T2]], C.sec), desde: A.fin, dura: 11.8 }]
      };
    })();

    /* ══════════════════════════════ DE PIE: SENTADILLAS, TOQUES Y SALTOS ══════════════════════════════ */
    var NADA = [], L_BRAZO = D.brazo + D.antebrazo - 0.35;      /* del hombro a la muñeca, con el brazo estirado */
    var EN_CINTURA = { a: [16, 13, 6], en: 'pelvis', polo: [1, 0, -0.3] };      /* las manos, en la cintura, por encima del pliegue de la cadera */
    function aTorax(x, y, z, polo) { return { a: [x, y, z], en: 'torax', polo: polo }; }
    /* las dos manos, al aire, con los dedos hacia «dedos» y la palma hacia «palma» (dichos para la izquierda; la derecha, reflejada) */
    function manos(P, dedos, palma, tipo) {
      return sobre(P, { mi: manoHacia(P, 'i', dedos, palma, tipo || 'abierta'), md: manoHacia(P, 'd', [-dedos[0], dedos[1], dedos[2]], [-palma[0], palma[1], palma[2]], tipo || 'abierta') });
    }
    /* los brazos arriba del todo, estirados hacia el techo, con las palmas enfrentadas (como en 7g-estiramientos-piernas.js) */
    /* (19-12-2026, nota 144) la mano sube lo que suban los hombros: con ellos 3,5 cm arriba queda donde estaba (HY + 53,6; el codo, a 21°),
       y con otra subida el codo ya no se dobla más (con 4,6 cm quedaba a 32°) */
    function arribaCon(sube) { return aTorax(D.hombroX - 1.5, HY + 50.1 + sube, 1.5, [1, 0.1, 0.6]); }
    var ARRIBA = arribaCon(3.5);
    function arriba(P, extra) { var h = extra && extra.hom ? extra.hom[0] : 3.5; return manos(sobre(P, sobre({ b: arribaCon(h), hom: [3.5, 0] }, extra || {})), [0, 1, 0], [-1, 0, 0]); }
    /* un pie en el aire, mirando «g» grados hacia fuera y con la punta algo caída (el izquierdo; el derecho, con −g) */
    function alAire(g, cae) { var c = cae == null ? 0.14 : cae, k = Math.sqrt(1 - c * c), t = g * RAD; return { punta: [k * Math.sin(t), -c, k * Math.cos(t)], arriba: [c * Math.sin(t), k, c * Math.cos(t)] }; }

    /* la sentadilla con alcance al suelo y subida de puntillas: de pie, con las piernas separadas y las manos en la cintura; baja en
       sentadilla con los talones apoyados y la espalda recta hasta llevar las palmas hacia el suelo, con la mirada al frente; sube rápido
       estirando los brazos por encima de la cabeza y se pone de puntillas, sin que los pies dejen el suelo; vuelve a la sentadilla y a
       la posición inicial */
    COREO['sentadilla-alcance-sobre-puntas'] = (function () {
      var pies = { suelo: [15, 0], abre: 9, polo: [0.3, 0.1, 1] }, G = 38, dt = deTalon(G);
      var a = { pel: [0, PIE - 0.6, 0], p: pies, b: EN_CINTURA, m: SUELTA };
      /* abajo: la cadera, atrás y abajo; los brazos, estirados hacia el suelo por entre las rodillas, con las palmas hacia él */
      var b0 = { pel: [0, 34, -25], giro: [0, 48, 0], col: [2, 0, 0], cab: [-44, 0, 0], p: pies }, hb = resolver(b0).i.hom;
      var b = manos(estirado(b0, [8, 0, hb[2] + 26], 'b', 0.3, [1, 0.2, -0.5]), [0, 0.12, 1], [0, -1, 0.12], 'plana');
      var c = arriba({ pel: [0, PIE + dt[1] - 0.6, dt[0] * Math.cos(9 * RAD)], p: { suelo: [15, 0], abre: 9, talon: G } }, { cab: [-4, 0, 0] });
      return {
        vista: [[48, 10], [90, 9]], rastro: 'pel', esfuerzo: [2], clavos: T2,
        posturas: { a: a, b: b, c: c }, inicio: 'a', encuadra: ['c'],
        rep: [['b', 1.2, 'freno'], ['b', 0.25], ['c', 0.6, 'empuje'], ['c', 0.4], ['b', 0.95, 'freno'], ['b', 0.15], ['a', 1.0, 'suave'], ['a', 0.45]],
        pasos: ['a', { sec: [['b', 1.3, 'freno']], desde: 'a' }, { rep: 1.45 }]
      };
    })();

    /* la sentadilla y la flexión de tronco, alternas: de pie, con las piernas separadas y las manos en la cintura; baja en sentadilla
       inclinando un poco el tronco hacia delante, con la cabeza arriba y los brazos estirados al frente, paralelos al suelo, y vuelve a
       subir; después, con las rodillas algo flexionadas, se inclina desde la cintura con la espalda recta y la cabeza alineada, y baja
       las manos hacia el suelo; para cuando nota el estiramiento detrás de los muslos, vuelve a la posición inicial y alterna */
    COREO['sentadilla-y-flexion-de-tronco'] = (function () {
      var pies = { suelo: [15, 0], abre: 9, polo: [0.3, 0.1, 1] };
      var a = { pel: [0, PIE - 0.6, 0], p: pies, b: EN_CINTURA, m: SUELTA };
      var s0 = { pel: [0, 52, -21], giro: [0, 30, 0], col: [2, 0, 0], cab: [-27, 0, 0], p: pies }, hs = resolver(s0).i.hom;
      var s = manos(estirado(s0, [hs[0] - 2, hs[1], hs[2] + 60], 'b', 0.3, [1, -0.6, 0]), [0, 0, 1], [-1, 0, 0]);
      var f0 = sobre(inclinado(76), { p: pies, cab: [-6, 0, 0] }), hf = resolver(f0).i.hom;
      var f = manos(estirado(f0, [hf[0] - 5, 0, hf[2] + 3], 'b', 0.3, [1, 0.2, -0.6]), [0, -1, 0.05], [-1, 0, 0], 'suelta');
      return {
        vista: [[52, 10], [90, 9]], rastro: 'pel', esfuerzo: [2, 6], clavos: T2,
        posturas: { a: a, s: s, f: f }, inicio: 'a',
        rep: [['s', 1.3, 'freno'], ['s', 0.3], ['a', 1.1, 'empuje'], ['a', 0.3], ['f', 1.5, 'freno'], ['f', 0.7], ['a', 1.4, 'suave'], ['a', 0.4]],
        pasos: ['a', { sec: [['s', 1.3, 'freno'], ['s', 0.6], ['a', 1.1, 'empuje']], desde: 'a' }, { sec: [['f', 1.6, 'freno']], desde: 'a' }, { rep: 4.5 }]
      };
    })();

    /* la sentadilla con los brazos en Y: de pie, con los pies algo más separados que los hombros, los brazos estirados por encima de
       la cabeza en forma de Y y los hombros llevados hacia atrás; baja todo lo que puede sin redondear la espalda, con los hombros
       atrás, los brazos en Y y los talones en el suelo; y sube */
    COREO['sentadilla-en-y'] = (function () {
      var pies = { suelo: [22, 0], abre: 13, polo: [0.34, 0.1, 1] }, AB = 28 * RAD;
      /* cada brazo, estirado hacia arriba y unos 28° hacia su lado; las palmas, hacia dentro.
         (19-12-2026, nota 144) La mano se cuenta desde el hombro DE VERDAD, que va 2 cm más arriba y 2 más atrás (hom). Contada desde
         el hombro sin mover, al brazo le sobraban 2,4 cm y el codo quedaba doblado 36° (la ficha: «los brazos estirados»): ahora, 13,5°,
         lo de un brazo estirado en este trozo (L_BRAZO) */
      var HOM = [2, -2];
      var enY = function (P) { return manos(sobre(P, { b: aTorax(D.hombroX + L_BRAZO * Math.sin(AB), HY + HOM[0] + L_BRAZO * Math.cos(AB), HOM[1], [1, -0.3, 0.6]), hom: HOM }), [Math.sin(AB), Math.cos(AB), 0], [-Math.cos(AB), Math.sin(AB), 0]); };
      var a = enY({ pel: [0, PIE - 1.6, 0], p: pies });
      var b = enY({ pel: [0, 40, -24], giro: [0, 32, 0], col: [-3, 0, 0], cab: [-25, 0, 0], p: pies });
      return {
        vista: [[30, 10], [90, 9]], rastro: 'pel', esfuerzo: [2], clavos: T2,
        posturas: { a: a, b: b }, inicio: 'a',
        rep: bajaSube('b', 'a', [1.7, 0.3, 1.3, 0.5]),
        pasos: ['a', { sec: [['b', 1.7, 'freno']], desde: 'a' }, { rep: 2.0 }]
      };
    })();

    /* los toques de talón al frente: de pie, con los pies a la anchura de la cadera y la mirada en un punto delante; adelanta un pie
       con la rodilla estirada y toca el suelo con el talón; vuelve a llevar la pierna atrás y repite con la otra. Más difícil: levanta
       los dos brazos estirados al frente, a unos 45 grados, cada vez que adelanta el pie */
    COREO['toques-talon-al-frente'] = (function () {
      var pies = { suelo: [10, 0], abre: 6 }, G = 28, t = G * RAD, Z = 21, yT = D.tobillo * Math.cos(t) + D.talon * Math.sin(t) + 0.25;
      var PUNTA_ARRIBA = { punta: [0, Math.sin(t), Math.cos(t)], arriba: [0, Math.cos(t), -Math.sin(t)] };
      var colgando = { b: aLosLados(10), m: SUELTA }, alFrente = { b: { e: 45, z: 5, g: 0, c: 5 }, m: SUELTA };
      var a = sobre({ pel: [0, PIE - 0.3, 0], p: pies }, colgando);
      /* el talón izquierdo, delante: la pierna, estirada, y la punta del pie hacia arriba; el peso, en la otra, que cede un poco. La
         cadera, a la altura que deja la pierna de delante estirada (a 0,4 cm de estirarse del todo) */
      var toca = function (brazos) {
        var px = -2.5, pz = -1.5, dx = 10.5 - (px + D.caderaX), dz = Z - pz, L = D.muslo + D.pierna - 0.4;
        return sobre({ pel: [px, yT + Math.sqrt(L * L - dx * dx - dz * dz), pz], pd: reflejo(pies), pi: { a: [10.5, yT, Z], polo: [0.05, 0.3, 1] }, ti: PUNTA_ARRIBA }, brazos);
      };
      var P = { a: a, hi: toca(colgando), hib: toca(alFrente) };
      P.hd = refleja(P.hi); P.hdb = refleja(P.hib);
      var uno = function (n, d) { return [[n, d, 'suave'], [n, 0.3], ['a', d, 'suave'], ['a', 0.2]]; };
      return {
        vista: [[-60, 10], [-14, 12]], rastro: 'tli', clavos: T2,
        posturas: P, inicio: 'a',
        rep: uno('hi', 0.6).concat(uno('hd', 0.6)),
        pasos: ['a', 'rep', { sec: uno('hib', 0.65).concat(uno('hdb', 0.65), uno('hib', 0.65), uno('hdb', 0.65)), desde: 'a', dura: 7.6 }]
      };
    })();

    /* la pierna izquierda con la rodilla doblada «g» grados y el muslo a plomo, pegado al otro: el talón va hacia el glúteo (como en 7a-isquiotibiales.js) */
    function talonAlGluteo(P, g) {
      var c = resolver(P).i.cad, t = g * RAD;
      return { a: [c[0], c[1] - D.muslo - D.pierna * Math.cos(t), c[2] - D.pierna * Math.sin(t)], polo: [0, -0.2, 1] };
    }
    var PIE_PLANO = { punta: [0, -0.1, 0.995], arriba: [0, 0.995, 0.1] };

    /* el curl femoral de pie con curl de brazos: de pie, con las manos a los lados; lleva un talón hacia el glúteo mientras dobla los
       brazos por los codos; baja la pierna y los brazos a la vez y repite con la otra pierna */
    COREO['curl-femoral-con-curl-brazos'] = (function () {
      var pies = { suelo: [10, 0], abre: 4 }, bra = function (c, pr) { return { b: aLosLados(c), m: { tipo: 'suelta', prono: pr } }; };
      var a = sobre({ pel: [0, PIE - 0.3, 0], p: pies }, bra(8, 0)), B = { pel: [-2.5, PIE - 0.3, 0], pd: reflejo(pies) };
      var m = sobre(sobre(B, { pel: [-1.5, PIE - 0.3, 0], pi: { a: [10, 13, -8], polo: [0, 0, 1] }, ti: PIE_PLANO }), bra(34, -20));
      var b = sobre(sobre(B, { pi: talonAlGluteo(B, 112), ti: { tob: 26 } }), bra(132, -70));
      var KD = ['td'], KI = ['ti'];
      var una = function (r, K) { return [['m' + r, 0.35, 'entra', K], ['b' + r, 0.95, 'sale', K], ['b' + r, 0.7, null, K], ['m' + r, 1.1, 'entra', K], ['a', 0.4, 'sale', K], ['a', 0.25, null, T2]]; };
      return {
        vista: [[72, 12], [118, 12]], rastro: 'ti', esfuerzo: [1, 2, 7, 8], clavos: T2, clavosEn: { b: KD, b2: KI },
        posturas: { a: a, m: m, b: b, m2: refleja(m), b2: refleja(b) }, inicio: 'a', encuadra: ['b'],
        rep: una('', KD).concat(una('2', KI)),
        pasos: ['a', { sec: [['m', 0.4, 'entra', KD], ['b', 1.0, 'sale', KD]], desde: 'a' }, { rep: 1.3 }]
      };
    })();

    /* el guerrero I (la zancada sostenida con los brazos arriba): de pie, con los pies a la anchura de la cadera, da un paso largo al
       frente con el pie derecho mientras sube los brazos, con las palmas enfrentadas; deja el pie derecho al frente y gira el izquierdo
       hacia fuera 45-60 grados (sobre su parte de delante: el talón baja hacia dentro); flexiona la rodilla derecha sin que pase de la
       punta, con la pierna de atrás estirada y el talón en el suelo; baja la cadera y encara el tronco al frente estirando los brazos
       hacia arriba; mantiene y cambia de lado.
       (28-11-2026, Jerome: «sí», que se vea el otro lado) En el último paso, tras mantener, deshace el camino (sube la cadera, el pie de
       atrás vuelve sobre su parte de delante, empuja con el de delante y junta los pies) y lo repite todo con el pie izquierdo al frente:
       las mismas posturas, reflejadas. El paso dura lo que eso tarda (`dura`), en todos los idiomas */
    COREO['guerrero-uno'] = (function () {
      var pies = { suelo: [10, 0], abre: 6 }, ZD = 90, delante = { suelo: [-10, ZD], abre: 3, polo: [-0.05, 0.2, 1] };
      var a = { pel: [0, PIE - 0.3, 0], p: pies, b: aLosLados(8), m: SUELTA };
      /* los brazos suben por delante hasta arriba, con las palmas enfrentadas: el codo, siempre hacia fuera (con el brazo estirado del
         todo, o con el codo cambiando de lado de una postura a otra, la mano no sabe hacia dónde mira y gira de golpe: se vio con el
         freno de la mano), y el giro del antebrazo, cerca del de la postura anterior */
      var conManos = function (P, dedos, cerca) {
        return sobre(P, { mi: manoHacia(P, 'i', dedos, [-1, 0, 0], 'abierta', cerca ? cerca.mi.prono : null), md: manoHacia(P, 'd', [-dedos[0], dedos[1], dedos[2]], [1, 0, 0], 'abierta', cerca ? cerca.md.prono : null) });
      };
      var arribaG = function (P, hom, cerca) { return conManos(sobre(P, { b: arribaCon(hom), hom: [hom, 0] }), [0, 1, 0], cerca); };
      /* el paso: el pie derecho, por el aire, y los brazos, ya al frente y subiendo */
      var p1 = conManos({ pel: [1.5, PIE - 2, 16], giro: [0, 3, 0], pi: pies, pd: { a: [-10, 17, 44], polo: [-0.1, 0.2, 1] }, td: reflejo(alAire(4, 0.12)), b: aTorax(D.hombroX - 1, HY - 9, 46, [1, 0.1, 0.6]) }, [0, 0.2, 1]);
      var g1 = arribaG({ pel: [0, 70, 50], giro: [0, 3, 0], pi: { suelo: [10, 0], abre: 6, talon: 22 }, pd: delante }, 3.5, p1);
      /* el pie de atrás, girado 50° hacia fuera y plano: ha girado sobre su parte de delante, que sigue donde estaba */
      var ax = 10 + D.bola * Math.sin(6 * RAD) - D.bola * Math.sin(50 * RAD), az = D.bola * Math.cos(6 * RAD) - D.bola * Math.cos(50 * RAD);
      var atras = { suelo: [ax, az], abre: 50, polo: [0.5, 0.1, 1] };
      var g2 = arribaG({ pel: [0, 68, 54], giro: [14, 4, 0], col: [0, 0, -8], pi: atras, pd: delante }, 3.5, g1);
      var g3 = arribaG({ pel: [0, 60, 60], giro: [4, 3, 0], col: [-4, 0, -3], cab: [-2, 0, 0], pi: atras, pd: delante }, 4.6, g2);
      var P = { a: a, p1: p1, g1: g1, g2: g2, g3: g3 };
      ['p1', 'g1', 'g2', 'g3'].forEach(function (n) { P[n + 'b'] = refleja(P[n]); });
      return {
        vista: [[-62, 10], [-118, 12]], isometrico: 'g3', clavos: T2,
        posturas: P, inicio: 'a', encuadra: ['a', 'g1', 'g3', 'g1b', 'g3b'],
        pasos: [{ sec: [['a', 0.5], ['p1', 0.55, 'entra'], ['g1', 0.65, 'sale']], desde: 'a' }, { sec: [['g2', 1.7, 'suave']], desde: 'g1' },
                { sec: [['g3', 1.9, 'suave'], ['g3', 1.0], ['g2', 0.9, 'suave'], ['g1', 0.7, 'suave'], ['p1', 0.5, 'entra'], ['a', 0.5, 'sale'],
                        ['p1b', 0.55, 'entra'], ['g1b', 0.65, 'sale'], ['g2b', 1.3, 'suave'], ['g3b', 1.5, 'suave']], desde: 'g2', dura: 11.5 }]
      };
    })();

    /* el saltador alto, con balanceo de brazos: de pie, con el tronco ligeramente inclinado hacia delante y las palmas de las manos
       hacia dentro; lleva los brazos al frente hasta la horizontal mientras da un pequeño salto vertical, y aterriza suave sobre la
       parte delantera de los pies; después balancea los brazos con energía hacia delante y por encima de la cabeza y salta con fuerza
       hacia arriba; y aterriza otra vez suave sobre la parte delantera de los pies. En el aire no hay nada clavado; al caer, los pies
       bajan clavados a su línea (como en la sentadilla con salto) */
    COREO['saltador-alto'] = (function () {
      /* los brazos, al balancearlos, con el codo algo doblado (casi estirado, la mano no sabe hacia dónde mira y da tirones); en reposo, a los lados */
      var sp = function (t) { return { suelo: [10, 0], abre: 6, talon: t || 0 }; }, br = function (e, c) { return { b: { e: e, z: e < 0 ? -10 : 8, g: 0, c: c == null ? 16 : c }, m: SUELTA }; };
      var q = deTalon(38), P = {};
      P.a = sobre({ pel: [0, 83, -5], giro: [0, 14, 0], cab: [-10, 0, 0], p: sp() }, { b: aLosLados(12), m: SUELTA });
      /* el salto pequeño: los brazos, al frente hasta la horizontal */
      P.k1 = sobre({ pel: [0, PIE + q[1] - 2.5, q[0] - 1], giro: [0, 6, 0], cab: [-4, 0, 0], p: sp(38) }, br(52));
      P.s1 = sobre({ pel: [0, PIE + 13, 0.5], giro: [0, 3, 0], p: { e: 2, z: 0, c: 6 }, t: { tob: 42 } }, br(90, 14));
      P.l1 = sobre({ pel: [0, 84, -2], giro: [0, 11, 0], cab: [-8, 0, 0], p: sp(26) }, br(64));
      /* el salto grande: toma impulso (los brazos, atrás), y los lleva delante y por encima de la cabeza */
      P.b2 = sobre({ pel: [0, 66, -14], giro: [0, 30, 0], cab: [-24, 0, 0], p: sp() }, br(-40));
      P.k2 = sobre({ pel: [0, PIE + q[1] - 2, q[0] - 1], giro: [0, 7, 0], cab: [-6, 0, 0], p: sp(38) }, br(70, 20));
      P.s2 = sobre({ pel: [0, PIE + 29, 0.5], giro: [0, -2, 0], p: { e: 2, z: 0, c: 5 }, t: { tob: 46 } }, br(160, 14));
      P.l2 = sobre({ pel: [0, 75, -8], giro: [0, 20, 0], cab: [-16, 0, 0], p: sp(24) }, br(56, 22));
      return {
        vista: [[52, 10], [90, 9]], rastro: 'pel', esfuerzo: [0, 5, 6],
        posturas: P, inicio: 'a', encuadra: ['a', 's2'],
        rep: [['k1', 0.26, 'entra', T2], ['s1', 0.14, 'sale', NADA], ['l1', 0.17, 'entra', T2], ['a', 0.5, 'suave', T2], ['a', 0.3, null, T2],
              ['b2', 0.5, 'suave', T2], ['k2', 0.25, 'entra', T2], ['s2', 0.22, 'sale', NADA], ['l2', 0.27, 'entra', T2], ['a', 0.7, 'suave', T2], ['a', 0.5, null, T2]],
        pasos: ['a', 'rep', { rep: 1.37 }]
      };
    })();

    /* ── los botes sobre una pierna ── El brazo izquierdo, como al correr (78-cuadriceps.js, el impulso alterno): de atrás (f = −1) a delante (f = 1) */
    function brazoCorre(f) {
      var t = (2.5 + 37.5 * f) * RAD, c = t + (75 + 15 * f) * RAD, x = 19 - 5 * f;
      return { a: [x + 2, D.hombroY - D.brazo * Math.cos(t) - D.antebrazo * Math.cos(c), D.brazo * Math.sin(t) + D.antebrazo * Math.sin(c)], en: 'torax', polo: [0.3, -0.2, -1] };
    }
    function brazosCorre(i, d) { return { bi: brazoCorre(i), bd: reflejo(brazoCorre(d)), m: SUELTA }; }
    /* sobre la pierna «k», con el pie plantado en pie = [x, z]: la cadera, sobre él (a «y» de alto y «dz» por delante), el tronco inclinado
       «lean», el talón levantado «talon»; el otro pie, en el aire, en libre = [x, y, z] (del mundo); y el brazo contrario, delante (f) */
    function sobreUna(k, pie, o) {
      var sg = k === 'i' ? 1 : -1, q = otro(k), f = o.f == null ? 0.9 : o.f, P = { pel: [pie[0] - sg * 9 + (o.dx || 0), o.y, pie[1] + (o.dz || 0)], giro: [0, o.lean || 0, 0], cab: [-(o.lean || 0) * 0.8, 0, 0] };
      P['p' + k] = { suelo: pie, abre: 5, talon: o.talon || 0, polo: [0.08 * sg, 0.2, 1] };
      P['p' + q] = { a: o.libre, polo: [-0.1 * sg, 0.2, 1] };
      P['t' + q] = k === 'i' ? reflejo(alAire(4, o.cae == null ? 0.4 : o.cae)) : alAire(4, o.cae == null ? 0.4 : o.cae);
      return sobre(P, k === 'i' ? brazosCorre(-f, f) : brazosCorre(f, -f));
    }

    /* los saltos alternos en diagonal, adelante y atrás: de pie, con los pies al ancho de los hombros, salta hacia delante y a la
       izquierda sobre la pierna izquierda, llevando el brazo derecho adelante y el izquierdo atrás; salta después hacia delante y a la
       derecha sobre la pierna derecha, con los brazos al revés, y repite estos dos saltos; y vuelve hacia atrás con los mismos saltos
       en diagonal, primero a la izquierda y luego a la derecha, hasta la posición inicial */
    COREO['saltos-diagonales-adelante-atras'] = (function () {
      var X = 21, DZ = 36, X0 = 14, P = {}, pies = { suelo: [X0, 0], abre: 6 };
      P.a = { pel: [0, PIE - 0.4, 0], p: pies, b: aLosLados(10), m: SUELTA };
      /* los apoyos, uno tras otro: [pierna, x, z] */
      var S = [['d', -X0, 0], ['i', X, DZ], ['d', -X, 2 * DZ], ['i', X, 3 * DZ], ['d', -X, 4 * DZ], ['i', X, 3 * DZ], ['d', -X, 2 * DZ], ['i', X, DZ], ['d', -X0, 0]];
      var entre2 = function (A, B, u) { return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]; };
      var sec = [], i;
      for (i = 1; i < S.length; i++) {
        var de = S[i - 1], a = S[i], p0 = [de[1], de[2]], p1 = [a[1], a[2]], dir = a[2] >= de[2] ? 1 : -1, sg = a[0] === 'i' ? 1 : -1, m;
        /* el despegue: de puntillas sobre el pie que empuja, el cuerpo ya hacia donde va y el otro pie por el aire, a medio camino */
        m = entre2(p0, p1, 0.42);
        P['t' + i] = sobreUna(de[0], p0, { y: 85, dx: (p1[0] - p0[0]) * 0.2, dz: (p1[1] - p0[1]) * 0.26, lean: 9 + 3 * dir, talon: 36, libre: [m[0], 16, m[1]], cae: 0.2, f: 0.1 });
        /* en el aire: la cadera, a más de medio camino y algo más alta; el pie que va a caer, ya cerca de su sitio; el que empujó, recogido detrás */
        var c = entre2(p0, p1, 0.62), l = entre2(p0, p1, 0.9), r = entre2(p0, p1, 0.2);
        P['v' + i] = sobre({ pel: [c[0] - sg * 5, 90, c[1]], giro: [0, 8 + 3 * dir, 0], cab: [-8, 0, 0] }, a[0] === 'i' ? brazosCorre(-0.5, 0.5) : brazosCorre(0.5, -0.5));
        P['v' + i]['p' + a[0]] = { a: [l[0], 15, l[1] + 3 * dir], polo: [0.08 * sg, 0.2, 1] }; P['v' + i]['t' + a[0]] = a[0] === 'i' ? alAire(4, 0.12) : reflejo(alAire(4, 0.12));
        P['v' + i]['p' + de[0]] = { a: [r[0], 27, r[1] - 8 * dir], polo: [-0.08 * sg, 0.2, 1] }; P['v' + i]['t' + de[0]] = de[0] === 'i' ? alAire(4, 0.5) : reflejo(alAire(4, 0.5));
        /* al caer: sobre esa pierna, que cede; la otra queda recogida (detrás, yendo hacia delante; delante, yendo hacia atrás) */
        P['l' + i] = sobreUna(a[0], p1, { y: 76, dz: -3, lean: 17, libre: [p1[0] - sg * 15, 30, p1[1] - 30 * dir], cae: 0.45 });
        P['h' + i] = sobreUna(a[0], p1, { y: 81, dz: -2, lean: 11, libre: [p1[0] - sg * 15, 25, p1[1] - 26 * dir], cae: 0.4 });
        sec.push([['t' + i, i === 1 ? 0.34 : 0.22, 'entra', ['t' + de[0]]], ['v' + i, 0.16, 'lineal', NADA], ['l' + i, 0.2, 'sale', ['t' + a[0]]], ['h' + i, 0.34, 'suave', ['t' + a[0]]]]);
      }
      var une2 = function (ks) { var r = []; ks.forEach(function (k) { r = r.concat(sec[k - 1]); }); return r; };
      return {
        vista: [[-38, 17], [-84, 9]], rastro: 'pel', zoom: 0.96, clavos: T2,
        posturas: P, inicio: 'a', encuadra: unasCuantas(P, 2),
        pasos: [{ sec: [['a', 0.4, null, T2]].concat(une2([1])), desde: 'a' },
                { sec: une2([2, 3, 4]), desde: 'h1' },
                { sec: une2([5, 6, 7, 8]).concat([['a', 0.6, 'suave', ['td']]]), desde: 'h4', dura: 5.2 }]
      };
    })();

    /* ══════════════════════════════ EL ESCALÓN ══════════════════════════════ */

    /* la subida al banco o al escalón, con elevación de rodilla: de pie frente a un escalón firme (un cajón de 30 cm), con los pies a
       la anchura de los hombros; sube con la pierna derecha y se queda de pie arriba con los dos pies; sube la rodilla izquierda hasta
       que el muslo queda paralelo al suelo, vuelve a apoyarla y baja; y repite empezando con la otra pierna. Cada pie pasa por encima
       del canto (r1, u2): los tobillos van clavados a su camino */
    COREO['subida-banco-elevacion-rodilla'] = (function () {
      var H = 30, ZE = 38, X = 13, lados = { b: aLosLados(10), m: SUELTA };
      var enSuelo = function (t) { return { suelo: [X, 0], abre: 5, talon: t || 0 }; }, enEsc = { suelo: [X, ZE], abre: 5, alto: H, polo: [0.08, 0.2, 1] };
      var P = {};
      P.a = sobre({ pel: [0, PIE - 0.4, 0], p: enSuelo() }, lados);
      /* el pie derecho sube por delante del canto y pisa arriba. Sube casi a plomo (el tobillo, a 3,5 cm por delante de donde estaba):
         más adelantado, la punta de la zapatilla se metía 2 o 3 cm por la esquina del cajón antes de pasarle por encima */
      P.r1 = sobre({ pel: [2, PIE - 0.6, 2], giro: [0, 4, 0], pi: enSuelo(), pd: { a: [-X, H + 15, 3.5], polo: [-0.08, 0.2, 1] }, td: reflejo(alAire(4, 0.05)) }, lados);
      P.u1 = sobre({ pel: [-1, PIE - 2, 10], giro: [0, 10, 0], cab: [-6, 0, 0], pi: enSuelo(8), pd: reflejo(enEsc) }, lados);
      /* sube sobre la pierna derecha: el pie izquierdo deja el suelo y pasa por encima del canto */
      P.u2 = sobre({ pel: [-2, PIE + H - 13, 27], giro: [0, 13, 0], cab: [-8, 0, 0], pd: reflejo(enEsc), pi: { a: [X, H + 16, 4.5], polo: [0.08, 0.2, 1] }, ti: alAire(4, 0.1) }, lados);
      P.arr = sobre({ pel: [0, PIE + H - 0.4, ZE], p: enEsc }, lados);
      /* la rodilla izquierda, arriba: el muslo, paralelo al suelo, y la pierna colgando */
      var kb = sobre({ pel: [-3, PIE + H - 0.6, ZE], pd: reflejo(enEsc) }, lados), cad = resolver(sobre(kb, { pi: enEsc })).i.cad;
      P.k = sobre(kb, { pi: { a: [cad[0] + 0.5, cad[1] - D.pierna + 1, cad[2] + D.muslo - 2], polo: [0.03, 0.4, 1] }, ti: alAire(2, 0.3) });
      ['r1', 'u1', 'u2', 'arr', 'k'].forEach(function (n) { P[n + '2'] = refleja(P[n]); });
      var sube = function (r) { return [['r1' + r, 0.5, 'entra'], ['u1' + r, 0.36, 'sale'], ['u2' + r, 0.55, 'entra'], ['arr' + r, 0.5, 'sale']]; };
      var rodilla = function (r) { return [['arr' + r, 0.25], ['k' + r, 0.75, 'suave'], ['k' + r, 0.45], ['arr' + r, 0.65, 'suave'], ['arr' + r, 0.2]]; };
      var baja = function (r) { return [['u2' + r, 0.55, 'entra'], ['u1' + r, 0.5, 'sale'], ['r1' + r, 0.42, 'entra'], ['a', 0.42, 'sale'], ['a', 0.35]]; };
      var lado = function (r) { return sube(r).concat(rodilla(r), baja(r)); }, T = 0.5 + 0.36 + 0.55 + 0.5 + 0.25 + 0.75 + 0.45 + 0.65 + 0.2 + 0.55 + 0.5 + 0.42 + 0.42 + 0.35;
      return {
        vista: [[-68, 12], [-116, 12]], rastro: 'pel', esfuerzo: [2, 3, 5, 6, 16, 17, 19, 20], clavos: T2, zoom: 0.94,
        material: [['escalon', { med: [92, H, 44], en: [0, ZE + 6], madera: true }]],
        posturas: P, inicio: 'a', encuadra: ['a', 'arr', 'k'],
        rep: lado('').concat(lado('2')),
        pasos: ['a', { sec: sube(''), desde: 'a' }, { sec: rodilla('').concat(baja('')), desde: 'arr', dura: 4.6 }, { rep: T }]
      };
    })();

    /* el impulso a una pierna desde un escalón (20 cm): de cara a él, el pie derecho encima y el izquierdo en el suelo, con el tronco
       algo inclinado desde la cadera y la mirada al suelo por delante; salta hacia arriba empujando con fuerza con el pie del escalón
       mientras se impulsa con el otro y balancea los brazos arriba y al frente; en el aire sube la pierna izquierda; aterriza suave
       sobre la mitad del pie, llevando la cadera atrás y abajo para amortiguar, sin bloquear las rodillas; y lo mismo con la otra
       pierna (cambia de pie andando). Las posturas, las del impulso alterno (78-cuadriceps.js), sin el cambio de pierna en el aire */
    COREO['impulso-una-pierna-escalon'] = (function () {
      var H = 20, ZE = 27, ZS = -12;
      var arr = function (t) { return { suelo: [-10, ZE], abre: 4, alto: H, talon: t || 0, polo: [-0.08, 0.2, 1] }; }, aba = function (t) { return { suelo: [10, ZS], abre: 4, talon: t || 0, polo: [0.08, 0.2, 1] }; };
      /* los brazos, al balancearlos, con el codo algo doblado; en reposo, a los lados (como en la sentadilla con salto) */
      var br = function (e, c) { return { b: { e: e, z: e < 0 ? -10 : 8, g: 0, c: c == null ? 18 : c }, m: SUELTA }; }, quietos = { b: aLosLados(14), m: SUELTA };
      var P = {};
      P.e = sobre({ pel: [-1, 82, 6], giro: [0, 16, 0], cab: [-4, 0, 0], pd: arr(), pi: aba() }, quietos);
      P.c = sobre({ pel: [-1, 76, 5], giro: [0, 27, 0], cab: [-12, 0, 0], pd: arr(), pi: aba(20) }, { b: { e: -34.8, z: -11.7, g: 0, c: 16 }, m: SUELTA });
      /* (nota 173) EL SALTO, DE UNA PIEZA. La auditoría V13 (ficha 424) midió aquí el mayor tirón de los 826 vídeos: al aterrizar, la
         rodilla de la pierna de abajo daba 19 cm en un cuadro y al siguiente volvía 7 (1.499 cm/s de cambio de velocidad). El pie
         de abajo llegaba al suelo con la pierna recta del todo (bloqueada: lo que la ficha pide que no pase, «sin bloquear las
         rodillas») y a toda velocidad, y de ahí la rodilla se doblaba de golpe. Y al despegar, la pierna libre subía en cinco
         cuadros (0,08 s), con otros dos tirones (452 y 388 cm/s).
         Ahora el salto entero lleva una sola velocidad en cada empalme. Para que un punto no cambie de velocidad al pasar de un
         tramo a otro, lo que recorre en cada uno tiene que ir como sus tiempos (con «entra» o «sale», la mitad): por eso las
         posturas de paso no se escriben a mano, se sacan de las de los extremos (entre).
         · EL IMPULSO: de abajo (c) al punto más alto (v) todo va por un solo camino, acelerando (c → m, «entra»), a velocidad
           constante (m → d) y frenando en el aire (d → v, «sale»); m y d son c y v mezcladas, y la pierna libre sube por una recta.
           Los tiempos salen de la física: sube 12 cm después de despegar (0,16 s, y despega a 1,5 m/s), y para llegar a esa
           velocidad sin un escalón, el empuje dura 0,32 s (antes, 0,21: salía a 2,6 m/s y en el aire iba a 1,4).
         · LA CAÍDA Y EL ATERRIZAJE: cae 32 cm (0,25 s; antes, 29 en 0,2) y la cadera sigue bajando a la velocidad a la que venía
           hasta parar 16 cm más abajo (q: «la cadera atrás y abajo», 0,125 s). Toca primero el pie del escalón, por su mitad (k), con
           las dos rodillas dobladas; el de abajo sigue bajando mientras la cadera amortigua y se posa en el suelo, sin golpe, cuando
           ella para (su camino es una sola recta de v a q, y en k va por donde le toca para no cambiar de velocidad). Los brazos
           bajan por delante (antes, al amortiguar, se iban atrás de golpe: 100° en 0,24 s).
         · En el aire (v) la pierna del escalón ya no va recta del todo (el tobillo, 2 cm más alto): al empezar a caer, la rodilla
           salía de recta de golpe. */
      var T_BAJ = 0.4, T_EMP = 0.22, T_SUB = 0.1, T_VUE = 0.16, T_CAE = 0.25, T_AMO = 0.125;
      var S_IMP = T_EMP / 2 + T_SUB + T_VUE / 2, F_M = T_EMP / 2 / S_IMP, F_D = (T_EMP / 2 + T_SUB) / S_IMP, F_K = T_CAE / (T_CAE + T_AMO);
      var ang = function (a, b, f) { return a + (b - a) * f; };
      /* los brazos se balancean en un plano (el del hombro, abierto 8° hacia fuera con el brazo colgando): pasan junto a la cadera sin
         rozarla, y por delante y arriba se van juntando. Por un solo plano, la mano no tuerce al pasar de un tramo a otro (con e y z
         dichos a mano, torcía en cada postura de paso). «f», lo que va por delante de la vertical (negativo, por detrás) */
      var ABRE = 8 * RAD, brP = function (f, c) {
        var a = f * RAD, s = f < 0 ? -1 : 1;
        return { b: { e: s * Math.acos(Math.cos(a) * Math.cos(ABRE)) / RAD, z: Math.atan2(s * Math.cos(a) * Math.sin(ABRE), s * Math.sin(a)) / RAD, g: 0, c: c == null ? 18 : c }, m: SUELTA };
      };
      /* en el aire: el pie del escalón, encima de él; la rodilla izquierda, arriba, con el talón recogido bajo el muslo (la rodilla,
         doblada 124°: con el pie más adelantado, al bajar al suelo la punta cortaba la esquina del escalón); y los brazos, arriba y al frente */
      P.v = sobre({ pel: [-2, 118, 17], giro: [0, 6, 0], cab: [-4, 0, 0], pd: { a: [-10, H + 23, ZE + 2], polo: [-0.08, 0.2, 1] }, td: reflejo(alAire(4, 0.4)), pi: { e: 80, z: 0, c: 124 }, ti: { tob: 8 } }, brP(122, 24));
      /* abajo del todo, al amortiguar: la cadera, atrás y abajo; los dos pies apoyados (el de abajo, por delante) */
      P.q = sobre({ pel: [-1, 72, 3.5], giro: [0, 25, 0], cab: [-9, 0, 0], pd: arr(), pi: aba(14) }, brP(38, 22));
      var tobC = resolver(P.c).i.tob, tobV = resolver(P.v).i.tob, tobQ = resolver(P.q).i.tob;
      /* entre c y v, en f: «talon», lo que lleva levantado el talón del pie del escalón; «cae», lo que apunta al suelo el pie libre */
      var sube = function (f, talon, cae) {
        return sobre({ pel: mezcla(P.c.pel, P.v.pel, f), giro: [0, ang(27, 6, f), 0], cab: [ang(-12, -4, f), 0, 0], pd: arr(talon),
          pi: { a: mezcla(tobC, tobV, f), polo: [0.09, 0.2, 1] }, ti: alAire(4, cae) }, brP(ang(-34, 122, f), ang(16, 24, f)));
      };
      P.m = sube(F_M, 24, 0.6);
      P.d = sube(F_D, 46, 0.72);
      /* al tocar el pie del escalón, por su mitad: entre v y q, donde toca */
      P.k = sobre({ pel: mezcla(P.v.pel, P.q.pel, F_K), giro: [0, ang(6, 25, F_K), 0], cab: [ang(-4, -9, F_K), 0, 0], pd: arr(9),
        pi: { a: mezcla(tobV, tobQ, F_K), polo: [0.08, 0.2, 1] }, ti: alAire(4, 0.45) }, brP(ang(122, 38, F_K), ang(24, 22, F_K)));
      /* el cambio de pie, andando: baja el derecho (x), los dos en el suelo (s), sube el izquierdo (y). De paso (x), el pie queda alto y
         ya fuera del escalón (el tobillo, a 16 cm de su canto): más adelantado, al bajar la punta se metía 2 cm por la esquina */
      P.x = sobre({ pel: [1, PIE - 2, ZS + 5], giro: [0, 8, 0], pi: aba(), pd: { a: [-10, H + 14, 2], polo: [-0.08, 0.2, 1] }, td: reflejo(alAire(4, 0.1)) }, quietos);
      P.s = sobre({ pel: [0, PIE - 0.6, ZS + 1], giro: [0, 3, 0], pi: aba(), pd: reflejo(aba()) }, quietos);
      ['e', 'c', 'm', 'd', 'v', 'k', 'q', 'x'].forEach(function (n) { P[n + '2'] = refleja(P[n]); });
      /* todo el salto va con los dos tobillos clavados a su camino (rectas): el del escalón gira sobre su bola mientras empuja (enBola)
         y, al despegar, sube derecho (suelto, el pie se iba primero hacia atrás, arrastrando la punta 1 cm por dentro de la tapa) */
      var salto = function (r) {
        return [['c' + r, T_BAJ, 'suave', T2], ['m' + r, T_EMP, 'entra', T2], ['d' + r, T_SUB, 'lineal', T2], ['v' + r, T_VUE, 'sale', T2], ['k' + r, T_CAE, 'entra', T2],
                ['q' + r, T_AMO, 'sale', T2], ['e' + r, 0.55, 'suave', T2], ['e' + r, 0.6, null, T2]];
      };
      var cambio = function (r, o) { return [['x' + r, 0.5, 'entra', T2], ['s', 0.42, 'sale', T2], ['x' + o, 0.45, 'entra', T2], ['e' + o, 0.5, 'sale', T2], ['e' + o, 0.5, null, T2]]; };
      var tS = T_BAJ + T_EMP + T_SUB + T_VUE + T_CAE + T_AMO + 0.55 + 0.6;
      return {
        vista: [[-66, 12], [-112, 12]], rastro: 'pel', esfuerzo: [0, 1, 2, 13, 14, 15], zoom: 0.92, clavos: T2, enBola: T2,
        material: [['escalon', { med: [86, H, 40], en: [0, 38] }]],
        posturas: P, inicio: 'e', encuadra: ['e', 'v', 's'],
        rep: salto('').concat(cambio('', '2'), salto('2'), cambio('2', '')),
        pasos: ['e', 'rep', 'rep', { rep: tS }]
      };
    })();

    /* ══════════════════════════════ LA ESCALERA ══════════════════════════════
       Sube hacia +Z desde z = Z0: el peldaño j (1, 2…) empieza en Z0 + (j − 1)·HU y está a j·CO del suelo; el último (nT) es el
       rellano. Aquí va de verdad de abajo arriba (no pasa el suelo: pasa él). Las posturas se dicen en el marco de quien anda (f, hacia
       delante; l, hacia su izquierda) y «cara» dice hacia dónde mira: 1, hacia +Z (sube); −1, hacia −Z (baja). Cada pie va clavado a
       su camino, que pasa por encima de los cantos (lo mide /pruebas a mano: ningún pie atraviesa un peldaño). */
    var HU = 28, CO = 17;
    function escalera(Z0, nT, o) { return ['escalera', une({ en: [0, Z0], n: nT, huella: HU, contra: CO }, o || {})]; }
    function andando(cara, q) {
      var P = { pel: [cara * q.pel[0], q.pel[1], cara * q.pel[2]], giro: [cara === 1 ? 0 : 180, q.lean || 0, 0], cab: [-(q.lean || 0) * 0.5, 0, 0] };
      ['i', 'd'].forEach(function (k) {
        var p = q['p' + k], sg = k === 'i' ? 1 : -1, l = p.l == null ? 9 : p.l, t, c;
        if (p.f != null) P['p' + k] = { suelo: [cara * sg * l, cara * p.f], abre: 4, alto: p.alto || 0, talon: p.talon || 0, polo: [cara * sg * 0.08, 0.2, cara] };
        else {
          P['p' + k] = { a: [cara * sg * l, p.a[0], cara * p.a[1]], polo: [cara * sg * 0.08, 0.25, cara] };
          t = p.cae == null ? 0.25 : p.cae; c = Math.sqrt(1 - t * t);
          P['t' + k] = { punta: [0, -t, cara * c], arriba: [0, c, cara * t] };
        }
      });
      return P;
    }
    /* dónde pisa el tobillo: subiendo andando, a 7 cm del canto (la punta, a 3 de la contrahuella siguiente); bajando, a 20 (la punta, a 2
       del canto). En el suelo, a 22 cm de la escalera; en el rellano, a 20 de su canto */
    function tobSube(Z0, nT, j) { return j <= 0 ? Z0 - 22 : j >= nT ? Z0 + (nT - 1) * HU + 20 : Z0 + (j - 1) * HU + 7; }
    function tobBaja(Z0, nT, j) { return j <= 0 ? Z0 - 22 : Z0 + (j - 1) * HU + 20; }
    /* SUBIR ANDANDO, un pie en cada peldaño: el pie que sube se levanta a plomo (a: si saliera hacia delante, la punta daría en la
       contrahuella), pasa por encima del canto (b) y pisa (c), mientras la pierna de apoyo se estira. Sale de pie, en el suelo, y acaba de
       pie en el rellano (…fin). o: { brazos: f(postura) → postura con sus brazos, clavos: lo que va clavado además de los tobillos } */
    function subirAndando(P, pre, Z0, nT, o) {
      o = o || {};
      var sec = [], i, K = (o.clavos || []).concat(T2);
      var pon = function (n, q, dt, modo) { var Q = andando(1, q); P[pre + n] = o.brazos ? o.brazos(Q) : Q; sec.push([pre + n, dt, modo, K]); };
      var k, ot, sg, zs, ys, za, zde, ex, q1, q2, qa;
      for (i = 1; i <= nT; i++) {
        k = i % 2 ? 'i' : 'd'; ot = otro(k); sg = k === 'i' ? 1 : -1; zs = tobSube(Z0, nT, i - 1); ys = (i - 1) * CO; za = tobSube(Z0, nT, i); zde = i === 1 ? zs : tobSube(Z0, nT, i - 2); ex = (za - zs - 28) * 0.4;
        q1 = { pel: [-sg * 1.5, ys + 72, zs - 6], lean: 9 }; q2 = { pel: [-sg * 1.5, ys + 80, zs + 4 + ex * 0.5], lean: 10 }; qa = { pel: [0, ys + 84, zs + 13 + ex], lean: 9 };
        if (i === 1) { q1 = { pel: [-sg * 2, 84.5, zs + 1], lean: 4 }; q2 = { pel: [-sg * 2, 84.5, zs + 6], lean: 7 }; }
        /* (el primero sale del suelo y va derecho al primer peldaño: sube a plomo hasta pasar de su altura) */
        q1['p' + ot] = { f: zs, alto: ys }; q1['p' + k] = { a: [ys + (i === 1 ? CO + 18 : 21), zde - 1], cae: 0.3 };
        q2['p' + ot] = { f: zs, alto: ys }; q2['p' + k] = { a: [ys + CO + 22, za - 10], cae: 0.25 };
        qa['p' + ot] = { f: zs, alto: ys, talon: 14 }; qa['p' + k] = { f: za, alto: ys + CO };
        pon(i + 'a', q1, 0.2, 'entra'); pon(i + 'b', q2, 0.26, 'lineal'); pon(i + 'c', qa, 0.2, 'sale');
      }
      /* y el pie que queda atrás sube al rellano, junto al otro */
      var yT = nT * CO, c1 = { pel: [sg * 1.5, yT + 78, za - 8], lean: 7 }, c2 = { pel: [sg, yT + 84, za - 3], lean: 4 }, fin = { pel: [0, yT + PIE - 0.5, za] };
      c1['p' + k] = { f: za, alto: yT }; c1['p' + ot] = { a: [ys + 36, zs - 1], cae: 0.3 };
      c2['p' + k] = { f: za, alto: yT }; c2['p' + ot] = { a: [yT + 17, za - 12], cae: 0.2 };
      fin.pi = { f: za, alto: yT }; fin.pd = { f: za, alto: yT };
      pon('x', c1, 0.22, 'entra'); pon('y', c2, 0.26, 'lineal'); pon('fin', fin, 0.24, 'sale');
      return sec;
    }
    /* BAJAR ANDANDO, de cara a la bajada: el pie que baja pasa junto al otro (a), cruza por encima del canto con la punta hacia abajo (b)
       y pisa el peldaño de abajo por su parte de delante (c), mientras la pierna de apoyo cede. Sale de pie, en el rellano, y acaba de pie
       en el suelo (…fin) */
    function bajarAndando(P, pre, Z0, nT, o) {
      o = o || {};
      var sec = [], i, K = (o.clavos || []).concat(T2), F = function (j) { return -tobBaja(Z0, nT, j); };
      var pon = function (n, q, dt, modo) { var Q = andando(-1, q); P[pre + n] = o.brazos ? o.brazos(Q) : Q; sec.push([pre + n, dt, modo, K]); };
      var k, ot, sg, js, fs, ys, fa, ya, ult, q1, q2, qa;
      for (i = 1; i <= nT; i++) {
        k = i % 2 ? 'i' : 'd'; ot = otro(k); sg = k === 'i' ? 1 : -1; js = nT - i + 1; fs = F(js); ys = js * CO; fa = F(js - 1); ya = (js - 1) * CO; ult = fa - fs > 30;
        q1 = { pel: [-sg * 1.5, ys + 84.5, fs - 5], lean: 2 }; q2 = { pel: [-sg * 1.5, ys + 78, fs + 7], lean: 3 }; qa = { pel: [0, ys + (ult ? 66 : 68), fs + (ult ? 20 : 12)], lean: 4 };
        q1['p' + ot] = { f: fs, alto: ys }; q1['p' + k] = { a: [ys + 30, fs - 4], cae: 0.35 };
        if (i === 1) { q1.pel = [-sg * 2, ys + 85, fs + 1]; q1['p' + k] = { a: [ys + 13, fs + 8], cae: 0.2 }; }
        q2['p' + ot] = { f: fs, alto: ys }; q2['p' + k] = { a: [ys + 6, fs + 30], cae: 0.45 };      /* el talón, ya pasado el canto (que está a 20 del tobillo de apoyo) */
        qa['p' + ot] = { f: fs, alto: ys, talon: 25 }; qa['p' + k] = { f: fa, alto: ya, talon: 22 };
        pon(i + 'a', q1, 0.22, 'entra'); pon(i + 'b', q2, 0.26, 'lineal'); pon(i + 'c', qa, 0.2, 'sale');
      }
      /* y el pie que queda arriba baja al suelo, junto al otro */
      var y1 = { pel: [sg * 1.5, 80, fa - 12], lean: 3 }, y2 = { pel: [sg, 84.5, fa - 4], lean: 2 }, fin = { pel: [0, PIE - 0.5, fa] };
      y1['p' + k] = { f: fa }; y1['p' + ot] = { a: [CO + 12, fs + 26], cae: 0.3 };      /* (nota 169: 12 y no 9; el pie pasaba a 1 cm del último peldaño y su suela rozaba el canto: 0,8) */
      y2['p' + k] = { f: fa }; y2['p' + ot] = { a: [15, fa - 9], cae: 0.15 };
      fin.pi = { f: fa }; fin.pd = { f: fa };
      pon('x', y1, 0.24, 'entra'); pon('y', y2, 0.26, 'lineal'); pon('fin', fin, 0.24, 'sale');
      return sec;
    }
    /* LA MEDIA VUELTA en el sitio (en zc, sobre lo que pise, a «alto»), en tres giros de 60° con los pies planos: de «de» grados hacia
       donde diga «hacia» (1: por su izquierda; −1: por su derecha). Añade las dos posturas de paso y devuelve los tramos hasta «llega».
       o: { sep (los tobillos, a cada lado: 9), ade (lo que el centro del giro queda por delante de los tobillos: 0) } */
    function pieGirado(g, sg, zc, alto, o) {
      var t = g * RAD, c = Math.cos(t), s = Math.sin(t), sep = (o && o.sep) || 9, ade = (o && o.ade) || 0;
      return { suelo: [sg * sep * c - ade * s, zc - sg * sep * s - ade * c], abre: 4, alto: alto };
    }
    function mediaGiro(P, pre, de, hacia, zc, alto, extra, llega, o) {
      [60, 120].forEach(function (g, i) {
        P[pre + (i + 1)] = sobre({ pel: [0, alto + PIE - 0.5, zc], giro: [de + hacia * g, 0, 0], pi: pieGirado(de + hacia * g, 1, zc, alto, o), pd: pieGirado(de + hacia * g, -1, zc, alto, o) }, extra || {});
      });
      return [[pre + '1', 0.5, 'entra', T2], [pre + '2', 0.3, 'lineal', T2], [llega, 0.5, 'sale', T2]];
    }

    /* subir y bajar escaleras: sube y baja un tramo, al principio ayudándose de la barandilla; empieza con pocos escalones y va
       aumentando poco a poco. Sube con la mano derecha en la barandilla; arriba, en el rellano, da media vuelta, la coge con la otra
       mano y baja; y abajo se vuelve otra vez */
    COREO['subir-bajar-escaleras'] = (function () {
      var Z0 = -40, NT = 4, ANCHO = 92, XR = -(ANCHO / 2 - 4), AB = 84, P = {}, PEN = Math.atan(CO / HU);
      var yRail = function (z) { return AB + CO * (1 + entre((z - Z0) / HU, -0.5, NT - 1)); };
      var lados = { b: aLosLados(12), m: SUELTA };
      /* la mano «k» en la barandilla, «dz» por delante de la cadera (sin pasarse de donde acaba): el puño la abraza desde arriba */
      /* (la coge cerca del cuerpo, y con el codo detrás: el antebrazo tiene que cruzar la barandilla; si va a lo largo de ella, la mano
         deja de saber cómo cogerla y gira de golpe: 10-esqueleto.js, la mano en una barra)
         (nota 169) Y LA MUÑECA, FUERA DE LA BARANDILLA. La mano sigue al antebrazo, y el antebrazo iba casi a lo largo de la barandilla
         (subiendo, con el codo muy abierto: a 4 cm de su línea): el puño la cogía «de punta» y la muñeca quedaba metida en el tubo
         (a 2 cm de su eje en el codo de la barandilla y a 2,5 en toda la bajada: el antebrazo, 3,6 y 3,1 cm dentro). Ahora la mano
         se ladea 30° hacia la barandilla (la muñeca, hacia el meñique: «lat»), que es como se coge un pasamanos que va al lado, y
         al subir el codo va recogido junto al costado: la muñeca queda a más de 5 cm del eje del tubo (el antebrazo ya no lo toca:
         0,1 y 0,3) y el puño sigue en él (conPuno: con la mano ladeada, el puño ya no está en la línea del antebrazo) */
      var LADEA = 30, alRail = function (Q, k, dz) {
        var z = Math.max(Q.pel[2] + dz, Z0 - 4), d = (z - Z0) / HU, sl = PEN * entre((NT - 0.6 - d) / 0.8, 0, 1), m = {};
        m['m' + k] = { tipo: 'puno', barra: [0, Math.sin(sl), Math.cos(sl)], palma: [0, -Math.cos(sl), Math.sin(sl)], lat: k === 'd' ? LADEA : -LADEA }; m['m' + otro(k)] = SUELTA;
        return conPuno(sobre(sobre(Q, lados), m), [XR, yRail(z) + 0.4, z], k === 'd' ? [0, -0.6, -0.8] : [-0.25, -0.2, 1], 'b' + k);
      };
      var zA = tobSube(Z0, NT, 0), zT = tobSube(Z0, NT, NT), yT = NT * CO, pie0 = function (z, alto) { return { suelo: [9, z], abre: 4, alto: alto || 0 }; };
      var de = { pel: [0, PIE - 0.5, zA], p: pie0(zA) };
      P.a = alRail(de, 'd', 26); P.s0 = sobre(de, lados);
      var sube = subirAndando(P, 'u', Z0, NT, { brazos: function (Q) { return alRail(Q, 'd', 26); }, clavos: ['md'] });
      /* arriba: suelta la barandilla, da media vuelta (por su derecha: de cara a la cámara) y la coge con la izquierda */
      P.t0 = sobre({ pel: [0, yT + PIE - 0.5, zT], p: pie0(zT, yT) }, lados);
      P.b0 = sobre({ pel: [0, yT + PIE - 0.5, zT], giro: [-180, 0, 0], pi: { suelo: [-9, zT], abre: 4, alto: yT }, pd: { suelo: [9, zT], abre: 4, alto: yT } }, lados);
      var giraArriba = mediaGiro(P, 'g', 0, -1, zT, yT, lados, 'b0');
      P.b1 = alRail(P.b0, 'i', -8);
      var baja = bajarAndando(P, 'd', Z0, NT, { brazos: function (Q) { return alRail(Q, 'i', -8); }, clavos: ['mi'] });
      /* abajo: suelta, y media vuelta (por su izquierda: otra vez de cara a la cámara) hasta quedar como empezó */
      P.e0 = sobre({ pel: [0, PIE - 0.5, zA], giro: [180, 0, 0], pi: { suelo: [-9, zA], abre: 4 }, pd: { suelo: [9, zA], abre: 4 } }, lados);
      var giraAbajo = mediaGiro(P, 'h', 180, 1, zA, 0, lados, 's0');
      var rep = sube.concat([['ufin', 0.3, null, T2.concat(['md'])], ['t0', 0.4, 'suave', T2]], giraArriba, [['b1', 0.45, 'suave', T2]], baja,
        [['dfin', 0.25, null, T2.concat(['mi'])], ['e0', 0.4, 'suave', T2]], giraAbajo, [['a', 0.5, 'suave', T2], ['a', 0.4, null, T2.concat(['md'])]]);
      var T = 0; rep.forEach(function (q) { T += q[1]; });
      return {
        vista: [[-80, 9], [-136, 14]], sinCuenta: true, clavos: T2, enBola: T2, zoom: 0.98,
        material: [escalera(Z0, NT, { ancho: ANCHO, baranda: -1, altoBaranda: AB, rellano: 62 })],
        posturas: P, inicio: 'a', encuadra: ['a', 'ufin', 'b0'],
        rep: rep,
        pasos: [{ rep: 0, dura: Math.ceil(T * 10) / 10 + 0.3 }, 'rep']
      };
    })();

    /* A ZANCADAS, de «salto» en «salto» peldaños (1: corriendo; 2: de dos en dos, con vuelo): cada zancada cae sobre la parte de delante
       del pie (l), empuja hasta estirar la pierna (p) y, de dos en dos, vuela (v); los brazos, como al correr. Sale agachado un poco, del
       suelo (…r), y acaba de pie en el rellano (…fin) */
    function zancadasArriba(P, pre, Z0, nT, salto) {
      var dos = salto === 2, n = nT / salto, sec = [], lean = dos ? 20 : 24, i, k, kp, j, fj, yj, fp, yp, q;
      var tob = function (jj) { return jj <= 0 ? Z0 - 22 : jj >= nT ? Z0 + (nT - 1) * HU + 20 : Z0 + (jj - 1) * HU + 3; };
      var pon = function (nombre, qq, fi, dt, modo) { P[pre + nombre] = sobre(andando(1, qq), brazosCorre(fi, -fi)); sec.push([pre + nombre, dt, modo, T2]); };
      fp = tob(0);
      pon('r', { pel: [0, 78, fp - 3], lean: 22, pi: { f: fp }, pd: { f: fp } }, 0.6, dos ? 0.34 : 0.3, 'suave');
      /* el primer pie sale del suelo: sube a plomo hasta pasar de la altura del primer peldaño, y entonces va hacia delante */
      pon('q', { pel: [0, 80, fp + 3], lean: 22, pd: { f: fp, talon: 12 }, pi: { a: [CO + 16, fp - 2], cae: 0.3 } }, 0.3, 0.16, 'entra');
      for (i = 1; i <= n; i++) {
        k = i % 2 ? 'i' : 'd'; kp = otro(k); j = i * salto; fj = tob(j); yj = j * CO; fp = tob(j - salto); yp = (j - salto) * CO;
        var si = k === 'i' ? 1 : -1;     /* al caer sobre el pie izquierdo, el brazo derecho va delante (fi = −1) */
        q = { pel: [0, yp + (dos ? 90 : 84), fp + (dos ? 20 : 12)], lean: lean };
        q['p' + kp] = { f: fp, alto: yp, talon: dos ? 45 : 40 }; q['p' + k] = { a: [yj + (dos ? 18 : 23), fj - (dos ? 26 : 6)], cae: 0.18 };
        pon('p' + i, q, -si * 0.1, i === 1 ? (dos ? 0.2 : 0.14) : (dos ? 0.26 : 0.16), 'lineal');
        if (dos) {
          q = { pel: [0, yj + 70, (fp + fj) / 2 + 12], lean: 18 };
          q['p' + k] = { a: [yj + 24, fj - 6], cae: 0.1 }; q['p' + kp] = { a: [yp + 30, fp + 4], cae: 0.6 };
          pon('v' + i, q, -si * 0.55, 0.1, 'lineal');
        }
        q = { pel: [0, yj + (dos ? 66 : 70), fj - 2], lean: lean };
        /* (en el rellano, el pie de atrás queda más alto: tiene que pasar por encima de su canto) */
        q['p' + k] = { f: fj, alto: yj, talon: dos ? 15 : 18 }; q['p' + kp] = { a: [yj + (dos ? (j >= nT ? 26 : 10) : 22), fj - (dos ? (j >= nT ? 38 : 40) : 30)], cae: 0.6 };
        pon('l' + i, q, -si * 0.85, dos ? 0.12 : 0.14, 'lineal');
      }
      /* en el rellano: el pie de atrás llega junto al otro, y se queda de pie */
      q = { pel: [0, yj + 82, fj + 4], lean: 8 }; q['p' + k] = { f: fj, alto: yj }; q['p' + kp] = { a: [yj + 17, fj - 11], cae: 0.3 };
      pon('f', q, 0, 0.24, 'lineal');
      P[pre + 'fin'] = sobre(andando(1, { pel: [0, yj + PIE - 0.5, fj], pi: { f: fj, alto: yj }, pd: { f: fj, alto: yj } }), { b: aLosLados(12), m: SUELTA });
      sec.push([pre + 'fin', 0.34, 'sale', T2]);
      return sec;
    }

    /* (nota 173) SUBIR A ZANCADAS DE DOS EN DOS, DE UNA PIEZA. Con zancadasArriba(…, 2) cada zancada eran tres posturas (empuje,
       vuelo y caída) unidas en línea recta: en cada una la cadera cambiaba de velocidad de golpe (hasta 190 cm/s), y en la del vuelo la
       pierna de atrás no llegaba a donde se le pedía (82 cm de la cadera al tobillo; la pierna mide 78): iba recta del todo, y al
       soltarla la rodilla daba 5 cm atrás y 8 adelante en dos cuadros (746 cm/s: el tirón de la ficha 783 de la auditoría V13).
       Ahora la zancada sale de unas cuentas, como el trote (carrera, más arriba), y se saca una postura cada 5 o 6 centésimas:
       · la cadera avanza a velocidad constante (dos huellas por zancada) y sube como lo que es: en el vuelo, algo que cae (despega
         subiendo a 1,8 m/s y toca bajando a 0,4: en una escalera se pisa casi en lo más alto del vuelo); en el apoyo, empujada
         desde esa velocidad hasta la del despegue. Al empezar sale de parada (con su contramovimiento) y al acabar frena en 26 cm;
       · el pie apoyado gira sobre su bola (cae con el talón a 15°, cede y despega a 45°); el que va por el aire sigue una curva
         suave del despegue a la pisada, por encima de los cantos, y nunca queda más lejos de la cadera de lo que mide la pierna;
       · los brazos van como un péndulo, al revés que las piernas.
       tob(j): dónde pisa el tobillo en el peldaño j (a 3 cm del canto: se pisa con la parte de delante; en el suelo, a 22 cm de la
       escalera; en el rellano, a 20 de su canto). Devuelve la secuencia: de pie abajo (…r) a de pie en el rellano (…fin) */
    function zancadasDeDos(P, pre, Z0, nT) {
      var TF = 0.22, TS = 0.26, T0 = 0.36, TFIN = 0.6, TZ = TF + TS, n = nT / 2, SUBE = 2 * CO;
      var VY1 = SUBE / TZ + G_CM * TF / 2, VY0 = VY1 - G_CM * TF, AS = (VY1 - VY0) / TS, DF = (VY1 + VY0) / 2 * TF;   /* despega subiendo a VY1 y toca a VY0 */
      var VZ = 2 * HU / TZ, ZP = 18.5, YP = 90;                 /* a cuánto avanza; y dónde va la cadera al despegar: por delante del tobillo que empuja y por encima de su peldaño */
      var tob = function (jj) { return jj <= 0 ? Z0 - 22 : jj >= nT ? Z0 + (nT - 1) * HU + 20 : Z0 + (jj - 1) * HU + 3; };
      var tp = function (i) { return T0 + (i - 1) * TZ; }, tl = function (i) { return tp(i) + TF; }, tN = tl(n), tFin = tN + TFIN;
      var z0 = tob(0), zN = z0 + ZP + VZ * (tN - T0), tFrena = 2 * (tob(nT) - zN) / VZ, yN = (nT - 2) * CO + YP + DF, yFin = nT * CO + PIE - 0.5;
      var uno = function (pts, w, m0, m1) { return porPuntos(pts, w, m0, m1)[0]; };
      /* la cadera: [y, z] y lo que se inclina */
      var cadera = function (t) {
        var i, s, u, z, y, lean = 20;
        if (t <= T0) { z = uno([[0, z0 - 3], [T0, z0 + ZP]], t, [0], [VZ]); y = uno([[0, 78], [T0, YP]], t, [0], [VY1]); lean = uno([[0, 22], [T0, 20]], t, [0], [0]); }
        else if (t >= tN) {
          u = t - tN; z = u >= tFrena ? tob(nT) : zN + VZ * u - VZ / tFrena * u * u / 2;
          y = uno([[tN, yN], [tFin, yFin]], Math.min(t, tFin), [VY0], [0]); lean = uno([[tN, 20], [tFin, 0]], Math.min(t, tFin), [0], [0]);
        } else {
          i = Math.min(n, Math.floor((t - T0) / TZ + 1e-9) + 1); s = t - tp(i); z = z0 + ZP + VZ * (t - T0);
          if (s <= TF) y = (2 * i - 2) * CO + YP + VY1 * s - G_CM * s * s / 2;
          else { u = s - TF; y = (2 * i - 2) * CO + YP + DF + VY0 * u + AS * u * u / 2; }
        }
        return { y: y, z: z, lean: lean };
      };
      /* el talón del pie apoyado: en el primer empuje (de parado), en una zancada y en el rellano, al acabar */
      var talon0 = function (t) { var u = entre(t / T0, 0, 1); return 45 * u * u * u; };
      var talon = function (u) { return uno([[0, 15], [0.09, 9], [TS, 45]], u, [-100], [300]); };
      var talonFin = function (u) { return u >= 0.2 ? 0 : uno([[0, 15], [0.2, 0]], u, [-100], [0]); };
      /* el pie por el aire, desde que despega del peldaño m (en «s» segundos): [y, z, lo que la punta mira al suelo] */
      /* (al despegar sale como iba girando sobre su bola, hacia delante, y sube casi a plomo: la punta, que mira al suelo, tiene que
         pasar de la altura del peldaño siguiente antes de adelantarse, o se mete en su contrahuella) */
      var Y45 = tobY(45), Z45 = D.bola - bolaZ(45), Y15 = tobY(15), Z15 = D.bola - bolaZ(15), SALE = [16, 81, 0], CAE = [-90, 55, 1];
      var FR = [0, 0.055, 0.2165, 0.4634, 0.7293, 0.9193, 1], TA = [0, 0.11, 0.22, 0.35, 0.48, 0.59, TF + TZ], YA = [Y45, 38, 60, 70, 86, 90, SUBE * 2 + Y15], CA = [0.71, 0.72, 0.6, 0.4, 0.2, 0.12, 0.26];
      var vuelo = function (m, s) {                                 /* de m a m + 4: una zancada entera por el aire */
        var L = tob(m + 4) - tob(m) + Z15 - Z45, pts = TA.map(function (ta, q) { return [ta, m * CO + YA[q], tob(m) + Z45 + L * FR[q], CA[q]]; });
        return porPuntos(pts, s, SALE, CAE);
      };
      var vuelo0 = function (t) {                                   /* el primer pie, del suelo al peldaño 2: sube a plomo hasta pasar de la altura del primer peldaño, y entonces va hacia delante */
        return porPuntos([[0, D.tobillo, z0, 0], [0.16, 33, z0 - 2, 0.3], [0.36, 52, z0 + 27, 0.18], [0.47, 58, z0 + 47, 0.1], [T0 + TF, SUBE + Y15, tob(2) + Z15, 0.26]], t, [0, 0, 0], CAE);
      };
      var TLL = 0.72, vueloFin = function (s) {                     /* el último, del peldaño nT − 2 al rellano, junto al otro: se posa plano y sin golpe */
        var m = nT - 2;
        return porPuntos([[0, m * CO + Y45, tob(m) + Z45, 0.71], [0.11, m * CO + 38, tob(m) + 15, 0.72], [0.22, m * CO + 58, tob(m) + 30, 0.6], [0.46, m * CO + 52, tob(m) + 62, 0.3], [TLL, nT * CO + D.tobillo, tob(nT), 0]], Math.min(s, TLL), SALE, [0, 0, 0]);
      };
      var enAire = function (v) { return { a: [v[0], v[1]], cae: entre(v[2], 0, 0.95) }; };
      /* cada pie, en el instante t: sus apoyos ([desde, hasta, peldaño]: el derecho empuja desde el suelo y la zancada c cae en el
         peldaño 2c, un pie cada vez) y, entre uno y otro, por el aire. En el instante justo en que pisa o despega cuenta como apoyado
         (el pie apoyado se dobla por la bola; el que va por el aire, no: de punta, la puntera se metería en el peldaño) */
      var apoyos = { i: [], d: [[-Infinity, tp(1), 0]] }, c;
      for (c = 1; c <= n; c++) apoyos[c % 2 ? 'i' : 'd'].push([tl(c), c < n ? tp(c + 1) : Infinity, 2 * c]);
      var pie = function (k, t) {
        var L = apoyos[k], q, a = null, hay = false;
        for (q = 0; q < L.length; q++) {
          if (t >= L[q][0] - 1e-6 && t <= L[q][1] + 1e-6) return L[q][2] <= 0 ? { f: z0, talon: talon0(Math.max(t, 0)) } : { f: tob(L[q][2]), alto: L[q][2] * CO, talon: L[q][2] >= nT ? talonFin(t - L[q][0]) : talon(entre(t - L[q][0], 0, TS)) };
          if (L[q][1] < t) a = L[q]; else hay = true;
        }
        if (!a) return enAire(vuelo0(t));
        if (hay) return enAire(vuelo(a[2], t - a[1]));
        return t - a[1] >= TLL ? { f: tob(nT), alto: nT * CO } : enAire(vueloFin(t - a[1]));
      };
      /* los brazos: un péndulo, con el brazo contrario delante al pisar; de parado, desde donde espera, y al acabar, a media altura */
      var W = Math.PI / TZ, pendulo = function (t) { return -0.85 * Math.cos(W * (t - tl(1))); };
      var brazos = function (t) {
        if (t <= T0) return uno([[0, 0.6], [T0, pendulo(T0)]], t, [0], [0.85 * W * Math.sin(W * (T0 - tl(1)))]);
        if (t >= tN) return uno([[tN, pendulo(tN)], [tFin, 0]], Math.min(t, tFin), [0], [0]);
        return pendulo(t);
      };
      var sec = [], antes = 0, pon = function (nombre, t, dt, modo) {
        var c = cadera(t), f = brazos(t);
        P[pre + nombre] = sobre(andando(1, { pel: [0, c.y, c.z], lean: c.lean, pi: pie('i', t), pd: pie('d', t) }), brazosCorre(f, -f));
        sec.push([pre + nombre, dt == null ? t - antes : dt, modo || 'lineal', T2]); antes = t;
      };
      var i, q, NE = 6, NF = 4, NS = 4, NP = 8;
      pon('r', 0, 0.34, 'suave');
      for (q = 1; q <= NE; q++) pon('e' + q, T0 * q / NE);
      for (i = 1; i <= n; i++) {
        for (q = 1; q <= NF; q++) pon((q === NF ? 'l' : q === NF / 2 ? 'v' : 'v' + q + '_') + i, tp(i) + TF * q / NF);
        if (i < n) for (q = 1; q <= NS; q++) pon((q === NS ? 'p' : 'a' + q + '_') + (i + 1), tl(i) + TS * q / NS);
      }
      for (q = 1; q <= NP; q++) pon('f' + q, tN + TFIN * q / NP);
      /* y, ya parado, baja los brazos */
      P[pre + 'fin'] = sobre(andando(1, { pel: [0, yFin, tob(nT)], pi: { f: tob(nT), alto: nT * CO }, pd: { f: tob(nT), alto: nT * CO } }), { b: aLosLados(12), m: SUELTA });
      sec.push([pre + 'fin', 0.4, 'suave', T2]);
      return sec;
    }

    /* el sprint escaleras arriba: tras calentar, busca una escalera al aire libre, como la grada de un estadio, y sube un tramo
       corriendo tan rápido como puede; vuelve al punto de partida y recupera caminando antes de volver a subir. Lo tercero es un aviso */
    COREO['sprint-escaleras'] = (function () {
      var Z0 = -90, NT = 6, P = {}, lados = { b: aLosLados(12), m: SUELTA }, zA = tobSube(Z0, NT, 0), zT = tobSube(Z0, NT, NT), yT = NT * CO;
      P.a = sobre({ pel: [0, PIE - 0.5, zA], p: { suelo: [9, zA], abre: 4 } }, lados);
      var sube = zancadasArriba(P, 'z', Z0, NT, 1);
      /* arriba, media vuelta (por su derecha: de cara a la cámara); y baja andando */
      P.b0 = sobre({ pel: [0, yT + PIE - 0.5, zT], giro: [-180, 0, 0], pi: { suelo: [-9, zT], abre: 4, alto: yT }, pd: { suelo: [9, zT], abre: 4, alto: yT } }, lados);
      var giraArriba = mediaGiro(P, 'g', 0, -1, zT, yT, lados, 'b0');
      var baja = bajarAndando(P, 'd', Z0, NT, { brazos: function (Q) { return sobre(Q, lados); } });
      var giraAbajo = mediaGiro(P, 'h', 180, 1, zA, 0, lados, 'a');
      var s1 = [['a', 0.6, null, T2]].concat(sube, [['zfin', 0.5, null, T2]], giraArriba), s2 = [['b0', 0.4, null, T2]].concat(baja, [['dfin', 0.35, null, T2]], giraAbajo);
      var dur = function (s) { var t = 0; s.forEach(function (q) { t += q[1]; }); return Math.ceil(t * 10) / 10 + 0.3; };
      return {
        vista: [[-80, 9], [-138, 14]], clavos: T2, enBola: T2, zoom: 0.98,
        material: [escalera(Z0, NT, { ancho: 130, rellano: 62 })],
        posturas: P, inicio: 'a', encuadra: ['a', 'zfin', 'zl3'],
        pasos: [{ sec: s1, desde: 'a', dura: dur(s1) }, { sec: s2, desde: 'b0', dura: dur(s2) }, 'nota']
      };
    })();

    /* subir escaleras de dos en dos: calienta antes trotando en el sitio (o subiendo caminando un tramo); cuando subir caminando le
       resulta fácil, sube a zancadas saltando los escalones de dos en dos. Lo tercero es un aviso */
    COREO['subir-escaleras-de-dos-en-dos'] = (function () {
      var Z0 = -78, NT = 6, P = {}, lados = { b: aLosLados(12), m: SUELTA }, zA = tobSube(Z0, NT, 0), k;
      /* el trote en el sitio, al pie de la escalera: sale de parado y acaba parado (de golpe, al cambiar de paso, las manos se quedaban clavadas en el aire) */
      var J = tramo({ claves: [[0, QUIETO], [0.3, QUIETO], [0.7, EN_SITIO], [5.0, EN_SITIO], [5.4, QUIETO], [9, QUIETO]], pies: PIES_JUNTOS, primero: 'd', sale: 0.3, n: 21, parar: true, fin: 6.0, pre: 'j',
        /* los dos últimos pasos acaban planos y donde empezó: de ahí sale hacia la escalera */
        retoca: function (q, e, i, n) { if (i >= n - 2) { q.th = [e.thL, e.thM, 0]; q.k = [e.kL, e.kM, 5]; q.queda = [q.lado === 'i' ? 9 : -9, 0]; } } });
      for (k in J.P) P[k] = corrida(J.P[k], [0, zA]);
      var sube = zancadasDeDos(P, 'z', Z0, NT), s2 = [[J.fin, 0.5, null, T2]].concat(sube);
      var dur = function (s) { var t = 0; s.forEach(function (q) { t += q[1]; }); return Math.ceil(t * 10) / 10 + 0.3; };
      return {
        vista: [[-80, 9], [-138, 14]], clavos: T2, enBola: T2, zoom: 0.98, sinDemora: true,
        material: [escalera(Z0, NT, { ancho: 130, rellano: 62 })],
        posturas: P, inicio: J.ini, encuadra: [J.ini, 'zfin', 'zv2'],
        pasos: [{ sec: J.sec, desde: J.ini, dura: 6.3 }, { sec: s2, desde: J.fin, dura: dur(s2) }, 'nota']
      };
    })();

    /* el salto hacia delante desde el primer escalón: de pie y erguido en el escalón más bajo, de cara al pie de la escalera (que le
       queda detrás) y con los pies al ancho de los hombros, lleva la cadera abajo y atrás doblando las rodillas; con el abdomen activo,
       salta hacia delante desde el escalón con los dos pies; al caer, dobla las rodillas para amortiguar y las mantiene alineadas con los
       pies. Para repetir da media vuelta, vuelve andando, sube al escalón y se vuelve otra vez. Lo cuarto es un aviso. (Las posturas
       del salto, las del salto horizontal: 78-cuadriceps.js) */
    COREO['salto-desde-primer-escalon'] = (function () {
      var H = CO, ZP = -19, L = 80, X = 13, P = {}, q = deTalon(48), q2 = deTalon(26), lados = { b: aLosLados(12), m: SUELTA };
      var pies = function (z, t, alto) { return { suelo: [X, z], abre: 5, talon: t || 0, alto: alto || 0, polo: [0.12, 0.1, 1] }; }, br = function (e, c) { return { b: { e: e, z: e < 0 ? -6 : 7, g: 0, c: c == null ? 16 : c }, m: SUELTA }; };      /* el codo, siempre algo doblado (16°): casi estirado, al pasar el brazo por la vertical la mano giraba de golpe (47° en un cuadro) */
      P.a = sobre({ pel: [0, PIE + H - 0.4, ZP], p: pies(ZP, 0, H) }, lados);
      P.b = sobre({ pel: [0, H + 60, ZP - 17], giro: [0, 38, 0], cab: [-32, 0, 0], p: pies(ZP, 0, H) }, br(-44, 14));
      P.m = sobre({ pel: [0, H + 74, ZP + 2], giro: [0, 33, 0], cab: [-27, 0, 0], p: pies(ZP, 22, H) }, br(6));
      P.d = sobre({ pel: [0, PIE + H + q[1] - 6, ZP + q[0] + 13], giro: [0, 24, 0], cab: [-18, 0, 0], p: pies(ZP, 48, H) }, br(62));
      P.v = sobre({ pel: [0, PIE + H + 6, ZP + L * 0.5], giro: [0, 16, 0], col: [6, 0, 0], cab: [-10, 0, 0], p: { e: 46, z: 3, c: 78 }, t: { tob: 12 } }, br(120, 12));
      P.w = sobre({ pel: [0, PIE - 2, ZP + L - 26], giro: [0, 24, 0], col: [8, 0, 0], cab: [-18, 0, 0], p: { e: 58, z: 3, c: 40 }, t: { tob: 10 } }, br(130, 14));
      P.c = sobre({ pel: [0, 74, ZP + L - 15 + q2[0]], giro: [0, 26, 0], cab: [-21, 0, 0], p: pies(ZP + L, 26) }, br(100, 18));
      P.l = sobre({ pel: [0, 54, ZP + L - 20], giro: [0, 42, 0], col: [3, 0, 0], cab: [-35, 0, 0], p: pies(ZP + L) }, br(64, 22));
      P.e = sobre({ pel: [0, PIE - 0.4, ZP + L], p: pies(ZP + L) }, lados);
      /* la vuelta: media vuelta (por su derecha: de cara a la cámara), dos pasos, sube al escalón y se vuelve sobre él */
      var ZL = ZP + L, G = { sep: X }, cara = function (qq) { return sobre(andando(-1, qq), lados); };
      P.er = sobre({ pel: [0, PIE - 0.4, ZL], giro: [-180, 0, 0], pi: pieGirado(180, 1, ZL, 0, G), pd: pieGirado(180, -1, ZL, 0, G) }, lados);
      var gira1 = mediaGiro(P, 'g', 0, -1, ZL, 0, lados, 'er', G);
      P.k1 = cara({ pel: [1.5, PIE - 1, -ZL + 7], lean: 3, pi: { f: -ZL, l: X }, pd: { a: [16, -ZL + 18], l: 11, cae: 0.2 } });
      P.k2 = cara({ pel: [0, PIE - 2, -ZL + 17], lean: 4, pi: { f: -ZL, l: X, talon: 20 }, pd: { f: -ZL + 31, l: 10 } });
      P.k3 = cara({ pel: [-1.5, PIE - 1, -ZL + 29], lean: 5, pd: { f: -ZL + 31, l: 10 }, pi: { a: [H + 20, -28], l: 10, cae: 0.3 } });
      P.k4 = cara({ pel: [0, 84, -ZL + 31 + 16], lean: 9, pd: { f: -ZL + 31, l: 10, talon: 14 }, pi: { f: 5, l: 10, alto: H } });
      P.k5 = cara({ pel: [1.5, H + 78, -1], lean: 7, pi: { f: 5, l: 10, alto: H }, pd: { a: [36, -ZL + 30], l: 10, cae: 0.3 } });
      P.k6 = cara({ pel: [1, H + 84, 4], lean: 4, pi: { f: 5, l: 10, alto: H }, pd: { a: [H + 17, -5], l: 10, cae: 0.2 } });
      var GE = { sep: 10, ade: 6 }, ZC = -11;      /* gira sobre la mitad del pie: de cara a la escalera, los tobillos a 5 cm del canto; de espaldas, a 17 */
      P.es = sobre({ pel: [0, H + PIE - 0.5, -5], giro: [180, 0, 0], pi: pieGirado(180, 1, ZC, H, GE), pd: pieGirado(180, -1, ZC, H, GE) }, lados);
      var gira2 = mediaGiro(P, 'h', 180, 1, ZC, H, lados, 'a', GE);
      /* agachado se queda 0,65 s antes de saltar: el segundo paso entra aquí en la repetición (rep: 0.7) viniendo de esa misma postura, y el
         Director tarda 0,6 s en pasar de lo que había a la repetición; si en ese rato ya estuviera saltando, el despegue saldría a medias
         (los pies se hundían 3 cm en el peldaño) */
      var salto = [['b', 0.7, 'suave', T2], ['b', 0.65, null, T2], ['m', 0.16, 'entra', T2], ['d', 0.1, 'lineal', T2], ['v', 0.24, 'sale', NADA], ['w', 0.2, 'lineal', NADA], ['c', 0.13, 'entra', NADA], ['l', 0.3, 'sale', T2], ['e', 0.8, 'suave', T2], ['e', 0.35, null, T2]];
      var vuelve = gira1.concat([['er', 0.2, null, T2], ['k1', 0.3, 'entra', T2], ['k2', 0.3, 'sale', T2], ['k3', 0.32, 'entra', T2], ['k4', 0.3, 'sale', T2], ['k5', 0.24, 'entra', T2], ['k6', 0.26, 'lineal', T2], ['es', 0.24, 'sale', T2], ['es', 0.15, null, T2]], gira2, [['a', 0.45, null, T2]]);
      return {
        vista: [[-78, 10], [-36, 12]], rastro: 'pel', esfuerzo: [2, 3, 7], zoom: 0.96, clavos: T2, enBola: T2,
        material: [['escalera', { en: [0, 0], sentido: -1, n: 3, huella: HU, contra: CO, ancho: 96, rellano: 44 }]],
        posturas: P, inicio: 'a', encuadra: ['a', 'e', 'v'],
        rep: salto.concat(vuelve),
        pasos: [{ sec: [['a', 0.6, null, T2], ['b', 1.0, 'suave', T2]], desde: 'a' }, { rep: 0.7 }, 'rep', 'nota']
      };
    })();

    /* caminar pasando por encima de pequeños obstáculos: pone en el suelo unos obstáculos de 10-15 cm de alto, como cajas de zapatos;
       camina pasando por encima de ellos sin pisarlos y, al llegar al final del recorrido, vuelve a empezar. Lo tercero es un consejo
       (tener al lado una mesa o una barandilla). Camina sin moverse del sitio, como en las carreras: lo que pasa son las cajas, una
       entre cada dos huellas; el pie sube pronto, pasa alto y baja tarde */
    COREO['caminar-sobre-obstaculos'] = (function () {
      var PASA = estilo(ANDA, {
        v: 72, a: 25, b: 26, tf: -0.07, tcMax: 1.3, kO: 40, thO: 46, p2: 0.6,
        w1: 0.16, e1: 2, r1: 22, w2: 0.36, zh: -12, yh: 33, w3: 0.6, zm: 12, ym: 34, w4: 0.84, zf: 2, yf: 21, psi1: 36, psiH: 16, psiM: 0, psiPre: -8, vy0: 90, vy1: -70,
        lean: 3, cabG: 12, aF: 14, aB: -10, cF: 34, cB: 24, sway: 2.2
      });
      var W = vuelta([[0, PASA]], { zancadas: 4 }), H = W.huellas, cajas = [], i;
      for (i = 1; i <= 3; i++) cajas.push([(H[i][1] + H[i + 1][1]) / 2, 0, 18, 32, 12]);
      var P = {}, k; for (k in W.P) P[k] = W.P[k];
      P.de = { pel: [0, PIE - 0.4, 0], cab: [9, 0, 0], p: { suelo: [9, 0], abre: 6 }, b: aLosLados(10), m: SUELTA };
      /* (nota 81) «Póngase al lado de una mesa o una barandilla para apoyarse cuando lo necesite»: la barandilla, a lo largo del camino y a
         su izquierda (al otro lado de la cámara); los postes pasan con el suelo. No la toca */
      var pista = W.pista({ cajas: cajas, marcas: 0, baranda: { x: 54, alto: 92 } }); pista[1].av.de = [0, 0];
      return {
        /* (la repetición sale de su primera postura, que es la de inicio; de pie, «de», solo está en el primer paso) */
        vista: [[-74, 12], [-30, 15]], clavos: [], zoom: 0.84, sinCuenta: true, posturas: P, inicio: W.ini, encuadra: ['de'], rep: W.sec, material: [pista],
        pasos: ['de', 'rep', 'nota']
      };
    })();

    /* ══════════════════════════════ EN LA ARENA ══════════════════════════════ */

    /* el paso del cangrejo en la arena: sentado en la arena mirando hacia el punto de salida (la raya, que le queda delante), con las
       rodillas dobladas y las manos apoyadas bajo los hombros; eleva la cadera del suelo todo lo que puede; y se desplaza tirando con la
       parte de atrás de los muslos y empujando con los brazos, con pasos cortos y rápidos, hasta el final del recorrido y vuelta. Va
       hacia atrás (de espaldas a donde va) y vuelve hacia delante, sin darse la vuelta; cada vez se mueven una mano y el pie contrario,
       por el aire (…m), y la cadera va con ellos. Las manos, como en los fondos en el suelo (76-triceps.js): los dedos, hacia delante */
    COREO['cangrejo-arena'] = (function () {
      var K4 = ['mi', 'md', 'ti', 'td'], ZH = -16.3, ZF = 62, ZP = 26.2, S = 14, N = 6, P = {};
      var PIE_AIRE = { punta: [0, -0.08, 0.997], arriba: [0, 0.997, 0.08] };
      /* la postura con la cadera en zp y cada mano y cada pie en su sitio (en z); arriba: los que van por el aire ('mi', 'td'…) */
      var con = function (zp, z, arriba_) {
        var up = function (n) { return (arriba_ || []).indexOf(n) >= 0; };
        var Q = { pel: [0, 42, zp], giro: [0, -78, 0], cab: [40, 0, 0] };
        /* la mano que va por el aire sube 7,5 cm: a menos de 6, abierta y con la palma hacia el suelo, parecería que se queda sin apoyar */
        Q.bi = { a: [19, ALTO_MUN + (up('mi') ? 7.5 : 0), z.mi], polo: [0.12, 0.3, -1] }; Q.bd = { a: [-19, ALTO_MUN + (up('md') ? 7.5 : 0), z.md], polo: [-0.12, 0.3, -1] };
        /* la mano, de plano y con los dedos hacia delante: apoyada, o igual de plana por el aire (así se posa plana) */
        ['i', 'd'].forEach(function (k) { var g = manoHacia(Q, k, [0, 0, 1], [0, -1, 0], 'abierta'); Q['m' + k] = up('m' + k) ? g : une(g, EN_SUELO); });
        Q.pi = up('ti') ? { a: [9, D.tobillo + 6, z.ti], polo: [0.1, 1, 0.3] } : { suelo: [9, z.ti], abre: 4, polo: [0.1, 1, 0.3] };
        Q.pd = up('td') ? { a: [-9, D.tobillo + 6, z.td], polo: [-0.1, 1, 0.3] } : { suelo: [-9, z.td], abre: 4, polo: [-0.1, 1, 0.3] };
        if (up('ti')) Q.ti = PIE_AIRE; if (up('td')) Q.td = PIE_AIRE;
        return Q;
      };
      var z0 = { mi: ZH, md: ZH, ti: ZF, td: ZF };
      P.sen = { pel: [0, 11.5, 0], giro: [0, -22, 0], cab: [8, 0, 0], p: { suelo: [9, ZF], abre: 4, polo: [0.1, 1, 0.3] }, b: { a: [19, ALTO_MUN, ZH], polo: [0.12, 0.3, -1] }, m: EN_SUELO };
      P.mesa = con(ZP, z0);
      /* los pasos: hacia atrás (dir = −1) y de vuelta (dir = 1); en cada uno, una mano y el pie contrario */
      var z = { mi: ZH, md: ZH, ti: ZF, td: ZF }, zp = ZP, rep = [], n = 0;
      var paso = function (dir, mano, pie) {
        var zm = { mi: z.mi, md: z.md, ti: z.ti, td: z.td }, nombre = 'c' + (++n);
        zm[mano] += dir * S / 2; zm[pie] += dir * S / 2;
        P[nombre + 'm'] = con(zp + dir * S / 4, zm, [mano, pie]);
        z[mano] += dir * S; z[pie] += dir * S; zp += dir * S / 2;
        P[nombre] = con(zp, { mi: z.mi, md: z.md, ti: z.ti, td: z.td });
        rep.push([nombre + 'm', 0.15, 'entra', K4], [nombre, 0.15, 'sale', K4]);
      };
      var i;
      for (i = 0; i < N; i++) paso(-1, i % 2 ? 'mi' : 'md', i % 2 ? 'td' : 'ti');
      rep.push([rep[rep.length - 1][0], 0.4, null, K4]);
      for (i = 0; i < N; i++) paso(1, i % 2 ? 'md' : 'mi', i % 2 ? 'ti' : 'td');
      rep[rep.length - 1][0] = 'mesa'; delete P['c' + n];
      rep.push(['mesa', 0.45, null, K4]);
      return {
        vista: [[-70, 16], [-24, 24]], rastro: 'pel', clavos: K4, zoom: 0.96, sinCuenta: true,
        material: [['pista', { rayas: [{ en: ZF + 34, largo: 130 }], marcas: 0 }]],
        posturas: P, inicio: 'mesa', encuadra: ['sen', 'mesa', 'c' + N],
        rep: rep,
        pasos: ['sen', { sec: [['mesa', 1.2, 'empuje', K4]], desde: 'sen' }, 'rep']
      };
    })();
    /* el paso del cangrejo bajando escaleras: sentado en lo alto de la escalera (en el peldaño de debajo del rellano), con los pies dos
       escalones más abajo y separados al ancho de los hombros, y las manos atrás, en el escalón de arriba; eleva despacio la cadera
       apretando los glúteos; y baja los escalones moviendo a la vez el brazo y la pierna contrarios, empujando con las manos contra el
       escalón para que los hombros no suban. Lo cuarto es un consejo (hace falta buen equilibrio).
       Cada vez bajan un peldaño una mano y el pie contrario, por el aire (…m: primero pasan el canto y después bajan a plomo). Al bajar
       la primera pareja el cuerpo baja casi el peldaño entero (16 de 17 cm): la pierna que se adelanta no llega a un escalón 28 cm más
       allá y 17 más abajo si la cadera no va tras ella; con la segunda solo avanza */
    COREO['cangrejo-bajando-escaleras'] = (function () {
      var K4 = ['mi', 'md', 'ti', 'td'], ZP = 70, NT = 5, XM = 21, XF = 17, P = {}, PIE_AIRE = { punta: [0, -0.08, 0.997], arriba: [0, 0.997, 0.08] };
      var canto = function (j) { return ZP - HU * (j - 1); };                 /* el canto de delante del peldaño j */
      /* (nota 169) LAS MANOS Y LOS PIES, CERCA DEL CANTO de su peldaño: la muñeca, a 11 cm de él (antes, a 18), y el tobillo, a 13 (antes,
         a 20: el talón, a 2 cm de la contrahuella; ahora la bola del pie pisa el canto y la punta asoma 5 cm, que es como se baja una
         escalera). Con el pie pegado a la contrahuella, la espinilla, que sube hacia atrás hasta la rodilla, cruzaba el canto del
         peldaño de arriba (lo tenía 8 cm detrás del tobillo y 9 por encima): 1,6 cm dentro sentado, 1,3 en el cangrejo, y 6,0 la
         pierna estirada que acaba de bajar (xb, yb), con el muslo 2,0; y, sentado, la espalda se metía 1,4 en el canto del rellano.
         El cuerpo entero va esos 7 cm más adelante (z0 sale de zMano): brazos y piernas dan de sí lo mismo que antes */
      var zMano = function (j) { return canto(j) - 11; }, zPie = function (j) { return j > 0 ? canto(j) - 13 : ZP + 15; };
      /* la cadera, en [y, z]; cada mano y cada pie, en su peldaño (m: { i, d }, p: { i, d }) o por el aire (aire: { mi: [z, y], td: [z, y]… }) */
      var con = function (y, z, m, p, aire, extra) {
        var Q = sobre({ pel: [0, y, z], giro: [0, -24, 0], cab: [18, 0, 0], hom: [-1.5, 0] }, extra || {});
        aire = aire || {};
        ['i', 'd'].forEach(function (k) {
          var sg = k === 'i' ? 1 : -1, am = aire['m' + k], ap = aire['t' + k];
          Q['b' + k] = { a: am ? [sg * XM, am[1], am[0]] : [sg * XM, CO * m[k] + ALTO_MUN, zMano(m[k])], polo: [0.12 * sg, 0.3, -1] };
          Q['p' + k] = ap ? { a: [sg * XF, ap[1], ap[0]], polo: [0.1 * sg, 1, 0.3] } : { suelo: [sg * XF, zPie(p[k])], abre: 4, alto: CO * p[k], polo: [0.1 * sg, 1, 0.3] };
          if (ap) Q['t' + k] = PIE_AIRE;
        });
        /* las manos, de plano y con los dedos hacia fuera: la mano que se queda atrás, en el peldaño de arriba, tiene el hombro por delante
           y más abajo, y con los dedos hacia delante la muñeca tendría que doblarse 108° (al soltarla, giraba de golpe) */
        ['i', 'd'].forEach(function (k) { var d = [k === 'i' ? 1 : -1, 0, 0], g = manoHacia(Q, k, d, [0, -1, 0], 'abierta'); Q['m' + k] = aire['m' + k] ? g : une(g, apoyada(d)); });
        return Q;
      };
      var H0 = NT, dos = function (j) { return { i: j, d: j }; };
      var y0 = function (H) { return CO * H + 8; }, z0 = function (H) { return zMano(H) + 32; };
      /* sentado en el peldaño H0 − 1: primero, con las manos en los muslos; después van atrás, al rellano (m: de camino, por el aire) */
      var sentado = { giro: [0, -13, 0], cab: [6, 0, 0], hom: [0, 0] }, YS = CO * (H0 - 1) + 11.5, ZS = z0(H0) - 4;
      P.s0 = enSusMuslos({ pel: [0, YS, ZS], giro: [0, -4, 0], col: [8, 0, 0], cab: [2, 0, 0], pi: { suelo: [XF, zPie(H0 - 3)], abre: 4, alto: CO * (H0 - 3), polo: [0.1, 1, 0.3] }, pd: { suelo: [-XF, zPie(H0 - 3)], abre: 4, alto: CO * (H0 - 3), polo: [-0.1, 1, 0.3] } });
      /* (nota 169) «sm» ya no es una postura de paso cerca del rellano: es LEVANTAR LAS MANOS de los muslos (a la altura del pecho y a
         los lados, sin mover el tronco); desde ahí van atrás y bajan al rellano de un solo gesto, por encima de su canto (más bajas,
         la muñeca lo rozaba al pasar: 2,0 cm). Antes iban derechas del muslo a un punto junto al rellano: la mano echaba a andar
         hacia atrás a ras del muslo y la cadera, el Director la apartaba, y la muñeca daba un tirón al arrancar (78 cm/s en un cuadro) */
      P.sm = con(YS, ZS, dos(H0), dos(H0 - 3), { mi: [ZS + 16, YS + 28], md: [ZS + 16, YS + 28] }, { giro: [0, -4, 0], col: [8, 0, 0], cab: [2, 0, 0], hom: [0, 0] });
      P.sen = con(YS, ZS, dos(H0), dos(H0 - 3), null, sentado);
      /* un peldaño: de las manos en H (los pies, en H − 3) a las manos en H − 1; n: cómo se llaman sus posturas */
      var sec = [], PAUSA = 0.28;
      var peldano = function (H, n) {
        /* (nota 169) la mano y el pie que van por el aire suben algo más antes de pasar el canto (la muñeca, 10 cm; el tobillo, 9; eran 6 y
           5,5): al despegar, las puntas de los dedos rozaban el peldaño (1,0 cm; 1,6 con la mano más cerca del canto) y la suela, su canto (0,6) */
        var F = H - 3, y = y0(H), z = z0(H), arriba_ = CO * H + ALTO_MUN + 10, pieAlto = CO * F + D.tobillo + 9;
        /* (nota 169) la cadera, algo más adelante y más baja en «a» (−9, +12; era −7, +9: la pierna que se adelanta ya no va recta del
           todo) y en «b» (−17, +23; era −16, +20): la pierna que acaba de bajar queda con la rodilla un poco doblada hacia arriba
           (75 de sus 78 cm) y pasa por encima del canto en vez de ir tendida a través de él; y «c», a su altura (−17, +25,5) */
        P[n + 'a'] = con(y - 9, z + 12, dos(H), dos(F), { md: [zMano(H) + 20, arriba_], ti: [zPie(F) + 30, pieAlto] });
        P[n + 'b'] = con(y - 17, z + 23, { i: H, d: H - 1 }, { i: F - 1, d: F });
        P[n + 'c'] = con(y - 17, z + 25.5, { i: H, d: H - 1 }, { i: F - 1, d: F }, { mi: [zMano(H) + 20, arriba_], td: [zPie(F) + 30, pieAlto] });
        P[n + 'd'] = con(y - 17, z + 28, dos(H - 1), dos(F - 1));
        /* (nota 169) dos gestos, cada uno en su tiempo («suave» y «suave»): levanta la mano y el pie, y los posa. Eran «entra» y «sale»
           seguidos, y arriba, donde el camino tuerce de subir a bajar, la mano y el pie torcían a toda velocidad (la muñeca cambiaba
           146 cm/s en un cuadro) */
        sec.push([n + 'a', 0.55, 'suave', ['mi', 'td']], [n + 'b', 0.6, 'suave', ['mi', 'td']], [n + 'b', PAUSA], [n + 'c', 0.55, 'suave', ['md', 'ti']], [n + 'd', 0.6, 'suave', ['md', 'ti']], [n + 'd', PAUSA]);
      };
      P.up = con(y0(H0), z0(H0), dos(H0), dos(H0 - 3));
      peldano(H0, 'x'); peldano(H0 - 1, 'y');
      return {
        vista: [[-62, 14], [-22, 22]], rastro: 'pel', clavos: K4, clavosEn: { s0: ['ti', 'td'] }, zoom: 0.8,
        material: [escalera(ZP, NT, { sentido: -1, rellano: 64, ancho: 104 })],
        posturas: P, inicio: 's0', encuadra: ['s0', 'up', 'yd'],
        /* (nota 169) las manos van atrás en dos gestos («suave» y «suave»: las levanta de los muslos y, después, las lleva al rellano);
           con «entra» y «sale» seguidos torcían de golpe en la postura de paso (el codo cambiaba 102 cm/s en un cuadro) */
        pasos: [{ sec: [['s0', 1.2, null, T2], ['sm', 0.55, 'suave', T2], ['sen', 1.05, 'suave', T2]], desde: 's0' },
                { sec: [['up', 1.9, 'suave']], desde: 'sen' },
                { sec: [['up', 0.6]].concat(sec), desde: 'up' },
                'nota']
      };
    })();

    /* ── ir y volver por la arena (bloque 19) ── La misma postura, dada la vuelta (180°) alrededor de la vertical que pasa por [0, cz]; y
       la media vuelta en el sitio (los pies, a «r» del centro; giran con el cuerpo), de mirar a «de» grados a mirar a «de» + 180.
       (Nota 84) sentido −1: la da por el otro lado, de «de» a «de» − 180. Estos van y vuelven con la cámara a su derecha (−X): la primera
       media vuelta, de 0 a −180 pasando por −90, de cara a ella; la segunda, de 180 a 360 por 270, que es otra vez de cara a −X. Y a la
       vuelta la cámara cambia de lado (idaYVuelta, 70-coreografias.js) */
    function dadaLaVuelta(Q, cz) {
      var R = {}, k, pt = function (a) { return [-a[0], a[1], 2 * cz - a[2]]; }, vec = function (v) { return [-v[0], v[1], -v[2]]; };
      for (k in Q) R[k] = Q[k];
      if (Q.p) { delete R.p; R.pi = Q.p; R.pd = reflejo(Q.p); }
      R.pel = pt(Q.pel || [0, PIE, 0]); R.giro = [(Q.giro ? Q.giro[0] : 0) + 180, Q.giro ? Q.giro[1] : 0, Q.giro ? Q.giro[2] : 0];
      ['pi', 'pd'].forEach(function (q) {
        var a = R[q], n = {}, j; if (!a) return;
        for (j in a) n[j] = a[j];
        if (a.suelo) { n.suelo = [-a.suelo[0], 2 * cz - a.suelo[1]]; if (a.rumbo != null) n.rumbo = a.rumbo + 180; }
        if (a.a) n.a = pt(a.a);
        if (a.polo) n.polo = vec(a.polo);
        R[q] = n;
      });
      ['ti', 'td'].forEach(function (q) { var a = Q[q]; if (a && a.punta) R[q] = { punta: vec(a.punta), arriba: vec(a.arriba), flex: a.flex }; });
      return R;
    }
    function vueltaEn(P, pre, cz, r, de, extra, llega, seg, sentido) {
      [60, 120].forEach(function (g, i) {
        g *= sentido === -1 ? -1 : 1;
        var t = (de + g) * RAD, c = Math.cos(t), sn = Math.sin(t);
        P[pre + (i + 1)] = sobre({ pel: [0, PIE - 1, cz], giro: [de + g, 0, 0], pi: { suelo: [r * c, cz - r * sn], abre: 6 }, pd: { suelo: [-r * c, cz + r * sn], abre: 6 } }, extra || {});
      });
      var d = (seg || 0.7) / 5;
      return [[pre + '1', 2 * d, 'entra', T2], [pre + '2', d, 'lineal', T2], [llega, 2 * d, 'sale', T2]];
    }
    /* unas piedrecillas quietas a los lados del tramo (z de z0 a z1): para que se vea que avanza */
    function piedras(z0, z1) {
      var m = [], r = 29, az = function () { r = (r * 16807) % 2147483647; return r / 2147483647; }, z;
      for (z = z0; z <= z1; z += 22) m.push([z + 10 * az(), 52 + 26 * az(), 1.5 + 1.9 * az()], [z + 11 + 10 * az(), -52 - 26 * az(), 1.5 + 1.9 * az()]);
      return ['pista', { marcas: m, periodo: 1e6 }];
    }

    /* el patinador hacia delante, en la arena: con las rodillas flexionadas y el tronco erguido, da el primer paso con un pie en diagonal
       hacia delante, sin que la pierna de atrás toque la arena (queda en el aire, cruzada por detrás); con el peso en la cadera y la
       rodilla por detrás de la punta del pie, se impulsa hacia el otro pie, también en diagonal hacia delante; acompaña cada impulso con
       el brazo contrario a la pierna que avanza y sigue patinando hacia delante; después vuelve al punto de partida (da media vuelta y
       vuelve patinando: las mismas posturas, giradas) */
    COREO['patinador-adelante-arena'] = (function () {
      var X = 26, DZ = 32, X0 = 14, ZT = 4 * DZ + 28, P = {}, pies = { suelo: [X0, 0], abre: 6 }, brazos = { b: aLosLados(12), m: SUELTA };
      P.de = { pel: [0, PIE - 0.4, 0], p: pies, b: aLosLados(10), m: SUELTA };
      P.a = sobre({ pel: [0, PIE - 7, -2], giro: [0, 6, 0], cab: [-4, 0, 0], p: pies }, brazos);
      var S = [['d', -X0, 0], ['i', X, DZ], ['d', -X, 2 * DZ], ['i', X, 3 * DZ], ['d', -X, 4 * DZ]], sec = [], i;
      var entre2 = function (A, B, u) { return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]; };
      for (i = 1; i < S.length; i++) {
        var de = S[i - 1], a = S[i], p0 = [de[1], de[2]], p1 = [a[1], a[2]], sg = a[0] === 'i' ? 1 : -1, m = entre2(p0, p1, 0.4);
        /* el impulso: sobre el pie que empuja, de puntillas, con el cuerpo ya hacia donde va y el otro pie por el aire */
        P['t' + i] = sobreUna(de[0], p0, { y: 81, dx: (p1[0] - p0[0]) * 0.22, dz: (p1[1] - p0[1]) * 0.3, lean: 12, talon: 36, libre: [m[0], 15, m[1]], cae: 0.2, f: 0.1 });
        /* en el aire: bajo y largo */
        var c = entre2(p0, p1, 0.6), l = entre2(p0, p1, 0.9), r = entre2(p0, p1, 0.18);
        P['v' + i] = sobre({ pel: [c[0] - sg * 4, 84.5, c[1]], giro: [0, 10, 0], cab: [-8, 0, 0] }, a[0] === 'i' ? brazosCorre(-0.5, 0.5) : brazosCorre(0.5, -0.5));
        P['v' + i]['p' + a[0]] = { a: [l[0], 14, l[1] + 3], polo: [0.08 * sg, 0.2, 1] }; P['v' + i]['t' + a[0]] = a[0] === 'i' ? alAire(4, 0.12) : reflejo(alAire(4, 0.12));
        P['v' + i]['p' + de[0]] = { a: [r[0], 24, r[1] - 8], polo: [-0.08 * sg, 0.2, 1] }; P['v' + i]['t' + de[0]] = de[0] === 'i' ? alAire(4, 0.5) : reflejo(alAire(4, 0.5));
        /* al caer: la cadera, atrás y baja (la rodilla, por detrás de la punta del pie); la otra pierna, cruzada por detrás y en el aire */
        P['l' + i] = sobreUna(a[0], p1, { y: 71, dx: -sg * 2, dz: -6, lean: 15, libre: [p1[0] - sg * 25, 25, p1[1] - 30], cae: 0.45 });
        P['h' + i] = sobreUna(a[0], p1, { y: 74.5, dx: -sg * 2, dz: -5, lean: 12, libre: [p1[0] - sg * 28, 20, p1[1] - 33], cae: 0.4 });
        sec.push([['t' + i, i === 1 ? 0.36 : 0.24, 'entra', ['t' + de[0]]], ['v' + i, 0.18, 'lineal', NADA], ['l' + i, 0.2, 'sale', ['t' + a[0]]], ['h' + i, 0.4, 'suave', ['t' + a[0]]]]);
      }
      /* para: el pie de atrás viene adelante y se queda de pie, con los dos pies en ZT */
      P.j = sobreUna('d', [-X, 4 * DZ], { y: 82, dx: 5, dz: 10, lean: 8, talon: 20, libre: [X0, 15, 4 * DZ + 16], cae: 0.1, f: 0.2 });
      P.b = sobre({ pel: [0, PIE - 1, ZT], pi: { suelo: [X0, ZT], abre: 6 }, pd: { suelo: [-X0, ZT], abre: 6 } }, brazos);
      var para = [['j', 0.36, 'entra', ['td']], ['b', 0.4, 'sale', T2]];
      /* (nota 129) la pausa de después de cada media vuelta, con otro nombre (ap: la misma postura que «a»): él espera y la cámara,
         que cambia de lado repartida desde que para hasta que acaba esa pausa, sigue moviéndose (una postura no lleva dos pesos) */
      P.ap = P.a;
      var ida = [].concat(sec[1], sec[2], sec[3], para), n, nombres = Object.keys(P);
      nombres.forEach(function (q) { P[q + 'r'] = dadaLaVuelta(P[q], ZT / 2); });
      var gira = function (l) { return l.map(function (q) { return [q[0] + 'r', q[1], q[2], q[3]]; }); };
      var rep = ida.concat(vueltaEn(P, 'u', ZT, X0, 0, brazos, 'ar', 0.75, -1), gira([['ap', 0.25, null, T2]].concat(sec[0], ida)), vueltaEn(P, 'w', 0, X0, 180, brazos, 'ap', 0.75), [['a', 0.25, null, T2]], sec[0]);
      /* (nota 129) el cambio de lado, repartido: desde que para (los dos tramos de antes de la media vuelta) hasta la pausa de después
         (uno). En los 0,75 s de la media vuelta barría 102° de golpe (177°/s) */
      return idaYVuelta({
        vista: [[-38, 17], [-84, 9]], rastro: 'pel', zoom: 0.94, clavos: T2, sinCuenta: true, material: [piedras(-30, ZT + 30)],
        posturas: P, inicio: 'h1', encuadra: ['de', 'a', 'b', 'l2', 'l3', 'v2', 'u1'],
        rep: rep,
        pasos: [{ sec: [['de', 0.7, null, T2], ['a', 1.1, 'suave', T2], ['a', 0.5, null, T2]].concat(sec[0]), desde: 'de' }, { rep: 0 }, 'rep']
      }, ['b', 'ar'], ['br', 'ap'], { reparte: [2, 1] });
    })();

    /* el skipping de potencia: con un pie adelantado, la cabeza alta y las rodillas algo flexionadas, da un paso y salta con fuerza hacia
       arriba mientras sube la rodilla de la otra pierna; al subir esa rodilla, lanza con fuerza hacia delante y arriba el brazo contrario
       y lleva el otro brazo atrás; al caer (sobre la pierna que saltó), repite enseguida guiando con la otra pierna y sigue alternando a
       lo largo de un tramo; y gana altura a medida que domina el gesto (cada salto, algo más alto). La repetición: tres saltos de ida,
       media vuelta y tres de vuelta (las mismas posturas, giradas) */
    COREO['skipping-potencia'] = (function () {
      var X = 11, AV = 16, PASO = 30, Z1 = 20, P = {}, sec = [], brazos = { b: aLosLados(12), m: SUELTA };
      var arribaF = function (sg, alto, z) { return { a: [sg * (D.hombroX - 2), HY + alto, z], en: 'torax', polo: [sg * 0.6, -0.7, 0.3] }; };
      /* los brazos: «f», cuánto va lanzado el del lado que salta (0, aún atrás; 1, arriba del todo); el otro, al revés */
      var conBrazos = function (Q, A, f) {
        var sg = A === 'i' ? 1 : -1, B = A === 'i' ? 'd' : 'i', c = { m: SUELTA };
        c['b' + A] = f > 0.5 ? arribaF(sg, 14 + 24 * (f - 0.5) * 2, 30 - 8 * (f - 0.5) * 2) : (A === 'i' ? brazoCorre(-0.8 + 3.4 * f) : reflejo(brazoCorre(-0.8 + 3.4 * f)));
        c['b' + B] = B === 'i' ? brazoCorre(0.6 - 1.6 * f) : reflejo(brazoCorre(0.6 - 1.6 * f));
        return sobre(Q, c);
      };
      P.s0 = sobre({ pel: [0, PIE - 0.6, 0], pi: { suelo: [X, 0], abre: 5 }, pd: { suelo: [-X, 0], abre: 5 } }, brazos);
      /* con el pie izquierdo adelantado y las rodillas algo flexionadas; m: de camino, el pie por el aire */
      P.em = sobre({ pel: [-2.5, PIE - 2, 3], giro: [0, 3, 0], pd: { suelo: [-X, 0], abre: 5 }, pi: { a: [X, D.tobillo + 6, Z1 * 0.55], polo: [0.08, 0.2, 1] }, ti: alAire(4, 0.1) }, brazos);
      P.e = sobre({ pel: [0, PIE - 4.5, Z1 * 0.45], giro: [0, 5, 0], cab: [-4, 0, 0], pi: { suelo: [X, Z1], abre: 5 }, pd: { suelo: [-X, 0], abre: 5, talon: 14 } }, brazos);
      /* un salto: carga sobre el pie A (en z), despega, sube (la cadera, «alto» por encima de estar de pie) y cae en el mismo pie, AV más allá */
      var salto = function (n, A, z, alto) {
        var sg = A === 'i' ? 1 : -1, B = A === 'i' ? 'd' : 'i', xa = sg * X, xb = -sg * (X - 2), px = sg * 2.5, c = {}, t = {}, v = {}, l = {};
        c = { pel: [px, 79.5, z - 2], giro: [0, 9, 0], cab: [-7, 0, 0] };
        c['p' + A] = { suelo: [xa, z], abre: 5, polo: [0.08 * sg, 0.2, 1] }; c['p' + B] = { a: [xb, 17, z - 27], polo: [-0.08 * sg, 0.2, 1] }; c['t' + B] = B === 'i' ? alAire(4, 0.42) : reflejo(alAire(4, 0.42));
        t = { pel: [px, 89.5, z + 5], giro: [0, 4, 0], cab: [-4, 0, 0] };
        t['p' + A] = { suelo: [xa, z], abre: 5, talon: 42, polo: [0.08 * sg, 0.2, 1] }; t['p' + B] = { a: [xb, 55, z + 40], polo: [-0.05 * sg, 0.5, 1] }; t['t' + B] = puntaAlta(8);
        v = { pel: [px, PIE + alto, z + AV * 0.55], giro: [0, 2, 0], cab: [-2, 0, 0], hom: [1.5, 0] };
        v['p' + A] = { a: [xa, PIE + alto - 76.2, z + AV * 0.55 - 7], polo: [0.08 * sg, 0.1, 1] }; v['t' + A] = A === 'i' ? alAire(4, 0.78) : reflejo(alAire(4, 0.78));
        v['p' + B] = { a: [xb, PIE + alto - 27, z + AV * 0.55 + 34], polo: [-0.05 * sg, 0.6, 1] }; v['t' + B] = puntaAlta(10);
        l = { pel: [px, 80.5, z + AV - 2], giro: [0, 7, 0], cab: [-6, 0, 0] };
        l['p' + A] = { suelo: [xa, z + AV], abre: 5, polo: [0.08 * sg, 0.2, 1] }; l['p' + B] = { a: [xb, 24, z + AV + 24], polo: [-0.05 * sg, 0.3, 1] }; l['t' + B] = B === 'i' ? alAire(4, 0.2) : reflejo(alAire(4, 0.2));
        P['c' + n] = conBrazos(c, A, 0); P['t' + n] = conBrazos(t, A, 0.72); P['v' + n] = conBrazos(v, A, 1); P['l' + n] = conBrazos(l, A, 0.3);
        return [['c' + n, n === 1 ? 0.34 : 0.3, 'suave', n === 1 ? T2 : ['t' + B]], ['t' + n, 0.17, 'entra', ['t' + A]], ['v' + n, 0.2, 'sale', NADA], ['l' + n, 0.22, 'entra', NADA], ['l' + n, 0.08, null, ['t' + A]]];
      };
      var puntaAlta = function (g) { var r = g * RAD; return { punta: [0, Math.sin(r), Math.cos(r)], arriba: [0, Math.cos(r), -Math.sin(r)] }; };
      var z = Z1, s1 = salto(1, 'i', z, 13); z += AV + PASO;
      var s2 = salto(2, 'd', z, 16); z += AV + PASO;
      var s3 = salto(3, 'i', z, 19); z += AV;
      /* para: el pie de atrás viene junto al otro */
      P.b = sobre({ pel: [0, PIE - 0.6, z], pi: { suelo: [X, z], abre: 5 }, pd: { suelo: [-X, z], abre: 5 } }, brazos);
      /* (nota 129) la pausa de antes de cada media vuelta, con otro nombre (bp: la misma postura que «b»): él espera y la cámara, que
         cambia de lado repartida desde que para, sigue moviéndose (una postura no lleva dos pesos) */
      P.bp = P.b;
      var ZB = z, para = [['b', 0.5, 'sale', ['ti']], ['bp', 0.15, null, T2]];
      var ida = [['em', 0.3, 'entra', T2], ['e', 0.3, 'sale', T2], ['e', 0.25, null, T2]].concat(s1, s2, s3, para), nombres = Object.keys(P);
      nombres.forEach(function (q) { P[q + 'r'] = dadaLaVuelta(P[q], ZB / 2); });
      var gira = function (l) { return l.map(function (q) { return [q[0] + 'r', q[1], q[2], q[3]]; }); };
      var rep = ida.concat(vueltaEn(P, 'u', ZB, X, 0, brazos, 's0r', 0.7, -1), gira(ida), vueltaEn(P, 'w', 0, X, 180, brazos, 's0', 0.7));
      var t1 = 0.85; s1.forEach(function (q) { t1 += q[1]; });
      /* (nota 129) el cambio de lado, repartido: desde que para (los dos tramos de antes de cada media vuelta) y, en la primera, hasta
         que adelanta el pie para volver (uno después; tras la segunda viene el primer paso de la repetición, que es también el del
         principio del vídeo, cuando la cámara aún no se ha movido). Con «Girar», en los 0,7 s de la media vuelta barría 130° (236°/s) */
      return idaYVuelta({
        vista: [[-66, 11], [-24, 13]], rastro: 'pel', zoom: 0.9, clavos: T2, sinCuenta: true, material: [piedras(-30, ZB + 30)],
        posturas: P, inicio: 's0', encuadra: ['s0', 'b', 'v1', 'v2', 'v3', 'u1'],
        rep: rep,
        pasos: [{ sec: [['s0', 0.7, null, T2], ['em', 0.4, 'entra', T2], ['e', 0.45, 'sale', T2], ['e', 0.8, null, T2]].concat(s1), desde: 's0' }, { rep: t1 }, 'rep']
      }, ['bp', 's0r'], ['bpr', 's0'], { reparte: [[2, 1], [2, 0]] });
    })();

    /* ══════════════════════════════ EL BLOQUE 20: PASEOS, SALTITOS Y SKIPPING DE PANTORRILLA ══════════════════════════════
       (Son de la pantorrilla; van aquí porque andan y corren con lo de este archivo.) */
    /* cada postura de un tramo o de una vuelta, con su instante (cadaPostura() no pasa por la última de un tramo, que no cierra vuelta) */
    function todas(W, f) { var t = 0, v = {}; v[W.ini] = 1; f(W.ini, 0); W.sec.forEach(function (q) { t += q[1]; if (!v[q[0]]) { v[q[0]] = 1; f(q[0], t); } }); }
    /* un paseo que sale de parado y acaba parado donde empezó: quieto, anda «dur» segundos a la manera E y se para (los dos últimos pasos
       acaban planos y donde salió: de ahí vuelve a empezar). o: { sale, entra (lo que tarda en coger el paso), frena, cola (lo que se
       queda quieto al acabar), rodar y vuelo (los del primer paso), retoca }. Deja en «anda» de cuándo a cuándo anda, y en «para», cuándo se para */
    function paseo(E, dur, o) {
      o = o || {};
      var t0 = o.sale == null ? 0.4 : o.sale, ta = t0 + (o.entra || 0.7), tb = ta + dur, tc = tb + (o.frena || 0.6), rodar = o.rodar || 0.24, vuelo = o.vuelo || 0.4;
      var claves = [[0, QUIETO], [t0, QUIETO], [ta, E], [tb, E], [tc, QUIETO], [tc + 9, QUIETO]];
      /* los pasos: los que caen mientras anda y uno más, el que cierra (el último de verdad cae cuando empieza a frenar, a un paso de
         donde se para; el que cierra llega ya parado y se pone a su lado). Con menos, los dos que se quedan plantados caían a medio
         metro de donde tenían que acabar */
      var ps = ritmo(claves).pasos(t0 + rodar + vuelo, tb, 'd'), n = ps.length + 1;
      var W = tramo({ claves: claves, pies: PIES_JUNTOS, primero: 'd', sale: t0, rodar: rodar, vuelo: vuelo, n: n, parar: true, fin: Math.max(tc, ps.sig) + (o.cola || 1.1),
        retoca: function (q, e, i, m) { if (i >= m - 2) { q.th = [e.thL, e.thM, 0]; q.k = [e.kL, e.kM, 5]; q.queda = [q.lado === 'i' ? 9 : -9, 0]; } if (o.retoca) o.retoca(q, e, i, m); } });
      W.anda = [ta, tb]; W.para = tc;
      return W;
    }
    /* cuánto del gesto lleva en el instante t un paseo: 0 quieto, 1 andando (medio segundo para entrar y otro medio para salir) */
    function cuantoAnda(W, t) { return suave01((t - W.anda[0] + 0.3) / 0.6) * suave01((W.para - t) / 0.6); }

    /* (29-11-2026, bloque 21) «una superficie estable, como una mesa o una silla, por si necesita apoyar una mano»: una silla, que es lo
       que todos tienen en casa (Jerome: «la mesa es más alta e incómoda»). A su izquierda (del lado de lejos de la cámara), un paso por
       delante y con el respaldo hacia él, a mano; no la toca. Pasa con el suelo: sale de junto a una y se para junto a la siguiente */
    var SILLA_CERCA = [[30, 60, 90]];
    /* caminar de puntillas: cerca de una superficie estable, por si necesita apoyar una mano; y camina hacia delante de puntillas. Los
       talones no bajan en ningún momento del paseo: el pie cae sobre su parte de delante (30°), pisa (34°) y despega (42°) */
    var DE_PUNTILLAS = estilo(ANDA, {
      v: 58, a: 11, b: 12, tf: -0.1, tcMax: 0.9, sep: 7.5, abre: 5, kL: 7, kM: 9, kO: 13, thL: 30, thM: 34, thO: 42, p1: 0.2, p2: 0.62,
      w1: 0.2, e1: 2, r1: 2.5, w2: 0.42, zh: -9, yh: 17.5, w3: 0.62, zm: 2, ym: 17, w4: 0.86, zf: 3, yf: 2.5, psi1: 46, psiH: 42, psiM: 34, psiPre: 30, vy0: 14, vy1: -9,
      lean: 1, cabG: 1, aF: 12, aB: -10, cF: 26, cB: 18, abd: 11, sway: 1.3
    });
    COREO['caminar-de-puntillas'] = (function () {
      var W = paseo(DE_PUNTILLAS, 6.6);
      return { vista: [[-72, 10], [-30, 13]], clavos: T2, zoom: 0.86, sinCuenta: true, rastro: 'tli', posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista({ sillas: SILLA_CERCA })], pasos: [W.ini, { rep: 0 }] };
    })();

    /* caminar sobre los talones: cerca de una superficie estable, por si necesita apoyar una mano; y camina hacia delante dando pasos solo
       sobre los talones. El generador anda con el pie plano (cae, pisa y despega sin levantar el talón) y después cada pie, pise o vaya
       por el aire, se gira sobre el punto de su talón «g» grados, la punta hacia arriba: el talón no se mueve de donde estaba y el
       tobillo queda 6 cm por delante y 8 por encima de él, girados */
    function enTalones(W, G) {
      todas(W, function (n, t) {
        var Q = W.P[n], g = G * cuantoAnda(W, t) * RAD, cs = Math.cos(g), sn = Math.sin(g), c = {};
        if (g <= 0) return;
        ['i', 'd'].forEach(function (k) {
          var p = Q['p' + k], pie = Q['t' + k], sg = k === 'i' ? 1 : -1, f, up, H;
          if (!p) return;
          if (p.suelo) {
            var ang = ((p.rumbo || 0) + sg * (p.abre || 0)) * RAD;
            f = [Math.sin(ang), 0, Math.cos(ang)]; up = [0, 1, 0];
            H = [p.suelo[0] - f[0] * D.talon, p.alto || 0, p.suelo[1] - f[2] * D.talon];
          } else if (p.a && pie && pie.punta) {
            f = pie.punta; up = pie.arriba;
            H = mas(p.a, mas(por(up, -D.tobillo), por(f, -D.talon)));
          } else return;
          var f2 = mas(por(f, cs), por(up, sn)), up2 = mas(por(up, cs), por(f, -sn));
          c['p' + k] = { a: mas(H, mas(por(up2, D.tobillo), por(f2, D.talon))), polo: p.polo };
          c['t' + k] = { punta: f2, arriba: up2, flex: 0 };
        });
        W.P[n] = sobre(Q, c);
      });
      return W;
    }
    var SOBRE_TALONES = estilo(ANDA, {
      v: 46, a: 11, b: 6, tf: -0.12, tcMax: 0.9, sep: 8, abre: 8, kL: 9, kM: 11, kO: 13, thL: 0, thM: 0, thO: 0, baja: 1.6,
      w1: 0.2, e1: 1, r1: 2.2, w2: 0.42, zh: -7, yh: 12, w3: 0.62, zm: 2, ym: 12, w4: 0.86, zf: 2.5, yf: 2.5, psi1: 0, psiH: 0, psiM: 0, psiPre: 0, vy0: 10, vy1: -8,
      lean: 5, colF: 0, cabG: 3, aF: 8, aB: -6, cF: 30, cB: 24, abd: 16, sway: 2.0
    });
    COREO['caminar-sobre-talones'] = (function () {
      var W = enTalones(paseo(SOBRE_TALONES, 6.6), 17);
      return { vista: [[-72, 10], [-30, 13]], clavos: T2, zoom: 0.86, sinCuenta: true, rastro: 'pi', posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista({ sillas: SILLA_CERCA })], pasos: [W.ini, { rep: 0 }] };
    })();

    /* la marcha talón-punta: de pie y erguido, abre los brazos a los lados a la altura de los hombros y fija la mirada en un punto delante
       de él; da un paso poniendo el talón justo delante de los dedos del otro pie, de modo que se toquen o casi; repite con el otro pie,
       siempre mirando al frente, y sigue avanzando en línea recta. Lo cuarto (rozar una pared con los dedos si lo necesita) es un consejo:
       sigue andando. Los dos pies pisan la misma línea y cada paso mide lo que una zapatilla de talón a punta (24 cm) y 4 mm más; el pie
       que va por el aire rodea al que pisa por su lado (rodea) */
    function rodea(W, X) {
      todas(W, function (n, t) {
        var Q = W.P[n], c = {};
        ['i', 'd'].forEach(function (k) {
          var p = Q['p' + k], sg = k === 'i' ? 1 : -1, qa = null, qb = null;
          if (!p || !p.a) return;
          W.pasos.forEach(function (q) { if (q.lado !== k) return; if (q.hasta < t - 1e-6) { if (!qa || q.hasta > qa.hasta) qa = q; } else if (q.desde > t + 1e-6 && (!qb || q.desde < qb.desde)) qb = q; });
          if (!qa || !qb) return;
          var u = (t - qa.hasta) / (qb.desde - qa.hasta), w = suave01(u / 0.2) * suave01((1 - u) / 0.16);
          c['p' + k] = { a: [p.a[0] + sg * X * w, p.a[1], p.a[2]], polo: p.polo };
        });
        W.P[n] = sobre(Q, c);
      });
      return W;
    }
    var EN_LINEA = estilo(ANDA, {
      v: 26, a: 13.2, b: 5.7, tf: -0.25, tcMax: 1.6, sep: 0, abre: 0, kL: 5, kM: 7, kO: 16, thL: 0, thM: 0, thO: 30, p1: 0.1, p2: 0.62,
      w1: 0.2, e1: 2, r1: 4, w2: 0.42, zh: -12, yh: 15, w3: 0.62, zm: 2, ym: 14, w4: 0.86, zf: 3, yf: 3, psi1: 36, psiH: 24, psiM: 6, psiPre: -8, vy0: 14, vy1: -9,
      lean: 0, colF: 0, cabG: 0, aF: 0, aB: 0, cF: 6, cB: 6, yawP: 2, yawS: 2, sway: 0.7
    });
    COREO['marcha-talon-punta'] = (function () {
      var W = rodea(paseo(EN_LINEA, 9.0, { entra: 0.8, frena: 0.7, rodar: 0.3, vuelo: 0.6 }), 10.8);
      /* los brazos, en cruz, con las palmas hacia abajo; andando se mecen un poco, como el balancín de quien anda por una raya */
      todas(W, function (n, t) {
        var d = 4 * Math.sin(t * 2.4) * cuantoAnda(W, t);
        W.P[n] = sobre(W.P[n], { bi: { e: 89 + d, z: 90, g: 90, c: 6 }, bd: { e: 89 - d, z: 90, g: 90, c: 6 }, m: { tipo: 'abierta', prono: 90 } });
      });
      W.P.de = sobre(W.P[W.ini], { bi: aLosLados(8), bd: aLosLados(8), m: SUELTA });
      return {
        /* (nota 81) «Si lo necesita, roce una pared con los dedos para no perder el equilibrio»: la pared, a lo largo del camino y a su izquierda
           (al otro lado de la cámara), a dos dedos de las yemas de esa mano. No la toca */
        vista: [[-34, 12], [-76, 10]], clavos: T2, zoom: 0.86, sinCuenta: true, posturas: W.P, inicio: W.ini, encuadra: [W.ini], rep: W.sec,
        material: [W.pista(), ['pared', { x: 92.5, z: 40, normal: [-1, 0, 0], ancho: 720 }]],
        pasos: [{ sec: [['de', 0.7, null, T2], [W.ini, 1.3, 'suave', T2]], desde: 'de' }, { rep: 0 }, { rep: 2.6 }, { rep: 5.4 }]
      };
    })();

    /* los saltitos de un pie a otro avanzando: se coloca sobre un pie con la otra pierna recogida bajo la cadera; salta de un pie al otro
       en el sitio y, sin parar, avanza saltando así un tramo corto, sin doblarse por la cintura; y al terminar sigue corriendo un tramo
       corto. La repetición es el cuento entero (en el sitio, avanzando, corriendo y otra vez en el sitio), medido con lo que duran los
       textos en castellano. BOTE: de un pie al otro, con un vuelo corto y el pie libre recogido bajo la cadera; el tronco, a plomo */
    var BOTE = estilo(EN_SITIO, {
      tf: 0.13, tcMax: 0.2, sep: 7, kL: 14, kM: 24, kO: 12, thL: 22, thM: 14, thO: 44,
      w1: 0.2, e1: 0, r1: 9, w2: 0.4, zh: -7, yh: 30, w3: 0.6, zm: -5, ym: 35, w4: 0.82, zf: 0, yf: 13, psi1: 52, psiH: 50, psiM: 38, psiPre: 22, vy0: 120, vy1: -120,
      lean: 0, colF: 0, cabG: 0, aF: 20, aB: -24, cF: 84, cB: 72, sway: 1.4, yawP: 1, yawS: 2
    });
    var BOTE_AVANZA = estilo(BOTE, { v: 92, a: 7, b: 11, lean: 2 });
    COREO['saltitos-alternos-avanzando'] = (function () {
      var W = vuelta([[0, BOTE], [3.4, BOTE], [4.0, BOTE_AVANZA], [13.2, BOTE_AVANZA], [13.9, SUAVE], [23.2, SUAVE], [23.8, estilo(FRENA, { v: 110 })], [24.4, BOTE], [25.2, BOTE]]);
      var I = W.P[W.ini];
      /* sobre el pie derecho, con la izquierda recogida bajo la cadera: la rodilla, algo adelante, y el pie, a plomo bajo la cadera, a
         un palmo largo del suelo (como lo lleva después en los saltitos) */
      W.P.u = { pel: [-3.2, PIE - 0.8, 0], pd: { suelo: [-7, 0], abre: 4 }, pi: { e: 34, z: 2, c: 76 }, ti: { tob: 20 }, bi: I.bi, bd: I.bd, m: I.m };
      return {
        vista: [[-74, 10], [-30, 13]], clavos: [], zoom: 0.82, sinCuenta: true, posturas: W.P, inicio: W.ini, encuadra: ['u', W.ini], rep: W.sec, material: [W.pista()],
        pasos: ['u', { rep: 0 }, { rep: 13.6 }]
      };
    })();

    /* los saltos pogo avanzando: con los dos pies a la vez, avanza con saltitos rápidos impulsándose con los tobillos, como al saltar a la
       comba; dobla poco las rodillas y pasa muy poco tiempo en el suelo (no son minisentadillas). Como los saltos pogo (70-coreografias.js),
       con el suelo pasando: en el décimo de segundo que pisa, los pies se van atrás con él (6 cm); en el aire vuelven adelante. El vuelo va
       en cuatro tramos iguales y en línea (la cadera sube y baja como lo que cae): así el suelo pasa siempre a la misma velocidad. La
       repetición son doce saltitos (3 m): con uno solo pasarían siempre las mismas piedras */
    COREO['saltos-pogo-avanzando'] = (function () {
      var P = {}, N = 12, V = 60, TC = 0.1, TV = 0.32, TS = TC + TV, L = V * TS, X = 9, Z0 = 3.6, H = 9.6, sec = [], av = {}, hue = [], k;
      var cuerpo = function (y, c) { return { pel: [0, PIE + y, 0], giro: [0, 4, 0], cab: [-3, 0, 0], b: { e: 9, z: 25, g: 0, c: c }, m: SUELTA }; };
      var pies = function (z, talon) { return { p: { suelo: [X, z], abre: 4, talon: talon } }; };
      var colgando = function (e, c, tob) { return { p: { e: e, z: 0, c: c }, t: { tob: tob } }; };
      var cae = sobre(cuerpo(0.8, 42), pies(Z0, 22)), sale = sobre(cuerpo(2.8, 36), pies(Z0 - V * TC, 37));
      var a1 = sobre(cuerpo(2.8 + 0.75 * H, 40), colgando(5, 12, 36)), a2 = sobre(cuerpo(2.8 + H, 46), colgando(7, 12, 42)), a3 = sobre(cuerpo(1.6 + 0.75 * H, 44), colgando(8, 10, 32));
      for (k = 0; k < N; k++) {
        var t = k * TS, n = (k + 1) % N;
        P['q' + k] = cae; P['r' + k] = sale; P['a' + k] = a1; P['b' + k] = a2; P['c' + k] = a3;
        av['q' + k] = [V * t, t]; av['r' + k] = [V * (t + TC), t + TC]; av['a' + k] = [V * (t + TC + TV / 4), t + TC + TV / 4];
        av['b' + k] = [V * (t + TC + TV / 2), t + TC + TV / 2]; av['c' + k] = [V * (t + TC + 3 * TV / 4), t + TC + 3 * TV / 4];
        sec.push(['r' + k, TC, 'lineal', T2], ['a' + k, TV / 4, 'lineal', []], ['b' + k, TV / 4, 'lineal', []], ['c' + k, TV / 4, 'lineal', []], ['q' + n, TV / 4, 'lineal', []]);
        hue.push([t, V * t + Z0 + 6, X, 4], [t, V * t + Z0 + 6, -X, -4]);
      }
      return {
        vista: [[-72, 10], [-28, 13]], clavos: [], zoom: 0.92, sinCuenta: true, rastro: 'tli', posturas: P, inicio: 'q0', rep: sec,
        material: [['pista', { av: av, ciclo: [N * L, N * TS], huellas: hue, periodo: N * L, marcas: Math.round(N * L / 34) }]],
        pasos: ['rep', 'rep']
      };
    })();

    /* el skipping cruzando los brazos por delante: avanza con skipping mientras balancea los brazos en horizontal, cruzándolos por delante
       del pecho; y sigue así hasta el punto marcado y vuelve. Los brazos van casi estirados y a la altura de los hombros: se abren (algo
       por detrás de la línea de los hombros) y se cierran hasta cruzarse por delante, una vez cada dos pasos. Al cruzarse, uno pasa por
       encima del otro (7° arriba y 7° abajo: los ejes, a unos 10 cm), y a la vez siguiente, al revés: se han separado antes de cambiar */
    COREO['skipping-brazos-cruzados'] = (function () {
      var SKIP = estilo(RODILLAS, { v: 84, a: 4, b: 11, ym: 64, zm: 22 }), NZ = 8;
      var W = vuelta([[0, SKIP]], { zancadas: NZ }), T = W.ciclo[1], TZ = T / NZ;
      cadaPostura(W, function (n, t) {
        var F = t / TZ, k = Math.floor(F + 1e-9), x = 0.5 - 0.5 * Math.cos(2 * Math.PI * F), d = 7 * suave01((x - 0.3) / 0.4) * (k % 2 ? -1 : 1), z = 96 - 124 * x;
        W.P[n] = sobre(W.P[n], { bi: { e: 88 + d, z: z, g: 90, c: 10 }, bd: { e: 88 - d, z: z, g: 90, c: 10 }, m: { tipo: 'suelta', prono: 80 } });
      });
      return { vista: [[-34, 10], [-76, 9]], clavos: [], zoom: 0.84, sinCuenta: true, rastro: 'manos', posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista()], pasos: [{ rep: 0 }, { rep: T / 2 }] };
    })();

    /* el skipping hacia atrás: avanza hacia atrás haciendo skipping, con pasos rápidos y pasando el pie por encima de la rodilla contraria;
       y, como variante, lo hace abriendo la cadera en cada paso (rodillaFuera, como en el skipping con la rodilla hacia fuera). La
       repetición son las dos pasadas seguidas: la segunda empieza cuando acaba el primer texto en castellano. De espaldas el pie cae
       detrás de la cadera, sobre su parte de delante, y despega por delante de ella; por el aire sube por delante hasta pasar de la
       rodilla de la otra pierna (el tobillo, a 67 cm del suelo: la suela pasa por encima de esa rodilla, que queda a unos 47) */
    var SKIP_ATRAS = estilo(RODILLAS, {
      v: -66, a: -12, b: -10, tf: 0.085, tcMax: 0.24, sep: 6, kL: 16, kM: 22, kO: 10, thL: 26, thM: 14, thO: 10, p1: 0.4, p2: 0.6,
      w1: 0.14, e1: -1, r1: 12, w2: 0.34, zh: 13, yh: 48, w3: 0.56, zm: 16, ym: 67, w4: 0.8, zf: 4, yf: 26, psi1: 20, psiH: 6, psiM: -6, psiPre: 22, vy0: 120, vy1: -120, garra: 0,
      lean: -1, colF: 0, cabG: 0, aF: 40, aB: -38
    });
    COREO['skipping-hacia-atras'] = (function () {
      var W = vuelta([[0, SKIP_ATRAS]], { zancadas: 40 }), T = W.ciclo[1], t2 = T * 0.56;
      rodillaFuera(W, function (t) { return suave01((t - t2) / 0.5) * suave01((T - 0.1 - t) / 0.45); });
      return { vista: [[-78, 9], [-34, 12]], clavos: [], zoom: 0.84, sinCuenta: true, rastro: 'rodillas', posturas: W.P, inicio: W.ini, rep: W.sec, material: [W.pista()], pasos: [{ rep: 0 }, { rep: t2 + 0.3 }] };
    })();

    /* ══════════════════════════════ EL BLOQUE 21: CORRER CON LOS BRAZOS PUESTOS ══════════════════════════════
       (Son del abdomen: correr sin el braceo obliga al tronco a sujetarse solo. Van aquí porque corren con lo de este archivo.)
       brazosPuestos(W, peso, fijo, mano, porElLado): en cada postura de la vuelta W, mientras peso(t) vale 1 los brazos van a fijo(sg) (la
       muñeca y hacia dónde dobla el codo, dichos en el tórax; sg: 1, el izquierdo) y las manos, como diga mano(Bt, sg); con 0 corren
       sueltos, como los lleva el generador; entre medias la muñeca va de un sitio al otro (porElLado: pasando por colgar junto a la
       cadera, que de la espalda al frente en línea recta atravesaría el tronco) y la palma gira poco a poco */
    function brazosPuestos(W, peso, fijo, mano, porElLado) {
      cadaPostura(W, function (n, t) {
        var w = entre(peso(t), 0, 1);
        if (w <= 0) return;
        var Q = W.P[n], Bt = resolver(Q).Bt, c = {};
        ['i', 'd'].forEach(function (k) {
          var sg = k === 'i' ? 1 : -1, corre = Q['b' + k], F = fijo(sg), w1 = porElLado ? suave01(w * 2) : w, w2 = porElLado ? suave01(w * 2 - 1) : 0;
          var L = porElLado ? { a: [sg * 25.5, HY - 46, 0], polo: [sg * 0.3, -0.2, -1] } : F;
          /* de la espalda al costado, la muñeca rodea la cintura por detrás y por fuera (una curva con su punto de control ahí): en línea
             recta la cortaba, y el motor, que saca la mano del cuerpo, la echaba primero atrás y luego de golpe al lado */
          var u = 1 - w2, rodeo = porElLado ? mas(mas(por(F.a, (1 - u) * (1 - u)), por([sg * 27, HY - 37, -19], 2 * u * (1 - u))), por(L.a, u * u)) : F.a;
          c['b' + k] = { a: mezcla(corre.a, rodeo, w1), en: 'torax', polo: mezcla(mezcla(corre.polo, L.polo, w1), F.polo, w2) };
        });
        /* la palma va girando de como la lleva suelta (con el brazo donde ya está) a como se dice: de golpe a media mezcla, la mano se daba
           la vuelta entre dos posturas (las yemas, 30 cm en un cuadro) */
        var R = sobre(Q, c), E = resolver(R), m = {};
        ['i', 'd'].forEach(function (k) { var M = mano(Bt, k === 'i' ? 1 : -1); m['m' + k] = { tipo: M.tipo, palma: unidad(mezcla(E[k].mano.palma, M.palma, suave01(w)), M.palma) }; });
        W.P[n] = sobre(R, m);
      });
      return W;
    }
    /* sobre el pie derecho, con la pierna izquierda recogida bajo la cadera (la postura de partida de las dos) */
    function recogidaBajoLaCadera(brazos) { return sobre({ pel: [-3.2, PIE - 0.8, 0], pd: { suelo: [-7, 0], abre: 4 }, pi: { e: 36, z: 2, c: 98 }, ti: { tob: 20 } }, brazos); }
    /* la carrera, con el tronco erguido. La repetición son los dos tramos seguidos, y no se corta al cambiar de texto: los brazos se sueltan
       en t2, que es cuando acaba el segundo texto en castellano (como las dos pasadas del skipping hacia atrás); en los demás idiomas, un
       poco antes o un poco después. La vuelta dura lo que haga falta para que el tramo con los brazos libres llegue hasta «fin» (cuando
       acaba el tercer texto en el idioma en que más tarda, que es el alemán) sin volver a empezar */
    var ERGUIDO = estilo(SUAVE, { lean: 2, colF: 0, cabG: 3 });
    function carreraEnDosTramos(t2, fin, cambio) {
      var d = cambio || 0.6, paso = vuelta([[0, ERGUIDO]], { zancadas: 2 }).ciclo[1] / 4, W = vuelta([[0, ERGUIDO]], { zancadas: Math.ceil((fin + d + 0.2) / paso / 2) });
      W.peso = function (t) { var T = W.ciclo[1]; return 1 - suave01((t - t2) / d) + suave01((t - (T - d)) / d); };
      return W;
    }

    /* la carrera con los brazos al frente: sobre un pie, con la otra pierna recogida bajo la cadera y los brazos estirados al frente a la
       altura de los hombros, con las manos juntas; corre así un tramo corto, con el tronco erguido y sin inclinarse desde la cintura; y
       después corre el mismo tramo con los brazos libres. Los suelta a los 6,7 s */
    COREO['carrera-brazos-al-frente'] = (function () {
      var T2_ = 6.7, W = carreraEnDosTramos(T2_, 13.1);
      /* (20-12-2026, nota 145) «los brazos estirados al frente»: la muñeca, a un brazo estirado del hombro (L_BRAZO: el codo, a 13,5°); a
         46,8 por delante quedaba doblado 26° */
      var alFrente = function (sg) { return { a: [sg * 2.4, HY - 1, Math.sqrt(L_BRAZO * L_BRAZO - (D.hombroX - 2.4) * (D.hombroX - 2.4) - 1)], polo: [sg, -0.4, -0.1] }; };
      var juntas = function (Bt, sg) { return { tipo: 'plana', palma: aplicar(Bt, [-sg, 0, 0]) }; };
      brazosPuestos(W, W.peso, alFrente, juntas);
      var u0 = recogidaBajoLaCadera({}), Bt = resolver(u0).Bt;
      W.P.u = sobre(u0, { bi: { a: alFrente(1).a, en: 'torax', polo: alFrente(1).polo }, bd: { a: alFrente(-1).a, en: 'torax', polo: alFrente(-1).polo }, mi: juntas(Bt, 1), md: juntas(Bt, -1) });
      return {
        vista: [[-74, 10], [-30, 13]], clavos: [], zoom: 0.82, sinCuenta: true, rastro: 'manos', posturas: W.P, inicio: W.ini, encuadra: ['u', W.ini], rep: W.sec, material: [W.pista()],
        pasos: ['u', { rep: 0 }, { rep: T2_ + 0.2 }]
      };
    })();

    /* la carrera con las manos juntas a la espalda: sobre un pie, con la otra pierna recogida bajo la cadera y las manos juntas detrás de la
       espalda; corre así un tramo corto (el cuerpo tiende a inclinarse hacia delante y hay que resistirlo, con el tronco erguido); y
       después corre el mismo tramo moviendo los brazos con normalidad. Las manos, una sobre otra a la altura de los riñones, con las palmas
       hacia fuera; los codos, abiertos. Las suelta a los 9,7 s, en un segundo: rodean la cintura antes de ponerse a bracear */
    COREO['carrera-manos-a-la-espalda'] = (function () {
      var T2_ = 9.7, W = carreraEnDosTramos(T2_, 17.5, 1.0);
      var atras = function (sg) { return { a: [sg * 3.2, HY - 32 + sg, -14.4 + sg * 0.9], polo: [sg, -0.25, -0.5] }; };
      var deEspaldas = function (Bt) { return { tipo: 'suelta', palma: aplicar(Bt, [0, 0, -1]) }; };
      brazosPuestos(W, W.peso, atras, deEspaldas, true);
      var u0 = recogidaBajoLaCadera({}), Bt = resolver(u0).Bt;
      W.P.u = sobre(u0, { bi: { a: atras(1).a, en: 'torax', polo: atras(1).polo }, bd: { a: atras(-1).a, en: 'torax', polo: atras(-1).polo }, m: deEspaldas(Bt) });
      return {
        vista: [[-78, 9], [-138, 12]], clavos: [], zoom: 0.82, sinCuenta: true, rastro: 'pel', posturas: W.P, inicio: W.ini, encuadra: ['u', W.ini], rep: W.sec, material: [W.pista()],
        pasos: ['u', { rep: 0 }, { rep: T2_ + 0.3 }]
      };
    })();

  })();
    return {"carrera-continua-buena-tecnica": "857e82c19f7e", "sprint-largo": "a2b2d015fcc5", "carrera-cuesta-abajo": "d29450d28466", "carrera-cuesta-arriba": "db2d1082fe79", "aceleraciones-en-cuesta": "1340ea9f9515", "rodillas-altas-trote": "ed0763501e52", "caminar-cuesta-arriba-paso-potente": "2faa7ea4eaee", "skipping-rodilla-hacia-fuera": "085dd5b10c72", "progresivos": "25fd4bd5b0fb", "trote-y-arrancada": "4f066a69d6a4", "fartlek": "d17ea82c22f6", "sprint-corto": "c6c27fc8a465", "carrera-lanzada": "3c3fe94a6bf5", "carrera-por-sendero": "c35cddfc9c7b", "marcha-en-el-sitio": "002f1998b23e", "skipping-b": "b59d352f15c5", "marcha-b": "3f71b791747b", "salida-por-caida": "fe308374752d", "aceleraciones-cortas": "b80c7a79f4c7", "carrera-de-espaldas": "1fbfec5f6df8", "sprint-ida-vuelta-toque-suelo": "512f9cc381fe", "carrera-agachado": "6cd3b0a4d74a", "sentadilla-alcance-sobre-puntas": "c901a689e484", "sentadilla-y-flexion-de-tronco": "1bc0b4628830", "sentadilla-en-y": "68a900dbbc78", "toques-talon-al-frente": "3f4830d5a1b1", "curl-femoral-con-curl-brazos": "c64ce56dfaa2", "guerrero-uno": "383b609a2826", "saltador-alto": "82d913ccd207", "saltos-diagonales-adelante-atras": "43cedabd58b6", "subida-banco-elevacion-rodilla": "6a2206a94c11", "impulso-una-pierna-escalon": "4e2433d38d2a", "subir-bajar-escaleras": "a1f0375db8d5", "sprint-escaleras": "d4cc8ade1f4d", "subir-escaleras-de-dos-en-dos": "0f5c79270c79", "salto-desde-primer-escalon": "b958f2e364ca", "caminar-sobre-obstaculos": "198bef2e2003", "cangrejo-arena": "b79f2be8ec91", "cangrejo-bajando-escaleras": "ba061d4b7923", "patinador-adelante-arena": "6bc5e7776ab9", "skipping-potencia": "cae531275620", "caminar-de-puntillas": "39d3a7f261e7", "caminar-sobre-talones": "2d1e20e5a543", "marcha-talon-punta": "b6b61da77d4f", "saltitos-alternos-avanzando": "f7370fb134c9", "saltos-pogo-avanzando": "a1220f024adb", "skipping-brazos-cruzados": "27024834509a", "skipping-hacia-atras": "e44d7ce4a4cc", "carrera-brazos-al-frente": "b6497d16748c", "carrera-manos-a-la-espalda": "25ef92ae6169"};
  });
})();
