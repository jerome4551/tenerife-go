#!/usr/bin/env node
/* auditar_manifiesto.js — manifest.webmanifest: lo que hace que la app se pueda instalar, y con qué identidad
 * (6 de diciembre de 2026; auditoría del 4-12, D6).
 *
 * El manifiesto no decía ni «id» ni «scope». Sin «id», el navegador toma como identidad de la app instalada su
 * start_url: el día que start_url cambie (otra página de entrada, un parámetro), el móvil la vería como una app
 * distinta de la que ya tiene instalada. Sin «scope», lo calcula de start_url, y cambiaría con ella. Ahora van
 * los dos escritos, CON LOS VALORES QUE YA TENÍAN: la identidad de las apps instaladas no se mueve (Chromium lo
 * llama «recommendedId»: el id que hay que poner para que la app siga siendo la misma).
 *
 * Sin navegador:
 *   · el manifiesto es JSON y dice nombre, pantalla (standalone), colores e iconos;
 *   · «id»: /index.html, la identidad que tienen las apps ya instaladas (era su start_url cuando no había «id»),
 *     escrita desde la raíz del dominio, que es contra lo que el navegador la resuelve. Si un día cambia
 *     start_url, «id» NO cambia: para eso está;
 *   · «scope»: la carpeta de la app; es el ámbito con el que se registra el service worker (index.html), y
 *     dentro quedan start_url, los atajos y las páginas fijas que la app abre;
 *   · cada icono existe, es un PNG y mide lo que el manifiesto dice; hay uno de 192, uno de 512 y uno «maskable»;
 *   · index.html lo enlaza y el service worker lo guarda con la app.
 * Con navegador (Chromium, con la app servida en PUERTO; se le pregunta por el protocolo de depuración):
 *   · lee el manifiesto sin ningún error;
 *   · la identidad de la app es la de siempre, …/index.html;
 *   · el ámbito es la carpeta de la app, y no hay más pega para instalarla que la de la propia prueba.
 *
 *     node tools/auditar_manifiesto.js PUERTO              (lo corre auditar.sh)
 *     node tools/auditar_manifiesto.js --sin-navegador
 */
'use strict';
const fs = require('fs');
const path = require('path');

const RAIZ = path.dirname(__dirname);
const ARG = process.argv.slice(2);
const PUERTO = ARG.find(a => /^\d+$/.test(a)) || '8766';
const SIN_NAVEGADOR = ARG.includes('--sin-navegador');
const SITIO = 'http://127.0.0.1:' + PUERTO + '/';

let fallos = 0, hechos = 0;
function ok(c, txt, det) {
  hechos++;
  if (c) console.log('  OK  ' + txt);
  else { fallos++; console.log('  MAL ' + txt + (det !== undefined ? '   -> ' + (typeof det === 'string' ? det : JSON.stringify(det)) : '')); }
}
const leer = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const url = (u, base) => { try { return new URL(u, base).href; } catch (e) { return null; } };

let man = null;
try { man = JSON.parse(leer('manifest.webmanifest')); } catch (e) { ok(false, 'manifest.webmanifest es JSON', e.message); }

if (man) {
  console.log('=== manifest.webmanifest, leído del fichero ===');
  /* Donde vive la app: su dominio (CNAME), en la raíz. Las direcciones del manifiesto se resuelven contra la del
     propio manifiesto, menos «id», que el navegador resuelve contra el origen de start_url. */
  const dominio = (fs.existsSync(path.join(RAIZ, 'CNAME')) ? leer('CNAME').trim() : '') || 'tenerifego.app';
  const BASE = 'https://' + dominio + '/', MAN = BASE + 'manifest.webmanifest';
  const inicio = url(man.start_url, MAN);
  ok(man.name === 'Tenerife Go' && typeof man.short_name === 'string' && man.short_name.length > 0 && man.short_name.length <= 12,
     'nombre «Tenerife Go» y un nombre corto que cabe bajo el icono (12 letras como mucho)', man.short_name);
  ok(man.display === 'standalone', 'se abre como una app (display: standalone)', man.display);
  ok(/^#[0-9A-Fa-f]{6}$/.test(man.background_color || '') && /^#[0-9A-Fa-f]{6}$/.test(man.theme_color || ''), 'dice sus dos colores');
  ok(!!inicio && inicio.indexOf(BASE) === 0, 'start_url es una página de la app', man.start_url);

  ok(typeof man.id === 'string' && man.id.charAt(0) === '/' && man.id.charAt(1) !== '/', '«id» está, escrito desde la raíz del dominio (el navegador lo resuelve contra el origen, no contra la carpeta)', man.id);
  /* La identidad de siempre. Hasta el 6 de diciembre de 2026 no había «id» y el navegador usaba start_url,
     …/index.html: eso es lo que tienen apuntado los móviles que ya instalaron la app. No se cambia nunca. */
  const IDENTIDAD = BASE + 'index.html';
  ok(url(man.id, new URL(BASE).origin) === IDENTIDAD, '«id» es /index.html: la identidad que tienen las apps ya instaladas', url(man.id, new URL(BASE).origin));

  const ambito = url(man.scope, MAN);
  ok(typeof man.scope === 'string' && !!ambito && /\/$/.test(ambito), '«scope» está y es una carpeta', man.scope);
  ok(ambito === url('./', MAN), '«scope» es la carpeta de la app (lo que el navegador calculaba de start_url)', ambito);
  const reg = leer('index.html').match(/serviceWorker\.register\('([^']+)'\s*,\s*\{\s*scope:\s*'([^']+)'\s*\}/);
  ok(!!reg && url(reg[2], BASE + 'index.html') === ambito, 'y es el ámbito con el que index.html registra el service worker', reg && reg[2]);
  const dentro = [['start_url', man.start_url]].concat((man.shortcuts || []).map(s => ['el atajo «' + s.name + '»', s.url]))
    .concat([['privacidad.html', './privacidad.html'], ['borrar-cuenta.html', './borrar-cuenta.html']]);
  const fuera = dentro.filter(([, u]) => { const h = url(u, MAN); return !h || !ambito || h.indexOf(ambito) !== 0; }).map(x => x[0]);
  ok(fuera.length === 0, 'dentro quedan start_url, los atajos (' + (man.shortcuts || []).length + ') y las dos páginas fijas que la app abre', fuera.join(', '));

  /* los iconos: el fichero, que sea PNG y que mida lo que se dice (el ancho y el alto van en la cabecera IHDR) */
  const medida = f => {
    try {
      const b = fs.readFileSync(path.join(RAIZ, f));
      if (b.slice(0, 8).toString('hex') !== '89504e470d0a1a0a' || b.slice(12, 16).toString('latin1') !== 'IHDR') return null;
      return b.readUInt32BE(16) + 'x' + b.readUInt32BE(20);
    } catch (e) { return null; }
  };
  const iconos = (man.icons || []).concat((man.shortcuts || []).flatMap(s => s.icons || []));
  const malos = iconos.filter(i => i.type !== 'image/png' || medida(i.src.replace(/^\.\//, '')) !== i.sizes).map(i => i.src + ' ' + i.sizes + ' -> ' + medida(i.src.replace(/^\.\//, '')));
  ok(iconos.length >= 3 && malos.length === 0, 'cada icono (' + iconos.length + ') existe, es un PNG y mide lo que el manifiesto dice', malos.join(' · '));
  const tam = (man.icons || []).filter(i => (i.purpose || 'any') === 'any').map(i => i.sizes);
  ok(tam.includes('192x192') && tam.includes('512x512') && (man.icons || []).some(i => i.purpose === 'maskable' && i.sizes === '512x512'),
     'hay uno de 192, uno de 512 y uno «maskable» de 512 (lo que piden Android y Chrome para instalar)', tam.join(' '));

  ok(/<link rel="manifest" href="manifest\.webmanifest"\s*\/?>/.test(leer('index.html')), 'index.html lo enlaza');
  ok(/'\.\/manifest\.webmanifest'/.test(leer('sw.js')), 'el service worker lo guarda con la app (un manifiesto nuevo llega a los móviles con un sw.js nuevo)');
}

async function conNavegador() {
  let chromium;
  try { chromium = require('playwright').chromium; } catch (e) { chromium = require(process.env.TGO_PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright').chromium; }
  console.log('=== lo que dice Chromium, con la app servida ===');
  const nav = await chromium.launch({ executablePath: process.env.TGO_CHROMIUM || '/opt/pw-browsers/chromium', args: ['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'] });
  try {
    const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    const pg = await ctx.newPage();
    await pg.goto(SITIO + 'index.html', { waitUntil: 'load' });
    const cdp = await ctx.newCDPSession(pg);
    const pedir = (m) => cdp.send(m).catch(e => ({ fallo: e.message }));
    const leido = await pedir('Page.getAppManifest');
    ok(!leido.fallo && leido.url === SITIO + 'manifest.webmanifest' && Array.isArray(leido.errors) && leido.errors.length === 0,
       'lee el manifiesto de la app sin ningún error', leido.fallo || leido.errors || leido.url);
    const p = leido.manifest || leido.parsed || {};
    const id = await pedir('Page.getAppId');
    ok(!id.fallo && id.appId === SITIO + 'index.html', 'la identidad de la app es la de siempre: …/index.html', id.fallo || id.appId);
    ok(p.scope === SITIO && String(p.startUrl || '').indexOf(SITIO) === 0, 'el ámbito es la carpeta de la app, y la entrada queda dentro', { scope: p.scope, startUrl: p.startUrl });
    const inst = await pedir('Page.getInstallabilityErrors');
    /* «in-incognito» es de la prueba: Playwright abre siempre una ventana sin perfil, y ahí no se instala nada */
    const pegas = (inst.installabilityErrors || []).map(e => e.errorId).filter(e => e !== 'in-incognito');
    ok(!inst.fallo && pegas.length === 0, 'y no hay ninguna pega para instalarla', inst.fallo || pegas.join(', '));
    await ctx.close();
  } finally { await nav.close(); }
}

(async () => {
  if (!SIN_NAVEGADOR) await conNavegador();
  console.log('\n' + hechos + ' comprobaciones, ' + fallos + ' mal' + (SIN_NAVEGADOR ? ' (sin navegador)' : ''));
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
