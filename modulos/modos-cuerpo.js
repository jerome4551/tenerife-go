/* modulos/modos-cuerpo.js — LOS TRES MODOS: «Su cuerpo» (nota 168, 26 de diciembre de 2026; las secciones 21 a 25 del diseño V9 de Jerome y las
   30 vistas de su V12).

   QUE ES.
     La portada    una pagina mas del panel de modulos/modos-hoy.js, y con su pila: «atras» vuelve a donde se estaba. El buscador de ejercicios, el
                   mapa de musculos con lo de los ultimos 7 dias, el aspecto, la evolucion, los deportes, la comida, los sellos, las preguntas y
                   «¿Que entreno hoy?».
     Lo de dentro  la pantalla «Su cuerpo» de siempre (modulos/cuerpo.js), vestida del modo y repartida en paginas: grupos · buscar · sesion ·
                   deportes · sellos (trozos de «Musculos») · figura · comida · evolucion · preguntar. Cada una lleva la cabecera, el titulo y la
                   barra de abajo de todas las paginas de los modos; las hojas (un grupo, un ejercicio, anotar movimiento) son las suyas.

   QUIEN HACE EL TRABAJO. TG_CUERPO. Aqui no se guarda ni se cuenta nada: se abre la pestaña que toca y se enseña el trozo que toca (la
   colocacion y los colores, en modulos/modos-cuerpo.css). La pantalla entera, con sus cinco pestañas, sigue para la visita guiada y, con los colores
   del modo, en pantallas grandes.

   tools/probar_modos_cuerpo.js: las paginas y su «atras», los tres modos, cinco anchos, once idiomas y el contraste. */
(function () {
  'use strict';
  var M = window.TG_MODOS, U = M && M.util, G = M && M.dia && M.dia.piezas, Z = M && M.hoy && M.hoy.piezas;
  if (!U || !G || !Z || M.cuerpo) return;
  var D = document, H = D.documentElement, h = U.h, bt = U.bt, ic = U.ic, T = U.T, S = U.S, ICO = U.ICO, activo = Z.activo;
  function $(id) { return D.getElementById(id); }
  function X(k, v) { return G.X(k, v); }

  var MODOS_CUERPO_UI = {
    "mbCuerpo": {"es": "Su cuerpo", "en": "Your body", "fr": "Votre corps", "de": "Ihr Körper", "it": "Corpo", "nl": "Uw lichaam", "zh": "我的身体", "zht": "我的身體", "bg": "Вашето тяло", "pl": "Ciało", "ro": "Corp"},
    "mbIntro": {"es": "Toque el dibujo para ver los ejercicios de cada músculo y anotar sus series.", "en": "Tap the figure to see the exercises for each muscle and log your sets.", "fr": "Touchez le dessin pour voir les exercices de chaque muscle et noter vos séries.", "de": "Tippen Sie auf die Figur, um die Übungen für jeden Muskel zu sehen und Ihre Sätze einzutragen.", "it": "Tocchi il disegno per vedere gli esercizi di ogni muscolo e annotare le Sue serie.", "nl": "Tik op de figuur om de oefeningen per spier te zien en uw sets te noteren.", "zh": "点按人体图，查看每块肌肉的训练动作并记录组数。", "zht": "點按人體圖，查看每塊肌肉的訓練動作並記錄組數。", "bg": "Докоснете фигурата, за да видите упражненията за всеки мускул и да запишете сериите си.", "pl": "Proszę dotknąć postaci, aby zobaczyć ćwiczenia na każdy mięsień i zapisać serie.", "ro": "Atingeți desenul ca să vedeți exercițiile pentru fiecare mușchi și să notați seriile."},
    "mbVerGrupos": {"es": "Ver los 12 grupos", "en": "See the 12 groups", "fr": "Voir les 12 groupes", "de": "Die 12 Gruppen ansehen", "it": "Vedere i 12 gruppi", "nl": "De 12 groepen bekijken", "zh": "查看 12 个肌群", "zht": "檢視 12 個肌群", "bg": "Вижте 12-те групи", "pl": "Wszystkie 12 grup", "ro": "Vedeți cele 12 grupe"},
    "mbDeportes": {"es": "Deportes y retos", "en": "Sports and challenges", "fr": "Sports et défis", "de": "Sport und Ziele", "it": "Sport e sfide", "nl": "Sport en uitdagingen", "zh": "运动与挑战", "zht": "運動與挑戰", "bg": "Спорт и цели", "pl": "Sport i wyzwania", "ro": "Sport și provocări"},
    "mbDeportesS": {"es": "Anotar movimiento y cruzar la isla", "en": "Log activity and cross the island", "fr": "Noter une activité et traverser l’île", "de": "Bewegung eintragen und die Insel durchqueren", "it": "Annotare il movimento e attraversare l’isola", "nl": "Beweging noteren en het eiland oversteken", "zh": "记录运动，穿越全岛", "zht": "記錄運動，穿越全島", "bg": "Записване на движение и прекосяване на острова", "pl": "Zapisywanie ruchu i przejście przez wyspę", "ro": "Notarea mișcării și traversarea insulei"},
    "mbDeportesX": {"es": "Lo que se mueve fuera del gimnasio también cuenta.", "en": "What you do outside the gym counts too.", "fr": "Ce que vous faites hors de la salle compte aussi.", "de": "Auch Bewegung außerhalb des Studios zählt.", "it": "Conta anche il movimento fuori dalla palestra.", "nl": "Beweging buiten de sportschool telt ook mee.", "zh": "健身房以外的运动同样计入。", "zht": "健身房以外的運動同樣計入。", "bg": "Движението извън залата също се брои.", "pl": "Ruch poza siłownią też się liczy.", "ro": "Contează și mișcarea din afara sălii."},
    "mbComidaS": {"es": "Por raciones, si quiere", "en": "By servings, if you like", "fr": "Par portions, si vous voulez", "de": "Nach Portionen, wenn Sie möchten", "it": "A porzioni, se vuole", "nl": "In porties, als u dat wilt", "zh": "按份记录，自愿使用", "zht": "按份記錄，自願使用", "bg": "По порции, ако желаете", "pl": "W porcjach, dla chętnych", "ro": "Pe porții, dacă doriți"},
    "mbSellos": {"es": "Sellos y postal", "en": "Stamps and postcard", "fr": "Tampons et carte postale", "de": "Stempel und Postkarte", "it": "Timbri e cartolina", "nl": "Stempels en ansichtkaart", "zh": "印章与明信片", "zht": "印章與明信片", "bg": "Печати и картичка", "pl": "Pieczątki i pocztówka", "ro": "Ștampile și carte poștală"},
    "mbSellosS": {"es": "Lo que ya ha conseguido", "en": "What you’ve already earned", "fr": "Ce que vous avez déjà obtenu", "de": "Was Sie schon erreicht haben", "it": "Quello che ha già ottenuto", "nl": "Wat u al hebt behaald", "zh": "您已获得的成就", "zht": "您已獲得的成就", "bg": "Какво вече постигнахте", "pl": "To, co już zdobyte", "ro": "Ce ați obținut deja"},
    "mbPreguntarS": {"es": "Entrenar, comer y descansar", "en": "Training, eating and resting", "fr": "S’entraîner, manger et se reposer", "de": "Training, Ernährung und Erholung", "it": "Allenarsi, mangiare e riposare", "nl": "Trainen, eten en rusten", "zh": "锻炼、饮食与休息", "zht": "鍛鍊、飲食與休息", "bg": "Тренировка, хранене и почивка", "pl": "Trening, jedzenie i odpoczynek", "ro": "Antrenament, alimentație și odihnă"},
    "mbGruposX": {"es": "El color dice cuántas series ha anotado en los últimos 7 días, no la fuerza que tiene.", "en": "The colour shows how many sets you’ve logged in the last 7 days, not how strong you are.", "fr": "La couleur indique combien de séries vous avez notées ces 7 derniers jours, pas votre force.", "de": "Die Farbe zeigt, wie viele Sätze Sie in den letzten 7 Tagen eingetragen haben, nicht Ihre Kraft.", "it": "Il colore indica quante serie ha annotato negli ultimi 7 giorni, non la Sua forza.", "nl": "De kleur toont hoeveel sets u de afgelopen 7 dagen hebt genoteerd, niet uw kracht.", "zh": "颜色表示过去 7 天记录的组数，不代表您的力量。", "zht": "顏色表示過去 7 天記錄的組數，不代表您的力量。", "bg": "Цветът показва колко серии сте записали през последните 7 дни, а не силата ви.", "pl": "Kolor pokazuje, ile serii zapisano w ostatnich 7 dniach, a nie siłę.", "ro": "Culoarea arată câte serii ați notat în ultimele 7 zile, nu forța dumneavoastră."},
    "mbBuscarX": {"es": "Escriba un ejercicio, un músculo o un material, o entre por un grupo.", "en": "Type an exercise, a muscle or a piece of equipment, or pick a group.", "fr": "Écrivez un exercice, un muscle ou un matériel, ou choisissez un groupe.", "de": "Geben Sie eine Übung, einen Muskel oder ein Gerät ein, oder wählen Sie eine Gruppe.", "it": "Scriva un esercizio, un muscolo o un attrezzo, oppure scelga un gruppo.", "nl": "Typ een oefening, een spier of een materiaal, of kies een groep.", "zh": "输入动作、肌肉或器材名称，或选择一个肌群。", "zht": "輸入動作、肌肉或器材名稱，或選擇一個肌群。", "bg": "Въведете упражнение, мускул или уред или изберете група.", "pl": "Proszę wpisać ćwiczenie, mięsień lub sprzęt albo wybrać grupę.", "ro": "Scrieți un exercițiu, un mușchi sau un echipament ori alegeți o grupă."},
    "mbSesionX": {"es": "Diga dónde entrena, qué tiene y a qué nivel. Con eso sale la sesión de hoy.", "en": "Say where you train, what you have and at what level. Today’s session comes from that.", "fr": "Dites où vous vous entraînez, avec quoi et à quel niveau. La séance du jour en découle.", "de": "Sagen Sie, wo, womit und auf welchem Niveau Sie trainieren. Daraus ergibt sich die heutige Einheit.", "it": "Dica dove si allena, con che cosa e a che livello. Da lì nasce la sessione di oggi.", "nl": "Geef aan waar, waarmee en op welk niveau u traint. Daaruit volgt de training van vandaag.", "zh": "选择锻炼地点、器材和水平，即可得到今天的训练内容。", "zht": "選擇鍛鍊地點、器材和程度，即可得到今天的訓練內容。", "bg": "Посочете къде, с какво и на какво ниво тренирате. От това се съставя днешната тренировка.", "pl": "Proszę wybrać miejsce, sprzęt i poziom. Na tej podstawie powstaje dzisiejszy trening.", "ro": "Spuneți unde, cu ce și la ce nivel vă antrenați. De aici rezultă antrenamentul de azi."},
    "mbFiguraX": {"es": "Es la figura de esta sección. Su avatar del perfil no cambia.", "en": "This is the figure for this section. Your profile avatar stays the same.", "fr": "C’est la silhouette de cette section. Votre avatar du profil ne change pas.", "de": "Das ist die Figur dieses Bereichs. Ihr Profil-Avatar bleibt, wie er ist.", "it": "È la figura di questa sezione. Il Suo avatar del profilo non cambia.", "nl": "Dit is de figuur van dit onderdeel. Uw profielavatar verandert niet.", "zh": "这是本栏目使用的人物形象，您的个人头像不会改变。", "zht": "這是本單元使用的人物形象，您的個人頭像不會改變。", "bg": "Това е фигурата в този раздел. Аватарът в профила ви не се променя.", "pl": "To postać z tej sekcji. Awatar w profilu się nie zmienia.", "ro": "Aceasta este silueta din această secțiune. Avatarul din profil nu se schimbă."},
    "mbEvolucionX": {"es": "Su peso, sus kilómetros y sus cargas, con el tiempo.", "en": "Your weight, kilometres and loads over time.", "fr": "Votre poids, vos kilomètres et vos charges, au fil du temps.", "de": "Ihr Gewicht, Ihre Kilometer und Ihre Lasten im Lauf der Zeit.", "it": "Peso, chilometri e carichi, nel tempo.", "nl": "Uw gewicht, kilometers en belasting door de tijd heen.", "zh": "体重、公里数和负重随时间的变化。", "zht": "體重、公里數和負重隨時間的變化。", "bg": "Теглото, километрите и тежестите ви във времето.", "pl": "Waga, kilometry i obciążenia w czasie.", "ro": "Greutatea, kilometrii și sarcinile, în timp."}
  };
  Object.keys(MODOS_CUERPO_UI).forEach(function (k) { U.UI[k] = MODOS_CUERPO_UI[k]; });

  /* los dibujos que faltan, de Lucide (ISC: vendor/LICENSE-lucide.txt) */
  var MAS = {
    'user-round': '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    'chart-line': '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>'
  };
  Object.keys(MAS).forEach(function (k) { if (!ICO[k]) ICO[k] = MAS[k]; });

  /* ── LAS PAGINAS ── m: la pestaña de «Su cuerpo» que la lleva; t y x: su titulo y lo que se dice debajo; j: como va vestido Jérôme; f: la foto (Oro);
     liso: sin la ilustracion, que debajo ya va la figura con su cielo */
  var PAGS = {
    grupos:    { m: 'musculos', t: 'cuerpoGruposTitulo', x: 'mbGruposX', liso: true },
    buscar:    { m: 'musculos', t: 'cuerpoEjercicios', x: 'mbBuscarX' },
    sesion:    { m: 'musculos', t: 'cuerpoPlanBtn', x: 'mbSesionX' },
    deportes:  { m: 'musculos', t: 'mbDeportes', x: 'mbDeportesX', j: 'sol', f: 'roques-garcia' },
    sellos:    { m: 'musculos', t: 'mbSellos', x: 'mbSellosS', j: 'fiesta' },
    figura:    { m: 'aspecto', t: 'cuerpoAspectoTitulo', x: 'mbFiguraX', liso: true },
    comida:    { m: 'comida', t: 'cuerpoComTitulo', x: 'cuerpoComLema' },
    evolucion: { m: 'evolucion', t: 'perfilEvolucion', x: 'mbEvolucionX' },
    preguntar: { m: 'preguntar', t: 'modoPreguntarJ', x: 'cuerpoAsisLema', j: 'saluda' }
  };
  var DE = { musculos: 'grupos', aspecto: 'figura', comida: 'comida', evolucion: 'evolucion', preguntar: 'preguntar' };   // la pagina de cada pestaña, si se llega desde dentro
  var P = null, PILA = [], BASE = null, yendo = false;   // PILA: las paginas de dentro por las que se ha pasado; vacia, la pantalla entera. BASE: la pagina que habia debajo
  function C() { return window.TG_CUERPO; }
  function dentro() { try { return !!C() && C().abierto(); } catch (e) { return false; } }
  function pag() { return PILA[PILA.length - 1] || null; }
  function porPaginas() { return !!P && dentro() && !!pag() && activo(); }

  /* los dos modulos: la pantalla y, para «Evolucion», el perfil, que le presta sus tarjetas (sin el, esa pestaña no sale) */
  function traer() {
    return Promise.all([window.TG_CUERPO_CARGAR(), window.TG_PERFIL_CARGAR().catch(function () {})]).then(function () { if (!C() || !C().mapa) throw new Error('cuerpo'); C().vestir({ cambia: cambia, pasos: function () { return Math.max(0, PILA.length - 1); } }); });
  }
  function mal() { U.aviso(tx('cocheErrorCarga')); }
  /* a una pagina de dentro. Debajo queda la portada: la flecha y «atras» vuelven a ella */
  function a(p, luego) { return function () { ira(p, luego); }; }
  function ira(p, luego) {
    if (yendo) return; yendo = true;
    traer().then(debajo).then(function () { yendo = false; poner([p]); if (luego) luego(); }, function () { yendo = false; mal(); });
  }
  /* la portada, debajo; y en el historial antes que lo de encima. TG_ATRAS pone su entrada un momento despues, y la pantalla pone la suya al
     abrirse: si se adelantara, «atras» cerraria la portada, que no se ve, y habria que tocarlo dos veces */
  function debajo() {
    if (dentro()) return;
    if (!Z.abierto()) M.hoy.abrir('cuerpo'); else if (!Z.viendo('cuerpo')) M.hoy.ver('cuerpo');
    var suya = 'mo-hoy-' + M.hoy.paginas().length;
    return new Promise(function (si) { var n = 0; (function mira() { if (((history.state || {}).tgPanel) === suya || n++ > 80) si(); else setTimeout(mira, 20); })(); });
  }

  /* ── LA PORTADA ── */
  Z.TITULO.cuerpo = 'modoEntrenar';
  Z.PINTA.cuerpo = function (c) {
    c.appendChild(G.intro({ t: T('mbCuerpo'), x: T('mbIntro') }));
    if (!C() || !C().mapa || !window.TG_PERFIL) {
      if (Z.MAL.cuerpo) c.appendChild(Z.estado({ cls: 'mal', i: 'cloud-off', t: tx('cocheErrorCarga'), ks: [Z.unaVez('cuerpo')] }));
      else { c.appendChild(Z.espera()); traer().then(function () { M.hoy.repintar('cuerpo'); }, function () { Z.MAL.cuerpo = true; M.hoy.repintar('cuerpo'); }); }
      return;
    }
    var dib = bt({ cls: 'mb-dib', 'aria-label': T('mbVerGrupos'), 'data-op': 'dibujo', toque: a('grupos') }), n = C().mapa(dib), s = dib.querySelector('svg');
    if (s) { s.setAttribute('aria-hidden', 'true'); s.removeAttribute('role'); s.removeAttribute('aria-label'); }
    c.appendChild(bt({ cls: 'mb-bus', 'data-op': 'buscar', toque: a('buscar', escribir) }, [ic('search'), h('span', { txt: X('cuerpoBuscarTodo') }), ic('arrow-right', 'mo-fl')]));
    c.appendChild(h('section', { cls: 'mo-tj mb-mus' }, [dib, h('div', { cls: 't' }, [h('h2', { txt: X('cuerpoModoMusculos') }), h('p', { txt: X('cuerpoResumenTitulo') }), h('p', { cls: 'n', txt: tx('cuerpoNSeries', { n: n }) }),
      bt({ cls: 'mb-gr', 'data-op': 'grupos', toque: a('grupos') }, [ic('list'), h('span', { txt: T('mbVerGrupos') })])])]));
    c.appendChild(h('div', { cls: 'mb-dos' }, [['figura', 'user-round', 'cuerpoModoAspecto'], ['evolucion', 'chart-line', 'cuerpoModoEvolucion']].map(function (x) { return bt({ 'data-op': x[0], toque: a(x[0]) }, [ic(x[1]), h('strong', { txt: X(x[2]) })]); })));
    c.appendChild(G.ops([
      { id: 'deportes', i: 'footprints', t: T('mbDeportes'), s: T('mbDeportesS'), f: a('deportes') },
      { id: 'comida', i: 'utensils', t: X('cuerpoModoComida'), s: T('mbComidaS'), f: a('comida') },
      { id: 'sellos', i: 'trophy', t: T('mbSellos'), s: T('mbSellosS'), f: a('sellos') },
      { id: 'preguntar', i: 'message-square-text', t: T('modoPreguntarJ'), s: T('mbPreguntarS'), f: a('preguntar') }
    ]));
    c.appendChild(G.pie({ t: X('cuerpoPlanBtn'), i: 'dumbbell', f: a('sesion') }));
  };
  Z.ENCAJAN.push(['.mb-dos', 'button > strong', ['mo-prieta', 'mo-una', 'mo-parte']], ['.mb-mus', '.mb-gr > span', ['mo-prieta', 'mo-parte']]);
  /* se ha venido a buscar: el cursor, en su sitio, y el teclado abierto */
  function escribir() { var q = $('tgc-todo-buscar'); if (q) try { q.focus({ preventScroll: true }); } catch (e) {} }

  /* ── LAS PAGINAS DE DENTRO ── la pantalla de siempre, con la cabecera y el titulo de los modos y solo el trozo que toca (modos-cuerpo.css, por data-mb) */
  function poner(l) {
    var nueva = !dentro();
    if (nueva) BASE = Z.arriba();
    PILA = l; yo = true; C().abrir({ modo: PAGS[pag()].m }); yo = false; baja();
    vestir(); pintar(true);
    if (pag() === 'sesion') { var b = $('tgc-plan-btn'); if (b && b.getAttribute('aria-expanded') !== 'true') b.click(); }
    U.pintarBarra(); U.ordenar();
  }
  var yo = false;   // la pestaña la cambia este fichero, no algo de dentro
  /* si algo tapaba la portada al abrirla (el asistente, el cielo, el 3D), ella sube por encima de todo (tapada, en modos-hoy.js); y tapaba
     tambien lo de dentro. Mientras se ve lo de dentro, baja; al volver a ella, si algo la sigue tapando, sube otra vez */
  function baja() { Z.panel().classList.remove('alto'); }
  function sube() { var e = Z.abierto() && D.elementFromPoint(innerWidth / 2, innerHeight / 3); if (e && !Z.panel().contains(e)) Z.panel().classList.add('alto'); }
  /* la primera vez, lo que es de los modos dentro de la pantalla; y se mira cuando se cierra */
  function vestir() {
    if (P) return; P = $('cuerpo-panel');
    var g = $('tgc');
    g.insertBefore(h('div', { id: 'mb-tit', cls: 'mo-d mo-h' }), g.firstChild); g.insertBefore(h('header', { id: 'mb-cab', cls: 'mo-d mo-cab mo-cab2' }), g.firstChild); g.appendChild(h('div', { id: 'mb-pie', cls: 'mo-d mo-h' }));
    P.addEventListener('scroll', function () { if (pag()) G.rodar(P); }, { passive: true });
    new MutationObserver(function () { if (P.hidden && !dentro()) cerrada(); }).observe(P, { attributes: true, attributeFilter: ['hidden'] });
  }
  function cerrada() {
    PILA = []; BASE = null; P.removeAttribute('data-mb'); P.classList.remove('mo-baja'); P.setAttribute('aria-labelledby', 'tgc-titulo'); H.classList.remove('mb-dentro');
    ['mb-cab', 'mb-tit', 'mb-pie'].forEach(function (id) { $(id).textContent = ''; });
    sube(); M.hoy.repintar('cuerpo'); U.pintarBarra(); U.ordenar();   // en la portada, las series de ahora
  }
  function pintar(nueva) {
    var p = pag(), q = PAGS[p]; if (!p || !P) return;
    P.setAttribute('data-mb', p); H.classList.add('mb-dentro');
    G.cabecera($('mb-cab'), T('mbCuerpo'), volver);
    var t = $('mb-tit'); t.textContent = ''; t.appendChild(G.intro({ t: X(q.t) || T(q.t), x: MODOS_CUERPO_UI[q.x] ? T(q.x) : X(q.x), j: q.j, foto: q.f, liso: q.liso }));
    var h1 = t.querySelector('h1'); h1.id = 'mb-h1'; P.setAttribute('aria-labelledby', 'mb-h1');
    var pie = $('mb-pie'); pie.textContent = '';
    if (p === 'deportes') pie.appendChild(G.pie({ t: X('cuerpoMovAnotar'), i: 'plus', f: function () { C().anotarMovimiento(); } }));
    G.encajar(P); cabe();
    if (nueva) { P.scrollTop = 0; try { h1.focus({ preventScroll: true }); } catch (e) {} }
    G.rodar(P);
  }
  /* las palabras, enteras: si una no cabe en su columna, la letra baja un punto; si ni asi, dos columnas en vez de tres; y solo al final se parte */
  function cabe() {
    if (!porPaginas()) return;
    var r = D.createRange(), sale = function (e) { if (!e.getClientRects().length) return false; r.selectNodeContents(e); return r.getBoundingClientRect().width > e.parentNode.getBoundingClientRect().width - (e.matches('.tgc-meta-de') ? 0 : 2 * parseFloat(getComputedStyle(e.closest('button')).paddingLeft) + 3) + .4; };
    [['#tgc-lista', '.tgc-fila-nom'], ['.tgc-metas', '.tgc-meta-de'], ['.tgc-comp-ops', '.tgc-comp-nom']].forEach(function (x) { P.querySelectorAll(x[0]).forEach(function (c) {
      if (!c.clientWidth) return; c.classList.remove('mo-prieta', 'mo-dos', 'mo-parte');
      ['mo-prieta', 'mo-dos', 'mo-parte'].forEach(function (paso) { if (Array.prototype.some.call(c.querySelectorAll(x[1]), sale)) c.classList.add(paso); });
    }); });
  }
  /* algo de dentro ha cambiado de pestaña: una respuesta que lleva a un musculo, «¿Por que?» de la sesion… Es otra pagina, y se vuelve a la de
     antes. Su entrada en el historial se pone aqui mismo, como hace la pantalla con sus hojas: la hoja que se abra detras va encima de ella */
  function cambia(modo) {
    if (yo || !dentro() || !pag()) return;
    if (PAGS[pag()].m === modo) { pintar(false); return; }
    PILA.push(DE[modo]); try { history.pushState({ tgPerfil: 1, tgCuerpo: 1, tgCuerpoPag: PILA.length }, ''); } catch (e) {}
    Promise.resolve().then(function () { if (pag()) pintar(true); });
  }
  /* la flecha hace lo mismo que el boton «atras» del movil */
  function volver() { if (PILA.length > 1) history.back(); else C().cerrar(); }
  function vuelto(e) {
    var s = (e && e.state) || {}, n = s.tgCuerpoPag || 1;
    if (!dentro() || !s.tgCuerpo || s.tgCuerpoHoja || s.tgCuerpoEj || s.tgCuerpoCifras || s.tgCuerpoMov || PILA.length <= n) return;
    PILA.length = n; poner(PILA);
  }

  /* ── QUIEN LA ABRE ── desde cualquier sitio de la app: la portada, o la pagina que se pida */
  function pide(op) {
    var p = op && (op.pregunta ? 'preguntar' : op.modo && op.modo !== 'musculos' ? DE[op.modo] : null);
    return traer().then(function () {
      if (op && op.modo === 'musculos') { PILA = []; BASE = Z.arriba(); C0.call(C(), op); baja(); vestir(); p = null; return; }   // la pantalla entera: la visita guiada baja por ella y señala lo suyo
      var pf = $('perfil-panel'); if (pf && !pf.hidden) window.TG_PERFIL.cerrar();
      return debajo();
    }).then(function () {
      if (!p) return;
      poner([p]);
      if (op.pregunta) C0.call(C(), { pregunta: op.pregunta });
      if (op.mov) C().anotarMovimiento();
    }).catch(function (e) {
      /* cuerpo.js puede llegar de la version de antes (sw.js da la copia guardada si la red tarda), sin lo que usan estas paginas: la pantalla de siempre */
      if (C0 && !C().mapa) C0.call(C(), op); else throw e;
    });
  }
  var C0 = null;   // TG_CUERPO.abrir, la de siempre

  function iniciar() {
    U.ABRE.cuerpo = function () { if (!activo()) window.abrirCuerpo(); else pide().catch(mal); };
    G.envolver('abrirCuerpo', function (base, args) { return pide(args[0]); });
    /* «Abrir» del perfil y quien la abra por su cuenta */
    Z.alLlegar('TG_CUERPO', function (c) {
      C0 = c.abrir;
      c.abrir = function (op) { if (yo || !activo() || (op && op.modo === 'musculos')) return C0.apply(c, arguments); pide(op).catch(mal); };
      c.preguntar = function (q) { c.abrir({ pregunta: q }); };
    });
    /* la barra de abajo: antes de ir a otro sitio, se cierra */
    var cierra = S.cerrarHoy; S.cerrarHoy = function () { if (dentro() && pag()) C().cerrar(); if (cierra) cierra(); };
    /* encima de la pantalla se abre el SOS (una respuesta lleva a sus guias): va arriba, y al volver baja y se ve lo que habia */
    Z.panel().addEventListener('mo-pagina', function (e) { if (dentro()) Z.panel().classList.toggle('alto', !!e.detail && Z.arriba() !== BASE); });
    window.addEventListener('popstate', vuelto);
    ['resize', 'tg-lectura'].forEach(function (x) { window.addEventListener(x, function () { if (porPaginas()) { G.encajar(P); cabe(); } }); });   // tg-lectura: la letra mas grande, de «Accesibilidad» (nota 163)
    try { D.fonts.addEventListener('loadingdone', cabe); } catch (e) {}
    /* el modo o el idioma, con la pantalla abierta: la cabecera, el titulo y el pie, con los suyos (cambia). Lo de dentro no se toca si el tema es el mismo */
    U.oir(function () { if (dentro()) C().otroModo(); });
  }
  /* para tools/probar_modos_cuerpo.js */
  M.cuerpo = { ira: ira, volver: volver, paginas: function () { return PILA.slice(); }, vistas: Object.keys(PAGS), filas: MODOS_CUERPO_UI };
  iniciar();
})();
