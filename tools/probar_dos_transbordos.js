#!/usr/bin/env node
/* De A a B con dos transbordos (nota 155, 25-12-2026): busPlanDosTransbordos y busConDos, en index.html.
 *
 *   1. todos los viajes entre los pueblos y las ciudades de la app, a cuatro horas distintas: cada plan, guagua a guagua. Las de
 *      horario, contra datos/titsa-horarios.json leido aqui por separado (hay un viaje ese dia que para en las dos paradas a
 *      esas horas); las de frecuencia, que ese dia y a esa hora esten en servicio, en ese sentido; en los cambios, que haya tiempo
 *      y que no se ande de mas; y que la suma sea lo que se dice;
 *   2. cuando sale: solo si no hay otra cosa o si ahorra mas de BUS_PLAN.DOS_AHORRA_MIN, y lo de menos cambios no cambia;
 *   3. la tarjeta, en los once idiomas, tambien cuando ni asi hay guagua;
 *   4. si algo falla dentro, sale lo de antes; y lo que tarda, con el procesador seis veces mas lento.
 *
 *     node tools/probar_dos_transbordos.js PUERTO      (con la app servida en ese puerto, como en tools/auditar.sh) */
'use strict';
const path = require('path'), fs = require('fs');
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2] || '8766', APP = 'http://127.0.0.1:' + PUERTO + '/index.html';
const HOR = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'datos/titsa-horarios.json'), 'utf8'));
const IDIOMAS = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
let bien = 0, malos = 0; const errores = [];
const ok = (c, txt, det) => {
  if (c) { bien++; console.log('  OK  ' + txt); }
  else { malos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)).slice(0, 700) : '')); }
};
const dia = n => new Date(Date.parse(HOR.desde + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10), semana = iso => new Date(iso + 'T12:00:00Z').getUTCDay();
const N = Math.round((Date.parse(HOR.hasta) - Date.parse(HOR.desde)) / 864e5), dias = [...Array(N).keys()].map(dia), festivo = d => (HOR.festivos || []).includes(d);
const laborable = dias.find(d => semana(d) % 6 && !festivo(d)) || dias[0], domingo = dias.find(d => semana(d) === 0) || dias[0];

/* los viajes del fichero, leidos desde cero: de cada linea, [{servicio, indices: {indice del recorrido: minutos}}] */
const viajes = {};
for (const [id, vs] of Object.entries(HOR.lineas)) viajes[id] = vs.map(([s, sv, i0, t]) => { let m = null; const en = {}; t.split(',').forEach((x, j) => { if (x === '') return; m = m === null ? +x : m + +x; en[i0 + j * s] = m; }); return { sv, en }; });
const hay = (id, iso, a, b, sale, llega) => { const k0 = Math.round((Date.parse(iso) - Date.parse(HOR.desde)) / 864e5); return (viajes[id] || []).some(v => [-1, 0, 1].some(d => (HOR.servicios[v.sv] || '')[k0 + d] === '1' && a.some(i => v.en[i] !== undefined && v.en[i] + 1440 * d === sale) && b.some(j => v.en[j] !== undefined && Math.abs(v.en[j] + 1440 * d - llega) < 0.01))); };

(async () => {
  const b = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-proxy-server'] });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await ctx.route('**/*', r => (r.request().url().startsWith('http://127.0.0.1:' + PUERTO + '/') ? r.continue() : r.abort()));
  await ctx.addInitScript(() => { try { localStorage.setItem('tenerife.tour.seen', '99'); localStorage.setItem('tgo_cielo_guia', '1'); } catch (e) {} });
  const p = await ctx.newPage(); p.on('pageerror', e => errores.push(String(e && e.stack || e).slice(0, 260)));
  await p.goto(APP, { waitUntil: 'load' }); await p.waitForTimeout(900); await p.tap('#v19-welcome-start'); await p.waitForTimeout(500);
  ok(await p.evaluate(() => horariosCargar().then(h => !!h)), 'el horario de TITSA, cargado');
  await p.evaluate(() => {
    window.__reloj = (iso, min) => { const d = new Date(iso + 'T12:00:00Z').getUTCDay(); window.fechaCanaria = () => ({ iso, dia: d }); window.horaCanaria = () => min; };
    window.__S = x => paradasConHorario(x.lat, x.lng, paradasPorLinea(x.lat, x.lng), horariosHoy());
    window.__C = places.filter(q => q.category === 'ciudad').map(q => ({ id: q.id, n: nombreLugar(q), lat: q.lat, lng: q.lng }));
  });

  console.log('\n1. Cada viaje, guagua a guagua');
  const todo = {};
  for (const [iso, min, que] of [[laborable, 600, 'un laborable a las 10:00'], [domingo, 600, 'un domingo a las 10:00'], [laborable, 1290, 'un laborable a las 21:30'], [laborable, 385, 'un laborable a las 06:25']]) {
    const r = await p.evaluate(([iso, min]) => {
      __reloj(iso, min); const out = { n: 0, uno: 0, dos: 0, nada: 0, sinParada: 0, planes: [], mal: [] }, V = BUS_PLAN.WALK_SPEED_KMH, idxs = (l, s) => { const o = []; l.paradas.forEach((q, i) => { if (q.lat.toFixed(4) === s.lat.toFixed(4) && q.lng.toFixed(4) === s.lng.toFixed(4)) o.push(i); }); return o; };
      for (const a of __C) for (const c of __C) {
        if (a === c || haversineKm(a.lat, a.lng, c.lat, c.lng) < 2) continue; out.n++;
        const A = __S(a), B = __S(c); if (!A.length || !B.length) { out.sinParada++; continue; }
        const q = findBestBusPlan(A, B); if (q.direct || q.transfer) { out.uno++; continue; }
        const x = busPlanDosTransbordos(A, B); if (!x) { out.nada++; continue; } out.dos++;
        const de = a.n + ' > ' + c.n + ': ', mal = t => out.mal.push(de + t);
        if (new Set([x.line1.id, x.line2.id, x.line3.id]).size !== 3) mal('repite linea');
        let t = min + x.walkAMin; const T = [[x.line1, x.boardStop, x.transferStop, x.waitMin1, x.busMin1, x.salida1, 0, 0], [x.line2, x.boardStop2, x.transferStop2, x.waitMin2, x.busMin2, x.salida2, x.walkCambioMin1, x.walkCambioKm1], [x.line3, x.boardStop3, x.alightStop, x.waitMin3, x.busMin3, x.salida3, x.walkCambioMin2, x.walkCambioKm2]], tr = [];
        T.forEach(([l, s1, s2, espera, bus, sal, anda, km], k) => {
          t += anda; if (l.fueraDeServicio) mal(l.numero + ' fuera de servicio');
          if (k) { const antes = T[k - 1][2], d = haversineKm(antes.lat, antes.lng, s1.lat, s1.lng) * BUS_PLAN.WALK_DETOUR; if (Math.abs(d - km) > 0.002 || Math.abs(anda - km / V * 60) > 0.05) mal('lo que se anda en el cambio no cuadra'); if (km > 2 * BUS_PLAN.CAMBIO_ANDANDO_KM + 0.01) mal('se anda ' + km.toFixed(2) + ' km en un cambio'); }
          const i = idxs(l, s1), j = idxs(l, s2), pares = [], circ = busEsCircular(l); i.forEach(u => j.forEach(w => { const r = u !== w && busTramoHasta(l, u, [w], circ); if (r) pares.push([u, w, r.min]); }));
          if (!pares.length) mal(l.numero + ' no va de ' + s1.nombre + ' a ' + s2.nombre);
          if (!(espera >= 0) || espera > BUS_PLAN.ESPERA_MAX_MIN || !(bus >= 0)) mal('esperas o viajes imposibles');
          if (sal) { if (k && sal.sale < t + BUS_PLAN.CAMBIO_MIN - 0.01) mal('no da tiempo a cambiar'); if (sal.sale < t - 0.01 || Math.abs(sal.sale - t - espera) > 0.01) mal('la hora no cuadra con la espera'); tr.push([l.id, i, j, sal.sale, sal.sale + bus]); }
          else { if (horariosViajes(l.id)) mal(l.numero + ' tiene horario y no se dice'); if (!pares.some(([u, w, m]) => Math.abs(m - bus) < 0.01 && lineaDisponibleAhora(l, busSentidoTramo(u, w, circ), t))) mal(l.numero + ' no esta en servicio a esa hora'); if (espera !== parseFrequencyMinutes(l.frecuencia)) mal('la espera no es la de su frecuencia'); }
          t += espera + bus;
        });
        t += x.walkBMin; if (Math.abs(t - min - x.totalMin) > 0.01) mal('la suma no es el total'); if (Math.max(x.walkAKm, x.walkBKm) > BUS_PLAN.MAX_WALK_KM) mal('se anda de mas');
        out.planes.push([de, tr]);
      }
      return out;
    }, [iso, min]);
    let conHora = 0; const mal = r.mal.slice(); r.planes.forEach(([de, tr]) => tr.forEach(([id, i, j, sale, llega]) => { conHora++; if (!hay(id, iso, i, j, sale, llega)) mal.push(de + id + ' no pasa a esa hora en el fichero de TITSA'); }));
    todo[que] = r; ok(r.dos > 60 && !mal.length, que + ' (' + iso + '): de ' + r.n + ' viajes, ' + r.uno + ' salian ya; con dos transbordos, ' + r.dos + ' mas, con ' + conHora + ' guaguas de horario comprobadas en el fichero; sin guagua, ' + (r.nada + r.sinParada), mal.length + ' · ' + mal.slice(0, 6).join(' | '));
  }

  console.log('\n2. Cuando sale');
  {
    const r = await p.evaluate(iso => {
      __reloj(iso, 600); let n = 0, con = 0, mejora = 0; const mal = [], J = q => JSON.stringify([q.direct && [q.direct.line.id, q.direct.totalMin], q.transfer && [q.transfer.line1.id, q.transfer.line2.id, q.transfer.totalMin]]);
      __C.forEach((a, i) => __C.forEach((c, j) => {
        if (i === j || (i + j) % 3) return; const A = __S(a), B = __S(c); if (!A.length || !B.length) return; n++;
        const q = findBestBusPlan(A, B), antes = J(q), m = q.transfer && (!q.direct || q.transfer.totalMin < q.direct.totalMin - 5) ? q.transfer : q.direct, x = busPlanDosTransbordos(A, B), y = busConDos(q, A, B);
        if (y !== q || J(q) !== antes) mal.push('cambia lo de siempre'); const toca = !!x && (!m || x.totalMin < m.totalMin - BUS_PLAN.DOS_AHORRA_MIN);
        if (toca !== !!q.dos) mal.push(a.n + ' > ' + c.n + ' ' + toca); if (q.dos) { con++; if (m) mejora++; }
      })); return { n, con, mejora, mal: mal.slice(0, 5) };
    }, laborable);
    ok(r.con > 30 && !r.mal.length, 'en ' + r.n + ' viajes: solo si no hay otra cosa o si ahorra mas de media hora (' + r.mejora + ' veces), y lo de siempre no se toca', r);
  }

  console.log('\n3. La tarjeta');
  {
    const r = await p.evaluate(async iso => {
      const out = [], limpio = s => (s || '').replace(/\s+/g, ' ').trim(), D = () => document.getElementById('route-bus-detail'), pon = (a, c) => { clearRoute(); pickingMode = 'origin'; onMarkerClickForRoute(places.find(q => q.id === a)); pickingMode = 'dest'; onMarkerClickForRoute(places.find(q => q.id === c)); };
      if (!routePanelOpen) toggleRoutePanel(); switchRouteTab('ab');
      for (const lg of SUPPORTED_LANGS) {
        setLang(lg); await new Promise(z => setTimeout(z, 80)); __reloj(iso, 600);
        pon('ciudad-arona', 'ciudad-laguna'); await calculateRoute(); await new Promise(z => setTimeout(z, 40));
        const o = { lg, t: limpio(D().textContent), filas: [...D().querySelectorAll('.leg-paradas')].map(e => limpio(e.textContent)), placas: [...D().querySelectorAll('.leg .line-badge')].map(e => e.textContent), min: document.getElementById('route-bus-summary').textContent, ancho: D().scrollWidth <= D().clientWidth + 1 };
        pon('ciudad-adeje', 'ciudad-laguna'); await calculateRoute(); await new Promise(z => setTimeout(z, 40)); o.otra = limpio(document.getElementById('route-bus-warn').textContent); o.otraPlacas = D().querySelectorAll('.leg .line-badge').length;
        o.nada = null; const A = __C.find(x => x.id === 'ciudad-arona'); const c = __C.find(x => { if (x === A || haversineKm(A.lat, A.lng, x.lat, x.lng) < 2) return false; const u = __S(A), v = __S(x); if (!u.length || !v.length) return false; const q = busConDos(findBestBusPlan(u, v), u, v); return !q.direct && !q.transfer && !q.dos && !q.fueraDirectas.length && !q.fueraDeHorario.length && !q.fueraServicio.length; });
        if (c) { pon('ciudad-arona', c.id); await calculateRoute(); await new Promise(z => setTimeout(z, 40)); o.nada = limpio(D().textContent); o.frase = tx('busSinConexion'); }
        out.push(o);
      }
      setLang('es'); clearRoute(); return out;
    }, laborable);
    ok(r.length === 11 && r.every(o => o.placas.length === 3 && o.filas.length === 3 && /\d/.test(o.min) && !/undefined|null|\{|NaN/.test(o.t) && o.ancho), 'de Arona a La Laguna: tres guaguas, donde se sube y se baja de cada una, en los once idiomas: ' + r[0].placas.join(' + ') + ', ' + r[0].min, r.filter(o => o.placas.length !== 3 || o.filas.length !== 3 || !o.ancho || /undefined|null|\{|NaN/.test(o.t)).map(o => o.lg + ' ' + o.t).slice(0, 3));
    ok(new Set(r.map(o => o.filas[0].replace(/^\S+ /, ''))).size === 11 || new Set(r.map(o => o.filas[0])).size >= 10, 'cada uno en su idioma');
    ok(r.every(o => o.otraPlacas === 3 && /\d+\+\d+/.test(o.otra)), 'si ahorra mas de media hora, sale el de dos, y debajo el de un transbordo: «' + r[0].otra + '»', r.map(o => o.otra).slice(0, 3));
    ok(r.every(o => o.nada && o.nada === o.frase) && new Set(r.map(o => o.frase)).size === 11, 'cuando ni con dos hay, se dice asi: «' + r[0].frase + '»', r.map(o => [o.lg, o.nada, o.frase]).slice(0, 3));
  }

  console.log('\n4. Si falla, y lo que tarda');
  {
    const r = await p.evaluate(iso => { __reloj(iso, 600); const f = i => __C.find(x => x.id === i), A = __S(f('ciudad-adeje')), B = __S(f('ciudad-laguna')), q = findBestBusPlan(A, B), base = window.busTramoHasta; let antes = 0; const avisa = console.warn; console.warn = () => { antes++; }; window.busTramoHasta = () => { throw new Error('a proposito'); }; const y = busConDos(q, A, B); window.busTramoHasta = base; console.warn = avisa; return { mismo: y === q && !q.dos && !!(q.direct || q.transfer), antes, vuelve: !!busConDos(findBestBusPlan(A, B), A, B).dos }; }, laborable);
    ok(r.mismo && r.antes === 1 && r.vuelve, 'un fallo al buscar los dos transbordos deja el plan de siempre', r);
    const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
    const t = await p.evaluate(iso => { __reloj(iso, 600); const T = []; for (let i = 0; i < __C.length; i++) { const A = __S(__C[i]), B = __S(__C[(i * 7 + 5) % __C.length]); if (!A.length || !B.length) continue; const t0 = performance.now(); busPlanDosTransbordos(A, B); T.push(performance.now() - t0); } T.sort((x, y) => x - y); return [T.length, Math.round(T[T.length >> 1]), Math.round(T[T.length - 1])]; }, laborable);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); ok(t[1] < 600, 'con el procesador seis veces mas lento, ' + t[1] + ' ms de mediana (el que mas, ' + t[2] + ') en ' + t[0] + ' viajes', t);
  }
  ok(!errores.length, 'cero errores de pagina', [...new Set(errores)].slice(0, 4));
  await b.close(); console.log('\n' + bien + ' bien, ' + malos + ' mal'); process.exit(malos ? 1 : 0);
})().catch(e => { console.log('  MAL la prueba se ha parado: ' + (e && e.stack || e)); process.exit(1); });
