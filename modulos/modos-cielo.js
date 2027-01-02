/* modulos/modos-cielo.js — LOS TRES MODOS, SEPTIMO TROZO: el cielo (nota 174, 1 de enero de 2027). Las secciones 14 y 15 del diseño V9 de
   Jerome.

   QUE ES. Paginas en el panel y con la pila de modulos/modos-hoy.js: «atras» vuelve a donde se estaba.
     Observar       cielo (esta noche) · cinoche (elegir otra) · cinubes · cisol · cidonde · cisitios · cinormas · ciconsejos · cifuentes
                    ciguia (la noche guiada) · ciapunta · cicarta · ciguardar
     Los astros     cicatalogo · cibuscar · cicosa (uno) · ciluna · ciplanetas · cisistema · cicon · cifigura (una constelacion)
                    cimejor · civia · citeide1
     El calendario  cicalendario · cievento · cilluvia · cisat (los satelites) · cirecordar · ciavisos

   QUIEN HACE EL TRABAJO. modulos/cielo.js (TG_CIELO.piezas, aqui K): la noche elegida, los calculos, el catalogo, la carta, la camara, la
   brujula, la voz, los avisos, los satelites y casi todos los textos son los suyos, y los mismos que enseña su panel. Aqui no se calcula
   nada dos veces: se enseña de otra manera. Mientras hay una de estas paginas a la vista, el modulo pinta en ellas (OTRO) y no en su panel,
   que sigue en pantallas grandes, con el movil tumbado y sin modo.

   LOS DIBUJOS SON DE VERDAD. Donde la V9 pone una ilustracion, aqui va el cielo de esa noche pintado por el motor: la carta a su hora, la
   Luna en su fase, la figura de la constelacion con sus estrellas, el paso del satelite por donde va a pasar, el eclipse como se vera desde
   aqui. Lo unico dibujado son los trazos de una lluvia de estrellas, y se dice.

   LO QUE SE GUARDA, solo en el movil: tenerife.cielo (el sitio de observacion que se elige). La luz roja, los avisos y lo demas, donde ya
   lo guardaba cielo.js.

   COMO SE PINTA. Como los demas trozos: createElement y textContent; innerHTML, solo para los dibujos fijos (ICO, de Lucide, ISC).
   tools/probar_modos_cielo.js lo comprueba. */
(function () {
  'use strict';
  var M = window.TG_MODOS, U = M && M.util, G = M && M.dia && M.dia.piezas, Z = M && M.hoy && M.hoy.piezas, V0 = M && M.viaje && M.viaje.piezas;
  if (!U || !G || !Z || !Z.OCUPAN || !V0 || M.cielo) return;   // con los otros trozos de antes, el panel de siempre
  var D = document, H = D.documentElement, h = U.h, bt = U.bt, ic = U.ic, T = U.T, S = U.S, ICO = U.ICO, PINTA = Z.PINTA, abrir = M.hoy.abrir, ver = M.hoy.ver, volver = M.hoy.volver, repintar = M.hoy.repintar, pintar = Z.pintar;
  var ops = G.ops, chips = G.chips, pie = G.pie, nota = G.nota, tarjeta = G.tarjeta, enlace = G.enlace, hoja = G.hoja, cerrarHoja = G.cerrarHoja, guion = G.guion, X = G.X, SVG = G.SVG, corto = G.corto, fila = Z.fila, lista = Z.lista, estado = Z.estado, h2 = Z.h2, ayuda = Z.ayuda, activo = Z.activo;
  var MODOS_CIELO_UI = {
    "mnCerrada": {"es": "Noche cerrada de {a} a {b}.", "en": "Fully dark from {a} to {b}.", "fr": "Nuit noire de {a} à {b}.", "de": "Volle Dunkelheit von {a} bis {b} Uhr.", "it": "Buio completo dalle {a} alle {b}.", "nl": "Volledig donker van {a} tot {b}.", "zh": "{a}到{b}完全天黑。", "zht": "{a}到{b}完全天黑。", "bg": "Пълна тъмнина от {a} до {b}.", "pl": "Pełna ciemność od {a} do {b}.", "ro": "Noapte deplină între {a} și {b}."},
    "mnSinLunaToda": {"es": "Sin Luna en toda la noche.", "en": "No Moon all night.", "fr": "Sans Lune de toute la nuit.", "de": "Die ganze Nacht ohne Mond.", "it": "Senza Luna per tutta la notte.", "nl": "De hele nacht zonder maan.", "zh": "整夜无月。", "zht": "整夜無月。", "bg": "Без Луна през цялата нощ.", "pl": "Bez Księżyca przez całą noc.", "ro": "Fără Lună toată noaptea."},
    "mnConLuna": {"es": "Con la Luna arriba toda la noche.", "en": "The Moon is up all night.", "fr": "La Lune est levée toute la nuit.", "de": "Der Mond steht die ganze Nacht am Himmel.", "it": "Con la Luna in cielo tutta la notte.", "nl": "De maan staat de hele nacht aan de hemel.", "zh": "整夜都有月亮。", "zht": "整夜都有月亮。", "bg": "Луната е на небето през цялата нощ.", "pl": "Księżyc na niebie przez całą noc.", "ro": "Cu Luna pe cer toată noaptea."},
    "mnSinLunaDe": {"es": "Sin Luna: {t}.", "en": "Moonless: {t}.", "fr": "Sans Lune : {t}.", "de": "Ohne Mond: {t}.", "it": "Senza Luna: {t}.", "nl": "Zonder maan: {t}.", "zh": "无月：{t}。", "zht": "無月：{t}。", "bg": "Без Луна: {t}.", "pl": "Bez Księżyca: {t}.", "ro": "Fără Lună: {t}."},
    "mnCarta": {"es": "Carta celeste", "en": "Sky chart", "fr": "Carte du ciel", "de": "Himmelskarte", "it": "Carta celeste", "nl": "Hemelkaart", "zh": "星图", "zht": "星圖", "bg": "Звездна карта", "pl": "Mapa nieba", "ro": "Harta cerului"},
    "mnAHacia": {"es": "A las {h}, {d}", "en": "At {h}, {d}", "fr": "À {h}, {d}", "de": "Um {h} Uhr, {d}", "it": "Alle {h}, {d}", "nl": "Om {h}, {d}", "zh": "{h}，看向{d}", "zht": "{h}，看向{d}", "bg": "В {h}, {d}", "pl": "O {h}, {d}", "ro": "La ora {h}, {d}"},
    "mnPunto": {"es": "Punto de observación", "en": "Observing spot", "fr": "Point d’observation", "de": "Beobachtungsort", "it": "Punto di osservazione", "nl": "Waarnemingsplek", "zh": "观测地点", "zht": "觀測地點", "bg": "Място за наблюдение", "pl": "Miejsce obserwacji", "ro": "Loc de observare"},
    "mnElegirZona": {"es": "Elegir zona", "en": "Choose an area", "fr": "Choisir une zone", "de": "Gegend wählen", "it": "Scegliere la zona", "nl": "Gebied kiezen", "zh": "选择区域", "zht": "選擇區域", "bg": "Изберете район", "pl": "Wybór rejonu", "ro": "Alegeți zona"},
    "mnVisibilidad": {"es": "Visibilidad y nubes", "en": "Visibility and clouds", "fr": "Visibilité et nuages", "de": "Sicht und Wolken", "it": "Visibilità e nuvole", "nl": "Zicht en bewolking", "zh": "能见度与云量", "zht": "能見度與雲量", "bg": "Видимост и облаци", "pl": "Widoczność i chmury", "ro": "Vizibilitate și nori"},
    "mnSinParte": {"es": "Sin previsión de nubes", "en": "No cloud forecast", "fr": "Sans prévision des nuages", "de": "Keine Wolkenvorhersage", "it": "Senza previsione delle nuvole", "nl": "Geen wolkenverwachting", "zh": "暂无云量预报", "zht": "暫無雲量預報", "bg": "Без прогноза за облаците", "pl": "Brak prognozy chmur", "ro": "Fără prognoza norilor"},
    "mnOtraFecha": {"es": "Otra fecha", "en": "Another date", "fr": "Autre date", "de": "Anderes Datum", "it": "Altra data", "nl": "Andere datum", "zh": "其他日期", "zht": "其他日期", "bg": "Друга дата", "pl": "Inna data", "ro": "Altă noapte"},
    "mnOtraFechaX": {"es": "Con la Luna de cada noche", "en": "With the Moon for each night", "fr": "Avec la Lune de chaque nuit", "de": "Mit dem Mond jeder Nacht", "it": "Con la Luna di ogni notte", "nl": "Met de maan van elke nacht", "zh": "附每晚的月相", "zht": "附每晚的月相", "bg": "С Луната за всяка нощ", "pl": "Z Księżycem na każdą noc", "ro": "Cu Luna din fiecare noapte"},
    "mnQueSeVe": {"es": "Qué se ve", "en": "What you can see", "fr": "Ce qu’on voit", "de": "Was zu sehen ist", "it": "Cosa si vede", "nl": "Wat er te zien is", "zh": "能看到什么", "zht": "能看到什麼", "bg": "Какво се вижда", "pl": "Co widać", "ro": "Ce se vede"},
    "mnMas": {"es": "Más del cielo", "en": "More on the sky", "fr": "Encore du ciel", "de": "Mehr vom Himmel", "it": "Altro sul cielo", "nl": "Meer over de hemel", "zh": "更多星空内容", "zht": "更多星空內容", "bg": "Още за небето", "pl": "Więcej o niebie", "ro": "Mai multe despre cer"},
    "mnVisita": {"es": "Visita con Jérôme", "en": "Tour with Jérôme", "fr": "Visite avec Jérôme", "de": "Tour mit Jérôme", "it": "Tour con Jérôme", "nl": "Tour met Jérôme", "zh": "热罗姆带您看", "zht": "熱羅姆帶您看", "bg": "Обиколка с Жером", "pl": "Oprowadza Jérôme", "ro": "Tur cu Jérôme"},
    "mnVerAhora": {"es": "Ver el cielo ahora", "en": "See the sky now", "fr": "Voir le ciel maintenant", "de": "Himmel jetzt ansehen", "it": "Vedere il cielo adesso", "nl": "Hemel nu bekijken", "zh": "看现在的星空", "zht": "看現在的星空", "bg": "Вижте небето сега", "pl": "Zobacz niebo teraz", "ro": "Vedeți cerul acum"},
    "mnParadas": {"es": "{n} parada|{n} paradas", "en": "{n} stop|{n} stops", "fr": "{n} étape|{n} étapes", "de": "{n} Station|{n} Stationen", "it": "{n} tappa|{n} tappe", "nl": "{n} halte|{n} haltes", "zh": "{n}站", "zht": "{n}站", "bg": "{n} спирка|{n} спирки", "pl": "{n} przystanek|{n} przystanki|{n} przystanków", "ro": "{n} oprire|{n} opriri|{n} de opriri"},
    "mnConPrismas": {"es": "Solo con prismáticos o telescopio", "en": "Only with binoculars or a telescope", "fr": "Seulement aux jumelles ou au télescope", "de": "Nur mit Fernglas oder Teleskop", "it": "Solo con binocolo o telescopio", "nl": "Alleen met verrekijker of telescoop", "zh": "需要双筒或天文望远镜", "zht": "需要雙筒或天文望遠鏡", "bg": "Само с бинокъл или телескоп", "pl": "Tylko przez lornetkę lub teleskop", "ro": "Doar cu binoclu sau telescop"},
    "mnNingunoArriba": {"es": "Ninguno a la vista esa noche", "en": "None in view that night", "fr": "Aucune en vue cette nuit-là", "de": "In dieser Nacht keiner zu sehen", "it": "Nessuno in vista quella notte", "nl": "Die nacht geen te zien", "zh": "那晚都看不到", "zht": "那晚都看不到", "bg": "Нито една не се вижда през тази нощ", "pl": "Tej nocy żadnej nie widać", "ro": "Niciuna vizibilă în acea noapte"},
    "mnActiva": {"es": "En actividad; su máximo, {f}", "en": "Active; peak on {f}", "fr": "En activité ; maximum, {f}", "de": "Aktiv; Maximum am {f}", "it": "In attività; massimo, {f}", "nl": "Actief; maximum op {f}", "zh": "活跃中；极大期：{f}", "zht": "活躍中；極大期：{f}", "bg": "Активен; максимум – {f}", "pl": "Aktywny; maksimum: {f}", "ro": "În activitate; maximul, {f}"},
    "mnSinPrediccion": {"es": "Sin predicción para esa noche", "en": "No prediction for that night", "fr": "Pas de prévision pour cette nuit-là", "de": "Keine Vorhersage für diese Nacht", "it": "Nessuna previsione per quella notte", "nl": "Geen voorspelling voor die nacht", "zh": "那晚没有预测", "zht": "那晚沒有預測", "bg": "Няма прогноза за тази нощ", "pl": "Brak prognozy na tę noc", "ro": "Fără predicție pentru acea noapte"},
    "mnPasa": {"es": "{s}, a las {h}", "en": "{s}, at {h}", "fr": "{s}, à {h}", "de": "{s}, um {h} Uhr", "it": "{s}, alle {h}", "nl": "{s}, om {h}", "zh": "{s}，{h}过境", "zht": "{s}，{h}過境", "bg": "{s}, в {h}", "pl": "{s}, o {h}", "ro": "{s}, la ora {h}"},
    "mnNoPasa": {"es": "Ninguno visible esa noche", "en": "None visible that night", "fr": "Aucun visible cette nuit-là", "de": "In dieser Nacht keiner sichtbar", "it": "Nessuno visibile quella notte", "nl": "Die nacht geen zichtbaar", "zh": "那晚没有可见的", "zht": "那晚沒有可見的", "bg": "Няма видими през тази нощ", "pl": "Tej nocy żadnego nie widać", "ro": "Niciunul vizibil în acea noapte"},
    "mnViaLuna": {"es": "La Luna la borra esa noche", "en": "The Moon washes it out that night", "fr": "La Lune l’efface cette nuit-là", "de": "Der Mond überstrahlt sie in dieser Nacht", "it": "Quella notte la Luna la cancella", "nl": "Die nacht overstraalt de maan hem", "zh": "那晚月光会掩盖它", "zht": "那晚月光會掩蓋它", "bg": "Луната го заличава през тази нощ", "pl": "Tej nocy gasi ją blask Księżyca", "ro": "Luna o estompează în acea noapte"},
    "mnViaBaja": {"es": "Su centro no sube esa noche", "en": "Its centre isn’t up that night", "fr": "Son centre ne monte pas cette nuit-là", "de": "Ihr Zentrum steht in dieser Nacht nicht hoch", "it": "Il suo centro non sale quella notte", "nl": "Het centrum komt die nacht niet hoog", "zh": "那晚银心升不高", "zht": "那晚銀心升不高", "bg": "Центърът му не се издига през тази нощ", "pl": "Tej nocy jej centrum się nie wznosi", "ro": "Centrul ei nu urcă în acea noapte"},
    "mnApuntaS": {"es": "Con la cámara, la brújula o el dedo", "en": "With the camera, the compass or your finger", "fr": "Avec la caméra, la boussole ou le doigt", "de": "Mit Kamera, Kompass oder Finger", "it": "Con la fotocamera, la bussola o il dito", "nl": "Met de camera, het kompas of uw vinger", "zh": "用相机、指南针或手指", "zht": "用相機、指南針或手指", "bg": "С камерата, компаса или с пръст", "pl": "Aparatem, kompasem lub palcem", "ro": "Cu camera, cu busola sau cu degetul"},
    "mnCalendario": {"es": "Calendario del cielo", "en": "Sky calendar", "fr": "Calendrier du ciel", "de": "Himmels\u00adkalender", "it": "Calendario del cielo", "nl": "Hemelkalender", "zh": "天象日历", "zht": "天象日曆", "bg": "Небесен календар", "pl": "Kalendarz nieba", "ro": "Calendarul cerului"},
    "mnCatalogo": {"es": "Catálogo del cielo", "en": "Sky catalogue", "fr": "Catalogue du ciel", "de": "Himmelskatalog", "it": "Catalogo del cielo", "nl": "Hemelcatalogus", "zh": "星空目录", "zht": "星空目錄", "bg": "Каталог на небето", "pl": "Katalog nieba", "ro": "Catalogul cerului"},
    "mnCatalogoS": {"es": "Planetas, estrellas, figuras y galaxias", "en": "Planets, stars, constellations and galaxies", "fr": "Planètes, étoiles, constellations et galaxies", "de": "Planeten, Sterne, Sternbilder und Galaxien", "it": "Pianeti, stelle, costellazioni e galassie", "nl": "Planeten, sterren, sterrenbeelden en sterrenstelsels", "zh": "行星、恒星、星座与星系", "zht": "行星、恆星、星座與星系", "bg": "Планети, звезди, съзвездия и галактики", "pl": "Planety, gwiazdy, gwiazdozbiory i galaktyki", "ro": "Planete, stele, constelații și galaxii"},
    "mnAvisosN": {"es": "{n} aviso puesto|{n} avisos puestos", "en": "{n} reminder set|{n} reminders set", "fr": "{n} rappel activé|{n} rappels activés", "de": "{n} Erinnerung gesetzt|{n} Erinnerungen gesetzt", "it": "{n} avviso attivo|{n} avvisi attivi", "nl": "{n} herinnering ingesteld|{n} herinneringen ingesteld", "zh": "已设{n}个提醒", "zht": "已設{n}個提醒", "bg": "{n} зададено напомняне|{n} зададени напомняния", "pl": "{n} przypomnienie|{n} przypomnienia|{n} przypomnień", "ro": "{n} memento activ|{n} mementouri active|{n} de mementouri active"},
    "mnElijaNoche": {"es": "Elija la noche", "en": "Choose the night", "fr": "Choisissez la nuit", "de": "Wählen Sie die Nacht", "it": "Scelga la notte", "nl": "Kies de nacht", "zh": "选择夜晚", "zht": "選擇夜晚", "bg": "Изберете нощта", "pl": "Wybór nocy", "ro": "Alegeți noaptea"},
    "mnElijaNocheX": {"es": "Cada día lleva la Luna que habrá esa noche. El punto señala una lluvia de estrellas o un eclipse.", "en": "Each day shows that night’s Moon. The dot marks a meteor shower or an eclipse.", "fr": "Chaque jour porte la Lune de cette nuit-là. Le point signale des étoiles filantes ou une éclipse.", "de": "Jeder Tag zeigt den Mond dieser Nacht. Der Punkt steht für Sternschnuppen oder eine Finsternis.", "it": "Ogni giorno mostra la Luna di quella notte. Il punto segnala stelle cadenti o un’eclissi.", "nl": "Elke dag toont de maan van die nacht. De stip staat voor een meteorenzwerm of een verduistering.", "zh": "每天都标出当晚的月相。圆点表示流星雨或日月食。", "zht": "每天都標出當晚的月相。圓點表示流星雨或日月食。", "bg": "Всеки ден показва Луната през съответната нощ. Точката отбелязва метеорен поток или затъмнение.", "pl": "Przy każdym dniu widać Księżyc tej nocy. Kropka oznacza rój meteorów albo zaćmienie.", "ro": "Fiecare zi arată Luna din noaptea respectivă. Punctul marchează o ploaie de meteori sau o eclipsă."},
    "mnVerNoche": {"es": "Ver esa noche", "en": "See that night", "fr": "Voir cette nuit-là", "de": "Diese Nacht ansehen", "it": "Vedere quella notte", "nl": "Die nacht bekijken", "zh": "查看那一晚", "zht": "查看那一晚", "bg": "Вижте избраната нощ", "pl": "Zobacz tę noc", "ro": "Vedeți noaptea respectivă"},
    "mnVerEstaNoche": {"es": "Ver esta noche", "en": "See tonight", "fr": "Voir cette nuit", "de": "Heutige Nacht ansehen", "it": "Vedere stanotte", "nl": "Vannacht bekijken", "zh": "查看今晚", "zht": "查看今晚", "bg": "Вижте тази нощ", "pl": "Zobacz dzisiejszą noc", "ro": "Vedeți noaptea asta"},
    "mnVisX": {"es": "Lo oscura que será la noche en el Teide y las nubes que se esperan arriba.", "en": "How dark the night will be on Teide and the cloud expected up there.", "fr": "À quel point la nuit sera noire au Teide, et les nuages attendus là-haut.", "de": "Wie dunkel die Nacht am Teide wird und welche Wolken dort oben erwartet werden.", "it": "Quanto sarà buia la notte sul Teide e le nuvole previste lassù.", "nl": "Hoe donker de nacht op de Teide wordt en hoeveel bewolking daar wordt verwacht.", "zh": "泰德峰当晚有多黑，山上预计有多少云。", "zht": "泰德峰當晚有多黑，山上預計有多少雲。", "bg": "Колко тъмна ще е нощта на Тейде и какви облаци се очакват горе.", "pl": "Jak ciemna będzie noc na Teide i jakie chmury są spodziewane na górze.", "ro": "Cât de întunecată va fi noaptea pe Teide și ce nori sunt așteptați acolo sus."},
    "mnComoIndice": {"es": "Cómo se calcula", "en": "How it’s calculated", "fr": "Mode de calcul", "de": "So wird er berechnet", "it": "Come si calcola", "nl": "Hoe het wordt berekend", "zh": "计算方法", "zht": "計算方法", "bg": "Как се изчислява", "pl": "Jak to jest liczone", "ro": "Cum se calculează"},
    "mnArriba": {"es": "Arriba, en el Teide", "en": "Up on Teide", "fr": "Là-haut, au Teide", "de": "Oben auf dem Teide", "it": "Lassù, sul Teide", "nl": "Boven, op de Teide", "zh": "泰德峰山上", "zht": "泰德峰山上", "bg": "Горе, на Тейде", "pl": "Na górze, na Teide", "ro": "Sus, pe Teide"},
    "mnFrio": {"es": "Lo más frío: {t}", "en": "Coldest: {t}", "fr": "Au plus froid : {t}", "de": "Am kältesten: {t}", "it": "Minima: {t}", "nl": "Koudst: {t}", "zh": "最低气温：{t}", "zht": "最低氣溫：{t}", "bg": "Най-студено: {t}", "pl": "Najzimniej: {t}", "ro": "Cel mai rece: {t}"},
    "mnALas": {"es": "A las {h}", "en": "At {h}", "fr": "À {h}", "de": "Um {h} Uhr", "it": "Alle {h}", "nl": "Om {h}", "zh": "时间：{h}", "zht": "時間：{h}", "bg": "В {h}", "pl": "O {h}", "ro": "La ora {h}"},
    "mnMirarlo": {"es": "Para mirarlo ahora", "en": "To check it now", "fr": "Pour le voir maintenant", "de": "Jetzt nachsehen", "it": "Per guardarlo adesso", "nl": "Om nu te kijken", "zh": "现在就看", "zht": "現在就看", "bg": "За да погледнете сега", "pl": "Podgląd na teraz", "ro": "Pentru a verifica acum"},
    "mnCompartirNoche": {"es": "Compartir la noche", "en": "Share the night", "fr": "Partager la nuit", "de": "Nacht teilen", "it": "Condividere la notte", "nl": "De nacht delen", "zh": "分享这一晚", "zht": "分享這一晚", "bg": "Споделете нощта", "pl": "Udostępnij tę noc", "ro": "Distribuiți noaptea"},
    "mnSolX": {"es": "Cuándo oscurece del todo, qué rato queda sin Luna y cuándo vuelve la luz.", "en": "When it gets fully dark, how long it stays moonless and when the light returns.", "fr": "Quand il fait vraiment nuit, combien de temps sans Lune et quand la lumière revient.", "de": "Wann es ganz dunkel wird, wie lange es ohne Mond bleibt und wann es wieder hell wird.", "it": "Quando fa buio del tutto, per quanto tempo non c’è Luna e quando torna la luce.", "nl": "Wanneer het helemaal donker wordt, hoelang het zonder maan blijft en wanneer het licht terugkomt.", "zh": "什么时候完全天黑、有多长时间没有月亮、什么时候天亮。", "zht": "什麼時候完全天黑、有多長時間沒有月亮、什麼時候天亮。", "bg": "Кога се стъмва напълно, колко време няма Луна и кога се връща светлината.", "pl": "Kiedy robi się zupełnie ciemno, jak długo nie ma Księżyca i kiedy wraca światło.", "ro": "Când se întunecă de tot, cât timp nu e Lună și când revine lumina."},
    "mnDonde": {"es": "Dónde observar", "en": "Where to stargaze", "fr": "Où observer", "de": "Wo man beobachtet", "it": "Dove osservare", "nl": "Waar u kunt kijken", "zh": "观星地点", "zht": "觀星地點", "bg": "Къде да наблюдавате", "pl": "Gdzie obserwować", "ro": "Unde să observați"},
    "mnZonaCumbre": {"es": "Zona de cumbre", "en": "High mountain area", "fr": "Zone de haute montagne", "de": "Hochgebirge", "it": "Zona di alta montagna", "nl": "Hooggebergte", "zh": "高山区", "zht": "高山區", "bg": "Високопланинска зона", "pl": "Rejon szczytów", "ro": "Zonă montană înaltă"},
    "mnElegido": {"es": "Elegido", "en": "Chosen", "fr": "Choisi", "de": "Ausgewählt", "it": "Scelto", "nl": "Gekozen", "zh": "已选", "zht": "已選", "bg": "Избрано", "pl": "Wybrane", "ro": "Ales"},
    "mnPorElegir": {"es": "Lugar por elegir", "en": "Place not chosen yet", "fr": "Lieu à choisir", "de": "Ort noch offen", "it": "Luogo da scegliere", "nl": "Plek nog te kiezen", "zh": "地点待选", "zht": "地點待選", "bg": "Мястото не е избрано", "pl": "Miejsce do wyboru", "ro": "Loc de ales"},
    "mnDondeX": {"es": "Compruebe el acceso, las condiciones y las restricciones del lugar antes de salir.", "en": "Check the place’s access, conditions and restrictions before you set off.", "fr": "Vérifiez l’accès, les conditions et les restrictions du lieu avant de partir.", "de": "Prüfen Sie vor der Abfahrt Zufahrt, Bedingungen und Einschränkungen des Ortes.", "it": "Controlli l’accesso, le condizioni e le restrizioni del luogo prima di partire.", "nl": "Controleer de toegang, de omstandigheden en de beperkingen van de plek voordat u vertrekt.", "zh": "出发前，请确认该地点的通行情况、条件和限制。", "zht": "出發前，請確認該地點的通行情況、條件和限制。", "bg": "Преди да тръгнете, проверете достъпа, условията и ограниченията на мястото.", "pl": "Przed wyjazdem warto sprawdzić dojazd, warunki i ograniczenia w danym miejscu.", "ro": "Verificați accesul, condițiile și restricțiile locului înainte de plecare."},
    "mnVerMiradores": {"es": "Ver miradores", "en": "See viewpoints", "fr": "Voir les belvédères", "de": "Aussichtspunkte ansehen", "it": "Vedere i belvedere", "nl": "Uitkijkpunten bekijken", "zh": "查看观景台", "zht": "查看觀景台", "bg": "Вижте панорамните места", "pl": "Zobacz punkty widokowe", "ro": "Vedeți punctele de belvedere"},
    "mnVerMiradoresX": {"es": "Elegir en el mapa", "en": "Choose on the map", "fr": "Choisir sur la carte", "de": "Auf der Karte wählen", "it": "Scegliere sulla mappa", "nl": "Op de kaart kiezen", "zh": "在地图上选择", "zht": "在地圖上選擇", "bg": "Избор на картата", "pl": "Wybór na mapie", "ro": "Alegeți pe hartă"},
    "mnPrevision": {"es": "Previsión nocturna", "en": "Night forecast", "fr": "Prévision de la nuit", "de": "Nachtvorhersage", "it": "Previsione notturna", "nl": "Verwachting voor de nacht", "zh": "夜间预报", "zht": "夜間預報", "bg": "Прогноза за нощта", "pl": "Prognoza na noc", "ro": "Prognoza nopții"},
    "mnPrevisionX": {"es": "Comprobar las nubes", "en": "Check the clouds", "fr": "Vérifier les nuages", "de": "Wolken prüfen", "it": "Controllare le nuvole", "nl": "Bewolking controleren", "zh": "查看云量", "zht": "查看雲量", "bg": "Проверка на облаците", "pl": "Sprawdzenie chmur", "ro": "Verificați norii"},
    "mnPrevisionS": {"es": "Lugares, normas y nubes", "en": "Places, rules and clouds", "fr": "Lieux, règles et nuages", "de": "Orte, Regeln und Wolken", "it": "Luoghi, regole e nuvole", "nl": "Plekken, regels en bewolking", "zh": "地点、规定与云量", "zht": "地點、規定與雲量", "bg": "Места, правила и облаци", "pl": "Miejsca, zasady i chmury", "ro": "Locuri, reguli și nori"},
    "mnAcceso": {"es": "Acceso nocturno", "en": "Night access", "fr": "Accès de nuit", "de": "Zugang bei Nacht", "it": "Accesso notturno", "nl": "Toegang ’s nachts", "zh": "夜间通行", "zht": "夜間通行", "bg": "Нощен достъп", "pl": "Dostęp nocą", "ro": "Acces pe timp de noapte"},
    "mnAccesoX": {"es": "Normas, carreteras y cierres", "en": "Rules, roads and closures", "fr": "Règles, routes et fermetures", "de": "Regeln, Straßen und Sperrungen", "it": "Regole, strade e chiusure", "nl": "Regels, wegen en afsluitingen", "zh": "规定、道路与封闭", "zht": "規定、道路與封閉", "bg": "Правила, пътища и затваряния", "pl": "Zasady, drogi i zamknięcia", "ro": "Reguli, drumuri și închideri"},
    "mnVerFichaS": {"es": "Su ficha en el mapa", "en": "Its page on the map", "fr": "Sa fiche sur la carte", "de": "Infos auf der Karte", "it": "La sua scheda sulla mappa", "nl": "De informatie op de kaart", "zh": "地图上的详情", "zht": "地圖上的詳情", "bg": "Подробности на картата", "pl": "Szczegóły na mapie", "ro": "Fișa lui pe hartă"},
    "mnQuitarPunto": {"es": "Quitar este punto", "en": "Remove this spot", "fr": "Retirer ce point", "de": "Diesen Ort entfernen", "it": "Togliere questo punto", "nl": "Deze plek verwijderen", "zh": "取消这个地点", "zht": "取消這個地點", "bg": "Премахване на това място", "pl": "Usuń to miejsce", "ro": "Eliminați acest loc"},
    "mnParaPreparar": {"es": "Para preparar la noche", "en": "To prepare for the night", "fr": "Pour préparer la nuit", "de": "Zur Vorbereitung der Nacht", "it": "Per preparare la notte", "nl": "Om de nacht voor te bereiden", "zh": "夜晚前的准备", "zht": "夜晚前的準備", "bg": "За подготовка на нощта", "pl": "Przygotowanie do nocy", "ro": "Pentru pregătirea nopții"},
    "mnConsejosS": {"es": "Qué llevar y cómo mirar", "en": "What to bring and how to look", "fr": "Quoi emporter et comment regarder", "de": "Was Sie mitnehmen und wie Sie schauen", "it": "Cosa portare e come guardare", "nl": "Wat u meeneemt en hoe u kijkt", "zh": "带什么、怎么看", "zht": "帶什麼、怎麼看", "bg": "Какво да вземете и как да гледате", "pl": "Co zabrać i jak patrzeć", "ro": "Ce să luați și cum să priviți"},
    "mnFuentesS": {"es": "Instituciones, datos y créditos", "en": "Institutions, data and credits", "fr": "Institutions, données et crédits", "de": "Institutionen, Daten und Quellenangaben", "it": "Istituzioni, dati e crediti", "nl": "Instellingen, gegevens en bronvermelding", "zh": "机构、数据与致谢", "zht": "機構、資料與致謝", "bg": "Институции, данни и източници", "pl": "Instytucje, dane i źródła", "ro": "Instituții, date și credite"},
    "mnElegirMirador": {"es": "Elegir mirador", "en": "Choose a viewpoint", "fr": "Choisir un belvédère", "de": "Aussichtspunkt wählen", "it": "Scegliere un belvedere", "nl": "Uitkijkpunt kiezen", "zh": "选择观景台", "zht": "選擇觀景台", "bg": "Изберете място", "pl": "Wybierz punkt widokowy", "ro": "Alegeți punctul de belvedere"},
    "mnCambiarMirador": {"es": "Cambiar de mirador", "en": "Change viewpoint", "fr": "Changer de belvédère", "de": "Aussichtspunkt ändern", "it": "Cambiare belvedere", "nl": "Ander uitkijkpunt kiezen", "zh": "更换观景台", "zht": "更換觀景台", "bg": "Сменете мястото", "pl": "Zmień punkt widokowy", "ro": "Schimbați punctul de belvedere"},
    "mnToqueMirador": {"es": "Toque uno para ver cómo es", "en": "Tap one to see what it’s like", "fr": "Touchez-en un pour voir comment il est", "de": "Tippen Sie auf einen, um mehr zu sehen", "it": "Ne tocchi uno per vedere com’è", "nl": "Tik op een punt om te zien hoe het is", "zh": "点按一个，看看是什么样", "zht": "點按一個，看看是什麼樣", "bg": "Докоснете едно, за да видите какво е", "pl": "Po dotknięciu widać szczegóły", "ro": "Atingeți unul ca să vedeți cum este"},
    "mnElijaMirador": {"es": "Elija un mirador", "en": "Choose a viewpoint", "fr": "Choisissez un belvédère", "de": "Wählen Sie einen Aussichtspunkt", "it": "Scelga un belvedere", "nl": "Kies een uitkijkpunt", "zh": "选择一个观景台", "zht": "選擇一個觀景台", "bg": "Изберете място за наблюдение", "pl": "Wybór punktu widokowego", "ro": "Alegeți un punct de belvedere"},
    "mnDesdeAqui": {"es": "Observar desde aquí", "en": "Stargaze from here", "fr": "Observer d’ici", "de": "Von hier aus beobachten", "it": "Osservare da qui", "nl": "Vanaf hier kijken", "zh": "从这里观测", "zht": "從這裡觀測", "bg": "Наблюдение оттук", "pl": "Obserwacja stąd", "ro": "Observați de aici"},
    "mnNormasX": {"es": "De noche el Parque Nacional tiene sus normas. Mire también los avisos y las carreteras de hoy.", "en": "At night the National Park has its own rules. Check today’s alerts and roads too.", "fr": "La nuit, le parc national a ses règles. Regardez aussi les alertes et les routes du jour.", "de": "Nachts gelten im Nationalpark eigene Regeln. Sehen Sie auch nach den heutigen Warnungen und Straßen.", "it": "Di notte il Parco nazionale ha le sue regole. Guardi anche le allerte e le strade di oggi.", "nl": "’s Nachts gelden in het nationaal park eigen regels. Bekijk ook de waarschuwingen en de wegen van vandaag.", "zh": "夜间国家公园有专门的规定。也请查看今天的预警和道路情况。", "zht": "夜間國家公園有專門的規定。也請查看今天的警報和道路情況。", "bg": "Нощем в Националния парк важат отделни правила. Вижте и днешните предупреждения и пътищата.", "pl": "Nocą w Parku Narodowym obowiązują osobne zasady. Warto też sprawdzić dzisiejsze ostrzeżenia i drogi.", "ro": "Noaptea, Parcul Național are regulile lui. Verificați și alertele și drumurile de azi."},
    "mnHayAvisos": {"es": "{n} aviso en vigor|{n} avisos en vigor", "en": "{n} alert in force|{n} alerts in force", "fr": "{n} alerte en vigueur|{n} alertes en vigueur", "de": "{n} gültige Warnung|{n} gültige Warnungen", "it": "{n} allerta in vigore|{n} allerte in vigore", "nl": "{n} waarschuwing van kracht|{n} waarschuwingen van kracht", "zh": "{n}条生效中的预警", "zht": "{n}則生效中的警報", "bg": "{n} действащо предупреждение|{n} действащи предупреждения", "pl": "{n} obowiązujące ostrzeżenie|{n} obowiązujące ostrzeżenia|{n} obowiązujących ostrzeżeń", "ro": "{n} alertă în vigoare|{n} alerte în vigoare|{n} de alerte în vigoare"},
    "mnSinAvisos": {"es": "Ninguno en vigor ahora", "en": "None in force now", "fr": "Aucune en vigueur pour l’instant", "de": "Derzeit keine gültig", "it": "Nessuna in vigore adesso", "nl": "Nu geen van kracht", "zh": "目前没有生效的预警", "zht": "目前沒有生效的警報", "bg": "В момента няма действащи", "pl": "Teraz żadne nie obowiązuje", "ro": "Niciuna în vigoare acum"},
    "mnCarreterasS": {"es": "Los cortes que conocemos", "en": "The closures we know about", "fr": "Les fermetures que nous connaissons", "de": "Die uns bekannten Sperrungen", "it": "Le chiusure che conosciamo", "nl": "De afsluitingen die we kennen", "zh": "我们已知的封路信息", "zht": "我們已知的封路資訊", "bg": "Затварянията, за които знаем", "pl": "Znane nam zamknięcia", "ro": "Închiderile pe care le cunoaștem"},
    "mnGuiaX": {"es": "Siga la explicación a su ritmo; en cada parada puede abrir la carta y moverla con el dedo.", "en": "Follow along at your own pace; at each stop you can open the chart and move it with your finger.", "fr": "Suivez les explications à votre rythme ; à chaque étape, vous pouvez ouvrir la carte et la déplacer du doigt.", "de": "Folgen Sie der Erklärung in Ihrem Tempo; an jeder Station können Sie die Karte öffnen und mit dem Finger bewegen.", "it": "Segua la spiegazione al Suo ritmo; a ogni tappa può aprire la carta e muoverla con il dito.", "nl": "Volg de uitleg in uw eigen tempo; bij elke halte kunt u de kaart openen en met uw vinger bewegen.", "zh": "按自己的节奏听讲解；每一站都可以打开星图，用手指移动。", "zht": "依自己的節奏聽講解；每一站都可以打開星圖，用手指移動。", "bg": "Следвайте обяснението със свое темпо; на всяка спирка можете да отворите картата и да я движите с пръст.", "pl": "Objaśnienia we własnym tempie; na każdym przystanku można otworzyć mapę i przesuwać ją palcem.", "ro": "Urmați explicația în ritmul dumneavoastră; la fiecare oprire puteți deschide harta și o puteți mișca cu degetul."},
    "mnDesdeLas": {"es": "Desde las {h}", "en": "From {h}", "fr": "À partir de {h}", "de": "Ab {h} Uhr", "it": "Dalle {h}", "nl": "Vanaf {h}", "zh": "{h}起", "zht": "{h}起", "bg": "От {h}", "pl": "Od {h}", "ro": "De la ora {h}"},
    "mnGuiaNota": {"es": "Son las que están arriba a esa hora, de la más fácil de ver a la más difícil. Se calculan en el móvil.", "en": "These are the ones up at that time, from the easiest to see to the hardest. They’re calculated on your phone.", "fr": "Ce sont celles qui sont levées à cette heure-là, de la plus facile à voir à la plus difficile. Elles sont calculées sur le téléphone.", "de": "Das sind die, die zu dieser Zeit am Himmel stehen, von der am leichtesten bis zur am schwersten sichtbaren. Berechnet werden sie auf dem Handy.", "it": "Sono quelle in cielo a quell’ora, dalla più facile da vedere alla più difficile. Si calcolano sul telefono.", "nl": "Dit zijn de haltes die dan aan de hemel staan, van de makkelijkste tot de moeilijkste om te zien. Ze worden op uw telefoon berekend.", "zh": "这些是那个时间在天上的目标，从最容易看到的到最难的。由手机计算。", "zht": "這些是那個時間在天上的目標，從最容易看到的到最難的。由手機計算。", "bg": "Това са тези, които са на небето в този час, от най-лесната за виждане до най-трудната. Изчисляват се в телефона.", "pl": "To przystanki, które o tej porze są na niebie, od najłatwiejszego do zobaczenia po najtrudniejszy. Liczone w telefonie.", "ro": "Sunt cele aflate pe cer la ora aceea, de la cea mai ușor de văzut la cea mai greu de văzut. Se calculează pe telefon."},
    "mnTodoElCielo": {"es": "Todo el cielo, con las paradas numeradas", "en": "The whole sky, with the stops numbered", "fr": "Tout le ciel, avec les étapes numérotées", "de": "Der ganze Himmel mit nummerierten Stationen", "it": "Tutto il cielo, con le tappe numerate", "nl": "De hele hemel, met genummerde haltes", "zh": "整个天空，标有各站编号", "zht": "整個天空，標有各站編號", "bg": "Цялото небе с номерирани спирки", "pl": "Całe niebo z ponumerowanymi przystankami", "ro": "Tot cerul, cu opririle numerotate"},
    "mnEscuchar": {"es": "Escuchar indicaciones", "en": "Listen to the guide", "fr": "Écouter les indications", "de": "Hinweise anhören", "it": "Ascoltare le indicazioni", "nl": "Aanwijzingen beluisteren", "zh": "收听讲解", "zht": "收聽講解", "bg": "Чуйте указанията", "pl": "Słuchaj wskazówek", "ro": "Ascultați indicațiile"},
    "mnEscucharX": {"es": "En voz alta, parada a parada", "en": "Read aloud, stop by stop", "fr": "À voix haute, étape par étape", "de": "Laut vorgelesen, Station für Station", "it": "Ad alta voce, tappa per tappa", "nl": "Hardop, halte voor halte", "zh": "逐站朗读", "zht": "逐站朗讀", "bg": "На глас, спирка по спирка", "pl": "Na głos, przystanek po przystanku", "ro": "Cu voce tare, oprire cu oprire"},
    "mnSinVoz": {"es": "Falta una voz en este móvil", "en": "This phone has no voice for it", "fr": "Il manque une voix sur ce téléphone", "de": "Auf diesem Handy fehlt eine Stimme", "it": "Manca una voce su questo telefono", "nl": "Er ontbreekt een stem op deze telefoon", "zh": "这部手机缺少语音", "zht": "這部手機缺少語音", "bg": "На този телефон липсва глас", "pl": "Na tym telefonie brakuje głosu", "ro": "Lipsește o voce pe acest telefon"},
    "mnPreparar": {"es": "Preparar la brújula", "en": "Get the compass ready", "fr": "Préparer la boussole", "de": "Kompass vorbereiten", "it": "Preparare la bussola", "nl": "Kompas voorbereiden", "zh": "准备指南针", "zht": "準備指南針", "bg": "Подготовка на компаса", "pl": "Przygotuj kompas", "ro": "Pregătiți busola"},
    "mnPrepararX": {"es": "Comprobarla con un astro", "en": "Check it against the sky", "fr": "La vérifier avec un astre", "de": "Mit einem Gestirn prüfen", "it": "Verificarla con un astro", "nl": "Controleren met een hemellichaam", "zh": "用一颗天体校验", "zht": "用一顆天體校驗", "bg": "Проверка с небесно тяло", "pl": "Sprawdzenie według nieba", "ro": "Verificați-o cu un astru"},
    "mnEmpezar": {"es": "Empezar la guía", "en": "Start the guide", "fr": "Commencer le guide", "de": "Führung starten", "it": "Iniziare la guida", "nl": "Rondleiding starten", "zh": "开始导览", "zht": "開始導覽", "bg": "Започнете обиколката", "pl": "Rozpocznij przewodnik", "ro": "Începeți ghidul"},
    "mnSiguiente": {"es": "Siguiente objetivo", "en": "Next target", "fr": "Objectif suivant", "de": "Nächstes Ziel", "it": "Prossimo obiettivo", "nl": "Volgend doel", "zh": "下一个目标", "zht": "下一個目標", "bg": "Следваща цел", "pl": "Następny cel", "ro": "Următorul obiectiv"},
    "mnAnterior": {"es": "Objetivo anterior", "en": "Previous target", "fr": "Objectif précédent", "de": "Vorheriges Ziel", "it": "Obiettivo precedente", "nl": "Vorig doel", "zh": "上一个目标", "zht": "上一個目標", "bg": "Предишна цел", "pl": "Poprzedni cel", "ro": "Obiectivul anterior"},
    "mnTodas": {"es": "Todas las paradas", "en": "All stops", "fr": "Toutes les étapes", "de": "Alle Stationen", "it": "Tutte le tappe", "nl": "Alle haltes", "zh": "所有站点", "zht": "所有站點", "bg": "Всички спирки", "pl": "Wszystkie przystanki", "ro": "Toate opririle"},
    "mnTerminar": {"es": "Terminar la guía", "en": "End the guide", "fr": "Terminer le guide", "de": "Führung beenden", "it": "Terminare la guida", "nl": "Rondleiding beëindigen", "zh": "结束导览", "zht": "結束導覽", "bg": "Край на обиколката", "pl": "Zakończ przewodnik", "ro": "Încheiați ghidul"},
    "mnLlevameX": {"es": "Levante el móvil y siga la flecha", "en": "Hold up your phone and follow the arrow", "fr": "Levez le téléphone et suivez la flèche", "de": "Handy hochhalten und dem Pfeil folgen", "it": "Alzi il telefono e segua la freccia", "nl": "Houd uw telefoon omhoog en volg de pijl", "zh": "举起手机，跟随箭头", "zht": "舉起手機，跟隨箭頭", "bg": "Вдигнете телефона и следвайте стрелката", "pl": "Telefon w górę i za strzałką", "ro": "Ridicați telefonul și urmați săgeata"},
    "mnEnCarta": {"es": "Ver en la carta", "en": "See on the chart", "fr": "Voir sur la carte", "de": "Auf der Karte ansehen", "it": "Vedere sulla carta", "nl": "Op de kaart bekijken", "zh": "在星图上查看", "zht": "在星圖上查看", "bg": "Вижте на картата", "pl": "Zobacz na mapie nieba", "ro": "Vedeți pe hartă"},
    "mnEnCartaX": {"es": "Con lo que tiene alrededor", "en": "With what’s around it", "fr": "Avec ce qui l’entoure", "de": "Mit seiner Umgebung", "it": "Con ciò che ha intorno", "nl": "Met wat eromheen staat", "zh": "连同周围的天体", "zht": "連同周圍的天體", "bg": "С това, което е наоколо", "pl": "Z tym, co jest wokół", "ro": "Cu ce are în jur"},
    "mnSaberMas": {"es": "Saber más", "en": "Learn more", "fr": "En savoir plus", "de": "Mehr erfahren", "it": "Saperne di più", "nl": "Meer weten", "zh": "了解更多", "zht": "瞭解更多", "bg": "Научете повече", "pl": "Więcej informacji", "ro": "Aflați mai multe"},
    "mnSaberMasX": {"es": "Su ficha, con datos y fuentes", "en": "Its page, with facts and sources", "fr": "Sa fiche, avec données et sources", "de": "Steckbrief mit Daten und Quellen", "it": "La sua scheda, con dati e fonti", "nl": "De pagina, met gegevens en bronnen", "zh": "详情，附数据和来源", "zht": "詳情，附資料和來源", "bg": "Страницата му, с данни и източници", "pl": "Opis z danymi i źródłami", "ro": "Fișa lui, cu date și surse"},
    "mnApuntaX": {"es": "Levante el móvil y la app le dice qué tiene delante.", "en": "Hold up your phone and the app tells you what’s in front of you.", "fr": "Levez le téléphone et l’appli vous dit ce que vous avez devant vous.", "de": "Halten Sie das Handy hoch, und die App sagt Ihnen, was Sie vor sich haben.", "it": "Alzi il telefono e l’app Le dice cosa ha davanti.", "nl": "Houd uw telefoon omhoog en de app vertelt wat u voor zich ziet.", "zh": "举起手机，应用就会告诉您眼前是什么。", "zht": "舉起手機，應用程式就會告訴您眼前是什麼。", "bg": "Вдигнете телефона и приложението ви казва какво е пред вас.", "pl": "Wystarczy podnieść telefon, a aplikacja powie, co jest na wprost.", "ro": "Ridicați telefonul și aplicația vă spune ce aveți în față."},
    "mnEjemplo": {"es": "Así se ve: lo que queda en el círculo es lo que se nombra", "en": "How it looks: whatever is in the circle gets named", "fr": "Exemple : l’appli nomme ce qui est dans le cercle", "de": "So sieht es aus: Was im Kreis steht, wird benannt", "it": "Così si vede: ciò che sta nel cerchio viene nominato", "nl": "Zo ziet het eruit: wat in de cirkel staat, wordt benoemd", "zh": "效果如下：会说出圆圈里天体的名称", "zht": "效果如下：會說出圓圈裡天體的名稱", "bg": "Така изглежда: назовава се това, което е в кръга", "pl": "Tak to wygląda: nazwa dotyczy tego, co jest w kółku", "ro": "Așa arată: se numește ce rămâne în cerc"},
    "mnCamara": {"es": "Activar la cámara", "en": "Turn on the camera", "fr": "Activer la caméra", "de": "Kamera einschalten", "it": "Attivare la fotocamera", "nl": "Camera inschakelen", "zh": "打开相机", "zht": "打開相機", "bg": "Включете камерата", "pl": "Włącz aparat", "ro": "Activați camera"},
    "mnCamaraX": {"es": "Pide permiso para usarla", "en": "It asks for permission first", "fr": "Demande l’autorisation de l’utiliser", "de": "Fragt vorher um Erlaubnis", "it": "Chiede il permesso di usarla", "nl": "Vraagt eerst toestemming", "zh": "使用前会请求许可", "zht": "使用前會請求許可", "bg": "Иска разрешение за ползване", "pl": "Najpierw prosi o zgodę", "ro": "Cere permisiunea de a o folosi"},
    "mnCalibrar": {"es": "Calibrar la brújula", "en": "Calibrate the compass", "fr": "Étalonner la boussole", "de": "Kompass kalibrieren", "it": "Calibrare la bussola", "nl": "Kompas kalibreren", "zh": "校准指南针", "zht": "校準指南針", "bg": "Калибриране на компаса", "pl": "Kalibracja kompasu", "ro": "Calibrați busola"},
    "mnCalibrarX": {"es": "Con la Luna, un planeta o una estrella", "en": "With the Moon, a planet or a star", "fr": "Avec la Lune, une planète ou une étoile", "de": "Mit dem Mond, einem Planeten oder einem Stern", "it": "Con la Luna, un pianeta o una stella", "nl": "Met de maan, een planeet of een ster", "zh": "用月亮、行星或恒星", "zht": "用月亮、行星或恆星", "bg": "С Луната, планета или звезда", "pl": "Według Księżyca, planety lub gwiazdy", "ro": "Cu Luna, o planetă sau o stea"},
    "mnDedo": {"es": "Mover con el dedo", "en": "Move with your finger", "fr": "Déplacer du doigt", "de": "Mit dem Finger bewegen", "it": "Muovere con il dito", "nl": "Met uw vinger bewegen", "zh": "用手指移动", "zht": "用手指移動", "bg": "Движение с пръст", "pl": "Przesuwanie palcem", "ro": "Mișcați cu degetul"},
    "mnDedoX": {"es": "Sin cámara ni sensores", "en": "No camera or sensors", "fr": "Sans caméra ni capteurs", "de": "Ohne Kamera und Sensoren", "it": "Senza fotocamera né sensori", "nl": "Zonder camera of sensoren", "zh": "不用相机和传感器", "zht": "不用相機和感測器", "bg": "Без камера и сензори", "pl": "Bez aparatu i czujników", "ro": "Fără cameră și senzori"},
    "mnApuntar": {"es": "Apuntar ahora", "en": "Point now", "fr": "Pointer maintenant", "de": "Jetzt ausrichten", "it": "Puntare adesso", "nl": "Nu richten", "zh": "现在对准", "zht": "現在對準", "bg": "Насочете сега", "pl": "Wyceluj teraz", "ro": "Îndreptați acum"},
    "mnCartaX": {"es": "La carta enseña la hora que usted elija. Gire con el dedo, pellizque para acercar y toque un astro.", "en": "The chart shows the time you choose. Turn it with your finger, pinch to zoom and tap an object.", "fr": "La carte montre l’heure de votre choix. Tournez du doigt, pincez pour zoomer et touchez un astre.", "de": "Die Karte zeigt die Uhrzeit, die Sie wählen. Drehen Sie mit dem Finger, zoomen Sie mit zwei Fingern und tippen Sie auf ein Gestirn.", "it": "La carta mostra l’ora che sceglie Lei. Giri con il dito, pizzichi per ingrandire e tocchi un astro.", "nl": "De kaart toont het tijdstip dat u kiest. Draai met uw vinger, knijp om in te zoomen en tik op een hemellichaam.", "zh": "星图显示您选择的时间。用手指转动，双指缩放，点按天体。", "zht": "星圖顯示您選擇的時間。用手指轉動，雙指縮放，點按天體。", "bg": "Картата показва часа, който изберете. Завъртете с пръст, щипнете за приближаване и докоснете небесно тяло.", "pl": "Mapa pokazuje wybraną godzinę. Obraca się ją jednym palcem, przybliża dwoma, a dotknięcie obiektu go wskazuje.", "ro": "Harta arată ora pe care o alegeți. Rotiți cu degetul, apropiați cu două degete și atingeți un astru."},
    "mnSalirRojo": {"es": "Salir de luz roja", "en": "Leave red light", "fr": "Quitter la lumière rouge", "de": "Rotlicht ausschalten", "it": "Uscire dalla luce rossa", "nl": "Rood licht uitzetten", "zh": "关闭红光模式", "zht": "關閉紅光模式", "bg": "Изход от червената светлина", "pl": "Wyłącz czerwone światło", "ro": "Ieșiți din lumina roșie"},
    "mnSalirRojoX": {"es": "Recuperar los colores", "en": "Get the colours back", "fr": "Retrouver les couleurs", "de": "Farben zurückholen", "it": "Recuperare i colori", "nl": "Kleuren terughalen", "zh": "恢复颜色", "zht": "恢復顏色", "bg": "Връщане на цветовете", "pl": "Powrót kolorów", "ro": "Reveniți la culori"},
    "mnRojoX": {"es": "Para no deslumbrarse de noche", "en": "So the screen doesn’t dazzle you at night", "fr": "Pour ne pas être ébloui la nuit", "de": "Damit nachts nichts blendet", "it": "Per non abbagliarsi di notte", "nl": "Om ’s nachts niet verblind te raken", "zh": "夜里不刺眼", "zht": "夜裡不刺眼", "bg": "За да не ви заслепява нощем", "pl": "Żeby nie oślepiało w nocy", "ro": "Ca să nu vă orbească noaptea"},
    "mnBuscarT": {"es": "Buscar un astro", "en": "Find a sky object", "fr": "Chercher un astre", "de": "Himmelskörper suchen", "it": "Cercare un astro", "nl": "Hemellichaam zoeken", "zh": "搜索天体", "zht": "搜尋天體", "bg": "Търсене на небесно тяло", "pl": "Szukaj obiektu", "ro": "Căutați un astru"},
    "mnBuscarX": {"es": "Y situarlo en la carta", "en": "And place it on the chart", "fr": "Et le situer sur la carte", "de": "Und auf der Karte zeigen", "it": "E situarlo sulla carta", "nl": "En op de kaart tonen", "zh": "并在星图上定位", "zht": "並在星圖上定位", "bg": "И показване на картата", "pl": "I pokazanie na mapie", "ro": "Și situați-l pe hartă"},
    "mnBuscarCartaX": {"es": "Lo que elija se ve en la carta, a la hora que tenía.", "en": "Whatever you choose appears on the chart, at the time it was showing.", "fr": "Ce que vous choisissez apparaît sur la carte, à l’heure qu’elle affichait.", "de": "Was Sie wählen, erscheint auf der Karte, zur eingestellten Uhrzeit.", "it": "Ciò che sceglie compare sulla carta, all’ora già impostata.", "nl": "Wat u kiest, verschijnt op de kaart, op het ingestelde tijdstip.", "zh": "您选的天体会显示在星图上，时间保持不变。", "zht": "您選的天體會顯示在星圖上，時間保持不變。", "bg": "Избраното се показва на картата в зададения час.", "pl": "Wybrany obiekt pojawi się na mapie o ustawionej godzinie.", "ro": "Ce alegeți apare pe hartă, la ora setată."},
    "mnVolverAhora": {"es": "Volver al presente", "en": "Back to now", "fr": "Revenir au présent", "de": "Zurück zur aktuellen Zeit", "it": "Tornare al presente", "nl": "Terug naar nu", "zh": "回到现在", "zht": "回到現在", "bg": "Обратно към сега", "pl": "Powrót do teraz", "ro": "Înapoi la prezent"},
    "mnVolverAhoraX": {"es": "Hora de Canarias", "en": "Canary Islands time", "fr": "Heure des Canaries", "de": "Kanarische Zeit", "it": "Ora delle Canarie", "nl": "Canarische tijd", "zh": "加那利时间", "zht": "加那利時間", "bg": "Канарско време", "pl": "Czas kanaryjski", "ro": "Ora Insulelor Canare"},
    "mnPreparaCaptura": {"es": "Preparar captura", "en": "Prepare an image", "fr": "Préparer une image", "de": "Bild vorbereiten", "it": "Preparare un’immagine", "nl": "Afbeelding voorbereiden", "zh": "准备图片", "zht": "準備圖片", "bg": "Подготовка на изображение", "pl": "Przygotuj obraz", "ro": "Pregătiți o imagine"},
    "mnPararNoche": {"es": "Parar la noche", "en": "Pause the night", "fr": "Arrêter la nuit", "de": "Nacht anhalten", "it": "Fermare la notte", "nl": "Nacht stoppen", "zh": "暂停夜晚播放", "zht": "暫停夜晚播放", "bg": "Спиране на нощта", "pl": "Zatrzymaj noc", "ro": "Opriți noaptea"},
    "mnGuardarT": {"es": "Guardar la carta", "en": "Save the chart", "fr": "Enregistrer la carte", "de": "Karte speichern", "it": "Salvare la carta", "nl": "Kaart opslaan", "zh": "保存星图", "zht": "儲存星圖", "bg": "Запазване на картата", "pl": "Zapisz mapę", "ro": "Salvați harta"},
    "mnGuardarX": {"es": "Revise la imagen y decida si quiere incluir el lugar de observación.", "en": "Check the image and decide whether to include the observing place.", "fr": "Vérifiez l’image et décidez si vous voulez y mettre le lieu d’observation.", "de": "Prüfen Sie das Bild und entscheiden Sie, ob der Beobachtungsort darauf stehen soll.", "it": "Controlli l’immagine e decida se includere il luogo di osservazione.", "nl": "Controleer de afbeelding en beslis of u de waarnemingsplek wilt vermelden.", "zh": "请检查图片，并决定是否加上观测地点。", "zht": "請檢查圖片，並決定是否加上觀測地點。", "bg": "Прегледайте изображението и решете дали да включите мястото на наблюдение.", "pl": "Warto obejrzeć obraz i zdecydować, czy dodać miejsce obserwacji.", "ro": "Verificați imaginea și decideți dacă includeți locul de observare."},
    "mnVistaPrevia": {"es": "Vista previa de la imagen", "en": "Image preview", "fr": "Aperçu de l’image", "de": "Bildvorschau", "it": "Anteprima dell’immagine", "nl": "Voorbeeld van de afbeelding", "zh": "图片预览", "zht": "圖片預覽", "bg": "Преглед на изображението", "pl": "Podgląd obrazu", "ro": "Previzualizarea imaginii"},
    "mnFechaHora": {"es": "Fecha y hora", "en": "Date and time", "fr": "Date et heure", "de": "Datum und Uhrzeit", "it": "Data e ora", "nl": "Datum en tijd", "zh": "日期和时间", "zht": "日期和時間", "bg": "Дата и час", "pl": "Data i godzina", "ro": "Data și ora"},
    "mnIncluidas": {"es": "Incluidas", "en": "Included", "fr": "Incluses", "de": "Enthalten", "it": "Incluse", "nl": "Vermeld", "zh": "已包含", "zht": "已包含", "bg": "Включени", "pl": "Dodane", "ro": "Incluse"},
    "mnSinIncluir": {"es": "Sin incluir", "en": "Not included", "fr": "Non incluses", "de": "Nicht enthalten", "it": "Non incluse", "nl": "Niet vermeld", "zh": "不包含", "zht": "不包含", "bg": "Не са включени", "pl": "Niedodane", "ro": "Neincluse"},
    "mnLugarObs": {"es": "Lugar de observación", "en": "Observing place", "fr": "Lieu d’observation", "de": "Beobachtungsort", "it": "Luogo di osservazione", "nl": "Waarnemingsplek", "zh": "观测地点", "zht": "觀測地點", "bg": "Място на наблюдение", "pl": "Miejsce obserwacji", "ro": "Locul de observare"},
    "mnIncluido": {"es": "Incluido", "en": "Included", "fr": "Inclus", "de": "Enthalten", "it": "Incluso", "nl": "Vermeld", "zh": "已包含", "zht": "已包含", "bg": "Включено", "pl": "Dodane", "ro": "Inclus"},
    "mnOculto": {"es": "Oculto", "en": "Hidden", "fr": "Masqué", "de": "Verborgen", "it": "Nascosto", "nl": "Verborgen", "zh": "已隐藏", "zht": "已隱藏", "bg": "Скрито", "pl": "Ukryte", "ro": "Ascuns"},
    "mnVolverCarta": {"es": "Sin guardar nada", "en": "Without saving anything", "fr": "Sans rien enregistrer", "de": "Ohne etwas zu speichern", "it": "Senza salvare nulla", "nl": "Zonder iets op te slaan", "zh": "不保存任何内容", "zht": "不儲存任何內容", "bg": "Без да се запазва нищо", "pl": "Bez zapisywania", "ro": "Fără a salva nimic"},
    "mnNuncaUbicacion": {"es": "Su ubicación no va en la imagen: como mucho, el nombre del lugar que haya elegido.", "en": "Your location isn’t in the image: at most, the name of the place you’ve chosen.", "fr": "Votre position n’est pas sur l’image : tout au plus, le nom du lieu que vous avez choisi.", "de": "Ihr Standort steht nicht im Bild: höchstens der Name des Ortes, den Sie gewählt haben.", "it": "La Sua posizione non è nell’immagine: al massimo, il nome del luogo che ha scelto.", "nl": "Uw locatie staat niet op de afbeelding: hooguit de naam van de plek die u hebt gekozen.", "zh": "图片中没有您的位置：最多只有您所选地点的名称。", "zht": "圖片中沒有您的位置：最多只有您所選地點的名稱。", "bg": "Местоположението ви не е в изображението: най-много името на избраното място.", "pl": "Na obrazie nie ma lokalizacji: co najwyżej nazwa wybranego miejsca.", "ro": "Locația dumneavoastră nu apare în imagine: cel mult, numele locului ales."},
    "mnGuardarImg": {"es": "Guardar imagen", "en": "Save image", "fr": "Enregistrer l’image", "de": "Bild speichern", "it": "Salvare l’immagine", "nl": "Afbeelding opslaan", "zh": "保存图片", "zht": "儲存圖片", "bg": "Запазване на изображението", "pl": "Zapisz obraz", "ro": "Salvați imaginea"},
    "mnCatalogoX": {"es": "Busque un astro o explore por tipo. Se enseña el cielo de la noche que tenga elegida.", "en": "Search for an object or explore by type. You’ll see the sky for the night you’ve chosen.", "fr": "Cherchez un astre ou explorez par type. Le ciel affiché est celui de la nuit choisie.", "de": "Suchen Sie einen Himmelskörper oder stöbern Sie nach Art. Gezeigt wird der Himmel der gewählten Nacht.", "it": "Cerchi un astro o esplori per tipo. Si mostra il cielo della notte scelta.", "nl": "Zoek een hemellichaam of verken per soort. U ziet de hemel van de gekozen nacht.", "zh": "搜索天体，或按类型浏览。显示的是您所选夜晚的星空。", "zht": "搜尋天體，或依類型瀏覽。顯示的是您所選夜晚的星空。", "bg": "Потърсете небесно тяло или разгледайте по вид. Показва се небето за избраната нощ.", "pl": "Wyszukiwanie obiektu albo przeglądanie według rodzaju. Widać niebo wybranej nocy.", "ro": "Căutați un astru sau explorați după tip. Se arată cerul din noaptea aleasă."},
    "mnSistema": {"es": "El sistema solar", "en": "The solar system", "fr": "Le Système solaire", "de": "Das Sonnen\u00adsystem", "it": "Il sistema solare", "nl": "Het zonnestelsel", "zh": "太阳系", "zht": "太陽系", "bg": "Слънчевата система", "pl": "Układ Słoneczny", "ro": "Sistemul solar"},
    "mnLunaPlan": {"es": "Luna y planetas", "en": "Moon and planets", "fr": "Lune et planètes", "de": "Mond und Planeten", "it": "Luna e pianeti", "nl": "Maan en planeten", "zh": "月亮与行星", "zht": "月亮與行星", "bg": "Луна и планети", "pl": "Księżyc i planety", "ro": "Luna și planetele"},
    "mnLunaPlanX": {"es": "Fases y posiciones", "en": "Phases and positions", "fr": "Phases et positions", "de": "Phasen und Positionen", "it": "Fasi e posizioni", "nl": "Fasen en posities", "zh": "月相与位置", "zht": "月相與位置", "bg": "Фази и положения", "pl": "Fazy i położenie", "ro": "Faze și poziții"},
    "mnEstCon": {"es": "Estrellas y constelaciones", "en": "Stars and constellations", "fr": "Étoiles et constellations", "de": "Sterne und Sternbilder", "it": "Stelle e costellazioni", "nl": "Sterren en sterrenbeelden", "zh": "恒星与星座", "zht": "恆星與星座", "bg": "Звезди и съзвездия", "pl": "Gwiazdy i gwiazdozbiory", "ro": "Stele și constelații"},
    "mnEstConX": {"es": "Las 88 figuras, una a una", "en": "All 88 figures, one by one", "fr": "Les 88 figures, une par une", "de": "Alle 88 Figuren, eine nach der anderen", "it": "Le 88 figure, una a una", "nl": "Alle 88 figuren, één voor één", "zh": "88个星座，逐一介绍", "zht": "88個星座，逐一介紹", "bg": "Всичките 88 фигури, една по една", "pl": "Wszystkie 88 figur, jedna po drugiej", "ro": "Cele 88 de figuri, una câte una"},
    "mnLluviasX": {"es": "Calendario de actividad", "en": "Activity calendar", "fr": "Calendrier d’activité", "de": "Aktivitätskalender", "it": "Calendario di attività", "nl": "Kalender van de activiteit", "zh": "活动期日历", "zht": "活動期日曆", "bg": "Календар на активността", "pl": "Kalendarz aktywności", "ro": "Calendarul activității"},
    "mnPorTipo": {"es": "Explorar por tipo", "en": "Explore by type", "fr": "Explorer par type", "de": "Nach Art stöbern", "it": "Esplorare per tipo", "nl": "Verkennen per soort", "zh": "按类型浏览", "zht": "依類型瀏覽", "bg": "Разгледайте по вид", "pl": "Przeglądanie według rodzaju", "ro": "Explorați după tip"},
    "mnSatS": {"es": "La Estación Espacial y otros", "en": "The Space Station and others", "fr": "La Station spatiale et d’autres", "de": "Die Raumstation und andere", "it": "La Stazione spaziale e altri", "nl": "Het ruimtestation en andere", "zh": "空间站及其他", "zht": "太空站及其他", "bg": "Космическата станция и други", "pl": "Stacja kosmiczna i inne", "ro": "Stația Spațială și alții"},
    "mnMejoresS": {"es": "A simple vista, con prismáticos o telescopio", "en": "With the naked eye, binoculars or a telescope", "fr": "À l’œil nu, aux jumelles ou au télescope", "de": "Mit bloßem Auge, Fernglas oder Teleskop", "it": "A occhio nudo, con binocolo o telescopio", "nl": "Met het blote oog, een verrekijker of een telescoop", "zh": "肉眼、双筒或天文望远镜", "zht": "肉眼、雙筒或天文望遠鏡", "bg": "С просто око, бинокъл или телескоп", "pl": "Gołym okiem, przez lornetkę lub teleskop", "ro": "Cu ochiul liber, binoclu sau telescop"},
    "mnSituar": {"es": "Situar en la carta", "en": "Place on the chart", "fr": "Situer sur la carte", "de": "Auf der Karte zeigen", "it": "Situare sulla carta", "nl": "Op de kaart tonen", "zh": "在星图上定位", "zht": "在星圖上定位", "bg": "Вижте го на картата", "pl": "Pokaż na mapie nieba", "ro": "Situați pe hartă"},
    "mnRecorridoX": {"es": "De la salida a la puesta", "en": "From rising to setting", "fr": "Du lever au coucher", "de": "Vom Aufgang bis zum Untergang", "it": "Dal sorgere al tramonto", "nl": "Van opkomst tot ondergang", "zh": "从升起到落下", "zht": "從升起到落下", "bg": "От изгрева до залеза", "pl": "Od wschodu do zachodu", "ro": "De la răsărit la apus"},
    "mnLaLuna": {"es": "La Luna", "en": "The Moon", "fr": "La Lune", "de": "Der Mond", "it": "La Luna", "nl": "De maan", "zh": "月亮", "zht": "月亮", "bg": "Луната", "pl": "Księżyc", "ro": "Luna"},
    "mnLunaX": {"es": "Elija la noche: verá su fase y dónde estará, tal como se ve desde la isla.", "en": "Choose the night: you’ll see its phase and where it will be, as seen from the island.", "fr": "Choisissez la nuit : vous verrez sa phase et où elle sera, vue depuis l’île.", "de": "Wählen Sie die Nacht: Sie sehen die Phase und wo er steht, so wie er von der Insel aus erscheint.", "it": "Scelga la notte: vedrà la fase e dove sarà, così come si vede dall’isola.", "nl": "Kies de nacht: u ziet de fase en waar de maan staat, gezien vanaf het eiland.", "zh": "选择夜晚：您会看到从岛上所见的月相和位置。", "zht": "選擇夜晚：您會看到從島上所見的月相和位置。", "bg": "Изберете нощта: ще видите фазата и къде ще бъде, както се вижда от острова.", "pl": "Po wyborze nocy widać fazę i położenie Księżyca, tak jak z wyspy.", "ro": "Alegeți noaptea: veți vedea faza și unde va fi, așa cum se vede de pe insulă."},
    "mnNoches": {"es": "Noches de alrededor", "en": "Nearby nights", "fr": "Nuits voisines", "de": "Nächte davor und danach", "it": "Notti vicine", "nl": "Nachten ervoor en erna", "zh": "前后几晚", "zht": "前後幾晚", "bg": "Съседни нощи", "pl": "Sąsiednie noce", "ro": "Nopțile apropiate"},
    "mnSalidaPuesta": {"es": "Salida y puesta", "en": "Rising and setting", "fr": "Lever et coucher", "de": "Auf- und Untergang", "it": "Sorgere e tramonto", "nl": "Opkomst en ondergang", "zh": "升起与落下", "zht": "升起與落下", "bg": "Изгрев и залез", "pl": "Wschód i zachód", "ro": "Răsărit și apus"},
    "mnOtrosPuntos": {"es": "Desde otras zonas", "en": "From other areas", "fr": "Depuis d’autres zones", "de": "Von anderen Gegenden aus", "it": "Da altre zone", "nl": "Vanuit andere gebieden", "zh": "从其他地区看", "zht": "從其他地區看", "bg": "От други райони", "pl": "Z innych rejonów", "ro": "Din alte zone"},
    "mnOtrosPuntosX": {"es": "La hora en cada punto de la isla", "en": "The time in each part of the island", "fr": "L’heure à chaque point de l’île", "de": "Die Uhrzeit an jedem Ort der Insel", "it": "L’ora in ogni punto dell’isola", "nl": "Het tijdstip op elk punt van het eiland", "zh": "岛上各地的时间", "zht": "島上各地的時間", "bg": "Часът във всяка точка на острова", "pl": "Godzina w każdym miejscu wyspy", "ro": "Ora în fiecare punct al insulei"},
    "mnLeerLuna": {"es": "Leer sobre la Luna", "en": "Read about the Moon", "fr": "Lire sur la Lune", "de": "Über den Mond lesen", "it": "Leggere sulla Luna", "nl": "Over de maan lezen", "zh": "阅读月亮的介绍", "zht": "閱讀月亮的介紹", "bg": "Прочетете за Луната", "pl": "O Księżycu", "ro": "Citiți despre Lună"},
    "mnLeerLunaX": {"es": "Datos, curiosidades y artículo", "en": "Facts, curiosities and an article", "fr": "Données, curiosités et article", "de": "Daten, Wissenswertes und Artikel", "it": "Dati, curiosità e articolo", "nl": "Feiten, weetjes en een artikel", "zh": "数据、趣闻和文章", "zht": "資料、趣聞和文章", "bg": "Данни, любопитни факти и статия", "pl": "Dane, ciekawostki i artykuł", "ro": "Date, curiozități și articol"},
    "mnProximasFases": {"es": "Próximas fases", "en": "Next phases", "fr": "Prochaines phases", "de": "Nächste Phasen", "it": "Prossime fasi", "nl": "Volgende fasen", "zh": "接下来的月相", "zht": "接下來的月相", "bg": "Следващи фази", "pl": "Następne fazy", "ro": "Fazele următoare"},
    "mnSale": {"es": "Sale", "en": "Rises", "fr": "Se lève", "de": "Geht auf", "it": "Sorge", "nl": "Komt op", "zh": "升起", "zht": "升起", "bg": "Изгрява", "pl": "Wschodzi", "ro": "Răsare"},
    "mnSePone": {"es": "Se pone", "en": "Sets", "fr": "Se couche", "de": "Geht unter", "it": "Tramonta", "nl": "Gaat onder", "zh": "落下", "zht": "落下", "bg": "Залязва", "pl": "Zachodzi", "ro": "Apune"},
    "mnHorizonte": {"es": "Con el horizonte despejado. Una montaña delante la retrasa al salir y la esconde antes al ponerse.", "en": "With a clear horizon. A mountain in the way delays its rising and hides it sooner as it sets.", "fr": "Avec un horizon dégagé. Une montagne devant retarde son lever et la cache plus tôt à son coucher.", "de": "Bei freiem Horizont. Ein Berg davor verzögert den Aufgang und verdeckt ihn beim Untergang früher.", "it": "Con l’orizzonte libero. Una montagna davanti ne ritarda il sorgere e la nasconde prima al tramonto.", "nl": "Bij een vrije horizon. Een berg ervoor vertraagt de opkomst en verbergt de maan eerder bij de ondergang.", "zh": "以地平线无遮挡为准。前方有山时，升起会晚一些，落下会早一些。", "zht": "以地平線無遮擋為準。前方有山時，升起會晚一些，落下會早一些。", "bg": "При открит хоризонт. Планина отпред забавя изгрева ѝ и я скрива по-рано при залеза.", "pl": "Przy odsłoniętym horyzoncie. Góra z przodu opóźnia wschód i wcześniej zasłania Księżyc przy zachodzie.", "ro": "Cu orizontul liber. Un munte în față îi întârzie răsăritul și o ascunde mai devreme la apus."},
    "mnPlanetasX": {"es": "Del más brillante al menos, con sus mejores horas.", "en": "From brightest to faintest, with their best times.", "fr": "De la plus brillante à la moins brillante, avec leurs meilleures heures.", "de": "Vom hellsten bis zum schwächsten, mit den besten Zeiten.", "it": "Dal più luminoso al meno luminoso, con le ore migliori.", "nl": "Van helder naar zwak, met de beste tijden.", "zh": "从最亮到最暗，附最佳时间。", "zht": "從最亮到最暗，附最佳時間。", "bg": "От най-ярката към най-слабата, с най-добрите часове.", "pl": "Od najjaśniejszej do najsłabszej, z najlepszymi godzinami.", "ro": "De la cea mai strălucitoare la cea mai slabă, cu cele mai bune ore."},
    "mnNoSeVen": {"es": "No se ven esa noche: {l}.", "en": "Not visible that night: {l}.", "fr": "Invisibles cette nuit-là : {l}.", "de": "In dieser Nacht nicht zu sehen: {l}.", "it": "Non si vedono quella notte: {l}.", "nl": "Die nacht niet te zien: {l}.", "zh": "那晚看不到：{l}。", "zht": "那晚看不到：{l}。", "bg": "Не се виждат през тази нощ: {l}.", "pl": "Tej nocy nie widać: {l}.", "ro": "Nu se văd în acea noapte: {l}."},
    "mnSistemaS": {"es": "Visto desde arriba, en la fecha que quiera", "en": "Seen from above, on any date you like", "fr": "Vu d’en haut, à la date de votre choix", "de": "Von oben gesehen, an jedem gewünschten Datum", "it": "Visto dall’alto, nella data che vuole", "nl": "Van bovenaf gezien, op elke gewenste datum", "zh": "从上方俯视，日期可自选", "zht": "從上方俯視，日期可自選", "bg": "Гледана отгоре, на избрана от вас дата", "pl": "Widok z góry, w dowolnym dniu", "ro": "Văzut de sus, la data dorită"},
    "mnSistemaX": {"es": "Dónde está cada planeta hoy, y cómo se mueven. Toque uno para saber más.", "en": "Where each planet is today and how they move. Tap one to learn more.", "fr": "Où se trouve chaque planète aujourd’hui et comment elles bougent. Touchez-en une pour en savoir plus.", "de": "Wo jeder Planet heute steht und wie sie sich bewegen. Tippen Sie auf einen, um mehr zu erfahren.", "it": "Dove si trova oggi ogni pianeta e come si muovono. Ne tocchi uno per saperne di più.", "nl": "Waar elke planeet vandaag staat en hoe ze bewegen. Tik op een planeet voor meer informatie.", "zh": "每颗行星今天在哪里、怎样运动。点按一颗了解更多。", "zht": "每顆行星今天在哪裡、怎樣運動。點按一顆瞭解更多。", "bg": "Къде е всяка планета днес и как се движат. Докоснете някоя, за да научите повече.", "pl": "Gdzie jest dziś każda planeta i jak się poruszają. Po dotknięciu planety widać więcej.", "ro": "Unde se află azi fiecare planetă și cum se mișcă. Atingeți una ca să aflați mai multe."},
    "mnPlanCalS": {"es": "Cuándo se ven mejor", "en": "When they’re best seen", "fr": "Quand on les voit le mieux", "de": "Wann sie am besten zu sehen sind", "it": "Quando si vedono meglio", "nl": "Wanneer ze het best te zien zijn", "zh": "最佳观赏时期", "zht": "最佳觀賞時期", "bg": "Кога се виждат най-добре", "pl": "Kiedy widać je najlepiej", "ro": "Când se văd cel mai bine"},
    "mnConX": {"es": "Las 88 del cielo, con su figura. Toque una para ver sus estrellas y su historia.", "en": "All 88 in the sky, with their figures. Tap one to see its stars and its story.", "fr": "Les 88 du ciel, avec leur figure. Touchez-en une pour voir ses étoiles et son histoire.", "de": "Alle 88 Sternbilder des Himmels mit ihrer Figur. Tippen Sie auf eines, um seine Sterne und seine Geschichte zu sehen.", "it": "Le 88 del cielo, con la loro figura. Ne tocchi una per vedere le sue stelle e la sua storia.", "nl": "Alle 88 aan de hemel, met hun figuur. Tik op een sterrenbeeld voor de sterren en het verhaal.", "zh": "天上的88个星座及其图形。点按一个，查看它的恒星和故事。", "zht": "天上的88個星座及其圖形。點按一個，查看它的恆星和故事。", "bg": "Всичките 88 на небето, с фигурата им. Докоснете някое, за да видите звездите и историята му.", "pl": "Wszystkie 88 na niebie, z ich figurami. Po dotknięciu widać gwiazdy i historię.", "ro": "Cele 88 de pe cer, cu figura lor. Atingeți una ca să-i vedeți stelele și povestea."},
    "mnLas88": {"es": "Las 88", "en": "All 88", "fr": "Les 88", "de": "Alle 88", "it": "Tutte le 88", "nl": "Alle 88", "zh": "全部88个", "zht": "全部88個", "bg": "Всичките 88", "pl": "Wszystkie 88", "ro": "Toate cele 88"},
    "mnBajaHoy": {"es": "No sube esta noche", "en": "Not up tonight", "fr": "Ne monte pas cette nuit", "de": "Steht heute Nacht nicht hoch", "it": "Non sale stanotte", "nl": "Komt vannacht niet hoog", "zh": "今晚升不高", "zht": "今晚升不高", "bg": "Не се издига тази нощ", "pl": "Tej nocy się nie wznosi", "ro": "Nu urcă în noaptea asta"},
    "mnFiguraX": {"es": "Localice las estrellas principales y siga el dibujo de la figura.", "en": "Find the main stars and follow the shape of the figure.", "fr": "Repérez les étoiles principales et suivez le dessin de la figure.", "de": "Suchen Sie die Hauptsterne und folgen Sie der Zeichnung der Figur.", "it": "Individui le stelle principali e segua il disegno della figura.", "nl": "Zoek de belangrijkste sterren en volg de tekening van de figuur.", "zh": "找到主要恒星，再顺着连线看出图形。", "zht": "找到主要恆星，再順著連線看出圖形。", "bg": "Открийте главните звезди и проследете рисунъка на фигурата.", "pl": "Najpierw najjaśniejsze gwiazdy, potem linie figury.", "ro": "Găsiți stelele principale și urmați desenul figurii."},
    "mnNoAltaHoy": {"es": "La noche elegida no sube lo bastante", "en": "It doesn’t get high enough on the chosen night", "fr": "La nuit choisie, elle ne monte pas assez", "de": "In der gewählten Nacht steht es nicht hoch genug", "it": "Nella notte scelta non sale abbastanza", "nl": "In de gekozen nacht komt het niet hoog genoeg", "zh": "所选夜晚升得不够高", "zht": "所選夜晚升得不夠高", "bg": "През избраната нощ не се издига достатъчно", "pl": "Wybranej nocy nie wznosi się dość wysoko", "ro": "În noaptea aleasă nu urcă destul"},
    "mnEstrellasP": {"es": "Estrellas principales", "en": "Main stars", "fr": "Étoiles principales", "de": "Hauptsterne", "it": "Stelle principali", "nl": "Belangrijkste sterren", "zh": "主要恒星", "zht": "主要恆星", "bg": "Главни звезди", "pl": "Główne gwiazdy", "ro": "Stele principale"},
    "mnVerNombres": {"es": "Ver nombres", "en": "Show names", "fr": "Voir les noms", "de": "Namen anzeigen", "it": "Vedere i nomi", "nl": "Namen tonen", "zh": "显示名称", "zht": "顯示名稱", "bg": "Вижте имената", "pl": "Pokaż nazwy", "ro": "Vedeți numele"},
    "mnQuitarNombres": {"es": "Quitar los nombres", "en": "Hide names", "fr": "Masquer les noms", "de": "Namen ausblenden", "it": "Togliere i nomi", "nl": "Namen verbergen", "zh": "隐藏名称", "zht": "隱藏名稱", "bg": "Скриване на имената", "pl": "Ukryj nazwy", "ro": "Ascundeți numele"},
    "mnHistoria": {"es": "Historia de la figura", "en": "Story of the figure", "fr": "Histoire de la figure", "de": "Geschichte der Figur", "it": "Storia della figura", "nl": "Verhaal van de figuur", "zh": "星座的故事", "zht": "星座的故事", "bg": "История на фигурата", "pl": "Historia figury", "ro": "Povestea figurii"},
    "mnHistoriaX": {"es": "Para leer con calma", "en": "To read at leisure", "fr": "À lire tranquillement", "de": "Zum Lesen in Ruhe", "it": "Da leggere con calma", "nl": "Om rustig te lezen", "zh": "慢慢读", "zht": "慢慢讀", "bg": "За спокойно четене", "pl": "Do spokojnego czytania", "ro": "De citit pe îndelete"},
    "mnBuscarCielo": {"es": "Buscar en el cielo", "en": "Find it in the sky", "fr": "Chercher dans le ciel", "de": "Am Himmel suchen", "it": "Cercare in cielo", "nl": "Aan de hemel zoeken", "zh": "在天空中寻找", "zht": "在天空中尋找", "bg": "Търсене на небето", "pl": "Szukaj na niebie", "ro": "Căutați pe cer"},
    "mnBuscarCieloX": {"es": "Levantando el móvil", "en": "By holding up your phone", "fr": "En levant le téléphone", "de": "Mit hochgehaltenem Handy", "it": "Alzando il telefono", "nl": "Met uw telefoon omhoog", "zh": "举起手机", "zht": "舉起手機", "bg": "С вдигнат телефон", "pl": "Z podniesionym telefonem", "ro": "Ridicând telefonul"},
    "mnAbrirCarta": {"es": "Abrir carta celeste", "en": "Open the sky chart", "fr": "Ouvrir la carte du ciel", "de": "Himmelskarte öffnen", "it": "Aprire la carta celeste", "nl": "Hemelkaart openen", "zh": "打开星图", "zht": "打開星圖", "bg": "Отваряне на звездната карта", "pl": "Otwórz mapę nieba", "ro": "Deschideți harta cerului"},
    "mnMejoresX": {"es": "Lo que más luce esa noche, según con qué se mire.", "en": "What looks best that night, depending on what you look with.", "fr": "Ce qui est le plus beau cette nuit-là, selon l’instrument.", "de": "Was in dieser Nacht am schönsten ist, je nachdem, womit Sie schauen.", "it": "Ciò che rende di più quella notte, a seconda dello strumento.", "nl": "Wat die nacht het mooist is, afhankelijk van waarmee u kijkt.", "zh": "那晚最值得看的天体，按观测工具分类。", "zht": "那晚最值得看的天體，依觀測工具分類。", "bg": "Най-красивото през тази нощ според това с какво гледате.", "pl": "Co tej nocy wygląda najlepiej, zależnie od przyrządu.", "ro": "Ce arată cel mai bine în acea noapte, în funcție de instrument."},
    "mnViaOtra": {"es": "Su parte más tenue, la que sí se ve", "en": "Its fainter part, the one you can see", "fr": "Sa partie la plus pâle, celle qu’on voit", "de": "Ihr schwächerer Teil, der zu sehen ist", "it": "La sua parte più tenue, quella che si vede", "nl": "Het zwakkere deel, dat wel te zien is", "zh": "较暗淡、但能看到的部分", "zht": "較暗淡、但能看到的部分", "bg": "По-бледата му част, която се вижда", "pl": "Jej bledsza część, ta widoczna", "ro": "Partea ei mai slabă, cea care se vede"},
    "mnLejosLuces": {"es": "Lejos de las luces", "en": "Away from the lights", "fr": "Loin des lumières", "de": "Fern von Lichtern", "it": "Lontano dalle luci", "nl": "Ver van de lichten", "zh": "远离灯光", "zht": "遠離燈光", "bg": "Далеч от светлините", "pl": "Z dala od świateł", "ro": "Departe de lumini"},
    "mnEclCubre": {"es": "Desde Tenerife, la Luna tapa el {p} % del Sol", "en": "From Tenerife, the Moon covers {p}% of the Sun", "fr": "Depuis Tenerife, la Lune cache {p} % du Soleil", "de": "Von Teneriffa aus verdeckt der Mond {p} % der Sonne", "it": "Da Tenerife la Luna copre il {p}% del Sole", "nl": "Vanaf Tenerife bedekt de maan {p}% van de zon", "zh": "从特内里费看，月亮遮住太阳的{p}%", "zht": "從特內里費看，月亮遮住太陽的{p}%", "bg": "От Тенерифе Луната закрива {p} % от Слънцето", "pl": "Z Teneryfy Księżyc zasłania {p}% Słońca", "ro": "Din Tenerife, Luna acoperă {p} % din Soare"},
    "mnConAviso": {"es": "Con aviso puesto", "en": "Reminder set", "fr": "Rappel activé", "de": "Erinnerung gesetzt", "it": "Avviso attivo", "nl": "Herinnering ingesteld", "zh": "已设提醒", "zht": "已設提醒", "bg": "Зададено напомняне", "pl": "Z przypomnieniem", "ro": "Memento activ"},
    "mnCalendarioX": {"es": "Lluvias de estrellas, eclipses, planetas y Luna, con lo que se ve desde la isla.", "en": "Meteor showers, eclipses, planets and the Moon, with what can be seen from the island.", "fr": "Étoiles filantes, éclipses, planètes et Lune, avec ce qu’on voit depuis l’île.", "de": "Sternschnuppen, Finsternisse, Planeten und Mond, mit dem, was von der Insel aus zu sehen ist.", "it": "Stelle cadenti, eclissi, pianeti e Luna, con ciò che si vede dall’isola.", "nl": "Meteorenzwermen, verduisteringen, planeten en de maan, met wat vanaf het eiland te zien is.", "zh": "流星雨、日月食、行星和月亮，以及从岛上能看到的部分。", "zht": "流星雨、日月食、行星和月亮，以及從島上能看到的部分。", "bg": "Метеорни потоци, затъмнения, планети и Луна, с това, което се вижда от острова.", "pl": "Roje meteorów, zaćmienia, planety i Księżyc oraz to, co widać z wyspy.", "ro": "Ploi de meteori, eclipse, planete și Luna, cu ce se vede de pe insulă."},
    "mnYaPaso": {"es": "Eso ya ha pasado, o no está en las fechas calculadas.", "en": "That has already happened, or it’s outside the dates calculated.", "fr": "C’est déjà passé, ou hors des dates calculées.", "de": "Das ist schon vorbei oder liegt außerhalb der berechneten Daten.", "it": "È già passato, o non rientra nelle date calcolate.", "nl": "Dat is al voorbij, of het valt buiten de berekende data.", "zh": "这已经过去，或不在计算的日期范围内。", "zht": "這已經過去，或不在計算的日期範圍內。", "bg": "Това вече е минало или е извън изчислените дати.", "pl": "To już minęło albo wykracza poza obliczone daty.", "ro": "A trecut deja sau nu este în datele calculate."},
    "mnRecordarlo": {"es": "Recordarlo", "en": "Remind me", "fr": "Me le rappeler", "de": "Daran erinnern", "it": "Promemoria", "nl": "Herinneren", "zh": "提醒我", "zht": "提醒我", "bg": "Напомняне", "pl": "Przypomnienie", "ro": "Memento"},
    "mnRecordarloS": {"es": "En su calendario o en la app", "en": "In your calendar or in the app", "fr": "Dans votre calendrier ou dans l’appli", "de": "In Ihrem Kalender oder in der App", "it": "Nel Suo calendario o nell’app", "nl": "In uw agenda of in de app", "zh": "在您的日历或应用中", "zht": "在您的行事曆或應用程式中", "bg": "В календара ви или в приложението", "pl": "W kalendarzu albo w aplikacji", "ro": "În calendarul dumneavoastră sau în aplicație"},
    "mnEclDibujo": {"es": "Dibujo del eclipse, tal como se verá desde Tenerife, en cinco momentos", "en": "Drawing of the eclipse as it will look from Tenerife, at five moments", "fr": "Dessin de l’éclipse telle qu’on la verra depuis Tenerife, à cinq moments", "de": "Zeichnung der Finsternis, wie sie von Teneriffa aus aussehen wird, zu fünf Zeitpunkten", "it": "Disegno dell’eclissi come si vedrà da Tenerife, in cinque momenti", "nl": "Tekening van de verduistering zoals die vanaf Tenerife te zien is, op vijf momenten", "zh": "从特内里费所见日月食的五个阶段示意图", "zht": "從特內里費所見日月食的五個階段示意圖", "bg": "Рисунка на затъмнението, както ще се вижда от Тенерифе, в пет момента", "pl": "Rysunek zaćmienia, tak jak będzie widoczne z Teneryfy, w pięciu momentach", "ro": "Desenul eclipsei, așa cum se va vedea din Tenerife, în cinci momente"},
    "mnSolCamino": {"es": "En dorado, el camino del Sol ese día por el cielo de Tenerife. El más alto del año es el del solsticio de junio; el más bajo, el del de diciembre.", "en": "In gold, the Sun’s path across Tenerife’s sky that day. The highest of the year is at the June solstice; the lowest, at the December one.", "fr": "En doré, la course du Soleil dans le ciel de Tenerife ce jour-là. La plus haute de l’année est celle du solstice de juin ; la plus basse, celle du solstice de décembre.", "de": "In Gold die Bahn der Sonne an diesem Tag am Himmel über Teneriffa. Die höchste des Jahres ist die der Sonnenwende im Juni, die niedrigste die im Dezember.", "it": "In oro, il percorso del Sole quel giorno nel cielo di Tenerife. Il più alto dell’anno è quello del solstizio di giugno; il più basso, quello di dicembre.", "nl": "In goud de baan van de zon die dag aan de hemel boven Tenerife. De hoogste van het jaar is die van de zonnewende in juni, de laagste die in december.", "zh": "金色是当天太阳划过特内里费天空的路径。一年中最高的是夏至那天，最低的是冬至那天。", "zht": "金色是當天太陽劃過特內里費天空的路徑。一年中最高的是夏至那天，最低的是冬至那天。", "bg": "В златисто: пътят на Слънцето по небето на Тенерифе през този ден. Най-високият за годината е при лятното слънцестоене през юни, а най-ниският – при зимното през декември.", "pl": "Na złoto: droga Słońca po niebie Teneryfy tego dnia. Najwyższa w roku jest podczas przesilenia czerwcowego, a najniższa podczas grudniowego.", "ro": "Cu auriu, drumul Soarelui pe cerul din Tenerife în acea zi. Cel mai înalt din an este cel de la solstițiul din iunie, iar cel mai jos, cel de la solstițiul din decembrie."},
    "mnLuzDia": {"es": "Duración del día: {t}", "en": "Day length: {t}", "fr": "Durée du jour : {t}", "de": "Tageslänge: {t}", "it": "Durata del giorno: {t}", "nl": "Daglengte: {t}", "zh": "白昼时长：{t}", "zht": "白晝時長：{t}", "bg": "Продължителност на деня: {t}", "pl": "Długość dnia: {t}", "ro": "Durata zilei: {t}"},
    "mnLluviaX": {"es": "El máximo previsto y la posibilidad de verla son cosas distintas.", "en": "The predicted peak and the chance of seeing it are two different things.", "fr": "Le maximum prévu et la possibilité de les voir sont deux choses différentes.", "de": "Das vorhergesagte Maximum und die Chance, etwas zu sehen, sind zweierlei.", "it": "Il massimo previsto e la possibilità di vederle sono due cose diverse.", "nl": "Het voorspelde maximum en de kans om iets te zien zijn twee verschillende dingen.", "zh": "预测的极大期和能不能看到是两回事。", "zht": "預測的極大期和能不能看到是兩回事。", "bg": "Прогнозираният максимум и възможността да го видите са различни неща.", "pl": "Przewidywane maksimum i szansa na zobaczenie to dwie różne rzeczy.", "ro": "Maximul prevăzut și șansa de a o vedea sunt lucruri diferite."},
    "mnMaximoEl": {"es": "Máximo: {f}", "en": "Peak: {f}", "fr": "Maximum : {f}", "de": "Maximum: {f}", "it": "Massimo: {f}", "nl": "Maximum: {f}", "zh": "极大期：{f}", "zht": "極大期：{f}", "bg": "Максимум: {f}", "pl": "Maksimum: {f}", "ro": "Maxim: {f}"},
    "mnTrazos": {"es": "El cielo, la hora y el punto del que salen son los de verdad. Los trazos son un dibujo.", "en": "The sky, the time and the point they come from are real. The streaks are drawn.", "fr": "Le ciel, l’heure et le point d’où elles partent sont réels. Les traînées sont un dessin.", "de": "Himmel, Uhrzeit und Ausgangspunkt sind echt. Die Striche sind gezeichnet.", "it": "Il cielo, l’ora e il punto da cui partono sono quelli veri. Le scie sono un disegno.", "nl": "De hemel, het tijdstip en het punt waar ze vandaan komen zijn echt. De strepen zijn getekend.", "zh": "星空、时间和流星的发出点都是真实的。光痕是画上去的。", "zht": "星空、時間和流星的發出點都是真實的。光痕是畫上去的。", "bg": "Небето, часът и точката, от която излизат, са истински. Следите са рисунка.", "pl": "Niebo, godzina i punkt, z którego wychodzą, są prawdziwe. Smugi są rysunkiem.", "ro": "Cerul, ora și punctul din care pornesc sunt cele reale. Dârele sunt un desen."},
    "mnActividad": {"es": "Periodo de actividad", "en": "Activity period", "fr": "Période d’activité", "de": "Aktivitäts\u00adzeitraum", "it": "Periodo di attività", "nl": "Activiteits\u00adperiode", "zh": "活动期", "zht": "活動期", "bg": "Период на активност", "pl": "Okres aktywności", "ro": "Perioada de activitate"},
    "mnActividadX": {"es": "Fuera del máximo se ven muchos menos.", "en": "Away from the peak you see far fewer.", "fr": "En dehors du maximum, on en voit beaucoup moins.", "de": "Außerhalb des Maximums sind es viel weniger.", "it": "Fuori dal massimo se ne vedono molte meno.", "nl": "Buiten het maximum ziet u er veel minder.", "zh": "极大期之外会少很多。", "zht": "極大期之外會少很多。", "bg": "Извън максимума се виждат много по-малко.", "pl": "Poza maksimum widać ich znacznie mniej.", "ro": "În afara maximului se văd mult mai puțini."},
    "mnRadiante": {"es": "Radiante", "en": "Radiant", "fr": "Radiant", "de": "Radiant", "it": "Radiante", "nl": "Radiant", "zh": "辐射点", "zht": "輻射點", "bg": "Радиант", "pl": "Radiant", "ro": "Radiant"},
    "mnRadianteX": {"es": "Localizar en la carta", "en": "Find it on the chart", "fr": "Le repérer sur la carte", "de": "Auf der Karte finden", "it": "Trovarlo sulla carta", "nl": "Op de kaart vinden", "zh": "在星图上找到它", "zht": "在星圖上找到它", "bg": "Намиране на картата", "pl": "Położenie na mapie", "ro": "Găsiți-l pe hartă"},
    "mnRadianteQue": {"es": "El radiante es el punto del que parecen salir, en {c}. Mire a un lado de él, no justo ahí.", "en": "The radiant is the point they seem to come from, in {c}. Look to one side of it, not straight at it.", "fr": "Le radiant est le point d’où elles semblent partir, dans {c}. Regardez à côté, pas exactement là.", "de": "Der Radiant ist der Punkt, von dem sie auszugehen scheinen, im Sternbild {c}. Schauen Sie etwas daneben, nicht genau dorthin.", "it": "Il radiante è il punto da cui sembrano partire, in {c}. Guardi di lato, non proprio lì.", "nl": "De radiant is het punt waar ze vandaan lijken te komen, in {c}. Kijk ernaast, niet er recht naartoe.", "zh": "辐射点是流星看似发出的地方，位于{c}。请看它的旁边，不要正对着看。", "zht": "輻射點是流星看似發出的地方，位於{c}。請看它的旁邊，不要正對著看。", "bg": "Радиантът е точката, от която сякаш излизат, в {c}. Гледайте встрани от нея, не точно там.", "pl": "Radiant to punkt, z którego zdają się wychodzić, w gwiazdozbiorze {c}. Lepiej patrzeć obok, nie prosto w niego.", "ro": "Radiantul este punctul din care par să pornească, în constelația {c}. Priviți într-o parte, nu chiar acolo."},
    "mnVisib": {"es": "Visibilidad", "en": "Visibility", "fr": "Visibilité", "de": "Sichtbarkeit", "it": "Visibilità", "nl": "Zichtbaarheid", "zh": "可见度", "zht": "可見度", "bg": "Видимост", "pl": "Widoczność", "ro": "Vizibilitate"},
    "mnElegirNoche": {"es": "Elegir una noche", "en": "Choose a night", "fr": "Choisir une nuit", "de": "Nacht wählen", "it": "Scegliere una notte", "nl": "Nacht kiezen", "zh": "选择夜晚", "zht": "選擇夜晚", "bg": "Изберете нощ", "pl": "Wybierz noc", "ro": "Alegeți o noapte"},
    "mnNochesMax": {"es": "Noches alrededor del máximo", "en": "Nights around the peak", "fr": "Nuits autour du maximum", "de": "Nächte rund um das Maximum", "it": "Notti intorno al massimo", "nl": "Nachten rond het maximum", "zh": "极大期前后的夜晚", "zht": "極大期前後的夜晚", "bg": "Нощите около максимума", "pl": "Noce wokół maksimum", "ro": "Nopțile din jurul maximului"},
    "mnNochesMaxX": {"es": "Las horas de cada noche con el cielo oscuro, el radiante alto y sin la Luna.", "en": "Each night’s hours with a dark sky, a high radiant and no Moon.", "fr": "Les heures de chaque nuit avec un ciel noir, le radiant haut et sans Lune.", "de": "Die Stunden jeder Nacht mit dunklem Himmel, hohem Radianten und ohne Mond.", "it": "Le ore di ogni notte con il cielo buio, il radiante alto e senza Luna.", "nl": "De uren van elke nacht met een donkere hemel, een hoge radiant en zonder maan.", "zh": "每晚天黑、辐射点高、没有月亮的时长。", "zht": "每晚天黑、輻射點高、沒有月亮的時長。", "bg": "Часовете от всяка нощ с тъмно небе, висок радиант и без Луна.", "pl": "Godziny każdej nocy z ciemnym niebem, wysokim radiantem i bez Księżyca.", "ro": "Orele din fiecare noapte cu cer întunecat, radiantul sus și fără Lună."},
    "mnBuenRato": {"es": "{t} buenas; lo mejor, hacia las {h}", "en": "{t} good; best around {h}", "fr": "{t} favorables ; le mieux, vers {h}", "de": "{t} gut; am besten gegen {h} Uhr", "it": "{t} buone; il meglio, verso le {h}", "nl": "{t} goed; het best rond {h}", "zh": "良好时段{t}；最佳时刻约{h}", "zht": "良好時段{t}；最佳時刻約{h}", "bg": "{t} добри условия; най-добре към {h}", "pl": "{t} dobrych warunków; najlepiej około {h}", "ro": "{t} bune; cel mai bine, în jur de ora {h}"},
    "mnConLunaLluvia": {"es": "Con la Luna arriba en las mejores horas", "en": "With the Moon up during the best hours", "fr": "Avec la Lune levée aux meilleures heures", "de": "Mit dem Mond am Himmel in den besten Stunden", "it": "Con la Luna in cielo nelle ore migliori", "nl": "Met de maan aan de hemel tijdens de beste uren", "zh": "最佳时段有月亮", "zht": "最佳時段有月亮", "bg": "С Луната на небето в най-добрите часове", "pl": "Z Księżycem na niebie w najlepszych godzinach", "ro": "Cu Luna pe cer în cele mai bune ore"},
    "mnMaximo": {"es": "Máximo", "en": "Peak", "fr": "Maximum", "de": "Maximum", "it": "Massimo", "nl": "Maximum", "zh": "极大期", "zht": "極大期", "bg": "Максимум", "pl": "Maksimum", "ro": "Maxim"},
    "mnHastaG": {"es": "hasta {g}° de altura", "en": "up to {g}° high", "fr": "jusqu’à {g}° de hauteur", "de": "bis {g}° Höhe", "it": "fino a {g}° di altezza", "nl": "tot {g}° hoog", "zh": "最高{g}°", "zht": "最高{g}°", "bg": "до {g}° височина", "pl": "do {g}° nad horyzontem", "ro": "până la {g}° înălțime"},
    "mnSatX": {"es": "Órbitas del {f}. Compruebe que sean recientes antes de planear un paso.", "en": "Orbits from {f}. Check they’re recent before planning for a pass.", "fr": "Orbites du {f}. Vérifiez qu’elles sont récentes avant de prévoir un passage.", "de": "Bahndaten vom {f}. Prüfen Sie, ob sie aktuell sind, bevor Sie einen Überflug einplanen.", "it": "Orbite del {f}. Controlli che siano recenti prima di programmare un passaggio.", "nl": "Baangegevens van {f}. Controleer of ze recent zijn voordat u een overkomst plant.", "zh": "轨道数据日期：{f}。计划观看过境前，请确认数据够新。", "zht": "軌道資料日期：{f}。計劃觀看過境前，請確認資料夠新。", "bg": "Орбити от {f}. Проверете дали са скорошни, преди да планирате преминаване.", "pl": "Orbity z {f}. Przed planowaniem przelotu warto sprawdzić, czy są aktualne.", "ro": "Orbite din {f}. Verificați că sunt recente înainte de a planifica o trecere."},
    "mnOrbitasViejas": {"es": "Órbitas sin actualizar", "en": "Orbits not up to date", "fr": "Orbites pas à jour", "de": "Bahndaten nicht aktuell", "it": "Orbite non aggiornate", "nl": "Baangegevens niet bijgewerkt", "zh": "轨道数据未更新", "zht": "軌道資料未更新", "bg": "Неактуални орбити", "pl": "Orbity nieaktualne", "ro": "Orbite neactualizate"},
    "mnSinPasos7": {"es": "Sin pasos visibles en siete noches", "en": "No visible passes in seven nights", "fr": "Aucun passage visible en sept nuits", "de": "Keine sichtbaren Überflüge in sieben Nächten", "it": "Nessun passaggio visibile in sette notti", "nl": "Geen zichtbare overkomsten in zeven nachten", "zh": "七个夜晚内没有可见的过境", "zht": "七個夜晚內沒有可見的過境", "bg": "Няма видими преминавания в седем нощи", "pl": "Brak widocznych przelotów przez siedem nocy", "ro": "Nicio trecere vizibilă în șapte nopți"},
    "mnActualizar": {"es": "Actualizar órbitas", "en": "Update orbits", "fr": "Actualiser les orbites", "de": "Bahndaten aktualisieren", "it": "Aggiornare le orbite", "nl": "Baangegevens bijwerken", "zh": "更新轨道数据", "zht": "更新軌道資料", "bg": "Обновяване на орбитите", "pl": "Zaktualizuj orbity", "ro": "Actualizați orbitele"},
    "mnActualizando": {"es": "Pidiendo las órbitas nuevas…", "en": "Fetching the new orbits…", "fr": "Récupération des nouvelles orbites…", "de": "Neue Bahndaten werden abgerufen …", "it": "Recupero delle nuove orbite…", "nl": "Nieuwe baangegevens ophalen…", "zh": "正在获取新的轨道数据…", "zht": "正在取得新的軌道資料…", "bg": "Изтегляне на новите орбити…", "pl": "Pobieranie nowych orbit…", "ro": "Se descarcă orbitele noi…"},
    "mnOrbitasNuevas": {"es": "Órbitas actualizadas: {f}.", "en": "Orbits updated: {f}.", "fr": "Orbites actualisées : {f}.", "de": "Bahndaten aktualisiert: {f}.", "it": "Orbite aggiornate: {f}.", "nl": "Baangegevens bijgewerkt: {f}.", "zh": "轨道数据已更新：{f}。", "zht": "軌道資料已更新：{f}。", "bg": "Орбитите са обновени: {f}.", "pl": "Orbity zaktualizowane: {f}.", "ro": "Orbite actualizate: {f}."},
    "mnOrbitasIgual": {"es": "Ya tenía las más recientes: {f}.", "en": "You already had the latest: {f}.", "fr": "Vous aviez déjà les plus récentes : {f}.", "de": "Sie hatten schon die neuesten: {f}.", "it": "Aveva già le più recenti: {f}.", "nl": "U had de nieuwste al: {f}.", "zh": "已是最新数据：{f}。", "zht": "已是最新資料：{f}。", "bg": "Вече имахте най-новите: {f}.", "pl": "Najnowsze już są: {f}.", "ro": "Le aveați deja pe cele mai recente: {f}."},
    "mnOrbitasNo": {"es": "No se han podido pedir. Siguen valiendo las del {f}.", "en": "They couldn’t be fetched. The ones from {f} still apply.", "fr": "Impossible de les obtenir. Celles du {f} restent valables.", "de": "Sie konnten nicht abgerufen werden. Die vom {f} gelten weiter.", "it": "Non è stato possibile richiederle. Valgono ancora quelle del {f}.", "nl": "Ophalen is niet gelukt. Die van {f} blijven gelden.", "zh": "未能获取新数据。{f}的数据仍然有效。", "zht": "未能取得新資料。{f}的資料仍然有效。", "bg": "Не можаха да бъдат изтеглени. Тези от {f} още важат.", "pl": "Nie udało się ich pobrać. Nadal obowiązują te z {f}.", "ro": "Nu au putut fi descărcate. Rămân valabile cele din {f}."},
    "mnRecordarPaso": {"es": "Recordar un paso", "en": "Reminder for a pass", "fr": "Se rappeler un passage", "de": "An einen Überflug erinnern", "it": "Promemoria di un passaggio", "nl": "Herinnering voor een overkomst", "zh": "过境提醒", "zht": "過境提醒", "bg": "Напомняне за преминаване", "pl": "Przypomnienie o przelocie", "ro": "Memento pentru o trecere"},
    "mnRecordarX": {"es": "Elija una entrada en su calendario o un aviso en la app.", "en": "Choose an entry in your calendar or a reminder in the app.", "fr": "Choisissez une entrée dans votre calendrier ou un rappel dans l’appli.", "de": "Wählen Sie einen Eintrag in Ihrem Kalender oder eine Erinnerung in der App.", "it": "Scelga una voce nel Suo calendario o un avviso nell’app.", "nl": "Kies een afspraak in uw agenda of een herinnering in de app.", "zh": "可添加到您的日历，或在应用内提醒。", "zht": "可加入您的行事曆，或在應用程式內提醒。", "bg": "Изберете запис в календара си или напомняне в приложението.", "pl": "Do wyboru wpis w kalendarzu albo przypomnienie w aplikacji.", "ro": "Alegeți o intrare în calendar sau un memento în aplicație."},
    "mnHoraCanarias": {"es": "Hora de Canarias", "en": "Canary Islands time", "fr": "Heure des Canaries", "de": "Kanarische Zeit", "it": "Ora delle Canarie", "nl": "Canarische tijd", "zh": "加那利时间", "zht": "加那利時間", "bg": "Канарско време", "pl": "Czas kanaryjski", "ro": "Ora Insulelor Canare"},
    "mnHoraMovil": {"es": "en su móvil, {h}", "en": "on your phone, {h}", "fr": "sur votre téléphone, {h}", "de": "auf Ihrem Handy, {h}", "it": "sul Suo telefono, {h}", "nl": "op uw telefoon, {h}", "zh": "您的手机上是{h}", "zht": "您的手機上是{h}", "bg": "на телефона ви, {h}", "pl": "w telefonie: {h}", "ro": "pe telefonul dumneavoastră, {h}"},
    "mnCalMovil": {"es": "Calendario del móvil", "en": "Phone calendar", "fr": "Calendrier du téléphone", "de": "Handykalender", "it": "Calendario del telefono", "nl": "Agenda van uw telefoon", "zh": "手机日历", "zht": "手機行事曆", "bg": "Календар на телефона", "pl": "Kalendarz w telefonie", "ro": "Calendarul telefonului"},
    "mnCalMovilX": {"es": "Revisar antes de añadir", "en": "Check before adding", "fr": "À vérifier avant d’ajouter", "de": "Vor dem Hinzufügen prüfen", "it": "Controllare prima di aggiungere", "nl": "Controleren vóór het toevoegen", "zh": "添加前先检查", "zht": "加入前先檢查", "bg": "Преглед преди добавяне", "pl": "Sprawdzenie przed dodaniem", "ro": "Verificați înainte de a adăuga"},
    "mnAvisoApp": {"es": "Avisarme en la app", "en": "Remind me in the app", "fr": "Me prévenir dans l’appli", "de": "In der App erinnern", "it": "Avvisarmi nell’app", "nl": "Herinner mij in de app", "zh": "在应用内提醒我", "zht": "在應用程式內提醒我", "bg": "Напомняне в приложението", "pl": "Przypomnienie w aplikacji", "ro": "Memento în aplicație"},
    "mnAvisoAppX": {"es": "Al abrirla, los dos días de antes", "en": "When you open it, on the two days before", "fr": "À l’ouverture, les deux jours d’avant", "de": "Beim Öffnen, an den zwei Tagen davor", "it": "All’apertura, nei due giorni prima", "nl": "Bij het openen, de twee dagen ervoor", "zh": "前两天打开应用时显示", "zht": "前兩天打開應用程式時顯示", "bg": "При отваряне, в двата дни преди това", "pl": "Po otwarciu, przez dwa dni przed terminem", "ro": "La deschidere, în cele două zile dinainte"},
    "mnVolver": {"es": "Volver", "en": "Back", "fr": "Retour", "de": "Zurück", "it": "Indietro", "nl": "Terug", "zh": "返回", "zht": "返回", "bg": "Назад", "pl": "Wstecz", "ro": "Înapoi"},
    "mnVolverSin": {"es": "Volver sin añadir", "en": "Back without adding", "fr": "Revenir sans ajouter", "de": "Zurück, ohne hinzuzufügen", "it": "Tornare senza aggiungere", "nl": "Terug zonder toe te voegen", "zh": "返回，不添加", "zht": "返回，不加入", "bg": "Назад без добавяне", "pl": "Powrót bez dodawania", "ro": "Înapoi fără a adăuga"},
    "mnRevise": {"es": "Esto es lo que se añadirá:", "en": "This is what will be added:", "fr": "Voici ce qui sera ajouté :", "de": "Das wird hinzugefügt:", "it": "Ecco ciò che verrà aggiunto:", "nl": "Dit wordt toegevoegd:", "zh": "将添加以下内容：", "zht": "將加入以下內容：", "bg": "Това ще бъде добавено:", "pl": "Zostanie dodane:", "ro": "Iată ce se va adăuga:"},
    "mnQueSe": {"es": "Qué", "en": "What", "fr": "Quoi", "de": "Was", "it": "Cosa", "nl": "Wat", "zh": "内容", "zht": "內容", "bg": "Какво", "pl": "Co", "ro": "Ce"},
    "mnSinSitio": {"es": "Sin lugar: no ha elegido ninguno", "en": "No place: you haven’t chosen one", "fr": "Sans lieu : vous n’en avez pas choisi", "de": "Ohne Ort: Sie haben keinen gewählt", "it": "Senza luogo: non ne ha scelto nessuno", "nl": "Geen plek: u hebt er geen gekozen", "zh": "无地点：您还没有选择", "zht": "無地點：您還沒有選擇", "bg": "Без място: не сте избрали", "pl": "Bez miejsca: nie wybrano żadnego", "ro": "Fără loc: nu ați ales niciunul"},
    "mnAvisoCal": {"es": "Aviso", "en": "Reminder", "fr": "Rappel", "de": "Erinnerung", "it": "Avviso", "nl": "Herinnering", "zh": "提醒", "zht": "提醒", "bg": "Напомняне", "pl": "Przypomnienie", "ro": "Memento"},
    "mnMediaHora": {"es": "Media hora antes", "en": "Half an hour before", "fr": "Une demi-heure avant", "de": "Eine halbe Stunde vorher", "it": "Mezz’ora prima", "nl": "Een halfuur van tevoren", "zh": "提前半小时", "zht": "提前半小時", "bg": "Половин час по-рано", "pl": "Pół godziny wcześniej", "ro": "Cu o jumătate de oră înainte"},
    "mnUnDia": {"es": "El día antes", "en": "The day before", "fr": "La veille", "de": "Am Tag davor", "it": "Il giorno prima", "nl": "De dag ervoor", "zh": "提前一天", "zht": "提前一天", "bg": "Предния ден", "pl": "Dzień wcześniej", "ro": "Cu o zi înainte"},
    "mnSinAvisosP": {"es": "No tiene ninguno puesto. Se ponen en la ficha de cada eclipse, lluvia de estrellas o paso.", "en": "You have none set. You set them on the page for each eclipse, meteor shower or pass.", "fr": "Vous n’en avez aucun. Ils s’activent sur la fiche de chaque éclipse, pluie d’étoiles filantes ou passage.", "de": "Sie haben keine gesetzt. Das geht auf der Seite jeder Finsternis, jedes Meteorstroms oder Überflugs.", "it": "Non ne ha nessuno attivo. Si impostano nella scheda di ogni eclissi, pioggia di stelle cadenti o passaggio.", "nl": "U hebt er geen ingesteld. Dat doet u op de pagina van elke verduistering, meteorenzwerm of overkomst.", "zh": "您还没有设置提醒。可在每次日月食、流星雨或过境的页面中设置。", "zht": "您還沒有設定提醒。可在每次日月食、流星雨或過境的頁面中設定。", "bg": "Нямате зададени. Задават се на страницата на всяко затъмнение, метеорен поток или преминаване.", "pl": "Nie ma żadnych. Ustawia się je na stronie zaćmienia, roju meteorów albo przelotu.", "ro": "Nu aveți niciunul activ. Se activează din pagina fiecărei eclipse, ploi de meteori sau treceri."},
    "mnSuAviso": {"es": "Su aviso del cielo", "en": "Your sky reminder", "fr": "Votre rappel du ciel", "de": "Ihre Himmelserinnerung", "it": "Il Suo avviso del cielo", "nl": "Uw hemelherinnering", "zh": "您的星空提醒", "zht": "您的星空提醒", "bg": "Вашето напомняне за небето", "pl": "Przypomnienie o niebie", "ro": "Mementoul dumneavoastră despre cer"},
    "mnAltura": {"es": "a {g}° de altura", "en": "{g}° high", "fr": "à {g}° de hauteur", "de": "{g}° hoch", "it": "a {g}° di altezza", "nl": "{g}° hoog", "zh": "高度{g}°", "zht": "高度{g}°", "bg": "на {g}° височина", "pl": "{g}° nad horyzontem", "ro": "la {g}° înălțime"},
    "mnVisIntroT": {"es": "El cielo, página a página", "en": "The sky, page by page", "fr": "Le ciel, page par page", "de": "Der Himmel, Seite für Seite", "it": "Il cielo, pagina per pagina", "nl": "De hemel, pagina voor pagina", "zh": "星空，逐页介绍", "zht": "星空，逐頁介紹", "bg": "Небето, страница по страница", "pl": "Niebo, strona po stronie", "ro": "Cerul, pagină cu pagină"},
    "mnVisIntro": {"es": "Soy Jérôme y le enseño el cielo en {S} pasos. Las horas y las posiciones se calculan en su móvil, para el Observatorio del Teide y en hora de Canarias: por eso funciona también sin cobertura.", "en": "I’m Jérôme and I’ll show you the sky in {S} steps. Times and positions are calculated on your phone, for the Teide Observatory and in Canary Islands time: that’s why it also works with no signal.", "fr": "Je suis Jérôme et je vous montre le ciel en {S} étapes. Les heures et les positions sont calculées sur votre téléphone, pour l’Observatoire du Teide et à l’heure des Canaries : c’est pourquoi cela fonctionne aussi sans réseau.", "de": "Ich bin Jérôme und zeige Ihnen den Himmel in {S} Schritten. Zeiten und Positionen werden auf Ihrem Handy berechnet, für das Teide-Observatorium und in kanarischer Zeit: Deshalb funktioniert es auch ohne Netz.", "it": "Sono Jérôme e Le mostro il cielo in {S} passi. Gli orari e le posizioni si calcolano sul Suo telefono, per l’Osservatorio del Teide e nell’ora delle Canarie: per questo funziona anche senza rete.", "nl": "Ik ben Jérôme en laat u de hemel zien in {S} stappen. Tijden en posities worden op uw telefoon berekend, voor het Teide-observatorium en in Canarische tijd: daarom werkt het ook zonder bereik.", "zh": "我是热罗姆，用{S}步带您看星空。时间和位置都在您的手机上计算，以泰德天文台为准、采用加那利时间，所以没有信号也能用。", "zht": "我是熱羅姆，用{S}步帶您看星空。時間和位置都在您的手機上計算，以泰德天文台為準、採用加那利時間，所以沒有訊號也能用。", "bg": "Аз съм Жером и ще ви покажа небето в {S} стъпки. Часовете и позициите се изчисляват на телефона ви, за обсерваторията Тейде и по канарско време: затова работи и без покритие.", "pl": "Jestem Jérôme i pokażę niebo w {S} krokach. Godziny i pozycje oblicza telefon, dla Obserwatorium Teide i w czasie kanaryjskim: dlatego działa to także bez zasięgu.", "ro": "Sunt Jérôme și vă arăt cerul în {S} pași. Orele și pozițiile se calculează pe telefonul dumneavoastră, pentru Observatorul Teide și în ora Insulelor Canare: de aceea funcționează și fără semnal."},
    "mnVisNoche": {"es": "Con las flechas pasa de una noche a otra, y con el calendario elige cualquiera. Todas las páginas del cielo pasan a esa noche.", "en": "The arrows move from one night to the next, and the calendar lets you pick any date. Every sky page switches to that night.", "fr": "Les flèches passent d’une nuit à l’autre, et le calendrier permet de choisir n’importe quelle date. Toutes les pages du ciel passent à cette nuit-là.", "de": "Mit den Pfeilen wechseln Sie von Nacht zu Nacht, mit dem Kalender wählen Sie ein beliebiges Datum. Alle Himmelsseiten wechseln zu dieser Nacht.", "it": "Con le frecce passa da una notte all’altra e con il calendario sceglie qualsiasi data. Tutte le pagine del cielo passano a quella notte.", "nl": "Met de pijlen gaat u van nacht naar nacht en met de kalender kiest u een willekeurige datum. Alle hemelpagina’s schakelen naar die nacht.", "zh": "用箭头可以切换到前一晚或后一晚，用日历可以选择任意日期。所有星空页面都会切换到那一晚。", "zht": "用箭頭可以切換到前一晚或後一晚，用日曆可以選擇任意日期。所有星空頁面都會切換到那一晚。", "bg": "Със стрелките минавате от една нощ към друга, а с календара избирате която и да е дата. Всички страници за небето преминават към тази нощ.", "pl": "Strzałki przechodzą z nocy na noc, a kalendarz pozwala wybrać dowolną datę. Wszystkie strony nieba przełączają się na tę noc.", "ro": "Cu săgețile treceți de la o noapte la alta, iar cu calendarul alegeți orice dată. Toate paginile cerului trec la noaptea respectivă."},
    "mnVisIndice": {"es": "De 0 a 10, cuánto vale la noche para mirar estrellas: cuenta las horas de noche cerrada, la Luna y las nubes previstas.", "en": "From 0 to 10, how good the night is for stargazing: it counts the hours of full darkness, the Moon and the forecast cloud.", "fr": "De 0 à 10, ce que vaut la nuit pour observer les étoiles : il compte les heures de nuit noire, la Lune et les nuages prévus.", "de": "Von 0 bis 10: wie gut die Nacht zum Sternegucken ist. Gezählt werden die Stunden völliger Dunkelheit, der Mond und die vorhergesagten Wolken.", "it": "Da 0 a 10, quanto vale la notte per guardare le stelle: conta le ore di buio completo, la Luna e le nuvole previste.", "nl": "Van 0 tot 10: hoe goed de nacht is om sterren te kijken. Het telt de uren volledige duisternis, de maan en de verwachte bewolking.", "zh": "从 0 到 10，表示这一晚适不适合观星：综合了完全黑夜的时长、月亮和预报的云量。", "zht": "從 0 到 10，表示這一晚適不適合觀星：綜合了完全黑夜的時長、月亮和預報的雲量。", "bg": "От 0 до 10 — колко добра е нощта за гледане на звезди: отчита часовете пълна тъмнина, Луната и прогнозираните облаци.", "pl": "Od 0 do 10: ile warta jest noc do oglądania gwiazd. Liczą się godziny pełnej ciemności, Księżyc i prognozowane chmury.", "ro": "De la 0 la 10, cât de bună este noaptea pentru a privi stelele: ține cont de orele de noapte deplină, de Lună și de norii prognozați."},
    "mnVisPlanetas": {"es": "Cada planeta, con sus horas y hacia dónde mirar. La etiqueta dice si se ve a simple vista, con prismáticos o con telescopio. Toque uno para abrir su ficha.", "en": "Each planet, with its hours and where to look. The tag tells you whether it can be seen with the naked eye, binoculars or a telescope. Tap one to open its page.", "fr": "Chaque planète, avec ses heures et la direction où regarder. L’étiquette indique si elle se voit à l’œil nu, aux jumelles ou au télescope. Touchez-en une pour ouvrir sa fiche.", "de": "Jeder Planet mit seinen Zeiten und der Blickrichtung. Das Etikett sagt, ob er mit bloßem Auge, mit dem Fernglas oder mit dem Teleskop zu sehen ist. Tippen Sie einen an, um seinen Steckbrief zu öffnen.", "it": "Ogni pianeta, con i suoi orari e dove guardare. L’etichetta dice se si vede a occhio nudo, con il binocolo o con il telescopio. Ne tocchi uno per aprire la sua scheda.", "nl": "Elke planeet, met zijn uren en waar u moet kijken. Het label zegt of hij met het blote oog, een verrekijker of een telescoop te zien is. Tik er een aan om de pagina te openen.", "zh": "每颗行星的可见时间和观看方向。标签说明用肉眼、双筒望远镜还是天文望远镜才能看到。点任意一颗，就能打开它的详情。", "zht": "每顆行星的可見時間和觀看方向。標籤說明用肉眼、雙筒望遠鏡還是天文望遠鏡才能看到。點任意一顆，就能打開它的詳情。", "bg": "Всяка планета, с часовете ѝ и накъде да гледате. Етикетът казва дали се вижда с просто око, с бинокъл или с телескоп. Докоснете някоя, за да отворите страницата ѝ.", "pl": "Każda planeta z godzinami widoczności i kierunkiem patrzenia. Etykieta mówi, czy widać ją gołym okiem, przez lornetkę czy przez teleskop. Dotknięcie planety otwiera jej opis.", "ro": "Fiecare planetă, cu orele ei și direcția în care să priviți. Eticheta arată dacă se vede cu ochiul liber, cu binoclul sau cu telescopul. Atingeți una ca să-i deschideți fișa."},
    "mnVisSubir": {"es": "Arriba puede no haber cobertura. Aquí ve si el cielo ya está guardado en su móvil, para usarlo allí sin conexión.", "en": "There may be no signal up there. Here you can see whether the sky is already saved on your phone, so you can use it there offline.", "fr": "Là-haut, il peut ne pas y avoir de réseau. Vous voyez ici si le ciel est déjà enregistré sur votre téléphone, pour l’utiliser là-haut hors ligne.", "de": "Oben gibt es möglicherweise kein Netz. Hier sehen Sie, ob der Himmel schon auf Ihrem Handy gespeichert ist, damit Sie ihn dort offline nutzen können.", "it": "Lassù può non esserci rete. Qui vede se il cielo è già salvato sul Suo telefono, per usarlo lì offline.", "nl": "Boven is er mogelijk geen bereik. Hier ziet u of de hemel al op uw telefoon is opgeslagen, zodat u die daar offline kunt gebruiken.", "zh": "山上可能没有信号。这里会显示星空内容是否已保存在手机上，这样到了那里无需网络也能使用。", "zht": "山上可能沒有訊號。這裡會顯示星空內容是否已保存在手機上，這樣到了那裡無需網路也能使用。", "bg": "Горе може да няма покритие. Тук виждате дали небето вече е запазено на телефона ви, за да го ползвате там без интернет връзка.", "pl": "Na górze może nie być zasięgu. Tu widać, czy niebo jest już zapisane w telefonie, żeby dało się go tam używać bez połączenia.", "ro": "Sus s-ar putea să nu aveți semnal. Aici vedeți dacă cerul este deja salvat pe telefon, ca să-l puteți folosi acolo fără conexiune."},
    "mnVisFin": {"es": "Abríguese: en las cumbres refresca mucho de noche. Esta visita la tiene siempre al final de «Esta noche».", "en": "Wrap up warm: it gets very chilly on the summits at night. You’ll always find this tour at the bottom of “Tonight”.", "fr": "Couvrez-vous bien : il fait très frais sur les sommets la nuit. Vous retrouvez toujours cette visite en bas de « Cette nuit ».", "de": "Ziehen Sie sich warm an: Auf den Gipfeln wird es nachts sehr frisch. Diese Tour finden Sie immer ganz unten bei „Heute Nacht“.", "it": "Si copra bene: sulle cime di notte fa molto fresco. Questo tour è sempre in fondo a «Stanotte».", "nl": "Kleed u warm aan: op de toppen wordt het ’s nachts erg fris. Deze tour staat altijd onderaan ‘Vannacht’.", "zh": "请注意保暖：山顶的夜晚很凉。这个导览一直在「今晚」页面的最下面。", "zht": "請注意保暖：山頂的夜晚很涼。這個導覽一直在「今晚」頁面的最下面。", "bg": "Облечете се топло: по върховете нощем става доста хладно. Тази обиколка е винаги в края на „Тази нощ“.", "pl": "Warto ubrać się ciepło: na szczytach nocą robi się bardzo chłodno. Ten przewodnik jest zawsze na końcu strony „Dzisiejsza noc”.", "ro": "Îmbrăcați-vă gros: la altitudine se răcește mult noaptea. Acest tur se află mereu la finalul paginii „Noaptea asta”."},
    "mnSinGuardar": {"es": "Aún no está guardado en el móvil: abra el cielo otra vez con conexión y se guarda solo.", "en": "Not saved on your phone yet: open the sky again while you’re online and it will be saved automatically.", "fr": "Pas encore enregistré sur le téléphone : rouvrez le ciel avec une connexion, il s’enregistre tout seul.", "de": "Noch nicht auf dem Handy gespeichert: Öffnen Sie den Himmel noch einmal mit Verbindung, dann wird er automatisch gespeichert.", "it": "Non è ancora salvato sul telefono: riapra il cielo con la connessione e si salva da solo.", "nl": "Nog niet op uw telefoon opgeslagen: open de hemel nog een keer met verbinding, dan wordt hij vanzelf opgeslagen.", "zh": "尚未保存在手机上：联网时再打开一次星空，它会自动保存。", "zht": "尚未保存在手機上：連線時再打開一次星空，它會自動保存。", "bg": "Още не е запазено на телефона: отворете небето отново с връзка и се запазва само.", "pl": "Jeszcze nie zapisane w telefonie: wystarczy otworzyć niebo jeszcze raz z połączeniem, a zapisze się samo.", "ro": "Încă nu este salvat pe telefon: deschideți cerul din nou cu conexiune și se salvează automat."},
    "mnCuando": {"es": "Cuándo se ve mejor", "en": "When it’s best seen", "fr": "Quand on la voit le mieux", "de": "Wann es am besten zu sehen ist", "it": "Quando si vede meglio", "nl": "Wanneer het het best te zien is", "zh": "最佳观赏月份", "zht": "最佳觀賞月份", "bg": "Кога се вижда най-добре", "pl": "Kiedy widać go najlepiej", "ro": "Când se vede cel mai bine"}
  };
  Object.keys(MODOS_CIELO_UI).forEach(function (k) { U.UI[k] = MODOS_CIELO_UI[k]; });

  /* dibujos de linea de Lucide (ISC: vendor/LICENSE-lucide.txt) */
  var MIS_ICO = {
    'dot': '<circle cx="12" cy="12" r="1"/>',
    'hand': '<path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
    'infinity': '<path d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"/>',
    'magnet': '<path d="m12 15 4 4"/><path d="M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z"/><path d="m5 8 4 4"/>',
    'maximize-2': '<path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/><path d="M9 21H3v-6"/>',
    'mn-ecl': '<circle cx="12" cy="12" r="9"/><path d="M16.2 4.1a9 9 0 0 0 0 15.8"/>',
    'mn-gal': '<ellipse cx="12" cy="12" rx="9.5" ry="4.2" transform="rotate(-28 12 12)"/><circle cx="12" cy="12" r="1.6"/>',
    'mn-via': '<path d="M3 18.5C6 12 12 6 21 4.5"/><path d="M6.5 20.5C10 14.5 14.5 10.5 21 9"/><circle cx="6" cy="7" r=".6"/><circle cx="17.5" cy="16.5" r=".6"/><circle cx="13" cy="20" r=".6"/><circle cx="10.5" cy="3.8" r=".6"/>',
    'satellite': '<path d="m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5"/><path d="M16.5 7.5 19 5"/><path d="m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5"/><path d="M9 21a6 6 0 0 0-6-6"/><path d="M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z"/>'
  };
  Object.keys(MIS_ICO).forEach(function (k) { ICO[k] = MIS_ICO[k]; });

  var OBSERVAR = ['cielo', 'cinoche', 'cinubes', 'cisol', 'cidonde', 'cisitios', 'cinormas', 'ciconsejos', 'cifuentes', 'ciguia', 'ciapunta', 'cicarta', 'ciguardar'],
    ASTROS = ['cicatalogo', 'cibuscar', 'cicosa', 'ciluna', 'ciplanetas', 'cisistema', 'cicon', 'cifigura', 'cimejor', 'civia', 'citeide1', 'cicalendario', 'cievento', 'cilluvia', 'cisat', 'cirecordar', 'ciavisos'];
  var MIAS = {}; OBSERVAR.concat(ASTROS).forEach(function (v) { MIAS[v] = 1; Z.TITULO[v] = 'modoCielo'; });
  var K = null;   // TG_CIELO.piezas, cuando llega modulos/cielo.js
  function $(id) { return D.getElementById(id); }
  function una() { var a = Z.arriba(); return Z.abierto() && a && MIAS[a.v] ? a.v : ''; }   // la pagina del cielo que se ve, o ''

  /* ── LO QUE SE GUARDA ── */
  var CLAVE = 'tenerife.cielo';
  var R = (function () { var d = null; try { d = JSON.parse(localStorage.getItem(CLAVE)); } catch (e) {} return { v: 1, sitio: d && d.v === 1 && typeof d.sitio === 'string' && d.sitio.length < 60 ? d.sitio : '' }; })();
  function recordar() { try { localStorage.setItem(CLAVE, JSON.stringify(R)); } catch (e) {} }

  /* ── EL MODULO DEL CIELO ── se pide al entrar: la espera mientras llega y, si no llega, «Probar otra vez». Uno de la version de antes (sw.js
     da la copia guardada si la red tarda) no presta nada: se dice, con el aviso de siempre para recargar */
  var PIDE = null, DENTRO = false;
  function con(c) {
    if (K && K.S.datos) { if (!DENTRO) K.seguirReloj(); return true; }   // la primera pagina se pinta antes de alCambiar: con la noche de hoy, no con la de la ultima vez
    if (window.TG_CIELO && !window.TG_CIELO.piezas) { if (!Z.MAL.cielo) { Z.MAL.cielo = true; window.dispatchEvent(new Event('pwa:update-available')); } }
    else if (!PIDE && !Z.MAL.cielo) PIDE = window.TG_CIELO_CARGAR().then(function () { enganchar(window.TG_CIELO); if (!K) return null; return K.entrar(); }).then(function () { PIDE = null; repintar(); }, function () { PIDE = null; Z.MAL.cielo = true; repintar(); });
    if (c) Z.falta(c, 'cielo');
    return false;
  }
  function enganchar(q) { if (K || !q || !q.piezas) return; K = q.piezas; q.otro(OTRO); }
  /* lo que el modulo hace en su panel, aqui lo hace en la pagina que se ve */
  var SOLAS = { cielo: 1, cinoche: 1, cinubes: 1, cidonde: 1, cicosa: 1, ciplanetas: 1, cicalendario: 1, cievento: 1, cilluvia: 1, cisat: 1, cifigura: 1, ciavisos: 1, cisol: 1 };   // las que cambian con las nubes, los satelites o la red
  var OTRO = {
    abierto: function () { return !!una() && activo(); },
    mapa: function () { return una() === 'cicarta'; },
    pintar: function () { if (una()) pintar(false); },
    repintar: function () { var v = una(); if (SOLAS[v] || v === 'ciguia' && !GU.va) repintar(v); },
    ir: function (q) { ver(q === 'carta' ? 'cicarta' : 'citeide1'); },
    elegido: function () { if (una() === 'cicarta') elegidoEnCarta(); },
    marca: function () { if (una() === 'cicarta') marcarCarta(); },
    voz: function () { if (una() === 'ciguia') seguirVoz(); },
    cuenta: function () { var e = $('mn-cuenta'); if (e) e.textContent = G.limpio(K.vozEstado()); },
    /* sus avisos nombran dos botones por su emoji: aqui, por lo que pone en ellos */
    letrero: function (t) {
      var d = $('cielo-vista'), b = d && d.querySelector('.cv-modo[data-modo="buscar"] .cv-modo-txt'), q = { en: '“”', de: '„“', bg: '„“', nl: '‘’', pl: '„”', ro: '„”', zh: '「」', zht: '「」' }[U.idioma()] || '«»', sp = U.idioma() === 'fr' ? ' ' : '', di = function (x) { return q.charAt(0) + sp + x + sp + q.charAt(1); };
      return t.replace(/🔍/u, di(b ? b.textContent : '')).replace(/🎯/u, di(X('cieloComprobar')));
    },
    /* «Apunte al cielo» es de cielo.js y siempre oscuro: con un modo puesto, sus mandos llevan los dibujos de los modos y sus fichas, su letra */
    viste: function (d) {
      var I = { buscar: 'search', camara: 'camera', hora: 'clock', rojo: 'flashlight', capturar: 'share-2' }, pon = function (e, k) { e.textContent = ''; e.appendChild(ic(k)); };
      d.querySelectorAll('.cv-modo').forEach(function (b) { var k = I[b.getAttribute('data-modo')]; if (k) pon(b.querySelector('.cv-modo-ico'), k); }); d.querySelectorAll('.cv-guia-ico').forEach(function (e, i) { pon(e, ['magnet', 'infinity', 'moon'][i]); });
      var t = d.querySelector('.cv-tiempo'); sinEmojis(t); new MutationObserver(function () { sinEmojis(t); }).observe(t, { childList: true, subtree: true });
      var f = d.querySelector('.cv-hoja'); f.classList.add('mn-fic'); new MutationObserver(function () { sinEmojis(f); }).observe(f, { childList: true });
    },
    cerro: function () { setTimeout(function () { Z.girado(); if (una() === 'cicarta') K.dibujar(); }, 60); }
  };
  /* la primera pagina del cielo que se abre, y la ultima que se cierra */
  function alCambiar(v) {
    if (v) U.sinAviso();
    var si = !!MIAS[v]; H.classList.toggle('mn-en', si); Z.panel().classList.toggle('mn-en', si);
    if (si && !DENTRO) { DENTRO = true; if (K && K.S.datos) K.entrar(); } else if (!si && DENTRO) { DENTRO = false; if (K) K.salir(); }
    if (K && v !== 'cicarta') { K.soltarMapa(); K.S.mapa.corre = false; }
    if (K && v !== 'ciguia' && K.VOZ.estado !== 'parado') { if (si) K.vozPausar(); else K.vozParar(); }
    if (v !== 'ciguia' && !/^ci(carta|cosa|figura)$/.test(v)) GU.va = false;   // a la carta o a la ficha se va y se vuelve a la misma parada
    if (v !== 'cisat') RENUEVA = '';
  }

  /* ── PIEZAS ── */
  /* el titulo, como en las demas paginas, con el cielo de noche detras: estrellas y, en Oro, la Luna de la noche elegida */
  function cab(c, o) {
    var i = G.intro({ t: o.t, x: o.x, j: o.j === undefined ? 'frontal' : o.j, fondo: h('div', { cls: 'mn-fon' }, [h('i'), h('i')]) }), t = i.querySelector('h1');
    if (S.modo === 'oro' && K && K.S.datos && o.luna !== false) t.parentNode.insertBefore(h('span', { cls: 'mn-luna', 'aria-hidden': 'true' }, K.dibujoLuna(K.noche().fase, 60)), t.nextSibling);
    c.appendChild(i);
  }
  /* EL CIELO EN UNA TARJETA. o: {t, s, a (lo que se ve, dicho), f (al tocarla), cls, pinta(cv, dpr)}. Se pinta ya puesta en la pagina, que antes
     no se sabe lo que mide; y otra vez si cambia de ancho */
  var CUADROS = [];
  function cuadro(c, o) {
    var cv = h('canvas', { 'aria-hidden': 'true' }), ks = [cv, o.t ? h('span', { cls: 'pi' }, [h('strong', { txt: o.t }), o.s ? h('small', { txt: o.s }) : null]) : null, o.f ? h('i', { cls: 'ab', 'aria-hidden': 'true' }, ic('maximize-2')) : null];
    var f = o.f ? bt({ cls: 'mn-cua' + (o.cls ? ' ' + o.cls : ''), 'data-op': 'cuadro', 'data-k': 'cuadro', 'aria-label': guion([o.t, o.s, o.a]), toque: o.f }, ks) : h('div', { cls: 'mn-cua' + (o.cls ? ' ' + o.cls : ''), role: 'img', 'aria-label': guion([o.t, o.s, o.a]) }, ks);
    c.appendChild(f); CUADROS = CUADROS.filter(function (q) { return q.cv.isConnected; }); var q = { cv: cv, pinta: o.pinta, w: 0 }; CUADROS.push(q); pintaCuadro(q); return f;
  }
  function pintaCuadro(q) {
    var w = q.cv.clientWidth, a = q.cv.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2); if (!w || !a) return;
    q.w = w; q.cv.width = Math.round(w * dpr); q.cv.height = Math.round(a * dpr);
    try { q.pinta(q.cv, dpr); } catch (e) { console.warn('[modos] cielo', e); }
  }
  window.addEventListener('resize', function () { if (una()) CUADROS.forEach(function (q) { if (q.cv.isConnected && q.cv.clientWidth !== q.w) pintaCuadro(q); }); });
  /* el cielo de verdad a una hora y mirando a un sitio (v: az, alt, fov, cenital, sel…). encima(ctx, en, dpr, W, Hh): lo que va pintado encima;
     en(alt, az) o en([e, n, a]) dice en que pixel cae una direccion, o null */
  function cieloEn(cv, dpr, t, v, encima) {
    var V = K.nuevaVista(cv); V.quieto = true; V.dpr = dpr; Object.keys(v || {}).forEach(function (k) { V[k] = v[k]; });
    K.pintarCielo(V, t); if (!encima) return V;
    var P = K.proyector(V, K.baseVista(V), K.escalaVista(V)), q = [0, 0, 0];
    encima(cv.getContext('2d'), function (alt, az) { var e = az === undefined ? alt : K.enuDe(alt, az); return P(e, q) ? [q[0], q[1]] : null; }, dpr, cv.width, cv.height, V); return V;
  }
  /* a donde mirar para que un astro quede por encima del titulo de la tarjeta, y no detras */
  function mira(a, fov, mas) { return Object.assign({ az: a.az, alt: Math.max(2, Math.min(84, a.alt - fov * .17)), fov: fov }, mas); }
  /* hacia donde se mira, para quien lee: «a las 20:30, hacia el sur» */
  function aHacia(t, az) { return T('mnAHacia', { h: K.hora(t), d: X('cieloHacia' + ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'][Math.round(az / 45) % 8]) }); }
  function nomNoche(f, larga) { var hoy = f === K.nocheDeHoy(), d = K.dia(K.instanteLocal(f, 12, 0)); return hoy ? (larga ? X('cieloEstaNoche') + '\u00a0· ' + d.replace(/ /g, '\u00a0') : X('cieloEstaNoche')) : larga ? mayus(d) : X('cieloNocheDel', { f: d }); }
  function mayus(s) { return s ? s.charAt(0).toLocaleUpperCase(G.loc()) + s.slice(1) : ''; }
  function juntos(l) { try { return new Intl.ListFormat(G.loc(), { type: 'conjunction' }).format(l); } catch (e) { return l.join(', '); } }
  var GR = Math.PI / 180, UA = 149597870.7;
  function enDate(u) { return window.Astronomy.MakeTime(u).date; }
  function tramoH(a, b) { return K.hora(a) + '\u2060–\u2060' + K.hora(b); }   // sin partirse al final del renglon
  /* la noche que se mira: la de antes, la que es (toca y se elige) y la de despues. Es la misma en todas las paginas y en el panel de siempre */
  function selector(c, f) {
    c.appendChild(h('div', { cls: 'mn-noc', role: 'group', 'aria-label': X('cieloFechaElegir') }, [
      bt({ cls: 'mo-ib', 'data-k': 'n-ant', 'data-op': 'antes', 'aria-label': X('cieloNocheAnterior'), toque: function () { K.cambiarFecha(K.sumarDias(f, -1)); } }, ic('chevron-left')),
      bt({ cls: 'cual', 'data-k': 'n-cual', 'data-op': 'noche', toque: function () { ver('cinoche', {}); } }, [ic('calendar-days'), h('span', { txt: nomNoche(f, true) })]),
      bt({ cls: 'mo-ib', 'data-k': 'n-sig', 'data-op': 'despues', 'aria-label': X('cieloNocheSiguiente'), toque: function () { K.cambiarFecha(K.sumarDias(f, 1)); } }, ic('chevron-right'))]));
  }
  /* sin conexion: que sigue y que no */
  function sinRed(c) {
    if (navigator.onLine !== false) return; var d = K.S.sat.datos;
    c.appendChild(nota(d && d.sat.length ? X('cieloSinRed', { f: K.diaAnio(new Date(K.epoca())) }) : X('cieloSinRedSinSat'), 'wifi-off'));
  }
  function nivel(n) { return h('span', { cls: 'mo-eti n-' + n, txt: X('cieloNiv' + n) }); }
  function irA(v, d) { return function () { ver(v, d || {}); }; }
  /* lo que tiene que hacerse dentro del toque: el permiso de la brujula y de la camara en un iPhone, y empezar a leer en voz alta. Los botones de
     los modos esperan un instante antes de hacer lo suyo; estos no: los oye el panel (enVivo), por su data-vivo */
  function nada() {}
  var BUSCA = null;   // lo que se busca en el cielo desde esta pagina: {sel, t}
  var VIVOS = {
    ahora: function () { K.abrirVista({}); }, camara: function () { K.abrirVista({ camara: true }); }, amano: function () { K.abrirVista({ mano: true }); }, comprobar: function () { K.abrirVista({ comprobar: true }); },
    llevame: function () { var p = GU.P && GU.P[GU.i]; if (p) K.abrirVista({ objetivo: p.sel, cuando: p.t || GU.t }); },
    encuentra: function () { if (BUSCA) K.abrirVista({ objetivo: BUSCA.sel, cuando: BUSCA.t }); },
    leer: function () { hablar(); }
  };
  function vivo(e, k) { var b = e.querySelector('.mo-pri'); if (b) b.setAttribute('data-vivo', k); return e; }   // el boton de abajo
  function conVivos(e, de) { Object.keys(de).forEach(function (k) { var b = de[k] && e.querySelector('[data-op="' + k + '"]'); if (b) b.setAttribute('data-vivo', de[k]); }); return e; }
  function enVivo(e) { var b = una() && e.target.closest && e.target.closest('[data-vivo]'), f = b && !b.disabled && VIVOS[b.getAttribute('data-vivo')]; if (f && K) f(); }

  /* el color de una estrella, el suyo (de su indice B−V), y su tamaño, por su brillo */
  function estrella(m, bv) {
    var c = bv === null || bv === undefined ? [235, 240, 255] : K.rgbKelvin(K.kelvinBV(bv)), r = Math.max(3, Math.min(10, 8.4 - 1.35 * (m === null || m === undefined ? 4 : m)));
    return h('span', { cls: 'r mn-r', 'aria-hidden': 'true' }, SVG('svg', { viewBox: '0 0 40 40' }, [SVG('circle', { cx: 20, cy: 20, r: r * 1.9, fill: 'rgb(' + c + ')', opacity: .2 }), SVG('circle', { cx: 20, cy: 20, r: r, fill: 'rgb(' + c + ')' })]));
  }
  /* un planeta: su disco, con su color; el anillo de Saturno */
  function disco(p) {
    return h('span', { cls: 'r mn-r', 'aria-hidden': 'true' }, SVG('svg', { viewBox: '0 0 40 40' }, [SVG('circle', { cx: 20, cy: 20, r: p === 'Saturn' ? 8.5 : p === 'Jupiter' ? 12 : 10, fill: K.colorPlaneta[p] || '#FFD56A' }),
      p === 'Saturn' ? SVG('ellipse', { cx: 20, cy: 20, rx: 16, ry: 5, fill: 'none', stroke: K.colorPlaneta.Saturn, 'stroke-width': 2, transform: 'rotate(-18 20 20)' }) : null, p === 'Jupiter' ? SVG('path', { d: 'M8.9 16h22.2M8.5 22.5h23', stroke: '#a67a52', 'stroke-width': 1.8, fill: 'none' }) : null]));
  }
  function lunita(fase) { return h('span', { cls: 'r mn-r', 'aria-hidden': 'true' }, K.dibujoLuna(fase, 34)); }
  /* lo que es cada cosa, con los signos de las cartas del cielo: la galaxia, ovalada; la nebulosa, cuadrada; el cumulo, de puntos */
  function signo(tipo) {
    var g = { gal: [['ellipse', { cx: 20, cy: 20, rx: 14, ry: 6.4, transform: 'rotate(-28 20 20)' }], ['circle', { cx: 20, cy: 20, r: 1.9, 'class': 'll' }]], glo: [['circle', { cx: 20, cy: 20, r: 11 }], ['path', { d: 'M20 9v22M9 20h22' }]], pla: [['circle', { cx: 20, cy: 20, r: 7 }], ['path', { d: 'M20 7v6M20 27v6M7 20h6M27 20h6' }]],
      dob: [['circle', { cx: 14.5, cy: 22, r: 6, 'class': 'll' }], ['circle', { cx: 27, cy: 16, r: 3.6, 'class': 'll' }]], neb: [['rect', { x: 9.5, y: 9.5, width: 21, height: 21, rx: 4 }]], vari: [['circle', { cx: 20, cy: 20, r: 11 }], ['circle', { cx: 20, cy: 20, r: 4.5, 'class': 'll' }]],
      abi: [[20, 9], [29.5, 15], [29.5, 26], [20, 31], [10.5, 26], [10.5, 15], [20, 20], [25, 21]].map(function (p) { return ['circle', { cx: p[0], cy: p[1], r: 2, 'class': 'll' }]; }) }, q = { snr: 'neb', cne: 'neb', osc: 'neb', aso: 'abi', ast: 'abi' }[tipo] || tipo;
    return h('span', { cls: 'r mn-r mn-sg', 'aria-hidden': 'true' }, SVG('svg', { viewBox: '0 0 40 40' }, (g[q] || g.abi).map(function (x) { return SVG(x[0], x[1]); })));
  }
  /* la figura de una constelacion, tal como la une la carta, en pequeño: el norte arriba y el este a la izquierda */
  function figurita(ab) {
    var L = K.S.datos.lin[ab] || [], o = K.S.datos.con[ab], R0 = Math.PI / 180, a0 = o.ra * R0, d0 = o.dec * R0, pts = [], tr = L.map(function (l) { return l.map(function (p) {
      var a = p[0] * R0 - a0, d = p[1] * R0, z = 1 + Math.sin(d0) * Math.sin(d) + Math.cos(d0) * Math.cos(d) * Math.cos(a), q = [-2 * Math.cos(d) * Math.sin(a) / z, -2 * (Math.cos(d0) * Math.sin(d) - Math.sin(d0) * Math.cos(d) * Math.cos(a)) / z]; pts.push(q); return q; }); });
    if (!pts.length) return h('span', { cls: 'r mn-r', 'aria-hidden': 'true' }, ic('sparkles'));
    var x = pts.map(function (p) { return p[0]; }), y = pts.map(function (p) { return p[1]; }), x0 = Math.min.apply(0, x), x1 = Math.max.apply(0, x), y0 = Math.min.apply(0, y), y1 = Math.max.apply(0, y), e = 30 / Math.max(x1 - x0, y1 - y0, .02), f = function (p) { return [(20 + (p[0] - (x0 + x1) / 2) * e).toFixed(1), (20 + (p[1] - (y0 + y1) / 2) * e).toFixed(1)]; };
    return h('span', { cls: 'r mn-r mn-fg', 'aria-hidden': 'true' }, SVG('svg', { viewBox: '0 0 40 40' }, tr.map(function (l) { return SVG('path', { d: 'M' + l.map(function (p) { return f(p).join(' '); }).join('L') }); }).concat(pts.map(function (p) { var q = f(p); return SVG('circle', { cx: q[0], cy: q[1], r: 1.7 }); }))));
  }
  /* una lista de lineas que son frases del modulo: los datos de una ficha */
  function puntos(l, i) { return h('ul', { cls: 'puntos' }, l.map(function (x) { return h('li', {}, [ic(i || 'dot'), h('span', { txt: G.limpio(x) })]); })); }
  /* lo que pinta cielo.js (fichas, curiosidades, el sistema solar, Teide 1), con los colores del modo (modos-cielo.css) y sin sus emojis, como en
     las demas paginas; tambien lo que escriba despues */
  var EMOJI = /^[\p{Extended_Pictographic}\uFE0F\u200D]+\s+(?=\S)/u;
  /* los botones de correr y parar de cielo.js son dos letras (▶ y ❚❚), y en algun movil la primera sale como un emoji: aqui, el dibujo */
  function mando(t) { var k = t.nodeValue === '▶' ? 'play' : t.nodeValue === '❚❚' ? 'pause' : ''; if (k) t.parentNode.replaceChild(ic(k), t); return !!k; }
  function sinEmojis(e) { var w = D.createTreeWalker(e, 4), t, l = []; while ((t = w.nextNode())) l.push(t); l.forEach(function (x) { if (!mando(x) && EMOJI.test(x.nodeValue)) x.nodeValue = x.nodeValue.replace(EMOJI, ''); }); }
  function fic(ks, cls) { var f = h('div', { cls: 'mn-fic' + (cls ? ' ' + cls : '') }, ks); sinEmojis(f); new MutationObserver(function () { sinEmojis(f); }).observe(f, { childList: true, characterData: true, subtree: true }); return f; }
  function credito() { return typeof window.tgoCreditoMeteo === 'function' ? h('div', { cls: 'mn-cre' }, window.tgoCreditoMeteo('tiempo')) : null; }

  /* ── EL SITIO DE OBSERVACION ── uno de los siete de «Dónde ir». Solo su nombre y su punto: se calcula para Izaña igual (de un sitio a otro
     de la isla cambian unos minutos), y va en el recuerdo del calendario y, si se quiere, en la imagen */
  function lugarDe(id) { var p = id ? U.lugar(id) : null; return p || null; }
  function textoSitio(id) { var s = K.SITIOS.filter(function (x) { return x[0] === id; })[0]; return s ? { n: X('cielo' + s[1]), x: X('cielo' + s[1] + 'Txt') } : null; }
  function sitio() { if (!R.sitio) return null; var p = lugarDe(R.sitio), t = textoSitio(R.sitio); return p && t ? { id: p.id, n: t.n, lat: p.lat, lng: p.lng, p: p } : null; }
  function ponerSitio(id) { R.sitio = id || ''; recordar(); }

  /* ══ 14.1 · ESTA NOCHE ═════════════════════════════════════════════════════════════════════════════════════════════ */
  /* hasta que llega el modulo: el titulo y la espera (o «Probar otra vez») */
  function lista1(c) { if (con()) return true; c.appendChild(G.intro({ t: T('modoCielo'), j: 'frontal', fondo: h('div', { cls: 'mn-fon' }, [h('i'), h('i')]) })); Z.falta(c, 'cielo'); return false; }
  function frase(n) {
    var l = n.sinLuna >= (n.claro.ut - n.oscuro.ut) * 24 - .05 ? T('mnSinLunaToda') : n.sinLuna < .08 ? T('mnConLuna') : T('mnSinLunaDe', { t: juntos(n.tramos.map(function (x) { return tramoH(enDate(x[0]), enDate(x[1])); })) });
    return T('mnCerrada', { a: K.hora(n.oscuro.date), b: K.hora(n.claro.date) }) + (G.zh() ? '' : ' ') + l;
  }
  PINTA.cielo = function (c) {
    if (!lista1(c)) return;
    var n = K.noche(), f = K.S.fecha, t = K.instanteGuia(n), x = K.indiceNoche(n), s = sitio(), hoy = f === K.nocheDeHoy();
    cab(c, { t: nomNoche(f), x: frase(n) }); selector(c, f); sinRed(c);
    var pr = K.eventosAvisados().filter(function (e) { return e.t.getTime() - Date.now() < 48 * 36e5; }); if (pr.length) c.appendChild(lista(pr.map(filaAviso)));   // los avisos de los dos dias de antes, arriba del todo
    cuadro(c, { t: X('cieloTitulo'), s: aHacia(t, 180), a: T('mnCarta'), cls: 'gran', f: function () { irCarta(null, hoy && K.esDeAhora({}, t) ? null : t, { az: 180, alt: 34 }); }, pinta: function (cv, dpr) { cieloEn(cv, dpr, t, { az: 180, alt: 31, fov: 74 }); } });
    c.appendChild(ops([
      { id: 'donde', i: 'map-pin', t: T('mnPunto'), s: s ? s.n : T('mnElegirZona'), f: irA('cidonde') },
      { id: 'nubes', i: 'cloud-moon', t: T('mnVisibilidad'), s: x.nubes === null ? T('mnSinParte') : guion([X('cieloIndice' + x.palabra), X('cieloIndiceDe', { n: x.valor })]), f: irA('cinubes') },
      { id: 'fecha', i: 'calendar-days', t: T('mnOtraFecha'), s: T('mnOtraFechaX'), f: irA('cinoche') }]));
    c.appendChild(h2(T('mnQueSeVe'))); c.appendChild(lista(queSeVe(n, t)));
    c.appendChild(h2(T('mnMas'))); c.appendChild(lista(masCielo(n)));
    c.appendChild(chips([{ id: 'rojo', i: 'flashlight', t: X('cieloRojo'), si: !!K.S.rojo, f: function () { K.rojo(!K.S.rojo); pintar(false); } }, window.v19TourCielo ? { id: 'visita', i: 'user-round', t: T('mnVisita'), f: function () { window.v19TourCielo(); } } : null].filter(Boolean), 'dos'));
    if (K.S.rojo) c.appendChild(brillo());
    c.appendChild(vivo(pie({ t: T('mnVerAhora'), i: 'telescope', f: nada }), 'ahora'));
  };
  function brillo() { return h('label', { cls: 'mn-bri' }, [h('span', { txt: X('cieloRojoBrillo') }), K.controlBrillo('mn-rg')]); }
  /* lo que se ve esa noche, de lo mas facil a lo menos */
  function queSeVe(n, t) {
    var l = [], P = K.paradasGuia(n), pl = K.planetasNoche(n), ve = pl.filter(function (p) { return p.niv === 1; }), mj = K.mejoresNoche(n), vl = K.viaLacteaNoche(n), ll = lluviaDe(n);
    if (P.length) l.push(fila({ id: 'guia', k: 'guia', i: 'headphones', rc: 'mn-oro', t: X('cieloGuiaNoche'), s: T('mnParadas', { n: P.length }), f: irA('ciguia') }));
    l.push(fila({ id: 'luna', k: 'luna', r: lunita(n.fase), t: X('cieloLuna'), s: guion([K.nombreFase(n.fase), X('cieloIluminada', { p: G.num(n.ilum * 100) })]), f: irA('ciluna') }));
    l.push(fila({ id: 'planetas', k: 'planetas', r: pl.length ? disco(pl[0].p) : null, i: 'circle-dot', t: X('cieloPlanetas'), s: ve.length ? juntos(ve.map(function (p) { return K.nombreCuerpo(p.p); })) : pl.length ? T('mnConPrismas') : T('mnNingunoArriba'), f: irA('ciplanetas') }));
    if (ll) l.push(fila({ id: 'lluvia', k: 'lluvia', i: 'sparkles', t: X('cieloEvLluvia', { n: K.nombreLluvia(ll.l.id) }), s: T('mnActiva', { f: K.dia(ll.t) }), f: irA('cilluvia', { id: apunta(ll) }) }));
    l.push(fila({ id: 'satelites', k: 'satelites', i: 'satellite', t: X('cieloCalSatelites'), s: fraseSat(n), f: irA('cisat') }));
    if (mj[1].length) l.push(fila({ id: 'mejores', k: 'mejores', i: 'binoculars', t: X('cieloMejores'), s: juntos(mj[1].slice(0, 2).map(nombreMejor)), f: irA('cimejor') }));
    l.push(fila({ id: 'via', k: 'via', i: 'mn-via', t: X('cieloViaLactea'), s: fraseVia(n, vl), f: irA('civia') }));
    return l;
  }
  function nombreMejor(m) { return m.k === 'dob' ? K.nombreDoble(m.o) : K.nombreObjeto(m.o) || K.designacionObjeto(m.o); }
  function fraseSat(n) {
    var d = K.S.sat.datos; if (!d) return K.S.sat.fallo ? X('cieloSatSinDatos') : T('mhCargando');
    var v = K.ventanaNoche(n.fecha); if (v && !K.satVivos(v[0]).length) return T('mnSinPrediccion');
    var p = K.pasosNoche(n.fecha).filter(function (q) { return q.fin.t.getTime() > Date.now(); });
    return p.length ? T('mnPasa', { s: nombreCorto(p[0].s), h: K.hora(p[0].ini.t) }) : T('mnNoPasa');
  }
  /* «Estación Espacial Internacional (ISS)» no cabe en una linea: sin el parentesis */
  function nombreCorto(s) { return K.nombreSat(s).replace(/\s*[(（][^)）]*[)）]\s*$/, ''); }
  function fraseVia(n, vl) { return vl.mejor ? X('cieloVisibleDeA', { a: K.hora(enDate(vl.desde)), b: K.hora(enDate(vl.hasta)) }) : vl.motivo === 'luna' ? T('mnViaLuna') : T('mnViaBaja'); }
  /* la lluvia que esta activa esa noche, con la ficha de su maximo (el de este año o el que toca) */
  function lluviaDe(n) {
    var lon = window.Astronomy.SunPosition(window.Astronomy.MakeTime((n.oscuro.ut + n.claro.ut) / 2)).elon, d = function (l) { return Math.abs((lon - l + 540) % 360 - 180); };
    var l = (K.S.datos.lluvias || []).filter(function (q) { return q.ini <= q.fin ? lon >= q.ini && lon <= q.fin : lon >= q.ini || lon <= q.fin; }).sort(function (a, b) { return d(a.l) - d(b.l); })[0]; if (!l) return null;
    return maximoDe(l, n.ocaso.date);
  }
  /* su maximo mas cercano a una fecha: el calendario empieza hoy, y una que ya paso de su maximo saldria con el del año que viene */
  var MAXIMOS = {};
  function maximoDe(l, cerca) {
    var k = l.id + K.fechaLocal(cerca).slice(0, 7); if (MAXIMOS[k]) return MAXIMOS[k];
    var t = K.cuandoLonSolar(l.l, new Date(cerca.getTime() - 60 * 864e5), 130); return (MAXIMOS[k] = t ? K.eventoLluvia(l, t) : null);
  }
  function masCielo(n) {
    var ahora = new Date(), e = K.eventos().filter(function (q) { return /^(lluvia|eclipse)/.test(q.tipo) && K.tramoEvento(q)[1] > ahora; })[0], av = K.eventosAvisados().length;
    return [
      fila({ id: 'apunta', k: 'apunta', i: 'smartphone', t: X('cieloApunta'), s: T('mnApuntaS'), f: irA('ciapunta') }),
      fila({ id: 'sol', k: 'sol', i: 'sunset', t: X('cieloOscuridad'), s: guion([X('cieloPuestaSol') + ' ' + K.hora(n.ocaso.date), X('cieloSalidaSol') + ' ' + K.hora(n.orto.date)]), f: irA('cisol') }),
      fila({ id: 'calendario', k: 'calendario', i: 'calendar-days', t: T('mnCalendario'), s: e ? guion([K.tituloEvento(e), K.dia(e.t)]) : null, f: irA('cicalendario') }),
      fila({ id: 'catalogo', k: 'catalogo', i: 'book-open', t: T('mnCatalogo'), s: T('mnCatalogoS'), f: irA('cicatalogo') }),
      av ? fila({ id: 'avisos', k: 'avisos', i: 'bell-ring', t: X('cieloMisAvisos'), s: T('mnAvisosN', { n: av }), f: irA('ciavisos') }) : null,
      fila({ id: 'teide1', k: 'teide1', i: 'star', t: X('cieloT1Tit'), f: irA('citeide1') })].filter(Boolean);
  }

  /* ══ ELEGIR LA NOCHE ═══ un mes, con la Luna de verdad de cada noche y un punto en las que hay una lluvia o un eclipse */
  function mesMas(m, k) { var a = m.split('-').map(Number), d = new Date(Date.UTC(a[0], a[1] - 1 + k, 15)); return d.toISOString().slice(0, 7); }
  function delDia(f) {   // lo señalado de una noche: las lluvias en su mejor noche; los eclipses, la noche (o el dia) en que se ven
    return K.eventos().filter(function (e) { return e.tipo === 'lluvia' ? e.fn === f : e.tipo === 'eclipseSol' ? K.fechaLocal(e.t) === f : e.tipo === 'eclipseLuna' ? nocheDelEvento(e) === f : false; });
  }
  function nocheDelEvento(e) { return e.fn || (K.partes(e.t).hour < 12 && e.tipo !== 'eclipseSol' ? K.sumarDias(K.fechaLocal(e.t), -1) : K.fechaLocal(e.t)); }
  PINTA.cinoche = function (c, p) {
    if (!lista1(c)) return;
    var A = window.Astronomy, f = K.S.fecha, hoy = K.nocheDeHoy(), m = p.mes || f.slice(0, 7), este = hoy.slice(0, 7), n = K.noche();
    cab(c, { t: T('mnElijaNoche'), x: T('mnElijaNocheX') });
    var ms = {}; K.eventos().forEach(function (e) { if (/^(lluvia|eclipse)/.test(e.tipo)) { var q = nocheDelEvento(e); (ms[q] = ms[q] || []).push(e); } });
    var gira = function (k) { return function () { p.mes = mesMas(m, k); pintar(false); }; }, d1 = K.instanteLocal(m + '-01', 12, 0), vacios = (d1.getUTCDay() + 6) % 7, dias = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5), 0)).getUTCDate(), ce = [];
    for (var i = 0; i < 7; i++) ce.push(h('span', { cls: 'ds', 'aria-hidden': 'true', txt: K.fmt(new Date(Date.UTC(2027, 1, 1 + i, 12)), { weekday: 'narrow' }) }));
    for (i = 0; i < vacios; i++) ce.push(h('span', { 'aria-hidden': 'true' }));
    for (i = 1; i <= dias; i++) {
      var q = m + '-' + (i < 10 ? '0' : '') + i, fase = A.MoonPhase(A.MakeTime(K.instanteLocal(K.sumarDias(q, 1), 0, 0))), ev = ms[q];
      ce.push(bt({ cls: 'di' + (q === hoy ? ' hoy' : ''), 'data-k': 'd' + i, 'data-dia': q, 'aria-pressed': String(q === f), 'aria-label': guion([K.dia(K.instanteLocal(q, 12, 0)), K.nombreFase(fase)].concat((ev || []).map(K.tituloEvento))), toque: (function (d) { return function () { p.mes = m; K.cambiarFecha(d); }; })(q) }, [h('b', { txt: String(i) }), K.dibujoLuna(fase, 20), ev ? h('i', { cls: 'pu' }) : null]));
    }
    c.appendChild(tarjeta('mn-mes', [h('div', { cls: 'cab' }, [bt({ cls: 'mo-ib', 'data-k': 'm-ant', 'data-op': 'mes-antes', disabled: m <= mesMas(este, -12), 'aria-label': T('mhMesAntes'), toque: gira(-1) }, ic('chevron-left')), h('h2', { 'aria-live': 'polite', txt: K.mesAnio(d1) }), bt({ cls: 'mo-ib', 'data-k': 'm-sig', 'data-op': 'mes-luego', disabled: m >= mesMas(este, 35), 'aria-label': T('mhMesLuego'), toque: gira(1) }, ic('chevron-right'))]), h('div', { cls: 'gri' }, ce)]));
    if (f !== hoy || m !== este) c.appendChild(chips([{ id: 'hoy', i: 'rotate-ccw', t: X('cieloEstaNoche'), f: function () { p.mes = ''; K.cambiarFecha(hoy); } }]));
    c.appendChild(h2(nomNoche(f, true))); c.appendChild(ayuda(frase(n)));
    c.appendChild(lista([fila({ r: lunita(n.fase), t: K.nombreFase(n.fase), s: X('cieloIluminada', { p: G.num(n.ilum * 100) }), k: 'luna', id: 'luna', f: irA('ciluna') })].concat(delDia(f).map(filaEvento))));
    c.appendChild(pie({ t: f === hoy ? T('mnVerEstaNoche') : T('mnVerNoche'), f: function () { if (Z.pila().length > 1) volver(); else ver('cielo'); } }));
  };

  /* ══ VISIBILIDAD Y NUBES ═══ el indice de siempre, las nubes por horas, y el frio y el viento de arriba */
  function colorNota(v) { return v >= 7 ? 'i-b' : v >= 5 ? 'i-o' : 'i-m'; }
  PINTA.cinubes = function (c) {
    if (!lista1(c)) return;
    var n = K.noche(), f = K.S.fecha, x = K.indiceNoche(n), hoy = f === K.nocheDeHoy();
    cab(c, { t: T('mnVisibilidad'), x: T('mnVisX') }); selector(c, f); sinRed(c);
    c.appendChild(tarjeta('mn-ind ' + colorNota(x.valor), [h('div', { cls: 'g' }, [V0.anillo(x.valor, 10, String(x.valor)), h('div', { cls: 't' }, [h('h2', { txt: X('cieloIndice' + x.palabra) }), h('p', { txt: X('cieloIndice') + ': ' + X('cieloIndiceDe', { n: x.valor }) })])]),
      puntos([K.T('IndiceNoche', { t: K.duracion(x.oscuro * 60) }), K.T('IndiceSinLuna', { t: K.duracion(x.sinLuna * 60), p: G.num(x.frac * 100) }), x.frac < .995 ? K.T('IndiceLunaIlum', { p: G.num(x.ilum * 100) }) : null, x.nubes === null ? K.T('IndiceSinNubes') : K.T('IndiceNubes', { p: G.num(x.nubes) })].filter(Boolean)),
      bt({ cls: 'mo-chp', 'data-op': 'como', 'data-k': 'como', toque: function () { hoja(T('mnComoIndice'), [h('p', { txt: X('cieloIndiceComo') })]); } }, [ic('info'), h('span', { txt: T('mnComoIndice') })])]));
    var hs = horasNubes(n);
    if (hs) {
      c.appendChild(h2(X('cieloNubes')));
      var med = function (g) { return G.num(hs.reduce(function (s, q) { return s + g(q); }, 0) / hs.length) + '\u00a0%'; };
      c.appendChild(tarjeta('mn-nub', [h('ol', { cls: 'mo-hrs', tabindex: 0, 'aria-label': X('cieloNubes') }, hs.map(function (q) { var a = Math.max(q.m, q.a); return h('li', { 'aria-label': X('cieloNubesHora', { h: K.hora(new Date(q.t)), a: a, b: q.b }) }, [h('time', { 'aria-hidden': 'true', txt: K.hora(new Date(q.t)) }), h('span', { cls: 'ba', 'aria-hidden': 'true' }, h('i', { style: 'height:' + Math.max(3, a) + '%' })), h('b', { 'aria-hidden': 'true', txt: a + '\u00a0%' })]); })),
        h('dl', { cls: 'mn-dl' }, [h('div', {}, [h('dt', { txt: X('cieloNubesAltas') }), h('dd', { txt: med(function (q) { return Math.max(q.m, q.a); }) })]), h('div', {}, [h('dt', { txt: X('cieloNubesBajas') }), h('dd', { txt: med(function (q) { return q.b; }) })])])]));
      c.appendChild(ayuda(X('cieloNubesNota')));
    }
    var cu = cumbre(n); if (cu) { c.appendChild(h2(T('mnArriba'))); c.appendChild(lista([fila({ id: 'frio', k: 'frio', i: 'thermometer-snowflake', t: T('mnFrio', { t: cu.t }), s: guion([T('mnALas', { h: cu.h }), T('mhViento', { v: cu.v })]), f: irA('tiempo') })])); }
    if (hs || cu) { var cr = credito(); if (cr) c.appendChild(cr); }
    c.appendChild(h2(T('mnMirarlo'))); if (hoy) c.appendChild(ayuda(X('cieloConsejoCamaras')));
    c.appendChild(h('div', { cls: 'mo-enls' }, [enlace({ u: K.camaras(), t: X('cieloEnlaceCamaras'), i: 'camera' }), enlace({ u: K.aemetTeide, t: X('cieloEnlaceAemetTeide'), i: 'mountain-snow' })]));
    c.appendChild(pie({ t: T('mnCompartirNoche'), i: 'share-2', f: function () { mandar(function () { return K.imagenNoche(n); }, 'tenerife-go-' + n.fecha); } }));
  };
  function horasNubes(n) { if (!K.S.nubes) return null; var a = n.oscuro.date.getTime() - 18e5, b = n.claro.date.getTime(), l = K.S.nubes.filter(function (q) { return q.t >= a && q.t <= b; }); return l.length < 3 ? null : l; }
  /* lo mas frio de la noche arriba, con su viento: de la prevision de «El tiempo», la de El Teide, si llega a esa noche */
  function cumbre(n) {
    var z = Z.cumbre(); if (!z) return null;
    var a = n.ocaso.date.getTime(), b = n.orto.date.getTime(), l = z.horas.filter(function (q) { return q.t >= a && q.t <= b; }); if (l.length < 6) return null;
    var m = l.reduce(function (x, y) { return y.temp < x.temp ? y : x; }); return { t: Math.round(m.temp) + '°', h: K.hora(new Date(m.t)), v: z.viento(m.wind) };
  }
  /* una imagen (un lienzo), a guardar o a compartir desde el movil */
  function mandar(hacer, nombre) {
    var cv; try { cv = hacer(); } catch (e) { console.warn('[modos] cielo', e); } if (!cv) { U.aviso(X('cieloCapturaNo')); return Promise.resolve('fallo'); }
    return new Promise(function (ok, mal) { cv.toBlob(function (b) { if (b) ok(b); else mal(new Error('blob')); }, 'image/png'); }).then(function (b) { return K.compartirFichero(b, nombre + '.png', X('cieloTitulo')); })
      .then(function (r) { if (r === 'descargado') U.aviso(X('cieloCapturaLista')); return r; }, function () { U.aviso(X('cieloCapturaNo')); return 'fallo'; });
  }

  /* ══ SOL Y OSCURIDAD ═══ y las horas para fotos */
  PINTA.cisol = function (c) {
    if (!lista1(c)) return;
    var n = K.noche(), f = K.S.fecha, ho = K.horasFotos(n), a = n.ocaso.ut, w = n.orto.ut - a, pc = function (u) { return (Math.max(0, Math.min(1, (u - a) / w)) * 100).toFixed(2) + '%'; }, tramo = function (x, y, k) { return h('i', { cls: k, style: 'left:' + pc(x) + ';right:calc(100% - ' + pc(y) + ')' }); };
    cab(c, { t: X('cieloOscuridad'), x: T('mnSolX') }); selector(c, f);
    var eje = []; for (var u = Math.ceil(a * 24) / 24; u <= n.orto.ut; u += 1 / 24) { var d = enDate(u + 1e-7), q = K.partes(d); if (q.minute === 0 && q.hour % 3 === 0) eje.push(h('span', { style: 'left:' + pc(u), txt: K.hora(d) })); }
    c.appendChild(tarjeta('mn-lin', [h('div', { cls: 'li', 'aria-hidden': 'true' }, [tramo(n.oscuro.ut, n.claro.ut, 'os')].concat(n.lunaArriba.map(function (x) { return tramo(x[0], x[1], 'lu'); }))), h('div', { cls: 'ej', 'aria-hidden': 'true' }, eje),
      h('ul', { cls: 'le', 'aria-hidden': 'true' }, [['cr', 'cieloLeyCrepusculo'], ['os', 'cieloLeyNoche'], ['lu', 'cieloLeyLuna']].map(function (x) { return h('li', {}, [h('i', { cls: x[0] }), h('span', { txt: X(x[1]) })]); })),
      h('dl', { cls: 'mn-dl' }, [['cieloPuestaSol', K.hora(n.ocaso.date)], ['cieloNocheCerrada', tramoH(n.oscuro.date, n.claro.date)], ['cieloSinLuna', n.sinLuna < .08 ? X('cieloNinguna') : K.duracion(n.sinLuna * 60)], n.sinLuna >= .08 ? ['cieloSinLunaDe', n.tramos.map(function (x) { return tramoH(enDate(x[0]), enDate(x[1])); }).join(' · ')] : null, ['cieloSalidaSol', K.hora(n.orto.date)]].filter(Boolean).map(function (x) { return h('div', {}, [h('dt', { txt: X(x[0]) }), h('dd', { txt: x[1] })]); }))]));
    c.appendChild(ayuda(X('cieloNotaLugar')));
    if (ho) {
      c.appendChild(h2(X('cieloParaFotos')));
      c.appendChild(lista([['doradaT', 'cieloDoradaTarde', 'sunset'], ['azulT', 'cieloAzulTarde', 'moon'], ['azulM', 'cieloAzulManana', 'moon'], ['doradaM', 'cieloDoradaManana', 'sunrise']].map(function (x) { return fila({ i: x[2], t: X(x[1]), d: h('b', { cls: 'gr', txt: tramoH(ho[x[0]][0].date, ho[x[0]][1].date) }) }); }), 'mn-flu'));
      c.appendChild(ayuda(X('cieloFotosNota').replace(/([)）][.。]).*$/, '$1')));   // lo que sigue habla de una tarjeta del panel de siempre
    }
    c.appendChild(fic([K.notaZodiacal(n), K.notaSombra(n)]));
    c.appendChild(ops([{ id: 'nubes', i: 'cloud-moon', t: T('mnVisibilidad'), s: T('mnPrevisionX'), f: irA('cinubes') }, { id: 'via', i: 'mn-via', t: X('cieloViaLactea'), s: fraseVia(n, K.viaLacteaNoche(n)), f: irA('civia') }]));
    c.appendChild(pie({ t: T('mhPuesta'), i: 'sunset', f: Z.puestaDeSol }));
  };

  /* ══ 14.2 · DONDE OBSERVAR ═════════════════════════════════════════════════════════════════════════════════════════ */
  function avisoDe(p) { return p.estado && typeof window.primeraFraseAviso === 'function' ? window.primeraFraseAviso(p) : ''; }
  PINTA.cidonde = function (c) {
    if (!lista1(c)) return;
    var s = sitio(), av = s && avisoDe(s.p);
    /* la foto es de los Roques de García: con otro sitio elegido diria una cosa por otra */
    if (!s || s.id === 'mirador-la-ruleta') { c.appendChild(V0.portada({ p: 'roques-garcia', k: s ? T('mnPunto') : guion([T('mnZonaCumbre'), T('mnPorElegir')]), t: s ? s.n : T('mnDonde') })); c.appendChild(G.dicho(s ? textoSitio(s.id).x : T('mnDondeX'), 'frontal')); } else { cab(c, { t: s.n, x: textoSitio(s.id).x }); }
    if (av) c.appendChild(nota(av, 'triangle-alert', 'mal')); if (s) c.appendChild(ayuda(T('mnDondeX')));
    c.appendChild(ops([
      { id: 'mapa', i: 'map', t: T('mnVerMiradores'), s: T('mnVerMiradoresX'), f: sitiosAlMapa },
      { id: 'nubes', i: 'cloud-moon', t: T('mnPrevision'), s: T('mnPrevisionX'), f: irA('cinubes') },
      { id: 'normas', i: 'shield-check', t: T('mnAcceso'), s: T('mnAccesoX'), f: irA('cinormas') }]));
    if (s) c.appendChild(lista([fila({ id: 'llegar', k: 'llegar', i: 'route', t: T('msIr'), s: T('mdLlegarAquiTxt'), f: function () { llegar(s.p); } }), fila({ id: 'ficha', k: 'ficha', i: 'map-pin', t: T('mvVerFicha'), s: T('mnVerFichaS'), f: function () { U.abrirLugar(s.id); } }), fila({ id: 'quitar', k: 'quitar', i: 'x', t: T('mnQuitarPunto'), f: function () { ponerSitio(''); pintar(true); } })]));
    c.appendChild(h2(T('mnParaPreparar'))); c.appendChild(lista([sinCobertura(),
      fila({ id: 'consejos', k: 'consejos', i: 'backpack', t: X('cieloConsejos'), s: T('mnConsejosS'), f: irA('ciconsejos') }),
      fila({ id: 'fuentes', k: 'fuentes', i: 'globe', t: X('cieloOficiales'), s: T('mnFuentesS'), f: irA('cifuentes') })]));
    c.appendChild(pie({ t: s ? T('mnCambiarMirador') : T('mnElegirMirador'), i: 'map-pin', f: irA('cisitios') }));
  };
  function llegar(p) { M.hoy.cerrar(true); M.dia.trayecto(null, G.punto(p)); }
  /* arriba no hay cobertura en muchos sitios: si el cielo esta guardado en el movil, se dice; si no, tambien */
  function sinCobertura() {
    var x = K.S.cacheListo; if (x === undefined) K.cacheListo().then(function (y) { K.S.cacheListo = y; repintar('cidonde'); });
    return fila({ cls: 'mn-off', i: x === false ? 'download' : x === null ? 'wifi-off' : 'badge-check', rc: x ? 'bien' : x === false ? 'ojo' : null, t: X('cieloOfflineTitulo'), s: x === false ? T('mnSinGuardar') : X(x === undefined ? 'cieloOfflineComprobando' : x ? 'cieloOfflineListo' : 'cieloOfflineNo') });
  }
  function losSitios() { return K.SITIOS.map(function (s) { var p = lugarDe(s[0]); return p ? { id: s[0], p: p, n: X('cielo' + s[1]), x: X('cielo' + s[1] + 'Txt'), av: avisoDe(p) } : null; }).filter(Boolean); }
  function icoSitio(id) { return id === 'museo-ciencia-cosmos' ? 'landmark' : id === 'observatorio' ? 'telescope' : id === 'sendero-guajara' ? 'footprints' : 'mountain'; }
  function sitiosAlMapa() {
    Z.alMapa({ t: X('cieloSitios'), s: T('mnToqueMirador'), ps: losSitios().map(function (s) { return { lat: s.p.lat, lng: s.p.lng, i: icoSitio(s.id), t: corto(s.p), a: s.n, si: s.id === R.sitio, f: function () { ver('cisitios'); unSitio(s); } }; }) });
  }
  PINTA.cisitios = function (c) {
    if (!lista1(c)) return;
    cab(c, { t: T('mnElijaMirador'), x: X('cieloSitiosFuente') });
    c.appendChild(lista(losSitios().map(function (s) { return fila({ id: s.id, k: s.id, i: icoSitio(s.id), t: s.n, s: s.x, e: s.av ? h('span', { cls: 'mo-eti mal', txt: s.av }) : s.id === R.sitio ? h('span', { cls: 'mo-eti bien', txt: T('mnElegido') }) : null, f: function () { unSitio(s); } }); }), 'mn-sit'));
    c.appendChild(ayuda(X('cieloRutaPaneles')));
    c.appendChild(pie({ t: T('mnVerMiradores'), i: 'map', f: sitiosAlMapa }));
  };
  function unSitio(s) {
    var ya = s.id === R.sitio;
    hoja(s.n, [s.av ? nota(s.av, 'triangle-alert', 'mal') : null, h('p', { txt: s.x }), h('div', { cls: 'mo-enls' }, [bt({ cls: 'mo-enl', 'data-op': 'llegar', toque: function () { cerrarHoja(); llegar(s.p); } }, [ic('route'), h('span', { txt: T('msIr') }), ic('chevron-right', 'mo-fl')]), bt({ cls: 'mo-enl', 'data-op': 'ficha', toque: function () { cerrarHoja(); U.abrirLugar(s.id); } }, [ic('map-pin'), h('span', { txt: T('mvVerFicha') }), ic('chevron-right', 'mo-fl')])])],
      [bt({ cls: 'mo-si', 'data-op': 'elige', txt: ya ? T('mnQuitarPunto') : T('mnDesdeAqui'), toque: function () { ponerSitio(ya ? '' : s.id); cerrarHoja(); if (ya) pintar(false); else if (Z.pila().indexOf('cidonde') >= 0) ver('cidonde'); else volver(); } })]);
  }
  PINTA.cinormas = function (c) {
    if (!lista1(c)) return;
    cab(c, { t: T('mnAcceso'), x: T('mnNormasX') });
    var av = Z.avisosDe(), ps = losSitios().filter(function (s) { return s.av; });
    c.appendChild(lista([
      fila({ id: 'avisos', k: 'avisos', i: av.length ? 'triangle-alert' : 'shield-check', rc: av.length ? 'mal' : 'bien', t: T('modoAvisos'), s: av.length ? T('mnHayAvisos', { n: av.length }) : T('mnSinAvisos'), f: irA('avisos') }),
      fila({ id: 'carreteras', k: 'carreteras', i: 'car', t: T('mhCarreteras'), s: T('mnCarreterasS'), f: irA('carreteras') })].concat(ps.map(function (s) { return fila({ id: s.id, k: s.id, i: 'triangle-alert', rc: 'ojo', t: s.n, s: s.av, f: function () { unSitio(s); } }); }))));
    c.appendChild(h2(X('cieloNormas'))); c.appendChild(tarjeta('', [puntos([1, 2, 3, 4].map(function (i) { return X('cieloNorma' + i); }), 'check')]));
    c.appendChild(ayuda(X('cieloNormasFuente'))); c.appendChild(h('div', { cls: 'mo-enls' }, [enlace({ u: K.prug, t: X('cieloEnlacePrug'), i: 'book-open' })]));
    c.appendChild(pie({ t: T('mnElegirMirador'), i: 'map-pin', f: irA('cisitios') }));
  };
  PINTA.ciconsejos = function (c) {
    if (!lista1(c)) return;
    cab(c, { t: X('cieloConsejos') });
    c.appendChild(tarjeta('', [puntos(['cieloConsejo1', 'cieloConsejoCamaras', 'cieloConsejo2', 'cieloConsejo3', 'cieloConsejo4', 'cieloConsejo5', 'cieloConsejo6'].map(function (k) { return X(k); }), 'check')]));
    c.appendChild(h('div', { cls: 'mo-enls' }, [enlace({ u: K.aemetTeide, t: X('cieloEnlaceAemetTeide'), i: 'mountain-snow' }), enlace({ u: K.camaras(), t: X('cieloEnlaceCamaras'), i: 'camera' })]));
    c.appendChild(nota(X('cieloAvisoSol'), 'sun', 'mal'));
    c.appendChild(h2(X('cieloEquipo'))); [[1, 'EquipoOjo'], [2, 'EquipoPrismaticos'], [3, 'EquipoTelescopio']].forEach(function (x) { c.appendChild(tarjeta('mn-eq', [nivel(x[0]), h('p', { txt: X('cielo' + x[1]).replace(/\s*[(（][^()（）]*[)）](?=[.。]?$)/, '') })])); });   // sin el «(más arriba)» del panel de siempre
    c.appendChild(h2(X('cieloPorQue'))); c.appendChild(tarjeta('mn-txt', ['PorQueTxt', 'BrilloCielo', 'LeyCielo', 'Starlight'].map(function (k) { return h('p', { txt: X('cielo' + k) }); })));
    c.appendChild(pie({ t: T('mnElegirMirador'), i: 'map-pin', f: irA('cisitios') }));
  };
  PINTA.cifuentes = function (c) {
    if (!lista1(c)) return;
    cab(c, { t: X('cieloOficiales') }); var F = K.FUENTES, en = function (l) { return h('div', { cls: 'mo-enls' }, l.map(function (x) { return enlace({ u: x[1], t: X('cielo' + x[0]), i: 'globe' }); })); };
    c.appendChild(en(F.oficiales)); c.appendChild(h2(X('cieloCometasSatelites'))); c.appendChild(tarjeta('mn-txt', [h('p', { txt: X('cieloCometasTxt') }), h('p', { txt: X('cieloSatelitesTxt') })])); c.appendChild(en(F.calendario)); c.appendChild(ayuda(X('cieloNotaCalendario')));
    c.appendChild(h2(X('cieloCreditos'))); c.appendChild(tarjeta('mn-txt', [h('p', { txt: X('cieloCreditosTxt') })])); c.appendChild(en(F.creditos));
  };

  /* ══ 14.3 · LA NOCHE GUIADA ════════════════════════════════════════════════════════════════════════════════════════════
     Las paradas, los textos y la voz son los de cielo.js. Antes de empezar, el cielo entero con las paradas numeradas; despues, una a una,
     con la carta mirando a cada una (se mueve con el dedo), «Llévame» y la voz, que pasa sola de una a otra o espera al dedo. */
  var GU = { va: false, i: 0, P: null, t: null, de: '' };
  function guia() {
    var n = K.noche(), k = K.S.fecha + U.idioma() + (K.S.sat.datos ? K.S.sat.datos.obtenido : '');
    if (K.vozViva()) { GU.P = K.VOZ.P; GU.t = K.VOZ.tg; GU.de = k; }
    /* en marcha no cambian: la hora corre, y una parada de mas o de menos las descolocaria */
    else if (!GU.va || GU.de !== k || !GU.P) { GU.P = K.paradasGuia(n); GU.t = K.instanteGuia(n); GU.de = k; if (GU.i >= GU.P.length) { GU.i = 0; GU.va = false; } }
    return GU.P;
  }
  function nomParada(p) { return p.nombre + (p.des && p.des !== p.nombre && p.clave !== 'paso' && p.clave !== 'lluvia' ? ' · ' + p.des : ''); }
  function donde(p) { return X('cieloVozDonde', { r: K.hacia(p.h.az), n: Math.round(p.h.alt) }); }
  function icoParada(p) { return p.clave === 'luna' ? lunita(K.noche().fase) : p.clave === 'planeta' ? disco(p.p) : p.clave === 'estrella' ? estrella(p.sel.rec.m, p.sel.rec.bv) : p.clave === 'objeto' ? signo(p.sel.k === 'dob' ? 'dob' : p.sel.rec.t) : p.clave === 'via' ? h('span', { cls: 'r' }, ic('mn-via')) : h('span', { cls: 'r' }, ic(p.clave === 'paso' ? 'satellite' : 'sparkles')); }
  PINTA.ciguia = function (c) {
    if (!lista1(c)) return;
    var P = guia(), f = K.S.fecha; if (!P.length) { cab(c, { t: X('cieloGuiaNoche'), x: X('cieloGuiaNada') }); selector(c, f); c.appendChild(pie({ t: T('mnOtraFecha'), i: 'calendar-days', f: irA('cinoche') })); return; }
    if (GU.va) { parada(c, P); return; }
    cab(c, { t: X('cieloGuiaNoche'), x: T('mnGuiaX') }); selector(c, f);
    cuadro(c, { t: T('mnParadas', { n: P.length }), s: T('mnDesdeLas', { h: K.hora(GU.t) }), cls: 'todo', a: T('mnTodoElCielo'), pinta: function (cv, dpr) { cieloEn(cv, dpr, GU.t, { cenital: true, fov: 206, az: 180, nombres: false, profundo: false, mudo: true }, function (g, en) { numeros(g, en, dpr, P); }); } });
    c.appendChild(lista(P.map(function (p, i) { return fila({ id: 'p' + i, k: 'p' + i, r: icoParada(p), t: (i + 1) + '. ' + nomParada(p), s: guion([p.sub, p.t && p.clave !== 'paso' ? K.hora(p.t) : '']), f: function () { aParada(i); } }); })));
    var v = K.vozHay();
    c.appendChild(conVivos(ops([v !== null ? { id: 'leer', i: 'volume-2', t: T('mnEscuchar'), s: v ? T('mnEscucharX') : T('mnSinVoz'), f: v ? nada : function () { hoja(T('mnEscuchar'), [h('p', { txt: X('cieloVozSinVoz') })]); } } : null,
      { id: 'brujula', i: 'compass', t: T('mnPreparar'), s: T('mnPrepararX'), f: nada }, { id: 'noche', i: 'calendar-days', t: T('mnOtraFecha'), s: T('mnOtraFechaX'), f: irA('cinoche') }]), { leer: v ? 'leer' : '', brujula: 'comprobar' }));
    c.appendChild(ayuda(T('mnGuiaNota')));
    c.appendChild(pie({ t: T('mnEmpezar'), i: 'play', f: function () { aParada(0); } }));
  };
  /* los numeros de las paradas en el cielo entero: cada uno en su sitio; si dos se pisan, se apartan, con una raya hasta el punto */
  function numeros(g, en, dpr, P) {
    var L = P.map(function (p, i) { var q = en(p.h.alt, p.h.az); return q ? { x: q[0], y: q[1], x0: q[0], y0: q[1], n: i + 1 } : null; }).filter(Boolean), R1 = 12 * dpr, W = g.canvas.width, A1 = g.canvas.height;
    for (var k = 0; k < 60; k++) L.forEach(function (a, i) { L.forEach(function (b, j) { if (j <= i) return; var dx = b.x - a.x || .3, dy = b.y - a.y || .3, d = Math.hypot(dx, dy), m = (2 * R1 + 4 * dpr - d) / 2; if (m <= 0) return; a.x -= dx / d * m; a.y -= dy / d * m; b.x += dx / d * m; b.y += dy / d * m; }); a.x = Math.max(R1, Math.min(W - R1, a.x)); a.y = Math.max(R1, Math.min(A1 - R1 - 44 * dpr, a.y)); });
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 ' + 13 * dpr + 'px system-ui, sans-serif';
    L.forEach(function (a) {
      if (Math.hypot(a.x - a.x0, a.y - a.y0) > 3 * dpr) { g.strokeStyle = 'rgba(245,199,107,.8)'; g.lineWidth = 1.2 * dpr; g.beginPath(); g.moveTo(a.x0, a.y0); g.lineTo(a.x, a.y); g.stroke(); g.fillStyle = '#F5C76B'; g.beginPath(); g.arc(a.x0, a.y0, 2.4 * dpr, 0, 7); g.fill(); }
      g.fillStyle = '#F5C76B'; g.beginPath(); g.arc(a.x, a.y, R1, 0, 7); g.fill(); g.fillStyle = '#10131f'; g.fillText(String(a.n), a.x, a.y + .5 * dpr);
    });
  }
  function aParada(i) {
    var P = guia(), otra = i !== GU.i || !GU.va; GU.va = true; GU.i = Math.max(0, Math.min(P.length - 1, i));
    if (K.VOZ.estado !== 'parado') K.vozParada(GU.i); else if (otra) { pintar(false); Z.panel().scrollTop = 0; foco1(); }
  }
  function foco1() { var t = Z.panel().querySelector('h1'); if (t) try { t.focus({ preventScroll: true }); } catch (e) {} }
  function finGuia() { GU.va = false; GU.i = 0; if (K.VOZ.estado !== 'parado') K.vozParar(); pintar(true); }
  function parada(c, P) {
    var i = GU.i, p = P[i], t = p.t || GU.t, fin = i === P.length - 1;
    c.appendChild(h('div', { cls: 'mn-pas', role: 'img', 'aria-label': X('cieloGuiaParada', { i: i + 1, n: P.length }) }, P.map(function (q, j) { return h('i', { cls: j <= i ? 'ya' : '' }); })));
    c.appendChild(G.intro({ t: nomParada(p), liso: true })); c.appendChild(h('p', { cls: 'mn-que', txt: guion([X('cieloGuiaParada', { i: i + 1, n: P.length }), p.sub]) }));
    var V = null; cuadro(c, { cls: 'vivo', t: donde(p), s: T('mnALas', { h: K.hora(t) }), pinta: function (cv, dpr) {
      if (!V) { V = K.nuevaVista(cv); V.quieto = true; Object.assign(V, mira(p.h, 62, { sel: p.sel })); movible(cv, V, t); }
      V.dpr = dpr; K.pintarCielo(V, t);
    } });
    if (p.que) c.appendChild(h('p', { cls: 'mn-cue', txt: G.limpio(p.que) }));
    c.appendChild(voz());
    c.appendChild(conVivos(ops([{ id: 'llevame', i: 'navigation', t: X('cieloGuiaLlevame'), s: T('mnLlevameX'), f: nada }, { id: 'carta', i: 'map', t: T('mnEnCarta'), s: T('mnEnCartaX'), f: function () { irCarta(p.sel, t); } }, { id: 'mas', i: 'book-open', t: T('mnSaberMas'), s: T('mnSaberMasX'), f: function () { ver('cicosa', { sel: p.sel, t: t }); } }]), { llevame: 'llevame' }));
    c.appendChild(pie({ t: fin ? T('mnTerminar') : T('mnSiguiente'), i: fin ? 'check' : 'arrow-right', f: function () { if (fin) finGuia(); else aParada(i + 1); }, otro: { i: 'arrow-left', t: i ? T('mnAnterior') : T('mnTodas'), f: function () { if (i) aParada(i - 1); else finGuia(); } } }));
  }
  /* la voz: leer, pausa o seguir, y parar; y en que va (la cuenta atras hasta la siguiente) */
  function voz() {
    var v = K.vozHay(), V = K.VOZ, va = V.estado !== 'parado'; if (v === null) return h('span', { hidden: true });
    if (v === false) return nota(X('cieloVozSinVoz'), 'volume-x');
    return h('div', { cls: 'mn-voz' }, [conVivos(chips([{ id: 'leer', i: !va ? 'volume-2' : V.estado === 'pausa' ? 'play' : 'pause', t: X(!va ? 'cieloVozLeer' : V.estado === 'pausa' ? 'cieloVozSeguir' : 'cieloVozPausa'), f: nada }, va ? { id: 'callar', i: 'square', t: X('cieloVozParar'), f: function () { K.vozParar(); } } : null].filter(Boolean)), { leer: 'leer' }),
      h('p', { id: 'mn-cuenta', role: 'status', txt: va ? G.limpio(K.vozEstado()) : V.fallo ? X('cieloVozFallo') : '' }), va ? h('p', { cls: 'mo-ayu', txt: X('cieloVozNota', { s: 20 }) }) : null]);
  }
  function hablar() {
    var V = K.VOZ; if (!K.vozHay()) return;
    if (V.estado === 'pausa') K.vozSeguir(); else if (V.estado !== 'parado') K.vozPausar();
    else { var i = GU.va ? GU.i : 0; GU.va = true; GU.i = i; K.vozEmpezar(); if (i) K.vozParada(i); }
  }
  /* la voz ha pasado a otra parada, o a otro estado: la pagina la sigue */
  var VISTA = '';
  function seguirVoz() {
    var V = K.VOZ, n = V.P ? V.P.length : 0; if (V.estado !== 'parado') { GU.va = true; GU.i = Math.max(0, Math.min(n - 1, V.i)); }
    var k = GU.i + V.estado; if (k === VISTA && V.estado !== 'parado') return; var otra = parseInt(VISTA, 10) !== GU.i; VISTA = k;
    pintar(false); if (otra) Z.panel().scrollTop = 0;
  }
  /* una carta que se mueve con el dedo dentro de una pagina */
  function movible(cv, V, t) {
    var pide = 0, otra = function () { if (!pide) pide = requestAnimationFrame(function () { pide = 0; if (cv.isConnected) K.pintarCielo(V, t); }); };
    K.tocarCielo(cv, function () { return V; }, { girar: function (a, b) { V.az = (V.az - a + 360) % 360; V.alt = Math.max(-5, Math.min(88, V.alt + b)); otra(); }, zoom: function (f) { V.fov = Math.max(14, Math.min(130, V.fov * f)); otra(); },
      tocar: function (s) { if (s) ver('cicosa', { sel: s, t: t }); } });
  }

  /* ══ 14.4 · APUNTE AL CIELO ════════════════════════════════════════════════════════════════════════════════════════
     Lo que hace y lo que pide cada manera, antes de abrirla; la de arriba es la que se viene a buscar: con la brujula, levantando el movil. */
  PINTA.ciapunta = function (c) {
    if (!lista1(c)) return;
    var A = window.Astronomy, ya = new Date(), sol = K.cuerpoHorizonte(A.Body.Sun, A.MakeTime(ya)).alt, n = K.calcularNoche(K.nocheDeHoy()), t = sol < -6 ? ya : K.instanteGuia(n), p = K.paradasGuia(n).filter(function (q) { return !q.t && q.h.alt > 12; })[0];
    cab(c, { t: X('cieloApunta'), x: T('mnApuntaX') });
    cuadro(c, { cls: 'mira', t: p ? p.nombre : X('cieloTitulo'), s: p ? aHacia(t, p.h.az) : null, a: T('mnEjemplo'), pinta: function (cv, dpr) {
      cieloEn(cv, dpr, t, { az: p ? p.h.az : 180, alt: p ? p.h.alt : 40, fov: 48, nombres: false }, function (g, en, d, W, Hh) { g.strokeStyle = 'rgba(245,199,107,.95)'; g.lineWidth = 2 * d; g.beginPath(); g.arc(W / 2, Hh / 2, 30 * d, 0, 7); g.stroke(); });
    } });
    if (sol > -3) c.appendChild(nota(X('cieloAvisoSolBrujula'), 'sun', 'mal'));
    c.appendChild(conVivos(ops([
      { id: 'camara', i: 'camera', t: T('mnCamara'), s: T('mnCamaraX'), f: nada },
      { id: 'brujula', i: 'compass', t: T('mnCalibrar'), s: T('mnCalibrarX'), f: nada },
      { id: 'dedo', i: 'hand', t: T('mnDedo'), s: T('mnDedoX'), f: nada }]), { camara: 'camara', brujula: 'comprobar', dedo: 'amano' }));
    c.appendChild(h2(X('cieloGuiaTitulo'))); c.appendChild(tarjeta('', [puntos([X('cieloGuiaImanes'), X('cieloGuiaOcho'), X('cieloGuiaComprueba')], 'check')]));
    c.appendChild(ayuda(X('cieloGuiaPorQue', { d: G.num(Math.abs(K.declinacion(ya)), 1) }))); c.appendChild(ayuda(X('cieloCamaraAyuda')));
    c.appendChild(vivo(pie({ t: T('mnApuntar'), i: 'smartphone', f: nada }), 'ahora'));
  };

  /* ══ 14.5 · LA CARTA CELESTE ═══════════════════════════════════════════════════════════════════════════════════════
     Su lienzo, el dedo, la noche que corre y lo elegido son los de la pestaña «Mapa» (S.mapa): aqui, sus botones. */
  var CA = null;
  function irCarta(sel, t, mira) {
    if (sel) { K.irAlMapaSel(sel, t); return; }
    var m = K.S.mapa; m.t = t || null; m.porDefecto = !t; m.ahora = false; m.desfase = 0; m.corre = false; m.sel = null; m.rastro = null;
    if (mira) { m.az = mira.az; m.alt = mira.alt; m.fov = mira.fov || 100; m.cenital = false; } ver('cicarta');
  }
  PINTA.cicarta = function (c) {
    if (!lista1(c)) return;
    K.horaPorDefecto(); var m = K.S.mapa, cv = h('canvas', { role: 'img', 'aria-label': X('cieloMapaAria') }), et = h('span', { cls: 'ho' }), rg = h('input', { type: 'range', min: -360, max: 720, step: 5, 'aria-label': X('cieloMapaHora') }), sel = h('div', { cls: 'mn-sel', 'aria-live': 'polite' });
    var hud = function (k, i, a, f) { return bt({ cls: 'mo-ib', 'data-k': 'h-' + k, 'data-op': k, 'aria-label': a, toque: f }, ic(i)); };
    var play = bt({ cls: 'mo-ib', 'data-k': 'h-play', 'data-op': 'corre', toque: function () { m.corre = !m.corre; marcarCarta(); if (m.corre) K.animarMapa(); } }, ic('play'));
    cab(c, { t: T('mnCarta'), x: T('mnCartaX') }); selector(c, K.nocheCarta());
    c.appendChild(h('div', { cls: 'mn-car' }, [cv, h('div', { cls: 'hud' }, [et, h('span', { cls: 'bo' }, [hud('todo', m.cenital ? 'mountain' : 'globe', X(m.cenital ? 'cieloMapaHorizonte' : 'cieloMapaTodo'), function () { m.cenital = !m.cenital; pintar(false); }), hud('lejos', 'minus', X('cieloAlejar'), function () { K.zoomMapa(1.4); }), hud('cerca', 'plus', X('cieloAcercar'), function () { K.zoomMapa(1 / 1.4); })])])]));
    rg.value = m.desfase; rg.addEventListener('input', function () { m.desfase = +rg.value; m.corre = false; marcarCarta(); K.dibujar(); }); rg.addEventListener('change', elegidoEnCarta);
    c.appendChild(h('div', { cls: 'mn-tie' }, [play, rg]));
    var ru = chips([[0, 'N'], [90, 'E'], [180, 'S'], [270, 'O']].map(function (x) { return { id: 'r' + x[1], t: X('cieloRumbo' + x[1]), si: false, f: function () { m.az = x[0]; m.alt = 40; if (m.cenital) { m.cenital = false; pintar(false); return; } K.dibujar(); } }; }), 'mn-ru');
    Array.prototype.forEach.call(ru.children, function (b, i) { b.setAttribute('data-az', i * 90); b.setAttribute('aria-label', X('cieloMirando') + ' ' + X('cieloRumbo' + ['N', 'E', 'S', 'O'][i])); }); c.appendChild(ru);
    var capa = function (k) { return function () { m[k] = !m[k]; c.querySelector('[data-op="' + k + '"]').setAttribute('aria-pressed', String(m[k])); K.dibujar(); }; };
    c.appendChild(chips([{ id: 'lineas', t: X('cieloMapaLineas'), si: !!m.lineas, f: capa('lineas') }, { id: 'nombres', t: X('cieloMapaNombres'), si: !!m.nombres, f: capa('nombres') }, { id: 'profundo', t: X('cieloMapaProfundo'), si: !!m.profundo, f: capa('profundo') }], 'mn-cap'));
    c.appendChild(sel);
    c.appendChild(ops([
      { id: 'rojo', i: 'flashlight', t: K.S.rojo ? T('mnSalirRojo') : X('cieloRojo'), s: K.S.rojo ? T('mnSalirRojoX') : T('mnRojoX'), f: function () { K.rojo(!K.S.rojo); pintar(false); } },
      { id: 'buscar', i: 'search', t: T('mnBuscarT'), s: T('mnBuscarX'), f: function () { ver('cibuscar', { carta: true }); } },
      { id: 'ahora', i: 'rotate-ccw', t: T('mnVolverAhora'), s: T('mnVolverAhoraX'), f: function () { m.t = null; m.ahora = true; m.porDefecto = false; m.desfase = 0; m.corre = false; K.S.fecha = K.nocheDeHoy(); K.S.fechaElegida = false; pintar(false); } }]));
    if (K.S.rojo) c.appendChild(brillo());
    c.appendChild(pie({ t: T('mnPreparaCaptura'), i: 'camera', f: irA('ciguardar') }));
    CA = { sel: sel, play: play, rg: rg, c: c }; m.canvas = cv; m.etiqueta = et; m.rango = rg; m.botonPlay = null; m.caja = null; m.rumbos = Array.prototype.slice.call(ru.children); K.vistaMapa().cv = cv; K.montarMapa(cv);
  };
  function marcarCarta() {
    if (!CA) return; var si = !!K.S.mapa.corre, b = CA.play; b.textContent = ''; b.appendChild(ic(si ? 'pause' : 'play')); b.setAttribute('aria-label', si ? T('mnPararNoche') : X('cieloMapaCorre')); b.setAttribute('aria-pressed', String(si));
  }
  /* lo que se ha tocado en la carta, debajo: que es y donde esta, y lo que se puede hacer con ello */
  function elegidoEnCarta() {
    if (!CA || !CA.sel.isConnected) return; var A = window.Astronomy, s = CA.sel, m = K.S.mapa, t = K.instanteMapa(), sol = K.cuerpoHorizonte(A.Body.Sun, A.MakeTime(t)).alt; s.textContent = '';
    if (sol > -6) s.appendChild(nota(X(sol > 0 ? 'cieloMapaDeDia' : 'cieloMapaCrepusculo'), 'sun'));
    if (!m.sel) { s.appendChild(ayuda(X('cieloMapaToca'))); return; }
    var q = K.cosaDe(m.sel, t), e = K.vectorSel(m.sel, K.instante(t)), a = e ? K.altAzDe(e) : null, ras = !!m.rastro && K.mismoSel(m.rastro, m.sel), conRas = q.tipo !== 'punto' && q.tipo !== 'constelacion' && (q.cuerpo || q.v); BUSCA = { sel: m.sel, t: t };
    s.appendChild(tarjeta('mn-ele', [h('div', { cls: 'cab' }, [icoCosa(q, t), h('div', { cls: 't' }, [h('h2', { 'data-sin-traducir': q.des && q.nombre !== q.des ? null : 'designacion del catalogo', txt: q.nombre }), h('p', { txt: guion([q.nombre !== q.des ? q.des : '', q.tipoTxt, q.con ? X('cieloEnCon', { c: K.nombreCon(q.con) }) : '']) })]), bt({ cls: 'mo-ib', 'data-op': 'suelta', 'aria-label': T('mdQuitar'), toque: function () { m.sel = null; m.rastro = null; K.dibujar(); elegidoEnCarta(); } }, ic('x'))]),
      a ? h('p', { cls: 'do', txt: a.alt > 0 ? X('cieloFichaArriba', { t: K.hora(t), alt: G.num(a.alt), dir: K.hacia(a.az) }) : X('cieloFichaAbajo', { t: K.hora(t) }) }) : null, ras ? h('p', { cls: 'do', txt: X('cieloRecorridoNota', { c: q.nombre }) }) : null,
      conVivos(chips([q.tipo !== 'punto' ? { id: 'mas', i: 'book-open', t: T('mnSaberMas'), f: function () { ver('cicosa', { sel: m.sel, t: t }); } } : null, { id: 'encuentra', i: 'smartphone', t: X('cieloEncuentralo'), f: nada }, conRas ? { id: 'recorrido', i: 'route', t: X(ras ? 'cieloRecorridoQuitar' : 'cieloRecorrido'), si: ras, f: function () { m.rastro = ras ? null : m.sel; K.dibujar(); elegidoEnCarta(); } } : null].filter(Boolean)), { encuentra: 'encuentra' })]));
  }

  /* ══ 14.6 · GUARDAR LA CARTA ═══ la imagen, a su tamaño, tal como va a salir; que lleva debajo lo elige quien la guarda. La ubicacion del
     movil no va nunca: el cielo no la usa. El nombre del lugar, solo si se ha elegido uno y se pide */
  var LLEVA = { fecha: true, lugar: false };
  function laminaCarta() {
    var m = K.S.mapa, t = K.instanteMapa(), s = sitio(), W = 1080, Hh = 1296, V = K.nuevaVista(h('canvas', { width: W, height: Hh })), v0 = K.vistaMapa(), q = m.sel ? K.cosaDe(m.sel, t) : null; V.cv.width = W; V.cv.height = Hh;
    ['az', 'alt', 'fov', 'cenital', 'lineas', 'nombres', 'profundo', 'sel', 'rastro'].forEach(function (k) { V[k] = v0[k]; }); V.quieto = true; V.dpr = W / 360; K.pintarCielo(V, t, 0);
    return K.lienzoCaptura(V, { fecha: t, titulo: q ? q.nombre : X('cieloTitulo'), linea: [LLEVA.lugar && s ? s.n : '', LLEVA.fecha ? X('cieloCapturaDesde', { f: K.dia(t) + ' · ' + K.hora(t) }) : ''].filter(Boolean).join(' · ') });
  }
  PINTA.ciguardar = function (c) {
    if (!lista1(c)) return; var s = sitio(), cv = laminaCarta();
    cab(c, { t: T('mnGuardarT'), x: T('mnGuardarX') });
    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', T('mnVistaPrevia')); c.appendChild(h('div', { cls: 'mn-lam' }, cv));
    var inter = function (o) { return fila({ id: o.id, k: o.id, i: o.i, t: o.t, s: o.s, si: o.si, d: h('span', { cls: 'mn-int', 'aria-hidden': 'true' }), f: o.f }); };
    c.appendChild(lista([
      inter({ id: 'fecha', i: 'clock', t: T('mnFechaHora'), s: LLEVA.fecha ? T('mnIncluidas') : T('mnSinIncluir'), si: LLEVA.fecha, f: function () { LLEVA.fecha = !LLEVA.fecha; pintar(false); } }),
      s ? inter({ id: 'lugar', i: 'map-pin', t: T('mnLugarObs'), s: guion([s.n, LLEVA.lugar ? T('mnIncluido') : T('mnOculto')]), si: LLEVA.lugar, f: function () { LLEVA.lugar = !LLEVA.lugar; pintar(false); } }) : fila({ id: 'lugar', k: 'lugar', i: 'map-pin', t: T('mnLugarObs'), s: guion([T('mnOculto'), T('mnElegirZona')]), f: irA('cisitios') }),
      fila({ id: 'volver', k: 'volver', i: 'arrow-left', t: T('mhCancelar'), s: T('mnVolverCarta'), f: function () { ver('cicarta'); } })]));
    c.appendChild(nota(T('mnNuncaUbicacion'), 'shield-check'));
    c.appendChild(pie({ t: T('mnGuardarImg'), i: 'download', f: function () { mandar(laminaCarta, 'tenerife-go-cielo-' + K.fechaLocal(K.instanteMapa())); } }));
  };

  /* ══ 15.1 · EL CATALOGO ════════════════════════════════════════════════════════════════════════════════════════════ */
  PINTA.cicatalogo = function (c) {
    if (!lista1(c)) return;
    var n = K.noche(), f = K.S.fecha, t = K.instanteGuia(n), N = {}; K.catalogo().forEach(function (x) { N[x.tipo] = (N[x.tipo] || 0) + 1; });
    cab(c, { t: T('mnCatalogo'), x: T('mnCatalogoX') });
    cuadro(c, { t: f === K.nocheDeHoy() ? X('cieloSistemaTitulo') : T('mnSistema'), s: K.diaAnio(t), cls: 'sis', f: irA('cisistema'), pinta: function (cv) { var v = K.S.sis, a = v.sel; v.sel = null; window.TG_CIELO.lienzoSistema(cv, t, v.vista); v.sel = a; } });
    c.appendChild(ops([
      { id: 'planetas', i: 'moon', t: T('mnLunaPlan'), s: T('mnLunaPlanX'), f: irA('ciplanetas') },
      { id: 'figuras', i: 'sparkles', t: T('mnEstCon'), s: T('mnEstConX'), f: irA('cicon') },
      { id: 'lluvias', i: 'calendar-days', t: X('cieloCalLluvias'), s: T('mnLluviasX'), f: irA('cicalendario', { cal: 'lluvia' }) }]));
    var de = function (tipo, k, ico) { return fila({ id: tipo, k: tipo, i: ico, t: X(k), s: X('cieloCatCuenta', { n: N[tipo] }), f: irA('cibuscar', { tipo: tipo }) }); };
    c.appendChild(h2(T('mnPorTipo')));
    c.appendChild(lista([de('estrellas', 'cieloCatEstrellas', 'star'), de('sistemas', 'cieloCatSistemas', 'circle-dot'), de('variables', 'cieloCatVariables', 'activity'), de('cumulos', 'cieloCatCumulos', 'sparkles'), de('nebulosas', 'cieloCatNebulosas', 'cloud'), de('galaxias', 'cieloCatGalaxias', 'mn-gal'),
      fila({ id: 'satelites', k: 'satelites', i: 'satellite', t: X('cieloCalSatelites'), s: T('mnSatS'), f: irA('cisat') }), fila({ id: 'mejores', k: 'mejores', i: 'binoculars', t: X('cieloMejores'), s: T('mnMejoresS'), f: irA('cimejor') })]));
    c.appendChild(pie({ t: T('mnBuscarT'), i: 'search', f: irA('cibuscar') }));
  };

  /* ── BUSCAR ── el filtro y la busqueda son los del catalogo de siempre; y, ademas, el Sol, la Luna, los planetas y los satelites. Si se viene
     de la carta, lo elegido se ve en ella */
  var TIPOS = [['todo', 'CatTodo'], ['estrellas', 'CatEstrellas'], ['sistemas', 'CatSistemas'], ['variables', 'CatVariables'], ['constelaciones', 'CatConstelaciones'], ['cumulos', 'CatCumulos'], ['nebulosas', 'CatNebulosas'], ['galaxias', 'CatGalaxias']], MAXR = 60;
  function selDe(x) { return x.k === 'con' ? { con: x.ab } : x.sel || { k: x.k, rec: x.o, v: x.o.v, nombre: x.nombre, des: x.des }; }
  function icoCat(x) { return x.k === 'con' ? figurita(x.ab) : x.k === 'est' ? estrella(x.o.m, x.o.bv) : x.k === 'var' ? signo('vari') : x.k === 'dob' ? signo('dob') : x.k === 'obj' ? signo(x.o.t) : x.sel.sat ? h('span', { cls: 'r' }, ic('satellite')) : icoCuerpo(x.sel.planeta); }
  function icoCuerpo(p, t) { return p === 'Moon' ? lunita(t ? window.Astronomy.MoonPhase(window.Astronomy.MakeTime(t)) : K.noche().fase) : p === 'Sun' ? h('span', { cls: 'r' }, ic('sun')) : disco(p); }
  function icoCosa(q, t) { return q.cuerpo ? icoCuerpo(q.cuerpo, t) : q.tipo === 'estrella' ? estrella(q.m, q.bv) : q.tipo === 'doble' ? signo('dob') : q.tipo === 'objeto' ? signo(q.rec.t) : q.tipo === 'constelacion' ? figurita(q.ab) : h('span', { cls: 'r' }, ic(q.tipo === 'satelite' ? 'satellite' : 'sparkles')); }
  function subCat(x) {
    return guion([x.nombre && x.nombre !== x.des ? x.des : '', x.k === 'obj' ? K.tipoObjeto(x.o.t) : x.k === 'var' ? K.tipoVar(x.o.tipo) : x.k === 'dob' ? X('cieloTipoDoble') : x.k === 'con' ? X(x.vis === 't' ? 'cieloConVisTotal' : x.vis === 'p' ? 'cieloConVisParcial' : 'cieloConVisNo') : '', x.k && x.k !== 'con' ? K.nombreCon(x.con) : '']);
  }
  PINTA.cibuscar = function (c, p) {
    if (!lista1(c)) return;
    var n = K.noche(), tipo = p.tipo || 'todo', niv = p.nivel || 0, solos = tipo === 'todo' && !niv ? K.buscables().filter(function (x) { return x.sel.planeta || x.sel.sat; }) : [], todo = solos.concat(K.catalogo());
    cab(c, { t: T('mnBuscarT'), x: p.carta ? T('mnBuscarCartaX') : null });
    var inp = h('input', { type: 'search', cls: 'mn-bus', 'data-k': 'busca', placeholder: X('cieloBuscar'), 'aria-label': X('cieloBuscarQue'), autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'search' }), cu = h('p', { cls: 'mo-ayu', role: 'status' }), lis = h('div', { cls: 'mo-lst mn-flu' });
    inp.value = p.q || ''; c.appendChild(h('div', { cls: 'mn-buc' }, [ic('search'), inp]));
    c.appendChild(chips(TIPOS.map(function (x) { return { id: x[0], t: X('cielo' + x[1]), si: tipo === x[0], f: function () { p.tipo = x[0]; pintar(false); } }; }), 'eleg'));
    c.appendChild(chips([0, 1, 2, 3].map(function (x) { return { id: 'niv' + x, t: X(x ? 'cieloNiv' + x : 'cieloCatCualquiera'), si: niv === x, f: function () { p.nivel = x; pintar(false); } }; }).concat([{ id: 'alta', i: 'moon', t: X('cieloCatEstaNoche'), si: !!p.alta, f: function () { p.alta = !p.alta; pintar(false); } }]), 'eleg'));
    var alta = function (x) { var v = x.o && x.o.v; if (!v) { var b = x.sel && x.sel.planeta; if (!b || b === 'Sun') return 0; return cima(b, n).alt; } if (!x.noche || x.nocheDe !== n.fecha) { x.noche = K.maxNoche(n, v); x.nocheDe = n.fecha; } return x.noche.alt; };
    var llena = function () {
      var r = todo.filter(function (x) { return (tipo === 'todo' || x.tipo === tipo) && (!niv || x.niv === niv) && !(x.k === 'con' && x.vis === 'n' && tipo !== 'constelaciones') && K.casaBusqueda(inp.value, x.des, x.nombre + ' ' + x.des + ' ' + (x.con ? K.nombreCon(x.con) : '') + ' ' + (x.o && x.o.n || '')) && (!p.alta || alta(x) >= 20); });
      cu.textContent = r.length ? X('cieloCatCuenta', { n: r.length }) : X('cieloSinResultados'); lis.textContent = '';
      r.slice(0, MAXR).forEach(function (x, i) { lis.appendChild(fila({ id: 'r' + i, k: 'r' + (x.id || x.nombre), r: icoCat(x), t: x.nombre || x.des, s: subCat(x), d: x.niv ? nivel(x.niv) : null, f: function () { var s = selDe(x); if (p.carta) K.irAlMapaSel(s, K.instanteMapa()); else if (x.k === 'con') ver('cifigura', { ab: x.ab }); else ver('cicosa', { sel: s }); } })); });
      if (r.length > MAXR) lis.appendChild(ayuda(X('cieloCatMas', { n: r.length - MAXR })));
    };
    inp.addEventListener('input', function () { p.q = inp.value; llena(); }); llena();
    c.appendChild(cu); c.appendChild(lis); c.appendChild(ayuda(X('cieloNotaNiveles')));
    if (p.foco !== false && !p.tipo && !p.q) { p.foco = false; setTimeout(function () { if (inp.isConnected && una() === 'cibuscar') try { inp.focus({ preventScroll: true }); } catch (e) {} }, 60); }
  };

  /* ── UN ASTRO ── el cielo de esa noche con el en medio, cuando mas alto esta, y su ficha de siempre (los datos, la noche, «¿Sabía que…?» y el
     articulo de Wikipedia). Lo que se ve y lo que no, dicho */
  function cima(b, n) {   // lo mas alto de un cuerpo del sistema solar en la noche, con el Sol ya a −6°
    var A = window.Astronomy, m = null, P = 10 / 1440, mira = function (u) { var x = K.cuerpoHorizonte(A.Body[b], A.MakeTime(u)); return { u: u, alt: x.alt, az: x.az }; };
    for (var u = n.civilT.ut; u <= n.civilM.ut; u += P) { var x = mira(u); if (!m || x.alt > m.alt) m = x; }
    for (var d = P / 2; d > 2e-5; d /= 2) [-d, d].forEach(function (q) { var x = mira(Math.max(n.civilT.ut, Math.min(n.civilM.ut, m.u + q))); if (x.alt > m.alt) m = x; });   // y al segundo: la misma hora que dice su ficha
    return m;
  }
  function mejorHora(sel) {
    var n = K.noche(), q = K.cosaDe(sel, n.oscuro.date), x; if (q.cuerpo === 'Sun') return new Date();
    if (q.cuerpo) return enDate(cima(q.cuerpo, n).u);
    if (q.tipo === 'satelite') { x = K.pasosProximos().filter(function (p) { return p.s.clave === sel.sat; })[0]; return x ? x.max.t : new Date(); }
    return q.v ? enDate(K.maxNoche(n, q.v).u) : K.instanteGuia(n);
  }
  function sitioEn(sel, t) { var e = K.vectorSel(sel, K.instante(t)); return e ? K.altAzDe(e) : null; }
  PINTA.cicosa = function (c, p) {
    if (!lista1(c)) return;
    if (p.sel.con) { PINTA.cifigura(c, { ab: p.sel.con }); return; }
    var t = p.t || mejorHora(p.sel), q = K.cosaDe(p.sel, t), a = sitioEn(p.sel, t), sol = q.cuerpo === 'Sun', lug = q.con ? X('cieloEnCon', { c: K.nombreCon(q.con) }) : ''; BUSCA = { sel: p.sel, t: p.t || new Date() };
    c.appendChild(G.intro({ t: q.nombre, liso: true })); c.appendChild(h('p', { cls: 'mn-que', txt: guion([q.nombre !== q.des ? q.des : '', q.tipoTxt, lug]) })); if (q.niv) c.appendChild(nivel(q.niv));
    if (a && !sol) cuadro(c, { t: a.alt > 0 ? aHacia(t, a.az) : X('cieloFichaAbajo', { t: K.hora(t) }), s: guion([a.alt > 0 ? T('mnAltura', { g: G.num(a.alt) }) : '', K.dia(t)]), a: T('mnCarta'), f: function () { K.irAlMapaSel(p.sel, t); }, pinta: function (cv, dpr) { cieloEn(cv, dpr, t, a.alt > 0 ? mira(a, 50, { sel: p.sel }) : { az: a.az, alt: a.alt - 8, fov: 50, sel: p.sel, suelo: 0 }); } });
    if (sol) c.appendChild(nota(X('cieloAvisoSolFlecha'), 'sun', 'mal'));
    c.appendChild(fic(K.fichaCosa(q, t, { pagina: true })));
    c.appendChild(ops([
      { id: 'carta', i: 'map', t: T('mnSituar'), s: T('mnEnCartaX'), f: function () { K.irAlMapaSel(p.sel, t); } },
      (q.cuerpo || q.v) && !sol ? { id: 'recorrido', i: 'route', t: X('cieloRecorrido'), s: T('mnRecorridoX'), f: function () { K.irAlMapaSel(p.sel, t); K.S.mapa.rastro = p.sel; K.dibujar(); elegidoEnCarta(); } } : null,
      q.con ? { id: 'figura', i: 'sparkles', t: K.nombreCon(q.con), s: X('cieloTipoConstelacion'), f: function () { ver('cifigura', { ab: q.con === 'Se1' || q.con === 'Se2' ? 'Ser' : q.con }); } } : null]));
    c.appendChild(sol ? pie({ t: X('cieloOscuridad'), i: 'sunset', f: irA('cisol') }) : vivo(pie({ t: X('cieloEncuentralo'), i: 'smartphone', f: nada }), 'encuentra'));   // al Sol no se manda a nadie a mirar
  };

  /* ══ 15.2 · LA LUNA ═══ tal como se vera esa noche desde la isla: su fase, su inclinacion y sus mares, pintados por el motor a la hora en que
     esta mas alta. Con las noches de alrededor, para verla cambiar */
  function horaLuna(n) { var m = cima('Moon', n); return m.alt > 1 ? { t: enDate(m.u), a: m, si: true } : { t: enDate((n.oscuro.ut + n.claro.ut) / 2), a: K.cuerpoHorizonte(window.Astronomy.Body.Moon, window.Astronomy.MakeTime((n.oscuro.ut + n.claro.ut) / 2)), si: false }; }
  /* la Luna de esa hora, del tamaño de la tarjeta: su disco es el que pinta la carta (la fase, la inclinacion y los mares); alrededor, la noche, que con
     tanto aumento el halo de la Luna lo volvia todo gris */
  function lunaGrande(cv, dpr, x) {
    cieloEn(cv, dpr, x.t, { az: x.a.az, alt: x.a.alt - .15, fov: 1.02, suelo: 0, nombres: false, lineas: false, profundo: false, mudo: true }, function (g, en, q, W, Hh, V) {
      var c = en(x.a.alt, x.a.az) || [W / 2, Hh / 2], r = K.escalaVista(V) * Math.atan(1737.4 / (K.instante(x.t).cu.Moon.dist * UA)), b = g.createRadialGradient(c[0], c[1], r, c[0], c[1], r * 2.6); b.addColorStop(0, 'rgba(32,42,82,.97)'); b.addColorStop(.35, 'rgba(12,18,44,.985)'); b.addColorStop(1, 'rgba(6,10,28,1)');
      g.fillStyle = b; g.beginPath(); g.rect(0, 0, W, Hh); g.moveTo(c[0] + r + .5, c[1]); g.arc(c[0], c[1], r + .5, 0, 2 * Math.PI); g.fill('evenodd');
    });
  }
  function salePone(n) {
    var l = []; if (n.lunaSale && n.lunaSale.ut < n.orto.ut) l.push([n.lunaSale.ut, X('cieloLunaSale', { h: K.hora(n.lunaSale.date) })]); if (n.lunaPone && n.lunaPone.ut < n.orto.ut) l.push([n.lunaPone.ut, X('cieloLunaPone', { h: K.hora(n.lunaPone.date) })]);
    return l.length ? guion(l.sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; })) : X(n.lunaArriba.length ? 'cieloLunaToda' : 'cieloLunaNoSale');
  }
  PINTA.ciluna = function (c) {
    if (!lista1(c)) return;
    var A = window.Astronomy, n = K.noche(), f = K.S.fecha, x = horaLuna(n), hoy = K.nocheDeHoy();
    cab(c, { t: T('mnLaLuna'), x: T('mnLunaX') }); selector(c, f);
    cuadro(c, { cls: 'luna', t: K.nombreFase(n.fase), s: guion([X('cieloIluminada', { p: G.num(n.ilum * 100) }), x.si ? aHacia(x.t, x.a.az) : X('cieloLunaNoSale')]), pinta: function (cv, dpr) { lunaGrande(cv, dpr, x); } });
    c.appendChild(h('div', { cls: 'mo-chs eleg mn-tir', role: 'group', 'aria-label': T('mnNoches') }, [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (k) {
      var q = K.sumarDias(f, k), fa = A.MoonPhase(A.MakeTime(K.instanteLocal(K.sumarDias(q, 1), 0, 0))), d = K.instanteLocal(q, 12, 0);
      return bt({ cls: 'mn-no' + (q === hoy ? ' hoy' : ''), 'data-k': 'n' + k, 'data-dia': q, 'aria-pressed': String(!k), 'aria-label': guion([K.dia(d), K.nombreFase(fa)]), toque: function () { K.cambiarFecha(q); } }, [h('small', { txt: K.fmt(d, { weekday: 'short' }) }), K.dibujoLuna(fa, 30), h('b', { txt: K.fmt(d, { day: 'numeric' }) })]);
    })));
    c.appendChild(ops([
      { id: 'horas', i: 'sunrise', t: T('mnSalidaPuesta'), s: salePone(n), f: function () { hoja(T('mnSalidaPuesta'), [h('p', { txt: nomNoche(f, true) }), h('p', { cls: 'gr', txt: salePone(n) }), h('p', { txt: X('cieloEnConstelacion', { c: K.nombreCon(n.lunaCon) }) }), h('p', { txt: X('cieloNotaLugar') })]); } },
      { id: 'otros', i: 'map-pin', t: T('mnOtrosPuntos'), s: T('mnOtrosPuntosX'), f: function () { otrosPuntos(n); } },
      { id: 'leer', i: 'book-open', t: T('mnLeerLuna'), s: T('mnLeerLunaX'), f: function () { ver('cicosa', { sel: { planeta: 'Moon' }, t: x.t }); } }]));
    c.appendChild(h2(T('mnProximasFases'))); var q = A.SearchMoonQuarter(K.instanteLocal(f, 12, 0)), l = [];
    while (q && l.length < 4) { l.push(q); q = A.NextMoonQuarter(q); }
    c.appendChild(lista(l.map(function (y) { var d = y.time.date, no = K.partes(d).hour < 12 ? K.sumarDias(K.fechaLocal(d), -1) : K.fechaLocal(d); return fila({ id: 'q' + y.quarter, k: 'q' + y.quarter, r: lunita(y.quarter * 90), t: K.nombreFase(y.quarter * 90), s: guion([mayus(K.fmt(d, { weekday: 'long', day: 'numeric', month: 'long' })), K.hora(d)]), f: function () { K.cambiarFecha(no); Z.panel().scrollTop = 0; } }); })));
    c.appendChild(ayuda(X('cieloFasesNota')));
    c.appendChild(pie({ t: T('mnSituar'), i: 'map', f: function () { K.irAlMapa({ planeta: 'Moon', t: x.t }); } }));
  };
  /* la misma noche desde las seis zonas: la hora cambia un minuto o dos, y se ve */
  function otrosPuntos(n) {
    var A = window.Astronomy, zs = window.TGO_CLIMA.zonas, hr = function (z, d) { var t = A.SearchRiseSet(A.Body.Moon, new A.Observer(z.lat, z.lng, 0), d, A.MakeTime(K.instanteLocal(n.fecha, 12, 0)), 1); return t ? K.hora(t.date) : '—'; };
    hoja(T('mnOtrosPuntos'), [h('p', { txt: nomNoche(n.fecha, true) }), h('table', { cls: 'mn-tab' }, [h('thead', {}, h('tr', {}, [h('td', {}), h('th', { scope: 'col', txt: T('mnSale') }), h('th', { scope: 'col', txt: T('mnSePone') })])), h('tbody', {}, zs.map(function (z) { return h('tr', {}, [h('th', { scope: 'row', txt: z.name }), h('td', { txt: hr(z, 1) }), h('td', { txt: hr(z, -1) })]); }))]), h('p', { cls: 'mo-ayu', txt: T('mnHorizonte') })]);
  }

  /* ── LA LUNA Y LOS PLANETAS ── */
  function horasPlaneta(p) { return p.hasta.ut - p.desde.ut < 20 / 1440 ? X('cieloVisibleBreve', { h: K.hora(p.mejor.t.date), alt: G.num(p.mejor.alt), dir: K.hacia(p.mejor.az) }) : guion([X('cieloVisibleDeA', { a: K.hora(p.desde.date), b: K.hora(p.hasta.date) }), X('cieloMejorA', { h: K.hora(p.mejor.t.date), alt: G.num(p.mejor.alt), dir: K.hacia(p.mejor.az) })]); }
  PINTA.ciplanetas = function (c) {
    if (!lista1(c)) return;
    var n = K.noche(), f = K.S.fecha, pl = K.planetasNoche(n), b = pl[0], no = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'].filter(function (p) { return !pl.some(function (q) { return q.p === p; }); });
    cab(c, { t: T('mnLunaPlan'), x: pl.length ? T('mnPlanetasX') : X('cieloSinPlanetas') }); selector(c, f);
    if (b) cuadro(c, { t: K.nombreCuerpo(b.p), s: aHacia(b.mejor.t.date, b.mejor.az), a: T('mnCarta'), f: function () { K.irAlMapa({ planeta: b.p, t: b.mejor.t.date }); }, pinta: function (cv, dpr) { cieloEn(cv, dpr, b.mejor.t.date, mira(b.mejor, 62, { sel: { planeta: b.p }, profundo: false })); } });
    c.appendChild(lista([fila({ id: 'Moon', k: 'Moon', r: lunita(n.fase), t: X('cieloLuna'), s: guion([K.nombreFase(n.fase), salePone(n)]), f: irA('ciluna') })].concat(pl.map(function (p) { return fila({ id: p.p, k: p.p, r: disco(p.p), t: K.nombreCuerpo(p.p), s: horasPlaneta(p), e: nivel(p.niv), f: function () { ver('cicosa', { sel: { planeta: p.p }, t: p.mejor.t.date }); } }); }))));
    if (no.length && pl.length) c.appendChild(ayuda(T('mnNoSeVen', { l: juntos(no.map(K.nombreCuerpo)) })));
    c.appendChild(ops([{ id: 'sistema', i: 'sun', t: T('mnSistema'), s: T('mnSistemaS'), f: irA('cisistema') }, { id: 'calendario', i: 'calendar-days', t: X('cieloCalPlanetas'), s: T('mnPlanCalS'), f: irA('cicalendario', { cal: 'planeta' }) }]));
    if (b) c.appendChild(pie({ t: T('mnSituar'), i: 'map', f: function () { K.irAlMapa({ planeta: b.p, t: b.mejor.t.date }); } }));
  };
  /* el sistema solar desde arriba, con sus mandos de siempre: la fecha, hasta donde, que corra, y tocar un planeta */
  PINTA.cisistema = function (c) { if (!lista1(c)) return; cab(c, { t: T('mnSistema'), x: T('mnSistemaX') }); c.appendChild(fic(K.tarjetaSistema(K.noche()), 'sis')); c.appendChild(pie({ t: T('mnLunaPlan'), i: 'moon', f: irA('ciplanetas') })); };

  /* ══ 15.3 · LAS CONSTELACIONES ═════════════════════════════════════════════════════════════════════════════════════ */
  PINTA.cicon = function (c, p) {
    if (!lista1(c)) return;
    var n = K.noche(), D0 = K.S.datos.con, todas = p.todas, l = Object.keys(D0).map(function (ab) { var v = D0[ab].vis === 'n' ? null : K.maxNoche(n, puntoDe(ab)); return { ab: ab, n: K.nombreCon(ab), x: v, la: D0[ab].n, vis: D0[ab].vis }; });
    var al = l.filter(function (x) { return x.x && x.x.alt >= 30; }); l = todas ? l.sort(function (a, b) { return a.n.localeCompare(b.n, G.loc()); }) : al.sort(function (a, b) { return b.x.alt - a.x.alt; });
    cab(c, { t: X('cieloCatConstelaciones'), x: T('mnConX') }); selector(c, K.S.fecha);
    c.appendChild(chips([{ id: 'altas', i: 'moon', t: X('cieloCatEstaNoche'), si: !todas, f: function () { p.todas = false; pintar(false); } }, { id: 'todas', t: T('mnLas88'), si: !!todas, f: function () { p.todas = true; pintar(false); } }], 'dos'));
    c.appendChild(lista(l.map(function (x) { return fila({ id: x.ab, k: x.ab, r: figurita(x.ab), t: x.n, s: guion([x.la !== x.n ? x.la : '', x.vis === 'n' ? X('cieloConVisNo') : x.x.alt < 5 ? T('mnBajaHoy') : X('cieloMejorA', { h: K.hora(enDate(x.x.u)), alt: G.num(x.x.alt), dir: K.hacia(x.x.az) })]), f: function () { ver('cifigura', { ab: x.ab }); } }); }), 'mn-88'));
    c.appendChild(pie({ t: T('mnBuscarT'), i: 'search', f: irA('cibuscar') }));
  };
  /* las estrellas que dibujan una figura, de la mas brillante a la menos: los puntos de sus lineas son los de las estrellas de la carta. Las lineas
     de algunas pasan por estrellas de la de al lado (la Serpiente, por tres de Ofiuco): esas no son suyas. Las dos que se comparten desde Ptolomeo, si */
  var COMPARTE = { Aur: 'β Tau', Peg: 'α And' };
  function estrellasDe(ab) {
    var D0 = K.S.datos, ya = {}, l = []; if (!D0.porPunto) { D0.porPunto = {}; D0.est.forEach(function (s) { D0.porPunto[s[0] + '|' + s[1]] = s; }); }
    (D0.lin[ab] || []).forEach(function (tr) { tr.forEach(function (q) { var s = D0.porPunto[q[0] + '|' + q[1]]; if (!s || ya[s[4]]) return; ya[s[4]] = 1; var c = K.conDe(s[0], s[1]); if (c === ab || (ab === 'Ser' && /^Se[12]$/.test(c)) || COMPARTE[ab] === s[6]) l.push(s); }); }); return l.sort(function (a, b) { return a[2] - b[2]; });
  }
  /* el punto por el que se dice si sube: el de su nombre en la carta o, de las que no salen enteras, el medio de sus estrellas que si salen
     (el nombre de la Quilla cae donde nunca sale, y Canopo, su estrella, sube a 9°) */
  function puntoDe(ab) {
    var o = K.S.datos.con[ab], es = o.vis === 'p' ? estrellasDe(ab) : []; if (!es.length) return o.etV[0];
    var x = 0, y = 0, d = 0; es.forEach(function (e) { x += Math.cos(e[0] * GR); y += Math.sin(e[0] * GR); d += e[1] / es.length; }); return K.unitario(Math.atan2(y, x) / GR, d);
  }
  /* donde mirar y cuanto abarcar para verla entera */
  function encuadre(ab, t) {
    var I = K.instante(t), v = [0, 0, 0], es = []; (K.S.datos.linV[ab] || []).forEach(function (tr) { tr.forEach(function (q) { var e = K.vectorSel({ v: q }, I); es.push(e); for (var i = 0; i < 3; i++) v[i] += e[i]; }); });
    if (!es.length) { es = [K.vectorSel({ con: ab }, I)]; v = es[0].slice(); } var m = Math.hypot(v[0], v[1], v[2]) || 1, a = K.altAzDe([v[0] / m, v[1] / m, v[2] / m]), r = es.reduce(function (x, e) { return Math.max(x, Math.acos(Math.min(1, (e[0] * v[0] + e[1] * v[1] + e[2] * v[2]) / m))); }, 0) * 180 / Math.PI;
    return { az: a.az, alt: a.alt, fov: Math.max(26, Math.min(105, r * 3.1)), baja: es.filter(function (e) { return e[2] < 0; }).length };
  }
  /* la figura, encima del cielo: sus lineas y sus estrellas, en oro */
  function figura(g, en, dpr, ab, t) {
    var I = K.instante(t), L = (K.S.datos.linV[ab] || []).map(function (tr) { return tr.map(function (v) { return en(K.vectorSel({ v: v }, I)); }); }); g.strokeStyle = 'rgba(245,199,107,.78)'; g.lineWidth = 1.7 * dpr; g.lineCap = g.lineJoin = 'round'; g.shadowColor = 'rgba(4,8,22,.9)'; g.shadowBlur = 4 * dpr;
    L.forEach(function (l) { g.beginPath(); l.forEach(function (x, i) { if (x) { if (i && l[i - 1]) g.lineTo(x[0], x[1]); else g.moveTo(x[0], x[1]); } }); g.stroke(); }); g.shadowBlur = 0;
    estrellasDe(ab).forEach(function (s) { var x = en(K.vectorSel({ est: s }, I)); if (!x) return; g.fillStyle = '#FFF3D2'; g.beginPath(); g.arc(x[0], x[1], Math.max(1.8, 4.6 - .8 * s[2]) * dpr, 0, 7); g.fill(); });
  }
  /* si esa noche no sube, el primer mes que si (sus meses vienen en el catalogo) */
  function otraEpoca(o, f) { for (var i = 1; i <= 12; i++) { var q = mesMas(f.slice(0, 7), i); if (o.mes >> (+q.slice(5) - 1) & 1) return q + '-15'; } return ''; }
  PINTA.cifigura = function (c, p) {
    if (!lista1(c)) return;
    /* nunca: no sale, o lo unico que asoma es un borde (el Triángulo Austral, sin ninguna de sus estrellas; la Hidra Macho, con una a ras del horizonte). Las del sur no pasan de unos grados: «alta», para ellas, es cerca de su techo */
    var ab = p.ab, es = estrellasDe(ab), o = K.S.datos.con[ab], n = K.noche(), v = puntoDe(ab), techo = 90 - Math.abs(K.OBS.lat - Math.asin(v[2]) / GR), nunca = o.vis === 'n' || !es.length || techo < 1, x = nunca ? null : K.maxNoche(n, v), alta = x && x.alt >= Math.min(12, Math.max(.7, techo * .4)), f2 = nunca || alta ? '' : otraEpoca(o, n.fecha), n2 = f2 ? K.calcularNoche(f2) : null, y = f2 ? K.maxNoche(n2, v) : x, t = y ? enDate(y.u) : K.instanteGuia(n), q = K.cosaDe({ con: ab }, t), parte = o.vis === 'p' ? X('cieloConParcialDet', { d: '−' + G.num(90 - K.OBS.lat) }) : ''; BUSCA = { sel: { con: ab }, t: t };
    cab(c, { t: q.nombre, x: o.vis === 'n' ? X('cieloConVisNo') + '.' : nunca ? parte : T('mnFiguraX') });
    if (!nunca) { var e = encuadre(ab, t); cuadro(c, { cls: 'gran', t: alta ? aHacia(t, y.az) : K.mesAnio(t), s: alta ? T('mnAltura', { g: G.num(y.alt) }) : T('mnNoAltaHoy'), a: T('mnCarta'), f: function () { K.irAlMapa({ con: ab, t: t }); }, pinta: function (cv, dpr) { cieloEn(cv, dpr, t, mira(e, e.fov, { nombres: !!p.nombres, profundo: false }), function (g, en, q) { figura(g, en, q, ab, t); }); } }); }
    c.appendChild(conVivos(ops([
      nunca ? null : { id: 'nombres', i: 'star', t: T('mnEstrellasP'), s: T(p.nombres ? 'mnQuitarNombres' : 'mnVerNombres'), si: !!p.nombres, f: function () { p.nombres = !p.nombres; pintar(false); } },
      { id: 'historia', i: 'book-open', t: T('mnHistoria'), s: T('mnHistoriaX'), f: function () { var cu = K.bloqueCuriosidad(K.curiosidadDe(q), false); hoja(q.nombre, [fic([cu, K.fichaCosa(q, t, { pagina: true })])]); } },
      nunca ? null : { id: 'cielo', i: 'smartphone', t: T('mnBuscarCielo'), s: T('mnBuscarCieloX'), f: nada }]), nunca ? {} : { cielo: 'encuentra' }));
    if (es.length) { c.appendChild(h2(T('mnEstrellasP'))); c.appendChild(lista(es.slice(0, 6).map(function (s) { var z = K.cosaDe({ est: s }, t); return fila({ id: 'e' + s[4], k: 'e' + s[4], r: estrella(s[2], s[3]), t: z.nombre, s: guion([z.nombre !== z.des ? z.des : '', X('cieloMag', { m: K.mag(s[2]) })]), f: function () { ver('cicosa', { sel: { est: s } }); } }); }))); }
    if (!nunca && parte) c.appendChild(ayuda(parte));
    if (!nunca && o.mes) { var bm = K.barraMeses(o.mes); bm.title = T('mnCuando'); c.appendChild(h2(T('mnCuando'))); c.appendChild(fic(bm)); }
    c.appendChild(nunca ? pie({ t: X('cieloCatConstelaciones'), i: 'list', f: irA('cicon') }) : pie({ t: T('mnAbrirCarta'), i: 'map', f: function () { K.irAlMapa({ con: ab, t: t }); } }));
  };

  /* ── LO MEJOR DE LA NOCHE, POR INSTRUMENTO ── */
  PINTA.cimejor = function (c) {
    if (!lista1(c)) return; var n = K.noche(), mj = K.mejoresNoche(n), b = mj[1][0] || mj[2][0];
    cab(c, { t: X('cieloMejores'), x: T('mnMejoresX') }); selector(c, K.S.fecha); if (mj.molesta) c.appendChild(nota(X('cieloLunaApaga'), 'moon'));
    if (b) { var t = enDate(b.x.u); cuadro(c, { t: nombreMejor(b), s: aHacia(t, b.x.az), a: T('mnCarta'), f: function () { K.irAlMapaSel({ k: b.k, rec: b.o, v: b.o.v }, t); }, pinta: function (cv, dpr) { cieloEn(cv, dpr, t, mira(b.x, 44, { sel: { k: b.k, rec: b.o } })); } }); }
    [1, 2, 3].forEach(function (k) { if (!mj[k].length) return; c.appendChild(h('div', { cls: 'mn-h' }, [nivel(k), h('span', { txt: X('cieloNiv' + k + 'Ayuda') })])); c.appendChild(lista(mj[k].map(function (m) { var d = m.k === 'dob', s = { k: m.k, rec: m.o, v: m.o.v }, t = enDate(m.x.u), de = d ? m.o.b : K.designacionObjeto(m.o), no = nombreMejor(m); return fila({ id: m.k + m.o.id, k: m.k + m.o.id, r: signo(d ? 'dob' : m.o.t), t: no, s: guion([no !== de ? de : '', d ? X('cieloTipoDoble') : K.tipoObjeto(m.o.t), K.nombreCon(m.o.c), X('cieloMejorA', { h: K.hora(t), alt: G.num(m.x.alt), dir: K.hacia(m.x.az) })]), f: function () { ver('cicosa', { sel: s, t: t }); } }); }))); });
    c.appendChild(pie({ t: T('mnBuscarT'), i: 'search', f: irA('cibuscar') }));
  };
  PINTA.civia = function (c) {
    if (!lista1(c)) return; var n = K.noche(), f = K.S.fecha, v = K.viaLacteaNoche(n), m = v.mejor, t = m ? enDate(m.u) : null, vu = !m && v.motivo !== 'luna' ? K.vuelveViaLactea(f) : null;
    cab(c, { t: X('cieloViaLactea'), x: m ? X('cieloViaLacteaSi', { a: K.hora(enDate(v.desde)), b: K.hora(enDate(v.hasta)), dir: K.hacia(m.az), alt: G.num(m.alt) }) : v.motivo === 'luna' ? X('cieloViaLacteaLuna') : X('cieloViaLacteaNo') + (vu ? ' ' + X('cieloViaLacteaVuelve', { f: K.diaAnio(K.instanteLocal(vu, 12, 0)) }) : '') }); selector(c, f);
    /* sin el centro arriba, su otra mitad (Casiopea, Perseo, Auriga) se ve igual, mas tenue: el cielo que hay */
    var ho = t || K.instanteGuia(n), az = m ? m.az : null, al = m ? m.alt : null; if (!m) { var w = K.maxNoche(n, K.S.datos.con.Cas.etV[0]), w2 = K.maxNoche(n, K.S.datos.con.Cyg.etV[0]); w = w.alt > w2.alt ? w : w2; ho = enDate(w.u); az = w.az; al = w.alt; }
    cuadro(c, { cls: 'gran', t: aHacia(ho, az), s: m ? null : T('mnViaOtra'), a: T('mnCarta'), f: function () { irCarta(null, ho, { az: az, alt: Math.max(20, Math.min(70, al)) }); }, pinta: function (cv, dpr) { cieloEn(cv, dpr, ho, { az: az, alt: Math.max(24, Math.min(70, al + 8)), fov: 96, lineas: false, profundo: false }); } });
    c.appendChild(nota(X('cieloViaLacteaNota'), 'eye'));
    if (vu) c.appendChild(chips([{ id: 'vuelve', i: 'calendar-days', t: X('cieloNocheDel', { f: K.dia(K.instanteLocal(vu, 12, 0)) }), f: function () { K.cambiarFecha(vu); } }]));
    c.appendChild(ops([{ id: 'donde', i: 'map-pin', t: T('mnDonde'), s: T('mnLejosLuces'), f: irA('cidonde') }, { id: 'nubes', i: 'cloud-moon', t: T('mnVisibilidad'), s: T('mnPrevisionX'), f: irA('cinubes') }]));
    c.appendChild(pie({ t: T('mnSituar'), i: 'map', f: function () { if (m) K.irAlMapa({ con: 'Sgr', t: t }); else irCarta(null, ho, { az: az, alt: Math.max(20, Math.min(70, al)) }); } }));
  };
  PINTA.citeide1 = function (c) { if (!lista1(c)) return; K.S.t1.abierta.noche = true; cab(c, { t: X('cieloT1Tit'), x: null }); c.appendChild(fic(K.tarjetaTeide1(), 't1')); };

  /* ══ EL CALENDARIO DEL CIELO ═══════════════════════════════════════════════════════════════════════════════════════
     Lo que pasa, por meses, con lo que calcula cielo.js para la isla. EV guarda lo que se ha enseñado, para abrirlo por su nombre. */
  var EV = {}, GRUPO = { lluvia: 'lluvia', eclipseSol: 'eclipse', eclipseLuna: 'eclipse', oposicion: 'planeta', elongacion: 'planeta', conjuncion: 'planeta', retro: 'planeta', estacion: 'sol', lunaCerca: 'sol', fase: 'luna' };
  var FILTROS = [['todo', 'CalTodo'], ['lluvia', 'CalLluvias'], ['eclipse', 'CalEclipses'], ['planeta', 'CalPlanetas'], ['sol', 'CalSolLuna'], ['luna', 'CalLuna'], ['satelites', 'CalSatelites']];
  function apunta(e) { var id = K.idEvento(e); EV[id] = e; return id; }
  function eventoDe(id) { return EV[id] || K.eventos().concat(K.pasosProximos()).filter(function (e) { return K.idEvento(e) === id; })[0] || null; }
  function icoEvento(e) { return e.tipo === 'fase' ? lunita(e.q * 90) : e.tipo === 'lunaCerca' ? lunita(180) : e.p ? disco(e.p) : e.a ? disco(e.a) : h('span', { cls: 'r' }, ic({ lluvia: 'sparkles', eclipseSol: 'mn-ecl', eclipseLuna: 'mn-ecl', estacion: 'sun', paso: 'satellite' }[e.tipo] || 'star')); }
  function abreEvento(e) { var id = apunta(e); return function () { ver(e.tipo === 'lluvia' ? 'cilluvia' : e.tipo === 'paso' ? 'cirecordar' : 'cievento', { id: id }); }; }
  function breve(e) {   // una linea: lo que decide si se sale a mirarlo
    if (e.tipo === 'lluvia') return X('cieloCond' + e.cond) ;
    if (e.tipo === 'eclipseSol') return e.local === 'total' ? X('cieloEclSolLocalTotal') : e.local === 'annular' ? X('cieloEclSolLocalAnular') : T('mnEclCubre', { p: G.num(e.obsc * 100) });
    if (e.tipo === 'eclipseLuna') return guion([tramoH(e.ve.a, e.ve.b), e.entero ? X('cieloEclLunaEntero') : X(e.salePone === 'Sale' ? 'cieloEclLunaSale' : 'cieloEclLunaPone')]);
    var d = G.limpio(K.detalleEvento(e)[0] || '');
    if (e.tipo === 'lunaCerca') return d.replace(/\s*[:：].*$/, ''); if (e.tipo !== 'retro' || !e.ini) return d;
    var i = d.indexOf(K.nombreCon(e.con)), j = i < 0 ? -1 : d.slice(i).search(/[.。]/); return j < 0 ? d : d.slice(0, i + j + 1);   // la primera frase, que acaba detras de la constelacion (en aleman, «Do.» tambien lleva punto); el porque, en su pagina
  }
  function filaEvento(e) { var id = K.idEvento(e); return fila({ id: e.tipo, k: 'ev' + id, r: icoEvento(e), t: K.tituloEvento(e), s: guion([mayus(K.dia(e.t)), breve(e)]), e: K.tieneAviso(e) ? h('span', { cls: 'mo-eti bien', txt: T('mnConAviso') }) : null, f: abreEvento(e) }); }
  PINTA.cicalendario = function (c, p) {
    if (!lista1(c)) return; var cal = p.cal || 'todo', ahora = Date.now(), un = ahora + 366 * 864e5, av = K.eventosAvisados().length;
    cab(c, { t: T('mnCalendario'), x: T('mnCalendarioX') });
    c.appendChild(chips(FILTROS.map(function (x) { return { id: x[0], t: X('cielo' + x[1]), si: cal === x[0], f: function () { p.cal = x[0]; pintar(false); } }; }), 'eleg'));
    if (av) c.appendChild(lista([fila({ id: 'avisos', k: 'avisos', i: 'bell-ring', rc: 'mn-oro', t: X('cieloMisAvisos'), s: T('mnAvisosN', { n: av }), f: irA('ciavisos') })]));
    if (cal === 'satelites') pasosPorDia(c);
    else {
      var l = K.eventos().filter(function (e) { return (cal === 'todo' ? e.tipo !== 'fase' : GRUPO[e.tipo] === cal) && e.t.getTime() > ahora - 2 * 864e5 && (/^eclipse/.test(e.tipo) || e.t.getTime() < un); }), mes = '', li = null;
      if (!l.length) c.appendChild(estado({ i: 'calendar-days', t: X('cieloSinEventos') }));
      l.forEach(function (e) { var m = K.mesAnio(e.t); if (m !== mes) { mes = m; c.appendChild(h2(m)); li = lista([]); c.appendChild(li); } li.appendChild(filaEvento(e)); });
      if (cal === 'luna') c.appendChild(ayuda(X('cieloFasesNota')));
    }
    c.appendChild(ayuda(X('cieloNotaCalendario'))); c.appendChild(lista([fila({ id: 'fuentes', k: 'fuentes', i: 'globe', t: X('cieloCometasSatelites'), s: T('mnFuentesS'), f: irA('cifuentes') })]));
  };

  /* ── UNO ── lo que se vera, dibujado con sus cuentas, lo que dice el calendario de el y como no perderselo */
  PINTA.cievento = function (c, p) {
    if (!lista1(c)) return; var e = eventoDe(p.id); if (!e) { cab(c, { t: T('mnCalendario'), x: T('mnYaPaso') }); c.appendChild(pie({ t: T('mnCalendario'), i: 'calendar-days', f: irA('cicalendario') })); return; }
    if (e.tipo === 'lluvia') { PINTA.cilluvia(c, p); return; }
    var id = apunta(e), no = nocheDelEvento(e), d = K.detalleEvento(e), t = horaEvento(e), av = K.tieneAviso(e), rec = function () { ver('cirecordar', { id: id }); }, sel = e.p ? { planeta: e.p } : e.a ? { planeta: e.a } : /^(fase|lunaCerca|eclipseLuna)$/.test(e.tipo) ? { planeta: 'Moon' } : null;
    var carta = sel && t && e.tipo !== 'eclipseSol';   // lo que se busca en la carta; al Sol no se manda a nadie a mirar, y un equinoccio no es un astro: ahi, lo util es recordarlo
    c.appendChild(G.intro({ t: K.tituloEvento(e), liso: true })); c.appendChild(h('p', { cls: 'mn-que', txt: guion([mayus(K.fmt(e.t, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })), av && !carta ? T('mnConAviso') : '']) }));
    if (e.tipo === 'eclipseSol') { c.appendChild(eclipse(momentosSol(e), discoSol)); c.appendChild(nota(X('cieloEclSolAviso'), 'triangle-alert', 'mal')); d = d.slice(0, -1); }
    else if (e.tipo === 'eclipseLuna') c.appendChild(eclipse(momentosLuna(e), discoLuna));
    else if (e.tipo === 'estacion') {
      var so = solDelDia(K.fechaLocal(e.t)); d = d.concat([T('mnLuzDia', { t: K.duracion(so.min) })]);
      cuadro(c, { cls: 'sol', t: mayus(X('cieloFichaCulmina', { h: K.hora(so.alto), alt: G.num(so.alt) })), s: guion([X('cieloSalidaSol') + ' ' + K.hora(so.sale), X('cieloPuestaSol') + ' ' + K.hora(so.pone)]), a: T('mnSolCamino'), pinta: function (cv, dpr) { caminos(cv, dpr, e.t); } });
      c.appendChild(ayuda(T('mnSolCamino')));
    }
    else if (e.tipo === 'fase' || e.tipo === 'lunaCerca') cuadro(c, { cls: 'luna', t: K.nombreFase(window.Astronomy.MoonPhase(window.Astronomy.MakeTime(e.t))), pinta: function (cv, dpr) { lunaGrande(cv, dpr, horaLuna(K.calcularNoche(no))); } });
    else if (sel && t) { var a = sitioEn(sel, t); cuadro(c, { t: e.a ? juntos([K.nombreCuerpo(e.a), K.nombreCuerpo(e.b)]) : K.nombreCuerpo(e.p), s: aHacia(t, a.az), a: T('mnCarta'), f: function () { K.irAlMapa({ planeta: e.p || e.a, t: t }); }, pinta: function (cv, dpr) { cieloEn(cv, dpr, t, mira(a, e.a ? 26 : 54, { sel: sel, profundo: false })); } }); }
    c.appendChild(tarjeta('', [puntos(d.map(G.limpio))]));
    c.appendChild(ops([
      carta ? { id: 'recordar', i: 'bell', t: T('mnRecordarlo'), s: av ? T('mnConAviso') : T('mnRecordarloS'), f: rec } : null,
      { id: 'noche', i: 'moon', t: T('mnVerNoche'), s: mayus(K.dia(K.instanteLocal(no, 12, 0))), f: function () { irNoche(no); } },
      so ? { id: 'sol', i: 'sunset', t: X('cieloOscuridad'), s: X('cieloPuestaSol') + ' ' + K.hora(so.pone), f: function () { irNoche(K.fechaLocal(e.t), 'cisol'); } } : { id: 'donde', i: 'map-pin', t: T('mnDonde'), s: T('mnPrevisionS'), f: irA('cidonde') }]));
    c.appendChild(carta ? pie({ t: T('mnSituar'), i: 'map', f: function () { K.irAlMapa({ planeta: sel.planeta, t: t }); } }) : pie({ t: T('mnRecordarlo'), i: 'bell', f: rec }));
  };
  function irNoche(f, v) { K.S.fecha = f; K.S.fechaElegida = f !== K.nocheDeHoy(); var m = K.S.mapa; m.t = null; m.porDefecto = true; m.desfase = 0; m.ahora = false; m.corre = false; ver(v || 'cielo'); }
  /* a que hora se mira: un eclipse, en su maximo (o en lo que se ve de el); lo demas, cuando mas alto esta esa noche; una conjuncion, cuando mas
     altos estan con el cielo ya oscuro */
  function horaEvento(e) {
    if (e.tipo === 'eclipseSol') return e.pico.time.date; if (e.tipo === 'eclipseLuna') return e.t > e.ve.a && e.t < e.ve.b ? e.t : new Date((e.ve.a.getTime() + e.ve.b.getTime()) / 2);
    var b = e.p || e.a || (/^(fase|lunaCerca)$/.test(e.tipo) ? 'Moon' : ''); if (!b) return null; var n = K.calcularNoche(nocheDelEvento(e)), m = cima(b, n); return m.alt > 3 ? enDate(m.u) : null;
  }

  /* ── LOS EQUINOCCIOS Y LOS SOLSTICIOS ── el camino del Sol ese dia por el cielo de la isla, de la salida a la puesta, y detras los de los otros del
     año: por eso cambian el dia y las estaciones. Las horas son las de «Sol y oscuridad» */
  function solDelDia(f) { var A = window.Astronomy, a = K.calcularNoche(K.sumarDias(f, -1)).orto, b = K.calcularNoche(f).ocaso, m = A.SearchHourAngle(A.Body.Sun, K.observador(), 0, a, 1); return { sale: a.date, pone: b.date, alto: m.time.date, alt: m.hor.altitude, min: (b.ut - a.ut) * 1440, a: a.ut, b: b.ut }; }
  function caminos(cv, dpr, t) {
    var A = window.Astronomy, g = cv.getContext('2d'), W = cv.width, Y = Math.round(cv.height - 30 * dpr), suyo = K.fechaLocal(t), q = K.partes(t), s = A.Seasons(q.year);
    var x = function (az) { return W * (.06 + .88 * (az - 58) / 244); }, y = function (alt) { return Y - (Y - 24 * dpr) * Math.max(0, alt) / 90; }, letra = function (tx, px, py, col, n) { g.fillStyle = col; g.font = (n || 600) + ' ' + 12 * dpr + 'px system-ui, sans-serif'; g.fillText(tx, px, py); };
    var ci = g.createLinearGradient(0, 0, 0, Y); ci.addColorStop(0, '#0b1d47'); ci.addColorStop(.7, '#1f4a88'); ci.addColorStop(1, '#5f78ab'); g.fillStyle = ci; g.fillRect(0, 0, W, Y); g.fillStyle = '#060a1c'; g.fillRect(0, Y, W, cv.height - Y);
    g.textAlign = 'center'; g.textBaseline = 'middle'; [90, 180, 270].forEach(function (az) { letra(K.rumbo(az), x(az), Y + 17 * dpr, '#FFD98F', 700); });
    [s.jun_solstice, q.month < 6 ? s.mar_equinox : s.sep_equinox, s.dec_solstice].map(function (d) { return K.fechaLocal(d.date); }).sort(function (a, b) { return (a === suyo) - (b === suyo); }).forEach(function (f) {
      var o = solDelDia(f), si = f === suyo, n = 160; g.beginPath(); for (var i = 0; i <= n; i++) { var p = K.cuerpoHorizonte(A.Body.Sun, A.MakeTime(o.a + (o.b - o.a) * i / n)); if (i) g.lineTo(x(p.az), y(p.alt)); else g.moveTo(x(p.az), y(p.alt)); }
      g.setLineDash(si ? [] : [4 * dpr, 5 * dpr]); g.strokeStyle = si ? '#FFD56A' : 'rgba(255,255,255,.5)'; g.lineWidth = (si ? 3 : 1.6) * dpr; g.lineJoin = 'round'; g.stroke(); g.setLineDash([]);
      var cx = x(180), cy = y(o.alt); if (si) { var br = g.createRadialGradient(cx, cy, 3 * dpr, cx, cy, 24 * dpr); br.addColorStop(0, 'rgba(255,214,120,.75)'); br.addColorStop(1, 'rgba(255,190,80,0)'); g.fillStyle = br; g.beginPath(); g.arc(cx, cy, 24 * dpr, 0, 7); g.fill(); g.fillStyle = '#FFE08A'; g.beginPath(); g.arc(cx, cy, 8 * dpr, 0, 7); g.fill(); }
      letra(G.num(o.alt) + '°', cx, cy + (si ? 20 : 12) * dpr, si ? '#FFE9B0' : 'rgba(255,255,255,.86)', si ? 700 : 600);
    });
  }

  /* ── LOS ECLIPSES, COMO SE VERAN DESDE AQUI ── cinco momentos, con lo que tapa la Luna (o la sombra de la Tierra) en cada uno, y el cenit arriba.
     Los tamaños y las distancias son los de ese minuto, desde Izaña */
  function entre(a, b, n) { var l = []; for (var i = 0; i < n; i++) l.push(new Date(a.getTime() + (b.getTime() - a.getTime()) * i / (n - 1))); return l; }
  /* los momentos: el principio, el final y el maximo si se ve, con uno a cada lado */
  function momentos(a, b, m) { return m > a && m < b ? entre(a, m, 3).concat(entre(m, b, 3).slice(1)) : entre(a, b, 5); }
  function momentosSol(e) { var a = e.ini.altitude < 0 ? orillaSol(e, 1) : e.ini.time.date, b = e.fin.altitude < 0 ? orillaSol(e, -1) : e.fin.time.date; return { l: momentos(a, b, e.pico.time.date), m: e.pico.time.date }; }
  function orillaSol(e, d) { var A = window.Astronomy, o = K.observador(), t = A.SearchRiseSet(A.Body.Sun, o, d, e.ini.time, 1); return t ? t.date : e.pico.time.date; }
  function momentosLuna(e) { return { l: momentos(e.ve.a, e.ve.b, e.t), m: e.t }; }
  /* el Sol y la Luna en ese momento: {r, s: radio del que tapa, x, y: donde esta su centro}, en radios del tapado, con el cenit arriba */
  function datosSol(t) {
    var A = window.Astronomy, T0 = A.MakeTime(t), o = K.observador(), f = function (b, km) { var q = A.Equator(b, T0, o, true, true), z = A.Horizon(T0, o, q.ra, q.dec, null); return { alt: z.altitude, az: z.azimuth, r: Math.asin(km / (q.dist * UA)) / GR }; }, s = f(A.Body.Sun, 695700), l = f(A.Body.Moon, 1737.4);
    return { s: l.r / s.r, x: ((l.az - s.az + 540) % 360 - 180) * Math.cos(s.alt * GR) / s.r, y: (l.alt - s.alt) / s.r };
  }
  /* la sombra de la Tierra a la distancia de la Luna: donde cae su centro y cuanto mide, con la atmosfera (1/50 mas, como en los anuarios) */
  function datosLuna(t) {
    var A = window.Astronomy, T0 = A.MakeTime(t), so = A.GeoVector(A.Body.Sun, T0, true), lu = A.GeoVector(A.Body.Moon, T0, true), D1 = Math.hypot(so.x, so.y, so.z), d = Math.hypot(lu.x, lu.y, lu.z), RT = 6371 * 1.02, ob = A.ObserverVector(T0, K.observador(), false), rot = K.rotacion(T0);
    var hacia1 = function (v) { var x = v[0] - ob.x, y = v[1] - ob.y, z = v[2] - ob.z, m = Math.hypot(x, y, z), e = K.aEnu(rot, [x / m, y / m, z / m], [0, 0, 0]); return { e: e, m: m }; }, L = hacia1([lu.x, lu.y, lu.z]), C1 = hacia1([-so.x / D1 * d, -so.y / D1 * d, -so.z / D1 * d]), a = K.altAzDe(L.e), b = K.altAzDe(C1.e), r = Math.asin(1737.4 / (L.m * UA)) / GR, dk = d * UA;
    return { u: (RT - dk * (695700 - RT) / (D1 * UA)) / 1737.4, p: (RT + dk * (695700 + RT) / (D1 * UA)) / 1737.4, x: ((b.az - a.az + 540) % 360 - 180) * Math.cos(a.alt * GR) / r, y: (b.alt - a.alt) / r, fase: 0, t: t };
  }
  function discoSol(g, x, y, r, t) {
    var q = datosSol(t), br = g.createRadialGradient(x, y, r * .2, x, y, r * 1.7); br.addColorStop(0, 'rgba(255,214,120,.5)'); br.addColorStop(1, 'rgba(255,190,80,0)'); g.fillStyle = br; g.beginPath(); g.arc(x, y, r * 1.7, 0, 7); g.fill();
    g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); g.fillStyle = '#FFD56A'; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.fillStyle = '#0a1026'; g.beginPath(); g.arc(x + q.x * r, y - q.y * r, q.s * r, 0, 7); g.fill(); g.restore();
  }
  function discoLuna(g, x, y, r, t) {
    var q = datosLuna(t), sx = x + q.x * r, sy = y - q.y * r, V = K.cuerpoHorizonte(window.Astronomy.Body.Moon, window.Astronomy.MakeTime(t));
    K.pintarLuna(g, x, y, r, 0, norteLuna(t, V), 0); g.save(); g.beginPath(); g.arc(x, y, r + .6, 0, 7); g.clip();
    var pe = g.createRadialGradient(sx, sy, q.u * r, sx, sy, q.p * r); pe.addColorStop(0, 'rgba(12,8,14,.62)'); pe.addColorStop(1, 'rgba(12,8,14,0)'); g.fillStyle = pe; g.beginPath(); g.arc(sx, sy, q.p * r, 0, 2 * Math.PI); g.moveTo(sx + q.u * r, sy); g.arc(sx, sy, q.u * r, 0, 2 * Math.PI); g.fill('evenodd');
    /* dentro de la sombra, el rojo de los amaneceres de toda la Tierra: mas claro hacia su borde */
    var um = g.createRadialGradient(sx, sy, 0, sx, sy, q.u * r); um.addColorStop(0, 'rgba(58,16,10,.9)'); um.addColorStop(.75, 'rgba(112,38,20,.84)'); um.addColorStop(1, 'rgba(70,34,30,.86)'); g.fillStyle = um; g.beginPath(); g.arc(sx, sy, q.u * r, 0, 7); g.fill(); g.restore();
  }
  /* el norte de la Luna en pantalla, como lo pone la carta: hacia el polo de la ecliptica */
  function norteLuna(t, a) { var I = K.instante(t), f = K.enuDe(a.alt, a.az), p = K.vectorSel({ v: K.unitario(270, 66.5607) }, I), ar = K.enuDe(a.alt + .01, a.az), dr = K.enuDe(a.alt, a.az + .01), d = function (u, v) { return u[0] * v[0] + u[1] * v[1] + u[2] * v[2]; }, r = function (u) { return [u[0] - f[0], u[1] - f[1], u[2] - f[2]]; }; return Math.atan2(-d(p, r(ar)) , d(p, r(dr)) / Math.cos(a.alt * GR)) + Math.PI / 2; }
  function eclipse(q, pintaUno) {
    var f = h('div', { cls: 'mn-cua ecl', role: 'img', 'aria-label': T('mnEclDibujo') }), cv = h('canvas', { 'aria-hidden': 'true' }); f.appendChild(cv);
    f.appendChild(h('ol', { cls: 'hs', 'aria-hidden': 'true' }, q.l.map(function (t) { return h('li', { cls: Math.abs(t - q.m) < 1000 ? 'mx' : '' }, h('time', { txt: K.hora(t) })); })));
    var o = { cv: cv, w: 0, pinta: function (cv, dpr) { var g = cv.getContext('2d'), w = cv.width / q.l.length, r = Math.min(w * .36, cv.height * .34); g.clearRect(0, 0, cv.width, cv.height); q.l.forEach(function (t, i) { pintaUno(g, w * (i + .5), cv.height / 2, Math.abs(t - q.m) < 1000 ? r * 1.16 : r, t); }); } };
    CUADROS.push(o); setTimeout(function () { pintaCuadro(o); }, 0); return f;
  }

  /* ══ 15.4 · UNA LLUVIA DE ESTRELLAS ════════════════════════════════════════════════════════════════════════════════ */
  function actividad(e) { var A = window.Astronomy, t = A.MakeTime(e.t), a = K.cuandoLonSolar(e.l.ini, t.AddDays(-70), 75), b = K.cuandoLonSolar(e.l.fin, t.AddDays(-1), 75); return a && b ? K.fmt(a.date, { day: 'numeric', month: 'short' }) + ' – ' + K.fmt(b.date, { day: 'numeric', month: 'short' }) : ''; }
  PINTA.cilluvia = function (c, p) {
    if (!lista1(c)) return; var e = eventoDe(p.id); if (!e || e.tipo !== 'lluvia') { PINTA.cievento(c, { id: p.id && !e ? p.id : '' }); return; }
    var id = apunta(e), t = enDate(e.mejor.u), v = K.unitario(e.l.ra, e.l.dec), ab = K.conDe(e.l.ra, e.l.dec), d = K.detalleEvento(e).map(G.limpio), cu = K.bloqueCuriosidad(K.curiosidadLluvia(e.l), false), nom = K.nombreLluvia(e.l.id), ac = actividad(e);
    cab(c, { t: nom, x: T('mnLluviaX') });
    cuadro(c, { cls: 'gran', t: T('mnMaximoEl', { f: K.dia(e.t) }), s: aHacia(t, e.mejor.az), a: T('mnTrazos'), f: function () { K.irAlMapa({ v: v, nombre: nom, des: '', t: t }); }, pinta: function (cv, dpr) { cieloEn(cv, dpr, t, mira(e.mejor, 88, { profundo: false }), function (g, en, q) { trazos(g, en, q, K.enuDe(e.mejor.alt, e.mejor.az)); }); } });
    c.appendChild(ayuda(T('mnTrazos')));
    c.appendChild(ops([
      { id: 'activa', i: 'calendar-days', t: T('mnActividad'), s: ac, f: function () { hoja(T('mnActividad'), [h('p', { cls: 'gr', txt: ac }), puntos(d.slice(0, 2)), h('p', { txt: T('mnActividadX') })]); } },
      { id: 'radiante', i: 'locate-fixed', t: T('mnRadiante'), s: T('mnRadianteX'), f: function () { K.irAlMapa({ v: v, nombre: nom, des: '', t: t }); } },
      { id: 'visible', i: 'cloud-moon', t: T('mnVisib'), s: X('cieloCond' + e.cond), f: function () { hoja(T('mnVisib'), [puntos([d[2], d[3]]), h('p', { txt: T('mnRadianteQue', { c: K.nombreCon(ab) }) }), h('p', { txt: X('cieloConsejo3') })], [bt({ cls: 'mo-si', 'data-op': 'nubes', txt: T('mnVisibilidad'), toque: function () { cerrarHoja(); K.S.fecha = e.fn; K.S.fechaElegida = e.fn !== K.nocheDeHoy(); ver('cinubes'); } })]); } }]));
    c.appendChild(lista([fila({ id: 'recordar', k: 'recordar', i: 'bell', t: T('mnRecordarlo'), s: K.tieneAviso(e) ? T('mnConAviso') : T('mnRecordarloS'), f: function () { ver('cirecordar', { id: id }); } })]));
    if (d[4] || cu) c.appendChild(fic([d[4] ? h('p', { cls: 'cielo-p', txt: d[4] }) : null, cu]));
    c.appendChild(pie({ t: T('mnElegirNoche'), i: 'calendar-days', f: function () { nochesDe(e, v); } }));
  };
  /* los trazos salen todos del radiante, mas largos cuanto mas lejos: donde caen es un dibujo, siempre el mismo; de donde salen, no */
  function trazos(g, en, dpr, r) {
    var u = [r[1], -r[0], 0], m = Math.hypot(u[0], u[1]) || 1, w; u = [u[0] / m, u[1] / m, 0]; w = [r[1] * u[2] - r[2] * u[1], r[2] * u[0] - r[0] * u[2], r[0] * u[1] - r[1] * u[0]];
    var pu = function (d, a) { var k = Math.cos(d), s = Math.sin(d); return [0, 1, 2].map(function (i) { return k * r[i] + s * (Math.cos(a) * u[i] + Math.sin(a) * w[i]); }); }, o = en(r);
    [[14, .5, 7], [24, 1.35, 12], [19, 2.2, 9], [33, 2.9, 17], [22, 3.7, 10], [38, 4.35, 19], [16, 5.1, 8], [30, 5.75, 15], [44, .1, 20]].forEach(function (x) {
      var a = pu(x[0] * GR, x[1]), b = pu((x[0] + x[2]) * GR, x[1]); if (a[2] < .06 || b[2] < .06) return; var A1 = en(a), B1 = en(b); if (!A1 || !B1) return;
      var l = g.createLinearGradient(A1[0], A1[1], B1[0], B1[1]); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(1, 'rgba(255,255,255,.95)'); g.strokeStyle = l; g.lineWidth = 1.7 * dpr; g.lineCap = 'round'; g.beginPath(); g.moveTo(A1[0], A1[1]); g.lineTo(B1[0], B1[1]); g.stroke();
    });
    if (o) { g.strokeStyle = '#F5C76B'; g.lineWidth = 1.8 * dpr; g.beginPath(); g.arc(o[0], o[1], 11 * dpr, 0, 7); g.stroke(); g.beginPath(); [[0, -1], [0, 1], [1, 0], [-1, 0]].forEach(function (q) { g.moveTo(o[0] + q[0] * 6 * dpr, o[1] + q[1] * 6 * dpr); g.lineTo(o[0] + q[0] * 16 * dpr, o[1] + q[1] * 16 * dpr); }); g.stroke(); }
  }
  /* las noches de alrededor del maximo: cuantas horas se ve bien en cada una (oscuro, el radiante a mas de 20 grados y sin la Luna) */
  function buenas(f, v) {
    var A = window.Astronomy, n = K.calcularNoche(f), h1 = 0, m = null; for (var u = n.oscuro.ut; u <= n.claro.ut; u += 10 / 1440) { var x = K.aHorizonte(K.rotacion(A.MakeTime(u)), v); if (!m || x.alt > m.alt) m = { u: u, alt: x.alt }; if (x.alt >= 20 && !(n.ilum > .25 && n.lunaArriba.some(function (l) { return u >= l[0] && u <= l[1]; }))) h1 += 10; }
    return { n: n, min: h1, m: m };
  }
  function nochesDe(e, v) {
    var hoy = K.nocheDeHoy(), l = [-3, -2, -1, 0, 1, 2, 3].map(function (k) { var f = K.sumarDias(e.fn, k); return f < hoy ? null : { f: f, k: k, b: buenas(f, v) }; }).filter(Boolean);
    hoja(T('mnNochesMax'), [h('p', { txt: T('mnNochesMaxX') }), l.length ? lista(l.map(function (x) { return fila({ id: 'n' + x.k, r: lunita(x.b.n.fase), t: mayus(K.fmt(K.instanteLocal(x.f, 12, 0), { weekday: 'long', day: 'numeric', month: 'long' })), s: x.b.min >= 20 ? T('mnBuenRato', { t: K.duracion(x.b.min), h: K.hora(enDate(x.b.m.u)) }) : T('mnConLunaLluvia'), e: !x.k ? h('span', { cls: 'mo-eti bien', txt: T('mnMaximo') }) : null, f: function () { cerrarHoja(); irNoche(x.f); } }); })) : h('p', { txt: T('mnYaPaso') })]);
  }

  /* ══ 15.5 · LOS SATELITES ══════════════════════════════════════════════════════════════════════════════════════════ */
  var RENUEVA = '';
  function nocheDelPaso(p) { return K.partes(p.max.t).hour < 12 ? K.sumarDias(K.fechaLocal(p.max.t), -1) : K.fechaLocal(p.max.t); }
  function cuandoPaso(p) { var f = nocheDelPaso(p), hoy = K.nocheDeHoy(); return guion([f === hoy ? X('cieloEstaNoche') : '', f === hoy ? K.dia(p.ini.t) : mayus(K.dia(p.ini.t)), K.hora(p.ini.t)]); }   // un paso de «esta noche» puede ser ya mañana, a las seis: el dia, siempre
  /* un paso de verdad, pintado en todo el cielo: por donde entra, por donde sale y sus horas, entre las estrellas de ese momento */
  function trayecto(g, en, dpr, p) {
    var q = [], a = p.ini.t.getTime(), b = p.fin.t.getTime(); for (var i = 0; i <= 60; i++) { var d = K.dondeSat(p.s, new Date(a + (b - a) * i / 60)), x = d && en(d.alt, d.az); if (x) q.push(x); } if (q.length < 2) return;
    g.strokeStyle = '#F5C76B'; g.lineWidth = 2.6 * dpr; g.lineCap = 'round'; g.beginPath(); q.forEach(function (x, i) { if (i) g.lineTo(x[0], x[1]); else g.moveTo(x[0], x[1]); }); g.stroke();
    var z = q[q.length - 1], y = q[q.length - 4] || q[0], an = Math.atan2(z[1] - y[1], z[0] - y[0]); g.fillStyle = '#F5C76B'; g.beginPath(); g.moveTo(z[0] + 7 * dpr * Math.cos(an), z[1] + 7 * dpr * Math.sin(an)); [2.5, -2.5].forEach(function (k) { g.lineTo(z[0] + 9 * dpr * Math.cos(an + k), z[1] + 9 * dpr * Math.sin(an + k)); }); g.fill();
    g.beginPath(); g.arc(q[0][0], q[0][1], 4 * dpr, 0, 7); g.fill();
    g.font = '700 ' + 12 * dpr + 'px system-ui, sans-serif'; g.textBaseline = 'middle'; [[q[0], p.ini.t], [z, p.fin.t]].forEach(function (x) { var s = K.hora(x[1]), w = g.measureText(s).width + 12 * dpr, l = Math.max(2 * dpr, Math.min(g.canvas.width - w - 2 * dpr, x[0][0] - w / 2)), ar = x[0][1] > g.canvas.height / 2 ? x[0][1] + 11 * dpr : x[0][1] - 31 * dpr; ar = Math.max(2 * dpr, Math.min(g.canvas.height - 60 * dpr, ar)); g.fillStyle = 'rgba(5,9,22,.86)'; g.beginPath(); if (g.roundRect) g.roundRect(l, ar, w, 20 * dpr, 7 * dpr); else g.rect(l, ar, w, 20 * dpr); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText(s, l + 6 * dpr, ar + 10.5 * dpr); });
  }
  function cuadroPaso(c, p, f) { cuadro(c, { cls: 'todo', t: nombreCorto(p.s), s: guion([cuandoPaso(p), T('mnHastaG', { g: G.num(p.max.alt) })]), a: K.textoPaso(p).slice(0, 3).join('. '), f: f, pinta: function (cv, dpr) { cieloEn(cv, dpr, p.max.t, { cenital: true, fov: 206, az: 180, nombres: false, profundo: false, sinSat: true }, function (g, en, q) { trayecto(g, en, q, p); }); } }); }
  /* por el dia en que pasan: uno de la noche del martes puede ser ya el miercoles, a las siete */
  function pasosPorDia(c) {
    var d = K.S.sat.datos; if (!d) { if (K.S.sat.fallo) c.appendChild(estado({ cls: 'mal', i: 'wifi-off', t: X('cieloSatSinDatos') })); else c.appendChild(Z.espera()); return; }
    if (!K.satVivos(Date.now()).length) { c.appendChild(estado({ cls: 'mal', i: 'clock', t: T('mnOrbitasViejas'), x: X('cieloSatFuera', { f: K.diaAnio(new Date(K.epoca())) }) })); return; }
    var l = K.pasosProximos(), no = '', li = null, hoy = K.nocheDeHoy(); if (!l.length) c.appendChild(estado({ i: 'satellite', t: T('mnNoPasa'), x: X('cieloSatNingunoSemana') }));
    l.forEach(function (p) { var f = K.fechaLocal(p.ini.t); if (f !== no) { no = f; c.appendChild(h2(mayus(K.dia(p.ini.t)))); li = lista([]); c.appendChild(li); } li.appendChild(fila({ id: p.s.clave, k: 'ev' + K.idEvento(p), i: 'satellite', t: nombreCorto(p.s), s: guion([nocheDelPaso(p) === hoy ? X('cieloEstaNoche') : '', tramoH(p.ini.t, p.fin.t), T('mnHastaG', { g: G.num(p.max.alt) }), K.hacia(p.max.az)]), e: K.tieneAviso(p) ? h('span', { cls: 'mo-eti bien', txt: T('mnConAviso') }) : null, f: abreEvento(p) })); });
  }
  PINTA.cisat = function (c) {
    if (!lista1(c)) return; var d = K.S.sat.datos, l = d ? K.pasosProximos() : [], p = l[0], vivos = d ? K.satVivos(Date.now()) : [];
    cab(c, { t: X('cieloCalSatelites'), x: d ? T('mnSatX', { f: K.diaAnio(new Date(K.epoca())) }) : X('cieloSatSinDatos') });
    if (p) cuadroPaso(c, p, abreEvento(p));
    if (RENUEVA) c.appendChild(h('div', { role: 'status' }, nota(RENUEVA, 'refresh-cw')));
    if (d) { c.appendChild(lista(d.sat.map(function (s) { var q = l.filter(function (x) { return x.s === s; })[0]; return fila({ id: s.clave, k: s.clave, i: 'satellite', t: nombreCorto(s), s: vivos.indexOf(s) < 0 ? T('mnOrbitasViejas') : q ? guion([cuandoPaso(q), T('mnHastaG', { g: G.num(q.max.alt) })]) : T('mnSinPasos7'), f: function () { ver('cicosa', { sel: { sat: s.clave }, t: q ? q.max.t : null }); } }); }))); }
    pasosPorDia(c); c.appendChild(ayuda(X('cieloSatNota')));
    c.appendChild(pie({ t: T('mnActualizar'), i: 'refresh-cw', f: function () { RENUEVA = T('mnActualizando'); pintar(false); var f = function () { return K.S.sat.datos ? K.diaAnio(new Date(K.epoca())) : ''; }; K.renovar().then(function (si) { RENUEVA = T(si ? 'mnOrbitasNuevas' : 'mnOrbitasIgual', { f: f() }); }, function () { RENUEVA = K.S.sat.datos ? T('mnOrbitasNo', { f: f() }) : X('cieloSatSinDatos'); }).then(function () { repintar('cisat'); }); } }));
  };

  /* ══ 15.6 · RECORDARLO ═══ la semana con el dia marcado, la hora (la de aqui y, si el movil va con otra, tambien la suya) y dos maneras: el
     calendario del movil, revisando antes lo que se va a añadir, o un aviso en la app. «Volver» no añade nada */
  function horaMovil(t) { try { var z = Intl.DateTimeFormat().resolvedOptions().timeZone, o = { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }, a = new Intl.DateTimeFormat(G.loc(), o).format(t); return a === K.hora(t) ? '' : a + ' (' + String(z).split('/').pop().replace(/_/g, ' ') + ')'; } catch (e) { return ''; } }
  PINTA.cirecordar = function (c, p) {
    if (!lista1(c)) return; var e = eventoDe(p.id); if (!e) { cab(c, { t: T('mnRecordarPaso'), x: T('mnYaPaso') }); c.appendChild(pie({ t: T('mnCalendario'), i: 'calendar-days', f: irA('cicalendario') })); return; }
    var paso = e.tipo === 'paso', tr = K.tramoEvento(e), f = K.fechaLocal(tr[0]), lu = K.sumarDias(f, -((K.instanteLocal(f, 12, 0).getUTCDay() + 6) % 7)), otra = horaMovil(tr[0]), puesto = K.tieneAviso(e), vivo1 = e.t.getTime() > Date.now() - K.avisoVivo;
    cab(c, { t: paso ? T('mnRecordarPaso') : T('mnRecordarlo'), x: T('mnRecordarX') });
    c.appendChild(tarjeta('mn-sem', [h('h2', { txt: paso ? nombreCorto(e.s) : K.tituloEvento(e) }), h('ol', { 'aria-hidden': 'true' }, [0, 1, 2, 3, 4, 5, 6].map(function (i) { var q = K.sumarDias(lu, i), d = K.instanteLocal(q, 12, 0); return h('li', { cls: q === f ? 'si' : '' }, [h('small', { txt: K.fmt(d, { weekday: 'narrow' }) }), h('b', { txt: K.fmt(d, { day: 'numeric' }) })]); })), h('p', { cls: 'cu', txt: guion([mayus(K.fmt(tr[0], { weekday: 'long', day: 'numeric', month: 'long' })), tramoH(tr[0], tr[1])]) })]));
    if (paso) { cuadroPaso(c, e, function () { K.irAlMapa({ sat: e.s.clave, t: e.max.t }); }); c.appendChild(tarjeta('', [puntos(K.textoPaso(e))])); }
    c.appendChild(lista([
      fila({ i: 'clock', t: T('mnHoraCanarias'), s: guion([tramoH(tr[0], tr[1]), otra ? T('mnHoraMovil', { h: otra }) : '']) }),
      fila({ id: 'calendario', k: 'calendario', i: 'calendar-plus', t: T('mnCalMovil'), s: T('mnCalMovilX'), f: function () { revisa(e, tr); } }),
      vivo1 ? fila({ id: 'aviso', k: 'aviso', i: puesto ? 'bell-ring' : 'bell', t: T('mnAvisoApp'), s: puesto ? T('mnConAviso') : T('mnAvisoAppX'), si: puesto, d: h('span', { cls: 'mn-int', 'aria-hidden': 'true' }), f: function () { if (puesto) K.quitarAviso(K.idEvento(e)); else { K.ponerAviso(e); U.aviso(X('cieloAvisoPuesto')); } p.hecho = !puesto; pintar(false); } }) : null].filter(Boolean), 'mn-flu'));
    c.appendChild(ayuda(X('cieloAvisosNota')));
    c.appendChild(pie({ t: p.hecho || puesto ? T('mnVolver') : T('mnVolverSin'), i: 'arrow-left', f: volver }));
  };
  function revisa(e, tr) {
    var s = sitio(), paso = e.tipo === 'paso';
    hoja(T('mnCalMovil'), [h('p', { txt: T('mnRevise') }), h('dl', { cls: 'mn-dl' }, [[T('mnQueSe'), K.tituloIcs(e)], [T('mnHoraCanarias'), guion([K.dia(tr[0]), tramoH(tr[0], tr[1])])], [T('mnPunto'), s ? s.n : T('mnSinSitio')], [T('mnAvisoCal'), T(paso ? 'mnMediaHora' : 'mnUnDia')]].map(function (x) { return h('div', {}, [h('dt', { txt: x[0] }), h('dd', { txt: x[1] })]); }))],
      [bt({ cls: 'mo-no', 'data-op': 'no', txt: T('mhCancelar'), toque: cerrarHoja }), bt({ cls: 'mo-si', 'data-op': 'anade', txt: X('cieloAlCalendario'), toque: function () { cerrarHoja(); K.alCalendario(e, null, s, function (r) { if (r === 'descargado') U.aviso(X(paso ? 'cieloIcsListoPaso' : 'cieloIcsListo')); }); } })]);
  }
  PINTA.ciavisos = function (c) {
    if (!lista1(c)) return; var l = K.eventosAvisados();
    cab(c, { t: X('cieloMisAvisos'), x: l.length ? null : T('mnSinAvisosP') });
    if (l.length) { c.appendChild(lista(l.map(filaAviso))); c.appendChild(chips([{ id: 'quita', i: 'trash-2', t: X('cieloAvisosQuitarTodos'), f: function () { l.forEach(function (e) { K.quitarAviso(K.idEvento(e)); }); pintar(false); } }])); }
    c.appendChild(ayuda(X('cieloAvisosNota'))); c.appendChild(pie({ t: T('mnCalendario'), i: 'calendar-days', f: irA('cicalendario') }));
  };
  function filaAviso(e) { var id = apunta(e); return fila({ id: e.tipo, k: 'av' + id, r: icoEvento(e), t: e.tipo === 'paso' ? nombreCorto(e.s) : K.tituloEvento(e), s: e.tipo === 'paso' ? cuandoPaso(e) : mayus(K.dia(e.t)), e: cuandoToca(e), f: function () { ver('cirecordar', { id: id }); } }); }
  function cuandoToca(e) { var f = e.tipo === 'paso' ? nocheDelPaso(e) : nocheDelEvento(e), hoy = K.nocheDeHoy(), k = f === hoy ? 'cieloAvisoHoy' : f === K.sumarDias(hoy, 1) ? 'cieloAvisoManana' : ''; return k ? h('span', { cls: 'mo-eti ojo', txt: X(k) }) : null; }

  /* ── ARRANQUE ── lo que abre el panel del cielo, desde donde sea, lleva a estas paginas si hay un modo puesto; sin modo o en una pantalla grande,
     el panel de siempre */
  var PESTANA = { noche: 'cielo', calendario: 'cicalendario', catalogo: 'cicatalogo', mapa: 'cicarta', donde: 'cidonde' };
  var DESTINO = { noche: ['cielo'], luna: ['ciluna'], planetas: ['ciplanetas'], satelites: ['cisat'], vialactea: ['civia'], sol: ['cisol'], fotos: ['cisol'], guia: ['ciguia'], mejores: ['cimejor'], sistema: ['cisistema'], nubes: ['cinubes'], lluvia: ['cicalendario', { cal: 'lluvia' }], eclipse: ['cicalendario', { cal: 'eclipse' }], catalogo: ['cicatalogo'], donde: ['cidonde'], teide1: ['citeide1'] };
  /* desde las paginas del cielo, «atras» lleva a «Esta noche» y de ahi a donde se estaba */
  function abreCielo(v, d) { if (Z.abierto()) ver(v, d); else if (v === 'cielo') abrir('cielo', d); else Z.dentroDe(['cielo'], v, d); }
  function irDestino(q, que) {
    if (q === 'catalogo' && que) { porNombre(que); return; }
    var x = DESTINO[q] || DESTINO.noche; if (K && K.S.datos && !/^(catalogo|donde|lluvia|eclipse)$/.test(q)) { K.S.fecha = K.nocheDeHoy(); K.S.fechaElegida = false; }   // se pregunta por esta noche
    abreCielo(x[0], x[1] && JSON.parse(JSON.stringify(x[1])));
  }
  /* el buscador de la app lleva a una ficha por su nombre: la que se llama asi o, si hay varias, la lista */
  function porNombre(q) {
    abreCielo('cielo'); var ya = function () { if (!activo() || !Z.abierto()) return; var l = K.buscables().filter(function (x) { return K.casaBusqueda(q, x.des, x.nombre + ' ' + x.des); }), uno = l.filter(function (x) { return x.nombre === q; })[0] || (l.length === 1 ? l[0] : null); if (uno) ver(uno.sel.con ? 'cifigura' : 'cicosa', uno.sel.con ? { ab: uno.sel.con } : { sel: uno.sel }); else ver('cibuscar', { q: q }); };
    if (K && K.S.datos) ya(); else if (PIDE) PIDE.then(function () { if (K) ya(); });
  }
  function girar(a) {   // el movil tumbado: lo mismo, en el panel de siempre
    if (!a || !MIAS[a.v]) return false; if (!K) return true;
    var v = a.v, p = v === 'cicarta' || v === 'ciguardar' ? 'mapa' : /^ci(calendario|evento|lluvia|sat|recordar|avisos)$/.test(v) ? 'calendario' : /^ci(catalogo|buscar|cosa|con|figura)$/.test(v) ? 'catalogo' : /^ci(donde|sitios|normas|consejos|fuentes)$/.test(v) ? 'donde' : 'noche';
    if (v === 'cisat') K.S.cal = 'satelites'; else if (a.d && a.d.cal) K.S.cal = a.d.cal; window.TG_CIELO.ver(p); return true;
  }
  /* y al ponerlo de pie otra vez, del panel a las paginas */
  function traer() { var p = $('cielo-panel'); if (!activo() || !p || p.style.display !== 'flex') return; var e = window.TG_CIELO && window.TG_CIELO.estado, v = PESTANA[e && e.pestana] || 'cielo', cal = e && e.cal; if (window.TG_CIELO) window.TG_CIELO.cerrar(); else p.style.display = 'none'; abreCielo(v, v === 'cicalendario' ? { cal: cal } : {}); }
  function enganchaPublico(q) {
    if (q.enModos) return; q.enModos = true; enganchar(q); var ab = q.abrir, ve = q.ver, iq = q.ir, listo = function () { return PIDE || Promise.resolve(); };
    q.abrir = function () { if (!activo()) return ab.apply(q, arguments); if (!una()) abrir('cielo'); };
    q.ver = function (p, f) { if (!activo()) return ve.apply(q, arguments); if (f && K) { K.S.fecha = f; K.S.fechaElegida = f !== K.nocheDeHoy(); } abreCielo(PESTANA[p] || 'cielo'); return listo(); };
    q.ir = function (d, que) { if (!activo()) return iq.apply(q, arguments); irDestino(d, que); return listo(); };
  }
  /* ── LA VISITA GUIADA DEL CIELO ── es la de siempre (TOURS.cielo, modulos/guia.js), con sus mismos pasos; aqui cada uno abre su pagina y Jérôme
     señala lo que hay en ella. Los textos que hablaban de pestañas y de 📅 tienen el suyo (mnVis…) */
  var VISITA = { guiaCiPestanas: ['cielo', '.mn-cua', 'mnVisIntro', 'mnVisIntroT'], guiaCiNoche: ['cielo', '.mn-noc', 'mnVisNoche'], guiaCiIndice: ['cinubes', '.mn-ind', 'mnVisIndice'], guiaCiGuiada: ['ciguia', '.mn-cua'], guiaCiPlanetas: ['ciplanetas', '.mo-lst', 'mnVisPlanetas'], guiaCiCalendario: ['cicalendario', '.mo-chs'],
    guiaCiCatalogo: ['cibuscar', '.mn-buc, .mo-chs'], guiaCiCarta: ['cicarta', '.mn-car'], guiaCiApunte: ['ciapunta', '.mo-ops'], guiaCiRoja: ['cielo', '[data-op="rojo"]'], guiaCiSubir: ['cidonde', '.mn-off', 'mnVisSubir'], guiaCiDonde: ['cidonde', '.mo-ops'], guiaCiFin: ['cielo', '', 'mnVisFin'] };
  function adaptaVisita(q) {
    var t = q.tours && q.tours.cielo; if (!t || t.enModos) return; t.enModos = true;
    var fin = t.alAcabar; t.alAcabar = function () { if (activo() && una()) { GU.va = false; if (Z.pila().length > 1) abrir('cielo'); } else if (fin) fin.apply(this, arguments); };
    t.capitulos.forEach(function (ca) { ca.pasos.forEach(function (p) {
      var v = VISITA[p.k]; if (!v) return; var sel = p.sel, den = p.dentro, an = p.antes, co = p.coloca, tt = p.t, si = function () { return activo(); }, que = function () { return v[1] ? Z.panel().querySelectorAll('.mo-h ' + v[1].split(', ').join(', .mo-h ')) : []; };
      if (sel) { p.sel = function () { return si() ? que() : typeof sel === 'function' ? sel() : D.querySelectorAll(sel); }; p.dentro = function () { return si() ? Z.panel() : den ? D.querySelectorAll(den) : []; }; }
      if (v[2]) p.clave = function () { return si() ? v[2] : ''; };
      if (v[3]) Object.defineProperty(p, 't', { configurable: true, get: function () { return si() ? v[3] : tt; } });
      p.antes = function () { if (!si()) return an ? an() : null; if (una() !== v[0]) { if (v[0] === 'cibuscar') ver(v[0], { foco: false }); else ver(v[0]); } if (K && K.S.datos) return null; return PIDE; };
      p.coloca = function () { if (!si()) { if (co) co(); return; } var n = que()[0], P = Z.panel(); if (n) P.scrollTop += n.getBoundingClientRect().top - P.getBoundingClientRect().top - 78; else P.scrollTop = 0; };
    }); });
  }
  function iniciar() {
    ['mnVisIntro', 'mnVisIntroT', 'mnVisNoche', 'mnVisIndice', 'mnVisPlanetas', 'mnVisSubir', 'mnVisFin'].forEach(function (k) { UI_TX[k] = MODOS_CIELO_UI[k]; }); Z.alLlegar('TG_GUIA', adaptaVisita);   // guia.js busca sus textos en los de la app
    var P = Z.panel(), base = U.ABRE.cielo; U.ABRE.cielo = function () { if (activo()) abrir('cielo'); else base(); };
    var ir0 = window.TG_CIELO_IR; window.TG_CIELO_IR = function (q, que) { if (activo()) irDestino(q, que); else ir0(q, que); };
    Z.alLlegar('TG_CIELO', enganchaPublico);
    /* lo abra quien lo abra (el 🔭 de la barra, un enlace con #cielo): el panel de siempre no llega a verse */
    var p0 = $('cielo-panel'); if (p0) new MutationObserver(traer).observe(p0, { attributes: true, attributeFilter: ['style'] });
    P.addEventListener('click', enVivo); P.addEventListener('mo-pagina', function (e) { alCambiar(e.detail || ''); });
    Z.GIRAN.push(girar); Z.OCUPAN.push(function () { return !!(K && K.vista()); }); window.addEventListener('resize', function () { setTimeout(traer, 80); });
    ['online', 'offline'].forEach(function (x) { window.addEventListener(x, function () { if (una()) repintar('cielo', 'cinubes', 'cisat'); }); });
    /* «esta noche» sigue al reloj tambien con la pagina abierta: al volver a la app y cada minuto */
    var reloj = function () { if (!una() || !K || !K.S.datos || K.S.fechaElegida || K.vozViva() || GU.va) return; if (K.S.fecha !== K.nocheDeHoy()) { K.cambiarFecha(K.nocheDeHoy()); K.S.fechaElegida = false; } };
    D.addEventListener('visibilitychange', function () { if (!D.hidden) { reloj(); repintar('cielo'); } }); setInterval(reloj, 60000);
    Z.ENCAJAN.push(['.mn-noc', '.cual span', ['mo-prieta']], ['html.mn-en .mo-int > h1', 'span', ['mn-ancho', 'mn-menor', 'mn-menos', 'mo-parte']]); traer(); U.pintarBarra();
  }
  /* un aviso puesto para hoy o mañana, en «Hoy en la isla» del Inicio: «al abrir la app lo verá» (sin cargar el modulo del cielo, que pesa) */
  S.cieloSuyo = function () {
    var l = []; try { l = JSON.parse(localStorage.getItem('tgo_cielo_avisos_v1')) || []; } catch (e) {} var ya = Date.now(), a = l.filter(function (x) { return x && x.t > ya - 36e5 && x.t < ya + 48 * 36e5; }).sort(function (x, y) { return x.t - y.t; })[0]; if (!a) return null;
    var d = function (t) { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Atlantic/Canary' }).format(new Date(t)); }, n = Math.round((Date.parse(d(a.t)) - Date.parse(d(ya))) / 864e5), c = n < 2 ? new Intl.RelativeTimeFormat(G.loc(), { numeric: 'auto' }).format(n, 'day') : new Intl.DateTimeFormat(G.loc(), { weekday: 'long', timeZone: 'Atlantic/Canary' }).format(new Date(a.t));
    return { t: T('mnSuAviso'), s: guion([mayus(c), U.hora(a.t)]), f: function () { abreCielo('ciavisos'); } };
  };
  /* para tools/probar_modos_cielo.js */
  M.cielo = { abrir: abreCielo, paginas: Object.keys(MIAS), filas: MODOS_CIELO_UI, piezas: function () { return K; }, recuerdo: R, guia: GU, visita: VISITA, eventoDe: eventoDe, eclSol: datosSol, eclLuna: datosLuna, estrellasDe: estrellasDe, lamina: laminaCarta, lleva: LLEVA, destino: irDestino };
  iniciar();
})();
