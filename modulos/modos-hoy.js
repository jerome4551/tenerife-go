/* modulos/modos-hoy.js — LOS TRES MODOS, TERCER TROZO: Hoy en la isla, las fiestas, la gasolina y Mi coche (nota 157, 25 de
   diciembre de 2026). Las secciones 10, 11 y 12 del diseño V9 de Jerome.

   QUE ES. Un panel propio (#mo-hoy) con una pila de paginas: «atras» vuelve a la de antes y, en la primera, lo cierra.
     El tiempo    tiempo · horas · sol · zona
     El mar       mar · costas · playas
     Los avisos   avisos (la isla con sus tres zonas) · aviso · alertas · volcan
     Antes        antes · reservas · lugares · carreteras · revisar
     Las fiestas  fiestas · todas · tradiciones · fiesta
     La gasolina  gas · precios · gasolinera
     Mi coche     coche · volver · singps · borrar · compartir
   Los paneles de siempre no se tocan: con un modo puesto, quien abra uno (un boton, un aviso del SOS, el pase, el 🚗 del mapa)
   encuentra la pagina de aqui. Sin modo, o en pantallas grandes, este fichero ni se pide.

   DE DONDE SALE CADA COSA. De donde ya salia, con las mismas reglas: el tiempo, de Open-Meteo, en las seis zonas de siempre y
   con su misma cuenta de cual esta mejor (TGO_CLIMA); el mar, TGO_MAR, y las playas, renderBanoHoy; los avisos,
   wxDatos (AEMET) y los tres ficheros del SOS (Gobierno de Canarias, INVOLCAN e IGN); lo de antes de salir, TG_ANTES; las
   fiestas, TGO_FIESTAS; los precios, PRECIOS_GAS; el coche, TG_COCHE. Lo que no se sabe se dice, y no se rellena.

   LO NUEVO. La prevision por horas y en cualquier municipio, con el indice ultravioleta; comparar las zonas esta tarde o
   mañana, y verlas en el mapa; el mar de cada costa, hora a hora; los avisos en la isla, por zonas (ZONAS: el reparto de AEMET y
   el poligono oficial, tools/modos_avisos.py); revisar las paradas del dia; el calendario de las fiestas, con lo seguro que es
   cada dia, para llevarselo al del movil; las gasolineras por municipio, si abren ahora y cuanto se ahorra; y el coche, puesto
   a mano en el mapa o por una calle, y borrarlo con vuelta atras.

   LO QUE SE GUARDA, solo en el movil: tenerife.hoy (la zona del tiempo, el carburante, el radio y el orden, y las fiestas que se
   siguen) y tgo_mc_modos (la ultima prevision, para cuando no hay red). «Mi ubicación» no se guarda.

   COMO SE PINTA. Como modos.js y modos-dia.js, con sus piezas: createElement y textContent; innerHTML, solo para los dibujos
   fijos (ICO, de Lucide, ISC). Los textos, de MODOS_HOY_UI (once idiomas) o de los de la app.

   tools/probar_modos_hoy.js lo comprueba. */
(function () {
  'use strict';
  var M = window.TG_MODOS, U = M && M.util, G = M && M.dia && M.dia.piezas;
  if (!U || !G || M.hoy) return;
  var D = document, H = D.documentElement, h = U.h, bt = U.bt, ic = U.ic, T = U.T, S = U.S, ICO = U.ICO, ISLA = M.dia.isla;
  var limpio = G.limpio, X = G.X, LG = G.LG, num = G.num, corto = G.corto, guion = G.guion, intro = G.intro, ops = G.ops, chips = G.chips, pie = G.pie, nota = G.nota, tarjeta = G.tarjeta,
    enlace = G.enlace, hoja = G.hoja, cerrarHoja = G.cerrarHoja, SVG = G.SVG, px = G.px, envolver = G.envolver, loc = G.loc, plano = G.plano;
  var MODOS_HOY_UI = {
    "mhCargando": {"es": "Cargando…", "en": "Loading…", "fr": "Chargement…", "de": "Wird geladen…", "it": "Caricamento…", "nl": "Laden…", "zh": "正在加载…", "zht": "正在載入…", "bg": "Зарежда се…", "pl": "Wczytywanie…", "ro": "Se încarcă…"},
    "mhReintentar": {"es": "Probar otra vez", "en": "Try again", "fr": "Réessayer", "de": "Erneut versuchen", "it": "Riprovare", "nl": "Opnieuw proberen", "zh": "重试", "zht": "重試", "bg": "Опитайте отново", "pl": "Spróbuj ponownie", "ro": "Încercați din nou"},
    "mhNoAct": {"es": "No se ha podido actualizar", "en": "Couldn’t update", "fr": "Mise à jour impossible", "de": "Aktualisierung nicht möglich", "it": "Aggiornamento non riuscito", "nl": "Bijwerken is niet gelukt", "zh": "无法更新", "zht": "無法更新", "bg": "Не можа да се обнови", "pl": "Nie udało się zaktualizować", "ro": "Nu s-a putut actualiza"},
    "mhPendiente": {"es": "Sin dato ahora", "en": "No data right now", "fr": "Pas de donnée pour l’instant", "de": "Derzeit keine Daten", "it": "Nessun dato per ora", "nl": "Nu geen gegevens", "zh": "暂无数据", "zht": "暫無資料", "bg": "Няма данни в момента", "pl": "Brak danych", "ro": "Fără date acum"},
    "mhSinRed": {"es": "Ahora no hay conexión a internet.", "en": "There’s no internet connection right now.", "fr": "Pas de connexion internet pour le moment.", "de": "Derzeit besteht keine Internetverbindung.", "it": "Al momento non c’è connessione a internet.", "nl": "Er is nu geen internetverbinding.", "zh": "目前没有网络连接。", "zht": "目前沒有網路連線。", "bg": "В момента няма интернет връзка.", "pl": "Brak połączenia z internetem.", "ro": "Momentan nu există conexiune la internet."},
    "mhNoActTiempo": {"es": "El servicio del tiempo no responde. Pruebe dentro de un rato.", "en": "The weather service isn’t responding. Please try again in a while.", "fr": "Le service météo ne répond pas. Réessayez dans un moment.", "de": "Der Wetterdienst antwortet nicht. Versuchen Sie es später noch einmal.", "it": "Il servizio meteo non risponde. Riprovi tra un po’.", "nl": "De weerdienst reageert niet. Probeer het straks opnieuw.", "zh": "天气服务没有响应，请稍后再试。", "zht": "天氣服務沒有回應，請稍後再試。", "bg": "Услугата за времето не отговаря. Опитайте след малко.", "pl": "Serwis pogodowy nie odpowiada. Warto spróbować za chwilę.", "ro": "Serviciul meteo nu răspunde. Încercați din nou peste puțin timp."},
    "mhCambiar": {"es": "Cambiar", "en": "Change", "fr": "Changer", "de": "Ändern", "it": "Cambiare", "nl": "Wijzigen", "zh": "更改", "zht": "更改", "bg": "Промяна", "pl": "Zmień", "ro": "Schimbați"},
    "mhNinguna": {"es": "Ninguna con esos filtros.", "en": "None with those filters.", "fr": "Aucune avec ces filtres.", "de": "Keine mit diesen Filtern.", "it": "Nessuna con questi filtri.", "nl": "Geen met deze filters.", "zh": "没有符合条件的节庆。", "zht": "沒有符合條件的節慶。", "bg": "Няма с тези филтри.", "pl": "Brak wyników dla tych filtrów.", "ro": "Niciuna cu aceste filtre."},
    "mhNinguno": {"es": "Ninguno ahora", "en": "None right now", "fr": "Aucun pour l’instant", "de": "Derzeit keine", "it": "Nessuno per ora", "nl": "Nu geen", "zh": "目前没有", "zht": "目前沒有", "bg": "Няма в момента", "pl": "Teraz brak", "ro": "Niciunul acum"},
    "mhActualizado": {"es": "Actualizado", "en": "Updated", "fr": "Mis à jour", "de": "Aktualisiert", "it": "Aggiornato", "nl": "Bijgewerkt", "zh": "已更新", "zht": "已更新", "bg": "Обновено", "pl": "Zaktualizowano", "ro": "Actualizat"},
    "mhNoGuarda": {"es": "Este móvil no deja guardarlo.", "en": "This phone won’t let it be saved.", "fr": "Ce téléphone ne permet pas de l’enregistrer.", "de": "Auf diesem Handy lässt es sich nicht speichern.", "it": "Questo telefono non permette di salvarlo.", "nl": "Op deze telefoon kan het niet worden opgeslagen.", "zh": "这部手机无法保存。", "zht": "這支手機無法儲存。", "bg": "Този телефон не позволява да се запази.", "pl": "Ten telefon nie pozwala tego zapisać.", "ro": "Acest telefon nu permite salvarea."},
    "mhVerMas": {"es": "Ver {n} más", "en": "Show {n} more", "fr": "En voir {n} de plus", "de": "{n} weitere anzeigen", "it": "Vederne altri {n}", "nl": "Nog {n} tonen", "zh": "再显示 {n} 个", "zht": "再顯示 {n} 個", "bg": "Още {n}", "pl": "Pokaż jeszcze {n}", "ro": "Încă {n}"},
    "mhDonde": {"es": "¿Dónde?", "en": "Where?", "fr": "Où ?", "de": "Wo?", "it": "Dove?", "nl": "Waar?", "zh": "在哪里？", "zht": "在哪裡？", "bg": "Къде?", "pl": "Gdzie?", "ro": "Unde?"},
    "mhTormenta": {"es": "Tormenta", "en": "Thunderstorm", "fr": "Orage", "de": "Gewitter", "it": "Temporale", "nl": "Onweer", "zh": "雷暴", "zht": "雷暴", "bg": "Гръмотевична буря", "pl": "Burza", "ro": "Furtună"},
    "mhNieve": {"es": "Nieve", "en": "Snow", "fr": "Neige", "de": "Schnee", "it": "Neve", "nl": "Sneeuw", "zh": "雪", "zht": "雪", "bg": "Сняг", "pl": "Śnieg", "ro": "Ninsoare"},
    "mhChubascos": {"es": "Chubascos", "en": "Showers", "fr": "Averses", "de": "Schauer", "it": "Rovesci", "nl": "Buien", "zh": "阵雨", "zht": "陣雨", "bg": "Превалявания", "pl": "Przelotny deszcz", "ro": "Averse"},
    "mhLluvia": {"es": "Lluvia", "en": "Rain", "fr": "Pluie", "de": "Regen", "it": "Pioggia", "nl": "Regen", "zh": "雨", "zht": "雨", "bg": "Дъжд", "pl": "Deszcz", "ro": "Ploaie"},
    "mhLlovizna": {"es": "Llovizna", "en": "Drizzle", "fr": "Bruine", "de": "Nieselregen", "it": "Pioviggine", "nl": "Motregen", "zh": "毛毛雨", "zht": "毛毛雨", "bg": "Ръмеж", "pl": "Mżawka", "ro": "Burniță"},
    "mhNiebla": {"es": "Niebla", "en": "Fog", "fr": "Brouillard", "de": "Nebel", "it": "Nebbia", "nl": "Mist", "zh": "雾", "zht": "霧", "bg": "Мъгла", "pl": "Mgła", "ro": "Ceață"},
    "mhNublado": {"es": "Nublado", "en": "Cloudy", "fr": "Nuageux", "de": "Bewölkt", "it": "Nuvoloso", "nl": "Bewolkt", "zh": "阴", "zht": "陰", "bg": "Облачно", "pl": "Pochmurno", "ro": "Înnorat"},
    "mhPocas": {"es": "Pocas nubes", "en": "Few clouds", "fr": "Peu nuageux", "de": "Leicht bewölkt", "it": "Poche nuvole", "nl": "Licht bewolkt", "zh": "少云", "zht": "少雲", "bg": "Малко облаци", "pl": "Małe zachmurzenie", "ro": "Puțini nori"},
    "mhClaros": {"es": "Nubes y claros", "en": "Partly cloudy", "fr": "Éclaircies", "de": "Wechselnd bewölkt", "it": "Nubi e schiarite", "nl": "Half bewolkt", "zh": "多云", "zht": "多雲", "bg": "Променлива облачност", "pl": "Częściowe zachmurzenie", "ro": "Parțial înnorat"},
    "mhDespejado": {"es": "Despejado", "en": "Clear", "fr": "Dégagé", "de": "Klar", "it": "Sereno", "nl": "Helder", "zh": "晴", "zht": "晴", "bg": "Ясно", "pl": "Bezchmurnie", "ro": "Senin"},
    "mhUv": {"es": "Índice UV {n}", "en": "UV index {n}", "fr": "Indice UV {n}", "de": "UV-Index {n}", "it": "Indice UV {n}", "nl": "UV-index {n}", "zh": "紫外线指数 {n}", "zht": "紫外線指數 {n}", "bg": "UV индекс {n}", "pl": "Indeks UV {n}", "ro": "Indice UV {n}"},
    "mhUv1": {"es": "bajo", "en": "low", "fr": "faible", "de": "niedrig", "it": "basso", "nl": "laag", "zh": "低", "zht": "低", "bg": "нисък", "pl": "niski", "ro": "scăzut"},
    "mhUv2": {"es": "moderado", "en": "moderate", "fr": "modéré", "de": "mäßig", "it": "moderato", "nl": "matig", "zh": "中等", "zht": "中等", "bg": "умерен", "pl": "umiarkowany", "ro": "moderat"},
    "mhUv3": {"es": "alto", "en": "high", "fr": "élevé", "de": "hoch", "it": "alto", "nl": "hoog", "zh": "高", "zht": "高", "bg": "висок", "pl": "wysoki", "ro": "ridicat"},
    "mhUv4": {"es": "muy alto", "en": "very high", "fr": "très élevé", "de": "sehr hoch", "it": "molto alto", "nl": "zeer hoog", "zh": "很高", "zht": "很高", "bg": "много висок", "pl": "bardzo wysoki", "ro": "foarte ridicat"},
    "mhUv5": {"es": "extremo", "en": "extreme", "fr": "extrême", "de": "extrem", "it": "estremo", "nl": "extreem", "zh": "极高", "zht": "極高", "bg": "екстремен", "pl": "ekstremalny", "ro": "extrem"},
    "mhUvAlto": {"es": "Sol fuerte: crema, gorra y sombra en las horas centrales.", "en": "Strong sun: sunscreen, a hat and shade around midday.", "fr": "Soleil fort : crème, chapeau et ombre aux heures centrales.", "de": "Starke Sonne: Sonnencreme, Kopfbedeckung und mittags Schatten.", "it": "Sole forte: crema, cappello e ombra nelle ore centrali.", "nl": "Sterke zon: smeer u in, draag een hoed en zoek rond de middag de schaduw op.", "zh": "日照强烈：请涂防晒霜、戴帽子，正午前后待在阴凉处。", "zht": "日照強烈：請擦防曬乳、戴帽子，正午前後待在陰涼處。", "bg": "Силно слънце: крем, шапка и сянка около обяд.", "pl": "Mocne słońce: krem, nakrycie głowy i cień w środku dnia.", "ro": "Soare puternic: cremă, pălărie și umbră la orele amiezii."},
    "mhAhora": {"es": "Ahora", "en": "Now", "fr": "Maintenant", "de": "Jetzt", "it": "Ora", "nl": "Nu", "zh": "现在", "zht": "現在", "bg": "Сега", "pl": "Teraz", "ro": "Acum"},
    "mhEstaManana": {"es": "Esta mañana", "en": "This morning", "fr": "Ce matin", "de": "Heute Vormittag", "it": "Stamattina", "nl": "Vanochtend", "zh": "今天上午", "zht": "今天上午", "bg": "Тази сутрин", "pl": "Dziś rano", "ro": "În această dimineață"},
    "mhEstaTarde": {"es": "Esta tarde", "en": "This afternoon", "fr": "Cet après-midi", "de": "Heute Nachmittag", "it": "Questo pomeriggio", "nl": "Vanmiddag", "zh": "今天下午", "zht": "今天下午", "bg": "Този следобед", "pl": "Dziś po południu", "ro": "În această după-amiază"},
    "mhMananaM": {"es": "Mañana por la mañana", "en": "Tomorrow morning", "fr": "Demain matin", "de": "Morgen Vormittag", "it": "Domani mattina", "nl": "Morgenochtend", "zh": "明天上午", "zht": "明天上午", "bg": "Утре сутринта", "pl": "Jutro rano", "ro": "Mâine dimineață"},
    "mhMananaT": {"es": "Mañana por la tarde", "en": "Tomorrow afternoon", "fr": "Demain après-midi", "de": "Morgen Nachmittag", "it": "Domani pomeriggio", "nl": "Morgenmiddag", "zh": "明天下午", "zht": "明天下午", "bg": "Утре следобед", "pl": "Jutro po południu", "ro": "Mâine după-amiază"},
    "mhPrevision": {"es": "Previsión: {h}", "en": "Forecast: {h}", "fr": "Prévision : {h}", "de": "Vorhersage: {h}", "it": "Previsione: {h}", "nl": "Verwachting: {h}", "zh": "预报：{h}", "zht": "預報：{h}", "bg": "Прогноза: {h}", "pl": "Prognoza: {h}", "ro": "Prognoză: {h}"},
    "mhVieja": {"es": "Es de antes: {h}. No se ha podido actualizar.", "en": "This is from earlier: {h}. It couldn’t be updated.", "fr": "Donnée antérieure : {h}. Mise à jour impossible.", "de": "Älterer Stand: {h}. Aktualisierung nicht möglich.", "it": "È di prima: {h}. Non è stato possibile aggiornarla.", "nl": "Dit is van eerder: {h}. Bijwerken is niet gelukt.", "zh": "这是较早的数据：{h}。未能更新。", "zht": "這是較早的資料：{h}。未能更新。", "bg": "От по-рано е: {h}. Не можа да се обнови.", "pl": "Starsze dane: {h}. Nie udało się ich zaktualizować.", "ro": "Date mai vechi: {h}. Nu s-au putut actualiza."},
    "mhTiempoT": {"es": "El tiempo", "en": "The weather", "fr": "La météo", "de": "Das Wetter", "it": "Il meteo", "nl": "Het weer", "zh": "天气", "zht": "天氣", "bg": "Времето", "pl": "Pogoda", "ro": "Vremea"},
    "mhTiempoX": {"es": "El tiempo de cada zona, ahora y hora a hora.", "en": "The weather in each area, now and hour by hour.", "fr": "La météo de chaque zone, maintenant et heure par heure.", "de": "Das Wetter in jeder Gegend, jetzt und Stunde für Stunde.", "it": "Il meteo di ogni zona, adesso e ora per ora.", "nl": "Het weer per gebied, nu en van uur tot uur.", "zh": "各区域现在和逐小时的天气。", "zht": "各區域現在和逐小時的天氣。", "bg": "Времето във всяка зона – сега и час по час.", "pl": "Pogoda w każdym rejonie: teraz i godzina po godzinie.", "ro": "Vremea din fiecare zonă, acum și oră de oră."},
    "mhNocheX": {"es": "Ya es de noche. Mire cómo estará mañana, hora a hora.", "en": "It’s night now. See what tomorrow will be like, hour by hour.", "fr": "Il fait nuit. Regardez le temps de demain, heure par heure.", "de": "Es ist Nacht. Sehen Sie, wie es morgen wird, Stunde für Stunde.", "it": "È già notte. Guardi come sarà domani, ora per ora.", "nl": "Het is nu nacht. Kijk hoe het morgen wordt, van uur tot uur.", "zh": "现在是夜间。看看明天逐小时的天气吧。", "zht": "現在是夜間。看看明天逐小時的天氣吧。", "bg": "Вече е нощ. Вижте какво ще е утре, час по час.", "pl": "Jest już noc. Można sprawdzić jutrzejszą pogodę godzina po godzinie.", "ro": "E deja noapte. Vedeți cum va fi mâine, oră de oră."},
    "mhMadrugadaX": {"es": "Aún es de noche. Mire cómo estará hoy, hora a hora.", "en": "It’s still night. See what today will be like, hour by hour.", "fr": "Il fait encore nuit. Regardez le temps d’aujourd’hui, heure par heure.", "de": "Es ist noch Nacht. Sehen Sie, wie es heute wird, Stunde für Stunde.", "it": "È ancora notte. Guardi come sarà oggi, ora per ora.", "nl": "Het is nog nacht. Kijk hoe het vandaag wordt, van uur tot uur.", "zh": "现在还是夜间。看看今天逐小时的天气吧。", "zht": "現在還是夜間。看看今天逐小時的天氣吧。", "bg": "Още е нощ. Вижте какво ще е днес, час по час.", "pl": "Jest jeszcze noc. Można sprawdzić dzisiejszą pogodę godzina po godzinie.", "ro": "E încă noapte. Vedeți cum va fi astăzi, oră de oră."},
    "mhMejorAqui": {"es": "El mejor sol de ahora está aquí: {z}, {g}.", "en": "The best sun right now is here: {z}, {g}.", "fr": "Le meilleur soleil en ce moment est ici : {z}, {g}.", "de": "Die beste Sonne gibt es gerade hier: {z}, {g}.", "it": "Il sole migliore in questo momento è qui: {z}, {g}.", "nl": "De beste zon is nu hier: {z}, {g}.", "zh": "目前阳光最好的就是这里：{z}，{g}。", "zht": "目前陽光最好的就是這裡：{z}，{g}。", "bg": "В момента най-доброто слънце е тук: {z}, {g}.", "pl": "Najlepsze słońce jest teraz tutaj: {z}, {g}.", "ro": "Cel mai mult soare e acum aici: {z}, {g}."},
    "mhMejorEn": {"es": "El mejor sol de ahora: {z}, {g}.", "en": "Best sun right now: {z}, {g}.", "fr": "Le meilleur soleil en ce moment : {z}, {g}.", "de": "Die beste Sonne gerade: {z}, {g}.", "it": "Il sole migliore adesso: {z}, {g}.", "nl": "De beste zon op dit moment: {z}, {g}.", "zh": "目前阳光最好的地方：{z}，{g}。", "zht": "目前陽光最好的地方：{z}，{g}。", "bg": "Най-доброто слънце в момента: {z}, {g}.", "pl": "Najlepsze słońce w tej chwili: {z}, {g}.", "ro": "Cel mai mult soare în acest moment: {z}, {g}."},
    "mhNubladoTodo": {"es": "Ahora hay nubes en las seis zonas.", "en": "It’s cloudy in all six areas right now.", "fr": "Les six zones sont sous les nuages en ce moment.", "de": "In allen sechs Gegenden ist es gerade bewölkt.", "it": "In questo momento ci sono nuvole in tutte e sei le zone.", "nl": "Het is nu in alle zes gebieden bewolkt.", "zh": "目前六个区域都有云。", "zht": "目前六個區域都有雲。", "bg": "В момента и в шестте зони има облаци.", "pl": "We wszystkich sześciu rejonach są teraz chmury.", "ro": "Acum sunt nori în toate cele șase zone."},
    "mhViento": {"es": "viento {v}", "en": "wind {v}", "fr": "vent {v}", "de": "Wind {v}", "it": "vento {v}", "nl": "wind {v}", "zh": "风 {v}", "zht": "風 {v}", "bg": "вятър {v}", "pl": "wiatr {v}", "ro": "vânt {v}"},
    "mhMaxMin": {"es": "Máx. {a} · mín. {b}", "en": "High {a} · low {b}", "fr": "Max {a} · min {b}", "de": "Max. {a} · min. {b}", "it": "Max {a} · min {b}", "nl": "Max {a} · min {b}", "zh": "最高 {a} · 最低 {b}", "zht": "最高 {a} · 最低 {b}", "bg": "Макс. {a} · мин. {b}", "pl": "Maks. {a} · min. {b}", "ro": "Max. {a} · min. {b}"},
    "mhTeideFrio": {"es": "En el Teide hay {g} ahora: lleve abrigo.", "en": "It’s {g} on Teide right now: bring warm clothes.", "fr": "Il fait {g} au Teide en ce moment : prévoyez des vêtements chauds.", "de": "Auf dem Teide sind es gerade {g}: Nehmen Sie warme Kleidung mit.", "it": "Sul Teide ora ci sono {g}: porti vestiti caldi.", "nl": "Op de Teide is het nu {g}: neem warme kleding mee.", "zh": "泰德峰现在 {g}：请带上保暖衣物。", "zht": "泰德峰現在 {g}：請帶上保暖衣物。", "bg": "На Тейде сега е {g}: вземете топли дрехи.", "pl": "Na Teide jest teraz {g}: warto zabrać ciepłe ubranie.", "ro": "Pe Teide sunt acum {g}: luați haine groase."},
    "mhPorHoras": {"es": "Por horas", "en": "Hour by hour", "fr": "Heure par heure", "de": "Stunde für Stunde", "it": "Ora per ora", "nl": "Per uur", "zh": "逐小时", "zht": "逐小時", "bg": "По часове", "pl": "Godzina po godzinie", "ro": "Pe ore"},
    "mhPorHorasX": {"es": "Hoy y mañana", "en": "Today and tomorrow", "fr": "Aujourd’hui et demain", "de": "Heute und morgen", "it": "Oggi e domani", "nl": "Vandaag en morgen", "zh": "今天和明天", "zht": "今天和明天", "bg": "Днес и утре", "pl": "Dziś i jutro", "ro": "Azi și mâine"},
    "mhCambiarZona": {"es": "Cambiar de zona", "en": "Change area", "fr": "Changer de zone", "de": "Gegend wechseln", "it": "Cambiare zona", "nl": "Ander gebied", "zh": "更换区域", "zht": "更換區域", "bg": "Друга зона", "pl": "Zmień rejon", "ro": "Schimbați zona"},
    "mhFuente": {"es": "Fuente y hora", "en": "Source and time", "fr": "Source et heure", "de": "Quelle und Uhrzeit", "it": "Fonte e ora", "nl": "Bron en tijd", "zh": "来源与时间", "zht": "來源與時間", "bg": "Източник и час", "pl": "Źródło i godzina", "ro": "Sursă și oră"},
    "mhFuenteX": {"es": "La previsión es de Open-Meteo, para un punto de cada zona. Hora del dato: {h}.", "en": "The forecast is from Open-Meteo, for one point in each area. Time of the data: {h}.", "fr": "La prévision vient d’Open-Meteo, pour un point de chaque zone. Heure de la donnée : {h}.", "de": "Die Vorhersage stammt von Open-Meteo, für einen Punkt in jeder Gegend. Stand: {h}.", "it": "La previsione è di Open-Meteo, per un punto di ogni zona. Ora del dato: {h}.", "nl": "De verwachting is van Open-Meteo, voor één punt per gebied. Tijdstip: {h}.", "zh": "预报来自 Open-Meteo，取自各区域的一个点。数据时间：{h}。", "zht": "預報來自 Open-Meteo，取自各區域的一個點。資料時間：{h}。", "bg": "Прогнозата е от Open-Meteo за една точка във всяка зона. Час на данните: {h}.", "pl": "Prognoza pochodzi z Open-Meteo i dotyczy jednego punktu w każdym rejonie. Godzina danych: {h}.", "ro": "Prognoza este de la Open-Meteo, pentru câte un punct din fiecare zonă. Ora datelor: {h}."},
    "mhFuenteAemet": {"es": "La previsión oficial es la de AEMET, por municipios. Si hay un aviso oficial, también sale aquí.", "en": "The official forecast is AEMET’s, by municipality. If there’s an official warning, it shows here too.", "fr": "La prévision officielle est celle de l’AEMET, par commune. S’il y a une alerte officielle, elle s’affiche aussi ici.", "de": "Die amtliche Vorhersage gibt es von der AEMET, nach Gemeinden. Eine amtliche Warnung wird auch hier angezeigt.", "it": "La previsione ufficiale è quella dell’AEMET, per comune. Se c’è un’allerta ufficiale, compare anche qui.", "nl": "De officiële verwachting is die van AEMET, per gemeente. Is er een officiële waarschuwing, dan staat die ook hier.", "zh": "官方预报由 AEMET 按市镇发布。如有官方预警，也会显示在这里。", "zht": "官方預報由 AEMET 依市鎮發布。如有官方預警，也會顯示在這裡。", "bg": "Официалната прогноза е на AEMET, по общини. Ако има официално предупреждение, излиза и тук.", "pl": "Oficjalną prognozę podaje AEMET, według gmin. Jeśli jest oficjalne ostrzeżenie, widać je również tutaj.", "ro": "Prognoza oficială este cea a AEMET, pe localități. Dacă există o avertizare oficială, apare și aici."},
    "mhAemetEn": {"es": "AEMET en {p}", "en": "AEMET for {p}", "fr": "AEMET pour {p}", "de": "AEMET für {p}", "it": "AEMET per {p}", "nl": "AEMET voor {p}", "zh": "AEMET 预报：{p}", "zht": "AEMET 預報：{p}", "bg": "AEMET за {p}", "pl": "AEMET: {p}", "ro": "AEMET pentru {p}"},
    "mhLeyLluvia": {"es": "probabilidad de lluvia", "en": "chance of rain", "fr": "probabilité de pluie", "de": "Regenwahrscheinlichkeit", "it": "probabilità di pioggia", "nl": "kans op regen", "zh": "降雨概率", "zht": "降雨機率", "bg": "вероятност за дъжд", "pl": "szansa na deszcz", "ro": "probabilitate de ploaie"},
    "mhLeyViento": {"es": "viento en km/h", "en": "wind in km/h", "fr": "vent en km/h", "de": "Wind in km/h", "it": "vento in km/h", "nl": "wind in km/u", "zh": "风速（公里/小时）", "zht": "風速（公里/小時）", "bg": "вятър в км/ч", "pl": "wiatr w km/h", "ro": "vânt în km/h"},
    "mhParteM": {"es": "Por la mañana", "en": "Morning", "fr": "Le matin", "de": "Vormittag", "it": "Mattina", "nl": "Ochtend", "zh": "上午", "zht": "上午", "bg": "Сутрин", "pl": "Rano", "ro": "Dimineața"},
    "mhParteT": {"es": "Por la tarde", "en": "Afternoon", "fr": "L’après-midi", "de": "Nachmittag", "it": "Pomeriggio", "nl": "Middag", "zh": "下午", "zht": "下午", "bg": "Следобед", "pl": "Po południu", "ro": "După-amiaza"},
    "mhParteN": {"es": "Por la noche", "en": "Evening", "fr": "Le soir", "de": "Abend", "it": "Sera", "nl": "Avond", "zh": "晚上", "zht": "晚上", "bg": "Вечер", "pl": "Wieczorem", "ro": "Seara"},
    "mhLluviaP": {"es": "lluvia {n} %", "en": "rain {n}%", "fr": "pluie {n} %", "de": "Regen {n} %", "it": "pioggia {n}%", "nl": "regen {n}%", "zh": "降雨 {n}%", "zht": "降雨 {n}%", "bg": "дъжд {n} %", "pl": "deszcz {n}%", "ro": "ploaie {n}%"},
    "mhOtraZona": {"es": "Añadir una zona", "en": "Add an area", "fr": "Ajouter une zone", "de": "Gegend hinzufügen", "it": "Aggiungere una zona", "nl": "Gebied toevoegen", "zh": "添加区域", "zht": "加入區域", "bg": "Добавяне на зона", "pl": "Dodaj rejon", "ro": "Adăugați o zonă"},
    "mhOtraZonaX": {"es": "Un municipio o donde esté", "en": "A municipality or where you are", "fr": "Une commune ou là où vous êtes", "de": "Eine Gemeinde oder Ihr Standort", "it": "Un comune o dove si trova", "nl": "Een gemeente of waar u bent", "zh": "某个市镇或您所在的位置", "zht": "某個市鎮或您所在的位置", "bg": "Община или където сте", "pl": "Gmina albo bieżąca lokalizacja", "ro": "O localitate sau unde vă aflați"},
    "mhZonaX": {"es": "Una de las seis zonas, cualquier municipio o donde esté.", "en": "One of the six areas, any municipality or where you are.", "fr": "L’une des six zones, n’importe quelle commune ou là où vous êtes.", "de": "Eine der sechs Gegenden, jede Gemeinde oder Ihr Standort.", "it": "Una delle sei zone, qualsiasi comune o dove si trova.", "nl": "Een van de zes gebieden, elke gemeente of waar u bent.", "zh": "六个区域之一、任一市镇或您所在的位置。", "zht": "六個區域之一、任一市鎮或您所在的位置。", "bg": "Една от шестте зони, която и да е община или мястото, където сте.", "pl": "Jeden z sześciu rejonów, dowolna gmina albo bieżąca lokalizacja.", "ro": "Una dintre cele șase zone, orice localitate sau locul unde vă aflați."},
    "mhUbicSolo": {"es": "No se guarda ni sale del móvil", "en": "Not saved, and never leaves your phone", "fr": "Ni enregistrée ni transmise", "de": "Wird weder gespeichert noch gesendet", "it": "Non si salva e non esce dal telefono", "nl": "Wordt niet bewaard of verstuurd", "zh": "不保存，也不会离开手机", "zht": "不儲存，也不會離開手機", "bg": "Не се пази и не излиза от телефона", "pl": "Bez zapisywania i bez wysyłania", "ro": "Nu se salvează și nu iese din telefon"},
    "mhZonasT": {"es": "Las seis zonas", "en": "The six areas", "fr": "Les six zones", "de": "Die sechs Gegenden", "it": "Le sei zone", "nl": "De zes gebieden", "zh": "六个区域", "zht": "六個區域", "bg": "Шестте зони", "pl": "Sześć rejonów", "ro": "Cele șase zone"},
    "mhMunicipios": {"es": "Los municipios", "en": "The municipalities", "fr": "Les communes", "de": "Die Gemeinden", "it": "I comuni", "nl": "De gemeenten", "zh": "各市镇", "zht": "各市鎮", "bg": "Общините", "pl": "Gminy", "ro": "Localitățile"},
    "mhSolT": {"es": "Buscar el sol", "en": "Find the sun", "fr": "Chercher le soleil", "de": "Die Sonne suchen", "it": "Cercare il sole", "nl": "De zon zoeken", "zh": "寻找阳光", "zht": "尋找陽光", "bg": "Търсене на слънце", "pl": "Szukaj słońca", "ro": "Căutați soarele"},
    "mhSolX": {"es": "Compare las zonas en las mismas horas.", "en": "Compare the areas over the same hours.", "fr": "Comparez les zones aux mêmes heures.", "de": "Vergleichen Sie die Gegenden zur gleichen Zeit.", "it": "Confronti le zone nelle stesse ore.", "nl": "Vergelijk de gebieden op dezelfde uren.", "zh": "比较各区域同一时段的天气。", "zht": "比較各區域同一時段的天氣。", "bg": "Сравнете зоните за едни и същи часове.", "pl": "Porównanie rejonów o tej samej porze.", "ro": "Comparați zonele la aceleași ore."},
    "mhSolEn": {"es": "El mejor sol: {z}.", "en": "The best sun: {z}.", "fr": "Le meilleur soleil : {z}.", "de": "Die beste Sonne: {z}.", "it": "Il sole migliore: {z}.", "nl": "De beste zon: {z}.", "zh": "阳光最好的地方：{z}。", "zht": "陽光最好的地方：{z}。", "bg": "Най-доброто слънце: {z}.", "pl": "Najlepsze słońce: {z}.", "ro": "Cel mai mult soare: {z}."},
    "mhSolNinguna": {"es": "En esas horas hay nubes en todas las zonas.", "en": "There are clouds in every area at that time.", "fr": "À ces heures-là, il y a des nuages partout.", "de": "Zu dieser Zeit ist es überall bewölkt.", "it": "In quelle ore ci sono nuvole in tutte le zone.", "nl": "Op die uren is het overal bewolkt.", "zh": "该时段各区域都有云。", "zht": "該時段各區域都有雲。", "bg": "В тези часове навсякъде има облаци.", "pl": "O tej porze wszędzie są chmury.", "ro": "La acele ore sunt nori în toate zonele."},
    "mhMejor": {"es": "La mejor", "en": "Best", "fr": "La meilleure", "de": "Am besten", "it": "La migliore", "nl": "Beste", "zh": "最佳", "zht": "最佳", "bg": "Най-добра", "pl": "Najlepszy", "ro": "Cea mai bună"},
    "mhSinPrev": {"es": "Sin previsión ahora", "en": "No forecast right now", "fr": "Sans prévision pour l’instant", "de": "Derzeit keine Vorhersage", "it": "Senza previsione per ora", "nl": "Nu geen verwachting", "zh": "暂无预报", "zht": "暫無預報", "bg": "Без прогноза в момента", "pl": "Brak prognozy", "ro": "Fără prognoză acum"},
    "mhSinPrevZ": {"es": "Ahora no hay previsión para esta zona. Elija otra o pruebe dentro de un rato.", "en": "There’s no forecast for this area right now. Choose another or try again in a while.", "fr": "Pas de prévision pour cette zone pour l’instant. Choisissez-en une autre ou réessayez dans un moment.", "de": "Für diese Gegend gibt es derzeit keine Vorhersage. Wählen Sie eine andere oder versuchen Sie es später noch einmal.", "it": "Al momento non c’è una previsione per questa zona. Ne scelga un’altra o riprovi tra un po’.", "nl": "Er is nu geen verwachting voor dit gebied. Kies een ander gebied of probeer het straks opnieuw.", "zh": "该区域暂无预报。请选择其他区域，或稍后再试。", "zht": "該區域暫無預報。請選擇其他區域，或稍後再試。", "bg": "В момента няма прогноза за тази зона. Изберете друга или опитайте след малко.", "pl": "Brak teraz prognozy dla tego rejonu. Można wybrać inny albo spróbować za chwilę.", "ro": "Acum nu există prognoză pentru această zonă. Alegeți alta sau încercați din nou peste puțin timp."},
    "mhPuesta": {"es": "Puesta de sol", "en": "Sunset", "fr": "Coucher de soleil", "de": "Sonnenuntergang", "it": "Tramonto", "nl": "Zonsondergang", "zh": "日落", "zht": "日落", "bg": "Залез", "pl": "Zachód słońca", "ro": "Apus"},
    "mhPuestaX": {"es": "Puesta de sol: {h}. Buenos sitios para verla:", "en": "Sunset: {h}. Good places to watch it:", "fr": "Coucher de soleil : {h}. De bons endroits pour le voir :", "de": "Sonnenuntergang: {h}. Gute Orte dafür:", "it": "Tramonto: {h}. Buoni posti per vederlo:", "nl": "Zonsondergang: {h}. Goede plekken om die te zien:", "zh": "日落：{h}。观赏日落的好地方：", "zht": "日落：{h}。觀賞日落的好地方：", "bg": "Залез: {h}. Добри места за гледане:", "pl": "Zachód słońca: {h}. Dobre miejsca do oglądania:", "ro": "Apus: {h}. Locuri bune pentru a-l vedea:"},
    "mhComoSe": {"es": "Cómo se compara", "en": "How it’s compared", "fr": "Comment on compare", "de": "So wird verglichen", "it": "Come si confronta", "nl": "Zo wordt vergeleken", "zh": "如何比较", "zht": "如何比較", "bg": "Как се сравнява", "pl": "Jak porównujemy", "ro": "Cum se compară"},
    "mhComoSeX": {"es": "Grados, nubes, lluvia y viento", "en": "Temperature, cloud, rain and wind", "fr": "Température, nuages, pluie et vent", "de": "Temperatur, Wolken, Regen und Wind", "it": "Gradi, nuvole, pioggia e vento", "nl": "Temperatuur, wolken, regen en wind", "zh": "气温、云量、降雨和风", "zht": "氣溫、雲量、降雨和風", "bg": "Градуси, облаци, дъжд и вятър", "pl": "Temperatura, chmury, deszcz i wiatr", "ro": "Temperatură, nori, ploaie și vânt"},
    "mhComoSe1": {"es": "Todas las zonas se comparan en las mismas horas, en hora de Canarias.", "en": "All the areas are compared over the same hours, in Canary Islands time.", "fr": "Toutes les zones sont comparées aux mêmes heures, à l’heure des Canaries.", "de": "Alle Gegenden werden zur gleichen Zeit verglichen, nach kanarischer Zeit.", "it": "Tutte le zone si confrontano nelle stesse ore, ora delle Canarie.", "nl": "Alle gebieden worden op dezelfde uren vergeleken, in Canarische tijd.", "zh": "所有区域按加那利时间的同一时段比较。", "zht": "所有區域依加那利時間的同一時段比較。", "bg": "Всички зони се сравняват за едни и същи часове, в канарско време.", "pl": "Wszystkie rejony porównujemy o tej samej porze, według czasu kanaryjskiego.", "ro": "Toate zonele se compară la aceleași ore, ora Canarelor."},
    "mhComoSe2": {"es": "Va delante la zona con más grados y menos nubes. La lluvia, la niebla y el viento fuerte restan.", "en": "The warmest area with the least cloud comes first. Rain, fog and strong wind count against it.", "fr": "La zone la plus chaude et la moins nuageuse passe devant. La pluie, le brouillard et le vent fort font perdre des points.", "de": "Vorn steht die Gegend mit der höchsten Temperatur und den wenigsten Wolken. Regen, Nebel und starker Wind geben Abzug.", "it": "Viene prima la zona con più gradi e meno nuvole. Pioggia, nebbia e vento forte tolgono punti.", "nl": "Vooraan staat het warmste gebied met de minste wolken. Regen, mist en harde wind kosten punten.", "zh": "气温最高、云最少的区域排在前面。降雨、雾和强风会扣分。", "zht": "氣溫最高、雲最少的區域排在前面。降雨、霧和強風會扣分。", "bg": "Отпред е зоната с повече градуси и по-малко облаци. Дъждът, мъглата и силният вятър отнемат точки.", "pl": "Na czele jest rejon najcieplejszy i z najmniejszą ilością chmur. Deszcz, mgła i silny wiatr odejmują punkty.", "ro": "În față este zona cu mai multe grade și mai puțini nori. Ploaia, ceața și vântul puternic scad punctajul."},
    "mhVerZonas": {"es": "Ver las zonas en el mapa", "en": "See the areas on the map", "fr": "Voir les zones sur la carte", "de": "Gegenden auf der Karte", "it": "Vedere le zone sulla mappa", "nl": "Gebieden op de kaart", "zh": "在地图上查看区域", "zht": "在地圖上查看區域", "bg": "Вижте зоните на картата", "pl": "Pokaż rejony na mapie", "ro": "Vedeți zonele pe hartă"},
    "mhMarT": {"es": "El mar", "en": "The sea", "fr": "La mer", "de": "Das Meer", "it": "Il mare", "nl": "De zee", "zh": "海况", "zht": "海況", "bg": "Морето", "pl": "Morze", "ro": "Marea"},
    "mhMarX": {"es": "Cómo está el mar en cada costa.", "en": "What the sea is like on each coast.", "fr": "L’état de la mer sur chaque côte.", "de": "Wie das Meer an jeder Küste ist.", "it": "Com’è il mare su ogni costa.", "nl": "Hoe de zee is aan elke kust.", "zh": "各海岸的海况。", "zht": "各海岸的海況。", "bg": "Какво е морето на всеки бряг.", "pl": "Jakie jest morze na każdym wybrzeżu.", "ro": "Cum e marea pe fiecare coastă."},
    "mhSinLectura": {"es": "Sin lectura de esta costa", "en": "No reading for this coast", "fr": "Pas de relevé pour cette côte", "de": "Kein Wert für diese Küste", "it": "Nessun dato per questa costa", "nl": "Geen meting voor deze kust", "zh": "该海岸暂无数据", "zht": "該海岸暫無資料", "bg": "Няма данни за този бряг", "pl": "Brak danych dla tego wybrzeża", "ro": "Fără date pentru această coastă"},
    "mhOlas": {"es": "de ola", "en": "waves", "fr": "de vagues", "de": "Wellen", "it": "di onda", "nl": "golven", "zh": "浪高", "zht": "浪高", "bg": "вълни", "pl": "fale", "ro": "valuri"},
    "mhCadaS": {"es": "cada {s}", "en": "every {s}", "fr": "toutes les {s}", "de": "alle {s}", "it": "ogni {s}", "nl": "elke {s}", "zh": "每 {s}", "zht": "每 {s}", "bg": "на всеки {s}", "pl": "co {s}", "ro": "la fiecare {s}"},
    "mhMarHoy": {"es": "Las olas de hoy", "en": "Today’s waves", "fr": "Les vagues du jour", "de": "Die Wellen heute", "it": "Le onde di oggi", "nl": "De golven van vandaag", "zh": "今日海浪", "zht": "今日海浪", "bg": "Вълните днес", "pl": "Dzisiejsze fale", "ro": "Valurile de azi"},
    "mhMarLey": {"es": "Altura de la ola en metros, cada dos horas.", "en": "Wave height in metres, every two hours.", "fr": "Hauteur des vagues en mètres, toutes les deux heures.", "de": "Wellenhöhe in Metern, alle zwei Stunden.", "it": "Altezza dell’onda in metri, ogni due ore.", "nl": "Golfhoogte in meters, om de twee uur.", "zh": "浪高（米），每两小时。", "zht": "浪高（公尺），每兩小時。", "bg": "Височина на вълната в метри, през два часа.", "pl": "Wysokość fali w metrach, co dwie godziny.", "ro": "Înălțimea valului în metri, din două în două ore."},
    "mhOleaje": {"es": "Oleaje y viento", "en": "Waves and wind", "fr": "Vagues et vent", "de": "Wellen und Wind", "it": "Onde e vento", "nl": "Golven en wind", "zh": "海浪与风", "zht": "海浪與風", "bg": "Вълни и вятър", "pl": "Fale i wiatr", "ro": "Valuri și vânt"},
    "mhOleajeX": {"es": "Las siete costas", "en": "The seven coasts", "fr": "Les sept côtes", "de": "Die sieben Küsten", "it": "Le sette coste", "nl": "De zeven kusten", "zh": "七处海岸", "zht": "七處海岸", "bg": "Седемте бряга", "pl": "Siedem wybrzeży", "ro": "Cele șapte coaste"},
    "mhBandera": {"es": "Banderas y baño", "en": "Flags and swimming", "fr": "Drapeaux et baignade", "de": "Flaggen und Baden", "it": "Bandiere e bagno", "nl": "Vlaggen en zwemmen", "zh": "旗帜与游泳", "zht": "旗幟與游泳", "bg": "Флагове и къпане", "pl": "Flagi i kąpiel", "ro": "Steaguri și baie"},
    "mhBanderaX": {"es": "Dónde bañarse hoy", "en": "Where to swim today", "fr": "Où se baigner aujourd’hui", "de": "Wo Sie heute baden können", "it": "Dove fare il bagno oggi", "nl": "Waar u vandaag kunt zwemmen", "zh": "今天去哪里游泳", "zht": "今天去哪裡游泳", "bg": "Къде да се къпете днес", "pl": "Gdzie się dziś kąpać", "ro": "Unde să faceți baie azi"},
    "mhParte": {"es": "Parte costero", "en": "Coastal forecast", "fr": "Bulletin côtier", "de": "Küstenbericht", "it": "Bollettino costiero", "nl": "Kustbericht", "zh": "沿海预报", "zht": "沿海預報", "bg": "Крайбрежен бюлетин", "pl": "Komunikat przybrzeżny", "ro": "Buletin de coastă"},
    "mhFuenteFecha": {"es": "Ver fuente y fecha", "en": "See source and date", "fr": "Voir la source et la date", "de": "Quelle und Datum ansehen", "it": "Vedere fonte e data", "nl": "Bron en datum bekijken", "zh": "查看来源和日期", "zht": "查看來源和日期", "bg": "Вижте източника и датата", "pl": "Źródło i data", "ro": "Vedeți sursa și data"},
    "mhParteX": {"es": "Las olas son la previsión de Open-Meteo para un punto de cada costa. El parte oficial es el de AEMET, escrito para la costa de Tenerife y La Gomera.", "en": "The waves are Open-Meteo’s forecast for one point on each coast. The official report is AEMET’s, written for the coast of Tenerife and La Gomera.", "fr": "Les vagues sont la prévision d’Open-Meteo pour un point de chaque côte. Le bulletin officiel est celui de l’AEMET, rédigé pour la côte de Tenerife et de La Gomera.", "de": "Die Wellen sind die Vorhersage von Open-Meteo für einen Punkt an jeder Küste. Den amtlichen Bericht gibt die AEMET für die Küste von Teneriffa und La Gomera heraus.", "it": "Le onde sono la previsione di Open-Meteo per un punto di ogni costa. Il bollettino ufficiale è quello dell’AEMET, scritto per la costa di Tenerife e La Gomera.", "nl": "De golven zijn de verwachting van Open-Meteo voor één punt per kust. Het officiële bericht is dat van AEMET, geschreven voor de kust van Tenerife en La Gomera.", "zh": "海浪数据是 Open-Meteo 对各海岸一个点的预报。官方预报由 AEMET 发布，涵盖特内里费和戈梅拉岛沿海。", "zht": "海浪資料是 Open-Meteo 對各海岸一個點的預報。官方預報由 AEMET 發布，涵蓋特內里費和戈梅拉島沿海。", "bg": "Вълните са прогноза на Open-Meteo за една точка от всеки бряг. Официалният бюлетин е на AEMET и е за брега на Тенерифе и Ла Гомера.", "pl": "Fale to prognoza Open-Meteo dla jednego punktu na każdym wybrzeżu. Oficjalny komunikat wydaje AEMET dla wybrzeża Teneryfy i La Gomery.", "ro": "Valurile sunt prognoza Open-Meteo pentru câte un punct de pe fiecare coastă. Buletinul oficial este cel al AEMET, scris pentru coasta insulelor Tenerife și La Gomera."},
    "mhParteAemet": {"es": "Parte costero de AEMET", "en": "AEMET coastal forecast", "fr": "Bulletin côtier de l’AEMET", "de": "Küstenbericht der AEMET", "it": "Bollettino costiero dell’AEMET", "nl": "Kustbericht van AEMET", "zh": "AEMET 沿海预报", "zht": "AEMET 沿海預報", "bg": "Крайбрежен бюлетин на AEMET", "pl": "Komunikat przybrzeżny AEMET", "ro": "Buletinul de coastă AEMET"},
    "mhParteOficial": {"es": "Consultar el parte oficial", "en": "See the official forecast", "fr": "Voir le bulletin officiel", "de": "Amtlichen Bericht ansehen", "it": "Vedere il bollettino ufficiale", "nl": "Officieel bericht bekijken", "zh": "查看官方预报", "zht": "查看官方預報", "bg": "Официалният бюлетин", "pl": "Zobacz oficjalny komunikat", "ro": "Vedeți buletinul oficial"},
    "mhCostasX": {"es": "De la más tranquila a la más movida.", "en": "From the calmest to the roughest.", "fr": "De la plus calme à la plus agitée.", "de": "Von der ruhigsten zur bewegtesten.", "it": "Dalla più calma alla più mossa.", "nl": "Van de rustigste tot de ruigste.", "zh": "从最平静到浪最大排列。", "zht": "從最平靜到浪最大排列。", "bg": "От най-спокойния до най-бурния бряг.", "pl": "Od najspokojniejszego do najbardziej wzburzonego.", "ro": "De la cea mai liniștită la cea mai agitată."},
    "mhVientoEn": {"es": "viento {v} ({z})", "en": "wind {v} ({z})", "fr": "vent {v} ({z})", "de": "Wind {v} ({z})", "it": "vento {v} ({z})", "nl": "wind {v} ({z})", "zh": "风 {v}（{z}）", "zht": "風 {v}（{z}）", "bg": "вятър {v} ({z})", "pl": "wiatr {v} ({z})", "ro": "vânt {v} ({z})"},
    "mhCostasSin": {"es": "Sin lectura ahora: {p}.", "en": "No reading right now: {p}.", "fr": "Sans relevé pour l’instant : {p}.", "de": "Derzeit ohne Wert: {p}.", "it": "Senza dati per ora: {p}.", "nl": "Nu geen meting: {p}.", "zh": "暂无数据：{p}。", "zht": "暫無資料：{p}。", "bg": "Без данни в момента: {p}.", "pl": "Brak danych: {p}.", "ro": "Fără date acum: {p}."},
    "mhVerCostas": {"es": "Ver las costas en el mapa", "en": "See the coasts on the map", "fr": "Voir les côtes sur la carte", "de": "Küsten auf der Karte", "it": "Vedere le coste sulla mappa", "nl": "Kusten op de kaart", "zh": "在地图上查看海岸", "zht": "在地圖上查看海岸", "bg": "Вижте бреговете на картата", "pl": "Pokaż wybrzeża na mapie", "ro": "Vedeți coastele pe hartă"},
    "mhPlayasX": {"es": "Lo que dice cada bandera y dónde está mejor el mar ahora.", "en": "What each flag means and where the sea is best right now.", "fr": "Ce que dit chaque drapeau et où la mer est la meilleure en ce moment.", "de": "Was jede Flagge bedeutet und wo das Meer gerade am besten ist.", "it": "Che cosa dice ogni bandiera e dove il mare è migliore adesso.", "nl": "Wat elke vlag betekent en waar de zee nu het best is.", "zh": "每种旗帜的含义，以及现在海况最好的地方。", "zht": "每種旗幟的含義，以及現在海況最好的地方。", "bg": "Какво означава всеки флаг и къде морето е най-добро сега.", "pl": "Co oznacza każda flaga i gdzie morze jest teraz najlepsze.", "ro": "Ce spune fiecare steag și unde e marea cea mai bună acum."},
    "mhSegPlayaX": {"es": "La guía del SOS", "en": "The SOS guide", "fr": "Le guide du SOS", "de": "Der SOS-Ratgeber", "it": "La guida del SOS", "nl": "De SOS-gids", "zh": "SOS 指南", "zht": "SOS 指南", "bg": "Наръчникът в SOS", "pl": "Poradnik SOS", "ro": "Ghidul SOS"},
    "mhVerPlayas": {"es": "Ver las playas en el mapa", "en": "See the beaches on the map", "fr": "Voir les plages sur la carte", "de": "Strände auf der Karte", "it": "Vedere le spiagge sulla mappa", "nl": "Stranden op de kaart", "zh": "在地图上查看海滩", "zht": "在地圖上查看海灘", "bg": "Вижте плажовете на картата", "pl": "Pokaż plaże na mapie", "ro": "Vedeți plajele pe hartă"},
    "mhAvisosT": {"es": "Avisos oficiales", "en": "Official warnings", "fr": "Alertes officielles", "de": "Amtliche Warnungen", "it": "Allerte ufficiali", "nl": "Officiële waarschuwingen", "zh": "官方预警", "zht": "官方預警", "bg": "Официални предупреждения", "pl": "Oficjalne ostrzeżenia", "ro": "Avertizări oficiale"},
    "mhHayAvisos": {"es": "Hay {n} aviso de AEMET. Toque su zona para leerlo.|Hay {n} avisos de AEMET. Toque una zona para leerlos.", "en": "There’s {n} AEMET warning. Tap its area to read it.|There are {n} AEMET warnings. Tap an area to read them.", "fr": "{n} alerte de l’AEMET. Touchez sa zone pour la lire.|{n} alertes de l’AEMET. Touchez une zone pour les lire.", "de": "Es gibt {n} AEMET-Warnung. Tippen Sie auf ihre Zone, um sie zu lesen.|Es gibt {n} AEMET-Warnungen. Tippen Sie auf eine Zone, um sie zu lesen.", "it": "C’è {n} allerta AEMET. Tocchi la zona per leggerla.|Ci sono {n} allerte AEMET. Tocchi una zona per leggerle.", "nl": "Er is {n} AEMET-waarschuwing. Tik op de zone om die te lezen.|Er zijn {n} AEMET-waarschuwingen. Tik op een zone om ze te lezen.", "zh": "AEMET 有 {n} 条预警。点按区域查看。", "zht": "AEMET 有 {n} 則預警。點按區域查看。", "bg": "Има {n} предупреждение на AEMET. Докоснете зоната, за да го прочетете.|Има {n} предупреждения на AEMET. Докоснете зона, за да ги прочетете.", "pl": "Jest {n} ostrzeżenie AEMET. Treść widać po dotknięciu rejonu.|Są {n} ostrzeżenia AEMET. Treść widać po dotknięciu rejonu.|Jest {n} ostrzeżeń AEMET. Treść widać po dotknięciu rejonu.", "ro": "Există {n} avertizare AEMET. Atingeți zona pentru a o citi.|Există {n} avertizări AEMET. Atingeți o zonă pentru a le citi.|Există {n} de avertizări AEMET. Atingeți o zonă pentru a le citi."},
    "mhNoSabemos": {"es": "No sabemos si hay algo nuevo: mírelo en la web oficial.", "en": "We can’t tell if there’s anything new: check the official website.", "fr": "Nous ne savons pas s’il y a du nouveau : consultez le site officiel.", "de": "Wir wissen nicht, ob es etwas Neues gibt: Sehen Sie auf der offiziellen Website nach.", "it": "Non sappiamo se ci sono novità: controlli sul sito ufficiale.", "nl": "We weten niet of er iets nieuws is: kijk op de officiële website.", "zh": "我们无法确认是否有新消息，请查看官方网站。", "zht": "我們無法確認是否有新消息，請查看官方網站。", "bg": "Не знаем дали има нещо ново: вижте официалния сайт.", "pl": "Nie wiemy, czy jest coś nowego: najlepiej sprawdzić na oficjalnej stronie.", "ro": "Nu știm dacă este ceva nou: verificați pe site-ul oficial."},
    "mhSinAv": {"es": "Sin avisos", "en": "No warnings", "fr": "Aucune alerte", "de": "Keine Warnungen", "it": "Nessuna allerta", "nl": "Geen waarschuwingen", "zh": "无预警", "zht": "無預警", "bg": "Без предупреждения", "pl": "Brak ostrzeżeń", "ro": "Fără avertizări"},
    "mhSinAvZona": {"es": "AEMET no tiene avisos para esta zona: {z}.", "en": "AEMET has no warnings for this area: {z}.", "fr": "L’AEMET n’a aucune alerte pour cette zone : {z}.", "de": "Die AEMET hat für diese Zone keine Warnung: {z}.", "it": "L’AEMET non ha allerte per questa zona: {z}.", "nl": "AEMET heeft geen waarschuwingen voor deze zone: {z}.", "zh": "AEMET 对该区域没有预警：{z}。", "zht": "AEMET 對該區域沒有預警：{z}。", "bg": "AEMET няма предупреждения за тази зона: {z}.", "pl": "AEMET nie ma ostrzeżeń dla tego rejonu: {z}.", "ro": "AEMET nu are avertizări pentru această zonă: {z}."},
    "mhToqueZona": {"es": "Toque una zona", "en": "Tap an area", "fr": "Touchez une zone", "de": "Auf eine Zone tippen", "it": "Tocchi una zona", "nl": "Tik op een zone", "zh": "点按一个区域", "zht": "點按一個區域", "bg": "Докоснете зона", "pl": "Można dotknąć rejonu", "ro": "Atingeți o zonă"},
    "mhTiempoCosta": {"es": "Tiempo y costa", "en": "Weather and coast", "fr": "Météo et côte", "de": "Wetter und Küste", "it": "Meteo e costa", "nl": "Weer en kust", "zh": "天气与沿海", "zht": "天氣與沿海", "bg": "Време и крайбрежие", "pl": "Pogoda i wybrzeże", "ro": "Vreme și coastă"},
    "mhNAvisos": {"es": "{n} aviso|{n} avisos", "en": "{n} warning|{n} warnings", "fr": "{n} alerte|{n} alertes", "de": "{n} Warnung|{n} Warnungen", "it": "{n} allerta|{n} allerte", "nl": "{n} waarschuwing|{n} waarschuwingen", "zh": "{n} 条预警", "zht": "{n} 則預警", "bg": "{n} предупреждение|{n} предупреждения", "pl": "{n} ostrzeżenie|{n} ostrzeżenia|{n} ostrzeżeń", "ro": "{n} avertizare|{n} avertizări|{n} de avertizări"},
    "mhProteccion": {"es": "Protección Civil", "en": "Civil Protection", "fr": "Protection civile", "de": "Zivilschutz", "it": "Protezione civile", "nl": "Civiele bescherming", "zh": "民防", "zht": "民防", "bg": "Гражданска защита", "pl": "Ochrona cywilna", "ro": "Protecția civilă"},
    "mhNAlertas": {"es": "{n} alerta en {h}|{n} alertas en {h}", "en": "{n} alert in {h}|{n} alerts in {h}", "fr": "{n} alerte en {h}|{n} alertes en {h}", "de": "{n} Meldung in {h}|{n} Meldungen in {h}", "it": "{n} avviso in {h}|{n} avvisi in {h}", "nl": "{n} melding in {h}|{n} meldingen in {h}", "zh": "{h}内 {n} 条", "zht": "{h}內 {n} 則", "bg": "{n} сигнал за {h}|{n} сигнала за {h}", "pl": "{n} alert w {h}|{n} alerty w {h}|{n} alertów w {h}", "ro": "{n} alertă în {h}|{n} alerte în {h}|{n} de alerte în {h}"},
    "mhEn48": {"es": "48 h", "en": "48 h", "fr": "48 h", "de": "48 Std.", "it": "48 ore", "nl": "48 uur", "zh": "48 小时", "zht": "48 小時", "bg": "48 ч", "pl": "48 h", "ro": "48 de ore"},
    "mhNinguna48": {"es": "Ninguna en 48 h", "en": "None in 48 h", "fr": "Aucune en 48 h", "de": "Keine in 48 Std.", "it": "Nessuno in 48 ore", "nl": "Geen in 48 uur", "zh": "48 小时内没有", "zht": "48 小時內沒有", "bg": "Няма за 48 ч", "pl": "Brak w ciągu 48 h", "ro": "Niciuna în 48 de ore"},
    "mhGobierno": {"es": "Gobierno de Canarias", "en": "Government of the Canary Islands", "fr": "Gouvernement des Canaries", "de": "Regierung der Kanaren", "it": "Governo delle Canarie", "nl": "Regering van de Canarische Eilanden", "zh": "加那利群岛政府", "zht": "加那利群島政府", "bg": "Правителство на Канарските острови", "pl": "Rząd Wysp Kanaryjskich", "ro": "Guvernul Insulelor Canare"},
    "mhVolcan": {"es": "Volcán y terremotos", "en": "Volcano and earthquakes", "fr": "Volcan et séismes", "de": "Vulkan und Erdbeben", "it": "Vulcano e terremoti", "nl": "Vulkaan en aardbevingen", "zh": "火山和地震", "zht": "火山和地震", "bg": "Вулкан и земетресения", "pl": "Wulkan i trzęsienia ziemi", "ro": "Vulcan și cutremure"},
    "mhSemaforo": {"es": "Semáforo: {c}", "en": "Traffic light: {c}", "fr": "Feu : {c}", "de": "Ampel: {c}", "it": "Semaforo: {c}", "nl": "Stoplicht: {c}", "zh": "信号灯：{c}", "zht": "信號燈：{c}", "bg": "Светофар: {c}", "pl": "Sygnalizacja: {c}", "ro": "Semafor: {c}"},
    "mhVolcanX": {"es": "Fíjese en la hora y en quién publica cada dato.", "en": "Check the time and who publishes each figure.", "fr": "Regardez l’heure et qui publie chaque donnée.", "de": "Achten Sie auf die Uhrzeit und darauf, wer jede Angabe veröffentlicht.", "it": "Guardi l’ora e chi pubblica ogni dato.", "nl": "Let op het tijdstip en op wie elk gegeven publiceert.", "zh": "请留意每项数据的时间和发布机构。", "zht": "請留意每項資料的時間和發布機構。", "bg": "Обърнете внимание на часа и на това кой публикува данните.", "pl": "Ważna jest godzina i to, kto publikuje dane.", "ro": "Verificați ora și cine publică fiecare informație."},
    "mhSinLecturaT": {"es": "Lectura no disponible", "en": "No reading available", "fr": "Données indisponibles", "de": "Keine Messwerte verfügbar", "it": "Dati non disponibili", "nl": "Geen gegevens beschikbaar", "zh": "暂无读数", "zht": "暫無讀數", "bg": "Няма налични данни", "pl": "Brak odczytu", "ro": "Date indisponibile"},
    "mhSinLecturaX": {"es": "Sin datos recientes no se puede saber cómo está la isla. Mire las fuentes oficiales.", "en": "Without recent data there is no way to know how the island is. Check the official sources.", "fr": "Sans données récentes, on ne peut pas savoir où en est l’île. Consultez les sources officielles.", "de": "Ohne aktuelle Daten lässt sich nicht sagen, wie es um die Insel steht. Sehen Sie in den offiziellen Quellen nach.", "it": "Senza dati recenti non si può sapere come sta l’isola. Guardi le fonti ufficiali.", "nl": "Zonder recente gegevens is niet te zeggen hoe het met het eiland gaat. Kijk bij de officiële bronnen.", "zh": "没有最新数据，无法判断岛上的情况。请查看官方来源。", "zht": "沒有最新資料，無法判斷島上的情況。請查看官方來源。", "bg": "Без скорошни данни не може да се знае какво е положението на острова. Вижте официалните източници.", "pl": "Bez świeżych danych nie wiadomo, jaka jest sytuacja na wyspie. Trzeba sprawdzić oficjalne źródła.", "ro": "Fără date recente nu se poate ști cum este insula. Verificați sursele oficiale."},
    "mhMapaSis": {"es": "Terremotos de los últimos 10 días. El tamaño, según la magnitud.", "en": "Earthquakes in the last 10 days. Size shows magnitude.", "fr": "Séismes des 10 derniers jours. La taille indique la magnitude.", "de": "Erdbeben der letzten 10 Tage. Die Größe zeigt die Magnitude.", "it": "Terremoti degli ultimi 10 giorni. La dimensione indica la magnitudo.", "nl": "Aardbevingen van de laatste 10 dagen. De grootte geeft de magnitude aan.", "zh": "最近 10 天的地震。圆圈大小表示震级。", "zht": "最近 10 天的地震。圓圈大小表示規模。", "bg": "Земетресения от последните 10 дни. Размерът показва магнитуда.", "pl": "Trzęsienia ziemi z ostatnich 10 dni. Wielkość koła oznacza magnitudę.", "ro": "Cutremure din ultimele 10 zile. Mărimea cercului arată magnitudinea."},
    "mhPoblacion": {"es": "Avisos a la población", "en": "Warnings to the public", "fr": "Alertes à la population", "de": "Warnungen an die Bevölkerung", "it": "Avvisi alla popolazione", "nl": "Waarschuwingen aan de bevolking", "zh": "向公众发布的警报", "zht": "向民眾發布的警報", "bg": "Предупреждения към населението", "pl": "Ostrzeżenia dla ludności", "ro": "Avertizări pentru populație"},
    "mhFuentes": {"es": "Consultar fuentes", "en": "See the sources", "fr": "Consulter les sources", "de": "Quellen ansehen", "it": "Consultare le fonti", "nl": "Bronnen raadplegen", "zh": "查看来源", "zht": "查看來源", "bg": "Вижте източниците", "pl": "Zobacz źródła", "ro": "Consultați sursele"},
    "mhAvisosZona": {"es": "Consultar avisos de zona", "en": "See warnings by area", "fr": "Voir les alertes par zone", "de": "Warnungen nach Zone", "it": "Vedere le allerte di zona", "nl": "Waarschuwingen per zone", "zh": "查看区域预警", "zht": "查看區域預警", "bg": "Предупреждения по зони", "pl": "Ostrzeżenia dla rejonu", "ro": "Avertizări pe zone"},
    "mhAvisoT": {"es": "Aviso de zona", "en": "Area warning", "fr": "Alerte de zone", "de": "Zonenwarnung", "it": "Allerta di zona", "nl": "Waarschuwing per zone", "zh": "区域预警", "zht": "區域預警", "bg": "Предупреждение за зона", "pl": "Ostrzeżenie dla rejonu", "ro": "Avertizare de zonă"},
    "mhAvisoX": {"es": "Compruebe la hora de la consulta antes de fiarse.", "en": "Check when it was last read before relying on it.", "fr": "Vérifiez l’heure de la consultation avant de vous y fier.", "de": "Prüfen Sie den Zeitpunkt der Abfrage, bevor Sie sich darauf verlassen.", "it": "Controlli l’ora della consultazione prima di fidarsi.", "nl": "Controleer het tijdstip voordat u erop vertrouwt.", "zh": "参考前请先查看查询时间。", "zht": "參考前請先查看查詢時間。", "bg": "Проверете часа на справката, преди да разчитате на нея.", "pl": "Przed skorzystaniem warto sprawdzić godzinę odczytu.", "ro": "Verificați ora consultării înainte de a vă baza pe ea."},
    "mhHoraConsulta": {"es": "Hora de la consulta", "en": "Time last read", "fr": "Heure de la consultation", "de": "Zeitpunkt der Abfrage", "it": "Ora della consultazione", "nl": "Tijdstip van de controle", "zh": "查询时间", "zht": "查詢時間", "bg": "Час на справката", "pl": "Godzina odczytu", "ro": "Ora consultării"},
    "mhHoraConsultaX": {"es": "Es la hora a la que se leyeron los avisos en AEMET. Si pasan más de seis horas sin poder leerlos, la app ya no dice «sin avisos».", "en": "This is when the warnings were last read from AEMET. If more than six hours go by without being able to read them, the app no longer says “no warnings”.", "fr": "C’est l’heure à laquelle les alertes ont été lues auprès de l’AEMET. Si plus de six heures passent sans pouvoir les lire, l’app ne dit plus « aucune alerte ».", "de": "Zu diesem Zeitpunkt wurden die Warnungen bei der AEMET gelesen. Vergehen mehr als sechs Stunden ohne neue Abfrage, zeigt die App nicht mehr „keine Warnungen“ an.", "it": "È l’ora in cui sono state lette le allerte dell’AEMET. Se passano più di sei ore senza poterle leggere, l’app non dice più «nessuna allerta».", "nl": "Dit is het tijdstip waarop de waarschuwingen bij AEMET zijn gelezen. Lukt dat langer dan zes uur niet, dan zegt de app niet meer “geen waarschuwingen”.", "zh": "这是从 AEMET 读取预警的时间。若超过六小时无法读取，应用将不再显示“无预警”。", "zht": "這是從 AEMET 讀取預警的時間。若超過六小時無法讀取，應用程式將不再顯示「無預警」。", "bg": "Това е часът, в който са прочетени предупрежденията на AEMET. Ако минат повече от шест часа без нова проверка, приложението вече не казва „без предупреждения“.", "pl": "To godzina odczytu ostrzeżeń z AEMET. Jeśli przez ponad sześć godzin nie uda się ich odczytać, aplikacja przestaje podawać „brak ostrzeżeń”.", "ro": "Este ora la care au fost citite avertizările de la AEMET. Dacă trec peste șase ore fără să poată fi citite, aplicația nu mai spune „fără avertizări”."},
    "mhFuenteOriginal": {"es": "Fuente original", "en": "Original source", "fr": "Source d’origine", "de": "Originalquelle", "it": "Fonte originale", "nl": "Oorspronkelijke bron", "zh": "原始来源", "zht": "原始來源", "bg": "Оригинален източник", "pl": "Źródło oryginalne", "ro": "Sursa originală"},
    "mhVolverConsultar": {"es": "Volver a consultar", "en": "Check again", "fr": "Vérifier à nouveau", "de": "Erneut abfragen", "it": "Controllare di nuovo", "nl": "Opnieuw controleren", "zh": "重新查询", "zht": "重新查詢", "bg": "Нова проверка", "pl": "Sprawdź ponownie", "ro": "Verificați din nou"},
    "mhVerGobierno": {"es": "Ver las alertas oficiales", "en": "See the official alerts", "fr": "Voir les alertes officielles", "de": "Amtliche Meldungen ansehen", "it": "Vedere gli avvisi ufficiali", "nl": "Officiële meldingen bekijken", "zh": "查看官方警报", "zht": "查看官方警報", "bg": "Официалните сигнали", "pl": "Zobacz oficjalne alerty", "ro": "Vedeți alertele oficiale"},
    "mhSosX": {"es": "Teléfonos y guías", "en": "Numbers and guides", "fr": "Numéros et guides", "de": "Nummern und Ratgeber", "it": "Numeri e guide", "nl": "Nummers en gidsen", "zh": "电话与指南", "zht": "電話與指南", "bg": "Телефони и наръчници", "pl": "Telefony i poradniki", "ro": "Telefoane și ghiduri"},
    "mhVerInvolcan": {"es": "Ver la web de INVOLCAN", "en": "See INVOLCAN’s website", "fr": "Voir le site d’INVOLCAN", "de": "Website von INVOLCAN", "it": "Vedere il sito di INVOLCAN", "nl": "Website van INVOLCAN", "zh": "查看 INVOLCAN 网站", "zht": "查看 INVOLCAN 網站", "bg": "Сайтът на INVOLCAN", "pl": "Strona INVOLCAN", "ro": "Site-ul INVOLCAN"},
    "mhQueHacer": {"es": "Qué hacer con cada color", "en": "What to do for each colour", "fr": "Que faire pour chaque couleur", "de": "Was bei jeder Farbe zu tun ist", "it": "Che cosa fare con ogni colore", "nl": "Wat te doen bij elke kleur", "zh": "每种颜色应如何应对", "zht": "每種顏色應如何因應", "bg": "Какво да правите при всеки цвят", "pl": "Co robić przy każdym kolorze", "ro": "Ce să faceți la fiecare culoare"},
    "mhVerIgn": {"es": "Terremotos en el IGN", "en": "Earthquakes at the IGN", "fr": "Séismes sur le site de l’IGN", "de": "Erdbeben beim IGN", "it": "Terremoti sull’IGN", "nl": "Aardbevingen bij het IGN", "zh": "IGN 地震信息", "zht": "IGN 地震資訊", "bg": "Земетресения в IGN", "pl": "Trzęsienia ziemi w IGN", "ro": "Cutremure la IGN"},
    "mhAntesT": {"es": "Antes de una visita", "en": "Before a visit", "fr": "Avant une visite", "de": "Vor einem Ausflug", "it": "Prima di una visita", "nl": "Voor een bezoek", "zh": "出行之前", "zht": "出行之前", "bg": "Преди посещение", "pl": "Przed wycieczką", "ro": "Înainte de o vizită"},
    "mhAntesX": {"es": "Elija a dónde va y mire esto antes de salir.", "en": "Choose where you’re going and check this before you leave.", "fr": "Choisissez où vous allez et vérifiez ceci avant de partir.", "de": "Wählen Sie Ihr Ziel und prüfen Sie das hier, bevor Sie losgehen.", "it": "Scelga dove va e controlli questo prima di partire.", "nl": "Kies waar u heen gaat en bekijk dit voordat u vertrekt.", "zh": "选择目的地，出发前先看看这些。", "zht": "選擇目的地，出發前先看看這些。", "bg": "Изберете къде отивате и вижте това, преди да тръгнете.", "pl": "Po wyborze celu warto to sprawdzić przed wyjściem.", "ro": "Alegeți unde mergeți și verificați asta înainte de plecare."},
    "mhMontana": {"es": "Montaña", "en": "Mountain", "fr": "Montagne", "de": "Berge", "it": "Montagna", "nl": "Bergen", "zh": "山区", "zht": "山區", "bg": "Планина", "pl": "Góry", "ro": "Munte"},
    "mhCosta": {"es": "Costa", "en": "Coast", "fr": "Côte", "de": "Küste", "it": "Costa", "nl": "Kust", "zh": "海岸", "zht": "海岸", "bg": "Крайбрежие", "pl": "Wybrzeże", "ro": "Coastă"},
    "mhAvisosAemet": {"es": "Avisos de AEMET", "en": "AEMET warnings", "fr": "Alertes de l’AEMET", "de": "AEMET-Warnungen", "it": "Allerte AEMET", "nl": "AEMET-waarschuwingen", "zh": "AEMET 预警", "zht": "AEMET 預警", "bg": "Предупреждения на AEMET", "pl": "Ostrzeżenia AEMET", "ro": "Avertizări AEMET"},
    "mhEnTeide": {"es": "En el Teide, ahora", "en": "On Teide, now", "fr": "Au Teide, maintenant", "de": "Auf dem Teide, jetzt", "it": "Sul Teide, ora", "nl": "Op de Teide, nu", "zh": "泰德峰现在", "zht": "泰德峰現在", "bg": "На Тейде, сега", "pl": "Na Teide, teraz", "ro": "Pe Teide, acum"},
    "mhLugaresAviso": {"es": "Lugares con aviso", "en": "Places with a notice", "fr": "Lieux avec un avis", "de": "Orte mit Hinweis", "it": "Luoghi con un avviso", "nl": "Plaatsen met een melding", "zh": "有提示的地点", "zht": "有提示的地點", "bg": "Места с предупреждение", "pl": "Miejsca z ostrzeżeniem", "ro": "Locuri cu avertizare"},
    "mhLugaresX": {"es": "Cerrados, con paso restringido o solo con reserva.", "en": "Closed, restricted or booking only.", "fr": "Fermés, d’accès restreint ou uniquement sur réservation.", "de": "Geschlossen, eingeschränkt zugänglich oder nur mit Buchung.", "it": "Chiusi, con accesso limitato o solo su prenotazione.", "nl": "Dicht, beperkt toegankelijk of alleen met reservering.", "zh": "已关闭、限制通行或仅限预约。", "zht": "已關閉、限制通行或僅限預約。", "bg": "Затворени, с ограничен достъп или само с резервация.", "pl": "Zamknięte, z ograniczonym wstępem albo tylko z rezerwacją.", "ro": "Închise, cu acces restricționat sau doar cu rezervare."},
    "mhSenderos": {"es": "Senderos y reservas", "en": "Trails and bookings", "fr": "Sentiers et réservations", "de": "Wanderwege und Buchungen", "it": "Sentieri e prenotazioni", "nl": "Paden en reserveringen", "zh": "步道与预约", "zht": "步道與預約", "bg": "Пътеки и резервации", "pl": "Szlaki i rezerwacje", "ro": "Trasee și rezervări"},
    "mhSenderosX": {"es": "Qué pide permiso y dónde se pide", "en": "What needs a permit and where to get it", "fr": "Ce qui demande une autorisation et où l’obtenir", "de": "Wofür Sie eine Genehmigung brauchen und wo es sie gibt", "it": "Che cosa richiede un permesso e dove si chiede", "nl": "Waarvoor u een vergunning nodig hebt en waar u die aanvraagt", "zh": "哪些需要许可、在哪里申请", "zht": "哪些需要許可、在哪裡申請", "bg": "За какво е нужно разрешение и къде се иска", "pl": "Co wymaga zezwolenia i gdzie je uzyskać", "ro": "Ce necesită permis și unde se cere"},
    "mhCarreteras": {"es": "Carreteras", "en": "Roads", "fr": "Routes", "de": "Straßen", "it": "Strade", "nl": "Wegen", "zh": "道路", "zht": "道路", "bg": "Пътища", "pl": "Drogi", "ro": "Drumuri"},
    "mhCarreterasX": {"es": "Comprobar el acceso", "en": "Check access", "fr": "Vérifier l’accès", "de": "Zufahrt prüfen", "it": "Controllare l’accesso", "nl": "Toegang controleren", "zh": "查看通行情况", "zht": "查看通行情況", "bg": "Проверка на достъпа", "pl": "Sprawdzenie dojazdu", "ro": "Verificați accesul"},
    "mhActCosta": {"es": "Actividades de costa", "en": "Coastal activities", "fr": "Activités côtières", "de": "Aktivitäten an der Küste", "it": "Attività sulla costa", "nl": "Activiteiten aan de kust", "zh": "海岸活动", "zht": "海岸活動", "bg": "Дейности край морето", "pl": "Atrakcje na wybrzeżu", "ro": "Activități pe coastă"},
    "mhActCostaX": {"es": "El mar y dónde bañarse", "en": "The sea and where to swim", "fr": "La mer et où se baigner", "de": "Das Meer und wo man baden kann", "it": "Il mare e dove fare il bagno", "nl": "De zee en waar u kunt zwemmen", "zh": "海况与游泳地点", "zht": "海況與游泳地點", "bg": "Морето и къде да се къпете", "pl": "Morze i miejsca do kąpieli", "ro": "Marea și unde să faceți baie"},
    "mhRevisar": {"es": "Revisar mi itinerario", "en": "Check my itinerary", "fr": "Vérifier mon itinéraire", "de": "Meinen Tagesplan prüfen", "it": "Controllare il mio itinerario", "nl": "Mijn route controleren", "zh": "检查我的行程", "zht": "檢查我的行程", "bg": "Проверка на маршрута ми", "pl": "Sprawdź moją trasę", "ro": "Verificați traseul meu"},
    "mhCarrX": {"es": "Los cortes largos que conocemos y dónde mirar lo de hoy.", "en": "The long-term closures we know of and where to check today’s.", "fr": "Les coupures de longue durée que nous connaissons et où voir celles du jour.", "de": "Die längeren Sperrungen, die wir kennen, und wo Sie die heutigen sehen.", "it": "Le chiusure lunghe che conosciamo e dove vedere quelle di oggi.", "nl": "De langdurige afsluitingen die we kennen en waar u die van vandaag vindt.", "zh": "我们已知的长期封路，以及在哪里查看当天情况。", "zht": "我們已知的長期封路，以及在哪裡查看當天情況。", "bg": "Дългите затваряния, които знаем, и къде да видите днешните.", "pl": "Znane nam długotrwałe zamknięcia i miejsce, gdzie sprawdzić dzisiejsze.", "ro": "Închiderile de lungă durată pe care le știm și unde le vedeți pe cele de azi."},
    "mhSinCortes": {"es": "Sin cortes largos", "en": "No long-term closures", "fr": "Aucune coupure de longue durée", "de": "Keine längeren Sperrungen", "it": "Nessuna chiusura lunga", "nl": "Geen langdurige afsluitingen", "zh": "无长期封路", "zht": "無長期封路", "bg": "Без дълги затваряния", "pl": "Brak długotrwałych zamknięć", "ro": "Fără închideri de lungă durată"},
    "mhSinCortesX": {"es": "No nos consta ninguna carretera cortada por mucho tiempo.", "en": "We know of no road closed for a long time.", "fr": "Nous ne connaissons aucune route fermée pour longtemps.", "de": "Uns ist keine länger gesperrte Straße bekannt.", "it": "Non ci risulta nessuna strada chiusa a lungo.", "nl": "We kennen geen weg die langere tijd dicht is.", "zh": "据我们所知，没有长期封闭的道路。", "zht": "據我們所知，沒有長期封閉的道路。", "bg": "Не знаем за път, затворен за дълго.", "pl": "Nie wiemy o żadnej drodze zamkniętej na dłużej.", "ro": "Nu știm de niciun drum închis pentru mult timp."},
    "mhCortada": {"es": "Carretera cortada", "en": "Road closed", "fr": "Route coupée", "de": "Straße gesperrt", "it": "Strada chiusa", "nl": "Weg afgesloten", "zh": "道路封闭", "zht": "道路封閉", "bg": "Затворен път", "pl": "Droga zamknięta", "ro": "Drum închis"},
    "mhCarrNota": {"es": "Las obras y los accidentes de hoy no salen aquí: están en el mapa de carreteras del Cabildo, en tiempo real.", "en": "Today’s roadworks and accidents aren’t shown here: they’re on the Cabildo’s live road map.", "fr": "Les travaux et les accidents du jour ne figurent pas ici : ils sont sur la carte routière du Cabildo, en temps réel.", "de": "Heutige Baustellen und Unfälle stehen nicht hier, sondern in Echtzeit auf der Straßenkarte des Cabildo.", "it": "I lavori e gli incidenti di oggi non sono qui: sono sulla mappa delle strade del Cabildo, in tempo reale.", "nl": "Werkzaamheden en ongelukken van vandaag staan hier niet: die vindt u live op de wegenkaart van het Cabildo.", "zh": "当天的施工和事故不在这里显示，请查看岛政府的实时道路地图。", "zht": "當天的施工和事故不在這裡顯示，請查看島政府的即時道路地圖。", "bg": "Днешните ремонти и катастрофи не са тук: те са на пътната карта на Кабилдото в реално време.", "pl": "Dzisiejszych robót i wypadków tu nie ma: są na drogowej mapie Cabildo, na żywo.", "ro": "Lucrările și accidentele de azi nu apar aici: sunt pe harta rutieră a Cabildo-ului, în timp real."},
    "mhCarrAB": {"es": "Con aviso si pasa por un corte", "en": "Warns you if it goes through a closure", "fr": "Prévient si elle passe par une coupure", "de": "Warnt vor einer Sperrung auf der Strecke", "it": "Avvisa se passa da una chiusura", "nl": "Waarschuwt bij een afsluiting", "zh": "途经封路时会提示", "zht": "途經封路時會提示", "bg": "Предупреждава, ако минава през затворен път", "pl": "Ostrzega przed zamkniętą drogą", "ro": "Avertizează dacă trece printr-un drum închis"},
    "mhCarrVer": {"es": "Ver las carreteras en directo", "en": "See live road conditions", "fr": "Voir les routes en direct", "de": "Straßenlage live ansehen", "it": "Vedere le strade in diretta", "nl": "Wegen live bekijken", "zh": "查看实时路况", "zht": "查看即時路況", "bg": "Пътищата на живо", "pl": "Zobacz drogi na żywo", "ro": "Vedeți drumurile în direct"},
    "mhRevisarNo": {"es": "Aún no hay paradas en su día. Al añadirlas, se miran aquí una a una.", "en": "There are no stops in your day yet. Once you add them, they’re checked here one by one.", "fr": "Il n’y a pas encore d’étape dans votre journée. Dès que vous en ajoutez, elles sont vérifiées ici une à une.", "de": "In Ihrem Tag gibt es noch keine Stopps. Sobald Sie welche hinzufügen, werden sie hier einzeln geprüft.", "it": "Nella Sua giornata non ci sono ancora tappe. Quando le aggiunge, si controllano qui una per una.", "nl": "Er staan nog geen stops in uw dag. Zodra u ze toevoegt, worden ze hier een voor een bekeken.", "zh": "您的一天还没有站点。添加后，会在这里逐一检查。", "zht": "您的一天還沒有站點。加入後，會在這裡逐一檢查。", "bg": "Все още няма спирки в деня ви. Щом ги добавите, тук се проверяват една по една.", "pl": "W planie dnia nie ma jeszcze przystanków. Po dodaniu są tu sprawdzane po kolei.", "ro": "Nu aveți încă opriri în ziua dvs. După ce le adăugați, sunt verificate aici una câte una."},
    "mhFavAbrir": {"es": "Abrir la lista", "en": "Open the list", "fr": "Ouvrir la liste", "de": "Liste öffnen", "it": "Aprire la lista", "nl": "Lijst openen", "zh": "打开列表", "zht": "開啟清單", "bg": "Отворете списъка", "pl": "Do listy", "ro": "Deschideți lista"},
    "mhRevisarMal": {"es": "Hay {n} parada con algo que mirar antes de ir.|Hay {n} paradas con algo que mirar antes de ir.", "en": "{n} stop has something to check before you go.|{n} stops have something to check before you go.", "fr": "{n} étape a un point à vérifier avant d’y aller.|{n} étapes ont un point à vérifier avant d’y aller.", "de": "Bei {n} Stopp gibt es vorher etwas zu prüfen.|Bei {n} Stopps gibt es vorher etwas zu prüfen.", "it": "{n} tappa ha qualcosa da controllare prima di andare.|{n} tappe hanno qualcosa da controllare prima di andare.", "nl": "Bij {n} stop is er iets om vooraf te bekijken.|Bij {n} stops is er iets om vooraf te bekijken.", "zh": "有 {n} 个站点出发前需要留意。", "zht": "有 {n} 個站點出發前需要留意。", "bg": "{n} спирка има нещо за проверка, преди да тръгнете.|{n} спирки имат нещо за проверка, преди да тръгнете.", "pl": "{n} przystanek wymaga sprawdzenia przed wyjściem.|{n} przystanki wymagają sprawdzenia przed wyjściem.|{n} przystanków wymaga sprawdzenia przed wyjściem.", "ro": "{n} oprire are ceva de verificat înainte de plecare.|{n} opriri au ceva de verificat înainte de plecare.|{n} de opriri au ceva de verificat înainte de plecare."},
    "mhRevisarBien": {"es": "Con lo que se sabe ahora, nada que señalar en sus paradas.", "en": "As far as we know now, nothing to flag at your stops.", "fr": "D’après ce que l’on sait maintenant, rien à signaler sur vos étapes.", "de": "Nach aktuellem Stand gibt es bei Ihren Stopps nichts zu beachten.", "it": "Per quanto si sa ora, niente da segnalare nelle Sue tappe.", "nl": "Voor zover nu bekend is er niets te melden over uw stops.", "zh": "就目前所知，您的站点没有需要留意的情况。", "zht": "就目前所知，您的站點沒有需要留意的情況。", "bg": "Според това, което се знае сега, няма нищо за отбелязване по спирките ви.", "pl": "Według obecnych danych przy przystankach nie ma nic do odnotowania.", "ro": "Din ce se știe acum, nimic de semnalat la opririle dvs."},
    "mhSinPegas": {"es": "Nada que señalar", "en": "Nothing to flag", "fr": "Rien à signaler", "de": "Nichts zu beachten", "it": "Niente da segnalare", "nl": "Niets te melden", "zh": "无需留意", "zht": "無需留意", "bg": "Нищо за отбелязване", "pl": "Bez uwag", "ro": "Nimic de semnalat"},
    "mhRevisarNota": {"es": "Se miran los cierres y las reservas, los avisos de hoy, el mar en las playas y los cortes largos. El horario de cada sitio está en su ficha.", "en": "We check closures and bookings, today’s warnings, the sea at beaches and long-term road closures. Each place’s opening hours are on its page.", "fr": "On vérifie les fermetures et les réservations, les alertes du jour, la mer sur les plages et les coupures de longue durée. Les horaires de chaque lieu sont sur sa fiche.", "de": "Geprüft werden Schließungen und Buchungen, heutige Warnungen, das Meer an Stränden und längere Straßensperrungen. Die Öffnungszeiten stehen beim jeweiligen Ort.", "it": "Si controllano chiusure e prenotazioni, le allerte di oggi, il mare nelle spiagge e le chiusure stradali lunghe. Gli orari di ogni luogo sono nella sua scheda.", "nl": "We kijken naar sluitingen en reserveringen, de waarschuwingen van vandaag, de zee bij stranden en langdurige wegafsluitingen. De openingstijden staan bij elke plek.", "zh": "会检查关闭与预约、当天预警、海滩海况和长期封路。各地点的开放时间见其详情页。", "zht": "會檢查關閉與預約、當天預警、海灘海況和長期封路。各地點的開放時間見其詳情頁。", "bg": "Проверяват се затварянията и резервациите, днешните предупреждения, морето на плажовете и дългите пътни затваряния. Работното време е в страницата на всяко място.", "pl": "Sprawdzamy zamknięcia i rezerwacje, dzisiejsze ostrzeżenia, morze na plażach i długotrwałe zamknięcia dróg. Godziny otwarcia są przy każdym miejscu.", "ro": "Se verifică închiderile și rezervările, avertizările de azi, marea la plaje și drumurile închise mult timp. Orarul fiecărui loc este în fișa lui."},
    "mhFiestasT": {"es": "Fiestas de la isla", "en": "Island festivals", "fr": "Fêtes de l’île", "de": "Feste der Insel", "it": "Feste dell’isola", "nl": "Feesten op het eiland", "zh": "岛上节庆", "zht": "島上節慶", "bg": "Празници на острова", "pl": "Święta na wyspie", "ro": "Sărbătorile insulei"},
    "mhFiestasX": {"es": "Elija un mes y toque un día marcado. El programa puede cambiar.", "en": "Choose a month and tap a marked day. The programme may change.", "fr": "Choisissez un mois et touchez un jour marqué. Le programme peut changer.", "de": "Wählen Sie einen Monat und tippen Sie auf einen markierten Tag. Das Programm kann sich ändern.", "it": "Scelga un mese e tocchi un giorno segnato. Il programma può cambiare.", "nl": "Kies een maand en tik op een gemarkeerde dag. Het programma kan wijzigen.", "zh": "选择月份并点按标记的日期。活动安排可能有变。", "zht": "選擇月份並點按標記的日期。活動安排可能有變。", "bg": "Изберете месец и докоснете отбелязан ден. Програмата може да се промени.", "pl": "Po wyborze miesiąca można dotknąć zaznaczonego dnia. Program może się zmienić.", "ro": "Alegeți o lună și atingeți o zi marcată. Programul se poate schimba."},
    "mhSabeFija": {"es": "El mismo día cada año", "en": "Same day every year", "fr": "Même jour chaque année", "de": "Jedes Jahr am selben Tag", "it": "Stesso giorno ogni anno", "nl": "Elk jaar dezelfde dag", "zh": "每年同一天", "zht": "每年同一天", "bg": "Един и същ ден всяка година", "pl": "Co roku tego samego dnia", "ro": "Aceeași zi în fiecare an"},
    "mhSabeConf": {"es": "Confirmada", "en": "Confirmed", "fr": "Confirmée", "de": "Bestätigt", "it": "Confermata", "nl": "Bevestigd", "zh": "已确认", "zht": "已確認", "bg": "Потвърден", "pl": "Potwierdzone", "ro": "Confirmată"},
    "mhSabeCalc": {"es": "Fecha prevista", "en": "Expected date", "fr": "Date prévue", "de": "Voraussichtlich", "it": "Data prevista", "nl": "Verwachte datum", "zh": "预计日期", "zht": "預計日期", "bg": "Очаквана дата", "pl": "Data przewidywana", "ro": "Dată estimată"},
    "mhSabeMes": {"es": "Día por confirmar", "en": "Day to be confirmed", "fr": "Jour à confirmer", "de": "Tag noch offen", "it": "Giorno da confermare", "nl": "Dag nog niet bekend", "zh": "日期待定", "zht": "日期待定", "bg": "Денят още не е обявен", "pl": "Dzień do potwierdzenia", "ro": "Ziua se va confirma"},
    "mhSabeTodo": {"es": "Todo el mes", "en": "All month", "fr": "Tout le mois", "de": "Den ganzen Monat", "it": "Tutto il mese", "nl": "De hele maand", "zh": "整个月", "zht": "整個月", "bg": "Целия месец", "pl": "Cały miesiąc", "ro": "Toată luna"},
    "mhFTodo": {"es": "Dura todo el mes. Los actos los da cada municipio en su agenda.", "en": "It lasts all month. Each municipality gives its events in its own programme.", "fr": "Elles durent tout le mois. Chaque commune annonce ses actes dans son agenda.", "de": "Es dauert den ganzen Monat. Jede Gemeinde gibt ihre Veranstaltungen in ihrem Programm bekannt.", "it": "Dura tutto il mese. Ogni comune indica gli eventi nella propria agenda.", "nl": "Het duurt de hele maand. Elke gemeente zet haar activiteiten in de eigen agenda.", "zh": "持续整个月。各市镇在各自的活动安排中公布活动。", "zht": "持續整個月。各市鎮在各自的活動安排中公布活動。", "bg": "Продължава целия месец. Всяка община обявява събитията в своята програма.", "pl": "Trwa cały miesiąc. Każda gmina podaje wydarzenia we własnym programie.", "ro": "Durează toată luna. Fiecare localitate anunță evenimentele în agenda proprie."},
    "mhLaSigue": {"es": "Siguiendo", "en": "Following", "fr": "Suivie", "de": "Gemerkt", "it": "Seguita", "nl": "Gevolgd", "zh": "已关注", "zht": "已關注", "bg": "Следите го", "pl": "Obserwowane", "ro": "Urmărită"},
    "mhMesAntes": {"es": "Mes anterior", "en": "Previous month", "fr": "Mois précédent", "de": "Vorheriger Monat", "it": "Mese precedente", "nl": "Vorige maand", "zh": "上个月", "zht": "上個月", "bg": "Предишен месец", "pl": "Poprzedni miesiąc", "ro": "Luna anterioară"},
    "mhMesLuego": {"es": "Mes siguiente", "en": "Next month", "fr": "Mois suivant", "de": "Nächster Monat", "it": "Mese successivo", "nl": "Volgende maand", "zh": "下个月", "zht": "下個月", "bg": "Следващ месец", "pl": "Następny miesiąc", "ro": "Luna următoare"},
    "mhMunicipio": {"es": "Municipio", "en": "Municipality", "fr": "Commune", "de": "Gemeinde", "it": "Comune", "nl": "Gemeente", "zh": "市镇", "zht": "市鎮", "bg": "Община", "pl": "Gmina", "ro": "Localitate"},
    "mhMesSin": {"es": "{m}: ninguna de las grandes fiestas.", "en": "{m}: none of the big festivals.", "fr": "{m} : aucune des grandes fêtes.", "de": "{m}: keines der großen Feste.", "it": "{m}: nessuna delle grandi feste.", "nl": "{m}: geen van de grote feesten.", "zh": "{m}：没有大型节庆。", "zht": "{m}：沒有大型節慶。", "bg": "{m}: няма големи празници.", "pl": "{m}: brak dużych świąt.", "ro": "{m}: niciuna dintre marile sărbători."},
    "mhTradT": {"es": "Tradiciones", "en": "Traditions", "fr": "Traditions", "de": "Bräuche", "it": "Tradizioni", "nl": "Tradities", "zh": "传统", "zht": "傳統", "bg": "Традиции", "pl": "Tradycje", "ro": "Tradiții"},
    "mhTradOp": {"es": "Por tipo de fiesta", "en": "By type of festival", "fr": "Par type de fête", "de": "Nach Art des Festes", "it": "Per tipo di festa", "nl": "Per soort feest", "zh": "按节庆类型", "zht": "按節慶類型", "bg": "По вид празник", "pl": "Według rodzaju święta", "ro": "După tipul sărbătorii"},
    "mhSoloSeguras": {"es": "Solo fechas seguras", "en": "Certain dates only", "fr": "Dates sûres uniquement", "de": "Nur feste Termine", "it": "Solo date sicure", "nl": "Alleen zekere data", "zh": "仅显示确定日期", "zht": "僅顯示確定日期", "bg": "Само сигурни дати", "pl": "Tylko pewne daty", "ro": "Doar date sigure"},
    "mhSoloSegurasX": {"es": "Ocultar las previstas", "en": "Hide the expected ones", "fr": "Masquer les dates prévues", "de": "Voraussichtliche ausblenden", "it": "Nascondere quelle previste", "nl": "Verwachte verbergen", "zh": "隐藏预计日期", "zht": "隱藏預計日期", "bg": "Скриване на очакваните", "pl": "Bez przewidywanych", "ro": "Ascundeți datele estimate"},
    "mhSoloSegurasSi": {"es": "Las previstas no salen", "en": "Expected ones are hidden", "fr": "Les dates prévues sont masquées", "de": "Voraussichtliche sind ausgeblendet", "it": "Quelle previste sono nascoste", "nl": "Verwachte zijn verborgen", "zh": "预计日期已隐藏", "zht": "預計日期已隱藏", "bg": "Очакваните са скрити", "pl": "Przewidywane są ukryte", "ro": "Datele estimate sunt ascunse"},
    "mhTodoAno": {"es": "Ver todo el año", "en": "See the whole year", "fr": "Voir toute l’année", "de": "Das ganze Jahr ansehen", "it": "Vedere tutto l’anno", "nl": "Het hele jaar bekijken", "zh": "查看全年", "zht": "查看全年", "bg": "Цялата година", "pl": "Zobacz cały rok", "ro": "Vedeți tot anul"},
    "mhTodasT": {"es": "Un año de fiestas", "en": "A year of festivals", "fr": "Une année de fêtes", "de": "Ein Jahr voller Feste", "it": "Un anno di feste", "nl": "Een jaar vol feesten", "zh": "全年节庆", "zht": "全年節慶", "bg": "Година празници", "pl": "Rok świąt", "ro": "Un an de sărbători"},
    "mhTodasX": {"es": "Las grandes fiestas de la isla, desde la próxima.", "en": "The island’s big festivals, starting with the next one.", "fr": "Les grandes fêtes de l’île, à partir de la prochaine.", "de": "Die großen Feste der Insel, ab dem nächsten.", "it": "Le grandi feste dell’isola, a partire dalla prossima.", "nl": "De grote feesten van het eiland, vanaf het eerstvolgende.", "zh": "岛上的大型节庆，从最近的开始。", "zht": "島上的大型節慶，從最近的開始。", "bg": "Големите празници на острова, като се започне от следващия.", "pl": "Największe święta na wyspie, od najbliższego.", "ro": "Marile sărbători ale insulei, începând cu următoarea."},
    "mhRomerias": {"es": "Romerías", "en": "Festive processions", "fr": "Cortèges festifs", "de": "Festumzüge", "it": "Cortei festosi", "nl": "Feestelijke optochten", "zh": "朝圣游行", "zht": "朝聖遊行", "bg": "Празнични шествия", "pl": "Świąteczne pochody", "ro": "Procesiuni festive"},
    "mhRomeriasX": {"es": "Carretas, trajes y música", "en": "Carts, costumes and music", "fr": "Charrettes, costumes et musique", "de": "Wagen, Trachten und Musik", "it": "Carri, costumi e musica", "nl": "Wagens, kostuums en muziek", "zh": "牛车、服饰与音乐", "zht": "牛車、服飾與音樂", "bg": "Каруци, носии и музика", "pl": "Wozy, stroje i muzyka", "ro": "Care, costume și muzică"},
    "mhLocales": {"es": "Fiestas locales", "en": "Local festivals", "fr": "Fêtes locales", "de": "Lokale Feste", "it": "Feste locali", "nl": "Lokale feesten", "zh": "地方节庆", "zht": "地方節慶", "bg": "Местни празници", "pl": "Święta lokalne", "ro": "Sărbători locale"},
    "mhLocalesX": {"es": "Ver las próximas", "en": "See the next ones", "fr": "Voir les prochaines", "de": "Die nächsten ansehen", "it": "Vedere le prossime", "nl": "De eerstvolgende bekijken", "zh": "查看近期节庆", "zht": "查看近期節慶", "bg": "Вижте следващите", "pl": "Najbliższe", "ro": "Vedeți următoarele"},
    "mhDelMar": {"es": "Del mar", "en": "By the sea", "fr": "De la mer", "de": "Am Meer", "it": "Del mare", "nl": "Aan zee", "zh": "海上节庆", "zht": "海上節慶", "bg": "Край морето", "pl": "Nad morzem", "ro": "Ale mării"},
    "mhQueSigo": {"es": "Las que sigue", "en": "Followed", "fr": "Suivies", "de": "Gemerkte", "it": "Seguite", "nl": "Gevolgde", "zh": "关注的节庆", "zht": "關注的節慶", "bg": "Следени", "pl": "Obserwowane święta", "ro": "Urmărite"},
    "mhCalcNota": {"es": "«Fecha prevista»: calculada con la regla de otros años, a falta del programa oficial.", "en": "“Expected date”: worked out from other years’ rule, until the official programme is out.", "fr": "« Date prévue » : calculée selon la règle des autres années, en attendant le programme officiel.", "de": "„Voraussichtlich“: nach der Regel anderer Jahre berechnet, bis das offizielle Programm vorliegt.", "it": "«Data prevista»: calcolata con la regola degli altri anni, in attesa del programma ufficiale.", "nl": "“Verwachte datum”: berekend volgens de regel van andere jaren, tot het officiële programma er is.", "zh": "“预计日期”：按往年规律推算，以官方节目单为准。", "zht": "「預計日期」：依往年規律推算，以官方節目單為準。", "bg": "„Очаквана дата“: изчислена по правилото от други години, докато излезе официалната програма.", "pl": "„Data przewidywana”: obliczona według reguły z innych lat, do czasu oficjalnego programu.", "ro": "„Dată estimată”: calculată după regula din alți ani, până la programul oficial."},
    "mhVerMes": {"es": "Ver por meses", "en": "See month by month", "fr": "Voir par mois", "de": "Nach Monaten ansehen", "it": "Vedere per mese", "nl": "Per maand bekijken", "zh": "按月查看", "zht": "按月查看", "bg": "По месеци", "pl": "Zobacz według miesięcy", "ro": "Vedeți pe luni"},
    "mhTradX": {"es": "Elija por lugar o por tipo de fiesta.", "en": "Choose by setting or by type of festival.", "fr": "Choisissez par lieu ou par type de fête.", "de": "Wählen Sie nach Ort oder nach Art des Festes.", "it": "Scelga per luogo o per tipo di festa.", "nl": "Kies op plek of op soort feest.", "zh": "按地点或节庆类型选择。", "zht": "按地點或節慶類型選擇。", "bg": "Изберете по място или по вид празник.", "pl": "Wybór według miejsca albo rodzaju święta.", "ro": "Alegeți după loc sau după tipul sărbătorii."},
    "mhPatrimonio": {"es": "Patrimonio", "en": "Heritage", "fr": "Patrimoine", "de": "Historische Orte", "it": "Patrimonio", "nl": "Erfgoed", "zh": "历史遗产", "zht": "歷史遺產", "bg": "Наследство", "pl": "Dziedzictwo", "ro": "Patrimoniu"},
    "mhCarnaval": {"es": "Carnaval", "en": "Carnival", "fr": "Carnaval", "de": "Karneval", "it": "Carnevale", "nl": "Carnaval", "zh": "狂欢节", "zht": "狂歡節", "bg": "Карнавал", "pl": "Karnawał", "ro": "Carnaval"},
    "mhProxima": {"es": "La próxima: {p}", "en": "Next: {p}", "fr": "La prochaine : {p}", "de": "Als Nächstes: {p}", "it": "La prossima: {p}", "nl": "Eerstvolgende: {p}", "zh": "下一个：{p}", "zht": "下一個：{p}", "bg": "Следва: {p}", "pl": "Najbliższe: {p}", "ro": "Următoarea: {p}"},
    "mhFFija": {"es": "Se celebra ese mismo día todos los años.", "en": "It’s held on that same day every year.", "fr": "Elle a lieu ce même jour chaque année.", "de": "Es wird jedes Jahr am selben Tag gefeiert.", "it": "Si celebra lo stesso giorno ogni anno.", "nl": "Het wordt elk jaar op dezelfde dag gevierd.", "zh": "每年都在同一天举行。", "zht": "每年都在同一天舉行。", "bg": "Празнува се на същия ден всяка година.", "pl": "Obchodzone co roku tego samego dnia.", "ro": "Se sărbătorește în aceeași zi în fiecare an."},
    "mhFConf": {"es": "Fechas dadas por la organización.", "en": "Dates given by the organisers.", "fr": "Dates données par l’organisation.", "de": "Vom Veranstalter bekannt gegebene Termine.", "it": "Date indicate dall’organizzazione.", "nl": "Data van de organisatie.", "zh": "日期由主办方公布。", "zht": "日期由主辦方公布。", "bg": "Дати, обявени от организаторите.", "pl": "Terminy podane przez organizatorów.", "ro": "Date anunțate de organizatori."},
    "mhFCalc": {"es": "Fecha calculada con la regla de otros años. Mire el programa antes de hacer planes.", "en": "Date worked out from other years’ rule. Check the programme before making plans.", "fr": "Date calculée selon la règle des autres années. Consultez le programme avant de vous organiser.", "de": "Nach der Regel anderer Jahre berechnet. Prüfen Sie das Programm, bevor Sie planen.", "it": "Data calcolata con la regola degli altri anni. Guardi il programma prima di organizzarsi.", "nl": "Datum berekend volgens de regel van andere jaren. Bekijk het programma voordat u plannen maakt.", "zh": "日期按往年规律推算。安排行程前请查看节目单。", "zht": "日期依往年規律推算。安排行程前請查看節目單。", "bg": "Датата е изчислена по правилото от други години. Вижте програмата, преди да планирате.", "pl": "Data obliczona według reguły z innych lat. Przed planowaniem warto sprawdzić program.", "ro": "Dată calculată după regula din alți ani. Consultați programul înainte de a vă face planuri."},
    "mhFMes": {"es": "Cambia de día cada año. Mire la agenda del municipio antes de hacer planes.", "en": "The day changes every year. Check the municipality’s programme before making plans.", "fr": "Le jour change chaque année. Consultez l’agenda de la commune avant de vous organiser.", "de": "Der Tag wechselt jedes Jahr. Sehen Sie im Programm der Gemeinde nach, bevor Sie planen.", "it": "Il giorno cambia ogni anno. Guardi l’agenda del comune prima di organizzarsi.", "nl": "De dag wisselt elk jaar. Bekijk de agenda van de gemeente voordat u plannen maakt.", "zh": "每年日期不同。安排行程前请查看市镇的活动安排。", "zht": "每年日期不同。安排行程前請查看市鎮的活動安排。", "bg": "Денят е различен всяка година. Вижте програмата на общината, преди да планирате.", "pl": "Dzień zmienia się co roku. Przed planowaniem warto sprawdzić program gminy.", "ro": "Ziua se schimbă în fiecare an. Consultați agenda localității înainte de a vă face planuri."},
    "mhEsAhora": {"es": "Es ahora", "en": "On now", "fr": "En ce moment", "de": "Läuft gerade", "it": "È in corso", "nl": "Nu bezig", "zh": "正在举行", "zht": "正在舉行", "bg": "В момента", "pl": "Trwa teraz", "ro": "Are loc acum"},
    "mhEsManana": {"es": "Empieza mañana", "en": "Starts tomorrow", "fr": "Commence demain", "de": "Beginnt morgen", "it": "Inizia domani", "nl": "Begint morgen", "zh": "明天开始", "zht": "明天開始", "bg": "Започва утре", "pl": "Zaczyna się jutro", "ro": "Începe mâine"},
    "mhFaltan": {"es": "Falta {n} día|Faltan {n} días", "en": "In {n} day|In {n} days", "fr": "Dans {n} jour|Dans {n} jours", "de": "In {n} Tag|In {n} Tagen", "it": "Tra {n} giorno|Tra {n} giorni", "nl": "Over {n} dag|Over {n} dagen", "zh": "还有 {n} 天", "zht": "還有 {n} 天", "bg": "След {n} ден|След {n} дни", "pl": "Za {n} dzień|Za {n} dni|Za {n} dni", "ro": "Peste {n} zi|Peste {n} zile|Peste {n} de zile"},
    "mhAlCal": {"es": "Añadir al calendario", "en": "Add to calendar", "fr": "Ajouter au calendrier", "de": "In den Kalender", "it": "Aggiungere al calendario", "nl": "Aan agenda toevoegen", "zh": "添加到日历", "zht": "加入行事曆", "bg": "Добавяне в календара", "pl": "Dodaj do kalendarza", "ro": "Adăugați în calendar"},
    "mhAlCalNo": {"es": "Cuando se sepa el día", "en": "Once the day is known", "fr": "Quand le jour sera connu", "de": "Sobald der Tag feststeht", "it": "Quando si saprà il giorno", "nl": "Zodra de dag bekend is", "zh": "日期确定后", "zht": "日期確定後", "bg": "Когато се знае денят", "pl": "Gdy dzień będzie znany", "ro": "Când se va ști ziua"},
    "mhAlCalX": {"es": "Con aviso una semana antes", "en": "With a reminder a week before", "fr": "Avec un rappel une semaine avant", "de": "Mit Erinnerung eine Woche vorher", "it": "Con promemoria una settimana prima", "nl": "Met herinnering een week ervoor", "zh": "提前一周提醒", "zht": "提前一週提醒", "bg": "С напомняне седмица по-рано", "pl": "Z przypomnieniem tydzień wcześniej", "ro": "Cu memento cu o săptămână înainte"},
    "mhAlCalCalc": {"es": "Irá como fecha prevista", "en": "Marked as an expected date", "fr": "Notée comme date prévue", "de": "Als voraussichtlich eingetragen", "it": "Indicata come data prevista", "nl": "Als verwachte datum", "zh": "标为预计日期", "zht": "標為預計日期", "bg": "Като очаквана дата", "pl": "Jako data przewidywana", "ro": "Notată ca dată estimată"},
    "mhSeguir": {"es": "Seguir esta fiesta", "en": "Follow this festival", "fr": "Suivre cette fête", "de": "Dieses Fest merken", "it": "Seguire questa festa", "nl": "Dit feest volgen", "zh": "关注此节庆", "zht": "關注此節慶", "bg": "Следете този празник", "pl": "Obserwuj to święto", "ro": "Urmăriți sărbătoarea"},
    "mhSeguirX": {"es": "Sale en el Inicio un mes antes", "en": "Shows on Home a month before", "fr": "Affichée à l’accueil un mois avant", "de": "Erscheint einen Monat vorher auf der Startseite", "it": "Appare nella Home un mese prima", "nl": "Staat een maand ervoor op de startpagina", "zh": "提前一个月显示在首页", "zht": "提前一個月顯示在首頁", "bg": "Излиза в началото месец по-рано", "pl": "Miesiąc wcześniej na stronie głównej", "ro": "Apare pe pagina principală cu o lună înainte"},
    "mhLaSigueX": {"es": "Saldrá en el Inicio cuando falte un mes.", "en": "It will show on Home a month before.", "fr": "Elle s’affichera à l’accueil un mois avant.", "de": "Es erscheint einen Monat vorher auf der Startseite.", "it": "Apparirà nella Home un mese prima.", "nl": "Het verschijnt een maand ervoor op de startpagina.", "zh": "将在前一个月显示在首页。", "zht": "將在前一個月顯示在首頁。", "bg": "Ще излезе в началото месец по-рано.", "pl": "Pojawi się na stronie głównej miesiąc wcześniej.", "ro": "Va apărea pe pagina principală cu o lună înainte."},
    "mhNoSigue": {"es": "Ya no la sigue.", "en": "You’re no longer following it.", "fr": "Vous ne la suivez plus.", "de": "Nicht mehr gemerkt.", "it": "Non la segue più.", "nl": "U volgt het niet meer.", "zh": "已取消关注。", "zht": "已取消關注。", "bg": "Вече не го следите.", "pl": "Nie jest już obserwowane.", "ro": "Nu o mai urmăriți."},
    "mhPrograma": {"es": "Ver programa oficial", "en": "See the official programme", "fr": "Voir le programme officiel", "de": "Offizielles Programm ansehen", "it": "Vedere il programma ufficiale", "nl": "Officieel programma bekijken", "zh": "查看官方节目单", "zht": "查看官方節目單", "bg": "Официалната програма", "pl": "Zobacz oficjalny program", "ro": "Vedeți programul oficial"},
    "mhIcsListo": {"es": "Fichero guardado: ábralo para añadirla a su calendario.", "en": "File saved: open it to add it to your calendar.", "fr": "Fichier enregistré : ouvrez-le pour l’ajouter à votre calendrier.", "de": "Datei gespeichert: Öffnen Sie sie, um das Fest in Ihren Kalender einzutragen.", "it": "File salvato: lo apra per aggiungerla al Suo calendario.", "nl": "Bestand opgeslagen: open het om het feest aan uw agenda toe te voegen.", "zh": "文件已保存：打开即可添加到日历。", "zht": "檔案已儲存：開啟即可加入行事曆。", "bg": "Файлът е запазен: отворете го, за да добавите празника в календара.", "pl": "Plik zapisany: po otwarciu doda święto do kalendarza.", "ro": "Fișier salvat: deschideți-l pentru a o adăuga în calendar."},
    "mhGasT": {"es": "Gasolineras", "en": "Petrol stations", "fr": "Stations-service", "de": "Tankstellen", "it": "Distributori", "nl": "Tankstations", "zh": "加油站", "zht": "加油站", "bg": "Бензиностанции", "pl": "Stacje paliw", "ro": "Benzinării"},
    "mhGasX": {"es": "Compare el mismo carburante y mire de cuándo es el precio.", "en": "Compare the same fuel and check when the price is from.", "fr": "Comparez le même carburant et vérifiez la date du prix.", "de": "Vergleichen Sie denselben Kraftstoff und achten Sie auf das Datum des Preises.", "it": "Confronti lo stesso carburante e guardi di quando è il prezzo.", "nl": "Vergelijk dezelfde brandstof en kijk van wanneer de prijs is.", "zh": "比较同一种燃油，并留意价格的日期。", "zht": "比較同一種燃油，並留意價格的日期。", "bg": "Сравнете едно и също гориво и вижте от кога е цената.", "pl": "Porównanie tego samego paliwa; warto sprawdzić datę ceny.", "ro": "Comparați același carburant și verificați data prețului."},
    "mhDesde": {"es": "desde {p}", "en": "from {p}", "fr": "dès {p}", "de": "ab {p}", "it": "da {p}", "nl": "vanaf {p}", "zh": "{p} 起", "zht": "{p} 起", "bg": "от {p}", "pl": "od {p}", "ro": "de la {p}"},
    "mhCercaMi": {"es": "Cerca de mí", "en": "Near me", "fr": "Près de moi", "de": "In meiner Nähe", "it": "Vicino a me", "nl": "Bij mij in de buurt", "zh": "我附近", "zht": "我附近", "bg": "Близо до мен", "pl": "W pobliżu", "ro": "Lângă mine"},
    "mhOMunicipio": {"es": "O elija un municipio", "en": "Or choose a municipality", "fr": "Ou choisissez une commune", "de": "Oder Gemeinde wählen", "it": "O scelga un comune", "nl": "Of kies een gemeente", "zh": "或选择市镇", "zht": "或選擇市鎮", "bg": "Или изберете община", "pl": "Albo wybór gminy", "ro": "Sau alegeți o localitate"},
    "mhRadio": {"es": "Radio de búsqueda", "en": "Search radius", "fr": "Rayon de recherche", "de": "Suchradius", "it": "Raggio di ricerca", "nl": "Zoekstraal", "zh": "搜索半径", "zht": "搜尋半徑", "bg": "Радиус на търсене", "pl": "Promień wyszukiwania", "ro": "Raza de căutare"},
    "mhRecta": {"es": "Las distancias son en línea recta; por carretera siempre es más.", "en": "Distances are in a straight line; by road it’s always further.", "fr": "Les distances sont à vol d’oiseau ; par la route, c’est toujours plus.", "de": "Die Entfernungen sind Luftlinie; auf der Straße ist es immer weiter.", "it": "Le distanze sono in linea d’aria; su strada è sempre di più.", "nl": "Afstanden zijn hemelsbreed; over de weg is het altijd verder.", "zh": "距离为直线距离，实际路程更远。", "zht": "距離為直線距離，實際路程更遠。", "bg": "Разстоянията са по права линия; по пътя винаги е повече.", "pl": "Odległości w linii prostej; drogą zawsze jest dalej.", "ro": "Distanțele sunt în linie dreaptă; pe șosea e întotdeauna mai mult."},
    "mhRectaCorta": {"es": "En línea recta", "en": "In a straight line", "fr": "À vol d’oiseau", "de": "Luftlinie", "it": "In linea d’aria", "nl": "Hemelsbreed", "zh": "直线距离", "zht": "直線距離", "bg": "По права линия", "pl": "W linii prostej", "ro": "În linie dreaptă"},
    "mhPorKm": {"es": "Ordenadas por distancia", "en": "Sorted by distance", "fr": "Triées par distance", "de": "Nach Entfernung sortiert", "it": "Ordinati per distanza", "nl": "Gesorteerd op afstand", "zh": "按距离排序", "zht": "按距離排序", "bg": "Подредени по разстояние", "pl": "Od najbliższej", "ro": "Ordonate după distanță"},
    "mhPorPrecio": {"es": "Ordenadas por precio", "en": "Sorted by price", "fr": "Triées par prix", "de": "Nach Preis sortiert", "it": "Ordinati per prezzo", "nl": "Gesorteerd op prijs", "zh": "按价格排序", "zht": "按價格排序", "bg": "Подредени по цена", "pl": "Od najtańszej", "ro": "Ordonate după preț"},
    "mhTambienKm": {"es": "Cambiar a distancia", "en": "Switch to distance", "fr": "Passer à la distance", "de": "Zu Entfernung wechseln", "it": "Passare alla distanza", "nl": "Naar afstand", "zh": "改为按距离", "zht": "改為按距離", "bg": "По разстояние", "pl": "Zmiana na odległość", "ro": "Treceți la distanță"},
    "mhTambienPrecio": {"es": "Cambiar a precio", "en": "Switch to price", "fr": "Passer au prix", "de": "Zu Preis wechseln", "it": "Passare al prezzo", "nl": "Naar prijs", "zh": "改为按价格", "zht": "改為按價格", "bg": "По цена", "pl": "Zmiana na cenę", "ro": "Treceți la preț"},
    "mhCompararEst": {"es": "Comparar estaciones", "en": "Compare stations", "fr": "Comparer les stations", "de": "Tankstellen vergleichen", "it": "Confrontare i distributori", "nl": "Stations vergelijken", "zh": "比较加油站", "zht": "比較加油站", "bg": "Сравнение на бензиностанции", "pl": "Porównaj stacje", "ro": "Comparați benzinăriile"},
    "mhPreciosT": {"es": "Precios", "en": "Prices", "fr": "Prix", "de": "Preise", "it": "Prezzi", "nl": "Prijzen", "zh": "价格", "zht": "價格", "bg": "Цени", "pl": "Ceny", "ro": "Prețuri"},
    "mhACerca": {"es": "a menos de {d}", "en": "within {d}", "fr": "à moins de {d}", "de": "im Umkreis von {d}", "it": "entro {d}", "nl": "binnen {d}", "zh": "{d} 内", "zht": "{d} 內", "bg": "до {d}", "pl": "do {d}", "ro": "la mai puțin de {d}"},
    "mhGasNoMuni": {"es": "Ahora no hay precios de ninguna gasolinera de {p}.", "en": "No petrol station in {p} has a price right now.", "fr": "Aucune station de {p} n’a de prix pour le moment.", "de": "Derzeit hat keine Tankstelle in {p} einen Preis.", "it": "Al momento nessun distributore di {p} ha un prezzo.", "nl": "Geen enkel tankstation in {p} heeft nu een prijs.", "zh": "{p} 目前没有加油站提供价格。", "zht": "{p} 目前沒有加油站提供價格。", "bg": "В момента няма цена за нито една бензиностанция в {p}.", "pl": "Żadna stacja w gminie {p} nie ma teraz ceny.", "ro": "Nicio benzinărie din {p} nu are preț acum."},
    "mhMasBarata": {"es": "La más barata", "en": "Cheapest", "fr": "La moins chère", "de": "Am günstigsten", "it": "Il più economico", "nl": "Goedkoopste", "zh": "最便宜", "zht": "最便宜", "bg": "Най-евтина", "pl": "Najtańsza", "ro": "Cea mai ieftină"},
    "mhFechaPrecios": {"es": "Fecha de los precios", "en": "Date of the prices", "fr": "Date des prix", "de": "Datum der Preise", "it": "Data dei prezzi", "nl": "Datum van de prijzen", "zh": "价格日期", "zht": "價格日期", "bg": "Дата на цените", "pl": "Data cen", "ro": "Data prețurilor"},
    "mhMostrarMapa": {"es": "Mostrar en el mapa", "en": "Show on the map", "fr": "Afficher sur la carte", "de": "Auf der Karte zeigen", "it": "Mostrare sulla mappa", "nl": "Op de kaart tonen", "zh": "在地图上显示", "zht": "在地圖上顯示", "bg": "Покажете на картата", "pl": "Pokaż na mapie", "ro": "Afișați pe hartă"},
    "mhFuentePrecios": {"es": "Cada gasolinera los comunica al Ministerio para la Transición Ecológica, que los publica. La app los enseña sin tocarlos y, si tienen más de dos días, no los enseña.", "en": "Each station reports them to Spain’s Ministry for the Ecological Transition, which publishes them. The app shows them unchanged and hides them if they’re more than two days old.", "fr": "Chaque station les communique au ministère espagnol de la Transition écologique, qui les publie. L’app les affiche tels quels et, s’ils ont plus de deux jours, elle ne les affiche pas.", "de": "Jede Tankstelle meldet sie dem spanischen Ministerium für den ökologischen Wandel, das sie veröffentlicht. Die App zeigt sie unverändert; sind sie älter als zwei Tage, zeigt sie sie nicht.", "it": "Ogni distributore li comunica al Ministero spagnolo per la Transizione Ecologica, che li pubblica. L’app li mostra così come sono e, se hanno più di due giorni, non li mostra.", "nl": "Elk tankstation geeft ze door aan het Spaanse ministerie voor de Ecologische Transitie, dat ze publiceert. De app toont ze ongewijzigd en toont ze niet als ze ouder zijn dan twee dagen.", "zh": "各加油站向西班牙生态转型部申报价格，由该部公布。应用原样显示；超过两天的价格不会显示。", "zht": "各加油站向西班牙生態轉型部申報價格，由該部公布。應用程式原樣顯示；超過兩天的價格不會顯示。", "bg": "Всяка бензиностанция ги подава на испанското Министерство на екологичния преход, което ги публикува. Приложението ги показва без промяна, а ако са на повече от два дни, не ги показва.", "pl": "Każda stacja zgłasza je hiszpańskiemu Ministerstwu Transformacji Ekologicznej, które je publikuje. Aplikacja pokazuje je bez zmian, a starszych niż dwa dni nie pokazuje.", "ro": "Fiecare benzinărie le comunică Ministerului spaniol pentru Tranziția Ecologică, care le publică. Aplicația le arată neschimbate, iar dacă au mai mult de două zile, nu le arată."},
    "mhGeoportal": {"es": "Geoportal de carburantes", "en": "Fuel price geoportal", "fr": "Géoportail des carburants", "de": "Geoportal für Kraftstoffe", "it": "Geoportale dei carburanti", "nl": "Geoportaal brandstofprijzen", "zh": "燃油价格地理门户", "zht": "燃油價格地理入口網站", "bg": "Геопортал за горива", "pl": "Geoportal cen paliw", "ro": "Geoportalul carburanților"},
    "mhSinPrecio": {"es": "Ahora no hay precio de esta gasolinera.", "en": "There’s no price for this station right now.", "fr": "Pas de prix pour cette station pour le moment.", "de": "Derzeit gibt es keinen Preis für diese Tankstelle.", "it": "Al momento non c’è un prezzo per questo distributore.", "nl": "Er is nu geen prijs voor dit tankstation.", "zh": "该加油站暂无价格。", "zht": "該加油站暫無價格。", "bg": "В момента няма цена за тази бензиностанция.", "pl": "Brak ceny dla tej stacji.", "ro": "Momentan nu există preț pentru această benzinărie."},
    "mhHorario": {"es": "Horario", "en": "Opening hours", "fr": "Horaires", "de": "Öffnungszeiten", "it": "Orario", "nl": "Openingstijden", "zh": "营业时间", "zht": "營業時間", "bg": "Работно време", "pl": "Godziny otwarcia", "ro": "Program"},
    "mhHorarioX": {"es": "Ver la semana", "en": "See the week", "fr": "Voir la semaine", "de": "Woche ansehen", "it": "Vedere la settimana", "nl": "De week bekijken", "zh": "查看一周", "zht": "查看一週", "bg": "Вижте седмицата", "pl": "Cały tydzień", "ro": "Vedeți săptămâna"},
    "mhFestivos": {"es": "En festivos puede cambiar.", "en": "It may differ on public holidays.", "fr": "Il peut changer les jours fériés.", "de": "An Feiertagen können sie abweichen.", "it": "Nei festivi può cambiare.", "nl": "Op feestdagen kan het anders zijn.", "zh": "节假日可能有变。", "zht": "節假日可能有變。", "bg": "В празнични дни може да е друго.", "pl": "W święta mogą być inne.", "ro": "În zilele de sărbătoare se poate schimba."},
    "mhAbierta24": {"es": "Abierta 24 h", "en": "Open 24 h", "fr": "Ouverte 24 h", "de": "24 Std. geöffnet", "it": "Aperto 24 ore", "nl": "24 uur open", "zh": "24 小时营业", "zht": "24 小時營業", "bg": "Отворена 24 ч", "pl": "Czynna całą dobę", "ro": "Deschisă non-stop"},
    "mhCierraPronto": {"es": "Cierra a las {h}", "en": "Closes at {h}", "fr": "Ferme à {h}", "de": "Schließt um {h}", "it": "Chiude alle {h}", "nl": "Sluit om {h}", "zh": "{h} 关门", "zht": "{h} 關門", "bg": "Затваря в {h}", "pl": "Zamyka o {h}", "ro": "Se închide la {h}"},
    "mhAbiertaHasta": {"es": "Abierta hasta las {h}", "en": "Open until {h}", "fr": "Ouverte jusqu’à {h}", "de": "Geöffnet bis {h}", "it": "Aperto fino alle {h}", "nl": "Open tot {h}", "zh": "营业至 {h}", "zht": "營業至 {h}", "bg": "Отворена до {h}", "pl": "Czynna do {h}", "ro": "Deschisă până la {h}"},
    "mhCerradaAbre": {"es": "Cerrada · abre a las {h}", "en": "Closed · opens at {h}", "fr": "Fermée · ouvre à {h}", "de": "Geschlossen · öffnet um {h}", "it": "Chiuso · apre alle {h}", "nl": "Dicht · opent om {h}", "zh": "已关门 · {h} 开门", "zht": "已關門 · {h} 開門", "bg": "Затворена · отваря в {h}", "pl": "Zamknięta · otwiera o {h}", "ro": "Închisă · deschide la {h}"},
    "mhCerradaManana": {"es": "Cerrada · abre mañana a las {h}", "en": "Closed · opens tomorrow at {h}", "fr": "Fermée · ouvre demain à {h}", "de": "Geschlossen · öffnet morgen um {h}", "it": "Chiuso · apre domani alle {h}", "nl": "Dicht · opent morgen om {h}", "zh": "已关门 · 明天 {h} 开门", "zht": "已關門 · 明天 {h} 開門", "bg": "Затворена · отваря утре в {h}", "pl": "Zamknięta · otwiera jutro o {h}", "ro": "Închisă · deschide mâine la {h}"},
    "mhCerrada": {"es": "Cerrada ahora", "en": "Closed now", "fr": "Fermée maintenant", "de": "Jetzt geschlossen", "it": "Chiuso ora", "nl": "Nu dicht", "zh": "现已关门", "zht": "現已關門", "bg": "Сега е затворена", "pl": "Teraz zamknięta", "ro": "Închisă acum"},
    "mhDesvio": {"es": "El precio y la distancia no incluyen lo que cuesta el desvío.", "en": "The price and distance don’t include the cost of the detour.", "fr": "Le prix et la distance ne comprennent pas le coût du détour.", "de": "Preis und Entfernung berücksichtigen nicht, was der Umweg kostet.", "it": "Il prezzo e la distanza non comprendono il costo della deviazione.", "nl": "Bij de prijs en de afstand zijn de kosten van het omrijden niet meegerekend.", "zh": "价格和距离未计入绕路的成本。", "zht": "價格和距離未計入繞路的成本。", "bg": "Цената и разстоянието не включват разхода за отклонението.", "pl": "Cena i odległość nie uwzględniają kosztu nadłożenia drogi.", "ro": "Prețul și distanța nu includ costul ocolului."},
    "mhComoLlegar": {"es": "Comprobar cómo llegar", "en": "See how to get there", "fr": "Voir comment y aller", "de": "Weg dorthin prüfen", "it": "Vedere come arrivare", "nl": "Bekijk hoe u er komt", "zh": "查看路线", "zht": "查看路線", "bg": "Как да стигнете", "pl": "Sprawdź dojazd", "ro": "Vedeți cum ajungeți"},
    "mhFuentePre": {"es": "Fuente de los precios", "en": "Source of the prices", "fr": "Source des prix", "de": "Quelle der Preise", "it": "Fonte dei prezzi", "nl": "Bron van de prijzen", "zh": "价格来源", "zht": "價格來源", "bg": "Източник на цените", "pl": "Źródło cen", "ro": "Sursa prețurilor"},
    "mhAhorro": {"es": "Llenar {l} litros aquí cuesta {e} menos que en la más cercana ({n}).", "en": "Filling {l} litres here costs {e} less than at the nearest one ({n}).", "fr": "Faire {l} litres ici coûte {e} de moins qu’à la plus proche ({n}).", "de": "{l} Liter kosten hier {e} weniger als an der nächsten Tankstelle ({n}).", "it": "Fare {l} litri qui costa {e} in meno che al più vicino ({n}).", "nl": "{l} liter tanken kost hier {e} minder dan bij het dichtstbijzijnde ({n}).", "zh": "在这里加 {l} 升，比最近的加油站（{n}）便宜 {e}。", "zht": "在這裡加 {l} 公升，比最近的加油站（{n}）便宜 {e}。", "bg": "{l} литра тук струват с {e} по-малко, отколкото в най-близката ({n}).", "pl": "{l} litrów kosztuje tu o {e} mniej niż na najbliższej stacji ({n}).", "ro": "{l} de litri aici costă cu {e} mai puțin decât la cea mai apropiată ({n})."},
    "mhDondeT": {"es": "Dónde he aparcado", "en": "Where I parked", "fr": "Où est ma voiture", "de": "Wo ich geparkt habe", "it": "Dove ho parcheggiato", "nl": "Waar ik heb geparkeerd", "zh": "我的停车位置", "zht": "我的停車位置", "bg": "Къде паркирах", "pl": "Gdzie stoi samochód", "ro": "Unde am parcat"},
    "mhSinCoche": {"es": "Sin coche guardado", "en": "No car saved", "fr": "Aucune voiture enregistrée", "de": "Kein Auto gespeichert", "it": "Nessuna auto salvata", "nl": "Geen auto opgeslagen", "zh": "尚未保存车辆", "zht": "尚未儲存車輛", "bg": "Няма запазена кола", "pl": "Brak zapisanego samochodu", "ro": "Nicio mașină salvată"},
    "mhPonerCoche": {"es": "Marcar en el mapa", "en": "Mark on the map", "fr": "Placer sur la carte", "de": "Auf der Karte markieren", "it": "Segnare sulla mappa", "nl": "Op de kaart aanwijzen", "zh": "在地图上标记", "zht": "在地圖上標記", "bg": "Отбележете на картата", "pl": "Zaznacz na mapie", "ro": "Marcați pe hartă"},
    "mhMoverCoche": {"es": "Mover el coche", "en": "Move the car", "fr": "Déplacer la voiture", "de": "Auto verschieben", "it": "Spostare l’auto", "nl": "Auto verplaatsen", "zh": "移动车辆位置", "zht": "移動車輛位置", "bg": "Преместете колата", "pl": "Przesuń samochód", "ro": "Mutați mașina"},
    "mhToqueArrastre": {"es": "Toque el mapa o arrastre el marcador.", "en": "Tap the map or drag the marker.", "fr": "Touchez la carte ou faites glisser le repère.", "de": "Tippen Sie auf die Karte oder ziehen Sie die Markierung.", "it": "Tocchi la mappa o trascini il segnaposto.", "nl": "Tik op de kaart of versleep de markering.", "zh": "点按地图或拖动标记。", "zht": "點按地圖或拖曳標記。", "bg": "Докоснете картата или преместете маркера.", "pl": "Można dotknąć mapy albo przeciągnąć znacznik.", "ro": "Atingeți harta sau trageți marcajul."},
    "mhGuardarPunto": {"es": "Guardar el punto elegido", "en": "Save the chosen spot", "fr": "Enregistrer le point choisi", "de": "Gewählten Punkt speichern", "it": "Salvare il punto scelto", "nl": "Gekozen punt opslaan", "zh": "保存所选位置", "zht": "儲存所選位置", "bg": "Запазване на точката", "pl": "Zapisz wybrany punkt", "ro": "Salvați punctul ales"},
    "mhAjustar": {"es": "Ajustar posición", "en": "Adjust position", "fr": "Ajuster la position", "de": "Position anpassen", "it": "Regolare la posizione", "nl": "Positie aanpassen", "zh": "调整位置", "zht": "調整位置", "bg": "Настройте мястото", "pl": "Popraw pozycję", "ro": "Ajustați poziția"},
    "mhAjustarX": {"es": "Arrastre el marcador", "en": "Drag the marker", "fr": "Faites glisser le repère", "de": "Markierung ziehen", "it": "Trascini il segnaposto", "nl": "Versleep de markering", "zh": "拖动标记", "zht": "拖曳標記", "bg": "Преместете маркера", "pl": "Przeciągając znacznik", "ro": "Trageți marcajul"},
    "mhNota": {"es": "Nota opcional", "en": "Optional note", "fr": "Note facultative", "de": "Notiz (optional)", "it": "Nota facoltativa", "nl": "Optionele notitie", "zh": "备注（可选）", "zht": "備註（選填）", "bg": "Бележка по желание", "pl": "Notatka (opcjonalnie)", "ro": "Notă opțională"},
    "mhNotaX": {"es": "Planta, color o referencia", "en": "Level, colour or landmark", "fr": "Niveau, couleur ou repère", "de": "Ebene, Farbe oder Merkmal", "it": "Piano, colore o riferimento", "nl": "Verdieping, kleur of herkenningspunt", "zh": "楼层、颜色或参照物", "zht": "樓層、顏色或參照物", "bg": "Етаж, цвят или ориентир", "pl": "Poziom, kolor albo punkt orientacyjny", "ro": "Nivel, culoare sau reper"},
    "mhCompartirT": {"es": "Compartir posición", "en": "Share location", "fr": "Partager la position", "de": "Standort teilen", "it": "Condividere la posizione", "nl": "Locatie delen", "zh": "分享位置", "zht": "分享位置", "bg": "Споделете местоположение", "pl": "Udostępnij lokalizację", "ro": "Distribuiți locația"},
    "mhRevisarPunto": {"es": "Revisar el punto antes", "en": "Check the spot first", "fr": "Vérifier le point avant", "de": "Punkt vorher prüfen", "it": "Controllare prima il punto", "nl": "Eerst het punt controleren", "zh": "先核对位置", "zht": "先核對位置", "bg": "Проверете първо точката", "pl": "Po sprawdzeniu punktu", "ro": "Verificați întâi punctul"},
    "mhCocheX": {"es": "Aquí lo dejó. Si el punto no es exacto, corríjalo.", "en": "This is where you left it. If the spot isn’t exact, correct it.", "fr": "C’est ici que vous l’avez laissée. Si le point n’est pas exact, corrigez-le.", "de": "Hier haben Sie es abgestellt. Ist der Punkt nicht genau, korrigieren Sie ihn.", "it": "L’ha lasciata qui. Se il punto non è esatto, lo corregga.", "nl": "Hier hebt u hem achtergelaten. Klopt het punt niet precies, pas het dan aan.", "zh": "您的车停在这里。如果位置不准确，可以修改。", "zht": "您的車停在這裡。如果位置不準確，可以修改。", "bg": "Тук сте я оставили. Ако точката не е точна, коригирайте я.", "pl": "Tu został zaparkowany. Jeśli punkt nie jest dokładny, można go poprawić.", "ro": "Aici ați lăsat-o. Dacă punctul nu e exact, corectați-l."},
    "mhSinNota": {"es": "Sin nota", "en": "No note", "fr": "Sans note", "de": "Ohne Notiz", "it": "Senza nota", "nl": "Geen notitie", "zh": "无备注", "zht": "無備註", "bg": "Без бележка", "pl": "Bez notatki", "ro": "Fără notă"},
    "mhCorregir": {"es": "Corregir el punto", "en": "Correct the spot", "fr": "Corriger le point", "de": "Punkt korrigieren", "it": "Correggere il punto", "nl": "Punt corrigeren", "zh": "修正位置", "zht": "修正位置", "bg": "Коригирайте точката", "pl": "Popraw punkt", "ro": "Corectați punctul"},
    "mhConNota": {"es": "La nota se conserva", "en": "The note is kept", "fr": "La note est conservée", "de": "Die Notiz bleibt erhalten", "it": "La nota si conserva", "nl": "De notitie blijft bewaard", "zh": "备注会保留", "zht": "備註會保留", "bg": "Бележката се запазва", "pl": "Notatka zostaje", "ro": "Nota se păstrează"},
    "mhMoverMapa": {"es": "Moverlo en el mapa", "en": "Move it on the map", "fr": "Le déplacer sur la carte", "de": "Auf der Karte verschieben", "it": "Spostarlo sulla mappa", "nl": "Verplaatsen op de kaart", "zh": "在地图上移动", "zht": "在地圖上移動", "bg": "Преместете я на картата", "pl": "Przesuń na mapie", "ro": "Mutați-l pe hartă"},
    "mhBuscarCalle": {"es": "Buscar una calle", "en": "Search for a street", "fr": "Chercher une rue", "de": "Straße suchen", "it": "Cercare una via", "nl": "Een straat zoeken", "zh": "搜索街道", "zht": "搜尋街道", "bg": "Търсене на улица", "pl": "Szukaj ulicy", "ro": "Căutați o stradă"},
    "mhBorrarT": {"es": "Borrar el punto", "en": "Delete the spot", "fr": "Supprimer le point", "de": "Punkt löschen", "it": "Eliminare il punto", "nl": "Punt verwijderen", "zh": "删除位置", "zht": "刪除位置", "bg": "Изтриване на точката", "pl": "Usuń punkt", "ro": "Ștergeți punctul"},
    "mhSoloCoche": {"es": "Solo el aparcamiento", "en": "Only the parking spot", "fr": "Uniquement la place de parking", "de": "Nur der Parkplatz", "it": "Solo il parcheggio", "nl": "Alleen de parkeerplek", "zh": "仅停车位置", "zht": "僅停車位置", "bg": "Само мястото за паркиране", "pl": "Tylko miejsce parkowania", "ro": "Doar locul de parcare"},
    "mhMostrarCoche": {"es": "Mostrar mi coche", "en": "Show my car", "fr": "Montrer ma voiture", "de": "Mein Auto zeigen", "it": "Mostrare la mia auto", "nl": "Mijn auto tonen", "zh": "显示我的车", "zht": "顯示我的車", "bg": "Покажете колата ми", "pl": "Pokaż mój samochód", "ro": "Arătați mașina mea"},
    "mhVolverT": {"es": "Volver al coche", "en": "Back to the car", "fr": "Retour à la voiture", "de": "Zurück zum Auto", "it": "Tornare all’auto", "nl": "Terug naar de auto", "zh": "返回停车处", "zht": "返回停車處", "bg": "Обратно до колата", "pl": "Powrót do samochodu", "ro": "Înapoi la mașină"},
    "mhVolverX": {"es": "Elija desde dónde sale y abra las indicaciones.", "en": "Choose where you’re starting from and open the directions.", "fr": "Choisissez votre point de départ et ouvrez l’itinéraire.", "de": "Wählen Sie Ihren Startpunkt und öffnen Sie die Wegbeschreibung.", "it": "Scelga da dove parte e apra le indicazioni.", "nl": "Kies waar u vertrekt en open de route.", "zh": "选择出发点，然后打开导航。", "zht": "選擇出發點，然後開啟導航。", "bg": "Изберете откъде тръгвате и отворете упътванията.", "pl": "Po wyborze punktu startu można otworzyć wskazówki.", "ro": "Alegeți de unde plecați și deschideți indicațiile."},
    "mhAbrirInd": {"es": "Abrir indicaciones", "en": "Open directions", "fr": "Ouvrir l’itinéraire", "de": "Wegbeschreibung öffnen", "it": "Aprire le indicazioni", "nl": "Route openen", "zh": "打开导航", "zht": "開啟導航", "bg": "Отворете упътванията", "pl": "Otwórz wskazówki", "ro": "Deschideți indicațiile"},
    "mhAlAbrir": {"es": "La toma el mapa de su móvil", "en": "Your phone’s map will use it", "fr": "Le plan de votre téléphone la prendra", "de": "Die Karten-App Ihres Handys ermittelt ihn", "it": "La prende la mappa del telefono", "nl": "De kaart op uw telefoon bepaalt die", "zh": "由手机地图获取", "zht": "由手機地圖取得", "bg": "Взима го картата на телефона", "pl": "Ustali ją mapa w telefonie", "ro": "O ia harta telefonului"},
    "mhDesdeMi": {"es": "Salir desde mi ubicación", "en": "Start from my location", "fr": "Partir de ma position", "de": "Von meinem Standort starten", "it": "Partire dalla mia posizione", "nl": "Vanaf mijn locatie vertrekken", "zh": "从我的位置出发", "zht": "從我的位置出發", "bg": "От моето местоположение", "pl": "Start z mojej lokalizacji", "ro": "Plecare din locația mea"},
    "mhActualizarPos": {"es": "Actualizar mi ubicación", "en": "Update my location", "fr": "Actualiser ma position", "de": "Meinen Standort aktualisieren", "it": "Aggiornare la mia posizione", "nl": "Mijn locatie bijwerken", "zh": "更新我的位置", "zht": "更新我的位置", "bg": "Обновете местоположението ми", "pl": "Zaktualizuj moją lokalizację", "ro": "Actualizați locația mea"},
    "mhRevisarPie": {"es": "Ver antes el camino", "en": "See the route first", "fr": "Voir d’abord le chemin", "de": "Weg vorher ansehen", "it": "Vedere prima il percorso", "nl": "Eerst de route bekijken", "zh": "先查看路线", "zht": "先查看路線", "bg": "Вижте първо пътя", "pl": "Z podglądem trasy", "ro": "Vedeți întâi traseul"},
    "mhOtroOrigen": {"es": "Elegir otro origen", "en": "Choose another starting point", "fr": "Choisir un autre départ", "de": "Anderen Startpunkt wählen", "it": "Scegliere un’altra partenza", "nl": "Ander vertrekpunt kiezen", "zh": "选择其他出发点", "zht": "選擇其他出發點", "bg": "Друга начална точка", "pl": "Wybierz inny punkt startu", "ro": "Alegeți alt punct de plecare"},
    "mhBuscarDir": {"es": "Buscar una dirección", "en": "Search for an address", "fr": "Chercher une adresse", "de": "Adresse suchen", "it": "Cercare un indirizzo", "nl": "Een adres zoeken", "zh": "搜索地址", "zht": "搜尋地址", "bg": "Търсене на адрес", "pl": "Szukaj adresu", "ro": "Căutați o adresă"},
    "mhCompartirCoche": {"es": "Compartir aparcamiento", "en": "Share the parking spot", "fr": "Partager la place de parking", "de": "Parkplatz teilen", "it": "Condividere il parcheggio", "nl": "Parkeerplek delen", "zh": "分享停车位置", "zht": "分享停車位置", "bg": "Споделете мястото", "pl": "Udostępnij miejsce parkowania", "ro": "Distribuiți locul de parcare"},
    "mhSinGps": {"es": "Sin su ubicación", "en": "Without your location", "fr": "Sans votre position", "de": "Ohne Ihren Standort", "it": "Senza la Sua posizione", "nl": "Zonder uw locatie", "zh": "没有您的位置", "zht": "沒有您的位置", "bg": "Без местопо\u00adложението ви", "pl": "Bez lokalizacji", "ro": "Fără locația dvs."},
    "mhSinGpsX": {"es": "Puede marcar el coche en el mapa sin activar la ubicación.", "en": "You can mark the car on the map without turning location on.", "fr": "Vous pouvez placer la voiture sur la carte sans activer la localisation.", "de": "Sie können das Auto auf der Karte markieren, ohne den Standort zu aktivieren.", "it": "Può segnare l’auto sulla mappa senza attivare la posizione.", "nl": "U kunt de auto op de kaart aanwijzen zonder uw locatie aan te zetten.", "zh": "无需开启定位，也可以在地图上标记车辆。", "zht": "無需開啟定位，也可以在地圖上標記車輛。", "bg": "Можете да отбележите колата на картата, без да включвате местоположението.", "pl": "Samochód można zaznaczyć na mapie bez włączania lokalizacji.", "ro": "Puteți marca mașina pe hartă fără să activați locația."},
    "mhUsarDir": {"es": "Con una dirección", "en": "With an address", "fr": "Avec une adresse", "de": "Mit einer Adresse", "it": "Con un indirizzo", "nl": "Met een adres", "zh": "使用地址", "zht": "使用地址", "bg": "С адрес", "pl": "Za pomocą adresu", "ro": "Cu o adresă"},
    "mhAireLibre": {"es": "Mejor al aire libre", "en": "Best outdoors", "fr": "De préférence en plein air", "de": "Am besten im Freien", "it": "Meglio all’aperto", "nl": "Liefst buiten", "zh": "最好在室外", "zht": "最好在室外", "bg": "По-добре на открито", "pl": "Najlepiej na zewnątrz", "ro": "Mai bine în aer liber"},
    "mhAjustesUbi": {"es": "Ajustes de ubicación", "en": "Location settings", "fr": "Réglages de localisation", "de": "Standort\u00adeinstellungen", "it": "Impostazioni della posizione", "nl": "Locatie-instellingen", "zh": "定位设置", "zht": "定位設定", "bg": "Настройки за местоположение", "pl": "Ustawienia lokalizacji", "ro": "Setări de localizare"},
    "mhCambiarPermiso": {"es": "Cambiar el permiso", "en": "Change the permission", "fr": "Modifier l’autorisation", "de": "Berechtigung ändern", "it": "Cambiare il permesso", "nl": "Toestemming wijzigen", "zh": "更改权限", "zht": "更改權限", "bg": "Променете разрешението", "pl": "Zmiana uprawnienia", "ro": "Schimbați permisiunea"},
    "mhAjustesApp": {"es": "Abra los ajustes del móvil, busque Tenerife Go entre las aplicaciones y permita la ubicación.", "en": "Open your phone’s settings, find Tenerife Go among the apps and allow location.", "fr": "Ouvrez les réglages du téléphone, cherchez Tenerife Go parmi les applications et autorisez la localisation.", "de": "Öffnen Sie die Einstellungen des Handys, suchen Sie Tenerife Go unter den Apps und erlauben Sie den Standort.", "it": "Apra le impostazioni del telefono, cerchi Tenerife Go tra le app e consenta la posizione.", "nl": "Open de instellingen van uw telefoon, zoek Tenerife Go bij de apps en sta locatie toe.", "zh": "打开手机设置，在应用中找到 Tenerife Go，并允许使用位置。", "zht": "開啟手機設定，在應用程式中找到 Tenerife Go，並允許使用位置。", "bg": "Отворете настройките на телефона, намерете Tenerife Go сред приложенията и разрешете местоположението.", "pl": "W ustawieniach telefonu trzeba znaleźć Tenerife Go wśród aplikacji i zezwolić na lokalizację.", "ro": "Deschideți setările telefonului, căutați Tenerife Go printre aplicații și permiteți locația."},
    "mhAjustesWeb": {"es": "La ubicación tiene que estar permitida en dos sitios: en los ajustes del móvil, para su navegador, y en el navegador, para {d}.", "en": "Location has to be allowed in two places: in your phone’s settings, for your browser, and in the browser, for {d}.", "fr": "La localisation doit être autorisée à deux endroits : dans les réglages du téléphone, pour votre navigateur, et dans le navigateur, pour {d}.", "de": "Der Standort muss an zwei Stellen erlaubt sein: in den Einstellungen des Handys für Ihren Browser und im Browser für {d}.", "it": "La posizione deve essere consentita in due punti: nelle impostazioni del telefono, per il browser, e nel browser, per {d}.", "nl": "Locatie moet op twee plaatsen zijn toegestaan: in de instellingen van uw telefoon voor uw browser, en in de browser voor {d}.", "zh": "需要在两处允许定位：在手机设置中允许浏览器，在浏览器中允许 {d}。", "zht": "需要在兩處允許定位：在手機設定中允許瀏覽器，在瀏覽器中允許 {d}。", "bg": "Местоположението трябва да е разрешено на две места: в настройките на телефона – за браузъра, и в браузъра – за {d}.", "pl": "Lokalizacja musi być dozwolona w dwóch miejscach: w ustawieniach telefonu dla przeglądarki i w przeglądarce dla {d}.", "ro": "Locația trebuie permisă în două locuri: în setările telefonului, pentru browser, și în browser, pentru {d}."},
    "mhAjustesFin": {"es": "Al volver, toque «Probar otra vez».", "en": "When you come back, tap “Try again”.", "fr": "En revenant, touchez « Réessayer ».", "de": "Tippen Sie danach auf „Erneut versuchen“.", "it": "Al ritorno, tocchi «Riprovare».", "nl": "Tik daarna op “Opnieuw proberen”.", "zh": "返回后，点按“重试”。", "zht": "返回後，點按「重試」。", "bg": "Като се върнете, докоснете „Опитайте отново“.", "pl": "Po powrocie trzeba dotknąć „Spróbuj ponownie”.", "ro": "La întoarcere, atingeți „Încercați din nou”."},
    "mhCalleX": {"es": "Escriba una calle, un pueblo o un lugar de Tenerife.", "en": "Type a street, a town or a place in Tenerife.", "fr": "Saisissez une rue, une localité ou un lieu de Tenerife.", "de": "Geben Sie eine Straße, einen Ort oder einen Platz auf Teneriffa ein.", "it": "Scriva una via, una località o un luogo di Tenerife.", "nl": "Typ een straat, een plaats of een plek op Tenerife.", "zh": "输入特内里费的街道、城镇或地点。", "zht": "輸入特內里費的街道、城鎮或地點。", "bg": "Напишете улица, населено място или обект в Тенерифе.", "pl": "Można wpisać ulicę, miejscowość lub miejsce na Teneryfie.", "ro": "Scrieți o stradă, o localitate sau un loc din Tenerife."},
    "mhCallePh": {"es": "Calle, pueblo o lugar", "en": "Street, town or place", "fr": "Rue, localité ou lieu", "de": "Straße, Ort oder Platz", "it": "Via, località o luogo", "nl": "Straat, plaats of plek", "zh": "街道、城镇或地点", "zht": "街道、城鎮或地點", "bg": "Улица, населено място или обект", "pl": "Ulica, miejscowość lub miejsce", "ro": "Stradă, localitate sau loc"},
    "mhNadaDir": {"es": "No hay nada con ese nombre en Tenerife.", "en": "There’s nothing with that name in Tenerife.", "fr": "Rien à ce nom à Tenerife.", "de": "Auf Teneriffa gibt es nichts mit diesem Namen.", "it": "A Tenerife non c’è nulla con questo nome.", "nl": "Er is op Tenerife niets met die naam.", "zh": "特内里费没有这个名称的结果。", "zht": "特內里費沒有這個名稱的結果。", "bg": "Няма нищо с това име в Тенерифе.", "pl": "Na Teneryfie nic się tak nie nazywa.", "ro": "Nu există nimic cu acest nume în Tenerife."},
    "mhMasDir": {"es": "Buscar también calles", "en": "Search streets too", "fr": "Chercher aussi des rues", "de": "Auch Straßen suchen", "it": "Cercare anche le vie", "nl": "Ook straten zoeken", "zh": "同时搜索街道", "zht": "同時搜尋街道", "bg": "Търсене и на улици", "pl": "Szukaj też ulic", "ro": "Căutați și străzi"},
    "mhDirNo": {"es": "La búsqueda de calles no responde. Pruebe otra vez o marque el punto en el mapa.", "en": "The street search isn’t responding. Try again or mark the spot on the map.", "fr": "La recherche de rues ne répond pas. Réessayez ou placez le point sur la carte.", "de": "Die Straßensuche antwortet nicht. Versuchen Sie es erneut oder markieren Sie den Punkt auf der Karte.", "it": "La ricerca delle vie non risponde. Riprovi o segni il punto sulla mappa.", "nl": "De stratenzoeker reageert niet. Probeer het opnieuw of wijs het punt aan op de kaart.", "zh": "街道搜索没有响应。请重试，或在地图上标记位置。", "zht": "街道搜尋沒有回應。請重試，或在地圖上標記位置。", "bg": "Търсенето на улици не отговаря. Опитайте отново или отбележете точката на картата.", "pl": "Wyszukiwanie ulic nie odpowiada. Można spróbować ponownie albo zaznaczyć punkt na mapie.", "ro": "Căutarea străzilor nu răspunde. Încercați din nou sau marcați punctul pe hartă."},
    "mhBorrarX": {"es": "Su día y sus favoritos se conservan.", "en": "Your day and your favourites are kept.", "fr": "Votre journée et vos favoris sont conservés.", "de": "Ihr Tag und Ihre Favoriten bleiben erhalten.", "it": "La Sua giornata e i Suoi preferiti si conservano.", "nl": "Uw dag en uw favorieten blijven bewaard.", "zh": "您的行程和收藏会保留。", "zht": "您的行程和收藏會保留。", "bg": "Денят ви и любимите ви се запазват.", "pl": "Plan dnia i ulubione zostają.", "ro": "Ziua și favoritele dvs. se păstrează."},
    "mhBorrarQue": {"es": "Se quitarán de este móvil la posición y la nota. Podrá deshacerlo durante unos segundos.", "en": "The spot and the note will be removed from this phone. You’ll have a few seconds to undo it.", "fr": "La position et la note seront supprimées de ce téléphone. Vous aurez quelques secondes pour annuler.", "de": "Position und Notiz werden von diesem Handy gelöscht. Sie können es ein paar Sekunden lang rückgängig machen.", "it": "La posizione e la nota verranno tolte da questo telefono. Avrà qualche secondo per annullare.", "nl": "De positie en de notitie worden van deze telefoon verwijderd. U kunt het een paar seconden ongedaan maken.", "zh": "将从这部手机删除位置和备注。几秒内可以撤销。", "zht": "將從這支手機刪除位置和備註。幾秒內可以復原。", "bg": "Мястото и бележката ще се изтрият от този телефон. Няколко секунди ще можете да отмените.", "pl": "Pozycja i notatka znikną z tego telefonu. Przez kilka sekund można to cofnąć.", "ro": "Poziția și nota vor fi șterse de pe acest telefon. Veți putea anula timp de câteva secunde."},
    "mhEditar": {"es": "Editar en su lugar", "en": "Edit instead", "fr": "Modifier plutôt", "de": "Stattdessen bearbeiten", "it": "Modificare invece", "nl": "In plaats daarvan bewerken", "zh": "改为编辑", "zht": "改為編輯", "bg": "Вместо това редактирайте", "pl": "Edycja zamiast usunięcia", "ro": "Editați în schimb"},
    "mhEditarX": {"es": "Cambiar la nota o la posición", "en": "Change the note or the spot", "fr": "Changer la note ou la position", "de": "Notiz oder Position ändern", "it": "Cambiare la nota o la posizione", "nl": "De notitie of de positie wijzigen", "zh": "更改备注或位置", "zht": "更改備註或位置", "bg": "Променете бележката или мястото", "pl": "Notatka albo pozycja", "ro": "Schimbați nota sau poziția"},
    "mhBorrarYa": {"es": "Borrar de este móvil", "en": "Delete from this phone", "fr": "Supprimer de ce téléphone", "de": "Von diesem Handy löschen", "it": "Eliminare da questo telefono", "nl": "Van deze telefoon verwijderen", "zh": "从这部手机删除", "zht": "從這支手機刪除", "bg": "Изтриване от този телефон", "pl": "Usuń z tego telefonu", "ro": "Ștergeți de pe acest telefon"},
    "mhBorrarYaX": {"es": "Se puede deshacer", "en": "You can undo it", "fr": "Annulation possible", "de": "Kann rückgängig gemacht werden", "it": "Si può annullare", "nl": "Kan ongedaan worden gemaakt", "zh": "可以撤销", "zht": "可以復原", "bg": "Може да се отмени", "pl": "Można cofnąć", "ro": "Se poate anula"},
    "mhBorrado": {"es": "Punto borrado", "en": "Spot deleted", "fr": "Point supprimé", "de": "Punkt gelöscht", "it": "Punto eliminato", "nl": "Punt verwijderd", "zh": "位置已删除", "zht": "位置已刪除", "bg": "Точката е изтрита", "pl": "Punkt usunięty", "ro": "Punct șters"},
    "mhCancelar": {"es": "Cancelar y volver", "en": "Cancel and go back", "fr": "Annuler et revenir", "de": "Abbrechen und zurück", "it": "Annullare e tornare", "nl": "Annuleren en terug", "zh": "取消并返回", "zht": "取消並返回", "bg": "Отказ и назад", "pl": "Anuluj i wróć", "ro": "Anulați și reveniți"},
    "mhCompartirX": {"es": "Compruebe qué punto va a enviar y a quién.", "en": "Check which spot you’re sending and to whom.", "fr": "Vérifiez quel point vous envoyez et à qui.", "de": "Prüfen Sie, welchen Punkt Sie senden und an wen.", "it": "Controlli quale punto invia e a chi.", "nl": "Controleer welk punt u verstuurt en naar wie.", "zh": "请确认要发送的位置和收件人。", "zht": "請確認要傳送的位置和收件人。", "bg": "Проверете коя точка изпращате и на кого.", "pl": "Warto sprawdzić, który punkt jest wysyłany i do kogo.", "ro": "Verificați ce punct trimiteți și cui."},
    "mhSinPos": {"es": "Todavía sin posición", "en": "No location yet", "fr": "Pas encore de position", "de": "Noch kein Standort", "it": "Ancora senza posizione", "nl": "Nog geen locatie", "zh": "尚无位置", "zht": "尚無位置", "bg": "Още няма местоположение", "pl": "Brak pozycji", "ro": "Încă fără locație"},
    "mhVaAEnviar": {"es": "Esto es lo que se envía", "en": "This is what gets sent", "fr": "Voici ce qui est envoyé", "de": "Das wird gesendet", "it": "Ecco che cosa si invia", "nl": "Dit wordt verstuurd", "zh": "将发送的内容", "zht": "將傳送的內容", "bg": "Това се изпраща", "pl": "To zostanie wysłane", "ro": "Aceasta se trimite"},
    "mhIncluirNota": {"es": "Incluir la nota", "en": "Include the note", "fr": "Inclure la note", "de": "Notiz mitsenden", "it": "Includere la nota", "nl": "Notitie meesturen", "zh": "包含备注", "zht": "包含備註", "bg": "Включете бележката", "pl": "Dołącz notatkę", "ro": "Includeți nota"},
    "mhMiPosAhora": {"es": "Mi ubicación actual", "en": "My current location", "fr": "Ma position actuelle", "de": "Mein aktueller Standort", "it": "La mia posizione attuale", "nl": "Mijn huidige locatie", "zh": "我的当前位置", "zht": "我的目前位置", "bg": "Текущото ми местоположение", "pl": "Moja obecna lokalizacja", "ro": "Locația mea actuală"},
    "mhPrecisionLuego": {"es": "Con su margen de error", "en": "With its margin of error", "fr": "Avec sa marge d’erreur", "de": "Mit Genauigkeitsangabe", "it": "Con il margine di errore", "nl": "Met de foutmarge", "zh": "附误差范围", "zht": "附誤差範圍", "bg": "С възможната грешка", "pl": "Z marginesem błędu", "ro": "Cu marja de eroare"},
    "mhUsarCoche": {"es": "Usar el aparcamiento", "en": "Use the parking spot", "fr": "Utiliser la place de parking", "de": "Parkplatz verwenden", "it": "Usare il parcheggio", "nl": "De parkeerplek gebruiken", "zh": "使用停车位置", "zht": "使用停車位置", "bg": "Мястото на колата", "pl": "Użyj miejsca parkowania", "ro": "Folosiți locul de parcare"},
    "mhSinEnviar": {"es": "Salir sin enviar", "en": "Leave without sending", "fr": "Quitter sans envoyer", "de": "Ohne Senden verlassen", "it": "Uscire senza inviare", "nl": "Weggaan zonder te versturen", "zh": "不发送并退出", "zht": "不傳送並離開", "bg": "Изход без изпращане", "pl": "Wyjście bez wysyłania", "ro": "Ieșiți fără a trimite"},
    "mhDestinatario": {"es": "Elegir destinatario", "en": "Choose who to send it to", "fr": "Choisir le destinataire", "de": "Empfänger wählen", "it": "Scegliere il destinatario", "nl": "Ontvanger kiezen", "zh": "选择收件人", "zht": "選擇收件人", "bg": "Изберете получател", "pl": "Wybierz odbiorcę", "ro": "Alegeți destinatarul"},
    "mhCopiar": {"es": "Copiar", "en": "Copy", "fr": "Copier", "de": "Kopieren", "it": "Copiare", "nl": "Kopiëren", "zh": "复制", "zht": "複製", "bg": "Копирайте", "pl": "Skopiuj", "ro": "Copiați"},
    "mhMensajeCoche": {"es": "El coche está aquí: {c}", "en": "The car is here: {c}", "fr": "La voiture est ici : {c}", "de": "Das Auto steht hier: {c}", "it": "L’auto è qui: {c}", "nl": "De auto staat hier: {c}", "zh": "车在这里：{c}", "zht": "車在這裡：{c}", "bg": "Колата е тук: {c}", "pl": "Samochód stoi tutaj: {c}", "ro": "Mașina este aici: {c}"}
  };
  Object.keys(MODOS_HOY_UI).forEach(function (k) { U.UI[k] = MODOS_HOY_UI[k]; });

  /* dibujos de linea de Lucide (ISC: vendor/LICENSE-lucide.txt) */
  var MIS_ICO = {
    'activity': '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
    'calendar-check': '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="m9 15 2 2 4-4"/>',
    'calendar-plus': '<path d="M16 18h6"/><path d="M16 2v3"/><path d="M19 15v6"/><path d="M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3"/><path d="M3 9h18"/><path d="M8 2v3"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'cloud': '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"/>',
    'cloud-drizzle': '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M8 19v1"/><path d="M8 14v1"/><path d="M16 19v1"/><path d="M16 14v1"/><path d="M12 21v1"/><path d="M12 16v1"/>',
    'cloud-fog': '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 17H7"/><path d="M17 21H9"/>',
    'cloud-lightning': '<path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"/><path d="m13 12-3 5h4l-3 5"/>',
    'cloud-moon': '<path d="M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"/><path d="M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"/>',
    'cloud-off': '<path d="M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057"/><path d="M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78"/><path d="m2 2 20 20"/>',
    'cloud-rain': '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>',
    'cloud-snow': '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M8 15h.01"/><path d="M8 19h.01"/><path d="M12 17h.01"/><path d="M12 21h.01"/><path d="M16 15h.01"/><path d="M16 19h.01"/>',
    'cloud-sun-rain': '<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24"/><path d="M11 20v2"/><path d="M7 19v2"/>',
    'copy': '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    'drama': '<path d="M10 11h.01"/><path d="M14 6h.01"/><path d="M18 6h.01"/><path d="M6.5 13.1h.01"/><path d="M22 5c0 9-4 12-6 12s-6-3-6-12q0-3 6-3c6 0 6 1 6 3"/><path d="M17.4 9.9c-.8.8-2 .8-2.8 0"/><path d="M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7"/><path d="M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4"/>',
    'droplet': '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7"/>',
    'gauge': '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    'haze': '<path d="m5.2 6.2 1.4 1.4"/><path d="M2 13h2"/><path d="M20 13h2"/><path d="m17.4 7.6 1.4-1.4"/><path d="M22 17H2"/><path d="M22 21H2"/><path d="M16 13a4 4 0 0 0-8 0"/><path d="M12 5V2.5"/>',
    'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'octagon-x': '<path d="m15 9-6 6"/><path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"/><path d="m9 9 6 6"/>',
    'phone': '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
    'piggy-bank': '<path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z"/><path d="M16 10h.01"/><path d="M2 8v1a2 2 0 0 0 2 2h1"/>',
    'shield-alert': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    'snowflake': '<path d="m10 20-1.25-2.5L6 18"/><path d="M10 4 8.75 6.5 6 6"/><path d="m14 20 1.25-2.5L18 18"/><path d="m14 4 1.25 2.5L18 6"/><path d="m17 21-3-6h-4"/><path d="m17 3-3 6 1.5 3"/><path d="M2 12h6.5L10 9"/><path d="m20 10-1.5 2 1.5 2"/><path d="M22 12h-6.5L14 15"/><path d="m4 10 1.5 2L4 14"/><path d="m7 21 3-6-1.5-3"/><path d="m7 3 3 6h4"/>',
    'thermometer-snowflake': '<path d="m10 20-1.25-2.5L6 18"/><path d="M10 4 8.75 6.5 6 6"/><path d="M10.585 15H10"/><path d="M2 12h6.5L10 9"/><path d="M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z"/><path d="m4 10 1.5 2L4 14"/><path d="m7 21 3-6-1.5-3"/><path d="m7 3 3 6h2"/>',
    'waves-ladder': '<path d="M19 5a2 2 0 0 0-2 2v11"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M7 13h10"/><path d="M7 9h10"/><path d="M9 5a2 2 0 0 0-2 2v11"/>',
    'wind': '<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>'
  };
  Object.keys(MIS_ICO).forEach(function (k) { ICO[k] = MIS_ICO[k]; });

  /* >>> avisos: los escribe tools/modos_avisos.py */
  /* cada zona: su codigo, donde va su letrero, su dibujo y su costa */
  var ZONAS = {
    n: { c: "659601", lat: 28.3151, lng: -16.6215,
      p: "M19.5 129.2l1.5-0.7l-0.6-4.4l2.3-3.4l5-2l5.6 0.8l2-1l0.2-1.4l1.3 0.7l4.1-1.8l0.6-1.9l3.2-0.1l4.9-5.3l2.8 0.2l0.4-1.5l3.3-1l2.8 0.1l0.3 2l6.3 5.3l1.8-1.2l3.9 1l1 1.5l3.8-0.9l5.7 1.2l1.7-1.3l4.9 2.2l3.8-4.1l2.8-1.1l3.2 2.7l0.6-3.1l1.9-2.1l4.1 2.1l3.2-0.3l2.5-1.5l-0.2-4.2l5.6 2.8l1.9-1.6l-0.5-1.3l1.2-2.3l4.4 1.4l1.9-1.2l1.9 2.5l3.7-1.1l2.6 1.9l3.9-0.9l9.3 1l3-3l3.1 1.2l3.9-3.1l2.3 0.1l2.4-3.5l1.4 0.6l3.1-3.4l3.2 0.5l1.3-1.4l1.5 0.2l-0.3 1.6l2.8 0.1l8.4-1.3l3.5-2.4l2.3-6.1l8.1-1.1l2.5-3.4l-1.3-2.8l2.3-0.1l0.6-2.1l2.4 0.9l1.6-1.1l-0.3-3.7l2.6-2l-0.7-1.9l2.6 1.4l0.2-2.8l5.5-3.3l0.5 0.8l4.1 3.8l8.8 21.2l-3.1 2.7l-0.9 4.3l-5.9 2.9l-1 5.3l-8.3 2.5l-0.5 2l-1.4-0.5l-5 6.1l-1.5 8.2l-5.8 3.3l-1.4 7.7l-5.4 7.3l-0.1 2.2l-4.8 3.5l-4.2-0.7l-3.6 3.5l-0.8 3.1l-5.6 3.1l1.2 4.9l-0.6 2.6l-1.7 0l-0.8 6l-10.2 6.5l-6 7.2l-10.6 3.2l-0.5 2.7l-6 3.2l-8.4-0.4l-8.8-5.4l-1.2-16.4l1.7-8.7l-8.2-1.2l-16.8-7.1l-23.4-12.2l-3.3 1.8l-2.8-1.5l-2.2 1.5l-0.9 1.9l1.9 6.2l-4.2-0.2l-0.7 2.2l-5.2 2.3l-1.6 3.7l-0.8 0.6l-2.4-0.6l-1.6-3.7l0.7-2.2l-1.9-0.9l-1.8-4.2l-3.5-1.5l-0.3-4.3l-4.6-3.7l-2-3.5l0.3-1.5l-4.1-3.2z",
      o: "M48.1 159.7l0 0l-2.4-0.6l-1.6-3.7l0.7-2.2l-1.9-0.9l-1.8-4.2l-3.5-1.5l-0.3-4.3l-4.6-3.7l-2-3.5l0.3-1.5l-4.1-3.2l-7.4-1.2l1.5-0.7l-0.6-4.4l2.3-3.4l5-2l5.6 0.8l2-1l0.2-1.4l1.3 0.7l4.1-1.8l0.6-1.9l3.2-0.1l4.9-5.3l2.8 0.2l0.4-1.5l3.3-1l2.8 0.1l0.3 2l6.3 5.3l1.8-1.2l3.9 1l1 1.5l3.8-0.9l5.7 1.2l1.7-1.3l4.9 2.2l3.8-4.1l2.8-1.1l3.2 2.7l0.6-3.1l1.9-2.1l4.1 2.1l3.2-0.3l2.5-1.5l-0.2-4.2l5.6 2.8l1.9-1.6l-0.5-1.3l1.2-2.3l4.4 1.4l1.9-1.2l1.9 2.5l3.7-1.1l2.6 1.9l3.9-0.9l9.3 1l3-3l3.1 1.2l3.9-3.1l2.3 0.1l2.4-3.5l1.4 0.6l3.1-3.4l3.2 0.5l1.3-1.4l1.5 0.2l-0.3 1.6l2.8 0.1l8.4-1.3l3.5-2.4l2.3-6.1l8.1-1.1l2.5-3.4l-1.3-2.8l2.3-0.1l0.6-2.1l2.4 0.9l1.6-1.1l-0.3-3.7l2.6-2l-0.7-1.9l2.6 1.4l0.2-2.8l5.5-3.3l0 0" },
    m: { c: "659602", lat: 28.4762, lng: -16.3409,
      p: "M214.1 64l0.4-0.3l1.4-3.1l-0.1-3.2l2.5-4.4l-0.6-2.4l4.2-4.1l4.8-3l0.4-2l4.5-3.5l3.4-0.9l4.7 1l4.2-1.9l0.4-1.4l7.8-1.9l0.1-6l1.7-2.6l2.6-1l1.7 0.3l1.4 3.1l3-1.3l4.3 2.3l1.2-1.2l2 0.4l1.2-2.4l2.9 2.1l2-2.8l6.1 3.7l5.4-0.9l7.8 2.8l6.7-1.4l2.1-2.2l3.2 0.7l8.2-6.1l1.4 0.7l4.1-2l10 3.3l-0.6 2.8l2.7 1.5l0.5 3.3l2.5 2.2l-0.2 3.7l-2.9 2.1l-0.5 4.2l1.2 2.1l-2.9-1.3l-2.2 1.6l0.1 1.9l-1.7 1l-0.1 1.6l-5.2-0.6l-4.5 1.9l-12.8 10l-6.2 1.8l-1.3 1.9l-2.3 1.8l-1.2 0.3l3.2-2l0-1.2l-2.8 0.7l-0.7 1.6l-3.1-0.3l-3.4 5.8l1.3 0.9l0.7-1.2l1.9-2.5l-2.6 4.1l-1.9 6.3l-1.7 0.3l-0.9 2l-5.1 0.5l-5.4 6.9l-4.4 3.3l-3.6 5.4l-6.6 4.4l-1 2l-3.1-1l-2.2 0.8l-5.3 6.2l-5.1 3.2l-1.4 7.8l-2.4 3.5l1.9 6.9l-1.3-0.3l-6.3 0l-5.3-2.9l-19.5-17l0.8-2.9l8.3-2.5l1-5.3l5.9-2.9l0.9-4.3l3.1-2.7l-8.8-21.2l-4.1-3.8z",
      o: "M214.1 64l0 0l0.4-0.3l1.4-3.1l-0.1-3.2l2.5-4.4l-0.6-2.4l4.2-4.1l4.8-3l0.4-2l4.5-3.5l3.4-0.9l4.7 1l4.2-1.9l0.4-1.4l7.8-1.9l0.1-6l1.7-2.6l2.6-1l1.7 0.3l1.4 3.1l3-1.3l4.3 2.3l1.2-1.2l2 0.4l1.2-2.4l2.9 2.1l2-2.8l6.1 3.7l5.4-0.9l7.8 2.8l6.7-1.4l2.1-2.2l3.2 0.7l8.2-6.1l1.4 0.7l4.1-2l10 3.3l-0.6 2.8l2.7 1.5l0.5 3.3l2.5 2.2l-0.2 3.7l-2.9 2.1l-0.5 4.2l1.2 2.1l-2.9-1.3l-2.2 1.6l0.1 1.9l-1.7 1l-0.1 1.6l-5.2-0.6l-4.5 1.9l-12.8 10l-6.2 1.8l-1.3 1.9l-2.3 1.8l-1.2 0.3l3.2-2l0-1.2l-2.8 0.7l-0.7 1.6l-3.1-0.3l-3.4 5.8l1.3 0.9l0.7-1.2l1.9-2.5l-2.6 4.1l-1.9 6.3l-1.7 0.3l-0.9 2l-5.1 0.5l-5.4 6.9l-4.4 3.3l-3.6 5.4l-6.6 4.4l-1 2l-3.1-1l-2.2 0.8l-5.3 6.2l-5.1 3.2l-1.4 7.8l-2.4 3.5l1.9 6.9l-0.1 0" },
    e: { c: "659603", lat: 28.1245, lng: -16.5815,
      p: "M207.8 109.5l-0.3 0.9l19.5 17l5.3 2.9l6.3 0l1.3 0.3l2.2 8.6l-0.9 6.7l-8.6 8.7l0.3 3.4l-1.8 5.7l-5.8 9l-3 9.2l-5.7 8.7l1.3 2.5l-2.5 4.6l0.6 3.1l-1.4 3.6l1.7 2.2l-0.8 1.9l-1.7-0.1l-1.2 3.4l3.4 3.3l-2.9 3.7l-2.5-0.4l-0.9 3.1l-2.6 0.1l-0.1 2.4l-5.7 4.5l-0.3 3.4l-3.2 1.6l-0.2 1.7l-6.9 6.4l0.4 2.3l-1.4 2.7l-4.1 0.9l-1.3 4l-3.5 3.8l-2 0l-0.8 2.9l-3.5 1.3l-1.1 3.1l-2.7 0.3l-0.7 2.5l1.3 1.6l-2.7 3.6l-4.2-2.9l-14.9 1.1l-7 4.4l-4.8 0.2l-2.3 3.9l-2.7 0.3l-2.2 2.4l-2.5-1.7l-2.5 0.8l-3.2-1.1l-1 2.2l-1.8-0.5l-2.9 2.9l-5.9-0.8l-4-2.7l-1.5-2.9l1.2-6.9l-1.8-2.3l-0.7-6.2l-2.4-1.4l0 1.8l-2.9-2.7l-3.1 0.5l-1.8-1.6l1.8-4.7l-0.6-3.9l-1.6-2l0-3.8l-4.6-2.5l-1.1-2.7l-2.6-1.3l-0.8-3.1l-3.2-0.6l-4-4.7l-9.7-16.8l-1.5-7.8l-4.6-2.4l-3.7-8.3l-3.2-3.7l-0.6-7.9l-1.7-0.6l0.2-3.5l-1.6-1.7l3.5-7.6l-1.4-4l-3.7-1.9l0.3-1.9l-1.2-0.3l0.8-0.6l1.6-3.7l5.2-2.3l0.7-2.2l4.2 0.2l-1.9-6.2l0.9-1.9l2.2-1.5l2.8 1.5l3.3-1.8l23.4 12.2l16.8 7.1l8.2 1.2l-1.7 8.7l1.2 16.4l8.8 5.4l8.4 0.4l6-3.2l0.5-2.7l10.6-3.2l6-7.2l10.2-6.5l0.8-6l1.7 0l0.6-2.6l-1.2-4.9l5.6-3.1l0.8-3.1l3.6-3.5l4.2 0.7l4.8-3.5l0.1-2.2l5.4-7.3l1.4-7.7l5.8-3.3l1.5-8.2l5-6.1z",
      o: "M239.8 130.6l0.1 0l2.2 8.6l-0.9 6.7l-8.6 8.7l0.3 3.4l-1.8 5.7l-5.8 9l-3 9.2l-5.7 8.7l1.3 2.5l-2.5 4.6l0.6 3.1l-1.4 3.6l1.7 2.2l-0.8 1.9l-1.7-0.1l-1.2 3.4l3.4 3.3l-2.9 3.7l-2.5-0.4l-0.9 3.1l-2.6 0.1l-0.1 2.4l-5.7 4.5l-0.3 3.4l-3.2 1.6l-0.2 1.7l-6.9 6.4l0.4 2.3l-1.4 2.7l-4.1 0.9l-1.3 4l-3.5 3.8l-2 0l-0.8 2.9l-3.5 1.3l-1.1 3.1l-2.7 0.3l-0.7 2.5l1.3 1.6l-2.7 3.6l-4.2-2.9l-14.9 1.1l-7 4.4l-4.8 0.2l-2.3 3.9l-2.7 0.3l-2.2 2.4l-2.5-1.7l-2.5 0.8l-3.2-1.1l-1 2.2l-1.8-0.5l-2.9 2.9l-5.9-0.8l-4-2.7l-1.5-2.9l1.2-6.9l-1.8-2.3l-0.7-6.2l-2.4-1.4l0 1.8l-2.9-2.7l-3.1 0.5l-1.8-1.6l1.8-4.7l-0.6-3.9l-1.6-2l0-3.8l-4.6-2.5l-1.1-2.7l-2.6-1.3l-0.8-3.1l-3.2-0.6l-4-4.7l-9.7-16.8l-1.5-7.8l-4.6-2.4l-3.7-8.3l-3.2-3.7l-0.6-7.9l-1.7-0.6l0.2-3.5l-1.6-1.7l3.5-7.6l-1.4-4l-3.7-1.9l0.3-1.9l-1.2-0.3l0 0" }
  };
  /* cada municipio: su ficha, su codigo del INE (el de su pagina en aemet.es) y su zona de aviso */
  var MUNIS = [
    ['ciudad-adeje', '38001', 'e'], ['ciudad-arafo', '38004', 'e'], ['ciudad-arico', '38005', 'e'], ['ciudad-arona', '38006', 'e'], ['ciudad-buenavista', '38010', 'n'],
    ['ciudad-candelaria', '38011', 'm'], ['ciudad-fasnia', '38012', 'e'], ['ciudad-garachico', '38015', 'n'], ['ciudad-granadilla', '38017', 'e'], ['ciudad-guancha', '38018', 'n'],
    ['nucleo-guia-isora', '38019', 'e'], ['ciudad-guimar', '38020', 'e'], ['ciudad-icod', '38022', 'n'], ['ciudad-laguna', '38023', 'm'], ['ciudad-matanza', '38025', 'n'],
    ['ciudad-orotava', '38026', 'n'], ['ciudad-puerto-cruz', '38028', 'n'], ['ciudad-realejos', '38031', 'n'], ['ciudad-rosario', '38032', 'm'], ['ciudad-san-juan-rambla', '38034', 'n'],
    ['ciudad-san-miguel', '38035', 'e'], ['ciudad-santa-cruz', '38038', 'm'], ['ciudad-santa-ursula', '38039', 'n'], ['ciudad-santiago-teide', '38040', 'e'], ['ciudad-sauzal', '38041', 'n'],
    ['ciudad-silos', '38042', 'n'], ['ciudad-tacoronte', '38043', 'm'], ['ciudad-tanque', '38044', 'n'], ['ciudad-tegueste', '38046', 'm'], ['ciudad-victoria', '38051', 'n'],
    ['ciudad-vilaflor', '38052', 'e']
  ];
  /* <<< avisos */

  function $(id) { return D.getElementById(id); }
  function activo() { return !!(S.modo && U.movil()); }
  function mayus(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }
  function punto1(s) { return /[.!?。！？]$/.test(s) ? s : s + (G.zh() ? '。' : '.'); }
  function red(u) { return function () { var a = h('a', { href: u, target: '_blank', rel: 'noopener noreferrer' }); a.click(); }; }
  function dominio(u) { var m = /^https:\/\/(?:www\.)?([^/]+)/.exec(u || ''); return m ? m[1] : ''; }
  /* el boton grande, cuando lleva fuera de la app: es un enlace, y lo dice su dibujo */
  function pieFuera(o) { return h('div', { cls: 'mo-pie' }, h('a', { cls: 'mo-pri', 'data-op': 'principal', href: o.u, target: '_blank', rel: 'noopener noreferrer' }, [h('span', { txt: o.t }), h('span', { cls: 'fl', 'aria-hidden': 'true' }, ic(o.i || 'external-link'))])); }
  function h2(txt) { return h('h2', { cls: 'mo-h2', txt: txt }); }
  function ayuda(txt) { return h('p', { cls: 'mo-ayu', txt: txt }); }
  function espera() { return h('div', { cls: 'mo-esp', role: 'status', 'aria-label': T('mhCargando') }, [h('i'), h('i'), h('i')]); }
  /* una fila de una lista: dibujo, titulo, letra pequeña y, a la derecha, lo que se compara */
  function fila(o) {
    var ks = [o.r || h('span', { cls: 'r' + (o.rc ? ' ' + o.rc : '') }, ic(o.i)), h('span', { cls: 't' }, [h('strong', { txt: o.t }), o.s ? h('small', { txt: o.s }) : null, o.e || null]), o.d || null, o.f && !o.d ? ic(o.fl || 'chevron-right', 'mo-fl') : null];
    return o.f ? bt({ cls: 'mo-fl-l' + (o.cls ? ' ' + o.cls : ''), 'data-k': o.k, 'data-op': o.id, 'aria-pressed': o.si == null ? null : String(!!o.si), toque: o.f }, ks) : h('div', { cls: 'mo-fl-l' + (o.cls ? ' ' + o.cls : '') }, ks);
  }
  function lista(l, cls) { return h('div', { cls: 'mo-lst' + (cls ? ' ' + cls : '') }, l); }
  /* una tarjeta que dice como esta la cosa: bien, ojo o mal */
  function estado(o) { return h('section', { cls: 'mo-tj est ' + (o.cls || '') }, [h('div', { cls: 'cab' }, [h('span', { cls: 'r' }, ic(o.i)), h('h2', { txt: o.t })]), o.x ? h('p', { txt: o.x }) : null].concat(o.ks || [])); }

  /* ── LO QUE SE RECUERDA ── */
  var CLAVE = 'tenerife.hoy';
  function leer() {
    var d = null; try { d = JSON.parse(localStorage.getItem(CLAVE)); } catch (e) {}
    d = d && d.v === 1 ? d : {};
    var txt = function (x) { return typeof x === 'string' && x.length < 60 ? x : ''; };
    return { v: 1, zona: txt(d.zona), comb: d.comb === 'diesel' ? 'diesel' : 'g95', radio: GAS_CERCA_RADIOS.indexOf(d.radio) >= 0 ? d.radio : 10, orden: d.orden === 'km' ? 'km' : 'precio', muni: txt(d.muni),
      sigue: Array.isArray(d.sigue) ? d.sigue.filter(function (x) { return txt(x); }).slice(0, 40) : [] };
  }
  var R = leer();
  function recordar() { try { localStorage.setItem(CLAVE, JSON.stringify(R)); return true; } catch (e) { return false; } }

  /* ── EL PANEL Y SUS PAGINAS ── */
  var P = null, PILA = [], foco = null, PINTA = {}, DECOCHE = { coche: 1, volver: 1, singps: 1, borrar: 1, compartir: 1, calle: 1 };
  var SECCION = {};   // la pestaña de la barra de las paginas de otros trozos que no son de «Más»
  function abierto() { return !!P && P.classList.contains('open'); }
  function arriba() { return PILA[PILA.length - 1] || null; }
  function viendo() { var a = arriba(); return abierto() && !!a && Array.prototype.indexOf.call(arguments, a.v) >= 0; }
  function apuntarY() { var a = arriba(); if (a && abierto()) a.y = P.scrollTop; }
  /* debajo puede haber un modulo de los que ocupan la pantalla entera (el pase, el SOS): entonces va encima de el */
  function alto() { return ['sos-panel', 'pase-panel', 'perfil-panel', 'cuerpo-panel'].some(function (id) { var e = $(id); return !!e && !e.hidden && e.getClientRects().length > 0; }); }
  /* …y el SOS se puede abrir encima de cualquier cosa (la bienvenida, el asistente, el 3D): si algo tapa la pagina, sube */
  function tapada() { var e = D.elementFromPoint(innerWidth / 2, innerHeight / 3); return !!e && !P.contains(e) && !e.closest('.mo-velo, .mo-elegir, .mo-aviso, #v19-tour'); }   // la visita guiada tapa a proposito: abre la pagina para enseñarla
  /* tambien con las paginas ya abiertas por debajo: «Su cuerpo» se abre encima de «Sus datos», y una respuesta suya lleva a una guia del
     SOS. Desde esa pagina va todo arriba, y al volver «atras» a las de antes, baja y vuelve a verse lo que habia (x.al: esa pagina va arriba) */
  function subir(mira) {
    var a = arriba(); if (!a) return;
    if (mira || a.al === undefined) a.al = !!(a.al || P.classList.contains('alto') || mira && (alto() || tapada()));
    P.classList.toggle('alto', a.al);
  }
  /* el SOS es otra pagina de este panel (modulos/modos-sos.js): «atras» vuelve a donde se estaba. Si ese trozo no ha llegado, el
     panel de siempre, que va por encima de todo; si la pagina se abrio desde el, primero se quita ella */
  function sos(g) { if (M.sos) { M.sos.abrir(g); return; } if (P.classList.contains('alto')) cerrar(true); window.abrirSOS(g); }
  /* lo que pone la cabecera: el sitio de la app en el que se esta. Los avisos, si se abren desde el SOS, son de «Ayuda» */
  var TITULO = {}; Object.keys(DECOCHE).forEach(function (k) { TITULO[k] = 'modoCoche'; });
  function titulo() { var a = arriba(), de = a && TITULO[a.v]; if (!de && PILA.some(function (x) { return TITULO[x.v] === 'msAyuda'; })) de = 'msAyuda'; return T(de || 'modoHoy'); }
  /* se ha pintado otra pagina, o se ha cerrado el panel: quien tenga algo en marcha en la de antes (la voz, el GPS) lo para */
  var ENPAG = '';
  function avisarPagina() { var a = arriba(), v = abierto() && a ? a.v : ''; if (v === ENPAG) return; ENPAG = v; try { P.dispatchEvent(new CustomEvent('mo-pagina', { detail: v })); } catch (e) {} }
  function abrir(v, d) {
    if (!activo()) return;
    quitarCapa(); if (G.hayHoja()) cerrarHoja();
    if (!abierto()) { foco = D.activeElement; P.classList.toggle('alto', alto()); P.classList.add('open'); }
    PILA = [{ v: v, d: d || {}, y: 0 }]; pintar(true); subir(true);
  }
  /* una pagina mas; si ya esta en la pila, se vuelve a ella en vez de dar vueltas */
  function ver(v, d) {
    if (!abierto()) { abrir(v, d); return; }
    apuntarY(); var i = PILA.map(function (x) { return x.v; }).lastIndexOf(v);
    if (i >= 0) { PILA.length = i + 1; if (d) PILA[i].d = d; PILA[i].y = 0; } else PILA.push({ v: v, d: d || {}, y: 0 });
    pintar(true); subir(true);
  }
  /* las paginas que habia, tal como estaban */
  function poner(l) { if (!activo() || abierto()) return; quitarCapa(); foco = D.activeElement; P.classList.toggle('alto', alto()); P.classList.add('open'); l.forEach(function (x) { delete x.al; }); PILA = l; pintar(true); subir(true); }
  function volver() { if (PILA.length > 1) { PILA.pop(); subir(); pintar(true); } else cerrar(); }
  function cerrar(sinFoco) {
    if (!abierto()) return;
    if (G.hayHoja()) cerrarHoja();
    devolver(); P.classList.remove('open', 'alto', 'mo-baja'); PILA = []; P.lastChild.textContent = '';
    avisarPagina();
    var f = foco; foco = null;
    if (sinFoco !== true) try { if (f && f.isConnected) f.focus({ preventScroll: true }); } catch (e) {}
    U.pintarBarra(); U.ordenar();
  }
  function pintar(nueva) {
    var p = arriba(); if (!p || !abierto()) return;
    var c = P.lastChild, a = D.activeElement, k = !nueva && a && c.contains(a) ? a.getAttribute('data-k') : null, y = P.scrollTop, xs = nueva ? [] : Array.prototype.map.call(c.querySelectorAll('.mo-chs.eleg, .mo-hrs'), function (g) { return g.scrollLeft; });
    devolver(); P.setAttribute('data-mo', p.v); P.setAttribute('aria-label', titulo()); G.cabecera(P.firstChild, titulo(), volver);
    c.textContent = ''; c.className = 'mo-d mo-h v-' + p.v;
    PINTA[p.v](c, p.d);
    Array.prototype.forEach.call(c.querySelectorAll('.mo-chs.eleg, .mo-hrs'), function (g, i) { if (xs[i]) g.scrollLeft = xs[i]; });
    P.scrollTop = nueva ? p.y || 0 : y; G.rodar(P); encajar();
    if (k) { var f = c.querySelector('[data-k="' + k + '"]'); if (f) f.focus({ preventScroll: true }); }
    if (nueva) { var t1 = c.querySelector('h1'); if (t1) try { t1.focus({ preventScroll: true }); } catch (e) {} }
    U.pintarBarra(); U.ordenar(); avisarPagina();
  }
  var ENCAJAN = [];   // las rejillas de otros trozos: [cual, que palabras, que pasos]
  window.addEventListener('tg-lectura', function () { encajar(); });
  try { D.fonts.addEventListener('loadingdone', function () { encajar(); }); } catch (e) {}   // al cambiar de modo, su letra llega despues: con la de repuesto, mas estrecha, cabia (nota 174)
  function encajar() {
    if (!abierto() || !P.clientWidth) return; G.encajar(P);
    /* en una fila de botones que se desliza, el elegido, a la vista */
    P.querySelectorAll('.mo-chs.eleg').forEach(function (g) { var e = g.querySelector('[aria-pressed="true"]'); if (!e) return; var a = e.offsetLeft - 18, b = e.offsetLeft + e.offsetWidth + 18 - g.clientWidth; if (g.scrollLeft > a) g.scrollLeft = a; else if (g.scrollLeft < b) g.scrollLeft = b; });
    P.querySelectorAll('.mo-dos-f').forEach(function (g) { U.encajar(g, '.mo-ft > span', ['mo-prieta', 'mo-parte']); });
    P.querySelectorAll('.mo-dos-b').forEach(function (g) { U.encajar(g, 'button > strong', ['mo-prieta', 'mo-parte']); });
    P.querySelectorAll('.mo-cli .z').forEach(function (g) { U.encajar(g, 'h2', ['mo-prieta', 'mo-parte']); });
    ENCAJAN.forEach(function (x) { P.querySelectorAll(x[0]).forEach(function (g) { U.encajar(g, x[1], x[2]); }); });
  }
  /* algo ha llegado o ha cambiado: si se esta mirando, se pinta otra vez en su sitio. De una vez, aunque lleguen varias cosas */
  var pedido = null;
  function repintar() {
    var vs = arguments, a = arriba(); if (!abierto() || !a || (vs.length && Array.prototype.indexOf.call(vs, a.v) < 0) || pedido) return;
    pedido = a; Promise.resolve().then(function () { var de = pedido; pedido = null; if (de === arriba() && !(D.activeElement && D.activeElement.matches && P.contains(D.activeElement) && D.activeElement.matches('input, textarea'))) pintar(false); });
  }

  /* Pedir y repintar se llaman el uno al otro: lo que se pide al pintar una pagina, como mucho una vez por minuto, o cuando se toca
     «Probar otra vez» (olvida la ultima). Sin esto, sin red, se quedaria dando vueltas */
  var VISTO = {}, MAL = {};
  function tocaPedir(k, ms) { var n = Date.now(); if (VISTO[k] && n - VISTO[k] < (ms || 60000)) return false; VISTO[k] = n; return true; }
  function otraVez(k) { return { t: T('mhReintentar'), i: 'rotate-ccw', f: function () { VISTO[k] = 0; MAL[k] = false; pintar(false); } }; }
  function unaVez(k) { var o = otraVez(k); return bt({ cls: 'mo-chp', 'data-op': 'otravez', 'data-k': 'otravez', toque: o.f }, [ic(o.i), h('span', { txt: o.t })]); }

  /* «Báñese hoy aquí» es un bloque de siempre, que vive en el panel del mar: se trae mientras se mira, y se devuelve */
  var PRESTADO = null;
  function traer(id, donde) { var e = $(id); if (!e) return null; if (!PRESTADO) PRESTADO = { e: e, casa: e.parentNode, tras: e.nextSibling }; donde.appendChild(e); return e; }
  function devolver() { if (!PRESTADO) return; var p = PRESTADO; PRESTADO = null; try { p.casa.insertBefore(p.e, p.tras && p.tras.parentNode === p.casa ? p.tras : null); } catch (e) { p.casa.appendChild(p.e); } }

  /* ── LA ISLA ── el relieve de «Cruce la isla», entera, con lo que toque encima */
  function islaCon(o) {   // o.velo: el relieve, mas apagado, para que se vean los colores de encima
    var s = SVG('svg', { viewBox: '0 0 ' + ISLA.w + ' ' + ISLA.h, preserveAspectRatio: 'xMidYMid meet' }, [G.relieve(), o.velo ? SVG('rect', { x: -1, y: -1, width: ISLA.w + 2, height: ISLA.h + 2, 'class': 'velo' }) : null].concat(o.dentro || [], (o.ps || []).map(function (p) { return pin(p); })));
    var c = h('div', { cls: 'mo-isla con' }, [s, o.rot ? h('span', { cls: 'rotulo', txt: o.rot }) : null, G.credito()]);
    if (o.f) { var b = bt({ cls: 'mo-isla-b', 'aria-label': o.a, 'data-k': 'isla', toque: o.f }, ic('map')); c.appendChild(b); s.addEventListener('click', function () { setTimeout(o.f, 0); }); s.style.cursor = 'pointer'; }
    return c;
  }
  function pin(p) {
    var q = px(p), i = ic(p.i); i.setAttribute('x', -9); i.setAttribute('y', -9); i.setAttribute('width', 18); i.setAttribute('height', 18);
    return SVG('g', { 'class': 'pin' + (p.cls ? ' ' + p.cls : ''), transform: 'translate(' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ')' }, [SVG('circle', { r: 16.5 }), i]);
  }

  /* ── EN EL MAPA DE VERDAD ── lo de una pagina, encima del mapa de siempre, con una barra para volver a ella. Se quita al volver,
     al cerrarla o al irse del mapa */
  var CAPA = null;
  function quitarCapa() {
    if (!CAPA) return; var c = CAPA; CAPA = null;
    try { map.off('zoomend moveend', acomodar); if (c.clic) map.off('click', c.clic); map.removeLayer(c.g); } catch (e) {}
    c.barra.remove(); H.classList.remove('mo-con-capa', 'mo-capa-sola'); U.ordenar();
  }
  function volverDeCapa() {
    if (!CAPA) return; var c = CAPA; quitarCapa(); if (c.mal) c.mal();
    U.ir(c.vista); c.pila.forEach(function (x) { delete x.al; }); PILA = c.pila; foco = c.foco; P.classList.add('open'); pintar(true);
  }
  /* lo que se enseña en el mapa tiene que verse. El SOS se abre encima de cualquier cosa, y desde el se va al mapa: la bienvenida, el
     cielo, el asistente, «Su cuerpo» o el pase, si estaban debajo, se cierran */
  function despejar() {
    try { window.TG_ATRAS.abiertos().forEach(function (id) { if (!/^m(odo|o|s)-/.test(id)) window.TG_ATRAS.cerrar(id); }); } catch (e) {}
    ['TG_CUERPO', 'TG_PASE', 'TG_PERFIL', 'TG_ISLA3D', 'TG_HORIZONTE'].forEach(function (n) { try { if (window[n] && (!window[n].abierto || window[n].abierto())) window[n].cerrar(); } catch (e) {} });
    var w = $('v19-welcome'); if (w && !w.classList.contains('hidden') && w.style.display !== 'none') $('v19-welcome-start').click();
  }
  function ponerCapa(o, barra) {
    apuntarY(); var c = { g: window.L.layerGroup(), pila: PILA.slice(), vista: S.vista, foco: foco, barra: barra, ps: [], mal: o.mal };
    cerrar(true); U.cerrarPaneles(); despejar(); U.ir('mapa'); try { map.closePopup(); } catch (e) {}
    CAPA = c; c.g.addTo(map); D.body.appendChild(barra); H.classList.add('mo-con-capa'); H.classList.toggle('mo-capa-sola', !o.lugares);
    U.ordenar(); return c;
  }
  function icono(cont) { return window.L.divIcon({ className: 'mo-hmc', html: cont, iconSize: [0, 0] }); }
  function alMapa(o) {
    var c = ponerCapa(o, h('div', { cls: 'mo-hbar', role: 'region', 'aria-label': o.t }, [bt({ cls: 'mo-ib', 'data-op': 'vuelve', 'aria-label': tx('ariaVolverAtras'), toque: volverDeCapa }, ic('arrow-left')), h('div', { cls: 't' }, [h('strong', { txt: o.t }), o.s ? h('small', { txt: o.s }) : null]), bt({ cls: 'mo-ib', 'data-op': 'quita', 'aria-label': tx('ariaCerrar'), toque: quitarCapa }, ic('x'))]));
    /* o.lineas: [{pts, c, recta, f}], por debajo de los letreros: cada una con su borde claro, que se vea sobre cualquier fondo */
    (o.lineas || []).forEach(function (l) {
      var a = { color: '#fff', weight: 9, opacity: .82, lineCap: 'round', lineJoin: 'round', interactive: false }, b = { color: l.c, weight: 5, opacity: 1, lineCap: 'round', lineJoin: 'round', dashArray: l.recta ? '1 10' : null };
      c.g.addLayer(window.L.polyline(l.pts, a)); var q = window.L.polyline(l.pts, b); if (l.f) q.on('click', function () { volverDeCapa(); l.f(); }); c.g.addLayer(q);
    });
    o.ps.forEach(function (p, i) {
      var e = h('span', { cls: 'mo-hm' + (p.si ? ' si' : '') + (p.cls ? ' ' + p.cls : '') }, [p.i ? ic(p.i) : null, p.t ? h('b', { txt: p.t }) : null]);
      var m = window.L.marker([p.lat, p.lng], { icon: icono(e), title: p.a, alt: p.a, keyboard: true, zIndexOffset: 5000 - i });
      if (p.f) m.on('click', function () { volverDeCapa(); p.f(); });
      c.g.addLayer(m); c.ps.push({ e: e, p: p, m: m });
    });
    setTimeout(function () {
      if (CAPA !== c) return;
      try { map.invalidateSize({ pan: false });
        if (o.ps.length > 1) map.fitBounds(window.L.latLngBounds(o.ps.map(function (p) { return [p.lat, p.lng]; }).concat.apply([], [o.ps.map(function (p) { return [p.lat, p.lng]; })].concat((o.lineas || []).map(function (l) { return l.pts; })))), { paddingTopLeft: [46, 150], paddingBottomRight: [62, 110], maxZoom: 15, animate: false });
        else map.setView([o.ps[0].lat, o.ps[0].lng], o.z || 16, { animate: false });
      } catch (e) {}
      map.on('zoomend moveend', acomodar); acomodar();
    }, 40);
  }
  /* dos letreros que se pisan no se leen: manda el que va antes en la lista (el mas barato, la mejor zona) y el otro se queda en un punto */
  function pisa(r, q) { return !!q && r.left < q.right + 3 && r.right > q.left - 3 && r.top < q.bottom + 3 && r.bottom > q.top - 3; }
  /* los que pueden ir en varios sitios (las paradas de una ruta: p.otras): el reparto en el que caben mas, sin pisarse ni salirse */
  function repartir() {
    var ps = CAPA.ps, S = ps.map(function (x) {
      var l = [[x.p.lat, x.p.lng]].concat(x.p.otras); x.m.setLatLng(l[0]); var r = x.e.getBoundingClientRect(), a = map.latLngToContainerPoint(l[0]); if (!r.width) return [];
      var al = r.height + 16;   // encima del punto o, si no cabe, debajo
      return [0, 1].reduce(function (o, ab) { return o.concat(l.map(function (q) { var b = map.latLngToContainerPoint(q), dx = b.x - a.x, dy = b.y - a.y + ab * al; return { q: q, ab: ab, left: r.left + dx, right: r.right + dx, top: r.top + dy, bottom: r.bottom + dy }; })); }, []).filter(function (r) { return r.left > 5 && r.right < innerWidth - 5 && r.top > 92 && r.bottom < innerHeight - 92; });
    }), mejor = { n: -1, l: [] }, pasos = 0;
    (function prueba(k, l, n) {
      if (mejor.n === ps.length || n + ps.length - k <= mejor.n || pasos++ > 20000) return;
      if (k === ps.length) { mejor = { n: n, l: l.slice() }; return; }
      S[k].forEach(function (r) { if (!l.some(function (q) { return pisa(r, q); })) prueba(k + 1, l.concat([r]), n + 1); }); prueba(k + 1, l.concat([null]), n);
    })(0, [], 0);
    ps.forEach(function (x, i) { var r = mejor.l[i]; if (r) { x.m.setLatLng(r.q); x.e.classList.toggle('abajo', !!r.ab); } else x.e.classList.add('punto'); });
  }
  function acomodar() {
    if (!CAPA) return; var ya = [];
    CAPA.ps.forEach(function (x) { x.e.classList.remove('punto', 'abajo'); }); if (CAPA.ps[0] && CAPA.ps[0].p.otras) { repartir(); return; }
    CAPA.ps.forEach(function (x) {
      var r = x.e.getBoundingClientRect(); if (!r.width) return;
      if (ya.some(function (q) { return pisa(r, q); })) x.e.classList.add('punto'); else ya.push(r);
    });
  }
  /* poner un punto: se toca el mapa o se arrastra, y se guarda con el boton */
  function elegirPunto(o) {
    var L0 = window.L, bg = bt({ cls: 'mo-pri', 'data-op': 'guarda', toque: function () { var q = m.getLatLng(), c = CAPA; if (!c) return; if (!TG_COCHE.dentro(q.lat, q.lng)) { U.aviso(TG_COCHE.t('cocheFuera')); return; } c.mal = null; volverDeCapa(); o.bien({ lat: q.lat, lng: q.lng }); } }, [h('span', { txt: o.b }), h('span', { cls: 'fl', 'aria-hidden': 'true' }, ic('check'))]);
    var c = ponerCapa(o, h('div', { cls: 'mo-hbar elige', role: 'region', 'aria-label': o.t }, [h('div', { cls: 'arr' }, [bt({ cls: 'mo-ib', 'data-op': 'vuelve', 'aria-label': tx('ariaVolverAtras'), toque: volverDeCapa }, ic('arrow-left')), h('div', { cls: 't', role: 'status' }, [h('strong', { txt: o.t }), h('small', { txt: o.s })])]), bg]));
    var de = o.lat != null ? [o.lat, o.lng] : (function () { var q = map.getCenter(); return TG_COCHE.dentro(q.lat, q.lng) ? [q.lat, q.lng] : [28.29, -16.6]; })();
    var m = L0.marker(de, { draggable: true, autoPan: true, icon: icono(h('span', { cls: 'mo-hm coche si' }, ic('car'))), zIndexOffset: 6000, title: o.t, alt: o.t }); c.g.addLayer(m);
    c.clic = function (e) { m.setLatLng(e.latlng); }; map.on('click', c.clic); c.marca = m;
    setTimeout(function () { if (CAPA !== c) return; try { map.invalidateSize({ pan: false }); if (o.lat != null) map.setView(de, Math.max(map.getZoom(), 17), { animate: false }); } catch (e) {} }, 40);
  }

  /* ══ 10 · EL TIEMPO ═════════════════════════════════════════════════════════════════════════════════════════════════
     Open-Meteo, en las seis zonas de siempre y en la que se elija. En la misma peticion van lo de ahora y las 48 horas de hoy y
     mañana: por zona cuenta como una consulta. Lo pedido vale media hora, como en el panel de siempre; sin red, se dice de
     cuando es lo que hay y se usa la hora que toca de aquella prevision. */
  var CL = { z: {}, sin: {}, pide: null, mal: 0 }, CL_CLAVE = 'tgo_mc_modos', CL_VALE = 30 * 60000, HORA = 36e5, YO = null;
  (function () {
    try {
      var d = JSON.parse(localStorage.getItem(CL_CLAVE)); if (!d || d.v !== 1) return;
      Object.keys(d.z || {}).forEach(function (k) { var z = d.z[k]; if (z && z.ts > 0 && z.h0 > 0 && z.c && typeof z.c.temp === 'number' && CAMPOS_().every(function (n) { return Array.isArray(z[n]) && z[n].length >= 24; }) && Date.now() - z.h0 < 47 * HORA) CL.z[k] = z; });
    } catch (e) {}
  })();
  function CAMPOS_() { return ['temp', 'code', 'cloud', 'wind', 'pp', 'uv']; }
  var fCan = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Atlantic/Canary' });
  function horaDe(ms) { return Number(fCan.format(new Date(ms))); }
  /* las H en punto de un dia de Canarias, en milisegundos (el dia del cambio de hora tambien) */
  function aLas(iso, H0) { var t = Date.parse(iso + 'T' + (H0 < 10 ? '0' : '') + H0 + ':00:00Z'); return horaDe(t) === H0 ? t : t - HORA; }
  function hoyIso() { return fechaCanaria().iso; }

  /* las zonas: las seis de siempre, los 31 municipios (en el sitio de su ficha) y donde esta quien mira, que no se guarda */
  function las6() { return window.TGO_CLIMA.zonas.map(function (z) { return { id: plano(z.name).replace(/[^a-z]+/g, '-'), n: z.name, s: z.sub[U.idioma()] || z.sub.en, lat: z.lat, lng: z.lng }; }); }
  function municipios() { return MUNIS.map(function (m) { var p = U.lugar(m[0]); return p ? { id: 'm' + m[1], n: corto(p), lat: p.lat, lng: p.lng, ine: m[1], z: m[2] } : null; }).filter(Boolean).sort(function (a, b) { return a.n.localeCompare(b.n, 'es'); }); }
  function buscarZona(id) { if (id === 'yo') return YO; return las6().concat(/^m\d/.test(id) ? municipios() : []).find(function (z) { return z.id === id; }) || null; }
  function zona() { if (YO && YO.puesta) { YO.n = T('modoUbicacion'); return YO; } return buscarZona(R.zona) || las6()[0]; }
  function ponerZona(z) { if (YO) YO.puesta = z.id === 'yo'; if (z.id !== 'yo') { R.zona = z.id; recordar(); } }
  function kmA(a, b) { return haversineKm(a.lat, a.lng, b.lat, b.lng); }
  function masCerca(l, p) { return l.slice().sort(function (a, b) { return kmA(a, p) - kmA(b, p); })[0]; }
  /* el municipio de una zona (para su pagina de AEMET) y su zona de aviso */
  function muniDe(z) { return z.ine ? z : masCerca(municipios(), z); }

  function climaVale(z) { var d = CL.z[z.id]; return (!!d && Date.now() - d.ts < CL_VALE) || (CL.sin[z.id] && Date.now() - CL.sin[z.id] < 10 * 60000); }
  function leerPunto(r) {
    var c = r && r.current, q = r && r.hourly, n = function (l, si) { return l.map(function (x) { return typeof x === 'number' ? Math.round(x * 10) / 10 : si; }); };
    if (!c || typeof c.temperature_2m !== 'number' || !q || !Array.isArray(q.time) || q.time.length < 24 || !Array.isArray(q.temperature_2m) || q.temperature_2m.some(function (x) { return typeof x !== 'number'; })) return null;
    var v = function (x, si) { return typeof x === 'number' ? x : si; };
    return { ts: Date.now(), h0: q.time[0] * 1000, c: { t: c.time * 1000, temp: c.temperature_2m, code: v(c.weather_code, 3), wind: v(c.wind_speed_10m, 0), cloud: v(c.cloud_cover, 50) },
      temp: n(q.temperature_2m), code: n(q.weather_code || [], 3), cloud: n(q.cloud_cover || [], 50), wind: n(q.wind_speed_10m || [], 0), pp: n(q.precipitation_probability || [], 0), uv: n(q.uv_index || [], 0) };
  }
  function pedirClima(zs) {
    if (CL.pide) return CL.pide.then(function () { return pedirClima(zs); });
    var f = zs.filter(function (z) { return !climaVale(z); });
    if (!f.length || (CL.mal && Date.now() - CL.mal < 60000)) return Promise.resolve(!f.length);
    var ct = new AbortController(), reloj = setTimeout(function () { ct.abort(); }, 9000), un = function (k) { return f.map(function (z) { return (z.cerca || z)[k].toFixed(4); }).join(','); };
    CL.pide = fetch('https://api.open-meteo.com/v1/forecast?latitude=' + un('lat') + '&longitude=' + un('lng') + '&current=temperature_2m,weather_code,wind_speed_10m,cloud_cover'
      + '&hourly=temperature_2m,weather_code,cloud_cover,wind_speed_10m,precipitation_probability,uv_index&forecast_days=2&timeformat=unixtime&timezone=Atlantic%2FCanary', { signal: ct.signal })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (d) {
        var l = Array.isArray(d) ? d : [d];
        /* una zona sin prevision se queda aparte, y se dice: no se rellena (la misma regla del panel de siempre) */
        f.forEach(function (z, i) { var x = leerPunto(l[i]); if (x) { CL.z[z.id] = x; delete CL.sin[z.id]; } else CL.sin[z.id] = Date.now(); });
        CL.mal = 0;
        try { var g = {}; Object.keys(CL.z).forEach(function (k) { if (k !== 'yo') g[k] = CL.z[k]; }); localStorage.setItem(CL_CLAVE, JSON.stringify({ v: 1, z: g })); } catch (e) {}
        return true;
      }).catch(function () { CL.mal = Date.now(); return false; })
      .then(function (ok) { clearTimeout(reloj); CL.pide = null; repintar('tiempo', 'horas', 'sol', 'zona', 'antes', 'cinubes'); return ok; });
    return CL.pide;
  }
  /* El Teide por horas, para las paginas del cielo: lo que haya de Open-Meteo, y se pide si no esta al dia (al llegar, se repinta quien lo mira) */
  function cumbre() {
    var z = las6().find(function (q) { return /teide/.test(q.id); }); if (!z) return null; pedirClima([z]);
    var d = CL.z[z.id]; return d ? { z: z, viento: kmh, horas: d.temp.map(function (t, i) { return { t: d.h0 + i * HORA, temp: t, wind: d.wind[i], code: d.code[i] }; }) } : null;
  }
  function enHora(d, ms) { var i = Math.floor((ms - d.h0) / HORA); return i < 0 || i >= d.temp.length ? null : { t: d.h0 + i * HORA, temp: d.temp[i], code: d.code[i], cloud: d.cloud[i], wind: d.wind[i], pp: d.pp[i], uv: d.uv[i] }; }
  /* lo de ahora: lo que dijo Open-Meteo, si es de hace poco; si no, la hora que toca de aquella prevision */
  function ahoraEn(z) { var d = CL.z[z.id]; if (!d) return null; return Date.now() - d.c.t < 75 * 60000 ? d.c : enHora(d, Date.now()); }
  function tramo(d, a, b) {
    var l = []; for (var t = a; t < b; t += HORA) { var x = enHora(d, t); if (x) l.push(x); } if (!l.length) return null;
    var m = function (k) { return l.reduce(function (s, x) { return s + x[k]; }, 0) / l.length; }, mayor = function (k) { return Math.max.apply(0, l.map(function (x) { return x[k]; })); }, menor = function (k) { return Math.min.apply(0, l.map(function (x) { return x[k]; })); };
    /* el cielo del tramo: si en dos horas o mas llueve o hay niebla, eso; si no, el de la hora de en medio, de la mas despejada a la mas nublada */
    var mojadas = l.filter(function (x) { return x.code >= 51; }), nieblas = l.filter(function (x) { return x.code === 45 || x.code === 48; }), secas = l.filter(function (x) { return x.code < 45; }).map(function (x) { return x.code; }).sort();
    return { t: a, temp: m('temp'), min: menor('temp'), max: mayor('temp'), cloud: m('cloud'), wind: m('wind'), pp: mayor('pp'), uv: mayor('uv'), code: mojadas.length > 1 || mojadas.length === l.length ? mojadas.sort(function (x, y) { return y.code - x.code; })[0].code : nieblas.length > 1 || !secas.length ? 45 : secas[secas.length >> 1] };
  }
  function esNoche(ms) { try { return window.TGO_SOL.noche(ms); } catch (e) { return false; } }
  /* el cielo, con palabras y con su dibujo (codigos de la OMM, los de Open-Meteo) */
  function cielo(x, ms) {
    var c = x.code, n = ms != null && esNoche(ms);
    if (c >= 95) return ['cloud-lightning', 'mhTormenta', 'agua'];
    if (c >= 85 || (c >= 71 && c <= 77)) return ['cloud-snow', 'mhNieve', 'agua'];
    if (c >= 80) return [n ? 'cloud-rain' : 'cloud-sun-rain', 'mhChubascos', 'agua'];
    if (c >= 61) return ['cloud-rain', 'mhLluvia', 'agua'];
    if (c >= 51) return ['cloud-drizzle', 'mhLlovizna', 'agua'];
    if (c === 45 || c === 48) return ['cloud-fog', 'mhNiebla', 'nube'];
    if (c === 3) return ['cloud', 'mhNublado', 'nube'];
    if (c >= 1) return [n ? 'cloud-moon' : 'cloud-sun', c === 1 ? 'mhPocas' : 'mhClaros', n ? 'luna' : 'sol'];
    return [n ? 'moon' : 'sun', 'mhDespejado', n ? 'luna' : 'sol'];
  }
  function grados(n) { return num(Math.round(n)).replace(/^-/, '−') + '°'; }
  /* la cifra y su unidad no se parten al final de un renglon */
  function junto(s) { return String(s).replace(/(\d) (?=\D)/g, '$1\u00a0'); }
  function kmh(n) { return junto(conUnidad(Math.round(n), 0, 'medidaKmh')); }
  /* el indice ultravioleta, con las cinco clases de la OMS */
  function uvTxt(n) { n = Math.round(n); return n + ' · ' + T(n < 3 ? 'mhUv1' : n < 6 ? 'mhUv2' : n < 8 ? 'mhUv3' : n < 11 ? 'mhUv4' : 'mhUv5'); }
  function momento(ms) { return window.TGO_AVISOS.momento(new Date(ms).toISOString()); }

  /* los tramos que se comparan: ahora y los que quedan de hoy y de mañana */
  function tramos() {
    var hoy = hoyIso(), man = G.masDias(hoy, 1), H0 = horaDe(Date.now()), l = [{ id: 'ahora', t: T('mhAhora') }];
    if (H0 < 12) l.push({ id: 'hm', t: T('mhEstaManana'), a: Math.max(aLas(hoy, 9), Date.now() - Date.now() % HORA), b: aLas(hoy, 13) });
    if (H0 < 18) l.push({ id: 'ht', t: T('mhEstaTarde'), a: Math.max(aLas(hoy, 13), Date.now() - Date.now() % HORA), b: aLas(hoy, 19) });
    l.push({ id: 'mm', t: T('mhMananaM'), a: aLas(man, 9), b: aLas(man, 13) }, { id: 'mt', t: T('mhMananaT'), a: aLas(man, 13), b: aLas(man, 19) });
    return l;
  }
  function enTramo(z, f) { var d = CL.z[z.id]; if (!d) return null; return f.a ? tramo(d, f.a, f.b) : ahoraEn(z); }
  function ordenadas(zs, f) { return zs.map(function (z) { return { z: z, x: enTramo(z, f) }; }).filter(function (o) { return o.x; }).sort(function (a, b) { return window.TGO_CLIMA.puntos(b.x) - window.TGO_CLIMA.puntos(a.x); }); }
  function haySol(x) { return x.code < 45 && x.cloud < 70; }
  function franja(z, a, b) {
    var d = CL.z[z.id], l = []; if (!d) return null; for (var t = a; t < b; t += HORA) { var x = enHora(d, t); if (x) l.push(x); }
    return l.length ? h('ol', { cls: 'mo-hrs', tabindex: 0, 'aria-label': T('mhPorHoras') }, l.map(function (x) {
      var c = cielo(x, x.t); return h('li', {}, [h('time', { txt: U.hora(x.t) }), h('span', { cls: 'i ' + c[2], role: 'img', 'aria-label': T(c[1]) }, ic(c[0])), h('b', { txt: grados(x.temp) }), h('small', { cls: x.pp >= 20 ? 'pp' : 'v' }, x.pp >= 20 ? [ic('droplet'), Math.round(x.pp) + '\u00a0%'] : [ic('wind'), String(Math.round(x.wind))])]);
    })) : null;
  }
  /* los avisos de AEMET de hoy que tocan un punto: el bloque de siempre, con otra ropa */
  function avisosEn(p, z) { var c = h('div', { cls: 'mo-aemet' }); try { window.TGO_AVISOS.pintarEn(c, [p], function () { ver('aviso', { z: z }); }); } catch (e) {} return c.childNodes.length ? c : null; }
  function deCuando(z) { var d = CL.z[z.id]; return d ? T('mhPrevision', { h: momento(d.c.t) }) : ''; }
  function sinTiempo(c, otra) {
    c.appendChild(estado({ cls: 'mal', i: 'cloud-off', t: T('mhNoAct'), x: T(navigator.onLine === false ? 'mhSinRed' : 'mhNoActTiempo') }));
    c.appendChild(pie({ t: T('mhReintentar'), i: 'rotate-ccw', f: function () { CL.mal = 0; otra(); repintar(); } }));
  }
  /* Open-Meteo ha contestado, pero sin esta zona */
  function sinZona(z, t) { return estado({ cls: 'mal', i: 'cloud-off', t: t || z.n, x: T('mhSinPrevZ') }); }

  PINTA.tiempo = function (c) {
    var z = zona(), zs = las6(), yo = !zs.some(function (q) { return q.id === z.id; }), l = yo ? zs.concat([z]) : zs; pedirClima(l);
    var x = ahoraEn(z), mej = ordenadas(zs, { id: 'ahora' })[0], noche = esNoche(Date.now()), d = CL.z[z.id];
    var frase = noche ? T(horaDe(Date.now()) < 12 ? 'mhMadrugadaX' : 'mhNocheX') : !mej ? T('mhTiempoX') : haySol(mej.x) ? T(mej.z.id === z.id ? 'mhMejorAqui' : 'mhMejorEn', { z: mej.z.n, g: grados(mej.x.temp) }) : T('mhNubladoTodo');
    c.appendChild(intro({ t: T('mhTiempoT'), x: frase, foto: 'teresitas', j: 'sol' }));
    if (!x && CL.mal && !CL.pide) { sinTiempo(c, function () { pedirClima(l); }); return; }
    if (!x) c.appendChild(CL.sin[z.id] ? sinZona(z) : espera());
    else {
      var k = cielo(x, Date.now()), hoy = tramo(d, aLas(hoyIso(), 0), aLas(hoyIso(), 0) + 24 * HORA), ahoraH = Date.now() - Date.now() % HORA;
      c.appendChild(h('section', { cls: 'mo-tj mo-cli ' + k[2] }, [
        h('div', { cls: 'z' }, [h('h2', { txt: z.n }), z.s ? h('small', { txt: z.s }) : null]),
        h('div', { cls: 'g' }, [h('b', { txt: grados(x.temp) }), h('span', { cls: 'i ' + k[2], 'aria-hidden': 'true' }, ic(k[0]))]),
        h('p', { cls: 'q', txt: guion([T(k[1]), T('mhViento', { v: kmh(x.wind) })]) }),
        hoy ? h('p', { cls: 'm', txt: guion([T('mhMaxMin', { a: grados(hoy.max), b: grados(hoy.min) }), noche ? '' : T('mhUv', { n: uvTxt(hoy.uv) })]) }) : null,
        franja(z, ahoraH + HORA, ahoraH + 13 * HORA), h('p', { cls: 'f', txt: deCuando(z) })]));
      var av = avisosEn(z, muniDe(z).z); if (av) c.appendChild(av);
      if (Date.now() - d.ts > 3 * HORA) c.appendChild(nota(T('mhVieja', { h: momento(d.ts) }), 'cloud-off', 'mal'));
      var te = zs[zs.length - 1], tx9 = ahoraEn(te); if (te.id !== z.id && tx9 && tx9.temp < 14) c.appendChild(nota(T('mhTeideFrio', { g: grados(tx9.temp) }), 'thermometer-snowflake'));
      if (!noche && hoy && hoy.uv >= 6 && enHora(d, Date.now()) && horaDe(Date.now()) < 17) c.appendChild(nota(T('mhUvAlto'), 'sun'));
    }
    c.appendChild(ops([
      { id: 'horas', i: 'clock', t: T('mhPorHoras'), s: T('mhPorHorasX'), f: function () { ver('horas'); } },
      { id: 'zona', i: 'map-pin', t: T('mhCambiarZona'), s: z.n, f: function () { ver('zona'); } },
      { id: 'fuente', i: 'cloud', t: T('mhFuente'), s: 'Open-Meteo · AEMET', f: function () { fuenteTiempo(z); } }]));
    c.appendChild(pie({ t: T('mhSolT'), i: 'sun', f: function () { ver('sol'); } }));
  };
  function aemetMunicipio(z) { var m = muniDe(z), en = U.idioma() === 'en'; return { n: m.n, u: 'https://www.aemet.es/' + (en ? 'en' : 'es') + '/eltiempo/prediccion/municipios/' + plano(m.n).replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '') + '-id' + m.ine }; }
  function fuenteTiempo(z) {
    var a = aemetMunicipio(z), d = CL.z[z.id];
    hoja(T('mhFuente'), [d ? h('p', { txt: T('mhFuenteX', { h: momento(d.c.t) }) }) : null, h('p', { txt: T('mhFuenteAemet') }), h('div', { cls: 'mo-enls' }, [enlace({ u: a.u, t: T('mhAemetEn', { p: a.n }), i: 'cloud' }), enlace({ u: 'https://open-meteo.com/', t: 'Open-Meteo', i: 'info' })])]);
  }

  /* hora a hora, hoy y mañana, con lo que hace cada parte del dia */
  PINTA.horas = function (c, p) {
    var z = zona(); pedirClima([z]); var d = CL.z[z.id], hoy = hoyIso(), dia = p.dia || (horaDe(Date.now()) >= 21 ? 1 : 0), iso = G.masDias(hoy, dia);
    c.appendChild(intro({ t: T('mhPorHoras'), x: d ? guion([z.n, deCuando(z)]) : z.n, foto: 'teresitas', j: 'sol' }));
    if (!d) { if (CL.mal && !CL.pide) sinTiempo(c, function () { pedirClima([z]); }); else if (CL.sin[z.id]) { c.appendChild(sinZona(z, T('mhSinPrev'))); c.appendChild(pie({ t: T('mhCambiarZona'), i: 'map-pin', f: function () { ver('zona'); } })); } else c.appendChild(espera()); return; }
    c.appendChild(chips([0, 1].map(function (n) { return { id: 'd' + n, t: G.diaTxt(G.masDias(hoy, n)), si: n === dia, f: function () { p.dia = n; pintar(false); } }; }), 'dos'));
    var a0 = aLas(iso, 0), ini = dia ? a0 + 7 * HORA : Math.max(a0, Date.now() - Date.now() % HORA), fr = franja(z, ini, a0 + 24 * HORA);
    if (fr) c.appendChild(tarjeta('horas', [fr, h('p', { cls: 'ley' }, [ic('droplet'), T('mhLeyLluvia'), ' · ', ic('wind'), T('mhLeyViento')])]));
    c.appendChild(lista([['sunrise', 'mhParteM', 7, 13], ['sun', 'mhParteT', 13, 19], ['moon', 'mhParteN', 19, 24]].map(function (q) {
      var x = a0 + q[3] * HORA > Date.now() ? tramo(d, Math.max(a0 + q[2] * HORA, ini), a0 + q[3] * HORA) : null; if (!x) return null;
      var k = cielo(x, a0 + q[2] * HORA + 2 * HORA);
      return fila({ i: k[0], rc: k[2], t: T(q[1]), s: guion([T(k[1]), T('mhViento', { v: kmh(x.wind) }), x.pp >= 20 ? T('mhLluviaP', { n: Math.round(x.pp) }) : '', x.uv >= 3 && q[1] !== 'mhParteN' ? T('mhUv', { n: uvTxt(x.uv) }) : '']), d: h('b', { cls: 'gr', txt: Math.round(x.min) === Math.round(x.max) ? grados(x.max) : grados(x.min) + '–' + grados(x.max) }) });
    }).filter(Boolean)));
    c.appendChild(pie({ t: T('mhCambiarZona'), i: 'map-pin', otro: { i: 'info', t: T('mhFuente'), f: function () { fuenteTiempo(z); } }, f: function () { ver('zona'); } }));
  };

  /* otra zona: donde esta, una de las seis o cualquier municipio */
  PINTA.zona = function (c, p) {
    var z = zona(), zs = las6(), usar = p.usar || function (q) { ponerZona(q); PILA.pop(); if (!PILA.length) PILA.push({ v: 'tiempo', d: {}, y: 0 }); pintar(true); }; pedirClima(zs);
    function una(q) { var x = ahoraEn(q), k = x && cielo(x, Date.now()); return fila({ k: q.id, id: q.id, i: k ? k[0] : 'map-pin', rc: k ? k[2] : '', t: q.n, s: q.s || null, cls: q.id === z.id && !p.usar ? 'puesta' : '', d: x ? h('b', { cls: 'gr', txt: grados(x.temp) }) : ic('chevron-right', 'mo-fl'), f: function () { usar(q); } }); }
    c.appendChild(intro({ t: T(p.usar ? 'mhOtraZona' : 'mhCambiarZona'), x: T('mhZonaX'), foto: 'teresitas', j: 'sol' }));
    c.appendChild(lista([fila({ k: 'yo', id: 'yo', i: 'locate-fixed', t: T('modoUbicacion'), s: T('mhUbicSolo'), f: function () { dondeEstoy(function (q) { if (viendo('zona')) usar(q); }); } })]));
    c.appendChild(h2(T('mhZonasT'))); c.appendChild(lista(zs.map(una)));
    c.appendChild(h2(T('mhMunicipios'))); c.appendChild(h('div', { cls: 'mo-chs' }, municipios().map(function (q) { return bt({ cls: 'mo-chp', 'data-k': q.id, 'data-op': q.id, 'aria-pressed': p.usar ? null : String(q.id === z.id), toque: function () { usar(q); } }, h('span', { txt: q.n })); })));
  };
  /* la ubicacion no sale del movil: a Open-Meteo se le pide el tiempo del punto mas cercano, de los 6 + 31 de antes («cerca») */
  function ponerYo(q) { var c = masCerca(las6().concat(municipios()), q); YO = { id: 'yo', n: T('modoUbicacion'), s: c.n, cerca: { lat: c.lat, lng: c.lng }, lat: q.lat, lng: q.lng, puesta: YO ? YO.puesta : false }; delete CL.z.yo; return YO; }
  function dondeEstoy(luego) { G.ubicarme(function (q) { luego(ponerYo(q)); }); }

  /* ── 10.2 BUSCAR EL SOL ── */
  PINTA.sol = function (c, p) {
    var zs = las6().concat(p.mas || []), fs = tramos(), f = fs.find(function (q) { return q.id === p.f; }) || (esNoche(Date.now()) ? fs.find(function (q) { return q.id === (horaDe(Date.now()) < 12 ? 'hm' : 'mm'); }) : fs[0]); pedirClima(zs);
    var l = ordenadas(zs, f), sin = zs.filter(function (z) { return !l.some(function (o) { return o.z === z; }); });
    c.appendChild(intro({ t: T('mhSolT'), x: !l.length ? T('mhSolX') : haySol(l[0].x) ? T('mhSolEn', { z: l[0].z.n }) : T('mhSolNinguna'), foto: 'teresitas', j: 'sol' }));
    c.appendChild(chips(fs.map(function (q) { return { id: q.id, t: q.t, si: q.id === f.id, f: function () { p.f = q.id; pintar(false); } }; }), 'eleg'));
    if (!l.length) { if (!CL.pide && (CL.mal || zs.every(function (z) { return CL.sin[z.id]; }))) { sinTiempo(c, function () { pedirClima(zs); }); return; } c.appendChild(espera()); }
    else c.appendChild(lista(l.map(function (o, i) {
      var k = cielo(o.x, f.a ? f.a + HORA : Date.now());
      return fila({ k: o.z.id, id: o.z.id, i: k[0], rc: k[2], t: o.z.n, s: guion([o.z.s, T(k[1]), T('mhViento', { v: kmh(o.x.wind) })]), e: !i && haySol(o.x) ? h('span', { cls: 'mo-eti bien', txt: T('mhMejor') }) : null, d: h('b', { cls: 'gr', txt: grados(o.x.temp) }), f: function () { ponerZona(o.z); if (p.de) p.de = null; ver('tiempo'); } });
    })));
    if (l.length) c.appendChild(ayuda(deCuando(l[0].z)));
    if (l.length && sin.length && !CL.pide) { c.appendChild(h2(T('mhSinPrev'))); c.appendChild(lista(sin.map(function (z) { return fila({ i: 'cloud-off', t: z.n, s: guion([z.s, T('mhPendiente')]), cls: 'no' }); }))); }
    c.appendChild(ops([
      { id: 'otra', i: 'plus', t: T('mhOtraZona'), s: T('mhOtraZonaX'), f: function () { ver('zona', { usar: function (q) { p.mas = (p.mas || []).filter(function (w) { return w.id !== q.id; }).concat(las6().some(function (w) { return w.id === q.id; }) ? [] : [q]).slice(-4); ver('sol'); } }); } },
      { id: 'puesta', i: 'sunset', t: T('mhPuesta'), s: T('modoAtardecer', { h: U.hora(window.TGO_SOL.pone(Date.now())) }), f: puestaDeSol },
      { id: 'como', i: 'info', t: T('mhComoSe'), s: T('mhComoSeX'), f: function () { hoja(T('mhComoSe'), [h('p', { txt: T('mhComoSe1') }), h('p', { txt: T('mhComoSe2') })]); } }]));
    c.appendChild(pie({ t: T('mhVerZonas'), i: 'map', no: !l.length, f: function () {
      alMapa({ t: T('mhSolT'), s: guion([f.t, deCuando(l[0].z)]), ps: l.map(function (o, i) { var k = cielo(o.x, f.a ? f.a + HORA : Date.now()); return { lat: o.z.lat, lng: o.z.lng, i: k[0], t: grados(o.x.temp), a: o.z.n + ', ' + grados(o.x.temp) + ', ' + T(k[1]), si: !i && haySol(o.x), f: function () { ponerZona(o.z); ver('tiempo'); } }; }) });
    } }));
  };
  function puestaDeSol() {
    var l = window.TGO_CLIMA.sitios().map(U.lugar).filter(Boolean);
    hoja(T('mhPuesta'), [h('p', { txt: T('mhPuestaX', { h: momento(window.TGO_SOL.pone(Date.now())) }) }), h('div', { cls: 'mo-enls' }, l.map(function (p) { return bt({ cls: 'mo-enl', toque: function () { cerrarHoja(); U.abrirLugar(p.id); } }, [ic('sunset'), h('span', { txt: corto(p) }), ic('chevron-right', 'mo-fl')]); }))]);
  }

  /* ══ 10.3 · EL MAR ══ los datos, el criterio y los textos son los de siempre (TGO_MAR): aqui, su pantalla */
  var MAR = window.TGO_MAR, MAR_COSTAS = MAR.costas, MAR_NIVELES = MAR.niveles, MAR_ORDEN = MAR.orden, marNivel = MAR.nivel, marFondoLargo = MAR.fondoLargo, marPiscinasOk = MAR.piscinasOk, marConsejo = MAR.consejo, marTx = MAR.txt, marAvisosEn = MAR.avisos, marFetch = MAR.pedir;
  function costaDe(p) { return masCerca(MAR_COSTAS, p); }
  function costaNombre(k) { return k.nm[U.idioma()] || k.nm.en || k.nm.es; }
  function hayMar() { return Array.isArray(MAR.datos()) && MAR.datos().length; }
  function pedirMar() { if (!MAR.cargando() && (!hayMar() || (MAR.vence() && Date.now() >= MAR.vence())) && tocaPedir('mar')) marFetch(false, false); }
  function nivelTxt(n) { var m = MAR_NIVELES[n].nm; return m[U.idioma()] || m.en || m.es; }
  function chapa(n) { return h('span', { cls: 'mar-chip mar-' + n, txt: nivelTxt(n) }); }
  function metros(n) { return junto(conUnidad(n, 1, 'medidaM')); }
  /* las olas de la tarjeta, mas altas cuanto mas alta la ola, y tan juntas como dice su periodo */
  function olas(d) {
    var A = 5 + Math.min(d.waveH, 4) * 6.5, L0 = 90 + Math.min(d.waveP || 7, 16) * 9;
    var una = function (y, a, f) { var s = 'M' + (-L0 + f) + ' ' + y; for (var x = -L0 + f; x < 720 + L0; x += L0) s += 'q' + L0 / 4 + ' ' + (-a) + ' ' + L0 / 2 + ' 0t' + L0 / 2 + ' 0'; return s + 'V140H' + (-L0) + 'z'; };
    return h('div', { cls: 'olas', 'aria-hidden': 'true' }, SVG('svg', { viewBox: '0 0 360 96', preserveAspectRatio: 'none' }, [[34, A, 0], [50, A * .8, L0 / 3], [68, A * .6, L0 / 1.7]].map(function (o, i) { return SVG('path', { d: una(o[0], o[1], o[2]), 'class': 'o' + (i + 1), style: '--l:' + (-L0) + 'px;--s:' + Math.min(d.waveP || 7, 16) + 's' }); })));
  }
  function costaElegida(p) { if (p.c) return p.c; var z = (YO && YO.puesta) || R.zona ? zona() : null; if (z && z.id !== 'teide') return costaDe(z).id; var l = hayMar() ? MAR.datos().slice().sort(function (a, b) { return MAR_ORDEN[marNivel(a)] - MAR_ORDEN[marNivel(b)] || a.waveH - b.waveH; }) : null; return l ? l[0].costa.id : MAR_COSTAS[0].id; }
  function sinMar(c) {
    c.appendChild(estado({ cls: 'mal', i: 'cloud-off', t: T('mhNoAct'), x: marTx(MAR.datos() === 'sindato' ? 'sinDato' : 'error') }));
  }
  var MAR_OFICIAL = function () { return 'https://www.aemet.es/' + (U.idioma() === 'en' ? 'en' : 'es') + '/eltiempo/prediccion/maritima?opc1=0&opc2=martot&opc3=1&area=coo1'; };

  PINTA.mar = function (c, p) {
    pedirMar(); var id = costaElegida(p), d = hayMar() ? MAR.datos().find(function (x) { return x.costa.id === id; }) : null;
    if (hayMar()) p.c = id;   // hasta que llega, la que toque: la mas tranquila aun no se sabe
    c.appendChild(intro({ t: T('mhMarT'), x: d ? limpio(marConsejo(marNivel(d))) : T('mhMarX'), foto: 'teresitas', j: 'sol' }));
    c.appendChild(chips(MAR_COSTAS.map(function (k) { return { id: k.id, t: costaNombre(k), si: k.id === id, f: function () { p.c = k.id; pintar(false); } }; }), 'eleg'));
    if (MAR.cargando() || !MAR.datos()) c.appendChild(espera());
    else if (!hayMar()) sinMar(c);
    else if (!d) c.appendChild(estado({ cls: 'mal', i: 'cloud-off', t: T('mhSinLectura'), x: marTx('sinDato') }));
    else {
      var n = marNivel(d), H0 = Math.floor(horaCanaria() / 60), al = d.horas.length ? Math.max.apply(0, d.horas.map(function (x) { return x.waveH || 0; }).concat([.6])) : 1;
      c.appendChild(h('section', { cls: 'mo-tj mo-mar' }, [
        h('div', { cls: 'arr' }, [h('div', { cls: 'z' }, [h('h2', { txt: costaNombre(d.costa) }), h('small', { txt: d.costa.ref })]), chapa(n)]),
        h('div', { cls: 'g' }, [h('b', { txt: metros(d.waveH) }), h('span', { txt: guion([T('mhOlas'), typeof d.waveP === 'number' ? T('mhCadaS', { s: junto(conUnidad(d.waveP, 0, 'medidaSeg')) }) : '']) })]), olas(d)]));
      var av = avisosEn(d.costa, muniDe(d.costa).z); if (av) c.appendChild(av);
      if (marFondoLargo(d)) c.appendChild(nota(limpio(marTx('swellLong')), 'triangle-alert', 'mal'));
      if (!marPiscinasOk(d)) c.appendChild(nota(limpio(marTx('poolsWarn')), 'waves-ladder', 'mal'));
      if (d.horas.length > 12) c.appendChild(tarjeta('barras', [h('h2', { txt: T('mhMarHoy') }), h('ol', { cls: 'mo-brs' }, d.horas.filter(function (x, i) { return i % 2 === 0 && i >= 6; }).map(function (x, i) {
        var q = 6 + i * 2, m = marNivel(x); return h('li', { cls: H0 - H0 % 2 === q ? 'ya' : '' }, [h('small', { txt: num(x.waveH || 0, 1) }), h('i', { cls: 'mar-' + m, style: 'height:' + Math.max(6, Math.round((x.waveH || 0) / al * 96)) + 'px' }), h('time', { txt: String(q) })]);
      })), h('p', { cls: 'ley', txt: T('mhMarLey') })]));
      if (d.hora) c.appendChild(ayuda(limpio(marTx('datos').split('{h}').join(window.TGO_AVISOS.momento(d.hora)))));
    }
    c.appendChild(ops([
      { id: 'costas', i: 'waves', t: T('mhOleaje'), s: T('mhOleajeX'), f: function () { ver('costas'); } },
      { id: 'playas', i: 'flag', t: T('mhBandera'), s: T('mhBanderaX'), f: function () { ver('playas'); } },
      { id: 'parte', i: 'cloud', t: T('mhParte'), s: T('mhFuenteFecha'), f: function () { hoja(T('mhParte'), [h('p', { txt: T('mhParteX') }), hayMar() && MAR.datos()[0].hora ? h('p', { txt: limpio(marTx('datos').split('{h}').join(window.TGO_AVISOS.momento(MAR.datos()[0].hora))) }) : null, h('p', { txt: limpio(tx('marAdvertencia')) }), h('div', { cls: 'mo-enls' }, [enlace({ u: MAR_OFICIAL(), t: T('mhParteAemet'), i: 'waves' })])]); } }]));
    c.appendChild(pieFuera({ t: T('mhParteOficial'), u: MAR_OFICIAL() }));
  };

  /* las siete costas, de la mas tranquila a la mas movida; con el viento de la zona mas cercana, que el modelo del mar no lo da */
  PINTA.costas = function (c) {
    var zs = las6(); pedirMar(); pedirClima(zs);
    c.appendChild(intro({ t: T('mhOleaje'), x: T('mhCostasX'), foto: 'teresitas', j: 'sol' }));
    if (MAR.cargando() || !MAR.datos()) c.appendChild(espera());
    else if (!hayMar()) { sinMar(c); c.appendChild(pie(otraVez('mar'))); return; }
    else {
      c.appendChild(lista(MAR.datos().slice().sort(function (a, b) { return MAR_ORDEN[marNivel(a)] - MAR_ORDEN[marNivel(b)] || a.waveH - b.waveH; }).map(function (d) {
        var z = masCerca(zs.slice(0, 5), d.costa), x = ahoraEn(z), av = marAvisosEn(d);
        return fila({ k: d.costa.id, id: d.costa.id, i: 'waves', t: costaNombre(d.costa), s: guion([d.costa.ref, typeof d.waveP === 'number' ? T('mhCadaS', { s: junto(conUnidad(d.waveP, 0, 'medidaSeg')) }) : '', x ? T('mhVientoEn', { v: kmh(x.wind), z: z.n }) : '']),
          e: h('span', { cls: 'chs' }, [chapa(marNivel(d)), av.length ? h('span', { cls: 'mo-eti ojo', txt: limpio(window.TGO_AVISOS.linea(av[0])) }) : null]), d: h('b', { cls: 'gr', txt: metros(d.waveH) }), f: function () { ver('mar', { c: d.costa.id }); } });
      })));
      var falta = MAR_COSTAS.filter(function (k) { return !MAR.datos().some(function (d) { return d.costa.id === k.id; }); });
      if (falta.length) c.appendChild(nota(T('mhCostasSin', { p: falta.map(costaNombre).join(', ') }), 'cloud-off'));
      if (MAR.datos()[0].hora) c.appendChild(ayuda(limpio(marTx('datos').split('{h}').join(window.TGO_AVISOS.momento(MAR.datos()[0].hora)))));
    }
    c.appendChild(pie({ t: T('mhVerCostas'), i: 'map', no: !hayMar(), f: function () { alMapa({ t: T('mhMarT'), s: limpio(marTx('datos').split('{h}').join(MAR.datos()[0].hora ? window.TGO_AVISOS.momento(MAR.datos()[0].hora) : '')), ps: MAR.datos().map(function (d) { var n = marNivel(d); return { lat: d.costa.lat, lng: d.costa.lng, i: 'waves', t: metros(d.waveH), cls: 'mar-' + n, a: costaNombre(d.costa) + ', ' + metros(d.waveH) + ', ' + nivelTxt(n), f: function () { ver('mar', { c: d.costa.id }); } }; }) }); } }));
  };

  /* banderas, y las playas que hoy recomienda la app (renderBanoHoy, con su criterio y sus avisos) */
  PINTA.playas = function (c) {
    c.appendChild(intro({ t: T('mhBandera'), x: T('mhPlayasX'), foto: 'teresitas', j: 'sol' }));
    var q = conSos();
    if (q) c.appendChild(h('ul', { cls: 'mo-tj mo-ban' }, [['ok', 'sosBanVerde'], ['av', 'sosBanAmarilla'], ['pe', 'sosBanRoja']].map(function (b) { return h('li', { cls: b[0] }, [ic('flag'), h('span', { txt: q.t(b[1]) })]); })));
    var caja = h('div', { cls: 'mo-bano' }), e = traer('bano-hoy-holder', caja); c.appendChild(caja);
    if (e) { if (PRESTADO.para !== 'playas') { PRESTADO.para = 'playas'; try { renderBanoHoy(); } catch (x) {} } }
    c.appendChild(nota(limpio(tx('marAdvertencia')), 'triangle-alert'));
    c.appendChild(ops([{ id: 'sos', i: 'life-buoy', t: q ? q.t('sosGuiaPlaya') : T('modoSos'), s: T('mhSegPlayaX'), f: function () { sos('playa'); } }, { id: 'mar', i: 'waves', t: T('mhMarT'), s: T('mhOleajeX'), f: function () { ver('mar'); } }]));
    c.appendChild(pie({ t: T('mhVerPlayas'), i: 'map', f: function () { cerrar(true); U.cerrarPaneles(); U.ir('mapa'); try { clearCategoryFilter(); selectCategory('playa'); map.fitBounds(islaBounds, { padding: [8, 8] }); } catch (x) {} } }));
  };

  /* ══ 10.4 · LOS AVISOS OFICIALES ════════════════════════════════════════════════════════════════════════════════════
     AEMET, el Gobierno de Canarias, INVOLCAN y el IGN, cada uno con su hora. Con la regla de siempre: «sin avisos» solo se dice
     si se ha podido comprobar hace menos de seis horas; si no, se dice desde cuando no, y se manda a la web oficial. */
  var VIVO = false, pideCoche = null, DESOS = [];   // DESOS: las paginas de modulos/modos-sos.js
  /* los textos y los datos de esas fuentes son los del SOS (modulos/emergencias.js) y los de «Antes de salir»: se piden al hacer falta */
  function conSos() {
    var ver5 = function () { repintar.apply(null, ['playas', 'avisos', 'alertas', 'volcan', 'antes'].concat(DESOS)); };
    if (window.TG_SOS) { if (tocaPedir('vivo', 10 * 60000)) window.TG_SOS.cargarVivo().then(function () { VIVO = true; ver5(); }, function () { VIVO = true; ver5(); }); return window.TG_SOS; }
    if (tocaPedir('sos')) window.TG_SOS_CARGAR().then(ver5, function () { MAL.sos = true; ver5(); });
    return null;
  }
  function conAntes() {
    var ver4 = function () { repintar('antes', 'lugares', 'reservas', 'revisar'); };
    if (window.TG_ANTES) return window.TG_ANTES; if (tocaPedir('antes')) window.TG_ANTES_CARGAR().then(ver4, function () { MAL.antes = true; ver4(); }); return null;
  }
  /* mientras llega, la espera; si no llega (la primera vez, y sin red), se dice y se puede volver a pedir */
  function falta(c, k) { if (!MAL[k]) { c.appendChild(espera()); return; } c.appendChild(estado({ cls: 'mal', i: 'cloud-off', t: T('mhNoAct'), x: X('cocheErrorCarga') })); c.appendChild(pie(otraVez(k))); }
  function vivo(que) { var q = window.TG_SOS; return q && q.estado[que] && q.fresco[que](Date.now()) ? q.estado[que] : null; }

  var FEN = { VI: 'wind', PR: 'cloud-rain', TO: 'cloud-lightning', NE: 'snowflake', VS: 'haze', CO: 'waves', AT: 'thermometer-sun', BT: 'thermometer-snowflake', NI: 'cloud-fog' };
  function nombreZona(k) { return k ? tx('wxZona_' + ZONAS[k].c) : tx('wxZonaIsla'); }
  function aemetVale() { return wxEstado === 'ok'; }
  /* los que siguen en pie en una zona (su tierra y su costa), o en la isla entera */
  function avisosDe(k) { return wxVigentes().filter(function (a) { return !k || a.zonas.some(function (z) { return String(z.codigo).indexOf(ZONAS[k].c) === 0; }); }); }
  function nivelDe(l) { return l.reduce(function (n, a) { return Math.max(n, WX_PRIORITY[a.nivel] || 0); }, 0); }
  function aemetDesde() { return wxDatos ? wxHoraCorta(wxDatos.consultado) : T('mhPendiente'); }
  function hastaCuando() { var al = wxDatos && wxDatos.aemet && wxDatos.aemet.alcance; return al && Date.parse(al) > Date.now() ? tx('wxSinAvisosHasta', { f: wxHasta(al) }) : tx('wxSinAvisos'); }
  function webAemet() { return 'https://www.aemet.es/' + (U.idioma() === 'en' ? 'en' : 'es') + '/eltiempo/prediccion/avisos?p=6596'; }

  /* la isla en sus tres zonas: el color, del peor aviso de cada una; la raya de la costa, del peor de los costeros. Cada zona es
     un boton: se llega a ella con el tabulador y dice lo que tiene */
  function islaAvisos() {
    var vale = aemetVale(), g = Object.keys(ZONAS).map(function (k) {
      var z = ZONAS[k], l = avisosDe(k), tierra = l.filter(function (a) { return a.zonas.some(function (q) { return String(q.codigo) === z.c; }); }), costa = l.filter(function (a) { return a.zonas.some(function (q) { return String(q.codigo) === z.c + 'C'; }); });
      var fs = []; l.forEach(function (a) { if (fs.indexOf(a.fenomeno) < 0) fs.push(a.fenomeno); });
      var q = px(z), n = Math.max(1, Math.min(3, fs.length)), e = SVG('g', { 'class': 'zv n' + (vale || l.length ? nivelDe(tierra) : 'x'), role: 'button', tabindex: 0, 'data-z': k, 'aria-label': nombreZona(k) + ': ' + (l.length ? l.map(function (a) { return tx('wxNivel_' + a.nivel) + ', ' + wxNombreFen(a); }).join('; ') : vale ? T('mhSinAv') : T('mhPendiente')) }, [
        SVG('path', { d: z.p, 'class': 'z' }), SVG('path', { d: z.o, 'class': 'c n' + nivelDe(costa) })]);
      for (var i = 0; i < n; i++) e.appendChild(pin({ lat: z.lat, lng: z.lng, i: fs.length ? FEN[fs[i]] || 'triangle-alert' : vale ? 'check' : 'cloud-off', cls: 'n' + (fs.length ? nivelDe(l.filter(function (a) { return a.fenomeno === fs[i]; })) : vale ? '0' : 'x') }));
      /* varios fenomenos en la misma zona: sus dibujos, uno al lado del otro */
      Array.prototype.forEach.call(e.querySelectorAll('.pin'), function (d, i) { d.setAttribute('transform', 'translate(' + (q[0] + (i - (n - 1) / 2) * 36).toFixed(1) + ' ' + q[1].toFixed(1) + ')'); });
      var ir = function () { ver('aviso', { z: k }); };
      e.addEventListener('click', function () { setTimeout(ir, 0); }); e.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ir(); } });
      return e;
    });
    return islaCon({ dentro: g, rot: T('mhToqueZona'), velo: true });
  }
  PINTA.avisos = function (c) {
    conSos(); var l = wxVigentes(), vale = aemetVale(), al = alertasDe(48);
    c.appendChild(intro({ t: T('mhAvisosT'), x: l.length ? T('mhHayAvisos', { n: l.length }) : wxEstado === 'cargando' ? T('mhCargando') : vale ? punto1(hastaCuando()) : T('mhNoSabemos'), liso: true, j: 'sol' }));
    c.appendChild(islaAvisos());
    if (!vale && wxEstado !== 'cargando') c.appendChild(estado({ cls: 'mal', i: 'cloud-off', t: T('mhNoAct'), x: wxDatos ? tx('wxSinComprobar', { h: wxDesdeCuando(wxDatos.consultado) }) : tx('wxNoDisponible') }));
    c.appendChild(ayuda(guion([wxDatos ? tx('wxComprobado', { h: aemetDesde() }) : '', 'AEMET'])));
    var se = vivo('semaforo');
    c.appendChild(ops([
      { id: 'aemet', i: 'cloud', t: T('mhTiempoCosta'), s: guion(['AEMET', l.length ? T('mhNAvisos', { n: l.length }) : vale ? T('mhSinAv') : T('mhPendiente')]), f: function () { ver('aviso', { z: '' }); } },
      { id: 'gobierno', i: 'shield-alert', t: T('mhProteccion'), s: al ? (al.length ? T('mhNAlertas', { n: al.length, h: T('mhEn48') }) : T('mhNinguna48')) : T('mhGobierno'), f: function () { ver('alertas'); } },
      { id: 'volcan', i: 'mountain', t: T('mhVolcan'), s: se ? T('mhSemaforo', { c: window.TG_SOS.t('sosColor_' + se.color) }) : 'IGN · INVOLCAN', f: function () { ver('volcan'); } }]));
    c.appendChild(pie({ t: T('mhAvisosZona'), i: 'map-pin', f: function () { ver('aviso', { z: (YO && YO.puesta) || R.zona ? muniDe(zona()).z : '' }); } }));
  };

  /* un aviso entero: lo mismo que la tarjeta de siempre (wxTarjeta), con otra ropa */
  function tarjetaAviso(a) {
    var np = (WX_PARAM[a.parametro] && tx(WX_PARAM[a.parametro])) || a.parametro_es || '', en = U.idioma() === 'en' && a.en, t = (en ? a.en : a.es) || {};
    var ofi = [t.descripcion, t.instruccion].filter(Boolean).map(function (x) { return h('p', { txt: x, lang: en ? 'en' : 'es', 'data-sin-traducir': 'texto oficial de AEMET: solo lo da en castellano y en ingles' }); });
    return h('section', { cls: 'mo-tj av n' + (WX_PRIORITY[a.nivel] || 0) }, [
      h('div', { cls: 'cab' }, [h('span', { cls: 'r' }, ic(FEN[a.fenomeno] || 'triangle-alert')), h('div', { cls: 't' }, [h('h2', { txt: mayus(wxNombreFen(a)) }), h('small', { txt: tx('wxNivel_' + a.nivel) })])]),
      h('p', { cls: 'cu' }, [ic('clock'), h('span', { txt: wxCuandoTxt(a) })]), h('p', { cls: 'cu' }, [ic('map-pin'), h('span', { txt: a.zonas.map(wxNombreZona).join(' · ') })]),
      a.valor || a.probabilidad ? h('p', { cls: 'cu' }, [ic('gauge'), h('span', { txt: guion([a.valor ? (np ? np + ': ' : '') + wxValorLocal(a.valor) : '', a.probabilidad ? tx('wxProb', { p: a.probabilidad }) : '']) })]) : null,
      ofi.length ? h('details', {}, [h('summary', { txt: limpio(tx('wxTextoAemet')) })].concat(ofi)) : null]);
  }
  PINTA.aviso = function (c, p) {
    var k = p.z || '', l = avisosDe(k), vale = aemetVale();
    c.appendChild(intro({ t: T('mhAvisoT'), x: T('mhAvisoX'), liso: true, j: 'sol' }));
    c.appendChild(chips([''].concat(Object.keys(ZONAS)).map(function (q) { return { id: q || 'isla', t: nombreZona(q), si: q === k, f: function () { p.z = q; pintar(false); } }; }), 'eleg'));
    if (wxEstado === 'cargando') c.appendChild(espera());
    if (wxEstado === 'error' || wxEstado === 'viejo') c.appendChild(estado({ cls: 'mal', i: 'circle-alert', t: T('mhNoAct'), x: T('mhNoSabemos') + (wxDatos ? ' ' + punto1(limpio(tx('wxSinComprobar', { h: wxDesdeCuando(wxDatos.consultado) }))) : '') }));
    l.forEach(function (a) { c.appendChild(tarjetaAviso(a)); });
    if (!l.length && vale) c.appendChild(estado({ cls: 'bien', i: 'shield-check', t: T('mhSinAv'), x: k ? T('mhSinAvZona', { z: nombreZona(k) }) : punto1(hastaCuando()) }));
    c.appendChild(ops([
      { id: 'hora', i: 'clock', t: T('mhHoraConsulta'), s: aemetDesde(), f: function () { hoja(T('mhHoraConsulta'), [h('p', { txt: wxDatos ? punto1(tx('wxComprobado', { h: aemetDesde() }) + ' · AEMET') : tx('wxNoDisponible') }), h('p', { txt: T('mhHoraConsultaX') })]); } },
      { id: 'fuente', i: 'external-link', t: T('mhFuenteOriginal'), s: 'aemet.es', u: webAemet() }]));
    c.appendChild(pie({ t: T('mhVolverConsultar'), i: 'rotate-ccw', f: function () { fetchWxAlerts().then(function () { repintar('aviso', 'avisos'); U.aviso(T(aemetVale() ? 'mhActualizado' : 'mhNoAct')); }); } }));
  };

  /* las alertas que declara el Gobierno de Canarias (sus titulares, tal cual), y desde hace cuanto */
  function alertasDe(horas) { var a = vivo('alertas'); return a ? a.alertas.filter(function (x) { return Date.now() - Date.parse(x.t) <= horas * HORA; }) : null; }
  var GOB = 'https://www3.gobiernodecanarias.org/noticias/category/alertas/';
  PINTA.alertas = function (c) {
    var q = conSos(), a = q && q.estado.alertas, l = alertasDe(7 * 24);
    c.appendChild(intro({ t: T('mhProteccion'), x: T('mhGobierno'), liso: true, j: 'sol' }));
    if (!q && MAL.sos) { falta(c, 'sos'); return; }
    if (!q || (!a && !VIVO)) c.appendChild(espera());
    else if (!l) c.appendChild(estado({ cls: 'mal', i: 'cloud-off', t: T('mhNoAct'), x: a ? q.t('sosAlertasViejo', { f: q.fechaLarga(new Date(a.consultado)) + ' ' + q.hora(new Date(a.consultado)) }) : T('mhNoSabemos') }));
    else if (!l.length) c.appendChild(estado({ cls: 'bien', i: 'shield-check', t: T('mhSinAv'), x: q.t('sosAlertasNinguna', { d: 7 }) }));
    else {
      c.appendChild(lista(l.slice(0, 6).map(function (x) {
        return h('a', { cls: 'mo-fl-l', href: /^https:\/\//.test(x.enlace) ? x.enlace : GOB, target: '_blank', rel: 'noopener noreferrer' }, [h('span', { cls: 'r' }, ic('shield-alert')), h('span', { cls: 't' }, [h('strong', { txt: x.titulo, lang: 'es', 'data-sin-traducir': 'titular oficial del Gobierno de Canarias, en castellano' }), h('small', { txt: q.haceCuanto(Date.now() - Date.parse(x.t)) })]), ic('external-link', 'mo-fl')]);
      })));
      if (U.idioma() !== 'es') c.appendChild(ayuda(q.t('sosAlertasNota')));
    }
    if (a) c.appendChild(ayuda(tx('wxComprobado', { h: wxHoraCorta(a.consultado) }) + '\u00a0· ' + T('mhGobierno')));
    c.appendChild(ops([{ id: 'sos', i: 'life-buoy', t: T('modoSos'), s: T('mhSosX'), f: function () { sos(); } }, { id: 'aemet', i: 'cloud', t: T('mhTiempoCosta'), s: 'AEMET', f: function () { ver('aviso', { z: '' }); } }]));
    c.appendChild(pieFuera({ t: T('mhVerGobierno'), u: GOB }));
  };

  /* 13.3 · EL VOLCAN Y LOS TERREMOTOS ── el semaforo del ultimo boletin de INVOLCAN y los terremotos del IGN, tambien en la isla. Sin
     datos recientes no se dice nada de como esta: se dice que no se sabe, y donde mirarlo */
  function mapaSismos(l) {
    /* la isla entera, y el mar de alrededor si hizo falta: los hay entre Tenerife y Gran Canaria */
    var ps = l.map(function (x) { return { q: px({ lat: x.lat, lng: x.lon }), m: x.m }; }), a = 0, b = 0, z = ISLA.w, y = ISLA.h;
    ps.forEach(function (p) { a = Math.min(a, p.q[0] - 34); b = Math.min(b, p.q[1] - 34); z = Math.max(z, p.q[0] + 34); y = Math.max(y, p.q[1] + 34); });
    var k = Math.max(1, (z - a) / ISLA.w, (y - b) / ISLA.h);
    /* los pequeños, encima de los grandes, que si no los taparian */
    return h('div', { cls: 'mo-isla con' }, [SVG('svg', { viewBox: [a, b, z - a, y - b].map(function (n) { return n.toFixed(1); }).join(' '), preserveAspectRatio: 'xMidYMid meet', role: 'img', 'aria-label': T('mhMapaSis') }, [G.relieve()].concat(ps.sort(function (p, q) { return q.m - p.m; }).map(function (p) {
      return SVG('circle', { cx: p.q[0].toFixed(1), cy: p.q[1].toFixed(1), r: (k * Math.max(5, 4 + p.m * 5)).toFixed(1), 'class': 'sis' + (p.m >= 3 ? ' f' : ''), 'stroke-width': (2 * k).toFixed(1) });
    }))), G.credito()]);
  }
  PINTA.volcan = function (c) {
    var q = conSos(), s = q && q.estado.semaforo, si = vivo('semaforo'), t = q && q.estado.sismos, ti = vivo('sismos'), va = q ? !VIVO && !s : !MAL.sos;
    c.appendChild(intro({ t: T('mhVolcan'), x: T('mhVolcanX'), liso: true, j: false }));
    if (va) c.appendChild(espera());
    else if (si) c.appendChild(h('section', { cls: 'mo-tj sema' }, [h('div', { cls: 'luces', 'aria-hidden': 'true' }, ['verde', 'amarillo', 'naranja', 'rojo'].map(function (k) { return h('i', { cls: k + (k === si.color ? ' si' : '') }); })), h('h2', { txt: T('mhSemaforo', { c: q.t('sosColor_' + si.color) }) }), h('p', { txt: q.t('sosSemaforoBoletin', { f: q.fechaLarga(q.diaIso(si.boletin)), c: q.t('sosColor_' + si.color) }) }), h('p', { cls: 'f', txt: q.t('sosSemaforoNota') })]));
    else c.appendChild(estado({ cls: 'mal', i: 'circle-alert', t: T('mhSinLecturaT'), x: T('mhSinLecturaX'), ks: s ? [h('p', { cls: 'f', txt: q.t('sosSemaforoViejo', { f: q.fechaLarga(q.diaIso(s.boletin)) }) })] : null }));
    if (!q) { if (!va) c.appendChild(h('div', { cls: 'mo-chs' }, unaVez('sos'))); c.appendChild(pie({ t: T('mhFuentes'), i: 'external-link', f: fuentesVolcan })); return; }
    c.appendChild(h2(q.t('sosSismosTitulo')));
    if (!ti) c.appendChild(va ? espera() : nota(t ? q.t('sosSismosViejo', { f: q.fechaLarga(new Date(t.consultado)) + ' ' + q.hora(new Date(t.consultado)) }) : T('mhNoSabemos'), 'cloud-off', 'mal'));
    else if (!ti.sismos.length) c.appendChild(nota(q.t('sosSismosNinguno'), 'check'));
    else {
      c.appendChild(mapaSismos(ti.sismos)); c.appendChild(ayuda(T('mhMapaSis')));
      c.appendChild(lista(ti.sismos.slice(0, 6).map(function (x) { return h('div', { cls: 'mo-fl-l' }, [h('b', { cls: 'mag' + (x.m >= 3 ? ' f' : ''), txt: q.numero(x.m, 1) }), h('span', { cls: 't' }, [h('strong', { txt: x.lugar, translate: 'no', 'data-sin-traducir': 'nombre de lugar del IGN' }), h('small', { txt: q.haceCuanto(Date.now() - Date.parse(x.t)) })])]); })));
      c.appendChild(ayuda(q.t('sosSismosCuantos', { n: ti.sismos.length, d: 10 }) + '\u00a0· ' + q.t('sosSismosNota')));
    }
    c.appendChild(ops([
      { id: 'guia', i: 'triangle-alert', t: q.t('sosGuiaSemaforo'), s: T('mhQueHacer'), f: function () { sos('semaforo'); } },
      { id: 'sismo', i: 'activity', t: q.t('sosGuiaSismo'), s: q.t('sosGrupoTierra'), f: function () { sos('sismo'); } },
      { id: 'poblacion', i: 'shield-alert', t: T('mhPoblacion'), s: T('mhGobierno'), f: function () { ver('alertas'); } },
      { id: 'ign', i: 'external-link', t: T('mhVerIgn'), s: 'ign.es', u: ti ? ti.web : q.urls.ignCanarias }]));
    c.appendChild(pie({ t: T('mhFuentes'), i: 'external-link', f: fuentesVolcan }));
  };
  /* quien lo publica: el boletin de cada semana y las webs oficiales, las mismas que en «Qué pasa ahora» del SOS de siempre */
  function fuentesVolcan() {
    var q = window.TG_SOS, l = q ? [['involcan', 'sosEstadoSemaforo'], ['ignCanarias', 'sosEstadoSismos'], ['alertas', 'sosEstadoAlertas'], ['cabildo', 'sosEstadoCabildo']].map(function (x) { return { u: q.urls[x[0]], t: q.t(x[1]) }; }) : [{ u: 'https://www.involcan.org/', t: T('mhVerInvolcan') }, { u: GOB, t: T('mhVerGobierno') }];
    hoja(T('mhFuentes'), [h('div', { cls: 'mo-enls' }, l.map(function (x) { return enlace({ u: x.u, t: x.t, i: 'info' }); }))]);
  }

  /* ══ 10.6 · ANTES DE UNA VISITA ══ lo de «Antes de salir» (modulos/antes.js), a la montaña o a la costa */
  var COSTA = { playa: 1, piscinas: 1, surf: 1, windsurf: 1, kayak: 1, buceo: 1, pesca: 1, faros: 1, puerto_ocio: 1 }, MONTE = { senderismo: 1, montana: 1, escalada: 1, mirador: 1, naturaleza: 1, camping: 1, barbacoa: 1, parapente: 1, ciclismo: 1 };
  function gruposDe(q) { var a = conAntes(); if (!a) return null; return a.grupos().map(function (g) { return Object.assign({}, g, { lugares: g.lugares.filter(function (p) { return !q || (q === 'costa' ? COSTA : MONTE)[p.category]; }) }); }).filter(function (g) { return g.lugares.length; }); }
  function cuantosDe(gs) { return gs.reduce(function (n, g) { return n + g.lugares.length; }, 0); }
  PINTA.antes = function (c, p) {
    var q = p.q || 'monte', monte = q === 'monte', gs = gruposDe(q); conSos();
    if (!monte) pedirMar(); else pedirClima(las6());
    c.appendChild(intro({ t: T('mhAntesT'), x: T('mhAntesX'), foto: monte ? 'teide' : 'el-medano', j: 'sol' }));
    c.appendChild(h('div', { cls: 'mo-dos-f' }, [['monte', 'mhMontana', 'roques-garcia'], ['costa', 'mhCosta', 'el-medano']].map(function (z) { return bt({ cls: 'mo-ft', 'data-op': z[0], 'data-k': z[0], 'aria-pressed': String(z[0] === q), toque: function () { p.q = z[0]; pintar(false); } }, [h('img', { src: G.foto(z[2]), alt: '', width: 460, height: 520 }), h('span', { txt: T(z[1]) }), h('i', { cls: 'v', 'aria-hidden': 'true' }, ic('check'))]); })));
    var l = wxVigentes(), al = alertasDe(48), vale = aemetVale(), te = las6()[5], x = monte ? ahoraEn(te) : null, niv = !monte && hayMar() ? MAR.datos().map(marNivel).sort(function (a, b) { return MAR_ORDEN[a] - MAR_ORDEN[b]; }) : null;
    c.appendChild(lista([
      fila({ id: 'aemet', k: 'aemet', i: l.length || !vale ? 'triangle-alert' : 'shield-check', rc: l.length ? 'n' + nivelDe(l) : vale ? 'bien' : '', t: T('mhAvisosAemet'), s: l.length ? guion([T('mhNAvisos', { n: l.length })].concat(l.map(wxNombreFen).filter(function (y, i, z) { return z.indexOf(y) === i; }).slice(0, 2))) : vale ? T('mhSinAv') : T('mhPendiente'), f: function () { ver('aviso', { z: '' }); } }),
      fila({ id: 'gobierno', k: 'gobierno', i: al && !al.length ? 'shield-check' : 'shield-alert', rc: al && !al.length ? 'bien' : '', t: T('mhProteccion'), s: al ? (al.length ? T('mhNAlertas', { n: al.length, h: T('mhEn48') }) : T('mhNinguna48')) : T('mhPendiente'), f: function () { ver('alertas'); } }),
      monte ? fila({ id: 'teide', k: 'teide', i: x ? cielo(x, Date.now())[0] : 'mountain-snow', t: T('mhEnTeide'), s: x ? guion([grados(x.temp), T(cielo(x, Date.now())[1]), T('mhViento', { v: kmh(x.wind) })]) : T('mhPendiente'), f: function () { ponerZona(te); ver('tiempo'); } })
        : fila({ id: 'mar', k: 'mar', i: 'waves', t: T('mhMarT'), s: niv ? (niv[0] === niv[niv.length - 1] ? nivelTxt(niv[0]) : nivelTxt(niv[0]) + ' – ' + nivelTxt(niv[niv.length - 1])) : T('mhPendiente'), f: function () { ver('costas'); } }),
      fila({ id: 'lugares', k: 'lugares', i: gs && gs.length ? 'triangle-alert' : 'map-pin', rc: gs && gs.length ? 'n1' : '', t: T('mhLugaresAviso'), s: !gs ? T(MAL.antes ? 'mhPendiente' : 'mhCargando') : gs.length ? T('mdNLugares', { n: cuantosDe(gs) }) : T('mhNinguno'), f: function () { ver('lugares', { q: q }); } })]));
    c.appendChild(ops([
      { id: 'reservas', i: 'footprints', t: T('mhSenderos'), s: T('mhSenderosX'), f: function () { ver('reservas'); } },
      { id: 'carreteras', i: 'car', t: T('mhCarreteras'), s: T('mhCarreterasX'), f: function () { ver('carreteras'); } },
      { id: 'playas', i: 'waves', t: T('mhActCosta'), s: T('mhActCostaX'), f: function () { ver('playas'); } }]));
    c.appendChild(pie({ t: T('mhRevisar'), i: 'clipboard-check', f: function () { ver('revisar'); } }));
  };
  /* los lugares cerrados, con paso restringido o solo con reserva: su porque, su fuente y desde cuando se sabe */
  PINTA.lugares = function (c, p) {
    var a = conAntes(), gs = gruposDe(p.q || '');
    c.appendChild(intro({ t: a ? a.t('antesLugaresTit') : T('mhLugaresAviso'), x: T('mhLugaresX'), liso: true, j: 'sol' }));
    c.appendChild(chips([['monte', 'mhMontana'], ['costa', 'mhCosta'], ['', 'modoTodo']].map(function (z) { return { id: z[0] || 'todo', t: T(z[1]), si: (p.q || '') === z[0], f: function () { p.q = z[0]; pintar(false); } }; })));
    if (!a) { falta(c, 'antes'); return; }
    if (!gs.length) c.appendChild(estado({ cls: 'bien', i: 'check', t: T('mhNinguno'), x: a.t('antesLugaresNinguno') }));
    else gs.forEach(function (g) {
      c.appendChild(h('section', { cls: 'mo-tj lug' }, [h('span', { cls: 'mo-eti ' + (g.estado === 'cerrado' ? 'mal' : 'ojo'), txt: T({ cerrado: 'mdCerrado', restringido: 'mdRestringido', solo_reserva: 'mdSoloReserva' }[g.estado]) }), g.frase ? h('p', { cls: 'fr', txt: g.frase }) : null,
        h('div', { cls: 'mo-chs' }, g.lugares.map(function (x) { return bt({ cls: 'mo-chp', 'data-l': x.id, toque: function () { U.abrirLugar(x.id); } }, [ic('map-pin'), h('span', { txt: corto(x) })]); })),
        h('p', { cls: 'f' }, [g.verificado ? a.t('antesComprobado', { f: a.fecha(g.verificado) }) : '', a.seguro(g.fuente) ? h('a', { href: g.fuente, target: '_blank', rel: 'noopener noreferrer', txt: a.t('antesFuente') + ': ' + a.dominio(g.fuente) }) : null]),
        !g.verificado || a.diasDesde(g.verificado) > a.viejo ? h('p', { cls: 'f', txt: a.t('antesPuedeCambiar') }) : null]));
    });
    c.appendChild(pieFuera({ t: 'Tenerife ON', u: 'https://www.tenerifeon.es/' }));
  };
  PINTA.reservas = function (c) {
    var a = conAntes(); c.appendChild(intro({ t: T('mhSenderos'), x: a ? a.t('antesResIntro') : T('mhSenderosX'), foto: 'teide', j: 'gorra' }));
    if (!a) { falta(c, 'antes'); return; }
    c.appendChild(tarjeta('puntos', h('ul', {}, ['antesResLunes', 'antesResPico', 'antesResDni'].map(function (k) { return h('li', {}, [ic('info'), h('span', { txt: a.t(k) })]); }))));
    var g = a.conReserva(), una = function (x) {
      var w = a.resWeb[x.id]; return h('div', { cls: 'mo-can res' }, [h('span', { cls: 'e', 'aria-hidden': 'true', txt: x.emoji || '📍' }), bt({ cls: 't', toque: function () { U.abrirLugar(x.id); } }, [h('strong', { txt: corto(x) }), h('small', { txt: G.categoria(x) }), G.pero(x) && G.pero(x) !== 'mdReserva' ? G.estadoDe(x) : null]), w ? h('a', { cls: 'mo-ib mas1', href: w.url, target: '_blank', rel: 'noopener noreferrer', 'aria-label': corto(x) + ': ' + a.t('antesReservarEn', { web: w.web }) }, ic('ticket')) : bt({ cls: 'mo-ib mas1', 'aria-label': corto(x) + ': ' + T('modoVerEnMapa'), toque: function () { U.abrirLugar(x.id); } }, ic('map-pin'))]);
    };
    if (g.monte.length) { c.appendChild(h2(a.t('antesResGrupoMonte'))); c.appendChild(h('div', { cls: 'mo-cat' }, g.monte.map(una))); }
    if (g.visitas.length) { c.appendChild(h2(a.t('antesResGrupoVisitas'))); c.appendChild(h('div', { cls: 'mo-cat' }, g.visitas.map(una))); }
    if (g.camping.length) c.appendChild(h('details', { cls: 'mo-tj des' }, [h('summary', {}, [h('strong', { txt: a.t('antesResGrupoCamping') }), h('small', { txt: T('mdNLugares', { n: g.camping.length }) })]), h('p', { txt: a.t('antesResCampingNota') }), h('div', { cls: 'mo-chs' }, g.camping.map(function (x) { return bt({ cls: 'mo-chp', toque: function () { U.abrirLugar(x.id); } }, h('span', { txt: corto(x) })); }))]));
    c.appendChild(ayuda(a.t('antesRevisado', { f: a.fecha(a.revisado) })));
    c.appendChild(pieFuera({ t: a.t('antesReservarEn', { web: 'Tenerife ON' }), u: a.tenerifeOn, i: 'ticket' }));
  };
  /* las carreteras: los cortes largos que la app conoce, con su fuente, y el mapa del Cabildo para lo de hoy */
  var CIC = 'https://cic.tenerife.es/';
  PINTA.carreteras = function (c) {
    var l = CORTES_CARRETERA.filter(function (k) { return corteVigente(k.id); });
    c.appendChild(intro({ t: T('mhCarreteras'), x: T('mhCarrX'), foto: 'teide', j: 'gorra' }));
    if (!l.length) c.appendChild(estado({ cls: 'bien', i: 'check', t: T('mhSinCortes'), x: T('mhSinCortesX') }));
    l.forEach(function (k) {
      var p = corteLugares(k).find(function (x) { return x.estado === 'cerrado' && /^https:\/\//.test(x.fuente || ''); });
      c.appendChild(estado({ cls: 'mal', i: 'octagon-x', t: T('mhCortada'), x: limpio(tx(k.tx)), ks: [p ? h('p', { cls: 'f' }, h('a', { href: p.fuente, target: '_blank', rel: 'noopener noreferrer', txt: tx('routeCorteFuente') + ' · ' + dominio(p.fuente) })) : null] }));
    });
    c.appendChild(nota(T('mhCarrNota'), 'info'));
    c.appendChild(ops([{ id: 'ab', i: 'route', t: T('modoAB'), s: T('mhCarrAB'), f: function () { cerrar(true); M.dia.trayecto(null, null); } }, { id: 'coche', i: 'car', t: T('modoCoche'), s: T('mdMiCocheTxt'), f: U.abre('coche') }]));
    c.appendChild(pieFuera({ t: T('mhCarrVer'), u: CIC }));
  };

  /* mi itinerario, parada a parada: si esta abierta, si pide reserva, los avisos de hoy que la tocan, el mar si es de costa y si
     se llega por carretera */
  function revisa(p) {
    var l = [], e = G.pero(p); if (e) l.push([p.estado === 'cerrado' ? 'mal' : 'ojo', T(e), 'lock']);
    if (aemetVale() || wxEstado === 'viejo') wxAvisosHoyEn([p]).forEach(function (a) { l.push(['ojo', guion([tx('wxNivel_' + a.nivel), wxNombreFen(a)]), FEN[a.fenomeno] || 'triangle-alert']); });
    if ((p.category === 'playa' || p.category === 'piscinas') && hayMar()) { var d = MAR.datos().find(function (x) { return x.costa.id === costaDe(p).id; }); if (d) { var n = marNivel(d); l.push([MAR_ORDEN[n] > 1 ? 'mal' : MAR_ORDEN[n] ? 'ojo' : 'bien', guion([T('mhMarT') + ': ' + nivelTxt(n), metros(d.waveH)]), 'waves']); } }
    var k = corteDeCarretera(p); if (k) l.push(['mal', T('mhCortada'), 'octagon-x']);
    return l;
  }
  PINTA.revisar = function (c) {
    var ps = G.ruta(); if (ps.some(function (p) { return COSTA[p.category]; })) pedirMar();
    if (!ps.length) {
      c.appendChild(intro({ t: T('mhRevisar'), x: T('mhRevisarNo'), foto: 'roques-garcia', j: 'gorra' }));
      c.appendChild(ops([{ id: 'dia', i: 'route', t: T('modoPrepararDia'), s: T('modoPrepararDiaTxt'), f: irAlDia }, { id: 'favoritos', i: 'heart', t: T('mdDeFavoritos'), s: T('mhFavAbrir'), f: function () { cerrar(true); U.cerrarPaneles(); U.ir('favoritos'); } }]));
      c.appendChild(pie({ t: T('modoPrepararDia'), i: 'route', f: irAlDia })); return;
    }
    var rs = ps.map(revisa), mal = rs.filter(function (l) { return l.some(function (x) { return x[0] !== 'bien'; }); }).length;
    c.appendChild(intro({ t: T('mhRevisar'), x: mal ? T('mhRevisarMal', { n: mal }) : T('mhRevisarBien'), foto: 'roques-garcia', j: 'gorra' }));
    c.appendChild(lista(ps.map(function (p, i) {
      var l = rs[i]; return fila({ k: 'r' + p.id, r: h('span', { cls: 'e', 'aria-hidden': 'true', txt: p.emoji || '📍' }), t: corto(p), cls: 'rev', e: h('span', { cls: 'chs' }, l.length ? l.map(function (x) { return h('span', { cls: 'mo-eti ' + x[0] }, [ic(x[2]), x[1]]); }) : h('span', { cls: 'mo-eti bien' }, [ic('check'), T('mhSinPegas')])), f: function () { U.abrirLugar(p.id); } });
    }), 'rev'));
    c.appendChild(ayuda(guion([wxDatos ? tx('wxComprobado', { h: aemetDesde() }) + ' · AEMET' : ''])));
    c.appendChild(nota(T('mhRevisarNota'), 'info'));
    c.appendChild(pie({ t: T('modoMiDia'), i: 'calendar-days', f: irAlDia }));
  };
  function irAlDia() { cerrar(true); U.cerrarPaneles(); openRoutePanel(); M.dia.casa(); }

  /* ══ 11 · LAS FIESTAS ═══════════════════════════════════════════════════════════════════════════════════════════════
     Las 18 de siempre (TGO_FIESTAS), en un calendario. De cada dia se dice lo seguro que es: el mismo todos los años, dado por
     quien la organiza, calculado (la Pascua, un domingo) o solo el mes. Un dia calculado nunca se da por confirmado. */
  function FI() { return window.TGO_FIESTAS; }
  function dIso(iso) { return new Date(iso + 'T12:00:00Z'); }
  function fecha(iso, o) { try { return new Intl.DateTimeFormat(loc(), Object.assign({ timeZone: 'UTC' }, o)).format(dIso(iso)); } catch (e) { return iso; } }
  function mesTxt(ym) { return mayus(fecha(ym + '-15', { month: 'long', year: 'numeric' })); }
  function mesMas(ym, n) { var y = +ym.slice(0, 4), m = +ym.slice(5, 7) - 1 + n; return new Date(Date.UTC(y, m, 15)).toISOString().slice(0, 7); }
  function rango(f) { if (sinDia(f)) return mesTxt(f.iso.slice(0, 7)); if (f.del === f.al) return fecha(f.iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); try { return new Intl.DateTimeFormat(loc(), { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).formatRange(dIso(f.del), dIso(f.al)); } catch (e) { return fecha(f.del, { day: 'numeric', month: 'short' }) + ' – ' + fecha(f.al, { day: 'numeric', month: 'short', year: 'numeric' }); } }
  function segura(f) { return f.sabe !== 'mes' && f.sabe !== 'calculada'; }
  function sinDia(f) { return f.sabe === 'mes' || f.sabe === 'todo'; }   // no cae en un dia: o no se sabe, o dura el mes entero
  var ICO_F = { carnaval: 'drama', romeria: 'footprints', local: 'landmark', isla: 'sparkles' };
  function icoF(f) { return f.tipo === 'local' && f.mar ? 'waves' : ICO_F[f.tipo] || 'party-popper'; }
  function sigo(id) { return R.sigue.indexOf(id) >= 0; }
  /* una fiesta por su nombre corto, en su proxima vez */
  function fiesta(id) { return FI().lista().find(function (f) { return f.id === id; }) || null; }
  function pasa(p) { return function (f) { return (!p.mun || !f.mun.length || f.mun.indexOf(p.mun) >= 0) && (!p.seguras || segura(f)) && (!p.tipo || (p.tipo === 'sigo' ? sigo(f.id) : p.tipo === 'mar' ? f.mar : p.tipo === 'patrimonio' ? f.tipo === 'local' && !f.mar : f.tipo === p.tipo)); }; }
  function sabeTxt(f) { return T({ fija: 'mhSabeFija', confirmada: 'mhSabeConf', calculada: 'mhSabeCalc', mes: 'mhSabeMes', todo: 'mhSabeTodo' }[f.sabe]); }
  function filaFiesta(f) {
    var g = sinDia(f) ? null : f.iso;
    return fila({ k: 'f' + f.id, id: f.id, r: h('span', { cls: 'dia' }, g ? [h('b', { txt: String(+f.del.slice(8)) }), h('small', { txt: fecha(f.del, { month: 'short' }).replace(/\.$/, '') })] : [ic(icoF(f))]), t: f.nombre, s: guion([f.lugar, f.del !== f.al ? rango(f) : '']),
      e: h('span', { cls: 'chs' }, [h('span', { cls: 'mo-eti ' + (segura(f) ? 'bien' : 'gris'), txt: sabeTxt(f) }), sigo(f.id) ? h('span', { cls: 'mo-eti sig' }, [ic('heart'), T('mhLaSigue')]) : null]), f: function () { ver('fiesta', { id: f.id }); } });
  }
  function delMes(ym, p) { return FI().ano(+ym.slice(0, 4)).filter(pasa(p)).filter(function (f) { return sinDia(f) ? f.iso.slice(0, 7) === ym : f.del.slice(0, 7) <= ym && f.al.slice(0, 7) >= ym; }).sort(function (a, b) { return (sinDia(a) ? 1 : 0) - (sinDia(b) ? 1 : 0) || a.dia - b.dia; }); }
  function calendario(p) {
    var ym = p.mes, hoy = hoyIso(), l = delMes(ym, p).filter(function (f) { return !sinDia(f); }), y = +ym.slice(0, 4), m = +ym.slice(5, 7), dias = new Date(Date.UTC(y, m, 0)).getUTCDate(), hueco = (dIso(ym + '-01').getUTCDay() + 6) % 7;
    function mueve(n) { return function () { p.mes = mesMas(ym, n); p.dia = null; pintar(false); }; }
    var cs = []; for (var w = 0; w < 7; w++) cs.push(h('span', { cls: 'w', 'aria-hidden': 'true', txt: fecha('2024-01-0' + (w + 1), { weekday: 'narrow' }) }));
    for (var i = 0; i < hueco; i++) cs.push(h('span'));
    for (var d = 1; d <= dias; d++) (function (d) {
      var iso = ym + '-' + (d < 10 ? '0' : '') + d, fs = l.filter(function (f) { return f.del <= iso && f.al >= iso; }), cls = (iso === hoy ? ' hoy' : '') + (fs.length ? ' si' : '') + (fs.some(segura) ? ' seg' : '') + (fs.some(function (f) { return f.iso === iso; }) ? ' pri' : '');
      cs.push(fs.length ? bt({ cls: 'd' + cls, 'data-k': iso, 'data-d': iso, 'aria-label': fecha(iso, { day: 'numeric', month: 'long' }) + ': ' + fs.map(function (f) { return f.nombre; }).join(', '), toque: function () { if (fs.length === 1) ver('fiesta', { id: fs[0].id }); else { p.dia = p.dia === iso ? null : iso; pintar(false); } } }, String(d)) : h('span', { cls: 'd' + cls, txt: String(d) }));
    })(d);
    return h('section', { cls: 'mo-tj mo-cal' }, [h('div', { cls: 'cab' }, [h('h2', { txt: mesTxt(ym), 'aria-live': 'polite' }), bt({ cls: 'mo-ib', 'data-k': 'antes', 'data-op': 'antes', disabled: ym <= hoy.slice(0, 7), 'aria-label': T('mhMesAntes'), toque: mueve(-1) }, ic('chevron-left')), bt({ cls: 'mo-ib', 'data-k': 'luego', 'data-op': 'luego', disabled: ym >= mesMas(hoy.slice(0, 7), 12), 'aria-label': T('mhMesLuego'), toque: mueve(1) }, ic('chevron-right'))]), h('div', { cls: 'gri' }, cs)]);
  }
  /* los municipios que tienen alguna de las grandes */
  function elegirMunFiesta(p) {
    var ms = []; FI().lista().forEach(function (f) { f.mun.forEach(function (m) { if (ms.indexOf(m) < 0) ms.push(m); }); }); ms.sort(function (a, b) { return a.localeCompare(b, 'es'); });
    hoja(T('mhMunicipio'), [h('div', { cls: 'mo-chs' }, [''].concat(ms).map(function (m) { return bt({ cls: 'mo-chp', 'data-m': m || 'todos', 'aria-pressed': String((p.mun || '') === m), toque: function () { p.mun = m; p.dia = null; cerrarHoja(); pintar(false); } }, h('span', { txt: m || tx('wxZonaIsla') })); }))]);
  }
  PINTA.fiestas = function (c, p) {
    if (!p.mes) p.mes = hoyIso().slice(0, 7);
    var l = delMes(p.mes, p), sg = p.dia ? l.filter(function (f) { return !sinDia(f) && f.del <= p.dia && f.al >= p.dia; }) : l;
    c.appendChild(intro({ t: T('mhFiestasT'), x: T('mhFiestasX'), foto: 'ciudad-laguna', j: 'fiesta' }));
    c.appendChild(calendario(p));
    if (sg.length) c.appendChild(lista(sg.map(filaFiesta)));
    else {
      var s = FI().lista().filter(pasa(p)).find(function (f) { return !sinDia(f) && f.iso.slice(0, 7) > p.mes; }) || FI().lista().filter(pasa(p)).find(function (f) { return !sinDia(f); });
      c.appendChild(h('div', { cls: 'mo-vac' }, [h('p', { txt: T('mhMesSin', { m: mesTxt(p.mes) }) }), s ? bt({ cls: 'mo-chp', 'data-op': 'siguiente', toque: function () { ver('fiesta', { id: s.id }); } }, [ic(icoF(s)), h('span', { txt: s.nombre + ' · ' + s.fecha })]) : null]));
    }
    c.appendChild(ops([
      { id: 'tradiciones', i: 'landmark', t: T('mhTradT'), s: T('mhTradOp'), f: function () { ver('tradiciones'); } },
      { id: 'municipio', i: 'map-pin', t: T('mhMunicipio'), s: p.mun || tx('wxZonaIsla'), f: function () { elegirMunFiesta(p); } },
      { id: 'seguras', i: 'flag', t: T('mhSoloSeguras'), s: T(p.seguras ? 'mhSoloSegurasSi' : 'mhSoloSegurasX'), si: !!p.seguras, f: function () { p.seguras = !p.seguras; pintar(false); } }]));
    c.appendChild(pie({ t: T('mhTodoAno'), i: 'calendar-days', f: function () { ver('todas', { mun: p.mun, seguras: p.seguras }); } }));
  };
  PINTA.todas = function (c, p) {
    var l = FI().lista().filter(pasa(p)), mes = '';
    c.appendChild(intro({ t: T('mhTodasT'), x: T('mhTodasX'), foto: 'ciudad-laguna', j: 'fiesta' }));
    c.appendChild(chips([['', 'modoTodo'], ['romeria', 'mhRomerias'], ['local', 'mhLocales'], ['mar', 'mhDelMar']].concat(R.sigue.length ? [['sigo', 'mhQueSigo', 'heart']] : []).map(function (q) { return { id: q[0] || 'todo', i: q[2], t: T(q[1]), si: (p.tipo === 'patrimonio' ? 'local' : p.tipo || '') === q[0], f: function () { p.tipo = q[0]; pintar(false); } }; }), 'eleg'));
    if (p.mun || p.seguras) c.appendChild(h('div', { cls: 'mo-chs' }, [p.mun ? bt({ cls: 'mo-chp', 'aria-pressed': 'true', toque: function () { p.mun = ''; pintar(false); } }, [h('span', { txt: p.mun }), ic('x')]) : null, p.seguras ? bt({ cls: 'mo-chp', 'aria-pressed': 'true', toque: function () { p.seguras = false; pintar(false); } }, [h('span', { txt: T('mhSoloSeguras') }), ic('x')]) : null]));
    if (!l.length) c.appendChild(h('p', { cls: 'mo-vac', txt: T('mhNinguna') }));
    var gr = []; l.forEach(function (f) { var ym = f.iso.slice(0, 7); if (ym !== mes) { mes = ym; gr.push([ym, []]); } gr[gr.length - 1][1].push(f); });
    gr.forEach(function (g) { c.appendChild(h2(mesTxt(g[0]))); c.appendChild(lista(g[1].map(filaFiesta))); });
    c.appendChild(ayuda(T('mhCalcNota')));
    c.appendChild(pie({ t: T('mhVerMes'), i: 'calendar-days', f: function () { ver('fiestas'); } }));
  };
  PINTA.tradiciones = function (c) {
    var s = FI().proxima();
    c.appendChild(intro({ t: T('mhTradT'), x: T('mhTradX'), foto: 'ciudad-laguna', j: 'fiesta' }));
    c.appendChild(h('div', { cls: 'mo-dos-f' }, [['patrimonio', 'mhPatrimonio', 'ciudad-laguna'], ['mar', 'mhCosta', 'teresitas']].map(function (z) { return bt({ cls: 'mo-ft', 'data-op': z[0], toque: function () { ver('todas', { tipo: z[0] }); } }, [h('img', { src: G.foto(z[2]), alt: '', width: 460, height: 520 }), h('span', { txt: T(z[1]) }), h('i', { cls: 'v ir', 'aria-hidden': 'true' }, ic('arrow-up-right'))]); })));
    var ca = fiesta('carnaval');
    c.appendChild(ops([
      { id: 'carnaval', i: 'drama', t: T('mhCarnaval'), s: ca ? (ca.del !== ca.al ? rango(ca) : ca.fecha) : '', f: function () { ver('fiesta', { id: 'carnaval' }); } },
      { id: 'romerias', i: 'footprints', t: T('mhRomerias'), s: T('mhRomeriasX'), f: function () { ver('todas', { tipo: 'romeria' }); } },
      { id: 'locales', i: 'landmark', t: T('mhLocales'), s: T('mhLocalesX'), f: function () { ver('todas', { tipo: 'local' }); } }]));
    c.appendChild(pie({ t: s ? T('mhProxima', { p: s.nombre }) : T('mhTodoAno'), i: 'arrow-right', f: function () { if (s) ver('fiesta', { id: s.id }); else ver('todas'); } }));
  };
  PINTA.fiesta = function (c, p) {
    var f = fiesta(p.id); if (!f) { ver('fiestas'); return; }
    var hoy = hoyIso(), dias = Math.round((dIso(f.del) - dIso(hoy)) / 864e5), ahora = !sinDia(f) && f.del <= hoy && f.al >= hoy;
    c.appendChild(intro({ t: f.nombre, x: f.lugar, foto: f.mar ? 'teresitas' : 'ciudad-laguna', j: 'fiesta' }));
    c.appendChild(estado({ cls: segura(f) ? 'bien' : 'info', i: segura(f) ? 'calendar-check' : 'info', t: f.sabe === 'mes' ? T('mhSabeMes') : mayus(rango(f)), x: T({ fija: 'mhFFija', confirmada: 'mhFConf', calculada: 'mhFCalc', mes: 'mhFMes', todo: 'mhFTodo' }[f.sabe]),
      ks: [sinDia(f) ? null : h('span', { cls: 'mo-eti ' + (ahora ? 'bien' : 'gris'), txt: ahora ? T('mhEsAhora') : dias === 1 ? T('mhEsManana') : T('mhFaltan', { n: dias }) })] }));
    c.appendChild(h('p', { cls: 'mo-des', txt: f.desc }));
    /* las de toda la isla no tienen un punto que enseñar */
    var sitio = f.mun.length > 0; if (sitio) c.appendChild(islaCon({ ps: [{ lat: f.lat, lng: f.lng, i: icoF(f), cls: 'si' }], rot: f.lugar, a: T('modoVerEnMapa'), f: enMapa }));
    function enMapa() { alMapa({ t: f.nombre, s: f.lugar, z: 15, lugares: true, ps: [{ lat: f.lat, lng: f.lng, i: icoF(f), t: f.nombre, a: f.nombre, si: true }] }); }
    c.appendChild(ops([
      sitio ? { id: 'lugar', i: 'map-pin', t: f.lugar, s: T('modoVerEnMapa'), f: enMapa } : { id: 'todas', i: 'calendar-days', t: T('mhTodoAno'), s: T('mhFiestasT'), f: function () { ver('todas'); } },
      f.sabe === 'todo' ? null : { id: 'calendario', i: 'calendar-plus', t: T('mhAlCal'), s: T(f.sabe === 'mes' ? 'mhAlCalNo' : segura(f) ? 'mhAlCalX' : 'mhAlCalCalc'), f: function () { if (f.sabe === 'mes') U.aviso(T('mhFMes')); else alCalendario(f); } },
      { id: 'seguir', i: 'heart', t: T(sigo(f.id) ? 'mhLaSigue' : 'mhSeguir'), s: T('mhSeguirX'), si: sigo(f.id), f: function () { var si = !sigo(f.id); R.sigue = R.sigue.filter(function (x) { return x !== f.id; }).concat(si ? [f.id] : []); var ok = recordar(); pintar(false); U.aviso(ok ? T(si ? 'mhLaSigueX' : 'mhNoSigue') : T('mhNoGuarda')); } }]));
    if (f.web) c.appendChild(pieFuera({ t: T('mhPrograma'), u: f.web })); else c.appendChild(pie({ t: T('mhVerMes'), i: 'calendar-days', f: function () { ver('fiestas', { mes: f.iso.slice(0, 7) }); } }));
  };
  /* al calendario del movil: un fichero .ics con el dia entero (o los dias), hecho aqui; no pasa por ningun servidor. Si el dia es
     calculado, el propio evento lo dice. Las de toda la isla (Reyes, San Juan) van sin sitio: el punto que lleva su ficha no lo
     ha elegido nadie, y el calendario del movil manda alli (la regla de los calendarios del cielo, nota 158) */
  function alCalendario(f) {
    var sitio = f.mun.length > 0;
    mandarIcs({ uid: 'fiesta-' + f.id + '-' + f.iso, de: 'Fiestas', del: f.del, al: f.al, t: f.nombre, st: segura(f) ? '' : sabeTxt(f), x: [f.desc, sitio ? '' : f.lugar, segura(f) ? '' : T('mhFCalc'), f.web], lugar: sitio ? f.lugar + ', Tenerife' : '', lat: sitio ? f.lat : 0, lng: f.lng, fich: f.id + '-' + f.iso });
  }
  /* o: {uid, de, del, al, t, st, x: [lineas], lugar, lat, lng, fich} */
  function mandarIcs(o) {
    var esc = function (s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }, dia = function (iso) { return iso.replace(/-/g, ''); };
    var plega = function (l) { var o = [], a = '', n = 0; Array.from(l).forEach(function (ch) { var b = new Blob([ch]).size; if (n + b > (o.length ? 74 : 75)) { o.push(a); a = ''; n = 0; } a += ch; n += b; }); o.push(a); return o.join('\r\n '); };
    var txt = o.x.concat('Tenerife Go · https://tenerifego.app/').filter(Boolean).join('\n');
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Tenerife Go//' + o.de + '//' + U.idioma().toUpperCase(), 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT', 'UID:' + o.uid + '@tenerifego.app', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''),
      'DTSTART;VALUE=DATE:' + dia(o.del), 'DTEND;VALUE=DATE:' + dia(G.masDias(o.al, 1)), 'SUMMARY:' + esc(o.t + (o.st ? ' (' + o.st + ')' : '')), 'DESCRIPTION:' + esc(txt), o.lugar ? 'LOCATION:' + esc(o.lugar) : '', o.lat ? 'GEO:' + o.lat + ';' + o.lng : '', 'TRANSP:TRANSPARENT',
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:' + (o.aviso || '-P7D'), 'DESCRIPTION:' + esc(o.t), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean).map(plega).join('\r\n') + '\r\n';
    U.ultimoIcs = ics; var b = new Blob([ics], { type: 'text/calendar;charset=utf-8' }), n = 'tenerife-' + o.fich + '.ics', fi = null, puede = false;
    try { fi = new File([b], n, { type: b.type }); puede = !!(navigator.canShare && navigator.canShare({ files: [fi] })); } catch (e) {}
    var bajar = function () { try { var u = URL.createObjectURL(b), a = h('a', { href: u, download: n, style: 'display:none' }); D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); U.aviso(T('mhIcsListo')); } catch (e) { U.aviso(T('mhNoGuarda')); } };
    if (puede) navigator.share({ files: [fi], title: o.t }).catch(function (e) { if (!e || e.name !== 'AbortError') bajar(); }); else bajar();
  }
  /* la que se sigue, en «Hoy en la isla» cuando falta un mes o menos */
  S.fiestaSuya = function () { var hoy = hoyIso(), l = FI().lista().filter(function (f) { return sigo(f.id) && f.al >= hoy && (dIso(f.del) - dIso(hoy)) / 864e5 <= 30; }); return l[0] || null; };

  /* ══ LA GASOLINA ════════════════════════════════════════════════════════════════════════════════════════════════════
     Los precios son los del Ministerio, en vivo (PRECIOS_GAS), con su fecha; con mas de dos dias no se enseñan. La distancia es
     en linea recta, y se dice: la de la carretera sale al ir a una (De A a B). */
  var GMU = null, gasPide = null, LITROS = 40;
  function conMunicipios() { if (!GMU) { GMU = {}; tgoFetchDatos('datos/gasolineras-municipio.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j && j.municipios) { GMU = j.municipios; repintar('gas', 'precios', 'gasolinera'); } else GMU = null; }).catch(function () { GMU = null; }); } return GMU; }
  function pedirPrecios() { if (gasPide || !tocaPedir('gas')) return; gasPide = preciosGasEnVivo(); gasPide.then(function () { gasPide = null; repintar('gas', 'precios', 'gasolinera'); }); }
  function precioDe(p, k) { var e = ((PRECIOS_GAS.datos && PRECIOS_GAS.datos.estaciones) || {})[p.id], x = e && e[k]; return preciosGasFrescos() && typeof x === 'number' ? x : null; }
  function enKm(d) { return junto(kmGas(d)); }
  function euro(n) { return euroGas().format(n); }
  function euroL(n) { return euro(n) + '/' + ({ zh: '升', zht: '公升', bg: 'л' }[U.idioma()] || 'l'); }
  function combTxt(k) { return tx(k === 'g95' ? 'gasPrecioG95' : 'gasPrecioDiesel'); }
  function gasolineras() { return places.filter(function (p) { return p.category === 'gasolinera' && p.ideess; }); }
  function marca(p) { return p.name.split(' · ')[0]; }
  function sitioDe(p) { return p.name.split(' · ').slice(1).join(' · ') || p.address || ''; }
  /* «L-S 06:00-22:00 · D 08:00-14:00»: la semana, en minutos; lo que no se entienda, no se dice */
  function semana(p) {
    var s = p.hours && p.hours.es, w = [null, null, null, null, null, null, null], L7 = 'LMXJVSD'; if (typeof s !== 'string') return null;
    return s.split(' · ').every(function (t) {
      var m = /^([LMXJVSD])(?:-([LMXJVSD]))? (?:(24) h|(\d\d):(\d\d)-(\d\d):(\d\d))$/.exec(t.trim()); if (!m) return false;
      var a = L7.indexOf(m[1]), b = m[2] ? L7.indexOf(m[2]) : a, i = m[3] ? 0 : +m[4] * 60 + +m[5], f = m[3] ? 1440 : +m[6] * 60 + +m[7]; if (!m[3] && f <= i) f += 1440;
      for (var d = a; d <= b; d++) w[d] = [i, f]; return b >= a;
    }) ? w : null;
  }
  function abreAhora(p) {
    var w = semana(p); if (!w) return null; var d = (fechaCanaria().dia + 6) % 7, m = horaCanaria(), ayer = w[(d + 6) % 7], hoy = w[d];
    if (w.every(function (x) { return x && !x[0] && x[1] >= 1440; })) return { si: true, t: T('mhAbierta24') };
    var f = ayer && ayer[1] > 1440 && m < ayer[1] - 1440 ? ayer[1] - 1440 : hoy && m >= hoy[0] && m < hoy[1] ? hoy[1] : null;
    if (f !== null) return { si: true, pronto: f - m <= 45, t: T(f - m <= 45 ? 'mhCierraPronto' : 'mhAbiertaHasta', { h: busHora(f % 1440) }) };
    if (hoy && m < hoy[0]) return { si: false, t: T('mhCerradaAbre', { h: busHora(hoy[0]) }) };
    var x = w[(d + 1) % 7]; return { si: false, t: x ? T('mhCerradaManana', { h: busHora(x[0]) }) : T('mhCerrada') };
  }
  function etiAbre(p) { var a = abreAhora(p); return a ? h('span', { cls: 'mo-eti ' + (a.si ? (a.pronto ? 'ojo' : 'bien') : 'mal'), txt: a.t }) : null; }
  /* las que se comparan: las del municipio, o las que estan a menos del radio */
  function comparadas() {
    var mu = R.muni && conMunicipios(), l = gasolineras().map(function (p) { return { p: p, x: precioDe(p, R.comb), km: YO ? kmA(YO, p) : null }; }).filter(function (o) { return o.x !== null && (R.muni ? mu && mu[o.p.id] === R.muni : YO && o.km <= R.radio); });
    var km = R.orden === 'km' && YO; return l.sort(function (a, b) { return km ? a.km - b.km || a.x - b.x : a.x - b.x || (a.km || 0) - (b.km || 0) || (a.p.id < b.p.id ? -1 : 1); });
  }
  function elegirDonde() {
    var mu = conMunicipios() || {}, ms = {}; Object.keys(mu).forEach(function (k) { ms[mu[k]] = (ms[mu[k]] || 0) + 1; });
    hoja(T('mhDonde'), [h('div', { cls: 'mo-enls' }, bt({ cls: 'mo-enl', 'data-op': 'yo', toque: function () { cerrarHoja(); dondeEstoy(function () { R.muni = ''; recordar(); repintar('gas', 'precios'); }); } }, [ic('locate-fixed'), h('span', { txt: T('mhCercaMi') })])), h('p', { txt: T('mhOMunicipio') }),
      h('div', { cls: 'mo-chs' }, Object.keys(ms).sort(function (a, b) { return a.localeCompare(b, 'es'); }).map(function (m) { return bt({ cls: 'mo-chp', 'data-m': m, 'aria-pressed': String(R.muni === m), toque: function () { R.muni = m; recordar(); cerrarHoja(); pintar(false); } }, h('span', { txt: m + ' · ' + ms[m] })); }))]);
  }
  function elegirRadio() { hoja(T('mhRadio'), [h('p', { txt: T('mhRecta') }), h('div', { cls: 'mo-chs dos' }, GAS_CERCA_RADIOS.map(function (r) { return bt({ cls: 'mo-chp', 'data-r': r, 'aria-pressed': String(R.radio === r), toque: function () { R.radio = r; R.muni = ''; recordar(); cerrarHoja(); pintar(false); } }, h('span', { txt: enKm(r) })); }))]); }
  function OP_DONDE() { return { id: 'donde', i: R.muni ? 'map-pin' : 'locate-fixed', t: R.muni || T('mhCercaMi'), s: T(R.muni ? 'mhCambiar' : 'mhOMunicipio'), f: elegirDonde }; }
  function OP_RADIO() { return R.muni ? null : { id: 'radio', i: 'sliders-horizontal', t: T('mhRadio'), s: enKm(R.radio), f: elegirRadio }; }
  function OP_ORDEN() { return { id: 'orden', i: 'list', t: T(R.orden === 'km' ? 'mhPorKm' : 'mhPorPrecio'), s: T(R.orden === 'km' ? 'mhTambienPrecio' : 'mhTambienKm'), f: function () { R.orden = R.orden === 'km' ? 'precio' : 'km'; recordar(); if (R.orden === 'km' && !YO) dondeEstoy(function () { repintar('gas', 'precios'); }); pintar(false); } }; }
  function fechaPrecios() { return limpio(tx('gasPrecioFecha', { f: fechaPreciosGas() })); }
  function sinPrecios(c) {
    if (gasPide) { c.appendChild(espera()); return; } var f = fechaPreciosGas();
    c.appendChild(estado({ cls: 'mal', i: 'cloud-off', t: T('mhNoAct'), x: limpio(f ? tx('gasPreciosViejos', { f: f }) : tx('gasPreciosNo')) }));
  }
  PINTA.gas = function (c) {
    pedirPrecios(); conMunicipios(); var frescos = preciosGasFrescos(), min = function (k) { var l = gasolineras().map(function (p) { return precioDe(p, k); }).filter(function (x) { return x !== null; }); return l.length ? Math.min.apply(0, l) : null; };
    c.appendChild(intro({ t: T('mhGasT'), x: T('mhGasX'), foto: 'teide', j: 'saluda' }));
    c.appendChild(h('div', { cls: 'mo-tj mo-dos-b' }, ['g95', 'diesel'].map(function (k) { var x = min(k), si = R.comb === k; return bt({ 'data-k': k, 'data-op': k, 'aria-pressed': String(si), toque: function () { R.comb = k; recordar(); pintar(false); } }, [h('span', { cls: 'r' }, ic('fuel')), h('strong', { txt: combTxt(k) }), h('small', { txt: x !== null ? T('mhDesde', { p: euro(x) }) : '—' })]); })));
    if (!frescos) sinPrecios(c); else c.appendChild(ayuda(fechaPrecios()));
    c.appendChild(ops([OP_DONDE(), OP_RADIO(), OP_ORDEN()]));
    var n = R.muni || YO ? comparadas().length : 0;
    c.appendChild(!frescos && !gasPide ? pie({ t: T('mhReintentar'), i: 'rotate-ccw', f: function () { _gasVivo.intento = 0; VISTO.gas = 0; pintar(false); } })
      : pie({ t: T('mhCompararEst') + (n ? ' (' + n + ')' : ''), i: 'arrow-right', no: !frescos, f: function () { if (R.muni || YO) ver('precios'); else dondeEstoy(function () { ver('precios'); }); } }));
  };
  PINTA.precios = function (c, p) {
    pedirPrecios(); conMunicipios(); var l = preciosGasFrescos() ? comparadas() : [], donde = R.muni || YO, min = l.length ? Math.min.apply(0, l.map(function (o) { return o.x; })) : 0, v = p.todas ? l : l.slice(0, 8);
    c.appendChild(intro({ t: T('mhPreciosT'), x: guion([combTxt(R.comb), R.muni || (YO ? T('mhACerca', { d: enKm(R.radio) }) : '')]), foto: 'teide', j: 'saluda' }));
    c.appendChild(chips(['g95', 'diesel'].map(function (k) { return { id: k, t: combTxt(k), si: R.comb === k, f: function () { R.comb = k; recordar(); pintar(false); } }; }), 'dos'));
    if (!preciosGasFrescos()) sinPrecios(c);
    else if (!donde) c.appendChild(h('div', { cls: 'mo-enls' }, [bt({ cls: 'mo-enl', 'data-op': 'yo', toque: function () { dondeEstoy(function () { repintar('precios'); }); } }, [ic('locate-fixed'), h('span', { txt: T('mhCercaMi') }), ic('chevron-right', 'mo-fl')]), bt({ cls: 'mo-enl', 'data-op': 'muni', toque: elegirDonde }, [ic('map-pin'), h('span', { txt: T('mhOMunicipio') }), ic('chevron-right', 'mo-fl')])]));
    else if (!l.length) c.appendChild(h('p', { cls: 'mo-vac', txt: R.muni ? T('mhGasNoMuni', { p: R.muni }) : tx('gasCercaNinguna', { d: enKm(R.radio) }) }));
    else {
      c.appendChild(lista(v.map(function (o) { return fila({ k: o.p.id, id: o.p.id, i: 'fuel', cls: o.x === min ? 'puesta' : '', t: marca(o.p), s: guion([o.km !== null ? enKm(o.km) : '', sitioDe(o.p)]), e: h('span', { cls: 'chs' }, [o.x === min ? h('span', { cls: 'mo-eti bien', txt: T('mhMasBarata') }) : null, etiAbre(o.p)]), d: h('b', { cls: 'gr pr', txt: euroL(o.x) }), f: function () { ver('gasolinera', { id: o.p.id }); } }); })));
      if (l.length > v.length) c.appendChild(h('div', { cls: 'mo-chs' }, bt({ cls: 'mo-chp', 'data-op': 'mas', toque: function () { p.todas = true; pintar(false); } }, h('span', { txt: T('mhVerMas', { n: l.length - v.length }) }))));
      c.appendChild(ayuda(guion([fechaPrecios(), YO ? T('mhRecta') : ''])));
    }
    c.appendChild(ops([OP_DONDE(), OP_RADIO(), OP_ORDEN(), { id: 'fecha', i: 'clock', t: T('mhFechaPrecios'), s: fechaPreciosGas() || T('mhPendiente'), f: fuentePrecios }].filter(Boolean)));
    c.appendChild(pie({ t: T('mhMostrarMapa'), i: 'map', no: !l.length, f: function () {
      alMapa({ t: combTxt(R.comb) + ' · ' + (R.muni || T('mhACerca', { d: enKm(R.radio) })), s: fechaPrecios(), ps: l.slice().sort(function (a, b) { return a.x - b.x; }).slice(0, 60).map(function (o) { return { lat: o.p.lat, lng: o.p.lng, i: 'fuel', t: euro(o.x), a: marca(o.p) + ', ' + sitioDe(o.p) + ', ' + euro(o.x), si: o.x === min, f: function () { ver('gasolinera', { id: o.p.id }); } }; }) });
    } }));
  };
  function fuentePrecios() { hoja(T('mhFechaPrecios'), [h('p', { txt: fechaPreciosGas() ? fechaPrecios() : tx('gasPreciosNo') }), h('p', { txt: T('mhFuentePrecios') }), h('div', { cls: 'mo-enls' }, enlace({ u: 'https://geoportalgasolineras.es/', t: T('mhGeoportal'), i: 'fuel' }))]); }
  PINTA.gasolinera = function (c, q) {
    var p = U.lugar(q.id); if (!p) { ver('gas'); return; } pedirPrecios(); var mu = conMunicipios(), ab = abreAhora(p), bar = (PRECIOS_GAS.porId || {})[p.id] || [];
    c.appendChild(intro({ t: marca(p), x: p.address || sitioDe(p), liso: true, j: 'saluda' }));
    var enMapa = function () { U.abrirLugar(p.id); };
    c.appendChild(islaCon({ ps: [{ lat: p.lat, lng: p.lng, i: 'fuel', cls: 'si' }], rot: (mu && mu[p.id]) || sitioDe(p), a: T('modoVerEnMapa'), f: enMapa }));
    var ks = ['g95', 'diesel'].map(function (k) { var x = precioDe(p, k), b = bar.find(function (y) { return y.comb === k; }); return x === null ? null : h('div', { cls: R.comb === k ? 'si' : '' }, [h('small', { txt: combTxt(k) }), h('b', { txt: euroL(x) }), b ? h('span', { cls: 'mo-eti bien', txt: b.cuantas === 1 ? tx('gasBarataUna', { m: b.mu }) : tx('gasBarataVarias', { n: b.cuantas, m: b.mu }) }) : null]); }).filter(Boolean);
    if (ks.length) c.appendChild(h('section', { cls: 'mo-tj mo-pre' }, [h('div', { cls: 'dos' }, ks), h('p', { cls: 'f', txt: fechaPrecios() })])); else c.appendChild(nota(T(preciosGasFrescos() ? 'mhSinPrecio' : 'mhNoAct'), 'cloud-off', 'mal'));
    var ah = ahorro(p); if (ah) c.appendChild(nota(ah, 'piggy-bank'));
    c.appendChild(ops([
      { id: 'horario', i: 'clock', t: ab ? ab.t : T('mhHorario'), s: T('mhHorarioX'), f: function () { hoja(T('mhHorario'), [h('p', { txt: (p.hours && (p.hours[U.idioma()] || localized(p.hours))) || T('mhPendiente') }), h('p', { txt: T('mhFestivos') })]); } },
      YO ? { id: 'lejos', i: 'locate-fixed', t: enKm(kmA(YO, p)), s: T('mhRectaCorta'), f: function () { llegar(p); } } : null,
      { id: 'fuente', i: 'external-link', t: T('mhFuentePre'), s: T('mhGeoportal'), u: 'https://geoportalgasolineras.es/' }]));
    c.appendChild(ayuda(T('mhDesvio')));
    c.appendChild(pie({ t: T('mhComoLlegar'), i: 'route', otro: { i: 'map', t: T('modoVerEnMapa'), f: enMapa }, f: function () { llegar(p); } }));
  };
  function llegar(p) { var yo = YO; cerrar(true); M.dia.trayecto(yo ? { id: 'gps', name: limpio(t().gpsTitle), lat: yo.lat, lng: yo.lng, emoji: '📍' } : null, G.punto(p), !!yo); }
  /* lo que se ahorra aqui frente a la mas cercana: una cuenta, no una estimacion (cuarenta litros por lo que cambia el litro) */
  function ahorro(p) {
    var x = precioDe(p, R.comb); if (!YO || x === null) return '';
    var c = gasolineras().filter(function (o) { return precioDe(o, R.comb) !== null; }).sort(function (a, b) { return kmA(YO, a) - kmA(YO, b); })[0]; if (!c || c.id === p.id) return '';
    var d = (precioDe(c, R.comb) - x) * LITROS; if (d < .5) return '';
    var o = { style: 'currency', currency: 'EUR' }; if (U.idioma() === 'ro') o.currencyDisplay = 'narrowSymbol';
    return T('mhAhorro', { l: LITROS, e: new Intl.NumberFormat(loc(), o).format(d), n: marca(c) + ', ' + enKm(kmA(YO, c)) });
  }

  /* ══ 12 · MI COCHE ══════════════════════════════════════════════════════════════════════════════════════════════════
     Lo guarda, lo mide y lo valida modulos/micoche.js (TG_COCHE), igual que en su hoja de siempre: un solo coche, solo en el
     movil. Aqui, ademas, se puede poner a mano en el mapa o buscando una calle, y borrarlo con vuelta atras. */
  var BUSCA = false, BORRADOR = '', ENVIO = null;
  function conCoche() {
    if (window.TG_COCHE) return window.TG_COCHE;
    if (!pideCoche) pideCoche = window.TG_COCHE_CARGAR().then(function () { repintar('coche', 'volver', 'singps', 'borrar', 'compartir', 'calle'); }, function () { pideCoche = null; if (viendo.apply(null, Object.keys(DECOCHE))) { arriba().d.mal = true; pintar(false); } });
    return null;
  }
  /* sin el modulo (la primera vez, y sin red) no hay coche que enseñar: se dice, y se puede volver a probar */
  function faltaCoche(c, p) {
    if (conCoche()) return false;
    c.appendChild(intro({ t: T('modoCoche'), liso: true }));
    if (p.mal) { c.appendChild(estado({ cls: 'mal', i: 'cloud-off', t: T('mhNoAct'), x: X('cocheErrorCarga') })); c.appendChild(pie({ t: T('mhReintentar'), i: 'rotate-ccw', f: function () { p.mal = false; pintar(false); } })); }
    else c.appendChild(espera());
    return true;
  }
  function elCoche() { return window.TG_COCHE.estado.coche; }
  function decir(k) { return punto1(window.TG_COCHE.t(k)); }
  /* a cuanto queda, con la misma regla que la hoja de siempre: solo si la posicion es de despues de guardarlo, y si es mas de lo
     que pueden equivocarse las dos */
  function aCuanto(c) {
    var q = window.TG_COCHE, p = q.estado.pos; if (!p || p.t.getTime() - Date.parse(c.t) < 2000) return '';
    var d = q.distancia(p, c); return d > Math.max(15, (p.acc || 0) + c.acc) ? q.t('cocheDistancia', { d: junto(q.metros(d)) }) : '';
  }
  function mirarPos() { var q = window.TG_COCHE; if (!mirarPos.ya || Date.now() - mirarPos.ya > 60000) { mirarPos.ya = Date.now(); q.sinPreguntar(function () { repintar('coche', 'volver'); }); } }

  /* «Aparqué aquí»: una medida nueva. Si no se puede saber donde esta, se ofrece ponerlo a mano */
  function aparcar() {
    var q = window.TG_COCHE; if (BUSCA) return; BUSCA = true; pintar(false); U.aviso(q.t('cocheBuscando'));
    q.pedirPos(true, function (p) { BUSCA = false; q.estado.pos = p; guardarCoche(p); }, function () { BUSCA = false; if (viendo('coche', 'singps')) { PILA.length = 1; PILA[0].v = 'coche'; ver('singps', { mal: true }); } else U.aviso(decir('cocheErrorPos')); });
  }
  function guardarCoche(p, callado) {
    var q = window.TG_COCHE, no = q.poner(p);
    if (no) { pintarCoche(); U.aviso(decir(no === 'fuera' ? 'cocheFuera' : 'cocheNoCabe')); return false; }
    if (BORRADOR) { q.nota(BORRADOR); BORRADOR = ''; }
    pintarCoche(true); if (!callado) U.aviso(q.cuando(elCoche())); return true;
  }
  /* de donde sea que se venga, a la pagina del coche */
  function pintarCoche(primera) { if (!abierto() || !DECOCHE[arriba().v]) return; if (primera || arriba().v !== 'coche') { PILA = [{ v: 'coche', d: {}, y: 0 }]; pintar(true); } else pintar(false); }
  /* a mano: el mismo coche en otro punto conserva la hora y la nota; uno nuevo, la hora de ahora. Sin margen de error: 0 */
  function aMano(q) {
    var c = elCoche(), p = window.TG_COCHE.estado.pos, de = q || c || (p && window.TG_COCHE.dentro(p.lat, p.lng) ? p : null);
    elegirPunto({ t: T(c ? 'mhMoverCoche' : 'mhPonerCoche'), s: T('mhToqueArrastre'), b: T('mhGuardarPunto'), lugares: true, lat: de && de.lat, lng: de && de.lng, bien: function (x) { guardarCoche({ lat: x.lat, lng: x.lng, acc: 0, t: c ? new Date(c.t) : new Date() }); } });
  }
  function corregir(conNota) {
    var f = function (g) { return function () { cerrarHoja(); g(); }; };
    hoja(T(conNota === true ? 'mhEditar' : 'mhCorregir'), [h('div', { cls: 'mo-enls' }, [
      conNota === true ? bt({ cls: 'mo-enl', 'data-op': 'nota', toque: f(editarNota) }, [ic('pencil'), h('span', { txt: T('mdNotaCambiar') }), ic('chevron-right', 'mo-fl')]) : null,
      bt({ cls: 'mo-enl', 'data-op': 'aqui', toque: f(aparcar) }, [ic('locate-fixed'), h('span', { txt: window.TG_COCHE.t('cocheGuardarOtra') }), ic('chevron-right', 'mo-fl')]),
      bt({ cls: 'mo-enl', 'data-op': 'mapa', toque: f(function () { aMano(); }) }, [ic('map-pin'), h('span', { txt: T('mhMoverMapa') }), ic('chevron-right', 'mo-fl')]),
      bt({ cls: 'mo-enl', 'data-op': 'calle', toque: f(function () { ver('calle', { para: 'coche' }); }) }, [ic('search'), h('span', { txt: T('mhBuscarCalle') }), ic('chevron-right', 'mo-fl')])]), h('p', { txt: punto1(T('mhConNota')) })]);
  }
  function editarNota() {
    var q = window.TG_COCHE, c = elCoche(), i = h('input', { type: 'text', cls: 'mo-txt', maxlength: q.notaMax, 'aria-label': q.t('cocheNota'), placeholder: q.t('cocheNota'), autocomplete: 'off', enterkeyhint: 'done' });
    var guardar = function () { var v = i.value.trim(); if (c) q.nota(v); else BORRADOR = v; cerrarHoja(); pintar(false); };
    i.value = c ? c.nota || '' : BORRADOR; i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); guardar(); } });
    hoja(T('mhNota'), [h('p', { txt: T('mhNotaX') }), i], [bt({ cls: 'mo-no', txt: T('cuentaBorrarNo'), toque: cerrarHoja }), bt({ cls: 'mo-si', 'data-op': 'guarda', txt: T('mdGuardar'), toque: guardar })]);
    try { i.focus({ preventScroll: true }); } catch (e) {}
  }

  PINTA.coche = function (c, p) {
    if (faltaCoche(c, p)) return; var q = window.TG_COCHE, k = elCoche(), pos = q.estado.pos; mirarPos();
    if (!k) {
      var aqui = pos && q.dentro(pos.lat, pos.lng) && Date.now() - pos.t.getTime() < 10 * 60000 ? pos : null;
      c.appendChild(intro({ t: T('mhDondeT'), x: q.t('cocheIntro'), liso: true, j: 'gorra' }));
      c.appendChild(islaCon({ ps: aqui ? [{ lat: aqui.lat, lng: aqui.lng, i: 'user', cls: 'yo' }] : [], rot: aqui ? T('modoUbicacion') : T('mhSinCoche'), a: T('mhPonerCoche'), f: function () { aMano(); } }));
      c.appendChild(ops([
        { id: 'mapa', i: 'locate-fixed', t: T('mhAjustar'), s: T('mhAjustarX'), f: function () { aMano(); } },
        { id: 'nota', i: 'pencil', t: BORRADOR || T('mhNota'), s: T('mhNotaX'), f: editarNota },
        { id: 'enviar', i: 'share-2', t: q.t('cochePosTit'), s: T('mhRevisarPunto'), f: function () { ver('compartir', { q: 'yo' }); } }]));
      c.appendChild(nota(q.t('cocheSoloAqui'), 'shield-check'));
      c.appendChild(pie({ t: BUSCA ? q.t('cocheBuscando') : q.t('cocheGuardar'), i: 'car', no: BUSCA, f: aparcar })); return;
    }
    var lejos = aCuanto(k);
    c.appendChild(intro({ t: T('modoCoche'), x: lejos ? punto1(lejos) : T('mhCocheX'), foto: 'el-medano', j: 'gorra' }));
    c.appendChild(h('section', { cls: 'mo-tj mo-coc' }, [h('div', { cls: 'arr' }, [h('span', { cls: 'r' }, ic('car')), bt({ cls: 'mo-ib', 'data-k': 'nota', 'data-op': 'nota', 'aria-label': T('mhNota'), toque: editarNota }, ic('pencil'))]),
      h('h2', { cls: k.nota ? '' : 'sin', txt: k.nota || T('mhSinNota') }), h('p', { txt: q.cuando(k) }), k.acc > 0 || lejos ? h('p', { cls: 'f', txt: guion([lejos, k.acc > 0 ? q.t('cochePrecision', { m: String(k.acc) }) : '']) }) : null]));
    if (k.acc > q.precisionBaja) c.appendChild(nota(q.t('cochePrecisionBaja', { m: String(k.acc) }), 'triangle-alert', 'mal'));
    if (BUSCA) c.appendChild(nota(q.t('cocheBuscando'), 'locate-fixed'));
    c.appendChild(ops([
      { id: 'volver', i: 'footprints', t: q.t('cocheVolver'), s: T('mhAbrirInd'), f: function () { ver('volver'); } },
      { id: 'corregir', i: 'pencil', t: T('mhCorregir'), s: T('mhConNota'), f: function () { corregir(); } },
      { id: 'enviar', i: 'share-2', t: T('mhCompartirT'), s: T('mhRevisarPunto'), f: function () { ver('compartir', { q: 'coche' }); } },
      { id: 'borrar', i: 'trash-2', cls: 'mal', t: T('mhBorrarT'), s: T('mhSoloCoche'), f: function () { ver('borrar'); } }]));
    c.appendChild(pie({ t: T('mhMostrarCoche'), i: 'map', f: cocheEnMapa }));
  };
  function cocheEnMapa() {
    var q = window.TG_COCHE, k = elCoche(), p = q.estado.pos; if (!k) return;
    var ps = [{ lat: k.lat, lng: k.lng, i: 'car', cls: 'coche', si: true, a: q.t('cocheSu') + (k.nota ? ': ' + k.nota : ''), t: k.nota || null }]; if (aCuanto(k)) ps.push({ lat: p.lat, lng: p.lng, i: 'user', cls: 'yo', a: T('modoUbicacion') });
    alMapa({ t: q.t('cocheSu'), s: guion([q.cuando(k), aCuanto(k)]), z: 17, lugares: true, ps: ps });
  }

  /* ── 12.3 VOLVER ── de donde se este, o de otro sitio, hasta el coche, a pie */
  PINTA.volver = function (c, p) {
    if (faltaCoche(c, p)) return; var q = window.TG_COCHE, k = elCoche(); if (!k) { pintarCoche(); return; } mirarPos();
    var lejos = p.a ? q.t('cocheDistancia', { d: junto(q.metros(q.distancia(p.a, k))) }) : aCuanto(k);
    c.appendChild(intro({ t: T('mhVolverT'), x: T('mhVolverX'), foto: 'el-medano', j: 'gorra' }));
    c.appendChild(h('section', { cls: 'mo-tj mo-hab' }, [
      h('ol', {}, [h('li', {}, [h('b', { txt: 'A', 'aria-hidden': 'true' }), h('span', {}, [h('strong', { txt: p.a ? p.a.name : T('modoUbicacion') }), p.a ? null : h('small', { txt: q.estado.pos ? q.t('cochePrecisionHora', { m: String(Math.round(q.estado.pos.acc || 0)), h: U.hora(q.estado.pos.t.getTime()) }) : T('mhAlAbrir') })])]),
        h('li', {}, [h('b', { txt: 'B', 'aria-hidden': 'true' }), h('span', {}, [h('strong', { txt: q.t('cocheSu') }), h('small', { txt: guion([k.nota, q.cuando(k)]) })])])]),
      bt({ cls: 'mo-ib', 'data-k': 'otra', 'data-op': 'otra', 'aria-label': T(p.a ? 'mhDesdeMi' : 'mhActualizarPos'), toque: function () { p.a = null; G.ubicarme(function (x) { q.estado.pos = { lat: x.lat, lng: x.lng, acc: 0, t: new Date() }; repintar('volver'); }); pintar(false); } }, ic(p.a ? 'locate-fixed' : 'refresh-cw')),
      lejos ? h('p', { cls: 'f', txt: lejos }) : null]));
    var B = { id: 'coche', name: q.t('cocheSu'), lat: k.lat, lng: k.lng, emoji: '🚗' };
    c.appendChild(ops([
      { id: 'pie', i: 'footprints', t: T('mdPie'), s: T('mhRevisarPie'), f: function () { var ir = function (A) { cerrar(true); M.dia.estado.res = 'pie'; M.dia.estado.resTocada = true; M.dia.trayecto(A, B, true); }; if (p.a) ir({ id: p.a.id, name: p.a.name, lat: p.a.lat, lng: p.a.lng, emoji: p.a.emoji || '📍' }); else G.ubicarme(ir); } },
      { id: 'origen', i: 'map-pin', t: T('mhOtroOrigen'), s: T('mhBuscarDir'), f: function () { ver('calle', { para: 'origen' }); } },
      { id: 'compartir', i: 'share-2', t: T('mhCompartirCoche'), s: T('mhRevisarPunto'), f: function () { ver('compartir', { q: 'coche' }); } }]));
    c.appendChild(pieFuera({ t: T('mhAbrirInd'), u: p.a ? G.mapasDe([k], 'pie', p.a)[0].u : q.urlAPie(k), i: 'navigation' }));
  };

  /* ── 12.4 SIN UBICACION ── */
  PINTA.singps = function (c, p) {
    if (faltaCoche(c, p)) return;
    c.appendChild(intro({ t: T('mhSinGps'), x: p.mal ? decir('cocheErrorPos') : T('mhSinGpsX'), liso: true, j: 'gorra' }));
    c.appendChild(islaCon({ ps: elCoche() ? [{ lat: elCoche().lat, lng: elCoche().lng, i: 'car', cls: 'si' }] : [], rot: T('mhPonerCoche'), a: T('mhPonerCoche'), f: function () { aMano(); } }));
    if (p.mal) c.appendChild(ayuda(T('mhSinGpsX')));
    c.appendChild(ops([
      { id: 'calle', i: 'search', t: T('mhBuscarCalle'), s: T('mhUsarDir'), f: function () { ver('calle', { para: 'coche' }); } },
      { id: 'otra', i: 'locate-fixed', t: T('mhReintentar'), s: T(BUSCA ? 'mhCargando' : 'mhAireLibre'), f: aparcar },
      { id: 'ajustes', i: 'settings', t: T('mhAjustesUbi'), s: T('mhCambiarPermiso'), f: function () { hoja(T('mhAjustesUbi'), [h('p', { txt: T(window.TGO_NATIVO ? 'mhAjustesApp' : 'mhAjustesWeb', { d: location.hostname }) }), h('p', { txt: T('mhAjustesFin') })]); } }]));
    c.appendChild(pie({ t: T('mhPonerCoche'), i: 'map-pin', f: function () { aMano(); } }));
  };

  /* una calle o un lugar: primero lo de la app, al escribir; OpenStreetMap, solo si se pide. Para el coche, el punto se confirma
     en el mapa, que una calle es larga; para salir de el, vale el que sale */
  PINTA.calle = function (c, p) {
    if (faltaCoche(c, p)) return; var DI = TG_DIRECCIONES, res = h('div', { cls: 'mo-lst', 'aria-live': 'polite' }), reloj = 0;
    p.v = p.v || ''; p.fuera = p.fuera || null; DI.dentro('');
    c.appendChild(intro({ t: T(p.para === 'origen' ? 'mhOtroOrigen' : 'mhBuscarCalle'), x: T('mhCalleX'), liso: true, j: 'gorra' }));
    c.appendChild(G.caja({ ph: T('mhCallePh'), v: p.v, f: function (v) { p.v = v; p.fuera = null; clearTimeout(reloj); reloj = setTimeout(pinta, 120); } }));
    c.appendChild(res); pinta();
    c.appendChild(h('p', { cls: 'mo-ayu fuente', 'data-sin-traducir': 'credito de OpenStreetMap' }, [h('a', { href: 'https://www.openstreetmap.org/copyright', target: '_blank', rel: 'noopener noreferrer', txt: '© OpenStreetMap' })]));
    if (p.para !== 'origen') c.appendChild(pie({ t: T('mhPonerCoche'), i: 'map-pin', f: function () { aMano(); } }));
    function usa(f) { var q = f.punto; if (p.para === 'origen') { ver('volver', { a: { id: q.id, name: q.name, lat: q.lat, lng: q.lng, emoji: q.emoji } }); return; } aMano({ lat: q.lat, lng: q.lng }); }
    function filaDir(f, i) { return fila({ k: 'd' + i, r: h('span', { cls: 'e', 'aria-hidden': 'true', txt: f.emoji || '📍' }), t: f.nombre, s: f.sub, f: function () { usa(f); } }); }
    function pinta() {
      var v = p.v.trim(), d = v ? DI.dentro(v) : [], l = d.concat(Array.isArray(p.fuera) ? p.fuera : []); res.textContent = '';
      l.map(filaDir).forEach(function (x) { res.appendChild(x); });
      if (v.length >= 3 || (v.length >= 2 && /[\u2e80-\uffff]/.test(v))) {
        if (p.fuera === 'busca') res.appendChild(espera());
        else if (typeof p.fuera === 'string') res.appendChild(nota(p.fuera, 'cloud-off', 'mal'));
        else if (Array.isArray(p.fuera)) { if (!p.fuera.length) res.appendChild(h('p', { cls: 'mo-vac', txt: T('mhNadaDir') })); }
        if (!Array.isArray(p.fuera) && p.fuera !== 'busca') res.appendChild(fila({ k: 'fuera', id: 'fuera', i: 'search', t: T('mhMasDir'), s: 'OpenStreetMap', f: function () {
          p.fuera = 'busca'; pinta(); DI.fuera(v).then(function (r) { if (p.v.trim() !== v) return; p.fuera = r; if (viendo('calle')) pinta(); }, function (e) { if (p.v.trim() !== v) return; p.fuera = e && e.message === 'red' ? T('mhSinRed') : T('mhDirNo'); if (viendo('calle')) pinta(); });
        } }));
      }
    }
  };

  /* ── 12.5 BORRAR ── solo el coche. Con vuelta atras mientras se ve el aviso: un toque de mas no deja a nadie sin coche */
  PINTA.borrar = function (c, p) {
    if (faltaCoche(c, p)) return; var q = window.TG_COCHE, k = elCoche(); if (!k) { pintarCoche(); return; }
    c.appendChild(intro({ t: T('mhBorrarT'), x: T('mhBorrarX'), foto: 'el-medano', j: 'gorra' }));
    c.appendChild(estado({ cls: 'mal', i: 'circle-alert', t: T('mhSoloCoche'), x: T('mhBorrarQue') }));
    c.appendChild(lista([
      fila({ id: 'punto', k: 'punto', i: 'car', t: k.nota || q.t('cocheSu'), s: q.cuando(k), f: cocheEnMapa }),
      fila({ id: 'editar', k: 'editar', i: 'pencil', t: T('mhEditar'), s: T('mhEditarX'), f: function () { corregir(true); } }),
      fila({ id: 'borra', k: 'borra', i: 'trash-2', cls: 'mal', t: T('mhBorrarYa'), s: T('mhBorrarYaX'), f: function () {
        var de = { lat: k.lat, lng: k.lng, acc: k.acc, t: new Date(k.t) }, n = k.nota; q.olvidar(); pintarCoche();
        U.aviso(T('mhBorrado'), T('modoDeshacer'), function () { if (elCoche()) return; BORRADOR = n || ''; guardarCoche(de); });
      } })]));
    c.appendChild(pie({ t: T('mhCancelar'), i: 'arrow-left', f: volver }));
  };

  /* ── 12.6 COMPARTIR ── se ve lo que se manda antes de mandarlo; la app no envia nada por su cuenta */
  PINTA.compartir = function (c, p) {
    if (faltaCoche(c, p)) return; var q = window.TG_COCHE, k = elCoche(); if (p.q === 'coche' && !k) p.q = 'yo';
    if (ENVIO && Date.now() - ENVIO.t.getTime() > 10 * 60000) ENVIO = null;
    var yo = p.q !== 'coche', x = yo ? ENVIO : k;
    c.appendChild(intro({ t: T('mhCompartirT'), x: T('mhCompartirX'), liso: true, j: 'gorra' }));
    c.appendChild(islaCon({ ps: x && q.dentro(x.lat, x.lng) ? [{ lat: x.lat, lng: x.lng, i: yo ? 'user' : 'car', cls: 'si' }] : [], rot: x ? yo ? T('modoUbicacion') : q.t('cocheSu') : T('mhSinPos'), a: T('modoVerEnMapa'),
      f: x ? function () { var n = yo ? T('modoUbicacion') : q.t('cocheSu'); alMapa({ t: n, s: q.coord(x), z: 17, lugares: true, ps: [{ lat: x.lat, lng: x.lng, i: yo ? 'user' : 'car', cls: yo ? 'yo' : 'coche', si: !yo, a: n }] }); } : null }));
    if (x) c.appendChild(h('section', { cls: 'mo-tj men' }, [h('small', { txt: T('mhVaAEnviar') }), h('p', { cls: 'tx', txt: mensaje(p) }), yo ? h('p', { cls: 'f', txt: q.t('cochePrecisionHora', { m: String(Math.round(x.acc)), h: U.hora(x.t.getTime()) }) }) : null,
      !yo && k.nota ? bt({ cls: 'mo-inc', role: 'checkbox', 'data-k': 'connota', 'data-op': 'connota', 'aria-checked': String(!!p.nota), toque: function () { p.nota = !p.nota; pintar(false); } }, [h('span', { cls: 't' }, [T('mhIncluirNota'), h('small', { txt: k.nota })]), h('span', { cls: 'v', 'aria-hidden': 'true' }, ic('check'))]) : null]));
    else if (p.mal) c.appendChild(nota(q.t('cocheErrorPos'), 'cloud-off', 'mal'));
    c.appendChild(ops([
      { id: 'yo', i: 'locate-fixed', t: T('mhMiPosAhora'), s: ENVIO ? mayus(q.t('cochePrecision', { m: String(Math.round(ENVIO.acc)) })) : T('mhPrecisionLuego'), si: yo, f: function () { p.q = 'yo'; pintar(false); medir(p); } },
      { id: 'coche', i: 'car', t: T('mhUsarCoche'), s: k ? k.nota || q.cuando(k) : T('mhSinCoche'), si: !yo, f: function () { if (k) { p.q = 'coche'; pintar(false); } else ver('coche'); } },
      { id: 'cancelar', i: 'x', t: T('cuentaBorrarNo'), s: T('mhSinEnviar'), f: volver }]));
    c.appendChild(ayuda(q.t('cochePosIntro').split(/(?<=[.。])\s*/).slice(1).join(' ') || q.t('cochePosIntro')));
    c.appendChild(x ? pie({ t: T('mhDestinatario'), i: 'send', f: function () { mandarPunto(mensaje(p)); } }) : pie({ t: BUSCA ? q.t('cocheBuscando') : q.t('cocheBuscarPos'), i: 'locate-fixed', no: BUSCA, f: function () { medir(p); } }));
  };
  function mensaje(p) {
    var q = window.TG_COCHE, k = elCoche(), u = function (x) { return q.urlMapa(x); };
    return p.q !== 'coche' ? q.t('cocheMensaje', { c: q.coord(ENVIO), m: String(Math.round(ENVIO.acc)), u: u(ENVIO) }) : T('mhMensajeCoche', { c: q.coord(k) }) + (p.nota && k.nota ? '\n' + k.nota : '') + '\n' + u(k);
  }
  function medir(p) {
    var q = window.TG_COCHE; if (BUSCA) return; BUSCA = true; p.mal = false; pintar(false); U.aviso(q.t('cocheBuscando'));
    q.pedirPos(true, function (x) { BUSCA = false; ENVIO = x; q.estado.pos = x; repintar('compartir'); U.aviso(q.t('cochePrecisionHora', { m: String(Math.round(x.acc)), h: U.hora(x.t.getTime()) })); }, function () { BUSCA = false; p.mal = true; repintar('compartir'); U.aviso(decir('cocheErrorPos')); });
  }
  function mandarPunto(txt) {
    var q = window.TG_COCHE, m = encodeURIComponent(txt);
    if (navigator.share) { navigator.share({ text: txt }).catch(function (e) { if (!e || e.name !== 'AbortError') aElegir(); }); return; }
    aElegir();
    /* sin el modulo del coche (de el son los textos del SMS) quedan WhatsApp y copiar: el SOS manda su posicion con esto */
    function aElegir() {
      hoja(T('mhDestinatario'), [h('div', { cls: 'mo-enls' }, [enlace({ u: 'https://wa.me/?text=' + m, t: 'WhatsApp', i: 'message-square-text' }),
        q ? h('a', { cls: 'mo-enl', href: 'sms:?&body=' + m }, [ic('phone'), h('span', { txt: q.t('cocheSms') }), ic('chevron-right', 'mo-fl')]) : null,
        bt({ cls: 'mo-enl', 'data-op': 'copiar', toque: function () { copiar(txt); } }, [ic('copy'), h('span', { txt: T('mhCopiar') }), ic('chevron-right', 'mo-fl')])]), q ? h('p', { txt: q.t('cocheSmsNota') }) : null]);
    }
  }
  /* al portapapeles; si el movil no deja, el texto a la vista, para copiarlo a mano */
  function copiar(txt) {
    var mal = function () { cerrarHoja(); hoja(T('mhVaAEnviar'), [h('textarea', { cls: 'mo-txt', readonly: true, rows: 5, txt: txt })]); };
    try { navigator.clipboard.writeText(txt).then(function () { cerrarHoja(); U.aviso(X('copiadoPapeles')); }, mal); } catch (e) { mal(); }
  }

  /* ══ ARRANQUE ══════════════════════════════════════════════════════════════════════════════════════════════════════ */
  function dentroDe(l, v, d) { abrir(l[0]); if (!abierto()) return; l.slice(1).forEach(function (x) { PILA.push({ v: x, d: {}, y: 0 }); }); ver(v, d); }
  /* un modulo que llega cuando se le pide: al llegar, su «abrir» lleva aqui si hay un modo puesto. Lo pueden esperar varios (guia.js: modos.js, por
     los pasos de la visita de la app, y modos-cielo.js, por los de la del cielo): cada uno avisa al que esperaba antes (nota 174) */
  function alLlegar(n, hacer) {
    if (window[n]) { hacer(window[n]); return; }
    var v, d = Object.getOwnPropertyDescriptor(window, n), antes = d && d.set;
    try { Object.defineProperty(window, n, { configurable: true, enumerable: true, get: function () { return v; }, set: function (x) { v = x; if (antes) antes.call(window, x); if (x) hacer(x); } }); } catch (e) {}
  }
  function enSuLugar(id, clase, pagina) { return function (q) { var base = q.abrir; q.abrir = function (o) { if (!activo()) return base.apply(this, arguments); var p = $(id); if (p) p.hidden = true; H.classList.remove(clase); pagina(o); }; }; }
  /* al girar el movil (o en una pantalla grande) estan los paneles de siempre. Una guia de emergencia no se pierde por eso: sigue en el
     suyo. Con el ritmo o la señal en marcha, a pantalla entera, no se toca nada hasta que se quiten */
  /* GIRAN: los trozos que no quieren perder lo suyo (una guia del SOS, una ruta en marcha, la cuenta a medio escribir). Cada uno
     mira si la pagina de arriba es suya, la pasa a su panel de siempre y devuelve true */
  var GIRAN = [], OCUPAN = [];   // OCUPAN: lo que se abre a pantalla entera desde una pagina («Apunte al cielo»): mientras este, no se toca lo de debajo
  function girado() {
    if (activo()) { encajar(); return; } if ((M.sos && M.sos.ocupado()) || OCUPAN.some(function (f) { return f(); })) return;
    var a = arriba(), l = PILA.slice(); apuntarY(); quitarCapa(); if (abierto()) { cerrar(true); if (a && !GIRAN.some(function (f) { return f(a, l); }) && M.sos) M.sos.girar(a, l); }
  }
  function pagAntes(o) { if (o && o.pest === 'reservas') dentroDe(['antes'], 'reservas'); else abrir('antes'); }
  function pagCoche() { abrir('coche'); }
  function iniciar() {
    P = h('div', { id: 'mo-hoy', cls: 'mo-hp', role: 'region' }, [h('header', { cls: 'mo-d mo-cab mo-cab2' }), h('div', { cls: 'mo-d mo-h' })]); D.body.appendChild(P);
    P.addEventListener('scroll', function () { G.rodar(P); }, { passive: true });
    /* los botones de «Más», del Inicio y de los paneles */
    var mias = { tiempo: 'tiempo', mar: 'mar', fiestas: 'fiestas', avisos: 'avisos', gasolina: 'gas' };
    Object.keys(mias).forEach(function (k) { var base = U.ABRE[k]; U.ABRE[k] = function () { if (activo()) abrir(mias[k]); else base(); }; });
    U.ABRE.sos = function () { if (abierto()) sos(); else window.abrirSOS(); };
    U.ABRE.fiesta = function () { var f = S.fiestaSuya() || FI().proxima(); if (!activo()) U.ABRE.fiestas(); else if (f) dentroDe(['fiestas'], 'fiesta', { id: f.id }); else abrir('fiestas'); };
    /* lo que se abre por su nombre: un enlace, un aviso, otro panel, el 🚗 del mapa */
    envolver('abrirAntes', function (base, a) { pagAntes(a[0]); }); envolver('abrirCoche', pagCoche);
    alLlegar('TG_ANTES', enSuLugar('antes-panel', 'antes-abierto', pagAntes)); alLlegar('TG_COCHE', enSuLugar('coche-panel', 'coche-abierto', pagCoche));
    envolver('abrirGasCerca', function (base, a) { var e = a[0]; if (e && e.stopPropagation) e.stopPropagation(); try { closeCategorySheet(); } catch (x) {} if (YO || R.muni) dentroDe(['gas'], 'precios'); else { abrir('gas'); dondeEstoy(function () { if (viendo('gas')) ver('precios'); }); } });
    /* y los paneles de siempre, los abra quien los abra */
    var op = { attributes: true, attributeFilter: ['class', 'style'] };
    [['mc-panel', 'tiempo'], ['mar-panel', 'mar'], ['wx-panel', 'avisos'], ['fi-panel', 'fiestas']].forEach(function (x) { var e = $(x[0]); if (e) new MutationObserver(function () { if (!activo() || !/block|flex/.test(e.style.display)) return; e.style.display = 'none'; abrir(x[1]); }).observe(e, op); });
    var gc = $('gas-cerca-panel'); if (gc) new MutationObserver(function () { if (activo() && gc.classList.contains('open')) { cerrarGasCerca(); abrir('gas'); } }).observe(gc, op);
    /* lo que llega solo: el mar, los avisos y los precios */
    MAR.mira = function () { return activo() && viendo('mar', 'costas', 'antes', 'revisar'); }; MAR.alPintar = function () { repintar('mar', 'costas', 'antes', 'revisar'); };
    envolver('banoALaVista', function (base, a) { return viendo('playas') || base.apply(this, a); });
    envolver('renderWxAlerts', function (base, a) { var r = base.apply(this, a); repintar('avisos', 'aviso', 'antes', 'revisar', 'tiempo', 'mar', 'costas', 'sos'); return r; });
    envolver('aplicarPreciosGas', function (base, a) { var r = base.apply(this, a); repintar('gas', 'precios', 'gasolinera'); return r; });
    S.cerrarHoy = function () { cerrar(true); quitarCapa(); };
    var antes = S.seccion; S.seccion = function () { return activo() && abierto() ? (SECCION[arriba().v] || (DECOCHE[arriba().v] ? 'mo-nav-mapa' : 'mo-nav-mas')) : antes ? antes() : null; };
    if (window.TG_ATRAS) window.TG_ATRAS.registrar([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (n) { return ['mo-hoy-' + n, null, function () { return abierto() && PILA.length >= n; }, volver]; }).concat([['mo-capa', null, function () { return !!CAPA; }, volverDeCapa]]), true);
    /* lo puesto en el mapa se quita al irse de el o al usar sus filtros y su busqueda */
    new MutationObserver(function () { if (CAPA && H.getAttribute('data-vista') !== 'mapa') quitarCapa(); }).observe(H, { attributes: true, attributeFilter: ['data-vista'] });
    D.addEventListener('click', function (e) { if (CAPA && e.target.closest && e.target.closest('.mo-chips, .search-bar-wrap')) quitarCapa(); }, true);
    P.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !G.hayHoja()) volver(); });
    /* volver a la app despues de un rato: lo de «ahora» ya no es de ahora */
    D.addEventListener('visibilitychange', function () { if (D.visibilityState === 'visible') repintar('tiempo', 'horas', 'sol', 'zona', 'mar', 'costas', 'avisos', 'aviso', 'alertas', 'volcan', 'antes', 'gas', 'precios', 'gasolinera', 'coche', 'sos'); });
    U.oir(function () { if (G.hayHoja()) cerrarHoja(); if (abierto()) pintar(false); });
    window.addEventListener('resize', girado);
    if (activo()) ['coche-panel', 'antes-panel'].forEach(function (id, i) { var e = $(id); if (e && !e.hidden) { e.hidden = true; H.classList.remove(['coche-abierto', 'antes-abierto'][i]); if (i) pagAntes(); else pagCoche(); } });
    H.classList.add('mo-hoyya'); U.pintarBarra();
  }
  /* para los otros trozos y para tools/probar_modos_hoy.js */
  M.hoy = { abrir: abrir, ver: ver, volver: volver, cerrar: cerrar, repintar: repintar, paginas: function () { return PILA.map(function (x) { return x.v; }); }, datos: function () { var a = arriba(); return a && a.d; }, vistas: Object.keys(PINTA), recuerdo: R, zonas: ZONAS, municipios: municipios, clima: CL,
    capa: function () { return CAPA; }, volverDeCapa: volverDeCapa, quitarCapa: quitarCapa, avisosDe: avisosDe, nivelDe: nivelDe, muniDe: muniDe, semana: semana, abreAhora: abreAhora, comparadas: comparadas, ahorro: ahorro, revisa: revisa, tramo: tramo, cielo: cielo, delMes: delMes, donde: function (q) { if (!q) { YO = null; return; } ponerYo(q).puesta = !!q.puesta; }, filas: MODOS_HOY_UI,
    /* lo que usan los trozos de despues (modos-sos.js, modos-viaje.js y modos-cuenta.js): sus paginas van en este panel y con esta pila */
    piezas: { SECCION: SECCION, GIRAN: GIRAN, OCUPAN: OCUPAN, puestaDeSol: puestaDeSol, cumbre: cumbre, pila: function () { return PILA.map(function (x) { return x.v; }); }, encajar: encajar, falta: falta, dentroDe: dentroDe, mandarIcs: mandarIcs, traer: traer, devolver: devolver, PINTA: PINTA, TITULO: TITULO, DESOS: DESOS, ENCAJAN: ENCAJAN, MAL: MAL, panel: function () { return P; }, abierto: abierto, arriba: arriba, viendo: viendo, activo: activo, poner: poner, girado: girado, pintar: pintar, alLlegar: alLlegar, enSuLugar: enSuLugar, tocaPedir: tocaPedir, unaVez: unaVez,
      conSos: conSos, conCoche: conCoche, vivo: vivo, alertasDe: alertasDe, avisosDe: avisosDe, nivelDe: nivelDe, fila: fila, lista: lista, estado: estado, h2: h2, ayuda: ayuda, espera: espera, punto1: punto1, islaCon: islaCon, alMapa: alMapa, mandarPunto: mandarPunto, copiar: copiar, junto: junto, dominio: dominio } };
  iniciar();
})();
