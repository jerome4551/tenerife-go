/* modulos/juegos.js — el salón «Juegos» (etapa J1, 4 de diciembre de 2026).

   QUE ES. La pantalla de los juegos de Tenerife Go, que se abre desde la tarjeta «Juegos» de la pestaña «Viaje» del
   pasaporte (modulos/perfil.js) y con el enlace #juegos: el juego (en la J1, «Antes y ahora», modulos/juego-puzzle.js),
   lo conseguido, el sonido, los colores del juego (día, noche o como el móvil) y «Jugar sin conexión», que baja las
   fotos de cada zona y dice cuánto pesan.

   LO QUE SE GUARDA. Solo en el móvil, en tenerife.juegos, con su versión y leído campo a campo: el sonido, la pista,
   los colores, las piezas y los puzzles hechos (cuál, el municipio, las piezas, los segundos y el día). Sin cuenta,
   sin anuncios, sin rastreo; nada sale del móvil. Las fotos se guardan al usarlas en su propio caché
   (tgo-juegos-fotos, sw.js), que «Jugar sin conexión» llena de una vez.

   EL «ATRAS». Una entrada del historial por nivel, como el «Pase» (modulos/pase.js): 1, el salón; 2, el inicio del
   juego; 3, la pantalla de dentro (¿dónde?, el puzzle o la historia), que se cambia sin apilar. Si el pasaporte está
   debajo, cada entrada lleva tambien tgPerfil y su popstate no lo cierra.

   Los textos, en los once idiomas (B7), con textContent; nada de fuera de la app.

   CARGA-PEREZOSA: modulos/juego-puzzle.js
   El puzzle (con sus datos, su mapa y su CSS) se pide al abrir el salón: hace falta para pintar lo
   conseguido. tools/fuente.js y tools/fuente.py leen esta línea y lo pegan al final del fuente. */
(function () {
  'use strict';
  var CLAVE = 'tenerife.juegos', VERSION = 1, CACHE_FOTOS = 'tgo-juegos-fotos';
  var MODULO_PUZZLE = './modulos/juego-puzzle.js';
  var L11 = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
  var SALON_TX = {
    titulo: {es: "Juegos", en: "Games", fr: "Jeux", de: "Spiele", it: "Giochi", nl: "Spellen", zh: "游戏", zht: "遊戲", bg: "Игри", pl: "Gry", ro: "Jocuri"},
    lead: {es: "Aprenda cómo era Tenerife, y cómo es hoy, jugando.", en: "Learn what Tenerife was like, and what it is like today, by playing.", fr: "Découvrez en jouant comment était Tenerife, et comment elle est aujourd’hui.", de: "Entdecken Sie spielend, wie Teneriffa früher war und wie es heute ist.", it: "Scopra giocando com’era Tenerife, e com’è oggi.", nl: "Ontdek al spelend hoe Tenerife vroeger was, en hoe het nu is.", zh: "边玩边了解特内里费的过去和现在。", zht: "邊玩邊了解特內里費的過去和現在。", bg: "Разберете, докато играете, какъв е бил Тенерифе и какъв е днес.", pl: "Gra pokazuje, jak wyglądała Teneryfa dawniej i jak wygląda dziś.", ro: "Aflați jucându-vă cum era Tenerife și cum este azi."},
    jugar: {es: "Jugar", en: "Play", fr: "Jouer", de: "Spielen", it: "Giocare", nl: "Spelen", zh: "开始玩", zht: "開始玩", bg: "Играйте", pl: "Gramy", ro: "Jucați"},
    conseguido: {es: "Lo conseguido", en: "Achievements", fr: "Vos réussites", de: "Ihre Erfolge", it: "I Suoi traguardi", nl: "Behaald", zh: "成就", zht: "成就", bg: "Постижения", pl: "Osiągnięcia", ro: "Realizări"},
    primeroT: {es: "Primer puzzle", en: "First puzzle", fr: "Premier puzzle", de: "Erstes Puzzle", it: "Primo puzzle", nl: "Eerste puzzel", zh: "第一个拼图", zht: "第一個拼圖", bg: "Първи пъзел", pl: "Pierwsze puzzle", ro: "Primul puzzle"},
    primeroD: {es: "Complete su primer puzzle.", en: "Complete your first puzzle.", fr: "Terminez votre premier puzzle.", de: "Lösen Sie Ihr erstes Puzzle.", it: "Completi il Suo primo puzzle.", nl: "Maak uw eerste puzzel af.", zh: "完成第一个拼图。", zht: "完成第一個拼圖。", bg: "Завършете първия си пъзел.", pl: "Pierwsze ułożone puzzle.", ro: "Terminați primul puzzle."},
    zonaT: {es: "{z}, completo", en: "{z}, complete", fr: "{z}, terminé", de: "{z} komplett", it: "{z}, completato", nl: "{z}, compleet", zh: "{z}全部完成", zht: "{z}全部完成", bg: "{z} – завършено", pl: "{z} – komplet", ro: "{z}, complet"},
    zonaD: {es: "Todas las fotos de {z}.", en: "All the photos of {z}.", fr: "Toutes les photos de {z}.", de: "Alle Fotos von {z}.", it: "Tutte le foto di {z}.", nl: "Alle foto’s van {z}.", zh: "{z}的所有照片。", zht: "{z}的所有照片。", bg: "Всички снимки от {z}.", pl: "Wszystkie zdjęcia: {z}.", ro: "Toate fotografiile din {z}."},
    p48T: {es: "48 piezas", en: "48 pieces", fr: "48 pièces", de: "48 Teile", it: "48 pezzi", nl: "48 stukjes", zh: "48块", zht: "48塊", bg: "48 парчета", pl: "48 elementów", ro: "48 de piese"},
    p48D: {es: "Complete un puzzle de 48 piezas.", en: "Complete a 48-piece puzzle.", fr: "Terminez un puzzle de 48 pièces.", de: "Lösen Sie ein Puzzle mit 48 Teilen.", it: "Completi un puzzle da 48 pezzi.", nl: "Maak een puzzel van 48 stukjes af.", zh: "完成一个48块的拼图。", zht: "完成一個48塊的拼圖。", bg: "Завършете пъзел от 48 парчета.", pl: "Ułożone puzzle z 48 elementów.", ro: "Terminați un puzzle de 48 de piese."},
    propiaT: {es: "Su foto", en: "Your photo", fr: "Votre photo", de: "Ihr Foto", it: "La Sua foto", nl: "Uw foto", zh: "您的照片", zht: "您的照片", bg: "Вашата снимка", pl: "Własne zdjęcie", ro: "Fotografia dumneavoastră"},
    propiaD: {es: "Haga un puzzle con su propia foto.", en: "Make a puzzle with your own photo.", fr: "Faites un puzzle avec votre propre photo.", de: "Machen Sie ein Puzzle aus Ihrem eigenen Foto.", it: "Faccia un puzzle con una Sua foto.", nl: "Maak een puzzel van uw eigen foto.", zh: "用您自己的照片拼一次。", zht: "用您自己的照片拼一次。", bg: "Направете пъзел със своя снимка.", pl: "Puzzle z własnego zdjęcia.", ro: "Faceți un puzzle cu propria fotografie."},
    si: {es: "Conseguido", en: "Achieved", fr: "Obtenu", de: "Erreicht", it: "Ottenuto", nl: "Behaald", zh: "已达成", zht: "已達成", bg: "Постигнато", pl: "Zdobyte", ro: "Obținut"},
    no: {es: "Por conseguir", en: "Not yet", fr: "Pas encore", de: "Noch offen", it: "Da ottenere", nl: "Nog niet", zh: "未达成", zht: "未達成", bg: "Предстои", pl: "Do zdobycia", ro: "Neobținut încă"},
    ajustes: {es: "Ajustes", en: "Settings", fr: "Réglages", de: "Einstellungen", it: "Impostazioni", nl: "Instellingen", zh: "设置", zht: "設定", bg: "Настройки", pl: "Ustawienia", ro: "Setări"},
    colores: {es: "Colores del juego", en: "Game colours", fr: "Couleurs du jeu", de: "Farben des Spiels", it: "Colori del gioco", nl: "Kleuren van het spel", zh: "游戏配色", zht: "遊戲配色", bg: "Цветове на играта", pl: "Kolory gry", ro: "Culorile jocului"},
    dia: {es: "Día", en: "Day", fr: "Jour", de: "Tag", it: "Giorno", nl: "Dag", zh: "白天", zht: "白天", bg: "Ден", pl: "Dzień", ro: "Zi"},
    noche: {es: "Noche", en: "Night", fr: "Nuit", de: "Nacht", it: "Notte", nl: "Nacht", zh: "夜间", zht: "夜間", bg: "Нощ", pl: "Noc", ro: "Noapte"},
    auto: {es: "Como el móvil", en: "Like the phone", fr: "Comme le téléphone", de: "Wie das Handy", it: "Come il telefono", nl: "Zoals de telefoon", zh: "跟随手机", zht: "跟隨手機", bg: "Като телефона", pl: "Jak w telefonie", ro: "Ca telefonul"},
    sinConexion: {es: "Jugar sin conexión", en: "Play offline", fr: "Jouer hors connexion", de: "Offline spielen", it: "Giocare senza connessione", nl: "Offline spelen", zh: "离线游戏", zht: "離線遊戲", bg: "Игра без връзка", pl: "Gra bez internetu", ro: "Jucați fără conexiune"},
    sinConexionP: {es: "Las fotos se bajan al jugar. Para jugar sin conexión, descárguelas antes.", en: "Photos download as you play. To play offline, download them first.", fr: "Les photos se téléchargent en jouant. Pour jouer hors connexion, téléchargez-les avant.", de: "Die Fotos werden beim Spielen geladen. Um offline zu spielen, laden Sie sie vorher herunter.", it: "Le foto si scaricano giocando. Per giocare senza connessione, le scarichi prima.", nl: "De foto’s worden tijdens het spelen gedownload. Om offline te spelen, downloadt u ze vooraf.", zh: "照片在游戏时下载。想离线玩，请先下载。", zht: "照片在遊戲時下載。想離線玩，請先下載。", bg: "Снимките се изтеглят по време на игра. За да играете без връзка, изтеглете ги предварително.", pl: "Zdjęcia pobierają się w trakcie gry. Do gry bez internetu warto pobrać je wcześniej.", ro: "Fotografiile se descarcă în timpul jocului. Ca să jucați fără conexiune, descărcați-le înainte."},
    descargar: {es: "Descargar {z} ({peso})", en: "Download {z} ({peso})", fr: "Télécharger {z} ({peso})", de: "{z} herunterladen ({peso})", it: "Scaricare {z} ({peso})", nl: "{z} downloaden ({peso})", zh: "下载{z}（{peso}）", zht: "下載{z}（{peso}）", bg: "Изтеглете {z} ({peso})", pl: "Pobierz: {z} ({peso})", ro: "Descărcați {z} ({peso})"},
    descargando: {es: "Descargando…", en: "Downloading…", fr: "Téléchargement…", de: "Wird heruntergeladen …", it: "Download in corso…", nl: "Downloaden…", zh: "正在下载…", zht: "正在下載…", bg: "Изтегляне…", pl: "Pobieranie…", ro: "Se descarcă…"},
    descargado: {es: "{z}: lista para jugar sin conexión", en: "{z}: ready to play offline", fr: "{z} : prêt pour jouer hors connexion", de: "{z}: offline spielbereit", it: "{z}: pronta per giocare senza connessione", nl: "{z}: klaar om offline te spelen", zh: "{z}：可以离线玩了", zht: "{z}：可以離線玩了", bg: "{z}: готово за игра без връзка", pl: "{z}: gotowe do gry bez internetu", ro: "{z}: gata de jucat fără conexiune"},
    noDescarga: {es: "No se pudo descargar. Inténtelo de nuevo con conexión.", en: "Couldn’t download. Please try again with a connection.", fr: "Téléchargement impossible. Réessayez avec une connexion.", de: "Download fehlgeschlagen. Versuchen Sie es mit Verbindung erneut.", it: "Non è stato possibile scaricare. Riprovi con la connessione.", nl: "Downloaden is mislukt. Probeer het opnieuw met verbinding.", zh: "无法下载。请联网后重试。", zht: "無法下載。請連網後重試。", bg: "Изтеглянето не успя. Опитайте отново с връзка.", pl: "Nie udało się pobrać. Warto spróbować ponownie z internetem.", ro: "Nu s-a putut descărca. Încercați din nou cu conexiune."},
    nota: {es: "Lo que juega se guarda solo en este móvil.", en: "What you play is saved only on this phone.", fr: "Vos parties sont enregistrées uniquement sur ce téléphone.", de: "Was Sie spielen, wird nur auf diesem Handy gespeichert.", it: "Ciò che gioca viene salvato solo su questo telefono.", nl: "Wat u speelt, wordt alleen op deze telefoon bewaard.", zh: "游戏记录只保存在这部手机上。", zht: "遊戲記錄只保存在這支手機上。", bg: "Каквото играете, се пази само на този телефон.", pl: "Postępy w grze zapisują się tylko w tym telefonie.", ro: "Ce jucați se salvează doar pe acest telefon."},
    borrar: {es: "Borrar lo jugado", en: "Clear my progress", fr: "Effacer mes parties", de: "Spielstand löschen", it: "Cancellare i progressi", nl: "Mijn voortgang wissen", zh: "清除游戏记录", zht: "清除遊戲記錄", bg: "Изтрийте изиграното", pl: "Wyczyść postępy", ro: "Ștergeți progresul"},
    borrarSeguro: {es: "Toque otra vez para borrar", en: "Tap again to clear", fr: "Touchez encore pour effacer", de: "Zum Löschen noch einmal tippen", it: "Tocchi di nuovo per cancellare", nl: "Tik nogmaals om te wissen", zh: "再点一次即可清除", zht: "再點一次即可清除", bg: "Докоснете отново, за да изтриете", pl: "Dotknięcie ponownie usuwa postępy", ro: "Atingeți din nou ca să ștergeți"},
    borrado: {es: "Borrado.", en: "Cleared.", fr: "Effacé.", de: "Gelöscht.", it: "Cancellato.", nl: "Gewist.", zh: "已清除。", zht: "已清除。", bg: "Изтрито.", pl: "Usunięto.", ro: "Șters."}
  };

  /* ── lo guardado: tenerife.juegos, leído campo a campo ─────────────────── */
  function nuevo() { return { v: VERSION, sonido: true, pista: true, modo: 'auto', piezas: 12, aa: { hechos: [] } }; }
  function limpio(h) {
    if (!h || typeof h !== 'object' || typeof h.ine !== 'string' || !/^\d{5}$/.test(h.ine)) return null;
    if (typeof h.p !== 'string' || !/^(propia|aa-[a-z0-9-]{1,60})$/.test(h.p)) return null;
    return {
      p: h.p, ine: h.ine,
      nucleo: typeof h.nucleo === 'string' && /^[a-z0-9-]{1,40}$/.test(h.nucleo) ? h.nucleo : null,
      piezas: [12, 24, 48].indexOf(h.piezas) >= 0 ? h.piezas : 12,
      seg: Math.max(0, Math.min(86400, Math.round(+h.seg || 0))),
      fecha: typeof h.fecha === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(h.fecha) ? h.fecha : ''
    };
  }
  function leer() {
    var e = nuevo();
    try {
      var o = JSON.parse(localStorage.getItem(CLAVE) || 'null');
      if (o && typeof o === 'object' && o.v === VERSION) {
        if (typeof o.sonido === 'boolean') e.sonido = o.sonido;
        if (typeof o.pista === 'boolean') e.pista = o.pista;
        if (['auto', 'dia', 'noche'].indexOf(o.modo) >= 0) e.modo = o.modo;
        if ([12, 24, 48].indexOf(o.piezas) >= 0) e.piezas = o.piezas;
        if (o.aa && Array.isArray(o.aa.hechos)) e.aa.hechos = o.aa.hechos.map(limpio).filter(Boolean).slice(-300);
      }
    } catch (x) {}
    return e;
  }
  var E = leer();
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch (x) {} }

  /* ── textos ─────────────────────────────────────────────────────────── */
  function L() { var l = (typeof currentLang !== 'undefined' && currentLang) ? currentLang : 'es'; return L11.indexOf(l) >= 0 ? l : 'es'; }
  /* los textos del salón (SALON_TX), los del juego (TG_PUZZLE.textos) y, si no, los de la app (UI_TX, con tx()) */
  function t(k, v) {
    var o = SALON_TX[k] || (window.TG_PUZZLE && window.TG_PUZZLE.textos[k]), s;
    if (o) s = o[L()] || o.es; else s = (typeof tx === 'function' && tx(k)) || '';
    if (v) for (var x in v) s = s.split('{' + x + '}').join(String(v[x]));
    return s;
  }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function $(id) { return document.getElementById(id); }
  function peso(b) {
    var l = L(), mb = b >= 1e6, n = mb ? b / 1e6 : Math.max(1, Math.round(b / 1e3)), u;
    u = l === 'fr' ? (mb ? 'Mo' : 'ko') : l === 'bg' ? (mb ? 'МБ' : 'КБ') : (mb ? 'MB' : 'KB');
    var loc = { zh: 'zh-CN', zht: 'zh-TW' }[l] || l, txt;
    try { txt = new Intl.NumberFormat(loc, { maximumFractionDigits: mb ? 1 : 0 }).format(n); } catch (x) { txt = String(Math.round(n * 10) / 10); }
    return txt + ' ' + u;
  }

  /* ── el panel y el historial ─────────────────────────────────────────── */
  var S = { abierto: false, nivel: 0, sobrePerfil: false, yendo: false, cerrando: false, opener: null, borrar: 0 };
  function sobrePerfil() { var pp = $('perfil-panel'); return !!(pp && !pp.hidden); }
  function entrada(n, v) { var e = { tgJuegos: n }; if (v) e.v = v; if (S.sobrePerfil) e.tgPerfil = 1; return e; }
  var cargaPuzzle = null;
  function cargarPuzzle() {
    if (window.TG_PUZZLE) return Promise.resolve();
    if (cargaPuzzle) return cargaPuzzle;
    cargaPuzzle = new Promise(function (ok, mal) {
      var s = document.createElement('script');
      s.src = MODULO_PUZZLE;
      s.onload = function () { if (window.TG_PUZZLE) ok(); else mal(new Error('puzzle')); };
      s.onerror = function () { s.remove(); mal(new Error('puzzle')); };
      document.head.appendChild(s);
    }).catch(function (e) { cargaPuzzle = null; throw e; });
    return cargaPuzzle;
  }
  var API = {
    E: null, L: L,
    guardar: function () { guardar(); },
    ir: function (v) {
      if (!S.abierto) return;
      try { if (S.nivel <= 2) { history.pushState(entrada(3, v), ''); S.nivel = 3; } else history.replaceState(entrada(3, v), ''); } catch (x) { S.nivel = 3; }
    },
    atras: function () { atras(); },
    cambio: function () { if (!$('juegos-salon').hidden) pintarSalon(); }
  };
  Object.defineProperty(API, 'E', { get: function () { return E; } });

  function abrir(op) {
    var p = $('juegos-panel'); if (!p) return;
    if (S.abierto && S.nivel > 1) return;   /* ya se está jugando (un enlace #juegos que llega a la vez): se sigue */
    if (!S.abierto) {
      E = leer();
      S.abierto = true; S.nivel = 1; S.opener = document.activeElement; S.sobrePerfil = sobrePerfil();
      p.hidden = false;
      document.documentElement.classList.add('juegos-abierto');
      try { history.pushState(entrada(1), ''); } catch (x) {}
    }
    verSalon();
    if (op && op.jugar) jugar();
  }
  /* el salón o el juego: el juego ocupa el panel entero (trae sus botones de volver) */
  function ver(juego) {
    var p = $('juegos-panel');
    $('juegos-cab').hidden = juego; $('juegos-scroll').hidden = juego; $('juegos-juego').hidden = !juego;
    if (p) p.classList.toggle('jugando', juego);
  }
  function verSalon() {
    ver(false);
    pintarSalon();
    try { $('juegos-titulo').focus({ preventScroll: true }); } catch (x) {}
  }
  function jugar() {
    if (!S.abierto || S.nivel >= 2) return;
    if (!window.TG_PUZZLE) estado(t('sosCargando'));
    cargarPuzzle().then(function () {
      if (!S.abierto || S.nivel >= 2) return;
      try { history.pushState(entrada(2), ''); } catch (x) {}
      S.nivel = 2;
      ver(true);
      window.TG_PUZZLE.montar($('juegos-juego'), API);
    }, function () { estado(t('paseNoAbre'), true); });
  }
  function atras() {
    if (S.cerrando || S.yendo) return;   /* dos toques seguidos: un solo «atrás» */
    S.yendo = true; setTimeout(function () { S.yendo = false; }, 450);
    try { history.back(); } catch (x) { S.yendo = false; alAtras({ state: entrada(S.nivel - 1) }); }
  }
  function cerrar() {
    if (!S.abierto || S.cerrando) return;
    S.cerrando = true;
    setTimeout(function () { if (S.cerrando) cerrarYa(); }, 450);
    try { history.go(-S.nivel); } catch (x) { cerrarYa(); }
  }
  function cerrarYa() {
    if (!S.abierto) return;
    S.abierto = false; S.nivel = 0; S.cerrando = false;
    if (window.TG_PUZZLE) try { window.TG_PUZZLE.desmontar(); } catch (x) {}
    var p = $('juegos-panel'); if (p) { p.hidden = true; p.classList.remove('jugando'); }
    var c = $('juegos-salon'); if (c) c.textContent = '';
    document.documentElement.classList.remove('juegos-abierto');
    if (S.opener && document.contains(S.opener)) try { S.opener.focus({ preventScroll: true }); } catch (x) {}
    S.opener = null;
  }
  function alAtras(ev) {
    if (!S.abierto) return;
    S.yendo = false;
    var st = (ev && ev.state) || history.state || {};
    var n = st.tgJuegos || 0;
    if (S.cerrando || !n) { cerrarYa(); return; }
    if (n === 1) { S.nivel = 1; if (window.TG_PUZZLE) try { window.TG_PUZZLE.mostrar('inicio'); } catch (x) {} verSalon(); return; }
    if (n === 2) { S.nivel = 2; ver(true); if (window.TG_PUZZLE) window.TG_PUZZLE.mostrar('inicio'); return; }
    S.nivel = n;
  }
  window.addEventListener('popstate', alAtras);
  /* el idioma: se repinta lo que se ve (el salón o el juego) */
  try {
    TG_IDIOMA.registrar('juegos', function () {
      if (!S.abierto) return;
      if (S.nivel <= 1) pintarSalon(); else if (window.TG_PUZZLE) window.TG_PUZZLE.idioma();
    });
  } catch (x) {}
  function enganchar() {
    var b = $('juegos-atras');
    if (b && !b._tgj) { b._tgj = 1; b.addEventListener('click', function () { if (S.abierto) atras(); }); }
  }
  if (document.readyState !== 'loading') enganchar(); else document.addEventListener('DOMContentLoaded', enganchar);
  /* Escape: un paso atrás si los juegos son lo de arriba (lo de encima tiene el suyo) */
  function hayEncima() {
    var ids = ['antes-panel', 'sos-panel'];
    for (var i = 0; i < ids.length; i++) { var x = $(ids[i]); if (x && !x.hidden) return true; }
    var pp = $('privacy-panel'), m = $('auth-modal-backdrop'), w = $('v19-welcome');
    return !!((pp && pp.classList.contains('open')) || (m && m.classList.contains('show')) ||
      (w && !w.classList.contains('hidden') && w.getClientRects().length));
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !S.abierto || hayEncima()) return;
    e.preventDefault(); e.stopPropagation();
    if (window.TG_PUZZLE && window.TG_PUZZLE.veloAbierto()) { window.TG_PUZZLE.cerrarVelo(); return; }
    if (S.nivel <= 1) cerrar(); else atras();
  }, true);

  /* ── el salón ──────────────────────────────────────────────────────── */
  function estado(txt, reintentar) {
    var c = $('juegos-salon'); if (!c) return;
    c.textContent = '';
    var d = el('div', 'juegos-estado', txt);
    if (reintentar) { var b = el('button', 'juegos-btn', t('sosReintentar')); b.type = 'button'; b.addEventListener('click', function () { verSalon(); }); d.appendChild(el('br')); d.appendChild(b); }
    c.appendChild(d);
  }
  function pintarSalon() {
    var c = $('juegos-salon'); if (!c) return;
    $('juegos-titulo').textContent = t('titulo');
    $('juegos-atras').setAttribute('aria-label', t('sosVolver') || 'Volver');
    if (!window.TG_PUZZLE) { estado(t('sosCargando')); cargarPuzzle().then(pintarSalon, function () { estado(t('paseNoAbre'), true); }); return; }
    var R = window.TG_PUZZLE.resumen(API);
    c.textContent = '';
    c.appendChild(el('p', 'juegos-lead', t('lead')));
    /* el juego */
    var j = el('section', 'juegos-juego-t');
    if (R.portada) { var im = el('img', 'juegos-portada'); im.src = R.portada.min; im.alt = ''; im.decoding = 'async'; j.appendChild(im); }
    var jt = el('div', 'juegos-juego-txt');
    var TP = window.TG_PUZZLE.textos;
    jt.appendChild(el('h3', null, TP.titulo[L()] || TP.titulo.es));
    jt.appendChild(el('p', null, TP.lead[L()] || TP.lead.es));
    jt.appendChild(el('p', 'juegos-prog', t('fotosConHistoria', { n: R.hechas, t: R.total }) + ' · ' + t('municipiosHechos', { n: R.municipios })));
    var bj = el('button', 'juegos-btn sol', t('jugar')); bj.type = 'button'; bj.id = 'juegos-jugar';
    bj.addEventListener('click', jugar);
    jt.appendChild(bj); j.appendChild(jt); c.appendChild(j);
    /* lo conseguido */
    var s1 = el('section', 'juegos-sec'); s1.appendChild(el('h3', null, t('conseguido')));
    var ul = el('ul', 'juegos-logros');
    var logros = [[R.alguno, t('primeroT'), t('primeroD')]];
    R.zonas.forEach(function (z) { if (z.total > 1) logros.push([z.hechas === z.total, t('zonaT', { z: z.nombre }), t('zonaD', { z: z.nombre })]); });
    logros.push([R.p48, t('p48T'), t('p48D')], [R.propia, t('propiaT'), t('propiaD')]);
    logros.forEach(function (g) {
      var li = el('li', 'juegos-logro' + (g[0] ? ' si' : ''));
      var ic = el('span', 'juegos-logro-ico'); ic.setAttribute('aria-hidden', 'true'); ic.textContent = g[0] ? '★' : '☆';
      var tx = el('span', 'juegos-logro-txt'); tx.appendChild(el('b', null, g[1])); tx.appendChild(el('span', null, g[2]));
      var es = el('span', 'juegos-oculto', g[0] ? t('si') : t('no'));
      li.appendChild(ic); li.appendChild(tx); li.appendChild(es); ul.appendChild(li);
    });
    s1.appendChild(ul); c.appendChild(s1);
    /* ajustes: el sonido y los colores del juego */
    var s2 = el('section', 'juegos-sec'); s2.appendChild(el('h3', null, t('ajustes')));
    var son = el('button', 'juegos-interruptor'); son.type = 'button'; son.id = 'juegos-sonido'; son.setAttribute('role', 'switch');
    son.setAttribute('aria-checked', String(!!E.sonido)); son.appendChild(el('span', null, t('sonidoAria'))); son.appendChild(el('i', null));
    son.addEventListener('click', function () { E.sonido = !E.sonido; guardar(); son.setAttribute('aria-checked', String(E.sonido)); });
    s2.appendChild(son);
    var fs = el('fieldset', 'juegos-seg'); fs.appendChild(el('legend', null, t('colores')));
    ['dia', 'noche', 'auto'].forEach(function (m) {
      var b = el('button', null, t(m)); b.type = 'button'; b.setAttribute('aria-pressed', String(E.modo === m)); b.dataset.modo = m;
      b.addEventListener('click', function () { E.modo = m; guardar(); fs.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.modo === m)); }); });
      fs.appendChild(b);
    });
    s2.appendChild(fs); c.appendChild(s2);
    /* jugar sin conexión (en la web: en la app de las tiendas las fotos ya van dentro, tools/app_preparar.js) */
    if (!window.TGO_NATIVO && 'caches' in window) {
      var s3 = el('section', 'juegos-sec'); s3.appendChild(el('h3', null, t('sinConexion'))); s3.appendChild(el('p', 'juegos-nota', t('sinConexionP')));
      R.zonas.forEach(function (z) { s3.appendChild(filaDescarga(z)); });
      c.appendChild(s3);
      podar(R);
    }
    c.appendChild(el('p', 'juegos-nota', t('nota')));
    var bb = el('button', 'juegos-btn texto', t('borrar')); bb.type = 'button'; bb.id = 'juegos-borrar';
    bb.addEventListener('click', function () {
      if (Date.now() - S.borrar > 4000) { S.borrar = Date.now(); bb.textContent = t('borrarSeguro'); return; }
      S.borrar = 0; E.aa = { hechos: [] }; guardar(); pintarSalon();
      var a = $('juegos-borrar'); if (a) { a.textContent = t('borrado'); }
    });
    c.appendChild(bb);
  }
  /* Del caché de las fotos se va lo que ya no está en los datos (una foto cambiada lleva otro nombre) */
  var podado = false;
  function podar(R) {
    if (podado || !('caches' in window)) return;
    podado = true;
    var vigentes = {};
    R.zonas.forEach(function (z) { z.fotos.forEach(function (u) { vigentes[u.replace(/^\.?\/?/, '')] = 1; }); });
    caches.open(CACHE_FOTOS).then(function (c) {
      return c.keys().then(function (ks) {
        return Promise.all(ks.map(function (k) {
          var m = /(juegos\/fotos\/[^?#]+)$/.exec(new URL(k.url).pathname);
          if (!m || !vigentes[m[1]]) return c.delete(k);
        }));
      });
    }).catch(function () {});
  }
  function filaDescarga(z) {
    var b = el('button', 'juegos-btn'); b.type = 'button'; b.dataset.zona = z.id;
    var txt = el('span', null, t('descargar', { z: z.nombre, peso: peso(z.bytes) })); b.appendChild(txt);
    function listo() { b.disabled = true; b.classList.add('listo'); txt.textContent = t('descargado', { z: z.nombre }); }
    caches.open(CACHE_FOTOS).then(function (c) {
      return Promise.all(z.fotos.map(function (u) { return c.match(u); }));
    }).then(function (rs) { if (rs.every(Boolean)) listo(); }).catch(function () {});
    b.addEventListener('click', function () {
      b.disabled = true; txt.textContent = t('descargando');
      caches.open(CACHE_FOTOS).then(function (c) {
        return Promise.all(z.fotos.map(function (u) {
          return fetch(u, { cache: 'reload' }).then(function (r) { if (!r.ok) throw new Error(u); return c.put(u, r); });
        }));
      }).then(listo, function () { b.disabled = false; txt.textContent = t('noDescarga'); });
    });
    return b;
  }

  window.TG_JUEGOS = {
    abrir: abrir, cerrar: cerrar, abierto: function () { return S.abierto; }, textos: SALON_TX,
    jugar: function () { if (!S.abierto) abrir(); jugar(); },
    _prueba: { get E() { return E; }, get S() { return S; }, leer: leer, CLAVE: CLAVE, CACHE_FOTOS: CACHE_FOTOS }
  };
})();
