/* modulos/modos-viaje.js — LOS TRES MODOS, QUINTO TROZO: el pase y «Mi viaje» (nota 163, 26 de diciembre de 2026). Las secciones 16,
   17 y 18 del diseño V9 de Jerome, y su vista 05.6 («Mis visitas»).

   QUE ES. Paginas en el panel y con la pila de modulos/modos-hoy.js: «atras» vuelve a donde se estaba.
     El pase        pase · como (como funciona) · rutas (las ocho) · ruta (una, con sus paradas) · marcha (la ruta en marcha)
     El tesoro      tesoro · pista · pistano (no se ha podido comprobar) · hallada
     El horizonte   mirar (elegir mirador) · mirador (el paisaje dibujado, con los nombres de lo que se ve)
     Mi viaje       viaje · avatar · paises · oro · isla · logros · pasaporte · visitas

   QUIEN HACE EL TRABAJO. Los modulos de siempre: las rutas, la voz y el tesoro son de modulos/pase.js (TG_PASE.motor); el pasaporte,
   los avatares y los logros, de modulos/perfil.js (TG_PERFIL.modos) y de index.html (AppLogros, AppFavorites); lo que se ve desde
   cada mirador, de modulos/horizonte.js (TG_HORIZONTE.motor). Aqui no se guarda nada aparte ni se calcula dos veces: solo se
   enseña de otra manera. Los paneles de siempre siguen en pantallas grandes, con el movil tumbado y sin modo.

   LA RUTA EN MARCHA no se para al mirar otra pagina: queda una barra encima de la de abajo, con lo que suena y la vuelta. Al girar
   el movil pasa al panel de siempre, y al ponerlo derecho vuelve, sin cortar la voz ni la ubicacion. Se acaba con «Terminar», o se
   deja a medias tres dias. */
(function () {
  'use strict';
  var M = window.TG_MODOS, U = M && M.util, G = M && M.dia && M.dia.piezas, Z = M && M.hoy && M.hoy.piezas;
  if (!U || !G || !G.dicho || !Z || !Z.GIRAN || M.viaje) return;   // con los otros trozos de antes, los paneles de siempre
  var D = document, H = D.documentElement, h = U.h, bt = U.bt, ic = U.ic, T = U.T, S = U.S, ICO = U.ICO, PINTA = Z.PINTA, abrir = M.hoy.abrir, ver = M.hoy.ver, volver = M.hoy.volver, repintar = M.hoy.repintar, pintar = Z.pintar;
  var intro = G.intro, ops = G.ops, chips = G.chips, pie = G.pie, nota = G.nota, hoja = G.hoja, cerrarHoja = G.cerrarHoja, guion = G.guion, X = G.X, SVG = G.SVG, corto = G.corto, fila = Z.fila, lista = Z.lista, estado = Z.estado, h2 = Z.h2, ayuda = Z.ayuda, activo = Z.activo;
  var MODOS_VIAJE_UI = {
    "mvViaje": {"es": "Viaje", "en": "Trip", "fr": "Voyage", "de": "Reise", "it": "Viaggio", "nl": "Reis", "zh": "旅程", "zht": "旅程", "bg": "Пътуване", "pl": "Podróż", "ro": "Călătorie"},
    "mvPaseX": {"es": "Rutas con audio, una búsqueda a pie y el nombre de lo que tiene delante. Gratis por ahora.", "en": "Audio routes, a treasure hunt on foot and the names of what’s in front of you. Free for now.", "fr": "Des itinéraires audio, une chasse au trésor à pied et le nom de ce que vous avez devant vous. Gratuit pour l’instant.", "de": "Routen mit Audio, eine Schatzsuche zu Fuß und die Namen dessen, was vor Ihnen liegt. Vorerst kostenlos.", "it": "Itinerari con audio, una caccia al tesoro a piedi e il nome di ciò che ha davanti. Gratis per ora.", "nl": "Routes met audio, een schattenjacht te voet en de namen van wat u voor u ziet. Voorlopig gratis.", "zh": "语音路线、步行寻宝，还能认出眼前的风景。目前免费。", "zht": "語音路線、步行尋寶，還能認出眼前的風景。目前免費。", "bg": "Маршрути с аудио, търсене на съкровище пеша и имената на това, което е пред вас. Засега безплатно.", "pl": "Trasy z audio, poszukiwanie skarbu pieszo i nazwy tego, co widać. Na razie bezpłatnie.", "ro": "Trasee cu audio, o vânătoare de comori pe jos și numele a ceea ce aveți în față. Gratuit deocamdată."},
    "mvRutasC": {"es": "Rutas", "en": "Routes", "fr": "Itinéraires", "de": "Routen", "it": "Itinerari", "nl": "Routes", "zh": "路线", "zht": "路線", "bg": "Маршрути", "pl": "Trasy", "ro": "Trasee"},
    "mvHorizonte": {"es": "Horizonte", "en": "Horizon", "fr": "Horizon", "de": "Horizont", "it": "Orizzonte", "nl": "Horizon", "zh": "地平线", "zht": "地平線", "bg": "Хоризонт", "pl": "Horyzont", "ro": "Orizont"},
    "mvRutas": {"es": "Rutas narradas", "en": "Audio routes", "fr": "Itinéraires audio", "de": "Audiorouten", "it": "Itinerari narrati", "nl": "Audioroutes", "zh": "语音路线", "zht": "語音路線", "bg": "Маршрути с разказ", "pl": "Trasy z narracją", "ro": "Trasee povestite"},
    "mvRutasS": {"es": "Ocho recorridos en coche", "en": "Eight drives", "fr": "Huit parcours en voiture", "de": "Acht Touren mit dem Auto", "it": "Otto percorsi in auto", "nl": "Acht ritten met de auto", "zh": "八条自驾路线", "zht": "八條自駕路線", "bg": "Осем обиколки с кола", "pl": "Osiem przejazdów samochodem", "ro": "Opt trasee cu mașina"},
    "mvTesoro": {"es": "Tesoro de Garachico", "en": "Garachico treasure", "fr": "Trésor de Garachico", "de": "Schatz von Garachico", "it": "Tesoro di Garachico", "nl": "Schat van Garachico", "zh": "加拉奇科寻宝", "zht": "加拉奇科尋寶", "bg": "Съкровището на Гарачико", "pl": "Skarb Garachico", "ro": "Comoara din Garachico"},
    "mvTesoroS": {"es": "Tres pistas a pie", "en": "Three clues on foot", "fr": "Trois indices à pied", "de": "Drei Hinweise zu Fuß", "it": "Tre indizi a piedi", "nl": "Drie aanwijzingen te voet", "zh": "三条步行线索", "zht": "三條步行線索", "bg": "Три следи пеша", "pl": "Trzy wskazówki pieszo", "ro": "Trei indicii pe jos"},
    "mvVan": {"es": "Van {i} de {m}", "en": "{i} of {m} done", "fr": "{i} sur {m}", "de": "{i} von {m}", "it": "{i} su {m}", "nl": "{i} van {m}", "zh": "已完成 {i}/{m}", "zht": "已完成 {i}/{m}", "bg": "{i} от {m}", "pl": "{i} z {m}", "ro": "{i} din {m}"},
    "mvQueVeo": {"es": "¿Qué estoy viendo?", "en": "What am I looking at?", "fr": "Qu’est-ce que je vois ?", "de": "Was sehe ich da?", "it": "Che cosa sto guardando?", "nl": "Wat zie ik daar?", "zh": "我看到的是什么？", "zht": "我看到的是什麼？", "bg": "Какво виждам?", "pl": "Na co patrzę?", "ro": "Ce văd?"},
    "mvQueVeoS": {"es": "Cimas, pueblos e islas", "en": "Peaks, towns and islands", "fr": "Sommets, villages et îles", "de": "Gipfel, Orte und Inseln", "it": "Cime, paesi e isole", "nl": "Toppen, dorpen en eilanden", "zh": "山峰、村镇和岛屿", "zht": "山峰、村鎮和島嶼", "bg": "Върхове, селища и острови", "pl": "Szczyty, miejscowości i wyspy", "ro": "Vârfuri, localități și insule"},
    "mvComoPase": {"es": "Cómo funciona", "en": "How it works", "fr": "Comment ça marche", "de": "So funktioniert’s", "it": "Come funziona", "nl": "Zo werkt het", "zh": "使用说明", "zht": "使用說明", "bg": "Как работи", "pl": "Jak to działa", "ro": "Cum funcționează"},
    "mvComoMapa": {"es": "En el mapa, la línea roja es la carretera y cada número, una parada: verde, ya contada; gris, saltada; roja, la próxima. El punto azul es usted.", "en": "On the map, the red line is the road and each number is a stop: green, already told; grey, skipped; red, the next one. The blue dot is you.", "fr": "Sur la carte, la ligne rouge est la route et chaque numéro un arrêt : vert, déjà raconté ; gris, passé ; rouge, le prochain. Le point bleu, c’est vous.", "de": "Auf der Karte ist die rote Linie die Straße und jede Zahl ein Halt: grün, schon erzählt; grau, übersprungen; rot, der nächste. Der blaue Punkt sind Sie.", "it": "Sulla mappa, la linea rossa è la strada e ogni numero una tappa: verde, già raccontata; grigia, saltata; rossa, la prossima. Il punto blu è Lei.", "nl": "Op de kaart is de rode lijn de weg en elk nummer een stop: groen, al verteld; grijs, overgeslagen; rood, de volgende. De blauwe stip bent u.", "zh": "地图上，红线是公路，每个数字是一站：绿色为已讲解，灰色为已跳过，红色为下一站。蓝点是您的位置。", "zht": "地圖上，紅線是公路，每個數字是一站：綠色為已講解，灰色為已跳過，紅色為下一站。藍點是您的位置。", "bg": "На картата червената линия е пътят, а всяко число е спирка: зелена – вече разказана, сива – пропусната, червена – следващата. Синята точка сте вие.", "pl": "Na mapie czerwona linia to droga, a każdy numer to przystanek: zielony – już opowiedziany, szary – pominięty, czerwony – następny. Niebieska kropka pokazuje bieżące położenie.", "ro": "Pe hartă, linia roșie este drumul, iar fiecare număr, o oprire: verde, deja povestită; gri, omisă; roșie, următoarea. Punctul albastru sunteți dvs."},
    "mvGratis": {"es": "Las tres cosas son gratis por ahora.", "en": "All three are free for now.", "fr": "Les trois sont gratuits pour l’instant.", "de": "Alle drei sind vorerst kostenlos.", "it": "Tutte e tre le cose sono gratis per ora.", "nl": "Alle drie zijn voorlopig gratis.", "zh": "这三项目前都免费。", "zht": "這三項目前都免費。", "bg": "И трите неща засега са безплатни.", "pl": "Wszystkie trzy są na razie bezpłatne.", "ro": "Toate trei sunt gratuite deocamdată."},
    "mvRutasX": {"es": "Elija una ruta y mire sus paradas antes de salir. Al llegar a cada una, el móvil se la cuenta.", "en": "Choose a route and look at its stops before you set off. When you reach each one, your phone tells you about it.", "fr": "Choisissez un itinéraire et regardez ses arrêts avant de partir. À chaque arrivée, le téléphone vous le raconte.", "de": "Wählen Sie eine Route und sehen Sie sich die Halte vor der Abfahrt an. Bei der Ankunft erzählt das Handy etwas dazu.", "it": "Scelga un itinerario e guardi le tappe prima di partire. All’arrivo, il telefono gliele racconta.", "nl": "Kies een route en bekijk de stops voor u vertrekt. Bij elke stop vertelt uw telefoon erover.", "zh": "选一条路线，出发前先看看各站。每到一站，手机会为您讲解。", "zht": "選一條路線，出發前先看看各站。每到一站，手機會為您講解。", "bg": "Изберете маршрут и вижте спирките, преди да тръгнете. На всяка от тях телефонът ви разказва за нея.", "pl": "Przed wyjazdem warto wybrać trasę i obejrzeć przystanki. Po dotarciu na miejsce telefon o nich opowiada.", "ro": "Alegeți un traseu și vedeți opririle înainte de plecare. Când ajungeți la fiecare, telefonul v-o povestește."},
    "mvNParadas": {"es": "{n} parada|{n} paradas", "en": "{n} stop|{n} stops", "fr": "{n} arrêt|{n} arrêts", "de": "{n} Halt|{n} Halte", "it": "{n} tappa|{n} tappe", "nl": "{n} stop|{n} stops", "zh": "{n} 站", "zht": "{n} 站", "bg": "{n} спирка|{n} спирки", "pl": "{n} przystanek|{n} przystanki|{n} przystanków", "ro": "{n} oprire|{n} opriri|{n} de opriri"},
    "mvEnTodaIsla": {"es": "Hoy, en todas las rutas", "en": "Today, on every route", "fr": "Aujourd’hui, sur tous les itinéraires", "de": "Heute, auf allen Routen", "it": "Oggi, su tutti gli itinerari", "nl": "Vandaag, op alle routes", "zh": "今天，所有路线", "zht": "今天，所有路線", "bg": "Днес, по всички маршрути", "pl": "Dziś, na wszystkich trasach", "ro": "Azi, pe toate traseele"},
    "mvEnTodaRuta": {"es": "Hoy, en toda la ruta", "en": "Today, along the whole route", "fr": "Aujourd’hui, sur tout l’itinéraire", "de": "Heute, auf der ganzen Route", "it": "Oggi, su tutto l’itinerario", "nl": "Vandaag, op de hele route", "zh": "今天，整条路线", "zht": "今天，整條路線", "bg": "Днес, по целия маршрут", "pl": "Dziś, na całej trasie", "ro": "Azi, pe tot traseul"},
    "mvSoloCoche": {"es": "El tiempo es solo de coche, sin contar las paradas.", "en": "The time is driving only, not counting the stops.", "fr": "Le temps est celui de la route, sans compter les arrêts.", "de": "Die Zeit ist reine Fahrzeit, ohne die Halte.", "it": "Il tempo è solo di guida, senza contare le tappe.", "nl": "De tijd is alleen rijden, zonder de stops.", "zh": "时间只算开车，不含停留。", "zht": "時間只算開車，不含停留。", "bg": "Времето е само за шофиране, без спирките.", "pl": "Czas obejmuje samą jazdę, bez przystanków.", "ro": "Timpul este doar de condus, fără opriri."},
    "mvVerOcho": {"es": "Ver las ocho en el mapa", "en": "See all eight on the map", "fr": "Voir les huit sur la carte", "de": "Alle acht auf der Karte", "it": "Vederli tutti sulla mappa", "nl": "Alle acht op de kaart", "zh": "在地图上查看全部八条", "zht": "在地圖上查看全部八條", "bg": "Вижте осемте на картата", "pl": "Pokaż wszystkie na mapie", "ro": "Vedeți-le pe toate pe hartă"},
    "mvOcho": {"es": "Las ocho rutas", "en": "The eight routes", "fr": "Les huit itinéraires", "de": "Die acht Routen", "it": "Gli otto itinerari", "nl": "De acht routes", "zh": "八条路线", "zht": "八條路線", "bg": "Осемте маршрута", "pl": "Osiem tras", "ro": "Cele opt trasee"},
    "mvToqueRuta": {"es": "Toque una para verla", "en": "Tap one to see it", "fr": "Touchez-en un pour le voir", "de": "Tippen Sie auf eine Route", "it": "Ne tocchi uno per vederlo", "nl": "Tik er een aan", "zh": "点一条查看", "zht": "點一條查看", "bg": "Докоснете един, за да го видите", "pl": "Wystarczy dotknąć trasy", "ro": "Atingeți unul ca să îl vedeți"},
    "mvRutaNarrada": {"es": "Ruta narrada", "en": "Audio route", "fr": "Itinéraire audio", "de": "Audioroute", "it": "Itinerario narrato", "nl": "Audioroute", "zh": "语音路线", "zht": "語音路線", "bg": "Маршрут с разказ", "pl": "Trasa z narracją", "ro": "Traseu povestit"},
    "mvEnMarcha": {"es": "Ruta en marcha", "en": "Route in progress", "fr": "Itinéraire en cours", "de": "Route läuft", "it": "Itinerario in corso", "nl": "Route bezig", "zh": "路线进行中", "zht": "路線進行中", "bg": "Маршрутът е в ход", "pl": "Trasa w toku", "ro": "Traseu în desfășurare"},
    "mvOlvidada": {"es": "La ruta a medias se ha borrado.", "en": "The unfinished route has been cleared.", "fr": "L’itinéraire en cours a été effacé.", "de": "Die angefangene Route wurde gelöscht.", "it": "L’itinerario a metà è stato cancellato.", "nl": "De onvoltooide route is gewist.", "zh": "未完成的路线已清除。", "zht": "未完成的路線已清除。", "bg": "Недовършеният маршрут е изтрит.", "pl": "Niedokończona trasa została usunięta.", "ro": "Traseul neterminat a fost șters."},
    "mvDeNoche": {"es": "Ahora es de noche: desde los miradores no se ve el paisaje. Amanece a las {h}.", "en": "It is dark now: there is no view from the viewpoints. Sunrise is at {h}.", "fr": "Il fait nuit : on ne voit pas le paysage depuis les belvédères. Le soleil se lève à {h}.", "de": "Jetzt ist es dunkel: Von den Aussichtspunkten sieht man nichts. Sonnenaufgang um {h}.", "it": "Adesso è notte: dai belvedere non si vede il paesaggio. Il sole sorge alle {h}.", "nl": "Het is nu donker: vanaf de uitkijkpunten is er geen uitzicht. De zon komt op om {h}.", "zh": "现在是夜里，在观景台看不到风景。日出时间 {h}。", "zht": "現在是夜裡，在觀景台看不到風景。日出時間 {h}。", "bg": "Сега е нощ: от панорамните места не се вижда пейзажът. Слънцето изгрява в {h}.", "pl": "Teraz jest ciemno: z punktów widokowych nic nie widać. Wschód słońca o {h}.", "ro": "Acum este noapte: de la punctele de belvedere nu se vede peisajul. Soarele răsare la {h}."},
    "mvTarde": {"es": "Si sale ahora y para un cuarto de hora en cada sitio, acabará a las {h}, ya de noche: el sol se pone a las {p}.", "en": "If you leave now and stop for a quarter of an hour at each place, you will finish at {h}, after dark: sunset is at {p}.", "fr": "En partant maintenant, avec un quart d’heure à chaque arrêt, vous finirez à {h}, de nuit : le soleil se couche à {p}.", "de": "Wenn Sie jetzt losfahren und überall eine Viertelstunde bleiben, sind Sie um {h} fertig, also im Dunkeln: Sonnenuntergang um {p}.", "it": "Partendo adesso e fermandosi un quarto d’ora a ogni tappa, finirà alle {h}, già di notte: il sole tramonta alle {p}.", "nl": "Als u nu vertrekt en overal een kwartier stopt, bent u om {h} klaar, in het donker: de zon gaat onder om {p}.", "zh": "现在出发、每站停一刻钟，将在 {h} 结束，那时天已经黑了：日落时间 {p}。", "zht": "現在出發、每站停一刻鐘，將在 {h} 結束，那時天已經黑了：日落時間 {p}。", "bg": "Ако тръгнете сега и спирате по четвърт час, ще свършите в {h}, вече по тъмно: слънцето залязва в {p}.", "pl": "Przy wyjeździe teraz i kwadransie na każdy przystanek koniec wypada o {h}, już po zmroku: zachód słońca o {p}.", "ro": "Dacă plecați acum și stați câte un sfert de oră la fiecare oprire, terminați la {h}, pe întuneric: soarele apune la {p}."},
    "mvATiempo": {"es": "Si sale ahora y para un cuarto de hora en cada sitio, acabará a las {h}. El sol se pone a las {p}.", "en": "If you leave now and stop for a quarter of an hour at each place, you will finish at {h}. Sunset is at {p}.", "fr": "En partant maintenant, avec un quart d’heure à chaque arrêt, vous finirez à {h}. Le soleil se couche à {p}.", "de": "Wenn Sie jetzt losfahren und überall eine Viertelstunde bleiben, sind Sie um {h} fertig. Sonnenuntergang um {p}.", "it": "Partendo adesso e fermandosi un quarto d’ora a ogni tappa, finirà alle {h}. Il sole tramonta alle {p}.", "nl": "Als u nu vertrekt en overal een kwartier stopt, bent u om {h} klaar. De zon gaat onder om {p}.", "zh": "现在出发、每站停一刻钟，将在 {h} 结束。日落时间 {p}。", "zht": "現在出發、每站停一刻鐘，將在 {h} 結束。日落時間 {p}。", "bg": "Ако тръгнете сега и спирате по четвърт час, ще свършите в {h}. Слънцето залязва в {p}.", "pl": "Przy wyjeździe teraz i kwadransie na każdy przystanek koniec wypada o {h}. Zachód słońca o {p}.", "ro": "Dacă plecați acum și stați câte un sfert de oră la fiecare oprire, terminați la {h}. Soarele apune la {p}."},
    "mvParadas": {"es": "parada|paradas", "en": "stop|stops", "fr": "arrêt|arrêts", "de": "Halt|Halte", "it": "tappa|tappe", "nl": "stop|stops", "zh": "站", "zht": "站", "bg": "спирка|спирки", "pl": "przystanek|przystanki|przystanków", "ro": "oprire|opriri|de opriri"},
    "mvDeCarretera": {"es": "de carretera", "en": "by road", "fr": "de route", "de": "Strecke", "it": "di strada", "nl": "over de weg", "zh": "公路里程", "zht": "公路里程", "bg": "по пътя", "pl": "drogą", "ro": "pe șosea"},
    "mvDeCoche": {"es": "de coche", "en": "driving", "fr": "en voiture", "de": "Fahrzeit", "it": "di guida", "nl": "rijden", "zh": "驾车时间", "zht": "駕車時間", "bg": "с кола", "pl": "jazdy", "ro": "cu mașina"},
    "mvSentido": {"es": "Orden y sentido", "en": "Order and direction", "fr": "Ordre et sens", "de": "Reihenfolge und Richtung", "it": "Ordine e direzione", "nl": "Volgorde en richting", "zh": "顺序与方向", "zht": "順序與方向", "bg": "Ред и посока", "pl": "Kolejność i kierunek", "ro": "Ordinea și sensul"},
    "mvEmpiezaEn": {"es": "Empieza en {p}", "en": "Starts at {p}", "fr": "Départ : {p}", "de": "Start: {p}", "it": "Inizia da {p}", "nl": "Begint in {p}", "zh": "起点：{p}", "zht": "起點：{p}", "bg": "Начало: {p}", "pl": "Początek: {p}", "ro": "Începe de la {p}"},
    "mvVoz": {"es": "Voz de la ruta", "en": "Route voice", "fr": "Voix de l’itinéraire", "de": "Stimme der Route", "it": "Voce dell’itinerario", "nl": "Stem van de route", "zh": "路线语音", "zht": "路線語音", "bg": "Гласът на маршрута", "pl": "Głos na trasie", "ro": "Vocea traseului"},
    "mvProbar": {"es": "{l} · Probar", "en": "{l} · Try it", "fr": "{l} · Essayer", "de": "{l} · Testen", "it": "{l} · Provare", "nl": "{l} · Uitproberen", "zh": "{l} · 试听", "zht": "{l} · 試聽", "bg": "{l} · Проба", "pl": "{l} · Test", "ro": "{l} · Probă"},
    "mvSinVozC": {"es": "Sin voz para este idioma", "en": "No voice for this language", "fr": "Pas de voix pour cette langue", "de": "Keine Stimme für diese Sprache", "it": "Nessuna voce per questa lingua", "nl": "Geen stem voor deze taal", "zh": "没有该语言的语音", "zht": "沒有該語言的語音", "bg": "Няма глас за този език", "pl": "Brak głosu dla tego języka", "ro": "Nicio voce pentru această limbă"},
    "mvPrueba": {"es": "Así sonará la guía al llegar a cada parada.", "en": "This is how the guide will sound at each stop.", "fr": "Voici comment le guide parlera à chaque arrêt.", "de": "So klingt die Erzählung an jedem Halt.", "it": "Così suonerà la guida a ogni tappa.", "nl": "Zo klinkt de gids bij elke stop.", "zh": "到达每一站时，讲解听起来就是这样。", "zht": "到達每一站時，講解聽起來就是這樣。", "bg": "Така ще звучи разказът на всяка спирка.", "pl": "Tak będzie brzmiał przewodnik na każdym przystanku.", "ro": "Așa va suna ghidul la fiecare oprire."},
    "mvAntes": {"es": "Antes de salir", "en": "Before you set off", "fr": "Avant de partir", "de": "Vor der Abfahrt", "it": "Prima di partire", "nl": "Voor vertrek", "zh": "出发前", "zht": "出發前", "bg": "Преди тръгване", "pl": "Przed wyjazdem", "ro": "Înainte de plecare"},
    "mvAntesS": {"es": "Estado de las carreteras", "en": "Road conditions", "fr": "État des routes", "de": "Zustand der Straßen", "it": "Stato delle strade", "nl": "Toestand van de wegen", "zh": "路况", "zht": "路況", "bg": "Състояние на пътищата", "pl": "Stan dróg", "ro": "Starea drumurilor"},
    "mvLasParadas": {"es": "Las paradas", "en": "The stops", "fr": "Les arrêts", "de": "Die Halte", "it": "Le tappe", "nl": "De stops", "zh": "各站介绍", "zht": "各站介紹", "bg": "Спирките", "pl": "Przystanki", "ro": "Opririle"},
    "mvLlegar": {"es": "Cómo llegar", "en": "Directions", "fr": "S’y rendre", "de": "Anfahrt", "it": "Come arrivare", "nl": "Route ernaartoe", "zh": "如何前往", "zht": "如何前往", "bg": "Как да стигнете", "pl": "Dojazd", "ro": "Cum ajungeți"},
    "mvAMiDia": {"es": "Pasarla a Mi día", "en": "Add to My day", "fr": "Ajouter à Ma journée", "de": "Zu „Mein Tag“", "it": "In La mia giornata", "nl": "Naar Mijn dag", "zh": "加入我的一天", "zht": "加入我的一天", "bg": "Към „Моят ден“", "pl": "Do planu „Mój dzień”", "ro": "În „Ziua mea”"},
    "mvAMiDiaS": {"es": "Las paradas, en su orden", "en": "The stops, in order", "fr": "Les arrêts, dans l’ordre", "de": "Die Halte der Reihe nach", "it": "Le tappe, in ordine", "nl": "De stops, op volgorde", "zh": "按顺序加入各站", "zht": "按順序加入各站", "bg": "Спирките по реда им", "pl": "Przystanki po kolei", "ro": "Opririle, în ordine"},
    "mvFavS": {"es": "Las paradas de esta ruta", "en": "The stops on this route", "fr": "Les arrêts de cet itinéraire", "de": "Die Halte dieser Route", "it": "Le tappe di questo itinerario", "nl": "De stops van deze route", "zh": "这条路线的各站", "zht": "這條路線的各站", "bg": "Спирките от този маршрут", "pl": "Przystanki tej trasy", "ro": "Opririle acestui traseu"},
    "mvVolverRuta": {"es": "Volver a la ruta", "en": "Back to the route", "fr": "Revenir à l’itinéraire", "de": "Zurück zur Route", "it": "Tornare all’itinerario", "nl": "Terug naar de route", "zh": "返回路线", "zht": "返回路線", "bg": "Обратно към маршрута", "pl": "Powrót do trasy", "ro": "Înapoi la traseu"},
    "mvOtraEnMarcha": {"es": "Ya hay una ruta en marcha", "en": "A route is already in progress", "fr": "Un itinéraire est déjà en cours", "de": "Es läuft bereits eine Route", "it": "C’è già un itinerario in corso", "nl": "Er is al een route bezig", "zh": "已有路线正在进行", "zht": "已有路線正在進行", "bg": "Вече има маршрут в ход", "pl": "Inna trasa jest już w toku", "ro": "Există deja un traseu în desfășurare"},
    "mvOtraEnMarchaX": {"es": "Si empieza esta, se para «{r}».", "en": "If you start this one, “{r}” will stop.", "fr": "Si vous commencez celui-ci, « {r} » s’arrête.", "de": "Wenn Sie diese starten, endet „{r}“.", "it": "Se inizia questo, «{r}» si ferma.", "nl": "Als u deze start, stopt ‘{r}’.", "zh": "开始这条路线后，“{r}”将停止。", "zht": "開始這條路線後，「{r}」將停止。", "bg": "Ако започнете този, „{r}“ спира.", "pl": "Rozpoczęcie tej trasy zatrzyma „{r}”.", "ro": "Dacă îl începeți pe acesta, „{r}” se oprește."},
    "mvAudio": {"es": "Audio en ruta", "en": "Audio on the road", "fr": "Audio en route", "de": "Audio unterwegs", "it": "Audio in viaggio", "nl": "Audio onderweg", "zh": "途中讲解", "zht": "途中講解", "bg": "Аудио по пътя", "pl": "Audio w trasie", "ro": "Audio pe drum"},
    "mvAudioX": {"es": "Cada parada se cuenta al llegar. Quien le acompaña puede elegir otra.", "en": "Each stop is told as you arrive. Your passenger can pick another one.", "fr": "Chaque arrêt est raconté à l’arrivée. Votre passager peut en choisir un autre.", "de": "Jeder Halt wird bei der Ankunft erzählt. Ihre Begleitung kann einen anderen wählen.", "it": "Ogni tappa si racconta all’arrivo. Chi La accompagna può sceglierne un’altra.", "nl": "Elke stop wordt bij aankomst verteld. Uw passagier kan een andere kiezen.", "zh": "每到一站就开始讲解。同行的人可以选择其他站。", "zht": "每到一站就開始講解。同行的人可以選擇其他站。", "bg": "Всяка спирка се разказва при пристигане. Спътникът ви може да избере друга.", "pl": "Opowieść zaczyna się po dotarciu na przystanek. Pasażer może wybrać inny.", "ro": "Fiecare oprire este povestită la sosire. Cine vă însoțește poate alege alta."},
    "mvEnPausa": {"es": "Voz en pausa", "en": "Voice paused", "fr": "Voix en pause", "de": "Stimme angehalten", "it": "Voce in pausa", "nl": "Stem gepauzeerd", "zh": "语音已暂停", "zht": "語音已暫停", "bg": "Гласът е на пауза", "pl": "Głos wstrzymany", "ro": "Voce pe pauză"},
    "mvAcabada": {"es": "Ruta terminada", "en": "Route finished", "fr": "Itinéraire terminé", "de": "Route beendet", "it": "Itinerario terminato", "nl": "Route afgelopen", "zh": "路线结束", "zht": "路線結束", "bg": "Маршрутът приключи", "pl": "Trasa zakończona", "ro": "Traseu încheiat"},
    "mvAcabadaX": {"es": "Se han contado {i} de {n} paradas. ¡Buen viaje!", "en": "{i} of {n} stops were told. Enjoy your trip!", "fr": "{i} arrêts racontés sur {n}. Bonne route !", "de": "{i} von {n} Halten wurden erzählt. Gute Reise!", "it": "Raccontate {i} tappe su {n}. Buon viaggio!", "nl": "Er zijn {i} van de {n} stops verteld. Goede reis!", "zh": "已讲解 {i}/{n} 站。旅途愉快！", "zht": "已講解 {i}/{n} 站。旅途愉快！", "bg": "Разказани са {i} от {n} спирки. Приятен път!", "pl": "Opowiedziane przystanki: {i} z {n}. Udanej podróży!", "ro": "Au fost povestite {i} din {n} opriri. Drum bun!"},
    "mvParadaN": {"es": "Parada {i} de {n}", "en": "Stop {i} of {n}", "fr": "Arrêt {i} sur {n}", "de": "Halt {i} von {n}", "it": "Tappa {i} di {n}", "nl": "Stop {i} van {n}", "zh": "第 {i} 站，共 {n} 站", "zht": "第 {i} 站，共 {n} 站", "bg": "Спирка {i} от {n}", "pl": "Przystanek {i} z {n}", "ro": "Oprirea {i} din {n}"},
    "mvPausar": {"es": "Pausar", "en": "Pause", "fr": "Mettre en pause", "de": "Anhalten", "it": "Mettere in pausa", "nl": "Pauzeren", "zh": "暂停", "zht": "暫停", "bg": "Пауза", "pl": "Wstrzymaj", "ro": "Pauză"},
    "mvSeguirAqui": {"es": "Seguir por aquí", "en": "Carry on from here", "fr": "Reprendre ici", "de": "Hier weitermachen", "it": "Riprendere da qui", "nl": "Hier verdergaan", "zh": "从这里继续", "zht": "從這裡繼續", "bg": "Продължете оттук", "pl": "Kontynuuj stąd", "ro": "Continuați de aici"},
    "mvOirOtra": {"es": "Escuchar otra vez", "en": "Listen again", "fr": "Réécouter", "de": "Noch einmal anhören", "it": "Riascoltare", "nl": "Nog eens luisteren", "zh": "再听一遍", "zht": "再聽一遍", "bg": "Чуйте отново", "pl": "Odtwórz ponownie", "ro": "Ascultați din nou"},
    "mvVozNo": {"es": "La voz está apagada: lo que se cuenta sale escrito.", "en": "The voice is off: the text is shown instead.", "fr": "La voix est coupée : le texte s’affiche.", "de": "Die Stimme ist aus: Der Text wird angezeigt.", "it": "La voce è spenta: compare il testo.", "nl": "De stem staat uit: de tekst verschijnt.", "zh": "语音已关闭：改为显示文字。", "zht": "語音已關閉：改為顯示文字。", "bg": "Гласът е изключен: показва се текстът.", "pl": "Głos jest wyłączony: wyświetla się tekst.", "ro": "Vocea este oprită: se afișează textul."},
    "mvCerrarFicha": {"es": "Cerrar el texto", "en": "Close the text", "fr": "Fermer le texte", "de": "Text schließen", "it": "Chiudere il testo", "nl": "Tekst sluiten", "zh": "收起文字", "zht": "收起文字", "bg": "Затворете текста", "pl": "Zamknij tekst", "ro": "Închideți textul"},
    "mvLeerFicha": {"es": "Leer la parada", "en": "Read about the stop", "fr": "Lire l’arrêt", "de": "Halt nachlesen", "it": "Leggere la tappa", "nl": "Over de stop lezen", "zh": "阅读本站介绍", "zht": "閱讀本站介紹", "bg": "Прочетете за спирката", "pl": "Przeczytaj o przystanku", "ro": "Citiți despre oprire"},
    "mvLuego": {"es": "Dejarla para luego", "en": "Leave it for later", "fr": "Garder pour plus tard", "de": "Für später aufheben", "it": "Lasciarlo per dopo", "nl": "Voor later bewaren", "zh": "留到以后", "zht": "留到以後", "bg": "Оставете за по-късно", "pl": "Zostaw na później", "ro": "Lăsați-l pe mai târziu"},
    "mvLuegoS": {"es": "Se guarda tres días", "en": "Kept for three days", "fr": "Conservé trois jours", "de": "Drei Tage gespeichert", "it": "Si conserva tre giorni", "nl": "Drie dagen bewaard", "zh": "保留三天", "zht": "保留三天", "bg": "Съхранява се три дни", "pl": "Zapis na trzy dni", "ro": "Se păstrează trei zile"},
    "mvGuardada": {"es": "La ruta queda a medias en este móvil.", "en": "The unfinished route is kept on this phone.", "fr": "L’itinéraire en cours reste sur ce téléphone.", "de": "Die angefangene Route bleibt auf diesem Handy.", "it": "L’itinerario a metà resta su questo telefono.", "nl": "De onvoltooide route blijft op deze telefoon.", "zh": "未完成的路线已保存在这部手机上。", "zht": "未完成的路線已儲存在這支手機上。", "bg": "Недовършеният маршрут остава на този телефон.", "pl": "Niedokończona trasa zostaje na tym telefonie.", "ro": "Traseul neterminat rămâne pe acest telefon."},
    "mvTerminar": {"es": "Terminar la ruta", "en": "Finish the route", "fr": "Terminer l’itinéraire", "de": "Route beenden", "it": "Terminare l’itinerario", "nl": "Route beëindigen", "zh": "结束路线", "zht": "結束路線", "bg": "Край на маршрута", "pl": "Zakończ trasę", "ro": "Încheiați traseul"},
    "mvTerminarS": {"es": "Apaga la voz y la ubicación", "en": "Stops the voice and location", "fr": "Arrête la voix et la localisation", "de": "Stoppt Stimme und Standort", "it": "Ferma la voce e la posizione", "nl": "Stopt de stem en de locatie", "zh": "停止语音和定位", "zht": "停止語音和定位", "bg": "Спира гласа и местоположението", "pl": "Wyłącza głos i lokalizację", "ro": "Oprește vocea și localizarea"},
    "mvTerminarT": {"es": "¿Terminar la ruta?", "en": "Finish the route?", "fr": "Terminer l’itinéraire ?", "de": "Route beenden?", "it": "Terminare l’itinerario?", "nl": "Route beëindigen?", "zh": "要结束路线吗？", "zht": "要結束路線嗎？", "bg": "Да приключи ли маршрутът?", "pl": "Zakończyć trasę?", "ro": "Încheiați traseul?"},
    "mvTerminarX": {"es": "Se borra lo que llevaba contado. Si la deja para luego, sigue donde iba.", "en": "What has been told so far is cleared. If you leave it for later, it picks up where it was.", "fr": "Ce qui a déjà été raconté est effacé. Si vous le gardez pour plus tard, il reprend là où il en était.", "de": "Was schon erzählt wurde, wird gelöscht. Heben Sie sie für später auf, geht es dort weiter.", "it": "Si cancella quanto già raccontato. Se lo lascia per dopo, riprende da dove era.", "nl": "Wat al verteld is, wordt gewist. Bewaart u hem voor later, dan gaat hij verder waar u was.", "zh": "已讲解的进度会被清除。若留到以后，则从原处继续。", "zht": "已講解的進度會被清除。若留到以後，則從原處繼續。", "bg": "Изтрива се разказаното досега. Ако го оставите за по-късно, продължава оттам, докъдето е стигнал.", "pl": "Dotychczasowy postęp zostanie usunięty. Zostawiona na później trasa ruszy od tego miejsca.", "ro": "Se șterge ce s-a povestit până acum. Dacă îl lăsați pe mai târziu, continuă de unde a rămas."},
    "mvElegirParada": {"es": "Elegir otra parada", "en": "Choose another stop", "fr": "Choisir un autre arrêt", "de": "Anderen Halt wählen", "it": "Scegliere un’altra tappa", "nl": "Een andere stop kiezen", "zh": "选择其他站", "zht": "選擇其他站", "bg": "Изберете друга спирка", "pl": "Wybór innego przystanku", "ro": "Alegeți altă oprire"},
    "mvContada": {"es": "Ya contada", "en": "Already told", "fr": "Déjà raconté", "de": "Schon erzählt", "it": "Già raccontata", "nl": "Al verteld", "zh": "已讲解", "zht": "已講解", "bg": "Вече разказана", "pl": "Już opowiedziany", "ro": "Deja povestită"},
    "mvSaltada": {"es": "Saltada", "en": "Skipped", "fr": "Passé", "de": "Übersprungen", "it": "Saltata", "nl": "Overgeslagen", "zh": "已跳过", "zht": "已跳過", "bg": "Пропусната", "pl": "Pominięty", "ro": "Omisă"},
    "mvVisitas": {"es": "Mis visitas", "en": "My visits", "fr": "Mes visites", "de": "Meine Besuche", "it": "Le mie visite", "nl": "Mijn bezoeken", "zh": "我的到访", "zht": "我的到訪", "bg": "Моите посещения", "pl": "Moje wizyty", "ro": "Vizitele mele"},
    "mvVisitasS": {"es": "Lo que ya conoce y lo que le falta", "en": "What you know and what is left", "fr": "Ce que vous connaissez et ce qu’il vous reste", "de": "Was Sie schon kennen und was noch fehlt", "it": "Ciò che conosce già e ciò che Le manca", "nl": "Wat u al kent en wat nog komt", "zh": "去过的和还没去的", "zht": "去過的和還沒去的", "bg": "Какво познавате и какво остава", "pl": "Co już znane i co jeszcze zostało", "ro": "Ce cunoașteți deja și ce v-a rămas"},
    "mvOtraRuta": {"es": "Otra ruta", "en": "Another route", "fr": "Un autre itinéraire", "de": "Eine andere Route", "it": "Un altro itinerario", "nl": "Een andere route", "zh": "另一条路线", "zht": "另一條路線", "bg": "Друг маршрут", "pl": "Inna trasa", "ro": "Alt traseu"},
    "mvNoHay": {"es": "No hay ninguna ruta en marcha.", "en": "No route is in progress.", "fr": "Aucun itinéraire en cours.", "de": "Es läuft keine Route.", "it": "Nessun itinerario in corso.", "nl": "Er is geen route bezig.", "zh": "没有正在进行的路线。", "zht": "沒有正在進行的路線。", "bg": "Няма маршрут в ход.", "pl": "Żadna trasa nie jest w toku.", "ro": "Niciun traseu în desfășurare."},
    "mvVerRutas": {"es": "Ver las rutas", "en": "See the routes", "fr": "Voir les itinéraires", "de": "Routen ansehen", "it": "Vedere gli itinerari", "nl": "De routes bekijken", "zh": "查看路线", "zht": "查看路線", "bg": "Вижте маршрутите", "pl": "Pokaż trasy", "ro": "Vedeți traseele"},
    "mvRetomar": {"es": "Retomar la ruta", "en": "Pick up the route", "fr": "Reprendre l’itinéraire", "de": "Route wieder aufnehmen", "it": "Riprendere l’itinerario", "nl": "De route oppakken", "zh": "继续之前的路线", "zht": "繼續之前的路線", "bg": "Подновяване на маршрута", "pl": "Powrót na trasę", "ro": "Reluarea traseului"},
    "mvUltima": {"es": "Iba por: {p}", "en": "You were at: {p}", "fr": "Vous en étiez à : {p}", "de": "Zuletzt: {p}", "it": "Ultima tappa: {p}", "nl": "U was bij: {p}", "zh": "上次到：{p}", "zht": "上次到：{p}", "bg": "Докъде стигнахте: {p}", "pl": "Ostatnio: {p}", "ro": "Ați rămas la: {p}"},
    "mvPrincipio": {"es": "Desde el principio", "en": "From the beginning", "fr": "Depuis le début", "de": "Von vorn", "it": "Dall’inizio", "nl": "Vanaf het begin", "zh": "从头开始", "zht": "從頭開始", "bg": "От началото", "pl": "Od początku", "ro": "De la început"},
    "mvPrincipioS": {"es": "Con todas las paradas", "en": "With every stop", "fr": "Avec tous les arrêts", "de": "Mit allen Halten", "it": "Con tutte le tappe", "nl": "Met alle stops", "zh": "包含所有站", "zht": "包含所有站", "bg": "С всички спирки", "pl": "Ze wszystkimi przystankami", "ro": "Cu toate opririle"},
    "mvSuena": {"es": "Sonando ahora", "en": "Playing now", "fr": "En cours de lecture", "de": "Wird gerade abgespielt", "it": "In riproduzione", "nl": "Speelt nu", "zh": "正在播放", "zht": "正在播放", "bg": "Звучи в момента", "pl": "Teraz odtwarzane", "ro": "Se redă acum"},
    "mvTesoroX": {"es": "Resuelva tres pistas por el casco de Garachico. Lo que encuentre se guarda en este móvil: puede seguir otro día.", "en": "Solve three clues around the old town of Garachico. What you find is saved on this phone: you can carry on another day.", "fr": "Résolvez trois indices dans le centre historique de Garachico. Ce que vous trouvez est enregistré sur ce téléphone : vous pouvez continuer un autre jour.", "de": "Lösen Sie drei Hinweise in der Altstadt von Garachico. Was Sie finden, bleibt auf diesem Handy: Sie können an einem anderen Tag weitermachen.", "it": "Risolva tre indizi nel centro storico di Garachico. Ciò che trova resta salvato su questo telefono: può continuare un altro giorno.", "nl": "Los drie aanwijzingen op in de oude kern van Garachico. Wat u vindt, blijft op deze telefoon bewaard: u kunt een andere dag verdergaan.", "zh": "在加拉奇科老城解开三条线索。找到的内容会保存在这部手机上，可以改天继续。", "zht": "在加拉奇科老城解開三條線索。找到的內容會儲存在這支手機上，可以改天繼續。", "bg": "Разгадайте три следи в стария град на Гарачико. Откритото се пази на този телефон: можете да продължите друг ден.", "pl": "Trzy wskazówki do rozwiązania na starym mieście w Garachico. Znalezione miejsca zapisują się w tym telefonie: można dokończyć innego dnia.", "ro": "Rezolvați trei indicii prin centrul istoric din Garachico. Ce găsiți se păstrează pe acest telefon: puteți continua în altă zi."},
    "mvReglas": {"es": "Reglas de la búsqueda", "en": "Rules of the hunt", "fr": "Règles de la chasse", "de": "Regeln der Suche", "it": "Regole della caccia", "nl": "Spelregels", "zh": "游戏规则", "zht": "遊戲規則", "bg": "Правила на търсенето", "pl": "Zasady poszukiwania", "ro": "Regulile căutării"},
    "mvReglasS": {"es": "Cómo se comprueba cada pista", "en": "How each clue is checked", "fr": "Comment chaque indice est vérifié", "de": "Wie jeder Hinweis geprüft wird", "it": "Come si verifica ogni indizio", "nl": "Hoe elke aanwijzing wordt gecontroleerd", "zh": "每条线索如何核对", "zht": "每條線索如何核對", "bg": "Как се проверява всяка следа", "pl": "Jak sprawdzane są wskazówki", "ro": "Cum se verifică fiecare indiciu"},
    "mvReiniciarS": {"es": "Borra lo encontrado", "en": "Clears what you have found", "fr": "Ce que vous avez trouvé sera effacé", "de": "Löscht, was Sie gefunden haben", "it": "Si cancella ciò che ha trovato", "nl": "Wist wat u hebt gevonden", "zh": "清除已找到的内容", "zht": "清除已找到的內容", "bg": "Изтрива откритото", "pl": "Usuwa znalezione miejsca", "ro": "Se șterge ce ați găsit"},
    "mvReiniciarT": {"es": "¿Empezar de nuevo?", "en": "Start again?", "fr": "Recommencer ?", "de": "Neu beginnen?", "it": "Ricominciare?", "nl": "Opnieuw beginnen?", "zh": "要重新开始吗？", "zht": "要重新開始嗎？", "bg": "Да започне ли отначало?", "pl": "Zacząć od nowa?", "ro": "Începeți din nou?"},
    "mvReiniciarX": {"es": "Se borran de este móvil las pistas que ya ha encontrado.", "en": "The clues you have already found will be cleared from this phone.", "fr": "Les indices déjà trouvés seront effacés de ce téléphone.", "de": "Die bereits gefundenen Hinweise werden von diesem Handy gelöscht.", "it": "Gli indizi già trovati verranno cancellati da questo telefono.", "nl": "De al gevonden aanwijzingen worden van deze telefoon gewist.", "zh": "已找到的线索会从这部手机上清除。", "zht": "已找到的線索會從這支手機上清除。", "bg": "Вече откритите следи ще се изтрият от този телефон.", "pl": "Znalezione już wskazówki znikną z tego telefonu.", "ro": "Indiciile deja găsite se șterg de pe acest telefon."},
    "mvEncontradas": {"es": "Lo que ha encontrado", "en": "What you have found", "fr": "Ce que vous avez trouvé", "de": "Was Sie gefunden haben", "it": "Ciò che ha trovato", "nl": "Wat u hebt gevonden", "zh": "已找到的地点", "zht": "已找到的地點", "bg": "Какво открихте", "pl": "Znalezione miejsca", "ro": "Ce ați găsit"},
    "mvVolverPase": {"es": "Volver al pase", "en": "Back to the pass", "fr": "Revenir au pass", "de": "Zurück zum Urlaubspass", "it": "Tornare al pass", "nl": "Terug naar de pas", "zh": "返回通行证", "zht": "返回通行證", "bg": "Обратно към пропуска", "pl": "Powrót do karnetu", "ro": "Înapoi la abonament"},
    "mvSeguirPista": {"es": "Seguir con la pista {i}", "en": "Carry on with clue {i}", "fr": "Continuer avec l’indice {i}", "de": "Weiter mit Hinweis {i}", "it": "Continuare con l’indizio {i}", "nl": "Verder met aanwijzing {i}", "zh": "继续线索 {i}", "zht": "繼續線索 {i}", "bg": "Продължете със следа {i}", "pl": "Dalej: wskazówka {i}", "ro": "Continuați cu indiciul {i}"},
    "mvEmpezarT": {"es": "Empezar la búsqueda", "en": "Start the hunt", "fr": "Commencer la chasse", "de": "Schatzsuche starten", "it": "Iniziare la caccia", "nl": "De jacht beginnen", "zh": "开始寻宝", "zht": "開始尋寶", "bg": "Започнете търсенето", "pl": "Rozpocznij poszukiwanie", "ro": "Începeți căutarea"},
    "mvPistaX": {"es": "Lea la pista, vaya hasta allí y compruébelo.", "en": "Read the clue, walk there and check it.", "fr": "Lisez l’indice, allez-y et vérifiez.", "de": "Lesen Sie den Hinweis, gehen Sie hin und prüfen Sie ihn.", "it": "Legga l’indizio, ci vada e lo verifichi.", "nl": "Lees de aanwijzing, loop ernaartoe en controleer het.", "zh": "读线索，走到那里，再核对。", "zht": "讀線索，走到那裡，再核對。", "bg": "Прочетете следата, отидете дотам и я проверете.", "pl": "Wystarczy przeczytać wskazówkę, dojść na miejsce i sprawdzić.", "ro": "Citiți indiciul, mergeți acolo și verificați."},
    "mvAyudaS": {"es": "Hacia dónde queda", "en": "Which way it is", "fr": "Dans quelle direction", "de": "In welcher Richtung", "it": "In che direzione si trova", "nl": "Welke kant het op is", "zh": "它在哪个方向", "zht": "它在哪個方向", "bg": "В коя посока е", "pl": "W którą stronę", "ro": "În ce direcție este"},
    "mvCuanto": {"es": "Ver a cuánto está", "en": "See how far it is", "fr": "Voir à quelle distance", "de": "Entfernung anzeigen", "it": "Vedere quanto dista", "nl": "Zien hoe ver het is", "zh": "查看距离", "zht": "查看距離", "bg": "Вижте колко далеч е", "pl": "Sprawdź odległość", "ro": "Vedeți cât mai este"},
    "mvConUbi": {"es": "Con su ubicación", "en": "With your location", "fr": "Avec votre position", "de": "Mit Ihrem Standort", "it": "Con la Sua posizione", "nl": "Met uw locatie", "zh": "使用您的位置", "zht": "使用您的位置", "bg": "С местоположението ви", "pl": "Na podstawie lokalizacji", "ro": "Cu locația dvs."},
    "mvRendirseS": {"es": "Dice qué sitio es", "en": "Tells you which place it is", "fr": "Dit de quel lieu il s’agit", "de": "Verrät, welcher Ort es ist", "it": "Dice che luogo è", "nl": "Zegt welke plek het is", "zh": "直接告诉您是哪里", "zht": "直接告訴您是哪裡", "bg": "Казва кое е мястото", "pl": "Pokazuje, co to za miejsce", "ro": "Spune ce loc este"},
    "mvSalir": {"es": "Salir y guardar", "en": "Save and leave", "fr": "Enregistrer et quitter", "de": "Speichern und beenden", "it": "Salvare e uscire", "nl": "Bewaren en stoppen", "zh": "保存并退出", "zht": "儲存並離開", "bg": "Запазване и изход", "pl": "Zapisz i wyjdź", "ro": "Salvați și ieșiți"},
    "mvSalirS": {"es": "Para seguir luego", "en": "To carry on later", "fr": "Pour continuer plus tard", "de": "Zum späteren Weitermachen", "it": "Per continuare dopo", "nl": "Om later verder te gaan", "zh": "以后再继续", "zht": "以後再繼續", "bg": "За да продължите после", "pl": "Na później", "ro": "Ca să continuați mai târziu"},
    "mvComprobar": {"es": "Comprobar la pista", "en": "Check the clue", "fr": "Vérifier l’indice", "de": "Hinweis prüfen", "it": "Verificare l’indizio", "nl": "De aanwijzing controleren", "zh": "核对线索", "zht": "核對線索", "bg": "Проверка на следата", "pl": "Sprawdzanie wskazówki", "ro": "Verificarea indiciului"},
    "mvFaltaUbi": {"es": "Falta la ubicación para comprobar el sitio. La pista sigue guardada.", "en": "Location is needed to check the place. The clue is still saved.", "fr": "Il faut la localisation pour vérifier le lieu. L’indice reste enregistré.", "de": "Zum Prüfen des Ortes fehlt der Standort. Der Hinweis bleibt gespeichert.", "it": "Manca la posizione per verificare il luogo. L’indizio resta salvato.", "nl": "Uw locatie is nodig om de plek te controleren. De aanwijzing blijft bewaard.", "zh": "核对地点需要定位。线索仍然保留。", "zht": "核對地點需要定位。線索仍然保留。", "bg": "За проверка на мястото е нужно местоположението. Следата остава запазена.", "pl": "Do sprawdzenia miejsca potrzebna jest lokalizacja. Wskazówka pozostaje zapisana.", "ro": "Este nevoie de locație ca să se verifice locul. Indiciul rămâne salvat."},
    "mvSinPos": {"es": "No se ha podido saber dónde está. Pruebe al aire libre.", "en": "Your position could not be found. Try out in the open.", "fr": "Impossible de savoir où vous êtes. Essayez en plein air.", "de": "Ihr Standort ließ sich nicht bestimmen. Versuchen Sie es im Freien.", "it": "Non è stato possibile sapere dove si trova. Provi all’aperto.", "nl": "Uw positie is niet gevonden. Probeer het in de openlucht.", "zh": "无法确定您的位置。请到空旷处再试。", "zht": "無法確定您的位置。請到空曠處再試。", "bg": "Не можа да се разбере къде сте. Опитайте на открито.", "pl": "Nie udało się ustalić położenia. Warto spróbować na otwartej przestrzeni.", "ro": "Nu s-a putut afla unde sunteți. Încercați în aer liber."},
    "mvSigueGuardada": {"es": "La pista sigue guardada en este móvil.", "en": "The clue is still saved on this phone.", "fr": "L’indice reste enregistré sur ce téléphone.", "de": "Der Hinweis bleibt auf diesem Handy gespeichert.", "it": "L’indizio resta salvato su questo telefono.", "nl": "De aanwijzing blijft op deze telefoon bewaard.", "zh": "线索仍保存在这部手机上。", "zht": "線索仍儲存在這支手機上。", "bg": "Следата остава запазена на този телефон.", "pl": "Wskazówka pozostaje zapisana w tym telefonie.", "ro": "Indiciul rămâne salvat pe acest telefon."},
    "mvPermitir": {"es": "Permitir la ubicación", "en": "Allow location", "fr": "Autoriser la localisation", "de": "Standort erlauben", "it": "Consentire la posizione", "nl": "Locatie toestaan", "zh": "允许定位", "zht": "允許定位", "bg": "Разрешете местоположението", "pl": "Zezwól na lokalizację", "ro": "Permiteți locația"},
    "mvCompruebaS": {"es": "Con su ubicación de ahora", "en": "With your current location", "fr": "Avec votre position actuelle", "de": "Mit Ihrem aktuellen Standort", "it": "Con la Sua posizione attuale", "nl": "Met uw huidige locatie", "zh": "使用您当前的位置", "zht": "使用您目前的位置", "bg": "С текущото ви местоположение", "pl": "Na podstawie bieżącej lokalizacji", "ro": "Cu locația dvs. actuală"},
    "mvReleer": {"es": "Releer la pista", "en": "Read the clue again", "fr": "Relire l’indice", "de": "Hinweis noch einmal lesen", "it": "Rileggere l’indizio", "nl": "De aanwijzing herlezen", "zh": "重读线索", "zht": "重讀線索", "bg": "Прочетете следата отново", "pl": "Przeczytaj wskazówkę jeszcze raz", "ro": "Recitiți indiciul"},
    "mvReleerS": {"es": "Sin perder lo que lleva", "en": "Without losing progress", "fr": "Sans rien perdre", "de": "Ohne Fortschritt zu verlieren", "it": "Senza perdere i progressi", "nl": "Zonder iets te verliezen", "zh": "进度不会丢失", "zht": "進度不會遺失", "bg": "Без да губите напредъка", "pl": "Bez utraty postępów", "ro": "Fără să pierdeți progresul"},
    "mvPregunta": {"es": "Se lo pregunta antes", "en": "Asks you first", "fr": "Avec confirmation", "de": "Fragt vorher nach", "it": "Chiede prima conferma", "nl": "Vraagt het eerst", "zh": "会先向您确认", "zht": "會先向您確認", "bg": "Първо ще ви попита", "pl": "Najpierw zapyta", "ro": "Vă întreabă înainte"},
    "mvVolverPista": {"es": "Volver a la pista", "en": "Back to the clue", "fr": "Revenir à l’indice", "de": "Zurück zum Hinweis", "it": "Tornare all’indizio", "nl": "Terug naar de aanwijzing", "zh": "返回线索", "zht": "返回線索", "bg": "Обратно към следата", "pl": "Powrót do wskazówki", "ro": "Înapoi la indiciu"},
    "mvMirarX": {"es": "Elija un mirador y vea qué se ve desde allí, esté donde esté.", "en": "Choose a viewpoint and see what can be seen from there, wherever you are.", "fr": "Choisissez un belvédère et voyez ce que l’on voit de là-bas, où que vous soyez.", "de": "Wählen Sie einen Aussichtspunkt und sehen Sie, was man von dort sieht, egal wo Sie sind.", "it": "Scelga un belvedere e veda che cosa si vede da lì, ovunque si trovi.", "nl": "Kies een uitkijkpunt en bekijk wat u vandaar ziet, waar u ook bent.", "zh": "选一个观景台，无论您身在何处，都能看看那里的风景。", "zht": "選一個觀景台，無論您身在何處，都能看看那裡的風景。", "bg": "Изберете панорамно място и вижте какво се вижда оттам, където и да сте.", "pl": "Po wybraniu punktu widokowego widać, co stamtąd można zobaczyć, z dowolnego miejsca.", "ro": "Alegeți un punct de belvedere și aflați ce se vede de acolo, oriunde ați fi."},
    "mvDesdeAqui": {"es": "Desde donde estoy", "en": "From where I am", "fr": "D’où je suis", "de": "Von meinem Standort", "it": "Da dove sono", "nl": "Vanaf waar ik ben", "zh": "从我的位置", "zht": "從我的位置", "bg": "Оттук, където съм", "pl": "Z mojego miejsca", "ro": "De unde sunt"},
    "mvCamara": {"es": "Usar la cámara", "en": "Use the camera", "fr": "Utiliser la caméra", "de": "Kamera verwenden", "it": "Usare la fotocamera", "nl": "De camera gebruiken", "zh": "使用相机", "zht": "使用相機", "bg": "Използвайте камерата", "pl": "Użyj aparatu", "ro": "Folosiți camera"},
    "mvCamaraS": {"es": "Los nombres, sobre el paisaje", "en": "Names over the landscape", "fr": "Les noms, sur le paysage", "de": "Die Namen über der Landschaft", "it": "I nomi, sul paesaggio", "nl": "De namen over het landschap", "zh": "把名称显示在风景上", "zht": "把名稱顯示在風景上", "bg": "Имената върху пейзажа", "pl": "Nazwy na tle krajobrazu", "ro": "Numele, peste peisaj"},
    "mvReconocer": {"es": "Cómo reconocerlo", "en": "How to recognise it", "fr": "Comment le reconnaître", "de": "So erkennen Sie es", "it": "Come riconoscerlo", "nl": "Zo herkent u het", "zh": "如何辨认", "zht": "如何辨認", "bg": "Как да го разпознаете", "pl": "Jak rozpoznać", "ro": "Cum recunoașteți"},
    "mvReconocerS": {"es": "Marcas, colores y brújula", "en": "Marks, colours and compass", "fr": "Repères, couleurs et boussole", "de": "Markierungen, Farben und Kompass", "it": "Segni, colori e bussola", "nl": "Tekens, kleuren en kompas", "zh": "标记、颜色和指南针", "zht": "標記、顏色和指南針", "bg": "Знаци, цветове и компас", "pl": "Znaki, kolory i kompas", "ro": "Semne, culori și busolă"},
    "mvMiradores": {"es": "Miradores", "en": "Viewpoints", "fr": "Belvédères", "de": "Aussichtspunkte", "it": "Belvedere", "nl": "Uitkijkpunten", "zh": "观景台", "zht": "觀景台", "bg": "Панорамни места", "pl": "Punkty widokowe", "ro": "Puncte de belvedere"},
    "mvElegirMapa": {"es": "Elegirlo en el mapa", "en": "Choose on the map", "fr": "Choisir sur la carte", "de": "Auf der Karte wählen", "it": "Scegliere sulla mappa", "nl": "Op de kaart kiezen", "zh": "在地图上选择", "zht": "在地圖上選擇", "bg": "Изберете на картата", "pl": "Wybierz na mapie", "ro": "Alegeți pe hartă"},
    "mvToqueMirador": {"es": "Toque uno para mirar desde él", "en": "Tap one to look from there", "fr": "Touchez-en un pour regarder de là", "de": "Tippen Sie auf einen, um von dort zu schauen", "it": "Ne tocchi uno per guardare da lì", "nl": "Tik er een aan om vandaar te kijken", "zh": "点一个，从那里眺望", "zht": "點一個，從那裡眺望", "bg": "Докоснете едно, за да гледате оттам", "pl": "Wystarczy dotknąć, żeby spojrzeć stamtąd", "ro": "Atingeți unul ca să priviți de acolo"},
    "mvDondeEsta": {"es": "Donde está usted", "en": "Where you are", "fr": "Là où vous êtes", "de": "Wo Sie sind", "it": "Dove si trova", "nl": "Waar u bent", "zh": "您所在的位置", "zht": "您所在的位置", "bg": "Където сте", "pl": "Obecne miejsce", "ro": "Unde sunteți"},
    "mvFuera": {"es": "Fuera de Tenerife", "en": "Outside Tenerife", "fr": "Hors de Tenerife", "de": "Außerhalb von Teneriffa", "it": "Fuori da Tenerife", "nl": "Buiten Tenerife", "zh": "不在特内里费岛", "zht": "不在特內里費島", "bg": "Извън Тенерифе", "pl": "Poza Teneryfą", "ro": "În afara insulei Tenerife"},
    "mvOtroMirador": {"es": "Otro mirador", "en": "Another viewpoint", "fr": "Un autre belvédère", "de": "Anderer Aussichtspunkt", "it": "Un altro belvedere", "nl": "Een ander uitkijkpunt", "zh": "换个观景台", "zht": "換個觀景台", "bg": "Друго панорамно място", "pl": "Inny punkt widokowy", "ro": "Alt punct de belvedere"},
    "mvDireccion": {"es": "Hacia dónde mira", "en": "Which way you are looking", "fr": "Où vous regardez", "de": "Blickrichtung", "it": "Dove guarda", "nl": "Kijkrichting", "zh": "观看方向", "zht": "觀看方向", "bg": "Накъде гледате", "pl": "Kierunek patrzenia", "ro": "Încotro priviți"},
    "mvHaciaDonde": {"es": "En la isla", "en": "On the island", "fr": "Sur l’île", "de": "Auf der Insel", "it": "Sull’isola", "nl": "Op het eiland", "zh": "在岛上的位置", "zht": "在島上的位置", "bg": "На острова", "pl": "Na wyspie", "ro": "Pe insulă"},
    "mvVerFicha": {"es": "Ver el lugar", "en": "See the place", "fr": "Voir le lieu", "de": "Ort ansehen", "it": "Vedere il luogo", "nl": "De plek bekijken", "zh": "查看地点", "zht": "查看地點", "bg": "Вижте мястото", "pl": "Zobacz miejsce", "ro": "Vedeți locul"},
    "mvSiAlli": {"es": "Solo si está allí", "en": "Only if you are there", "fr": "Seulement si vous y êtes", "de": "Nur wenn Sie dort sind", "it": "Solo se è lì", "nl": "Alleen als u er bent", "zh": "仅限您在当地时", "zht": "僅限您在當地時", "bg": "Само ако сте там", "pl": "Tylko na miejscu", "ro": "Doar dacă sunteți acolo"},
    "mvCompleta": {"es": "A pantalla completa", "en": "Full screen", "fr": "En plein écran", "de": "Vollbild", "it": "A schermo intero", "nl": "Volledig scherm", "zh": "全屏查看", "zht": "全螢幕檢視", "bg": "На цял екран", "pl": "Na pełnym ekranie", "ro": "Pe tot ecranul"},
    "mvMira": {"es": "Hacia el {r}", "en": "Towards {r}", "fr": "Vers {r}", "de": "Richtung {r}", "it": "Verso {r}", "nl": "Richting {r}", "zh": "朝{r}", "zht": "朝{r}", "bg": "Към {r}", "pl": "Kierunek: {r}", "ro": "Spre {r}"},
    "mvAgrandado": {"es": "Las alturas están aumentadas {n} veces para que se distingan.", "en": "Heights are enlarged {n} times so they can be told apart.", "fr": "Les hauteurs sont agrandies {n} fois pour être visibles.", "de": "Die Höhen sind {n}-fach vergrößert, damit man sie erkennt.", "it": "Le altezze sono ingrandite {n} volte per distinguerle.", "nl": "De hoogtes zijn {n} keer vergroot om ze te kunnen zien.", "zh": "高度放大了 {n} 倍，便于分辨。", "zht": "高度放大了 {n} 倍，方便分辨。", "bg": "Височините са увеличени {n} пъти, за да се различават.", "pl": "Wysokości powiększono {n} razy, by było je widać.", "ro": "Înălțimile sunt mărite de {n} ori ca să se distingă."},
    "mvViajeX": {"es": "Su pasaporte, el pase, sus visitas y sus logros.", "en": "Your passport, the pass, your visits and your achievements.", "fr": "Votre passeport, le pass, vos visites et vos succès.", "de": "Ihr Reisepass, der Urlaubspass, Ihre Besuche und Ihre Erfolge.", "it": "Il Suo passaporto, il pass, le visite e i traguardi.", "nl": "Uw paspoort, de pas, uw bezoeken en uw prestaties.", "zh": "您的护照、通行证、到访和成就。", "zht": "您的護照、通行證、到訪和成就。", "bg": "Паспортът, пропускът, посещенията и постиженията ви.", "pl": "Paszport, karnet, wizyty i osiągnięcia.", "ro": "Pașaportul, abonamentul, vizitele și realizările dvs."},
    "mvPasaporte": {"es": "Su pasaporte", "en": "Your passport", "fr": "Votre passeport", "de": "Ihr Reisepass", "it": "Il Suo passaporto", "nl": "Uw paspoort", "zh": "我的护照", "zht": "我的護照", "bg": "Вашият паспорт", "pl": "Paszport", "ro": "Pașaportul dvs."},
    "mvEditar": {"es": "Editar", "en": "Edit", "fr": "Modifier", "de": "Bearbeiten", "it": "Modificare", "nl": "Bewerken", "zh": "编辑", "zht": "編輯", "bg": "Редактиране", "pl": "Edytuj", "ro": "Editați"},
    "mvOroHoy": {"es": "Hoy hay un avatar de oro", "en": "There is a gold avatar today", "fr": "Il y a un avatar doré aujourd’hui", "de": "Heute gibt es einen goldenen Avatar", "it": "Oggi c’è un avatar d’oro", "nl": "Vandaag is er een gouden avatar", "zh": "今天有金色头像", "zht": "今天有金色頭像", "bg": "Днес има златен аватар", "pl": "Dziś jest złoty awatar", "ro": "Azi există un avatar de aur"},
    "mvOroHoyS": {"es": "Solo se consigue hoy", "en": "Only available today", "fr": "Disponible seulement aujourd’hui", "de": "Nur heute erhältlich", "it": "Si ottiene solo oggi", "nl": "Alleen vandaag te krijgen", "zh": "仅限今天获得", "zht": "僅限今天獲得", "bg": "Само днес", "pl": "Do zdobycia tylko dziś", "ro": "Se obține doar azi"},
    "mvPaseS": {"es": "Audio, tesoro y horizonte", "en": "Audio, treasure and horizon", "fr": "Audio, trésor et horizon", "de": "Audio, Schatz und Horizont", "it": "Audio, tesoro e orizzonte", "nl": "Audio, schat en horizon", "zh": "语音、寻宝和地平线", "zht": "語音、尋寶和地平線", "bg": "Аудио, съкровище и хоризонт", "pl": "Audio, skarb i horyzont", "ro": "Audio, comoară și orizont"},
    "mvGuardados": {"es": "Favoritos y visitas", "en": "Favourites and visits", "fr": "Favoris et visites", "de": "Favoriten und Besuche", "it": "Preferiti e visite", "nl": "Favorieten en bezoeken", "zh": "收藏和到访", "zht": "收藏和到訪", "bg": "Любими и посещения", "pl": "Ulubione i wizyty", "ro": "Favorite și vizite"},
    "mvGuardadosS": {"es": "Mis lugares", "en": "My places", "fr": "Mes lieux", "de": "Meine Orte", "it": "I miei luoghi", "nl": "Mijn plekken", "zh": "我的地点", "zht": "我的地點", "bg": "Моите места", "pl": "Moje miejsca", "ro": "Locurile mele"},
    "mvLogros": {"es": "Mis logros", "en": "My achievements", "fr": "Mes succès", "de": "Meine Erfolge", "it": "I miei traguardi", "nl": "Mijn prestaties", "zh": "我的成就", "zht": "我的成就", "bg": "Моите постижения", "pl": "Moje osiągnięcia", "ro": "Realizările mele"},
    "mvLogrosS": {"es": "Los sellos de la isla", "en": "The island’s stamps", "fr": "Les tampons de l’île", "de": "Die Stempel der Insel", "it": "I timbri dell’isola", "nl": "De stempels van het eiland", "zh": "岛上印章", "zht": "島上印章", "bg": "Печатите на острова", "pl": "Pieczątki z wyspy", "ro": "Ștampilele insulei"},
    "mvVerIsla": {"es": "Ver mi isla", "en": "See my island", "fr": "Voir mon île", "de": "Meine Insel ansehen", "it": "Vedere la mia isola", "nl": "Mijn eiland bekijken", "zh": "查看我的岛屿", "zht": "查看我的島嶼", "bg": "Вижте моя остров", "pl": "Pokaż moją wyspę", "ro": "Vedeți insula mea"},
    "mvAvatar": {"es": "Mi avatar", "en": "My avatar", "fr": "Mon avatar", "de": "Mein Avatar", "it": "Il mio avatar", "nl": "Mijn avatar", "zh": "我的头像", "zht": "我的頭像", "bg": "Моят аватар", "pl": "Mój awatar", "ro": "Avatarul meu"},
    "mvAvatarX": {"es": "Su imagen en el pasaporte. Jérôme sigue siendo su guía.", "en": "Your picture in the passport. Jérôme is still your guide.", "fr": "Votre image dans le passeport. Jérôme reste votre guide.", "de": "Ihr Bild im Reisepass. Jérôme bleibt Ihr Guide.", "it": "La Sua immagine nel passaporto. Jérôme resta la Sua guida.", "nl": "Uw afbeelding in het paspoort. Jérôme blijft uw gids.", "zh": "护照上的头像。热罗姆仍是您的向导。", "zht": "護照上的頭像。熱羅姆仍是您的嚮導。", "bg": "Вашият образ в паспорта. Жером остава ваш гид.", "pl": "Obrazek w paszporcie. Jérôme dalej jest przewodnikiem.", "ro": "Imaginea dvs. din pașaport. Jérôme rămâne ghidul dvs."},
    "mvColecciones": {"es": "Colecciones", "en": "Collections", "fr": "Collections", "de": "Sammlungen", "it": "Collezioni", "nl": "Collecties", "zh": "系列", "zht": "系列", "bg": "Колекции", "pl": "Kolekcje", "ro": "Colecții"},
    "mvBloqueado": {"es": "bloqueado", "en": "locked", "fr": "verrouillé", "de": "gesperrt", "it": "bloccato", "nl": "vergrendeld", "zh": "未解锁", "zht": "未解鎖", "bg": "заключен", "pl": "zablokowany", "ro": "blocat"},
    "mvMio": {"es": "Es suyo", "en": "It’s yours", "fr": "Il est à vous", "de": "Gehört Ihnen", "it": "È Suo", "nl": "Is van u", "zh": "已拥有", "zht": "已擁有", "bg": "Ваш е", "pl": "Zdobyty", "ro": "Este al dvs."},
    "mvPorPais": {"es": "Por país o idioma", "en": "By country or language", "fr": "Par pays ou langue", "de": "Nach Land oder Sprache", "it": "Per paese o lingua", "nl": "Op land of taal", "zh": "按国家或语言", "zht": "依國家或語言", "bg": "По държава или език", "pl": "Według kraju lub języka", "ro": "După țară sau limbă"},
    "mvPorPaisS": {"es": "Colecciones: {n}", "en": "Collections: {n}", "fr": "Collections : {n}", "de": "Sammlungen: {n}", "it": "Collezioni: {n}", "nl": "Collecties: {n}", "zh": "系列：{n}", "zht": "系列：{n}", "bg": "Колекции: {n}", "pl": "Kolekcje: {n}", "ro": "Colecții: {n}"},
    "mvDeTenerife": {"es": "De Tenerife", "en": "From Tenerife", "fr": "De Tenerife", "de": "Von Teneriffa", "it": "Di Tenerife", "nl": "Van Tenerife", "zh": "特内里费系列", "zht": "特內里費系列", "bg": "От Тенерифе", "pl": "Z Teneryfy", "ro": "Din Tenerife"},
    "mvDeTenerifeS": {"es": "Símbolos de la isla", "en": "Symbols of the island", "fr": "Symboles de l’île", "de": "Symbole der Insel", "it": "Simboli dell’isola", "nl": "Symbolen van het eiland", "zh": "岛屿象征", "zht": "島嶼象徵", "bg": "Символи на острова", "pl": "Symbole wyspy", "ro": "Simboluri ale insulei"},
    "mvDeOro": {"es": "Ediciones de oro", "en": "Gold editions", "fr": "Éditions dorées", "de": "Goldene Ausgaben", "it": "Edizioni d’oro", "nl": "Gouden edities", "zh": "金色版", "zht": "金色版", "bg": "Златни издания", "pl": "Złote edycje", "ro": "Ediții de aur"},
    "mvOro": {"es": "Colección de oro", "en": "Gold collection", "fr": "Collection dorée", "de": "Goldene Sammlung", "it": "Collezione d’oro", "nl": "Gouden collectie", "zh": "金色系列", "zht": "金色系列", "bg": "Златна колекция", "pl": "Złota kolekcja", "ro": "Colecția de aur"},
    "mvOroX": {"es": "Cada avatar de oro tiene su fiesta. Aquí están las fechas y los que ya son suyos.", "en": "Each gold avatar has its festival. Here are the dates and the ones you already have.", "fr": "Chaque avatar doré a sa fête. Voici les dates et ceux que vous avez déjà.", "de": "Jeder goldene Avatar hat sein Fest. Hier stehen die Termine und die, die Sie schon haben.", "it": "Ogni avatar d’oro ha la sua festa. Qui trova le date e quelli che ha già.", "nl": "Elke gouden avatar heeft zijn feest. Hier staan de data en de avatars die u al hebt.", "zh": "每个金色头像都对应一个节日。这里有日期，也有您已获得的头像。", "zht": "每個金色頭像都對應一個節日。這裡有日期，也有您已獲得的頭像。", "bg": "Всеки златен аватар има свой празник. Тук са датите и тези, които вече са ваши.", "pl": "Każdy złoty awatar ma swoje święto. Tu są daty i te już zdobyte.", "ro": "Fiecare avatar de aur are sărbătoarea lui. Aici sunt datele și cele pe care le aveți deja."},
    "mvDeFiesta": {"es": "De fiesta", "en": "Festival time", "fr": "Jours de fête", "de": "Festtage", "it": "Giorni di festa", "nl": "Feestdagen", "zh": "节日系列", "zht": "節日系列", "bg": "Празници", "pl": "Świąteczne dni", "ro": "Zile de sărbătoare"},
    "mvDisponibles": {"es": "Hoy puede cogerlo", "en": "Yours to collect today", "fr": "À prendre aujourd’hui", "de": "Heute erhältlich", "it": "Oggi può prenderlo", "nl": "Vandaag te krijgen", "zh": "今天可获得", "zht": "今天可獲得", "bg": "Днес можете да го вземете", "pl": "Do zdobycia dziś", "ro": "Azi îl puteți lua"},
    "mvProxima": {"es": "Próxima ocasión", "en": "Next chance", "fr": "Prochaine occasion", "de": "Nächste Gelegenheit", "it": "Prossima occasione", "nl": "Volgende kans", "zh": "下一次机会", "zht": "下一次機會", "bg": "Следваща възможност", "pl": "Następna okazja", "ro": "Următoarea ocazie"},
    "mvLuegoVienen": {"es": "Los que vienen después", "en": "Coming up after that", "fr": "Les suivants", "de": "Danach kommen", "it": "Quelli che seguono", "nl": "Daarna komen", "zh": "之后还有", "zht": "之後還有", "bg": "Следващите", "pl": "Kolejne", "ro": "Următoarele"},
    "mvYaMios": {"es": "Ya son suyos", "en": "Already yours", "fr": "Déjà à vous", "de": "Gehören Ihnen schon", "it": "Già Suoi", "nl": "Al van u", "zh": "已归您所有", "zht": "已歸您所有", "bg": "Вече са ваши", "pl": "Już zdobyte", "ro": "Sunt deja ale dvs."},
    "mvAunNinguno": {"es": "Aún no tiene ninguno.", "en": "None yet.", "fr": "Aucun pour l’instant.", "de": "Noch keiner.", "it": "Ancora nessuno.", "nl": "Nog geen.", "zh": "还没有。", "zht": "還沒有。", "bg": "Още няма.", "pl": "Jeszcze żadnego.", "ro": "Încă niciunul."},
    "mvVolverAvatares": {"es": "Volver a los avatares", "en": "Back to the avatars", "fr": "Revenir aux avatars", "de": "Zurück zu den Avataren", "it": "Tornare agli avatar", "nl": "Terug naar de avatars", "zh": "返回头像", "zht": "返回頭像", "bg": "Обратно към аватарите", "pl": "Powrót do awatarów", "ro": "Înapoi la avataruri"},
    "mvVisitados": {"es": "Visitados", "en": "Visited", "fr": "Visités", "de": "Besucht", "it": "Visitati", "nl": "Bezocht", "zh": "已访问", "zht": "已造訪", "bg": "Посетени", "pl": "Odwiedzone", "ro": "Vizitate"},
    "mvFavoritos": {"es": "Favoritos", "en": "Favourites", "fr": "Favoris", "de": "Favoriten", "it": "Preferiti", "nl": "Favorieten", "zh": "收藏", "zht": "收藏", "bg": "Любими", "pl": "Ulubione", "ro": "Favorite"},
    "mvMiIsla": {"es": "Mi isla", "en": "My island", "fr": "Mon île", "de": "Meine Insel", "it": "La mia isola", "nl": "Mijn eiland", "zh": "我的岛屿", "zht": "我的島嶼", "bg": "Моят остров", "pl": "Moja wyspa", "ro": "Insula mea"},
    "mvIslaX": {"es": "Sus visitas y sus favoritos, sobre el relieve.", "en": "Your visits and favourites, on the relief map.", "fr": "Vos visites et vos favoris, sur le relief.", "de": "Ihre Besuche und Favoriten auf dem Relief.", "it": "Le Sue visite e i Suoi preferiti, sul rilievo.", "nl": "Uw bezoeken en favorieten op het reliëf.", "zh": "您的到访和收藏，显示在地形图上。", "zht": "您的到訪和收藏，顯示在地形圖上。", "bg": "Посещенията и любимите ви върху релефа.", "pl": "Wizyty i ulubione miejsca na rzeźbie terenu.", "ro": "Vizitele și favoritele dvs., pe relief."},
    "mvSinVisitas": {"es": "Aún no ha marcado ningún lugar como visitado.", "en": "You have not marked any place as visited yet.", "fr": "Vous n’avez encore marqué aucun lieu comme visité.", "de": "Sie haben noch keinen Ort als besucht markiert.", "it": "Non ha ancora segnato nessun luogo come visitato.", "nl": "U hebt nog geen plek als bezocht gemarkeerd.", "zh": "您还没有标记任何已访问的地点。", "zht": "您還沒有標記任何已造訪的地點。", "bg": "Още не сте отбелязали посетено място.", "pl": "Żadne miejsce nie jest jeszcze oznaczone jako odwiedzone.", "ro": "Încă nu ați marcat niciun loc ca vizitat."},
    "mvSinFavoritos": {"es": "Aún no tiene favoritos.", "en": "No favourites yet.", "fr": "Pas encore de favoris.", "de": "Noch keine Favoriten.", "it": "Non ha ancora preferiti.", "nl": "Nog geen favorieten.", "zh": "还没有收藏。", "zht": "還沒有收藏。", "bg": "Още нямате любими.", "pl": "Nie ma jeszcze ulubionych.", "ro": "Încă nu aveți favorite."},
    "mvNVisitados": {"es": "{n} lugar visitado|{n} lugares visitados", "en": "{n} place visited|{n} places visited", "fr": "{n} lieu visité|{n} lieux visités", "de": "{n} Ort besucht|{n} Orte besucht", "it": "{n} luogo visitato|{n} luoghi visitati", "nl": "{n} plek bezocht|{n} plekken bezocht", "zh": "已访问 {n} 个地点", "zht": "已造訪 {n} 個地點", "bg": "{n} посетено място|{n} посетени места", "pl": "{n} odwiedzone miejsce|{n} odwiedzone miejsca|{n} odwiedzonych miejsc", "ro": "{n} loc vizitat|{n} locuri vizitate|{n} de locuri vizitate"},
    "mvNFavoritos": {"es": "{n} favorito|{n} favoritos", "en": "{n} favourite|{n} favourites", "fr": "{n} favori|{n} favoris", "de": "{n} Favorit|{n} Favoriten", "it": "{n} preferito|{n} preferiti", "nl": "{n} favoriet|{n} favorieten", "zh": "{n} 个收藏", "zht": "{n} 個收藏", "bg": "{n} любимо|{n} любими", "pl": "{n} ulubione|{n} ulubione|{n} ulubionych", "ro": "{n} favorită|{n} favorite|{n} de favorite"},
    "mvDeDia": {"es": "De día", "en": "By day", "fr": "De jour", "de": "Bei Tag", "it": "Di giorno", "nl": "Overdag", "zh": "白天", "zht": "白天", "bg": "През деня", "pl": "W dzień", "ro": "Ziua"},
    "mvDeNocheT": {"es": "De noche", "en": "By night", "fr": "De nuit", "de": "Bei Nacht", "it": "Di notte", "nl": "’s Nachts", "zh": "夜晚", "zht": "夜晚", "bg": "През нощта", "pl": "W nocy", "ro": "Noaptea"},
    "mvAlMapaS": {"es": "Con cada lugar para tocarlo", "en": "With each place to tap", "fr": "Avec chaque lieu à toucher", "de": "Jeder Ort zum Antippen", "it": "Con ogni luogo da toccare", "nl": "Met elke plek om aan te tikken", "zh": "可点按每个地点", "zht": "可點按每個地點", "bg": "Всяко място може да се докосне", "pl": "Każde miejsce można dotknąć", "ro": "Cu fiecare loc de atins"},
    "mv3DS": {"es": "Girarla y acercarse", "en": "Turn it and zoom in", "fr": "La tourner et zoomer", "de": "Drehen und heranzoomen", "it": "Girarla e ingrandirla", "nl": "Draaien en inzoomen", "zh": "旋转和缩放", "zht": "旋轉和縮放", "bg": "Въртене и приближаване", "pl": "Obracanie i przybliżanie", "ro": "Rotire și apropiere"},
    "mvVerLogros": {"es": "Ver mis logros", "en": "See my achievements", "fr": "Voir mes succès", "de": "Meine Erfolge ansehen", "it": "Vedere i miei traguardi", "nl": "Mijn prestaties bekijken", "zh": "查看我的成就", "zht": "查看我的成就", "bg": "Вижте моите постижения", "pl": "Pokaż moje osiągnięcia", "ro": "Vedeți realizările mele"},
    "mvLogrosX": {"es": "Los sellos se ganan visitando la isla.", "en": "Stamps are earned by visiting the island.", "fr": "Les tampons se gagnent en visitant l’île.", "de": "Stempel gibt es für Besuche auf der Insel.", "it": "I timbri si ottengono visitando l’isola.", "nl": "Stempels verdient u door het eiland te bezoeken.", "zh": "游览岛上的地点即可获得印章。", "zht": "遊覽島上的地點即可獲得印章。", "bg": "Печатите се печелят с посещения на острова.", "pl": "Pieczątki zdobywa się, zwiedzając wyspę.", "ro": "Ștampilele se câștigă vizitând insula."},
    "mvSellos": {"es": "{i} de {m} sellos", "en": "{i} of {m} stamps", "fr": "{i} tampons sur {m}", "de": "{i} von {m} Stempeln", "it": "{i} timbri su {m}", "nl": "{i} van {m} stempels", "zh": "{i}/{m} 枚印章", "zht": "{i}/{m} 枚印章", "bg": "{i} от {m} печата", "pl": "Pieczątki: {i} z {m}", "ro": "{i} din {m} ștampile"},
    "mvTodosSellos": {"es": "Tiene todos los de visitas.", "en": "You have all the visit stamps.", "fr": "Vous avez tous ceux des visites.", "de": "Sie haben alle Besuchsstempel.", "it": "Ha tutti quelli delle visite.", "nl": "U hebt alle bezoekstempels.", "zh": "您已集齐所有到访印章。", "zht": "您已集齊所有到訪印章。", "bg": "Имате всички печати за посещения.", "pl": "Wszystkie pieczątki za wizyty zdobyte.", "ro": "Aveți toate ștampilele pentru vizite."},
    "mvConseguido": {"es": "Conseguido", "en": "Earned", "fr": "Obtenu", "de": "Erhalten", "it": "Ottenuto", "nl": "Behaald", "zh": "已获得", "zht": "已獲得", "bg": "Получен", "pl": "Zdobyta", "ro": "Obținută"},
    "mvPorConseguir": {"es": "Por conseguir", "en": "Still to earn", "fr": "À obtenir", "de": "Noch offen", "it": "Da ottenere", "nl": "Nog te behalen", "zh": "待获得", "zht": "待獲得", "bg": "Предстои", "pl": "Do zdobycia", "ro": "De obținut"},
    "mvCondiciones": {"es": "Cómo se consiguen", "en": "How to earn them", "fr": "Comment les obtenir", "de": "So bekommen Sie sie", "it": "Come si ottengono", "nl": "Zo verdient u ze", "zh": "如何获得", "zht": "如何獲得", "bg": "Как се получават", "pl": "Jak je zdobyć", "ro": "Cum se obțin"},
    "mvCondN": {"es": "{n} lugar marcado como visitado|{n} lugares marcados como visitados", "en": "{n} place marked as visited|{n} places marked as visited", "fr": "{n} lieu marqué comme visité|{n} lieux marqués comme visités", "de": "{n} Ort als besucht markiert|{n} Orte als besucht markiert", "it": "{n} luogo segnato come visitato|{n} luoghi segnati come visitati", "nl": "{n} plek als bezocht gemarkeerd|{n} plekken als bezocht gemarkeerd", "zh": "标记 {n} 个已访问地点", "zht": "標記 {n} 個已造訪地點", "bg": "{n} място, отбелязано като посетено|{n} места, отбелязани като посетени", "pl": "{n} miejsce oznaczone jako odwiedzone|{n} miejsca oznaczone jako odwiedzone|{n} miejsc oznaczonych jako odwiedzone", "ro": "{n} loc marcat ca vizitat|{n} locuri marcate ca vizitate|{n} de locuri marcate ca vizitate"},
    "mvCondCumbre": {"es": "Un lugar de la cumbre marcado como visitado: {l}", "en": "A summit place marked as visited: {l}", "fr": "Un lieu du sommet marqué comme visité : {l}", "de": "Ein Ort am Gipfel als besucht markiert: {l}", "it": "Un luogo della vetta segnato come visitato: {l}", "nl": "Een plek op de top als bezocht gemarkeerd: {l}", "zh": "标记一个峰顶地点为已访问：{l}", "zht": "標記一個峰頂地點為已造訪：{l}", "bg": "Място на върха, отбелязано като посетено: {l}", "pl": "Miejsce na szczycie oznaczone jako odwiedzone: {l}", "ro": "Un loc de pe vârf marcat ca vizitat: {l}"},
    "mvComoMarcar": {"es": "Para marcar un lugar, ábralo en el mapa y toque «Marcar visitado».", "en": "To mark a place, open it on the map and tap “Mark visited”.", "fr": "Pour marquer un lieu, ouvrez-le sur la carte et touchez « Marquer visité ».", "de": "Öffnen Sie einen Ort auf der Karte und tippen Sie auf „Besucht markieren“.", "it": "Per segnare un luogo, lo apra sulla mappa e tocchi «Segna visitato».", "nl": "Open een plek op de kaart en tik op ‘Markeer bezocht’.", "zh": "要标记地点，请在地图上打开它，然后点“标记已访问”。", "zht": "要標記地點，請在地圖上開啟它，然後點「標記已造訪」。", "bg": "За да отбележите място, отворете го на картата и докоснете „Отбележи като посетено“.", "pl": "Miejsce oznacza się na mapie: po jego otwarciu służy do tego przycisk „Oznacz jako odwiedzone”.", "ro": "Ca să marcați un loc, deschideți-l pe hartă și atingeți „Marcați ca vizitat”."},
    "mvEditarP": {"es": "Editar el pasaporte", "en": "Edit the passport", "fr": "Modifier le passeport", "de": "Reisepass bearbeiten", "it": "Modificare il passaporto", "nl": "Paspoort bewerken", "zh": "编辑护照", "zht": "編輯護照", "bg": "Редактиране на паспорта", "pl": "Edycja paszportu", "ro": "Editarea pașaportului"},
    "mvEditarX": {"es": "El nombre y la imagen de su pasaporte.", "en": "The name and picture in your passport.", "fr": "Le nom et l’image de votre passeport.", "de": "Name und Bild in Ihrem Reisepass.", "it": "Il nome e l’immagine del Suo passaporto.", "nl": "De naam en de afbeelding in uw paspoort.", "zh": "您护照上的名字和头像。", "zht": "您護照上的名字和頭像。", "bg": "Името и образът в паспорта ви.", "pl": "Imię i obrazek w paszporcie.", "ro": "Numele și imaginea din pașaportul dvs."},
    "mvApodo": {"es": "Nombre o apodo", "en": "Name or nickname", "fr": "Nom ou surnom", "de": "Name oder Spitzname", "it": "Nome o soprannome", "nl": "Naam of bijnaam", "zh": "名字或昵称", "zht": "名字或暱稱", "bg": "Име или прякор", "pl": "Imię lub pseudonim", "ro": "Nume sau poreclă"},
    "mvQuien": {"es": "Quién lo ve", "en": "Who can see it", "fr": "Qui peut le voir", "de": "Wer es sieht", "it": "Chi lo vede", "nl": "Wie het ziet", "zh": "谁能看到", "zht": "誰能看到", "bg": "Кой го вижда", "pl": "Kto to widzi", "ro": "Cine îl vede"},
    "mvQuienS": {"es": "Nadie más que usted", "en": "No one but you", "fr": "Personne d’autre que vous", "de": "Niemand außer Ihnen", "it": "Nessuno tranne Lei", "nl": "Niemand behalve u", "zh": "只有您自己", "zht": "只有您自己", "bg": "Никой освен вас", "pl": "Nikt inny", "ro": "Nimeni în afară de dvs."},
    "mvQuienX": {"es": "El pasaporte no es público: se guarda en este móvil. Si activa la copia en su cuenta, se guarda también allí, para tenerlo en otro móvil.", "en": "The passport is not public: it is kept on this phone. If you turn on the copy in your account, it is saved there too, so you have it on another phone.", "fr": "Le passeport n’est pas public : il est enregistré sur ce téléphone. Si vous activez la copie dans votre compte, il y est aussi enregistré, pour l’avoir sur un autre téléphone.", "de": "Der Reisepass ist nicht öffentlich: Er bleibt auf diesem Handy. Wenn Sie die Kopie im Konto einschalten, wird er auch dort gespeichert, damit Sie ihn auf einem anderen Handy haben.", "it": "Il passaporto non è pubblico: resta su questo telefono. Se attiva la copia nell’account, si salva anche lì, per averlo su un altro telefono.", "nl": "Het paspoort is niet openbaar: het blijft op deze telefoon. Zet u de kopie in uw account aan, dan staat het ook daar, zodat u het op een andere telefoon hebt.", "zh": "护照不公开：仅保存在这部手机上。若开启账户备份，也会保存到您的账户，方便在另一部手机上使用。", "zht": "護照不公開：僅儲存在這支手機上。若開啟帳戶備份，也會儲存到您的帳戶，方便在另一支手機上使用。", "bg": "Паспортът не е публичен: пази се на този телефон. Ако включите копието в акаунта си, се пази и там, за да го имате на друг телефон.", "pl": "Paszport nie jest publiczny: zostaje na tym telefonie. Po włączeniu kopii na koncie zapisuje się także tam, by był dostępny na innym telefonie.", "ro": "Pașaportul nu este public: se păstrează pe acest telefon. Dacă activați copia în cont, se salvează și acolo, ca să îl aveți pe alt telefon."},
    "mvCopia": {"es": "Copia en la cuenta", "en": "Copy in the account", "fr": "Copie dans le compte", "de": "Kopie im Konto", "it": "Copia nell’account", "nl": "Kopie in het account", "zh": "账户备份", "zht": "帳戶備份", "bg": "Копие в акаунта", "pl": "Kopia na koncie", "ro": "Copie în cont"},
    "mvCopiaSi": {"es": "Activada", "en": "On", "fr": "Activée", "de": "Eingeschaltet", "it": "Attiva", "nl": "Aan", "zh": "已开启", "zht": "已開啟", "bg": "Включено", "pl": "Włączona", "ro": "Activată"},
    "mvCopiaNo": {"es": "Desactivada", "en": "Off", "fr": "Désactivée", "de": "Ausgeschaltet", "it": "Disattivata", "nl": "Uit", "zh": "已关闭", "zht": "已關閉", "bg": "Изключено", "pl": "Wyłączona", "ro": "Dezactivată"},
    "mvCopiaSin": {"es": "Hace falta una cuenta", "en": "An account is needed", "fr": "Il faut un compte", "de": "Dafür ist ein Konto nötig", "it": "Serve un account", "nl": "Hiervoor is een account nodig", "zh": "需要账户", "zht": "需要帳戶", "bg": "Нужен е акаунт", "pl": "Potrzebne jest konto", "ro": "Este nevoie de un cont"},
    "mvGuardarP": {"es": "Guardar el pasaporte", "en": "Save the passport", "fr": "Enregistrer le passeport", "de": "Reisepass speichern", "it": "Salvare il passaporto", "nl": "Paspoort opslaan", "zh": "保存护照", "zht": "儲存護照", "bg": "Запазете паспорта", "pl": "Zapisz paszport", "ro": "Salvați pașaportul"},
    "mvVisitasX": {"es": "Los sitios que ya conoce y los que le faltan de sus favoritos.", "en": "The places you know, and the favourites you have left.", "fr": "Les lieux que vous connaissez et les favoris qu’il vous reste.", "de": "Die Orte, die Sie kennen, und Ihre noch offenen Favoriten.", "it": "I luoghi che conosce già e i preferiti che Le mancano.", "nl": "De plekken die u kent en de favorieten die nog komen.", "zh": "您去过的地方，以及收藏中还没去的。", "zht": "您去過的地方，以及收藏中還沒去的。", "bg": "Местата, които познавате, и любимите, които остават.", "pl": "Miejsca już znane i ulubione, które jeszcze zostały.", "ro": "Locurile pe care le cunoașteți și favoritele care v-au rămas."},
    "mvPendientes": {"es": "Me faltan", "en": "Still to see", "fr": "À voir", "de": "Noch offen", "it": "Mi mancano", "nl": "Nog te zien", "zh": "还没去", "zht": "還沒去", "bg": "Остават", "pl": "Do zobaczenia", "ro": "De văzut"},
    "mvComprobada": {"es": "Comprobada", "en": "Verified", "fr": "Vérifiée", "de": "Bestätigt", "it": "Verificata", "nl": "Bevestigd", "zh": "已确认", "zht": "已確認", "bg": "Потвърдено", "pl": "Potwierdzona", "ro": "Verificată"},
    "mvMarcada": {"es": "Marcada", "en": "Marked", "fr": "Marquée", "de": "Markiert", "it": "Segnata", "nl": "Gemarkeerd", "zh": "已标记", "zht": "已標記", "bg": "Отбелязано", "pl": "Oznaczona", "ro": "Marcată"},
    "mvNadaPend": {"es": "No le falta ninguno de sus favoritos.", "en": "None of your favourites are left.", "fr": "Il ne vous reste aucun favori à voir.", "de": "Von Ihren Favoriten fehlt keiner.", "it": "Non Le manca nessuno dei preferiti.", "nl": "Er staat geen favoriet meer open.", "zh": "收藏的地点都去过了。", "zht": "收藏的地點都去過了。", "bg": "Не остава нито едно от любимите ви.", "pl": "Wszystkie ulubione miejsca odwiedzone.", "ro": "Nu v-a rămas nicio favorită de văzut."},
    "mvCortas": {"es": "Teide·Anaga·Teno·Norte·Vino·Sur·Este·Oeste", "en": "Teide·Anaga·Teno·North·Wine·South·East·West", "fr": "Teide·Anaga·Teno·Nord·Vins·Sud·Est·Ouest", "de": "Teide·Anaga·Teno·Norden·Wein·Süden·Osten·Westen", "it": "Teide·Anaga·Teno·Nord·Vino·Sud·Est·Ovest", "nl": "Teide·Anaga·Teno·Noord·Wijn·Zuid·Oost·West", "zh": "泰德峰·阿纳加·特诺·北部·葡萄酒·南部·东部·西部", "zht": "泰德峰·阿納加·特諾·北部·葡萄酒·南部·東部·西部", "bg": "Тейде·Анага·Тено·Север·Вино·Юг·Изток·Запад", "pl": "Teide·Anaga·Teno·Północ·Wino·Południe·Wschód·Zachód", "ro": "Teide·Anaga·Teno·Nord·Vin·Sud·Est·Vest"},
    "mvPorCerca": {"es": "Empieza por {p}, la punta que le queda más cerca.", "en": "It starts at {p}, the end closest to you.", "fr": "Vous commencez par {p}, le bout le plus proche de vous.", "de": "Es geht bei {p} los, dem Ende in Ihrer Nähe.", "it": "Si parte da {p}, il capo più vicino a Lei.", "nl": "U begint bij {p}, het uiteinde dat het dichtst bij u ligt.", "zh": "从离您最近的一端{p}出发。", "zht": "從離您最近的一端{p}出發。", "bg": "Започвате от {p}, по-близкия до вас край.", "pl": "Początek: {p}, najbliższy koniec trasy.", "ro": "Începeți de la {p}, capătul cel mai apropiat de dvs."}
  };
  Object.keys(MODOS_VIAJE_UI).forEach(function (k) { U.UI[k] = MODOS_VIAJE_UI[k]; });

  /* dibujos de linea de Lucide (ISC: vendor/LICENSE-lucide.txt) */
  var MIS_ICO = {
    'badge-check': '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76"/><path d="m16 9-5.5 5.5L8 12"/>',
    'camera': '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',
    'circle-help': '<circle cx="12" cy="12" r="10"/><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"/><path d="M12 17h.01"/>',
    'circle-user-round': '<path d="M17.925 20.056a6 6 0 0 0-11.851.001"/><circle cx="12" cy="11" r="4"/><circle cx="12" cy="12" r="10"/>',
    'eye': '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    'grape': '<path d="M22 5V2l-5.89 5.89"/><circle cx="16.6" cy="15.89" r="3"/><circle cx="8.11" cy="7.4" r="3"/><circle cx="12.35" cy="11.65" r="3"/><circle cx="13.91" cy="5.85" r="3"/><circle cx="18.15" cy="10.09" r="3"/><circle cx="6.56" cy="13.2" r="3"/><circle cx="10.8" cy="17.44" r="3"/><circle cx="5" cy="19" r="3"/>',
    'headphones': '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    'map-pinned': '<path d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0"/><path d="M4.474 15h-.197a1 1 0 0 0-.969.753l-1.097 4.35a1.5 1.5 0 0 0 1.444 1.898L20.344 22a1.5 1.5 0 0 0 1.446-1.897l-1.098-4.35a1 1 0 0 0-.969-.753h-.197"/><circle cx="12" cy="8" r="2"/>',
    'palmtree': '<path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"/><path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"/><path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35"/><path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"/>',
    'pause': '<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',
    'skip-forward': '<path d="M21 4v16"/><path d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"/>',
    'smartphone': '<rect x="6" y="2" width="12" height="20" rx="2" ry="2"/><path d="M12 18h.01"/>',
    'tree-palm': '<path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"/><path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"/><path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35"/><path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"/>',
    'trending-down': '<path d="M16 17h6v-6"/><path d="m22 17-8.5-8.5-5 5L2 7"/>',
    'trending-up': '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
    'volume-x': '<path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"/><path d="m16.5 14.5 5-5"/><path d="m16.5 9.5 5 5"/>'
  };
  Object.keys(MIS_ICO).forEach(function (k) { ICO[k] = MIS_ICO[k]; });

  var DEL_PASE = ['pase', 'como', 'rutas', 'ruta', 'marcha', 'tesoro', 'pista', 'pistano', 'hallada', 'mirar', 'mirador'], DE_VIAJE = ['viaje', 'avatar', 'paises', 'oro', 'isla', 'logros', 'pasaporte', 'visitas'];
  DEL_PASE.forEach(function (v) { Z.TITULO[v] = 'mvViaje'; }); DE_VIAJE.forEach(function (v) { Z.TITULO[v] = 'modoMiViaje'; });
  Z.SECCION.visitas = 'v19-nav-fav';
  Z.ENCAJAN.push(['.mv-cua', '.mo-ft > span', ['mo-prieta', 'mo-parte']], ['.mv-tres', 'div > :is(b, small)', ['mo-prieta', 'mv-filas', 'mo-parte']], ['.mv-avs', '.av > .nm', ['mo-dos', 'mo-parte']], ['.mv-pai2', 'button > span:nth-child(2)', ['mo-una', 'mo-parte']], ['.mv-sel', '.se > strong', ['mo-prieta', 'mo-una', 'mo-parte']], ['.mv-dos', 'button > span', ['mo-prieta', 'mo-una', 'mo-parte']]);

  /* ── LOS MODULOS DE SIEMPRE ── se piden al entrar; mientras llegan, la espera; y si no llegan, «Probar otra vez» */
  var DE = { pase: ['TG_PASE', 'TG_PASE_CARGAR'], perfil: ['TG_PERFIL', 'TG_PERFIL_CARGAR'], horizonte: ['TG_HORIZONTE', 'TG_HORIZONTE_CARGAR'] }, PIDE = {}, PUESTO = {};
  /* las paginas que cambian con el pasaporte: modulos/modos-cuenta.js añade las suyas */
  var DE_PERFIL = ['viaje', 'avatar', 'paises', 'oro', 'isla', 'logros', 'pasaporte', 'visitas'];
  /* un modulo de la version de antes no tiene lo que hace falta aqui. Puede llegar al poner al dia la app: con mala cobertura, sw.js da la
     copia guardada. Se dice que no se ha podido, con el aviso de siempre para recargar: para entonces ya esta el nuevo */
  function nuevo(k) { var q = window[DE[k][0]]; return q && (k === 'perfil' ? q.modos : q.motor) ? q : null; }
  function con(k, c) {
    var q = nuevo(k);
    if (q) { enganchar(k, q); return k === 'perfil' ? q.modos : q.motor; }
    if (window[DE[k][0]]) { if (!Z.MAL[k]) { Z.MAL[k] = true; window.dispatchEvent(new Event('pwa:update-available')); } }
    else if (!PIDE[k] && !Z.MAL[k]) PIDE[k] = window[DE[k][1]]().then(function () { PIDE[k] = null; repintar(); }, function () { PIDE[k] = null; Z.MAL[k] = true; repintar(); });
    if (c) Z.falta(c, k);
    return null;
  }
  function enganchar(k, q) {
    if (PUESTO[k] || !nuevo(k)) return; PUESTO[k] = true;
    if (k === 'pase') q.motor.escuchar(alPase);
    if (k === 'perfil') q.modos.enganchar({ toast: U.aviso, cambia: function () { repintar.apply(null, DE_PERFIL); } });
  }
  function pase() { return nuevo('pase') ? window.TG_PASE.motor : null; }
  function lengua() { return U.idioma(); }
  function hoyIso() { return fechaCanaria().iso; }
  function ancho(o) { return bt({ cls: 'mv-anc' + (o.cls ? ' ' + o.cls : ''), 'data-op': o.id, 'data-k': 'an-' + o.id, toque: o.f }, [h('span', { cls: 'r' }, ic(o.i)), h('span', { cls: 't' }, [o.t, o.s ? h('small', { txt: o.s }) : null]), o.sin ? null : ic(o.fl || 'chevron-right', 'mo-fl')]); }
  /* una foto con su nombre: el de lo que enseña. arr: el letrero arriba, si lo que se ve esta abajo */
  function conFoto(o) {
    return bt({ cls: 'mo-ft' + (o.arr ? ' arr' : ''), 'data-op': o.id, 'data-k': 'ft-' + o.id, toque: o.f }, [h('img', { src: G.foto(o.p), alt: '', width: 460, height: 520, loading: 'lazy', style: o.arr ? 'object-position:50% 100%' : null }), h('span', {}, [o.t, o.s ? h('small', { txt: o.s }) : null]), h('i', { cls: 'v ir', 'aria-hidden': 'true' }, ic('arrow-up-right'))]);
  }
  /* la placa verde (o morada) con su filete: el pasaporte, el tesoro y la coleccion de oro */
  function placa(cls, ks) { return h('section', { cls: 'mv-pla' + (cls ? ' ' + cls : '') }, h('div', { cls: 'in' }, ks)); }
  /* un anillo con lo que se lleva hecho: n de m. El dibujo es decorado; lo dice el texto de al lado */
  function anillo(n, m, txt) {
    var R = 42, L = 2 * Math.PI * R, p = m ? Math.min(1, n / m) : 0;
    return h('div', { cls: 'mv-ani', 'aria-hidden': 'true' }, [SVG('svg', { viewBox: '0 0 100 100' }, [SVG('circle', { cx: 50, cy: 50, r: R, 'class': 'fo' }), p ? SVG('circle', { cx: 50, cy: 50, r: R, 'class': 'va', 'stroke-dasharray': (L * p).toFixed(1) + ' ' + L.toFixed(1), transform: 'rotate(-90 50 50)' }) : null]), h('b', { txt: txt })]);
  }
  /* un nombre con una palabra muy larga («Nordmazedonien»), en letra mas pequeña */
  function larga(s) { return s.split(/[\s-]+/).some(function (x) { return x.length > 12; }); }
  /* una ficha de Tenerife, abierta en el mapa; la pagina se cierra, como al tocar un lugar en las demas */
  function abreLugar(p) { return function () { U.abrirLugar(p.id); }; }
  function anadeFavoritos(ps) {
    var F = window.AppFavorites, ya = F.list(), n = ps.map(function (p) { return p.id; }).filter(function (id) { return ya.indexOf(id) < 0; });
    if (n.length) F.replaceAll(ya.concat(n)); U.aviso(n.length ? T('mdFavN', { n: n.length }) : T('mdFavYa'));
  }
  /* ══ 16 · EL PASE Y LAS RUTAS ══════════════════════════════════════════════════════════════════════════════════════ */
  var DIB_R = { teide: 'mountain-snow', anaga: 'trees', teno: 'mountain', norte: 'tree-palm', vino: 'grape', sur: 'sun', este: 'landmark', oeste: 'waves' };
  var COL_R = { teide: '#C2314A', anaga: '#13795B', teno: '#A8500F', norte: '#2460A7', vino: '#7C2C90', sur: '#B97A00', este: '#0B7A8C', oeste: '#4A4FC4' };
  /* la foto de cada ruta es de una de sus paradas; «El norte» y «La ruta del vino» no tienen: abre su mapa */
  var FOTO_R = { teide: 'teide', anaga: 'ciudad-laguna', teno: 'masca', sur: 'el-medano', este: 'teresitas', oeste: 'nucleo-los-gigantes' };
  var EN_PARADA = 15;   // minutos que se cuentan en cada parada para decir a que hora se acaba: se dice en la frase
  function PT(k, v) { return window.TG_PASE.texto(k, v); }   // los textos del «Pase» son de modulos/pase.js
  function nomR(m, r) { return PT('paseRuta_' + r.id); }
  function nomLengua() { var c = { zh: 'zh-Hans', zht: 'zh-Hant' }[lengua()] || lengua(); try { var n = new Intl.DisplayNames([G.loc()], { type: 'language' }).of(c); return n.charAt(0).toLocaleUpperCase(G.loc()) + n.slice(1); } catch (e) { return c.toUpperCase(); } }
  function medR(m, r) { var P = m.paradas(r), q = m.medidas(r); return guion([T('mvNParadas', { n: P.length }), q ? kmR(q.m) : '', q ? G.dura(q.s / 60) : '']); }
  function irA(v, d) { return function () { ver(v, d); }; }
  /* «COMO LLEGAR», con la regla de la nota 164: a lo cerrado no se da, y el coche va hasta donde se deja. La saben comoLlegar() y cochePunto(),
     de index.html. Con uno de antes de esa nota no estan, y se mira solo si consta como cerrado */
  function llega(p) { if (!p) return {}; if (typeof comoLlegar === 'function') return comoLlegar(p); return p.estado === 'cerrado' ? { no: T(G.pero(p)), fuente: p.fuente } : {}; }
  function seDeja(p) { return typeof cochePunto === 'function' ? cochePunto(p) : p; }
  /* lo que hay que saber antes de ir, y donde mirarlo: como en «Mi dia» y en A→B */
  function avisoLlegar(p) { var x = llega(p), t = x.no || x.nota; return t ? h('div', { cls: 'mo-nota mal mo-llega', role: 'note' }, [ic('triangle-alert'), h('p', {}, [G.limpio(t) + ' ', x.fuente ? h('a', { cls: 'mo-lnk2', href: x.fuente, target: '_blank', rel: 'noopener noreferrer', txt: tx('routeCorteFuente') }) : null])]) : null; }
  function llegarA(m, p) { if (llega(p).no) return null; var q = seDeja(p); return { id: 'llegar', i: 'navigation', t: T('mvLlegar'), s: m.nombre(p), u: m.comoLlegar(q.lat, q.lng, 'd') }; }
  /* lo de hoy que conviene mirar: cierres, reservas, avisos oficiales, el mar y las carreteras cortadas (TG_MODOS.hoy.revisa). Lo que es
     igual en todas las paradas va una vez, arriba; lo de cada una, en su sitio */
  function deHoy(P) {
    var L = P.map(function (p) { return M.hoy.revisa(p).filter(function (x) { return x[0] !== 'bien'; }); }), esta = function (l, x) { return l.some(function (y) { return y[1] === x[1]; }); };
    var todas = P.length > 1 ? L[0].filter(function (x) { return L.every(function (l) { return esta(l, x); }); }) : [];
    return { todas: todas, de: L.map(function (l) { return l.filter(function (x) { return !esta(todas, x); }); }) };
  }
  function etis(l) { return l.length ? h('span', { cls: 'chs' }, l.map(function (x) { return h('span', { cls: 'mo-eti ' + x[0] }, [ic(x[2]), x[1]]); })) : null; }
  function paraTodas(l, k) { return l.length ? bt({ cls: 'mo-nota mal mv-hoy', 'data-op': 'hoy', 'data-k': 'hoy', toque: irA('avisos') }, [ic(l[0][2]), h('p', {}, [h('strong', { txt: T(k) }), h('small', { txt: l.map(function (x) { return x[1]; }).join(' · ') })]), ic('chevron-right', 'mo-fl')]) : null; }
  function kmR(m) { return G.num(Math.round(m / 1000)) + '\u00a0' + tx('unidadKm'); }

  /* la ruta que se quedo a medias, arriba del pase, de las rutas y de la suya. La que esta en marcha tiene su barra (barra(), abajo) */
  function sigue(c, m, r) {
    var g = m && !m.marcha() ? m.medias() : null; if (!g || r && g.r !== r) return false;
    c.appendChild(h('section', { cls: 'mo-tj mv-med' }, [h('div', { cls: 'cab' }, [h('span', { cls: 'r' }, ic('pause')), h('h2', { txt: PT('paseMedias') })]), h('p', { txt: PT('paseMediasTxt', { r: nomR(m, g.r), i: g.van, n: g.P.length }) }),
      chips([{ id: 'seguir', i: 'play', t: PT('paseSeguir'), si: true, f: retomar }, { id: 'olvidar', i: 'x', t: PT('paseTerminar'), f: function () { m.olvidar(); U.aviso(T('mvOlvidada')); pintar(false); } }], 'dos')]));
    return true;
  }
  function retomar() { var m = pase(); if (m && m.seguir()) ver('marcha'); }

  PINTA.pase = function (c) {
    var m = con('pase'), n = m ? m.hechas().length : 0;
    c.appendChild(intro({ t: T('paseTitulo'), x: T('mvPaseX'), foto: 'roques-garcia', j: 'gorra' }));
    sigue(c, m);
    c.appendChild(h('div', { cls: 'mo-dos-f mv-cua' }, [conFoto({ id: 'rutas', p: 'roques-garcia', t: T('mvRutasC'), f: irA('rutas') }), conFoto({ id: 'horizonte', p: 'nucleo-los-gigantes', arr: true, t: T('mvHorizonte'), f: irA('mirar') })]));
    c.appendChild(ops([{ id: 'narradas', i: 'headphones', t: T('mvRutas'), s: T('mvRutasS'), f: irA('rutas') }, { id: 'tesoro', i: 'compass', t: T('mvTesoro'), s: n ? T('mvVan', { i: n, m: m.tesoro.paradas.length }) : T('mvTesoroS'), f: irA('tesoro') },
      { id: 'mirar', i: 'binoculars', t: T('mvQueVeo'), s: T('mvQueVeoS'), f: irA('mirar') }]));
    c.appendChild(pie({ t: T('mvComoPase'), i: 'circle-help', f: irA('como') }));
  };

  /* como funciona cada cosa: los mismos pasos de la leyenda del panel de siempre (TG_PASE.motor.como) */
  PINTA.como = function (c, p) {
    c.appendChild(intro({ t: T('mvComoPase'), liso: true })); var m = con('pase', c); if (!m) return;
    [['rutas', 'headphones', T('mvRutas')], ['tesoro', 'compass', T('mvTesoro')], ['hz', 'binoculars', T('mvQueVeo')]].forEach(function (q) {
      var L = m.como[q[0]], d = h('details', { cls: 'mo-tj des mv-com' }, [h('summary', {}, [ic(q[1]), h('span', { txt: q[2] })]), h('ol', { cls: 'mv-pas' }, L.pasos.map(function (k) { return h('li', { txt: k === 'paseComoRutas4' ? T('mvComoMapa') : PT(m.variante(k)) }); })), L.nota ? h('p', { txt: PT(L.nota) }) : null]);
      if ((p.q || 'rutas') === q[0]) d.open = true; c.appendChild(d);
    });
    c.appendChild(nota(T('mvGratis'), 'ticket'));
  };

  PINTA.rutas = function (c) {
    c.appendChild(intro({ t: T('mvRutas'), x: T('mvRutasX'), foto: 'teide', j: 'gorra' })); var m = con('pase', c); if (!m) return;
    sigue(c, m);
    var R = {}; m.rutas.forEach(function (r) { R[r.id] = r; });
    c.appendChild(h('div', { cls: 'mo-dos-f mv-cua alta' }, ['teide', 'teno'].map(function (id) { var q = m.medidas(R[id]); return conFoto({ id: 'r-' + id, p: FOTO_R[id], t: nomR(m, R[id]), s: guion([T('mvNParadas', { n: m.paradas(R[id]).length }), q ? kmR(q.m) : '']), f: irA('ruta', { id: id }) }); })));
    var J = [], de = []; m.rutas.forEach(function (r) { m.paradas(r).forEach(function (p) { J.push(p); de.push(r.id); }); }); var Y = deHoy(J), av = paraTodas(Y.todas, 'mvEnTodaIsla'); if (av) c.appendChild(av);
    c.appendChild(lista(['anaga', 'norte', 'vino', 'sur', 'este', 'oeste'].map(function (id) {
      var r = R[id], l = []; Y.de.forEach(function (x, i) { if (de[i] === id) x.forEach(function (y) { if (!l.some(function (z) { return z[1] === y[1]; })) l.push(y); }); });
      return fila({ k: 'r-' + id, id: 'r-' + id, i: DIB_R[id], t: nomR(m, r), s: medR(m, r), e: etis(l.slice(0, 2)), f: irA('ruta', { id: id }) });
    })));
    c.appendChild(ayuda(T('mvSoloCoche')));
    c.appendChild(pie({ t: T('mvVerOcho'), i: 'map', f: ochoAlMapa }));
  };
  /* las ocho a la vez en el mapa: cada una con su color y su letrero; al tocar una, su pagina */
  function corta(r) { return T('mvCortas').split('·')[['teide', 'anaga', 'teno', 'norte', 'vino', 'sur', 'este', 'oeste'].indexOf(r.id)]; }
  function ochoAlMapa() {
    var m = pase(); if (!m) return;
    Z.alMapa({ t: T('mvOcho'), s: T('mvToqueRuta'), lineas: m.rutas.map(function (r) { var P = m.paradas(r), q = m.trazado(r, P); return { pts: q ? q.c : P.map(function (p) { return [p.lat, p.lng]; }), c: COL_R[r.id], recta: !q, f: irA('ruta', { id: r.id }) }; }),
      ps: m.rutas.map(function (r) { var P = m.paradas(r), p = P[Math.floor(P.length / 2)]; return { lat: p.lat, lng: p.lng, otras: P.filter(function (x) { return x !== p; }).map(function (x) { return [x.lat, x.lng]; }), i: DIB_R[r.id], t: corta(r), a: nomR(m, r), cls: 'mv-r r-' + r.id, f: irA('ruta', { id: r.id }) }; }) });
  }

  /* la portada de una pagina con foto: la foto entera, y encima lo que es */
  function portada(o) {
    return h('div', { cls: 'mv-por' + (o.arr ? ' arr' : '') }, [h('img', { src: G.foto(o.p), alt: '', width: 460, height: 520 }), h('div', { cls: 'tx' }, [h('p', { cls: 'k', txt: o.k }), h('h1', { tabindex: '-1' }, h('span', { txt: o.t })), o.s ? h('p', { cls: 's', txt: o.s }) : null])]);
  }
  
  /* a que hora se acaba si se sale ahora, y si para entonces ya es de noche: las horas del sol son las de toda la app (TGO_SOL) */
  function aQueHora(s, n) {
    var ya = Date.now(), sol = window.TGO_SOL, fin = ya + s * 1000 + n * EN_PARADA * 60000; if (!sol) return null;
    if (sol.noche(ya)) return nota(T('mvDeNoche', { h: U.hora(sol.sale(ya)) }), 'moon', 'mal');
    var p = sol.pone(ya); return fin > p ? nota(T('mvTarde', { h: U.hora(fin), p: U.hora(p) }), 'sunset', 'mal') : nota(T('mvATiempo', { h: U.hora(fin), p: U.hora(p) }), 'sunset');
  }

  var OYE = null;   // la parada que se esta oyendo desde la lista, sin la ruta en marcha
  function oir(p) { return function () { var m = pase(); if (OYE === p.id) { m.callar(); return; } if (m.leer(p, function () { if (OYE === p.id) { OYE = null; repintar('ruta'); } })) { OYE = p.id; repintar('ruta'); } }; }
  PINTA.ruta = function (c, p) {
    var m = con('pase'), r = m && m.ruta(p.id);
    if (!m) { c.appendChild(intro({ t: T('mvRutas'), foto: 'teide', j: 'gorra' })); con('pase', c); return; }
    if (!r) { volver(); return; }
    var P = m.paradas(r), n = P.length, q = m.medidas(r), dir = p.dir || 1, Q = dir > 0 ? P : P.slice().reverse(), K = m.marcha(), esta = K && !K.fin && K.r === r, g = K ? null : m.medias(), medias = g && g.r === r, voz = m.hayVoz(lengua());
    var de = PT('paseDeA', { a: m.nombre(Q[0]), b: m.nombre(Q[n - 1]) }), x = PT('paseConducir');
    if (FOTO_R[r.id]) { c.appendChild(portada({ p: FOTO_R[r.id], k: T('mvRutaNarrada'), t: nomR(m, r), s: de })); c.appendChild(G.dicho(x, 'gorra')); }
    else c.appendChild(intro({ t: nomR(m, r), x: x, foto: 'teide', j: 'gorra' }));
    sigue(c, m, r);
    var tr = m.trazado(r, P), mapa = G.mini(Q, null, { c: tr && tr.c }); mapa.classList.add('mv-map'); c.appendChild(mapa);
    c.appendChild(h('div', { cls: 'mv-tres' }, [[T('mvParadas', { n: n }), n], [T('mvDeCarretera'), q ? kmR(q.m) : '–'], [T('mvDeCoche'), q ? G.dura(q.s / 60) : '–']].map(function (y) { return h('div', {}, [h('b', { txt: String(y[1]) }), h('small', { txt: y[0] })]); })));
    if (q && !esta) c.appendChild(aQueHora(q.s, n));
    c.appendChild(ops([{ id: 'sentido', i: 'arrow-up-down', t: T('mvSentido'), s: T('mvEmpiezaEn', { p: m.nombre(Q[0]) }), f: function () { p.dir = -dir; pintar(false); } },
      { id: 'voz', i: 'headphones', t: T('mvVoz'), s: voz ? T('mvProbar', { l: nomLengua() }) : T('mvSinVozC'), f: function () { if (!m.decir([{ txt: T('mvPrueba'), lg: lengua() }])) U.aviso(PT('paseSinVoz')); } },
      { id: 'antes', i: 'triangle-alert', t: T('mvAntes'), s: T('mvAntesS'), f: irA('carreteras') }]));
    c.appendChild(h2(T('mvLasParadas'))); var Y = deHoy(Q), av = paraTodas(Y.todas, 'mvEnTodaRuta'); if (av) c.appendChild(av);
    c.appendChild(paradas(m, r, Q, { ab: p.ab, hoy: Y.de, voz: voz && !esta, alTocar: function (s) { p.ab = p.ab === s.id ? null : s.id; pintar(false); } }));
    c.appendChild(ops([llegarA(m, Q[0]),
      { id: 'midia', i: 'calendar-days', t: T('mvAMiDia'), s: T('mvAMiDiaS'), f: function () { M.dia.usar(Q); } },
      { id: 'fav', i: 'heart', t: T('mdAFavoritos'), s: T('mvFavS'), f: function () { anadeFavoritos(P); } }]));
    c.appendChild(ayuda(PT(m.apagada() ? 'paseVozNotaApp' : 'paseVozNota') + (voz ? '' : ' ' + PT('paseSinVoz'))));
    c.appendChild(h('p', { cls: 'mo-ayu fuente', txt: PT('paseCarretera') }));
    c.appendChild(pie(esta ? { t: T('mvVolverRuta'), i: 'headphones', f: irA('marcha') } : medias ? { t: PT('paseSeguir'), i: 'play', f: retomar } : { t: PT('paseEmpezar'), i: 'play', f: function () { empezar(m, r, p.dir); } }));
  };
  /* con otra ya en marcha, se pregunta: la nueva la cambia por la de antes */
  function empezar(m, r, dir) {
    var K = m.marcha(), ya = function () { cerrarHoja(); OYE = null; if (m.empezar(r, dir)) ver('marcha'); };
    if (K && !K.fin && K.r !== r) { hoja(T('mvOtraEnMarcha'), [h('p', { txt: T('mvOtraEnMarchaX', { r: nomR(m, K.r) }) })], [bt({ cls: 'mo-no', 'data-op': 'volver', txt: T('mvVolverRuta'), toque: function () { cerrarHoja(); ver('marcha'); } }), bt({ cls: 'mo-si', 'data-op': 'empezar', txt: PT('paseEmpezar'), toque: ya })]); return; }
    ya();
  }
  /* las paradas de una ruta. Al tocar una se abre lo que se cuenta de ella. o.est: como va cada una, con la ruta en marcha */
  function paradas(m, r, Q, o) {
    return h('ol', { cls: 'mv-par' }, Q.map(function (s, i) {
      var ab = o.ab === s.id, l = ab ? M.hoy.revisa(s) : [], mal = o.hoy ? o.hoy[i] : [], e = o.est ? o.est(s) : '', d = ab ? m.texto(s) : null, av = ab ? G.limpio(m.aviso(s)) : '';
      return h('li', { cls: (ab ? 'ab ' : '') + e }, [h('div', { cls: 'f' }, [bt({ cls: 'b', 'data-k': 'p-' + s.id, 'aria-expanded': o.alTocar ? String(ab) : null, toque: function () { (o.alTocar || o.toca)(s); } }, [h('span', { cls: 'n' }, e === 'hecha' ? ic('check') : String(i + 1)), h('span', { cls: 't' }, [h('strong', { txt: m.nombre(s) }), o.sub && o.sub(s) ? h('small', { txt: o.sub(s) }) : null, ab ? null : etis(mal)])]),
        o.voz ? bt({ cls: 'mo-ib', 'data-k': 'oir-' + s.id, 'aria-label': OYE === s.id ? PT('paseParar') : PT('paseEscuchar', { x: m.nombre(s) }), 'aria-pressed': String(OYE === s.id), toque: oir(s) }, ic(OYE === s.id ? 'square' : 'play')) : null]),
        ab ? h('div', { cls: 'mas' }, [etis(l), d ? h('p', { txt: d.txt, lang: d.lg !== lengua() ? d.lg : null }) : null, av ? h('p', { cls: 'av', txt: av }) : null, chips([{ id: 'mapa', i: 'map', t: T('modoVerEnMapa'), f: abreLugar(s) }])]) : null]);
    }));
  }

  /* ══ LA RUTA EN MARCHA ═════════════════════════════════════════════════════════════════════════════════════════════
     Lo que cambia cada segundo (la distancia, la frase que suena, donde se va) se retoca en su sitio; la pagina solo se pinta otra
     vez cuando cambia de estado (FIRMA) */
  var FIRMA = '';
  function estadoGps(K) { return K.fin ? '' : K.gpsNo ? 'no' : !K.pos ? 'espera' : K.pos.acc > 200 ? 'gruesa' : 'bien'; }
  function firma() {
    var m = pase(), K = m && m.marcha(), v = m && m.voz(); if (!K) return m && m.medias() ? 'medias' : '';
    return [K.r.id, K.fin, K.nativa, estadoGps(K), K.i, K.ult, K.est.join(), K.voz, v.habla, v.pausa, v.cola ? v.cola.length : 0].join('|');
  }
  /* lo que suena, frase a frase: las ya dichas, la de ahora y las que faltan. Sin minutos: la voz es la del movil, y no se sabe lo que
     tardara */
  function frasesDe(v) { return v.cola ? h('div', { cls: 'fr', 'aria-hidden': 'true' }, v.cola.map(function (x, i) { return h('i', { cls: i < v.k ? 'ya' : i === v.k ? 'va' : '', style: 'flex-grow:' + Math.max(8, x.txt.length) }); })) : null; }
  function retocar() {
    var m = pase(), K = m && m.marcha(), P = Z.panel(), v = m && m.voz(); if (!K) return;
    P.querySelectorAll('.mv-rep .fr i').forEach(function (e, i) { e.className = i < v.k ? 'ya' : i === v.k ? 'va' : ''; });
    P.querySelectorAll('.mv-txt [data-f]').forEach(function (e) { e.classList.toggle('va', !!v.cola && +e.getAttribute('data-f') === v.k); });
    var d = P.querySelector('.mv-prox .d'), t = distancia(m, K); if (d && d.textContent !== t) d.textContent = t;
    var yo = P.querySelector('.mv-map .yo'); if (yo && K.pos) { var q = G.px(K.pos); yo.setAttribute('cx', q[0].toFixed(1)); yo.setAttribute('cy', q[1].toFixed(1)); }
  }
  /* por la carretera de la ruta; si se esta lejos de ella, en linea recta, y se dice */
  function distancia(m, K) { var f = K.pos && K.pos.acc <= 1500 && !K.fin ? m.falta() : null; return f ? guion([PT('paseA', { d: m.distTxt(f.d) }), f.recta ? T('mhRectaCorta').toLocaleLowerCase(G.loc()) : '']) : ''; }
  /* el texto de la parada, a trozos: con la voz, se ve por donde va */
  function textoVivo(m, p, v) {
    var l = v.cola ? v.cola.map(function (x, i) { return { t: x.txt, l: x.lg, i: i }; }) : m.partes(p).map(function (x) { return { t: x.txt, l: x.lg, i: -1 }; });
    return h('div', { cls: 'mo-tj mv-txt' }, h('p', {}, l.reduce(function (a, x) { a.push(h('span', { 'data-f': x.i, cls: x.i === v.k && v.cola ? 'va' : '', lang: x.l !== lengua() ? x.l : null, txt: x.t }), ' '); return a; }, [])));
  }

  PINTA.marcha = function (c, p) {
    var m = con('pase'); if (!m) { c.appendChild(intro({ t: T('mvAudio'), foto: 'teide', j: 'gorra' })); con('pase', c); return; }
    FIRMA = firma(); var K = m.marcha(), v = m.voz();
    if (!K) { sinMarcha(c, m); return; }
    var n = K.P.length, nat = K.nativa, gps = estadoGps(K), prox = !K.fin && K.i >= 0 ? K.P[K.i] : null, ult = K.ult >= 0 ? K.P[K.ult] : null, cual = ult || prox, k = K.P.indexOf(cual), voz = m.hayVoz(lengua()), van = K.est.filter(function (x) { return x === 'hecha'; }).length;
    c.appendChild(intro({ t: K.fin ? T('mvAcabada') : gps === 'no' ? T('mhSinGps') : v.pausa ? T('mvEnPausa') : T('mvAudio'),
      x: K.fin ? T('mvAcabadaX', { i: van, n: n }) : gps === 'no' ? PT('paseGpsNo') : gps === 'espera' ? PT('paseEsperaGps') : gps === 'gruesa' ? PT('paseImprecisa', { m: m.distTxt(K.pos.acc) }) : T('mvAudioX'), foto: FOTO_R[K.r.id] || 'teide', j: 'gorra' }));
    /* lo que suena */
    if (cual) c.appendChild(h('section', { cls: 'mo-tj mv-rep' + (v.habla ? ' on' : '') }, [
      h('div', { cls: 'arr' }, [U.FOTOS[cual.id] ? h('img', { src: G.foto(cual.id), alt: '', width: 460, height: 520 }) : h('span', { cls: 'e', 'aria-hidden': 'true', txt: cual.emoji || '📍' }), h('div', { cls: 't' }, [h('h2', { txt: m.nombre(cual) }), h('small', { txt: guion([T('mvParadaN', { i: k + 1, n: n }), nomR(m, K.r)]) })])]),
      frasesDe(v),
      voz ? h('div', { cls: 'bot' }, [bt({ cls: 'mo-ib', 'data-op': 'repetir', 'data-k': 'repetir', 'aria-label': PT('paseRepetir'), disabled: !ult, toque: m.repetir }, ic('rotate-ccw')),
        nat ? bt({ cls: 'gr', 'data-op': 'voz', 'data-k': 'gr', 'aria-label': K.voz ? PT('pasePausar') : PT('paseVozSi'), toque: m.vozSi }, ic(K.voz ? 'pause' : 'play'))
          : bt({ cls: 'gr', 'data-op': 'pausa', 'data-k': 'gr', 'aria-label': v.habla ? T('mvPausar') : v.pausa ? T('mvSeguirAqui') : T('mvOirOtra'), disabled: !v.habla && !v.pausa && !ult, toque: v.habla ? m.pausa : v.pausa ? m.sigue : m.repetir }, ic(v.habla ? 'pause' : 'play')),
        nat ? h('span', { cls: 'mo-ib' }) : bt({ cls: 'mo-ib', 'data-op': 'voz', 'data-k': 'voz', 'aria-label': K.voz ? PT('pasePausar') : PT('paseVozSi'), 'aria-pressed': String(!!K.voz), toque: m.vozSi }, ic(K.voz ? 'volume-2' : 'volume-x'))]) : null,
      !voz ? h('p', { txt: PT('paseSinVoz') }) : !K.voz ? h('p', { txt: T('mvVozNo') }) : null]));
    if (ult && (p.tx || !voz || !K.voz)) c.appendChild(textoVivo(m, ult, v));
    if (K.fin) { acabada(c, m, K); return; }
    /* la que viene */
    if (prox) c.appendChild(h('section', { cls: 'mo-tj mv-prox' }, [h('div', { cls: 'cab' }, [h('div', { cls: 't' }, [h('small', { txt: PT('paseProxima') }), h('h2', { txt: m.nombre(prox) }), h('p', { cls: 'd', txt: distancia(m, K) })]), h('span', { cls: 'n', 'aria-hidden': 'true', txt: String(K.i + 1) })]),
      chips([{ id: 'aqui', i: 'map-pin', t: PT('paseEstoyAqui'), f: m.aqui }, { id: 'saltar', i: 'skip-forward', t: PT('paseSaltar'), f: m.saltar }], 'dos')]));
    if (prox && K.auto && K.dir < 0 && K.ult < 0) c.appendChild(ayuda(T('mvPorCerca', { p: m.nombre(prox) })));   // no es la que decia la lista
    var tr = K.tr, mapa = G.mini(K.P, null, { c: tr && tr.c, cls: function (i) { return K.est[i] || (i === K.i ? 'prox' : ''); }, yo: K.pos }); mapa.classList.add('mv-map'); c.appendChild(mapa);
    c.appendChild(ops([ult ? { id: 'ficha', i: 'book-open', t: p.tx ? T('mvCerrarFicha') : T('mvLeerFicha'), s: m.nombre(ult), f: function () { p.tx = !p.tx; pintar(false); } } : null,
      { id: 'luego', i: 'clock', t: T('mvLuego'), s: T('mvLuegoS'), f: function () { m.dejar(); ver('ruta', { id: K.r.id }); U.aviso(T('mvGuardada')); } },
      { id: 'terminar', i: 'x', t: T('mvTerminar'), s: T('mvTerminarS'), f: function () { terminar(m, K); } },
      nat && prox ? llegarA(m, prox) : null]));
    c.appendChild(h2(T('mvElegirParada')));
    c.appendChild(paradas(m, K.r, K.P, { est: function (s) { var i = K.P.indexOf(s); return K.est[i] || (i === K.i ? 'prox' : ''); }, sub: function (s) { var e = K.est[K.P.indexOf(s)]; return e === 'hecha' ? T('mvContada') : e === 'saltada' ? T('mvSaltada') : ''; }, toca: function (s) { p.tx = false; m.contar(K.P.indexOf(s)); } }));
    var pa = nat ? (gps === 'no' || gps === 'gruesa' ? '' : PT('pasePantallaApp')) : PT(m.sinLuz() ? 'pasePantallaNo' : 'pasePantalla'); if (pa) c.appendChild(nota(pa, 'smartphone', !nat && m.sinLuz() ? 'mal' : ''));
    c.appendChild(ayuda(PT('paseConducir')));
    /* el boton grande, segun el momento */
    c.appendChild(pie(!voz || gps === 'no' && !v.habla && !v.pausa ? { t: PT('paseEstoyAqui'), i: 'map-pin', f: m.aqui, no: !prox } : nat ? { t: K.voz ? PT('pasePausar') : PT('paseVozSi'), i: K.voz ? 'pause' : 'play', f: m.vozSi } : v.habla ? { t: T('mvPausar'), i: 'pause', f: m.pausa } : v.pausa ? { t: T('mvSeguirAqui'), i: 'play', f: m.sigue } : ult ? { t: T('mvOirOtra'), i: 'rotate-ccw', f: m.repetir } : { t: PT('paseEstoyAqui'), i: 'map-pin', f: m.aqui, no: !prox }));
  };
  function terminar(m, K) {
    hoja(T('mvTerminarT'), [h('p', { txt: T('mvTerminarX') })], [bt({ cls: 'mo-no', 'data-op': 'luego', txt: T('mvLuego'), toque: function () { cerrarHoja(); m.dejar(); ver('ruta', { id: K.r.id }); U.aviso(T('mvGuardada')); } }), bt({ cls: 'mo-si', 'data-op': 'si', txt: PT('paseTerminar'), toque: function () { cerrarHoja(); m.terminar(); ver('rutas'); } })]);
  }
  /* se acabo: lo que se ha contado, y lo que se puede hacer ahora. La de Teno termina en Garachico, donde esta el tesoro */
  function acabada(c, m, K) {
    var gara = K.r.id === 'teno' && K.ult >= 0 && K.P[K.ult].id === 'ciudad-garachico', salir = function () { m.terminar(); ver('rutas'); };
    if (gara) c.appendChild(nota(PT('paseIrTesoro'), 'compass'));
    c.appendChild(ops([gara ? { id: 'tesoro', i: 'compass', t: T('mvTesoro'), s: T('mvTesoroS'), f: function () { m.terminar(); Z.dentroDe(['pase'], 'tesoro'); } } : null, { id: 'fav', i: 'heart', t: T('mdAFavoritos'), s: T('mvFavS'), f: function () { anadeFavoritos(K.P); } }, { id: 'visitas', i: 'flag', t: T('mvVisitas'), s: T('mvVisitasS'), f: function () { m.terminar(); ver('visitas'); } }]));
    c.appendChild(h2(T('mvLasParadas')));
    c.appendChild(paradas(m, K.r, K.P, { est: function (s) { return K.est[K.P.indexOf(s)] || ''; }, sub: function (s) { return K.est[K.P.indexOf(s)] === 'hecha' ? T('mvContada') : T('mvSaltada'); }, toca: function (s) { m.leer(s); } }));
    c.appendChild(pie({ t: T('mvOtraRuta'), i: 'headphones', f: salir }));
  }
  /* no hay ninguna en marcha: la que se quedo a medias, o ninguna */
  function sinMarcha(c, m) {
    var g = m.medias(), cual;
    if (!g) { c.appendChild(intro({ t: T('mvAudio'), x: T('mvNoHay'), foto: 'teide', j: 'gorra' })); c.appendChild(pie({ t: T('mvVerRutas'), i: 'headphones', f: irA('rutas') })); return; }
    cual = g.ult >= 0 ? g.P[g.ult] : g.P[Math.max(0, g.i)];
    c.appendChild(intro({ t: T('mvRetomar'), x: PT('paseMediasTxt', { r: nomR(m, g.r), i: g.van, n: g.P.length }), foto: FOTO_R[g.r.id] || 'teide', j: 'gorra' }));
    c.appendChild(h('section', { cls: 'mo-tj mv-rep' }, h('div', { cls: 'arr' }, [U.FOTOS[cual.id] ? h('img', { src: G.foto(cual.id), alt: '', width: 460, height: 520 }) : h('span', { cls: 'e', 'aria-hidden': 'true', txt: cual.emoji || '📍' }), h('div', { cls: 't' }, [h('h2', { txt: nomR(m, g.r) }), h('small', { txt: T('mvUltima', { p: m.nombre(cual) }) })])])));
    c.appendChild(ops([{ id: 'principio', i: 'rotate-ccw', t: T('mvPrincipio'), s: T('mvPrincipioS'), f: function () { m.olvidar(); empezar(m, g.r); } }, { id: 'ver', i: 'route', t: T('mvLasParadas'), s: nomR(m, g.r), f: irA('ruta', { id: g.r.id }) }, { id: 'terminar', i: 'x', t: PT('paseTerminar'), s: T('mvTerminarS'), f: function () { m.olvidar(); ver('rutas'); } }]));
    c.appendChild(pie({ t: PT('paseSeguir'), i: 'play', f: retomar }));
  }

  /* LA BARRA DE LA RUTA, encima de la de abajo, en cualquier otra pagina: lo que viene y la vuelta. Ocupa sitio de verdad: sube con
     ella lo que se apoya en la barra (--mo-barra) */
  var BA = null;
  function barra() {
    var m = pase(), K = m && m.marcha(), si = !!(K && activo() && !Z.viendo('marcha')), v = si && m.voz();
    H.classList.toggle('mv-ruta', si); if (!si) { if (BA) { BA.remove(); BA = null; } return; }
    var prox = !K.fin && K.i >= 0 ? K.P[K.i] : null, t = K.fin ? T('mvAcabada') : v.habla && K.ult >= 0 ? m.nombre(K.P[K.ult]) : nomR(m, K.r), s = K.fin ? nomR(m, K.r) : v.habla ? T('mvSuena') : prox ? guion([PT('paseProxima') + ': ' + m.nombre(prox), distancia(m, K)]) : '', f = [t, s, v.habla, v.pausa, K.voz, K.nativa, S.modo, lengua()].join('|');
    if (BA && BA.f === f) return; var foco = BA && BA.contains(D.activeElement) ? D.activeElement.getAttribute('data-op') : null;
    var nu = h('div', { id: 'mv-barra', cls: v.habla ? 'on' : '', role: 'region', 'aria-label': T('mvEnMarcha') }, h('div', { cls: 'pi' }, [bt({ cls: 'ir', 'data-op': 'barra', toque: function () { if (Z.abierto()) ver('marcha'); else { U.cerrarPaneles(); Z.dentroDe(['pase', 'rutas'], 'marcha'); } } }, [h('span', { cls: 'on3', 'aria-hidden': 'true' }, [h('i'), h('i'), h('i')]), h('span', { cls: 't' }, [h('strong', { txt: t }), h('small', { txt: s })])]),
      K.fin ? null : K.nativa || !v.habla && !v.pausa ? bt({ cls: 'mo-ib', 'data-op': 'barra-voz', 'aria-label': K.voz ? PT('pasePausar') : PT('paseVozSi'), 'aria-pressed': String(!!K.voz), toque: m.vozSi }, ic(K.voz ? 'volume-2' : 'volume-x')) : bt({ cls: 'mo-ib', 'data-op': 'barra-pausa', 'aria-label': v.habla ? T('mvPausar') : T('mvSeguirAqui'), toque: v.habla ? m.pausa : m.sigue }, ic(v.habla ? 'pause' : 'play'))]));
    nu.f = f; if (BA) BA.replaceWith(nu); else D.body.appendChild(nu); BA = nu; if (foco) { var e = BA.querySelector('[data-op="' + foco + '"]'); if (e) e.focus({ preventScroll: true }); }
  }
  /* el pase avisa (TG_PASE.motor.escuchar): la ruta ha cambiado, la voz va por otra frase, o el tesoro tiene posicion */
  function alPase(que) {
    if (que === 'tesoro') { alTesoro(); return; }
    barra();
    if (Z.viendo('marcha')) { if (firma() !== FIRMA) repintar('marcha'); else retocar(); }
    else if (que === 'marcha') repintar('pase', 'rutas', 'ruta');
  }

  /* ══ 17 · EL TESORO DE GARACHICO ═══════════════════════════════════════════════════════════════════════════════════
     La ubicacion solo se pide al tocar algo que la necesita; si el permiso ya estaba dado, se mira sola. Lo encontrado lo guarda
     modulos/pase.js */
  var COMP = null;   // la comprobacion que se esta haciendo: {i}
  function permisoUbi(si) { try { navigator.permissions.query({ name: 'geolocation' }).then(function (r) { if (r.state === 'granted') si(); }, function () {}); } catch (e) {} }
  function puntosT(m, he, i) { return h('div', { cls: 'pts', 'aria-hidden': 'true' }, m.tesoro.paradas.map(function (x, k) { return h('i', { cls: he.indexOf(x.id) >= 0 ? 'ya' : k === i ? 'va' : '' }); })); }
  function encontradas(m, he) { return he.length ? lista(m.tesoro.paradas.filter(function (x) { return he.indexOf(x.id) >= 0; }).map(function (x) { return fila({ i: 'check', rc: 'bien', t: x.nombre, s: PT('paseTesoroDato_' + x.id) }); })) : null; }
  function preguntaReinicio(m) {
    hoja(T('mvReiniciarT'), [h('p', { txt: T('mvReiniciarX') })], [bt({ cls: 'mo-no', 'data-op': 'no', txt: T('mhCancelar'), toque: cerrarHoja }), bt({ cls: 'mo-si', 'data-op': 'si', txt: PT('paseTesoroOtraVez'), toque: function () { cerrarHoja(); COMP = null; m.reiniciar(); ver('tesoro'); pintar(false); } })]);
  }
  function reglas(m) { hoja(T('mvReglas'), [h('ol', { cls: 'mv-pas' }, m.como.tesoro.pasos.map(function (k) { return h('li', { txt: PT(m.variante(k)) }); }))]); }

  PINTA.tesoro = function (c) {
    c.appendChild(intro({ t: T('mvTesoro'), x: T('mvTesoroX'), foto: 'teide', j: 'gorra' })); var m = con('pase', c); if (!m) return;
    var he = m.hechas(), n = m.tesoro.paradas.length, i = m.pista(), g = m.tesoro.centro;
    c.appendChild(placa('', [ic(i < 0 ? 'trophy' : 'compass'), h('strong', { txt: 'Garachico' }), h('small', { txt: i < 0 ? PT('paseTesoroFin', { n: n }) : he.length ? T('mvVan', { i: he.length, m: n }) : T('mvTesoroS') }), puntosT(m, he, i)]));
    c.appendChild(ops([{ id: 'llegar', i: 'navigation', t: T('mvLlegar'), s: 'Garachico', u: m.comoLlegar(g.lat, g.lng, 'd') }, { id: 'reglas', i: 'circle-help', t: T('mvReglas'), s: T('mvReglasS'), f: function () { reglas(m); } },
      he.length ? { id: 'otravez', i: 'rotate-ccw', t: PT('paseTesoroOtraVez'), s: T('mvReiniciarS'), f: function () { preguntaReinicio(m); } } : U.lugar('ciudad-garachico') ? { id: 'pueblo', i: 'landmark', t: corto(U.lugar('ciudad-garachico')), s: T('mvVerFicha'), f: function () { U.abrirLugar('ciudad-garachico'); } } : null]));
    var l = encontradas(m, he); if (l) { c.appendChild(h2(T('mvEncontradas'))); c.appendChild(l); }
    c.appendChild(h('p', { cls: 'mo-ayu fuente', txt: PT('paseTesoroFuentes') }));
    c.appendChild(pie(i < 0 ? { t: T('mvVolverPase'), i: 'arrow-left', f: irA('pase') } : { t: he.length ? T('mvSeguirPista', { i: i + 1 }) : T('mvEmpezarT'), i: 'compass', f: irA('pista') }));
  };

  /* lo lejos que se esta, y si se acerca uno o se aleja: con la posicion encendida */
  function comoVa(m, t1, x) {
    if (t1.gpsNo) return { i: 'triangle-alert', cls: 'mal', t: PT(window.TGO_NATIVO ? 'paseGpsTesoroApp' : 'paseGpsTesoro') };
    if (!t1.pos) return t1.msg || !t1.calla ? { i: 'locate-fixed', t: t1.msg || PT('paseEsperaGps') } : null;
    var lejos = m.dist(t1.pos, m.tesoro.centro), d = m.dist(t1.pos, x); if (lejos > m.lejos) return { i: 'navigation', cls: 'mal', t: PT('paseTesoroLejos', { d: m.distTxt(lejos) }), lejos: true };
    return { i: t1.tend ? t1.tend > 0 ? 'trending-up' : 'trending-down' : 'footprints', t: guion([PT('paseFalta', { d: m.distTxt(d) }), t1.tend ? PT(t1.tend > 0 ? 'paseCerca' : 'paseLejos') : '']), s: [t1.pos.acc > m.margen ? PT('paseTesoroImprecisa', { m: m.distTxt(t1.pos.acc) }) : '', t1.ayuda ? PT('paseAyudaTxt', { r: m.rumboTxt(t1.pos, x), d: m.distTxt(d) }) : ''].filter(Boolean).join(' ') };
  }
  PINTA.pista = function (c) {
    var m = con('pase'); if (!m) { c.appendChild(intro({ t: T('mvTesoro'), foto: 'teide', j: 'gorra' })); con('pase', c); return; }
    var i = m.pista(), n = m.tesoro.paradas.length; if (i < 0) { ver('tesoro'); return; }
    var nuevo = !m.tes(), t1 = m.entrarTesoro(true), x = m.tesoro.paradas[i], pi = PT('paseTesoroPista_' + x.id); t1.recien = null;
    if (nuevo) permisoUbi(function () { if (m.tes() === t1 && Z.viendo('pista')) { m.mirarTesoro(); repintar('pista'); } });
    c.appendChild(intro({ t: PT('pasePista', { i: i + 1, n: n }), x: T('mvPistaX'), foto: 'teide', j: 'gorra' }));
    c.appendChild(placa('pis', [ic('footprints'), h('p', { cls: 'q', txt: pi }), t1.rendida ? h('p', { cls: 'es' }, [ic('map-pin'), h('span', { txt: PT('paseEs', { x: x.nombre }) })]) : null, m.hayVoz(lengua()) ? bt({ cls: 'mv-oye', 'data-k': 'oye', toque: function () { if (m.voz().habla) m.callar(); else m.decir([{ txt: pi, lg: lengua() }]); } }, [ic('volume-2'), h('span', { txt: PT('paseLeer') })]) : null, puntosT(m, m.hechas(), i)]));
    var e = comoVa(m, t1, x); if (e) c.appendChild(h('div', { cls: 'mo-nota mv-va ' + (e.cls || ''), role: 'status' }, [ic(e.i), h('p', {}, [e.t, e.s ? h('small', { txt: e.s }) : null])]));
    c.appendChild(ops([{ id: 'ayuda', i: 'circle-help', t: PT('paseAyuda'), s: T('mvAyudaS'), f: function () { t1.ayuda = true; if (!t1.pos) m.mirarTesoro(); pintar(false); } },
      e && e.lejos || t1.rendida ? { id: 'llegar', i: 'navigation', t: T('mvLlegar'), s: t1.rendida ? x.nombre : 'Garachico', u: t1.rendida ? m.comoLlegar(x.lat, x.lng, 'w') : m.comoLlegar(m.tesoro.centro.lat, m.tesoro.centro.lng, 'd') } : { id: 'cuanto', i: 'locate-fixed', t: T('mvCuanto'), s: t1.pos ? T('mhActualizado') : T('mvConUbi'), f: function () { if (t1.gpsNo) { t1.gpsNo = false; t1.gps = null; } m.mirarTesoro(); pintar(false); } },
      t1.rendida ? null : { id: 'rendirse', i: 'flag', t: PT('paseRendirse'), s: T('mvRendirseS'), f: function () { t1.rendida = true; pintar(false); } }, { id: 'salir', i: 'clock', t: T('mvSalir'), s: T('mvSalirS'), f: function () { ver('tesoro'); } }]));
    c.appendChild(pie({ t: PT(COMP ? 'paseEsperaGps' : 'paseEstoyAqui'), i: 'map-pin', no: !!COMP, f: function () { comprobar(m, i); } }));
  };
  function comprobar(m, i) { m.entrarTesoro(true); var t1 = m.tes(); if (t1.gpsNo) { t1.gpsNo = false; t1.gps = null; } COMP = { i: i }; m.comprobar(i); repintar('pista', 'pistano'); }
  /* lo que ha salido de la comprobacion: encontrada, aun lejos, sin permiso o sin posicion */
  function alTesoro() {
    var m = pase(), t1 = m && m.tes(); if (!t1) return; if (!Z.viendo('pista', 'pistano')) { return; }
    if (t1.recien !== null) { COMP = null; ver('hallada', { i: t1.recien }); return; }
    if (COMP && t1.msg !== PT('paseEsperaGps')) { COMP = null; ver('pistano', { q: t1.gpsNo ? 'no' : t1.msg ? 'lejos' : 'sinpos', x: t1.msg }); return; }
    repintar('pista', 'pistano');
  }
  PINTA.pistano = function (c, p) {
    var m = con('pase', c); if (!m) return; var i = m.pista(), n = m.tesoro.paradas.length, he = m.hechas(); if (i < 0) { ver('tesoro'); return; }
    c.appendChild(intro({ t: T('mvComprobar'), x: p.q === 'lejos' ? p.x : p.q === 'no' ? T('mvFaltaUbi') : T('mvSinPos'), foto: 'teide', j: 'gorra' }));
    c.appendChild(h('section', { cls: 'mo-tj mv-pro' }, [anillo(he.length, n, he.length + ' / ' + n), h('div', { cls: 't' }, [h('h2', { txt: PT('pasePista', { i: i + 1, n: n }) }), h('p', { txt: T('mvSigueGuardada') })])]));
    c.appendChild(ops([{ id: 'reintentar', i: 'locate-fixed', t: T('mhReintentar'), s: COMP ? PT('paseEsperaGps') : p.q === 'no' ? T('mvPermitir') : T('mvCompruebaS'), f: function () { comprobar(m, i); } }, p.q === 'no' ? { id: 'permiso', i: 'settings', t: T('mhAjustesUbi'), s: T('mhCambiarPermiso'), f: ajustesUbi } : { id: 'releer', i: 'book-open', t: T('mvReleer'), s: T('mvReleerS'), f: irA('pista') }, { id: 'reiniciar', i: 'rotate-ccw', t: PT('paseTesoroOtraVez'), s: T('mvPregunta'), f: function () { preguntaReinicio(m); } }]));
    c.appendChild(pie({ t: T('mvVolverPista'), i: 'arrow-left', f: irA('pista') }));
  };
  function ajustesUbi() { hoja(T('mhAjustesUbi'), [h('p', { txt: T(window.TGO_NATIVO ? 'mhAjustesApp' : 'mhAjustesWeb') }), h('p', { txt: T('mhAjustesFin') })]); }
  PINTA.hallada = function (c, p) {
    var m = con('pase', c); if (!m) return; var x = m.tesoro.paradas[p.i], i = m.pista(), n = m.tesoro.paradas.length, he = m.hechas(), da = x && PT('paseTesoroDato_' + x.id); if (!x) { ver('tesoro'); return; }
    c.appendChild(intro({ t: PT('paseEncontrada'), x: i < 0 ? PT('paseTesoroFin', { n: n }) : T('mvVan', { i: he.length, m: n }), foto: 'teide', j: 'fiesta' }));
    c.appendChild(placa('hal', [ic(i < 0 ? 'trophy' : 'check'), h('strong', { txt: x.nombre }), h('p', { cls: 'q', txt: da }), m.hayVoz(lengua()) ? bt({ cls: 'mv-oye', 'data-k': 'oye', toque: function () { if (m.voz().habla) m.callar(); else m.decir([{ txt: da, lg: lengua() }]); } }, [ic('volume-2'), h('span', { txt: PT('paseLeer') })]) : null, puntosT(m, he, i)]));
    c.appendChild(h('p', { cls: 'mo-ayu fuente', txt: PT('paseTesoroFuentes') }));
    c.appendChild(pie(i < 0 ? { t: T('mvVolverPase'), i: 'arrow-left', f: irA('pase') } : { t: PT('paseSiguientePista'), i: 'footprints', f: irA('pista') }));
  };

  /* ══ ¿QUÉ ESTOY VIENDO? ════════════════════════════════════════════════════════════════════════════════════════════
     Se elige un mirador (o donde se esta) y se ve el paisaje dibujado, con el nombre de cada cima, pueblo e isla. Lo calcula
     modulos/horizonte.js con el relieve del IGN; la vista a pantalla completa, y sobre la camara, es la suya */
  var YOH = null;   // la posicion, si se ha pedido aqui: solo para ordenar la lista
  function HT(k, v) { return window.TG_HORIZONTE.t(k, v); }
  function miradores(m) { var l = m.miradores().map(function (p) { return { p: p, n: m.nombre(p), d: YOH ? m.dist(YOH, p) : null }; }); return l.sort(function (a, b) { return a.d !== null && b.d !== null ? a.d - b.d : a.n.localeCompare(b.n, G.loc()); }); }
  function desdeAqui() { G.ubicarme(function (q) { YOH = { lat: q.lat, lng: q.lng }; ver('mirador', { lat: q.lat, lng: q.lng }); }); }
  PINTA.mirar = function (c, p) {
    var gi = U.lugar('nucleo-los-gigantes'), m = con('horizonte');
    c.appendChild(portada({ p: 'nucleo-los-gigantes', arr: true, k: gi ? corto(gi) : '', t: T('mvQueVeo'), s: T('mvQueVeoS') })); c.appendChild(G.dicho(T('mvMirarX'), 'gorra'));
    c.appendChild(ops([{ id: 'aqui', i: 'locate-fixed', t: T('mvDesdeAqui'), s: T('mvConUbi'), f: desdeAqui }, { id: 'camara', i: 'camera', t: T('mvCamara'), s: T('mvCamaraS'), f: function () { abreHorizonte({}); } }, { id: 'como', i: 'info', t: T('mvReconocer'), s: T('mvReconocerS'), f: irA('como', { q: 'hz' }) }]));
    if (!m) { con('horizonte', c); return; }
    var l = miradores(m), hu = h('div', {}), mas = p.todos;
    var pon = function (q) {
      p.b = q; var a = G.plano(q.trim()), r = l.filter(function (x) { return !a || G.plano(x.n).indexOf(a) >= 0; }), ve = a || mas ? r : r.slice(0, 7); hu.textContent = '';
      if (!r.length) { hu.appendChild(ayuda(HT('hzNinguno'))); return; }
      hu.appendChild(lista(ve.map(function (x) { return fila({ k: 'm-' + x.p.id, id: 'm-' + x.p.id, r: h('span', { cls: 'e', 'aria-hidden': 'true', txt: x.p.emoji || '📍' }), t: x.n, s: x.d !== null ? HT('hzA', { d: m.distTxt(x.d) }) : '', f: irA('mirador', { id: x.p.id }) }); }).concat(r.length > ve.length ? [fila({ k: 'todos', id: 'todos', i: 'chevron-down', t: T('mhVerMas', { n: r.length - ve.length }), f: function () { p.todos = true; pintar(false); } })] : [])));
    };
    c.appendChild(h2(T('mvMiradores'))); c.appendChild(G.caja({ v: p.b || '', ph: HT('hzBuscar'), f: pon })); c.appendChild(hu); pon(p.b || '');
    c.appendChild(pie({ t: T('mvElegirMapa'), i: 'map', f: function () {
      Z.alMapa({ t: T('mvMiradores'), s: T('mvToqueMirador'), ps: l.map(function (x) { return { lat: x.p.lat, lng: x.p.lng, i: 'binoculars', a: x.n, f: irA('mirador', { id: x.p.id }) }; }) });
    } }));
  };
  /* la vista a pantalla completa: la de siempre. Al cerrarla se vuelve aqui */
  function abreHorizonte(o) { var q = window.TG_HORIZONTE; if (q) { q.abrir(o); return; } window.TG_HORIZONTE_CARGAR().then(function () { window.TG_HORIZONTE.abrir(o); }, function () { U.aviso(X('cocheErrorCarga')); }); }

  var VE = null;   // el calculo del mirador que se mira: {k, R, f, mal, parar}
  function mirando(m, p) {
    var k = p.id || p.lat.toFixed(4) + ',' + p.lng.toFixed(4), q = p.id ? U.lugar(p.id) : p; if (VE && VE.k === k) return VE; if (VE && VE.parar) VE.parar();
    var v = VE = { k: k, R: null, f: 0, mal: '', parar: null };
    v.parar = m.ver(+q.lat, +q.lng, function (f) { v.f = f; var e = VE === v && Z.panel().querySelector('.mv-cal i'); if (e) e.style.width = Math.round(f * 100) + '%'; }, function (R) { v.R = R; v.parar = null; if (VE === v) repintar('mirador'); }, function (e) { v.mal = e; v.parar = null; if (VE === v) { if (e !== 'fuera') VE = null; repintar('mirador'); } });
    return v;
  }
  /* al entrar se mira hacia lo mas importante que se ve: el Teide, si se ve */
  function primero(R) { var t = R.vistos.filter(function (x) { return x.tipo === 'cima' && x.m > 3700; })[0] || R.vistos[0]; return t ? t.az : 0; }
  /* «3.715 m · a 20 km · SO»: sin el tipo, que ya lo dice su dibujo; y el rumbo no se queda solo en otro renglon */
  function detalle(m, x) { return m.detalle(x).split(' · ').slice(1).join(' · ').replace(/ · (?=[^·]*$)/, '\u00a0·\u00a0').replace(/(\d) (?=\D)/g, '$1\u00a0'); }
  var RUM = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
  PINTA.mirador = function (c, p) {
    var m = con('horizonte'), l = p.id ? U.lugar(p.id) : null, nom = l ? m ? m.nombre(l) : corto(l) : T('mvDondeEsta'); if (p.id && !l) { volver(); return; }
    c.appendChild(intro({ t: nom, liso: true })); if (!m) { con('horizonte', c); return; }
    var v = VE && VE.mal && VE.mal !== 'fuera' ? VE : mirando(m, p);
    if (v.mal) { c.appendChild(estado({ cls: 'mal', i: v.mal === 'fuera' ? 'map-pin' : 'cloud-off', t: v.mal === 'fuera' ? T('mvFuera') : T('mhNoAct'), x: v.mal === 'fuera' ? HT('hzFuera') : HT(v.mal === 'mal-leido' ? 'hzMalLeido' : 'hzNoCarga') })); c.appendChild(pie(v.mal === 'fuera' ? { t: T('mvOtroMirador'), i: 'binoculars', f: irA('mirar') } : { t: T('mhReintentar'), i: 'rotate-ccw', f: function () { VE = null; pintar(false); } })); return; }
    if (!v.R) { c.appendChild(h('div', { cls: 'mv-cal', role: 'status' }, [h('p', { txt: HT('hzCargando') }), h('span', {}, h('i', { style: 'width:' + Math.round(v.f * 100) + '%' }))])); return; }
    var R = v.R, q = l || p; if (p.az == null) { p.az = primero(R); p.sel = null; }
    var pai = paisaje(m, R, p); c.appendChild(pai.e);
    c.appendChild(h('div', { cls: 'mo-chs eleg mv-rum', role: 'group', 'aria-label': T('mvDireccion') }, RUM.map(function (r, i) { return bt({ cls: 'mo-chp', 'data-op': 'r-' + r, 'data-k': 'r-' + r, 'aria-pressed': String(Math.round(p.az / 45) % 8 === i), toque: function () { p.sel = null; pai.mira(i * 45); } }, h('span', { txt: m.rumboTxt(i * 45) })); })));
    var V = R.vistos, ve = p.todos ? V : V.slice(0, 6), DI = { cima: 'mountain', pueblo: 'house', isla: 'palmtree' };
    c.appendChild(h2(guion([HT('hzListaTit'), String(V.length)])));
    if (V.length) c.appendChild(lista(ve.map(function (x, i) { return fila({ k: 'v-' + i, id: 'v-' + i, i: DI[x.tipo] || 'mountain', t: x.t, s: detalle(m, x), si: p.sel === x, fl: 'chevron-right', f: function () { p.sel = x; Z.panel().scrollTop = 0; pai.mira(x.az); } }); }).concat(V.length > ve.length ? [fila({ k: 'todos', id: 'todos', i: 'chevron-down', t: T('mhVerMas', { n: V.length - ve.length }), f: function () { p.todos = true; pintar(false); } })] : [])));
    else c.appendChild(ayuda(HT('hzListaVacia')));
    c.appendChild(h2(T('mvHaciaDonde'))); var isla = Z.islaCon({ dentro: [cono(q, p.az)], ps: [{ lat: +q.lat, lng: +q.lng, si: true, i: 'binoculars' }] }); c.appendChild(isla); pai.alGirar = function (az) { var e = isla.querySelector('.cono'); if (e) e.setAttribute('transform', giro(q, az)); Z.panel().querySelectorAll('.mv-rum .mo-chp').forEach(function (b, i) { b.setAttribute('aria-pressed', String(Math.round(az / 45) % 8 === i)); }); };
    var av = avisoLlegar(l); if (av) c.appendChild(av);
    c.appendChild(ops([l ? { id: 'ficha', i: 'map-pin', t: T('mvVerFicha'), s: T('modoVerEnMapa'), f: abreLugar(l) } : null, l && !llega(l).no ? { id: 'llegar', i: 'navigation', t: T('mvLlegar'), s: nom, u: enCoche(l) } : null, { id: 'camara', i: 'camera', t: T('mvCamara'), s: l ? T('mvSiAlli') : T('mvCamaraS'), f: function () { abreHorizonte({}); } }, { id: 'otro', i: 'binoculars', t: T('mvOtroMirador'), s: T('mvMiradores'), f: irA('mirar') }]));
    c.appendChild(ayuda(HT('hzListaNota')));
    c.appendChild(h('p', { cls: 'mo-ayu fuente', 'data-sin-traducir': 'credito del relieve, con el texto que pide su licencia', txt: HT('hzRelieve') + ': ' + m.credito() }));
    ['hzNombresOsm', 'hzIslasFuente'].forEach(function (k) { c.appendChild(h('p', { cls: 'mo-ayu fuente', txt: HT(k) })); });
    c.appendChild(pie({ t: T('mvCompleta'), i: 'maximize', f: function () { abreHorizonte(l ? { desde: l.id, mira: p.sel ? { t: p.sel.t, tipo: p.sel.tipo } : { az: p.az } } : {}); } }));
  };
  function enCoche(p) { return G.mapasDe([seDeja(p)], 'coche')[0].u; }
  function giro(q, az) { var p = G.px({ lat: +q.lat, lng: +q.lng }); return 'translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ') rotate(' + az.toFixed(1) + ')'; }
  function cono(q, az) { return SVG('path', { 'class': 'cono', d: 'M0 0L-62 -77A99 99 0 0 1 62 -77Z', transform: giro(q, az) }); }

  /* EL PAISAJE. El relieve por capas, de lejos a cerca, con el cielo de esa hora. Se gira arrastrando, con la barra de abajo, con el
     teclado o con los botones de los rumbos. Las alturas van agrandadas lo que se dice debajo. Una isla es solo su cima: su silueta no
     esta en el modelo y no se inventa */
  var CIELO = { dia: ['#6FAEDD', '#DDEEF5', '#2C7FAE', ['#33513F', '#4F6F56', '#748F7C', '#9AB0AB', '#BACAD0']], tarde: ['#37518A', '#FFC487', '#365E86', ['#2B3440', '#40495A', '#5D6277', '#887F92', '#B79FA3']], noche: ['#081126', '#24365F', '#0A1C35', ['#0B1420', '#152234', '#20314A', '#2C4060', '#3A5075']] };
  function hora() { try { var y = Date.now(), s = window.TGO_SOL; return s.noche(y) ? 'noche' : s.pone(y) - y < 40 * 60000 ? 'tarde' : 'dia'; } catch (e) { return 'dia'; } }
  var CAMPO = 78;   // los grados que entran a lo ancho
  function paisaje(m, R, p) {
    var cv = h('canvas', { 'aria-hidden': 'true' }), ro = h('div', { cls: 'ro', 'aria-hidden': 'true' }), ba = h('input', { type: 'range', min: 0, max: 359, step: 1, cls: 'mv-gir', 'aria-label': T('mvDireccion'), 'data-k': 'gir' }), le = h('p', { cls: 'le', role: 'status' }), W = 0, AL = 216, l = [], o = { alGirar: null };
    var marco = h('div', { cls: 'mv-pai' }, [cv, ro]), col = CIELO[hora()], alto = Math.max.apply(0, [.03].concat(R.vistos.slice(0, 5).map(function (x) { return x.tg; }))), an = null;
    /* de grados a pixeles; en vertical, agrandado (de 1 a 3 veces) para que lo mas importante que se ve llegue a media altura. Una
       ladera que se tiene encima se sale por arriba, como en el sitio */
    var kx = 1, ky = 1, mar = 0, ex = 1;
    function medir() { var w = marco.clientWidth; if (!w) return false; W = w; var dp = Math.min(window.devicePixelRatio || 1, 2); cv.width = Math.round(W * dp); cv.height = Math.round(AL * dp); kx = W / CAMPO; ex = Math.max(1, Math.min(3, AL * .5 / (Math.atan(alto) * 180 / Math.PI * kx))); ky = kx * ex; mar = AL * .74; return true; }
    function Y(t) { return mar - (Math.atan(t) - Math.atan(m.mar(R))) * 180 / Math.PI * ky; }
    function pinta() {
      if (!W && !medir()) return; var g = cv.getContext('2d'), dp = cv.width / W, az = p.az, x, b, a0 = az - CAMPO / 2, n = Math.ceil(CAMPO / m.paso); g.setTransform(dp, 0, 0, dp, 0, 0);
      var gr = g.createLinearGradient(0, 0, 0, mar); gr.addColorStop(0, col[0]); gr.addColorStop(1, col[1]); g.fillStyle = gr; g.fillRect(0, 0, W, mar + 1);
      gr = g.createLinearGradient(0, mar, 0, AL); gr.addColorStop(0, col[2]); gr.addColorStop(1, col[3][0]); g.fillStyle = gr; g.fillRect(0, mar, W, AL - mar);
      var T1 = []; for (x = 0; x <= n; x++) T1.push(m.capas(R, a0 + x * m.paso, []).map(Y));
      for (b = m.n - 1; b >= 0; b--) { g.beginPath(); g.moveTo(0, AL); for (x = 0; x <= n; x++) g.lineTo(x * m.paso * kx, Math.min(AL, T1[x][b])); g.lineTo(W, AL); g.closePath(); g.fillStyle = col[3][b]; g.fill(); }
      rotulos(az); ba.value = Math.round(az) % 360; var t = m.rumboTxt(az), y = m.horizonte(R, az); ba.setAttribute('aria-valuetext', t + ', ' + Math.round(az) % 360 + '°');
      le.textContent = p.sel ? p.sel.t + ' · ' + detalle(m, p.sel) : guion([T('mvMira', { r: t }), HT(y.tierra ? 'hzHorizonte' : 'hzMar', { d: m.distTxt(y.d) })]);
      if (o.alGirar) o.alGirar(az);
    }
    /* lo que mide cada nombre con su letra, una vez. Contando letras, los cortos («Abona») salian cortados */
    var MIDE = {};
    function mide(t) { if (!MIDE[t]) { var e = h('span', { style: 'visibility:hidden', txt: t }); ro.appendChild(e); MIDE[t] = Math.ceil(e.getBoundingClientRect().width) + 1; e.remove(); } return MIDE[t]; }
    /* los nombres, de mas a menos importante, en tres alturas; el que pisaria a otro no sale: esta en la lista */
    function rotulos(az) {
      ro.textContent = ''; var filas = [[], [], []], V = p.sel ? [p.sel].concat(R.vistos.filter(function (x) { return x !== p.sel; })) : R.vistos, puestos = 0;
      for (var i = 0; i < V.length && puestos < 7; i++) {
        var x = V[i], d = ((x.az - az + 540) % 360) - 180; if (Math.abs(d) > CAMPO / 2 - 3) continue; var px = W / 2 + d * kx, py = Math.min(AL - 6, Y(x.tg)), an2 = Math.min(150, mide(x.t)), a = Math.max(5, Math.min(W - an2 - 5, px - an2 / 2)), z = -1;
        for (var f = 0; f < 3; f++) { if (py < 30 + f * 27) break; if (filas[f].every(function (q) { return a + an2 + 4 < q[0] || a > q[1] + 4 || false; }) && !filas.some(function (q, j) { return j > f && q.some(function (u) { return px > u[0] - 3 && px < u[1] + 3; }); }) && !filas.some(function (q, j) { return j < f && q.some(function (u) { return u[2] > a - 3 && u[2] < a + an2 + 3; }); })) { z = f; break; } }
        if (z < 0) continue; filas[z].push([a, a + an2, px]); puestos++;
        ro.appendChild(h('i', { cls: x.tipo + (x === p.sel ? ' si' : ''), style: 'left:' + px.toFixed(1) + 'px;top:' + (z * 27 + 27) + 'px;height:' + Math.max(0, py - z * 27 - 27).toFixed(1) + 'px' })); ro.appendChild(h('span', { cls: x.tipo + (x === p.sel ? ' si' : ''), style: 'left:' + a.toFixed(1) + 'px;top:' + (z * 27 + 5) + 'px;width:' + an2.toFixed(0) + 'px', txt: x.t }));
      }
    }
    function mira(az) {
      az = (az % 360 + 360) % 360; var de = p.az, d = ((az - de + 540) % 360) - 180, t0 = performance.now(); cancelAnimationFrame(an); if (U.quieto() || Math.abs(d) < 1) { p.az = az; pinta(); return; }
      (function paso(t) { var k = Math.min(1, Math.max(0, (t - t0) / 420)); k = 1 - Math.pow(1 - k, 3); p.az = ((de + d * k) % 360 + 360) % 360; pinta(); if (k < 1) an = requestAnimationFrame(paso); })(t0);
    }
    ba.addEventListener('input', function () { p.sel = null; cancelAnimationFrame(an); p.az = +ba.value; pinta(); });
    /* arrastrar el dibujo; en vertical, la pagina se desliza como siempre (touch-action: pan-y) */
    var ar = null; marco.addEventListener('pointerdown', function (e) { ar = { x: e.clientX, az: p.az }; cancelAnimationFrame(an); try { marco.setPointerCapture(e.pointerId); } catch (x) {} });
    marco.addEventListener('pointermove', function (e) { if (!ar) return; var d = e.clientX - ar.x; if (Math.abs(d) < 3) return; p.sel = null; p.az = ((ar.az - d / kx) % 360 + 360) % 360; pinta(); }); ['pointerup', 'pointercancel'].forEach(function (n) { marco.addEventListener(n, function () { ar = null; }); });
    if (window.ResizeObserver) new ResizeObserver(function () { if (marco.isConnected && medir()) pinta(); }).observe(marco);
    setTimeout(function () { if (medir()) { pinta(); ex2.textContent = ex >= 1.2 ? T('mvAgrandado', { n: G.num(ex, 1) }) : ''; } }, 0);
    var ex2 = h('p', { cls: 'mo-ayu ex' });
    o.e = h('section', { cls: 'mo-tj mv-vis' }, [marco, ba, le, ex2]); o.mira = mira; o.pinta = pinta; return o;
  }

  /* ══ 18 · MI VIAJE ═════════════════════════════════════════════════════════════════════════════════════════════════
     El pasaporte, los avatares, los sellos y las visitas: los de siempre (modulos/perfil.js y AppLogros) */
  function ST() { return window.TG_PERFIL.estado(); }
  function AV() { return window.TG_AVATARES; }
  /* un avatar dibujado: el SVG del catalogo de la app (modulos/avatares.js), que no lleva nada de fuera */
  function dibujo(id, cls, nom) { var e = h('span', { cls: 'mv-av' + (cls ? ' ' + cls : '') }); e.innerHTML = AV().svg(id, nom ? { etiqueta: nom } : {}); return e; }
  function lugares(ids) { return ids.map(U.lugar).filter(Boolean); }
  function visitas() { try { return lugares(window.AppLogros.visitados()); } catch (e) { return []; } }
  function favs() { try { return lugares(window.AppFavorites.list()); } catch (e) { return []; } }
  /* el sello que viene: el primero de los que van por numero de lugares y aun no se tiene */
  function siguiente(q) { var v = q.visitados(), l = q.logros().filter(function (b) { return b.min; }), s = l.filter(function (b) { return v < b.min; })[0]; return s ? { b: s, v: v, n: s.min } : { b: l[l.length - 1], v: v, n: 0 }; }
  function deAhora(iso) { try { return new Intl.DateTimeFormat(G.loc(), { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso + 'T12:00:00Z')); } catch (e) { return iso; } }
  function sello(q, b, tiene) { var v = q.visitados(); return tiene ? { cls: 'ya', s: T('mvConseguido') } : b.min ? { cls: v ? 'va' : '', s: T('mvVan', { i: Math.min(v, b.min), m: b.min }), p: v / b.min } : { cls: '', s: T('mvPorConseguir') }; }

  PINTA.viaje = function (c) {
    c.appendChild(intro({ t: T('modoMiViaje'), x: T('mvViajeX'), foto: 'ciudad-laguna', j: 'gorra' })); var q = con('perfil', c); if (!q) return;
    var st = ST(), a = q.avatar(), m = con('pase'), oro = AV().oros.some(function (x) { return q.oroHoy(x) && !q.tieneOro(x.id); });
    var pl = placa('pas', [dibujo(a.id), h('strong', { txt: st.nombre || T('mvPasaporte') }), h('small', { txt: guion(['Tenerife', st.creado ? T('perfilViajeroDesde', { fecha: deAhora(st.creado) }) : '']) }), h('span', { cls: 'ed' }, [ic('pencil'), h('span', { txt: T('mvEditar') })])]);
    c.appendChild(bt({ cls: 'mv-pb', 'data-op': 'pasaporte', 'data-k': 'pasaporte', toque: irA('pasaporte') }, pl));
    if (oro) c.appendChild(h('div', { cls: 'mv-sig oro' }, ancho({ id: 'orohoy', i: 'sparkles', t: T('mvOroHoy'), s: T('mvOroHoyS'), f: irA('oro') })));
    sigue(c, m);
    c.appendChild(h('div', { cls: 'mv-tres' }, [['favoritos', q.favoritos(), T('mvFavoritos')], ['visitados', q.visitados(), T('mvVisitados')], ['sellos', q.conseguidos().length + '\u2009/\u2009' + q.logros().length, T('perfilLogros')]].map(function (x) { return h('div', {}, [h('b', { txt: String(x[1]) }), h('small', { txt: x[2] })]); })));
    c.appendChild(ops([{ id: 'pase', i: 'backpack', t: T('paseTitulo'), s: T('mvPaseS'), f: irA('pase') }, { id: 'visitas', i: 'heart', t: T('mvGuardados'), s: T('mvGuardadosS'), f: irA('visitas') }, { id: 'logros', i: 'star', t: T('mvLogros'), s: T('mvLogrosS'), f: irA('logros') }]));
    c.appendChild(pie({ t: T('mvVerIsla'), i: 'map-pinned', f: irA('isla') }));
  };

  /* ── el avatar ── al tocar uno, es suyo al momento; los de oro, solo el dia de su fiesta */
  function coge(q, id) { var r = q.coger(id); if (r) U.aviso(T(r === 'oro' ? 'perfilOroConseguido' : 'perfilAvatarGuardado')); return r; }
  function rejilla(q, l) {
    var yo = q.avatar().id;
    return h('div', { cls: 'mv-avs' }, l.map(function (a) {
      var li = q.libre(a), oro = q.esOro(a), n = q.nombreAvatar(a.id), v = oro ? AV().proxima(a.id, hoyIso()) : null, d = dibujo(a.id);
      return bt({ cls: 'av' + (a.id === yo ? ' si' : '') + (li ? '' : ' no'), 'data-op': 'av-' + a.id, 'data-k': 'av-' + a.id, 'aria-pressed': String(a.id === yo), 'aria-label': guion([n, oro ? T('perfilAvatarOro') : '', oro && !q.tieneOro(a.id) && v ? q.cuando(v) : '', li ? '' : T('mvBloqueado')]), toque: function () {
        if (li) { coge(q, a.id); return; } q.jugar(d); U.aviso(oro ? T('perfilOroBloqueado', { fiesta: n, cuando: v ? q.cuando(v) : '' }) : T('perfilBloqueado', { n: AV().set(a.set).desbloqueo, v: q.comprobadas() }));
      } }, [d, h('span', { cls: 'nm' + (larga(n) ? ' lar' : ''), txt: n }), oro ? h('small', { txt: q.tieneOro(a.id) ? T('mvMio') : q.oroHoy(a) ? T('perfilOroHoy') : v ? q.corta(v) : '' }) : null, li ? null : h('i', { cls: 'ca', 'aria-hidden': 'true' }, ic('lock'))]);
    }));
  }
  PINTA.avatar = function (c, p) {
    c.appendChild(intro({ t: T('mvAvatar'), x: T('mvAvatarX'), foto: 'ciudad-laguna', j: 'gorra' })); var q = con('perfil', c); if (!q) return;
    var a = q.avatar(), id = p.set || a.set, s = AV().set(id) || AV().set(q.inicial()), g = dibujo(a.id, 'gr', q.nombreAvatar(a.id)), ids = q.aMano(); if (ids.indexOf(s.id) < 0) ids.splice(ids.length - 1, 0, s.id);
    c.appendChild(h('section', { cls: 'mo-tj mv-yo' }, [bt({ cls: 'mv-gb', 'aria-label': q.nombreAvatar(a.id), 'data-k': 'gr', toque: function () { q.jugar(g); } }, g), h('h2', { txt: q.nombreAvatar(a.id) }), h('p', { txt: a.oro ? T('perfilAvatarOro') : q.nombreSet(a.set) })]));
    c.appendChild(h('div', { cls: 'mo-chs eleg', role: 'group', 'aria-label': T('mvColecciones') }, ids.map(function (x) { var e = AV().set(x); return bt({ cls: 'mo-chp', 'data-op': 's-' + x, 'data-k': 's-' + x, 'aria-pressed': String(x === s.id), toque: function () { p.set = x; pintar(false); } }, [h('span', { cls: 'ba', 'aria-hidden': 'true', txt: e.bandera }), h('span', { txt: q.nombreSet(x) }), q.abierto(e) ? null : ic('lock')]); })));
    c.appendChild(rejilla(q, s.avatares));
    if (!q.abierto(s)) c.appendChild(nota(T('perfilBloqueado', { n: s.desbloqueo, v: q.comprobadas() }), 'lock')); else { var no = q.nota(s); if (no) c.appendChild(nota(no, 'sparkles')); }
    c.appendChild(ops([{ id: 'paises', i: 'globe', t: T('mvPorPais'), s: T('mvPorPaisS', { n: AV().sets.length }), f: irA('paises') }, { id: 'tf', i: 'mountain', t: T('mvDeTenerife'), s: q.abierto(AV().set('tf')) ? T('mvDeTenerifeS') : T('mvVan', { i: q.comprobadas(), m: AV().set('tf').desbloqueo }), f: function () { p.set = 'tf'; pintar(false); } }, { id: 'oro', i: 'star', t: T('mvDeOro'), s: T('mvVan', { i: Object.keys(ST().oro).length, m: AV().oros.length }), f: irA('oro') }]));
    c.appendChild(pie({ t: T('modoSorpresa'), i: 'dices', f: function () { var l = []; AV().sets.forEach(function (x) { if (q.abierto(x)) x.avatares.forEach(function (y) { if (!y.oro && y.id !== a.id) l.push(y); }); }); var y = l[Math.floor(Math.random() * l.length)]; p.set = y.set; coge(q, y.id); pintar(false); } }));
  };
  PINTA.paises = function (c, p) {
    c.appendChild(intro({ t: T('mvPorPais'), liso: true })); var q = con('perfil', c); if (!q) return; var or = new Intl.Collator(G.loc()), hu = h('div', {});
    var l = AV().sets.slice().sort(function (a, b) { return a.id === 'tf' ? -1 : b.id === 'tf' ? 1 : or.compare(q.nombreSet(a.id), q.nombreSet(b.id)); });
    var pon = function (b) {
      p.b = b; var x = q.plano(b.trim()), r = l.filter(function (s) { return !x || q.plano(q.nombreSet(s.id)).indexOf(x) >= 0 || q.plano(q.ingles(s.id)).indexOf(x) >= 0; }); hu.textContent = ''; if (!r.length) { hu.appendChild(ayuda(T('perfilPaisNinguno'))); return; }
      hu.appendChild(h('div', { cls: 'mv-pai2' }, r.map(function (s) { return bt({ cls: s.id === q.avatar().set ? 'si' : '', 'data-op': 'p-' + s.id, 'data-k': 'p-' + s.id, toque: function () { ver('avatar', { set: s.id }); } }, [h('span', { cls: 'ba', 'aria-hidden': 'true', txt: s.bandera }), h('span', { cls: larga(q.nombreSet(s.id)) ? 'lar' : '', txt: q.nombreSet(s.id) }), q.abierto(s) ? null : ic('lock')]); }))); Z.encajar();
    };
    c.appendChild(G.caja({ v: p.b || '', ph: T('perfilBuscarPais'), f: pon })); c.appendChild(hu); pon(p.b || '');
  };
  /* la coleccion de oro: lo de hoy, lo que viene, con su dia, y lo que ya es suyo */
  PINTA.oro = function (c, p) {
    c.appendChild(intro({ t: T('mvOro'), x: T('mvOroX'), foto: 'ciudad-laguna', j: 'gorra' })); var q = con('perfil', c); if (!q) return;
    var hoy = hoyIso(), O = q.ordenados(), mios = O.filter(function (a) { return q.tieneOro(a.id); }), dia = O.filter(function (a) { return !q.tieneOro(a.id) && q.oroHoy(a); }), luego = O.filter(function (a) { return !q.tieneOro(a.id) && !q.oroHoy(a) && AV().proxima(a.id, hoy); });
    c.appendChild(placa('fie', [ic('star'), h('strong', { txt: T('mvDeFiesta') }), h('small', { txt: T('mvVan', { i: mios.length, m: AV().oros.length }) })]));
    if (dia.length) { c.appendChild(h2(T('mvDisponibles'))); c.appendChild(rejilla(q, dia)); }
    if (luego.length) {
      var x = luego[0], v = AV().proxima(x.id, hoy); c.appendChild(h2(T('mvProxima')));
      c.appendChild(h('section', { cls: 'mo-tj mv-px' }, [h('div', { cls: 'cab' }, [dibujo(x.id), h('div', { cls: 't' }, [h('h2', { txt: q.nombreAvatar(x.id) }), h('p', { txt: q.cuando(v) })])]), chips([{ id: 'cal', i: 'calendar-plus', t: T('mhAlCal'), f: function () { Z.mandarIcs({ uid: 'oro-' + x.id + '-' + v.desde, de: 'Avatares', del: v.desde, al: v.hasta, t: q.nombreAvatar(x.id) + ' · Tenerife Go', st: '', x: [T('perfilOroBloqueado', { fiesta: q.nombreAvatar(x.id), cuando: q.cuando(v) })], fich: 'avatar-' + x.id, aviso: 'PT9H' }); } }])]));
      if (luego.length > 1) { c.appendChild(h2(T('mvLuegoVienen'))); c.appendChild(rejilla(q, p.todos ? luego.slice(1) : luego.slice(1, 7))); }
      if (!p.todos && luego.length > 7) c.appendChild(chips([{ id: 'todos', i: 'chevron-down', t: T('mhVerMas', { n: luego.length - 7 }), f: function () { p.todos = true; pintar(false); } }]));
    }
    c.appendChild(h2(T('mvYaMios'))); if (mios.length) c.appendChild(rejilla(q, mios)); else c.appendChild(ayuda(T('mvAunNinguno')));
    c.appendChild(nota(T('perfilOroRegla'), 'circle-help'));
    c.appendChild(pie({ t: T('mvVolverAvatares'), i: 'arrow-left', f: irA('avatar') }));
  };

  /* ── mi isla ── el relieve de dia o de noche, con lo visitado y lo guardado. Se abre con la luz de esa hora */
  function relieveDe(noche) {
    var g = G.relieve(); if (!noche) return g; g.querySelector('image').setAttribute('href', './datos/cuerpo/isla-relieve-noche.webp');
    g.querySelectorAll('stop').forEach(function (s) { s.setAttribute('stop-color', '#0e1822'); }); g.querySelectorAll('linearGradient').forEach(function (l) { l.id = l.id.replace('mo-', 'mv-'); }); g.querySelectorAll('rect').forEach(function (r) { r.setAttribute('fill', r.getAttribute('fill').replace('mo-', 'mv-')); }); return g;
  }
  PINTA.isla = function (c, p) {
    var vi = visitas(), fa = favs(), solo = p.que || (vi.length || !fa.length ? 'v' : 'f'), l = solo === 'v' ? vi : fa; if (p.noche == null) p.noche = hora() === 'noche';
    c.appendChild(intro({ t: T('mvMiIsla'), x: l.length ? T('mvIslaX') : solo === 'v' ? T('mvSinVisitas') : T('mvSinFavoritos'), foto: 'ciudad-laguna', j: 'gorra' }));
    var dice = solo === 'v' ? T('mvNVisitados', { n: vi.length }) : T('mvNFavoritos', { n: fa.length });
    /* la imagen es el dibujo, no la caja: con el boton de la luz dentro, un lector de pantalla no lo oiria */
    var s = SVG('svg', { viewBox: '0 0 ' + M.dia.isla.w + ' ' + M.dia.isla.h, preserveAspectRatio: 'xMidYMid meet', role: 'img', 'aria-label': guion([T('mvMiIsla'), dice]) }, [relieveDe(p.noche)].concat(l.map(function (x) { var q = G.px(x); return SVG('circle', { cx: q[0].toFixed(1), cy: q[1].toFixed(1), r: 4.6, 'class': 'pu ' + solo }); })));
    c.appendChild(h('div', { cls: 'mo-isla mv-isla' + (p.noche ? ' noche' : '') }, [s, h('span', { cls: 'rotulo', 'aria-hidden': 'true', txt: dice }), bt({ cls: 'mv-luz', 'data-op': 'luz', 'data-k': 'luz', 'aria-pressed': String(!!p.noche), toque: function () { p.noche = !p.noche; pintar(false); } }, [ic(p.noche ? 'sun' : 'moon'), h('span', { txt: p.noche ? T('mvDeDia') : T('mvDeNocheT') })]), G.credito()]));
    c.appendChild(chips([{ id: 'v', i: 'flag', t: guion([T('mvVisitados'), String(vi.length)]), si: solo === 'v', f: function () { p.que = 'v'; pintar(false); } }, { id: 'f', i: 'heart', t: guion([T('mvFavoritos'), String(fa.length)]), si: solo === 'f', f: function () { p.que = 'f'; pintar(false); } }], 'dos'));
    var b3 = D.getElementById('isla3d-btn');
    c.appendChild(ops([l.length ? { id: 'mapa', i: 'map', t: T('modoVerEnMapa'), s: T('mvAlMapaS'), f: function () { Z.alMapa({ t: solo === 'v' ? T('mvVisitados') : T('mvFavoritos'), s: dice, ps: l.map(function (x) { return { lat: x.lat, lng: x.lng, i: solo === 'v' ? 'flag' : 'heart', a: corto(x), f: abreLugar(x) }; }) }); } } : null,
      b3 && !b3.hidden ? { id: '3d', i: 'mountain', t: T('modo3D'), s: T('mv3DS'), f: function () { M.hoy.cerrar(true); U.abre('isla3d')(); } } : null, { id: 'visitas', i: 'flag', t: T('mvVisitas'), s: T('mvVisitasS'), f: irA('visitas') }]));
    c.appendChild(pie({ t: T('mvVerLogros'), i: 'star', f: irA('logros') }));
  };

  PINTA.logros = function (c) {
    c.appendChild(intro({ t: T('mvLogros'), x: T('mvLogrosX'), foto: 'ciudad-laguna', j: 'fiesta' })); var q = con('perfil', c); if (!q) return;
    var L = q.logros(), ya = q.conseguidos(), n = L.length, s = siguiente(q);
    c.appendChild(h('section', { cls: 'mo-tj mv-pro' }, [anillo(ya.length, n, Math.round(ya.length / n * 100) + (G.zh() ? '%' : '\u00a0%')), h('div', { cls: 't' }, [h('h2', { txt: T('mvSellos', { i: ya.length, m: n }) }), h('p', { txt: s.n ? T('perfilSiguienteLogro', { n: s.n - s.v, logro: q.nombreLogro(s.b) }) : T('mvTodosSellos') })])]));
    c.appendChild(h('div', { cls: 'mv-sel' }, L.map(function (b) { var t = ya.indexOf(b.key) >= 0, e = sello(q, b, t); return h('div', { cls: 'se ' + e.cls }, [h('span', { cls: 'i', 'aria-hidden': 'true', txt: b.icon }), h('strong', { txt: q.nombreLogro(b) }), h('small', { txt: e.s }), e.p != null ? h('span', { cls: 'ba', 'aria-hidden': 'true' }, h('i', { style: 'width:' + Math.round(Math.min(1, e.p) * 100) + '%' })) : null]); })));
    c.appendChild(pie({ t: T('mvCondiciones'), i: 'circle-help', f: function () { condiciones(q); } }));
  };
  function condiciones(q) {
    var su = lugares(['teide', 'pico-teide-cumbre', 'mir-rambleta-teide']).map(corto), un; try { un = new Intl.ListFormat(G.loc(), { type: 'disjunction' }).format(su); } catch (e) { un = su.join(', '); }
    hoja(T('mvCondiciones'), [h('ul', { cls: 'mv-cond' }, q.logros().map(function (b) { return h('li', {}, [h('span', { 'aria-hidden': 'true', txt: b.icon }), h('div', {}, [h('strong', { txt: q.nombreLogro(b) }), h('small', { txt: b.min ? T('mvCondN', { n: b.min }) : T('mvCondCumbre', { l: un }) })])]); })), h('p', { txt: T('mvComoMarcar') })]);
  }

  /* ── el pasaporte ── el nombre, la imagen y quien lo ve */
  PINTA.pasaporte = function (c, p) {
    c.appendChild(intro({ t: T('mvEditarP'), x: T('mvEditarX'), foto: 'ciudad-laguna', j: 'gorra' })); var q = con('perfil', c); if (!q) return;
    var st = ST(), a = q.avatar(), i = h('input', { type: 'text', cls: 'mv-inp', id: 'mv-nombre', maxlength: 24, autocomplete: 'nickname', enterkeyhint: 'done', 'data-k': 'nombre' });   // sin ayuda dentro: la etiqueta de encima ya lo dice, y en el campo no cabia
    i.value = p.n != null ? p.n : st.nombre || ''; i.addEventListener('input', function () { p.n = i.value; });
    var guarda = function () { var si = q.nombre(i.value); p.n = null; if (si) U.aviso(T('perfilGuardado')); volver(); };
    c.appendChild(h('form', { cls: 'mo-tj mv-for', novalidate: true }, [bt({ cls: 'mv-gb', 'data-op': 'av', 'aria-label': T('perfilElegirAvatar'), toque: irA('avatar') }, [dibujo(a.id), h('i', { cls: 'lp', 'aria-hidden': 'true' }, ic('pencil'))]), h('label', { 'for': 'mv-nombre' }, [h('span', { txt: T('mvApodo') }), i])]));
    c.lastChild.addEventListener('submit', function (e) { e.preventDefault(); guarda(); });
    var nu = q.sesion() ? q.nube() ? T('mvCopiaSi') : T('mvCopiaNo') : T('mvCopiaSin');
    c.appendChild(ops([{ id: 'avatar', i: 'circle-user-round', t: T('mvAvatar'), s: q.nombreAvatar(a.id), f: irA('avatar') }, { id: 'idioma', i: 'languages', t: T('modoIdioma'), s: nomLengua(), f: function () { if (M.cuenta) ver('idioma'); else U.abre('idioma')(); } }, { id: 'quien', i: 'eye', t: T('mvQuien'), s: T('mvQuienS'), f: function () { hoja(T('mvQuien'), [h('p', { txt: T('mvQuienX') })]); } }, { id: 'copia', i: 'cloud', t: T('mvCopia'), s: nu, f: function () { if (M.cuenta) ver('sincro'); else U.abre('cuenta')(); } }]));
    c.appendChild(pie({ t: T('mvGuardarP'), i: 'check', f: guarda }));
  };

  /* ── mis visitas ── lo visitado y lo que falta de lo guardado. Las comprobadas son las marcadas estando alli */
  PINTA.visitas = function (c, p) {
    var vi = visitas(), fa = favs().filter(function (x) { return vi.indexOf(x) < 0; }), q = con('perfil'), co = [], solo = p.que || 'v'; try { co = window.AppLogros.comprobadas(); } catch (e) {}
    c.appendChild(intro({ t: T('mvVisitas'), x: vi.length ? T('mvVisitasX') : T('mvSinVisitas'), foto: 'teresitas', j: 'sol' }));
    if (q) { var s = siguiente(q); c.appendChild(h('section', { cls: 'mo-tj mv-pro' }, [anillo(s.v, s.n || s.v, s.n ? s.v + ' / ' + s.n : String(s.v)), h('div', { cls: 't' }, [h('h2', { txt: T('mvNVisitados', { n: vi.length }) }), h('p', { txt: s.n ? T('perfilSiguienteLogro', { n: s.n - s.v, logro: q.nombreLogro(s.b) }) : T('mvTodosSellos') })])])); }
    c.appendChild(chips([{ id: 'v', i: 'flag', t: guion([T('mvVisitados'), String(vi.length)]), si: solo === 'v', f: function () { p.que = 'v'; pintar(false); } }, { id: 'p', i: 'heart', t: guion([T('mvPendientes'), String(fa.length)]), si: solo === 'p', f: function () { p.que = 'p'; pintar(false); } }], 'dos'));
    var l = (solo === 'v' ? vi.slice().reverse() : fa), ve = p.todos ? l : l.slice(0, 12);
    if (l.length) c.appendChild(lista(ve.map(function (x) { var ok = co.indexOf(x.id) >= 0; return fila({ k: 'l-' + x.id, id: 'l-' + x.id, r: U.FOTOS[x.id] ? h('span', { cls: 'fo', 'aria-hidden': 'true' }, h('img', { src: G.foto(x.id), alt: '' })) : h('span', { cls: 'e', 'aria-hidden': 'true', txt: x.emoji || '📍' }), t: corto(x), s: G.categoria(x), e: solo === 'v' ? h('span', { cls: 'mo-eti ' + (ok ? 'bien' : 'gris') }, [ic(ok ? 'badge-check' : 'flag'), T(ok ? 'mvComprobada' : 'mvMarcada')]) : null, f: abreLugar(x) }); }).concat(l.length > ve.length ? [fila({ k: 'todos', id: 'todos', i: 'chevron-down', t: T('mhVerMas', { n: l.length - ve.length }), f: function () { p.todos = true; pintar(false); } })] : [])));
    else c.appendChild(ayuda(solo === 'v' ? T('mvComoMarcar') : favs().length ? T('mvNadaPend') : T('mvSinFavoritos')));
    if (q) c.appendChild(nota(T('perfilVisitaVerdad'), 'badge-check'));
    c.appendChild(pie({ t: T('mvVerIsla'), i: 'map-pinned', f: irA('isla') }));
  };

  /* ══ ARRANQUE ══════════════════════════════════════════════════════════════════════════════════════════════════════ */
  /* el pase, se abra como se abra: el boton, un enlace (#pase, #pase-rutas), un aviso o la ruta que iba en marcha */
  function abrirPase(o) {
    o = o || {}; var v = o.vista || '', m = pase(), r;
    if (!activo()) return;
    if (v.indexOf('marcha:') === 0 && o.nativa && m) { r = m.ruta(v.slice(7)); if (r) { m.reanudar(r, o.nativa); if (m.marcha()) { Z.dentroDe(['pase', 'rutas'], 'marcha'); return; } } }
    if (v === 'sigue' || m && m.marcha() && !v) { Z.dentroDe(['pase', 'rutas'], 'marcha'); return; }
    if (v === 'rutas' || v === 'tesoro') Z.dentroDe(['pase'], v);
    else if (v.indexOf('ruta:') === 0) { r = v.slice(5); if (m && !m.marcha() && m.medias() && m.medias().r.id === r) Z.dentroDe(['pase', 'rutas'], 'marcha'); else Z.dentroDe(['pase', 'rutas'], 'ruta', { id: r }); }
    else abrir('pase');
  }
  function abrirViaje() { if (activo()) abrir('viaje'); }

  /* AL GIRAR EL MOVIL. Tumbado esta el panel de siempre: se abre por el mismo sitio, sin parar la ruta ni la voz. Al ponerlo derecho se
     vuelve a la pagina, con su «atras». Lo del historial, como en modos-sos.js: primero se van las entradas de uno y luego llegan las del
     otro */
  var GIRADA = null;
  function trasElHistorial(re, f) { var n = 0; (function mira() { var s = history.state; if (s && re.test(s.tgPanel || '') && n++ < 60) { setTimeout(mira, 25); return; } f(); })(); }
  function girar(a, pila) {
    var de = DEL_PASE.indexOf(a.v) >= 0 ? 'pase' : DE_VIAJE.indexOf(a.v) >= 0 ? 'perfil' : ''; if (!de) return false;
    var v = a.v === 'marcha' && pase() && pase().marcha() ? 'sigue' : a.v === 'ruta' ? 'ruta:' + a.d.id : a.v === 'rutas' ? 'rutas' : /^(tesoro|pista|pistano|hallada)$/.test(a.v) ? 'tesoro' : '';
    GIRADA = { de: de, pila: pila, v: v };
    trasElHistorial(/^m(o-hoy|v-)/, function () { if (activo()) { if (!Z.abierto()) { GIRADA = null; Z.poner(pila); } return; } if (de === 'pase') PANEL.pase({ vista: v, traida: true }); else PANEL.perfil(); });
    return true;
  }
  /* los paneles de siempre, los de verdad: los que habia antes de cambiarlos por las paginas */
  var PANEL = { pase: window.abrirPase, perfil: window.abrirPerfil };
  function perfilAbierto() { var e = D.getElementById('perfil-panel'); return !!(e && !e.hidden); }
  /* de vuelta: el panel de siempre esta abierto y ya hay paginas. Se sigue en la pagina de antes de girar o, si en el panel se ha ido a otra
     cosa (o se entro por un enlace, #pase-tesoro, y este fichero llega despues), en la que toca */
  function vistaDe(q) { var e = q.vista(); return !e || e.v === 'inicio' ? '' : e.v === 'ruta' ? 'ruta:' + e.id : e.v === 'marcha' ? pase().marcha() ? 'sigue' : '' : e.v; }
  function traer() {
    var q = nuevo('pase'), f = nuevo('perfil'), g = GIRADA; if (!activo() || traer.va) return; var de = q && q.abierto() ? 'pase' : f && perfilAbierto() ? 'perfil' : ''; if (!de) { if (!Z.abierto()) barra(); return; }
    var v = de === 'pase' ? vistaDe(q) : ''; if (g && g.de !== de) g = null; GIRADA = null; traer.va = true; if (de === 'pase') q.soltar(); else f.cerrar();
    var n = 0; (function mira() {
      if ((de === 'pase' ? q.abierto() : perfilAbierto()) && n++ < 40) { setTimeout(mira, 30); return; } traer.va = false; if (!activo()) return;
      if (de === 'perfil') { if (g) Z.poner(g.pila); else abrir('viaje'); } else if (g && g.v === v && v !== 'sigue') Z.poner(g.pila); else abrirPase({ vista: v });
    })();
  }

  function iniciar() {
    var P = Z.panel();
    window.abrirPase = function (o) { if (activo()) abrirPase(o); else PANEL.pase.apply(this, arguments); };
    window.abrirPerfil = function () { if (activo()) abrirViaje(); else PANEL.perfil.apply(this, arguments); };
    /* a uno de la version de antes (nuevo()) no se le quita su panel: es el que funciona */
    Z.alLlegar('TG_PASE', function (q) { if (!q.motor) return; Z.enSuLugar('pase-panel', 'pase-abierto', abrirPase)(q); enganchar('pase', q); });
    Z.alLlegar('TG_PERFIL', function (q) { if (q.modos) Z.enSuLugar('perfil-panel', 'perfil-abierto', abrirViaje)(q); });
    U.ABRE.pase = function () { abrirPase(); }; U.ABRE.viaje = abrirViaje; U.ABRE.perfil = abrirViaje;
    var lo = U.ABRE.logros; U.ABRE.logros = function () { if (activo()) Z.dentroDe(['viaje'], 'logros'); else lo(); };
    Z.GIRAN.push(girar);
    /* se ha ido a otra pagina: lo que se oia desde una lista se calla (la ruta en marcha, no), y el tesoro deja de mirar la ubicacion */
    P.addEventListener('mo-pagina', function (e) {
      var m = pase(), v = e.detail; if (m) { if (!m.marcha() && v !== 'ruta') { OYE = null; m.callar(); } if (m.tes() && !/^(tesoro|pista|pistano|hallada)$/.test(v || '')) { COMP = null; m.dejarTesoro(); } }
      if (v !== 'mirador' && VE && VE.parar) { VE.parar(); VE = null; } P.classList.toggle('mv-en', !!v && (DEL_PASE.indexOf(v) >= 0 || DE_VIAJE.indexOf(v) >= 0)); barra();
    });
    window.addEventListener('favorites:changed', function () { repintar('viaje', 'isla', 'visitas'); });
    try { speechSynthesis.addEventListener('voiceschanged', function () { var m = pase(); if (!m || !m.voz().habla) repintar('ruta', 'marcha', 'pista', 'hallada'); }); } catch (e) {}
    window.addEventListener('resize', function () { setTimeout(function () { barra(); traer(); }, 60); });
    U.oir(function () { barra(); });
    /* si el panel de siempre ya estaba abierto (se entro por un enlace, o la ruta iba en marcha) y este fichero llega despues, se pasa aqui */
    if (activo()) traer(); barra(); U.pintarBarra();
  }
  /* para modulos/modos-cuenta.js y para tools/probar_modos_viaje.js */
  M.viaje = { abrir: abrirPase, paginas: DEL_PASE.concat(DE_VIAJE), filas: MODOS_VIAJE_UI, con: con, dePerfil: DE_PERFIL, piezas: { ancho: ancho, anillo: anillo, placa: placa, dibujo: dibujo, portada: portada, irA: irA, nomLengua: nomLengua, ajustesUbi: ajustesUbi }, hora: hora, barra: function () { return BA; }, girar: girar,
    estado: function () { return { oye: OYE, comprueba: !!COMP, mira: VE && { k: VE.k, listo: !!VE.R, mal: VE.mal }, girada: !!GIRADA }; } };
  iniciar();
})();
