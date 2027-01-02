/* modulos/modos-dia.js — LOS TRES MODOS, SEGUNDO TROZO: Mi día, guaguas y tranvía, y de A a B (nota 155, 25 de diciembre
   de 2026). Las secciones 06 a 09 del diseño V9 de Jerome.

   QUE ES. Las paginas de dentro de dos paneles de siempre: #route-panel (Mi dia y el trayecto de A a B) y #bus-panel
   (guaguas). El panel se abre, se cierra y se encoge como siempre, lo abra quien lo abra; aqui, lo de dentro:
     Mi día    casa (la ruta, o por donde empezar) · anadir · tiempo · gustos · zona · medio · plan
     Trayecto  ab, con su resultado: en guagua paso a paso, en coche y a pie; y «cuándo», el dia y la hora de salir
     Guaguas   guaguas (buscar, lo de cerca, los aeropuertos, las lineas) · linea · parada · cerca · aeropuertos · mover

   LO QUE NO HACE. No calcula nada por su cuenta que la app ya calcule: el planificador es dpiGenerate; las guaguas,
   findBestBusPlan con el horario de TITSA; el coche, calculateRoute. La ruta del dia es dayTripStops, y A y B, routeOrigin
   y routeDest: por eso al cambiar de modo, o al volver al diseño de siempre, sigue todo. Las cajas donde se escribe una
   direccion son las de siempre (TG_DIRECCIONES), con otra ropa (modos-dia.css).

   LO NUEVO, Y CON QUE DATOS. El orden de las paradas (subir, bajar, arrastrar, «el camino mas corto» con dpOrdenar) y
   deshacer; lo que hay entre una y la siguiente (dpTramo); la isla con sus puntos (ISLA, del poligono oficial de los
   municipios: tools/modos_isla.py); darle la vuelta a A y B; salir otro dia u otra hora (reloj(): las mismas funciones con
   otra fechaCanaria y otra horaCanaria, que es como las prueba tools/probar_guaguas.js); la ultima guagua de vuelta; la
   pagina de cada linea y de cada parada, con el horario de TITSA (datos/titsa-horarios.json) donde lo hay y, donde no, su
   frecuencia, dicha como lo que es. Lo que no se sabe no sale.

   COMO SE PINTA. Como modos.js: createElement y textContent; innerHTML, solo para los dibujos fijos de este fichero (ICO,
   de Lucide, ISC). Los textos, de MODOS_DIA_UI (once idiomas) o de los de la app, sin su emoji.

   tools/probar_modos_dia.js lo comprueba. */
(function () {
  'use strict';
  var M = window.TG_MODOS, U = M && M.util;
  if (!U || M.dia) return;
  var D = document, H = D.documentElement, h = U.h, bt = U.bt, ic = U.ic, T = U.T, S = U.S, ICO = U.ICO;
  var MODOS_DIA_UI = {
    "mdPaso": {"es": "Paso {n} de {m}", "en": "Step {n} of {m}", "fr": "Étape {n} sur {m}", "de": "Schritt {n} von {m}", "it": "Passo {n} di {m}", "nl": "Stap {n} van {m}", "zh": "第 {n} 步，共 {m} 步", "zht": "第 {n} 步，共 {m} 步", "bg": "Стъпка {n} от {m}", "pl": "Krok {n} z {m}", "ro": "Pasul {n} din {m}"},
    "mdTrayecto": {"es": "Trayecto", "en": "Trip", "fr": "Trajet", "de": "Strecke", "it": "Tragitto", "nl": "Rit", "zh": "路线", "zht": "路線", "bg": "Пътуване", "pl": "Przejazd", "ro": "Drum"},
    "mdTransporte": {"es": "Transporte", "en": "Transport", "fr": "Transports", "de": "Verkehr", "it": "Trasporti", "nl": "Vervoer", "zh": "交通", "zht": "交通", "bg": "Транспорт", "pl": "Transport", "ro": "Transport"},
    "mdSuRuta": {"es": "Su ruta", "en": "Your route", "fr": "Votre itinéraire", "de": "Ihre Route", "it": "Il Suo percorso", "nl": "Uw route", "zh": "您的路线", "zht": "您的路線", "bg": "Вашият маршрут", "pl": "Trasa dnia", "ro": "Traseul dvs."},
    "mdPrepare": {"es": "Prepare su día", "en": "Plan your day", "fr": "Préparez votre journée", "de": "Planen Sie Ihren Tag", "it": "Prepari la Sua giornata", "nl": "Plan uw dag", "zh": "规划您的一天", "zht": "規劃您的一天", "bg": "Подгответе деня си", "pl": "Plan dnia", "ro": "Pregătiți-vă ziua"},
    "mdPrepareTxt": {"es": "Pida una propuesta o elija usted las paradas.", "en": "Ask for a suggestion or choose the stops yourself.", "fr": "Demandez une proposition ou choisissez vous-même les étapes.", "de": "Lassen Sie sich etwas vorschlagen oder wählen Sie die Stopps selbst.", "it": "Chieda una proposta o scelga Lei le tappe.", "nl": "Vraag een voorstel of kies zelf de stops.", "zh": "让我们推荐，或自己选择站点。", "zht": "讓我們推薦，或自己選擇站點。", "bg": "Поискайте предложение или изберете сами спирките.", "pl": "Można poprosić o propozycję albo samodzielnie wybrać przystanki.", "ro": "Cereți o propunere sau alegeți chiar dvs. opririle."},
    "mdVisitaDia": {"es": "Elija Norte, Sur o Cumbre y añada con + los lugares que quiera visitar. Los verá en su orden, con lo que se tarda de uno a otro, y puede cambiarlos, quitarlos o abrir la ruta en el mapa de su teléfono. El plan de «Organice su día» también se guarda aquí.", "en": "Pick North, South or Summit and add the places you want to visit with +. You’ll see them in order, with the time from one to the next, and you can reorder them, remove them or open the route in your phone’s maps. Your “Plan your day” itinerary is saved here too.", "fr": "Choisissez Nord, Sud ou Sommet et ajoutez avec + les lieux que vous voulez visiter. Vous les verrez dans l’ordre, avec le temps de l’un à l’autre ; vous pouvez les déplacer, les retirer ou ouvrir l’itinéraire dans le plan de votre téléphone. Le programme de « Organisez votre journée » s’enregistre aussi ici.", "de": "Wählen Sie Norden, Süden oder Gipfel und fügen Sie mit + die Orte hinzu, die Sie besuchen möchten. Sie sehen sie der Reihe nach, mit der Zeit von einem zum nächsten, und können sie umstellen, entfernen oder die Route in der Karten-App öffnen. Auch der Plan aus „Tag planen“ wird hier gespeichert.", "it": "Scelga Nord, Sud o Vetta e aggiunga con + i luoghi che vuole visitare. Li vedrà in ordine, con il tempo da uno all’altro, e può spostarli, toglierli o aprire il percorso nelle mappe del telefono. Anche il piano di «Organizzi la Sua giornata» si salva qui.", "nl": "Kies Noord, Zuid of Top en voeg met + de plekken toe die u wilt bezoeken. U ziet ze op volgorde, met de reistijd van de een naar de ander, en u kunt ze verplaatsen, verwijderen of de route openen in de kaarten-app. Ook het plan van “Plan uw dag” wordt hier bewaard.", "zh": "选择北部、南部或山顶，用+添加想去的地点。它们会按顺序显示，并标出相互之间的路程时间；您可以调整、移除，或在手机地图中打开路线。“规划您的一天”的行程也会保存在这里。", "zht": "選擇北部、南部或山頂，用+加入想去的地點。它們會依序顯示，並標出彼此之間的路程時間；您可以調整、移除，或在手機地圖中開啟路線。「規劃您的一天」的行程也會儲存在這裡。", "bg": "Изберете Север, Юг или Планината и добавете с + местата, които искате да посетите. Ще ги видите подредени, с времето от едно до друго, и можете да ги размествате, да ги премахвате или да отворите маршрута в картите на телефона. Планът от „Подредете деня си“ също се пази тук.", "pl": "Po wyborze Północy, Południa albo Szczytu przyciskiem + dodaje się miejsca do odwiedzenia. Widać je po kolei, z czasem przejazdu między nimi; można je przestawiać, usuwać albo otworzyć trasę w mapach telefonu. Plan z sekcji „Planowanie dnia” też zapisuje się tutaj.", "ro": "Alegeți Nord, Sud sau Zona înaltă și adăugați cu + locurile pe care doriți să le vizitați. Le vedeți în ordine, cu timpul de la unul la altul, și le puteți muta, elimina sau deschide traseul în hărțile telefonului. Și planul din „Organizați-vă ziua” se salvează aici."},
    "mdTransbordos": {"es": "{n} transbordo|{n} transbordos", "en": "{n} change|{n} changes", "fr": "{n} correspondance|{n} correspondances", "de": "{n} Umstieg|{n} Umstiege", "it": "{n} cambio|{n} cambi", "nl": "{n} overstap|{n} overstappen", "zh": "换乘 {n} 次", "zht": "轉乘 {n} 次", "bg": "{n} прекачване|{n} прекачвания", "pl": "{n} przesiadka|{n} przesiadki|{n} przesiadek", "ro": "{n} schimbare|{n} schimbări|{n} de schimbări"},
    "mdNParadas": {"es": "{n} parada|{n} paradas", "en": "{n} stop|{n} stops", "fr": "{n} étape|{n} étapes", "de": "{n} Stopp|{n} Stopps", "it": "{n} tappa|{n} tappe", "nl": "{n} stop|{n} stops", "zh": "{n} 站", "zht": "{n} 站", "bg": "{n} спирка|{n} спирки", "pl": "{n} przystanek|{n} przystanki|{n} przystanków", "ro": "{n} oprire|{n} opriri|{n} de opriri"},
    "mdNLugares": {"es": "{n} lugar|{n} lugares", "en": "{n} place|{n} places", "fr": "{n} lieu|{n} lieux", "de": "{n} Ort|{n} Orte", "it": "{n} luogo|{n} luoghi", "nl": "{n} plek|{n} plekken", "zh": "{n} 个地点", "zht": "{n} 個地點", "bg": "{n} място|{n} места", "pl": "{n} miejsce|{n} miejsca|{n} miejsc", "ro": "{n} loc|{n} locuri|{n} de locuri"},
    "mdTotal": {"es": "~{t} en total: {v} de visitas y {c} de camino", "en": "~{t} in all: {v} of visits and {c} getting around", "fr": "~{t} au total : {v} de visites et {c} de trajet", "de": "~{t} insgesamt: {v} Besichtigung und {c} Weg", "it": "~{t} in totale: {v} di visite e {c} di strada", "nl": "~{t} in totaal: {v} bezoeken en {c} onderweg", "zh": "共约 {t}：游览 {v}，路上 {c}", "zht": "共約 {t}：遊覽 {v}，路上 {c}", "bg": "общо ~{t}: {v} за посещения и {c} път", "pl": "łącznie ~{t}: {v} zwiedzania i {c} drogi", "ro": "~{t} în total: {v} de vizite și {c} de drum"},
    "mdVisitas": {"es": "~{v} de visitas", "en": "~{v} of visits", "fr": "~{v} de visites", "de": "~{v} Besichtigung", "it": "~{v} di visite", "nl": "~{v} bezoeken", "zh": "游览约 {v}", "zht": "遊覽約 {v}", "bg": "~{v} за посещения", "pl": "~{v} zwiedzania", "ro": "~{v} de vizite"},
    "mdCerrado": {"es": "Cerrado", "en": "Closed", "fr": "Fermé", "de": "Geschlossen", "it": "Chiuso", "nl": "Gesloten", "zh": "已关闭", "zht": "已關閉", "bg": "Затворено", "pl": "Zamknięte", "ro": "Închis"},
    "mdRestringido": {"es": "Acceso restringido", "en": "Restricted access", "fr": "Accès restreint", "de": "Zugang eingeschränkt", "it": "Accesso limitato", "nl": "Beperkte toegang", "zh": "限制进入", "zht": "限制進入", "bg": "Ограничен достъп", "pl": "Dostęp ograniczony", "ro": "Acces restricționat"},
    "mdSoloReserva": {"es": "Solo con reserva", "en": "By booking only", "fr": "Sur réservation uniquement", "de": "Nur mit Reservierung", "it": "Solo su prenotazione", "nl": "Alleen met reservering", "zh": "仅限预约", "zht": "僅限預約", "bg": "Само с резервация", "pl": "Tylko z rezerwacją", "ro": "Doar cu rezervare"},
    "mdReserva": {"es": "Reserva necesaria", "en": "Booking required", "fr": "Réservation nécessaire", "de": "Reservierung nötig", "it": "Prenotazione necessaria", "nl": "Reservering nodig", "zh": "需要预约", "zht": "需要預約", "bg": "Нужна е резервация", "pl": "Wymagana rezerwacja", "ro": "Rezervare necesară"},
    "mdSubir": {"es": "Subir", "en": "Move up", "fr": "Monter", "de": "Nach oben", "it": "Su", "nl": "Omhoog", "zh": "上移", "zht": "上移", "bg": "Нагоре", "pl": "W górę", "ro": "Mai sus"},
    "mdBajar": {"es": "Bajar", "en": "Move down", "fr": "Descendre", "de": "Nach unten", "it": "Giù", "nl": "Omlaag", "zh": "下移", "zht": "下移", "bg": "Надолу", "pl": "W dół", "ro": "Mai jos"},
    "mdQuitar": {"es": "Quitar", "en": "Remove", "fr": "Retirer", "de": "Entfernen", "it": "Togliere", "nl": "Verwijderen", "zh": "移除", "zht": "移除", "bg": "Премахване", "pl": "Usuń", "ro": "Eliminați"},
    "mdOtro": {"es": "Cambiar por otro", "en": "Swap for another", "fr": "Changer pour un autre", "de": "Gegen einen anderen tauschen", "it": "Cambiare con un altro", "nl": "Wisselen voor een andere", "zh": "换一个", "zht": "換一個", "bg": "Смяна с друго", "pl": "Zamień na inne", "ro": "Schimbați cu altul"},
    "mdQuitada": {"es": "{p} ya no está en la ruta", "en": "{p} is no longer on the route", "fr": "{p} n’est plus dans l’itinéraire", "de": "{p} ist nicht mehr auf der Route", "it": "{p} non è più nel percorso", "nl": "{p} staat niet meer in de route", "zh": "{p} 已从路线中移除", "zht": "{p} 已從路線中移除", "bg": "{p} вече не е в маршрута", "pl": "{p}: usunięto z trasy", "ro": "{p} nu mai este în traseu"},
    "mdOrdenada": {"es": "Ruta ordenada: {a} en vez de {b}", "en": "Route reordered: {a} instead of {b}", "fr": "Itinéraire réorganisé : {a} au lieu de {b}", "de": "Route neu geordnet: {a} statt {b}", "it": "Percorso riordinato: {a} invece di {b}", "nl": "Route opnieuw geordend: {a} in plaats van {b}", "zh": "路线已重排：{a}，原为 {b}", "zht": "路線已重排：{a}，原為 {b}", "bg": "Маршрутът е подреден: {a} вместо {b}", "pl": "Trasa ułożona na nowo: {a} zamiast {b}", "ro": "Traseu reordonat: {a} în loc de {b}"},
    "mdYaCorta": {"es": "Ya es el camino más corto", "en": "This is already the shortest way", "fr": "C’est déjà le chemin le plus court", "de": "Das ist schon der kürzeste Weg", "it": "È già la strada più corta", "nl": "Dit is al de kortste weg", "zh": "已经是最短路线", "zht": "已經是最短路線", "bg": "Това вече е най-краткият път", "pl": "To już najkrótsza droga", "ro": "Este deja cel mai scurt drum"},
    "mdAbrirEn": {"es": "Abrir en {m}", "en": "Open in {m}", "fr": "Ouvrir dans {m}", "de": "In {m} öffnen", "it": "Aprire in {m}", "nl": "Openen in {m}", "zh": "在 {m} 中打开", "zht": "在 {m} 中開啟", "bg": "Отваряне в {m}", "pl": "Otwórz w {m}", "ro": "Deschideți în {m}"},
    "mdAbrirMapa": {"es": "Abrir la ruta en el mapa", "en": "Open the route on a map", "fr": "Ouvrir l’itinéraire sur la carte", "de": "Route in der Karten-App öffnen", "it": "Aprire il percorso sulla mappa", "nl": "De route openen op de kaart", "zh": "在地图应用中打开路线", "zht": "在地圖應用程式中開啟路線", "bg": "Отваряне на маршрута в карта", "pl": "Otwórz trasę w mapach", "ro": "Deschideți traseul pe hartă"},
    "mdAbrirMapaTxt": {"es": "Se abre en la app de mapas de su móvil, con las paradas en este orden.", "en": "It opens in your phone’s maps app, with the stops in this order.", "fr": "Il s’ouvre dans l’app de cartes de votre téléphone, avec les étapes dans cet ordre.", "de": "Sie öffnet sich in der Karten-App Ihres Handys, mit den Stopps in dieser Reihenfolge.", "it": "Si apre nell’app di mappe del Suo telefono, con le tappe in quest’ordine.", "nl": "De route opent in de kaartenapp van uw telefoon, met de stops in deze volgorde.", "zh": "将在您手机的地图应用中打开，站点按此顺序排列。", "zht": "將在您手機的地圖應用程式中開啟，站點依此順序排列。", "bg": "Отваря се в приложението за карти на телефона Ви, със спирките в този ред.", "pl": "Otworzy się w aplikacji z mapami w telefonie, z przystankami w tej kolejności.", "ro": "Se deschide în aplicația de hărți a telefonului, cu opririle în această ordine."},
    "mdIrPrimera": {"es": "Ir a la primera parada", "en": "Go to the first stop", "fr": "Aller à la première étape", "de": "Zum ersten Stopp", "it": "Andare alla prima tappa", "nl": "Naar de eerste stop", "zh": "前往第一站", "zht": "前往第一站", "bg": "Към първата спирка", "pl": "Do pierwszego przystanku", "ro": "Spre prima oprire"},
    "mdIrAB": {"es": "Ir de A a B", "en": "Go from A to B", "fr": "Aller de A à B", "de": "Von A nach B", "it": "Andare da A a B", "nl": "Van A naar B", "zh": "从 A 到 B", "zht": "從 A 到 B", "bg": "От А до Б", "pl": "Trasa z A do B", "ro": "De la A la B"},
    "mdIrABTxt": {"es": "Un solo trayecto", "en": "A single trip", "fr": "Un seul trajet", "de": "Eine einzelne Strecke", "it": "Un solo tragitto", "nl": "Eén enkele rit", "zh": "单程路线", "zht": "單程路線", "bg": "Само едно пътуване", "pl": "Jeden przejazd", "ro": "Un singur drum"},
    "mdCorto": {"es": "El camino más corto", "en": "The shortest way", "fr": "Le chemin le plus court", "de": "Der kürzeste Weg", "it": "La strada più corta", "nl": "De kortste weg", "zh": "最短路线", "zht": "最短路線", "bg": "Най-краткият път", "pl": "Najkrótsza droga", "ro": "Cel mai scurt drum"},
    "mdVaciar": {"es": "Vaciar la ruta", "en": "Clear the route", "fr": "Vider l’itinéraire", "de": "Route leeren", "it": "Svuotare il percorso", "nl": "Route leegmaken", "zh": "清空路线", "zht": "清空路線", "bg": "Изчистване на маршрута", "pl": "Wyczyść trasę", "ro": "Goliți traseul"},
    "mdVaciada": {"es": "La ruta está vacía", "en": "The route is empty", "fr": "L’itinéraire est vide", "de": "Die Route ist leer", "it": "Il percorso è vuoto", "nl": "De route is leeg", "zh": "路线已清空", "zht": "路線已清空", "bg": "Маршрутът е празен", "pl": "Trasa jest pusta", "ro": "Traseul este gol"},
    "mdOrdenTxt": {"es": "Use las flechas o arrastre cada parada.", "en": "Use the arrows or drag each stop.", "fr": "Utilisez les flèches ou faites glisser chaque étape.", "de": "Nutzen Sie die Pfeile oder ziehen Sie die Stopps.", "it": "Usi le frecce o trascini ogni tappa.", "nl": "Gebruik de pijlen of versleep de stops.", "zh": "用箭头调整，或拖动站点。", "zht": "用箭頭調整，或拖曳站點。", "bg": "Използвайте стрелките или плъзнете спирките.", "pl": "Kolejność można zmienić strzałkami lub przeciągając przystanki.", "ro": "Folosiți săgețile sau trageți fiecare oprire."},
    "mdListo": {"es": "Listo", "en": "Done", "fr": "Terminé", "de": "Fertig", "it": "Fatto", "nl": "Klaar", "zh": "完成", "zht": "完成", "bg": "Готово", "pl": "Gotowe", "ro": "Gata"},
    "mdAnadir": {"es": "Añadir paradas", "en": "Add stops", "fr": "Ajouter des étapes", "de": "Stopps hinzufügen", "it": "Aggiungere tappe", "nl": "Stops toevoegen", "zh": "添加站点", "zht": "新增站點", "bg": "Добавяне на спирки", "pl": "Dodawanie przystanków", "ro": "Adăugați opriri"},
    "mdAnadirTxt": {"es": "Por zona, de favoritos o buscando", "en": "By area, from favourites or by searching", "fr": "Par zone, depuis vos favoris ou en cherchant", "de": "Nach Gegend, aus den Favoriten oder per Suche", "it": "Per zona, dai preferiti o cercando", "nl": "Per gebied, uit favorieten of door te zoeken", "zh": "按区域、从收藏或搜索", "zht": "依區域、從收藏或搜尋", "bg": "По зона, от любимите или с търсене", "pl": "Według regionu, z ulubionych lub przez wyszukiwanie", "ro": "După zonă, din favorite sau căutând"},
    "mdOrden": {"es": "Cambiar el orden", "en": "Change the order", "fr": "Changer l’ordre", "de": "Reihenfolge ändern", "it": "Cambiare l’ordine", "nl": "Volgorde wijzigen", "zh": "调整顺序", "zht": "調整順序", "bg": "Промяна на реда", "pl": "Zmiana kolejności", "ro": "Schimbați ordinea"},
    "mdOrdenSub": {"es": "Subir, bajar o quitar", "en": "Move up, down or remove", "fr": "Monter, descendre ou retirer", "de": "Nach oben, nach unten oder entfernen", "it": "Spostare o togliere", "nl": "Omhoog, omlaag of verwijderen", "zh": "上移、下移或移除", "zht": "上移、下移或移除", "bg": "Нагоре, надолу или премахване", "pl": "W górę, w dół lub usunięcie", "ro": "Mai sus, mai jos sau eliminare"},
    "mdEnviar": {"es": "Enviar el plan", "en": "Send the plan", "fr": "Envoyer le programme", "de": "Plan senden", "it": "Inviare il piano", "nl": "Het plan versturen", "zh": "发送行程", "zht": "傳送行程", "bg": "Изпращане на плана", "pl": "Wyślij plan", "ro": "Trimiteți planul"},
    "mdEnviarTxt": {"es": "Con la ruta para abrir en el mapa", "en": "With the route, ready to open on a map", "fr": "Avec l’itinéraire à ouvrir sur la carte", "de": "Mit der Route zum Öffnen in der Karte", "it": "Con il percorso da aprire sulla mappa", "nl": "Met de route om op de kaart te openen", "zh": "附带可在地图中打开的路线", "zht": "附帶可在地圖中開啟的路線", "bg": "С маршрута, готов за отваряне в карта", "pl": "Z trasą do otwarcia w mapach", "ro": "Cu traseul de deschis pe hartă"},
    "mdGpx": {"es": "Descargar la ruta", "en": "Download the route", "fr": "Télécharger l’itinéraire", "de": "Route herunterladen", "it": "Scaricare il percorso", "nl": "De route downloaden", "zh": "下载路线", "zht": "下載路線", "bg": "Изтегляне на маршрута", "pl": "Pobierz trasę", "ro": "Descărcați traseul"},
    "mdGpxTxt": {"es": "Fichero GPX para otras apps", "en": "GPX file for other apps", "fr": "Fichier GPX pour d’autres applications", "de": "GPX-Datei für andere Apps", "it": "File GPX per altre app", "nl": "GPX-bestand voor andere apps", "zh": "供其他应用使用的 GPX 文件", "zht": "供其他應用程式使用的 GPX 檔案", "bg": "GPX файл за други приложения", "pl": "Plik GPX do innych aplikacji", "ro": "Fișier GPX pentru alte aplicații"},
    "mdSugerir": {"es": "Sugerirme un plan", "en": "Suggest a plan", "fr": "Me proposer un programme", "de": "Plan vorschlagen lassen", "it": "Suggerirmi un piano", "nl": "Stel een plan voor", "zh": "为我推荐行程", "zht": "為我推薦行程", "bg": "Предложение за план", "pl": "Zaproponuj plan", "ro": "Propuneți-mi un plan"},
    "mdSugerirTxt": {"es": "Según su tiempo y sus gustos", "en": "Based on your time and tastes", "fr": "Selon votre temps et vos goûts", "de": "Nach Zeit und Interessen", "it": "Secondo il tempo e i gusti", "nl": "Op basis van tijd en smaak", "zh": "根据时间和喜好", "zht": "依時間和喜好", "bg": "Според времето и вкуса Ви", "pl": "Według czasu i upodobań", "ro": "După timp și preferințe"},
    "mdDeFavoritos": {"es": "De mis favoritos", "en": "From my favourites", "fr": "Depuis mes favoris", "de": "Aus meinen Favoriten", "it": "Dai miei preferiti", "nl": "Uit mijn favorieten", "zh": "从我的收藏中选", "zht": "從我的收藏中選", "bg": "От моите любими", "pl": "Z moich ulubionych", "ro": "Din favoritele mele"},
    "mdSinFavoritos": {"es": "Aún no hay: toque ☆ en un lugar", "en": "None yet: tap ☆ on a place", "fr": "Aucun pour l’instant : touchez ☆ sur un lieu", "de": "Noch keine: Tippen Sie bei einem Ort auf ☆", "it": "Ancora nessuno: tocchi ☆ su un luogo", "nl": "Nog geen: tik op ☆ bij een plek", "zh": "暂无：在地点中点按 ☆", "zht": "暫無：在地點中點按 ☆", "bg": "Още няма: докоснете ☆ на някое място", "pl": "Jeszcze pusto: wystarczy dotknąć ☆ przy miejscu", "ro": "Încă niciunul: atingeți ☆ la un loc"},
    "mdEnMapa": {"es": "Buscar en el mapa", "en": "Search on the map", "fr": "Chercher sur la carte", "de": "Auf der Karte suchen", "it": "Cercare sulla mappa", "nl": "Zoeken op de kaart", "zh": "在地图上查找", "zht": "在地圖上尋找", "bg": "Търсене на картата", "pl": "Szukaj na mapie", "ro": "Căutați pe hartă"},
    "mdEnMapaTxt": {"es": "Abra un lugar y añádalo", "en": "Open a place and add it", "fr": "Ouvrez un lieu et ajoutez-le", "de": "Ort öffnen und hinzufügen", "it": "Apra un luogo e lo aggiunga", "nl": "Open een plek en voeg die toe", "zh": "打开地点并添加", "zht": "開啟地點並新增", "bg": "Отворете място и го добавете", "pl": "Po otwarciu miejsca można je dodać", "ro": "Deschideți un loc și adăugați-l"},
    "mdAnadirAyu": {"es": "Toque + para añadir. Puede mezclar zonas.", "en": "Tap + to add. You can mix areas.", "fr": "Touchez + pour ajouter. Vous pouvez mélanger les zones.", "de": "Tippen Sie auf +, um hinzuzufügen. Sie können Gegenden mischen.", "it": "Tocchi + per aggiungere. Può mescolare le zone.", "nl": "Tik op + om toe te voegen. U kunt gebieden combineren.", "zh": "点按 + 添加，可以混搭不同区域。", "zht": "點按 + 新增，可以混搭不同區域。", "bg": "Докоснете +, за да добавите. Можете да смесвате зони.", "pl": "Dodaje się znakiem +. Regiony można łączyć.", "ro": "Atingeți + ca să adăugați. Puteți combina zonele."},
    "mdBuscarLugar": {"es": "Buscar un lugar", "en": "Search for a place", "fr": "Chercher un lieu", "de": "Ort suchen", "it": "Cercare un luogo", "nl": "Een plek zoeken", "zh": "搜索地点", "zht": "搜尋地點", "bg": "Търсене на място", "pl": "Szukaj miejsca", "ro": "Căutați un loc"},
    "mdVerRuta": {"es": "Ver mi ruta ({n})", "en": "See my route ({n})", "fr": "Voir mon itinéraire ({n})", "de": "Meine Route ansehen ({n})", "it": "Vedere il mio percorso ({n})", "nl": "Mijn route bekijken ({n})", "zh": "查看我的路线（{n}）", "zht": "檢視我的路線（{n}）", "bg": "Моят маршрут ({n})", "pl": "Zobacz moją trasę ({n})", "ro": "Vedeți traseul meu ({n})"},
    "mdVerRuta0": {"es": "Añada la primera parada", "en": "Add the first stop", "fr": "Ajoutez la première étape", "de": "Ersten Stopp hinzufügen", "it": "Aggiunga la prima tappa", "nl": "Voeg de eerste stop toe", "zh": "请添加第一站", "zht": "請新增第一站", "bg": "Добавете първата спирка", "pl": "Brak przystanków", "ro": "Adăugați prima oprire"},
    "mdTiempoTxt": {"es": "Cuentan las visitas y los traslados.", "en": "Visits and travel are both included.", "fr": "Visites et trajets compris.", "de": "Besichtigungen und Wege sind eingerechnet.", "it": "Visite e spostamenti compresi.", "nl": "Bezoeken en reistijd tellen mee.", "zh": "包括游览和路上的时间。", "zht": "包括遊覽和路上的時間。", "bg": "Включени са посещенията и пътят.", "pl": "Liczy się zwiedzanie i dojazdy.", "ro": "Sunt incluse vizitele și drumurile."},
    "mdSeguirN": {"es": "Seguir ({n})", "en": "Continue ({n})", "fr": "Continuer ({n})", "de": "Weiter ({n})", "it": "Continuare ({n})", "nl": "Verder ({n})", "zh": "继续（{n}）", "zht": "繼續（{n}）", "bg": "Напред ({n})", "pl": "Dalej ({n})", "ro": "Continuați ({n})"},
    "mdElijaUno": {"es": "Elija al menos uno", "en": "Choose at least one", "fr": "Choisissez-en au moins un", "de": "Wählen Sie mindestens eins", "it": "Ne scelga almeno uno", "nl": "Kies er minstens een", "zh": "请至少选择一项", "zht": "請至少選擇一項", "bg": "Изберете поне едно", "pl": "Potrzebny co najmniej jeden wybór", "ro": "Alegeți cel puțin una"},
    "mdGustosTxt": {"es": "Puede elegir varias cosas.", "en": "You can choose more than one.", "fr": "Vous pouvez en choisir plusieurs.", "de": "Sie können mehrere wählen.", "it": "Può sceglierne più di una.", "nl": "U kunt er meer dan één kiezen.", "zh": "可以多选。", "zht": "可以複選。", "bg": "Можете да изберете няколко.", "pl": "Można wybrać kilka.", "ro": "Puteți alege mai multe."},
    "mdGuagua": {"es": "Guagua", "en": "Bus", "fr": "Bus", "de": "Bus", "it": "Autobus", "nl": "Bus", "zh": "公交", "zht": "公車", "bg": "Автобус", "pl": "Autobus", "ro": "Autobuz"},
    "mdCoche": {"es": "Coche", "en": "Car", "fr": "Voiture", "de": "Auto", "it": "Auto", "nl": "Auto", "zh": "自驾", "zht": "自駕", "bg": "Кола", "pl": "Auto", "ro": "Mașină"},
    "mdPie": {"es": "A pie", "en": "On foot", "fr": "À pied", "de": "Zu Fuß", "it": "A piedi", "nl": "Te voet", "zh": "步行", "zht": "步行", "bg": "Пеша", "pl": "Pieszo", "ro": "Pe jos"},
    "mdPlanAB": {"es": "Planificar de A a B", "en": "Plan from A to B", "fr": "Itinéraire de A à B", "de": "Route von A nach B", "it": "Da A a B", "nl": "Route van A naar B", "zh": "规划从 A 到 B", "zht": "規劃從 A 到 B", "bg": "Маршрут от А до Б", "pl": "Trasa z A do B", "ro": "Traseu de la A la B"},
    "mdZonaTxt": {"es": "Toque el mapa o una de las opciones.", "en": "Tap the map or one of the options.", "fr": "Touchez la carte ou l’une des options.", "de": "Tippen Sie auf die Karte oder eine Option.", "it": "Tocchi la mappa o una delle opzioni.", "nl": "Tik op de kaart of op een van de opties.", "zh": "点按地图或任一选项。", "zht": "點按地圖或任一選項。", "bg": "Докоснете картата или някоя от опциите.", "pl": "Można dotknąć mapy albo jednej z opcji.", "ro": "Atingeți harta sau una dintre opțiuni."},
    "mdMedioTxt": {"es": "Las paradas y los tiempos dependen de cómo vaya.", "en": "Stops and times depend on how you travel.", "fr": "Les étapes et les temps dépendent de votre mode de transport.", "de": "Stopps und Zeiten hängen vom Verkehrsmittel ab.", "it": "Le tappe e i tempi dipendono da come si muove.", "nl": "Stops en tijden hangen af van uw vervoer.", "zh": "站点和时间取决于出行方式。", "zht": "站點和時間取決於交通方式。", "bg": "Спирките и времето зависят от начина на придвижване.", "pl": "Przystanki i czas zależą od środka transportu.", "ro": "Opririle și timpii depind de mijlocul de transport."},
    "mdCambiada": {"es": "{a} en lugar de {b}", "en": "{a} instead of {b}", "fr": "{a} à la place de {b}", "de": "{a} statt {b}", "it": "{a} al posto di {b}", "nl": "{a} in plaats van {b}", "zh": "{b} 已换成 {a}", "zht": "{b} 已換成 {a}", "bg": "{a} вместо {b}", "pl": "{a} zamiast {b}", "ro": "{a} în loc de {b}"},
    "mdUltima": {"es": "Es la única parada: no se puede quitar", "en": "It’s the only stop, so it can’t be removed", "fr": "C’est la seule étape : impossible de la retirer", "de": "Der einzige Stopp lässt sich nicht entfernen", "it": "È l’unica tappa: non si può togliere", "nl": "Dit is de enige stop en kan niet weg", "zh": "这是唯一的站点，无法移除", "zht": "這是唯一的站點，無法移除", "bg": "Това е единствената спирка и не може да се премахне", "pl": "To jedyny przystanek: nie można go usunąć", "ro": "Este singura oprire: nu poate fi eliminată"},
    "mdPuesto": {"es": "Guardado en su ruta", "en": "Saved to your route", "fr": "Enregistré dans votre itinéraire", "de": "In Ihrer Route gespeichert", "it": "Salvato nel Suo percorso", "nl": "Bewaard in uw route", "zh": "已保存到您的路线", "zht": "已儲存到您的路線", "bg": "Запазено в маршрута Ви", "pl": "Zapisano w trasie", "ro": "Salvat în traseul dvs."},
    "mdYaHay": {"es": "Su ruta ya tiene {n} parada|Su ruta ya tiene {n} paradas", "en": "Your route already has {n} stop|Your route already has {n} stops", "fr": "Votre itinéraire a déjà {n} étape|Votre itinéraire a déjà {n} étapes", "de": "Ihre Route hat schon {n} Stopp|Ihre Route hat schon {n} Stopps", "it": "Il Suo percorso ha già {n} tappa|Il Suo percorso ha già {n} tappe", "nl": "Uw route heeft al {n} stop|Uw route heeft al {n} stops", "zh": "您的路线已有 {n} 站", "zht": "您的路線已有 {n} 站", "bg": "Маршрутът Ви вече има {n} спирка|Маршрутът Ви вече има {n} спирки", "pl": "Na trasie jest już {n} przystanek|Na trasie są już {n} przystanki|Na trasie jest już {n} przystanków", "ro": "Traseul are deja {n} oprire|Traseul are deja {n} opriri|Traseul are deja {n} de opriri"},
    "mdYaHayTxt": {"es": "¿Añadimos el plan al final o cambia su ruta por esta?", "en": "Add the plan at the end, or replace your route with it?", "fr": "Ajouter le programme à la fin ou remplacer votre itinéraire ?", "de": "Soll der Plan ans Ende oder Ihre Route ersetzen?", "it": "Aggiungere il piano alla fine o sostituire il percorso?", "nl": "Het plan achteraan toevoegen of uw route vervangen?", "zh": "将行程加到末尾，还是替换现有路线？", "zht": "將行程加到末尾，還是取代現有路線？", "bg": "Да добавим плана накрая или да заменим маршрута?", "pl": "Dodać plan na końcu czy zastąpić nim trasę?", "ro": "Adăugăm planul la final sau înlocuim traseul?"},
    "mdJuntar": {"es": "Añadir al final", "en": "Add at the end", "fr": "Ajouter à la fin", "de": "Ans Ende", "it": "Aggiungere alla fine", "nl": "Achteraan toevoegen", "zh": "加到末尾", "zht": "加到末尾", "bg": "Добавяне накрая", "pl": "Dodaj na końcu", "ro": "Adăugați la final"},
    "mdSustituir": {"es": "Cambiar mi ruta", "en": "Replace my route", "fr": "Remplacer mon itinéraire", "de": "Route ersetzen", "it": "Sostituire il percorso", "nl": "Mijn route vervangen", "zh": "替换我的路线", "zht": "取代我的路線", "bg": "Замяна на маршрута", "pl": "Zastąp trasę", "ro": "Înlocuiți traseul"},
    "mdSinPlan": {"es": "Con eso no sale ningún plan", "en": "No plan fits those choices", "fr": "Aucun programme ne correspond", "de": "Dazu passt kein Plan", "it": "Così non esce nessun piano", "nl": "Hiermee lukt geen plan", "zh": "按这些条件无法生成行程", "zht": "依這些條件無法產生行程", "bg": "С тези избори не излиза план", "pl": "Z tych wyborów nie wychodzi żaden plan", "ro": "Cu aceste alegeri nu iese niciun plan"},
    "mdCambiarGustos": {"es": "Cambiar los gustos", "en": "Change your interests", "fr": "Changer les envies", "de": "Interessen ändern", "it": "Cambiare i gusti", "nl": "Interesses wijzigen", "zh": "更改喜好", "zht": "更改喜好", "bg": "Промяна на интересите", "pl": "Zmień zainteresowania", "ro": "Schimbați preferințele"},
    "mdCambiarZona": {"es": "Cambiar la zona", "en": "Change the area", "fr": "Changer de zone", "de": "Gegend ändern", "it": "Cambiare la zona", "nl": "Gebied wijzigen", "zh": "更改区域", "zht": "更改區域", "bg": "Промяна на зоната", "pl": "Zmień region", "ro": "Schimbați zona"},
    "mdPlan": {"es": "Su plan", "en": "Your plan", "fr": "Votre programme", "de": "Ihr Plan", "it": "Il Suo piano", "nl": "Uw plan", "zh": "您的行程", "zht": "您的行程", "bg": "Вашият план", "pl": "Plan dnia", "ro": "Planul dvs."},
    "mdOtroPlan": {"es": "Otra propuesta", "en": "Another suggestion", "fr": "Une autre proposition", "de": "Anderer Vorschlag", "it": "Un’altra proposta", "nl": "Een ander voorstel", "zh": "换一个方案", "zht": "換一個方案", "bg": "Друго предложение", "pl": "Inna propozycja", "ro": "Altă propunere"},
    "mdOtroPlanTxt": {"es": "Con lo mismo que ha elegido", "en": "With the same choices", "fr": "Avec les mêmes choix", "de": "Mit derselben Auswahl", "it": "Con le stesse scelte", "nl": "Met dezelfde keuzes", "zh": "条件不变", "zht": "條件不變", "bg": "Със същия избор", "pl": "Z tymi samymi wyborami", "ro": "Cu aceleași alegeri"},
    "mdAFavoritos": {"es": "Guardar en favoritos", "en": "Save to favourites", "fr": "Enregistrer en favoris", "de": "Als Favoriten speichern", "it": "Salvare nei preferiti", "nl": "Bewaren als favoriet", "zh": "存入收藏", "zht": "存入收藏", "bg": "Запазване в любими", "pl": "Zapisz w ulubionych", "ro": "Salvați la favorite"},
    "mdAFavoritosTxt": {"es": "Los lugares de este plan", "en": "The places in this plan", "fr": "Les lieux de ce programme", "de": "Die Orte dieses Plans", "it": "I luoghi di questo piano", "nl": "De plekken in dit plan", "zh": "此行程中的地点", "zht": "此行程中的地點", "bg": "Местата от този план", "pl": "Miejsca z tego planu", "ro": "Locurile din acest plan"},
    "mdFavN": {"es": "Añadidos a favoritos: {n}", "en": "Added to favourites: {n}", "fr": "Ajoutés aux favoris : {n}", "de": "Zu den Favoriten hinzugefügt: {n}", "it": "Aggiunti ai preferiti: {n}", "nl": "Toegevoegd aan favorieten: {n}", "zh": "已加入收藏：{n}", "zht": "已加入收藏：{n}", "bg": "Добавени в любими: {n}", "pl": "Dodano do ulubionych: {n}", "ro": "Adăugate la favorite: {n}"},
    "mdFavYa": {"es": "Ya estaban en sus favoritos", "en": "They were already in your favourites", "fr": "Ils étaient déjà dans vos favoris", "de": "Sie waren schon in Ihren Favoriten", "it": "Erano già nei Suoi preferiti", "nl": "Ze stonden al bij uw favorieten", "zh": "已在您的收藏中", "zht": "已在您的收藏中", "bg": "Вече бяха в любимите Ви", "pl": "Te miejsca już są w ulubionych", "ro": "Erau deja în favoritele dvs."},
    "mdUsar": {"es": "Usar este plan", "en": "Use this plan", "fr": "Utiliser ce programme", "de": "Diesen Plan verwenden", "it": "Usare questo piano", "nl": "Dit plan gebruiken", "zh": "使用此行程", "zht": "使用此行程", "bg": "Използване на този план", "pl": "Użyj tego planu", "ro": "Folosiți acest plan"},
    "mdAeroSur": {"es": "Aeropuerto Tenerife Sur (TFS)", "en": "Tenerife South Airport (TFS)", "fr": "Aéroport de Tenerife-Sud (TFS)", "de": "Flughafen Teneriffa Süd (TFS)", "it": "Aeroporto di Tenerife Sud (TFS)", "nl": "Luchthaven Tenerife Zuid (TFS)", "zh": "特内里费南部机场 (TFS)", "zht": "特內里費南部機場 (TFS)", "bg": "Летище Тенерифе Юг (TFS)", "pl": "Lotnisko Teneryfa Południowa (TFS)", "ro": "Aeroportul Tenerife Sud (TFS)"},
    "mdAeroNorte": {"es": "Aeropuerto Tenerife Norte (TFN)", "en": "Tenerife North Airport (TFN)", "fr": "Aéroport de Tenerife-Nord (TFN)", "de": "Flughafen Teneriffa Nord (TFN)", "it": "Aeroporto di Tenerife Nord (TFN)", "nl": "Luchthaven Tenerife Noord (TFN)", "zh": "特内里费北部机场 (TFN)", "zht": "特內里費北部機場 (TFN)", "bg": "Летище Тенерифе Север (TFN)", "pl": "Lotnisko Teneryfa Północna (TFN)", "ro": "Aeroportul Tenerife Nord (TFN)"},
    "mdCercaDe": {"es": "Cerca de {p}", "en": "Near {p}", "fr": "Près de : {p}", "de": "In der Nähe von {p}", "it": "Vicino a {p}", "nl": "In de buurt van {p}", "zh": "{p}附近", "zht": "{p}附近", "bg": "Близо до {p}", "pl": "W pobliżu: {p}", "ro": "Aproape de {p}"},
    "mdPuntoMapa": {"es": "Punto del mapa", "en": "Point on the map", "fr": "Point sur la carte", "de": "Punkt auf der Karte", "it": "Punto sulla mappa", "nl": "Punt op de kaart", "zh": "地图上的点", "zht": "地圖上的點", "bg": "Точка от картата", "pl": "Punkt na mapie", "ro": "Punct de pe hartă"},
    "mdABTxt": {"es": "Escriba una dirección, toque el mapa o use su ubicación.", "en": "Type an address, tap the map or use your location.", "fr": "Saisissez une adresse, touchez la carte ou utilisez votre position.", "de": "Geben Sie eine Adresse ein, tippen Sie auf die Karte oder nutzen Sie Ihren Standort.", "it": "Scriva un indirizzo, tocchi la mappa o usi la Sua posizione.", "nl": "Typ een adres, tik op de kaart of gebruik uw locatie.", "zh": "输入地址、点按地图或使用您的位置。", "zht": "輸入地址、點按地圖或使用您的位置。", "bg": "Въведете адрес, докоснете картата или използвайте местоположението си.", "pl": "Można wpisać adres, dotknąć mapy albo użyć swojej lokalizacji.", "ro": "Scrieți o adresă, atingeți harta sau folosiți locația dvs."},
    "mdGirar": {"es": "Dar la vuelta al trayecto", "en": "Reverse the trip", "fr": "Inverser le trajet", "de": "Strecke umkehren", "it": "Invertire il tragitto", "nl": "De rit omkeren", "zh": "对调起点和终点", "zht": "對調起點和終點", "bg": "Обръщане на посоката", "pl": "Odwróć kierunek trasy", "ro": "Inversați drumul"},
    "mdEnElMapa": {"es": "En el mapa", "en": "On the map", "fr": "Sur la carte", "de": "Auf der Karte", "it": "Sulla mappa", "nl": "Op de kaart", "zh": "在地图上", "zht": "在地圖上", "bg": "На картата", "pl": "Na mapie", "ro": "Pe hartă"},
    "mdAhora": {"es": "Salir ahora", "en": "Leave now", "fr": "Partir maintenant", "de": "Jetzt losfahren", "it": "Partire adesso", "nl": "Nu vertrekken", "zh": "现在出发", "zht": "現在出發", "bg": "Тръгване сега", "pl": "Wyjazd teraz", "ro": "Plecare acum"},
    "mdCuandoTxt": {"es": "Cambiar el día o la hora", "en": "Change the day or time", "fr": "Changer le jour ou l’heure", "de": "Tag oder Uhrzeit ändern", "it": "Cambiare giorno o ora", "nl": "Dag of tijd wijzigen", "zh": "更改日期或时间", "zht": "更改日期或時間", "bg": "Промяна на деня или часа", "pl": "Zmień dzień lub godzinę", "ro": "Schimbați ziua sau ora"},
    "mdCuando": {"es": "¿Cuándo sale?", "en": "When are you leaving?", "fr": "Quand partez-vous ?", "de": "Wann fahren Sie?", "it": "Quando parte?", "nl": "Wanneer vertrekt u?", "zh": "何时出发？", "zht": "何時出發？", "bg": "Кога тръгвате?", "pl": "Kiedy wyjazd?", "ro": "Când plecați?"},
    "mdDia": {"es": "Día", "en": "Day", "fr": "Jour", "de": "Tag", "it": "Giorno", "nl": "Dag", "zh": "日期", "zht": "日期", "bg": "Ден", "pl": "Dzień", "ro": "Ziua"},
    "mdHora": {"es": "Hora de salida", "en": "Departure time", "fr": "Heure de départ", "de": "Abfahrtszeit", "it": "Ora di partenza", "nl": "Vertrektijd", "zh": "出发时间", "zht": "出發時間", "bg": "Час на тръгване", "pl": "Godzina wyjazdu", "ro": "Ora plecării"},
    "mdPoner": {"es": "Usar esta hora", "en": "Use this time", "fr": "Utiliser cette heure", "de": "Diese Zeit verwenden", "it": "Usare quest’ora", "nl": "Deze tijd gebruiken", "zh": "使用此时间", "zht": "使用此時間", "bg": "Използване на този час", "pl": "Użyj tej godziny", "ro": "Folosiți această oră"},
    "mdConHorario": {"es": "TITSA ya ha dado el horario de ese día.", "en": "TITSA has already published that day’s timetable.", "fr": "TITSA a déjà publié les horaires de ce jour.", "de": "TITSA hat den Fahrplan für diesen Tag schon veröffentlicht.", "it": "TITSA ha già pubblicato l’orario di quel giorno.", "nl": "TITSA heeft de dienstregeling van die dag al gepubliceerd.", "zh": "TITSA 已公布当天的时刻表。", "zht": "TITSA 已公布當天的時刻表。", "bg": "TITSA вече е публикувала разписанието за този ден.", "pl": "TITSA podała już rozkład na ten dzień.", "ro": "TITSA a publicat deja orarul pentru acea zi."},
    "mdSinHorario": {"es": "TITSA aún no ha dado el horario de ese día: las horas son orientativas.", "en": "TITSA hasn’t published that day’s timetable yet: times are approximate.", "fr": "TITSA n’a pas encore publié les horaires de ce jour : les heures sont indicatives.", "de": "TITSA hat den Fahrplan für diesen Tag noch nicht veröffentlicht: Die Zeiten sind Richtwerte.", "it": "TITSA non ha ancora pubblicato l’orario di quel giorno: le ore sono indicative.", "nl": "TITSA heeft de dienstregeling van die dag nog niet gepubliceerd: de tijden zijn bij benadering.", "zh": "TITSA 尚未公布当天的时刻表：时间仅供参考。", "zht": "TITSA 尚未公布當天的時刻表：時間僅供參考。", "bg": "TITSA още не е публикувала разписанието за този ден: часовете са ориентировъчни.", "pl": "TITSA nie podała jeszcze rozkładu na ten dzień: godziny są orientacyjne.", "ro": "TITSA nu a publicat încă orarul pentru acea zi: orele sunt orientative."},
    "mdOrientativo": {"es": "horas orientativas", "en": "approximate times", "fr": "heures indicatives", "de": "ungefähre Zeiten", "it": "ore indicative", "nl": "tijden bij benadering", "zh": "时间仅供参考", "zht": "時間僅供參考", "bg": "ориентировъчни часове", "pl": "godziny orientacyjne", "ro": "ore orientative"},
    "mdFormas": {"es": "Formas de ir", "en": "Ways to get there", "fr": "Façons d’y aller", "de": "Verkehrsmittel", "it": "Modi per andarci", "nl": "Manieren om te gaan", "zh": "出行方式", "zht": "交通方式", "bg": "Начини за придвижване", "pl": "Sposoby dojazdu", "ro": "Moduri de a ajunge"},
    "mdEmpezar": {"es": "Empezar de nuevo", "en": "Start again", "fr": "Recommencer", "de": "Neu beginnen", "it": "Ricominciare", "nl": "Opnieuw beginnen", "zh": "重新开始", "zht": "重新開始", "bg": "Започване отначало", "pl": "Zacznij od nowa", "ro": "Începeți din nou"},
    "mdVerLineas": {"es": "Ver las líneas", "en": "See the lines", "fr": "Voir les lignes", "de": "Linien ansehen", "it": "Vedere le linee", "nl": "De lijnen bekijken", "zh": "查看线路", "zht": "檢視路線", "bg": "Линиите", "pl": "Zobacz linie", "ro": "Vedeți liniile"},
    "mdVerLineasTxt": {"es": "Guaguas y tranvía", "en": "Buses and tram", "fr": "Bus et tramway", "de": "Busse und Straßenbahn", "it": "Autobus e tram", "nl": "Bussen en tram", "zh": "公交和有轨电车", "zht": "公車和有軌電車", "bg": "Автобуси и трамвай", "pl": "Autobusy i tramwaj", "ro": "Autobuze și tramvai"},
    "mdSaleLlega": {"es": "Sale a las {h} y llega sobre las {b}", "en": "Leaves at {h}, arrives around {b}", "fr": "Départ à {h}, arrivée vers {b}", "de": "Abfahrt um {h}, Ankunft gegen {b}", "it": "Parte alle {h} e arriva verso le {b}", "nl": "Vertrekt om {h}, aankomst rond {b}", "zh": "{h} 出发，约 {b} 到达", "zht": "{h} 出發，約 {b} 抵達", "bg": "Тръгва в {h}, пристига към {b}", "pl": "Odjazd {h}, na miejscu około {b}", "ro": "Pleacă la {h} și ajunge pe la {b}"},
    "mdLlega": {"es": "Si sale ahora, llega sobre las {b}", "en": "Leave now and arrive around {b}", "fr": "En partant maintenant, arrivée vers {b}", "de": "Wenn Sie jetzt losfahren, Ankunft gegen {b}", "it": "Partendo adesso, arriva verso le {b}", "nl": "Als u nu vertrekt, aankomst rond {b}", "zh": "现在出发，约 {b} 到达", "zht": "現在出發，約 {b} 抵達", "bg": "Ако тръгнете сега, пристигате към {b}", "pl": "Przy wyjeździe teraz na miejscu około {b}", "ro": "Dacă plecați acum, ajungeți pe la {b}"},
    "mdLlegaV": {"es": "Saliendo a las {h}, llega sobre las {b}", "en": "Leaving at {h}, you arrive around {b}", "fr": "En partant à {h}, arrivée vers {b}", "de": "Bei Abfahrt um {h} Ankunft gegen {b}", "it": "Partendo alle {h}, arriva verso le {b}", "nl": "Bij vertrek om {h} aankomst rond {b}", "zh": "{h} 出发，约 {b} 到达", "zht": "{h} 出發，約 {b} 抵達", "bg": "При тръгване в {h} пристигате към {b}", "pl": "Przy wyjeździe o {h} na miejscu około {b}", "ro": "Plecând la {h}, ajungeți pe la {b}"},
    "mdUltimaVuelta": {"es": "¿Y la última vuelta?", "en": "And the last bus back?", "fr": "Et le dernier retour ?", "de": "Und die letzte Rückfahrt?", "it": "E l’ultimo ritorno?", "nl": "En de laatste terugrit?", "zh": "末班返程车？", "zht": "末班回程車？", "bg": "А последният обратно?", "pl": "A ostatni powrót?", "ro": "Și ultima întoarcere?"},
    "mdCamine": {"es": "Camine {t} ({d})", "en": "Walk {t} ({d})", "fr": "Marchez {t} ({d})", "de": "Gehen Sie {t} zu Fuß ({d})", "it": "Cammini {t} ({d})", "nl": "Loop {t} ({d})", "zh": "步行 {t}（{d}）", "zht": "步行 {t}（{d}）", "bg": "Вървете {t} ({d})", "pl": "Pieszo {t} ({d})", "ro": "Mergeți pe jos {t} ({d})"},
    "mdHastaP": {"es": "hasta la parada {p}", "en": "to the {p} stop", "fr": "jusqu’à l’arrêt {p}", "de": "bis zur Haltestelle {p}", "it": "fino alla fermata {p}", "nl": "naar halte {p}", "zh": "到 {p} 站", "zht": "到 {p} 站", "bg": "до спирка {p}", "pl": "do przystanku {p}", "ro": "până la stația {p}"},
    "mdHastaDest": {"es": "hasta {p}", "en": "to {p}", "fr": "jusqu’à : {p}", "de": "bis {p}", "it": "fino a {p}", "nl": "naar {p}", "zh": "到 {p}", "zht": "到 {p}", "bg": "до {p}", "pl": "do celu: {p}", "ro": "până la {p}"},
    "mdLinea": {"es": "Línea {l}", "en": "Line {l}", "fr": "Ligne {l}", "de": "Linie {l}", "it": "Linea {l}", "nl": "Lijn {l}", "zh": "{l} 路", "zht": "{l} 路", "bg": "Линия {l}", "pl": "Linia {l}", "ro": "Linia {l}"},
    "mdSubaEn": {"es": "Suba en {p}", "en": "Get on at {p}", "fr": "Montez à {p}", "de": "Einstieg: {p}", "it": "Salga a {p}", "nl": "Stap in bij {p}", "zh": "在 {p} 上车", "zht": "在 {p} 上車", "bg": "Качете се на {p}", "pl": "Wsiadka: {p}", "ro": "Urcați la {p}"},
    "mdCambieEn": {"es": "Cambie en {p}", "en": "Change at {p}", "fr": "Changez à {p}", "de": "Umstieg: {p}", "it": "Cambi a {p}", "nl": "Stap over bij {p}", "zh": "在 {p} 换乘", "zht": "在 {p} 轉乘", "bg": "Прекачете се на {p}", "pl": "Przesiadka: {p}", "ro": "Schimbați la {p}"},
    "mdBajeEn": {"es": "Baje en {p}", "en": "Get off at {p}", "fr": "Descendez à {p}", "de": "Ausstieg: {p}", "it": "Scenda a {p}", "nl": "Stap uit bij {p}", "zh": "在 {p} 下车", "zht": "在 {p} 下車", "bg": "Слезте на {p}", "pl": "Wysiadka: {p}", "ro": "Coborâți la {p}"},
    "mdPasaA": {"es": "Pasa a las {h}, según el horario de TITSA", "en": "Stops at {h}, by the TITSA timetable", "fr": "Passe à {h}, d’après les horaires de TITSA", "de": "Hält um {h}, laut Fahrplan von TITSA", "it": "Passa alle {h}, secondo l’orario di TITSA", "nl": "Stopt om {h}, volgens de dienstregeling van TITSA", "zh": "按 TITSA 时刻表，{h} 经过", "zht": "依 TITSA 時刻表，{h} 經過", "bg": "Минава в {h}, по разписанието на TITSA", "pl": "Odjazd {h}, według rozkładu TITSA", "ro": "Trece la {h}, conform orarului TITSA"},
    "mdPasaCada": {"es": "Frecuencia: {f}. Espera de unos {t}", "en": "Frequency: {f}. Wait of about {t}", "fr": "Fréquence : {f}. Attente d’environ {t}", "de": "Frequenz: {f}. Wartezeit etwa {t}", "it": "Frequenza: {f}. Attesa di circa {t}", "nl": "Frequentie: {f}. Wachttijd ongeveer {t}", "zh": "班次间隔：{f}，约等 {t}", "zht": "班次間隔：{f}，約等 {t}", "bg": "Честота: {f}. Чакане около {t}", "pl": "Częstotliwość: {f}. Czekanie około {t}", "ro": "Frecvență: {f}. Așteptare de circa {t}"},
    "mdDeViaje": {"es": "{t} de viaje", "en": "{t} on board", "fr": "{t} de trajet", "de": "{t} Fahrt", "it": "{t} di viaggio", "nl": "{t} rijden", "zh": "乘车 {t}", "zht": "乘車 {t}", "bg": "{t} път", "pl": "{t} jazdy", "ro": "{t} de mers"},
    "mdSinCarretera": {"es": "Sin acceso por carretera", "en": "No road access", "fr": "Pas d’accès par la route", "de": "Keine Zufahrt", "it": "Nessun accesso su strada", "nl": "Niet bereikbaar over de weg", "zh": "无法驾车到达", "zht": "無法開車抵達", "bg": "Няма достъп по шосе", "pl": "Brak dojazdu drogą", "ro": "Fără acces rutier"},
    "mdCocheRecta": {"es": "Sin conexión: calculado en línea recta. Con conexión sale por carretera.", "en": "Offline: estimated in a straight line. With a connection it follows the road.", "fr": "Hors connexion : estimé à vol d’oiseau. Avec une connexion, le trajet suit la route.", "de": "Ohne Verbindung: aus der Luftlinie geschätzt. Mit Verbindung folgt sie der Straße.", "it": "Senza connessione: stimato in linea d’aria. Con la connessione segue la strada.", "nl": "Zonder verbinding: geschat in rechte lijn. Met verbinding volgt de route de weg.", "zh": "无网络：按直线估算。联网后按道路计算。", "zht": "無網路：依直線估算。連線後依道路計算。", "bg": "Без връзка: изчислено по права линия. С връзка се следва пътят.", "pl": "Bez połączenia: oszacowano w linii prostej. Z połączeniem trasa prowadzi drogą.", "ro": "Fără conexiune: estimat în linie dreaptă. Cu conexiune, traseul urmează drumul."},
    "mdCocheTxt": {"es": "Aproximado: el tráfico puede alargarlo.", "en": "Approximate: traffic can make it longer.", "fr": "Approximatif : la circulation peut le rallonger.", "de": "Ungefähr: Verkehr kann die Fahrt verlängern.", "it": "Approssimativo: il traffico può allungarlo.", "nl": "Bij benadering: verkeer kan het langer maken.", "zh": "大致时间：交通状况可能使其延长。", "zht": "大致時間：交通狀況可能使其延長。", "bg": "Приблизително: трафикът може да го удължи.", "pl": "Czas orientacyjny: ruch może go wydłużyć.", "ro": "Aproximativ: traficul îl poate lungi."},
    "mdPieLejos": {"es": "Es demasiado para ir a pie.", "en": "That’s too far to walk.", "fr": "C’est trop loin à pied.", "de": "Das ist zu weit zum Laufen.", "it": "È troppo per andarci a piedi.", "nl": "Dat is te ver om te lopen.", "zh": "步行太远。", "zht": "步行太遠。", "bg": "Твърде далеч е за ходене пеша.", "pl": "To za daleko na spacer.", "ro": "Este prea mult de mers pe jos."},
    "mdPieTxt": {"es": "Aproximado, sin contar las cuestas.", "en": "Approximate, not counting the hills.", "fr": "Approximatif, sans compter les montées.", "de": "Ungefähr, ohne Steigungen.", "it": "Approssimativo, senza contare le salite.", "nl": "Bij benadering, zonder de hellingen.", "zh": "大致时间，未计坡度。", "zht": "大致時間，未計坡度。", "bg": "Приблизително, без да се броят наклоните.", "pl": "Czas orientacyjny, bez wzniesień.", "ro": "Aproximativ, fără a socoti urcușurile."},
    "mdVueltaBusca": {"es": "Buscando la última guagua de vuelta…", "en": "Looking for the last bus back…", "fr": "Recherche du dernier bus de retour…", "de": "Der letzte Bus zurück wird gesucht…", "it": "Ricerca dell’ultimo autobus di ritorno…", "nl": "De laatste bus terug wordt gezocht…", "zh": "正在查找末班返程车…", "zht": "正在查詢末班回程車…", "bg": "Търсене на последния автобус обратно…", "pl": "Szukanie ostatniego autobusu powrotnego…", "ro": "Se caută ultimul autobuz de întoarcere…"},
    "mdVueltaNo": {"es": "No encontramos guagua de vuelta ese día: mire cómo volver antes de salir.", "en": "We found no bus back that day: work out how to return before you leave.", "fr": "Aucun bus de retour trouvé ce jour-là : prévoyez votre retour avant de partir.", "de": "Für diesen Tag fanden wir keinen Bus zurück: Klären Sie die Rückfahrt vor dem Aufbruch.", "it": "Non abbiamo trovato autobus di ritorno quel giorno: veda come tornare prima di partire.", "nl": "We vonden die dag geen bus terug: bekijk hoe u terugkomt voordat u vertrekt.", "zh": "当天未找到返程公交：出发前请先安排好返程。", "zht": "當天未找到回程公車：出發前請先安排好回程。", "bg": "Не намерихме автобус обратно за този ден: вижте как ще се върнете, преди да тръгнете.", "pl": "Nie znaleziono autobusu powrotnego tego dnia: powrót warto zaplanować przed wyjazdem.", "ro": "Nu am găsit autobuz de întoarcere în acea zi: vedeți cum vă întoarceți înainte de a pleca."},
    "mdVueltaA": {"es": "La última vuelta que encontramos sale a las {h} de {p}.", "en": "The last one back we found leaves {p} at {h}.", "fr": "Le dernier retour trouvé part à {h} de {p}.", "de": "Die letzte gefundene Rückfahrt geht um {h} ab {p}.", "it": "L’ultimo ritorno trovato parte alle {h} da {p}.", "nl": "De laatste terugrit die we vonden vertrekt om {h} bij {p}.", "zh": "我们找到的末班返程车 {h} 从 {p} 出发。", "zht": "我們找到的末班回程車 {h} 從 {p} 出發。", "bg": "Последният обратен курс, който намерихме, тръгва в {h} от {p}.", "pl": "Ostatni znaleziony powrót: {h} z przystanku {p}.", "ro": "Ultima întoarcere găsită pleacă la {h} din {p}."},
    "mdVueltaHacia": {"es": "La última vuelta que encontramos pasa hacia las {h} por {p}.", "en": "The last one back we found stops at {p} around {h}.", "fr": "Le dernier retour trouvé passe vers {h} à {p}.", "de": "Die letzte gefundene Rückfahrt hält gegen {h} an {p}.", "it": "L’ultimo ritorno trovato passa verso le {h} da {p}.", "nl": "De laatste terugrit die we vonden stopt rond {h} bij {p}.", "zh": "我们找到的末班返程车约 {h} 经过 {p}。", "zht": "我們找到的末班回程車約 {h} 經過 {p}。", "bg": "Последният обратен курс, който намерихме, минава към {h} през {p}.", "pl": "Ostatni znaleziony powrót: około {h} z przystanku {p}.", "ro": "Ultima întoarcere găsită trece pe la {h} prin {p}."},
    "mdVueltaTarde": {"es": "A las 23:45 todavía hay guagua de vuelta, desde {p}.", "en": "There is still a bus back at 23:45, from {p}.", "fr": "À 23:45, il y a encore un bus de retour, depuis {p}.", "de": "Um 23:45 fährt noch ein Bus zurück, ab {p}.", "it": "Alle 23:45 c’è ancora un autobus di ritorno, da {p}.", "nl": "Om 23:45 rijdt er nog een bus terug, vanaf {p}.", "zh": "23:45 仍有返程公交，从 {p} 出发。", "zht": "23:45 仍有回程公車，從 {p} 出發。", "bg": "В 23:45 все още има автобус обратно, от {p}.", "pl": "O 23:45 kursuje jeszcze autobus powrotny, z przystanku {p}.", "ro": "La 23:45 mai există autobuz de întoarcere, din {p}."},
    "mdVueltaPie": {"es": "Compruébelo en titsa.com antes de salir.", "en": "Check it on titsa.com before you leave.", "fr": "Vérifiez-le sur titsa.com avant de partir.", "de": "Prüfen Sie es vor der Abfahrt auf titsa.com.", "it": "Lo controlli su titsa.com prima di partire.", "nl": "Controleer het op titsa.com voordat u vertrekt.", "zh": "出发前请在 titsa.com 上核对。", "zht": "出發前請在 titsa.com 上核對。", "bg": "Проверете го в titsa.com, преди да тръгнете.", "pl": "Przed wyjazdem warto sprawdzić na titsa.com.", "ro": "Verificați pe titsa.com înainte de a pleca."},
    "mdFrecuentes": {"es": "Trayectos frecuentes", "en": "Common trips", "fr": "Trajets fréquents", "de": "Häufige Strecken", "it": "Tragitti frequenti", "nl": "Veelgemaakte ritten", "zh": "常用路线", "zht": "常用路線", "bg": "Чести маршрути", "pl": "Popularne trasy", "ro": "Drumuri frecvente"},
    "mdDesde": {"es": "Desde: {p}", "en": "From: {p}", "fr": "Depuis : {p}", "de": "Ab: {p}", "it": "Da: {p}", "nl": "Vanaf: {p}", "zh": "出发地：{p}", "zht": "出發地：{p}", "bg": "От: {p}", "pl": "Z: {p}", "ro": "Din: {p}"},
    "mdTocaA": {"es": "Toque en el mapa de dónde sale", "en": "Tap your starting point on the map", "fr": "Touchez votre point de départ sur la carte", "de": "Tippen Sie den Startpunkt auf der Karte an", "it": "Tocchi sulla mappa da dove parte", "nl": "Tik op de kaart waar u vertrekt", "zh": "在地图上点按出发地", "zht": "在地圖上點按出發地", "bg": "Докоснете на картата откъде тръгвате", "pl": "Punkt startu: dotknięcie mapy", "ro": "Atingeți pe hartă de unde plecați"},
    "mdTocaB": {"es": "Toque en el mapa adónde va", "en": "Tap your destination on the map", "fr": "Touchez votre destination sur la carte", "de": "Tippen Sie das Ziel auf der Karte an", "it": "Tocchi sulla mappa dove va", "nl": "Tik op de kaart waar u heen gaat", "zh": "在地图上点按目的地", "zht": "在地圖上點按目的地", "bg": "Докоснете на картата накъде отивате", "pl": "Cel: dotknięcie mapy", "ro": "Atingeți pe hartă unde mergeți"},
    "mdTocaCerca": {"es": "Toque en el mapa dónde buscar paradas", "en": "Tap the map where you want to look for stops", "fr": "Touchez la carte à l’endroit où chercher des arrêts", "de": "Tippen Sie auf die Karte, wo Sie Haltestellen suchen", "it": "Tocchi sulla mappa il punto dove cercare le fermate", "nl": "Tik op de kaart waar u haltes zoekt", "zh": "在地图上点按要查找车站的位置", "zht": "在地圖上點按要尋找車站的位置", "bg": "Докоснете на картата мястото, където търсите спирки", "pl": "Przystanki w pobliżu: dotknięcie mapy", "ro": "Atingeți pe hartă locul unde căutați stații"},
    "mdGuaguasT": {"es": "Guaguas y tranvía", "en": "Buses and tram", "fr": "Bus et tramway", "de": "Bus und Straßenbahn", "it": "Autobus e tram", "nl": "Bus en tram", "zh": "公交与有轨电车", "zht": "公車與有軌電車", "bg": "Автобуси и трамвай", "pl": "Autobusy i tramwaj", "ro": "Autobuze și tramvai"},
    "mdGuaguasTxt": {"es": "Busque una parada, una línea o adónde quiere ir.", "en": "Search for a stop, a line or where you want to go.", "fr": "Cherchez un arrêt, une ligne ou votre destination.", "de": "Suchen Sie eine Haltestelle, eine Linie oder Ihr Ziel.", "it": "Cerchi una fermata, una linea o dove vuole andare.", "nl": "Zoek een halte, een lijn of waar u heen wilt.", "zh": "搜索车站、线路或目的地。", "zht": "搜尋車站、路線或目的地。", "bg": "Потърсете спирка, линия или накъде отивате.", "pl": "Można szukać przystanku, linii albo celu.", "ro": "Căutați o stație, o linie sau unde vreți să mergeți."},
    "mdCerca": {"es": "Paradas cercanas", "en": "Nearby stops", "fr": "Arrêts proches", "de": "Haltestellen in der Nähe", "it": "Fermate vicine", "nl": "Haltes in de buurt", "zh": "附近车站", "zht": "附近車站", "bg": "Спирки наблизо", "pl": "Przystanki w pobliżu", "ro": "Stații în apropiere"},
    "mdCercaTxt": {"es": "Desde donde está ahora", "en": "From where you are now", "fr": "Depuis votre position actuelle", "de": "Von Ihrem Standort aus", "it": "Da dove si trova adesso", "nl": "Vanaf waar u nu bent", "zh": "从您现在的位置", "zht": "從您現在的位置", "bg": "Оттам, където сте сега", "pl": "Od obecnej lokalizacji", "ro": "De unde sunteți acum"},
    "mdAeros": {"es": "Aeropuertos", "en": "Airports", "fr": "Aéroports", "de": "Flughäfen", "it": "Aeroporti", "nl": "Luchthavens", "zh": "机场", "zht": "機場", "bg": "Летища", "pl": "Lotniska", "ro": "Aeroporturi"},
    "mdAerosTxt": {"es": "Tenerife Sur y Tenerife Norte", "en": "Tenerife South and Tenerife North", "fr": "Tenerife-Sud et Tenerife-Nord", "de": "Teneriffa Süd und Teneriffa Nord", "it": "Tenerife Sud e Tenerife Nord", "nl": "Tenerife Zuid en Tenerife Noord", "zh": "南部机场和北部机场", "zht": "南部機場和北部機場", "bg": "Тенерифе Юг и Тенерифе Север", "pl": "Teneryfa Południowa i Północna", "ro": "Tenerife Sud și Tenerife Nord"},
    "mdAerosAyu": {"es": "Elija el aeropuerto y mire qué guagua hay.", "en": "Choose the airport and see which bus there is.", "fr": "Choisissez l’aéroport et voyez quel bus il y a.", "de": "Wählen Sie den Flughafen und sehen Sie, welcher Bus fährt.", "it": "Scelga l’aeroporto e guardi che autobus c’è.", "nl": "Kies de luchthaven en bekijk welke bus er is.", "zh": "选择机场，查看有哪趟公交。", "zht": "選擇機場，檢視有哪班公車。", "bg": "Изберете летището и вижте какъв автобус има.", "pl": "Po wyborze lotniska widać, jaki autobus jedzie.", "ro": "Alegeți aeroportul și vedeți ce autobuz este."},
    "mdPagar": {"es": "Pagar y moverse", "en": "Paying and getting around", "fr": "Payer et se déplacer", "de": "Bezahlen und Fortbewegung", "it": "Pagare e muoversi", "nl": "Betalen en vervoer", "zh": "付款与出行", "zht": "付款與交通", "bg": "Плащане и придвижване", "pl": "Płatność i transport", "ro": "Plata și deplasarea"},
    "mdPagarTxt": {"es": "Billetes, taxis y coche de alquiler", "en": "Tickets, taxis and car hire", "fr": "Billets, taxis et voiture de location", "de": "Tickets, Taxis und Mietwagen", "it": "Biglietti, taxi e auto a noleggio", "nl": "Kaartjes, taxi’s en huurauto", "zh": "车票、出租车和租车", "zht": "車票、計程車和租車", "bg": "Билети, таксита и кола под наем", "pl": "Bilety, taksówki i wynajem auta", "ro": "Bilete, taxiuri și mașini de închiriat"},
    "mdEnMapaN": {"es": "En el mapa ahora", "en": "On the map now", "fr": "Sur la carte en ce moment", "de": "Jetzt auf der Karte", "it": "Ora sulla mappa", "nl": "Nu op de kaart", "zh": "当前地图上", "zht": "目前地圖上", "bg": "Сега на картата", "pl": "Teraz na mapie", "ro": "Acum pe hartă"},
    "mdLineas": {"es": "Líneas", "en": "Lines", "fr": "Lignes", "de": "Linien", "it": "Linee", "nl": "Lijnen", "zh": "线路", "zht": "路線", "bg": "Линии", "pl": "Linie", "ro": "Linii"},
    "mdParadasT": {"es": "Paradas", "en": "Stops", "fr": "Arrêts", "de": "Haltestellen", "it": "Fermate", "nl": "Haltes", "zh": "车站", "zht": "車站", "bg": "Спирки", "pl": "Przystanki", "ro": "Stații"},
    "mdHayMas": {"es": "Hay {n} más: escriba algo más para afinar.", "en": "There are {n} more: type a little more to narrow it down.", "fr": "Il y en a {n} de plus : précisez votre recherche.", "de": "Es gibt {n} weitere: Grenzen Sie die Suche ein.", "it": "Ce ne sono altre {n}: scriva di più per restringere.", "nl": "Er zijn er nog {n}: typ iets meer om te verfijnen.", "zh": "还有 {n} 个：请输入更多以缩小范围。", "zht": "還有 {n} 個：請輸入更多以縮小範圍。", "bg": "Има още {n}: напишете още малко, за да уточните.", "pl": "Jest jeszcze {n}: warto doprecyzować wyszukiwanie.", "ro": "Mai sunt {n}: scrieți mai mult pentru a restrânge."},
    "mdIrHasta": {"es": "Ir a {p}", "en": "Go to {p}", "fr": "Aller à : {p}", "de": "Weg nach {p}", "it": "Andare a {p}", "nl": "Naar {p}", "zh": "前往 {p}", "zht": "前往 {p}", "bg": "До {p}", "pl": "Dojazd: {p}", "ro": "Spre {p}"},
    "mdTranviaN": {"es": "Tranvía {l}", "en": "Tram {l}", "fr": "Tramway {l}", "de": "Straßenbahn {l}", "it": "Tram {l}", "nl": "Tram {l}", "zh": "有轨电车 {l}", "zht": "有軌電車 {l}", "bg": "Трамвай {l}", "pl": "Tramwaj {l}", "ro": "Tramvai {l}"},
    "mdHacia": {"es": "Hacia {p}", "en": "Towards {p}", "fr": "Direction {p}", "de": "Richtung {p}", "it": "Verso {p}", "nl": "Richting {p}", "zh": "开往 {p}", "zht": "開往 {p}", "bg": "Към {p}", "pl": "Kierunek: {p}", "ro": "Spre {p}"},
    "mdSentido": {"es": "Cambiar el sentido", "en": "Change direction", "fr": "Changer de sens", "de": "Richtung wechseln", "it": "Cambiare direzione", "nl": "Andere richting", "zh": "切换方向", "zht": "切換方向", "bg": "Смяна на посоката", "pl": "Zmień kierunek", "ro": "Schimbați sensul"},
    "mdSalidas": {"es": "Salidas", "en": "Departures", "fr": "Départs", "de": "Abfahrten", "it": "Partenze", "nl": "Vertrektijden", "zh": "发车时间", "zht": "發車時間", "bg": "Тръгвания", "pl": "Odjazdy", "ro": "Plecări"},
    "mdServicio": {"es": "En servicio: {h}", "en": "In service: {h}", "fr": "En service : {h}", "de": "In Betrieb: {h}", "it": "In servizio: {h}", "nl": "In dienst: {h}", "zh": "运营时间：{h}", "zht": "營運時間：{h}", "bg": "В движение: {h}", "pl": "Kursuje: {h}", "ro": "În circulație: {h}"},
    "mdNoEseDia": {"es": "Ese día no sale en este sentido.", "en": "It doesn’t run this way that day.", "fr": "Ce jour-là, elle ne circule pas dans ce sens.", "de": "An diesem Tag fährt sie nicht in diese Richtung.", "it": "Quel giorno non circola in questa direzione.", "nl": "Die dag rijdt hij niet in deze richting.", "zh": "当天此方向不发车。", "zht": "當天此方向不發車。", "bg": "В този ден не се движи в тази посока.", "pl": "Tego dnia nie kursuje w tym kierunku.", "ro": "În acea zi nu circulă în acest sens."},
    "mdVerParadas": {"es": "Ver {n} parada más|Ver {n} paradas más", "en": "See {n} more stop|See {n} more stops", "fr": "Voir {n} arrêt de plus|Voir {n} arrêts de plus", "de": "{n} weitere Haltestelle ansehen|{n} weitere Haltestellen ansehen", "it": "Vedere {n} altra fermata|Vedere altre {n} fermate", "nl": "Nog {n} halte bekijken|Nog {n} haltes bekijken", "zh": "再看 {n} 站", "zht": "再看 {n} 站", "bg": "Още {n} спирка|Още {n} спирки", "pl": "Zobacz jeszcze {n} przystanek|Zobacz jeszcze {n} przystanki|Zobacz jeszcze {n} przystanków", "ro": "Vedeți încă {n} stație|Vedeți încă {n} stații|Vedeți încă {n} de stații"},
    "mdNParadasG": {"es": "{n} parada|{n} paradas", "en": "{n} stop|{n} stops", "fr": "{n} arrêt|{n} arrêts", "de": "{n} Haltestelle|{n} Haltestellen", "it": "{n} fermata|{n} fermate", "nl": "{n} halte|{n} haltes", "zh": "{n} 站", "zht": "{n} 站", "bg": "{n} спирка|{n} спирки", "pl": "{n} przystanek|{n} przystanki|{n} przystanków", "ro": "{n} stație|{n} stații|{n} de stații"},
    "mdHorarioPie": {"es": "Según el horario de TITSA. Esté en la parada unos minutos antes.", "en": "From the TITSA timetable. Be at the stop a few minutes early.", "fr": "D’après les horaires de TITSA. Soyez à l’arrêt quelques minutes avant.", "de": "Laut Fahrplan von TITSA. Seien Sie ein paar Minuten früher an der Haltestelle.", "it": "Secondo l’orario di TITSA. Arrivi alla fermata qualche minuto prima.", "nl": "Volgens de dienstregeling van TITSA. Wees een paar minuten eerder bij de halte.", "zh": "依据 TITSA 时刻表。请提前几分钟到站。", "zht": "依據 TITSA 時刻表。請提前幾分鐘到站。", "bg": "По разписанието на TITSA. Бъдете на спирката няколко минути по-рано.", "pl": "Według rozkładu TITSA. Proszę być na przystanku kilka minut wcześniej.", "ro": "Conform orarului TITSA. Fiți în stație cu câteva minute mai devreme."},
    "mdOficial": {"es": "Horario oficial en {w}", "en": "Official timetable at {w}", "fr": "Horaires officiels sur {w}", "de": "Offizieller Fahrplan auf {w}", "it": "Orario ufficiale su {w}", "nl": "Officiële dienstregeling op {w}", "zh": "官方时刻表：{w}", "zht": "官方時刻表：{w}", "bg": "Официално разписание в {w}", "pl": "Oficjalny rozkład na {w}", "ro": "Orarul oficial pe {w}"},
    "mdParadaN": {"es": "parada {n}", "en": "stop {n}", "fr": "arrêt {n}", "de": "Haltestelle {n}", "it": "fermata {n}", "nl": "halte {n}", "zh": "车站编号 {n}", "zht": "車站編號 {n}", "bg": "спирка {n}", "pl": "przystanek {n}", "ro": "stația {n}"},
    "mdCada": {"es": "Frecuencia: {f}", "en": "Frequency: {f}", "fr": "Fréquence : {f}", "de": "Frequenz: {f}", "it": "Frequenza: {f}", "nl": "Frequentie: {f}", "zh": "班次间隔：{f}", "zht": "班次間隔：{f}", "bg": "Честота: {f}", "pl": "Częstotliwość: {f}", "ro": "Frecvență: {f}"},
    "mdHastaLas": {"es": "hasta las {h}", "en": "until {h}", "fr": "jusqu’à {h}", "de": "bis {h}", "it": "fino alle {h}", "nl": "tot {h}", "zh": "至 {h}", "zht": "至 {h}", "bg": "до {h}", "pl": "do {h}", "ro": "până la {h}"},
    "mdDesdeLas": {"es": "Empieza a las {h}", "en": "Starts at {h}", "fr": "Commence à {h}", "de": "Beginnt um {h}", "it": "Inizia alle {h}", "nl": "Begint om {h}", "zh": "{h} 开始", "zht": "{h} 開始", "bg": "Започва в {h}", "pl": "Od {h}", "ro": "Începe la {h}"},
    "mdYaNoHoy": {"es": "Hoy ya no pasa", "en": "No more today", "fr": "Plus de passage aujourd’hui", "de": "Heute nicht mehr", "it": "Oggi non passa più", "nl": "Vandaag niet meer", "zh": "今天已无班次", "zht": "今天已無班次", "bg": "Днес вече не минава", "pl": "Dziś już nie jedzie", "ro": "Astăzi nu mai trece"},
    "mdHorasParada": {"es": "Las horas son las del horario de TITSA en esta parada. Las frecuencias son orientativas.", "en": "The times come from the TITSA timetable for this stop. Frequencies are approximate.", "fr": "Les heures viennent des horaires de TITSA à cet arrêt. Les fréquences sont indicatives.", "de": "Die Uhrzeiten stehen im Fahrplan von TITSA für diese Haltestelle. Frequenzen sind Richtwerte.", "it": "Le ore sono quelle dell’orario di TITSA in questa fermata. Le frequenze sono indicative.", "nl": "De tijden komen uit de dienstregeling van TITSA voor deze halte. Frequenties zijn bij benadering.", "zh": "时间来自 TITSA 在本站的时刻表，班次间隔仅供参考。", "zht": "時間來自 TITSA 在本站的時刻表，班次間隔僅供參考。", "bg": "Часовете са от разписанието на TITSA за тази спирка. Честотите са ориентировъчни.", "pl": "Godziny pochodzą z rozkładu TITSA dla tego przystanku. Częstotliwości są orientacyjne.", "ro": "Orele sunt cele din orarul TITSA pentru această stație. Frecvențele sunt orientative."},
    "mdFrecParada": {"es": "De estas líneas no hay hora exacta en cada parada: la frecuencia es orientativa.", "en": "There are no exact times per stop for these lines: the frequency is approximate.", "fr": "Pas d’heure exacte par arrêt pour ces lignes : la fréquence est indicative.", "de": "Für diese Linien gibt es keine genauen Zeiten je Haltestelle: Die Frequenz ist ein Richtwert.", "it": "Di queste linee non c’è l’ora esatta per fermata: la frequenza è indicativa.", "nl": "Voor deze lijnen is er geen exacte tijd per halte: de frequentie is bij benadering.", "zh": "这些线路没有各站的确切时间：班次间隔仅供参考。", "zht": "這些路線沒有各站的確切時間：班次間隔僅供參考。", "bg": "За тези линии няма точен час за всяка спирка: честотата е ориентировъчна.", "pl": "Dla tych linii nie ma dokładnych godzin na przystankach: częstotliwość jest orientacyjna.", "ro": "Pentru aceste linii nu există ore exacte pe stații: frecvența este orientativă."},
    "mdSalirAqui": {"es": "Salir desde aquí", "en": "Leave from here", "fr": "Partir d’ici", "de": "Von hier losfahren", "it": "Partire da qui", "nl": "Hier vertrekken", "zh": "从这里出发", "zht": "從這裡出發", "bg": "Тръгване оттук", "pl": "Wyjazd stąd", "ro": "Plecare de aici"},
    "mdSalirAquiTxt": {"es": "Y elija adónde va", "en": "Then choose where to", "fr": "Puis choisissez où aller", "de": "Dann Ziel wählen", "it": "E scelga dove va", "nl": "En kies waarheen", "zh": "然后选择目的地", "zht": "然後選擇目的地", "bg": "И изберете накъде", "pl": "Potem wybór celu", "ro": "Apoi alegeți destinația"},
    "mdLlegarAqui": {"es": "Llegar hasta aquí", "en": "Get to this stop", "fr": "Venir jusqu’ici", "de": "Bis hierher fahren", "it": "Arrivare fin qui", "nl": "Hierheen komen", "zh": "前往这里", "zht": "前往這裡", "bg": "Стигане дотук", "pl": "Dojazd tutaj", "ro": "Ajungeți aici"},
    "mdLlegarAquiTxt": {"es": "Desde donde está", "en": "From where you are", "fr": "Depuis votre position", "de": "Von Ihrem Standort", "it": "Da dove si trova", "nl": "Vanaf uw locatie", "zh": "从您的位置", "zht": "從您的位置", "bg": "Оттам, където сте", "pl": "Z obecnej lokalizacji", "ro": "De unde sunteți"},
    "mdAndando": {"es": "A pie", "en": "On foot", "fr": "À pied", "de": "Zu Fuß", "it": "A piedi", "nl": "Te voet", "zh": "步行", "zht": "步行", "bg": "Пеша", "pl": "Pieszo", "ro": "Pe jos"},
    "mdLlego": {"es": "Acabo de llegar", "en": "I’ve just landed", "fr": "Je viens d’arriver", "de": "Gerade gelandet", "it": "Sono appena arrivato", "nl": "Net geland", "zh": "刚刚抵达", "zht": "剛剛抵達", "bg": "Току-що кацнах", "pl": "Właśnie po przylocie", "ro": "Tocmai am ajuns"},
    "mdVoy": {"es": "Voy al aeropuerto", "en": "Going to the airport", "fr": "Je vais à l’aéroport", "de": "Zum Flughafen", "it": "Vado all’aeroporto", "nl": "Naar de luchthaven", "zh": "去机场", "zht": "去機場", "bg": "Към летището", "pl": "Na lotnisko", "ro": "Merg la aeroport"},
    "mdADonde": {"es": "¿Adónde va?", "en": "Where are you going?", "fr": "Où allez-vous ?", "de": "Wohin möchten Sie?", "it": "Dove va?", "nl": "Waar gaat u heen?", "zh": "您要去哪里？", "zht": "您要去哪裡？", "bg": "Накъде отивате?", "pl": "Dokąd?", "ro": "Unde mergeți?"},
    "mdDeDonde": {"es": "¿De dónde sale?", "en": "Where are you leaving from?", "fr": "D’où partez-vous ?", "de": "Wo starten Sie?", "it": "Da dove parte?", "nl": "Waar vertrekt u?", "zh": "您从哪里出发？", "zht": "您從哪裡出發？", "bg": "Откъде тръгвате?", "pl": "Skąd?", "ro": "De unde plecați?"},
    "mdAhoraNo": {"es": "A esta hora no hay: toque para ver el horario", "en": "None at this time: tap to see the timetable", "fr": "Aucun à cette heure : touchez pour voir les horaires", "de": "Um diese Zeit keiner: Tippen Sie für den Fahrplan", "it": "A quest’ora non c’è: tocchi per vedere l’orario", "nl": "Nu geen bus: tik voor de dienstregeling", "zh": "此时没有：点按查看时刻表", "zht": "此時沒有：點按檢視時刻表", "bg": "По това време няма: докоснете за разписанието", "pl": "O tej porze brak: rozkład po dotknięciu", "ro": "La această oră nu este: atingeți pentru orar"},
    "mdALas": {"es": "a las {h}", "en": "at {h}", "fr": "à {h}", "de": "um {h}", "it": "alle {h}", "nl": "om {h}", "zh": "{h}", "zht": "{h}", "bg": "в {h}", "pl": "o {h}", "ro": "la {h}"},
    "mdLineasAero": {"es": "Líneas que paran en el aeropuerto", "en": "Lines that stop at the airport", "fr": "Lignes qui desservent l’aéroport", "de": "Linien, die am Flughafen halten", "it": "Linee che fermano all’aeroporto", "nl": "Lijnen die bij de luchthaven stoppen", "zh": "停靠机场的线路", "zht": "停靠機場的路線", "bg": "Линии, които спират на летището", "pl": "Linie zatrzymujące się na lotnisku", "ro": "Linii care opresc la aeroport"},
    "mdOtroDestino": {"es": "Otro destino", "en": "Another destination", "fr": "Autre destination", "de": "Anderes Ziel", "it": "Un’altra destinazione", "nl": "Andere bestemming", "zh": "其他目的地", "zht": "其他目的地", "bg": "Друга дестинация", "pl": "Inny cel", "ro": "Altă destinație"},
    "mdOtroOrigen": {"es": "Otro punto de salida", "en": "Another starting point", "fr": "Autre point de départ", "de": "Anderer Startpunkt", "it": "Un altro punto di partenza", "nl": "Ander vertrekpunt", "zh": "其他出发地", "zht": "其他出發地", "bg": "Друга начална точка", "pl": "Inny punkt startu", "ro": "Alt punct de plecare"},
    "mdMoverTxt": {"es": "Lo que conviene saber antes de subir.", "en": "What’s worth knowing before you board.", "fr": "Ce qu’il est utile de savoir avant de monter.", "de": "Was Sie vor dem Einsteigen wissen sollten.", "it": "Quello che conviene sapere prima di salire.", "nl": "Goed om te weten voordat u instapt.", "zh": "上车前值得了解的事项。", "zht": "上車前值得了解的事項。", "bg": "Какво е добре да знаете, преди да се качите.", "pl": "Co warto wiedzieć przed wejściem do autobusu.", "ro": "Ce e bine să știți înainte de a urca."},
    "mdSosTxt": {"es": "Teléfonos y ayuda", "en": "Phone numbers and help", "fr": "Numéros et aide", "de": "Nummern und Hilfe", "it": "Numeri e aiuto", "nl": "Nummers en hulp", "zh": "电话与求助", "zht": "電話與求助", "bg": "Телефони и помощ", "pl": "Telefony i pomoc", "ro": "Telefoane și ajutor"},
    "mdMiCocheTxt": {"es": "Dónde lo ha aparcado", "en": "Where you parked it", "fr": "Où vous l’avez garée", "de": "Wo es geparkt ist", "it": "Dove l’ha parcheggiata", "nl": "Waar u hem hebt geparkeerd", "zh": "您停车的位置", "zht": "您停車的位置", "bg": "Къде сте я паркирали", "pl": "Gdzie jest zaparkowany", "ro": "Unde ați parcat-o"},
    "mdNota": {"es": "Escribir una nota", "en": "Write a note", "fr": "Écrire une note", "de": "Notiz schreiben", "it": "Scrivere una nota", "nl": "Een notitie schrijven", "zh": "写备注", "zht": "寫備註", "bg": "Напишете бележка", "pl": "Dodaj notatkę", "ro": "Scrieți o notă"},
    "mdNotaCambiar": {"es": "Cambiar la nota", "en": "Edit the note", "fr": "Modifier la note", "de": "Notiz ändern", "it": "Modificare la nota", "nl": "Notitie wijzigen", "zh": "修改备注", "zht": "修改備註", "bg": "Променете бележката", "pl": "Zmień notatkę", "ro": "Modificați nota"},
    "mdNotaDe": {"es": "Nota: {p}", "en": "Note: {p}", "fr": "Note : {p}", "de": "Notiz: {p}", "it": "Nota: {p}", "nl": "Notitie: {p}", "zh": "备注：{p}", "zht": "備註：{p}", "bg": "Бележка: {p}", "pl": "Notatka: {p}", "ro": "Notă: {p}"},
    "mdNotaPh": {"es": "La hora, la reserva, qué llevar…", "en": "The time, the booking, what to bring…", "fr": "L’heure, la réservation, ce qu’il faut emporter…", "de": "Uhrzeit, Buchung, was Sie mitnehmen…", "it": "L’ora, la prenotazione, cosa portare…", "nl": "De tijd, de reservering, wat u meeneemt…", "zh": "时间、预约、要带的东西…", "zht": "時間、預約、要帶的東西…", "bg": "Часът, резервацията, какво да вземете…", "pl": "Godzina, rezerwacja, co zabrać…", "ro": "Ora, rezervarea, ce să luați…"},
    "mdNotaSolo": {"es": "Se guarda solo en este móvil. No se envía con el plan si usted no la marca.", "en": "It’s kept only on this phone. It isn’t sent with the plan unless you tick it.", "fr": "Elle reste uniquement sur ce téléphone. Elle n’est envoyée avec le programme que si vous la cochez.", "de": "Sie bleibt nur auf diesem Handy. Mit dem Plan wird sie nur gesendet, wenn Sie sie ankreuzen.", "it": "Resta solo su questo telefono. Non si invia con il piano se Lei non la spunta.", "nl": "Ze blijft alleen op deze telefoon. Ze gaat niet mee met het plan, tenzij u haar aanvinkt.", "zh": "仅保存在这部手机上。除非您勾选，否则不会随行程发送。", "zht": "僅儲存在這支手機上。除非您勾選，否則不會隨行程傳送。", "bg": "Остава само на този телефон. Не се изпраща с плана, ако не я отметнете.", "pl": "Zostaje tylko w tym telefonie. Nie trafia do wysyłanego planu, jeśli nie zostanie zaznaczona.", "ro": "Rămâne doar pe acest telefon. Nu se trimite cu planul decât dacă o bifați."},
    "mdGuardar": {"es": "Guardar", "en": "Save", "fr": "Enregistrer", "de": "Speichern", "it": "Salvare", "nl": "Opslaan", "zh": "保存", "zht": "儲存", "bg": "Запазване", "pl": "Zapisz", "ro": "Salvați"},
    "mdNotaNo": {"es": "Este móvil no deja guardar la nota.", "en": "This phone won’t let the note be saved.", "fr": "Ce téléphone ne permet pas d’enregistrer la note.", "de": "Auf diesem Handy lässt sich die Notiz nicht speichern.", "it": "Questo telefono non permette di salvare la nota.", "nl": "Op deze telefoon kan de notitie niet worden opgeslagen.", "zh": "这部手机无法保存备注。", "zht": "這支手機無法儲存備註。", "bg": "Този телефон не позволява бележката да се запази.", "pl": "Ten telefon nie pozwala zapisać notatki.", "ro": "Acest telefon nu permite salvarea notei."},
    "mdNotaFuera": {"es": "Nota borrada", "en": "Note deleted", "fr": "Note supprimée", "de": "Notiz gelöscht", "it": "Nota eliminata", "nl": "Notitie verwijderd", "zh": "备注已删除", "zht": "備註已刪除", "bg": "Бележката е изтрита", "pl": "Notatka usunięta", "ro": "Notă ștearsă"},
    "mdIncluir": {"es": "¿Qué quiere enviar?", "en": "What would you like to send?", "fr": "Que voulez-vous envoyer ?", "de": "Was möchten Sie senden?", "it": "Che cosa vuole inviare?", "nl": "Wat wilt u versturen?", "zh": "您想发送什么？", "zht": "您想傳送什麼？", "bg": "Какво искате да изпратите?", "pl": "Co wysłać?", "ro": "Ce doriți să trimiteți?"},
    "mdIncLugares": {"es": "Lugares y orden", "en": "Places and order", "fr": "Lieux et ordre", "de": "Orte und Reihenfolge", "it": "Luoghi e ordine", "nl": "Plaatsen en volgorde", "zh": "地点与顺序", "zht": "地點與順序", "bg": "Места и ред", "pl": "Miejsca i kolejność", "ro": "Locuri și ordine"},
    "mdIncLugaresTxt": {"es": "Con el enlace para abrir la ruta", "en": "With the link to open the route", "fr": "Avec le lien pour ouvrir l’itinéraire", "de": "Mit dem Link zum Öffnen der Route", "it": "Con il link per aprire il percorso", "nl": "Met de link om de route te openen", "zh": "附打开路线的链接", "zht": "附開啟路線的連結", "bg": "С връзката за отваряне на маршрута", "pl": "Z linkiem do otwarcia trasy", "ro": "Cu linkul pentru deschiderea traseului"},
    "mdIncAvisos": {"es": "Avisos y permisos", "en": "Notices and permits", "fr": "Avis et autorisations", "de": "Hinweise und Genehmigungen", "it": "Avvisi e permessi", "nl": "Meldingen en vergunningen", "zh": "提示与许可", "zht": "提示與許可", "bg": "Съобщения и разрешения", "pl": "Uwagi i zezwolenia", "ro": "Avize și permise"},
    "mdIncAvisosTxt": {"es": "Lo que pide reserva o está cerrado", "en": "What needs booking or is closed", "fr": "Ce qui demande une réservation ou est fermé", "de": "Was gebucht werden muss oder geschlossen ist", "it": "Quello che richiede prenotazione o è chiuso", "nl": "Wat gereserveerd moet worden of dicht is", "zh": "需要预约或已关闭的地点", "zht": "需要預約或已關閉的地點", "bg": "Какво изисква резервация или е затворено", "pl": "Co wymaga rezerwacji lub jest zamknięte", "ro": "Ce necesită rezervare sau este închis"},
    "mdIncNotas": {"es": "Mis notas", "en": "My notes", "fr": "Mes notes", "de": "Meine Notizen", "it": "Le mie note", "nl": "Mijn notities", "zh": "我的备注", "zht": "我的備註", "bg": "Моите бележки", "pl": "Moje notatki", "ro": "Notele mele"},
    "mdIncNotasTxt": {"es": "No van si no las marca", "en": "Not included unless you tick them", "fr": "Non incluses si vous ne les cochez pas", "de": "Nur dabei, wenn Sie sie ankreuzen", "it": "Non incluse se non le spunta", "nl": "Gaan alleen mee als u ze aanvinkt", "zh": "不勾选则不包含", "zht": "不勾選則不包含", "bg": "Не се включват, ако не ги отметнете", "pl": "Dołączane tylko po zaznaczeniu", "ro": "Nu se includ decât dacă le bifați"},
    "mdMandar": {"es": "Elegir cómo enviarlo", "en": "Choose how to send it", "fr": "Choisir comment l’envoyer", "de": "Versandart wählen", "it": "Scegliere come inviarlo", "nl": "Kiezen hoe u het verstuurt", "zh": "选择发送方式", "zht": "選擇傳送方式", "bg": "Избор как да го изпратите", "pl": "Wybierz sposób wysyłki", "ro": "Alegeți cum îl trimiteți"}
  };
  Object.keys(MODOS_DIA_UI).forEach(function (k) { U.UI[k] = MODOS_DIA_UI[k]; });

  /* dibujos de linea de Lucide (ISC: vendor/LICENSE-lucide.txt) */
  var MIS_ICO = {
    'amphora': '<path d="M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8"/><path d="M10 5H8a2 2 0 0 0 0 4h.68"/><path d="M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8"/><path d="M14 5h2a2 2 0 0 1 0 4h-.68"/><path d="M18 22H6"/><path d="M9 2h6"/>',
    'arrow-down': '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'arrow-up': '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    'arrow-up-down': '<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>',
    'baby': '<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M15 12h.01"/><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/><path d="M9 12h.01"/>',
    'bike': '<path d="M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17"/><circle cx="16" cy="5" r="1" fill="currentColor"/><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/>',
    'building-2': '<path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/>',
    'calendar-clock': '<path d="M16 2v3"/><path d="M17 15.5v1.7l1 .625"/><path d="M21 8.936V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.935"/><path d="M3 9h9.873"/><path d="M8 2v3"/><circle cx="17" cy="17" r="5"/>',
    'car-taxi-front': '<path d="M10 2h4"/><path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"/><path d="M7 14h.01"/><path d="M17 14h.01"/><rect width="18" height="8" x="3" y="10" rx="2"/><path d="M5 18v2"/><path d="M19 18v2"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'circle-alert': '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    'circle-dot': '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="12" r="10"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    'credit-card': '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/><path d="M6 14h2"/>',
    'download': '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
    'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    'flag': '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',
    'flame': '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>',
    'grip-vertical': '<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>',
    'kayak': '<path d="M18 17a1 1 0 0 0-1 1v1a2 2 0 1 0 2-2z"/><path d="M20.97 3.61a.45.45 0 0 0-.58-.58C10.2 6.6 6.6 10.2 3.03 20.39a.45.45 0 0 0 .58.58C13.8 17.4 17.4 13.8 20.97 3.61"/><path d="m6.707 6.707 10.586 10.586"/><path d="M7 5a2 2 0 1 0-2 2h1a1 1 0 0 0 1-1z"/>',
    'landmark': '<path d="M10 18v-7"/><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
    'mountain-snow': '<path d="m4.557 12.585 3.161 3.1a1 1 0 0 0 1.475-.082l1.835-2.248a1 1 0 0 1 1.49-.068l1.407 1.438a1 1 0 0 0 1.347.076l3.821-3.114"/><path d="M9.895 2.553a1 1 0 0 0-1.777-.021l-.06.135-6 17A1 1 0 0 0 3.001 21h18a1 1 0 0 0 .941-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"/>',
    'navigation': '<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"/>',
    'paw-print': '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z"/>',
    'pencil': '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    'plane': '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"/>',
    'plane-landing': '<path d="M2 22h20"/><path d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38"/>',
    'plane-takeoff': '<path d="M2 22h20"/><path d="M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.4 2.4 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z"/>',
    'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    'repeat': '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    'route-off': '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5c.4 0 .9-.1 1.3-.2"/><path d="M5.2 5.2A3.5 3.53 0 0 0 6.5 12H12"/><path d="m2 2 20 20"/><path d="M21 15.3a3.5 3.5 0 0 0-3.3-3.3"/><path d="M15 5h-4.3"/><circle cx="18" cy="5" r="3"/>',
    'send': '<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"/><path d="M20.7 3.3 9.34 14.66"/>',
    'share-2': '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
    'shopping-basket': '<path d="m15 11-1 9"/><path d="m19 11-4-7"/><path d="M2 11h20"/><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4"/><path d="M4.5 15.5h15"/><path d="m5 11 4-7"/><path d="m9 11 1 9"/>',
    'sparkles': '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',
    'tram-front': '<rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="m8 19-2 3"/><path d="m18 22-2-3"/><path d="M8 15h.01"/><path d="M16 15h.01"/>',
    'trash-2': '<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    'trees': '<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',
    'utensils': '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"/>'
  };
  Object.keys(MIS_ICO).forEach(function (k) { ICO[k] = MIS_ICO[k]; });

  /* La isla en dos zonas, la de cada municipio (tools/modos_isla.py la saca del poligono oficial del Cabildo con el reparto de
     tools/zonas_lugares.py). x = (lng - x0) * kx + m; y = (y0 - lat) * ky + m */
  /* >>> isla: la escribe tools/modos_isla.py */
  var ISLA = {
    x0: -16.94, y0: 28.6, kx: 392.8571, ky: 446.1865, m: 14, w: 358, h: 302,
    norte: "M19.5 129.2l1.5-0.7l-0.6-4.4l2.3-3.4l5-2l5.6 0.8l2-1l0.2-1.4l1.3 0.7l4.1-1.8l0.6-1.9l3.2-0.1l4.9-5.3l2.8 0.2l0.4-1.5l3.3-1l2.8 0.1l0.3 2l6.3 5.3l1.8-1.2l3.9 1l1 1.5l3.8-0.9l5.7 1.2l1.7-1.3l4.9 2.2l3.8-4.1l2.8-1.1l3.2 2.7l0.6-3.1l1.9-2.1l4.1 2.1l3.2-0.3l2.5-1.5l-0.2-4.2l5.6 2.8l1.9-1.6l-0.5-1.3l1.2-2.3l4.4 1.4l1.9-1.2l1.9 2.5l3.7-1.1l2.6 1.9l3.9-0.9l9.3 1l3-3l3.1 1.2l3.9-3.1l2.3 0.1l2.4-3.5l1.4 0.6l3.1-3.4l3.2 0.5l1.3-1.4l1.5 0.2l-0.3 1.6l2.8 0.1l8.4-1.3l3.5-2.4l2.3-6.1l8.1-1.1l2.5-3.4l-1.3-2.8l2.3-0.1l0.6-2.1l2.4 0.9l1.6-1.1l-0.3-3.7l2.6-2l-0.7-1.9l2.6 1.4l0.2-2.8l5.9-3.6l1.4-3.1l-0.1-3.2l2.5-4.4l-0.6-2.4l4.2-4.1l4.8-3l0.4-2l4.5-3.5l3.4-0.9l4.7 1l4.2-1.9l0.4-1.4l7.8-1.9l0.1-6l1.7-2.6l2.6-1l1.7 0.3l1.4 3.1l3-1.3l4.3 2.3l1.2-1.2l2 0.4l1.2-2.4l2.9 2.1l2-2.8l6.1 3.7l5.4-0.9l7.8 2.8l6.7-1.4l2.1-2.2l3.2 0.7l8.2-6.1l1.4 0.7l4.1-2l10 3.3l-0.6 2.8l2.7 1.5l0.5 3.3l2.5 2.2l-0.2 3.7l-2.9 2.1l-0.5 4.2l1.2 2.1l-2.9-1.3l-2.2 1.6l0.1 1.9l-1.7 1l-0.1 1.6l-5.2-0.6l-4.5 1.9l-12.8 10l-6.2 1.8l-1.3 1.9l-2.3 1.8l-1.2 0.3l3.2-2l0-1.2l-2.8 0.7l-0.7 1.6l-3.1-0.3l-3.4 5.8l1.3 0.9l0.7-1.2l1.9-2.5l-2.6 4.1l-1.9 6.3l-1.7 0.3l-0.9 2l-5.1 0.5l-5.4 6.9l-4.4 3.3l-3.6 5.4l-6.6 4.4l-1 2l-3.1-1l-2.2 0.8l-1.3 1.6l-0.8-0.4l-7.1-1.2l-9.9-6.2l-5.9 1.3l-3.7-1.3l-5.5 2.4l-1.5 5.9l-9.4 2.7l-3.4 3.3l-3.1 6l-0.7 6.2l-5.8 3.3l-1.4 7.7l-5.4 7.3l-0.1 2.2l-4.8 3.5l-4.2-0.7l-3.6 3.5l-0.8 3.1l-5.6 3.1l1.2 4.9l-0.6 2.6l-1.7 0l-0.8 6l-10.2 6.5l-6 7.2l-10.6 3.2l-0.5 2.7l-6 3.2l-8.4-0.4l-8.8-5.4l-1.2-16.4l1.7-8.7l-8.2-1.2l-16.8-7.1l-23.4-12.2l-3.3 1.8l-2.8-1.5l-2.2 1.5l-0.9 1.9l1.9 6.2l-4.2-0.2l-0.7 2.2l-5.2 2.3l-1.6 3.7l-0.8 0.6l-2.4-0.6l-1.6-3.7l0.7-2.2l-1.9-0.9l-1.8-4.2l-3.5-1.5l-0.3-4.3l-4.6-3.7l-2-3.5l0.3-1.5l-4.1-3.2z",
    sur: "M250.9 104.6l-4 4.6l-5.1 3.2l-1.4 7.8l-2.4 3.5l4.1 15.5l-0.9 6.7l-8.6 8.7l0.3 3.4l-1.8 5.7l-5.8 9l-3 9.2l-5.7 8.7l1.3 2.5l-2.5 4.6l0.6 3.1l-1.4 3.6l1.7 2.2l-0.8 1.9l-1.7-0.1l-1.2 3.4l3.4 3.3l-2.9 3.7l-2.5-0.4l-0.9 3.1l-2.6 0.1l-0.1 2.4l-5.7 4.5l-0.3 3.4l-3.2 1.6l-0.2 1.7l-6.9 6.4l0.4 2.3l-1.4 2.7l-4.1 0.9l-1.3 4l-3.5 3.8l-2 0l-0.8 2.9l-3.5 1.3l-1.1 3.1l-2.7 0.3l-0.7 2.5l1.3 1.6l-2.7 3.6l-4.2-2.9l-14.9 1.1l-7 4.4l-4.8 0.2l-2.3 3.9l-2.7 0.3l-2.2 2.4l-2.5-1.7l-2.5 0.8l-3.2-1.1l-1 2.2l-1.8-0.5l-2.9 2.9l-5.9-0.8l-4-2.7l-1.5-2.9l1.2-6.9l-1.8-2.3l-0.7-6.2l-2.4-1.4l0 1.8l-2.9-2.7l-3.1 0.5l-1.8-1.6l1.8-4.7l-0.6-3.9l-1.6-2l0-3.8l-4.6-2.5l-1.1-2.7l-2.6-1.3l-0.8-3.1l-3.2-0.6l-4-4.7l-9.7-16.8l-1.5-7.8l-4.6-2.4l-3.7-8.3l-3.2-3.7l-0.6-7.9l-1.7-0.6l0.2-3.5l-1.6-1.7l3.5-7.6l-1.4-4l-3.7-1.9l0.3-1.9l-1.2-0.3l0.8-0.6l1.6-3.7l5.2-2.3l0.7-2.2l4.2 0.2l-1.9-6.2l0.9-1.9l2.2-1.5l2.8 1.5l3.3-1.8l23.4 12.2l16.8 7.1l8.2 1.2l-1.7 8.7l1.2 16.4l8.8 5.4l8.4 0.4l6-3.2l0.5-2.7l10.6-3.2l6-7.2l10.2-6.5l0.8-6l1.7 0l0.6-2.6l-1.2-4.9l5.6-3.1l0.8-3.1l3.6-3.5l4.2 0.7l4.8-3.5l0.1-2.2l5.4-7.3l1.4-7.7l5.8-3.3l0.7-6.2l3.1-6l3.4-3.3l9.4-2.7l1.5-5.9l5.5-2.4l3.7 1.3l5.9-1.3l9.9 6.2l7.1 1.2z",
    raya: "M250.9 104.6l-0.8-0.4l-7.1-1.2l-9.9-6.2l-5.9 1.3l-3.7-1.3l-5.5 2.4l-1.5 5.9l-9.4 2.7l-3.4 3.3l-3.1 6l-0.7 6.2l-5.8 3.3l-1.4 7.7l-5.4 7.3l-0.1 2.2l-4.8 3.5l-4.2-0.7l-3.6 3.5l-0.8 3.1l-5.6 3.1l1.2 4.9l-0.6 2.6l-1.7 0l-0.8 6l-10.2 6.5l-6 7.2l-10.6 3.2l-0.5 2.7l-6 3.2l-8.4-0.4l-8.8-5.4l-1.2-16.4l1.7-8.7l-8.2-1.2l-16.8-7.1l-23.4-12.2l-3.3 1.8l-2.8-1.5l-2.2 1.5l-0.9 1.9l1.9 6.2l-4.2-0.2l-0.7 2.2l-5.2 2.3l-1.6 3.7l-0.8 0.7"
  };
  /* <<< isla */

  function $(id) { return D.getElementById(id); }
  function activo() { return !!(S.modo && U.movil()); }
  function loc() { return U.LOCALE[U.idioma()]; }
  function zh() { return /^zh/.test(U.idioma()); }
  /* los textos de la app llevan su emoji delante o detras; aqui el dibujo va aparte */
  function limpio(s) { return String(s == null ? '' : s).replace(/^[\p{Extended_Pictographic}\u{1F170}-\u{1F1FF}\uFE0F\u200D\s‹]+|[\p{Extended_Pictographic}\uFE0F\u200D\s›→]+$/gu, ''); }
  function X(k, v) { return limpio(tx(k, v)); }
  function LG(k) { try { return limpio(t()[k]); } catch (e) { return ''; } }
  function num(n, d) { try { return new Intl.NumberFormat(loc(), { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }).format(n); } catch (e) { return String(n); } }
  function km(n) { return num(n, n < 100 ? 1 : 0) + '\u00a0' + tx('unidadKm'); }
  function unidad(n, u) { try { return new Intl.NumberFormat(loc(), { style: 'unit', unit: u, unitDisplay: 'short', maximumFractionDigits: 0 }).format(n); } catch (e) { return n + ' ' + (u === 'hour' ? 'h' : 'min'); } }
  /* «1 h 20 min», con las unidades de cada idioma, y sin partirse al final de una linea */
  function dura(m) { m = Math.max(0, Math.round(m)); var q = Math.floor(m / 60), r = m % 60; return (q ? unidad(q, 'hour') + (r ? ' ' + unidad(r, 'minute') : '') : unidad(r, 'minute')).replace(/ /g, '\u00a0').replace(/([\u4e00-\u9fff])(?=[\d\u4e00-\u9fff])|(\d)(?=[\u4e00-\u9fff])/g, '$&\u2060'); }   // «1 h 7 min», y en chino «1小时7分钟», sin partirse
  function corto(p) { return nombreLugar(p).split(' · ')[0]; }
  function categoria(p) { try { return limpio(t().categories[p.category] || ''); } catch (e) { return ''; } }
  function foto(k) { return U.DIR + U.FOTOS[k].f; }
  function guion(l) { return l.filter(Boolean).join('\u00a0· '); }   // el punto, al final del renglon y no al principio del siguiente
  function deTabla(l, id) { var o = l.find(function (x) { return x.id === id; }); return o ? (o.tx[U.idioma()] || o.tx.es) : ['', '']; }

  /* ── EL RELOJ DEL VIAJE ── para mirar otro dia u otra hora, las funciones de las guaguas de siempre con otro reloj: solo
     mientras se calcula, y todo de una vez (nada de esto espera a la red) */
  var viaje = null;   // {iso, min}: null, ahora mismo
  var relojes = {};
  function relojDe(v) {
    var k = v.iso + '|' + v.min;
    if (!relojes[k]) relojes[k] = { f: function () { return { iso: v.iso, dia: new Date(v.iso + 'T12:00:00Z').getUTCDay() }; }, h: function () { return v.min; } };
    return relojes[k];
  }
  function reloj(v, hacer) {
    if (!v) return hacer();
    var f = window.fechaCanaria, g = window.horaCanaria, r = relojDe(v);
    window.fechaCanaria = r.f; window.horaCanaria = r.h;
    try { return hacer(); } finally { window.fechaCanaria = f; window.horaCanaria = g; }
  }
  /* un dia o una hora que ya han pasado no valen */
  function viajeVale() { var hoy = fechaCanaria().iso; if (viaje && (viaje.iso < hoy || (viaje.iso === hoy && viaje.min < horaCanaria() - 5))) viaje = null; }
  function masDias(iso, n) { return new Date(Date.parse(iso + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10); }
  function diaTxt(iso, largo) {
    var n = Math.round((Date.parse(iso) - Date.parse(fechaCanaria().iso)) / 864e5), f = new Date(iso + 'T12:00:00Z');
    try {
      var s = n === 0 || n === 1 ? new Intl.RelativeTimeFormat(loc(), { numeric: 'auto' }).format(n, 'day') : new Intl.DateTimeFormat(loc(), { weekday: largo ? 'long' : 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(f);
      return s.charAt(0).toUpperCase() + s.slice(1);
    } catch (e) { return iso; }
  }
  /* si TITSA ya ha dado el horario entero de ese dia */
  function conHorarioDe(iso) { return !!(TITSA_HORARIOS && iso >= TITSA_HORARIOS.desde && iso <= TITSA_HORARIOS.hasta); }

  /* ── PIEZAS ── las mismas para los tres modos: modos-dia.css las coloca en cada uno a su manera */
  function intro(o) {
    var m = S.modo, c = h('div', { cls: 'mo-int' + (o.liso ? ' liso' : '') });
    if (m !== 'jerome' && !o.liso) c.appendChild(h('div', { cls: 'mo-int-f', 'aria-hidden': 'true' }, o.fondo || h('img', { src: m === 'aventura' ? U.DIR + 'aventura.svg' : foto(o.foto || 'teide'), alt: '' })));   // o.fondo: el suyo (el cielo de noche, modos-cielo.js)
    if (o.paso) c.appendChild(h('div', { cls: 'mo-pasos', role: 'img', 'aria-label': T('mdPaso', { n: o.paso, m: 4 }) }, [1, 2, 3, 4].map(function (n) { return h('i', { cls: n <= o.paso ? 'ya' : '' }); })));
    c.appendChild(h('h1', { tabindex: '-1' }, h('span', { txt: o.t })));
    if (m === 'aventura' && !o.liso) c.appendChild(cara(o.j));
    if (o.x) c.appendChild(dicho(o.x, o.j));
    return c;
  }
  /* Jérôme, vestido para lo que toca: con gorra (de serie), con gafas de sol, con antifaz o con las suyas */
  function cara(j) { return h('span', { cls: 'mo-cara', 'aria-hidden': 'true' }, h('img', { src: U.DIR + 'jero-' + (j || 'gorra') + '.webp', alt: '', width: 186, height: 215 })); }
  /* j: false, sin el dibujo: en las paginas que se abren con una emergencia encima (el SOS, el volcan) no pinta nada */
  function dicho(x, j) { return h('div', { cls: 'mo-dic' + (j === false ? ' serio' : '') }, [S.modo === 'jerome' && j !== false ? cara(j) : null, h('p', { txt: x })]); }
  /* opciones: en Aventura, tarjetas de dos en dos; en Oro, una tarjeta con filas; en Jérôme, filas sueltas */
  function ops(l) {
    l = l.filter(Boolean);
    return h('div', { cls: 'mo-ops' + (l.length % 2 ? ' impar' : '') }, l.map(function (o) {
      var ks = [h('span', { cls: 'r' }, ic(o.i)), h('span', { cls: 't' }, [o.t, o.s ? h('small', { txt: o.s }) : null]), ic('chevron-right', 'mo-fl'), ic('arrow-up-right', 'mo-fl2')];
      return o.u ? h('a', { cls: 'mo-op2', 'data-op': o.id, href: o.u, target: '_blank', rel: 'noopener noreferrer' }, ks) : bt({ cls: 'mo-op2' + (o.cls ? ' ' + o.cls : ''), toque: o.f, 'data-op': o.id, 'aria-pressed': o.si == null ? null : String(!!o.si) }, ks);
    }));
  }
  /* una rejilla de botones: tiempo, gustos, transporte */
  function rejilla(l, cls) {
    return h('div', { cls: 'mo-gri' + (cls ? ' ' + cls : '') }, l.map(function (o) {
      return bt({ cls: 'mo-go', 'data-op': o.id, toque: o.f, 'aria-pressed': o.si == null ? null : String(!!o.si) }, [ic(o.i), o.si != null ? h('span', { cls: 'v', 'aria-hidden': 'true' }, ic('check')) : null, h('span', { cls: 't' }, [o.t, o.s ? h('small', { txt: o.s }) : null])]);
    }));
  }
  /* el boton principal, abajo y siempre a la vista */
  function pie(o) {
    return h('div', { cls: 'mo-pie' }, [o.otro ? bt({ cls: 'mo-sec', toque: o.otro.f, 'aria-label': o.otro.t }, ic(o.otro.i)) : null,
      bt({ cls: 'mo-pri', toque: o.f, disabled: !!o.no, 'data-op': 'principal' }, [h('span', { txt: o.t }), h('span', { cls: 'fl', 'aria-hidden': 'true' }, ic(o.i || 'arrow-right'))])]);
  }
  function chips(l, cls) {
    return h('div', { cls: 'mo-chs' + (cls ? ' ' + cls : ''), role: 'group' }, l.map(function (o) {
      return bt({ cls: 'mo-chp', 'data-op': o.id, 'data-k': 'ch-' + o.id, 'aria-pressed': o.si == null ? null : String(!!o.si), toque: o.f }, [o.i ? ic(o.i) : null, h('span', { txt: o.t })]);
    }));
  }
  function nota(txt, i, cls) { return h('div', { cls: 'mo-nota' + (cls ? ' ' + cls : '') }, [ic(i || 'info'), h('p', { txt: txt })]); }
  function tarjeta(cls, ks) { return h('section', { cls: 'mo-tj' + (cls ? ' ' + cls : '') }, ks); }
  function enlace(o) { return h('a', { cls: 'mo-enl', href: o.u, target: '_blank', rel: 'noopener noreferrer' }, [ic(o.i || 'navigation'), h('span', { txt: o.t }), ic('external-link', 'mo-fl')]); }
  /* una hoja desde abajo, con su titulo y sus botones; «atras» y Escape la cierran */
  var HO = null;
  function hoja(titulo, hijos, botones) {
    cerrarHoja();
    var foco = D.activeElement, c = h('div', { cls: 'mo-elegir mo-hoj', role: 'dialog', 'aria-modal': 'true', 'aria-label': titulo, tabindex: '-1' });
    c.appendChild(h('div', { cls: 'mo-hoj-c' }, [h('h2', { txt: titulo }), bt({ cls: 'mo-ib', 'aria-label': tx('ariaCerrar'), toque: cerrarHoja }, ic('x'))]));
    hijos.forEach(function (x) { if (x) c.appendChild(x); });
    if (botones) c.appendChild(h('div', { cls: 'mo-bts' }, botones));
    c.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { cerrarHoja(); return; } if (e.key !== 'Tab') return;
      /* el tabulador da la vuelta dentro de la hoja */
      var l = c.querySelectorAll('button, a[href], input, textarea'), a = l[0], z = l[l.length - 1];
      if (e.shiftKey ? D.activeElement === a || D.activeElement === c : D.activeElement === z) { e.preventDefault(); (e.shiftKey ? z : a).focus(); }
    });
    var velo = h('div', { cls: 'mo-velo', toque: cerrarHoja });
    D.body.appendChild(velo); D.body.appendChild(c); c.classList.add('ab');
    HO = { c: c, velo: velo, foco: foco }; U.ordenar();
    try { c.focus({ preventScroll: true }); } catch (e) {}
    return c;
  }
  function cerrarHoja() {
    if (!HO) return; var o = HO; HO = null; o.c.remove(); o.velo.remove();
    try { if (o.foco && o.foco.isConnected) o.foco.focus({ preventScroll: true }); } catch (e) {}
    U.ordenar();
  }

  /* ── LA ISLA, CON PUNTOS ── */
  function SVG(n, p, ks) { var e = D.createElementNS('http://www.w3.org/2000/svg', n); Object.keys(p || {}).forEach(function (k) { if (p[k] != null) e.setAttribute(k, p[k]); }); (ks || []).forEach(function (k) { if (k) e.appendChild(k); }); return e; }
  function px(p) { return [(p.lng - ISLA.x0) * ISLA.kx + ISLA.m, (ISLA.y0 - p.lat) * ISLA.ky + ISLA.m]; }
  /* el relieve es el de «Cruce la isla» (datos/cuerpo/, tools/cuerpo_isla_relieve.py), con la misma proyeccion: del modelo del
     terreno del IGN y el suelo de OpenStreetMap. Su credito va siempre debajo */
  function relieve() {
    /* a los lados del dibujo sigue el mar: un degradado para que no se vea donde acaba */
    var lado = function (x, a, b) { return SVG('rect', { x: x, y: 0, width: 21, height: ISLA.h, fill: 'url(#' + a + ')', 'class': b }); }, gr = function (id, a, b) { return SVG('linearGradient', { id: id }, [SVG('stop', { offset: 0, 'stop-color': '#d0e6ea', 'stop-opacity': a }), SVG('stop', { offset: 1, 'stop-color': '#d0e6ea', 'stop-opacity': b })]); };
    return SVG('g', {}, [SVG('defs', {}, [gr('mo-mar-a', 1, 0), gr('mo-mar-b', 0, 1)]), SVG('image', { href: './datos/cuerpo/isla-relieve-dia.webp', x: 0, y: 0, width: ISLA.w, height: ISLA.h }), lado(-1, 'mo-mar-a'), lado(ISLA.w - 20, 'mo-mar-b')]);
  }
  function credito() { return h('p', { cls: 'mo-cre', 'data-sin-traducir': 'credito del mapa, con el texto que pide su licencia' }, 'Obra derivada de MDT05-cob1 2008-2015 CC-BY 4.0 scne.es · ©\u00a0OpenStreetMap'); }
  /* las paradas en la isla, numeradas y unidas en su orden. Se acerca a ellas, sin pasarse: siempre se reconoce la costa */
  /* o (la ruta del pase, modos-viaje.js): c, el camino por carretera ([[lat, lng], …]); cls(i), como va cada parada; yo, donde se esta */
  function mini(ps, rot, o) {
    o = o || {}; var q = ps.map(px); if (!q.length) return null;
    var via = (o.c || []).map(function (p) { return px({ lat: p[0], lng: p[1] }); }), xs = q.concat(via).map(function (a) { return a[0]; }), ys = q.concat(via).map(function (a) { return a[1]; });
    var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys), R = 1.9;
    var an = Math.min(Math.max((x1 - x0) * 1.3 + 40, (y1 - y0) * R * 1.3 + 60, 205), ISLA.h * R), al = an / R, u = an / 350;
    /* dentro del dibujo mientras quepa; a los lados, si no cabe, sigue el mar */
    var a = an >= ISLA.w ? (ISLA.w - an) / 2 : Math.max(0, Math.min(ISLA.w - an, (x0 + x1 - an) / 2)), b = Math.max(0, Math.min(ISLA.h - al, (y0 + y1 - al + 24 * u) / 2));
    /* dos paradas cerca: sus numeros se apartan lo justo para leerse, y el punto se queda en su sitio */
    var n = q.map(function (p) { return p.slice(); }), min = 25 * u;
    for (var z = 0; z < 60; z++) n.forEach(function (p, i) { n.forEach(function (o, j) {
      if (j <= i) return; var dx = o[0] - p[0], dy = o[1] - p[1], d = Math.sqrt(dx * dx + dy * dy); if (d >= min) return;
      if (d < .01) { dx = 1; dy = i % 2 ? 1 : -1; d = Math.sqrt(2); } var e = (min - d) / 2 / d; p[0] -= dx * e; p[1] -= dy * e; o[0] += dx * e; o[1] += dy * e;
    }); });
    n.forEach(function (p) { p[0] = Math.max(a + 13 * u, Math.min(a + an - 13 * u, p[0])); p[1] = Math.max(b + 13 * u, Math.min(b + al - 35 * u, p[1])); });
    function traza(l) { return 'M' + l.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'); }
    return h('div', { cls: 'mo-mini', 'aria-hidden': 'true' }, [SVG('svg', { viewBox: [a, b, an, al].map(function (x) { return x.toFixed(1); }).join(' '), preserveAspectRatio: 'xMidYMid slice' }, [relieve(),
      via.length ? SVG('path', { d: traza(via), 'class': 'via0', 'stroke-width': 6.4 * u }) : null, via.length ? SVG('path', { d: traza(via), 'class': 'via', 'stroke-width': 3.4 * u }) : null,
      q.length > 1 && !via.length ? SVG('path', { d: traza(q), 'class': 'hilo', 'stroke-width': 2.6 * u, 'stroke-dasharray': (.1 * u) + ' ' + (6 * u) }) : null
    ].concat(q.map(function (p, i) { return SVG('path', { d: traza([p, n[i]]), 'class': 'guia', 'stroke-width': 2 * u }); }), q.map(function (p) { return SVG('circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: (3.4 * u).toFixed(2), 'class': 'sitio' }); }), n.map(function (p, i) {
      var t = rot ? rot(i) : i + 1, x;
      if (t) { x = SVG('text', { 'class': 'num', y: 4.7, 'text-anchor': 'middle' }); x.textContent = String(t); } else { x = ic('utensils'); x.setAttribute('x', -7); x.setAttribute('y', -7); x.setAttribute('width', 14); x.setAttribute('height', 14); }
      return SVG('g', { transform: 'translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ') scale(' + u.toFixed(3) + ')', 'class': o.cls && o.cls(i) || null }, [SVG('circle', { r: 12, 'class': 'punto' }), x]);
    }), o.yo ? (function (p) { return SVG('circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: (6.5 * u).toFixed(2), 'stroke-width': (2.4 * u).toFixed(2), 'class': 'yo' }); })(px(o.yo)) : null)), credito()]);
  }

  /* ── EL PANEL DE MI DIA Y DEL TRAYECTO ── */
  var E = { pila: [], sub: null, edita: false, medio: null, zona: null, busca: '', abierto: null, y: {}, res: 'guagua', ab: {}, tra: [], tipo: null, vuelta: null };
  function panel() { return $('route-panel'); }
  function abierto() { var p = panel(); return !!p && p.classList.contains('open'); }
  function pasoPlan() { var a = D.querySelector('#tab-content-planner .dpi-step.active'); return { 'dpi-step-2': 'gustos', 'dpi-step-zona': 'zona', 'dpi-step-3': 'medio', 'dpi-step-4': 'plan' }[a && a.id] || 'tiempo'; }
  function vista() { return activeRouteTab === 'ab' ? 'ab' : activeRouteTab === 'planner' ? pasoPlan() : E.sub || 'casa'; }
  /* quien entra a mitad del planificador (lo dejo ahi la ultima vez) puede volver a los pasos de antes */
  var DETRAS = { gustos: ['tiempo'], zona: ['tiempo', 'gustos'], medio: ['tiempo', 'gustos', 'zona'] };
  var pedido = false;
  function pedir() { if (!pedido) { pedido = true; Promise.resolve().then(function () { pedido = false; poner(); }); } }
  function poner() {
    if (!activo()) return;
    var p = panel(), g = p.classList.contains('picking-mode');
    if (!abierto()) { E.pila = []; E.sub = null; E.edita = false; E.busca = ''; E.y = {}; E.deTra = null; U.ordenar(); return; }
    if (g) return;
    var v = vista(), l = E.pila, i = l.lastIndexOf(v);
    if (l.length) E.y[l[l.length - 1]] = p.getAttribute('data-mo') === l[l.length - 1] ? p.scrollTop : E.y[l[l.length - 1]];
    if (i >= 0) l.length = i + 1; else { if (!l.length && DETRAS[v]) l.push.apply(l, DETRAS[v]); l.push(v); E.y[v] = 0; }
    pintar(v); U.pintarBarra(); U.ordenar();
  }
  var PINTA = {};
  var ultimaVista = null;
  function pintar(v) {
    var c = $('mo-h-dia'), p = panel(), otra = p.getAttribute('data-mo') !== v, y = p.scrollTop, a = D.activeElement, k = !otra && a && c.contains(a) ? a.getAttribute('data-k') : null;
    p.setAttribute('data-mo', v); cabecera($('mo-c-dia'), v === 'ab' ? T('mdTrayecto') : T('modoMiDia'), volver);
    c.textContent = ''; c.className = 'mo-d mo-h v-' + v; PINTA[v](c);
    p.scrollTop = otra ? E.y[v] || 0 : y; rodar(p); encajar(p);
    if (E.asoma && Date.now() < E.asoma[1]) asomar(E.asoma[0], true);
    if (k) { var f = c.querySelector('[data-k="' + k + '"]'); if (f) f.focus({ preventScroll: true }); }
    if (otra && ultimaVista && ultimaVista !== v) { var t1 = c.querySelector('h1'); if (t1) try { t1.focus({ preventScroll: true }); } catch (e) {} }
    ultimaVista = v;
  }
  function irA(v) {
    var n = { tiempo: 1, gustos: 2, zona: 'zona', medio: 3 }[v];
    if (n) { if (pasoPlan() !== v) dpiGoBack(n); if (activeRouteTab !== 'planner') switchRouteTab('planner'); }
    else if (v === 'plan') switchRouteTab('planner');
    else if (v === 'ab') switchRouteTab('ab');
    else { E.sub = v === 'casa' ? null : v; if (activeRouteTab !== 'day') switchRouteTab('day'); }
    poner();
  }
  function casa() { E.pila = []; E.edita = false; E.abierto = null; E.y = {}; irA('casa'); panel().scrollTop = 0; }
  function volver() {
    var v = E.pila[E.pila.length - 2], d = E.deTra; if (v) { irA(v); return; }
    closeRoutePanel(); if (d) { E.deTra = null; E.tra = d; toggleBusPanel(); }
  }
  function cabecera(c, titulo, atras) {
    c.textContent = '';
    c.appendChild(bt({ cls: 'mo-pil mo-atras', 'aria-label': tx('ariaVolverAtras'), toque: atras }, ic('arrow-left')));
    c.appendChild(h('span', { cls: 'mo-marca', txt: titulo }));
    U.pildoras().forEach(function (b) { c.appendChild(b); });
    c.classList.remove('mo-justa'); var m = c.querySelector('.mo-marca'); if (m.scrollWidth > m.clientWidth + 1) c.classList.add('mo-justa');
  }
  /* lo que se abre tiene que verse: si queda debajo del boton principal, el panel baja lo justo, sin esconder el nombre */
  function asomar(k, ya) {
    if (!ya) E.asoma = [k, Date.now() + 700];   // si se vuelve a pintar mientras baja, sigue bajando
    var p = panel(), b = k && p.querySelector('[data-k="' + k + '"]'), li = b && b.closest('.ab'); if (!li) return;
    var r = li.getBoundingClientRect(), a = p.getBoundingClientRect(), f = p.querySelector('.mo-h .mo-pie'), s = f && f.getClientRects().length ? f.getBoundingClientRect().top : a.bottom, y = Math.min(r.bottom - s + 10, r.top - a.top - 76);
    if (y > 0) p.scrollBy({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  /* la cabecera se queda arriba; al bajar, con fondo */
  function rodar(p) { p.classList.toggle('mo-baja', p.scrollTop > 26); }
  function encajar(p) {
    if (!p.clientWidth) return;
    p.querySelectorAll('.mo-gri').forEach(function (g) { U.encajar(g, '.mo-go > .t', ['mo-prieta', 'mo-una', 'mo-parte']); });
    p.querySelectorAll('.mo-ops').forEach(function (g) { U.encajar(g, '.mo-op2 > .t', ['mo-prieta', 'mo-una', 'mo-parte']); });
    p.querySelectorAll('.mo-tres-f').forEach(function (g) { U.encajar(g, '.mo-ft > span', ['mo-prieta', 'mo-parte']); });
    p.querySelectorAll('.mo-seg').forEach(function (g) { U.encajar(g, 'button > span', ['mo-prieta', 'mo-parte']); });
    p.querySelectorAll('.mo-pie').forEach(function (g) { U.encajar(g, '.mo-pri > span:first-child', ['mo-prieta', 'mo-parte']); });
  }


  /* ══ MI DÍA ════════════════════════════════════════════════════════════════════════════════════════════════════════ */
  function ruta() { return dayTripStops.map(U.lugar).filter(Boolean); }
  /* pone la ruta entera, en ese orden: guarda y repinta como toggleDayTripStop */
  function ponerRuta(ids) {
    dayTripStops.splice.apply(dayTripStops, [0, dayTripStops.length].concat(ids));
    guardarRutaDia(); renderMyRoute(); renderDayTripCatalog(); updateDayTripBadge(); pedir();
  }
  function conDeshacer(txt, ids) { U.aviso(txt, T('modoDeshacer'), function () { ponerRuta(ids); }); }
  function medio() { var m = E.medio || dpiTransport || 'coche'; return ['coche', 'guagua', 'pie', 'bici'].indexOf(m) < 0 ? 'coche' : m; }
  var ICO_MEDIO = { coche: 'car', guagua: 'bus', pie: 'footprints', bici: 'bike' };
  /* lo que hay de una parada a la siguiente (dpTramo). En guagua cuesta calcularlo: si no esta hecho, null, y se hace despues,
     de uno en uno, sin parar la pantalla */
  function tramoSi(a, b, m) { return m !== 'guagua' || _dpTramos.has(a.id + '>' + b.id + ':guagua') ? dpTramo(a, b, m) : null; }
  function faltan(ps, m) { for (var i = 1; i < ps.length; i++) if (!tramoSi(ps[i - 1], ps[i], m)) return i; return 0; }
  var relojTramos = null;
  function completar(ps, m) {
    clearTimeout(relojTramos); if (!faltan(ps, m)) return;
    relojTramos = setTimeout(function () {
      if (!abierto()) return; var i = faltan(ps, m); if (!i) return;
      try { dpTramo(ps[i - 1], ps[i], m); } catch (e) { _dpTramos.set(ps[i - 1].id + '>' + ps[i].id + ':guagua', { sinGuagua: true }); }
      if (faltan(ps, m)) completar(ps, m); else pedir();
    }, 24);
  }
  /* lo que dura: las visitas (dpDuracion) y los tramos. null en «camino» si no se sabe (en bici, o una guagua que no hay) */
  function resumen(ps, m) {
    var v = 0, c = 0, k = 0, si = true, hecho = true;
    ps.forEach(function (p, i) {
      v += dpDuracion(p); if (!i) return;
      var x = tramoSi(ps[i - 1], p, m); if (!x) { hecho = false; return; }
      if (x.min == null) si = false; else c += x.min;
      k += x.km != null ? x.km : 0;
    });
    return { visitas: v, camino: si && hecho ? c : null, km: m === 'guagua' ? 0 : k, hecho: hecho };
  }
  function resumenTxt(ps, m) {
    var r = resumen(ps, m), l = [];
    if (r.camino != null && ps.length > 1) l.push(T('mdTotal', { t: dura(r.visitas + r.camino), v: dura(r.visitas), c: dura(r.camino) }));
    else l.push(T('mdVisitas', { v: dura(r.visitas) }));
    if (r.km) l.push('~' + km(r.km));
    return l.join(' · ');
  }

  /* una parada: su numero en el hilo, su dibujo, el nombre (que se abre con lo que es) y su boton */
  function pero(p) { return p.estado && p.estado !== 'abierto' ? { cerrado: 'mdCerrado', restringido: 'mdRestringido', solo_reserva: 'mdSoloReserva' }[p.estado] : p.reserva ? 'mdReserva' : null; }
  function estadoDe(p) { var e = pero(p); return e ? h('span', { cls: 'mo-eti ' + (p.estado === 'cerrado' ? 'mal' : 'ojo'), txt: T(e) }) : null; }
  /* ── LAS NOTAS ── de quien viaja, en cada parada: la hora, la reserva, que llevar. Solo en este movil, y fuera de lo que se
     envia si no se marcan (07.6 de la V9). Van con el lugar: si se quita de la ruta y se vuelve a añadir, siguen */
  var NOTAS = 'tenerife.notas', NOTA_MAX = 160;
  function notas() { try { var d = JSON.parse(localStorage.getItem(NOTAS)); if (d && d.v === 1 && d.n && typeof d.n === 'object') return d.n; } catch (e) {} return {}; }
  function notaDe(p) { var x = notas()[p.id]; return typeof x === 'string' ? x.slice(0, NOTA_MAX) : ''; }
  function ponerNota(p, txt) {
    var n = notas(); txt = String(txt || '').replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, NOTA_MAX);
    if (txt) n[p.id] = txt; else delete n[p.id];
    try { if (Object.keys(n).length) localStorage.setItem(NOTAS, JSON.stringify({ v: 1, n: n })); else localStorage.removeItem(NOTAS); return true; } catch (e) { return false; }
  }
  function escribirNota(p) {
    var de = notaDe(p), c = h('textarea', { cls: 'mo-txt', rows: 3, maxlength: NOTA_MAX, placeholder: T('mdNotaPh'), 'aria-label': T('mdNotaDe', { p: corto(p) }), enterkeyhint: 'done' }); c.value = de;
    hoja(T('mdNotaDe', { p: corto(p) }), [c, h('p', { txt: T('mdNotaSolo') })], [
      bt({ cls: 'mo-no', txt: T('cuentaBorrarNo'), toque: cerrarHoja }),
      bt({ cls: 'mo-si', 'data-op': 'guardar', txt: T('mdGuardar'), toque: function () { var ok = ponerNota(p, c.value); cerrarHoja(); pedir(); if (!ok) U.aviso(T('mdNotaNo')); else if (de && !notaDe(p)) U.aviso(T('mdNotaFuera'), T('modoDeshacer'), function () { ponerNota(p, de); pedir(); }); } })
    ]);
    c.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) e.preventDefault(); });
    try { c.focus({ preventScroll: true }); c.setSelectionRange(c.value.length, c.value.length); } catch (e) {}
  }
  function parada(p, i, o) {
    var come = o.plan && dpEsComida(p), k = (o.plan ? 'p' : 'r') + p.id, ab = E.abierto === k, li = h('li', { cls: 'mo-tl-p' + (ab ? ' ab' : ''), 'data-i': i });
    li.appendChild(h('span', { cls: 'n', 'aria-hidden': 'true' }, come ? ic('utensils') : String(o.num(i))));
    if (o.edita) {
      li.appendChild(h('span', { cls: 't' }, h('strong', { txt: corto(p) })));
      li.appendChild(bt({ cls: 'mo-ib', 'data-k': 'sube' + i, disabled: i === 0, 'aria-label': T('mdSubir') + ': ' + corto(p), toque: function () { mover(i, i - 1); } }, ic('arrow-up')));
      li.appendChild(bt({ cls: 'mo-ib', 'data-k': 'baja' + i, disabled: i === o.n - 1, 'aria-label': T('mdBajar') + ': ' + corto(p), toque: function () { mover(i, i + 1); } }, ic('arrow-down')));
      li.appendChild(bt({ cls: 'mo-ib', 'aria-label': T('mdQuitar') + ': ' + corto(p), toque: function () { quitar(p); } }, ic('x')));
      var asa = h('span', { cls: 'mo-asir', 'aria-hidden': 'true' }, ic('grip-vertical')); arrastrar(asa, li); li.appendChild(asa);
      return li;
    }
    li.appendChild(h('span', { cls: 'e', 'aria-hidden': 'true', txt: p.emoji || '📍' }));
    li.appendChild(bt({ cls: 't', 'data-k': k, 'aria-expanded': String(ab), toque: function () { E.abierto = ab ? null : k; pedir(); if (!ab) Promise.resolve().then(function () { asomar(k); }); } }, [
      h('strong', { txt: corto(p) }), h('small', { txt: guion(['~' + dura(dpDuracion(p)), come ? dpT('pausaComida') : categoria(p)]) }), estadoDe(p), notaDe(p) ? h('span', { cls: 'mo-nt' }, [ic('pencil'), h('span', { txt: notaDe(p) })]) : null]));
    if (o.plan) li.appendChild(bt({ cls: 'mo-ib', 'data-k': 'otro' + i, 'aria-label': T('mdOtro') + ': ' + corto(p), toque: function () { cambiar(i); } }, ic('refresh-cw')));
    else li.appendChild(h('span', { cls: 'mo-ib mudo', 'aria-hidden': 'true' }, ic('chevron-down')));
    if (ab) {
      var d = localized(p.desc) || '', ll = comoLlegar(p), dice = ll.no || ll.nota;   // lo de su ficha (nota 164): a lo cerrado, sin «Cómo llegar»
      li.appendChild(h('div', { cls: 'mas' }, [d ? h('p', { txt: d.length > 260 ? d.slice(0, d.lastIndexOf(' ', 258)) + '…' : d }) : null, dice ? cuidado(dice, ll.fuente) : null, h('div', { cls: 'mo-chs' }, [
        bt({ cls: 'mo-chp', toque: function () { U.abrirLugar(p.id); } }, [ic('map-pin'), h('span', { txt: T('modoVerEnMapa') })]),
        ll.no ? null : bt({ cls: 'mo-chp', 'data-op': 'llegar', toque: function () { hastaAqui(p); } }, [ic('route'), h('span', { txt: X('comoLlegarNav') })]),
        bt({ cls: 'mo-chp', 'data-op': 'nota', 'data-k': 'nota' + p.id, toque: function () { escribirNota(p); } }, [ic('pencil'), h('span', { txt: T(notaDe(p) ? 'mdNotaCambiar' : 'mdNota') })]),
        bt({ cls: 'mo-chp', toque: function () { if (o.plan) quitarDelPlan(i); else quitar(p); } }, [ic('x'), h('span', { txt: T('mdQuitar') })])
      ])]));
    }
    return li;
  }
  function placa(l) { return h('b', { cls: 'mo-lin', style: color(l), txt: String(l.numero), 'data-sin-traducir': 'numero de linea' }); }
  /* el color de cada linea, y su numero siempre legible (WCAG AA): oscuro sobre los colores claros; en los demas, blanco, y el
     color un punto mas oscuro si hace falta */
  var tonos = {};
  function luz(c) { var l = c.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; }
  function color(l) {
    var x = typeof l.color === 'string' && /^#[0-9a-f]{6}$/i.test(l.color) ? l.color : '#3b82f6'; if (tonos[x]) return tonos[x];
    var c = [1, 3, 5].map(function (i) { return parseInt(x.substr(i, 2), 16); }), t = '#fff';
    if (luz(c) > 0.42) t = '#06231f'; else while (1.05 / (luz(c) + 0.05) < 4.6) c = c.map(function (v) { return v * 0.95; });
    return tonos[x] = 'background:rgb(' + c.map(Math.round).join(' ') + ');color:' + t;
  }
  /* de una a la siguiente. Al tocarlo, ese trayecto en «De A a B», con el horario de hoy */
  function tramo(a, b, m, salta) {
    var x = tramoSi(a, b, m), t = h('span', { cls: 't' }), i = x && x.aPie ? 'footprints' : ICO_MEDIO[m];
    if (!x) t.textContent = '…';
    else if (x.sinGuagua) { t.textContent = tx('dpSinGuagua'); }
    else {
      t.appendChild(D.createTextNode([x.min != null ? '~' + dura(x.min) : null, x.km != null ? km(x.km) : null].filter(Boolean).join(' · ')));
      if (x.lineas) x.lineas.forEach(function (l, n) { t.appendChild(D.createTextNode(n ? ' + ' : ' ')); t.appendChild(placa(l)); });
      if (x.subir && x.bajar) t.appendChild(h('small', { txt: X(x.cambio ? 'busSubaCambieBaje' : 'busSubaBaje', { a: x.subir, b: x.bajar, c: x.cambio }) }));
      busCondiciones(x.tramos || [], true).forEach(function (y) { t.appendChild(h('small', { txt: '⚠️ ' + y })); });
    }
    if (salta) t.appendChild(h('small', { txt: T('mdDesde', { p: corto(a) }) }));
    return h('li', { cls: 'mo-tl-s' + (x && x.sinGuagua ? ' sin' : '') }, bt({ toque: function () { trayecto(punto(a), punto(b), true); } }, [ic(i), t, ic('chevron-right', 'mo-fl')]));
  }
  function hilo(ps, o) {
    var n = 0, nums = ps.map(function (p) { return o.plan && dpEsComida(p) ? 0 : ++n; });
    o.num = function (i) { return nums[i]; }; o.n = ps.length;
    var ol = h('ol', { cls: 'mo-tl' + (o.edita ? ' edita' : '') });
    /* los tramos, entre las paradas a las que se puede ir: lo cerrado se queda en la lista, con su aviso, y se salta (nota 164) */
    var antes = null;
    ps.forEach(function (p, i) {
      var no = !!comoLlegar(p).no;
      if (!o.edita && antes && !no) ol.appendChild(tramo(antes, p, o.m, ps[i - 1] !== antes));
      ol.appendChild(parada(p, i, o)); if (!no) antes = p;
    });
    return ol;
  }

  /* el orden */
  function mover(i, j) {
    var l = dayTripStops.slice(); if (j < 0 || j >= l.length) return;
    l.splice(j, 0, l.splice(i, 1)[0]); ponerRuta(l);
    /* el foco sigue a la parada, para subirla o bajarla varias veces seguidas */
    setTimeout(function () { var b = D.querySelector('#mo-h-dia [data-k="' + (j < i ? 'sube' : 'baja') + j + '"]'); if (b && b.disabled) b = D.querySelector('#mo-h-dia [data-k="' + (j < i ? 'baja' : 'sube') + j + '"]'); if (b) b.focus({ preventScroll: true }); }, 30);
  }
  function quitar(p) { var l = dayTripStops.slice(); E.abierto = null; ponerRuta(l.filter(function (x) { return x !== p.id; })); conDeshacer(T('mdQuitada', { p: corto(p) }), l); }
  function arrastrar(asa, li) {
    var y0 = null, filas, de, a, alto;
    asa.addEventListener('pointerdown', function (e) {
      if (e.button) return; e.preventDefault(); y0 = e.clientY; filas = Array.prototype.slice.call(li.parentNode.children); de = a = filas.indexOf(li);
      alto = filas.length > 1 ? filas[1].getBoundingClientRect().top - filas[0].getBoundingClientRect().top : 60;
      li.classList.add('coge'); li.parentNode.classList.add('cogida'); try { asa.setPointerCapture(e.pointerId); } catch (x) {}
    });
    asa.addEventListener('pointermove', function (e) {
      if (y0 === null) return; var d = e.clientY - y0;
      li.style.transform = 'translateY(' + d + 'px)'; a = Math.max(0, Math.min(filas.length - 1, de + Math.round(d / alto)));
      filas.forEach(function (f, i) { if (f !== li) f.style.transform = i > de && i <= a ? 'translateY(' + -alto + 'px)' : i < de && i >= a ? 'translateY(' + alto + 'px)' : ''; });
    });
    var suelta = function () { if (y0 === null) return; y0 = null; filas.forEach(function (f) { f.style.transform = ''; }); li.classList.remove('coge'); li.parentNode.classList.remove('cogida'); if (a !== de) mover(de, a); };
    asa.addEventListener('pointerup', suelta); asa.addEventListener('pointercancel', suelta);
  }
  /* las mismas paradas por el camino mas corto (dpOrdenar, el del planificador). Se dice lo que se ahorra, o que ya lo era */
  function porCercania() {
    var ps = ruta(), antes = dayTripStops.slice(), largo = function (l) { return l.reduce(function (s, p, i) { return s + (i ? estimacionCoche(haversineKm(l[i - 1].lat, l[i - 1].lng, p.lat, p.lng)).km : 0); }, 0); };
    var o = dpOrdenar(ps), a = largo(ps), b = largo(o);
    if (b < a - 0.5) { ponerRuta(o.map(function (p) { return p.id; })); conDeshacer(T('mdOrdenada', { a: km(b), b: km(a) }), antes); } else U.aviso(T('mdYaCorta'));
  }

  /* ── al mapa del movil ── Google Maps admite, en el navegador del movil, tres paradas intermedias por enlace (guia de Maps
     URLs); Apple Maps, desde iOS 18.4, todas (Adopting unified Maps URLs). Una ruta mas larga va en varios enlaces */
  var ios = (function () { var u = navigator.userAgent || '', m = /(?:iPhone )?OS (\d+)_(\d+)/.exec(u); return /iPhone|iPad|iPod/.test(u) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? (m ? +m[1] + m[2] / 100 : 99) : 0; })();
  var MODO_G = { coche: 'driving', pie: 'walking', bici: 'bicycling' }, MODO_A = { coche: 'driving', pie: 'walking', bici: 'cycling' };
  function co(p) { return p.lat.toFixed(6) + ',' + p.lng.toFixed(6); }
  function google(l, m, de) {
    var u = 'https://www.google.com/maps/dir/?api=1' + (de ? '&origin=' + encodeURIComponent(co(de)) : '') + '&destination=' + encodeURIComponent(co(l[l.length - 1])) + '&travelmode=' + MODO_G[m];
    return l.length > 1 ? u + '&waypoints=' + encodeURIComponent(l.slice(0, -1).map(co).join('|')) : u;
  }
  function apple(l, m, de) { return 'https://maps.apple.com/directions?' + (de ? 'source=' + co(de) + '&' : '') + 'destination=' + co(l[l.length - 1]) + l.slice(0, -1).map(function (p) { return '&waypoint=' + co(p); }).join('') + '&mode=' + MODO_A[m]; }
  /* LO CERRADO (nota 164). Hoy no se puede ir: fuera de los tramos, del tiempo, de los mapas y del GPX, y sin «Cómo llegar». Y en
     coche, el mapa va a donde se deja (COCHE_HASTA). Es la regla de la ficha: comoLlegar, en index.html */
  function abiertas(ps) { return ps.filter(function (p) { return !comoLlegar(p).no; }); }
  function alMapa(ps, m) { return abiertas(ps).map(function (p) { return m === 'coche' ? cochePunto(p) : p; }); }
  function cuidado(txt, fuente) { return h('div', { cls: 'mo-nota mal mo-llega', role: 'note' }, [ic('triangle-alert'), h('p', {}, [limpio(txt) + ' ', fuente ? h('a', { cls: 'mo-lnk2', href: fuente, target: '_blank', rel: 'noopener noreferrer', txt: tx('routeCorteFuente') }) : null])]); }
  function mapas(ps, m) {
    var l = []; if (!MODO_G[m]) return l; ps = alMapa(ps, m); if (!ps.length) return l;
    if (ios >= 18.04 && ps.length <= 14) l.push({ t: T('mdAbrirEn', { m: 'Apple Maps' }), u: apple(ps, m) });
    for (var i = 0, n = 0; i < ps.length; i += 4, n++) { var q = ps.slice(i, i + 4); l.push({ t: T('mdAbrirEn', { m: 'Google Maps' }) + (ps.length > 4 ? ' · ' + (i + 1) + (q.length > 1 ? '–' + (i + q.length) : '') : ''), u: google(q, m, i ? ps[i - 1] : null) }); }
    return l;
  }
  function compartir(titulo, texto) {
    var copiar = function () { var ok = function () { U.aviso(X('copiadoPapeles')); }; try { navigator.clipboard.writeText(texto).then(ok, function () { hoja(titulo, [h('textarea', { cls: 'mo-txt', readonly: true, rows: 9, txt: texto })]); }); } catch (e) { hoja(titulo, [h('textarea', { cls: 'mo-txt', readonly: true, rows: 9, txt: texto })]); } };
    if (navigator.share) navigator.share({ title: titulo, text: texto }).catch(function (e) { if (!e || e.name !== 'AbortError') copiar(); }); else copiar();
  }
  /* el plan, para mandarlo: las paradas en su orden, con lo que haya que saber antes de ir (la reserva, un cierre), y el enlace
     que abre la ruta en el mapa de quien lo reciba, tenga la app o no */
  /* antes de enviarlo, que va dentro: los lugares, siempre; los avisos y permisos, si no se quitan; y las notas, solo si se marcan.
     Sin avisos ni notas no hay nada que elegir: va derecho */
  function enviar(ps, m, plan) {
    var con = { avisos: ps.some(pero), notas: false }, hayNotas = ps.some(notaDe);
    if (!con.avisos && !hayNotas) { mandar(ps, m, plan, con); return; }
    function fila(k, i, t, s, fijo) {
      var b = bt({ cls: 'mo-inc', role: 'checkbox', 'data-op': k, 'aria-checked': String(fijo || con[k]), 'aria-disabled': fijo ? 'true' : null, toque: function () { if (fijo) return; con[k] = !con[k]; b.setAttribute('aria-checked', String(con[k])); } }, [h('span', { cls: 'r' }, ic(i)), h('span', { cls: 't' }, [t, h('small', { txt: s })]), h('span', { cls: 'v', 'aria-hidden': 'true' }, ic('check'))]);
      return b;
    }
    hoja(T('mdIncluir'), [h('div', { cls: 'mo-incs' }, [fila('lugares', 'map-pin', T('mdIncLugares'), T('mdIncLugaresTxt'), true), con.avisos ? fila('avisos', 'triangle-alert', T('mdIncAvisos'), T('mdIncAvisosTxt')) : null, hayNotas ? fila('notas', 'pencil', T('mdIncNotas'), T('mdIncNotasTxt')) : null])],
      [bt({ cls: 'mo-si', 'data-op': 'mandar', txt: T('mdMandar'), toque: function () { cerrarHoja(); mandar(ps, m, plan, con); } })]);
  }
  function mandar(ps, m, plan, con) {
    var n = 0, l = ps.map(function (p) { var e = con.avisos && pero(p), x = con.notas && notaDe(p); return (plan && dpEsComida(p) ? '🍽️' : (++n) + '.') + ' ' + nombreLugar(p) + (e ? '\n    ⚠️ ' + T(e) : '') + (x ? '\n    📝 ' + x : ''); }), titulo = tx('dpCompartirTitulo'), g = m === 'bici' || m === 'pie' ? m : 'coche', enl = [];
    var pm = alMapa(ps, g); for (var i = 0; i < pm.length; i += 4) enl.push(google(pm.slice(i, i + 4), g, i ? pm[i - 1] : null));
    compartir(titulo, '🗓️ ' + titulo + '\n\n' + l.join('\n') + (enl.length ? '\n\n🗺️ ' + enl.join('\n') : '') + '\n\n📍 ' + tx('dpCompartirPie') + ' · https://tenerifego.app');
  }
  /* los avisos de AEMET de hoy que tocan esas paradas, los pinta el bloque de siempre */
  function avisosDe(ps) {
    var c = h('div', { cls: 'mo-aemet' }); try { window.TGO_AVISOS.pintarEn(c, ps, U.abre('avisos')); } catch (e) {}
    return c.childNodes.length ? c : null;
  }
  function hayAlgo(ps) { return ps.some(function (p) { return p.reserva || !lugarSugerible(p); }); }

  var OP_AB = function () { return { id: 'ab', i: 'route', t: T('mdIrAB'), s: T('mdIrABTxt'), f: function () { trayecto(null, null); } }; };
  var OP_ANTES = function () { return { id: 'antes', i: 'shield', t: tx('antesTitulo'), s: tx('antesTarjetaSub'), f: U.abre('antes') }; };
  function sugerir() { if (pasoPlan() === 'plan' && !dpCurrentStops.length) dpiReset(); switchRouteTab('planner'); poner(); }

  PINTA.casa = function (c) {
    var ps = ruta(); if (!ps.length) return vacia(c);
    var m = medio(), maps = mapas(ps, m), va = abiertas(ps); if (ps.length < 2) E.edita = false;
    if (E.edita) { ordenar(c, ps, m); return; }
    c.appendChild(intro({ t: T('mdSuRuta'), x: T('mdNParadas', { n: ps.length }) + (va.length ? ' · ' + resumenTxt(va, m) : ''), foto: 'roques-garcia' }));
    c.appendChild(chips(['coche', 'guagua', 'pie'].concat(dpiTransport === 'bici' ? ['bici'] : []).map(function (k) { return { id: k, i: ICO_MEDIO[k], t: deTabla(DP_TRANSPORT, k)[0], si: m === k, f: function () { E.medio = k; pedir(); } }; }), 'medios'));
    var av = avisosDe(ps); if (av) c.appendChild(av);
    c.appendChild(hilo(ps, { m: m })); c.appendChild(mini(ps));
    c.appendChild(ops([
      { id: 'anadir', i: 'plus', t: T('mdAnadir'), s: T('mdAnadirTxt'), f: function () { irA('anadir'); } },
      ps.length > 1 ? { id: 'orden', i: 'arrow-up-down', t: T('mdOrden'), s: T('mdOrdenSub'), f: function () { E.edita = true; E.abierto = null; pedir(); panel().scrollTop = 0; } } : null,
      OP_ANTES(),
      { id: 'enviar', i: 'send', t: T('mdEnviar'), s: T('mdEnviarTxt'), f: function () { enviar(ps, m); } },
      va.length ? { id: 'gpx', i: 'download', t: T('mdGpx'), s: T('mdGpxTxt'), f: function () { window.TGO_GPX.dia(va); } } : null,
      { id: 'plan', i: 'sparkles', t: T('mdSugerir'), s: T('mdSugerirTxt'), f: sugerir }, OP_AB()
    ]));
    var abajo = maps.length === 1 ? h('div', { cls: 'mo-pie' }, h('a', { cls: 'mo-pri', href: maps[0].u, target: '_blank', rel: 'noopener noreferrer' }, [h('span', { txt: maps[0].t }), h('span', { cls: 'fl', 'aria-hidden': 'true' }, ic('navigation'))]))
      : maps.length ? pie({ t: T('mdAbrirMapa'), i: 'navigation', f: function () { hoja(T('mdAbrirMapa'), [h('p', { txt: T('mdAbrirMapaTxt') }), h('div', { cls: 'mo-enls' }, maps.map(enlace))]); } })
        : va.length ? pie({ t: T('mdIrPrimera'), i: 'route', f: function () { hastaAqui(va[0]); } }) : null;
    if (abajo) c.appendChild(abajo);
    completar(va, m);
  };

  /* cambiar el orden: subir, bajar, arrastrar, quitar, el camino mas corto o vaciarla. Todo se guarda al momento y se deshace */
  function ordenar(c, ps, m) {
    c.appendChild(intro({ t: T('mdOrden'), x: T('mdOrdenTxt'), foto: 'roques-garcia' }));
    c.appendChild(h('div', { cls: 'mo-chs' }, [bt({ cls: 'mo-chp', 'data-op': 'corto', 'data-k': 'corto', toque: porCercania }, [ic('route'), h('span', { txt: T('mdCorto') })]), bt({ cls: 'mo-chp', 'data-op': 'vaciar', toque: function () { var l = dayTripStops.slice(); E.edita = false; ponerRuta([]); conDeshacer(T('mdVaciada'), l); } }, [ic('trash-2'), h('span', { txt: T('mdVaciar') })])]));
    c.appendChild(hilo(ps, { m: m, edita: true })); c.appendChild(mini(ps));
    c.appendChild(pie({ t: T('mdListo'), i: 'check', f: function () { E.edita = false; pedir(); panel().scrollTop = 0; } }));
  }

  /* sin paradas: por donde empezar */
  function vacia(c) {
    var fav = []; try { fav = Array.from(favorites).map(U.lugar).filter(lugarSugerible); } catch (e) {}
    c.appendChild(intro({ t: T('mdPrepare'), x: T('mdPrepareTxt'), foto: 'roques-garcia' }));
    c.appendChild(h('div', { cls: 'mo-tres-f' }, [['north', 'daytripZoneNorth', 'ciudad-laguna'], ['south', 'daytripZoneSouth', 'el-medano'], ['center', 'daytripZoneCenter', 'roques-garcia']].map(function (z) {
      return bt({ cls: 'mo-ft', 'data-op': z[0], toque: function () { E.zona = z[0]; irA('anadir'); } }, [h('img', { src: foto(z[2]), alt: '', width: 460, height: 520 }), h('span', { txt: LG(z[1]) })]);
    })));
    c.appendChild(ops([
      { id: 'favoritos', i: 'heart', t: T('mdDeFavoritos'), s: fav.length ? T('mdNLugares', { n: fav.length }) : T('mdSinFavoritos'), f: function () { if (fav.length) { E.zona = 'fav'; irA('anadir'); } else { U.cerrarPaneles(); U.ir('mapa'); } } },
      { id: 'mapa', i: 'map', t: T('mdEnMapa'), s: T('mdEnMapaTxt'), f: function () { U.cerrarPaneles(); U.abre('buscar')(); } }, OP_AB(), OP_ANTES()
    ]));
    c.appendChild(pie({ t: T('mdSugerir'), i: 'sparkles', f: sugerir }));
  }

  /* ── AÑADIR PARADAS ── las mismas sugerencias de siempre, por zona; los favoritos; y buscar por el nombre */
  function plano(s) { return sinTildes(s); }
  /* al buscar, delante los pueblos y las ciudades; luego lo que se va a ver; al final, los servicios */
  var SERVICIOS = 'gimnasio boxeo artes_marciales lucha_canaria calistenia natacion raqueta yoga funcional deporte_publico supermercado farmacia hospital csalud veterinario ayuda oficina_turismo'.split(' ');
  function rango(p, q) { return (p.category === 'ciudad' || p.category === 'municipio' ? 0 : SERVICIOS.indexOf(p.category) < 0 ? 2 : 4) + (plano(nombreLugar(p)).indexOf(q) ? 1 : 0); }
  function porRango(q) { return function (a, b) { return rango(a, q) - rango(b, q) || nombreLugar(a).length - nombreLugar(b).length; }; }
  function candidatos() {
    var q = plano(E.busca.trim()), l;
    if (q.length > 1) {
      var fuera = { gasolinera: 1, webcam: 1, parking: 1, supermercado: 1 };
      l = places.filter(function (p) { return lugarSugerible(p) && !fuera[p.category] && plano(nombreLugar(p)).indexOf(q) >= 0; });
      l = l.sort(porRango(q)).slice(0, 30);
    } else if (E.zona === 'fav') { try { l = Array.from(favorites).map(U.lugar); } catch (e) { l = []; } l = l.filter(Boolean); }
    else l = (DAY_TRIP_ZONES[E.zona] || { suggestionIds: [] }).suggestionIds.map(U.lugar).filter(lugarSugerible);
    var y = []; l.forEach(function (p) { if (!y.some(function (z) { return dpMismoSitio(z, p); })) y.push(p); });
    return y;
  }
  function pintarCandidatos() {
    var c = $('mo-cat'); if (!c) return; var l = candidatos(), a = D.activeElement, k0 = a && c.contains(a) ? a.getAttribute('data-k') : null; c.textContent = '';
    if (!l.length) { c.appendChild(h('p', { cls: 'mo-vac', txt: E.busca.trim().length > 1 ? LG('busNoResults') : T('modoFavVacio') })); return; }
    l.forEach(function (p) {
      var si = dayTripStops.indexOf(p.id) >= 0, k = 'c' + p.id, ab = E.abierto === k, d = localized(p.desc) || '';
      c.appendChild(h('div', { cls: 'mo-can' + (si ? ' ya' : '') + (ab ? ' ab' : '') }, [
        h('span', { cls: 'e', 'aria-hidden': 'true', txt: p.emoji || '📍' }),
        bt({ cls: 't', 'data-k': k, 'aria-expanded': String(ab), toque: function () { E.abierto = ab ? null : k; pintarCandidatos(); if (!ab) asomar(k); } }, [h('strong', { txt: corto(p) }), h('small', { txt: guion([categoria(p), '~' + dura(dpDuracion(p))]) }), estadoDe(p)]),
        bt({ cls: 'mo-ib mas1', 'data-k': 'm' + p.id, 'aria-pressed': String(si), 'aria-label': (si ? T('mdQuitar') : T('modoAnadirDia')) + ': ' + corto(p), toque: function () { toggleDayTripStop(p.id); } }, ic(si ? 'check' : 'plus')),
        ab && d ? h('div', { cls: 'mas' }, [h('p', { txt: d.length > 260 ? d.slice(0, d.lastIndexOf(' ', 258)) + '…' : d }), h('div', { cls: 'mo-chs' }, bt({ cls: 'mo-chp', toque: function () { U.abrirLugar(p.id); } }, [ic('map-pin'), h('span', { txt: T('modoVerEnMapa') })]))]) : null
      ]));
    });
    if (k0) { var f = c.querySelector('[data-k="' + k0 + '"]'); if (f) f.focus({ preventScroll: true }); }
  }
  function caja(o) {
    var i = h('input', { type: 'search', cls: 'mo-inp', placeholder: o.ph, 'aria-label': o.ph, autocomplete: 'off', autocorrect: 'off', spellcheck: 'false', maxlength: 80, enterkeyhint: 'search' }), x = bt({ cls: 'mo-ib', 'aria-label': tx('tBorrarBusqueda'), hidden: !o.v, toque: function () { i.value = ''; x.hidden = true; o.f(''); i.focus(); } }, ic('x'));
    i.value = o.v || ''; i.addEventListener('input', function () { x.hidden = !i.value; o.f(i.value); });
    return h('div', { cls: 'mo-caja' }, [ic('search'), i, x]);
  }
  PINTA.anadir = function (c) {
    if (!E.zona || (E.zona !== 'fav' && !DAY_TRIP_ZONES[E.zona])) E.zona = currentDayTripZone || 'north';
    var n = ruta().length;
    c.appendChild(intro({ t: T('mdAnadir'), x: T('mdAnadirAyu'), foto: { north: 'ciudad-laguna', south: 'el-medano', center: 'roques-garcia', fav: 'teresitas' }[E.zona] }));
    c.appendChild(caja({ ph: T('mdBuscarLugar'), v: E.busca, f: function (v) { E.busca = v; pintarCandidatos(); } }));
    c.appendChild(chips([['north', LG('daytripZoneNorth')], ['south', LG('daytripZoneSouth')], ['center', LG('daytripZoneCenter')], ['fav', limpio(t().favTitle), 'heart']].map(function (z) {
      return { id: z[0], t: z[1], i: z[2], si: E.zona === z[0], f: function () { E.zona = z[0]; E.busca = ''; if (z[0] !== 'fav') selectDayTripZone(z[0]); panel().scrollTop = 0; pedir(); } };
    }), 'zonas'));
    c.appendChild(h('div', { id: 'mo-cat', cls: 'mo-cat' })); pintarCandidatos();
    c.appendChild(pie({ t: n ? T('mdVerRuta', { n: n }) : T('mdVerRuta0'), i: 'arrow-right', no: !n, f: function () { E.pila = []; irA('casa'); } }));
  };

  /* ── EL PLANIFICADOR, PASO A PASO ── las preguntas y las respuestas son las de siempre (DP_TIMES, DP_CARDS, DP_ZONAS y
     DP_TRANSPORT), y cada toque llama a la funcion de siempre */
  var ICO_T = { morning: 'sunrise', afternoon: 'sunset', halfday: 'clock', fullday: 'calendar-days' };
  var ICO_G = { naturaleza: 'trees', cultura: 'landmark', museo: 'amphora', playa: 'umbrella', gastronomia: 'utensils', familia: 'baby', mirador: 'binoculars', deporte: 'bike', aventura: 'kayak', mercadillo: 'shopping-basket', pueblos: 'house', petfriendly: 'paw-print', picnic: 'flame', mix: 'sparkles' };
  function delaTabla(l, icos, f, si) { return l.map(function (o) { var x = o.tx[U.idioma()] || o.tx.es; return { id: o.id, i: icos[o.id] || 'circle-dot', t: x[0], s: x[1], f: function () { f(o.id); }, si: si ? si(o.id) : null }; }); }
  PINTA.tiempo = function (c) {
    c.appendChild(intro({ t: dpT('timeTitle'), x: T('mdTiempoTxt'), paso: 1, foto: 'teide' }));
    c.appendChild(rejilla(delaTabla(DP_TIMES, ICO_T, function (id) { dpiSelectTime(id); poner(); })));
  };
  PINTA.gustos = function (c) {
    var st = DP_STEP_TITLE[U.idioma()] || DP_STEP_TITLE.es, n = dpiSelectedZones.length;
    c.appendChild(intro({ t: st[0], x: T('mdGustosTxt'), paso: 2, foto: 'teresitas' }));
    c.appendChild(rejilla(delaTabla(DP_CARDS, ICO_G, function (id) { var b = D.querySelector('#dpi-zone-grid [data-zone="' + id + '"]'); if (b) b.click(); pedir(); }, function (id) { return dpiSelectedZones.indexOf(id) >= 0; }), 'gustos'));
    c.appendChild(pie({ t: n ? T('mdSeguirN', { n: n }) : T('mdElijaUno'), no: !n, f: function () { dpiConfirmZones(); poner(); } }));
  };
  /* el mapa de las dos zonas se toca entero; quien no lo ve tiene debajo las mismas opciones, que son botones */
  function islaZonas(f) {
    return h('div', { cls: 'mo-isla', 'aria-hidden': 'true' }, [SVG('svg', { viewBox: '0 0 ' + ISLA.w + ' ' + ISLA.h }, [relieve()].concat(['norte', 'sur'].map(function (z) { var p = SVG('path', { d: ISLA[z], 'class': 'zona ' + z + (dpiZona === z ? ' si' : '') }); p.addEventListener('click', function () { f(z); }); return p; }), SVG('path', { d: ISLA.raya, 'class': 'raya0' }), SVG('path', { d: ISLA.raya, 'class': 'raya' }), [
      ['norte', 150, 146], ['sur', 156, 228]].map(function (r) { var x = SVG('text', { x: r[1], y: r[2], 'text-anchor': 'middle', 'class': 'rot' }); x.textContent = deTabla(DP_ZONAS, r[0])[0]; return x; }))), credito()]);
  }
  PINTA.zona = function (c) {
    var f = function (z) { dpiSelectZona(z); poner(); };
    c.appendChild(intro({ t: dpT('zonaTitle'), paso: 3, liso: true }));
    c.appendChild(islaZonas(f)); c.appendChild(dicho(T('mdZonaTxt')));
    c.appendChild(ops(delaTabla(DP_ZONAS, { norte: 'mountain', sur: 'sun', igual: 'compass' }, f)));
  };
  PINTA.medio = function (c) {
    c.appendChild(intro({ t: dpT('transportTitle'), x: T('mdMedioTxt'), paso: 4, foto: 'el-medano' }));
    c.appendChild(rejilla(delaTabla(DP_TRANSPORT, ICO_MEDIO, function (id) { var b = D.querySelector('#dpi-transport-grid .dp-time-card[data-opt="' + id + '"]'); E.medio = null; if (b) dpiSelectTransport(id, b); })));
  };
  function haciendo() { var a = $('dpi-loading'), b = $('dpi-result'); return !!(a && a.style.display !== 'none' && b && b.style.display === 'none'); }
  function cambiar(i) {
    var antes = dpCurrentStops.slice(); E.abierto = null; dpiSwapOne(i);
    if (antes[i] && dpCurrentStops[i] && antes[i].id === dpCurrentStops[i].id) { U.aviso(X('sinMasOpciones')); return; }
    pedir(); U.aviso(T('mdCambiada', { a: corto(dpCurrentStops[i]), b: corto(antes[i]) }), T('modoDeshacer'), function () { dpiRenderResult(antes); });
  }
  function quitarDelPlan(i) {
    var antes = dpCurrentStops.slice(); if (antes.length < 2) { U.aviso(T('mdUltima')); return; }
    E.abierto = null; dpiRemove(i); pedir(); U.aviso(T('mdQuitada', { p: corto(antes[i]) }), T('modoDeshacer'), function () { dpiRenderResult(antes); });
  }
  function usar(ps) {
    var ids = ps.map(function (p) { return p.id; }), hay = dayTripStops.slice(), nuevas = ids.filter(function (x) { return hay.indexOf(x) < 0; });
    var fin = function (l) { cerrarHoja(); E.pila = []; E.medio = dpiTransport; ponerRuta(l); irA('casa'); if (hay.length) conDeshacer(T('mdPuesto'), hay); else U.aviso(T('mdPuesto')); };
    if (!hay.length || !nuevas.length && hay.length === ids.length) { fin(ids); return; }
    hoja(T('mdYaHay', { n: hay.length }), [h('p', { txt: T('mdYaHayTxt') })], [bt({ cls: 'mo-no', 'data-op': 'juntar', txt: T('mdJuntar'), toque: function () { fin(hay.concat(nuevas)); } }), bt({ cls: 'mo-si', 'data-op': 'cambiar', txt: T('mdSustituir'), toque: function () { fin(ids); } })]);
  }
  PINTA.plan = function (c) {
    if (haciendo()) { c.appendChild(intro({ t: tx('dpiPreparando'), foto: 'teide' })); c.appendChild(h('div', { cls: 'mo-esp', role: 'status', 'aria-label': tx('dpiPreparando') }, [h('i'), h('i'), h('i'), h('i')])); return; }
    var ps = dpCurrentStops.slice(), m = dpiTransport, gustos = dpiSelectedZones.map(function (id) { return deTabla(DP_CARDS, id)[0]; }), z = dpiZona !== 'igual' ? deTabla(DP_ZONAS, dpiZona)[0] : null;
    if (!ps.length) {
      c.appendChild(intro({ t: T('mdSinPlan'), x: tx('dpZonaSinMas'), foto: 'teide' }));
      c.appendChild(ops([{ id: 'gustos', i: 'sliders-horizontal', t: T('mdCambiarGustos'), s: guion(gustos), f: function () { dpiGoBack(2); poner(); } }, { id: 'zona', i: 'map', t: T('mdCambiarZona'), s: z || deTabla(DP_ZONAS, 'igual')[0], f: function () { dpiGoBack('zona'); poner(); } }]));
      return;
    }
    var r = dpMinutos(ps, m), visitas = ps.filter(function (p) { return !dpEsComida(p); }).length;
    c.appendChild(intro({ t: T('mdPlan'), x: T('mdNParadas', { n: visitas }) + ' · ' + (m === 'bici' || r.sinGuagua ? T('mdVisitas', { v: dura(ps.reduce(function (s, p) { return s + dpDuracion(p); }, 0)) }) : resumenTxt(ps, m)), foto: 'teide' }));
    c.appendChild(chips([
      { id: 'tiempo', i: ICO_T[dpiTime], t: deTabla(DP_TIMES, dpiTime)[0], f: function () { dpiGoBack(1); poner(); } },
      { id: 'gustos', i: 'heart', t: gustos.length > 1 ? gustos[0] + ' +' + (gustos.length - 1) : gustos[0] || '', f: function () { dpiGoBack(2); poner(); } },
      { id: 'zona', i: 'map', t: deTabla(DP_ZONAS, dpiZona)[0], f: function () { dpiGoBack('zona'); poner(); } },
      { id: 'medio', i: ICO_MEDIO[m], t: deTabla(DP_TRANSPORT, m)[0], f: function () { dpiGoBack(3); poner(); } }], 'eleg'));
    var av = avisosDe(ps); if (av) c.appendChild(av);
    if (dpiAviso) c.appendChild(nota(tx('dpZonaSinMas')));
    if ((dpiTime === 'halfday' || dpiTime === 'fullday') && !ps.some(dpEsComida)) c.appendChild(nota(limpio(dpT('sinParadaComida')), 'utensils'));
    var o = { m: m, plan: true }; c.appendChild(hilo(ps, o)); c.appendChild(mini(ps, o.num));
    c.appendChild(ops([
      { id: 'otro', i: 'refresh-cw', t: T('mdOtroPlan'), s: T('mdOtroPlanTxt'), f: function () { E.abierto = null; dpiRegenerate(); pedir(); panel().scrollTop = 0; } },
      { id: 'enviar', i: 'send', t: T('mdEnviar'), s: T('mdEnviarTxt'), f: function () { enviar(ps, m, true); } },
      { id: 'fav', i: 'heart', t: T('mdAFavoritos'), s: T('mdAFavoritosTxt'), f: function () { var n = ps.filter(function (p) { return !favorites.has(p.id); }).length; dpiSaveToFavs(); U.aviso(n ? T('mdFavN', { n: n }) : T('mdFavYa')); } },
      { id: 'gpx', i: 'download', t: T('mdGpx'), s: T('mdGpxTxt'), f: function () { window.TGO_GPX.dia(ps); } }, OP_ANTES()
    ]));
    c.appendChild(pie({ t: T('mdUsar'), i: 'check', f: function () { usar(ps); } }));
  };


  /* ══ DE A A B ══════════════════════════════════════════════════════════════════════════════════════════════════════ */
  function punto(p) { return { id: p.id, name: nombreLugar(p), lat: p.lat, lng: p.lng, emoji: p.emoji || '📍' }; }
  /* pone A o B: lo mismo que onMarkerClickForRoute, con un punto que puede no ser un lugar de la app */
  function ponerPunto(cual, q) {
    if (cual === 'origin') routeOrigin = q; else routeDest = q;
    var n = $('stop-' + cual + '-name'); n.textContent = q.emoji + ' ' + q.name; n.classList.remove('placeholder');
    $('stop-' + cual + '-clear').classList.add('visible');
  }
  /* abre el trayecto; con «ya», lo calcula. Sin A o sin B, se queda el que hubiera */
  function trayecto(a, b, ya) {
    var de = busPanelOpen && !abierto() ? E.tra.slice() : null;
    if (busPanelOpen) closeBusPanel();
    if (!abierto()) toggleRoutePanel();
    if (de) E.deTra = de;
    if (activeRouteTab !== 'ab') switchRouteTab('ab');
    if (a) ponerPunto('origin', a); if (b) ponerPunto('dest', b);
    checkRouteReady(); poner(); pintarAB();
    if (ya && routeOrigin && routeDest) calculateRoute();
  }
  function ubicarme(bien, mal) {
    mal = mal || function () {}; if (!navigator.geolocation) { U.aviso(X('gpsNoSupport')); mal(); return; }
    U.aviso(X('localizando'));
    navigator.geolocation.getCurrentPosition(function (pos) {
      var a = pos.coords.latitude, b = pos.coords.longitude;
      if (!isInTenerife(a, b)) { U.aviso(limpio(t().gpsOutside)); mal(); return; }
      U.aviso(limpio(t().gpsFound)); bien({ id: 'gps', name: limpio(t().gpsTitle), lat: a, lng: b, emoji: '📍' });
    }, function (e) { U.aviso(limpio(e && e.code === 1 ? t().gpsDenied : t().gpsError)); mal(); }, { timeout: 20000, enableHighAccuracy: false, maximumAge: 300000 });
  }
  function desdeAqui() { ubicarme(function (yo) { ponerPunto('origin', yo); checkRouteReady(); pintarAB(); }); }
  /* como llegar a un sitio: B, y A la ubicacion, si se puede */
  function hastaAqui(p) {
    var b = p.name && p.id && U.lugar(p.id) ? punto(p) : p; trayecto(null, b);
    ubicarme(function (yo) { if (!routeDest || routeDest.lat !== b.lat || routeDest.lng !== b.lng) return; ponerPunto('origin', yo); checkRouteReady(); pintarAB(); calculateRoute(); });
  }
  function girar() {
    var a = routeOrigin, b = routeDest, habia = E.ab.hecho; if (!a && !b) return;
    if (b) ponerPunto('origin', b); else clearStop('origin'); if (a) ponerPunto('dest', a); else clearStop('dest');
    checkRouteReady(); pintarAB(); if (a && b && habia) calculateRoute();
  }
  /* el aeropuerto, en la parada que tiene a la puerta: el punto de AEROPUERTO_STOPS cae en medio de la pista, a 11 minutos a pie */
  function aero(w) {
    var a = AEROPUERTO_STOPS[w], s = a; busTodasLasParadas().some(function (q) { if (q.stop.stopId !== a.ids[0]) return false; s = q.stop; return true; });
    return { id: 'aero-' + w, name: T(w === 'south' ? 'mdAeroSur' : 'mdAeroNorte'), lat: s.lat, lng: s.lng, emoji: '✈️' };
  }
  function sitio(k) { return k === 'south' || k === 'north' ? aero(k) : punto(U.lugar(k)); }
  var FRECUENTES = [['south', 'nucleo-costa-adeje'], ['north', 'ciudad-puerto-cruz'], ['nucleo-los-cristianos', 'ciudad-santa-cruz'], ['ciudad-santa-cruz', 'ciudad-laguna'], ['ciudad-puerto-cruz', 'teide-teleforico']];

  /* un punto cualquiera del mapa tambien vale: antes solo los que tenian marcador. Lo llama el toque en el mapa de index.html */
  function nombreDe(q) {
    var m = null, d = Infinity, f = { gasolinera: 1, webcam: 1, parking: 1 };
    places.forEach(function (p) { if (f[p.category]) return; var x = haversineKm(q.lat, q.lng, p.lat, p.lng) + (p.category === 'ciudad' || p.category === 'municipio' ? 0 : 0.15); if (x < d) { d = x; m = p; } });
    return m ? T('mdCercaDe', { p: corto(m) }) : T('mdPuntoMapa');
  }
  function tocarMapa(e) {
    if (!activo() || !pickingMode || !e || !e.latlng) return false; var q = e.latlng, cual = pickingMode;
    if (!isInTenerife(q.lat, q.lng)) return false;
    if (E.centro) { ponerCentro({ lat: q.lat, lng: q.lng, n: nombreDe(q), p: true }); return true; }
    ponerPunto(cual, { id: 'mapa', name: nombreDe(q), lat: q.lat, lng: q.lng, emoji: '📌' }); cancelPicking(); checkRouteReady(); pintarAB();
    return true;
  }

  PINTA.ab = function (c) {
    c.appendChild(intro({ t: T('modoAB'), x: T('mdABTxt'), foto: 'teresitas' }));
    pintarAB();
  };
  /* lo que se añade al formulario de siempre: girar, «mi ubicacion» y «en el mapa», y cuando se sale */
  function pintarAB() {
    var g = $('mo-ab-gira'); if (!g) return; g.parentNode.classList.toggle('con-a', !!routeOrigin); g.parentNode.classList.toggle('con-b', !!routeDest);
    g.setAttribute('aria-label', T('mdGirar')); g.disabled = !routeOrigin && !routeDest;
    viajeVale();
    [['origin', 'mo-ab-a'], ['dest', 'mo-ab-b']].forEach(function (z) {
      var c = $(z[1]); c.textContent = '';
      if (z[0] === 'origin') c.appendChild(bt({ cls: 'mo-chp', toque: desdeAqui }, [ic('locate-fixed'), h('span', { txt: T('modoUbicacion') })]));
      c.appendChild(bt({ cls: 'mo-chp', toque: function () { activatePick(z[0]); } }, [ic('map'), h('span', { txt: T('mdEnElMapa') })]));
    });
    var q = $('mo-ab-cu'); q.textContent = ''; q.appendChild(filaCuando(ponerCuando));
    pintarRes();
  }
  /* cuando se sale: el mismo dia y la misma hora para el trayecto y para los aeropuertos */
  function filaCuando(luego) {
    return bt({ cls: 'mo-cu' + (viaje ? ' si' : ''), 'data-op': 'cuando', 'data-k': 'cuando', toque: function () { elegirCuando(luego); } }, [ic('calendar-clock'), h('span', { cls: 't' }, [viaje ? diaTxt(viaje.iso) + ' · ' + busHora(viaje.min) : T('mdAhora'), h('small', { txt: T('mdCuandoTxt') })]), ic('chevron-right', 'mo-fl')]);
  }

  /* ── CUÁNDO ── hoy y los seis dias que vienen. De los que TITSA ya ha dado el horario entero, con sus horas; de los demas, con
     las frecuencias, y se dice */
  /* lo que se sabe del horario de un dia. Si el fichero no ha llegado, no se dice que TITSA no lo ha dado: no se sabe */
  function avisoHorario(iso, si) { if (TITSA_HORARIOS) return T(conHorarioDe(iso) ? si : 'mdSinHorario'); var x = T('mdOrientativo'); return x.charAt(0).toUpperCase() + x.slice(1); }
  function elegirCuando(luego) {
    var hoy = fechaCanaria().iso, ahora = horaCanaria(), e = { iso: viaje ? viaje.iso : hoy, min: viaje ? viaje.min : ahora }, dias = h('div', { cls: 'mo-dias', role: 'group', 'aria-label': T('mdDia') }), avisoH = h('p', { cls: 'mo-ayu', 'aria-live': 'polite' });
    var hora = h('input', { type: 'time', cls: 'mo-inp mo-hora', value: busHora(e.min), 'aria-label': T('mdHora') });
    var mes = h('p', { cls: 'mo-mes', 'aria-hidden': 'true' }), fmt = function (iso, o) { o.timeZone = 'UTC'; return new Intl.DateTimeFormat(loc(), o).format(new Date(iso + 'T12:00:00Z')); };
    function pinta() {
      var foco = D.activeElement && dias.contains(D.activeElement);
      dias.textContent = ''; for (var i = 0; i < 7; i++) (function (iso) {
        dias.appendChild(bt({ cls: 'mo-dia2' + (conHorarioDe(iso) ? ' conh' : ''), 'data-iso': iso, 'aria-pressed': String(iso === e.iso), 'aria-label': fmt(iso, { weekday: 'long', day: 'numeric', month: 'long' }), toque: function () { e.iso = iso; pinta(); } }, [h('small', { txt: fmt(iso, { weekday: 'short' }).replace('.', '') }), h('b', { txt: String(+iso.slice(8)) })]));
      })(masDias(hoy, i));
      mes.textContent = fmt(e.iso, { month: 'long', year: 'numeric' }); avisoH.textContent = pide ? '' : avisoHorario(e.iso, 'mdConHorario');
      if (foco) dias.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
    }
    var pide = !TITSA_HORARIOS; if (pide) horariosCargar().then(function () { pide = false; if (dias.isConnected) pinta(); });
    pinta(); hora.addEventListener('input', function () { var m = busMinutos(hora.value); if (m !== null) e.min = m; });
    hoja(T('mdCuando'), [mes, dias, h('label', { cls: 'mo-lab' }, [h('span', { txt: T('mdHora') }), hora]), avisoH], [
      bt({ cls: 'mo-no', 'data-op': 'ahora', txt: T('mdAhora'), toque: function () { luego(null); } }),
      bt({ cls: 'mo-si', 'data-op': 'poner', txt: T('mdPoner'), toque: function () { luego(e.iso === hoy && e.min <= horaCanaria() + 1 ? null : { iso: e.iso, min: e.min }); } })]);
  }
  function ponerCuando(v) {
    cerrarHoja(); viaje = v; E.vuelta = null; pintarAB();
    if (E.ab.hecho && routeOrigin && routeDest) { E.ab.bus = null; pintarRes(); calculateBusPlan(); }
  }

  /* ── EL CÁLCULO ── el coche y la guagua, los de siempre. Aqui se escucha lo que dicen y se pinta mejor */
  function planDe(o, d) {
    var hoy = horariosHoy(), a = paradasConHorario(o.lat, o.lng, paradasPorLinea(o.lat, o.lng), hoy), b = paradasConHorario(d.lat, d.lng, paradasPorLinea(d.lat, d.lng), hoy);
    if (!a.length || !b.length) return { sin: a.length ? 'busSinParadaDestino' : 'busSinParadaOrigen' };
    /* en un aeropuerto se sube y se baja en su parada, la de la puerta: con maletas no se anda 20 minutos hasta la del cruce de
       la autopista. Si de ella no sale ninguna que sirva, valen tambien las demas */
    var ia = deAero(o), ib = deAero(d), f = function (l, ids) { return ids ? l.filter(function (e) { return ids.indexOf(e.stop.stopId) >= 0; }) : l; };
    if (ia || ib) { var a2 = f(a, ia), b2 = f(b, ib), p = a2.length && b2.length ? busConDos(findBestBusPlan(a2, b2), a2, b2) : null; if (mejorDe(p)) return p; }
    return busConDos(findBestBusPlan(a, b), a, b);
  }
  function deAero(q) { var m = q && /^aero-(south|north)$/.exec(q.id || ''); return m ? AEROPUERTO_STOPS[m[1]].ids : null; }
  /* la misma eleccion que la tarjeta de siempre: el transbordo, solo si ahorra mas de cinco minutos; dos, si no hay otra cosa o
     ahorran mas de media hora (busConDos) */
  function lineasDe(b) { return !b ? [] : [b.line || b.line1, b.line2, b.line3].filter(Boolean); }
  function mejorDe(p) { return !p ? null : p.dos ? p.dos : p.transfer && (!p.direct || p.transfer.totalMin < p.direct.totalMin - 5) ? p.transfer : p.direct; }
  /* un viaje para otro dia u otra hora: el mismo calculo con otro reloj */
  function guaguaEn(v) {
    var o = routeOrigin, d = routeDest; if (!o || !d) return Promise.resolve();
    var pide = horariosCargar();
    return Promise.race([pide, new Promise(function (r) { setTimeout(r, 2500); })]).then(function () {
      if (routeOrigin !== o || routeDest !== d || viaje !== v) return;
      /* si el horario llega mas tarde, otra vez con el */
      if (!TITSA_HORARIOS) pide.then(function (x) { if (x && routeOrigin === o && routeDest === d && viaje === v && !E.ab.calc) calculateBusPlan(); });
      var x; try { x = reloj(v, function () { return planDe(o, d); }); } catch (e) { busUltimo = showBusError; showBusError(); return; }
      busUltimo = function () { reloj(v, function () { if (x.sin) showBusUnavailable(tx(x.sin, { km: num(BUS_PLAN.MAX_WALK_KM, 1) })); else renderBusPlan(x); }); };
      busUltimo();
    });
  }
  function envolver(n, f) { var base = window[n]; if (typeof base !== 'function') return; window[n] = function () { return activo() ? f.call(this, base, arguments) : base.apply(this, arguments); }; }
  var pedidoRes = false;
  /* despues: estas funciones se llaman tambien con el reloj de otro dia puesto, y lo de aqui se pinta con el de verdad */
  function pedirRes() { if (!pedidoRes) { pedidoRes = true; Promise.resolve().then(function () { pedidoRes = false; pintarRes(); }); } }
  function escucharAB() {
    envolver('calculateRoute', function (base, a) {
      var r = E.ab = { calc: true }; E.vuelta = null; pintarRes();
      var p = Promise.resolve(base.apply(this, a)).then(function () {
        if (E.ab !== r) return; r.calc = false; r.hecho = !!(routeOrigin && routeDest && _routeCalculadoPara); pintarRes();
      });
      /* la guagua se calcula en el telefono: no espera a que conteste la carretera (con poca cobertura, hasta 8 segundos) */
      if (!r.bus1 && routeOrigin && routeDest && _routeCalculadoPara) window.calculateBusPlan();
      return p;
    });
    envolver('drawFallbackRoute', function (base, a) { base.apply(this, a); E.ab.recta = true; });
    /* Las marcas de A y B se ponen justo antes de encuadrar el mapa, por detras: no es que alguien quiera ir a verlo («Ver en
       el mapa» si lo es), y se calla. Mirarlo al acabar no bastaba: con poca cobertura la carretera contesta hasta 8 segundos
       despues, y quien ya habia vuelto a Inicio acababa en el mapa sin pedirlo.
       Y puede contestar con la guagua ya en el mapa: el coche sigue apartado, y el mapa, quieto donde lo estan mirando */
    envolver('marcadoresRuta', function (base, a) {
      var mira = CAPA && S.vista === 'mapa' && !abierto(), f = map.fitBounds; base.apply(this, a); S.callado = true; if (mira) map.fitBounds = function () { return map; };
      Promise.resolve().then(function () { S.callado = false; if (mira) map.fitBounds = f; });
      if (CAPA) setTimeout(function () { if (CAPA) { apartarCoche(true); updateRouteEditFloat(); } }, 0); });
    envolver('calculateBusPlan', function (base, a) {
      var r = E.ab; if (r.calc && r.bus1) return r.bus1;
      var p = Promise.resolve((viaje || deAero(routeOrigin) || deAero(routeDest)) && !(typeof TITSA_SIN_DATOS !== 'undefined' && TITSA_SIN_DATOS) ? guaguaEn(viaje) : base.apply(this, a)); if (r.calc) r.bus1 = p; return p;
    });
    envolver('renderBusPlan', function (base, a) { E.ab.bus = { plan: a[0] }; base.apply(this, a); E.ab.nota = ($('route-bus-warn') || {}).textContent || ''; pedirRes(); });
    envolver('showBusUnavailable', function (base, a) { base.apply(this, a); E.ab.bus = { msg: $('route-bus-detail').textContent, plan: E.ab.bus && E.ab.bus.plan }; pedirRes(); });
    envolver('showBusError', function (base, a) { base.apply(this, a); E.ab.bus = { msg: $('route-bus-detail').textContent, error: true }; pedirRes(); });
    envolver('clearRouteLine', function (base, a) { quitarViaje(); base.apply(this, a); H.classList.remove('mo-ruta'); try { updateRouteEditFloat(); } catch (e) {} if (!E.ab.calc) { E.ab = {}; E.vuelta = null; pintarRes(); } });
    /* con los dos puntos puestos, se calcula solo */
    var solo = null;
    envolver('checkRouteReady', function (base, a) {
      base.apply(this, a); if (!abierto() || activeRouteTab !== 'ab') return; pintarAB(); clearTimeout(solo);
      if (routeOrigin && routeDest) solo = setTimeout(function () { if (activo() && abierto() && activeRouteTab === 'ab' && routeOrigin && routeDest && !E.ab.calc && !E.ab.hecho) calculateRoute(); }, 80);
    });
  }

  function aPie() {
    if (!routeOrigin || !routeDest) return null; var k = haversineKm(routeOrigin.lat, routeOrigin.lng, routeDest.lat, routeDest.lng) * BUS_PLAN.WALK_DETOUR;
    return { km: k, min: k / BUS_PLAN.WALK_SPEED_KMH * 60, lejos: k > 8 };
  }
  function pintarRes() {
    var c = $('mo-ab-res'), caja0 = $('tab-content-ab'); if (!c) return; var r = E.ab, si = !!(r.calc || r.hecho);
    caja0.classList.toggle('mo-con-res', si); $('mo-h-dia').classList.toggle('mo-con-res', si); c.textContent = '';
    if (!si) { if (!routeOrigin && !routeDest) frecuentes(c); return; }
    var b = r.bus && mejorDe(r.bus.plan), a = aPie(), kmC = typeof cocheUltimoKm === 'number' ? cocheUltimoKm : null, minC = parseInt(($('route-car-time').textContent || '').replace(/\D/g, ''), 10), coche = cocheCorte && !cocheCorte.hasta ? 'corte' : kmC && minC ? { km: kmC, min: minC } : null;
    /* la que se ve: la que se toco; si no, la guagua si la hay, y si no, el coche */
    var v = E.res; if (!E.resTocada) v = r.bus && !b && coche && coche !== 'corte' ? 'coche' : 'guagua';
    c.appendChild(h('div', { cls: 'mo-seg', role: 'group', 'aria-label': T('mdFormas') }, [['guagua', b ? '~' + dura(b.totalMin) : r.bus ? '—' : '…'], ['coche', coche === 'corte' ? '—' : coche ? '~' + dura(coche.min) : '…'], ['pie', a && !a.lejos ? '~' + dura(a.min) : '—']].map(function (z) {
      return bt({ 'aria-pressed': String(v === z[0]), 'data-op': 'res-' + z[0], 'data-k': 'res-' + z[0], toque: function () { E.res = z[0]; E.resTocada = true; pintarRes(); var n = $('mo-ab-res').querySelector('[data-k="res-' + z[0] + '"]'); if (n) n.focus({ preventScroll: true }); } }, [ic(ICO_MEDIO[z[0]]), h('span', { txt: z[1] }), h('small', { txt: T({ guagua: 'mdGuagua', coche: 'mdCoche', pie: 'mdPie' }[z[0]]) })]);
    })));
    ({ guagua: resGuagua, coche: resCoche, pie: resPie })[v](c, { b: b, r: r, coche: coche, a: a });
    c.appendChild(h('div', { cls: 'mo-chs' }, [v === 'guagua' && b && !E.vuelta ? bt({ cls: 'mo-chp', 'data-op': 'vuelta', toque: vuelta }, [ic('moon'), h('span', { txt: T('mdUltimaVuelta') })]) : null, bt({ cls: 'mo-chp', 'data-op': 'limpiar', toque: function () { clearRoute(); viaje = null; E.resTocada = false; pintarAB(); } }, [ic('rotate-ccw'), h('span', { txt: T('mdEmpezar') })]), v === 'coche' && coche && coche !== 'corte' && !(U.lugar(routeDest.id) && comoLlegar(U.lugar(routeDest.id)).no) ? bt({ cls: 'mo-chp', 'data-op': 'gpx', toque: function () { var g = $('gpx-route-btn'); if (g) g.click(); } }, [ic('download'), h('span', { txt: 'GPX', 'data-sin-traducir': 'formato de fichero' })]) : null]));
    if (r.hecho || (v === 'guagua' && b)) c.appendChild(pie({ t: T('modoVerEnMapa'), i: 'map', f: function () { verEnMapa(v === 'guagua' ? b : null); } }));
    encajar(panel());
  }
  /* el trayecto en el mapa: entero y solo, sin los lugares (html.mo-ruta), hasta que se toque un filtro o la busqueda.
     «Editar ruta», el boton de siempre, devuelve aqui */
  function verEnMapa(bus) {
    var a = routeOrigin, b = routeDest, ed = $('route-edit-float'); if (!a || !b) return;
    quitarViaje(); if (bus) try { dibujarViaje(bus, a, b); } catch (e) { quitarViaje(); lineasDe(bus).forEach(function (l) { if (!busActiveLines.has(l.id)) toggleBusLine(l.id); }); }
    closeRoutePanel(); U.ir('mapa'); try { updateRouteEditFloat(); if (CAPA && ed) ed.classList.add('visible'); map.closePopup(); } catch (e) {}
    setTimeout(function () {
      try { map.invalidateSize({ pan: false }); var g = window.L.latLngBounds([[a.lat, a.lng], [b.lat, b.lng]]); if (CAPA) g.extend(CAPA.cota); else if (routeLine && routeLine.getBounds) g.extend(routeLine.getBounds()); map.fitBounds(g, { paddingTopLeft: [34, 176], paddingBottomRight: [76, 40] }); } catch (e) {}
      H.classList.add('mo-ruta'); if (CAPA) acomodar(); map.eachLayer(function (x) { if (x._routeLayer && x !== carMarker && x.setZIndexOffset) x.setZIndexOffset(1500); });   // A y B, por delante
    }, 60);
  }
  /* EL VIAJE EN GUAGUA, EN EL MAPA: solo lo que se hace. Lo andado, a puntos; cada guagua, con su color, de donde se sube a donde
     se baja y por las calles por las que va (via y, a la vuelta, viaVuelta de datos/titsa.js); y donde se sube a cada una, su
     numero. Antes salian las lineas enteras, con todas sus paradas, y no se veia donde cambiar. El coche se aparta mientras tanto */
  var CAPA = null, VUELTAS = {};
  function quitarViaje() { if (!CAPA) return; try { map.off('zoomend moveend', acomodar); map.removeLayer(CAPA); } catch (e) {} CAPA = null; apartarCoche(false); }
  /* que ningun rotulo pise a otro ni se salga: cada uno, debajo de su parada; si no cabe, a un lado, al otro o encima. Primero
     los de los cambios, que llevan el nombre */
  function acomodar() {
    var l = Array.prototype.slice.call(D.querySelectorAll('.mo-vj')).reverse(), hay = [], LADOS = ['lado', 'ladod', 'sube'];
    l.forEach(function (e) {
      var pon = function (c) { LADOS.forEach(function (x) { e.classList.toggle(x, x === c); }); return e.firstElementChild.getBoundingClientRect(); };
      var cabe = function (r) { return r.left > 3 && r.right < innerWidth - 3 && !hay.some(function (q) { return r.left < q.right + 3 && q.left < r.right + 3 && r.top < q.bottom + 3 && q.top < r.bottom + 3; }); };
      if (!['', 'ladod', 'lado', 'sube'].some(function (c) { return cabe(pon(c)); })) pon(''); hay.push(e.firstElementChild.getBoundingClientRect());
    });
  }
  function apartarCoche(si) {
    map.eachLayer(function (x) {
      if (!x._routeLayer) return;
      if (x instanceof window.L.Polyline) { if (x.moOp === undefined) x.moOp = x.options.opacity; x.setStyle({ opacity: si ? 0 : x.moOp }); } else if (x === carMarker) x.setOpacity(si ? 0 : 1);
    });
  }
  function medir(v) { var c = [0]; for (var i = 1; i < v.length; i++) c.push(c[i - 1] + haversineKm(v[i - 1][0], v[i - 1][1], v[i][0], v[i][1])); return c; }
  /* los puntos de un trazado mas cercanos a otro: en que tramo caen (k), a cuantos km del principio (s) y a cuantos del punto (d) */
  function enTrazado(v, c, q) {
    var kx = Math.cos(q[0] * Math.PI / 180) * 111.32, ky = 110.57, o = [];
    for (var i = 0; i < v.length - 1; i++) {
      var ax = (v[i][1] - q[1]) * kx, ay = (v[i][0] - q[0]) * ky, dx = (v[i + 1][1] - v[i][1]) * kx, dy = (v[i + 1][0] - v[i][0]) * ky, z = dx * dx + dy * dy, t = z ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / z)) : 0;
      o.push({ k: i, p: [v[i][0] + t * (v[i + 1][0] - v[i][0]), v[i][1] + t * (v[i + 1][1] - v[i][1])], s: c[i] + t * (c[i + 1] - c[i]), d: Math.sqrt(Math.pow(ax + t * dx, 2) + Math.pow(ay + t * dy, 2)) });
    }
    o = o.filter(function (x, n) { return (!n || x.d <= o[n - 1].d) && (n === o.length - 1 || x.d <= o[n + 1].d); }).sort(function (a, b) { return a.d - b.d; });
    return o.filter(function (x) { return x.d <= o[0].d + 0.06; }).slice(0, 12);
  }
  function entreMedias(v, a, b) { return v.slice(a.k + 1, b.k + 1).concat([b.p]); }   // desde a, sin el, hasta b
  /* Hay lineas que pasan dos veces por el mismo sitio: unos puntos en su orden se siguen por el trazado sin volver atras, y de cada uno se
     coge el paso que menos se aparta de lo que hay (km) desde el anterior. Da, de cada punto, su sitio en el trazado */
  function seguir(v, c, ps, km) {
    var antes = null;
    ps.forEach(function (p, n) {
      antes = enTrazado(v, c, p).map(function (x) {
        var r = { x: x, de: null, coste: 4 * x.d }, m = null; if (!antes) return r;
        antes.forEach(function (y) { var ds = x.s - y.x.s, q = y.coste + (ds < 0 ? 5 - 3 * ds : ds < km[n] ? 3 * (km[n] - ds) : ds - km[n]); if (m === null || q < m) { m = q; r.de = y; } }); r.coste += m; return r;
      });
    });
    var u = antes.sort(function (a, b) { return a.coste - b.coste; })[0], o = []; while (u) { o.unshift(u.x); u = u.de; } return o;
  }
  /* el trazado de la vuelta: el de la ida al reves y, donde va por otras calles, por ellas */
  function deVuelta(l) {
    if (VUELTAS[l.id]) return VUELTAS[l.id];
    var v = l.via.slice().reverse(), c = medir(v), ts = (l.viaVuelta || []).filter(function (t) { return t && t.length > 1; }), ps = [], km = [], o = [v[0]], de = { k: 0, p: v[0], s: 0 };
    ts.forEach(function (t, n) { ps.push(t[0], t[t.length - 1]); km.push(n ? haversineKm(ts[n - 1][ts[n - 1].length - 1][0], ts[n - 1][ts[n - 1].length - 1][1], t[0][0], t[0][1]) : 0, medir(t).pop()); });
    var q = ps.length ? seguir(v, c, ps, km) : [];
    ts.forEach(function (t, n) { var a = q[2 * n], b = q[2 * n + 1]; if (a.s < de.s || b.s < a.s) return; o = o.concat(entreMedias(v, de, a), t); de = b; });
    return VUELTAS[l.id] = o.concat(entreMedias(v, de, { k: v.length - 2, p: v[v.length - 1] }));
  }
  /* de una parada a otra de la linea, por su trazado; el trozo que no cuadra con sus paradas, de parada en parada */
  function trozo(l, s, i, j, v0) {
    /* las paradas por las que pasa: las de un viaje de verdad (v0) si la linea tiene horario, y si no, busNoPasa */
    var pasa = function (k) { if (!v0) return !busNoPasa(l, k, s); var u = (k - v0.i0) * v0.s; return u >= 0 && u < v0.t.length && v0.t[u] !== null; };
    var ps = []; for (var k = i; s > 0 ? k <= j : k >= j; k += s) if (k === i || k === j || pasa(k)) ps.push([l.paradas[k].lat, l.paradas[k].lng]);
    if (!Array.isArray(l.via) || l.via.length < 2 || ps.length < 2) return ps;
    var v = s > 0 ? l.via : deVuelta(l), pr = medir(ps), km = pr.map(function (x, n) { return n ? x - pr[n - 1] : 0; }), q = seguir(v, medir(v), ps, km), o = [q[0].d < 0.25 ? q[0].p : ps[0]];
    for (k = 1; k < ps.length; k++) { var a = q[k - 1], b = q[k], va = a.d < 0.25 && b.d < 0.25 && b.s >= a.s && b.s - a.s < 3 * km[k] + 1.2; o = o.concat(va ? entreMedias(v, a, b) : [ps[k]]); }
    return o;
  }
  function camino(l, a, b) {
    var de = function (p) { var o = []; l.paradas.forEach(function (q, i) { if (q.lat.toFixed(4) === p.lat.toFixed(4) && q.lng.toFixed(4) === p.lng.toFixed(4)) o.push(i); }); return o; }, circ = busEsCircular(l), ib = de(b), m = null;
    de(a).forEach(function (i) { var t = busTramoHasta(l, i, ib, circ); if (t && t.idx !== i && (!m || t.min < m.min)) m = { i: i, j: t.idx, min: t.min }; });
    if (!m) return [[a.lat, a.lng], [b.lat, b.lng]];
    var hoy = horariosHoy(), tr = hoy && busTramoHorario(l, m.i, m.j, circ, hoy), v = tr && tr.cubre ? tr.desdeA[0] : null;
    return circ && m.j < m.i ? trozo(l, 1, m.i, l.paradas.length - 1, v).concat(trozo(l, 1, 0, m.j, v && tr.aB[0])) : trozo(l, m.j > m.i ? 1 : -1, m.i, m.j, v);
  }
  function tramosDe(b) {
    return b.type === 'dos' ? [[b.line1, b.boardStop, b.transferStop], [b.line2, b.boardStop2, b.transferStop2], [b.line3, b.boardStop3, b.alightStop]]
      : b.type === 'transfer' ? [[b.line1, b.boardStop, b.transferStop], [b.line2, b.transferStop, b.alightStop]] : [[b.line, b.boardStop, b.alightStop]];
  }
  function dibujarViaje(b, o, d) {
    var L = window.L, g = CAPA = L.layerGroup(), ts = tramosDe(b), raya = function (c, x) { x.interactive = false; x.lineCap = x.lineJoin = 'round'; g.addLayer(L.polyline(c, x)); };
    var andando = function (p, q) { if (haversineKm(p.lat, p.lng, q.lat, q.lng) < 0.04) return; var c = [[p.lat, p.lng], [q.lat, q.lng]]; raya(c, { color: '#fff', weight: 8, opacity: 0.85 }); raya(c, { color: '#24324a', weight: 4, dashArray: '1 8' }); };
    var punto1 = function (p) { g.addLayer(L.circleMarker([p.lat, p.lng], { radius: 6, color: '#24324a', weight: 3, fillColor: '#fff', fillOpacity: 1, interactive: false })); };
    g.cota = L.latLngBounds([[o.lat, o.lng], [d.lat, d.lng]]);
    var cs = ts.map(function (t) { var c = camino(t[0], t[1], t[2]); g.cota.extend(c); return c; });
    andando(o, ts[0][1]); ts.forEach(function (t, n) { if (n) andando(ts[n - 1][2], t[1]); }); andando(ts[ts.length - 1][2], d);
    cs.forEach(function (c) { raya(c, { color: '#fff', weight: 11, opacity: 0.95 }); });
    cs.forEach(function (c, n) { raya(c, { color: color(ts[n][0]).replace(/^background:rgb\((\d+) (\d+) (\d+)\).*$/, 'rgb($1,$2,$3)'), weight: 6 }); });
    var medio = g.cota.getCenter().lng;
    ts.forEach(function (t, n) { punto1(t[1]); punto1(t[2]);
      /* donde se sube, su numero; y donde se cambia, tambien el nombre de la parada, hacia el lado que tiene sitio. Al tocarlo, su pagina */
      var m = L.marker([t[1].lat, t[1].lng], { icon: L.divIcon({ className: 'mo-vj' + (n ? t[1].lng < medio ? ' der' : ' izq' : ''), iconSize: null, html: '<span><b class="mo-lin" style="' + color(t[0]) + '" data-sin-traducir="numero de linea">' + escapeHtml(String(t[0].numero)) + '</b>' + (n ? '<i>' + escapeHtml(t[1].nombre) + '</i>' : '') + '</span>' }), zIndexOffset: 900, alt: T('mdSubaEn').replace('{p}', t[1].nombre) + ' · ' + t[0].numero });
      m.on('click', function () { verParada(t[1]); }); g.addLayer(m); });
    g.addTo(map); apartarCoche(true); map.on('zoomend moveend', acomodar);
  }
  function espera0(c) { c.appendChild(h('div', { cls: 'mo-esp', role: 'status', 'aria-label': tx('routeCalculating') }, [h('i'), h('i'), h('i')])); }
  function resGuagua(c, o) {
    var x = o.r.bus, b = o.b;
    if (!x) { espera0(c); return; }
    if (!b) {
      c.appendChild(tarjeta('mal', [h('div', { cls: 'cab' }, [ic('circle-alert'), h('h2', { txt: x.error ? tx('busErrorCalculo') : tx('busNoDisponible') })]), x.error ? null : h('p', { txt: x.msg })]));
      c.appendChild(ops([{ id: 'cuando', i: 'calendar-clock', t: T('mdCuandoTxt'), s: viaje ? diaTxt(viaje.iso) + ' · ' + busHora(viaje.min) : T('mdAhora'), f: elegirCuando }, { id: 'girar', i: 'arrow-up-down', t: T('mdGirar'), s: routeDest.name + ' → ' + routeOrigin.name, f: girar }, { id: 'lineas', i: 'bus', t: T('mdVerLineas'), s: T('mdVerLineasTxt'), f: function () { verTra('guaguas'); } }]));
      return;
    }
    var de = viaje ? viaje.min : horaCanaria(), cambios = lineasDe(b).length - 1, sal = b.salida1 || b.salida, llega = de + b.totalMin, cuando = sal ? T('mdSaleLlega', { h: busHora(sal.sale), b: busHora(llega) }) : T(viaje ? 'mdLlegaV' : 'mdLlega', { h: busHora(de), b: busHora(llega) });
    /* entre dos paradas del mismo cambio, lo que se anda */
    var entre = function (min, k, p) { return k > 0.06 ? andar(min, k, p) : null; };
    c.appendChild(tarjeta('res', [h('div', { cls: 'gordo' }, [h('strong', { txt: '~' + dura(b.totalMin) }), h('span', { txt: guion([cuando, cambios ? T('mdTransbordos', { n: cambios }).replace(/ /g, '\u00a0') : '']) })]),
      viaje ? h('p', { cls: 'dia', txt: diaTxt(viaje.iso, true) + (conHorarioDe(viaje.iso) ? '' : ' · ' + T('mdOrientativo')) }) : null,
      h('ol', { cls: 'mo-pas2' }, [b.walkAKm > 0.06 ? andar(b.walkAMin, b.walkAKm, b.boardStop) : null].concat(cambios === 2
        ? [subir(b.line1, b.boardStop, b.transferStop, b.waitMin1, b.busMin1, b.salida1),
          entre(b.walkCambioMin1, b.walkCambioKm1, b.boardStop2), subir(b.line2, b.boardStop2, b.transferStop2, b.waitMin2, b.busMin2, b.salida2, b.walkCambioKm1 <= 0.06),
          entre(b.walkCambioMin2, b.walkCambioKm2, b.boardStop3), subir(b.line3, b.boardStop3, b.alightStop, b.waitMin3, b.busMin3, b.salida3, b.walkCambioKm2 <= 0.06)]
        : cambios ? [subir(b.line1, b.boardStop, b.transferStop, b.waitMin1, b.busMin1, b.salida1), subir(b.line2, b.transferStop, b.alightStop, b.waitMin2, b.busMin2, b.salida2, true)]
        : [subir(b.line, b.boardStop, b.alightStop, b.waitMin, b.busMin, b.salida)]).concat([b.walkBKm > 0.06 ? andar(b.walkBMin, b.walkBKm, null) : null]))]));
    if (o.r.nota) c.appendChild(nota(limpio(o.r.nota)));
    if (E.vuelta) c.appendChild(E.vuelta.nodo());
  }
  /* «Suba en {p}», con la parada dentro de la frase como un enlace: en cada idioma va en su sitio */
  function conParada(k, p) { var s = T(k).split('{p}'); return [s[0], bt({ cls: 'mo-lnk2', toque: function () { verParada(p); } }, p.nombre), s[1] || null]; }
  function andar(min, k, p) {
    return h('li', { cls: 'pie' }, [h('span', { cls: 'n', 'aria-hidden': 'true' }, ic('footprints')), h('div', {}, [h('strong', { txt: T('mdCamine', { t: dura(Math.max(1, Math.ceil(min))), d: formatDistance(k * 1000) }) }), h('small', {}, p ? conParada('mdHastaP', p) : T('mdHastaDest', { p: routeDest.name }))])]);
  }
  function subir(l, a, b, espera, min, sal, cambio) {
    return h('li', { cls: 'gua' }, [h('span', { cls: 'n' }, bt({ cls: 'mo-lin', style: color(l), 'aria-label': T('mdLinea', { l: l.numero }), toque: function () { verLinea(l); } }, String(l.numero))), h('div', {}, [
      h('strong', {}, conParada(cambio ? 'mdCambieEn' : 'mdSubaEn', a)),
      h('small', { cls: sal ? 'hora' : '', txt: sal ? T('mdPasaA', { h: busHora(sal.sale) }) : T('mdPasaCada', { f: busFrecuenciaTexto(busFrecuenciaDe(l)), t: dura(Math.max(1, espera)) }) }),
      h('strong', { cls: 'baja' }, conParada('mdBajeEn', b)), h('small', { txt: T('mdDeViaje', { t: dura(Math.max(1, min)) }) })])]);
  }
  function resCoche(c, o) {
    if (o.coche === 'corte') { var d = $('route-car-detail'), a = d.querySelector('a'); c.appendChild(tarjeta('mal', [h('div', { cls: 'cab' }, [ic('route-off'), h('h2', { txt: T('mdSinCarretera') })]), h('p', { txt: tx(cocheCorte.tx) }), a ? h('a', { cls: 'mo-lnk2', href: a.href, target: '_blank', rel: 'noopener noreferrer', txt: a.textContent }) : null])); return; }
    /* hasta donde llega el coche (COCHE_HASTA) y lo cerrado (nota 164): el viaje y el mapa, hasta donde se deja, y desde donde se deja si
       se sale de uno de esos sitios; a lo cerrado, ningun mapa */
    var hasta = cocheCorte && cocheCorte.hasta, q = U.lugar(routeDest.id), no = q ? comoLlegar(q).no : '', regla = hasta ? cocheCorte : reglaCoche(routeDest);
    if (!o.coche && !hasta) { espera0(c); return; }
    var l = no ? [] : mapasDe([cochePunto(routeDest)], 'coche', routeOrigin.id === 'gps' ? null : cochePunto(routeOrigin));
    (regla ? [{ texto: tx(regla.tx), fuente: regla.fuente }] : []).concat(avisosDelDestino(false)).forEach(function (x) { c.appendChild(cuidado(x.texto, x.fuente)); });
    if (o.coche) c.appendChild(tarjeta('res', [h('div', { cls: 'gordo' }, [h('strong', { txt: '~' + dura(o.coche.min) }), h('span', { txt: km(o.coche.km) })]), h('p', { txt: T(o.r.recta ? 'mdCocheRecta' : 'mdCocheTxt') })]));
    if (o.r.recta) c.appendChild(h('div', { cls: 'mo-chs' }, bt({ cls: 'mo-chp', 'data-op': 'reintentar', toque: function () { calculateRoute(); } }, [ic('refresh-cw'), h('span', { txt: tx('sosReintentar') })])));
    /* sin guagua se enseña el coche; y por que no la hay, tambien, que no todo el mundo tiene coche */
    if (o.r.bus && !o.b) c.appendChild(nota(o.r.bus.error ? tx('busErrorCalculo') : tx('busNoDisponible') + ' · ' + o.r.bus.msg, 'bus'));
    if (l.length) c.appendChild(h('div', { cls: 'mo-enls' }, l.map(enlace)));
    c.appendChild(ops([OP_ANTES()]));
  }
  function resPie(c, o) {
    var a = o.a; if (!a) return;
    /* a pie, tampoco a lo cerrado; ni a Punta de Teno o al barranco de Masca, donde el control no deja pasar a quien llega andando */
    var q = U.lugar(routeDest.id), corte = corteDeCarretera(routeDest), no = !!corte || !!q && !!comoLlegar(q).no, r = reglaCoche(routeDest);
    (corte ? [{ texto: tx(corte.tx), fuente: ((corteLugares(corte)[0] || {}).fuente) }] : avisosDelDestino(false).concat(r && r.regulado ? [{ texto: tx(r.txGuagua || r.tx), fuente: r.fuente }] : [])).forEach(function (x) { c.appendChild(cuidado(x.texto, x.fuente)); });
    if (corte) return;
    c.appendChild(tarjeta(a.lejos ? 'mal' : 'res', [h('div', { cls: 'gordo' }, [h('strong', { txt: a.lejos ? '~' + km(a.km) : '~' + dura(a.min) }), a.lejos ? null : h('span', { txt: '~' + km(a.km) })]), h('p', { txt: T(a.lejos ? 'mdPieLejos' : 'mdPieTxt') })]));
    if (!a.lejos && !no && !(r && r.regulado)) c.appendChild(h('div', { cls: 'mo-enls' }, mapasDe([routeDest], 'pie', routeOrigin.id === 'gps' ? null : routeOrigin).map(enlace)));
  }
  function mapasDe(l, m, de) { var r = []; if (ios >= 18.04) r.push({ t: T('mdAbrirEn', { m: 'Apple Maps' }), u: apple(l, m, de) }); r.push({ t: T('mdAbrirEn', { m: 'Google Maps' }), u: google(l, m, de) }); return r; }

  /* ── LA ÚLTIMA VUELTA ── de las 23:45 hacia atras, de cuarto en cuarto de hora, la primera a la que hay guagua de B a A sin
     esperar mas de 45 minutos; y desde ahi, afinando de cinco en cinco. Con las horas de TITSA donde las hay; donde hay frecuencia,
     su ultima salida es la de la cabecera, y en una parada del medio pasa mas tarde: se queda corto, nunca largo */
  function vuelta() {
    var o = routeDest, d = routeOrigin, b = mejorDe(E.ab.bus && E.ab.bus.plan), v = viaje, iso = v ? v.iso : fechaCanaria().iso, desde = Math.min(1439, Math.round((v ? v.min : horaCanaria()) + (b ? b.totalMin : 0)));
    var e = E.vuelta = { nodo: nodo, res: null }, t = 1425; if (!o || !d) return;
    function mira(m) { var p = reloj({ iso: iso, min: m }, function () { return planDe(o, d); }), x = p.sin ? null : mejorDe(p); if (!x) return null; var w = x.line1 ? x.waitMin1 : x.waitMin, s = x.salida1 || x.salida; return w > 45 ? null : { x: x, s: s, h: s ? s.sale : m + x.walkAMin }; }
    function fin(r) { if (E.vuelta !== e) return; e.res = r || 'no'; pintarRes(); }
    function paso() {
      if (E.vuelta !== e) return; var z = Date.now();
      try { while (Date.now() - z < 45) { if (t <= desde) return fin(null); var r = mira(t); if (r) { for (var q = t + 10; q > t && t < 1425; q -= 5) { var r2 = mira(q); if (r2) { r = r2; break; } } r.tarde = t >= 1425; return fin(r); } t -= 15; } } catch (x) { return fin(null); }
      setTimeout(paso, 0);
    }
    function nodo() {
      if (!e.res) return h('div', { cls: 'mo-nota', role: 'status' }, [ic('clock'), h('p', { txt: T('mdVueltaBusca') })]);
      if (e.res === 'no') return nota(T('mdVueltaNo'), 'triangle-alert', 'mal');
      var r = e.res, l = lineasDe(r.x)[0], p = r.x.boardStop.nombre;
      return h('div', { cls: 'mo-nota' }, [ic('rotate-ccw'), h('div', {}, [h('p', {}, [placa(l), ' ' + T(r.tarde ? 'mdVueltaTarde' : r.s ? 'mdVueltaA' : 'mdVueltaHacia', { h: busHora(r.h), p: p })]), h('small', { txt: avisoHorario(iso, 'mdVueltaPie') })])]);
    }
    pintarRes(); setTimeout(paso, 30);
  }

  function frecuentes(c) {
    c.appendChild(h('h2', { cls: 'mo-h2', txt: T('mdFrecuentes') }));
    c.appendChild(ops(FRECUENTES.filter(function (z) { return z.every(function (k) { return k === 'south' || k === 'north' || U.lugar(k); }); }).map(function (z) {
      var a = sitio(z[0]), b = sitio(z[1]);
      return { id: 'fr-' + z[1], i: z[0] === 'south' || z[0] === 'north' ? 'plane' : 'route', t: b.name.split(' · ')[0], s: T('mdDesde', { p: a.name }), f: function () { trayecto(a, b, true); } };
    })));
  }


  /* ══ GUAGUAS Y TRANVÍA ═════════════════════════════════════════════════════════════════════════════════════════════ */
  var PINTAT = {};
  function verTra(v, d) { E.tra.push({ v: v, d: d || {}, y: 0 }); if (!busPanelOpen) toggleBusPanel(); else ponerTra(); }
  function verLinea(l, s) { verTra('linea', { l: l, s: s === -1 ? -1 : 1 }); }
  function verParada(p) {
    var x = null; busTodasLasParadas().some(function (q) { var si = (p.stopId && q.stop.stopId === p.stopId) || (Math.abs(q.stop.lat - p.lat) < 1e-4 && Math.abs(q.stop.lng - p.lng) < 1e-4); if (si) x = q; return si; });
    verTra('parada', x ? { p: x.stop, ls: x.lines } : { p: p, ls: TITSA_LINES.filter(function (l) { return busLaLleva(l, p); }) });
  }
  function volverTra() { if (E.tra.length > 1) { E.tra.pop(); ponerTra(true); } else closeBusPanel(); }
  function ponerTra(atras) {
    if (!activo()) return; var p = $('bus-panel');
    if (!busPanelOpen) { E.tra = []; U.pintarBarra(); U.ordenar(); return; }
    if (!E.tra.length) {
      /* quien abre un enlace a una linea (#bus=…) va a ella */
      var m = /(?:^|[#&])bus=([a-zA-Z0-9-]+)$/.exec(location.hash || ''), l = m && TITSA_LINES.find(function (x) { return x.id === m[1]; });
      E.tra.push({ v: 'guaguas', d: {}, y: 0 }); if (l && !E.enlace) { E.enlace = true; E.tra.push({ v: 'linea', d: { l: l, s: 1 }, y: 0 }); }
    }
    var n = E.tra[E.tra.length - 1], misma = p.moNodo === n, y = misma ? p.scrollTop : n.y;
    if (!misma && p.moNodo && !atras) p.moNodo.y = p.scrollTop;
    var c = $('mo-h-tra'), a = D.activeElement, k = misma && a && c.contains(a) ? a.getAttribute('data-k') : null;
    p.moNodo = n; cabecera($('mo-c-tra'), T('mdTransporte'), volverTra);
    c.textContent = ''; c.className = 'mo-d mo-h v-' + n.v; PINTAT[n.v](c, n.d);
    var hs = c.querySelector('.horas [aria-pressed="true"]'); if (hs) hs.parentNode.scrollLeft = hs.offsetLeft - 84;
    p.scrollTop = y; rodar(p); encajar(p); U.pintarBarra(); U.ordenar(); conHorarios();
    if (k) { var f = c.querySelector('[data-k="' + k + '"]'); if (f) f.focus({ preventScroll: true }); } else if (!misma && E.tra.length > 1) { var t1 = c.querySelector('h1'); if (t1) t1.focus({ preventScroll: true }); }
  }

  /* la primera vez, el horario de TITSA llega despues que la pagina: se vuelve a pintar con el (en la de buscar, solo la lista,
     sin quitar el teclado a quien ya escribe) */
  function conHorarios() {
    if (TITSA_HORARIOS || E.pideH) return; E.pideH = true;
    horariosCargar().then(function (x) {
      E.pideH = false; var n = E.tra[E.tra.length - 1]; if (!x || !n || !activo() || !busPanelOpen) return;
      if (n.v === 'guaguas') { pintarBus(n.d); encajar($('bus-panel')); } else ponerTra();
    });
  }

  /* las paradas de una linea en un sentido, en su orden: las de su recorrido por las que pasa de verdad (busNoPasa) */
  function sentido(l, s) {
    var hv = horariosViajes(l.id), out = [];
    if (hv && !hv.viajes.some(function (v) { return v.s === s; })) return out;
    if (s === -1 && !hv && busEsCircular(l)) return out;
    (l.paradas || []).forEach(function (p, i) { if (!busNoPasa(l, i, s)) out.push(i); });
    return s === 1 ? out : out.reverse();
  }
  function extremo(l, s) { var i = sentido(l, s); return i.length ? l.paradas[i[i.length - 1]].nombre : ''; }
  function kDe(iso) { return socDiasEntre(TITSA_HORARIOS.desde, iso); }
  function salidasDe(l, s, iso) {
    var hv = conHorarioDe(iso) && horariosViajes(l.id); if (!hv) return null; var k = kDe(iso);
    return hv.viajes.filter(function (v) { return v.s === s && horariosVa(v, k); }).map(function (v) { return { v: v, m: v.t.find(function (x) { return x !== null; }) }; }).sort(function (a, b) { return a.m - b.m; });
  }
  function franjas(l, s, iso) { var n = Math.round((Date.parse(iso) - Date.parse(fechaCanaria().iso)) / 864e5), w = busVentanas(l, s, n); return w && w.map(function (p) { return p[0] === p[1] ? busHora(p[0]) : busHora(p[0]) + '–' + busHora(p[1]); }); }

  /* que hay de una linea en una parada: con horario de TITSA, sus proximas horas alli; de frecuencia, cada cuanto y hasta cuando.
     Lo uno no se disfraza de lo otro */
  function enParada(l, p) {
    var out = [], idx = busIndicesDeParada(l, p), hoy = horariosHoy(), hv = hoy && horariosViajes(l.id), no = busHoyNoSaleInfo(l, p);
    if (l.fueraDeServicio) return [{ l: l, no: tx('busFueraServicio'), orden: 9e5 }];
    if (hv) {
      [1, -1].forEach(function (s) {
        var hs = [], fin = {};
        idx.forEach(function (i) {
          if (busNoPara(l, i, s, 'subir')) return;
          (hv.paran[String(s)].get(i) || []).forEach(function (v) {
            var u = v.t.length - 1; while (u > 0 && v.t[u] === null) u--; if (v.i0 + u * v.s === i) return;
            for (var d = -1; d <= 1; d++) { var k = hoy.k0 + d; if (k < 0 || k > hoy.n || !horariosVa(v, k)) continue; var m = horaDelViaje(v, i) + 1440 * d; if (m >= hoy.ahora && m < hoy.ahora + 1440) { hs.push(m); var f = l.paradas[v.i0 + u * v.s].nombre; fin[f] = (fin[f] || 0) + 1; } }
          });
        });
        hs = hs.filter(function (m, i) { return hs.indexOf(m) === i; }).sort(function (a, b) { return a - b; });
        if (hs.length) out.push({ l: l, s: s, hacia: Object.keys(fin).sort(function (a, b) { return fin[b] - fin[a]; })[0], horas: hs, orden: hs[0] - hoy.ahora });
      });
      if (!out.length) out.push({ l: l, no: no ? tx('busHoyNoSale') + (busCuando(no) ? ' · ' + tx('busVuelve', { c: busCuando(no) }) : '') : T('mdYaNoHoy'), orden: 8e5 });
      return out;
    }
    var f = busFrecuenciaTexto(busFrecuenciaDe(l));
    if (no) return [{ l: l, no: tx('busHoyNoSale') + (busCuando(no) ? ' · ' + tx('busVuelve', { c: busCuando(no) }) : ''), orden: 8e5 }];
    [1, -1].forEach(function (s) {
      var is = sentido(l, s), i = idx.find(function (x) { return is.indexOf(x) >= 0 && x !== is[is.length - 1] && !busNoPara(l, x, s, 'subir'); });
      if (i === undefined) return;
      var ahora = horaCanaria(), sirve = busEnServicio(l, s, ahora), w = busVentanas(l, s, 0), r = { l: l, s: s, hacia: extremo(l, s), frec: f, orden: 3e5 };
      if (sirve && w) { var q = w.find(function (p2) { return ahora >= p2[0] && ahora <= p2[1]; }); if (q) r.hasta = q[1]; }
      if (sirve === false) { var sg = w && w.find(function (p2) { return p2[0] > ahora; }); r.no = sg ? T('mdDesdeLas', { h: busHora(sg[0]) }) : T('mdYaNoHoy'); r.orden = sg ? 4e5 + sg[0] : 8e5; }
      else if (sirve === null && !lineaDisponibleAhora(l, s)) { r.no = l.servicio && l.servicio.desde ? T('mdDesdeLas', { h: l.servicio.desde }) : T('mdYaNoHoy'); r.orden = 6e5; }
      out.push(r);
    });
    if (!out.length) out.push({ l: l, frec: f, orden: 5e5 });
    return out;
  }

  function filaLinea(l) {
    var no = busHoyNoSalePanel(l), pr = l.precio ? busPrecioTexto(l, t()) : '';
    return bt({ cls: 'mo-fl-l' + (busActiveLines.has(l.id) ? ' puesta' : ''), 'data-k': 'l' + l.id, toque: function () { verLinea(l); } }, [placa(l), h('span', { cls: 't' }, [h('strong', { txt: limpio(l.nombre) }), h('small', { txt: guion([l.frecuencia && !l.fueraDeServicio ? busFrecuenciaTexto(busFrecuenciaDe(l)) : '', pr]) }), no ? h('span', { cls: 'mo-eti ojo', txt: no }) : null]), ic('chevron-right', 'mo-fl')]);
  }
  function filaParada(o) {
    var ls = o.lines || o.ls || [], no = [o.dist != null ? busHoyNoSaleTexto(ls, o.stop) : '', busReservaTexto(ls)].filter(Boolean).join(' · ');   // y la que pide reserva (nota 164)
    return bt({ cls: 'mo-fl-l', toque: function () { verParada(o.stop); } }, [o.dist != null ? h('span', { cls: 'dist' }, [h('b', { txt: formatDistance(o.dist) }), h('small', { txt: dura(walkMinutes(o.dist)) })]) : h('span', { cls: 'r' }, ic(o.stop.esTerminal ? 'bus' : 'map-pin')),
      h('span', { cls: 't' }, [h('strong', { txt: o.stop.nombre }), o.dist == null && o.stop.municipio ? h('small', { txt: o.stop.municipio }) : null, h('span', { cls: 'lins' }, ls.slice(0, 7).map(placa).concat(ls.length > 7 ? [h('b', { cls: 'mo-lin mas', txt: '+' + (ls.length - 7) })] : [])), no ? h('span', { cls: 'mo-eti ojo', txt: no }) : null]), ic('chevron-right', 'mo-fl')]);
  }
  var TIPOS = [['tranvia', 'busTypeTram', 'tram-front'], ['aeropuerto', 'busTypeAirport', 'plane'], ['norte', 'busTypeNorth', 'mountain'], ['sur', 'busTypeSouth', 'sun'], ['teide', 'busTypeTeide', 'mountain-snow'], ['municipal', 'busTypeLocal', 'building-2'], ['lanzadera', 'busTypeShuttle', 'repeat'], ['nocturna', 'busTypeNight', 'moon']];

  /* buscar: el numero de la linea, el nombre, una parada, o el sitio al que se quiere ir */
  function buscarBus(q0) {
    var q = plano(q0.trim()), ls = [], ps = {}, lugares;
    TITSA_LINES.forEach(function (l) { var n = plano(l.numero), a = n === q ? 0 : n.indexOf(q) === 0 ? 1 : n.replace(/^0+/, '') === q ? 0 : plano(l.nombre).indexOf(q) >= 0 ? 2 : -1; if (a >= 0) ls.push([a, l]); });
    ls.sort(function (a, b) { return a[0] - b[0]; });
    busTodasLasParadas().forEach(function (o) { var n = plano(o.stop.nombre), i = n.indexOf(q), c = o.stop.stopId === q0.trim(); if (i < 0 && !c) return; var k = o.stop.lat.toFixed(4) + ',' + o.stop.lng.toFixed(4); if (!ps[k]) ps[k] = { stop: o.stop, lines: o.lines.slice(), a: c ? -1 : i === 0 ? 0 : 1 }; });
    ps = Object.keys(ps).map(function (k) { return ps[k]; }).sort(function (a, b) { return a.a - b.a || b.lines.length - a.lines.length; });
    /* los sitios a los que se quiere ir: antes los pueblos y las ciudades, y los que empiezan asi */
    lugares = q.length < 3 ? [] : places.filter(function (p) { if (!lugarSugerible(p) || { gasolinera: 1, webcam: 1, parking: 1 }[p.category]) return false; var i = plano(nombreLugar(p)).indexOf(q); return i === 0 || (i > 0 && rango(p, q) < 2); }).sort(porRango(q));
    if (lugares.length && rango(lugares[0], q) < 4) lugares = lugares.filter(function (p) { return rango(p, q) < 4; }); lugares = lugares.slice(0, 3);
    return { ls: ls.map(function (x) { return x[1]; }), ps: ps, lugares: lugares };
  }
  /* lo que se busca va con su pagina: al volver de una linea sigue ahi, y al cerrar el panel se va */
  function pintarBus(d) {
    var c = $('mo-bus'); if (!c) return; c.textContent = ''; var q = (d.q || '').trim();
    if (typeof TITSA_SIN_DATOS !== 'undefined' && TITSA_SIN_DATOS) { c.appendChild(nota(tx('busSinDatos'), 'triangle-alert', 'mal')); return; }
    if (q) {
      var r = buscarBus(q), n = r.ls.length + r.ps.length + r.lugares.length;
      if (!n) { c.appendChild(h('p', { cls: 'mo-vac', txt: LG('busNoResults') })); return; }
      if (r.lugares.length) c.appendChild(ops(r.lugares.map(function (p) { return { id: 'ir-' + p.id, i: 'route', t: T('mdIrHasta', { p: corto(p) }), s: categoria(p), f: function () { hastaAqui(p); } }; })));
      if (r.ls.length) { c.appendChild(h('h2', { cls: 'mo-h2', txt: T('mdLineas') })); c.appendChild(h('div', { cls: 'mo-lst' }, r.ls.slice(0, 12).map(filaLinea))); if (r.ls.length > 12) c.appendChild(h('p', { cls: 'mo-ayu', txt: T('mdHayMas', { n: r.ls.length - 12 }) })); }
      if (r.ps.length) { c.appendChild(h('h2', { cls: 'mo-h2', txt: T('mdParadasT') })); c.appendChild(h('div', { cls: 'mo-lst' }, r.ps.slice(0, 15).map(filaParada))); if (r.ps.length > 15) c.appendChild(h('p', { cls: 'mo-ayu', txt: T('mdHayMas', { n: r.ps.length - 15 }) })); }
      return;
    }
    c.appendChild(ops([
      { id: 'cerca', i: 'locate-fixed', t: T('mdCerca'), s: T('mdCercaTxt'), f: function () { ubicarme(function (yo) { verTra('cerca', { lat: yo.lat, lng: yo.lng }); }, elegirCentro); } },
      { id: 'aeropuertos', i: 'plane', t: T('mdAeros'), s: T('mdAerosTxt'), f: function () { verTra('aeropuertos', { w: 'south', ida: true }); } },
      { id: 'mover', i: 'credit-card', t: T('mdPagar'), s: T('mdPagarTxt'), f: function () { verTra('mover'); } }]));
    var puestas = Array.from(busActiveLines).map(function (id) { return TITSA_LINES.find(function (l) { return l.id === id; }); }).filter(Boolean);
    if (puestas.length) c.appendChild(tarjeta('puestas', [h('div', { cls: 'cab' }, [ic('map'), h('h2', { txt: T('mdEnMapaN') })]), h('div', { cls: 'mo-chs' }, puestas.map(function (l) { return bt({ cls: 'mo-chp', 'aria-label': T('mdQuitar') + ': ' + l.numero, toque: function () { toggleBusLine(l.id); ponerTra(); } }, [placa(l), ic('x')]); }).concat(puestas.length > 1 ? [bt({ cls: 'mo-chp', toque: function () { clearAllBusLines(); ponerTra(); } }, h('span', { txt: LG('busClearAll') }))] : []))]));
    var tipo = E.tipo || 'tranvia';
    c.appendChild(h('h2', { cls: 'mo-h2', txt: T('mdLineas') }));
    c.appendChild(chips(TIPOS.map(function (z) { return { id: z[0], i: z[2], t: LG(z[1]), si: tipo === z[0], f: function () { var x = D.querySelector('#mo-bus .mo-chs.tipos').scrollLeft; E.tipo = z[0]; pintarBus(d); D.querySelector('#mo-bus .mo-chs.tipos').scrollLeft = x; encajar($('bus-panel')); } }; }), 'tipos'));
    c.appendChild(h('div', { cls: 'mo-lst' }, TITSA_LINES.filter(function (l) { return l.tipo === tipo; }).map(filaLinea)));
    c.appendChild(h('p', { cls: 'mo-ayu fuente', 'data-sin-traducir': 'credito de la fuente de datos' }, [h('a', { href: 'https://datos.tenerife.es/es/datos/conjuntos-de-datos/informacion-sobre-el-sistema-de-transporte-de-titsa-en-tenerife', target: '_blank', rel: 'noopener noreferrer', txt: 'TITSA · datos.tenerife.es' }), ' · CC BY']));
  }
  PINTAT.guaguas = function (c, d) {
    c.appendChild(intro({ t: T('mdGuaguasT'), x: T('mdGuaguasTxt'), foto: 'ciudad-laguna' }));
    c.appendChild(caja({ ph: X('phBuscarParada').replace(/\.\.\.$/, '…'), v: d.q || '', f: function (v) { d.q = v; pintarBus(d); encajar($('bus-panel')); } }));
    c.appendChild(h('div', { id: 'mo-bus' })); pintarBus(d);
    c.appendChild(pie({ t: T('mdPlanAB'), i: 'route', f: function () { trayecto(null, null); } }));
  };

  PINTAT.linea = function (c, d) {
    var l = d.l, tram = l.tipo === 'tranvia', otro = sentido(l, -d.s).length > 1; if (sentido(l, d.s).length < 2 && otro) d.s = -d.s;
    var is = sentido(l, d.s), hoy = fechaCanaria().iso; d.iso = d.iso || hoy; if (d.iso < hoy) d.iso = hoy;
    var sal = salidasDe(l, d.s, d.iso), no = busHoyNoSalePanel(l), url = busLineaUrl(l), pr = l.precio ? busPrecioTexto(l, t()) : '';
    c.appendChild(intro({ t: T(tram ? 'mdTranviaN' : 'mdLinea', { l: l.numero }), x: tram ? l.nombre.replace(/^Tranvía L\d — /, '') : limpio(l.nombre), foto: 'ciudad-laguna' }));
    c.appendChild(tarjeta('billete', [
      h('div', { cls: 'cab' }, [placa(l), h('h2', { txt: T('mdHacia', { p: extremo(l, d.s) }) }), otro ? bt({ cls: 'mo-ib', 'data-k': 'sentido', 'aria-label': T('mdSentido'), toque: function () { d.s = -d.s; d.v = null; d.todas = false; ponerTra(); } }, ic('arrow-up-down')) : null]),
      h('ol', { cls: 'ext' }, [h('li', { txt: is.length ? l.paradas[is[0]].nombre : '' }), h('li', { txt: extremo(l, d.s) })]),
      h('dl', {}, [].concat(l.frecuencia && !l.fueraDeServicio ? [h('dt', { txt: LG('busFreqLabel') }), h('dd', { txt: busFrecuenciaTexto(busFrecuenciaDe(l)) })] : [], pr ? [h('dt', { txt: LG('busPriceLabel') }), h('dd', { txt: pr })] : []))]));
    if (no) c.appendChild(nota(no, 'triangle-alert', 'mal'));
    if (l.nota) c.appendChild(nota(limpio(localized(l.nota))));
    /* las horas: por dias, los que TITSA ha dado enteros */
    if (TITSA_HORARIOS && conHorarioDe(hoy) && !l.fueraDeServicio) {
      var dias = []; for (var i = 0; i < 7; i++) { var iso = masDias(hoy, i); if (conHorarioDe(iso)) dias.push(iso); }
      var fr = sal ? null : franjas(l, d.s, d.iso);
      if (sal || fr) {
        c.appendChild(h('h2', { cls: 'mo-h2', txt: T('mdSalidas') }));
        c.appendChild(chips(dias.map(function (iso) { return { id: iso, t: diaTxt(iso), si: iso === d.iso, f: function () { d.iso = iso; d.v = null; ponerTra(); } }; }), 'dias'));
        if (fr) c.appendChild(h('p', { cls: 'mo-frj', txt: fr.length ? T('mdServicio', { h: fr.join(', ') }) + ' · ' + busFrecuenciaTexto(busFrecuenciaDe(l)) : T('mdNoEseDia') }));
        else if (!sal.length) c.appendChild(h('p', { cls: 'mo-frj', txt: T('mdNoEseDia') }));
        else {
          var ahora = d.iso === hoy ? horaCanaria() : -1; if (!d.v || !sal.some(function (x) { return x.v === d.v; })) { var sg = sal.find(function (x) { return x.m >= ahora; }); d.v = (sg || sal[0]).v; }
          c.appendChild(h('div', { cls: 'mo-chs horas', role: 'group', 'aria-label': T('mdSalidas') }, sal.map(function (x) { return bt({ cls: 'mo-chp' + (x.m < ahora ? ' paso' : ''), 'data-k': 'h' + x.m, 'aria-pressed': String(x.v === d.v), toque: function () { d.v = x.v; ponerTra(); } }, busHora(x.m)); })));
        }
      }
    }
    /* sus paradas; con una salida elegida, a que hora pasa por cada una */
    var filas = sal && sal.length && d.v ? d.v.t.map(function (m, j) { return m === null ? null : { p: l.paradas[d.v.i0 + j * d.v.s], m: m }; }).filter(function (x) { return x && x.p; }) : is.map(function (i2) { return { p: l.paradas[i2], m: null }; }), corta = filas.length > 10 && !d.todas;
    c.appendChild(h('h2', { cls: 'mo-h2', txt: T('mdNParadasG', { n: filas.length }) }));
    c.appendChild(h('ol', { cls: 'mo-par' + (filas[0] && filas[0].m !== null ? ' conh' : '') }, (corta ? filas.slice(0, 7).concat([null], filas.slice(-1)) : filas).map(function (x) {
      if (!x) return h('li', { cls: 'hueco' }, bt({ 'data-k': 'todas', toque: function () { d.todas = true; ponerTra(); } }, T('mdVerParadas', { n: filas.length - 8 })));
      return h('li', { cls: x.p.esTerminal ? 'ter' : '' }, bt({ toque: function () { verParada(x.p); } }, [x.m !== null ? h('time', { txt: busHora(x.m) }) : null, h('span', { txt: x.p.nombre })]));
    })));
    if (sal && sal.length) c.appendChild(h('p', { cls: 'mo-ayu', txt: T('mdHorarioPie') }));
    c.appendChild(h('div', { cls: 'mo-enls' }, enlace({ t: T('mdOficial', { w: tram ? 'metrotenerife.com' : 'titsa.com' }), u: tram ? 'https://metrotenerife.com' : url || 'https://www.titsa.com', i: 'clock' })));
    c.appendChild(pie({ t: T('modoVerEnMapa'), i: 'map', otro: { i: 'share-2', t: LG('detShare') || tx('detCompartir'), f: function () { compartirLinea(l); } }, f: function () { lineaEnMapa(l); } }));
  };
  function lineaEnMapa(l) {
    if (!busActiveLines.has(l.id)) toggleBusLine(l.id); U.cerrarPaneles(); U.ir('mapa');
    setTimeout(function () { try { map.fitBounds(window.L.latLngBounds(l.paradas.map(function (p) { return [p.lat, p.lng]; })), { padding: [36, 36] }); } catch (e) {} }, 80);
  }
  function compartirLinea(l) {
    var u = new URL(window.location.href); u.hash = 'bus=' + l.id; if (!/^https?:/.test(u.href) || window.TGO_NATIVO) u = 'https://tenerifego.app/#bus=' + l.id;
    compartir(T('mdLinea', { l: l.numero }), T('mdLinea', { l: l.numero }) + ' · ' + l.nombre + '\n' + String(u));
  }

  /* las que ya son de mañana (a partir de las cuatro: 1680 minutos) lo dicen; las de esta noche, a secas */
  PINTAT.parada = function (c, d) {
    var p = d.p, id = p.stopId && /^\d+$/.test(p.stopId) ? T('mdParadaN', { n: p.stopId }) : '', f = [];
    d.ls.forEach(function (l) { f = f.concat(enParada(l, p)); }); f.sort(function (a, b) { return a.orden - b.orden; });
    c.appendChild(intro({ t: p.nombre, x: guion([p.municipio, id]), foto: 'ciudad-laguna' }));
    var pide = busReservaTexto(d.ls); if (pide) c.appendChild(nota(pide, 'triangle-alert'));   // nota 164
    c.appendChild(h('h2', { cls: 'mo-h2', txt: T('mdSalidas') }));
    c.appendChild(h('div', { cls: 'mo-lst sal' }, f.map(function (o) {
      return bt({ cls: 'mo-fl-l' + (o.no ? ' no' : ''), toque: function () { verLinea(o.l, o.s); } }, [placa(o.l), h('span', { cls: 't' }, [h('strong', { txt: o.hacia ? T('mdHacia', { p: o.hacia }) : o.l.nombre }),
        o.horas ? h('span', { cls: 'hs' }, o.horas.slice(0, 4).map(function (m) { return h('time', { txt: m >= 1680 ? tx('busCuandoMananaHora', { h: busHora(m) }) : busHora(m) }); })) : null, o.frec ? h('small', { txt: guion([T('mdCada', { f: o.frec }), o.hasta ? T('mdHastaLas', { h: busHora(o.hasta) }) : '']) }) : null, o.no ? h('span', { cls: 'mo-eti ojo', txt: o.no }) : null]), ic('chevron-right', 'mo-fl')]);
    })));
    if (f.some(function (o) { return o.horas; })) c.appendChild(nota(T('mdHorasParada'), 'clock')); else if (f.some(function (o) { return o.frec; })) c.appendChild(nota(T('mdFrecParada'), 'info'));
    var q = { id: 'parada', name: p.nombre, lat: p.lat, lng: p.lng, emoji: '🚏' };
    c.appendChild(ops([
      { id: 'desde', i: 'arrow-up-right', t: T('mdSalirAqui'), s: T('mdSalirAquiTxt'), f: function () { trayecto(q, null); } }, { id: 'hasta', i: 'flag', t: T('mdLlegarAqui'), s: T('mdLlegarAquiTxt'), f: function () { hastaAqui(q); } }]));
    var es = []; if (typeof p.panel === 'string' && /^https:\/\/[a-z0-9-]+\.metrotenerife\.com\//.test(p.panel)) es.push({ t: LG('busTranviaPanel'), u: p.panel, i: 'tram-front' });
    mapasDe([p], 'pie', null).forEach(function (x) { es.push({ t: T('mdAndando') + ' · ' + x.t, u: x.u, i: 'footprints' }); });
    c.appendChild(h('div', { cls: 'mo-enls' }, es.map(enlace)));
    c.appendChild(pie({ t: T('modoVerEnMapa'), i: 'map', f: function () { closeBusPanel(); if (abierto()) closeRoutePanel(); U.ir('mapa'); goToBusStop(p, d.ls); } }));
  };

  PINTAT.cerca = function (c, d) {
    var l = findNearbyBusStops(d.lat, d.lng);
    c.appendChild(intro({ t: T('mdCerca'), x: d.p ? d.n : d.n ? LG('nearbyStopsFrom').replace('{place}', d.n) : LG('nearbyStopsFromGps'), foto: 'ciudad-laguna' }));
    c.appendChild(chips([{ id: 'yo', i: 'locate-fixed', t: T('modoUbicacion'), si: !d.n, f: function () { ubicarme(function (yo) { var n = E.tra[E.tra.length - 1]; if (!busPanelOpen || !n || n.d !== d) return; n.d = { lat: yo.lat, lng: yo.lng }; ponerTra(); }); } }, { id: 'otro', i: 'map', t: T('mdEnElMapa'), si: !!d.p, f: elegirCentro }]));
    if (l.length) c.appendChild(h('div', { cls: 'mo-lst cerca' }, l.map(filaParada))); else c.appendChild(h('p', { cls: 'mo-vac', txt: LG('nearbyStopsNone') }));
    c.appendChild(d.n && !d.p ? pie({ t: T('mdIrHasta', { p: d.n.split(' · ')[0] }), i: 'route', f: function () { hastaAqui({ id: 'cerca', name: d.n, lat: d.lat, lng: d.lng, emoji: '📍' }); } }) : pie({ t: T('mdPlanAB'), i: 'route', f: function () { trayecto(d.p ? { id: 'mapa', name: d.n, lat: d.lat, lng: d.lng, emoji: '📌' } : { id: 'gps', name: limpio(t().gpsTitle), lat: d.lat, lng: d.lng, emoji: '📍' }, null); } }));
  };
  /* otro sitio del que mirar las paradas: se toca en el mapa, con el modo de elegir de A y B. Sin ubicacion (quien aun no ha
     llegado a la isla, o no la da) se va derecho a el */
  function elegirCentro() {
    var l = E.tra.slice(); closeBusPanel(); if (!abierto()) toggleRoutePanel(); E.deTra = null; if (activeRouteTab !== 'ab') switchRouteTab('ab');
    E.centro = l; activatePick('origin');
  }
  function ponerCentro(q) {
    var l = E.centro; E.centro = null; closeRoutePanel(); if (l.length && l[l.length - 1].v === 'cerca') l.pop();
    l.push({ v: 'cerca', d: q, y: 0 }); E.tra = l; toggleBusPanel();
  }

  /* ── LOS AEROPUERTOS ── «Hacer una aplicación que la gente descarga a su llegada del avión»: a donde va, y que guagua es, ya */
  var DESTINOS = { south: ['nucleo-costa-adeje', 'nucleo-los-cristianos', 'el-medano', 'nucleo-los-gigantes', 'ciudad-santa-cruz', 'ciudad-puerto-cruz'], north: ['ciudad-laguna', 'ciudad-santa-cruz', 'ciudad-puerto-cruz', 'ciudad-orotava', 'nucleo-los-cristianos', 'nucleo-costa-adeje'] };
  PINTAT.aeropuertos = function (c, d) {
    c.appendChild(intro({ t: T('mdAeros'), x: T('mdAerosAyu'), foto: 'ciudad-laguna' }));
    c.appendChild(h('div', { cls: 'mo-aer' }, [['south', 'TFS', 'daytripZoneSouth'], ['north', 'TFN', 'daytripZoneNorth']].map(function (z) { return bt({ 'data-k': z[0], 'aria-pressed': String(d.w === z[0]), toque: function () { d.w = z[0]; ponerTra(); } }, [ic('plane'), h('b', { txt: z[1], 'data-sin-traducir': 'codigo del aeropuerto' }), h('span', { txt: LG(z[2]) })]); })));
    c.appendChild(chips([{ id: 'llego', i: 'plane-landing', t: T('mdLlego'), si: d.ida, f: function () { d.ida = true; ponerTra(); } }, { id: 'voy', i: 'plane-takeoff', t: T('mdVoy'), si: !d.ida, f: function () { d.ida = false; ponerTra(); } }], 'dos'));
    /* el dia y la hora: para volver, casi nadie mira la guagua de ahora, sino la de su vuelo */
    viajeVale(); var v = viaje; c.appendChild(filaCuando(function (x) { cerrarHoja(); viaje = x; E.vuelta = null; ponerTra(); }));
    if (v && TITSA_HORARIOS && !conHorarioDe(v.iso)) c.appendChild(nota(T('mdSinHorario'), 'clock'));
    var A = aero(d.w), filas = h('div', { cls: 'mo-lst' }), cola = [];
    DESTINOS[d.w].map(function (k) { return U.lugar(k); }).filter(Boolean).forEach(function (p) {
      var s = h('small', { txt: '…' }), b = bt({ cls: 'mo-fl-l', toque: function () { if (d.ida) trayecto(A, punto(p), true); else trayecto(punto(p), A, true); } }, [h('span', { cls: 'r' }, ic('map-pin')), h('span', { cls: 't' }, [h('strong', { txt: corto(p) }), s]), ic('chevron-right', 'mo-fl')]);
      filas.appendChild(b); cola.push([p, s]);
    });
    c.appendChild(h('h2', { cls: 'mo-h2', txt: T(d.ida ? 'mdADonde' : 'mdDeDonde') })); c.appendChild(filas);
    /* la primera guagua a cada sitio, de uno en uno: la pantalla no espera */
    var uno = function () {
      var z = cola.shift(); if (!z || !z[1].isConnected) return; var r = null;
      try { r = reloj(v, function () { return d.ida ? planDe(A, z[0]) : planDe(z[0], A); }); } catch (e) {}
      var b = r && !r.sin ? mejorDe(r) : null; z[1].textContent = '';
      if (!b) z[1].textContent = T('mdAhoraNo');
      else { var s = b.salida1 || b.salida; lineasDe(b).forEach(function (l, i) { if (i) z[1].appendChild(D.createTextNode(' + ')); z[1].appendChild(placa(l)); }); z[1].appendChild(D.createTextNode(' ' + guion([s ? T('mdALas', { h: busHora(s.sale) }) : '', '~' + dura(b.totalMin)]))); }
      setTimeout(uno, 0);
    };
    if (typeof horariosCargar === 'function') Promise.race([horariosCargar(), new Promise(function (r) { setTimeout(r, 2500); })]).then(function () { setTimeout(uno, 0); });
    var ls = airportLines(d.w); if (ls.length) { c.appendChild(h('h2', { cls: 'mo-h2', txt: T('mdLineasAero') })); c.appendChild(h('div', { cls: 'mo-lst' }, ls.map(filaLinea))); }
    c.appendChild(pie({ t: T(d.ida ? 'mdOtroDestino' : 'mdOtroOrigen'), i: 'search', f: function () { clearRoute(); if (d.ida) trayecto(A, null); else trayecto(null, A); } }));
  };

  PINTAT.mover = function (c) {
    var m = window.TGO_MOVERSE(), icos = ['credit-card', 'bus', 'car-taxi-front', 'car', 'life-buoy'];
    c.appendChild(intro({ t: m.titulo, x: T('mdMoverTxt'), foto: 'teide' }));
    c.appendChild(h('div', { cls: 'mo-inf' }, m.filas.map(function (f, i) { return h('section', {}, [h('span', { cls: 'r' }, ic(icos[i] || 'info')), h('div', {}, [h('h2', { txt: f[1] }), h('p', { txt: f[2] })])]); })));
    c.appendChild(nota(tx('busPago'), 'credit-card'));
    c.appendChild(ops([{ id: 'sos', i: 'life-buoy', t: T('modoSos'), s: T('mdSosTxt'), f: U.abre('sos') }, { id: 'coche', i: 'car', t: T('modoCoche'), s: T('mdMiCocheTxt'), f: U.abre('coche') }]));
    c.appendChild(pie({ t: T('mdPlanAB'), i: 'route', f: function () { trayecto(null, null); } }));
  };

  /* ══ ARRANQUE ══════════════════════════════════════════════════════════════════════════════════════════════════════ */
  function repinta() { if (HO) cerrarHoja(); if (abierto()) { panel().removeAttribute('data-mo-l'); poner(); if (activeRouteTab === 'ab') pintarAB(); pica(); } if (busPanelOpen) ponerTra(); }
  function pica() { var c = $('mo-pica'); if (!c) return; c.textContent = ''; if (!pickingMode) return; var a = pickingMode === 'origin'; c.appendChild(E.centro ? h('b', { cls: 'a', 'aria-hidden': 'true' }, ic('bus')) : h('b', { cls: a ? 'a' : 'b', txt: a ? 'A' : 'B', 'aria-hidden': 'true' })); c.appendChild(h('span', { txt: T(E.centro ? 'mdTocaCerca' : a ? 'mdTocaA' : 'mdTocaB') })); c.appendChild(bt({ cls: 'mo-ib', 'aria-label': tx('ariaCerrar'), toque: function () { cancelPicking(); } }, ic('x'))); }
  function iniciar() {
    var p = $('route-panel'), b = $('bus-panel'), ab = $('tab-content-ab'), ps = ab.querySelector('.route-stops');
    /* lo que se añade a los paneles de siempre, una vez */
    [h('header', { id: 'mo-c-dia', cls: 'mo-d mo-cab mo-cab2' }), h('div', { id: 'mo-pica', cls: 'mo-d mo-pica', role: 'status' }), h('div', { id: 'mo-h-dia', cls: 'mo-d mo-h' })].reverse().forEach(function (n) { p.insertBefore(n, p.firstChild); });
    [h('header', { id: 'mo-c-tra', cls: 'mo-d mo-cab mo-cab2' }), h('div', { id: 'mo-h-tra', cls: 'mo-d mo-h' })].reverse().forEach(function (n) { b.insertBefore(n, b.firstChild); });
    ps.appendChild(bt({ id: 'mo-ab-gira', cls: 'mo-d mo-ib', toque: girar }, ic('arrow-up-down')));
    var oa = $('addr-origin-row'), od = $('addr-dest-row'); oa.parentNode.insertBefore(h('div', { id: 'mo-ab-a', cls: 'mo-d mo-chs' }), oa.nextSibling); od.parentNode.insertBefore(h('div', { id: 'mo-ab-b', cls: 'mo-d mo-chs' }), od.nextSibling);
    ab.insertBefore(h('div', { id: 'mo-ab-cu', cls: 'mo-d' }), ps.nextSibling); ab.appendChild(h('div', { id: 'mo-ab-res', cls: 'mo-d' }));
    [p, b].forEach(function (x) { x.addEventListener('scroll', function () { if (activo()) rodar(x); }, { passive: true }); });
    p.addEventListener('touchstart', function () { E.asoma = null; }, { passive: true });
    /* solo si se abre, se cierra, se elige en el mapa o cambia el paso del planificador: la cabecera tambien cambia de clase al
       bajar, y volver a pintar entonces cortaba el deslizar del dedo */
    var op = { attributes: true, attributeFilter: ['class'] }, como = '', mp = new MutationObserver(function () {
      var k = p.classList.contains('open') + '|' + p.classList.contains('picking-mode') + '|' + pasoPlan(); if (k === como) return; como = k;
      if (activo()) { pica(); pedir(); U.ordenar(); }
    });
    mp.observe(p, op); D.querySelectorAll('#tab-content-planner .dpi-step').forEach(function (n) { mp.observe(n, op); });
    var ab0 = false; new MutationObserver(function () { if (busPanelOpen !== ab0) { ab0 = busPanelOpen; ponerTra(); } }).observe(b, op);
    ['switchRouteTab', 'renderMyRoute', 'dpiRenderResult', 'dpiReset'].forEach(function (n) { envolver(n, function (base, a) { var r = base.apply(this, a); pedir(); return r; }); });
    /* elegir el centro de «Paradas cercanas»: un lugar tocado vale; ✕ o «atras» vuelven a donde se estaba; cerrar o irse, no */
    envolver('onMarkerClickForRoute', function (base, a) { if (!E.centro || !pickingMode || !a[0]) return base.apply(this, a); ponerCentro({ lat: a[0].lat, lng: a[0].lng, n: nombreLugar(a[0]) }); return true; });
    envolver('closeRoutePanel', function (base, a) { E.centro = null; return base.apply(this, a); });
    envolver('cancelPicking', function (base, a) { var l = E.centro; E.centro = null; base.apply(this, a); if (l) { closeRoutePanel(); if (l.length) { E.tra = l; toggleBusPanel(); } } });
    envolver('showNearbyStops', function (base, a) { E.tra = []; verTra('cerca', { lat: a[0], lng: a[1], n: a[2] }); });
    escucharAB(); try { map.on('popupopen', function () { H.classList.remove('mo-ruta'); }); } catch (e) {}
    /* el trayecto deja de estar delante al ir a otra pantalla o al usar los filtros y la busqueda del mapa */
    new MutationObserver(function () { if (H.getAttribute('data-vista') !== 'mapa') H.classList.remove('mo-ruta'); }).observe(H, { attributes: true, attributeFilter: ['data-vista'] });
    D.addEventListener('click', function (e) { if (H.classList.contains('mo-ruta') && e.target.closest && e.target.closest('.mo-chips, .search-bar-wrap')) H.classList.remove('mo-ruta'); }, true);
    S.seccion = function () { return activo() && (busPanelOpen || (abierto() && activeRouteTab === 'ab')) ? 'mo-nav-mapa' : null; };
    /* «atras»: cada pagina de dentro, un paso */
    if (window.TG_ATRAS) window.TG_ATRAS.registrar([2, 3, 4, 5, 6, 7].map(function (n) { return ['mo-dia-' + n, null, function () { return activo() && abierto() && E.pila.length >= n; }, volver]; })
      .concat([['mo-dia-tra', null, function () { return activo() && abierto() && E.pila.length < 2 && !!E.deTra; }, volver]], [2, 3, 4, 5, 6, 7].map(function (n) { return ['mo-tra-' + n, null, function () { return activo() && busPanelOpen && E.tra.length >= n; }, volverTra]; }), [['mo-pica', null, function () { return activo() && abierto() && !!pickingMode; }, function () { cancelPicking(); }], ['mo-hoja', null, function () { return !!HO; }, cerrarHoja]]), true);
    U.oir(repinta); window.addEventListener('resize', function () { if (activo()) { if (abierto()) encajar(p); if (busPanelOpen) encajar(b); } });
    window.addEventListener('favorites:changed', function () { if (activo() && abierto()) pedir(); });
    /* lo que dice la visita guiada de esta pantalla (modulos/guia.js busca sus textos en los de la app) */
    ['mdVisitaDia'].forEach(function (k) { UI_TX[k] = MODOS_DIA_UI[k]; });
    H.classList.add('mo-dia'); repinta(); U.pintarBarra();
  }
  M.dia = { ver: irA, casa: casa, vista: vista, aero: aero, tocar: tocarMapa, tra: function () { return E.tra.map(function (x) { return x.v; }); }, verTra: verTra, verLinea: verLinea, verParada: verParada, volver: volver, volverTra: volverTra, trayecto: trayecto, girar: girar, cuando: ponerCuando, viaje: function () { return viaje; }, vuelta: vuelta, planDe: planDe, reloj: reloj, enParada: enParada, sentido: sentido, salidasDe: salidasDe, isla: ISLA, camino: camino, trozo: trozo, deVuelta: deVuelta, mapas: mapas, mapasDe: mapasDe, usar: usar, resumen: resumen, ruta: ruta, ponerRuta: ponerRuta, porCercania: porCercania, dura: dura, limpio: limpio, estado: E, filas: MODOS_DIA_UI,
    /* lo que usan el tercero y el cuarto (modulos/modos-hoy.js y modos-sos.js) */
    piezas: { intro: intro, cara: cara, dicho: dicho, mini: mini, ops: ops, chips: chips, pie: pie, nota: nota, tarjeta: tarjeta, enlace: enlace, caja: caja, hoja: hoja, cerrarHoja: cerrarHoja, hayHoja: function () { return !!HO; }, SVG: SVG, px: px, relieve: relieve, credito: credito,
      cabecera: cabecera, rodar: rodar, encajar: encajar, limpio: limpio, X: X, LG: LG, num: num, km: km, dura: dura, corto: corto, categoria: categoria, foto: foto, guion: guion, diaTxt: diaTxt, masDias: masDias, pero: pero, estadoDe: estadoDe, plano: plano,
      punto: punto, compartir: compartir, ubicarme: ubicarme, mapasDe: mapasDe, envolver: envolver, ruta: ruta, loc: loc, zh: zh } };
  iniciar();
})();
