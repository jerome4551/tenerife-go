#!/usr/bin/env node
/* app_store_metadata.js — la ficha de la tienda (datos/app-store/ficha.json) y
 * las capturas (capturas-app-store/), en el formato que sube `fastlane
 * deliver` a App Store Connect: app/fastlane/metadata/<localizacion>/*.txt
 * y app/fastlane/screenshots/<localizacion>/*.png. Desde el 21 de octubre de
 * 2026 («P5»: la App Store sin Mac).
 *
 *     node tools/app_store_metadata.js              escribe app/fastlane/{metadata,screenshots}
 *     node tools/app_store_metadata.js --comprobar  lo escribe en un sitio aparte y lo coteja: lo pasa auditar.sh
 *
 * LO QUE ESCRIBE (docs.fastlane.tools/actions/deliver, leido el 21-10-2026)
 *   metadata/<loc>/name.txt, subtitle.txt, description.txt, keywords.txt,
 *   promotional_text.txt, support_url.txt, marketing_url.txt, privacy_url.txt
 *   (una carpeta por localizacion de App Store Connect: es-ES, en-GB, en-US,
 *   fr-FR, de-DE, it, nl-NL, zh-Hans, zh-Hant, pl, ro; el bulgaro no existe en
 *   la tienda y no se escribe); metadata/copyright.txt, primary_category.txt,
 *   secondary_category.txt; metadata/review_information/notes.txt (las notas
 *   al revisor, de LANZAMIENTO-APP-STORE.md §5.5, y desde la 1.1.0 las de los
 *   modos en segundo plano, de §9.5); y metadata/<loc>/release_notes.txt, las
 *   novedades de la version («What's New», de datos/app-store/novedades.json),
 *   si son las de la version de app/package.json.
 *   screenshots/<loc>/: las capturas de capturas-app-store/<idioma>/ si
 *   existen (deliver sabe el aparato por el tamano: 1206x2622 es el iPhone
 *   «6,1"» y 2064x2752 el iPad de 13"), con el numero delante para el orden.
 *
 * --comprobar: cada fichero con su limite (nombre 30, subtitulo 30, promocion
 *   170, descripcion 4000, palabras clave 100 bytes), las once carpetas, la
 *   variante en-US distinta de en-GB, y que las capturas, si las hay, son de
 *   los tamanos que Apple pide. Y (3-12-2026, nota 98) que una version que no
 *   es la primera lleva sus novedades en las once localizaciones (App Store
 *   Connect no deja enviarla a revision sin ellas), que los campos «novedades»
 *   de ficha.json siguen vacios (las novedades van en novedades.json, con su
 *   version), y que, si el Info.plist pide la ubicacion y el audio en segundo
 *   plano, las notas al revisor lo explican.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const COMPROBAR = process.argv.includes('--comprobar');
const DESTINO = COMPROBAR ? path.join(require('os').tmpdir(), 'tgo-metadata-' + process.pid) : path.join(RAIZ, 'app', 'fastlane');
const F = JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos', 'app-store', 'ficha.json'), 'utf8'));
const CAPTURAS = path.join(RAIZ, 'capturas-app-store');
const LIMITES = { 'name.txt': 30, 'subtitle.txt': 30, 'promotional_text.txt': 170, 'description.txt': 4000 };
/* (3-12-2026, nota 98) la version que se sube (la de app/package.json, la que pone el Fastfile) y sus novedades */
const VERSION = JSON.parse(fs.readFileSync(path.join(RAIZ, 'app', 'package.json'), 'utf8')).version;
const F_NOV = path.join(RAIZ, 'datos', 'app-store', 'novedades.json');
const NOV = fs.existsSync(F_NOV) ? JSON.parse(fs.readFileSync(F_NOV, 'utf8')) : null;
const novedadesDe = idioma => (NOV && NOV.version === VERSION && (NOV.idiomas || {})[idioma]) || '';
/* las notas al revisor: el parrafo de LANZAMIENTO-APP-STORE.md §5.5 (la cita en ingles) y, detras, el de los modos
   en segundo plano de §9.5 (3-12-2026, nota 98): la cita sangrada de «App Review Information → Notes», que alli va
   partida en lineas y aqui en un parrafo. Sin el, el revisor ve la ubicacion y el audio en segundo plano sin saber
   para que (directriz 2.5.4). */
const notasRevisor = () => {
  const md = fs.readFileSync(path.join(RAIZ, 'LANZAMIENTO-APP-STORE.md'), 'utf8');
  const m = md.match(/\*Notes\*[^\n]*\n\n((?:> [^\n]*\n?)+)/);
  if (!m) throw new Error('LANZAMIENTO-APP-STORE.md: no encuentro las notas al revisor (§5.5)');
  const notas = m[1].split('\n').filter(Boolean).map(l => l.replace(/^> /, ''));
  const s = md.match(/\*App Review Information → Notes\*[^\n]*\n(?:[^\n]*\S[^\n]*\n)*?\n((?: {2}> [^\n]*\n?)+)/);
  if (s) notas.push(s[1].split('\n').filter(Boolean).map(l => l.replace(/^ {2}> ?/, '')).join(' '));
  return notas.join('\n') + '\n';
};

let mal = 0;
const ok = (c, que, detalle) => { if (!c) mal++; console.log((c ? '  OK   ' : '  MAL  ') + que + (!c && detalle ? '\n         ' + detalle : '')); return c; };
const escribe = (rel, texto) => { const f = path.join(DESTINO, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, texto); return f; };

fs.rmSync(path.join(DESTINO, 'metadata'), { recursive: true, force: true });
fs.rmSync(path.join(DESTINO, 'screenshots'), { recursive: true, force: true });
const escritas = [];
let capturas = 0;
for (const [idioma, x] of Object.entries(F.idiomas)) {
  for (const loc of F.tienda[idioma] || []) {
    const v = (x.variantes || {})[loc] || {};
    const campos = {
      'name.txt': x.nombre,
      'subtitle.txt': v.subtitulo || x.subtitulo,
      'promotional_text.txt': v.promocion || x.promocion,
      'description.txt': v.descripcion || x.descripcion,
      'keywords.txt': v.palabrasClave || x.palabrasClave,
      'support_url.txt': F.urlSoporte,
      'marketing_url.txt': F.urlMarketing,
      'privacy_url.txt': F.urlPrivacidad,
    };
    for (const [f, t] of Object.entries(campos)) escribe(path.join('metadata', loc, f), String(t).replace(/\s+$/, '') + '\n');
    /* las novedades de esta version («What's New»), si las hay: la primera no las lleva */
    const nov = novedadesDe(idioma);
    if (nov) escribe(path.join('metadata', loc, 'release_notes.txt'), nov.replace(/\s+$/, '') + '\n');
    escritas.push(loc);
    /* las capturas, si estan hechas */
    const dir = path.join(CAPTURAS, idioma);
    if (fs.existsSync(dir)) {
      for (const f of fs.readdirSync(dir).filter(n => /^(iphone|ipad)-\d+-.*\.png$/.test(n)).sort()) {
        const [, aparato, n] = f.match(/^(iphone|ipad)-(\d+)-/);
        const dest = path.join(DESTINO, 'screenshots', loc, aparato + '-' + n.padStart(2, '0') + '-' + f.replace(/^(iphone|ipad)-\d+-/, ''));
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(path.join(dir, f), dest);
        capturas++;
      }
    }
  }
}
escribe(path.join('metadata', 'copyright.txt'), F.copyright + '\n');
escribe(path.join('metadata', 'primary_category.txt'), F.categoria + '\n');
escribe(path.join('metadata', 'secondary_category.txt'), F.categoriaSecundaria + '\n');
escribe(path.join('metadata', 'review_information', 'notes.txt'), notasRevisor());
console.log('  ' + escritas.length + ' localizaciones (' + escritas.join(' ') + '), ' + capturas + ' capturas, en ' + DESTINO);
console.log('  la version ' + VERSION + (novedadesDe('es') ? ', con sus novedades (datos/app-store/novedades.json)' : ', sin novedades'));

if (COMPROBAR) {
  ok(escritas.length === 11 && ['es-ES', 'en-GB', 'en-US', 'fr-FR', 'de-DE', 'it', 'nl-NL', 'zh-Hans', 'zh-Hant', 'pl', 'ro'].every(l => escritas.includes(l)),
     'las once localizaciones de la tienda (el bulgaro no existe en App Store Connect)', escritas.join(' '));
  for (const loc of escritas) {
    const fallos = [];
    for (const [f, lim] of Object.entries(LIMITES)) {
      const t = fs.readFileSync(path.join(DESTINO, 'metadata', loc, f), 'utf8').replace(/\n$/, '');
      if (!t || t.length > lim) fallos.push(f + ' ' + t.length);
    }
    const kw = fs.readFileSync(path.join(DESTINO, 'metadata', loc, 'keywords.txt'), 'utf8').replace(/\n$/, '');
    if (Buffer.byteLength(kw, 'utf8') > 100) fallos.push('keywords ' + Buffer.byteLength(kw, 'utf8') + ' bytes');
    for (const f of ['support_url.txt', 'marketing_url.txt', 'privacy_url.txt']) if (!/^https:\/\//.test(fs.readFileSync(path.join(DESTINO, 'metadata', loc, f), 'utf8'))) fallos.push(f);
    ok(fallos.length === 0, loc + ': los ocho ficheros, dentro de los limites', fallos.join('; '));
  }
  const gb = fs.readFileSync(path.join(DESTINO, 'metadata', 'en-GB', 'description.txt'), 'utf8'), us = fs.readFileSync(path.join(DESTINO, 'metadata', 'en-US', 'description.txt'), 'utf8');
  ok(gb !== us && /favourites/.test(gb) && /favorites/.test(us), 'en-US es la variante americana y en-GB la britanica');
  /* (29-11-2026) las categorias, con el identificador de la API de App Store Connect: deliver traduce todavia «Travel» y
     «Navigation» (LEGACY_CATEGORY_ITC_MAP de spaceship), pero avisa de que estan obsoletos («Please replace with 'TRAVEL'») */
  const cat1 = fs.readFileSync(path.join(DESTINO, 'metadata', 'primary_category.txt'), 'utf8'), cat2 = fs.readFileSync(path.join(DESTINO, 'metadata', 'secondary_category.txt'), 'utf8');
  ok(/^\d{4} /.test(fs.readFileSync(path.join(DESTINO, 'metadata', 'copyright.txt'), 'utf8')) && cat1 === 'TRAVEL\n' && cat2 === 'NAVIGATION\n', 'copyright y categorias (TRAVEL y NAVIGATION, los identificadores de App Store Connect)', JSON.stringify([cat1, cat2]));
  const notas = fs.readFileSync(path.join(DESTINO, 'metadata', 'review_information', 'notes.txt'), 'utf8');
  ok(notas.length > 300 && Buffer.byteLength(notas, 'utf8') <= 4000 && /privacidad\.html/.test(notas) && /offline/.test(notas), 'las notas al revisor (de LANZAMIENTO-APP-STORE.md §5.5), menos de 4000 bytes (' + Buffer.byteLength(notas, 'utf8') + ')');
  /* (3-12-2026, nota 98) la ubicacion y el audio en segundo plano, explicados al revisor si el Info.plist los pide */
  const plist = fs.readFileSync(path.join(RAIZ, 'app', 'ios', 'plantillas', 'Info.plist.fragmento.plist'), 'utf8');
  const modos = (plist.match(/<key>UIBackgroundModes<\/key>\s*<array>([\s\S]*?)<\/array>/) || [, ''])[1];
  const enSegundoPlano = /<string>location<\/string>/.test(modos) || /<string>audio<\/string>/.test(modos);
  ok(!enSegundoPlano || notas.split('\n').some(l => /^Background modes \(location, audio\): .*“Driving routes with audio”.*“Start the route”.*“Finish”.*read aloud\.$/.test(l)),
     'el Info.plist pide la ubicacion y el audio en segundo plano, y las notas al revisor dicen para que (LANZAMIENTO-APP-STORE.md §9.5, en un parrafo)', notas.slice(-300));
  /* (3-12-2026, nota 98) las novedades de la version: Apple las pide desde la segunda («What's New in This Version») */
  const vacias = Object.entries(F.idiomas).filter(([, x]) => x.novedades).map(([l]) => l);
  ok(vacias.length === 0, 'los campos «novedades» de ficha.json, vacios: las novedades van en datos/app-store/novedades.json, con su version', vacias.join(' '));
  if (VERSION === '1.0.0') console.log('  (la 1.0.0 es la primera: sin novedades)');
  else {
    const fallos = [];
    if (!NOV) fallos.push('no existe datos/app-store/novedades.json');
    else if (NOV.version !== VERSION) fallos.push('novedades.json es de la ' + NOV.version + ' y app/package.json dice ' + VERSION);
    for (const loc of escritas) {
      const f = path.join(DESTINO, 'metadata', loc, 'release_notes.txt');
      const t = fs.existsSync(f) ? fs.readFileSync(f, 'utf8').replace(/\n$/, '') : '';
      if (!t || t.length > 4000) fallos.push(loc + (t ? ' ' + t.length : ' sin novedades'));
    }
    ok(fallos.length === 0, 'la ' + VERSION + ' lleva sus novedades en las once localizaciones (release_notes.txt, hasta 4000 caracteres)', fallos.join('; '));
  }
  if (capturas) {
    const { spawnSync } = require('child_process');
    const r = spawnSync('python3', ['-c', 'import sys,glob\nfrom PIL import Image\nmal=[]\nfor f in glob.glob(sys.argv[1]+"/screenshots/*/*.png"):\n  im=Image.open(f)\n  if (im.size not in [(1206,2622),(2064,2752)]) or im.mode!="RGB": mal.append(f.split("/")[-1]+" "+str(im.size)+" "+im.mode)\nprint(" ".join(mal))', DESTINO], { encoding: 'utf8' });
    ok(r.status === 0 && !r.stdout.trim(), capturas + ' capturas copiadas, todas de 1206×2622 o 2064×2752 y sin transparencia', (r.stdout + r.stderr).trim().slice(0, 300));
  } else console.log('  (sin capturas en capturas-app-store/: se copian cuando esten hechas)');
  fs.rmSync(DESTINO, { recursive: true, force: true });
}
if (mal) { console.log('\n*** ' + mal + ' cosa(s) mal ***'); process.exit(1); }
console.log(COMPROBAR ? '  todo en verde' : '  hecho');
