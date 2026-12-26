/* modulos/pase.js — el «Pase de viaje» (21 de noviembre de 2026).

   QUE ES. Jerome, el 20 de noviembre de 2026: juntar en un «Pase de viaje» las rutas en coche
   con audio, las busquedas del tesoro y «¿Qué estoy viendo?», y prepararlo «de momento gratis».
   Se abre desde la tarjeta «Pase de viaje» de la pestaña «Viaje» del pasaporte (modulos/perfil.js),
   como «Su cuerpo» desde la suya, y con el enlace #pase. Todo va marcado «Gratis por ahora»: no hay
   cobro, ni cuenta, ni nada que pagar. Cuando se decida el precio, el cobro va delante de abrir()
   y nada de lo que hay aqui cambia. La seguridad (avisos, cierres, el SOS) nunca se cobra: en las
   rutas, los avisos de cada parada y el enlace a «Antes de salir» salen siempre.

   LAS RUTAS EN COCHE (RUTAS). Ocho, las de Turismo de Tenerife: el Teide por Las Cañadas, Anaga,
   Teno con Masca y Garachico, el norte y, desde el 1 de diciembre de 2026, la ruta del vino, el sur,
   la costa este y el oeste. Sus paradas son lugares de la app (places[], por su id): lo que se lee al llegar es
   la descripcion de cada uno, la misma de su ficha, en el idioma de la app (o en el que la ficha
   la tenga, con la voz de ese idioma). Al llegar a menos de RADIO_PARADA de una parada se lee sola,
   en el orden en que se pase y en los dos sentidos (ver empezar(), 1 de diciembre de 2026)
   (watchPosition, con la pantalla encendida: Wake Lock); nadie tiene que tocar el movil, y el
   primer aviso de la pantalla de la ruta es que quien conduce no lo toca. En la app de iPhone, la
   ruta sigue con la pantalla apagada: la lleva el plugin nativo PaseRuta, con la misma logica (ver
   nativa(), 1 de diciembre de 2026); en la web no se puede. El dibujo de la
   carretera lo calcula OSRM (router.project-osrm.org, el servidor de rutas que la app ya usa),
   al que se le mandan solo las paradas, nunca la posicion de nadie; se guarda en el dispositivo
   (TRAZADO_CLAVE). Uno mas sencillo, con los km y el tiempo de cada ruta, va ya en RUTAS (del mismo
   OSRM, el 26 de diciembre de 2026): sale desde el principio y sin conexion, donde antes salian
   lineas rectas.

   UNA RUTA A MEDIAS NO SE PIERDE (26 de diciembre de 2026, nota 163). Se perdia con un «atras» sin
   querer o si el movil cerraba la pagina, y habia que empezar otra vez, con las paradas ya contadas
   por contar. Ahora se guarda en el dispositivo que paradas se han contado (MARCHA_CLAVE; nunca la
   posicion), y «Seguir la ruta» sigue donde iba. «Terminar» la borra; si no, a los tres dias.

   LOS TRES MODOS (nota 163). modulos/modos-viaje.js enseña el «Pase» con sus propias paginas y con
   este motor (TG_PASE.motor, al final): las rutas, la voz, el tesoro y lo que se guarda son de aqui.

   LA BUSQUEDA DEL TESORO (TESORO). Garachico, tres pistas a pie. Los sitios y los datos de cada
   pista estan comprobados uno a uno (ver TESORO, con la fuente de cada cosa): NO salen de las
   fichas de la app, porque al cotejarlas varias de Garachico tenian la posicion corrida (el faro,
   a 370 m tierra adentro; el convento, a unos 175 m; la playa del Muelle, a unos 160 m) y la de la
   playa decia «arena negra» donde Turismo de Tenerife dice «callaos y arena». Se corrigio aparte
   el 22 de noviembre de 2026: el convento y la playa, en su sitio (Catastro y Turismo de Tenerife),
   la playa con «callaos y arena», y la ficha del faro, de la que no se encontro ninguna fuente,
   fuera. Solo se guarda que pistas estan encontradas, en el dispositivo (TESORO_CLAVE), y
   «Empezar de nuevo» lo borra.

   «¿QUÉ ESTOY VIENDO?» vive en modulos/horizonte.js; este fichero solo pide el permiso de los
   sensores en el mismo toque (iOS no lo deja pedir despues) y lo abre.

   «CÓMO FUNCIONA» (COMO, 1 de diciembre de 2026): la leyenda de cada uno de los tres modos, plegada
   en su tarjeta, arriba de las rutas y en la busqueda, y en la hoja del «?» de horizonte.js.

   COMO SE PINTA. Con createElement y textContent; innerHTML solo para los SVG de este fichero.
   Los textos, de PASE_UI (once idiomas). Cada pantalla es una entrada del historial: el boton
   «atras» del movil vuelve a la anterior. Al cambiar de idioma se repinta (TG_IDIOMA). */
(function () {
  'use strict';
  if (window.TG_PASE) return;

  var RADIO_PARADA = 350;      // m: en coche, a 50 km/h son unos 25 s antes de llegar
  var RADIO_TESORO = 30;       // m: a pie, a unos pasos del sitio
  var MARGEN_TESORO = 60;      // m: con mas margen que esto en el GPS no se da nada por encontrado
  var LEJOS_TESORO = 3000;     // m del centro de Garachico: mas lejos, la busqueda se juega alli
  var TESORO_CLAVE = 'tenerife.pase.tesoro';
  /* v2 (nota 163): los de la v1 daban un rodeo. OSRM, por su cuenta, no deja dar la vuelta en una parada, y en la de
     Anaga seguia 9 km de mas, hasta donde se puede girar, y volvia: 43 km donde son 34 (continue_straight=false) */
  var TRAZADO_CLAVE = 'tenerife.pase.trazado.v2.';
  var MARCHA_CLAVE = 'tenerife.pase.marcha';
  var MARCHA_VALE = 3 * 864e5;   // ms: a los tres dias, una ruta a medias ya no es la de este paseo
  var OSRM = 'https://router.project-osrm.org/route/v1/driving/';

  /* SIN-TRADUCIR: PASE_LOCALE codigos de idioma para Intl (numeros), no textos */
  var PASE_LOCALE = { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', nl: 'nl-NL', zh: 'zh-CN', zht: 'zh-TW', bg: 'bg-BG', pl: 'pl-PL', ro: 'ro-RO' };

  var PASE_UI = {
    "paseIntro": {"es": "Tres cosas nuevas para recorrer la isla. Gratis por ahora.", "en": "Three new ways to explore the island. Free for now.", "fr": "Trois nouveautés pour parcourir l’île. Gratuites pour l’instant.", "de": "Drei neue Möglichkeiten, die Insel zu erkunden. Vorerst kostenlos.", "it": "Tre novità per girare l’isola. Gratis per ora.", "nl": "Drie nieuwe manieren om het eiland te verkennen. Voorlopig gratis.", "zh": "三种游览全岛的新方式，目前免费。", "zht": "三種遊覽全島的新方式，目前免費。", "bg": "Три нови начина да разгледате острова. Засега безплатно.", "pl": "Trzy nowe sposoby na zwiedzanie wyspy. Na razie bezpłatnie.", "ro": "Trei moduri noi de a descoperi insula. Gratuit deocamdată."},
    "paseAbrir": {"es": "Abrir", "en": "Open", "fr": "Ouvrir", "de": "Öffnen", "it": "Apri", "nl": "Openen", "zh": "打开", "zht": "打開", "bg": "Отвори", "pl": "Otwórz", "ro": "Deschideți"},
    "paseHzTit": {"es": "¿Qué estoy viendo?", "en": "What am I looking at?", "fr": "Qu’est-ce que je vois ?", "de": "Was sehe ich da?", "it": "Che cosa sto guardando?", "nl": "Wat zie ik daar?", "zh": "我看到的是什么？", "zht": "我看到的是什麼？", "bg": "Какво виждам?", "pl": "Na co patrzę?", "ro": "Ce văd?"},
    "paseHzLema": {"es": "Apunte al horizonte y le dice qué cima, qué pueblo o qué isla tiene delante.", "en": "Point at the horizon and it tells you which peak, town or island is in front of you.", "fr": "Pointez l’horizon : l’app vous dit quel sommet, quelle localité ou quelle île vous avez devant vous.", "de": "Richten Sie das Handy auf den Horizont, und die App sagt Ihnen, welcher Gipfel, welcher Ort oder welche Insel vor Ihnen liegt.", "it": "Punti l’orizzonte e l’app le dice quale cima, quale paese o quale isola ha davanti.", "nl": "Richt op de horizon en de app vertelt welke top, welke plaats of welk eiland u voor zich hebt.", "zh": "把手机对准地平线，应用会告诉您眼前是哪座山峰、哪个村镇或哪座岛。", "zht": "把手機對準地平線，應用程式會告訴您眼前是哪座山峰、哪個村鎮或哪座島。", "bg": "Насочете телефона към хоризонта и приложението ще ви каже кой връх, кое селище или кой остров е пред вас.", "pl": "Wystarczy skierować telefon na horyzont, a aplikacja powie, jaki szczyt, jaka miejscowość albo jaka wyspa jest przed nami.", "ro": "Îndreptați telefonul spre orizont și aplicația vă spune ce vârf, ce localitate sau ce insulă aveți în față."},
    "paseRutasTit": {"es": "Rutas en coche con audio", "en": "Driving routes with audio", "fr": "Itinéraires en voiture avec audio", "de": "Autorouten mit Audio", "it": "Itinerari in auto con audio", "nl": "Autoroutes met audio", "zh": "带语音讲解的自驾路线", "zht": "附語音導覽的自駕路線", "bg": "Маршрути с кола с аудиогид", "pl": "Trasy samochodowe z audio", "ro": "Trasee cu mașina, cu audio"},
    "paseRutasLema": {"es": "Ocho rutas por la isla: la app le cuenta cada parada al llegar, sin tocar el móvil.", "en": "Eight routes around the island: the app tells you about each stop as you arrive, hands-free.", "fr": "Huit itinéraires sur l’île : l’app vous présente chaque arrêt à votre arrivée, sans toucher au téléphone.", "de": "Acht Routen über die Insel: Die App erzählt an jedem Halt etwas dazu, ohne dass jemand das Handy anfassen muss.", "it": "Otto itinerari sull’isola: l’app le racconta ogni tappa all’arrivo, senza toccare il telefono.", "nl": "Acht routes over het eiland: de app vertelt bij aankomst over elke stop, zonder dat u de telefoon aanraakt.", "zh": "八条环岛路线：每到一站，应用都会自动讲解，无需操作手机。", "zht": "八條環島路線：每到一站，應用程式都會自動講解，無需操作手機。", "bg": "Осем маршрута из острова: при всяка спирка приложението разказва за нея, без да пипате телефона.", "pl": "Osiem tras po wyspie: aplikacja opowiada o każdym przystanku po dotarciu na miejsce, bez dotykania telefonu.", "ro": "Opt trasee pe insulă: aplicația vă povestește fiecare oprire când ajungeți, fără să atingeți telefonul."},
    "paseRuta_teide": {"es": "El Teide por Las Cañadas", "en": "Teide through Las Cañadas", "fr": "Le Teide par Las Cañadas", "de": "Der Teide durch Las Cañadas", "it": "Il Teide attraverso Las Cañadas", "nl": "De Teide via Las Cañadas", "zh": "经拉斯卡尼亚达斯前往泰德峰", "zht": "經拉斯卡尼亞達斯前往泰德峰", "bg": "Тейде през Лас Канядас", "pl": "Teide przez Las Cañadas", "ro": "Teide prin Las Cañadas"},
    "paseRuta_anaga": {"es": "Anaga", "en": "Anaga", "fr": "Anaga", "de": "Anaga", "it": "Anaga", "nl": "Anaga", "zh": "阿纳加", "zht": "阿納加", "bg": "Анага", "pl": "Anaga", "ro": "Anaga"},
    "paseRuta_teno": {"es": "Teno: Masca y Garachico", "en": "Teno: Masca and Garachico", "fr": "Teno : Masca et Garachico", "de": "Teno: Masca und Garachico", "it": "Teno: Masca e Garachico", "nl": "Teno: Masca en Garachico", "zh": "特诺：马斯卡与加拉奇科", "zht": "特諾：馬斯卡與加拉奇科", "bg": "Тено: Маска и Гарачико", "pl": "Teno: Masca i Garachico", "ro": "Teno: Masca și Garachico"},
    "paseRuta_norte": {"es": "El norte", "en": "The north", "fr": "Le nord", "de": "Der Norden", "it": "Il nord", "nl": "Het noorden", "zh": "北部", "zht": "北部", "bg": "Северът", "pl": "Północ", "ro": "Nordul"},
    "paseRuta_vino": {"es": "La ruta del vino", "en": "The wine route", "fr": "La route des vins", "de": "Die Weinroute", "it": "La strada del vino", "nl": "De wijnroute", "zh": "葡萄酒之路", "zht": "葡萄酒之路", "bg": "Пътят на виното", "pl": "Szlak wina", "ro": "Drumul vinului"},
    "paseRuta_sur": {"es": "El sur", "en": "The south", "fr": "Le sud", "de": "Der Süden", "it": "Il sud", "nl": "Het zuiden", "zh": "南部", "zht": "南部", "bg": "Югът", "pl": "Południe", "ro": "Sudul"},
    "paseRuta_este": {"es": "La costa este", "en": "The east coast", "fr": "La côte est", "de": "Die Ostküste", "it": "La costa est", "nl": "De oostkust", "zh": "东海岸", "zht": "東海岸", "bg": "Източният бряг", "pl": "Wschodnie wybrzeże", "ro": "Coasta de est"},
    "paseRuta_oeste": {"es": "El oeste", "en": "The west", "fr": "L’ouest", "de": "Der Westen", "it": "L’ovest", "nl": "Het westen", "zh": "西部", "zht": "西部", "bg": "Западът", "pl": "Zachód", "ro": "Vestul"},
    "paseDeA": {"es": "De {a} a {b}", "en": "From {a} to {b}", "fr": "De {a} à {b}", "de": "Von {a} nach {b}", "it": "Da {a} a {b}", "nl": "Van {a} naar {b}", "zh": "从{a}到{b}", "zht": "從{a}到{b}", "bg": "От {a} до {b}", "pl": "{a} – {b}", "ro": "De la {a} la {b}"},
    "paseParadas": {"es": "{n} paradas", "en": "{n} stops", "fr": "{n} arrêts", "de": "{n} Stationen", "it": "{n} tappe", "nl": "{n} stops", "zh": "{n} 站", "zht": "{n} 站", "bg": "{n} спирки", "pl": "{n} przystanków", "ro": "Opriri: {n}"},
    "paseKmT": {"es": "{km} km · unos {t} en coche", "en": "{km} km · about {t} by car", "fr": "{km} km · environ {t} en voiture", "de": "{km} km · etwa {t} mit dem Auto", "it": "{km} km · circa {t} in auto", "nl": "{km} km · ongeveer {t} met de auto", "zh": "{km} 公里 · 驾车约 {t}", "zht": "{km} 公里 · 開車約 {t}", "bg": "{km} км · около {t} с кола", "pl": "{km} km · ok. {t} samochodem", "ro": "{km} km · cam {t} cu mașina"},
    "paseDur": {"es": "{h} h {m} min", "en": "{h} h {m} min", "fr": "{h} h {m} min", "de": "{h} Std. {m} Min.", "it": "{h} h {m} min", "nl": "{h} u {m} min", "zh": "{h} 小时 {m} 分钟", "zht": "{h} 小時 {m} 分鐘", "bg": "{h} ч {m} мин", "pl": "{h} godz. {m} min", "ro": "{h} h {m} min"},
    "paseDurMin": {"es": "{m} min", "en": "{m} min", "fr": "{m} min", "de": "{m} Min.", "it": "{m} min", "nl": "{m} min", "zh": "{m} 分钟", "zht": "{m} 分鐘", "bg": "{m} мин", "pl": "{m} min", "ro": "{m} min"},
    "paseKm": {"es": "{n} km", "en": "{n} km", "fr": "{n} km", "de": "{n} km", "it": "{n} km", "nl": "{n} km", "zh": "{n} 公里", "zht": "{n} 公里", "bg": "{n} км", "pl": "{n} km", "ro": "{n} km"},
    "paseM": {"es": "{n} m", "en": "{n} m", "fr": "{n} m", "de": "{n} m", "it": "{n} m", "nl": "{n} m", "zh": "{n} 米", "zht": "{n} 公尺", "bg": "{n} м", "pl": "{n} m", "ro": "{n} m"},
    "paseA": {"es": "a {d}", "en": "{d} away", "fr": "à {d}", "de": "{d} entfernt", "it": "a {d}", "nl": "op {d}", "zh": "距离 {d}", "zht": "距離 {d}", "bg": "на {d}", "pl": "{d} stąd", "ro": "la {d}"},
    "paseConducir": {"es": "Quien conduce no toca el móvil: póngalo en el soporte antes de salir o déjeselo al copiloto.", "en": "Whoever is driving doesn’t touch the phone: put it in the holder before you set off, or give it to your passenger.", "fr": "Le conducteur ne touche pas au téléphone : placez-le sur son support avant de partir ou confiez-le au passager.", "de": "Wer fährt, fasst das Handy nicht an: Stecken Sie es vor der Abfahrt in die Halterung oder geben Sie es dem Beifahrer.", "it": "Chi guida non tocca il telefono: lo metta nel supporto prima di partire o lo lasci al passeggero.", "nl": "Wie rijdt, raakt de telefoon niet aan: zet hem voor vertrek in de houder of geef hem aan de passagier.", "zh": "开车的人不要碰手机：出发前把手机放到支架上，或交给副驾驶。", "zht": "開車的人不要碰手機：出發前把手機放到支架上，或交給副駕駛。", "bg": "Шофьорът не пипа телефона: сложете го в стойката преди тръгване или го дайте на спътника си.", "pl": "Kierowca nie dotyka telefonu: przed wyjazdem trzeba go umieścić w uchwycie albo dać pasażerowi.", "ro": "Cine conduce nu atinge telefonul: puneți-l în suport înainte de plecare sau lăsați-l pasagerului din dreapta."},
    "paseVozNota": {"es": "Cada parada se lee en voz alta al llegar, con la voz del móvil. Hace falta la ubicación, la app abierta y la pantalla encendida.", "en": "Each stop is read aloud as you arrive, using the phone’s voice. It needs your location, with the app open and the screen on.", "fr": "Chaque arrêt est lu à voix haute à votre arrivée, avec la voix du téléphone. Il faut la localisation, l’app ouverte et l’écran allumé.", "de": "Jeder Halt wird bei der Ankunft mit der Stimme des Handys vorgelesen. Dafür braucht es den Standort, die geöffnete App und den eingeschalteten Bildschirm.", "it": "Ogni tappa viene letta ad alta voce all’arrivo, con la voce del telefono. Servono la posizione, l’app aperta e lo schermo acceso.", "nl": "Elke stop wordt bij aankomst voorgelezen met de stem van de telefoon. Daarvoor zijn uw locatie, de geopende app en een ingeschakeld scherm nodig.", "zh": "每到一站，手机会用语音朗读介绍。需要开启定位，并保持应用打开、屏幕常亮。", "zht": "每到一站，手機會用語音朗讀介紹。需要開啟定位，並保持應用程式開啟、螢幕常亮。", "bg": "Всяка спирка се прочита на глас при пристигане, с гласа на телефона. Нужни са местоположението, отвореното приложение и включен екран.", "pl": "Każdy przystanek jest odczytywany na głos po dotarciu, głosem telefonu. Potrzebna jest lokalizacja, otwarta aplikacja i włączony ekran.", "ro": "Fiecare oprire este citită cu voce tare când ajungeți, cu vocea telefonului. Este nevoie de localizare, de aplicația deschisă și de ecranul aprins."},
    "paseSinVoz": {"es": "Este móvil no tiene voz instalada para este idioma: cada parada saldrá en la pantalla.", "en": "This phone has no voice installed for this language: each stop will be shown on screen.", "fr": "Ce téléphone n’a pas de voix installée pour cette langue : chaque arrêt s’affichera à l’écran.", "de": "Auf diesem Handy ist keine Stimme für diese Sprache installiert: Jeder Halt erscheint auf dem Bildschirm.", "it": "Questo telefono non ha una voce installata per questa lingua: ogni tappa comparirà sullo schermo.", "nl": "Op deze telefoon is geen stem voor deze taal geïnstalleerd: elke stop verschijnt op het scherm.", "zh": "这部手机没有安装该语言的语音：每一站的介绍会显示在屏幕上。", "zht": "這支手機沒有安裝該語言的語音：每一站的介紹會顯示在螢幕上。", "bg": "На този телефон няма инсталиран глас за този език: всяка спирка ще се показва на екрана.", "pl": "Na tym telefonie nie ma zainstalowanego głosu dla tego języka: każdy przystanek pojawi się na ekranie.", "ro": "Acest telefon nu are instalată o voce pentru această limbă: fiecare oprire va apărea pe ecran."},
    "paseEmpezar": {"es": "Empezar la ruta", "en": "Start the route", "fr": "Commencer l’itinéraire", "de": "Route starten", "it": "Inizia l’itinerario", "nl": "Route starten", "zh": "开始路线", "zht": "開始路線", "bg": "Започни маршрута", "pl": "Rozpocznij trasę", "ro": "Începeți traseul"},
    "paseLlegarA": {"es": "Cómo llegar a {x}", "en": "Directions to {x}", "fr": "Itinéraire jusqu’à {x}", "de": "Weg nach {x}", "it": "Come arrivare a {x}", "nl": "Route naar {x}", "zh": "前往{x}的路线", "zht": "前往{x}的路線", "bg": "Как да стигнете до {x}", "pl": "Dojazd do {x}", "ro": "Cum ajungeți la {x}"},
    "paseEscuchar": {"es": "Escuchar: {x}", "en": "Listen: {x}", "fr": "Écouter : {x}", "de": "Anhören: {x}", "it": "Ascolta: {x}", "nl": "Beluisteren: {x}", "zh": "收听：{x}", "zht": "收聽：{x}", "bg": "Слушай: {x}", "pl": "Posłuchaj: {x}", "ro": "Ascultați: {x}"},
    "paseParar": {"es": "Parar", "en": "Stop", "fr": "Arrêter", "de": "Stopp", "it": "Ferma", "nl": "Stoppen", "zh": "停止", "zht": "停止", "bg": "Спри", "pl": "Zatrzymaj", "ro": "Opriți"},
    "paseEnRuta": {"es": "En esta ruta", "en": "On this route", "fr": "Sur cet itinéraire", "de": "Auf dieser Route", "it": "Su questo itinerario", "nl": "Op deze route", "zh": "本路线须知", "zht": "本路線須知", "bg": "По този маршрут", "pl": "Na tej trasie", "ro": "Pe acest traseu"},
    "paseVerAntes": {"es": "Mire los avisos de hoy en «{t}»", "en": "Check today’s warnings in “{t}”", "fr": "Consultez les alertes du jour dans « {t} »", "de": "Die Warnungen von heute finden Sie unter „{t}“", "it": "Controlli le allerte di oggi in «{t}»", "nl": "Bekijk de waarschuwingen van vandaag in ‘{t}’", "zh": "在「{t}」中查看今天的提醒", "zht": "在「{t}」中查看今天的提醒", "bg": "Вижте днешните предупреждения в „{t}“", "pl": "Dzisiejsze ostrzeżenia: „{t}”", "ro": "Vedeți avertizările de azi în „{t}”"},
    "paseMapaAria": {"es": "Mapa de la ruta con sus paradas", "en": "Map of the route and its stops", "fr": "Carte de l’itinéraire et de ses arrêts", "de": "Karte der Route mit ihren Halten", "it": "Mappa dell’itinerario con le tappe", "nl": "Kaart van de route met de stops", "zh": "路线及各站地图", "zht": "路線及各站地圖", "bg": "Карта на маршрута и спирките", "pl": "Mapa trasy z przystankami", "ro": "Harta traseului cu opririle"},
    "paseRecta": {"es": "Sin conexión, el camino sale en línea recta entre paradas.", "en": "Offline, the way is drawn as straight lines between stops.", "fr": "Hors connexion, le trajet s’affiche en ligne droite entre les arrêts.", "de": "Ohne Verbindung wird der Weg als gerade Linie zwischen den Halten gezeichnet.", "it": "Senza connessione, il percorso appare in linea retta tra le tappe.", "nl": "Zonder verbinding wordt de weg als rechte lijn tussen de stops getekend.", "zh": "离线时，各站之间以直线表示。", "zht": "離線時，各站之間以直線表示。", "bg": "Без връзка пътят се показва с прави линии между спирките.", "pl": "Bez połączenia droga jest rysowana liniami prostymi między przystankami.", "ro": "Fără conexiune, drumul apare în linie dreaptă între opriri."},
    "paseCarretera": {"es": "Carretera: © colaboradores de OpenStreetMap, ruta calculada con OSRM", "en": "Roads: © OpenStreetMap contributors, routing by OSRM", "fr": "Routes : © contributeurs d’OpenStreetMap, itinéraire calculé avec OSRM", "de": "Straßen: © OpenStreetMap-Mitwirkende, Routing mit OSRM", "it": "Strade: © collaboratori di OpenStreetMap, percorso calcolato con OSRM", "nl": "Wegen: © OpenStreetMap-bijdragers, route berekend met OSRM", "zh": "道路：© OpenStreetMap 贡献者，路线由 OSRM 计算", "zht": "道路：© OpenStreetMap 貢獻者，路線由 OSRM 計算", "bg": "Пътища: © сътрудници на OpenStreetMap, маршрут, изчислен с OSRM", "pl": "Drogi: © współtwórcy OpenStreetMap, trasa wyznaczona przez OSRM", "ro": "Drumuri: © contribuitorii OpenStreetMap, traseu calculat cu OSRM"},
    "paseContorno": {"es": "Costa: © colaboradores de OpenStreetMap", "en": "Coastline: © OpenStreetMap contributors", "fr": "Côte : © contributeurs d’OpenStreetMap", "de": "Küste: © OpenStreetMap-Mitwirkende", "it": "Costa: © collaboratori di OpenStreetMap", "nl": "Kust: © OpenStreetMap-bijdragers", "zh": "海岸线：© OpenStreetMap 贡献者", "zht": "海岸線：© OpenStreetMap 貢獻者", "bg": "Брегова линия: © сътрудници на OpenStreetMap", "pl": "Linia brzegowa: © współtwórcy OpenStreetMap", "ro": "Litoral: © contribuitorii OpenStreetMap"},
    "paseProxima": {"es": "Próxima parada", "en": "Next stop", "fr": "Prochain arrêt", "de": "Nächster Halt", "it": "Prossima tappa", "nl": "Volgende stop", "zh": "下一站", "zht": "下一站", "bg": "Следваща спирка", "pl": "Następny przystanek", "ro": "Următoarea oprire"},
    "paseDeN": {"es": "{i} de {n}", "en": "{i} of {n}", "fr": "{i} sur {n}", "de": "{i} von {n}", "it": "{i} di {n}", "nl": "{i} van {n}", "zh": "第 {i} 站，共 {n} 站", "zht": "第 {i} 站，共 {n} 站", "bg": "{i} от {n}", "pl": "{i} z {n}", "ro": "{i} din {n}"},
    "paseEsperaGps": {"es": "Esperando la posición…", "en": "Waiting for your location…", "fr": "En attente de votre position…", "de": "Warten auf Ihren Standort…", "it": "In attesa della posizione…", "nl": "Wachten op uw locatie…", "zh": "正在等待定位…", "zht": "正在等待定位…", "bg": "Изчакване на местоположението…", "pl": "Oczekiwanie na lokalizację…", "ro": "Se așteaptă poziția…"},
    "paseGpsNo": {"es": "Sin permiso para la ubicación, la ruta no sabe cuándo llega a cada parada: al llegar, toque «Estoy aquí» y se la cuenta. «Saltar» pasa a la siguiente.", "en": "Without location permission, the route can’t tell when you reach each stop: when you get there, tap “I’m here” and it tells you about it. “Skip” moves to the next one.", "fr": "Sans autorisation de localisation, l’itinéraire ne sait pas quand vous arrivez à chaque arrêt : une fois sur place, touchez « J’y suis » pour l’écouter. « Passer » va au suivant.", "de": "Ohne Standortberechtigung erkennt die Route nicht, wann Sie an einem Halt ankommen: Tippen Sie dort auf „Ich bin da“, dann wird er Ihnen vorgestellt. „Überspringen“ geht zum nächsten.", "it": "Senza il permesso per la posizione, l’itinerario non sa quando arriva a ogni tappa: una volta lì, tocchi «Sono qui» e gliela racconta. «Salta» passa alla successiva.", "nl": "Zonder toestemming voor uw locatie weet de route niet wanneer u bij een stop aankomt: tik daar op ‘Ik ben er’ en u hoort erover. ‘Overslaan’ gaat naar de volgende.", "zh": "没有定位权限，路线无法知道您何时到达各站：到站后请点按「我到了」收听讲解；「跳过」前往下一站。", "zht": "沒有定位權限，路線無法知道您何時抵達各站：到站後請點按「我到了」收聽講解；「跳過」前往下一站。", "bg": "Без разрешение за местоположението маршрутът не знае кога стигате до всяка спирка: когато пристигнете, докоснете „Тук съм“ и ще чуете разказа. „Пропусни“ минава към следващата.", "pl": "Bez dostępu do lokalizacji trasa nie wie, kiedy dociera się do przystanku: na miejscu wystarczy dotknąć „Jestem na miejscu”, żeby go wysłuchać. „Pomiń” przechodzi do następnego.", "ro": "Fără permisiune pentru localizare, traseul nu știe când ajungeți la fiecare oprire: când ajungeți, atingeți „Sunt aici” și vi se prezintă. „Omiteți” trece la următoarea."},
    "paseImprecisa": {"es": "Su posición tiene un margen de {m}.", "en": "Your location is only accurate to {m}.", "fr": "Votre position a une marge de {m}.", "de": "Ihr Standort ist nur auf {m} genau.", "it": "La sua posizione ha un margine di {m}.", "nl": "Uw locatie heeft een marge van {m}.", "zh": "您的位置误差约 {m}。", "zht": "您的位置誤差約 {m}。", "bg": "Местоположението ви е с точност до {m}.", "pl": "Lokalizacja ma margines błędu {m}.", "ro": "Poziția dumneavoastră are o marjă de eroare de {m}."},
    "pasePausar": {"es": "Pausar la voz", "en": "Pause the voice", "fr": "Mettre la voix en pause", "de": "Stimme anhalten", "it": "Metti in pausa la voce", "nl": "Stem pauzeren", "zh": "暂停语音", "zht": "暫停語音", "bg": "Пауза на гласа", "pl": "Wstrzymaj głos", "ro": "Puneți vocea pe pauză"},
    "paseVozSi": {"es": "Activar la voz", "en": "Turn the voice on", "fr": "Réactiver la voix", "de": "Stimme einschalten", "it": "Riattiva la voce", "nl": "Stem aanzetten", "zh": "开启语音", "zht": "開啟語音", "bg": "Включи гласа", "pl": "Włącz głos", "ro": "Porniți vocea"},
    "paseRepetir": {"es": "Repetir", "en": "Repeat", "fr": "Répéter", "de": "Wiederholen", "it": "Ripeti", "nl": "Herhalen", "zh": "重播", "zht": "重播", "bg": "Повтори", "pl": "Powtórz", "ro": "Repetați"},
    "paseSaltar": {"es": "Saltar", "en": "Skip", "fr": "Passer", "de": "Überspringen", "it": "Salta", "nl": "Overslaan", "zh": "跳过", "zht": "跳過", "bg": "Пропусни", "pl": "Pomiń", "ro": "Omiteți"},
    "paseTerminar": {"es": "Terminar", "en": "Finish", "fr": "Terminer", "de": "Beenden", "it": "Termina", "nl": "Beëindigen", "zh": "结束", "zht": "結束", "bg": "Край", "pl": "Zakończ", "ro": "Încheiați"},
    "paseFin": {"es": "Ruta terminada. ¡Buen viaje!", "en": "Route finished. Enjoy the rest of your trip!", "fr": "Itinéraire terminé. Bonne route !", "de": "Route beendet. Gute Weiterfahrt!", "it": "Itinerario terminato. Buon viaggio!", "nl": "Route afgelopen. Goede reis!", "zh": "路线结束，旅途愉快！", "zht": "路線結束，旅途愉快！", "bg": "Маршрутът приключи. Приятен път!", "pl": "Trasa zakończona. Szerokiej drogi!", "ro": "Traseu încheiat. Drum bun!"},
    "paseVozIntro": {"es": "{r}. {n} paradas. Cada una se contará al llegar.", "en": "{r}. {n} stops. Each one will be described as you arrive.", "fr": "{r}. {n} arrêts. Chacun sera présenté à votre arrivée.", "de": "{r}. {n} Stationen. Jede wird bei der Ankunft vorgestellt.", "it": "{r}. {n} tappe. Ognuna verrà raccontata all’arrivo.", "nl": "{r}. {n} stops. Elke stop wordt bij aankomst voorgelezen.", "zh": "{r}。共 {n} 站，每到一站都会自动讲解。", "zht": "{r}。共 {n} 站，每到一站都會自動講解。", "bg": "{r}. {n} спирки. Всяка ще бъде представена при пристигане.", "pl": "{r}. Przystanków: {n}. Każdy zostanie opisany po dotarciu.", "ro": "{r}. Opriri: {n}. Fiecare va fi prezentată când ajungeți."},
    "paseVozSiguiente": {"es": "Próxima parada: {p}, a {d}.", "en": "Next stop: {p}, {d} away.", "fr": "Prochain arrêt : {p}, à {d}.", "de": "Nächster Halt: {p}, in {d}.", "it": "Prossima tappa: {p}, a {d}.", "nl": "Volgende stop: {p}, op {d}.", "zh": "下一站：{p}，距离 {d}。", "zht": "下一站：{p}，距離 {d}。", "bg": "Следваща спирка: {p}, на {d}.", "pl": "Następny przystanek: {p}, {d} stąd.", "ro": "Următoarea oprire: {p}, la {d}."},
    "paseVozFin": {"es": "Última parada. Fin de la ruta.", "en": "Last stop. End of the route.", "fr": "Dernier arrêt. Fin de l’itinéraire.", "de": "Letzter Halt. Ende der Route.", "it": "Ultima tappa. Fine dell’itinerario.", "nl": "Laatste stop. Einde van de route.", "zh": "最后一站。路线结束。", "zht": "最後一站。路線結束。", "bg": "Последна спирка. Край на маршрута.", "pl": "Ostatni przystanek. Koniec trasy.", "ro": "Ultima oprire. Sfârșitul traseului."},
    "pasePantalla": {"es": "La pantalla se queda encendida mientras dura la ruta: si la apaga o cambia de app, la ruta se para hasta que vuelva.", "en": "The screen stays on while the route runs: if you turn it off or switch apps, the route pauses until you come back.", "fr": "L’écran reste allumé pendant l’itinéraire : si vous l’éteignez ou changez d’app, l’itinéraire s’interrompt jusqu’à votre retour.", "de": "Der Bildschirm bleibt während der Route an: Wenn Sie ihn ausschalten oder die App wechseln, pausiert die Route, bis Sie zurückkommen.", "it": "Lo schermo resta acceso durante l’itinerario: se lo spegne o cambia app, l’itinerario si ferma finché non torna.", "nl": "Het scherm blijft aan zolang de route loopt: zet u het uit of wisselt u van app, dan pauzeert de route tot u terugkomt.", "zh": "路线进行时屏幕会保持常亮：如果关闭屏幕或切换到其他应用，路线会暂停，直到您回来。", "zht": "路線進行時螢幕會保持常亮：如果關閉螢幕或切換到其他應用程式，路線會暫停，直到您回來。", "bg": "Докато трае маршрутът, екранът остава включен: ако го изключите или смените приложението, маршрутът спира, докато не се върнете.", "pl": "Podczas trasy ekran pozostaje włączony: po jego wyłączeniu albo przejściu do innej aplikacji trasa się zatrzymuje do czasu powrotu.", "ro": "Ecranul rămâne aprins cât durează traseul: dacă îl stingeți sau schimbați aplicația, traseul se oprește până reveniți."},
    "pasePantallaNo": {"es": "Este móvil no deja que la app mantenga la pantalla encendida: mientras dure la ruta, desactive el bloqueo automático en los ajustes del móvil, o la ruta se parará al apagarse la pantalla.", "en": "This phone doesn’t let the app keep the screen on: for as long as the route lasts, turn off auto-lock in the phone’s settings, or the route will stop when the screen goes off.", "fr": "Ce téléphone ne laisse pas l’app garder l’écran allumé : pendant l’itinéraire, désactivez le verrouillage automatique dans les réglages du téléphone, sinon l’itinéraire s’arrêtera quand l’écran s’éteindra.", "de": "Dieses Handy lässt die App den Bildschirm nicht eingeschaltet halten: Schalten Sie für die Dauer der Route die automatische Sperre in den Einstellungen des Handys aus, sonst stoppt die Route, wenn der Bildschirm ausgeht.", "it": "Questo telefono non permette all’app di tenere acceso lo schermo: per tutto l’itinerario disattivi il blocco automatico nelle impostazioni del telefono, altrimenti l’itinerario si fermerà quando lo schermo si spegne.", "nl": "Deze telefoon laat de app het scherm niet aan houden: zet zolang de route duurt de automatische vergrendeling uit in de instellingen van uw telefoon, anders stopt de route als het scherm uitgaat.", "zh": "这部手机不允许应用保持屏幕常亮：路线进行期间，请在手机设置中关闭自动锁定，否则屏幕熄灭时路线会停止。", "zht": "這支手機不允許應用程式保持螢幕常亮：路線進行期間，請在手機設定中關閉自動鎖定，否則螢幕熄滅時路線會停止。", "bg": "Този телефон не позволява на приложението да държи екрана включен: докато трае маршрутът, изключете автоматичното заключване в настройките на телефона, иначе маршрутът ще спре, когато екранът изгасне.", "pl": "Ten telefon nie pozwala aplikacji utrzymać włączonego ekranu: na czas trasy trzeba wyłączyć automatyczną blokadę w ustawieniach telefonu, bo inaczej trasa zatrzyma się po wygaszeniu ekranu.", "ro": "Acest telefon nu permite aplicației să țină ecranul aprins: cât durează traseul, dezactivați blocarea automată din setările telefonului, altfel traseul se oprește când se stinge ecranul."},
    "paseVozIntroApp": {"es": "{r}. {n} paradas. Cada una se contará al llegar, también con la pantalla apagada.", "en": "{r}. {n} stops. Each one will be described as you arrive, even with the screen off.", "fr": "{r}. {n} arrêts. Chacun sera présenté à votre arrivée, même écran éteint.", "de": "{r}. {n} Stationen. Jede wird bei der Ankunft vorgestellt, auch bei ausgeschaltetem Bildschirm.", "it": "{r}. {n} tappe. Ognuna verrà raccontata all’arrivo, anche a schermo spento.", "nl": "{r}. {n} stops. Elke stop wordt bij aankomst voorgelezen, ook met het scherm uit.", "zh": "{r}。共 {n} 站，每到一站都会自动讲解，屏幕关闭时也一样。", "zht": "{r}。共 {n} 站，每到一站都會自動講解，螢幕關閉時也一樣。", "bg": "{r}. {n} спирки. Всяка ще бъде представена при пристигане, дори при изключен екран.", "pl": "{r}. Przystanków: {n}. Każdy zostanie opisany po dotarciu, także przy wyłączonym ekranie.", "ro": "{r}. Opriri: {n}. Fiecare va fi prezentată când ajungeți, chiar și cu ecranul stins."},
    "pasePantallaApp": {"es": "Puede apagar la pantalla para ahorrar batería: la ruta sigue y le cuenta cada parada al llegar. Mientras dura, arriba se ve el indicador de la ubicación; al acabar la ruta o al tocar «Terminar», la app deja de usarla.", "en": "You can turn the screen off to save battery: the route carries on and tells you about each stop as you arrive. While it runs, the location indicator shows at the top; when the route ends or you tap “Finish”, the app stops using your location.", "fr": "Vous pouvez éteindre l’écran pour économiser la batterie : l’itinéraire continue et vous présente chaque arrêt à votre arrivée. Pendant ce temps, l’indicateur de localisation s’affiche en haut ; à la fin de l’itinéraire ou si vous touchez « Terminer », l’app cesse de l’utiliser.", "de": "Sie können den Bildschirm ausschalten, um Akku zu sparen: Die Route läuft weiter und stellt Ihnen jeden Halt bei der Ankunft vor. Solange sie läuft, ist oben die Standortanzeige zu sehen; am Ende der Route oder wenn Sie auf „Beenden“ tippen, nutzt die App den Standort nicht mehr.", "it": "Può spegnere lo schermo per risparmiare batteria: l’itinerario continua e le racconta ogni tappa all’arrivo. Nel frattempo in alto si vede l’indicatore della posizione; alla fine dell’itinerario o se tocca «Termina», l’app smette di usarla.", "nl": "U kunt het scherm uitzetten om de batterij te sparen: de route loopt door en vertelt u bij aankomst over elke stop. Zolang de route loopt, ziet u bovenaan de locatie-indicator; aan het eind van de route of als u op ‘Beëindigen’ tikt, gebruikt de app uw locatie niet meer.", "zh": "您可以关闭屏幕以节省电量：路线会继续，每到一站都会为您讲解。路线进行期间，屏幕顶部会显示定位标志；路线结束或点按「结束」后，应用即停止使用定位。", "zht": "您可以關閉螢幕以節省電量：路線會繼續，每到一站都會為您講解。路線進行期間，螢幕頂端會顯示定位標誌；路線結束或點按「結束」後，應用程式即停止使用定位。", "bg": "Можете да изключите екрана, за да пестите батерията: маршрутът продължава и ви представя всяка спирка при пристигане. Докато трае, горе се вижда знакът за местоположение; в края на маршрута или когато докоснете „Край“, приложението спира да го използва.", "pl": "Ekran można wyłączyć, żeby oszczędzać baterię: trasa trwa dalej i po dotarciu do każdego przystanku opowiada o nim. W tym czasie u góry widać wskaźnik lokalizacji; po ostatnim przystanku albo po dotknięciu „Zakończ” aplikacja przestaje z niej korzystać.", "ro": "Puteți stinge ecranul ca să economisiți bateria: traseul continuă și vă prezintă fiecare oprire când ajungeți. Cât durează, sus se vede indicatorul de localizare; la sfârșitul traseului sau când atingeți „Încheiați”, aplicația nu o mai folosește."},
    "paseVozNotaApp": {"es": "Cada parada se lee en voz alta al llegar, con la voz del móvil, también con la pantalla apagada o con otra app delante. Hace falta la ubicación.", "en": "Each stop is read aloud as you arrive, using the phone’s voice, even with the screen off or another app in the foreground. It needs your location.", "fr": "Chaque arrêt est lu à voix haute à votre arrivée, avec la voix du téléphone, même écran éteint ou avec une autre app au premier plan. Il faut la localisation.", "de": "Jeder Halt wird bei der Ankunft mit der Stimme des Handys vorgelesen, auch bei ausgeschaltetem Bildschirm oder mit einer anderen App im Vordergrund. Dafür braucht es den Standort.", "it": "Ogni tappa viene letta ad alta voce all’arrivo, con la voce del telefono, anche a schermo spento o con un’altra app in primo piano. Serve la posizione.", "nl": "Elke stop wordt bij aankomst voorgelezen met de stem van de telefoon, ook met het scherm uit of met een andere app op de voorgrond. Daarvoor is uw locatie nodig.", "zh": "每到一站，手机会用语音朗读介绍，屏幕关闭或切换到其他应用时也一样。需要开启定位。", "zht": "每到一站，手機會用語音朗讀介紹，螢幕關閉或切換到其他應用程式時也一樣。需要開啟定位。", "bg": "Всяка спирка се прочита на глас при пристигане, с гласа на телефона, дори при изключен екран или с друго приложение на преден план. Нужно е местоположението.", "pl": "Każdy przystanek jest odczytywany na głos po dotarciu, głosem telefonu, także przy wyłączonym ekranie albo z inną aplikacją na wierzchu. Potrzebna jest lokalizacja.", "ro": "Fiecare oprire este citită cu voce tare când ajungeți, cu vocea telefonului, chiar și cu ecranul stins sau cu altă aplicație în prim-plan. Este nevoie de localizare."},
    "paseMedias": {"es": "Tiene una ruta a medias", "en": "You have an unfinished route", "fr": "Vous avez un itinéraire en cours", "de": "Sie haben eine angefangene Route", "it": "Ha un itinerario a metà", "nl": "U hebt een onvoltooide route", "zh": "您有一条未完成的路线", "zht": "您有一條未完成的路線", "bg": "Имате недовършен маршрут", "pl": "Niedokończona trasa", "ro": "Aveți un traseu neterminat"},
    "paseMediasTxt": {"es": "«{r}»: van {i} de {n} paradas. Se guarda en este móvil, tres días como mucho.", "en": "“{r}”: {i} of {n} stops so far. It’s kept on this phone, for three days at most.", "fr": "« {r} » : {i} arrêts sur {n}. C’est conservé sur ce téléphone, trois jours au plus.", "de": "„{r}“: {i} von {n} Halten. Das bleibt auf diesem Handy gespeichert, höchstens drei Tage.", "it": "«{r}»: {i} tappe su {n}. Resta salvato su questo telefono, al massimo tre giorni.", "nl": "‘{r}’: {i} van {n} stops. Dit blijft op deze telefoon bewaard, hooguit drie dagen.", "zh": "「{r}」：已完成 {i}/{n} 站。仅保存在这部手机上，最多三天。", "zht": "「{r}」：已完成 {i}/{n} 站。僅儲存在這支手機上，最多三天。", "bg": "„{r}“: {i} от {n} спирки. Съхранява се на този телефон най-много три дни.", "pl": "„{r}”: {i} z {n} przystanków. Zapis zostaje na tym telefonie, najwyżej trzy dni.", "ro": "„{r}”: {i} din {n} opriri. Se păstrează pe acest telefon, cel mult trei zile."},
    "paseSeguir": {"es": "Seguir la ruta", "en": "Continue the route", "fr": "Reprendre l’itinéraire", "de": "Route fortsetzen", "it": "Riprendi l’itinerario", "nl": "Route hervatten", "zh": "继续路线", "zht": "繼續路線", "bg": "Продължи маршрута", "pl": "Wznów trasę", "ro": "Reluați traseul"},
    "paseVozSeguir": {"es": "Seguimos con la ruta: {r}.", "en": "Continuing the route: {r}.", "fr": "On reprend l’itinéraire : {r}.", "de": "Weiter geht es mit der Route: {r}.", "it": "Riprendiamo l’itinerario: {r}.", "nl": "We gaan verder met de route: {r}.", "zh": "继续路线：{r}。", "zht": "繼續路線：{r}。", "bg": "Продължаваме маршрута: {r}.", "pl": "Wznawiamy trasę: {r}.", "ro": "Reluăm traseul: {r}."},
    "paseComoRutas6": {"es": "Si la deja a medias, o el móvil cierra la página, al volver toque «Seguir la ruta»: sigue donde iba. «Terminar» la borra.", "en": "If you leave it halfway, or the phone closes the page, tap “Continue the route” when you come back: it picks up where you left off. “Finish” clears it.", "fr": "Si vous l’interrompez, ou si le téléphone ferme la page, touchez « Reprendre l’itinéraire » à votre retour : il reprend là où vous en étiez. « Terminer » l’efface.", "de": "Wenn Sie unterbrechen oder das Handy die Seite schließt, tippen Sie danach auf „Route fortsetzen“: Es geht dort weiter, wo Sie waren. „Beenden“ löscht sie.", "it": "Se lo lascia a metà, o se il telefono chiude la pagina, al ritorno tocchi «Riprendi l’itinerario»: riparte da dov’era. «Termina» lo cancella.", "nl": "Stopt u halverwege, of sluit de telefoon de pagina, tik dan bij terugkomst op ‘Route hervatten’: u gaat verder waar u was. ‘Beëindigen’ wist de route.", "zh": "如果中途离开，或手机关闭了页面，回来后点「继续路线」，即可从中断处继续。点「结束」则会清除。", "zht": "如果中途離開，或手機關閉了頁面，回來後點「繼續路線」，即可從中斷處繼續。點「結束」則會清除。", "bg": "Ако го прекъснете или телефонът затвори страницата, след това докоснете „Продължи маршрута“: продължава оттам, докъдето сте стигнали. „Край“ го изтрива.", "pl": "Jeśli trasa zostanie przerwana albo telefon zamknie stronę, po powrocie należy dotknąć „Wznów trasę”: rusza od miejsca przerwania. „Zakończ” ją usuwa.", "ro": "Dacă îl lăsați la jumătate sau telefonul închide pagina, la întoarcere atingeți „Reluați traseul”: continuă de unde ați rămas. „Încheiați” îl șterge."},
    "paseIrTesoro": {"es": "Ya está en Garachico: hay una búsqueda del tesoro a pie.", "en": "You’re in Garachico: there’s a treasure hunt on foot.", "fr": "Vous êtes à Garachico : une chasse au trésor à pied vous attend.", "de": "Sie sind in Garachico: Hier gibt es eine Schatzsuche zu Fuß.", "it": "È a Garachico: c’è una caccia al tesoro a piedi.", "nl": "U bent in Garachico: er is een schattenjacht te voet.", "zh": "您已到加拉奇科：这里有一场步行寻宝游戏。", "zht": "您已到加拉奇科：這裡有一場步行尋寶遊戲。", "bg": "Вече сте в Гарачико: тук има търсене на съкровище пеша.", "pl": "To już Garachico: czeka tu piesze poszukiwanie skarbu.", "ro": "Sunteți deja în Garachico: aici vă așteaptă o vânătoare de comori pe jos."},
    "paseVozSiguienteSin": {"es": "Próxima parada: {p}.", "en": "Next stop: {p}.", "fr": "Prochain arrêt : {p}.", "de": "Nächster Halt: {p}.", "it": "Prossima tappa: {p}.", "nl": "Volgende stop: {p}.", "zh": "下一站：{p}。", "zht": "下一站：{p}。", "bg": "Следваща спирка: {p}.", "pl": "Następny przystanek: {p}.", "ro": "Următoarea oprire: {p}."},
    "paseLlegarGarachico": {"es": "Cómo llegar a Garachico", "en": "Directions to Garachico", "fr": "Itinéraire jusqu’à Garachico", "de": "Weg nach Garachico", "it": "Come arrivare a Garachico", "nl": "Route naar Garachico", "zh": "前往加拉奇科的路线", "zht": "前往加拉奇科的路線", "bg": "Как да стигнете до Гарачико", "pl": "Dojazd do Garachico", "ro": "Cum ajungeți la Garachico"},
    "paseTesoroFuentes": {"es": "Datos: Turismo de Tenerife (webtenerife.com) y Diario de Avisos. Posiciones: Turismo de Tenerife y © colaboradores de OpenStreetMap.", "en": "Facts: Turismo de Tenerife (webtenerife.com) and Diario de Avisos. Positions: Turismo de Tenerife and © OpenStreetMap contributors.", "fr": "Données : Turismo de Tenerife (webtenerife.com) et Diario de Avisos. Positions : Turismo de Tenerife et © contributeurs d’OpenStreetMap.", "de": "Angaben: Turismo de Tenerife (webtenerife.com) und Diario de Avisos. Positionen: Turismo de Tenerife und © OpenStreetMap-Mitwirkende.", "it": "Dati: Turismo de Tenerife (webtenerife.com) e Diario de Avisos. Posizioni: Turismo de Tenerife e © collaboratori di OpenStreetMap.", "nl": "Gegevens: Turismo de Tenerife (webtenerife.com) en Diario de Avisos. Posities: Turismo de Tenerife en © OpenStreetMap-bijdragers.", "zh": "资料：特内里费旅游局（webtenerife.com）和《Diario de Avisos》。位置：特内里费旅游局及 © OpenStreetMap 贡献者。", "zht": "資料：特內里費旅遊局（webtenerife.com）和《Diario de Avisos》。位置：特內里費旅遊局及 © OpenStreetMap 貢獻者。", "bg": "Данни: Turismo de Tenerife (webtenerife.com) и Diario de Avisos. Местоположения: Turismo de Tenerife и © сътрудници на OpenStreetMap.", "pl": "Dane: Turismo de Tenerife (webtenerife.com) i Diario de Avisos. Położenie: Turismo de Tenerife i © współtwórcy OpenStreetMap.", "ro": "Date: Turismo de Tenerife (webtenerife.com) și Diario de Avisos. Poziții: Turismo de Tenerife și © contribuitorii OpenStreetMap."},
    "paseTesoroTit": {"es": "Búsqueda del tesoro", "en": "Treasure hunt", "fr": "Chasse au trésor", "de": "Schatzsuche", "it": "Caccia al tesoro", "nl": "Schattenjacht", "zh": "寻宝", "zht": "尋寶", "bg": "Търсене на съкровище", "pl": "Poszukiwanie skarbu", "ro": "Vânătoare de comori"},
    "paseTesoroDonde": {"es": "Garachico", "en": "Garachico", "fr": "Garachico", "de": "Garachico", "it": "Garachico", "nl": "Garachico", "zh": "加拉奇科", "zht": "加拉奇科", "bg": "Гарачико", "pl": "Garachico", "ro": "Garachico"},
    "paseTesoroLema": {"es": "Tres pistas por el casco de Garachico: resuelva una, vaya hasta allí y se abre la siguiente.", "en": "Three clues around the old town of Garachico: solve one, walk there and the next one opens.", "fr": "Trois indices dans le centre historique de Garachico : résolvez-en un, allez-y et le suivant s’ouvre.", "de": "Drei Hinweise in der Altstadt von Garachico: Lösen Sie einen, gehen Sie hin, und der nächste öffnet sich.", "it": "Tre indizi nel centro storico di Garachico: ne risolva uno, ci vada e si apre il successivo.", "nl": "Drie aanwijzingen in de oude kern van Garachico: los er een op, loop ernaartoe en de volgende gaat open.", "zh": "加拉奇科老城里的三条线索：解开一条，走到那里，下一条就会出现。", "zht": "加拉奇科老城裡的三條線索：解開一條，走到那裡，下一條就會出現。", "bg": "Три следи из стария град на Гарачико: разгадайте една, отидете там и се отваря следващата.", "pl": "Trzy wskazówki na starym mieście w Garachico: wystarczy rozwiązać jedną i tam dojść, a otworzy się następna.", "ro": "Trei indicii prin centrul istoric din Garachico: rezolvați unul, mergeți acolo și se deschide următorul."},
    "paseTesoroComo": {"es": "Se juega a pie, con la ubicación encendida. A unos pasos del sitio, la pista queda encontrada.", "en": "It’s played on foot, with location on. A few steps from the spot, the clue counts as found.", "fr": "Le jeu se fait à pied, localisation activée. À quelques pas du lieu, l’indice est trouvé.", "de": "Gespielt wird zu Fuß und mit eingeschaltetem Standort. Ein paar Schritte vor dem Ort gilt der Hinweis als gefunden.", "it": "Si gioca a piedi, con la posizione attiva. A pochi passi dal luogo, l’indizio è trovato.", "nl": "Het spel gaat te voet, met uw locatie aan. Een paar stappen van de plek telt de aanwijzing als gevonden.", "zh": "步行游戏，需要开启定位。走到离地点几步远时，线索就算找到了。", "zht": "步行遊戲，需要開啟定位。走到離地點幾步遠時，線索就算找到了。", "bg": "Играе се пеша, с включено местоположение. На няколко крачки от мястото следата се смята за открита.", "pl": "Gra się pieszo, z włączoną lokalizacją. Kilka kroków od miejsca wskazówka zostaje zaliczona.", "ro": "Se joacă pe jos, cu localizarea pornită. Când ajungeți la câțiva pași de loc, indiciul se consideră găsit."},
    "paseTesoroOtraVez": {"es": "Empezar de nuevo", "en": "Start again", "fr": "Recommencer", "de": "Neu beginnen", "it": "Ricomincia", "nl": "Opnieuw beginnen", "zh": "重新开始", "zht": "重新開始", "bg": "Започни отначало", "pl": "Zacznij od nowa", "ro": "Începeți din nou"},
    "paseTesoroLejos": {"es": "Está a {d} de Garachico: la búsqueda se juega allí, a pie.", "en": "You are {d} from Garachico: the hunt is played there, on foot.", "fr": "Vous êtes à {d} de Garachico : la chasse se joue sur place, à pied.", "de": "Sie sind {d} von Garachico entfernt: Die Suche wird dort gespielt, zu Fuß.", "it": "È a {d} da Garachico: la caccia si gioca lì, a piedi.", "nl": "U bent {d} van Garachico: de jacht speelt zich daar af, te voet.", "zh": "您距离加拉奇科 {d}：寻宝要在那里步行进行。", "zht": "您距離加拉奇科 {d}：尋寶要在那裡步行進行。", "bg": "Намирате се на {d} от Гарачико: търсенето се играе там, пеша.", "pl": "Do Garachico jest stąd {d}: gra toczy się na miejscu, pieszo.", "ro": "Sunteți la {d} de Garachico: vânătoarea de comori se joacă acolo, pe jos."},
    "pasePista": {"es": "Pista {i} de {n}", "en": "Clue {i} of {n}", "fr": "Indice {i} sur {n}", "de": "Hinweis {i} von {n}", "it": "Indizio {i} di {n}", "nl": "Aanwijzing {i} van {n}", "zh": "线索 {i}/{n}", "zht": "線索 {i}/{n}", "bg": "Следа {i} от {n}", "pl": "Wskazówka {i} z {n}", "ro": "Indiciul {i} din {n}"},
    "paseCerca": {"es": "Más cerca", "en": "Getting closer", "fr": "Vous vous rapprochez", "de": "Näher", "it": "Più vicino", "nl": "Dichterbij", "zh": "越来越近", "zht": "越來越近", "bg": "По-близо", "pl": "Coraz bliżej", "ro": "Mai aproape"},
    "paseLejos": {"es": "Más lejos", "en": "Further away", "fr": "Vous vous éloignez", "de": "Weiter weg", "it": "Più lontano", "nl": "Verder weg", "zh": "越来越远", "zht": "越來越遠", "bg": "По-далеч", "pl": "Coraz dalej", "ro": "Mai departe"},
    "paseFalta": {"es": "Le quedan {d}", "en": "{d} to go", "fr": "Encore {d}", "de": "Noch {d}", "it": "Mancano {d}", "nl": "Nog {d}", "zh": "还有 {d}", "zht": "還有 {d}", "bg": "Остават {d}", "pl": "Zostało {d}", "ro": "Mai aveți {d}"},
    "paseAyuda": {"es": "Una ayuda", "en": "A hint", "fr": "Un coup de pouce", "de": "Ein Tipp", "it": "Un aiuto", "nl": "Een hint", "zh": "提示", "zht": "提示", "bg": "Подсказка", "pl": "Podpowiedź", "ro": "Un ajutor"},
    "paseAyudaTxt": {"es": "Está {r}, a {d}.", "en": "It’s {r}, {d} away.", "fr": "C’est {r}, à {d}.", "de": "Es liegt {r}, {d} entfernt.", "it": "È {r}, a {d}.", "nl": "Het ligt {r}, op {d}.", "zh": "在{r}，距离 {d}。", "zht": "在{r}，距離 {d}。", "bg": "Намира се {r}, на {d}.", "pl": "To {r}, {d} stąd.", "ro": "Se află {r}, la {d}."},
    "paseHacia_N": {"es": "hacia el norte", "en": "to the north", "fr": "vers le nord", "de": "im Norden", "it": "verso nord", "nl": "in het noorden", "zh": "北边", "zht": "北邊", "bg": "на север", "pl": "na północ", "ro": "spre nord"},
    "paseHacia_NE": {"es": "hacia el noreste", "en": "to the north-east", "fr": "vers le nord-est", "de": "im Nordosten", "it": "verso nord-est", "nl": "in het noordoosten", "zh": "东北边", "zht": "東北邊", "bg": "на североизток", "pl": "na północny wschód", "ro": "spre nord-est"},
    "paseHacia_E": {"es": "hacia el este", "en": "to the east", "fr": "vers l’est", "de": "im Osten", "it": "verso est", "nl": "in het oosten", "zh": "东边", "zht": "東邊", "bg": "на изток", "pl": "na wschód", "ro": "spre est"},
    "paseHacia_SE": {"es": "hacia el sureste", "en": "to the south-east", "fr": "vers le sud-est", "de": "im Südosten", "it": "verso sud-est", "nl": "in het zuidoosten", "zh": "东南边", "zht": "東南邊", "bg": "на югоизток", "pl": "na południowy wschód", "ro": "spre sud-est"},
    "paseHacia_S": {"es": "hacia el sur", "en": "to the south", "fr": "vers le sud", "de": "im Süden", "it": "verso sud", "nl": "in het zuiden", "zh": "南边", "zht": "南邊", "bg": "на юг", "pl": "na południe", "ro": "spre sud"},
    "paseHacia_SO": {"es": "hacia el suroeste", "en": "to the south-west", "fr": "vers le sud-ouest", "de": "im Südwesten", "it": "verso sud-ovest", "nl": "in het zuidwesten", "zh": "西南边", "zht": "西南邊", "bg": "на югозапад", "pl": "na południowy zachód", "ro": "spre sud-vest"},
    "paseHacia_O": {"es": "hacia el oeste", "en": "to the west", "fr": "vers l’ouest", "de": "im Westen", "it": "verso ovest", "nl": "in het westen", "zh": "西边", "zht": "西邊", "bg": "на запад", "pl": "na zachód", "ro": "spre vest"},
    "paseHacia_NO": {"es": "hacia el noroeste", "en": "to the north-west", "fr": "vers le nord-ouest", "de": "im Nordwesten", "it": "verso nord-ovest", "nl": "in het noordwesten", "zh": "西北边", "zht": "西北邊", "bg": "на северозапад", "pl": "na północny zachód", "ro": "spre nord-vest"},
    "paseRendirse": {"es": "Me rindo", "en": "I give up", "fr": "J’abandonne", "de": "Ich gebe auf", "it": "Mi arrendo", "nl": "Ik geef het op", "zh": "我放弃", "zht": "我放棄", "bg": "Предавам се", "pl": "Poddaję się", "ro": "Renunț"},
    "paseEs": {"es": "Es: {x}", "en": "It’s: {x}", "fr": "C’est : {x}", "de": "Es ist: {x}", "it": "È: {x}", "nl": "Het is: {x}", "zh": "答案：{x}", "zht": "答案：{x}", "bg": "Това е: {x}", "pl": "To: {x}", "ro": "Este: {x}"},
    "paseEstoyAqui": {"es": "Estoy aquí", "en": "I’m here", "fr": "J’y suis", "de": "Ich bin da", "it": "Sono qui", "nl": "Ik ben er", "zh": "我到了", "zht": "我到了", "bg": "Тук съм", "pl": "Jestem na miejscu", "ro": "Sunt aici"},
    "paseAunNo": {"es": "Aún no: le quedan {d}.", "en": "Not yet: {d} to go.", "fr": "Pas encore : encore {d}.", "de": "Noch nicht: noch {d}.", "it": "Non ancora: mancano {d}.", "nl": "Nog niet: nog {d}.", "zh": "还没到：还有 {d}。", "zht": "還沒到：還有 {d}。", "bg": "Още не: остават {d}.", "pl": "Jeszcze nie: zostało {d}.", "ro": "Încă nu: mai aveți {d}."},
    "paseEncontrada": {"es": "¡Encontrada!", "en": "Found it!", "fr": "Trouvé !", "de": "Gefunden!", "it": "Trovato!", "nl": "Gevonden!", "zh": "找到了！", "zht": "找到了！", "bg": "Открихте я!", "pl": "Znalezione!", "ro": "Găsit!"},
    "paseSiguientePista": {"es": "Siguiente pista", "en": "Next clue", "fr": "Indice suivant", "de": "Nächster Hinweis", "it": "Indizio successivo", "nl": "Volgende aanwijzing", "zh": "下一条线索", "zht": "下一條線索", "bg": "Следваща следа", "pl": "Następna wskazówka", "ro": "Indiciul următor"},
    "paseTesoroFin": {"es": "¡Tesoro encontrado! Ha resuelto las {n} pistas de Garachico.", "en": "Treasure found! You’ve solved all {n} Garachico clues.", "fr": "Trésor trouvé ! Vous avez résolu les {n} indices de Garachico.", "de": "Schatz gefunden! Sie haben alle {n} Hinweise von Garachico gelöst.", "it": "Tesoro trovato! Ha risolto i {n} indizi di Garachico.", "nl": "Schat gevonden! U hebt alle {n} aanwijzingen van Garachico opgelost.", "zh": "找到宝藏了！您解开了加拉奇科的全部 {n} 条线索。", "zht": "找到寶藏了！您解開了加拉奇科的全部 {n} 條線索。", "bg": "Съкровището е открито! Разгадахте всичките {n} следи в Гарачико.", "pl": "Skarb znaleziony! Wszystkie {n} wskazówki z Garachico rozwiązane.", "ro": "Comoara a fost găsită! Ați rezolvat toate cele {n} indicii din Garachico."},
    "paseLeer": {"es": "Leer en voz alta", "en": "Read aloud", "fr": "Lire à voix haute", "de": "Vorlesen", "it": "Leggi ad alta voce", "nl": "Voorlezen", "zh": "朗读", "zht": "朗讀", "bg": "Прочети на глас", "pl": "Przeczytaj na głos", "ro": "Citire cu voce tare"},
    "paseGpsTesoro": {"es": "Para jugar hace falta la ubicación: actívela para esta web en los ajustes del navegador.", "en": "Location is needed to play: turn it on for this site in the browser settings.", "fr": "La localisation est nécessaire pour jouer : activez-la pour ce site dans les réglages du navigateur.", "de": "Zum Spielen wird der Standort benötigt: Schalten Sie ihn in den Browsereinstellungen für diese Website ein.", "it": "Per giocare serve la posizione: la attivi per questo sito nelle impostazioni del browser.", "nl": "Om te spelen is uw locatie nodig: zet die voor deze site aan in de browserinstellingen.", "zh": "游戏需要定位：请在浏览器设置中为本网站开启。", "zht": "遊戲需要定位：請在瀏覽器設定中為本網站開啟。", "bg": "За играта е нужно местоположението: включете го за този сайт в настройките на браузъра.", "pl": "Do gry potrzebna jest lokalizacja: można ją włączyć dla tej strony w ustawieniach przeglądarki.", "ro": "Pentru joc este nevoie de localizare: activați-o pentru acest site în setările browserului."},
    "paseGpsTesoroApp": {"es": "Para jugar hace falta la ubicación: actívela para Tenerife Go en los ajustes del móvil.", "en": "Location is needed to play: turn it on for Tenerife Go in your phone’s settings.", "fr": "La localisation est nécessaire pour jouer : activez-la pour Tenerife Go dans les réglages du téléphone.", "de": "Zum Spielen wird der Standort benötigt: Schalten Sie ihn für Tenerife Go in den Einstellungen des Handys ein.", "it": "Per giocare serve la posizione: la attivi per Tenerife Go nelle impostazioni del telefono.", "nl": "Om te spelen is uw locatie nodig: zet die aan voor Tenerife Go in de instellingen van uw telefoon.", "zh": "游戏需要定位：请在手机设置中为 Tenerife Go 开启。", "zht": "遊戲需要定位：請在手機設定中為 Tenerife Go 開啟。", "bg": "За играта е нужно местоположението: включете го за Tenerife Go в настройките на телефона.", "pl": "Do gry potrzebna jest lokalizacja: można ją włączyć dla Tenerife Go w ustawieniach telefonu.", "ro": "Pentru joc este nevoie de localizare: activați-o pentru Tenerife Go în setările telefonului."},
    "paseTesoroImprecisa": {"es": "Su posición tiene un margen de {m}: busque un sitio despejado, lejos de paredes altas.", "en": "Your location is only accurate to {m}: find an open spot, away from tall walls.", "fr": "Votre position a une marge de {m} : cherchez un endroit dégagé, loin des murs hauts.", "de": "Ihr Standort ist nur auf {m} genau: Suchen Sie eine freie Stelle, weg von hohen Mauern.", "it": "La sua posizione ha un margine di {m}: cerchi un punto aperto, lontano da muri alti.", "nl": "Uw locatie heeft een marge van {m}: zoek een open plek, weg van hoge muren.", "zh": "您的位置误差约 {m}：请到开阔处，远离高墙。", "zht": "您的位置誤差約 {m}：請到開闊處，遠離高牆。", "bg": "Местоположението ви е с точност до {m}: застанете на открито, далеч от високи стени.", "pl": "Lokalizacja ma margines błędu {m}: najlepiej stanąć w otwartym miejscu, z dala od wysokich murów.", "ro": "Poziția dumneavoastră are o marjă de eroare de {m}: căutați un loc deschis, departe de ziduri înalte."},
    "paseTesoroPista_convento": {"es": "Un convento franciscano del siglo XVI, frente a la plaza principal. Hoy guarda los libros y los papeles del pueblo.", "en": "A 16th-century Franciscan convent, opposite the main square. Today it keeps the town’s books and records.", "fr": "Un couvent franciscain du XVIe siècle, face à la place principale. Aujourd’hui, il garde les livres et les archives de la ville.", "de": "Ein Franziskanerkloster aus dem 16. Jahrhundert, gegenüber dem Hauptplatz. Heute bewahrt es die Bücher und Akten des Ortes auf.", "it": "Un convento francescano del XVI secolo, di fronte alla piazza principale. Oggi custodisce i libri e le carte del paese.", "nl": "Een franciscanenklooster uit de 16e eeuw, tegenover het hoofdplein. Nu bewaart het de boeken en de archieven van het stadje.", "zh": "一座16世纪的方济各会修道院，位于主广场对面。如今这里保存着镇上的书籍和档案。", "zht": "一座16世紀的方濟各會修道院，位於主廣場對面。如今這裡保存著鎮上的書籍和檔案。", "bg": "Францискански манастир от XVI век, срещу главния площад. Днес там се пазят книгите и документите на града.", "pl": "Klasztor franciszkański z XVI wieku, naprzeciw głównego placu. Dziś przechowuje się tu książki i dokumenty miasteczka.", "ro": "O mănăstire franciscană din secolul al XVI-lea, în fața pieței principale. Astăzi păstrează cărțile și documentele localității."},
    "paseTesoroPista_castillo": {"es": "Una fortaleza junto al mar: Felipe II mandó construirla en 1575 para defender la costa de los piratas.", "en": "A fortress by the sea: Philip II ordered it built in 1575 to defend the coast against pirates.", "fr": "Une forteresse au bord de la mer : Philippe II l’a fait construire en 1575 pour défendre la côte contre les pirates.", "de": "Eine Festung am Meer: Philipp II. ließ sie 1575 bauen, um die Küste gegen Piraten zu verteidigen.", "it": "Una fortezza sul mare: Filippo II la fece costruire nel 1575 per difendere la costa dai pirati.", "nl": "Een vesting aan zee: Filips II liet haar in 1575 bouwen om de kust tegen piraten te verdedigen.", "zh": "一座海边的堡垒：1575年，费利佩二世下令修建它，以保卫海岸、抵御海盗。", "zht": "一座海邊的堡壘：1575年，費利佩二世下令修建它，以保衛海岸、抵禦海盜。", "bg": "Крепост край морето: Филип II нарежда да я построят през 1575 г., за да брани брега от пирати.", "pl": "Twierdza nad morzem: Filip II kazał ją zbudować w 1575 roku, by bronić wybrzeża przed piratami.", "ro": "O fortăreață lângă mare: Filip al II-lea a poruncit construirea ei în 1575, ca să apere coasta de pirați."},
    "paseTesoroPista_muelle": {"es": "Una playa pequeña, de callaos y arena, en medio del puerto pesquero: buena parte del muelle se usa para bañarse.", "en": "A small beach of pebbles and sand in the middle of the fishing port: much of the dock is used for swimming.", "fr": "Une petite plage de galets et de sable au milieu du port de pêche : une bonne partie du quai sert à la baignade.", "de": "Ein kleiner Strand aus Kieseln und Sand mitten im Fischerhafen: Ein großer Teil der Mole wird zum Baden genutzt.", "it": "Una piccola spiaggia di ciottoli e sabbia in mezzo al porto peschereccio: buona parte del molo si usa per fare il bagno.", "nl": "Een klein strand van kiezels en zand midden in de vissershaven: een groot deel van de kade wordt gebruikt om te zwemmen.", "zh": "渔港中央的一片小海滩，有卵石也有沙子：码头的大部分地方都用来游泳。", "zht": "漁港中央的一片小海灘，有卵石也有沙子：碼頭的大部分地方都用來游泳。", "bg": "Малък плаж с камъчета и пясък насред рибарското пристанище: голяма част от кея се използва за къпане.", "pl": "Mała plaża z otoczaków i piasku w samym środku portu rybackiego: duża część nabrzeża służy do kąpieli.", "ro": "O plajă mică, cu bolovani și nisip, în mijlocul portului pescăresc: o bună parte din dig se folosește pentru scăldat."},
    "paseTesoroDato_convento": {"es": "El antiguo convento de San Francisco, del siglo XVI, está frente a la plaza de la Libertad. Hoy es la Casa de la Cultura, con la biblioteca y el archivo municipal.", "en": "The former convent of San Francisco, from the 16th century, stands opposite the Plaza de la Libertad. Today it is the Casa de la Cultura, with the town library and archive.", "fr": "L’ancien couvent de San Francisco, du XVIe siècle, se trouve face à la Plaza de la Libertad. C’est aujourd’hui la Casa de la Cultura, avec la bibliothèque et les archives municipales.", "de": "Das ehemalige Kloster San Francisco aus dem 16. Jahrhundert liegt gegenüber der Plaza de la Libertad. Heute ist es die Casa de la Cultura mit der Stadtbibliothek und dem Gemeindearchiv.", "it": "L’antico convento di San Francisco, del XVI secolo, si trova di fronte a Plaza de la Libertad. Oggi è la Casa de la Cultura, con la biblioteca e l’archivio comunale.", "nl": "Het voormalige klooster van San Francisco, uit de 16e eeuw, staat tegenover de Plaza de la Libertad. Nu is het de Casa de la Cultura, met de gemeentebibliotheek en het gemeentearchief.", "zh": "圣弗朗西斯科旧修道院建于16世纪，位于自由广场（Plaza de la Libertad）对面。如今是文化之家，设有市立图书馆和档案馆。", "zht": "聖弗朗西斯科舊修道院建於16世紀，位於自由廣場（Plaza de la Libertad）對面。如今是文化之家，設有市立圖書館和檔案館。", "bg": "Старият манастир „Сан Франсиско“ от XVI век се намира срещу площад „Пласа де ла Либертад“. Днес е Домът на културата, с общинската библиотека и архив.", "pl": "Dawny klasztor San Francisco z XVI wieku stoi naprzeciw Plaza de la Libertad. Dziś mieści się w nim Dom Kultury (Casa de la Cultura) z biblioteką i archiwum miejskim.", "ro": "Fosta mănăstire San Francisco, din secolul al XVI-lea, se află în fața pieței Plaza de la Libertad. Astăzi este Casa de Cultură, cu biblioteca și arhiva municipală."},
    "paseTesoroDato_castillo": {"es": "El castillo de San Miguel. Felipe II mandó construirlo en 1575 para defender la costa y proteger Garachico de los ataques piratas.", "en": "The castle of San Miguel. Philip II ordered it built in 1575 to defend the coast and protect Garachico from pirate attacks.", "fr": "Le château de San Miguel. Philippe II l’a fait construire en 1575 pour défendre la côte et protéger Garachico des attaques de pirates.", "de": "Die Burg San Miguel. Philipp II. ließ sie 1575 bauen, um die Küste zu verteidigen und Garachico vor Piratenangriffen zu schützen.", "it": "Il castello di San Miguel. Filippo II lo fece costruire nel 1575 per difendere la costa e proteggere Garachico dagli attacchi dei pirati.", "nl": "Het kasteel van San Miguel. Filips II liet het in 1575 bouwen om de kust te verdedigen en Garachico tegen piratenaanvallen te beschermen.", "zh": "圣米格尔城堡。1575年，费利佩二世下令修建它，用来保卫海岸，保护加拉奇科免受海盗袭击。", "zht": "聖米格爾城堡。1575年，費利佩二世下令修建它，用來保衛海岸，保護加拉奇科免受海盜襲擊。", "bg": "Замъкът „Сан Мигел“. Филип II нарежда да бъде построен през 1575 г., за да брани брега и да пази Гарачико от пиратски нападения.", "pl": "Zamek San Miguel. Filip II kazał go zbudować w 1575 roku, by bronić wybrzeża i chronić Garachico przed napadami piratów.", "ro": "Castelul San Miguel. Filip al II-lea a poruncit construirea lui în 1575, ca să apere coasta și să ferească Garachico de atacurile piraților."},
    "paseTesoroDato_muelle": {"es": "La playa del Muelle: pequeña, de callaos y arena, en medio del puerto pesquero. Tiene duchas y vestuarios.", "en": "El Muelle beach: small, with pebbles and sand, in the middle of the fishing port. It has showers and changing rooms.", "fr": "La plage d’El Muelle : petite, de galets et de sable, au milieu du port de pêche. Elle a des douches et des vestiaires.", "de": "Der Strand El Muelle: klein, aus Kieseln und Sand, mitten im Fischerhafen. Es gibt Duschen und Umkleiden.", "it": "La spiaggia del Muelle: piccola, di ciottoli e sabbia, in mezzo al porto peschereccio. Ha docce e spogliatoi.", "nl": "Het strand El Muelle: klein, van kiezels en zand, midden in de vissershaven. Er zijn douches en kleedhokjes.", "zh": "码头海滩（Playa del Muelle）：小巧，有卵石也有沙子，位于渔港中央。设有淋浴和更衣室。", "zht": "碼頭海灘（Playa del Muelle）：小巧，有卵石也有沙子，位於漁港中央。設有淋浴和更衣室。", "bg": "Плажът „Ел Муеле“: малък, с камъчета и пясък, насред рибарското пристанище. Има душове и съблекални.", "pl": "Plaża El Muelle: mała, z otoczaków i piasku, w samym środku portu rybackiego. Są prysznice i przebieralnie.", "ro": "Plaja El Muelle: mică, cu bolovani și nisip, în mijlocul portului pescăresc. Are dușuri și vestiare."},
    "paseComo": {"es": "Cómo funciona", "en": "How it works", "fr": "Comment ça marche", "de": "So funktioniert’s", "it": "Come funziona", "nl": "Zo werkt het", "zh": "使用说明", "zht": "使用說明", "bg": "Как работи", "pl": "Jak to działa", "ro": "Cum funcționează"},
    "paseComoHz1": {"es": "Calcula lo que se ve desde donde está, con su ubicación. Fuera de Tenerife, o sin ubicación, toque «Desde» y elija un mirador.", "en": "It works out what can be seen from where you are, using your location. Outside Tenerife, or without location, tap “From” and choose a viewpoint.", "fr": "L’app calcule ce que l’on voit de l’endroit où vous êtes, grâce à votre position. Hors de Tenerife, ou sans localisation, touchez « Depuis » et choisissez un belvédère.", "de": "Die App berechnet mit Ihrem Standort, was man dort sieht, wo Sie gerade sind. Außerhalb Teneriffas oder ohne Standortfreigabe tippen Sie auf „Standort“ und wählen einen Aussichtspunkt.", "it": "L’app calcola che cosa si vede dal punto in cui si trova, con la sua posizione. Fuori da Tenerife, o senza posizione, tocchi «Da» e scelga un belvedere.", "nl": "De app berekent met uw locatie wat er te zien is vanaf de plek waar u bent. Buiten Tenerife, of zonder locatie, tikt u op ‘Vanaf’ en kiest u een uitkijkpunt.", "zh": "应用会根据您的位置，计算从您所在的地方能看到什么。如果您不在特内里费岛或没有定位，请点按「观察点」，选择一个观景台。", "zht": "應用程式會根據您的位置，計算從您所在的地方能看到什麼。如果您不在特內里費島或沒有定位，請點按「觀察點」，選擇一個觀景台。", "bg": "Приложението изчислява по местоположението ви какво се вижда от мястото, където сте. Извън Тенерифе или без местоположение докоснете „Гледна точка“ и изберете панорамно място.", "pl": "Aplikacja na podstawie lokalizacji oblicza, co widać z miejsca, w którym się stoi. Poza Teneryfą albo bez lokalizacji wystarczy dotknąć „Punkt obserwacji” i wybrać punkt widokowy.", "ro": "Aplicația calculează, după localizarea dumneavoastră, ce se vede din locul în care sunteți. În afara insulei Tenerife sau fără localizare, atingeți „Punct de observație” și alegeți un punct de belvedere."},
    "paseComoHz2": {"es": "Levante el móvil y apunte al horizonte: cada sitio sale con su nombre (cimas en amarillo, pueblos en blanco, islas en azul) y lo que queda en la raya del centro se nombra abajo.", "en": "Hold up your phone and point it at the horizon: each place appears with its name (peaks in yellow, towns in white, islands in blue), and whatever is on the centre line is named at the bottom.", "fr": "Levez le téléphone et pointez l’horizon : chaque lieu s’affiche avec son nom (sommets en jaune, localités en blanc, îles en bleu) et ce qui se trouve sur la ligne du centre est nommé en bas.", "de": "Halten Sie das Handy hoch und richten Sie es auf den Horizont: Jeder Ort erscheint mit seinem Namen (Gipfel gelb, Orte weiß, Inseln blau), und was auf der Mittellinie liegt, wird unten genannt.", "it": "Sollevi il telefono e lo punti verso l’orizzonte: ogni luogo compare con il suo nome (cime in giallo, paesi in bianco, isole in azzurro) e ciò che si trova sulla linea centrale viene indicato in basso.", "nl": "Houd uw telefoon omhoog en richt op de horizon: elke plek verschijnt met zijn naam (toppen in geel, plaatsen in wit, eilanden in blauw) en wat op de middenlijn staat, wordt onderaan genoemd.", "zh": "举起手机，对准地平线：每个地点都会显示名称（山峰为黄色，村镇为白色，岛屿为蓝色），位于中间竖线上的地点会在下方显示。", "zht": "舉起手機，對準地平線：每個地點都會顯示名稱（山峰為黃色，村鎮為白色，島嶼為藍色），位於中間豎線上的地點會在下方顯示。", "bg": "Вдигнете телефона и го насочете към хоризонта: всяко място се показва с името си (върховете в жълто, селищата в бяло, островите в синьо), а това, което е на средната линия, се назовава долу.", "pl": "Wystarczy unieść telefon i skierować go na horyzont: każde miejsce pojawia się z nazwą (szczyty na żółto, miejscowości na biało, wyspy na niebiesko), a to, co jest na środkowej linii, zostaje nazwane na dole.", "ro": "Ridicați telefonul și îndreptați-l spre orizont: fiecare loc apare cu numele lui (vârfurile cu galben, localitățile cu alb, insulele cu albastru), iar ce se află pe linia din mijloc este numit jos."},
    "paseComoHz3": {"es": "Si los nombres no cuadran con lo que ve, arrastre a un lado hasta que cuadren; «↺» quita el ajuste. Si el móvil no tiene brújula, arrastre para girar la vista.", "en": "If the names don’t line up with what you see, drag sideways until they do; “↺” removes the adjustment. If the phone has no compass, drag to turn the view.", "fr": "Si les noms ne correspondent pas à ce que vous voyez, faites glisser sur le côté jusqu’à ce qu’ils correspondent ; « ↺ » annule le réglage. Si le téléphone n’a pas de boussole, faites glisser pour tourner la vue.", "de": "Wenn die Namen nicht zu dem passen, was Sie sehen, wischen Sie zur Seite, bis sie passen; „↺“ nimmt die Korrektur zurück. Hat das Handy keinen Kompass, wischen Sie, um die Ansicht zu drehen.", "it": "Se i nomi non coincidono con ciò che vede, trascini di lato finché non coincidono; «↺» annulla la regolazione. Se il telefono non ha la bussola, trascini per girare la vista.", "nl": "Kloppen de namen niet met wat u ziet, sleep dan opzij tot ze kloppen; ‘↺’ wist de correctie. Heeft de telefoon geen kompas, sleep dan om het beeld te draaien.", "zh": "如果名称和您看到的对不上，请左右拖动直到吻合；点按「↺」可取消校正。如果手机没有指南针，拖动即可转动视角。", "zht": "如果名稱和您看到的對不上，請左右拖曳直到吻合；點按「↺」可取消校正。如果手機沒有指南針，拖曳即可轉動視角。", "bg": "Ако имената не съвпадат с това, което виждате, плъзнете встрани, докато съвпаднат; „↺“ премахва корекцията. Ако телефонът няма компас, плъзнете, за да завъртите изгледа.", "pl": "Jeśli nazwy nie zgadzają się z tym, co widać, wystarczy przeciągnąć w bok, aż się zgodzą; „↺” usuwa korektę. Jeśli telefon nie ma kompasu, przeciągnięcie obraca widok.", "ro": "Dacă numele nu se potrivesc cu ce vedeți, glisați într-o parte până se potrivesc; „↺” anulează ajustarea. Dacă telefonul nu are busolă, glisați pentru a roti imaginea."},
    "paseComoHz4": {"es": "El botón de la cámara pone la imagen real detrás de los nombres, y el de la lista enseña todo lo que se ve desde ahí: toque uno y la app le lleva hasta él.", "en": "The camera button puts the real view behind the names, and the list button shows everything that can be seen from there: tap one and the app takes you to it.", "fr": "Le bouton de la caméra place l’image réelle derrière les noms, et celui de la liste montre tout ce que l’on voit d’ici : touchez-en un et l’app vous y conduit.", "de": "Mit der Kamerataste erscheint das echte Bild hinter den Namen, und die Listentaste zeigt alles, was man von dort aus sieht: Tippen Sie auf einen Eintrag, und die App führt Sie dorthin.", "it": "Il pulsante della fotocamera mette l’immagine reale dietro i nomi, e quello della lista mostra tutto ciò che si vede da lì: ne tocchi uno e l’app la guida verso di esso.", "nl": "Met de cameraknop ziet u het echte beeld achter de namen, en de lijstknop toont alles wat u vandaar kunt zien: tik op een naam en de app brengt u ernaartoe.", "zh": "相机按钮会把实景放在名称后面；列表按钮列出从这里能看到的全部地点：点按其中一个，应用会带您找到它。", "zht": "相機按鈕會把實景放在名稱後面；清單按鈕列出從這裡能看到的全部地點：點按其中一個，應用程式會帶您找到它。", "bg": "Бутонът на камерата слага истинската картина зад имената, а бутонът на списъка показва всичко, което се вижда оттам: докоснете едно и приложението ще ви отведе до него.", "pl": "Przycisk aparatu pokazuje prawdziwy obraz za nazwami, a przycisk listy – wszystko, co stamtąd widać: wystarczy dotknąć jednej pozycji, a aplikacja do niej doprowadzi.", "ro": "Butonul camerei pune imaginea reală în spatele numelor, iar butonul listei arată tot ce se vede de acolo: atingeți un nume și aplicația vă conduce până la el."},
    "paseComoHzNota": {"es": "Con calima, nubes o mar de nubes, puede no verse lo que dice la app.", "en": "In haze or cloud, or above a sea of clouds, you may not see what the app shows.", "fr": "Avec la calima, les nuages ou une mer de nuages, on peut ne pas voir ce que l’app indique.", "de": "Bei Calima, Wolken oder Wolkenmeer ist das Angezeigte vielleicht nicht zu sehen.", "it": "Con la calima, le nuvole o il mare di nuvole, ciò che indica l’app potrebbe non vedersi.", "nl": "Bij calima, bewolking of een wolkenzee is wat de app toont misschien niet te zien.", "zh": "遇到沙尘霾、云层或云海时，可能看不到应用所示的地点。", "zht": "遇到沙塵霾、雲層或雲海時，可能看不到應用程式所示的地點。", "bg": "При калима, облаци или море от облаци показаното от приложението може да не се вижда.", "pl": "Przy calimie, chmurach lub morzu chmur to, co pokazuje aplikacja, może być niewidoczne.", "ro": "Cu praf din Sahara (calima), cu nori sau cu mare de nori, se poate ca ce arată aplicația să nu se vadă."},
    "paseComoRutas1": {"es": "Elija una ruta y vaya hasta una de sus dos puntas: se puede hacer en los dos sentidos. «Cómo llegar a…» abre la app de mapas del móvil.", "en": "Choose a route and go to either end: it works in both directions. “Directions to…” opens your phone’s maps app.", "fr": "Choisissez un itinéraire et rendez-vous à l’une de ses deux extrémités : il se fait dans les deux sens. « Itinéraire jusqu’à… » ouvre l’app de cartes du téléphone.", "de": "Wählen Sie eine Route und fahren Sie zu einem ihrer beiden Enden: Sie lässt sich in beide Richtungen fahren. „Weg nach …“ öffnet die Karten-App des Handys.", "it": "Scelga un itinerario e vada a uno dei suoi due estremi: si può fare nei due sensi. «Come arrivare a…» apre l’app di mappe del telefono.", "nl": "Kies een route en ga naar een van de twee uiteinden: hij kan in beide richtingen. ‘Route naar…’ opent de kaarten-app van uw telefoon.", "zh": "选择一条路线，前往它的任意一端：两个方向都可以走。「前往……的路线」会打开手机的地图应用。", "zht": "選擇一條路線，前往它的任一端：兩個方向都可以走。「前往……的路線」會開啟手機的地圖應用程式。", "bg": "Изберете маршрут и отидете до единия му край: може да се кара и в двете посоки. „Как да стигнете до…“ отваря приложението за карти на телефона.", "pl": "Wystarczy wybrać trasę i dojechać do jednego z jej końców: można ją przejechać w obu kierunkach. „Dojazd do…” otwiera aplikację z mapami w telefonie.", "ro": "Alegeți un traseu și mergeți la unul dintre cele două capete ale lui: se poate face în ambele sensuri. „Cum ajungeți la…” deschide aplicația de hărți a telefonului."},
    "paseComoRutas2": {"es": "Antes de arrancar, toque «Empezar la ruta» y deje la app abierta: al llegar a cada parada, una voz le cuenta qué es. Quien conduce no toca el móvil.", "en": "Before you set off, tap “Start the route” and leave the app open: as you reach each stop, a voice tells you what it is. Whoever is driving doesn’t touch the phone.", "fr": "Avant de partir, touchez « Commencer l’itinéraire » et laissez l’app ouverte : à chaque arrêt, une voix vous dit ce que c’est. Le conducteur ne touche pas au téléphone.", "de": "Tippen Sie vor der Abfahrt auf „Route starten“ und lassen Sie die App geöffnet: An jedem Halt erzählt Ihnen eine Stimme, was es dort gibt. Wer fährt, fasst das Handy nicht an.", "it": "Prima di partire, tocchi «Inizia l’itinerario» e lasci l’app aperta: a ogni tappa una voce le racconta che cos’è. Chi guida non tocca il telefono.", "nl": "Tik voor vertrek op ‘Route starten’ en laat de app open: bij elke stop vertelt een stem u wat het is. Wie rijdt, raakt de telefoon niet aan.", "zh": "出发前点按「开始路线」，并保持应用打开：每到一站，语音会为您介绍。开车的人不要碰手机。", "zht": "出發前點按「開始路線」，並保持應用程式開啟：每到一站，語音會為您介紹。開車的人不要碰手機。", "bg": "Преди тръгване докоснете „Започни маршрута“ и оставете приложението отворено: на всяка спирка глас ще ви разкаже какво е. Шофьорът не пипа телефона.", "pl": "Przed wyjazdem wystarczy dotknąć „Rozpocznij trasę” i zostawić aplikację otwartą: na każdym przystanku głos opowie, co to za miejsce. Kierowca nie dotyka telefonu.", "ro": "Înainte de plecare, atingeți „Începeți traseul” și lăsați aplicația deschisă: la fiecare oprire, o voce vă spune ce este. Cine conduce nu atinge telefonul."},
    "paseComoRutas3": {"es": "La app no le guía giro a giro: siga las señales. Si cambia de app o se apaga la pantalla, la ruta se para hasta que vuelva.", "en": "The app doesn’t give turn-by-turn directions: follow the road signs. If you switch apps or the screen goes off, the route pauses until you come back.", "fr": "L’app ne vous guide pas virage par virage : suivez les panneaux. Si vous changez d’app ou si l’écran s’éteint, l’itinéraire s’interrompt jusqu’à votre retour.", "de": "Die App gibt keine Abbiegehinweise: Folgen Sie der Beschilderung. Wenn Sie die App wechseln oder der Bildschirm ausgeht, pausiert die Route, bis Sie zurückkommen.", "it": "L’app non dà indicazioni svolta per svolta: segua i cartelli. Se cambia app o lo schermo si spegne, l’itinerario si ferma finché non torna.", "nl": "De app geeft geen aanwijzingen per afslag: volg de borden. Wisselt u van app of gaat het scherm uit, dan pauzeert de route tot u terugkomt.", "zh": "应用不提供逐路口导航，请按路牌行驶。如果切换到其他应用或屏幕熄灭，路线会暂停，直到您回来。", "zht": "應用程式不提供逐路口導航，請依路標行駛。如果切換到其他應用程式或螢幕熄滅，路線會暫停，直到您回來。", "bg": "Приложението не води завой по завой: следвайте пътните табели. Ако смените приложението или екранът изгасне, маршрутът спира, докато не се върнете.", "pl": "Aplikacja nie prowadzi zakręt po zakręcie: trzeba kierować się znakami. Po przejściu do innej aplikacji albo wygaśnięciu ekranu trasa się zatrzymuje do czasu powrotu.", "ro": "Aplicația nu vă ghidează viraj cu viraj: urmați indicatoarele. Dacă schimbați aplicația sau ecranul se stinge, traseul se oprește până reveniți."},
    "paseComoRutas4": {"es": "En el mapa, la línea dorada es la carretera y cada número, una parada: dorada, ya contada; gris, saltada; con borde blanco, la próxima. El punto azul es usted.", "en": "On the map, the gold line is the road and each number is a stop: gold, already described; grey, skipped; with a white ring, the next one. The blue dot is you.", "fr": "Sur la carte, la ligne dorée est la route et chaque numéro un arrêt : doré, déjà présenté ; gris, passé ; cerclé de blanc, le prochain. Le point bleu, c’est vous.", "de": "Auf der Karte ist die goldene Linie die Straße und jede Zahl ein Halt: golden bereits vorgestellt, grau übersprungen, weiß umrandet der nächste. Der blaue Punkt sind Sie.", "it": "Sulla mappa la linea dorata è la strada e ogni numero una tappa: dorata, già raccontata; grigia, saltata; con il bordo bianco, la prossima. Il punto blu è lei.", "nl": "Op de kaart is de gouden lijn de weg en elk nummer een stop: goud is al besproken, grijs is overgeslagen, met een witte rand is de volgende. De blauwe stip bent u.", "zh": "地图上，金色线是道路，每个数字是一站：金色表示已讲解，灰色表示已跳过，白色边框表示下一站。蓝点是您的位置。", "zht": "地圖上，金色線是道路，每個數字是一站：金色表示已講解，灰色表示已跳過，白色邊框表示下一站。藍點是您的位置。", "bg": "На картата златната линия е пътят, а всяко число е спирка: златиста – вече разказана; сива – пропусната; с бял кант – следващата. Синята точка сте вие.", "pl": "Na mapie złota linia to droga, a każdy numer to przystanek: złoty – już opisany; szary – pominięty; z białą obwódką – następny. Niebieska kropka to bieżąca pozycja.", "ro": "Pe hartă, linia aurie este drumul, iar fiecare număr este o oprire: aurie – deja prezentată; gri – omisă; cu margine albă – următoarea. Punctul albastru sunteți dumneavoastră."},
    "paseComoRutas5": {"es": "«Estoy aquí» cuenta la parada de la pantalla si la ubicación no la detecta; «Saltar» pasa a la siguiente, y «Repetir» vuelve a decir lo último.", "en": "“I’m here” tells you about the stop on screen if your location doesn’t pick it up; “Skip” moves to the next one, and “Repeat” says the last message again.", "fr": "« J’y suis » présente l’arrêt affiché si la localisation ne le détecte pas ; « Passer » va au suivant, et « Répéter » redit le dernier message.", "de": "„Ich bin da“ stellt den angezeigten Halt vor, falls der Standort ihn nicht erkennt; „Überspringen“ geht zum nächsten, und „Wiederholen“ sagt das Letzte noch einmal.", "it": "«Sono qui» racconta la tappa sullo schermo se la posizione non la rileva; «Salta» passa alla successiva, e «Ripeti» ridice l’ultimo messaggio.", "nl": "‘Ik ben er’ vertelt over de stop op het scherm als uw locatie die niet oppikt; ‘Overslaan’ gaat naar de volgende, en ‘Herhalen’ zegt het laatste nog eens.", "zh": "如果定位没有识别到屏幕上的这一站，点按「我到了」即可收听讲解；「跳过」前往下一站，「重播」再听一遍刚才的内容。", "zht": "如果定位沒有偵測到螢幕上的這一站，點按「我到了」即可收聽講解；「跳過」前往下一站，「重播」再聽一遍剛才的內容。", "bg": "„Тук съм“ разказва за спирката на екрана, ако местоположението не я засече; „Пропусни“ минава към следващата, а „Повтори“ казва отново последното.", "pl": "„Jestem na miejscu” opisuje przystanek widoczny na ekranie, jeśli lokalizacja go nie wykryje; „Pomiń” przechodzi do następnego, a „Powtórz” odtwarza ostatni komunikat jeszcze raz.", "ro": "„Sunt aici” prezintă oprirea de pe ecran dacă localizarea nu o detectează; „Omiteți” trece la următoarea, iar „Repetați” spune din nou ultimul mesaj."},
    "paseComoRutas3App": {"es": "La app no le guía giro a giro: siga las señales. Puede apagar la pantalla o abrir otra app: la ruta sigue hablando hasta la última parada o hasta que toque «Terminar». Si cierra la app del todo, la ruta se para.", "en": "The app doesn’t give turn-by-turn directions: follow the road signs. You can turn the screen off or open another app: the route keeps talking until the last stop or until you tap “Finish”. If you close the app completely, the route stops.", "fr": "L’app ne vous guide pas virage par virage : suivez les panneaux. Vous pouvez éteindre l’écran ou ouvrir une autre app : l’itinéraire continue de parler jusqu’au dernier arrêt ou jusqu’à ce que vous touchiez « Terminer ». Si vous fermez complètement l’app, l’itinéraire s’arrête.", "de": "Die App gibt keine Abbiegehinweise: Folgen Sie der Beschilderung. Sie können den Bildschirm ausschalten oder eine andere App öffnen: Die Route spricht weiter bis zum letzten Halt oder bis Sie auf „Beenden“ tippen. Wenn Sie die App ganz schließen, endet die Route.", "it": "L’app non dà indicazioni svolta per svolta: segua i cartelli. Può spegnere lo schermo o aprire un’altra app: l’itinerario continua a parlare fino all’ultima tappa o finché non tocca «Termina». Se chiude del tutto l’app, l’itinerario si ferma.", "nl": "De app geeft geen aanwijzingen per afslag: volg de borden. U kunt het scherm uitzetten of een andere app openen: de route blijft praten tot de laatste stop of tot u op ‘Beëindigen’ tikt. Sluit u de app helemaal af, dan stopt de route.", "zh": "应用不提供逐路口导航，请按路牌行驶。您可以关闭屏幕或打开其他应用：路线会一直讲解到最后一站，或直到您点按「结束」。如果彻底关闭应用，路线会停止。", "zht": "應用程式不提供逐路口導航，請依路標行駛。您可以關閉螢幕或開啟其他應用程式：路線會一直講解到最後一站，或直到您點按「結束」。如果徹底關閉應用程式，路線會停止。", "bg": "Приложението не води завой по завой: следвайте пътните табели. Можете да изключите екрана или да отворите друго приложение: маршрутът продължава да говори до последната спирка или докато не докоснете „Край“. Ако затворите приложението напълно, маршрутът спира.", "pl": "Aplikacja nie prowadzi zakręt po zakręcie: trzeba kierować się znakami. Można wyłączyć ekran albo otworzyć inną aplikację: trasa mówi dalej aż do ostatniego przystanku albo do dotknięcia „Zakończ”. Po całkowitym zamknięciu aplikacji trasa się zatrzymuje.", "ro": "Aplicația nu vă ghidează viraj cu viraj: urmați indicatoarele. Puteți stinge ecranul sau deschide altă aplicație: traseul continuă să vorbească până la ultima oprire sau până atingeți „Încheiați”. Dacă închideți complet aplicația, traseul se oprește."},
    "paseComoTesoro1": {"es": "Se juega a pie por el casco de Garachico, con la ubicación encendida. Si está lejos, la app le dice cómo llegar.", "en": "It’s played on foot around the old town of Garachico, with location on. If you’re far away, the app tells you how to get there.", "fr": "Le jeu se fait à pied dans le centre historique de Garachico, localisation activée. Si vous êtes loin, l’app vous indique comment y aller.", "de": "Gespielt wird zu Fuß in der Altstadt von Garachico, mit eingeschaltetem Standort. Sind Sie weit weg, zeigt Ihnen die App den Weg dorthin.", "it": "Si gioca a piedi nel centro storico di Garachico, con la posizione attiva. Se è lontano, l’app le indica come arrivarci.", "nl": "Het spel gaat te voet door de oude kern van Garachico, met uw locatie aan. Bent u ver weg, dan wijst de app u de weg erheen.", "zh": "这是在加拉奇科老城里步行进行的游戏，需要开启定位。如果您离得远，应用会告诉您怎么过去。", "zht": "這是在加拉奇科老城裡步行進行的遊戲，需要開啟定位。如果您離得遠，應用程式會告訴您怎麼過去。", "bg": "Играе се пеша из стария град на Гарачико, с включено местоположение. Ако сте далеч, приложението ще ви покаже как да стигнете.", "pl": "Gra się pieszo na starym mieście w Garachico, z włączoną lokalizacją. Gdy jest się daleko, aplikacja pokaże, jak tam dotrzeć.", "ro": "Se joacă pe jos prin centrul istoric din Garachico, cu localizarea pornită. Dacă sunteți departe, aplicația vă arată cum ajungeți acolo."},
    "paseComoTesoro2": {"es": "Lea la pista, adivine qué sitio es y vaya hasta allí: a unos pasos, la pista queda encontrada y sale la siguiente.", "en": "Read the clue, work out which place it is and walk there: a few steps away, the clue counts as found and the next one appears.", "fr": "Lisez l’indice, devinez de quel lieu il s’agit et allez-y : à quelques pas, l’indice est trouvé et le suivant apparaît.", "de": "Lesen Sie den Hinweis, finden Sie heraus, welcher Ort gemeint ist, und gehen Sie hin: Ein paar Schritte davor gilt der Hinweis als gefunden, und der nächste erscheint.", "it": "Legga l’indizio, indovini di che luogo si tratta e ci vada: a pochi passi, l’indizio è trovato e compare il successivo.", "nl": "Lees de aanwijzing, raad welke plek het is en loop ernaartoe: een paar stappen ervandaan telt de aanwijzing als gevonden en verschijnt de volgende.", "zh": "阅读线索，猜出是哪个地点，然后走过去：走到离它几步远时，这条线索就算找到了，下一条随即出现。", "zht": "閱讀線索，猜出是哪個地點，然後走過去：走到離它幾步遠時，這條線索就算找到了，下一條隨即出現。", "bg": "Прочетете следата, познайте кое е мястото и отидете дотам: на няколко крачки от него следата се смята за открита и се появява следващата.", "pl": "Wystarczy przeczytać wskazówkę, odgadnąć miejsce i tam dojść: kilka kroków od niego wskazówka zostaje zaliczona i pojawia się następna.", "ro": "Citiți indiciul, ghiciți ce loc este și mergeți acolo: la câțiva pași de el, indiciul se consideră găsit și apare următorul."},
    "paseComoTesoro3": {"es": "Bajo la pista ve cuánto le queda y si se acerca. «Una ayuda» le dice hacia dónde está; «Me rindo», qué sitio es y cómo llegar a pie.", "en": "Under the clue you can see how far there is to go and whether you’re getting closer. “A hint” tells you which direction it is in; “I give up” tells you what the place is and how to walk there.", "fr": "Sous l’indice, vous voyez la distance restante et si vous vous rapprochez. « Un coup de pouce » vous dit dans quelle direction il se trouve ; « J’abandonne », de quel lieu il s’agit et comment y aller à pied.", "de": "Unter dem Hinweis sehen Sie, wie weit es noch ist und ob Sie näher kommen. „Ein Tipp“ verrät die Richtung; „Ich gebe auf“ nennt den Ort und den Fußweg dorthin.", "it": "Sotto l’indizio vede quanto manca e se si sta avvicinando. «Un aiuto» le dice in che direzione si trova; «Mi arrendo», di che luogo si tratta e come arrivarci a piedi.", "nl": "Onder de aanwijzing ziet u hoe ver het nog is en of u dichterbij komt. ‘Een hint’ vertelt in welke richting het ligt; ‘Ik geef het op’ zegt welke plek het is en hoe u er te voet komt.", "zh": "线索下方会显示还有多远，以及您是否在靠近。「提示」会告诉您它在哪个方向；「我放弃」会告诉您答案和步行路线。", "zht": "線索下方會顯示還有多遠，以及您是否在靠近。「提示」會告訴您它在哪個方向；「我放棄」會告訴您答案和步行路線。", "bg": "Под следата виждате колко ви остава и дали се приближавате. „Подсказка“ ви казва в каква посока е; „Предавам се“ – кое е мястото и как да стигнете пеша.", "pl": "Pod wskazówką widać, ile jeszcze zostało i czy odległość maleje. „Podpowiedź” mówi, w którą stronę iść; „Poddaję się” zdradza miejsce i drogę pieszo.", "ro": "Sub indiciu vedeți cât mai aveți și dacă vă apropiați. „Un ajutor” vă spune în ce direcție se află; „Renunț”, ce loc este și cum ajungeți acolo pe jos."},
    "paseComoTesoro4": {"es": "Si ya está en el sitio y no se marca, toque «Estoy aquí».", "en": "If you’re already there and it hasn’t been ticked off, tap “I’m here”.", "fr": "Si vous êtes sur place et que l’indice n’est pas validé, touchez « J’y suis ».", "de": "Wenn Sie schon dort sind und der Hinweis nicht abgehakt wird, tippen Sie auf „Ich bin da“.", "it": "Se è già sul posto e l’indizio non risulta trovato, tocchi «Sono qui».", "nl": "Bent u er al en wordt de aanwijzing niet afgevinkt, tik dan op ‘Ik ben er’.", "zh": "如果您已到达地点但没有被识别，请点按「我到了」。", "zht": "如果您已抵達地點但沒有被偵測到，請點按「我到了」。", "bg": "Ако вече сте на мястото, а следата не се отбелязва, докоснете „Тук съм“.", "pl": "Jeśli to już właściwe miejsce, a wskazówka nie została zaliczona, wystarczy dotknąć „Jestem na miejscu”.", "ro": "Dacă sunteți deja la locul respectiv și indiciul nu se bifează, atingeți „Sunt aici”."},
    "paseComoTesoro5": {"es": "Lo encontrado se guarda en este móvil; «Empezar de nuevo» lo borra.", "en": "What you find is saved on this phone; “Start again” clears it.", "fr": "Ce que vous trouvez est enregistré sur ce téléphone ; « Recommencer » l’efface.", "de": "Was Sie finden, bleibt auf diesem Handy gespeichert; „Neu beginnen“ löscht es.", "it": "Ciò che trova resta salvato su questo telefono; «Ricomincia» lo cancella.", "nl": "Wat u vindt, blijft op deze telefoon bewaard; ‘Opnieuw beginnen’ wist het.", "zh": "找到的线索会保存在这部手机上；「重新开始」会清除记录。", "zht": "找到的線索會儲存在這支手機上；「重新開始」會清除紀錄。", "bg": "Откритото се пази в този телефон; „Започни отначало“ го изтрива.", "pl": "Znalezione wskazówki zapisują się w tym telefonie; „Zacznij od nowa” je kasuje.", "ro": "Ce găsiți se păstrează pe acest telefon; „Începeți din nou” șterge totul."}
  };

  /* Las rutas, por el id de sus paradas en places[] (orden de marcha). Revisadas el 21 de noviembre
     de 2026: todas existen, con su descripcion en los diez idiomas de las fichas. Las cuatro ultimas,
     el 1 de diciembre de 2026: siguen los pueblos de las rutas de Turismo de Tenerife que les dan nombre
     («The wine route», «The sea meets the mountains in the south», «Tradition meets trend on the
     coast», «Whale haven»), cada ficha revisada dato a dato, y OSRM pone cada parada a menos de 65 m de
     la carretera. Las cuatro primeras van delante y en el mismo orden: las pruebas cuentan con ello.
     m, s, t y c: los metros, los segundos (con la regla de pedirTrazado), los metros de cada tramo y el camino, de OSRM el
     26 de diciembre de 2026 (tools/pase_medidas.py los vuelve a sacar): salen desde el principio y sin conexion. El camino
     (c) es la polilinea simplificada, con cinco decimales; el de detalle se pide al abrir la ruta (pedirTrazado) */
  var RUTAS = [
    { id: 'teide', paradas: ['ciudad-orotava', 'teide-teleforico', 'roques-garcia', 'llano-ucanca', 'mir-narices-teide', 'ciudad-vilaflor'], m: 67450, s: 6017, t: [35352, 3665, 2295, 7789, 18348],
      c: 'qehlDhazcBMm^rP~P~AqeAtfAb|@LiLngAsMwD}~@x_@cs@iDn_@djAzvCxFrEkCk}AbeA|hBp|@pWn`@pf@bBhhAvm@l`DlQcw@tDfVd]ef@zYvWfIcTfsAVjj@dhAbRi@~GrVtZc@f_AtoAwFxRrMhIdIrvA_LxQvd@t|@`|@p`@n{BuIrCvKgB}Kxi@sOh\\|TjEva@rAzfCs_@tpAtJvu@wvCzyBjuCmwB~p@hNfOcLgMu[|Vy\\xQbTrTgMmAm]h\\fFrBo]lSkHsF_Xrg@dLpWyJxPcg@rHdCqKwJ~Y}Wob@eEfOqc@|x@qZiOrLzZ{IcPzPvQvGb]uL' },
    { id: 'anaga', paradas: ['ciudad-laguna', 'mir-la-jardina', 'mirador-punta-homem', 'mirador-pico-ingles', 'mir-bailadero', 'nucleo-taganana', 'roque-bodegas'], m: 33880, s: 3485, t: [8414, 2496, 1954, 11510, 7038, 2467],
      c: 'a`{lDhtqbBpXkKcGL}EyM}P|AkOuLuLc@gJ}HqQrAsSaR_F|AiOpa@kEWs]a\\}JaDoGoT_Xkb@gKaFeFkIkM_E}HwJaDiXvFpF}EmQ`NlPmHmLgDcXmQ`AJxNgCdKt@sKwIsPNcJzD\\qM}EqMah@m@uRnD_L`DaBnB{OcB^KzNaD`BoD~Kh@bQ_Hh@aBmGoH`EkDmAs@sDhFmFu@_NbPq@|GyLm@wNxFQWaIzHeEH_FsG_P`Aqj@aJc[`@sHmEsHj@mTkCaPqFqL_K_@{FmGcFcOlIqBS}SzGaQ[gOwAhLiGtIqHySqRmLmEiJwE{Z~JyRoK|Cl@wJgJ_AnIf@eEDuD{Eg@uCdCoENdIhMkB~@`FrPcCdE{FiFzDiIeDCaFwO{@}QrNoBkCk^hHiJiCdKpLvDdBfBiDnGbFkFwAaChHkPjGiFnGrOqBsCzEr@hCcCl@_@`JkNpFt@zDsA`ArAaAu@{DlFcAoPo@hFo@wOqJoLn@{DoBwHqTRaX}CaH' },
    { id: 'teno', paradas: ['ciudad-santiago-teide', 'mir-cherfe', 'masca', 'mir-cruz-hilda', 'mir-baracan', 'mir-ermita-palmar', 'ciudad-buenavista', 'ciudad-garachico'], m: 37980, s: 3906, t: [1465, 3840, 2148, 2760, 8578, 9236, 9952],
      c: 'yxukDrhseBtA`JyBpB|BrAyKdLqBjJxFaGElBqHdNoGdFdInA}CjEpExEcPyEy@lEaHzE@pDcD`@lE`@sFbBrG`@{DdAUhGbBlE\\qFfAvHiFfGv@`F|@uGr@lKcJzRmJhByDoDaBnGqGvBrAbFaEhBy@|OtNDqMxE}LkFqDAeRrXnCrOsFo@aPnQeDTOnDeE}@mChGaFyCkDzAsCuFoEzDgGsAzMoUpHoDg@uEpE_@dEyLUyVcDb@mBqLcDnA_D`N_CnAgEeBc@iIuHeBsBvJ`A`KsDrBgJqFsBiHaEDsEcEF|JcE~M~BdNqCvEwVWiJgFeFDhCpYiDl@lCxDoD`@jEvGcJbAlJvHvG_CnBhDpEyAfIzAkIN_VtK~UuKjIOgI{AqExAoBiDwG~BmJwHbJcAkEwGnDa@mCyDhDm@mCiYhFMmWsXeF@PuG_IaF_HfFuAsDM~IaEsHoH`ByAqFs@nHeKmEg@nIgNmKrBvNoKaKi@~KeCsGZwKoHvVPlJkDmGaJm@et@dXIbBjI{DxBkYxMac@g@io@xHi[n@om@pDaOZqWcEkXmM_LkJid@yCui@v@cNmKem@wA}UfBsGeEep@vCwPxGlAbAiMsEM}D_KwJuDiDiM' },
    { id: 'norte', paradas: ['ciudad-tacoronte', 'mir-la-garanona', 'mirador-humboldt', 'ciudad-orotava', 'ciudad-puerto-cruz', 'mir-rambla-castro', 'ciudad-san-juan-rambla', 'icod'], m: 48669, s: 5016, t: [2858, 13022, 2896, 7176, 6854, 5961, 9901],
      c: 'ksylD`rdcBsRtGvDzFc@fkA~QlRkKtVhLg@a@kOz_@`V_DyIfw@jEzeAzhCx{AznAbo@pwAh[za@lRd{@j]z_@`SiAj\\n\\tZgGpb@jBda@jW]hTzI~]bW~Ia@`EqMiG_@yJ}FZgIi_@ci@}A|CtHkZ`dByGvQgd@va@tJ|TgI~c@nJhMkKyHmHdC|]zBpObJdBxNpW~]pGjp@pLSbVnTjIk@bRlZiAfg@cKbX|LjTqVfVxMfZfJdr@aF|Qk@tq@jH|r@aOte@vFzc@mGj]hCdg@oKtv@p]xQzLtq@eCb`@xt@jZy@bo@bNjjB{H`SvKv\\~]`[@xZnGjR`JiPfEtHpMeD' },
    { id: 'vino', paradas: ['ciudad-tegueste', 'casa-carta-valle-guerra', 'ciudad-tacoronte', 'casa-del-vino-sauzal', 'ciudad-matanza', 'ciudad-victoria', 'ciudad-santa-ursula'], m: 27934, s: 2873, t: [8364, 5181, 4141, 4061, 2651, 3536],
      c: 'izamDd_vbBjFxBmNrjAeGrIsK?eJvZsD{@zCvQoXsAeFxIhEjm@xm@fh@|H`\\zP~OnB`VlLrGjOn\\rGy\\jB|Obb@tfAly@bc@~Tf@jTbLbb@y@rC~I`f@xDqDxCsRtGkCyQdQs@x_@d]zTbk@mBzm@`Rp[~DeEnPbDfj@x{AvAgHzi@br@|Y~JjbA|a@bTdz@MwLrKiCmH|IjTx]xQlKnL_FqBt\\pJrXsJdMb@rO' },
    { id: 'sur', paradas: ['el-medano', 'ciudad-granadilla', 'ciudad-vilaflor', 'ciudad-san-miguel', 'ciudad-arona', 'ciudad-adeje'], m: 64143, s: 6321, t: [10943, 13954, 12034, 11060, 16152],
      c: '{kdjDdf}cBsNcA}]bTaOpVsZmBsr@zXyOba@egAd_@ySv^MpLw`@jBgJfLec@tFXta@gs@pOys@yFcG}Fue@|DjIkBnVhSqKdPpCda@wf@vCqh@rfAwNa@hHfQyGnIvFvIcItE_@pQ`JtI|@tUgNuMaUtDnK|GcApIoGzEaByIgRf^SaYs\\lh@lAtDkXhFp@lHjFQ}Fv\\iT`CzDrGcY`OaPgC`PfCnNoKzY`CfUiI|b@bK|b@oDlc@i]v]{CuMa[|VkCuCwKdVyVz@dJlNaC`HnItF_MiE{JzO~Do@hIlIGwA}d@|Y]i@oMbKpE{AaM|_@n^tE`T~IeQ_JdQvJ`QgDbRpZjZgB`PzPrG~Ajh@nc@`JxQwLtMbBkb@rUcCpLyJzB{LzRcNhAhCdu@bSl\\bAhNyN~DcHjNz@t_@_Gx\\e[bKoRcBg@qF`Dn@|BtIvFi@n[pZjGdYvTaHLdUvG{ItKzC~NkZCyNnVoHNhJfi@ht@sAzTzK|Z`BnbAzKbHxQ{DqJxv@iPpY}b@rWqlAgBkoBhQs{Avi@mOwQlDsI' },
    { id: 'este', paradas: ['teresitas', 'ciudad-santa-cruz', 'candelaria', 'ciudad-arafo', 'piramides-guimar', 'ciudad-fasnia', 'ciudad-arico'], m: 77929, s: 7126, t: [9612, 21129, 8281, 3011, 17409, 18486],
      c: 'ak_mDjbxaBoEyOnMta@xs@pk@x@`v@rsArmE|`Axz@dw@lHgM[`SeF~_@`Qzd@bcCl_CvsAhYpmBl|@d^~dAtfAd[~r@kBjs@t\\xg@pfAjh@l^nvAjvCnbApd@DpDkPfUxMaIbFvIft@je@cClXda@w@nXh_@bYoP|BqUnw@vOjt@}QdHpA~S|`Bkn@d]rBiDtObMmMp{@lCbO|Wxp@rIjZc`AqCu[h]qFDrUzq@rGbeAjkAfH``@zN{Jnc@hs@zj@dF|Wvk@fUyLpw@vXxj@xKzKp]zLaHRbO~WgBtXjZleANXdVxn@pW_Ofr@hWbKxMfh@tMyE~Op[jQkKpP~V`@sMjQwArHdPwMnTtb@|L`KnW`SmHwKno@xJ|Rf]cE' },
    { id: 'oeste', paradas: ['ciudad-santiago-teide', 'mir-archipenque', 'nucleo-los-gigantes', 'arena', 'alcala', 'san-juan'], m: 23841, s: 2517, t: [12980, 1509, 2597, 3953, 2802],
      c: 'yxukDrhseBjv@aKjNsSdNxDjTqGsKn[nYuHgGdd@xWa]vHaAsDpj@fWwTdCtJ`L_BtG`MpS}@vBfGxDqHOhVpHrHrCqFbKrEdC_KpHbOfCsFrIpInJ_CpFdK`PaOrMtTdLkKrAjU`OhYkBnMbIa@kc@vIbIxEaPzC~HfEfMuP`MjAw@pNbJrEfr@aLhMc@h]}^nf@c@ng@aYzd@}DtToRcBpI|AmIzt@mf@fz@{\\xBrH' }
  ];
  /* La busqueda del tesoro de Garachico. Cada sitio, con su posicion y de donde sale (consultado el
     21 de noviembre de 2026); las pistas y lo que se cuenta al encontrarlo (paseTesoroPista_* y
     paseTesoroDato_*) dicen solo lo que dicen estas fuentes:
       convento: OpenStreetMap (la ficha de Wikivoyage, «Plaza Libertad, s/n»). «San Francisco
                 monastery dating from 1526, which stands opposite the central Plaza de la Libertad»
                 (Turismo de Tenerife, https://www.webtenerife.co.uk/tenerife/the-island/municipalities/garachico/);
                 la Casa de la Cultura, el Archivo y la Biblioteca municipal (Diario de Avisos, 2020,
                 https://diariodeavisos.elespanol.com/2020/01/hallan-una-cripta-secreta-en-un-antiguo-convento-de-garachico/)
                 y, en el mismo articulo, que «el convento y la iglesia franciscana fueron fundados por el
                 genovés Cristóbal de Ponte en 1524»: por eso la pista dice «un convento franciscano» y no
                 quien lo levanto. La posicion cae en la parcela del Catastro 7297128CS2379N (GL San Francisco
                 4, edificio publico), comprobado el 22 de noviembre de 2026 en ovc.catastro.meh.es
       castillo: OpenStreetMap (Wikivoyage); la ficha de la app dice lo mismo a 6 m. «In 1575, King
                 Philip II decided to build this castle to defend the coast» (Turismo de Tenerife,
                 https://www.webtenerife.co.uk/tenerife/the-island/municipalities/garachico/places-interest/castillo-fortaleza-san-miguel)
                 y «built to protect the coast from pirate attacks» (la pagina del municipio, arriba). La
                 posicion cae en la parcela del Catastro 6997201CS2369N (AV Tomé Cano 1, uso historico-
                 artistico), comprobado el 22 de noviembre de 2026
       muelle:   las coordenadas de Turismo de Tenerife (28° 22' 15.09'' N 16° 46' 4.87'' W); «Shingle
                 and sand», «right in the middle of the fishing port and much of the dock is used for
                 swimming», «a lifeguard and a watch post, dressing rooms and showers»
                 (https://www.webtenerife.co.uk/what-see/beaches/playa-muelle/). El socorrista no se dice:
                 el servicio va por temporadas y la ficha de la app no lo da (lifeguard: null); lo dice, con
                 sus fechas, la tabla SOCORRISTAS de index.html
     El centro, la Plaza de la Libertad (OpenStreetMap, Wikivoyage). Entre un sitio y el siguiente
     hay mas de 200 m: con RADIO_TESORO y el margen del GPS no se confunden */
  var TESORO = {
    id: 'garachico',
    centro: { lat: 28.37317, lng: -16.764644 },
    paradas: [
      { id: 'convento', nombre: 'Convento de San Francisco', lat: 28.37303, lng: -16.76382 },
      { id: 'castillo', nombre: 'Castillo de San Miguel', lat: 28.37315, lng: -16.766043 },
      { id: 'muelle', nombre: 'Playa del Muelle', lat: 28.370858, lng: -16.768019 }
    ]
  };
  /* La costa de Tenerife para el mapa pequeño de las rutas: la linea de 128 del canal «costa» de
     mapa/tenerife-relieve.png (la capa «earth» de OpenStreetMap), simplificada a unos 170 m
     (tools/pase_contorno.py la vuelve a sacar; tools/probar_pase.js comprueba que es la misma) */
  var CONTORNO = [[-16.6785,27.9982],[-16.6938,27.9998],[-16.7052,28.0072],[-16.7077,28.0132],[-16.7046,28.0267],[-16.71,28.0353],[-16.7089,28.0402],[-16.7115,28.0429],[-16.7112,28.0467],[-16.7183,28.0499],[-16.7183,28.0465],[-16.7244,28.0521],[-16.7299,28.0512],[-16.7371,28.0548],[-16.7367,28.0596],[-16.7328,28.064],[-16.7344,28.0667],[-16.7329,28.0726],[-16.7369,28.0769],[-16.7379,28.0866],[-16.7495,28.0932],[-16.7526,28.0984],[-16.7566,28.0985],[-16.7556,28.1007],[-16.7595,28.1018],[-16.7584,28.105],[-16.7616,28.105],[-16.7612,28.1084],[-16.7636,28.1103],[-16.7689,28.1099],[-16.7684,28.1136],[-16.7728,28.1129],[-16.7746,28.1181],[-16.7793,28.1201],[-16.7889,28.1374],[-16.7935,28.1401],[-16.7975,28.1466],[-16.7987,28.1525],[-16.8042,28.1579],[-16.8063,28.1682],[-16.8046,28.1703],[-16.8071,28.1741],[-16.8126,28.1796],[-16.8193,28.1804],[-16.8235,28.1908],[-16.8276,28.1935],[-16.8282,28.1994],[-16.8335,28.2021],[-16.8374,28.2075],[-16.8365,28.2172],[-16.8399,28.2216],[-16.8389,28.2254],[-16.8435,28.227],[-16.8413,28.2297],[-16.842,28.2334],[-16.8463,28.2394],[-16.8432,28.241],[-16.8432,28.2461],[-16.8385,28.2523],[-16.841,28.2642],[-16.8506,28.2685],[-16.8504,28.2728],[-16.8593,28.2749],[-16.8633,28.283],[-16.8617,28.2879],[-16.866,28.29],[-16.8707,28.2993],[-16.8801,28.303],[-16.8807,28.3127],[-16.8944,28.3229],[-16.8975,28.3283],[-16.8964,28.3317],[-16.9081,28.3396],[-16.9105,28.3384],[-16.9185,28.3426],[-16.9252,28.3418],[-16.9213,28.3428],[-16.924,28.3499],[-16.9228,28.3556],[-16.9173,28.361],[-16.905,28.3649],[-16.8958,28.3625],[-16.8866,28.365],[-16.8854,28.3688],[-16.8817,28.3674],[-16.8713,28.3712],[-16.8701,28.3754],[-16.8609,28.3759],[-16.8599,28.3795],[-16.8557,28.3806],[-16.8487,28.388],[-16.8426,28.387],[-16.8413,28.3904],[-16.8328,28.393],[-16.8263,28.3924],[-16.8248,28.3872],[-16.823,28.3878],[-16.8089,28.3764],[-16.8046,28.379],[-16.8022,28.3768],[-16.7948,28.377],[-16.7918,28.3734],[-16.7875,28.3755],[-16.7807,28.3736],[-16.774,28.3745],[-16.7697,28.3735],[-16.7691,28.3712],[-16.7648,28.3755],[-16.7544,28.3749],[-16.7527,28.3741],[-16.7554,28.3741],[-16.7547,28.3725],[-16.7508,28.3709],[-16.741,28.3799],[-16.7361,28.3799],[-16.7336,28.3825],[-16.7306,28.3771],[-16.7244,28.3773],[-16.7255,28.38],[-16.7225,28.3811],[-16.7242,28.3832],[-16.7201,28.3843],[-16.7195,28.3876],[-16.7091,28.3833],[-16.7012,28.3838],[-16.6947,28.3876],[-16.6942,28.3956],[-16.6926,28.3931],[-16.681,28.3906],[-16.6759,28.394],[-16.6774,28.3967],[-16.6767,28.3986],[-16.674,28.3983],[-16.6748,28.4012],[-16.662,28.3989],[-16.6583,28.4014],[-16.6534,28.3961],[-16.6473,28.3962],[-16.6442,28.3986],[-16.6369,28.3942],[-16.6277,28.3963],[-16.6038,28.3941],[-16.5977,28.4002],[-16.5879,28.3982],[-16.5781,28.4051],[-16.5726,28.4044],[-16.5664,28.4123],[-16.5628,28.4112],[-16.5549,28.4187],[-16.5463,28.4176],[-16.5432,28.4211],[-16.5402,28.417],[-16.5334,28.4168],[-16.5126,28.4197],[-16.5031,28.4252],[-16.4971,28.4382],[-16.4937,28.4404],[-16.4875,28.4375],[-16.4771,28.441],[-16.4703,28.4484],[-16.4744,28.4532],[-16.4735,28.4548],[-16.4674,28.4554],[-16.4661,28.4598],[-16.46,28.4579],[-16.4558,28.4602],[-16.4567,28.4683],[-16.4496,28.4731],[-16.4514,28.4775],[-16.4453,28.4743],[-16.4442,28.4801],[-16.4386,28.4817],[-16.4289,28.4893],[-16.4246,28.5006],[-16.426,28.5022],[-16.4199,28.5124],[-16.4214,28.5173],[-16.411,28.5269],[-16.3984,28.5339],[-16.3976,28.5384],[-16.3859,28.5462],[-16.3774,28.5481],[-16.3731,28.5464],[-16.3682,28.5475],[-16.3657,28.5452],[-16.3639,28.5478],[-16.3547,28.5497],[-16.3541,28.553],[-16.3498,28.553],[-16.3443,28.5567],[-16.3342,28.5576],[-16.3319,28.5657],[-16.3342,28.571],[-16.3296,28.577],[-16.3192,28.579],[-16.3155,28.5712],[-16.3106,28.5716],[-16.3076,28.5744],[-16.2972,28.5692],[-16.2935,28.5717],[-16.2883,28.571],[-16.2855,28.5765],[-16.2782,28.5715],[-16.2751,28.572],[-16.2727,28.5781],[-16.2568,28.5694],[-16.2439,28.5718],[-16.2335,28.5669],[-16.2237,28.5655],[-16.2066,28.5687],[-16.2011,28.5728],[-16.1931,28.5724],[-16.1803,28.5808],[-16.1747,28.5818],[-16.1723,28.5857],[-16.168,28.5842],[-16.1582,28.589],[-16.1325,28.5813],[-16.1351,28.5775],[-16.134,28.5743],[-16.1264,28.5711],[-16.1256,28.5624],[-16.1202,28.5592],[-16.1195,28.556],[-16.1205,28.5517],[-16.1273,28.5463],[-16.1293,28.5366],[-16.1256,28.5323],[-16.1325,28.5349],[-16.1388,28.5312],[-16.1386,28.5269],[-16.1429,28.5249],[-16.1435,28.5214],[-16.1564,28.5228],[-16.1729,28.5154],[-16.1772,28.5101],[-16.1867,28.5081],[-16.1931,28.5022],[-16.1956,28.4965],[-16.2047,28.4961],[-16.2029,28.4989],[-16.2161,28.492],[-16.2194,28.4877],[-16.22,28.4894],[-16.2268,28.4889],[-16.2298,28.4857],[-16.236,28.4861],[-16.2451,28.4737],[-16.2462,28.4699],[-16.2427,28.4697],[-16.2426,28.4678],[-16.2445,28.4678],[-16.2492,28.4548],[-16.2523,28.4548],[-16.2537,28.4505],[-16.2604,28.4518],[-16.2666,28.4494],[-16.2805,28.4339],[-16.2917,28.4264],[-16.2939,28.4209],[-16.3006,28.4145],[-16.3177,28.4042],[-16.3198,28.4003],[-16.3284,28.4022],[-16.3338,28.4005],[-16.3469,28.387],[-16.3603,28.3795],[-16.3611,28.3687],[-16.3694,28.3536],[-16.3593,28.3197],[-16.3617,28.3046],[-16.3696,28.2997],[-16.3835,28.2848],[-16.383,28.2771],[-16.3874,28.2647],[-16.4023,28.2442],[-16.4018,28.241],[-16.4067,28.2356],[-16.4096,28.2237],[-16.4246,28.2043],[-16.421,28.1984],[-16.422,28.1936],[-16.4272,28.1887],[-16.4259,28.1811],[-16.43,28.1735],[-16.4251,28.1682],[-16.4264,28.1644],[-16.4314,28.1644],[-16.4343,28.1568],[-16.4323,28.153],[-16.4294,28.1536],[-16.4257,28.1497],[-16.4334,28.1412],[-16.4392,28.1427],[-16.4422,28.1349],[-16.4486,28.1347],[-16.4489,28.1293],[-16.4631,28.1201],[-16.4621,28.1142],[-16.4642,28.1115],[-16.4721,28.1082],[-16.4728,28.1042],[-16.49,28.09],[-16.4892,28.085],[-16.4913,28.0818],[-16.4876,28.0785],[-16.4906,28.0769],[-16.4949,28.0787],[-16.4973,28.075],[-16.4992,28.0775],[-16.5041,28.0757],[-16.5068,28.0677],[-16.5145,28.0629],[-16.5157,28.0595],[-16.5206,28.0592],[-16.5227,28.0526],[-16.5255,28.0501],[-16.5316,28.0496],[-16.5341,28.0427],[-16.5371,28.044],[-16.541,28.0423],[-16.5429,28.0369],[-16.5399,28.0321],[-16.5463,28.025],[-16.5567,28.0313],[-16.5665,28.029],[-16.5745,28.031],[-16.5922,28.0275],[-16.5953,28.0291],[-16.61,28.0227],[-16.6106,28.0206],[-16.6112,28.0219],[-16.6191,28.0186],[-16.6253,28.0187],[-16.6315,28.0126],[-16.6319,28.0094],[-16.6381,28.0093],[-16.6387,28.0061],[-16.6436,28.0037],[-16.6498,28.0076],[-16.6565,28.0054],[-16.6595,28.0085],[-16.6644,28.0085],[-16.6668,28.0034],[-16.6718,28.0046],[-16.6785,27.9982]];

  /* ── TEXTOS Y NUMEROS ───────────────────────────────────────────── */
  function lang() { return (typeof currentLang !== 'undefined' && currentLang) ? currentLang : 'es'; }
  function t(k, vars) {
    var e = PASE_UI[k], s;
    if (e) s = e[lang()] || e.en || e.es || '';
    else s = (typeof tx === 'function') ? tx(k, vars) : '';
    if (e && vars) for (var v in vars) if (Object.prototype.hasOwnProperty.call(vars, v)) s = s.split('{' + v + '}').join(String(vars[v]));
    return s;
  }
  function loc() { return PASE_LOCALE[lang()] || 'es-ES'; }
  function num(n, dec) {
    dec = dec || 0;
    var s;
    try { s = Number(n).toLocaleString(loc(), { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: true }); }
    catch (e) { return String(Math.round(n)); }
    if (Math.abs(n) >= 1000 && Math.abs(n) < 10000 && /^-?\d{4}(\D|$)/.test(s)) {
      var sep = '.';
      try { sep = (1234567).toLocaleString(loc(), { useGrouping: true }).replace(/\d/g, '').charAt(0) || '.'; } catch (e2) {}
      s = s.replace(/^(-?\d)(\d{3})/, '$1' + sep + '$2');
    }
    return s;
  }
  function distTxt(m) {
    if (m < 1000) return t('paseM', { n: num(Math.max(10, Math.round(m / 10) * 10)) });
    return t('paseKm', { n: num(m / 1000, m < 10000 ? 1 : 0) });
  }
  function durTxt(s) {
    var min = Math.max(1, Math.round(s / 60));
    return min < 60 ? t('paseDurMin', { m: min }) : t('paseDur', { h: Math.floor(min / 60), m: min % 60 });
  }
  var RAD = Math.PI / 180;
  function distGC(a, b) {
    var dLat = (b.lat - a.lat) * RAD, dLng = (b.lng - a.lng) * RAD;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * 6371008.8 * Math.asin(Math.min(1, Math.sqrt(x)));
  }
  function rumbo(a, b) {
    var p1 = a.lat * RAD, p2 = b.lat * RAD, dl = (b.lng - a.lng) * RAD;
    var g = Math.atan2(Math.sin(dl) * Math.cos(p2), Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl)) / RAD;
    return ((g % 360) + 360) % 360;
  }
  function haciaTxt(az) { return t('paseHacia_' + ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'][Math.round(az / 45) % 8]); }
  function hoy() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }

  /* ── LOS LUGARES DE LA APP ──────────────────────────────────────── */
  function lugares() { try { return (typeof places !== 'undefined' && Array.isArray(places)) ? places : []; } catch (e) { return []; } }
  function lugar(id) { var P = lugares(); for (var i = 0; i < P.length; i++) if (P[i] && P[i].id === id) return P[i]; return null; }
  function nombre(p) {
    var n = '';
    try { n = (typeof nombreLugar === 'function') ? nombreLugar(p) : p.name; } catch (e) { n = p && p.name; }
    return String(n || '').replace(/\s*\([^)]*\)\s*$/, '');
  }
  function paradasDe(r) {
    var P = [];
    for (var i = 0; i < r.paradas.length; i++) {
      var p = lugar(r.paradas[i]);
      if (p && isFinite(p.lat) && isFinite(p.lng)) P.push(p);
    }
    return P;
  }
  /* los km y el tiempo de una ruta: los de su dibujo, si ya esta; si no, los que van con ella */
  function medidas(r, P, tr) {
    if (tr) return tr;
    return r.t && r.t.length === P.length - 1 && P.length === r.paradas.length ? { m: r.m, s: r.s, tramos: r.t } : null;
  }
  /* el camino por carretera: el de detalle, si ya se pidio (leerTrazado); si no, el que va con la ruta. Antes, sin conexion
     salian lineas rectas de parada a parada */
  function trazadoDe(r, P) { return leerTrazado(r, P) || (r.c && P.length === r.paradas.length ? { v: 1, c: r.puntos || (r.puntos = descifrar(r.c)), m: r.m, s: r.s, tramos: r.t, puesto: true } : null); }
  /* LO QUE FALTA HASTA LA PROXIMA PARADA (nota 163). Salia en linea recta («a 18 km») justo despues de que la voz dijera los
     km de la carretera («a 35 km»). Ahora se mide por el camino de la ruta: donde se esta en el (entre la ultima parada
     contada y la proxima, para no confundir la ida con la vuelta en las carreteras que se hacen dos veces) y cuanto queda. A mas
     de 600 m del camino no se sabe por donde se viene, y sale la distancia en linea recta. {d, recta} */
  function loQueFalta(M) {
    var p = M.pos && M.i >= 0 ? M.P[M.i] : null, tr = M.tr;
    if (!p) return null;
    var recto = { d: distGC(M.pos, p), recta: true };
    if (!tr || !tr.c || tr.c.length < 2 || !tr.tramos || M.pos.acc > 1000) return recto;
    var C = tr.c, R = tr.regla || (tr.regla = regla(C, M.P)), ky = 111195, kx = ky * Math.cos(28.3 * Math.PI / 180), a = 0, b = R.s[C.length - 1];
    if (M.ult >= 0) { a = Math.min(R.k[M.ult], R.k[M.i]); b = Math.max(R.k[M.ult], R.k[M.i]); }
    var x = M.pos.lng * kx, y = M.pos.lat * ky, mejor = Infinity, en = 0;
    for (var i = 1; i < C.length; i++) {
      if (R.s[i] < a - 1 || R.s[i - 1] > b + 1) continue;
      var ax = C[i - 1][1] * kx, ay = C[i - 1][0] * ky, dx = C[i][1] * kx - ax, dy = C[i][0] * ky - ay, L = dx * dx + dy * dy;
      var f = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)) : 0, d = Math.hypot(x - ax - f * dx, y - ay - f * dy);
      if (d < mejor) { mejor = d; en = R.s[i - 1] + f * (R.s[i] - R.s[i - 1]); }
    }
    if (mejor > 600) return recto;
    /* el camino simplificado corta las curvas: cada tramo se corrige con lo que mide de verdad (tr.tramos) */
    var deVerdad = function (q) { var m = 0, j, l; for (j = 1; j < R.k.length; j++) { l = R.k[j] - R.k[j - 1]; if (q <= R.k[j] || j === R.k.length - 1) return m + (l > 0 ? (q - R.k[j - 1]) / l : 0) * tr.tramos[j - 1]; m += tr.tramos[j - 1]; } return m; };
    return { d: Math.max(recto.d, Math.abs(deVerdad(R.k[M.i]) - deVerdad(en))), recta: false };
  }
  /* los metros desde el principio hasta cada punto del camino, y hasta cada parada (en su orden: cada una, despues de la de antes) */
  function regla(C, P) {
    var ky = 111195, kx = ky * Math.cos(28.3 * Math.PI / 180), s = [0], i;
    for (i = 1; i < C.length; i++) s.push(s[i - 1] + Math.hypot((C[i][1] - C[i - 1][1]) * kx, (C[i][0] - C[i - 1][0]) * ky));
    var desde = 0, k = P.map(function (p, n) {
      if (n === P.length - 1) return s[s.length - 1];
      var mejor = Infinity, q = desde;
      for (var j = desde; j < C.length; j++) {
        var d = Math.hypot((p.lng - C[j][1]) * kx, (p.lat - C[j][0]) * ky);
        /* la primera vez que pasa cerca, y no la mas cercana de todas: si vuelve por el mismo sitio, la buena es la de la ida */
        if (d < mejor - 1) { mejor = d; q = j; } else if (mejor < 300 && s[j] - s[q] > 1500) break;
      }
      desde = q; return s[q];
    });
    return { s: s, k: k };
  }
  /* una polilinea codificada (el formato de Google, el que da OSRM) en [[lat, lng], …] */
  function descifrar(s) {
    var o = [], i = 0, a = 0, b = 0;
    function n() { var r = 0, k = 0, c; do { c = s.charCodeAt(i++) - 63; r |= (c & 31) << k; k += 5; } while (c >= 32); return r & 1 ? ~(r >> 1) : r >> 1; }
    while (i < s.length) { a += n(); b += n(); o.push([a / 1e5, b / 1e5]); }
    return o;
  }
  /* para leer en voz alta: sin emojis ni simbolos */
  function limpiar(s) {
    return String(s || '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]/gu, '').replace(/\s+/g, ' ').trim();
  }
  /* la descripcion de la ficha en el idioma de la app, o en el que la tenga (como localized():
     el chino tradicional cae al simplificado, y lo que no esta, al ingles y luego al castellano),
     con el idioma en que esta, para leerla con la voz de ese idioma */
  function textoLugar(p) {
    var d = p && p.desc;
    if (!d) return null;
    if (typeof d === 'string') return { txt: limpiar(d), lg: 'es' };
    var l = lang(), orden = [l];
    if (l === 'zht') orden.push('zh');
    orden.push('en', 'es');
    for (var i = 0; i < orden.length; i++) if (d[orden[i]]) return { txt: limpiar(d[orden[i]]), lg: orden[i] };
    return null;
  }
  /* el aviso de la ficha (vertigo, carretera…), con el texto de la app (TG_AVISO_TXT, en index.html) */
  function avisoTxt(p) {
    try { return (p && p.warn && typeof window.TG_AVISO_TXT === 'function') ? (window.TG_AVISO_TXT(p.warn) || '') : ''; } catch (e) { return ''; }
  }

  /* ── LA VOZ (TG_VOZ, voces del propio movil) ────────────────────── */
  var VOZ = { ses: 0, activo: false, alAcabar: null, vigia: null, cola: null, k: 0, pausa: null };
  /* OTRA pantalla: la de los tres modos (modulos/modos-viaje.js). Se le dice que ha cambiado algo ('marcha', 'voz' o
     'tesoro') y ella lo pinta; el panel de aqui solo pinta si esta abierto */
  var OTRA = null;
  function avisar(q) { if (OTRA) { try { OTRA(q); } catch (e) {} } }
  /* la explicacion, en frases: parada en medio, sigue por la frase en que iba, y se sabe cuanto lleva. Un punto solo acaba
     frase si detras hay un espacio y una mayuscula (o un signo que abre), y no si va tras una o dos cifras: ni «3.718 m» ni
     «16. Jahrhundert» se parten */
  function frases(partes) {
    var o = [];
    partes.forEach(function (p, n) {
      var a = String(p.txt).replace(/(\d*)([.!?…]["”»’)]*)\s+(?=[\p{Lu}¿¡«“„"(])|([。！？]["”」』）]*)/gu, function (m, d, f, z) { return z ? z + '\n' : d && d.length < 3 && f.charAt(0) === '.' ? m : d + f + '\n'; }).split('\n'), x = '';
      a.forEach(function (f, i) { x += (x && f ? ' ' : '') + f.trim(); if (x.length < 18 && i < a.length - 1 && !/[。！？]$/.test(x)) return; if (x) o.push({ txt: x, lg: p.lg, de: n }); x = ''; });
      if (x) o.push({ txt: x, lg: p.lg, de: n });
    });
    return o;
  }
  function hayVozPara(lg) {
    var V = window.TG_VOZ;
    if (!V || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') return false;
    try { return !V.hayVoces() || !!V.vozLocal(lg); } catch (e) { return false; }
  }
  /* partes: [{txt, lg}], una detras de otra, cada una con la voz de su idioma; la que no tiene voz
     se salta. Un vigia por si el motor no avisa del final (algunos Android), como cielo.js */
  function decir(partes, alAcabar, desde) {
    callar();
    var V = window.TG_VOZ, synth = window.speechSynthesis;
    var cola = (partes || []).filter(function (p) { return p && p.txt && hayVozPara(p.lg); });
    if (OTRA && desde === undefined) cola = frases(cola);
    if (!V || !synth || !cola.length) { if (alAcabar) alAcabar(false); return false; }
    var ses = ++VOZ.ses;
    VOZ.activo = true; VOZ.alAcabar = alAcabar || null; VOZ.cola = cola; VOZ.pausa = null;
    function una(i) {
      if (ses !== VOZ.ses) return;
      if (i >= cola.length) {
        VOZ.activo = false; clearTimeout(VOZ.vigia); VOZ.cola = null;
        var f = VOZ.alAcabar; VOZ.alAcabar = null; if (f) f(true);
        avisar('voz');
        return;
      }
      VOZ.k = i; avisar('voz');
      var p = cola[i], u = new SpeechSynthesisUtterance(p.txt), hecho = false;
      try { u.lang = V.locale(p.lg); var v = V.vozLocal(p.lg); if (v) u.voice = v; } catch (e) {}
      u.rate = 0.95;
      function sig() { if (hecho) return; hecho = true; clearTimeout(VOZ.vigia); una(i + 1); }
      u.onend = sig; u.onerror = sig;
      clearTimeout(VOZ.vigia);
      VOZ.vigia = setTimeout(sig, 4000 + p.txt.length * 110);
      try { synth.speak(u); } catch (e) { sig(); }
    }
    una(desde || 0);
    return true;
  }
  /* parar en medio y seguir por la misma frase (la voz del movil no deja seguir a mitad de una) */
  function pausarVoz() {
    if (!VOZ.activo || !VOZ.cola) return false;
    var q = { cola: VOZ.cola, k: VOZ.k, fin: VOZ.alAcabar }; VOZ.alAcabar = null;
    callar(); VOZ.pausa = q; avisar('voz'); return true;
  }
  function seguirVoz() { var q = VOZ.pausa; if (!q) return false; VOZ.pausa = null; return decir(q.cola, q.fin, q.k); }
  function callar() {
    var hablaba = VOZ.activo || !!VOZ.pausa;
    VOZ.ses++; VOZ.activo = false; clearTimeout(VOZ.vigia); VOZ.cola = null; VOZ.pausa = null;
    var f = VOZ.alAcabar; VOZ.alAcabar = null;
    try { if (window.TG_VOZ && window.TG_VOZ.parar) window.TG_VOZ.parar(); else if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    if (f) { try { f(false); } catch (e) {} }
    if (hablaba) avisar('voz');
  }

  /* ── LO QUE SE GUARDA EN EL DISPOSITIVO ─────────────────────────── */
  /* la busqueda: solo que pistas estan encontradas ({v:1, id, hechas: [ids]}) */
  function leerTesoro() {
    try {
      var o = JSON.parse(localStorage.getItem(TESORO_CLAVE) || 'null');
      if (!o || o.v !== 1 || o.id !== TESORO.id || !Array.isArray(o.hechas)) return [];
      var ids = TESORO.paradas.map(function (x) { return x.id; });
      return o.hechas.filter(function (h, i, a) { return ids.indexOf(h) >= 0 && a.indexOf(h) === i; });
    } catch (e) { return []; }
  }
  function guardarTesoro(hechas) { try { localStorage.setItem(TESORO_CLAVE, JSON.stringify({ v: 1, id: TESORO.id, hechas: hechas })); } catch (e) {} }
  function borrarTesoro() { try { localStorage.removeItem(TESORO_CLAVE); } catch (e) {} }
  /* la ruta a medias: {v:1, id, p: sus paradas, est, i, dir, seguro, ult, voz, nat, viva, f}. Solo cuando ya se ha contado o
     saltado alguna; se pone a cada paso, y «f» (cuando se vio en marcha por ultima vez), cada minuto. viva: se
     estaba haciendo (si la pagina se cierra sola, se queda en true). Nunca la posicion */
  function guardarMarcha(viva) {
    var M = S.marcha;
    if (!M || M.dejada) return;
    if (M.fin) { olvidarMarcha(); return; }
    if (!M.est.some(function (x) { return x; })) return;
    M.f = Date.now();
    try { localStorage.setItem(MARCHA_CLAVE, JSON.stringify({ v: 1, id: M.r.id, p: M.r.paradas.join(','), est: M.est.map(function (x) { return x || ''; }), i: M.i, dir: M.dir, seguro: M.seguro, ult: M.ult, voz: M.voz !== false, nat: M.nat || null, viva: viva !== false, f: M.f })); } catch (e) {}
  }
  function olvidarMarcha() { try { localStorage.removeItem(MARCHA_CLAVE); } catch (e) {} }
  function leerMarcha() {
    try {
      var o = JSON.parse(localStorage.getItem(MARCHA_CLAVE) || 'null'), r = o && o.v === 1 ? rutaPorId(o.id) : null, P = r ? paradasDe(r) : [], n = P.length;
      var indice = function (x) { return Number.isInteger(x) && x >= -1 && x < n; };
      var bien = r && o.p === r.paradas.join(',') && Array.isArray(o.est) && o.est.length === n && o.est.every(function (x) { return x === '' || x === 'hecha' || x === 'saltada'; }) &&
        o.est.indexOf('') >= 0 && o.est.some(function (x) { return x; }) && indice(o.i) && indice(o.ult) && [-1, 0, 1].indexOf(o.dir) >= 0 && o.f > 0 && Date.now() - o.f < MARCHA_VALE && o.f - Date.now() < 864e5;
      if (!bien) { if (o) olvidarMarcha(); return null; }
      var nat = Array.isArray(o.nat) && o.nat.length > 1 && o.nat.every(function (x, k, a) { return indice(x) && x >= 0 && (!k || x > a[k - 1]); }) ? o.nat : null;
      return { r: r, P: P, est: o.est.map(function (x) { return x || null; }), i: o.i, dir: o.dir, seguro: !!o.seguro, ult: o.ult, voz: o.voz !== false, nat: nat, viva: o.viva === true, f: o.f, van: o.est.filter(function (x) { return x === 'hecha'; }).length };
    } catch (e) { return null; }
  }
  /* el dibujo de la carretera de cada ruta (de OSRM): {v:1, c: [[lat, lng]…], m, s, tramos: [m…], f} */
  function claveTrazado(r) { return TRAZADO_CLAVE + r.id; }
  function leerTrazado(r, P) {
    try {
      var o = JSON.parse(localStorage.getItem(claveTrazado(r)) || 'null');
      if (!o || o.v !== 1 || o.p !== r.paradas.join(',') || !Array.isArray(o.c) || o.c.length < 2) return null;
      if (!Array.isArray(o.tramos) || o.tramos.length !== P.length - 1) return null;
      for (var i = 0; i < o.c.length; i++) if (!Array.isArray(o.c[i]) || !isFinite(o.c[i][0]) || !isFinite(o.c[i][1])) return null;
      return o;
    } catch (e) { return null; }
  }
  /* OSRM con solo las paradas (nunca la posicion de nadie). Los tiempos de OSRM son de carretera
     libre: como calculateRoute() de la app, cada tramo no baja de 35 km/h si es corto (menos de
     15 km), de 42 hasta 40 km y de 60 por encima, que en las carreteras de montaña de la isla es
     lo que se tarda de verdad */
  var pidiendo = {};
  /* los dibujos viejos, fuera: ocupaban sitio y tenian el rodeo */
  try { RUTAS.forEach(function (r) { localStorage.removeItem('tenerife.pase.trazado.v1.' + r.id); }); } catch (e) {}
  function pedirTrazado(r, P, fin) {
    if (pidiendo[r.id]) return;
    if (!window.fetch || P.length < 2) { fin(null); return; }
    pidiendo[r.id] = true;
    var url = OSRM + P.map(function (p) { return (+p.lng).toFixed(5) + ',' + (+p.lat).toFixed(5); }).join(';') + '?overview=full&geometries=geojson&steps=false&continue_straight=false';
    var ctl = (typeof AbortController === 'function') ? new AbortController() : null;
    var reloj = setTimeout(function () { if (ctl) ctl.abort(); }, 10000);
    fetch(url, ctl ? { signal: ctl.signal } : {}).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    }).then(function (j) {
      clearTimeout(reloj); pidiendo[r.id] = false;
      var ruta = j && j.code === 'Ok' && j.routes && j.routes[0];
      var co = ruta && ruta.geometry && ruta.geometry.coordinates;
      if (!co || co.length < 2 || !ruta.legs || ruta.legs.length !== P.length - 1) { fin(null); return; }
      var c = [], ant = null;
      for (var i = 0; i < co.length; i++) {
        var q = { lat: +co[i][1], lng: +co[i][0] };
        if (!isFinite(q.lat) || !isFinite(q.lng)) continue;
        if (!ant || i === co.length - 1 || distGC(ant, q) >= 40) { c.push([Math.round(q.lat * 1e5) / 1e5, Math.round(q.lng * 1e5) / 1e5]); ant = q; }
      }
      var s = 0, tramos = [];
      ruta.legs.forEach(function (l) {
        var d = +l.distance || 0, km = d / 1000, tope = km < 15 ? 35 : (km < 40 ? 42 : 60);
        s += Math.max(+l.duration || 0, km / tope * 3600);
        tramos.push(Math.round(d));
      });
      var o = { v: 1, p: r.paradas.join(','), c: c, m: Math.round(+ruta.distance || 0), s: Math.round(s), tramos: tramos, f: hoy() };
      try { localStorage.setItem(claveTrazado(r), JSON.stringify(o)); } catch (e) {}
      fin(o);
    }).catch(function () { clearTimeout(reloj); pidiendo[r.id] = false; fin(null); });
  }

  /* ── EL MAPA PEQUEÑO ────────────────────────────────────────────── */
  /* opc: {trazado, hechas: estado de cada parada, i: la siguiente, pos} */
  function pintarMapa(cv, P, opc) {
    if (!cv || !P.length) return;
    opc = opc || {};
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = Math.round((cv.clientWidth || 320) * dpr), H = Math.round((cv.clientHeight || 200) * dpr);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    var g = cv.getContext('2d');
    var pts = P.map(function (p) { return [+p.lat, +p.lng]; });
    if (opc.trazado) pts = pts.concat(opc.trazado.c);
    if (opc.pos && P.some(function (p) { return distGC(opc.pos, p) < 15000; })) pts.push([opc.pos.lat, opc.pos.lng]);
    var la0 = 90, la1 = -90, lo0 = 180, lo1 = -180;
    pts.forEach(function (q) { la0 = Math.min(la0, q[0]); la1 = Math.max(la1, q[0]); lo0 = Math.min(lo0, q[1]); lo1 = Math.max(lo1, q[1]); });
    var cosL = Math.cos((la0 + la1) / 2 * RAD), mx = (lo1 - lo0) * cosL, my = la1 - la0;
    var cxm = (lo0 + lo1) / 2, cym = (la0 + la1) / 2, pad = 22 * dpr;
    var k = Math.min((W - 2 * pad) / Math.max(mx, 0.03), (H - 2 * pad) / Math.max(my, 0.03));
    function X(lng) { return W / 2 + (lng - cxm) * cosL * k; }
    function Y(lat) { return H / 2 - (lat - cym) * k; }
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = '#0b1626'; g.fillRect(0, 0, W, H);
    if (CONTORNO.length > 2) {
      g.beginPath();
      CONTORNO.forEach(function (q, i) { if (i) g.lineTo(X(q[0]), Y(q[1])); else g.moveTo(X(q[0]), Y(q[1])); });
      g.closePath(); g.fillStyle = '#1b2433'; g.fill();
      g.strokeStyle = 'rgba(212,175,55,0.28)'; g.lineWidth = dpr; g.stroke();
    }
    g.lineJoin = 'round'; g.lineCap = 'round';
    if (opc.trazado) {
      g.beginPath();
      opc.trazado.c.forEach(function (q, i) { if (i) g.lineTo(X(q[1]), Y(q[0])); else g.moveTo(X(q[1]), Y(q[0])); });
      g.strokeStyle = 'rgba(0,0,0,0.55)'; g.lineWidth = 6 * dpr; g.stroke();
      g.strokeStyle = '#F5C76B'; g.lineWidth = 3 * dpr; g.stroke();
    } else {
      g.setLineDash([6 * dpr, 6 * dpr]);
      g.beginPath();
      P.forEach(function (p, i) { if (i) g.lineTo(X(p.lng), Y(p.lat)); else g.moveTo(X(p.lng), Y(p.lat)); });
      g.strokeStyle = 'rgba(245,199,107,0.85)'; g.lineWidth = 2 * dpr; g.stroke();
      g.setLineDash([]);
    }
    var est = opc.hechas || [];
    g.font = '700 ' + Math.round(10.5 * dpr) + "px 'DM Sans', system-ui, sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle';
    P.forEach(function (p, i) {
      var x = X(p.lng), y = Y(p.lat), r = 9 * dpr, hecha = est[i] === 'hecha', sig = opc.i === i;
      g.beginPath(); g.arc(x, y, r, 0, 2 * Math.PI);
      g.fillStyle = hecha ? '#D4AF37' : (est[i] === 'saltada' ? '#3a4150' : '#121826'); g.fill();
      g.lineWidth = (sig ? 3 : 1.6) * dpr; g.strokeStyle = sig ? '#ffffff' : '#D4AF37'; g.stroke();
      g.fillStyle = hecha ? '#16120a' : '#f0ece4'; g.fillText(String(i + 1), x, y + 0.5 * dpr);
    });
    if (opc.pos) {
      var px = Math.max(6 * dpr, Math.min(W - 6 * dpr, X(opc.pos.lng))), py = Math.max(6 * dpr, Math.min(H - 6 * dpr, Y(opc.pos.lat)));
      g.beginPath(); g.arc(px, py, 11 * dpr, 0, 2 * Math.PI); g.fillStyle = 'rgba(59,130,246,0.22)'; g.fill();
      g.beginPath(); g.arc(px, py, 5.5 * dpr, 0, 2 * Math.PI); g.fillStyle = '#3b82f6'; g.fill();
      g.lineWidth = 2 * dpr; g.strokeStyle = '#ffffff'; g.stroke();
    }
  }

  /* ── PANTALLA ENCENDIDA Y GPS ───────────────────────────────────── */
  /* Si el movil no deja tener la pantalla encendida (sin Wake Lock, o lo niega), la ruta lo dice
     y dice que hacer (pasePantallaNo), en vez de prometer que se queda encendida: con la pantalla
     apagada no se oye nada (1 de diciembre de 2026) */
  var LOCK = null;
  function sinPantalla(v) { if (S.sinLock === v) return; S.sinLock = v; if (S.marcha) repintarMarcha(); }
  function despierto(si) {
    try {
      if (si && !LOCK) {
        if (navigator.wakeLock && navigator.wakeLock.request) {
          navigator.wakeLock.request('screen').then(function (l) {
            if (!S.despierto) { l.release(); return; }
            LOCK = l; sinPantalla(false);
            try { l.addEventListener('release', function () { if (LOCK === l) LOCK = null; }); } catch (e) {}
          }).catch(function () { if (S.despierto && !document.hidden) sinPantalla(true); });
        } else sinPantalla(true);
      }
      if (!si && LOCK) { LOCK.release().catch(function () {}); LOCK = null; }
    } catch (e) { if (si) sinPantalla(true); }
    S.despierto = !!si;
  }
  function vigilar(alPos, alError) {
    if (!navigator.geolocation) { alError({ code: 2 }); return null; }
    try {
      return navigator.geolocation.watchPosition(function (p) {
        alPos({ lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy || 9999 });
      }, alError, { enableHighAccuracy: true, maximumAge: 4000, timeout: 30000 });
    } catch (e) { alError({ code: 2 }); return null; }
  }
  function dejarDeVigilar(id) { try { if (id !== null && id !== undefined && navigator.geolocation) navigator.geolocation.clearWatch(id); } catch (e) {} }
  function esIOS() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  /* «Como llegar»: la app de mapas del movil, con solo el destino (en coche, o a pie: modo 'w') */
  function urlComoLlegar(lat, lng, modo) {
    var c = (+lat).toFixed(6) + ',' + (+lng).toFixed(6), pie = modo === 'w';
    return esIOS() ? 'https://maps.apple.com/?daddr=' + c + '&dirflg=' + (pie ? 'w' : 'd')
                   : 'https://www.google.com/maps/dir/?api=1&destination=' + c + '&travelmode=' + (pie ? 'walking' : 'driving');
  }

  /* ── LA RUTA CON LA PANTALLA APAGADA (app de iPhone, 1 de diciembre de 2026) ──
     Jerome: «¿No podemos tener la app hablando con la pantalla apagada? Es importante para no gastar
     batería». En la web no se puede: con la pantalla apagada, o con otra app delante, el navegador
     para la pagina, y con ella la ubicacion y la voz; por eso la web pide la pantalla encendida. En
     la app de iPhone si: el plugin PaseRuta (app/ios/plantillas/nativo/PaseRuta.swift) sigue la
     ubicacion y lee cada parada en segundo plano, con la misma logica que llegar(), siguienteEn(),
     saltar()… (PaseRutaLogica.swift: tools/pase_ruta_casos.json tiene los casos que las dos tienen que
     dar igual, y lo prueban tools/probar_pase.js aqui y tools/probar_pase_ruta en el Mac). Aqui se
     preparan las frases, las mismas que decir() dice con la pantalla encendida (en el idioma de la app
     y con los km de la carretera), y se pinta lo que el plugin cuenta (aplicarNativa). Sin el plugin
     (la web, o una app sin los modos de segundo plano), sin voz para el idioma de la app o si el plugin
     falla, todo sigue como antes: pantalla encendida */
  function nativa() {
    try {
      var C = window.Capacitor;
      return !!(window.TGO_NATIVO && C && typeof C.isPluginAvailable === 'function' && C.isPluginAvailable('PaseRuta') && C.Plugins && C.Plugins.PaseRuta);
    } catch (e) { return false; }
  }
  function apagada() { return nativa() && hayVozPara(lang()); }
  function plugin() { return window.Capacitor.Plugins.PaseRuta; }
  /* lo que el plugin dira, preparado aqui: lo mismo que llegar(), siguienteParte() y saltar() le dan a decir() */
  function frasesNativas(M) {
    /* una ruta que se sigue (M.nat): el plugin lleva solo las paradas que faltaban, y aqui se sabe cual es cada una */
    var P = M.P, V = window.TG_VOZ, J = M.nat || P.map(function (p, k) { return k; }), Q = J.map(function (k) { return P[k]; }), med = medidas(M.r, P, M.tr);
    var voz = function (lg) { try { return V.locale(lg); } catch (e) { return PASE_LOCALE[lg] || 'es-ES'; } };
    var lengua = voz(lang());
    return {
      ruta: M.r.id,
      paradas: Q.map(function (p) { return { lat: +p.lat, lng: +p.lng }; }),
      llegadas: Q.map(function (p) {
        var d = textoLugar(p), f = [{ t: nombre(p) + '.', l: lengua }];
        if (d) f.push({ t: d.txt, l: voz(d.lg) });
        var a = limpiar(avisoTxt(p)); if (a) f.push({ t: a, l: lengua });
        return f;
      }),
      siguientes: J.map(function (k) { return J.map(function (j) { return j === k ? '' : fraseSiguiente(P, med, k, j); }); }),
      siguientesSin: Q.map(function (p) { return t('paseVozSiguienteSin', { p: nombre(p) }); }),
      fin: t('paseVozFin'),
      intro: [{ t: M.sigue ? t('paseVozSeguir', { r: t('paseRuta_' + M.r.id) }) : t('paseVozIntroApp', { r: t('paseRuta_' + M.r.id), n: P.length }), l: lengua }],
      lengua: lengua,
      radio: RADIO_PARADA,
      voz: M.voz !== false
    };
  }
  /* lo que cuenta el plugin, en S.marcha: los mismos nombres (i, dir, seguro, ult, est, fin, voz, gpsNo, pos) */
  function aplicarNativa(e) {
    var M = S.marcha;
    if (!M || !M.nativa || !e) return;
    if (e.activa === false) {
      /* el plugin ya no tiene la ruta: acabada */
      if (!M.fin) { M.fin = true; M.i = -1; for (var k = 0; k < M.est.length; k++) if (!M.est[k]) M.est[k] = 'saltada'; }
      guardarMarcha();
      repintarMarcha();
      return;
    }
    var J = M.nat || M.P.map(function (p, k) { return k; }), cual = function (x) { return typeof x === 'number' && x >= 0 && x < J.length ? J[x] : -1; };
    if ((e.ruta && e.ruta !== M.r.id) || !Array.isArray(e.est) || e.est.length !== J.length) return;
    J.forEach(function (k, a) { M.est[k] = e.est[a] === 'hecha' || e.est[a] === 'saltada' ? e.est[a] : null; });
    M.i = cual(e.i);
    M.dir = e.dir || 0; M.seguro = !!e.seguro; if (!M.nat || cual(e.ult) >= 0) M.ult = cual(e.ult);
    M.fin = !!e.fin; M.voz = e.voz !== false; M.gpsNo = !!e.gpsNo;
    if (e.pos && isFinite(e.pos.lat) && isFinite(e.pos.lng)) M.pos = { lat: +e.pos.lat, lng: +e.pos.lng, acc: +e.pos.acc || 9999 };
    if (M.ult >= 0 && M.P[M.ult]) { var p = M.P[M.ult], d = textoLugar(p); M.texto = nombre(p) + '. ' + (d ? d.txt : ''); }
    guardarMarcha();
    repintarMarcha();
  }
  function trasNativo(M) { return function (e) { if (S.marcha === M) aplicarNativa(e); }; }
  function escucharNativa(M) {
    try {
      var h = plugin().addListener('cambio', trasNativo(M));
      if (h && typeof h.then === 'function') h.then(function (x) { if (S.marcha === M) M.escucha = x; else if (x && x.remove) x.remove(); }, function () {});
      else M.escucha = h;
    } catch (e) {}
  }
  function quitarEscucha(M) { try { if (M.escucha && M.escucha.remove) M.escucha.remove(); } catch (e) {} M.escucha = null; }

  /* ── EL PANEL Y SUS PANTALLAS ───────────────────────────────────── */
  var S = { abierto: false, pila: [], cerrando: false, yendo: false, marcha: null, tes: null, despierto: false, opener: null, mantener: false, sobrePerfil: false, despues: null, traida: false, suelta: false };
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined && txt !== null) e.textContent = txt; return e; }
  function boton(txt, cls, fn) { var b = el('button', cls, txt); b.type = 'button'; b.addEventListener('click', fn); return b; }
  var SVG_OJO = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 34l11-13 6 6 8-12 15 19z" fill="#35445d" stroke="#F5C76B" stroke-width="2" stroke-linejoin="round"/><path d="M29 15v-7m0 0l-3 3m3-3l3 3" fill="none" stroke="#8FD3FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 40h40" stroke="#D4AF37" stroke-width="2" stroke-linecap="round"/></svg>';
  var SVG_COCHE = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 30l3-9a4 4 0 0 1 4-3h18a4 4 0 0 1 4 3l3 9v7H8z" fill="#35445d" stroke="#F5C76B" stroke-width="2" stroke-linejoin="round"/><circle cx="15" cy="37" r="3" fill="#0F1117" stroke="#F5C76B" stroke-width="2"/><circle cx="33" cy="37" r="3" fill="#0F1117" stroke="#F5C76B" stroke-width="2"/><path d="M36 10c2 2 2 6 0 8M40 7c4 4 4 10 0 14" fill="none" stroke="#8FD3FF" stroke-width="2" stroke-linecap="round"/></svg>';
  var SVG_COFRE = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 22h32v16H8z" fill="#35445d" stroke="#F5C76B" stroke-width="2" stroke-linejoin="round"/><path d="M8 22c0-7 5-11 16-11s16 4 16 11" fill="#44546f" stroke="#F5C76B" stroke-width="2" stroke-linejoin="round"/><path d="M21 24h6v6h-6z" fill="#D4AF37"/><path d="M36 6l1.5 3 3 1.5-3 1.5L36 15l-1.5-3-3-1.5 3-1.5z" fill="#8FD3FF"/></svg>';

  function arriba() { return S.pila[S.pila.length - 1] || { v: 'inicio' }; }
  /* Una entrada del historial por pantalla. Si el pasaporte esta debajo, llevan tambien tgPerfil,
     como las de «Su cuerpo»: el popstate de modulos/perfil.js no cierra el pasaporte al volver a
     una entrada que la lleve (sin esto, volver de las rutas al inicio del «Pase» lo cerraba) */
  function sobrePerfil() { var pp = document.getElementById('perfil-panel'); return !!(pp && !pp.hidden); }
  function entrada(n) { var e = { tgPase: n }; if (S.sobrePerfil) e.tgPerfil = 1; return e; }
  function rutaPorId(id) { for (var i = 0; i < RUTAS.length; i++) if (RUTAS[i].id === id) return RUTAS[i]; return null; }
  function enfocar() { try { var h = $('pase-titulo'); if (h) h.focus({ preventScroll: true }); } catch (e) {} }
  /* opc.vista: 'rutas', 'tesoro' o 'ruta:<id>' (los enlaces #pase-rutas, #pase-tesoro); en la app de
     iPhone, 'marcha:<id>' con opc.nativa (la ruta que sigue con la pantalla apagada: reanudar); y 'sigue', la que ya
     esta en marcha en las paginas de un modo, sin pararla (al girar el movil) */
  function abrir(opc) {
    opc = opc || {};
    var p = $('pase-panel');
    if (!p) return;
    if (!S.abierto) {
      S.abierto = true; S.pila = [{ v: 'inicio' }];
      S.opener = document.activeElement;
      S.sobrePerfil = sobrePerfil();
      p.hidden = false;
      document.documentElement.classList.add('pase-abierto');
      try { history.pushState(entrada(1), ''); } catch (e) {}
    }
    var v = opc.vista || '';
    S.traida = v === 'sigue' || !!opc.traida;
    if (v === 'sigue' && S.marcha) { ir({ v: 'rutas' }); ir({ v: 'ruta', id: S.marcha.r.id }); ir({ v: 'marcha', id: S.marcha.r.id }); }
    else if (v === 'rutas' || v === 'tesoro') { if (arriba().v !== v) ir({ v: v }); else pintar(); }
    else if (v.indexOf('ruta:') === 0 && rutaPorId(v.slice(5))) { ir({ v: 'rutas' }); ir({ v: 'ruta', id: v.slice(5) }); }
    else if (v.indexOf('marcha:') === 0 && rutaPorId(v.slice(7)) && opc.nativa) reanudar(rutaPorId(v.slice(7)), opc.nativa);
    else pintar();
    S.traida = false;
    enfocar();
  }
  function ir(e) {
    var ant = arriba();
    S.pila.push(e);
    try { history.pushState(entrada(S.pila.length), ''); } catch (er) {}
    if (ant.v !== 'marcha' && !S.traida) callar();
    pintar(); enfocar();
  }
  /* Ir a otra pantalla desde el inicio del «Pase» (al acabar la ruta de Teno, la busqueda del
     tesoro): primero se vuelve por el historial y, en su popstate, se entra. Asi el «atras» de la
     busqueda lleva al inicio y no a la ruta ya terminada */
  function irDesdeInicio(e) {
    var n = S.pila.length;
    if (n <= 1) { ir(e); return; }
    S.despues = e;
    try { history.go(-(n - 1)); } catch (er) { S.despues = null; quitarHasta(1); ir(e); }
  }
  function atras() {
    if (S.cerrando || S.yendo) return;   /* dos toques seguidos: un solo «atras» */
    S.yendo = true;
    setTimeout(function () { S.yendo = false; }, 450);
    try { history.back(); } catch (e) { S.yendo = false; quitarHasta(S.pila.length - 1); }
  }
  function quitarHasta(n) {
    while (S.pila.length > Math.max(0, n)) salirDe(S.pila.pop());
    if (!S.pila.length) { cerrarYa(); return; }
    pintar(); enfocar();
  }
  function salirDe(e) {
    if (!e || S.suelta) return;   /* soltar(): se va el panel, y la ruta o la busqueda siguen en las paginas de un modo */
    if (e.v === 'marcha') pararMarcha();
    if (e.v === 'tesoro') pararTesoro();
    callar();
  }
  /* El «atras»: la entrada del historial en la que se queda dice a que pantalla se vuelve. Las de
     «¿Qué estoy viendo?» (encima) no son nuestras */
  function alAtras() {
    if (!S.abierto) return;
    S.yendo = false;
    var st = history.state || {};
    if (st.tgHorizonte || st.tgHorizonteHoja) return;
    if (S.cerrando) { S.cerrando = false; quitarHasta(0); return; }
    var n = st.tgPase || 0;
    if (n < S.pila.length) quitarHasta(n);
    if (S.despues && S.pila.length === 1) { var d = S.despues; S.despues = null; ir(d); }
  }
  function cerrar() {
    if (!S.abierto || S.cerrando) return;   /* dos toques seguidos: un solo «atras» */
    var n = S.pila.length;
    S.cerrando = true;
    setTimeout(function () { if (S.cerrando) { S.cerrando = false; quitarHasta(0); } }, 450);
    try { history.go(-n); } catch (e) { S.cerrando = false; quitarHasta(0); }
  }
  function cerrarYa() {
    S.pila.forEach(salirDe); S.pila = [];
    S.abierto = false; S.suelta = false;
    var p = $('pase-panel'); if (p) p.hidden = true;
    document.documentElement.classList.remove('pase-abierto');
    var c = $('pase-cuerpo'); if (c) c.textContent = '';
    var o = S.opener; S.opener = null;
    try { if (o && o.focus && document.contains(o)) o.focus({ preventScroll: true }); } catch (e) {}
  }
  /* se cierra el panel sin parar lo que lleva en marcha */
  function soltar() { if (!S.abierto) return; S.suelta = true; cerrar(); }
  function pintar() {
    if (!S.abierto) { avisar('tesoro'); return; }
    var c = $('pase-cuerpo'), tit = $('pase-titulo');
    if (!c || !tit) return;
    var e = arriba(), r = e.id ? rutaPorId(e.id) : null;
    c.textContent = '';
    if (e.v === 'rutas') { tit.textContent = t('paseRutasTit'); vistaRutas(c); }
    else if (e.v === 'ruta' && r) { tit.textContent = t('paseRuta_' + r.id); vistaRuta(c, r); }
    else if (e.v === 'marcha' && r) { tit.textContent = t('paseRuta_' + r.id); vistaMarcha(c); }
    else if (e.v === 'tesoro') { tit.textContent = t('paseTesoroTit') + ' · ' + t('paseTesoroDonde'); vistaTesoro(c); }
    else { tit.textContent = t('paseTitulo'); vistaInicio(c); }
    var sc = $('pase-scroll');
    if (sc && !S.mantener) sc.scrollTop = 0;
  }
  /* ── «CÓMO FUNCIONA»: LA LEYENDA DE CADA MODO (1 de diciembre de 2026) ──
     Jerome: «falta la leyenda de cómo funciona cada uno de estos modos». Va plegada en la tarjeta
     de cada modo del inicio, arriba de la lista de rutas y de la busqueda, y en «¿Qué estoy
     viendo?» con su boton «?» (modulos/horizonte.js la pide aqui: TG_PASE.leyenda). Dice lo que
     hace el codigo: los botones que cita, por su rotulo en cada idioma (tools/probar_pase.js
     comprueba que son los de los botones), y los colores, los de pintarMapa() y los rotulos de
     horizonte.js. Si cambia un boton o un color, cambia su fila */
  var COMO = {
    hz: { pasos: ['paseComoHz1', 'paseComoHz2', 'paseComoHz3', 'paseComoHz4'], nota: 'paseComoHzNota' },
    rutas: { pasos: ['paseComoRutas1', 'paseComoRutas2', 'paseComoRutas3', 'paseComoRutas4', 'paseComoRutas5', 'paseComoRutas6'] },
    tesoro: { pasos: ['paseComoTesoro1', 'paseComoTesoro2', 'paseComoTesoro3', 'paseComoTesoro4', 'paseComoTesoro5'] }
  };
  /* abierta: en una hoja que ya es la leyenda (la de «¿Qué estoy viendo?»), la lista sin plegar.
     Un paso con fila «…App» (paseComoRutas3App) dice otra cosa en la app de iPhone, donde la ruta sigue
     con la pantalla apagada (apagada()) */
  function variante(k) { return (PASE_UI[k + 'App'] && apagada()) ? k + 'App' : k; }
  function leyenda(id, cont, abierta) {
    var L = COMO[id];
    if (!L) return null;
    var caja = abierta ? cont : el('details', 'pase-como');
    if (!abierta) { caja.setAttribute('data-como', id); caja.appendChild(el('summary', null, t('paseComo'))); }
    var ol = el('ol', 'pase-como-lista');
    L.pasos.forEach(function (k) { ol.appendChild(el('li', null, t(variante(k)))); });
    caja.appendChild(ol);
    if (L.nota) caja.appendChild(el('p', 'pase-como-nota', t(L.nota)));
    if (cont && !abierta) cont.appendChild(caja);
    return caja;
  }
  function tarjeta(svg, titulo, lema, fn, como) {
    var s = el('section', 'pase-tarjeta'), ico = el('div', 'pase-tarjeta-ico');
    ico.setAttribute('aria-hidden', 'true'); ico.innerHTML = svg;
    var txt = el('div', 'pase-tarjeta-txt'), h = el('h3', null, titulo);
    txt.appendChild(h);
    txt.appendChild(el('span', 'pase-gratis', t('paseGratis')));
    txt.appendChild(el('p', null, lema));
    var b = boton(t('paseAbrir'), 'pase-btn oro', fn);
    b.setAttribute('aria-label', t('paseAbrir') + ': ' + titulo);
    txt.appendChild(b);
    if (como) leyenda(como, txt);
    s.appendChild(ico); s.appendChild(txt);
    return s;
  }
  /* la ruta a medias: seguirla donde iba, o terminarla. r: solo si es la de esa ruta */
  function cajaMedias(c, r) {
    var g = S.marcha ? null : leerMarcha();
    if (!g || (r && g.r !== r)) return false;
    var s = el('section', 'pase-caja pase-medias'), f = el('div', 'pase-acciones');
    s.appendChild(el('h3', null, t('paseMedias')));
    s.appendChild(el('p', null, t('paseMediasTxt', { r: t('paseRuta_' + g.r.id), i: g.van, n: g.P.length })));
    f.appendChild(boton(t('paseSeguir'), 'pase-btn oro', function () { seguirRuta(); }));
    f.appendChild(boton(t('paseTerminar'), 'pase-btn', function () { olvidarMarcha(); pintar(); enfocar(); }));
    s.appendChild(f); c.appendChild(s);
    return true;
  }
  function vistaInicio(c) {
    c.appendChild(el('p', 'pase-intro', t('paseIntro')));
    cajaMedias(c);
    var av = el('p', 'pase-error'); av.setAttribute('role', 'alert'); av.hidden = true; c.appendChild(av);
    S.avisoInicio = av;
    c.appendChild(tarjeta(SVG_OJO, t('paseHzTit'), t('paseHzLema'), function () { abrirHorizonte(); }, 'hz'));
    c.appendChild(tarjeta(SVG_COCHE, t('paseRutasTit'), t('paseRutasLema'), function () { ir({ v: 'rutas' }); }, 'rutas'));
    c.appendChild(tarjeta(SVG_COFRE, t('paseTesoroTit') + ' · ' + t('paseTesoroDonde'), t('paseTesoroLema'), function () { ir({ v: 'tesoro' }); }, 'tesoro'));
  }
  /* «¿Qué estoy viendo?»: el permiso de los sensores, en este mismo toque (iOS solo lo deja pedir
     dentro de un toque, y cargar el modulo lleva un momento); luego modulos/horizonte.js */
  function abrirHorizonte() {
    var pedir = null;
    try {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function')
        pedir = DeviceOrientationEvent.requestPermission();
    } catch (e) { pedir = null; }
    var av = S.avisoInicio;
    if (av) av.hidden = true;
    var fallo = function () { if (av && document.contains(av)) { av.textContent = t('paseNoAbre'); av.hidden = false; } };
    if (typeof window.TG_HORIZONTE_CARGAR !== 'function') { fallo(); return; }
    window.TG_HORIZONTE_CARGAR().then(function () {
      if (!S.abierto) return;
      window.TG_HORIZONTE.abrir({ permiso: pedir });
    }, fallo);
  }

  /* ── LAS RUTAS ──────────────────────────────────────────────────── */
  function vistaRutas(c) {
    c.appendChild(el('p', 'pase-intro', t('paseRutasLema')));
    cajaMedias(c);
    leyenda('rutas', c);
    RUTAS.forEach(function (r) {
      var P = paradasDe(r);
      if (P.length < 2) return;
      var b = el('button', 'pase-ruta-item'); b.type = 'button';
      b.appendChild(el('span', 'pase-ruta-n', t('paseRuta_' + r.id)));
      b.appendChild(el('span', 'pase-ruta-s', t('paseDeA', { a: nombre(P[0]), b: nombre(P[P.length - 1]) })));
      var tr = medidas(r, P, leerTrazado(r, P));
      b.appendChild(el('span', 'pase-ruta-d', t('paseParadas', { n: P.length }) + (tr ? ' · ' + t('paseKmT', { km: num(tr.m / 1000), t: durTxt(tr.s) }) : '')));
      b.addEventListener('click', function () { ir({ v: 'ruta', id: r.id }); });
      c.appendChild(b);
    });
  }
  function escucharParada(p, b) {
    if (b.getAttribute('data-sonando') === '1') { callar(); return; }
    var d = textoLugar(p), partes = [{ txt: nombre(p) + '.', lg: lang() }];
    if (d) partes.push(d);
    var a = limpiar(avisoTxt(p)); if (a) partes.push({ txt: a, lg: lang() });
    var todos = document.querySelectorAll('#pase-cuerpo .pase-escuchar[data-sonando="1"]');
    for (var i = 0; i < todos.length; i++) { todos[i].setAttribute('data-sonando', '0'); todos[i].textContent = '▶'; }
    var ok = decir(partes, function () {
      b.setAttribute('data-sonando', '0'); b.textContent = '▶';
      b.setAttribute('aria-label', t('paseEscuchar', { x: nombre(p) }));
    });
    if (ok) { b.setAttribute('data-sonando', '1'); b.textContent = '■'; b.setAttribute('aria-label', t('paseParar')); }
  }
  function vistaRuta(c, r) {
    var P = paradasDe(r);
    if (P.length < 2) return;
    c.appendChild(el('p', 'pase-sub', t('paseDeA', { a: nombre(P[0]), b: nombre(P[P.length - 1]) }) + ' · ' + t('paseParadas', { n: P.length })));
    var km = el('p', 'pase-dato'); km.hidden = true; c.appendChild(km);
    var cv = el('canvas', 'pase-mapa'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', t('paseMapaAria')); c.appendChild(cv);
    var nota = el('p', 'pase-nota pase-creditos'); c.appendChild(nota);
    cajaMedias(c, r);
    var poner = function (tr) {
      var med = medidas(r, P, tr);
      km.textContent = med ? t('paseKmT', { km: num(med.m / 1000), t: durTxt(med.s) }) : '';
      km.hidden = !med;
      nota.textContent = tr ? t('paseCarretera') + ' · ' + t('paseContorno') : t('paseRecta') + ' ' + t('paseContorno');
      pintarMapa(cv, P, { trazado: tr });
    };
    var tr = leerTrazado(r, P);
    requestAnimationFrame(function () { poner(tr || trazadoDe(r, P)); });
    if (!tr) pedirTrazado(r, P, function (o) {
      if (!o) return;
      tr = o;
      var e = arriba();
      if (e.v === 'ruta' && e.id === r.id && document.contains(cv)) poner(o);
    });
    var av = el('p', 'pase-aviso', t('paseConducir')); av.setAttribute('role', 'note'); c.appendChild(av);
    var avisos = [];
    P.forEach(function (p) { var a = avisoTxt(p); if (a && avisos.indexOf(a) < 0) avisos.push(a); });
    var caja = el('section', 'pase-caja');
    caja.appendChild(el('h3', null, t('paseEnRuta')));
    if (avisos.length) { var ul = el('ul'); avisos.forEach(function (a) { ul.appendChild(el('li', null, a)); }); caja.appendChild(ul); }
    if (typeof window.abrirAntes === 'function') caja.appendChild(boton(t('paseVerAntes', { t: (typeof tx === 'function' ? tx('antesTitulo') : '') }), 'pase-btn', function () { window.abrirAntes(); }));
    c.appendChild(caja);
    c.appendChild(el('p', 'pase-nota', t(apagada() ? 'paseVozNotaApp' : 'paseVozNota') + (hayVozPara(lang()) ? '' : ' ' + t('paseSinVoz'))));
    var ol = el('ol', 'pase-paradas');
    P.forEach(function (p, i) {
      var li = el('li');
      li.appendChild(el('span', 'pase-num', String(i + 1)));
      li.appendChild(el('span', 'pase-parada-n', nombre(p)));
      var b = el('button', 'pase-escuchar', '▶'); b.type = 'button';
      b.setAttribute('aria-label', t('paseEscuchar', { x: nombre(p) }));
      b.addEventListener('click', function () { escucharParada(p, b); });
      li.appendChild(b);
      ol.appendChild(li);
    });
    c.appendChild(ol);
    var acc = el('div', 'pase-acciones');
    acc.appendChild(boton(t('paseEmpezar'), 'pase-btn oro grande', function () { empezar(r); }));
    /* las dos puntas: la ruta se hace en los dos sentidos (empezar(), abajo) */
    [P[0], P[P.length - 1]].forEach(function (q) {
      if (q.estado === 'cerrado') return;   // a lo cerrado, ningun enlace (comoLlegar, nota 164)
      var a = el('a', 'pase-btn', t('paseLlegarA', { x: nombre(q) }));
      a.href = urlComoLlegar(q.lat, q.lng, 'd'); a.target = '_blank'; a.rel = 'noopener';
      acc.appendChild(a);
    });
    c.appendChild(acc);
  }
  /* «Empezar la ruta»: lo primero que se dice va dentro de este toque (en iOS, lo que se dice luego
     al llegar a cada parada ya no necesita otro); despues el GPS y la pantalla encendida.

     EN LOS DOS SENTIDOS Y EN CUALQUIER ORDEN (1 de diciembre de 2026). Antes las paradas se
     contaban en el orden de la lista y llegar a una daba por saltadas todas las de antes: quien
     subia al Teide desde el sur pasaba primero por Vilaflor, la ultima, y la ruta se daba por
     terminada nada mas empezar, con las otras cinco saltadas («Última parada. Fin de la ruta.»);
     quien empezaba «El norte» en el Puerto de la Cruz perdia las cuatro primeras. Ahora:
       · cada parada sin contar se cuenta al llegar a ella, en el orden en que se pase;
       · el sentido sale de las dos ultimas contadas, o de la punta por la que se empieza; antes de
         contar ninguna, de la punta mas cercana (la primera posicion), y si la primera contada es
         una de en medio, ese supuesto puede cambiar;
       · la «Próxima parada» es la siguiente sin contar en ese sentido, y la ruta acaba al contar la
         ultima en ese sentido; las que quedan sin contar salen saltadas;
       · «Estoy aquí» cuenta la de la pantalla (sin permiso de ubicacion, o si no la detecta), y
         «Saltar» pasa a la siguiente: antes de contar ninguna solo mueve la de la pantalla (sin
         ubicacion se puede ir asi hasta la otra punta y empezar por ella).
     M.est[k]: null (sin contar), 'hecha' o 'saltada'. M.i: la de la pantalla (-1: aun ninguna).
     M.dir: 1 (de la primera a la ultima), -1 (al reves), 0 (aun no se sabe). M.seguro: el sentido
     ya no es un supuesto. M.ult: la ultima contada (-1: ninguna) */
  function nuevaMarcha(r, P) {
    return { r: r, P: P, i: -1, dir: 0, seguro: false, ult: -1, est: P.map(function () { return null; }), voz: true, pos: null, gps: null, gpsNo: false,
             fin: false, ultimo: null, texto: null, tr: trazadoDe(r, P), ui: null, nativa: false, escucha: null, nat: null, sigue: false, dejada: false, f: 0 };
  }
  /* dir: por que punta se quiere empezar (1, la primera; -1, la ultima). Es un supuesto, como el que saca la primera
     posicion: la ubicacion puede cambiarlo */
  function empezar(r, dir) {
    var P = paradasDe(r);
    if (P.length < 2) return false;
    if (S.marcha) pararMarcha();
    var M = S.marcha = nuevaMarcha(r, P);
    if (dir) { M.dir = dir; M.i = siguienteEn(dir > 0 ? -1 : P.length, dir); }
    arrancar(M);
    return true;
  }
  /* en el panel de aqui, su pantalla; en las paginas de los modos, la suya (OTRA) */
  function arrancar(M) {
    if (S.abierto) ir({ v: 'marcha', id: M.r.id });
    if (apagada()) empezarNativa(M);
    else empezarWeb(M);
    avisar('marcha');
  }
  /* «Seguir la ruta»: las paradas ya contadas siguen contadas, y la proxima es la que tocaba. En el movil, el toque de
     este boton es el que deja hablar a la voz */
  function seguirRuta() {
    var g = leerMarcha();
    if (!g || S.marcha) return false;
    var M = nuevaMarcha(g.r, g.P);
    M.est = g.est; M.i = g.i; M.dir = g.dir; M.seguro = g.seguro; M.ult = g.ult; M.voz = g.voz; M.sigue = true;
    if (M.i < 0 || M.est[M.i]) M.i = -1;
    if (M.ult >= 0) { var p = M.P[M.ult], d = textoLugar(p); M.texto = nombre(p) + '. ' + (d ? d.txt : ''); }
    var faltan = M.est.map(function (x, k) { return x ? -1 : k; }).filter(function (k) { return k >= 0; });
    /* el plugin de la app necesita dos paradas o mas: con una sola, como en la web */
    M.nat = faltan.length > 1 ? faltan : null;
    S.marcha = M;
    if (M.i < 0) M.i = siguienteEn(M.dir < 0 ? M.P.length : -1, M.dir || 1);
    if (S.abierto) { if (arriba().v === 'inicio') ir({ v: 'rutas' }); if (arriba().v === 'rutas') ir({ v: 'ruta', id: M.r.id }); }
    arrancar(M);
    guardarMarcha();
    return true;
  }
  /* «Terminar»: se acabo, y no queda a medias. El «atras» solo la deja: se puede seguir */
  function terminarMarcha() { var M = S.marcha; if (M) M.dejada = true; olvidarMarcha(); }
  function empezarWeb(M) {
    var intro = [{ txt: t(M.sigue ? 'paseVozSeguir' : 'paseVozIntro', { r: t('paseRuta_' + M.r.id), n: M.P.length }), lg: lang() }];
    if (M.sigue && M.i >= 0) intro.push({ txt: t('paseVozSiguienteSin', { p: nombre(M.P[M.i]) }), lg: lang() });
    M.ultimo = intro;
    if (M.voz) decir(intro);
    M.gps = vigilar(alPosMarcha, alErrorMarcha);
    despierto(true);
  }
  /* En la app de iPhone, la ruta la lleva el plugin (y dice el la introduccion), tambien con la pantalla
     apagada; la pantalla no se mantiene encendida. Si el plugin no puede, o no tiene voz para el idioma
     de la app, como en la web */
  function empezarNativa(M) {
    if (M.sigue && !M.nat) { empezarWeb(M); return; }
    M.nativa = true;
    escucharNativa(M);
    var comoEnLaWeb = function () {
      if (S.marcha !== M || !M.nativa) return;
      quitarEscucha(M);
      try { plugin().terminar(); } catch (e) {}
      M.nativa = false; M.nat = null;
      empezarWeb(M);
      repintarMarcha();
    };
    try {
      plugin().empezar(frasesNativas(M)).then(function (e) {
        if (S.marcha !== M) return;
        if (e && e.vozLengua === false) { comoEnLaWeb(); return; }
        aplicarNativa(e);
      }, comoEnLaWeb);
    } catch (e) { comoEnLaWeb(); }
  }
  /* La app de iPhone: si iOS cerro la pagina con la ruta en marcha y la pantalla apagada (el plugin sigue
     sin ella: le pasa a una app grande en segundo plano, a veces), index.html la vuelve a abrir aqui
     al volver, con lo que el plugin cuenta (abrir({vista: 'marcha:<id>', nativa: estado})) */
  function reanudar(r, e) {
    var P = paradasDe(r), g = leerMarcha(), nat = g && g.r === r && g.nat && e && Array.isArray(e.est) && e.est.length === g.nat.length && e.est.length !== P.length ? g.nat : null;
    if (S.marcha || !nativa() || P.length < 2 || !e || !Array.isArray(e.est) || (e.est.length !== P.length && !nat)) { if (S.abierto) pintar(); return; }
    if (S.abierto) { if (arriba().v !== 'rutas') ir({ v: 'rutas' }); ir({ v: 'ruta', id: r.id }); }
    var M = S.marcha = nuevaMarcha(r, P);
    M.nativa = true;
    /* era una que se seguia: lo de antes, de lo guardado; lo de ahora, del plugin */
    if (nat) { M.nat = nat; M.est = g.est; M.ult = g.ult; M.sigue = true; }
    if (S.abierto) ir({ v: 'marcha', id: r.id });
    escucharNativa(S.marcha);
    aplicarNativa(e);
  }
  function vistaMarcha(c) {
    var M = S.marcha;
    if (!M) { c.appendChild(el('p', 'pase-nota', t('paseFin'))); return; }
    var caja = el('section', 'pase-prox');
    var eye = el('div', 'pase-eyebrow'), n = el('div', 'pase-prox-n'), d = el('div', 'pase-prox-d');
    n.setAttribute('aria-live', 'polite');
    caja.appendChild(eye); caja.appendChild(n); caja.appendChild(d); c.appendChild(caja);
    var gps = el('p', 'pase-gps'); gps.setAttribute('role', 'status'); c.appendChild(gps);
    var cv = el('canvas', 'pase-mapa'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', t('paseMapaAria')); c.appendChild(cv);
    var texto = el('div', 'pase-texto'); c.appendChild(texto);
    var bots = el('div', 'pase-botones');
    var bAqui = boton(t('paseEstoyAqui'), 'pase-btn oro ancho', function () { aquiMarcha(); });
    var bVoz = boton('', 'pase-btn', function () { vozMarcha(); });
    var bRep = boton(t('paseRepetir'), 'pase-btn', function () { repetirMarcha(); });
    var bSal = boton(t('paseSaltar'), 'pase-btn', function () { saltar(); });
    var bFin = boton(t('paseTerminar'), 'pase-btn', function () { terminarMarcha(); atras(); });
    [bAqui, bVoz, bRep, bSal, bFin].forEach(function (b) { bots.appendChild(b); });
    c.appendChild(bots);
    var pant = el('p', 'pase-nota'); c.appendChild(pant);
    var fin = el('section', 'pase-fin'); fin.hidden = true; c.appendChild(fin);
    M.ui = { eye: eye, n: n, d: d, gps: gps, cv: cv, texto: texto, bAqui: bAqui, bVoz: bVoz, bSal: bSal, pant: pant, fin: fin };
    requestAnimationFrame(repintarMarcha);
  }
  function repintarMarcha() {
    var M = S.marcha;
    if (!S.abierto) { avisar('marcha'); return; }
    if (!M || !M.ui || !document.contains(M.ui.cv)) return;
    var U = M.ui, P = M.P;
    if (M.fin) {
      U.eye.textContent = ''; U.n.textContent = t('paseFin'); U.d.textContent = '';
      U.bSal.hidden = true; U.bAqui.hidden = true;
      if (U.fin.hidden) {
        U.fin.hidden = false;
        /* la busqueda del tesoro, si la ruta acaba en Garachico: la de Teno hecha al reves acaba
           en Santiago del Teide, y «Ya está en Garachico» seria falso */
        if (M.r.id === 'teno' && M.ult >= 0 && P[M.ult].id === 'ciudad-garachico') {
          U.fin.appendChild(el('p', null, t('paseIrTesoro')));
          U.fin.appendChild(boton(t('paseTesoroTit') + ' · ' + t('paseTesoroDonde'), 'pase-btn oro', function () { irDesdeInicio({ v: 'tesoro' }); }));
        } else U.fin.hidden = true;
      }
    } else {
      var p = M.i >= 0 ? P[M.i] : null, np = p ? nombre(p) : '…';
      U.eye.textContent = t('paseProxima') + (p ? ' · ' + t('paseDeN', { i: M.i + 1, n: P.length }) : '');
      if (U.n.textContent !== np) U.n.textContent = np;
      var fa = loQueFalta(M);
      U.d.textContent = fa ? t('paseA', { d: distTxt(fa.d) }) : '';
      U.bSal.hidden = !p; U.bAqui.hidden = !p;
    }
    U.gps.textContent = M.fin ? '' : (M.gpsNo ? t('paseGpsNo') : (!M.pos ? t('paseEsperaGps') : (M.pos.acc > 200 ? t('paseImprecisa', { m: distTxt(M.pos.acc) }) : '')));
    U.gps.hidden = !U.gps.textContent;
    U.bVoz.textContent = M.voz ? t('pasePausar') : t('paseVozSi');
    U.bVoz.setAttribute('aria-pressed', M.voz ? 'false' : 'true');
    /* en la app de iPhone, que se puede apagar; pero no sin ubicacion, ni con una tan gruesa que no cuenta ninguna
       parada (la «aproximada» de iOS: «Estoy aquí» pide la pantalla), ni acabada */
    var gruesa = !!(M.pos && M.pos.acc > 200);
    U.pant.textContent = M.nativa ? (M.fin || M.gpsNo || gruesa ? '' : t('pasePantallaApp')) : t(S.sinLock ? 'pasePantallaNo' : 'pasePantalla');
    U.pant.className = !M.nativa && S.sinLock && !M.fin ? 'pase-gps' : 'pase-nota';
    U.pant.hidden = !U.pant.textContent;
    U.texto.textContent = M.texto || '';
    U.texto.hidden = !M.texto;
    pintarMapa(U.cv, P, { trazado: M.tr, hechas: M.est, i: M.fin ? -1 : M.i, pos: M.pos });
  }
  /* la primera sin contar despues de 'desde' en el sentido 'dir' (-1 si no queda ninguna) */
  function siguienteEn(desde, dir) {
    var M = S.marcha;
    for (var j = desde + dir; j >= 0 && j < M.P.length; j += dir) if (!M.est[j]) return j;
    return -1;
  }
  /* la siguiente desde k en el sentido de la marcha; si el sentido aun es un supuesto y por ahi no
     queda ninguna, el otro */
  function siguienteDe(k) {
    var M = S.marcha, dir = M.dir || 1, sig = siguienteEn(k, dir);
    if (sig < 0 && !M.seguro) { var otra = siguienteEn(k, -dir); if (otra >= 0) { M.dir = -dir; sig = otra; } }
    return sig;
  }
  /* cada posicion: ¿esta en alguna parada sin contar? (la mas cercana, si hay dos). Con mas de 200 m
     de margen no se decide nada. Con la primera posicion, el sentido supuesto: hacia la punta mas
     cercana */
  function alPosMarcha(pos) {
    var M = S.marcha;
    if (!M || M.fin) return;
    M.pos = pos; M.gpsNo = false;
    if (!M.dir) {
      M.dir = distGC(pos, M.P[0]) <= distGC(pos, M.P[M.P.length - 1]) ? 1 : -1; M.auto = true;
      M.i = siguienteEn(M.dir > 0 ? -1 : M.P.length, M.dir);
    }
    if (pos.acc <= 200) {
      var k = -1, dk = Infinity;
      for (var j = 0; j < M.P.length; j++) {
        if (M.est[j]) continue;
        var dj = distGC(pos, M.P[j]);
        if (dj <= RADIO_PARADA + Math.min(pos.acc, 100) && dj < dk) { k = j; dk = dj; }
      }
      if (k >= 0) llegar(k);
    }
    if (Date.now() - M.f > 60000) guardarMarcha();
    repintarMarcha();
  }
  /* sin permiso de ubicacion: en el orden de la lista, con «Estoy aquí» y «Saltar» */
  function alErrorMarcha(e) {
    var M = S.marcha;
    if (!M) return;
    if (e && e.code === 1) {
      M.gpsNo = true;
      if (!M.dir && !M.fin) { M.dir = 1; M.i = siguienteEn(-1, 1); }
    }
    repintarMarcha();
  }
  /* lo que se dice de la siguiente: con los km de la carretera hasta ella (los tramos de OSRM de en
     medio, que son de paradas ya contadas o saltadas), o sin ellos */
  function siguienteParte(k, sig) {
    var M = S.marcha;
    return { txt: fraseSiguiente(M.P, medidas(M.r, M.P, M.tr), k, sig), lg: lang() };
  }
  /* (tambien para el plugin de la app: frasesNativas) */
  function fraseSiguiente(P, tr, k, sig) {
    var m = 0, a = Math.min(k, sig), b = Math.max(k, sig);
    if (tr && tr.tramos) for (var j = a; j < b; j++) m += +tr.tramos[j] || 0;
    if (m > 0) return t('paseVozSiguiente', { p: nombre(P[sig]), d: distTxt(m) });
    return t('paseVozSiguienteSin', { p: nombre(P[sig]) });
  }
  function llegar(k) {
    var M = S.marcha, P = M.P, n = P.length;
    if (M.ult < 0) { if (k === 0) { M.dir = 1; M.seguro = true; } else if (k === n - 1) { M.dir = -1; M.seguro = true; } }
    else { M.dir = k > M.ult ? 1 : -1; M.seguro = true; }
    M.est[k] = 'hecha'; M.ult = k;
    var sig = siguienteDe(k);
    M.i = sig;
    var p = P[k], d = textoLugar(p), partes = [{ txt: nombre(p) + '.', lg: lang() }];
    if (d) partes.push(d);
    var a = limpiar(avisoTxt(p)); if (a) partes.push({ txt: a, lg: lang() });
    partes.push(sig >= 0 ? siguienteParte(k, sig) : { txt: t('paseVozFin'), lg: lang() });
    M.ultimo = partes;
    M.texto = nombre(p) + '. ' + (d ? d.txt : '');
    if (M.voz) decir(partes);
    try { if (navigator.vibrate) navigator.vibrate(40); } catch (e) {}
    if (sig < 0) acabar();
    guardarMarcha();
  }
  /* una parada elegida a mano (los modos): se cuenta como si se hubiera llegado; si ya estaba contada, o la ruta la lleva la
     app de iPhone (que cuenta ella), solo se lee */
  function contarParada(k) {
    var M = S.marcha;
    if (!M || !M.P[k]) return;
    if (M.fin || M.est[k] === 'hecha' || (M.nativa && !M.gpsNo)) { leerParada(M.P[k]); return; }
    if (M.nativa) { quitarEscucha(M); try { plugin().terminar(); } catch (e) {} M.nativa = false; M.nat = null; }
    llegar(k); repintarMarcha();
  }
  function partesDe(p) {
    var d = textoLugar(p), l = [{ txt: nombre(p) + '.', lg: lang() }], a = limpiar(avisoTxt(p));
    if (d) l.push(d); if (a) l.push({ txt: a, lg: lang() });
    return l;
  }
  function leerParada(p, alAcabar) { return decir(partesDe(p), alAcabar); }
  /* «Estoy aquí»: la de la pantalla se cuenta ya, como si la ubicacion la hubiera visto */
  function aquiMarcha() {
    var M = S.marcha;
    if (!M || M.fin || M.i < 0) return;
    if (M.nativa) { try { plugin().aqui().then(trasNativo(M), function () {}); } catch (e) {} return; }
    llegar(M.i);
    repintarMarcha();
  }
  function saltar() {
    var M = S.marcha;
    if (!M || M.fin || M.i < 0) return;
    if (M.nativa) { try { plugin().saltar().then(trasNativo(M), function () {}); } catch (e) {} return; }
    var k = M.i, dir = M.dir || 1;
    if (M.ult >= 0) M.est[k] = 'saltada';
    var sig = siguienteEn(k, dir);
    if (sig < 0 && M.ult >= 0 && !M.seguro) { var otra = siguienteEn(k, -dir); if (otra >= 0) { M.dir = -dir; sig = otra; } }
    M.i = sig;
    if (sig < 0) { acabar(); M.ultimo = [{ txt: t('paseVozFin'), lg: lang() }]; }
    else M.ultimo = [{ txt: t('paseVozSiguienteSin', { p: nombre(M.P[sig]) }), lg: lang() }];
    if (M.voz) decir(M.ultimo);
    guardarMarcha();
    repintarMarcha();
  }
  /* al acabar, las que quedan sin contar salen saltadas (gris en el mapa) */
  function acabar() {
    var M = S.marcha; M.fin = true; M.i = -1;
    for (var k = 0; k < M.est.length; k++) if (!M.est[k]) M.est[k] = 'saltada';
    dejarDeVigilar(M.gps); M.gps = null; despierto(false);
  }
  /* «Pausar la voz» / «Activar la voz» y «Repetir»: en la app de iPhone, los del plugin */
  function vozMarcha() {
    var M = S.marcha;
    if (!M) return;
    M.voz = !M.voz;
    if (M.nativa) { try { plugin().voz({ si: M.voz }).then(trasNativo(M), function () {}); } catch (e) {} }
    else if (!M.voz) callar();
    guardarMarcha();
    repintarMarcha();
  }
  function repetirMarcha() {
    var M = S.marcha;
    if (!M) return;
    if (M.nativa) { try { plugin().repetir(); } catch (e) {} return; }
    if (M.ultimo) decir(M.ultimo);
  }
  /* «Terminar» o «atras»: en la app de iPhone, el plugin suelta la ubicacion y la voz. Lo contado queda guardado, por si
     se quiere seguir (guardarMarcha), salvo que se haya terminado */
  function pararMarcha() {
    var M = S.marcha;
    if (!M) return;
    guardarMarcha(false);
    if (M.nativa) { quitarEscucha(M); try { plugin().terminar(); } catch (e) {} }
    dejarDeVigilar(M.gps); despierto(false); callar(); S.marcha = null; avisar('marcha');
  }

  /* ── LA BUSQUEDA DEL TESORO ─────────────────────────────────────── */
  function primeraPendiente(hechas) {
    for (var i = 0; i < TESORO.paradas.length; i++) if (hechas.indexOf(TESORO.paradas[i].id) < 0) return i;
    return -1;
  }
  /* calla: en las paginas de los modos la ubicacion solo se pide al tocar el boton; tampoco se pide por girar el movil y pasar aqui */
  function entrarTesoro(calla) { return S.tes || (S.tes = { pos: null, gps: null, gpsNo: false, ultD: null, tend: 0, ayuda: false, rendida: false, recien: null, msg: '', ui: null, calla: calla === true }); }
  function mirarTesoro() { var T = S.tes; if (!T || T.gps !== null) return; T.calla = false; T.gps = vigilar(alPosTesoro, alErrorTesoro); }
  function vistaTesoro(c) {
    var T = S.tes;
    if (!T) { T = entrarTesoro(); mirarTesoro(); }
    else if (T.gps === null && !T.gpsNo && !T.calla) mirarTesoro();
    var hechas = leerTesoro(), n = TESORO.paradas.length, i = primeraPendiente(hechas);
    c.appendChild(el('p', 'pase-intro', t('paseTesoroLema')));
    c.appendChild(el('p', 'pase-nota', t('paseTesoroComo')));
    leyenda('tesoro', c);
    var prog = el('div', 'pase-progreso'); prog.setAttribute('aria-hidden', 'true');
    TESORO.paradas.forEach(function (x, k) { prog.appendChild(el('span', 'pase-punto' + (hechas.indexOf(x.id) >= 0 ? ' hecho' : (k === i ? ' actual' : '')))); });
    c.appendChild(prog);
    var estado = el('p', 'pase-gps'); estado.setAttribute('role', 'status');
    var lejos = el('div', 'pase-lejos'); lejos.hidden = true;
    T.ui = { estado: estado, lejos: lejos, dist: null };
    if (T.recien !== null) {
      var x = TESORO.paradas[T.recien], card = el('section', 'pase-caja pase-hallazgo');
      card.appendChild(el('h3', null, t('paseEncontrada')));
      card.appendChild(el('p', 'pase-hallazgo-n', x.nombre));
      card.appendChild(el('p', null, t('paseTesoroDato_' + x.id)));
      var fila = el('div', 'pase-acciones');
      fila.appendChild(boton(t('paseLeer'), 'pase-btn', function () { decir([{ txt: t('paseTesoroDato_' + x.id), lg: lang() }]); }));
      if (i >= 0) fila.appendChild(boton(t('paseSiguientePista'), 'pase-btn oro', function () { T.recien = null; pintar(); }));
      card.appendChild(fila);
      c.appendChild(card);
      if (i < 0) c.appendChild(finalTesoro(n));
    } else if (i < 0) {
      c.appendChild(finalTesoro(n));
    } else {
      var p = TESORO.paradas[i], pista = el('section', 'pase-caja pase-pista');
      pista.appendChild(el('h3', null, t('pasePista', { i: i + 1, n: n })));
      pista.appendChild(el('p', 'pase-pista-t', t('paseTesoroPista_' + p.id)));
      var dist = el('p', 'pase-dato'); pista.appendChild(dist); T.ui.dist = dist;
      if (T.rendida) pista.appendChild(el('p', 'pase-revela', t('paseEs', { x: p.nombre })));
      c.appendChild(pista);
      c.appendChild(estado);
      c.appendChild(lejos);
      var acc = el('div', 'pase-acciones');
      acc.appendChild(boton(t('paseAyuda'), 'pase-btn', function () { T.ayuda = true; repintarTesoro(); }));
      acc.appendChild(boton(t('paseEstoyAqui'), 'pase-btn oro', function () { comprobarAqui(i); }));
      if (!T.rendida) acc.appendChild(boton(t('paseRendirse'), 'pase-btn', function () { T.rendida = true; pintar(); }));
      else {
        var a = el('a', 'pase-btn', '↗ ' + p.nombre);
        a.href = urlComoLlegar(p.lat, p.lng, 'w'); a.target = '_blank'; a.rel = 'noopener'; acc.appendChild(a);
      }
      c.appendChild(acc);
    }
    if (hechas.length) {
      var ul = el('ul', 'pase-hechas');
      TESORO.paradas.forEach(function (x) { if (hechas.indexOf(x.id) >= 0) ul.appendChild(el('li', null, '✓ ' + x.nombre)); });
      c.appendChild(ul);
      if (i >= 0) c.appendChild(boton(t('paseTesoroOtraVez'), 'pase-btn pase-discreto', reiniciarTesoro));
    }
    c.appendChild(el('p', 'pase-nota pase-creditos', t('paseTesoroFuentes')));
    repintarTesoro();
  }
  function finalTesoro(n) {
    var s = el('section', 'pase-caja pase-final');
    s.appendChild(el('h3', null, t('paseTesoroFin', { n: n })));
    s.appendChild(boton(t('paseTesoroOtraVez'), 'pase-btn', reiniciarTesoro));
    return s;
  }
  function reiniciarTesoro() { borrarTesoro(); var T = S.tes; if (T) { T.recien = null; T.ayuda = false; T.rendida = false; T.ultD = null; T.tend = 0; T.msg = ''; } pintar(); }
  function repintarTesoro() {
    var T = S.tes;
    if (!S.abierto) { avisar('tesoro'); return; }
    if (!T || !T.ui) return;
    var hechas = leerTesoro(), i = primeraPendiente(hechas), U = T.ui, txt = '';
    if (T.recien === null && i >= 0) {
      var p = TESORO.paradas[i];
      if (T.gpsNo) txt = t(window.TGO_NATIVO ? 'paseGpsTesoroApp' : 'paseGpsTesoro');
      else if (!T.pos) txt = T.msg || (T.calla ? '' : t('paseEsperaGps'));
      else {
        var d = distGC(T.pos, p), lejos = distGC(T.pos, TESORO.centro);
        if (U.dist) U.dist.textContent = t('paseFalta', { d: distTxt(d) }) + (T.tend ? ' · ' + t(T.tend > 0 ? 'paseCerca' : 'paseLejos') : '');
        if (T.pos.acc > MARGEN_TESORO) txt = t('paseTesoroImprecisa', { m: distTxt(T.pos.acc) });
        if (T.ayuda) txt = (txt ? txt + ' ' : '') + t('paseAyudaTxt', { r: haciaTxt(rumbo(T.pos, p)), d: distTxt(d) });
        if (T.msg) txt = T.msg + (txt ? ' ' + txt : '');
        U.lejos.textContent = '';
        U.lejos.hidden = lejos <= LEJOS_TESORO;
        if (!U.lejos.hidden) {
          U.lejos.appendChild(el('p', null, t('paseTesoroLejos', { d: distTxt(lejos) })));
          var a = el('a', 'pase-btn', t('paseLlegarGarachico'));
          a.href = urlComoLlegar(TESORO.centro.lat, TESORO.centro.lng, 'd'); a.target = '_blank'; a.rel = 'noopener';
          U.lejos.appendChild(a);
        }
      }
    }
    U.estado.textContent = txt;
    U.estado.hidden = !txt;
  }
  function encontrar(i) {
    var T = S.tes, hechas = leerTesoro(), x = TESORO.paradas[i];
    if (hechas.indexOf(x.id) < 0) hechas.push(x.id);
    guardarTesoro(hechas);
    T.recien = i; T.ayuda = false; T.rendida = false; T.ultD = null; T.tend = 0; T.msg = '';
    try { if (navigator.vibrate) navigator.vibrate([60, 60, 120]); } catch (e) {}
    pintar();
  }
  /* a unos pasos (RADIO_TESORO, mas el margen del GPS hasta 30 m) y con el GPS fino */
  function alPosTesoro(pos) {
    var T = S.tes;
    if (!T) return;
    T.pos = pos; T.posT = Date.now(); T.gpsNo = false;
    var i = primeraPendiente(leerTesoro());
    if (i >= 0 && T.recien === null) {
      var d = distGC(pos, TESORO.paradas[i]);
      if (T.ultD === null) T.ultD = d;
      else if (Math.abs(d - T.ultD) >= 8) { T.tend = d < T.ultD ? 1 : -1; T.ultD = d; }
      if (pos.acc <= MARGEN_TESORO && d <= RADIO_TESORO + Math.min(pos.acc, 30)) { encontrar(i); return; }
    }
    repintarTesoro();
  }
  function alErrorTesoro(e) { var T = S.tes; if (!T) return; if (e && e.code === 1) T.gpsNo = true; repintarTesoro(); }
  /* «Estoy aquí»: con la ultima posicion, si es de hace menos de 10 s, o con una nueva; y con un
     poco mas de margen que la vigilancia */
  function comprobarAqui(i) {
    var T = S.tes;
    if (!T) return;
    var decidir = function (pos) {
      T.pos = pos; T.msg = '';
      var d = distGC(pos, TESORO.paradas[i]);
      if (pos.acc <= MARGEN_TESORO * 1.5 && d <= RADIO_TESORO + Math.min(pos.acc, 50)) { encontrar(i); return; }
      T.msg = t('paseAunNo', { d: distTxt(d) });
      repintarTesoro();
    };
    if (T.pos && T.posT && Date.now() - T.posT < 10000) { decidir(T.pos); return; }
    if (!navigator.geolocation) return;
    T.msg = t('paseEsperaGps'); repintarTesoro();
    try {
      navigator.geolocation.getCurrentPosition(function (p) {
        if (S.tes !== T) return;
        T.posT = Date.now();
        decidir({ lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy || 9999 });
      }, function (e) { if (S.tes !== T) return; T.msg = ''; alErrorTesoro(e); }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 12000 });
    } catch (e) { T.msg = ''; }
  }
  function pararTesoro() { var T = S.tes; if (!T) return; dejarDeVigilar(T.gps); S.tes = null; }

  /* ── ARRANQUE ───────────────────────────────────────────────────── */
  window.addEventListener('popstate', alAtras);
  /* Escape: un paso atras, si el «Pase» es lo de arriba. Lo que se abre encima tiene el suyo
     («¿Qué estoy viendo?», «Antes de salir», el SOS, la privacidad, la cuenta), y el pasaporte de
     debajo deja pasar este (fichaEncima, en modulos/perfil.js) */
  function hayEncima() {
    try { if (window.TG_HORIZONTE && TG_HORIZONTE.abierto()) return true; } catch (e) {}
    var ids = ['antes-panel', 'sos-panel'];
    for (var i = 0; i < ids.length; i++) { var x = $(ids[i]); if (x && !x.hidden) return true; }
    var pp = $('privacy-panel'), m = $('auth-modal-backdrop');
    return !!((pp && pp.classList.contains('open')) || (m && m.classList.contains('show')));
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !S.abierto || e.defaultPrevented || hayEncima()) return;
    e.preventDefault(); atras();
  });
  /* al volver a la app: la pantalla encendida otra vez; en la app de iPhone, lo que el plugin conto
     mientras tanto (con la pantalla apagada la pagina esta parada) */
  document.addEventListener('visibilitychange', function () {
    var M = S.marcha;
    if (document.hidden) { if (M) guardarMarcha(); return; }
    if (!M || M.fin) return;
    if (M.nativa) { try { plugin().estado().then(trasNativo(M), function () {}); } catch (e) {} return; }
    LOCK = null; despierto(true);
  });
  (function () { var b = $('pase-atras'); if (b) b.addEventListener('click', atras); })();
  /* otro idioma: la pantalla, y en la app de iPhone las frases del plugin */
  try {
    TG_IDIOMA.registrar('«Pase de viaje»', function () {
      if (S.abierto) { S.mantener = true; pintar(); S.mantener = false; }
      var M = S.marcha;
      if (M && M.nativa && !M.fin) { try { plugin().frases(frasesNativas(M)).then(function () {}, function () {}); } catch (e) {} }
    });
  } catch (e) {}

  /* Para index.html (abrirPase), para modulos/horizonte.js (la leyenda de «¿Qué estoy viendo?»: leyenda y
     texto) y para tools/probar_pase.js */
  window.TG_PASE = {
    abrir: abrir, cerrar: cerrar, abierto: function () { return S.abierto; }, filas: PASE_UI,
    leyenda: leyenda, texto: function (k, v) { return t(k, v); }, soltar: soltar, vista: function () { return S.abierto ? arriba() : null; },
    /* el motor, para las paginas de los tres modos (modulos/modos-viaje.js) */
    motor: {
      escuchar: function (f) { OTRA = f; }, rutas: RUTAS, ruta: rutaPorId, paradas: paradasDe, medidas: function (r) { var P = paradasDe(r); return medidas(r, P, leerTrazado(r, P)); }, trazado: trazadoDe, pedirTrazado: pedirTrazado,
      nombre: nombre, texto: textoLugar, aviso: avisoTxt, dist: distGC, falta: function () { return S.marcha ? loQueFalta(S.marcha) : null; }, distTxt: distTxt, durTxt: durTxt, comoLlegar: urlComoLlegar, como: COMO, variante: variante, contorno: CONTORNO,
      marcha: function () { return S.marcha; }, medias: leerMarcha, empezar: empezar, seguir: seguirRuta, reanudar: reanudar, aqui: aquiMarcha, contar: contarParada, saltar: saltar, vozSi: vozMarcha, repetir: repetirMarcha, dejar: pararMarcha,
      terminar: function () { terminarMarcha(); pararMarcha(); }, olvidar: olvidarMarcha, sinLuz: function () { return !!S.sinLock; }, apagada: apagada,
      partes: partesDe, leer: leerParada, decir: decir, callar: callar, hayVoz: hayVozPara, pausa: pausarVoz, sigue: seguirVoz, voz: function () { return { habla: VOZ.activo, pausa: !!VOZ.pausa, k: VOZ.pausa ? VOZ.pausa.k : VOZ.k, cola: VOZ.pausa ? VOZ.pausa.cola : VOZ.cola }; },
      tesoro: TESORO, tes: function () { return S.tes; }, hechas: leerTesoro, pista: function () { return primeraPendiente(leerTesoro()); }, entrarTesoro: entrarTesoro, mirarTesoro: mirarTesoro, dejarTesoro: pararTesoro, comprobar: comprobarAqui, reiniciar: reiniciarTesoro,
      rumboTxt: function (a, b) { return haciaTxt(rumbo(a, b)); }, margen: MARGEN_TESORO, lejos: LEJOS_TESORO
    },
    _prueba: {
      como: COMO, aqui: aquiMarcha, saltar: saltar, alErrorMarcha: alErrorMarcha, nuevaMarcha: nuevaMarcha,
      nativa: nativa, apagada: apagada, frasesNativas: frasesNativas,
      rutas: RUTAS, tesoro: TESORO, contorno: CONTORNO, estado: function () { return S; }, paradasDe: paradasDe, textoLugar: textoLugar,
      leerTesoro: leerTesoro, borrarTesoro: borrarTesoro, leerTrazado: leerTrazado, pedirTrazado: pedirTrazado, distGC: distGC,
      alPosMarcha: alPosMarcha, alPosTesoro: alPosTesoro, frases: frases, leerMarcha: leerMarcha, guardarMarcha: guardarMarcha, num: num, distTxt: distTxt, durTxt: durTxt, radio: RADIO_PARADA, radioTesoro: RADIO_TESORO
    }
  };
})();
