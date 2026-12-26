/* modulos/modos-sos.js — LOS TRES MODOS, CUARTO TROZO: el SOS (nota 162, 26 de diciembre de 2026). La seccion 13 del diseño V9 de
   Jerome.

   QUE ES. Las paginas de «Ayuda», en el panel y con la pila de modulos/modos-hoy.js: «atras» vuelve a donde se estaba.
     Emergencias   sos: el 112, donde estoy, compartir, las guias, «¿Qué ha pasado?» y mas ayuda
     Las guias     guias · grupo · indice (las 25, con busqueda) · guia (con indice, y en voz alta) · prep (la mochila y lo demas)
     La posicion   donde (se afina mientras se mira) · enviar (se ve el mensaje antes de mandarlo)
     Pedir ayuda   pedir (una frase en español, en grande y en voz alta) · senales (luz y pitido)
     A quien       urgencias (abiertas 24 horas, por distancia) · telefonos
   Y tres capas que ocupan la pantalla entera, y siguen aunque se gire el movil: el ritmo de las compresiones, la señal de socorro y
   la frase en grande.
   El panel de siempre (#sos-panel) no cambia. Es el que hay sin modo, en pantallas grandes, con el movil tumbado y si este fichero
   no ha llegado; al girar el movil se pasa del uno al otro con la misma guia.

   LA REGLA. En todas las paginas el 112 esta a un toque: la tarjeta, o el boton rojo de abajo. tools/probar_modos_sos.js la mira.

   DE DONDE SALE CADA COSA. Las guias, los telefonos, los enlaces, las fuentes y la mochila son los de modulos/emergencias.js (TG_SOS),
   palabra por palabra: aqui no hay ningun consejo medico ni de proteccion civil escrito aparte. Ademas:
     · lo que pregunta el 112: 112canarias.com, «Cómo funciona» (la fuente «como112» de TG_SOS);
     · el movil que manda solo su posicion (AML) y el chat que traduce: 112canarias.com, «Salas operativas»;
     · el ritmo: 110 por minuto, dentro de las 100 a 120 de la guia de primeros auxilios (ERC 2025 y Resuscitation Council UK). La
       pausa de las dos insuflaciones, menos de diez segundos, y el relevo cada dos minutos: MedlinePlus;
     · la señal de socorro en la montaña (seis en un minuto y un minuto de espera; contestan tres) y los brazos en Y para el
       helicoptero: Rescate en Montaña de Croacia (HGSS).

   LO QUE SE GUARDA. Nada nuevo: la mochila, donde siempre (tenerife.mochila). La posicion se mide cuando se pide, o sola si el
   permiso ya estaba dado; no se guarda, y no sale del movil si no la manda quien lo lleva. */
(function () {
  'use strict';
  var M = window.TG_MODOS, U = M && M.util, G = M && M.dia && M.dia.piezas, Z = M && M.hoy && M.hoy.piezas;
  if (!U || !G || !Z || M.sos) return;
  var D = document, H = D.documentElement, h = U.h, bt = U.bt, ic = U.ic, T = U.T, S = U.S, ICO = U.ICO, PINTA = Z.PINTA, abrir = M.hoy.abrir, ver = M.hoy.ver, repintar = M.hoy.repintar, pintar = Z.pintar, conSos = Z.conSos;
  var intro = G.intro, ops = G.ops, chips = G.chips, pie = G.pie, nota = G.nota, hoja = G.hoja, guion = G.guion, X = G.X, fila = Z.fila, lista = Z.lista, estado = Z.estado, h2 = Z.h2, ayuda = Z.ayuda, espera = Z.espera, punto1 = Z.punto1;
  var MODOS_SOS_UI = {
    "msAyuda": {"es": "Ayuda", "en": "Help", "fr": "Aide", "de": "Hilfe", "it": "Aiuto", "nl": "Hulp", "zh": "求助", "zht": "求助", "bg": "Помощ", "pl": "Pomoc", "ro": "Ajutor"},
    "msLlamarEm": {"es": "Llamar a emergencias", "en": "Call emergency services", "fr": "Appeler les secours", "de": "Den Notruf wählen", "it": "Chiamare i soccorsi", "nl": "Het alarmnummer bellen", "zh": "拨打紧急求助电话", "zht": "撥打緊急求助電話", "bg": "Обадете се на спешния номер", "pl": "Zadzwoń na numer alarmowy", "ro": "Sunați la numărul de urgență"},
    "msSosX": {"es": "Si hay peligro, llame. Después, aquí tiene qué hacer y cómo decir dónde está.", "en": "If there is danger, call. Then see here what to do and how to say where you are.", "fr": "En cas de danger, appelez. Ensuite, voyez ici quoi faire et comment dire où vous êtes.", "de": "Bei Gefahr zuerst anrufen. Danach sehen Sie hier, was zu tun ist und wie Sie sagen, wo Sie sind.", "it": "Se c’è pericolo, chiami. Poi qui trova cosa fare e come dire dove si trova.", "nl": "Bel bij gevaar eerst. Daarna ziet u hier wat u moet doen en hoe u zegt waar u bent.", "zh": "如有危险，请先打电话。然后在这里查看该怎么做，以及怎样说明您的位置。", "zht": "如有危險，請先打電話。然後在這裡查看該怎麼做，以及怎樣說明您的位置。", "bg": "Ако има опасност, първо се обадете. После тук ще видите какво да правите и как да кажете къде сте.", "pl": "W razie zagrożenia najpierw telefon. Potem tutaj widać, co robić i jak opisać miejsce, w którym się jest.", "ro": "Dacă este pericol, sunați mai întâi. Apoi vedeți aici ce să faceți și cum să spuneți unde sunteți."},
    "msQuePasa": {"es": "¿Qué ha pasado?", "en": "What has happened?", "fr": "Que s’est-il passé ?", "de": "Was ist passiert?", "it": "Che cosa è successo?", "nl": "Wat is er gebeurd?", "zh": "发生了什么？", "zht": "發生了什麼？", "bg": "Какво се случи?", "pl": "Co się stało?", "ro": "Ce s-a întâmplat?"},
    "msNoRespira": {"es": "No respira", "en": "Not breathing", "fr": "Ne respire pas", "de": "Atmet nicht", "it": "Non respira", "nl": "Ademt niet", "zh": "没有呼吸", "zht": "沒有呼吸", "bg": "Не диша", "pl": "Nie oddycha", "ro": "Nu respiră"},
    "msAtraganta": {"es": "Se atraganta", "en": "Choking", "fr": "S’étouffe", "de": "Verschluckt sich", "it": "Soffoca", "nl": "Verslikt zich", "zh": "噎住了", "zht": "噎住了", "bg": "Задавя се", "pl": "Dławi się", "ro": "Se îneacă cu ceva"},
    "msAhoga": {"es": "Se ahoga en el agua", "en": "Drowning", "fr": "Se noie", "de": "Ertrinkt", "it": "Annega", "nl": "Verdrinkt", "zh": "溺水", "zht": "溺水", "bg": "Дави се във водата", "pl": "Tonie", "ro": "Se îneacă în apă"},
    "msCorazon": {"es": "Infarto o ictus", "en": "Heart attack or stroke", "fr": "Infarctus ou AVC", "de": "Herzinfarkt oder Schlaganfall", "it": "Infarto o ictus", "nl": "Hartinfarct of beroerte", "zh": "心梗或中风", "zht": "心肌梗塞或中風", "bg": "Инфаркт или инсулт", "pl": "Zawał lub udar", "ro": "Infarct sau AVC"},
    "msSangra": {"es": "Sangra mucho", "en": "Heavy bleeding", "fr": "Saigne beaucoup", "de": "Blutet stark", "it": "Sanguina molto", "nl": "Bloedt hevig", "zh": "大量出血", "zht": "大量出血", "bg": "Силно кървене", "pl": "Mocno krwawi", "ro": "Sângerează mult"},
    "msQuema": {"es": "Quemadura", "en": "Burn", "fr": "Brûlure", "de": "Verbrennung", "it": "Ustione", "nl": "Brandwond", "zh": "烧烫伤", "zht": "燒燙傷", "bg": "Изгаряне", "pl": "Oparzenie", "ro": "Arsură"},
    "msMedusa": {"es": "Medusa", "en": "Jellyfish", "fr": "Méduse", "de": "Qualle", "it": "Medusa", "nl": "Kwal", "zh": "水母蜇伤", "zht": "水母螫傷", "bg": "Медуза", "pl": "Meduza", "ro": "Meduză"},
    "msPerdido": {"es": "Me he perdido", "en": "I’m lost", "fr": "J’ai perdu mon chemin", "de": "Ich habe mich verlaufen", "it": "Ho perso la strada", "nl": "Ik ben verdwaald", "zh": "迷路了", "zht": "迷路了", "bg": "Изгубих се", "pl": "Nie wiem, gdzie jestem", "ro": "M-am rătăcit"},
    "msFuego": {"es": "Hay fuego", "en": "There’s a fire", "fr": "Il y a le feu", "de": "Es brennt", "it": "C’è un incendio", "nl": "Er is brand", "zh": "着火了", "zht": "失火了", "bg": "Има пожар", "pl": "Pali się", "ro": "Este un incendiu"},
    "msDonde": {"es": "Dónde estoy", "en": "Where I am", "fr": "Où je suis", "de": "Wo ich bin", "it": "Dove sono", "nl": "Waar ik ben", "zh": "我在哪里", "zht": "我在哪裡", "bg": "Къде съм", "pl": "Gdzie jestem", "ro": "Unde sunt"},
    "msVerPos": {"es": "Mostrar posición", "en": "Show my position", "fr": "Afficher ma position", "de": "Position anzeigen", "it": "Mostrare la posizione", "nl": "Positie tonen", "zh": "显示位置", "zht": "顯示位置", "bg": "Покажете местоположението", "pl": "Pokaż położenie", "ro": "Arătați poziția"},
    "msCompartir": {"es": "Compartir mi ubicación", "en": "Share my location", "fr": "Partager ma position", "de": "Meinen Standort teilen", "it": "Condividere la mia posizione", "nl": "Mijn locatie delen", "zh": "分享我的位置", "zht": "分享我的位置", "bg": "Споделете местоположението си", "pl": "Udostępnij położenie", "ro": "Trimiteți locația"},
    "msAQuien": {"es": "Elegir a quién enviarla", "en": "Choose who to send it to", "fr": "Choisir à qui l’envoyer", "de": "Wählen, wer ihn bekommt", "it": "Scegliere a chi inviarla", "nl": "Kiezen naar wie u die stuurt", "zh": "选择发送给谁", "zht": "選擇傳送給誰", "bg": "Изберете на кого да го изпратите", "pl": "Wybierz odbiorcę", "ro": "Alegeți cui o trimiteți"},
    "msGuias": {"es": "Guías de emergencia", "en": "Emergency guides", "fr": "Guides d’urgence", "de": "Notfall-Ratgeber", "it": "Guide per le emergenze", "nl": "Gidsen voor noodgevallen", "zh": "应急指南", "zht": "應急指南", "bg": "Ръководства за спешни случаи", "pl": "Poradniki na wypadek zagrożenia", "ro": "Ghiduri de urgență"},
    "msPorSit": {"es": "Consultar por situación", "en": "Look up by situation", "fr": "Consulter par situation", "de": "Nach Situation nachsehen", "it": "Consultare per situazione", "nl": "Opzoeken per situatie", "zh": "按情况查看", "zht": "依情況查看", "bg": "Търсете според случая", "pl": "Sprawdź według sytuacji", "ro": "Căutați după situație"},
    "msAbrirGuias": {"es": "Abrir las guías", "en": "Open the guides", "fr": "Ouvrir les guides", "de": "Ratgeber öffnen", "it": "Aprire le guide", "nl": "De gidsen openen", "zh": "打开指南", "zht": "開啟指南", "bg": "Отворете ръководствата", "pl": "Otwórz poradniki", "ro": "Deschideți ghidurile"},
    "msMas": {"es": "Más ayuda", "en": "More help", "fr": "Plus d’aide", "de": "Weitere Hilfe", "it": "Altro aiuto", "nl": "Meer hulp", "zh": "更多帮助", "zht": "更多幫助", "bg": "Още помощ", "pl": "Więcej pomocy", "ro": "Mai mult ajutor"},
    "msPedir": {"es": "Pedir ayuda a alguien", "en": "Ask someone for help", "fr": "Demander de l’aide à quelqu’un", "de": "Jemanden um Hilfe bitten", "it": "Chiedere aiuto a qualcuno", "nl": "Iemand om hulp vragen", "zh": "向身边的人求助", "zht": "向身邊的人求助", "bg": "Помолете някого за помощ", "pl": "Poproś kogoś o pomoc", "ro": "Cereți ajutorul cuiva"},
    "msPedirS": {"es": "Un mensaje en español, en grande", "en": "A message in Spanish, in large print", "fr": "Un message en espagnol, en grand", "de": "Eine Nachricht auf Spanisch, groß", "it": "Un messaggio in spagnolo, in grande", "nl": "Een bericht in het Spaans, groot", "zh": "大字显示的西班牙语信息", "zht": "大字顯示的西班牙語訊息", "bg": "Съобщение на испански с едри букви", "pl": "Wiadomość po hiszpańsku, dużą czcionką", "ro": "Un mesaj în spaniolă, cu litere mari"},
    "msUrg": {"es": "Urgencias más cercanas", "en": "Nearest emergency rooms", "fr": "Urgences les plus proches", "de": "Nächste Notaufnahmen", "it": "Pronto soccorso più vicini", "nl": "Spoedposten in de buurt", "zh": "最近的急诊", "zht": "最近的急診", "bg": "Най-близка спешна помощ", "pl": "Najbliższe oddziały ratunkowe", "ro": "Cele mai apropiate urgențe"},
    "msUrgS": {"es": "Hospitales y centros abiertos 24 horas", "en": "Hospitals and centres open 24 hours", "fr": "Hôpitaux et centres ouverts 24 heures", "de": "Krankenhäuser und Zentren, 24 Stunden geöffnet", "it": "Ospedali e centri aperti 24 ore", "nl": "Ziekenhuizen en centra, 24 uur open", "zh": "24 小时开放的医院和卫生中心", "zht": "24 小時開放的醫院和衛生中心", "bg": "Болници и центрове, отворени 24 часа", "pl": "Szpitale i przychodnie czynne 24 godziny", "ro": "Spitale și centre deschise 24 de ore"},
    "msTels": {"es": "Otros teléfonos", "en": "Other phone numbers", "fr": "Autres numéros", "de": "Weitere Telefonnummern", "it": "Altri numeri", "nl": "Andere telefoonnummers", "zh": "其他电话", "zht": "其他電話", "bg": "Други телефони", "pl": "Inne numery", "ro": "Alte numere de telefon"},
    "msTelsS": {"es": "Información, rescate en el mar e intoxicaciones", "en": "Information, sea rescue and poisoning", "fr": "Informations, sauvetage en mer et intoxications", "de": "Auskunft, Seenotrettung und Vergiftungen", "it": "Informazioni, soccorso in mare e avvelenamenti", "nl": "Informatie, redding op zee en vergiftiging", "zh": "咨询、海上救援和中毒", "zht": "諮詢、海上救援和中毒", "bg": "Информация, спасяване в морето и отравяния", "pl": "Informacja, ratownictwo morskie i zatrucia", "ro": "Informații, salvare pe mare și intoxicații"},
    "msSenal": {"es": "Señales de socorro", "en": "Distress signals", "fr": "Signaux de détresse", "de": "Notsignale", "it": "Segnali di soccorso", "nl": "Noodsignalen", "zh": "求救信号", "zht": "求救訊號", "bg": "Сигнали за помощ", "pl": "Sygnały ratunkowe", "ro": "Semnale de ajutor"},
    "msSenalS": {"es": "Luz y silbato para que le encuentren", "en": "Light and whistle so you can be found", "fr": "Lumière et sifflet pour qu’on vous trouve", "de": "Licht und Pfiff, damit man Sie findet", "it": "Luce e fischio per farsi trovare", "nl": "Licht en fluitje zodat men u vindt", "zh": "用灯光和哨声让人找到您", "zht": "用燈光和哨聲讓人找到您", "bg": "Светлина и свирка, за да ви намерят", "pl": "Światło i gwizdek, by ułatwić odnalezienie", "ro": "Lumină și fluier, ca să vă găsească"},
    "msPrepS": {"es": "Mochila, plan familiar y avisos en el móvil", "en": "Emergency bag, family plan and phone alerts", "fr": "Sac d’urgence, plan familial et alertes sur le téléphone", "de": "Notfallrucksack, Familienplan und Warnungen auf dem Handy", "it": "Zaino di emergenza, piano familiare e avvisi sul telefono", "nl": "Noodrugzak, gezinsplan en meldingen op uw telefoon", "zh": "应急背包、家庭计划和手机警报", "zht": "緊急避難包、家庭計畫和手機警報", "bg": "Аварийна раница, семеен план и известия на телефона", "pl": "Plecak ewakuacyjny, plan rodzinny i alerty w telefonie", "ro": "Rucsac de urgență, plan de familie și alerte pe telefon"},
    "msGuiasX": {"es": "Elija qué pasa. Cada guía dice qué hacer y de dónde sale.", "en": "Choose what is happening. Each guide says what to do and where it comes from.", "fr": "Choisissez ce qui se passe. Chaque guide dit quoi faire et d’où cela vient.", "de": "Wählen Sie, was los ist. Jeder Ratgeber sagt, was zu tun ist und woher es stammt.", "it": "Scelga che cosa succede. Ogni guida dice cosa fare e da dove viene.", "nl": "Kies wat er aan de hand is. Elke gids zegt wat u moet doen en waar het vandaan komt.", "zh": "请选择发生的情况。每份指南都说明该怎么做以及信息来源。", "zht": "請選擇發生的情況。每份指南都說明該怎麼做以及資訊來源。", "bg": "Изберете какво се случва. Всяко ръководство казва какво да правите и откъде е информацията.", "pl": "Wystarczy wybrać, co się dzieje. Każdy poradnik mówi, co robić i skąd pochodzą zalecenia.", "ro": "Alegeți ce se întâmplă. Fiecare ghid spune ce să faceți și de unde provine."},
    "msVolcan": {"es": "Volcán", "en": "Volcano", "fr": "Volcan", "de": "Vulkan", "it": "Vulcano", "nl": "Vulkaan", "zh": "火山", "zht": "火山", "bg": "Вулкан", "pl": "Wulkan", "ro": "Vulcan"},
    "msSismos": {"es": "Terremotos", "en": "Earthquakes", "fr": "Séismes", "de": "Erdbeben", "it": "Terremoti", "nl": "Aardbevingen", "zh": "地震", "zht": "地震", "bg": "Земетресения", "pl": "Trzęsienia ziemi", "ro": "Cutremure"},
    "msIncendios": {"es": "Incendios", "en": "Fires", "fr": "Incendies", "de": "Brände", "it": "Incendi", "nl": "Branden", "zh": "火灾", "zht": "火災", "bg": "Пожари", "pl": "Pożary", "ro": "Incendii"},
    "msLluvias": {"es": "Lluvias", "en": "Heavy rain", "fr": "Fortes pluies", "de": "Starkregen", "it": "Piogge", "nl": "Zware regen", "zh": "暴雨", "zht": "暴雨", "bg": "Проливен дъжд", "pl": "Ulewy", "ro": "Ploi puternice"},
    "msMarMonte": {"es": "Mar y montaña", "en": "Sea and mountains", "fr": "Mer et montagne", "de": "Meer und Berge", "it": "Mare e montagna", "nl": "Zee en bergen", "zh": "海边和山区", "zht": "海邊和山區", "bg": "Море и планина", "pl": "Morze i góry", "ro": "Mare și munte"},
    "msMarMonteS": {"es": "Costa, senderos y rescate", "en": "Coast, trails and rescue", "fr": "Côte, sentiers et sauvetage", "de": "Küste, Wanderwege und Rettung", "it": "Costa, sentieri e soccorso", "nl": "Kust, wandelpaden en redding", "zh": "海岸、步道和救援", "zht": "海岸、步道和救援", "bg": "Бряг, пътеки и спасяване", "pl": "Wybrzeże, szlaki i ratunek", "ro": "Coastă, trasee și salvare"},
    "msCalor": {"es": "Calor, viento y calima", "en": "Heat, wind and calima", "fr": "Chaleur, vent et calima", "de": "Hitze, Wind und Calima", "it": "Caldo, vento e calima", "nl": "Hitte, wind en calima", "zh": "高温、大风和沙尘", "zht": "高溫、大風和沙塵", "bg": "Горещини, вятър и калима", "pl": "Upał, wiatr i kalima", "ro": "Căldură, vânt și calima"},
    "msCalorS": {"es": "Fenómenos meteorológicos", "en": "Weather events", "fr": "Phénomènes météo", "de": "Wetterereignisse", "it": "Fenomeni meteorologici", "nl": "Weersverschijnselen", "zh": "天气现象", "zht": "天氣現象", "bg": "Метеорологични явления", "pl": "Zjawiska pogodowe", "ro": "Fenomene meteorologice"},
    "msAuxS": {"es": "Reanimación, atragantamiento y quemaduras", "en": "CPR, choking and burns", "fr": "Réanimation, étouffement et brûlures", "de": "Wiederbelebung, Verschlucken und Verbrennungen", "it": "Rianimazione, soffocamento e ustioni", "nl": "Reanimatie, verslikking en brandwonden", "zh": "心肺复苏、噎住和烧烫伤", "zht": "心肺復甦、噎住和燒燙傷", "bg": "Реанимация, задавяне и изгаряния", "pl": "Resuscytacja, zadławienie i oparzenia", "ro": "Resuscitare, înec cu un corp străin și arsuri"},
    "msOtras": {"es": "Otras situaciones", "en": "Other situations", "fr": "Autres situations", "de": "Andere Situationen", "it": "Altre situazioni", "nl": "Andere situaties", "zh": "其他情况", "zht": "其他情況", "bg": "Други случаи", "pl": "Inne sytuacje", "ro": "Alte situații"},
    "msOtrasS": {"es": "Evacuación, apagón y aglomeraciones", "en": "Evacuation, power cuts and crowds", "fr": "Évacuation, panne de courant et foules", "de": "Evakuierung, Stromausfall und Menschenmengen", "it": "Evacuazione, blackout e folla", "nl": "Evacuatie, stroomuitval en drukte", "zh": "疏散、停电和人群拥挤", "zht": "疏散、停電和人群擁擠", "bg": "Евакуация, спиране на тока и тълпи", "pl": "Ewakuacja, brak prądu i tłumy", "ro": "Evacuare, pană de curent și aglomerații"},
    "msVerTodas": {"es": "Ver todas las guías", "en": "See all the guides", "fr": "Voir tous les guides", "de": "Alle Ratgeber ansehen", "it": "Vedere tutte le guide", "nl": "Alle gidsen bekijken", "zh": "查看全部指南", "zht": "查看全部指南", "bg": "Вижте всички ръководства", "pl": "Zobacz wszystkie poradniki", "ro": "Vedeți toate ghidurile"},
    "msTodas": {"es": "Todas las guías", "en": "All the guides", "fr": "Tous les guides", "de": "Alle Ratgeber", "it": "Tutte le guide", "nl": "Alle gidsen", "zh": "全部指南", "zht": "全部指南", "bg": "Всички ръководства", "pl": "Wszystkie poradniki", "ro": "Toate ghidurile"},
    "msTodasX": {"es": "Busque una palabra: medusa, humo, niño…", "en": "Search for a word: jellyfish, smoke, child…", "fr": "Cherchez un mot : méduse, fumée, enfant…", "de": "Suchen Sie ein Wort: Qualle, Rauch, Kind…", "it": "Cerchi una parola: medusa, fumo, bambino…", "nl": "Zoek een woord: kwal, rook, kind…", "zh": "搜索一个词：水母、烟、孩子……", "zht": "搜尋一個詞：水母、煙、孩子……", "bg": "Потърсете дума: медуза, дим, дете…", "pl": "Można wpisać słowo: meduza, dym, dziecko…", "ro": "Căutați un cuvânt: meduză, fum, copil…"},
    "msBuscarPh": {"es": "Buscar en las guías", "en": "Search the guides", "fr": "Chercher dans les guides", "de": "In den Ratgebern suchen", "it": "Cercare nelle guide", "nl": "Zoeken in de gidsen", "zh": "在指南中搜索", "zht": "在指南中搜尋", "bg": "Търсене в ръководствата", "pl": "Szukaj w poradnikach", "ro": "Căutați în ghiduri"},
    "msNada": {"es": "Ninguna guía lleva esas palabras. Si es una emergencia, llame al 112.", "en": "No guide contains those words. If it is an emergency, call 112.", "fr": "Aucun guide ne contient ces mots. En cas d’urgence, appelez le 112.", "de": "Kein Ratgeber enthält diese Wörter. Rufen Sie im Notfall die 112 an.", "it": "Nessuna guida contiene queste parole. Se è un’emergenza, chiami il 112.", "nl": "Geen enkele gids bevat die woorden. Bel 112 als het een noodgeval is.", "zh": "没有指南包含这些词。如遇紧急情况，请拨打 112。", "zht": "沒有指南包含這些詞。如遇緊急情況，請撥打 112。", "bg": "Никое ръководство не съдържа тези думи. Ако случаят е спешен, обадете се на 112.", "pl": "Żaden poradnik nie zawiera tych słów. W nagłym wypadku trzeba zadzwonić pod 112.", "ro": "Niciun ghid nu conține aceste cuvinte. Dacă este o urgență, sunați la 112."},
    "msEscuchar": {"es": "Escuchar", "en": "Listen", "fr": "Écouter", "de": "Anhören", "it": "Ascoltare", "nl": "Luisteren", "zh": "朗读", "zht": "朗讀", "bg": "Слушайте", "pl": "Posłuchaj", "ro": "Ascultați"},
    "msParar": {"es": "Parar", "en": "Stop", "fr": "Arrêter", "de": "Stoppen", "it": "Fermare", "nl": "Stoppen", "zh": "停止", "zht": "停止", "bg": "Спрете", "pl": "Zatrzymaj", "ro": "Opriți"},
    "msRitmo": {"es": "Marcar el ritmo", "en": "Set the rhythm", "fr": "Donner le rythme", "de": "Den Takt vorgeben", "it": "Dare il ritmo", "nl": "Het ritme aangeven", "zh": "播放按压节奏", "zht": "播放按壓節奏", "bg": "Задайте ритъма", "pl": "Wyznacz rytm", "ro": "Dați ritmul"},
    "msRitmoS": {"es": "{n} compresiones por minuto, con sonido", "en": "{n} compressions a minute, with sound", "fr": "{n} compressions par minute, avec le son", "de": "{n} Kompressionen pro Minute, mit Ton", "it": "{n} compressioni al minuto, con suono", "nl": "{n} borstcompressies per minuut, met geluid", "zh": "每分钟 {n} 次按压，带声音", "zht": "每分鐘 {n} 次按壓，有聲音", "bg": "{n} компресии в минута, със звук", "pl": "{n} uciśnięć na minutę, z dźwiękiem", "ro": "{n} compresii pe minut, cu sunet"},
    "msRitmoT": {"es": "El ritmo de las compresiones", "en": "The rhythm for compressions", "fr": "Le rythme des compressions", "de": "Der Takt für die Herzdruckmassage", "it": "Il ritmo delle compressioni", "nl": "Het ritme van de borstcompressies", "zh": "按压节奏", "zht": "按壓節奏", "bg": "Ритъмът на компресиите", "pl": "Rytm uciśnięć", "ro": "Ritmul compresiilor"},
    "msRitmoX": {"es": "Apriete a cada golpe de sonido y deje que el pecho suba del todo.", "en": "Push on every beat and let the chest come all the way back up.", "fr": "Appuyez à chaque battement et laissez la poitrine remonter complètement.", "de": "Drücken Sie bei jedem Schlag und lassen Sie den Brustkorb ganz zurückkommen.", "it": "Prema a ogni battito e lasci risalire del tutto il torace.", "nl": "Druk bij elke tik en laat de borst helemaal omhoogkomen.", "zh": "每响一声按压一次，并让胸部完全回弹。", "zht": "每響一聲按壓一次，並讓胸部完全回彈。", "bg": "Натискайте при всеки удар и оставяйте гръдния кош да се вдигне докрай.", "pl": "Uciskać przy każdym uderzeniu i pozwolić klatce piersiowej całkowicie się unieść.", "ro": "Apăsați la fiecare bătaie și lăsați pieptul să revină complet."},
    "msPorMin": {"es": "por minuto", "en": "a minute", "fr": "par minute", "de": "pro Minute", "it": "al minuto", "nl": "per minuut", "zh": "次/分钟", "zht": "次/分鐘", "bg": "в минута", "pl": "na minutę", "ro": "pe minut"},
    "msSoloComp": {"es": "Solo compresiones", "en": "Compressions only", "fr": "Compressions seules", "de": "Nur Herzdruckmassage", "it": "Solo compressioni", "nl": "Alleen compressies", "zh": "只做按压", "zht": "只做按壓", "bg": "Само компресии", "pl": "Same uciśnięcia", "ro": "Doar compresii"},
    "msTreinta": {"es": "30 y 2 insuflaciones", "en": "30 and 2 breaths", "fr": "30 et 2 insufflations", "de": "30 und 2 Beatmungen", "it": "30 e 2 insufflazioni", "nl": "30 en 2 beademingen", "zh": "30 次按压加 2 次人工呼吸", "zht": "30 次按壓加 2 次人工呼吸", "bg": "30 и 2 вдишвания", "pl": "30 i 2 oddechy", "ro": "30 și 2 insuflații"},
    "msEmpezar": {"es": "Empezar", "en": "Start", "fr": "Commencer", "de": "Starten", "it": "Iniziare", "nl": "Beginnen", "zh": "开始", "zht": "開始", "bg": "Започнете", "pl": "Zacznij", "ro": "Începeți"},
    "msInsufla": {"es": "Dos insuflaciones", "en": "Two breaths", "fr": "Deux insufflations", "de": "Zwei Beatmungen", "it": "Due insufflazioni", "nl": "Twee beademingen", "zh": "两次人工呼吸", "zht": "兩次人工呼吸", "bg": "Две вдишвания", "pl": "Dwa oddechy ratownicze", "ro": "Două insuflații"},
    "msInsuflaX": {"es": "En menos de diez segundos, y siga.", "en": "In under ten seconds, then carry on.", "fr": "En moins de dix secondes, puis continuez.", "de": "In weniger als zehn Sekunden, dann weiter.", "it": "In meno di dieci secondi, poi continui.", "nl": "In minder dan tien seconden, en ga door.", "zh": "十秒之内完成，然后继续。", "zht": "十秒之內完成，然後繼續。", "bg": "За по-малко от десет секунди и продължете.", "pl": "W mniej niż dziesięć sekund i dalej.", "ro": "În mai puțin de zece secunde, apoi continuați."},
    "msRelevo": {"es": "Si hay alguien más, cámbiense cada dos minutos: cansa mucho.", "en": "If someone else is there, swap every two minutes: it is very tiring.", "fr": "S’il y a quelqu’un d’autre, relayez-vous toutes les deux minutes : c’est très fatigant.", "de": "Ist noch jemand da, wechseln Sie sich alle zwei Minuten ab: Es ist sehr anstrengend.", "it": "Se c’è qualcun altro, alternarsi ogni due minuti: stanca molto.", "nl": "Is er nog iemand, wissel dan elke twee minuten af: het is erg vermoeiend.", "zh": "如果还有别人，每两分钟换一次人：按压很累。", "zht": "如果還有別人，每兩分鐘換一次人：按壓很累。", "bg": "Ако има още някой, сменяйте се на всеки две минути: много е изморително.", "pl": "Gdy jest ktoś jeszcze, warto zmieniać się co dwie minuty: to bardzo męczy.", "ro": "Dacă mai este cineva, schimbați-vă la fiecare două minute: obosește mult."},
    "msCambio": {"es": "Dos minutos: si hay alguien más, cambien", "en": "Two minutes: swap if someone else is there", "fr": "Deux minutes : changez s’il y a quelqu’un d’autre", "de": "Zwei Minuten: jetzt wechseln, falls jemand da ist", "it": "Due minuti: cambio, se c’è qualcun altro", "nl": "Twee minuten: wissel af als er iemand is", "zh": "两分钟了：如果还有别人，请换人", "zht": "兩分鐘了：如果還有別人，請換人", "bg": "Две минути: сменете се, ако има още някой", "pl": "Dwie minuty: zmiana, jeśli ktoś jest obok", "ro": "Două minute: schimbați-vă dacă mai este cineva"},
    "msSinSonido": {"es": "Si no lo oye, suba el volumen y quite el silencio del móvil.", "en": "If you can’t hear it, turn the volume up and take your phone off silent.", "fr": "Si vous n’entendez rien, montez le volume et désactivez le mode silencieux.", "de": "Wenn Sie nichts hören, machen Sie lauter und schalten Sie den Stummmodus aus.", "it": "Se non lo sente, alzi il volume e tolga il silenzioso.", "nl": "Hoort u niets, zet dan het volume hoger en de stille stand uit.", "zh": "如果听不到，请调高音量并关闭静音模式。", "zht": "如果聽不到，請調高音量並關閉靜音模式。", "bg": "Ако не го чувате, усилете звука и изключете безшумния режим.", "pl": "Jeśli nic nie słychać, trzeba zwiększyć głośność i wyłączyć wyciszenie telefonu.", "ro": "Dacă nu se aude, dați volumul mai tare și scoateți telefonul de pe silențios."},
    "msCercaDe": {"es": "Cerca de {l}", "en": "Near {l}", "fr": "Près de {l}", "de": "In der Nähe von {l}", "it": "Vicino a {l}", "nl": "Dicht bij {l}", "zh": "在 {l} 附近", "zht": "在 {l} 附近", "bg": "Близо до {l}", "pl": "W pobliżu: {l}", "ro": "Aproape de {l}"},
    "msLoMas": {"es": "Lo que tiene más cerca", "en": "What is closest to you", "fr": "Ce qui est le plus proche", "de": "Was am nächsten liegt", "it": "Che cosa ha più vicino", "nl": "Wat het dichtst bij u is", "zh": "离您最近的地方", "zht": "離您最近的地方", "bg": "Какво е най-близо до вас", "pl": "Co jest najbliżej", "ro": "Ce este cel mai aproape"},
    "msAlt": {"es": "altitud {a} m", "en": "altitude {a} m", "fr": "altitude {a} m", "de": "Höhe {a} m", "it": "altitudine {a} m", "nl": "hoogte {a} m", "zh": "海拔 {a} 米", "zht": "海拔 {a} 公尺", "bg": "надморска височина {a} м", "pl": "wysokość {a} m", "ro": "altitudine {a} m"},
    "msAfina": {"es": "Afinando la posición…", "en": "Improving the accuracy…", "fr": "La position se précise…", "de": "Die Position wird genauer…", "it": "Sto precisando la posizione…", "nl": "De positie wordt preciezer…", "zh": "正在提高定位精度……", "zht": "正在提高定位精度……", "bg": "Местоположението се уточнява…", "pl": "Trwa ustalanie dokładnej pozycji…", "ro": "Se precizează poziția…"},
    "msFuera": {"es": "Está fuera de Tenerife: aquí tiene sus coordenadas.", "en": "You are outside Tenerife: here are your coordinates.", "fr": "Vous êtes hors de Tenerife : voici vos coordonnées.", "de": "Sie sind außerhalb von Teneriffa: Hier sind Ihre Koordinaten.", "it": "È fuori da Tenerife: ecco le sue coordinate.", "nl": "U bent buiten Tenerife: hier zijn uw coördinaten.", "zh": "您在特内里费岛以外：这是您的坐标。", "zht": "您在特內里費島以外：這是您的座標。", "bg": "Извън Тенерифе сте: ето координатите ви.", "pl": "To miejsce poza Teneryfą: oto współrzędne.", "ro": "Sunteți în afara Tenerifei: iată coordonatele dumneavoastră."},
    "msPreguntan": {"es": "Lo que le va a preguntar el 112", "en": "What 112 will ask you", "fr": "Ce que le 112 va vous demander", "de": "Was die 112 Sie fragt", "it": "Che cosa le chiederà il 112", "nl": "Wat 112 u gaat vragen", "zh": "112 会问您什么", "zht": "112 會問您什麼", "bg": "Какво ще ви попитат на 112", "pl": "O co zapyta dyżurny 112", "ro": "Ce vă va întreba 112"},
    "msPreg1": {"es": "Desde dónde llama.", "en": "Where you are calling from.", "fr": "D’où vous appelez.", "de": "Von wo Sie anrufen.", "it": "Da dove chiama.", "nl": "Vanaf welke plek u belt.", "zh": "您从哪里打来。", "zht": "您從哪裡打來。", "bg": "Откъде се обаждате.", "pl": "Miejsce, z którego się dzwoni.", "ro": "De unde sunați."},
    "msPreg2": {"es": "Qué ha pasado.", "en": "What has happened.", "fr": "Ce qui s’est passé.", "de": "Was passiert ist.", "it": "Che cosa è successo.", "nl": "Wat er is gebeurd.", "zh": "发生了什么事。", "zht": "發生了什麼事。", "bg": "Какво се е случило.", "pl": "Co się stało.", "ro": "Ce s-a întâmplat."},
    "msPreg3": {"es": "Cuántas personas hay afectadas y cómo están.", "en": "How many people are affected and what state they are in.", "fr": "Combien de personnes sont touchées et dans quel état.", "de": "Wie viele Personen betroffen sind und wie es ihnen geht.", "it": "Quante persone sono coinvolte e come stanno.", "nl": "Hoeveel mensen er betrokken zijn en hoe het met hen gaat.", "zh": "有多少人受影响，情况如何。", "zht": "有多少人受影響，情況如何。", "bg": "Колко души са пострадали и как са.", "pl": "Ile osób ucierpiało i w jakim są stanie.", "ro": "Câte persoane sunt afectate și cum se simt."},
    "msPreg4": {"es": "Alguna referencia para llegar.", "en": "Any landmark that helps them find you.", "fr": "Un repère pour vous trouver.", "de": "Ein Merkmal, an dem man Sie findet.", "it": "Un punto di riferimento per arrivare.", "nl": "Een herkenningspunt om er te komen.", "zh": "方便到达的参照物。", "zht": "方便抵達的參照物。", "bg": "Някакъв ориентир, за да стигнат.", "pl": "Punkt orientacyjny ułatwiający dojazd.", "ro": "Un reper ca să ajungă la dumneavoastră."},
    "msPreg5": {"es": "Si ya hay allí algún servicio de emergencias.", "en": "Whether an emergency service is already there.", "fr": "Si des secours sont déjà sur place.", "de": "Ob schon Rettungskräfte da sind.", "it": "Se c’è già un servizio di soccorso sul posto.", "nl": "Of er al een hulpdienst ter plaatse is.", "zh": "现场是否已有救援人员。", "zht": "現場是否已有救援人員。", "bg": "Дали на място вече има спешна служба.", "pl": "Czy jakieś służby są już na miejscu.", "ro": "Dacă a ajuns deja un serviciu de urgență."},
    "msAml": {"es": "Al llamar al 112, muchos móviles envían solos su posición. Téngala a mano por si acaso.", "en": "When you call 112, many phones send your position by themselves. Keep it to hand just in case.", "fr": "Quand vous appelez le 112, beaucoup de téléphones envoient seuls votre position. Gardez-la sous la main au cas où.", "de": "Beim Anruf der 112 übermitteln viele Handys Ihre Position von selbst. Halten Sie sie trotzdem bereit.", "it": "Quando chiama il 112, molti telefoni inviano da soli la posizione. La tenga comunque a portata di mano.", "nl": "Als u 112 belt, sturen veel telefoons uw positie vanzelf mee. Houd die toch bij de hand.", "zh": "拨打 112 时，许多手机会自动发送您的位置。请把坐标留在手边以防万一。", "zht": "撥打 112 時，許多手機會自動傳送您的位置。請把座標留在手邊以防萬一。", "bg": "При обаждане на 112 много телефони сами изпращат местоположението. Дръжте го под ръка за всеки случай.", "pl": "Przy połączeniu z 112 wiele telefonów samo wysyła pozycję. Na wszelki wypadek warto mieć ją pod ręką.", "ro": "Când sunați la 112, multe telefoane trimit singure poziția. Păstrați-o la îndemână pentru orice eventualitate."},
    "msFte112": {"es": "Fuente: 112 Canarias", "en": "Source: 112 Canarias", "fr": "Source : 112 Canarias", "de": "Quelle: 112 Canarias", "it": "Fonte: 112 Canarias", "nl": "Bron: 112 Canarias", "zh": "来源：112 Canarias", "zht": "來源：112 Canarias", "bg": "Източник: 112 Canarias", "pl": "Źródło: 112 Canarias", "ro": "Sursa: 112 Canarias"},
    "msSinPermiso": {"es": "El móvil no deja ver su ubicación.", "en": "Your phone is blocking your location.", "fr": "Votre téléphone bloque la localisation.", "de": "Ihr Handy gibt den Standort nicht frei.", "it": "Il telefono non consente di vedere la posizione.", "nl": "Uw telefoon geeft uw locatie niet vrij.", "zh": "手机不允许获取您的位置。", "zht": "手機不允許取得您的位置。", "bg": "Телефонът не позволява достъп до местоположението.", "pl": "Telefon blokuje dostęp do lokalizacji.", "ro": "Telefonul nu permite accesul la locație."},
    "msComoPermitir": {"es": "Cómo permitirla", "en": "How to allow it", "fr": "Comment l’autoriser", "de": "So erlauben Sie ihn", "it": "Come consentirla", "nl": "Zo staat u dat toe", "zh": "如何允许", "zht": "如何允許", "bg": "Как да го разрешите", "pl": "Jak na to zezwolić", "ro": "Cum o permiteți"},
    "msEnviarT": {"es": "Enviar mi posición", "en": "Send my position", "fr": "Envoyer ma position", "de": "Meine Position senden", "it": "Inviare la mia posizione", "nl": "Mijn positie sturen", "zh": "发送我的位置", "zht": "傳送我的位置", "bg": "Изпратете местоположението си", "pl": "Wysyłanie swojej pozycji", "ro": "Trimiteți poziția"},
    "msConAyuda": {"es": "Necesito ayuda", "en": "I need help", "fr": "J’ai besoin d’aide", "de": "Ich brauche Hilfe", "it": "Ho bisogno di aiuto", "nl": "Ik heb hulp nodig", "zh": "我需要帮助", "zht": "我需要幫助", "bg": "Имам нужда от помощ", "pl": "Potrzebuję pomocy", "ro": "Am nevoie de ajutor"},
    "msSoloPos": {"es": "Solo dónde estoy", "en": "Only where I am", "fr": "Seulement où je suis", "de": "Nur, wo ich bin", "it": "Solo dove sono", "nl": "Alleen waar ik ben", "zh": "只发送位置", "zht": "只傳送位置", "bg": "Само къде съм", "pl": "Tylko położenie", "ro": "Doar unde sunt"},
    "msMensaje": {"es": "Estoy aquí: {c} (±{m} m, a las {h})", "en": "I am here: {c} (±{m} m, at {h})", "fr": "Je suis ici : {c} (±{m} m, à {h})", "de": "Ich bin hier: {c} (±{m} m, um {h})", "it": "Sono qui: {c} (±{m} m, alle {h})", "nl": "Ik ben hier: {c} (±{m} m, om {h})", "zh": "我在这里：{c}（±{m} 米，{h}）", "zht": "我在這裡：{c}（±{m} 公尺，{h}）", "bg": "Тук съм: {c} (±{m} м, в {h})", "pl": "Jestem tutaj: {c} (±{m} m, godz. {h})", "ro": "Sunt aici: {c} (±{m} m, la {h})"},
    "msEnviarNota": {"es": "La app no envía nada por su cuenta: usted elige a quién. Al 112, llame.", "en": "The app sends nothing by itself: you choose who. For 112, call.", "fr": "L’app n’envoie rien d’elle-même : c’est vous qui choisissez à qui. Pour le 112, appelez.", "de": "Die App sendet nichts von selbst: Sie wählen, an wen. Die 112 bitte anrufen.", "it": "L’app non invia nulla da sola: è lei a scegliere a chi. Per il 112, chiami.", "nl": "De app stuurt niets uit zichzelf: u kiest naar wie. 112 moet u bellen.", "zh": "应用不会自行发送：由您选择收件人。112 请直接拨打。", "zht": "應用程式不會自行傳送：由您選擇收件人。112 請直接撥打。", "bg": "Приложението не изпраща нищо само: вие избирате на кого. На 112 се обаждайте.", "pl": "Aplikacja sama niczego nie wysyła: odbiorcę wybiera użytkownik. Do 112 trzeba zadzwonić.", "ro": "Aplicația nu trimite nimic singură: dumneavoastră alegeți cui. La 112, sunați."},
    "msPedirX": {"es": "Elija qué necesita y enseñe la pantalla a alguien.", "en": "Choose what you need and show the screen to someone.", "fr": "Choisissez ce qu’il vous faut et montrez l’écran à quelqu’un.", "de": "Wählen Sie, was Sie brauchen, und zeigen Sie jemandem den Bildschirm.", "it": "Scelga che cosa le serve e mostri lo schermo a qualcuno.", "nl": "Kies wat u nodig hebt en laat het scherm aan iemand zien.", "zh": "选择您需要什么，然后把屏幕拿给别人看。", "zht": "選擇您需要什麼，然後把螢幕拿給別人看。", "bg": "Изберете от какво имате нужда и покажете екрана на някого.", "pl": "Wystarczy wybrać, czego potrzeba, i pokazać komuś ekran.", "ro": "Alegeți de ce aveți nevoie și arătați ecranul cuiva."},
    "msPkAyuda": {"es": "Ayuda", "en": "Help", "fr": "Aide", "de": "Hilfe", "it": "Aiuto", "nl": "Hulp", "zh": "帮助", "zht": "幫助", "bg": "Помощ", "pl": "Pomoc", "ro": "Ajutor"},
    "msPkMedico": {"es": "Un médico", "en": "A doctor", "fr": "Un médecin", "de": "Einen Arzt", "it": "Un medico", "nl": "Een dokter", "zh": "医生", "zht": "醫生", "bg": "Лекар", "pl": "Lekarz", "ro": "Un medic"},
    "msPkAlergia": {"es": "Alergia", "en": "Allergy", "fr": "Allergie", "de": "Allergie", "it": "Allergia", "nl": "Allergie", "zh": "过敏", "zht": "過敏", "bg": "Алергия", "pl": "Alergia", "ro": "Alergie"},
    "msPkPolicia": {"es": "La policía", "en": "The police", "fr": "La police", "de": "Die Polizei", "it": "La polizia", "nl": "De politie", "zh": "警察", "zht": "警察", "bg": "Полиция", "pl": "Policja", "ro": "Poliția"},
    "msPkFuego": {"es": "Hay fuego", "en": "Fire", "fr": "Il y a le feu", "de": "Es brennt", "it": "C’è un incendio", "nl": "Er is brand", "zh": "着火了", "zht": "失火了", "bg": "Има пожар", "pl": "Pożar", "ro": "Foc"},
    "msPkNino": {"es": "Un niño perdido", "en": "A lost child", "fr": "Un enfant perdu", "de": "Ein vermisstes Kind", "it": "Un bambino disperso", "nl": "Een vermist kind", "zh": "孩子走失", "zht": "孩子走失", "bg": "Изгубено дете", "pl": "Zaginione dziecko", "ro": "Un copil pierdut"},
    "msPkPerdido": {"es": "Me he perdido", "en": "I’m lost", "fr": "J’ai perdu mon chemin", "de": "Ich habe mich verlaufen", "it": "Ho perso la strada", "nl": "Ik ben verdwaald", "zh": "迷路了", "zht": "迷路了", "bg": "Изгубих се", "pl": "Nie wiem, gdzie jestem", "ro": "M-am rătăcit"},
    "msPkVoz": {"es": "No puedo hablar", "en": "I can’t speak", "fr": "Je ne peux pas parler", "de": "Ich kann nicht sprechen", "it": "Non posso parlare", "nl": "Ik kan niet praten", "zh": "我不能说话", "zht": "我不能說話", "bg": "Не мога да говоря", "pl": "Nie mogę mówić", "ro": "Nu pot vorbi"},
    "msPfAyuda": {"es": "Necesito ayuda. Por favor, llame al 112.", "en": "I need help. Please call 112.", "fr": "J’ai besoin d’aide. Appelez le 112, s’il vous plaît.", "de": "Ich brauche Hilfe. Bitte rufen Sie die 112 an.", "it": "Ho bisogno di aiuto. Per favore, chiami il 112.", "nl": "Ik heb hulp nodig. Bel alstublieft 112.", "zh": "我需要帮助。请拨打 112。", "zht": "我需要幫助。請撥打 112。", "bg": "Имам нужда от помощ. Моля, обадете се на 112.", "pl": "Potrzebuję pomocy. Proszę zadzwonić pod 112.", "ro": "Am nevoie de ajutor. Vă rog să sunați la 112."},
    "msPfMedico": {"es": "Necesito un médico. Por favor, llame al 112.", "en": "I need a doctor. Please call 112.", "fr": "J’ai besoin d’un médecin. Appelez le 112, s’il vous plaît.", "de": "Ich brauche einen Arzt. Bitte rufen Sie die 112 an.", "it": "Ho bisogno di un medico. Per favore, chiami il 112.", "nl": "Ik heb een dokter nodig. Bel alstublieft 112.", "zh": "我需要医生。请拨打 112。", "zht": "我需要醫生。請撥打 112。", "bg": "Имам нужда от лекар. Моля, обадете се на 112.", "pl": "Potrzebuję lekarza. Proszę zadzwonić pod 112.", "ro": "Am nevoie de un medic. Vă rog să sunați la 112."},
    "msPfAlergia": {"es": "Tengo una reacción alérgica grave. Por favor, llame al 112.", "en": "I am having a severe allergic reaction. Please call 112.", "fr": "Je fais une réaction allergique grave. Appelez le 112, s’il vous plaît.", "de": "Ich habe eine schwere allergische Reaktion. Bitte rufen Sie die 112 an.", "it": "Ho una reazione allergica grave. Per favore, chiami il 112.", "nl": "Ik heb een ernstige allergische reactie. Bel alstublieft 112.", "zh": "我出现严重过敏反应。请拨打 112。", "zht": "我出現嚴重過敏反應。請撥打 112。", "bg": "Имам тежка алергична реакция. Моля, обадете се на 112.", "pl": "Mam ciężką reakcję alergiczną. Proszę zadzwonić pod 112.", "ro": "Am o reacție alergică gravă. Vă rog să sunați la 112."},
    "msPfPolicia": {"es": "Necesito a la policía. Por favor, llame al 112.", "en": "I need the police. Please call 112.", "fr": "J’ai besoin de la police. Appelez le 112, s’il vous plaît.", "de": "Ich brauche die Polizei. Bitte rufen Sie die 112 an.", "it": "Ho bisogno della polizia. Per favore, chiami il 112.", "nl": "Ik heb de politie nodig. Bel alstublieft 112.", "zh": "我需要警察。请拨打 112。", "zht": "我需要警察。請撥打 112。", "bg": "Имам нужда от полиция. Моля, обадете се на 112.", "pl": "Potrzebuję policji. Proszę zadzwonić pod 112.", "ro": "Am nevoie de poliție. Vă rog să sunați la 112."},
    "msPfFuego": {"es": "Hay un incendio. Por favor, llame al 112.", "en": "There is a fire. Please call 112.", "fr": "Il y a un incendie. Appelez le 112, s’il vous plaît.", "de": "Es brennt. Bitte rufen Sie die 112 an.", "it": "C’è un incendio. Per favore, chiami il 112.", "nl": "Er is brand. Bel alstublieft 112.", "zh": "发生火灾。请拨打 112。", "zht": "發生火災。請撥打 112。", "bg": "Има пожар. Моля, обадете се на 112.", "pl": "Pali się. Proszę zadzwonić pod 112.", "ro": "Este un incendiu. Vă rog să sunați la 112."},
    "msPfNino": {"es": "No encuentro a un niño que venía conmigo. Por favor, llame al 112.", "en": "I can’t find a child who was with me. Please call 112.", "fr": "Je ne trouve plus un enfant qui était avec moi. Appelez le 112, s’il vous plaît.", "de": "Ich finde ein Kind nicht, das bei mir war. Bitte rufen Sie die 112 an.", "it": "Non trovo un bambino che era con me. Per favore, chiami il 112.", "nl": "Ik kan een kind dat bij mij was niet vinden. Bel alstublieft 112.", "zh": "和我一起的孩子找不到了。请拨打 112。", "zht": "和我一起的孩子找不到了。請撥打 112。", "bg": "Не намирам дете, което беше с мен. Моля, обадете се на 112.", "pl": "Nie mogę znaleźć dziecka, które było ze mną. Proszę zadzwonić pod 112.", "ro": "Nu găsesc un copil care era cu mine. Vă rog să sunați la 112."},
    "msPfPerdido": {"es": "Me he perdido. ¿Puede ayudarme, por favor?", "en": "I am lost. Can you help me, please?", "fr": "J’ai perdu mon chemin. Pouvez-vous m’aider, s’il vous plaît ?", "de": "Ich habe mich verlaufen. Können Sie mir bitte helfen?", "it": "Ho perso la strada. Può aiutarmi, per favore?", "nl": "Ik ben verdwaald. Kunt u mij alstublieft helpen?", "zh": "我迷路了。您能帮帮我吗？", "zht": "我迷路了。您能幫幫我嗎？", "bg": "Изгубих се. Можете ли да ми помогнете, моля?", "pl": "Nie mogę znaleźć drogi. Czy może mi ktoś pomóc?", "ro": "M-am rătăcit. Mă puteți ajuta, vă rog?"},
    "msPfVoz": {"es": "No puedo hablar. Por favor, llame al 112 por mí.", "en": "I can’t speak. Please call 112 for me.", "fr": "Je ne peux pas parler. Appelez le 112 pour moi, s’il vous plaît.", "de": "Ich kann nicht sprechen. Bitte rufen Sie für mich die 112 an.", "it": "Non posso parlare. Per favore, chiami il 112 per me.", "nl": "Ik kan niet praten. Bel alstublieft 112 voor mij.", "zh": "我不能说话。请替我拨打 112。", "zht": "我不能說話。請替我撥打 112。", "bg": "Не мога да говоря. Моля, обадете се на 112 вместо мен.", "pl": "Nie mogę mówić. Proszę zadzwonić za mnie pod 112.", "ro": "Nu pot vorbi. Vă rog să sunați la 112 în locul meu."},
    "msEstoyEn": {"es": "Estoy aquí", "en": "I am here", "fr": "Je suis ici", "de": "Ich bin hier", "it": "Sono qui", "nl": "Ik ben hier", "zh": "我在这里", "zht": "我在這裡", "bg": "Тук съм", "pl": "Jestem tutaj", "ro": "Sunt aici"},
    "msDecir": {"es": "Decirlo en voz alta", "en": "Say it out loud", "fr": "Le dire à voix haute", "de": "Laut vorlesen", "it": "Dirlo ad alta voce", "nl": "Hardop zeggen", "zh": "大声朗读", "zht": "大聲朗讀", "bg": "Кажете го на глас", "pl": "Odtwórz na głos", "ro": "Spuneți cu voce tare"},
    "msDecirS": {"es": "El móvil lo lee en español", "en": "Your phone reads it in Spanish", "fr": "Le téléphone le lit en espagnol", "de": "Das Handy liest es auf Spanisch vor", "it": "Il telefono lo legge in spagnolo", "nl": "Uw telefoon leest het in het Spaans voor", "zh": "手机用西班牙语朗读", "zht": "手機用西班牙語朗讀", "bg": "Телефонът го чете на испански", "pl": "Telefon czyta to po hiszpańsku", "ro": "Telefonul citește în spaniolă"},
    "msGrande": {"es": "Pantalla completa", "en": "Full screen", "fr": "Plein écran", "de": "Vollbild", "it": "Schermo intero", "nl": "Volledig scherm", "zh": "全屏显示", "zht": "全螢幕顯示", "bg": "Цял екран", "pl": "Pełny ekran", "ro": "Ecran complet"},
    "msGrandeS": {"es": "Para que se lea de lejos", "en": "So it can be read from afar", "fr": "Pour qu’on le lise de loin", "de": "Damit man es von Weitem lesen kann", "it": "Perché si legga da lontano", "nl": "Zodat het van ver leesbaar is", "zh": "远处也能看清", "zht": "遠處也能看清", "bg": "За да се чете отдалеч", "pl": "Czytelne z daleka", "ro": "Ca să se citească de departe"},
    "msUrgX": {"es": "Si es grave, llame al 112: le dirán qué hacer.", "en": "If it is serious, call 112: they will tell you what to do.", "fr": "Si c’est grave, appelez le 112 : on vous dira quoi faire.", "de": "Wenn es ernst ist, rufen Sie die 112 an: Dort sagt man Ihnen, was zu tun ist.", "it": "Se è grave, chiami il 112: le diranno cosa fare.", "nl": "Bel 112 als het ernstig is: daar zeggen ze wat u moet doen.", "zh": "如果情况严重，请拨打 112：他们会告诉您该怎么做。", "zht": "如果情況嚴重，請撥打 112：他們會告訴您該怎麼做。", "bg": "Ако е сериозно, обадете се на 112: ще ви кажат какво да правите.", "pl": "W poważnym przypadku trzeba zadzwonić pod 112: tam powiedzą, co robić.", "ro": "Dacă este grav, sunați la 112: vă vor spune ce să faceți."},
    "msUrgOrden": {"es": "Ver las más cercanas", "en": "Show the nearest", "fr": "Voir les plus proches", "de": "Die nächsten anzeigen", "it": "Vedere i più vicini", "nl": "De dichtstbijzijnde tonen", "zh": "查看最近的", "zht": "查看最近的", "bg": "Вижте най-близките", "pl": "Pokaż najbliższe", "ro": "Vedeți cele mai apropiate"},
    "msUrgRecta": {"es": "Distancia en línea recta desde donde está.", "en": "Straight-line distance from where you are.", "fr": "Distance à vol d’oiseau depuis votre position.", "de": "Luftlinie von Ihrem Standort aus.", "it": "Distanza in linea d’aria da dove si trova.", "nl": "Afstand hemelsbreed vanaf waar u bent.", "zh": "与您所在位置的直线距离。", "zht": "與您所在位置的直線距離。", "bg": "Разстояние по права линия от вас.", "pl": "Odległość w linii prostej od miejsca pobytu.", "ro": "Distanță în linie dreaptă față de dumneavoastră."},
    "msLlamar": {"es": "Llamar", "en": "Call", "fr": "Appeler", "de": "Anrufen", "it": "Chiamare", "nl": "Bellen", "zh": "拨打", "zht": "撥打", "bg": "Обадете се", "pl": "Zadzwoń", "ro": "Sunați"},
    "msIr": {"es": "Cómo llegar", "en": "Directions", "fr": "Itinéraire", "de": "Route", "it": "Come arrivare", "nl": "Route", "zh": "路线", "zht": "路線", "bg": "Как да стигнете", "pl": "Trasa dojazdu", "ro": "Cum ajungeți"},
    "msTelsX": {"es": "El 112 es para emergencias. Para lo demás, estos.", "en": "112 is for emergencies. For everything else, use these.", "fr": "Le 112 est réservé aux urgences. Pour le reste, voici les autres.", "de": "Die 112 ist für Notfälle. Für alles andere gibt es diese.", "it": "Il 112 è per le emergenze. Per il resto, questi.", "nl": "112 is voor noodgevallen. Voor de rest zijn er deze.", "zh": "112 只用于紧急情况。其他事项请拨打以下电话。", "zht": "112 只用於緊急情況。其他事項請撥打以下電話。", "bg": "112 е за спешни случаи. За останалото са тези.", "pl": "112 służy do nagłych wypadków. Do reszty są te numery.", "ro": "112 este pentru urgențe. Pentru rest, acestea."},
    "msAppChat": {"es": "Su chat traduce al momento si su móvil está en otro idioma.", "en": "Its chat translates instantly if your phone is in another language.", "fr": "Son chat traduit instantanément si votre téléphone est dans une autre langue.", "de": "Ihr Chat übersetzt sofort, wenn Ihr Handy auf eine andere Sprache eingestellt ist.", "it": "La sua chat traduce all’istante se il telefono è in un’altra lingua.", "nl": "De chat vertaalt meteen als uw telefoon in een andere taal staat.", "zh": "如果手机使用其他语言，聊天内容会即时翻译。", "zht": "如果手機使用其他語言，聊天內容會即時翻譯。", "bg": "Чатът ѝ превежда веднага, ако телефонът ви е на друг език.", "pl": "Czat tłumaczy na bieżąco, jeśli telefon jest w innym języku.", "ro": "Chatul ei traduce pe loc dacă telefonul este în altă limbă."},
    "msSenalX": {"es": "Seis señales en un minuto, una cada diez segundos. Luego, un minuto de espera, y otra vez.", "en": "Six signals in one minute, one every ten seconds. Then wait one minute, and again.", "fr": "Six signaux en une minute, un toutes les dix secondes. Puis une minute d’attente, et on recommence.", "de": "Sechs Signale in einer Minute, alle zehn Sekunden eines. Dann eine Minute warten und von vorn.", "it": "Sei segnali in un minuto, uno ogni dieci secondi. Poi un minuto di attesa, e di nuovo.", "nl": "Zes signalen in één minuut, om de tien seconden één. Dan een minuut wachten, en opnieuw.", "zh": "一分钟内发出六次信号，每十秒一次。然后等待一分钟，再重复。", "zht": "一分鐘內發出六次訊號，每十秒一次。然後等待一分鐘，再重複。", "bg": "Шест сигнала за една минута, по един на всеки десет секунди. После една минута изчакване и отново.", "pl": "Sześć sygnałów w ciągu minuty, co dziesięć sekund. Potem minuta przerwy i od nowa.", "ro": "Șase semnale într-un minut, câte unul la zece secunde. Apoi un minut de așteptare, și din nou."},
    "msSenalQue": {"es": "La pantalla se pone blanca y el móvil pita. Suba el volumen y el brillo.", "en": "The screen turns white and the phone whistles. Turn up the volume and the brightness.", "fr": "L’écran devient blanc et le téléphone siffle. Montez le volume et la luminosité.", "de": "Der Bildschirm wird weiß und das Handy pfeift. Stellen Sie Lautstärke und Helligkeit hoch.", "it": "Lo schermo diventa bianco e il telefono fischia. Alzi il volume e la luminosità.", "nl": "Het scherm wordt wit en de telefoon fluit. Zet het volume en de helderheid hoger.", "zh": "屏幕变白，手机发出哨声。请调高音量和亮度。", "zht": "螢幕變白，手機發出哨聲。請調高音量和亮度。", "bg": "Екранът става бял и телефонът свири. Усилете звука и яркостта.", "pl": "Ekran robi się biały, a telefon gwiżdże. Warto zwiększyć głośność i jasność.", "ro": "Ecranul se face alb și telefonul fluieră. Măriți volumul și luminozitatea."},
    "msSenalN": {"es": "Señal {n} de {m}", "en": "Signal {n} of {m}", "fr": "Signal {n} sur {m}", "de": "Signal {n} von {m}", "it": "Segnale {n} di {m}", "nl": "Signaal {n} van {m}", "zh": "第 {n} 次信号，共 {m} 次", "zht": "第 {n} 次訊號，共 {m} 次", "bg": "Сигнал {n} от {m}", "pl": "Sygnał {n} z {m}", "ro": "Semnalul {n} din {m}"},
    "msSenalPausa": {"es": "Escuche y mire: otra vez en {s} s", "en": "Listen and look: again in {s} s", "fr": "Écoutez et regardez : reprise dans {s} s", "de": "Hören und schauen Sie: weiter in {s} s", "it": "Ascolti e guardi: di nuovo tra {s} s", "nl": "Luister en kijk: opnieuw over {s} s", "zh": "请听和观察：{s} 秒后重复", "zht": "請聽和觀察：{s} 秒後重複", "bg": "Слушайте и гледайте: отново след {s} сек", "pl": "Teraz nasłuchiwać i patrzeć: znów za {s} s", "ro": "Ascultați și priviți: din nou în {s} s"},
    "msSenalSigue": {"es": "La siguiente, en {s} s", "en": "Next one in {s} s", "fr": "Le prochain dans {s} s", "de": "Das nächste in {s} s", "it": "Il prossimo tra {s} s", "nl": "De volgende over {s} s", "zh": "{s} 秒后下一次", "zht": "{s} 秒後下一次", "bg": "Следващият след {s} сек", "pl": "Następny za {s} s", "ro": "Următorul în {s} s"},
    "msRespuesta": {"es": "Si le han visto u oído, le contestan con tres señales en un minuto.", "en": "If someone has seen or heard you, they answer with three signals in a minute.", "fr": "Si l’on vous a vu ou entendu, on répond par trois signaux en une minute.", "de": "Hat man Sie gesehen oder gehört, antwortet man mit drei Signalen in einer Minute.", "it": "Se l’hanno vista o sentita, rispondono con tre segnali in un minuto.", "nl": "Als men u heeft gezien of gehoord, antwoordt men met drie signalen in een minuut.", "zh": "如果有人看到或听到您，会在一分钟内回应三次信号。", "zht": "如果有人看到或聽到您，會在一分鐘內回應三次訊號。", "bg": "Ако са ви видели или чули, отговарят с три сигнала за една минута.", "pl": "Odpowiedź to trzy sygnały w ciągu minuty: ktoś zobaczył lub usłyszał wezwanie.", "ro": "Dacă v-a văzut sau v-a auzit cineva, răspunde cu trei semnale într-un minut."},
    "msHeli": {"es": "Si se acerca un helicóptero, levante los dos brazos en forma de Y: quiere decir «necesito ayuda».", "en": "If a helicopter approaches, raise both arms in a Y shape: it means “I need help”.", "fr": "Si un hélicoptère approche, levez les deux bras en forme de Y : cela veut dire « j’ai besoin d’aide ».", "de": "Nähert sich ein Hubschrauber, heben Sie beide Arme in Form eines Y: Das heißt „Ich brauche Hilfe“.", "it": "Se si avvicina un elicottero, alzi entrambe le braccia a forma di Y: vuol dire «ho bisogno di aiuto».", "nl": "Komt er een helikopter aan, steek dan beide armen omhoog in de vorm van een Y: dat betekent ‘ik heb hulp nodig’.", "zh": "如果直升机靠近，请把双臂举成 Y 形：意思是“我需要帮助”。", "zht": "如果直升機靠近，請把雙臂舉成 Y 形：意思是「我需要幫助」。", "bg": "Ако приближи хеликоптер, вдигнете двете ръце във формата на Y: това означава „имам нужда от помощ“.", "pl": "Gdy zbliża się śmigłowiec, unieść obie ręce w kształt litery Y: to znaczy „potrzebuję pomocy”.", "ro": "Dacă se apropie un elicopter, ridicați ambele brațe în formă de Y: înseamnă „am nevoie de ajutor”."},
    "msSenalFte": {"es": "Señal internacional de socorro en montaña · Rescate en Montaña de Croacia (HGSS)", "en": "International mountain distress signal · Croatian Mountain Rescue Service (HGSS)", "fr": "Signal international de détresse en montagne · Secours en montagne croate (HGSS)", "de": "Internationales alpines Notsignal · Kroatische Bergrettung (HGSS)", "it": "Segnale internazionale di soccorso in montagna · Soccorso alpino croato (HGSS)", "nl": "Internationaal alpien noodsignaal · Kroatische bergredding (HGSS)", "zh": "国际山区求救信号 · 克罗地亚山地救援队（HGSS）", "zht": "國際山區求救訊號 · 克羅埃西亞山地救援隊（HGSS）", "bg": "Международен планински сигнал за помощ · Хърватска планинска спасителна служба (HGSS)", "pl": "Międzynarodowy górski sygnał ratunkowy · Chorwackie ratownictwo górskie (HGSS)", "ro": "Semnal internațional de ajutor pe munte · Salvamontul croat (HGSS)"},
    "msEnEsp": {"es": "En español", "en": "In Spanish", "fr": "En espagnol", "de": "Auf Spanisch", "it": "In spagnolo", "nl": "In het Spaans", "zh": "西班牙语", "zht": "西班牙語", "bg": "На испански", "pl": "Po hiszpańsku", "ro": "În spaniolă"},
    "msEnIng": {"es": "En inglés", "en": "In English", "fr": "En anglais", "de": "Auf Englisch", "it": "In inglese", "nl": "In het Engels", "zh": "英语", "zht": "英語", "bg": "На английски", "pl": "Po angielsku", "ro": "În engleză"},
    "msGolpe": {"es": "Golpe de calor", "en": "Heatstroke", "fr": "Coup de chaleur", "de": "Hitzschlag", "it": "Colpo di calore", "nl": "Hitteberoerte", "zh": "中暑", "zht": "中暑", "bg": "Топлинен удар", "pl": "Udar cieplny", "ro": "Șoc termic"},
    "msRitmo112": {"es": "Si el 112 le está guiando por teléfono, haga lo que le digan.", "en": "If 112 is guiding you by phone, do what they say.", "fr": "Si le 112 vous guide par téléphone, suivez ses consignes.", "de": "Wenn die 112 Sie am Telefon anleitet, folgen Sie den Anweisungen.", "it": "Se il 112 la sta guidando al telefono, faccia quello che le dicono.", "nl": "Als 112 u aan de telefoon begeleidt, doe dan wat ze zeggen.", "zh": "如果 112 正在电话中指导您，请按他们说的做。", "zht": "如果 112 正在電話中指導您，請按他們說的做。", "bg": "Ако от 112 ви напътстват по телефона, правете каквото ви кажат.", "pl": "Jeśli dyżurny 112 prowadzi przez telefon, należy robić to, co mówi.", "ro": "Dacă cei de la 112 vă îndrumă la telefon, faceți ce vă spun."},
    "msRitmoFte": {"es": "Al marcar el ritmo: la pausa y el relevo", "en": "For the rhythm: the pause and the swap", "fr": "Pour le rythme : la pause et le relais", "de": "Zum Takt: die Pause und der Wechsel", "it": "Per il ritmo: la pausa e il cambio", "nl": "Bij het ritme: de pauze en de wissel", "zh": "按压节奏：停顿与换人", "zht": "按壓節奏：停頓與換人", "bg": "За ритъма: паузата и смяната", "pl": "Rytm: przerwa i zmiana ratownika", "ro": "Pentru ritm: pauza și schimbul"},
    "msSeguir": {"es": "Seguir ahora", "en": "Carry on now", "fr": "Continuer maintenant", "de": "Jetzt weiter", "it": "Continuare ora", "nl": "Nu doorgaan", "zh": "立即继续", "zht": "立即繼續", "bg": "Продължете сега", "pl": "Kontynuuj teraz", "ro": "Continuați acum"},
    "msUrgNota": {"es": "Son los que la app tiene apuntados con urgencias las 24 horas. Si duda, llame antes.", "en": "These are the ones the app has listed with 24-hour emergency care. If in doubt, call first.", "fr": "Ce sont ceux que l’app répertorie avec des urgences ouvertes 24 heures. En cas de doute, appelez avant.", "de": "Das sind die Einrichtungen, die in der App mit 24-Stunden-Notdienst stehen. Rufen Sie im Zweifel vorher an.", "it": "Sono quelli che l’app riporta con pronto soccorso 24 ore. In caso di dubbio, chiami prima.", "nl": "Dit zijn de plekken die in de app staan met 24 uur spoedzorg. Bel bij twijfel eerst.", "zh": "这些是应用中标明 24 小时急诊的地点。如有疑问，请先致电。", "zht": "這些是應用程式中標明 24 小時急診的地點。如有疑問，請先致電。", "bg": "Това са местата, отбелязани в приложението с 24-часова спешна помощ. При съмнение първо се обадете.", "pl": "To miejsca, które aplikacja podaje jako czynne 24 godziny w nagłych wypadkach. W razie wątpliwości lepiej najpierw zadzwonić.", "ro": "Acestea sunt cele notate în aplicație cu urgențe deschise 24 de ore. Dacă aveți îndoieli, sunați înainte."},
    "msPosAntes": {"es": "Medida a las {h}", "en": "Measured at {h}", "fr": "Mesurée à {h}", "de": "Gemessen um {h}", "it": "Rilevata alle {h}", "nl": "Gemeten om {h}", "zh": "测量时间：{h}", "zht": "測量時間：{h}", "bg": "Измерено в {h}", "pl": "Pomiar o {h}", "ro": "Măsurată la {h}"},
    "msPrep": {"es": "Prepárese", "en": "Get ready", "fr": "Préparez-vous", "de": "Vorsorge", "it": "Prepararsi", "nl": "Voorbereiding", "zh": "提前准备", "zht": "事先準備", "bg": "Подгответе се", "pl": "Przygotowanie", "ro": "Pregătiți-vă"},
    "msAuxT": {"es": "Primeros auxilios", "en": "First aid", "fr": "Premiers secours", "de": "Erste Hilfe", "it": "Primo soccorso", "nl": "Eerste hulp", "zh": "急救", "zht": "急救", "bg": "Първа помощ", "pl": "Pierwsza pomoc", "ro": "Prim ajutor"}
  };
  Object.keys(MODOS_SOS_UI).forEach(function (k) { U.UI[k] = MODOS_SOS_UI[k]; });

  /* dibujos de linea de Lucide (ISC: vendor/LICENSE-lucide.txt); la medusa es la del SOS de siempre */
  var MIS_ICO = {
    'backpack': '<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 10h8"/><path d="M8 18h8"/><path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
    'bandage': '<path d="M10 10.01h.01"/><path d="M10 14.01h.01"/><path d="M14 10.01h.01"/><path d="M14 14.01h.01"/><path d="M18 6v12"/><path d="M6 6v12"/><rect x="2" y="6" width="20" height="12" rx="2"/>',
    'bell-ring': '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M22 8c0-2.3-.8-4.3-2-6"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/>',
    'book-open': '<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>',
    'cloud-hail': '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v2"/><path d="M8 14v2"/><path d="M16 20h.01"/><path d="M8 20h.01"/><path d="M12 16v2"/><path d="M12 22h.01"/>',
    'cloudy': '<path d="M17.5 12a1 1 0 1 1 0 9H9.006a7 7 0 1 1 6.702-9z"/><path d="M21.832 9A3 3 0 0 0 19 7h-2.207a5.5 5.5 0 0 0-10.72.61"/>',
    'door-open': '<path d="M10 21H2"/><path d="M10 3H7a2 2 0 0 0-2 2v16"/><path d="M14 12h.01"/><path d="M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"/><path d="M22 21h-3"/>',
    'flashlight': '<path d="M12 13v1"/><path d="M17 2a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8A4 4 0 0 0 16 12v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V3a1 1 0 0 1 1-1z"/><path d="M6 6h12"/>',
    'heart-crack': '<path d="M12.409 5.824c-.702.792-1.15 1.496-1.415 2.166l2.153 2.156a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 15"/><path d="M13.508 20.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.677.6.6 0 0 0 .818.001A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5z"/>',
    'heart-pulse': '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
    'hospital': '<path d="M12 7v4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M14 9h-4"/><path d="M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2"/><path d="M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16"/>',
    'luggage': '<path d="M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2"/><path d="M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14"/><path d="M10 20h4"/><circle cx="16" cy="20" r="2"/><circle cx="8" cy="20" r="2"/>',
    'maximize': '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
    'pill': '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7"/><path d="m8.5 8.5 7 7"/>',
    'play': '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
    'radio-tower': '<path d="M4.9 16.1C1 12.2 1 5.8 4.9 1.9"/><path d="M7.8 4.7a6.14 6.14 0 0 0-.8 7.5"/><circle cx="12" cy="9" r="2"/><path d="M16.2 4.8c2 2 2.26 5.11.8 7.47"/><path d="M19.1 1.9a9.96 9.96 0 0 1 0 14.1"/><path d="M9.5 18h5"/><path d="m8 22 4-11 4 11"/>',
    'share': '<path d="M12 2v13"/><path d="m16 6-4-4-4 4"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>',
    'signpost': '<path d="M12 13v8"/><path d="M12 3v3"/><path d="M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z"/>',
    'square': '<rect width="18" height="18" x="3" y="3" rx="2"/>',
    'stethoscope': '<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
    'volume-2': '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
    'zap-off': '<path d="M10.768 5.111 13.44 2.44a1.5 1.5 0 0 1 2.474 1.561l-1.633 4.625"/><path d="m18.889 13.232.672-.672A1.5 1.5 0 0 0 18.5 10h-2.844"/><path d="m2 2 20 20"/><path d="m7.94 7.94-3.5 3.499A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l5.5-5.5"/>',
    'medusa': '<path d="M5 12a7 7 0 0 1 14 0z"/><path d="M8 12c0 3-1.5 4-1.5 7M12 12v8M16 12c0 3 1.5 4 1.5 7"/>'
  };
  Object.keys(MIS_ICO).forEach(function (k) { ICO[k] = MIS_ICO[k]; });

  var MIAS = ['sos', 'guias', 'grupo', 'indice', 'guia', 'prep', 'donde', 'enviar', 'pedir', 'senales', 'urgencias', 'telefonos'];
  MIAS.forEach(function (v) { Z.TITULO[v] = 'msAyuda'; });
  /* las que se pintan con lo de TG_SOS: se repintan cuando llega */
  Z.DESOS.push('sos', 'guias', 'grupo', 'indice', 'guia', 'prep', 'telefonos');
  Z.ENCAJAN.push(['.ms-rap', '.t', ['mo-prieta', 'ms-chica', 'mo-una', 'mo-parte']], ['.ms-bts', 'a > span', ['mo-una', 'mo-parte']], ['.ms-tf, .ms-sec', '.ms-anc > .t', ['ms-sinr']]);

  function activo() { return Z.activo(); }
  function conPunto(s) { return String(s).replace(/ ·/g, '\u00a0·'); }   // el punto, al final del renglon y no al principio del siguiente
  function sos() { return window.TG_SOS || null; }
  function titulo(g) { var q = sos(); return q && g ? q.t(g.t) : ''; }

  /* ── EL 112 ── un enlace «tel:», sin nada por medio */
  function rojo(cls, ks) { return h('a', { cls: cls, href: 'tel:112', 'data-op': 'llamar112', 'aria-label': cls === 'mo-sec ms-rojo' ? tx('sosLlamar') : null }, ks); }
  function tarjeta112() {
    return rojo('ms-112', [h('span', { cls: 'n', txt: '112', 'data-sin-traducir': 'el numero de emergencias' }), ic('phone', 'ms-tel'), h('strong', { txt: T('msLlamarEm') }), h('small', { txt: tx('sosLlamarSub') })]);
  }
  /* el pie de las paginas de «Ayuda»: el 112, solo o al lado del boton de la pagina */
  function pie112(otro) {
    return h('div', { cls: 'mo-pie' }, [otro ? bt({ cls: 'mo-sec', 'data-op': otro.id, 'aria-label': otro.t, toque: otro.f }, ic(otro.i)) : null,
      rojo('mo-pri ms-rojo', [h('span', { txt: tx('sosLlamar') }), h('span', { cls: 'fl', 'aria-hidden': 'true' }, ic('phone'))])]);
  }
  function pieY(o) {
    var p = pie(o); p.insertBefore(rojo('mo-sec ms-rojo', [ic('phone'), h('b', { txt: '112', 'aria-hidden': 'true', 'data-sin-traducir': 'el numero de emergencias' })]), p.firstChild); return p;
  }
  /* un boton ancho dentro de una pagina */
  function ancho(o) { return bt({ cls: 'ms-anc' + (o.cls ? ' ' + o.cls : ''), 'data-op': o.id, 'data-k': 'an-' + o.id, toque: o.f }, [h('span', { cls: 'r' }, ic(o.i)), h('span', { cls: 't' }, [o.t, o.s ? h('small', { txt: o.s }) : null])]); }
  /* mientras llega TG_SOS, la espera; si no llega (la primera vez, y sin red), se dice y se puede volver a pedir. El 112 sigue abajo */
  function sinSos(c) {
    if (!Z.MAL.sos) { c.appendChild(espera()); return; }
    c.appendChild(estado({ cls: 'mal', i: 'cloud-off', t: T('mhNoAct'), x: tx('sosErrorCarga') })); c.appendChild(h('div', { cls: 'mo-chs' }, Z.unaVez('sos')));
  }
  /* lo que dice siempre el SOS al final: que esto no es un canal oficial, y cuando se reviso */
  function alFinal(c) { var q = sos(); if (q) c.appendChild(h('div', { cls: 'ms-fin' }, [h('p', { txt: q.t('sosNoOficial') }), h('p', { txt: q.t('sosRevisado', { f: q.fechaLarga(q.diaIso(q.revisado)) }) })])); }

  /* ── DONDE SE ESTA ── se mide cuando se pide y se va afinando mientras se mira: el GPS tarda unos segundos en dar lo bueno, y el
     primer punto que da el movil suele ser el de la antena. Si el permiso ya esta dado, sola. */
  var POS = null, SIGUE = null, MALPOS = '', MUEVE = null, CONPOS = { donde: 1, enviar: 1, pedir: 1, urgencias: 1 }, VIEJA = 10 * 60000;
  function coord(p) { return p.lat.toFixed(5) + ', ' + p.lng.toFixed(5); }
  function enMapa(p) { return 'https://www.google.com/maps/search/?api=1&query=' + p.lat.toFixed(5) + ',' + p.lng.toFixed(5); }
  function aKm(a, b) { return haversineKm(a.lat, a.lng, b.lat, b.lng); }
  /* de menos de un kilometro, en metros y de diez en diez */
  function lejos(k) { return Z.junto(k < .995 ? conUnidad(Math.max(10, Math.round(k * 100) * 10), 0, 'medidaM') : G.km(k)); }
  function yo() { if (POS && Date.now() - POS.t > VIEJA) POS = null; return POS; }
  /* una medida nueva vale si afina, si ya hace rato de la otra o si se ha andado mas de lo que pueden fallar las dos */
  function mejor(q) { return !POS || q.acc <= POS.acc + 2 || q.t - POS.t > 15000 || aKm(q, POS) * 1000 > q.acc + POS.acc; }
  function llega(p) {
    var q = { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy || 0, alt: typeof p.coords.altitude === 'number' && (p.coords.altitudeAccuracy || 0) < 60 ? p.coords.altitude : null, t: Date.now() }, primera = !yo();
    MALPOS = ''; if (!mejor(q)) return; POS = q;
    if (primera) repintar('donde', 'enviar', 'pedir', 'urgencias', 'sos'); else if (MUEVE) MUEVE();
  }
  function falla(e) {
    var no = !!e && e.code === 1; if (no) parar(); if (yo()) return;
    var m = no ? 'no' : 'mal'; if (m !== MALPOS) { MALPOS = m; repintar('donde', 'enviar', 'pedir', 'urgencias'); }
  }
  function seguir() {
    if (SIGUE != null || MALPOS) return;
    if (!navigator.geolocation) { MALPOS = 'mal'; return; }
    try { SIGUE = navigator.geolocation.watchPosition(llega, falla, { enableHighAccuracy: true, timeout: 20000, maximumAge: 20000 }); } catch (e) { MALPOS = 'mal'; }
  }
  function parar() { if (SIGUE == null) return; try { navigator.geolocation.clearWatch(SIGUE); } catch (e) {} SIGUE = null; }
  function otraPos() { parar(); MALPOS = ''; seguir(); pintar(false); }
  /* sin preguntar: solo si el permiso ya esta dado. Donde no se puede saber (algun navegador), no se mide */
  function siPuede(f) { try { navigator.permissions.query({ name: 'geolocation' }).then(function (p) { if (p.state === 'granted') f(); }, function () {}); } catch (e) {} }
  function sola() { if (!yo() && Z.tocaPedir('pos', 30000)) siPuede(function () { try { navigator.geolocation.getCurrentPosition(llega, function () {}, { enableHighAccuracy: true, timeout: 20000, maximumAge: 60000 }); } catch (e) {} }); }
  function enIsla(p) { return isInTenerife(p.lat, p.lng); }

  /* lo que hay cerca: el pueblo o el barrio (datos/localidades.json, los nombres del mapa, con su municipio) y los lugares de la app.
     Todo va en el movil: sale igual sin cobertura */
  var LOC = null, LOCP = null, CERCA = ['playa', 'naturaleza', 'montana', 'senderismo', 'mirador', 'municipio', 'ciudad', 'faros', 'puerto_ocio', 'puerto_comercial', 'cultura', 'museo', 'familia', 'animales', 'piscinas', 'camping', 'barbacoa', 'golf'];
  function localidades() {
    if (LOC || LOCP) return;
    LOCP = fetch('./datos/localidades.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
      LOC = d.lugares.map(function (f) { return { n: f[0], lat: f[1], lng: f[2], tipo: f[3], m: d.municipios[f[4]] }; }); repintar('donde', 'enviar', 'pedir'); if (MUEVE) MUEVE();
    }).catch(function () { LOCP = null; });
  }
  function porCerca(l, p) { return l.map(function (x) { return { x: x, k: aKm(p, x) }; }).sort(function (a, b) { return a.k - b.k; }); }
  /* el pueblo mas cercano: de la ciudad al barrio (0 a 6 en «tipos»); los parajes, aparte */
  function pueblo(p) { return LOC ? porCerca(LOC.filter(function (x) { return x.tipo <= 6; }), p)[0] : null; }
  function cercanos(p) {
    var l = [], a = pueblo(p), b = LOC ? porCerca(LOC.filter(function (x) { return x.tipo > 6; }), p)[0] : null, s = function (o) { return { k: o.k, t: o.x.n, s: o.x.n === o.x.m ? '' : o.x.m, i: 'house' }; };
    if (a) l.push(s(a)); if (b && (!a || b.k < a.k)) { b = s(b); b.i = 'map-pin'; l.push(b); }
    var ya = l.map(function (o) { return G.plano(o.t); });
    porCerca(places.filter(function (q) { return CERCA.indexOf(q.category) >= 0 && lugarSugerible(q); }), p).some(function (o) {
      var n = nombreLugar(o.x); if (ya.indexOf(G.plano(n)) < 0) { ya.push(G.plano(n)); l.push({ k: o.k, t: n, s: '', i: { playa: 'waves', senderismo: 'footprints', montana: 'mountain', naturaleza: 'mountain', mirador: 'binoculars', ciudad: 'house', municipio: 'house' }[o.x.category] || 'map-pin' }); } return l.length >= 5;
    });
    return l.filter(function (o) { return o.k < 25; }).sort(function (a, b) { return a.k - b.k; });
  }
  function cercaTxt(p) { var a = enIsla(p) && pueblo(p); return a && a.k < 25 ? a.x.n + (a.x.n === a.x.m ? '' : ', ' + a.x.m) : ''; }

  /* no se sabe donde esta: por que, y que se puede hacer */
  function sinPos(c) {
    if (!MALPOS) { c.appendChild(h('section', { cls: 'mo-tj ms-pos busca' }, [h('p', { cls: 'n', role: 'status', txt: X('localizando') }), espera()])); return; }
    var q = sos(), no = MALPOS === 'no';
    c.appendChild(estado({ cls: 'mal', i: 'circle-alert', t: no ? T('msSinPermiso') : T('mhSinPos'), x: q ? q.t('sosCoordsError') : '' }));
    c.appendChild(h('div', { cls: 'mo-chs dos' }, [no ? bt({ cls: 'mo-chp', 'data-op': 'permiso', toque: function () { hoja(T('msComoPermitir'), [h('p', { txt: T(window.TGO_NATIVO ? 'mhAjustesApp' : 'mhAjustesWeb', { d: location.hostname }) }), h('p', { txt: T('mhAjustesFin') })]); } }, [ic('settings'), h('span', { txt: T('msComoPermitir') })]) : null,
      bt({ cls: 'mo-chp', 'data-op': 'otravez', toque: otraPos }, [ic('rotate-ccw'), h('span', { txt: T('mhReintentar') })])]));
  }

  /* ── EN VOZ ALTA ── con las voces que trae el movil (TG_VOZ, en index.html): sin red, y sin que el texto salga de el. Si no hay voz
     para ese idioma, el boton no sale */
  var VOZ = { n: 0, q: '', vigia: 0 };
  function hayVoz(lg) { var V = window.TG_VOZ; try { return !!(V && window.speechSynthesis && V.hayVoces() && V.vozLocal(lg)); } catch (e) { return false; } }
  function mirando(k) {
    var P = Z.panel(); Array.prototype.forEach.call(P.querySelectorAll('.ms-lee'), function (e) { e.classList.remove('ms-lee'); });
    var e = k && P.querySelector('[data-s="' + k + '"]'); if (!e) return; e.classList.add('ms-lee');
    var r = e.getBoundingClientRect(), a = P.getBoundingClientRect(); if (r.bottom > a.bottom - 104 || r.top < a.top + 66) P.scrollTo({ top: P.scrollTop + r.top - a.top - 120, behavior: U.quieto() ? 'auto' : 'smooth' });
  }
  function botonesVoz() { Array.prototype.forEach.call(D.querySelectorAll('[data-voz]'), function (b) { var si = !!VOZ.q && b.getAttribute('data-voz') === VOZ.q; if ((b.getAttribute('aria-pressed') === 'true') === si) return; b.setAttribute('aria-pressed', String(si)); b.setAttribute('aria-label', T(si ? 'msParar' : 'msEscuchar')); b.replaceChild(ic(si ? 'square' : 'volume-2'), b.firstChild); }); }
  function callar() { VOZ.n++; if (!VOZ.q) return; VOZ.q = ''; clearTimeout(VOZ.vigia); try { window.TG_VOZ.parar(); } catch (e) {} mirando(''); botonesVoz(); }
  /* l: [{k, t}], de uno en uno; k, la linea que se señala mientras se lee */
  function decir(q, l, lg) {
    var ya = VOZ.q === q; callar(); if (ya) return;
    var V = window.TG_VOZ, n = VOZ.n; VOZ.q = q; botonesVoz(); try { V.parar(); } catch (e) {}
    (function una(i) {
      if (n !== VOZ.n) return; if (i >= l.length) { callar(); return; }
      var u = new SpeechSynthesisUtterance(l[i].t), hecho = false, sig = function () { if (hecho) return; hecho = true; clearTimeout(VOZ.vigia); una(i + 1); };
      try { u.lang = V.locale(lg); var v = V.vozLocal(lg); if (v) u.voice = v; } catch (e) {}
      u.rate = .95; u.onend = u.onerror = sig; mirando(l[i].k); clearTimeout(VOZ.vigia); VOZ.vigia = setTimeout(sig, 4000 + l[i].t.length * 110);   // si el movil no avisa de que ha acabado, se sigue
      try { speechSynthesis.speak(u); } catch (e) { sig(); }
    })(0);
  }
  function botonVoz(q, l, lg) { lg = lg || U.idioma(); return hayVoz(lg) ? bt({ cls: 'mo-ib ms-voz', 'data-voz': q, 'data-op': 'voz', 'data-k': 'voz-' + q, 'aria-label': T(VOZ.q === q ? 'msParar' : 'msEscuchar'), 'aria-pressed': String(VOZ.q === q), toque: function () { decir(q, typeof l === 'function' ? l() : l, lg); } }, ic(VOZ.q === q ? 'square' : 'volume-2')) : null; }

  /* ── LAS CAPAS ── a pantalla entera, encima de todo, y siguen aunque se gire el movil: el ritmo no puede pararse porque se caiga de lado */
  var CAPA = null;
  function capa(cls, titulo, hijos, alCerrar) {
    cerrarCapa(); callar();
    var c = h('div', { cls: 'ms-capa ' + cls, role: 'dialog', 'aria-modal': 'true', 'aria-label': titulo, tabindex: '-1' }, hijos), foco = D.activeElement;
    c.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); cerrarCapa(); return; } if (e.key !== 'Tab') return;
      var l = c.querySelectorAll('button, a[href]'), a = l[0], z = l[l.length - 1]; if (!a) return;
      if (e.shiftKey ? D.activeElement === a || D.activeElement === c : D.activeElement === z) { e.preventDefault(); (e.shiftKey ? z : a).focus(); }
    });
    CAPA = { c: c, foco: foco, fin: alCerrar }; D.body.appendChild(c); H.classList.add('ms-con-capa'); despierta(); U.ordenar(); try { c.focus({ preventScroll: true }); } catch (e) {}
    return c;
  }
  function cerrarCapa() {
    if (!CAPA) return; var o = CAPA; CAPA = null; if (o.suelta) o.suelta(); o.c.remove(); H.classList.remove('ms-con-capa'); dormir(); if (o.fin) o.fin();
    try { if (o.foco && o.foco.isConnected) o.foco.focus({ preventScroll: true }); } catch (e) {} U.ordenar();
    if (!activo() && Z.abierto()) setTimeout(Z.girado, 0);   // se ha quitado con el movil tumbado: lo de debajo, al panel de siempre
  }
  /* ajusta la letra ahora y cada vez que cambia el hueco de la capa: al girar el movil, y al salir o quitarse el cartel de «sin conexión» */
  function alMedir(f) {
    var c = CAPA.c, o = window.ResizeObserver ? new ResizeObserver(function () { f(); }) : null;
    if (o) o.observe(c); else window.addEventListener('resize', f);
    CAPA.suelta = function () { if (o) o.disconnect(); else window.removeEventListener('resize', f); };
    f(); try { D.fonts.ready.then(f); } catch (e) {}
  }
  function equis() { return bt({ cls: 'ms-x', 'data-op': 'cierra', 'aria-label': tx('ariaCerrar'), toque: cerrarCapa }, ic('x')); }
  /* la pantalla, encendida mientras haya una capa; al volver a la app se pide otra vez, que el movil la suelta solo */
  var LUZ = null;
  function despierta() { if (!CAPA || LUZ || !navigator.wakeLock) return; try { navigator.wakeLock.request('screen').then(function (l) { if (!CAPA) { l.release(); return; } LUZ = l; l.addEventListener('release', function () { LUZ = null; }); }, function () {}); } catch (e) {} }
  function dormir() { var l = LUZ; LUZ = null; if (l) try { l.release(); } catch (e) {} }

  /* ── EL SONIDO ── hecho aqui, sin ficheros. En el iPhone, como musica: si no, con el boton de silencio puesto no se oiria */
  var AC = null;
  function sonido() {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume(); } catch (e) { AC = null; } return AC;
  }
  function callarSonido() { try { if (AC) AC.suspend(); } catch (e) {} try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch (e) {} }
  function pita(t, f, dur, fuerza, tipo) {
    if (!AC) return; try {
      var o = AC.createOscillator(), g = AC.createGain(); o.type = tipo || 'square'; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(fuerza, t + .004); g.gain.setValueAtTime(fuerza, t + Math.max(.004, dur - .02)); g.gain.linearRampToValueAtTime(0, t + dur);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + dur + .02);
    } catch (e) {}
  }

  /* ══ 13.1 · EMERGENCIAS ═════════════════════════════════════════════════════════════════════════════════════════════
     El 112 lo primero; donde se esta, a quien mandarselo y las guias; y «¿Qué ha pasado?», que lleva al paso exacto de su guia. */
  /* s: la seccion o la linea de la guia a la que se va */
  var RAPIDO = [
    { id: 'respira', i: 'heart-pulse', t: 'msNoRespira', g: 'auxilios', s: 'sosAuxRcpT' },
    { id: 'atraganta', i: 'utensils', t: 'msAtraganta', g: 'auxilios', s: 'sosAuxAtragT' },
    { id: 'ahoga', i: 'waves', t: 'msAhoga', g: 'rescate', s: '' },
    { id: 'corazon', i: 'heart-crack', t: 'msCorazon', g: 'auxilios', s: 'sosAux11', y: 'sosAux12' },
    { id: 'sangra', i: 'droplet', t: 'msSangra', g: 'auxilios', s: 'sosAux10' },
    { id: 'quema', i: 'bandage', t: 'msQuema', g: 'auxilios', s: 'sosAux13', y: 'sosAux18' },
    { id: 'golpe', i: 'thermometer-sun', t: 'msGolpe', g: 'calor', s: 'sosCalGolpe' },
    { id: 'medusa', i: 'medusa', t: 'msMedusa', g: 'picaduras', s: 'sosPicMedusa' },
    { id: 'perdido', i: 'signpost', t: 'msPerdido', g: 'montana', s: 'sosMonAccidente' },
    { id: 'fuego', i: 'flame', t: 'msFuego', grupo: 'fuego' }
  ];
  function OP_DONDE() { var p = yo(); return { id: 'donde', i: 'map-pin', t: T('msDonde'), s: p ? coord(p) : T('msVerPos'), f: function () { ver('donde'); } }; }
  /* lo que esta pasando, y solo si pasa algo: los avisos de AEMET, el semaforo, las alertas del Gobierno y un terremoto fuerte. Las
     alertas, sin color: sus titulares no dicen cuanta, y pueden ser de otra isla */
  function ahora() {
    var l = [], q = sos(), v = wxEstado === 'ok' ? wxVigentes() : [], se = Z.vivo('semaforo'), al = Z.alertasDe(24), n = Date.now(), si = q && Z.vivo('sismos') && q.sismoFuerte(n);
    if (v.length) l.push({ id: 'aemet', i: 'triangle-alert', n: Z.nivelDe(v), t: tx('wxHayAvisos', { n: v.length }), f: function () { ver('avisos'); } });
    if (se && se.color !== 'verde') l.push({ id: 'semaforo', i: 'mountain', n: { amarillo: 1, naranja: 2, rojo: 3 }[se.color], t: q.t('sosResumenSemaforo', { c: q.t('sosColor_' + se.color) }), f: function () { ver('volcan'); } });
    if (al && al.length) l.push({ id: 'alertas', i: 'shield-alert', n: '', t: q.t('sosResumenAlertas', { n: al.length, h: 24 }), f: function () { ver('alertas'); } });
    if (si) l.push({ id: 'sismo', i: 'activity', n: 1, t: q.t('sosSismosReciente', { m: q.numero(si.m, 1), cuando: q.haceCuanto(n - Date.parse(si.t)) }), f: function () { ver('volcan'); } });
    return l.length ? h('div', { cls: 'ms-ahora' }, l.map(function (o) { return bt({ cls: 'ms-av ' + (o.n ? 'n' + o.n : 'info'), 'data-op': 'ahora-' + o.id, 'data-k': 'ahora-' + o.id, toque: o.f }, [ic(o.i), h('span', { txt: G.limpio(o.t) }), ic('chevron-right', 'mo-fl')]); })) : null;
  }
  PINTA.sos = function (c) {
    var q = conSos(), oro = S.modo === 'oro', hay = ahora(); sola();
    c.appendChild(intro({ t: tx('sosTitulo'), x: oro ? T('msSosX') : '', liso: true }));
    c.appendChild(tarjeta112());
    if (hay) c.appendChild(hay);
    if (!oro) c.appendChild(h('p', { cls: 'ms-txt', txt: T('msSosX') }));
    var o = ops([OP_DONDE(), { id: 'compartir', i: 'share', t: T('msCompartir'), s: T('msAQuien'), f: function () { ver('enviar'); } }, { id: 'guias', i: 'book-open', t: T('msGuias'), s: T('msPorSit'), f: function () { ver('guias'); } }]);
    o.classList.add('ms-una'); c.appendChild(o);
    c.appendChild(h2(T('msQuePasa')));
    c.appendChild(h('div', { cls: 'ms-rap' }, RAPIDO.map(function (r) { return bt({ cls: 'ms-rp', 'data-op': 'rap-' + r.id, 'data-k': 'rap-' + r.id, toque: function () { rapido(r); } }, [h('span', { cls: 'r' }, ic(r.i)), h('span', { cls: 't', txt: T(r.t) })]); })));
    c.appendChild(h2(T('msMas')));
    c.appendChild(lista([
      fila({ id: 'pedir', k: 'pedir', i: 'message-square-text', t: T('msPedir'), s: T('msPedirS'), f: function () { ver('pedir'); } }),
      fila({ id: 'urgencias', k: 'urgencias', i: 'hospital', t: T('msUrg'), s: T('msUrgS'), f: function () { ver('urgencias'); } }),
      fila({ id: 'telefonos', k: 'telefonos', i: 'phone', t: T('msTels'), s: T('msTelsS'), f: function () { ver('telefonos'); } }),
      fila({ id: 'senales', k: 'senales', i: 'flashlight', t: T('msSenal'), s: T('msSenalS'), f: function () { ver('senales'); } }),
      fila({ id: 'avisos', k: 'avisos', i: 'triangle-alert', t: T('mhAvisosT'), s: 'AEMET · INVOLCAN · IGN', f: function () { ver('avisos'); } }),
      fila({ id: 'prep', k: 'prep', i: 'backpack', t: T('msPrep'), s: T('msPrepS'), f: function () { ver('prep'); } })]));
    alFinal(c);
    /* de que se ha sacado todo, como en el panel de siempre */
    if (q) c.appendChild(fuentes(Object.keys(q.fuentes)));
    c.appendChild(pieY({ t: T('msAbrirGuias'), f: function () { ver('guias'); } })); asomaRojo();
  };
  function rapido(r) { if (r.grupo) ver('grupo', { g: r.grupo }); else ver('guia', { id: r.g, s: r.s, y: r.y || '' }); }
  /* en Emergencias, el boton rojo pequeño sale en cuanto la tarjeta del 112 no se ve bien: se ha subido detras de la cabecera, o (con
     la letra muy grande en un movil pequeño) queda por debajo del boton de abajo */
  function asomaRojo() {
    var P = Z.panel(), t = P.querySelector('.ms-112'), b = P.querySelector('.mo-pie'); if (!t || !b) { P.classList.remove('ms-baja'); return; }
    var r = t.getBoundingClientRect(), y = (r.top + r.bottom) / 2; P.classList.toggle('ms-baja', y < P.firstChild.getBoundingClientRect().bottom + 24 || y > b.getBoundingClientRect().top - 6);
  }

  /* ══ 13.2 · LAS GUIAS ═══════════════════════════════════════════════════════════════════════════════════════════════ */
  var DIB = { evacuar: 'door-open', confinar: 'house', auxilios: 'heart-pulse', rescate: 'life-buoy', picaduras: 'medusa', playa: 'flag', semaforo: 'mountain', ceniza: 'cloud-hail', gases: 'cloudy', sismo: 'activity', maremoto: 'waves', incendio: 'flame', lluvias: 'cloud-rain',
    viento: 'wind', calor: 'thermometer-sun', montana: 'mountain-snow', edificio: 'building-2', apagon: 'zap-off', multitud: 'users', mochila: 'backpack', plan: 'clipboard-check', visita: 'luggage', esalert: 'bell-ring', planes: 'book-open', canales: 'radio-tower' };
  /* cada grupo, sus guias y donde se ve lo de ahora mismo */
  var GRUPOS = {
    volcan: { t: 'msVolcan', l: ['semaforo', 'ceniza', 'gases'], a: 'volcan' }, sismos: { t: 'msSismos', l: ['sismo', 'maremoto'], a: 'volcan' }, fuego: { t: 'msIncendios', l: ['incendio', 'edificio'], a: 'alertas' },
    mar: { t: 'msMarMonte', l: ['rescate', 'playa', 'picaduras', 'maremoto', 'montana'], a: 'aviso' }, calor: { t: 'msCalor', l: ['calor', 'viento'], a: 'aviso' }, otras: { t: 'msOtras', l: ['evacuar', 'confinar', 'edificio', 'apagon', 'multitud'], a: 'alertas' }
  };
  var AHORA = { volcan: ['mountain', 'mhVolcan', 'IGN · INVOLCAN'], alertas: ['shield-alert', 'mhProteccion', ''], aviso: ['cloud', 'mhTiempoCosta', 'AEMET'] };
  function irGuia(id) { return function () { ver('guia', { id: id }); }; }
  function irGrupo(g) { return function () { ver('grupo', { g: g }); }; }
  PINTA.guias = function (c) {
    conSos();
    c.appendChild(intro({ t: T('msGuias'), x: T('msGuiasX'), foto: 'roques-garcia', j: 'saluda' }));
    c.appendChild(h('div', { cls: 'mo-gri ms-gri' }, [['volcan', 'mountain', 'msVolcan', irGrupo('volcan')], ['sismos', 'activity', 'msSismos', irGrupo('sismos')], ['fuego', 'flame', 'msIncendios', irGrupo('fuego')], ['lluvias', 'cloud-rain', 'msLluvias', irGuia('lluvias')]].map(function (x) {
      return bt({ cls: 'mo-go', 'data-op': 'g-' + x[0], 'data-k': 'g-' + x[0], toque: x[3] }, [ic(x[1]), h('span', { cls: 't', txt: T(x[2]) })]);
    })));
    c.appendChild(ops([
      { id: 'mar', i: 'waves', t: T('msMarMonte'), s: T('msMarMonteS'), f: irGrupo('mar') }, { id: 'calor', i: 'thermometer-sun', t: T('msCalor'), s: T('msCalorS'), f: irGrupo('calor') },
      { id: 'auxilios', i: 'heart-pulse', t: T('msAuxT'), s: T('msAuxS'), f: irGuia('auxilios') }, { id: 'otras', i: 'shield-check', t: T('msOtras'), s: T('msOtrasS'), f: irGrupo('otras') }]));
    c.appendChild(pieY({ t: T('msVerTodas'), f: function () { ver('indice'); } }));
  };
  /* de que habla una guia, con sus propios titulos: «Antes · Durante · Después» */
  function deQue(g) { var q = sos(); return g.b.filter(function (b) { return b.h; }).map(function (b) { return q.t(b.h).replace(/[\s:：…]+$/, ''); }).join('\u00a0· '); }
  function filaGuia(g) { var q = sos(); return fila({ id: 'guia-' + g.id, k: 'guia-' + g.id, i: DIB[g.id] || 'info', t: q.t(g.t), s: g.id === 'mochila' ? q.t('sosMocProgreso', { n: q.leerMochila().length, t: q.mochila.length }) : '', f: irGuia(g.id) }); }
  PINTA.grupo = function (c, d) {
    var q = conSos(), g = GRUPOS[d.g] || GRUPOS.otras, a = AHORA[g.a];
    c.appendChild(intro({ t: T(g.t), liso: true }));
    if (!q) { sinSos(c); c.appendChild(pie112()); return; }
    var o = ops(g.l.map(function (id) { var x = q.guia(id); return { id: 'guia-' + id, i: DIB[id], t: q.t(x.t), s: deQue(x), f: irGuia(id) }; })); o.classList.add('ms-una', 'ms-lar'); c.appendChild(o);
    c.appendChild(h2(q.t('sosEstadoTitulo')));
    c.appendChild(lista([fila({ id: 'ahora', k: 'ahora', i: a[0], t: T(a[1]), s: a[2] || T('mhGobierno'), f: function () { ver(g.a, g.a === 'aviso' ? { z: '' } : null); } })]));
    c.appendChild(pie112());
  };

  /* todas, por situaciones, y una busqueda que mira dentro: en el idioma de la app, sin tildes y por el principio de las palabras */
  function lineas(g) {   // lo que se lee en una guia: [seccion, clave, texto]
    var q = sos(), h0 = '', l = [];
    g.b.forEach(function (b) {
      if (b.h) { h0 = b.h; l.push([h0, b.h, q.t(b.h)]); }
      else if (b.p || b.nota) l.push([h0, b.p || b.nota, q.t(b.p || b.nota)]);
      else if (b.lista || b.pasos) (b.lista || b.pasos).forEach(function (k) { l.push([h0, k, q.t(k)]); });
      else if (b.banderas) b.banderas.forEach(function (x) { l.push([h0, x[1], q.t(x[1])]); });
      else if (b.semaforo) b.semaforo.forEach(function (n) { [n.t, n.q].concat(n.l).forEach(function (k) { l.push([h0, k, q.t(k)]); }); });
      else if (b.planes) b.planes.forEach(function (x) { l.push([h0, x.k, (x.s ? x.s + ' · ' : q.t(x.n) + ' · ') + q.t(x.k)]); });
      else if (b.mochila) q.mochila.forEach(function (m) { l.push([h0, 'sosMoc_' + m, q.t('sosMoc_' + m)]); });
    });
    return l;
  }
  function llano(s) { return G.plano(s).replace(/[^\p{L}\p{N}]+/gu, ' ').trim(); }
  /* «niño ahoga» sale en «un niño que se ahoga»: cada palabra escrita empieza alguna del texto. En chino no hay espacios: basta con que este */
  function casa(txt, ps) { var a = ' ' + llano(txt), chino = G.zh(); return ps.every(function (p) { return a.indexOf((chino ? '' : ' ') + p) >= 0; }); }
  function buscar(txt) {
    var q = sos(), ps = llano(txt).split(' ').filter(Boolean), l = []; if (!q || !ps.length) return null;
    q.guias.forEach(function (g) {
      var nombre = q.t(g.t), suyo = casa(nombre, ps), hay = lineas(g).filter(function (x) { return casa(x[2], ps); });
      if (suyo) l.push({ g: g, t: nombre, s: '', x: '', n: 0 });
      /* si no hay una linea con todas las palabras, vale la guia que las tenga repartidas */
      hay.slice(0, 3).forEach(function (x) { l.push({ g: g, t: nombre, s: x[1], x: x[2], n: 1 }); });
      if (!suyo && !hay.length && ps.length > 1 && casa(nombre + ' ' + lineas(g).map(function (x) { return x[2]; }).join(' '), ps)) l.push({ g: g, t: nombre, s: '', x: '', n: 2 });
    });
    return l.sort(function (a, b) { return a.n - b.n; }).slice(0, 24);
  }
  PINTA.indice = function (c, d) {
    var q = conSos();
    c.appendChild(intro({ t: T('msTodas'), x: T('msTodasX'), liso: true, j: 'saluda' }));
    if (!q) { sinSos(c); c.appendChild(pie112()); return; }
    var res = h('div', { cls: 'ms-res', 'aria-live': 'polite' }), pon = function (txt) {
      var l = buscar(txt); d.q = txt; res.textContent = '';
      if (l && !l.length) res.appendChild(nota(T('msNada'), 'info'));
      else if (l) res.appendChild(lista(l.map(function (x, i) { return fila({ id: 'res', k: 'res' + i, i: DIB[x.g.id] || 'info', t: x.t, s: x.x, f: function () { ver('guia', { id: x.g.id, s: x.s }); } }); })));
      else {
        q.subgrupos.forEach(function (sg) { var gs = q.guias.filter(function (g) { return g.grupo === 'hacer' && g.sub === sg[0]; }); if (!gs.length) return; res.appendChild(h2(q.t(sg[1]))); res.appendChild(lista(gs.map(filaGuia))); });
        res.appendChild(h2(q.t('sosPrepararse'))); res.appendChild(lista(q.guias.filter(function (g) { return g.grupo === 'prep'; }).map(filaGuia)));
      }
    };
    c.appendChild(G.caja({ ph: T('msBuscarPh'), v: d.q, f: pon })); pon(d.q || ''); c.appendChild(res); c.appendChild(pie112());
  };

  /* ── UNA GUIA ── la misma de siempre, bloque a bloque y en su orden; cada seccion en su tarjeta, con su boton para oirla */
  function enlaceA(u, txt, sin) { var q = sos(); return h('a', { cls: 'ms-enl', href: q.seguro(u) ? u : null, target: '_blank', rel: 'noopener noreferrer', 'data-sin-traducir': sin || null }, [h('span', { txt: txt }), ic('external-link', 'mo-fl')]); }
  /* las del ritmo que no trae la guia: los diez segundos de las dos insuflaciones y el relevo cada dos minutos */
  var FTERITMO = { org: 'MedlinePlus', url: 'https://medlineplus.gov/ency/presentations/100219_5.htm' };
  function fuentes(ids, conRitmo) {
    var q = sos(), de = h('details', { cls: 'ms-fte' }, [h('summary', { txt: q.t('sosFuentes') })]);
    function una(f, dice, op) { var suyo = !/^sosOrg/.test(f.org); return h('li', { 'data-op': op || null }, h('a', { href: q.seguro(f.url) ? f.url : null, target: '_blank', rel: 'noopener noreferrer' }, [h('b', { txt: q.org(f.org), translate: suyo ? 'no' : null, 'data-sin-traducir': suyo ? 'nombre oficial del organismo' : null }), ' · ' + dice])); }
    de.appendChild(h('ul', {}, ids.map(function (id) { var f = q.fuentes[id]; return f ? una(f, q.t(f.fte)) : null; }).concat(conRitmo ? una(FTERITMO, T('msRitmoFte'), 'fuenteritmo') : [])));
    return de;
  }
  function pinta1(b, caja, d) {   // un bloque de TG_SOS
    var q = sos();
    if (b.p) caja.appendChild(h('p', { cls: 'ms-p', 'data-s': b.p, txt: q.t(b.p) }));
    else if (b.nota) { var n = nota(q.t(b.nota)); n.setAttribute('data-s', b.nota); caja.appendChild(n); }
    else if (b.lista || b.pasos) caja.appendChild(h(b.pasos ? 'ol' : 'ul', { cls: b.pasos ? 'ms-pas' : 'ms-lis' }, (b.lista || b.pasos).map(function (k) { return h('li', { 'data-s': k }, h('span', { txt: q.t(k) })); })));
    else if (b.enlace) caja.appendChild(enlaceA(b.enlace[1], q.t(b.enlace[0])));
    else if (b.coords) { var p = yo(); caja.appendChild(ancho({ id: 'donde', i: 'map-pin', t: T('msDonde'), s: p ? coord(p) : T('msVerPos'), f: function () { ver('donde'); } })); }
    else if (b.tel) caja.appendChild(h('a', { cls: 'ms-anc', href: 'tel:' + b.tel[1], 'data-op': 'tel' }, [h('span', { cls: 'r' }, ic('phone')), h('span', { cls: 't', txt: q.sinCortar(q.t(b.tel[0])) })]));
    else if (b.banderas) caja.appendChild(h('ul', { cls: 'ms-ban' }, b.banderas.map(function (x) { return h('li', { 'data-s': x[1] }, [h('i', { cls: x[0], 'aria-hidden': 'true' }), h('span', { txt: q.t(x[1]) })]); })));
    else if (b.planes) caja.appendChild(h('dl', { cls: 'ms-pla' }, b.planes.map(function (x) { return h('div', { 'data-s': x.k }, [h('dt', { txt: x.s || q.t(x.n), translate: x.s ? 'no' : null, 'data-sin-traducir': x.s ? 'sigla del plan oficial' : null }), h('dd', { txt: q.t(x.k) })]); })));
    else if (b.semaforo) { var si = Z.vivo('semaforo'); b.semaforo.forEach(function (n) {
      caja.appendChild(h('section', { cls: 'mo-tj ms-niv ' + n.c, 'data-s': n.t }, [h('div', { cls: 'cab' }, [h('i', { cls: 'luz', 'aria-hidden': 'true' }), h('h2', { txt: q.t(n.t) }), si && si.color === n.c ? h('span', { cls: 'mo-eti sig', txt: T('mhAhora') }) : null]), h('p', { 'data-s': n.q, txt: q.t(n.q) }), h('ul', { cls: 'ms-lis' }, n.l.map(function (k) { return h('li', { 'data-s': k }, h('span', { txt: q.t(k) })); }))])); }); }
    else if (b.mochila) caja.appendChild(mochila());
    else if (b.canales) q.canales.forEach(function (gr) { var suyo = !/^sosOrg/.test(gr.org); caja.appendChild(h('section', { cls: 'mo-tj ms-can' }, [h('h2', { txt: q.org(gr.org), translate: suyo ? 'no' : null, 'data-sin-traducir': suyo ? 'nombre oficial del organismo' : null })].concat(gr.l.map(function (x) { var m = /^marca:/.test(x[0]) ? q.marcas[x[0].slice(6)] : ''; return enlaceA(x[1], m || q.t(x[0]), m ? 'marca' : ''); })))); });
  }
  /* la mochila: lo marcado se guarda donde siempre, solo en este movil */
  function mochila() {
    var q = sos(), ya = q.leerMochila(), c = h('section', { cls: 'mo-tj ms-moc' }), n = h('strong', { role: 'status' }), b = h('i'), pon = function () { n.textContent = q.t('sosMocProgreso', { n: ya.length, t: q.mochila.length }); b.style.width = Math.round(100 * ya.length / q.mochila.length) + '%'; };
    c.appendChild(h('div', { cls: 'pro' }, [n, h('span', { 'aria-hidden': 'true' }, b)]));
    c.appendChild(h('ul', {}, q.mochila.map(function (id) {
      var e = bt({ cls: 'mo-inc', role: 'checkbox', 'data-op': 'moc-' + id, 'data-k': 'moc-' + id, 'data-s': 'sosMoc_' + id, 'aria-checked': String(ya.indexOf(id) >= 0), toque: function () { var i = ya.indexOf(id); if (i < 0) ya.push(id); else ya.splice(i, 1); q.guardarMochila(ya); e.setAttribute('aria-checked', String(i < 0)); pon(); } }, [h('span', { cls: 't', txt: q.t('sosMoc_' + id) }), h('span', { cls: 'v', 'aria-hidden': 'true' }, ic('check'))]);
      return h('li', {}, e);
    })));
    c.appendChild(h('div', { cls: 'mo-chs' }, bt({ cls: 'mo-chp', 'data-op': 'moc-nada', toque: function () { ya = []; q.guardarMochila(ya); pintar(false); } }, [ic('rotate-ccw'), h('span', { txt: q.t('sosMocReiniciar') })]))); pon();
    return c;
  }
  /* donde se puede ayudar con el ritmo: la reanimacion, en tierra y fuera del agua */
  var CONRITMO = { sosAuxRcpT: 1, sosResFuera: 1 };
  PINTA.guia = function (c, d) {
    var q = conSos(), g = q && q.guia(d.id);
    /* un enlace viejo a una guia que ya no esta: Emergencias, y sin dejar en la pila una pagina que no existe */
    if (!g) { c.appendChild(intro({ t: q ? T('msGuias') : tx('sosTitulo'), liso: true })); if (q) setTimeout(function () { if (Z.viendo('guia') && M.hoy.datos() === d) { M.hoy.volver(); ver('sos'); } }, 0); else sinSos(c); c.appendChild(pie112()); return; }
    if (g.b.some(function (b) { return b.coords; })) sola();
    /* cada titulo empieza una seccion; lo que lleva a otra guia, al final */
    var sec = [{ h: '', b: [] }], van = [];
    g.b.forEach(function (b) { if (b.h) sec.push({ h: b.h, b: [] }); else if (b.ir || b.ahora) van.push(b); else sec[sec.length - 1].b.push(b); });
    c.appendChild(intro({ t: q.t(g.t), liso: true }));
    if (sec.length > 3) c.appendChild(chips(sec.filter(function (s) { return s.h; }).map(function (s) { return { id: 'sec-' + s.h, t: q.t(s.h), f: function () { alla(c, s.h, true); } }; }), 'eleg'));
    sec.forEach(function (s) {
      if (!s.h && !s.b.length) return;
      var voz = botonVoz(s.h || g.id, function () { return lineas(g).filter(function (x) { return x[0] === s.h; }).map(function (x) { return { k: x[1], t: x[2] }; }); });
      /* lo del principio no lleva titulo: el texto va suelto, y el boton de oirlo, a su lado */
      if (!s.h) { var e = h('div', { cls: 'ms-ent' }); s.b.forEach(function (b) { pinta1(b, e, d); }); if (voz && lineas(g).some(function (x) { return !x[0]; })) { e.classList.add('con'); e.appendChild(voz); } c.appendChild(e); return; }
      var t = h('section', { cls: 'mo-tj ms-sec', 'data-s': s.h }, h('div', { cls: 'cab' }, [h('h2', { txt: q.t(s.h) }), voz])); s.b.forEach(function (b) { pinta1(b, t, d); });
      if (CONRITMO[s.h]) t.appendChild(ancho({ id: 'ritmo', cls: 'fuerte', i: 'heart-pulse', t: T('msRitmo'), s: T('msRitmoS', { n: BPM }), f: ritmo }));
      c.appendChild(t);
    });
    if (van.length) { c.appendChild(h2(q.t('sosVeaTambien'))); c.appendChild(lista(van.map(function (b) { return b.ir ? filaGuia(q.guia(b.ir)) : fila({ id: 'ahora', k: 'ahora', i: 'triangle-alert', t: q.t('sosEstadoTitulo'), s: 'AEMET · INVOLCAN · IGN', f: function () { ver('avisos'); } }); }))); }
    if (g.f.length) c.appendChild(fuentes(g.f, sec.some(function (s) { return CONRITMO[s.h]; })));
    alFinal(c); c.appendChild(pie112());
    /* se viene de «¿Qué ha pasado?» o de una busqueda: derecho a su sitio, y señalado. Una vez: al volver, donde se dejo */
    if (d.s) { [d.s, d.y].forEach(function (k) { var e = k && c.querySelector('[data-s="' + k + '"]'); if (e && !e.matches('.ms-sec')) e.classList.add('ms-mira'); }); if (!d.ya) { d.ya = true; var y = sitio(c, d.s); Z.arriba().y = y; Promise.resolve().then(function () { Z.panel().scrollTop = y; }); } }
  };
  /* donde hay que bajar para ver eso, debajo de la cabecera; de una linea, con el titulo de su seccion si cabe */
  function sitio(c, k) {
    var P = Z.panel(), e = c.querySelector('[data-s="' + k + '"]'); if (!e) return 0;
    var a = P.getBoundingClientRect().top - P.scrollTop + P.firstChild.offsetHeight + 8, y = e.getBoundingClientRect().top - a, s = e.closest('.ms-sec'), y2 = s ? s.getBoundingClientRect().top - a : y;
    return Math.max(0, Math.round(y - y2 < P.clientHeight * .4 ? y2 : y - 60));
  }
  function alla(c, k, suave) { var P = Z.panel(), y = sitio(c, k); P.scrollTo({ top: y, behavior: suave && !U.quieto() ? 'smooth' : 'auto' }); var e = c.querySelector('[data-s="' + k + '"] h2'); if (e) { e.setAttribute('tabindex', '-1'); try { e.focus({ preventScroll: true }); } catch (x) {} } }

  PINTA.prep = function (c) {
    var q = conSos();
    c.appendChild(intro({ t: T('msPrep'), x: T('msPrepS'), liso: true, j: 'gorra' }));
    if (!q) { sinSos(c); c.appendChild(pie112()); return; }
    var o = ops(q.guias.filter(function (g) { return g.grupo === 'prep'; }).map(function (g) { return { id: 'guia-' + g.id, i: DIB[g.id], t: q.t(g.t), s: g.id === 'mochila' ? q.t('sosMocProgreso', { n: q.leerMochila().length, t: q.mochila.length }) : '', f: irGuia(g.id) }; })); o.classList.add('ms-una'); c.appendChild(o);
    alFinal(c); c.appendChild(pie112());
  };

  /* ── LA POSICION ── grande, para leersela al 112, con lo que puede fallar y la hora. Los numeros cambian solos mientras se afina */
  PINTA.donde = function (c) {
    seguir(); localidades(); MUEVE = null; var p = yo();
    c.appendChild(intro({ t: T('msDonde'), liso: true }));
    if (!p) sinPos(c);
    else {
      var num = h('output', { cls: 'n', translate: 'no' }), det = h('p', { cls: 'f' }), afi = h('p', { cls: 'a' }, [h('i', { 'aria-hidden': 'true' }), h('span', { txt: T('msAfina') })]), pone = function () {
        var q = POS; num.textContent = coord(q); det.textContent = guion(['±' + Z.junto(conUnidad(Math.max(1, Math.round(q.acc)), 0, 'medidaM')), T('msPosAntes', { h: U.hora(q.t) }), q.alt == null ? '' : T('msAlt', { a: G.num(Math.round(q.alt)) })]); afi.hidden = SIGUE == null || q.acc <= 12;
      };
      c.appendChild(h('section', { cls: 'mo-tj ms-pos' }, [num, det, afi, h('div', { cls: 'mo-chs dos' }, [bt({ cls: 'mo-chp', 'data-op': 'copiar', toque: function () { Z.copiar(coord(POS)); } }, [ic('copy'), h('span', { txt: T('mhCopiar') })]),
        bt({ cls: 'mo-chp', 'data-op': 'mapa', toque: function () { Z.alMapa({ t: T('msDonde'), s: coord(POS), z: 17, lugares: true, ps: [{ lat: POS.lat, lng: POS.lng, i: 'user', cls: 'yo', a: T('msDonde') }] }); } }, [ic('map'), h('span', { txt: T('modoVerEnMapa') })])])])); pone();
      if (enIsla(p)) {
        var isla = Z.islaCon({ ps: [{ lat: p.lat, lng: p.lng, i: 'user', cls: 'yo' }] }), lis = h('div', { cls: 'ms-cerca' }), llena = function () {
          lis.textContent = ''; lis.appendChild(lista(cercanos(POS).map(function (o) { return fila({ i: o.i, t: o.t, s: o.s, d: h('b', { cls: 'gr', txt: lejos(o.k) }) }); })));
        }, de = { lat: p.lat, lng: p.lng };
        c.appendChild(h2(T('msLoMas'))); llena(); c.appendChild(lis); c.appendChild(isla);
        /* la lista se rehace si se ha andado, no con cada temblor del GPS */
        MUEVE = function () { pone(); if (!lis.dataset.loc && LOC || aKm(POS, de) > .04) { if (LOC) lis.dataset.loc = '1'; de = { lat: POS.lat, lng: POS.lng }; llena(); } }; if (LOC) lis.dataset.loc = '1';
      } else { c.appendChild(nota(T('msFuera'), 'info')); MUEVE = pone; }
    }
    var q = sos(), f = q && q.fuentes.como112;
    c.appendChild(h('section', { cls: 'mo-tj ms-preg' }, [h('h2', { txt: T('msPreguntan') }), h('ol', { cls: 'ms-pas' }, [1, 2, 3, 4, 5].map(function (n) { return h('li', {}, h('span', { txt: T('msPreg' + n) })); })), h('p', { txt: T('msAml') }),
      f ? h('a', { cls: 'ms-enl', href: f.url, target: '_blank', rel: 'noopener noreferrer' }, [h('span', { txt: T('msFte112') }), ic('external-link', 'mo-fl')]) : null]));
    conSos();
    c.appendChild(pie112({ id: 'enviar', i: 'share', t: T('msCompartir'), f: function () { ver('enviar'); } }));
  };

  /* mandarsela a alguien: se ve lo que se manda, y lo manda quien la lleva */
  function mensaje(d) {
    var p = POS, a = cercaTxt(p);
    return [d.a ? punto1(T('msConAyuda')) : '', T('msMensaje', { c: coord(p), m: G.num(Math.max(1, Math.round(p.acc))), h: U.hora(p.t) }), a ? T('msCercaDe', { l: a }) : '', enMapa(p)].filter(Boolean).join('\n');
  }
  PINTA.enviar = function (c, d) {
    seguir(); localidades(); Z.conCoche(); if (d.a == null) d.a = true; var p = yo(), tx1 = null; MUEVE = p ? function () { if (tx1) tx1.textContent = mensaje(d); } : null;
    c.appendChild(intro({ t: T('msEnviarT'), x: T('msEnviarNota'), liso: true, j: false }));
    c.appendChild(chips([{ id: 'ayuda', i: 'life-buoy', t: T('msConAyuda'), si: d.a, f: function () { d.a = true; pintar(false); } }, { id: 'solo', i: 'map-pin', t: T('msSoloPos'), si: !d.a, f: function () { d.a = false; pintar(false); } }], 'dos'));
    if (p) { tx1 = h('p', { cls: 'tx', txt: mensaje(d) }); c.appendChild(h('section', { cls: 'mo-tj men' }, [h('small', { txt: T('mhVaAEnviar') }), tx1])); } else sinPos(c);
    c.appendChild(p ? pieY({ t: T('mhDestinatario'), i: 'send', f: function () { Z.mandarPunto(mensaje(d)); } }) : pie112());
  };

  /* ── PEDIR AYUDA A ALGUIEN ── quien esta al lado puede no hablar el idioma de quien lleva el movil: la frase, en español (o en inglés,
     que en la isla hay mucha gente de paso), en grande, para enseñarla o para que la diga el movil */
  var FRASES = [['Ayuda', 'life-buoy'], ['Medico', 'stethoscope'], ['Alergia', 'pill'], ['Policia', 'shield'], ['Fuego', 'flame'], ['Nino', 'baby'], ['Perdido', 'signpost'], ['Voz', 'message-square-text']];
  function en(k, lg) { return MODOS_SOS_UI[k][lg]; }
  /* escrito, y no con Intl.DisplayNames: en el motor de Safari los da con mayuscula («En Español») */
  function lengua(lg) { return T(lg === 'es' ? 'msEnEsp' : 'msEnIng'); }
  /* «Estoy aquí: 28.12345, -16.72345 · Cerca de…», en el idioma de la frase */
  function dondeEn(lg) { var p = yo(); if (!p) return ''; var a = cercaTxt(p); return en('msEstoyEn', lg) + ': ' + coord(p) + (a ? '\u00a0· ' + en('msCercaDe', lg).replace('{l}', a) : ''); }
  var OTRO = 'la frase va en el idioma de quien la lee, no en el de la app';
  function fraseGrande(d) {
    var f = en('msPf' + d.f, d.l), p = h('p', { cls: 'g', lang: d.l, 'data-sin-traducir': OTRO, txt: f }), w = dondeEn(d.l), caja = h('div', { cls: 'caja' }, [p, w ? h('p', { cls: 'w', lang: d.l, 'data-sin-traducir': OTRO, txt: w }) : null]), mide = function () { var n = Math.min(170, Math.round(Math.max(innerWidth, innerHeight) / 5)); do { p.style.fontSize = n + 'px'; n -= 3; } while (n > 22 && (caja.scrollHeight > caja.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1)); };
    capa('ms-gra', T('msPedir'), [h('div', { cls: 'arr' }, [equis(), hayVoz(d.l) ? bt({ cls: 'ms-x', 'data-voz': 'grande', 'data-op': 'voz', 'aria-label': T('msDecir'), 'aria-pressed': 'false', toque: function () { decir('grande', [{ k: '', t: f }], d.l); } }, ic('volume-2')) : null]), caja, rojo('mo-pri ms-rojo', [h('span', { txt: tx('sosLlamar') }), h('span', { cls: 'fl', 'aria-hidden': 'true' }, ic('phone'))])], callar);
    alMedir(mide);
  }
  PINTA.pedir = function (c, d) {
    d.f = d.f || 'Ayuda'; d.l = d.l || 'es'; localidades(); siPuede(seguir); MUEVE = null;
    var f = en('msPf' + d.f, d.l), w = dondeEn(d.l), p = yo(), otra = { lang: d.l, 'data-sin-traducir': OTRO };
    c.appendChild(intro({ t: T('msPedir'), x: T('msPedirX'), liso: true, j: false }));
    c.appendChild(chips(FRASES.map(function (x) { return { id: 'f-' + x[0], i: x[1], t: T('msPk' + x[0]), si: d.f === x[0], f: function () { callar(); d.f = x[0]; pintar(false); } }; })));
    c.appendChild(h('section', { cls: 'mo-tj ms-fra' }, [h('p', Object.assign({ cls: 'g', role: 'status', txt: f }, otra)), U.idioma() !== d.l ? h('p', { cls: 'tr', txt: T('msPf' + d.f) }) : null, w ? h('p', Object.assign({ cls: 'w', txt: w }, otra)) : null]));
    c.appendChild(chips(['es', 'en'].map(function (l) { return { id: 'l-' + l, t: lengua(l), si: d.l === l, f: function () { callar(); d.l = l; pintar(false); } }; }), 'dos'));
    c.appendChild(ancho({ id: 'grande', i: 'maximize', t: T('msGrande'), s: T('msGrandeS'), f: function () { fraseGrande(d); } }));
    if (hayVoz(d.l)) c.appendChild(h('div', { cls: 'ms-dic' }, [ancho({ id: 'decir', i: 'volume-2', t: T('msDecir'), s: d.l === 'es' ? T('msDecirS') : lengua(d.l), f: function () { decir('frase', [{ k: '', t: f }], d.l); } })]));
    if (!p) c.appendChild(ancho({ id: 'mipos', i: 'map-pin', t: T('msVerPos'), s: MALPOS ? T(MALPOS === 'no' ? 'msSinPermiso' : 'mhSinPos') : '', f: function () { otraPos(); } }));
    c.appendChild(pie112());
  };

  /* ── LAS URGENCIAS ── las que la app tiene abiertas las 24 horas, de la mas cercana a la mas lejana */
  function abiertas() { return places.filter(function (p) { return (p.category === 'hospital' || p.category === 'csalud') && p.emergency24 && p.phone && lugarSugerible(p); }); }
  PINTA.urgencias = function (c, d) {
    siPuede(seguir); var p = yo(), l = p ? porCerca(abiertas(), p) : abiertas().map(function (x) { return { x: x, k: null }; }), n = d.todas ? l.length : 5; MUEVE = null;
    c.appendChild(intro({ t: T('msUrg'), x: T('msUrgX'), liso: true, j: false }));
    c.appendChild(h('div', { cls: 'mo-chs dos' }, [p ? null : bt({ cls: 'mo-chp', 'data-op': 'cerca', toque: otraPos }, [ic('locate-fixed'), h('span', { txt: SIGUE != null && !MALPOS ? X('localizando') : T('msUrgOrden') })]),
      bt({ cls: 'mo-chp', 'data-op': 'mapa', toque: function () { Z.alMapa({ t: T('msUrg'), s: T('msUrgS'), ps: l.map(function (o) { return { lat: o.x.lat, lng: o.x.lng, i: o.x.category === 'hospital' ? 'hospital' : 'stethoscope', t: G.corto(o.x), a: G.corto(o.x) }; }).concat(p ? [{ lat: p.lat, lng: p.lng, i: 'user', cls: 'yo', a: T('msDonde') }] : []) }); } }, [ic('map'), h('span', { txt: T('modoVerEnMapa') })])]));
    if (MALPOS && !p) c.appendChild(nota(T(MALPOS === 'no' ? 'msSinPermiso' : 'mhSinPos'), 'circle-alert', 'mal'));
    l.slice(0, n).forEach(function (o) {
      var x = o.x, m = G.mapasDe([G.punto(x)], 'coche')[0];
      c.appendChild(h('section', { cls: 'mo-tj ms-urg', 'data-id': x.id }, [h('div', { cls: 'cab' }, [h('span', { cls: 'r' }, ic(x.category === 'hospital' ? 'hospital' : 'stethoscope')), h('div', { cls: 't' }, [h('h2', { txt: nombreLugar(x) }), h('small', { txt: conPunto(G.limpio(localized(x.cat))) })]), o.k == null ? null : h('b', { cls: 'gr', txt: lejos(o.k) })]),
        h('p', { txt: conPunto(guion([x.address, G.limpio(localized(x.hours))])) }),
        h('div', { cls: 'ms-bts' }, [h('a', { href: 'tel:' + x.phone.replace(/[^\d+]/g, ''), 'data-op': 'llama', 'aria-label': T('msLlamar') + ': ' + nombreLugar(x) }, [ic('phone'), h('span', { txt: T('msLlamar') })]), h('a', { href: m.u, target: '_blank', rel: 'noopener noreferrer', 'data-op': 'ir', 'aria-label': T('msIr') + ': ' + nombreLugar(x) }, [ic('navigation'), h('span', { txt: T('msIr') })])])]));
    });
    if (l.length > n) c.appendChild(h('div', { cls: 'mo-chs' }, bt({ cls: 'mo-chp', 'data-op': 'mas', toque: function () { d.todas = true; pintar(false); } }, [ic('plus'), h('span', { txt: T('mhVerMas', { n: l.length - n }) })])));
    c.appendChild(ayuda((p ? T('msUrgRecta') + ' ' : '') + T('msUrgNota'))); c.appendChild(pie112());
  };

  /* ── LOS OTROS TELEFONOS ── los de siempre, con sus notas */
  PINTA.telefonos = function (c) {
    var q = conSos();
    c.appendChild(intro({ t: T('msTels'), x: T('msTelsX'), liso: true, j: false }));
    if (!q) { sinSos(c); c.appendChild(pie112()); return; }
    [['info012', 'info', 'sosInfo012', 'sosInfo012Nota'], ['salvamento', 'waves', 'sosTelSalvamento', ''], ['toxico', 'pill', 'sosTelToxico', 'sosToxicoNota']].forEach(function (x) {
      c.appendChild(h('section', { cls: 'mo-tj ms-tf' }, [h('a', { cls: 'ms-anc', href: 'tel:' + q.telefonos[x[0]], 'data-op': 'tel-' + x[0] }, [h('span', { cls: 'r' }, ic(x[1])), h('span', { cls: 't', txt: q.sinCortar(q.t(x[2])) }), ic('phone', 'mo-fl')]), x[3] ? h('p', { txt: q.t(x[3]) }) : null]));
    });
    c.appendChild(h('section', { cls: 'mo-tj ms-tf' }, [h('p', { txt: q.t('sosApp112') }), h('p', { txt: T('msAppChat') }), enlaceA(q.urls.app112, 'App 112 Canarias', 'el nombre de la app del 112')]));
    c.appendChild(h('section', { cls: 'mo-tj ms-tf' }, [h('p', { txt: q.t('sosSomu') }), enlaceA(q.urls.somu, 'SOMU', 'el nombre del servicio del 112')]));
    c.appendChild(ayuda(q.t('sosSoloEmerg'))); c.appendChild(pie112());
  };

  /* ── HACER SEÑALES ── la internacional de socorro en la montaña: seis en un minuto, un minuto de espera, y otra vez */
  PINTA.senales = function (c) {
    c.appendChild(intro({ t: T('msSenal'), x: T('msSenalX'), liso: true, j: false }));
    c.appendChild(ancho({ id: 'empieza', cls: 'fuerte', i: 'flashlight', t: T('msEmpezar'), s: T('msSenalQue'), f: senales }));
    c.appendChild(h('section', { cls: 'mo-tj' }, h('ul', { cls: 'ms-lis' }, [h('li', {}, h('span', { txt: T('msRespuesta') })), h('li', {}, h('span', { txt: T('msHeli') }))])));
    c.appendChild(h('a', { cls: 'ms-enl', href: 'https://www.hgss.hr/en/?p=2072', target: '_blank', rel: 'noopener noreferrer' }, [h('span', { txt: T('msSenalFte') }), ic('external-link', 'mo-fl')]));
    c.appendChild(ancho({ id: 'donde', i: 'map-pin', t: T('msDonde'), s: yo() ? coord(yo()) : T('msVerPos'), f: function () { ver('donde'); } }));
    c.appendChild(pie112());
  };
  var CICLO = 120, CADA = 10, SENALES = 6, DURA = 1.3;
  /* en que punto del ciclo se esta a los s segundos de empezar: la señal que toca (0 si es la espera), si suena ahora, y lo que falta */
  function senalEn(s) { var x = ((s % CICLO) + CICLO) % CICLO, k = Math.floor(x / CADA); return k < SENALES ? { n: k + 1, si: x - k * CADA < DURA, falta: Math.ceil((k + 1) * CADA - x), fin: k === SENALES - 1 } : { n: 0, si: false, falta: Math.ceil(CICLO - x), fin: false }; }
  function senales() {
    var t0 = performance.now() / 1000 + .5, ult = -1, a = h('strong', { role: 'status' }), b = h('span', {}), reloj = 0, c;
    sonido(); c = capa('ms-luz', T('msSenal'), [h('div', { cls: 'arr' }, equis()), h('div', { cls: 'caja' }, [a, b]), bt({ cls: 'ms-fin2', 'data-op': 'para', toque: cerrarCapa }, [ic('square'), h('span', { txt: T('msParar') })])], function () { clearInterval(reloj); callarSonido(); });
    var paso = function () {
      var s = performance.now() / 1000 - t0; if (s < 0) return; var e = senalEn(s), v = Math.floor(s / CICLO) * 10 + e.n;
      c.classList.toggle('si', e.si);
      if (e.si && ult !== v) { ult = v; if (AC) { pita(AC.currentTime + .01, 2900, DURA - .1, .55, 'square'); pita(AC.currentTime + .01, 3120, DURA - .1, .45, 'square'); } }
      var x = e.n ? T('msSenalN', { n: e.n, m: SENALES }) : '', y = e.n && !e.fin ? T('msSenalSigue', { s: e.falta }) : T('msSenalPausa', { s: e.n ? e.falta + CICLO - SENALES * CADA : e.falta }); if (a.textContent !== x) a.textContent = x; if (b.textContent !== y) b.textContent = y;
    };
    reloj = setInterval(paso, 80); paso();
  }

  /* ── EL RITMO DE LAS COMPRESIONES ── suena, vibra y se ve. Los golpes se dejan puestos un poco antes de que toquen, con el reloj del
     sonido: aunque el movil vaya cargado, no se adelantan ni se atrasan */
  var BPM = 110, SOPLO = 8;   // SOPLO: los segundos que se dejan para las dos insuflaciones (menos de diez)
  function ritmo() {
    var r = { modo: 'solo', on: false, n: 0, sig: 0, cola: [], lleva: 0, de: 0, sopla: 0, vez: 0, reloj: 0, raf: 0, dados: 0 }, seg = function () { return performance.now() / 1000; };
    var num = h('b', { translate: 'no' }), cir = h('div', { cls: 'cir', 'aria-hidden': 'true' }, [num, h('small', { txt: BPM + ' ' + T('msPorMin') })]), que = h('p', { cls: 'que', role: 'status' }), rel = h('p', { cls: 'rel', role: 'status' }), bot = bt({ cls: 'ms-pp', 'data-op': 'ritmo', toque: function () { if (r.sopla) { r.sopla = 0; r.cola = []; r.sig = seg() + .05; r.n = 0; fase(); } else if (r.on) quieto(); else marcha(); } }, [ic('square'), h('span', {})]);
    var modos = h('div', { cls: 'mo-seg ms-mod', role: 'group' }, [['solo', 'msSoloComp'], ['30', 'msTreinta']].map(function (x) { return bt({ 'data-op': 'm-' + x[0], 'aria-pressed': String(r.modo === x[0]), toque: function () { r.modo = x[0]; Array.prototype.forEach.call(modos.children, function (e) { e.setAttribute('aria-pressed', String(e.getAttribute('data-op') === 'm-' + r.modo)); }); quieto(); r.n = 0; marcha(); } }, h('span', { txt: T(x[1]) })); }));
    function fase() { que.textContent = r.sopla ? T('msInsufla') + '. ' + T('msInsuflaX') : T('msRitmoX'); c.classList.toggle('sopla', !!r.sopla); bot.replaceChild(ic(r.sopla ? 'play' : r.on ? 'square' : 'play'), bot.firstChild); bot.lastChild.textContent = T(r.sopla ? 'msSeguir' : r.on ? 'msParar' : 'msEmpezar'); if (!r.on) num.textContent = reloj2(r.lleva); cabe(); }
    /* con la letra grande o un idioma largo: los botones, sin el dibujo del telefono o uno debajo del otro; y el tiempo, dentro del circulo,
       que se queda redondo aunque haya poco alto */
    function cabe() {
      [[aba, 'ms-sinf', 'ms-dos'], [modos, 'mo-prieta', 'ms-dos']].forEach(function (x) {
        var g = x[0], l = g.querySelectorAll('button > span, a > span:first-child'); g.classList.remove(x[1], x[2]);
        for (var i = 1; i < 3 && Array.prototype.some.call(l, function (e) { return e.scrollWidth > e.clientWidth + 1 || e.clientHeight > 2.6 * parseFloat(getComputedStyle(e).lineHeight); }); i++) g.classList.add(x[i]);
      });
      var v = num.textContent; cir.style.setProperty('--ms-k', 1); num.textContent = '00:00'; var k = Math.min(1, cir.clientWidth * .84 / (num.offsetWidth || 1)); num.textContent = v; cir.style.setProperty('--ms-k', k.toFixed(3));
    }
    function reloj2(s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + s % 60; }
    function llevaYa() { return r.lleva + (r.on ? seg() - r.de : 0); }
    /* deja puestos los golpes que vienen. Con la app detras de otra (la llamada al 112), el movil despierta menos: se dejan mas */
    function programa() {
      if (!r.on) return; var t = seg(), hasta = t + (D.hidden ? 2.6 : .25); if (r.sig < t - .5) r.sig = t + .05;
      while (r.sig < hasta) {
        if (r.modo === '30' && r.n >= 30) { r.cola.push({ t: r.sig, s: 1 }); r.n = 0; r.sig += SOPLO; continue; }
        r.n++; r.cola.push({ t: r.sig, n: r.n }); if (AC) pita(AC.currentTime + Math.max(0, r.sig - seg()), r.modo === '30' && r.n === 30 ? 1320 : 880, .075, .9, 'square'); r.sig += 60 / BPM;
      }
    }
    function mira() {
      if (!r.on) return; var t = seg();
      while (r.cola.length && r.cola[0].t <= t) {
        var x = r.cola.shift();
        if (x.s) { r.sopla = x.t + SOPLO; fase(); continue; }
        if (r.sopla) { r.sopla = 0; fase(); }
        r.dados++; cir.classList.remove('da'); void cir.offsetWidth; cir.classList.add('da'); if (r.modo === '30') num.textContent = String(x.n); try { if (navigator.vibrate) navigator.vibrate(35); } catch (e) {}
      }
      if (r.sopla) num.textContent = String(Math.max(0, Math.ceil(r.sopla - t))); else if (r.modo !== '30') { var z = reloj2(llevaYa()); if (num.textContent !== z) num.textContent = z; }
      /* cada dos minutos, el relevo: se dice y suena distinto */
      var v = Math.floor(llevaYa() / 120); if (v > r.vez) { r.vez = v; rel.textContent = T('msCambio'); rel.classList.add('ya'); if (AC) [0, .16, .32].forEach(function (d) { pita(AC.currentTime + d, 1760, .1, .6, 'triangle'); }); setTimeout(function () { rel.classList.remove('ya'); rel.textContent = T('msRelevo'); }, 9000); }
      r.raf = requestAnimationFrame(mira);
    }
    function marcha() { if (r.on) return; sonido(); r.on = true; r.sopla = 0; r.cola = []; r.de = seg(); r.sig = seg() + .12; programa(); clearInterval(r.reloj); r.reloj = setInterval(programa, 60); cancelAnimationFrame(r.raf); r.raf = requestAnimationFrame(mira); fase(); }
    function quieto() { if (r.on) r.lleva += seg() - r.de; r.on = false; r.sopla = 0; r.cola = []; clearInterval(r.reloj); cancelAnimationFrame(r.raf); callarSonido(); try { if (navigator.vibrate) navigator.vibrate(0); } catch (e) {} fase(); }
    var aba = h('div', { cls: 'aba' }, [bot, rojo('mo-pri ms-rojo', [h('span', { txt: tx('sosLlamar') }), h('span', { cls: 'fl', 'aria-hidden': 'true' }, ic('phone'))])]);
    var c = capa('ms-rit', T('msRitmoT'), [h('div', { cls: 'arr' }, [h('h2', { txt: T('msRitmoT') }), equis()]), cir, h('div', { cls: 'cu' }, [que, modos, rel, h('p', { cls: 'pe', txt: T('msRitmo112') + ' ' + T('msSinSonido') })]), aba], function () { quieto(); D.removeEventListener('visibilitychange', programa); RIT = null; });
    rel.textContent = T('msRelevo'); D.addEventListener('visibilitychange', programa); RIT = r; marcha(); alMedir(cabe);
  }
  var RIT = null;

  /* ══ ARRANQUE ══════════════════════════════════════════════════════════════════════════════════════════════════════ */
  /* v: nada, el id de una guia («calor»), o «ahora» (los avisos oficiales). Con el panel cerrado, debajo queda Emergencias; con una
     pagina a la vista, «atras» vuelve a ella */
  function abrirVista(v) {
    v = typeof v === 'string' && v !== 'inicio' ? v : ''; var ya = Z.abierto(); if (!activo()) return; if (G.hayHoja()) G.cerrarHoja(); cerrarCapa();
    if (!ya) { abrir('sos'); if (!Z.abierto()) return; } if (!v) { if (ya) ver('sos'); return; }
    if (v === 'ahora') ver('avisos'); else ver('guia', { id: v });
  }
  /* AL GIRAR EL MOVIL. Tumbado, la V9 no tiene paginas: esta el panel de siempre. La guia que se estaba leyendo sigue en el, y al
     ponerlo derecho se vuelve a la pagina, con su «atras». Mientras haya una capa (el ritmo, la señal), no se mueve nada */
  var GIRADA = null;
  function girar(a, pila) {
    if (MIAS.indexOf(a.v) < 0) return; var v = a.v === 'guia' ? a.d.id : '', n = 0; GIRADA = { v: v || 'inicio', pila: pila };
    /* el panel de siempre pone sus propias entradas en el historial: primero tienen que haberse ido las de aqui, que van una a una.
       Si se mezclan, «atras» acaba saliendo de la app */
    (function mira() {
      var s = history.state; if (s && /^m(o-hoy|s-capa)/.test(s.tgPanel || '') && n++ < 60) { setTimeout(mira, 25); return; }
      if (!activo()) window.abrirSOS(v || null); else if (!Z.abierto()) { GIRADA = null; Z.poner(pila); }
    })();
  }
  /* el de siempre esta abierto y ya hay paginas: se cierra el, y se abre aqui lo mismo. Su «atras» tarda un poco en llegar */
  function traerla() {
    var q = sos(); if (!activo() || !q || !q.estado.abierto || traerla.va) return; var v = q.estado.vista, g = GIRADA, n = 0; GIRADA = null; traerla.va = true; q.cerrar();
    (function mira() { if (q.estado.abierto && n++ < 40) { setTimeout(mira, 30); return; } traerla.va = false; if (!activo()) return; if (g && g.v === v && g.pila) Z.poner(g.pila); else abrirVista(v); })();
  }
  function iniciar() {
    var P = Z.panel();
    /* quien abra el SOS, lo abra como lo abra: el boton, un enlace (#sos-calor), el aviso del semaforo o el del domingo */
    var base = window.abrirSOS; window.abrirSOS = function (v) { if (activo()) abrirVista(v); else base.apply(this, arguments); };
    var cierra = window.cerrarSOS; window.cerrarSOS = function () { if (activo() && Z.abierto() && Z.TITULO[Z.arriba().v] === 'msAyuda') M.hoy.cerrar(); else cierra.apply(this, arguments); };
    Z.alLlegar('TG_SOS', Z.enSuLugar('sos-panel', 'sos-abierto', abrirVista));
    if (window.TG_ATRAS) window.TG_ATRAS.registrar([['ms-capa', null, function () { return !!CAPA; }, cerrarCapa]], true);
    /* con una capa puesta, el foco es suyo: al girar el movil, lo de debajo se abre y se cierra, y lo querria para si */
    D.addEventListener('focusin', function (e) { if (CAPA && !CAPA.c.contains(e.target)) try { CAPA.c.focus({ preventScroll: true }); } catch (x) {} });
    /* se ha ido a otra pagina: se calla la voz y se apaga el GPS */
    P.addEventListener('mo-pagina', function (e) {
      callar(); if (!CONPOS[e.detail]) { parar(); MUEVE = null; MALPOS = ''; } var si = Z.TITULO[e.detail] === 'msAyuda'; P.classList.toggle('ms-en', si); if (e.detail !== 'sos') P.classList.remove('ms-baja');
    });
    P.addEventListener('scroll', function () { if (Z.viendo('sos')) asomaRojo(); }, { passive: true });
    D.addEventListener('visibilitychange', function () { if (D.hidden) callar(); else despierta(); });
    /* las voces del movil llegan un poco despues */
    try { speechSynthesis.addEventListener('voiceschanged', function () { if (!VOZ.q) repintar('guia', 'pedir'); }); } catch (e) {}
    window.addEventListener('resize', function () { setTimeout(traerla, 60); });
    /* el punto del boton SOS (el semaforo no esta en verde, o ha habido un terremoto fuerte), tambien en el de los modos */
    var pu = D.getElementById('v19-nav-sos-punto'), punto = function () { H.classList.toggle('ms-ojo', !!pu && !pu.hidden); }; if (pu) { new MutationObserver(punto).observe(pu, { attributes: true, attributeFilter: ['hidden', 'class'] }); punto(); }
    /* si el de siempre ya estaba abierto (se entro por un enlace, y este fichero llega despues), se pasa aqui; si ya se estaba leyendo, no */
    var sc = D.getElementById('sos-scroll'), p0 = D.getElementById('sos-panel'); if (activo() && p0 && !p0.hidden && !(sc && sc.scrollTop > 40)) { if (sos()) traerla(); }
    if (Z.abierto()) pintar(false); H.classList.add('mo-sosya'); U.pintarBarra();
  }
  /* para modulos/modos-hoy.js y para tools/probar_modos_sos.js */
  M.sos = { abrir: abrirVista, girar: girar, paginas: MIAS.slice(), filas: MODOS_SOS_UI, buscar: buscar, urgencias: abiertas, senalEn: senalEn, ritmo: ritmo, cerrarCapa: cerrarCapa, ocupado: function () { return !!CAPA; }, rapido: RAPIDO, grupos: GRUPOS, dibujos: DIB,
    estado: function () { return { pos: POS, mide: SIGUE != null, mal: MALPOS, voz: VOZ.q, capa: CAPA ? CAPA.c.className : '', ritmo: RIT && { modo: RIT.modo, on: RIT.on, n: RIT.n, sopla: !!RIT.sopla, dados: RIT.dados }, sonido: AC ? AC.state : '' }; } };
  iniciar();
})();
