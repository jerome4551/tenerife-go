#!/usr/bin/env node
/* El panel del mar 🌊: la advertencia de la bandera y el socorrista, siempre, y cada
 * dato con su hora (nota 153, 24 de diciembre de 2026).
 *
 * Y las playas se piden al abrir el 🌊, no en cada arranque (25 de diciembre de 2026).
 *
 * Jerome, en la web publicada: tres playas recomendadas en «Báñese hoy aquí» y, debajo,
 * «No se puede mostrar el estado del mar», sin la advertencia de la bandera. Son dos
 * consultas a Open-Meteo, cada una con lo suyo guardado media hora, y la advertencia la
 * pintaba la de las costas al final, si llegaba. Con Open-Meteo de mentira y el reloj
 * en la mano se mira que:
 *
 *   · conteste quien conteste (429, 503, sin red, colgada, sin lectura, tarde), la
 *     advertencia esta, se lee y se ve sin bajar, pegada a las playas;
 *   · las playas y las costas dicen de cuando son sus datos: la hora de Open-Meteo, no
 *     la del telefono; ayer, a la una, en verano y en un telefono con otra hora;
 *   · si fallan las costas, el panel dice que es eso lo que falla;
 *   · de noche no se recomienda ninguna playa ni se manda a nadie al agua, y se dice
 *     cuando vuelven: de la puesta a la salida del sol en la isla, tenga la hora que
 *     tenga el telefono (contra Astronomy Engine, un año entero);
 *   · al abrir la app no se pide ninguna playa, ni al cambiar de idioma con el panel
 *     cerrado: solo al abrirlo; mientras llegan se dice y se guarda su sitio, y si no
 *     llegan se dice tambien;
 *   · ninguna playa recomendada pasa de su media hora: ni al abrir el panel horas
 *     despues con la red colgada, ni con el panel abierto;
 *   · ↻ pide tambien las playas, pero solo si hay un dato mas nuevo que pedir;
 *   · abierto mientras la consulta del arranque sigue en camino, el panel sale entero;
 *   · al volver con el movil desbloqueado, lo caducado se quita y se pide;
 *   · la curva del dia marca la hora de la isla, tambien a las impares;
 *   · «El mar aquí», en el globo, lleva su advertencia tambien sin datos, y cambia de
 *     idioma aunque el mar salga de lo guardado;
 *   · todo, en los once idiomas, tambien al cambiar de idioma con el panel abierto.
 *
 *     node tools/probar_mar.js [puerto] [es,de]   (solo esos idiomas en la vuelta de los once)
 */
'use strict';
const { chromium } = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
const PUERTO = process.argv[2] || '8777';
const BASE = 'http://127.0.0.1:' + PUERTO + '/index.html';
const SOLO = (process.argv[3] || '').split(',').filter(Boolean);
const IDIOMAS = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'].filter(l => !SOLO.length || SOLO.includes(l));
const MIN = 60000, HORA = 60 * MIN;

let malos = 0, total = 0;
const caso = (nombre, ok, detalle) => {
  total++;
  if (!ok) malos++;
  console.log((ok ? '  ok   ' : ' FALLA ') + nombre + (ok || detalle === undefined ? '' : '\n        ' + (typeof detalle === 'string' ? detalle : JSON.stringify(detalle)).slice(0, 700)));
};

/* que consulta es: las siete costas (con sus 24 horas o la ligera del arranque), las playas, su viento o un globo */
function consulta(url) {
  const u = new URL(url), n = (u.searchParams.get('latitude') || '').split(',').length;
  if (u.hostname === 'marine-api.open-meteo.com') return n > 20 ? 'playas' : n > 1 ? (u.searchParams.get('hourly') ? 'costas' : 'ligera') : 'globo-mar';
  return n > 20 ? 'viento' : n > 1 ? 'otra' : 'globo-tiempo';
}

(async () => {
  const nav = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium' });

  /* abre la app con el reloj en «ahora» y Open-Meteo diciendo que sus datos son de «dato» (hora de Canarias) */
  async function abrir(o) {
    o = Object.assign({ ahora: '2026-12-24T12:20:00Z', dato: '2026-12-24T12:15', desfase: 0, lang: 'es', zona: 'Atlantic/Canary', ancho: 390, alto: 844 }, o);
    const ctx = await nav.newContext({ viewport: { width: o.ancho, height: o.alto }, isMobile: true, hasTouch: true, serviceWorkers: 'block', timezoneId: o.zona });
    const pg = await ctx.newPage();
    pg.errores = []; pg.on('pageerror', e => pg.errores.push(e.message));
    pg.om = { dato: o.dato, desfase: o.desfase, ola: o.ola, falla: Object.assign({}, o.falla) };
    pg.pedido = []; pg.enVuelo = 0; pg.esperan = [];
    const cuerpo = (r, x) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(x) });
    await pg.clock.install({ time: new Date(o.ahora) });
    await pg.route(u => !/^127\.0\.0\.1$/.test(u.hostname), r => r.abort());
    const contesta = r => {
      const u = new URL(r.request().url()), q = consulta(u.href), f = pg.om.falla[q] || pg.om.falla.todo, n = (u.searchParams.get('latitude') || '').split(',').length;
      pg.pedido.push(q);
      if (f === 'red') return r.abort('failed');
      if (f === 'colgada') return;                       // no contesta nunca
      if (f === 'espera') { pg.esperan.push(() => { pg.om.falla[q] = null; return contesta(r); }); return; }   // hasta pg.suelta()
      if (typeof f === 'number') return r.fulfill({ status: f, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"error":true,"reason":"Daily API request limit exceeded. Please try again tomorrow."}' });
      const base = { utc_offset_seconds: pg.om.desfase, timezone: 'Atlantic/Canary' };
      const h = [...Array(24)].map((_, i) => pg.om.dato.slice(0, 11) + String(i).padStart(2, '0') + ':00');
      const ola = pg.om.ola || [0.5, 7];                // altura y periodo
      const mar = Object.assign({}, base, { current: { time: pg.om.dato, interval: 900, wave_height: f === 'sin lectura' ? null : ola[0], wave_period: ola[1], swell_wave_height: 0.3, swell_wave_period: 8 } },
        u.searchParams.get('hourly') === null || q === 'globo-mar' ? {} : { hourly: { time: h, wave_height: h.map(() => ola[0]), wave_period: h.map(() => ola[1]), swell_wave_height: h.map(() => 0.3), swell_wave_period: h.map(() => 8) } });
      const aire = Object.assign({}, base, { current_units: { wind_speed_10m: 'km/h' }, current: { time: pg.om.datoViento || pg.om.dato, interval: 900, wind_speed_10m: 12, wind_direction_10m: 45, uv_index: 1, temperature_2m: 20, weather_code: 1 } });
      const uno = u.hostname === 'marine-api.open-meteo.com' ? mar : aire;
      return cuerpo(r, n > 1 ? [...Array(n)].map(() => uno) : uno);
    };
    await pg.route(u => /open-meteo\.com$/.test(u.hostname), async r => { pg.enVuelo++; try { await contesta(r); } catch (e) {} finally { pg.enVuelo--; } });
    await pg.route('**/datos/avisos-aemet.json', r => cuerpo(r, { fuente: 'AEMET', consultado: o.ahora, avisos: [] }));
    await pg.goto(BASE, { waitUntil: 'load' });
    await pg.waitForFunction(() => typeof setLang === 'function' && !!window.TGO_MAR && typeof renderBanoHoy === 'function', null, { timeout: 30000 });
    await pg.evaluate(l => {
      const v = document.getElementById('v19-welcome'); if (v) v.remove();
      const e = document.createElement('style'); e.textContent = '#mar-panel{animation:none!important}'; document.head.appendChild(e);
      setLang(l);
    }, o.lang);
    /* corre el reloj, y espera de verdad a que llegue lo que se haya pedido: con la maquina cargada tarda mas que el reloj */
    pg.llega = async () => { await pg.waitForTimeout(120); for (let i = 0; i < 200 && pg.enVuelo; i++) await pg.waitForTimeout(25); await pg.waitForTimeout(60); };
    pg.pasa = async ms => { await pg.clock.runFor(ms); await pg.llega(); };
    /* hasta que venza lo guardado de cada bloque, y ni un segundo mas: lo que se pide entonces tiene 9 s de ese reloj para contestar */
    pg.vence = async () => {
      for (const k of ['tgo_bano_cache_v2', 'tgo_mar_cache_v1']) {
        const falta = await pg.evaluate(k => { const c = JSON.parse(localStorage.getItem(k) || 'null'); return c ? c.ts + 30 * 60000 - Date.now() : 0; }, k);
        await pg.pasa(Math.max(0, falta) + 200);
      }
      await pg.pasa(500);
    };
    pg.toca = async (id, ms) => { await pg.evaluate(i => document.getElementById(i).click(), id); await pg.pasa(ms === undefined ? 1500 : ms); };
    pg.suelta = async () => { for (const f of pg.esperan.splice(0)) await f().catch(() => {}); await pg.llega(); await pg.pasa(300); };
    /* el movil, bloqueado hasta esa hora: el reloj avanza y los temporizadores no corren; al desbloquearlo, la pagina se entera */
    pg.desbloquea = async h => { await pg.clock.setSystemTime(new Date(h)); await pg.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await pg.pasa(1500); };
    pg.cerrar = () => ctx.close();
    await pg.pasa(6000);                                 // el arranque: solo las costas ligeras (4 s)
    return pg;
  }

  /* lo que hay en el panel abierto */
  const leer = pg => pg.evaluate(() => {
    const P = document.getElementById('mar-panel'), H = document.getElementById('bano-hoy-holder'), A = document.getElementById('mar-advertencia');
    P.scrollTop = 0;
    const ve = e => !!e && e.getClientRects().length > 0, t = s => { const e = P.querySelector(s); return ve(e) ? e.textContent.trim() : ''; };
    const q = P.getBoundingClientRect(), a = A && A.getBoundingClientRect();
    const rgba = s => { const m = (s.match(/[\d.]+/g) || []).map(Number); return m.length < 3 ? null : [m[0], m[1], m[2], m[3] === undefined ? 1 : m[3]]; };
    const sobre = (c, f) => [0, 1, 2].map(i => c[i] * c[3] + f[i] * (1 - c[3]));
    const lum = c => { const l = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; };
    const letra = e => { if (!ve(e)) return null; const cs = getComputedStyle(e), f = sobre(rgba(getComputedStyle(P).backgroundColor), [255, 255, 255]), c = sobre(rgba(cs.color), f), x = lum(c), y = lum(f);
      return { px: parseFloat(cs.fontSize), contraste: Math.round((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) * 10) / 10 }; };
    return {
      abierto: ve(P), playas: ve(H) ? H.querySelectorAll('[data-bano-id]').length : 0, horaPlayas: t('.bano-hoy-sub'),
      advertencia: ve(A) ? A.textContent.trim() : '', veces: P.textContent.split(UI_TX.marAdvertencia ? UI_TX.marAdvertencia[currentLang] : '¿?').length - 1,
      sinBajar: !!a && a.height > 0 && a.top >= q.top && a.bottom <= q.bottom + 0.5, pegada: H.nextElementSibling === A,
      letra: letra(A), letraHora: letra(P.querySelector('.bano-hoy-sub')), letraCostas: letra(P.querySelector('.mar-datos')),
      costas: P.querySelectorAll('#mar-list .mar-row').length, horaCostas: t('.mar-datos'), mensaje: t('#mar-list .mar-msg'),
      sinPlayas: ve(H) && !H.querySelector('[data-bano-id]') ? H.innerText.replace(/\s+/g, ' ').trim() : '', consejo: t('#mar-list .mar-guide'),
      titulo: t('#mar-title'), alerta: document.getElementById('mar-btn').classList.contains('alerta')
    };
  });
  const ES = 'Previsión Open-Meteo, no es un aviso oficial. La bandera de la playa y el socorrista mandan siempre.';
  const SIN_PLAYAS = '🏖️ Báñese hoy aquí: No se han podido consultar los datos de las playas. Vuelva a intentarlo más tarde.';
  const FALLO = 'No se ha podido consultar la previsión por costas. Vuelva a intentarlo más tarde.';
  const advertida = x => x.abierto && x.advertencia === ES && x.veces === 1 && x.sinBajar && x.pegada;
  let pg, x;

  console.log('=== la advertencia, conteste quien conteste ===');
  pg = await abrir(); await pg.toca('mar-btn'); x = await leer(pg);
  caso('todo contesta: tres playas, siete costas y la advertencia, pegada a las playas y sin bajar', advertida(x) && x.playas === 3 && x.costas === 7, x);
  caso(`se lee: a ${x.letra && x.letra.px} px y ${x.letra && x.letra.contraste}:1; las horas, a 11 px o mas y 4,5:1 o mas`,
    [x.letra, x.letraHora, x.letraCostas].every(l => l && l.px >= 11 && l.contraste >= 4.5) && x.letra.contraste >= 7, [x.letra, x.letraHora, x.letraCostas]);
  await pg.cerrar();
  for (const [f, dice] of [[429, 'un 429 (Open-Meteo corta)'], [503, 'un 503'], ['red', 'sin red'], ['sin lectura', 'el modelo sin lectura']]) {
    pg = await abrir({ falla: { costas: f } }); await pg.toca('mar-btn'); x = await leer(pg);
    caso(`las costas, ${dice}: las playas siguen, con su hora, y la advertencia tambien`, advertida(x) && x.playas === 3 && x.costas === 0 && /hoy a las 12:15/.test(x.horaPlayas), x);
    if (f !== 'sin lectura') caso(`  y dice que lo que falla es la prevision por costas, no la conexion ni el mar entero`, x.mensaje === FALLO, x.mensaje);
    await pg.cerrar();
  }
  pg = await abrir({ falla: { costas: 'colgada' } }); await pg.toca('mar-btn'); x = await leer(pg);
  caso('las costas, todavia consultando: la advertencia ya esta', advertida(x) && x.playas === 3 && x.costas === 0 && /^Consultando/.test(x.mensaje), x);
  await pg.pasa(9500); x = await leer(pg);
  caso('y a los 9 s, cuando se rinde, sigue', advertida(x) && x.playas === 3 && x.mensaje === FALLO, x);
  await pg.cerrar();
  for (const f of ['playas', 'viento']) {
    pg = await abrir({ falla: { [f]: 429 } }); await pg.toca('mar-btn'); x = await leer(pg);
    caso(`falla ${f === 'playas' ? 'el mar de las playas' : 'el viento de las playas'}: ninguna playa recomendada, y lo dice; las costas y la advertencia, si`, advertida(x) && x.sinPlayas === SIN_PLAYAS && x.costas === 7, x);
    await pg.cerrar();
  }
  pg = await abrir({ falla: { todo: 'red' } }); await pg.toca('mar-btn'); x = await leer(pg);
  caso('sin red y sin nada guardado: ninguna playa, dicho en los dos sitios, y la advertencia', advertida(x) && x.sinPlayas === SIN_PLAYAS && x.costas === 0 && x.mensaje === FALLO, x);
  await pg.cerrar();

  console.log('=== las playas, solo al abrir el 🌊 ===');
  const suyas = () => pg.pedido.filter(q => /playas|viento/.test(q)).length, hueco = () => pg.evaluate(() => { const H = document.getElementById('bano-hoy-holder'); return { alto: H.getBoundingClientRect().height, huecos: H.querySelectorAll('.bano-hueco').length, texto: H.innerText.replace(/\s+/g, ' ').trim() }; });
  pg = await abrir(); await pg.evaluate(() => { setLang('de'); setLang('es'); return fetchWxAlerts(); }); await pg.pasa(10 * MIN); await pg.desbloquea('2026-12-24T13:30:00Z');
  caso('diez minutos con la app abierta, dos cambios de idioma, los avisos de AEMET y el movil bloqueado una hora: solo la del arranque, las siete costas', pg.pedido.join() === 'ligera', pg.pedido);
  pg.om.dato = '2026-12-24T13:30'; pg.pedido.length = 0; await pg.toca('mar-btn'); x = await leer(pg);
  caso('al abrir el panel: las playas, su viento y las costas, una vez, y salen tres', pg.pedido.slice().sort().join() === 'costas,playas,viento' && x.playas === 3, [pg.pedido, x]);
  pg.pedido.length = 0; await pg.toca('mar-close'); await pg.pasa(5 * MIN);
  const alMomento = await pg.evaluate(async () => { document.getElementById('mar-btn').click(); for (let i = 0; i < 20; i++) await Promise.resolve(); return document.querySelectorAll('#bano-hoy-holder [data-bano-id]').length; });
  caso('cerrar y abrir a los cinco minutos: las de antes, al momento, y sin pedir nada', alMomento === 3 && pg.pedido.length === 0, [alMomento, pg.pedido]);
  await pg.toca('mar-close'); await pg.pasa(30 * MIN); caso('cerrado y caducado: nada', pg.pedido.length === 0, pg.pedido);
  await pg.toca('mar-btn'); caso('y al abrirlo otra vez, otra vez', suyas() === 2, pg.pedido);
  await pg.cerrar();
  pg = await abrir({ falla: { playas: 'espera' } }); await pg.toca('mar-btn', 1200); x = await leer(pg); const h0 = await hueco(); await pg.suelta(); const h1 = await hueco();
  caso('mientras llegan: el titulo, «Consultando…» y el sitio de las tres; y la advertencia', h0.texto === '🏖️ Báñese hoy aquí: Consultando el estado del mar…' && h0.huecos === 3 && advertida(x), [h0, x]);
  caso(`al llegar no empujan lo de abajo: de ${Math.round(h0.alto)} a ${Math.round(h1.alto)} px`, h1.huecos === 0 && Math.abs(h1.alto - h0.alto) <= 4 && (await leer(pg)).playas === 3, [h0, h1]);
  await pg.cerrar();
  pg = await abrir({ falla: { viento: 'colgada' } }); await pg.toca('mar-btn', 9500); x = await leer(pg);
  caso('si a los 9 s no han llegado: lo dice', x.sinPlayas === SIN_PLAYAS && x.costas === 7 && advertida(x), x);
  pg.om.falla = {}; pg.pedido.length = 0; await pg.toca('mar-refresh'); caso('y con ↻ se piden otra vez, y salen', suyas() === 2 && (await leer(pg)).playas === 3, pg.pedido);
  await pg.cerrar();
  pg = await abrir({ ola: [3, 9] }); await pg.toca('mar-btn'); await pg.toca('mar-close');
  {
    const otra = await pg.context().newPage(); otra.pedido = []; await otra.clock.install({ time: new Date('2026-12-24T12:26:00Z') });
    await otra.route(u => !/^127\.0\.0\.1$/.test(u.hostname), r => { if (/open-meteo/.test(r.request().url())) otra.pedido.push(consulta(r.request().url())); return r.abort(); });
    await otra.goto(BASE, { waitUntil: 'load' }); await otra.waitForFunction(() => !!window.TGO_MAR, null, { timeout: 30000 }); await otra.clock.runFor(6000); await otra.waitForTimeout(300);
    caso('abrir la app otra vez a los seis minutos: ni la del arranque, y el aviso del boton sale de lo guardado', otra.pedido.length === 0 && await otra.evaluate(() => document.getElementById('mar-btn').classList.contains('alerta')), otra.pedido);
  }
  await pg.cerrar();

  console.log('=== de noche, ninguna ===');
  const NOCHE = h => '🌙 De noche no se bañe. Las playas recomendadas vuelven al salir el sol: ' + h + '.';
  const alSol = async pg => { const h = (await pg.evaluate(() => { document.getElementById('mc-btn').click(); const t = document.querySelector('.mc-sunset-time').textContent; document.getElementById('mc-btn').click(); return t; })).match(/(\d\d):(\d\d)/); return h[0]; };
  pg = await abrir({ ahora: '2026-12-24T20:20:00Z', dato: '2026-12-24T20:15', ola: [1.1, 6] }); const alArrancar = pg.pedido.slice(); await pg.toca('mar-btn'); x = await leer(pg);
  caso('a las 20:20 del 24 de diciembre: ninguna; lo dice, y cuando vuelven; la advertencia, pegada', x.playas === 0 && x.sinPlayas === NOCHE('mañana a las 07:56') && advertida(x), x);
  caso('las costas siguen, con su dato; y no mandan a nadie al agua', x.costas === 7 && /hoy a las 20:15/.test(x.horaCostas) && x.consejo === 'Hay movimiento. De noche no se bañe.', x);
  caso('y no se pide ninguna playa, ni al arrancar ni al abrir', !alArrancar.concat(pg.pedido).some(q => /playas|viento/.test(q)), pg.pedido);
  await pg.toca('mar-refresh'); caso('ni con ↻', !pg.pedido.some(q => /playas|viento/.test(q)) && (await leer(pg)).sinPlayas === NOCHE('mañana a las 07:56'), pg.pedido);
  await pg.cerrar();
  for (const [que, o, debe] of [
    ['a las cinco de la mañana', { ahora: '2026-12-25T05:00:00Z', dato: '2026-12-25T05:00' }, NOCHE('hoy a las 07:56')],
    ['en julio, a las 21:30 de la isla', { ahora: '2027-07-10T20:30:00Z', dato: '2027-07-10T21:30', desfase: 3600 }, NOCHE('mañana a las 07:17')],
    ['a las 20:30 de Sofia, que en la isla son las 18:30', { ahora: '2026-12-24T18:30:00Z', dato: '2026-12-24T18:30', zona: 'Europe/Sofia' }, NOCHE('mañana a las 07:56 (hora de Canarias)')],
    ['a las 19:30 de Sofia, que en la isla son las 17:30 y hay sol', { ahora: '2026-12-24T17:30:00Z', dato: '2026-12-24T17:30', zona: 'Europe/Sofia' }, null],
    ['en julio, a las 20:50 de la isla, todavia con sol', { ahora: '2027-07-10T19:50:00Z', dato: '2027-07-10T20:45', desfase: 3600 }, null]
  ]) {
    pg = await abrir(o); await pg.toca('mar-btn'); x = await leer(pg);
    caso(`${que}: ${debe ? 'ninguna' : 'tres'}`, debe ? x.playas === 0 && x.sinPlayas === debe : x.playas === 3, x);
    await pg.cerrar();
  }
  pg = await abrir({ ahora: '2026-12-24T18:10:00Z', dato: '2026-12-24T18:00', ola: [1.1, 6] }); await pg.toca('mar-btn'); x = await leer(pg);
  const puesta = await alSol(pg); await pg.evaluate(() => { const p = document.getElementById('mar-panel'); if (p.style.display !== 'block') document.getElementById('mar-btn').click(); }); await pg.pasa(500);
  const faltan = (Date.parse('2026-12-24T' + puesta + ':00Z') - await pg.evaluate(() => Date.now()));
  pg.pedido.length = 0; await pg.pasa(faltan - 45000); const antes = await leer(pg); await pg.pasa(90000); const despues = await leer(pg);
  caso(`con el panel abierto al ponerse el sol, a la hora que dice el panel del tiempo (${puesta}): hay tres hasta entonces y ninguna despues, sin pedir nada`, faltan > 0 && x.playas === 3 && antes.playas === 3 && despues.playas === 0 && despues.sinPlayas === NOCHE('mañana a las 07:56') && !pg.pedido.length, [faltan, antes, despues, pg.pedido]);
  caso('y el consejo de las costas cambia con el', antes.consejo === 'Hay movimiento. Báñese en playas con socorrista y no se aleje.' && despues.consejo === 'Hay movimiento. De noche no se bañe.', [antes.consejo, despues.consejo]);
  await pg.cerrar();
  pg = await abrir({ ahora: '2026-12-25T07:50:00Z', dato: '2026-12-25T07:45' }); await pg.toca('mar-btn'); x = await leer(pg); await pg.pasa(await pg.evaluate(() => TGO_SOL.sale(Date.now()) - Date.now()) + 200); await pg.pasa(500); const luz = await leer(pg);
  caso('con el panel abierto al salir el sol: vuelven', x.playas === 0 && luz.playas === 3, [x, luz]);
  await pg.cerrar();
  pg = await abrir({ ahora: '2026-12-24T17:00:00Z', dato: '2026-12-24T17:00' }); await pg.toca('mar-btn'); x = await leer(pg); pg.om.dato = '2026-12-24T21:00'; await pg.desbloquea('2026-12-24T21:00:00Z'); const vuelto = await leer(pg);
  caso('el movil, bloqueado a las 17:00 y desbloqueado a las 21:00: ninguna', x.playas === 3 && vuelto.playas === 0 && vuelto.sinPlayas === NOCHE('mañana a las 07:56'), [x, vuelto]);
  await pg.cerrar();
  pg = await abrir({ ahora: '2026-12-24T18:16:00Z', dato: '2026-12-24T18:15', falla: { playas: 'espera' } }); await pg.toca('mar-btn', 500); await pg.clock.setSystemTime(new Date('2026-12-24T18:18:00Z')); await pg.suelta(); x = await leer(pg);
  caso('pedidas con el ultimo sol y llegadas ya de noche: ninguna', x.playas === 0 && x.sinPlayas === NOCHE('mañana a las 07:56'), x);
  await pg.cerrar();
  pg = await abrir();
  {
    const A = require(require('path').join(__dirname, '..', 'vendor', 'astronomy.browser.min.js')), obs = new A.Observer(28.29, -16.63, 0), dias = [];
    for (let d = Date.UTC(2027, 0, 1); d < Date.UTC(2028, 0, 1); d += 864e5) dias.push(d);
    const suyo = await pg.evaluate(ds => ds.map(d => [TGO_SOL.sale(d), TGO_SOL.pone(d)]), dias);
    let peor = 0; dias.forEach((d, i) => [1, -1].forEach((dir, j) => { peor = Math.max(peor, Math.abs(A.SearchRiseSet(A.Body.Sun, obs, dir, new Date(d), 1).date - suyo[i][j])); }));
    caso(`la salida y la puesta de los 365 dias de 2027, contra Astronomy Engine: ${Math.round(peor / 1000)} s, la mayor diferencia`, peor < 9e4);
    caso('de dia y de noche, sin huecos: a cada minuto de un dia, la proxima puesta o la proxima salida es la que toca', await pg.evaluate(() => { let c = 0, v = TGO_SOL.noche(Date.UTC(2027, 2, 28)); for (let t = Date.UTC(2027, 2, 28); t < Date.UTC(2027, 2, 29); t += 6e4) { const n = TGO_SOL.noche(t); if (n !== v) { c++; v = n; } if (TGO_SOL.sale(t) <= t || TGO_SOL.pone(t) <= t || (n ? TGO_SOL.sale(t) > TGO_SOL.pone(t) : TGO_SOL.pone(t) > TGO_SOL.sale(t))) return false; } return c === 2; }));
  }
  await pg.cerrar();

  console.log('=== abierto con la consulta del arranque todavia en camino ===');
  pg = await abrir({ falla: { ligera: 'colgada', costas: 'espera' } }); await pg.toca('mar-btn'); x = await leer(pg);
  caso('el panel sale entero: su titulo, «Consultando…» y la advertencia (salia sin titulo, sin costas y sin una palabra)', x.titulo === '🌊 El mar hoy' && /^Consultando/.test(x.mensaje) && advertida(x), x);
  await pg.suelta(); x = await leer(pg);
  caso('y al llegar, las siete costas', x.costas === 7 && !x.mensaje, x);
  await pg.cerrar();
  pg = await abrir({ falla: { ligera: 'espera' } }); await pg.toca('mar-btn'); await pg.suelta();
  await pg.evaluate(() => document.querySelector('#mar-list .mar-row').click()); await pg.pasa(300);
  caso('la del arranque llega despues: no pisa a la completa, que trae la curva de las 24 horas', await pg.evaluate(() => document.querySelectorAll('#mar-list .mar-bar').length) === 12);
  await pg.cerrar();
  pg = await abrir({ ola: [3, 9] }); caso('con el mar peligroso, el boton avisa al arrancar, sin abrir nada', (await leer(pg)).alerta === true);
  pg.om.ola = [0.5, 7]; await pg.toca('mar-btn'); caso('y deja de avisar cuando el panel lo ve en calma', (await leer(pg)).alerta === false);
  await pg.cerrar();

  console.log('=== el movil bloqueado con el panel abierto ===');
  pg = await abrir(); await pg.toca('mar-btn'); pg.om.dato = '2026-12-24T14:45'; pg.pedido.length = 0; await pg.desbloquea('2026-12-24T14:50:00Z'); x = await leer(pg);
  caso('al desbloquearlo dos horas y media despues: las playas y las costas, pedidas y con su hora nueva', /14:45/.test(x.horaPlayas) && /14:45/.test(x.horaCostas) && pg.pedido.slice().sort().join() === 'costas,playas,viento', [x.horaPlayas, x.horaCostas, pg.pedido]);
  pg.pedido.length = 0; await pg.desbloquea('2026-12-24T15:00:00Z');
  caso('a los diez minutos: nada, que lo pintado todavia vale', pg.pedido.length === 0, pg.pedido);
  pg.om.falla = { todo: 'red' }; await pg.desbloquea('2026-12-24T17:00:00Z'); x = await leer(pg);
  caso('y sin red: ni las playas ni las costas de antes', x.playas === 0 && x.costas === 0 && x.mensaje === FALLO && advertida(x), x);
  await pg.cerrar();
  pg = await abrir(); pg.pedido.length = 0; await pg.desbloquea('2026-12-24T17:50:00Z');
  caso('con el panel cerrado, al volver no se pide nada', pg.pedido.length === 0, pg.pedido);
  await pg.cerrar();

  console.log('=== la curva del dia ===');
  for (const [ahora, zona, debe] of [['2026-12-24T12:20:00Z', 'Atlantic/Canary', '12'], ['2026-12-24T13:20:00Z', 'Atlantic/Canary', '12'], ['2026-12-24T12:20:00Z', 'Europe/Sofia', '12'], ['2026-12-24T12:20:00Z', 'America/New_York', '12']]) {
    pg = await abrir({ ahora, zona, dato: ahora.slice(0, 14) + '15' }); await pg.toca('mar-btn'); await pg.evaluate(() => document.querySelector('#mar-list .mar-row').click()); await pg.pasa(300);
    const m = await pg.evaluate(() => [...document.querySelectorAll('.mar-bar-h.now')].map(e => e.textContent).join());
    caso(`a las ${ahora.slice(11, 16)} de la isla, con el telefono en la hora de ${zona}: marca la barra de las ${m || '(ninguna)'}`, m === debe, m);
    await pg.cerrar();
  }

  console.log('=== de cuando es cada dato ===');
  pg = await abrir(); await pg.toca('mar-btn'); x = await leer(pg);
  caso('las playas: «Datos de viento y mar: hoy a las 12:15», la hora de Open-Meteo y no la del telefono (12:20)', x.horaPlayas === 'Datos de viento y mar: hoy a las 12:15 · se descartan las costas movidas', x.horaPlayas);
  caso('las costas: «Datos del mar: hoy a las 12:15»', x.horaCostas === 'Datos del mar: hoy a las 12:15', x.horaCostas);
  await pg.toca('mar-close', 0); pg.om.dato = '2026-12-24T12:30'; pg.om.falla = { playas: 'red', viento: 'red' };
  await pg.pasa(20 * MIN); await pg.evaluate(() => localStorage.removeItem('tgo_mar_cache_v1')); await pg.toca('mar-btn'); x = await leer(pg);
  caso('a los 20 minutos, las playas de lo guardado (12:15) y las costas recien pedidas (12:30): cada una dice la suya', x.playas === 3 && /hoy a las 12:15/.test(x.horaPlayas) && x.costas === 7 && /hoy a las 12:30/.test(x.horaCostas), [x.horaPlayas, x.horaCostas]);
  await pg.cerrar();
  const horas = [
    ['el viento, un cuarto de hora mas viejo que el mar: vale el mas viejo', { datoViento: '2026-12-24T12:00' }, /: hoy a las 12:00 ·/],
    ['pasada la medianoche, un dato de las 23:45', { ahora: '2026-12-25T00:05:00Z', dato: '2026-12-24T23:45' }, /: ayer a las 23:45$/],
    ['a la una', { ahora: '2026-12-25T01:20:00Z', dato: '2026-12-25T01:15' }, /: hoy a la 01:15$/],
    ['en julio (Canarias, una hora por delante de UTC)', { ahora: '2027-07-10T16:20:00Z', dato: '2027-07-10T17:15', desfase: 3600 }, /: hoy a las 17:15 ·/],
    ['un telefono con la hora de Sofia: lo dice', { zona: 'Europe/Sofia' }, /: hoy a las 12:15 \(hora de Canarias\) ·/],
    ['uno con la de Londres, que es la misma: no lo dice', { zona: 'Europe/London' }, /: hoy a las 12:15 ·/]
  ];
  for (const [que, o, re] of horas) {
    pg = await abrir(o);
    if (o.datoViento) { pg.om.datoViento = o.datoViento; await pg.evaluate(() => { localStorage.removeItem('tgo_bano_cache_v2'); return renderBanoHoy(); }); }
    await pg.toca('mar-btn'); x = await leer(pg);
    const hora = x.playas ? x.horaPlayas : x.horaCostas;         // de noche, sin playas: la de las costas
    caso(`${que}: «${(hora.split(' · ')[0] || '')}»`, re.test(hora) && x.playas === (/T0[01]:/.test(o.ahora || '') ? 0 : 3), hora);
    await pg.cerrar();
  }
  pg = await abrir(); await pg.toca('mar-btn'); await pg.toca('mar-close');
  await pg.evaluate(() => { const c = JSON.parse(localStorage.getItem('tgo_bano_cache_v2')); delete c.hora; localStorage.setItem('tgo_bano_cache_v2', JSON.stringify(c)); });
  await pg.toca('mar-btn'); x = await leer(pg);
  caso('lo guardado por la version anterior, sin hora: dice cuando se pidio', x.playas === 3 && /: hoy a las 12:20 ·/.test(x.horaPlayas), x.horaPlayas);
  await pg.cerrar();

  console.log('=== ninguna recomendacion pasa de su media hora ===');
  pg = await abrir(); await pg.toca('mar-btn'); await pg.toca('mar-close'); pg.om.falla = { todo: 'colgada' };
  await pg.pasa(5 * HORA); await pg.toca('mar-btn', 0); const alAbrir = await leer(pg); await pg.pasa(1500); x = await leer(pg);
  caso('cinco horas despues, con la red colgada: al abrir no hay playas de entonces, ni en el primer instante', alAbrir.abierto && alAbrir.playas === 0 && x.playas === 0 && advertida(x), [alAbrir, x]);
  await pg.pasa(10000); x = await leer(pg);
  caso('ni cuando la red se rinde', x.sinPlayas === SIN_PLAYAS && x.mensaje === FALLO && advertida(x), x);
  await pg.cerrar();
  pg = await abrir(); await pg.toca('mar-btn'); pg.om.dato = '2026-12-24T12:45'; pg.pedido.length = 0; await pg.vence(); x = await leer(pg);
  caso('con el panel abierto mas de media hora: playas y costas se piden otra vez, con su hora nueva', x.playas === 3 && /12:45/.test(x.horaPlayas) && x.costas === 7 && /12:45/.test(x.horaCostas), [x, pg.pedido]);
  pg.om.falla = { todo: 'red' }; await pg.vence(); x = await leer(pg);
  caso('y si entonces no hay red, las playas se quitan y la advertencia sigue', x.sinPlayas === SIN_PLAYAS && advertida(x), x);
  await pg.cerrar();

  console.log('=== el boton ↻ ===');
  pg = await abrir(); await pg.toca('mar-btn'); pg.pedido.length = 0; await pg.toca('mar-refresh');
  caso('a los pocos minutos: solo las costas (el dato de las playas es el mismo hasta el cuarto de hora siguiente)', pg.pedido.join() === 'costas', pg.pedido);
  await pg.pasa(12 * MIN); pg.om.dato = '2026-12-24T12:30'; pg.pedido.length = 0; await pg.toca('mar-refresh'); x = await leer(pg);
  caso('con un dato nuevo: las playas y las costas, las dos con la hora nueva', pg.pedido.slice().sort().join() === 'costas,playas,viento' && x.playas === 3 && /12:30/.test(x.horaPlayas) && /12:30/.test(x.horaCostas), [pg.pedido, x.horaPlayas, x.horaCostas]);
  await pg.pasa(16 * MIN); pg.om.falla = { todo: 429 }; await pg.toca('mar-refresh'); x = await leer(pg);
  caso('y si no contesta: las playas de antes, con su hora, y la advertencia', x.playas === 3 && /12:30/.test(x.horaPlayas) && x.mensaje === FALLO && advertida(x), x);
  await pg.cerrar();
  pg = await abrir({ falla: { playas: 'red' } }); await pg.toca('mar-btn'); pg.om.falla = {}; pg.pedido.length = 0;
  await pg.evaluate(() => { document.getElementById('mar-refresh').click(); renderBanoHoy(); renderBanoHoy(true); }); await pg.pasa(1500); x = await leer(pg);
  caso('sin playas y con la red de vuelta: salen; y tres peticiones a la vez son una', x.playas === 3 && pg.pedido.filter(q => q === 'playas').length === 1, [x.playas, pg.pedido]);
  await pg.cerrar();

  console.log('=== los once idiomas ===');
  const castellano = /Previsi[oó]n Open|Datos de|Datos del|se descartan|No se ha podido|hoy a las|hora de Canarias/;
  for (const L of IDIOMAS) {
    pg = await abrir({ lang: L, zona: 'Europe/Sofia', falla: { costas: 429 } }); await pg.toca('mar-btn'); x = await leer(pg);
    const fila = await pg.evaluate(() => ({ a: (UI_TX.marAdvertencia || {})[currentLang], canaria: UI_TX.wxHoraCanarias[currentLang], hoy: UI_TX.wxHoyA[currentLang].replace('{h}', wxHora('2026-12-24T12:15:00Z')) }));
    pg.om.falla = {}; await pg.toca('mar-refresh'); const y = await leer(pg);
    const todo = [x.advertencia, x.horaPlayas, x.mensaje, y.horaCostas].join(' | ');
    caso(`[${L}] la advertencia, la hora de las playas y la de las costas, y el fallo, en su idioma`,
      x.advertencia === fila.a && x.veces === 1 && x.playas === 3 && [x.horaPlayas, y.horaCostas].every(s => s.includes(fila.hoy) && s.includes('(' + fila.canaria + ')')) && x.mensaje.length > 10
      && !/[{}]|undefined|null/.test(todo) && (L === 'es' || !castellano.test(todo)), todo);
    caso(`[${L}] a 375 px de ancho, sin bajar y sin salirse`, await (async () => {
      await pg.setViewportSize({ width: 375, height: 667 }); await pg.waitForTimeout(120); const z = await leer(pg);
      const s = await pg.evaluate(() => { const P = document.getElementById('mar-panel'); return P.scrollWidth <= P.clientWidth; }); return z.sinBajar && z.playas === 3 && s;
    })());
    await pg.cerrar();
  }
  for (const L of IDIOMAS) {
    pg = await abrir({ lang: L, falla: { playas: 'colgada' } }); await pg.toca('mar-btn', 1200); const a = (await hueco()).texto; await pg.pasa(9500); const b = (await leer(pg)).sinPlayas;
    const suyo = await pg.evaluate(() => { const T = LANGS[currentLang].banoHoyTitle; return { a: '🏖️ ' + T + ' ' + TGO_MAR.consultando(), b: '🏖️ ' + T + ' ' + UI_TX.banoHoyError[currentLang] }; });
    caso(`[${L}] mientras llegan las playas y si no llegan, en su idioma`, a === suyo.a && b === suyo.b && a.length > 12 && b.length > 20 && (L === 'es' || !/Consultando|Báñese|playas/.test(a + b)), [a, b, suyo]);
    await pg.cerrar();
    pg = await abrir({ lang: L, zona: 'Europe/Sofia', ahora: '2026-12-24T20:20:00Z', dato: '2026-12-24T20:15', ola: [1.1, 6] }); await pg.toca('mar-btn'); x = await leer(pg);
    const z = await pg.evaluate(() => {
      const de = (h, p) => TGO_MAR.estado({ waveH: h, waveP: p, swellH: 0.2, swellP: 6 }), casos = [[0.5, 7], [1.1, 6], [1.8, 6], [3, 8]], noche = casos.map(c => de(...c));
      const q = TGO_SOL.noche; TGO_SOL.noche = () => false; const dia = casos.map(c => de(...c)); TGO_SOL.noche = q;
      return { n: noche.map(e => e.consejo), d: dia.map(e => e.consejo), niveles: noche.map(e => e.nivel).join(), regla: UI_TX.banoNoche[currentLang], vuelve: UI_TX.banoNocheVuelve[currentLang], hora: TGO_AVISOS.momento(new Date(TGO_SOL.sale(Date.now())).toISOString()) };
    });
    const bien = i => { const uno = z.n[i].slice(0, z.n[i].length - z.regla.length).trim(); return z.n[i].endsWith(z.regla) && uno.length > 5 && /[.。]$/.test(uno) && z.d[i].startsWith(uno) && z.d[i].length > uno.length && z.d[i] !== z.n[i]; };
    caso(`[${L}] de noche: ninguna playa, la regla y la hora de la salida, en su idioma`, x.playas === 0 && x.sinPlayas === '🌙 ' + z.regla + ' ' + z.vuelve.replace('{h}', z.hora) && /07:56/.test(z.hora) && !/[{}]|undefined/.test(x.sinPlayas) && (L === 'es' || !/noche|playas|mañana|Canarias\)/.test(x.sinPlayas)), [x.sinPlayas, z.hora]);
    caso(`[${L}] y el consejo: en calma y moderado, como esta el mar y la regla; con mar fuerte o peligroso, el de siempre`, z.niveles === 'calma,moderado,fuerte,peligroso' && bien(0) && bien(1) && z.n[2] === z.d[2] && z.n[3] === z.d[3] && x.consejo === z.n[1], z);
    await pg.cerrar();
  }
  pg = await abrir({ falla: { costas: 503 } }); await pg.toca('mar-btn');
  const cambio = [];
  for (const L of ['de', 'zh', 'ro', 'es']) { await pg.evaluate(l => setLang(l), L); await pg.pasa(400); const z = await leer(pg); const e = await pg.evaluate(() => [(UI_TX.marAdvertencia || {})[currentLang], UI_TX.wxHoyA[currentLang].replace('{h}', wxHora('2026-12-24T12:15:00Z'))]); if (z.advertencia !== e[0] || !z.horaPlayas.includes(e[1])) cambio.push([L, z.advertencia, z.horaPlayas]); }
  caso('al cambiar de idioma con el panel abierto, la advertencia y la hora de las playas cambian con el', !cambio.length, cambio);
  await pg.cerrar();

  console.log('=== «El mar aquí», en el globo ===');
  for (const [falla, dice] of [[{ 'globo-mar': 429, 'globo-tiempo': 429 }, 'sin datos'], [{ 'globo-mar': 'colgada', 'globo-tiempo': 'colgada' }, 'mientras llegan'], [{}, 'con datos']]) {
    pg = await abrir({ falla });
    const r = {};
    for (const suya of [false, true]) {
      const id = await pg.evaluate(s => { const p = places.find(q => q.category === 'playa' && (q.warn === 'mar') === s && markerMap[q.id]); map.setView([p.lat, p.lng], 15, { animate: false }); return p.id; }, suya);
      await pg.pasa(800); await pg.evaluate(i => markerMap[i].openPopup(), id); await pg.pasa(800);
      await pg.evaluate(() => document.querySelector('.popup-sea-toggle').click()); await pg.pasa(800);
      r[suya] = await pg.evaluate(() => ({ general: [...document.querySelectorAll('.popup-sea-details .popup-sea-warn')].filter(e => e.textContent.includes(SEA_WARN.es)).length, dice: document.querySelector('.popup-sea-details').innerText.slice(0, 80) }));
      await pg.evaluate(() => map.closePopup()); await pg.pasa(400);
    }
    caso(`${dice}: la advertencia general, una vez; y en la ficha que ya trae la suya, ninguna`, r[false].general === 1 && r[true].general === 0, r);
    caso('  sin errores de pagina', pg.errores.length === 0, pg.errores);
    await pg.cerrar();
  }
  pg = await abrir({ ola: [1.1, 6] });
  const suGlobo = async () => {
    const id = await pg.evaluate(() => { const p = places.find(q => q.category === 'playa' && q.warn !== 'mar' && markerMap[q.id]); map.setView([p.lat, p.lng], 15, { animate: false }); return p.id; });
    await pg.pasa(800); await pg.evaluate(i => markerMap[i].openPopup(), id); await pg.pasa(800);
    await pg.evaluate(() => document.querySelector('.popup-sea-toggle').click()); await pg.pasa(800);
    const r = await pg.evaluate(() => [...document.querySelectorAll('.popup-sea-details .popup-sea-k, .popup-sea-details .popup-sea-warn')].map(e => e.textContent).join(' | '));
    await pg.evaluate(() => map.closePopup()); await pg.pasa(400); return r;
  };
  const gDia = await suGlobo(); await pg.clock.setSystemTime(new Date('2026-12-24T12:29:00Z'));
  await pg.evaluate(() => { TGO_SOL.noche = () => true; }); pg.pedido.length = 0; const gNoche = await suGlobo(); await pg.evaluate(() => { TGO_SOL.noche = () => false; });
  caso('de dia, el consejo de siempre; de noche no manda al agua, aunque el mar salga de lo guardado', /Báñese en playas con socorrista/.test(gDia) && /Hay movimiento\. De noche no se bañe\./.test(gNoche) && !/Báñese en playas/.test(gNoche) && !pg.pedido.some(q => /globo/.test(q)), [gDia, gNoche, pg.pedido]);
  const gEs = await suGlobo(); pg.pedido.length = 0; await pg.evaluate(() => setLang('de')); await pg.pasa(800); const gDe = await suGlobo();
  caso('al cambiar de idioma, el mismo globo sale en el nuevo, sin pedir otra vez el mar', /Olas/.test(gEs) && /Wellen/.test(gDe) && !/Olas|piscinas naturales|socorrista/i.test(gDe) && !pg.pedido.some(q => /globo/.test(q)), [gEs, gDe, pg.pedido]);
  await pg.cerrar();

  await nav.close();
  console.log('\n' + (malos ? malos + ' de ' + total + ' fallan' : total + ' de ' + total));
  process.exit(malos ? 1 : 0);
})().catch(e => { console.error(e && e.stack || e); process.exit(2); });
