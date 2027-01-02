/* modulos/modos.js — LOS TRES MODOS: el Inicio, la barra, «Más», los favoritos, la tarjeta del lugar y el selector
   (nota 154, 24 de diciembre de 2026).

   QUE ES. El diseño V9 de Jerome: «La idea es clara. Si puedes mejorar cosas proponelo». Una sola app con tres
   aspectos: «Modo aventura», «Oro volcánico» y «Jérôme le guía». Los colores y la letra estan en modulos/modos.css;
   aqui, lo que en cada modo se coloca de otra manera.

   LO QUE NO HACE. No cambia ninguna funcion de la app ni guarda nada de lo suyo: cada boton llama a la funcion que ya
   existia (abrirCuerpo, toggleBusPanel, setCategory…). Por eso al cambiar de modo no se pierde nada: ni la ruta, ni los
   filtros, ni la busqueda, ni los favoritos, ni la sesion. Es la misma pagina con otra ropa.

   COMO LLEGA. Lo pide el arranque de index.html (bloque LOS TRES MODOS), solo con el interruptor encendido
   (MODOS_PUBLICO) o, en un movil suelto, abriendo la app una vez con #modos al final de la direccion. Con el
   interruptor apagado nada de esto se descarga y la app es la de siempre. #modos-no lo quita.

   LO QUE GUARDA. localStorage «tenerife.modo» = {"v":1,"m":"oro"}, y nada mas. Si no se puede guardar, el modo vale
   hasta cerrar la app y se dice.

   LAS VISTAS (html[data-vista]): «inicio», «mapa», «mas» y «favoritos». Son capas por encima del mapa y por debajo de
   los paneles de siempre: se abre un panel desde el Inicio, se cierra y se vuelve al Inicio. Si algo mueve el mapa
   (una ruta, una linea, «ver en el mapa»), al cerrarse el panel se queda a la vista el mapa. «Atrás» (TG_ATRAS) va
   deshaciendo el camino. La disposicion nueva es del movil (menos de 768 px); en pantallas grandes, colores y letra.

   LA TARJETA DEL LUGAR. El globo de siempre (htmlGlobo y todo lo que le añaden los modulos: el audio, el mar, los
   avisos, «Visitado») se saca del mapa con sus botones ya puestos y se enseña abajo. No hay un segundo globo que
   mantener.

   COMO SE PINTA. createElement y textContent. innerHTML, solo para los dibujos fijos de este fichero (ICO, de Lucide,
   ISC: vendor/LICENSE-lucide.txt). Los textos, de MODOS_UI (once idiomas) o de los de la app. Las fotos llevan su
   credito (FOTOS).

   tools/probar_modos.js: los seis cambios de modo con cosas abiertas, cinco anchos, once idiomas y el contraste. */
(function () {
  'use strict';
  if (window.TG_MODOS) return;
  var D = document, H = D.documentElement;
  var CLAVE = 'tenerife.modo', VERSION = 1, DIR = './modulos/modos/';
  var ORDEN = ['aventura', 'oro', 'jerome'];
  var MODOS = {
    aventura: { n: 'modoAventura', q: 'modoAventuraTxt', c: '#D6FA6C', barra: '#303391', fondo: '#0D1934' },
    oro:      { n: 'modoOro',      q: 'modoOroTxt',      c: '#F4CD85', barra: '#0B182A', fondo: '#0B182A' },
    jerome:   { n: 'modoJerome',   q: 'modoJeromeTxt',   c: '#2FA08E', barra: '#F5F8F1', fondo: '#F5F8F1' }
  };
  /* las fotos, de Wikimedia Commons, recortadas: su autor y su licencia se ven en el Inicio y en «Más» */
  var FOTOS = {
    teide:      { f: 'teide.webp', a: 'John Sears', l: 'CC BY 4.0', u: 'https://commons.wikimedia.org/wiki/File:Mount_Teide_at_sunset.jpg' },
    teresitas:  { f: 'teresitas.webp', a: 'Carlos Teixidor Cadenas', l: 'CC BY 4.0', u: 'https://commons.wikimedia.org/wiki/File:La_playa_de_Las_Teresitas,_en_la_isla_de_Tenerife._Espa%C3%B1a._Spain.jpg' },
    'ciudad-laguna': { f: 'laguna.webp', a: 'dronepicr', l: 'CC BY 2.0', u: 'https://commons.wikimedia.org/wiki/File:Street_with_view_to_the_church_Iglesia_de_la_Concepci%C3%B3n_in_San_Crist%C3%B3bal_de_La_Laguna_on_Tenerife,_Spain_(48225413182).jpg' },
    'roques-garcia': { f: 'roques.webp', a: 'Christoph Strässler', l: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Roques_de_Garc%C3%ADa_and_Roque_Cinchado,_Tenerife,_Spain.jpg' },
    'el-medano': { f: 'medano.webp', a: 'Papm1949', l: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:ES7020049_Tenerife_Monta%C3%B1a_Roja,_playa_de_El_M%C3%A9dano.jpg' },
    masca:      { f: 'masca.webp', a: 'Thomas Tolkien', l: 'CC BY 2.0', u: 'https://commons.wikimedia.org/wiki/File:Masca_Tenerife_panoramic.jpg' },
    'nucleo-los-gigantes': { f: 'gigantes.webp', a: 'Thomas Tolkien', l: 'CC BY 2.0', u: 'https://commons.wikimedia.org/wiki/File:Los_Gigantes_Tenerife_with_cliffs.jpg' }
  };
  var ZONA = 'Atlantic/Canary';
  /* SIN-TRADUCIR: MODOS_LOCALE codigos de idioma para Intl (horas y numeros), no textos */
  var MODOS_LOCALE = { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', nl: 'nl-NL', zh: 'zh-CN', zht: 'zh-TW', bg: 'bg-BG', pl: 'pl-PL', ro: 'ro-RO' };

  var MODOS_UI = {
    "modoBoton": {"es": "Modo", "en": "Mode", "fr": "Mode", "de": "Modus", "it": "Modo", "nl": "Modus", "zh": "模式", "zht": "模式", "bg": "Режим", "pl": "Tryb", "ro": "Mod"},
    "modoAventura": {"es": "Modo aventura", "en": "Adventure mode", "fr": "Mode aventure", "de": "Abenteuer-Modus", "it": "Modalità avventura", "nl": "Avontuur\u00admodus", "zh": "冒险模式", "zht": "冒險模式", "bg": "Режим приключение", "pl": "Tryb przygody", "ro": "Modul aventură"},
    "modoOro": {"es": "Oro volcánico", "en": "Volcanic gold", "fr": "Or volcanique", "de": "Vulkangold", "it": "Oro vulcanico", "nl": "Vulkanisch goud", "zh": "火山金", "zht": "火山金", "bg": "Вулканично злато", "pl": "Wulkaniczne złoto", "ro": "Aur vulcanic"},
    "modoJerome": {"es": "Jérôme le guía", "en": "Jérôme guides you", "fr": "Jérôme vous guide", "de": "Jérôme führt Sie", "it": "Jérôme La guida", "nl": "Jérôme gidst u", "zh": "热罗姆带您游", "zht": "熱羅姆帶您遊", "bg": "Жером Ви води", "pl": "Jérôme prowadzi", "ro": "Jérôme vă ghidează"},
    "modoAventuraTxt": {"es": "Colorido, con retos y con Jérôme de excursión.", "en": "Colourful, with challenges and Jérôme out exploring.", "fr": "Coloré, avec des défis et Jérôme en balade.", "de": "Farbenfroh, mit Herausforderungen und Jérôme auf Tour.", "it": "Colorato, con sfide e Jérôme in gita.", "nl": "Kleurrijk, met uitdagingen en Jérôme op pad.", "zh": "色彩鲜明，有挑战，热罗姆陪您出游。", "zht": "色彩鮮明，有挑戰，熱羅姆陪您出遊。", "bg": "Цветен, с предизвикателства и с Жером на излет.", "pl": "Kolorowy, z wyzwaniami i z Jérôme’em na wycieczce.", "ro": "Colorat, cu provocări și cu Jérôme în excursie."},
    "modoOroTxt": {"es": "Fotos grandes y calma. El más parecido al de siempre.", "en": "Large photos and calm. The closest to the usual look.", "fr": "Grandes photos et sérénité. Le plus proche du style habituel.", "de": "Große Fotos und Ruhe. Dem gewohnten Stil am ähnlichsten.", "it": "Foto grandi e calma. Il più simile a quello di sempre.", "nl": "Grote foto’s en rust. Lijkt het meest op de vertrouwde stijl.", "zh": "大图、沉静，最接近原来的样子。", "zht": "大圖、沉靜，最接近原來的樣子。", "bg": "Големи снимки и спокойствие. Най-близо до досегашния.", "pl": "Duże zdjęcia i spokój. Najbardziej podobny do dotychczasowego.", "ro": "Fotografii mari și calm. Cel mai apropiat de cel de până acum."},
    "modoJeromeTxt": {"es": "Claro y sencillo. Se lee mejor a pleno sol.", "en": "Light and simple. Easier to read in full sun.", "fr": "Clair et simple. Plus lisible en plein soleil.", "de": "Hell und einfach. Bei voller Sonne besser lesbar.", "it": "Chiaro e semplice. Si legge meglio in pieno sole.", "nl": "Licht en eenvoudig. Beter leesbaar in de volle zon.", "zh": "明亮简洁，阳光下更易阅读。", "zht": "明亮簡潔，陽光下更易閱讀。", "bg": "Светъл и прост. Чете се по-лесно на силно слънце.", "pl": "Jasny i prosty. Łatwiej czytać w pełnym słońcu.", "ro": "Deschis și simplu. Se citește mai ușor în plin soare."},
    "modoElija": {"es": "Elija su estilo", "en": "Choose your style", "fr": "Choisissez votre style", "de": "Wählen Sie Ihren Stil", "it": "Scelga il Suo stile", "nl": "Kies uw stijl", "zh": "选择您的风格", "zht": "選擇您的風格", "bg": "Изберете своя стил", "pl": "Wybór stylu", "ro": "Alegeți-vă stilul"},
    "modoQueAncha": {"es": "Aquí cambian los colores y la letra. En el móvil, también las pantallas.", "en": "Here the colours and lettering change. On your phone, the screens do too.", "fr": "Ici, les couleurs et la police changent. Sur le mobile, les écrans aussi.", "de": "Hier ändern sich Farben und Schrift, auf dem Handy auch die Ansichten.", "it": "Qui cambiano i colori e i caratteri. Sul telefono, anche le schermate.", "nl": "Hier veranderen de kleuren en de letters. Op uw telefoon ook de schermen.", "zh": "此处更换的是颜色和字体；在手机上，页面布局也会改变。", "zht": "此處更換的是顏色和字型；在手機上，頁面版面也會改變。", "bg": "Тук се променят цветовете и шрифтът. На телефона – и екраните.", "pl": "Tutaj zmieniają się kolory i krój pisma. W telefonie także ekrany.", "ro": "Aici se schimbă culorile și literele. Pe telefon, și ecranele."},
    "modoElijaTxt": {"es": "Toque uno y mire cómo queda. Su ruta, sus favoritos y su búsqueda no cambian.", "en": "Tap one to see how it looks. Your route, favourites and search stay the same.", "fr": "Touchez-en un pour voir le résultat. Votre itinéraire, vos favoris et votre recherche ne changent pas.", "de": "Tippen Sie auf einen Stil, um ihn anzusehen. Route, Favoriten und Suche bleiben gleich.", "it": "Ne tocchi uno per vedere come sta. Il percorso, i preferiti e la ricerca non cambiano.", "nl": "Tik er een aan om te zien hoe het staat. Uw route, favorieten en zoekopdracht blijven gelijk.", "zh": "点按即可预览。您的路线、收藏和搜索都不会改变。", "zht": "點按即可預覽。您的路線、收藏和搜尋都不會改變。", "bg": "Докоснете един, за да видите как изглежда. Маршрутът, любимите и търсенето не се променят.", "pl": "Wystarczy dotknąć, żeby zobaczyć efekt. Trasa, ulubione i wyszukiwanie się nie zmienią.", "ro": "Atingeți unul ca să vedeți cum arată. Traseul, favoritele și căutarea nu se schimbă."},
    "modoPropTxt": {"es": "Tenerife Go estrena tres estilos. Toque uno para verlo; puede cambiarlo cuando quiera.", "en": "Tenerife Go has three new styles. Tap one to see it; you can change it whenever you like.", "fr": "Tenerife Go a trois nouveaux styles. Touchez-en un pour le voir ; vous pourrez en changer quand vous voudrez.", "de": "Tenerife Go hat drei neue Stile. Tippen Sie auf einen, um ihn anzusehen; Sie können ihn jederzeit ändern.", "it": "Tenerife Go ha tre nuovi stili. Ne tocchi uno per vederlo; può cambiarlo quando vuole.", "nl": "Tenerife Go heeft drie nieuwe stijlen. Tik er een aan om hem te bekijken; u kunt altijd wisselen.", "zh": "Tenerife Go 推出三种新风格。点按即可预览，随时可以更换。", "zht": "Tenerife Go 推出三種新風格。點按即可預覽，隨時可以更換。", "bg": "Tenerife Go има три нови стила. Докоснете един, за да го видите; можете да го смените по всяко време.", "pl": "Tenerife Go ma trzy nowe style. Po dotknięciu widać podgląd; styl można zmienić w każdej chwili.", "ro": "Tenerife Go are trei stiluri noi. Atingeți unul ca să îl vedeți; îl puteți schimba oricând."},
    "modoUsar": {"es": "Usar este estilo", "en": "Use this style", "fr": "Utiliser ce style", "de": "Diesen Stil verwenden", "it": "Usare questo stile", "nl": "Deze stijl gebruiken", "zh": "使用此风格", "zht": "使用此風格", "bg": "Използвайте този стил", "pl": "Użyj tego stylu", "ro": "Folosiți acest stil"},
    "modoVistaPrevia": {"es": "Vista previa", "en": "Preview", "fr": "Aperçu", "de": "Vorschau", "it": "Anteprima", "nl": "Voorbeeld", "zh": "预览", "zht": "預覽", "bg": "Преглед", "pl": "Podgląd", "ro": "Previzualizare"},
    "modoEnUso": {"es": "En uso", "en": "In use", "fr": "Utilisé", "de": "Aktiv", "it": "In uso", "nl": "In gebruik", "zh": "使用中", "zht": "使用中", "bg": "Използва се", "pl": "W użyciu", "ro": "În uz"},
    "modoAplicado": {"es": "Estilo aplicado: {m}", "en": "Style applied: {m}", "fr": "Style appliqué : {m}", "de": "Stil übernommen: {m}", "it": "Stile applicato: {m}", "nl": "Stijl toegepast: {m}", "zh": "已应用风格：{m}", "zht": "已套用風格：{m}", "bg": "Приложен стил: {m}", "pl": "Zastosowano styl: {m}", "ro": "Stil aplicat: {m}"},
    "modoDeshacer": {"es": "Deshacer", "en": "Undo", "fr": "Annuler", "de": "Rückgängig", "it": "Annulla modifica", "nl": "Ongedaan maken", "zh": "撤销", "zht": "復原", "bg": "Отмяна", "pl": "Cofnij", "ro": "Reveniți"},
    "modoNoGuardado": {"es": "Este dispositivo no deja guardar el estilo: al cerrar la app volverá el de antes.", "en": "This device won’t let the style be saved: the previous one will return when you close the app.", "fr": "Cet appareil ne permet pas d’enregistrer le style : le précédent reviendra à la fermeture de l’app.", "de": "Dieses Gerät lässt das Speichern des Stils nicht zu: Nach dem Schließen der App ist der vorherige wieder da.", "it": "Questo dispositivo non permette di salvare lo stile: alla chiusura dell’app tornerà quello di prima.", "nl": "Op dit apparaat kan de stijl niet worden bewaard: na het sluiten van de app is de vorige terug.", "zh": "此设备无法保存风格：关闭应用后将恢复之前的风格。", "zht": "此裝置無法儲存風格：關閉應用程式後將恢復先前的風格。", "bg": "Това устройство не позволява стилът да се запази: след затваряне на приложението ще се върне предишният.", "pl": "To urządzenie nie pozwala zapisać stylu: po zamknięciu aplikacji wróci poprzedni.", "ro": "Acest dispozitiv nu permite salvarea stilului: la închiderea aplicației revine cel dinainte."},
    "modoClasico": {"es": "Volver al diseño de siempre", "en": "Go back to the usual design", "fr": "Revenir au design habituel", "de": "Zum gewohnten Design zurück", "it": "Torna al design di sempre", "nl": "Terug naar het vertrouwde ontwerp", "zh": "恢复原来的设计", "zht": "恢復原來的設計", "bg": "Назад към досегашния дизайн", "pl": "Wróć do dotychczasowego wyglądu", "ro": "Reveniți la aspectul obișnuit"},
    "modoApariencia": {"es": "Apariencia", "en": "Appearance", "fr": "Apparence", "de": "Darstellung", "it": "Aspetto", "nl": "Weergave", "zh": "外观", "zht": "外觀", "bg": "Външен вид", "pl": "Wygląd", "ro": "Aspect"},
    "modoMapa": {"es": "Mapa", "en": "Map", "fr": "Carte", "de": "Karte", "it": "Mappa", "nl": "Kaart", "zh": "地图", "zht": "地圖", "bg": "Карта", "pl": "Mapa", "ro": "Hartă"},
    "modoMiDia": {"es": "Mi día", "en": "My day", "fr": "Ma journée", "de": "Mein Tag", "it": "La mia giornata", "nl": "Mijn dag", "zh": "我的一天", "zht": "我的一天", "bg": "Моят ден", "pl": "Mój dzień", "ro": "Ziua mea"},
    "modoDiaBarra": {"es": "Mi día", "en": "My day", "fr": "Ma journée", "de": "Mein Tag", "it": "Giornata", "nl": "Mijn dag", "zh": "我的一天", "zht": "我的一天", "bg": "Моят ден", "pl": "Mój dzień", "ro": "Ziua mea"},
    "modoMas": {"es": "Más", "en": "More", "fr": "Plus", "de": "Mehr", "it": "Altro", "nl": "Meer", "zh": "更多", "zht": "更多", "bg": "Още", "pl": "Więcej", "ro": "Mai mult"},
    "modoQueHacemos": {"es": "¿Qué hacemos hoy?", "en": "What shall we do today?", "fr": "On fait quoi aujourd’hui ?", "de": "Was machen wir heute?", "it": "Che facciamo oggi?", "nl": "Wat doen we vandaag?", "zh": "今天做点什么？", "zht": "今天做點什麼？", "bg": "Какво ще правим днес?", "pl": "Co dziś robimy?", "ro": "Ce facem astăzi?"},
    "modoDescubra": {"es": "Descubra la isla con Jérôme", "en": "Discover the island with Jérôme", "fr": "Découvrez l’île avec Jérôme", "de": "Entdecken Sie die Insel mit Jérôme", "it": "Scopra l’isola con Jérôme", "nl": "Ontdek het eiland met Jérôme", "zh": "跟热罗姆一起探索岛屿", "zht": "跟熱羅姆一起探索島嶼", "bg": "Открийте острова с Жером", "pl": "Odkrywanie wyspy z Jérôme’em", "ro": "Descoperiți insula cu Jérôme"},
    "modoPreparar": {"es": "Preparar mi aventura", "en": "Plan my adventure", "fr": "Préparer mon aventure", "de": "Mein Abenteuer planen", "it": "Preparare la mia avventura", "nl": "Mijn avontuur plannen", "zh": "规划我的探险", "zht": "規劃我的探險", "bg": "Подготвям приключението си", "pl": "Zaplanuj moją przygodę", "ro": "Îmi pregătesc aventura"},
    "modoExplorar": {"es": "Explorar el mapa", "en": "Explore the map", "fr": "Explorer la carte", "de": "Karte erkunden", "it": "Esplorare la mappa", "nl": "De kaart verkennen", "zh": "浏览地图", "zht": "瀏覽地圖", "bg": "Разгледайте картата", "pl": "Odkryj mapę", "ro": "Explorați harta"},
    "modoLugares": {"es": "{n} lugares", "en": "{n} places", "fr": "{n} lieux", "de": "{n} Orte", "it": "{n} luoghi", "nl": "{n} plekken", "zh": "{n} 个地点", "zht": "{n} 個地點", "bg": "{n} места", "pl": "Miejsca: {n}", "ro": "Locuri: {n}"},
    "modoRetos": {"es": "Mis retos", "en": "My challenges", "fr": "Mes défis", "de": "Meine Ziele", "it": "Le mie sfide", "nl": "Mijn uitdagingen", "zh": "我的挑战", "zht": "我的挑戰", "bg": "Моите цели", "pl": "Moje wyzwania", "ro": "Provocările mele"},
    "modoRetosTxt": {"es": "Progreso y sellos", "en": "Progress and stamps", "fr": "Progrès et tampons", "de": "Fortschritt und Stempel", "it": "Progressi e timbri", "nl": "Voortgang en stempels", "zh": "进度与印章", "zht": "進度與印章", "bg": "Напредък и печати", "pl": "Postępy i pieczątki", "ro": "Progres și ștampile"},
    "modoEntrenar": {"es": "Entrenar", "en": "Work out", "fr": "S’entraîner", "de": "Trainieren", "it": "Allenarsi", "nl": "Trainen", "zh": "锻炼", "zht": "鍛鍊", "bg": "Тренировка", "pl": "Trening", "ro": "Antrenament"},
    "modoEntrenarTxt": {"es": "Rutinas y ejercicios", "en": "Routines and exercises", "fr": "Programmes et exercices", "de": "Trainingspläne und Übungen", "it": "Programmi ed esercizi", "nl": "Schema’s en oefeningen", "zh": "训练计划与动作", "zht": "訓練計畫與動作", "bg": "Програми и упражнения", "pl": "Plany i ćwiczenia", "ro": "Programe și exerciții"},
    "modoCielo": {"es": "Cielo", "en": "Sky", "fr": "Ciel", "de": "Himmel", "it": "Cielo", "nl": "Hemel", "zh": "星空", "zht": "星空", "bg": "Небе", "pl": "Niebo", "ro": "Cerul"},
    "modoCieloTxt": {"es": "Qué se ve esta noche", "en": "What’s up tonight", "fr": "Ce qu’on voit ce soir", "de": "Was heute Nacht zu sehen ist", "it": "Cosa si vede stanotte", "nl": "Wat er vannacht te zien is", "zh": "今晚能看到什么", "zht": "今晚能看到什麼", "bg": "Какво се вижда тази нощ", "pl": "Co widać tej nocy", "ro": "Ce se vede la noapte"},
    "modoGuaguas": {"es": "Guaguas", "en": "Buses", "fr": "Bus", "de": "Busse", "it": "Autobus", "nl": "Bussen", "zh": "公交", "zht": "公車", "bg": "Автобуси", "pl": "Autobusy", "ro": "Autobuze"},
    "modoGasolina": {"es": "Gasolina", "en": "Fuel", "fr": "Carburant", "de": "Tanken", "it": "Benzina", "nl": "Tanken", "zh": "加油", "zht": "加油", "bg": "Гориво", "pl": "Paliwo", "ro": "Carburant"},
    "modoMar": {"es": "Mar", "en": "Sea", "fr": "Mer", "de": "Meer", "it": "Mare", "nl": "Zee", "zh": "海况", "zht": "海況", "bg": "Море", "pl": "Morze", "ro": "Marea"},
    "modoFiestas": {"es": "Fiestas", "en": "Fiestas", "fr": "Fêtes", "de": "Feste", "it": "Feste", "nl": "Feesten", "zh": "节庆", "zht": "節慶", "bg": "Празници", "pl": "Święta", "ro": "Sărbători"},
    "modoCapas": {"es": "Capas", "en": "Layers", "fr": "Calques", "de": "Ebenen", "it": "Livelli", "nl": "Lagen", "zh": "图层", "zht": "圖層", "bg": "Слоеве", "pl": "Warstwy", "ro": "Straturi"},
    "modoParque": {"es": "Parque Nacional", "en": "National Park", "fr": "Parc national", "de": "Nationalpark", "it": "Parco nazionale", "nl": "Nationaal park", "zh": "国家公园", "zht": "國家公園", "bg": "Национален парк", "pl": "Park Narodowy", "ro": "Parc național"},
    "modoTeide": {"es": "El Teide", "en": "Mount Teide", "fr": "Le Teide", "de": "Der Teide", "it": "Il Teide", "nl": "De Teide", "zh": "泰德峰", "zht": "泰德峰", "bg": "Тейде", "pl": "Teide", "ro": "Teide"},
    "modoTeideTxt": {"es": "La isla por encima del mar de nubes", "en": "The island above the sea of clouds", "fr": "L’île au-dessus de la mer de nuages", "de": "Die Insel über dem Wolkenmeer", "it": "L’isola sopra il mare di nuvole", "nl": "Het eiland boven de wolkenzee", "zh": "云海之上的岛屿", "zht": "雲海之上的島嶼", "bg": "Островът над морето от облаци", "pl": "Wyspa ponad morzem chmur", "ro": "Insula de deasupra mării de nori"},
    "modoBuscarEn": {"es": "Buscar en Tenerife", "en": "Search in Tenerife", "fr": "Rechercher à Tenerife", "de": "In Teneriffa suchen", "it": "Cercare a Tenerife", "nl": "Zoeken op Tenerife", "zh": "搜索特内里费", "zht": "搜尋特內里費", "bg": "Търсене в Тенерифе", "pl": "Szukaj na Teneryfie", "ro": "Căutați în Tenerife"},
    "modoPlayas": {"es": "Playas", "en": "Beaches", "fr": "Plages", "de": "Strände", "it": "Spiagge", "nl": "Stranden", "zh": "海滩", "zht": "海灘", "bg": "Плажове", "pl": "Plaże", "ro": "Plaje"},
    "modoCumbre": {"es": "Montaña", "en": "Mountains", "fr": "Montagne", "de": "Berge", "it": "Montagna", "nl": "Bergen", "zh": "山地", "zht": "山地", "bg": "Планина", "pl": "Góry", "ro": "Munte"},
    "modoPueblos": {"es": "Pueblos", "en": "Towns", "fr": "Villages", "de": "Orte", "it": "Paesi", "nl": "Dorpen", "zh": "城镇", "zht": "城鎮", "bg": "Градчета", "pl": "Miasteczka", "ro": "Localități"},
    "modoParaDescubrir": {"es": "Para descubrir", "en": "Worth discovering", "fr": "À découvrir", "de": "Zum Entdecken", "it": "Da scoprire", "nl": "Om te ontdekken", "zh": "值得探索", "zht": "值得探索", "bg": "За откриване", "pl": "Warto odkryć", "ro": "De descoperit"},
    "modoVerTodo": {"es": "Ver todo", "en": "See all", "fr": "Tout voir", "de": "Alle ansehen", "it": "Vedere tutto", "nl": "Alles bekijken", "zh": "查看全部", "zht": "檢視全部", "bg": "Вижте всички", "pl": "Zobacz wszystko", "ro": "Vedeți tot"},
    "modoHola": {"es": "Hola, soy Jérôme.", "en": "Hello, I’m Jérôme.", "fr": "Bonjour, je suis Jérôme.", "de": "Hallo, ich bin Jérôme.", "it": "Ciao, sono Jérôme.", "nl": "Hallo, ik ben Jérôme.", "zh": "您好，我是热罗姆。", "zht": "您好，我是熱羅姆。", "bg": "Здравейте, аз съм Жером.", "pl": "Dzień dobry, jestem Jérôme.", "ro": "Bună ziua, sunt Jérôme."},
    "modoQueQuiere": {"es": "¿Qué quiere hacer hoy?", "en": "What would you like to do today?", "fr": "Que voulez-vous faire aujourd’hui ?", "de": "Was möchten Sie heute machen?", "it": "Che cosa vuole fare oggi?", "nl": "Wat wilt u vandaag doen?", "zh": "您今天想做什么？", "zht": "您今天想做什麼？", "bg": "Какво искате да правите днес?", "pl": "Co dziś w planach?", "ro": "Ce doriți să faceți astăzi?"},
    "modoGuia": {"es": "Su guía local", "en": "Your local guide", "fr": "Votre guide local", "de": "Ihr Guide vor Ort", "it": "La Sua guida locale", "nl": "Uw lokale gids", "zh": "您的本地向导", "zht": "您的在地嚮導", "bg": "Вашият местен водач", "pl": "Lokalny przewodnik", "ro": "Ghidul dumneavoastră local"},
    "modoGuiaTxt": {"es": "Pregúnteme lo que necesite de la isla.", "en": "Ask me anything about the island.", "fr": "Demandez-moi ce que vous voulez sur l’île.", "de": "Fragen Sie mich alles über die Insel.", "it": "Mi chieda quello che vuole sull’isola.", "nl": "Vraag me alles over het eiland.", "zh": "关于这座岛，尽管问我。", "zht": "關於這座島，儘管問我。", "bg": "Питайте ме всичко за острова.", "pl": "Proszę pytać o wszystko, co dotyczy wyspy.", "ro": "Întrebați-mă orice despre insulă."},
    "modoPreguntar": {"es": "Preguntar", "en": "Ask", "fr": "Demander", "de": "Fragen", "it": "Chiedere", "nl": "Vragen", "zh": "提问", "zht": "提問", "bg": "Попитайте", "pl": "Zapytaj", "ro": "Întrebați"},
    "modoPreguntarJ": {"es": "Preguntar a Jérôme", "en": "Ask Jérôme", "fr": "Demander à Jérôme", "de": "Jérôme fragen", "it": "Chiedere a Jérôme", "nl": "Vraag het Jérôme", "zh": "问问热罗姆", "zht": "問問熱羅姆", "bg": "Попитайте Жером", "pl": "Zapytaj Jérôme’a", "ro": "Întrebați-l pe Jérôme"},
    "modoDescubrir": {"es": "Descubrir lugares", "en": "Discover places", "fr": "Découvrir des lieux", "de": "Orte entdecken", "it": "Scoprire luoghi", "nl": "Plekken ontdekken", "zh": "发现地点", "zht": "發現地點", "bg": "Открийте места", "pl": "Odkryj miejsca", "ro": "Descoperiți locuri"},
    "modoDescubrirTxt": {"es": "Playas, montaña o pueblos", "en": "Beaches, mountains or towns", "fr": "Plages, montagne ou villages", "de": "Strände, Berge oder Orte", "it": "Spiagge, montagna o paesi", "nl": "Stranden, bergen of dorpen", "zh": "海滩、山地或城镇", "zht": "海灘、山地或城鎮", "bg": "Плажове, планина или градчета", "pl": "Plaże, góry lub miasteczka", "ro": "Plaje, munte sau localități"},
    "modoPrepararDia": {"es": "Preparar mi día", "en": "Plan my day", "fr": "Préparer ma journée", "de": "Meinen Tag planen", "it": "Preparare la mia giornata", "nl": "Mijn dag plannen", "zh": "规划我的一天", "zht": "規劃我的一天", "bg": "Подготвям деня си", "pl": "Zaplanuj mój dzień", "ro": "Îmi pregătesc ziua"},
    "modoPrepararDiaTxt": {"es": "Con sugerencias o por mi cuenta", "en": "With suggestions or on my own", "fr": "Avec des suggestions ou par moi-même", "de": "Mit Vorschlägen oder selbst", "it": "Con suggerimenti o da solo", "nl": "Met suggesties of zelf", "zh": "参考建议或自行安排", "zht": "參考建議或自行安排", "bg": "С предложения или самостоятелно", "pl": "Z podpowiedziami lub samodzielnie", "ro": "Cu sugestii sau pe cont propriu"},
    "modoMoverme": {"es": "Moverme en guagua", "en": "Get around by bus", "fr": "Me déplacer en bus", "de": "Mit dem Bus fahren", "it": "Muoversi in autobus", "nl": "Reizen met de bus", "zh": "乘公交出行", "zht": "搭公車出行", "bg": "Придвижване с автобус", "pl": "Podróż autobusem", "ro": "Mă deplasez cu autobuzul"},
    "modoMovermeTxt": {"es": "Paradas, líneas y de A a B", "en": "Stops, lines and A to B", "fr": "Arrêts, lignes et de A à B", "de": "Haltestellen, Linien und A nach B", "it": "Fermate, linee e da A a B", "nl": "Haltes, lijnen en van A naar B", "zh": "站点、线路、点到点", "zht": "站點、路線、點到點", "bg": "Спирки, линии и от А до Б", "pl": "Przystanki, linie i trasa z A do B", "ro": "Stații, linii și de la A la B"},
    "modoEntrenarJ": {"es": "Entrenar con Jérôme", "en": "Work out with Jérôme", "fr": "S’entraîner avec Jérôme", "de": "Mit Jérôme trainieren", "it": "Allenarsi con Jérôme", "nl": "Trainen met Jérôme", "zh": "和热罗姆一起锻炼", "zht": "和熱羅姆一起鍛鍊", "bg": "Тренировка с Жером", "pl": "Trening z Jérôme’em", "ro": "Antrenament cu Jérôme"},
    "modoHoy": {"es": "Hoy en la isla", "en": "Today on the island", "fr": "Aujourd’hui sur l’île", "de": "Heute auf der Insel", "it": "Oggi sull’isola", "nl": "Vandaag op het eiland", "zh": "今日岛上", "zht": "今日島上", "bg": "Днес на острова", "pl": "Dziś na wyspie", "ro": "Astăzi pe insulă"},
    "modoSinAvisos": {"es": "Sin avisos de AEMET", "en": "No AEMET warnings", "fr": "Aucune alerte AEMET", "de": "Keine AEMET-Warnungen", "it": "Nessuna allerta AEMET", "nl": "Geen AEMET-waarschuwingen", "zh": "AEMET 无预警", "zht": "AEMET 無預警", "bg": "Без предупреждения от AEMET", "pl": "Brak ostrzeżeń AEMET", "ro": "Nicio avertizare AEMET"},
    "modoGasDesde": {"es": "Gasolina 95 desde {p}", "en": "Petrol 95 from {p}", "fr": "Essence 95 dès {p}", "de": "Benzin 95 ab {p}", "it": "Benzina 95 da {p}", "nl": "Benzine 95 vanaf {p}", "zh": "95号汽油低至 {p}", "zht": "95號汽油低至 {p}", "bg": "Бензин 95 от {p}", "pl": "Benzyna 95 od {p}", "ro": "Benzină 95 de la {p}"},
    "modoAtardecer": {"es": "Atardecer a las {h}", "en": "Sunset at {h}", "fr": "Coucher de soleil à {h}", "de": "Sonnenuntergang um {h}", "it": "Tramonto alle {h}", "nl": "Zonsondergang om {h}", "zh": "日落 {h}", "zht": "日落 {h}", "bg": "Залез в {h}", "pl": "Zachód słońca o {h}", "ro": "Apus la {h}"},
    "modoAmanecer": {"es": "Amanecer a las {h}", "en": "Sunrise at {h}", "fr": "Lever du soleil à {h}", "de": "Sonnenaufgang um {h}", "it": "Alba alle {h}", "nl": "Zonsopkomst om {h}", "zh": "日出 {h}", "zht": "日出 {h}", "bg": "Изгрев в {h}", "pl": "Wschód słońca o {h}", "ro": "Răsărit la {h}"},
    "modoGrMoverse": {"es": "Moverse", "en": "Getting around", "fr": "Se déplacer", "de": "Unterwegs", "it": "Muoversi", "nl": "Onderweg", "zh": "出行", "zht": "出行", "bg": "Придвижване", "pl": "W drodze", "ro": "Deplasare"},
    "modoGrDescubrir": {"es": "Descubrir", "en": "Discover", "fr": "Découvrir", "de": "Entdecken", "it": "Scoprire", "nl": "Ontdekken", "zh": "探索", "zht": "探索", "bg": "Откриване", "pl": "Odkrywanie", "ro": "Descoperire"},
    "modoGrJerome": {"es": "Con Jérôme", "en": "With Jérôme", "fr": "Avec Jérôme", "de": "Mit Jérôme", "it": "Con Jérôme", "nl": "Met Jérôme", "zh": "和热罗姆一起", "zht": "和熱羅姆一起", "bg": "С Жером", "pl": "Z Jérôme’em", "ro": "Cu Jérôme"},
    "modoGrCuenta": {"es": "Cuenta y ajustes", "en": "Account and settings", "fr": "Compte et réglages", "de": "Konto und Einstellungen", "it": "Account e impostazioni", "nl": "Account en instellingen", "zh": "账户与设置", "zht": "帳戶與設定", "bg": "Профил и настройки", "pl": "Konto i ustawienia", "ro": "Cont și setări"},
    "modoCoche": {"es": "Mi coche", "en": "My car", "fr": "Ma voiture", "de": "Mein Auto", "it": "La mia auto", "nl": "Mijn auto", "zh": "我的车", "zht": "我的車", "bg": "Моята кола", "pl": "Mój samochód", "ro": "Mașina mea"},
    "modoAB": {"es": "De A a B", "en": "From A to B", "fr": "De A à B", "de": "Von A nach B", "it": "Da A a B", "nl": "Van A naar B", "zh": "从 A 到 B", "zht": "從 A 到 B", "bg": "От А до Б", "pl": "Z A do B", "ro": "De la A la B"},
    "modoTiempo": {"es": "Tiempo", "en": "Weather", "fr": "Météo", "de": "Wetter", "it": "Meteo", "nl": "Weer", "zh": "天气", "zht": "天氣", "bg": "Времето", "pl": "Pogoda", "ro": "Vremea"},
    "modoAvisos": {"es": "Avisos", "en": "Warnings", "fr": "Alertes", "de": "Warnungen", "it": "Allerte", "nl": "Waarschuwingen", "zh": "预警", "zht": "預警", "bg": "Предупреждения", "pl": "Ostrzeżenia", "ro": "Avertizări"},
    "modoSorpresa": {"es": "Sorpréndame", "en": "Surprise me", "fr": "Surprenez-moi", "de": "Überraschen Sie mich", "it": "Mi sorprenda", "nl": "Verras me", "zh": "给我惊喜", "zht": "給我驚喜", "bg": "Изненадайте ме", "pl": "Niespodzianka", "ro": "Surprindeți-mă"},
    "modo3D": {"es": "Isla en 3D", "en": "Island in 3D", "fr": "Île en 3D", "de": "Insel in 3D", "it": "Isola in 3D", "nl": "Eiland in 3D", "zh": "3D 岛屿", "zht": "3D 島嶼", "bg": "Острова в 3D", "pl": "Wyspa w 3D", "ro": "Insula în 3D"},
    "modoVisita": {"es": "Visita guiada", "en": "Guided tour", "fr": "Visite guidée", "de": "Geführte Tour", "it": "Visita guidata", "nl": "Rondleiding", "zh": "导览", "zht": "導覽", "bg": "Обиколка", "pl": "Wizyta z przewodnikiem", "ro": "Tur ghidat"},
    "modoMiViaje": {"es": "Mi viaje", "en": "My trip", "fr": "Mon voyage", "de": "Meine Reise", "it": "Il mio viaggio", "nl": "Mijn reis", "zh": "我的旅程", "zht": "我的旅程", "bg": "Моето пътуване", "pl": "Moja podróż", "ro": "Călătoria mea"},
    "modoMiCuenta": {"es": "Mi cuenta", "en": "My account", "fr": "Mon compte", "de": "Mein Konto", "it": "Il mio account", "nl": "Mijn account", "zh": "我的账户", "zht": "我的帳戶", "bg": "Моят акаунт", "pl": "Moje konto", "ro": "Contul meu"},
    "modoAjustes": {"es": "Ajustes", "en": "Settings", "fr": "Réglages", "de": "Einstellungen", "it": "Impostazioni", "nl": "Instellingen", "zh": "设置", "zht": "設定", "bg": "Настройки", "pl": "Ustawienia", "ro": "Setări"},
    "modoIdioma": {"es": "Idioma", "en": "Language", "fr": "Langue", "de": "Sprache", "it": "Lingua", "nl": "Taal", "zh": "语言", "zht": "語言", "bg": "Език", "pl": "Język", "ro": "Limbă"},
    "modoInfo": {"es": "Información", "en": "Information", "fr": "Informations", "de": "Informationen", "it": "Informazioni", "nl": "Informatie", "zh": "信息", "zht": "資訊", "bg": "Информация", "pl": "Informacje", "ro": "Informații"},
    "modoLeyenda": {"es": "Leyenda", "en": "Legend", "fr": "Légende", "de": "Legende", "it": "Legenda", "nl": "Legenda", "zh": "图例", "zht": "圖例", "bg": "Легенда", "pl": "Legenda", "ro": "Legendă"},
    "modoUbicacion": {"es": "Mi ubicación", "en": "My location", "fr": "Ma position", "de": "Mein Standort", "it": "La mia posizione", "nl": "Mijn locatie", "zh": "我的位置", "zht": "我的位置", "bg": "Моето местоположение", "pl": "Moja lokalizacja", "ro": "Locația mea"},
    "modoFiltros": {"es": "Filtros", "en": "Filters", "fr": "Filtres", "de": "Filter", "it": "Filtri", "nl": "Filters", "zh": "筛选", "zht": "篩選", "bg": "Филтри", "pl": "Filtry", "ro": "Filtre"},
    "modoTodo": {"es": "Todo", "en": "All", "fr": "Tout", "de": "Alle", "it": "Tutto", "nl": "Alles", "zh": "全部", "zht": "全部", "bg": "Всичко", "pl": "Wszystko", "ro": "Tot"},
    "modoVerEnMapa": {"es": "Ver en el mapa", "en": "See on the map", "fr": "Voir sur la carte", "de": "Auf der Karte ansehen", "it": "Vedere sulla mappa", "nl": "Op de kaart bekijken", "zh": "在地图上查看", "zht": "在地圖上檢視", "bg": "Вижте на картата", "pl": "Zobacz na mapie", "ro": "Vedeți pe hartă"},
    "modoFavVacio": {"es": "Aún no tiene favoritos. Abra un lugar y toque ☆: aparecerá aquí.", "en": "No favourites yet. Open a place and tap ☆: it will appear here.", "fr": "Pas encore de favoris. Ouvrez un lieu et touchez ☆ : il apparaîtra ici.", "de": "Noch keine Favoriten. Öffnen Sie einen Ort und tippen Sie auf ☆: Er erscheint dann hier.", "it": "Non ha ancora preferiti. Apra un luogo e tocchi ☆: apparirà qui.", "nl": "Nog geen favorieten. Open een plek en tik op ☆: dan verschijnt die hier.", "zh": "暂无收藏。打开地点并点按 ☆，它就会出现在这里。", "zht": "暫無收藏。開啟地點並點按 ☆，它就會出現在這裡。", "bg": "Още нямате любими. Отворете място и докоснете ☆: ще се появи тук.", "pl": "Nie ma jeszcze ulubionych. Po otwarciu miejsca wystarczy dotknąć ☆: pojawi się tutaj.", "ro": "Încă nu aveți favorite. Deschideți un loc și atingeți ☆: va apărea aici."},
    "modoFoto": {"es": "Foto: {a} · {l}", "en": "Photo: {a} · {l}", "fr": "Photo : {a} · {l}", "de": "Foto: {a} · {l}", "it": "Foto: {a} · {l}", "nl": "Foto: {a} · {l}", "zh": "照片：{a} · {l}", "zht": "照片：{a} · {l}", "bg": "Снимка: {a} · {l}", "pl": "Zdjęcie: {a} · {l}", "ro": "Foto: {a} · {l}"},
    "modoFotos": {"es": "Créditos de las fotos", "en": "Photo credits", "fr": "Crédits photo", "de": "Bildnachweise", "it": "Crediti delle foto", "nl": "Fotoverantwoording", "zh": "照片署名", "zht": "照片出處", "bg": "Автори на снимките", "pl": "Autorzy zdjęć", "ro": "Creditele fotografiilor"},
    "modoFotosRec": {"es": "Fotos de Wikimedia Commons, recortadas.", "en": "Photos from Wikimedia Commons, cropped.", "fr": "Photos de Wikimedia Commons, recadrées.", "de": "Fotos von Wikimedia Commons, zugeschnitten.", "it": "Foto di Wikimedia Commons, ritagliate.", "nl": "Foto’s van Wikimedia Commons, bijgesneden.", "zh": "照片来自维基共享资源，经过裁剪。", "zht": "照片來自維基共享資源，經過裁切。", "bg": "Снимки от Wikimedia Commons, изрязани.", "pl": "Zdjęcia z Wikimedia Commons, przycięte.", "ro": "Fotografii de pe Wikimedia Commons, decupate."},
    "modoAnadirDia": {"es": "Añadir a mi día", "en": "Add to my day", "fr": "Ajouter à ma journée", "de": "Zu meinem Tag hinzufügen", "it": "Aggiungere alla mia giornata", "nl": "Aan mijn dag toevoegen", "zh": "加入我的一天", "zht": "加入我的一天", "bg": "Добавете към моя ден", "pl": "Dodaj do mojego dnia", "ro": "Adăugați la ziua mea"},
    "modoEnDia": {"es": "En mi día", "en": "In my day", "fr": "Dans ma journée", "de": "In meinem Tag", "it": "Nella mia giornata", "nl": "In mijn dag", "zh": "已加入我的一天", "zht": "已加入我的一天", "bg": "В моя ден", "pl": "W moim dniu", "ro": "În ziua mea"},
    "modoSos": {"es": "Emergencias", "en": "Emergencies", "fr": "Urgences", "de": "Notfall", "it": "Emergenze", "nl": "Noodgevallen", "zh": "紧急求助", "zht": "緊急求助", "bg": "Спешни случаи", "pl": "Nagłe wypadki", "ro": "Urgențe"}
  };

  /* dibujos de linea de Lucide (ISC) */
  var ICO = {
    'map': '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
    'calendar-days': '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M8 13h.01"/><path d="M12 13h.01"/><path d="M16 13h.01"/><path d="M8 17h.01"/><path d="M12 17h.01"/><path d="M16 17h.01"/>',
    'heart': '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',
    'ellipsis': '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    'search': '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
    'bus': '<path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>',
    'moon': '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
    'star': '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>',
    'dumbbell': '<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',
    'route': '<path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="5" r="3"/>',
    'message-square-text': '<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/>',
    'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'layers': '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
    'locate-fixed': '<line x1="2" x2="5" y1="12" y2="12"/><line x1="19" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="5"/><line x1="12" x2="12" y1="19" y2="22"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/>',
    'box': '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    'fuel': '<path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"/><path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"/><path d="M2 21h13"/><path d="M3 9h11"/>',
    'car': '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    'waves': '<path d="M2 12q2.5 2 5 0t5 0 5 0 5 0"/><path d="M2 19q2.5 2 5 0t5 0 5 0 5 0"/><path d="M2 5q2.5 2 5 0t5 0 5 0 5 0"/>',
    'thermometer-sun': '<path d="M12 2v2"/><path d="M12 8a4 4 0 0 0-1.645 7.647"/><path d="M2 12h2"/><path d="M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z"/><path d="m4.93 4.93 1.41 1.41"/><path d="m6.34 17.66-1.41 1.41"/>',
    'cloud-sun': '<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6"/>',
    'triangle-alert': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'party-popper': '<path d="M10 2.015a3 3 0 0 1 .836 3.216"/><path d="M14.53 8.849c0-.798.37-1.596 1.755-1.596 1.126 0 1.855-.515 1.855-1.684C18.153 2.948 20.6 2 22 2"/><path d="M15 2h.01"/><path d="M21 16h.01"/><path d="M22 11.764a3 3 0 0 0-4.246.247"/><path d="M22 7h.01"/><path d="M3.828 15.828 8.13 20.13"/><path d="m5.46 11.462 7.001 7"/><path d="M6 3h.01"/><path d="M6.591 8.465a1 1 0 0 1 1.585-.249l7.595 7.454a1 1 0 0 1-.341 1.646l-12.134 4.68A1 1 0 0 1 2 20.713L6.54 8.579z"/>',
    'telescope': '<path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"/><path d="m13.56 11.747 4.332-.924"/><path d="m16 21-3.105-6.21"/><path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"/><path d="m6.158 8.633 1.114 4.456"/><path d="m8 21 3.105-6.21"/><circle cx="12" cy="13" r="2"/>',
    'life-buoy': '<circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/><circle cx="12" cy="12" r="4"/>',
    'backpack': '<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 10h8"/><path d="M8 18h8"/><path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
    'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'settings': '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/>',
    'languages': '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
    'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    'trophy': '<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"/><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"/><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/>',
    'dices': '<rect width="12" height="12" x="2" y="10" rx="2" ry="2"/><path d="m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"/><path d="M6 18h.01"/><path d="M10 14h.01"/><path d="M15 6h.01"/><path d="M18 9h.01"/>',
    /* el juego (nota 175): el mando, para su cuadro de «Más», y el triangulo de «Jugar». «play» estaba en modulos/modos-sos.js (lo usan
       tambien el SOS y el pase): vive aqui desde que la tarjeta del Inicio lo pinta antes de que lleguen los trozos */
    'gamepad-2': '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5"/>',
    'play': '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
    'ticket': '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
    'binoculars': '<path d="M10 10h4"/><path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"/><path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"/><path d="M22 16H2"/><path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"/><path d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"/>',
    'footprints': '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"/><path d="M16 17h4"/><path d="M4 13h4"/>',
    'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    'house': '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    'mountain': '<path d="M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"/>',
    'sliders-horizontal': '<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',
    'palette': '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',
    'clipboard-check': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    'sunset': '<path d="M12 9V3"/><path d="m15 6-3 3-3-3"/><path d="M16 17a4 4 0 0 0-8 0"/><path d="m19.07 9.93-1.41 1.41"/><path d="M2 17h2"/><path d="M20 17h2"/><path d="M22 21H2"/><path d="m4.93 9.93 1.41 1.41"/>',
    'sunrise': '<path d="M12 3v6"/><path d="M16 17a4 4 0 0 0-8 0"/><path d="m19.07 9.93-1.41 1.41"/><path d="M2 17h2"/><path d="M20 17h2"/><path d="M22 21H2"/><path d="m4.93 9.93 1.41 1.41"/><path d="m9 6 3-3 3 3"/>',
    'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    'umbrella': '<path d="M12 13v7a2 2 0 0 0 4 0"/><path d="M12 2v2"/><path d="M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z"/>',
    'compass': '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',
    'list': '<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',
    'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'minus': '<path d="M5 12h14"/>'
  };

  /* ── lo de siempre ── */
  function idioma() { try { return MODOS_LOCALE[currentLang] ? currentLang : 'es'; } catch (e) { return 'es'; } }
  function T(k, v) {
    var r = MODOS_UI[k], s = r ? (r[idioma()] || r.es) : (typeof tx === 'function' ? tx(k, v) : '');
    /* como tx(): la forma del plural si hay {n}, y el articulo de la una («a la 01:10») */
    if (r && v && v.n !== undefined && s.indexOf('|') >= 0) { var fs = s.split('|'); s = fs[pluralIdx(Number(v.n), fs.length)]; }
    if (r && v) Object.keys(v).forEach(function (x) { if (typeof v[x] === 'string' && /^0?1:\d\d/.test(v[x])) s = txLaUna(s, '{' + x + '}'); s = s.split('{' + x + '}').join(String(v[x])); });
    /* una abreviatura al final de la frase no lleva dos puntos: «15-30 Min.», y no «Min..» */
    if (r && v) s = s.replace(/([^.…])\.\.(?!\.)/g, '$1.');
    return s || '';
  }
  function $(id) { return D.getElementById(id); }
  function clase(id, c) { var e = $(id); return !!(e && e.classList.contains(c)); }
  function hay(n) { return typeof window[n] === 'function'; }
  function ic(n, c) {
    var s = D.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'mo-ic' + (c ? ' ' + c : '')); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = ICO[n] || '';
    return s;
  }
  /* h('div', {class, onclick, aria…}, [hijos]) */
  function h(t, p, ks) {
    var e = D.createElement(t);
    Object.keys(p || {}).forEach(function (k) {
      if (p[k] == null || p[k] === false) return;
      if (k === 'toque') e.addEventListener('click', function (ev) { var f = p[k]; setTimeout(function () { f(ev); }, 0); });
      else if (k === 'txt') e.textContent = p[k];
      else e.setAttribute(k === 'cls' ? 'class' : k, p[k] === true ? '' : p[k]);
    });
    (Array.isArray(ks) ? ks : ks != null ? [ks] : []).forEach(function (k) { if (k != null && k !== false) e.appendChild(typeof k === 'string' ? D.createTextNode(k) : k); });
    return e;
  }
  function bt(p, ks) { p.type = 'button'; return h('button', p, ks); }
  function quieto() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  var anchoMovil = window.matchMedia ? matchMedia('(max-width: 767px)') : { matches: true };
  function movil() { return !!anchoMovil.matches; }

  /* ── EL MODO: leer, guardar, previa, aplicar, cancelar y deshacer ── */
  var S = { modo: null, puesto: null, vista: 'inicio', listo: false, pendiente: false, ficha: null, elegir: null, ventana: null, antes: null, visto: {} };
  function leer() {
    try { var o = JSON.parse(localStorage.getItem(CLAVE)); return o && MODOS[o.m] ? o.m : null; } catch (e) { return null; }
  }
  function guardar(m) {
    try {
      var s = JSON.stringify({ v: VERSION, m: m });
      localStorage.setItem(CLAVE, s);
      return localStorage.getItem(CLAVE) === s;
    } catch (e) { return false; }
  }
  /* viste la app con un modo. No guarda ni toca nada mas: sirve para la previa */
  function vestir(m) {
    if (!MODOS[m]) return;
    S.modo = m;
    H.setAttribute('data-modo', m);
    var tc = D.querySelector('meta[name="theme-color"]');
    if (tc) { if (S.colorBarra == null) S.colorBarra = tc.getAttribute('content'); tc.setAttribute('content', S.vista === 'inicio' ? MODOS[m].barra : MODOS[m].fondo); }
    pintarInicio();
    marcarBienvenida();
    avisarTrozos('modo');
  }
  /* aplica un modo y lo guarda. Devuelve si se ha podido guardar */
  function aplicar(m, sinAviso) {
    var de = S.puesto;
    vestir(m); S.puesto = m;
    var ok = guardar(m);
    if (!sinAviso) {
      if (!ok) aviso(T('modoNoGuardado'));
      else if (de && de !== m) aviso(T('modoAplicado', { m: T(MODOS[m].n) }), T('modoDeshacer'), function () { aplicar(de, true); aviso(T('modoAplicado', { m: T(MODOS[de].n) })); });
    }
    return ok;
  }

  /* un aviso abajo, con un boton si hace falta. Ocho segundos; con boton, hasta doce */
  var AV = null, relojAv = null;
  function aviso(txt, boton, alTocar) {
    if (!AV) { AV = h('div', { cls: 'mo-aviso', role: 'status', 'aria-live': 'polite' }); D.body.appendChild(AV); }
    AV.textContent = ''; AV.appendChild(h('span', { txt: txt }));
    var fuera = function () { AV.classList.remove('ab'); };
    if (boton) AV.appendChild(bt({ txt: boton, toque: function () { fuera(); alTocar(); } }));
    AV.classList.remove('ab'); void AV.offsetWidth; AV.classList.add('ab');
    clearTimeout(relojAv); relojAv = setTimeout(fuera, boton ? 12000 : 8000);
  }
  /* el aviso es de lo que se estaba mirando: al cambiar de vista o abrir otra cosa, se va */
  function sinAviso() { if (AV) { clearTimeout(relojAv); AV.classList.remove('ab'); } }

  /* ── ABRIR LAS COSAS DE LA APP ── */
  function alSol() { sinAviso(); if (window.TG_CIELO_IR) window.TG_CIELO_IR('sol'); else ABRE.cielo(); }   // «Amanecer a las…» y «Atardecer a las…»: a las horas del sol de esta noche
  alSol.f = 'cielo';                                // de que parte de la app es, como abre() con la nota 159
  function toca(id) { var b = $(id); if (b) b.click(); }
  function panelDisplay(id, boton) { return function () { var p = $(id); if (!p || p.style.display !== 'block') toca(boton); }; }
  var ABRE = {
    guaguas: function () { if (!clase('bus-panel', 'open')) toggleBusPanel(); },
    organiza: function () { openRoutePanel(); switchRouteTab('planner'); },
    dia: function () { openRoutePanel(); switchRouteTab('day'); },
    ab: function () { openRoutePanel(); switchRouteTab('ab'); },
    gasolina: function () { abrirGasCerca(); },
    coche: function () { window.abrirCoche(); },
    antes: function () { window.abrirAntes({ pest: 'hoy' }); },
    tiempo: panelDisplay('mc-panel', 'mc-btn'),
    mar: panelDisplay('mar-panel', 'mar-btn'),
    fiestas: panelDisplay('fi-panel', 'fi-btn'),
    fiesta: function () { ABRE.fiestas(); },   // la del Inicio, en su ficha (modos-hoy.js)
    cielo: function () { toca('cielo-btn'); },
    avisos: function () { var p = $('wx-panel'); if (p) p.style.display = 'block'; },
    chat: function () { openChatPanel(); },
    cuerpo: function () { window.abrirCuerpo().catch(function () { aviso(tx('cocheErrorCarga')); }); },   // si no llega, se dice
    pase: function () { window.abrirPase(); },
    isla3d: function () { toca('isla3d-btn'); },
    juego: function () { if (!hayJuego() || !window.tgoJuego.abrir()) aviso(tx('cocheErrorCarga')); },   // sin conexion no se sale de la app, y se dice
    logros: function () { var b = D.querySelector('.tg-trophy-fab'); if (b) b.click(); },
    /* los tres llevan a sus paginas cuando llegan modos-viaje.js y modos-cuenta.js; hasta entonces, a lo de siempre */
    viaje: function () { window.abrirPerfil(); },
    cuenta: function () { window.openAuthModal(); },
    ajustes: function () { window.abrirPerfil(); },
    visita: function () { if (hay('v19TourMenu')) window.v19TourMenu(); },
    sos: function () { window.abrirSOS(); },
    idioma: function () { toca('lang-btn'); },
    info: function () { var b = D.querySelector('.pwa-fab'); if (b) b.click(); },
    privacidad: function () { openPrivacyPanel(); },
    leyenda: function () { ir('mapa'); openMapLegend(); },
    sorpresa: function () { ir('mapa'); surpriseMe(); },
    categorias: function () { ir('mapa'); if (!clase('cat-sheet', 'open')) toggleCategorySheet(); },
    buscar: function () { ir('mapa'); openSearch(); },
    apariencia: function () { elegir(); }
  };
  function abre(n) { return function () { sinAviso(); try { ABRE[n](); } catch (e) { console.warn('[modos] ' + n, e); } }; }
  function categoria(cats) {
    return function () {
      ir('mapa');
      try { clearCategoryFilter(); cats.forEach(function (c) { selectCategory(c); }); map.fitBounds(islaBounds, { padding: [8, 8] }); } catch (e) {}
      pintarChips();
    };
  }
  function lugar(id) { try { return places.find(function (p) { return p.id === id; }) || null; } catch (e) { return null; } }
  function abrirLugar(id) {
    var p = lugar(id); if (!p) return;
    cerrarPaneles(); ir('mapa');
    try {
      if (!markerMap[id]) { clearCategoryFilter(); if (typeof showOnlyFavorites !== 'undefined' && showOnlyFavorites) toggleFavoritesView(); updateMarkers({ immediate: true }); pintarChips(); }
      map.setView([p.lat, p.lng], Math.max(map.getZoom(), 14), { animate: !quieto() });
      setTimeout(function () {
        var m = markerMap[id]; if (!m) return;
        if (clusterGroup.hasLayer(m)) clusterGroup.zoomToShowLayer(m, function () { m.openPopup(); }); else m.openPopup();
      }, quieto() ? 60 : 420);
    } catch (e) { try { openDetailSheet(id); } catch (e2) {} }
  }

  /* ── «HOY EN LA ISLA»: solo con datos de verdad; lo que no se sabe, no sale ── */
  /* salida y puesta del Sol de ese dia: las de TGO_SOL (index.html), que son las del panel del tiempo y las de las playas
     del mar. Aqui habia otra cuenta, y algunos dias decia otro minuto. Las compara tools/probar_modos.js */
  function sol(ms) { var d = Math.floor(ms / 864e5) * 864e5; return { sale: window.TGO_SOL.sale(d), pone: window.TGO_SOL.pone(d) }; }
  function hora(ms) { try { return new Intl.DateTimeFormat(MODOS_LOCALE[idioma()], { hour: '2-digit', minute: '2-digit', timeZone: ZONA }).format(new Date(ms)); } catch (e) { return ''; } }
  function esNoche(ms) { return window.TGO_SOL.noche(ms); }
  function chip(icono, txt, sub, cls, toque) {
    return bt({ cls: 'mo-ch' + (cls ? ' ' + cls : ''), toque: toque }, [ic(icono), h('span', {}, [txt, sub ? h('small', { txt: sub }) : null])]);
  }
  /* lo que la persona dejo a medias, lo primero: su dia y su coche */
  function aMedias(out) {
    try {
      var ps = dayTripStops.map(lugar).filter(Boolean);
      if (ps.length) out.push(chip('route', T('modoMiDia') + ' · ' + ps.length, ps.map(function (p) { return nombreLugar(p).split(' · ')[0]; }).join(' → '), 'mio', abre('dia')));
    } catch (e) {}
    try {
      var c = JSON.parse(localStorage.getItem('tenerife.coche')), t0 = c && (Number(c.t) || Date.parse(c.t) || Number(c.hora) || 0);
      if (c) out.push(chip('car', T('modoCoche'), t0 ? new Intl.DateTimeFormat(MODOS_LOCALE[idioma()], { weekday: 'short', hour: '2-digit', minute: '2-digit', timeZone: ZONA }).format(new Date(t0)) : null, 'mio', abre('coche')));
    } catch (e) {}
  }
  /* «hoy», «mañana» o el dia de la semana, en la hora de Canarias */
  function cuando(ini) {
    try {
      var d = new Date(Math.max(Date.parse(ini), Date.now())), n = Math.round((Date.parse(wxDia(d)) - Date.parse(wxDia(new Date()))) / 864e5), l = MODOS_LOCALE[idioma()];
      var x = n < 2 ? new Intl.RelativeTimeFormat(l, { numeric: 'auto' }).format(n, 'day') : new Intl.DateTimeFormat(l, { weekday: 'long', timeZone: ZONA }).format(d);
      return x.charAt(0).toUpperCase() + x.slice(1);
    } catch (e) { return ''; }
  }
  /* El orden: un aviso oficial, lo primero, siempre; despues, lo que la persona dejo a medias; y lo demas */
  function hoy() {
    var out = [], ahora = Date.now(), v = null;
    try { if (wxEstado === 'ok') v = wxVigentes(); } catch (e) {}
    if (v && v.length) out.push(chip('triangle-alert', T('wxNivel_' + v[0].nivel) + (v.length > 1 ? ' · +' + (v.length - 1) : ''), [cuando(v[0].inicio), wxNombreFen(v[0])].filter(Boolean).join(' · '), v[0].nivel, abre('avisos')));
    aMedias(out);
    try { var c = S.cieloSuyo && S.cieloSuyo(); if (c) out.push(chip('bell-ring', c.t, c.s, 'mio', c.f)); } catch (e) {}   // un aviso del cielo de los dos dias que vienen (modos-cielo.js)
    if (v && !v.length) out.push(chip('shield', T('modoSinAvisos'), null, '', abre('avisos')));
    var s = sol(ahora);
    if (ahora < s.sale) out.push(chip('sunrise', T('modoAmanecer', { h: hora(s.sale) }), null, '', alSol));
    else if (ahora < s.pone) out.push(chip('sunset', T('modoAtardecer', { h: hora(s.pone) }), null, '', alSol));
    else out.push(chip('sunrise', T('modoAmanecer', { h: hora(sol(ahora + 864e5).sale) }), null, '', alSol));
    try {
      var f = (S.fiestaSuya && S.fiestaSuya()) || (window.TGO_FIESTAS && window.TGO_FIESTAS.proxima());   // la que sigue, si esta cerca (modos-hoy.js)
      if (f) out.push(chip('party-popper', f.nombre, f.fecha, '', abre('fiesta')));
    } catch (e) {}
    try {
      if (preciosGasFrescos()) {
        var est = PRECIOS_GAS.datos.estaciones || {}, min = Infinity;
        Object.keys(est).forEach(function (k) { var p = est[k] && est[k].g95; if (p > 0 && p < min) min = p; });
        if (isFinite(min)) out.push(chip('fuel', T('modoGasDesde', { p: new Intl.NumberFormat(MODOS_LOCALE[idioma()], { minimumFractionDigits: 3, maximumFractionDigits: 3 }).format(min) + ' €' }), null, '', abre('gasolina')));
      }
    } catch (e) {}
    return out;
  }
  function franja() { return h('div', { cls: 'mo-hoy' }, [h('h2', { txt: T('modoHoy') }), h('div', { cls: 'mo-fila' }, hoy())]); }
  /* ── EL JUEGO ── «Tenerife Go a través del tiempo» (nota 175, 1 de enero de 2027). Jerome: «que sea visible y que la
     gente tenga acceso un poco mejor, porque ahí en la cuenta no pinta nada». Su tarjeta va en el Inicio de los tres modos,
     justo debajo de «Hoy en la isla»: grande, con la portada, en «Modo aventura» y en «Oro volcánico»; pequeña en «Jérôme
     le guía», que es el modo sencillo. Y un cuadro en «Más». El juego es otra pagina (isla/): la abre tgoJuego, de
     index.html, que tambien atiende la tarjeta de la bienvenida. En la app de las tiendas no hay juego (isla/ no viaja
     dentro) y aqui no sale nada. Va en pruebas y solo en castellano: en los otros diez idiomas, la tarjeta lo dice. */
  function hayJuego() { try { return !!window.tgoJuego && window.tgoJuego.hay(); } catch (e) { return false; } }
  function juego(chica) {
    if (!hayJuego()) return null;
    var img = h('img', { src: DIR + 'juego-portada.webp', alt: '', width: 1056, height: 480 });
    var otro = idioma() === 'es' ? null : h('small', { txt: T('juegoIdioma') });
    if (chica) return bt({ cls: 'mo-jg ch', toque: abre('juego') }, [img, h('span', { cls: 't' }, [h('b', { txt: T('juegoInvita') }), h('small', { txt: T('juegoSub') }), otro]), ic('chevron-right', 'mo-ir')]);
    return bt({ cls: 'mo-jg', toque: abre('juego') }, [img, h('span', { cls: 'eti', txt: T('juegoEtiqueta') }), h('span', { cls: 'tx' }, [h('span', { cls: 't' }, [h('b', { txt: T('juegoTitulo') }), otro]), h('span', { cls: 'ir' }, [ic('play'), T('juegoJugar')])])]);
  }
  function ponerJuego(c, chica) { var j = juego(chica); if (j) c.appendChild(j); }
  function refrescarHoy() {
    var f = D.querySelector('#mo-inicio .mo-fila'); if (!f) return;
    var x = f.scrollLeft; f.textContent = ''; hoy().forEach(function (c) { f.appendChild(c); }); f.scrollLeft = x;
  }

  /* ── JÉRÔME, VIVO ── el personaje de la visita guiada (modulos/guia.js), con el atuendo del momento. Primero una
     imagen quieta, que se ve al instante; cuando la app esta tranquila, el de verdad. Solo se mueve si se le ve. */
  var J = { api: null, caja: null };
  function atuendo() {
    try { var f = window.TGO_FIESTAS && window.TGO_FIESTAS.proxima(); if (f && f.emoji === '🎭' && Math.abs(f.dia - Date.now()) < 6 * 864e5) return ['fiesta', 'fiesta']; } catch (e) {}
    var ya = Date.now(), so = sol(ya);
    if (ya < so.sale || ya > so.pone) return ['frontal', 'cielo'];
    return ['gorra', so.pone - ya < 90 * 6e4 ? 'tarde' : 'dia'];
  }
  function jero() {
    var c = h('div', { cls: 'mo-jero', 'aria-hidden': 'true' }, h('img', { src: DIR + 'jero-gorra.webp', alt: '', width: 186, height: 215 }));
    J.caja = c;
    if (J.api) ponerVivo();
    else if (typeof window.TG_GUIA_CARGAR === 'function') {
      var pedir = function () {
        if (J.caja !== c || J.api) return;
        Promise.resolve(window.TG_GUIA_CARGAR()).then(function () { if (!J.api && window.TG_GUIA) J.api = window.TG_GUIA.personaje({ escena: 'noche' }); ponerVivo(); }).catch(function () {});
      };
      if (window.requestIdleCallback) requestIdleCallback(pedir, { timeout: 4000 }); else setTimeout(pedir, 1500);
    }
    return c;
  }
  function ponerVivo() {
    if (!J.api || !J.caja) return;
    var a = atuendo(); J.api.vestir(a[0]); J.api.escena(a[1]);
    J.caja.appendChild(J.api.el); var i = J.caja.querySelector('img'); if (i) i.style.display = 'none';
    moverJero(true);
  }
  function moverJero(saluda) {
    if (!J.api) return;
    var si = S.vista === 'inicio' && S.modo === 'aventura' && !D.hidden && movil() && !bienvenidaAbierta();
    try { J.api.vivir(si && !quieto()); if (si && saluda && !quieto()) J.api.saludar(2.4); } catch (e) {}
  }
  D.addEventListener('visibilitychange', function () { moverJero(false); });

  /* ── EL INICIO DE CADA MODO ── */
  function logo() { var i = D.querySelector('.topbar-brand img'); return h('img', { cls: 'mo-logo', src: i ? i.src : 'icon-192.png', alt: '', width: 42, height: 42 }); }
  function cabecera() {
    return h('header', { cls: 'mo-cab' }, [logo(), h('span', { cls: 'mo-marca', txt: 'Tenerife Go', 'data-sin-traducir': 'marca' })].concat(pildoras()));
  }
  /* el modo, el idioma y el SOS: los mismos, y en el mismo sitio, en el Inicio y en las paginas de modos-dia.js */
  function pildoras() {
    return [
      bt({ cls: 'mo-pil mo-modo', 'aria-label': T('modoElija'), toque: elegir }, [h('span', { cls: 'mo-tres', 'aria-hidden': 'true' }, [h('i'), h('i'), h('i')]), h('span', { txt: T('modoBoton') })]),
      bt({ cls: 'mo-pil mo-idi', 'aria-label': T('ariaCambiarIdioma'), toque: abre('idioma'), txt: idioma() === 'zht' ? '繁' : idioma() === 'zh' ? '中' : idioma().toUpperCase(), 'data-sin-traducir': 'codigo del idioma' }),
      bt({ cls: 'mo-pil mo-sos', 'aria-label': T('modoSos'), toque: abre('sos'), txt: 'SOS', 'data-sin-traducir': 'sigla internacional' })
    ];
  }
  /* si la marca no cabe entera entre el logo y los botones, se queda el logo: la misma regla que la barra de siempre */
  function ajustarMarca() {
    var c = D.querySelector('#mo-inicio .mo-cab'), m = c && c.querySelector('.mo-marca'); if (!m) return;
    c.classList.remove('mo-justa'); if (m.scrollWidth > m.clientWidth + 1) c.classList.add('mo-justa');
  }
  /* PALABRAS ENTERAS. En unos idiomas (el bulgaro, el neerlandes, el polaco) y con la letra del movil grande, hay palabras que no
     caben en su boton. Ni se parten por la mitad ni se salen: se van probando los pasos, de uno en uno, hasta que caben */
  function noCabe(s) {
    var b = s.parentNode, q = b.getBoundingClientRect(), e = getComputedStyle(b), r = D.createRange(); r.selectNodeContents(s); r = r.getBoundingClientRect();
    return r.width > 0 && (r.left < q.left + Math.max(2, parseFloat(e.paddingLeft)) - 1 || r.right > q.right - Math.max(2, parseFloat(e.paddingRight)) + 1);
  }
  function encajar(c, sel, pasos) {
    if (!c || !c.clientWidth) return; var l = c.querySelectorAll(sel), i = 0;
    pasos.forEach(function (x) { c.classList.remove(x); });
    while (i < pasos.length && (c.scrollWidth > c.clientWidth + 1 || Array.prototype.some.call(l, noCabe))) c.classList.add(pasos[i++]);
  }
  function encajarTodo() {
    ajustarMarca();
    encajar($('mo-mas'), '.mo-cua .mo-az > span', ['mo-prieta', 'mo-dos', 'mo-parte']); encajar(D.querySelector('#mo-mas .mo-tria'), '.mo-az > span', ['mo-prieta', 'mo-una', 'mo-parte']);
    encajar(D.querySelector('#mo-inicio .mo-circ'), '.mo-ci > span:last-child', ['mo-prieta', 'mo-parte']);
    encajar($('mo-bienv'), 'button > span', ['mo-prieta', 'mo-parte']);
    encajar(D.querySelector('.mo-elegir .mo-tres-c'), '.mo-op > span', ['mo-prieta', 'mo-parte']);
  }
  function tarjeta(icono, color, k, sub, toque) { return bt({ cls: 'mo-tar', toque: toque }, [ic(icono, color), ic('arrow-up-right', 'mo-ir'), h('span', { txt: T(k) }), h('small', { txt: sub })]); }
  function cuantos() { var n = 0; try { n = places.length; } catch (e) {} try { return new Intl.NumberFormat(MODOS_LOCALE[idioma()]).format(n); } catch (e2) { return String(n); } }
  /* «3 / 14»: los logros de verdad (AppLogros). Mientras no haya ninguno, lo que es */
  function logros() { try { var n = window.AppLogros.conseguidos().length; return n ? n + ' / ' + window.AppLogros.lista().length : ''; } catch (e) { return ''; } }
  function inicioAventura(c) {
    c.appendChild(h('div', { cls: 'mo-av-cielo', 'aria-hidden': 'true' }, h('img', { src: DIR + 'aventura.svg', alt: '' })));
    c.appendChild(cabecera());
    c.appendChild(h('div', { cls: 'mo-av-hueco' }, jero()));
    c.appendChild(h('div', { cls: 'mo-hoja' }, [
      h('h1', { txt: T('modoQueHacemos') }),
      h('div', { cls: 'mo-sub' }, [h('span', { txt: T('modoDescubra') }), bt({ cls: 'mo-chat', 'aria-label': T('modoPreguntarJ'), toque: abre('chat') }, ic('message-square-text'))]),
      bt({ cls: 'mo-gordo', toque: abre('organiza') }, [h('span', { txt: T('modoPreparar') }), ic('route')]),
      franja(),
      juego(),
      h('div', { cls: 'mo-rej' }, [
        tarjeta('map', 'mo-c1', 'modoExplorar', T('modoLugares', { n: cuantos() }), function () { ir('mapa'); }),
        tarjeta('star', 'mo-c2', 'modoRetos', logros() || T('modoRetosTxt'), abre('logros')),
        tarjeta('dumbbell', 'mo-c3', 'modoEntrenar', T('modoEntrenarTxt'), abre('cuerpo')),
        tarjeta('moon', 'mo-c4', 'modoCielo', T('modoCieloTxt'), abre('cielo')),
        bt({ cls: 'mo-pas', toque: abre('buscar') }, [ic('search'), h('span', { txt: T('tBuscar') })]),
        bt({ cls: 'mo-pas', toque: abre('guaguas') }, [ic('bus'), h('span', { txt: T('modoGuaguas') })])
      ])
    ]));
  }
  function circulo(icono, k, toque) { return bt({ cls: 'mo-ci', toque: toque }, [h('span', { cls: 'r' }, ic(icono)), h('span', { txt: T(k) })]); }
  function foto(id) {
    var p = lugar(id), f = FOTOS[id]; if (!p || !f) return null;
    var cat = ''; try { cat = t().categories[p.category] || ''; } catch (e) {}
    return bt({ cls: 'mo-ft', toque: function () { abrirLugar(id); } }, [h('img', { src: DIR + f.f, alt: '', loading: 'lazy', width: 460, height: 520 }), h('span', {}, [nombreLugar(p).split(' · ')[0], h('small', { txt: cat })])]);
  }
  function inicioOro(c) {
    c.appendChild(h('div', { cls: 'mo-or-foto', 'aria-hidden': 'true' }, h('img', { src: DIR + FOTOS.teide.f, alt: '', width: 820, height: 640 })));
    c.appendChild(cabecera());
    c.appendChild(bt({ cls: 'mo-or-lug', toque: function () { abrirLugar('teide'); } }, [
      h('span', {}, [h('span', { cls: 'mo-ceja', txt: T('modoParque') }), h('strong', { txt: T('modoTeide') }), h('em', { txt: T('modoTeideTxt') })]),
      h('span', { cls: 'mo-red', 'aria-hidden': 'true' }, ic('arrow-up-right'))
    ]));
    c.appendChild(bt({ cls: 'mo-busca', toque: abre('buscar') }, [ic('search'), h('span', { txt: T('modoBuscarEn') })]));
    c.appendChild(h('div', { cls: 'mo-circ' }, [
      circulo('waves', 'modoPlayas', categoria(['playa'])), circulo('mountain', 'modoCumbre', categoria(['montana', 'mirador'])), circulo('house', 'modoPueblos', categoria(['ciudad', 'municipio'])),
      circulo('bus', 'modoGuaguas', abre('guaguas')), circulo('moon', 'modoCielo', abre('cielo'))
    ]));
    c.appendChild(franja());
    ponerJuego(c);
    c.appendChild(h('div', { cls: 'mo-cabez' }, [h('h2', { txt: T('modoParaDescubrir') }), bt({ cls: 'mo-lnk', toque: abre('categorias'), txt: T('modoVerTodo') })]));
    /* lo que se propone mira si el lugar esta abierto, tambien aqui (lugarSugerible, la regla de toda la app); el Teide, de reserva (nota 155) */
    c.appendChild(h('div', { cls: 'mo-fotos' }, ['teresitas', 'ciudad-laguna', 'roques-garcia', 'el-medano', 'teide'].filter(function (id) { return lugarSugerible(lugar(id)); }).slice(0, 4).map(foto)));
    c.appendChild(h('div', { cls: 'mo-lis' }, [fila('route', 'modoPrepararDia', T('modoPrepararDiaTxt'), abre('organiza')), fila('dumbbell', 'modoEntrenarJ', T('modoEntrenarTxt'), abre('cuerpo'))]));
    c.appendChild(bt({ cls: 'mo-cred', toque: creditos, txt: T('modoFoto', { a: FOTOS.teide.a, l: FOTOS.teide.l }) }));
  }
  function fila(icono, k, sub, toque) { return bt({ cls: 'mo-li', toque: toque }, [h('span', { cls: 'r' }, ic(icono)), h('span', { cls: 't' }, [T(k), h('small', { txt: sub })]), ic('chevron-right', 'mo-ir')]); }
  function inicioJerome(c) {
    c.appendChild(cabecera());
    c.appendChild(h('div', { cls: 'mo-je-hola' }, [h('div', {}, [h('h1', { txt: T('modoHola') }), h('p', { txt: T('modoQueQuiere') })]), bt({ cls: 'mo-lupa', 'aria-label': T('tBuscar'), toque: abre('buscar') }, ic('search'))]));
    c.appendChild(h('div', { cls: 'mo-guia' }, [
      h('div', {}, [h('div', {}, [h('h2', { txt: T('modoGuia') }), h('p', { txt: T('modoGuiaTxt') })]), bt({ toque: abre('chat') }, [ic('message-square-text'), h('span', { txt: T('modoPreguntar') })])]),
      h('img', { src: DIR + 'jero-guia.webp', alt: '', width: 476, height: 594 })
    ]));
    c.appendChild(franja());
    ponerJuego(c, true);
    c.appendChild(h('div', { cls: 'mo-lis' }, [
      fila('compass', 'modoDescubrir', T('modoDescubrirTxt'), abre('categorias')), fila('route', 'modoPrepararDia', T('modoPrepararDiaTxt'), abre('organiza')),
      fila('bus', 'modoMoverme', T('modoMovermeTxt'), abre('guaguas')), fila('dumbbell', 'modoEntrenarJ', T('modoEntrenarTxt'), abre('cuerpo')), fila('telescope', 'modoCielo', T('modoCieloTxt'), abre('cielo'))
    ]));
  }
  function pintarInicio() {
    var c = $('mo-inicio'); if (!c || !S.modo) return;
    var y = c.scrollTop; J.caja = null; if (J.api) { try { J.api.vivir(false); } catch (e) {} }
    c.textContent = ''; c.className = 'mo-capa ' + { aventura: 'mo-av', oro: 'mo-or', jerome: 'mo-je' }[S.modo];
    ({ aventura: inicioAventura, oro: inicioOro, jerome: inicioJerome })[S.modo](c);
    c.scrollTop = y; encajarTodo();
  }

  /* ── «MÁS» ── todo lo de la app, a dos toques */
  function azul(icono, txt, f, cls) { return bt({ cls: 'mo-az' + (cls ? ' ' + cls : ''), 'data-f': f, lang: { zh: 'zh-Hans', zht: 'zh-Hant' }[idioma()] || idioma(), toque: abre(f) }, [ic(icono), h('span', { txt: txt })]); }
  function grupo(k, l) { return h('section', { cls: 'mo-gr' }, [h('h2', { txt: T(k) }), h('div', { cls: 'mo-cua' }, l)]); }
  function pintarMas() {
    var c = $('mo-mas'); if (!c) return; var y = c.scrollTop; c.textContent = ''; c.className = 'mo-capa mo-pag';
    var b3 = $('isla3d-btn');
    c.appendChild(h('h1', { txt: T('modoMas') }));
    c.appendChild(h('section', { cls: 'mo-tria' }, [azul('user', T('modoMiCuenta'), 'cuenta'), azul('backpack', T('modoMiViaje'), 'viaje'), azul('dumbbell', T('modoEntrenar'), 'cuerpo')]));
    c.appendChild(grupo('modoGrMoverse', [azul('bus', T('modoGuaguas'), 'guaguas'), azul('route', T('modoAB'), 'ab'), azul('fuel', T('modoGasolina'), 'gasolina'), azul('car', T('modoCoche'), 'coche'), azul('clipboard-check', T('antesTitulo'), 'antes'), azul('life-buoy', T('modoSos'), 'sos', 'mo-pel')]));
    c.appendChild(grupo('modoHoy', [azul('thermometer-sun', T('modoTiempo'), 'tiempo'), azul('waves', T('modoMar'), 'mar'), azul('triangle-alert', T('modoAvisos'), 'avisos'), azul('party-popper', T('modoFiestas'), 'fiestas'), azul('telescope', T('modoCielo'), 'cielo')]));
    c.appendChild(grupo('modoGrDescubrir', [azul('compass', T('modoDescubrir'), 'categorias'), azul('dices', T('modoSorpresa'), 'sorpresa'), b3 && !b3.hidden ? azul('mountain', T('modo3D'), 'isla3d') : null, hayJuego() ? azul('gamepad-2', T('juegoCorto'), 'juego') : null, azul('ticket', T('paseTitulo'), 'pase'), azul('trophy', T('ariaLogros'), 'logros'), azul('list', T('modoLeyenda'), 'leyenda')]));
    c.appendChild(grupo('modoGrJerome', [azul('message-square-text', T('modoPreguntar'), 'chat'), azul('map-pin', T('modoVisita'), 'visita')]));
    c.appendChild(grupo('modoGrCuenta', [azul('palette', T('modoApariencia'), 'apariencia'), azul('settings', T('modoAjustes'), 'ajustes'), azul('languages', T('modoIdioma'), 'idioma'), D.querySelector('.pwa-fab') ? azul('info', T('modoInfo'), 'info') : null]));
    /* lo legal, que en la app de siempre va encima del mapa: la politica, su pagina web, borrar la cuenta y las fotos */
    var pie = h('div', { cls: 'mo-legal' }, bt({ txt: T('ppEnlace'), toque: abre('privacidad') }));
    ['pp-enlace-web', 'pp-enlace-borrar'].forEach(function (id) { var a = $(id); if (a) pie.appendChild(h('a', { href: a.href, target: '_blank', rel: 'noopener', txt: a.textContent })); });
    pie.appendChild(bt({ txt: T('modoFotos'), toque: creditos }));
    c.appendChild(pie);
    encajarTodo(); c.scrollTop = y;
  }
  /* las ventanas de los modos (el selector, los creditos de las fotos y las capas): el foco entra en ellas y, al cerrarlas,
     vuelve adonde estaba; y las cierran su boton, Escape y «atrás» (registrarAtras) */
  function ventana(c, cerrar) {
    S.ventana = { c: c, cerrar: cerrar, foco: D.activeElement };
    c.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); cerrar(); } });
    D.body.appendChild(c); c.classList.add('ab'); ordenar();
  }
  function quitarVentana(c) {
    var v = S.ventana; if (c.parentNode) c.parentNode.removeChild(c);
    if (!v || v.c !== c) return;
    S.ventana = null; ordenar(); try { if (v.foco && v.foco.isConnected) v.foco.focus({ preventScroll: true }); } catch (e) {}
  }
  function entrarEn(b) { try { b.focus({ preventScroll: true }); } catch (e) {} }
  function creditos() {
    var c = h('div', { cls: 'mo-elegir', role: 'dialog', 'aria-modal': 'true', 'aria-label': T('modoFotos') });
    var fuera = function () { quitarVentana(c); }, si = bt({ cls: 'mo-si', txt: T('ariaCerrar'), toque: fuera });
    c.appendChild(h('h2', { txt: T('modoFotos') }));
    c.appendChild(h('p', { txt: T('modoFotosRec') }));
    c.appendChild(h('div', { cls: 'mo-lis', 'data-sin-traducir': 'autores y licencias' }, Object.keys(FOTOS).map(function (k) { var f = FOTOS[k], p = lugar(k); return h('p', { style: 'margin:0 0 10px;line-height:1.45' }, [h('b', { txt: p ? nombreLugar(p).split(' · ')[0] : k }), h('br'), f.a + ' · ' + f.l + ' · ', h('a', { href: f.u, target: '_blank', rel: 'noopener noreferrer', style: 'color:inherit', txt: 'Wikimedia Commons' })]); })));
    c.appendChild(h('div', { cls: 'mo-bts' }, si));
    ventana(c, fuera); entrarEn(si);
  }

  /* ── LOS FAVORITOS, EN LISTA ── */
  /* como toggleFavorite, pero sin volver a abrir el globo del lugar: desde la lista, quitar uno no se lleva a nadie al mapa */
  function cambiarFavorito(id) {
    var quitar = favorites.has(id); try { favoritosAlDia(); } catch (e) {}
    if (quitar) favorites.delete(id); else favorites.add(id);
    saveFavorites(); updateFavBadge(); updateMarkers();
  }
  function pintarFavoritos() {
    var c = $('mo-favoritos'); if (!c) return; c.textContent = ''; c.className = 'mo-capa mo-pag';
    var ids = []; try { ids = Array.from(favorites); } catch (e) {}
    var l = ids.map(lugar).filter(Boolean);
    c.appendChild(h('h1', { txt: (function () { try { return t().favTitle; } catch (e) { return ''; } })() }));
    if (l.length) c.appendChild(bt({ cls: 'mo-pil', toque: function () { ir('mapa'); try { if (!showOnlyFavorites) toggleFavoritesView(); } catch (e) {} } }, [ic('map'), h('span', { txt: T('modoVerEnMapa') })]));
    if (!l.length) { c.appendChild(h('p', { cls: 'mo-vac', txt: T('modoFavVacio') })); return; }
    c.appendChild(h('div', { cls: 'mo-favs' }, l.map(function (p) {
      var cat = ''; try { cat = t().categories[p.category] || ''; } catch (e) {}
      return h('div', { cls: 'mo-fav' }, [
        bt({ toque: function () { abrirLugar(p.id); } }, [h('span', { cls: 'e', 'aria-hidden': 'true', txt: p.emoji || '' }), h('span', {}, [nombreLugar(p), h('small', { txt: cat })])]),
        bt({ 'aria-label': (function () { try { return t().removeFav; } catch (e) { return ''; } })() + ': ' + nombreLugar(p), toque: function () { cambiarFavorito(p.id); pintarFavoritos(); aviso(nombreLugar(p), T('modoDeshacer'), function () { cambiarFavorito(p.id); pintarFavoritos(); }); } }, ic('heart'))
      ]);
    })));
  }

  /* ── EL MAPA ── la busqueda es la de siempre (modos.css la coloca); aqui, los filtros de un toque y tres botones */
  var CHIPS = ['playa', 'piscinas', 'mirador', 'senderismo', 'municipio', 'gastronomia', 'museo', 'mercadillo', 'parking', 'gasolinera', 'farmacia'];
  function pintarChips() {
    var c = D.querySelector('.mo-chips'); if (!c) return; var x = c.scrollLeft, L = {}, sel = null;
    try { L = t().categories; sel = selectedCategories; } catch (e) {}
    c.textContent = '';
    c.appendChild(bt({ cls: 'mo-cp', toque: function () { if (!clase('cat-sheet', 'open')) toggleCategorySheet(); } }, [ic('sliders-horizontal'), h('span', { txt: T('modoFiltros') })]));
    c.appendChild(bt({ cls: 'mo-cp', 'aria-pressed': String(!sel || !sel.size), toque: function () { clearCategoryFilter(); pintarChips(); }, txt: T('modoTodo') }));
    CHIPS.forEach(function (k) { if (L[k]) c.appendChild(bt({ cls: 'mo-cp', 'aria-pressed': String(!!(sel && sel.has(k))), toque: function () { selectCategory(k); pintarChips(); }, txt: L[k] })); });
    c.scrollLeft = x;
    var e = c.querySelector('[aria-pressed="true"]');   /* el que esta puesto, a la vista */
    if (e && (e.offsetLeft < x || e.offsetLeft + e.offsetWidth > x + c.clientWidth)) c.scrollLeft = sel && sel.size ? Math.max(0, e.offsetLeft - 60) : 0;
  }
  function pintarMapa() {
    var a = D.querySelector('.mo-mapa-arriba'), l = D.querySelector('.mo-mapa-lado');
    if (!a) { a = h('div', { cls: 'mo-mapa-arriba' }); l = h('div', { cls: 'mo-mapa-lado' }); D.body.appendChild(a); D.body.appendChild(l); }
    a.textContent = ''; l.textContent = '';
    a.appendChild(bt({ cls: 'mo-sosm', 'aria-label': T('modoSos'), toque: abre('sos'), txt: 'SOS', 'data-sin-traducir': 'sigla internacional' }));
    a.appendChild(h('div', { cls: 'mo-chips' }));
    if (!$('mo-sosf')) D.body.appendChild(bt({ id: 'mo-sosf', cls: 'mo-sosm', toque: abre('sos'), txt: 'SOS', 'data-sin-traducir': 'sigla internacional' }));
    $('mo-sosf').setAttribute('aria-label', T('modoSos'));
    pintarChips();
    var b3 = $('isla3d-btn');
    /* acercar y alejar con un dedo: quien no puede pellizcar tambien usa el mapa (en pantallas bajas no caben) */
    l.appendChild(h('div', { cls: 'mo-zoom' }, [bt({ 'aria-label': T('tZoomIn'), toque: function () { map.zoomIn(); } }, ic('plus')), bt({ 'aria-label': T('tZoomOut'), toque: function () { map.zoomOut(); } }, ic('minus'))]));
    l.appendChild(bt({ cls: 'mo-cps', 'aria-label': T('tCapasMapa'), toque: capas }, ic('layers')));
    if (b3 && !b3.hidden) l.appendChild(bt({ cls: 'mo-3d', 'aria-label': T('modo3D'), toque: abre('isla3d') }, h('b', { txt: '3D', 'data-sin-traducir': 'sigla' })));
    l.appendChild(bt({ 'aria-label': T('modoUbicacion'), toque: ubicar }, ic('locate-fixed')));
  }
  function ubicar() { try { if (typeof activarGPS === 'function') activarGPS(); else toca('gps-btn'); } catch (e) {} }
  /* las capas: el menu de siempre vive en la barra de arriba, que aqui no se ve; se saca al lado de su boton */
  function capas() {
    var c = h('div', { cls: 'mo-elegir', role: 'dialog', 'aria-modal': 'true', 'aria-label': T('tCapasMapa') }), fuera = function () { quitarVentana(c); };
    c.appendChild(h('h2', { txt: T('tCapasMapa') }));
    var ls = h('div', { cls: 'mo-lis', style: 'padding:6px 4px 0' });
    ['streets', 'satellite', 'topo', 'isla'].forEach(function (k) {
      var o = $('lopt-' + k), n = $('btn-' + k); if (!o || o.style.display === 'none' || !n) return;
      ls.appendChild(bt({ cls: 'mo-li', style: 'min-height:58px', 'aria-pressed': String(o.classList.contains('active')), toque: function () { setStyleFromMenu(k); fuera(); } }, [h('span', { cls: 't', txt: n.textContent }), o.classList.contains('active') ? ic('check', 'mo-ir') : null]));
    });
    c.appendChild(ls); c.appendChild(h('div', { cls: 'mo-bts' }, bt({ cls: 'mo-no', txt: T('ariaCerrar'), toque: fuera })));
    ventana(c, fuera); entrarEn(ls.querySelector('[aria-pressed="true"]') || ls.querySelector('button'));
  }

  /* ── LA TARJETA DEL LUGAR ── */
  var FI = null;
  function porEnlace() { return /(^|[#&])(lugar|bus)=/.test(location.hash); }
  function globoAbierto() { var g = map._popup; return g && g.isOpen && g.isOpen() ? g : null; }
  function montarFicha() {
    if (FI) return;
    var asa = bt({ cls: 'mo-b mo-asa', 'aria-label': T('popupVerFicha') || '' }), cont = h('div', { cls: 'mo-cont' });
    FI = h('section', { cls: 'mo-ficha', 'aria-live': 'polite' }, [asa, bt({ cls: 'mo-b mo-x', 'aria-label': T('ariaCerrar'), toque: function () { map.closePopup(); } }, ic('x')), cont]);
    FI.cont = cont; D.body.appendChild(FI);
    var y0 = null, mov = 0;
    asa.addEventListener('pointerdown', function (e) { y0 = e.clientY; mov = 0; try { asa.setPointerCapture(e.pointerId); } catch (x) {} });
    asa.addEventListener('pointermove', function (e) { if (y0 !== null) mov = e.clientY - y0; });
    asa.addEventListener('pointerup', function () {
      if (y0 === null) return; y0 = null;
      if (mov < -24 || Math.abs(mov) <= 6) FI.classList.toggle('entera', mov < -24 ? true : !FI.classList.contains('entera'));
      else if (mov > 24) { if (FI.classList.contains('entera')) FI.classList.remove('entera'); else map.closePopup(); }
    });
    var alAbrir = function (e) {
      var g = e.popup && e.popup.getElement && e.popup.getElement(), inner = g && g.querySelector('.popup-inner[data-place-id]');
      if (!inner || !S.modo || !movil()) return;
      /* al acabar los demas «popupopen»: buscan sus botones dentro del globo, y ponen los suyos */
      Promise.resolve().then(function () {
        var mismo = S.ficha && S.ficha.id === inner.getAttribute('data-place-id') && Date.now() - S.ficha.cerrada < 400;
        S.ficha = { popup: e.popup, id: inner.getAttribute('data-place-id'), cerrada: Infinity };
        ponerDia(inner, S.ficha.id);
        FI.cont.textContent = ''; FI.cont.appendChild(inner); FI.cont.scrollTop = 0;
        if (!mismo) FI.classList.remove('entera');
        if (S.vista !== 'mapa') tocado();
        H.classList.add('mo-hay-ficha');
        if (!mismo) requestAnimationFrame(function () { encuadrar(e.popup.getLatLng()); });
        ordenar();
      });
    };
    map.on('popupopen', alAbrir);
    map.on('popupclose', function (e) {
      if (!S.ficha || S.ficha.popup !== e.popup) return;
      S.ficha.cerrada = Date.now(); H.classList.remove('mo-hay-ficha');
      ordenar();
    });
    /* el globo no se ve: que no mueva el mapa para caber. Lo encuadra encuadrar(), por encima de la tarjeta */
    var ajusta = L.Popup.prototype._adjustPan;
    L.Popup.include({ _adjustPan: function () { if (S.modo && movil() && this.options.className === 'globo-lugar') return; return ajusta.apply(this, arguments); } });
    var ya = globoAbierto(); if (ya) alAbrir({ popup: ya });
  }
  /* «Añadir a mi día», en la propia tarjeta: hasta ahora solo se podia desde el panel de las rutas */
  function ponerDia(inner, id) {
    if (typeof toggleDayTripStop !== 'function' || !lugar(id) || inner.querySelector('.mo-dia')) return;
    /* a lo cerrado no se va: no se ofrece; si ya estaba en el dia, se puede quitar (nota 164) */
    var no = function () { return lugar(id).estado === 'cerrado' && dayTripStops.indexOf(id) < 0; }; if (no()) return;
    var b = bt({ cls: 'mo-b mo-dia', toque: function () {
      toggleDayTripStop(id); if (no()) { b.remove(); return; } pinta();
      if (dayTripStops.indexOf(id) >= 0) aviso(nombreLugar(lugar(id)).split(' · ')[0] + ' · ' + T('modoEnDia'), T('modoMiDia'), abre('dia'));
    } });
    function pinta() { var si = dayTripStops.indexOf(id) >= 0; b.textContent = ''; b.appendChild(ic(si ? 'check' : 'plus')); b.appendChild(h('span', { txt: T(si ? 'modoEnDia' : 'modoAnadirDia') })); b.setAttribute('aria-pressed', String(si)); }
    pinta(); inner.appendChild(b);
  }
  function encuadrar(ll) {
    try {
      var p = map.latLngToContainerPoint(ll), s = map.getSize(), y = 120 + (s.y - FI.offsetHeight - 120) / 2 + 14;
      map.panBy([Math.round(p.x - s.x / 2), Math.round(p.y - Math.max(150, y))], { animate: !quieto() });
    } catch (e) {}
  }

  /* ── LAS VISTAS Y LA BARRA ── */
  function ir(v) {
    var de = S.vista; S.vista = v; S.pendiente = false; if (v !== de) sinAviso();
    H.setAttribute('data-vista', v);
    var tc = D.querySelector('meta[name="theme-color"]'); if (tc && S.modo) tc.setAttribute('content', v === 'inicio' ? MODOS[S.modo].barra : MODOS[S.modo].fondo);
    if (v === 'mas') pintarMas();
    if (v === 'favoritos') pintarFavoritos();
    if (v === 'mapa') { pintarMapa(); if (de !== 'mapa') setTimeout(function () { try { map.invalidateSize({ pan: false }); } catch (e) {} }, 30); }
    if (v !== 'mapa' && S.ficha && S.ficha.cerrada === Infinity) { try { map.closePopup(); } catch (e) {} }
    if (v === 'inicio') { refrescarHoy(); encajarTodo(); }
    moverJero(false); pintarBarra(); ordenar();
  }
  function rutasAbierto() { return clase('route-panel', 'open'); }
  function pintarBarra() {
    if (!S.modo || !movil()) return;
    var on = (S.seccion && S.seccion()) || (rutasAbierto() ? 'v19-nav-routes' : { inicio: 'v19-nav-home', mapa: 'mo-nav-mapa', favoritos: 'v19-nav-fav', mas: 'mo-nav-mas' }[S.vista]);
    D.querySelectorAll('.v19-nav-item').forEach(function (e) { var si = e.id === on; e.classList.toggle('active', si); if (si) e.setAttribute('aria-current', 'page'); else e.removeAttribute('aria-current'); });
  }
  function botonBarra(id, icono, k) {
    var b = $(id);
    if (!b) { b = h('button', { type: 'button', id: id, cls: 'v19-nav-item' }, [ic(icono), h('span')]); b.firstChild.removeAttribute('class'); D.querySelector('.v19-bottom-nav').appendChild(b); b.firstChild.setAttribute('fill', 'none'); b.firstChild.setAttribute('stroke', 'currentColor'); b.firstChild.setAttribute('stroke-width', '2'); b.firstChild.setAttribute('stroke-linecap', 'round'); b.firstChild.setAttribute('stroke-linejoin', 'round'); }
    b.lastChild.textContent = T(k); b.setAttribute('aria-label', T(k));
  }
  function textosBarra() {
    botonBarra('mo-nav-mapa', 'map', 'modoMapa'); botonBarra('mo-nav-mas', 'ellipsis', 'modoMas');
    var r = $('nav-lbl-routes'), si = S.modo && movil();
    if (!r) return;
    var b = $('v19-nav-routes'), g = b.querySelector('svg');
    r.textContent = si ? T('modoDiaBarra') : tx('navRoutes'); b.setAttribute('aria-label', si ? T('modoMiDia') : r.textContent);
    /* el dibujo de «Mi día» es un calendario; el de «Rutas», el suyo */
    if (S.icoRutas == null) S.icoRutas = g.innerHTML;
    g.innerHTML = si ? ICO['calendar-days'] : S.icoRutas;
  }
  /* los toques de la barra de siempre, antes de que lleguen a los suyos: «Inicio» ya no vuelve a la bienvenida y
     «Favoritos» es una lista */
  function escucharBarra() {
    D.querySelector('.v19-bottom-nav').addEventListener('click', function (e) {
      if (!S.modo || !movil()) return;
      var b = e.target.closest && e.target.closest('.v19-nav-item'); if (!b) return;
      var a = { 'v19-nav-home': 'inicio', 'mo-nav-mapa': 'mapa', 'v19-nav-fav': 'favoritos', 'mo-nav-mas': 'mas' }[b.id];
      if (!a && b.id !== 'v19-nav-routes') return;
      e.stopImmediatePropagation(); e.preventDefault();
      if (a) {
        var ya = S.vista === a && !rutasAbierto() && !hayPanel(); cerrarPaneles(); ir(a);
        if (ya) { var c = $('mo-' + a); if (c) c.scrollTo({ top: 0, behavior: quieto() ? 'auto' : 'smooth' }); }
      } else {
        if (!rutasAbierto() || clase('bus-panel', 'open')) { cerrarPaneles(); openRoutePanel(); }
        if (window.TG_MODOS.dia) window.TG_MODOS.dia.casa();   // la primera pagina de «Mi día»: su ruta, o por donde empezar
      }
      pintarBarra();
    }, true);
  }

  /* ── CONVIVIR CON LOS PANELES ── */
  var PANELES_LLENOS = ['route-panel', 'bus-panel', 'mc-panel', 'mar-panel', 'wx-panel', 'fi-panel', 'cielo-panel'];
  var MIOS = ['modo-mapa', 'modo-mas', 'modo-favoritos', 'modo-ficha', 'modo-elegir'];
  function abiertos() { try { return window.TG_ATRAS.abiertos().filter(function (x) { return MIOS.indexOf(x) < 0; }); } catch (e) { return []; } }
  function hayPanel() {
    if (abiertos().length) return true;
    return ['sos-panel', 'antes-panel', 'coche-panel', 'pase-panel', 'perfil-panel', 'cuerpo-panel', 'isla3d', 'horizonte'].some(function (id) { var e = $(id); return !!e && !e.hidden && e.getClientRects().length > 0; });
  }
  function cerrarPaneles() {
    if (S.cerrarHoy) S.cerrarHoy();
    try { closeRoutePanel(); } catch (e) {} try { closeBusPanel(); } catch (e) {} try { closeCategorySheet(); } catch (e) {} try { closeDetailSheet(); } catch (e) {} try { closeNearbyStops(); } catch (e) {} try { cerrarGasCerca(); } catch (e) {}
    ['mc-panel', 'mar-panel', 'wx-panel', 'fi-panel'].forEach(function (id) { var p = $(id); if (p) p.style.display = 'none'; });
  }
  /* algo ha movido el mapa mientras no se veia: a el, ahora o al cerrarse lo que lo tapa */
  var relojMapa = null;
  function tocado() {
    if (S.callado || !S.listo || !S.modo || !movil() || S.vista === 'mapa' || bienvenidaAbierta()) return;
    S.pendiente = true;
    if (relojMapa) return;
    relojMapa = setInterval(function () {
      if (!S.pendiente || S.vista === 'mapa') { clearInterval(relojMapa); relojMapa = null; return; }
      if (hayPanel()) return;
      clearInterval(relojMapa); relojMapa = null; ir('mapa');
    }, 120);
  }
  function vigilarMapa() {
    ['setView', 'flyTo', 'fitBounds', 'flyToBounds', 'panTo'].forEach(function (n) {
      var f = map[n]; if (typeof f !== 'function') return;
      map[n] = function () { tocado(); return f.apply(map, arguments); };
    });
    /* el filtro se cambia tambien desde la hoja, el dado o el asistente: los botones de arriba dicen siempre el que hay */
    var cb = $('category-btn'); if (cb) new MutationObserver(function () { if (S.modo && movil()) pintarChips(); }).observe(cb, { attributes: true, attributeFilter: ['class'] });
    /* elegir un punto en el mapa para una ruta: el panel se encoge y hace falta ver el mapa */
    var rp = $('route-panel'), venia = null;
    if (rp) new MutationObserver(function () {
      if (!S.modo || !movil()) return; var elige = rp.classList.contains('picking-mode'), v = venia;
      if (elige && S.vista !== 'mapa') { venia = S.vista; ir('mapa'); }
      /* elegido el punto (o dejado), debajo del panel se vuelve a lo de antes: al cerrarlo se sale a donde se estaba */
      else if (!elige && v) { venia = null; if (S.vista === 'mapa' && (rutasAbierto() || clase('bus-panel', 'open'))) ir(v); }
      pintarBarra();
    }).observe(rp, { attributes: true, attributeFilter: ['class'] });
  }
  function ordenar() { try { window.TG_ATRAS.ordenar(); } catch (e) {} }
  function registrarAtras() {
    if (!window.TG_ATRAS) return;
    var si = function (v) { return function () { return !!(S.listo && S.modo && movil() && S.vista === v && !bienvenidaAbierta()); }; }, casa = function () { ir('inicio'); };
    window.TG_ATRAS.registrar([
      ['modo-mapa', null, si('mapa'), casa], ['modo-mas', null, si('mas'), casa], ['modo-favoritos', null, si('favoritos'), casa],
      ['modo-ficha', null, function () { return H.classList.contains('mo-hay-ficha') && S.vista === 'mapa'; }, function () { map.closePopup(); }]
    ]);
    window.TG_ATRAS.registrar([['modo-elegir', null, function () { return !!S.ventana; }, function () { S.ventana.cerrar(); }]], true);
  }

  /* ── EL SELECTOR ── tocar uno lo pone al momento (previa); «Cancelar» devuelve el de antes; «Usar este estilo» lo guarda.
     propuesta: a quien ya usaba la app cuando se enciendan los modos, una vez, al entrar (Jerome, el 25 de diciembre de 2026:
     «propone que eligen es mejor»). No hay uno «en uso», y si la cierra sin elegir, se le vuelve a preguntar la proxima vez */
  /* en pantalla grande no esta el Inicio de cada modo (la V9 no lo dibuja): cambian el color y la letra, y eso se enseña */
  function muestra(m) { return h('i', { cls: 'mo-mues', 'data-m': m, 'aria-hidden': 'true' }, [h('b', { txt: 'Aa', 'data-sin-traducir': 'muestra de la letra' }), h('u')]); }
  /* …ni tampoco su barra con el boton «Modo»: va en la de siempre, al lado del idioma */
  function botonAncho() {
    var l = $('lang-selector'), b = $('mo-modo-ancho'); if (!l) return;
    if (!b) { b = bt({ id: 'mo-modo-ancho', cls: 'icon-btn', toque: function () { elegir(); } }, h('span', { cls: 'mo-tres', 'aria-hidden': 'true' }, [h('i'), h('i'), h('i')])); l.parentNode.insertBefore(b, l); }
    b.title = T('modoElija'); b.setAttribute('aria-label', T('modoElija'));
  }
  function elegir(propuesta) {
    if (S.elegir) return; propuesta = propuesta === true;
    var de = S.puesto || S.modo, c = h('div', { cls: 'mo-elegir', id: 'mo-elegir', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'mo-elegir-t' });
    var que = h('p', { cls: 'mo-que', 'aria-live': 'polite' }), ops = h('div', { cls: 'mo-tres-c', role: 'radiogroup', 'aria-labelledby': 'mo-elegir-t' });
    function pinta() {
      Array.prototype.forEach.call(ops.children, function (b) { var m = b.getAttribute('data-m'), si = m === S.modo; b.setAttribute('aria-checked', String(si)); b.querySelector('small').textContent = m === de && !propuesta ? T('modoEnUso') : si ? T('modoVistaPrevia') : ''; });
      que.textContent = T(movil() ? MODOS[S.modo].q : 'modoQueAncha');
    }
    function fuera() { S.elegir = null; quitarVentana(c); }
    function cancelar() { if (S.modo !== de) { vestir(de); repintarCapas(); } fuera(); }
    ORDEN.forEach(function (m) {
      ops.appendChild(bt({ cls: 'mo-op', role: 'radio', 'data-m': m, toque: function () { if (S.modo !== m) { vestir(m); repintarCapas(); } pinta(); } }, [movil() ? h('img', { src: DIR + 'vista-' + m + '.webp', alt: '', width: 220, height: 262 }) : muestra(m), h('span', { txt: T(MODOS[m].n) }), h('small')]));
    });
    c.appendChild(h('h2', { id: 'mo-elegir-t', txt: T('modoElija') })); c.appendChild(h('p', { txt: T(propuesta ? 'modoPropTxt' : 'modoElijaTxt') })); c.appendChild(ops); c.appendChild(que);
    c.appendChild(h('div', { cls: 'mo-bts' }, [
      propuesta ? null : bt({ cls: 'mo-no', txt: T('cuentaBorrarNo'), toque: cancelar }),
      bt({ cls: 'mo-si', txt: T('modoUsar'), toque: function () { var m = S.modo; S.puesto = de; fuera(); aplicar(m, propuesta || m === de); if (m === de) guardar(m); } })
    ]));
    if (window.MODOS_PRUEBA) c.appendChild(bt({ cls: 'mo-clas', txt: T('modoClasico'), toque: function () { fuera(); quitar(); } }));
    S.elegir = { propuesta: propuesta, cerrar: cancelar };
    ventana(c, cancelar); pinta(); encajarTodo(); entrarEn(ops.querySelector('[aria-checked="true"]'));
  }
  function repintarCapas() { if (S.vista === 'mas') pintarMas(); if (S.vista === 'favoritos') pintarFavoritos(); }

  /* ── LA VISITA GUIADA ── es la de siempre (modulos/guia.js), pero sus botones estan aqui en otro sitio: cada paso
     abre antes su vista y Jérôme señala el boton de aqui. Los pasos y sus textos no se tocan. */
  var VISITA = {
    '#search-input-wrap': ['mapa'], '#category-btn': ['mapa', '.mo-chips .mo-cp:first-child'], '#dice-btn': ['mas', 'sorpresa'], '#layers-btn': ['mapa', '.mo-mapa-lado .mo-cps'],
    '#isla3d-btn': ['mapa', '.mo-3d'], tourPines: ['mapa'], '#map-legend-toggle': ['mas', 'leyenda'], '#mc-btn': ['mas', 'tiempo'], '#mar-btn': ['mas', 'mar'], '#fi-btn': ['mas', 'fiestas'],
    '#cielo-btn': ['mas', 'cielo'], '#gas-top-btn': ['mas', 'gasolina'], '#bus-quick-btn': ['mas', 'guaguas'], '#v19-nav-routes': ['inicio'], '#v19-nav-fav': ['inicio'], '.tg-trophy-fab': ['mas', 'logros'],
    '#v19-nav-chat': ['mas', 'chat'], '#v19-nav-account': ['mas', 'cuenta'], '#lang-btn': ['inicio', '.mo-idi'], '#v19-nav-sos': ['inicio', '.mo-cab .mo-sos'], '.pwa-fab.visible': ['mas', 'info'], tourFin: ['inicio']
  };
  /* las tres pestañas de «Rutas» no estan en «Mi día» (modos-dia.js): Jérôme señala lo que hay en su sitio (nota 155) */
  var VISITA_DIA = { '#tab-planner': '#mo-h-dia :is(.mo-ops, .mo-gri, .mo-tl)', '#tab-day': '#mo-h-dia :is(.mo-tres-f, .mo-tl)', '#tab-ab': '#tab-content-ab .route-stops' };
  function adaptarVisita(G) {
    try {
      G.tours.app.capitulos.forEach(function (c) { c.pasos.forEach(function (p) {
        var pes = p.sel, dia = VISITA_DIA[pes]; if (dia) { var con = function () { return S.modo && movil() && H.classList.contains('mo-dia'); }; p.enModos = true; p.sel = function () { return D.querySelectorAll(con() ? dia : pes); }; if (pes === '#tab-day') p.clave = function () { return con() ? 'mdVisitaDia' : ''; }; return; }
        var v = VISITA[p.sel] || VISITA[p.k]; if (!v || p.enModos) return;
        var sel = p.sel, antes = p.antes, si = p.si;
        p.enModos = true;
        if (v[1]) p.sel = function () { return D.querySelectorAll(!S.modo || !movil() ? sel : /^[a-z]+$/.test(v[1]) ? '#mo-mas [data-f="' + v[1] + '"]' : v[1]); };
        /* «esto solo si se ve su boton»: aqui el suyo no se ve nunca; el que manda es si existe el de los modos */
        if (si && v[1]) p.si = function () { return !S.modo || !movil() ? si() : v[1] === '.mo-3d' ? !($('isla3d-btn') || { hidden: true }).hidden : clase2('.pwa-fab', 'visible'); };
        p.antes = function () {
          if (S.modo && movil()) {
            if (S.vista !== v[0]) ir(v[0]);
            var n = typeof p.sel === 'function' && v[1] ? p.sel()[0] : null, c2 = $('mo-' + v[0]);
            if (n && c2 && c2.contains(n)) { var q = n.getBoundingClientRect(); c2.scrollTop += q.top - innerHeight * 0.2; } else if (c2) c2.scrollTop = 0;
          }
          return antes ? antes() : null;
        };
      }); });
    } catch (e) { console.warn('[modos] visita', e); }
  }
  function clase2(sel, c) { var e = D.querySelector(sel); return !!(e && e.classList.contains(c)); }
  function vigilarVisita() {
    if (window.TG_GUIA) { adaptarVisita(window.TG_GUIA); return; }
    var g; try { Object.defineProperty(window, 'TG_GUIA', { configurable: true, enumerable: true, get: function () { return g; }, set: function (v) { g = v; if (v) adaptarVisita(v); } }); } catch (e) {}
  }

  /* ── LA BIENVENIDA ── el estilo se elige ahi mismo, sin una pantalla mas */
  function bienvenidaAbierta() { var w = $('v19-welcome'); return !!(w && !w.classList.contains('hidden') && w.style.display !== 'none'); }
  function marcarBienvenida() { var b = $('mo-bienv'); if (b) Array.prototype.forEach.call(b.children, function (x) { x.setAttribute('aria-checked', String(x.getAttribute('data-m') === S.modo)); }); encajar(b, 'button > span', ['mo-prieta', 'mo-parte']); }
  function pintarBienvenida() {
    var st = $('v19-welcome-start'); if (!st) return;
    var b = $('mo-bienv');
    /* a quien ya usaba la app se le propone al entrar, con su vista previa (elegir): aqui no se le pregunta otra vez */
    if (window.MODOS_PROPONER && !leer()) { if (b) b.remove(); return; }
    if (!b) { b = h('div', { id: 'mo-bienv', role: 'radiogroup' }); st.parentNode.insertBefore(b, st); }
    b.textContent = ''; b.setAttribute('aria-label', T('modoElija'));
    ORDEN.forEach(function (m) { b.appendChild(bt({ role: 'radio', 'data-m': m, style: '--c:' + MODOS[m].c, toque: function () { aplicar(m, true); } }, [h('i', { style: 'background:' + MODOS[m].c }), h('span', { txt: T(MODOS[m].n) })])); });
    marcarBienvenida();
  }

  /* ── ARRANQUE ── */
  function ancho() { H.classList.toggle('mo-movil', movil()); textosBarra(); if (S.modo && movil()) { encajarTodo(); pintarBarra(); } }
  function textos() { textosBarra(); botonAncho(); pintarInicio(); pintarMapa(); pintarBienvenida(); repintarCapas(); if (S.elegir) { var pr = S.elegir.propuesta; S.elegir.cerrar(); elegir(pr); } avisarTrozos('idioma'); }

  /* ── LOS OTROS TROZOS ── cada bloque de pantallas de la V9 va en su fichero y se pide cuando la app ya esta tranquila. Si uno
     no llega (sin red la primera vez), sus paneles se ven como los de siempre con los colores del modo, y se vuelve a pedir
     CARGA-PEREZOSA: modulos/modos-dia.js  (Mi dia, guaguas y de A a B; nota 155)
     CARGA-PEREZOSA: modulos/modos-hoy.js  (el tiempo, el mar, los avisos, las fiestas, la gasolina y el coche; nota 157)
     CARGA-PEREZOSA: modulos/modos-sos.js  (el SOS; nota 162)
     CARGA-PEREZOSA: modulos/modos-viaje.js  (el pase y «Mi viaje»; nota 163)
     CARGA-PEREZOSA: modulos/modos-cuenta.js  (la cuenta y los ajustes; nota 163)
     CARGA-PEREZOSA: modulos/modos-cuerpo.js  («Su cuerpo»; nota 168)
     CARGA-PEREZOSA: modulos/modos-cielo.js  (el cielo: esta noche, la carta, los astros, el calendario y los satelites; nota 174)
     Estas lineas las lee tools/fuente.js: sin la suya, los controles de idioma no miran los textos de ese fichero */
  var TROZOS = {}, oyentes = [];
  function avisarTrozos(que) { oyentes.forEach(function (f) { try { f(que); } catch (e) { console.warn('[modos] ' + que, e); } }); }
  function trozo(n) {
    return TROZOS[n] = TROZOS[n] || new Promise(function (si, no) {
      var l = h('link', { rel: 'stylesheet', href: './modulos/modos-' + n + '.css' }), s = h('script', { src: './modulos/modos-' + n + '.js' }), faltan = 2;
      function uno() { if (!--faltan) si(); }
      function mal() { TROZOS[n] = null; l.remove(); s.remove(); no(new Error('modos-' + n)); }
      l.onload = s.onload = uno; l.onerror = s.onerror = mal;
      D.head.appendChild(l); D.head.appendChild(s);
    });
  }
  /* uno detras de otro: cada uno usa las piezas del de antes */
  function pedirTrozos() { ['dia', 'hoy', 'sos', 'viaje', 'cuenta', 'cuerpo', 'cielo'].reduce(function (p, n) { return p.then(function () { return trozo(n); }); }, Promise.resolve()).catch(function () { setTimeout(pedirTrozos, 20000); }); }
  function quitar() {
    H.removeAttribute('data-modo'); H.removeAttribute('data-vista'); H.classList.remove('mo-movil', 'mo-hay-ficha'); S.modo = null; S.puesto = null;
    try { localStorage.removeItem(CLAVE); localStorage.removeItem('tenerife.modos'); } catch (e) {}
    location.hash = ''; location.reload();
  }
  function iniciar() {
    var m = leer() || H.getAttribute('data-modo') || 'aventura';
    /* a quien llega nuevo se le guarda desde el principio el que ve. Si no tocaba los botones de la bienvenida, la vez
       siguiente entraba como quien ya usaba la app: en otro estilo y con la propuesta de elegir (nota 155) */
    if (!leer() && !window.MODOS_PROPONER) guardar(m);
    ['mo-inicio', 'mo-mas', 'mo-favoritos'].forEach(function (id) { var c = h('main', { id: id, cls: 'mo-capa' }); D.body.appendChild(c); });
    S.puesto = m; ancho(); vestir(m); ir('inicio');
    textosBarra(); botonAncho(); escucharBarra(); pintarMapa(); montarFicha(); pintarBienvenida(); vigilarMapa(); registrarAtras(); vigilarVisita();
    /* la isla entera en el tamaño nuevo del mapa; pero quien entra por un enlace ya puede tener su lugar abierto (en un movil
       lento, el globo sale antes de que llegue este fichero) */
    try { map.invalidateSize({ pan: false }); if (!porEnlace() && !globoAbierto()) map.fitBounds(islaBounds, { padding: [8, 8] }); } catch (e) {}
    S.listo = true;
    if (window.requestIdleCallback) requestIdleCallback(pedirTrozos, { timeout: 1500 }); else setTimeout(pedirTrozos, 600);
    if (anchoMovil.addEventListener) anchoMovil.addEventListener('change', ancho);
    window.addEventListener('resize', encajarTodo); window.addEventListener('tg-lectura', encajarTodo);
    window.addEventListener('favorites:changed', function () { if (S.vista === 'favoritos') pintarFavoritos(); });
    /* lo de hoy cambia solo: los avisos llegan un poco despues de arrancar, y el Sol y los precios, con las horas */
    [1800, 3500, 7000].forEach(function (x) { setTimeout(refrescarHoy, x); }); setInterval(function () { if (!D.hidden && S.vista === 'inicio') refrescarHoy(); }, 5 * 60000);
    var w = $('v19-welcome'); if (w) new MutationObserver(function () {
      if (bienvenidaAbierta()) return;
      moverJero(true); ordenar();
      /* quien entra por un enlace a un lugar o a una linea de guagua va a lo suyo, no al Inicio */
      if (!S.dentro) { S.dentro = true; if (S.modo && movil() && S.vista === 'inicio' && (H.classList.contains('mo-hay-ficha') || porEnlace())) ir('mapa');
        else if (window.MODOS_PROPONER && !leer()) setTimeout(function () { if (!leer() && !hayPanel()) elegir(true); }, 450); }
    }).observe(w, { attributes: true, attributeFilter: ['class', 'style'] });
    try { D.fonts.ready.then(encajarTodo); D.fonts.addEventListener('loadingdone', encajarTodo); } catch (e) {}
    /* un panel de siempre abierto: el SOS se queda arriba a la derecha, en su sitio de todas las pantallas */
    var mirar = function () { H.classList.toggle('mo-hay-panel', PANELES_LLENOS.some(function (id) { var p = $(id); return !!p && (p.classList.contains('open') || /block|flex/.test(p.style.display)); })); }, mp = new MutationObserver(mirar);
    PANELES_LLENOS.forEach(function (id) { var p = $(id); if (p) mp.observe(p, { attributes: true, attributeFilter: ['class', 'style'] }); }); mirar();
    /* las fichas que abrian el globo y la ficha a la vez: aqui, la tarjeta */
    var irA = window.goToPlace; if (typeof irA === 'function') window.goToPlace = function (id) { if (S.modo && movil()) abrirLugar(id); else return irA.apply(this, arguments); };
    try { TG_IDIOMA.registrar('los tres modos', textos); } catch (e) {}
  }

  window.TG_MODOS = {
    version: VERSION, clave: CLAVE, modos: ORDEN.slice(), filas: MODOS_UI,
    /* lo que usan los otros trozos (modulos/modos-dia.js, modos-hoy.js, modos-sos.js, modos-viaje.js y modos-cuenta.js) */
    util: { S: S, ICO: ICO, ABRE: ABRE, UI: MODOS_UI, LOCALE: MODOS_LOCALE, FOTOS: FOTOS, DIR: DIR, h: h, bt: bt, ic: ic, T: T, idioma: idioma, movil: movil, quieto: quieto, lugar: lugar, abrirLugar: abrirLugar, ir: ir, abre: abre,
      aviso: aviso, sinAviso: sinAviso, pildoras: pildoras, encajar: encajar, creditos: creditos, cerrarPaneles: cerrarPaneles, pintarBarra: pintarBarra, ordenar: ordenar, hora: hora, oir: function (f) { oyentes.push(f); } },
    modo: function () { return S.modo; }, puesto: function () { return S.puesto; }, vista: function () { return S.vista; },
    aplicar: aplicar, elegir: elegir, ir: ir, abrirLugar: abrirLugar, quitar: quitar, sol: sol,
    /* para tools/probar_modos.js */
    estado: function () { return { modo: S.modo, puesto: S.puesto, guardado: leer(), vista: S.vista, ficha: S.ficha && S.ficha.cerrada === Infinity ? S.ficha.id : null, eligiendo: !!S.elegir, panel: hayPanel() }; }
  };
  /* este fichero llega con «defer»: el mapa y los paneles se crean justo despues, en DOMContentLoaded */
  (function esperar() {
    var ya = false;
    try { ya = !!(map && map.getContainer && places.length && islaBounds && $('v19-nav-home')); } catch (e) {}
    if (ya && D.readyState !== 'loading') iniciar(); else setTimeout(esperar, 40);
  })();
})();
