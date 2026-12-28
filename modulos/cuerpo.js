/* modulos/cuerpo.js — la pantalla «Su cuerpo» (24 de octubre de 2026).

   QUE ES. Jerome, el 24 de octubre: «Podemos preparar algo muy completo para dieta, deporte,
   acompañamiento del asistente, evolución del cuerpo (con un personaje grande que puede
   adaptar a su apariencia…)». Esta es la parte 2: el personaje grande, de frente y de
   espaldas, con el aspecto que elige cada persona (silueta, complexión, piel, pelo, cara,
   ropa, gafas, audífono, prótesis) y, en «Músculos», unos treinta y cinco músculos con
   volumen, también los pequeños (manguito, serrato, romboides, tibial…), que se iluminan del
   gris al rosa, al naranja y al amarillo con las series anotadas en los últimos 7 días en su grupo
   (se anota en 12 grupos). Desde el 6 de noviembre de 2026, ese maniquí lleva la cabeza de la
   persona. Cada grupo abre su hoja: qué
   músculos son, sus cuentas y «Anotar series». No cambia de forma con el peso (Jerome:
   «Su aspecto y sus músculos»).

   EL DIBUJO es propio, en SVG, hecho por el código (TG_FIGURA_GEO, TG_FIGURA_ASP y
   TG_FIGURA, aquí dentro): ninguna imagen, ninguna fuente, nada de fuera. Proporciones de un
   canon de 8 cabezas; formas de los músculos dibujadas a mano a partir de la anatomía de
   superficie, sin copiar ninguna lámina.

   LAS CIFRAS que enseña son las verificadas el 24 de octubre en sus fuentes: la OMS (2020),
   fuerza al menos 2 días por semana con todos los grupos principales en adultos y 3 días de
   5 a 17 años; el ACSM (2026), unas 10 series por grupo y semana para ganar músculo en
   adultos (los niveles del mapa: 0, 1-4, 5-9, 10 o más). Nada de porcentajes de
   recuperación ni de calorías: solo lo anotado y su fecha.

   LOS TEXTOS. CUERPO_UI son filas planas como las de UI_TX, en los once idiomas y de usted,
   y se funden en UI_TX como hace el perfil con PERFIL_UI: se piden con el tx() de la app.

   LO QUE VIENE DE LA PERSONA va por textContent. innerHTML, solo para el cuerpo de la
   pantalla y los dibujos de TG_FIGURA, que escribe este código.

   EL ASISTENTE (parte 6) responde sin conexión con respuestas escritas de antemano, con sus
   fuentes, en datos/asistente-<idioma>.json; el motor (TG_BUSCADOR, aquí dentro) busca la que
   corresponde a lo escrito y no genera texto. Lo escrito no se guarda ni se envía.

   LO QUE SE GUARDA. Solo en el dispositivo: tenerife.cuerpo, validado campo a campo al
   leerlo. No sube a ninguna parte (las series de entrenamiento son datos de salud: subirlas
   pediría el permiso expreso de la persona y una evaluación de impacto antes). Del perfil
   solo se lee el año de nacimiento, para elegir la recomendación de la OMS. */
(function () {
  'use strict';
  /* Los textos de la pantalla, en los once idiomas (713 filas). */
  var CUERPO_UI = {
    "cuerpoTitulo": {"es": "Su cuerpo", "en": "Your body", "fr": "Votre corps", "de": "Ihr Körper", "it": "Corpo", "nl": "Uw lichaam", "zh": "我的身体", "zht": "我的身體", "bg": "Вашето тяло", "pl": "Ciało", "ro": "Corp"},
    "cuerpoLema": {"es": "Sus músculos, su semana y su personaje", "en": "Your muscles, your week and your character", "fr": "Vos muscles, votre semaine et votre personnage", "de": "Ihre Muskeln, Ihre Woche und Ihre Figur", "it": "Muscoli, settimana e personaggio", "nl": "Uw spieren, uw week en uw personage", "zh": "肌肉、一周训练和形象", "zht": "肌肉、一週訓練和形象", "bg": "Вашите мускули, вашата седмица и вашият герой", "pl": "Mięśnie, tydzień i postać", "ro": "Mușchii, săptămâna și personajul dumneavoastră"},
    "cuerpoModos": {"es": "Qué ver", "en": "What to show", "fr": "Affichage", "de": "Ansicht", "it": "Vista", "nl": "Weergave", "zh": "显示内容", "zht": "顯示內容", "bg": "Изглед", "pl": "Widok", "ro": "Afișare"},
    "cuerpoModoMusculos": {"es": "Músculos", "en": "Muscles", "fr": "Muscles", "de": "Muskeln", "it": "Muscoli", "nl": "Spieren", "zh": "肌肉", "zht": "肌肉", "bg": "Мускули", "pl": "Mięśnie", "ro": "Mușchi"},
    "cuerpoModoAspecto": {"es": "Aspecto", "en": "Look", "fr": "Apparence", "de": "Aussehen", "it": "Aspetto", "nl": "Uiterlijk", "zh": "外观", "zht": "外觀", "bg": "Външен вид", "pl": "Wygląd", "ro": "Aspect"},
    "cuerpoGirar": {"es": "Girar", "en": "Turn", "fr": "Tourner", "de": "Drehen", "it": "Gira", "nl": "Draaien", "zh": "转身", "zht": "轉身", "bg": "Завърти", "pl": "Obróć", "ro": "Întoarceți"},
    "cuerpoVerEspalda": {"es": "Ver de espaldas", "en": "Show from behind", "fr": "Voir de dos", "de": "Von hinten zeigen", "it": "Vedi da dietro", "nl": "Van achteren bekijken", "zh": "查看背面", "zht": "查看背面", "bg": "Покажи отзад", "pl": "Pokaż od tyłu", "ro": "Vedeți din spate"},
    "cuerpoVerFrente": {"es": "Ver de frente", "en": "Show from the front", "fr": "Voir de face", "de": "Von vorne zeigen", "it": "Vedi di fronte", "nl": "Van voren bekijken", "zh": "查看正面", "zht": "查看正面", "bg": "Покажи отпред", "pl": "Pokaż od przodu", "ro": "Vedeți din față"},
    "cuerpoVistaFrente": {"es": "de frente", "en": "from the front", "fr": "de face", "de": "von vorne", "it": "di fronte", "nl": "van voren", "zh": "正面", "zht": "正面", "bg": "отпред", "pl": "od przodu", "ro": "din față"},
    "cuerpoVistaEspalda": {"es": "de espaldas", "en": "from behind", "fr": "de dos", "de": "von hinten", "it": "da dietro", "nl": "van achteren", "zh": "背面", "zht": "背面", "bg": "отзад", "pl": "od tyłu", "ro": "din spate"},
    "cuerpoFiguraAlt": {"es": "Su personaje, {vista}", "en": "Your character, {vista}", "fr": "Votre personnage, {vista}", "de": "Ihre Figur, {vista}", "it": "Il personaggio, {vista}", "nl": "Uw personage, {vista}", "zh": "您的形象，{vista}", "zht": "您的形象，{vista}", "bg": "Вашият герой, {vista}", "pl": "Postać, {vista}", "ro": "Personajul dumneavoastră, {vista}"},
    "cuerpoFiguraAltMusculos": {"es": "Sus músculos, {vista}. {trabajados}", "en": "Your muscles, {vista}. {trabajados}", "fr": "Vos muscles, {vista}. {trabajados}", "de": "Ihre Muskeln, {vista}. {trabajados}", "it": "I muscoli, {vista}. {trabajados}", "nl": "Uw spieren, {vista}. {trabajados}", "zh": "您的肌肉，{vista}。{trabajados}", "zht": "您的肌肉，{vista}。{trabajados}", "bg": "Вашите мускули, {vista}. {trabajados}", "pl": "Mięśnie, {vista}. {trabajados}", "ro": "Mușchii dumneavoastră, {vista}. {trabajados}"},
    "cuerpoTrabajados": {"es": "Trabajados en los últimos 7 días: {lista}.", "en": "Worked in the last 7 days: {lista}.", "fr": "Travaillés ces 7 derniers jours : {lista}.", "de": "In den letzten 7 Tagen trainiert: {lista}.", "it": "Allenati negli ultimi 7 giorni: {lista}.", "nl": "Getraind in de afgelopen 7 dagen: {lista}.", "zh": "过去 7 天练过：{lista}。", "zht": "過去 7 天練過：{lista}。", "bg": "Тренирани през последните 7 дни: {lista}.", "pl": "Ćwiczone w ostatnich 7 dniach: {lista}.", "ro": "Grupe lucrate în ultimele 7 zile: {lista}."},
    "cuerpoNingunTrabajado": {"es": "Ningún grupo trabajado en los últimos 7 días.", "en": "No muscle group worked in the last 7 days.", "fr": "Aucun groupe travaillé ces 7 derniers jours.", "de": "In den letzten 7 Tagen keine Muskelgruppe trainiert.", "it": "Nessun gruppo allenato negli ultimi 7 giorni.", "nl": "Geen spiergroep getraind in de afgelopen 7 dagen.", "zh": "过去 7 天没有练过任何肌群。", "zht": "過去 7 天沒有練過任何肌群。", "bg": "През последните 7 дни не е тренирана нито една мускулна група.", "pl": "W ostatnich 7 dniach nie ćwiczono żadnej grupy mięśni.", "ro": "Nicio grupă lucrată în ultimele 7 zile."},
    "cuerpoLeyenda": {"es": "Series en los últimos 7 días", "en": "Sets in the last 7 days", "fr": "Séries des 7 derniers jours", "de": "Sätze in den letzten 7 Tagen", "it": "Serie negli ultimi 7 giorni", "nl": "Sets in de afgelopen 7 dagen", "zh": "过去 7 天的组数", "zht": "過去 7 天的組數", "bg": "Серии през последните 7 дни", "pl": "Serie w ostatnich 7 dniach", "ro": "Serii în ultimele 7 zile"},
    "cuerpoNivel0": {"es": "Ninguna", "en": "None", "fr": "Aucune", "de": "Keine", "it": "Nessuna", "nl": "Geen", "zh": "无", "zht": "無", "bg": "Нито една", "pl": "Brak", "ro": "Niciuna"},
    "cuerpoNivel1": {"es": "De 1 a 4", "en": "1 to 4", "fr": "De 1 à 4", "de": "1 bis 4", "it": "Da 1 a 4", "nl": "1 tot 4", "zh": "1–4 组", "zht": "1–4 組", "bg": "От 1 до 4", "pl": "Od 1 do 4", "ro": "De la 1 la 4"},
    "cuerpoNivel2": {"es": "De 5 a 9", "en": "5 to 9", "fr": "De 5 à 9", "de": "5 bis 9", "it": "Da 5 a 9", "nl": "5 tot 9", "zh": "5–9 组", "zht": "5–9 組", "bg": "От 5 до 9", "pl": "Od 5 do 9", "ro": "De la 5 la 9"},
    "cuerpoNivel3": {"es": "10 o más", "en": "10 or more", "fr": "10 ou plus", "de": "10 oder mehr", "it": "10 o più", "nl": "10 of meer", "zh": "10 组以上", "zht": "10 組以上", "bg": "10 или повече", "pl": "10 lub więcej", "ro": "10 sau mai multe"},
    "cuerpoResumenTitulo": {"es": "Sus últimos 7 días", "en": "Your last 7 days", "fr": "Vos 7 derniers jours", "de": "Ihre letzten 7 Tage", "it": "Gli ultimi 7 giorni", "nl": "Uw afgelopen 7 dagen", "zh": "过去 7 天", "zht": "過去 7 天", "bg": "Вашите последни 7 дни", "pl": "Ostatnie 7 dni", "ro": "Ultimele 7 zile"},
    "cuerpoStatSeries": {"es": "Series", "en": "Sets", "fr": "Séries", "de": "Sätze", "it": "Serie", "nl": "Sets", "zh": "组数", "zht": "組數", "bg": "Серии", "pl": "Serie", "ro": "Serii"},
    "cuerpoStatGrupos": {"es": "Grupos trabajados", "en": "Groups worked", "fr": "Groupes travaillés", "de": "Trainierte Gruppen", "it": "Gruppi allenati", "nl": "Getrainde groepen", "zh": "练过的肌群", "zht": "練過的肌群", "bg": "Тренирани групи", "pl": "Ćwiczone grupy", "ro": "Grupe lucrate"},
    "cuerpoStatDias": {"es": "Días con fuerza", "en": "Strength days", "fr": "Jours de renforcement", "de": "Krafttage", "it": "Giorni di forza", "nl": "Krachtdagen", "zh": "力量训练天数", "zht": "肌力訓練天數", "bg": "Дни със силови упражнения", "pl": "Dni treningu siłowego", "ro": "Zile de forță"},
    "cuerpoRecoAdulto": {"es": "La OMS (2020) y el ACSM (2026) recomiendan a los adultos ejercicios de fuerza al menos 2 días por semana, con todos los grupos musculares principales.", "en": "The WHO (2020) and the ACSM (2026) recommend that adults do strength exercises on at least 2 days a week, working all the major muscle groups.", "fr": "L’OMS (2020) et l’ACSM (2026) recommandent aux adultes des exercices de renforcement musculaire qui sollicitent tous les grands groupes musculaires, au moins 2 jours par semaine.", "de": "Die WHO (2020) und das ACSM (2026) empfehlen Erwachsenen an mindestens 2 Tagen pro Woche Krafttraining, bei dem alle großen Muskelgruppen beansprucht werden.", "it": "L’OMS (2020) e l’ACSM (2026) raccomandano agli adulti esercizi di forza che coinvolgano tutti i principali gruppi muscolari, almeno 2 giorni a settimana.", "nl": "De WHO (2020) en het ACSM (2026) raden volwassenen aan om minstens 2 dagen per week krachtoefeningen te doen waarbij alle grote spiergroepen aan bod komen.", "zh": "世卫组织（2020）和美国运动医学会（ACSM，2026）建议成年人每周至少 2 天进行力量训练，并锻炼所有主要肌群。", "zht": "世界衛生組織（2020）和美國運動醫學會（ACSM，2026）建議成年人每週至少 2 天進行肌力訓練，並鍛鍊所有主要肌群。", "bg": "СЗО (2020) и ACSM (2026) препоръчват на възрастните силови упражнения поне 2 дни седмично, с участието на всички основни мускулни групи.", "pl": "WHO (2020) i ACSM (2026) zalecają dorosłym ćwiczenia siłowe co najmniej 2 dni w tygodniu, angażujące wszystkie główne grupy mięśni.", "ro": "OMS (2020) și ACSM (2026) recomandă adulților exerciții de forță cel puțin 2 zile pe săptămână, pentru toate grupele musculare principale."},
    "cuerpoRecoJoven": {"es": "La OMS (2020) recomienda de 5 a 17 años actividades que fortalezcan los músculos y los huesos al menos 3 días por semana.", "en": "For ages 5 to 17, the WHO (2020) recommends activities that strengthen muscles and bones on at least 3 days a week.", "fr": "De 5 à 17 ans, l’OMS (2020) recommande des activités qui renforcent les muscles et les os au moins 3 jours par semaine.", "de": "Für 5- bis 17-Jährige empfiehlt die WHO (2020) an mindestens 3 Tagen pro Woche Aktivitäten, die Muskeln und Knochen stärken.", "it": "Dai 5 ai 17 anni l’OMS (2020) raccomanda attività che rafforzino muscoli e ossa almeno 3 giorni a settimana.", "nl": "Voor 5- tot 17-jarigen raadt de WHO (2020) minstens 3 dagen per week activiteiten aan die spieren en botten versterken.", "zh": "世卫组织（2020）建议 5–17 岁的儿童青少年每周至少 3 天进行增强肌肉和骨骼的活动。", "zht": "世界衛生組織（2020）建議 5–17 歲的兒童及青少年每週至少 3 天進行強化肌肉和骨骼的活動。", "bg": "За възрастта от 5 до 17 години СЗО (2020) препоръчва дейности, които укрепват мускулите и костите, поне 3 дни седмично.", "pl": "Dzieciom i młodzieży w wieku 5–17 lat WHO (2020) zaleca aktywności wzmacniające mięśnie i kości co najmniej 3 dni w tygodniu.", "ro": "Între 5 și 17 ani, OMS (2020) recomandă activități care întăresc mușchii și oasele cel puțin 3 zile pe săptămână."},
    "cuerpoRefSeries": {"es": "Para ganar músculo, el ACSM (2026) indica a los adultos sanos al menos 10 series por grupo muscular y semana; pasadas unas 18–20, lo que se gana es cada vez menos.", "en": "To build muscle, the ACSM (2026) advises healthy adults to do at least 10 sets per muscle group per week; beyond about 18–20, the extra gains get smaller.", "fr": "Pour prendre du muscle, l’ACSM (2026) indique aux adultes en bonne santé au moins 10 séries par groupe musculaire et par semaine ; au-delà d’environ 18 à 20, le gain supplémentaire diminue.", "de": "Für Muskelaufbau nennt das ACSM (2026) gesunden Erwachsenen mindestens 10 Sätze pro Muskelgruppe und Woche; über etwa 18–20 hinaus wird der zusätzliche Gewinn immer kleiner.", "it": "Per aumentare la massa muscolare, l’ACSM (2026) indica agli adulti sani almeno 10 serie per gruppo muscolare a settimana; oltre circa 18–20 il guadagno aggiuntivo si riduce.", "nl": "Voor spieropbouw noemt het ACSM (2026) voor gezonde volwassenen minstens 10 sets per spiergroep per week; boven ongeveer 18–20 wordt de extra winst steeds kleiner.", "zh": "对于增肌，ACSM（2026）建议健康成年人每个肌群每周至少 10 组；超过约 18–20 组后，额外收益会越来越小。", "zht": "若要增肌，ACSM（2026）建議健康成年人每個肌群每週至少 10 組；超過約 18–20 組後，額外效益會越來越小。", "bg": "За покачване на мускулна маса ACSM (2026) посочва за здравите възрастни поне 10 серии на мускулна група седмично; над около 18–20 допълнителната полза намалява.", "pl": "W budowaniu masy mięśniowej ACSM (2026) wskazuje zdrowym dorosłym co najmniej 10 serii na grupę mięśni tygodniowo; powyżej około 18–20 dodatkowy zysk jest coraz mniejszy.", "ro": "Pentru a câștiga masă musculară, ACSM (2026) le indică adulților sănătoși cel puțin 10 serii pe grupă musculară pe săptămână; după vreo 18–20, câștigul este tot mai mic."},
    "cuerpoFuentes": {"es": "Fuentes: OMS, directrices sobre actividad física y hábitos sedentarios (2020); ACSM, declaración de posición sobre el entrenamiento de fuerza (2026).", "en": "Sources: WHO guidelines on physical activity and sedentary behaviour (2020); ACSM position stand on resistance training (2026).", "fr": "Sources : OMS, lignes directrices sur l’activité physique et la sédentarité (2020) ; ACSM, prise de position sur l’entraînement en résistance (2026).", "de": "Quellen: WHO-Leitlinien zu körperlicher Aktivität und sitzendem Verhalten (2020); ACSM-Positionspapier zum Krafttraining (2026).", "it": "Fonti: OMS, linee guida su attività fisica e comportamenti sedentari (2020); ACSM, position stand sull’allenamento di forza (2026).", "nl": "Bronnen: WHO-richtlijnen voor lichaamsbeweging en sedentair gedrag (2020); ACSM-standpunt over krachttraining (2026).", "zh": "来源：世卫组织《关于身体活动和久坐行为的指南》（2020）；ACSM 抗阻训练立场声明（2026）。", "zht": "來源：世界衛生組織《身體活動和久坐行為指南》（2020）；ACSM 阻力訓練立場聲明（2026）。", "bg": "Източници: СЗО, насоки за физическа активност и заседнало поведение (2020); ACSM, позиция относно силовата тренировка (2026).", "pl": "Źródła: WHO, wytyczne dotyczące aktywności fizycznej i siedzącego trybu życia (2020); ACSM, stanowisko w sprawie treningu oporowego (2026).", "ro": "Surse: OMS, ghidurile privind activitatea fizică și comportamentul sedentar (2020); ACSM, declarația de poziție privind antrenamentul de forță (2026)."},
    "cuerpoGruposTitulo": {"es": "Los 12 grupos musculares", "en": "The 12 muscle groups", "fr": "Les 12 groupes musculaires", "de": "Die 12 Muskelgruppen", "it": "I 12 gruppi muscolari", "nl": "De 12 spiergroepen", "zh": "12 个肌群", "zht": "12 個肌群", "bg": "12-те мускулни групи", "pl": "12 grup mięśni", "ro": "Cele 12 grupe musculare"},
    "cuerpoGruposAyuda": {"es": "Toque un músculo del dibujo o de la lista para anotar series.", "en": "Tap a muscle on the figure or in the list to log sets.", "fr": "Touchez un muscle sur le dessin ou dans la liste pour noter des séries.", "de": "Tippen Sie auf einen Muskel in der Figur oder in der Liste, um Sätze einzutragen.", "it": "Toccare un muscolo nel disegno o nell’elenco per annotare le serie.", "nl": "Tik op een spier in de tekening of in de lijst om sets te noteren.", "zh": "点按图中或列表中的肌肉即可记录组数。", "zht": "點按圖中或清單中的肌肉即可記錄組數。", "bg": "Докоснете мускул на фигурата или в списъка, за да запишете серии.", "pl": "Aby zapisać serie, wystarczy dotknąć mięśnia na rysunku lub na liście.", "ro": "Atingeți un mușchi din desen sau din listă ca să notați serii."},
    "cuerpoHoy": {"es": "hoy", "en": "today", "fr": "aujourd’hui", "de": "heute", "it": "oggi", "nl": "vandaag", "zh": "今天", "zht": "今天", "bg": "днес", "pl": "dziś", "ro": "azi"},
    "cuerpoAyer": {"es": "ayer", "en": "yesterday", "fr": "hier", "de": "gestern", "it": "ieri", "nl": "gisteren", "zh": "昨天", "zht": "昨天", "bg": "вчера", "pl": "wczoraj", "ro": "ieri"},
    "cuerpoHaceDias": {"es": "hace {n} día|hace {n} días", "en": "{n} day ago|{n} days ago", "fr": "il y a {n} jour|il y a {n} jours", "de": "vor {n} Tag|vor {n} Tagen", "it": "{n} giorno fa|{n} giorni fa", "nl": "{n} dag geleden|{n} dagen geleden", "zh": "{n} 天前", "zht": "{n} 天前", "bg": "преди {n} ден|преди {n} дни", "pl": "{n} dzień temu|{n} dni temu|{n} dni temu", "ro": "acum {n} zi|acum {n} zile|acum {n} de zile"},
    "cuerpoSinAnotar": {"es": "sin anotar", "en": "nothing logged", "fr": "rien de noté", "de": "nichts eingetragen", "it": "nessuna annotazione", "nl": "niets genoteerd", "zh": "尚无记录", "zht": "尚無紀錄", "bg": "няма записи", "pl": "brak wpisów", "ro": "nimic notat"},
    "cuerpoNSeries": {"es": "{n} serie|{n} series", "en": "{n} set|{n} sets", "fr": "{n} série|{n} séries", "de": "{n} Satz|{n} Sätze", "it": "{n} serie|{n} serie", "nl": "{n} set|{n} sets", "zh": "{n} 组", "zht": "{n} 組", "bg": "{n} серия|{n} серии", "pl": "{n} seria|{n} serie|{n} serii", "ro": "{n} serie|{n} serii|{n} de serii"},
    "cuerpoG_pecho": {"es": "Pecho", "en": "Chest", "fr": "Pectoraux", "de": "Brust", "it": "Petto", "nl": "Borst", "zh": "胸部", "zht": "胸部", "bg": "Гърди", "pl": "Klatka piersiowa", "ro": "Piept"},
    "cuerpoG_dorsal": {"es": "Dorsales", "en": "Lats", "fr": "Dorsaux", "de": "Breiter Rückenmuskel", "it": "Dorsali", "nl": "Brede rugspier", "zh": "背阔肌", "zht": "闊背肌", "bg": "Широк гръбен мускул", "pl": "Najszerszy grzbietu", "ro": "Dorsali"},
    "cuerpoG_espalda_alta": {"es": "Espalda alta y trapecio", "en": "Upper back and traps", "fr": "Haut du dos et trapèzes", "de": "Oberer Rücken und Trapez", "it": "Parte alta della schiena e trapezio", "nl": "Bovenrug en trapezius", "zh": "上背部和斜方肌", "zht": "上背部和斜方肌", "bg": "Горна част на гърба и трапец", "pl": "Górna część pleców i czworoboczny", "ro": "Spate superior și trapez"},
    "cuerpoG_hombros": {"es": "Hombros", "en": "Shoulders", "fr": "Épaules", "de": "Schultern", "it": "Spalle", "nl": "Schouders", "zh": "肩部", "zht": "肩部", "bg": "Рамене", "pl": "Barki", "ro": "Umeri"},
    "cuerpoG_biceps": {"es": "Bíceps", "en": "Biceps", "fr": "Biceps", "de": "Bizeps", "it": "Bicipiti", "nl": "Biceps", "zh": "肱二头肌", "zht": "肱二頭肌", "bg": "Бицепс", "pl": "Biceps", "ro": "Biceps"},
    "cuerpoG_triceps": {"es": "Tríceps", "en": "Triceps", "fr": "Triceps", "de": "Trizeps", "it": "Tricipiti", "nl": "Triceps", "zh": "肱三头肌", "zht": "肱三頭肌", "bg": "Трицепс", "pl": "Triceps", "ro": "Triceps"},
    "cuerpoG_antebrazo": {"es": "Antebrazos", "en": "Forearms", "fr": "Avant-bras", "de": "Unterarme", "it": "Avambracci", "nl": "Onderarmen", "zh": "前臂", "zht": "前臂", "bg": "Предмишници", "pl": "Przedramiona", "ro": "Antebrațe"},
    "cuerpoG_core": {"es": "Abdomen y lumbares", "en": "Abs and lower back", "fr": "Abdos et lombaires", "de": "Bauch und unterer Rücken", "it": "Addome e zona lombare", "nl": "Buik en onderrug", "zh": "腹部和下背部", "zht": "腹部和下背部", "bg": "Корем и кръст", "pl": "Brzuch i lędźwie", "ro": "Abdomen și zona lombară"},
    "cuerpoG_gluteos": {"es": "Glúteos y cadera", "en": "Glutes and hips", "fr": "Fessiers et hanches", "de": "Gesäß und Hüfte", "it": "Glutei e anca", "nl": "Bilspieren en heupen", "zh": "臀部和髋部", "zht": "臀部和髖部", "bg": "Седалище и ханш", "pl": "Pośladki i biodra", "ro": "Fesieri și șold"},
    "cuerpoG_cuadriceps": {"es": "Cuádriceps", "en": "Quadriceps", "fr": "Quadriceps", "de": "Quadrizeps", "it": "Quadricipiti", "nl": "Quadriceps", "zh": "股四头肌", "zht": "股四頭肌", "bg": "Квадрицепс", "pl": "Czworogłowy uda", "ro": "Cvadriceps"},
    "cuerpoG_isquios": {"es": "Isquiotibiales", "en": "Hamstrings", "fr": "Ischio-jambiers", "de": "Beinbeuger", "it": "Femorali", "nl": "Hamstrings", "zh": "腘绳肌", "zht": "膕繩肌", "bg": "Задно бедро", "pl": "Tył uda", "ro": "Femurali"},
    "cuerpoG_pantorrilla": {"es": "Pantorrillas y espinillas", "en": "Calves and shins", "fr": "Mollets et tibias", "de": "Waden und Schienbeine", "it": "Polpacci e tibie", "nl": "Kuiten en schenen", "zh": "小腿", "zht": "小腿", "bg": "Прасци и пищяли", "pl": "Łydki i piszczele", "ro": "Gambe și tibii"},
    "cuerpoD_pecho": {"es": "Pectorales. Empujan los brazos hacia delante, como en las flexiones.", "en": "Pectoral muscles. They push the arms forward, as in press-ups.", "fr": "Muscles pectoraux. Ils poussent les bras vers l’avant, comme dans les pompes.", "de": "Brustmuskeln. Sie drücken die Arme nach vorne, wie bei Liegestützen.", "it": "Muscoli pettorali. Spingono le braccia in avanti, come nei piegamenti.", "nl": "Borstspieren. Ze duwen de armen naar voren, zoals bij opdrukken.", "zh": "胸肌。把手臂向前推，比如俯卧撑。", "zht": "胸肌。把手臂向前推，例如伏地挺身。", "bg": "Гръдни мускули. Изтласкват ръцете напред, както при лицевите опори.", "pl": "Mięśnie piersiowe. Pchają ramiona do przodu, jak przy pompkach.", "ro": "Pectoralii împing brațele înainte, ca la flotări."},
    "cuerpoD_dorsal": {"es": "Dorsal ancho y redondo mayor. Tiran de los brazos hacia abajo y atrás, como en las dominadas.", "en": "Latissimus dorsi and teres major. They pull the arms down and back, as in pull-ups.", "fr": "Grand dorsal et grand rond. Ils tirent les bras vers le bas et vers l’arrière, comme dans les tractions.", "de": "Breiter Rückenmuskel und großer Rundmuskel. Sie ziehen die Arme nach unten und hinten, wie bei Klimmzügen.", "it": "Gran dorsale e grande rotondo. Tirano le braccia in basso e indietro, come nelle trazioni.", "nl": "Brede rugspier en grote ronde spier. Ze trekken de armen naar beneden en naar achteren, zoals bij optrekken.", "zh": "背阔肌和大圆肌。把手臂向下、向后拉，比如引体向上。", "zht": "闊背肌和大圓肌。把手臂向下、向後拉，例如引體向上。", "bg": "Широк гръбен мускул и голям обл мускул. Дърпат ръцете надолу и назад, както при набиранията.", "pl": "Mięsień najszerszy grzbietu i mięsień obły większy. Ciągną ramiona w dół i do tyłu, jak przy podciąganiu.", "ro": "Marele dorsal și rotundul mare trag brațele în jos și înapoi, ca la tracțiuni."},
    "cuerpoD_espalda_alta": {"es": "Trapecio, romboides y serrato anterior. Mueven y sujetan el omóplato: lo llevan hacia atrás y hacia arriba, y el serrato lo pega a las costillas.", "en": "Trapezius, rhomboids and serratus anterior. They move and steady the shoulder blade: they draw it back and up, and the serratus holds it against the ribs.", "fr": "Trapèze, rhomboïdes et dentelé antérieur. Ils bougent et stabilisent l’omoplate : ils la tirent vers l’arrière et vers le haut, et le dentelé la plaque contre les côtes.", "de": "Trapezmuskel, Rautenmuskeln und vorderer Sägemuskel. Sie bewegen und stabilisieren das Schulterblatt: Sie ziehen es nach hinten und oben, und der Sägemuskel hält es an den Rippen.", "it": "Trapezio, romboidi e dentato anteriore. Muovono e stabilizzano la scapola: la portano indietro e in alto, e il dentato la tiene aderente alle costole.", "nl": "Trapezius, ruitvormige spieren en voorste zaagspier. Ze bewegen en stabiliseren het schouderblad: ze trekken het naar achteren en omhoog, en de zaagspier houdt het tegen de ribben.", "zh": "斜方肌、菱形肌和前锯肌。活动并稳定肩胛骨：把它向后、向上拉，前锯肌让它贴紧肋骨。", "zht": "斜方肌、菱形肌和前鋸肌。活動並穩定肩胛骨：把它向後、向上拉，前鋸肌讓它貼緊肋骨。", "bg": "Трапецовиден мускул, ромбовидни мускули и преден назъбен мускул. Движат и стабилизират лопатката: изтеглят я назад и нагоре, а назъбеният мускул я държи прилепена към ребрата.", "pl": "Mięsień czworoboczny, mięśnie równoległoboczne i mięsień zębaty przedni. Poruszają łopatką i ją stabilizują: ściągają ją do tyłu i unoszą, a zębaty przedni dociska ją do żeber.", "ro": "Trapezul, romboizii și dințatul anterior mișcă și stabilizează omoplatul: îl duc înapoi și în sus, iar dințatul îl lipește de coaste."},
    "cuerpoD_hombros": {"es": "Deltoides y manguito rotador. El deltoides levanta el brazo hacia delante, hacia el lado y hacia atrás; el manguito lo gira y mantiene el hombro en su sitio.", "en": "Deltoids and rotator cuff. The deltoid raises the arm to the front, to the side and to the back; the cuff rotates it and keeps the shoulder joint in place.", "fr": "Deltoïdes et coiffe des rotateurs. Le deltoïde lève le bras vers l’avant, sur le côté et vers l’arrière ; la coiffe le fait tourner et maintient l’épaule en place.", "de": "Deltamuskeln und Rotatorenmanschette. Der Deltamuskel hebt den Arm nach vorne, zur Seite und nach hinten; die Manschette dreht ihn und hält das Schultergelenk an seinem Platz.", "it": "Deltoidi e cuffia dei rotatori. Il deltoide solleva il braccio in avanti, di lato e all’indietro; la cuffia lo ruota e tiene la spalla al suo posto.", "nl": "Deltaspieren en rotatorenmanchet. De deltaspier heft de arm naar voren, opzij en naar achteren; de manchet draait hem en houdt het schoudergewricht op zijn plaats.", "zh": "三角肌和肩袖。三角肌把手臂向前、向侧面和向后抬起；肩袖让手臂旋转，并把肩关节稳定在原位。", "zht": "三角肌和旋轉肌袖。三角肌把手臂向前、向側面和向後抬起；旋轉肌袖讓手臂旋轉，並把肩關節穩定在原位。", "bg": "Делтоидни мускули и ротаторен маншон. Делтоидният мускул повдига ръката напред, встрани и назад; маншонът я завърта и държи раменната става на място.", "pl": "Mięśnie naramienne i stożek rotatorów. Mięsień naramienny unosi ramię do przodu, w bok i do tyłu; stożek rotatorów obraca je i utrzymuje staw ramienny na miejscu.", "ro": "Deltoidul și coafa rotatorilor. Deltoidul ridică brațul înainte, lateral și înapoi; coafa îl rotește și ține umărul la locul lui."},
    "cuerpoD_biceps": {"es": "Bíceps y braquial. Doblan el codo.", "en": "Biceps and brachialis. They bend the elbow.", "fr": "Biceps et brachial. Ils fléchissent le coude.", "de": "Bizeps und Brachialis. Sie beugen den Ellbogen.", "it": "Bicipite e brachiale. Flettono il gomito.", "nl": "Biceps en brachialis. Ze buigen de elleboog.", "zh": "肱二头肌和肱肌。屈肘。", "zht": "肱二頭肌和肱肌。彎曲手肘。", "bg": "Бицепс и брахиален мускул. Сгъват лакътя.", "pl": "Biceps i mięsień ramienny. Zginają łokieć.", "ro": "Bicepsul și brahialul îndoaie cotul."},
    "cuerpoD_triceps": {"es": "Tríceps. Estira el codo.", "en": "Triceps. It straightens the elbow.", "fr": "Triceps. Il tend le coude.", "de": "Trizeps. Er streckt den Ellbogen.", "it": "Tricipite. Estende il gomito.", "nl": "Triceps. Hij strekt de elleboog.", "zh": "肱三头肌。伸肘。", "zht": "肱三頭肌。伸直手肘。", "bg": "Трицепс. Изпъва лакътя.", "pl": "Triceps. Prostuje łokieć.", "ro": "Tricepsul întinde cotul."},
    "cuerpoD_antebrazo": {"es": "Braquiorradial y flexores y extensores de la muñeca y los dedos. Dan fuerza al agarre, y el braquiorradial ayuda a doblar el codo.", "en": "Brachioradialis and the wrist and finger flexors and extensors. They provide grip strength, and the brachioradialis helps bend the elbow.", "fr": "Brachio-radial et fléchisseurs et extenseurs du poignet et des doigts. Ils donnent la force de préhension, et le brachio-radial aide à fléchir le coude.", "de": "Brachioradialis sowie Beuger und Strecker von Handgelenk und Fingern. Sie sorgen für die Griffkraft, und der Brachioradialis hilft, den Ellbogen zu beugen.", "it": "Brachioradiale e flessori ed estensori di polso e dita. Danno forza alla presa, e il brachioradiale aiuta a flettere il gomito.", "nl": "Brachioradialis en de buigers en strekkers van pols en vingers. Ze zorgen voor grijpkracht, en de brachioradialis helpt de elleboog te buigen.", "zh": "肱桡肌以及腕和手指的屈肌与伸肌。提供握力，肱桡肌还帮助屈肘。", "zht": "肱橈肌以及手腕和手指的屈肌與伸肌。提供握力，肱橈肌還幫助彎曲手肘。", "bg": "Брахиорадиален мускул и сгъвачи и разгъвачи на китката и пръстите. Дават сила на хвата, а брахиорадиалният мускул помага за сгъването на лакътя.", "pl": "Mięsień ramienno-promieniowy oraz zginacze i prostowniki nadgarstka i palców. Dają siłę chwytu, a ramienno-promieniowy pomaga zginać łokieć.", "ro": "Brahioradialul și mușchii care flectează și extind încheietura mâinii și degetele dau forță strânsorii, iar brahioradialul ajută la îndoirea cotului."},
    "cuerpoD_core": {"es": "Recto del abdomen, oblicuos y lumbares. Doblan, giran y sostienen el tronco.", "en": "Rectus abdominis, obliques and lower-back muscles. They bend, twist and support the trunk.", "fr": "Grand droit de l’abdomen, obliques et lombaires. Ils fléchissent, tournent et maintiennent le tronc.", "de": "Gerader Bauchmuskel, schräge Bauchmuskeln und untere Rückenmuskeln. Sie beugen, drehen und stützen den Rumpf.", "it": "Retto dell’addome, obliqui e muscoli lombari. Flettono, ruotano e sostengono il tronco.", "nl": "Rechte buikspier, schuine buikspieren en onderrugspieren. Ze buigen, draaien en ondersteunen de romp.", "zh": "腹直肌、腹斜肌和下背部肌肉。让躯干弯曲、转动并保持稳定。", "zht": "腹直肌、腹斜肌和下背部肌肉。讓軀幹彎曲、轉動並保持穩定。", "bg": "Прав коремен мускул, коси коремни мускули и мускули на кръста. Сгъват, завъртат и поддържат тялото.", "pl": "Mięsień prosty brzucha, mięśnie skośne i mięśnie lędźwiowe. Zginają, skręcają i stabilizują tułów.", "ro": "Dreptul abdominal, oblicii și mușchii lombari îndoaie, rotesc și susțin trunchiul."},
    "cuerpoD_gluteos": {"es": "Glúteos y aductores. Extienden la cadera, separan la pierna y la acercan.", "en": "Glutes and adductors. They extend the hip and move the leg out and in.", "fr": "Fessiers et adducteurs. Ils étendent la hanche, écartent la jambe et la rapprochent.", "de": "Gesäßmuskeln und Adduktoren. Sie strecken die Hüfte und bewegen das Bein nach außen und innen.", "it": "Glutei e adduttori. Estendono l’anca, allontanano la gamba e la avvicinano.", "nl": "Bilspieren en adductoren. Ze strekken de heup en bewegen het been naar buiten en naar binnen.", "zh": "臀肌和内收肌。伸展髋关节，并让腿向外打开和向内收拢。", "zht": "臀肌和內收肌。伸展髖關節，並讓腿向外張開和向內收攏。", "bg": "Седалищни мускули и адуктори. Разгъват тазобедрената става, отвеждат крака встрани и го привеждат.", "pl": "Pośladki i przywodziciele. Prostują biodro, odwodzą i przywodzą nogę.", "ro": "Fesierii și aductorii extind șoldul, depărtează piciorul și îl apropie."},
    "cuerpoD_cuadriceps": {"es": "Cara delantera del muslo: cuádriceps y sartorio. El cuádriceps estira la rodilla.", "en": "Front of the thigh: quadriceps and sartorius. The quadriceps straightens the knee.", "fr": "Face avant de la cuisse : quadriceps et sartorius. Le quadriceps tend le genou.", "de": "Vorderseite des Oberschenkels: Quadrizeps und Schneidermuskel. Der Quadrizeps streckt das Knie.", "it": "Parte anteriore della coscia: quadricipite e sartorio. Il quadricipite estende il ginocchio.", "nl": "Voorkant van het bovenbeen: quadriceps en kleermakersspier. De quadriceps strekt de knie.", "zh": "大腿前侧：股四头肌和缝匠肌。股四头肌伸直膝关节。", "zht": "大腿前側：股四頭肌和縫匠肌。股四頭肌伸直膝蓋。", "bg": "Предна част на бедрото: квадрицепс и шивашки мускул. Квадрицепсът изпъва коляното.", "pl": "Przód uda: mięsień czworogłowy i krawiecki. Czworogłowy prostuje kolano.", "ro": "Partea din față a coapsei: cvadricepsul și croitorul. Cvadricepsul întinde genunchiul."},
    "cuerpoD_isquios": {"es": "Cara trasera del muslo. Doblan la rodilla y extienden la cadera.", "en": "Back of the thigh. They bend the knee and extend the hip.", "fr": "Face arrière de la cuisse. Ils fléchissent le genou et étendent la hanche.", "de": "Rückseite des Oberschenkels. Sie beugen das Knie und strecken die Hüfte.", "it": "Parte posteriore della coscia. Flettono il ginocchio ed estendono l’anca.", "nl": "Achterkant van het bovenbeen. Ze buigen de knie en strekken de heup.", "zh": "大腿后侧。屈膝并伸展髋关节。", "zht": "大腿後側。彎曲膝蓋並伸展髖關節。", "bg": "Задни мускули на бедрото. Сгъват коляното и разгъват тазобедрената става.", "pl": "Mięśnie kulszowo-goleniowe. Zginają kolano i prostują biodro.", "ro": "Partea din spate a coapsei. Femuralii îndoaie genunchiul și extind șoldul."},
    "cuerpoD_pantorrilla": {"es": "Gastrocnemio, sóleo, tibial anterior y peroneos. Mueven y sujetan el tobillo: ponerse de puntillas, levantar la punta del pie y girar la planta hacia fuera (los peroneos).", "en": "Gastrocnemius, soleus, tibialis anterior and fibularis muscles. They move and steady the ankle: rising onto the toes, lifting the front of the foot and turning the sole outwards (the fibularis).", "fr": "Gastrocnémiens, soléaire, tibial antérieur et fibulaires. Ils bougent et stabilisent la cheville : se mettre sur la pointe des pieds, relever l’avant du pied et tourner la plante vers l’extérieur (les fibulaires).", "de": "Zwillingswadenmuskel, Schollenmuskel, vorderer Schienbeinmuskel und Wadenbeinmuskeln. Sie bewegen und stabilisieren das Sprunggelenk: auf die Zehenspitzen gehen, die Fußspitze anheben und die Fußsohle nach außen drehen (die Wadenbeinmuskeln).", "it": "Gastrocnemio, soleo, tibiale anteriore e peronieri. Muovono e stabilizzano la caviglia: salire sulle punte, sollevare la punta del piede e ruotare la pianta verso l’esterno (i peronieri).", "nl": "Tweelingkuitspier, scholspier, voorste scheenbeenspier en kuitbeenspieren. Ze bewegen en stabiliseren de enkel: op de tenen gaan staan, de voorvoet optillen en de voetzool naar buiten draaien (de kuitbeenspieren).", "zh": "腓肠肌、比目鱼肌、胫骨前肌和腓骨肌。活动并稳定踝关节：踮起脚尖、勾起脚尖，以及让脚掌向外翻（腓骨肌）。", "zht": "腓腸肌、比目魚肌、脛前肌和腓骨肌。活動並穩定腳踝：踮起腳尖、勾起腳尖，以及讓腳掌向外翻（腓骨肌）。", "bg": "Двуглав прасцов мускул, камбаловиден мускул, преден тибиален мускул и перонеални мускули. Движат и стабилизират глезена: повдигане на пръсти, повдигане на предната част на ходилото и извъртане на ходилото навън (перонеалните мускули).", "pl": "Mięsień brzuchaty łydki, płaszczkowaty, piszczelowy przedni i mięśnie strzałkowe. Poruszają stawem skokowym i go stabilizują: wspięcie na palce, uniesienie przodu stopy i nawracanie stopy (mięśnie strzałkowe).", "ro": "Gastrocnemianul, solearul, tibialul anterior și peronierii mișcă și stabilizează glezna: ridicarea pe vârfuri, ridicarea vârfului piciorului și rotirea tălpii spre exterior (peronierii)."},
    "cuerpoStatSeries7": {"es": "Series, 7 días", "en": "Sets, 7 days", "fr": "Séries, 7 jours", "de": "Sätze, 7 Tage", "it": "Serie, 7 giorni", "nl": "Sets, 7 dagen", "zh": "组数（7 天）", "zht": "組數（7 天）", "bg": "Серии, 7 дни", "pl": "Serie, 7 dni", "ro": "Serii, 7 zile"},
    "cuerpoStatDias7": {"es": "Días, 7 días", "en": "Days, 7 days", "fr": "Jours, 7 jours", "de": "Tage, 7 Tage", "it": "Giorni, 7 giorni", "nl": "Dagen, 7 dagen", "zh": "天数（7 天）", "zht": "天數（7 天）", "bg": "Дни, 7 дни", "pl": "Dni, 7 dni", "ro": "Zile, 7 zile"},
    "cuerpoStatUltima": {"es": "Última vez", "en": "Last time", "fr": "Dernière fois", "de": "Zuletzt", "it": "Ultima volta", "nl": "Laatste keer", "zh": "上次", "zht": "上次", "bg": "Последно", "pl": "Ostatnio", "ro": "Ultima dată"},
    "cuerpoAnotar": {"es": "Anotar series", "en": "Log sets", "fr": "Noter des séries", "de": "Sätze eintragen", "it": "Annotare le serie", "nl": "Sets noteren", "zh": "记录组数", "zht": "記錄組數", "bg": "Записване на серии", "pl": "Zapisywanie serii", "ro": "Notați serii"},
    "cuerpoCuantas": {"es": "Series", "en": "Sets", "fr": "Séries", "de": "Sätze", "it": "Serie", "nl": "Sets", "zh": "组数", "zht": "組數", "bg": "Серии", "pl": "Serie", "ro": "Serii"},
    "cuerpoMenos": {"es": "Una serie menos", "en": "One fewer set", "fr": "Une série de moins", "de": "Ein Satz weniger", "it": "Una serie in meno", "nl": "Eén set minder", "zh": "减少一组", "zht": "減少一組", "bg": "Една серия по-малко", "pl": "Jedna seria mniej", "ro": "O serie mai puțin"},
    "cuerpoMas": {"es": "Una serie más", "en": "One more set", "fr": "Une série de plus", "de": "Ein Satz mehr", "it": "Una serie in più", "nl": "Eén set meer", "zh": "增加一组", "zht": "增加一組", "bg": "Една серия повече", "pl": "Jedna seria więcej", "ro": "Încă o serie"},
    "cuerpoCuando": {"es": "Cuándo", "en": "When", "fr": "Quand", "de": "Wann", "it": "Quando", "nl": "Wanneer", "zh": "时间", "zht": "時間", "bg": "Кога", "pl": "Kiedy", "ro": "Când"},
    "cuerpoHoyB": {"es": "Hoy", "en": "Today", "fr": "Aujourd’hui", "de": "Heute", "it": "Oggi", "nl": "Vandaag", "zh": "今天", "zht": "今天", "bg": "Днес", "pl": "Dziś", "ro": "Azi"},
    "cuerpoAyerB": {"es": "Ayer", "en": "Yesterday", "fr": "Hier", "de": "Gestern", "it": "Ieri", "nl": "Gisteren", "zh": "昨天", "zht": "昨天", "bg": "Вчера", "pl": "Wczoraj", "ro": "Ieri"},
    "cuerpoGuardar": {"es": "Guardar", "en": "Save", "fr": "Enregistrer", "de": "Speichern", "it": "Salva", "nl": "Opslaan", "zh": "保存", "zht": "儲存", "bg": "Запази", "pl": "Zapisz", "ro": "Salvați"},
    "cuerpoAnotado": {"es": "{grupo}: {n} serie anotada|{grupo}: {n} series anotadas", "en": "{grupo}: {n} set logged|{grupo}: {n} sets logged", "fr": "{grupo} : {n} série notée|{grupo} : {n} séries notées", "de": "{grupo}: {n} Satz eingetragen|{grupo}: {n} Sätze eingetragen", "it": "{grupo}: {n} serie annotata|{grupo}: {n} serie annotate", "nl": "{grupo}: {n} set genoteerd|{grupo}: {n} sets genoteerd", "zh": "{grupo}：已记录 {n} 组", "zht": "{grupo}：已記錄 {n} 組", "bg": "{grupo}: записана {n} серия|{grupo}: записани {n} серии", "pl": "{grupo}: zapisano {n} serię|{grupo}: zapisano {n} serie|{grupo}: zapisano {n} serii", "ro": "{grupo}: {n} serie notată|{grupo}: {n} serii notate|{grupo}: {n} de serii notate"},
    "cuerpoHistorial": {"es": "Lo último anotado", "en": "Latest entries", "fr": "Dernières notes", "de": "Zuletzt eingetragen", "it": "Ultime annotazioni", "nl": "Laatst genoteerd", "zh": "最近记录", "zht": "最近紀錄", "bg": "Последни записи", "pl": "Ostatnie wpisy", "ro": "Ultimele înregistrări"},
    "cuerpoSinHistorial": {"es": "Aún no hay nada anotado en este grupo.", "en": "Nothing logged for this group yet.", "fr": "Rien n’est encore noté pour ce groupe.", "de": "Für diese Gruppe ist noch nichts eingetragen.", "it": "Ancora nessuna annotazione per questo gruppo.", "nl": "Voor deze groep is nog niets genoteerd.", "zh": "这个肌群还没有任何记录。", "zht": "這個肌群還沒有任何紀錄。", "bg": "Все още няма записи за тази група.", "pl": "W tej grupie nie ma jeszcze wpisów.", "ro": "Încă nu este nimic notat la această grupă."},
    "cuerpoBorrarEntrada": {"es": "Borrar: {series}, {fecha}", "en": "Delete: {series}, {fecha}", "fr": "Supprimer : {series}, {fecha}", "de": "Löschen: {series}, {fecha}", "it": "Elimina: {series}, {fecha}", "nl": "Verwijderen: {series}, {fecha}", "zh": "删除：{series}，{fecha}", "zht": "刪除：{series}，{fecha}", "bg": "Изтрий: {series}, {fecha}", "pl": "Usuń: {series}, {fecha}", "ro": "Ștergeți: {series}, {fecha}"},
    "cuerpoEntradaBorrada": {"es": "Anotación borrada", "en": "Entry deleted", "fr": "Note supprimée", "de": "Eintrag gelöscht", "it": "Annotazione eliminata", "nl": "Notitie verwijderd", "zh": "记录已删除", "zht": "紀錄已刪除", "bg": "Записът е изтрит", "pl": "Wpis usunięty", "ro": "Înregistrarea a fost ștearsă"},
    "cuerpoBorradaVarios": {"es": "Anotación borrada, también en: {lista}", "en": "Entry deleted, also in: {lista}", "fr": "Note supprimée, également dans : {lista}", "de": "Eintrag gelöscht, auch bei: {lista}", "it": "Annotazione eliminata, anche in: {lista}", "nl": "Notitie verwijderd, ook bij: {lista}", "zh": "记录已删除，以下肌群中的也已删除：{lista}", "zht": "紀錄已刪除，以下肌群中的也已刪除：{lista}", "bg": "Записът е изтрит, също и в: {lista}", "pl": "Wpis usunięty, także tutaj: {lista}", "ro": "Înregistrarea a fost ștearsă, inclusiv la: {lista}"},
    "cuerpoDeshacer": {"es": "Deshacer", "en": "Undo", "fr": "Annuler", "de": "Rückgängig", "it": "Annulla", "nl": "Ongedaan maken", "zh": "撤销", "zht": "復原", "bg": "Отмени", "pl": "Cofnij", "ro": "Anulați"},
    "cuerpoCorregir": {"es": "Corregir", "en": "Edit", "fr": "Corriger", "de": "Korrigieren", "it": "Correggi", "nl": "Corrigeren", "zh": "修改", "zht": "修改", "bg": "Поправи", "pl": "Popraw", "ro": "Corectați"},
    "cuerpoCorregirEntrada": {"es": "Corregir: {series}, {fecha}", "en": "Edit: {series}, {fecha}", "fr": "Corriger : {series}, {fecha}", "de": "Korrigieren: {series}, {fecha}", "it": "Correggi: {series}, {fecha}", "nl": "Corrigeren: {series}, {fecha}", "zh": "修改：{series}，{fecha}", "zht": "修改：{series}，{fecha}", "bg": "Поправи: {series}, {fecha}", "pl": "Popraw: {series}, {fecha}", "ro": "Corectați: {series}, {fecha}"},
    "cuerpoCorrVarios": {"es": "También se corrige en: {lista}.", "en": "Also updated in: {lista}.", "fr": "Corrigé aussi dans : {lista}.", "de": "Wird auch korrigiert bei: {lista}.", "it": "Si corregge anche in: {lista}.", "nl": "Wordt ook gecorrigeerd bij: {lista}.", "zh": "同时修改：{lista}。", "zht": "同時修改：{lista}。", "bg": "Поправя се и в: {lista}.", "pl": "Poprawka obejmie też: {lista}.", "ro": "Se corectează și la: {lista}."},
    "cuerpoDiaAntes": {"es": "Un día antes", "en": "One day earlier", "fr": "Un jour plus tôt", "de": "Einen Tag früher", "it": "Un giorno prima", "nl": "Eén dag eerder", "zh": "前一天", "zht": "前一天", "bg": "Един ден по-рано", "pl": "Dzień wcześniej", "ro": "Cu o zi mai devreme"},
    "cuerpoDiaDespues": {"es": "Un día después", "en": "One day later", "fr": "Un jour plus tard", "de": "Einen Tag später", "it": "Un giorno dopo", "nl": "Eén dag later", "zh": "后一天", "zht": "後一天", "bg": "Един ден по-късно", "pl": "Dzień później", "ro": "Cu o zi mai târziu"},
    "cuerpoGuardarCambios": {"es": "Guardar los cambios", "en": "Save changes", "fr": "Enregistrer les modifications", "de": "Änderungen speichern", "it": "Salva le modifiche", "nl": "Wijzigingen opslaan", "zh": "保存更改", "zht": "儲存變更", "bg": "Запази промените", "pl": "Zapisz zmiany", "ro": "Salvați modificările"},
    "cuerpoEntradaCorregida": {"es": "Anotación corregida", "en": "Entry updated", "fr": "Note corrigée", "de": "Eintrag korrigiert", "it": "Annotazione modificata", "nl": "Notitie gecorrigeerd", "zh": "记录已修改", "zht": "紀錄已修改", "bg": "Записът е поправен", "pl": "Wpis poprawiony", "ro": "Înregistrarea a fost corectată"},
    "cuerpoHistMas": {"es": "Ver anteriores", "en": "Show earlier entries", "fr": "Voir les précédentes", "de": "Frühere Einträge zeigen", "it": "Vedi le precedenti", "nl": "Eerdere notities bekijken", "zh": "查看更早的记录", "zht": "查看更早的紀錄", "bg": "Покажи по-ранните записи", "pl": "Pokaż wcześniejsze wpisy", "ro": "Vedeți înregistrările anterioare"},
    "cuerpoGuiaEmpezar": {"es": "Empezar la sesión", "en": "Start the session", "fr": "Commencer la séance", "de": "Einheit starten", "it": "Inizia la sessione", "nl": "Sessie starten", "zh": "开始训练", "zht": "開始訓練", "bg": "Започни тренировката", "pl": "Rozpocznij trening", "ro": "Începeți sesiunea"},
    "cuerpoGuiaSeguir": {"es": "Seguir con la sesión", "en": "Continue the session", "fr": "Reprendre la séance", "de": "Einheit fortsetzen", "it": "Continua la sessione", "nl": "Sessie hervatten", "zh": "继续训练", "zht": "繼續訓練", "bg": "Продължи тренировката", "pl": "Kontynuuj trening", "ro": "Continuați sesiunea"},
    "cuerpoGuiaHoyHecha": {"es": "Sesión de hoy, hecha.", "en": "Today’s session: done.", "fr": "Séance du jour : terminée.", "de": "Heutige Einheit: geschafft.", "it": "Sessione di oggi: completata.", "nl": "Sessie van vandaag: klaar.", "zh": "今天的训练已完成。", "zht": "今天的訓練已完成。", "bg": "Днешната тренировка е завършена.", "pl": "Dzisiejszy trening wykonany.", "ro": "Sesiunea de azi este încheiată."},
    "cuerpoGuiaEj": {"es": "Ejercicio {n} de {total}", "en": "Exercise {n} of {total}", "fr": "Exercice {n} sur {total}", "de": "Übung {n} von {total}", "it": "Esercizio {n} di {total}", "nl": "Oefening {n} van {total}", "zh": "第 {n} 个动作，共 {total} 个", "zht": "第 {n} 個動作，共 {total} 個", "bg": "Упражнение {n} от {total}", "pl": "Ćwiczenie {n} z {total}", "ro": "Exercițiul {n} din {total}"},
    "cuerpoGuiaSerie": {"es": "Serie {n} de {total}", "en": "Set {n} of {total}", "fr": "Série {n} sur {total}", "de": "Satz {n} von {total}", "it": "Serie {n} di {total}", "nl": "Set {n} van {total}", "zh": "第 {n} 组，共 {total} 组", "zht": "第 {n} 組，共 {total} 組", "bg": "Серия {n} от {total}", "pl": "Seria {n} z {total}", "ro": "Seria {n} din {total}"},
    "cuerpoGuiaSerieN": {"es": "Serie {n}", "en": "Set {n}", "fr": "Série {n}", "de": "Satz {n}", "it": "Serie {n}", "nl": "Set {n}", "zh": "第 {n} 组", "zht": "第 {n} 組", "bg": "Серия {n}", "pl": "Seria {n}", "ro": "Seria {n}"},
    "cuerpoGuiaSi": {"es": "Serie hecha", "en": "Set done", "fr": "Série faite", "de": "Satz fertig", "it": "Serie fatta", "nl": "Set gedaan", "zh": "完成本组", "zht": "完成本組", "bg": "Серията е готова", "pl": "Seria zrobiona", "ro": "Serie terminată"},
    "cuerpoGuiaAnotada": {"es": "Serie {n} anotada.", "en": "Set {n} logged.", "fr": "Série {n} notée.", "de": "Satz {n} eingetragen.", "it": "Serie {n} annotata.", "nl": "Set {n} genoteerd.", "zh": "已记录第 {n} 组。", "zht": "已記錄第 {n} 組。", "bg": "Серия {n} е записана.", "pl": "Zapisano serię {n}.", "ro": "Seria {n} a fost notată."},
    "cuerpoGuiaSaltar": {"es": "Saltar el descanso", "en": "Skip rest", "fr": "Passer le repos", "de": "Pause überspringen", "it": "Salta il recupero", "nl": "Rust overslaan", "zh": "跳过休息", "zht": "跳過休息", "bg": "Пропусни почивката", "pl": "Pomiń przerwę", "ro": "Săriți peste pauză"},
    "cuerpoGuiaMenosS": {"es": "{n} segundo menos|{n} segundos menos", "en": "{n} second less|{n} seconds less", "fr": "{n} seconde de moins|{n} secondes de moins", "de": "{n} Sekunde weniger|{n} Sekunden weniger", "it": "{n} secondo in meno|{n} secondi in meno", "nl": "{n} seconde minder|{n} seconden minder", "zh": "减少 {n} 秒", "zht": "減少 {n} 秒", "bg": "{n} секунда по-малко|{n} секунди по-малко", "pl": "{n} sekunda mniej|{n} sekundy mniej|{n} sekund mniej", "ro": "{n} secundă mai puțin|{n} secunde mai puțin|{n} de secunde mai puțin"},
    "cuerpoGuiaMasS": {"es": "{n} segundo más|{n} segundos más", "en": "{n} second more|{n} seconds more", "fr": "{n} seconde de plus|{n} secondes de plus", "de": "{n} Sekunde mehr|{n} Sekunden mehr", "it": "{n} secondo in più|{n} secondi in più", "nl": "{n} seconde meer|{n} seconden meer", "zh": "增加 {n} 秒", "zht": "增加 {n} 秒", "bg": "{n} секунда повече|{n} секунди повече", "pl": "{n} sekunda więcej|{n} sekundy więcej|{n} sekund więcej", "ro": "{n} secundă în plus|{n} secunde în plus|{n} de secunde în plus"},
    "cuerpoGuiaSinDesc": {"es": "Este ejercicio no tiene un descanso marcado: siga cuando quiera.", "en": "This exercise has no fixed rest time: carry on when you are ready.", "fr": "Pas de temps de repos fixé pour cet exercice : continuez quand vous voulez.", "de": "Für diese Übung ist keine Pausenzeit festgelegt: Machen Sie weiter, wenn Sie so weit sind.", "it": "Per questo esercizio non c’è un recupero fissato: continui quando vuole.", "nl": "Voor deze oefening is geen rusttijd vastgelegd: ga verder wanneer u wilt.", "zh": "这个动作没有规定组间休息时间：您可以随时继续。", "zht": "這個動作沒有規定組間休息時間：您可以隨時繼續。", "bg": "За това упражнение няма определена почивка: продължете, когато желаете.", "pl": "Dla tego ćwiczenia nie ma określonej przerwy: można kontynuować w dowolnej chwili.", "ro": "Pentru acest exercițiu nu este stabilită o pauză: continuați când doriți."},
    "cuerpoGuiaLista": {"es": "Descanso terminado. Serie {n}, cuando quiera.", "en": "Rest over. Set {n} whenever you are ready.", "fr": "Repos terminé. Série {n}, quand vous voulez.", "de": "Pause vorbei. Satz {n}, wenn Sie so weit sind.", "it": "Recupero finito. Serie {n}, quando vuole.", "nl": "Rust voorbij. Set {n}, wanneer u wilt.", "zh": "休息结束。准备好后开始第 {n} 组。", "zht": "休息結束。準備好後開始第 {n} 組。", "bg": "Почивката свърши. Серия {n}, когато желаете.", "pl": "Koniec przerwy. Seria {n} w dowolnej chwili.", "ro": "Pauza s-a terminat. Seria {n}, când doriți."},
    "cuerpoGuiaSig": {"es": "Siguiente ejercicio", "en": "Next exercise", "fr": "Exercice suivant", "de": "Nächste Übung", "it": "Prossimo esercizio", "nl": "Volgende oefening", "zh": "下一个动作", "zht": "下一個動作", "bg": "Следващо упражнение", "pl": "Następne ćwiczenie", "ro": "Exercițiul următor"},
    "cuerpoGuiaAnt": {"es": "Ejercicio anterior", "en": "Previous exercise", "fr": "Exercice précédent", "de": "Vorherige Übung", "it": "Esercizio precedente", "nl": "Vorige oefening", "zh": "上一个动作", "zht": "上一個動作", "bg": "Предишно упражнение", "pl": "Poprzednie ćwiczenie", "ro": "Exercițiul anterior"},
    "cuerpoGuiaTerminar": {"es": "Terminar la sesión", "en": "Finish the session", "fr": "Terminer la séance", "de": "Einheit beenden", "it": "Termina la sessione", "nl": "Sessie afronden", "zh": "结束训练", "zht": "結束訓練", "bg": "Завърши тренировката", "pl": "Zakończ trening", "ro": "Încheiați sesiunea"},
    "cuerpoGuiaOtra": {"es": "Otra serie", "en": "One more set", "fr": "Encore une série", "de": "Noch ein Satz", "it": "Un’altra serie", "nl": "Nog een set", "zh": "再做一组", "zht": "再做一組", "bg": "Още една серия", "pl": "Jeszcze jedna seria", "ro": "Încă o serie"},
    "cuerpoGuiaMenosR": {"es": "Una repetición menos", "en": "One rep fewer", "fr": "Une répétition de moins", "de": "Eine Wiederholung weniger", "it": "Una ripetizione in meno", "nl": "Eén herhaling minder", "zh": "减少 1 次", "zht": "減少 1 次", "bg": "Едно повторение по-малко", "pl": "Jedno powtórzenie mniej", "ro": "O repetare mai puțin"},
    "cuerpoGuiaMasR": {"es": "Una repetición más", "en": "One rep more", "fr": "Une répétition de plus", "de": "Eine Wiederholung mehr", "it": "Una ripetizione in più", "nl": "Eén herhaling meer", "zh": "增加 1 次", "zht": "增加 1 次", "bg": "Едно повторение повече", "pl": "Jedno powtórzenie więcej", "ro": "O repetare în plus"},
    "cuerpoGuiaCrono": {"es": "Cronómetro", "en": "Timer", "fr": "Chronomètre", "de": "Stoppuhr", "it": "Cronometro", "nl": "Stopwatch", "zh": "计时器", "zht": "計時器", "bg": "Хронометър", "pl": "Stoper", "ro": "Cronometru"},
    "cuerpoGuiaPrepare": {"es": "Prepárese", "en": "Get ready", "fr": "Préparez-vous", "de": "Machen Sie sich bereit", "it": "Prepararsi", "nl": "Maak u klaar", "zh": "请准备", "zht": "請準備", "bg": "Пригответе се", "pl": "Przygotować się", "ro": "Pregătiți-vă"},
    "cuerpoGuiaMin": {"es": "{n} s: puede parar, o seguir hasta {max} s.", "en": "{n} s: you can stop, or go on to {max} s.", "fr": "{n} s : vous pouvez arrêter, ou continuer jusqu’à {max} s.", "de": "{n} s: Sie können aufhören oder bis {max} s weitermachen.", "it": "{n} s: può fermarsi, o continuare fino a {max} s.", "nl": "{n} s: u kunt stoppen, of doorgaan tot {max} s.", "zh": "{n}秒：可以停下，也可以坚持到{max}秒。", "zht": "{n}秒：可以停下，也可以堅持到{max}秒。", "bg": "{n} с: може да спрете или да продължите до {max} с.", "pl": "{n} s: można zakończyć albo wytrzymać do {max} s.", "ro": "{n} s: vă puteți opri sau puteți continua până la {max} s."},
    "cuerpoGuiaMax": {"es": "{n} s: ya puede parar.", "en": "{n} s: you can stop now.", "fr": "{n} s : vous pouvez arrêter.", "de": "{n} s: Sie können jetzt aufhören.", "it": "{n} s: ora può fermarsi.", "nl": "{n} s: u kunt nu stoppen.", "zh": "{n}秒：可以停下了。", "zht": "{n}秒：可以停下了。", "bg": "{n} с: вече може да спрете.", "pl": "{n} s: można już zakończyć.", "ro": "{n} s: acum vă puteți opri."},
    "cuerpoGuiaParar": {"es": "Parar", "en": "Stop", "fr": "Arrêter", "de": "Stopp", "it": "Ferma", "nl": "Stoppen", "zh": "停止", "zht": "停止", "bg": "Спри", "pl": "Zatrzymaj", "ro": "Opriți"},
    "cuerpoGuiaSonido": {"es": "Avisar con sonido", "en": "Sound alert", "fr": "Alerte sonore", "de": "Signalton", "it": "Avviso sonoro", "nl": "Geluidssignaal", "zh": "提示音", "zht": "提示音", "bg": "Звуков сигнал", "pl": "Sygnał dźwiękowy", "ro": "Semnal sonor"},
    "cuerpoGuiaVideoNo": {"es": "Cerrar el vídeo", "en": "Close the video", "fr": "Fermer la vidéo", "de": "Video schließen", "it": "Chiudi il video", "nl": "Video sluiten", "zh": "关闭视频", "zht": "關閉影片", "bg": "Затвори видеото", "pl": "Zamknij film", "ro": "Închideți videoclipul"},
    "cuerpoGuiaFin": {"es": "Sesión terminada", "en": "Session finished", "fr": "Séance terminée", "de": "Einheit beendet", "it": "Sessione terminata", "nl": "Sessie afgerond", "zh": "训练结束", "zht": "訓練結束", "bg": "Тренировката завърши", "pl": "Trening zakończony", "ro": "Sesiune încheiată"},
    "cuerpoGuiaSinHacer": {"es": "Sin hacer", "en": "Not done", "fr": "Non fait", "de": "Nicht gemacht", "it": "Non fatto", "nl": "Niet gedaan", "zh": "未做", "zht": "未做", "bg": "Не е направено", "pl": "Niewykonane", "ro": "Nefăcut"},
    "cuerpoVolverPerfil": {"es": "Volver a su perfil", "en": "Back to your profile", "fr": "Revenir à votre profil", "de": "Zurück zu Ihrem Profil", "it": "Torna al profilo", "nl": "Terug naar uw profiel", "zh": "返回我的资料", "zht": "返回個人檔案", "bg": "Назад към вашия профил", "pl": "Powrót do profilu", "ro": "Înapoi la profil"},
    "cuerpoTemaNoche": {"es": "Cambiar al tema Noche", "en": "Switch to the Night theme", "fr": "Passer au thème Nuit", "de": "Zum Nachtthema wechseln", "it": "Passa al tema Notte", "nl": "Naar het nachtthema", "zh": "切换到夜间模式", "zht": "切換到夜間模式", "bg": "Превключи към тема „Нощ“", "pl": "Przełącz na motyw Noc", "ro": "Treceți la tema Noapte"},
    "cuerpoTemaDia": {"es": "Cambiar al tema Día", "en": "Switch to the Day theme", "fr": "Passer au thème Jour", "de": "Zum Tagthema wechseln", "it": "Passa al tema Giorno", "nl": "Naar het dagthema", "zh": "切换到日间模式", "zht": "切換到日間模式", "bg": "Превключи към тема „Ден“", "pl": "Przełącz na motyw Dzień", "ro": "Treceți la tema Zi"},
    "cuerpoCifras": {"es": "Las cifras", "en": "The figures", "fr": "Les chiffres", "de": "Die Zahlen", "it": "Le cifre", "nl": "De cijfers", "zh": "数字来源", "zht": "數字來源", "bg": "Цифрите", "pl": "Liczby", "ro": "Cifrele"},
    "cuerpoCifrasDe": {"es": "De dónde salen las cifras", "en": "Where the figures come from", "fr": "D’où viennent les chiffres", "de": "Woher die Zahlen kommen", "it": "Da dove vengono le cifre", "nl": "Waar de cijfers vandaan komen", "zh": "数字的来源", "zht": "數字的來源", "bg": "Откъде идват цифрите", "pl": "Skąd pochodzą liczby", "ro": "De unde provin cifrele"},
    "cuerpoPistaToque": {"es": "Toque su cuerpo para anotar una serie", "en": "Tap your body to log a set", "fr": "Touchez votre corps pour noter une série", "de": "Tippen Sie auf Ihren Körper, um einen Satz einzutragen", "it": "Toccare il corpo per annotare una serie", "nl": "Tik op uw lichaam om een set te noteren", "zh": "点按身体即可记录一组", "zht": "點按身體即可記錄一組", "bg": "Докоснете тялото си, за да запишете серия", "pl": "Aby zapisać serię, wystarczy dotknąć ciała", "ro": "Atingeți corpul ca să notați o serie"},
    "cuerpoMasUna": {"es": "+ 1 serie", "en": "+ 1 set", "fr": "+ 1 série", "de": "+ 1 Satz", "it": "+ 1 serie", "nl": "+ 1 set", "zh": "+ 1 组", "zht": "+ 1 組", "bg": "+ 1 серия", "pl": "+ 1 seria", "ro": "+ 1 serie"},
    "cuerpoMasTres": {"es": "Tres series más", "en": "Three more sets", "fr": "Trois séries de plus", "de": "Drei Sätze mehr", "it": "Tre serie in più", "nl": "Drie sets meer", "zh": "增加三组", "zht": "增加三組", "bg": "Още три серии", "pl": "Trzy serie więcej", "ro": "Încă trei serii"},
    "cuerpoSerieQuitada": {"es": "{grupo}: una serie menos", "en": "{grupo}: one set removed", "fr": "{grupo} : une série en moins", "de": "{grupo}: ein Satz weniger", "it": "{grupo}: una serie in meno", "nl": "{grupo}: één set minder", "zh": "{grupo}：减少一组", "zht": "{grupo}：減少一組", "bg": "{grupo}: една серия по-малко", "pl": "{grupo}: jedna seria mniej", "ro": "{grupo}: o serie mai puțin"},
    "cuerpoRefCorta": {"es": "Referencia: 10 series (ACSM)", "en": "Reference: 10 sets (ACSM)", "fr": "Référence : 10 séries (ACSM)", "de": "Referenz: 10 Sätze (ACSM)", "it": "Riferimento: 10 serie (ACSM)", "nl": "Referentie: 10 sets (ACSM)", "zh": "参考值：10 组（ACSM）", "zht": "參考值：10 組（ACSM）", "bg": "Референция: 10 серии (ACSM)", "pl": "Punkt odniesienia: 10 serii (ACSM)", "ro": "Referință: 10 serii (ACSM)"},
    "cuerpoAspectoTitulo": {"es": "Su aspecto", "en": "Your look", "fr": "Votre apparence", "de": "Ihr Aussehen", "it": "Aspetto", "nl": "Uw uiterlijk", "zh": "我的外观", "zht": "我的外觀", "bg": "Вашият външен вид", "pl": "Wygląd", "ro": "Aspectul dumneavoastră"},
    "cuerpoAspectoLema": {"es": "Elija lo que más se le parezca. Solo cambia el dibujo.", "en": "Choose what looks most like you. Only the drawing changes.", "fr": "Choisissez ce qui vous ressemble le plus. Seul le dessin change.", "de": "Wählen Sie, was Ihnen am ähnlichsten ist. Nur die Zeichnung ändert sich.", "it": "Scegliere le opzioni più simili al proprio aspetto. Cambiano solo il disegno.", "nl": "Kies wat het meest op u lijkt. Alleen de tekening verandert.", "zh": "选择最像您的样子。只会改变图像。", "zht": "選擇最像您的樣子。只會改變圖像。", "bg": "Изберете това, което най-много прилича на вас. Променя се само рисунката.", "pl": "Można wybrać to, co najbardziej przypomina własny wygląd. Zmienia się tylko rysunek.", "ro": "Alegeți ce seamănă cel mai mult cu dumneavoastră. Se schimbă doar desenul."},
    "cuerpoAviso3D": {"es": "En 3D todavía no están el pelo rizado ni el moño (salen como afro y coleta), la barba, la gorra y el pañuelo, ni las botas de montaña (salen como zapatillas). En el dibujo pequeño, sí.", "en": "Not yet in 3D: curly hair and the bun (shown as afro and ponytail), the beard, the cap and the headscarf, and hiking boots (shown as trainers). The small drawing does show them.", "fr": "Pas encore en 3D : les cheveux bouclés et le chignon (affichés comme afro et queue-de-cheval), la barbe, la casquette et le foulard, et les chaussures de randonnée (affichées comme des baskets). Le petit dessin les montre.", "de": "Noch nicht in 3D: lockiges Haar und der Dutt (gezeigt als Afro und Pferdeschwanz), der Bart, die Kappe und das Kopftuch sowie die Wanderschuhe (gezeigt als Turnschuhe). Die kleine Zeichnung zeigt sie.", "it": "Non ancora in 3D: i capelli ricci e lo chignon (mostrati come afro e coda), la barba, il cappellino e il foulard, e gli scarponi da trekking (mostrati come scarpe da ginnastica). Il disegno piccolo li mostra.", "nl": "Nog niet in 3D: krullen en de knot (getoond als afro en paardenstaart), de baard, de pet en de hoofddoek, en wandelschoenen (getoond als sportschoenen). De kleine tekening toont ze wel.", "zh": "3D 暂不支持：卷发和发髻（显示为爆炸头和马尾）、胡子、鸭舌帽和头巾，以及登山靴（显示为运动鞋）。小图中仍会显示。", "zht": "3D 暫不支援：捲髮和髮髻（顯示為爆炸頭和馬尾）、鬍子、棒球帽和頭巾，以及登山靴（顯示為運動鞋）。小圖中仍會顯示。", "bg": "В 3D все още липсват: къдравата коса и кокът (показват се като афро и опашка), брадата, шапката с козирка и забрадката, както и туристическите обувки (показват се като маратонки). Малката рисунка ги показва.", "pl": "Jeszcze nie w 3D: kręcone włosy i kok (pokazywane jako afro i kucyk), zarost, czapka z daszkiem i chusta oraz buty trekkingowe (pokazywane jako buty sportowe). Mały rysunek je pokazuje.", "ro": "În 3D încă lipsesc părul creț și cocul (apar ca afro și coadă de cal), barba, șapca și baticul, precum și bocancii de munte (apar ca pantofi sport). În desenul mic apar."},
    "cuerpoStatMin": {"es": "Minutos de movimiento", "en": "Minutes of movement", "fr": "Minutes de mouvement", "de": "Minuten Bewegung", "it": "Minuti di movimento", "nl": "Minuten beweging", "zh": "运动分钟数", "zht": "運動分鐘數", "bg": "Минути движение", "pl": "Minuty ruchu", "ro": "Minute de mișcare"},
    "cuerpoMetaHecha": {"es": "Meta cumplida", "en": "Goal met", "fr": "Objectif atteint", "de": "Ziel erreicht", "it": "Obiettivo raggiunto", "nl": "Doel gehaald", "zh": "已达成目标", "zht": "已達成目標", "bg": "Целта е постигната", "pl": "Cel osiągnięty", "ro": "Obiectiv atins"},
    "cuerpoMetaFuerzaDe": {"es": "de {n} días con fuerza", "en": "of {n} strength days", "fr": "sur {n} jours de renforcement", "de": "von {n} Krafttagen", "it": "di {n} giorni di forza", "nl": "van {n} krachtdagen", "zh": "目标：{n} 天力量训练", "zht": "目標：{n} 天肌力訓練", "bg": "от {n} дни със силови упражнения", "pl": "z {n} dni treningu siłowego", "ro": "din {n} zile de forță"},
    "cuerpoMetaMovDe": {"es": "de {n} min de movimiento", "en": "of {n} min of movement", "fr": "sur {n} min de mouvement", "de": "von {n} Min. Bewegung", "it": "di {n} min di movimento", "nl": "van {n} min beweging", "zh": "目标：{n} 分钟运动", "zht": "目標：{n} 分鐘運動", "bg": "от {n} мин движение", "pl": "z {n} min ruchu", "ro": "din {n} min de mișcare"},
    "cuerpoMetaMovDeEq": {"es": "de {n} min (intensos ×2)", "en": "of {n} min (vigorous ×2)", "fr": "sur {n} min (soutenues ×2)", "de": "von {n} Min. (intensive ×2)", "it": "di {n} min (vigorosi ×2)", "nl": "van {n} min (zware ×2)", "zh": "目标：{n} 分钟（高强度×2）", "zht": "目標：{n} 分鐘（高強度×2）", "bg": "от {n} мин (интензивни ×2)", "pl": "z {n} min (intensywne ×2)", "ro": "din {n} min (cele intense ×2)"},
    "cuerpoMetaGruposDe": {"es": "de {n} grupos trabajados", "en": "of {n} groups worked", "fr": "sur {n} groupes travaillés", "de": "von {n} trainierten Gruppen", "it": "di {n} gruppi allenati", "nl": "van {n} getrainde groepen", "zh": "目标：{n} 个肌群", "zht": "目標：{n} 個肌群", "bg": "от {n} тренирани групи", "pl": "z {n} ćwiczonych grup", "ro": "din {n} grupe lucrate"},
    "cuerpoMin": {"es": "{n} min", "en": "{n} min", "fr": "{n} min", "de": "{n} Min.", "it": "{n} min", "nl": "{n} min", "zh": "{n}分钟", "zht": "{n}分鐘", "bg": "{n} мин", "pl": "{n} min", "ro": "{n} min"},
    "cuerpoMinKm": {"es": "{min} min y {km} km", "en": "{min} min and {km} km", "fr": "{min} min et {km} km", "de": "{min} Min. und {km} km", "it": "{min} min e {km} km", "nl": "{min} min en {km} km", "zh": "{min}分钟和{km}公里", "zht": "{min}分鐘和{km}公里", "bg": "{min} мин и {km} км", "pl": "{min} min i {km} km", "ro": "{min} min și {km} km"},
    "cuerpoSemanaLeyenda": {"es": "Sus últimos 7 días: las series y el movimiento de cada día", "en": "Your last 7 days: each day’s sets and movement", "fr": "Vos 7 derniers jours : les séries et le mouvement de chaque jour", "de": "Ihre letzten 7 Tage: die Sätze und die Bewegung jedes Tages", "it": "Gli ultimi 7 giorni: le serie e il movimento di ogni giorno", "nl": "Uw afgelopen 7 dagen: de sets en de beweging van elke dag", "zh": "过去 7 天：每天的组数和运动", "zht": "過去 7 天：每天的組數和運動", "bg": "Вашите последни 7 дни: сериите и движението за всеки ден", "pl": "Ostatnie 7 dni: serie i ruch każdego dnia", "ro": "Ultimele 7 zile: seriile și mișcarea din fiecare zi"},
    "cuerpoMovAnotar": {"es": "Anotar movimiento", "en": "Log movement", "fr": "Noter du mouvement", "de": "Bewegung eintragen", "it": "Annotare il movimento", "nl": "Beweging noteren", "zh": "记录运动", "zht": "記錄運動", "bg": "Записване на движение", "pl": "Zapisywanie ruchu", "ro": "Notați mișcarea"},
    "cuerpoMovLema": {"es": "Cada deporte, con sus datos: lo que haga en la isla cuenta.", "en": "Each sport with its own data: whatever you do on the island counts.", "fr": "Chaque sport avec ses propres données : tout ce que vous faites sur l’île compte.", "de": "Jede Sportart mit ihren eigenen Daten: Alles, was Sie auf der Insel tun, zählt.", "it": "Ogni sport con i suoi dati: tutto ciò che si fa sull’isola conta.", "nl": "Elke sport met zijn eigen gegevens: alles wat u op het eiland doet, telt.", "zh": "每项运动记录各自的数据：您在岛上做的一切都算数。", "zht": "每項運動記錄各自的資料：您在島上做的一切都算數。", "bg": "Всеки спорт със своите данни: всичко, което правите на острова, се брои.", "pl": "Każdy sport z własnymi danymi: liczy się wszystko, co robi się na wyspie.", "ro": "Fiecare sport, cu datele lui: tot ce faceți pe insulă contează."},
    "cuerpoMovQue": {"es": "Qué ha hecho", "en": "What you did", "fr": "Ce que vous avez fait", "de": "Was Sie gemacht haben", "it": "Che cosa ha fatto", "nl": "Wat u hebt gedaan", "zh": "做了什么", "zht": "做了什麼", "bg": "Какво направихте", "pl": "Rodzaj ruchu", "ro": "Ce ați făcut"},
    "cuerpoMovMinutos": {"es": "Minutos", "en": "Minutes", "fr": "Minutes", "de": "Minuten", "it": "Minuti", "nl": "Minuten", "zh": "分钟", "zht": "分鐘", "bg": "Минути", "pl": "Minuty", "ro": "Minute"},
    "cuerpoMovMenos5": {"es": "5 minutos menos", "en": "5 minutes less", "fr": "5 minutes de moins", "de": "5 Minuten weniger", "it": "5 minuti in meno", "nl": "5 minuten minder", "zh": "减少 5 分钟", "zht": "減少 5 分鐘", "bg": "5 минути по-малко", "pl": "5 minut mniej", "ro": "Cu 5 minute mai puțin"},
    "cuerpoMovMas5": {"es": "5 minutos más", "en": "5 minutes more", "fr": "5 minutes de plus", "de": "5 Minuten mehr", "it": "5 minuti in più", "nl": "5 minuten meer", "zh": "增加 5 分钟", "zht": "增加 5 分鐘", "bg": "5 минути повече", "pl": "5 minut więcej", "ro": "Cu 5 minute mai mult"},
    "cuerpoMovKm": {"es": "Kilómetros", "en": "Kilometres", "fr": "Kilomètres", "de": "Kilometer", "it": "Chilometri", "nl": "Kilometers", "zh": "公里数", "zht": "公里數", "bg": "Километри", "pl": "Kilometry", "ro": "Kilometri"},
    "cuerpoMovMenosKm": {"es": "Medio kilómetro menos", "en": "Half a kilometre less", "fr": "Un demi-kilomètre de moins", "de": "Einen halben Kilometer weniger", "it": "Mezzo chilometro in meno", "nl": "Een halve kilometer minder", "zh": "减少半公里", "zht": "減少半公里", "bg": "Половин километър по-малко", "pl": "Pół kilometra mniej", "ro": "Cu jumătate de kilometru mai puțin"},
    "cuerpoMovMasKm": {"es": "Medio kilómetro más", "en": "Half a kilometre more", "fr": "Un demi-kilomètre de plus", "de": "Einen halben Kilometer mehr", "it": "Mezzo chilometro in più", "nl": "Een halve kilometer meer", "zh": "增加半公里", "zht": "增加半公里", "bg": "Половин километър повече", "pl": "Pół kilometra więcej", "ro": "Cu jumătate de kilometru mai mult"},
    "cuerpoMovBoton": {"es": "Anotar {que}", "en": "Log {que}", "fr": "Noter {que}", "de": "{que} eintragen", "it": "Annota {que}", "nl": "{que} noteren", "zh": "记录 {que}", "zht": "記錄 {que}", "bg": "Запиши {que}", "pl": "Zapisz {que}", "ro": "Notați {que}"},
    "cuerpoMovAnotado": {"es": "{tipo}: {que} anotados", "en": "{tipo}: {que} logged", "fr": "{tipo} : {que} notés", "de": "{tipo}: {que} eingetragen", "it": "{tipo}: {que} annotati", "nl": "{tipo}: {que} genoteerd", "zh": "{tipo}：已记录 {que}", "zht": "{tipo}：已記錄 {que}", "bg": "{tipo}: записани {que}", "pl": "{tipo}: zapisano {que}", "ro": "{tipo}: s-au notat {que}"},
    "cuerpoMovSinHistorial": {"es": "Aún no hay movimiento anotado.", "en": "No movement logged yet.", "fr": "Aucun mouvement noté pour l’instant.", "de": "Noch keine Bewegung eingetragen.", "it": "Ancora nessun movimento annotato.", "nl": "Nog geen beweging genoteerd.", "zh": "尚未记录运动。", "zht": "尚未記錄運動。", "bg": "Все още няма записано движение.", "pl": "Nie zapisano jeszcze żadnego ruchu.", "ro": "Încă nu este notată nicio mișcare."},
    "cuerpoMov_caminar": {"es": "Caminar", "en": "Walking", "fr": "Marche", "de": "Gehen", "it": "Camminata", "nl": "Wandelen", "zh": "步行", "zht": "步行", "bg": "Ходене", "pl": "Spacer", "ro": "Mers pe jos"},
    "cuerpoMov_senderismo": {"es": "Senderismo", "en": "Hiking", "fr": "Randonnée", "de": "Wandern", "it": "Escursionismo", "nl": "Bergwandelen", "zh": "徒步", "zht": "健行", "bg": "Планински преход", "pl": "Wędrówka", "ro": "Drumeții"},
    "cuerpoMov_correr": {"es": "Correr", "en": "Running", "fr": "Course à pied", "de": "Laufen", "it": "Corsa", "nl": "Hardlopen", "zh": "跑步", "zht": "跑步", "bg": "Бягане", "pl": "Bieganie", "ro": "Alergare"},
    "cuerpoMov_nadar": {"es": "Nadar", "en": "Swimming", "fr": "Natation", "de": "Schwimmen", "it": "Nuoto", "nl": "Zwemmen", "zh": "游泳", "zht": "游泳", "bg": "Плуване", "pl": "Pływanie", "ro": "Înot"},
    "cuerpoMov_bici": {"es": "Bici", "en": "Cycling", "fr": "Vélo", "de": "Radfahren", "it": "Bici", "nl": "Fietsen", "zh": "骑车", "zht": "騎車", "bg": "Колело", "pl": "Rower", "ro": "Bicicletă"},
    "cuerpoRecoMovAdulto": {"es": "La OMS (2020) recomienda a los adultos de 150 a 300 minutos de actividad moderada a la semana, como caminar a buen paso, o de 75 a 150 de actividad intensa, como correr: cada minuto intenso cuenta por dos.", "en": "The WHO (2020) recommends that adults do 150 to 300 minutes of moderate activity a week, such as brisk walking, or 75 to 150 minutes of vigorous activity, such as running: each vigorous minute counts as two.", "fr": "L’OMS (2020) recommande aux adultes 150 à 300 minutes d’activité modérée par semaine, comme la marche rapide, ou 75 à 150 minutes d’activité soutenue, comme la course : chaque minute soutenue compte double.", "de": "Die WHO (2020) empfiehlt Erwachsenen pro Woche 150 bis 300 Minuten Aktivität mit moderater Intensität, etwa zügiges Gehen, oder 75 bis 150 Minuten mit hoher Intensität, etwa Laufen: Jede Minute mit hoher Intensität zählt doppelt.", "it": "L’OMS (2020) raccomanda agli adulti da 150 a 300 minuti di attività moderata a settimana, come camminare a passo svelto, o da 75 a 150 di attività vigorosa, come correre: ogni minuto vigoroso conta doppio.", "nl": "De WHO (2020) raadt volwassenen per week 150 tot 300 minuten matige activiteit aan, zoals stevig wandelen, of 75 tot 150 minuten zware activiteit, zoals hardlopen: elke zware minuut telt dubbel.", "zh": "世卫组织（2020）建议成年人每周进行 150 至 300 分钟中等强度活动（如快走），或 75 至 150 分钟高强度活动（如跑步）：一分钟高强度算作两分钟。", "zht": "世界衛生組織（2020）建議成年人每週進行 150 至 300 分鐘中等強度活動（如快走），或 75 至 150 分鐘高強度活動（如跑步）：一分鐘高強度算作兩分鐘。", "bg": "СЗО (2020) препоръчва на възрастните от 150 до 300 минути умерена активност седмично, например бързо ходене, или от 75 до 150 минути интензивна, например бягане: всяка интензивна минута се брои за две.", "pl": "WHO (2020) zaleca dorosłym od 150 do 300 minut umiarkowanej aktywności tygodniowo, np. szybkiego marszu, albo od 75 do 150 minut intensywnej, np. biegania: każda minuta intensywna liczy się podwójnie.", "ro": "OMS (2020) recomandă adulților între 150 și 300 de minute de activitate moderată pe săptămână, cum ar fi mersul în pas alert, sau între 75 și 150 de minute de activitate intensă, cum ar fi alergarea: fiecare minut intens contează dublu."},
    "cuerpoRecoMovJoven": {"es": "De 5 a 17 años, la OMS (2020) recomienda una media de 60 minutos al día de actividad moderada o intensa: 420 a la semana.", "en": "For ages 5 to 17, the WHO (2020) recommends an average of 60 minutes a day of moderate or vigorous activity: 420 a week.", "fr": "De 5 à 17 ans, l’OMS (2020) recommande en moyenne 60 minutes par jour d’activité modérée ou intense : 420 par semaine.", "de": "Für 5- bis 17-Jährige empfiehlt die WHO (2020) im Durchschnitt 60 Minuten moderate oder intensive Aktivität pro Tag: 420 pro Woche.", "it": "Dai 5 ai 17 anni l’OMS (2020) raccomanda in media 60 minuti al giorno di attività moderata o intensa: 420 a settimana.", "nl": "Voor 5- tot 17-jarigen raadt de WHO (2020) gemiddeld 60 minuten per dag matige of intensieve activiteit aan: 420 per week.", "zh": "世卫组织（2020）建议 5–17 岁的儿童青少年平均每天进行 60 分钟中等或高强度活动：每周 420 分钟。", "zht": "世界衛生組織（2020）建議 5–17 歲的兒童及青少年平均每天進行 60 分鐘中等或高強度活動：每週 420 分鐘。", "bg": "За възрастта от 5 до 17 години СЗО (2020) препоръчва средно 60 минути на ден умерена или интензивна активност: 420 седмично.", "pl": "Dzieciom i młodzieży w wieku 5–17 lat WHO (2020) zaleca średnio 60 minut dziennie umiarkowanej lub intensywnej aktywności: 420 tygodniowo.", "ro": "Între 5 și 17 ani, OMS (2020) recomandă în medie 60 de minute pe zi de activitate moderată sau intensă: 420 de minute pe săptămână."},
    "cuerpoHoyTitulo": {"es": "Hoy en la isla", "en": "Today on the island", "fr": "Aujourd’hui sur l’île", "de": "Heute auf der Insel", "it": "Oggi sull’isola", "nl": "Vandaag op het eiland", "zh": "今天在岛上", "zht": "今天在島上", "bg": "Днес на острова", "pl": "Dziś na wyspie", "ro": "Azi pe insulă"},
    "cuerpoHoyZona": {"es": "Zona del tiempo", "en": "Weather zone", "fr": "Zone météo", "de": "Wetterzone", "it": "Zona del meteo", "nl": "Weerzone", "zh": "天气区域", "zht": "天氣區域", "bg": "Зона за времето", "pl": "Strefa pogody", "ro": "Zona pentru vreme"},
    "cuerpoHoyUv": {"es": "UV {n} · {cat}", "en": "UV {n} · {cat}", "fr": "UV {n} · {cat}", "de": "UV {n} · {cat}", "it": "UV {n} · {cat}", "nl": "UV {n} · {cat}", "zh": "紫外线 {n} · {cat}", "zht": "紫外線 {n} · {cat}", "bg": "UV индекс {n} · {cat}", "pl": "UV {n} · {cat}", "ro": "UV {n} · {cat}"},
    "cuerpoHoyUvMax": {"es": "UV máx. hoy {n}", "en": "UV max today {n}", "fr": "UV max. aujourd’hui {n}", "de": "UV max. heute {n}", "it": "UV max oggi {n}", "nl": "UV max. vandaag {n}", "zh": "今日最高紫外线 {n}", "zht": "今日最高紫外線 {n}", "bg": "Макс. UV днес {n}", "pl": "Maks. UV dziś {n}", "ro": "UV max. azi {n}"},
    "cuerpoUvBajo": {"es": "bajo", "en": "low", "fr": "faible", "de": "niedrig", "it": "basso", "nl": "laag", "zh": "低", "zht": "低", "bg": "нисък", "pl": "niski", "ro": "scăzut"},
    "cuerpoUvModerado": {"es": "moderado", "en": "moderate", "fr": "modéré", "de": "mäßig", "it": "moderato", "nl": "matig", "zh": "中等", "zht": "中等", "bg": "умерен", "pl": "umiarkowany", "ro": "moderat"},
    "cuerpoUvAlto": {"es": "alto", "en": "high", "fr": "élevé", "de": "hoch", "it": "alto", "nl": "hoog", "zh": "高", "zht": "高", "bg": "висок", "pl": "wysoki", "ro": "ridicat"},
    "cuerpoUvMuyAlto": {"es": "muy alto", "en": "very high", "fr": "très élevé", "de": "sehr hoch", "it": "molto alto", "nl": "zeer hoog", "zh": "很高", "zht": "很高", "bg": "много висок", "pl": "bardzo wysoki", "ro": "foarte ridicat"},
    "cuerpoUvExtremo": {"es": "extremo", "en": "extreme", "fr": "extrême", "de": "extrem", "it": "estremo", "nl": "extreem", "zh": "极高", "zht": "極高", "bg": "екстремен", "pl": "ekstremalny", "ro": "extrem"},
    "cuerpoHoyMar": {"es": "Mar {n}°", "en": "Sea {n}°", "fr": "Mer {n}°", "de": "Meer {n}°", "it": "Mare {n}°", "nl": "Zee {n}°", "zh": "海水 {n}°", "zht": "海水 {n}°", "bg": "Море {n}°", "pl": "Morze {n}°", "ro": "Marea {n}°"},
    "cuerpoHoyLluvia": {"es": "Lluvia", "en": "Rain", "fr": "Pluie", "de": "Regen", "it": "Pioggia", "nl": "Regen", "zh": "降雨", "zht": "降雨", "bg": "Дъжд", "pl": "Deszcz", "ro": "Ploaie"},
    "cuerpoHoyNieve": {"es": "Nieve", "en": "Snow", "fr": "Neige", "de": "Schnee", "it": "Neve", "nl": "Sneeuw", "zh": "降雪", "zht": "降雪", "bg": "Сняг", "pl": "Śnieg", "ro": "Ninsoare"},
    "cuerpoHoyCargando": {"es": "Consultando el tiempo…", "en": "Checking the weather…", "fr": "Consultation de la météo…", "de": "Wetter wird abgefragt…", "it": "Consultazione del meteo…", "nl": "Het weer wordt opgehaald…", "zh": "正在查询天气…", "zht": "正在查詢天氣…", "bg": "Проверка на времето…", "pl": "Sprawdzanie pogody…", "ro": "Se consultă vremea…"},
    "cuerpoHoySinDatos": {"es": "Sin datos del tiempo ahora. Compruebe la conexión.", "en": "No weather data right now. Check your connection.", "fr": "Pas de données météo pour l’instant. Vérifiez la connexion.", "de": "Gerade keine Wetterdaten. Prüfen Sie die Verbindung.", "it": "Nessun dato meteo al momento. Controllare la connessione.", "nl": "Nu geen weergegevens. Controleer de verbinding.", "zh": "目前没有天气数据。请检查网络连接。", "zht": "目前沒有天氣資料。請檢查網路連線。", "bg": "Няма данни за времето сега. Проверете връзката.", "pl": "Brak danych pogodowych. Warto sprawdzić połączenie.", "ro": "Momentan nu există date despre vreme. Verificați conexiunea."},
    "cuerpoHoyFuente": {"es": "Open-Meteo, a las {h}", "en": "Open-Meteo, at {h}", "fr": "Open-Meteo, à {h}", "de": "Open-Meteo, um {h}", "it": "Open-Meteo, alle {h}", "nl": "Open-Meteo, om {h}", "zh": "来自 Open-Meteo，{h}", "zht": "來自 Open-Meteo，{h}", "bg": "Open-Meteo, в {h}", "pl": "Open-Meteo, o {h}", "ro": "Open-Meteo, la ora {h}"},
    "cuerpoHoyFuenteVieja": {"es": "Open-Meteo, de hace {n} h (sin conexión ahora)", "en": "Open-Meteo, from {n} h ago (no connection right now)", "fr": "Open-Meteo, il y a {n} h (pas de connexion pour l’instant)", "de": "Open-Meteo, vor {n} Std. (gerade keine Verbindung)", "it": "Open-Meteo, di {n} h fa (ora senza connessione)", "nl": "Open-Meteo, van {n} u geleden (nu geen verbinding)", "zh": "Open-Meteo，{n} 小时前（当前无网络连接）", "zht": "Open-Meteo，{n} 小時前（目前無網路連線）", "bg": "Open-Meteo, отпреди {n} ч (сега няма връзка)", "pl": "Open-Meteo, sprzed {n} godz. (teraz brak połączenia)", "ro": "Open-Meteo, de acum {n} h (momentan fără conexiune)"},
    "cuerpoHoyPrimero": {"es": "Un buen primer paso: toque una zona de su cuerpo y anote lo que haga hoy.", "en": "A good first step: tap a part of your body and log what you do today.", "fr": "Un bon premier pas : touchez une zone de votre corps et notez ce que vous faites aujourd’hui.", "de": "Ein guter erster Schritt: Tippen Sie auf eine Körperzone und tragen Sie ein, was Sie heute tun.", "it": "Un buon primo passo: toccare una zona del corpo e annotare cosa si fa oggi.", "nl": "Een goede eerste stap: tik op een lichaamszone en noteer wat u vandaag doet.", "zh": "好的第一步：点按身体的一个部位，记录您今天做的运动。", "zht": "好的第一步：點按身體的一個部位，記錄您今天做的運動。", "bg": "Добра първа стъпка: докоснете зона от тялото си и запишете какво правите днес.", "pl": "Dobry pierwszy krok: wystarczy dotknąć strefy ciała i zapisać, co robi się dzisiaj.", "ro": "Un prim pas bun: atingeți o zonă a corpului și notați ce faceți azi."},
    "cuerpoHoyFaltaFuerza": {"es": "Le falta {n} día de fuerza para cerrar la semana.|Le faltan {n} días de fuerza para cerrar la semana.", "en": "You need {n} more strength day to close the week.|You need {n} more strength days to close the week.", "fr": "Il vous manque {n} jour de renforcement pour boucler la semaine.|Il vous manque {n} jours de renforcement pour boucler la semaine.", "de": "Ihnen fehlt noch {n} Krafttag, um die Woche zu schließen.|Ihnen fehlen noch {n} Krafttage, um die Woche zu schließen.", "it": "Manca {n} giorno di forza per chiudere la settimana.|Mancano {n} giorni di forza per chiudere la settimana.", "nl": "U mist nog {n} krachtdag om de week rond te maken.|U mist nog {n} krachtdagen om de week rond te maken.", "zh": "再有 {n} 天力量训练就能完成本周。", "zht": "再有 {n} 天肌力訓練就能完成本週。", "bg": "Остава ви {n} ден със силови упражнения, за да затворите седмицата.|Остават ви {n} дни със силови упражнения, за да затворите седмицата.", "pl": "Do zamknięcia tygodnia brakuje {n} dnia treningu siłowego.|Do zamknięcia tygodnia brakuje {n} dni treningu siłowego.|Do zamknięcia tygodnia brakuje {n} dni treningu siłowego.", "ro": "Vă mai lipsește {n} zi de forță ca să încheiați săptămâna.|Vă mai lipsesc {n} zile de forță ca să încheiați săptămâna.|Vă mai lipsesc {n} de zile de forță ca să încheiați săptămâna."},
    "cuerpoHoySinAnotar": {"es": "Aún sin anotar: {lista}.", "en": "Not logged yet: {lista}.", "fr": "Pas encore noté : {lista}.", "de": "Noch nicht eingetragen: {lista}.", "it": "Ancora da annotare: {lista}.", "nl": "Nog niet genoteerd: {lista}.", "zh": "尚未记录：{lista}。", "zht": "尚未記錄：{lista}。", "bg": "Все още незаписани: {lista}.", "pl": "Jeszcze niezapisane: {lista}.", "ro": "Încă nenotate: {lista}."},
    "cuerpoHoyParaDeporte": {"es": "Para {deporte}, aún sin anotar: {lista}.", "en": "For {deporte}, not logged yet: {lista}.", "fr": "Pour {deporte}, pas encore noté : {lista}.", "de": "Für {deporte} noch nicht eingetragen: {lista}.", "it": "Per {deporte}, ancora da annotare: {lista}.", "nl": "Voor {deporte} nog niet genoteerd: {lista}.", "zh": "{deporte}方面，尚未记录：{lista}。", "zht": "{deporte}方面，尚未記錄：{lista}。", "bg": "За {deporte}, все още незаписани: {lista}.", "pl": "Dla {deporte} jeszcze niezapisane: {lista}.", "ro": "Pentru {deporte}, încă nenotate: {lista}."},
    "cuerpoHoyFaltaMin": {"es": "Le falta {n} minuto de movimiento para cerrar la semana.|Le faltan {n} minutos de movimiento para cerrar la semana.", "en": "You need {n} more minute of movement to close the week.|You need {n} more minutes of movement to close the week.", "fr": "Il vous manque {n} minute de mouvement pour boucler la semaine.|Il vous manque {n} minutes de mouvement pour boucler la semaine.", "de": "Ihnen fehlt noch {n} Minute Bewegung, um die Woche zu schließen.|Ihnen fehlen noch {n} Minuten Bewegung, um die Woche zu schließen.", "it": "Manca {n} minuto di movimento per chiudere la settimana.|Mancano {n} minuti di movimento per chiudere la settimana.", "nl": "U mist nog {n} minuut beweging om de week rond te maken.|U mist nog {n} minuten beweging om de week rond te maken.", "zh": "本周还需再运动 {n} 分钟，才能完成每周目标。", "zht": "本週還需再運動 {n} 分鐘，才能完成每週目標。", "bg": "Остава ви {n} минута движение, за да затворите седмицата.|Остават ви {n} минути движение, за да затворите седмицата.", "pl": "Do zamknięcia tygodnia brakuje {n} minuty ruchu.|Do zamknięcia tygodnia brakuje {n} minut ruchu.|Do zamknięcia tygodnia brakuje {n} minut ruchu.", "ro": "Vă mai lipsește {n} minut de mișcare ca să încheiați săptămâna.|Vă mai lipsesc {n} minute de mișcare ca să încheiați săptămâna.|Vă mai lipsesc {n} de minute de mișcare ca să încheiați săptămâna."},
    "cuerpoHoyCumplida": {"es": "Semana cumplida: fuerza y movimiento. Lo que haga hoy es de regalo.", "en": "Week complete: strength and movement. Anything you do today is a bonus.", "fr": "Semaine bouclée : renforcement et mouvement. Ce que vous faites aujourd’hui est en plus.", "de": "Woche geschafft: Kraft und Bewegung. Was Sie heute tun, ist Zugabe.", "it": "Settimana completa: forza e movimento. Quello che si fa oggi è un regalo.", "nl": "Week volbracht: kracht en beweging. Wat u vandaag doet, is extra.", "zh": "本周已完成：力量和运动。今天做的都是额外收获。", "zht": "本週已完成：肌力和運動。今天做的都是額外收穫。", "bg": "Седмицата е изпълнена: сила и движение. Каквото направите днес, е подарък.", "pl": "Tydzień zaliczony: siła i ruch. Wszystko, co dziś się zrobi, jest bonusem.", "ro": "Săptămână încheiată: forță și mișcare. Ce faceți azi e un bonus."},
    "cuerpoHoySol8": {"es": "Con un UV máximo de {n} hoy, la OMS pide evitar el sol del mediodía (aquí, de {a} a {b}): sombra, camiseta, crema y sombrero.", "en": "With a peak UV index of {n} today, the WHO says to avoid the midday sun (here, from {a} to {b}): shade, shirt, sunscreen and hat.", "fr": "Avec un indice UV maximal de {n} aujourd’hui, l’OMS demande d’éviter le soleil de la mi-journée (ici, de {a} à {b}) : ombre, t-shirt, crème et chapeau.", "de": "Bei einem UV-Index von maximal {n} heute rät die WHO, die Mittagssonne zu meiden (hier von {a} bis {b}): Schatten, Shirt, Sonnencreme und Hut.", "it": "Con un indice UV massimo di {n} oggi, l’OMS chiede di evitare il sole di mezzogiorno (qui dalle {a} alle {b}): ombra, maglietta, crema e cappello.", "nl": "Bij een maximale UV-index van {n} vandaag vraagt de WHO de middagzon te mijden (hier van {a} tot {b}): schaduw, shirt, zonnebrand en hoed.", "zh": "今日最高紫外线指数 {n}：世卫组织建议避开正午阳光（此地 {a} 至 {b}），并注意遮阴、穿上衣、涂防晒霜、戴帽子。", "zht": "今日最高紫外線指數 {n}：世界衛生組織建議避開正午陽光（此地 {a} 至 {b}），並注意遮蔭、穿上衣、塗防曬乳、戴帽子。", "bg": "При максимален UV индекс {n} днес СЗО препоръчва да избягвате обедното слънце (тук от {a} до {b}): сянка, тениска, крем и шапка.", "pl": "Przy maksymalnym indeksie UV {n} dziś WHO zaleca unikać słońca w południe (tutaj od {a} do {b}): cień, koszulka, krem i kapelusz.", "ro": "Cu un indice UV maxim de {n} azi, OMS recomandă să evitați soarele de la prânz (aici, între {a} și {b}): umbră, tricou, cremă și pălărie."},
    "cuerpoHoySol3": {"es": "Con un UV máximo de {n} hoy, la OMS pide sombra al mediodía (aquí, de {a} a {b}), camiseta, crema y sombrero.", "en": "With a peak UV index of {n} today, the WHO says to seek shade at midday (here, from {a} to {b}), plus shirt, sunscreen and hat.", "fr": "Avec un indice UV maximal de {n} aujourd’hui, l’OMS demande de l’ombre à la mi-journée (ici, de {a} à {b}), un t-shirt, de la crème et un chapeau.", "de": "Bei einem UV-Index von maximal {n} heute rät die WHO zu Schatten in der Mittagszeit (hier von {a} bis {b}), Shirt, Sonnencreme und Hut.", "it": "Con un indice UV massimo di {n} oggi, l’OMS chiede ombra a mezzogiorno (qui dalle {a} alle {b}), maglietta, crema e cappello.", "nl": "Bij een maximale UV-index van {n} vandaag vraagt de WHO schaduw rond het middaguur (hier van {a} tot {b}), een shirt, zonnebrand en een hoed.", "zh": "今日最高紫外线指数 {n}：世卫组织建议正午时分（此地 {a} 至 {b}）寻找遮阴，并穿上衣、涂防晒霜、戴帽子。", "zht": "今日最高紫外線指數 {n}：世界衛生組織建議正午時分（此地 {a} 至 {b}）尋找遮蔭，並穿上衣、塗防曬乳、戴帽子。", "bg": "При максимален UV индекс {n} днес СЗО препоръчва сянка по обед (тук от {a} до {b}), тениска, крем и шапка.", "pl": "Przy maksymalnym indeksie UV {n} dziś WHO zaleca cień w południe (tutaj od {a} do {b}), koszulkę, krem i kapelusz.", "ro": "Cu un indice UV maxim de {n} azi, OMS recomandă umbră la prânz (aici, între {a} și {b}), tricou, cremă și pălărie."},
    "cuerpoIslaTitulo": {"es": "Cruce la isla", "en": "Cross the island", "fr": "Traversez l’île", "de": "Die Insel durchqueren", "it": "Attraversare l’isola", "nl": "Steek het eiland over", "zh": "穿越全岛", "zht": "穿越全島", "bg": "Прекосете острова", "pl": "Przejście przez wyspę", "ro": "Traversați insula"},
    "cuerpoIslaSub": {"es": "El GR 131, de La Esperanza a Arona, con los kilómetros que anote aquí.", "en": "The GR 131, from La Esperanza to Arona, with the kilometres you log here.", "fr": "Le GR 131, de La Esperanza à Arona, avec les kilomètres que vous notez ici.", "de": "Der GR 131 von La Esperanza nach Arona, mit den Kilometern, die Sie hier eintragen.", "it": "Il GR 131, da La Esperanza ad Arona, con i chilometri che si annotano qui.", "nl": "De GR 131, van La Esperanza naar Arona, met de kilometers die u hier noteert.", "zh": "GR 131 步道，从 La Esperanza 到 Arona，用您在这里记录的公里数前进。", "zht": "GR 131 步道，從 La Esperanza 到 Arona，用您在這裡記錄的公里數前進。", "bg": "GR 131, от Ла Есперанса до Арона, с километрите, които отбележите тук.", "pl": "Szlak GR 131, z La Esperanza do Arony, z kilometrami zapisanymi tutaj.", "ro": "Traseul GR 131, între La Esperanza și Arona, cu kilometrii pe care îi notați aici."},
    "cuerpoIslaDe": {"es": "de {n} km", "en": "of {n} km", "fr": "sur {n} km", "de": "von {n} km", "it": "di {n} km", "nl": "van {n} km", "zh": "共 {n} 公里", "zht": "共 {n} 公里", "bg": "от {n} км", "pl": "z {n} km", "ro": "din {n} km"},
    "cuerpoIslaSiguiente": {"es": "Siguiente parada: {parada}, a {km}.", "en": "Next stop: {parada}, {km} to go.", "fr": "Prochaine étape : {parada}, dans {km}.", "de": "Nächster Halt: {parada}, noch {km}.", "it": "Prossima tappa: {parada}, tra {km}.", "nl": "Volgende halte: {parada}, over {km}.", "zh": "下一站：{parada}，还有 {km}。", "zht": "下一站：{parada}，還有 {km}。", "bg": "Следваща спирка: {parada}, след {km}.", "pl": "Następny przystanek: {parada}, za {km}.", "ro": "Următoarea oprire: {parada}, la {km}."},
    "cuerpoIslaCruzada": {"es": "Ha cruzado la isla: de La Esperanza a Arona.", "en": "You have crossed the island: from La Esperanza to Arona.", "fr": "Vous avez traversé l’île : de La Esperanza à Arona.", "de": "Sie haben die Insel durchquert: von La Esperanza nach Arona.", "it": "Isola attraversata: da La Esperanza ad Arona.", "nl": "U bent het eiland overgestoken: van La Esperanza naar Arona.", "zh": "您已穿越全岛：从 La Esperanza 到 Arona。", "zht": "您已穿越全島：從 La Esperanza 到 Arona。", "bg": "Прекосихте острова: от Ла Есперанса до Арона.", "pl": "Wyspa przebyta: z La Esperanza do Arony.", "ro": "Ați traversat insula: din La Esperanza până la Arona."},
    "cuerpoIslaEsquema": {"es": "Esquema", "en": "Sketch", "fr": "Schéma", "de": "Schema", "it": "Schema", "nl": "Schets", "zh": "示意图", "zht": "示意圖", "bg": "Схема", "pl": "Schemat", "ro": "Schemă"},
    "cuerpoIslaMapaAria": {"es": "Esquema de Tenerife con el GR 131, de La Esperanza a Arona. Lleva {km} km.", "en": "Sketch of Tenerife with the GR 131, from La Esperanza to Arona. You have covered {km} km.", "fr": "Schéma de Tenerife avec le GR 131, de La Esperanza à Arona. Vous en êtes à {km} km.", "de": "Schema von Teneriffa mit dem GR 131 von La Esperanza nach Arona. Sie sind bei {km} km.", "it": "Schema di Tenerife con il GR 131, da La Esperanza ad Arona. Percorsi {km} km.", "nl": "Schets van Tenerife met de GR 131, van La Esperanza naar Arona. U staat op {km} km.", "zh": "标有 GR 131 步道的特内里费示意图，从 La Esperanza 到 Arona。已完成 {km} 公里。", "zht": "標有 GR 131 步道的特內里費示意圖，從 La Esperanza 到 Arona。已完成 {km} 公里。", "bg": "Схема на Тенерифе с GR 131, от Ла Есперанса до Арона. Изминати {km} км.", "pl": "Schemat Teneryfy ze szlakiem GR 131, z La Esperanza do Arony. Przebyto {km} km.", "ro": "Schema insulei Tenerife cu traseul GR 131, între La Esperanza și Arona. Ați parcurs {km} km."},
    "cuerpoIslaFuente": {"es": "El GR 131 Anaga–Chasna mide 85,55 km (Tenerife ON, Cabildo de Tenerife). Las paradas están a los kilómetros acumulados de los tramos de Webtenerife (La Caldera 29,8 · El Portillo 42,9 · Degollada de Guajara 56,0 · Vilaflor 67,3), y Arona, el final, a 85,55. En el mapa, la costa sale de los límites municipales del Cabildo de Tenerife (2015, CC BY) y las paradas, de OpenStreetMap (© colaboradores de OpenStreetMap, ODbL).", "en": "The GR 131 Anaga–Chasna is 85.55 km long (Tenerife ON, Cabildo de Tenerife). The stops are at the running totals of the Webtenerife stage lengths (La Caldera 29.8 · El Portillo 42.9 · Degollada de Guajara 56.0 · Vilaflor 67.3), and Arona, the end, at 85.55. On the map, the coastline comes from the Cabildo de Tenerife municipal boundaries (2015, CC BY) and the stops from OpenStreetMap (© OpenStreetMap contributors, ODbL).", "fr": "Le GR 131 Anaga–Chasna mesure 85,55 km (Tenerife ON, Cabildo de Tenerife). Les étapes sont aux kilomètres cumulés des tronçons de Webtenerife (La Caldera 29,8 · El Portillo 42,9 · Degollada de Guajara 56,0 · Vilaflor 67,3), et Arona, l’arrivée, à 85,55. Sur la carte, la côte vient des limites municipales du Cabildo de Tenerife (2015, CC BY) et les étapes, d’OpenStreetMap (© les contributeurs d’OpenStreetMap, ODbL).", "de": "Der GR 131 Anaga–Chasna ist 85,55 km lang (Tenerife ON, Cabildo de Tenerife). Die Halte liegen bei den aufsummierten Kilometern der Webtenerife-Etappen (La Caldera 29,8 · El Portillo 42,9 · Degollada de Guajara 56,0 · Vilaflor 67,3), Arona, das Ziel, bei 85,55. Auf der Karte stammt die Küste aus den Gemeindegrenzen des Cabildo de Tenerife (2015, CC BY) und die Halte aus OpenStreetMap (© OpenStreetMap-Mitwirkende, ODbL).", "it": "Il GR 131 Anaga–Chasna misura 85,55 km (Tenerife ON, Cabildo de Tenerife). Le tappe sono ai chilometri cumulati dei tratti di Webtenerife (La Caldera 29,8 · El Portillo 42,9 · Degollada de Guajara 56,0 · Vilaflor 67,3), e Arona, l’arrivo, a 85,55. Nella mappa, la costa viene dai confini municipali del Cabildo de Tenerife (2015, CC BY) e le tappe da OpenStreetMap (© collaboratori di OpenStreetMap, ODbL).", "nl": "De GR 131 Anaga–Chasna is 85,55 km lang (Tenerife ON, Cabildo de Tenerife). De haltes liggen op de opgetelde kilometers van de Webtenerife-etappes (La Caldera 29,8 · El Portillo 42,9 · Degollada de Guajara 56,0 · Vilaflor 67,3), en Arona, het eindpunt, op 85,55. Op de kaart komt de kust uit de gemeentegrenzen van het Cabildo de Tenerife (2015, CC BY) en komen de haltes uit OpenStreetMap (© OpenStreetMap-bijdragers, ODbL).", "zh": "GR 131 Anaga–Chasna 步道全长 85.55 公里（Tenerife ON，特内里费岛议会）。各站点位于 Webtenerife 各段长度的累计公里处（La Caldera 29.8 · El Portillo 42.9 · Degollada de Guajara 56.0 · Vilaflor 67.3），终点 Arona 位于 85.55 公里处。地图中的海岸线来自特内里费岛议会的市镇边界（2015 年，CC BY），站点来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL）。", "zht": "GR 131 Anaga–Chasna 步道全長 85.55 公里（Tenerife ON，特內里費島議會）。各站點位於 Webtenerife 各段長度的累計公里處（La Caldera 29.8 · El Portillo 42.9 · Degollada de Guajara 56.0 · Vilaflor 67.3），終點 Arona 位於 85.55 公里處。地圖中的海岸線來自特內里費島議會的市鎮邊界（2015 年，CC BY），站點來自 OpenStreetMap（© OpenStreetMap 貢獻者，ODbL）。", "bg": "GR 131 Anaga–Chasna е дълъг 85,55 км (Tenerife ON, Cabildo de Tenerife). Спирките са на натрупаните километри от участъците на Webtenerife (La Caldera 29,8 · El Portillo 42,9 · Degollada de Guajara 56,0 · Vilaflor 67,3), а Arona, крайната точка, е на 85,55. На картата брегът е от общинските граници на Cabildo de Tenerife (2015 г., CC BY), а спирките — от OpenStreetMap (© сътрудници на OpenStreetMap, ODbL).", "pl": "Szlak GR 131 Anaga–Chasna ma 85,55 km (Tenerife ON, Cabildo de Tenerife). Przystanki wyznaczają zsumowane długości kolejnych odcinków według Webtenerife (La Caldera 29,8 · El Portillo 42,9 · Degollada de Guajara 56,0 · Vilaflor 67,3), a Arona, koniec szlaku, leży na 85,55. Na mapie linia brzegowa pochodzi z granic gmin opracowanych przez Cabildo de Tenerife (2015 r., CC BY), a przystanki z OpenStreetMap (© autorzy OpenStreetMap, ODbL).", "ro": "Traseul GR 131 Anaga–Chasna are 85,55 km (Tenerife ON, Cabildo de Tenerife). Opririle sunt la kilometrajul cumulat al tronsoanelor de pe Webtenerife (La Caldera 29,8 · El Portillo 42,9 · Degollada de Guajara 56,0 · Vilaflor 67,3), iar Arona, capătul, la 85,55. Pe hartă, coasta provine din limitele municipale publicate de Cabildo de Tenerife (2015, CC BY), iar opririle, din OpenStreetMap (© contribuitorii OpenStreetMap, ODbL)."},
    "cuerpoIslaEsquemaNota": {"es": "El trazado entre paradas es un esquema, no el sendero.", "en": "The line between stops is a sketch, not the trail itself.", "fr": "Le tracé entre les étapes est un schéma, pas le sentier.", "de": "Die Linie zwischen den Halten ist ein Schema, nicht der Weg selbst.", "it": "Il tracciato tra le tappe è uno schema, non il sentiero.", "nl": "De lijn tussen de haltes is een schets, niet het pad zelf.", "zh": "站点之间的线路为示意，并非实际步道。", "zht": "站點之間的線路為示意，並非實際步道。", "bg": "Линията между спирките е схема, а не самата пътека.", "pl": "Linia między przystankami to schemat, nie sam szlak.", "ro": "Linia dintre opriri este o schemă, nu traseul propriu-zis."},
    "cuerpoIslaTrazadoDe": {"es": "El trazado del GR 131 del mapa es el oficial: {fuente}.", "en": "The GR 131 line on the map is the official track: {fuente}.", "fr": "Le tracé du GR 131 sur la carte est le tracé officiel : {fuente}.", "de": "Die Linie des GR 131 auf der Karte ist der offizielle Track: {fuente}.", "it": "Il tracciato del GR 131 sulla mappa è quello ufficiale: {fuente}.", "nl": "De lijn van de GR 131 op de kaart is het officiële tracé: {fuente}.", "zh": "地图中的 GR 131 线路为官方轨迹：{fuente}。", "zht": "地圖中的 GR 131 線路為官方軌跡：{fuente}。", "bg": "Линията на GR 131 на картата е официалното трасе: {fuente}.", "pl": "Linia GR 131 na mapie to oficjalny ślad: {fuente}.", "ro": "Traseul GR 131 de pe hartă este cel oficial: {fuente}."},
    "cuerpoMovNotaPie": {"es": "Los kilómetros a pie avanzan su travesía del GR 131.", "en": "Kilometres on foot move you along the GR 131.", "fr": "Les kilomètres à pied font avancer votre traversée du GR 131.", "de": "Kilometer zu Fuß bringen Sie auf dem GR 131 voran.", "it": "I chilometri a piedi fanno avanzare la traversata del GR 131.", "nl": "Kilometers te voet brengen u verder op de GR 131.", "zh": "步行公里数会推进您的 GR 131 穿越之旅。", "zht": "步行公里數會推進您的 GR 131 穿越之旅。", "bg": "Километрите пеша ви придвижват по GR 131.", "pl": "Kilometry pieszo posuwają wędrówkę szlakiem GR 131.", "ro": "Kilometrii parcurși pe jos se adaugă la traversarea dumneavoastră pe GR 131."},
    "cuerpoMov_kayak": {"es": "Kayak", "en": "Kayaking", "fr": "Kayak", "de": "Kajakfahren", "it": "Kayak", "nl": "Kajakken", "zh": "皮划艇", "zht": "獨木舟", "bg": "Каяк", "pl": "Kajak", "ro": "Caiac"},
    "cuerpoMov_sup": {"es": "Pádel surf", "en": "Stand-up paddle", "fr": "Stand-up paddle", "de": "Stand-up-Paddling", "it": "SUP", "nl": "Suppen", "zh": "桨板", "zht": "立槳", "bg": "Падълборд", "pl": "Deska SUP", "ro": "Stand-up paddle"},
    "cuerpoMov_surf": {"es": "Surf", "en": "Surfing", "fr": "Surf", "de": "Surfen", "it": "Surf", "nl": "Surfen", "zh": "冲浪", "zht": "衝浪", "bg": "Сърф", "pl": "Surfing", "ro": "Surf"},
    "cuerpoMov_windsurf": {"es": "Windsurf y kitesurf", "en": "Windsurfing and kitesurfing", "fr": "Planche à voile et kitesurf", "de": "Windsurfen und Kitesurfen", "it": "Windsurf e kitesurf", "nl": "Windsurfen en kitesurfen", "zh": "帆板和风筝冲浪", "zht": "風帆衝浪和風箏衝浪", "bg": "Уиндсърф и кайтсърф", "pl": "Windsurfing i kitesurfing", "ro": "Windsurfing și kitesurfing"},
    "cuerpoMov_buceo": {"es": "Buceo", "en": "Scuba diving", "fr": "Plongée", "de": "Tauchen", "it": "Immersioni", "nl": "Duiken", "zh": "潜水", "zht": "潛水", "bg": "Гмуркане", "pl": "Nurkowanie", "ro": "Scufundări"},
    "cuerpoMov_golf": {"es": "Golf", "en": "Golf", "fr": "Golf", "de": "Golf", "it": "Golf", "nl": "Golf", "zh": "高尔夫", "zht": "高爾夫", "bg": "Голф", "pl": "Golf", "ro": "Golf"},
    "cuerpoMov_padel": {"es": "Pádel", "en": "Padel", "fr": "Padel", "de": "Padel", "it": "Padel", "nl": "Padel", "zh": "板式网球", "zht": "板式網球", "bg": "Падел", "pl": "Padel", "ro": "Padel"},
    "cuerpoMov_escalada": {"es": "Escalada", "en": "Climbing", "fr": "Escalade", "de": "Klettern", "it": "Arrampicata", "nl": "Klimmen", "zh": "攀岩", "zht": "攀岩", "bg": "Катерене", "pl": "Wspinaczka", "ro": "Escaladă"},
    "cuerpoMov_combate": {"es": "Deportes de combate", "en": "Combat sports", "fr": "Sports de combat", "de": "Kampfsport", "it": "Sport da combattimento", "nl": "Vechtsporten", "zh": "格斗运动", "zht": "格鬥運動", "bg": "Бойни спортове", "pl": "Sporty walki", "ro": "Sporturi de luptă"},
    "cuerpoMov_funcional": {"es": "Entrenamiento funcional", "en": "Functional training", "fr": "Entraînement fonctionnel", "de": "Funktionelles Training", "it": "Allenamento funzionale", "nl": "Functionele training", "zh": "功能性训练", "zht": "功能性訓練", "bg": "Функционална тренировка", "pl": "Trening funkcjonalny", "ro": "Antrenament funcțional"},
    "cuerpoMov_baloncesto": {"es": "Baloncesto y voleibol", "en": "Basketball and volleyball", "fr": "Basket-ball et volley-ball", "de": "Basketball und Volleyball", "it": "Pallacanestro e pallavolo", "nl": "Basketbal en volleybal", "zh": "篮球和排球", "zht": "籃球和排球", "bg": "Баскетбол и волейбол", "pl": "Koszykówka i siatkówka", "ro": "Baschet și volei"},
    "cuerpoMov_futsal": {"es": "Fútbol sala y balonmano", "en": "Futsal and handball", "fr": "Futsal et handball", "de": "Futsal und Handball", "it": "Futsal e pallamano", "nl": "Zaalvoetbal en handbal", "zh": "五人制足球和手球", "zht": "五人制足球和手球", "bg": "Футзал и хандбал", "pl": "Futsal i piłka ręczna", "ro": "Futsal și handbal"},
    "cuerpoMov_squash": {"es": "Squash, bádminton y tenis de mesa", "en": "Squash, badminton and table tennis", "fr": "Squash, badminton et tennis de table", "de": "Squash, Badminton und Tischtennis", "it": "Squash, badminton e tennistavolo", "nl": "Squash, badminton en tafeltennis", "zh": "壁球、羽毛球和乒乓球", "zht": "壁球、羽球和桌球", "bg": "Скуош, бадминтон и тенис на маса", "pl": "Squash, badminton i tenis stołowy", "ro": "Squash, badminton și tenis de masă"},
    "cuerpoMov_baile": {"es": "Baile y Zumba", "en": "Dance and Zumba", "fr": "Danse et Zumba", "de": "Tanz und Zumba", "it": "Ballo e Zumba", "nl": "Dans en Zumba", "zh": "舞蹈和尊巴", "zht": "舞蹈和尊巴", "bg": "Танци и зумба", "pl": "Taniec i Zumba", "ro": "Dans și Zumba"},
    "cuerpoMov_otro": {"es": "Otro deporte", "en": "Another sport", "fr": "Autre sport", "de": "Andere Sportart", "it": "Altro sport", "nl": "Andere sport", "zh": "其他运动", "zht": "其他運動", "bg": "Друг спорт", "pl": "Inny sport", "ro": "Alt sport"},
    "cuerpoMovMetros": {"es": "Metros", "en": "Metres", "fr": "Mètres", "de": "Meter", "it": "Metri", "nl": "Meter", "zh": "米数", "zht": "公尺數", "bg": "Метри", "pl": "Metry", "ro": "Metri"},
    "cuerpoMovMenosM": {"es": "50 metros menos", "en": "50 metres less", "fr": "50 mètres de moins", "de": "50 Meter weniger", "it": "50 metri in meno", "nl": "50 meter minder", "zh": "减少 50 米", "zht": "減少 50 公尺", "bg": "50 метра по-малко", "pl": "50 metrów mniej", "ro": "Cu 50 de metri mai puțin"},
    "cuerpoMovMasM": {"es": "50 metros más", "en": "50 metres more", "fr": "50 mètres de plus", "de": "50 Meter mehr", "it": "50 metri in più", "nl": "50 meter meer", "zh": "增加 50 米", "zht": "增加 50 公尺", "bg": "50 метра повече", "pl": "50 metrów więcej", "ro": "Cu 50 de metri mai mult"},
    "cuerpoMovDes": {"es": "Desnivel positivo (m)", "en": "Elevation gain (m)", "fr": "Dénivelé positif (m)", "de": "Höhenmeter bergauf (m)", "it": "Dislivello positivo (m)", "nl": "Hoogtemeters omhoog (m)", "zh": "累计爬升（米）", "zht": "累計爬升（公尺）", "bg": "Изкачване (м)", "pl": "Przewyższenie (m)", "ro": "Diferență de nivel pozitivă (m)"},
    "cuerpoMovInt": {"es": "Intensidad", "en": "Intensity", "fr": "Intensité", "de": "Intensität", "it": "Intensità", "nl": "Intensiteit", "zh": "强度", "zht": "強度", "bg": "Интензивност", "pl": "Intensywność", "ro": "Intensitate"},
    "cuerpoIntM": {"es": "Moderada", "en": "Moderate", "fr": "Modérée", "de": "Moderat", "it": "Moderata", "nl": "Matig", "zh": "中等强度", "zht": "中等強度", "bg": "Умерена", "pl": "Umiarkowana", "ro": "Moderată"},
    "cuerpoIntV": {"es": "Intensa", "en": "Vigorous", "fr": "Soutenue", "de": "Hoch", "it": "Vigorosa", "nl": "Zwaar", "zh": "高强度", "zht": "高強度", "bg": "Интензивна", "pl": "Intensywna", "ro": "Intensă"},
    "cuerpoIntAyuda": {"es": "Moderada: puede hablar, pero no cantar. Intensa: no puede decir más de unas palabras sin parar a respirar.", "en": "Moderate: you can talk, but not sing. Vigorous: you can't say more than a few words without pausing for breath.", "fr": "Modérée : vous pouvez parler, mais pas chanter. Soutenue : vous ne pouvez pas dire plus de quelques mots sans reprendre votre souffle.", "de": "Moderat: Sie können sprechen, aber nicht singen. Hoch: Sie können nur wenige Worte sagen, ohne Luft holen zu müssen.", "it": "Moderata: riesce a parlare, ma non a cantare. Vigorosa: non riesce a dire più di qualche parola senza fermarsi a respirare.", "nl": "Matig: u kunt praten, maar niet zingen. Zwaar: u kunt maar een paar woorden zeggen zonder op adem te komen.", "zh": "中等强度：能说话，但不能唱歌。高强度：说不了几个字就得停下来喘气。", "zht": "中等強度：能說話，但不能唱歌。高強度：說不了幾個字就得停下來換氣。", "bg": "Умерена: можете да говорите, но не и да пеете. Интензивна: не можете да кажете повече от няколко думи, без да спрете да си поемете дъх.", "pl": "Umiarkowana: można mówić, ale nie śpiewać. Intensywna: nie da się powiedzieć więcej niż kilku słów bez złapania oddechu.", "ro": "Moderată: puteți vorbi, dar nu și cânta. Intensă: nu puteți spune mai mult de câteva cuvinte fără să vă opriți să respirați."},
    "cuerpoIntDoble": {"es": "Para su meta, cada minuto intenso cuenta por dos (OMS).", "en": "For your goal, each vigorous minute counts as two (WHO).", "fr": "Pour votre objectif, chaque minute d’intensité soutenue compte double (OMS).", "de": "Für Ihr Ziel zählt jede Minute mit hoher Intensität doppelt (WHO).", "it": "Per il suo obiettivo, ogni minuto vigoroso conta doppio (OMS).", "nl": "Voor uw doel telt elke zware minuut dubbel (WHO).", "zh": "计入您的目标时，每分钟高强度运动算作两分钟（世卫组织）。", "zht": "計入您的目標時，每分鐘高強度運動算作兩分鐘（世界衛生組織）。", "bg": "За целта ви всяка интензивна минута се брои за две (СЗО).", "pl": "Do celu każda minuta intensywnego wysiłku liczy się podwójnie (WHO).", "ro": "Pentru obiectivul dumneavoastră, fiecare minut intens contează dublu (OMS)."},
    "cuerpoMinM": {"es": "{min} min y {m} m", "en": "{min} min and {m} m", "fr": "{min} min et {m} m", "de": "{min} Min. und {m} m", "it": "{min} min e {m} m", "nl": "{min} min en {m} m", "zh": "{min}分钟和{m}米", "zht": "{min}分鐘和{m}公尺", "bg": "{min} мин и {m} м", "pl": "{min} min i {m} m", "ro": "{min} min și {m} m"},
    "cuerpoMovNotaElige": {"es": "Su distancia no cuenta para el GR 131, salvo que lo elija en «{seccion}».", "en": "This distance doesn't count towards the GR 131 unless you choose it in «{seccion}».", "fr": "Sa distance ne compte pas pour le GR 131, sauf si vous le choisissez dans «{seccion}».", "de": "Die Strecke zählt nicht für den GR 131, außer Sie wählen es unter «{seccion}».", "it": "La distanza non conta per il GR 131, a meno che non lo scelga in «{seccion}».", "nl": "De afstand telt niet mee voor de GR 131, tenzij u dat kiest bij «{seccion}».", "zh": "这项距离不计入 GR 131，除非您在「{seccion}」中选择计入。", "zht": "這項距離不計入 GR 131，除非您在「{seccion}」中選擇計入。", "bg": "Разстоянието не се брои за GR 131, освен ако не го изберете в «{seccion}».", "pl": "Dystans nie liczy się do GR 131, chyba że zostanie to wybrane w sekcji «{seccion}».", "ro": "Distanța nu contează pentru GR 131, decât dacă alegeți asta în „{seccion}”."},
    "cuerpoMovNotaElegido": {"es": "Su distancia también cuenta para su travesía del GR 131: lo eligió en «{seccion}».", "en": "This distance also counts towards your GR 131 crossing: you chose it in «{seccion}».", "fr": "Sa distance compte aussi pour votre traversée du GR 131 : vous l’avez choisi dans «{seccion}».", "de": "Die Strecke zählt auch für Ihre Durchquerung auf dem GR 131: so gewählt unter «{seccion}».", "it": "La distanza conta anche per la sua traversata del GR 131: lo ha scelto in «{seccion}».", "nl": "De afstand telt ook mee voor uw tocht over de GR 131: zo gekozen bij «{seccion}».", "zh": "这项距离也计入您的 GR 131 之旅：您在「{seccion}」中选择了计入。", "zht": "這項距離也計入您的 GR 131 之旅：您在「{seccion}」中選擇了計入。", "bg": "Разстоянието се брои и за прехода ви по GR 131: избрахте го в «{seccion}».", "pl": "Dystans liczy się też do przejścia GR 131: tak wybrano w sekcji «{seccion}».", "ro": "Distanța contează și pentru traversarea dumneavoastră pe GR 131: ați ales asta în „{seccion}”."},
    "cuerpoMovNotaAgua": {"es": "Suma minutos y distancia a su semana. Por el agua se rodea la isla, no se cruza: su distancia no cuenta para el GR 131.", "en": "It adds minutes and distance to your week. On the water you go around the island, not across it, so this distance doesn't count towards the GR 131.", "fr": "Cela ajoute des minutes et de la distance à votre semaine. Sur l’eau, on fait le tour de l’île sans la traverser : sa distance ne compte pas pour le GR 131.", "de": "Das zählt für Ihre Woche: Minuten und Strecke. Auf dem Wasser umrundet man die Insel, durchquert sie aber nicht, daher zählt die Strecke nicht für den GR 131.", "it": "Aggiunge minuti e distanza alla sua settimana. In acqua si gira intorno all’isola, non la si attraversa: la distanza non conta per il GR 131.", "nl": "Dit telt mee voor uw week: minuten en afstand. Over het water gaat u om het eiland heen, niet eroverheen, dus de afstand telt niet mee voor de GR 131.", "zh": "计入您本周的运动分钟数和距离。在水上只能环岛，无法穿越全岛，因此这项距离不计入 GR 131。", "zht": "計入您本週的運動分鐘數和距離。在水上只能環島，無法穿越全島，因此這項距離不計入 GR 131。", "bg": "Добавя минути и разстояние към седмицата ви. По вода островът се обикаля, а не се прекосява, затова разстоянието не се брои за GR 131.", "pl": "Dodaje minuty i dystans do tygodnia. Wyspę można opłynąć, ale nie przepłynąć jej na wskroś, więc dystans nie liczy się do GR 131.", "ro": "Minutele și distanța se adaugă la săptămâna dumneavoastră. Pe apă insula se înconjoară, nu se traversează: distanța nu contează pentru GR 131."},
    "cuerpoMovNotaMin": {"es": "Suma minutos a su semana.", "en": "It adds minutes to your week.", "fr": "Cela ajoute des minutes à votre semaine.", "de": "Das zählt für Ihre Minuten der Woche.", "it": "Aggiunge minuti alla sua settimana.", "nl": "Dit telt mee voor uw minuten van de week.", "zh": "计入您本周的运动分钟数。", "zht": "計入您本週的運動分鐘數。", "bg": "Добавя минути към седмицата ви.", "pl": "Dodaje minuty do tygodnia.", "ro": "Minutele se adaugă la săptămâna dumneavoastră."},
    "cuerpoMovNotaBuceo": {"es": "Antes de volar, la DAN aconseja esperar al menos 12 horas tras una inmersión, y 18 tras varias en un día o en varios días de buceo.", "en": "Before flying, DAN advises waiting at least 12 hours after one dive, and 18 after multiple dives in a day or multiple days of diving.", "fr": "Avant de prendre l’avion, le DAN conseille d’attendre au moins 12 heures après une plongée, et 18 après plusieurs plongées dans la journée ou plusieurs jours de plongée.", "de": "Vor dem Fliegen rät DAN, nach einem Tauchgang mindestens 12 Stunden zu warten, nach mehreren an einem Tag oder an mehreren Tauchtagen 18.", "it": "Prima di volare, il DAN consiglia di aspettare almeno 12 ore dopo un’immersione, e 18 dopo più immersioni in un giorno o in più giorni di immersioni.", "nl": "DAN raadt aan om vóór het vliegen minstens 12 uur te wachten na één duik, en 18 uur na meerdere duiken op een dag of op meerdere duikdagen.", "zh": "DAN 建议：单次潜水后至少等 12 小时再乘飞机；一天内多次潜水或多日潜水后，至少等 18 小时。", "zht": "DAN 建議：單次潛水後至少等 12 小時再搭飛機；一天內多次潛水或多日潛水後，至少等 18 小時。", "bg": "Преди полет DAN съветва да изчакате поне 12 часа след едно гмуркане и 18 след няколко гмуркания в един ден или в няколко дни с гмуркания.", "pl": "Przed lotem DAN zaleca odczekać co najmniej 12 godzin po jednym nurkowaniu, a 18 po kilku nurkowaniach w ciągu dnia lub kilku dniach nurkowania.", "ro": "Înainte de zbor, DAN recomandă să așteptați cel puțin 12 ore după o scufundare și 18 ore după mai multe scufundări într-o zi sau în mai multe zile de scufundări."},
    "cuerpoDepsTit": {"es": "Por deporte", "en": "By sport", "fr": "Par sport", "de": "Nach Sportart", "it": "Per sport", "nl": "Per sport", "zh": "按运动", "zht": "按運動", "bg": "По спорт", "pl": "Według sportu", "ro": "Pe sporturi"},
    "cuerpoVeces": {"es": "{n} vez|{n} veces", "en": "{n} time|{n} times", "fr": "{n} fois|{n} fois", "de": "{n}-mal|{n}-mal", "it": "{n} volta|{n} volte", "nl": "{n} keer|{n} keer", "zh": "{n} 次", "zht": "{n} 次", "bg": "{n} път|{n} пъти", "pl": "{n} raz|{n} razy|{n} razy", "ro": "{n} dată|de {n} ori|de {n} de ori"},
    "cuerpoInmersiones": {"es": "{n} inmersión|{n} inmersiones", "en": "{n} dive|{n} dives", "fr": "{n} plongée|{n} plongées", "de": "{n} Tauchgang|{n} Tauchgänge", "it": "{n} immersione|{n} immersioni", "nl": "{n} duik|{n} duiken", "zh": "{n} 次潜水", "zht": "{n} 次潛水", "bg": "{n} гмуркане|{n} гмуркания", "pl": "{n} nurkowanie|{n} nurkowania|{n} nurkowań", "ro": "{n} scufundare|{n} scufundări|{n} de scufundări"},
    "cuerpoDurHM": {"es": "{h} h {m} min", "en": "{h} h {m} min", "fr": "{h} h {m} min", "de": "{h} h {m} min", "it": "{h} h {m} min", "nl": "{h} u {m} min", "zh": "{h}小时{m}分", "zht": "{h}小時{m}分", "bg": "{h} ч {m} мин", "pl": "{h} godz. {m} min", "ro": "{h} h {m} min"},
    "cuerpoDurH": {"es": "{h} h", "en": "{h} h", "fr": "{h} h", "de": "{h} h", "it": "{h} h", "nl": "{h} u", "zh": "{h}小时", "zht": "{h}小時", "bg": "{h} ч", "pl": "{h} godz.", "ro": "{h} h"},
    "cuerpoRitmoKm": {"es": "{t} min/km", "en": "{t} min/km", "fr": "{t} min/km", "de": "{t} min/km", "it": "{t} min/km", "nl": "{t} min/km", "zh": "每公里 {t}", "zht": "每公里 {t}", "bg": "{t} мин/км", "pl": "{t} min/km", "ro": "{t} min/km"},
    "cuerpoRitmo100": {"es": "{t} min/100 m", "en": "{t} min/100 m", "fr": "{t} min/100 m", "de": "{t} min/100 m", "it": "{t} min/100 m", "nl": "{t} min/100 m", "zh": "每 100 米 {t}", "zht": "每 100 公尺 {t}", "bg": "{t} мин/100 м", "pl": "{t} min/100 m", "ro": "{t} min/100 m"},
    "cuerpoDesnivel": {"es": "{n} m de desnivel", "en": "{n} m elevation gain", "fr": "{n} m de dénivelé", "de": "{n} Höhenmeter", "it": "{n} m di dislivello", "nl": "{n} hoogtemeters", "zh": "爬升 {n} 米", "zht": "爬升 {n} 公尺", "bg": "{n} м изкачване", "pl": "{n} m przewyższenia", "ro": "{n} m diferență de nivel"},
    "cuerpoDan12": {"es": "Si va a volar: la DAN aconseja esperar al menos 12 horas desde la última inmersión. Si nota cualquier síntoma, pida atención médica antes de volar.", "en": "If you are flying: DAN advises waiting at least 12 hours after your last dive. If you notice any symptom, get medical help before flying.", "fr": "Si vous prenez l’avion : le DAN conseille d’attendre au moins 12 heures après votre dernière plongée. Au moindre symptôme, consultez un médecin avant de voler.", "de": "Wenn Sie fliegen: DAN rät, nach dem letzten Tauchgang mindestens 12 Stunden zu warten. Bei Beschwerden lassen Sie sich vor dem Flug ärztlich untersuchen.", "it": "Se deve volare: il DAN consiglia di aspettare almeno 12 ore dall’ultima immersione. Se nota qualsiasi sintomo, chieda assistenza medica prima di volare.", "nl": "Als u gaat vliegen: DAN raadt aan minstens 12 uur na uw laatste duik te wachten. Merkt u klachten, zoek dan medische hulp voordat u vliegt.", "zh": "如果您要乘飞机：DAN 建议在最后一次潜水后至少等 12 小时。如有任何症状，请先就医，再考虑乘机。", "zht": "如果您要搭飛機：DAN 建議在最後一次潛水後至少等 12 小時。如有任何症狀，請先就醫，再考慮搭機。", "bg": "Ако ще летите: DAN съветва да изчакате поне 12 часа след последното гмуркане. Ако забележите какъвто и да е симптом, потърсете медицинска помощ преди полета.", "pl": "Przed lotem: DAN zaleca odczekać co najmniej 12 godzin od ostatniego nurkowania. Przy jakichkolwiek objawach należy przed lotem zgłosić się do lekarza.", "ro": "Dacă urmează să zburați: DAN recomandă să așteptați cel puțin 12 ore de la ultima scufundare. Dacă observați orice simptom, solicitați asistență medicală înainte de zbor."},
    "cuerpoDan18": {"es": "Si va a volar: tras varias inmersiones en un día o en varios días de buceo, la DAN aconseja esperar al menos 18 horas desde la última. Si nota cualquier síntoma, pida atención médica antes de volar.", "en": "If you are flying: after multiple dives in a day or multiple days of diving, DAN advises waiting at least 18 hours after the last one. If you notice any symptom, get medical help before flying.", "fr": "Si vous prenez l’avion : après plusieurs plongées dans la journée ou plusieurs jours de plongée, le DAN conseille d’attendre au moins 18 heures après la dernière. Au moindre symptôme, consultez un médecin avant de voler.", "de": "Wenn Sie fliegen: Nach mehreren Tauchgängen an einem Tag oder an mehreren Tauchtagen rät DAN, nach dem letzten mindestens 18 Stunden zu warten. Bei Beschwerden lassen Sie sich vor dem Flug ärztlich untersuchen.", "it": "Se deve volare: dopo più immersioni in un giorno o in più giorni di immersioni, il DAN consiglia di aspettare almeno 18 ore dall’ultima. Se nota qualsiasi sintomo, chieda assistenza medica prima di volare.", "nl": "Als u gaat vliegen: na meerdere duiken op een dag of op meerdere duikdagen raadt DAN aan minstens 18 uur na de laatste te wachten. Merkt u klachten, zoek dan medische hulp voordat u vliegt.", "zh": "如果您要乘飞机：一天内多次潜水或多日潜水后，DAN 建议在最后一次潜水后至少等 18 小时。如有任何症状，请先就医，再考虑乘机。", "zht": "如果您要搭飛機：一天內多次潛水或多日潛水後，DAN 建議在最後一次潛水後至少等 18 小時。如有任何症狀，請先就醫，再考慮搭機。", "bg": "Ако ще летите: след няколко гмуркания в един ден или в няколко дни с гмуркания DAN съветва да изчакате поне 18 часа след последното. Ако забележите какъвто и да е симптом, потърсете медицинска помощ преди полета.", "pl": "Przed lotem: po kilku nurkowaniach w ciągu dnia lub kilku dniach nurkowania DAN zaleca odczekać co najmniej 18 godzin od ostatniego. Przy jakichkolwiek objawach należy przed lotem zgłosić się do lekarza.", "ro": "Dacă urmează să zburați: după mai multe scufundări într-o zi sau în mai multe zile de scufundări, DAN recomandă să așteptați cel puțin 18 ore de la ultima. Dacă observați orice simptom, solicitați asistență medicală înainte de zbor."},
    "cuerpoGrCuentan": {"es": "Cuentan para su travesía", "en": "Counting towards your crossing", "fr": "Comptent pour votre traversée", "de": "Zählt für Ihre Durchquerung", "it": "Contano per la sua traversata", "nl": "Telt mee voor uw tocht", "zh": "计入您的穿越之旅", "zht": "計入您的穿越之旅", "bg": "Броят се за прехода ви", "pl": "Liczy się do przejścia", "ro": "Contează pentru traversarea dumneavoastră"},
    "cuerpoGrPie": {"es": "A pie", "en": "On foot", "fr": "À pied", "de": "Zu Fuß", "it": "A piedi", "nl": "Te voet", "zh": "步行", "zht": "步行", "bg": "Пеша", "pl": "Pieszo", "ro": "Pe jos"},
    "cuerpoGrSiempre": {"es": "siempre", "en": "always", "fr": "toujours", "de": "immer", "it": "sempre", "nl": "altijd", "zh": "始终计入", "zht": "始終計入", "bg": "винаги", "pl": "zawsze", "ro": "mereu"},
    "cuerpoGrBici": {"es": "En bici", "en": "By bike", "fr": "À vélo", "de": "Mit dem Rad", "it": "In bici", "nl": "Op de fiets", "zh": "骑车", "zht": "騎車", "bg": "С колело", "pl": "Na rowerze", "ro": "Cu bicicleta"},
    "cuerpoCifrasInt": {"es": "La intensidad de cada anotación la elige usted: moderada si puede hablar pero no cantar; intensa si no puede decir más de unas palabras sin parar a respirar (CDC). La que propone cada deporte sale del Compendio de Actividades Físicas de 2024 (Herrmann y cols.): desde 6 MET, intensa. Para los adultos, la OMS (2020) pide de 150 a 300 minutos moderados a la semana o de 75 a 150 intensos: por eso un minuto intenso cuenta por dos. De 5 a 17 años, la OMS cuenta igual los minutos moderados y los intensos.", "en": "You choose the intensity of each entry: moderate if you can talk but not sing; vigorous if you can't say more than a few words without pausing for breath (CDC). The one each sport suggests comes from the 2024 Compendium of Physical Activities (Herrmann et al.): from 6 METs, vigorous. For adults, the WHO (2020) asks for 150 to 300 moderate minutes a week or 75 to 150 vigorous ones: that is why a vigorous minute counts as two. From 5 to 17, the WHO counts moderate and vigorous minutes alike.", "fr": "Vous choisissez l’intensité de chaque note : modérée si vous pouvez parler mais pas chanter ; soutenue si vous ne pouvez pas dire plus de quelques mots sans reprendre votre souffle (CDC). Celle que propose chaque sport vient du Compendium des activités physiques de 2024 (Herrmann et al.) : à partir de 6 MET, soutenue. Pour les adultes, l’OMS (2020) demande de 150 à 300 minutes modérées par semaine ou de 75 à 150 soutenues : c’est pourquoi une minute soutenue compte double. De 5 à 17 ans, l’OMS compte de la même façon les minutes modérées et soutenues.", "de": "Die Intensität jedes Eintrags wählen Sie: moderat, wenn Sie sprechen, aber nicht singen können; hoch, wenn Sie nur wenige Worte sagen können, ohne Luft holen zu müssen (CDC). Die Vorgabe jeder Sportart stammt aus dem Compendium of Physical Activities von 2024 (Herrmann et al.): ab 6 MET hoch. Für Erwachsene empfiehlt die WHO (2020) pro Woche 150 bis 300 Minuten mit moderater oder 75 bis 150 Minuten mit hoher Intensität: Deshalb zählt eine Minute mit hoher Intensität doppelt. Von 5 bis 17 Jahren zählt die WHO Minuten mit moderater und hoher Intensität gleich.", "it": "L’intensità di ogni annotazione la sceglie lei: moderata se riesce a parlare ma non a cantare; vigorosa se non riesce a dire più di qualche parola senza fermarsi a respirare (CDC). Quella proposta da ogni sport viene dal Compendio delle attività fisiche del 2024 (Herrmann et al.): da 6 MET, vigorosa. Per gli adulti, l’OMS (2020) chiede da 150 a 300 minuti moderati a settimana o da 75 a 150 vigorosi: per questo un minuto vigoroso conta doppio. Da 5 a 17 anni, l’OMS conta allo stesso modo i minuti moderati e quelli vigorosi.", "nl": "De intensiteit van elke notitie kiest u zelf: matig als u kunt praten maar niet zingen; zwaar als u maar een paar woorden kunt zeggen zonder op adem te komen (CDC). Wat elke sport voorstelt, komt uit het Compendium of Physical Activities van 2024 (Herrmann e.a.): vanaf 6 MET zwaar. Voor volwassenen vraagt de WHO (2020) 150 tot 300 matige minuten per week of 75 tot 150 zware: daarom telt een zware minuut dubbel. Van 5 tot 17 jaar telt de WHO matige en zware minuten even zwaar.", "zh": "每条记录的强度由您选择：能说话但不能唱歌，为中等强度；说不了几个字就得停下来喘气，为高强度（美国疾控中心）。每项运动默认的强度来自《2024 年身体活动纲要》（Herrmann 等）：6 MET 及以上为高强度。对成年人，世卫组织（2020）建议每周 150 至 300 分钟中等强度活动，或 75 至 150 分钟高强度活动：因此一分钟高强度算作两分钟。5 至 17 岁，世卫组织对中等强度和高强度的分钟同样计算。", "zht": "每筆記錄的強度由您選擇：能說話但不能唱歌，為中等強度；說不了幾個字就得停下來換氣，為高強度（美國疾病管制中心）。每項運動預設的強度來自《2024 年身體活動綱要》（Herrmann 等）：6 MET 以上為高強度。對成年人，世界衛生組織（2020）建議每週 150 至 300 分鐘中等強度活動，或 75 至 150 分鐘高強度活動：因此一分鐘高強度算作兩分鐘。5 至 17 歲，世界衛生組織對中等強度和高強度的分鐘同樣計算。", "bg": "Интензивността на всеки запис избирате вие: умерена, ако можете да говорите, но не и да пеете; интензивна, ако не можете да кажете повече от няколко думи, без да спрете да си поемете дъх (CDC). Предложената за всеки спорт идва от Компендиума на физическите дейности от 2024 г. (Herrmann и сътр.): от 6 MET нагоре – интензивна. За възрастните СЗО (2020) препоръчва от 150 до 300 минути умерена активност седмично или от 75 до 150 интензивна: затова една интензивна минута се брои за две. От 5 до 17 години СЗО брои еднакво умерените и интензивните минути.", "pl": "Intensywność każdego wpisu wybiera się samodzielnie: umiarkowana, gdy można mówić, ale nie śpiewać; intensywna, gdy nie da się powiedzieć więcej niż kilku słów bez złapania oddechu (CDC). Propozycja dla każdego sportu pochodzi z Kompendium aktywności fizycznych z 2024 r. (Herrmann i in.): od 6 MET intensywna. Dla dorosłych WHO (2020) zaleca od 150 do 300 minut umiarkowanego wysiłku tygodniowo albo od 75 do 150 intensywnego: dlatego minuta intensywna liczy się podwójnie. W wieku od 5 do 17 lat WHO liczy tak samo minuty umiarkowane i intensywne.", "ro": "Intensitatea fiecărei înregistrări o alegeți dumneavoastră: moderată dacă puteți vorbi, dar nu și cânta; intensă dacă nu puteți spune mai mult de câteva cuvinte fără să vă opriți să respirați (CDC). Cea pe care o propune fiecare sport provine din Compendiul activităților fizice din 2024 (Herrmann și colab.): de la 6 MET în sus, intensă. Pentru adulți, OMS (2020) cere între 150 și 300 de minute moderate pe săptămână sau între 75 și 150 de minute intense: de aceea un minut intens contează dublu. Între 5 și 17 ani, OMS socotește la fel minutele moderate și pe cele intense."},
    "cuerpoCifrasDan": {"es": "Volar después de bucear: al menos 12 horas tras una inmersión sin descompresión y 18 tras varias en un día o en varios días de buceo; con paradas de descompresión, bastante más (DAN, taller de 2002).", "en": "Flying after diving: at least 12 hours after a single no-decompression dive and 18 after multiple dives in a day or multiple days of diving; after dives with decompression stops, substantially longer (DAN, 2002 workshop).", "fr": "Prendre l’avion après la plongée : au moins 12 heures après une plongée sans décompression et 18 après plusieurs plongées dans la journée ou plusieurs jours de plongée ; avec des paliers de décompression, nettement plus (DAN, atelier de 2002).", "de": "Fliegen nach dem Tauchen: mindestens 12 Stunden nach einem einzelnen Nullzeit-Tauchgang und 18 nach mehreren Tauchgängen an einem Tag oder an mehreren Tauchtagen; nach Dekompressionstauchgängen deutlich länger (DAN, Workshop 2002).", "it": "Volare dopo le immersioni: almeno 12 ore dopo un’immersione senza decompressione e 18 dopo più immersioni in un giorno o in più giorni di immersioni; con soste di decompressione, molto di più (DAN, workshop del 2002).", "nl": "Vliegen na het duiken: minstens 12 uur na één duik zonder decompressie en 18 uur na meerdere duiken op een dag of op meerdere duikdagen; na duiken met decompressiestops aanzienlijk langer (DAN, workshop van 2002).", "zh": "潜水后乘飞机：单次免减压潜水后至少 12 小时；一天内多次潜水或多日潜水后至少 18 小时；需要减压停留的潜水后，要长得多（DAN，2002 年研讨会）。", "zht": "潛水後搭飛機：單次免減壓潛水後至少 12 小時；一天內多次潛水或多日潛水後至少 18 小時；需要減壓停留的潛水後，要長得多（DAN，2002 年研討會）。", "bg": "Полет след гмуркане: поне 12 часа след едно гмуркане без декомпресия и 18 след няколко гмуркания в един ден или в няколко дни с гмуркания; след гмуркания с декомпресионни спирки – значително повече (DAN, работна среща от 2002 г.).", "pl": "Lot po nurkowaniu: co najmniej 12 godzin po jednym nurkowaniu bezdekompresyjnym i 18 po kilku nurkowaniach w ciągu dnia lub kilku dniach nurkowania; po nurkowaniach z przystankami dekompresyjnymi znacznie dłużej (DAN, warsztaty z 2002 r.).", "ro": "Zborul după scufundare: cel puțin 12 ore după o scufundare fără decompresie și 18 ore după mai multe într-o zi sau în mai multe zile de scufundări; cu opriri de decompresie, mult mai mult (DAN, atelierul din 2002)."},
    "cuerpoCompTit": {"es": "Su compañero de travesía", "en": "Your crossing companion", "fr": "Votre compagnon de traversée", "de": "Ihr Begleiter auf der Durchquerung", "it": "Compagno di traversata", "nl": "Uw reisgenoot", "zh": "您的穿越伙伴", "zht": "您的穿越夥伴", "bg": "Вашият спътник в прехода", "pl": "Kompan na szlaku", "ro": "Însoțitorul dumneavoastră de traversare"},
    "cuerpoCompAyuda": {"es": "Avanza por el mapa con sus kilómetros y cambia con lo último que cuente para su travesía: a pie, el que elija aquí; en bici, su bici.", "en": "It moves along the map with your kilometres and changes with your latest entry that counts towards your crossing: on foot, the one you choose here; by bike, your bike.", "fr": "Il avance sur la carte avec vos kilomètres et change selon votre dernière activité qui compte pour votre traversée : à pied, celui que vous choisissez ici ; à vélo, votre vélo.", "de": "Er bewegt sich mit Ihren Kilometern über die Karte und wechselt mit Ihrem letzten Eintrag, der für Ihre Durchquerung zählt: zu Fuß der, den Sie hier wählen; mit dem Rad Ihr Rad.", "it": "Avanza sulla mappa con i chilometri e cambia secondo l’ultima attività annotata che conta per la traversata: a piedi, quello scelto qui; in bici, la bici scelta.", "nl": "Hij beweegt over de kaart met uw kilometers en wisselt met uw laatste notitie die meetelt voor uw tocht: te voet degene die u hier kiest; op de fiets uw fiets.", "zh": "它会随您的公里数在地图上前进，并随最近一次计入穿越之旅的记录而变化：步行时是您在这里选的伙伴；骑车时是您的自行车。", "zht": "它會隨您的公里數在地圖上前進，並隨最近一次計入穿越之旅的記錄而變化：步行時是您在這裡選的夥伴；騎車時是您的自行車。", "bg": "Придвижва се по картата с вашите километри и се сменя според последния ви запис, който се брои за прехода: пеша – този, когото изберете тук; с колело – вашето колело.", "pl": "Porusza się po mapie razem z kilometrami i zmienia się według ostatniego wpisu, który liczy się do przejścia: pieszo – ten wybrany tutaj; rowerem – wybrany rower.", "ro": "Însoțitorul înaintează pe hartă cu kilometrii dumneavoastră și se schimbă după ultima înregistrare care contează pentru traversare: pe jos, cel pe care îl alegeți aici; cu bicicleta, bicicleta dumneavoastră."},
    "cuerpoComp_persona": {"es": "Senderista", "en": "Hiker", "fr": "Randonneur", "de": "Wanderer", "it": "Escursionista", "nl": "Wandelaar", "zh": "徒步者", "zht": "健行者", "bg": "Планинар", "pl": "Turysta", "ro": "Drumeț"},
    "cuerpoComp_perro": {"es": "Presa canario", "en": "Presa Canario", "fr": "Presa Canario", "de": "Presa Canario", "it": "Presa Canario", "nl": "Presa Canario", "zh": "普雷萨加纳利犬", "zht": "普雷薩加納利犬", "bg": "Преса Канарио", "pl": "Presa Canario", "ro": "Presa Canario"},
    "cuerpoComp_lagarto": {"es": "Lagarto tizón", "en": "Tenerife lizard", "fr": "Lézard de Tenerife", "de": "Teneriffa-Eidechse", "it": "Lucertola di Tenerife", "nl": "Tenerife\u00adhagedis", "zh": "特内里费蜥蜴", "zht": "特內里費蜥蜴", "bg": "Тенерифски гущер", "pl": "Jaszczurka teneryfska", "ro": "Șopârla de Tenerife"},
    "cuerpoComp_carretera": {"es": "De carretera", "en": "Road bike", "fr": "Vélo de route", "de": "Rennrad", "it": "Bici da strada", "nl": "Racefiets", "zh": "公路车", "zht": "公路車", "bg": "Шосеен", "pl": "Szosowy", "ro": "De șosea"},
    "cuerpoComp_montana": {"es": "De montaña", "en": "Mountain bike", "fr": "VTT", "de": "Mountainbike", "it": "Mountain bike", "nl": "Mountainbike", "zh": "山地车", "zht": "登山車", "bg": "Планински", "pl": "Górski", "ro": "De munte"},
    "cuerpoComp_electrica": {"es": "Eléctrica", "en": "E-bike", "fr": "Vélo électrique", "de": "E-Bike", "it": "Bici elettrica", "nl": "Elektrische fiets", "zh": "电动自行车", "zht": "電動自行車", "bg": "Електрически", "pl": "Elektryczny", "ro": "Electrică"},
    "cuerpoIslaNorte": {"es": "N", "en": "N", "fr": "N", "de": "N", "it": "N", "nl": "N", "zh": "北", "zht": "北", "bg": "С", "pl": "N", "ro": "N"},
    "cuerpoSendTit": {"es": "Senderos de la isla", "en": "The island’s trails", "fr": "Les sentiers de l’île", "de": "Die Wanderwege der Insel", "it": "I sentieri dell’isola", "nl": "De wandelpaden van het eiland", "zh": "岛上步道", "zht": "島上步道", "bg": "Пътеките на острова", "pl": "Szlaki wyspy", "ro": "Traseele insulei"},
    "cuerpoSendSub": {"es": "Los {n} senderos de la guía. Márquelos cuando los haga y llegue al 100 %.", "en": "The guide’s {n} trails. Tick them off as you hike them and reach 100%.", "fr": "Les {n} sentiers du guide. Cochez-les quand vous les faites et atteignez 100 %.", "de": "Die {n} Wanderwege des Reiseführers. Haken Sie sie ab, sobald Sie sie gegangen sind, und erreichen Sie 100 %.", "it": "I {n} sentieri della guida. Segnarli una volta percorsi e arrivare al 100%.", "nl": "De {n} wandelpaden van de gids. Vink ze af als u ze loopt en haal 100%.", "zh": "本指南的 {n} 条步道。走完一条就标记一条，向 100% 进发。", "zht": "本指南的 {n} 條步道。走完一條就標記一條，向 100% 邁進。", "bg": "{n}-те пътеки от пътеводителя. Отбелязвайте ги, когато ги минете, и стигнете до 100 %.", "pl": "Szlaki z przewodnika ({n}). Wystarczy je zaznaczać po przejściu, aż do 100%.", "ro": "Traseele din ghid: {n}. Bifați-le când le parcurgeți și ajungeți la 100 %."},
    "cuerpoSendDe": {"es": "{h} de {n} senderos", "en": "{h} of {n} trails", "fr": "{h} sentiers sur {n}", "de": "{h} von {n} Wanderwegen", "it": "{h} sentieri su {n}", "nl": "{h} van de {n} paden", "zh": "已走 {h} 条，共 {n} 条", "zht": "已走 {h} 條，共 {n} 條", "bg": "{h} от {n} пътеки", "pl": "{h} z {n} szlaków", "ro": "Trasee: {h} din {n}"},
    "cuerpoSendNorte": {"es": "Norte", "en": "North", "fr": "Nord", "de": "Norden", "it": "Nord", "nl": "Noord", "zh": "北部", "zht": "北部", "bg": "Север", "pl": "Północ", "ro": "Nord"},
    "cuerpoSendSur": {"es": "Sur", "en": "South", "fr": "Sud", "de": "Süden", "it": "Sud", "nl": "Zuid", "zh": "南部", "zht": "南部", "bg": "Юг", "pl": "Południe", "ro": "Sud"},
    "cuerpoSendZonaDe": {"es": "{h} de {n}", "en": "{h} of {n}", "fr": "{h} sur {n}", "de": "{h} von {n}", "it": "{h} su {n}", "nl": "{h} van {n}", "zh": "已走 {h} 条，共 {n} 条", "zht": "已走 {h} 條，共 {n} 條", "bg": "{h} от {n}", "pl": "{h} z {n}", "ro": "{h} din {n}"},
    "cuerpoSendHecho": {"es": "Hecho el {fecha}", "en": "Done on {fecha}", "fr": "Fait le {fecha}", "de": "Gegangen am {fecha}", "it": "Fatto il {fecha}", "nl": "Gedaan op {fecha}", "zh": "{fecha} 已完成", "zht": "{fecha} 已完成", "bg": "Мината на {fecha}", "pl": "Przebyty {fecha}", "ro": "Parcurs pe {fecha}"},
    "cuerpoSendPrimero": {"es": "Su primer sendero", "en": "Your first trail", "fr": "Votre premier sentier", "de": "Ihr erster Wanderweg", "it": "Il primo sentiero", "nl": "Uw eerste wandelpad", "zh": "您的第一条步道", "zht": "您的第一條步道", "bg": "Първата ви пътека", "pl": "Pierwszy szlak", "ro": "Primul dumneavoastră traseu"},
    "cuerpoSendPrimeroT": {"es": "{nombre}: el primero de los {n} senderos de la guía.", "en": "{nombre}: the first of the guide’s {n} trails.", "fr": "{nombre} : le premier des {n} sentiers du guide.", "de": "{nombre}: der erste der {n} Wanderwege des Reiseführers.", "it": "{nombre}: il primo dei {n} sentieri della guida.", "nl": "{nombre}: het eerste van de {n} wandelpaden van de gids.", "zh": "{nombre}：本指南 {n} 条步道中的第一条。", "zht": "{nombre}：本指南 {n} 條步道中的第一條。", "bg": "{nombre}: първата от {n}-те пътеки в пътеводителя.", "pl": "{nombre}: pierwszy szlak z przewodnika (wszystkich: {n}).", "ro": "{nombre}: primul dintre traseele din ghid ({n} în total)."},
    "cuerpoSendHito": {"es": "El {pc} de los senderos", "en": "{pc} of the trails", "fr": "{pc} des sentiers", "de": "{pc} der Wanderwege", "it": "Il {pc} dei sentieri", "nl": "{pc} van de paden", "zh": "已完成 {pc} 的步道", "zht": "已完成 {pc} 的步道", "bg": "{pc} от пътеките", "pl": "{pc} szlaków", "ro": "{pc} din trasee"},
    "cuerpoSendHitoT": {"es": "Lleva {h} de {n}. Cada sendero, una parte nueva de la isla.", "en": "You have done {h} of {n}. Every trail, a new part of the island.", "fr": "Vous en êtes à {h} sur {n}. Chaque sentier, un nouveau coin de l’île.", "de": "Sie haben {h} von {n} geschafft. Jeder Weg zeigt einen neuen Teil der Insel.", "it": "Percorsi {h} su {n}. Ogni sentiero, un pezzo nuovo dell’isola.", "nl": "U hebt er {h} van de {n} gedaan. Elk pad een nieuw stukje eiland.", "zh": "已完成 {h} 条，共 {n} 条。每条步道，都是岛上新的一角。", "zht": "已完成 {h} 條，共 {n} 條。每條步道，都是島上新的一角。", "bg": "Минахте {h} от {n}. Всяка пътека е ново кътче от острова.", "pl": "Przebyto {h} z {n}. Każdy szlak to nowy kawałek wyspy.", "ro": "Ați parcurs {h} din {n}. Fiecare traseu, o parte nouă a insulei."},
    "cuerpoSendTodo": {"es": "Todos los senderos", "en": "Every trail", "fr": "Tous les sentiers", "de": "Alle Wanderwege", "it": "Tutti i sentieri", "nl": "Alle wandelpaden", "zh": "全部步道", "zht": "全部步道", "bg": "Всички пътеки", "pl": "Wszystkie szlaki", "ro": "Toate traseele"},
    "cuerpoSendTodoT": {"es": "Ha hecho los {n} senderos de la guía: el {pc}.", "en": "You have done all {n} trails in the guide: {pc}.", "fr": "Vous avez fait les {n} sentiers du guide : {pc}.", "de": "Sie haben alle {n} Wanderwege des Reiseführers geschafft: {pc}.", "it": "Percorsi tutti i {n} sentieri della guida: il {pc}.", "nl": "U hebt alle {n} wandelpaden van de gids gedaan: {pc}.", "zh": "您已走完本指南全部 {n} 条步道：{pc}。", "zht": "您已走完本指南全部 {n} 條步道：{pc}。", "bg": "Минахте всички {n} пътеки от пътеводителя: {pc}.", "pl": "Przebyto wszystkie szlaki z przewodnika ({n}): {pc}.", "ro": "Ați parcurs toate traseele din ghid ({n}): {pc}."},
    "cuerpoSendNoHay": {"es": "La lista de senderos no está disponible ahora.", "en": "The trail list is not available right now.", "fr": "La liste des sentiers n’est pas disponible pour l’instant.", "de": "Die Liste der Wanderwege ist gerade nicht verfügbar.", "it": "L’elenco dei sentieri al momento non è disponibile.", "nl": "De lijst met wandelpaden is nu niet beschikbaar.", "zh": "步道列表暂时无法显示。", "zht": "步道列表暫時無法顯示。", "bg": "Списъкът с пътеки не е наличен в момента.", "pl": "Lista szlaków jest teraz niedostępna.", "ro": "Lista traseelor nu este disponibilă acum."},
    "cuerpoSendEst_cerrado": {"es": "Cerrado", "en": "Closed", "fr": "Fermé", "de": "Geschlossen", "it": "Chiuso", "nl": "Gesloten", "zh": "关闭", "zht": "關閉", "bg": "Затворено", "pl": "Zamknięte", "ro": "Închis"},
    "cuerpoSendEst_restringido": {"es": "Acceso restringido", "en": "Restricted access", "fr": "Accès restreint", "de": "Eingeschränkter Zugang", "it": "Accesso limitato", "nl": "Beperkte toegang", "zh": "限制进入", "zht": "限制進入", "bg": "Ограничен достъп", "pl": "Ograniczony dostęp", "ro": "Acces restricționat"},
    "cuerpoSendEst_solo_reserva": {"es": "Solo con reserva", "en": "Booking only", "fr": "Sur réservation uniquement", "de": "Nur mit Reservierung", "it": "Solo su prenotazione", "nl": "Alleen op reservering", "zh": "仅限预约", "zht": "僅限預約", "bg": "Само с резервация", "pl": "Tylko z rezerwacją", "ro": "Doar cu rezervare"},
    "cuerpoCifrasMapa": {"es": "El fondo del mapa lo pinta la app con datos que ya lleva: el relieve, del modelo digital del terreno MDT05 del Instituto Geográfico Nacional (el mismo del mapa en 3D), y el suelo (bosque, matorral, roca, cultivos y pueblos), de OpenStreetMap (© colaboradores de OpenStreetMap, ODbL). Las líneas del mar son dibujo, no profundidades. Del relieve, la nota que pide su licencia:", "en": "The map background is drawn by the app from data it already carries: the relief from the MDT05 digital terrain model of Spain’s National Geographic Institute (the same as the 3D map) and the land cover (forest, scrub, rock, farmland and towns) from OpenStreetMap (© OpenStreetMap contributors, ODbL). The lines in the sea are decoration, not depths. For the relief, the notice its licence requires:", "fr": "Le fond de la carte est dessiné par l’app à partir de données qu’elle contient déjà : le relief, du modèle numérique de terrain MDT05 de l’Institut géographique national d’Espagne (le même que la carte en 3D), et l’occupation du sol (forêt, broussailles, roche, cultures et villages), d’OpenStreetMap (© les contributeurs d’OpenStreetMap, ODbL). Les lignes dans la mer sont un dessin, pas des profondeurs. Pour le relief, la mention qu’exige sa licence :", "de": "Den Kartenhintergrund zeichnet die App aus Daten, die sie schon enthält: das Relief aus dem digitalen Geländemodell MDT05 des spanischen Nationalen Geographischen Instituts (dasselbe wie bei der 3D-Karte) und die Bodenbedeckung (Wald, Buschland, Fels, Felder und Orte) aus OpenStreetMap (© OpenStreetMap-Mitwirkende, ODbL). Die Linien im Meer sind Zeichnung, keine Tiefen. Zum Relief der Hinweis, den seine Lizenz verlangt:", "it": "Lo sfondo della mappa lo disegna l’app con dati che contiene già: il rilievo, dal modello digitale del terreno MDT05 dell’Istituto Geografico Nazionale spagnolo (lo stesso della mappa in 3D), e il suolo (bosco, macchia, roccia, coltivi e paesi), da OpenStreetMap (© collaboratori di OpenStreetMap, ODbL). Le linee nel mare sono un disegno, non profondità. Per il rilievo, la nota richiesta dalla sua licenza:", "nl": "De achtergrond van de kaart tekent de app met gegevens die ze al heeft: het reliëf uit het digitale terreinmodel MDT05 van het Spaanse Nationaal Geografisch Instituut (hetzelfde als bij de 3D-kaart) en de bodembedekking (bos, struikgewas, rots, akkers en dorpen) uit OpenStreetMap (© OpenStreetMap-bijdragers, ODbL). De lijnen in de zee zijn tekening, geen dieptes. Voor het reliëf de vermelding die de licentie vraagt:", "zh": "地图底图由应用用已内置的数据绘制：地形来自西班牙国家地理研究所的 MDT05 数字地形模型（与 3D 地图相同），地表覆盖（森林、灌丛、岩石、农田和城镇）来自 OpenStreetMap（© OpenStreetMap 贡献者，ODbL）。海上的线条只是装饰，不代表水深。地形数据按其许可要求附上以下说明：", "zht": "地圖底圖由應用以內建的資料繪製：地形來自西班牙國家地理研究所的 MDT05 數值地形模型（與 3D 地圖相同），地表覆蓋（森林、灌叢、岩石、農田和城鎮）來自 OpenStreetMap（© OpenStreetMap 貢獻者，ODbL）。海上的線條只是裝飾，不代表水深。地形資料依其授權要求附上以下說明：", "bg": "Фонът на картата се рисува от приложението с данни, които то вече съдържа: релефът – от цифровия модел на терена MDT05 на Националния географски институт на Испания (същият като на 3D картата), а земното покритие (гори, храсталаци, скали, обработваеми земи и селища) – от OpenStreetMap (© сътрудници на OpenStreetMap, ODbL). Линиите в морето са рисунка, а не дълбочини. За релефа – бележката, която изисква лицензът му:", "pl": "Tło mapy rysuje aplikacja z danych, które już zawiera: rzeźbę terenu z numerycznego modelu terenu MDT05 hiszpańskiego Narodowego Instytutu Geograficznego (tego samego co mapa 3D), a pokrycie terenu (las, zarośla, skały, pola i miejscowości) z OpenStreetMap (© autorzy OpenStreetMap, ODbL). Linie na morzu to rysunek, nie głębokości. Dla rzeźby terenu informacja wymagana przez licencję:", "ro": "Fundalul hărții îl desenează aplicația cu date pe care le are deja: relieful, din modelul digital al terenului MDT05 al Institutului Geografic Național (același ca la harta în 3D), și solul (pădure, tufărișuri, rocă, culturi și localități), din OpenStreetMap (© contribuitorii OpenStreetMap, ODbL). Liniile mării sunt desen, nu adâncimi. Pentru relief, nota cerută de licența sa:"},
    "cuerpoCifrasSend": {"es": "Los senderos son los {n} de la guía, con el nombre, el punto de salida y los datos de su ficha. Lo que marca como hecho lo apunta usted y se queda solo en este aparato.", "en": "The trails are the guide’s {n}, with the name, starting point and details from each trail’s sheet. What you mark as done is your own record and stays only on this device.", "fr": "Les sentiers sont les {n} du guide, avec le nom, le point de départ et les données de leur fiche. Ce que vous marquez comme fait, c’est vous qui le notez, et cela reste uniquement sur cet appareil.", "de": "Die Wanderwege sind die {n} des Reiseführers, mit Namen, Startpunkt und Angaben aus ihrem Steckbrief. Was Sie als gegangen markieren, tragen Sie selbst ein; es bleibt nur auf diesem Gerät.", "it": "I sentieri sono i {n} della guida, con il nome, il punto di partenza e i dati della loro scheda. Ciò che si segna come fatto è un’annotazione personale e resta solo su questo dispositivo.", "nl": "De wandelpaden zijn de {n} van de gids, met de naam, het startpunt en de gegevens van hun fiche. Wat u als gedaan markeert, noteert u zelf; het blijft alleen op dit toestel.", "zh": "步道为本指南的 {n} 条，名称、起点和数据均来自各自的资料卡。您标记为已完成的内容由您自己记录，只保存在本设备上。", "zht": "步道為本指南的 {n} 條，名稱、起點和資料均來自各自的資料卡。您標記為已完成的內容由您自行記錄，只儲存在本裝置上。", "bg": "Пътеките са {n}-те от пътеводителя, с името, началната точка и данните от картата им. Това, което отбележите като минато, го записвате вие и то остава само на това устройство.", "pl": "Szlaki pochodzą z przewodnika ({n}), z nazwą, punktem startu i danymi z ich karty. To, co zostanie oznaczone jako przebyte, jest własną notatką i zostaje tylko na tym urządzeniu.", "ro": "Traseele sunt cele {n} din ghid, cu numele, punctul de plecare și datele din fișa lor. Faptul că un traseu e parcurs îl notați dumneavoastră și rămâne doar pe acest dispozitiv."},
    "cuerpoSellosTitulo": {"es": "Sus sellos", "en": "Your stamps", "fr": "Vos tampons", "de": "Ihre Stempel", "it": "I suoi timbri", "nl": "Uw stempels", "zh": "您的印章", "zht": "您的印章", "bg": "Вашите печати", "pl": "Pieczątki", "ro": "Ștampilele dumneavoastră"},
    "cuerpoSellosSub": {"es": "Los que consiga se quedan, aunque pase la semana.", "en": "The ones you earn stay, even after the week moves on.", "fr": "Ceux que vous obtenez restent, même quand la semaine passe.", "de": "Was Sie erreichen, bleibt – auch wenn die Woche vorbeigeht.", "it": "Quelli che ottiene restano, anche quando la settimana passa.", "nl": "Wat u behaalt, blijft staan, ook als de week voorbijgaat.", "zh": "获得的印章会一直保留，即使这一周过去。", "zht": "獲得的印章會一直保留，即使這一週過去。", "bg": "Спечелените остават, дори когато седмицата отмине.", "pl": "Zdobyte zostają, nawet gdy tydzień minie.", "ro": "Cele pe care le obțineți rămân, chiar dacă trece săptămâna."},
    "cuerpoSellosDe": {"es": "{n} de {total}", "en": "{n} of {total}", "fr": "{n} sur {total}", "de": "{n} von {total}", "it": "{n} su {total}", "nl": "{n} van {total}", "zh": "{n}/{total}", "zht": "{n}/{total}", "bg": "{n} от {total}", "pl": "{n} z {total}", "ro": "{n} din {total}"},
    "cuerpoSelloConseguido": {"es": "Conseguido el {fecha}.", "en": "Earned on {fecha}.", "fr": "Obtenu le {fecha}.", "de": "Erreicht am {fecha}.", "it": "Ottenuto il {fecha}.", "nl": "Behaald op {fecha}.", "zh": "获得于 {fecha}。", "zht": "獲得於 {fecha}。", "bg": "Спечелен на {fecha}.", "pl": "Zdobyta {fecha}.", "ro": "Obținută pe {fecha}."},
    "cuerpoSelloPendiente": {"es": "Pendiente.", "en": "Not yet earned.", "fr": "Pas encore obtenu.", "de": "Noch nicht erreicht.", "it": "Non ancora ottenuto.", "nl": "Nog niet behaald.", "zh": "尚未获得。", "zht": "尚未獲得。", "bg": "Още не е спечелен.", "pl": "Jeszcze niezdobyta.", "ro": "Încă neobținută."},
    "cuerpoSelloN_primer": {"es": "Primer paso", "en": "First step", "fr": "Premier pas", "de": "Erster Schritt", "it": "Primo passo", "nl": "Eerste stap", "zh": "第一步", "zht": "第一步", "bg": "Първа крачка", "pl": "Pierwszy krok", "ro": "Primul pas"},
    "cuerpoSelloN_fuerza": {"es": "{n} día de fuerza|{n} días de fuerza", "en": "{n} strength day|{n} strength days", "fr": "{n} jour de force|{n} jours de force", "de": "{n} Krafttag|{n} Krafttage", "it": "{n} giorno di forza|{n} giorni di forza", "nl": "{n} krachtdag|{n} krachtdagen", "zh": "{n} 天力量训练", "zht": "{n} 天力量訓練", "bg": "{n} силов ден|{n} силови дни", "pl": "{n} dzień siły|{n} dni siły|{n} dni siły", "ro": "{n} zi de forță|{n} zile de forță|{n} de zile de forță"},
    "cuerpoSelloN_mov": {"es": "{n} minuto|{n} minutos", "en": "{n} minute|{n} minutes", "fr": "{n} minute|{n} minutes", "de": "{n} Minute|{n} Minuten", "it": "{n} minuto|{n} minuti", "nl": "{n} minuut|{n} minuten", "zh": "{n} 分钟", "zht": "{n} 分鐘", "bg": "{n} минута|{n} минути", "pl": "{n} minuta|{n} minuty|{n} minut", "ro": "{n} minut|{n} minute|{n} de minute"},
    "cuerpoSelloN_sol": {"es": "Sol entero", "en": "Full sun", "fr": "Soleil entier", "de": "Volle Sonne", "it": "Sole pieno", "nl": "Volle zon", "zh": "满日", "zht": "滿日", "bg": "Пълно слънце", "pl": "Pełne słońce", "ro": "Soarele întreg"},
    "cuerpoSelloN_doce": {"es": "Doce de doce", "en": "Twelve of twelve", "fr": "Douze sur douze", "de": "Zwölf von zwölf", "it": "Dodici su dodici", "nl": "Twaalf van twaalf", "zh": "十二分之十二", "zht": "十二分之十二", "bg": "Дванайсет от дванайсет", "pl": "Dwanaście na dwanaście", "ro": "Douăsprezece din douăsprezece"},
    "cuerpoSelloN_km10": {"es": "10 km de travesía", "en": "10 km of the crossing", "fr": "10 km de traversée", "de": "10 km Durchquerung", "it": "10 km di traversata", "nl": "10 km van de tocht", "zh": "穿越 10 公里", "zht": "穿越 10 公里", "bg": "10 км от прехода", "pl": "10 km przejścia", "ro": "10 km de traversare"},
    "cuerpoSelloC_primer": {"es": "Su primera anotación", "en": "Your first entry", "fr": "Votre première note", "de": "Ihr erster Eintrag", "it": "La sua prima annotazione", "nl": "Uw eerste notitie", "zh": "您的第一条记录", "zht": "您的第一條記錄", "bg": "Първият ви запис", "pl": "Pierwszy wpis", "ro": "Prima înregistrare"},
    "cuerpoSelloC_fuerza": {"es": "En 7 días", "en": "In 7 days", "fr": "En 7 jours", "de": "In 7 Tagen", "it": "In 7 giorni", "nl": "In 7 dagen", "zh": "7 天内", "zht": "7 天內", "bg": "За 7 дни", "pl": "W 7 dni", "ro": "În 7 zile"},
    "cuerpoSelloC_mov": {"es": "De movimiento en 7 días", "en": "Of movement in 7 days", "fr": "De mouvement en 7 jours", "de": "Bewegung in 7 Tagen", "it": "Di movimento in 7 giorni", "nl": "Beweging in 7 dagen", "zh": "7 天内的运动", "zht": "7 天內的運動", "bg": "Движение за 7 дни", "pl": "Ruchu w 7 dni", "ro": "De mișcare în 7 zile"},
    "cuerpoSelloC_sol": {"es": "Fuerza y movimiento", "en": "Strength and movement", "fr": "Force et mouvement", "de": "Kraft und Bewegung", "it": "Forza e movimento", "nl": "Kracht en beweging", "zh": "力量与运动", "zht": "力量與運動", "bg": "Сила и движение", "pl": "Siła i ruch", "ro": "Forță și mișcare"},
    "cuerpoSelloC_doce": {"es": "Los 12 grupos en 7 días", "en": "All 12 groups in 7 days", "fr": "Les 12 groupes en 7 jours", "de": "Alle 12 Gruppen in 7 Tagen", "it": "I 12 gruppi in 7 giorni", "nl": "De 12 groepen in 7 dagen", "zh": "7 天内练遍 12 个肌群", "zht": "7 天內練遍 12 個肌群", "bg": "12-те групи за 7 дни", "pl": "12 grup w 7 dni", "ro": "Cele 12 grupe în 7 zile"},
    "cuerpoSelloC_km10": {"es": "Camino del GR 131", "en": "Along the GR 131", "fr": "Sur le GR 131", "de": "Auf dem GR 131", "it": "Lungo il GR 131", "nl": "Op de GR 131", "zh": "GR 131 途中", "zht": "GR 131 途中", "bg": "По GR 131", "pl": "Na szlaku GR 131", "ro": "Pe traseul GR 131"},
    "cuerpoSelloCEtapa": {"es": "GR 131 · km {km}", "en": "GR 131 · km {km}", "fr": "GR 131 · km {km}", "de": "GR 131 · km {km}", "it": "GR 131 · km {km}", "nl": "GR 131 · km {km}", "zh": "GR 131 · {km} 公里", "zht": "GR 131 · {km} 公里", "bg": "GR 131 · км {km}", "pl": "GR 131 · km {km}", "ro": "GR 131 · km {km}"},
    "cuerpoSelloNuevoDe": {"es": "Sello nuevo: {nombre}", "en": "New stamp: {nombre}", "fr": "Nouveau tampon : {nombre}", "de": "Neuer Stempel: {nombre}", "it": "Nuovo timbro: {nombre}", "nl": "Nieuwe stempel: {nombre}", "zh": "新印章：{nombre}", "zht": "新印章：{nombre}", "bg": "Нов печат: {nombre}", "pl": "Nowa pieczątka: {nombre}", "ro": "Ștampilă nouă: {nombre}"},
    "cuerpoSellosNuevos": {"es": "{n} sello nuevo|{n} sellos nuevos", "en": "{n} new stamp|{n} new stamps", "fr": "{n} nouveau tampon|{n} nouveaux tampons", "de": "{n} neuer Stempel|{n} neue Stempel", "it": "{n} nuovo timbro|{n} nuovi timbri", "nl": "{n} nieuwe stempel|{n} nieuwe stempels", "zh": "{n} 枚新印章", "zht": "{n} 枚新印章", "bg": "{n} нов печат|{n} нови печата", "pl": "{n} nowa pieczątka|{n} nowe pieczątki|{n} nowych pieczątek", "ro": "{n} ștampilă nouă|{n} ștampile noi|{n} de ștampile noi"},
    "cuerpoSelloT_primer": {"es": "Su primera anotación. El sol de su semana ya tiene un rayo.", "en": "Your first entry. The sun of your week has its first ray.", "fr": "Votre première note. Le soleil de votre semaine a déjà un rayon.", "de": "Ihr erster Eintrag. Die Sonne Ihrer Woche hat ihren ersten Strahl.", "it": "La sua prima annotazione. Il sole della sua settimana ha già un raggio.", "nl": "Uw eerste notitie. De zon van uw week heeft zijn eerste straal.", "zh": "您的第一条记录。本周的太阳已有了第一道光芒。", "zht": "您的第一條記錄。本週的太陽已有了第一道光芒。", "bg": "Първият ви запис. Слънцето на седмицата ви вече има един лъч.", "pl": "Pierwszy wpis. Słońce tego tygodnia ma już pierwszy promień.", "ro": "Prima dumneavoastră înregistrare. Soarele săptămânii are deja o rază."},
    "cuerpoSelloT_fuerza": {"es": "Fuerza {n} día en 7: la recomendación de la OMS para su edad, cumplida.|Fuerza {n} días en 7: la recomendación de la OMS para su edad, cumplida.", "en": "Strength on {n} day in 7: the WHO recommendation for your age, met.|Strength on {n} days in 7: the WHO recommendation for your age, met.", "fr": "De la force {n} jour sur 7 : la recommandation de l’OMS pour votre âge est atteinte.|De la force {n} jours sur 7 : la recommandation de l’OMS pour votre âge est atteinte.", "de": "Kraft an {n} Tag in 7: die WHO-Empfehlung für Ihr Alter ist erfüllt.|Kraft an {n} Tagen in 7: die WHO-Empfehlung für Ihr Alter ist erfüllt.", "it": "Forza {n} giorno su 7: la raccomandazione dell’OMS per la sua età è raggiunta.|Forza {n} giorni su 7: la raccomandazione dell’OMS per la sua età è raggiunta.", "nl": "Kracht op {n} dag in 7: de WHO-aanbeveling voor uw leeftijd is gehaald.|Kracht op {n} dagen in 7: de WHO-aanbeveling voor uw leeftijd is gehaald.", "zh": "7 天内 {n} 天力量训练：已达到世卫组织对您年龄段的建议。", "zht": "7 天內 {n} 天力量訓練：已達到世界衛生組織對您年齡段的建議。", "bg": "Силови упражнения в {n} ден от 7: препоръката на СЗО за вашата възраст е изпълнена.|Силови упражнения в {n} дни от 7: препоръката на СЗО за вашата възраст е изпълнена.", "pl": "Siła {n} dzień na 7: zalecenie WHO dla tego wieku spełnione.|Siła {n} dni na 7: zalecenie WHO dla tego wieku spełnione.|Siła {n} dni na 7: zalecenie WHO dla tego wieku spełnione.", "ro": "Forță în {n} zi din 7: recomandarea OMS pentru vârsta dumneavoastră, îndeplinită.|Forță în {n} zile din 7: recomandarea OMS pentru vârsta dumneavoastră, îndeplinită.|Forță în {n} de zile din 7: recomandarea OMS pentru vârsta dumneavoastră, îndeplinită."},
    "cuerpoSelloT_mov": {"es": "Ha llegado a los {n} minutos de movimiento en 7 días que recomienda la OMS para su edad.", "en": "You have reached the {n} minutes of movement in 7 days the WHO recommends for your age.", "fr": "Vous avez atteint les {n} minutes de mouvement en 7 jours recommandées par l’OMS pour votre âge.", "de": "Sie haben die {n} Minuten Bewegung in 7 Tagen erreicht, die die WHO für Ihr Alter empfiehlt.", "it": "Ha raggiunto i {n} minuti di movimento in 7 giorni raccomandati dall’OMS per la sua età.", "nl": "U hebt de {n} minuten beweging in 7 dagen gehaald die de WHO voor uw leeftijd aanbeveelt.", "zh": "您已达到世卫组织对您年龄段建议的 7 天内 {n} 分钟运动量。", "zht": "您已達到世界衛生組織對您年齡段建議的 7 天內 {n} 分鐘運動量。", "bg": "Достигнахте {n} минути движение за 7 дни, които СЗО препоръчва за вашата възраст.", "pl": "Osiągnięto {n} minut ruchu w 7 dni, które WHO zaleca dla tego wieku.", "ro": "Ați ajuns la {n} min de mișcare în 7 zile, cât recomandă OMS pentru vârsta dumneavoastră."},
    "cuerpoSelloT_sol": {"es": "Fuerza y movimiento cumplidos. El sol de su semana está arriba.", "en": "Strength and movement done. The sun of your week is up.", "fr": "Force et mouvement atteints. Le soleil de votre semaine est au plus haut.", "de": "Kraft und Bewegung geschafft. Die Sonne Ihrer Woche steht oben.", "it": "Forza e movimento raggiunti. Il sole della sua settimana è alto.", "nl": "Kracht en beweging gehaald. De zon van uw week staat hoog.", "zh": "力量与运动均已达标。本周的太阳已升到顶点。", "zht": "力量與運動均已達標。本週的太陽已升到頂點。", "bg": "Сила и движение – изпълнени. Слънцето на седмицата ви е горе.", "pl": "Siła i ruch spełnione. Słońce tego tygodnia jest wysoko.", "ro": "Forță și mișcare îndeplinite. Soarele săptămânii dumneavoastră e sus."},
    "cuerpoSelloT_doce": {"es": "Ha trabajado los 12 grupos musculares en 7 días.", "en": "You have worked all 12 muscle groups in 7 days.", "fr": "Vous avez travaillé les 12 groupes musculaires en 7 jours.", "de": "Sie haben alle 12 Muskelgruppen in 7 Tagen trainiert.", "it": "Ha allenato i 12 gruppi muscolari in 7 giorni.", "nl": "U hebt alle 12 spiergroepen in 7 dagen getraind.", "zh": "您在 7 天内练遍了全部 12 个肌群。", "zht": "您在 7 天內練遍了全部 12 個肌群。", "bg": "Тренирахте всичките 12 мускулни групи за 7 дни.", "pl": "Przećwiczono wszystkie 12 grup mięśniowych w 7 dni.", "ro": "Ați lucrat toate cele 12 grupe musculare în 7 zile."},
    "cuerpoSelloT_km10": {"es": "Diez kilómetros de travesía por la isla. La Caldera está a {km}.", "en": "Ten kilometres of your crossing of the island. La Caldera is {km} away.", "fr": "Dix kilomètres de traversée sur l’île. La Caldera est à {km}.", "de": "Zehn Kilometer Durchquerung der Insel. La Caldera ist {km} entfernt.", "it": "Dieci chilometri di traversata dell’isola. La Caldera è a {km}.", "nl": "Tien kilometer van uw tocht over het eiland. La Caldera is nog {km} ver.", "zh": "已在岛上穿越十公里。距 La Caldera 还有 {km}。", "zht": "已在島上穿越十公里。距 La Caldera 還有 {km}。", "bg": "Десет километра от прехода по острова. La Caldera е на {km}.", "pl": "Dziesięć kilometrów przejścia przez wyspę. Do La Caldera zostało {km}.", "ro": "Zece kilometri de traversare pe insulă. La Caldera e la {km}."},
    "cuerpoSelloTEtapa": {"es": "Etapa {n} del GR 131 cumplida. Lleva {km} de travesía.", "en": "Stage {n} of the GR 131 done. You have covered {km}.", "fr": "Étape {n} du GR 131 franchie. Vous avez parcouru {km}.", "de": "Etappe {n} des GR 131 geschafft. Sie haben {km} zurückgelegt.", "it": "Tappa {n} del GR 131 completata. Ha percorso {km}.", "nl": "Etappe {n} van de GR 131 gehaald. U hebt {km} afgelegd.", "zh": "GR 131 第 {n} 段已完成。您已前进 {km}。", "zht": "GR 131 第 {n} 段已完成。您已前進 {km}。", "bg": "Етап {n} от GR 131 е изминат. Изминахте {km}.", "pl": "Etap {n} szlaku GR 131 zaliczony. Przebyto {km}.", "ro": "Etapa {n} a traseului GR 131, încheiată. Ați parcurs {km} din traversare."},
    "cuerpoSeguir": {"es": "Seguir", "en": "Continue", "fr": "Continuer", "de": "Weiter", "it": "Continua", "nl": "Verder", "zh": "继续", "zht": "繼續", "bg": "Продължи", "pl": "Dalej", "ro": "Continuați"},
    "cuerpoPostalTitulo": {"es": "Su postal", "en": "Your postcard", "fr": "Votre carte postale", "de": "Ihre Postkarte", "it": "La sua cartolina", "nl": "Uw ansichtkaart", "zh": "您的明信片", "zht": "您的明信片", "bg": "Вашата картичка", "pl": "Pocztówka", "ro": "Cartea dumneavoastră poștală"},
    "cuerpoPostalTexto": {"es": "Su semana en una imagen, para guardarla o enviarla.", "en": "Your week in one picture, to save or send.", "fr": "Votre semaine en une image, à garder ou à envoyer.", "de": "Ihre Woche in einem Bild, zum Speichern oder Verschicken.", "it": "La sua settimana in un’immagine, da salvare o inviare.", "nl": "Uw week in één beeld, om te bewaren of te versturen.", "zh": "把您的一周做成一张图片，可以保存或分享。", "zht": "把您的一週做成一張圖片，可以儲存或分享。", "bg": "Вашата седмица в една снимка – да я запазите или изпратите.", "pl": "Tydzień na jednym obrazku – do zapisania lub wysłania.", "ro": "Săptămâna dumneavoastră într-o imagine, ca s-o salvați sau s-o trimiteți."},
    "cuerpoPostalCrear": {"es": "Crear mi postal", "en": "Create my postcard", "fr": "Créer ma carte postale", "de": "Meine Postkarte erstellen", "it": "Crea la mia cartolina", "nl": "Mijn ansichtkaart maken", "zh": "制作我的明信片", "zht": "製作我的明信片", "bg": "Създай картичката ми", "pl": "Utwórz pocztówkę", "ro": "Creați cartea poștală"},
    "cuerpoPostalPreparando": {"es": "Preparando…", "en": "Preparing…", "fr": "Préparation…", "de": "Wird erstellt …", "it": "Preparazione…", "nl": "Bezig…", "zh": "正在制作…", "zht": "正在製作…", "bg": "Подготвя се…", "pl": "Przygotowywanie…", "ro": "Se pregătește…"},
    "cuerpoPostalLema": {"es": "Mi semana en Tenerife", "en": "My week in Tenerife", "fr": "Ma semaine à Tenerife", "de": "Meine Woche auf Teneriffa", "it": "La mia settimana a Tenerife", "nl": "Mijn week op Tenerife", "zh": "我在特内里费的一周", "zht": "我在特內里費的一週", "bg": "Моята седмица на Тенерифе", "pl": "Mój tydzień na Teneryfie", "ro": "Săptămâna mea în Tenerife"},
    "cuerpoPostalLDias": {"es": "día con fuerza|días con fuerza", "en": "strength day|strength days", "fr": "jour de force|jours de force", "de": "Krafttag|Krafttage", "it": "giorno di forza|giorni di forza", "nl": "krachtdag|krachtdagen", "zh": "天力量训练", "zht": "天力量訓練", "bg": "силов ден|силови дни", "pl": "dzień siły|dni siły|dni siły", "ro": "zi de forță|zile de forță|de zile de forță"},
    "cuerpoPostalLMin": {"es": "min de movimiento", "en": "min of movement", "fr": "min de mouvement", "de": "Min. Bewegung", "it": "min di movimento", "nl": "min beweging", "zh": "分钟运动", "zht": "分鐘運動", "bg": "мин движение", "pl": "min ruchu", "ro": "min de mișcare"},
    "cuerpoPostalLKm": {"es": "km del GR 131", "en": "km of the GR 131", "fr": "km du GR 131", "de": "km auf dem GR 131", "it": "km del GR 131", "nl": "km op de GR 131", "zh": "公里 GR 131", "zht": "公里 GR 131", "bg": "км по GR 131", "pl": "km szlaku GR 131", "ro": "km pe GR 131"},
    "cuerpoPostalAlt": {"es": "Postal: su personaje ante el Teide, con sus días de fuerza, sus minutos y sus kilómetros.", "en": "Postcard: your character in front of Mount Teide, with your strength days, minutes and kilometres.", "fr": "Carte postale : votre personnage devant le Teide, avec vos jours de force, vos minutes et vos kilomètres.", "de": "Postkarte: Ihre Figur vor dem Teide, mit Ihren Krafttagen, Minuten und Kilometern.", "it": "Cartolina: il suo personaggio davanti al Teide, con i giorni di forza, i minuti e i chilometri.", "nl": "Ansichtkaart: uw personage voor de Teide, met uw krachtdagen, minuten en kilometers.", "zh": "明信片：您的角色站在泰德峰前，附有您的力量训练天数、分钟数和公里数。", "zht": "明信片：您的角色站在泰德峰前，附有您的力量訓練天數、分鐘數和公里數。", "bg": "Картичка: вашият герой пред Тейде, с дните със силови упражнения, минутите и километрите ви.", "pl": "Pocztówka: postać przed Teide, z dniami siły, minutami i kilometrami.", "ro": "Carte poștală: personajul dumneavoastră în fața muntelui Teide, cu zilele de forță, minutele și kilometrii dumneavoastră."},
    "cuerpoPostalGuardar": {"es": "Mantenga el dedo sobre la imagen para guardarla.", "en": "Press and hold the image to save it.", "fr": "Appuyez longuement sur l’image pour l’enregistrer.", "de": "Halten Sie das Bild gedrückt, um es zu speichern.", "it": "Tenga premuta l’immagine per salvarla.", "nl": "Houd de afbeelding ingedrukt om ze op te slaan.", "zh": "长按图片即可保存。", "zht": "長按圖片即可儲存。", "bg": "Задръжте пръста върху снимката, за да я запазите.", "pl": "Aby zapisać obraz, należy go przytrzymać.", "ro": "Țineți degetul apăsat pe imagine ca s-o salvați."},
    "cuerpoCompartir": {"es": "Compartir", "en": "Share", "fr": "Partager", "de": "Teilen", "it": "Condividi", "nl": "Delen", "zh": "分享", "zht": "分享", "bg": "Споделяне", "pl": "Udostępnij", "ro": "Distribuiți"},
    "cuerpoGuardarImagen": {"es": "Guardar la imagen", "en": "Save the image", "fr": "Enregistrer l’image", "de": "Bild speichern", "it": "Salva l’immagine", "nl": "Afbeelding opslaan", "zh": "保存图片", "zht": "儲存圖片", "bg": "Запази снимката", "pl": "Zapisz obraz", "ro": "Salvați imaginea"},
    "cuerpoCerrarB": {"es": "Cerrar", "en": "Close", "fr": "Fermer", "de": "Schließen", "it": "Chiudi", "nl": "Sluiten", "zh": "关闭", "zht": "關閉", "bg": "Затвори", "pl": "Zamknij", "ro": "Închideți"},
    "cuerpoPostalError": {"es": "No se ha podido crear la imagen en este navegador.", "en": "The image could not be created in this browser.", "fr": "Impossible de créer l’image dans ce navigateur.", "de": "Das Bild konnte in diesem Browser nicht erstellt werden.", "it": "Non è stato possibile creare l’immagine in questo browser.", "nl": "De afbeelding kon in deze browser niet worden gemaakt.", "zh": "无法在此浏览器中生成图片。", "zht": "無法在此瀏覽器中產生圖片。", "bg": "Снимката не можа да се създаде в този браузър.", "pl": "Nie udało się utworzyć obrazu w tej przeglądarce.", "ro": "Imaginea nu a putut fi creată în acest browser."},
    "cuerpoSecCuerpo": {"es": "Cuerpo", "en": "Body", "fr": "Corps", "de": "Körper", "it": "Corpo", "nl": "Lichaam", "zh": "身体", "zht": "身體", "bg": "Тяло", "pl": "Ciało", "ro": "Corp"},
    "cuerpoSecCara": {"es": "Pelo y cara", "en": "Hair and face", "fr": "Cheveux et visage", "de": "Haare und Gesicht", "it": "Capelli e viso", "nl": "Haar en gezicht", "zh": "头发和面部", "zht": "頭髮和臉部", "bg": "Коса и лице", "pl": "Włosy i twarz", "ro": "Păr și față"},
    "cuerpoSecRopa": {"es": "Ropa", "en": "Clothes", "fr": "Vêtements", "de": "Kleidung", "it": "Abbigliamento", "nl": "Kleding", "zh": "衣着", "zht": "衣著", "bg": "Облекло", "pl": "Ubranie", "ro": "Haine"},
    "cuerpoSecAyudas": {"es": "Gafas y ayudas", "en": "Glasses and aids", "fr": "Lunettes et aides techniques", "de": "Brille und Hilfsmittel", "it": "Occhiali e ausili", "nl": "Bril en hulpmiddelen", "zh": "眼镜和辅助器具", "zht": "眼鏡和輔具", "bg": "Очила и помощни средства", "pl": "Okulary i pomoce", "ro": "Ochelari și proteze"},
    "cuerpoOp_fig": {"es": "Silueta", "en": "Silhouette", "fr": "Silhouette", "de": "Silhouette", "it": "Silhouette", "nl": "Silhouet", "zh": "体型轮廓", "zht": "體型輪廓", "bg": "Силует", "pl": "Sylwetka", "ro": "Siluetă"},
    "cuerpoOp_comp": {"es": "Complexión", "en": "Build", "fr": "Corpulence", "de": "Statur", "it": "Corporatura", "nl": "Lichaamsbouw", "zh": "体格", "zht": "體格", "bg": "Телосложение", "pl": "Budowa", "ro": "Constituție"},
    "cuerpoOp_piel": {"es": "Tono de piel", "en": "Skin tone", "fr": "Teint", "de": "Hautton", "it": "Carnagione", "nl": "Huidskleur", "zh": "肤色", "zht": "膚色", "bg": "Тен на кожата", "pl": "Odcień skóry", "ro": "Nuanța pielii"},
    "cuerpoOp_pelo": {"es": "Peinado", "en": "Hairstyle", "fr": "Coiffure", "de": "Frisur", "it": "Acconciatura", "nl": "Kapsel", "zh": "发型", "zht": "髮型", "bg": "Прическа", "pl": "Fryzura", "ro": "Coafură"},
    "cuerpoOp_peloColor": {"es": "Color del pelo", "en": "Hair colour", "fr": "Couleur des cheveux", "de": "Haarfarbe", "it": "Colore dei capelli", "nl": "Haarkleur", "zh": "发色", "zht": "髮色", "bg": "Цвят на косата", "pl": "Kolor włosów", "ro": "Culoarea părului"},
    "cuerpoOp_barba": {"es": "Barba", "en": "Beard", "fr": "Barbe", "de": "Bart", "it": "Barba", "nl": "Baard", "zh": "胡子", "zht": "鬍子", "bg": "Брада", "pl": "Zarost", "ro": "Barbă"},
    "cuerpoOp_cabeza": {"es": "En la cabeza", "en": "On the head", "fr": "Sur la tête", "de": "Auf dem Kopf", "it": "In testa", "nl": "Op het hoofd", "zh": "头上", "zht": "頭上", "bg": "На главата", "pl": "Na głowie", "ro": "Pe cap"},
    "cuerpoOp_gafas": {"es": "Gafas", "en": "Glasses", "fr": "Lunettes", "de": "Brille", "it": "Occhiali", "nl": "Bril", "zh": "眼镜", "zht": "眼鏡", "bg": "Очила", "pl": "Okulary", "ro": "Ochelari"},
    "cuerpoOp_audifono": {"es": "Audífono", "en": "Hearing aid", "fr": "Appareil auditif", "de": "Hörgerät", "it": "Apparecchio acustico", "nl": "Hoortoestel", "zh": "助听器", "zht": "助聽器", "bg": "Слухов апарат", "pl": "Aparat słuchowy", "ro": "Proteză auditivă"},
    "cuerpoOp_protesis": {"es": "Prótesis", "en": "Prosthesis", "fr": "Prothèse", "de": "Prothese", "it": "Protesi", "nl": "Prothese", "zh": "假肢", "zht": "義肢", "bg": "Протеза", "pl": "Proteza", "ro": "Proteză"},
    "cuerpoOp_arriba": {"es": "Parte de arriba", "en": "Top", "fr": "Haut", "de": "Oberteil", "it": "Sopra", "nl": "Shirt", "zh": "上衣", "zht": "上衣", "bg": "Горнище", "pl": "Góra", "ro": "Partea de sus"},
    "cuerpoOp_arribaColor": {"es": "Color de arriba", "en": "Top colour", "fr": "Couleur du haut", "de": "Farbe des Oberteils", "it": "Colore sopra", "nl": "Kleur shirt", "zh": "上衣颜色", "zht": "上衣顏色", "bg": "Цвят на горнището", "pl": "Kolor góry", "ro": "Culoarea părții de sus"},
    "cuerpoOp_abajo": {"es": "Parte de abajo", "en": "Bottoms", "fr": "Bas", "de": "Unterteil", "it": "Sotto", "nl": "Broek", "zh": "下装", "zht": "下著", "bg": "Долнище", "pl": "Dół", "ro": "Partea de jos"},
    "cuerpoOp_abajoColor": {"es": "Color de abajo", "en": "Bottoms colour", "fr": "Couleur du bas", "de": "Farbe des Unterteils", "it": "Colore sotto", "nl": "Kleur broek", "zh": "下装颜色", "zht": "下著顏色", "bg": "Цвят на долнището", "pl": "Kolor dołu", "ro": "Culoarea părții de jos"},
    "cuerpoOp_calzado": {"es": "Calzado", "en": "Footwear", "fr": "Chaussures", "de": "Schuhe", "it": "Scarpe", "nl": "Schoenen", "zh": "鞋子", "zht": "鞋子", "bg": "Обувки", "pl": "Obuwie", "ro": "Încălțăminte"},
    "cuerpoOp_calzadoColor": {"es": "Color del calzado", "en": "Footwear colour", "fr": "Couleur des chaussures", "de": "Schuhfarbe", "it": "Colore delle scarpe", "nl": "Kleur schoenen", "zh": "鞋子颜色", "zht": "鞋子顏色", "bg": "Цвят на обувките", "pl": "Kolor obuwia", "ro": "Culoarea încălțămintei"},
    "cuerpoFig_a": {"es": "Hombros más anchos", "en": "Broader shoulders", "fr": "Épaules plus larges", "de": "Breitere Schultern", "it": "Spalle più larghe", "nl": "Bredere schouders", "zh": "肩部较宽", "zht": "肩膀較寬", "bg": "По-широки рамене", "pl": "Szersze barki", "ro": "Umeri mai lați"},
    "cuerpoFig_b": {"es": "Caderas más anchas", "en": "Broader hips", "fr": "Hanches plus larges", "de": "Breitere Hüften", "it": "Fianchi più larghi", "nl": "Bredere heupen", "zh": "臀部较宽", "zht": "臀部較寬", "bg": "По-широк ханш", "pl": "Szersze biodra", "ro": "Șolduri mai late"},
    "cuerpoComp_0": {"es": "Delgada", "en": "Slim", "fr": "Mince", "de": "Schmal", "it": "Snella", "nl": "Slank", "zh": "偏瘦", "zht": "偏瘦", "bg": "Слабо", "pl": "Szczupła", "ro": "Suplă"},
    "cuerpoComp_1": {"es": "Media", "en": "Medium", "fr": "Moyenne", "de": "Mittel", "it": "Media", "nl": "Gemiddeld", "zh": "中等", "zht": "中等", "bg": "Средно", "pl": "Średnia", "ro": "Medie"},
    "cuerpoComp_2": {"es": "Ancha", "en": "Broad", "fr": "Large", "de": "Breit", "it": "Robusta", "nl": "Breed", "zh": "偏壮", "zht": "偏壯", "bg": "Едро", "pl": "Masywna", "ro": "Robustă"},
    "cuerpoPelo_calvo": {"es": "Sin pelo", "en": "No hair", "fr": "Sans cheveux", "de": "Keine Haare", "it": "Senza capelli", "nl": "Geen haar", "zh": "光头", "zht": "光頭", "bg": "Без коса", "pl": "Bez włosów", "ro": "Fără păr"},
    "cuerpoPelo_rapado": {"es": "Rapado", "en": "Buzz cut", "fr": "Rasés", "de": "Kurz geschoren", "it": "Rasati", "nl": "Gemillimeterd", "zh": "寸头", "zht": "平頭", "bg": "Много къса", "pl": "Na jeża", "ro": "Tuns foarte scurt"},
    "cuerpoPelo_corto": {"es": "Corto", "en": "Short", "fr": "Courts", "de": "Kurz", "it": "Corti", "nl": "Kort", "zh": "短发", "zht": "短髮", "bg": "Къса", "pl": "Krótkie", "ro": "Scurt"},
    "cuerpoPelo_medio": {"es": "Media melena", "en": "Bob", "fr": "Carré", "de": "Bob", "it": "Caschetto", "nl": "Bob", "zh": "波波头", "zht": "鮑伯頭", "bg": "Каре", "pl": "Bob", "ro": "Lungime medie"},
    "cuerpoPelo_largo": {"es": "Largo", "en": "Long", "fr": "Longs", "de": "Lang", "it": "Lunghi", "nl": "Lang", "zh": "长发", "zht": "長髮", "bg": "Дълга", "pl": "Długie", "ro": "Lung"},
    "cuerpoPelo_rizado": {"es": "Rizado", "en": "Curly", "fr": "Bouclés", "de": "Lockig", "it": "Ricci", "nl": "Krullen", "zh": "卷发", "zht": "捲髮", "bg": "Къдрава", "pl": "Kręcone", "ro": "Creț"},
    "cuerpoPelo_afro": {"es": "Afro", "en": "Afro", "fr": "Afro", "de": "Afro", "it": "Afro", "nl": "Afro", "zh": "爆炸头", "zht": "爆炸頭", "bg": "Афро", "pl": "Afro", "ro": "Afro"},
    "cuerpoPelo_mono": {"es": "Moño", "en": "Bun", "fr": "Chignon", "de": "Dutt", "it": "Chignon", "nl": "Knot", "zh": "发髻", "zht": "髮髻", "bg": "Кок", "pl": "Kok", "ro": "Coc"},
    "cuerpoPelo_coleta": {"es": "Coleta", "en": "Ponytail", "fr": "Queue-de-cheval", "de": "Pferdeschwanz", "it": "Coda", "nl": "Paardenstaart", "zh": "马尾", "zht": "馬尾", "bg": "Опашка", "pl": "Kucyk", "ro": "Coadă de cal"},
    "cuerpoPelo_trenzas": {"es": "Trenzas", "en": "Plaits", "fr": "Tresses", "de": "Zöpfe", "it": "Trecce", "nl": "Vlechten", "zh": "辫子", "zht": "辮子", "bg": "Плитки", "pl": "Warkocze", "ro": "Codițe"},
    "cuerpoBarba_no": {"es": "Sin barba", "en": "No beard", "fr": "Sans barbe", "de": "Kein Bart", "it": "Senza barba", "nl": "Geen baard", "zh": "无胡子", "zht": "無鬍子", "bg": "Без брада", "pl": "Bez zarostu", "ro": "Fără barbă"},
    "cuerpoBarba_bigote": {"es": "Bigote", "en": "Moustache", "fr": "Moustache", "de": "Schnurrbart", "it": "Baffi", "nl": "Snor", "zh": "八字胡", "zht": "八字鬍", "bg": "Мустаци", "pl": "Wąsy", "ro": "Mustață"},
    "cuerpoBarba_perilla": {"es": "Perilla", "en": "Goatee", "fr": "Bouc", "de": "Spitzbart", "it": "Pizzetto", "nl": "Sik", "zh": "山羊胡", "zht": "山羊鬍", "bg": "Козя брадичка", "pl": "Kozia bródka", "ro": "Barbișon"},
    "cuerpoBarba_corta": {"es": "Barba corta", "en": "Short beard", "fr": "Barbe courte", "de": "Kurzer Bart", "it": "Barba corta", "nl": "Korte baard", "zh": "短胡子", "zht": "短鬍子", "bg": "Къса брада", "pl": "Krótka broda", "ro": "Barbă scurtă"},
    "cuerpoBarba_larga": {"es": "Barba larga", "en": "Long beard", "fr": "Barbe longue", "de": "Langer Bart", "it": "Barba lunga", "nl": "Lange baard", "zh": "长胡子", "zht": "長鬍子", "bg": "Дълга брада", "pl": "Długa broda", "ro": "Barbă lungă"},
    "cuerpoCabeza_no": {"es": "Nada", "en": "Nothing", "fr": "Rien", "de": "Nichts", "it": "Niente", "nl": "Niets", "zh": "无", "zht": "無", "bg": "Нищо", "pl": "Nic", "ro": "Nimic"},
    "cuerpoCabeza_gorra": {"es": "Gorra", "en": "Cap", "fr": "Casquette", "de": "Kappe", "it": "Cappellino", "nl": "Pet", "zh": "鸭舌帽", "zht": "棒球帽", "bg": "Шапка с козирка", "pl": "Czapka z daszkiem", "ro": "Șapcă"},
    "cuerpoCabeza_panuelo": {"es": "Pañuelo", "en": "Headscarf", "fr": "Foulard", "de": "Kopftuch", "it": "Foulard", "nl": "Hoofddoek", "zh": "头巾", "zht": "頭巾", "bg": "Забрадка", "pl": "Chusta", "ro": "Batic"},
    "cuerpoGafas_no": {"es": "Sin gafas", "en": "No glasses", "fr": "Sans lunettes", "de": "Keine Brille", "it": "Senza occhiali", "nl": "Geen bril", "zh": "不戴眼镜", "zht": "不戴眼鏡", "bg": "Без очила", "pl": "Bez okularów", "ro": "Fără ochelari"},
    "cuerpoGafas_gafas": {"es": "Gafas", "en": "Glasses", "fr": "Lunettes", "de": "Brille", "it": "Occhiali", "nl": "Bril", "zh": "眼镜", "zht": "眼鏡", "bg": "Очила", "pl": "Okulary", "ro": "Ochelari"},
    "cuerpoGafas_sol": {"es": "Gafas de sol", "en": "Sunglasses", "fr": "Lunettes de soleil", "de": "Sonnenbrille", "it": "Occhiali da sole", "nl": "Zonnebril", "zh": "太阳镜", "zht": "太陽眼鏡", "bg": "Слънчеви очила", "pl": "Okulary przeciwsłoneczne", "ro": "Ochelari de soare"},
    "cuerpoAudif_no": {"es": "Sin audífono", "en": "No hearing aid", "fr": "Sans appareil", "de": "Kein Hörgerät", "it": "Nessuno", "nl": "Geen hoortoestel", "zh": "无", "zht": "無", "bg": "Без апарат", "pl": "Brak", "ro": "Fără proteză auditivă"},
    "cuerpoAudif_izq": {"es": "Oído izquierdo", "en": "Left ear", "fr": "Oreille gauche", "de": "Linkes Ohr", "it": "Orecchio sinistro", "nl": "Linkeroor", "zh": "左耳", "zht": "左耳", "bg": "Ляво ухо", "pl": "Lewe ucho", "ro": "Urechea stângă"},
    "cuerpoAudif_der": {"es": "Oído derecho", "en": "Right ear", "fr": "Oreille droite", "de": "Rechtes Ohr", "it": "Orecchio destro", "nl": "Rechteroor", "zh": "右耳", "zht": "右耳", "bg": "Дясно ухо", "pl": "Prawe ucho", "ro": "Urechea dreaptă"},
    "cuerpoAudif_ambos": {"es": "Los dos oídos", "en": "Both ears", "fr": "Les deux oreilles", "de": "Beide Ohren", "it": "Entrambe le orecchie", "nl": "Beide oren", "zh": "双耳", "zht": "雙耳", "bg": "Двете уши", "pl": "Oba uszy", "ro": "Ambele urechi"},
    "cuerpoProt_no": {"es": "Sin prótesis", "en": "No prosthesis", "fr": "Sans prothèse", "de": "Keine Prothese", "it": "Nessuna", "nl": "Geen prothese", "zh": "无", "zht": "無", "bg": "Без протеза", "pl": "Brak", "ro": "Fără proteză"},
    "cuerpoProt_pierna_izq": {"es": "Pierna izquierda", "en": "Left leg", "fr": "Jambe gauche", "de": "Linkes Bein", "it": "Gamba sinistra", "nl": "Linkerbeen", "zh": "左腿", "zht": "左腿", "bg": "Ляв крак", "pl": "Lewa noga", "ro": "Piciorul stâng"},
    "cuerpoProt_pierna_der": {"es": "Pierna derecha", "en": "Right leg", "fr": "Jambe droite", "de": "Rechtes Bein", "it": "Gamba destra", "nl": "Rechterbeen", "zh": "右腿", "zht": "右腿", "bg": "Десен крак", "pl": "Prawa noga", "ro": "Piciorul drept"},
    "cuerpoProt_brazo_izq": {"es": "Brazo izquierdo", "en": "Left arm", "fr": "Bras gauche", "de": "Linker Arm", "it": "Braccio sinistro", "nl": "Linkerarm", "zh": "左臂", "zht": "左臂", "bg": "Лява ръка", "pl": "Lewa ręka", "ro": "Brațul stâng"},
    "cuerpoProt_brazo_der": {"es": "Brazo derecho", "en": "Right arm", "fr": "Bras droit", "de": "Rechter Arm", "it": "Braccio destro", "nl": "Rechterarm", "zh": "右臂", "zht": "右臂", "bg": "Дясна ръка", "pl": "Prawa ręka", "ro": "Brațul drept"},
    "cuerpoArriba_camiseta": {"es": "Camiseta", "en": "T-shirt", "fr": "T-shirt", "de": "T-Shirt", "it": "Maglietta", "nl": "T-shirt", "zh": "T恤", "zht": "T恤", "bg": "Тениска", "pl": "Koszulka", "ro": "Tricou"},
    "cuerpoArriba_tirantes": {"es": "Camiseta de tirantes", "en": "Vest", "fr": "Débardeur", "de": "Tanktop", "it": "Canottiera", "nl": "Tanktop", "zh": "背心", "zht": "背心", "bg": "Потник", "pl": "Koszulka na ramiączkach", "ro": "Maiou"},
    "cuerpoArriba_top": {"es": "Top deportivo", "en": "Sports bra", "fr": "Brassière de sport", "de": "Sporttop", "it": "Top sportivo", "nl": "Sporttop", "zh": "运动内衣", "zht": "運動內衣", "bg": "Спортно бюстие", "pl": "Top sportowy", "ro": "Bustieră sport"},
    "cuerpoArriba_manga_larga": {"es": "Manga larga", "en": "Long sleeves", "fr": "Manches longues", "de": "Langarm", "it": "Maniche lunghe", "nl": "Lange mouwen", "zh": "长袖", "zht": "長袖", "bg": "Дълъг ръкав", "pl": "Długi rękaw", "ro": "Mânecă lungă"},
    "cuerpoArriba_sin": {"es": "Sin camiseta", "en": "No top", "fr": "Sans haut", "de": "Ohne Oberteil", "it": "Senza maglietta", "nl": "Geen shirt", "zh": "不穿上衣", "zht": "不穿上衣", "bg": "Без горнище", "pl": "Bez koszulki", "ro": "Fără tricou"},
    "cuerpoAbajo_corto": {"es": "Pantalón corto", "en": "Shorts", "fr": "Short", "de": "Kurze Hose", "it": "Pantaloncini", "nl": "Korte broek", "zh": "短裤", "zht": "短褲", "bg": "Къси панталони", "pl": "Krótkie spodenki", "ro": "Pantaloni scurți"},
    "cuerpoAbajo_mallas_cortas": {"es": "Mallas cortas", "en": "Short leggings", "fr": "Cycliste", "de": "Kurze Leggings", "it": "Leggings corti", "nl": "Korte legging", "zh": "短款紧身裤", "zht": "短版緊身褲", "bg": "Къс клин", "pl": "Krótkie legginsy", "ro": "Colanți scurți"},
    "cuerpoAbajo_mallas": {"es": "Mallas largas", "en": "Long leggings", "fr": "Legging", "de": "Lange Leggings", "it": "Leggings lunghi", "nl": "Lange legging", "zh": "长款紧身裤", "zht": "長版緊身褲", "bg": "Дълъг клин", "pl": "Długie legginsy", "ro": "Colanți lungi"},
    "cuerpoAbajo_largo": {"es": "Pantalón largo", "en": "Trousers", "fr": "Pantalon", "de": "Lange Hose", "it": "Pantaloni lunghi", "nl": "Lange broek", "zh": "长裤", "zht": "長褲", "bg": "Дълги панталони", "pl": "Długie spodnie", "ro": "Pantaloni lungi"},
    "cuerpoCalzado_zapatillas": {"es": "Zapatillas", "en": "Trainers", "fr": "Baskets", "de": "Turnschuhe", "it": "Scarpe da ginnastica", "nl": "Sportschoenen", "zh": "运动鞋", "zht": "運動鞋", "bg": "Маратонки", "pl": "Buty sportowe", "ro": "Pantofi sport"},
    "cuerpoCalzado_botas": {"es": "Botas de montaña", "en": "Hiking boots", "fr": "Chaussures de randonnée", "de": "Wanderschuhe", "it": "Scarponi da trekking", "nl": "Wandelschoenen", "zh": "登山靴", "zht": "登山靴", "bg": "Туристически обувки", "pl": "Buty trekkingowe", "ro": "Bocanci de munte"},
    "cuerpoCalzado_descalzo": {"es": "Sin calzado", "en": "No shoes", "fr": "Pieds nus", "de": "Barfuß", "it": "A piedi nudi", "nl": "Blootsvoets", "zh": "赤脚", "zht": "赤腳", "bg": "Без обувки", "pl": "Boso", "ro": "Fără încălțăminte"},
    "cuerpoPeloC_0": {"es": "Negro", "en": "Black", "fr": "Noirs", "de": "Schwarz", "it": "Neri", "nl": "Zwart", "zh": "黑色", "zht": "黑色", "bg": "Черна", "pl": "Czarne", "ro": "Negru"},
    "cuerpoPeloC_1": {"es": "Castaño oscuro", "en": "Dark brown", "fr": "Châtain foncé", "de": "Dunkelbraun", "it": "Castano scuro", "nl": "Donkerbruin", "zh": "深棕色", "zht": "深棕色", "bg": "Тъмнокестенява", "pl": "Ciemnobrązowe", "ro": "Șaten închis"},
    "cuerpoPeloC_2": {"es": "Castaño", "en": "Brown", "fr": "Châtains", "de": "Braun", "it": "Castani", "nl": "Bruin", "zh": "棕色", "zht": "棕色", "bg": "Кестенява", "pl": "Brązowe", "ro": "Șaten"},
    "cuerpoPeloC_3": {"es": "Rubio oscuro", "en": "Dark blond", "fr": "Blond foncé", "de": "Dunkelblond", "it": "Biondo scuro", "nl": "Donkerblond", "zh": "深金色", "zht": "深金色", "bg": "Тъмноруса", "pl": "Ciemny blond", "ro": "Blond închis"},
    "cuerpoPeloC_4": {"es": "Rubio", "en": "Blond", "fr": "Blonds", "de": "Blond", "it": "Biondi", "nl": "Blond", "zh": "金色", "zht": "金色", "bg": "Руса", "pl": "Blond", "ro": "Blond"},
    "cuerpoPeloC_5": {"es": "Pelirrojo", "en": "Red", "fr": "Roux", "de": "Rot", "it": "Rossi", "nl": "Rood", "zh": "红色", "zht": "紅色", "bg": "Рижа", "pl": "Rude", "ro": "Roșcat"},
    "cuerpoPeloC_6": {"es": "Gris", "en": "Grey", "fr": "Gris", "de": "Grau", "it": "Grigi", "nl": "Grijs", "zh": "灰色", "zht": "灰色", "bg": "Сива", "pl": "Siwe", "ro": "Cărunt"},
    "cuerpoPeloC_7": {"es": "Blanco", "en": "White", "fr": "Blancs", "de": "Weiß", "it": "Bianchi", "nl": "Wit", "zh": "白色", "zht": "白色", "bg": "Бяла", "pl": "Białe", "ro": "Alb"},
    "cuerpoPeloC_8": {"es": "Azul", "en": "Blue", "fr": "Bleus", "de": "Blau", "it": "Blu", "nl": "Blauw", "zh": "蓝色", "zht": "藍色", "bg": "Синя", "pl": "Niebieskie", "ro": "Albastru"},
    "cuerpoPeloC_9": {"es": "Rosa", "en": "Pink", "fr": "Roses", "de": "Rosa", "it": "Rosa", "nl": "Roze", "zh": "粉色", "zht": "粉紅色", "bg": "Розова", "pl": "Różowe", "ro": "Roz"},
    "cuerpoColor_0": {"es": "Negro", "en": "Black", "fr": "Noir", "de": "Schwarz", "it": "Nero", "nl": "Zwart", "zh": "黑色", "zht": "黑色", "bg": "Черно", "pl": "Czarny", "ro": "Negru"},
    "cuerpoColor_1": {"es": "Gris", "en": "Grey", "fr": "Gris", "de": "Grau", "it": "Grigio", "nl": "Grijs", "zh": "灰色", "zht": "灰色", "bg": "Сиво", "pl": "Szary", "ro": "Gri"},
    "cuerpoColor_2": {"es": "Blanco", "en": "White", "fr": "Blanc", "de": "Weiß", "it": "Bianco", "nl": "Wit", "zh": "白色", "zht": "白色", "bg": "Бяло", "pl": "Biały", "ro": "Alb"},
    "cuerpoColor_3": {"es": "Azul marino", "en": "Navy", "fr": "Bleu marine", "de": "Marineblau", "it": "Blu navy", "nl": "Marineblauw", "zh": "藏青色", "zht": "海軍藍", "bg": "Тъмносиньо", "pl": "Granatowy", "ro": "Bleumarin"},
    "cuerpoColor_4": {"es": "Azul", "en": "Blue", "fr": "Bleu", "de": "Blau", "it": "Blu", "nl": "Blauw", "zh": "蓝色", "zht": "藍色", "bg": "Синьо", "pl": "Niebieski", "ro": "Albastru"},
    "cuerpoColor_5": {"es": "Turquesa", "en": "Turquoise", "fr": "Turquoise", "de": "Türkis", "it": "Turchese", "nl": "Turquoise", "zh": "绿松石色", "zht": "土耳其藍", "bg": "Тюркоазено", "pl": "Turkusowy", "ro": "Turcoaz"},
    "cuerpoColor_6": {"es": "Verde", "en": "Green", "fr": "Vert", "de": "Grün", "it": "Verde", "nl": "Groen", "zh": "绿色", "zht": "綠色", "bg": "Зелено", "pl": "Zielony", "ro": "Verde"},
    "cuerpoColor_7": {"es": "Dorado", "en": "Gold", "fr": "Doré", "de": "Gold", "it": "Oro", "nl": "Goud", "zh": "金色", "zht": "金色", "bg": "Златисто", "pl": "Złoty", "ro": "Auriu"},
    "cuerpoColor_8": {"es": "Rojo", "en": "Red", "fr": "Rouge", "de": "Rot", "it": "Rosso", "nl": "Rood", "zh": "红色", "zht": "紅色", "bg": "Червено", "pl": "Czerwony", "ro": "Roșu"},
    "cuerpoColor_9": {"es": "Rosa", "en": "Pink", "fr": "Rose", "de": "Rosa", "it": "Rosa", "nl": "Roze", "zh": "粉色", "zht": "粉紅色", "bg": "Розово", "pl": "Różowy", "ro": "Roz"},
    "cuerpoPielTono": {"es": "Tono {n} de 10", "en": "Tone {n} of 10", "fr": "Teinte {n} sur 10", "de": "Ton {n} von 10", "it": "Tono {n} di 10", "nl": "Tint {n} van 10", "zh": "色调 {n}/10", "zht": "色調 {n}/10", "bg": "Тон {n} от 10", "pl": "Odcień {n} z 10", "ro": "Nuanța {n} din 10"},
    "cuerpoPielNoRealista": {"es": "Tono no realista", "en": "Non-realistic tone", "fr": "Teinte non réaliste", "de": "Nicht realistischer Ton", "it": "Tono non realistico", "nl": "Niet-realistische tint", "zh": "非写实色调", "zht": "非寫實色調", "bg": "Нереалистичен тон", "pl": "Odcień nierealistyczny", "ro": "Nuanță nerealistă"},
    "cuerpoPielAyuda": {"es": "Del más claro (1) al más oscuro (10).", "en": "From lightest (1) to darkest (10).", "fr": "De la plus claire (1) à la plus foncée (10).", "de": "Vom hellsten (1) bis zum dunkelsten (10).", "it": "Dal più chiaro (1) al più scuro (10).", "nl": "Van de lichtste (1) tot de donkerste (10).", "zh": "从最浅（1）到最深（10）。", "zht": "從最淺（1）到最深（10）。", "bg": "От най-светлия (1) до най-тъмния (10).", "pl": "Od najjaśniejszego (1) do najciemniejszego (10).", "ro": "De la cea mai deschisă (1) la cea mai închisă (10)."},
    "cuerpoAlAzar": {"es": "Al azar", "en": "Random", "fr": "Au hasard", "de": "Zufällig", "it": "A caso", "nl": "Willekeurig", "zh": "随机", "zht": "隨機", "bg": "Случайно", "pl": "Losowo", "ro": "La întâmplare"},
    "cuerpoListo": {"es": "Listo", "en": "Done", "fr": "Terminé", "de": "Fertig", "it": "Fatto", "nl": "Klaar", "zh": "完成", "zht": "完成", "bg": "Готово", "pl": "Gotowe", "ro": "Gata"},
    "cuerpoPrivacidadEvo": {"es": "Sus series, su movimiento y sus comidas se guardan solo en este dispositivo. El peso y los datos del perfil, también en su cuenta si usted lo activa en «Cuenta».", "en": "Your sets, movement and meals are stored on this device only. Your weight and profile details are also saved to your account if you turn that on under «Account».", "fr": "Vos séries, votre activité et vos repas sont enregistrés uniquement sur cet appareil. Votre poids et les données du profil le sont aussi dans votre compte si vous l’activez dans «Compte».", "de": "Ihre Sätze, Ihre Bewegung und Ihre Mahlzeiten werden nur auf diesem Gerät gespeichert. Das Gewicht und die Profildaten auch in Ihrem Konto, wenn Sie das unter «Konto» einschalten.", "it": "Le serie, il movimento e i pasti sono salvati solo su questo dispositivo. Il peso e i dati del profilo anche nell’account, se Lei lo attiva in «Account».", "nl": "Uw sets, beweging en maaltijden worden alleen op dit apparaat opgeslagen. Uw gewicht en profielgegevens ook in uw account, als u dat onder «Account» aanzet.", "zh": "您的训练组数、运动和饮食只保存在本设备上。体重和个人资料在您于「账户」中开启后，也会保存到您的账户。", "zht": "您的訓練組數、運動和飲食只儲存在此裝置上。體重和個人資料在您於「帳戶」中開啟後，也會儲存到您的帳戶。", "bg": "Сериите, движението и храненията ви се пазят само на това устройство. Теглото и данните от профила се пазят и в акаунта ви, ако включите това в «Акаунт».", "pl": "Serie, ruch i posiłki są zapisywane tylko na tym urządzeniu. Waga i dane profilu także na koncie, jeśli włączy się to w sekcji «Konto».", "ro": "Seriile, mișcarea și mesele se salvează doar pe acest dispozitiv. Greutatea și datele profilului se salvează și în contul dumneavoastră, dacă activați opțiunea din «Cont»."},
    "cuerpoPrivacidad": {"es": "Todo se guarda solo en este dispositivo. No se sube a ninguna parte.", "en": "Everything is saved on this device only. Nothing is uploaded.", "fr": "Tout est enregistré uniquement sur cet appareil. Rien n’est envoyé.", "de": "Alles wird nur auf diesem Gerät gespeichert. Nichts wird hochgeladen.", "it": "Tutto viene salvato solo su questo dispositivo. Non viene caricato nulla.", "nl": "Alles wordt alleen op dit apparaat opgeslagen. Er wordt niets geüpload.", "zh": "所有内容只保存在本设备上，不会上传。", "zht": "所有內容只儲存在此裝置上，不會上傳。", "bg": "Всичко се пази само на това устройство. Нищо не се качва.", "pl": "Wszystko jest zapisywane tylko na tym urządzeniu. Nic nie jest wysyłane.", "ro": "Totul se salvează doar pe acest dispozitiv. Nu se încarcă nicăieri."},
    "cuerpoAviso": {"es": "Información general para personas sanas. No sustituye el consejo de un profesional sanitario.", "en": "General information for healthy people. It does not replace advice from a health professional.", "fr": "Informations générales destinées aux personnes en bonne santé. Elles ne remplacent pas l’avis d’un professionnel de santé.", "de": "Allgemeine Informationen für gesunde Menschen. Sie ersetzen nicht den Rat medizinischer Fachleute.", "it": "Informazioni generali per persone in buona salute. Non sostituiscono il parere di un professionista sanitario.", "nl": "Algemene informatie voor gezonde mensen. Dit vervangt niet het advies van een zorgprofessional.", "zh": "面向健康人群的一般信息，不能替代医疗专业人员的建议。", "zht": "提供給健康人士的一般資訊，不能取代醫療專業人員的建議。", "bg": "Обща информация за здрави хора. Не замества съвета на медицински специалист.", "pl": "Ogólne informacje dla osób zdrowych. Nie zastępują porady pracownika ochrony zdrowia.", "ro": "Informații generale pentru persoane sănătoase. Nu înlocuiesc sfatul unui profesionist din domeniul sănătății."},
    "cuerpoBorrar": {"es": "Borrar los datos de «Su cuerpo»", "en": "Delete «Your body» data", "fr": "Effacer les données de «Votre corps»", "de": "Daten von «Ihr Körper» löschen", "it": "Elimina i dati di «Corpo»", "nl": "Gegevens van «Uw lichaam» wissen", "zh": "删除「我的身体」数据", "zht": "刪除「我的身體」資料", "bg": "Изтрий данните от «Вашето тяло»", "pl": "Usuń dane z sekcji «Ciało»", "ro": "Ștergeți datele din „Corp”"},
    "cuerpoBorrarSeguro": {"es": "¿Borrar su aspecto, todas las series y el movimiento anotados, el deporte elegido, el diario de comidas y sus sellos? No se puede deshacer.", "en": "Delete your look, all the sets and movement you logged, the sport you chose, your food diary and your stamps? This cannot be undone.", "fr": "Effacer votre apparence, toutes les séries et le mouvement notés, le sport choisi, le journal alimentaire et vos tampons ? Cette action est irréversible.", "de": "Ihr Aussehen, alle eingetragenen Sätze und Bewegungen, die gewählte Sportart, das Ernährungstagebuch und Ihre Stempel löschen? Das lässt sich nicht rückgängig machen.", "it": "Eliminare l’aspetto, tutte le serie e il movimento annotati, lo sport scelto, il diario alimentare e i suoi timbri? L’operazione non si può annullare.", "nl": "Uw uiterlijk, alle genoteerde sets en beweging, de gekozen sport, het voedingsdagboek en uw stempels wissen? Dit kan niet ongedaan worden gemaakt.", "zh": "要删除您的外观、所有已记录的组数和运动、所选的运动项目、饮食记录和您的印章吗？此操作无法撤销。", "zht": "要刪除您的外觀、所有已記錄的組數和運動、所選的運動項目、飲食記錄和您的印章嗎？此操作無法復原。", "bg": "Да се изтрият ли външният ви вид, всички записани серии и движение, избраният спорт, хранителният дневник и печатите ви? Това не може да се отмени.", "pl": "Usunąć wygląd, wszystkie zapisane serie i ruch, wybrany sport, dziennik posiłków i pieczątki? Tej operacji nie można cofnąć.", "ro": "Ștergeți aspectul, toate seriile și mișcarea notate, sportul ales, jurnalul alimentar și ștampilele? Acțiunea nu poate fi anulată."},
    "cuerpoBorrarSi": {"es": "Sí, borrar", "en": "Yes, delete", "fr": "Oui, effacer", "de": "Ja, löschen", "it": "Sì, elimina", "nl": "Ja, wissen", "zh": "确定删除", "zht": "確定刪除", "bg": "Да, изтрий", "pl": "Tak, usuń", "ro": "Da, ștergeți"},
    "cuerpoBorrado": {"es": "Datos borrados", "en": "Data deleted", "fr": "Données effacées", "de": "Daten gelöscht", "it": "Dati eliminati", "nl": "Gegevens gewist", "zh": "数据已删除", "zht": "資料已刪除", "bg": "Данните са изтрити", "pl": "Dane usunięte", "ro": "Datele au fost șterse"},
    "cuerpoNoGuardado": {"es": "No se ha podido guardar en este dispositivo.", "en": "Could not save on this device.", "fr": "Impossible d’enregistrer sur cet appareil.", "de": "Auf diesem Gerät konnte nicht gespeichert werden.", "it": "Impossibile salvare su questo dispositivo.", "nl": "Opslaan op dit apparaat is niet gelukt.", "zh": "无法保存到本设备。", "zht": "無法儲存到此裝置。", "bg": "Не можа да се запази на това устройство.", "pl": "Nie udało się zapisać na tym urządzeniu.", "ro": "Nu s-a putut salva pe acest dispozitiv."},
    "cuerpoEjercicios": {"es": "Ejercicios", "en": "Exercises", "fr": "Exercices", "de": "Übungen", "it": "Esercizi", "nl": "Oefeningen", "zh": "训练动作", "zht": "訓練動作", "bg": "Упражнения", "pl": "Ćwiczenia", "ro": "Exerciții"},
    "cuerpoNEjercicios": {"es": "{n} ejercicio|{n} ejercicios", "en": "{n} exercise|{n} exercises", "fr": "{n} exercice|{n} exercices", "de": "{n} Übung|{n} Übungen", "it": "{n} esercizio|{n} esercizi", "nl": "{n} oefening|{n} oefeningen", "zh": "{n} 个动作", "zht": "{n} 個動作", "bg": "{n} упражнение|{n} упражнения", "pl": "{n} ćwiczenie|{n} ćwiczenia|{n} ćwiczeń", "ro": "{n} exercițiu|{n} exerciții|{n} de exerciții"},
    "cuerpoEntorno": {"es": "Dónde", "en": "Where", "fr": "Où", "de": "Wo", "it": "Dove", "nl": "Waar", "zh": "场所", "zht": "場所", "bg": "Къде", "pl": "Gdzie", "ro": "Unde"},
    "cuerpoEntTodos": {"es": "Todos", "en": "All", "fr": "Tous", "de": "Alle", "it": "Tutti", "nl": "Alle", "zh": "全部", "zht": "全部", "bg": "Всички", "pl": "Wszystkie", "ro": "Toate"},
    "cuerpoEnt_gimnasio": {"es": "Gimnasio", "en": "Gym", "fr": "Salle de sport", "de": "Fitnessstudio", "it": "Palestra", "nl": "Sportschool", "zh": "健身房", "zht": "健身房", "bg": "Фитнес зала", "pl": "Siłownia", "ro": "Sală de sport"},
    "cuerpoEnt_fuera": {"es": "Fuera", "en": "Outdoors", "fr": "Dehors", "de": "Draußen", "it": "All’aperto", "nl": "Buiten", "zh": "户外", "zht": "戶外", "bg": "Навън", "pl": "Na zewnątrz", "ro": "În aer liber"},
    "cuerpoEnt_calistenia": {"es": "Calistenia", "en": "Calisthenics", "fr": "Callisthénie", "de": "Calisthenics", "it": "Calisthenics", "nl": "Calisthenics", "zh": "自重训练", "zht": "自重訓練", "bg": "Калистеника", "pl": "Kalistenika", "ro": "Calistenie"},
    "cuerpoBuscarTodo": {"es": "Buscar en todos los ejercicios", "en": "Search all exercises", "fr": "Rechercher dans tous les exercices", "de": "Alle Übungen durchsuchen", "it": "Cercare in tutti gli esercizi", "nl": "Zoeken in alle oefeningen", "zh": "搜索所有动作", "zht": "搜尋所有動作", "bg": "Търсене във всички упражнения", "pl": "Wyszukiwanie we wszystkich ćwiczeniach", "ro": "Căutați în toate exercițiile"},
    "cuerpoBuscarTodoPh": {"es": "Ejercicio, músculo o material…", "en": "Exercise, muscle or equipment…", "fr": "Exercice, muscle ou matériel…", "de": "Übung, Muskel oder Gerät…", "it": "Esercizio, muscolo o attrezzo…", "nl": "Oefening, spier of materiaal…", "zh": "动作、肌肉或器材…", "zht": "動作、肌肉或器材…", "bg": "Упражнение, мускул или уред…", "pl": "Ćwiczenie, mięsień lub sprzęt…", "ro": "Exercițiu, mușchi sau echipament…"},
    "cuerpoBuscarNada": {"es": "No hay ningún ejercicio con esas palabras. Pruebe con menos letras, con un músculo o con un material.", "en": "No exercise matches those words. Try fewer letters, a muscle or a piece of equipment.", "fr": "Aucun exercice ne correspond à ces mots. Essayez avec moins de lettres, un muscle ou un matériel.", "de": "Keine Übung passt zu diesen Wörtern. Versuchen Sie es mit weniger Buchstaben, einem Muskel oder einem Gerät.", "it": "Nessun esercizio con queste parole. Provi con meno lettere, con un muscolo o con un attrezzo.", "nl": "Geen oefening met deze woorden. Probeer minder letters, een spier of een materiaal.", "zh": "没有包含这些词的动作。请少输几个字，或输入肌肉、器材名称。", "zht": "沒有包含這些詞的動作。請少輸入幾個字，或輸入肌肉、器材名稱。", "bg": "Няма упражнение с тези думи. Опитайте с по-малко букви, с мускул или с уред.", "pl": "Żadne ćwiczenie nie pasuje do tych słów. Proszę wpisać mniej liter, nazwę mięśnia lub sprzętu.", "ro": "Niciun exercițiu nu conține aceste cuvinte. Încercați cu mai puține litere, cu un mușchi sau cu un echipament."},
    "cuerpoBuscarMas": {"es": "Y {n} más. Siga escribiendo para encontrar el suyo.", "en": "And {n} more. Keep typing to find yours.", "fr": "Et {n} de plus. Continuez à écrire pour trouver le vôtre.", "de": "Und {n} weitere. Schreiben Sie weiter, um Ihre zu finden.", "it": "E altri {n}. Continui a scrivere per trovare il Suo.", "nl": "En nog {n}. Typ verder om de uwe te vinden.", "zh": "还有 {n} 个。继续输入以缩小范围。", "zht": "還有 {n} 個。繼續輸入以縮小範圍。", "bg": "И още {n}. Продължете да пишете, за да откриете своето.", "pl": "I jeszcze {n}. Proszę pisać dalej, aby zawęzić wyniki.", "ro": "Și încă {n}. Continuați să scrieți ca să îl găsiți."},
    "cuerpoIrGrupos": {"es": "Buscar un ejercicio o elegir un grupo", "en": "Search for an exercise or pick a group", "fr": "Chercher un exercice ou choisir un groupe", "de": "Übung suchen oder Gruppe wählen", "it": "Cercare un esercizio o scegliere un gruppo", "nl": "Een oefening zoeken of een groep kiezen", "zh": "搜索动作或选择肌群", "zht": "搜尋動作或選擇肌群", "bg": "Търсене на упражнение или избор на група", "pl": "Wyszukiwanie ćwiczenia lub wybór grupy", "ro": "Căutați un exercițiu sau alegeți o grupă"},
    "cuerpoBuscarEj": {"es": "Buscar en los ejercicios de este grupo", "en": "Search this group’s exercises", "fr": "Rechercher dans les exercices de ce groupe", "de": "Übungen dieser Gruppe durchsuchen", "it": "Cerca tra gli esercizi di questo gruppo", "nl": "Zoeken in de oefeningen van deze groep", "zh": "搜索本组动作", "zht": "搜尋本組動作", "bg": "Търсете в упражненията от тази група", "pl": "Szukaj w ćwiczeniach tej grupy", "ro": "Căutați în exercițiile acestei grupe"},
    "cuerpoBuscarEjPh": {"es": "Buscar un ejercicio…", "en": "Search exercises…", "fr": "Rechercher un exercice…", "de": "Übung suchen…", "it": "Cerca un esercizio…", "nl": "Zoek een oefening…", "zh": "搜索动作…", "zht": "搜尋動作…", "bg": "Търсете упражнение…", "pl": "Szukaj ćwiczenia…", "ro": "Căutați un exercițiu…"},
    "cuerpoNivelFiltro": {"es": "Nivel", "en": "Level", "fr": "Niveau", "de": "Niveau", "it": "Livello", "nl": "Niveau", "zh": "难度", "zht": "難度", "bg": "Ниво", "pl": "Poziom", "ro": "Nivel"},
    "cuerpoNivelTodos": {"es": "Todos los niveles", "en": "All levels", "fr": "Tous niveaux", "de": "Alle Niveaus", "it": "Tutti i livelli", "nl": "Alle niveaus", "zh": "全部难度", "zht": "全部難度", "bg": "Всички нива", "pl": "Wszystkie poziomy", "ro": "Toate nivelurile"},
    "cuerpoNivel_1": {"es": "Inicial", "en": "Beginner", "fr": "Débutant", "de": "Einsteiger", "it": "Principiante", "nl": "Beginner", "zh": "入门", "zht": "入門", "bg": "Начинаещи", "pl": "Początkujący", "ro": "Începător"},
    "cuerpoNivel_2": {"es": "Intermedio", "en": "Intermediate", "fr": "Intermédiaire", "de": "Mittel", "it": "Intermedio", "nl": "Gemiddeld", "zh": "中级", "zht": "中級", "bg": "Средно ниво", "pl": "Średniozaawansowany", "ro": "Intermediar"},
    "cuerpoNivel_3": {"es": "Avanzado", "en": "Advanced", "fr": "Avancé", "de": "Fortgeschritten", "it": "Avanzato", "nl": "Gevorderd", "zh": "进阶", "zht": "進階", "bg": "Напреднали", "pl": "Zaawansowany", "ro": "Avansat"},
    "cuerpoTipo_fuerza": {"es": "Fuerza", "en": "Strength", "fr": "Renforcement", "de": "Kraft", "it": "Forza", "nl": "Kracht", "zh": "力量", "zht": "肌力", "bg": "Сила", "pl": "Siła", "ro": "Forță"},
    "cuerpoTipo_isometrico": {"es": "Isométrico", "en": "Isometric", "fr": "Isométrique", "de": "Isometrisch", "it": "Isometrico", "nl": "Isometrisch", "zh": "等长", "zht": "等長", "bg": "Изометрично", "pl": "Izometryczne", "ro": "Izometric"},
    "cuerpoTipo_pliometria": {"es": "Pliometría", "en": "Plyometric", "fr": "Pliométrie", "de": "Plyometrie", "it": "Pliometria", "nl": "Plyometrie", "zh": "增强式", "zht": "增強式", "bg": "Плиометрия", "pl": "Plyometria", "ro": "Pliometrie"},
    "cuerpoTipo_estiramiento": {"es": "Estiramiento", "en": "Stretch", "fr": "Étirement", "de": "Dehnung", "it": "Allungamento", "nl": "Rekoefening", "zh": "拉伸", "zht": "伸展", "bg": "Разтягане", "pl": "Rozciąganie", "ro": "Întindere"},
    "cuerpoMat_ninguno": {"es": "Sin material", "en": "No equipment", "fr": "Sans matériel", "de": "Ohne Geräte", "it": "Senza attrezzi", "nl": "Zonder materiaal", "zh": "无需器械", "zht": "無需器材", "bg": "Без уреди", "pl": "Bez sprzętu", "ro": "Fără echipament"},
    "cuerpoMat_barra": {"es": "Barra", "en": "Barbell", "fr": "Barre", "de": "Langhantel", "it": "Bilanciere", "nl": "Halterstang", "zh": "杠铃", "zht": "槓鈴", "bg": "Щанга", "pl": "Sztanga", "ro": "Bară"},
    "cuerpoMat_barra_z": {"es": "Barra Z", "en": "EZ bar", "fr": "Barre EZ", "de": "SZ-Stange", "it": "Bilanciere EZ", "nl": "EZ-stang", "zh": "曲杆", "zht": "曲槓", "bg": "EZ лост", "pl": "Gryf łamany", "ro": "Bară EZ"},
    "cuerpoMat_mancuernas": {"es": "Mancuernas", "en": "Dumbbells", "fr": "Haltères", "de": "Kurzhanteln", "it": "Manubri", "nl": "Dumbbells", "zh": "哑铃", "zht": "啞鈴", "bg": "Дъмбели", "pl": "Hantle", "ro": "Gantere"},
    "cuerpoMat_kettlebell": {"es": "Kettlebell", "en": "Kettlebell", "fr": "Kettlebell", "de": "Kettlebell", "it": "Kettlebell", "nl": "Kettlebell", "zh": "壶铃", "zht": "壺鈴", "bg": "Пудовка", "pl": "Kettlebell", "ro": "Kettlebell"},
    "cuerpoMat_disco": {"es": "Disco", "en": "Weight plate", "fr": "Disque", "de": "Hantelscheibe", "it": "Disco", "nl": "Halterschijf", "zh": "杠铃片", "zht": "槓片", "bg": "Диск", "pl": "Talerz", "ro": "Disc"},
    "cuerpoMat_maquina": {"es": "Máquina", "en": "Machine", "fr": "Machine", "de": "Gerät", "it": "Macchina", "nl": "Machine", "zh": "器械", "zht": "機械", "bg": "Машина", "pl": "Maszyna", "ro": "Aparat"},
    "cuerpoMat_polea": {"es": "Polea", "en": "Cable", "fr": "Poulie", "de": "Kabelzug", "it": "Cavo", "nl": "Kabel", "zh": "拉力器", "zht": "拉力器", "bg": "Скрипец", "pl": "Wyciąg", "ro": "Scripete"},
    "cuerpoMat_multipower": {"es": "Multipower", "en": "Smith machine", "fr": "Smith machine", "de": "Multipresse", "it": "Multipower", "nl": "Smith machine", "zh": "史密斯机", "zht": "史密斯機", "bg": "Смит машина", "pl": "Suwnica Smitha", "ro": "Aparat Smith"},
    "cuerpoMat_banco": {"es": "Banco", "en": "Bench", "fr": "Banc", "de": "Bank", "it": "Panca", "nl": "Bank", "zh": "训练凳", "zht": "訓練椅", "bg": "Пейка", "pl": "Ławka", "ro": "Bancă"},
    "cuerpoMat_barra_dominadas": {"es": "Barra de dominadas", "en": "Pull-up bar", "fr": "Barre de traction", "de": "Klimmzugstange", "it": "Sbarra per trazioni", "nl": "Optrekstang", "zh": "单杠", "zht": "單槓", "bg": "Лост за набиране", "pl": "Drążek", "ro": "Bară de tracțiuni"},
    "cuerpoMat_paralelas": {"es": "Paralelas", "en": "Parallel bars", "fr": "Barres parallèles", "de": "Barren", "it": "Parallele", "nl": "Dipbars", "zh": "双杠", "zht": "雙槓", "bg": "Успоредка", "pl": "Poręcze", "ro": "Paralele"},
    "cuerpoMat_anillas": {"es": "Anillas", "en": "Rings", "fr": "Anneaux", "de": "Ringe", "it": "Anelli", "nl": "Ringen", "zh": "吊环", "zht": "吊環", "bg": "Халки", "pl": "Kółka gimnastyczne", "ro": "Inele"},
    "cuerpoMat_cinta_suspension": {"es": "Cintas de suspensión", "en": "Suspension trainer", "fr": "Sangles de suspension", "de": "Schlingentrainer", "it": "Cinghie da sospensione", "nl": "Suspensiebanden", "zh": "悬挂训练带", "zht": "懸吊訓練帶", "bg": "Окачващи ленти", "pl": "Taśmy podwieszane", "ro": "Chingi de suspensie"},
    "cuerpoMat_banda": {"es": "Banda elástica", "en": "Resistance band", "fr": "Bande élastique", "de": "Widerstandsband", "it": "Elastico", "nl": "Weerstandsband", "zh": "弹力带", "zht": "彈力帶", "bg": "Ластик", "pl": "Guma oporowa", "ro": "Bandă elastică"},
    "cuerpoMat_balon_medicinal": {"es": "Balón medicinal", "en": "Medicine ball", "fr": "Médecine-ball", "de": "Medizinball", "it": "Palla medica", "nl": "Medicijnbal", "zh": "药球", "zht": "藥球", "bg": "Медицинска топка", "pl": "Piłka lekarska", "ro": "Minge medicinală"},
    "cuerpoMat_fitball": {"es": "Fitball", "en": "Exercise ball", "fr": "Ballon de gym", "de": "Gymnastikball", "it": "Fitball", "nl": "Fitnessbal", "zh": "健身球", "zht": "健身球", "bg": "Фитнес топка", "pl": "Piłka gimnastyczna", "ro": "Minge de fitness"},
    "cuerpoMat_rueda_abdominal": {"es": "Rueda abdominal", "en": "Ab wheel", "fr": "Roue abdominale", "de": "Bauchroller", "it": "Ruota addominale", "nl": "Buikspierwiel", "zh": "健腹轮", "zht": "健腹輪", "bg": "Колело за корем", "pl": "Kółko treningowe", "ro": "Roată abdominală"},
    "cuerpoMat_esterilla": {"es": "Esterilla", "en": "Mat", "fr": "Tapis", "de": "Matte", "it": "Tappetino", "nl": "Mat", "zh": "瑜伽垫", "zht": "瑜伽墊", "bg": "Постелка", "pl": "Mata", "ro": "Saltea"},
    "cuerpoMat_escalon": {"es": "Escalón", "en": "Step or stairs", "fr": "Marche", "de": "Stufe", "it": "Gradino", "nl": "Trede", "zh": "台阶", "zht": "台階", "bg": "Стъпало", "pl": "Stopień", "ro": "Treaptă"},
    "cuerpoMat_pared": {"es": "Pared", "en": "Wall", "fr": "Mur", "de": "Wand", "it": "Muro", "nl": "Muur", "zh": "墙", "zht": "牆", "bg": "Стена", "pl": "Ściana", "ro": "Perete"},
    "cuerpoMat_botella": {"es": "Botellas o garrafas", "en": "Bottles or water containers", "fr": "Bouteilles ou bidons", "de": "Flaschen oder Kanister", "it": "Bottiglie o taniche", "nl": "Flessen of jerrycans", "zh": "水瓶或大水桶", "zht": "水瓶或大水桶", "bg": "Бутилки или туби", "pl": "Butelki lub baniaki", "ro": "Sticle sau bidoane"},
    "cuerpoMat_silla": {"es": "Silla", "en": "Chair", "fr": "Chaise", "de": "Stuhl", "it": "Sedia", "nl": "Stoel", "zh": "椅子", "zht": "椅子", "bg": "Стол", "pl": "Krzesło", "ro": "Scaun"},
    "cuerpoMat_toalla": {"es": "Toalla", "en": "Towel", "fr": "Serviette", "de": "Handtuch", "it": "Asciugamano", "nl": "Handdoek", "zh": "毛巾", "zht": "毛巾", "bg": "Кърпа", "pl": "Ręcznik", "ro": "Prosop"},
    "cuerpoMat_mochila": {"es": "Mochila o bolsas con peso", "en": "Weighted backpack or bags", "fr": "Sac à dos ou sacs lestés", "de": "Rucksack oder Taschen mit Gewicht", "it": "Zaino o borse con peso", "nl": "Rugzak of tassen met gewicht", "zh": "负重背包或袋子", "zht": "負重背包或袋子", "bg": "Раница или торби с тежест", "pl": "Plecak lub torby z obciążeniem", "ro": "Rucsac sau sacoșe cu greutăți"},
    "cuerpoMat_mesa": {"es": "Mesa o encimera", "en": "Table or worktop", "fr": "Table ou plan de travail", "de": "Tisch oder Arbeitsplatte", "it": "Tavolo o piano di lavoro", "nl": "Tafel of aanrecht", "zh": "桌子或台面", "zht": "桌子或檯面", "bg": "Маса или плот", "pl": "Stół lub blat", "ro": "Masă sau blat de bucătărie"},
    "cuerpoMat_cubo": {"es": "Cubo con arroz o arena", "en": "Bucket of rice or sand", "fr": "Seau de riz ou de sable", "de": "Eimer mit Reis oder Sand", "it": "Secchio di riso o sabbia", "nl": "Emmer met rijst of zand", "zh": "装米或沙的桶", "zht": "裝米或沙的桶", "bg": "Кофа с ориз или пясък", "pl": "Wiadro z ryżem lub piaskiem", "ro": "Găleată cu orez sau nisip"},
    "cuerpoMat_biosaludable": {"es": "Aparato biosaludable", "en": "Outdoor gym machine", "fr": "Appareil de fitness extérieur", "de": "Outdoor-Fitnessgerät", "it": "Attrezzo fitness all’aperto", "nl": "Buitenfitnesstoestel", "zh": "户外健身器材", "zht": "戶外健身器材", "bg": "Уред за фитнес на открито", "pl": "Urządzenie siłowni plenerowej", "ro": "Aparat de fitness în aer liber"},
    "cuerpoVolverGrupo": {"es": "Volver a {grupo}", "en": "Back to {grupo}", "fr": "Retour à {grupo}", "de": "Zurück zu {grupo}", "it": "Torna a {grupo}", "nl": "Terug naar {grupo}", "zh": "返回{grupo}", "zht": "返回{grupo}", "bg": "Назад към {grupo}", "pl": "Wróć do: {grupo}", "ro": "Înapoi la {grupo}"},
    "cuerpoComoSeHace": {"es": "Cómo se hace", "en": "How to do it", "fr": "Comment le faire", "de": "So geht’s", "it": "Come si esegue", "nl": "Zo doet u het", "zh": "动作要领", "zht": "動作要領", "bg": "Как се прави", "pl": "Jak wykonać", "ro": "Cum se execută"},
    "cuerpoMusculosEj": {"es": "Músculos", "en": "Muscles", "fr": "Muscles", "de": "Muskeln", "it": "Muscoli", "nl": "Spieren", "zh": "肌肉", "zht": "肌肉", "bg": "Мускули", "pl": "Mięśnie", "ro": "Mușchi"},
    "cuerpoPrincipal": {"es": "Principal", "en": "Main", "fr": "Principal", "de": "Hauptmuskeln", "it": "Principali", "nl": "Hoofdspieren", "zh": "主要肌群", "zht": "主要肌群", "bg": "Основни", "pl": "Główne", "ro": "Principal"},
    "cuerpoSecundario": {"es": "Secundario", "en": "Secondary", "fr": "Secondaire", "de": "Hilfsmuskeln", "it": "Secondari", "nl": "Hulpspieren", "zh": "辅助肌群", "zht": "輔助肌群", "bg": "Помощни", "pl": "Pomocnicze", "ro": "Secundar"},
    "cuerpoAnotarEj": {"es": "Anotar series de este ejercicio", "en": "Log sets of this exercise", "fr": "Noter des séries de cet exercice", "de": "Sätze dieser Übung eintragen", "it": "Annotare le serie di questo esercizio", "nl": "Sets van deze oefening noteren", "zh": "记录这个动作的组数", "zht": "記錄這個動作的組數", "bg": "Записване на серии от това упражнение", "pl": "Zapisywanie serii tego ćwiczenia", "ro": "Notați serii la acest exercițiu"},
    "cuerpoAnotadoEj": {"es": "{ejercicio}: {n} serie anotada|{ejercicio}: {n} series anotadas", "en": "{ejercicio}: {n} set logged|{ejercicio}: {n} sets logged", "fr": "{ejercicio} : {n} série notée|{ejercicio} : {n} séries notées", "de": "{ejercicio}: {n} Satz eingetragen|{ejercicio}: {n} Sätze eingetragen", "it": "{ejercicio}: {n} serie annotata|{ejercicio}: {n} serie annotate", "nl": "{ejercicio}: {n} set genoteerd|{ejercicio}: {n} sets genoteerd", "zh": "{ejercicio}：已记录 {n} 组", "zht": "{ejercicio}：已記錄 {n} 組", "bg": "{ejercicio}: записана {n} серия|{ejercicio}: записани {n} серии", "pl": "{ejercicio}: zapisano {n} serię|{ejercicio}: zapisano {n} serie|{ejercicio}: zapisano {n} serii", "ro": "{ejercicio}: {n} serie notată|{ejercicio}: {n} serii notate|{ejercicio}: {n} de serii notate"},
    "cuerpoEjReps": {"es": "Repeticiones", "en": "Reps", "fr": "Répétitions", "de": "Wiederholungen", "it": "Ripetizioni", "nl": "Herhalingen", "zh": "次数", "zht": "次數", "bg": "Повторения", "pl": "Powtórzenia", "ro": "Repetări"},
    "cuerpoEjKg": {"es": "Peso (kg)", "en": "Weight (kg)", "fr": "Poids (kg)", "de": "Gewicht (kg)", "it": "Peso (kg)", "nl": "Gewicht (kg)", "zh": "重量（公斤）", "zht": "重量（公斤）", "bg": "Тежест (кг)", "pl": "Ciężar (kg)", "ro": "Greutate (kg)"},
    "cuerpoEjCargaAyuda": {"es": "Las repeticiones y el peso son opcionales: con ellos verá cómo progresa, en «{seccion}».", "en": "Reps and weight are optional: with them you will see how you progress, in «{seccion}».", "fr": "Les répétitions et le poids sont facultatifs : avec eux, vous verrez votre progression, dans «{seccion}».", "de": "Wiederholungen und Gewicht sind freiwillig: Damit sehen Sie Ihre Fortschritte, unter «{seccion}».", "it": "Ripetizioni e peso sono facoltativi: con questi vedrà come progredisce, in «{seccion}».", "nl": "Herhalingen en gewicht zijn optioneel: daarmee ziet u uw vooruitgang, bij «{seccion}».", "zh": "次数和重量可填可不填：填了就能在「{seccion}」里看到进步。", "zht": "次數和重量可填可不填：填了就能在「{seccion}」裡看到進步。", "bg": "Повторенията и тежестта не са задължителни: с тях ще виждате напредъка си в «{seccion}».", "pl": "Powtórzenia i ciężar są opcjonalne: dzięki nim widać postępy w sekcji «{seccion}».", "ro": "Repetările și greutatea sunt opționale: cu ele veți vedea cum progresați, în „{seccion}”."},
    "cuerpoEjCargaMal": {"es": "Revise las repeticiones (un número entero de 1 a 200) y el peso en kilos (por ejemplo, 12,5).", "en": "Check the reps (a whole number from 1 to 200) and the weight in kilos (for example, 12.5).", "fr": "Vérifiez les répétitions (un nombre entier de 1 à 200) et le poids en kilos (par exemple 12,5).", "de": "Prüfen Sie die Wiederholungen (eine ganze Zahl von 1 bis 200) und das Gewicht in Kilo (zum Beispiel 12,5).", "it": "Controlli le ripetizioni (un numero intero da 1 a 200) e il peso in chili (per esempio 12,5).", "nl": "Controleer de herhalingen (een heel getal van 1 tot 200) en het gewicht in kilo (bijvoorbeeld 12,5).", "zh": "请检查次数（1 到 200 的整数）和重量（公斤，例如 12.5）。", "zht": "請檢查次數（1 到 200 的整數）和重量（公斤，例如 12.5）。", "bg": "Проверете повторенията (цяло число от 1 до 200) и тежестта в килограми (например 12,5).", "pl": "Należy sprawdzić powtórzenia (liczba całkowita od 1 do 200) i ciężar w kilogramach (np. 12,5).", "ro": "Verificați repetările (un număr întreg de la 1 la 200) și greutatea în kilograme (de exemplu, 12,5)."},
    "cuerpoEjUltima": {"es": "La última vez, {cuando}: {que}", "en": "Last time, {cuando}: {que}", "fr": "La dernière fois, {cuando} : {que}", "de": "Letztes Mal, {cuando}: {que}", "it": "L’ultima volta, {cuando}: {que}", "nl": "Vorige keer, {cuando}: {que}", "zh": "上次（{cuando}）：{que}", "zht": "上次（{cuando}）：{que}", "bg": "Последния път, {cuando}: {que}", "pl": "Ostatnio, {cuando}: {que}", "ro": "Ultima dată, {cuando}: {que}"},
    "cuerpoCargaSR": {"es": "{series} × {reps}", "en": "{series} × {reps}", "fr": "{series} × {reps}", "de": "{series} × {reps}", "it": "{series} × {reps}", "nl": "{series} × {reps}", "zh": "{series} 组 × {reps} 次", "zht": "{series} 組 × {reps} 次", "bg": "{series} × {reps}", "pl": "{series} × {reps}", "ro": "{series} × {reps}"},
    "cuerpoCargaSRK": {"es": "{series} × {reps} con {kg} kg", "en": "{series} × {reps} at {kg} kg", "fr": "{series} × {reps} à {kg} kg", "de": "{series} × {reps} mit {kg} kg", "it": "{series} × {reps} con {kg} kg", "nl": "{series} × {reps} met {kg} kg", "zh": "{series} 组 × {reps} 次，{kg}公斤", "zht": "{series} 組 × {reps} 次，{kg}公斤", "bg": "{series} × {reps} с {kg} кг", "pl": "{series} × {reps}, {kg} kg", "ro": "{series} × {reps} cu {kg} kg"},
    "cuerpoCargaSK": {"es": "{series} con {kg} kg", "en": "{series} at {kg} kg", "fr": "{series} à {kg} kg", "de": "{series} mit {kg} kg", "it": "{series} con {kg} kg", "nl": "{series} met {kg} kg", "zh": "{series}，{kg}公斤", "zht": "{series}，{kg}公斤", "bg": "{series} с {kg} кг", "pl": "{series}, {kg} kg", "ro": "{series} cu {kg} kg"},
    "cuerpoPlanBtn": {"es": "¿Qué entreno hoy?", "en": "What should I train today?", "fr": "Qu’est-ce que j’entraîne aujourd’hui ?", "de": "Was trainiere ich heute?", "it": "Cosa alleno oggi?", "nl": "Wat train ik vandaag?", "zh": "今天练什么？", "zht": "今天練什麼？", "bg": "Какво да тренирам днес?", "pl": "Co dziś trenować?", "ro": "Ce antrenez azi?"},
    "cuerpoPlanDonde": {"es": "¿Dónde entrena hoy?", "en": "Where are you training today?", "fr": "Où vous entraînez-vous aujourd’hui ?", "de": "Wo trainieren Sie heute?", "it": "Dove si allena oggi?", "nl": "Waar traint u vandaag?", "zh": "您今天在哪里训练？", "zht": "您今天在哪裡訓練？", "bg": "Къде тренирате днес?", "pl": "Gdzie dziś trening?", "ro": "Unde vă antrenați azi?"},
    "cuerpoSitio_casa": {"es": "En casa", "en": "At home", "fr": "À la maison", "de": "Zu Hause", "it": "A casa", "nl": "Thuis", "zh": "在家", "zht": "在家", "bg": "Вкъщи", "pl": "W domu", "ro": "Acasă"},
    "cuerpoPlanMat": {"es": "¿Qué tiene en casa?", "en": "What do you have at home?", "fr": "Qu’avez-vous à la maison ?", "de": "Was haben Sie zu Hause?", "it": "Che cosa ha a casa?", "nl": "Wat hebt u thuis?", "zh": "您家里有哪些器材？", "zht": "您家裡有哪些器材？", "bg": "Какво имате вкъщи?", "pl": "Jaki sprzęt jest w domu?", "ro": "Ce aveți acasă?"},
    "cuerpoPlanMatAyuda": {"es": "De entrada van marcadas botellas, silla, toalla y mesa: quite lo que no tenga y marque lo demás que tenga. Sin nada marcado, salen los ejercicios sin material.", "en": "Bottles, chair, towel and table are ticked from the start: untick what you don't have and tick anything else you have. With nothing ticked, you get the exercises without equipment.", "fr": "Bouteilles, chaise, serviette et table sont cochées d’office : décochez ce que vous n’avez pas et cochez ce que vous avez d’autre. Sans rien cocher, vous verrez les exercices sans matériel.", "de": "Flaschen, Stuhl, Handtuch und Tisch sind von Anfang an markiert: Heben Sie die Markierung bei dem auf, was Sie nicht haben, und markieren Sie, was Sie sonst noch haben. Ohne Auswahl erscheinen die Übungen ohne Geräte.", "it": "Bottiglie, sedia, asciugamano e tavolo sono segnati in partenza: tolga il segno a quello che non ha e segni quello che ha in più. Se non segna nulla, compaiono gli esercizi senza attrezzi.", "nl": "Flessen, stoel, handdoek en tafel zijn vooraf aangevinkt: vink uit wat u niet hebt en vink aan wat u verder nog hebt. Zonder vinkje ziet u de oefeningen zonder materiaal.", "zh": "水瓶、椅子、毛巾和桌子已预先选好：请取消您没有的，再选上您另外有的器材。什么都不选时，显示无需器材的动作。", "zht": "水瓶、椅子、毛巾和桌子已預先選好：請取消您沒有的，再選上您另外有的器材。什麼都不選時，顯示無需器材的動作。", "bg": "Бутилки, стол, кърпа и маса са отбелязани предварително: махнете отметката от това, което нямате, и отбележете другото, което имате. Ако не отбележите нищо, се показват упражненията без уреди.", "pl": "Butelki, krzesło, ręcznik i stół są zaznaczone od początku: można odznaczyć to, czego nie ma, i zaznaczyć inny dostępny sprzęt. Bez zaznaczenia widać ćwiczenia bez sprzętu.", "ro": "La început sunt bifate sticlele, scaunul, prosopul și masa: debifați ce nu aveți și bifați restul echipamentului pe care îl aveți. Fără nimic bifat, apar exercițiile fără echipament."},
    "cuerpoPlanPara": {"es": "Para hoy: {lista}.", "en": "For today: {lista}.", "fr": "Pour aujourd’hui : {lista}.", "de": "Für heute: {lista}.", "it": "Per oggi: {lista}.", "nl": "Voor vandaag: {lista}.", "zh": "今天：{lista}。", "zht": "今天：{lista}。", "bg": "За днес: {lista}.", "pl": "Na dziś: {lista}.", "ro": "Pentru azi: {lista}."},
    "cuerpoPlanResDescanso": {"es": "Hoy, descanso o actividad suave.", "en": "Today: rest or light activity.", "fr": "Aujourd’hui : repos ou activité douce.", "de": "Heute: Ruhe oder leichte Bewegung.", "it": "Oggi: riposo o attività leggera.", "nl": "Vandaag: rust of lichte activiteit.", "zh": "今天：休息或轻松活动。", "zht": "今天：休息或輕鬆活動。", "bg": "Днес: почивка или леко движение.", "pl": "Dziś: odpoczynek albo lekka aktywność.", "ro": "Azi, odihnă sau activitate ușoară."},
    "cuerpoPlanLeTocan": {"es": "Hoy le tocan", "en": "Today’s groups", "fr": "Au programme aujourd’hui", "de": "Heute an der Reihe", "it": "Da allenare oggi", "nl": "Vandaag aan de beurt", "zh": "今天该练", "zht": "今天該練", "bg": "Днес са наред", "pl": "Na dziś", "ro": "Azi sunt la rând"},
    "cuerpoPlanDescansoTit": {"es": "Hoy, descanso", "en": "Today: rest", "fr": "Aujourd’hui : repos", "de": "Heute: Ruhe", "it": "Oggi: riposo", "nl": "Vandaag: rust", "zh": "今天：休息", "zht": "今天：休息", "bg": "Днес: почивка", "pl": "Dziś: odpoczynek", "ro": "Azi, odihnă"},
    "cuerpoPlanTxtFaltan": {"es": "Los grupos sin series en los últimos 7 días.", "en": "The groups with no sets in the last 7 days.", "fr": "Les groupes sans séries ces 7 derniers jours.", "de": "Die Gruppen ohne Sätze in den letzten 7 Tagen.", "it": "I gruppi senza serie negli ultimi 7 giorni.", "nl": "De groepen zonder sets in de afgelopen 7 dagen.", "zh": "过去 7 天没有记录组数的肌群。", "zht": "過去 7 天沒有記錄組數的肌群。", "bg": "Групите без серии през последните 7 дни.", "pl": "Grupy bez serii w ostatnich 7 dniach.", "ro": "Grupele fără serii în ultimele 7 zile."},
    "cuerpoPlanTxtDeporte": {"es": "Delante, los prioritarios para su deporte.", "en": "First, the priority groups for your sport.", "fr": "En premier, les groupes prioritaires pour votre sport.", "de": "Zuerst die vorrangigen Gruppen für Ihren Sport.", "it": "Prima, i gruppi prioritari per il suo sport.", "nl": "Eerst de prioritaire groepen voor uw sport.", "zh": "排在前面的是您运动的优先肌群。", "zht": "排在前面的是您運動的優先肌群。", "bg": "Първо са приоритетните групи за вашия спорт.", "pl": "Najpierw grupy priorytetowe dla wybranego sportu.", "ro": "Primele sunt cele prioritare pentru sportul dumneavoastră."},
    "cuerpoPlanTxtSegunda": {"es": "Ya ha trabajado los 12 grupos en los últimos 7 días; estos, un solo día.", "en": "You have worked all 12 groups in the last 7 days; these, on only one day.", "fr": "Vous avez travaillé les 12 groupes ces 7 derniers jours ; ceux-ci, un seul jour.", "de": "Sie haben in den letzten 7 Tagen alle 12 Gruppen trainiert; diese nur an einem Tag.", "it": "Ha già allenato tutti i 12 gruppi negli ultimi 7 giorni; questi, in un solo giorno.", "nl": "U hebt de afgelopen 7 dagen alle 12 groepen getraind; deze maar op één dag.", "zh": "过去 7 天您已练过全部 12 个肌群；以下肌群只练了一天。", "zht": "過去 7 天您已練過全部 12 個肌群；以下肌群只練了一天。", "bg": "Вече сте тренирали всичките 12 групи през последните 7 дни; тези – само в един ден.", "pl": "W ostatnich 7 dniach ćwiczono już wszystkie 12 grup; te – tylko jednego dnia.", "ro": "Ați lucrat deja toate cele 12 grupe în ultimele 7 zile; acestea, într-o singură zi."},
    "cuerpoPlanOms": {"es": "La OMS recomienda a los adultos ejercicios de fuerza al menos 2 días por semana, con todos los grupos musculares principales, y de 5 a 17 años, al menos 3 días.", "en": "The WHO recommends that adults do strength exercises on at least 2 days a week, working all the major muscle groups, and that those aged 5 to 17 do them on at least 3 days.", "fr": "L’OMS recommande aux adultes des exercices de renforcement musculaire au moins 2 jours par semaine, en sollicitant tous les grands groupes musculaires, et de 5 à 17 ans, au moins 3 jours.", "de": "Die WHO empfiehlt Erwachsenen Kräftigungsübungen an mindestens 2 Tagen pro Woche, mit allen großen Muskelgruppen, und 5- bis 17-Jährigen an mindestens 3 Tagen.", "it": "L’OMS raccomanda agli adulti esercizi di forza almeno 2 giorni a settimana, con tutti i principali gruppi muscolari, e dai 5 ai 17 anni almeno 3 giorni.", "nl": "De WHO raadt volwassenen aan om op minstens 2 dagen per week krachtoefeningen te doen voor alle grote spiergroepen, en kinderen en jongeren van 5 tot 17 jaar op minstens 3 dagen.", "zh": "世卫组织建议成年人每周至少 2 天进行力量训练，锻炼所有主要肌群；5–17 岁每周至少 3 天。", "zht": "世界衛生組織建議成年人每週至少 2 天進行肌力訓練，鍛鍊所有主要肌群；5–17 歲每週至少 3 天。", "bg": "СЗО препоръчва на възрастните силови упражнения поне 2 дни седмично, с всички основни мускулни групи, а от 5 до 17 години — поне 3 дни.", "pl": "WHO zaleca dorosłym ćwiczenia siłowe co najmniej 2 dni w tygodniu, angażujące wszystkie główne grupy mięśni, a w wieku od 5 do 17 lat co najmniej 3 dni.", "ro": "OMS recomandă adulților exerciții de forță cel puțin 2 zile pe săptămână, pentru toate grupele musculare principale, iar între 5 și 17 ani, cel puțin 3 zile."},
    "cuerpoPlanTxtDescanso": {"es": "Lo que le queda lo trabajó ayer u hoy.", "en": "What you have left, you worked yesterday or today.", "fr": "Ce qui vous reste, vous l’avez travaillé hier ou aujourd’hui.", "de": "Was noch übrig ist, haben Sie gestern oder heute trainiert.", "it": "Quello che le resta l’ha allenato ieri o oggi.", "nl": "Wat u nog over hebt, hebt u gisteren of vandaag getraind.", "zh": "剩下的肌群您昨天或今天刚练过。", "zht": "剩下的肌群您昨天或今天剛練過。", "bg": "Това, което ви остава, сте го тренирали вчера или днес.", "pl": "To, co zostało, ćwiczono wczoraj albo dziś.", "ro": "Grupele care vă mai rămân le-ați lucrat ieri sau azi."},
    "cuerpoPlanTxtTodos": {"es": "Ha trabajado los 12 grupos al menos 2 días en los últimos 7.", "en": "You have worked all 12 groups on at least 2 days in the last 7.", "fr": "Vous avez travaillé les 12 groupes au moins 2 jours sur les 7 derniers.", "de": "Sie haben alle 12 Gruppen an mindestens 2 der letzten 7 Tage trainiert.", "it": "Ha allenato tutti i 12 gruppi in almeno 2 degli ultimi 7 giorni.", "nl": "U hebt alle 12 groepen op minstens 2 van de afgelopen 7 dagen getraind.", "zh": "过去 7 天里，全部 12 个肌群您都至少练了 2 天。", "zht": "過去 7 天裡，全部 12 個肌群您都至少練了 2 天。", "bg": "Тренирали сте всичките 12 групи поне в 2 от последните 7 дни.", "pl": "Wszystkie 12 grup ćwiczono w co najmniej 2 z ostatnich 7 dni.", "ro": "Ați lucrat toate cele 12 grupe cel puțin 2 zile în ultimele 7."},
    "cuerpoPlanSuave": {"es": "Descansar no es estar quieto: caminar o moverse suave en los días libres también suma para la salud.", "en": "Resting does not mean keeping still: walking or moving gently on your days off also counts for your health.", "fr": "Se reposer, ce n’est pas rester immobile : marcher ou bouger doucement les jours libres compte aussi pour la santé.", "de": "Ruhen heißt nicht stillsitzen: Spazierengehen oder sanfte Bewegung an den freien Tagen bringt der Gesundheit ebenfalls etwas.", "it": "Riposare non vuol dire stare fermi: camminare o muoversi con calma nei giorni liberi conta comunque per la salute.", "nl": "Rusten is niet stilzitten: wandelen of rustig bewegen op de vrije dagen telt ook mee voor uw gezondheid.", "zh": "休息不等于一动不动：在休息日散步或轻松活动，对健康也有好处。", "zht": "休息不等於一動不動：在休息日散步或輕鬆活動，對健康也有好處。", "bg": "Почивката не означава да стоите неподвижно: ходенето или лекото движение в свободните дни също е от полза за здравето.", "pl": "Odpoczynek to nie bezruch: spacer czy lekki ruch w wolne dni też się liczy dla zdrowia.", "ro": "Odihna nu înseamnă inactivitate: mersul pe jos sau mișcarea ușoară în zilele libere contează și ele pentru sănătate."},
    "cuerpoPlanTxtNada": {"es": "Todavía no tiene nada anotado. Para empezar, un día de cuerpo completo con ejercicios de nivel inicial:", "en": "You have nothing logged yet. To start, a full-body day with beginner-level exercises:", "fr": "Vous n’avez encore rien noté. Pour commencer, une journée corps entier avec des exercices de niveau débutant :", "de": "Sie haben noch nichts eingetragen. Zum Einstieg ein Ganzkörpertag mit Übungen für Einsteiger:", "it": "Non ha ancora annotato niente. Per iniziare, una giornata per tutto il corpo con esercizi di livello principiante:", "nl": "U hebt nog niets genoteerd. Om te beginnen een dag voor het hele lichaam met oefeningen op beginnersniveau:", "zh": "您还没有任何记录。第一天可以先练全身，选入门级的动作：", "zht": "您還沒有任何記錄。第一天可以先練全身，選入門級的動作：", "bg": "Все още нямате записи. За начало – ден за цялото тяло с упражнения за начинаещи:", "pl": "Nic jeszcze nie zapisano. Na początek dzień na całe ciało z ćwiczeniami dla początkujących:", "ro": "Încă nu aveți nimic notat. Pentru început, o zi pentru tot corpul, cu exerciții de nivel începător:"},
    "cuerpoPlanDescansan": {"es": "Descansan hoy (los trabajó ayer u hoy): {lista}.", "en": "Resting today (worked yesterday or today): {lista}.", "fr": "Au repos aujourd’hui (travaillés hier ou aujourd’hui) : {lista}.", "de": "Heute in Ruhe (gestern oder heute trainiert): {lista}.", "it": "Oggi a riposo (allenati ieri o oggi): {lista}.", "nl": "Vandaag in rust (gisteren of vandaag getraind): {lista}.", "zh": "今天休息（昨天或今天练过）：{lista}。", "zht": "今天休息（昨天或今天練過）：{lista}。", "bg": "Днес почиват (тренирани вчера или днес): {lista}.", "pl": "Dziś odpoczywają (ćwiczone wczoraj albo dziś): {lista}.", "ro": "Azi se odihnesc (le-ați lucrat ieri sau azi): {lista}."},
    "cuerpoPlan48": {"es": "Para un mismo grupo, el ACSM (2011) aconsejaba al menos 48 horas entre sesiones.", "en": "For the same muscle group, the ACSM (2011) advised at least 48 hours between sessions.", "fr": "Pour un même groupe, l’ACSM (2011) conseillait au moins 48 heures entre deux séances.", "de": "Für dieselbe Muskelgruppe riet das ACSM (2011) zu mindestens 48 Stunden zwischen den Einheiten.", "it": "Per uno stesso gruppo, l’ACSM (2011) consigliava almeno 48 ore tra una seduta e l’altra.", "nl": "Voor dezelfde spiergroep raadde het ACSM (2011) minstens 48 uur tussen de trainingen aan.", "zh": "对同一个肌群，ACSM（2011）曾建议两次训练之间至少间隔 48 小时。", "zht": "對同一個肌群，ACSM（2011）曾建議兩次訓練之間至少間隔 48 小時。", "bg": "За една и съща група ACSM (2011) съветваше поне 48 часа между тренировките.", "pl": "Dla tej samej grupy mięśni ACSM (2011) zalecał co najmniej 48 godzin między sesjami.", "ro": "Pentru aceeași grupă, ACSM (2011) recomanda cel puțin 48 de ore între sesiuni."},
    "cuerpoPlanSinEj": {"es": "ningún ejercicio con lo que tiene", "en": "no exercises with what you have", "fr": "aucun exercice avec ce que vous avez", "de": "keine Übung mit Ihrer Ausstattung", "it": "nessun esercizio con quello che ha", "nl": "geen oefeningen met wat u hebt", "zh": "用您现有的器材没有可做的动作", "zht": "用您現有的器材沒有可做的動作", "bg": "няма упражнения с това, което имате", "pl": "brak ćwiczeń z dostępnym sprzętem", "ro": "niciun exercițiu cu ce aveți"},
    "cuerpoPlanPorQue": {"es": "¿Por qué?", "en": "Why?", "fr": "Pourquoi ?", "de": "Warum?", "it": "Perché?", "nl": "Waarom?", "zh": "为什么？", "zht": "為什麼？", "bg": "Защо?", "pl": "Dlaczego?", "ro": "De ce?"},
    "cuerpoEjCasaAyuda": {"es": "En casa: los ejercicios con el material que marcó en «{seccion}».", "en": "At home: the exercises with the equipment you ticked in «{seccion}».", "fr": "À la maison : les exercices avec le matériel que vous avez coché dans «{seccion}».", "de": "Zu Hause: die Übungen mit den Geräten, die Sie unter «{seccion}» markiert haben.", "it": "A casa: gli esercizi con gli attrezzi che ha segnato in «{seccion}».", "nl": "Thuis: de oefeningen met het materiaal dat u bij «{seccion}» hebt aangevinkt.", "zh": "在家：显示您在「{seccion}」里选的器材能做的动作。", "zht": "在家：顯示您在「{seccion}」裡選的器材能做的動作。", "bg": "Вкъщи: упражненията с уредите, отбелязани в «{seccion}».", "pl": "W domu: ćwiczenia ze sprzętem zaznaczonym w sekcji «{seccion}».", "ro": "Acasă: exercițiile cu echipamentul pe care l-ați bifat în „{seccion}”."},
    "cuerpoFuerzaTit": {"es": "Su fuerza", "en": "Your strength", "fr": "Votre force", "de": "Ihre Kraft", "it": "Forza", "nl": "Uw kracht", "zh": "我的力量", "zht": "我的力量", "bg": "Вашата сила", "pl": "Siła", "ro": "Forța dumneavoastră"},
    "cuerpoFuerzaAyuda": {"es": "Cuando anote un ejercicio con sus repeticiones o su peso, aquí verá cómo progresa: la primera vez, la última y la mejor.", "en": "When you log an exercise with its reps or weight, you will see your progress here: the first time, the last and the best.", "fr": "Quand vous notez un exercice avec ses répétitions ou son poids, vous verrez ici votre progression : la première fois, la dernière et le meilleur résultat.", "de": "Wenn Sie eine Übung mit Wiederholungen oder Gewicht eintragen, sehen Sie hier Ihre Fortschritte: das erste Mal, das letzte und den Bestwert.", "it": "Quando annota un esercizio con le ripetizioni o il peso, qui vedrà come progredisce: la prima volta, l’ultima e il miglior risultato.", "nl": "Als u een oefening noteert met de herhalingen of het gewicht, ziet u hier uw vooruitgang: de eerste keer, de laatste en het beste resultaat.", "zh": "记录动作时填上次数或重量，就能在这里看到进步：第一次、最近一次和最好成绩。", "zht": "記錄動作時填上次數或重量，就能在這裡看到進步：第一次、最近一次和最好成績。", "bg": "Когато запишете упражнение с повторенията или тежестта, тук ще виждате напредъка си: първия път, последния и най-добрия резултат.", "pl": "Po zapisaniu ćwiczenia z powtórzeniami lub ciężarem widać tu postępy: pierwszy raz, ostatni i najlepszy wynik.", "ro": "Când notați un exercițiu cu repetările sau greutatea, aici veți vedea cum progresați: prima dată, ultima și cea mai bună."},
    "cuerpoFuerzaUltima": {"es": "Última vez: {que} ({fecha})", "en": "Last time: {que} ({fecha})", "fr": "Dernière fois : {que} ({fecha})", "de": "Letztes Mal: {que} ({fecha})", "it": "Ultima volta: {que} ({fecha})", "nl": "Laatste keer: {que} ({fecha})", "zh": "最近一次：{que}（{fecha}）", "zht": "最近一次：{que}（{fecha}）", "bg": "Последен път: {que} ({fecha})", "pl": "Ostatnio: {que} ({fecha})", "ro": "Ultima dată: {que} ({fecha})"},
    "cuerpoFuerzaMejor": {"es": "Mejor marca: {que} ({fecha})", "en": "Best: {que} ({fecha})", "fr": "Meilleur résultat : {que} ({fecha})", "de": "Bestwert: {que} ({fecha})", "it": "Miglior risultato: {que} ({fecha})", "nl": "Beste resultaat: {que} ({fecha})", "zh": "最好成绩：{que}（{fecha}）", "zht": "最好成績：{que}（{fecha}）", "bg": "Най-добър резултат: {que} ({fecha})", "pl": "Najlepszy wynik: {que} ({fecha})", "ro": "Cel mai bun rezultat: {que} ({fecha})"},
    "cuerpoFuerzaPrimera": {"es": "Primera vez: {que} ({fecha})", "en": "First time: {que} ({fecha})", "fr": "Première fois : {que} ({fecha})", "de": "Erstes Mal: {que} ({fecha})", "it": "Prima volta: {que} ({fecha})", "nl": "Eerste keer: {que} ({fecha})", "zh": "第一次：{que}（{fecha}）", "zht": "第一次：{que}（{fecha}）", "bg": "Първи път: {que} ({fecha})", "pl": "Pierwszy raz: {que} ({fecha})", "ro": "Prima dată: {que} ({fecha})"},
    "cuerpoFuerzaVeces": {"es": "{n} vez|{n} veces", "en": "{n} time|{n} times", "fr": "{n} fois|{n} fois", "de": "{n}-mal|{n}-mal", "it": "{n} volta|{n} volte", "nl": "{n} keer|{n} keer", "zh": "{n} 次", "zht": "{n} 次", "bg": "{n} път|{n} пъти", "pl": "{n} raz|{n} razy|{n} razy", "ro": "{n} dată|de {n} ori|de {n} de ori"},
    "cuerpoPlanNivel": {"es": "¿A qué nivel entrena?", "en": "At what level do you train?", "fr": "À quel niveau vous entraînez-vous ?", "de": "Auf welchem Niveau trainieren Sie?", "it": "A che livello si allena?", "nl": "Op welk niveau traint u?", "zh": "您的训练水平如何？", "zht": "您的訓練程度如何？", "bg": "На какво ниво тренирате?", "pl": "Jaki poziom treningu?", "ro": "La ce nivel vă antrenați?"},
    "cuerpoNivelTope": {"es": "A tope", "en": "All out", "fr": "À fond", "de": "Volle Kraft", "it": "Al massimo", "nl": "Alles geven", "zh": "全力以赴", "zht": "全力以赴", "bg": "С пълна сила", "pl": "Na maksimum", "ro": "La maximum"},
    "cuerpoRutHoy": {"es": "Su sesión de hoy", "en": "Your session today", "fr": "Votre séance du jour", "de": "Ihre Einheit heute", "it": "La sua sessione di oggi", "nl": "Uw sessie van vandaag", "zh": "今天的训练", "zht": "今天的訓練", "bg": "Вашата тренировка днес", "pl": "Dzisiejszy trening", "ro": "Sesiunea dumneavoastră de azi"},
    "cuerpoPlanQue": {"es": "¿Qué quiere hacer hoy?", "en": "What would you like to do today?", "fr": "Que souhaitez-vous faire aujourd’hui ?", "de": "Was möchten Sie heute machen?", "it": "Che cosa vuole fare oggi?", "nl": "Wat wilt u vandaag doen?", "zh": "您今天想做什么？", "zht": "您今天想做什麼？", "bg": "Какво искате да правите днес?", "pl": "Co dziś robić?", "ro": "Ce doriți să faceți azi?"},
    "cuerpoPlanQue_estirar": {"es": "Estiramientos", "en": "Stretching", "fr": "Étirements", "de": "Dehnen", "it": "Allungamento", "nl": "Rekken", "zh": "拉伸", "zht": "伸展", "bg": "Разтягане", "pl": "Rozciąganie", "ro": "Întinderi"},
    "cuerpoEstTit": {"es": "Sus estiramientos", "en": "Your stretches", "fr": "Vos étirements", "de": "Ihre Dehnübungen", "it": "I suoi allungamenti", "nl": "Uw rekoefeningen", "zh": "您的拉伸", "zht": "您的伸展", "bg": "Вашите разтягания", "pl": "Ćwiczenia rozciągające", "ro": "Întinderile dumneavoastră"},
    "cuerpoEstCuerpo": {"es": "Cuerpo completo", "en": "Full body", "fr": "Corps entier", "de": "Ganzer Körper", "it": "Corpo intero", "nl": "Hele lichaam", "zh": "全身", "zht": "全身", "bg": "Цялото тяло", "pl": "Całe ciało", "ro": "Tot corpul"},
    "cuerpoEstSesion": {"es": "Sesión de hoy", "en": "Today’s session", "fr": "Séance du jour", "de": "Heutige Einheit", "it": "Sessione di oggi", "nl": "Sessie van vandaag", "zh": "今天的训练", "zht": "今天的訓練", "bg": "Днешната тренировка", "pl": "Dzisiejszy trening", "ro": "Sesiunea de azi"},
    "cuerpoEstAntes": {"es": "¿Tengo que estirar antes o después de entrenar?", "en": "Should I stretch before or after training?", "fr": "Faut-il s’étirer avant ou après l’entraînement ?", "de": "Sollte ich vor oder nach dem Training dehnen?", "it": "Devo fare stretching prima o dopo l’allenamento?", "nl": "Moet ik rekken voor of na het trainen?", "zh": "拉伸应该在训练前还是训练后做？", "zht": "伸展應該在訓練前還是訓練後做？", "bg": "Трябва ли да се разтягам преди или след тренировка?", "pl": "Rozciągać się przed treningiem czy po nim?", "ro": "Trebuie să fac întinderi înainte sau după antrenament?"},
    "cuerpoSesEstirar": {"es": "Después: estire lo que ha trabajado", "en": "Afterwards: stretch what you have worked", "fr": "Ensuite : étirez ce que vous avez travaillé", "de": "Danach: Dehnen Sie, was Sie trainiert haben", "it": "Dopo: allunghi ciò che ha allenato", "nl": "Daarna: rek wat u hebt getraind", "zh": "练完后：拉伸今天练过的部位", "zht": "練完後：伸展今天練過的部位", "bg": "След това: разтегнете това, което сте тренирали", "pl": "Potem: rozciągnąć to, co było ćwiczone", "ro": "După: faceți întinderi pentru ce ați lucrat"},
    "cuerpoRutSesion": {"es": "Sesión {letra} · {nivel}", "en": "Session {letra} · {nivel}", "fr": "Séance {letra} · {nivel}", "de": "Einheit {letra} · {nivel}", "it": "Sessione {letra} · {nivel}", "nl": "Sessie {letra} · {nivel}", "zh": "训练 {letra} · {nivel}", "zht": "訓練 {letra} · {nivel}", "bg": "Тренировка {letra} · {nivel}", "pl": "Trening {letra} · {nivel}", "ro": "Sesiunea {letra} · {nivel}"},
    "cuerpoRutSeg": {"es": "{series} × {seg} s", "en": "{series} × {seg} s", "fr": "{series} × {seg} s", "de": "{series} × {seg} s", "it": "{series} × {seg} s", "nl": "{series} × {seg} s", "zh": "{series} 组 × {seg} 秒", "zht": "{series} 組 × {seg} 秒", "bg": "{series} × {seg} с", "pl": "{series} × {seg} s", "ro": "{series} × {seg} s"},
    "cuerpoSegN": {"es": "{n} s", "en": "{n} s", "fr": "{n} s", "de": "{n} s", "it": "{n} s", "nl": "{n} s", "zh": "{n}秒", "zht": "{n}秒", "bg": "{n} с", "pl": "{n} s", "ro": "{n} s"},
    "cuerpoRutDesc": {"es": "Descanso: {t}", "en": "Rest: {t}", "fr": "Repos : {t}", "de": "Pause: {t}", "it": "Recupero: {t}", "nl": "Rust: {t}", "zh": "组间休息：{t}", "zht": "組間休息：{t}", "bg": "Почивка: {t}", "pl": "Przerwa: {t}", "ro": "Pauză: {t}"},
    "cuerpoRutAlt": {"es": "Alternativas", "en": "Alternatives", "fr": "Alternatives", "de": "Alternativen", "it": "Alternative", "nl": "Alternatieven", "zh": "替代动作", "zht": "替代動作", "bg": "Алтернативи", "pl": "Zamienniki", "ro": "Alternative"},
    "cuerpoRutDescansa": {"es": "Hoy no: este grupo se trabajó ayer u hoy (48 horas).", "en": "Not today: this muscle group was worked yesterday or today (48 hours).", "fr": "Pas aujourd’hui : ce groupe a été travaillé hier ou aujourd’hui (48 heures).", "de": "Heute nicht: Diese Muskelgruppe wurde gestern oder heute trainiert (48 Stunden).", "it": "Oggi no: questo gruppo è stato allenato ieri o oggi (48 ore).", "nl": "Vandaag niet: deze spiergroep is gisteren of vandaag getraind (48 uur).", "zh": "今天不练：这个肌群昨天或今天已经练过（48小时）。", "zht": "今天不練：這個肌群昨天或今天已經練過（48小時）。", "bg": "Не днес: тази група беше тренирана вчера или днес (48 часа).", "pl": "Nie dziś: ta partia była ćwiczona wczoraj lub dziś (48 godzin).", "ro": "Azi nu: această grupă a fost lucrată ieri sau azi (48 de ore)."},
    "cuerpoRutCalentar": {"es": "Antes de empezar: cómo calentar", "en": "Before you start: how to warm up", "fr": "Avant de commencer : comment s’échauffer", "de": "Vor dem Start: So wärmen Sie sich auf", "it": "Prima di iniziare: come riscaldarsi", "nl": "Voor u begint: zo warmt u op", "zh": "开始前：如何热身", "zht": "開始前：如何熱身", "bg": "Преди да започнете: как да загреете", "pl": "Przed startem: jak się rozgrzać", "ro": "Înainte de a începe: cum să vă încălziți"},
    "cuerpoRutSinBanda": {"es": "¿Sin banda elástica? Haga la sesión de calistenia del mismo nivel, en un parque con barras.", "en": "No resistance band? Do the calisthenics session of the same level, in a park with bars.", "fr": "Pas de bande élastique ? Faites la séance de callisthénie du même niveau, dans un parc avec des barres.", "de": "Kein Widerstandsband? Machen Sie die Calisthenics-Einheit auf demselben Niveau, in einem Park mit Stangen.", "it": "Non ha un elastico? Faccia la sessione di calisthenics dello stesso livello, in un parco con le sbarre.", "nl": "Geen weerstandsband? Doe de calisthenicssessie van hetzelfde niveau, in een park met stangen.", "zh": "没有弹力带？请在有单杠和双杠的公园，做同一水平的自重训练。", "zht": "沒有彈力帶？請在有單槓和雙槓的公園，做同一程度的自重訓練。", "bg": "Нямате ластик? Направете тренировката по калистеника на същото ниво, в парк с лостове.", "pl": "Brak gumy oporowej? Wystarczy trening kalisteniki na tym samym poziomie, w parku z drążkami.", "ro": "Nu aveți bandă elastică? Faceți sesiunea de calistenie de același nivel, într-un parc cu bare."},
    "cuerpoRutMayores": {"es": "Tiene 65 años o más: antes de «{tope}», lea esto.", "en": "You are 65 or over: read this before «{tope}».", "fr": "Vous avez 65 ans ou plus : lisez ceci avant «{tope}».", "de": "Sie sind 65 oder älter: Lesen Sie dies vor «{tope}».", "it": "Ha 65 anni o più: legga questo prima di «{tope}».", "nl": "U bent 65 of ouder: lees dit vóór «{tope}».", "zh": "您已年满65岁：选择「{tope}」之前，请先读这个。", "zht": "您已年滿65歲：選擇「{tope}」之前，請先讀這個。", "bg": "На 65 или повече години сте: прочетете това преди «{tope}».", "pl": "Wiek 65+: przed «{tope}» warto to przeczytać.", "ro": "Aveți 65 de ani sau mai mult: înainte de „{tope}”, citiți asta."},
    "cuerpoRutMenores": {"es": "Tiene menos de 18 años: antes de entrenar, lea esto.", "en": "You are under 18: read this before you train.", "fr": "Vous avez moins de 18 ans : lisez ceci avant de vous entraîner.", "de": "Sie sind unter 18: Lesen Sie dies, bevor Sie trainieren.", "it": "Ha meno di 18 anni: legga questo prima di allenarsi.", "nl": "U bent jonger dan 18: lees dit voordat u gaat trainen.", "zh": "您未满18岁：训练前，请先读这个。", "zht": "您未滿18歲：訓練前，請先讀這個。", "bg": "Под 18 години сте: прочетете това, преди да тренирате.", "pl": "Wiek poniżej 18 lat: przed treningiem warto to przeczytać.", "ro": "Aveți sub 18 ani: înainte de a vă antrena, citiți asta."},
    "cuerpoRutSemana": {"es": "Lleva 6 días seguidos entrenando: hoy, descanso total. El consenso sobre sobreentrenamiento (ECSS/ACSM, 2013) aconseja a los deportistas al menos un día de descanso total a la semana.", "en": "You have trained 6 days in a row: today, full rest. The consensus on overtraining (ECSS/ACSM, 2013) advises athletes to take at least one full day of rest a week.", "fr": "Six jours d’entraînement d’affilée : aujourd’hui, repos complet. Le consensus sur le surentraînement (ECSS/ACSM, 2013) conseille aux sportifs au moins un jour de repos complet par semaine.", "de": "Sie haben 6 Tage hintereinander trainiert: Heute ist ein kompletter Ruhetag dran. Der Konsens zum Übertraining (ECSS/ACSM, 2013) rät Sportlern zu mindestens einem kompletten Ruhetag pro Woche.", "it": "6 giorni di allenamento di fila: oggi, riposo completo. Il consenso sul sovrallenamento (ECSS/ACSM, 2013) consiglia agli atleti almeno un giorno di riposo completo a settimana.", "nl": "U hebt 6 dagen achter elkaar getraind: vandaag volledige rust. De consensus over overtraining (ECSS/ACSM, 2013) raadt sporters minstens één volledige rustdag per week aan.", "zh": "您已连续训练 6 天：今天完全休息。关于过度训练的共识（ECSS/ACSM，2013）建议运动员每周至少完全休息一天。", "zht": "您已連續訓練 6 天：今天完全休息。關於過度訓練的共識（ECSS/ACSM，2013）建議運動員每週至少完全休息一天。", "bg": "Тренирали сте 6 поредни дни: днес — пълна почивка. Консенсусът за претренирането (ECSS/ACSM, 2013) съветва спортистите да имат поне един ден пълна почивка седмично.", "pl": "6 dni treningu z rzędu: dziś pełny odpoczynek. Konsensus w sprawie przetrenowania (ECSS/ACSM, 2013) zaleca sportowcom co najmniej jeden dzień pełnego odpoczynku w tygodniu.", "ro": "V-ați antrenat 6 zile la rând: azi, odihnă totală. Consensul privind supraantrenamentul (ECSS/ACSM, 2013) le recomandă sportivilor cel puțin o zi de odihnă totală pe săptămână."},
    "cuerpoRutSust": {"es": "¿Sin mancuernas, disco o banco?", "en": "No dumbbells, weight plate or bench?", "fr": "Pas d’haltères, de disque ou de banc ?", "de": "Keine Kurzhanteln, Hantelscheibe oder Bank?", "it": "Non ha manubri, disco o panca?", "nl": "Geen dumbbells, halterschijf of bank?", "zh": "没有哑铃、杠铃片或训练凳？", "zht": "沒有啞鈴、槓片或訓練椅？", "bg": "Нямате дъмбели, диск или пейка?", "pl": "Brak hantli, talerza lub ławki?", "ro": "Nu aveți gantere, disc sau bancă?"},
    "cuerpoNF_datos": {"es": "conjunto de datos", "en": "dataset", "fr": "jeu de données", "de": "Datensatz", "it": "set di dati", "nl": "dataset", "zh": "数据集", "zht": "資料集", "bg": "набор от данни", "pl": "zbiór danych", "ro": "set de date"},
    "cuerpoNF_articulo": {"es": "artículo para profesionales", "en": "article for professionals", "fr": "article pour les professionnels", "de": "Fachartikel", "it": "articolo per professionisti", "nl": "artikel voor professionals", "zh": "面向专业人士的文章", "zht": "給專業人士的文章", "bg": "статия за специалисти", "pl": "artykuł dla specjalistów", "ro": "articol pentru profesioniști"},
    "cuerpoNF_estudioACE": {"es": "estudio patrocinado por ACE", "en": "study sponsored by ACE", "fr": "étude financée par l’ACE", "de": "von ACE geförderte Studie", "it": "studio finanziato da ACE", "nl": "door ACE gesponsorde studie", "zh": "ACE 资助的研究", "zht": "ACE 資助的研究", "bg": "проучване, финансирано от ACE", "pl": "badanie sponsorowane przez ACE", "ro": "studiu sponsorizat de ACE"},
    "cuerpoNF_hojaPacientes": {"es": "hoja para pacientes", "en": "patient leaflet", "fr": "fiche pour les patients", "de": "Patienteninformation", "it": "scheda per i pazienti", "nl": "patiëntenfolder", "zh": "患者须知", "zht": "病患須知", "bg": "листовка за пациенти", "pl": "ulotka dla pacjentów", "ro": "fișă pentru pacienți"},
    "cuerpoNF_videoTexto": {"es": "vídeo y texto", "en": "video and text", "fr": "vidéo et texte", "de": "Video und Text", "it": "video e testo", "nl": "video en tekst", "zh": "视频和文字", "zht": "影片和文字", "bg": "видео и текст", "pl": "wideo i tekst", "ro": "video și text"},
    "cuerpoNF_maquina": {"es": "máquina", "en": "machine", "fr": "machine", "de": "Gerät", "it": "macchina", "nl": "machine", "zh": "器械", "zht": "機械", "bg": "машина", "pl": "maszyna", "ro": "aparat"},
    "cuerpoNF_ejercicios": {"es": "ejercicios", "en": "exercises", "fr": "exercices", "de": "Übungen", "it": "esercizi", "nl": "oefeningen", "zh": "练习", "zht": "練習", "bg": "упражнения", "pl": "ćwiczenia", "ro": "exerciții"},
    "cuerpoNF_folleto": {"es": "folleto", "en": "leaflet", "fr": "brochure", "de": "Broschüre", "it": "opuscolo", "nl": "folder", "zh": "小册子", "zht": "小冊子", "bg": "брошура", "pl": "broszura", "ro": "broșură"},
    "cuerpoNF_comunitaria": {"es": "fuente comunitaria", "en": "community source", "fr": "source communautaire", "de": "Community-Quelle", "it": "fonte della comunità", "nl": "communitybron", "zh": "社区来源", "zht": "社群來源", "bg": "източник от общността", "pl": "źródło społecznościowe", "ro": "sursă comunitară"},
    "cuerpoNF_barra": {"es": "barra", "en": "barbell", "fr": "barre", "de": "Langhantel", "it": "bilanciere", "nl": "halterstang", "zh": "杠铃", "zht": "槓鈴", "bg": "щанга", "pl": "sztanga", "ro": "bară"},
    "cuerpoNF_mancuernas": {"es": "mancuernas", "en": "dumbbells", "fr": "haltères", "de": "Kurzhanteln", "it": "manubri", "nl": "dumbbells", "zh": "哑铃", "zht": "啞鈴", "bg": "дъмбели", "pl": "hantle", "ro": "gantere"},
    "cuerpoNF_banda": {"es": "banda", "en": "band", "fr": "bande élastique", "de": "Widerstandsband", "it": "elastico", "nl": "weerstandsband", "zh": "弹力带", "zht": "彈力帶", "bg": "ластик", "pl": "guma oporowa", "ro": "bandă"},
    "cuerpoNF_bandasPoleas": {"es": "bandas o poleas", "en": "bands or cables", "fr": "bandes élastiques ou poulies", "de": "Bänder oder Kabelzug", "it": "elastici o cavi", "nl": "banden of kabels", "zh": "弹力带或绳索", "zht": "彈力帶或拉力器", "bg": "ластици или скрипци", "pl": "gumy lub wyciągi", "ro": "benzi sau scripeți"},
    "cuerpoNF_poleaBanco": {"es": "polea y banco", "en": "cable and bench", "fr": "poulie et banc", "de": "Kabelzug und Bank", "it": "cavo e panca", "nl": "kabel en bank", "zh": "绳索和凳子", "zht": "拉力器和長凳", "bg": "скрипец и пейка", "pl": "wyciąg i ławka", "ro": "scripete și bancă"},
    "cuerpoNF_fitball": {"es": "con fitball", "en": "with an exercise ball", "fr": "avec ballon de gym", "de": "mit Gymnastikball", "it": "con la fitball", "nl": "met fitnessbal", "zh": "用健身球", "zht": "用健身球", "bg": "с фитнес топка", "pl": "z piłką gimnastyczną", "ro": "cu minge de fitness"},
    "cuerpoNF_fondosMaquina": {"es": "Fondos en máquina", "en": "Machine dip", "fr": "Dips à la machine", "de": "Dips am Gerät", "it": "Dip alla macchina", "nl": "Dips op de machine", "zh": "器械臂屈伸", "zht": "機械撐體", "bg": "Кофички на машина", "pl": "Dipy na maszynie siedząc", "ro": "Flotări la paralele pe aparat"},
    "cuerpoNF_biblioteca": {"es": "biblioteca de salud", "en": "health library", "fr": "bibliothèque santé", "de": "Gesundheitsbibliothek", "it": "biblioteca della salute", "nl": "gezondheidsbibliotheek", "zh": "健康资料库", "zht": "健康資料庫", "bg": "здравна библиотека", "pl": "biblioteka zdrowia", "ro": "bibliotecă de sănătate"},
    "cuerpoNF_extractoHK": {"es": "extracto en Human Kinetics", "en": "excerpt on Human Kinetics", "fr": "extrait sur Human Kinetics", "de": "Auszug bei Human Kinetics", "it": "estratto su Human Kinetics", "nl": "fragment op Human Kinetics", "zh": "Human Kinetics 节选", "zht": "Human Kinetics 節選", "bg": "откъс в Human Kinetics", "pl": "fragment w Human Kinetics", "ro": "extras de pe Human Kinetics"},
    "cuerpoNF_mccall": {"es": "Pete McCall, septiembre de 2015", "en": "Pete McCall, September 2015", "fr": "Pete McCall, septembre 2015", "de": "Pete McCall, September 2015", "it": "Pete McCall, settembre 2015", "nl": "Pete McCall, september 2015", "zh": "Pete McCall，2015年9月", "zht": "Pete McCall，2015年9月", "bg": "Pete McCall, септември 2015 г.", "pl": "Pete McCall, wrzesień 2015", "ro": "Pete McCall, septembrie 2015"},
    "cuerpoNF_ucsf": {"es": "Universidad de California, San Francisco", "en": "University of California, San Francisco", "fr": "Université de Californie à San Francisco", "de": "University of California, San Francisco", "it": "Università della California, San Francisco", "nl": "University of California, San Francisco", "zh": "加州大学旧金山分校", "zht": "加州大學舊金山分校", "bg": "Калифорнийски университет, Сан Франциско", "pl": "Uniwersytet Kalifornijski w San Francisco", "ro": "Universitatea din California, San Francisco"},
    "cuerpoNF_sussex": {"es": "Universidad de Sussex", "en": "University of Sussex", "fr": "Université du Sussex", "de": "University of Sussex", "it": "Università del Sussex", "nl": "University of Sussex", "zh": "萨塞克斯大学", "zht": "薩塞克斯大學", "bg": "Съсекски университет", "pl": "Uniwersytet Sussex", "ro": "Universitatea din Sussex"},
    "cuerpoNF_programaCasa": {"es": "Programa de ejercicio en casa", "en": "Home exercise programme", "fr": "Programme d’exercices à domicile", "de": "Übungsprogramm für zu Hause", "it": "Programma di esercizi a casa", "nl": "Oefenprogramma voor thuis", "zh": "居家锻炼计划", "zht": "居家運動計畫", "bg": "Програма за упражнения у дома", "pl": "Program ćwiczeń w domu", "ro": "Program de exerciții acasă"},
    "cuerpoNF_copiaRutina": {"es": "copia de la Recommended Routine de r/bodyweightfitness", "en": "copy of the Recommended Routine from r/bodyweightfitness", "fr": "copie de la Recommended Routine de r/bodyweightfitness", "de": "Kopie der Recommended Routine von r/bodyweightfitness", "it": "copia della Recommended Routine di r/bodyweightfitness", "nl": "kopie van de Recommended Routine van r/bodyweightfitness", "zh": "r/bodyweightfitness 的 Recommended Routine 副本", "zht": "r/bodyweightfitness 的 Recommended Routine 副本", "bg": "копие на Recommended Routine от r/bodyweightfitness", "pl": "kopia Recommended Routine z r/bodyweightfitness", "ro": "copie a Recommended Routine de pe r/bodyweightfitness"},
    "cuerpoNF_hojaEjercicio": {"es": "hoja de ejercicio", "en": "exercise sheet", "fr": "fiche d’exercice", "de": "Übungsblatt", "it": "scheda dell’esercizio", "nl": "oefenblad", "zh": "练习说明", "zht": "練習說明", "bg": "лист с упражнение", "pl": "karta ćwiczenia", "ro": "fișă de exerciții"},
    "cuerpoNF_balonMedicinal": {"es": "balón medicinal", "en": "medicine ball", "fr": "médecine-ball", "de": "Medizinball", "it": "palla medica", "nl": "medicijnbal", "zh": "药球", "zht": "藥球", "bg": "медицинска топка", "pl": "piłka lekarska", "ro": "minge medicinală"},
    "cuerpoNF_kettlebell": {"es": "kettlebell", "en": "kettlebell", "fr": "kettlebell", "de": "Kettlebell", "it": "kettlebell", "nl": "kettlebell", "zh": "壶铃", "zht": "壺鈴", "bg": "пудовка", "pl": "kettlebell", "ro": "kettlebell"},
    "cuerpoNF_cartel": {"es": "cartel de ejercicios", "en": "exercise sign", "fr": "panneau d’exercices", "de": "Übungstafel", "it": "cartello degli esercizi", "nl": "oefenbord", "zh": "锻炼说明牌", "zht": "運動說明牌", "bg": "табела с упражнения", "pl": "tablica z ćwiczeniami", "ro": "afiș cu exerciții"},
    "cuerpoNF_extractoMuta": {"es": "extracto MUTA 6 Drill, Guardia Nacional de Colorado", "en": "excerpt from MUTA 6 Drill, Colorado National Guard", "fr": "extrait de MUTA 6 Drill, Garde nationale du Colorado", "de": "Auszug aus MUTA 6 Drill, Nationalgarde von Colorado", "it": "estratto da MUTA 6 Drill, Guardia nazionale del Colorado", "nl": "fragment uit MUTA 6 Drill, Nationale Garde van Colorado", "zh": "MUTA 6 Drill 节选，科罗拉多州国民警卫队", "zht": "MUTA 6 Drill 節選，科羅拉多州國民兵", "bg": "откъс от MUTA 6 Drill, Национална гвардия на Колорадо", "pl": "fragment z MUTA 6 Drill, Gwardia Narodowa Kolorado", "ro": "extras din MUTA 6 Drill, Garda Națională din Colorado"},
    "cuerpoNF_extractoPmcs": {"es": "extracto Preparation, Recovery & PMCS Drills, Guardia Nacional de Colorado", "en": "excerpt from Preparation, Recovery & PMCS Drills, Colorado National Guard", "fr": "extrait de Preparation, Recovery & PMCS Drills, Garde nationale du Colorado", "de": "Auszug aus Preparation, Recovery & PMCS Drills, Nationalgarde von Colorado", "it": "estratto da Preparation, Recovery & PMCS Drills, Guardia nazionale del Colorado", "nl": "fragment uit Preparation, Recovery & PMCS Drills, Nationale Garde van Colorado", "zh": "Preparation, Recovery & PMCS Drills 节选，科罗拉多州国民警卫队", "zht": "Preparation, Recovery & PMCS Drills 節選，科羅拉多州國民兵", "bg": "откъс от Preparation, Recovery & PMCS Drills, Национална гвардия на Колорадо", "pl": "fragment z Preparation, Recovery & PMCS Drills, Gwardia Narodowa Kolorado", "ro": "extras din Preparation, Recovery & PMCS Drills, Garda Națională din Colorado"},
    "cuerpoNF_extractoWorkouts": {"es": "extracto Workouts, Guardia Nacional de Colorado", "en": "excerpt from Workouts, Colorado National Guard", "fr": "extrait de Workouts, Garde nationale du Colorado", "de": "Auszug aus Workouts, Nationalgarde von Colorado", "it": "estratto da Workouts, Guardia nazionale del Colorado", "nl": "fragment uit Workouts, Nationale Garde van Colorado", "zh": "Workouts 节选，科罗拉多州国民警卫队", "zht": "Workouts 節選，科羅拉多州國民兵", "bg": "откъс от Workouts, Национална гвардия на Колорадо", "pl": "fragment z Workouts, Gwardia Narodowa Kolorado", "ro": "extras din Workouts, Garda Națională din Colorado"},
    "cuerpoNF_ayuntamiento": {"es": "ayuntamiento", "en": "local council", "fr": "municipalité", "de": "Stadtverwaltung", "it": "comune", "nl": "gemeente", "zh": "市政府", "zht": "市政府", "bg": "община", "pl": "samorząd lokalny", "ro": "primărie"},
    "cuerpoNF_copiaSuny": {"es": "copia en un curso de SUNY, Lumen Learning", "en": "copy in a SUNY course, Lumen Learning", "fr": "copie dans un cours de la SUNY, Lumen Learning", "de": "Kopie in einem SUNY-Kurs, Lumen Learning", "it": "copia in un corso della SUNY, Lumen Learning", "nl": "kopie in een SUNY-cursus, Lumen Learning", "zh": "SUNY 课程中的副本，Lumen Learning", "zht": "SUNY 課程中的副本，Lumen Learning", "bg": "копие в курс на SUNY, Lumen Learning", "pl": "kopia w kursie SUNY, Lumen Learning", "ro": "copie într-un curs SUNY, Lumen Learning"},
    "cuerpoNF_adams": {"es": "Jessica B. Adams, PhD, y otros", "en": "Jessica B. Adams, PhD, et al.", "fr": "Jessica B. Adams, PhD, et al.", "de": "Jessica B. Adams, PhD, u. a.", "it": "Jessica B. Adams, PhD, e altri", "nl": "Jessica B. Adams, PhD, e.a.", "zh": "Jessica B. Adams, PhD 等", "zht": "Jessica B. Adams, PhD 等", "bg": "Jessica B. Adams, PhD, и др.", "pl": "Jessica B. Adams, PhD, i in.", "ro": "Jessica B. Adams, PhD, și alții"},
    "cuerpoNF_victoria": {"es": "Gobierno de Victoria, Australia", "en": "Victorian Government, Australia", "fr": "gouvernement de l’État de Victoria, Australie", "de": "Regierung von Victoria, Australien", "it": "governo dello Stato di Victoria, Australia", "nl": "regering van Victoria, Australië", "zh": "澳大利亚维多利亚州政府", "zht": "澳洲維多利亞州政府", "bg": "правителство на Виктория, Австралия", "pl": "rząd stanu Wiktoria, Australia", "ro": "Guvernul statului Victoria, Australia"},
    "cuerpoNF_usu": {"es": "Uniformed Services University, EE. UU.", "en": "Uniformed Services University, USA", "fr": "Uniformed Services University, États-Unis", "de": "Uniformed Services University, USA", "it": "Uniformed Services University, Stati Uniti", "nl": "Uniformed Services University, VS", "zh": "Uniformed Services University，美国", "zht": "Uniformed Services University，美國", "bg": "Uniformed Services University, САЩ", "pl": "Uniformed Services University, USA", "ro": "Uniformed Services University, SUA"},
    "cuerpoNF_hse": {"es": "servicio de salud de Irlanda", "en": "Irish health service", "fr": "service de santé irlandais", "de": "irischer Gesundheitsdienst", "it": "servizio sanitario irlandese", "nl": "Ierse gezondheidsdienst", "zh": "爱尔兰卫生服务署", "zht": "愛爾蘭衛生服務署", "bg": "здравна служба на Ирландия", "pl": "irlandzka służba zdrowia", "ro": "serviciul de sănătate al Irlandei"},
    "cuerpoNF_folletoCasa": {"es": "folleto de ejercicios en casa", "en": "home exercise leaflet", "fr": "brochure d’exercices à domicile", "de": "Broschüre mit Übungen für zu Hause", "it": "opuscolo di esercizi a casa", "nl": "folder met oefeningen voor thuis", "zh": "居家锻炼小册子", "zht": "居家運動小冊子", "bg": "брошура с упражнения у дома", "pl": "broszura z ćwiczeniami w domu", "ro": "broșură de exerciții acasă"},
    "cuerpoNF_folletoOxford": {"es": "folleto PDF, alojado por Oxford Health NHS FT", "en": "PDF leaflet, hosted by Oxford Health NHS FT", "fr": "brochure PDF, hébergée par Oxford Health NHS FT", "de": "PDF-Broschüre, bereitgestellt von Oxford Health NHS FT", "it": "opuscolo PDF, ospitato da Oxford Health NHS FT", "nl": "PDF-folder, gehost door Oxford Health NHS FT", "zh": "PDF 小册子，由 Oxford Health NHS FT 托管", "zht": "PDF 小冊子，由 Oxford Health NHS FT 託管", "bg": "PDF брошура, хоствана от Oxford Health NHS FT", "pl": "broszura PDF udostępniona przez Oxford Health NHS FT", "ro": "broșură PDF, găzduită de Oxford Health NHS FT"},
    "cuerpoNF_vhi": {"es": "ficha de Visual Health Information", "en": "Visual Health Information card", "fr": "fiche de Visual Health Information", "de": "Übungskarte von Visual Health Information", "it": "scheda di Visual Health Information", "nl": "oefenkaart van Visual Health Information", "zh": "Visual Health Information 练习卡", "zht": "Visual Health Information 練習卡", "bg": "карта на Visual Health Information", "pl": "karta Visual Health Information", "ro": "fișă de la Visual Health Information"},
    "cuerpoNF_queensland": {"es": "Gobierno de Queensland", "en": "Queensland Government", "fr": "gouvernement du Queensland", "de": "Regierung von Queensland", "it": "governo del Queensland", "nl": "regering van Queensland", "zh": "昆士兰州政府", "zht": "昆士蘭州政府", "bg": "правителство на Куинсланд", "pl": "rząd Queenslandu", "ro": "Guvernul statului Queensland"},
    "cuerpoNF_bc": {"es": "Ministerio de Salud de Columbia Británica", "en": "British Columbia Ministry of Health", "fr": "ministère de la Santé de la Colombie-Britannique", "de": "Gesundheitsministerium von British Columbia", "it": "Ministero della Salute della Columbia Britannica", "nl": "ministerie van Volksgezondheid van Brits-Columbia", "zh": "不列颠哥伦比亚省卫生厅", "zht": "英屬哥倫比亞省衛生廳", "bg": "Министерство на здравеопазването на Британска Колумбия", "pl": "Ministerstwo Zdrowia Kolumbii Brytyjskiej", "ro": "Ministerul Sănătății din Columbia Britanică"},
    "cuerpoNF_revFisio": {"es": "revisado por fisioterapeutas", "en": "reviewed by physiotherapists", "fr": "relu par des kinésithérapeutes", "de": "von Physiotherapeuten geprüft", "it": "revisionato da fisioterapisti", "nl": "beoordeeld door fysiotherapeuten", "zh": "经物理治疗师审核", "zht": "經物理治療師審閱", "bg": "прегледано от физиотерапевти", "pl": "zweryfikowane przez fizjoterapeutów", "ro": "revizuit de fizioterapeuți"},
    "cuerpoNF_revFisioCir": {"es": "revisado por fisioterapeutas y un cirujano ortopédico", "en": "reviewed by physiotherapists and an orthopaedic surgeon", "fr": "relu par des kinésithérapeutes et un chirurgien orthopédiste", "de": "von Physiotherapeuten und einem orthopädischen Chirurgen geprüft", "it": "revisionato da fisioterapisti e da un chirurgo ortopedico", "nl": "beoordeeld door fysiotherapeuten en een orthopedisch chirurg", "zh": "经物理治疗师和一位骨科医生审核", "zht": "經物理治療師和一位骨科醫師審閱", "bg": "прегледано от физиотерапевти и хирург ортопед", "pl": "zweryfikowane przez fizjoterapeutów i chirurga ortopedę", "ro": "revizuit de fizioterapeuți și de un chirurg ortoped"},
    "cuerpoNF_revFisioMed": {"es": "revisado por fisioterapeutas y un médico", "en": "reviewed by physiotherapists and a doctor", "fr": "relu par des kinésithérapeutes et un médecin", "de": "von Physiotherapeuten und einem Arzt geprüft", "it": "revisionato da fisioterapisti e da un medico", "nl": "beoordeeld door fysiotherapeuten en een arts", "zh": "经物理治疗师和一位医生审核", "zht": "經物理治療師和一位醫師審閱", "bg": "прегледано от физиотерапевти и лекар", "pl": "zweryfikowane przez fizjoterapeutów i lekarza", "ro": "revizuit de fizioterapeuți și de un medic"},
    "cuerpoNF_revPeterson": {"es": "revisado por Dylan Peterson, PT, DPT", "en": "reviewed by Dylan Peterson, PT, DPT", "fr": "relu par Dylan Peterson, PT, DPT", "de": "geprüft von Dylan Peterson, PT, DPT", "it": "revisionato da Dylan Peterson, PT, DPT", "nl": "beoordeeld door Dylan Peterson, PT, DPT", "zh": "经 Dylan Peterson, PT, DPT 审核", "zht": "經 Dylan Peterson, PT, DPT 審閱", "bg": "прегледано от Dylan Peterson, PT, DPT", "pl": "weryfikacja: Dylan Peterson, PT, DPT", "ro": "revizuit de Dylan Peterson, PT, DPT"},
    "cuerpoNF_fisioDePermentier": {"es": "fisioterapeuta Justin DePermentier, PT, DPT", "en": "physiotherapist Justin DePermentier, PT, DPT", "fr": "kinésithérapeute Justin DePermentier, PT, DPT", "de": "Justin DePermentier, PT, DPT", "it": "fisioterapista Justin DePermentier, PT, DPT", "nl": "fysiotherapeut Justin DePermentier, PT, DPT", "zh": "物理治疗师 Justin DePermentier, PT, DPT", "zht": "物理治療師 Justin DePermentier, PT, DPT", "bg": "физиотерапевт Justin DePermentier, PT, DPT", "pl": "Justin DePermentier, PT, DPT", "ro": "fizioterapeutul Justin DePermentier, PT, DPT"},
    "cuerpoNF_fisioStewart": {"es": "fisioterapeuta Samantha Stewart, PT, DPT", "en": "physiotherapist Samantha Stewart, PT, DPT", "fr": "kinésithérapeute Samantha Stewart, PT, DPT", "de": "Samantha Stewart, PT, DPT", "it": "fisioterapista Samantha Stewart, PT, DPT", "nl": "fysiotherapeut Samantha Stewart, PT, DPT", "zh": "物理治疗师 Samantha Stewart, PT, DPT", "zht": "物理治療師 Samantha Stewart, PT, DPT", "bg": "физиотерапевт Samantha Stewart, PT, DPT", "pl": "Samantha Stewart, PT, DPT", "ro": "fizioterapeuta Samantha Stewart, PT, DPT"},
    "cuerpoNF_fisioMatos": {"es": "fisioterapeuta Vanessa Matos, PT, DPT", "en": "physiotherapist Vanessa Matos, PT, DPT", "fr": "kinésithérapeute Vanessa Matos, PT, DPT", "de": "Vanessa Matos, PT, DPT", "it": "fisioterapista Vanessa Matos, PT, DPT", "nl": "fysiotherapeut Vanessa Matos, PT, DPT", "zh": "物理治疗师 Vanessa Matos, PT, DPT", "zht": "物理治療師 Vanessa Matos, PT, DPT", "bg": "физиотерапевт Vanessa Matos, PT, DPT", "pl": "Vanessa Matos, PT, DPT", "ro": "fizioterapeuta Vanessa Matos, PT, DPT"},
    "cuerpoNF_chitra": {"es": "Chitra D/O Chandran, fisioterapeuta", "en": "Chitra D/O Chandran, physiotherapist", "fr": "Chitra D/O Chandran, kinésithérapeute", "de": "Chitra D/O Chandran, Physiotherapie", "it": "Chitra D/O Chandran, fisioterapista", "nl": "Chitra D/O Chandran, fysiotherapeut", "zh": "Chitra D/O Chandran，物理治疗师", "zht": "Chitra D/O Chandran，物理治療師", "bg": "Chitra D/O Chandran, физиотерапевт", "pl": "Chitra D/O Chandran, fizjoterapia", "ro": "Chitra D/O Chandran, fizioterapeută"},
    "cuerpoNF_whitten": {"es": "Cheryl Whitten; revisión médica de Melinda Ratini, DO", "en": "Cheryl Whitten; medically reviewed by Melinda Ratini, DO", "fr": "Cheryl Whitten ; relecture médicale par Melinda Ratini, DO", "de": "Cheryl Whitten; medizinisch geprüft von Melinda Ratini, DO", "it": "Cheryl Whitten; revisione medica di Melinda Ratini, DO", "nl": "Cheryl Whitten; medisch beoordeeld door Melinda Ratini, DO", "zh": "Cheryl Whitten；医学审核：Melinda Ratini, DO", "zht": "Cheryl Whitten；醫學審閱：Melinda Ratini, DO", "bg": "Cheryl Whitten; медицински преглед: Melinda Ratini, DO", "pl": "Cheryl Whitten; weryfikacja medyczna: Melinda Ratini, DO", "ro": "Cheryl Whitten; revizuire medicală de Melinda Ratini, DO"},
    "cuerpoNF_ndsu": {"es": "D. Terbizan, PhD, y J. Garden-Robinson, PhD, RD", "en": "D. Terbizan, PhD, and J. Garden-Robinson, PhD, RD", "fr": "D. Terbizan, PhD, et J. Garden-Robinson, PhD, RD", "de": "D. Terbizan, PhD, und J. Garden-Robinson, PhD, RD", "it": "D. Terbizan, PhD, e J. Garden-Robinson, PhD, RD", "nl": "D. Terbizan, PhD, en J. Garden-Robinson, PhD, RD", "zh": "D. Terbizan, PhD 和 J. Garden-Robinson, PhD, RD", "zht": "D. Terbizan, PhD 和 J. Garden-Robinson, PhD, RD", "bg": "D. Terbizan, PhD, и J. Garden-Robinson, PhD, RD", "pl": "D. Terbizan, PhD, i J. Garden-Robinson, PhD, RD", "ro": "D. Terbizan, PhD, și J. Garden-Robinson, PhD, RD"},
    "cuerpoNF_webmd": {"es": "contenido de WebMD Ignite", "en": "WebMD Ignite content", "fr": "contenu de WebMD Ignite", "de": "Inhalt von WebMD Ignite", "it": "contenuto di WebMD Ignite", "nl": "inhoud van WebMD Ignite", "zh": "WebMD Ignite 的内容", "zht": "WebMD Ignite 的內容", "bg": "съдържание от WebMD Ignite", "pl": "treść WebMD Ignite", "ro": "conținut WebMD Ignite"},
    "cuerpoNF_webmdComite": {"es": "contenido de WebMD Ignite revisado por su comité clínico", "en": "WebMD Ignite content reviewed by its clinical committee", "fr": "contenu de WebMD Ignite relu par son comité clinique", "de": "Inhalt von WebMD Ignite, von dessen klinischem Ausschuss geprüft", "it": "contenuto di WebMD Ignite revisionato dal suo comitato clinico", "nl": "inhoud van WebMD Ignite, beoordeeld door de eigen klinische commissie", "zh": "WebMD Ignite 的内容，经其临床委员会审核", "zht": "WebMD Ignite 的內容，經其臨床委員會審閱", "bg": "съдържание от WebMD Ignite, прегледано от клиничния му комитет", "pl": "treść WebMD Ignite zweryfikowana przez własną komisję kliniczną", "ro": "conținut WebMD Ignite revizuit de comitetul său clinic"},
    "cuerpoNF_liveup": {"es": "iniciativa del Gobierno de Australia", "en": "an Australian Government initiative", "fr": "initiative du gouvernement australien", "de": "Initiative der australischen Regierung", "it": "iniziativa del governo australiano", "nl": "initiatief van de Australische regering", "zh": "澳大利亚政府倡议", "zht": "澳洲政府倡議", "bg": "инициатива на австралийското правителство", "pl": "inicjatywa rządu Australii", "ro": "inițiativă a Guvernului Australiei"},
    "cuerpoNF_liveupFlexion": {"es": "PDF; flexión con las manos en la encimera", "en": "PDF; press-up with hands on the worktop", "fr": "PDF ; pompes, mains sur le plan de travail", "de": "PDF; Liegestütz an der Arbeitsplatte", "it": "PDF; piegamenti con le mani sul piano di lavoro", "nl": "PDF; opdrukken met de handen op het aanrecht", "zh": "PDF；扶台面俯卧撑", "zht": "PDF；扶檯面伏地挺身", "bg": "PDF; лицеви опори с ръце на плота", "pl": "PDF; pompki z rękami na blacie", "ro": "PDF; flotare cu mâinile pe blat"},
    "cuerpoNF_livewell": {"es": "NHS, servicio de podología de Plymouth", "en": "NHS, Plymouth podiatry service", "fr": "NHS, service de podologie de Plymouth", "de": "NHS, Podologie in Plymouth", "it": "NHS, servizio di podologia di Plymouth", "nl": "NHS, podologische dienst in Plymouth", "zh": "NHS，普利茅斯足病科服务", "zht": "NHS，普利茅斯足科服務", "bg": "NHS, служба по подиатрия в Плимут", "pl": "NHS, poradnia podologiczna w Plymouth", "ro": "NHS, serviciul de podologie din Plymouth"},
    "cuerpoNF_wolves": {"es": "Health Services at Wolves, fisioterapia musculoesquelética", "en": "Health Services at Wolves, musculoskeletal physiotherapy", "fr": "Health Services at Wolves, kinésithérapie musculosquelettique", "de": "Health Services at Wolves, muskuloskelettale Physiotherapie", "it": "Health Services at Wolves, fisioterapia muscoloscheletrica", "nl": "Health Services at Wolves, musculoskeletale fysiotherapie", "zh": "Health Services at Wolves，肌肉骨骼物理治疗", "zht": "Health Services at Wolves，肌肉骨骼物理治療", "bg": "Health Services at Wolves, мускулно-скелетна физиотерапия", "pl": "Health Services at Wolves, fizjoterapia układu mięśniowo-szkieletowego", "ro": "Health Services at Wolves, fizioterapie musculo-scheletică"},
    "cuerpoNF_newham": {"es": "PDF publicado por el ayuntamiento de Newham", "en": "PDF published by Newham Council", "fr": "PDF publié par la municipalité de Newham", "de": "PDF, veröffentlicht vom Bezirk Newham", "it": "PDF pubblicato dal comune di Newham", "nl": "PDF gepubliceerd door de gemeente Newham", "zh": "纽汉区政府发布的 PDF", "zht": "紐漢區政府發布的 PDF", "bg": "PDF, публикуван от общината на Нюъм", "pl": "PDF opublikowany przez gminę Newham", "ro": "PDF publicat de primăria din Newham"},
    "cuerpoNF_uruguay": {"es": "Uruguay", "en": "Uruguay", "fr": "Uruguay", "de": "Uruguay", "it": "Uruguay", "nl": "Uruguay", "zh": "乌拉圭", "zht": "烏拉圭", "bg": "Уругвай", "pl": "Urugwaj", "ro": "Uruguay"},
    "cuerpoNF_va": {"es": "Departamento de Asuntos de Veteranos de EE. UU., programa MOVE!", "en": "US Department of Veterans Affairs, MOVE! programme", "fr": "Département des Anciens Combattants des États-Unis, programme MOVE!", "de": "US-Ministerium für Veteranenangelegenheiten, Programm MOVE!", "it": "Dipartimento degli Affari dei Veterani degli Stati Uniti, programma MOVE!", "nl": "Amerikaans ministerie van Veteranenzaken, programma MOVE!", "zh": "美国退伍军人事务部 MOVE! 计划", "zht": "美國退伍軍人事務部 MOVE! 計畫", "bg": "Министерство по въпросите на ветераните на САЩ, програма MOVE!", "pl": "Departament Spraw Weteranów USA, program MOVE!", "ro": "Departamentul Afacerilor Veteranilor din SUA, programul MOVE!"},
    "cuerpoNF_guiaColorado": {"es": "guía completa de ejercicios publicada por la Guardia Nacional de Colorado", "en": "complete exercise guide published by the Colorado National Guard", "fr": "guide complet d’exercices publié par la Garde nationale du Colorado", "de": "vollständiger Übungsleitfaden, veröffentlicht von der Nationalgarde von Colorado", "it": "guida completa agli esercizi pubblicata dalla Guardia nazionale del Colorado", "nl": "volledige oefengids, gepubliceerd door de Nationale Garde van Colorado", "zh": "科罗拉多州国民警卫队发布的完整锻炼指南", "zht": "科羅拉多州國民兵發布的完整運動指南", "bg": "пълно ръководство с упражнения, публикувано от Националната гвардия на Колорадо", "pl": "pełny przewodnik po ćwiczeniach opublikowany przez Gwardię Narodową Kolorado", "ro": "ghid complet de exerciții publicat de Garda Națională din Colorado"},
    "cuerpoNF_ejercitoEEUU": {"es": "Ejército de EE. UU.", "en": "US Army", "fr": "Armée de terre des États-Unis", "de": "US Army", "it": "Esercito degli Stati Uniti", "nl": "Amerikaanse landmacht", "zh": "美国陆军", "zht": "美國陸軍", "bg": "Армията на САЩ", "pl": "Armia Stanów Zjednoczonych", "ro": "Armata SUA"},
    "cuerpoNF_misuri": {"es": "PDF alojado por la Universidad de Misuri", "en": "PDF hosted by the University of Missouri", "fr": "PDF hébergé par l’université du Missouri", "de": "PDF, bereitgestellt von der University of Missouri", "it": "PDF ospitato dall’Università del Missouri", "nl": "PDF gehost door de University of Missouri", "zh": "密苏里大学托管的 PDF", "zht": "密蘇里大學託管的 PDF", "bg": "PDF, хостван от Университета на Мисури", "pl": "PDF udostępniony przez Uniwersytet Missouri", "ro": "PDF găzduit de Universitatea din Missouri"},
    "cuerpoNF_clinicaFisio": {"es": "clínica de fisioterapia", "en": "physiotherapy clinic", "fr": "clinique de kinésithérapie", "de": "Physiotherapieklinik", "it": "clinica di fisioterapia", "nl": "fysiotherapiekliniek", "zh": "物理治疗诊所", "zht": "物理治療診所", "bg": "физиотерапевтична клиника", "pl": "klinika fizjoterapii", "ro": "clinică de fizioterapie"},
    "cuerpoNF_bibliotecaPacientes": {"es": "biblioteca para pacientes", "en": "patient library", "fr": "bibliothèque pour les patients", "de": "Patientenbibliothek", "it": "biblioteca per i pazienti", "nl": "patiëntenbibliotheek", "zh": "患者资料库", "zht": "病患資料庫", "bg": "библиотека за пациенти", "pl": "biblioteka dla pacjentów", "ro": "bibliotecă pentru pacienți"},
    "cuerpoNF_hojaConsejos": {"es": "hoja de consejos", "en": "advice sheet", "fr": "fiche de conseils", "de": "Merkblatt", "it": "scheda di consigli", "nl": "adviesblad", "zh": "建议单", "zht": "建議單", "bg": "листовка със съвети", "pl": "ulotka z poradami", "ro": "fișă cu sfaturi"},
    "cuerpoFuentesEj": {"es": "Fuentes", "en": "Sources", "fr": "Sources", "de": "Quellen", "it": "Fonti", "nl": "Bronnen", "zh": "来源", "zht": "來源", "bg": "Източници", "pl": "Źródła", "ro": "Surse"},
    "cuerpoNotaFuentesEj": {"es": "Los pasos están escritos con palabras propias a partir de estas fuentes. El nivel es orientativo: es el de la fuente cuando esta lo da y, si no, una estimación.", "en": "The steps are written in our own words from these sources. The level is a guide: it is the source’s own where one gives it, and an estimate otherwise.", "fr": "Les étapes sont rédigées avec nos propres mots à partir de ces sources. Le niveau est indicatif : c’est celui de la source quand elle l’indique, sinon une estimation.", "de": "Die Schritte sind auf Grundlage dieser Quellen in eigenen Worten geschrieben. Das Niveau ist ein Richtwert: Es stammt aus der Quelle, wenn diese es angibt, sonst ist es geschätzt.", "it": "I passaggi sono scritti con parole proprie a partire da queste fonti. Il livello è indicativo: è quello della fonte quando lo indica, altrimenti è una stima.", "nl": "De stappen zijn in eigen woorden geschreven op basis van deze bronnen. Het niveau is een richtlijn: het komt uit de bron als die het aangeeft, anders is het een schatting.", "zh": "步骤根据这些来源用自己的话写成。难度仅供参考：来源有标注时采用来源的难度，否则为估计。", "zht": "步驟依據這些來源以自己的話寫成。難度僅供參考：來源有標示時採用來源的難度，否則為估計。", "bg": "Стъпките са написани със собствени думи въз основа на тези източници. Нивото е ориентировъчно: взето е от източника, когато той го посочва, а иначе е приблизителна оценка.", "pl": "Kroki opisano własnymi słowami na podstawie tych źródeł. Poziom jest orientacyjny: pochodzi ze źródła, jeśli źródło go podaje, a w przeciwnym razie jest szacunkowy.", "ro": "Pașii sunt scriși cu cuvinte proprii pornind de la aceste surse. Nivelul este orientativ: este cel al sursei, când aceasta îl indică, iar altfel, o estimare."},
    "cuerpoCargandoEj": {"es": "Cargando los ejercicios…", "en": "Loading the exercises…", "fr": "Chargement des exercices…", "de": "Die Übungen werden geladen…", "it": "Caricamento degli esercizi…", "nl": "De oefeningen worden geladen…", "zh": "正在载入动作…", "zht": "正在載入動作…", "bg": "Упражненията се зареждат…", "pl": "Wczytywanie ćwiczeń…", "ro": "Se încarcă exercițiile…"},
    "cuerpoErrorEj": {"es": "No se han podido cargar los ejercicios.", "en": "The exercises could not be loaded.", "fr": "Impossible de charger les exercices.", "de": "Die Übungen konnten nicht geladen werden.", "it": "Impossibile caricare gli esercizi.", "nl": "De oefeningen konden niet worden geladen.", "zh": "无法载入动作。", "zht": "無法載入動作。", "bg": "Упражненията не можаха да се заредят.", "pl": "Nie udało się wczytać ćwiczeń.", "ro": "Exercițiile nu au putut fi încărcate."},
    "cuerpoReintentar": {"es": "Reintentar", "en": "Try again", "fr": "Réessayer", "de": "Erneut versuchen", "it": "Riprova", "nl": "Opnieuw proberen", "zh": "重试", "zht": "重試", "bg": "Опитай отново", "pl": "Spróbuj ponownie", "ro": "Încercați din nou"},
    "cuerpoEjOcultos": {"es": "Estos filtros dejan fuera {n} más: {filtros}.", "en": "These filters leave out {n} more: {filtros}.", "fr": "Ces filtres en masquent encore {n} : {filtros}.", "de": "Diese Filter blenden {n} weitere aus: {filtros}.", "it": "Questi filtri ne nascondono ancora {n}: {filtros}.", "nl": "Deze filters verbergen er nog {n}: {filtros}.", "zh": "这些筛选条件还隐藏了 {n} 个动作：{filtros}。", "zht": "這些篩選條件還隱藏了 {n} 個動作：{filtros}。", "bg": "Тези филтри скриват още {n}: {filtros}.", "pl": "Te filtry ukrywają jeszcze {n}: {filtros}.", "ro": "Aceste filtre mai ascund {n}: {filtros}."},
    "cuerpoEjQuitar": {"es": "Quitar los filtros", "en": "Clear the filters", "fr": "Retirer les filtres", "de": "Filter entfernen", "it": "Togliere i filtri", "nl": "Filters wissen", "zh": "清除筛选", "zht": "清除篩選", "bg": "Без филтри", "pl": "Bez filtrów", "ro": "Eliminați filtrele"},
    "cuerpoSinEjFiltro": {"es": "Ningún ejercicio con estos filtros.", "en": "No exercises match these filters.", "fr": "Aucun exercice ne correspond à ces filtres.", "de": "Keine Übung passt zu diesen Filtern.", "it": "Nessun esercizio con questi filtri.", "nl": "Geen oefeningen met deze filters.", "zh": "没有符合筛选条件的动作。", "zht": "沒有符合篩選條件的動作。", "bg": "Няма упражнения с тези филтри.", "pl": "Brak ćwiczeń dla tych filtrów.", "ro": "Niciun exercițiu cu aceste filtre."},
    "cuerpoVarianteDe": {"es": "Variante de {nombre}", "en": "Variation of {nombre}", "fr": "Variante de {nombre}", "de": "Variante von {nombre}", "it": "Variante di {nombre}", "nl": "Variant van {nombre}", "zh": "{nombre}的变体", "zht": "{nombre}的變化式", "bg": "Вариант на {nombre}", "pl": "Wariant: {nombre}", "ro": "Variantă a exercițiului {nombre}"},
    "cuerpoVariantes": {"es": "Variantes", "en": "Variations", "fr": "Variantes", "de": "Varianten", "it": "Varianti", "nl": "Varianten", "zh": "变体", "zht": "變化式", "bg": "Варианти", "pl": "Warianty", "ro": "Variante"},
    "cuerpoEjConVideo": {"es": "con vídeo", "en": "with video", "fr": "avec vidéo", "de": "mit Video", "it": "con video", "nl": "met video", "zh": "有视频", "zht": "有影片", "bg": "с видео", "pl": "z filmem", "ro": "cu video"},
    "cuerpoEjSoloVideo": {"es": "Solo con vídeo", "en": "With video only", "fr": "Avec vidéo uniquement", "de": "Nur mit Video", "it": "Solo con video", "nl": "Alleen met video", "zh": "仅显示有视频的", "zht": "僅顯示有影片的", "bg": "Само с видео", "pl": "Tylko z filmem", "ro": "Doar cu video"},
    "cuerpoEjVerVideo": {"es": "Ver el vídeo", "en": "Watch the video", "fr": "Voir la vidéo", "de": "Video ansehen", "it": "Vedi il video", "nl": "Bekijk de video", "zh": "观看视频", "zht": "觀看影片", "bg": "Виж видеото", "pl": "Zobacz film", "ro": "Vedeți videoclipul"},
    "cuerpoFichasPropias": {"es": "Fichas propias de Tenerife Go, comprobadas en las fuentes de cada ejercicio.", "en": "Written by Tenerife Go and checked against each exercise’s sources.", "fr": "Fiches rédigées par Tenerife Go et vérifiées dans les sources de chaque exercice.", "de": "Von Tenerife Go verfasst und anhand der Quellen jeder Übung geprüft.", "it": "Schede scritte da Tenerife Go e verificate sulle fonti di ogni esercizio.", "nl": "Geschreven door Tenerife Go en gecontroleerd aan de hand van de bronnen van elke oefening.", "zh": "由 Tenerife Go 编写，并已对照每个动作的来源核实。", "zht": "由 Tenerife Go 撰寫，並已對照每個動作的來源查核。", "bg": "Написани от Tenerife Go и проверени по източниците на всяко упражнение.", "pl": "Opracowane przez Tenerife Go i sprawdzone w źródłach każdego ćwiczenia.", "ro": "Fișe proprii Tenerife Go, verificate în sursele fiecărui exercițiu."},
    "cuerpoModoPreguntar": {"es": "Preguntar", "en": "Ask", "fr": "Demander", "de": "Fragen", "it": "Domande", "nl": "Vragen", "zh": "提问", "zht": "提問", "bg": "Въпроси", "pl": "Pytania", "ro": "Întrebați"},
    "cuerpoAsisTitulo": {"es": "Pregunte lo que quiera", "en": "Ask anything", "fr": "Posez votre question", "de": "Fragen Sie, was Sie möchten", "it": "Chieda pure", "nl": "Stel uw vraag", "zh": "随时提问", "zht": "隨時提問", "bg": "Попитайте каквото желаете", "pl": "Proszę pytać", "ro": "Întrebați ce doriți"},
    "cuerpoAsisLema": {"es": "Sobre entrenar, comer, descansar y hacer deporte en Tenerife. Respuestas escritas de antemano, con sus fuentes; no sustituyen a un profesional.", "en": "About training, eating, resting and doing sport in Tenerife. Pre-written answers with their sources; they do not replace a professional.", "fr": "Sur l’entraînement, l’alimentation, le repos et le sport à Tenerife. Des réponses rédigées à l’avance, avec leurs sources ; elles ne remplacent pas un professionnel.", "de": "Zu Training, Ernährung, Erholung und Sport auf Teneriffa. Vorab verfasste Antworten mit Quellen; sie ersetzen keine Fachperson.", "it": "Su allenamento, alimentazione, riposo e sport a Tenerife. Risposte scritte in anticipo, con le fonti; non sostituiscono un professionista.", "nl": "Over trainen, eten, rusten en sporten op Tenerife. Vooraf geschreven antwoorden met bronnen; ze vervangen geen professional.", "zh": "关于训练、饮食、休息和在特内里费运动。回答均提前写好并附来源，不能替代专业人士。", "zht": "關於訓練、飲食、休息和在特內里費運動。回答均事先寫好並附來源，不能取代專業人士。", "bg": "За тренировки, хранене, почивка и спорт на Тенерифе. Предварително написани отговори с източници; не заместват специалист.", "pl": "O treningu, jedzeniu, odpoczynku i sporcie na Teneryfie. Odpowiedzi napisane wcześniej, ze źródłami; nie zastępują specjalisty.", "ro": "Despre antrenament, alimentație, odihnă și sport în Tenerife. Răspunsuri scrise dinainte, cu sursele lor; nu înlocuiesc un profesionist."},
    "cuerpoAsisSugeridas": {"es": "Preguntas sugeridas", "en": "Suggested questions", "fr": "Questions suggérées", "de": "Vorgeschlagene Fragen", "it": "Domande suggerite", "nl": "Voorgestelde vragen", "zh": "推荐问题", "zht": "推薦問題", "bg": "Предложени въпроси", "pl": "Proponowane pytania", "ro": "Întrebări sugerate"},
    "cuerpoAsisPregunta": {"es": "Su pregunta", "en": "Your question", "fr": "Votre question", "de": "Ihre Frage", "it": "La sua domanda", "nl": "Uw vraag", "zh": "您的问题", "zht": "您的問題", "bg": "Вашият въпрос", "pl": "Pytanie", "ro": "Întrebarea dumneavoastră"},
    "cuerpoAsisEscriba": {"es": "Escriba su pregunta…", "en": "Type your question…", "fr": "Écrivez votre question…", "de": "Schreiben Sie Ihre Frage…", "it": "Scriva la sua domanda…", "nl": "Typ uw vraag…", "zh": "请输入问题…", "zht": "請輸入問題…", "bg": "Напишете въпроса си…", "pl": "Proszę wpisać pytanie…", "ro": "Scrieți întrebarea…"},
    "cuerpoAsisEnviar": {"es": "Enviar", "en": "Send", "fr": "Envoyer", "de": "Senden", "it": "Invia", "nl": "Verstuur", "zh": "发送", "zht": "傳送", "bg": "Изпрати", "pl": "Wyślij", "ro": "Trimiteți"},
    "cuerpoAsisPie": {"es": "Lo que escribe no se guarda ni se envía a ningún sitio: la respuesta se busca en este dispositivo.", "en": "What you type is not saved or sent anywhere: the answer is looked up on this device.", "fr": "Ce que vous écrivez n’est ni enregistré ni envoyé : la réponse est cherchée sur cet appareil.", "de": "Was Sie schreiben, wird weder gespeichert noch gesendet: Die Antwort wird auf diesem Gerät gesucht.", "it": "Quello che scrive non viene salvato né inviato: la risposta si cerca su questo dispositivo.", "nl": "Wat u typt wordt niet opgeslagen of verzonden: het antwoord wordt op dit apparaat opgezocht.", "zh": "您输入的内容不会被保存，也不会发送到任何地方：答案在本设备上查找。", "zht": "您輸入的內容不會被儲存，也不會傳送到任何地方：答案在此裝置上查找。", "bg": "Написаното не се запазва и не се изпраща никъде: отговорът се търси на това устройство.", "pl": "Wpisany tekst nie jest nigdzie zapisywany ani wysyłany: odpowiedź jest wyszukiwana na tym urządzeniu.", "ro": "Ce scrieți nu se salvează și nu se trimite nicăieri: răspunsul se caută pe acest dispozitiv."},
    "cuerpoAsisCargando": {"es": "Preparando las respuestas…", "en": "Loading the answers…", "fr": "Chargement des réponses…", "de": "Antworten werden geladen…", "it": "Caricamento delle risposte…", "nl": "Antwoorden laden…", "zh": "正在加载回答…", "zht": "正在載入回答…", "bg": "Зареждане на отговорите…", "pl": "Wczytywanie odpowiedzi…", "ro": "Se pregătesc răspunsurile…"},
    "cuerpoAsisError": {"es": "No se han podido cargar las respuestas. Hace falta conexión la primera vez.", "en": "The answers could not be loaded. A connection is needed the first time.", "fr": "Impossible de charger les réponses. Une connexion est nécessaire la première fois.", "de": "Die Antworten konnten nicht geladen werden. Beim ersten Mal ist eine Verbindung nötig.", "it": "Non è stato possibile caricare le risposte. La prima volta serve una connessione.", "nl": "De antwoorden konden niet worden geladen. De eerste keer is een verbinding nodig.", "zh": "无法加载回答。首次使用需要联网。", "zht": "無法載入回答。首次使用需要連線。", "bg": "Отговорите не можаха да се заредят. Първия път е нужна връзка.", "pl": "Nie udało się wczytać odpowiedzi. Za pierwszym razem potrzebne jest połączenie.", "ro": "Răspunsurile nu au putut fi încărcate. Prima dată este nevoie de conexiune."},
    "cuerpoAsisNoSe": {"es": "No tengo una respuesta para eso. Puedo responder sobre entrenar, comer, descansar, el deporte en Tenerife y cuándo consultar.", "en": "I don’t have an answer for that. I can answer about training, eating, resting, sport in Tenerife and when to see a professional.", "fr": "Je n’ai pas de réponse à cela. Je peux répondre sur l’entraînement, l’alimentation, le repos, le sport à Tenerife et quand consulter.", "de": "Dazu habe ich keine Antwort. Ich kann zu Training, Ernährung, Erholung, Sport auf Teneriffa und dazu antworten, wann Sie eine Fachperson aufsuchen sollten.", "it": "Non ho una risposta per questo. Posso rispondere su allenamento, alimentazione, riposo, sport a Tenerife e quando rivolgersi a un professionista.", "nl": "Daar heb ik geen antwoord op. Ik kan antwoorden over trainen, eten, rusten, sport op Tenerife en wanneer u een professional moet raadplegen.", "zh": "我没有这个问题的答案。我可以回答关于训练、饮食、休息、在特内里费运动，以及何时就医的问题。", "zht": "我沒有這個問題的答案。我可以回答關於訓練、飲食、休息、在特內里費運動，以及何時就醫的問題。", "bg": "Нямам отговор на това. Мога да отговарям за тренировки, хранене, почивка, спорт на Тенерифе и кога да потърсите специалист.", "pl": "Nie mam na to odpowiedzi. Mogę odpowiadać o treningu, jedzeniu, odpoczynku, sporcie na Teneryfie i o tym, kiedy zgłosić się do specjalisty.", "ro": "Nu am un răspuns pentru asta. Pot răspunde despre antrenament, alimentație, odihnă, sport în Tenerife și când e cazul să consultați un specialist."},
    "cuerpoAsisQuiza": {"es": "¿Quería preguntar esto?", "en": "Did you mean one of these?", "fr": "Vouliez-vous demander ceci ?", "de": "Meinten Sie eine dieser Fragen?", "it": "Intendeva una di queste?", "nl": "Bedoelde u een van deze?", "zh": "您是想问这个吗？", "zht": "您是想問這個嗎？", "bg": "Това ли искахте да попитате?", "pl": "Czy chodziło o jedno z tych pytań?", "ro": "Ați vrut să întrebați asta?"},
    "cuerpoAsisTambien": {"es": "También le puede interesar", "en": "You may also want to know", "fr": "Cela peut aussi vous intéresser", "de": "Das könnte Sie auch interessieren", "it": "Potrebbe interessarle anche", "nl": "Misschien ook interessant", "zh": "您可能还想了解", "zht": "您可能還想了解", "bg": "Може да ви интересува и", "pl": "Warto też przeczytać", "ro": "V-ar putea interesa și"},
    "cuerpoAsisFuentes": {"es": "{n} fuente|{n} fuentes", "en": "{n} source|{n} sources", "fr": "{n} source|{n} sources", "de": "{n} Quelle|{n} Quellen", "it": "{n} fonte|{n} fonti", "nl": "{n} bron|{n} bronnen", "zh": "{n} 个来源", "zht": "{n} 個來源", "bg": "{n} източник|{n} източника", "pl": "{n} źródło|{n} źródła|{n} źródeł", "ro": "{n} sursă|{n} surse|{n} de surse"},
    "cuerpoAsisLeido": {"es": "Lo que dice la fuente", "en": "What the source says", "fr": "Ce que dit la source", "de": "Was die Quelle sagt", "it": "Cosa dice la fonte", "nl": "Wat de bron zegt", "zh": "来源原文", "zht": "來源原文", "bg": "Какво казва източникът", "pl": "Co mówi źródło", "ro": "Ce spune sursa"},
    "cuerpoAsisCert_alta": {"es": "Certeza alta", "en": "High certainty", "fr": "Certitude élevée", "de": "Hohe Sicherheit", "it": "Certezza alta", "nl": "Hoge zekerheid", "zh": "确定性高", "zht": "確定性高", "bg": "Висока сигурност", "pl": "Wysoka pewność", "ro": "Certitudine ridicată"},
    "cuerpoAsisCert_moderada": {"es": "Certeza moderada", "en": "Moderate certainty", "fr": "Certitude modérée", "de": "Mittlere Sicherheit", "it": "Certezza moderata", "nl": "Matige zekerheid", "zh": "确定性中等", "zht": "確定性中等", "bg": "Умерена сигурност", "pl": "Umiarkowana pewność", "ro": "Certitudine moderată"},
    "cuerpoAsisCert_baja": {"es": "Certeza baja", "en": "Low certainty", "fr": "Certitude faible", "de": "Geringe Sicherheit", "it": "Certezza bassa", "nl": "Lage zekerheid", "zh": "确定性低", "zht": "確定性低", "bg": "Ниска сигурност", "pl": "Niska pewność", "ro": "Certitudine scăzută"},
    "cuerpoAsisCertAyuda": {"es": "Alta: guía oficial o metaanálisis. Moderada: consenso de expertos o pocos estudios. Baja: un estudio o evidencia indirecta.", "en": "High: official guideline or meta-analysis. Moderate: expert consensus or few studies. Low: a single study or indirect evidence.", "fr": "Élevée : recommandation officielle ou méta-analyse. Modérée : consensus d’experts ou peu d’études. Faible : une seule étude ou preuves indirectes.", "de": "Hoch: offizielle Leitlinie oder Metaanalyse. Mittel: Expertenkonsens oder wenige Studien. Gering: eine einzelne Studie oder indirekte Belege.", "it": "Alta: linea guida ufficiale o metanalisi. Moderata: consenso di esperti o pochi studi. Bassa: un solo studio o prove indirette.", "nl": "Hoog: officiële richtlijn of meta-analyse. Matig: consensus van experts of weinig studies. Laag: één studie of indirect bewijs.", "zh": "高：官方指南或荟萃分析。中等：专家共识或少量研究。低：单项研究或间接证据。", "zht": "高：官方指引或統合分析。中等：專家共識或少量研究。低：單一研究或間接證據。", "bg": "Висока: официално ръководство или метаанализ. Умерена: експертен консенсус или малко проучвания. Ниска: едно проучване или косвени данни.", "pl": "Wysoka: oficjalne wytyczne lub metaanaliza. Umiarkowana: konsensus ekspertów lub nieliczne badania. Niska: pojedyncze badanie lub dowody pośrednie.", "ro": "Ridicată: ghid oficial sau metaanaliză. Moderată: consens al experților sau puține studii. Scăzută: un singur studiu sau dovezi indirecte."},
    "cuerpoAsisConsultar": {"es": "Cuándo consultar", "en": "When to seek help", "fr": "Quand consulter", "de": "Wann Sie Hilfe suchen sollten", "it": "Quando rivolgersi a un professionista", "nl": "Wanneer hulp zoeken", "zh": "何时就医", "zht": "何時就醫", "bg": "Кога да потърсите помощ", "pl": "Kiedy szukać pomocy", "ro": "Când să consultați un specialist"},
    "cuerpoAsisUrgencia": {"es": "Esto puede ser una urgencia", "en": "This may be an emergency", "fr": "Cela peut être une urgence", "de": "Das kann ein Notfall sein", "it": "Potrebbe essere un’emergenza", "nl": "Dit kan een noodgeval zijn", "zh": "这可能是紧急情况", "zht": "這可能是緊急情況", "bg": "Това може да е спешен случай", "pl": "To może być nagły wypadek", "ro": "Aceasta poate fi o urgență"},
    "cuerpoAsisLlamar": {"es": "Llamar al {n}", "en": "Call {n}", "fr": "Appeler le {n}", "de": "{n} anrufen", "it": "Chiama il {n}", "nl": "Bel {n}", "zh": "拨打 {n}", "zht": "撥打 {n}", "bg": "Обадете се на {n}", "pl": "Zadzwoń pod {n}", "ro": "Sunați la {n}"},
    "cuerpoAsisSos": {"es": "Abrir la guía SOS", "en": "Open the SOS guide", "fr": "Ouvrir le guide SOS", "de": "SOS-Anleitung öffnen", "it": "Apri la guida SOS", "nl": "SOS-gids openen", "zh": "打开 SOS 指南", "zht": "開啟 SOS 指南", "bg": "Отвори SOS ръководството", "pl": "Otwórz przewodnik SOS", "ro": "Deschideți ghidul SOS"},
    "cuerpoAsisVerGrupo": {"es": "Ver {grupo}", "en": "See {grupo}", "fr": "Voir {grupo}", "de": "{grupo} ansehen", "it": "Vedi {grupo}", "nl": "Bekijk {grupo}", "zh": "查看{grupo}", "zht": "查看{grupo}", "bg": "Виж {grupo}", "pl": "Zobacz: {grupo}", "ro": "Vedeți {grupo}"},
    "cuerpoAsisVerEj": {"es": "Ver el ejercicio", "en": "See the exercise", "fr": "Voir l’exercice", "de": "Übung ansehen", "it": "Vedi l’esercizio", "nl": "Bekijk de oefening", "zh": "查看动作", "zht": "查看動作", "bg": "Виж упражнението", "pl": "Zobacz ćwiczenie", "ro": "Vedeți exercițiul"},
    "cuerpoAsisVerAspecto": {"es": "Cambiar el aspecto", "en": "Change the look", "fr": "Changer l’apparence", "de": "Aussehen ändern", "it": "Cambia l’aspetto", "nl": "Uiterlijk aanpassen", "zh": "更改外观", "zht": "更改外觀", "bg": "Промени външния вид", "pl": "Zmień wygląd", "ro": "Schimbați aspectul"},
    "cuerpoAsisVerMusculos": {"es": "Ver los músculos", "en": "See the muscles", "fr": "Voir les muscles", "de": "Muskeln ansehen", "it": "Vedi i muscoli", "nl": "Bekijk de spieren", "zh": "查看肌肉", "zht": "查看肌肉", "bg": "Виж мускулите", "pl": "Zobacz mięśnie", "ro": "Vedeți mușchii"},
    "cuerpoAsisRevisado": {"es": "Redactado con ayuda de IA y comprobado con las fuentes citadas. Sin revisión profesional.", "en": "Written with AI assistance and checked against the cited sources. No professional review.", "fr": "Rédigé avec l’aide de l’IA et vérifié avec les sources citées. Sans relecture professionnelle.", "de": "Mit KI-Unterstützung verfasst und anhand der genannten Quellen überprüft. Ohne fachliche Prüfung.", "it": "Redatto con l’aiuto dell’IA e verificato con le fonti citate. Senza revisione professionale.", "nl": "Geschreven met hulp van AI en gecontroleerd aan de hand van de genoemde bronnen. Zonder professionele controle.", "zh": "在人工智能辅助下撰写，并已根据所引来源核对。未经专业审核。", "zht": "在人工智慧輔助下撰寫，並已根據所引來源查核。未經專業審核。", "bg": "Написано с помощта на ИИ и сверено с цитираните източници. Без професионална проверка.", "pl": "Napisane z pomocą AI i sprawdzone z cytowanymi źródłami. Bez weryfikacji specjalisty.", "ro": "Redactat cu ajutorul IA și verificat cu sursele citate. Fără revizuire profesională."},
    "cuerpoAsisVaciar": {"es": "Borrar la conversación", "en": "Clear the conversation", "fr": "Effacer la conversation", "de": "Unterhaltung löschen", "it": "Cancella la conversazione", "nl": "Gesprek wissen", "zh": "清空对话", "zht": "清空對話", "bg": "Изчисти разговора", "pl": "Wyczyść rozmowę", "ro": "Ștergeți conversația"},
    "cuerpoAsisHola": {"es": "Hola. ¿En qué puedo ayudarle? Pruebe con una de estas preguntas o escriba la suya.", "en": "Hello. How can I help? Try one of these questions or type your own.", "fr": "Bonjour. Que puis-je faire pour vous ? Essayez l’une de ces questions ou écrivez la vôtre.", "de": "Hallo. Wie kann ich helfen? Probieren Sie eine dieser Fragen oder schreiben Sie Ihre eigene.", "it": "Salve. Come posso aiutarla? Provi una di queste domande o scriva la sua.", "nl": "Hallo. Waarmee kan ik helpen? Probeer een van deze vragen of typ uw eigen vraag.", "zh": "您好。有什么可以帮您？试试下面的问题，或输入您自己的问题。", "zht": "您好。有什麼可以幫您？試試下面的問題，或輸入您自己的問題。", "bg": "Здравейте. С какво мога да помогна? Опитайте някой от тези въпроси или напишете свой.", "pl": "Dzień dobry. W czym mogę pomóc? Proszę wybrać jedno z tych pytań albo wpisać własne.", "ro": "Bună ziua. Cu ce vă pot ajuta? Încercați una dintre aceste întrebări sau scrieți-o pe a dumneavoastră."},
    "cuerpoAsisPregChip": {"es": "Preguntar: {q}", "en": "Ask: {q}", "fr": "Demander : {q}", "de": "Fragen: {q}", "it": "Domanda: {q}", "nl": "Vraag: {q}", "zh": "提问：{q}", "zht": "提問：{q}", "bg": "Въпрос: {q}", "pl": "Pytanie: {q}", "ro": "Întrebați: {q}"},
    "cuerpoAsisResumen": {"es": "Fuente leída en la investigación del 24 de octubre de 2026; no se guardó una cita literal.", "en": "Source read during the research of 24 October 2026; no verbatim quote was kept.", "fr": "Source lue lors de la recherche du 24 octobre 2026 ; aucune citation littérale n’a été conservée.", "de": "Quelle bei der Recherche vom 24. Oktober 2026 gelesen; ein wörtliches Zitat wurde nicht festgehalten.", "it": "Fonte letta durante la ricerca del 24 ottobre 2026; non è stata conservata una citazione letterale.", "nl": "Bron gelezen tijdens het onderzoek van 24 oktober 2026; er is geen letterlijk citaat bewaard.", "zh": "来源已在 2026 年 10 月 24 日的研究中阅读；未保存原文引用。", "zht": "來源已在 2026 年 10 月 24 日的研究中閱讀；未保存原文引用。", "bg": "Източникът е прочетен при проучването от 24 октомври 2026 г.; не е запазен буквален цитат.", "pl": "Źródło przeczytane podczas badań z 24 października 2026 r.; dosłowny cytat nie został zachowany.", "ro": "Sursă citită în cercetarea din 24 octombrie 2026; nu s-a păstrat un citat literal."},
    "cuerpoDepTitulo": {"es": "Su deporte", "en": "Your sport", "fr": "Votre sport", "de": "Ihr Sport", "it": "Sport", "nl": "Uw sport", "zh": "我的运动", "zht": "我的運動", "bg": "Вашият спорт", "pl": "Sport", "ro": "Sportul dumneavoastră"},
    "cuerpoDepLema": {"es": "Elija el que practica: el personaje marcará los grupos que más le sirven y verá qué dicen los estudios.", "en": "Choose the one you do: the figure will mark the muscle groups that help most, and you will see what the studies say.", "fr": "Choisissez celui que vous pratiquez : le personnage indiquera les groupes les plus utiles et vous verrez ce que disent les études.", "de": "Wählen Sie Ihren Sport: Die Figur markiert die Muskelgruppen, die am meisten helfen, und Sie sehen, was die Studien sagen.", "it": "Scelga quello che pratica: il personaggio indicherà i gruppi più utili e vedrà che cosa dicono gli studi.", "nl": "Kies de sport die u beoefent: het figuur markeert de spiergroepen die het meest helpen en u ziet wat de studies zeggen.", "zh": "请选择您从事的运动：人物会标出最有帮助的肌群，并显示研究结论。", "zht": "請選擇您從事的運動：人物會標出最有幫助的肌群，並顯示研究結論。", "bg": "Изберете спорта, който практикувате: героят ще отбележи най-полезните мускулни групи и ще видите какво казват проучванията.", "pl": "Proszę wybrać uprawiany sport: postać zaznaczy najbardziej przydatne grupy mięśni, a poniżej pojawi się, co mówią badania.", "ro": "Alegeți-l pe cel pe care îl practicați: personajul va marca grupele care vă ajută cel mai mult și veți vedea ce spun studiile."},
    "cuerpoDepNinguno": {"es": "Ninguno", "en": "None", "fr": "Aucun", "de": "Keiner", "it": "Nessuno", "nl": "Geen", "zh": "无", "zht": "無", "bg": "Нито един", "pl": "Żaden", "ro": "Niciunul"},
    "cuerpoDep_senderismo": {"es": "Senderismo y caminar", "en": "Hiking and walking", "fr": "Randonnée et marche", "de": "Wandern und Gehen", "it": "Escursionismo e camminata", "nl": "Wandelen en bergwandelen", "zh": "徒步和步行", "zht": "健行和步行", "bg": "Планински преходи и ходене", "pl": "Wędrówki i spacery", "ro": "Drumeții și mers pe jos"},
    "cuerpoDep_mar": {"es": "Natación y mar", "en": "Swimming and the sea", "fr": "Natation et mer", "de": "Schwimmen und Meer", "it": "Nuoto e mare", "nl": "Zwemmen en zee", "zh": "游泳和大海", "zht": "游泳和大海", "bg": "Плуване и море", "pl": "Pływanie i morze", "ro": "Înot și mare"},
    "cuerpoDep_carrera": {"es": "Carrera y trail", "en": "Running and trail running", "fr": "Course à pied et trail", "de": "Laufen und Trailrunning", "it": "Corsa e trail", "nl": "Hardlopen en trailrunning", "zh": "跑步和越野跑", "zht": "跑步和越野跑", "bg": "Бягане и трейл", "pl": "Bieganie i biegi górskie", "ro": "Alergare și trail"},
    "cuerpoDep_ciclismo": {"es": "Ciclismo de carretera", "en": "Road cycling", "fr": "Cyclisme sur route", "de": "Rennradfahren", "it": "Ciclismo su strada", "nl": "Wielrennen", "zh": "公路自行车", "zht": "公路自行車", "bg": "Шосейно колоездене", "pl": "Kolarstwo szosowe", "ro": "Ciclism pe șosea"},
    "cuerpoDep_surf": {"es": "Surf y pádel surf", "en": "Surfing and SUP", "fr": "Surf et stand-up paddle", "de": "Surfen und Stand-up-Paddling", "it": "Surf e SUP", "nl": "Surfen en suppen", "zh": "冲浪和桨板", "zht": "衝浪和立槳", "bg": "Сърф и SUP", "pl": "Surfing i SUP", "ro": "Surf și stand-up paddle"},
    "cuerpoDep_buceo": {"es": "Buceo", "en": "Scuba diving", "fr": "Plongée", "de": "Tauchen", "it": "Immersioni", "nl": "Duiken", "zh": "潜水", "zht": "潛水", "bg": "Гмуркане", "pl": "Nurkowanie", "ro": "Scufundări"},
    "cuerpoDep_golf": {"es": "Golf", "en": "Golf", "fr": "Golf", "de": "Golf", "it": "Golf", "nl": "Golf", "zh": "高尔夫", "zht": "高爾夫", "bg": "Голф", "pl": "Golf", "ro": "Golf"},
    "cuerpoDep_windsurf": {"es": "Windsurf y kitesurf", "en": "Windsurfing and kitesurfing", "fr": "Planche à voile et kitesurf", "de": "Windsurfen und Kitesurfen", "it": "Windsurf e kitesurf", "nl": "Windsurfen en kitesurfen", "zh": "帆板和风筝冲浪", "zht": "風帆衝浪和風箏衝浪", "bg": "Уиндсърф и кайтсърф", "pl": "Windsurfing i kitesurfing", "ro": "Windsurfing și kitesurfing"},
    "cuerpoDep_padel": {"es": "Pádel", "en": "Padel", "fr": "Padel", "de": "Padel", "it": "Padel", "nl": "Padel", "zh": "板式网球", "zht": "板式網球", "bg": "Падел", "pl": "Padel", "ro": "Padel"},
    "cuerpoDep_escalada": {"es": "Escalada", "en": "Climbing", "fr": "Escalade", "de": "Klettern", "it": "Arrampicata", "nl": "Klimmen", "zh": "攀岩", "zht": "攀岩", "bg": "Катерене", "pl": "Wspinaczka", "ro": "Escaladă"},
    "cuerpoDep_lucha": {"es": "Lucha canaria", "en": "Canarian wrestling", "fr": "Lutte canarienne", "de": "Kanarisches Ringen", "it": "Lotta canaria", "nl": "Canarisch worstelen", "zh": "加那利摔跤", "zht": "加那利摔跤", "bg": "Канарска борба", "pl": "Zapasy kanaryjskie", "ro": "Lupte canariene"},
    "cuerpoDep_gimnasio": {"es": "Gimnasio", "en": "Gym", "fr": "Musculation en salle", "de": "Fitnessstudio", "it": "Palestra", "nl": "Fitness", "zh": "健身房训练", "zht": "健身房訓練", "bg": "Фитнес", "pl": "Siłownia", "ro": "Antrenament la sală"},
    "cuerpoDep_calistenia": {"es": "Calistenia", "en": "Calisthenics", "fr": "Callisthénie", "de": "Calisthenics", "it": "Calisthenics", "nl": "Calisthenics", "zh": "自重训练", "zht": "自重訓練", "bg": "Калистеника", "pl": "Kalistenika", "ro": "Calistenie"},
    "cuerpoDep_boxeo": {"es": "Boxeo y kickboxing", "en": "Boxing and kickboxing", "fr": "Boxe et kickboxing", "de": "Boxen und Kickboxen", "it": "Boxe e kickboxing", "nl": "Boksen en kickboksen", "zh": "拳击和踢拳", "zht": "拳擊和踢拳", "bg": "Бокс и кикбокс", "pl": "Boks i kickboxing", "ro": "Box și kickbox"},
    "cuerpoDep_jiujitsu": {"es": "Jiu-jitsu, judo y lucha", "en": "Jiu-jitsu, judo and wrestling", "fr": "Jiu-jitsu, judo et lutte", "de": "Jiu-Jitsu, Judo und Ringen", "it": "Jiu-jitsu, judo e lotta", "nl": "Jiujitsu, judo en worstelen", "zh": "柔术、柔道和摔跤", "zht": "柔術、柔道和摔跤", "bg": "Джиу-джицу, джудо и борба", "pl": "Jiu-jitsu, judo i zapasy", "ro": "Jiu-jitsu, judo și lupte"},
    "cuerpoDep_karate": {"es": "Karate y taekwondo", "en": "Karate and taekwondo", "fr": "Karaté et taekwondo", "de": "Karate und Taekwondo", "it": "Karate e taekwondo", "nl": "Karate en taekwondo", "zh": "空手道和跆拳道", "zht": "空手道和跆拳道", "bg": "Карате и таекуондо", "pl": "Karate i taekwondo", "ro": "Karate și taekwondo"},
    "cuerpoDep_yoga": {"es": "Yoga y Pilates", "en": "Yoga and Pilates", "fr": "Yoga et Pilates", "de": "Yoga und Pilates", "it": "Yoga e Pilates", "nl": "Yoga en Pilates", "zh": "瑜伽和普拉提", "zht": "瑜伽和皮拉提斯", "bg": "Йога и пилатес", "pl": "Joga i Pilates", "ro": "Yoga și Pilates"},
    "cuerpoDep_funcional": {"es": "Entrenamiento funcional", "en": "Functional training", "fr": "Entraînement fonctionnel", "de": "Funktionelles Training", "it": "Allenamento funzionale", "nl": "Functionele training", "zh": "功能性训练", "zht": "功能性訓練", "bg": "Функционална тренировка", "pl": "Trening funkcjonalny", "ro": "Antrenament funcțional"},
    "cuerpoDepGrupo_aire": {"es": "Al aire libre", "en": "Outdoors", "fr": "En plein air", "de": "Im Freien", "it": "All’aperto", "nl": "Buiten", "zh": "户外", "zht": "戶外", "bg": "На открито", "pl": "Na świeżym powietrzu", "ro": "În aer liber"},
    "cuerpoDepGrupo_agua": {"es": "En el agua", "en": "In the water", "fr": "Dans l’eau", "de": "Im Wasser", "it": "In acqua", "nl": "In het water", "zh": "水上", "zht": "水上", "bg": "Във водата", "pl": "W wodzie", "ro": "În apă"},
    "cuerpoDepGrupo_raqueta": {"es": "Deportes de raqueta", "en": "Racket sports", "fr": "Sports de raquette", "de": "Schlägersportarten", "it": "Sport di racchetta", "nl": "Racketsporten", "zh": "球拍运动", "zht": "球拍運動", "bg": "Спортове с ракета", "pl": "Sporty rakietowe", "ro": "Sporturi cu rachetă"},
    "cuerpoDepGrupo_fuerza": {"es": "Fuerza", "en": "Strength", "fr": "Force", "de": "Kraft", "it": "Forza", "nl": "Kracht", "zh": "力量", "zht": "力量", "bg": "Сила", "pl": "Siła", "ro": "Forță"},
    "cuerpoDepGrupo_combate": {"es": "Deportes de combate", "en": "Combat sports", "fr": "Sports de combat", "de": "Kampfsport", "it": "Sport da combattimento", "nl": "Vechtsporten", "zh": "格斗运动", "zht": "格鬥運動", "bg": "Бойни спортове", "pl": "Sporty walki", "ro": "Sporturi de luptă"},
    "cuerpoDepGrupo_sala": {"es": "Clases en sala", "en": "Studio classes", "fr": "Cours en salle", "de": "Kurse im Studio", "it": "Corsi in sala", "nl": "Lessen in de studio", "zh": "室内课程", "zht": "室內課程", "bg": "Занимания в зала", "pl": "Zajęcia w sali", "ro": "Cursuri în sală"},
    "cuerpoDep_baloncesto": {"es": "Baloncesto y voleibol", "en": "Basketball and volleyball", "fr": "Basket-ball et volley-ball", "de": "Basketball und Volleyball", "it": "Pallacanestro e pallavolo", "nl": "Basketbal en volleybal", "zh": "篮球和排球", "zht": "籃球和排球", "bg": "Баскетбол и волейбол", "pl": "Koszykówka i siatkówka", "ro": "Baschet și volei"},
    "cuerpoDep_futsal": {"es": "Fútbol sala y balonmano", "en": "Futsal and handball", "fr": "Futsal et handball", "de": "Futsal und Handball", "it": "Futsal e pallamano", "nl": "Zaalvoetbal en handbal", "zh": "五人制足球和手球", "zht": "五人制足球和手球", "bg": "Футзал и хандбал", "pl": "Futsal i piłka ręczna", "ro": "Futsal și handbal"},
    "cuerpoDep_squash": {"es": "Squash, bádminton y tenis de mesa", "en": "Squash, badminton and table tennis", "fr": "Squash, badminton et tennis de table", "de": "Squash, Badminton und Tischtennis", "it": "Squash, badminton e tennistavolo", "nl": "Squash, badminton en tafeltennis", "zh": "壁球、羽毛球和乒乓球", "zht": "壁球、羽球和桌球", "bg": "Скуош, бадминтон и тенис на маса", "pl": "Squash, badminton i tenis stołowy", "ro": "Squash, badminton și tenis de masă"},
    "cuerpoDep_baile": {"es": "Baile y Zumba", "en": "Dance and Zumba", "fr": "Danse et Zumba", "de": "Tanz und Zumba", "it": "Ballo e Zumba", "nl": "Dans en Zumba", "zh": "舞蹈和尊巴", "zht": "舞蹈和尊巴", "bg": "Танци и зумба", "pl": "Taniec i Zumba", "ro": "Dans și Zumba"},
    "cuerpoDepGrupo_equipo": {"es": "Deportes de equipo", "en": "Team sports", "fr": "Sports collectifs", "de": "Mannschaftssport", "it": "Sport di squadra", "nl": "Teamsporten", "zh": "团队运动", "zht": "團隊運動", "bg": "Отборни спортове", "pl": "Sporty drużynowe", "ro": "Sporturi de echipă"},
    "cuerpoDep_otro": {"es": "Otro deporte", "en": "Another sport", "fr": "Autre sport", "de": "Andere Sportart", "it": "Altro sport", "nl": "Andere sport", "zh": "其他运动", "zht": "其他運動", "bg": "Друг спорт", "pl": "Inny sport", "ro": "Alt sport"},
    "cuerpoDepCargando": {"es": "Cargando la ficha del deporte…", "en": "Loading the sport guide…", "fr": "Chargement de la fiche du sport…", "de": "Sportinformationen werden geladen …", "it": "Caricamento della scheda dello sport…", "nl": "Sportinformatie laden…", "zh": "正在加载运动说明…", "zht": "正在載入運動說明…", "bg": "Зареждане на информацията за спорта…", "pl": "Wczytywanie informacji o sporcie…", "ro": "Se încarcă fișa sportului…"},
    "cuerpoDepError": {"es": "No se ha podido cargar la ficha. Compruebe la conexión e inténtelo de nuevo.", "en": "The guide could not be loaded. Check your connection and try again.", "fr": "Impossible de charger la fiche. Vérifiez la connexion et réessayez.", "de": "Die Informationen konnten nicht geladen werden. Prüfen Sie die Verbindung und versuchen Sie es erneut.", "it": "Impossibile caricare la scheda. Controlli la connessione e riprovi.", "nl": "De informatie kon niet worden geladen. Controleer de verbinding en probeer het opnieuw.", "zh": "无法加载说明。请检查网络连接后重试。", "zht": "無法載入說明。請檢查網路連線後重試。", "bg": "Информацията не можа да се зареди. Проверете връзката и опитайте отново.", "pl": "Nie udało się wczytać informacji. Proszę sprawdzić połączenie i spróbować ponownie.", "ro": "Fișa nu a putut fi încărcată. Verificați conexiunea și încercați din nou."},
    "cuerpoDepPrio": {"es": "Grupos prioritarios", "en": "Priority groups", "fr": "Groupes prioritaires", "de": "Vorrangige Gruppen", "it": "Gruppi prioritari", "nl": "Prioritaire groepen", "zh": "优先肌群", "zht": "優先肌群", "bg": "Приоритетни групи", "pl": "Grupy priorytetowe", "ro": "Grupe prioritare"},
    "cuerpoDepSec": {"es": "Grupos secundarios", "en": "Secondary groups", "fr": "Groupes secondaires", "de": "Weitere Gruppen", "it": "Gruppi secondari", "nl": "Secundaire groepen", "zh": "次要肌群", "zht": "次要肌群", "bg": "Второстепенни групи", "pl": "Grupy uzupełniające", "ro": "Grupe secundare"},
    "cuerpoDepGrado_D": {"es": "Los grupos salen de los ejercicios que usaron los estudios.", "en": "These groups come from the exercises used in the studies.", "fr": "Ces groupes viennent des exercices utilisés dans les études.", "de": "Diese Gruppen stammen aus den Übungen der Studien.", "it": "Questi gruppi derivano dagli esercizi usati negli studi.", "nl": "Deze groepen komen uit de oefeningen die in de studies zijn gebruikt.", "zh": "这些肌群来自研究中使用的动作。", "zht": "這些肌群來自研究中使用的動作。", "bg": "Тези групи са от упражненията, използвани в проучванията.", "pl": "Te grupy pochodzą z ćwiczeń użytych w badaniach.", "ro": "Grupele provin din exercițiile folosite în studii."},
    "cuerpoDepGrado_I": {"es": "Los grupos se deducen de cómo se mueve el cuerpo en este deporte, no de estudios hechos en él.", "en": "These groups are inferred from how the body moves in this sport, not from studies of it.", "fr": "Ces groupes sont déduits des mouvements de ce sport, pas d’études qui lui sont consacrées.", "de": "Die Gruppen sind aus den Bewegungen dieses Sports abgeleitet, nicht aus Studien dazu.", "it": "I gruppi sono dedotti dai movimenti di questo sport, non da studi su di esso.", "nl": "De groepen zijn afgeleid van hoe het lichaam beweegt bij deze sport, niet van studies erover.", "zh": "这些肌群是根据该运动的动作推断的，而非来自针对该运动的研究。", "zht": "這些肌群是根據該運動的動作推斷的，而非來自針對該運動的研究。", "bg": "Групите са изведени от движенията в този спорт, а не от проучвания върху него.", "pl": "Grupy wynikają z ruchów w tym sporcie, a nie z badań na jego temat.", "ro": "Grupele se deduc din felul în care se mișcă corpul în acest sport, nu din studii făcute pe el."},
    "cuerpoDepEstudios": {"es": "Lo que dicen los estudios", "en": "What the studies say", "fr": "Ce que disent les études", "de": "Was die Studien sagen", "it": "Che cosa dicono gli studi", "nl": "Wat de studies zeggen", "zh": "研究结论", "zht": "研究結論", "bg": "Какво казват проучванията", "pl": "Co mówią badania", "ro": "Ce spun studiile"},
    "cuerpoDepDosis": {"es": "En los estudios:", "en": "In the studies:", "fr": "Dans les études :", "de": "In den Studien:", "it": "Negli studi:", "nl": "In de studies:", "zh": "研究中：", "zht": "研究中：", "bg": "В проучванията:", "pl": "W badaniach:", "ro": "În studii:"},
    "cuerpoDepMenores": {"es": "Estos estudios se hicieron sobre todo con adultos. Por debajo de 18 años, siga la recomendación de la OMS para su edad.", "en": "These studies were done mostly with adults. Under 18, follow the WHO recommendation for your age.", "fr": "Ces études portent surtout sur des adultes. Avant 18 ans, suivez la recommandation de l’OMS pour votre âge.", "de": "Diese Studien wurden vor allem mit Erwachsenen durchgeführt. Unter 18 Jahren gilt die WHO-Empfehlung für Ihr Alter.", "it": "Questi studi sono stati condotti soprattutto su adulti. Sotto i 18 anni, segua la raccomandazione dell’OMS per la sua età.", "nl": "Deze studies zijn vooral bij volwassenen gedaan. Onder de 18 jaar volgt u het WHO-advies voor uw leeftijd.", "zh": "这些研究的对象主要是成年人。未满 18 岁者，请遵循世卫组织针对您年龄段的建议。", "zht": "這些研究的對象主要是成年人。未滿 18 歲者，請遵循世衛組織針對您年齡層的建議。", "bg": "Тези проучвания са проведени предимно с възрастни. Под 18 години следвайте препоръката на СЗО за вашата възраст.", "pl": "Te badania przeprowadzono głównie z udziałem dorosłych. Poniżej 18 lat obowiązuje zalecenie WHO dla danego wieku.", "ro": "Aceste studii s-au făcut mai ales cu adulți. Sub 18 ani, urmați recomandarea OMS pentru vârsta dumneavoastră."},
    "cuerpoDepEjercicios": {"es": "Ejercicios de la biblioteca", "en": "Exercises from the library", "fr": "Exercices de la bibliothèque", "de": "Übungen aus der Bibliothek", "it": "Esercizi della libreria", "nl": "Oefeningen uit de bibliotheek", "zh": "动作库中的动作", "zht": "動作庫中的動作", "bg": "Упражнения от библиотеката", "pl": "Ćwiczenia z biblioteki", "ro": "Exerciții din bibliotecă"},
    "cuerpoDepEj_D": {"es": "De los estudios", "en": "From the studies", "fr": "Issu des études", "de": "Aus den Studien", "it": "Dagli studi", "nl": "Uit de studies", "zh": "来自研究", "zht": "來自研究", "bg": "От проучванията", "pl": "Z badań", "ro": "Din studii"},
    "cuerpoDepEj_I": {"es": "Indirecto", "en": "Indirect", "fr": "Indirect", "de": "Indirekt", "it": "Indiretto", "nl": "Indirect", "zh": "间接", "zht": "間接", "bg": "Косвено", "pl": "Pośrednio", "ro": "Indirect"},
    "cuerpoDepEncajar": {"es": "Cómo encajarlo en su semana", "en": "How to fit it into your week", "fr": "Comment l’intégrer à votre semaine", "de": "So passt es in Ihre Woche", "it": "Come inserirlo nella sua settimana", "nl": "Zo past het in uw week", "zh": "如何安排到一周中", "zht": "如何安排到一週中", "bg": "Как да го включите в седмицата си", "pl": "Jak wpleść to w tydzień", "ro": "Cum îl încadrați în săptămână"},
    "cuerpoDepLesiones": {"es": "Lo que más se lesiona", "en": "What gets injured most", "fr": "Ce qui se blesse le plus", "de": "Was sich am häufigsten verletzt", "it": "Che cosa si infortuna di più", "nl": "Wat het vaakst geblesseerd raakt", "zh": "最常受伤的部位", "zht": "最常受傷的部位", "bg": "Какво се контузва най-често", "pl": "Co najczęściej ulega kontuzjom", "ro": "Cele mai frecvente accidentări"},
    "cuerpoDepLesionesNota": {"es": "Indican qué zonas conviene proteger, no su riesgo personal.", "en": "They show which areas are worth protecting, not your personal risk.", "fr": "Ces données indiquent les zones à protéger, pas votre risque personnel.", "de": "Sie zeigen, welche Bereiche Schutz brauchen, nicht Ihr persönliches Risiko.", "it": "Indicano quali zone conviene proteggere, non il suo rischio personale.", "nl": "Ze laten zien welke zones bescherming verdienen, niet uw persoonlijke risico.", "zh": "这些数据说明需要保护的部位，而不是您个人的风险。", "zht": "這些數據說明需要保護的部位，而不是您個人的風險。", "bg": "Показват кои зони си струва да пазите, а не личния ви риск.", "pl": "Pokazują, które okolice warto chronić, a nie indywidualne ryzyko.", "ro": "Datele arată ce zone e bine să protejați, nu riscul dumneavoastră personal."},
    "cuerpoDepIsla": {"es": "En Tenerife", "en": "In Tenerife", "fr": "À Tenerife", "de": "Auf Teneriffa", "it": "A Tenerife", "nl": "Op Tenerife", "zh": "在特内里费岛", "zht": "在特內里費島", "bg": "На Тенерифе", "pl": "Na Teneryfie", "ro": "În Tenerife"},
    "cuerpoDepNo": {"es": "Lo que no le prometemos", "en": "What we do not promise", "fr": "Ce que nous ne promettons pas", "de": "Was wir nicht versprechen", "it": "Che cosa non le promettiamo", "nl": "Wat we niet beloven", "zh": "我们不承诺的事", "zht": "我們不承諾的事", "bg": "Какво не обещаваме", "pl": "Czego nie obiecujemy", "ro": "Ce nu vă promitem"},
    "cuerpoDepPreguntas": {"es": "Preguntas sobre este deporte", "en": "Questions about this sport", "fr": "Questions sur ce sport", "de": "Fragen zu diesem Sport", "it": "Domande su questo sport", "nl": "Vragen over deze sport", "zh": "关于这项运动的问题", "zht": "關於這項運動的問題", "bg": "Въпроси за този спорт", "pl": "Pytania o ten sport", "ro": "Întrebări despre acest sport"},
    "cuerpoDepCert_indirecta": {"es": "Evidencia indirecta", "en": "Indirect evidence", "fr": "Preuves indirectes", "de": "Indirekte Evidenz", "it": "Evidenza indiretta", "nl": "Indirect bewijs", "zh": "间接证据", "zht": "間接證據", "bg": "Косвени данни", "pl": "Dowody pośrednie", "ro": "Dovezi indirecte"},
    "cuerpoDepCert_ninguna": {"es": "Sin estudios de fuerza", "en": "No strength studies", "fr": "Pas d’études sur la force", "de": "Keine Krafttrainingsstudien", "it": "Nessuno studio sulla forza", "nl": "Geen krachtstudies", "zh": "无力量训练研究", "zht": "無肌力訓練研究", "bg": "Няма проучвания за силата", "pl": "Brak badań nad siłą", "ro": "Fără studii de forță"},
    "cuerpoDepPrioLeyenda": {"es": "Prioridad de su deporte", "en": "Priority for your sport", "fr": "Priorité pour votre sport", "de": "Vorrang für Ihren Sport", "it": "Priorità per il suo sport", "nl": "Prioriteit voor uw sport", "zh": "您运动的优先肌群", "zht": "您運動的優先肌群", "bg": "Приоритет за вашия спорт", "pl": "Priorytet w wybranym sporcie", "ro": "Prioritate pentru sportul dumneavoastră"},
    "cuerpoDepPrioTag": {"es": "Prioridad", "en": "Priority", "fr": "Priorité", "de": "Vorrang", "it": "Priorità", "nl": "Prioriteit", "zh": "优先", "zht": "優先", "bg": "Приоритет", "pl": "Priorytet", "ro": "Prioritate"},
    "cuerpoDepFiguraPrio": {"es": "Grupos prioritarios para {deporte}: {lista}.", "en": "Priority groups for {deporte}: {lista}.", "fr": "Groupes prioritaires pour {deporte} : {lista}.", "de": "Vorrangige Gruppen für {deporte}: {lista}.", "it": "Gruppi prioritari per {deporte}: {lista}.", "nl": "Prioritaire groepen voor {deporte}: {lista}.", "zh": "{deporte}的优先肌群：{lista}。", "zht": "{deporte}的優先肌群：{lista}。", "bg": "Приоритетни групи за {deporte}: {lista}.", "pl": "Grupy priorytetowe ({deporte}): {lista}.", "ro": "Grupe prioritare pentru {deporte}: {lista}."},
    "cuerpoModoComida": {"es": "Comida", "en": "Food", "fr": "Repas", "de": "Essen", "it": "Cibo", "nl": "Eten", "zh": "饮食", "zht": "飲食", "bg": "Храна", "pl": "Jedzenie", "ro": "Mâncare"},
    "cuerpoModoEvolucion": {"es": "Evolución", "en": "Progress", "fr": "Évolution", "de": "Verlauf", "it": "Progressi", "nl": "Voortgang", "zh": "进展", "zht": "進展", "bg": "Напредък", "pl": "Postępy", "ro": "Evoluție"},
    "cuerpoComTitulo": {"es": "Su comida", "en": "Your food", "fr": "Votre alimentation", "de": "Ihre Ernährung", "it": "Alimentazione", "nl": "Uw eten", "zh": "我的饮食", "zht": "我的飲食", "bg": "Вашето хранене", "pl": "Jedzenie", "ro": "Mâncarea dumneavoastră"},
    "cuerpoComLema": {"es": "Anote lo que come por raciones, como las cuenta la Agencia Española de Seguridad Alimentaria y Nutrición (AESAN). No cuenta calorías ni le pone objetivos: le enseña su semana al lado de la guía.", "en": "Log what you eat in servings, the way the Spanish Agency for Food Safety and Nutrition (AESAN) counts them. It does not count calories or set targets: it shows your week next to the guide.", "fr": "Notez ce que vous mangez en portions, comme les compte l’Agence espagnole de sécurité alimentaire et de nutrition (AESAN). Pas de calories ni d’objectifs : votre semaine, à côté du guide.", "de": "Notieren Sie, was Sie essen, in Portionen, so wie die spanische Agentur für Lebensmittel\u00adsicherheit und Ernährung (AESAN) sie zählt. Keine Kalorien, keine Ziele: nur Ihre Woche neben dem Leitfaden.", "it": "Annoti ciò che mangia in porzioni, come le conta l’Agenzia spagnola per la sicurezza alimentare e la nutrizione (AESAN). Niente calorie né obiettivi: la sua settimana accanto alla guida.", "nl": "Noteer wat u eet in porties, zoals het Spaanse agentschap voor voedselveiligheid en voeding (AESAN) ze telt. Geen calorieën en geen doelen: alleen uw week naast de richtlijn.", "zh": "按份记录您吃的食物，计份方式与西班牙食品安全与营养局（AESAN）相同。这里不计算热量，也不设目标：只把您的一周和指南放在一起看。", "zht": "按份記錄您吃的食物，計份方式與西班牙食品安全與營養局（AESAN）相同。這裡不計算熱量，也不設目標：只把您的一週和指南放在一起看。", "bg": "Записвайте какво ядете в порции, както ги брои Испанската агенция по безопасност на храните и храненето (AESAN). Без калории и без цели: само вашата седмица до насоките.", "pl": "Proszę zapisywać posiłki w porcjach, tak jak liczy je Hiszpańska Agencja Bezpieczeństwa Żywności i Żywienia (AESAN). Bez kalorii i bez celów: tylko tydzień obok wytycznych.", "ro": "Notați ce mâncați pe porții, așa cum le numără Agenția Spaniolă pentru Siguranța Alimentară și Nutriție (AESAN). Nu numără calorii și nu vă impune obiective: vă arată săptămâna dumneavoastră alături de ghid."},
    "cuerpoComEmpezar": {"es": "Empezar a anotar", "en": "Start logging", "fr": "Commencer", "de": "Mit dem Notieren beginnen", "it": "Inizia ad annotare", "nl": "Beginnen met noteren", "zh": "开始记录", "zht": "開始記錄", "bg": "Започнете да записвате", "pl": "Zacznij zapisywać", "ro": "Începeți să notați"},
    "cuerpoComPrivado": {"es": "Lo que anote se guarda solo en este dispositivo.", "en": "What you log is stored only on this device.", "fr": "Vos notes restent uniquement sur cet appareil.", "de": "Ihre Einträge bleiben nur auf diesem Gerät.", "it": "Ciò che annota resta solo su questo dispositivo.", "nl": "Wat u noteert, blijft alleen op dit apparaat.", "zh": "您记录的内容只保存在这台设备上。", "zht": "您記錄的內容只保存在這台裝置上。", "bg": "Записаното остава само на това устройство.", "pl": "Zapisy zostają tylko na tym urządzeniu.", "ro": "Ce notați se salvează doar pe acest dispozitiv."},
    "cuerpoComDia": {"es": "Cada día", "en": "Every day", "fr": "Chaque jour", "de": "Jeden Tag", "it": "Ogni giorno", "nl": "Elke dag", "zh": "每天", "zht": "每天", "bg": "Всеки ден", "pl": "Codziennie", "ro": "Zilnic"},
    "cuerpoComSemana": {"es": "Cada semana", "en": "Every week", "fr": "Chaque semaine", "de": "Jede Woche", "it": "Ogni settimana", "nl": "Elke week", "zh": "每周", "zht": "每週", "bg": "Всяка седмица", "pl": "Co tydzień", "ro": "Săptămânal"},
    "cuerpoComCuando": {"es": "Anotar en", "en": "Log for", "fr": "Noter pour", "de": "Notieren für", "it": "Annota per", "nl": "Noteren voor", "zh": "记录日期", "zht": "記錄日期", "bg": "Запис за", "pl": "Zapis na", "ro": "Notați pentru"},
    "cuerpoComHoyN": {"es": "Hoy: {n}", "en": "Today: {n}", "fr": "Aujourd’hui : {n}", "de": "Heute: {n}", "it": "Oggi: {n}", "nl": "Vandaag: {n}", "zh": "今天：{n}", "zht": "今天：{n}", "bg": "Днес: {n}", "pl": "Dziś: {n}", "ro": "Azi: {n}"},
    "cuerpoComAyerN": {"es": "Ayer: {n}", "en": "Yesterday: {n}", "fr": "Hier : {n}", "de": "Gestern: {n}", "it": "Ieri: {n}", "nl": "Gisteren: {n}", "zh": "昨天：{n}", "zht": "昨天：{n}", "bg": "Вчера: {n}", "pl": "Wczoraj: {n}", "ro": "Ieri: {n}"},
    "cuerpoComSemanaN": {"es": "Últimos 7 días: {n}", "en": "Last 7 days: {n}", "fr": "7 derniers jours : {n}", "de": "Letzte 7 Tage: {n}", "it": "Ultimi 7 giorni: {n}", "nl": "Laatste 7 dagen: {n}", "zh": "近 7 天：{n}", "zht": "近 7 天：{n}", "bg": "Последните 7 дни: {n}", "pl": "Ostatnie 7 dni: {n}", "ro": "Ultimele 7 zile: {n}"},
    "cuerpoComMas": {"es": "Añadir una ración de {g}", "en": "Add one serving of {g}", "fr": "Ajouter une portion : {g}", "de": "Eine Portion hinzufügen: {g}", "it": "Aggiungi una porzione: {g}", "nl": "Eén portie toevoegen: {g}", "zh": "增加一份{g}", "zht": "增加一份{g}", "bg": "Добавете порция: {g}", "pl": "Dodaj porcję: {g}", "ro": "Adăugați o porție: {g}"},
    "cuerpoComMenos": {"es": "Quitar una ración de {g}", "en": "Remove one serving of {g}", "fr": "Retirer une portion : {g}", "de": "Eine Portion entfernen: {g}", "it": "Togli una porzione: {g}", "nl": "Eén portie verwijderen: {g}", "zh": "减少一份{g}", "zht": "減少一份{g}", "bg": "Махнете порция: {g}", "pl": "Usuń porcję: {g}", "ro": "Scoateți o porție: {g}"},
    "cuerpoComVivo": {"es": "{g}: {n}", "en": "{g}: {n}", "fr": "{g} : {n}", "de": "{g}: {n}", "it": "{g}: {n}", "nl": "{g}: {n}", "zh": "{g}：{n}", "zht": "{g}：{n}", "bg": "{g}: {n}", "pl": "{g}: {n}", "ro": "{g}: {n}"},
    "cuerpoComG_hortalizas": {"es": "Hortalizas", "en": "Vegetables", "fr": "Légumes", "de": "Gemüse", "it": "Ortaggi", "nl": "Groenten", "zh": "蔬菜", "zht": "蔬菜", "bg": "Зеленчуци", "pl": "Warzywa", "ro": "Legume"},
    "cuerpoComG_frutas": {"es": "Frutas", "en": "Fruit", "fr": "Fruits", "de": "Obst", "it": "Frutta", "nl": "Fruit", "zh": "水果", "zht": "水果", "bg": "Плодове", "pl": "Owoce", "ro": "Fructe"},
    "cuerpoComG_cereales": {"es": "Cereales", "en": "Grains", "fr": "Céréales", "de": "Getreide", "it": "Cereali", "nl": "Granen", "zh": "谷物", "zht": "穀物", "bg": "Зърнени храни", "pl": "Produkty zbożowe", "ro": "Cereale"},
    "cuerpoComG_lacteos": {"es": "Lácteos", "en": "Dairy", "fr": "Produits laitiers", "de": "Milchprodukte", "it": "Latticini", "nl": "Zuivel", "zh": "奶类", "zht": "奶類", "bg": "Млечни продукти", "pl": "Nabiał", "ro": "Lactate"},
    "cuerpoComG_legumbres": {"es": "Legumbres", "en": "Legumes", "fr": "Légumineuses", "de": "Hülsenfrüchte", "it": "Legumi", "nl": "Peulvruchten", "zh": "豆类", "zht": "豆類", "bg": "Бобови храни", "pl": "Rośliny strączkowe", "ro": "Leguminoase"},
    "cuerpoComG_pescado": {"es": "Pescado", "en": "Fish", "fr": "Poisson", "de": "Fisch", "it": "Pesce", "nl": "Vis", "zh": "鱼", "zht": "魚", "bg": "Риба", "pl": "Ryby", "ro": "Pește"},
    "cuerpoComG_frutos_secos": {"es": "Frutos secos", "en": "Nuts", "fr": "Fruits à coque", "de": "Nüsse", "it": "Frutta secca", "nl": "Noten", "zh": "坚果", "zht": "堅果", "bg": "Ядки", "pl": "Orzechy", "ro": "Fructe oleaginoase"},
    "cuerpoComG_huevos": {"es": "Huevos", "en": "Eggs", "fr": "Œufs", "de": "Eier", "it": "Uova", "nl": "Eieren", "zh": "蛋", "zht": "蛋", "bg": "Яйца", "pl": "Jaja", "ro": "Ouă"},
    "cuerpoComG_carne": {"es": "Carne", "en": "Meat", "fr": "Viande", "de": "Fleisch", "it": "Carne", "nl": "Vlees", "zh": "肉类", "zht": "肉類", "bg": "Месо", "pl": "Mięso", "ro": "Carne"},
    "cuerpoComRac_hortalizas": {"es": "Una ración: 150–200 g", "en": "One serving: 150–200 g", "fr": "Une portion : 150–200 g", "de": "Eine Portion: 150–200 g", "it": "Una porzione: 150–200 g", "nl": "Eén portie: 150–200 g", "zh": "一份：150–200 克", "zht": "一份：150–200 克", "bg": "Една порция: 150–200 г", "pl": "Porcja: 150–200 g", "ro": "O porție: 150–200 g"},
    "cuerpoComRac_frutas": {"es": "Una ración: 120–200 g de fruta fresca", "en": "One serving: 120–200 g of fresh fruit", "fr": "Une portion : 120–200 g de fruits frais", "de": "Eine Portion: 120–200 g frisches Obst", "it": "Una porzione: 120–200 g di frutta fresca", "nl": "Eén portie: 120–200 g vers fruit", "zh": "一份：120–200 克新鲜水果", "zht": "一份：120–200 克新鮮水果", "bg": "Една порция: 120–200 г пресни плодове", "pl": "Porcja: 120–200 g świeżych owoców", "ro": "O porție: 120–200 g de fructe proaspete"},
    "cuerpoComRac_cereales": {"es": "Una ración: 40–60 g de pan, o 60–80 g en seco de pasta o arroz", "en": "One serving: 40–60 g of bread, or 60–80 g of dry pasta or rice", "fr": "Une portion : 40–60 g de pain, ou 60–80 g de pâtes ou de riz crus", "de": "Eine Portion: 40–60 g Brot oder 60–80 g Nudeln oder Reis (roh)", "it": "Una porzione: 40–60 g di pane, o 60–80 g di pasta o riso crudi", "nl": "Eén portie: 40–60 g brood, of 60–80 g droge pasta of rijst", "zh": "一份：40–60 克面包，或 60–80 克干意面或大米", "zht": "一份：40–60 克麵包，或 60–80 克乾義大利麵或米", "bg": "Една порция: 40–60 г хляб или 60–80 г сухи макарони или ориз", "pl": "Porcja: 40–60 g pieczywa albo 60–80 g suchego makaronu lub ryżu", "ro": "O porție: 40–60 g de pâine sau 60–80 g de paste sau orez (cântărite crude)"},
    "cuerpoComRac_lacteos": {"es": "Una ración: un vaso de leche (200–250 ml), un yogur (125 g), 85–125 g de queso fresco o 40–60 g de queso curado", "en": "One serving: a glass of milk (200–250 ml), a yoghurt (125 g), 85–125 g of fresh cheese or 40–60 g of aged cheese", "fr": "Une portion : un verre de lait (200–250 ml), un yaourt (125 g), 85–125 g de fromage frais ou 40–60 g de fromage affiné", "de": "Eine Portion: ein Glas Milch (200–250 ml), ein Joghurt (125 g), 85–125 g Frischkäse oder 40–60 g gereifter Käse", "it": "Una porzione: un bicchiere di latte (200–250 ml), uno yogurt (125 g), 85–125 g di formaggio fresco o 40–60 g di formaggio stagionato", "nl": "Eén portie: een glas melk (200–250 ml), een yoghurt (125 g), 85–125 g verse kaas of 40–60 g belegen kaas", "zh": "一份：一杯牛奶（200–250 毫升）、一个酸奶（125 克）、85–125 克鲜奶酪或 40–60 克陈年奶酪", "zht": "一份：一杯牛奶（200–250 毫升）、一個優格（125 克）、85–125 克新鮮乳酪或 40–60 克熟成乳酪", "bg": "Една порция: чаша мляко (200–250 мл), кофичка кисело мляко (125 г), 85–125 г прясно сирене или 40–60 г зряло сирене", "pl": "Porcja: szklanka mleka (200–250 ml), jogurt (125 g), 85–125 g świeżego sera lub 40–60 g sera dojrzewającego", "ro": "O porție: un pahar de lapte (200–250 ml), un iaurt (125 g), 85–125 g de brânză proaspătă sau 40–60 g de brânză maturată"},
    "cuerpoComRac_legumbres": {"es": "Una ración: 50–60 g en seco o unos 170 g ya cocinadas", "en": "One serving: 50–60 g dry or about 170 g cooked", "fr": "Une portion : 50–60 g crues ou environ 170 g cuites", "de": "Eine Portion: 50–60 g trocken oder etwa 170 g gekocht", "it": "Una porzione: 50–60 g secchi o circa 170 g cotti", "nl": "Eén portie: 50–60 g droog of ongeveer 170 g gekookt", "zh": "一份：干重 50–60 克，或煮熟约 170 克", "zht": "一份：乾重 50–60 克，或煮熟約 170 克", "bg": "Една порция: 50–60 г сухи или около 170 г сготвени", "pl": "Porcja: 50–60 g suchych lub około 170 g ugotowanych", "ro": "O porție: 50–60 g uscate sau circa 170 g deja gătite"},
    "cuerpoComRac_pescado": {"es": "Una ración: 125–150 g (un filete)", "en": "One serving: 125–150 g (one fillet)", "fr": "Une portion : 125–150 g (un filet)", "de": "Eine Portion: 125–150 g (ein Filet)", "it": "Una porzione: 125–150 g (un filetto)", "nl": "Eén portie: 125–150 g (één filet)", "zh": "一份：125–150 克（一块鱼排）", "zht": "一份：125–150 克（一塊魚排）", "bg": "Една порция: 125–150 г (едно филе)", "pl": "Porcja: 125–150 g (jeden filet)", "ro": "O porție: 125–150 g (un file)"},
    "cuerpoComRac_frutos_secos": {"es": "Una ración: 20–30 g, un puñado que le quepa en la mano cerrada", "en": "One serving: 20–30 g, a handful you can close your hand around", "fr": "Une portion : 20–30 g, une poignée qui tient dans la main fermée", "de": "Eine Portion: 20–30 g, eine Handvoll, die in die geschlossene Hand passt", "it": "Una porzione: 20–30 g, una manciata che stia nella mano chiusa", "nl": "Eén portie: 20–30 g, een handvol die in uw gesloten hand past", "zh": "一份：20–30 克，一只手能握住的一小把", "zht": "一份：20–30 克，一隻手能握住的一小把", "bg": "Една порция: 20–30 г, шепа, която се побира в затворената ръка", "pl": "Porcja: 20–30 g, garść mieszcząca się w zamkniętej dłoni", "ro": "O porție: 20–30 g, cât încape în pumnul închis"},
    "cuerpoComRac_huevos": {"es": "Un huevo mediano pesa entre 53 y 63 g", "en": "A medium egg weighs 53–63 g", "fr": "Un œuf moyen pèse entre 53 et 63 g", "de": "Ein mittelgroßes Ei wiegt 53–63 g", "it": "Un uovo medio pesa tra 53 e 63 g", "nl": "Een middelgroot ei weegt 53–63 g", "zh": "一个中等大小的鸡蛋重 53–63 克", "zht": "一顆中等大小的雞蛋重 53–63 克", "bg": "Едно средно яйце тежи между 53 и 63 г", "pl": "Średnie jajko waży 53–63 g", "ro": "Un ou mediu cântărește între 53 și 63 g"},
    "cuerpoComRac_carne": {"es": "Una ración: 100–125 g (un filete mediano o ¼ de pollo)", "en": "One serving: 100–125 g (a medium steak or ¼ chicken)", "fr": "Une portion : 100–125 g (un steak moyen ou ¼ de poulet)", "de": "Eine Portion: 100–125 g (ein mittleres Steak oder ¼ Hähnchen)", "it": "Una porzione: 100–125 g (una bistecca media o ¼ di pollo)", "nl": "Eén portie: 100–125 g (een middelgrote biefstuk of ¼ kip)", "zh": "一份：100–125 克（一块中等肉排或 ¼ 只鸡）", "zht": "一份：100–125 克（一塊中等肉排或 ¼ 隻雞）", "bg": "Една порция: 100–125 г (средна пържола или ¼ пиле)", "pl": "Porcja: 100–125 g (średni stek lub ¼ kurczaka)", "ro": "O porție: 100–125 g (o bucată medie sau ¼ de pui)"},
    "cuerpoComFrec_hortalizas": {"es": "La guía: al menos 3 al día", "en": "The guide: at least 3 a day", "fr": "Le guide : au moins 3 par jour", "de": "Leitfaden: mindestens 3 pro Tag", "it": "La guida: almeno 3 al giorno", "nl": "Richtlijn: minstens 3 per dag", "zh": "指南：每天至少 3 份", "zht": "指南：每天至少 3 份", "bg": "Насоките: поне 3 на ден", "pl": "Wytyczne: co najmniej 3 dziennie", "ro": "Ghidul: cel puțin 3 pe zi"},
    "cuerpoComFrec_frutas": {"es": "La guía: de 2 a 3 al día", "en": "The guide: 2 to 3 a day", "fr": "Le guide : 2 à 3 par jour", "de": "Leitfaden: 2 bis 3 pro Tag", "it": "La guida: da 2 a 3 al giorno", "nl": "Richtlijn: 2 tot 3 per dag", "zh": "指南：每天 2 至 3 份", "zht": "指南：每天 2 至 3 份", "bg": "Насоките: от 2 до 3 на ден", "pl": "Wytyczne: 2–3 dziennie", "ro": "Ghidul: între 2 și 3 pe zi"},
    "cuerpoComFrec_cereales": {"es": "La guía: de 3 a 6 al día", "en": "The guide: 3 to 6 a day", "fr": "Le guide : 3 à 6 par jour", "de": "Leitfaden: 3 bis 6 pro Tag", "it": "La guida: da 3 a 6 al giorno", "nl": "Richtlijn: 3 tot 6 per dag", "zh": "指南：每天 3 至 6 份", "zht": "指南：每天 3 至 6 份", "bg": "Насоките: от 3 до 6 на ден", "pl": "Wytyczne: 3–6 dziennie", "ro": "Ghidul: între 3 și 6 pe zi"},
    "cuerpoComFrec_lacteos": {"es": "La guía: hasta 3 al día", "en": "The guide: up to 3 a day", "fr": "Le guide : jusqu’à 3 par jour", "de": "Leitfaden: bis zu 3 pro Tag", "it": "La guida: fino a 3 al giorno", "nl": "Richtlijn: tot 3 per dag", "zh": "指南：每天最多 3 份", "zht": "指南：每天最多 3 份", "bg": "Насоките: до 3 на ден", "pl": "Wytyczne: do 3 dziennie", "ro": "Ghidul: până la 3 pe zi"},
    "cuerpoComFrec_legumbres": {"es": "La guía: al menos 4 a la semana", "en": "The guide: at least 4 a week", "fr": "Le guide : au moins 4 par semaine", "de": "Leitfaden: mindestens 4 pro Woche", "it": "La guida: almeno 4 a settimana", "nl": "Richtlijn: minstens 4 per week", "zh": "指南：每周至少 4 份", "zht": "指南：每週至少 4 份", "bg": "Насоките: поне 4 седмично", "pl": "Wytyczne: co najmniej 4 tygodniowo", "ro": "Ghidul: cel puțin 4 pe săptămână"},
    "cuerpoComFrec_pescado": {"es": "La guía: al menos 3 a la semana", "en": "The guide: at least 3 a week", "fr": "Le guide : au moins 3 par semaine", "de": "Leitfaden: mindestens 3 pro Woche", "it": "La guida: almeno 3 a settimana", "nl": "Richtlijn: minstens 3 per week", "zh": "指南：每周至少 3 份", "zht": "指南：每週至少 3 份", "bg": "Насоките: поне 3 седмично", "pl": "Wytyczne: co najmniej 3 tygodniowo", "ro": "Ghidul: cel puțin 3 pe săptămână"},
    "cuerpoComFrec_frutos_secos": {"es": "La guía: 3 o más a la semana", "en": "The guide: 3 or more a week", "fr": "Le guide : 3 ou plus par semaine", "de": "Leitfaden: 3 oder mehr pro Woche", "it": "La guida: 3 o più a settimana", "nl": "Richtlijn: 3 of meer per week", "zh": "指南：每周 3 份或以上", "zht": "指南：每週 3 份或以上", "bg": "Насоките: 3 или повече седмично", "pl": "Wytyczne: 3 lub więcej tygodniowo", "ro": "Ghidul: 3 sau mai multe pe săptămână"},
    "cuerpoComFrec_huevos": {"es": "La guía: hasta 4 a la semana", "en": "The guide: up to 4 a week", "fr": "Le guide : jusqu’à 4 par semaine", "de": "Leitfaden: bis zu 4 pro Woche", "it": "La guida: fino a 4 a settimana", "nl": "Richtlijn: tot 4 per week", "zh": "指南：每周最多 4 个", "zht": "指南：每週最多 4 顆", "bg": "Насоките: до 4 седмично", "pl": "Wytyczne: do 4 tygodniowo", "ro": "Ghidul: până la 4 pe săptămână"},
    "cuerpoComFrec_carne": {"es": "La guía: de 0 a 3 a la semana", "en": "The guide: 0 to 3 a week", "fr": "Le guide : 0 à 3 par semaine", "de": "Leitfaden: 0 bis 3 pro Woche", "it": "La guida: da 0 a 3 a settimana", "nl": "Richtlijn: 0 tot 3 per week", "zh": "指南：每周 0 至 3 份", "zht": "指南：每週 0 至 3 份", "bg": "Насоките: от 0 до 3 седмично", "pl": "Wytyczne: 0–3 tygodniowo", "ro": "Ghidul: între 0 și 3 pe săptămână"},
    "cuerpoComAceite": {"es": "Aceite de oliva: en todas las comidas; una ración son 10 ml, una cucharada sopera.", "en": "Olive oil: at every meal; one serving is 10 ml, one tablespoon.", "fr": "Huile d’olive : à tous les repas ; une portion fait 10 ml, une cuillère à soupe.", "de": "Olivenöl: zu jeder Mahlzeit; eine Portion sind 10 ml, ein Esslöffel.", "it": "Olio d’oliva: a tutti i pasti; una porzione è 10 ml, un cucchiaio.", "nl": "Olijfolie: bij elke maaltijd; één portie is 10 ml, een eetlepel.", "zh": "橄榄油：每餐都可使用；一份为 10 毫升，即一汤匙。", "zht": "橄欖油：每餐都可使用；一份為 10 毫升，即一湯匙。", "bg": "Зехтин: на всяко хранене; една порция е 10 мл, една супена лъжица.", "pl": "Oliwa z oliwek: do każdego posiłku; porcja to 10 ml, łyżka stołowa.", "ro": "Ulei de măsline: la toate mesele; o porție înseamnă 10 ml, adică o lingură."},
    "cuerpoComAgua": {"es": "Agua: siempre que tenga sed. Sal: no más de 5 g al día.", "en": "Water: whenever you are thirsty. Salt: no more than 5 g a day.", "fr": "Eau : chaque fois que vous avez soif. Sel : pas plus de 5 g par jour.", "de": "Wasser: immer, wenn Sie Durst haben. Salz: nicht mehr als 5 g am Tag.", "it": "Acqua: ogni volta che ha sete. Sale: non più di 5 g al giorno.", "nl": "Water: telkens als u dorst hebt. Zout: niet meer dan 5 g per dag.", "zh": "水：口渴时随时喝。盐：每天不超过 5 克。", "zht": "水：口渴時隨時喝。鹽：每天不超過 5 克。", "bg": "Вода: винаги когато сте жадни. Сол: не повече от 5 г на ден.", "pl": "Woda: zawsze przy pragnieniu. Sól: nie więcej niż 5 g dziennie.", "ro": "Apă: ori de câte ori vă este sete. Sare: cel mult 5 g pe zi."},
    "cuerpoComFuente": {"es": "Raciones y frecuencias: AESAN, «Recomendaciones dietéticas saludables y sostenibles complementadas con recomendaciones de actividad física para la población española», diciembre de 2022.", "en": "Servings and frequencies: AESAN, «Healthy and sustainable dietary recommendations complemented with physical activity recommendations for the Spanish population», December 2022.", "fr": "Portions et fréquences : AESAN, «Recommandations diététiques saines et durables complétées par des recommandations d’activité physique pour la population espagnole», décembre 2022.", "de": "Portionen und Häufigkeiten: AESAN, «Gesunde und nachhaltige Ernährungsempfehlungen mit Empfehlungen zur körperlichen Aktivität für die spanische Bevölkerung», Dezember 2022.", "it": "Porzioni e frequenze: AESAN, «Raccomandazioni dietetiche sane e sostenibili integrate da raccomandazioni di attività fisica per la popolazione spagnola», dicembre 2022.", "nl": "Porties en frequenties: AESAN, «Gezonde en duurzame voedingsaanbevelingen aangevuld met aanbevelingen voor lichaamsbeweging voor de Spaanse bevolking», december 2022.", "zh": "份量与频率：AESAN《面向西班牙人口的健康可持续膳食建议（附身体活动建议）》，2022 年 12 月。", "zht": "份量與頻率：AESAN《面向西班牙人口的健康永續膳食建議（附身體活動建議）》，2022 年 12 月。", "bg": "Порции и честота: AESAN, «Здравословни и устойчиви хранителни препоръки, допълнени с препоръки за физическа активност за населението на Испания», декември 2022 г.", "pl": "Porcje i częstotliwość: AESAN, «Zdrowe i zrównoważone zalecenia żywieniowe uzupełnione zaleceniami aktywności fizycznej dla ludności Hiszpanii», grudzień 2022.", "ro": "Porții și frecvențe: AESAN, „Recomandări alimentare sănătoase și sustenabile, completate cu recomandări de activitate fizică pentru populația Spaniei”, decembrie 2022."},
    "cuerpoComFuenteVer": {"es": "Ver la guía", "en": "See the guide", "fr": "Voir le guide", "de": "Leitfaden ansehen", "it": "Vedi la guida", "nl": "Bekijk de richtlijn", "zh": "查看指南", "zht": "查看指南", "bg": "Вижте насоките", "pl": "Zobacz wytyczne", "ro": "Vedeți ghidul"},
    "cuerpoComAyuda": {"es": "Si la comida o el peso le preocupan, hable con su médico o con un dietista-nutricionista. En Tenerife, ALABENTE (asociación contra la anorexia y la bulimia) atiende en el 922 64 12 06.", "en": "If food or weight worries you, talk to your doctor or a dietitian. In Tenerife, ALABENTE (an association against anorexia and bulimia) answers on 922 64 12 06.", "fr": "Si l’alimentation ou le poids vous inquiètent, parlez-en à votre médecin ou à un diététicien. À Tenerife, ALABENTE (association contre l’anorexie et la boulimie) répond au 922 64 12 06.", "de": "Wenn Essen oder Gewicht Ihnen Sorgen machen, sprechen Sie mit Ihrem Arzt oder einer Ernährungsfachkraft. Auf Teneriffa ist ALABENTE (Verein gegen Magersucht und Bulimie) unter 922 64 12 06 erreichbar.", "it": "Se il cibo o il peso la preoccupano, ne parli con il suo medico o con un dietista. A Tenerife, ALABENTE (associazione contro anoressia e bulimia) risponde al 922 64 12 06.", "nl": "Maakt u zich zorgen over eten of gewicht, praat dan met uw arts of een diëtist. Op Tenerife is ALABENTE (vereniging tegen anorexia en boulimia) bereikbaar op 922 64 12 06.", "zh": "如果您为饮食或体重而担心，请与医生或营养师交谈。在特内里费岛，ALABENTE（厌食症与暴食症互助协会）的电话是 922 64 12 06。", "zht": "如果您為飲食或體重而擔心，請與醫師或營養師談談。在特內里費島，ALABENTE（厭食症與暴食症互助協會）的電話是 922 64 12 06。", "bg": "Ако храната или теглото ви тревожат, говорете с вашия лекар или с диетолог. На Тенерифе ALABENTE (сдружение срещу анорексията и булимията) отговаря на 922 64 12 06.", "pl": "Jeśli jedzenie lub waga budzą niepokój, warto porozmawiać z lekarzem lub dietetykiem. Na Teneryfie ALABENTE (stowarzyszenie przeciw anoreksji i bulimii) odbiera pod numerem 922 64 12 06.", "ro": "Dacă alimentația sau greutatea vă îngrijorează, vorbiți cu medicul dumneavoastră sau cu un dietetician-nutriționist. În Tenerife, ALABENTE (asociația împotriva anorexiei și bulimiei) răspunde la 922 64 12 06."},
    "cuerpoComLlamar": {"es": "Llamar a ALABENTE", "en": "Call ALABENTE", "fr": "Appeler ALABENTE", "de": "ALABENTE anrufen", "it": "Chiama ALABENTE", "nl": "ALABENTE bellen", "zh": "致电 ALABENTE", "zht": "致電 ALABENTE", "bg": "Обадете се на ALABENTE", "pl": "Zadzwoń do ALABENTE", "ro": "Sunați la ALABENTE"},
    "cuerpoComPausar": {"es": "Pausar el diario", "en": "Pause the diary", "fr": "Mettre le journal en pause", "de": "Tagebuch pausieren", "it": "Metti in pausa il diario", "nl": "Dagboek pauzeren", "zh": "暂停记录", "zht": "暫停記錄", "bg": "Поставете на пауза", "pl": "Wstrzymaj dziennik", "ro": "Puneți jurnalul pe pauză"},
    "cuerpoComSeguir": {"es": "Seguir anotando", "en": "Resume logging", "fr": "Reprendre", "de": "Weiter notieren", "it": "Riprendi", "nl": "Verder noteren", "zh": "继续记录", "zht": "繼續記錄", "bg": "Продължете да записвате", "pl": "Wznów zapisywanie", "ro": "Continuați să notați"},
    "cuerpoComPausado": {"es": "El diario está en pausa: lo anotado se guarda en este dispositivo, pero no se enseña.", "en": "The diary is paused: what you logged stays on this device, but it is not shown.", "fr": "Le journal est en pause : vos notes restent sur cet appareil, mais ne s’affichent pas.", "de": "Das Tagebuch ist pausiert: Ihre Einträge bleiben auf diesem Gerät, werden aber nicht angezeigt.", "it": "Il diario è in pausa: ciò che ha annotato resta su questo dispositivo, ma non viene mostrato.", "nl": "Het dagboek is gepauzeerd: uw notities blijven op dit apparaat, maar worden niet getoond.", "zh": "记录已暂停：已记录的内容仍保存在这台设备上，但不会显示。", "zht": "記錄已暫停：已記錄的內容仍保存在這台裝置上，但不會顯示。", "bg": "Дневникът е на пауза: записаното остава на устройството, но не се показва.", "pl": "Dziennik jest wstrzymany: zapisy zostają na urządzeniu, ale nie są wyświetlane.", "ro": "Jurnalul este pe pauză: ce ați notat se păstrează pe acest dispozitiv, dar nu se afișează."},
    "cuerpoComBorrar": {"es": "Borrar lo anotado", "en": "Delete what I logged", "fr": "Effacer mes notes", "de": "Einträge löschen", "it": "Cancella le annotazioni", "nl": "Notities wissen", "zh": "删除记录", "zht": "刪除記錄", "bg": "Изтрийте записаното", "pl": "Usuń zapisy", "ro": "Ștergeți ce ați notat"},
    "cuerpoComBorrarSeguro": {"es": "¿Borrar todas las raciones anotadas? No se puede deshacer.", "en": "Delete all the servings you logged? This cannot be undone.", "fr": "Effacer toutes les portions notées ? C’est irréversible.", "de": "Alle notierten Portionen löschen? Das lässt sich nicht rückgängig machen.", "it": "Cancellare tutte le porzioni annotate? Non si può annullare.", "nl": "Alle genoteerde porties wissen? Dit kan niet ongedaan worden gemaakt.", "zh": "删除所有已记录的份数？此操作无法撤销。", "zht": "刪除所有已記錄的份數？此操作無法復原。", "bg": "Да изтрием ли всички записани порции? Това не може да се отмени.", "pl": "Usunąć wszystkie zapisane porcje? Tego nie da się cofnąć.", "ro": "Ștergeți toate porțiile notate? Acțiunea nu poate fi anulată."},
    "cuerpoComBorrado": {"es": "Raciones borradas", "en": "Servings deleted", "fr": "Portions effacées", "de": "Portionen gelöscht", "it": "Porzioni cancellate", "nl": "Porties gewist", "zh": "已删除记录", "zht": "已刪除記錄", "bg": "Порциите са изтрити", "pl": "Porcje usunięte", "ro": "Porțiile au fost șterse"}
  };
  Object.assign(UI_TX, CUERPO_UI);
})();

/* figura.js — la geometría del personaje de «Su cuerpo» (Tenerife Go): un cuerpo adulto con
   proporciones de ocho cabezas y unos treinta y cinco músculos superficiales (también los pequeños), de frente y de espaldas.
   Todo está dibujado a mano en coordenadas de un lienzo de 400 × 800 (centro x = 200), para la
   mitad derecha del dibujo; la otra mitad es su espejo. La silueta y la complexión se aplican
   después, deformando cada pieza (tronco, brazo, pierna) alrededor de su eje.
   Un punto es [x, y] o [x, y, 'c'] (esquina: la curva no se suaviza ahí).
   Expone TG_FIGURA_GEO. */
(function (raiz) {
  'use strict';
  var CX = 200;

  /* ── curvas ── */
  function r1(v) { return Math.round(v * 10) / 10; }
  function pt(p) { return r1(p[0]) + ' ' + r1(p[1]); }
  /* Catmull-Rom → Bézier, cerrada; en un punto «esquina» las tangentes se anulan */
  function curva(ps, tension) {
    var k = (tension == null ? 1 : tension) / 6, n = ps.length, d = 'M' + pt(ps[0]);
    for (var i = 0; i < n; i++) {
      var p0 = ps[(i - 1 + n) % n], p1 = ps[i], p2 = ps[(i + 1) % n], p3 = ps[(i + 2) % n];
      var k1 = p1[2] === 'c' ? 0 : k, k2 = p2[2] === 'c' ? 0 : k;
      var c1 = [p1[0] + (p2[0] - p0[0]) * k1, p1[1] + (p2[1] - p0[1]) * k1];
      var c2 = [p2[0] - (p3[0] - p1[0]) * k2, p2[1] - (p3[1] - p1[1]) * k2];
      d += 'C' + pt(c1) + ' ' + pt(c2) + ' ' + pt(p2);
    }
    return d + 'Z';
  }
  /* abierta (para las fibras y las líneas de detalle) */
  function linea(ps, tension) {
    var k = (tension == null ? 1 : tension) / 6, n = ps.length, d = 'M' + pt(ps[0]);
    for (var i = 0; i < n - 1; i++) {
      var p0 = ps[Math.max(0, i - 1)], p1 = ps[i], p2 = ps[i + 1], p3 = ps[Math.min(n - 1, i + 2)];
      var c1 = [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
      var c2 = [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
      d += 'C' + pt(c1) + ' ' + pt(c2) + ' ' + pt(p2);
    }
    return d;
  }
  function espejoP(p) { return p.length > 2 ? [2 * CX - p[0], p[1], p[2]] : [2 * CX - p[0], p[1]]; }
  function espejo(ps) { return ps.map(espejoP); }
  /* una forma simétrica a partir de su mitad derecha, de arriba (en el eje) a abajo (en el eje) */
  function sim(der) { return der.concat(espejo(der.slice(1, -1)).reverse()); }
  function interp(lista, v) {
    if (v <= lista[0][0]) return lista[0][1];
    for (var i = 1; i < lista.length; i++) {
      if (v <= lista[i][0]) { var a = lista[i - 1], b = lista[i], t = (v - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * t; }
    }
    return lista[lista.length - 1][1];
  }

  /* ── la silueta y la complexión ──
     fig: 'a' hombros más anchos que las caderas, 'b' caderas más anchas; comp: 0 delgada, 1 media, 2 robusta */
  function deformador(fig, comp) {
    var k = [0.92, 1, 1.08][comp == null ? 1 : comp];
    var b = fig === 'b';
    /* ancho del tronco según la altura (y) */
    /* «b»: hombros más estrechos, cintura marcada y caderas más anchas */
    var tronco = b ? [[120, 0.93], [170, 0.87], [230, 0.89], [300, 0.9], [330, 0.94], [365, 1.08], [400, 1.11], [430, 1.1]]
                   : [[120, 1], [430, 1]];
    function sx(y) { return interp(tronco, y) * (0.35 + 0.65 * k); }
    var EJE_BRAZO = [[170, 279], [304, 296], [400, 298], [480, 300]];
    var EJE_PIERNA = [[392, 238], [560, 232], [742, 228], [780, 229]];
    var kBrazo = k * (b ? 0.9 : 1), kPierna = k * (b ? 1.06 : 1);
    function tronco_(p) { return [CX + (p[0] - CX) * sx(p[1]), p[1]]; }
    function brazo(p) {
      var ax = interp(EJE_BRAZO, p[1]), lado = p[0] >= CX ? 1 : -1;
      ax = lado > 0 ? ax : 2 * CX - ax;
      var hombro = (sx(170) - 1) * 78 * lado;
      return [ax + hombro + (p[0] - ax) * kBrazo, p[1]];
    }
    function pierna(p) {
      var ax = interp(EJE_PIERNA, p[1]), lado = p[0] >= CX ? 1 : -1;
      ax = lado > 0 ? ax : 2 * CX - ax;
      var cadera = (sx(392) - 1) * 40 * lado * interp([[392, 1], [742, 0.3]], p[1]);
      return [ax + cadera + (p[0] - ax) * kPierna, p[1]];
    }
    /* «mixta»: la ropa de abajo, que va de la cintura a las piernas */
    function mixta(p) { return p[1] < 392 ? tronco_(p) : pierna(p); }
    var f = { tronco: tronco_, brazo: brazo, pierna: pierna, mixta: mixta, cabeza: function (p) { return [p[0], p[1]]; } };
    return function (pieza, ps) {
      var g = f[pieza] || f.tronco;
      return ps.map(function (p) { var q = g(p); return p.length > 2 ? [q[0], q[1], p[2]] : q; });
    };
  }

  /* ── las piezas del cuerpo (mitad derecha del dibujo) ── */
  var CABEZA = sim([[200, 26], [216, 28], [226, 36], [231, 50], [232, 66], [230, 80], [226, 92], [220, 103], [212, 111], [205, 116], [200, 117]]);
  var OREJA = [[229, 66], [234, 63], [237.5, 69], [236.5, 80], [233.5, 90], [229, 92]];
  var CUELLO = [[212, 100], [221, 110], [223, 126], [227, 146], [200, 150], [173, 146], [177, 126], [179, 110], [188, 100]];
  var TRONCO = sim([[200, 132], [224, 136], [242, 148], [262, 156], [276, 160], [278, 176], [272, 206], [268, 222], [271, 238], [273, 254], [270, 274],
    [263, 296], [257, 316], [258, 334], [262, 350], [267, 368], [270, 386], [264, 400], [236, 404], [214, 406], [200, 408]]);
  var BRAZO = [[268, 157], [284, 159], [296, 164], [305, 176], [310, 195], [312, 216], [311, 236], [308, 252], [310, 268], [311, 286], [310, 302],
    [313, 316], [316, 334], [315, 352], [312, 372], [309, 388], [308, 400], [288, 400], [287, 384], [285, 366], [283, 346], [281.5, 326], [281, 310],
    [280.5, 296], [279.5, 278], [278.5, 260], [276, 242], [268, 224]];
  var MANO = [[288, 398], [285, 411], [283.5, 425], [283.3, 439], [284, 451], [285.5, 460], [288, 464.5], [290.5, 462.5, 'c'], [292, 469], [294.6, 472],
    [296.6, 470, 'c'], [298.4, 476], [301.4, 477.2], [303.4, 473.5, 'c'], [305.6, 472], [307.6, 466], [309, 455], [309.6, 444], [310.5, 438.5, 'c'],
    [314.5, 444.5], [318.5, 448], [321.6, 445.5], [321.4, 438], [319.2, 428], [316.2, 418], [312.4, 407], [308.5, 398]];
  var DEDOS = [[[289.6, 444], [290.5, 462]], [[295.6, 446], [296.6, 469]], [[302.2, 446], [303.4, 472]], [[285.5, 438], [291, 436.5], [298, 437], [306, 437.5]]];
  var PIERNA = [[202, 404], [236, 398], [262, 392], [269, 394], [271.5, 408], [270.5, 428], [267.5, 452], [263, 480], [258, 510], [253.5, 536],
    [250.5, 556], [251, 572], [254.5, 592], [256, 612], [254, 636], [248.5, 666], [243, 698], [239, 722], [237.5, 742], [220, 742], [220, 718],
    [218, 690], [215, 660], [212, 632], [211, 608], [213, 586], [216, 566], [217, 550], [216.5, 530], [215, 500], [212, 470], [209, 440], [206, 420]];
  var PIE_FRENTE = [[220, 738], [218, 750], [214.5, 761], [214.5, 769.5], [221, 774], [236, 775], [246, 772], [248, 764], [244, 752], [238.5, 738]];
  var PIE_ESPALDA = [[222, 736], [220, 752], [221.5, 766], [227.5, 772.5], [236, 772.5], [240.5, 765], [240.5, 750], [238.5, 736]];

  /* ── los músculos ──
     id, grupo (de los 12 para anotar), pieza (para la deformación), vista y su forma (mitad derecha).
     «fibras»: líneas finas en la dirección de las fibras, para dar volumen. */
  var M = [];
  /* los 12 grupos en que se anotan las series (los mismos de siempre: los datos guardados siguen valiendo) */
  var GRUPOS = ['pecho', 'dorsal', 'espalda_alta', 'hombros', 'biceps', 'triceps', 'antebrazo', 'core', 'gluteos', 'cuadriceps', 'isquios', 'pantorrilla'];

  function m(id, g, pieza, vista, forma, fibras) {
    if (GRUPOS.indexOf(g) < 0) throw new Error('grupo desconocido: ' + g);
    var formas = Array.isArray(forma[0][0]) ? forma : [forma];
    M.push({ id: id, g: g, pieza: pieza, vista: vista, formas: formas, fibras: fibras || [] });
  }

  function rev(a) { return a.slice().reverse(); }
  function cat() { var r = []; for (var i = 0; i < arguments.length; i++) r = r.concat(arguments[i]); return r; }
  function c(p) { return [p[0], p[1], 'c']; }

  /* ── costuras compartidas: dos músculos vecinos usan la misma línea, sin huecos ── */
  /* muslo, de frente */
  var MU_EXT = [[266, 402], [270.5, 414], [270.5, 430], [267.5, 452], [263, 480], [258, 510], [253.5, 536], [250, 552]];
  var MU_INT = [[202, 404], [206, 420], [209, 440], [212, 470], [214.5, 500], [213.5, 516]];
  var VL_RF = [[258, 400], [259, 428], [257, 460], [253, 494], [247, 522], [240, 546]];
  var RF_SA = [[250, 394], [243, 416], [236, 440], [231, 466]];
  var RF_VM = [[231, 466], [229, 496], [231, 524], [237, 543]];
  var SA_VM = [[231, 466], [225, 490], [220, 516], [217, 545]];
  var SA_AD = [[258, 352], [252, 372], [243, 398], [234, 424], [225, 452], [217, 482], [212, 510], [210.5, 536]];
  /* pierna, de frente */
  var PI_EXT = [[251, 574], [254.5, 592], [256, 612], [254, 636], [248.5, 666], [243, 698], [239.5, 718]];
  var PI_INT = [[214.5, 580], [212, 600], [211, 620], [212, 640], [214.5, 660], [217.5, 688], [219.5, 716]];
  var TIB_M = [[226, 590], [224, 620], [222.5, 660], [221, 700], [219.5, 734]];
  var TIB_L = [[231, 590], [230, 620], [228.5, 660], [226, 700], [223, 734]];
  var TA_PE = [[240, 588], [246.5, 606], [247, 632], [244, 660], [239, 688], [233, 712], [227, 734]];
  var GA_SO = [[213, 657], [217, 662], [223, 660]];
  /* brazo, de frente */
  var BR_INT = [[276, 242], [278.5, 260], [279.5, 278], [280.5, 296], [281, 303]];
  var TR_BI = [[280, 234], [283, 252], [284.5, 274], [286, 292], [288, 304]];
  var BI_BQ = [[301, 250], [304, 262], [305, 280], [302, 296], [298, 306]];
  var BR_EXT = [[307, 254], [310, 268], [311, 286], [310, 302]];
  var AN_EXT = [[310, 302], [313, 316], [316, 334], [315, 352], [312, 372], [309, 388], [308, 398]];
  var AN_INT = [[281, 310], [281.5, 326], [283, 346], [285, 366], [287, 384], [288, 398]];
  var BRQ_FL = [[304, 300], [306, 318], [307, 338], [305, 360], [302, 380], [300, 398]];
  /* muslo, de espaldas */
  var MP_EXT = [[268, 446], [270.5, 456], [270.5, 476], [267.5, 494], [263, 516], [258, 538], [252, 556]];
  var MP_INT = [[204.5, 440], [206.5, 452], [209, 472], [212, 490], [214.5, 510], [216.5, 530], [217, 548]];
  var AD_ST = [[220, 450], [221, 472], [218, 494], [214.5, 510]];
  var ST_BF = [[241, 450], [243, 474], [243, 502], [241, 528], [237, 553]];
  var BF_VL = [[264, 446], [267, 462], [265, 488], [261, 514], [255, 538], [249, 556]];
  /* pierna, de espaldas */
  var PP_EXT = [[251, 576], [254.5, 594], [256, 612], [254, 636], [248.5, 666], [243, 698], [239.5, 718]];
  var PP_INT = [[213, 576], [211, 600], [210.5, 620], [211.5, 640], [214.5, 660], [217.5, 688], [219.5, 716]];
  var GM_GL = [[232, 571], [233, 600], [233, 630], [232, 655], [230, 669]];
  var GA_SO_P = [[211.5, 640], [216, 656], [222, 667], [230, 669], [238, 664], [246, 654], [252.5, 640]];
  var SO_PE = [[251, 602], [252.5, 640], [249, 666], [244, 692], [239.5, 712]];
  /* brazo, de espaldas */
  var AP_EXT = [[310, 302], [313, 316], [316, 334], [315, 352], [312, 372], [309, 388], [308, 398]];
  var FL_EX = [[290, 306], [291, 330], [291, 356], [292, 380], [294, 398]];

  /* DE FRENTE */
  m('trapecio_sup', 'espalda_alta', 'tronco', 'frente',
    [[222, 121], [229, 132], [241, 142], [257, 150], [272, 156], [277, 160], [262, 160.5], [245, 157], [231, 152.5], [224, 146], [222, 134]],
    [[[226, 134], [244, 148], [266, 157]]]);
  m('deltoides_ant', 'hombros', 'brazo', 'frente',
    [[251, 157.5], [268, 158.5], [284, 161.5], [291, 180], [297, 206], [301, 232], c([304.5, 249]), [296, 239], [286, 223], [275, 205], [263, 186], [253, 170]],
    [[[262, 166], [281, 198], [298, 240]], [[274, 164], [289, 196], [300, 236]]]);
  m('deltoides_lat', 'hombros', 'brazo', 'frente',
    [[284, 161.5], [296, 164.5], [305, 176], [310, 195], [312, 216], [311, 235], c([305.5, 250]), [304, 235], [301, 212], [296, 188], [290, 172]],
    [[[294, 168], [304, 200], [306, 240]]]);
  m('pectoral_sup', 'pecho', 'tronco', 'frente',
    [[205, 153.5], [224, 154.5], [242, 157], [252, 161], [262, 180], [272, 200], c([283, 220]), [270, 210], [252, 196], [234, 185], [216, 177.5], [205, 175]],
    [[[210, 160], [246, 178], [278, 214]], [[210, 168], [244, 186], [278, 216]]]);
  m('pectoral', 'pecho', 'tronco', 'frente',
    [[205, 175], [216, 177.5], [234, 185], [252, 196], [270, 210], c([283, 220]), [281, 227], [269, 233], [255, 240.5], [239, 246.5], [222, 247], [210, 243], [204.5, 236]],
    [[[208, 190], [244, 204], [279, 222]], [[208, 210], [246, 218], [279, 224]], [[210, 232], [246, 234], [278, 226]]]);
  m('dorsal_ancho', 'dorsal', 'tronco', 'frente',
    [[268.5, 224], [271.5, 238], [273.5, 254], [270.5, 274], [263.5, 296], c([261, 300]), [262.5, 286], [265.5, 270], [266.5, 254], [265, 238]]);
  m('oblicuos', 'core', 'tronco', 'frente',
    [[234, 251], [247, 247], [258, 247.5], [264.5, 254], [266, 270], [263, 288], [259, 303], [257, 318], [258.5, 334], c([262.5, 348]), [250, 362], [235, 377],
      c([221, 392]), [225.5, 370], [229.5, 340], [232.5, 310], [234, 280]],
    [[[240, 266], [252, 292], [258, 330]], [[236, 292], [246, 320], [250, 354]]]);
  m('serrato', 'espalda_alta', 'tronco', 'frente', [
    [[255, 243.5], [264.5, 239.5], [267, 246], [260, 250.5], [252.5, 253], [250.5, 248.5]],
    [[255.5, 256], [265.5, 252.5], [266.5, 259], [259, 263.5], [251.5, 266], [249.5, 261]],
    [[255, 268.5], [264.5, 265.5], [265, 272], [257.5, 276.5], [250.5, 279], [248.5, 274]],
    [[254, 281], [262.5, 278.5], [262, 285], [255.5, 289], [249, 291], [247.5, 286]]]);
  m('recto_abdominal', 'core', 'tronco', 'frente',
    [[203, 240], [214, 242.5], [228, 246.5], [234, 251], [234, 272], [232.5, 300], [229.5, 330], [224.5, 360], [218, 385], [212.5, 399], [204.5, 401], [203, 382]]);
  m('gluteo_medio', 'gluteos', 'pierna', 'frente',
    [[262, 352], [269, 362], [272, 380], [272, 396], c([266, 402]), c([258, 400]), [258, 380], [257.5, 364]]);
  m('aductores', 'gluteos', 'pierna', 'frente',
    cat([c([203, 404])], MU_INT, rev(SA_AD.slice(2)), [[230, 402], [214, 404]]),
    [[[210, 412], [216, 444], [214, 482]], [[222, 408], [226, 432], [220, 466]]]);
  m('vasto_lateral', 'cuadriceps', 'pierna', 'frente',
    cat(MU_EXT, [c([244, 551])], rev(VL_RF)),
    [[[264, 420], [261, 472], [251, 534]]]);
  m('recto_femoral', 'cuadriceps', 'pierna', 'frente',
    cat([c([253, 388])], VL_RF, [c([238, 546])], rev(RF_VM), rev(RF_SA)),
    [[[249, 402], [246, 462], [236, 530]], [[254, 412], [252, 466], [242, 524]], [[243, 410], [238, 462], [232, 522]]]);
  m('vasto_medial', 'cuadriceps', 'pierna', 'frente',
    cat(RF_VM, [[236, 552], [229, 558], [221.5, 557], c([216.5, 549])], rev(SA_VM)),
    [[[226, 490], [229, 522], [227, 552]]]);
  m('sartorio', 'cuadriceps', 'pierna', 'frente',
    cat([c([262, 352]), [257, 370]], RF_SA, SA_VM, [c([213.5, 553])], rev(SA_AD)));
  m('tibial_anterior', 'pantorrilla', 'pierna', 'frente',
    cat(TIB_L, [c([225, 735])], rev(TA_PE)),
    [[[237, 600], [238, 650], [229, 714]]]);
  m('peroneos', 'pantorrilla', 'pierna', 'frente',
    cat(TA_PE.slice(0, 6), [c([237, 722])], rev(PI_EXT.slice(1))),
    [[[248, 610], [248, 650], [240, 700]]]);
  m('gastrocnemio', 'pantorrilla', 'pierna', 'frente',
    cat(PI_INT.slice(0, 5), GA_SO, rev(TIB_M.slice(0, 2)), [[225, 590], c([218, 582])]),
    [[[218, 596], [219, 628], [217, 654]]]);
  m('soleo', 'pantorrilla', 'pierna', 'frente',
    cat(rev(GA_SO), PI_INT.slice(5), [c([220, 726])], rev(TIB_M.slice(2, 4)), [[223, 660]]));
  m('biceps', 'biceps', 'brazo', 'frente',
    cat([c([289, 229])], rev(TR_BI).reverse(), [c([292, 307])], rev(BI_BQ)),
    [[[288, 240], [294, 268], [294, 300]], [[285, 250], [289, 276], [291, 300]], [[294, 240], [300, 266], [298, 294]]]);
  m('braquial', 'biceps', 'brazo', 'frente',
    cat(BI_BQ.slice(1), [c([304, 305])], rev(BR_EXT.slice(1))));
  m('triceps', 'triceps', 'brazo', 'frente',
    cat(BR_INT.slice(0, 4), [c([282.5, 302])], rev(TR_BI.slice(0, 4))));
  m('braquiorradial', 'antebrazo', 'brazo', 'frente',
    cat(AN_EXT, [c([303, 398])], rev(BRQ_FL)),
    [[[309, 308], [311, 346], [306, 386]]]);
  m('flexores', 'antebrazo', 'brazo', 'frente',
    cat([c([288, 306])], BRQ_FL, [c([294, 399])], rev(AN_INT)),
    [[[288, 314], [294, 346], [293, 390]], [[295, 314], [300, 346], [297, 388]]]);

  /* DE ESPALDAS */
  m('erectores', 'core', 'tronco', 'espalda',
    [[203.5, 272], [212, 270], [220, 282], [224.5, 306], [225, 334], [221, 358], [214.5, 372], [204, 375.5], [203.5, 330]],
    [[[208, 282], [214, 326], [210, 368]], [[214, 286], [220, 326], [216, 362]]]);
  m('romboides', 'espalda_alta', 'tronco', 'espalda',
    [c([229, 218]), [237.5, 205], [241, 216], [241, 236], [238, 250], [230, 256], c([222, 254.5]), [224.5, 236]],
    [[[226, 238], [233, 224], [239, 214]], [[225, 250], [233, 238], [240, 228]]]);
  m('dorsal_ancho', 'dorsal', 'tronco', 'espalda',
    [c([204, 262]), [214, 257], [228, 256], [243, 252], [257, 245], [269, 236], c([277, 230]), [276.5, 246], [274.5, 262], [271, 280], [265.5, 300], [262, 318],
      [261, 336], c([259, 348]), [246, 345], [232, 340], [226.5, 326], [225.5, 306], [220, 288], [207, 276]],
    [[[212, 270], [244, 262], [274, 238]], [[228, 296], [252, 280], [273, 248]], [[234, 326], [256, 306], [272, 258]], [[246, 340], [260, 322], [270, 272]]]);
  m('redondo_mayor', 'dorsal', 'tronco', 'espalda',
    [[244, 238.5], [256, 234], [268, 228.5], [276.5, 226.5], [278, 234], [270, 242], [258, 250], [246, 254.5], [240.5, 248]],
    [[[246, 247], [262, 240], [276, 231]]]);
  m('manguito', 'hombros', 'tronco', 'espalda',
    [[241, 196], [256, 190.5], [270, 190], [276.5, 198], [274.5, 212], [266, 224], [254, 232], [244, 236], [241, 224], [239.5, 210]],
    [[[244, 214], [258, 206], [272, 200]], [[246, 228], [260, 218], [272, 208]]]);
  m('oblicuos', 'core', 'tronco', 'espalda',
    [[261, 302], [264.5, 314], [266, 332], [264, 346], [259.5, 350], [258, 334], [259, 316]]);
  m('trapecio_inf', 'espalda_alta', 'tronco', 'espalda',
    [[201, 200], [212, 198], [226, 191], c([236, 192.5]), [232, 214], [222.5, 240], [212.5, 270], [204.5, 296], c([201, 300])],
    [[[206, 214], [222, 204], [233, 196]], [[204, 250], [218, 222], [232, 200]]]);
  m('trapecio_medio', 'espalda_alta', 'tronco', 'espalda',
    [[201, 146.5], [214, 152], [230, 160], [246, 164], [262, 164], c([273, 166]), [256, 175], [240, 183], [226, 191], [212, 198], [201, 200]],
    [[[206, 162], [236, 172], [264, 168]], [[206, 184], [232, 182], [258, 172]]]);
  m('trapecio_sup', 'espalda_alta', 'tronco', 'espalda',
    [c([201, 86]), [210, 90], [219, 104], [225.5, 126], [240, 142], [258, 152], c([277, 160]), [262, 164], [246, 164], [230, 160], [214, 152], [204, 146.5], [201, 120]],
    [[[204, 100], [222, 138], [262, 158]], [[206, 128], [232, 150], [268, 161]]]);
  m('deltoides_post', 'hombros', 'brazo', 'espalda',
    [[277, 163], [287, 168], [296, 184], [301, 206], [304, 230], c([305.5, 249]), [297, 239], [284, 222], [268, 206], [253, 194], [241, 186], [257, 176]],
    [[[250, 186], [280, 205], [302, 244]], [[264, 178], [289, 199], [303, 240]]]);
  m('deltoides_lat', 'hombros', 'brazo', 'espalda',
    [[284, 161.5], [296, 164.5], [305, 176], [310, 195], [312, 216], [311, 235], c([305.5, 250]), [305, 230], [303, 206], [298, 186], [291, 170]],
    [[[294, 168], [305, 200], [306, 240]]]);
  m('gluteo_medio', 'gluteos', 'pierna', 'espalda',
    [[234, 349.5], [250, 346.5], [262.5, 350.5], [270, 362], [271, 378], c([267.5, 391]), [259, 383], [250, 372], [241, 362], c([231, 355])],
    [[[240, 354], [256, 364], [267, 382]], [[252, 350], [263, 360], [270, 374]]]);
  m('gluteo_mayor', 'gluteos', 'pierna', 'espalda',
    [c([203.5, 364]), [216, 359], [231, 355], [241, 362], [250, 372], [259, 383], [267.5, 392], [269, 408], [267, 424], [260.5, 435.5], [248, 442.5], [232, 445.5],
      [217, 443.5], [206.5, 437.5], [202.5, 416], [203, 390]],
    [[[208, 382], [238, 402], [262, 418]], [[208, 404], [236, 420], [260, 430]], [[210, 428], [232, 436], [250, 440]]]);
  m('aductores', 'gluteos', 'pierna', 'espalda',
    cat([c([205, 440]), [212, 446]], AD_ST, [c([214, 512])], rev(MP_INT.slice(1, 5))));
  m('semitendinoso', 'isquios', 'pierna', 'espalda',
    cat([[230, 449]], ST_BF, [c([228, 557]), [221, 552]], rev(MP_INT.slice(4, 7)).reverse().reverse(), rev(AD_ST)),
    [[[230, 458], [233, 502], [230, 548]]]);
  m('biceps_femoral', 'isquios', 'pierna', 'espalda',
    cat([[252, 447]], BF_VL, [c([244, 555])], rev(ST_BF)),
    [[[252, 456], [255, 500], [247, 548]]]);
  m('vasto_lateral', 'cuadriceps', 'pierna', 'espalda',
    cat(MP_EXT, rev(BF_VL)));
  m('gastrocnemio', 'pantorrilla', 'pierna', 'espalda', [
    cat([[222, 569]], GM_GL, rev(GA_SO_P.slice(0, 4)), PP_INT.slice(0, 4).reverse().reverse().reverse()),
    cat([[244, 569], [252, 582]], SO_PE.slice(0, 2), rev(GA_SO_P.slice(3)), rev(GM_GL))],
    [[[218, 580], [221, 620], [221, 660]], [[241, 580], [245, 618], [239, 656]]]);
  m('soleo', 'pantorrilla', 'pierna', 'espalda',
    cat(GA_SO_P, SO_PE.slice(2), [[236, 716], [228, 716]], rev(PP_INT.slice(4))));
  m('peroneos', 'pantorrilla', 'pierna', 'espalda',
    cat(SO_PE, rev(PP_EXT.slice(1))));
  m('triceps', 'triceps', 'brazo', 'espalda',
    cat([[279, 234], [291, 231], [301, 240]], BR_EXT.slice(0, 3).map(function (p) { return [p[0] - 1, p[1]]; }), [c([308, 296]), [300, 304], [288, 305]], rev(BR_INT.slice(1, 4))),
    [[[285, 242], [288, 272], [290, 298]], [[296, 242], [301, 270], [299, 296]]]);
  m('extensores', 'antebrazo', 'brazo', 'espalda',
    cat([[296, 305], [303, 303]], [[311, 312], [314, 326]], AP_EXT.slice(3), [c([300, 398])], rev(FL_EX)),
    [[[298, 314], [301, 350], [299, 390]], [[305, 318], [307, 350], [303, 388]]]);
  m('flexores', 'antebrazo', 'brazo', 'espalda',
    cat([[284, 306]], FL_EX, [c([289, 399])], rev(AN_INT.slice(0, 5)).map(function (p) { return [p[0] + 0.5, p[1]]; })));
  m('braquiorradial', 'antebrazo', 'brazo', 'espalda',
    [[308, 292], [312, 304], [315, 322], c([314.5, 336]), [311, 326], [309, 310]]);

  /* ── detalles que no son de ningún grupo: tendones, huesos, aponeurosis ── */
  var DETALLE = {
    frente: [
      { pieza: 'tronco', forma: [[224, 96], [229, 104], [220, 124], [210, 146], [204.5, 148.5], [206, 140], [214, 120]], tono: 'tendon' },
      { pieza: 'pierna', forma: [[224, 544], [236, 542], [243, 550], [243, 562], [238, 572], [230, 573], [224, 566], [222.5, 554]], tono: 'hueso' },
      { pieza: 'pierna', forma: [[228, 572], [237, 572], [236, 588], [229, 588]], tono: 'tendon' },
      { pieza: 'pierna', forma: [[228, 590], [233, 592], [229, 650], [225.5, 712], [222, 734], [220, 712], [223, 650]], tono: 'hueso' },
      { pieza: 'brazo', forma: [[283, 300], [291, 304], [298, 301], [302, 305], [293, 310], [285, 307]], tono: 'tendon' }
    ],
    espalda: [
      { pieza: 'tronco', forma: [[201, 302], [209, 318], [222, 336], [238, 348], [222, 356], [206, 360], [201, 362]], tono: 'tendon' },
      { pieza: 'pierna', forma: [[226, 553], [240, 553], [247.5, 568], [236, 580], [224, 578], [218.5, 566]], tono: 'tendon' },
      { pieza: 'pierna', forma: [[224, 700], [234, 700], [232.5, 742], [226.5, 742]], tono: 'tendon' },
      { pieza: 'brazo', forma: [[285, 286], [299, 284], [301, 302], [293, 309], [287, 304]], tono: 'tendon' },
      { pieza: 'tronco', forma: [[238, 188], [256, 178], [276, 163], [274, 168], [254, 184], [240, 193]], tono: 'hueso' }
    ]
  };

  /* líneas de detalle: las intersecciones del recto del abdomen; de espaldas, el surco de la columna */
  var LINEAS = {
    frente: [
      { pieza: 'tronco', ps: [[204, 268], [214, 266.5], [226, 268], [233.5, 270]] },
      { pieza: 'tronco', ps: [[203.5, 294], [214, 292.5], [226, 294], [232.5, 296]] },
      { pieza: 'tronco', ps: [[203.5, 321], [213, 320], [224, 321.5], [230.5, 323]] }
    ],
    espalda: []
  };

  raiz.TG_FIGURA_GEO = {
    CX: CX, GRUPOS: GRUPOS, curva: curva, linea: linea, espejo: espejo, espejoP: espejoP, sim: sim, interp: interp, deformador: deformador,
    CABEZA: CABEZA, OREJA: OREJA, CUELLO: CUELLO, TRONCO: TRONCO, BRAZO: BRAZO, MANO: MANO, DEDOS: DEDOS, PIERNA: PIERNA,
    PIE_FRENTE: PIE_FRENTE, PIE_ESPALDA: PIE_ESPALDA, MUSCULOS: M, DETALLE: DETALLE, LINEAS: LINEAS
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* figura-aspecto.js — lo que se viste y se lleva en el personaje de «Su cuerpo»: ropa, calzado,
   prótesis, pelo, cara, barba, gorra o pañuelo, gafas y audífono. Coordenadas del mismo lienzo
   que figura.js (cabeza de y 26 a 117, centro x 200; ojos en y 70), mitad derecha del dibujo.
   Expone TG_FIGURA_ASP. */
(function (raiz) {
  'use strict';
  var G = raiz.TG_FIGURA_GEO, CX = G.CX, sim = G.sim, espejo = G.espejo;
  function c(p) { return [p[0], p[1], 'c']; }
  function elipse(cx, cy, rx, ry, n) {
    var ps = []; n = n || 14;
    for (var i = 0; i < n; i++) { var t = i / n * Math.PI * 2; ps.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]); }
    return ps;
  }
  /* un borde ondulado (rizos): puntos sobre una elipse con radio alterno */
  function onda(cx, cy, rx, ry, a0, a1, n, amp) {
    var ps = [];
    for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n, k = i % 2 ? -amp * 0.5 : amp; ps.push([cx + (rx + k) * Math.cos(a), cy + (ry + k) * Math.sin(a)]); }
    return ps;
  }

  /* ── la ropa de arriba (tronco y mangas, mitad derecha; las mangas van con la pieza «brazo») ── */
  var HOMBRO_PRENDA = [[223, 143], [242, 149], [262, 155.5], [279, 159.5]];
  var LADO_PRENDA = [[272, 224], [275, 244], [274, 268], [268.5, 292], [262.5, 316], [262.5, 334], [265.5, 350], [268.5, 368], [269.5, 376], [234, 379], [200, 380]];
  var ARRIBA = {
    camiseta: {
      frente: sim([[200, 151], [213, 149.5]].concat(HOMBRO_PRENDA, [[281.5, 176], [276.5, 204]], LADO_PRENDA)),
      espalda: sim([[200, 138], [214, 138.5]].concat(HOMBRO_PRENDA, [[281.5, 176], [276.5, 204]], LADO_PRENDA)),
      manga: [[264, 155], [285, 157.5], [299, 162.5], [309.5, 176], [315, 196], [316.5, 217], [315.5, 238], [314, 256], [298, 259], [281, 256.5], [277.5, 244],
        [272, 230], [265, 221], [261, 200]]
    },
    manga_larga: {
      frente: null, espalda: null,
      manga: [[264, 155], [285, 157.5], [299, 162.5], [309.5, 176], [315, 196], [316.5, 217], [315.5, 238], [313.5, 256], [314.5, 272], [315.5, 290], [314.5, 304],
        [317.5, 318], [320.5, 336], [319.5, 354], [316.5, 374], [313.5, 390], [312.8, 397], [287, 398], [286, 384], [284, 366], [282, 346], [280.5, 326],
        [280, 310], [279.5, 296], [278.5, 278], [277.5, 260], [275, 242], [267, 224], [261, 200]]
    },
    tirantes: {
      frente: sim([[200, 170], [210, 165.5], [218.5, 150], c([232, 151.5]), [236.5, 170], [244, 196], [254, 216], [266, 230], [273, 240], [274.5, 262], [269.5, 288],
        [263.5, 314], [262.5, 334], [265.5, 350], [268.5, 368], [269.5, 376], [234, 379], [200, 380]]),
      espalda: sim([[200, 160], [212, 156], [218.5, 146], c([232, 148]), [237, 168], [246, 194], [256, 214], [267, 230], [273, 240], [274.5, 262], [269.5, 288],
        [263.5, 314], [262.5, 334], [265.5, 350], [268.5, 368], [269.5, 376], [234, 379], [200, 380]]),
      manga: null
    },
    top: {
      frente: sim([[200, 204], [213, 194], [221, 160], c([232, 161]), [238.5, 186], [250, 210], [265, 227], [271.5, 240], [272, 257], [250, 261], [224, 263], [200, 263]]),
      espalda: sim([[200, 176], [213, 168], [220, 150], c([231, 151]), [236, 172], [250, 204], [266, 226], [271.5, 240], [272, 257], [250, 261], [224, 262], [200, 262]]),
      manga: null
    }
  };
  ARRIBA.manga_larga.frente = ARRIBA.camiseta.frente;
  ARRIBA.manga_larga.espalda = ARRIBA.camiseta.espalda;
  /* el cuello de la prenda (una línea más oscura) */
  var ESCOTE = {
    camiseta: { frente: [[187, 149.5], [193, 155], [200, 156.5], [207, 155], [213, 149.5]], espalda: [[186, 138.5], [200, 141.5], [214, 138.5]] },
    tirantes: { frente: [[210, 165.5], [204, 170.5], [200, 171], [196, 170.5], [190, 165.5]], espalda: [[212, 156], [200, 161], [188, 156]] },
    top: { frente: [[213, 194], [206, 201], [200, 205], [194, 201], [187, 194]], espalda: [[213, 168], [200, 177], [187, 168]] }
  };
  ESCOTE.manga_larga = ESCOTE.camiseta;

  /* ── la ropa de abajo (cintura y piernas; «mixta»: por encima de y 392 se deforma como el tronco) ── */
  var ABAJO = {
    corto: sim([[200, 340], [232, 338], [260, 336], [266, 350], [272, 372], [274, 396], [273.5, 420], [271.5, 446], [270, 468], [242, 472.5], c([214, 467.5]),
      [210.5, 440], [207, 420], [200, 413]]),
    mallas_cortas: sim([[200, 342], [232, 340], [259, 338], [264.5, 350], [270, 370], [272.3, 392], [272.3, 412], [270.8, 432], [268.5, 452], [265.5, 478],
      [263.5, 492], [238, 496.5], c([215.5, 492]), [212, 470], [209.5, 440], [206.5, 420], [200, 411]]),
    mallas: sim([[200, 342], [232, 340], [259, 338], [264.5, 350], [270, 370], [272.3, 392], [272.3, 410], [271.3, 430], [268.5, 452], [264, 480], [259, 510],
      [254.5, 536], [251.5, 556], [252, 572], [255.5, 592], [257, 612], [255, 636], [249.5, 666], [244, 698], [240, 722], [238.8, 735], c([219, 736]), [219, 718],
      [217, 690], [214, 660], [211, 632], [210, 608], [212, 586], [215, 566], [216, 550], [215.5, 530], [214, 500], [211, 470], [208, 440], [205.5, 420], [200, 411]]),
    largo: sim([[200, 340], [232, 338], [260, 336], [267, 350], [273, 372], [275, 396], [274.5, 420], [272.5, 446], [269.5, 476], [265.5, 506], [261.5, 534],
      [258.5, 560], [259, 590], [259, 620], [257, 650], [254, 680], [250.5, 710], [248.5, 739], c([216, 741]), [215, 712], [214, 684], [212, 654], [211, 624],
      [211, 594], [213, 566], [213, 540], [211, 510], [209, 480], [207, 450], [205, 424], [200, 414]])
  };
  var CINTURA = { corto: 340, mallas_cortas: 342, mallas: 342, largo: 340 };

  /* ── calzado ── */
  var CALZADO = {
    zapatillas: {
      frente: [[218.5, 735], [216.5, 746], [212.5, 758], [212, 768.5], [219, 775], [236, 776.5], [248, 773.5], [250.5, 765.5], [247.5, 752], [240.5, 736]],
      espalda: [[219.5, 734], [218, 750], [219, 766], [226, 774], [236.5, 774], [242.5, 766.5], [243, 750], [240.5, 734]],
      suela: { frente: [[212.3, 766], [250.4, 763.5]], espalda: [[218.8, 765], [243, 765]] }
    },
    botas: {
      frente: [[218.5, 700], [218.5, 722], [216.5, 746], [212.5, 758], [212, 768.5], [219, 775], [236, 776.5], [248, 773.5], [250.5, 765.5], [247.5, 750], [243.5, 726], [244, 700]],
      espalda: [[218.5, 700], [218, 724], [218, 750], [219, 766], [226, 774], [236.5, 774], [242.5, 766.5], [243, 750], [243.5, 724], [244, 700]],
      suela: { frente: [[212.3, 766], [250.4, 763.5]], espalda: [[218.8, 765], [243, 765]] }
    }
  };

  /* ── prótesis (lado derecho del dibujo; se refleja si toca) ── */
  var PROTESIS = {
    /* encaje bajo la rodilla, tubo y pie */
    pierna: {
      corte: [[202, 404], [236, 398], [262, 392], [269, 394], [271.5, 408], [270.5, 428], [267.5, 452], [263, 480], [258, 510], [253.5, 536], [250.5, 556],
        [251, 572], [252, 590], [216, 590], [216, 566], [217, 550], [216.5, 530], [215, 500], [212, 470], [209, 440], [206, 420]],
      encaje: [[217, 572], [251, 572], [251.5, 592], [246, 612], [238, 622], [230, 622], [222, 612], [216.5, 592]],
      tubo: [[230.5, 620], [237.5, 620], [236.5, 738], [231.5, 738]],
      pie: [[221, 736], [244, 736], [248, 752], [250, 766], [244, 774], [222, 774], [214, 768], [215, 752]]
    },
    /* encaje bajo el codo, antebrazo de carcasa y mano */
    brazo: {
      corte: [[268, 157], [284, 159], [296, 164], [305, 176], [310, 195], [312, 216], [311, 236], [308, 252], [310, 268], [311, 286], [310, 302], [311, 314],
        [281, 314], [281, 310], [280.5, 296], [279.5, 278], [278.5, 260], [276, 242], [268, 224]],
      encaje: [[281, 300], [311, 300], [314, 318], [312, 336], [304, 346], [292, 346], [284.5, 336], [281.5, 318]],
      tubo: [[293.5, 342], [302, 342], [304, 392], [295, 392]],
      mano: [[290.5, 390], [306.5, 390], [310, 402], [311.5, 418], [309.5, 436], [306, 452], [301, 458], [295, 456], [290.5, 446], [287.5, 428], [287.5, 408]]
    }
  };

  /* ── el pelo ── (atras: detrás de la cabeza y del cuerpo; delante: encima de la cabeza) */
  var CASCO = {   /* el pelo pegado al cráneo, con la línea de nacimiento en la frente */
    frente: sim([[200, 22.5], [218, 24.5], [229.5, 33], [234.5, 47], [235.5, 62], [233, 70], [230.5, 60], [226, 48], [214, 41], [200, 40]]),
    espalda: sim([[200, 22.5], [218, 24.5], [229.5, 33], [234.5, 47], [235.5, 64], [233.5, 84], [227, 100], [214, 107], [200, 108.5]])
  };
  function pelo(estilo, vista) {
    var F = vista !== 'espalda', r = { atras: [], delante: [], encima: [], opacidad: 1, tapaOrejas: false };
    if (estilo === 'calvo') return r;
    if (estilo === 'rapado') {
      r.opacidad = 0.62;
      r.delante.push(F ? sim([[200, 25], [217, 27], [227.5, 35], [232, 48], [232.8, 63], [231, 68], [228.5, 58], [224.5, 48], [213.5, 42.5], [200, 42]])
                       : sim([[200, 25], [217, 27], [227.5, 35], [232, 48], [232.8, 64], [231, 84], [225, 99], [213, 106], [200, 107.5]]));
    } else if (estilo === 'corto') {
      r.delante.push(F ? sim([[200, 19], [219, 21.5], [231.5, 31], [236.5, 46], [237, 62], [234, 70], [231, 58], [226.5, 46.5], [214, 39], [205, 41], [200, 37.5]])
                       : sim([[200, 19], [219, 21.5], [231.5, 31], [236.5, 46], [237, 64], [234.5, 86], [228, 101], [215, 108.5], [200, 110]]));
    } else if (estilo === 'medio') {
      r.tapaOrejas = true;
      r.delante.push(F ? sim([[200, 18], [220, 20.5], [233.5, 31], [239, 48], [240, 70], [239.5, 92], [236, 106], [230.5, 103], [231.5, 84], [231, 64], [227, 50],
        [216, 42], [204, 44], [200, 41]])
                       : sim([[200, 18], [220, 20.5], [233.5, 31], [239, 48], [240, 72], [240, 96], [236, 112], [220, 117], [200, 118.5]]));
    } else if (estilo === 'largo') {
      r.tapaOrejas = true;
      if (F) {
        r.atras.push(sim([[200, 24], [226, 28], [240, 50], [243, 92], [247, 136], [250, 168], [243, 182], [200, 186]]));
        r.delante.push(sim([[200, 18], [220, 20.5], [233.5, 31], [239, 48], [240, 72], [240.5, 104], [244, 132], [246, 158], [239, 170], [232.5, 160], [231, 128],
          [231.5, 92], [229, 62], [222, 48], [210, 42], [200, 43]]));
      } else r.delante.push(sim([[200, 18], [220, 20.5], [233.5, 31], [239, 48], [240.5, 76], [243, 110], [247, 146], [250, 172], [243, 184], [200, 188]]));
    } else if (estilo === 'rizado') {
      r.tapaOrejas = true;
      var arco = onda(200, 66, 41, 46, -Math.PI / 2, Math.PI * 0.16, 9, 3);
      if (F) r.delante.push(sim(arco.concat([[236, 98], [230.5, 100], [231, 82], [230, 62], [224, 48], [214, 44], [207, 47], [200, 44]])));
      else r.delante.push(sim(arco.concat([[238, 100], [232, 110], [216, 115], [200, 116]])));
    } else if (estilo === 'afro') {
      r.tapaOrejas = true;
      var circ = onda(200, 58, 54, 52, 0, Math.PI * 2, 24, 2.8).slice(0, 24);
      if (F) {
        r.atras.push(circ);
        var a0 = Math.PI * 0.12, alto = onda(200, 58, 54, 52, a0, -Math.PI - a0, 12, 2.8);
        r.delante.push(alto.concat([[152, 74], [158, 58], [170, 48], [186, 46], [200, 42], [214, 46], [230, 48], [242, 58], [248, 74]]));
      } else r.delante.push(circ);
    } else if (estilo === 'mono') {
      var bollo = F ? elipse(200, 16, 13.5, 12) : elipse(200, 36, 14.5, 13);
      if (F) { r.delante.push(bollo); r.delante.push(CASCO.frente); }
      else { r.delante.push(CASCO.espalda); r.encima.push(bollo); }
    } else if (estilo === 'coleta') {
      if (F) r.atras.push([[212, 40], [226, 46], [236, 70], [241, 104], [238, 136], [231, 124], [229.5, 98], [222, 70], [208, 50]]);
      r.delante.push(CASCO[F ? 'frente' : 'espalda']);
      if (!F) r.encima.push([[193, 42], [207, 42], [213.5, 70], [211.5, 108], [205, 146], [195, 146], [188.5, 108], [186.5, 70]]);
    } else if (estilo === 'trenzas') {
      r.delante.push(CASCO[F ? 'frente' : 'espalda']);
      r.trenzas = [];
      var x0 = F ? 231 : 212, x1 = F ? 238 : 217, y0 = F ? 80 : 88, y1 = F ? 170 : 176, n = 8;
      for (var i = 0; i < n; i++) {
        var t = (i + 0.5) / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
        r.trenzas.push(elipse(x, y, 6.2 - i * 0.22, 7.2, 12));
      }
    }
    return r;
  }

  /* ── la barba (solo de frente) ── */
  var BARBA = {
    bigote: sim([[200, 93.2], [206.5, 92.2], [213, 94.6], [215, 98.4], [208.6, 97.4], [200, 96.8]]),
    perilla: sim([[200, 99], [205.5, 98.6], [210, 101], [211.2, 106.5], [208.6, 114], [204, 118.8], [200, 119.8]]),
    corta: sim([[200, 92.6], [207.5, 92.2], [214.5, 94.8], [222.5, 88.5], [228.5, 74], [231, 75], [230, 92], [222.5, 106], [211, 115.5], [200, 118.5]]),
    larga: sim([[200, 92.6], [207.5, 92.2], [214.5, 94.8], [222.5, 88.5], [228.5, 74], [231.5, 75], [231, 96], [226, 114], [214.5, 128], [200, 133]])
  };

  /* ── gorra y pañuelo ── */
  var CABEZA = {
    gorra: {
      frente: { copa: sim([[200, 17.5], [219, 19.5], [231.5, 28], [237, 42], [237.5, 54], [226, 52], [212, 50.5], [200, 50.5]]),
                visera: sim([[200, 49], [216, 49.6], [233, 52.5], [244, 57], [240, 61.5], [222, 59], [200, 58.6]]) },
      espalda: { copa: sim([[200, 17.5], [219, 19.5], [231.5, 28], [237, 42], [237.8, 58], [228, 60], [212, 61], [200, 61]]),
                 visera: null, cierre: elipse(200, 55, 8, 5, 10) }
    },
    panuelo: {
      frente: { copa: sim([[200, 18.5], [219, 20.5], [232, 30], [237.5, 46], [238, 64], [234.5, 68], [229, 52], [218, 44], [200, 42]]), nudo: null },
      espalda: { copa: sim([[200, 18.5], [219, 20.5], [232, 30], [237.5, 46], [238, 66], [233.5, 82], [222, 92], [200, 94]]),
                 nudo: [[194, 88], [206, 88], [210, 96], [216, 122], [208, 124], [200, 100], [192, 124], [184, 122], [190, 96]] }
    }
  };

  raiz.TG_FIGURA_ASP = {
    ARRIBA: ARRIBA, ESCOTE: ESCOTE, ABAJO: ABAJO, CINTURA: CINTURA, CALZADO: CALZADO, PROTESIS: PROTESIS,
    pelo: pelo, BARBA: BARBA, CABEZA: CABEZA, elipse: elipse
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* figura-svg.js — monta el SVG del personaje con la geometría de figura.js y el aspecto de figura-aspecto.js.
   Modo «musculos»: un maniquí pizarra con unos treinta músculos con volumen (degradado radial por
   nivel, fibras finas y juntas), del gris al rosa, al naranja y al amarillo según las series de la
   semana; con «cara», la cabeza es la de la persona.
   TG_FIGURA.svg({ vista, modo, aspecto, niveles, sel, cara, id, etiqueta, viewBox }) → texto '<svg …>'. */
(function (raiz) {
  'use strict';
  var G = raiz.TG_FIGURA_GEO, curva = G.curva, linea = G.linea, espejo = G.espejo;

  /* diez tonos propios («Tono 1» a «Tono 10») y uno no realista, para quien no quiera representarse */
  var PIEL = ['#F6E1D3', '#EFCDB4', '#E5B897', '#D9A57E', '#C68A62', '#AD7350', '#8F5B3D', '#74472F', '#5A3623', '#432618', '#AEB6CF'];
  var PELO_COLOR = ['#1F1A17', '#3B2A20', '#6B4630', '#A07845', '#D8B26E', '#A8492A', '#8E8E8E', '#E3E1DC', '#3D6FD1', '#D76A9F'];
  var ROPA_COLOR = ['#1D2230', '#7C8796', '#EEF0F3', '#1F3B73', '#2F80ED', '#1FB5A8', '#3E9B4F', '#D4AF37', '#D64545', '#E66FA3'];
  var OPC = {
    fig: ['a', 'b'], comp: [0, 1, 2],
    pelo: ['calvo', 'rapado', 'corto', 'medio', 'largo', 'rizado', 'afro', 'mono', 'coleta', 'trenzas'],
    barba: ['no', 'bigote', 'perilla', 'corta', 'larga'],
    cabeza: ['no', 'gorra', 'panuelo'],
    gafas: ['no', 'gafas', 'sol'],
    audifono: ['no', 'izq', 'der', 'ambos'],
    protesis: ['no', 'pierna_izq', 'pierna_der', 'brazo_izq', 'brazo_der'],
    arriba: ['camiseta', 'tirantes', 'top', 'manga_larga', 'sin'],
    abajo: ['corto', 'mallas_cortas', 'mallas', 'largo'],
    calzado: ['zapatillas', 'botas', 'descalzo']
  };
  var COLORES = { piel: PIEL.length, peloColor: PELO_COLOR.length, arribaColor: ROPA_COLOR.length, abajoColor: ROPA_COLOR.length, calzadoColor: ROPA_COLOR.length };
  var DEF = { fig: 'a', comp: 1, piel: 3, pelo: 'corto', peloColor: 2, barba: 'no', cabeza: 'no', gafas: 'no', audifono: 'no', protesis: 'no',
              arriba: 'camiseta', arribaColor: 7, abajo: 'corto', abajoColor: 0, calzado: 'zapatillas', calzadoColor: 2 };
  function normaliza(a) {
    var r = {}, k;
    a = (a && typeof a === 'object') ? a : {};
    for (k in DEF) {
      var v = a[k];
      if (OPC[k]) r[k] = OPC[k].indexOf(v) >= 0 ? v : DEF[k];
      else if (COLORES[k]) r[k] = (typeof v === 'number' && v >= 0 && v < COLORES[k] && Math.floor(v) === v) ? v : DEF[k];
    }
    return r;
  }

  /* Los niveles (6-11-2026): grafito para «sin trabajar» y tres tonos que no se confunden, rosa,
     naranja y amarillo, con los saltos de claridad de la rampa de oro del 31-10 (OKLCH L 0,36 · 0,68 ·
     0,79 · 0,92; el oro, 0,36 · 0,65 · 0,79 · 0,93, y sus tres tonos se parecían). Contraste WCAG con
     «sin trabajar»: 3,39, 5,36 y 8,63 (1.4.11 pide 3:1). Los huesos y tendones, casi del color del
     cuerpo: antes, claros, parecían piezas de un robot. */
  var MUSC = {
    trazo: '#05070B', base: '#202937', baseClaro: '#2C3747', junta: '#0E131A',
    hueso: '#3B4759', tendon: '#344052',
    nivel: ['#333E4D', '#EE5F7E', '#FFA04A', '#FFE48A'], sel: '#FFFFFF',
    /* el contorno discontinuo de los grupos prioritarios de un deporte (el patrón, no otro color, lo distingue de los niveles) */
    prio: '#F0ECE4'
  };
  /* la luz y la sombra de cada nivel: el grafito con un brillo frío; el rosa, el naranja y el amarillo, con sombra cálida */
  var LUZ = [['#A9BEDB', 0.2, '#020306', 0.42], ['#FFE3EA', 0.3, '#4A0A1E', 0.46], ['#FFF0D9', 0.34, '#5A2204', 0.4], ['#FFFFFF', 0.55, '#8A5A12', 0.28]];
  /* (6-11-2026) El ambiente: la luz de detrás, el brillo del nivel más alto y la sombra del suelo. Va aparte
     para que pueda cambiar con el tema (TG_FIGURA.AMB); estos son los del tema oscuro, el único de hoy */
  var AMB = { halo: '#7193C4', haloOp: 0.3, brillo: '#FFD467', brilloOp: 0.38, suelo: '#000000', sueloOp: 0.42 };

  function rgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function hex(c) { return '#' + c.map(function (v) { var s = Math.round(Math.max(0, Math.min(255, v))).toString(16); return s.length < 2 ? '0' + s : s; }).join(''); }
  function mezcla(a, b, t) { var x = rgb(a), y = rgb(b); return hex([0, 1, 2].map(function (i) { return x[i] + (y[i] - x[i]) * t; })); }
  function lum(h) {
    var c = rgb(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function attr(o) { var s = ''; for (var k in o) if (o[k] != null) s += ' ' + k + '="' + o[k] + '"'; return s; }
  function path(d, o) { return '<path d="' + d + '"' + attr(o || {}) + '/>'; }

  /* el volumen: la luz viene de arriba a la izquierda; cada forma recibe su propio degradado */
  function degradado(id, color, claro, oscuro, tintaLuz, tintaSombra) {
    return '<radialGradient id="' + id + '" cx="0.44" cy="0.40" r="0.78" fx="0.36" fy="0.28">' +
      '<stop offset="0" stop-color="' + mezcla(color, tintaLuz || '#FFFFFF', claro) + '"/>' +
      '<stop offset="0.48" stop-color="' + color + '"/>' +
      '<stop offset="1" stop-color="' + mezcla(color, tintaSombra || '#000000', oscuro) + '"/></radialGradient>';
  }

  /* el lado de la persona en el dibujo: de frente su izquierda cae a la derecha del dibujo */
  function ladoDe(cual, vista) { var l = vista === 'espalda' ? -1 : 1; return cual === 'izq' ? l : -l; }
  /* qué lado del dibujo lleva la prótesis de pierna o de brazo (1 derecha, -1 izquierda, 0 ninguno) */
  function ladoProtesis(a, vista, que) { return a.protesis.indexOf(que) === 0 ? ladoDe(a.protesis.slice(que.length + 1), vista) : 0; }
  /* hasta dónde llega el muñón (la y más baja de su forma): lo que pase de ahí no se dibuja en ese lado */
  function hondo(ps) { return Math.max.apply(null, ps.map(function (q) { return q[1]; })); }
  var CORTE = null;
  function corte() {
    if (!CORTE) { var P = raiz.TG_FIGURA_ASP.PROTESIS; CORTE = { pierna: hondo(P.pierna.corte), brazo: hondo(P.brazo.corte) }; }
    return CORTE;
  }
  function pasaDelCorte(pieza, forma) { var c = corte()[pieza]; return c != null && hondo(forma) > c; }
  /* una capa con un solo contorno: primero los trazos, luego los rellenos */
  function capa(ds, relleno, trazo, grosor) {
    return '<g fill="' + trazo + '" stroke="' + trazo + '" stroke-width="' + (grosor || 2.4) + '" stroke-linejoin="round">' + ds.map(function (d) { return path(d); }).join('') + '</g>' +
      '<g fill="' + relleno + '">' + ds.map(function (d) { return path(d); }).join('') + '</g>';
  }
  var PROTO = { relleno: '#7D8796', encaje: '#5E6878', mano: '#8E98A8', trazo: '#3C4452' };
  /* las piezas de la prótesis (después del cuerpo: el encaje tapa el final del muñón) */
  function piezasProtesis(forma, proP, proB, conPie) {
    var P = raiz.TG_FIGURA_ASP.PROTESIS, s = '';
    if (proP && conPie) s += capa([forma('pierna', P.pierna.pie, proP)], PROTO.mano, PROTO.trazo, 2.2);
    if (proP) s += capa([forma('pierna', P.pierna.tubo, proP)], PROTO.relleno, PROTO.trazo, 2) + capa([forma('pierna', P.pierna.encaje, proP)], PROTO.encaje, PROTO.trazo, 2.2);
    if (proB) s += capa([forma('brazo', P.brazo.tubo, proB)], PROTO.relleno, PROTO.trazo, 2) + capa([forma('brazo', P.brazo.mano, proB)], PROTO.mano, PROTO.trazo, 2.2) +
      capa([forma('brazo', P.brazo.encaje, proB)], PROTO.encaje, PROTO.trazo, 2.2);
    return s;
  }
  /* la raíz del SVG: el viewBox solo con cuatro números y la etiqueta escapada */
  function raizSvg(o, vista, contenido) {
    var vb = /^-?[\d.]+ -?[\d.]+ [\d.]+ [\d.]+$/.test(String(o.viewBox || '')) ? o.viewBox : '0 0 400 800';
    var et = o.etiqueta ? ' role="img" aria-label="' + String(o.etiqueta).replace(/[<>&"]/g, function (c) { return { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]; }) + '"' : ' aria-hidden="true"';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" width="100%" height="100%" class="tgf-svg tgf-' + vista + '"' + et + ' focusable="false">' + contenido + '</svg>';
  }

  function svgAspecto(o, vista, id, a) {
    var A = raiz.TG_FIGURA_ASP;
    var def = G.deformador(a.fig, a.comp);
    var F = vista === 'frente';
    var piel = PIEL[a.piel], pelo = PELO_COLOR[a.peloColor];
    var cArriba = ROPA_COLOR[a.arribaColor], cAbajo = ROPA_COLOR[a.abajoColor], cCalzado = ROPA_COLOR[a.calzadoColor];
    function oscuro(c, t) { return mezcla(c, '#000000', t == null ? 0.55 : t); }
    var cCabeza = a.cabeza === 'gorra' ? cArriba : mezcla(cArriba, '#FFFFFF', 0.15);
    function tela(n, c) {
      return '<linearGradient id="' + id + '-' + n + '" x1="0" y1="0" x2="1" y2="0.18"><stop offset="0" stop-color="' + mezcla(c, '#FFFFFF', 0.16) + '"/>' +
        '<stop offset="0.5" stop-color="' + c + '"/><stop offset="1" stop-color="' + mezcla(c, '#000000', 0.3) + '"/></linearGradient>';
    }
    function forma(pieza, ps, lado) { return curva(def(pieza, lado < 0 ? espejo(ps) : ps)); }
    function dos(pieza, ps) { return [forma(pieza, ps, 1), forma(pieza, ps, -1)]; }
    /* prótesis: qué lado del dibujo (1 derecha, -1 izquierda) */
    var proP = ladoProtesis(a, vista, 'pierna'), proB = ladoProtesis(a, vista, 'brazo');

    var d = '<defs>' +
      '<linearGradient id="' + id + '-piel" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stop-color="' + mezcla(piel, '#FFFFFF', 0.14) + '"/>' +
      '<stop offset="0.55" stop-color="' + piel + '"/><stop offset="1" stop-color="' + mezcla(piel, '#3A1E10', 0.2) + '"/></linearGradient>' +
      '<radialGradient id="' + id + '-vol" cx="0.45" cy="0.42" r="0.7"><stop offset="0.55" stop-color="' + mezcla(piel, '#3A1E10', 0.5) + '" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="' + mezcla(piel, '#3A1E10', 0.5) + '" stop-opacity="0.28"/></radialGradient>' +
      /* la tela: cada pieza con su propio degradado (luz a la izquierda, sombra a la derecha), como la piel; el
         velo común de antes, encima de piezas solapadas con giro contrario, dejaba una mancha en el hombro */
      tela('arriba', cArriba) + tela('abajo', cAbajo) + tela('calzado', cCalzado) + tela('cabeza', cCabeza) +
      (o.brillo !== false ? '<filter id="' + id + '-halo" x="-25%" y="-12%" width="150%" height="124%"><feGaussianBlur stdDeviation="10"/></filter>' : '') +
      '</defs>';
    var s = '<ellipse cx="200" cy="777" rx="72" ry="6.5" fill="' + AMB.suelo + '" opacity="' + AMB.sueloOp + '"/>', HALO = '[[halo]]';
    s += HALO;   /* la luz de detrás va aquí, debajo del pelo de atrás (se pone cuando se sabe la silueta) */

    var P = A.pelo(a.pelo, vista);
    if (a.cabeza !== 'no') { P.atras = []; P.delante = []; P.encima = []; P.trenzas = null; }
    if (P.atras.length) s += capa(P.atras.map(function (ps) { return curva(ps); }), pelo, oscuro(pelo, 0.5), 2.2);

    /* la piel */
    var pielP = [curva(def('cabeza', G.CABEZA))].concat(dos('cabeza', G.OREJA), [curva(def('tronco', G.CUELLO))]);
    [1, -1].forEach(function (lado) {
      pielP.push(forma('pierna', proP === lado ? A.PROTESIS.pierna.corte : G.PIERNA, lado));
      if (proP !== lado) pielP.push(forma('pierna', F ? G.PIE_FRENTE : G.PIE_ESPALDA, lado));
    });
    pielP.push(curva(def('tronco', G.TRONCO)));
    [1, -1].forEach(function (lado) {
      pielP.push(forma('brazo', proB === lado ? A.PROTESIS.brazo.corte : G.BRAZO, lado));
      if (proB !== lado) pielP.push(forma('brazo', G.MANO, lado));
    });
    /* la luz de detrás, como en «Músculos»: separa la figura del fondo */
    s = s.replace(HALO, o.brillo !== false ? '<g filter="url(#' + id + '-halo)" fill="' + AMB.halo + '" opacity="' + AMB.haloOp + '" pointer-events="none">' + pielP.map(function (x) { return path(x); }).join('') + '</g>' : '');
    s += capa(pielP, 'url(#' + id + '-piel)', oscuro(piel, 0.6), 2.4);
    /* el volumen bajo la piel: los mismos músculos, solo como sombra suave en sus bordes */
    var vol = '';
    G.MUSCULOS.forEach(function (mu) {
      if (mu.vista !== vista) return;
      mu.formas.forEach(function (f) {
        [1, -1].forEach(function (lado) {
          if ((proP === lado && mu.pieza === 'pierna' || proB === lado && mu.pieza === 'brazo') && pasaDelCorte(mu.pieza, f)) return;
          vol += path(forma(mu.pieza, f, lado));
        });
      });
    });
    d = d.replace('</defs>', '<clipPath id="' + id + '-piel-c">' + pielP.map(function (x) { return path(x); }).join('') + '</clipPath></defs>');
    s += '<g fill="url(#' + id + '-vol)" pointer-events="none" clip-path="url(#' + id + '-piel-c)">' + vol + '</g>';
    if (F) {
      /* clavículas, ombligo y rodillas, muy suaves */
      var sutil = oscuro(piel, 0.35);
      s += '<g fill="none" stroke="' + sutil + '" stroke-opacity="0.55" stroke-width="1.1" stroke-linecap="round">' +
        path('M206 152Q232 150 270 160') + path('M194 152Q168 150 130 160') + '</g>';
      s += '<ellipse cx="200.5" cy="306" rx="1.8" ry="2.6" fill="' + oscuro(piel, 0.3) + '" opacity="0.7"/>';
    }

    /* la prótesis (antes que la ropa: un pantalón largo o una manga la tapan) */
    s += piezasProtesis(forma, proP, proB, false);

    /* la cara */
    if (F) s += cara(a, piel, pelo);

    /* la ropa de abajo */
    var ab = A.ABAJO[a.abajo];
    if (ab) {
      var dAb = curva(def('mixta', ab));
      s += capa([dAb], 'url(#' + id + '-abajo)', oscuro(cAbajo, 0.55), 2.2);
      var cy = A.CINTURA[a.abajo];
      /* (6-11-2026) la cinturilla, recta: con «curva» se abombaba y asomaba por los lados de la camiseta (sobre el fondo oscuro no se veía) */
      var qc = def('mixta', [[200 - 60, cy], [260, cy], [261, cy + 7], [200 - 61, cy + 7]]);
      s += path('M' + qc.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z', { fill: oscuro(cAbajo, 0.2), opacity: 0.8 });
      if (a.abajo === 'corto' || a.abajo === 'largo') s += path(G.linea(def('mixta', [[200, cy + 8], [200, 412]])), { fill: 'none', stroke: oscuro(cAbajo, 0.45), 'stroke-width': 1.1 });
    }
    /* el calzado */
    if (a.calzado !== 'descalzo') {
      var cz = A.CALZADO[a.calzado], fz = F ? cz.frente : cz.espalda;
      var pies = [forma('pierna', fz, 1), forma('pierna', fz, -1)];
      s += capa(pies, 'url(#' + id + '-calzado)', oscuro(cCalzado, 0.6), 2.2);
      var su = cz.suela[F ? 'frente' : 'espalda'];
      [1, -1].forEach(function (lado) {
        var q = def('pierna', lado < 0 ? espejo(su) : su);
        s += path('M' + q[0][0] + ' ' + q[0][1] + 'L' + q[1][0] + ' ' + q[1][1], { stroke: mezcla(cCalzado, '#FFFFFF', 0.55), 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.9 });
      });
    } else if (proP) {
      s += capa([forma('pierna', A.PROTESIS.pierna.pie, proP)], PROTO.mano, PROTO.trazo, 2.2);
    }
    /* la ropa de arriba */
    var ar = A.ARRIBA[a.arriba];
    if (ar) {
      var dsAr = [curva(def('tronco', F ? ar.frente : ar.espalda))];
      if (ar.manga) [1, -1].forEach(function (lado) {
        if (proB === lado && a.arriba === 'manga_larga') dsAr.push(forma('brazo', ar.manga.filter(function (p) { return p[1] < 330; }).concat([[311, 330], [281, 330]]), lado));
        else dsAr.push(forma('brazo', ar.manga, lado));
      });
      s += capa(dsAr, 'url(#' + id + '-arriba)', oscuro(cArriba, 0.55), 2.2);
      var es = A.ESCOTE[a.arriba];
      if (es) s += path(G.linea(def('tronco', es[F ? 'frente' : 'espalda'])), { fill: 'none', stroke: oscuro(cArriba, 0.5), 'stroke-width': 1.6, 'stroke-linecap': 'round' });
    }

    /* el pelo y lo que va en la cabeza */
    if (P.delante.length) s += '<g opacity="' + P.opacidad + '">' + capa(P.delante.map(function (ps) { return curva(ps); }), pelo, oscuro(pelo, 0.5), 2.2) + '</g>';
    if (P.trenzas) [1, -1].forEach(function (lado) { s += capa(P.trenzas.map(function (ps) { return curva(lado < 0 ? espejo(ps) : ps); }), pelo, oscuro(pelo, 0.5), 1.8); });
    if (P.encima && P.encima.length) s += capa(P.encima.map(function (ps) { return curva(ps); }), pelo, oscuro(pelo, 0.5), 2.2);
    if (a.cabeza !== 'no') {
      var cb = A.CABEZA[a.cabeza][F ? 'frente' : 'espalda'], cc = cCabeza;
      var dsCb = [curva(cb.copa)];
      if (cb.nudo) dsCb.unshift(curva(cb.nudo));
      s += capa(dsCb, 'url(#' + id + '-cabeza)', oscuro(cc, 0.55), 2.2);
      if (cb.visera) s += capa([curva(cb.visera)], oscuro(cc, 0.18), oscuro(cc, 0.6), 2);
      if (cb.cierre) s += path(curva(cb.cierre), { fill: oscuro(cc, 0.45) });
    }
    if (F && a.gafas !== 'no') s += gafas(a.gafas);
    if (a.audifono !== 'no') {
      ['izq', 'der'].forEach(function (l) {
        if (a.audifono !== 'ambos' && a.audifono !== l) return;
        var lado = ladoDe(l, vista), ps = [[233, 60], [238.5, 61], [240.5, 70], [238.5, 80], [235, 81], [236.5, 70]];
        s += capa([curva(lado < 0 ? espejo(ps) : ps)], '#C9CED6', '#4A5160', 1.6);
      });
    }
    return d + s;
  }

  function cara(a, piel, colorPelo, sinCuello) {
    var sombra = mezcla(piel, '#2a140a', 0.3), oscura = lum(piel) < 0.12;
    var labio = oscura ? mezcla(piel, '#E3A592', 0.42) : mezcla(piel, '#8A3B2E', 0.45);
    var ceja = a.pelo === 'calvo' || a.pelo === 'rapado' ? mezcla(piel, '#1a0f0a', 0.6) : mezcla(colorPelo, '#000000', 0.25);
    var s = '';
    if (!sinCuello) s += path('M186 111Q200 124 214 111L213 121Q200 128 187 121Z', { fill: sombra, opacity: 0.35 });
    [187, 213].forEach(function (x) {
      s += path('M' + (x - 5.6) + ' 70Q' + x + ' 65.4 ' + (x + 5.6) + ' 70Q' + x + ' 74.2 ' + (x - 5.6) + ' 70Z', { fill: '#FBF8F3' });
      s += '<circle cx="' + x + '" cy="70" r="2.6" fill="#3A2A20"/><circle cx="' + x + '" cy="70" r="1.25" fill="#120c09"/>';
      s += '<circle cx="' + (x + 0.9) + '" cy="69.1" r="0.75" fill="#ffffff"/>';
      s += path('M' + (x - 6) + ' 70Q' + x + ' 64.6 ' + (x + 6) + ' 70', { fill: 'none', stroke: '#2b1f19', 'stroke-width': 1.3, 'stroke-linecap': 'round' });
    });
    s += path('M180.5 63Q187 59.2 194 61.6', { fill: 'none', stroke: ceja, 'stroke-width': 2.3, 'stroke-linecap': 'round' });
    s += path('M219.5 63Q213 59.2 206 61.6', { fill: 'none', stroke: ceja, 'stroke-width': 2.3, 'stroke-linecap': 'round' });
    s += path('M200.5 72Q197.6 82.5 198.8 86.6Q200.8 88.2 203.6 86.8', { fill: 'none', stroke: sombra, 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    s += path('M192.5 99.6Q200 101.8 207.5 99.6Q200 106.4 192.5 99.6Z', { fill: labio });
    var b = a.barba !== 'no' ? raiz.TG_FIGURA_ASP.BARBA[a.barba] : null;
    if (b) {
      var cb = a.pelo === 'calvo' ? mezcla(piel, '#1a0f0a', 0.65) : colorPelo;
      s += path(curva(b), { fill: cb, opacity: a.barba === 'corta' ? 0.62 : 0.95 });
    }
    return s;
  }
  function gafas(tipo) {
    var sol = tipo === 'sol', s = '';
    [187, 213].forEach(function (x) {
      s += '<rect x="' + (x - 8.5) + '" y="64.5" width="17" height="11.5" rx="4.2" fill="' + (sol ? '#1B2230' : '#E8F2FF') + '" fill-opacity="' + (sol ? 0.92 : 0.22) +
        '" stroke="#1C2230" stroke-width="1.6"/>';
    });
    s += path('M195.5 69.5Q200 67.2 204.5 69.5', { fill: 'none', stroke: '#1C2230', 'stroke-width': 1.6 });
    s += path('M178.5 68.5L170 66.5M221.5 68.5L230 66.5', { fill: 'none', stroke: '#1C2230', 'stroke-width': 1.6, 'stroke-linecap': 'round' });
    return s;
  }

  /* (6-11-2026) La cabeza de la persona sobre el maniquí de «Músculos»: el cuerpo enseña los músculos
     y la cabeza sigue siendo la suya (la piel, la cara, el pelo, la barba, la gorra o el pañuelo, las
     gafas y el audífono). El pelo que cae por debajo del mentón va al 30 %, para no tapar el cuello,
     los hombros ni la espalda alta. Devuelve los degradados, el pelo de detrás y lo de encima. */
  function cabezaPersona(vista, id, a) {
    var A = raiz.TG_FIGURA_ASP, F = vista === 'frente';
    var def = G.deformador(a.fig, a.comp);
    var piel = PIEL[a.piel], pelo = PELO_COLOR[a.peloColor], cArriba = ROPA_COLOR[a.arribaColor];
    function oscuro(c, t) { return mezcla(c, '#000000', t == null ? 0.55 : t); }
    var cCabeza = a.cabeza === 'gorra' ? cArriba : mezcla(cArriba, '#FFFFFF', 0.15);
    var defs = '<linearGradient id="' + id + '-pielc" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stop-color="' + mezcla(piel, '#FFFFFF', 0.14) + '"/>' +
      '<stop offset="0.55" stop-color="' + piel + '"/><stop offset="1" stop-color="' + mezcla(piel, '#3A1E10', 0.2) + '"/></linearGradient>' +
      '<linearGradient id="' + id + '-cabezac" x1="0" y1="0" x2="1" y2="0.18"><stop offset="0" stop-color="' + mezcla(cCabeza, '#FFFFFF', 0.16) + '"/>' +
      '<stop offset="0.5" stop-color="' + cCabeza + '"/><stop offset="1" stop-color="' + mezcla(cCabeza, '#000000', 0.3) + '"/></linearGradient>';
    var P = A.pelo(a.pelo, vista);
    if (a.cabeza !== 'no') { P.atras = []; P.delante = []; P.encima = []; P.trenzas = null; }
    var atras = P.atras.length ? capa(P.atras.map(function (ps) { return curva(ps); }), pelo, oscuro(pelo, 0.5), 2.2) : '';
    var pielP = [curva(def('cabeza', G.CABEZA)), curva(def('cabeza', G.OREJA)), curva(def('cabeza', espejo(G.OREJA)))];
    var s = capa(pielP, 'url(#' + id + '-pielc)', oscuro(piel, 0.6), 2.4);
    if (F) s += cara(a, piel, pelo, true);
    var hp = '';
    if (P.delante.length) hp += '<g opacity="' + P.opacidad + '">' + capa(P.delante.map(function (ps) { return curva(ps); }), pelo, oscuro(pelo, 0.5), 2.2) + '</g>';
    if (P.trenzas) [1, -1].forEach(function (lado) { hp += capa(P.trenzas.map(function (ps) { return curva(lado < 0 ? espejo(ps) : ps); }), pelo, oscuro(pelo, 0.5), 1.8); });
    if (P.encima && P.encima.length) hp += capa(P.encima.map(function (ps) { return curva(ps); }), pelo, oscuro(pelo, 0.5), 2.2);
    if (hp) {
      defs += '<clipPath id="' + id + '-pelo-a"><rect x="-200" y="-200" width="800" height="324"/></clipPath><clipPath id="' + id + '-pelo-b"><rect x="-200" y="124" width="800" height="900"/></clipPath>';
      s += '<g clip-path="url(#' + id + '-pelo-a)">' + hp + '</g><g clip-path="url(#' + id + '-pelo-b)" opacity="0.3">' + hp + '</g>';
    }
    if (a.cabeza !== 'no') {
      var cb = A.CABEZA[a.cabeza][F ? 'frente' : 'espalda'], cc = cCabeza;
      var dsCb = [curva(cb.copa)];
      if (cb.nudo) dsCb.unshift(curva(cb.nudo));
      s += capa(dsCb, 'url(#' + id + '-cabezac)', oscuro(cc, 0.55), 2.2);
      if (cb.visera) s += capa([curva(cb.visera)], oscuro(cc, 0.18), oscuro(cc, 0.6), 2);
      if (cb.cierre) s += path(curva(cb.cierre), { fill: oscuro(cc, 0.45) });
    }
    if (F && a.gafas !== 'no') s += gafas(a.gafas);
    if (a.audifono !== 'no') {
      ['izq', 'der'].forEach(function (l) {
        if (a.audifono !== 'ambos' && a.audifono !== l) return;
        var lado = ladoDe(l, vista), ps = [[233, 60], [238.5, 61], [240.5, 70], [238.5, 80], [235, 81], [236.5, 70]];
        s += capa([curva(lado < 0 ? espejo(ps) : ps)], '#C9CED6', '#4A5160', 1.6);
      });
    }
    return { defs: defs, atras: atras, encima: '<g class="tgf-cabeza" pointer-events="none">' + s + '</g>' };
  }

  function svg(o) {
    o = o || {};
    var vista = o.vista === 'espalda' ? 'espalda' : 'frente';
    var id = String(o.id || 'tgf').replace(/[^a-zA-Z0-9_-]/g, '');
    var a = normaliza(o.aspecto);
    /* «aspecto» salvo que se pida «musculos» (como el personaje anterior) */
    if (o.modo !== 'musculos') return raizSvg(o, vista, svgAspecto(o, vista, id, a));
    var def = G.deformador(a.fig, a.comp);
    var niveles = o.niveles || {}, sel = o.sel || null;
    /* los grupos prioritarios del deporte elegido (parte 4): un contorno discontinuo, encima del color */
    var prio = Array.isArray(o.prio) ? o.prio : [];
    /* con prótesis, ese lado lleva el muñón y la prótesis, y no los músculos que pasan del corte */
    var proP = ladoProtesis(a, vista, 'pierna'), proB = ladoProtesis(a, vista, 'brazo');
    function forma(pieza, ps, lado) { return curva(def(pieza, lado < 0 ? espejo(ps) : ps)); }
    function quita(pieza, ps, lado) { return (pieza === 'pierna' && proP === lado || pieza === 'brazo' && proB === lado) && pasaDelCorte(pieza, ps); }
    function dos(pieza, ps) { var r = []; [1, -1].forEach(function (lado) { if (!quita(pieza, ps, lado)) r.push(forma(pieza, ps, lado)); }); return r; }

    /* las piezas del cuerpo: cabeza, orejas, cuello, tronco, brazos, manos, piernas y pies */
    var piezas = [];
    piezas.push(curva(def('cabeza', G.CABEZA)));
    piezas = piezas.concat(dos('cabeza', G.OREJA));
    piezas.push(curva(def('tronco', G.CUELLO)));
    var P = raiz.TG_FIGURA_ASP.PROTESIS;
    [1, -1].forEach(function (lado) {
      if (proP === lado) piezas.push(forma('pierna', P.pierna.corte, lado));
      else piezas.push(forma('pierna', G.PIERNA, lado), forma('pierna', vista === 'frente' ? G.PIE_FRENTE : G.PIE_ESPALDA, lado));
    });
    piezas.push(curva(def('tronco', G.TRONCO)));
    [1, -1].forEach(function (lado) {
      if (proB === lado) piezas.push(forma('brazo', P.brazo.corte, lado));
      else piezas.push(forma('brazo', G.BRAZO, lado), forma('brazo', G.MANO, lado));
    });

    var d = '<defs>' +
      '<linearGradient id="' + id + '-cuerpo" x1="0" y1="0" x2="1" y2="0.25">' +
      '<stop offset="0" stop-color="' + MUSC.baseClaro + '"/><stop offset="0.55" stop-color="' + MUSC.base + '"/>' +
      '<stop offset="1" stop-color="' + mezcla(MUSC.base, '#000000', 0.25) + '"/></linearGradient>';
    for (var n = 0; n < 4; n++) d += degradado(id + '-n' + n, MUSC.nivel[n], LUZ[n][1], LUZ[n][3], LUZ[n][0], LUZ[n][2]);
    d += degradado(id + '-hueso', MUSC.hueso, 0.16, 0.34, '#A9BEDB', '#020306') + degradado(id + '-tendon', MUSC.tendon, 0.14, 0.34, '#A9BEDB', '#020306');
    d += '<clipPath id="' + id + '-silueta">' + piezas.map(function (p) { return path(p); }).join('') + '</clipPath>';
    /* la luz de detrás (separa la figura del fondo) y el brillo del nivel de 10 series o más */
    var brillo = o.brillo !== false;
    if (brillo) d += '<filter id="' + id + '-halo" x="-25%" y="-12%" width="150%" height="124%"><feGaussianBlur stdDeviation="10"/></filter>' +
      '<filter id="' + id + '-brillo" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter>';
    /* con «cara», la cabeza de la persona encima de la del maniquí */
    var cab = o.cara ? cabezaPersona(vista, id, a) : null;
    if (cab) d += cab.defs;
    d += '</defs>';

    var s = '';
    /* sombra en el suelo */
    s += '<ellipse cx="200" cy="776" rx="74" ry="7" fill="' + AMB.suelo + '" opacity="' + AMB.sueloOp + '"/>';
    if (brillo) s += '<g filter="url(#' + id + '-halo)" fill="' + AMB.halo + '" opacity="' + AMB.haloOp + '" pointer-events="none">' + piezas.map(function (p) { return path(p); }).join('') + '</g>';
    if (cab) s += cab.atras;
    /* un solo contorno para todo el cuerpo: primero los trazos de todas las piezas, luego los rellenos */
    s += '<g fill="' + MUSC.trazo + '" stroke="' + MUSC.trazo + '" stroke-width="2.6" stroke-linejoin="round">' + piezas.map(function (p) { return path(p); }).join('') + '</g>';
    s += '<g fill="url(#' + id + '-cuerpo)">' + piezas.map(function (p) { return path(p); }).join('') + '</g>';

    /* tendones, huesos y aponeurosis */
    s += '<g clip-path="url(#' + id + '-silueta)">';
    (G.DETALLE[vista] || []).forEach(function (t) {
      dos(t.pieza, t.forma).forEach(function (p) { s += path(p, { fill: 'url(#' + id + '-' + t.tono + ')', stroke: MUSC.junta, 'stroke-width': 0.9 }); });
    });

    /* los músculos */
    var zonas = '', fibras = '', marca = '', oro = '', pr = '';
    G.MUSCULOS.forEach(function (mu) {
      if (mu.vista !== vista) return;
      var nv = Math.max(0, Math.min(3, niveles[mu.g] | 0));
      var formas = [];
      mu.formas.forEach(function (f) { formas = formas.concat(dos(mu.pieza, f)); });
      formas.forEach(function (p) {
        zonas += path(p, { 'class': 'tgf-z', 'data-g': mu.g, 'data-m': mu.id, fill: 'url(#' + id + '-n' + nv + ')', stroke: MUSC.junta, 'stroke-width': 1, 'stroke-linejoin': 'round' });
        if (nv === 3) oro += path(p);
        if (sel && sel === mu.g) marca += path(p, { fill: 'none', stroke: MUSC.sel, 'stroke-width': 1.8, 'stroke-linejoin': 'round' });
        if (prio.indexOf(mu.g) >= 0) pr += path(p);
      });
      mu.fibras.forEach(function (f) {
        [1, -1].forEach(function (lado) {
          if (!quita(mu.pieza, f, lado) && !mu.formas.some(function (q) { return quita(mu.pieza, q, lado); })) fibras += path(linea(def(mu.pieza, lado < 0 ? espejo(f) : f)), {});
        });
      });
    });
    s += '<g>' + zonas + '</g>';
    s += '<g fill="none" stroke="#000" stroke-opacity="0.15" stroke-width="0.6" stroke-linecap="round" pointer-events="none">' + fibras + '</g>';
    /* el amarillo de 10 series o más da luz a su alrededor (encima, en modo «screen»: aclara, no tapa) */
    if (brillo && oro) s += '<g class="tgf-brillo" filter="url(#' + id + '-brillo)" fill="' + AMB.brillo + '" opacity="' + AMB.brilloOp + '" style="mix-blend-mode:screen" pointer-events="none">' + oro + '</g>';
    var lin = '';
    (G.LINEAS[vista] || []).forEach(function (l) { lin += path(linea(def(l.pieza, l.ps)), {}) + path(linea(def(l.pieza, espejo(l.ps))), {}); });
    if (vista === 'frente') lin += path('M201 242L201 401', {});
    else lin += path('M200 268L200 372', {});
    var dedos = '';
    G.DEDOS.forEach(function (l) { [1, -1].forEach(function (lado) { if (proB !== lado) dedos += path(linea(def('brazo', lado < 0 ? espejo(l) : l)), {}); }); });
    s += '<g fill="none" stroke="' + MUSC.junta + '" stroke-width="1.5" stroke-linecap="round" pointer-events="none">' + lin + '</g>';
    s += '<g fill="none" stroke="' + MUSC.trazo + '" stroke-opacity="0.55" stroke-width="1" stroke-linecap="round" pointer-events="none">' + dedos + '</g>';
    if (vista === 'frente') s += '<ellipse cx="200.5" cy="306" rx="2.2" ry="3" fill="' + MUSC.junta + '"/>';
    /* el contorno de los prioritarios: una línea oscura debajo y el trazo discontinuo claro encima, para que
       se lea igual sobre el gris de un grupo sin series que sobre el amarillo de 10 o más */
    if (pr) s += '<g class="tgf-prio" fill="none" stroke-linejoin="round" pointer-events="none">' +
      '<g stroke="' + MUSC.trazo + '" stroke-opacity="0.75" stroke-width="3.6">' + pr + '</g>' +
      '<g stroke="' + MUSC.prio + '" stroke-width="1.7" stroke-dasharray="5 3.5" stroke-linecap="round">' + pr + '</g></g>';
    s += marca ? '<g class="tgf-marca" pointer-events="none">' + marca + '</g>' : '';
    s += '</g>';
    s += piezasProtesis(forma, proP, proB, true);
    if (cab) s += cab.encima;

    return raizSvg(o, vista, d + s);
  }

  /* la lista de músculos dibujados, sin repetir, con su grupo: [{ id, g }] en el orden de GRUPOS */
  var MUSCULOS = [];
  G.GRUPOS.forEach(function (g) {
    G.MUSCULOS.forEach(function (mu) {
      if (mu.g === g && !MUSCULOS.some(function (x) { return x.id === mu.id; })) MUSCULOS.push({ id: mu.id, g: g });
    });
  });

  raiz.TG_FIGURA = { svg: svg, GRUPOS: G.GRUPOS, MUSCULOS: MUSCULOS, MUSC: MUSC, normaliza: normaliza, OPC: OPC, DEF: DEF, PIEL: PIEL, PELO_COLOR: PELO_COLOR, ROPA_COLOR: ROPA_COLOR, lum: lum, LUZ: LUZ, AMB: AMB };
})(typeof window !== 'undefined' ? window : globalThis);

/* buscador.js — el motor del asistente de «Su cuerpo»: encuentra, sin conexión, la respuesta escrita
   que corresponde a lo que la persona escribe. No genera texto: busca.
   Cómo: cada respuesta es un documento con su pregunta, sus variantes y sus palabras clave; la
   consulta se normaliza (minúsculas, sin tildes ni signos; el chino, en bigramas de caracteres),
   se puntúa con BM25 (campos con peso: pregunta 2, claves 1,5, variantes 1), se premian las parejas
   de palabras seguidas y se toleran erratas (prefijos de 5 letras y una letra de distancia).
   Antes de buscar, el filtro de urgencias mira si el texto describe una urgencia (patrones por idioma
   que lleva cada respuesta de urgencia en su campo u) y, si es así, esa respuesta va primero.
   TG_BUSCADOR.crear({ idioma, respuestas }) → { buscar(texto, { edad }) → { urgente, mejor, otras, pista } } */
(function (raiz) {
  'use strict';

  /* SIN-TRADUCIR: STOP las palabras vacias que el buscador no cuenta, por idioma (el chino no lleva:
     se parte en pares de caracteres). No son textos que se ensenen: tools/auditar_idioma.js no las mira */
  var STOP = {
    es: 'de la el que y a en un una por para con se al lo los las del es me mi si o su sus le te ya mas más como cual cuál',
    en: 'the a an of to in on for and or is are it my i do does can be with at as this that',
    fr: 'le la les de des du un une et à a en pour par sur est je mon ma mes ce cette que qui dans au aux ou',
    de: 'der die das ein eine und zu in im für mit von ist ich mein meine es auf an oder bei dem den des',
    it: 'il lo la i gli le di da a in con su per e è che un una del della dei delle mi il mio mia o',
    nl: 'de het een van en in op voor met is ik mijn te of aan bij dat die',
    bg: 'и в на с за да е се от по ли не ми ме си са или а',
    pl: 'i w na z do się jest czy to o a dla od po że nie moje mój jak',
    ro: 'de în și să un unui unei al ai ale lui le meu mea mei mele'
  };
  var MAPA = { 'ł': 'l', 'ß': 'ss', 'ø': 'o', 'đ': 'd', 'æ': 'ae', 'œ': 'oe' };

  /* las palabras vacías pasan por normaliza(), como el texto: «für», «à», «się» o «è» llegan sin tilde */
  var STOP_N = {};
  function palabrasVacias(idioma) {
    if (!STOP_N[idioma]) STOP_N[idioma] = STOP[idioma] ? normaliza(STOP[idioma]).split(' ') : [];
    return STOP_N[idioma];
  }
  /* solo las letras de normaliza(), sin tocar los signos: vale para los patrones de las urgencias */
  function letras(s) {
    s = String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return s.replace(/[łßøđæœ]/g, function (c) { return MAPA[c] || c; });
  }
  function normaliza(s) {
    s = String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    s = s.replace(/[łßøđæœ]/g, function (c) { return MAPA[c] || c; });
    return s.replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
  }
  /* las palabras (latín y cirílico) y, del chino, los bigramas de caracteres y las cifras */
  function piezas(s, idioma) {
    var r = [], han = s.match(/[\u3400-\u9fff]+/g) || [];
    han.forEach(function (h) {
      if (h.length === 1) r.push(h);
      for (var i = 0; i + 1 < h.length; i++) r.push(h.slice(i, i + 2));
    });
    var resto = s.replace(/[\u3400-\u9fff]+/g, ' ');
    var stop = palabrasVacias(idioma);
    resto.split(' ').forEach(function (w) {
      if (!w || w.length < 2 && !/\d/.test(w)) return;
      if (stop.indexOf(w) >= 0) return;
      r.push(w);
    });
    return r;
  }
  function prefijo(w) { return /[\u3400-\u9fff]/.test(w) || w.length < 6 ? null : w.slice(0, 5) + '*'; }
  /* distancia de edición limitada a 1 (sustitución, inserción, borrado o transposición) */
  function cerca(a, b) {
    if (a === b) return true;
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    var i = 0, j = 0, d = 0;
    while (i < la && j < lb) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (d) return false;
      d = 1;
      if (la === lb) { if (a[i + 1] === b[j] && a[i] === b[j + 1]) { i += 2; j += 2; } else { i++; j++; } }
      else if (la > lb) i++; else j++;
    }
    return d + (la - i) + (lb - j) <= 1;
  }

  function crear(op) {
    var idioma = op.idioma || 'es', docs = [], vocab = {}, N = 0, media = 0;
    var urgencias = [];
    (op.respuestas || []).forEach(function (r) {
      var tf = {}, pares = {}, len = 0;
      function mete(texto, peso) {
        var ps = piezas(normaliza(texto), idioma), ant = null;
        ps.forEach(function (w) {
          tf[w] = (tf[w] || 0) + peso; len += peso;
          var pf = prefijo(w); if (pf) tf[pf] = (tf[pf] || 0) + peso * 0.5;
          if (ant) pares[ant + ' ' + w] = 1;
          ant = w;
        });
      }
      mete(r.q, 2);
      (r.v || []).forEach(function (v) { mete(v, 1); });
      (r.k || []).forEach(function (k) { mete(k, 1.5); });
      for (var w in tf) vocab[w] = (vocab[w] || 0) + 1;
      docs.push({ id: r.id, tipo: r.tipo, edad: r.edad || 'todos', tf: tf, pares: pares, len: len });
      media += len; N++;
      if (r.tipo === 'urgencia' && Array.isArray(r.u)) {
        /* el patrón pasa por las mismas letras que el texto (minúsculas, sin tildes, ł → l, ß → ss…), así que una
           exclusión escrita con tilde o con «й» sigue valiendo, y el texto solo se mira normalizado */
        r.u.forEach(function (p) { try { urgencias.push({ id: r.id, re: new RegExp(letras(p), 'iu') }); } catch (e) {} });
      }
    });
    media = N ? media / N : 1;
    var palabras = Object.keys(vocab).filter(function (w) { return w.slice(-1) !== '*' && !/[\u3400-\u9fff]/.test(w); });
    function idf(w) { var n = vocab[w] || 0; return Math.log(1 + (N - n + 0.5) / (n + 0.5)); }

    function urgente(texto) {
      var t = normaliza(texto);
      for (var i = 0; i < urgencias.length; i++) if (urgencias[i].re.test(t)) return urgencias[i].id;
      return null;
    }

    function buscar(texto, o) {
      o = o || {};
      var edad = o.edad == null ? null : o.edad;
      var q = piezas(normaliza(texto), idioma);
      var res = { urgente: urgente(texto), mejor: null, otras: [], pista: q.length ? 'nada' : 'vacio' };
      if (!q.length) return res;
      /* los términos de la consulta: la palabra, su prefijo y, si no existe, la más parecida */
      var terminos = [], ideal = 0;
      q.forEach(function (w) {
        if (vocab[w]) { terminos.push([w, 1]); ideal += idf(w); }
        else {
          var pf = prefijo(w), hallado = false;
          if (pf && vocab[pf]) { terminos.push([pf, 0.7]); ideal += idf(pf) * 0.7; hallado = true; }
          if (!hallado && w.length >= 5 && !/[\u3400-\u9fff]/.test(w)) {
            for (var i = 0; i < palabras.length; i++) if (cerca(w, palabras[i])) { terminos.push([palabras[i], 0.8]); ideal += idf(palabras[i]) * 0.8; hallado = true; break; }
          }
          /* una palabra que nadie tiene cuenta como no encontrada; una cifra que nadie tiene («78 años», «6000 pasos»), no;
             un par de caracteres chinos que nadie tiene, a 0,7 (cada frase china trae muchos pares sueltos) */
          if (!hallado && !/^\d+$/.test(w)) ideal += (/[\u3400-\u9fff]/.test(w) ? 0.7 : 1) * Math.log(1 + N);
        }
      });
      var k1 = 1.2, b = 0.75, puntos = [];
      docs.forEach(function (d) {
        if (edad != null && ((d.edad === 'adultos' && edad < 18) || (d.edad === 'menores' && edad >= 18))) return;
        var s = 0;
        terminos.forEach(function (t) {
          var f = d.tf[t[0]]; if (!f) return;
          s += idf(t[0]) * t[1] * (f * (k1 + 1)) / (f + k1 * (1 - b + b * d.len / media));
        });
        if (!s) return;
        for (var i = 0; i + 1 < q.length; i++) if (d.pares[q[i] + ' ' + q[i + 1]]) s *= 1.15;
        puntos.push([s, d]);
      });
      puntos.sort(function (a, b) { return b[0] - a[0]; });
      if (!puntos.length) return res;
      var tope = puntos[0][0], rel = ideal ? tope / (ideal * 2.2) : 0;   /* 2,2: lo que vale un término con tf saturado */
      var lista = puntos.slice(0, 6).map(function (p) { return { id: p[1].id, tipo: p[1].tipo, puntos: p[0], rel: p[0] / tope }; });
      /* umbrales afinados el 31-10-2026 con las preguntas de prueba ciegas de los diez idiomas (2.300 preguntas): 0,36 y 0,95
         dan una respuesta directa a 9 de cada 10 sin contestar las preguntas de otros temas (antes, 0,42 y 0,8: 8 de cada 10) */
      if (rel >= 0.36 && (lista.length === 1 || lista[1].rel <= 0.95)) { res.mejor = lista[0]; res.otras = lista.slice(1, 4); res.pista = 'clara'; }
      else if (rel >= 0.22) { res.otras = lista.slice(0, 4); res.pista = 'dudosa'; }
      else { res.otras = lista.slice(0, 3); res.pista = 'nada'; }
      res.rel = rel;
      return res;
    }
    return { buscar: buscar, urgente: urgente, normaliza: normaliza, n: N };
  }

  raiz.TG_BUSCADOR = { crear: crear, normaliza: normaliza, piezas: piezas, cerca: cerca };
})(typeof window !== 'undefined' ? window : globalThis);

/* ── la pantalla «Su cuerpo» ── */
(function () {
  'use strict';
  var F = window.TG_FIGURA;
  if (!F) return;

  var KEY = 'tenerife.cuerpo';
  var GRUPOS = F.GRUPOS;
  var MAX_N = 30, MAX_ENTRADAS = 3000, DIAS_GUARDA = 3 * 366;
  /* (#120, 12-11-2026) las repeticiones y el peso de una anotación desde la ficha de un ejercicio: topes para
     comprobar lo que se escribe (no son recomendaciones) */
  var MAX_REPS = 200, MAX_KG = 500;
  /* (#120) dónde entrena hoy (Jérôme: «preguntar donde entrena … si yo un día entreno en el gym y el día siguiente hago
     senderismo o calistenia»): se elige cada día y se recuerda el último. En casa, el material que marque, de esta
     lista (los del catálogo que se pueden tener en casa; las máquinas, las poleas y el multipower, no); sin material
     y la pared, siempre. (13-11-2026, bloque 35) Y seis cosas de casa: botellas o garrafas, silla, toalla, mochila con
     peso, mesa o encimera y un cubo con arroz o arena; el aparato biosaludable (de los parques), como las máquinas, no */
  var SITIOS = ['gimnasio', 'casa', 'fuera', 'calistenia'];
  var MAT_CASA = ['esterilla', 'banda', 'mancuernas', 'kettlebell', 'barra_dominadas', 'banco', 'fitball', 'escalon', 'cinta_suspension',
                  'rueda_abdominal', 'balon_medicinal', 'barra', 'disco', 'barra_z', 'paralelas', 'anillas',
                  'botella', 'silla', 'toalla', 'mochila', 'mesa', 'cubo'];
  function kg2(v) { var r = Number(Math.round(Number(v + 'e2')) + 'e-2'); return isFinite(r) ? r : Math.round(v * 100) / 100; }
  var reducido = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  window.addEventListener('tg-lectura', function () { reducido = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); });   /* elegido en «Accesibilidad» (nota 163) */
  /* El prototipo (un artefacto dentro de otra página) pone TG_CUERPO_SIN_HISTORIA: allí el historial
     es el de la página de fuera, y un back() de más la cambiaría. En la app no se pone. */
  var conHistoria = !window.TG_CUERPO_SIN_HISTORIA;

  /* ── utilidades ── */
  function $(id) { return document.getElementById(id); }
  function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function fecha(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function sumar(s, n) { var d = fecha(s); d.setDate(d.getDate() + n); return ymd(d); }
  function dias(a, b) { return Math.round((fecha(b) - fecha(a)) / 86400000); }
  function hoy() { return ymd(new Date()); }
  function esFecha(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(fecha(s)) && ymd(fecha(s)) === s; }
  function lengua() { return (typeof currentLang === 'string' && currentLang) || 'es'; }
  function locale() { return (typeof PRECIOS_GAS_LOCALE === 'object' && PRECIOS_GAS_LOCALE[lengua()]) || 'es-ES'; }
  function fmtFecha(s) { return fecha(s).toLocaleDateString(locale(), { day: 'numeric', month: 'short' }); }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  /* Las fuentes de cada ejercicio, en el idioma de la app (31 de octubre de 2026). La entrega
     escribio en castellano las notas entre parentesis («conjunto de datos», «folleto PIL1597»…) y
     cuatro descripciones de una fuente («Programa de ejercicio en casa», «Universidad de
     Sussex»…), y salian igual en los diez idiomas. Van con su fila de CUERPO_UI; lo demas es el
     titulo original de cada fuente y se queda como esta. */
  var NOTAS_FUENTE = { 'conjunto de datos': 'cuerpoNF_datos', 'artículo para profesionales': 'cuerpoNF_articulo',
    'estudio patrocinado por ACE': 'cuerpoNF_estudioACE', 'hoja para pacientes': 'cuerpoNF_hojaPacientes', 'vídeo y texto': 'cuerpoNF_videoTexto',
    'máquina': 'cuerpoNF_maquina', 'ejercicios': 'cuerpoNF_ejercicios', 'folleto': 'cuerpoNF_folleto', 'fuente comunitaria': 'cuerpoNF_comunitaria',
    'barra': 'cuerpoNF_barra', 'mancuernas': 'cuerpoNF_mancuernas', 'banda': 'cuerpoNF_banda', 'bandas o poleas': 'cuerpoNF_bandasPoleas',
    'polea y banco': 'cuerpoNF_poleaBanco', 'con fitball': 'cuerpoNF_fitball', 'Fondos en máquina': 'cuerpoNF_fondosMaquina',
    'biblioteca de salud': 'cuerpoNF_biblioteca', 'extracto en Human Kinetics': 'cuerpoNF_extractoHK',
    'Pete McCall, septiembre de 2015': 'cuerpoNF_mccall', 'Universidad de California, San Francisco': 'cuerpoNF_ucsf',
    /* (13-11-2026, bloque 35) las notas que la entrega escribió en castellano en los títulos de las fuentes nuevas */
    'balón medicinal': 'cuerpoNF_balonMedicinal', 'kettlebell': 'cuerpoNF_kettlebell', 'cartel de ejercicios': 'cuerpoNF_cartel',
    'extracto MUTA 6 Drill, Guardia Nacional de Colorado': 'cuerpoNF_extractoMuta',
    'extracto Preparation, Recovery & PMCS Drills, Guardia Nacional de Colorado': 'cuerpoNF_extractoPmcs',
    'extracto Workouts, Guardia Nacional de Colorado': 'cuerpoNF_extractoWorkouts', 'ayuntamiento': 'cuerpoNF_ayuntamiento',
    'copia en un curso de SUNY, Lumen Learning': 'cuerpoNF_copiaSuny',
    'Jessica B. Adams, PhD, y otros': 'cuerpoNF_adams', 'Gobierno de Victoria, Australia': 'cuerpoNF_victoria',
    'Uniformed Services University, EE. UU.': 'cuerpoNF_usu', 'servicio de salud de Irlanda': 'cuerpoNF_hse',
    'folleto de ejercicios en casa': 'cuerpoNF_folletoCasa', 'folleto PDF, alojado por Oxford Health NHS FT': 'cuerpoNF_folletoOxford',
    'ficha de Visual Health Information': 'cuerpoNF_vhi', 'Gobierno de Queensland': 'cuerpoNF_queensland',
    'Ministerio de Salud de Columbia Británica': 'cuerpoNF_bc', 'revisado por fisioterapeutas': 'cuerpoNF_revFisio',
    'revisado por fisioterapeutas y un cirujano ortopédico': 'cuerpoNF_revFisioCir',
    'revisado por fisioterapeutas y un médico': 'cuerpoNF_revFisioMed', 'revisado por Dylan Peterson, PT, DPT': 'cuerpoNF_revPeterson',
    'fisioterapeuta Justin DePermentier, PT, DPT': 'cuerpoNF_fisioDePermentier', 'fisioterapeuta Samantha Stewart, PT, DPT': 'cuerpoNF_fisioStewart',
    'fisioterapeuta Vanessa Matos, PT, DPT': 'cuerpoNF_fisioMatos', 'Chitra D/O Chandran, fisioterapeuta': 'cuerpoNF_chitra',
    'Cheryl Whitten; revisión médica de Melinda Ratini, DO': 'cuerpoNF_whitten', 'D. Terbizan, PhD, y J. Garden-Robinson, PhD, RD': 'cuerpoNF_ndsu',
    'contenido de WebMD Ignite': 'cuerpoNF_webmd', 'contenido de WebMD Ignite revisado por su comité clínico': 'cuerpoNF_webmdComite',
    'iniciativa del Gobierno de Australia': 'cuerpoNF_liveup', 'PDF; flexión con las manos en la encimera': 'cuerpoNF_liveupFlexion',
    'NHS, servicio de podología de Plymouth': 'cuerpoNF_livewell', 'Health Services at Wolves, fisioterapia musculoesquelética': 'cuerpoNF_wolves',
    'PDF publicado por el ayuntamiento de Newham': 'cuerpoNF_newham',
    /* (14-11-2026, nota 43) el país del manual de la Secretaría Nacional del Deporte */
    'Uruguay': 'cuerpoNF_uruguay' };
  var TROZOS_FUENTE = [['Programa de ejercicio en casa', 'cuerpoNF_programaCasa'], ['copia de la Recommended Routine de r/bodyweightfitness', 'cuerpoNF_copiaRutina'],
    ['Universidad de Sussex', 'cuerpoNF_sussex'], ['hoja de ejercicio', 'cuerpoNF_hojaEjercicio'],
    /* (13-11-2026, bloque 35) trozos de los títulos nuevos (fuera de paréntesis o dentro de una nota más larga) */
    ['Departamento de Asuntos de Veteranos de EE. UU., programa MOVE!', 'cuerpoNF_va'],
    ['guía completa de ejercicios publicada por la Guardia Nacional de Colorado', 'cuerpoNF_guiaColorado'],
    ['Ejército de EE. UU.', 'cuerpoNF_ejercitoEEUU'],
    ['PDF alojado por la Universidad de Misuri', 'cuerpoNF_misuri'],
    ['clínica de fisioterapia', 'cuerpoNF_clinicaFisio'],
    ['biblioteca para pacientes', 'cuerpoNF_bibliotecaPacientes'],
    ['hoja de consejos', 'cuerpoNF_hojaConsejos']];
  function fuenteTxt(t) {
    var s = String(t).replace(/\(([^()]+)\)/g, function (m, n) {
      if (NOTAS_FUENTE[n]) return '(' + tx(NOTAS_FUENTE[n]) + ')';
      var f = /^folleto (.+)$/.exec(n);
      return f ? '(' + tx('cuerpoNF_folleto') + ' ' + f[1] + ')' : m;
    });
    TROZOS_FUENTE.forEach(function (p) { s = s.split(p[0]).join(tx(p[1])); });
    return s;
  }
  function nombre(g) { return tx('cuerpoG_' + g) || g; }
  /* sin conjunción: varios nombres de grupo ya la llevan («Glúteos y cadera»), y «A, B y cadera y C» se lee mal */
  function lista(nombres) { return nombres.join(/^zh/.test(lengua()) ? '、' : ', '); }
  /* «el día: sus series», con los dos puntos de cada idioma, como las filas del modulo: en
     frances con su espacio delante («samedi 31 octobre : 10 séries») y en chino los de ancho
     completo, sin espacios («10月31日星期六：10 组») */
  function dosPuntos(a, b) { var l = lengua(); return a + (/^zh/.test(l) ? '：' : (l === 'fr' ? ' : ' : ': ')) + b; }
  function cuando(d) {
    if (!d) return tx('cuerpoSinAnotar');
    var n = dias(d, hoy());
    if (n <= 0) return tx('cuerpoHoy');
    if (n === 1) return tx('cuerpoAyer');
    return tx('cuerpoHaceDias', { n: n });
  }
  /* Las guías del panel SOS. En la app, abrirSOS() de index.html carga el panel si aún no se ha abierto
     (sin él, el enlace no saldría hasta abrir el SOS una vez); en el prototipo, TG_SOS. */
  function haySOS() { return typeof window.abrirSOS === 'function' || !!(window.TG_SOS && typeof window.TG_SOS.abrir === 'function'); }
  function abrirGuiaSOS(v) {
    var vista = v === 'inicio' ? undefined : v;
    try {
      if (typeof window.abrirSOS === 'function') window.abrirSOS(vista);
      else if (window.TG_SOS && typeof window.TG_SOS.abrir === 'function') window.TG_SOS.abrir(vista);
    } catch (x) {}
  }
  /* La edad, del año de nacimiento del perfil (si lo hay): decide qué recomendación de la OMS se enseña.
     Solo se sabe el año: quien nació en 2008 tiene 17 o 18 años según el día. Para proteger a los menores
     vale la menor posible (edad()); para lo que se da desde los 65 años, la mayor (edadMax()). */
  function anioNacimiento() {
    try {
      var p = JSON.parse(localStorage.getItem('tenerife.perfil')), a = p && p.nacimiento, y = new Date().getFullYear();
      return (typeof a === 'number' && Math.floor(a) === a && a >= 1900 && a <= y) ? a : null;
    } catch (e) { return null; }
  }
  function edad() { var a = anioNacimiento(); return a === null ? null : Math.max(0, new Date().getFullYear() - a - 1); }
  function edadMax() { var a = anioNacimiento(); return a === null ? null : new Date().getFullYear() - a; }

  /* ── lo guardado: tenerife.cuerpo, solo en el dispositivo, validado campo a campo al leerlo ──
     { v: 1, aspecto: {…}, series: [{ d: 'AAAA-MM-DD', g: grupo, n: 1-30, t: instante, e: ejercicio, est: 1 }], deporte: id,
       mov: [{ d: 'AAAA-MM-DD', tipo: uno de MOV, min: 1-600, int: 'm' | 'v', km: 0-tope del deporte (los que piden
               distancia; a nado se escribe en metros), al metro, des: 1-4000 (m; a pie, monte y carrera), t: instante }],
       gr: ['bici', si la persona elige contarla para el GR 131],
       comida: { on, pausa, d: { 'AAAA-MM-DD': { grupo: raciones } } }, sellos: { id: 'AAAA-MM-DD' } }
     (e, el id del ejercicio, solo si se anotó desde su ficha; deporte, el elegido en «Su deporte» o ''; mov, el
     movimiento de «Anotar movimiento» (7-11-2026, bloque 4; los km, de los cinco tipos desde el 8-11-2026; desde
     el bloque 7, catorce deportes, cada uno con sus datos, y la intensidad); comida, el diario por raciones,
     apagado hasta que la persona lo enciende) */
  /* (8-11-2026, bloque 7) los deportes de «Anotar movimiento», cada uno con sus datos (Jerome, 8-11: «todos los
     deportes que tenemos en la app y incluido el gimnasio deben coger datos diferentes, que son deportes
     diferentes»): los cinco del bloque 4 y los demás de la app («Su deporte» y las categorías del mapa). El
     gimnasio ya tenía los suyos: las series por grupo muscular, aparte. min: los minutos que propone la hoja;
     dist: la distancia que pide ('km'; a nado, 'm': se escribe en metros y se guarda en km, al metro; sin dist,
     ninguna), con km: la que propone (los de la maqueta; a nado, en bici y en kayak, 0) y max: su tope en km, que
     solo frena un error al escribir (425 por 4,25): 200 en bici (Jerome: «200 mejor»), 10 a nado, 100 en los
     demás; des: pide el desnivel positivo, en metros; gr: true, sus km avanzan siempre el GR 131, que es a pie;
     'elige', solo si la persona lo elige en «Cruce la isla» (Jerome, 8-11: «dejar la posibilidad a cada usuario
     de elegir»; nadando o haciendo surf «no es como si camino a pie»): la bici; 'agua', nunca: el nado y el kayak
     (Jerome, 8-11: «como cruza la isla nadando? La puede rodear pero cruzar no»; y para el GR 131, «A pie y
     bici»); met y cod: el MET y el código del
     Compendio de Actividades Físicas de 2024 (Herrmann y cols., J Sport Health Sci 2024;13:6-12;
     pacompendium.com) del que sale la intensidad que se propone: desde 6 MET, intensa (la frontera de la OMS y
     de los CDC). El pádel no está en el Compendio: el tenis de dobles (15685, 4,5). «Otro deporte», moderada. La
     persona la cambia en cada anotación (la prueba del habla, de los CDC). (19-11-2026, bloque 2) «Deportes de
     combate», para los tres de «Su deporte»: las artes marciales a ritmo moderado del Compendio (15430: judo,
     jiu-jitsu, karate, kickboxing, taekwondo, muay thai; 10,3 MET), intensa. A ritmo lento o de principiante (15425,
     5,3) y en el saco de boxeo (15110, 5,8), moderada; el sparring (15120, 7,8) y el boxeo en el ring (15100, 12,3),
     intensos: la persona la cambia. (19-11-2026, bloque 3a) «Entrenamiento funcional», para el de «Su deporte»: el
     Compendio no tiene el CrossFit; lo más cercano es el circuito con pesas rusas, algo de aeróbico y poco descanso,
     intenso (02040, 7,5 MET), intensa; a ritmo moderado (02035, 5,0), moderada: la persona la cambia. El yoga en
     general (02175, 2,3) y el pilates (02105, 2,8) son ligeros (de 1,6 a 2,9 MET, Herrmann 2024) y la hoja solo anota
     moderada o intensa: no están, y con «Yoga y Pilates» la hoja propone caminar. (19-11-2026, bloque 3b) Las cuatro
     fichas nuevas, una entrada cada una, con el nombre de la ficha (como «Deportes de combate», recoge los deportes
     de su ficha) y el código del primero, y 60 minutos: el baloncesto en general (15055, 7,5 MET), intensa; el
     voleibol (15710, 4,0) y el no competitivo (15720, 3,0), moderados, y el de competición en pabellón (15711, 6,0) y
     el de playa (15725, 8,0, estimado), intensos. El fútbol sala (15195, 7,8), intensa, como el balonmano (15320,
     12,0; en equipo, 15330, 8,0, estimado). El squash en general (15652, 7,3), intensa; el bádminton social (15030,
     5,5) y el tenis de mesa (15660, 4,0), moderados, y el bádminton de competición (15020, 7,0), intenso. La Zumba
     en grupo (02310, 6,5), intensa; la salsa en pareja (03090, 4,8) y el baile de salón lento (03040, 3,0),
     moderados. La persona la cambia */
  var MOV = [
    { id: 'caminar', min: 30, dist: 'km', km: 2.5, max: 100, gr: true, met: 3.5, cod: '17160' },
    { id: 'senderismo', min: 120, dist: 'km', km: 8, max: 100, gr: true, des: true, met: 6.0, cod: '17080' },
    { id: 'correr', min: 30, dist: 'km', km: 5, max: 100, gr: true, des: true, met: 8.0, cod: '12150' },
    { id: 'bici', min: 60, dist: 'km', km: 0, max: 200, gr: 'elige', met: 7.0, cod: '01014' },
    { id: 'nadar', min: 30, dist: 'm', km: 0, max: 10, gr: 'agua', met: 6.0, cod: '18310' },
    { id: 'kayak', min: 60, dist: 'km', km: 0, max: 100, gr: 'agua', met: 5.0, cod: '18100' },
    { id: 'sup', min: 60, met: 6.5, cod: '18224' },
    { id: 'surf', min: 90, met: 3.0, cod: '18220' },
    { id: 'windsurf', min: 90, met: 5.0, cod: '18380' },
    { id: 'buceo', min: 45, met: 6.8, cod: '18208' },
    { id: 'golf', min: 240, met: 4.5, cod: '15255' },
    { id: 'padel', min: 90, met: 4.5, cod: '15685' },
    { id: 'escalada', min: 120, met: 8.0, cod: '15533' },
    { id: 'combate', min: 60, met: 10.3, cod: '15430' },
    { id: 'funcional', min: 60, met: 7.5, cod: '02040' },
    { id: 'baloncesto', min: 60, met: 7.5, cod: '15055' },
    { id: 'futsal', min: 60, met: 7.8, cod: '15195' },
    { id: 'squash', min: 60, met: 7.3, cod: '15652' },
    { id: 'baile', min: 60, met: 6.5, cod: '02310' },
    { id: 'otro', min: 30, met: 3.0, cod: '' }
  ];
  var MOV_IDS = MOV.map(function (m) { return m.id; });
  var GR_ELIGE = MOV.filter(function (m) { return m.gr === 'elige'; }).map(function (m) { return m.id; });
  var MIN_MAX = 600, MAX_MOV = 2000, DES_MAX = 4000;
  /* la intensidad que propone cada deporte: desde 6 MET, intensa ('v'); si no, moderada ('m') */
  function intDe(m) { return m.met >= 6 ? 'v' : 'm'; }
  /* el deporte que la hoja propone la primera vez, según «Su deporte». (19-11-2026, bloque 1) «Gimnasio» y «Calistenia» no
     están: lo suyo se anota en series, por grupo muscular (Jerome, 8-11: «incluido el gimnasio deben coger datos
     diferentes»; nota 27), y con ellos la hoja propone caminar, como sin deporte. (19-11-2026, bloque 2) Los tres de
     combate proponen «Deportes de combate». (19-11-2026, bloque 3a) La escalada propone la escalada (ya estaba en la
     hoja) y el entrenamiento funcional, el suyo; el yoga y el pilates, ligeros, caminar. (19-11-2026, bloque 3b) Las
     cuatro fichas nuevas, cada una la suya */
  var DEP_MOV = { senderismo: 'senderismo', mar: 'nadar', carrera: 'correr', ciclismo: 'bici', surf: 'surf', buceo: 'buceo', golf: 'golf', padel: 'padel', boxeo: 'combate', jiujitsu: 'combate', karate: 'combate', escalada: 'escalada', funcional: 'funcional', baloncesto: 'baloncesto', futsal: 'futsal', squash: 'squash', baile: 'baile', otro: 'otro' };
  /* los iconos de los veinte deportes (los cinco de la maqueta y quince propios, de trazo, como ellos; el guante de
     «Deportes de combate», del 19-11-2026, bloque 2; la pesa rusa del «Entrenamiento funcional», del bloque 3a; y
     los balones del baloncesto y del fútbol sala, el volante del bádminton y dos corcheas, del bloque 3b):
     constantes, van con innerHTML en los botones de la hoja y en la semana por deporte */
  function icoMov(d) { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var ICONOS_MOV = {
    caminar: icoMov('<circle cx="13" cy="4.2" r="1.8"/><path d="M13 8l-3 3 1 4-2.5 6M13 8l1.5 4 3 2M11 15l3 2.5 1 4.5M10 11l-3 1.5"/>'),
    senderismo: icoMov('<path d="M3 20l5.5-10 3.5 6 2.5-4L21 20z"/><path d="M8.5 10l1.6 2.8"/><circle cx="17.5" cy="5.5" r="1.8"/>'),
    correr: icoMov('<circle cx="15" cy="4.2" r="1.8"/><path d="M8 9.5l4-1.5 3 3 3.5.5M12 8l-1.5 5 3.5 3-1 5M10.5 13l-2 3H5"/>'),
    bici: icoMov('<circle cx="6" cy="16.5" r="3.5"/><circle cx="18" cy="16.5" r="3.5"/><path d="M6 16.5l4-7h5l3 7M10 9.5l2.5 7M9 7h3M15 9.5l-1-3h2"/>'),
    nadar: icoMov('<path d="M2.5 17.5c1.6 0 1.6 1.2 3.2 1.2s1.6-1.2 3.2-1.2 1.6 1.2 3.1 1.2 1.6-1.2 3.2-1.2 1.6 1.2 3.2 1.2 1.6-1.2 3.1-1.2"/><circle cx="17.2" cy="8.2" r="1.9"/><path d="M4.5 14.5l5.5-5 3.5 3.5 2.5 1.5"/>'),
    kayak: icoMov('<path d="M2.5 15.5c4 2.6 15 2.6 19 0-4-1.6-15-1.6-19 0z"/><circle cx="12" cy="8.2" r="1.7"/><path d="M12 10.2v3.6M4.5 6.5l15 11M3.6 5.8l1.9-.6-.4 1.9zM20.4 18.2l-1.9.6.4-1.9z"/>'),
    sup: icoMov('<path d="M3 20c2.5-1.3 15.5-1.3 18 0"/><circle cx="10.5" cy="4.2" r="1.7"/><path d="M10.5 6.2v6.3l-2 5.5M10.5 12.5l2.2 5.5M10.5 8.4l5.5 2.2M17 4.5l-1.6 15M16 19.5l-.4-2.6 1.6.1z"/>'),
    surf: icoMov('<path d="M2.5 15c2-5.5 6.5-9 12-9 3.3 0 6 2 6.5 4.5-2.6-1.2-5.6-.4-6.8 2.3"/><path d="M3.5 20.5c3.5-1.8 13.5-1.8 17 0"/>'),
    windsurf: icoMov('<path d="M12 3v14.5"/><path d="M12 3.5c4 2.8 6.4 7.8 6.4 13.5H12"/><path d="M12 8.5l-4 3.5"/><path d="M3.5 19.5c3.5 1.4 13.5 1.4 17 0"/>'),
    buceo: icoMov('<path d="M3.5 9h17v4a3 3 0 0 1-3 3h-2.2L12 13.8 8.7 16H6.5a3 3 0 0 1-3-3z"/><path d="M20.5 11.5h1"/><circle cx="18.5" cy="5.5" r="1.2"/><circle cx="15.5" cy="3.8" r=".9"/>'),
    golf: icoMov('<path d="M8.5 21V3l8 3.4-8 3.4"/><circle cx="15.5" cy="18" r="2.2"/><path d="M4.5 21h8"/>'),
    padel: icoMov('<path d="M14.2 3.6a5.8 5.8 0 0 1 4.1 9.9l-3.5 3.5a5.8 5.8 0 1 1-8.2-8.2l3.5-3.5a5.8 5.8 0 0 1 4.1-1.7z"/><path d="M7 17l-3.5 3.5"/><path d="M12 8.5h.01M15 8.8h.01M11.5 11.6h.01M14.6 11.9h.01"/><circle cx="19.5" cy="19.5" r="1.6"/>'),
    escalada: icoMov('<rect x="6.5" y="2.8" width="11" height="18.4" rx="5.5"/><path d="M6.5 9.5l5-1.5"/><path d="M12.5 15.5h5"/>'),
    combate: icoMov('<path d="M8.5 15.5V8A5 5 0 0 1 13.5 3h.5a5 5 0 0 1 5 5v3.5a4 4 0 0 1-4 4z"/><path d="M8.5 9H7a2.5 2.5 0 0 0-2.5 2.5v.5A3.5 3.5 0 0 0 8 15.5h.5"/><path d="M9 15.5v5h7v-5"/><path d="M12.6 3.3c.3 1.9 1.7 3.4 3.6 3.7"/>'),
    funcional: icoMov('<path d="M9.2 9.6V7.6a2.8 2.8 0 0 1 5.6 0v2"/><path d="M8.4 19.6a6 6 0 1 1 7.2 0z"/>'),
    baloncesto: icoMov('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5v17"/><path d="M6 6c2.4 3.4 2.4 8.6 0 12M18 6c-2.4 3.4-2.4 8.6 0 12"/>'),
    futsal: icoMov('<circle cx="12" cy="12" r="8.5"/><path d="M12 8.2l3.6 2.6-1.4 4.2H9.8l-1.4-4.2z"/><path d="M12 8.2V3.5M15.6 10.8l4.5-1.5M14.2 15l2.8 3.8M9.8 15L7 18.8M8.4 10.8L3.9 9.3"/>'),
    squash: icoMov('<path d="M8.5 13.5L5 4.5h14l-3.5 9z"/><path d="M10.2 13.5l-1-9M13.8 13.5l1-9"/><path d="M8.5 13.5h7V15a3.5 3.5 0 0 1-7 0z"/>'),
    baile: icoMov('<path d="M9 17.5v-12l10-2v12"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>'),
    otro: icoMov('<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>')
  };
  /* ── «Hoy en la isla» y «Cruce la isla» (8-11-2026, bloque 5) ──
     Las seis zonas del panel «¿Dónde hace sol ahora?» de la app (index.html, MC_ZONES), con las mismas coordenadas:
     la persona elige una y se recuerda en el dispositivo; el tiempo se pide a Open-Meteo con las coordenadas de la
     zona, nunca con la posición de nadie. El Teide no tiene mar. */
  var ZONAS = [
    { id: 'adeje', nombre: 'Costa Adeje', lat: 28.0780, lon: -16.7370, mar: true },
    { id: 'medano', nombre: 'El Médano', lat: 28.0450, lon: -16.5360, mar: true },
    { id: 'gigantes', nombre: 'Los Gigantes', lat: 28.2440, lon: -16.8415, mar: true },
    { id: 'puerto', nombre: 'Puerto de la Cruz', lat: 28.4150, lon: -16.5480, mar: true },
    { id: 'santacruz', nombre: 'Santa Cruz', lat: 28.4682, lon: -16.2475, mar: true },
    { id: 'teide', nombre: 'Teide', lat: 28.2200, lon: -16.6160, mar: false }
  ];
  /* El GR 131 Anaga–Chasna: 85,55 km en total (Tenerife ON, Cabildo de Tenerife; la decisión 5 de Jerome) y las
     paradas a los kilómetros de las fichas de Webtenerife (29,8 · 42,9 · 56,0 · 67,3; la última, el total). Las
     coordenadas de las paradas son las de OpenStreetMap (el extracto de Geofabrik de 26-9-2026 que lleva el
     repositorio, datos/osm-geofabrik; © colaboradores de OpenStreetMap, ODbL), que coinciden con las fichas de la
     app: el ayuntamiento de El Rosario (junto a la plaza del Adelantado, en La Esperanza), el área recreativa de La
     Caldera, el centro de visitantes de El Portillo, la degollada de Guajara, Vilaflor y la plaza del Cristo de la
     Salud, en Arona. corto: el nombre en el mapa. */
  var GR131 = { total: 85.55, paradas: [
    { id: 'esperanza', nombre: 'La Esperanza', corto: 'La Esperanza', km: 0, lat: 28.450988, lon: -16.367182 },
    { id: 'caldera', nombre: 'La Caldera', corto: 'La Caldera', km: 29.8, lat: 28.357339, lon: -16.501643 },
    { id: 'portillo', nombre: 'El Portillo', corto: 'El Portillo', km: 42.9, lat: 28.304557, lon: -16.566618 },
    { id: 'guajara', nombre: 'Degollada de Guajara', corto: 'Guajara', km: 56.0, lat: 28.219188, lon: -16.598240 },
    { id: 'vilaflor', nombre: 'Vilaflor', corto: 'Vilaflor', km: 67.3, lat: 28.159095, lon: -16.636509 },
    { id: 'arona', nombre: 'Arona', corto: 'Arona', km: 85.55, lat: 28.100275, lon: -16.680903 }
  ] };
  var TEIDE = { nombre: 'Teide', alt: 3715, lat: 28.2725, lon: -16.6422 };   /* la cumbre y su altitud, como en la ficha de la app; el nombre es propio, como los de las paradas */
  /* La costa de Tenerife: el borde exterior de los límites municipales de 2015 que lleva el repositorio, simplificado
     a 265 puntos (tools/cuerpo_isla.py la escribe y la comprueba). «lat,lon», desde la punta de Anaga, en el sentido
     de las agujas del reloj. */
  var COSTA = '28.5811,-16.1341 28.5739,-16.1341 28.5727,-16.1282 28.5637,-16.1267 28.5593,-16.1200 28.5536,-16.1194 28.5463,-16.1275 28.5364,-16.1295 28.5321,-16.1256 28.5350,-16.1332 28.5314,-16.1392 28.5271,-16.1385 28.5249,-16.1432 28.5214,-16.1431 28.5228,-16.1563 28.5183,-16.1677 28.5082,-16.1805 28.5084,-16.1865 28.4961,-16.2002 28.4928,-16.2111 28.4991,-16.2027 28.4946,-16.2119 28.4837,-16.2252 28.4829,-16.2284 28.4905,-16.2196 28.4907,-16.2250 28.4849,-16.2292 28.4855,-16.2371 28.4710,-16.2462 28.4689,-16.2432 28.4791,-16.2356 28.4557,-16.2470 28.4681,-16.2428 28.4634,-16.2474 28.4545,-16.2490 28.4557,-16.2525 28.4505,-16.2538 28.4518,-16.2600 28.4472,-16.2698 28.4143,-16.3007 28.4046,-16.3176 28.4000,-16.3202 28.4006,-16.3337 28.3867,-16.3472 28.3795,-16.3606 28.3619,-16.3636 28.3542,-16.3698 28.3195,-16.3593 28.3044,-16.3617 28.2847,-16.3838 28.2646,-16.3873 28.2580,-16.3948 28.2349,-16.4073 28.2237,-16.4097 28.2046,-16.4247 28.1985,-16.4210 28.1886,-16.4275 28.1812,-16.4259 28.1737,-16.4303 28.1683,-16.4250 28.1642,-16.4271 28.1646,-16.4315 28.1568,-16.4344 28.1493,-16.4257 28.1411,-16.4333 28.1423,-16.4398 28.1351,-16.4417 28.1347,-16.4488 28.1294,-16.4488 28.1206,-16.4630 28.1140,-16.4620 28.1084,-16.4722 28.1043,-16.4727 28.0902,-16.4899 28.0786,-16.4927 28.0769,-16.5030 28.0677,-16.5066 28.0639,-16.5145 28.0593,-16.5154 28.0595,-16.5206 28.0528,-16.5225 28.0497,-16.5316 28.0427,-16.5342 28.0422,-16.5411 28.0289,-16.5413 28.0248,-16.5469 28.0314,-16.5571 28.0292,-16.5956 28.0191,-16.6128 28.0221,-16.6109 28.0185,-16.6257 28.0099,-16.6311 28.0093,-16.6383 28.0038,-16.6435 28.0082,-16.6515 28.0059,-16.6562 28.0086,-16.6643 28.0033,-16.6668 28.0047,-16.6718 27.9981,-16.6789 27.9989,-16.6913 28.0040,-16.7018 28.0124,-16.7078 28.0280,-16.7047 28.0329,-16.7093 28.0471,-16.7113 28.0501,-16.7183 28.0459,-16.7174 28.0518,-16.7240 28.0510,-16.7326 28.0546,-16.7372 28.0726,-16.7327 28.0779,-16.7381 28.0798,-16.7355 28.0866,-16.7379 28.0925,-16.7498 28.0985,-16.7527 28.1012,-16.7593 28.1051,-16.7581 28.1047,-16.7617 28.1099,-16.7625 28.1096,-16.7694 28.1135,-16.7683 28.1125,-16.7726 28.1184,-16.7745 28.1201,-16.7795 28.1578,-16.8043 28.1745,-16.8069 28.1798,-16.8131 28.1808,-16.8199 28.1936,-16.8279 28.1997,-16.8280 28.2075,-16.8375 28.2174,-16.8363 28.2205,-16.8398 28.2263,-16.8394 28.2265,-16.8434 28.2337,-16.8419 28.2392,-16.8464 28.2405,-16.8427 28.2474,-16.8441 28.2484,-16.8396 28.2555,-16.8378 28.2642,-16.8409 28.2686,-16.8509 28.2729,-16.8503 28.2748,-16.8593 28.2831,-16.8634 28.2879,-16.8617 28.2900,-16.8664 28.2995,-16.8708 28.3029,-16.8800 28.3124,-16.8804 28.3207,-16.8925 28.3320,-16.8965 28.3424,-16.9159 28.3419,-16.9259 28.3428,-16.9207 28.3532,-16.9238 28.3609,-16.9178 28.3652,-16.9050 28.3633,-16.8910 28.3689,-16.8853 28.3673,-16.8821 28.3712,-16.8712 28.3756,-16.8701 28.3756,-16.8602 28.3790,-16.8605 28.3881,-16.8489 28.3867,-16.8432 28.3907,-16.8411 28.3936,-16.8281 28.3872,-16.8254 28.3762,-16.8086 28.3790,-16.8044 28.3768,-16.7944 28.3733,-16.7922 28.3746,-16.7740 28.3708,-16.7683 28.3758,-16.7633 28.3707,-16.7521 28.3824,-16.7341 28.3770,-16.7308 28.3770,-16.7246 28.3833,-16.7242 28.3839,-16.7201 28.3877,-16.7193 28.3838,-16.7132 28.3839,-16.7010 28.3873,-16.6946 28.3959,-16.6940 28.3927,-16.6932 28.3905,-16.6809 28.3943,-16.6756 28.4020,-16.6742 28.3990,-16.6708 28.4012,-16.6672 28.3988,-16.6615 28.4015,-16.6581 28.3958,-16.6528 28.3986,-16.6439 28.3941,-16.6368 28.3964,-16.6274 28.3941,-16.6039 28.4005,-16.5962 28.3982,-16.5879 28.4051,-16.5782 28.4042,-16.5727 28.4126,-16.5664 28.4111,-16.5623 28.4189,-16.5549 28.4175,-16.5460 28.4210,-16.5434 28.4204,-16.5395 28.4168,-16.5403 28.4166,-16.5332 28.4189,-16.5141 28.4250,-16.5028 28.4406,-16.4939 28.4375,-16.4876 28.4410,-16.4766 28.4486,-16.4700 28.4549,-16.4735 28.4553,-16.4675 28.4599,-16.4660 28.4597,-16.4562 28.4686,-16.4567 28.4738,-16.4492 28.4774,-16.4512 28.4743,-16.4451 28.4801,-16.4444 28.4893,-16.4287 28.5006,-16.4243 28.5028,-16.4263 28.5123,-16.4199 28.5182,-16.4209 28.5336,-16.4022 28.5336,-16.3984 28.5383,-16.3977 28.5463,-16.3860 28.5482,-16.3774 28.5452,-16.3656 28.5497,-16.3545 28.5534,-16.3539 28.5575,-16.3340 28.5654,-16.3316 28.5705,-16.3339 28.5768,-16.3294 28.5788,-16.3192 28.5712,-16.3158 28.5744,-16.3071 28.5691,-16.2964 28.5711,-16.2880 28.5765,-16.2855 28.5719,-16.2751 28.5780,-16.2725 28.5693,-16.2570 28.5718,-16.2432 28.5654,-16.2237 28.5685,-16.2063 28.5727,-16.1997 28.5721,-16.1928 28.5852,-16.1722 28.5840,-16.1684 28.5886,-16.1583';
  /* el trazado oficial del GR 131, si algún día está (tools/gr131_trazado.py lo escribe desde un GPX); si no, el
     esquema: una curva suave entre las paradas */
  var GR131_TRAZADO = './datos/cuerpo/gr131-trazado.json';
  /* (8-11-2026, bloque 8) el fondo del mapa: la isla con su relieve (el de «La isla en 3D»: desde el 17-11-2026, el MDT05 del IGN en celdas de
     60 m) y su suelo (bosque, matorral, roca, cultivos y pueblos: la capa landuse del mapa OSM de la app), el mar con tres
     líneas de agua (dibujo, no profundidades) y la costa de los límites municipales entera, en la proyección de islaP(); de
     día y de noche. Lo pinta tools/cuerpo_isla_relieve.py, que comprueba que la proyección sea la de aquí. Si no carga, queda
     la costa de COSTA sobre el color del mar. */
  var ISLA_RELIEVE = { dia: './datos/cuerpo/isla-relieve-dia.webp', noche: './datos/cuerpo/isla-relieve-noche.webp' };
  /* la nota que pide la licencia del relieve a quien enseña una obra derivada, palabra por palabra y sin traducir, como la
     enseña «La isla en 3D»: la de mapa/tenerife-relieve.json (fuente.credito; y fuente.responsabilidad, si la hay), y
     tools/cuerpo_isla_relieve.py --comprobar mira que sean esas y solo esas. Desde el 17-11-2026 el relieve es el MDT05 del
     IGN (CC BY 4.0): una nota, la que da su metadato. Con el Copernicus DEM eran dos (su licencia, artículo 6, b y c). */
  var RELIEVE_NOTAS = ['Obra derivada de MDT05-cob1 2008-2015 CC-BY 4.0 scne.es'];
  /* el compañero de travesía (bloque 8): a pie, uno de tres; en bici, una de tres. Por el agua la isla se rodea, no se
     cruza: ni a nado ni en kayak (Jerome, 8-11-2026: «A pie y bici») */
  var COMP_PIE = ['persona', 'perro', 'lagarto'], COMP_BICI = ['carretera', 'montana', 'electrica'];
  /* su tamaño en el mapa (el dibujo mide 64): los altos, algo más de la mitad; los bajos, un poco más */
  var COMP_TAM = { persona: .56, perro: .6, lagarto: .72, carretera: .58, montana: .58, electrica: .58 };
  /* (8-11-2026, bloque 8) Los compañeros de travesía: dibujos en SVG, de lado y mirando a la derecha, en una caja de 64 × 64 con
     el suelo en y = 60, sin degradados ni ids (se ponen varias veces en la misma pantalla): el volumen sale de capas encima, de
     negro o blanco translúcido. Las partes que se mueven llevan su clase (pierna-a/b, brazo-a/b, cola, rueda, biela).
     La persona y los ciclistas llevan los colores de «Aspecto»; el presa canario es leonado atigrado con su máscara negra; el
     lagarto tizón (Gallotia galloti), el macho, pardo oscuro con las manchas azules del costado y de la mejilla. */
  var COMP_ARTE = (function () {
    function g(cls, cont, extra) { return '<g class="' + cls + '"' + (extra || '') + '>' + cont + '</g>'; }
    var SOMBRA = 'fill="#000" fill-opacity=".16"', LUZ = 'fill="#fff" fill-opacity=".28"';
    function persona(c) {
      var pierna = function (cls, d, bota, osc) {
        return g(cls, '<path d="' + d + '" fill="none" stroke="' + c.abajo + '" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>' +
          (osc ? '<path d="' + d + '" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>' : '') +
          '<path d="' + bota + '" fill="' + c.calzado + '"/><path d="' + bota + '" fill="#000" fill-opacity="' + (osc ? '.38' : '.18') + '"/>');
      };
      return pierna('pierna-b', 'M30.5 38.5 L27.6 47.6 L25.4 56.4', 'M22.2 55.2 h6.4 a2.2 2.2 0 0 1 2.2 2.2 v1.6 h-9.4 a1.6 1.6 0 0 1 -1.6 -1.6 a2.2 2.2 0 0 1 2.4 -2.2z', true) +
        g('brazo-b', '<path d="M29.6 24.6 L26.9 31.2 L26.4 36.2" fill="none" stroke="' + c.piel + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M29.6 24.6 L26.9 31.2 L26.4 36.2" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="3.4" stroke-linecap="round"/>') +
        '<path d="M20.4 22.6 q0 -2.6 2.6 -2.6 h4.2 v17.4 h-4.4 q-2.4 0 -2.4 -2.4z" fill="#E2723A"/>' +
        '<path d="M20.4 30 h6.8 v7.4 h-4.4 q-2.4 0 -2.4 -2.4z" fill="#000" fill-opacity=".18"/>' +
        '<path d="M21.2 23.4 q0 -1.6 1.8 -1.8 h1.6 v6 h-3.4z" fill="#fff" fill-opacity=".25"/>' +
        '<rect x="19.2" y="31.6" width="3" height="5.2" rx="1.2" fill="#B8552A"/>' +
        '<path d="M27.6 22.2 q1.8 -2.2 5 -2 q3.6 .3 4.4 3.4 l1.2 7.6 q.5 3.6 -.6 7.6 l-.4 1.4 h-10.4 l-.2 -2 q-.6 -8.6 1 -16z" fill="' + c.arriba + '"/>' +
        '<path d="M27.6 22.2 q-1.6 7.4 -1 16 l.2 2 h3.6 q-1.4 -8.8 .2 -18.6 q-1.6 -.6 -3 .6z" fill="#000" fill-opacity=".14"/>' +
        '<path d="M33 21.4 q2.6 .4 3.4 2.8 l.8 4.6 q-1.6 -3.8 -4.2 -7.4z" fill="#fff" fill-opacity=".3"/>' +
        '<path d="M28.2 21.6 q3.6 6.2 1.6 15.6" fill="none" stroke="#B8552A" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M26.9 38.6 h11.2" stroke="#000" stroke-opacity=".28" stroke-width="1.4"/>' +
        pierna('pierna-a', 'M32.4 38.4 L35.6 47.4 L36.4 56.4', 'M33.6 55.2 h6.2 a2.6 2.6 0 0 1 2.6 2.6 v1.2 h-9.6 a1.4 1.4 0 0 1 -1.4 -1.4 a2.4 2.4 0 0 1 2.2 -2.4z', false) +
        '<path d="M32.6 18.6 h3 v3.4 h-3z" fill="' + c.piel + '"/><path d="M32.6 18.6 h3 v1.8 q-1.6 .6 -3 0z" fill="#000" fill-opacity=".2"/>' +
        '<circle cx="34.4" cy="14.2" r="5.5" fill="' + c.piel + '"/><path d="M39.6 13.6 q1.4 .8 .4 2 l-1 .3z" fill="' + c.piel + '"/>' +
        '<path d="M29.4 13 q.2 -5 5 -5.2 q-2.6 2.4 -2.4 5.4 q.2 2.2 -1 4.2 q-1.8 -1.8 -1.6 -4.4z" fill="' + c.pelo + '"/>' +
        '<circle cx="32.6" cy="15" r="1.3" fill="#000" fill-opacity=".14"/><circle cx="37.5" cy="13.3" r=".75" fill="#1E1A18"/>' +
        '<path d="M36.6 17.4 q1.2 .6 2.2 0" fill="none" stroke="#000" stroke-opacity=".35" stroke-width=".7" stroke-linecap="round"/>' +
        '<path d="M28.8 12.2 q.4 -5.6 6 -5.8 q5 .2 5.6 4.8 q-5.8 -1.2 -11.6 1z" fill="#2E6E62"/>' +
        '<path d="M34.6 11.6 q4.4 -.6 8.6 .4 q.6 .8 -.4 1.2 q-4 -.6 -8.2 -.4z" fill="#245A50"/>' +
        '<path d="M31 10.4 q1.6 -3.2 4.4 -3.4 q-2.6 1.4 -3 3.2z" fill="#fff" fill-opacity=".3"/>' +
        g('brazo-a', '<path d="M42.6 33.4 L46.6 59.4" stroke="#5E6672" stroke-width="1.3" stroke-linecap="round"/>' +
          '<path d="M46.2 57 l1.4 -.2" stroke="#2B2F36" stroke-width="1.6" stroke-linecap="round"/>' +
          '<path d="M34.6 24 L38.8 29.6 L42.4 32.8" fill="none" stroke="' + c.piel + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M33.2 22.6 q2.6 .2 3.6 3.2 l-2.6 1.6 q-1.6 -2 -1 -4.8z" fill="' + c.arriba + '"/>' +
          '<circle cx="42.6" cy="33" r="1.9" fill="' + c.piel + '"/><circle cx="42.6" cy="33" r="1.9" fill="#000" fill-opacity=".1"/>');
    }
    function perro() {
      var P = '#B98A55', P2 = '#94683C', MASC = '#2A211C';
      var pata = function (cls, d, osc) { return g(cls, '<path d="' + d + '" fill="' + (osc ? P2 : P) + '"/>' + (osc ? '<path d="' + d + '" fill="#000" fill-opacity=".18"/>' : '')); };
      return pata('pierna-b', 'M23.6 41.4 q-3.6 4.2 -3.2 8.6 l.2 3.4 q-2 .6 -2.6 2.6 l-.4 3.2 h5.6 l.2 -3 q2 -3.6 2.6 -8.4 q.6 -3.6 2.4 -5.6z', true) +
        pata('brazo-b', 'M40.2 42.6 l.4 7.8 l-.4 6.4 q-.6 .8 -.6 2.4 v.6 h5.2 l-.2 -2.6 l.8 -7 l.8 -7.4z', true) +
        g('cola', '<path d="M16.4 31.2 q-5.6 3.4 -6.6 10.6 q-.4 3.4 .8 5.8 q.6 -4.6 2.6 -8.2 q2 -3.2 5.2 -5z" fill="' + P2 + '"/>' +
          '<path d="M16.4 31.2 q-4.4 2.6 -5.8 8.4 q2.2 -3.4 5.6 -5.2z" fill="#fff" fill-opacity=".14"/>') +
        '<path d="M16.6 30.4 q2.6 -2.6 8 -2.4 l13.2 -.4 q3.2 -.2 5.2 -2.4 l3.4 -3.6 l5.2 6.6 q1.8 4 .2 8 q-1.4 3.4 -3.6 5.6 q-1.8 2.2 -4.6 2.6 q-6.8 .2 -12 -.4 q-3.4 .4 -5.6 2.4 q-3.2 1.6 -6.2 -.6 q-3.2 -3 -3.8 -8.2 q-.4 -4.2 .6 -7.2z" fill="' + P + '"/>' +
        '<g fill="none" stroke="#4E3420" stroke-opacity=".22" stroke-width=".85" stroke-linecap="round">' +
          '<path d="M20.6 30.6 q-.8 3.4 .4 6.6 q.6 2 .2 4"/><path d="M24 29.4 q-1.2 4.6 .2 8.4"/><path d="M27.2 29 q-.4 2.6 .2 4.6 q.6 2.6 -.2 5.6"/>' +
          '<path d="M30.8 28.8 q-1 4 .4 8.8"/><path d="M34.2 28.6 q-.6 3.2 .4 6 q.2 2.2 -.4 4"/><path d="M37.6 28.4 q-1 4.6 .6 9"/><path d="M41.2 28 q-.8 3.6 .6 7.2"/>' +
          '<path d="M18 33.4 q-.4 2.8 .8 5.6"/><path d="M44.4 30.6 q-.4 2.4 .4 4.6"/></g>' +
        '<path d="M40.8 31.4 q4.4 .4 5.2 5.6 q-.4 4.2 -3.4 6.4 q1.4 -5.4 -1.8 -12z" fill="#fff" fill-opacity=".14"/>' +
        '<path d="M18.2 32.8 q4.6 -.6 6.4 4.6 q.8 4.4 -2.6 7.4 q.8 -6.4 -3.8 -12z" fill="#fff" fill-opacity=".12"/>' +
        '<path d="M18.8 29.8 q3 -1.6 7.4 -1.4 l12.8 -.4 q2.6 0 4.2 -1.2 q-1.2 2.4 -4 2.8 l-12.2 .4 q-5 0 -8.2 -.2z" ' + LUZ + '/>' +
        '<path d="M23.2 42.6 q3.4 -.6 6.6 -.2 q6 .6 11.6 .2 q2.4 -.2 4.6 -1.6 q-1.4 3 -4.2 3.6 q-6.8 .2 -12 -.4 q-3.4 .4 -5.6 2.4 q-1.4 .8 -3 .6 q.4 -2.6 2 -4.6z" ' + SOMBRA + '/>' +
        '<path d="M44.6 25.6 q3.4 -1.2 7.2 1.6 l-1.2 2.2 q-3.4 -2.2 -6.8 -1.4z" fill="#B3352B"/><circle cx="47.4" cy="28" r=".95" fill="#E8B23A"/>' +
        '<path d="M45 18.4 q2.2 -4.6 7.6 -4.6 q4.4 .2 6 3.6 l.6 1.4 q3.2 .2 3.8 3.6 q.4 3 -.8 5.2 q-1.6 2.6 -4.6 2.8 q-2.8 .2 -5.4 -.8 q-4.2 -1 -6.2 -4 q-1.8 -3 -1 -7.2z" fill="' + P + '"/>' +
        '<path d="M53.4 19.2 q3.4 -.6 6.4 .8 q3.2 .2 3.8 3.6 q.4 3 -.8 5.2 q-1.6 2.6 -4.6 2.8 q-2.8 .2 -5.4 -.8 q-.6 -.2 -1.2 -.6 q2.4 -2.2 2.2 -5.6 q-.2 -2.8 -.4 -5.4z" fill="' + MASC + '"/>' +
        '<path d="M50.6 18.4 q1.8 -1.6 4.4 -1.4 l-.4 3.8 q-2.4 -.8 -4 -2.4z" fill="' + MASC + '" fill-opacity=".75"/>' +
        '<path d="M47.4 16.4 q2.6 -2.6 6.8 -2.2 q-3.4 .8 -5.4 2.8z" ' + LUZ + '/>' +
        '<path d="M45.4 22.8 q1.6 4.4 6.4 5.6 q-3.8 1.4 -6 -1.6 q-.8 -1.6 -.4 -4z" ' + SOMBRA + '/>' +
        '<path d="M45.8 16.8 q.2 -3.6 3 -4.8 q1.8 1.4 1.6 3.8 q-.2 1.4 -1.4 2 q-1.8 .2 -3.2 -1z" fill="' + MASC + '"/>' +
        '<path d="M46.8 15.6 q.4 -2 1.8 -2.8 q.8 1 .6 2.4z" fill="#fff" fill-opacity=".18"/>' +
        '<circle cx="53.2" cy="20.6" r="1.1" fill="#120D0A"/><circle cx="53.55" cy="20.25" r=".36" fill="#fff"/>' +
        '<path d="M52 19.2 q1.4 -.8 2.8 -.2" fill="none" stroke="#000" stroke-opacity=".45" stroke-width=".6" stroke-linecap="round"/>' +
        '<path d="M61.2 20.8 q2 .2 2.2 2 q-.2 1.4 -2 1.4 q-1.2 -1.4 -.2 -3.4z" fill="#0E0A08"/>' +
        '<path d="M61.9 21.4 q.6 .1 .8 .6" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".45" stroke-linecap="round"/>' +
        '<path d="M63 26.2 q-2.6 2 -6.2 1.2" fill="none" stroke="#000" stroke-opacity=".55" stroke-width=".7" stroke-linecap="round"/>' +
        pata('brazo-a', 'M43.4 41.6 q1.4 4 1 8.6 l-.4 6.4 q-.2 1.4 .6 2.4 h5.6 q0 -1.6 -1.8 -2.2 l.6 -6.8 q.6 -5.2 -.4 -9.8z', false) +
        '<path d="M44.6 43 q.8 3.8 .4 7.6 l-.2 3.4 q.8 -3.6 .6 -7 q-.2 -2.4 -.8 -4z" ' + LUZ + '/>' +
        '<path d="M44.2 57.6 h5.4 q.6 .6 .6 1.4 h-6.2z" fill="#000" fill-opacity=".2"/>' +
        pata('pierna-a', 'M20.6 37.6 q6 .4 7.8 5.6 q.6 2.8 -1.4 5.4 q-2 2.6 -2.2 5 l-.2 2.4 q0 1.2 .8 2 h5.4 q0 -1.6 -1.8 -2 l.6 -3 q1.4 -3.6 1.4 -7.6 q-.2 -5.6 -4.2 -8.4z', false) +
        '<path d="M24.8 57.6 h5.4 q.6 .6 .6 1.4 h-6.2z" fill="#000" fill-opacity=".2"/>';
    }
    function lagarto() {
      var C = '#2B2924', C2 = '#3F3B32', AZ = '#38A3E6';
      var pata = function (cls, d, x, y, osc) {
        var col = osc ? '#1B1A16' : C;
        return g(cls, '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M' + x + ' ' + y + ' l3.2 .4 M' + x + ' ' + y + ' l2.6 -1.4 M' + x + ' ' + y + ' l-2.2 .6 M' + x + ' ' + y + ' l1.2 1.6" fill="none" stroke="' + col + '" stroke-width=".9" stroke-linecap="round"/>');
      };
      return pata('pierna-b', 'M29.4 45.6 q-4.4 1.4 -6 4.2 l1.8 4.2', 25.2, 54, true) +
        pata('brazo-b', 'M46.4 45.4 l-2.4 3.6 l2.2 3.8', 46.2, 52.8, true) +
        g('cola', '<path d="M26.4 42.6 q-6.6 -1 -12.6 1.8 q-5.4 2.6 -9.4 2.2 q-2.4 -.2 -4 -1.2 q1.4 2.2 4.2 2.6 q4.6 .6 9.6 -1.6 q6.2 -2.6 12.4 -.6z" fill="' + C + '"/>' +
          '<path d="M26.4 45.6 q-6 -1.6 -12.2 .8 q-5.2 2.2 -9.6 1.8 q4.6 1.2 9.8 -.6 q6.4 -2.4 12 -.4z" fill="#000" fill-opacity=".3"/>' +
          '<g fill="' + C2 + '"><circle cx="20" cy="43.2" r=".5"/><circle cx="15.6" cy="44.4" r=".45"/><circle cx="11.2" cy="45.8" r=".4"/><circle cx="7" cy="46.6" r=".35"/></g>') +
        '<path d="M25 42.8 q2.2 -4 8.4 -4.6 l9.2 -.4 q3.6 0 5.6 1.4 l1.8 1.6 q.4 2.6 -1.2 4.2 q-2.2 1.8 -6.4 2 l-10.6 .4 q-5.4 .2 -6.8 -4.6z" fill="' + C + '"/>' +
        '<path d="M28.8 39.6 q2.6 -1.2 6 -1.4 l8.2 -.3 q3 0 4.8 1.2 q-3.8 -.4 -8.4 -.2 q-5.6 .2 -10.6 .7z" fill="#fff" fill-opacity=".16"/>' +
        '<g fill="#8A825A" fill-opacity=".75"><circle cx="30" cy="40.2" r=".45"/><circle cx="32.4" cy="39.6" r=".45"/><circle cx="34.8" cy="39.4" r=".45"/><circle cx="37.2" cy="39.2" r=".45"/><circle cx="39.6" cy="39.2" r=".45"/><circle cx="42" cy="39.2" r=".45"/><circle cx="44.4" cy="39.4" r=".45"/>' +
          '<circle cx="31.2" cy="41.4" r=".38"/><circle cx="36" cy="40.8" r=".38"/><circle cx="40.8" cy="40.6" r=".38"/><circle cx="45.4" cy="40.8" r=".38"/></g>' +
        '<g fill="' + AZ + '"><circle cx="30.2" cy="44" r="1.05"/><circle cx="33.6" cy="44.5" r="1.25"/><circle cx="37.2" cy="44.5" r="1.3"/><circle cx="40.8" cy="44.3" r="1.2"/><circle cx="44.2" cy="43.8" r="1.05"/><circle cx="47.2" cy="43" r=".8"/></g>' +
        '<g fill="#BFE6FF"><circle cx="33.3" cy="44.2" r=".4"/><circle cx="36.9" cy="44.2" r=".42"/><circle cx="40.5" cy="44" r=".4"/></g>' +
        '<path d="M27.6 46.4 q7.6 1.6 19.6 .4 q-2.2 1.2 -5.6 1.4 l-8.6 .3 q-3.8 0 -5.4 -2.1z" fill="#7C6C3E" fill-opacity=".55"/>' +
        '<path d="M48.4 39.6 q2.6 -2.4 6.6 -2.4 q3.8 0 6.6 2.4 l1.8 1.8 q.2 .8 -.6 1.2 q-2.6 1.8 -6.6 2.2 q-3.6 .4 -6.4 -.8 l-2.4 -1.4z" fill="' + C + '"/>' +
        '<path d="M53.6 37.6 q3.8 -.2 7 2.2 q-3.6 -1 -7.2 -1.2z" fill="#fff" fill-opacity=".2"/>' +
        '<path d="M50.6 42.6 q1.8 -1 3.6 .2 q-.6 1.8 -2.2 1.6 q-1.2 -.4 -1.4 -1.8z" fill="' + AZ + '"/>' +
        '<circle cx="51.2" cy="40" r=".8" fill="#14130F"/>' +
        '<circle cx="56" cy="39.4" r="1.2" fill="#D6A62F"/><circle cx="56.2" cy="39.4" r=".6" fill="#0B0A08"/><circle cx="56.4" cy="39.1" r=".2" fill="#fff"/>' +
        '<path d="M62.6 41.8 q-4 1.2 -8.8 .6" fill="none" stroke="#000" stroke-opacity=".6" stroke-width=".55" stroke-linecap="round"/>' +
        pata('pierna-a', 'M31.8 46.2 q2.4 3.2 1.2 7.4', 33, 53.8, false) +
        pata('brazo-a', 'M47.8 45.6 q2.6 2.4 3.4 6.6', 51.4, 52.6, false);
    }
    function rueda(cx, cy, r, gorda) {
      var rad = [];
      for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; rad.push('M' + (cx + Math.cos(a) * (r - 2.2)).toFixed(2) + ' ' + (cy + Math.sin(a) * (r - 2.2)).toFixed(2) + 'L' + (cx - Math.cos(a) * (r - 2.2)).toFixed(2) + ' ' + (cy - Math.sin(a) * (r - 2.2)).toFixed(2)); }
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r - (gorda ? 1.6 : 1)) + '" fill="none" stroke="#23262B" stroke-width="' + (gorda ? 3.6 : 2.2) + '"/>' +
        (gorda ? '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#14161A" stroke-width="1.4" stroke-dasharray="1.2 1.6"/>' : '') +
        g('rueda', '<path d="' + rad.join('') + '" stroke="#9AA3AE" stroke-width=".55"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - (gorda ? 3.6 : 2.4)) + '" fill="none" stroke="#C9D0D8" stroke-width=".9"/>',
          ' style="transform-origin:' + cx + 'px ' + cy + 'px"') +
        '<circle cx="' + cx + '" cy="' + cy + '" r="1.3" fill="#5E6672"/>';
    }
    function ciclista(c, tipo) {
      var R = 10.4, ry = 49.4, rx1 = 14, rx2 = 49, bb = [29, 50.4];
      var cuadro = { carretera: '#D33A3A', montana: '#1E9E8F', electrica: '#4E7BD8' }[tipo], bici = '';
      if (tipo === 'electrica') {
        /* cuadro bajo, batería en el tubo diagonal, guardabarros y portabultos */
        bici += '<path d="M' + rx1 + ' ' + ry + ' L' + bb[0] + ' ' + bb[1] + ' L25.2 31.6 M' + bb[0] + ' ' + bb[1] + ' Q33 40 42.6 33.2 M25.2 33 L' + rx1 + ' ' + ry + ' M42.6 30.6 L' + rx2 + ' ' + ry + '" fill="none" stroke="' + cuadro + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M30.4 46.6 q3.2 -4.2 8.4 -8.6" fill="none" stroke="#3A3F48" stroke-width="3.8" stroke-linecap="round"/>' +
          '<path d="M33.6 43.2 l1.6 -1.4" stroke="#7CE08A" stroke-width="1.3" stroke-linecap="round"/>' +
          '<path d="M' + (rx1 - 9) + ' ' + (ry - 4) + ' a' + (R + 1.6) + ' ' + (R + 1.6) + ' 0 0 1 ' + (R + 6) + ' -6.4" fill="none" stroke="#5E6672" stroke-width="1.6" stroke-linecap="round"/>' +
          '<path d="M' + (rx2 - 7) + ' ' + (ry - 8.6) + ' a' + (R + 1.6) + ' ' + (R + 1.6) + ' 0 0 1 ' + (R + 4.4) + ' 6" fill="none" stroke="#5E6672" stroke-width="1.6" stroke-linecap="round"/>' +
          '<path d="M8.6 36.4 h10.6 M10 36.4 l4 13" fill="none" stroke="#5E6672" stroke-width="1.3" stroke-linecap="round"/>';
      } else {
        var tt = tipo === 'montana' ? 'M25.4 33.6 L42.6 31.8' : 'M25.6 32.4 L43 32.2';
        bici += '<path d="M' + rx1 + ' ' + ry + ' L' + bb[0] + ' ' + bb[1] + ' L25.2 31 M' + bb[0] + ' ' + bb[1] + ' L42.6 33.8 ' + tt + ' M25.4 32.6 L' + rx1 + ' ' + ry + '" fill="none" stroke="' + cuadro + '" stroke-width="' + (tipo === 'montana' ? 3 : 2.4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
        bici += tipo === 'montana' ? '<path d="M43 31 L46 41.6" stroke="#2B2F36" stroke-width="3.2" stroke-linecap="round"/><path d="M46 41.6 L' + rx2 + ' ' + ry + '" stroke="#C9D0D8" stroke-width="2" stroke-linecap="round"/>'
          : '<path d="M43 31 L' + rx2 + ' ' + ry + '" stroke="' + cuadro + '" stroke-width="2.2" stroke-linecap="round"/>';
      }
      bici += '<path d="M26.4 33.6 L' + (bb[0] - .4) + ' ' + (bb[1] - 2) + '" stroke="#fff" stroke-opacity=".35" stroke-width=".8" stroke-linecap="round"/>';
      if (tipo === 'carretera') bici += '<path d="M43 31.6 l2.8 -1.2 q2.6 .2 2.6 2.8 q0 2.4 -2.2 2.8" fill="none" stroke="#23262B" stroke-width="1.8" stroke-linecap="round"/>';
      else if (tipo === 'montana') bici += '<path d="M42.6 31.6 l1.6 -3.2 h3.4" fill="none" stroke="#23262B" stroke-width="1.9" stroke-linecap="round"/>';
      else bici += '<path d="M42.4 30.8 l1 -4 q2.6 -1 4.4 .6" fill="none" stroke="#23262B" stroke-width="1.9" stroke-linecap="round"/>';
      bici += '<path d="M25.2 31.4 l-.6 -2.6 M21.2 28.2 h6.8 q.6 1.2 -.6 1.6 h-5.4 q-1.2 -.4 -.8 -1.6z" fill="#23262B" stroke="#23262B" stroke-width="1.2" stroke-linecap="round"/>';
      bici = rueda(rx1, ry, R, tipo === 'montana') + rueda(rx2, ry, R, tipo === 'montana') + bici;
      var biela = g('biela', '<path d="M' + bb[0] + ' ' + (bb[1] - 4.4) + ' L' + bb[0] + ' ' + (bb[1] + 4.4) + '" stroke="#5E6672" stroke-width="1.6" stroke-linecap="round"/>' +
        '<rect x="' + (bb[0] - 2.2) + '" y="' + (bb[1] - 5.2) + '" width="4.4" height="1.4" rx=".6" fill="#23262B"/><rect x="' + (bb[0] - 2.2) + '" y="' + (bb[1] + 3.8) + '" width="4.4" height="1.4" rx=".6" fill="#23262B"/>',
        ' style="transform-origin:' + bb[0] + 'px ' + bb[1] + 'px"');
      var plato = '<circle cx="' + bb[0] + '" cy="' + bb[1] + '" r="3.4" fill="none" stroke="#5E6672" stroke-width="1.2"/>';
      /* la postura: en la de carretera, agachado; en la de montaña, a medias; en la eléctrica, recto */
      var hombro = { carretera: [37.4, 27.4], montana: [35.8, 25], electrica: [32.4, 22.2] }[tipo];
      var cadera = [25.8, 29.4], mano = { carretera: [45.4, 34], montana: [46.6, 28.8], electrica: [46.4, 27] }[tipo];
      var cab = { carretera: [42.4, 22.6], montana: [40.6, 19.6], electrica: [35.6, 15.8] }[tipo];
      var codo = [(hombro[0] + mano[0]) / 2 + .6, (hombro[1] + mano[1]) / 2 + 2.2];
      var pB = 'M' + cadera[0] + ' ' + cadera[1] + ' L33.6 38.2 L30.2 45.6', pA = 'M' + cadera[0] + ' ' + cadera[1] + ' L32.4 41.4 L28.8 54.4', cuerpo = '';
      cuerpo += g('pierna-b', '<path d="' + pB + '" fill="none" stroke="' + c.abajo + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="' + pB + '" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M28.2 44.4 h4.6 q1 .9 0 1.8 h-4.6z" fill="' + c.calzado + '"/><path d="M28.2 44.4 h4.6 q1 .9 0 1.8 h-4.6z" fill="#000" fill-opacity=".3"/>');
      cuerpo += '<path d="M' + (cadera[0] - 2.4) + ' ' + (cadera[1] + 1.6) + ' L' + (hombro[0] - 1.6) + ' ' + (hombro[1] - 2.6) + ' Q' + (hombro[0] + 2.6) + ' ' + (hombro[1] - 2.4) + ' ' + (hombro[0] + 2) + ' ' + (hombro[1] + 1.8) + ' L' + (cadera[0] + 3) + ' ' + (cadera[1] + 3.6) + 'z" fill="' + c.arriba + '"/>';
      cuerpo += '<path d="M' + (cadera[0] - 2.4) + ' ' + (cadera[1] + 1.6) + ' L' + (hombro[0] - 1.6) + ' ' + (hombro[1] - 2.6) + ' L' + (hombro[0] - .4) + ' ' + (hombro[1] - 2.4) + ' L' + (cadera[0] - .2) + ' ' + (cadera[1] + 2.4) + 'z" fill="#fff" fill-opacity=".3"/>';
      cuerpo += '<path d="M' + (cadera[0] - 2.6) + ' ' + (cadera[1] + 1.2) + ' q1.6 3.4 5.8 2.8" fill="' + c.abajo + '" stroke="' + c.abajo + '" stroke-width="2.4" stroke-linecap="round"/>';
      cuerpo += '<path d="M' + (hombro[0] + .6) + ' ' + (hombro[1] - 2.2) + ' L' + (cab[0] - 1.6) + ' ' + (cab[1] + 3.2) + '" stroke="' + c.piel + '" stroke-width="2.8" stroke-linecap="round"/>';
      cuerpo += '<circle cx="' + cab[0] + '" cy="' + cab[1] + '" r="4.6" fill="' + c.piel + '"/><circle cx="' + (cab[0] + 2.2) + '" cy="' + (cab[1] + .2) + '" r=".7" fill="#1E1A18"/>';
      cuerpo += '<path d="M' + (cab[0] - 5) + ' ' + (cab[1] + .4) + ' q-.2 -6 5.4 -6.6 q5.2 -.2 6 4.6 q-1.6 .2 -2.4 1 q-4.4 -.8 -9 1z" fill="#F4F5F7"/>' +
        '<path d="M' + (cab[0] - 2.8) + ' ' + (cab[1] - 4.4) + ' q2.4 -1.4 5.6 -.2 M' + (cab[0] - 4) + ' ' + (cab[1] - 2) + ' q3.6 -1.6 8.2 -.4" fill="none" stroke="' + cuadro + '" stroke-width="1" stroke-linecap="round"/>' +
        '<path d="M' + (cab[0] - 5) + ' ' + (cab[1] + .4) + ' q.6 1.6 2.4 1.6" fill="none" stroke="' + c.pelo + '" stroke-width="1.6" stroke-linecap="round"/>';
      cuerpo += g('pierna-a', '<path d="' + pA + '" fill="none" stroke="' + c.abajo + '" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M26.6 53.4 h5 q1 .9 0 1.8 h-5z" fill="' + c.calzado + '"/>');
      cuerpo += '<path d="M' + hombro[0] + ' ' + hombro[1] + ' L' + codo[0] + ' ' + codo[1] + ' L' + mano[0] + ' ' + mano[1] + '" fill="none" stroke="' + c.piel + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M' + (hombro[0] - 1.2) + ' ' + (hombro[1] - 1.2) + ' L' + (codo[0] - .6) + ' ' + (codo[1] - 1.2) + '" stroke="' + c.arriba + '" stroke-width="3.2" stroke-linecap="round"/>';
      return bici + plato + cuerpo + biela;
    }
    return {
      persona: persona, perro: perro, lagarto: lagarto,
      carretera: function (c) { return ciclista(c, 'carretera'); },
      montana: function (c) { return ciclista(c, 'montana'); },
      electrica: function (c) { return ciclista(c, 'electrica'); }
    };
  })();
  /* ── los once sellos (8-11-2026, bloque 6) ──
     Los del plan («Amanecer», 6-11): Primer paso · los días de fuerza · los minutos · Sol entero · Doce de doce ·
     10 km a pie · y las cinco paradas del GR 131. Las metas son las de la OMS para la edad de la persona (2 días y
     150 min los adultos; 3 y 420 de 5 a 17 años: metaDias, metaMin), así que el nombre de esos dos sellos lleva la
     cifra. Una vez conseguido, un sello se queda (st.sellos[id] = la fecha), aunque la semana pase: es una
     colección, no una racha. Los iconos son trazos propios (24 × 24). */
  var SELLO_ICONO = {
    huella: '<path d="M9.5 3.5c1.3 0 2.2 1.5 2.2 3.5s-.9 3.7-2.3 3.7S7 9.2 7 7.2s1.1-3.7 2.5-3.7zM15.8 8.5c1.1.2 1.7 1.5 1.4 3.2-.3 1.6-1.3 2.9-2.4 2.7-1.2-.2-1.7-1.6-1.4-3.2.3-1.7 1.3-2.9 2.4-2.7zM7.2 12.8c1.2-.1 2.2.6 2.4 1.8.3 1.5-.5 2.9-1.7 3.1-1.2.2-2.2-.7-2.4-2.2-.2-1.4.5-2.6 1.7-2.7zM13.3 16.8c1-.1 1.9.5 2.1 1.5.2 1.2-.5 2.2-1.5 2.4-1.1.2-2-.6-2.2-1.7-.1-1.1.5-2.1 1.6-2.2z"/>',
    pesa: '<path d="M3.5 9.5v5M6.5 7v10M17.5 7v10M20.5 9.5v5M6.5 12h11"/>',
    ola: '<path d="M3 10c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2 2 2 2 2M3 15c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2 2 2 2 2"/>',
    cuerpo: '<circle cx="12" cy="5" r="2.2"/><path d="M7 9.5h10M12 9.5V15M12 15l-3 5.5M12 15l3 5.5M7 9.5L6 14M17 9.5l1 4.5"/>',
    bota: '<path d="M8 3.5h5v7l5 2.5c1.5.7 2.5 1.8 2.5 3.5V18h-17v-3c0-2 4.5-3 4.5-6z"/><path d="M3.5 20.5h17"/>',
    pino: '<path d="M12 3l4 5.5h-2.3L17 13h-3l3.5 4.5h-11L10 13H7l3.3-4.5H8zM12 17.5V21"/>',
    teide: '<path d="M2.5 19.5L10 7l1.2-1.5h1.6L14 7l7.5 12.5zM9.2 9.8l1.8 2 1.5-1.5 1.5 2"/>',
    estrella: '<path d="M12 3.5l2.5 5.3 5.7.7-4.2 4 1.1 5.7L12 16.4l-5.1 2.8L8 13.5l-4.2-4 5.7-.7z"/>',
    casa: '<path d="M4 11.5L12 5l8 6.5M6 10.5V19h12v-8.5M10 19v-5h4v5"/>',
    mar: '<circle cx="16.5" cy="7" r="3"/><path d="M2.5 14c2 0 2 1.8 4 1.8s2-1.8 4-1.8 2 1.8 4 1.8 2-1.8 4-1.8 2 1.8 3 1.8M2.5 18.5c2 0 2 1.8 4 1.8s2-1.8 4-1.8 2 1.8 4 1.8 2-1.8 4-1.8 2 1.8 3 1.8"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>'
  };
  var SELLOS = [
    { id: 'primer', icono: 'huella', color: '--oro', ok: function () { return st.series.length > 0 || st.mov.length > 0; } },
    { id: 'fuerza', icono: 'pesa', color: '--fuerza', ok: function (R) { return R.diasFuerza >= metaDias(); } },
    { id: 'mov', icono: 'ola', color: '--mov', ok: function (R) { return R.min >= metaMin(); } },
    { id: 'sol', icono: 'sol', color: '--oro', ok: function (R) { return R.diasFuerza >= metaDias() && R.min >= metaMin(); } },
    { id: 'doce', icono: 'cuerpo', color: '--zonas', ok: function (R) { return R.grupos >= 12; } },
    { id: 'km10', icono: 'bota', color: '--mov', ok: function () { return kmGR() >= 10; } },
    { id: 'e1', icono: 'pino', color: '--verde', parada: 1 },
    { id: 'e2', icono: 'teide', color: '--zonas', parada: 2 },
    { id: 'e3', icono: 'estrella', color: '--oro', parada: 3 },
    { id: 'e4', icono: 'casa', color: '--verde', parada: 4 },
    { id: 'e5', icono: 'mar', color: '--fuerza', parada: 5 }
  ];
  SELLOS.forEach(function (s) { if (s.parada) s.ok = function () { return kmGR() >= GR131.paradas[s.parada].km; }; });
  var SELLOS_IDS = SELLOS.map(function (s) { return s.id; });
  function movDe(id) { for (var i = 0; i < MOV.length; i++) { if (MOV[i].id === id) return MOV[i]; } return MOV[0]; }
  /* los km, al metro: tres decimales (8-11-2026, Jerome: «quiero lo más preciso posible»; antes, uno). Se
     redondea con el número escrito en decimal y no por × 1000, que con 0,5005 da 500,49999… y 0,5: así da
     0,501. Lo que no se escribe así (1e-7), por × 1000 */
  function km3(v) { var r = Number(Math.round(Number(v + 'e3')) + 'e-3'); return isFinite(r) ? r : Math.round(v * 1000) / 1000; }
  /* (nota 37, 13-11-2026) lo marcado de entrada en «¿Qué tiene en casa?»: botellas, silla, toalla y mesa, que hay en casi
     cualquier casa, hotel o apartamento (Jérôme: «Déjalas auto seleccionadas y la gente quita lo que no tiene»).
     matRev: 0 mientras la persona no ha revisado la lista (las cuatro van marcadas y la lista sale abierta); 1 en cuanto
     marca o quita algo, o la cierra: desde entonces vale lo que deje marcado, también si quita alguna de las cuatro */
  var MAT_ENTRADA = ['botella', 'silla', 'toalla', 'mesa'].filter(function (m) { return MAT_CASA.indexOf(m) >= 0; });
  function vacio() { return { v: 1, aspecto: F.normaliza(null), series: [], mov: [], gr: [], deporte: '', comida: comVacio(), sellos: {}, comp: { pie: COMP_PIE[0], bici: COMP_BICI[0] }, senderos: {}, sitio: '', material: MAT_ENTRADA.slice(), matRev: 0, nivel: 0, estRev: 0 }; }
  function valida(s) {
    var r = vacio();
    if (!s || typeof s !== 'object') return r;
    r.aspecto = F.normaliza(s.aspecto);
    var max = sumar(hoy(), 1), min = sumar(hoy(), -DIAS_GUARDA);
    if (Array.isArray(s.series)) {
      r.series = s.series.filter(function (x) {
        return x && typeof x === 'object' && esFecha(x.d) && x.d <= max && x.d >= min && GRUPOS.indexOf(x.g) >= 0 &&
          typeof x.n === 'number' && Math.floor(x.n) === x.n && x.n >= 1 && x.n <= MAX_N;
      }).map(function (x) {
        var y = { d: x.d, g: x.g, n: x.n, t: (typeof x.t === 'number' && isFinite(x.t) && x.t > 0) ? x.t : 0 };
        if (typeof x.e === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(x.e) && x.e.length <= 80) y.e = x.e;
        /* (#120) las repeticiones (enteras, de 1 a MAX_REPS) y el peso (más de 0 y hasta MAX_KG, a la centésima),
           solo en lo anotado desde la ficha de un ejercicio */
        if (y.e && typeof x.r === 'number' && Math.floor(x.r) === x.r && x.r >= 1 && x.r <= MAX_REPS) y.r = x.r;
        if (y.e && typeof x.kg === 'number' && isFinite(x.kg) && x.kg > 0 && x.kg <= MAX_KG && kg2(x.kg) > 0) y.kg = kg2(x.kg);
        /* (nota 146, 20-12-2026) est: 1, la anotación de un ESTIRAMIENTO desde su ficha (solo ese valor, y solo con
           su ejercicio): se enseña en «Lo último anotado» y en el día, y no cuenta como fuerza */
        if (y.e && x.est === 1) y.est = 1;
        return y;
      }).slice(-MAX_ENTRADAS);
    }
    /* el movimiento (bloque 4): el deporte, de la lista; los minutos, enteros de 1 a 600; los km, de 0 a su tope,
       al metro, en los deportes que piden distancia; (bloque 7) la intensidad, 'm' o 'v' (si falta, en lo anotado
       antes del bloque 7, moderada: no se cuenta por dos lo que la persona no dijo que fuera intenso), y el
       desnivel, de 1 a 4.000 m, en los que lo piden */
    if (Array.isArray(s.mov)) {
      r.mov = s.mov.filter(function (x) {
        return x && typeof x === 'object' && esFecha(x.d) && x.d <= max && x.d >= min && MOV_IDS.indexOf(x.tipo) >= 0 &&
          typeof x.min === 'number' && Math.floor(x.min) === x.min && x.min >= 1 && x.min <= MIN_MAX;
      }).map(function (x) {
        var m = movDe(x.tipo);
        var k = (m.dist && typeof x.km === 'number' && isFinite(x.km) && x.km > 0) ? Math.min(m.max, km3(x.km)) : 0;
        var y = { d: x.d, tipo: x.tipo, min: x.min, km: k, int: x.int === 'v' ? 'v' : 'm', t: (typeof x.t === 'number' && isFinite(x.t) && x.t > 0) ? x.t : 0 };
        if (m.des && typeof x.des === 'number' && isFinite(x.des) && x.des >= 1) y.des = Math.min(DES_MAX, Math.round(x.des));
        return y;
      }).slice(-MAX_MOV);
    }
    /* (bloque 7) lo que la persona eligió contar también para el GR 131: la bici, una vez (lo demás, fuera) */
    if (Array.isArray(s.gr)) r.gr = s.gr.filter(function (id, i) { return GR_ELIGE.indexOf(id) >= 0 && s.gr.indexOf(id) === i; });
    /* el deporte: solo la forma de un id (si no es uno de la lista, deporteActual() no lo encuentra) */
    if (typeof s.deporte === 'string' && s.deporte.length <= 30 && esId(s.deporte)) r.deporte = s.deporte;
    /* (#120) dónde entrena hoy y el material que marcó para casa: solo de las listas */
    if (SITIOS.indexOf(s.sitio) >= 0) r.sitio = s.sitio;
    if (Array.isArray(s.material)) r.material = s.material.filter(function (m, i) { return MAT_CASA.indexOf(m) >= 0 && s.material.indexOf(m) === i; });
    /* (nota 37) revisada (matRev 1, solo ese valor), lo guardado tal cual; sin revisar (también lo guardado antes de la
       nota 37), las cuatro de entrada, además de lo que ya tuviera marcado */
    if (s.matRev === 1) r.matRev = 1;
    else MAT_ENTRADA.forEach(function (m) { if (r.material.indexOf(m) < 0) r.material.push(m); });
    /* (nota 146) estRev 1 (solo ese valor): lo anotado antes de la marca de los estiramientos ya se repasó con el
       catálogo (repasarEstiramientos) */
    if (s.estRev === 1) r.estRev = 1;
    /* (nota 34) el nivel de las rutinas: 1 a 3, o 4 («A tope») */
    if ([1, 2, 3, 4].indexOf(s.nivel) >= 0) r.nivel = s.nivel;
    /* el diario de comidas (parte 5): comValida() lo comprueba campo a campo */
    r.comida = comValida(s.comida);
    /* los sellos (bloque 6): solo los de la lista, con la fecha en que se consiguieron (no futura) */
    if (s.sellos && typeof s.sellos === 'object') SELLOS_IDS.forEach(function (id) { var f = s.sellos[id]; if (esFecha(f) && f <= max) r.sellos[id] = f; });
    /* (bloque 8) el compañero, de la lista; los senderos hechos: un id con forma de id y su fecha (no futura), hasta 300 */
    if (s.comp && typeof s.comp === 'object') {
      if (COMP_PIE.indexOf(s.comp.pie) >= 0) r.comp.pie = s.comp.pie;
      if (COMP_BICI.indexOf(s.comp.bici) >= 0) r.comp.bici = s.comp.bici;
    }
    if (s.senderos && typeof s.senderos === 'object' && !Array.isArray(s.senderos)) {
      Object.keys(s.senderos).slice(0, 300).forEach(function (id) { var f = s.senderos[id]; if (esId(id) && esFecha(f) && f <= max) r.senderos[id] = f; });
    }
    return r;
  }
  function leer() { try { return valida(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return vacio(); } }
  var st = leer();
  function guardar() {
    try { localStorage.setItem(KEY, JSON.stringify(st)); }
    catch (e) { toast(tx('cuerpoNoGuardado')); return false; }
    avisarCambio();
    return true;
  }
  /* (#99, 10-11-2026) lo guardado ha cambiado: el perfil (modulos/perfil.js) vuelve a contar los km de su «Su
     evolución», que lee los de «Anotar movimiento» de aquí */
  function avisarCambio() { try { window.dispatchEvent(new Event('tg-cuerpo-cambia')); } catch (e) {} }

  /* Los nombres latinos de la Terminologia Anatomica (TA2, FIPAT; sus términos son de dominio
     público), los verificados el 24-10-2026 en las listas de FIPAT (ifaa.unifr.ch, fechadas el
     21-07-2025): van debajo de la descripción de cada grupo, igual en todos los idiomas. Solo los
     músculos cuyo término se leyó allí; con el personaje nuevo se añadieron el redondo mayor (UID
     1990), el serrato anterior (1843), el manguito de los rotadores (14460: supraespinoso 1985,
     infraespinoso 1987, redondo menor 1989, subescapular 1991), el braquiorradial (2018), los
     aductores (2095-2098, 2100), el sartorio (2086), el tibial anterior (2107) y los fibulares
     (2111, 2112). */
  var LATIN = {
    pecho: 'Musculus pectoralis major · musculus pectoralis minor',
    dorsal: 'Musculus latissimus dorsi · musculus teres major',
    espalda_alta: 'Musculus trapezius · musculus rhomboideus major · musculus rhomboideus minor · musculus serratus anterior',
    hombros: 'Musculus deltoideus · manica rotatoria (musculus supraspinatus · musculus infraspinatus · musculus teres minor · musculus subscapularis)',
    biceps: 'Musculus biceps brachii · musculus brachialis',
    triceps: 'Musculus triceps brachii',
    antebrazo: 'Musculus brachioradialis · musculi compartimenti antebrachii',
    core: 'Musculus rectus abdominis · musculus obliquus abdominis externus · musculus obliquus abdominis internus · musculus erector spinae',
    gluteos: 'Musculus gluteus maximus · musculus gluteus medius · musculus gluteus minimus · musculus pectineus · musculus adductor longus · musculus adductor brevis · musculus adductor magnus · musculus gracilis',
    cuadriceps: 'Musculus quadriceps femoris · musculus sartorius',
    isquios: 'Musculus biceps femoris · musculus semitendinosus · musculus semimembranosus',
    pantorrilla: 'Musculus triceps surae (musculus gastrocnemius · musculus soleus) · musculus tibialis anterior · musculus fibularis longus · musculus fibularis brevis'
  };

  /* ── las cuentas de los últimos 7 días (hoy y los 6 anteriores) ── */
  function nivel(n) { return n >= 10 ? 3 : n >= 5 ? 2 : n >= 1 ? 1 : 0; }
  /* series y grupos por grupo, los días con fuerza, y (bloque 4) el movimiento y los días activos (con series o
     con movimiento). (Bloque 7) min: los minutos para la meta de la semana: de adulto, cada minuto intenso cuenta
     por dos (la OMS, 2020: de 150 a 300 minutos moderados o de 75 a 150 intensos, o una combinación
     equivalente); de 5 a 17 años, todos igual (la OMS: 60 al día de media, moderados o intensos). tiempo: los
     minutos de verdad. deps: cada deporte, con sus veces, sus minutos, su distancia (y los minutos de las
     anotaciones con distancia, para el ritmo), su desnivel y las anotaciones de cada día (el buceo y el avión).
     Ya no hay unos km de la semana: no se suman kilómetros de deportes distintos */
  function resumen() {
    var h = hoy(), desde = sumar(h, -6), r = { series: {}, dias: {}, ultima: {}, total: 0, diasFuerza: 0, grupos: 0, niveles: {}, min: 0, tiempo: 0, deps: {}, diasMov: 0, diasActivos: 0 }, todos = {}, conMov = {}, activos = {}, dos = adulto();
    GRUPOS.forEach(function (g) { r.series[g] = 0; r.dias[g] = {}; r.ultima[g] = null; });
    st.series.forEach(function (x) {
      if (x.d > h) return;
      /* (nota 146, 20-12-2026) un estiramiento no es fuerza: su día es un día activo (su rayo), y nada más: ni series
         del grupo, ni día con fuerza, ni grupo trabajado, ni «última vez» (la que decide qué grupo descansa) */
      if (x.est) { if (x.d >= desde) activos[x.d] = 1; return; }
      if (!r.ultima[x.g] || x.d > r.ultima[x.g]) r.ultima[x.g] = x.d;
      if (x.d >= desde) { r.series[x.g] += x.n; r.dias[x.g][x.d] = 1; todos[x.d] = 1; activos[x.d] = 1; r.total += x.n; }
    });
    st.mov.forEach(function (x) {
      if (x.d > h || x.d < desde) return;
      r.min += x.min * (dos && x.int === 'v' ? 2 : 1); r.tiempo += x.min; conMov[x.d] = 1; activos[x.d] = 1;
      var o = r.deps[x.tipo] || (r.deps[x.tipo] = { n: 0, min: 0, km: 0, minKm: 0, des: 0, dias: {} });
      o.n++; o.min += x.min; o.dias[x.d] = (o.dias[x.d] || 0) + 1;
      if (x.km > 0) { o.km = km3(o.km + x.km); o.minKm += x.min; }
      if (x.des) o.des += x.des;
    });
    GRUPOS.forEach(function (g) { r.dias[g] = Object.keys(r.dias[g]).length; if (r.series[g]) r.grupos++; r.niveles[g] = nivel(r.series[g]); });
    r.diasFuerza = Object.keys(todos).length; r.diasMov = Object.keys(conMov).length; r.diasActivos = Object.keys(activos).length;
    return r;
  }

  /* ── estado de la pantalla ── */
  var panel = null, abierto = false, historia = false, atrasPendiente = false, antesDeAbrir = null;
  var modo = 'musculos', vista = 'frente', grupoAbierto = null, hojaHistoria = false, antesDeHoja = null;
  var anotarN = 3, anotarDia = 'hoy', deshacer = null, toastReloj = null, entraReloj = null;
  /* (27-12-2026) «Lo último anotado»: cuántas líneas se ven («Ver anteriores» añade) y la que se está corrigiendo: { x, su fila; n y d, las
     series y el día elegidos; habia, las series que tenía; enFicha, si se abrió desde la ficha de un ejercicio } */
  var HIST_CORTO = 6, histN = HIST_CORTO, corrige = null, recien = null, corrFoco = null;
  /* «Las cifras» (6-11-2026, bloque 2): la hoja con las recomendaciones y las fuentes */
  var cifrasAbiertas = false, cifrasHistoria = false, antesDeCifras = null;
  /* El tema (6-11-2026, bloque 2; Jerome: Día por defecto). Se recuerda solo en este dispositivo, en
     su propia clave: no es un dato de la persona y «Borrar los datos de «Su cuerpo»» no lo toca. */
  var KEY_TEMA = 'tenerife.cuerpo.tema';
  /* (nota 168) con uno de los tres modos (html[data-modo]) los colores los pone el modo (modulos/modos-cuerpo.css) y el cielo de la figura es
     el del amanecer en los tres: ahí es donde se distinguen los músculos. Lo que se eligió aquí, día o noche, sigue guardado para el diseño de siempre */
  function leerTema() { if (document.documentElement.hasAttribute('data-modo')) return 'dia'; try { return localStorage.getItem(KEY_TEMA) === 'noche' ? 'noche' : 'dia'; } catch (e) { return 'dia'; } }
  var tema = leerTema();
  /* El personaje en 3D (7-11-2026, bloque 3; decisiones 8 a 10 de Jerome). El motor (modulos/cuerpo3d.js)
     y los datos (datos/cuerpo3d/, solo los del aspecto elegido) se piden al abrir «Su cuerpo», si el
     navegador tiene WebGL 2; mientras llegan, y si no llegan, queda el dibujo de siempre. Con
     tenerife.cuerpo.3d = «no» en el dispositivo no se pide (los controles lo usan para probar el dibujo). */
  var KEY_3D = 'tenerife.cuerpo.3d';
  var RUTA_3D = (window.TG_CUERPO_3D && typeof window.TG_CUERPO_3D === 'object') ? window.TG_CUERPO_3D : {};
  var MODULO_3D = typeof RUTA_3D.modulo === 'string' ? RUTA_3D.modulo : './modulos/cuerpo3d.js';
  var DATOS_3D = typeof RUTA_3D.datos === 'string' ? RUTA_3D.datos : './datos/cuerpo3d/';
  var M3 = null, C3 = null, lienzo3d = null, estado3d = 'no', carga3d = null, reintentos3d = 0, pedido3d = '', movido3d = false, reloj3d = null;
  var ejEntorno = 'todos', ejNivel = 0, ejBuscar = '', ejAbierto = null, ejHistoria = false, antesDeEj = null;
  /* (15-11-2026, Jérôme: que los vídeos se encuentren) «Solo con vídeo» en la lista del grupo */
  var ejVideo = false;
  /* (nota 168) los filtros que pone la app al llegar a un grupo desde otro sitio («Inicial» el primer día y el sitio del plan; ninguno,
     desde el buscador) valen para esa visita: se guardan los de la persona y vuelven al cerrar la hoja. Los que ella toque son suyos */
  var ejSuyos = null;
  function ponFiltros(sitio, nivel) {
    if (!ejSuyos) ejSuyos = [ejEntorno, ejNivel, ejVideo];
    ejEntorno = sitio || 'todos'; ejNivel = nivel || 0; ejVideo = false;
  }
  /* (#120) de qué ejercicio son las repeticiones y el peso escritos en la ficha: al abrir otro, se rellenan con los
     de su última vez (para seguir donde lo dejó); al guardar, se quedan para la serie siguiente */
  var ejCargaDe = null;
  /* (13-11-2026) de qué ejercicio son las fuentes abiertas: cada ficha se abre con ellas plegadas */
  var ejFuentesDe = null;
  /* para buscar: minúsculas y sin tildes («sentadilla bulgara» encuentra «Sentadilla búlgara») */
  /* sin tildes, sin signos y en minúsculas, como el buscador de las respuestas (también la ł y la ß, que no se descomponen) */
  function plano(s) { return window.TG_BUSCADOR.normaliza(s); }

  /* ── (nota 168) LO QUE SE ESCRIBE PARA BUSCAR UN EJERCICIO ── La gente escribe «flexiones», «sentadillas», «gemelos» o «piernas», y las fichas se llaman
     «Flexión de brazos», «Sentadilla goblet» y «Pantorrillas y espinillas». Por eso:
     · cada palabra va sin su plural, ni el artículo que el rumano y el búlgaro pegan detrás: «pieptul», «краката» (PLURAL: del final se le quita
       lo más largo que le deje cuatro letras; el chino no lleva);
     · cada grupo se busca también por como se dice en la calle (DICHO), y un ejercicio, por su otro nombre corriente (TAMBIEN: «push-up» es el «Press-up» de
       la ficha, y «flessioni», los «Piegamenti»); ni uno ni otro se enseñan;
     · una palabra que no está en ningún sitio se cambia por la que se le parece: una letra de más, de menos o cambiada, y la última, la misma;
     · las de tres letras o menos, solo al principio de una palabra («up» no está en «supino»).
     SIN-TRADUCIR: PLURAL terminaciones, no son textos
     SIN-TRADUCIR: DICHO palabras para buscar, no se enseñan en ninguna pantalla
     SIN-TRADUCIR: TAMBIEN palabras para buscar, no se enseñan en ninguna pantalla */
  var PLURAL = { es: 'es|s', en: 'es|s', fr: 'aux|es|s|x', de: 'en|er|e|n|s', it: 'a|e|i|o', nl: 'en|s|n', pl: 'ow|y|i|e|a', ro: 'urile|ului|uri|ile|ele|ul|ii|le|i|e|a',
    bg: 'овете|ията|ове|ета|ата|ята|ите|та|то|те|ът|ия|и|а|я|е' };
  var DICHO = {
    es: { pecho: 'pectorales', dorsal: 'espalda', hombros: 'deltoides', biceps: 'brazos', triceps: 'brazos', antebrazo: 'brazos muñecas', core: 'abdominales tripa', gluteos: 'culo piernas', cuadriceps: 'piernas muslos', isquios: 'piernas muslos femorales', pantorrilla: 'piernas gemelos sóleo' },
    en: { pecho: 'pecs', dorsal: 'back', hombros: 'delts', biceps: 'arms', triceps: 'arms', antebrazo: 'arms wrists', core: 'abdominals core stomach', gluteos: 'butt legs', cuadriceps: 'legs thighs quads', isquios: 'legs thighs', pantorrilla: 'legs' },
    fr: { pecho: 'poitrine', dorsal: 'dos', hombros: 'deltoïdes', biceps: 'bras', triceps: 'bras', antebrazo: 'poignets', core: 'abdominaux ventre', gluteos: 'fesses jambes', cuadriceps: 'jambes cuisses', isquios: 'jambes cuisses', pantorrilla: 'jambes' },
    de: { pecho: 'Brustmuskel', dorsal: 'Rücken Latissimus', hombros: 'Deltamuskel', biceps: 'Arme', triceps: 'Arme', antebrazo: 'Arme Handgelenke', core: 'Bauchmuskeln Rumpf', gluteos: 'Po Beine', cuadriceps: 'Beine Oberschenkel', isquios: 'Beine Oberschenkel', pantorrilla: 'Beine' },
    it: { pecho: 'pettorali', dorsal: 'schiena', hombros: 'deltoidi', biceps: 'braccia', triceps: 'braccia', antebrazo: 'braccia polsi', core: 'addominali', gluteos: 'sedere gambe', cuadriceps: 'gambe cosce', isquios: 'gambe cosce', pantorrilla: 'gambe' },
    nl: { pecho: 'borstspieren', dorsal: 'rug', hombros: 'deltaspieren', biceps: 'armen', triceps: 'armen', antebrazo: 'armen polsen', core: 'buikspieren', gluteos: 'billen benen', cuadriceps: 'benen dijen', isquios: 'benen dijen', pantorrilla: 'benen' },
    pl: { pecho: 'klata piersi', dorsal: 'plecy', hombros: 'ramiona', biceps: 'ręce ramiona', triceps: 'ręce ramiona', antebrazo: 'ręce nadgarstki', core: 'mięśnie brzucha', gluteos: 'tyłek nogi', cuadriceps: 'nogi', isquios: 'nogi', pantorrilla: 'nogi' },
    ro: { pecho: 'pectorali', dorsal: 'spate', hombros: 'deltoizi', biceps: 'brațe', triceps: 'brațe', antebrazo: 'brațe încheieturi', core: 'abdominali burtă', gluteos: 'fund picioare', cuadriceps: 'picioare coapse', isquios: 'picioare coapse', pantorrilla: 'picioare' },
    bg: { pecho: 'гръдни мускули', dorsal: 'гръб', hombros: 'делтовидни', biceps: 'ръце', triceps: 'ръце', antebrazo: 'ръце китки', core: 'коремни мускули', gluteos: 'дупе крака', cuadriceps: 'крака бедра', isquios: 'крака', pantorrilla: 'крака' },
    zh: { pecho: '胸肌', dorsal: '背部', hombros: '肩膀 三角肌', biceps: '手臂', triceps: '手臂', antebrazo: '手臂 手腕', core: '腹肌 核心', gluteos: '屁股 腿部', cuadriceps: '腿部 大腿', isquios: '腿部 大腿', pantorrilla: '腿部' },
    zht: { pecho: '胸肌', dorsal: '背部', hombros: '肩膀 三角肌', biceps: '手臂', triceps: '手臂', antebrazo: '手臂 手腕', core: '腹肌 核心', gluteos: '屁股 腿部', cuadriceps: '腿部 大腿', isquios: '腿部 大腿', pantorrilla: '腿部' }
  };
  var TAMBIEN = {
    es: [[/kettlebell/i, 'pesa rusa'], [/zancada/i, 'estocada']], en: [[/press-up/i, 'push-up']], fr: [[/planche/i, 'gainage']], it: [[/piegament[oi]/i, 'flessioni'], [/stacco/i, 'stacchi']],
    nl: [[/opdrukken/i, 'push-up'], [/optrekken/i, 'pull-up'], [/squat/i, 'kniebuiging']], pl: [[/deska/i, 'plank']], ro: [[/planșă/i, 'plank'], [/planșă/i, 'scândură']]
  };
  function dicho(g) { return (DICHO[lengua()] || {})[g] || ''; }
  /* un nombre, para buscar en él: el suyo y los otros, con un espacio delante de cada palabra; si lleva guion, también junto («push-up», «push up» y «pushup») */
  function paraBuscar(n) {
    var r = [n], o = [];
    (TAMBIEN[lengua()] || []).forEach(function (x) { if (x[0].test(n)) r.push(n.replace(x[0], x[1])); });
    r.forEach(function (m) { var j = m.replace(/-/g, ''); o.push(' ' + plano(m)); if (j !== m) o.push(' ' + plano(j)); });
    return o;
  }
  /* de lo escrito, qué hay que encontrar en esos textos: cada palabra, sin las vacías («de», «con», «para»…) */
  function queBuscar(escrito, textos) {
    var l = lengua(), re = PLURAL[l] && new RegExp('^(.{4,}?)(?:' + PLURAL[l] + ')$'), t = plano(escrito), ps = window.TG_BUSCADOR.piezas(t, l), voc = null;
    if (!ps.length) ps = t.split(' ').filter(Boolean);
    return ps.map(function (w) {
      if (/[\u3400-\u9fff]/.test(w)) return w;
      var r = w.length > 4 ? (re ? w.replace(re, '$1') : w) : w === 'ups' || (l === 'en' && /[^s]s$/.test(w) && w !== 'abs') ? w.slice(0, -1) : w;
      if (r.length < 4) return ' ' + r;
      if (r.length < 5 || textos.some(function (x) { return x.indexOf(r) >= 0; })) return r;
      if (!voc) { voc = {}; textos.forEach(function (x) { x.split(' ').forEach(function (v) { if (v.length > 4) voc[v] = 1; }); }); voc = Object.keys(voc); }
      for (var i = 0; i < voc.length; i++) for (var k = r.length + 1; k >= r.length - 1; k--) {
        var v = voc[i].slice(0, k);
        if (v.length === k && v[0] === r[0] && v[k - 1] === r[r.length - 1] && window.TG_BUSCADOR.cerca(r, v)) return v;
      }
      return r;
    });
  }
  function esta(texto, q) { return q.every(function (w) { return texto.indexOf(w) >= 0; }); }

  /* ── los ejercicios (parte 3) ──
     Datos aparte, que se piden la primera vez que se abre la hoja de un grupo: datos/ejercicios.json
     (lo común: grupos, entornos, material, nivel, fuentes) y datos/ejercicios-<idioma>.json (nombre y
     pasos). Si falta el idioma, el castellano. Cada fila se comprueba al leerla. */
  var BASE_DATOS = typeof window.TG_CUERPO_DATOS === 'string' ? window.TG_CUERPO_DATOS : './datos/';
  var EJ = null, EJ_TX = {}, ejCarga = null, ejError = false;
  /* (15-11-2026) qué ejercicios tienen vídeo y cuántos pasos tiene su ficha en castellano: datos/cuerpo/con-video.json,
     que escribe tools/entrenador/construir.py. Con él sale 🎬 junto al nombre sin pedir modulos/entrenador.js, que
     pesa. Si no llega, no salen el 🎬, el filtro ni el botón, y la ficha enseña el vídeo como antes */
  var VID = null;
  /* (13-11-2026, bloque 35) «casa» en el entorno: un ejercicio pensado para casa (con silla, toalla, botellas…); si solo lleva
     «casa», no sale en gimnasio, fuera ni calistenia. Y los siete materiales nuevos */
  var ENTORNOS = ['gimnasio', 'fuera', 'calistenia', 'casa'];
  var MATERIALES = ['ninguno', 'barra', 'barra_z', 'mancuernas', 'kettlebell', 'disco', 'maquina', 'polea', 'multipower', 'banco', 'barra_dominadas', 'paralelas',
                    'anillas', 'cinta_suspension', 'banda', 'balon_medicinal', 'fitball', 'rueda_abdominal', 'esterilla', 'escalon', 'pared',
                    'botella', 'silla', 'toalla', 'mochila', 'mesa', 'cubo', 'biosaludable'];
  function nombreEnt(e) { return tx(e === 'casa' ? 'cuerpoSitio_casa' : 'cuerpoEnt_' + e); }
  var TIPOS = ['fuerza', 'isometrico', 'pliometria', 'estiramiento'];
  function esId(v) { return typeof v === 'string' && v.length <= 80 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v); }
  function soloDe(xs, validos) { return Array.isArray(xs) ? xs.filter(function (v, i) { return validos.indexOf(v) >= 0 && xs.indexOf(v) === i; }) : []; }
  function indexar(d) {
    var porId = {}, lista = [];
    (d && Array.isArray(d.ejercicios) ? d.ejercicios : []).forEach(function (x) {
      if (!x || !esId(x.id) || porId[x.id]) return;
      var g = soloDe(x.g, GRUPOS); if (!g.length) return;
      var e = { id: x.id, g: g, s: soloDe(x.s, GRUPOS).filter(function (q) { return g.indexOf(q) < 0; }), en: soloDe(x.e, ENTORNOS), m: soloDe(x.m, MATERIALES),
                n: [1, 2, 3].indexOf(x.n) >= 0 ? x.n : 1, t: TIPOS.indexOf(x.t) >= 0 ? x.t : 'fuerza', v: esId(x.v) ? x.v : null,
                /* (bloque 35) correr o desplazarse unos metros: necesita espacio, en casa no */
                loco: x.p === 'locomocion',
                /* (bloque 35) hasta 6 fuentes (antes 4: doce fichas traen 5, y dos de las 533, «curl-maquina» y
                   «peso-muerto-rumano-barra», solo enseñaban 4) */
                f: (Array.isArray(x.f) ? x.f : []).filter(function (q) { return Array.isArray(q) && typeof q[0] === 'string' && typeof q[1] === 'string' && /^https:\/\//.test(q[1]); }).slice(0, 6) };
      if (!e.en.length) return;
      porId[e.id] = e; lista.push(e);
    });
    return { porId: porId, lista: lista };
  }
  function pedirJSON(f) { return fetch(BASE_DATOS + f).then(function (r) { if (!r.ok) throw new Error(f); return r.json(); }); }
  /* (nota 146, 20-12-2026) lo anotado ANTES de que los estiramientos llevaran su marca (est: 1). De qué tipo es cada
     ejercicio lo dice el catálogo: se repasa UNA vez (estRev: 1 en lo guardado), en cuanto el catálogo está. Si al
     abrir la pantalla hay anotaciones de ficha sin repasar, se pide solo para esto (sin tocar EJ ni el aviso de
     error de las listas); sin red, queda para la próxima vez. Sin anotaciones de ficha no se pide ni se guarda nada */
  var estPidiendo = false;
  function porRepasar() { return st.series.some(function (x) { return x.e && !x.est; }); }
  function marcarEstiramientos(lista) {
    var tipo = Object.create(null), tocadas = [], habia = porRepasar(), antes = st.estRev;
    lista.forEach(function (x) { tipo[x.id] = x.t; });
    st.series.forEach(function (x) { if (x.e && !x.est && tipo[x.e] === 'estiramiento') { x.est = 1; tocadas.push(x); } });
    st.estRev = 1;
    /* con anotaciones de ficha se guarda aunque ninguna fuera un estiramiento: el repaso no se repite */
    if (habia && !guardar()) { tocadas.forEach(function (x) { delete x.est; }); st.estRev = antes; return false; }
    return tocadas.length > 0;
  }
  function pintarRepaso() { if (!abierto) return; renderMusculos(); if (grupoAbierto) renderHoja(); if (modo === 'evolucion') renderFuerza(); }
  function repasarEstiramientos(pintar) {
    if (st.estRev === 1) return;
    if (EJ) { if (marcarEstiramientos(EJ.lista) && pintar) pintarRepaso(); return; }
    if (estPidiendo || !porRepasar()) return;
    estPidiendo = true;
    pedirJSON('ejercicios.json').then(function (d) {
      estPidiendo = false;
      if (st.estRev !== 1 && marcarEstiramientos(indexar(d).lista)) pintarRepaso();
    }, function () { estPidiendo = false; });
  }
  function cargarEjercicios() {
    var l = lengua();
    if (EJ && EJ_TX[l]) return Promise.resolve();
    if (ejCarga) return ejCarga;
    ejError = false;
    /* el castellano va siempre: es el respaldo de lo que falte en el idioma de la app */
    ejCarga = Promise.all([
      EJ ? null : pedirJSON('ejercicios.json'),
      EJ_TX.es ? null : pedirJSON('ejercicios-es.json'),
      (l === 'es' || EJ_TX[l]) ? null : pedirJSON('ejercicios-' + l + '.json').catch(function () { return {}; }),
      VID ? null : pedirJSON('con-video.json').catch(function () { return null; })
    ]).then(function (r) {
      if (r[0]) { EJ = indexar(r[0]); repasarEstiramientos(true); }      /* (nota 146) lo anotado antes de la marca de los estiramientos */
      if (r[1]) EJ_TX.es = (r[1] && typeof r[1] === 'object') ? r[1] : {};
      if (r[2]) EJ_TX[l] = (r[2] && typeof r[2] === 'object') ? r[2] : {};
      if (r[3]) { VID = leerVid(r[3]); guardarVideos(null); }
    }, function (e) { ejError = true; throw e; });
    var fin = function () { ejCarga = null; };
    ejCarga.then(fin, fin);
    return ejCarga;
  }
  function txEj(id) {
    var t = EJ_TX[lengua()] || {}, x = t[id];
    if (!Array.isArray(x) || typeof x[0] !== 'string') x = (EJ_TX.es || {})[id];
    return (Array.isArray(x) && typeof x[0] === 'string') ? { nombre: x[0], pasos: Array.isArray(x[1]) ? x[1].filter(function (p) { return typeof p === 'string'; }) : [] } : null;
  }
  function nombreEj(id) { var t = txEj(id); return t ? t.nombre : id; }
  /* las filas de con-video.json: el id de un ejercicio y los pasos de su ficha (de 1 a 40) */
  function leerVid(d) {
    var p = d && typeof d === 'object' && d.pasos && typeof d.pasos === 'object' && !Array.isArray(d.pasos) ? d.pasos : {}, v = {};
    Object.keys(p).forEach(function (k) { var n = p[k]; if (esId(k) && typeof n === 'number' && n % 1 === 0 && n >= 1 && n <= 40) v[k] = n; });
    return v;
  }
  /* tiene vídeo si su coreografía es de tantos pasos como su ficha en el idioma de la app: lo mismo que mira
     TG_ENTRENADOR.tiene(id, pasos) antes de enseñarlo (tools/auditar_entrenador.js comprueba que coinciden) */
  function conVideo(id) {
    var n = VID && Object.prototype.hasOwnProperty.call(VID, id) ? VID[id] : 0, t = n ? txEj(id) : null;
    return !!(t && t.pasos.length === n);
  }
  /* el 🎬 detrás del nombre: a la vista, el dibujo; al lector de pantalla, «con vídeo». Va pegado a la última palabra
     con un «word joiner» (U+2060, sin anchura): si no cabe en la línea, baja con ella y no se queda solo */
  function marcaVideo() {
    var w = el('span', 'tgc-vid-w', '\u2060'), s = el('span', 'tgc-vid', '\ud83c\udfac');
    s.setAttribute('role', 'img'); s.setAttribute('aria-label', tx('cuerpoEjConVideo'));
    w.appendChild(s);
    return w;
  }
  /* el nombre en una lista que abre su ficha: el nombre solo en su span (cls), y el 🎬 a su lado, en la misma línea */
  function nomConVideo(cls, id) {
    var w = el('span', cls + '-lin');
    w.appendChild(el('span', cls, nombreEj(id)));
    if (conVideo(id)) w.appendChild(marcaVideo());
    return w;
  }
  /* la última vez que se anotó cada ejercicio */
  function ultimasEj() { var u = {}; st.series.forEach(function (x) { if (x.e && x.d <= hoy() && (!u[x.e] || x.d > u[x.e])) u[x.e] = x.d; }); return u; }
  /* (#120, 12-11-2026) las anotaciones de un ejercicio, de la más antigua a la última. Una anotación desde la ficha
     deja una fila por grupo principal (el mismo ejercicio, el mismo día y horas seguidas: ahora + k): para el
     ejercicio cuenta una vez. Lo anotado antes de guardar la hora (t = 0) se junta si coinciden día y series */
  function notasEj(id) {
    var h = hoy(), out = [];
    st.series.filter(function (x) { return x.e === id && x.d <= h; })
      .sort(function (a, b) { return a.d === b.d ? a.t - b.t : (a.d < b.d ? -1 : 1); })
      .forEach(function (x) {
        var p = out[out.length - 1];
        if (p && p.d === x.d && (x.t && p.t ? x.t - p.t < 50 : (!x.t && !p.t && p.n === x.n))) return;
        out.push(x);
      });
    return out;
  }
  /* «3 × 10 con 20 kg», «3 × 10», «3 series con 20 kg» o «3 series», según lo que se anotó */
  function cargaTxt(x) {
    if (x.r && x.kg) return tx('cuerpoCargaSRK', { series: x.n, reps: x.r, kg: fmtN(x.kg, 2) });
    if (x.r) return tx('cuerpoCargaSR', { series: x.n, reps: x.r });
    if (x.kg) return tx('cuerpoCargaSK', { series: tx('cuerpoNSeries', { n: x.n }), kg: fmtN(x.kg, 2) });
    return tx('cuerpoNSeries', { n: x.n });
  }
  /* lo que dice la línea de una anotación; (nota 146) un estiramiento, con su tipo delante («Estiramiento: 1 serie»): se ve que no es una serie
     de fuerza */
  function textoEntrada(x) { var s = cargaTxt(x); return x.est ? dosPuntos(tx('cuerpoTipo_estiramiento'), s) : s; }
  /* (27-12-2026) las filas de la misma anotación que x, con ella: el mismo ejercicio, el mismo día y la misma hora (ahora + k, como en
     notasEj); lo anotado antes de guardar la hora (t = 0), las seguidas con las mismas series. Una por grupo */
  function filasDe(x) {
    if (!x.e) return [x];
    if (x.t) return st.series.filter(function (y) { return y === x || (y.g !== x.g && y.e === x.e && y.d === x.d && y.t && Math.abs(y.t - x.t) < 50); });
    var i = st.series.indexOf(x), out = [x], vistos = {}; vistos[x.g] = 1;
    [-1, 1].forEach(function (paso) {
      for (var k = i + paso, y = st.series[k]; y && !y.t && y.e === x.e && y.d === x.d && y.n === x.n && !vistos[y.g]; k += paso, y = st.series[k]) { vistos[y.g] = 1; out.push(y); }
    });
    return out;
  }
  /* el número de series de un campo: vacío o con algo que no es un número (nota 146), lo que había */
  function leerN(id, habia) { var s = String($(id).value || '').trim(), v = s ? Math.round(Number(s)) : NaN; return isFinite(v) ? Math.max(1, Math.min(MAX_N, v)) : habia; }
  /* lo que se escribe en la ficha: vacío es null (no se guarda); lo que no vale, false */
  function leerReps(id) {
    var n = $(id || 'tgc-ej-reps'), s = String(n.value || '').trim();
    /* (nota 146, 20-12-2026) el campo es de tipo número: con algo que no lo es («1e», «e») el navegador da '', igual
       que vacío, y la serie se guardaba sin repeticiones y sin aviso. validity.badInput dice que hay algo escrito que
       no vale: es false, como cualquier otro valor malo, y no se guarda nada. Vacío de verdad sigue siendo null */
    if (!s) return (n.validity && n.validity.badInput) ? false : null;
    if (!/^\d{1,3}$/.test(s)) return false;
    var v = Number(s); return v >= 1 && v <= MAX_REPS ? v : false;
  }
  /* un campo que no vale: aria-invalid="true" (vacío valdría «false» para un lector de pantalla) */
  function marcarMal(id, mal) { var n = $(id); if (mal) n.setAttribute('aria-invalid', 'true'); else n.removeAttribute('aria-invalid'); }
  function leerKg(id) {
    var s = String($(id || 'tgc-ej-kg').value || '').replace(/\s/g, '').replace(',', '.');
    if (!s) return null;
    if (!/^\d{1,3}(\.\d{1,2})?$/.test(s)) return false;
    var v = Number(s); return v > 0 && v <= MAX_KG ? kg2(v) : false;
  }

  /* ── el personaje ── */
  function etiquetaFigura(v, R) {
    var nv = tx(v === 'frente' ? 'cuerpoVistaFrente' : 'cuerpoVistaEspalda');
    if (modo !== 'musculos') return tx('cuerpoFiguraAlt', { vista: nv });
    var hechos = GRUPOS.filter(function (g) { return R.series[g] > 0; }).map(nombre);
    var trab = hechos.length ? tx('cuerpoTrabajados', { lista: lista(hechos) }) : tx('cuerpoNingunTrabajado');
    var pr = prioActual(), dep = pr.length ? ' ' + tx('cuerpoDepFiguraPrio', { deporte: tx('cuerpoDep_' + st.deporte), lista: lista(pr.map(nombre)) }) : '';
    return tx('cuerpoFiguraAltMusculos', { vista: nv, trabajados: trab }) + dep;
  }
  /* El ambiente del dibujo (TG_FIGURA.AMB) según el tema (6-11-2026, bloque 2): de día, la luz de
     detrás blanca y la sombra del suelo parda; de noche, los valores de siempre */
  function ambienteDe(t) {
    var A = F.AMB; if (!A) return;
    if (t === 'noche') { A.halo = '#7193C4'; A.haloOp = 0.3; A.suelo = '#000000'; A.sueloOp = 0.42; }
    else { A.halo = '#FFFFFF'; A.haloOp = 0.6; A.suelo = '#4A2C12'; A.sueloOp = 0.3; }
  }
  function ambiente() { ambienteDe(tema); }
  /* (6-11-2026, bloque 2) una sola vista, grande, dentro de la escena: en «Músculos», el maniquí con
     la cabeza de la persona («cara»); en «Aspecto», el personaje vestido. «Girar» enseña la otra
     vista en pequeño y le da la vuelta */
  function renderFigura(R) {
    R = R || resumen();
    var mus = modo === 'musculos', otra = vista === 'frente' ? 'espalda' : 'frente';
    ambiente();
    /* en 3D, el personaje es el lienzo (pintar3d); el dibujo no se pinta, ni el pequeño de «Girar» */
    if (en3d()) {
      pintar3d();
      $('tgc-girar-mini').textContent = '';
    } else {
      $('tgc-cara').innerHTML = F.svg({ vista: vista, modo: mus ? 'musculos' : 'aspecto', aspecto: st.aspecto, niveles: R.niveles, sel: mus ? grupoAbierto : null, prio: prioActual(),
                                        cara: true, id: 'tgc-figura', etiqueta: etiquetaFigura(vista, R), viewBox: '40 8 320 784' });
      $('tgc-girar-mini').innerHTML = F.svg({ vista: otra, modo: mus ? 'musculos' : 'aspecto', aspecto: st.aspecto, niveles: R.niveles, prio: prioActual(),
                                              cara: true, id: 'tgc-otra', brillo: false, viewBox: '40 8 320 784' });
    }
    $('tgc-giro').classList.toggle('is-espalda', vista === 'espalda');
    var av3 = $('tgc-aviso-3d'); if (av3) av3.hidden = !en3d();
    /* en la leyenda, el contorno discontinuo: solo con un deporte que tenga grupos prioritarios */
    $('tgc-ley-prio-li').hidden = !prioActual().length;
    $('tgc-girar').setAttribute('aria-label', tx(vista === 'frente' ? 'cuerpoVerEspalda' : 'cuerpoVerFrente'));
    pintarEscena(R);
  }
  /* El personaje en pequeño para la tarjeta «Su cuerpo» del perfil (modulos/perfil.js): el de
     «Aspecto», de frente y de medio cuerpo. Lo dibuja el propio código, con el aspecto ya validado
     (normaliza); sin texto: la tarjeta lo lleva aria-hidden */
  function mini(sitio) {
    if (!sitio || typeof sitio.innerHTML !== 'string') return;
    /* la tarjeta del perfil es oscura: el ambiente de la noche, sea cual sea el tema de la pantalla */
    ambienteDe('noche');
    sitio.innerHTML = F.svg({ vista: 'frente', modo: 'aspecto', aspecto: leer().aspecto, id: 'tgc-mini', viewBox: '110 20 180 300' });
    ambiente();
  }
  /* (nota 168) el mapa de músculos, entero, de frente y con lo de los últimos 7 días, para la portada de los modos (modulos/modos-cuerpo.js). Dice cuántas series son */
  function mapa(sitio) {
    if (!abierto) st = leer();
    var R = resumen(), d = deporteActual(); ambienteDe('dia');
    sitio.innerHTML = F.svg({ vista: 'frente', modo: 'musculos', aspecto: st.aspecto, niveles: R.niveles, sel: null, prio: d ? d.prio : [], cara: true, id: 'tgc-portada', brillo: false, viewBox: '40 8 320 784' });
    ambiente(); return R.total;
  }
  /* al girar, el dibujo se pliega por el medio y vuelve con la otra vista; en 3D, el personaje da la vuelta */
  function girar() {
    vista = vista === 'frente' ? 'espalda' : 'frente';
    if (en3d()) { M3.vista(vista === 'frente' ? 0 : 180, !reducido); renderFigura(); return; }
    var g = $('tgc-giro');
    if (reducido) { renderFigura(); return; }
    g.classList.add('medio');
    setTimeout(function () { renderFigura(); g.classList.remove('medio'); }, 190);
  }

  /* ── el personaje en 3D (7-11-2026, bloque 3) ──
     El motor es modulos/cuerpo3d.js (TG_CUERPO3D, el de la maqueta «Su cuerpo Amanecer»): un cuerpo de
     MakeHuman (CC0) con su pelo, su ropa, su calzado, sus gafas, su audífono y su prótesis, y el mapa de
     músculos; respira, parpadea y sonríe al anotar. Sus datos, en datos/cuerpo3d/, se piden pieza a
     pieza: al abrir, las del aspecto elegido (unos 0,8 MB); al entrar en «Aspecto», el resto, uno tras
     otro. El dibujo (TG_FIGURA) se queda de reserva: sin WebGL 2, mientras llega el 3D, si no llega, si
     el navegador retira el contexto tres veces, y siempre en las miniaturas (la tarjeta del perfil, la
     hoja y las fichas). Lo que el 3D aún no tiene (los peinados rizado y moño, la barba, la gorra y el
     pañuelo, las botas) sale con lo más parecido y la hoja «Aspecto» lo dice. */
  var PELO_3D = { rizado: 'afro', mono: 'coleta' };      /* lo que no está en 3D, con lo más parecido */
  var SOLO_DETRAS = ['dorsal', 'espalda_alta', 'triceps', 'gluteos', 'isquios'], SOLO_DELANTE = ['pecho', 'biceps', 'core', 'cuadriceps'];
  function en3d() { return !!(M3 && estado3d === 'activo'); }
  function quiere3d() {
    try { if (localStorage.getItem(KEY_3D) === 'no') return false; } catch (e) {}
    if (!window.WebGL2RenderingContext) return false;
    try { var c = document.createElement('canvas'); return !!c.getContext('webgl2'); } catch (e2) { return false; }
  }
  /* el aspecto guardado (índices de las paletas), como lo entiende el motor (colores y nombres) */
  function aspecto3d(a) {
    a = a || st.aspecto;
    return { fig: a.fig, comp: a.comp, piel: F.PIEL[a.piel], pelo: PELO_3D[a.pelo] || a.pelo, peloColor: F.PELO_COLOR[a.peloColor],
      gafas: a.gafas, audifono: a.audifono, protesis: a.protesis, arriba: a.arriba, arribaColor: F.ROPA_COLOR[a.arribaColor],
      abajo: a.abajo, abajoColor: F.ROPA_COLOR[a.abajoColor], calzado: a.calzado === 'descalzo' ? 'descalzo' : 'zapatillas', calzadoColor: F.ROPA_COLOR[a.calzadoColor] };
  }
  /* la luz del cuerpo sigue a la escena: más cálida y baja al alba, más limpia con el sol arriba; fría de noche (de la maqueta) */
  function luz3d(e) {
    function mz(a, b) { return a.map(function (x, i) { return x + (b[i] - x) * e; }); }
    return tema === 'noche'
      ? { solCol: mz([1.20, 1.30, 1.62], [1.55, 1.58, 1.75]), cielo: mz([0.20, 0.25, 0.42], [0.30, 0.34, 0.50]), suelo: [0.12, 0.12, 0.17], contraCol: mz([0.55, 0.62, 1.0], [1.0, 0.80, 0.52]), maniqui: 0.94 }
      : { solCol: mz([2.22, 2.00, 1.76], [2.35, 2.18, 1.95]), cielo: mz([0.60, 0.62, 0.78], [0.60, 0.70, 0.88]), suelo: [0.40, 0.31, 0.25], contraCol: mz([1.45, 0.78, 0.42], [1.0, 0.72, 0.45]), maniqui: 1 };
  }
  /* el módulo del motor y el índice de los datos, una vez */
  function cargar3d() {
    if (carga3d) return carga3d;
    carga3d = new Promise(function (ok, mal) {
      if (window.TG_CUERPO3D) { ok(); return; }
      var s = document.createElement('script');
      s.src = MODULO_3D;
      s.onload = function () { if (window.TG_CUERPO3D) ok(); else mal(new Error('cuerpo3d')); };
      s.onerror = function () { s.remove(); mal(new Error('cuerpo3d')); };
      document.head.appendChild(s);
    }).then(function () {
      if (!C3) C3 = TG_CUERPO3D.cargador(DATOS_3D);
      return C3.indice();
    }).catch(function (e) { carga3d = null; throw e; });
    return carga3d;
  }
  /* el lienzo, dentro de la caja del personaje, delante del dibujo */
  function lienzoNuevo() {
    var c = document.createElement('canvas');
    c.className = 'tgc-lienzo'; c.id = 'tgc-lienzo'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', '');
    return c;
  }
  /* se intenta al abrir la pantalla; si el motor o los datos no llegan queda el dibujo y se vuelve a intentar
     la próxima vez que se abra (sin red, falla en el acto); si es el navegador el que no puede (el contexto
     no se da, o lo retira tres veces), queda el dibujo y no se insiste en esta sesión */
  function montar3d() {
    if (M3 || estado3d === 'reserva' || estado3d === 'cargando' || !quiere3d()) return;
    estado3d = 'cargando';
    cargar3d().then(function (D) {
      if (M3) return;
      lienzo3d = lienzoNuevo();
      $('tgc-fig').insertBefore(lienzo3d, $('tgc-giro'));
      if (!crear3d(D)) { fallo3d(true); return; }
      return pintar3d(true);
    }).then(function () {
      if (!M3 || estado3d !== 'cargando') return;
      /* el cuerpo aparece cuando ya tiene su piel y su pelo: nada de figura gris a medio cargar */
      M3.listo(function () {
        if (!M3 || estado3d !== 'cargando') return;
        M3.dibuja();
        if (!M3.preparado()) { fallo3d(); return; }
        estado3d = 'activo';
        $('tgc-fig').classList.add('es-3d'); $('tgc').classList.add('es-3d');
        aparece3d(lienzo3d);
        renderFigura();
        vivo3d();
        if (abierto) renderPostalMini(resumen());   /* (bloque 6) la vista previa de la postal pasa del dibujo a la foto del motor */
      });
    }).catch(function () { if (estado3d === 'cargando') fallo3d(); });
  }
  /* el lienzo sale cuando su primer cuadro ya está en la pantalla, y el dibujo se queda debajo hasta que ha aparecido del todo (nota 168: el
     dibujo se quitaba a los 500 ms, hubiera pintado el lienzo o no, y en un móvil lento se veía un momento la caja vacía) */
  function aparece3d(l) {
    clearTimeout(reloj3d);
    requestAnimationFrame(function () {
      if (!M3 || l !== lienzo3d) return;
      M3.dibuja();
      requestAnimationFrame(function () {
        if (!M3 || l !== lienzo3d) return;
        l.classList.add('lista');
        reloj3d = setTimeout(function () { if (en3d()) $('tgc-cara').textContent = ''; }, 500);
      });
    });
  }
  function crear3d(D) {
    try {
      M3 = TG_CUERPO3D.crea(lienzo3d, D, { dprMax: 3, alPerder: function () {
        /* el navegador ha retirado el contexto (pasa al volver de segundo plano): se monta otro lienzo, tres veces como mucho */
        M3 = null; if (estado3d === 'activo') estado3d = 'cargando';
        if (reintentos3d++ < 3) setTimeout(function () {
          if (!lienzo3d || !lienzo3d.parentNode) { fallo3d(); return; }
          var nuevo = lienzoNuevo(); lienzo3d.parentNode.replaceChild(nuevo, lienzo3d); lienzo3d = nuevo;
          if (crear3d(C3.datos())) { estado3d = 'activo'; aparece3d(lienzo3d); renderFigura(); vivo3d(); if (abierto) renderPostalMini(resumen()); }
          else fallo3d(true);
        }, 400);
        else fallo3d(true);
      } });
    } catch (e) { M3 = null; }
    if (!M3) return false;
    /* la caja del personaje es la del dibujo (320 × 784): el cuerpo, un 6 % más cerca que en la maqueta, la llena como él */
    M3.pon({ zoom: 1.06 });
    M3.luz(luz3d(escE));
    M3.modo(modo === 'musculos' ? 'musculos' : 'persona', false);
    M3.vista(vista === 'frente' ? 0 : 180, false);
    gestos3d();
    return true;
  }
  /* queda el dibujo: se repinta y el lienzo, si lo hay, se va. Sin «definitivo», se volverá a intentar al abrir */
  function fallo3d(definitivo) {
    estado3d = definitivo ? 'reserva' : 'no';
    if (M3) { try { M3.destruye(); } catch (e) {} M3 = null; }
    if (lienzo3d && lienzo3d.parentNode) lienzo3d.parentNode.removeChild(lienzo3d);
    lienzo3d = null;
    var f = $('tgc-fig'); if (f) { f.classList.remove('es-3d'); $('tgc').classList.remove('es-3d'); }
    if (abierto) { renderFigura(); renderPostalMini(resumen()); }   /* (bloque 6) la vista previa de la postal vuelve al dibujo */
  }
  /* el personaje con el aspecto, los niveles y el modo de ahora; si al aspecto le faltan piezas, se piden
     y, mientras, sigue el de antes (el personaje no se queda a medias) */
  function pintar3d(primera) {
    if (!M3) return Promise.resolve();
    var R = resumen(), a3 = aspecto3d(), clave = JSON.stringify(a3);
    M3.pon({ niveles: R.niveles, sel: modo === 'musculos' ? grupoAbierto : null, prio: prioActual() });
    M3.modo(modo === 'musculos' ? 'musculos' : 'persona', !reducido && !primera);
    if (lienzo3d) lienzo3d.setAttribute('aria-label', etiquetaFigura(vista, R));
    if (C3.tiene(a3)) { pedido3d = clave; M3.aspecto(a3); M3.cambia(); return Promise.resolve(); }
    pedido3d = clave;
    return C3.piezas(a3).then(function () {
      if (!M3 || pedido3d !== clave) return;
      M3.aspecto(a3); M3.cambia();
    }).catch(function (e) { if (primera) throw e; });
  }
  /* respira, parpadea y sonríe solo cuando se le ve (la pantalla abierta, con la escena, y la pestaña a la vista) y sin «reducir movimiento» */
  function vivo3d() {
    if (!M3) return;
    M3.vivo(!reducido && abierto && !$('tgc-escena').hidden && document.visibilityState !== 'hidden');
  }
  /* arrastrar gira el cuerpo; un toque sin arrastrar elige la zona (el click de #tgc-fig, con zonaEn) */
  function gestos3d() {
    var g = null, el = lienzo3d;
    el.addEventListener('pointerdown', function (ev) { if (ev.button) return; movido3d = false; g = { id: ev.pointerId, x0: ev.clientX, y0: ev.clientY, x: ev.clientX, t: ev.timeStamp, v: 0, mov: false }; });
    el.addEventListener('pointermove', function (ev) {
      if (!g || ev.pointerId !== g.id || !M3) return;
      var dx = ev.clientX - g.x, dt = Math.max(1, ev.timeStamp - g.t);
      if (!g.mov && Math.abs(ev.clientX - g.x0) > 7 && Math.abs(ev.clientX - g.x0) > Math.abs(ev.clientY - g.y0)) { g.mov = true; try { el.setPointerCapture(g.id); } catch (e) {} }
      if (g.mov) { M3.arrastra(dx * 0.55); g.v = g.v * 0.5 + (dx * 0.55 / dt * 1000) * 0.5; ev.preventDefault(); }
      g.x = ev.clientX; g.t = ev.timeStamp;
    });
    function fin(ev) {
      if (!g || ev.pointerId !== g.id) return;
      var era = g; g = null;
      if (!M3 || !era.mov) return;
      movido3d = true;
      M3.suelta(ev.timeStamp - era.t < 80 ? era.v : 0);
      var v = M3.deFrente() ? 'frente' : 'espalda';
      if (v !== vista) { vista = v; renderFigura(); }
    }
    el.addEventListener('pointerup', fin); el.addEventListener('pointercancel', fin);
  }
  /* al entrar en «Aspecto», el resto de los datos (los otros cuerpos, peinados y zapatillas), uno tras otro */
  function traerTodo3d() { if (C3 && en3d()) C3.todo().then(function (tex) { if (M3) tex.forEach(function (u) { var im = new Image(); im.src = u; }); }).catch(function () {}); }
  document.addEventListener('visibilitychange', vivo3d);

  /* ── la escena (6-11-2026, bloque 2, rediseño «Amanecer»): el cielo, el sol de siete rayos (uno por
     día con series en los últimos 7), el Teide, el mar de nubes y Las Cañadas con sus tajinastes. Un
     dibujo en SVG, del propio código, con los colores en variables: pasan del alba al día (de noche,
     de la noche cerrada al amanecer) según se cumple la semana ── */
  var ESC = (function () {
    function rgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
    function hex(c) { return '#' + c.map(function (v) { var s = Math.round(Math.max(0, Math.min(255, v))).toString(16); return s.length < 2 ? '0' + s : s; }).join(''); }
    function mix(a, b, x) { var p = rgb(a), q = rgb(b); return hex([0, 1, 2].map(function (i) { return p[i] + (q[i] - p[i]) * x; })); }
    function tri(k, e) { return e <= 0.5 ? mix(k[0], k[1], e / 0.5) : mix(k[1], k[2], (e - 0.5) / 0.5); }
    /* tres momentos por tema: sin nada anotado, a media semana y con la semana cumplida */
    var P = {
      dia: {
        c1: ['#8FA8E6', '#6FA9EC', '#3A94E8'], c2: ['#F3B9C6', '#BFD9F5', '#8CCBF5'], c3: ['#FFD49B', '#FFE6B5', '#DDF1FF'],
        sol: ['#FFB23E', '#FFC42E', '#FFD23F'], rayo: ['#FF9D2E', '#FFB000', '#FFB800'], halo: ['#FFD9A0', '#FFE9A8', '#FFF4C2'],
        teide: ['#6A5FA8', '#6268B0', '#5C6FB5'], luz: ['#B291D8', '#9C9BE0', '#93A8E6'], colada: ['#4B437F', '#474C86', '#44528B'],
        nubeA: ['#FFF4EC', '#FFFAF4', '#FFFFFF'], nubeB: ['#F4CFD6', '#E9DDEE', '#DCE9F8'],
        suelo1: ['#DDAA78', '#E4B57E', '#E9BE84'], suelo2: ['#B67F52', '#C08B55', '#C99657'], piedra: ['#9C6B45', '#A67549', '#AD7D4C'],
        taji: ['#D8344F', '#DB3852', '#DE3C55'], tajiLuz: ['#F27A8C', '#F47E90', '#F68294'], hoja: ['#7C9A8B', '#7F9E8C', '#82A28E']
      },
      noche: {
        c1: ['#080B1F', '#12143B', '#27357F'], c2: ['#161A42', '#4A2A6E', '#B4568C'], c3: ['#2C2459', '#B8517A', '#FFAE66'],
        sol: ['#FF9F5A', '#FFAC5C', '#FFBE5E'], rayo: ['#FF8A4D', '#FF9A4D', '#FFA64D'], halo: ['#C4567A', '#FF8E6B', '#FFB07A'],
        teide: ['#0E1030', '#1B1846', '#31295F'], luz: ['#232654', '#5A3A7A', '#9A5E96'], colada: ['#080A22', '#110F33', '#211B47'],
        nubeA: ['#232A5C', '#5B4587', '#B98AA8'], nubeB: ['#161A44', '#3A2D66', '#77588F'],
        suelo1: ['#1B1830', '#2A2038', '#3A2A40'], suelo2: ['#0D0C18', '#15111F', '#1F1728'], piedra: ['#0A0914', '#110E1A', '#191320'],
        taji: ['#7A2443', '#8E2A48', '#A8324F'], tajiLuz: ['#A34561', '#B94D68', '#D0566F'], hoja: ['#27363C', '#2F3F45', '#3A4B4F']
      }
    };
    var CLAVES = ['c1', 'c2', 'c3', 'sol', 'rayo', 'halo', 'teide', 'luz', 'colada', 'nubeA', 'nubeB', 'suelo1', 'suelo2', 'piedra', 'taji', 'tajiLuz', 'hoja'];
    function ease(x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
    function cfg(e, t) {
      e = Math.max(0, Math.min(1, e));
      var p = P[t] || P.dia, c = { e: e, asoma: 0 };
      CLAVES.forEach(function (k) { c[k] = tri(p[k], e); });
      c.estrellas = t === 'noche' ? Math.max(0, 1 - e * 1.4) : 0;
      c.sube = ease(e);
      return c;
    }
    /* los colores y la altura del sol, como variables de CSS del propio SVG */
    function vars(c, H) {
      var s = '';
      CLAVES.forEach(function (k) { s += '--e-' + k + ':' + c[k] + ';'; });
      s += '--e-estrellas:' + c.estrellas.toFixed(3) + ';--e-ysol:' + ((0.58 - 0.32 * c.sube + 0.16 * (c.asoma || 0)) * H).toFixed(1) + 'px;';
      return s;
    }
    /* un azar fijo (la misma semilla da el mismo dibujo) */
    function azar(sem) { var x = sem; return function () { x = (x * 1664525 + 1013904223) % 4294967296; return x / 4294967296; }; }
    function nubes(y, amp, sem, W) {
      var r = azar(sem), x = -40, d = 'M-40 ' + y.toFixed(1);
      while (x < W + 40) { var w = 30 + r() * 52, h = amp * (0.5 + r() * 0.7); d += 'q' + (w / 2).toFixed(1) + ' ' + (-h * 1.7).toFixed(1) + ' ' + w.toFixed(1) + ' 0'; x += w; }
      return d + 'V' + (y + 500) + 'H-40Z';
    }
    function tajinaste(x, y, h, incl, sem) {
      var r = azar(sem * 97 + 3), w = h * 0.14, tx0 = x + incl * h * 0.09, ty = y - h, s = '<g>';
      for (var i = 0; i < 13; i++) {
        var a = (-84 + i * 14) * Math.PI / 180, L = h * (0.2 + r() * 0.1), ex = x + Math.sin(a) * L, ey = y - h * 0.03 - Math.cos(a) * L * 0.42;
        s += '<path d="M' + x.toFixed(1) + ' ' + (y - h * 0.02).toFixed(1) + 'Q' + (x + Math.sin(a) * L * 0.55).toFixed(1) + ' ' + (y - h * 0.07 - Math.cos(a) * L * 0.5).toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1) +
          '" fill="none" stroke-width="' + (h * 0.022 + 0.8).toFixed(1) + '" stroke-linecap="round" style="stroke:var(--e-hoja)"/>';
      }
      var d = 'M' + (x - w / 2).toFixed(1) + ' ' + (y - h * 0.06).toFixed(1) + 'C' + (x - w * 0.78).toFixed(1) + ' ' + (y - h * 0.4).toFixed(1) + ' ' + (tx0 - w * 0.3).toFixed(1) + ' ' + (ty + h * 0.2).toFixed(1) + ' ' + tx0.toFixed(1) + ' ' + ty.toFixed(1) +
        'C' + (tx0 + w * 0.34).toFixed(1) + ' ' + (ty + h * 0.2).toFixed(1) + ' ' + (x + w * 0.78).toFixed(1) + ' ' + (y - h * 0.4).toFixed(1) + ' ' + (x + w / 2).toFixed(1) + ' ' + (y - h * 0.06).toFixed(1) + 'Q' + x.toFixed(1) + ' ' + (y + h * 0.01).toFixed(1) + ' ' + (x - w / 2).toFixed(1) + ' ' + (y - h * 0.06).toFixed(1) + 'Z';
      s += '<path d="' + d + '" style="fill:var(--e-taji)"/>';
      var pts = '';
      for (var j = 0; j < 26; j++) {
        var f = 0.1 + r() * 0.78, ancho = w * (1 - f) * 0.78, px = x + (tx0 - x) * f + (r() - 0.5) * ancho, py = y - h * 0.06 - (h * 0.94) * f;
        pts += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + (h * 0.011 + 0.5).toFixed(1) + '"/>';
      }
      return s + '<g style="fill:var(--e-tajiLuz)" opacity=".9">' + pts + '</g></g>';
    }
    /* el dibujo entero, en píxeles de su caja; los colores entran como variables */
    function svg(W, H, c, rayos) {
      var R = Math.max(28, W * 0.085), xs = W * 0.2, id = 'tgc-esc';
      function X(u) { return (W * u).toFixed(1); }
      function Y(v) { return (H * v).toFixed(1); }
      var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" preserveAspectRatio="xMidYMax slice" style="' + vars(c, H) + '">';
      s += '<defs><linearGradient id="' + id + '-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--e-c1)"/><stop offset=".5" style="stop-color:var(--e-c2)"/><stop offset=".74" style="stop-color:var(--e-c3)"/></linearGradient>' +
        '<radialGradient id="' + id + '-halo"><stop offset="0" style="stop-color:var(--e-halo)" stop-opacity=".95"/><stop offset=".45" style="stop-color:var(--e-halo)" stop-opacity=".4"/><stop offset="1" style="stop-color:var(--e-halo)" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="' + id + '-suelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--e-suelo1)"/><stop offset="1" style="stop-color:var(--e-suelo2)"/></linearGradient></defs>';
      s += '<rect width="' + W + '" height="' + H + '" fill="url(#' + id + '-cielo)"/>';
      /* las estrellas (solo se ven de noche, y menos según avanza la semana) */
      var r = azar(7), st0 = '';
      for (var i = 0; i < 46; i++) st0 += '<circle cx="' + (r() * W).toFixed(1) + '" cy="' + (r() * H * 0.5).toFixed(1) + '" r="' + (0.5 + r() * 1.1).toFixed(2) + '" opacity="' + (0.4 + r() * 0.6).toFixed(2) + '"/>';
      s += '<g fill="#fff" style="opacity:var(--e-estrellas)">' + st0 + '</g>';
      /* el sol: un rayo por día, del más antiguo (arriba) a hoy, en el sentido de las agujas */
      var ry = '';
      for (var j = 0; j < 7; j++) {
        var a = -90 + j * (360 / 7);
        ry += '<line class="tgc-rayo" data-r="' + j + '" x1="0" y1="' + (-(R + 9)).toFixed(1) + '" x2="0" y2="' + (-(R + 9 + R * 0.55)).toFixed(1) + '" transform="rotate(' + a.toFixed(2) + ')" stroke-width="' + (R * 0.17).toFixed(1) +
          '" stroke-linecap="round" style="stroke:var(--e-rayo)" opacity="' + (rayos[j] ? 1 : 0.22) + '"/>';
      }
      s += '<g class="tgc-sol" style="transform:translate(' + xs.toFixed(1) + 'px, var(--e-ysol))"><circle r="' + (R * 3.4).toFixed(1) + '" fill="url(#' + id + '-halo)"/>' + ry + '<circle r="' + R.toFixed(1) + '" style="fill:var(--e-sol)"/></g>';
      /* el Teide: un cono ancho de pendiente suave, con el Pilón arriba; la luz le da por la izquierda */
      var by = H * 0.66, hT = Math.min(H * 0.235, W * 0.37), cx = W * 0.715, cy = by - hT, mw = hT * 1.78, pil = hT * 0.11;
      function N(n) { return n.toFixed(1); }
      var teide = 'M' + N(cx - mw) + ' ' + N(by) + 'Q' + N(cx - mw * 0.42) + ' ' + N(by - hT * 0.3) + ' ' + N(cx - pil * 1.5) + ' ' + N(cy + pil) + 'L' + N(cx - pil * 0.55) + ' ' + N(cy + pil * 0.1) + 'Q' + N(cx) + ' ' + N(cy - pil * 0.25) + ' ' + N(cx + pil * 0.6) + ' ' + N(cy + pil * 0.1) +
        'L' + N(cx + pil * 1.6) + ' ' + N(cy + pil) + 'Q' + N(cx + mw * 0.36) + ' ' + N(by - hT * 0.36) + ' ' + N(cx + mw * 0.55) + ' ' + N(by - hT * 0.3) + 'Q' + N(cx + mw * 0.66) + ' ' + N(by - hT * 0.3) + ' ' + N(cx + mw * 0.78) + ' ' + N(by - hT * 0.15) + 'L' + N(cx + mw) + ' ' + N(by) + 'V' + N(by + H * 0.1) + 'H' + N(cx - mw) + 'Z';
      var luz = 'M' + N(cx - mw) + ' ' + N(by) + 'Q' + N(cx - mw * 0.42) + ' ' + N(by - hT * 0.3) + ' ' + N(cx - pil * 1.5) + ' ' + N(cy + pil) + 'L' + N(cx - pil * 0.55) + ' ' + N(cy + pil * 0.1) + 'Q' + N(cx - pil * 0.2) + ' ' + N(cy - pil * 0.12) + ' ' + N(cx + pil * 0.1) + ' ' + N(cy - pil * 0.05) +
        'Q' + N(cx - hT * 0.02) + ' ' + N(cy + hT * 0.45) + ' ' + N(cx - hT * 0.3) + ' ' + N(by) + 'Z';
      var coladas = 'M' + N(cx + pil * 0.9) + ' ' + N(cy + pil * 0.8) + 'Q' + N(cx + hT * 0.3) + ' ' + N(cy + hT * 0.45) + ' ' + N(cx + hT * 0.42) + ' ' + N(by - hT * 0.08) + 'Q' + N(cx + hT * 0.46) + ' ' + N(cy + hT * 0.5) + ' ' + N(cx + pil * 1.5) + ' ' + N(cy + pil * 1.05) + 'Z' +
        'M' + N(cx + pil * 1.9) + ' ' + N(cy + pil * 1.5) + 'Q' + N(cx + hT * 0.66) + ' ' + N(cy + hT * 0.5) + ' ' + N(cx + hT * 0.86) + ' ' + N(by - hT * 0.16) + 'Q' + N(cx + hT * 0.82) + ' ' + N(cy + hT * 0.52) + ' ' + N(cx + pil * 2.6) + ' ' + N(cy + pil * 1.9) + 'Z' +
        'M' + N(cx - pil * 1.3) + ' ' + N(cy + pil * 1.2) + 'Q' + N(cx - hT * 0.4) + ' ' + N(cy + hT * 0.5) + ' ' + N(cx - hT * 0.7) + ' ' + N(by - hT * 0.1) + 'Q' + N(cx - hT * 0.5) + ' ' + N(cy + hT * 0.52) + ' ' + N(cx - pil * 0.9) + ' ' + N(cy + pil * 1.5) + 'Z';
      s += '<path d="' + teide + '" style="fill:var(--e-teide)"/><path d="' + luz + '" style="fill:var(--e-luz)" opacity=".62"/><path d="' + coladas + '" style="fill:var(--e-colada)" opacity=".5"/>';
      /* el mar de nubes, en tres capas */
      s += '<path d="' + nubes(H * 0.605, H * 0.016, 11, W) + '" style="fill:var(--e-nubeB)" opacity=".7"/><path d="' + nubes(H * 0.645, H * 0.021, 23, W) + '" style="fill:var(--e-nubeB)"/><path d="' + nubes(H * 0.69, H * 0.026, 37, W) + '" style="fill:var(--e-nubeA)"/>';
      /* el suelo de Las Cañadas, con sus piedras y sus tajinastes */
      s += '<path d="M-20 ' + Y(0.815) + 'Q' + X(0.28) + ' ' + Y(0.768) + ' ' + X(0.56) + ' ' + Y(0.79) + 'T' + (W + 20) + ' ' + Y(0.795) + 'V' + (H + 20) + 'H-20Z" fill="url(#' + id + '-suelo)"/>';
      var pr = azar(5), pd = '';
      for (var q = 0; q < 26; q++) pd += '<ellipse cx="' + (pr() * W).toFixed(1) + '" cy="' + (H * (0.83 + pr() * 0.17)).toFixed(1) + '" rx="' + (2 + pr() * 7).toFixed(1) + '" ry="' + (1 + pr() * 2.4).toFixed(1) + '"/>';
      s += '<g style="fill:var(--e-piedra)" opacity=".3">' + pd + '</g>';
      s += tajinaste(W * 0.12, H * 0.905, H * 0.2, 0.5, 1) + tajinaste(W * 0.245, H * 0.955, H * 0.115, -0.4, 2) + tajinaste(W * 0.735, H * 0.93, H * 0.165, 0.3, 3);
      return s + '</svg>';
    }
    /* el mismo dibujo con los colores ya escritos, sin variables de CSS ni transformaciones de CSS: para cargarlo
       como imagen (la postal, bloque 6), donde las variables del elemento raíz no llegan a todos los navegadores */
    function fijo(W, H, c, rayos, idp) {
      var s = svg(W, H, c, rayos), m = {};
      if (idp) s = s.replace(/tgc-esc-/g, idp + '-');   /* ids propios (los degradados): que no choquen con los de la escena */
      CLAVES.forEach(function (k) { m[k] = c[k]; });
      m.estrellas = c.estrellas.toFixed(3);
      var ysol = ((0.58 - 0.32 * c.sube + 0.16 * (c.asoma || 0)) * H).toFixed(1);
      s = s.replace(/ style="--e-[^"]*"/, '');
      s = s.replace(/style="transform:translate\(([\d.\-]+)px, var\(--e-ysol\)\)"/, 'transform="translate($1 ' + ysol + ')"');
      s = s.replace(/style="opacity:var\(--e-estrellas\)"/, 'opacity="' + m.estrellas + '"');
      return s.replace(/var\(--e-([A-Za-z0-9]+)\)/g, function (_, k) { return m[k] || '#000'; });
    }
    return { cfg: cfg, vars: vars, svg: svg, fijo: fijo };
  })();
  var escW = 0, escH = 0, escE = 0, escAnim = null, escRayos = '', escEntrada = false, escTema = '';
  /* cuánto se ha cumplido la semana, de 0 a 1: las tres metas a partes iguales (7-11-2026, bloque 4; antes, la
     mitad los días con fuerza y la otra mitad los grupos): los días con fuerza (la OMS: 2 los adultos, 3 de 5 a
     17 años), los minutos de movimiento (la OMS: de 150 a 300 a la semana los adultos; de 5 a 17 años, 60 al
     día de media, 420 en 7 días) y los grupos trabajados de 12 */
  function metaDias() { return adulto() ? 2 : 3; }
  function metaMin() { return adulto() ? 150 : 420; }
  function progreso(R) { return (Math.min(R.diasFuerza / metaDias(), 1) + Math.min(R.min / metaMin(), 1) + Math.min(R.grupos / 12, 1)) / 3; }
  /* un rayo por cada día activo (con series, con movimiento o, nota 146, con estiramientos: el sello del primer paso
     promete un rayo a la primera anotación, sea la que sea) en los últimos 7: del más antiguo a hoy */
  function rayosDe() { return semana().map(function (o) { return o.n > 0 || o.min > 0 || o.est > 0; }); }
  /* el dibujo se monta a la medida de su caja (y se vuelve a montar si la caja, los rayos o el tema cambian) */
  function montarEscena() {
    var caja = $('tgc-cielo'), W = Math.round(caja.clientWidth), H = Math.round(caja.clientHeight);
    if (!W || !H) return;
    escW = W; escH = H; escTema = tema; escRayos = rayosDe().join();
    caja.innerHTML = ESC.svg(W, H, ESC.cfg(escE, tema), rayosDe());
  }
  /* los colores de un momento de la semana (e, de 0 a 1), puestos en el dibujo */
  function colorearEscena(e, asoma) {
    var svgEl = $('tgc-cielo').firstChild; if (!svgEl) return;
    var cf = ESC.cfg(e, tema);
    cf.asoma = asoma || 0;
    svgEl.setAttribute('style', ESC.vars(cf, escH));
    $('tgc-escena').style.background = cf.c1;
    if (M3) M3.luz(luz3d(e));
  }
  /* al abrir, el sol asoma en 1,7 s; después, del alba al día en 1,3 s cuando cambia lo cumplido
     (en el acto si la persona prefiere menos movimiento); si nada cambió, no se mueve */
  function pintarEscena(R) {
    var caja = $('tgc-cielo'); if (!caja || $('tgc-escena').hidden) return;
    if (!caja.firstChild || caja.clientWidth !== escW || caja.clientHeight !== escH || rayosDe().join() !== escRayos || tema !== escTema) montarEscena();
    var e = progreso(R || resumen());
    if (escEntrada) { escEntrada = false; escE = 0; moverEscena(e, true); return; }
    if (Math.abs(e - escE) < 0.001 && !escAnim) { colorearEscena(escE); return; }
    moverEscena(e, false);
  }
  function moverEscena(eNuevo, entrada) {
    if (!$('tgc-cielo').firstChild) return;
    var desde = escE, t0 = null, dur = reducido ? 1 : (entrada ? 1700 : 1300);
    if (escAnim) cancelAnimationFrame(escAnim);
    function paso(ts) {
      if (t0 === null) t0 = ts;
      var x = Math.min(1, (ts - t0) / dur), y = 1 - Math.pow(1 - x, 3);
      escE = desde + (eNuevo - desde) * y;
      colorearEscena(escE, entrada ? 1 - y : 0);
      escAnim = x < 1 ? requestAnimationFrame(paso) : null;
    }
    escAnim = requestAnimationFrame(paso);
  }
  /* el tema: Día o Noche (6-11-2026, bloque 2) */
  function ponerTema(t, guardar_) {
    tema = t === 'noche' ? 'noche' : 'dia';
    if (guardar_) { try { localStorage.setItem(KEY_TEMA, tema); } catch (e) {} }
    panel.setAttribute('data-tema', tema);
    if (videoEjR) videoEjR.tema(tema);
    if (M3) M3.luz(luz3d(escE));
    var b = $('tgc-tema');
    b.setAttribute('aria-label', tx(tema === 'dia' ? 'cuerpoTemaNoche' : 'cuerpoTemaDia'));
    b.setAttribute('aria-pressed', tema === 'noche' ? 'true' : 'false');
  }
  /* el toque en el dibujo busca el músculo más cercano: el punto vale más, y un anillo de 12 y otro
     de 22 px recogen los dedos gordos (zonaEn, de la maqueta) */
  function zonaEn(x, y) {
    if (en3d()) { var rc = lienzo3d.getBoundingClientRect(), k3 = lienzo3d.clientWidth / (rc.width || 1), r3 = M3.toca((x - rc.left) * k3, (y - rc.top) * k3); return r3 ? r3.g : null; }
    var votos = {}, mejor = null, max = 0, cara = $('tgc-cara'), fig = $('tgc-fig');
    function mira(px, py, peso) {
      var els = document.elementsFromPoint(px, py);
      for (var i = 0; i < els.length; i++) {
        var e = els[i];
        if (e.classList && e.classList.contains('tgf-z') && cara.contains(e)) { var g = e.getAttribute('data-g'); votos[g] = (votos[g] || 0) + peso; return; }
        if (e === fig) return;
      }
    }
    mira(x, y, 6);
    [12, 22].forEach(function (rad, n) { for (var a = 0; a < 8; a++) mira(x + Math.cos(a * Math.PI / 4) * rad, y + Math.sin(a * Math.PI / 4) * rad, n ? 1 : 2); });
    for (var g in votos) if (votos[g] > max) { max = votos[g]; mejor = g; }
    return mejor;
  }

  /* ── modo «Músculos»: el resumen, la semana día a día y los 12 grupos ── */
  function adulto() { var e = edad(); return !(e !== null && e < 18); }
  /* los números con el formato del idioma («2,5» en castellano, «2.5» en inglés) */
  function fmtN(n, dec) { try { return new Intl.NumberFormat(locale(), { minimumFractionDigits: 0, maximumFractionDigits: dec }).format(n); } catch (e) { return String(n); } }
  /* «30 min y 2,5 km» (o solo los minutos): lo que se lee en el día, en el botón de la hoja y en el aviso */
  function minKm(min, km) { return km > 0 ? tx('cuerpoMinKm', { min: fmtN(min, 0), km: fmtN(km, 3) }) : tx('cuerpoMin', { n: min }); }
  /* (bloque 7) lo de un deporte con su distancia: «30 min y 2,5 km», a nado «30 min y 1500 m», sin distancia «45 min» */
  function queMov(tipo, min, km) {
    var m = movDe(tipo);
    if (!m.dist || !(km > 0)) return tx('cuerpoMin', { n: fmtN(min, 0) });
    return m.dist === 'm' ? tx('cuerpoMinM', { min: fmtN(min, 0), m: fmtN(Math.round(km * 1000), 0) }) : minKm(min, km);
  }
  /* «1 h 30 min», «2 h», «45 min» */
  function fmtDur(min) {
    var h = Math.floor(min / 60), m = min % 60;
    return !h ? tx('cuerpoMin', { n: fmtN(m, 0) }) : (m ? tx('cuerpoDurHM', { h: fmtN(h, 0), m: fmtN(m, 0) }) : tx('cuerpoDurH', { h: fmtN(h, 0) }));
  }
  /* el ritmo, en minutos y segundos: «5:30» */
  function fmtRitmo(minPor) { var sg = Math.round(minPor * 60); return Math.floor(sg / 60) + ':' + String(sg % 60).padStart(2, '0'); }
  /* que una línea no parta una cifra de su unidad («1050 m», «5:56 min/km») */
  function sinPartir(s) { return String(s).replace(/(\d) (?=\S)/g, '$1\u00a0'); }
  /* la línea de un deporte en la semana: las veces (en el buceo, las inmersiones), el tiempo, la distancia y lo que
     se calcula con ella (correr, el ritmo por km; en bici y en kayak, la velocidad; a nado, el ritmo por 100 m), y
     el desnivel. El ritmo y la velocidad, solo con las anotaciones que llevan distancia */
  function lineaDep(id, o) {
    var m = movDe(id), t = [tx(id === 'buceo' ? 'cuerpoInmersiones' : 'cuerpoVeces', { n: o.n }), fmtDur(o.min).replace(/ /g, '\u00a0')];
    if (o.km > 0) {
      t.push(m.dist === 'm' ? tx('medidaM', { n: fmtN(Math.round(o.km * 1000), 0) }) : tx('medidaKm', { n: fmtN(o.km, 3) }));
      if (id === 'correr') t.push(tx('cuerpoRitmoKm', { t: fmtRitmo(o.minKm / o.km) }));
      else if (id === 'bici' || id === 'kayak') t.push(tx('medidaKmh', { n: fmtN(o.km / (o.minKm / 60), 1) }));
      else if (id === 'nadar') t.push(tx('cuerpoRitmo100', { t: fmtRitmo(o.minKm / (o.km * 10)) }));
    }
    if (o.des > 0) t.push(tx('cuerpoDesnivel', { n: fmtN(o.des, 0) }));
    /* el punto, al final de la línea si la línea se parte */
    return t.map(sinPartir).join('\u00a0· ');
  }
  /* el buceo y el avión (DAN, taller de 2002: «for multiple dives per day or multiple days of diving», 18 h; una
     sola inmersión sin descompresión, 12 h): con una inmersión hoy o ayer (si no, ya pasaron las 18 h), 18 h si en
     la semana hubo más de una, 12 h si fue esa sola. No se calcula una hora: no se sabe cuándo acabó cada inmersión */
  function danTxt(o) {
    var h = hoy();
    if (!o.dias[h] && !o.dias[sumar(h, -1)]) return '';
    return tx(o.n >= 2 ? 'cuerpoDan18' : 'cuerpoDan12');
  }
  /* «Por deporte»: una fila por cada deporte de los últimos 7 días, en el orden de la hoja */
  function renderDeps(R) {
    var caja = $('tgc-deps'), ul = $('tgc-deps-lista'); if (!caja) return;
    ul.textContent = '';
    var ids = MOV_IDS.filter(function (id) { return R.deps[id]; });
    caja.hidden = !ids.length;
    ids.forEach(function (id) {
      var o = R.deps[id], li = el('li', 'tgc-dep'), ic = el('span', 'tgc-dep-ico'), t = el('div', 'tgc-dep-txt');
      li.dataset.tipo = id; ic.innerHTML = ICONOS_MOV[id]; li.appendChild(ic);
      t.appendChild(el('b', 'tgc-dep-nom', nombreMov(id)));
      t.appendChild(el('span', 'tgc-dep-cifras', lineaDep(id, o)));
      if (id === 'buceo') { var d = danTxt(o); if (d) t.appendChild(el('p', 'tgc-dep-dan', d)); }
      li.appendChild(t); ul.appendChild(li);
    });
  }
  /* (7-11-2026, bloque 4) las tres metas de la semana: los días con fuerza, los minutos de movimiento y los grupos
     trabajados, cada una con su cifra, «de cuántos», su raya y la marca de cumplida (como en la maqueta) */
  var metasAntes = null;
  function meta(id, valor, meta_, claveDe) {
    var m = $('tgc-meta-' + id), b = m.querySelector('.tgc-meta-n b'), hecha = valor >= meta_;
    var txt = fmtN(valor, 0);
    /* (bloque 7) con los minutos intensos por dos, la semana pasa de mil a menudo: la cifra baja de talla y no se parte */
    b.parentNode.classList.toggle('larga', valor >= 1000 && valor < 10000); b.parentNode.classList.toggle('muy-larga', valor >= 10000);
    if (b.textContent !== txt) {
      b.textContent = txt;
      /* la cifra salta al cambiar (no al abrir ni al cambiar de idioma) */
      if (metasAntes && metasAntes[id] !== txt && !reducido) { var n = b.parentNode; n.classList.remove('salta'); void n.offsetWidth; n.classList.add('salta'); }
    }
    /* «de 2 días con fuerza»: el texto de su idioma, con la cifra de la meta en negrita (sin innerHTML) */
    var de = m.querySelector('.tgc-meta-de'), partes = tx(claveDe).split('{n}');
    de.textContent = '';
    partes.forEach(function (p, i) { if (i) de.appendChild(el('b', '', fmtN(meta_, 0))); if (p) de.appendChild(document.createTextNode(p)); });
    m.classList.toggle('hecha', hecha);
    m.querySelector('.tgc-meta-ok').hidden = !hecha;
    m.querySelector('.tgc-meta-raya i').style.width = Math.min(100, Math.round(valor / meta_ * 100)) + '%';
    return txt;
  }
  function renderResumen(R) {
    var ahora = {
      fuerza: meta('fuerza', R.diasFuerza, metaDias(), 'cuerpoMetaFuerzaDe'),
      /* (bloque 7) para un adulto, cada minuto intenso cuenta por dos (OMS 2020): la tarjeta lo dice */
      mov: meta('mov', R.min, metaMin(), adulto() ? 'cuerpoMetaMovDeEq' : 'cuerpoMetaMovDe'),
      grupos: meta('grupos', R.grupos, 12, 'cuerpoMetaGruposDe')
    };
    metasAntes = ahora;
    $('tgc-reco').textContent = tx(adulto() ? 'cuerpoRecoAdulto' : 'cuerpoRecoJoven');
    $('tgc-reco-mov').textContent = tx(adulto() ? 'cuerpoRecoMovAdulto' : 'cuerpoRecoMovJoven');
    /* sin nada anotado en 7 días, la escena dice qué hacer */
    $('tgc-pista-txt').textContent = tx('cuerpoPistaToque');
    $('tgc-pista').hidden = R.total > 0 || R.min > 0;
    /* «Las cifras»: la recomendación de su edad (fuerza y movimiento), la referencia del ACSM (solo adultos) y las fuentes */
    $('tgc-cifras-reco').textContent = tx(adulto() ? 'cuerpoRecoAdulto' : 'cuerpoRecoJoven');
    $('tgc-cifras-mov').textContent = tx(adulto() ? 'cuerpoRecoMovAdulto' : 'cuerpoRecoMovJoven');
    $('tgc-cifras-ref').textContent = tx('cuerpoRefSeries'); $('tgc-cifras-ref').hidden = !adulto();
    $('tgc-h-ref').hidden = !adulto();
    $('tgc-cifras-int').textContent = tx('cuerpoCifrasInt');   /* (bloque 7) la intensidad y el buceo */
    $('tgc-cifras-dan').textContent = tx('cuerpoCifrasDan');
    renderSemana();
    renderDeps(R);
  }
  /* la semana: hoy y los 6 días anteriores, con las series anotadas cada día y sus grupos, y (bloque 4) los
     minutos de movimiento y (bloque 7) cada deporte del día, con sus minutos y su distancia */
  var diaSel = null;
  function semana() {
    var h = hoy(), ds = [];
    for (var i = 6; i >= 0; i--) ds.push({ d: sumar(h, -i), n: 0, g: {}, est: 0, ge: {}, min: 0, deps: {} });
    /* (nota 146) los estiramientos del día van aparte (est, sus series; ge, sus grupos): ni son series ni suben la barra */
    st.series.forEach(function (x) { ds.forEach(function (o) {
      if (o.d !== x.d) return;
      if (x.est) { o.est += x.n; o.ge[x.g] = 1; } else { o.n += x.n; o.g[x.g] = 1; }
    }); });
    st.mov.forEach(function (x) { ds.forEach(function (o) {
      if (o.d !== x.d) return;
      var p = o.deps[x.tipo] || (o.deps[x.tipo] = { min: 0, km: 0 });
      o.min += x.min; p.min += x.min; p.km = km3(p.km + x.km);
    }); });
    return ds;
  }
  function fmtDia(s, largo) {
    try { return fecha(s).toLocaleDateString(locale(), largo ? { weekday: 'long', day: 'numeric', month: 'long' } : { weekday: 'short' }).replace(/\.$/, ''); }
    catch (e) { return s; }
  }
  /* lo del día en una línea: «10 series · 1 h 5 min» (solo movimiento, si no hubo series; «0 series» si no hubo
     nada). (Bloque 7) los minutos de todos los deportes del día, sin sus distancias: cada deporte, con la suya, en
     la línea de debajo. (Nota 146) Con estiramientos, «Estiramientos» entre las series y el movimiento (solo, si no
     hubo más: ya no «1 serie») */
  function textoDia(o) {
    var t = [];
    if (o.n > 0 || (!o.min && !o.est)) t.push(tx('cuerpoNSeries', { n: o.n }));
    if (o.est > 0) t.push(tx('cuerpoPlanQue_estirar'));
    if (o.min > 0) t.push(fmtDur(o.min));
    return t.join(' · ');
  }
  function renderSemana() {
    var ds = semana(), h = hoy(), ol = $('tgc-dias7');
    if (!diaSel || diaSel > h || diaSel < ds[0].d) diaSel = h;
    var max = Math.max(10, Math.max.apply(null, ds.map(function (o) { return o.n; })));
    ol.setAttribute('aria-label', tx('cuerpoSemanaLeyenda'));
    ol.textContent = '';
    ds.forEach(function (o, i) {
      var li = el('li'), b = el('button', 'tgc-dia' + (o.d === h ? ' es-hoy' : '') + (o.min > 0 ? ' con-mov' : ''));
      b.type = 'button'; b.dataset.d = o.d;
      b.setAttribute('aria-pressed', o.d === diaSel ? 'true' : 'false');
      b.setAttribute('aria-label', dosPuntos(fmtDia(o.d, true), textoDia(o)));
      if (o.d === h) b.setAttribute('aria-current', 'date');
      var col = el('span', 'tgc-dia-col'), barra = el('i', 'tgc-dia-barra' + (o.n ? '' : ' cero'));
      if (o.n) { barra.style.height = Math.max(4, Math.round(64 * o.n / max)) + 'px'; barra.style.animationDelay = (i * 45) + 'ms'; }
      col.setAttribute('aria-hidden', 'true'); col.appendChild(barra); b.appendChild(col);
      /* el punto del movimiento: debajo de la barra, del color del movimiento cuando el día lo tiene */
      var pm = el('i', 'tgc-dia-mov'); pm.setAttribute('aria-hidden', 'true'); b.appendChild(pm);
      var l = el('span', 'tgc-dia-l', fmtDia(o.d, false)); l.setAttribute('aria-hidden', 'true'); b.appendChild(l);
      li.appendChild(b); ol.appendChild(li);
    });
    renderDia(ds);
  }
  function renderDia(ds) {
    var o = (ds || semana()).filter(function (x) { return x.d === diaSel; })[0];
    if (!o) return;
    $('tgc-dia-txt').textContent = dosPuntos(fmtDia(o.d, true), textoDia(o));
    var gs = GRUPOS.filter(function (g) { return o.g[g]; }).map(nombre), ts = MOV_IDS.filter(function (t) { return o.deps[t]; }).map(function (t) { return dosPuntos(nombreMov(t), sinPartir(queMov(t, o.deps[t].min, o.deps[t].km))); });
    /* (nota 146) los grupos estirados, con su nombre delante: «Estiramientos: Cuádriceps» */
    var es = GRUPOS.filter(function (g) { return o.ge[g]; }).map(nombre);
    var trozos = []; if (gs.length) trozos.push(lista(gs)); if (es.length) trozos.push(dosPuntos(tx('cuerpoPlanQue_estirar'), lista(es))); if (ts.length) trozos.push(lista(ts));
    $('tgc-dia-grupos').textContent = trozos.length ? trozos.join(' · ') : tx('cuerpoSinAnotar');
  }
  function nombreMov(id) { return tx('cuerpoMov_' + id) || id; }

  /* ── «Hoy en la isla» (8-11-2026, bloque 5): el tiempo de la zona elegida, de Open-Meteo (los mismos
     servicios y campos que el panel «¿Dónde hace sol ahora?» y el del mar), el aviso de AEMET que toque la zona
     hoy (las funciones de la app) y el consejo del día: la semana primero y el sol después. Lo último que llegó
     se guarda 30 minutos en el dispositivo (tenerife.cuerpo.hoy, con la zona); sin red, se enseña con su hora. ── */
  var HOY_CLAVE = 'tenerife.cuerpo.hoy', HOY_VIDA = 30 * 60 * 1000, HOY_ESPERA = 8000;
  var hoyCache = null, hoyPidiendo = false, hoyError = false, hoyPedido = 0, hoyCtl = null;
  function zonaTiempo(id) { for (var i = 0; i < ZONAS.length; i++) { if (ZONAS[i].id === id) return ZONAS[i]; } return ZONAS[0]; }
  function leerHoy() {
    try {
      var c = JSON.parse(localStorage.getItem(HOY_CLAVE) || 'null');
      if (c && typeof c === 'object' && zonaTiempo(c.zona).id === c.zona) {
        var d = (c.d && typeof c.d === 'object') ? c.d : null, num = function (v) { return (typeof v === 'number' && isFinite(v)) ? v : null; };
        return { zona: c.zona, t: (typeof c.t === 'number' && c.t > 0) ? c.t : 0, d: d && num(d.temp) !== null ? { temp: num(d.temp), uv: num(d.uv), uvMax: num(d.uvMax), viento: num(d.viento), codigo: num(d.codigo), dia: d.dia !== false, mar: num(d.mar), ola: num(d.ola) } : null };
      }
    } catch (e) {}
    return null;
  }
  function hoyEstado() { if (!hoyCache) hoyCache = leerHoy() || { zona: ZONAS[0].id, t: 0, d: null }; return hoyCache; }
  function guardarHoy() { try { localStorage.setItem(HOY_CLAVE, JSON.stringify(hoyCache)); } catch (e) {} }
  function zonaHoy() { return zonaTiempo(hoyEstado().zona); }
  function elegirZona(id) {
    var z = zonaTiempo(id);
    if (hoyEstado().zona === z.id) return;
    hoyCache = { zona: z.id, t: 0, d: null }; hoyError = false; guardarHoy();
    renderHoy(resumen()); pedirHoy(true);
  }
  /* pide el tiempo de la zona si lo guardado tiene más de 30 minutos (o si se fuerza, al cambiar de zona); una
     petición a la vez: si se fuerza con una en el aire, la vieja se corta y lo que traiga se ignora (mio) */
  function pedirHoy(forzar) {
    var c = hoyEstado();
    if (hoyPidiendo) { if (!forzar) return; if (hoyCtl) { try { hoyCtl.abort(); } catch (e) {} } }
    if (!forzar && c.d && Date.now() - c.t < HOY_VIDA) return;
    if (typeof fetch !== 'function' || location.protocol === 'file:') return;
    var z = zonaTiempo(c.zona), mio = ++hoyPedido;
    hoyPidiendo = true; hoyError = false; renderHoy(resumen());
    var ctl = (typeof AbortController === 'function') ? new AbortController() : null; hoyCtl = ctl;
    var reloj = setTimeout(function () { if (ctl) ctl.abort(); }, HOY_ESPERA);
    var base = 'latitude=' + z.lat + '&longitude=' + z.lon + '&timezone=Atlantic%2FCanary';
    var pide = function (url) { return fetch(url, ctl ? { signal: ctl.signal } : {}).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }); };
    var tiempo = pide('https://api.open-meteo.com/v1/forecast?' + base + '&current=temperature_2m,uv_index,wind_speed_10m,weather_code,is_day&daily=uv_index_max&forecast_days=1');
    var mar = z.mar ? pide('https://marine-api.open-meteo.com/v1/marine?' + base + '&current=sea_surface_temperature,wave_height').catch(function () { return null; }) : Promise.resolve(null);
    Promise.all([tiempo, mar]).then(function (r) {
      var cu = (r[0] && r[0].current) || {}, dd = (r[0] && r[0].daily) || {}, m = (r[1] && r[1].current) || {};
      var num = function (v) { return (typeof v === 'number' && isFinite(v)) ? v : null; };
      if (num(cu.temperature_2m) === null) throw new Error('sin temperatura');
      if (mio !== hoyPedido || hoyEstado().zona !== z.id) return;    /* cambió de zona mientras llegaba */
      hoyCache = { zona: z.id, t: Date.now(), d: { temp: num(cu.temperature_2m), uv: num(cu.uv_index), uvMax: num(Array.isArray(dd.uv_index_max) ? dd.uv_index_max[0] : null),
        viento: num(cu.wind_speed_10m), codigo: num(cu.weather_code), dia: cu.is_day !== 0, mar: num(m.sea_surface_temperature), ola: num(m.wave_height) } };
      guardarHoy();
    }).catch(function () { if (mio === hoyPedido) hoyError = true; }).then(function () {
      clearTimeout(reloj); if (mio === hoyPedido) hoyPidiendo = false; if (abierto) renderHoy(resumen());
    });
  }
  /* las categorías del índice UV de la OMS (las mismas del panel del mar): <3 bajo, 3-5 moderado, 6-7 alto, 8-10 muy alto, 11+ extremo */
  function uvCat(uv) { return uv < 3 ? 'cuerpoUvBajo' : uv < 6 ? 'cuerpoUvModerado' : uv < 8 ? 'cuerpoUvAlto' : uv < 11 ? 'cuerpoUvMuyAlto' : 'cuerpoUvExtremo'; }
  var ICONOS_HOY = {
    uv: icoMov('<circle cx="12" cy="13" r="4"/><path d="M12 3.5v2.5M4.5 13H2M22 13h-2.5M6 7l1.7 1.7M18 7l-1.7 1.7M4 20h16"/>'),
    termo: icoMov('<path d="M10 4a2 2 0 0 1 4 0v9.3a4 4 0 1 1-4 0z"/><path d="M12 9v6"/>'),
    ola: icoMov('<path d="M2.5 14c2 0 2 1.8 4 1.8s2-1.8 4-1.8 2 1.8 4 1.8 2-1.8 4-1.8 2 1.8 3 1.8M2.5 18.5c2 0 2 1.8 4 1.8s2-1.8 4-1.8 2 1.8 4 1.8 2-1.8 4-1.8 2 1.8 3 1.8"/>'),
    viento: icoMov('<path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3M3 19h7"/>'),
    lluvia: icoMov('<path d="M7 15.5A4.5 4.5 0 0 1 7.6 6.6 6 6 0 0 1 19 8.2a3.6 3.6 0 0 1-1 7.3H7z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>'),
    nieve: icoMov('<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>')
  };
  /* un chip del tiempo: el icono (constante) y el texto (textContent) */
  function chipHoy(cls, icono, texto) { var c = el('span', 'tgc-hoy-chip' + (cls ? ' ' + cls : '')); c.innerHTML = icono; c.appendChild(el('span', '', texto)); return c; }
  /* las cuatro horas alrededor del mediodía solar de la zona, hoy (la OMS: el máximo de UV «ocurre en las cuatro
     horas alrededor del mediodía solar»), en hora de Canarias y redondeadas al cuarto de hora hacia fuera; el
     mediodía solar sale de la longitud (4 min por grado) y de la ecuación del tiempo, con la fórmula aproximada
     de los manuales de energía solar (9,87·sen 2B − 7,53·cos B − 1,5·sen B, B = 360°·(n − 81)/365; se desvía
     un par de minutos como mucho, y el cuarto de hora se lo come) */
  function mediodia(lon, cuando) {
    var d = cuando || new Date(), n = Math.floor((d.getTime() - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5);
    var B = 2 * Math.PI * (n - 81) / 365, eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
    var mediodiaUTC = 720 - 4 * lon - eot;   /* minutos desde las 0:00 UTC */
    var hora = function (min) {
      var f = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 0, Math.round(min)));
      try { return new Intl.DateTimeFormat(locale(), { timeZone: 'Atlantic/Canary', hour: '2-digit', minute: '2-digit' }).format(f); } catch (e) { return ''; }
    };
    return { a: hora(Math.floor((mediodiaUTC - 120) / 15) * 15), b: hora(Math.ceil((mediodiaUTC + 120) / 15) * 15) };
  }
  /* los avisos de AEMET vigentes hoy que tocan la zona (los dos más graves, uno por fenómeno), con las funciones de la
     app (wxVigentes ya los ordena por nivel; si no están, nada) */
  function avisosHoy(z) {
    try {
      if (typeof wxVigentes !== 'function' || typeof wxAvisoEn !== 'function' || typeof wxDia !== 'function' || !window.TGO_AVISOS) return [];
      var d = wxDia(new Date()), fen = {}, lista = wxVigentes().filter(function (a) {
        if (!wxAvisoEn(a, z.lat, z.lon) || wxDia(new Date(a.inicio)) > d || fen[a.fenomeno]) return false;
        fen[a.fenomeno] = true; return true;
      });
      return lista.slice(0, 2);
    } catch (e) { return []; }
  }
  /* el consejo del día: la semana (como en la maqueta) y el sol de la OMS (desde 8, evitar el sol del mediodía;
     de 3 a 7, sombra al mediodía), con las horas de la zona */
  function consejoHoy(R, d) {
    var p = [];
    if (R.total === 0 && R.min === 0) p.push(tx('cuerpoHoyPrimero'));
    else if (R.diasFuerza < metaDias()) {
      p.push(tx('cuerpoHoyFaltaFuerza', { n: metaDias() - R.diasFuerza }));
      var sin = GRUPOS.filter(function (g) { return !R.series[g]; }), pr = prioActual().filter(function (g) { return !R.series[g]; });
      if (pr.length) p.push(tx('cuerpoHoyParaDeporte', { deporte: tx('cuerpoDep_' + st.deporte), lista: lista(pr.map(nombre)) }));
      else if (sin.length) p.push(tx('cuerpoHoySinAnotar', { lista: lista(sin.slice(0, 3).map(nombre)) }));
    }
    else if (R.min < metaMin()) p.push(tx('cuerpoHoyFaltaMin', { n: metaMin() - R.min }));
    else p.push(tx('cuerpoHoyCumplida'));
    if (d) {
      /* el índice UV de la OMS es un entero: se redondea antes de mirar el umbral, para decir lo mismo que el número que se enseña */
      var uvm = d.uvMax !== null && d.uvMax !== undefined ? d.uvMax : d.uv;
      if (uvm !== null && uvm !== undefined) { uvm = Math.round(uvm); if (uvm >= 3) { var h = mediodia(zonaHoy().lon); p.push(tx(uvm >= 8 ? 'cuerpoHoySol8' : 'cuerpoHoySol3', { n: fmtN(uvm, 0), a: h.a, b: h.b })); } }
    }
    return p.join(/^zh/.test(lengua()) ? '' : ' ');
  }
  function renderHoy(R) {
    var c = hoyEstado(), z = zonaTiempo(c.zona), d = c.d, sel = $('tgc-hoy-zona');
    if (sel.options.length !== ZONAS.length) { sel.textContent = ''; ZONAS.forEach(function (x) { var o = el('option', '', x.nombre); o.value = x.id; o.setAttribute('data-sin-traducir', 'nombre propio'); sel.appendChild(o); }); }
    sel.value = z.id;
    var chips = $('tgc-hoy-chips'); chips.textContent = '';
    if (d) {
      var lluvia = d.codigo !== null && ((d.codigo >= 51 && d.codigo <= 67) || (d.codigo >= 80 && d.codigo <= 82) || d.codigo >= 95);
      var nieve = d.codigo !== null && ((d.codigo >= 71 && d.codigo <= 77) || d.codigo === 85 || d.codigo === 86);
      var uvr = d.uv !== null ? Math.round(d.uv) : null;   /* la categoría de la OMS, del entero que se enseña */
      if (d.dia && uvr !== null) chips.appendChild(chipHoy('uv ' + uvCat(uvr).replace('cuerpoUv', 'uv-').toLowerCase(), ICONOS_HOY.uv, tx('cuerpoHoyUv', { n: fmtN(uvr, 0), cat: tx(uvCat(uvr)) })));
      else if (d.uvMax !== null) chips.appendChild(chipHoy('uv', ICONOS_HOY.uv, tx('cuerpoHoyUvMax', { n: fmtN(d.uvMax, 0) })));
      chips.appendChild(chipHoy('', ICONOS_HOY.termo, fmtN(d.temp, 0) + '°'));   /* «24°», como el panel del sol de la app */
      if (d.mar !== null) chips.appendChild(chipHoy('', ICONOS_HOY.ola, tx('cuerpoHoyMar', { n: fmtN(d.mar, 0) })));
      if (d.viento !== null) chips.appendChild(chipHoy('', ICONOS_HOY.viento, tx('medidaKmh', { n: fmtN(d.viento, 0) })));
      if (nieve) chips.appendChild(chipHoy('tiempo', ICONOS_HOY.nieve, tx('cuerpoHoyNieve')));
      else if (lluvia) chips.appendChild(chipHoy('tiempo', ICONOS_HOY.lluvia, tx('cuerpoHoyLluvia')));
    }
    /* el estado: cargando, o sin datos (nunca llegaron); con datos viejos, la hora en la fuente */
    var est = $('tgc-hoy-estado');
    est.textContent = hoyPidiendo && !d ? tx('cuerpoHoyCargando') : (!d && hoyError ? tx('cuerpoHoySinDatos') : '');
    est.hidden = !est.textContent;
    var avs = avisosHoy(z), pa = $('tgc-hoy-aviso'); pa.textContent = '';
    avs.forEach(function (av) {
      var fila = el('p', 'tgc-hoy-aviso-fila');
      fila.appendChild(el('span', 'tgc-aviso-' + av.nivel, window.TGO_AVISOS.linea(av))); fila.appendChild(document.createTextNode(' ')); fila.appendChild(el('span', 'tgc-aviso-cuando', window.TGO_AVISOS.cuando(av)));
      pa.appendChild(fila);
    });
    pa.hidden = !avs.length;
    $('tgc-hoy-consejo').textContent = consejoHoy(R, d);
    var f = $('tgc-hoy-fuente');
    if (d) {
      var horas = Math.round((Date.now() - c.t) / 36e5), hora = '';
      try { hora = new Intl.DateTimeFormat(locale(), { timeZone: 'Atlantic/Canary', hour: '2-digit', minute: '2-digit' }).format(new Date(c.t)); } catch (e) {}
      f.textContent = (Date.now() - c.t > 2 * 36e5) ? tx('cuerpoHoyFuenteVieja', { n: horas }) : tx('cuerpoHoyFuente', { h: hora });
    } else f.textContent = '';
    f.hidden = !f.textContent;
    /* el crédito de Open-Meteo junto a sus datos, el mismo de los paneles de la app (tgoCreditoMeteo, en index.html:
       su licencia pide el enlace, la CC BY 4.0 y los modelos del tiempo; con el mar, la frase de Copernicus). Con la
       temperatura del mar a la vista, los dos; sin ella (el Teide, o si el mar no llegó), el del tiempo */
    var cr = $('tgc-hoy-credito'); cr.textContent = '';
    if (d && typeof tgoCreditoMeteo === 'function') cr.appendChild(tgoCreditoMeteo(d.mar !== null ? 'ambos' : 'tiempo'));
    cr.hidden = !cr.firstChild;
  }

  /* ── «Cruce la isla» (8-11-2026, bloque 5): el GR 131 con todos los kilómetros a pie que haya anotado y, si lo
     elige (bloque 7), los de la bici (un viaje, no una semana; al metro). El mapa es un esquema: la costa real (COSTA), las seis paradas en su sitio y, entre ellas, una
     curva suave; si llega el trazado oficial (GR131_TRAZADO), se dibuja ese y se quita la etiqueta «Esquema». ── */
  var ISLA_W = 358, ISLA_M = 14, ISLA_LON = [-16.94, -16.10], ISLA_LAT = [27.985, 28.60];
  var islaK = Math.cos(28.3 * Math.PI / 180), islaEsc = (ISLA_W - 2 * ISLA_M) / ((ISLA_LON[1] - ISLA_LON[0]) * islaK);
  var ISLA_H = Math.round((ISLA_LAT[1] - ISLA_LAT[0]) * islaEsc + 2 * ISLA_M);
  function islaP(lat, lon) { return [ISLA_M + (lon - ISLA_LON[0]) * islaK * islaEsc, ISLA_M + (ISLA_LAT[1] - lat) * islaEsc]; }
  function f1(n) { return (Math.round(n * 10) / 10).toFixed(1); }
  var islaCosta = null, islaRuta = null, islaOficial = false, trazadoPedido = false, trazadoFuente = '';
  function costaPath() {
    if (!islaCosta) islaCosta = 'M' + COSTA.split(' ').map(function (s) { var p = s.split(','), q = islaP(+p[0], +p[1]); return f1(q[0]) + ' ' + f1(q[1]); }).join('L') + 'Z';
    return islaCosta;
  }
  /* la ruta como puntos del esquema con su kilómetro: el esquema, muestreando la curva entre paradas (el km se
     reparte dentro de cada tramo según el largo dibujado); o el trazado oficial, si está */
  function rutaPuntos() {
    if (islaRuta) return islaRuta;
    var pts = [], paradas = GR131.paradas.map(function (p) { return islaP(p.lat, p.lon); });
    for (var t = 0; t < paradas.length - 1; t++) {
      var p0 = paradas[Math.max(0, t - 1)], p1 = paradas[t], p2 = paradas[t + 1], p3 = paradas[Math.min(paradas.length - 1, t + 2)], seg = [];
      for (var i = 0; i <= 12; i++) {
        var u = i / 12, u2 = u * u, u3 = u2 * u;
        seg.push([0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * u + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u3),
          0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * u + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u3)]);
      }
      var largo = [0]; for (var j = 1; j < seg.length; j++) largo.push(largo[j - 1] + Math.hypot(seg[j][0] - seg[j - 1][0], seg[j][1] - seg[j - 1][1]));
      var desde = GR131.paradas[t].km, hasta = GR131.paradas[t + 1].km;
      seg.forEach(function (q, j) { if (t && !j) return; pts.push({ x: q[0], y: q[1], km: desde + (hasta - desde) * largo[j] / largo[largo.length - 1] }); });
    }
    islaRuta = pts; return pts;
  }
  /* el trazado oficial: [[lat, lon, km], …] con el km de cada punto; se comprueba campo a campo */
  function ponerTrazado(j) {
    if (!j || !Array.isArray(j.puntos) || j.puntos.length < 10) return false;
    var pts = [], ok = true, ult = -1;
    j.puntos.forEach(function (p) {
      if (!ok) return;
      if (!Array.isArray(p) || p.length < 3 || !isFinite(p[0]) || !isFinite(p[1]) || !isFinite(p[2]) || p[0] < 27.9 || p[0] > 28.7 || p[1] < -17.1 || p[1] > -16 || p[2] < ult) { ok = false; return; }
      var q = islaP(p[0], p[1]); pts.push({ x: q[0], y: q[1], km: p[2] }); ult = p[2];
    });
    if (!ok || Math.abs(ult - GR131.total) > 0.5) return false;
    islaRuta = pts; islaOficial = true; trazadoFuente = (typeof j.fuente === 'string') ? j.fuente.slice(0, 300) : ''; return true;
  }
  function pedirTrazado() {
    if (trazadoPedido || typeof fetch !== 'function' || location.protocol === 'file:') return;
    trazadoPedido = true;
    fetch(GR131_TRAZADO).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) { if (ponerTrazado(j)) { if (islaSvg) { islaSvg.remove(); islaSvg = null; } if (abierto) renderIsla(); } }).catch(function () {});
  }
  function enKm(km) {
    var pts = rutaPuntos(); km = Math.max(0, Math.min(GR131.total, km));
    for (var i = 1; i < pts.length; i++) {
      if (km <= pts[i].km) { var a = pts[i - 1], b = pts[i], f = (km - a.km) / ((b.km - a.km) || 1); return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, i: i }; }
    }
    var u = pts[pts.length - 1]; return { x: u.x, y: u.y, i: pts.length - 1 };
  }
  function hechoPath(km) {
    var e = enKm(km), l = rutaPuntos().slice(0, e.i).map(function (p) { return [p.x, p.y]; }); l.push([e.x, e.y]);
    return l.length > 1 ? 'M' + l.map(function (p) { return f1(p[0]) + ' ' + f1(p[1]); }).join('L') : '';
  }
  /* (bloque 7) si los km de un deporte avanzan el GR 131: a pie, siempre; la bici, si la persona la eligió en
     «Cruce la isla» (st.gr); por el agua (el nado y el kayak), nunca: la isla se rodea, no se cruza */
  function cuentaGR(id) { var m = movDe(id); return m.gr === true || (m.gr === 'elige' && st.gr.indexOf(id) >= 0); }
  /* los km de la travesía: todos los anotados que cuentan (un viaje, no una semana) */
  function kmGR() { var k = 0; st.mov.forEach(function (x) { if (x.km > 0 && cuentaGR(x.tipo)) k += x.km; }); return km3(k); }
  /* las opciones de lo que cuenta: a pie, fijo; la bici, un botón que se enciende y se apaga */
  var MARCA_SI = '<svg class="tgc-gr-si" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.5 12.5l5 5 10-11"/></svg>';
  function renderGr() {
    var caja = $('tgc-gr-ops'); if (!caja) return;
    if (caja.children.length !== GR_ELIGE.length) {
      caja.textContent = '';
      GR_ELIGE.forEach(function (id) {
        var b = el('button', 'tgc-gr-op'); b.type = 'button'; b.dataset.gr = id;
        /* el icono del deporte; elegido, la marca de «A pie» en su lugar (el estado lo dice aria-pressed) */
        b.innerHTML = '<span class="tgc-gr-ico" aria-hidden="true">' + ICONOS_MOV[id] + '</span>' + MARCA_SI; b.appendChild(el('span', 'tgc-gr-txt')); caja.appendChild(b);
      });
    }
    var nombres = { bici: 'cuerpoGrBici' };
    GR_ELIGE.forEach(function (id, i) {
      var b = caja.children[i];
      b.setAttribute('aria-pressed', st.gr.indexOf(id) >= 0 ? 'true' : 'false');
      b.querySelector('.tgc-gr-txt').textContent = tx(nombres[id]);
    });
  }
  function elegirGr(id) {
    if (GR_ELIGE.indexOf(id) < 0) return;
    var antes = st.gr.slice(), i = st.gr.indexOf(id);
    if (i >= 0) st.gr.splice(i, 1); else st.gr.push(id);
    if (!guardar()) { st.gr = antes; return; }
    islaAnimar = true; renderMusculos();
    if (movAbierto) renderMov();
  }
  var SVG_NS = 'http://www.w3.org/2000/svg';
  function nodoSvg(tag, at) { var e = document.createElementNS(SVG_NS, tag); for (var k in at) { if (at[k] !== null && at[k] !== undefined) e.setAttribute(k, at[k]); } return e; }
  var islaSvg = null, kmVisto = 0, kmAnim = null, compVisto = '', mirada = 0, compPos = null, compCajas = {};
  /* (bloque 8) el contorno blanco de pegatina y la sombra de los compañeros; un id por dibujo (el mapa y cada botón) */
  function pegatina(id, r) {
    return '<filter id="' + id + '" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">' +
      '<feMorphology in="SourceAlpha" operator="dilate" radius="' + r + '" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="b"/>' +
      '<feGaussianBlur in="d" stdDeviation="1.3" result="s"/><feOffset in="s" dy="1.5" result="so"/><feFlood flood-color="#12233A" flood-opacity=".32"/>' +
      '<feComposite in2="so" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
  }
  /* el mapa se construye una vez; después solo se mueven el compañero, el trazo hecho y las paradas pasadas.
     (bloque 8) Por orden: el relieve (y debajo, por si no carga, la costa), el Teide con su altitud, la salida de cada sendero
     de la guía (menos las etapas del GR 131, que son la ruta), la ruta (su funda, lo que falta y lo hecho), las paradas, la
     escala con el norte y el compañero */
  function construirIsla() {
    var svg = nodoSvg('svg', { viewBox: '0 0 ' + ISLA_W + ' ' + ISLA_H, role: 'img' });
    var defs = nodoSvg('defs', {}); defs.innerHTML = pegatina('tgc-pegatina', 2.4); svg.appendChild(defs);
    svg.appendChild(nodoSvg('path', { d: costaPath(), 'class': 'tgc-isla-tierra', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }));
    ['dia', 'noche'].forEach(function (t) {
      var im = nodoSvg('image', { href: ISLA_RELIEVE[t], x: 0, y: 0, width: ISLA_W, height: ISLA_H, preserveAspectRatio: 'none', 'class': 'tgc-isla-relieve ' + t });
      im.addEventListener('error', function () { im.remove(); });
      svg.appendChild(im);
    });
    var tp = islaP(TEIDE.lat, TEIDE.lon);
    svg.appendChild(nodoSvg('path', { d: 'M' + f1(tp[0]) + ' ' + f1(tp[1] - 3.6) + 'l3.4 5.6h-6.8z', 'class': 'tgc-isla-teide' }));
    /* el nombre y la altitud, encima del pico: a su izquierda y debajo salen senderos (Pico Viejo, Samara, el Sanatorio,
       Montaña Blanca) y sus puntos taparían la cifra */
    var tt = nodoSvg('text', { x: f1(tp[0]), y: f1(tp[1] - 14.5), 'text-anchor': 'middle', 'class': 'tgc-isla-teide-t', 'data-sin-traducir': 'nombre propio' }); tt.textContent = TEIDE.nombre; svg.appendChild(tt);
    svg.appendChild(nodoSvg('text', { id: 'tgc-isla-alt', x: f1(tp[0]), y: f1(tp[1] - 6), 'text-anchor': 'middle', 'class': 'tgc-isla-alt' }));
    var gs = nodoSvg('g', { id: 'tgc-isla-send', 'class': 'tgc-isla-send' });
    senderos().forEach(function (p) {
      if (tipoSendero(p) === 'gr') return;
      var q = islaP(p.lat, p.lng), c = nodoSvg('g', { 'class': 'tgc-isla-sendero', 'data-id': p.id });
      c.appendChild(nodoSvg('circle', { cx: f1(q[0]), cy: f1(q[1]), r: 7, 'class': 'toque' }));
      c.appendChild(nodoSvg('circle', { cx: f1(q[0]), cy: f1(q[1]), r: 2.4, 'class': 'punto' }));
      gs.appendChild(c);
    });
    svg.appendChild(gs);
    var pts = rutaPuntos(), d = 'M' + pts.map(function (p) { return f1(p.x) + ' ' + f1(p.y); }).join('L');
    svg.appendChild(nodoSvg('path', { d: d, 'class': 'tgc-isla-funda', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    /* lo que falta: con el esquema, a puntos rojos (no es el sendero); con el trazado oficial, a trazos blancos y rojos, como las marcas del GR */
    svg.appendChild(nodoSvg('path', { d: d, 'class': 'tgc-isla-ruta' + (islaOficial ? ' oficial' : ''), fill: 'none', 'stroke-width': 2.4, 'stroke-dasharray': islaOficial ? null : '0.1 4.6', 'stroke-linecap': islaOficial ? 'butt' : 'round', 'stroke-linejoin': 'round' }));
    svg.appendChild(nodoSvg('path', { id: 'tgc-isla-hecha', d: '', 'class': 'tgc-isla-hecha', fill: 'none', 'stroke-width': 3.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    GR131.paradas.forEach(function (p, i) {
      var q = i ? enKm(p.km) : { x: pts[0].x, y: pts[0].y }, ext = i === 0 || i === GR131.paradas.length - 1, g = nodoSvg('g', { 'class': 'tgc-isla-parada' + (ext ? ' extremo' : ''), 'data-km': p.km });
      g.appendChild(nodoSvg('circle', { cx: f1(q.x), cy: f1(q.y), r: ext ? 4.2 : 3.3, 'stroke-width': 1.6 }));
      if (ext) g.appendChild(nodoSvg('circle', { cx: f1(q.x), cy: f1(q.y), r: 1.5, 'class': 'nucleo' }));
      var t = nodoSvg('text', { x: f1(q.x + 7), y: f1(q.y + 3.4), 'text-anchor': 'start', 'data-sin-traducir': 'nombre propio' }); t.textContent = p.corto; g.appendChild(t);
      svg.appendChild(g);
    });
    /* la escala (10 km: 10 / 111,32 grados de latitud) y el norte, abajo a la derecha, en el mar */
    var km10 = 10 / 111.32 * islaEsc, ex = ISLA_W - 18 - km10, ey = ISLA_H - 16, ge = nodoSvg('g', { 'class': 'tgc-isla-escala' });
    ge.appendChild(nodoSvg('path', { d: 'M' + f1(ex) + ' ' + f1(ey - 2.6) + 'v2.6h' + f1(km10) + 'v-2.6', 'class': 'linea' }));
    ge.appendChild(nodoSvg('text', { id: 'tgc-isla-km10', x: f1(ex + km10 / 2), y: f1(ey - 5), 'text-anchor': 'middle' }));
    ge.appendChild(nodoSvg('path', { d: 'M' + f1(ISLA_W - 18) + ' ' + f1(ey - 39) + 'l3.6 9-3.6-2.2-3.6 2.2z', 'class': 'aguja' }));
    ge.appendChild(nodoSvg('text', { id: 'tgc-isla-norte', x: f1(ISLA_W - 18), y: f1(ey - 21), 'text-anchor': 'middle' }));
    svg.appendChild(ge);
    /* el compañero: su sombra y su dibujo, con los pies en el punto de la ruta, mirando hacia donde va */
    var m = nodoSvg('g', { id: 'tgc-isla-marca', 'class': 'tgc-isla-marca' }), giro = nodoSvg('g', { id: 'tgc-isla-giro' }), salto = nodoSvg('g', { 'class': 'tgc-isla-salto' });
    m.appendChild(nodoSvg('ellipse', { cx: 0, cy: 0.4, rx: 8, ry: 2, 'class': 'sombra' }));
    salto.appendChild(nodoSvg('g', { id: 'tgc-isla-comp' }));
    giro.appendChild(salto); m.appendChild(giro); svg.appendChild(m);
    compVisto = ''; mirada = 0; compPos = null;
    return svg;
  }
  /* (bloque 8) quién va por el mapa: el del último deporte anotado que cuenta para la travesía (a pie, el que se eligió; en
     bici, la bici elegida; el nado y el kayak no cuentan nunca, así que no cambian el compañero); sin nada anotado, el de a pie */
  function compActual() {
    var ult = null;
    st.mov.forEach(function (x) { if (x.km > 0 && cuentaGR(x.tipo) && (!ult || x.d > ult.d || (x.d === ult.d && x.t >= ult.t))) ult = x; });
    if (!ult) return st.comp.pie;
    return ult.tipo === 'bici' ? st.comp.bici : st.comp.pie;
  }
  /* los colores de la persona y de los ciclistas: los de «Aspecto» (piel, pelo, ropa de arriba, de abajo y calzado) */
  function compColores() {
    var a = st.aspecto;
    return { piel: F.PIEL[a.piel] || F.PIEL[3], pelo: F.PELO_COLOR[a.peloColor] || F.PELO_COLOR[2], arriba: F.ROPA_COLOR[a.arribaColor] || F.ROPA_COLOR[7],
      abajo: F.ROPA_COLOR[a.abajoColor] || F.ROPA_COLOR[0], calzado: F.ROPA_COLOR[a.calzadoColor] || F.ROPA_COLOR[2] };
  }
  function ponerComp() {
    var caja = $('tgc-isla-comp'); if (!caja) return;
    var id = compActual(), col = compColores(), clave = id + JSON.stringify(col);
    if (clave === compVisto) return;
    caja.setAttribute('transform', 'scale(' + COMP_TAM[id] + ') translate(-32 -59.6)');
    caja.innerHTML = '<g class="tgc-comp-arte comp-' + id + '" filter="url(#tgc-pegatina)">' + COMP_ARTE[id](col) + '</g>';
    compVisto = clave; $('tgc-isla-marca').setAttribute('data-comp', id);
    aclararEtiquetas();
  }
  function saltito(m) {
    if (!m || reducido) return;
    m.classList.remove('salta'); void m.getBoundingClientRect(); m.classList.add('salta');
    setTimeout(function () { m.classList.remove('salta'); }, 700);
  }
  function ponerKm(km) {
    var p = enKm(km), mk = $('tgc-isla-marca'), rh = $('tgc-isla-hecha');
    if (mk) mk.setAttribute('transform', 'translate(' + f1(p.x) + ' ' + f1(p.y) + ')');
    compPos = { x: Number(f1(p.x)), y: Number(f1(p.y)) };
    if (rh) rh.setAttribute('d', hechoPath(km));
    if (islaSvg) islaSvg.querySelectorAll('.tgc-isla-parada').forEach(function (g) { g.classList.toggle('pasada', km >= Number(g.getAttribute('data-km'))); });
    /* (bloque 8) hacia dónde mira: hacia donde sigue la ruta (al final, hacia donde venía); solo cambia con un giro claro */
    var a = enKm(Math.max(0, km - 0.6)), b = enKm(Math.min(GR131.total, km + 0.6)), dx = b.x - a.x, gi = $('tgc-isla-giro');
    if (gi && Math.abs(dx) > 0.4) { var mi = dx < 0 ? -1 : 1; if (mi !== mirada) { mirada = mi; gi.setAttribute('transform', mi < 0 ? 'scale(-1 1)' : 'scale(1 1)'); } }
    kmVisto = km;
    aclararEtiquetas();
  }
  /* (encima del bloque 8) el compañero va por encima de los textos del mapa: la etiqueta que le queda debajo (una parada,
     el Teide o su altitud) se aclara mientras él está ahí y vuelve al irse. Las cuentas van en las unidades del mapa: el
     compañero, por dónde lo pone ponerKm, su tamaño (COMP_TAM) y hacia dónde mira; cada texto, por su caja (getBBox, que
     no se mueve). No se lee lo ya pintado: con «reducir movimiento», la app hace de cada cambio una transición de 0,01 ms
     y lo leído en el momento sería lo de antes. Sin el mapa a la vista (sin cajas) no se toca nada */
  function cajaArte(id) {
    if (compCajas[id]) return compCajas[id];
    var caja = $('tgc-isla-comp'), g = caja && caja.firstElementChild, k = null;
    try { k = g && g.getBBox(); } catch (e) { k = null; }
    if (!k || !k.width || !k.height) return null;
    compCajas[id] = { x: k.x, y: k.y, w: k.width, h: k.height };
    return compCajas[id];
  }
  function aclararEtiquetas() {
    var mk = $('tgc-isla-marca'), id = mk && mk.getAttribute('data-comp'), s = id && COMP_TAM[id], a = s && cajaArte(id);
    if (!islaSvg || !compPos || !a) return;
    var x0 = s * (a.x - 32), x1 = s * (a.x + a.w - 32), y0 = compPos.y + s * (a.y - 59.6), y1 = compPos.y + s * (a.y + a.h - 59.6);
    if (mirada < 0) { var v = x0; x0 = -x1; x1 = -v; }
    x0 += compPos.x; x1 += compPos.x;
    islaSvg.querySelectorAll('.tgc-isla-teide-t, .tgc-isla-alt, .tgc-isla-parada text').forEach(function (t) {
      var k = null; try { k = t.getBBox(); } catch (e) { k = null; }
      if (!k || !k.width) return;
      t.classList.toggle('tapada', k.x < x1 && k.x + k.width > x0 && k.y < y1 && k.y + k.height > y0);
    });
  }
  /* (bloque 8) «Su compañero de travesía»: a pie, tres; en bici (si la bici cuenta), tres; cada uno con su dibujo y su nombre */
  var compPintado = '';
  function renderComp() {
    var col = compColores(), clave = JSON.stringify(col) + lengua();
    [['pie', COMP_PIE], ['bici', COMP_BICI]].forEach(function (f) {
      var caja = $('tgc-comp-' + f[0]); if (!caja) return;
      if (caja.children.length !== f[1].length || clave !== compPintado) {
        caja.textContent = '';
        f[1].forEach(function (id) {
          var b = el('button', 'tgc-comp-op'); b.type = 'button'; b.dataset.comp = id;
          b.innerHTML = '<svg viewBox="-3 2 70 62" aria-hidden="true" focusable="false"><defs>' + pegatina('tgc-peg-' + id, 1.8) + '</defs><g class="tgc-comp-arte comp-' + id + '" filter="url(#tgc-peg-' + id + ')">' + COMP_ARTE[id](col) + '</g></svg>';
          b.appendChild(el('span', 'tgc-comp-nom', tx('cuerpoComp_' + id)));
          caja.appendChild(b);
        });
      }
      for (var i = 0; i < caja.children.length; i++) caja.children[i].setAttribute('aria-pressed', st.comp[f[0]] === caja.children[i].dataset.comp ? 'true' : 'false');
    });
    compPintado = clave;
    $('tgc-comp-bici-f').hidden = st.gr.indexOf('bici') < 0;
  }
  function elegirComp(id) {
    var m = COMP_PIE.indexOf(id) >= 0 ? 'pie' : COMP_BICI.indexOf(id) >= 0 ? 'bici' : null;
    if (!m || st.comp[m] === id) return;
    var antes = st.comp[m]; st.comp[m] = id;
    if (!guardar()) { st.comp[m] = antes; return; }
    renderComp(); ponerComp();
    if (compActual() === id) saltito($('tgc-isla-marca'));
  }
  function renderIsla(animar) {
    var km = kmGR(), caja = $('tgc-mapa');
    if (!islaSvg || !caja.contains(islaSvg)) { if (islaSvg) islaSvg.remove(); islaSvg = construirIsla(); caja.insertBefore(islaSvg, caja.firstChild); kmVisto = km; }
    islaSvg.setAttribute('aria-label', tx('cuerpoIslaMapaAria', { km: fmtN(km, 3) }));
    $('tgc-isla-esquema').hidden = islaOficial;
    ponerComp();
    var mk = $('tgc-isla-marca');
    if (animar && !reducido && Math.abs(km - kmVisto) > 0.05) {
      if (kmAnim) cancelAnimationFrame(kmAnim);
      mk.classList.add('anda');            /* (bloque 8) mientras avanza, el compañero anda, pedalea, nada o rema */
      var desde = kmVisto, t0 = null, paso = function (ts) {
        if (t0 === null) t0 = ts;
        var x = Math.min(1, (ts - t0) / 1400), y = 1 - Math.pow(1 - x, 3);
        ponerKm(desde + (km - desde) * y);
        if (x < 1) kmAnim = requestAnimationFrame(paso); else { kmAnim = null; mk.classList.remove('anda'); }
      };
      kmAnim = requestAnimationFrame(paso);
    } else { if (kmAnim) { cancelAnimationFrame(kmAnim); kmAnim = null; } mk.classList.remove('anda'); ponerKm(km); }
    $('tgc-isla-km').textContent = fmtN(km, 3);
    $('tgc-isla-de').textContent = tx('cuerpoIslaDe', { n: fmtN(GR131.total, 2) });
    $('tgc-tramo-hecho').style.width = Math.min(100, km / GR131.total * 100) + '%';
    var tramo = $('tgc-tramo');
    if (!tramo.querySelector('b')) GR131.paradas.slice(1).forEach(function (p) { var b = el('b'); b.style.left = (p.km / GR131.total * 100).toFixed(2) + '%'; b.dataset.km = p.km; tramo.appendChild(b); });
    tramo.querySelectorAll('b').forEach(function (b) { b.classList.toggle('pasada', km >= Number(b.dataset.km)); });
    var sig = null; GR131.paradas.forEach(function (p) { if (!sig && p.km > 0 && km < p.km) sig = p; });
    /* la cifra y su unidad, al metro y sin partirse en dos líneas («noch 11,875» arriba y «km.» abajo, en alemán a 390 px) */
    $('tgc-isla-sig').textContent = sig ? tx('cuerpoIslaSiguiente', { parada: sig.nombre, km: sinPartir(tx('medidaKm', { n: fmtN(km3(sig.km - km), 3) })) }) : tx('cuerpoIslaCruzada');
    $('tgc-isla-sub').textContent = tx('cuerpoIslaSub');
    $('tgc-isla-alt').textContent = tx('medidaM', { n: fmtN(TEIDE.alt, 0) });
    $('tgc-isla-km10').textContent = tx('medidaKm', { n: fmtN(10, 0) });
    $('tgc-isla-norte').textContent = tx('cuerpoIslaNorte');
    aclararEtiquetas();
    renderGr(); renderComp();
    /* «Las cifras»: de dónde sale el GR 131 del mapa; con el esquema, que lo es; con el trazado oficial, su fuente */
    $('tgc-cifras-isla').textContent = tx('cuerpoIslaFuente') + (/^zh/.test(lengua()) ? '' : ' ') + (islaOficial ? tx('cuerpoIslaTrazadoDe', { fuente: trazadoFuente }) : tx('cuerpoIslaEsquemaNota'));
    /* (bloque 8) de dónde sale el fondo del mapa, con la nota (o las notas) de la licencia del relieve palabra por palabra */
    $('tgc-cifras-mapa').textContent = tx('cuerpoCifrasMapa') + (/^zh/.test(lengua()) ? '“' + RELIEVE_NOTAS.join('”。“') + '”。'
      : ' «' + RELIEVE_NOTAS.join('». «') + '».');
  }

  /* ── «Senderos de la isla» (8-11-2026, bloque 8): los senderos de la guía (places[] de la app, categoría «senderismo»), por
     zonas, para marcar los que se hacen y llegar al 100 %. El nombre, la salida y la línea de cada uno son los de su ficha; lo
     que se marca lo apunta la persona y se queda en el aparato (st.senderos: el id y la fecha). ── */
  function senderos() {
    if (typeof places === 'undefined' || !Array.isArray(places)) return [];
    return places.filter(function (p) { return p && p.category === 'senderismo' && esId(p.id) && typeof p.name === 'string' && isFinite(p.lat) && isFinite(p.lng); });
  }
  /* la zona de cada sendero, por dónde sale: Anaga (el macizo del noreste), Teno (el del noroeste), Teide (a 10 km o menos de
     la cumbre) y, si no, el norte o el sur (al sur de 28,2°) */
  var ZONAS_SEND = ['anaga', 'teno', 'teide', 'norte', 'sur'];
  /* los estados que lleva una fila (los de «Antes de salir»; «abierto» no se enseña) */
  var ESTADO_SEND = { cerrado: 1, restringido: 1, solo_reserva: 1 };
  function zonaSendero(p) {
    if (p.lat >= 28.5 && p.lng >= -16.36) return 'anaga';
    if (p.lat >= 28.25 && p.lng <= -16.78) return 'teno';
    var dy = (p.lat - TEIDE.lat) * 111.32, dx = (p.lng - TEIDE.lon) * 111.32 * islaK;
    if (Math.sqrt(dx * dx + dy * dy) <= 10) return 'teide';
    return p.lat < 28.2 ? 'sur' : 'norte';
  }
  function tipoSendero(p) { return /\bGR-? ?131\b/.test(p.name) ? 'gr' : 'otro'; }
  function nombreZona(z) { return z === 'norte' ? tx('cuerpoSendNorte') : z === 'sur' ? tx('cuerpoSendSur') : { anaga: 'Anaga', teno: 'Teno', teide: TEIDE.nombre }[z]; }
  /* el porcentaje, hacia abajo: el 100 % solo con todos hechos */
  function fraccionSend(c) { return c.total ? Math.floor(c.hechos / c.total * 100) / 100 : 0; }
  function pc(f) { try { return new Intl.NumberFormat(locale(), { style: 'percent', maximumFractionDigits: 0 }).format(f); } catch (e) { return Math.round(f * 100) + ' %'; } }
  /* las piezas del porcentaje, con el signo aparte (y sin el espacio duro de delante) para pintarlo más pequeño */
  function pcPartes(f) {
    try { return new Intl.NumberFormat(locale(), { style: 'percent', maximumFractionDigits: 0 }).formatToParts(f).filter(function (p) { return p.type !== 'literal'; }).map(function (p) { return [p.value, p.type === 'percentSign']; }); }
    catch (e) { return [[String(Math.round(f * 100)), false], ['%', true]]; }
  }
  function cuentaSend() { var L = senderos(), h = 0; L.forEach(function (p) { if (st.senderos[p.id]) h++; }); return { total: L.length, hechos: h }; }
  var sendPintado = '';
  function renderSenderos() {
    var L = senderos(), c = cuentaSend(), f = fraccionSend(c), caja = $('tgc-send-lista'), clave = lengua() + '|' + L.map(function (p) { return p.id; }).join(',');
    $('tgc-send-sub').textContent = L.length ? tx('cuerpoSendSub', { n: fmtN(L.length, 0) }) : tx('cuerpoSendNoHay');
    $('tgc-send-cuenta').hidden = !L.length;
    var pcCaja = $('tgc-send-pc'); pcCaja.textContent = '';
    pcPartes(f).forEach(function (t) { pcCaja.appendChild(t[1] ? el('span', 'tgc-send-pcs', t[0]) : document.createTextNode(t[0])); });
    $('tgc-send-de').textContent = tx('cuerpoSendDe', { h: fmtN(c.hechos, 0), n: fmtN(c.total, 0) });
    $('tgc-send-hecho').style.width = (f * 100) + '%';
    if (clave !== sendPintado) {
      var abiertas = {}; caja.querySelectorAll('details[open]').forEach(function (d) { abiertas[d.dataset.zona] = true; });
      caja.textContent = '';
      ZONAS_SEND.forEach(function (z) {
        var de = L.filter(function (p) { return zonaSendero(p) === z; });
        if (!de.length) return;
        var det = el('details', 'tgc-send-zona'), su = el('summary'), zn = el('span', 'tgc-send-zn', nombreZona(z)), ul = el('ul', 'tgc-send-ul');
        det.dataset.zona = z; if (abiertas[z]) det.open = true;
        if (z !== 'norte' && z !== 'sur') zn.setAttribute('data-sin-traducir', 'nombre propio');
        su.appendChild(zn); su.appendChild(el('span', 'tgc-send-zc')); det.appendChild(su);
        de.forEach(function (p) {
          var li = el('li'), b = el('button', 'tgc-send-op'), txt = el('span', 'tgc-send-txt'), nom = el('span', 'tgc-send-nom', p.name), mk = el('span', 'tgc-send-marca');
          b.type = 'button'; b.dataset.id = p.id;
          nom.setAttribute('data-sin-traducir', 'nombre propio');
          txt.appendChild(nom); txt.appendChild(document.createTextNode(' ')); txt.appendChild(el('span', 'tgc-send-est')); txt.appendChild(el('span', 'tgc-send-meta')); b.appendChild(txt);
          mk.setAttribute('aria-hidden', 'true'); mk.innerHTML = MARCA_SI; b.appendChild(mk);
          li.appendChild(b); ul.appendChild(li);
        });
        det.appendChild(ul); caja.appendChild(det);
      });
      sendPintado = clave;
    }
    var porId = {}; L.forEach(function (p) { porId[p.id] = p; });
    caja.querySelectorAll('.tgc-send-op').forEach(function (b) {
      var p = porId[b.dataset.id], fh = st.senderos[b.dataset.id], meta = b.querySelector('.tgc-send-meta'), l = lengua(), cat = p && p.cat && (p.cat[l] || p.cat.es) || '';
      /* (11-12-2026) el estado de la ficha, si lo tiene: «cerrado», «restringido» o «solo_reserva», con las palabras de
         «Antes de salir». Jerome: «B que después se abren y no lo sabemos». El sendero sigue en la lista y cuenta para
         el 100 %; cuando su ficha deja de tener estado (o pasa a «abierto»), la pastilla se va sola */
      var est = b.querySelector('.tgc-send-est'), e = p && ESTADO_SEND[p.estado] ? p.estado : '';
      est.hidden = !e; est.className = 'tgc-send-est' + (e ? ' tgc-send-est-' + e : ''); est.textContent = e ? tx('cuerpoSendEst_' + e) : '';
      b.setAttribute('aria-pressed', fh ? 'true' : 'false');
      meta.textContent = fh ? tx('cuerpoSendHecho', { fecha: fmtFecha(fh) }) : cat;
      /* la línea de la ficha, si aún no ha llegado su traducción, sale en castellano, como en el resto de la app */
      if (!fh && l !== 'es' && p && p.cat && !p.cat[l]) meta.setAttribute('data-sin-traducir', 'ficha de la guía'); else meta.removeAttribute('data-sin-traducir');
    });
    caja.querySelectorAll('details').forEach(function (d) {
      var de = L.filter(function (p) { return zonaSendero(p) === d.dataset.zona; }), h = de.filter(function (p) { return st.senderos[p.id]; }).length;
      d.querySelector('.tgc-send-zc').textContent = tx('cuerpoSendZonaDe', { h: fmtN(h, 0), n: fmtN(de.length, 0) });
      d.classList.toggle('completa', h === de.length);
    });
    if (islaSvg) islaSvg.querySelectorAll('.tgc-isla-sendero').forEach(function (g) { g.classList.toggle('hecho', !!st.senderos[g.getAttribute('data-id')]); });
    $('tgc-cifras-send').textContent = tx('cuerpoCifrasSend', { n: fmtN(L.length, 0) });
  }
  function marcarSendero(id) {
    var L = senderos(), p = null;
    for (var i = 0; i < L.length; i++) { if (L[i].id === id) { p = L[i]; break; } }
    if (!p) return;
    var antes = cuentaSend(), viejo = st.senderos[id];
    if (viejo) delete st.senderos[id]; else st.senderos[id] = hoy();
    if (!guardar()) { if (viejo) st.senderos[id] = viejo; else delete st.senderos[id]; return; }
    renderSenderos();
    if (!viejo) celebrarSend(antes, cuentaSend(), p);
  }
  /* las celebraciones: el primero, cada cuarto (25, 50 y 75 %) y el 100 % */
  function celebrarSend(a, b, p) {
    if (!b.total || window.TG_CUERPO_SIN_FIESTA) return;
    var cuarto = function (c) { return Math.floor(c.hechos / c.total * 4); }, it = null;
    if (b.hechos === b.total) it = { titulo: tx('cuerpoSendTodo'), texto: tx('cuerpoSendTodoT', { n: fmtN(b.total, 0), pc: pc(1) }), f: 1 };
    else if (a.hechos === 0) it = { titulo: tx('cuerpoSendPrimero'), texto: tx('cuerpoSendPrimeroT', { nombre: p.name, n: fmtN(b.total, 0) }), f: b.hechos / b.total };
    else if (cuarto(b) > cuarto(a)) it = { titulo: tx('cuerpoSendHito', { pc: pc(cuarto(b) / 4) }), texto: tx('cuerpoSendHitoT', { h: fmtN(b.hechos, 0), n: fmtN(b.total, 0) }), f: cuarto(b) / 4 };
    if (!it) return;
    var r = 44, cir = 2 * Math.PI * r;
    celebrar({ titulo: it.titulo, texto: it.texto, arte: '<svg class="tgc-send-arte" viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
      '<circle cx="60" cy="60" r="' + r + '" fill="none" stroke="var(--verde-f)" stroke-width="10"/>' +
      '<circle cx="60" cy="60" r="' + r + '" fill="none" stroke="var(--verde)" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + (cir * it.f).toFixed(1) + ' ' + cir.toFixed(1) + '" transform="rotate(-90 60 60)"/>' +
      '<path d="M33 78 l17-27 10 13 8-10 19 24z" fill="var(--verde)"/><path d="M50 51 l4.6 7.2 h-9.2z" fill="#fff" fill-opacity=".85"/>' +
      '<path d="M44 84 q16 -8 32 0" fill="none" stroke="var(--gr-rojo)" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5 4"/></svg>' });
  }
  /* desde un punto del mapa: abre su zona y lleva a su fila */
  function irASendero(id) {
    var b = document.querySelector('#tgc-send-lista .tgc-send-op[data-id="' + id + '"]'); if (!b) return;
    var d = b.closest('details'); if (d) d.open = true;
    try { b.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'center' }); } catch (e) {}
    try { b.focus({ preventScroll: true }); } catch (e) {}
    b.classList.remove('destaca'); void b.offsetWidth; b.classList.add('destaca');
  }
  /* (6-11-2026, bloque 2) cada grupo, un botón grande de la rejilla: el nombre, el color de su nivel con
     las series de 7 días y la última vez. Lo mismo que el dibujo, para quien prefiera tocar aquí */
  function renderLista(R) {
    var ul = $('tgc-lista'); ul.textContent = '';
    var pr = prioActual();
    GRUPOS.forEach(function (g, i) {
      var li = el('li'), b = el('button', 'tgc-fila' + (R.series[g] ? ' con' : '') + (pr.indexOf(g) >= 0 ? ' prio' : ''));
      b.type = 'button'; b.dataset.g = g;
      b.style.animationDelay = (i * 30) + 'ms';
      /* los espacios entre las piezas no se ven (la celda es una rejilla), pero el nombre accesible queda «Pecho, 8 series, hoy» */
      var nom = el('span', 'tgc-fila-nom', nombre(g));
      /* los prioritarios del deporte elegido llevan su marca (la misma línea discontinua que el personaje) */
      if (pr.indexOf(g) >= 0) { nom.appendChild(document.createTextNode(' ')); nom.appendChild(el('span', 'tgc-fila-prio', tx('cuerpoDepPrioTag'))); }
      b.appendChild(nom);
      b.appendChild(document.createTextNode(' '));
      var dato = el('span', 'tgc-fila-dato'), punto = el('i', 'tgc-nivel n' + R.niveles[g]);
      punto.setAttribute('aria-hidden', 'true');
      dato.appendChild(punto);
      dato.appendChild(el('span', 'tgc-fila-n', tx('cuerpoNSeries', { n: R.series[g] })));
      b.appendChild(dato);
      b.appendChild(document.createTextNode(' '));
      b.appendChild(el('span', 'tgc-fila-cuando', cuando(R.ultima[g])));
      li.appendChild(b); ul.appendChild(li);
    });
    if (todoBuscar) filtrarGrupos();
  }

  /* ── modo «Aspecto»: el editor ── */
  var SECCIONES = [
    ['cuerpoSecCuerpo', ['fig', 'comp', 'piel']],
    ['cuerpoSecCara', ['pelo', 'peloColor', 'barba', 'cabeza']],
    ['cuerpoSecRopa', ['arriba', 'arribaColor', 'abajo', 'abajoColor', 'calzado', 'calzadoColor']],
    ['cuerpoSecAyudas', ['gafas', 'audifono', 'protesis']]
  ];
  var PREFIJO = { fig: 'cuerpoFig_', comp: 'cuerpoComp_', pelo: 'cuerpoPelo_', barba: 'cuerpoBarba_', cabeza: 'cuerpoCabeza_', gafas: 'cuerpoGafas_',
                  audifono: 'cuerpoAudif_', protesis: 'cuerpoProt_', arriba: 'cuerpoArriba_', abajo: 'cuerpoAbajo_', calzado: 'cuerpoCalzado_' };
  var PALETA = { piel: F.PIEL, peloColor: F.PELO_COLOR, arribaColor: F.ROPA_COLOR, abajoColor: F.ROPA_COLOR, calzadoColor: F.ROPA_COLOR };
  function nombreColor(k, i) {
    if (k === 'piel') return i >= 10 ? tx('cuerpoPielNoRealista') : tx('cuerpoPielTono', { n: i + 1 });
    return tx((k === 'peloColor' ? 'cuerpoPeloC_' : 'cuerpoColor_') + i);
  }
  function renderEditor() {
    var caja = $('tgc-opciones'); caja.textContent = '';
    /* con el personaje en 3D, lo que el 3D aún no tiene (y con qué sale); se enseña cuando el 3D está */
    var av = el('p', 'tgc-ayuda tgc-aviso-3d', tx('cuerpoAviso3D')); av.id = 'tgc-aviso-3d'; av.hidden = !en3d();
    caja.appendChild(av);
    SECCIONES.forEach(function (sec) {
      var s = el('section', 'tgc-sec');
      s.appendChild(el('h3', '', tx(sec[0])));
      sec[1].forEach(function (k) {
        var fs = el('fieldset', 'tgc-op'); fs.id = 'tgc-op-' + k;
        fs.appendChild(el('legend', '', tx('cuerpoOp_' + k)));
        var fila = el('div', PALETA[k] ? 'tgc-colores' : 'tgc-chips');
        var valores = PALETA[k] ? PALETA[k].map(function (c, i) { return i; }) : F.OPC[k];
        valores.forEach(function (v) {
          var lab = el('label', PALETA[k] ? 'tgc-color' : 'tgc-chip'), inp = el('input');
          inp.type = 'radio'; inp.name = 'tgc-' + k; inp.value = String(v); inp.id = 'tgc-' + k + '-' + v;
          inp.checked = st.aspecto[k] === v;
          lab.appendChild(inp);
          var cara = el('span');
          if (PALETA[k]) { cara.style.background = PALETA[k][v]; inp.setAttribute('aria-label', nombreColor(k, v)); lab.title = nombreColor(k, v); }
          else cara.textContent = tx(PREFIJO[k] + v);
          lab.appendChild(cara);
          fila.appendChild(lab);
        });
        fs.appendChild(fila);
        if (k === 'piel') fs.appendChild(el('p', 'tgc-ayuda', tx('cuerpoPielAyuda')));
        s.appendChild(fs);
      });
      caja.appendChild(s);
    });
    dependientes();
  }
  /* el color de arriba no pinta nada sin camiseta (salvo la gorra o el pañuelo, que lo toman), ni el del calzado descalzo */
  function dependientes() {
    var a = st.aspecto, c1 = $('tgc-op-arribaColor'), c2 = $('tgc-op-calzadoColor');
    if (c1) c1.hidden = a.arriba === 'sin' && a.cabeza === 'no';
    if (c2) c2.hidden = a.calzado === 'descalzo';
  }
  function cambiarAspecto(k, v) {
    var a = Object.assign({}, st.aspecto);
    a[k] = PALETA[k] || k === 'comp' ? Number(v) : v;
    st.aspecto = F.normaliza(a);
    guardar(); dependientes(); renderFigura();
  }
  function azar() {
    function uno(xs) { return xs[Math.floor(Math.random() * xs.length)]; }
    function n(k) { return Math.floor(Math.random() * PALETA[k].length); }
    var a = Object.assign({}, st.aspecto);
    a.fig = uno(F.OPC.fig); a.comp = uno(F.OPC.comp); a.piel = n('piel');
    a.pelo = uno(F.OPC.pelo); a.peloColor = Math.random() < 0.85 ? Math.floor(Math.random() * 8) : n('peloColor');
    a.barba = Math.random() < 0.6 ? 'no' : uno(F.OPC.barba); a.cabeza = Math.random() < 0.75 ? 'no' : uno(F.OPC.cabeza);
    a.arriba = uno(F.OPC.arriba); a.arribaColor = n('arribaColor'); a.abajo = uno(F.OPC.abajo); a.abajoColor = n('abajoColor');
    a.calzado = Math.random() < 0.8 ? 'zapatillas' : uno(F.OPC.calzado); a.calzadoColor = n('calzadoColor');
    /* las gafas, el audífono y la prótesis son de la persona: el azar no los toca */
    st.aspecto = F.normaliza(a);
    guardar(); renderEditor(); renderFigura();
  }

  /* ── la hoja de un grupo ── */
  /* la vista en que mejor se ve cada grupo: al abrirla desde la rejilla, el dibujo se pone de ese lado */
  var VISTA_GRUPO = { pecho: 'frente', dorsal: 'espalda', espalda_alta: 'espalda', hombros: 'frente', biceps: 'frente', triceps: 'espalda',
                      antebrazo: 'frente', core: 'frente', gluteos: 'espalda', cuadriceps: 'frente', isquios: 'espalda', pantorrilla: 'espalda' };
  /* las series del grupo en el día elegido (hoy o ayer): lo que «−» puede quitar */
  function seriesDelDia(g) {
    var d = anotarDia === 'ayer' ? sumar(hoy(), -1) : hoy(), n = 0;
    st.series.forEach(function (x) { if (x.g === g && x.d === d && !x.est) n += x.n; });      /* (nota 146) los estiramientos, no */
    return n;
  }
  /* (nota 168) el título de una hoja, entero: una palabra muy larga («Sprunggelenkmobilisation») ensanchaba la hoja y dejaba la ✕ fuera del
     móvil (a 320 px, con 674 de los 10.538 nombres de ejercicio; a 390, con 25). Baja de letra; si ni así cabe entre los dos botones, pasa a
     su propia fila, debajo de ellos; y solo si tampoco cabe ahí se parte, por la sílaba */
  function encajarTitulo() {
    var h = Array.prototype.filter.call($('tgc-hoja').querySelectorAll('.tgc-pag:not([hidden]) .tgc-hoja-cab h2'), function (n) { return n.clientWidth; })[0]; if (!h) return;
    var cab = h.parentNode, sobra = function () { return h.scrollWidth > h.clientWidth + 1; };
    var baja = function (l) { h.style.fontSize = ''; var px = parseFloat(getComputedStyle(h).fontSize); l.forEach(function (f) { if (sobra()) h.style.fontSize = (px * f).toFixed(1) + 'px'; }); };
    cab.classList.remove('dos', 'parte'); baja([.9, .8]);
    if (sobra()) { cab.classList.add('dos'); baja([.9, .8, .7]); }
    if (sobra()) cab.classList.add('parte');
  }
  function renderHoja() {
    var g = grupoAbierto; if (!g) return;
    var R = resumen(), n = R.series[g];
    $('tgc-hoja-nivel').className = 'tgc-nivel n' + R.niveles[g];
    $('tgc-hoja-tit').textContent = nombre(g); encajarTitulo();
    $('tgc-hoja-desc').textContent = tx('cuerpoD_' + g);
    $('tgc-hoja-latin').textContent = LATIN[g];
    /* el marcador: las series de 7 días, el nombre de su nivel y diez puntos (la referencia del ACSM) */
    $('tgc-h-series').textContent = String(n);
    $('tgc-h-nivel').textContent = tx('cuerpoNivel' + R.niveles[g]);
    var diez = $('tgc-diez'); diez.textContent = '';
    for (var i = 0; i < 10; i++) diez.appendChild(el('i', i < n ? 'si n' + R.niveles[g] : ''));
    if (n > 10) diez.appendChild(el('span', 'mas', '+' + (n - 10)));
    $('tgc-h-dias').textContent = R.dias[g] + '/7';
    $('tgc-h-ultima').textContent = cuando(R.ultima[g]);
    $('tgc-menos').disabled = seriesDelDia(g) < 1;
    $('tgc-hoy').setAttribute('aria-pressed', anotarDia === 'hoy' ? 'true' : 'false');
    $('tgc-ayer').setAttribute('aria-pressed', anotarDia === 'ayer' ? 'true' : 'false');
    aparcarCorr();
    var ul = $('tgc-hist'); ul.textContent = '';
    var mias = st.series.map(function (x, i) { return { x: x, i: i }; }).filter(function (o) { return o.x.g === g; })
      .sort(function (a, b) { return a.x.d === b.x.d ? b.x.t - a.x.t || b.i - a.i : (a.x.d < b.x.d ? 1 : -1); });
    /* (27-12-2026) las seis últimas y, con «Ver anteriores», más: lo de antes también se puede corregir o borrar. La que se está corrigiendo,
       siempre a la vista */
    if (corrige) histN = Math.max(histN, mias.map(function (o) { return o.x; }).indexOf(corrige.x) + 1);
    $('tgc-hist-mas').hidden = mias.length <= histN;
    mias.slice(0, histN).forEach(function (o) {
      var li = el('li', 'tgc-hist-fila con-lapiz' + (o.x === recien ? ' corregida' : '')), series = textoEntrada(o.x), f = fmtFecha(o.x.d);
      var txt = el('span', 'tgc-hist-n', series);
      /* si se anotó desde la ficha de un ejercicio, su nombre (cuando los ejercicios ya están cargados) */
      if (o.x.e && EJ && EJ.porId[o.x.e]) txt.appendChild(el('span', 'tgc-hist-ej', nombreEj(o.x.e)));
      li.appendChild(txt);
      li.appendChild(el('span', 'tgc-hist-f', f));
      var bot = el('span', 'tgc-hist-bot'), ed = el('button', 'tgc-hist-ed'); ed.type = 'button'; ed.dataset.i = String(o.i);
      ed.appendChild($('tgc-ej-corregir').querySelector('svg').cloneNode(true));
      ed.setAttribute('aria-label', tx('cuerpoCorregirEntrada', { series: series, fecha: f })); ed.setAttribute('aria-expanded', 'false');
      bot.appendChild(ed);
      var b = el('button', 'tgc-hist-x', '×'); b.type = 'button'; b.dataset.i = String(o.i);
      b.setAttribute('aria-label', tx('cuerpoBorrarEntrada', { series: series, fecha: f }));
      bot.appendChild(b); li.appendChild(bot); ul.appendChild(li);
    });
    $('tgc-hist-nada').hidden = mias.length > 0;
    renderEjLista();
    if (ejAbierto) renderEj(); else renderCorr();
  }
  /* el paso de «Anotar series» de la ficha de un ejercicio (prefijo tgc-ej) */
  function pintarPaso(pre) {
    $(pre + '-n').value = String(anotarN);
    $(pre + '-menos').disabled = anotarN <= 1;
    $(pre + '-mas').disabled = anotarN >= MAX_N;
    $(pre + '-hoy').setAttribute('aria-pressed', anotarDia === 'hoy' ? 'true' : 'false');
    $(pre + '-ayer').setAttribute('aria-pressed', anotarDia === 'ayer' ? 'true' : 'false');
  }

  /* ══ (#120, 12-11-2026) «¿Qué entreno hoy?» (Jérôme: «A y B si»: cada grupo dos veces por semana, la segunda
     cuando ya hizo todos una vez, y nunca antes de 48 horas) ══
     Con lo anotado en este dispositivo y reglas que la app ya cita con su fuente (en «Preguntar»):
     - un grupo trabajado hoy o ayer descansa (el ACSM, 2011: al menos 48 horas entre sesiones del mismo grupo);
     - primero, los grupos sin series en los últimos 7 días («faltan»);
     - cuando ya están todos, los que llevan un solo día en esos 7 («segunda»: la OMS y el ACSM, al menos 2 días por
       semana cada grupo principal);
     - si lo que queda descansa, «descanso»; si todos llevan 2 días o más, «todos»; sin nada anotado, «nada»: un primer
       día de cuerpo completo, con los seis grupos que nombra la respuesta del asistente y los ejercicios de nivel inicial.
     Delante, los prioritarios de su deporte; luego, el que hace más que no trabaja. Ni series ni repeticiones
     recomendadas: eso llegará con el bloque de Jérôme, con sus fuentes */
  var PLAN_NADA = ['pecho', 'dorsal', 'hombros', 'core', 'cuadriceps', 'isquios'];
  var planAbierto = false, planUltimo = null, matTocado = false;
  function planHoy(R, prio) {
    R = R || resumen(); prio = prio || [];
    /* (nota 146) solo con estiramientos anotados, como sin nada: el primer día */
    if (!st.series.some(function (x) { return !x.est; })) return { caso: 'nada', grupos: PLAN_NADA.slice(), descansan: [] };
    var ayer = sumar(hoy(), -1);
    function descansa(g) { return !!R.ultima[g] && R.ultima[g] >= ayer; }
    function orden(a, b) {
      var pa = prio.indexOf(a) >= 0 ? 0 : 1, pb = prio.indexOf(b) >= 0 ? 0 : 1;
      if (pa !== pb) return pa - pb;
      var ua = R.ultima[a] || '', ub = R.ultima[b] || '';
      if (ua !== ub) return ua < ub ? -1 : 1;
      return GRUPOS.indexOf(a) - GRUPOS.indexOf(b);
    }
    var desc = GRUPOS.filter(descansa);
    var faltan = GRUPOS.filter(function (g) { return !R.dias[g]; }).sort(orden);
    if (faltan.length) return { caso: 'faltan', grupos: faltan, descansan: desc };
    var segunda = GRUPOS.filter(function (g) { return R.dias[g] === 1 && !descansa(g); }).sort(orden);
    if (segunda.length) return { caso: 'segunda', grupos: segunda, descansan: desc };
    /* lo que queda para la segunda vez (un día en 7) y descansa; si no queda nada, todos llevan dos días o más */
    var quedan = GRUPOS.filter(function (g) { return R.dias[g] === 1; });
    return { caso: quedan.length ? 'descanso' : 'todos', grupos: [], descansan: desc, quedan: quedan };
  }
  /* si un ejercicio se puede hacer en ese sitio: en casa, con lo que marcó (y sin material o con la pared); en los
     demás, el entorno del catálogo */
  function ejDeSitio(x, sitio) {
    if (!sitio || sitio === 'todos') return true;
    if (sitio === 'casa') return puedeEnCasa(x.m) && !x.loco;
    return x.en.indexOf(sitio) >= 0;
  }
  function puedeEnCasa(ms) { return ms.every(function (m) { return m === 'ninguno' || m === 'pared' || st.material.indexOf(m) >= 0; }); }
  function nEjSitio(g, sitio, nivel) {
    if (!EJ) return null;
    return EJ.lista.filter(function (x) { return x.g.indexOf(g) >= 0 && ejDeSitio(x, sitio) && (!nivel || x.n === nivel); }).length;
  }
  function renderPlan(R) {
    if (!$('tgc-plan')) return;
    R = R || resumen();
    var prio = prioActual(), P = planHoy(R, prio); planUltimo = P;
    /* (nota 34) con el sitio y el nivel elegidos, la sesión de la rutina (sus datos se piden la primera vez) */
    if (!RUT && !rutCarga && !rutError && st.sitio && nivelRut()) cargarRutinas().then(function () { renderPlan(); }, function () {});
    var SH = sesionDatos();
    var hay = P.grupos.length > 0;
    $('tgc-plan-btn').setAttribute('aria-expanded', planAbierto ? 'true' : 'false');
    $('tgc-plan-resumen').textContent = SH ? (SH.descanso ? tx('cuerpoPlanResDescanso') : tx('cuerpoPlanPara', { lista: SH.nombre }))
      : (hay ? tx('cuerpoPlanPara', { lista: lista(P.grupos.map(nombre)) }) : tx('cuerpoPlanResDescanso'));
    /* (nota 40) con «Estiramientos» elegido, eso y la zona */
    if (planQue === 'estirar' && st.sitio) $('tgc-plan-resumen').textContent = tx('cuerpoPlanPara', { lista: tx('cuerpoPlanQue_estirar') + ' · ' + estZonaNombre() });
    $('tgc-plan-cuerpo').hidden = !planAbierto;
    if (!planAbierto) return;
    var sit = $('tgc-plan-sitios'); sit.textContent = '';
    SITIOS.forEach(function (v) {
      var b = el('button', '', tx(v === 'casa' ? 'cuerpoSitio_casa' : 'cuerpoEnt_' + v)); b.type = 'button'; b.dataset.sitio = v;
      b.setAttribute('aria-pressed', st.sitio === v ? 'true' : 'false'); sit.appendChild(b);
    });
    var casa = st.sitio === 'casa', mats = $('tgc-plan-mats'), det = $('tgc-plan-mat');
    det.hidden = !casa; mats.textContent = '';
    /* plegado si ya marcó algo (se ve lo marcado en la línea de debajo); abierto si no hay nada y (nota 37) mientras no
       ha revisado lo marcado de entrada. Si la persona lo abre o lo cierra, se queda como lo dejó */
    if (casa && !matTocado) det.open = !st.material.length || !st.matRev;
    var sel = $('tgc-plan-mat-sel');
    sel.textContent = st.material.map(function (m) { return tx('cuerpoMat_' + m); }).join(/^zh/.test(lengua()) ? '、' : ', ');
    sel.hidden = !st.material.length;
    if (casa) MAT_CASA.forEach(function (m) {
      var b = el('button', '', tx('cuerpoMat_' + m)); b.type = 'button'; b.dataset.mat = m;
      b.setAttribute('aria-pressed', st.material.indexOf(m) >= 0 ? 'true' : 'false'); mats.appendChild(b);
    });
    /* (nota 40) tras el sitio, qué hacer hoy: fuerza (las rutinas) o estiramientos; no se guarda */
    var qf = $('tgc-plan-que-f'), qs = $('tgc-plan-que');
    qf.hidden = !st.sitio; qs.textContent = '';
    ['fuerza', 'estirar'].forEach(function (v) {
      var b = el('button', '', tx(v === 'fuerza' ? 'cuerpoTipo_fuerza' : 'cuerpoPlanQue_estirar')); b.type = 'button'; b.dataset.que = v;
      b.setAttribute('aria-pressed', planQue === v ? 'true' : 'false'); qs.appendChild(b);
    });
    /* (nota 34) el nivel, después del sitio; «A tope», solo a mayores de edad. Para menores, la respuesta de la NSCA
       sobre jóvenes; desde los 65, la de mayores (no llegar al fallo) */
    var nf = $('tgc-plan-nivel-f'), nv = $('tgc-plan-niveles'), ad = adulto(), em = edadMax(), ed = $('tgc-plan-edad');
    nf.hidden = !st.sitio || planQue === 'estirar'; nv.textContent = '';
    NIVELES_RUT.forEach(function (n) {
      if (n === 4 && !ad) return;
      var b = el('button', '', nombreNivel(n)); b.type = 'button'; b.dataset.nivel = String(n);
      b.setAttribute('aria-pressed', nivelRut() === n ? 'true' : 'false'); nv.appendChild(b);
    });
    ed.dataset.preg = !ad ? 'adolescentes-pesas' : (em !== null && em >= 65 ? 'mayores-ejercicio' : '');
    ed.textContent = !ad ? tx('cuerpoRutMenores') : (ed.dataset.preg ? tx('cuerpoRutMayores', { tope: tx('cuerpoNivelTope') }) : '');
    ed.hidden = nf.hidden || !ed.dataset.preg;
    /* (nota 40) con «Estiramientos»: su lista, en lugar de la sesión y del plan por grupos */
    var conEst = planQue === 'estirar' && !!st.sitio;
    $('tgc-est').hidden = true; $('tgc-plan-porque').hidden = conEst;
    if (conEst) {
      if (!EST && !estCarga && !estError) cargarEstiramientos().then(function () { if (planAbierto) renderPlan(); }, function () { if (planAbierto) renderPlan(); });
      if ((!EJ || !EJ_TX[lengua()]) && !ejCarga && !ejError) cargarEjercicios().then(function () { if (planAbierto) renderPlan(); }, function () { if (planAbierto) renderPlan(); });
      $('tgc-ses').hidden = true;
      $('tgc-plan-lista').textContent = ''; $('tgc-plan-lista').hidden = true; $('tgc-plan-descansan').hidden = true;
      var fallo = estError || (ejError && !EJ);
      $('tgc-plan-tit').hidden = true; $('tgc-plan-txt').hidden = !fallo; $('tgc-plan-txt').textContent = fallo ? tx('cuerpoErrorEj') : '';
      if (!fallo && EST && EJ) { $('tgc-est').hidden = false; renderEst(); }
      return;
    }
    /* la sesión de hoy, con los nombres de los ejercicios ya cargados; si todo lo de la sesión descansa, «Hoy, descanso»
       con las frases de siempre; sin nivel (o sin las rutinas), el plan por grupos */
    /* sin el catálogo (no llegó), el plan por grupos de siempre en lugar de una tarjeta vacía */
    var modoSes = SH ? (SH.descanso ? 'descanso' : (EJ ? 'sesion' : (ejError ? '' : 'cargando'))) : '';
    /* los nombres de los ejercicios, en el idioma de la app: se piden si aún no han llegado (también al cambiar de idioma) */
    if ((modoSes === 'sesion' || modoSes === 'cargando') && (!EJ || !EJ_TX[lengua()]) && !ejCarga) cargarEjercicios().then(function () { if (planAbierto) renderPlan(); }, function () {});
    $('tgc-ses').hidden = modoSes !== 'sesion';
    if (modoSes === 'sesion') renderSesion(SH);
    $('tgc-plan-tit').hidden = $('tgc-plan-txt').hidden = modoSes === 'sesion' || modoSes === 'cargando';
    if (modoSes) {
      $('tgc-plan-tit').textContent = modoSes === 'descanso' ? tx('cuerpoPlanDescansoTit') : '';
      $('tgc-plan-txt').textContent = modoSes !== 'descanso' ? '' : (SH.semana ? tx('cuerpoRutSemana') : tx('cuerpoPlanTxtDescanso') + ' ' + tx('cuerpoPlanSuave'));
      $('tgc-plan-lista').textContent = ''; $('tgc-plan-lista').hidden = true;
      var dd = $('tgc-plan-descansan');
      dd.hidden = modoSes !== 'descanso' || !P.descansan.length;
      dd.textContent = dd.hidden ? '' : tx('cuerpoPlanDescansan', { lista: lista(P.descansan.map(nombre)) }) + ' ' + tx('cuerpoPlan48');
      return;
    }
    $('tgc-plan-tit').textContent = tx(hay ? 'cuerpoPlanLeTocan' : 'cuerpoPlanDescansoTit');
    var txt = [];
    if (P.caso === 'nada') txt.push(tx('cuerpoPlanTxtNada'));
    else if (P.caso === 'faltan') { txt.push(tx('cuerpoPlanTxtFaltan')); if (P.grupos.some(function (g) { return prio.indexOf(g) >= 0; })) txt.push(tx('cuerpoPlanTxtDeporte')); }
    else if (P.caso === 'segunda') { txt.push(tx('cuerpoPlanTxtSegunda')); txt.push(tx('cuerpoPlanOms')); }
    else { txt.push(tx(P.caso === 'descanso' ? 'cuerpoPlanTxtDescanso' : 'cuerpoPlanTxtTodos')); txt.push(tx('cuerpoPlanSuave')); }
    $('tgc-plan-txt').textContent = txt.join(' ');
    var ul = $('tgc-plan-lista'); ul.textContent = ''; ul.hidden = !hay;
    P.grupos.forEach(function (g) {
      var li = el('li'), b = el('button', 'tgc-plan-g' + (prio.indexOf(g) >= 0 ? ' prio' : '')); b.type = 'button'; b.dataset.g = g;
      var nom = el('span', 'tgc-plan-g-nom', nombre(g));
      if (prio.indexOf(g) >= 0) { nom.appendChild(document.createTextNode(' ')); nom.appendChild(el('span', 'tgc-fila-prio', tx('cuerpoDepPrioTag'))); }
      b.appendChild(nom); b.appendChild(document.createTextNode(' '));
      var meta = el('span', 'tgc-plan-g-meta'), n = nEjSitio(g, st.sitio, P.caso === 'nada' ? 1 : 0);
      if (n !== null) { meta.appendChild(el('span', n ? 'n' : 'n sin', n ? tx('cuerpoNEjercicios', { n: n }) : tx('cuerpoPlanSinEj'))); meta.appendChild(document.createTextNode(' ')); }
      meta.appendChild(el('span', '', cuando(R.ultima[g])));
      b.appendChild(meta);
      li.appendChild(b); ul.appendChild(li);
    });
    var dsc = $('tgc-plan-descansan');
    dsc.hidden = !P.descansan.length;
    dsc.textContent = dsc.hidden ? '' : tx('cuerpoPlanDescansan', { lista: lista(P.descansan.map(nombre)) }) + ' ' + tx('cuerpoPlan48');
  }

  /* ══ (nota 34, 12-11-2026) Las rutinas en «¿Qué entreno hoy?» (Jérôme: «Se lo pasas a Claude Code y él lo monta»;
     «3 si», «4 si»; «Si todo en verde sube») ══
     datos/rutinas.json (se pide al usarse, como los ejercicios): 68 sesiones, para 4 sitios y 4 niveles (Inicial,
     Intermedio, Avanzado y «A tope»), con la pauta de cada ejercicio (series; repeticiones o segundos; descanso), hasta
     3 alternativas y las fuentes de cada cifra, con lo leído; y, de cada ejercicio, sus grupos y su material (del
     catálogo). Se comprueba todo al leerlo: una sesión que no cuadra no se usa.
     - El nivel se elige una vez y se guarda (st.nivel). «A tope» no se ofrece a menores de 18 (el año de nacimiento del
       perfil, la menor edad posible, adulto()).
     - La sesión de hoy: la siguiente a la última hecha (el día más reciente con algún ejercicio suyo anotado, el
       principal o una alternativa), en el orden de las letras; si ese día es hoy, la misma. Un ejercicio cuyo grupo se
       trabajó hoy o ayer lleva «Hoy no» (las 48 horas del ACSM, 2011), y lo de ayer también con la sesión empezada; si no
       queda ninguno, «Hoy, descanso».
     - En casa, el ejercicio de la sesión o, si no se puede con lo marcado, su primera alternativa que sí; y si no se
       puede ninguno, no sale (nota 42).
     - Fuera, si la sesión pide banda elástica, un botón lleva a la de calistenia del mismo nivel (la nota 34). */
  var NIVELES_RUT = [1, 2, 3, 4];
  var IDIOMAS_RUT = ['es', 'en', 'fr', 'de', 'it', 'nl', 'zh', 'zht', 'bg', 'pl', 'ro'];
  var RUT = null, rutCarga = null, rutError = false;
  function txL(o) { if (!o || typeof o !== 'object') return ''; var v = o[lengua()]; return typeof v === 'string' && v ? v : (typeof o.es === 'string' ? o.es : ''); }
  function parRut(v, min, max) {
    return Array.isArray(v) && v.length === 2 && v.every(function (n) { return typeof n === 'number' && Math.floor(n) === n && n >= min && n <= max; }) && v[0] <= v[1] ? [v[0], v[1]] : null;
  }
  function textosRut(o) {
    if (!o || typeof o !== 'object') return null;
    var r = {};
    return IDIOMAS_RUT.every(function (l) { var t = o[l]; if (typeof t === 'string' && t && t.length <= 600) { r[l] = t; return true; } return false; }) ? r : null;
  }
  function indexarRut(d) {
    if (!d || typeof d !== 'object' || d.v !== 1 || !d.f || typeof d.f !== 'object' || !d.p || typeof d.p !== 'object' || !Array.isArray(d.s) ||
        !d.h || typeof d.h !== 'object' || !d.x || typeof d.x !== 'object') return null;
    /* mapas sin prototipo: un id como «constructor» no encuentra nada que no esté en los datos */
    var f = Object.create(null), p = Object.create(null), x = Object.create(null), s = [], h = Object.create(null);
    Object.keys(d.f).forEach(function (k) {
      var q = d.f[k];
      if (!esId(k) || !q || typeof q.c !== 'string' || !q.c || q.c.length > 80 || typeof q.u !== 'string' || q.u.length > 400 || !/^https:\/\/[^\s"'<>]+$/.test(q.u) ||
          typeof q.l !== 'string' || !q.l || q.l.length > 4000) return;
      f[k] = { c: q.c, u: q.u, l: q.l };
    });
    var claves = function (fs) { return Array.isArray(fs) && fs.length > 0 && fs.length <= 8 && fs.every(function (k) { return typeof k === 'string' && f[k]; }) ? fs.slice() : null; };
    Object.keys(d.p).forEach(function (k) {
      var q = d.p[k]; if (!esId(k) || !q || typeof q !== 'object') return;
      var y = { s: parRut(q.s, 1, 10), r: q.r == null ? null : parRut(q.r, 1, 100), t: q.t == null ? null : parRut(q.t, 1, 600),
                d: q.d == null ? null : parRut(q.d, 1, 600), f: claves(q.f), x: q.x == null ? null : textosRut(q.x) };
      if (!y.s || !y.f || (!y.r && !y.t) || (q.r != null && !y.r) || (q.t != null && !y.t) || (q.d != null && !y.d) || (q.x != null && !y.x)) return;
      p[k] = y;
    });
    Object.keys(d.x).forEach(function (k) {
      var q = d.x[k];
      if (!esId(k) || !Array.isArray(q) || q.length !== 2 || !Array.isArray(q[0]) || !Array.isArray(q[1])) return;
      var g = soloDe(q[0], GRUPOS), m = soloDe(q[1], MATERIALES);
      if (g.length && g.length === q[0].length && m.length === q[1].length) x[k] = [g, m];
    });
    d.s.forEach(function (q) {
      if (!q || !esId(q.id) || SITIOS.indexOf(q.si) < 0 || NIVELES_RUT.indexOf(q.n) < 0 || typeof q.l !== 'string' || !/^[A-Z]$/.test(q.l) ||
          !Array.isArray(q.e) || !q.e.length || q.e.length > 15) return;
      var e = q.e.map(function (z) {
        return Array.isArray(z) && z.length === 3 && esId(z[0]) && x[z[0]] && p[z[1]] && Array.isArray(z[2]) && z[2].length <= 3 &&
          z[2].every(function (a) { return esId(a) && x[a] && a !== z[0]; }) ? [z[0], z[1], z[2].slice()] : null;
      });
      if (e.every(Boolean)) s.push({ id: q.id, si: q.si, n: q.n, l: q.l, e: e });
    });
    ['mancuernas', 'disco', 'banco', 'general'].forEach(function (m) {
      var q = d.h[m], t = q && textosRut(q.t), fs = q && claves(q.f);
      if (t && fs) h[m] = { t: t, f: fs };
    });
    return s.length ? { f: f, p: p, x: x, s: s, h: h } : null;
  }
  function cargarRutinas() {
    if (RUT) return Promise.resolve();
    if (rutCarga) return rutCarga;
    rutError = false;
    rutCarga = pedirJSON('rutinas.json').then(function (d) { RUT = indexarRut(d); if (!RUT) { rutError = true; throw new Error('rutinas'); } },
      function (e) { rutError = true; throw e; });
    var fin = function () { rutCarga = null; };
    rutCarga.then(fin, fin);
    return rutCarga;
  }
  /* el nivel guardado; «A tope» guardado de quien ahora sale menor de edad no vale (se vuelve a preguntar) */
  function nivelRut() { var n = st.nivel; return NIVELES_RUT.indexOf(n) < 0 || (n === 4 && !adulto()) ? 0 : n; }
  function nombreNivel(n) { return n === 4 ? tx('cuerpoNivelTope') : tx('cuerpoNivel_' + n); }
  function sesionesDe(sitio, nivel) {
    return RUT ? RUT.s.filter(function (q) { return q.si === sitio && q.n === nivel; }).sort(function (a, b) { return a.l < b.l ? -1 : (a.l > b.l ? 1 : 0); }) : [];
  }
  /* La sesión de un día es la que más ejercicios suyos tiene anotados ese día. (27-12-2026) Si empatan, la que tocaba, que es la que la
     pantalla enseñaba: un ejercicio puede estar en dos sesiones, y en 12 de las 68, al anotar el primero, la tarjeta saltaba a otra a mitad
     del entrenamiento (con la B empezada, a la A). Por eso se recorren los días en orden, y no solo el último: qué tocaba un día depende del
     anterior. Si la que tocaba no está en el empate, la que lo tiene de titular y no de alternativa; y si no, la primera que venía después */
  function sesionHoy() {
    var nivel = nivelRut(), ss = st.sitio && nivel ? sesionesDe(st.sitio, nivel) : [], N = ss.length;
    if (!N) return null;
    var h = hoy(), en = Object.create(null), dias = Object.create(null), toca = 0, fue = 0, ultimo = '';
    ss.forEach(function (q, i) { q.e.forEach(function (z) { [z[0]].concat(z[2]).forEach(function (id, j) { var m = en[id] || (en[id] = []); if (!j) m[i] = 2; else if (!m[i]) m[i] = 1; }); }); });
    st.series.forEach(function (z) { if (z.e && z.d <= h && en[z.e]) (dias[z.d] || (dias[z.d] = Object.create(null)))[z.e] = 1; });
    Object.keys(dias).sort().forEach(function (d) {
      var n = ss.map(function () { return 0; }), titular = n.slice();
      Object.keys(dias[d]).forEach(function (id) { en[id].forEach(function (c, i) { n[i]++; if (c === 2) titular[i]++; }); });
      fue = toca;
      for (var v = 1; v < N; v++) { var i = (toca + v) % N; if (n[i] > n[fue] || (n[i] === n[fue] && fue !== toca && titular[i] > titular[fue])) fue = i; }
      toca = (fue + 1) % N; ultimo = d;
    });
    return { s: ss[ultimo === h ? fue : toca], deHoy: ultimo === h };
  }
  /* al menos un día de descanso total a la semana (el consenso ECSS/ACSM, 2013, que la app ya cita en «¿Cuántos días de
     descanso necesito?»): con fuerza anotada cada uno de los 6 días anteriores y nada hoy, hoy no hay sesión */
  function seisSeguidos() {
    var h = hoy(), dias = Object.create(null);
    st.series.forEach(function (z) { if (!z.est) dias[z.d] = 1; });      /* (nota 146) fuerza: los estiramientos, no */
    if (dias[h]) return false;
    for (var k = 1; k <= 6; k++) if (!dias[sumar(h, -k)]) return false;
    return true;
  }
  function sesionDatos() {
    var S = RUT ? sesionHoy() : null;
    if (!S) return null;
    if (!S.deHoy && seisSeguidos()) return { s: S.s, deHoy: false, ejs: [], descanso: true, semana: true, nombre: tx('cuerpoRutSesion', { letra: S.s.l, nivel: nombreNivel(S.s.n) }) };
    /* (27-12-2026) los «Hoy no» no cambian a mitad de la sesión: al anotar la primera serie se borraban todos. Descansa lo que se trabajó ayer y
       lo de hoy de ANTES de empezarla; lo que se hace ya con ella no cansa al resto, y lo hecho hoy (o su alternativa) no lleva «Hoy no» */
    var h = hoy(), ayer = sumar(h, -1), suyo = Object.create(null), cansado = Object.create(null), hecho = Object.create(null), empezo = Infinity;
    S.s.e.forEach(function (z) { [z[0]].concat(z[2]).forEach(function (id) { suyo[id] = 1; }); });
    st.series.forEach(function (z) { if (z.d === h && suyo[z.e]) empezo = Math.min(empezo, z.t); });
    st.series.forEach(function (z) { if (z.est) return; if (z.d === ayer || (z.d === h && z.t < empezo)) cansado[z.g] = 1; if (z.d === h && z.e) hecho[z.e] = 1; });
    /* (nota 42) en casa, el de la sesión o su primera alternativa que se pueda con lo marcado; si no se puede ninguno,
       no sale (Jérôme, 13-11-2026: «si uno no tiene botella como hace ejercicio con botella»), como en los
       estiramientos. Si no quedara ninguno de la sesión (con las rutinas de hoy no pasa), la sesión tal cual */
    var uno = function (z, usa) {
      var id = usa[0];
      return { id: id, alts: usa.slice(1), p: RUT.p[z[1]],
               descansa: !usa.some(function (a) { return hecho[a]; }) && RUT.x[id][0].some(function (g) { return cansado[g]; }) };
    };
    var ejs = S.s.e.map(function (z) {
      var todos = [z[0]].concat(z[2]);
      var vale = S.s.si === 'casa' ? todos.filter(function (id) { return puedeEnCasa(RUT.x[id][1]); }) : todos;
      return vale.length ? uno(z, vale) : null;
    }).filter(Boolean);
    if (!ejs.length) ejs = S.s.e.map(function (z) { return uno(z, [z[0]].concat(z[2])); });
    return { s: S.s, deHoy: S.deHoy, ejs: ejs, descanso: ejs.every(function (e) { return e.descansa; }),
             nombre: tx('cuerpoRutSesion', { letra: S.s.l, nivel: nombreNivel(S.s.n) }) };
  }
  /* «2–3», o «3» si las dos cifras son iguales */
  function rango(v) { return v[0] === v[1] ? fmtN(v[0], 0) : fmtN(v[0], 0) + '–' + fmtN(v[1], 0); }
  /* «Descanso: 1–2 min», o en segundos si no son minutos enteros */
  function descTxt(q) { return tx('cuerpoRutDesc', { t: q.d[0] % 60 === 0 && q.d[1] % 60 === 0 ? tx('cuerpoMin', { n: rango([q.d[0] / 60, q.d[1] / 60]) }) : tx('cuerpoSegN', { n: rango(q.d) }) }); }
  /* «2–3 × 10–15 · Descanso: 1–2 min»; con segundos, «2–3 × 30–60 s»; con las dos cosas, «3 × 5 × 20–30 s» */
  function pautaTxt(q) {
    var out = q.r ? tx('cuerpoCargaSR', { series: rango(q.s), reps: rango(q.r) }) + (q.t ? ' × ' + tx('cuerpoSegN', { n: rango(q.t) }) : '')
      : tx('cuerpoRutSeg', { series: rango(q.s), seg: rango(q.t) });
    if (q.d) out += ' · ' + descTxt(q);
    return out;
  }
  /* las fuentes, como en «Preguntar»: el nombre corto con su enlace y lo leído, tal como se copió (ya entre comillas) */
  function fuentesRut(ks) {
    var det = el('details', 'tgc-resp-f tgc-ses-fuentes'), sum = el('summary'), ul = el('ul');
    ks = ks.filter(function (k) { return RUT.f[k]; });
    sum.appendChild(el('span', '', tx('cuerpoAsisFuentes', { n: ks.length })));
    det.appendChild(sum);
    ks.forEach(function (k) {
      var q = RUT.f[k], li = el('li'), a = el('a', '', q.c), lp = el('p', 'tgc-resp-leido');
      a.href = q.u; a.target = '_blank'; a.rel = 'noopener noreferrer'; li.appendChild(a);
      lp.appendChild(el('b', '', tx('cuerpoAsisLeido') + ': ')); lp.appendChild(document.createTextNode(q.l)); li.appendChild(lp);
      ul.appendChild(li);
    });
    det.appendChild(ul);
    return det;
  }
  function renderSesion(SH) {
    $('tgc-ses-nom').textContent = SH.nombre;
    /* el esfuerzo: arriba, la frase de la mayoría de los ejercicios; la otra (el ejercicio pesado del día en «A tope»), en
       el suyo */
    var veces = Object.create(null);
    SH.ejs.forEach(function (e) { var t = txL(e.p.x); if (t) veces[t] = (veces[t] || 0) + 1; });
    var arriba = Object.keys(veces).sort(function (a, b) { return veces[b] - veces[a]; })[0] || '';
    $('tgc-ses-esf').textContent = arriba; $('tgc-ses-esf').hidden = !arriba;
    /* en casa: qué usar si no tiene mancuernas, disco o banco (y la regla general), con sus fuentes */
    var sus = $('tgc-ses-sust'), stx = $('tgc-ses-sust-txt'), MS = ['mancuernas', 'disco', 'banco', 'general'];
    var hayS = SH.s.si === 'casa' && MS.some(function (m) { return RUT.h[m]; });
    sus.hidden = !hayS; stx.textContent = '';
    if (hayS) {
      var fs = [];
      MS.forEach(function (m) { if (!RUT.h[m]) return; stx.appendChild(el('p', 'tgc-ayuda', txL(RUT.h[m].t))); RUT.h[m].f.forEach(function (k) { if (fs.indexOf(k) < 0) fs.push(k); }); });
      stx.appendChild(fuentesRut(fs));
    }
    /* fuera, con banda elástica en la sesión: a la de calistenia del mismo nivel */
    $('tgc-ses-banda').hidden = !(SH.s.si === 'fuera' && SH.ejs.some(function (e) { return RUT.x[e.id][1].indexOf('banda') >= 0; }) && sesionesDe('calistenia', SH.s.n).length);
    var ol = $('tgc-ses-lista'), fk = [];
    ol.textContent = '';
    SH.ejs.forEach(function (e) {
      var li = el('li', 'tgc-ses-ej' + (e.descansa ? ' descansa' : '')), b = el('button', 'tgc-ses-ej-btn');
      b.type = 'button'; b.dataset.id = e.id;
      b.appendChild(nomConVideo('tgc-ses-ej-nom', e.id));
      b.appendChild(el('span', 'tgc-ses-ej-pauta', pautaTxt(e.p)));
      li.appendChild(b);
      var t = txL(e.p.x);
      if (t && t !== arriba) li.appendChild(el('p', 'tgc-ses-ej-esf', t));
      if (e.descansa) li.appendChild(el('p', 'tgc-ses-no', tx('cuerpoRutDescansa')));
      if (e.alts.length) {
        var d = el('details', 'tgc-ses-alt'), w = el('div', 'tgc-ses-alts');
        d.appendChild(el('summary', '', tx('cuerpoRutAlt')));
        e.alts.forEach(function (a) { var ab = el('button', 'tgc-ver', nombreEj(a)); ab.type = 'button'; ab.dataset.id = a; if (conVideo(a)) ab.appendChild(marcaVideo()); w.appendChild(ab); });
        d.appendChild(w); li.appendChild(d);
      }
      e.p.f.forEach(function (k) { if (fk.indexOf(k) < 0) fk.push(k); });
      ol.appendChild(li);
    });
    var fb = $('tgc-ses-f'); fb.textContent = ''; fb.appendChild(fuentesRut(fk));
    /* (nota 40) al final, «Después: estire lo que ha trabajado»: los grupos de esta sesión */
    sesGrupos = [];
    SH.ejs.forEach(function (e) { RUT.x[e.id][0].forEach(function (g) { if (sesGrupos.indexOf(g) < 0) sesGrupos.push(g); }); });
    $('tgc-ses-estirar').hidden = !sesGrupos.length;
    renderGuiaBoton(SH);
  }

  /* ══ (27-12-2026) LA SESIÓN, EJERCICIO A EJERCICIO (Jérôme, «Si», a «¿Quieres que preparemos esas dos funciones?») ══
     «Empezar la sesión», en «¿Qué entreno hoy?», abre una página de la hoja con un ejercicio cada vez: su pauta, lo que hizo la última vez, el
     vídeo, los pasos y las alternativas. Abajo, siempre en el mismo sitio, un solo botón: «Serie hecha» la anota y empieza el descanso.
     - El descanso es el de la pauta de cada ejercicio (rutinas.json, con sus fuentes): cuenta el menor de los dos, y se alarga o se acorta. Si la
       pauta no da descanso, se dice y no se cuenta nada. Entre un ejercicio y el siguiente tampoco: ninguna fuente de las rutinas da esa cifra.
     - Lo que se aguanta (planchas, colgarse, acarreos) lleva un cronómetro, que avisa al llegar al mínimo y al máximo de su pauta.
     - Cada serie se anota como desde la ficha (apuntar): las mismas filas y la misma clave. No se guarda nada más: por dónde va se sabe por lo
       anotado hoy, y la alternativa elegida, el descanso cambiado y lo escrito viven en G, en memoria.
     - Los relojes van por la hora, no por los tics: si el móvil se apaga, al volver marcan lo que es. Mientras está abierta se pide que la
       pantalla no se apague (como el vídeo), hasta diez minutos sin tocarla: el aviso solo suena con la app a la vista ══ */
  var GUIA_PREPARA = 5, GUIA_DESC = [15, 600], GUIA_GUARDA = 700, GUIA_OLVIDO = 72e5, GUIA_VELA = 6e5;
  var guiaAbierta = false, guiaHistoria = false, antesDeGuia = null, G = null, guiaReloj = null, guiaVela = null, guiaVelaPide = false, guiaVelaT = null, guiaSon = true, guiaAudio = null;
  /* las series anotadas el día d en cada hueco de la sesión, con sus anotaciones. Un ejercicio cuenta en el hueco donde es el titular; si no, en
     el que se eligió como alternativa; y si no, en el primero que lo tiene de alternativa */
  function seriesDeSesion(ejs, alt, d) {
    var en = Object.create(null), out = ejs.map(function () { return { n: 0, id: '', t: -1, notas: [] }; });
    ejs.forEach(function (e, k) { e.alts.forEach(function (a) { if (en[a] === undefined) en[a] = k; }); });
    ejs.forEach(function (e, k) { if (alt && alt[e.id]) en[alt[e.id]] = k; });
    ejs.forEach(function (e, k) { en[e.id] = k; });
    Object.keys(en).forEach(function (id) {
      var o = out[en[id]];
      notasEj(id).forEach(function (x) { if (x.d !== d) return; o.n += x.n; o.notas.push(x); if (x.t >= o.t) { o.t = x.t; o.id = id; } });
    });
    return out;
  }
  function guiaEjs(SH) { return SH && !SH.descanso ? SH.ejs.filter(function (e) { return !e.descansa; }) : []; }
  /* lo que hay en memoria vale si es la misma sesión, del mismo día y con los mismos ejercicios */
  function guiaVale(SH, ejs) {
    var ids = function (l) { return l.map(function (e) { return e.id + ':' + e.alts.join(); }).join('|'); };
    return !!(G && G.d === hoy() && G.s === SH.s.id && ids(G.ejs) === ids(ejs));
  }
  function guiaCuenta() { return seriesDeSesion(G.ejs, G.alt, G.d); }
  /* el ejercicio que se ve en un hueco: el elegido; si no, el último que se anotó hoy ahí; si no, el titular */
  function guiaEj(k, H) { var e = G.ejs[k]; return G.alt[e.id] || (H || guiaCuenta())[k].id || e.id; }
  /* el primer hueco, desde k, con menos series que el mínimo de su pauta; −1 si no queda ninguno */
  function guiaPendiente(k, H) { for (var i = k; i < G.ejs.length; i++) if (H[i].n < G.ejs[i].p.s[0]) return i; return -1; }
  /* la tarjeta: «Empezar», «Seguir» o «Sesión de hoy, hecha.» (todos los que hoy tocan, con el mínimo de su pauta) */
  function renderGuiaBoton(SH) {
    var ejs = guiaEjs(SH), H = seriesDeSesion(ejs, ejs.length && guiaVale(SH, ejs) ? G.alt : null, hoy());
    var hecha = ejs.length > 0 && H.every(function (o, k) { return o.n >= ejs[k].p.s[0]; });
    $('tgc-ses-guia').hidden = hecha || !ejs.length; $('tgc-ses-hecha').hidden = !hecha;
    $('tgc-ses-guia-txt').textContent = tx(H.some(function (o) { return o.n > 0; }) ? 'cuerpoGuiaSeguir' : 'cuerpoGuiaEmpezar');
  }
  function abrirGuia() {
    var SH = guiaAbierta || !EJ ? null : sesionDatos(), ejs = guiaEjs(SH);
    if (!ejs.length) return;
    if (grupoAbierto) cerrarHoja(true);
    if (cifrasAbiertas) cerrarCifras(true);
    if (movAbierto) cerrarMov(true);
    var sigue = guiaVale(SH, ejs), H;
    if (!sigue) G = { d: hoy(), s: SH.s.id, nivel: SH.s.n, letra: SH.s.l, ejs: ejs, i: 0, alt: Object.create(null), des: Object.create(null), campos: Object.create(null), fase: 'serie', fin: 0, total: 0, desde: 0, aviso: 0, cambio: 0, toque: 0, otra: false, ult: null, dice: null, video: '' };
    H = guiaCuenta();
    if (!sigue || G.fase === 'fin' || H[G.i].n >= G.ejs[G.i].p.s[1]) G.i = Math.max(0, guiaPendiente(0, H));
    if (!(sigue && G.fase === 'descanso' && G.fin > Date.now() && H[G.i].n < G.ejs[G.i].p.s[1])) guiaPorLoHecho(H);
    G.ult = null; G.dice = null; G.video = '';
    guiaAbierta = true; antesDeGuia = document.activeElement;
    ['grupo', 'ej', 'cifras', 'mov'].forEach(function (p) { $('tgc-pag-' + p).hidden = true; });
    $('tgc-pag-guia').hidden = false;
    var h = $('tgc-hoja'); h.classList.add('con-guia'); $('tgc-velo').hidden = false; h.hidden = false;
    debajoInerte(true); panel.classList.add('con-hoja');
    if (conHistoria && !guiaHistoria) { try { history.pushState({ tgPerfil: 1, tgCuerpo: 1, tgCuerpoHoja: 1, tgCuerpoGuia: 1 }, ''); guiaHistoria = true; } catch (e) {} }
    guiaAnda(); guiaToca(); guiaEnsena();
  }
  function cerrarGuia(sinHistoria) {
    if (!guiaAbierta) return;
    guiaSinVideo(); clearInterval(guiaReloj); guiaReloj = null; guiaSuelta(); clearTimeout(guiaVelaT);
    if (guiaAudio) { try { guiaAudio.close().catch(function () {}); } catch (e) {} guiaAudio = null; }
    if (G.fase === 'prepara' || G.fase === 'cuenta') guiaPorLoHecho();      /* el cronómetro no sigue; el descanso, sí: va por la hora */
    guiaAbierta = false;
    var h = $('tgc-hoja'); h.classList.remove('con-guia'); h.style.scrollPaddingBottom = '';
    $('tgc-velo').hidden = true; h.hidden = true;
    $('tgc-pag-guia').hidden = true; $('tgc-pag-grupo').hidden = false;
    h.setAttribute('aria-labelledby', 'tgc-hoja-tit');
    debajoInerte(false); panel.classList.remove('con-hoja');
    if (guiaHistoria && !sinHistoria) { try { atrasPendiente = true; history.back(); } catch (e) { atrasPendiente = false; } }
    guiaHistoria = false;
    renderPlan();
    /* el foco, a su botón; si ya no está (la sesión, hecha), a la línea que lo dice */
    [antesDeGuia, $('tgc-ses-guia'), $('tgc-ses-hecha'), $('tgc-plan-btn')].some(function (n) {
      if (!n || !document.contains(n) || !n.getClientRects().length || typeof n.focus !== 'function') return false;
      try { n.focus({ preventScroll: true }); } catch (e) {} return true;
    });
    antesDeGuia = null;
    soltarSellos();
  }
  /* una sesión que se dejó abierta ayer: con el día cambiado y dos horas sin tocarla se cierra, para no anotar lo de hoy en el día de ayer. A quien
     entrena a medianoche no le pasa nada: sus series van al día en que empezó */
  function guiaOlvidada() { return !!G && G.d !== hoy() && Date.now() - G.toque > GUIA_OLVIDO; }
  function guiaToca() { G.toque = Date.now(); guiaOido(); guiaVelar(); }
  function guiaVelar() {
    clearTimeout(guiaVelaT); guiaVelaT = setTimeout(guiaSuelta, GUIA_VELA);
    if (guiaVelaPide || (guiaVela && !guiaVela.released) || !navigator.wakeLock || !navigator.wakeLock.request || document.visibilityState !== 'visible') return;
    guiaVelaPide = true;
    navigator.wakeLock.request('screen').then(function (l) { guiaVelaPide = false; if (guiaAbierta) guiaVela = l; else l.release().catch(function () {}); }, function () { guiaVelaPide = false; });
  }
  function guiaSuelta() { if (guiaVela) { try { guiaVela.release().catch(function () {}); } catch (e) {} guiaVela = null; } }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'visible' || !guiaAbierta) return;
    if (guiaOlvidada()) { cerrarGuia(); return; }
    guiaOido(); guiaVelar(); guiaTic();
  });
  /* el aviso: un tono corto (o dos) y, si el móvil sabe, una vibración. El sonido nace en un toque: los navegadores no dejan otra cosa */
  function guiaOido() {
    if (!guiaSon) return;
    try {
      var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      if (!guiaAudio) guiaAudio = new A();
      if (guiaAudio.state !== 'running') guiaAudio.resume().catch(function () {});
    } catch (e) {}
  }
  function guiaTono(n) {
    try { if (navigator.vibrate) navigator.vibrate(n > 1 ? [180, 120, 180] : 180); } catch (e) {}
    if (!guiaSon || !guiaAudio || guiaAudio.state !== 'running') return;
    try {
      for (var k = 0; k < n; k++) {
        var t0 = guiaAudio.currentTime + 0.02 + k * 0.3, o = guiaAudio.createOscillator(), g = guiaAudio.createGain();
        o.type = 'sine'; o.frequency.value = 880;
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.5, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
        o.connect(g); g.connect(guiaAudio.destination); o.start(t0); o.stop(t0 + 0.25);
      }
    } catch (e) {}
  }
  function guiaFase(f) { G.fase = f; G.cambio = Date.now(); guiaAnda(); }
  /* el reloj de la pantalla anda mientras la fase cuente algo: al cambiar de fase, y al volver a una sesión que se dejó descansando */
  function guiaAnda() { clearInterval(guiaReloj); guiaReloj = G.fase === 'descanso' || G.fase === 'prepara' || G.fase === 'cuenta' ? setInterval(guiaTic, 200) : null; }
  /* la fase que toca por lo anotado: con el máximo de la pauta, hecho; si no, la serie que sigue */
  function guiaPorLoHecho(H) { guiaFase((H || guiaCuenta())[G.i].n >= G.ejs[G.i].p.s[1] ? 'hecho' : 'serie'); G.otra = false; }
  /* un ejercicio en pantalla, desde arriba y con el foco en su nombre */
  function guiaEnsena() {
    renderGuia(); $('tgc-hoja').scrollTop = 0;
    try { $(G.fase === 'fin' ? 'tgc-guia-fin-tit' : 'tgc-guia-nom').focus({ preventScroll: true }); } catch (e) {}
  }
  function guiaIr(k) {
    if (k < 0 || k >= G.ejs.length) return;
    guiaSinVideo(); G.i = k; G.ult = null; G.dice = null; $('tgc-guia-alt').open = false;      /* «Cómo se hace» se queda como la persona la dejó */
    guiaPorLoHecho(); guiaEnsena();
  }
  function guiaSeguir() {
    var k = guiaPendiente(G.i + 1, guiaCuenta());
    if (k >= 0) { guiaIr(k); return; }
    guiaSinVideo(); G.ult = null; G.dice = null; guiaFase('fin'); guiaEnsena();
  }
  function guiaCambia(id) {
    var e = G.ejs[G.i]; if (id !== e.id && e.alts.indexOf(id) < 0) return;
    G.alt[e.id] = id; guiaIr(G.i);
  }
  /* justo después de un cambio (el descanso que se acaba, la serie recién anotada) el botón dice otra cosa: un toque de más no hace nada */
  function guiaPronto() { var d = Date.now() - G.cambio; return d >= 0 && d < GUIA_GUARDA; }      /* menos de 0: al móvil le han atrasado la hora */
  function guiaPrincipal() {
    if (guiaPronto()) return;
    if (G.fase === 'descanso') { guiaPorLoHecho(); guiaConsola(); }
    else if (G.fase === 'hecho') guiaSeguir();
    else guiaAnotar();
  }
  function guiaOtro() {
    if (guiaPronto()) return;
    if (G.fase === 'prepara' || G.fase === 'cuenta') { G.dice = null; guiaFase('serie'); guiaConsola(); }
    else if (G.fase === 'hecho') { G.ult = null; G.dice = null; guiaFase('serie'); G.otra = true; guiaConsola(); }
    else guiaSeguir();
  }
  /* «Serie hecha»: si es igual que la anterior de hoy (las mismas repeticiones y el mismo peso), suma una a esa anotación; si no, una nueva */
  function guiaAnotar() {
    var q = G.ejs[G.i].p, id = guiaEj(G.i), x = EJ.porId[id], r = q.r ? leerReps('tgc-guia-reps') : null, kg = leerKg('tgc-guia-kg');
    marcarMal('tgc-guia-reps', r === false); marcarMal('tgc-guia-kg', kg === false);
    if (r === false || kg === false) {
      guiaSinVideo(); if (G.fase !== 'serie') guiaFase('serie');
      G.ult = null; G.dice = function () { return tx('cuerpoEjCargaMal'); }; guiaConsola();
      try { $(r === false ? 'tgc-guia-reps' : 'tgc-guia-kg').focus(); } catch (e) {}
      return;
    }
    var ns = notasEj(id), u = ns[ns.length - 1], suma = !!(u && u.t && u.d === G.d && (u.r || null) === r && (u.kg || null) === kg && u.n < MAX_N), t;
    if (suma) {
      var fs = filasDe(u), habia = fs.map(function (y) { return y.n; });
      fs.forEach(function (y) { y.n = Math.min(MAX_N, y.n + 1); }); t = u.t;
      if (!guardar()) { fs.forEach(function (y, k) { y.n = habia[k]; }); return; }
    } else { t = apuntar(x, 1, r, kg, G.d); if (!t) return; }
    G.ult = { e: id, d: G.d, t: t, suma: suma };
    G.campos[id] = { r: $('tgc-guia-reps').value, kg: $('tgc-guia-kg').value };
    if (videoEjR) { try { videoEjR.pausar(); } catch (e) {} }
    var n = guiaCuenta()[G.i].n, lleno = n >= q.s[1], cuenta = !lleno && q.d;
    G.otra = false; guiaFase(lleno ? 'hecho' : (cuenta ? 'descanso' : 'serie'));
    if (cuenta) { G.total = Math.max(GUIA_DESC[0], Math.min(GUIA_DESC[1], G.des[id] || q.d[0])); G.fin = Date.now() + G.total * 1000; }
    G.dice = function () { return tx('cuerpoGuiaAnotada', { n: n }) + (lleno || cuenta ? '' : (/^zh/.test(lengua()) ? '' : ' ') + tx('cuerpoGuiaSinDesc')); };
    guiaSegmentos(); guiaConsola(); renderMusculos();
  }
  function guiaDeshacer() {
    var u = G.ult; if (!u) return;
    var y = st.series.filter(function (z) { return z.e === u.e && z.d === u.d && z.t === u.t; })[0], antes = st.series, habia = null;
    if (y) {
      var fs = filasDe(y); habia = fs.map(function (z) { return z.n; });
      if (u.suma) fs.forEach(function (z) { z.n = Math.max(1, z.n - 1); }); else st.series = st.series.filter(function (z) { return fs.indexOf(z) < 0; });
      if (!guardar()) { st.series = antes; fs.forEach(function (z, k) { z.n = habia[k]; }); return; }
    }
    G.ult = null; G.dice = null; guiaPorLoHecho();
    guiaSegmentos(); guiaConsola(); renderMusculos();
    try { $('tgc-guia-si').focus({ preventScroll: true }); } catch (e) {}
  }
  /* alargar o acortar el descanso: vale para lo que queda y para los siguientes de este ejercicio */
  function guiaAjusta(s) {
    if (G.fase !== 'descanso') return;
    var t = Math.max(GUIA_DESC[0], Math.min(GUIA_DESC[1], G.total + s));
    G.fin += (t - G.total) * 1000; G.total = t; G.des[guiaEj(G.i)] = t;
    guiaTic();
  }
  function guiaPasoDesc() { var q = G.ejs[G.i].p; return q.d && q.d[1] > 180 ? 30 : 15; }
  function guiaCrono() {
    if (G.fase !== 'serie' || !G.ejs[G.i].p.t) return;
    guiaSinVideo(); G.ult = null; G.dice = null; guiaFase('prepara'); G.desde = Date.now() + GUIA_PREPARA * 1000; G.aviso = 0;
    guiaConsola();
    try { $('tgc-guia-si').focus({ preventScroll: true }); } catch (e) {}
  }
  function guiaTic() {
    if (!guiaAbierta || !G) return;
    var ahora = Date.now(), t = G.ejs[G.i].p.t;
    if (G.fase === 'descanso' && ahora >= G.fin) {
      var tarde = ahora - G.fin > 4000, n = guiaCuenta()[G.i].n + 1;
      guiaFase('serie'); G.ult = null; G.dice = function () { return tx('cuerpoGuiaLista', { n: n }); };
      if (!tarde) guiaTono(2);      /* si se acabó con el móvil apagado, ya no se avisa: se ve */
      guiaConsola(); return;
    }
    if (G.fase === 'prepara' && ahora >= G.desde) { guiaFase('cuenta'); guiaTono(1); guiaConsola(); }
    if (G.fase === 'cuenta') {
      var s = Math.floor((ahora - G.desde) / 1000), aviso = s >= t[1] ? 2 : (s >= t[0] ? 1 : 0);
      if (aviso > G.aviso) {
        G.aviso = aviso; guiaTono(aviso);
        G.dice = aviso === 2 ? function () { return tx('cuerpoGuiaMax', { n: t[1] }); } : function () { return tx('cuerpoGuiaMin', { n: t[0], max: t[1] }); };
        guiaConsola();
      }
    }
    guiaCifra();
  }
  function guiaSinVideo() { if (!G || !G.video) return; quitarVideoEj(); G.video = ''; guiaBotonVideo(); }
  function guiaBotonVideo() {
    var b = $('tgc-guia-vervideo'), si = !!G.video;
    b.setAttribute('aria-expanded', si ? 'true' : 'false'); $('tgc-guia-vervideo-txt').textContent = tx(si ? 'cuerpoGuiaVideoNo' : 'cuerpoEjVerVideo');
    $('tgc-pag-guia').classList.toggle('con-video', si);
  }
  function guiaVideo() {
    var id = guiaEj(G.i);
    if (G.video) { guiaSinVideo(); guiaConsola(); return; }
    if (!conVideo(id)) return;
    G.video = id; guiaBotonVideo(); guiaConsola(); verVideo();
  }

  /* ── pintarla ── */
  function guiaSegmentos(H) {
    H = H || guiaCuenta();
    var c = $('tgc-guia-segs'); c.textContent = '';
    G.ejs.forEach(function (e, k) { c.appendChild(el('i', (H[k].n >= e.p.s[0] ? 'si' : (H[k].n ? 'ya' : '')) + (k === G.i ? ' es' : ''))); });
  }
  function renderGuia() {
    if (!guiaAbierta) return;
    var fin = G.fase === 'fin';
    $('tgc-guia-paso').hidden = fin; $('tgc-guia-fin').hidden = !fin;
    $('tgc-hoja').setAttribute('aria-labelledby', fin ? 'tgc-guia-fin-tit' : 'tgc-guia-nom');
    if (fin) { renderGuiaFin(); return; }
    var H = guiaCuenta(), e = G.ejs[G.i], id = guiaEj(G.i, H), t = txEj(id) || { nombre: id, pasos: [] };
    $('tgc-guia-num').textContent = tx('cuerpoGuiaEj', { n: G.i + 1, total: G.ejs.length }); guiaSegmentos(H);
    $('tgc-guia-ant').disabled = G.i === 0; $('tgc-guia-sig').disabled = G.i === G.ejs.length - 1;
    $('tgc-guia-nom').textContent = t.nombre; encajarTitulo();
    $('tgc-guia-pauta').textContent = pautaTxt(e.p);
    var esf = txL(e.p.x); $('tgc-guia-esf').textContent = esf; $('tgc-guia-esf').hidden = !esf;
    /* la última vez, antes de hoy: lo de hoy está en la cuenta de las series */
    var ns = notasEj(id).filter(function (y) { return y.d < G.d; }), u = ns[ns.length - 1];
    $('tgc-guia-ultima').hidden = !u; $('tgc-guia-ultima').textContent = u ? tx('cuerpoEjUltima', { cuando: cuando(u.d), que: cargaTxt(u) }) : '';
    $('tgc-guia-vervideo').hidden = !conVideo(id); guiaBotonVideo();
    if (G.video) videoEj(EJ.porId[id], t);      /* en otro idioma, sus textos también */
    /* el maniquí de la ficha, por el lado donde se ve lo que trabaja: los principales en amarillo y los secundarios en rosa */
    var x = EJ.porId[id], niv = {}; x.s.forEach(function (g) { niv[g] = 1; }); x.g.forEach(function (g) { niv[g] = 3; });
    $('tgc-guia-fig').innerHTML = F.svg({ vista: VISTA_GRUPO[x.g[0]] || 'frente', modo: 'musculos', aspecto: st.aspecto, niveles: niv, id: 'tgc-guia-fig', viewBox: '40 8 320 784' });
    var ol = $('tgc-guia-pasos'); ol.textContent = ''; t.pasos.forEach(function (p) { ol.appendChild(el('li', '', p)); });
    $('tgc-guia-como').hidden = !ol.firstChild;
    /* las alternativas, con el titular si se cambió; sin las que ya ocupan otro hueco */
    var otros = G.ejs.map(function (x, k) { return k === G.i ? '' : guiaEj(k, H); }), w = $('tgc-guia-alts'); w.textContent = '';
    [e.id].concat(e.alts).forEach(function (a) {
      if (a === id || otros.indexOf(a) >= 0) return;
      var b = el('button', 'tgc-ver', nombreEj(a)); b.type = 'button'; b.dataset.id = a; if (conVideo(a)) b.appendChild(marcaVideo()); w.appendChild(b);
    });
    $('tgc-guia-alt').hidden = !w.firstChild;
    guiaCampos(id); guiaConsola(H);
  }
  /* las repeticiones y el peso: lo que se escribió en esta sesión; si no, lo de la última vez que se anotaron; si no, vacíos, con las de la pauta
     en gris. No se pone ninguna cifra que la persona no haya puesto */
  function guiaCampos(id) {
    var q = G.ejs[G.i].p, c = G.campos[id], ns = notasEj(id), r = null, kg = null;
    for (var i = ns.length - 1; i >= 0 && !c && (r === null || kg === null); i--) { if (r === null && ns[i].r) r = ns[i].r; if (kg === null && ns[i].kg) kg = ns[i].kg; }
    $('tgc-guia-reps').value = c ? c.r : (r ? String(r) : ''); $('tgc-guia-kg').value = c ? c.kg : (kg ? fmtN(kg, 2) : '');
    $('tgc-guia-reps').placeholder = q.r ? rango(q.r) : '';
    marcarMal('tgc-guia-reps', false); marcarMal('tgc-guia-kg', false);
  }
  function guiaConsola(H) {
    if (!guiaAbierta || G.fase === 'fin') return;
    H = H || guiaCuenta();
    var q = G.ejs[G.i].p, n = H[G.i].n, f = G.fase, reloj = f === 'descanso' || f === 'prepara' || f === 'cuenta', sig = guiaPendiente(G.i + 1, H), foco = document.activeElement;
    var serie = tx(n < q.s[1] ? 'cuerpoGuiaSerie' : 'cuerpoGuiaSerieN', { n: n + 1, total: rango(q.s) });
    var dice = G.dice ? G.dice() : ''; if ($('tgc-guia-dice').textContent !== dice) $('tgc-guia-dice').textContent = dice;
    $('tgc-guia-deshacer').hidden = !G.ult; $('tgc-guia-avisos').classList.toggle('vacio', !dice);      /* no se esconde del todo: un lector de pantalla dice lo que cambia en ella */
    $('tgc-guia-serie').hidden = reloj; $('tgc-guia-reloj').hidden = !reloj;
    $('tgc-guia-serie').classList.toggle('hecha', f === 'hecho');
    $('tgc-guia-stit').textContent = f === 'hecho' ? tx('cuerpoNSeries', { n: n }) : serie;
    $('tgc-guia-campos').hidden = f === 'hecho';
    $('tgc-guia-reps-caja').hidden = !q.r;
    $('tgc-guia-crono').hidden = !q.t; $('tgc-guia-crono-txt').textContent = q.t ? tx('cuerpoGuiaCrono') + ' · ' + tx('cuerpoSegN', { n: rango(q.t) }) : '';
    if (reloj) {
      var paso = guiaPasoDesc();
      $('tgc-guia-rtit').textContent = f === 'descanso' ? descTxt(q) : (f === 'prepara' ? tx('cuerpoGuiaPrepare') : serie + ' · ' + tx('cuerpoSegN', { n: rango(q.t) }));
      [['tgc-guia-desc-menos', '−', 'cuerpoGuiaMenosS'], ['tgc-guia-desc-mas', '+', 'cuerpoGuiaMasS']].forEach(function (b) {
        $(b[0]).hidden = f !== 'descanso'; $(b[0]).textContent = b[1] + tx('cuerpoSegN', { n: paso }); $(b[0]).setAttribute('aria-label', tx(b[2], { n: paso }));
      });
      $('tgc-guia-son').setAttribute('aria-pressed', guiaSon ? 'true' : 'false');
      $('tgc-guia-marca').hidden = f !== 'cuenta'; if (q.t) $('tgc-guia-marca').style.left = (100 * q.t[0] / q.t[1]) + '%';
      guiaCifra();
    }
    var si = $('tgc-guia-si'), k = f === 'descanso' ? 'cuerpoGuiaSaltar' : (f === 'hecho' ? (sig < 0 ? 'cuerpoGuiaTerminar' : 'cuerpoGuiaSig') : 'cuerpoGuiaSi'), pie = '';
    si.classList.toggle('gold', f !== 'descanso'); $('tgc-guia-si-txt').textContent = tx(k);
    /* el de debajo: seguir desde el mínimo de la pauta; en el último, terminar aunque no se haga */
    if (f === 'prepara' || f === 'cuenta') pie = 'cuerpoGuiaParar'; else if (f === 'hecho') pie = 'cuerpoGuiaOtra';
    else if (n >= q.s[0] || (sig < 0 && H.some(function (o) { return o.n > 0; }))) pie = sig < 0 ? 'cuerpoGuiaTerminar' : 'cuerpoGuiaSig';
    $('tgc-guia-otro').hidden = !pie; $('tgc-guia-otro').textContent = pie ? tx(pie) : '';
    /* si lo que tenía el foco ya no está (el campo, al empezar el descanso), al botón principal */
    if (foco && foco !== document.body && $('tgc-guia-consola').contains(foco) && !foco.getClientRects().length) { try { si.focus({ preventScroll: true }); } catch (e) {} }
    guiaMide();
  }
  function guiaCifra() {
    var f = G.fase, ahora = Date.now(), t = G.ejs[G.i].p.t, v = 0, txt = '';
    if (f === 'descanso') { var s = Math.max(0, Math.ceil((G.fin - ahora) / 1000)); v = Math.max(0, Math.min(1, (G.fin - ahora) / 1000 / G.total)); txt = Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
    else if (f === 'prepara') { txt = String(Math.max(1, Math.ceil((G.desde - ahora) / 1000))); }
    else if (f === 'cuenta') { var c = Math.max(0, (ahora - G.desde) / 1000); v = Math.min(1, c / t[1]); txt = tx('cuerpoSegN', { n: Math.floor(c) }); }
    if ($('tgc-guia-cifra').textContent !== txt) $('tgc-guia-cifra').textContent = txt;
    $('tgc-guia-barra').style.transform = 'scaleX(' + v.toFixed(4) + ')';
  }
  /* la consola no se mueve mientras deje sitio a lo de arriba; con el móvil tumbado o la letra muy grande, va detrás de lo demás */
  function guiaMide() {
    if (!guiaAbierta || G.fase === 'fin') return;
    var c = $('tgc-guia-consola'), h = $('tgc-hoja'), alto = c.offsetHeight, suelta = alto > h.clientHeight * 0.66 || (!!G.video && h.clientHeight - alto < 330);
    c.classList.toggle('suelta', suelta); h.style.scrollPaddingBottom = suelta ? '' : (alto + 8) + 'px';
  }
  window.addEventListener('resize', guiaMide);
  function renderGuiaFin() {
    var H = guiaCuenta(), n = 0, con = 0, ol = $('tgc-guia-fin-l'); ol.textContent = '';
    H.forEach(function (o, k) {
      n += o.n; if (o.n) con++;
      var corto = o.n < G.ejs[k].p.s[0], li = el('li', o.n ? 'hecho' : ''), c = corto ? el('button', 'tgc-guia-falta') : el('div', 'tgc-guia-hizo'), ids = [];
      o.notas.forEach(function (x) { if (ids.indexOf(x.e) < 0) ids.push(x.e); });
      if (corto) { c.type = 'button'; c.dataset.i = String(k); }
      (ids.length ? ids : [guiaEj(k, H)]).forEach(function (id) {
        c.appendChild(el('span', 'tgc-guia-fin-nom', nombreEj(id)));
        c.appendChild(el('span', 'tgc-guia-fin-que', o.n ? o.notas.filter(function (x) { return x.e === id; }).map(cargaTxt).join(' · ') : tx('cuerpoGuiaSinHacer')));
      });
      li.appendChild(c); ol.appendChild(li);
    });
    $('tgc-guia-fin-nom').textContent = tx('cuerpoRutSesion', { letra: G.letra, nivel: nombreNivel(G.nivel) });
    $('tgc-guia-fin-n').textContent = tx('cuerpoNSeries', { n: n }) + ' · ' + tx('cuerpoNEjercicios', { n: con });
    $('tgc-guia-fin-estirar').hidden = !sesGrupos.length; $('tgc-hoja').style.scrollPaddingBottom = '';
    encajarTitulo();
  }

  /* ══ (nota 40, 13-11-2026) Los estiramientos, junto a las rutinas (Jérôme: «Hazme un plan completo de estiramiento.
     Cuerpo completo. Zona individuales. Fuera y adentro. Con y sin material. Verifica las fuentes busca los más fiables
     posibles»; para la app, «Junto a las rutinas») ══
     datos/cuerpo/estiramientos.json (se pide al usarse): dentro (casa y gimnasio) y fuera (fuera y calistenia), el cuerpo
     completo (uno por grupo) y cada uno de los 12 grupos, con hasta 3 alternativas; la pauta del ACSM (2011) y la de los
     mayores de 65; lo que se da por hecho en cada sitio (en casa, lo marcado), y las fuentes con lo leído. Se comprueba
     al leerlo: una lista que no cuadra no se usa.
     - Tras el sitio, «¿Qué quiere hacer hoy?»: Fuerza (las rutinas) o Estiramientos. No se guarda: al abrir la app, Fuerza.
     - Cada estiramiento: el de la lista o, si no se puede con lo que hay, su primera alternativa que sí; si no se puede
       ninguno, no sale (como los ejercicios, nota 37: «se quita los ejercicios donde es necesario el material»).
     - Al final de cada sesión de fuerza, «Después: estire lo que ha trabajado»: el cuerpo completo, solo con los grupos de
       esa sesión («Sesión de hoy»). */
  var EST = null, estCarga = null, estError = false, planQue = 'fuerza', estZona = 'cuerpo', estSesGrupos = null, sesGrupos = [];
  function indexarEst(d) {
    if (!d || typeof d !== 'object' || d.v !== 1 || !d.f || typeof d.f !== 'object' || !d.i || typeof d.i !== 'object' || !d.p || typeof d.p !== 'object' ||
        !d.h || typeof d.h !== 'object' || !d.x || typeof d.x !== 'object' || !Array.isArray(d.z)) return null;
    /* mapas sin prototipo, como en las rutinas */
    var f = Object.create(null), p = Object.create(null), x = Object.create(null), h = Object.create(null), z = Object.create(null);
    Object.keys(d.f).forEach(function (k) {
      var q = d.f[k];
      if (!esId(k) || !q || typeof q.c !== 'string' || !q.c || q.c.length > 80 || typeof q.u !== 'string' || q.u.length > 400 || !/^https:\/\/[^\s"'<>]+$/.test(q.u) ||
          typeof q.l !== 'string' || !q.l || q.l.length > 4000) return;
      f[k] = { c: q.c, u: q.u, l: q.l };
    });
    var claves = function (fs) { return Array.isArray(fs) && fs.length > 0 && fs.length <= 8 && fs.every(function (k) { return typeof k === 'string' && f[k]; }) ? fs.slice() : null; };
    ['adulto', 'mayor'].forEach(function (k) {
      var q = d.p[k];
      if (!q || typeof q !== 'object') return;
      var y = { s: parRut(q.s, 1, 10), r: null, t: parRut(q.t, 1, 600), d: null, f: claves(q.f), x: textosRut(q.x) };
      if (y.s && y.t && y.f && y.x) p[k] = y;
    });
    var it = textosRut(d.i.t), ifs = claves(d.i.f);
    Object.keys(d.x).forEach(function (k) {
      var q = d.x[k];
      if (!esId(k) || !Array.isArray(q) || q.length !== 2 || !Array.isArray(q[0]) || !Array.isArray(q[1])) return;
      var g = soloDe(q[0], GRUPOS), m = soloDe(q[1], MATERIALES);
      if (g.length && g.length === q[0].length && m.length && m.length === q[1].length) x[k] = [g, m];
    });
    ['gimnasio', 'fuera', 'calistenia'].forEach(function (s) {
      var m = d.h[s], v = soloDe(m, MATERIALES);
      if (Array.isArray(m) && v.length === m.length) h[s] = v;
    });
    d.z.forEach(function (q) {
      if (!q || (q.si !== 'dentro' && q.si !== 'fuera') || (q.z !== 'cuerpo' && GRUPOS.indexOf(q.z) < 0) || !Array.isArray(q.e) || !q.e.length || q.e.length > 15) return;
      var e = q.e.map(function (w) {
        return Array.isArray(w) && w.length === 2 && esId(w[0]) && x[w[0]] && Array.isArray(w[1]) && w[1].length <= 3 &&
          w[1].every(function (a) { return esId(a) && x[a] && a !== w[0]; }) ? [w[0], w[1].slice()] : null;
      });
      if (e.every(Boolean)) z[q.si + ':' + q.z] = e;
    });
    return p.adulto && p.mayor && it && ifs && h.gimnasio && h.fuera && h.calistenia && z['dentro:cuerpo'] && z['fuera:cuerpo'] ?
      { f: f, p: p, i: { t: it, f: ifs }, x: x, h: h, z: z } : null;
  }
  function cargarEstiramientos() {
    if (EST) return Promise.resolve();
    if (estCarga) return estCarga;
    estError = false;
    estCarga = pedirJSON('estiramientos.json').then(function (d) { EST = indexarEst(d); if (!EST) { estError = true; throw new Error('estiramientos'); } },
      function (e) { estError = true; throw e; });
    var fin = function () { estCarga = null; };
    estCarga.then(fin, fin);
    return estCarga;
  }
  function estZonaNombre() {
    return estZona === 'sesion' && estSesGrupos && estSesGrupos.length ? tx('cuerpoEstSesion') : (GRUPOS.indexOf(estZona) >= 0 ? nombre(estZona) : tx('cuerpoEstCuerpo'));
  }
  /* lo que se puede en cada sitio: en casa, lo marcado (y la pared); en los demás, lo que se da por hecho; sin material, siempre */
  function estPuede(id) {
    var ms = EST.x[id][1];
    if (st.sitio === 'casa') return puedeEnCasa(ms);
    var hay = EST.h[st.sitio] || [];
    return ms.every(function (m) { return m === 'ninguno' || hay.indexOf(m) >= 0; });
  }
  function estDatos() {
    var si = st.sitio === 'casa' || st.sitio === 'gimnasio' ? 'dentro' : 'fuera';
    var deSes = estZona === 'sesion' && estSesGrupos && estSesGrupos.length;
    var lista = (deSes ? null : EST.z[si + ':' + estZona]) || EST.z[si + ':cuerpo'];
    if (deSes) lista = lista.filter(function (w) { return estSesGrupos.indexOf(EST.x[w[0]][0][0]) >= 0; });
    var em = edadMax(), ejs = lista.map(function (w) {
      var vale = [w[0]].concat(w[1]).filter(estPuede);
      return vale.length ? { id: vale[0], alts: vale.slice(1) } : null;
    }).filter(Boolean);
    /* si no quedara ninguno (con los datos del bloque no pasa), la lista tal cual */
    if (!ejs.length) ejs = lista.map(function (w) { return { id: w[0], alts: w[1].slice() }; });
    return { p: em !== null && em >= 65 ? EST.p.mayor : EST.p.adulto, ejs: ejs };
  }
  function fuentesEst(ks) {
    var det = el('details', 'tgc-resp-f tgc-ses-fuentes'), sum = el('summary'), ul = el('ul');
    ks = ks.filter(function (k) { return EST.f[k]; });
    sum.appendChild(el('span', '', tx('cuerpoAsisFuentes', { n: ks.length })));
    det.appendChild(sum);
    ks.forEach(function (k) {
      var q = EST.f[k], li = el('li'), a = el('a', '', q.c), lp = el('p', 'tgc-resp-leido');
      a.href = q.u; a.target = '_blank'; a.rel = 'noopener noreferrer'; li.appendChild(a);
      lp.appendChild(el('b', '', tx('cuerpoAsisLeido') + ': ')); lp.appendChild(document.createTextNode(q.l)); li.appendChild(lp);
      ul.appendChild(li);
    });
    det.appendChild(ul);
    return det;
  }
  function renderEst() {
    var zs = $('tgc-est-zonas'), opciones = (estSesGrupos && estSesGrupos.length ? ['sesion'] : []).concat(['cuerpo'], GRUPOS);
    if (opciones.indexOf(estZona) < 0) estZona = 'cuerpo';
    zs.textContent = '';
    opciones.forEach(function (v) {
      var b = el('button', '', v === 'sesion' ? tx('cuerpoEstSesion') : (v === 'cuerpo' ? tx('cuerpoEstCuerpo') : nombre(v)));
      b.type = 'button'; b.dataset.zona = v; b.setAttribute('aria-pressed', estZona === v ? 'true' : 'false'); zs.appendChild(b);
    });
    var D = estDatos();
    $('tgc-est-nom').textContent = estZonaNombre() + ' · ' + tx(st.sitio === 'casa' ? 'cuerpoSitio_casa' : 'cuerpoEnt_' + st.sitio);
    $('tgc-est-como').textContent = txL(D.p.x);
    $('tgc-est-intro').textContent = txL(EST.i.t);
    var ol = $('tgc-est-lista');
    ol.textContent = '';
    D.ejs.forEach(function (e) {
      var li = el('li', 'tgc-ses-ej'), b = el('button', 'tgc-ses-ej-btn');
      b.type = 'button'; b.dataset.id = e.id;
      b.appendChild(nomConVideo('tgc-ses-ej-nom', e.id));
      b.appendChild(el('span', 'tgc-ses-ej-pauta', pautaTxt(D.p)));
      li.appendChild(b);
      if (e.alts.length) {
        var d = el('details', 'tgc-ses-alt'), w = el('div', 'tgc-ses-alts');
        d.appendChild(el('summary', '', tx('cuerpoRutAlt')));
        e.alts.forEach(function (a) { var ab = el('button', 'tgc-ver', nombreEj(a)); ab.type = 'button'; ab.dataset.id = a; if (conVideo(a)) ab.appendChild(marcaVideo()); w.appendChild(ab); });
        d.appendChild(w); li.appendChild(d);
      }
      ol.appendChild(li);
    });
    var fk = D.p.f.slice();
    EST.i.f.forEach(function (k) { if (fk.indexOf(k) < 0) fk.push(k); });
    var fb = $('tgc-est-f'); fb.textContent = ''; fb.appendChild(fuentesEst(fk));
  }

  /* ══ (#120, 12-11-2026) «Su fuerza», en «Evolución» (Jérôme: «guarda los kilos y las repeticiones para ver mejor los
     datos de mejoramiento de cada uno»; «todo debe entrar en la evolución de cada uno») ══
     Cada ejercicio anotado con repeticiones o peso: cuántas veces, la primera, la última y la mejor (el peso más alto;
     a igual peso, más repeticiones; sin peso, las más repeticiones), y una línea pequeña con su peso (o sus
     repeticiones) de las últimas 12 veces. Solo aritmética de lo anotado; los más recientes, primero */
  var FUERZA_MAX = 20;
  function fuerzaDe(id) {
    var ns = notasEj(id).filter(function (x) { return x.r || x.kg; });
    if (!ns.length) return null;
    var conKg = ns.some(function (x) { return x.kg; });
    var vale = function (x) { return conKg ? (x.kg || 0) : (x.r || 0); };
    var mejor = ns.reduce(function (m, x) {
      if (vale(x) > vale(m)) return x;
      if (vale(x) === vale(m) && (x.r || 0) >= (m.r || 0)) return x;
      return m;
    }, ns[0]);
    return { id: id, notas: ns, primera: ns[0], ultima: ns[ns.length - 1], mejor: mejor, valores: ns.filter(function (x) { return vale(x) > 0; }).slice(-12).map(vale) };
  }
  function lineaFuerza(vs) {
    /* a lo ancho de la tarjeta, debajo de las cifras (así las fechas no se parten); escala sin deformarse */
    var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), w = 300, h = 30, p = 4;
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false'); svg.setAttribute('class', 'tgc-fuerza-linea');
    var mn = Math.min.apply(null, vs), mx = Math.max.apply(null, vs), rango = mx - mn || 1;
    var pts = vs.map(function (v, i) {
      var x = vs.length === 1 ? w / 2 : p + i * (w - 2 * p) / (vs.length - 1);
      var y = mx === mn ? h / 2 : h - p - (v - mn) * (h - 2 * p) / rango;
      return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
    });
    if (pts.length > 1) {
      var pl = document.createElementNS(NS, 'polyline');
      pl.setAttribute('points', pts.map(function (q) { return q[0] + ',' + q[1]; }).join(' '));
      svg.appendChild(pl);
    }
    var ult = pts[pts.length - 1], c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', String(ult[0])); c.setAttribute('cy', String(ult[1])); c.setAttribute('r', '2.6');
    svg.appendChild(c);
    return svg;
  }
  function renderFuerza() {
    if (!$('tgc-fuerza')) return;
    var ids = [], vistos = {};
    st.series.forEach(function (x) { if (x.e && !x.est && (x.r || x.kg) && !vistos[x.e]) { vistos[x.e] = 1; ids.push(x.e); } });      /* (nota 146) fuerza: los estiramientos, no */
    var fs = ids.map(fuerzaDe).filter(Boolean).sort(function (a, b) {
      var ua = a.ultima, ub = b.ultima;
      return ua.d === ub.d ? ub.t - ua.t : (ua.d < ub.d ? 1 : -1);
    }).slice(0, FUERZA_MAX);
    var ay = $('tgc-fuerza-ayuda'), ul = $('tgc-fuerza-lista');
    ay.hidden = fs.length > 0; ay.textContent = tx('cuerpoFuerzaAyuda');
    ul.textContent = ''; ul.hidden = !fs.length;
    if (!fs.length) return;
    /* los nombres de los ejercicios están en sus datos: se piden si aún no han llegado */
    if (!EJ || !EJ_TX[lengua()]) { cargarEjercicios().then(function () { if (modo === 'evolucion') renderFuerza(); }, function () {}); }
    fs.forEach(function (f) {
      var li = el('li', 'tgc-fuerza-ej');
      var cab = el('div', 'tgc-fuerza-cab');
      cab.appendChild(el('span', 'tgc-fuerza-nom', nombreEj(f.id)));
      cab.appendChild(el('span', 'tgc-fuerza-veces', tx('cuerpoFuerzaVeces', { n: f.notas.length })));
      li.appendChild(cab);
      var cuerpo = el('div', 'tgc-fuerza-cuerpo'), dl = el('ul', 'tgc-fuerza-datos');
      [['cuerpoFuerzaUltima', f.ultima], ['cuerpoFuerzaMejor', f.mejor], ['cuerpoFuerzaPrimera', f.primera]].forEach(function (q) {
        dl.appendChild(el('li', q[0] === 'cuerpoFuerzaMejor' ? 'mejor' : '', tx(q[0], { que: cargaTxt(q[1]), fecha: fmtFecha(q[1].d) })));
      });
      cuerpo.appendChild(dl);
      if (f.valores.length) cuerpo.appendChild(lineaFuerza(f.valores));
      li.appendChild(cuerpo);
      ul.appendChild(li);
    });
  }

  /* ── la lista de ejercicios del grupo, con sus filtros ── */
  function renderEjLista() {
    var g = grupoAbierto, ul = $('tgc-ej-lista'), estado = $('tgc-ej-estado');
    if (!g) return;
    $('tgc-ej-ent').querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === ejEntorno ? 'true' : 'false'); });
    $('tgc-ej-niv').querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', Number(b.dataset.v) === ejNivel ? 'true' : 'false'); });
    $('tgc-ej-reintentar').hidden = true;
    if (!EJ || !EJ_TX[lengua()]) {
      ul.textContent = '';
      if (ejError) { estado.textContent = tx('cuerpoErrorEj'); $('tgc-ej-reintentar').hidden = false; }
      else estado.textContent = tx('cuerpoCargandoEj');
      $('tgc-ej-vid-fila').hidden = true; $('tgc-ej-ocultos').hidden = $('tgc-ej-quitar').hidden = true;
      cargarEjercicios().then(function () { if (grupoAbierto === g) renderHoja(); }, function () { if (grupoAbierto === g) renderEjLista(); });
      return;
    }
    var todos = EJ.lista.filter(function (x) { return x.g.indexOf(g) >= 0; });
    /* (15-11-2026) «Solo con vídeo»: sale si el grupo tiene alguno con vídeo; si no, ni se ve ni filtra */
    var hayVid = todos.some(function (x) { return conVideo(x.id); }), soloVid = ejVideo && hayVid;
    $('tgc-ej-vid-fila').hidden = !hayVid;
    $('tgc-ej-vid').setAttribute('aria-pressed', soloVid ? 'true' : 'false');
    /* (#120) «En casa»: los ejercicios con el material que marcó en «¿Qué entreno hoy?» */
    var casaAy = $('tgc-ej-casa-ayuda');
    casaAy.hidden = ejEntorno !== 'casa';
    casaAy.textContent = casaAy.hidden ? '' : tx('cuerpoEjCasaAyuda', { seccion: tx('cuerpoPlanBtn') });
    var nombres = ejBuscar.trim() ? todos.map(function (x) { return paraBuscar(nombreEj(x.id)).join(''); }) : [], palabras = queBuscar(ejBuscar, nombres);
    var seLlama = todos.filter(function (x, i) { return !nombres.length || esta(nombres[i], palabras); });
    var vis = seLlama.filter(function (x) { return (ejEntorno === 'todos' || ejDeSitio(x, ejEntorno)) && (!ejNivel || x.n === ejNivel) && (!soloVid || conVideo(x.id)); });
    estado.textContent = vis.length ? tx('cuerpoNEjercicios', { n: vis.length }) : tx('cuerpoSinEjFiltro');
    /* (nota 168) y lo que no se ve: cuántos dejan fuera los filtros, cuáles son y un botón para quitarlos. Quien llegaba desde «¿Qué entreno
       hoy?» sin nada anotado llevaba puesto «Inicial» sin saberlo, y buscaba un ejercicio que está y le decía que no hay ninguno */
    var fuera = seLlama.length - vis.length, puestos = [];
    if (ejEntorno !== 'todos') puestos.push($('tgc-ej-ent').querySelector('[data-v="' + ejEntorno + '"]').textContent);
    if (ejNivel) puestos.push(tx('cuerpoNivel_' + ejNivel));
    if (soloVid) puestos.push(tx('cuerpoEjSoloVideo'));
    $('tgc-ej-ocultos').hidden = $('tgc-ej-quitar').hidden = !fuera;
    $('tgc-ej-ocultos').textContent = fuera ? tx('cuerpoEjOcultos', { n: fuera, filtros: lista(puestos) }) : '';
    var ult = ultimasEj();
    ul.textContent = '';
    vis.forEach(function (x) { ul.appendChild(filaEj(x, ult)); });
  }
  /* la fila de un ejercicio: su nombre (y 🎬), su material y su nivel; conGrupo, además, de qué músculo es (en el buscador, donde salen de todos) */
  function filaEj(x, ult, conGrupo) {
    var li = el('li'), b = el('button', 'tgc-ej-fila'); b.type = 'button'; b.dataset.id = x.id;
    var t = el('span', 'tgc-ej-txt');
    t.appendChild(nomConVideo('tgc-ej-nombre', x.id));
    /* el material y el nivel, separados por el espacio (sin puntos medios) */
    var meta = el('span', 'tgc-ej-meta');
    if (conGrupo) { meta.appendChild(el('span', 'tgc-ej-grupo', nombre(x.g[0]))); meta.appendChild(document.createTextNode(' ')); }
    x.m.slice(0, conGrupo ? 1 : 2).forEach(function (m) { meta.appendChild(el('span', '', tx('cuerpoMat_' + m))); meta.appendChild(document.createTextNode(' ')); });
    meta.appendChild(el('span', 'tgc-ej-niv', tx('cuerpoNivel_' + x.n)));
    t.appendChild(document.createTextNode(' '));
    t.appendChild(meta);
    b.appendChild(t);
    var d = el('span', 'tgc-ej-lado');
    d.appendChild(puntos(x.n));
    if (ult[x.id]) d.appendChild(el('span', 'tgc-ej-ult', cuando(ult[x.id])));
    b.appendChild(d);
    li.appendChild(b); return li;
  }

  /* ── (nota 168) BUSCAR EN TODOS: por el nombre, por el músculo o por el material (queBuscar). Hasta aquí había que saber de qué grupo es cada
     ejercicio, abrirlo y buscar dentro. Salen primero los que empiezan por lo escrito; después, los que lo llevan en el nombre; y al final, los que
     son de ese músculo o de ese material. Dentro de cada parte, los básicos delante de sus variantes (x.v): con «flexión», la primera es la de
     brazos, y no la arquero. Y si lo escrito es un grupo («pecho») o una parte del cuerpo («piernas»), sus tarjetas se quedan encima, a un toque, y
     sus ejercicios van los primeros ── */
  var todoBuscar = '', MAX_TODO = 30, indice = null, indiceDe = '';
  function indiceTodo() {
    var l = lengua();
    if (indice && indiceDe === l) return indice;
    indice = EJ.lista.map(function (x) {
      var n = paraBuscar(nombreEj(x.id));
      return { x: x, n: n, todo: n.join('') + ' ' + plano(x.g.map(function (g) { return nombre(g) + ' ' + dicho(g); }).join(' ')) + x.m.map(function (m) { return paraBuscar(tx('cuerpoMat_' + m)).join(''); }).join('') };
    });
    indiceDe = l; return indice;
  }
  /* los grupos que se llaman como lo escrito (desde tres letras: «pec», «pier») */
  function gruposDe(escrito) {
    var T = GRUPOS.map(function (g) { return ' ' + plano(nombre(g) + ' ' + dicho(g)); }), han = /[\u3400-\u9fff]/.test(escrito), q = queBuscar(escrito, T);
    if (!q.length || (!han && q.some(function (w) { return w.trim().length < 3; }))) return [];
    if (!han) q = q.map(function (w) { return ' ' + w.trim(); });
    return GRUPOS.filter(function (g, i) { return esta(T[i], q); });
  }
  /* las tarjetas de los grupos: las doce o, con algo escrito, las que se llaman así */
  function filtrarGrupos() {
    var hay = !!plano(todoBuscar), gs = hay ? gruposDe(todoBuscar) : GRUPOS;
    $('tgc-lista').querySelectorAll('.tgc-fila').forEach(function (b) { b.parentNode.hidden = gs.indexOf(b.dataset.g) < 0; });
    $('tgc-lista').hidden = !gs.length; $('tgc-lista').classList.toggle('filtrada', hay); $('tgc-grupos-ayuda').hidden = hay;
    return hay ? gs : [];
  }
  function renderBuscar() {
    var hay = !!plano(todoBuscar), gs = filtrarGrupos(), ul = $('tgc-todo-lista'), est = $('tgc-todo-estado');
    ul.hidden = est.hidden = !hay;
    ul.textContent = '';
    if (!hay) { est.textContent = ''; return; }
    if (!EJ || !EJ_TX[lengua()]) {
      est.textContent = tx('cuerpoCargandoEj');
      cargarEjercicios().then(renderBuscar, function () { if (todoBuscar) est.textContent = tx('cuerpoErrorEj'); });
      return;
    }
    var I = indiceTodo(), q = queBuscar(todoBuscar, I.map(function (y) { return y.todo; })), q0 = ' ' + q[0].trim(), r = [];
    I.forEach(function (y) {
      if (!esta(y.todo, q)) return;
      var k = gs.indexOf(y.x.g[0]) >= 0 ? 0 : 4;
      y.n.forEach(function (n) { if (esta(n, q)) k = Math.min(k, n.indexOf(q0) === 0 ? 1 : n.indexOf(q0) > 0 ? 2 : 3); });
      r.push([k, y]);
    });
    r.sort(function (a, b) { return a[0] - b[0] || !!a[1].x.v - !!b[1].x.v || (a[1].n[0] < b[1].n[0] ? -1 : a[1].n[0] > b[1].n[0] ? 1 : 0); });
    var ult = ultimasEj(), sobran = r.length - MAX_TODO;
    est.textContent = !r.length ? tx('cuerpoBuscarNada') : tx('cuerpoNEjercicios', { n: r.length });
    r.slice(0, MAX_TODO).forEach(function (y) { ul.appendChild(filaEj(y[1].x, ult, true)); });
    if (sobran > 0) ul.appendChild(el('li', 'tgc-ayuda', tx('cuerpoBuscarMas', { n: sobran })));
  }
  /* el nivel en tres puntos (●●○): solo a la vista; el nivel va también en texto */
  function puntos(n) {
    var s = el('span', 'tgc-ej-puntos n' + n);
    for (var i = 1; i <= 3; i++) s.appendChild(el('i', i <= n ? 'si' : ''));
    s.setAttribute('aria-hidden', 'true');
    return s;
  }

  /* ── el vídeo del ejercicio (11 de noviembre de 2026): Jérôme lo enseña paso a paso ──
     El motor va en modulos/entrenador.js, que se pide al abrir la primera ficha (el service worker
     lo precarga). Solo sale en los ejercicios que tienen coreografía, y solo si la ficha trae los
     mismos pasos con los que se hizo; en los demás, y si el módulo no llega, la ficha queda como
     estaba. No arranca solo: lo pone en marcha quien lo toca.
     (16-11-2026) Las coreografías van por grupos: las del bloque 1, con el motor; las demás, en
     modulos/entrenador/<grupo>.<huella>.js, que el motor pide al abrir la ficha de uno de sus
     ejercicios (TG_ENTRENADOR.pedir). Si ese trozo no llega, la ficha queda como estaba. */
  var MODULO_ENT = typeof window.TG_CUERPO_ENTRENADOR === 'string' ? window.TG_CUERPO_ENTRENADOR : './modulos/entrenador.js';
  var cargaEnt = null, videoEjR = null, videoEjDe = '';
  function cargarEntrenador() {
    if (cargaEnt) return cargaEnt;
    cargaEnt = new Promise(function (ok, mal) {
      if (window.TG_ENTRENADOR) { ok(); return; }
      var s = document.createElement('script');
      s.src = MODULO_ENT;
      s.onload = function () { if (window.TG_ENTRENADOR) ok(); else mal(new Error('entrenador')); };
      s.onerror = function () { s.remove(); mal(new Error('entrenador')); };
      document.head.appendChild(s);
    }).then(function () {
      /* el motor que acaba de llegar es el que queda guardado: que sus trozos lo estén también
         (guardarVideos no lanza nunca: guardarlos es aparte, y no se puede llevar el vídeo por delante) */
      var E = window.TG_ENTRENADOR;
      if (typeof E.trozos === 'function') guardarVideos(E.trozos());
    }).catch(function (e) { cargaEnt = null; throw e; });
    return cargaEnt;
  }
  /* (16-11-2026) LOS VÍDEOS, SIN CONEXIÓN. Donde se miran es en el gimnasio o en la calle. El motor va en la
     precarga del service worker; los trozos de las coreografías no (son los de todos los grupos, y crecen con
     cada bloque): se guardan aquí, de uno en uno y sin prisa, la primera vez que se abre «Su cuerpo» con
     conexión, y otra vez cuando llega un motor nuevo. Como llevan la huella en el nombre, el service worker
     los guarda con lo de por defecto («cache primero»): pedir uno que ya está no gasta red. Al acabar se
     quitan de la cache los trozos de motores anteriores. Sin service worker (dentro de la app de las tiendas
     todo viaja en el paquete) no hace nada. nombres: los trozos del motor recién cargado; null, se le
     pregunta al motor (se pide su texto, que así se refresca en la cache, y se leen de su cabecera).
     (17-11-2026) Se llama desde la carga de los ejercicios y desde la del motor, y no es de ninguna de las dos:
     nada de lo que pase aquí sale hacia quien lo llama (hay sitios donde solo leer navigator.serviceWorker lanza un
     error: una página metida en un marco aislado). Y tampoco guarda nada si el móvil pide ahorrar datos o va
     por una conexión de las lentas (2g): se guardarán otro día. */
  var RE_TROZO = new RegExp('CARGA-' + 'PEREZOSA: modulos/entrenador/([a-z0-9-]+\\.[0-9a-f]{8})\\.js', 'g'), videosGuardando = '';   /* en dos trozos: tools/fuente.js busca ese rótulo */
  function trozosDe(texto) { var l = [], m; RE_TROZO.lastIndex = 0; while ((m = RE_TROZO.exec(String(texto)))) if (l.indexOf(m[1]) < 0) l.push(m[1]); return l; }
  function guardarVideos(nombres) {
    try {
      var sw = navigator.serviceWorker && navigator.serviceWorker.controller, con = navigator.connection;
      if (!sw || !window.caches || typeof fetch !== 'function' || navigator.onLine === false) return;
      if (con && (con.saveData || /2g/.test(String(con.effectiveType || '')))) return;
      var base = MODULO_ENT.replace(/\.js(?:[?#].*)?$/, '/');
      if (base === MODULO_ENT) return;
      var pedir = function (u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u); return r; }); };
      var espera = function (ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); };
      /* un momento después: que no le quite la red a la ficha que se está abriendo */
      espera(2500).then(function () {
        return nombres || pedir(MODULO_ENT).then(function (r) { return r.text(); }).then(trozosDe);
      }).then(function (l) {
        l = (Array.isArray(l) ? l : []).filter(function (n) { return /^[a-z0-9-]+\.[0-9a-f]{8}$/.test(n); });
        var firma = l.join(' ');
        if (!l.length || firma === videosGuardando) return null;
        videosGuardando = firma;
        var uno = function (i) {
          if (i >= l.length) return limpiarVideos(sw, l);
          return pedir(base + l[i] + '.js').then(function () { return espera(120); }).then(function () { return uno(i + 1); });
        };
        return uno(0).catch(function (e) { if (videosGuardando === firma) videosGuardando = ''; throw e; });
      }).catch(function () {});
    } catch (e) {}
  }
  /* quita de la cache de la app los trozos que el motor guardado ya no nombra (los de versiones anteriores).
     Solo si el motor guardado nombra justo estos: si otro ya lo ha cambiado, no se toca nada */
  function limpiarVideos(sw, vivos) {
    return new Promise(function (ok) {
      var canal = new MessageChannel(), fin = setTimeout(function () { ok(''); }, 3000);
      canal.port1.onmessage = function (e) { clearTimeout(fin); ok(e.data && typeof e.data.version === 'string' ? e.data.version : ''); };
      sw.postMessage({ type: 'GET_VERSION' }, [canal.port2]);
    }).then(function (nombre) {
      /* solo si esa cache existe: abrirla con un nombre que no fuera el suyo la crearía, vacía */
      return nombre ? caches.has(nombre).then(function (hay) { return hay ? caches.open(nombre) : null; }) : null;
    }).then(function (c) {
      if (!c) return null;
      return c.match(MODULO_ENT).then(function (r) { return r ? r.text() : ''; }).then(function (t) {
        if (trozosDe(t).join(' ') !== vivos.join(' ')) return null;
        return c.keys().then(function (ks) {
          return Promise.all(ks.map(function (k) {
            var m = /\/modulos\/entrenador\/([a-z0-9-]+\.[0-9a-f]{8})\.js$/.exec(String(k.url).split(/[?#]/)[0]);
            return m && vivos.indexOf(m[1]) < 0 ? c.delete(k) : null;
          }));
        });
      });
    }).catch(function () {});
  }
  /* (27-12-2026) dónde va el vídeo: en la ficha o en la sesión guiada (nunca en las dos): el ejercicio, su caja y su botón */
  function sitioVid() { return guiaAbierta ? { id: G.video || null, c: $('tgc-guia-video'), b: $('tgc-guia-vervideo') } : { id: ejAbierto, c: $('tgc-ej-video'), b: $('tgc-ej-vervideo') }; }
  function quitarVideoEj() {
    if (videoEjR) { try { videoEjR.quitar(); } catch (e) {} videoEjR = null; }
    videoEjDe = '';
    var c = sitioVid().c; if (c) { c.textContent = ''; c.hidden = true; }
  }
  /* (15-11-2026) devuelve una promesa con el reproductor montado, o null si no hay vídeo (para «Ver el vídeo») */
  function videoEj(x, t) {
    /* el mismo ejercicio en el mismo idioma: se queda como está (guardar unas series no lo reinicia) */
    var clave = x.id + '|' + lengua();
    if (videoEjR && videoEjDe === clave) return Promise.resolve(videoEjR);
    quitarVideoEj();
    return cargarEntrenador().then(function () {
      /* (16-11-2026) su coreografía, si va en un trozo que aún no ha llegado (un motor de antes no tiene pedir) */
      var E0 = window.TG_ENTRENADOR;
      return typeof E0.pedir === 'function' ? E0.pedir(x.id) : null;
    }).then(function () {
      var E = window.TG_ENTRENADOR, s = sitioVid(), c = s.c;
      /* otra ficha u otro idioma mientras llegaba el módulo: esta llamada ya no vale */
      if (s.id !== x.id || clave !== x.id + '|' + lengua() || !c) return null;
      /* ya lo montó otra llamada (el botón «Ver el vídeo» mientras llegaba el módulo) */
      if (videoEjR) return videoEjDe === clave ? videoEjR : null;
      if (!E.tiene(x.id, t.pasos.length)) { sinVideo(s); return null; }
      var nombres = {}, es = (EJ_TX.es || {})[x.id];
      x.g.concat(x.s).forEach(function (g) { nombres[g] = nombre(g); });
      var etq = [nombreEnt(x.en[0]), tx('cuerpoNivel_' + x.n)].concat(x.m.filter(function (m) { return m !== 'ninguno'; }).map(function (m) { return tx('cuerpoMat_' + m); }));
      c.hidden = false;
      videoEjR = E.montar(c, { id: x.id, nombre: t.nombre, pasos: t.pasos, pasosEs: Array.isArray(es) && Array.isArray(es[1]) ? es[1] : null, prim: x.g, sec: x.s, nombres: nombres, etiquetas: etq, entorno: x.en[0], nivel: x.n },
        { idioma: lengua(), tema: tema });
      if (videoEjR) videoEjDe = clave; else { c.hidden = true; sinVideo(s); }
      return videoEjR;
    }, function () {
      /* sin el módulo, o sin el trozo de este ejercicio, no hay vídeo: el botón se va (la ficha siguiente lo vuelve a pedir) */
      var s = sitioVid(); if (s.id === x.id) sinVideo(s);
      return null;
    });
  }
  function sinVideo(s) { if (guiaAbierta) guiaSinVideo(); s.b.hidden = true; }
  /* (15-11-2026) «🎬 Ver el vídeo» de la ficha: lleva al vídeo si no se ve entero y lo pone en marcha (si el módulo
     aún no ha llegado, cuando llegue). El foco se queda en el botón; el paso que suena lo dice el propio vídeo */
  function verVideo() {
    var x = EJ && EJ.porId[sitioVid().id], t = x && txEj(x.id);
    if (!t || !conVideo(x.id)) return;
    videoEj(x, t).then(function (r) {
      var s = sitioVid();
      if (!r || s.id !== x.id) return;
      var h = $('tgc-hoja'), c = s.c, ch = c.getBoundingClientRect(), hh = h.getBoundingClientRect(), cons = $('tgc-guia-consola');
      if (ch.top < hh.top || ch.bottom > (guiaAbierta && !cons.classList.contains('suelta') ? cons.getBoundingClientRect().top : hh.bottom)) {
        var y = Math.max(0, h.scrollTop + ch.top - hh.top - 12);
        try { h.scrollTo({ top: y, behavior: reducido ? 'auto' : 'smooth' }); } catch (e) { h.scrollTop = y; }
      }
      try { r.reproducir(); } catch (e) {}
    });
  }

  /* ── la ficha de un ejercicio (la segunda página de la hoja) ── */
  function abrirEj(id) {
    if (!EJ || !EJ.porId[id] || !grupoAbierto) return;
    var nueva = !ejAbierto;
    ejAbierto = id;
    if (nueva) {
      antesDeEj = document.activeElement;
      $('tgc-pag-grupo').hidden = true; $('tgc-pag-ej').hidden = false;
      $('tgc-hoja').setAttribute('aria-labelledby', 'tgc-ej-nom');
      if (conHistoria && !ejHistoria) { try { history.pushState({ tgPerfil: 1, tgCuerpo: 1, tgCuerpoHoja: 1, tgCuerpoEj: 1 }, ''); ejHistoria = true; } catch (e) {} }
    }
    renderEj();
    $('tgc-hoja').scrollTop = 0;
    try { $('tgc-ej-nom').focus({ preventScroll: true }); } catch (e) {}
  }
  function volverGrupo(sinHistoria) {
    if (!ejAbierto) return;
    ejAbierto = null; ejCargaDe = null; ejFuentesDe = null;
    quitarVideoEj();
    $('tgc-pag-ej').hidden = true; $('tgc-pag-grupo').hidden = false;
    $('tgc-hoja').setAttribute('aria-labelledby', 'tgc-hoja-tit');
    if (ejHistoria && !sinHistoria) { try { atrasPendiente = true; history.back(); } catch (e) { atrasPendiente = false; } }
    ejHistoria = false;
    renderHoja();
    var b = antesDeEj && antesDeEj.dataset && antesDeEj.dataset.id ? $('tgc-ej-lista').querySelector('[data-id="' + antesDeEj.dataset.id + '"]') : null;
    try { (b || $('tgc-hoja-tit')).focus({ preventScroll: true }); } catch (e) {}
    antesDeEj = null;
  }
  function renderEj() {
    var x = EJ && EJ.porId[ejAbierto]; if (!x) return;
    var t = txEj(x.id) || { nombre: x.id, pasos: [] };
    $('tgc-ej-nom').textContent = t.nombre; encajarTitulo();
    $('tgc-ej-volver').setAttribute('aria-label', tx('cuerpoVolverGrupo', { grupo: nombre(grupoAbierto) }));
    /* de qué ejercicio es variante (enlace a él) y cuáles son sus variantes */
    var vb = $('tgc-ej-variante');
    vb.hidden = !(x.v && EJ.porId[x.v]);
    if (!vb.hidden) { vb.textContent = tx('cuerpoVarianteDe', { nombre: nombreEj(x.v) }); if (conVideo(x.v)) vb.appendChild(marcaVideo()); vb.dataset.id = x.v; }
    var vars = EJ.lista.filter(function (y) { return y.v === x.id; }), vu = $('tgc-ej-variantes');
    $('tgc-ej-var-caja').hidden = !vars.length; vu.textContent = '';
    vars.forEach(function (y) {
      var li = el('li'), b = el('button', 'tgc-ej-var', nombreEj(y.id)); b.type = 'button'; b.dataset.id = y.id;
      if (conVideo(y.id)) b.appendChild(marcaVideo());
      li.appendChild(b); vu.appendChild(li);
    });
    var chips = $('tgc-ej-chips'); chips.textContent = '';
    x.en.forEach(function (e) { chips.appendChild(el('li', 'ent', nombreEnt(e))); });
    var chipNiv = el('li', 'niv n' + x.n); chipNiv.appendChild(puntos(x.n)); chipNiv.appendChild(document.createTextNode(tx('cuerpoNivel_' + x.n)));
    chips.appendChild(chipNiv);
    if (x.t !== 'fuerza') chips.appendChild(el('li', 'tipo', tx('cuerpoTipo_' + x.t)));
    x.m.forEach(function (m) { chips.appendChild(el('li', 'mat', tx('cuerpoMat_' + m))); });
    /* el maniquí de frente y de espaldas: los principales en el tono del nivel 3 (amarillo), los secundarios en el del 1 (rosa) */
    var niv = {}; x.s.forEach(function (q) { niv[q] = 1; }); x.g.forEach(function (q) { niv[q] = 3; });
    ['frente', 'espalda'].forEach(function (v) {
      $('tgc-ej-fig-' + v).innerHTML = F.svg({ vista: v, modo: 'musculos', aspecto: st.aspecto, niveles: niv, id: 'tgc-ej-' + v, viewBox: '40 8 320 784' });
    });
    /* un grupo por línea: los nombres ya llevan «y» y, seguidos, se confunden */
    [['tgc-ej-prim', x.g], ['tgc-ej-sec', x.s]].forEach(function (p) {
      var c = $(p[0]); c.textContent = '';
      p[1].forEach(function (g) { c.appendChild(el('span', 'tgc-ej-g', nombre(g))); });
    });
    $('tgc-ej-sec-fila').hidden = !x.s.length;
    var ol = $('tgc-ej-pasos'); ol.textContent = '';
    t.pasos.forEach(function (p) { ol.appendChild(el('li', '', p)); });
    pintarPaso('tgc-ej');
    /* (#120) la última vez, con sus repeticiones y su peso si los anotó */
    var ns = notasEj(x.id), u = ns[ns.length - 1], pu = $('tgc-ej-ultima');
    pu.hidden = !u;
    pu.textContent = u ? tx('cuerpoEjUltima', { cuando: cuando(u.d), que: cargaTxt(u) }) : '';
    $('tgc-ej-previa').hidden = !u;          /* (27-12-2026) con «Corregir» al lado */
    if (ejCargaDe !== x.id) {
      ejCargaDe = x.id;
      if (u) { anotarN = Math.max(1, Math.min(MAX_N, u.n)); pintarPaso('tgc-ej'); }
      var ur = null, uk = null;
      for (var i = ns.length - 1; i >= 0 && (ur === null || uk === null); i--) { if (ur === null && ns[i].r) ur = ns[i].r; if (uk === null && ns[i].kg) uk = ns[i].kg; }
      $('tgc-ej-reps').value = ur ? String(ur) : '';
      $('tgc-ej-kg').value = uk ? fmtN(uk, 2) : '';
      $('tgc-ej-reps').removeAttribute('aria-invalid'); $('tgc-ej-kg').removeAttribute('aria-invalid');
    }
    $('tgc-ej-carga-ayuda').textContent = tx('cuerpoEjCargaAyuda', { seccion: tx('cuerpoModoEvolucion') });
    var ul = $('tgc-ej-fuentes'); ul.textContent = '';
    /* (13-11-2026) plegadas tras «› Fuentes» y su número; abiertas solo si se tocan, y otra ficha sale plegada */
    var fdet = $('tgc-ej-fuentes-det');
    if (ejFuentesDe !== x.id) { fdet.open = false; ejFuentesDe = x.id; }
    fdet.hidden = !x.f.length; $('tgc-ej-fuentes-n').textContent = String(x.f.length);
    x.f.forEach(function (q) {
      var li = el('li'), a = el('a', '', fuenteTxt(q[0]));
      a.href = q[1]; a.target = '_blank'; a.rel = 'noopener noreferrer';
      /* la cita: el nombre del sitio y el titulo original de la pagina no se traducen (la nota, si) */
      a.setAttribute('data-sin-traducir', 'el título original de la fuente');
      li.appendChild(a); ul.appendChild(li);
    });
    $('tgc-ej-vervideo').hidden = !conVideo(x.id);
    videoEj(x, t);
    renderCorr();
  }
  /* anotar n series de un ejercicio: una fila por cada grupo principal, con la hora a unas milésimas (filasDe). Devuelve la hora de la primera, o 0
     si no se ha podido guardar, y entonces lo anotado se queda como estaba.
     (nota 146, 20-12-2026) un estiramiento se anota con su marca (est: 1): se ve en «Lo último anotado» y en el día, y no cuenta como fuerza (antes
     subía «Días con fuerza» y «Grupos trabajados») */
  function apuntar(x, n, r, kg, d) {
    var ahora = Date.now(), antes = st.series.slice();
    x.g.forEach(function (g, k) { var y = { d: d, g: g, n: n, t: ahora + k, e: x.id }; if (x.t === 'estiramiento') y.est = 1; if (r) y.r = r; if (kg) y.kg = kg; st.series.push(y); });
    if (st.series.length > MAX_ENTRADAS) st.series = st.series.slice(-MAX_ENTRADAS);
    if (guardar()) return ahora;
    st.series = antes; return 0;
  }
  /* anotar desde la ficha */
  function anotarEj() {
    var x = EJ && EJ.porId[ejAbierto]; if (!x) return;
    var n = Math.max(1, Math.min(MAX_N, Math.round(Number($('tgc-ej-n').value) || anotarN)));
    /* (#120) las repeticiones y el peso, si los escribió; si algo no vale, no se guarda nada y se dice */
    var r = leerReps(), kg = leerKg();
    marcarMal('tgc-ej-reps', r === false); marcarMal('tgc-ej-kg', kg === false);
    if (r === false || kg === false) { toast(tx('cuerpoEjCargaMal')); try { $(r === false ? 'tgc-ej-reps' : 'tgc-ej-kg').focus(); } catch (e) {} return; }
    if (!apuntar(x, n, r, kg, anotarDia === 'ayer' ? sumar(hoy(), -1) : hoy())) return;
    anotarN = n;
    renderMusculos(); renderHoja();
    toast(tx('cuerpoAnotadoEj', { n: n, ejercicio: nombreEj(x.id) }));
  }

  /* la hoja va encima de la escena y deja ver el dibujo con el grupo marcado: si el grupo solo se ve
     por el otro lado (desde la rejilla), el dibujo se da la vuelta solo */
  function abrirHoja(g, desdeLista) {
    if (GRUPOS.indexOf(g) < 0) return;
    if (guiaAbierta) cerrarGuia(true);
    if (cifrasAbiertas) cerrarCifras(true);
    if (movAbierto) cerrarMov(true);
    var nueva = !grupoAbierto;
    grupoAbierto = g; histN = HIST_CORTO;
    if (nueva) {
      antesDeHoja = document.activeElement;
      anotarN = 3; anotarDia = 'hoy';
      ejBuscar = ''; $('tgc-ej-buscar').value = '';
      $('tgc-pag-ej').hidden = true; $('tgc-pag-cifras').hidden = true; $('tgc-pag-grupo').hidden = false; $('tgc-hoja').setAttribute('aria-labelledby', 'tgc-hoja-tit');
      $('tgc-velo').hidden = false; $('tgc-hoja').hidden = false; $('tgc-hoja').scrollTop = 0;
      debajoInerte(true); panel.classList.add('con-hoja');
      if (conHistoria && !hojaHistoria) { try { history.pushState({ tgPerfil: 1, tgCuerpo: 1, tgCuerpoHoja: 1 }, ''); hojaHistoria = true; } catch (e) {} }
    }
    if (desdeLista && modo === 'musculos') {
      /* si el grupo solo se ve por el otro lado, el personaje se pone de ese lado */
      if (en3d()) {
        var fr = M3.deFrente();
        if ((fr && SOLO_DETRAS.indexOf(g) >= 0) || (!fr && SOLO_DELANTE.indexOf(g) >= 0)) { vista = fr ? 'espalda' : 'frente'; M3.vista(fr ? 180 : 0, !reducido); }
      } else if (!$('tgc-cara').querySelector('.tgf-z[data-g="' + g + '"]')) vista = VISTA_GRUPO[g] || vista;
    }
    if (modo !== 'musculos') { modo = 'musculos'; renderModo(); }
    renderHoja(); renderFigura();
    try { $('tgc-hoja-tit').focus({ preventScroll: true }); } catch (e) {}
  }
  function cerrarHoja(sinHistoria) {
    if (!grupoAbierto) return;
    /* con la ficha de un ejercicio abierta hay dos entradas del historial: se quitan las dos de una vez */
    var pasos = (hojaHistoria ? 1 : 0) + (ejHistoria ? 1 : 0);
    grupoAbierto = null; ejAbierto = null; ejCargaDe = null; ejFuentesDe = null;
    if (ejSuyos) { ejEntorno = ejSuyos[0]; ejNivel = ejSuyos[1]; ejVideo = ejSuyos[2]; ejSuyos = null; }
    corrige = null; renderCorr();
    quitarVideoEj();
    $('tgc-velo').hidden = true; $('tgc-hoja').hidden = true;
    $('tgc-pag-ej').hidden = true; $('tgc-pag-grupo').hidden = false;
    debajoInerte(false); panel.classList.remove('con-hoja');
    if (pasos && !sinHistoria) { try { atrasPendiente = true; history.go(-pasos); } catch (e) { atrasPendiente = false; } }
    hojaHistoria = false; ejHistoria = false; antesDeEj = null;
    renderFigura();
    if (antesDeHoja && document.contains(antesDeHoja) && typeof antesDeHoja.focus === 'function') { try { antesDeHoja.focus({ preventScroll: true }); } catch (e) {} }
    antesDeHoja = null;
    soltarSellos();
  }
  /* «Las cifras»: la misma hoja, con su página; se abre desde la cabecera, desde «Sus últimos 7
     días» y desde la referencia de la hoja de un grupo (que se cierra antes) */
  function abrirCifras() {
    if (cifrasAbiertas) return;
    /* desde la referencia de la hoja de un grupo: la hoja se cierra sin tocar el historial y «Las
       cifras» hereda su entrada (un «atrás» cierra «Las cifras» y deja la pantalla, no vuelve a la hoja) */
    var heredada = false;
    if (grupoAbierto) { heredada = hojaHistoria && !ejHistoria; if (heredada) hojaHistoria = false; cerrarHoja(true); }
    if (movAbierto) cerrarMov(true);
    if (guiaAbierta) cerrarGuia(true);
    cifrasAbiertas = true;
    antesDeCifras = document.activeElement;
    $('tgc-pag-grupo').hidden = true; $('tgc-pag-ej').hidden = true; $('tgc-pag-cifras').hidden = false;
    $('tgc-hoja').setAttribute('aria-labelledby', 'tgc-cifras-tit');
    $('tgc-velo').hidden = false; $('tgc-hoja').hidden = false; $('tgc-hoja').scrollTop = 0;
    debajoInerte(true); panel.classList.add('con-hoja');
    if (conHistoria && !cifrasHistoria) {
      try {
        if (heredada) history.replaceState({ tgPerfil: 1, tgCuerpo: 1, tgCuerpoHoja: 1, tgCuerpoCifras: 1 }, '');
        else history.pushState({ tgPerfil: 1, tgCuerpo: 1, tgCuerpoHoja: 1, tgCuerpoCifras: 1 }, '');
        cifrasHistoria = true;
      } catch (e) {}
    }
    encajarTitulo();
    try { $('tgc-cifras-tit').focus({ preventScroll: true }); } catch (e) {}
  }
  function cerrarCifras(sinHistoria) {
    if (!cifrasAbiertas) return;
    cifrasAbiertas = false;
    $('tgc-velo').hidden = true; $('tgc-hoja').hidden = true;
    $('tgc-pag-cifras').hidden = true; $('tgc-pag-grupo').hidden = false;
    $('tgc-hoja').setAttribute('aria-labelledby', 'tgc-hoja-tit');
    debajoInerte(false); panel.classList.remove('con-hoja');
    if (cifrasHistoria && !sinHistoria) { try { atrasPendiente = true; history.back(); } catch (e) { atrasPendiente = false; } }
    cifrasHistoria = false;
    if (antesDeCifras && document.contains(antesDeCifras) && typeof antesDeCifras.focus === 'function') { try { antesDeCifras.focus({ preventScroll: true }); } catch (e) {} }
    antesDeCifras = null;
    soltarSellos();
  }
  /* ── «Anotar movimiento» (7-11-2026, bloque 4): la misma hoja, con su página. Qué ha hecho (desde el bloque 7,
     catorce deportes), los minutos (±5, o escritos), la distancia si el deporte la pide (los km, ±0,5, o
     escritos, al metro; a nado, los metros, ±50), el desnivel si lo pide (±50 m), la intensidad (moderada o
     intensa: la que propone el deporte, y la persona la cambia), hoy o ayer; «Anotar» guarda, cierra y avisa con
     «Deshacer». Debajo, lo último anotado, con ×.
     Todo queda en tenerife.cuerpo, en el dispositivo. Desde el 10-11-2026 (#99) sus km son también los de «Su
     evolución» (la pestaña «Evolución»): el perfil los lee de aquí, junto a los que se anotaron antes en él, que
     siguen allí y van a la cuenta con permiso; estos no salen del dispositivo ── */
  var movAbierto = false, movHistoria = false, antesDeMov = null, movSel = null;
  /* la primera vez, el deporte de «Su deporte» si tiene uno en la hoja; si no, caminar */
  function movReset() { var m = movDe(DEP_MOV[st.deporte] || MOV[0].id); movSel = { tipo: m.id, min: m.min, km: m.km, des: 0, int: intDe(m), dia: 'hoy' }; }
  function abrirMov() {
    if (movAbierto) return;
    if (grupoAbierto) cerrarHoja(true);
    if (cifrasAbiertas) cerrarCifras(true);
    if (guiaAbierta) cerrarGuia(true);
    movAbierto = true;
    if (!movSel) movReset();           /* lo elegido la última vez se recuerda mientras la pantalla siga abierta */
    antesDeMov = document.activeElement;
    $('tgc-pag-grupo').hidden = true; $('tgc-pag-ej').hidden = true; $('tgc-pag-cifras').hidden = true; $('tgc-pag-mov').hidden = false;
    $('tgc-hoja').setAttribute('aria-labelledby', 'tgc-mov-tit');
    $('tgc-velo').hidden = false; $('tgc-hoja').hidden = false; $('tgc-hoja').scrollTop = 0;
    debajoInerte(true); panel.classList.add('con-hoja');
    if (conHistoria && !movHistoria) { try { history.pushState({ tgPerfil: 1, tgCuerpo: 1, tgCuerpoHoja: 1, tgCuerpoMov: 1 }, ''); movHistoria = true; } catch (e) {} }
    renderMov(); encajarTitulo();
    try { $('tgc-mov-tit').focus({ preventScroll: true }); } catch (e) {}
  }
  function cerrarMov(sinHistoria) {
    if (!movAbierto) return;
    movAbierto = false;
    $('tgc-velo').hidden = true; $('tgc-hoja').hidden = true;
    $('tgc-pag-mov').hidden = true; $('tgc-pag-grupo').hidden = false;
    $('tgc-hoja').setAttribute('aria-labelledby', 'tgc-hoja-tit');
    debajoInerte(false); panel.classList.remove('con-hoja');
    if (movHistoria && !sinHistoria) { try { atrasPendiente = true; history.back(); } catch (e) { atrasPendiente = false; } }
    movHistoria = false;
    if (antesDeMov && document.contains(antesDeMov) && typeof antesDeMov.focus === 'function') { try { antesDeMov.focus({ preventScroll: true }); } catch (e) {} }
    antesDeMov = null;
    soltarSellos();
  }
  /* lo que hay escrito en el campo de la distancia: los km, con coma o con punto, al metro y hasta el tope del
     deporte; a nado, los metros (un entero; sin puntos ni comas de miles), que se guardan en km; algo que no es un
     número, null (se queda lo de antes). (Nota 146, 20-12-2026) El campo VACÍO es 0: la distancia es opcional y
     vaciarla es decir que no la hay. Antes daba null: volvían los km de entrada del deporte (2,5 al caminar), se
     guardaban y, a pie, sumaban al GR 131 */
  function leerKm() {
    if (!movSel) return null;
    var m = movDe(movSel.tipo), s = String($('tgc-mov-km').value || '').replace(/\s/g, '');
    if (!s) return 0;
    if (m.dist === 'm') { s = s.replace(/[.,'’]/g, ''); if (!/^\d+$/.test(s)) return null; return Math.max(0, Math.min(m.max, km3(parseInt(s, 10) / 1000))); }
    s = s.replace(',', '.');
    if (!/^\d+(\.\d+)?$/.test(s)) return null;
    return Math.max(0, Math.min(m.max, km3(parseFloat(s))));
  }
  /* el desnivel escrito: un entero de 0 a 4.000 m; algo que no es un número, null; (nota 146) vacío, 0, como la
     distancia (antes volvía el desnivel de antes) */
  function leerDes() {
    var s = String($('tgc-mov-des').value || '').replace(/\s/g, '');
    if (!s) return 0;
    s = s.replace(/[.,'’]/g, '');
    if (!/^\d+$/.test(s)) return null;
    return Math.min(DES_MAX, parseInt(s, 10));
  }
  /* lo que hay escrito en el campo de los minutos: un entero de 1 a 600; nada, 0 o algo que no es un número, null */
  function leerMin() {
    var v = Math.round(Number($('tgc-mov-min').value));
    return isFinite(v) && v >= 1 ? Math.min(MIN_MAX, v) : null;
  }
  /* las cifras de la hoja: los dos campos (menos el que se está escribiendo), sus −/+ y el botón. (8-11-2026)
     Lo escrito se toma en cuanto vale («input»); al salir del campo («change») se pinta solo esto y no la hoja
     entera: redibujarla quitaba el botón que se estaba tocando y el primer toque tras escribir se perdía. Y así
     «Anotar» guarda lo escrito aunque el navegador no saque del campo al tocarlo */
  function renderValores(escribiendo) {
    if (!movSel) return;
    var m = movDe(movSel.tipo), enM = m.dist === 'm';
    if (escribiendo !== 'min') $('tgc-mov-min').value = String(movSel.min);
    $('tgc-mov-min-menos').disabled = movSel.min <= 1;
    $('tgc-mov-min-mas').disabled = movSel.min >= MIN_MAX;
    /* (bloque 7) la distancia, si el deporte la pide: en km, o en metros a nado (sin separador de miles: el campo
       se vuelve a leer) */
    $('tgc-mov-km-fila').hidden = !m.dist;
    $('tgc-mov-km-l').textContent = tx(enM ? 'cuerpoMovMetros' : 'cuerpoMovKm');
    $('tgc-mov-km').setAttribute('inputmode', enM ? 'numeric' : 'decimal');
    if (escribiendo !== 'km') $('tgc-mov-km').value = enM ? String(Math.round(movSel.km * 1000)) : fmtN(movSel.km, 3);
    $('tgc-mov-km-menos').setAttribute('aria-label', tx(enM ? 'cuerpoMovMenosM' : 'cuerpoMovMenosKm'));
    $('tgc-mov-km-mas').setAttribute('aria-label', tx(enM ? 'cuerpoMovMasM' : 'cuerpoMovMasKm'));
    $('tgc-mov-km-menos').disabled = movSel.km <= 0;
    $('tgc-mov-km-mas').disabled = movSel.km >= m.max;
    /* el desnivel, a pie en el monte y corriendo */
    $('tgc-mov-des-fila').hidden = !m.des;
    if (escribiendo !== 'des') $('tgc-mov-des').value = String(movSel.des || 0);
    $('tgc-mov-des-menos').disabled = !(movSel.des > 0);
    $('tgc-mov-des-mas').disabled = movSel.des >= DES_MAX;
    /* la intensidad: la de la anotación; de adulto, lo que cuenta para la meta */
    $('tgc-mov-int-m').setAttribute('aria-pressed', movSel.int === 'm' ? 'true' : 'false');
    $('tgc-mov-int-v').setAttribute('aria-pressed', movSel.int === 'v' ? 'true' : 'false');
    $('tgc-mov-int-ayuda').textContent = tx('cuerpoIntAyuda') + (adulto() ? (/^zh/.test(lengua()) ? '' : ' ') + tx('cuerpoIntDoble') : '');
    $('tgc-mov-guardar-txt').textContent = tx('cuerpoMovBoton', { que: queMov(m.id, movSel.min, m.dist ? movSel.km : 0) });
  }
  /* la nota de la hoja, según el deporte: a pie, el GR 131; la bici, si cuenta para él (lo que eligió la persona);
     el nado y el kayak, que por el agua la isla se rodea y no se cruza; el buceo, el avión (DAN); los demás, que
     suman minutos */
  function notaMov(m) {
    if (m.gr === true) return tx('cuerpoMovNotaPie');
    if (m.gr === 'elige') return tx(cuentaGR(m.id) ? 'cuerpoMovNotaElegido' : 'cuerpoMovNotaElige', { seccion: tx('cuerpoIslaTitulo') });
    if (m.gr === 'agua') return tx('cuerpoMovNotaAgua');
    if (m.id === 'buceo') return tx('cuerpoMovNotaBuceo');
    return tx('cuerpoMovNotaMin');
  }
  function renderMov() {
    if (!movAbierto || !movSel) return;
    /* los catorce deportes, con su icono y su nombre */
    var caja = $('tgc-mov-tipos'); caja.textContent = '';
    MOV.forEach(function (x) {
      var b = el('button', 'tgc-tipo'); b.type = 'button'; b.dataset.tipo = x.id;
      b.setAttribute('aria-pressed', x.id === movSel.tipo ? 'true' : 'false');
      b.innerHTML = ICONOS_MOV[x.id];
      b.appendChild(el('span', '', nombreMov(x.id)));
      caja.appendChild(b);
    });
    renderValores();
    $('tgc-mov-hoy').setAttribute('aria-pressed', movSel.dia === 'hoy' ? 'true' : 'false');
    $('tgc-mov-ayer').setAttribute('aria-pressed', movSel.dia === 'ayer' ? 'true' : 'false');
    $('tgc-mov-nota').textContent = notaMov(movDe(movSel.tipo));   /* (bloques 5 y 7) el GR 131, el avión, los minutos */
    /* lo último anotado: las ocho últimas, de la más reciente a la más antigua */
    var ul = $('tgc-mov-hist'); ul.textContent = '';
    var mias = st.mov.map(function (x, i) { return { x: x, i: i }; })
      .sort(function (a, b) { return a.x.d === b.x.d ? b.x.t - a.x.t || b.i - a.i : (a.x.d < b.x.d ? 1 : -1); }).slice(0, 8);
    mias.forEach(function (o) {
      var que = nombreMov(o.x.tipo) + ' · ' + queMov(o.x.tipo, o.x.min, o.x.km) + (o.x.des ? ' · ' + tx('cuerpoDesnivel', { n: fmtN(o.x.des, 0) }) : '');
      var li = el('li', 'tgc-hist-fila'), f = fmtFecha(o.x.d), n = el('span', 'tgc-hist-n', que);
      /* (bloque 7) la intensidad, cuando es intensa: también en lo que lee el lector de pantalla */
      if (o.x.int === 'v') { n.appendChild(el('span', 'tgc-int-marca', tx('cuerpoIntV'))); que += ' · ' + tx('cuerpoIntV'); }
      li.appendChild(n);
      li.appendChild(el('span', 'tgc-hist-f', f));
      var b = el('button', 'tgc-hist-x', '×'); b.type = 'button'; b.dataset.i = String(o.i);
      b.setAttribute('aria-label', tx('cuerpoBorrarEntrada', { series: que, fecha: f }));
      li.appendChild(b); ul.appendChild(li);
    });
    $('tgc-mov-hist-nada').hidden = mias.length > 0;
  }
  function elegirMov(id) { var m = movDe(id); movSel.tipo = m.id; movSel.min = m.min; movSel.km = m.km; movSel.des = 0; movSel.int = intDe(m); renderMov(); }
  function anotarMov() {
    if (!movSel) return;
    var m = movDe(movSel.tipo), d = movSel.dia === 'ayer' ? sumar(hoy(), -1) : hoy();
    var x = { d: d, tipo: m.id, min: Math.max(1, Math.min(MIN_MAX, Math.round(movSel.min))), km: m.dist ? Math.max(0, Math.min(m.max, km3(movSel.km))) : 0, int: movSel.int === 'v' ? 'v' : 'm', t: Date.now() };
    if (m.des && movSel.des > 0) x.des = Math.min(DES_MAX, Math.round(movSel.des));
    st.mov.push(x);
    if (st.mov.length > MAX_MOV) st.mov = st.mov.slice(-MAX_MOV);
    if (!guardar()) { st.mov.pop(); return; }
    cerrarMov();
    islaAnimar = x.km > 0 && cuentaGR(x.tipo); renderMusculos();
    if (en3d()) M3.sonrie(2.2);          /* movimiento anotado: el personaje sonríe, como con una serie */
    /* con kilómetros que cuentan para el GR 131, la isla a la vista: el marcador avanza (bloque 5) */
    if (islaAnimar && modo === 'musculos') setTimeout(function () { var s = $('tgc-isla'); if (s && abierto) { try { s.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'center' }); } catch (e) {} } }, 350);
    deshacer = { mov: x };
    toast(tx('cuerpoMovAnotado', { tipo: nombreMov(x.tipo), que: queMov(x.tipo, x.min, x.km) }), tx('cuerpoDeshacer'), function () {
      if (!deshacer || !deshacer.mov) return;
      var i = st.mov.indexOf(deshacer.mov); if (i >= 0) st.mov.splice(i, 1);
      deshacer = null;
      guardar(); islaAnimar = true; renderMusculos(); renderMov();
    });
  }
  function borrarMov(i) {
    var x = st.mov[i]; if (!x) return;
    st.mov.splice(i, 1);
    if (!guardar()) { st.mov.splice(i, 0, x); return; }
    islaAnimar = x.km > 0 && cuentaGR(x.tipo); renderMusculos(); renderMov();
    deshacer = { mov: x, i: i };
    toast(tx('cuerpoEntradaBorrada'), tx('cuerpoDeshacer'), function () {
      if (!deshacer || !deshacer.mov) return;
      st.mov.splice(Math.min(deshacer.i, st.mov.length), 0, deshacer.mov); deshacer = null;
      guardar(); renderMusculos(); renderMov();
    });
  }

  /* (6-11-2026, bloque 2) un toque, una serie: «+ 1 serie» anota una; «+3», tres; en el día elegido */
  function anotar(n) {
    var g = grupoAbierto; if (!g) return;
    n = Math.max(1, Math.min(MAX_N, Math.round(Number(n) || 1)));
    var d = anotarDia === 'ayer' ? sumar(hoy(), -1) : hoy();
    st.series.push({ d: d, g: g, n: n, t: Date.now() });
    if (st.series.length > MAX_ENTRADAS) st.series = st.series.slice(-MAX_ENTRADAS);
    if (!guardar()) { st.series.pop(); return; }
    renderMusculos(); renderHoja();
    var b = $('tgc-h-series'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    var z = $('tgc-cara').querySelector('.tgf-z[data-g="' + g + '"]'); if (z) { z.classList.remove('pulso'); void z.getBBox; z.classList.add('pulso'); }
    if (en3d()) M3.sonrie(2.2);          /* una serie anotada: el personaje sonríe */
    toast(tx('cuerpoAnotado', { n: n, grupo: nombre(g) }));
  }
  /* «−»: una serie menos del grupo en el día elegido, de la última anotación de ese día (si tenía una,
     se borra entera); con «Deshacer» en el aviso */
  function quitarUna() {
    var g = grupoAbierto; if (!g) return;
    var d = anotarDia === 'ayer' ? sumar(hoy(), -1) : hoy(), i = -1;
    st.series.forEach(function (x, k) { if (x.g === g && x.d === d && !x.est && (i < 0 || x.t >= st.series[i].t)) i = k; });      /* (nota 146) los estiramientos, no */
    if (i < 0) return;
    /* (nota 146) la copia para «Deshacer», entera: con sus repeticiones y su peso. Antes, al quitar con «−» la única
       serie de una anotación de ficha y deshacer, volvía sin ellos */
    var x = st.series[i], copia = { d: x.d, g: x.g, n: x.n, t: x.t }; if (x.e) copia.e = x.e; if (x.r) copia.r = x.r; if (x.kg) copia.kg = x.kg;
    if (x.n > 1) x.n -= 1; else st.series.splice(i, 1);
    if (!guardar()) { if (x.n > 1 || st.series[i] === x) x.n = copia.n; else st.series.splice(i, 0, x); return; }
    renderMusculos(); renderHoja();
    deshacer = { x: copia, i: i };
    toast(tx('cuerpoSerieQuitada', { grupo: nombre(g) }), tx('cuerpoDeshacer'), function () {
      if (!deshacer) return;
      var y = st.series[deshacer.i];
      if (y && y.g === deshacer.x.g && y.d === deshacer.x.d && y.t === deshacer.x.t) y.n = deshacer.x.n;
      else st.series.splice(Math.min(deshacer.i, st.series.length), 0, deshacer.x);
      deshacer = null;
      guardar(); renderMusculos(); renderHoja();
    });
  }
  /* la «×» de una línea de «Lo último anotado». (28-12-2026; sí de Jérôme) Lo anotado con un ejercicio de dos grupos principales son dos filas:
     se borran las dos, como el lápiz las corrige las dos, y el aviso dice en qué otro grupo. Antes se borraba solo la del grupo a la vista, y en
     el otro la serie seguía contando. «Deshacer» las devuelve todas, cada una a su sitio */
  function borrarEntrada(i) {
    var x = st.series[i]; if (!x) return;
    var antes = st.series, filas = filasDe(x), quitadas = [], quedan = [];
    antes.forEach(function (y, k) { if (filas.indexOf(y) >= 0) quitadas.push({ x: y, i: k }); else quedan.push(y); });
    var otros = filas.filter(function (y) { return y !== x; }).map(function (y) { return nombre(y.g); });
    st.series = quedan;
    if (!guardar()) { st.series = antes; return; }
    renderMusculos(); renderHoja();
    deshacer = { quitadas: quitadas };
    toast(otros.length ? tx('cuerpoBorradaVarios', { lista: lista(otros) }) : tx('cuerpoEntradaBorrada'), tx('cuerpoDeshacer'), function () {
      if (!deshacer || !deshacer.quitadas) return;
      deshacer.quitadas.forEach(function (v) { st.series.splice(Math.min(v.i, st.series.length), 0, v.x); });
      deshacer = null;
      guardar(); renderMusculos(); renderHoja();
    });
  }

  /* ── corregir lo ya anotado (27-12-2026; sí de Jérôme) ──
     Una serie mal apuntada había que borrarla y anotarla otra vez, y solo se anota en hoy o en ayer. Ahora cada línea de «Lo último anotado» lleva
     un lápiz, y la ficha de un ejercicio, «Corregir» junto a «La última vez»: el mismo formulario (#tgc-corr, uno solo, que cambia de sitio) con
     sus series, sus repeticiones, su peso y su día. Una anotación de ficha son varias filas, una por grupo principal: se corrigen todas a la
     vez, y solo lo que la persona ha cambiado (con «−», un grupo puede tener una serie menos). Ni la hora (t), que las une y las ordena, ni la
     marca de los estiramientos (est) se tocan. Con «Deshacer», como al borrar */
  function aparcarCorr() {
    var caja = $('tgc-corr');
    if (corrige && caja.contains(document.activeElement)) corrFoco = document.activeElement;      /* al cambiarlo de sitio se pierde el foco */
    $('tgc-corr-sitio').appendChild(caja);
  }
  /* el día, por su nombre: «Hoy», «Ayer» o «jueves, 24 de diciembre» (con el año, si es otro) */
  function diaCorr(d) {
    var n = dias(d, hoy());
    if (n === 0 || n === 1) return tx(n ? 'cuerpoAyerB' : 'cuerpoHoyB');
    var o = { weekday: 'long', day: 'numeric', month: 'long' }; if (d.slice(0, 4) !== hoy().slice(0, 4)) o.year = 'numeric';
    try { return fecha(d).toLocaleDateString(locale(), o); } catch (e) { return d; }
  }
  function pintarCorr() {
    var c = corrige; if (!c) return;
    $('tgc-corr-n').value = String(c.n);
    $('tgc-corr-menos').disabled = c.n <= 1; $('tgc-corr-mas').disabled = c.n >= MAX_N;
    $('tgc-corr-dia').textContent = diaCorr(c.d);
    $('tgc-corr-antes').disabled = c.d <= sumar(hoy(), -DIAS_GUARDA); $('tgc-corr-despues').disabled = c.d >= hoy();
  }
  /* el formulario, en su sitio: dentro de la línea que se corrige o, en la ficha, en el de «Anotar series», que espera mientras tanto. Si esa
     anotación ya no está o se ha pasado a otra página, se cierra. No repinta lo escrito */
  function renderCorr() {
    var c = corrige, x = c && c.x, enFicha = !!ejAbierto, caja = $('tgc-corr'), abre = $('tgc-ej-corregir');
    if (x && (st.series.indexOf(x) < 0 || c.enFicha !== enFicha || (enFicha ? x.e !== ejAbierto : x.g !== grupoAbierto))) x = corrige = null;
    aparcarCorr();
    $('tgc-ej-nueva').hidden = !!(x && enFicha);
    abre.setAttribute('aria-expanded', x && enFicha ? 'true' : 'false');
    Array.prototype.forEach.call($('tgc-hist').querySelectorAll('.tgc-hist-ed'), function (b) {
      var si = !!x && !enFicha && st.series[Number(b.dataset.i)] === x;
      b.setAttribute('aria-expanded', si ? 'true' : 'false');
      if (si) b.closest('li').appendChild(caja);
    });
    if (!x) { corrFoco = null; return; }
    if (x.n !== c.habia) { if (c.n === c.habia) c.n = x.n; c.habia = x.n; }      /* una serie menos, con «−», mientras se corrige */
    if (enFicha) $('tgc-ej-corr-sitio').appendChild(caja);
    var otros = filasDe(x).filter(function (y) { return y !== x; }).map(function (y) { return nombre(y.g); });
    $('tgc-corr-tit').hidden = !enFicha;          /* en la lista, la línea ya lo dice encima (y da nombre al formulario) */
    $('tgc-corr-tit').textContent = tx('cuerpoCorregirEntrada', { series: textoEntrada(x), fecha: fmtFecha(x.d) });
    $('tgc-corr-reps-fila').hidden = $('tgc-corr-kg-fila').hidden = !x.e;
    $('tgc-corr-varios').hidden = !otros.length || enFicha;
    $('tgc-corr-varios').textContent = otros.length ? tx('cuerpoCorrVarios', { lista: lista(otros) }) : '';
    pintarCorr();
    if (corrFoco) { try { corrFoco.focus({ preventScroll: true }); } catch (e) {} corrFoco = null; }
  }
  function abrirCorr(x, enFicha) {
    if (!x || st.series.indexOf(x) < 0) return;
    corrige = { x: x, n: x.n, habia: x.n, d: x.d, enFicha: !!enFicha };
    $('tgc-corr-reps').value = x.r ? String(x.r) : ''; $('tgc-corr-kg').value = x.kg ? fmtN(x.kg, 2) : '';
    marcarMal('tgc-corr-reps', false); marcarMal('tgc-corr-kg', false);
    renderCorr();
    var caja = $('tgc-corr');
    try { caja.focus({ preventScroll: true }); caja.scrollIntoView({ block: 'nearest', behavior: reducido ? 'auto' : 'smooth' }); } catch (e) {}
  }
  /* el foco, de vuelta al lápiz (o a «Corregir») de esa anotación; si ya no está a la vista, al título de la lista */
  function focoLapiz(x, enFicha) {
    var b = enFicha ? $('tgc-ej-corregir') : $('tgc-hist').querySelector('.tgc-hist-ed[data-i="' + st.series.indexOf(x) + '"]');
    try { (b || $('tgc-hist-tit')).focus({ preventScroll: !!b }); } catch (e) {}
  }
  function cerrarCorr() {
    var c = corrige; if (!c) return;
    corrige = null; renderCorr(); focoLapiz(c.x, c.enFicha);
  }
  function reponerFila(y, v) { y.n = v.n; y.d = v.d; if (v.r) y.r = v.r; else delete y.r; if (v.kg) y.kg = v.kg; else delete y.kg; }
  function guardarCorr() {
    var c = corrige, x = c && c.x; if (!x || st.series.indexOf(x) < 0) return;
    var n = leerN('tgc-corr-n', c.n), r = x.e ? leerReps('tgc-corr-reps') : null, kg = x.e ? leerKg('tgc-corr-kg') : null;
    marcarMal('tgc-corr-reps', r === false); marcarMal('tgc-corr-kg', kg === false);
    if (r === false || kg === false) { toast(tx('cuerpoEjCargaMal')); try { $(r === false ? 'tgc-corr-reps' : 'tgc-corr-kg').focus(); } catch (e) {} return; }
    var otroN = n !== x.n, otroD = c.d !== x.d, otroR = (r || 0) !== (x.r || 0), otroKg = (kg || 0) !== (x.kg || 0);
    if (!otroN && !otroD && !otroR && !otroKg) { cerrarCorr(); return; }
    /* en la ficha, «Anotar series» se rellenó con lo de esta anotación: si sigue igual, se rellena con lo corregido */
    if (c.enFicha && $('tgc-ej-reps').value === (x.r ? String(x.r) : '') && $('tgc-ej-kg').value === (x.kg ? fmtN(x.kg, 2) : '')) ejCargaDe = null;
    var filas = filasDe(x), antes = filas.map(function (y) { return { i: st.series.indexOf(y), g: y.g, t: y.t, e: y.e, n: y.n, d: y.d, r: y.r, kg: y.kg }; });
    filas.forEach(function (y) { reponerFila(y, { n: otroN ? n : y.n, d: otroD ? c.d : y.d, r: otroR ? r : y.r, kg: otroKg ? kg : y.kg }); });
    if (!guardar()) { filas.forEach(function (y, k) { reponerFila(y, antes[k]); }); return; }
    corrige = null; recien = x;
    renderMusculos(); renderHoja(); recien = null; focoLapiz(x, c.enFicha);
    deshacer = { corr: antes };
    toast(tx('cuerpoEntradaCorregida'), tx('cuerpoDeshacer'), function () {
      if (!deshacer || !deshacer.corr) return;
      deshacer.corr.forEach(function (v) { var y = st.series[v.i]; if (y && y.g === v.g && y.t === v.t && y.e === v.e) reponerFila(y, v); });
      deshacer = null;
      guardar(); renderMusculos(); renderHoja();
    });
  }

  /* ── el aviso de abajo (con un botón, para deshacer) ── */
  function toast(txt, accion, fn) {
    var t = $('tgc-toast'); if (!t) return;
    $('tgc-toast-txt').textContent = txt;
    var b = $('tgc-toast-btn');
    b.hidden = !accion; b.textContent = accion || ''; b.onclick = accion ? function () { fn(); t.classList.remove('show'); } : null;
    t.classList.add('show');
    clearTimeout(toastReloj);
    toastReloj = setTimeout(function () { t.classList.remove('show'); deshacer = null; }, accion ? 6000 : 2800);
  }

  /* ── pintar ── */
  function aplicarTextos() {
    panel.querySelectorAll('[data-tx]').forEach(function (n) { var v = tx(n.getAttribute('data-tx')); if (v) n.textContent = v; });
    panel.querySelectorAll('[data-tx-aria]').forEach(function (n) { n.setAttribute('aria-label', tx(n.getAttribute('data-tx-aria'))); });
    panel.querySelectorAll('[data-tx-ph]').forEach(function (n) { n.setAttribute('placeholder', tx(n.getAttribute('data-tx-ph'))); });
    var l = lengua();
    panel.setAttribute('lang', l === 'zht' ? 'zh-Hant' : (l === 'zh' ? 'zh-Hans' : l));
  }
  /* ══ los sellos, las celebraciones y la postal (8-11-2026, bloque 6) ══
     Los sellos se comprueban en cada pintado de «Músculos» (comprobarSellos, desde renderMusculos): el que se
     cumple por primera vez se guarda con la fecha de hoy y se celebra con una tarjeta sobre la pantalla (la
     «fiesta»); si hay una hoja abierta (la de un grupo, «Anotar movimiento» o «Las cifras»), la celebración
     espera a que se cierre y la hoja de un grupo lo dice en una línea. La postal es una imagen de 1080 × 1350
     (la escena de la semana, el personaje, las tres cifras) hecha en un lienzo, que se enseña en la misma
     tarjeta para guardarla con el dedo, compartirla con el menú del móvil (Web Share con ficheros, si el
     navegador lo tiene) o descargarla. Todo se queda en el dispositivo. */
  var fiestaCola = [], fiestaActiva = null, antesDeFiesta = null, sellosEnEspera = [], postalUrl = null, postalBlob = null, postalMiniClave = '', postalMiniEspera = false;
  function hayHoja() { return !!(grupoAbierto || movAbierto || cifrasAbiertas || guiaAbierta); }
  function escHtml(t) { return String(t).replace(/[<>&"]/g, function (c) { return { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]; }); }
  function nombreSello(s) {
    if (s.parada) return GR131.paradas[s.parada].corto;
    if (s.id === 'fuerza') return tx('cuerpoSelloN_fuerza', { n: metaDias() });
    if (s.id === 'mov') return tx('cuerpoSelloN_mov', { n: metaMin() });
    return tx('cuerpoSelloN_' + s.id);
  }
  /* el km de una parada, como en «Las cifras»: 29,8 · 42,9 · 56,0 · 67,3 · 85,55 */
  function kmParada(km) { try { return new Intl.NumberFormat(locale(), { minimumFractionDigits: 1, maximumFractionDigits: 2 }).format(km); } catch (e) { return String(km); } }
  function condSello(s) { return s.parada ? tx('cuerpoSelloCEtapa', { km: kmParada(GR131.paradas[s.parada].km) }) : tx('cuerpoSelloC_' + s.id); }
  function fechaSello(f) { try { return new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'short', year: 'numeric' }).format(fecha(f)); } catch (e) { return f; } }
  /* el sello: un círculo con la marca y la fecha en el borde y el icono en medio; sin conseguir, a trazos y gris */
  function selloSvg(s, f, sufijo) {
    var col = f ? 'var(' + s.color + ')' : 'var(--tinta-2)', id = 'tgc-sello-' + s.id + (sufijo || '');
    /* data-sin-traducir: «TENERIFE GO» del borde es la marca, como el h1 de la portada (barrido_pantallas.js lo veía como texto latino sin traducir en chino y búlgaro) */
    var o = '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" data-sin-traducir="marca"><g transform="rotate(' + (f ? -9 : 0) + ' 50 50)" fill="none" style="stroke:' + col + ';color:' + col + '">' +
      '<circle cx="50" cy="50" r="46" stroke-width="' + (f ? 3 : 1.5) + '"' + (f ? '' : ' stroke-dasharray="4 5"') + '/>';
    if (f) {
      o += '<circle cx="50" cy="50" r="30" stroke-width="1" stroke-dasharray="1.5 3.5" stroke-linecap="round"/>' +
        '<path id="' + id + 'a" d="M12.5 50a37.5 37.5 0 0 1 75 0" stroke="none"/><text font-size="8.2" font-weight="700" letter-spacing="1.6" stroke="none" style="fill:' + col + ';font-family:var(--font-body)"><textPath href="#' + id + 'a" startOffset="50%" text-anchor="middle">TENERIFE GO</textPath></text>' +
        '<path id="' + id + 'b" d="M11 50a39 39 0 0 0 78 0" stroke="none"/><text font-size="7.4" font-weight="600" letter-spacing="1.2" stroke="none" style="fill:' + col + ';font-family:var(--font-body)"><textPath href="#' + id + 'b" startOffset="50%" text-anchor="middle">' + escHtml(fechaSello(f).toUpperCase()) + '</textPath></text>';
    }
    return o + '<g transform="translate(' + (f ? '31 31) scale(1.6' : '35 35) scale(1.25') + ')" stroke-width="' + (f ? 1.5 : 1.4) + '" stroke-linecap="round" stroke-linejoin="round">' + SELLO_ICONO[s.icono] + '</g></g></svg>';
  }
  function renderSellos(nuevos) {
    var ul = $('tgc-sellos-lista'); if (!ul) return;
    ul.textContent = ''; var n = 0;
    SELLOS.forEach(function (s) {
      var f = st.sellos[s.id]; if (f) n++;
      var li = el('li', 'tgc-sello' + (f ? '' : ' falta') + (nuevos && nuevos.indexOf(s.id) >= 0 ? ' nuevo' : ''));
      li.dataset.id = s.id;
      li.innerHTML = selloSvg(s, f, '');
      li.appendChild(el('span', 'tgc-sello-nom', nombreSello(s)));
      li.appendChild(el('span', 'tgc-sello-cond', condSello(s)));
      li.appendChild(el('span', 'tgc-sr', f ? tx('cuerpoSelloConseguido', { fecha: fechaSello(f) }) : tx('cuerpoSelloPendiente')));
      ul.appendChild(li);
    });
    $('tgc-sellos-n').textContent = tx('cuerpoSellosDe', { n: n, total: SELLOS.length });
  }
  /* los que se cumplen por primera vez: se guardan con la fecha y se celebran (o esperan a que se cierre la hoja) */
  function comprobarSellos(R) {
    var nuevos = [];
    SELLOS.forEach(function (s) { if (!st.sellos[s.id] && s.ok(R)) { st.sellos[s.id] = hoy(); nuevos.push(s); } });
    if (nuevos.length) guardar();
    renderSellos(nuevos.map(function (s) { return s.id; }));
    /* TG_CUERPO_SIN_FIESTA (como TG_CUERPO_SIN_HISTORIA): las pruebas que no son de los sellos lo ponen para que
       la tarjeta no se plante encima de lo que están tocando; los sellos se guardan y se pintan igual */
    if (!nuevos.length || window.TG_CUERPO_SIN_FIESTA) return;
    if (hayHoja()) { sellosEnEspera = sellosEnEspera.concat(nuevos); avisoSelloHoja(); } else celebrarSellos(nuevos);
  }
  function avisoSelloHoja() {
    var p = $('tgc-hoja-sello'); if (!p) return;
    p.textContent = !sellosEnEspera.length ? '' : sellosEnEspera.length === 1 ? tx('cuerpoSelloNuevoDe', { nombre: nombreSello(sellosEnEspera[0]) }) : tx('cuerpoSellosNuevos', { n: sellosEnEspera.length });
    p.hidden = !sellosEnEspera.length;
  }
  /* al cerrar una hoja (o al abrir la pantalla): lo que esperaba se celebra, salvo que otra hoja se haya abierto
     en el mismo gesto («Las cifras» desde la hoja de un grupo): entonces sigue esperando */
  function soltarSellos() {
    if (!sellosEnEspera.length) return;
    setTimeout(function () {
      if (!sellosEnEspera.length || hayHoja() || !abierto) return;
      var n = sellosEnEspera; sellosEnEspera = []; avisoSelloHoja();
      celebrarSellos(n);
    }, 60);
  }
  function textoSello(s) {
    if (s.parada) return tx('cuerpoSelloTEtapa', { n: s.parada, km: sinPartir(tx('medidaKm', { n: fmtN(kmGR(), 3) })) });
    if (s.id === 'fuerza') return tx('cuerpoSelloT_fuerza', { n: metaDias() });
    if (s.id === 'mov') return tx('cuerpoSelloT_mov', { n: metaMin() });
    if (s.id === 'km10') return tx('cuerpoSelloT_km10', { km: sinPartir(tx('medidaKm', { n: fmtN(km3(Math.max(0, GR131.paradas[1].km - kmGR())), 3) })) });
    return tx('cuerpoSelloT_' + s.id);
  }
  function frases(a, b) { return a + (/^zh/.test(lengua()) ? '' : ' ') + b; }
  function celebrarSellos(nuevos) {
    if (nuevos.length === 1) { celebrar({ arte: selloSvg(nuevos[0], st.sellos[nuevos[0].id], '-g'), titulo: nombreSello(nuevos[0]), texto: textoSello(nuevos[0]) }); return; }
    var ult = nuevos[nuevos.length - 1], zh = /^zh/.test(lengua());
    celebrar({ arte: '<div class="tgc-fiesta-varios">' + nuevos.slice(-3).map(function (s) { return selloSvg(s, st.sellos[s.id], '-v'); }).join('') + '</div>',
      titulo: tx('cuerpoSellosNuevos', { n: nuevos.length }), texto: frases(lista(nuevos.map(nombreSello)) + (zh ? '。' : '.'), textoSello(ult)) });
  }
  /* la tarjeta de celebración: una cola; cada una espera a «Seguir» (o a Escape) */
  function celebrar(item) { fiestaCola.push(item); if (!fiestaActiva) siguienteFiesta(); }
  function siguienteFiesta() {
    var f = $('tgc-fiesta'), it = fiestaCola.shift();
    if (fiestaActiva && fiestaActiva.postal && postalUrl) { try { URL.revokeObjectURL(postalUrl); } catch (e) {} postalUrl = null; postalBlob = null; }
    if (!it) {
      fiestaActiva = null; f.classList.remove('dentro'); debajoInerte(false);
      setTimeout(function () { if (!fiestaActiva) { f.hidden = true; f.innerHTML = ''; } }, reducido ? 0 : 260);
      /* el foco vuelve a donde estaba; si aquello ya no se puede enfocar (estaba en el perfil, que queda inerte debajo), a la flecha */
      if (antesDeFiesta && document.contains(antesDeFiesta) && typeof antesDeFiesta.focus === 'function') { try { antesDeFiesta.focus({ preventScroll: true }); } catch (e) {} }
      if (abierto && (!antesDeFiesta || antesDeFiesta === document.body || document.activeElement !== antesDeFiesta)) { try { $('tgc-back').focus({ preventScroll: true }); } catch (e) {} }
      antesDeFiesta = null;
      return;
    }
    if (!fiestaActiva) antesDeFiesta = it.antes || document.activeElement;   /* it.antes: el botón que la pidió, si al apagarse perdió el foco («Crear mi postal») */
    fiestaActiva = it;
    if (en3d() && !it.sinSonrisa) M3.sonrie(3.6);
    var ray = '';
    if (!reducido && !it.sinRayos) for (var i = 0; i < 14; i++) ray += '<i style="--a:' + (i * 360 / 14) + 'deg;animation-delay:' + (i % 3 * 0.05) + 's;background:var(' + (i % 2 ? '--n2' : '--n3') + ')"></i>';
    f.innerHTML = '<div class="tgc-fiesta-rayos" aria-hidden="true">' + ray + '</div><div class="tgc-fiesta-tarj" role="dialog" aria-modal="true" aria-labelledby="tgc-fiesta-tit">' + it.arte +
      '<h2 id="tgc-fiesta-tit"></h2><p id="tgc-fiesta-txt"></p><div class="tgc-fiesta-botones" id="tgc-fiesta-botones"></div></div>';
    $('tgc-fiesta-tit').textContent = it.titulo; $('tgc-fiesta-txt').textContent = it.texto;
    var botones = it.botones || [{ texto: tx('cuerpoSeguir'), clase: 'gold' }], caja = $('tgc-fiesta-botones');
    botones.forEach(function (b) {
      var btn = el('button', 'tgc-btn ' + (b.clase || 'ghost')); btn.type = 'button'; btn.appendChild(el('span', '', b.texto));
      btn.addEventListener('click', function () { if (b.fn) { if (b.fn() === false) return; } siguienteFiesta(); });
      caja.appendChild(btn);
    });
    f.hidden = false; void f.offsetWidth; f.classList.add('dentro'); debajoInerte(true);
    try { caja.firstChild.focus({ preventScroll: true }); } catch (e) {}
  }
  function cerrarFiesta() { if (fiestaActiva) { fiestaCola = []; siguienteFiesta(); } }

  /* ── la postal ── */
  function figuraSvgPara(R, w, h) {
    var o = R.total > 0 ? { vista: 'frente', modo: 'musculos', aspecto: st.aspecto, niveles: R.niveles, cara: true, id: 'tgc-postal-fig', viewBox: '40 8 320 784' } : { vista: 'frente', modo: 'aspecto', aspecto: st.aspecto, niveles: R.niveles, cara: true, id: 'tgc-postal-fig', viewBox: '40 8 320 784' };
    return F.svg(o).replace('width="100%" height="100%"', 'width="' + w + '" height="' + h + '"');
  }
  /* la miniatura de la tarjeta: la escena y el personaje (la foto del 3D cuando está listo; si no, el dibujo) */
  function renderPostalMini(R) {
    var m = $('tgc-postal-mini'); if (!m) return;
    var tres = en3d() && M3 && M3.preparado(), clave = [progreso(R).toFixed(2), tema, rayosDe().join(''), JSON.stringify(R.niveles), JSON.stringify(st.aspecto), tres ? '3d' : 'svg', lengua()].join('|');
    if (clave === postalMiniClave) return;
    postalMiniClave = clave;
    var cf = ESC.cfg(progreso(R), tema);
    m.innerHTML = ESC.fijo(96, 120, cf, rayosDe(), 'tgc-escm');
    if (tres) { var foto = M3.foto({ ancho: 160, alto: 320, musculos: R.total > 0, sonrisa: 0.8 }); var im = el('img', 'tgc-postal-mini-fig'); im.alt = ''; im.src = foto.toDataURL(); m.appendChild(im); }
    else {
      var caja = el('div', 'tgc-postal-mini-fig'); caja.innerHTML = figuraSvgPara(R, '100%', '100%'); m.appendChild(caja);
      if (en3d() && M3 && !postalMiniEspera) { postalMiniEspera = true; M3.listo(function () { postalMiniEspera = false; if (abierto) renderPostalMini(resumen()); }); }
    }
  }
  function imagenDe(svgTxt) {
    return new Promise(function (ok, mal) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { mal(new Error('svg')); }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgTxt); });
  }
  /* la imagen: 1080 × 1350 (4:5), la escena, el personaje, el título, las tres cifras y la marca */
  function crearPostal() {
    var R = resumen(), W = 1080, H = 1350, noche = tema === 'noche', cf = ESC.cfg(progreso(R), tema);
    var textos = [tx('cuerpoPostalLema'), tx('cuerpoPostalLDias', { n: R.diasFuerza }), tx('cuerpoPostalLMin'), tx('cuerpoPostalLKm')].join('');
    var fuentes = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('600 92px "Cormorant Garamond"', textos + '0123456789'), document.fonts.load('500 30px "DM Sans"', textos)]).catch(function () {}) : Promise.resolve();
    return fuentes.then(function () {
      return Promise.all([imagenDe(ESC.fijo(W, H, cf, rayosDe(), 'tgc-escp')),
        (en3d() && M3 && M3.preparado()) ? Promise.resolve(M3.foto({ ancho: 900, alto: 1800, musculos: R.total > 0, sonrisa: 0.8 })) : imagenDe(figuraSvgPara(R, 450, 900))]);
    }).then(function (im) {
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var x = cv.getContext('2d'), tinta = noche ? '#F6F1E7' : '#12233A';
      x.drawImage(im[0], 0, 0, W, H);
      x.drawImage(im[1], W / 2 - 225, 1085 - 900, 450, 900);
      /* el título, en la cabecera */
      x.fillStyle = tinta; x.textBaseline = 'alphabetic'; x.textAlign = 'center';
      var titulo = tx('cuerpoPostalLema'), tam = 92;
      x.font = '600 ' + tam + 'px "Cormorant Garamond", Georgia, serif';
      while (x.measureText(titulo).width > W - 120 && tam > 48) { tam -= 4; x.font = '600 ' + tam + 'px "Cormorant Garamond", Georgia, serif'; }
      x.fillText(titulo, W / 2, 132);
      /* la banda de abajo, con las tres cifras */
      var by = H - 252;
      x.fillStyle = noche ? 'rgba(15,17,23,.88)' : 'rgba(255,255,255,.94)';
      if (x.roundRect) { x.beginPath(); x.roundRect(50, by, W - 100, 202, 36); x.fill(); } else x.fillRect(50, by, W - 100, 202);
      var datos = [[fmtN(R.diasFuerza, 0), tx('cuerpoPostalLDias', { n: R.diasFuerza }), noche ? '#FF6B81' : '#C2334F'], [fmtN(R.tiempo, 0), tx('cuerpoPostalLMin'), noche ? '#3CC8D6' : '#0B7C86'], [fmtN(kmGR(), 3), tx('cuerpoPostalLKm'), noche ? '#F5C76B' : '#8A6A12']];
      datos.forEach(function (d, i) {
        var cx = 50 + (W - 100) * (i + 0.5) / 3, t2 = 30;
        x.textAlign = 'center'; x.fillStyle = d[2]; x.font = '600 100px "Cormorant Garamond", Georgia, serif'; x.fillText(d[0], cx, by + 104);
        x.fillStyle = noche ? '#F0ECE4' : '#12233A'; x.font = '500 ' + t2 + 'px "DM Sans", system-ui, sans-serif';
        while (x.measureText(d[1]).width > (W - 100) / 3 - 16 && t2 > 18) { t2 -= 2; x.font = '500 ' + t2 + 'px "DM Sans", system-ui, sans-serif'; }
        x.fillText(d[1], cx, by + 156);
      });
      x.textAlign = 'center'; x.fillStyle = tinta; x.font = '500 28px "DM Sans", system-ui, sans-serif'; x.fillText('Tenerife Go · tenerifego.app', W / 2, H - 16);
      return new Promise(function (ok, mal) {
        if (cv.toBlob) cv.toBlob(function (b) { if (b) ok(b); else mal(new Error('blob')); }, 'image/png');
        else { try { var d = cv.toDataURL('image/png'), bin = atob(d.split(',')[1]), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); ok(new Blob([u], { type: 'image/png' })); } catch (e) { mal(e); } }
      });
    });
  }
  function ficheroPostal(blob) { try { return new File([blob], 'tenerife-go-mi-semana.png', { type: 'image/png' }); } catch (e) { return null; } }
  function puedeCompartir(blob) { var f = ficheroPostal(blob); return !!(f && navigator.share && navigator.canShare && navigator.canShare({ files: [f] })); }
  function descargarPostal(blob) {
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'tenerife-go-mi-semana.png'; a.style.display = 'none'; document.body.appendChild(a); a.click();
    setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} if (a.parentNode) a.remove(); }, 4000);
  }
  function compartirPostal(blob) {
    var f = ficheroPostal(blob);
    if (f && navigator.share && navigator.canShare && navigator.canShare({ files: [f] })) {
      navigator.share({ files: [f], title: tx('cuerpoPostalLema') }).catch(function (err) { if (!err || err.name !== 'AbortError') descargarPostal(blob); });
    } else descargarPostal(blob);
  }
  function abrirPostal() {
    var b = $('tgc-postal-btn'); if (!b || b.disabled) return;
    b.disabled = true; $('tgc-postal-btn-txt').textContent = tx('cuerpoPostalPreparando');
    crearPostal().then(function (blob) {
      b.disabled = false; $('tgc-postal-btn-txt').textContent = tx('cuerpoPostalCrear');
      postalBlob = blob; postalUrl = URL.createObjectURL(blob);
      var im = el('img', 'tgc-postal-img'); im.alt = tx('cuerpoPostalAlt'); im.src = postalUrl; im.width = 1080; im.height = 1350;
      var botones = [{ texto: tx(puedeCompartir(blob) ? 'cuerpoCompartir' : 'cuerpoGuardarImagen'), clase: 'gold', fn: function () { if (postalBlob) compartirPostal(postalBlob); return false; } }, { texto: tx('cuerpoCerrarB'), clase: 'ghost' }];
      celebrar({ arte: im.outerHTML, titulo: tx('cuerpoPostalTitulo'), texto: tx('cuerpoPostalGuardar'), botones: botones, sinRayos: true, postal: true, antes: b });
    }).catch(function () { b.disabled = false; $('tgc-postal-btn-txt').textContent = tx('cuerpoPostalCrear'); toast(tx('cuerpoPostalError')); });
  }

  var islaAnimar = false;
  function renderMusculos() { var R = resumen(); renderResumen(R); renderHoy(R); renderPlan(R); renderIsla(islaAnimar); islaAnimar = false; renderSenderos(); renderLista(R); renderFigura(R); comprobarSellos(R); renderPostalMini(R); }
  function renderModo() {
    var m = modo === 'musculos', a = modo === 'aspecto', c = modo === 'comida', q = modo === 'preguntar', e = modo === 'evolucion';
    $('tgc').classList.toggle('is-aspecto', a);
    $('tgc').classList.toggle('is-comida', c);
    $('tgc').classList.toggle('is-preguntar', q);
    $('tgc').classList.toggle('is-evolucion', e);
    $('tgc-modo-m').setAttribute('aria-pressed', m ? 'true' : 'false');
    $('tgc-modo-a').setAttribute('aria-pressed', a ? 'true' : 'false');
    $('tgc-modo-c').setAttribute('aria-pressed', c ? 'true' : 'false');
    $('tgc-modo-e').setAttribute('aria-pressed', e ? 'true' : 'false');
    $('tgc-modo-p').setAttribute('aria-pressed', q ? 'true' : 'false');
    /* (#99) «Evolución», solo con el perfil, que presta sus tarjetas (en el prototipo no está) */
    $('tgc-modo-e').hidden = !perfilPresta();
    $('tgc-vista-musculos').hidden = !m;
    $('tgc-vista-aspecto').hidden = !a;
    $('tgc-vista-comida').hidden = !c;
    $('tgc-vista-evolucion').hidden = !e;
    $('tgc-vista-preguntar').hidden = !q;
    /* la escena con el personaje no pinta nada en «Comida», «Evolución» ni «Preguntar» */
    $('tgc-escena').hidden = q || c || e;
    panel.classList.toggle('sin-escena', q || c || e);
    pegada();
    pintarPrivacidad();
    if (e) { prestarPerfil(); renderFuerza(); }
  }
  /* (nota 168) el aviso del pie, según lo que se vea. En «Evolución» están el peso y los datos del perfil, que van a la cuenta si se activa
     (lo dice su propia tarjeta), y el pie decía debajo «no se sube a ninguna parte» */
  function pintarPrivacidad() {
    var k = modo === 'evolucion' ? 'cuerpoPrivacidadEvo' : 'cuerpoPrivacidad', p = $('tgc-privacidad');
    if (p.getAttribute('data-tx') !== k) p.setAttribute('data-tx', k);
    p.textContent = tx(k);
  }
  /* ── «Evolución» (#99, 10-11-2026; Jerome: «Que todo sea juntos»): «Sus datos» y «Su evolución» del perfil,
     aquí dentro. No se rehacen: el perfil (modulos/perfil.js, TG_PERFIL.prestar) mueve sus dos tarjetas a
     #tgc-evo-montaje, con todo lo suyo (sus datos, sus eventos, su cuenta), y las recupera al cerrar esta
     pantalla (devolver). Sus avisos salen en los de aquí; sus colores de Día y Noche, en estilos.css. Sin el
     perfil (el prototipo), la pestaña no sale ── */
  var prestado = false;
  function perfilPresta() { var P = window.TG_PERFIL; return !!(P && typeof P.prestar === 'function' && typeof P.devolver === 'function'); }
  function prestarPerfil() {
    if (prestado || !perfilPresta()) return;
    prestado = true;
    try { if (window.TG_PERFIL.prestar($('tgc-evo-montaje'), { toast: function (t) { toast(t); } }) === false) prestado = false; } catch (x) {}
  }
  function devolverPerfil() {
    if (!prestado) return;
    prestado = false;
    try { window.TG_PERFIL.devolver(); } catch (x) {}
  }
  function renderTodo() { aplicarTextos(); ponerTema(tema); renderModo(); renderMusculos(); renderBuscar(); renderDeporte(); renderEditor(); renderComida(); if (grupoAbierto) renderHoja(); if (modo === 'preguntar') renderAsistente(); if (movAbierto) renderMov();
    /* la sesión guiada, en otro idioma, cuando están sus nombres y sus pasos (hasta entonces, como estaba) */
    if (guiaAbierta) cargarEjercicios().then(renderGuia, function () {}); }
  /* (nota 146, 20-12-2026) las dos confirmaciones de borrado («Borrar lo anotado» de «Comida» y «Borrar los datos», al
     pie) no sobreviven a un cambio de pestaña ni a cerrar la pantalla: al volver hay que pedir el borrado otra vez.
     Antes «Sí, borrar» seguía a la vista sin haberlo pedido de nuevo. No toca nada de lo anotado */
  function cerrarConfirmaciones() {
    if (comBorrando) { comBorrando = false; renderComida(); }
    var c = $('tgc-borrar-confirm');
    if (c && !c.hidden) { c.hidden = true; $('tgc-borrar').hidden = false; }
  }
  var ropa = null;
  function repintar() { if (!abierto) return; tema = leerTema(); renderTodo(); if (ropa) ropa.cambia(modo); }
  function setModo(m) {
    if (m === modo) return;
    if (m === 'evolucion' && !perfilPresta()) return;
    cerrarConfirmaciones();
    var antes = modo;
    modo = m; if (ropa) ropa.cambia(m); renderModo(); renderFigura(); vivo3d();
    if (m === 'aspecto') traerTodo3d();
    if (m === 'musculos' || m === 'aspecto' || m === 'evolucion') { panel.scrollTop = 0; }
    if (m === 'preguntar') renderAsistente();
    if (m === 'comida') renderComida();
    /* (#99) en «Evolución» se puede cambiar el año de nacimiento, que decide las metas de la OMS y lo de los
       menores: al salir, «Músculos» y «Su deporte», otra vez */
    if (antes === 'evolucion') { renderMusculos(); renderDeporte(); }
  }

  /* ── eventos (una vez, al montar) ── */
  function zonaDe(e) { var z = e.target && e.target.closest ? e.target.closest('.tgf-z') : null; return z && z.getAttribute('data-g'); }
  function marcarHover(g) {
    panel.querySelectorAll('.tgf-z.is-hover').forEach(function (z) { z.classList.remove('is-hover'); });
    if (g) panel.querySelectorAll('#tgc-cara .tgf-z[data-g="' + g + '"]').forEach(function (z) { z.classList.add('is-hover'); });
  }
  function enganchar() {
    $('tgc-back').addEventListener('click', function () { cerrar(); });
    panel.addEventListener('scroll', pegada, { passive: true });
    $('tgc-tema').addEventListener('click', function () { ponerTema(tema === 'dia' ? 'noche' : 'dia', true); renderFigura(); renderPostalMini(resumen()); });
    $('tgc-cifras-btn').addEventListener('click', abrirCifras);
    $('tgc-cifras-link').addEventListener('click', abrirCifras);
    $('tgc-cifras-cerrar').addEventListener('click', function () { cerrarCifras(); });
    $('tgc-h-ref').addEventListener('click', abrirCifras);
    $('tgc-modo-m').addEventListener('click', function () { setModo('musculos'); });
    $('tgc-modo-a').addEventListener('click', function () { setModo('aspecto'); });
    $('tgc-modo-c').addEventListener('click', function () { setModo('comida'); });
    $('tgc-modo-e').addEventListener('click', function () { setModo('evolucion'); });
    $('tgc-modo-p').addEventListener('click', function () { setModo('preguntar'); });
    engancharAsistente();
    engancharComida();
    engancharDeporte();
    $('tgc-listo').addEventListener('click', function () { setModo('musculos'); try { $('tgc-modo-m').focus({ preventScroll: true }); } catch (e) {} });
    $('tgc-girar').addEventListener('click', girar);
    /* el toque en el dibujo: el músculo más cercano al dedo (zonaEn); en «Aspecto» no abre nada */
    var fig = $('tgc-fig');
    fig.addEventListener('click', function (e) {
      /* en 3D, el toque se atiende aquí, en «click» (llega una sola vez, después de soltar el dedo, así la hoja que
         abre no recibe ese mismo toque); tras arrastrar para girar, nada */
      if (movido3d) { movido3d = false; return; }
      if (modo !== 'musculos' || grupoAbierto || cifrasAbiertas || movAbierto) return;
      var g = zonaDe(e) || zonaEn(e.clientX, e.clientY);
      if (g) abrirHoja(g);
    });
    fig.addEventListener('pointerover', function (e) { if (modo === 'musculos' && e.pointerType === 'mouse' && !en3d()) marcarHover(zonaDe(e)); });
    fig.addEventListener('pointerleave', function () { marcarHover(null); });
    /* si la escena cambia de tamaño (al girar el móvil), el dibujo del cielo se rehace a su medida */
    if (typeof window.ResizeObserver === 'function') { try { new ResizeObserver(function () { if (abierto && !$('tgc-escena').hidden) pintarEscena(); }).observe($('tgc-cielo')); } catch (e) {} }
    window.addEventListener('resize', function () { if (abierto) encajarTitulo(); });
    try { document.fonts.addEventListener('loadingdone', function () { if (abierto) encajarTitulo(); }); } catch (e) {}
    $('tgc-lista').addEventListener('click', function (e) { var b = e.target.closest('.tgc-fila'); if (b) { abrirHoja(b.dataset.g, true); panel.scrollTop = 0; } });
    /* la semana: tocar un día enseña sus series y sus grupos debajo */
    $('tgc-dias7').addEventListener('click', function (e) {
      var b = e.target.closest('.tgc-dia'); if (!b) return;
      diaSel = b.dataset.d;
      $('tgc-dias7').querySelectorAll('.tgc-dia').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.d === diaSel ? 'true' : 'false'); });
      renderDia();
    });
    $('tgc-opciones').addEventListener('change', function (e) { var i = e.target; if (i && i.name && i.name.indexOf('tgc-') === 0) cambiarAspecto(i.name.slice(4), i.value); });
    $('tgc-azar').addEventListener('click', azar);
    $('tgc-borrar').addEventListener('click', function () { $('tgc-borrar').hidden = true; $('tgc-borrar-confirm').hidden = false; try { $('tgc-borrar-no').focus(); } catch (e) {} });
    $('tgc-borrar-no').addEventListener('click', function () { $('tgc-borrar-confirm').hidden = true; $('tgc-borrar').hidden = false; try { $('tgc-borrar').focus(); } catch (e) {} });
    $('tgc-borrar-si').addEventListener('click', function () {
      try { localStorage.removeItem(KEY); localStorage.removeItem(HOY_CLAVE); } catch (e) {}   /* también la zona y el tiempo guardados (bloque 5) */
      st = vacio(); G = null; hoyCache = null; hoyError = false; $('tgc-borrar-confirm').hidden = true; $('tgc-borrar').hidden = false;
      renderTodo(); pedirHoy(); toast(tx('cuerpoBorrado')); avisarCambio();
    });
    /* la hoja */
    $('tgc-velo').addEventListener('click', function () { if (guiaAbierta) cerrarGuia(); else if (movAbierto) cerrarMov(); else if (cifrasAbiertas) cerrarCifras(); else cerrarHoja(); });
    $('tgc-hoja-cerrar').addEventListener('click', function () { cerrarHoja(); });
    /* «Anotar movimiento» (bloque 4) */
    $('tgc-mov-btn').addEventListener('click', abrirMov);
    $('tgc-mov-cerrar').addEventListener('click', function () { cerrarMov(); });
    $('tgc-mov-tipos').addEventListener('click', function (e) { var b = e.target.closest('.tgc-tipo'); if (b) elegirMov(b.dataset.tipo); });
    $('tgc-mov-min-menos').addEventListener('click', function () { movSel.min = Math.max(1, movSel.min - 5); renderMov(); });
    $('tgc-mov-min-mas').addEventListener('click', function () { movSel.min = Math.min(MIN_MAX, movSel.min + 5); renderMov(); });
    $('tgc-mov-min').addEventListener('input', function () { var v = leerMin(); if (movSel && v !== null) { movSel.min = v; renderValores('min'); } });
    $('tgc-mov-min').addEventListener('change', function () { var v = leerMin(); if (movSel && v !== null) movSel.min = v; renderValores(); });
    /* (bloque 7) a nado, de 50 en 50 m; en los demás, de medio en medio km */
    function pasoKm() { return movDe(movSel.tipo).dist === 'm' ? 0.05 : 0.5; }
    $('tgc-mov-km-menos').addEventListener('click', function () { movSel.km = Math.max(0, km3(movSel.km - pasoKm())); renderMov(); });
    $('tgc-mov-km-mas').addEventListener('click', function () { movSel.km = Math.min(movDe(movSel.tipo).max, km3(movSel.km + pasoKm())); renderMov(); });
    $('tgc-mov-des-menos').addEventListener('click', function () { movSel.des = Math.max(0, (movSel.des || 0) - 50); renderMov(); });
    $('tgc-mov-des-mas').addEventListener('click', function () { movSel.des = Math.min(DES_MAX, (movSel.des || 0) + 50); renderMov(); });
    $('tgc-mov-des').addEventListener('input', function () { var v = leerDes(); if (movSel && v !== null) { movSel.des = v; renderValores('des'); } });
    $('tgc-mov-des').addEventListener('change', function () { var v = leerDes(); if (movSel && v !== null) movSel.des = v; renderValores(); });
    $('tgc-mov-int-m').addEventListener('click', function () { movSel.int = 'm'; renderValores(); });
    $('tgc-mov-int-v').addEventListener('click', function () { movSel.int = 'v'; renderValores(); });
    $('tgc-gr-ops').addEventListener('click', function (e) { var b = e.target.closest('.tgc-gr-op'); if (b) elegirGr(b.dataset.gr); });
    /* (bloque 8) el compañero, los senderos y el mapa (un punto lleva a su sendero; el compañero da un saltito) */
    $('tgc-comp').addEventListener('click', function (e) { var b = e.target.closest('.tgc-comp-op'); if (b) elegirComp(b.dataset.comp); });
    $('tgc-send-lista').addEventListener('click', function (e) { var b = e.target.closest('.tgc-send-op'); if (b) marcarSendero(b.dataset.id); });
    $('tgc-mapa').addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target : null; if (!t) return;
      var c = t.closest('.tgc-isla-sendero'); if (c) { irASendero(c.getAttribute('data-id')); return; }
      if (t.closest('#tgc-isla-marca')) saltito($('tgc-isla-marca'));
    });
    $('tgc-mov-km').addEventListener('input', function () { var v = leerKm(); if (movSel && v !== null) { movSel.km = v; renderValores('km'); } });
    $('tgc-mov-km').addEventListener('change', function () { var v = leerKm(); if (movSel && v !== null) movSel.km = v; renderValores(); });
    $('tgc-mov-hoy').addEventListener('click', function () { movSel.dia = 'hoy'; renderMov(); });
    $('tgc-mov-ayer').addEventListener('click', function () { movSel.dia = 'ayer'; renderMov(); });
    $('tgc-mov-guardar').addEventListener('click', anotarMov);
    $('tgc-mov-hist').addEventListener('click', function (e) { var b = e.target.closest('.tgc-hist-x'); if (b) borrarMov(Number(b.dataset.i)); });
    /* «Hoy en la isla» (bloque 5): la zona del tiempo */
    $('tgc-hoy-zona').addEventListener('change', function () { elegirZona($('tgc-hoy-zona').value); });
    $('tgc-postal-btn').addEventListener('click', abrirPostal);
    $('tgc-menos').addEventListener('click', quitarUna);
    $('tgc-guardar').addEventListener('click', function () { anotar(1); });
    $('tgc-mas3').addEventListener('click', function () { anotar(3); });
    $('tgc-hoy').addEventListener('click', function () { anotarDia = 'hoy'; renderHoja(); });
    $('tgc-ayer').addEventListener('click', function () { anotarDia = 'ayer'; renderHoja(); });
    $('tgc-hist').addEventListener('click', function (e) {
      var b = e.target.closest('.tgc-hist-x'); if (b) { borrarEntrada(Number(b.dataset.i)); return; }
      b = e.target.closest('.tgc-hist-ed'); if (!b) return;
      var x = st.series[Number(b.dataset.i)]; if (corrige && corrige.x === x) cerrarCorr(); else abrirCorr(x, false);
    });
    /* (27-12-2026) «Ver anteriores»: diez más, y el foco en la primera de ellas */
    $('tgc-hist-mas').addEventListener('click', function () {
      var habia = histN; histN += 10; renderHoja();
      var b = $('tgc-hist').querySelectorAll('.tgc-hist-ed')[habia]; try { if (b) b.focus({ preventScroll: true }); } catch (x) {}
    });
    /* …y corregir lo anotado: el lápiz de cada línea (arriba), «Corregir» en la ficha y su formulario */
    $('tgc-ej-corregir').addEventListener('click', function () { if (corrige) { cerrarCorr(); return; } var ns = notasEj(ejAbierto); abrirCorr(ns[ns.length - 1], true); });
    $('tgc-corr-menos').addEventListener('click', function () { corrige.n = Math.max(1, leerN('tgc-corr-n', corrige.n) - 1); pintarCorr(); });
    $('tgc-corr-mas').addEventListener('click', function () { corrige.n = Math.min(MAX_N, leerN('tgc-corr-n', corrige.n) + 1); pintarCorr(); });
    $('tgc-corr-n').addEventListener('change', function () { if (corrige) { corrige.n = leerN('tgc-corr-n', corrige.n); pintarCorr(); } });
    $('tgc-corr-antes').addEventListener('click', function () { corrige.d = sumar(corrige.d, -1); pintarCorr(); });
    $('tgc-corr-despues').addEventListener('click', function () { corrige.d = sumar(corrige.d, 1); pintarCorr(); });
    $('tgc-corr-guardar').addEventListener('click', guardarCorr);
    $('tgc-corr-no').addEventListener('click', cerrarCorr);
    $('tgc-corr').addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); guardarCorr(); } });
    /* los ejercicios */
    $('tgc-ej-ent').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; ejEntorno = b.dataset.v; if (ejSuyos) ejSuyos[0] = ejEntorno; renderEjLista(); });
    /* (#120) «¿Qué entreno hoy?»: abrir y cerrar; el sitio y el material se guardan al tocarlos; un grupo abre su hoja
       con el filtro del sitio (y, el primer día, el nivel inicial); «¿Por qué?», las dos respuestas con sus fuentes */
    $('tgc-plan-btn').addEventListener('click', function () {
      planAbierto = !planAbierto; if (planAbierto) { rutError = false; estError = false; } renderPlan();
      if (planAbierto && !EJ) cargarEjercicios().then(function () { if (planAbierto) renderPlan(); }, function () {});
    });
    $('tgc-plan-sitios').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || SITIOS.indexOf(b.dataset.sitio) < 0) return;
      var antes = st.sitio; st.sitio = b.dataset.sitio; matTocado = false;
      if (!guardar()) st.sitio = antes;
      renderPlan();
      try { $('tgc-plan-sitios').querySelector('[data-sitio="' + st.sitio + '"]').focus(); } catch (x) {}
    });
    $('tgc-plan-mat').addEventListener('toggle', function () {
      matTocado = true;
      /* (nota 37) si la persona la cierra sin haberla revisado, lo marcado queda revisado (la app solo la abre mientras
         no lo está, así que este cierre es de la persona) */
      if (!$('tgc-plan-mat').open && !st.matRev) { st.matRev = 1; if (!guardar()) st.matRev = 0; }
    });
    $('tgc-plan-mats').addEventListener('click', function (e) {
      var b = e.target.closest('button'), m = b && b.dataset.mat; if (MAT_CASA.indexOf(m) < 0) return;
      var antes = st.material.slice(), antesRev = st.matRev, i = st.material.indexOf(m);
      matTocado = true;   /* mientras marca, el pliegue se queda abierto */
      if (i >= 0) st.material.splice(i, 1); else st.material.push(m);
      st.matRev = 1;      /* (nota 37) lo que deje marcado vale desde ahora, también si quita alguna de las cuatro */
      if (!guardar()) { st.material = antes; st.matRev = antesRev; }
      renderPlan();
      try { $('tgc-plan-mats').querySelector('[data-mat="' + m + '"]').focus(); } catch (x) {}
    });
    $('tgc-plan-lista').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || GRUPOS.indexOf(b.dataset.g) < 0) return;
      ponFiltros(st.sitio, planUltimo && planUltimo.caso === 'nada' ? 1 : 0);
      abrirHoja(b.dataset.g, true);
    });
    $('tgc-plan-porque').addEventListener('click', function () { preguntaIdPendiente = ['frecuencia-musculo', 'dias-descanso']; setModo('preguntar'); });
    /* (nota 34) el nivel se guarda al tocarlo («A tope», solo a mayores de edad); la nota de la edad, el calentamiento y
       «sin banda» (a calistenia, mismo nivel); un ejercicio de la sesión (o una alternativa) abre su ficha */
    $('tgc-plan-niveles').addEventListener('click', function (e) {
      var b = e.target.closest('button'), n = b ? Number(b.dataset.nivel) : 0;
      if (NIVELES_RUT.indexOf(n) < 0 || (n === 4 && !adulto())) return;
      var antes = st.nivel; st.nivel = n;
      if (!guardar()) st.nivel = antes;
      renderPlan();
      try { $('tgc-plan-niveles').querySelector('[data-nivel="' + st.nivel + '"]').focus(); } catch (x) {}
    });
    $('tgc-plan-edad').addEventListener('click', function () {
      var id = this.dataset.preg;
      if (id === 'adolescentes-pesas' || id === 'mayores-ejercicio') { preguntaIdPendiente = [id]; setModo('preguntar'); }
    });
    $('tgc-ses-calentar').addEventListener('click', function () { preguntaIdPendiente = ['calentar']; setModo('preguntar'); });
    /* (nota 40) fuerza o estiramientos; la zona; «Después: estire lo que ha trabajado»; la pregunta de antes o después; un
       estiramiento (o una alternativa) abre su ficha */
    $('tgc-plan-que').addEventListener('click', function (e) {
      var b = e.target.closest('button'), v = b && b.dataset.que;
      if (v !== 'fuerza' && v !== 'estirar') return;
      planQue = v; estError = false;
      renderPlan();
      try { $('tgc-plan-que').querySelector('[data-que="' + planQue + '"]').focus(); } catch (x) {}
    });
    $('tgc-est-zonas').addEventListener('click', function (e) {
      var b = e.target.closest('button'), v = b && b.dataset.zona;
      if (!v || (v !== 'cuerpo' && v !== 'sesion' && GRUPOS.indexOf(v) < 0)) return;
      estZona = v; renderPlan();
      try { $('tgc-est-zonas').querySelector('[data-zona="' + estZona + '"]').focus(); } catch (x) {}
    });
    $('tgc-ses-estirar').addEventListener('click', function () {
      if (!sesGrupos.length) return;
      estSesGrupos = sesGrupos.slice(); estZona = 'sesion'; planQue = 'estirar'; estError = false;
      renderPlan();
      /* (27-12-2026) la primera vez, los estiramientos llegan después: el foco va a su zona en cuanto está (se perdía) */
      var foco = function () { var z = $('tgc-est-zonas').querySelector('[data-zona="sesion"]'); if (z && planQue === 'estirar') z.focus(); return !!z; };
      if (!foco()) cargarEstiramientos().then(foco, function () {});
    });
    $('tgc-est-antes').addEventListener('click', function () { preguntaIdPendiente = ['estirar']; setModo('preguntar'); });
    $('tgc-est-lista').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-id]'), x = b && EJ && EJ.porId[b.dataset.id];
      if (!x) return;
      ponFiltros(st.sitio, 0);
      abrirHoja(x.g[0], true); abrirEj(x.id);
    });
    $('tgc-ses-banda').addEventListener('click', function () {
      var antes = st.sitio; st.sitio = 'calistenia'; matTocado = false;
      if (!guardar()) st.sitio = antes;
      renderPlan();
      try { $('tgc-plan-sitios').querySelector('[data-sitio="' + st.sitio + '"]').focus(); } catch (x) {}
    });
    $('tgc-ses-lista').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-id]'), x = b && EJ && EJ.porId[b.dataset.id];
      if (!x) return;
      ponFiltros(st.sitio, 0);
      abrirHoja(x.g[0], true); abrirEj(x.id);
    });
    $('tgc-ej-niv').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; ejNivel = Number(b.dataset.v) || 0; if (ejSuyos) ejSuyos[1] = ejNivel; renderEjLista(); });
    $('tgc-ej-vid').addEventListener('click', function () { ejVideo = !ejVideo; if (ejSuyos) ejSuyos[2] = ejVideo; renderEjLista(); });
    $('tgc-ej-vervideo').addEventListener('click', verVideo);
    $('tgc-ej-buscar').addEventListener('input', function () { ejBuscar = this.value; renderEjLista(); });
    $('tgc-ej-reintentar').addEventListener('click', function () { ejError = false; renderEjLista(); });
    /* (nota 168) quitar los filtros (lo escrito se queda), el buscador de todos y su atajo junto a la figura */
    $('tgc-ej-quitar').addEventListener('click', function () { ejEntorno = 'todos'; ejNivel = 0; ejVideo = false; ejSuyos = null; renderEjLista(); try { $('tgc-ej-tit').focus({ preventScroll: true }); } catch (e) {} });
    /* con la primera letra, los grupos suben al principio: el teclado del móvil tapa media pantalla y los resultados salían debajo de él */
    $('tgc-todo-buscar').addEventListener('input', function () { var nueva = !todoBuscar && !!this.value; todoBuscar = this.value; renderBuscar(); if (nueva) $('tgc-grupos').scrollIntoView({ block: 'start' }); });
    $('tgc-todo-lista').addEventListener('click', function (e) {
      var b = e.target.closest('.tgc-ej-fila'), x = b && EJ && EJ.porId[b.dataset.id];
      if (!x) return;
      ponFiltros('', 0);
      abrirHoja(x.g[0], true); abrirEj(x.id);
    });
    $('tgc-ir-grupos').addEventListener('click', function () {
      var t = $('tgc-grupos-tit');
      try { $('tgc-grupos').scrollIntoView({ block: 'start', behavior: reducido ? 'auto' : 'smooth' }); } catch (e) { $('tgc-grupos').scrollIntoView(); }
      try { t.focus({ preventScroll: true }); } catch (e) {}
    });
    $('tgc-ej-lista').addEventListener('click', function (e) { var b = e.target.closest('.tgc-ej-fila'); if (b) abrirEj(b.dataset.id); });
    $('tgc-ej-volver').addEventListener('click', function () { volverGrupo(); });
    /* de una ficha a otra (la base o una variante): misma página, sin entrada nueva en el historial */
    function irA(id) { if (EJ && EJ.porId[id]) { ejAbierto = id; renderEj(); $('tgc-hoja').scrollTop = 0; try { $('tgc-ej-nom').focus({ preventScroll: true }); } catch (e) {} } }
    $('tgc-ej-variante').addEventListener('click', function () { irA(this.dataset.id); });
    $('tgc-ej-variantes').addEventListener('click', function (e) { var b = e.target.closest('.tgc-ej-var'); if (b) irA(b.dataset.id); });
    $('tgc-ej-cerrar').addEventListener('click', function () { cerrarHoja(); });
    $('tgc-ej-menos').addEventListener('click', function () { anotarN = Math.max(1, anotarN - 1); pintarPaso('tgc-ej'); });
    $('tgc-ej-mas').addEventListener('click', function () { anotarN = Math.min(MAX_N, anotarN + 1); pintarPaso('tgc-ej'); });
    /* (nota 146) vacío o con algo que no es un número (el campo, de tipo número, da ''): se queda lo que había, como
       los minutos del movimiento. Antes Number('') era 0, el campo saltaba a 1 y se guardaba 1 serie */
    $('tgc-ej-n').addEventListener('change', function () { var s = String($('tgc-ej-n').value || '').trim(), v = s ? Math.round(Number(s)) : NaN; anotarN = isFinite(v) ? Math.max(1, Math.min(MAX_N, v)) : anotarN; pintarPaso('tgc-ej'); });
    $('tgc-ej-hoy').addEventListener('click', function () { anotarDia = 'hoy'; pintarPaso('tgc-ej'); });
    $('tgc-ej-ayer').addEventListener('click', function () { anotarDia = 'ayer'; pintarPaso('tgc-ej'); });
    $('tgc-ej-guardar').addEventListener('click', anotarEj);
    /* (27-12-2026) la sesión, ejercicio a ejercicio. Lo primero de cada toque: si se quedó abierta de otro día, se cierra */
    $('tgc-ses-guia').addEventListener('click', abrirGuia);
    $('tgc-pag-guia').addEventListener('click', function (e) { if (guiaOlvidada()) { e.stopPropagation(); e.preventDefault(); cerrarGuia(); } else if (guiaAbierta) guiaToca(); }, true);
    $('tgc-guia-cerrar').addEventListener('click', function () { cerrarGuia(); });
    $('tgc-guia-ant').addEventListener('click', function () { guiaIr(G.i - 1); });
    $('tgc-guia-sig').addEventListener('click', function () { guiaIr(G.i + 1); });
    $('tgc-guia-si').addEventListener('click', guiaPrincipal);
    $('tgc-guia-otro').addEventListener('click', guiaOtro);
    $('tgc-guia-deshacer').addEventListener('click', guiaDeshacer);
    $('tgc-guia-vervideo').addEventListener('click', guiaVideo);
    $('tgc-guia-alts').addEventListener('click', function (e) { var b = e.target.closest('button[data-id]'); if (b) guiaCambia(b.dataset.id); });
    var escrito = function () { G.campos[guiaEj(G.i)] = { r: $('tgc-guia-reps').value, kg: $('tgc-guia-kg').value }; };
    var unaMas = function (s) {
      var n = $('tgc-guia-reps'), q = G.ejs[G.i].p, v = leerReps('tgc-guia-reps');
      n.value = String(v ? Math.max(1, Math.min(MAX_REPS, v + s)) : q.r[0]); marcarMal('tgc-guia-reps', false); escrito();
    };
    $('tgc-guia-reps-menos').addEventListener('click', function () { unaMas(-1); });
    $('tgc-guia-reps-mas').addEventListener('click', function () { unaMas(1); });
    ['tgc-guia-reps', 'tgc-guia-kg'].forEach(function (id) {
      $(id).addEventListener('input', escrito);
      /* «Listo» del teclado: se va el teclado, y no se anota nada (se puede escribir antes de hacer la serie) */
      $(id).addEventListener('keydown', function (e) { if (e.key !== 'Enter') return; e.preventDefault(); try { $('tgc-guia-si').focus({ preventScroll: true }); } catch (x) {} });
    });
    $('tgc-guia-crono').addEventListener('click', guiaCrono);
    $('tgc-guia-desc-menos').addEventListener('click', function () { guiaAjusta(-guiaPasoDesc()); });
    $('tgc-guia-desc-mas').addEventListener('click', function () { guiaAjusta(guiaPasoDesc()); });
    $('tgc-guia-son').addEventListener('click', function () { guiaSon = !guiaSon; $('tgc-guia-son').setAttribute('aria-pressed', guiaSon ? 'true' : 'false'); if (guiaSon) guiaOido(); });
    $('tgc-guia-fin-l').addEventListener('click', function (e) { var b = e.target.closest('button[data-i]'); if (b) guiaIr(Number(b.dataset.i)); });
    $('tgc-guia-fin-x').addEventListener('click', function () { cerrarGuia(); });
    $('tgc-guia-fin-cerrar').addEventListener('click', function () { cerrarGuia(); });
    $('tgc-guia-fin-estirar').addEventListener('click', function () { cerrarGuia(); $('tgc-ses-estirar').click(); });
    /* el foco no sale de la hoja mientras está abierta */
    $('tgc-hoja').addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = Array.prototype.filter.call($('tgc-hoja').querySelectorAll('button, input, [tabindex="0"]'), function (n) { return !n.disabled && n.offsetParent !== null; });
      if (!f.length) return;
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === a || document.activeElement === $('tgc-hoja-tit'))) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    });
  }

  /* ── abrir y cerrar ── */
  /* «Su cuerpo» va encima del perfil, a pantalla completa, con su flecha de vuelta al pasaporte
     (6-11-2026, bloque 2; decisión 2 de Jerome: «hoy el pasaporte ocupa media primera pantalla»). Del
     1 al 6 de noviembre iba dentro de la pestaña Cuerpo del perfil (incrustar); ya no: la tarjeta de
     la pestaña abre esta pantalla (modulos/perfil.js) */
  function montar() {
    if (panel) return;
    var estilo = document.createElement('style');
    estilo.id = 'cuerpo-estilos';
    estilo.textContent = ESTILOS;
    document.head.appendChild(estilo);
    panel = document.createElement('div');
    panel.id = 'cuerpo-panel';
    panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-labelledby', 'tgc-titulo');
    panel.setAttribute('data-tema', tema);
    panel.innerHTML = CUERPO;
    TEXTOS.forEach(function (t) {
      var n = panel.querySelector(t[0]);
      if (n) n.setAttribute(t[1] === 'tx' ? 'data-tx' : 'data-tx-' + t[1], t[2]);
    });
    document.body.appendChild(panel);
    enganchar();
  }
  /* el perfil queda debajo: inerte mientras «Su cuerpo» está encima */
  function perfilDebajo(si) { var p = document.getElementById('perfil-panel'); if (p) p.inert = !!si && !p.hidden; }
  function abrir(op) {
    montar();
    st = leer();
    repasarEstiramientos(false);          /* (nota 146) lo anotado antes de la marca de los estiramientos: una vez */
    tema = leerTema();
    var modoAntes = modo;
    if (op && (op.modo === 'aspecto' || op.modo === 'musculos' || op.modo === 'comida' || op.modo === 'preguntar' || op.modo === 'evolucion')) modo = op.modo;
    if (op && typeof op.pregunta === 'string') { modo = 'preguntar'; preguntaPendiente = op.pregunta; }
    if (modo === 'evolucion' && !perfilPresta()) modo = 'musculos';
    if (!abierto || modo !== modoAntes) cerrarConfirmaciones();      /* (nota 146) también si se llega aquí con otra pestaña */
    if (!abierto) {
      diaSel = null; vista = 'frente'; movSel = null;
      /* la entrada (el sol que asoma, las barras que crecen y la rejilla que aparece): una vez, al abrir */
      var t = $('tgc'); t.classList.add('tgc-entra'); clearTimeout(entraReloj);
      entraReloj = setTimeout(function () { t.classList.remove('tgc-entra'); }, 1800);
      escEntrada = true;
      antesDeAbrir = document.activeElement;
      abierto = true;
      panel.hidden = false;
      panel.scrollTop = 0; pegada();
      perfilDebajo(true);
      /* el botón «atrás» del móvil cierra esta pantalla, no la app ni el perfil. La entrada lleva
         también tgPerfil: el perfil, que está debajo, no se cierra al volver a una entrada suya o de
         lo que tiene encima (modulos/perfil.js mira e.state.tgPerfil en su popstate) */
      if (conHistoria && !historia) { try { history.pushState({ tgPerfil: 1, tgCuerpo: 1 }, ''); historia = true; } catch (e) {} }
    }
    renderTodo();
    montar3d(); vivo3d();
    if (modo === 'aspecto') traerTodo3d();
    pedirHoy(); pedirTrazado();           /* el tiempo de la zona (si lo guardado tiene más de 30 min) y el trazado oficial, si está */
    if (!fiestaActiva) { try { $('tgc-back').focus({ preventScroll: true }); } catch (e) {} }   /* con una celebración recién puesta (renderTodo), el foco se queda en ella */
    soltarSellos();                       /* sellos que esperaban a que se cerrara una hoja cuando se cerró la pantalla */
    /* (#99) desde «Anotar movimiento» de «Su evolución», cuando se veía en el perfil: la hoja, encima */
    if (op && op.mov === true && !fiestaActiva) abrirMov();
  }
  /* la cabecera va en cristal sobre la escena y se vuelve opaca al bajar (o sin escena) */
  function pegada() {
    var esc = $('tgc-escena'), tope = esc.hidden ? 0 : Math.max(0, esc.offsetHeight - $('tgc-top').offsetHeight);
    /* en «Aspecto» la escena se queda pegada arriba, a la vista: la cabecera sigue en cristal */
    $('tgc').classList.toggle('pegada', modo !== 'aspecto' && panel.scrollTop > tope);
  }
  /* con una hoja abierta, lo de debajo (la pantalla y la barra de modos) queda inerte */
  function debajoInerte(si) { $('tgc').inert = !!si; $('tgc-modos').inert = !!si; }
  function cerrar(sinHistoria) {
    if (!abierto) return;
    cerrarConfirmaciones();               /* (nota 146) al volver a abrir, el borrado hay que pedirlo otra vez */
    /* (nota 168) las entradas del historial que hay encima de la suya se quitan con ella, de una vez: la de la hoja abierta (y la de su
       ficha). Se quedaban, y el «atrás» siguiente no hacía nada */
    var pasos = (movHistoria ? 1 : 0) + (cifrasHistoria ? 1 : 0) + (hojaHistoria ? 1 : 0) + (ejHistoria ? 1 : 0) + (guiaHistoria ? 1 : 0);
    if (guiaAbierta) cerrarGuia(true);
    if (movAbierto) cerrarMov(true);
    if (cifrasAbiertas) cerrarCifras(true);
    if (grupoAbierto) cerrarHoja(true);
    abierto = false;
    if (ropa) pasos += ropa.pasos();      /* y las páginas de dentro, con un modo puesto */
    cerrarFiesta();                       /* la celebración que hubiera, fuera (lo que esperaba sigue esperando) */
    if (todoBuscar) { todoBuscar = ''; $('tgc-todo-buscar').value = ''; renderBuscar(); }      /* (nota 168) lo buscado no espera a la próxima vez */
    devolverPerfil();                     /* (#99) «Sus datos» y «Su evolución», de vuelta al perfil */
    panel.hidden = true;
    vivo3d();
    $('tgc-toast').classList.remove('show');
    vaciarCharla();
    perfilDebajo(false);
    if (historia && !sinHistoria) { try { atrasPendiente = true; if (pasos) history.go(-1 - pasos); else history.back(); } catch (x) { atrasPendiente = false; } }
    historia = false;
    /* el foco, a lo que lo tenía; (#99) si ya no se ve (el botón «Anotar movimiento» de «Su evolución», cuando se veía
       en el perfil, se va con las tarjetas, que al volver quedan ocultas), a «Abrir» de la tarjeta de «Su cuerpo» */
    var vuelta = antesDeAbrir && document.contains(antesDeAbrir) && antesDeAbrir.getClientRects().length ? antesDeAbrir : document.getElementById('tgp-cuerpo-abrir');
    if (vuelta && typeof vuelta.focus === 'function') { try { vuelta.focus({ preventScroll: true }); } catch (x) {} }
    antesDeAbrir = null;
  }
  /* «atrás»: primero la ficha, luego la hoja, luego la pantalla. El back() de cerrar() también llega
     aquí. Se mira adónde se vuelve (e.state, con las marcas que se ponen al abrir): con un «atrás» de
     varios pasos de golpe (en el navegador, manteniéndolo pulsado) se cierra de una vez todo lo que
     quedaba encima, y nada más: cerrar lo que va encima de «Su cuerpo» (el panel SOS, que pone sus
     propias entradas; las respuestas enlazan a sus guías) vuelve a una entrada con tgCuerpo y no la
     cierra. «Las cifras» (bloque 2) pone su propia marca, tgCuerpoCifras */
  window.addEventListener('popstate', function (e) {
    if (atrasPendiente) { atrasPendiente = false; return; }
    var s = (e && e.state) || {};
    /* una entrada del panel SOS (tgSos), que va encima: es suya. Con una guia abierta pone dos, y el
       primer «atras» vuelve a la de su inicio, que no lleva las marcas de «Su cuerpo» (3 de
       noviembre de 2026: sin esto, ese «atras» cerraba la hoja o la pantalla de debajo) */
    if (s.tgSos) return;
    if (ejAbierto && !s.tgCuerpoEj) { ejHistoria = false; volverGrupo(true); }
    if (grupoAbierto && !s.tgCuerpoHoja) { hojaHistoria = false; ejHistoria = false; cerrarHoja(true); }
    if (cifrasAbiertas && !s.tgCuerpoCifras) { cifrasHistoria = false; cerrarCifras(true); }
    if (movAbierto && !s.tgCuerpoMov) { movHistoria = false; cerrarMov(true); }
    if (guiaAbierta && !s.tgCuerpoGuia) { guiaHistoria = false; cerrarGuia(true); }
    if (s.tgCuerpo || !abierto) return;
    historia = false;
    cerrar(true);
  });
  /* Escape: la hoja y luego la pantalla (salvo que haya algo de la app encima: la ficha de la cuenta) */
  window.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !abierto) return;
    var m = document.getElementById('auth-modal-backdrop');
    if (m && m.classList.contains('show')) return;
    /* el panel SOS va encima (las respuestas enlazan a sus guías): ese Escape es suyo */
    var sos = document.getElementById('sos-panel');
    if (sos && !sos.hidden) return;
    if (document.querySelector('#mo-hoy.open.alto')) return;   /* …y con un modo puesto, el SOS es una pagina suya (nota 163) */
    /* y no lo oye nadie más, tampoco en window: el Escape del perfil, si se enganchó después que
       este, ya no vería la hoja abierta y cerraría también el perfil */
    e.stopImmediatePropagation();
    if (fiestaActiva) cerrarFiesta(); else if (corrige) cerrarCorr(); else if (ejAbierto) volverGrupo(); else if (grupoAbierto) cerrarHoja(); else if (cifrasAbiertas) cerrarCifras(); else if (movAbierto) cerrarMov(); else if (guiaAbierta) cerrarGuia(); else cerrar();
  }, true);
  try { TG_IDIOMA.registrar('cuerpo', function () { if (abierto) renderTodo(); }); } catch (e) {}

  /* ── el asistente (parte 6): el modo «Preguntar» ──
     Respuestas escritas de antemano, con sus fuentes, en datos/asistente-<idioma>.json (se piden al
     abrir el modo; si falta el idioma, el castellano). El motor (TG_BUSCADOR) encuentra la respuesta
     que corresponde a lo escrito; no genera texto. Lo escrito no se guarda ni se envía: la charla
     vive en memoria mientras la pantalla está abierta. Antes que nada, el filtro de urgencias. */
  var ASIS = null, ASIS_IDIOMA = null, asisCarga = null, asisError = false, buscador = null, preguntaPendiente = null;
  /* (#120) preguntas del catálogo por su id, ya hechas al llegar (el «¿Por qué?» de «¿Qué entreno hoy?») */
  var preguntaIdPendiente = null;
  var charla = [];   /* [{ q, id, caso }] solo en memoria */
  var SUGERIDAS = ['mi-semana', 'que-entreno-hoy', 'cuanto-ejercicio', 'cuanta-proteina', 'agujetas', 'calor-entrenar', 'principiante', 'senderismo-preparar',
                   'cuantas-series', 'cuanto-dormir', 'nadar-en-el-mar', 'musculos-pequenos', 'vacaciones-mantener', 'cuanta-agua'];

  function cargarAsistente() {
    var l = lengua();
    if (ASIS && ASIS_IDIOMA === l) return Promise.resolve();
    if (asisCarga) return asisCarga;
    asisError = false;
    asisCarga = pedirJSON('asistente-' + l + '.json').catch(function () { return l === 'es' ? Promise.reject(new Error('es')) : pedirJSON('asistente-es.json'); })
      .then(function (d) {
        if (!d || !Array.isArray(d.respuestas)) throw new Error('datos');
        ASIS = indexarAsistente(d); ASIS_IDIOMA = l;
        buscador = window.TG_BUSCADOR ? window.TG_BUSCADOR.crear({ idioma: l, respuestas: ASIS.lista }) : null;
      }, function (e) { asisError = true; throw e; });
    var fin = function () { asisCarga = null; };
    asisCarga.then(fin, fin);
    return asisCarga;
  }
  /* cada fila se comprueba al leerla: solo texto, enlaces conocidos y https */
  function indexarAsistente(d) {
    var porId = {}, lista = [];
    function txt(v, n) { return typeof v === 'string' ? v.slice(0, n || 600) : ''; }
    function txts(v, n) { return Array.isArray(v) ? v.filter(function (x) { return typeof x === 'string'; }).map(function (x) { return x.slice(0, n || 300); }) : []; }
    function cuerpo(r) { return r && typeof r === 'object' ? { t: txt(r.t), p: txts(r.p, 400), c: txt(r.c), n: txt(r.n) } : null; }
    d.respuestas.forEach(function (x) {
      if (!x || !esId(x.id) || porId[x.id]) return;
      var tipo = ['info', 'calculo', 'derivar', 'urgencia', 'app'].indexOf(x.tipo) >= 0 ? x.tipo : 'info';
      var r = { id: x.id, tipo: tipo, cat: txt(x.cat, 40), edad: ['todos', 'adultos', 'menores'].indexOf(x.edad) >= 0 ? x.edad : 'todos',
                q: txt(x.q, 200), v: txts(x.v, 200), k: txts(x.k, 60), u: txts(x.u, 1200), cert: ['alta', 'moderada', 'baja'].indexOf(x.cert) >= 0 ? x.cert : null,
                rel: txts(x.rel, 80).filter(esId), links: [], f: [] };
      if (tipo === 'calculo') {
        r.casos = {};
        var c = x.r && x.r.casos; if (c && typeof c === 'object') Object.keys(c).forEach(function (k) { if (/^[a-z_]+$/.test(k)) r.casos[k] = cuerpo(c[k]); });
      } else r.r = cuerpo(x.r);
      (Array.isArray(x.links) ? x.links : []).forEach(function (l) {
        if (!l || typeof l !== 'object') return;
        var k = Object.keys(l)[0], v = l[k];
        if (k === 'g' && GRUPOS.indexOf(v) >= 0) r.links.push({ g: v });
        else if (k === 'ej' && esId(v)) r.links.push({ ej: v });
        else if (k === 'sos' && /^[a-z]+$/.test(String(v))) r.links.push({ sos: v });
        else if (k === 'tel' && ['112', '024', '016'].indexOf(String(v)) >= 0) r.links.push({ tel: String(v) });
        else if (k === 'modo' && (v === 'aspecto' || v === 'musculos')) r.links.push({ modo: v });
        else if (k === 'q' && esId(v)) r.links.push({ q: v });
      });
      /* hasta 3 fuentes por respuesta (4 en las calculadas, que juntan varios casos) */
      (Array.isArray(x.f) ? x.f : []).slice(0, tipo === 'calculo' ? 4 : 3).forEach(function (q) {
        if (q && typeof q.titulo === 'string' && typeof q.url === 'string' && /^https:\/\//.test(q.url)) r.f.push({ titulo: q.titulo.slice(0, 200), url: q.url, fecha: txt(q.fecha, 10), tipo: txt(q.tipo, 12), leido: q.resumen === true ? '' : txt(q.leido, 320), resumen: q.resumen === true });
      });
      if (!r.q || (tipo !== 'calculo' && !(r.r && r.r.t))) return;
      porId[r.id] = r; lista.push(r);
    });
    return { porId: porId, lista: lista, revisado: typeof d.revisado === 'string' ? d.revisado.slice(0, 120) : '' };
  }

  /* ── las respuestas calculadas con lo anotado en este dispositivo ── */
  function calcular(id) {
    var R = resumen(), e = edad();
    function nombres(gs) { return lista(gs.map(nombre)); }
    if (id === 'mi-semana') {
      var hechos = GRUPOS.filter(function (g) { return R.series[g] > 0; });
      /* (bloque 4) los minutos y los km de la semana; sin movimiento, min vale null y el párrafo que lo
         nombra no sale (tarjetaRespuesta) */
      /* (bloque 7) el movimiento, deporte a deporte, con su distancia («Senderismo: 270 min y 18,5 km»), y los
         minutos que cuentan para la meta (de adulto, los intensos por dos) de cuántos; sin movimiento, mov vale
         null y el párrafo que lo nombra no sale (tarjetaRespuesta) */
      var movs = MOV_IDS.filter(function (t) { return R.deps[t]; }).map(function (t) { return dosPuntos(nombreMov(t), queMov(t, R.deps[t].min, R.deps[t].km)); });
      return { caso: R.total ? 'algo' : 'nada', vars: { series: R.total, grupos: R.grupos, dias: R.diasFuerza, lista: nombres(hechos), mov: movs.length ? lista(movs) : null, min: R.min, meta: metaMin() } };
    }
    if (id === 'que-entreno-hoy') {
      /* (#120, 12-11-2026) el mismo cálculo que «¿Qué entreno hoy?» de «Músculos» (planHoy, en ui.js): lo que no se
         ha trabajado en 7 días; con todo trabajado, la segunda vez de la semana; lo de hoy o de ayer descansa. Delante,
         los prioritarios de su deporte (aquí, aunque no se esté en «Músculos»). Los grupos salen también como botones */
      var dep = deporteActual(), P = planHoy(R, dep ? dep.prio : []);
      var c = P.caso === 'faltan' ? { caso: 'faltan', vars: { lista: nombres(P.grupos), n: P.grupos.length } }
        : P.caso === 'segunda' ? { caso: 'segunda', vars: { lista: nombres(P.grupos) } }
        : P.caso === 'descanso' ? { caso: 'descanso', vars: { lista: nombres(P.quedan) } }
        : { caso: P.caso, vars: {} };
      c.grupos = P.grupos; c.plan = P.caso;
      return c;
    }
    if (id === 'cumplo-recomendacion') {
      if (e === null) return { caso: 'sin_edad', vars: { dias: R.diasFuerza, meta: 2 } };
      var meta = e < 18 ? 3 : 2;
      return { caso: R.diasFuerza >= meta ? 'cumple' : 'falta', vars: { dias: R.diasFuerza, meta: meta } };
    }
    if (id === 'musculo-olvidado') {
      var nunca = GRUPOS.filter(function (g) { return !R.ultima[g]; });
      if (nunca.length) return { caso: 'nunca', vars: { lista: nombres(nunca), n: nunca.length } };
      var peor = GRUPOS.slice().sort(function (a, b) { return R.ultima[a] < R.ultima[b] ? -1 : 1; })[0];
      return { caso: 'uno', vars: { grupo: nombre(peor), cuando: cuando(R.ultima[peor]) } };
    }
    if (id === 'mi-proteina') {
      var kg = null;
      try {
        var p = JSON.parse(localStorage.getItem('tenerife.perfil')), m = p && Array.isArray(p.medidas) ? p.medidas.slice().sort(function (a, b) { return a.d < b.d ? 1 : -1; })[0] : null;
        if (m && typeof m.kg === 'number' && m.kg >= 20 && m.kg <= 300) kg = m.kg;
      } catch (x) {}
      /* a un menor no se le dan cifras (la respuesta es de adultos; aquí solo se llega por un enlace) */
      if (e !== null && e < 18) return { caso: 'menor', vars: {} };
      if (kg === null) return { caso: 'sin_peso', vars: {} };
      /* de 65 años en adelante, la referencia de la ESPEN y PROT-AGE para mayores sanos: al menos 1,0-1,2 g por kilo */
      var em = edadMax();
      if (em !== null && em >= 65) return { caso: 'mayor', vars: { peso: Math.round(kg), min: Math.round(1.0 * kg), max: Math.round(1.2 * kg) } };
      return { caso: 'con_peso', vars: { peso: Math.round(kg), general: Math.round(0.83 * kg), min: Math.round(1.2 * kg), max: Math.round(2.0 * kg) } };
    }
    return { caso: 'nada', vars: {} };
  }
  function rellena(s, vars) { return String(s || '').replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? String(vars[k]) : ''; }); }

  /* ── responder: urgencia, respuesta clara, sugerencias o nada ── */
  /* un saludo o un «gracias» no es una pregunta: se contesta con las sugerencias */
  var SALUDO = /^(hola|buenas|buenos dias|buenas tardes|buenas noches|hello|hi|hey|bonjour|salut|hallo|guten tag|ciao|salve|hoi|goedendag|\u4f60\u597d|\u60a8\u597d|\u55e8|\u0437\u0434\u0440\u0430\u0432\u0435\u0439|\u0437\u0434\u0440\u0430\u0432\u0435\u0439\u0442\u0435|czesc|dzien dobry|buna|buna ziua|buna dimineata|buna seara|salutare|gracias|thanks|thank you|merci|danke|grazie|bedankt|dank u|\u8c22\u8c22|\u8b1d\u8b1d|\u0431\u043b\u0430\u0433\u043e\u0434\u0430\u0440\u044f|dziekuje|multumesc|multumesc mult|va multumesc|mersi|mersi mult|ok|vale)[!. ]*$/i;
  function responder(texto) {
    texto = String(texto || '').replace(/\s+/g, ' ').trim().slice(0, 200);
    if (!texto || !ASIS || !buscador) return null;
    /* las dos formas: sin tildes (dzien dobry) y tal cual (здравейте: al quitar los acentos, la й pierde su breve) */
    if (SALUDO.test(window.TG_BUSCADOR.normaliza(texto)) || SALUDO.test(texto.toLowerCase())) {
      charla.push({ q: texto, id: null, urgente: false, otras: sugeridasIds(4), nada: false, saludo: true });
      if (charla.length > 30) charla.shift();
      renderCharla(true); return null;
    }
    var e = edad(), b = buscador.buscar(texto, { edad: e });
    var turno = { q: texto, id: null, urgente: false, otras: [], nada: false };
    if (b.urgente && ASIS.porId[b.urgente]) { turno.id = b.urgente; turno.urgente = true; }
    else if (b.mejor && ASIS.porId[b.mejor.id]) { turno.id = b.mejor.id; turno.otras = b.otras.map(function (o) { return o.id; }); }
    else if (b.pista === 'dudosa') turno.otras = b.otras.map(function (o) { return o.id; });
    else { turno.nada = true; turno.otras = b.otras.filter(function (o) { return o.rel > 0.6; }).map(function (o) { return o.id; }); }
    charla.push(turno);
    if (charla.length > 30) charla.shift();
    renderCharla(true);
    return turno;
  }
  function preguntarId(id) {
    var r = ASIS && ASIS.porId[id]; if (!r) return;
    charla.push({ q: r.q, id: id, urgente: r.tipo === 'urgencia', otras: [], nada: false, directa: true });
    if (charla.length > 30) charla.shift();
    renderCharla(true);
  }
  function vaciarCharla() { charla = []; if (panel && $('tgc-charla')) renderCharla(false); }

  /* ── pintar ── */
  function chipPregunta(id) {
    var r = ASIS.porId[id]; if (!r) return null;
    var b = el('button', 'tgc-chip-preg', r.q); b.type = 'button'; b.dataset.id = id;
    b.setAttribute('aria-label', tx('cuerpoAsisPregChip', { q: r.q }));
    return b;
  }
  function enlace(l) {
    var b;
    if (l.tel) { b = el('a', 'tgc-btn gold tgc-enlace', tx('cuerpoAsisLlamar', { n: l.tel })); b.href = 'tel:' + l.tel; return b; }
    b = el('button', 'tgc-btn sm tgc-enlace'); b.type = 'button';
    if (l.g) { b.textContent = tx('cuerpoAsisVerGrupo', { grupo: nombre(l.g) }); b.dataset.g = l.g; }
    else if (l.ej) { b.textContent = tx('cuerpoAsisVerEj'); b.dataset.ej = l.ej; }
    else if (l.sos) { if (!haySOS()) return null; b.textContent = tx('cuerpoAsisSos'); b.dataset.sos = l.sos; }
    else if (l.modo) { b.textContent = tx(l.modo === 'aspecto' ? 'cuerpoAsisVerAspecto' : 'cuerpoAsisVerMusculos'); b.dataset.modo = l.modo; }
    /* una pregunta enlazada pasa el mismo filtro de edad que las relacionadas (una de adultos no se ofrece a un menor) */
    else if (l.q) { if (!ASIS.porId[l.q] || !pasaEdad(ASIS.porId[l.q])) return null; b.textContent = ASIS.porId[l.q].q; b.dataset.id = l.q; b.className = 'tgc-chip-preg'; }
    else return null;
    return b;
  }
  function tarjetaRespuesta(turno) {
    var r = ASIS.porId[turno.id], caja = el('div', 'tgc-resp' + (turno.urgente ? ' es-urgente' : ''));
    var cuerpo = r.r, vars = {}, grupos = [], plan = '';
    if (r.tipo === 'calculo') { var c = calcular(r.id); cuerpo = r.casos[c.caso] || r.casos.nada || null; vars = c.vars; grupos = c.grupos || []; plan = c.plan || ''; }
    if (turno.urgente) {
      var cab = el('p', 'tgc-resp-urg', tx('cuerpoAsisUrgencia'));
      caja.appendChild(cab);
      caja.appendChild(enlace({ tel: '112' }));
    }
    if (!cuerpo) return caja;
    caja.appendChild(el('p', 'tgc-resp-t', rellena(cuerpo.t, vars)));
    /* un párrafo que nombra un dato que no hay (la variable vale null) no sale */
    var ps = cuerpo.p.filter(function (p) { return !(String(p || '').match(/\{(\w+)\}/g) || []).some(function (k) { return vars[k.slice(1, -1)] === null; }); });
    if (ps.length) { var ul = el('ul', 'tgc-resp-p'); ps.forEach(function (p) { ul.appendChild(el('li', '', rellena(p, vars))); }); caja.appendChild(ul); }
    if (cuerpo.c) {
      var cc = el('div', 'tgc-resp-c'); cc.appendChild(el('b', '', tx('cuerpoAsisConsultar'))); cc.appendChild(el('p', '', rellena(cuerpo.c, vars))); caja.appendChild(cc);
    }
    if (cuerpo.n) caja.appendChild(el('p', 'tgc-resp-n', rellena(cuerpo.n, vars)));
    var ls = el('div', 'tgc-resp-links');
    r.links.forEach(function (l) { if (turno.urgente && l.tel === '112') return; var b = enlace(l); if (b) ls.appendChild(b); });
    /* (#120) los grupos que tocan hoy: cada uno abre su hoja con el sitio de hoy (y, el primer día, el nivel inicial) */
    grupos.forEach(function (g) { var b = enlace({ g: g }); if (b) { b.dataset.plan = plan; ls.appendChild(b); } });
    if (ls.childNodes.length) caja.appendChild(ls);
    if (r.f.length) {
      var det = el('details', 'tgc-resp-f'), sum = el('summary');
      sum.appendChild(el('span', '', tx('cuerpoAsisFuentes', { n: r.f.length })));
      if (r.cert) { var cert = el('span', 'tgc-cert c-' + r.cert, tx('cuerpoAsisCert_' + r.cert)); cert.title = tx('cuerpoAsisCertAyuda'); sum.appendChild(cert); }
      det.appendChild(sum);
      var fl = el('ul');
      r.f.forEach(function (q) {
        var li = el('li'), a = el('a', '', q.titulo); a.href = q.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; li.appendChild(a);
        if (q.fecha) li.appendChild(el('span', 'tgc-resp-fecha', ' · ' + q.fecha));
        /* (12-11-2026) lo leído va entre comillas; si quien lo copió ya las puso («…» […] «…»), tal cual: antes salían dobles,
           ««…»», en 163 citas de cada idioma */
        if (q.leido) { var ql = el('p', 'tgc-resp-leido'); ql.appendChild(el('b', '', tx('cuerpoAsisLeido') + ': ')); ql.appendChild(document.createTextNode(/^«/.test(q.leido) ? q.leido : '«' + q.leido + '»')); li.appendChild(ql); }
        /* sin cita literal guardada (la fuente se leyó en la ronda del 24-10 y queda su resumen): se dice, no se inventa una cita */
        else if (q.resumen) li.appendChild(el('p', 'tgc-resp-leido tgc-resp-resumen', tx('cuerpoAsisResumen')));
        fl.appendChild(li);
      });
      det.appendChild(fl);
      if (r.cert) det.appendChild(el('p', 'tgc-resp-certayuda', tx('cuerpoAsisCertAyuda')));
      caja.appendChild(det);
    }
    var rel = r.rel.filter(function (x) { return ASIS.porId[x] && pasaEdad(ASIS.porId[x]); }).slice(0, 3);
    if (rel.length) {
      var rc = el('div', 'tgc-resp-rel'); rc.appendChild(el('p', 'tgc-ayuda', tx('cuerpoAsisTambien')));
      var rl = el('div', 'tgc-sugeridas'); rel.forEach(function (x) { var b = chipPregunta(x); if (b) rl.appendChild(b); }); rc.appendChild(rl);
      caja.appendChild(rc);
    }
    return caja;
  }
  function pasaEdad(r) { var e = edad(); if (e === null) return r.edad !== 'menores'; return !((r.edad === 'adultos' && e < 18) || (r.edad === 'menores' && e >= 18)); }
  function renderCharla(bajar) {
    var ol = $('tgc-charla'); ol.textContent = '';
    charla.forEach(function (t, i) {
      var li = el('li', 'tgc-turno');
      var yo = el('p', 'tgc-yo', t.q); yo.setAttribute('lang', document.documentElement.lang || lengua()); li.appendChild(yo);
      if (t.id) li.appendChild(tarjetaRespuesta(t));
      else {
        var caja = el('div', 'tgc-resp es-vacia');
        caja.appendChild(el('p', 'tgc-resp-t', tx(t.saludo ? 'cuerpoAsisHola' : t.nada ? 'cuerpoAsisNoSe' : 'cuerpoAsisQuiza')));
        li.appendChild(caja);
      }
      if (t.otras.length && !t.directa) {
        var sg = el('div', 'tgc-sugeridas');
        if (t.id) sg.appendChild(el('p', 'tgc-ayuda', tx('cuerpoAsisQuiza')));
        t.otras.forEach(function (x) { var b = chipPregunta(x); if (b) sg.appendChild(b); });
        if (sg.childNodes.length > (t.id ? 1 : 0)) li.appendChild(sg);
      }
      if (i === charla.length - 1) li.setAttribute('tabindex', '-1');
      ol.appendChild(li);
    });
    $('tgc-sugeridas').hidden = charla.length > 0;
    $('tgc-asis-lema').hidden = charla.length > 0;
    var v = $('tgc-asis-vaciar'); if (v) v.hidden = !charla.length;
    if (bajar && ol.lastChild) {
      try { ol.lastChild.scrollIntoView({ block: 'start', behavior: reducido ? 'auto' : 'smooth' }); } catch (e) {}
      try { ol.lastChild.focus({ preventScroll: true }); } catch (e) {}
    }
  }
  /* dos de las calculadas, si las hay, y las demás al azar: cada vez una mezcla distinta */
  function sugeridasIds(n) {
    var ids = SUGERIDAS.filter(function (id) { return ASIS.porId[id] && pasaEdad(ASIS.porId[id]); });
    var calc = ids.filter(function (id) { return ASIS.porId[id].tipo === 'calculo'; }).slice(0, 2);
    var resto = ids.filter(function (id) { return calc.indexOf(id) < 0; });
    for (var i = resto.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = resto[i]; resto[i] = resto[j]; resto[j] = t; }
    return calc.concat(resto).slice(0, n);
  }
  function renderSugeridas() {
    var caja = $('tgc-sugeridas'); caja.textContent = '';
    sugeridasIds(6).forEach(function (id) { caja.appendChild(chipPregunta(id)); });
  }
  function renderAsistente() {
    var estado = $('tgc-asis-estado'), form = $('tgc-preg-form');
    if (!$('tgc-asis-vaciar')) {
      var v = el('button', 'tgc-link', tx('cuerpoAsisVaciar')); v.type = 'button'; v.id = 'tgc-asis-vaciar'; v.hidden = true;
      v.addEventListener('click', function () { vaciarCharla(); try { $('tgc-preg').focus(); } catch (e) {} });
      $('tgc-asis-pie').parentNode.insertBefore(v, $('tgc-asis-pie'));
    }
    $('tgc-asis-vaciar').textContent = tx('cuerpoAsisVaciar');
    if (ASIS && ASIS_IDIOMA === lengua()) {
      estado.textContent = ASIS.revisado || tx('cuerpoAsisRevisado'); $('tgc-asis-reintentar').hidden = true; form.hidden = false;
      renderSugeridas(); renderCharla(false);
      if (preguntaPendiente) { var q = preguntaPendiente; preguntaPendiente = null; responder(q); }
      if (preguntaIdPendiente) { var ids = preguntaIdPendiente; preguntaIdPendiente = null; ids.forEach(preguntarId); }
      return;
    }
    form.hidden = true; $('tgc-asis-reintentar').hidden = true;
    estado.textContent = tx('cuerpoAsisCargando');
    var l = lengua();
    cargarAsistente().then(function () { if (modo === 'preguntar' && lengua() === l) renderAsistente(); },
      function () { if (modo !== 'preguntar') return; estado.textContent = tx('cuerpoAsisError'); $('tgc-asis-reintentar').hidden = false; });
  }
  function engancharAsistente() {
    $('tgc-preg-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var i = $('tgc-preg'), q = i.value;
      if (!q.trim() || !ASIS) return;
      i.value = '';
      responder(q);
    });
    $('tgc-asis-reintentar').addEventListener('click', function () { asisError = false; renderAsistente(); });
    $('tgc-vista-preguntar').addEventListener('click', function (e) {
      var b = e.target.closest('button, a'); if (!b) return;
      if (b.classList.contains('tgc-chip-preg')) { preguntarId(b.dataset.id); return; }
      if (b.dataset.g) {
        if (b.dataset.plan) ponFiltros(st.sitio, b.dataset.plan === 'nada' ? 1 : 0);
        setModo('musculos'); abrirHoja(b.dataset.g); return;
      }
      if (b.dataset.ej) {
        var id = b.dataset.ej;
        setModo('musculos');
        cargarEjercicios().then(function () {
          var x = EJ && EJ.porId[id]; if (!x) return;
          abrirHoja(x.g[0]); abrirEj(id);
        }, function () {});
        return;
      }
      if (b.dataset.sos) { abrirGuiaSOS(b.dataset.sos); return; }
      if (b.dataset.modo) { setModo(b.dataset.modo); return; }
    });
  }

  /* ── «Su deporte» (parte 4) ──
     El deporte elegido se guarda en tenerife.cuerpo (st.deporte, solo en el dispositivo). Sus grupos
     prioritarios (DEPORTES, que construir.py saca de deportes/deportes.json) se marcan en el personaje y
     en la lista de los 12 aunque no haya red. La ficha -lo que dicen los estudios y con qué certeza, cómo
     encajarlo, lo que más se lesiona, Tenerife, lo que no se promete y las fuentes- viene de
     datos/deportes-<idioma>.json, que se pide la primera vez que hace falta (si falta el idioma, el
     castellano). Cada campo se comprueba al leerlo y va por textContent.
     (19-11-2026, bloque 1 de los deportes de interior; Jerome: «Aquí sigue sin poder poner gimnasio o calisteña»)
     «Gimnasio» y «Calistenia», delante de «Otro deporte». Son entrenamiento de fuerza: su pauta es la de todos los
     grandes grupos (OMS, ACSM 2026), así que no marcan grupos prioritarios en el personaje (prio y sec vacíos, como
     «Otro deporte»); su ficha dice lo que dicen los estudios de cada uno.
     (19-11-2026, bloque 2; Jerome: «deporte de combate en general aquí en la isla está full») Los deportes de combate,
     por familias y delante de «Otro deporte»: «Boxeo y kickboxing» (el golpeo), «Jiu-jitsu, judo y lucha» (el agarre;
     la lucha canaria, en «En Tenerife») y «Karate y taekwondo». Sus grupos: los del jiu-jitsu salen de los tres
     ejercicios del ensayo (Øvretveit y Tøien 2018: sentadilla, press de banca y dominadas; gg 'D'); los del boxeo (las
     piernas, por Beattie y Ruddock 2022) y los del karate (los saltos), deducidos (gg 'I').
     (19-11-2026, bloque 3a; Jerome: «y todo los deportes interiores posibles») «Escalada» (con el nombre que ya
     estaba en CUERPO_UI), «Yoga y Pilates» y «Entrenamiento funcional», delante de «Otro deporte». Los grupos de la
     escalada salen de los ejercicios de los estudios de la revisión de Stien 2022 (gg 'D'): el antebrazo, de los
     flexores de los dedos en la tabla multipresa; el dorsal, el bíceps y el core, de los otros dos (el jalón y los
     curls de Hermans 2017; el tronco de Saeterbakken 2018). El yoga y el funcional trabajan todo el cuerpo: sin
     grupos, como el gimnasio.
     (19-11-2026, bloque 3b) «Baloncesto y voleibol», «Fútbol sala y balonmano», «Squash, bádminton y tenis de mesa»
     y «Baile y Zumba», delante de «Otro deporte». Los grupos del fútbol sala salen de los ejercicios de los estudios
     (gg 'D'): los isquiotibiales, el cuádriceps, el glúteo y el core, del FIFA 11+ del ensayo de Lopes 2020 (el
     nórdico, las sentadillas, las zancadas y las planchas; la tabla de Sadigursky 2017); el hombro y la espalda alta,
     del programa de hombro de Andersson 2017 (la rotación externa y los músculos de la escápula). Los de los otros
     tres, deducidos (gg 'I'): los saltos y las caídas del baloncesto y el voleibol (y el remate, el hombro); las
     zancadas y el tendón de Aquiles de la raqueta (y el brazo que golpea); las piernas y el equilibrio del baile. */
  var DEPORTES = [{"id":"senderismo","prio":["cuadriceps","gluteos","pantorrilla"],"sec":["isquios","core","espalda_alta"]},{"id":"mar","prio":["dorsal","hombros","triceps"],"sec":["pecho","espalda_alta","core"]},{"id":"carrera","prio":["cuadriceps","gluteos"],"sec":["isquios","pantorrilla","core"]},{"id":"ciclismo","prio":["cuadriceps","gluteos"],"sec":["isquios"]},{"id":"surf","prio":["dorsal","triceps","pecho","hombros"],"sec":["biceps","espalda_alta"]},{"id":"buceo","prio":[],"sec":[]},{"id":"golf","prio":["gluteos","cuadriceps","core"],"sec":["hombros","espalda_alta"]},{"id":"padel","prio":["antebrazo","cuadriceps","hombros"],"sec":["core","pecho","triceps"]},{"id":"gimnasio","prio":[],"sec":[]},{"id":"calistenia","prio":[],"sec":[]},{"id":"boxeo","prio":["cuadriceps","gluteos"],"sec":["hombros","triceps","core"]},{"id":"jiujitsu","prio":["cuadriceps","gluteos","pecho","dorsal"],"sec":["triceps","biceps"]},{"id":"karate","prio":["cuadriceps","gluteos","pantorrilla"],"sec":["isquios","core"]},{"id":"escalada","prio":["antebrazo"],"sec":["dorsal","biceps","core"]},{"id":"yoga","prio":[],"sec":[]},{"id":"funcional","prio":[],"sec":[]},{"id":"baloncesto","prio":["cuadriceps","gluteos","pantorrilla"],"sec":["core","hombros"]},{"id":"futsal","prio":["isquios","cuadriceps","gluteos","core"],"sec":["hombros","espalda_alta"]},{"id":"squash","prio":["cuadriceps","gluteos","pantorrilla"],"sec":["hombros","antebrazo"]},{"id":"baile","prio":["cuadriceps","gluteos","pantorrilla"],"sec":["core"]},{"id":"otro","prio":[],"sec":[]}];
  /* (19-11-2026, bloque 3a) Con 17 deportes, el desplegable va por grupos (optgroup), cada uno con su nombre en
     CUERPO_UI (cuerpoDepGrupo_<id>): al aire libre, en el agua, de raqueta, de fuerza, de combate y clases en sala, y
     dentro, en este orden. «Otro deporte», suelto y el último. Un deporte de DEPORTES que no esté en ningún grupo
     sale también suelto, delante de «Otro deporte», para que no se pierda ninguno. (19-11-2026, bloque 3b) Con 21,
     un grupo más, «Deportes de equipo» (el baloncesto y el voleibol, el fútbol sala y el balonmano), entre «En el
     agua» y «Deportes de raqueta»; la raqueta de interior va con el pádel, y el baile, con el yoga */
  var GRUPOS_DEP = [{"id":"aire","deps":["senderismo","carrera","ciclismo","golf","escalada"]},{"id":"agua","deps":["mar","surf","buceo"]},{"id":"equipo","deps":["baloncesto","futsal"]},{"id":"raqueta","deps":["padel","squash"]},{"id":"fuerza","deps":["gimnasio","calistenia","funcional"]},{"id":"combate","deps":["boxeo","jiujitsu","karate"]},{"id":"sala","deps":["yoga","baile"]}];
  var DEP = null, DEP_IDIOMA = null, depCarga = null, depError = false, depOpcIdioma = null;
  var CERTS_DEP = ['alta', 'moderada', 'baja', 'indirecta', 'ninguna'];
  var SOS_DEP = ['inicio', 'auxilios', 'rescate', 'picaduras', 'playa', 'calor', 'montana'];
  function deporteDe(id) { for (var i = 0; i < DEPORTES.length; i++) { if (DEPORTES[i].id === id) return DEPORTES[i]; } return null; }
  function deporteActual() { return st.deporte ? deporteDe(st.deporte) : null; }
  /* los grupos que se marcan: solo en «Músculos» y con un deporte elegido */
  function prioActual() { var d = deporteActual(); return d && modo === 'musculos' ? d.prio : []; }

  function cargarDeportes() {
    var l = lengua();
    if (DEP && DEP_IDIOMA === l) return Promise.resolve();
    if (depCarga) return depCarga;
    depError = false;
    depCarga = pedirJSON('deportes-' + l + '.json').catch(function () { return l === 'es' ? Promise.reject(new Error('es')) : pedirJSON('deportes-es.json'); })
      .then(function (d) {
        if (!d || !Array.isArray(d.deportes)) throw new Error('datos');
        DEP = indexarDeportes(d); DEP_IDIOMA = l;
      }, function (e) { depError = true; throw e; });
    var fin = function () { depCarga = null; };
    depCarga.then(fin, fin);
    return depCarga;
  }
  function indexarDeportes(d) {
    var porId = {};
    function txt(v, n) { return typeof v === 'string' ? v.trim().slice(0, n || 500) : ''; }
    function txts(v, n, max) { return Array.isArray(v) ? v.map(function (x) { return txt(x, n); }).filter(Boolean).slice(0, max || 6) : []; }
    d.deportes.forEach(function (x) {
      if (!x || !esId(x.id) || porId[x.id] || !deporteDe(x.id)) return;
      var les = x.lesiones && typeof x.lesiones === 'object' ? x.lesiones : {};
      var r = {
        id: x.id, cert: CERTS_DEP.indexOf(x.cert) >= 0 ? x.cert : null, gg: x.gg === 'D' ? 'D' : 'I',
        t: txt(x.t), p: txts(x.p), dosis: txt(x.dosis), encajar: txts(x.encajar),
        lesiones: { t: txt(les.t), zonas: txts(les.zonas, 120, 8) },
        isla: (Array.isArray(x.isla) ? x.isla : []).map(function (i) {
          return i && typeof i === 'object' ? { t: txt(i.t), sos: SOS_DEP.indexOf(i.sos) >= 0 ? i.sos : '' } : null;
        }).filter(function (i) { return i && i.t; }).slice(0, 6),
        no: txts(x.no),
        ej: (Array.isArray(x.ej) ? x.ej : []).filter(function (e) { return e && esId(e.id); }).map(function (e) { return { id: e.id, grado: e.grado === 'D' ? 'D' : 'I' }; }).slice(0, 10),
        qs: (Array.isArray(x.qs) ? x.qs : []).filter(function (q) { return Array.isArray(q) && esId(q[0]) && typeof q[1] === 'string' && q[1].trim(); })
          .map(function (q) { return [q[0], txt(q[1], 200), ['todos', 'adultos', 'menores'].indexOf(q[2]) >= 0 ? q[2] : 'todos']; }).slice(0, 6),
        f: []
      };
      /* (19-11-2026, bloque 1) hasta 12 fuentes: la de calistenia lleva 12 (cuatro ensayos, dos estudios de lesiones,
         el ACSM y las de Tenerife); antes, 7 */
      (Array.isArray(x.f) ? x.f : []).slice(0, 12).forEach(function (q) {
        if (q && typeof q.titulo === 'string' && typeof q.url === 'string' && /^https:\/\//.test(q.url)) r.f.push({ titulo: txt(q.titulo, 200), url: q.url, fecha: txt(q.fecha, 10) });
      });
      if (!r.cert || !r.t || !r.f.length) return;
      porId[r.id] = r;
    });
    return { porId: porId };
  }

  /* ── pintar ── */
  function opcionesDeporte() {
    var sel = $('tgc-dep-sel'), l = lengua();
    if (depOpcIdioma !== l) {
      sel.textContent = '';
      var o0 = el('option', '', tx('cuerpoDepNinguno')); o0.value = ''; sel.appendChild(o0);
      /* por grupos; lo que no esté en ninguno, suelto al final, en el orden de DEPORTES (bloque 3a) */
      var puesto = {};
      var opcion = function (id, padre) { var o = el('option', '', tx('cuerpoDep_' + id)); o.value = id; padre.appendChild(o); puesto[id] = true; };
      GRUPOS_DEP.forEach(function (g) {
        var ids = g.deps.filter(function (id) { return deporteDe(id); });
        if (!ids.length) return;
        var og = el('optgroup', ''); og.label = tx('cuerpoDepGrupo_' + g.id);
        ids.forEach(function (id) { opcion(id, og); });
        sel.appendChild(og);
      });
      DEPORTES.forEach(function (d) { if (!puesto[d.id]) opcion(d.id, sel); });
      depOpcIdioma = l;
    }
    sel.value = deporteActual() ? st.deporte : '';
  }
  function renderDeporte() {
    if (!$('tgc-dep-sel')) return;
    /* sin ningún deporte terminado, la sección no sale */
    $('tgc-deporte').hidden = !DEPORTES.length;
    if (!DEPORTES.length) return;
    opcionesDeporte();
    var d = deporteActual(), ficha = $('tgc-dep-ficha'), estado = $('tgc-dep-estado');
    $('tgc-dep-lema').hidden = !!d;
    $('tgc-dep-reintentar').hidden = true;
    if (!d) { ficha.hidden = true; ficha.textContent = ''; estado.textContent = ''; return; }
    if (!DEP || DEP_IDIOMA !== lengua()) {
      ficha.hidden = true; ficha.textContent = '';
      if (depError) { estado.textContent = tx('cuerpoDepError'); $('tgc-dep-reintentar').hidden = false; return; }
      estado.textContent = tx('cuerpoDepCargando');
      var l = lengua(), id = d.id;
      cargarDeportes().then(function () { if (abierto && st.deporte === id && lengua() === l) renderDeporte(); },
        function () { if (abierto && st.deporte === id) renderDeporte(); });
      return;
    }
    var x = DEP.porId[d.id];
    estado.textContent = '';
    if (!x) { ficha.hidden = true; ficha.textContent = ''; return; }
    pintarFicha(ficha, d, x);
    ficha.hidden = false;
  }
  function pintarFicha(caja, d, x) {
    caja.textContent = '';
    function ul(xs, cls) { var u = el('ul', cls || ''); xs.forEach(function (s) { u.appendChild(el('li', '', s)); }); return u; }
    function seccion(titulo, llenar) {
      var det = el('details', 'tgc-dep-sec');
      det.appendChild(el('summary', '', titulo));
      llenar(det); caja.appendChild(det);
      return det;
    }
    var cab = el('div', 'tgc-dep-cab');
    cab.appendChild(el('span', 'tgc-cert c-' + x.cert, tx(x.cert === 'indirecta' || x.cert === 'ninguna' ? 'cuerpoDepCert_' + x.cert : 'cuerpoAsisCert_' + x.cert)));
    caja.appendChild(cab);
    caja.appendChild(el('p', 'tgc-dep-t', x.t));
    /* los grupos: los prioritarios (los del contorno discontinuo) y los secundarios; cada uno abre su hoja */
    if (d.prio.length || d.sec.length) {
      var gs = el('div', 'tgc-dep-gs');
      [['cuerpoDepPrio', d.prio, ''], ['cuerpoDepSec', d.sec, ' sec']].forEach(function (p) {
        if (!p[1].length) return;
        gs.appendChild(el('h3', '', tx(p[0])));
        var ch = el('div', 'tgc-dep-chips');
        p[1].forEach(function (g) { var b = el('button', 'tgc-dep-g' + p[2], nombre(g)); b.type = 'button'; b.dataset.g = g; ch.appendChild(b); });
        gs.appendChild(ch);
      });
      gs.appendChild(el('p', 'tgc-dep-grado', tx('cuerpoDepGrado_' + x.gg)));
      caja.appendChild(gs);
    }
    if (x.p.length || x.dosis) seccion(tx('cuerpoDepEstudios'), function (det) {
      if (x.p.length) det.appendChild(ul(x.p));
      /* las dosis son de estudios con adultos: a un menor no se le enseñan */
      if (x.dosis && adulto()) { var p = el('p', 'tgc-dep-dosis'); p.appendChild(el('b', '', tx('cuerpoDepDosis'))); p.appendChild(document.createTextNode(' ' + x.dosis)); det.appendChild(p); }
      if (!adulto()) det.appendChild(el('p', 'tgc-ayuda', tx('cuerpoDepMenores')));
    });
    /* los ejercicios: la biblioteca se pide al abrir la sección */
    if (x.ej.length) seccion(tx('cuerpoDepEjercicios'), function (det) {
      det.appendChild(el('ul', 'tgc-dep-ej'));
      det.addEventListener('toggle', function () { if (det.open) pintarEjDeporte(det, x); });
    });
    if (x.encajar.length) seccion(tx('cuerpoDepEncajar'), function (det) { det.appendChild(ul(x.encajar)); });
    if (x.lesiones.t || x.lesiones.zonas.length) seccion(tx('cuerpoDepLesiones'), function (det) {
      if (x.lesiones.t) det.appendChild(el('p', '', x.lesiones.t));
      if (x.lesiones.zonas.length) det.appendChild(ul(x.lesiones.zonas));
      det.appendChild(el('p', 'tgc-ayuda', tx('cuerpoDepLesionesNota')));
    });
    if (x.isla.length) seccion(tx('cuerpoDepIsla'), function (det) {
      var u = el('ul', 'tgc-dep-isla');
      x.isla.forEach(function (i) {
        var li = el('li', '', i.t);
        if (i.sos && haySOS()) {
          li.appendChild(document.createTextNode(' '));
          var b = el('button', 'tgc-link tgc-dep-sos', tx('cuerpoAsisSos')); b.type = 'button'; b.dataset.sos = i.sos; li.appendChild(b);
        }
        u.appendChild(li);
      });
      det.appendChild(u);
    });
    if (x.no.length) seccion(tx('cuerpoDepNo'), function (det) { det.appendChild(ul(x.no)); });
    /* las preguntas del asistente, con el mismo filtro de edad que las respuestas */
    var qs = x.qs.filter(function (q) { return adulto() ? q[2] !== 'menores' : q[2] !== 'adultos'; });
    if (qs.length) seccion(tx('cuerpoDepPreguntas'), function (det) {
      var c = el('div', 'tgc-dep-qs');
      qs.forEach(function (q) { var b = el('button', 'tgc-chip-preg', q[1]); b.type = 'button'; b.dataset.preg = q[1]; c.appendChild(b); });
      det.appendChild(c);
    });
    seccion(tx('cuerpoAsisFuentes', { n: x.f.length }), function (det) {
      var u = el('ul', 'tgc-dep-f');
      x.f.forEach(function (q) {
        var li = el('li'), a = el('a', '', q.titulo);
        a.href = q.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
        li.appendChild(a);
        if (q.fecha) { li.appendChild(document.createTextNode(' ')); li.appendChild(el('span', 'tgc-resp-fecha', '(' + q.fecha.slice(0, 4) + ')')); }
        u.appendChild(li);
      });
      det.appendChild(u);
    });
    caja.appendChild(el('p', 'tgc-fuentes', tx('cuerpoAsisRevisado')));
  }
  function pintarEjDeporte(det, x) {
    var u = det.querySelector('.tgc-dep-ej'); if (!u) return;
    if (!EJ || !EJ_TX[lengua()]) {
      u.textContent = ''; u.appendChild(el('li', 'tgc-ayuda', tx('cuerpoCargandoEj')));
      cargarEjercicios().then(function () { if (det.open && document.contains(det)) pintarEjDeporte(det, x); },
        function () { if (document.contains(det)) { u.textContent = ''; u.appendChild(el('li', 'tgc-ayuda', tx('cuerpoErrorEj'))); } });
      return;
    }
    u.textContent = '';
    x.ej.forEach(function (e) {
      var y = EJ.porId[e.id]; if (!y) return;
      var li = el('li'), b = el('button'); b.type = 'button'; b.dataset.ej = e.id;
      var t = el('span', 'tgc-ej-txt');
      t.appendChild(nomConVideo('tgc-ej-nombre', e.id));
      t.appendChild(document.createTextNode(' '));
      var meta = el('span', 'tgc-ej-meta');
      meta.appendChild(el('span', '', nombre(y.g[0]))); meta.appendChild(document.createTextNode(' '));
      meta.appendChild(el('span', 'tgc-ej-niv', tx('cuerpoNivel_' + y.n)));
      t.appendChild(meta);
      b.appendChild(t);
      b.appendChild(document.createTextNode(' '));
      b.appendChild(el('span', 'tgc-dep-tag' + (e.grado === 'D' ? '' : ' i'), tx('cuerpoDepEj_' + e.grado)));
      li.appendChild(b); u.appendChild(li);
    });
  }

  /* ── eventos ── */
  function engancharDeporte() {
    $('tgc-dep-sel').addEventListener('change', function () {
      st.deporte = deporteDe(this.value) ? this.value : '';
      /* (bloque 7) la hoja del movimiento propone el deporte nuevo la próxima vez que se abra */
      movSel = null;
      guardar(); renderMusculos(); renderDeporte();
    });
    $('tgc-dep-reintentar').addEventListener('click', function () { depError = false; renderDeporte(); });
    $('tgc-dep-ficha').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.g) { abrirHoja(b.dataset.g); return; }
      if (b.dataset.ej) {
        var id = b.dataset.ej;
        cargarEjercicios().then(function () { var y = EJ && EJ.porId[id]; if (!y) return; abrirHoja(y.g[0]); abrirEj(id); }, function () {});
        return;
      }
      if (b.dataset.sos) { abrirGuiaSOS(b.dataset.sos); return; }
      /* una pregunta del asistente: al modo «Preguntar», con la pregunta ya hecha */
      if (b.dataset.preg) {
        preguntaPendiente = b.dataset.preg; setModo('preguntar');
        try { $('tgc-modos').scrollIntoView({ block: 'start', behavior: reducido ? 'auto' : 'smooth' }); } catch (x) {}
      }
    });
  }

  /* ── «Su comida» (parte 5): el diario por raciones de AESAN ──
     La persona anota raciones por grupo de alimentos, como las cuenta la guía de AESAN de diciembre de
     2022 (NIPO 069-22-008-2), y ve su día y sus últimos 7 días al lado de las frecuencias de la guía. Por
     decisión de diseño (las fuentes sobre los diarios y los trastornos de la conducta alimentaria, en
     asistente/notas/): no cuenta calorías, no pone objetivos, no dice «bien» ni «mal» (ni con colores), no
     tiene rachas ni premios, viene apagado hasta que la persona lo enciende y se puede pausar o borrar. Va
     en tenerife.cuerpo (st.comida), solo en el dispositivo. */
  /* [grupo, mínimo, máximo] de la guía: al día y a la semana (null: sin límite en ese lado) */
  function comDiarios() { return [['hortalizas', 3, null], ['frutas', 2, 3], ['cereales', 3, 6], ['lacteos', 0, 3]]; }
  function comSemanales() { return [['legumbres', 4, null], ['pescado', 3, null], ['frutos_secos', 3, null], ['huevos', 0, 4], ['carne', 0, 3]]; }
  function comGrupos() { return comDiarios().concat(comSemanales()).map(function (x) { return x[0]; }); }
  var COM_MAX = 20, COM_DIAS = 400;
  var comDia = 'hoy', comBorrando = false;
  function comVacio() { return { on: false, pausa: false, d: {} }; }
  /* lo guardado, campo a campo: fechas de los últimos 400 días, grupos conocidos, de 1 a 20 raciones */
  function comValida(c) {
    var r = comVacio(), gs = comGrupos();
    if (!c || typeof c !== 'object') return r;
    r.on = c.on === true; r.pausa = c.pausa === true;
    var min = sumar(hoy(), -COM_DIAS), max = sumar(hoy(), 1);
    if (c.d && typeof c.d === 'object' && !Array.isArray(c.d)) Object.keys(c.d).forEach(function (f) {
      var x = c.d[f], y = {};
      if (!esFecha(f) || f < min || f > max || !x || typeof x !== 'object') return;
      gs.forEach(function (g) { var n = x[g]; if (typeof n === 'number' && Math.floor(n) === n && n >= 1 && n <= COM_MAX) y[g] = n; });
      if (Object.keys(y).length) r.d[f] = y;
    });
    return r;
  }
  function comFecha() { return comDia === 'ayer' ? sumar(hoy(), -1) : hoy(); }
  function comN(f, g) { var x = st.comida.d[f]; return (x && x[g]) || 0; }
  function comSemana(g) { var h = hoy(), n = 0; for (var i = 0; i < 7; i++) n += comN(sumar(h, -i), g); return n; }

  /* la barra: lo anotado (en oro) sobre la franja de la guía (más clara); sin colores de «bien» o «mal» */
  function barraCom(valor, min, max) {
    var tope = Math.max(valor, (max || min) * 1.5, 4), b = el('span', 'tgc-com-barra');
    b.setAttribute('aria-hidden', 'true');
    var banda = el('i', 'tgc-com-banda' + (min ? '' : ' hasta'));
    banda.style.left = (100 * min / tope).toFixed(1) + '%';
    banda.style.width = (100 * ((max != null ? max : tope) - min) / tope).toFixed(1) + '%';
    b.appendChild(banda);
    if (valor) { var lleno = el('i', 'tgc-com-lleno'); lleno.style.width = (100 * valor / tope).toFixed(1) + '%'; b.appendChild(lleno); }
    return b;
  }
  function pintarComLista(ul, grupos, diario) {
    var f = comFecha(), ayer = comDia === 'ayer';
    ul.textContent = '';
    grupos.forEach(function (x) {
      var g = x[0], n = comN(f, g), sem = comSemana(g), nom = tx('cuerpoComG_' + g);
      var li = el('li', 'tgc-com-fila'); li.dataset.g = g;
      var t = el('div', 'tgc-com-txt');
      t.appendChild(el('span', 'tgc-com-nom', nom));
      t.appendChild(el('span', 'tgc-com-frec', tx('cuerpoComFrec_' + g)));
      t.appendChild(el('span', 'tgc-com-rac', tx('cuerpoComRac_' + g)));
      li.appendChild(t);
      /* al día: el día elegido; a la semana: los últimos 7 días (hoy y los 6 anteriores) */
      li.appendChild(barraCom(diario ? n : sem, x[1], x[2]));
      var dia = tx(ayer ? 'cuerpoComAyerN' : 'cuerpoComHoyN', { n: n });
      li.appendChild(el('span', 'tgc-com-cuenta', diario ? dia : dia + ' · ' + tx('cuerpoComSemanaN', { n: sem })));
      var paso = el('div', 'tgc-paso tgc-com-paso');
      var menos = el('button', '', '−'); menos.type = 'button'; menos.dataset.g = g; menos.dataset.d = '-1'; menos.disabled = n <= 0;
      menos.setAttribute('aria-label', tx('cuerpoComMenos', { g: nom }));
      var num = el('span', 'tgc-com-n', String(n)); num.setAttribute('aria-hidden', 'true');
      var mas = el('button', '', '+'); mas.type = 'button'; mas.dataset.g = g; mas.dataset.d = '1'; mas.disabled = n >= COM_MAX;
      mas.setAttribute('aria-label', tx('cuerpoComMas', { g: nom }));
      paso.appendChild(menos); paso.appendChild(num); paso.appendChild(mas);
      li.appendChild(paso);
      ul.appendChild(li);
    });
  }
  function renderComida() {
    if (!$('tgc-com')) return;
    var c = st.comida, activo = c.on && !c.pausa;
    $('tgc-com-intro').hidden = c.on;
    $('tgc-com-pausado').hidden = !(c.on && c.pausa);
    $('tgc-com-diario').hidden = !activo;
    $('tgc-com-pie').hidden = !c.on || comBorrando;
    $('tgc-com-borrar-confirm').hidden = !comBorrando;
    $('tgc-com-pausar').textContent = tx(c.pausa ? 'cuerpoComSeguir' : 'cuerpoComPausar');
    $('tgc-com-borrar').textContent = tx('cuerpoComBorrar');
    $('tgc-com-hoy').setAttribute('aria-pressed', comDia === 'hoy' ? 'true' : 'false');
    $('tgc-com-ayer').setAttribute('aria-pressed', comDia === 'ayer' ? 'true' : 'false');
    if (!activo) { $('tgc-com-dia').textContent = ''; $('tgc-com-sem').textContent = ''; return; }
    pintarComLista($('tgc-com-dia'), comDiarios(), true);
    pintarComLista($('tgc-com-sem'), comSemanales(), false);
  }
  function cambiarRacion(g, d) {
    if (comGrupos().indexOf(g) < 0) return;
    var f = comFecha(), n = Math.max(0, Math.min(COM_MAX, comN(f, g) + d)), antes = st.comida.d[f] ? Object.assign({}, st.comida.d[f]) : null;
    var x = st.comida.d[f] || {};
    if (n) x[g] = n; else delete x[g];
    if (Object.keys(x).length) st.comida.d[f] = x; else delete st.comida.d[f];
    if (!guardar()) { if (antes) st.comida.d[f] = antes; else delete st.comida.d[f]; return; }
    renderComida();
    /* el foco se queda en el mismo botón (la fila se ha vuelto a pintar); si se ha desactivado, en el otro */
    var fila = $('tgc-com').querySelector('.tgc-com-fila[data-g="' + g + '"]');
    if (fila) {
      var b = fila.querySelector('button[data-d="' + d + '"]');
      if (!b || b.disabled) b = fila.querySelector('button:not([disabled])');
      try { if (b) b.focus({ preventScroll: true }); } catch (e) {}
    }
    $('tgc-com-vivo').textContent = tx('cuerpoComVivo', { g: tx('cuerpoComG_' + g), n: n });
  }
  function engancharComida() {
    $('tgc-com-empezar').addEventListener('click', function () {
      st.comida.on = true; st.comida.pausa = false;
      if (!guardar()) { st.comida.on = false; return; }
      renderComida();
      try { $('tgc-com-dia-tit').setAttribute('tabindex', '-1'); $('tgc-com-dia-tit').focus({ preventScroll: true }); } catch (e) {}
    });
    $('tgc-com-hoy').addEventListener('click', function () { comDia = 'hoy'; renderComida(); });
    $('tgc-com-ayer').addEventListener('click', function () { comDia = 'ayer'; renderComida(); });
    ['tgc-com-dia', 'tgc-com-sem'].forEach(function (id) {
      $(id).addEventListener('click', function (e) { var b = e.target.closest('button[data-g]'); if (b && !b.disabled) cambiarRacion(b.dataset.g, Number(b.dataset.d)); });
    });
    $('tgc-com-pausar').addEventListener('click', function () {
      st.comida.pausa = !st.comida.pausa;
      if (!guardar()) { st.comida.pausa = !st.comida.pausa; return; }
      renderComida();
      try { $('tgc-com-pausar').focus({ preventScroll: true }); } catch (e) {}
    });
    $('tgc-com-borrar').addEventListener('click', function () { comBorrando = true; renderComida(); try { $('tgc-com-borrar-no').focus(); } catch (e) {} });
    $('tgc-com-borrar-no').addEventListener('click', function () { comBorrando = false; renderComida(); try { $('tgc-com-borrar').focus(); } catch (e) {} });
    $('tgc-com-borrar-si').addEventListener('click', function () {
      var antes = st.comida.d; st.comida.d = {};
      if (!guardar()) { st.comida.d = antes; return; }
      comBorrando = false; renderComida(); toast(tx('cuerpoComBorrado'));
      try { $('tgc-com-borrar').focus(); } catch (e) {}
    });
  }

  var ESTILOS = `
/* cuerpo.css — la pantalla «Su cuerpo» de Tenerife Go. Va dentro de modulos/cuerpo.js, como
   cadena (app_preparar.js solo copia modulos/*.js a la app de la tienda). Solo reglas de la
   pantalla; de index.html toma los tiempos y las curvas (--t-*, --ease-*), que no cambian con el tema.
   Rediseño «Amanecer» del 6-11-2026 (bloque 2): la escena arriba (el cielo, el sol de siete rayos, el
   Teide, el mar de nubes y Las Cañadas), el personaje grande dentro de ella (un toque, una serie), los
   12 grupos en una rejilla, la hoja con su marcador y «+ 1 serie», la barra de modos abajo y dos
   temas, Día (por defecto) y Noche, con todos los colores en variables de #cuerpo-panel. Desde el
   6-11-2026 (bloque 1), lo trabajado va en rosa, naranja y amarillo y el maniquí lleva la cabeza de la
   persona. Va encima del perfil, a pantalla completa, con su flecha de vuelta. */
#cuerpo-panel {
  --font-display: 'Cormorant Garamond', 'Iowan Old Style', 'Palatino Linotype', Georgia, serif;
  --font-body: 'DM Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  /* los márgenes de la pantalla (la escena, la rejilla de modos y la hoja los llevan por su cuenta) */
  --gl: max(16px, env(safe-area-inset-left, 0px)); --gr: max(16px, env(safe-area-inset-right, 0px));
  /* el alto de la cabecera, que va sobre la escena, y el margen de arriba del móvil (la isla
     dinámica del iPhone): la escena pasa por debajo de la hora; la cabecera, no */
  --cab: 60px; --arriba: var(--tg-arriba);
  /* los niveles del mapa de músculos (los mismos que dibuja TG_FIGURA: MUSC.nivel) */
  --n0: #333E4D; --n1: #EE5F7E; --n2: #FFA04A; --n3: #FFE48A;
  /* ── el tema Día ── */
  color-scheme: light;
  --tinta: #12233A; --tinta-2: #51627A; --fondo: #EEF3F8; --tarjeta: #FFFFFF; --linea: #D5DFEA;
  --oro: #8A6A12; --oro-vivo: #D4AF37; --oro-f: #FBF2D4; --zonas: #5B4FCF; --zonas-f: #E7E4FB;
  /* las tres metas de la semana (7-11-2026, bloque 4): fuerza, movimiento y grupos (--zonas); contraste con el fondo 4,85 · 4,43 · 5,43 */
  --fuerza: #C2334F; --fuerza-f: #FBE3E8; --mov: #0B7C86; --mov-f: #D9F1F2;
  /* el esquema de la isla (8-11-2026, bloque 5): la tierra, su borde, el Teide y el halo de los nombres */
  --isla-relleno: #F3DCAB; --isla-borde: #B98B4E; --isla-teide: #7A6FB8; --halo-mapa: rgba(255,255,255,0.9);
  /* (bloque 8) el mapa con relieve: la funda de la ruta, el relleno de los puntos, el rojo del GR y la etiqueta de cristal */
  --isla-funda: rgba(255,255,255,0.78); --isla-punto: #FFFFFF; --gr-rojo: #C8312B; --etiqueta-f: rgba(255,255,255,0.8); --etiqueta-b: rgba(18,35,58,0.12);
  /* los sellos del pinar (8-11-2026, bloque 6): un verde con contraste 5,0 sobre el fondo */
  --verde: #2A7A4B; --verde-f: #DDF2E4;
  --rojo: #B3261E; --rojo-f: #FBE3E8;
  --cristal: rgba(255,255,255,0.72); --cristal-borde: rgba(255,255,255,0.9); --sobre-cielo: #12233A;
  --suave: rgba(18,35,58,0.06); --suave-2: rgba(18,35,58,0.14); --suave-3: rgba(18,35,58,0.55);
  --sombra: 0 1px 2px rgba(18,35,58,0.06), 0 10px 28px rgba(18,35,58,0.1);
  --hoja: #FFFFFF; --velo: rgba(10,20,36,0.48); --boton-tinta: #12233A; --aviso-btn: #FFE48A;
  --cielo: #8FA8E6;
  /* detrás del personaje en 3D, la luz de la escena; en el suelo, su sombra (7-11-2026, bloque 3) */
  --halo3d: rgba(255,255,255,0.55); --sombra3d: rgba(60,36,14,0.42);
  /* por encima del perfil (#perfil-panel, 8900) y por debajo de la bienvenida (9000), la
     privacidad (9999) y la ficha de la cuenta (10000) */
  position: fixed; inset: 0; z-index: 8950; overflow: auto; -webkit-overflow-scrolling: touch; overscroll-behavior: contain;
  padding: 0 0 calc(92px + env(safe-area-inset-bottom, 0px));
  background: var(--fondo);
  font: 400 15px/1.5 var(--font-body); color: var(--tinta); -webkit-font-smoothing: antialiased; -webkit-text-size-adjust: 100%;
}
/* ── el tema Noche ── */
#cuerpo-panel[data-tema="noche"] {
  color-scheme: dark;
  --tinta: #F0ECE4; --tinta-2: #A8B3C4; --fondo: #0F1117; --tarjeta: #1B2330; --linea: #2D3A4A;
  --oro: #F5C76B; --oro-vivo: #D4AF37; --oro-f: #33290F; --zonas: #9B8CFF; --zonas-f: #262447;
  --fuerza: #FF6B81; --fuerza-f: #3A1F2B; --mov: #3CC8D6; --mov-f: #12333A;
  --isla-relleno: #3B4257; --isla-borde: #6B7690; --isla-teide: #9B8CFF; --halo-mapa: rgba(12,17,25,0.86);
  --isla-funda: rgba(8,14,22,0.55); --isla-punto: #13202C; --gr-rojo: #FF7B72; --etiqueta-f: rgba(15,22,32,0.72); --etiqueta-b: rgba(255,255,255,0.14);
  --verde: #6FD39A; --verde-f: #16352A;
  --rojo: #FFB4A8; --rojo-f: #3A1F2B;
  --cristal: rgba(15,17,23,0.55); --cristal-borde: rgba(255,255,255,0.16); --sobre-cielo: #F6F1E7;
  --suave: rgba(240,236,228,0.06); --suave-2: rgba(240,236,228,0.14); --suave-3: rgba(240,236,228,0.5);
  --sombra: 0 1px 2px rgba(0,0,0,0.3), 0 12px 30px rgba(0,0,0,0.4);
  --hoja: #1B2330; --velo: rgba(0,0,0,0.62); --aviso-btn: #5B4FCF;
  --cielo: #080B1F;
  --halo3d: rgba(143,166,232,0.26); --sombra3d: rgba(0,0,0,0.6);
}
#cuerpo-panel.con-hoja { overflow: hidden; }
:where(#cuerpo-panel) *, :where(#cuerpo-panel) *::before, :where(#cuerpo-panel) *::after { box-sizing: border-box; }
#cuerpo-panel [hidden], #cuerpo-panel[hidden] { display: none !important; }
:where(#cuerpo-panel) :where(button, input, select) { font-family: inherit; font-size: inherit; color: inherit; }
:where(#cuerpo-panel) :where(button) { cursor: pointer; -webkit-tap-highlight-color: transparent; touch-action: manipulation; }
:where(#cuerpo-panel) :focus-visible { outline: 3px solid var(--zonas); outline-offset: 2px; }

.tgc { max-width: 560px; margin: 0 auto; display: flex; flex-direction: column; min-width: 0; }
.tgc-sr { position: absolute !important; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* ── la cabecera: sobre la escena, en cristal; pegada y opaca al bajar (o sin escena) ── */
.tgc-top {
  position: sticky; top: 0; z-index: 6; height: calc(var(--cab) + var(--arriba));
  display: flex; align-items: center; gap: 8px; padding: var(--arriba) max(12px, env(safe-area-inset-right, 0px)) 0 max(12px, env(safe-area-inset-left, 0px));
  color: var(--sobre-cielo); transition: background var(--t-normal) var(--ease-out), color var(--t-normal) var(--ease-out);
}
.tgc-top h1 { margin: 0; font: 600 30px/1 var(--font-display); color: inherit; letter-spacing: .2px; text-wrap: balance; }
.tgc-hueco { flex: 1; }
.tgc.pegada .tgc-top, .sin-escena .tgc-top { background: var(--fondo); color: var(--tinta); box-shadow: 0 1px 0 var(--linea); }
.tgc-icon-btn {
  flex: none; width: 42px; height: 42px; border-radius: 50%; border: 1px solid var(--cristal-borde);
  background: var(--cristal); color: inherit; display: grid; place-items: center;
  -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
  transition: border-color var(--t-fast) var(--ease-out), background var(--t-fast) var(--ease-out);
}
.tgc-icon-btn:hover { border-color: var(--oro-vivo); }
.tgc.pegada .tgc-icon-btn, .sin-escena .tgc-icon-btn { background: var(--tarjeta); border-color: var(--linea); }
/* el botón del tema enseña el que no está puesto: la luna de día, el sol de noche */
#cuerpo-panel[data-tema="noche"] .tgc-ico-luna { display: none; }
#cuerpo-panel:not([data-tema="noche"]) .tgc-ico-sol { display: none; }

/* ── la escena: el cielo con el personaje dentro, de borde a borde ── */
.tgc-escena {
  position: relative; z-index: 1; isolation: isolate; overflow: hidden; margin-top: calc(-1 * (var(--cab) + var(--arriba)));
  height: calc(clamp(400px, 62vh, 600px) + var(--arriba)); height: calc(clamp(400px, 62svh, 600px) + var(--arriba));
  border-radius: 0 0 28px 28px; background: var(--cielo);
}
.tgc-cielo { position: absolute; inset: 0; }
.tgc-cielo svg { display: block; width: 100%; height: 100%; }
.tgc-cielo .tgc-rayo { transition: opacity var(--t-slower) var(--ease-out); }
/* sin nada anotado en 7 días, la escena dice qué hacer */
.tgc-pista {
  position: absolute; z-index: 4; top: calc(var(--cab) + var(--arriba) + 6px); left: 12px; right: 12px; margin: 0 auto; width: -webkit-fit-content; width: fit-content; max-width: calc(100% - 24px); box-sizing: border-box;
  display: flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 999px; font-size: 14px; font-weight: 600; line-height: 1.3;
  background: var(--cristal); border: 1px solid var(--cristal-borde); color: var(--sobre-cielo); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
}
.tgc-pista svg { flex: none; }
/* el personaje, grande, de pie sobre Las Cañadas */
/* de pie sobre Las Cañadas, y con la cabeza por debajo de la cabecera y de la pista */
.tgc-fig { position: absolute; z-index: 3; left: 50%; bottom: 4px; height: calc(100% - var(--cab) - var(--arriba) - 64px); max-height: 80%; aspect-ratio: 320 / 784; transform: translateX(-50%); }
.tgc-giro { position: absolute; inset: 0; transition: transform 190ms ease-in; }
.tgc-giro.medio { transform: scaleX(0); }
.tgc-cara { position: absolute; inset: 0; }
.tgc-cara svg { display: block; width: 100%; height: 100%; overflow: visible; }
.tgc-cara .tgf-z { cursor: pointer; transition: filter var(--t-fast) var(--ease-out); }
.tgc-cara .tgf-z.is-hover { filter: brightness(1.2) saturate(1.1); }
.tgc.is-aspecto .tgc-cara .tgf-z { cursor: default; }
/* al anotar, el grupo late una vez */
.tgc-cara .tgf-z.pulso { animation: tgc-pulso 700ms ease-out; transform-box: fill-box; transform-origin: center; }
@keyframes tgc-pulso { 0% { filter: brightness(2.1) saturate(1.3); transform: scale(1.07); } 100% { filter: none; transform: scale(1); } }
/* el grupo de la hoja abierta: su contorno late una vez */
.tgc-cara .tgf-marca { animation: tgc-late 900ms var(--ease-out) 1; }
@keyframes tgc-late { 0% { opacity: 0; } 30% { opacity: 1; } 60% { opacity: .45; } 100% { opacity: 1; } }
/* el personaje en 3D (7-11-2026, bloque 3): el lienzo delante del dibujo, que se desvanece cuando el 3D está;
   detrás, la luz de la escena y, en el suelo, su sombra (como en la maqueta) */
.tgc-lienzo { position: absolute; inset: 0; width: 100%; height: 100%; display: none; z-index: 2; touch-action: pan-y; cursor: grab; -webkit-tap-highlight-color: transparent; outline: none; }
.tgc-lienzo:active { cursor: grabbing; }
.tgc-fig.es-3d .tgc-lienzo { display: block; opacity: 0; transition: opacity 450ms ease; }
.tgc-fig.es-3d .tgc-lienzo.lista { opacity: 1; }
.tgc-fig.es-3d .tgc-giro { pointer-events: none; transition: opacity 250ms ease 200ms; } .tgc-lienzo.lista ~ .tgc-giro { opacity: 0; }   /* el dibujo se va cuando el 3D ya está (nota 168) */
.tgc-fig.es-3d::before { content: ""; position: absolute; left: -28%; right: -28%; top: 4%; bottom: 10%; border-radius: 50%; background: radial-gradient(closest-side, var(--halo3d), transparent 72%); z-index: 0; pointer-events: none; }
.tgc-fig.es-3d::after { content: ""; position: absolute; left: 12%; right: 12%; bottom: 1.2%; height: 5.6%; border-radius: 50%; background: radial-gradient(closest-side, var(--sombra3d), transparent); z-index: 1; pointer-events: none; }
.tgc.is-aspecto .tgc-lienzo { cursor: default; }
/* «Girar»: la otra vista en pequeño, abajo a la derecha */
.tgc-girar {
  position: absolute; z-index: 5; right: max(14px, env(safe-area-inset-right, 0px)); bottom: 14px; min-width: 66px; height: 104px; border-radius: 20px;
  display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding: 0 7px 7px;
  background: var(--cristal); border: 1px solid var(--cristal-borde); color: var(--sobre-cielo); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
}
.tgc-girar:hover { border-color: var(--oro-vivo); }
.tgc-girar-mini { position: absolute; top: 5px; left: 50%; width: 30px; height: 70px; transform: translateX(-50%); }   /* (nota 168) eran 80 px, y los pies pisaban la palabra */
.tgc-girar-mini svg { display: block; width: 100%; height: 100%; overflow: visible; }
.tgc-girar-lbl { display: flex; align-items: center; gap: 4px; font-size: 12px; font-weight: 700; white-space: nowrap; }
/* en 3D, «Girar» va sin la vista pequeña: un botón bajo, con la flecha y la palabra */
.tgc.es-3d .tgc-girar { height: 44px; min-width: 0; flex-direction: row; padding: 0 15px 0 13px; border-radius: 22px; }
.tgc.es-3d .tgc-girar-mini { display: none; }
.tgc.es-3d .tgc-girar-lbl { font-size: 14px; gap: 6px; }
.tgc.es-3d .tgc-girar-lbl svg { width: 16px; height: 16px; }
/* «Aspecto»: la escena más baja y pegada arriba mientras se elige debajo */
.tgc.is-aspecto .tgc-escena { position: sticky; top: 0; z-index: 4; height: calc(clamp(300px, 46vh, 440px) + var(--arriba)); height: calc(clamp(300px, 46svh, 440px) + var(--arriba)); }
.tgc.is-aspecto .tgc-pista { display: none; }

/* ── bajo la escena ── */
.tgc-vista-m, .tgc-vista-a, .tgc-vista-c, .tgc-vista-e, .tgc-vista-p { display: grid; gap: 26px; min-width: 0; padding: 16px var(--gr) 8px var(--gl); }
.tgc-leyenda { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; font-size: 13px; color: var(--tinta-2); }
.tgc-leyenda p { margin: 0; font-weight: 600; color: var(--tinta); }
.tgc-leyenda ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px 12px; }
.tgc-leyenda li { display: inline-flex; align-items: center; gap: 6px; }
.tgc-nivel { flex: none; display: inline-block; width: 14px; height: 14px; border-radius: 50%; border: 1.5px solid var(--suave-3); }
.tgc-nivel.n0 { background: var(--n0); }
.tgc-nivel.n1 { background: var(--n1); } .tgc-nivel.n2 { background: var(--n2); } .tgc-nivel.n3 { background: var(--n3); }
.tgc-prio-mues { flex: none; display: inline-block; width: 14px; height: 14px; border-radius: 4px; border: 2px dashed var(--tinta); }

/* ── secciones ── */
.tgc-semana, .tgc-card, .tgc-grupos { display: grid; gap: 14px; min-width: 0; }
.tgc-card { border-radius: 22px; border: 1px solid var(--linea); background: var(--tarjeta); padding: 18px 16px; }
.tgc-semana h2, .tgc-card h2, .tgc-grupos h2 { margin: 0; font: 600 28px/1.1 var(--font-display); color: var(--tinta); letter-spacing: .1px; text-wrap: balance; }
.tgc-semana p, .tgc-card p, .tgc-grupos p { margin: 0; }
.tgc-cab { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; }
.tgc-ver { flex: none; background: none; border: 0; padding: 0 2px; min-height: 32px; font-size: 14px; font-weight: 600; color: var(--zonas); text-decoration: underline; text-underline-offset: 3px; text-align: start; }

/* (7-11-2026, bloque 4) las tres metas de la semana, sin cajas: la cifra grande del color de su meta, «de 2 días
   con fuerza», la raya de lo cumplido y la marca ✓ al llegar (como en la maqueta) */
.tgc-metas { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.tgc-meta { min-width: 0; display: grid; gap: 6px; align-content: start; }
.tgc-meta-n { display: flex; align-items: flex-start; gap: 4px; font: 600 54px/.9 var(--font-display); letter-spacing: -1px; color: var(--tinta); font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.tgc-meta-n.salta { animation: tgc-salta 450ms var(--ease-bounce); }
.tgc-meta-n b { white-space: nowrap; }
.tgc-meta-n.larga { font-size: 40px; letter-spacing: -.5px; }
.tgc-meta-n.muy-larga { font-size: 32px; letter-spacing: -.5px; }
.tgc-meta.mov .tgc-meta-de { hyphens: manual; }
@media (prefers-reduced-motion: reduce) { .tgc-isla-marca, .tgc-isla-marca * { animation: none !important; } .tgc-send-op.destaca { animation: none; } }
@keyframes tgc-salta { 0% { transform: translateY(8px) scale(.9); } 100% { transform: none; } }
.tgc-meta-ok { margin-top: 6px; font: 700 13px/1 var(--font-body); letter-spacing: 0; animation: tgc-aparece 400ms var(--ease-bounce); }
@keyframes tgc-aparece { from { opacity: 0; transform: scale(.4); } to { opacity: 1; transform: none; } }
.tgc-meta-de { font-size: 13px; line-height: 1.3; color: var(--tinta-2); hyphens: auto; overflow-wrap: anywhere; }
.tgc-meta-de b { color: var(--tinta); font-weight: 600; }
.tgc-meta-raya { height: 6px; border-radius: 6px; background: var(--linea); overflow: hidden; }
.tgc-meta-raya i { display: block; height: 100%; width: 0; border-radius: 6px; transition: width 700ms var(--ease-emph); }
.tgc-meta.fuerza .tgc-meta-n { color: var(--fuerza); } .tgc-meta.fuerza .tgc-meta-raya i { background: var(--fuerza); }
.tgc-meta.mov .tgc-meta-n { color: var(--mov); } .tgc-meta.mov .tgc-meta-raya i { background: var(--mov); }
.tgc-meta.grupos .tgc-meta-n { color: var(--zonas); } .tgc-meta.grupos .tgc-meta-raya i { background: var(--zonas); }
.tgc-marc-n .pop { display: inline-block; animation: tgc-pop var(--t-slower) var(--ease-bounce); }
@keyframes tgc-pop { 0% { transform: scale(1); } 40% { transform: scale(1.18); color: var(--oro); } 100% { transform: scale(1); } }
/* «Anotar movimiento», bajo la semana */
.tgc-mov-btn { justify-self: stretch; }
.tgc-mov-btn svg { color: var(--mov); }

/* (8-11-2026, bloque 5) «Hoy en la isla»: una tarjeta de oro suave con la zona, los chips del tiempo, el aviso
   de AEMET si lo hay, el consejo y la fuente */
.tgc-hoy-isla { min-width: 0; }
.tgc-hoy-caja { border-radius: 22px; background: var(--oro-f); padding: 16px 18px 14px; display: grid; gap: 10px; }
/* min-width: 0, para que la fila no ensanche la tarjeta con el ancho del desplegable (nota 48, 4a) */
.tgc-hoy-cab { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-width: 0; }
.tgc-hoy-cab h2 { margin: 0; font: 600 24px/1.1 var(--font-display); letter-spacing: -0.2px; }
/* 60 %, y no 52 %: con la letra a 16 px (abajo), de 360 px en adelante caben todas las zonas en los diez idiomas
   («Puerto de la Cruz» incluida); por debajo de 360, la zona va debajo del título (más abajo) (nota 48, 4a). */
.tgc-hoy-zona { position: relative; display: inline-flex; align-items: center; flex: none; max-width: 60%; }
/* Los dos desplegables (la zona del tiempo de «Hoy en la isla» y el deporte), a 16 px: desde el 17-11-2026 la app
   deja ampliar con dos dedos (nota 48, 4a) y el iPhone amplía la página solo al tocar una caja de menos de 16 px. */
.tgc-hoy-zona select {
  appearance: none; -webkit-appearance: none; max-width: 100%; min-height: 36px; padding: 0 28px 0 12px; border-radius: 999px; border: 1px solid var(--linea);
  background: var(--tarjeta); color: var(--tinta); font: 600 16px/1 var(--font-body); text-overflow: ellipsis; cursor: pointer;
}
.tgc-hoy-zona svg { position: absolute; right: 10px; pointer-events: none; color: var(--tinta-2); }
/* Por debajo de 360 px, la zona va debajo del título y con todo el ancho: con la letra a 16 px, al lado del título se
   salía de la tarjeta a 320 px en francés (9 px) y en búlgaro (3 px). Así se lee entera, también «Puerto de la Cruz»,
   que con 13 px se acortaba a 320 y 340 px en los diez idiomas (medido el 18-11-2026 a 320, 340, 360, 375, 390 y
   430 px; de 360 en adelante, todo como estaba). */
@media (max-width: 359px) {
  .tgc-hoy-cab { flex-wrap: wrap; }
  .tgc-hoy-zona { max-width: 100%; }
}
.tgc-hoy-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.tgc-hoy-chips:empty { display: none; }
.tgc-hoy-chip { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; padding: 6px 10px; border-radius: 10px; background: var(--tarjeta); color: var(--tinta); }
.tgc-hoy-chip svg { width: 16px; height: 16px; flex: none; }
/* el UV con los colores de la OMS por categoría (amarillo, naranja, rojo, violeta); bajo, neutro */
.tgc-hoy-chip.uv-moderado { background: var(--n3); color: #12233A; }
.tgc-hoy-chip.uv-alto { background: var(--n2); color: #12233A; }
.tgc-hoy-chip.uv-muyalto { background: var(--n1); color: #12233A; }
.tgc-hoy-chip.uv-extremo { background: var(--zonas); color: #FFFFFF; }
.tgc-hoy-estado, .tgc-hoy-fuente { font-size: 13px; color: var(--tinta-2); margin: 0; }
/* el crédito de Open-Meteo (el de la app, .om-credito, va en blanco para sus paneles oscuros): aquí, en el color de la fuente */
.tgc-hoy-credito .om-credito { margin: -6px 0 0; color: var(--tinta-2); }
.tgc-hoy-credito .om-credito a { color: inherit; text-decoration-color: var(--linea); }
.tgc-hoy-aviso { display: grid; gap: 6px; }
.tgc-hoy-aviso-fila { margin: 0; font-size: 14px; display: flex; flex-wrap: wrap; gap: 4px 8px; align-items: baseline; }
.tgc-hoy-aviso .tgc-aviso-cuando { color: var(--tinta-2); font-size: 13px; }
.tgc-aviso-amarillo, .tgc-aviso-naranja, .tgc-aviso-rojo { font-weight: 700; padding: 3px 9px; border-radius: 999px; color: #12233A; }
.tgc-aviso-amarillo { background: #FFE48A; } .tgc-aviso-naranja { background: #FFB74D; } .tgc-aviso-rojo { background: #FF8A80; }
.tgc-hoy-consejo { margin: 0; padding-top: 12px; border-top: 1px solid rgba(138,106,18,0.28); font-size: 15px; line-height: 1.45; font-weight: 600; }
#cuerpo-panel[data-tema="noche"] .tgc-hoy-consejo { border-top-color: rgba(245,199,107,0.32); }

/* «Cruce la isla»: el esquema, la cuenta de kilómetros, la barra con las paradas y la siguiente */
.tgc-isla { display: grid; gap: 12px; min-width: 0; }
.tgc-isla h2 { margin: 0; font: 600 28px/1.1 var(--font-display); color: var(--tinta); letter-spacing: .1px; text-wrap: balance; }
.tgc-isla .tgc-sub { margin: 2px 0 0; font-size: 14px; color: var(--tinta-2); line-height: 1.4; }
.tgc-mapa { position: relative; border-radius: 22px; overflow: hidden; background: var(--mov-f); }
.tgc-mapa svg { display: block; width: 100%; height: auto; }
.tgc-etiqueta { position: absolute; right: 10px; top: 10px; font-size: 12px; font-weight: 700; padding: 4px 9px; border-radius: 999px; border: 1px dashed var(--tinta-2); color: var(--tinta-2); background: var(--mov-f); }
#tgc-isla-esquema { right: auto; left: 10px; display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 600; letter-spacing: .03em; padding: 3px 9px 3px 8px; border: 1px solid var(--etiqueta-b); background: var(--etiqueta-f); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }
#tgc-isla-esquema::before { content: ''; width: 12px; border-top: 1.8px dotted currentColor; }
.tgc-isla-tierra { fill: var(--isla-relleno); stroke: var(--isla-borde); }
.tgc-isla-relieve.noche { display: none; }
#cuerpo-panel[data-tema="noche"] .tgc-isla-relieve.dia { display: none; }
#cuerpo-panel[data-tema="noche"] .tgc-isla-relieve.noche { display: inline; }
.tgc-isla-teide { fill: var(--tinta); stroke: var(--halo-mapa); stroke-width: 1.4px; paint-order: stroke; stroke-linejoin: round; }
.tgc-isla-teide-t { font: 700 12.5px var(--font-display); fill: var(--tinta); paint-order: stroke; stroke: var(--halo-mapa); stroke-width: 2.8px; stroke-linejoin: round; }
.tgc-isla-alt { font: 500 8px var(--font-body); fill: var(--tinta-2); paint-order: stroke; stroke: var(--halo-mapa); stroke-width: 2.4px; stroke-linejoin: round; }
.tgc-isla-funda { stroke: var(--isla-funda); stroke-width: 6.5; }
.tgc-isla-ruta { stroke: var(--gr-rojo); opacity: .9; }
.tgc-isla-ruta.oficial { stroke-dasharray: 5 4; opacity: 1; }
.tgc-isla-hecha { stroke: var(--mov); }
.tgc-isla-parada circle { fill: var(--isla-punto); stroke: var(--mov); }
.tgc-isla-parada.pasada circle { fill: var(--mov); stroke: var(--isla-punto); }
.tgc-isla-parada circle.nucleo { fill: var(--mov); stroke: none; }
.tgc-isla-parada.pasada circle.nucleo { fill: var(--isla-punto); }
.tgc-isla-parada text { font: 500 10.4px var(--font-body); fill: var(--tinta); paint-order: stroke; stroke: var(--halo-mapa); stroke-width: 2.8px; stroke-linejoin: round; }
.tgc-isla-parada.pasada text { fill: var(--mov); font-weight: 500; }
/* (encima del bloque 8) la etiqueta que el compañero tiene encima, aclarada mientras está ahí */
.tgc-isla-teide-t, .tgc-isla-alt, .tgc-isla-parada text { transition: opacity .25s ease; }
.tgc-isla-teide-t.tapada, .tgc-isla-alt.tapada, .tgc-isla-parada text.tapada { opacity: .25; }
@media (prefers-reduced-motion: reduce) { .tgc-isla-teide-t, .tgc-isla-alt, .tgc-isla-parada text { transition: none; } }
.tgc-isla-escala .linea { fill: none; stroke: var(--tinta-2); stroke-width: 1.1; stroke-linecap: round; }
.tgc-isla-escala text { font: 500 8.2px var(--font-body); fill: var(--tinta-2); paint-order: stroke; stroke: var(--halo-mapa); stroke-width: 2.4px; stroke-linejoin: round; }
.tgc-isla-escala .aguja { fill: var(--tinta-2); }
.tgc-isla-sendero { cursor: pointer; }
.tgc-isla-sendero .toque { fill: transparent; }
.tgc-isla-sendero .punto { fill: var(--isla-punto); stroke: var(--tinta-2); stroke-width: 1.3; }
.tgc-isla-sendero.hecho .punto { fill: var(--verde); stroke: var(--isla-punto); }
.tgc-isla-marca { cursor: pointer; }
.tgc-isla-marca .sombra { fill: #000; opacity: .22; }
/* (bloque 8) el compañero se mueve: piernas y brazos desde arriba, la cola desde su raíz, las ruedas y la biela */
.tgc-comp-arte .pierna-a, .tgc-comp-arte .pierna-b, .tgc-comp-arte .brazo-a, .tgc-comp-arte .brazo-b, .tgc-comp-arte .cola { transform-box: fill-box; transform-origin: 50% 6%; }
.tgc-comp-arte .cola { transform-origin: 100% 12%; }
.tgc-isla-marca.anda .pierna-a, .tgc-isla-marca.anda .brazo-b { animation: tgc-paso .46s ease-in-out infinite alternate; }
.tgc-isla-marca.anda .pierna-b, .tgc-isla-marca.anda .brazo-a { animation: tgc-paso .46s ease-in-out infinite alternate-reverse; }
.tgc-isla-marca.anda .comp-carretera .pierna-a, .tgc-isla-marca.anda .comp-montana .pierna-a, .tgc-isla-marca.anda .comp-electrica .pierna-a { animation: tgc-pedal .35s ease-in-out infinite alternate; }
.tgc-isla-marca.anda .comp-carretera .pierna-b, .tgc-isla-marca.anda .comp-montana .pierna-b, .tgc-isla-marca.anda .comp-electrica .pierna-b { animation: tgc-pedal .35s ease-in-out infinite alternate-reverse; }
.tgc-isla-marca.anda .rueda, .tgc-isla-marca.anda .biela { animation: tgc-gira .7s linear infinite; }
.tgc-isla-marca .cola { animation: tgc-cola 1.6s ease-in-out infinite alternate; }
.tgc-isla-marca.salta .tgc-isla-salto { animation: tgc-salta .6s cubic-bezier(.3,.7,.4,1); }
@keyframes tgc-paso { from { transform: rotate(-17deg); } to { transform: rotate(17deg); } }
@keyframes tgc-pedal { from { transform: rotate(-9deg); } to { transform: rotate(9deg); } }
@keyframes tgc-gira { to { transform: rotate(360deg); } }
@keyframes tgc-cola { from { transform: rotate(-7deg); } to { transform: rotate(9deg); } }
@keyframes tgc-salta { 0% { transform: translateY(0); } 35% { transform: translateY(-7px); } 60% { transform: translateY(0); } 78% { transform: translateY(-2px); } 100% { transform: translateY(0); } }
.tgc-cuenta { display: flex; align-items: baseline; gap: 10px; }
.tgc-isla-cifra { font: 600 54px/.9 var(--font-display); color: var(--mov); letter-spacing: -1px; font-variant-numeric: tabular-nums; }
.tgc-de { font-size: 14px; color: var(--tinta-2); }
.tgc-tramo { height: 8px; border-radius: 8px; background: var(--linea); position: relative; margin: 0 7px; }
.tgc-tramo i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 8px; background: var(--mov); transition: width 900ms var(--ease-emph); }
.tgc-tramo b { position: absolute; top: -3px; width: 14px; height: 14px; margin-left: -7px; border-radius: 50%; background: var(--fondo); border: 2px solid var(--tinta-2); box-sizing: border-box; }
.tgc-tramo b.pasada { background: var(--mov); border-color: var(--mov); }
.tgc-sig { margin: 0; font-size: 15px; line-height: 1.45; }
/* (bloque 8) «Su compañero de travesía»: tres botones por fila, con su dibujo */
.tgc-comp { display: grid; gap: 8px; margin-top: 4px; min-width: 0; }
.tgc-comp-f { display: grid; gap: 6px; min-width: 0; }
.tgc-comp-fl { font-size: 12px; font-weight: 600; color: var(--tinta-2); }
.tgc-comp-ops { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.tgc-comp-op { display: grid; justify-items: center; align-content: start; gap: 2px; padding: 8px 4px 9px; border-radius: 16px; border: 1.5px solid var(--linea); background: var(--tarjeta); color: var(--tinta); font: inherit; font-size: 12.5px; font-weight: 500; line-height: 1.2; text-align: center; min-width: 0; min-height: 96px; transition: border-color var(--t-fast) var(--ease-out), background var(--t-fast) var(--ease-out), transform var(--t-fast) var(--ease-out); }
.tgc-comp-op svg { width: 64px; height: 57px; display: block; }
.tgc-comp-op[aria-pressed="true"] { border-color: var(--mov); background: var(--mov-f); box-shadow: inset 0 0 0 1px var(--mov); font-weight: 600; }
.tgc-comp-op:active { transform: scale(.97); }
.tgc-comp-nom { overflow-wrap: anywhere; }
.tgc-comp .tgc-ayuda { margin: 0; }
/* «Senderos de la isla»: la cuenta, la barra y las zonas que se abren */
.tgc-send { display: grid; gap: 12px; min-width: 0; }
.tgc-send h2 { margin: 0; font: 600 28px/1.1 var(--font-display); color: var(--tinta); letter-spacing: .1px; text-wrap: balance; }
.tgc-send .tgc-sub { margin: 2px 0 0; font-size: 14px; color: var(--tinta-2); line-height: 1.4; }
.tgc-send-cuenta { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }
.tgc-send-pc { font: 600 44px/.9 var(--font-display); color: var(--verde); font-variant-numeric: lining-nums proportional-nums; white-space: nowrap; }
.tgc-send-pcs { font-size: .52em; margin-left: .06em; vertical-align: .32em; font-family: var(--font-body); font-weight: 600; }
.tgc-send-barra { height: 8px; border-radius: 8px; background: var(--linea); position: relative; overflow: hidden; }
.tgc-send-barra i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 8px; background: var(--verde); transition: width 700ms var(--ease-emph); }
.tgc-send-lista { display: grid; gap: 8px; min-width: 0; }
.tgc-send-zona { border-radius: 16px; background: var(--tarjeta); box-shadow: var(--sombra); overflow: hidden; min-width: 0; }
.tgc-send-zona summary { display: flex; align-items: center; gap: 10px; padding: 12px 14px; min-height: 48px; box-sizing: border-box; cursor: pointer; list-style: none; font-weight: 600; font-size: 15px; }
.tgc-send-zona summary::-webkit-details-marker { display: none; }
.tgc-send-zona summary::after { content: ''; flex: none; width: 8px; height: 8px; margin: -4px 4px 0 auto; border-right: 2px solid var(--tinta-2); border-bottom: 2px solid var(--tinta-2); transform: rotate(45deg); transition: transform var(--t-fast) var(--ease-out); }
.tgc-send-zona[open] summary::after { transform: rotate(-135deg); margin-top: 4px; }
.tgc-send-zc { font-size: 13px; font-weight: 500; color: var(--tinta-2); }
.tgc-send-zona.completa .tgc-send-zc { color: var(--verde); font-weight: 700; }
.tgc-send-ul { list-style: none; margin: 0; padding: 0 8px 8px; display: grid; gap: 2px; }
.tgc-send-op { width: 100%; display: flex; align-items: center; gap: 12px; padding: 9px 8px 9px 12px; min-height: 48px; border-radius: 12px; border: 0; background: transparent; color: var(--tinta); font: inherit; text-align: left; }
.tgc-send-op:active { background: var(--suave); }
.tgc-send-op.destaca { animation: tgc-destaca 1.6s var(--ease-out); }
@keyframes tgc-destaca { 0%, 35% { background: var(--verde-f); } 100% { background: transparent; } }
.tgc-send-txt { display: grid; gap: 2px; min-width: 0; flex: 1; }
.tgc-send-nom { font-size: 14px; font-weight: 500; line-height: 1.3; overflow-wrap: anywhere; }
.tgc-send-meta { font-size: 12.5px; color: var(--tinta-2); line-height: 1.3; overflow-wrap: anywhere; }
.tgc-send-est { justify-self: start; max-width: 100%; box-sizing: border-box; padding: 1px 8px; border-radius: 999px; font-size: 11.5px; font-weight: 700; line-height: 1.5; letter-spacing: .01em; overflow-wrap: anywhere; }
.tgc-send-est[hidden] { display: none; }
.tgc-send-est-cerrado { background: var(--rojo-f); color: var(--rojo); }
.tgc-send-est-restringido, .tgc-send-est-solo_reserva { background: var(--oro-f); color: var(--oro); }
.tgc-send-marca { flex: none; width: 28px; height: 28px; box-sizing: border-box; border-radius: 50%; border: 1.5px solid var(--linea); display: grid; place-items: center; color: transparent; transition: background var(--t-fast) var(--ease-out), border-color var(--t-fast) var(--ease-out); }
.tgc-send-marca svg { width: 14px; height: 14px; display: block; }
.tgc-send-op[aria-pressed="true"] .tgc-send-marca { background: var(--verde); border-color: var(--verde); color: #fff; }
#cuerpo-panel[data-tema="noche"] .tgc-send-op[aria-pressed="true"] .tgc-send-marca { color: #0F1117; }
.tgc-send-op[aria-pressed="true"] .tgc-send-meta { color: var(--verde); font-weight: 600; }
.tgc-send-arte { width: 120px; height: 120px; }

/* ── los sellos (8-11-2026, bloque 6): una página de pasaporte con el borde dentado, de lado a lado, y la tira
   que se desliza; la postal, una tarjeta con la miniatura torcida; la celebración, una tarjeta sobre todo ── */
.tgc-sellos { position: relative; margin: 0 calc(-1 * var(--gr)) 0 calc(-1 * var(--gl)); padding: 24px 0 18px; background: var(--tarjeta); min-width: 0; }
.tgc-sellos::before, .tgc-sellos::after { content: ""; position: absolute; left: 0; right: 0; height: 9px; background: radial-gradient(circle at 9px 0, var(--fondo) 6.5px, transparent 7px) 0 0 / 18px 9px repeat-x; pointer-events: none; }
.tgc-sellos::before { top: 0; }
.tgc-sellos::after { bottom: 0; transform: scaleY(-1); }
.tgc-sellos-cab { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding: 0 var(--gr) 0 var(--gl); min-width: 0; }
.tgc-sellos-cab h2 { margin: 0; font: 600 28px/1.1 var(--font-display); color: var(--tinta); letter-spacing: .1px; text-wrap: balance; }
.tgc-sellos-cab .tgc-sub { margin: 2px 0 0; font-size: 14px; color: var(--tinta-2); line-height: 1.4; }
.tgc-sellos-n { position: static; flex: none; margin-top: 4px; border-style: solid; background: var(--fondo); font-variant-numeric: tabular-nums; }
.tgc-sellos-lista { list-style: none; margin: 14px 0 0; padding: 6px var(--gr) 10px var(--gl); scroll-padding: 0 var(--gr) 0 var(--gl); display: flex; gap: 14px; overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
.tgc-sellos-lista::-webkit-scrollbar { display: none; }
.tgc-sello { position: relative; flex: none; width: 92px; display: flex; flex-direction: column; align-items: center; gap: 6px; scroll-snap-align: start; text-align: center; color: var(--tinta); }   /* relative: su .tgc-sr (absoluto) se queda dentro de la tira, no ensancha la sección */
.tgc-sello svg { width: 86px; height: 86px; display: block; }
.tgc-sello-nom { font-size: 12px; font-weight: 600; line-height: 1.2; }
.tgc-sello-cond { font-size: 11px; color: var(--tinta-2); line-height: 1.2; }
.tgc-sello.falta { color: var(--tinta-2); }
.tgc-sello.falta svg { opacity: .5; }
.tgc-sello.nuevo svg { animation: tgc-sellar .6s cubic-bezier(.2, 1.5, .4, 1); }
@keyframes tgc-sellar { from { transform: scale(1.7) rotate(-20deg); opacity: 0; } to { transform: none; opacity: 1; } }
.tgc-hoja-sello { margin: 0; font-size: 14px; font-weight: 700; color: var(--oro); }
.tgc-postal { min-width: 0; }
.tgc-postal-caja { border-radius: 22px; background: var(--tarjeta); border: 1px solid var(--linea); padding: 16px; display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 16px; align-items: center; }
.tgc-postal-mini { position: relative; width: 96px; aspect-ratio: 4 / 5; border-radius: 10px; overflow: hidden; background: var(--fondo); box-shadow: var(--sombra); transform: rotate(-3deg); }
.tgc-postal-mini > svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.tgc-postal-mini-fig { position: absolute; left: 50%; bottom: 3%; height: 74%; width: auto; aspect-ratio: 1 / 2; transform: translateX(-50%); }
.tgc-postal-mini-fig svg { width: 100%; height: 100%; display: block; }
img.tgc-postal-mini-fig { object-fit: contain; }
.tgc-postal-txt { display: grid; gap: 6px; min-width: 0; justify-items: start; }
.tgc-postal-txt h2 { margin: 0; font: 600 28px/1.1 var(--font-display); color: var(--tinta); letter-spacing: .1px; text-wrap: balance; }
.tgc-postal-txt p { margin: 0; font-size: 15px; line-height: 1.45; color: var(--tinta-2); }
/* El botón puede partir su texto en dos líneas a cualquier ancho (hasta el 18-11-2026, solo por debajo de 360 px): a 360
   y 375 px, «Créer ma carte postale», «Meine Postkarte erstellen», «Mijn ansichtkaart maken» y «Създай картичката ми»
   no cabían en una, y el botón ensanchaba su columna hasta 28 px fuera de la pantalla (ya pasaba en la app publicada).
   Donde cabe, sigue en una línea y con la misma altura. De 360 px en adelante, el icono se queda en sus 18 px aunque
   el texto vaya en dos líneas; por debajo de 360, como estaba (el icono algo más pequeño y el texto en dos líneas: con
   el icono entero, el alemán pasaba a tres). */
.tgc-postal-txt .tgc-btn { margin-top: 6px; white-space: normal; text-align: left; max-width: 100%; padding-block: 8px; }
@media (min-width: 360px) { .tgc-postal-txt .tgc-btn svg { flex: none; } }
.tgc-fiesta { position: fixed; inset: 0; z-index: 12; display: grid; place-items: center; background: var(--velo); -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px); padding: 24px; opacity: 0; transition: opacity var(--t-normal) var(--ease-out); }
.tgc-fiesta.dentro { opacity: 1; }
.tgc-fiesta-tarj { position: relative; width: min(100%, 340px); max-height: calc(100vh - 48px); max-height: calc(100svh - 48px); overflow: auto; border-radius: 28px; background: var(--hoja); color: var(--tinta); padding: 26px 22px 20px; text-align: center; box-shadow: 0 20px 60px rgba(0,0,0,.35); transform: translateY(16px) scale(.96); transition: transform var(--t-slow) var(--ease-bounce); }
.tgc-fiesta.dentro .tgc-fiesta-tarj { transform: none; }
.tgc-fiesta-tarj > svg { width: 170px; height: 170px; margin: 0 auto; display: block; animation: tgc-sellar .7s cubic-bezier(.2, 1.5, .4, 1) .1s both; }
.tgc-fiesta-varios { display: flex; justify-content: center; gap: 6px; }
.tgc-fiesta-varios svg { width: 96px; height: 96px; animation: tgc-sellar .6s cubic-bezier(.2, 1.5, .4, 1) both; }
.tgc-fiesta-varios svg:nth-child(2) { animation-delay: .12s; }
.tgc-fiesta-varios svg:nth-child(3) { animation-delay: .24s; }
.tgc-fiesta-tarj h2 { margin: 10px 0 0; font: 600 32px/1.05 var(--font-display); color: var(--tinta); text-wrap: balance; }
.tgc-fiesta-tarj p { margin: 8px 0 0; font-size: 15px; line-height: 1.45; color: var(--tinta-2); }
.tgc-fiesta-botones { display: grid; gap: 8px; margin-top: 18px; }
.tgc-fiesta-botones .tgc-btn { width: 100%; }
img.tgc-postal-img { width: 100%; height: auto; border-radius: 14px; display: block; box-shadow: var(--sombra); }
.tgc-fiesta-rayos { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.tgc-fiesta-rayos i { position: absolute; left: 50%; top: 42%; width: 6px; height: 22px; margin: -11px 0 0 -3px; border-radius: 6px; opacity: 0; animation: tgc-rayito 1s ease-out forwards; }
@keyframes tgc-rayito { 0% { transform: rotate(var(--a)) translateY(-60px) scaleY(.4); opacity: 0; } 25% { opacity: 1; } 100% { transform: rotate(var(--a)) translateY(-220px) scaleY(1); opacity: 0; } }

/* la semana, día a día: las series anotadas cada día, en oro */
.tgc-dias7 { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; position: relative; }
.tgc-dia {
  width: 100%; display: grid; grid-template-rows: 64px 8px auto; justify-items: center; gap: 5px; padding: 6px 0; border: 0; border-radius: 12px;
  background: transparent; color: var(--tinta-2); transition: background var(--t-fast) var(--ease-out);
}
.tgc-dia:hover { background: var(--suave); }
.tgc-dia[aria-pressed="true"] { background: var(--oro-f); }
.tgc-dia-col { position: relative; align-self: stretch; width: 100%; display: flex; align-items: flex-end; justify-content: center; border-bottom: 1px solid var(--linea); }
.tgc-dia-barra { display: block; width: min(18px, 60%); border-radius: 4px 4px 0 0; background: var(--oro-vivo); transform-origin: bottom; }
/* las barras crecen solo al abrir la pantalla (no cada vez que se anota o se cambia de idioma) */
.tgc.tgc-entra .tgc-dia-barra { animation: tgc-crece 600ms var(--ease-emph) both; }
.tgc-dia-barra.cero { height: 2px !important; width: 8px; border-radius: 1px; background: var(--suave-2); animation: none; }
@keyframes tgc-crece { from { transform: scaleY(0); } to { transform: scaleY(1); } }
 /* (bloque 4) el punto del movimiento, bajo la barra: del color del movimiento cuando el día lo tiene */
.tgc-dia-mov { display: block; width: 8px; height: 8px; border-radius: 50%; background: transparent; transition: background var(--t-normal) var(--ease-out), transform var(--t-slow) var(--ease-bounce); transform: scale(.5); }
.tgc-dia.con-mov .tgc-dia-mov { background: var(--mov); transform: none; }
.tgc-dia-l { font-size: 12px; font-weight: 600; line-height: 1; text-transform: capitalize; }
.tgc-dia.es-hoy .tgc-dia-l { color: var(--tinta); font-weight: 700; }
.tgc-dia-info { min-height: 2.9em; }
.tgc-dia-txt { font-weight: 600; font-size: 14px; }
.tgc-dia-txt::first-letter { text-transform: uppercase; }
.tgc-dia-grupos { font-size: 13px; color: var(--tinta-2); }
.tgc-reco { display: grid; grid-template-columns: 22px 1fr; gap: 10px; align-items: start; padding: 12px 14px; border-radius: 16px; background: var(--oro-f); color: var(--tinta); font-size: 14px; line-height: 1.45; }
.tgc-reco svg { color: var(--oro); margin-top: 1px; }
.tgc-reco-txt { display: grid; gap: 6px; min-width: 0; }
.tgc-fuentes, .tgc-ayuda { font-size: 13px; color: var(--tinta-2); line-height: 1.45; }
.tgc-cifras-p { font-size: 15px; line-height: 1.5; }

/* ── los 12 grupos: una rejilla de botones (el nombre, el color del nivel, las series y la última vez) ── */
.tgc-lista { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.tgc-fila {
  width: 100%; min-width: 0; min-height: 76px; padding: 10px 10px 9px; border-radius: 16px; border: 1px solid var(--linea); background: var(--tarjeta); text-align: start;
  display: flex; flex-direction: column; justify-content: space-between; gap: 6px; position: relative;
  transition: border-color var(--t-fast) var(--ease-out), background var(--t-fast) var(--ease-out), transform var(--t-fast) var(--ease-out);
}
.tgc-fila:hover { border-color: var(--tinta-2); }
.tgc-fila:active { transform: scale(.97); }
.tgc-fila.con { border-color: transparent; box-shadow: inset 0 0 0 1.5px var(--tinta); }
.tgc-fila.prio { border: 1.5px dashed var(--tinta); }
.tgc-fila.prio.con { box-shadow: none; background: var(--fondo); }
.tgc.tgc-entra .tgc-fila { animation: tgc-entra 500ms var(--ease-emph) both; }
@keyframes tgc-entra { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.tgc-fila-nom { font-size: 13px; font-weight: 600; line-height: 1.2; overflow-wrap: anywhere; }
.tgc-fila-prio { display: inline-block; margin-left: 2px; padding: 0 6px; border-radius: 999px; border: 1.5px dashed var(--tinta-2); font-size: 10px; font-weight: 600; line-height: 1.5; letter-spacing: .01em; color: var(--tinta-2); white-space: nowrap; vertical-align: 1px; }
.tgc-fila-dato { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--tinta-2); font-variant-numeric: tabular-nums; }
.tgc-fila-dato .tgc-nivel { width: 12px; height: 12px; }
.tgc-fila-cuando { font-size: 11px; color: var(--tinta-2); }

/* ── el editor del aspecto ── */
.tgc-editor-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.tgc-sec { display: grid; gap: 16px; padding-top: 16px; border-top: 1px solid var(--linea); }
.tgc-sec h3 { margin: 0; font: 600 20px/1.2 var(--font-display); color: var(--tinta); }
.tgc-op { border: 0; margin: 0; padding: 0; min-width: 0; display: grid; gap: 8px; }
.tgc-op legend { padding: 0; margin-bottom: 8px; font-weight: 600; font-size: 14px; }
.tgc-chips, .tgc-colores { display: flex; flex-wrap: wrap; gap: 8px; }
.tgc-chip, .tgc-color { position: relative; display: inline-block; }
.tgc-chip input, .tgc-color input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.tgc-chip span {
  display: inline-flex; align-items: center; min-height: 40px; padding: 0 15px; border-radius: 999px; border: 1.5px solid var(--linea);
  background: var(--fondo); font-size: 14px; transition: border-color var(--t-fast) var(--ease-out), background var(--t-fast) var(--ease-out), color var(--t-fast) var(--ease-out);
}
.tgc-chip input:checked + span { border-color: var(--tinta); background: var(--tinta); color: var(--fondo); font-weight: 600; }
.tgc-chip:hover span { border-color: var(--tinta-2); }
.tgc-color span { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--linea); transition: transform var(--t-fast) var(--ease-out), box-shadow var(--t-fast) var(--ease-out); }
.tgc-color input:checked + span { border-color: var(--tarjeta); box-shadow: 0 0 0 2px var(--tarjeta), 0 0 0 4px var(--tinta); transform: scale(1.06); }
.tgc-chip input:focus-visible + span, .tgc-color input:focus-visible + span { outline: 3px solid var(--zonas); outline-offset: 2px; }

/* ── botones ── */
.tgc-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 0 18px; border-radius: 14px; border: 1.5px solid var(--linea);
  background: var(--tarjeta); color: var(--tinta); font-weight: 700; font-size: 15px; min-height: 48px; white-space: nowrap;
  transition: transform var(--t-fast) var(--ease-out), background var(--t-fast) var(--ease-out), border-color var(--t-fast) var(--ease-out);
}
.tgc-btn:hover { border-color: var(--tinta-2); }
/* con la letra más grande, elegida en «Accesibilidad» (nota 163), el nombre de un botón puede ir en dos líneas (nota 168) */
html[data-letra] .tgc-btn { white-space: normal; padding-top: 8px; padding-bottom: 8px; line-height: 1.25; }
.tgc-btn:active { transform: scale(.97); }
.tgc-btn:disabled { opacity: .45; cursor: default; transform: none; }
.tgc-btn.gold { background: var(--oro-vivo); color: var(--boton-tinta); border-color: var(--oro-vivo); }
.tgc-btn.gold:hover { filter: brightness(1.05); }
.tgc-btn.ghost { background: transparent; }
.tgc-btn.sm { padding: 0 14px; min-height: 40px; font-size: 14px; font-weight: 600; }
.tgc-btn.wide { width: 100%; }
.tgc-link { background: none; border: 0; color: var(--tinta-2); text-decoration: underline; text-underline-offset: 3px; padding: 8px 4px; font-size: 14px; justify-self: center; }

/* ── el pie ── */
.tgc-pie { display: grid; gap: 8px; padding: 8px var(--gr) 0 var(--gl); font-size: 13px; color: var(--tinta-2); text-align: center; }
.tgc-pie p { margin: 0; }
.tgc-confirm { display: grid; gap: 10px; padding: 12px; border-radius: 16px; border: 1px solid var(--rojo); background: var(--rojo-f); color: var(--tinta); }
.tgc-confirm div { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }

/* ── «Evolución» (#99, 10-11-2026): «Sus datos» y «Su evolución», las tarjetas del perfil. modulos/perfil.js las
   presta con sus reglas (.tgp-*, y la clase tgp en #tgc-evo-montaje); aquí, los colores de esta pantalla, en Día y
   en Noche: sus variables, y lo poco que el perfil escribe con un color fijo, pensado para su fondo oscuro ── */
#tgc-evo-montaje {
  --panel: var(--tarjeta); --panel2: var(--fondo); --border: var(--linea); --text: var(--tinta); --muted: var(--tinta-2); --dark: var(--fondo);
  --gold: var(--oro); --gold-light: var(--oro-vivo); --ok: var(--verde); --warn: var(--oro); --bad: var(--rojo);
  --shadow-glow: 0 0 0 3px var(--zonas-f); --r: 22px;
  color-scheme: inherit; max-width: none; margin: 0; gap: 26px;
}
#cuerpo-panel[data-tema="noche"] #tgc-evo-montaje { --gold: var(--oro-vivo); --gold-light: var(--oro); }
#tgc-evo-montaje .tgp-card { padding: 18px 16px; }
#tgc-evo-montaje .tgp-card-head { flex-wrap: wrap; align-items: center; }
#tgc-evo-montaje .tgp-card h2 { font: 600 28px/1.1 var(--font-display); color: var(--tinta); letter-spacing: .1px; }
#tgc-evo-montaje .tgp-input { background: var(--tarjeta); border: 1.5px solid var(--linea); }
#tgc-evo-montaje .tgp-input:focus { border-color: var(--zonas); box-shadow: 0 0 0 3px var(--zonas-f); }
#tgc-evo-montaje .tgp-seg, #tgc-evo-montaje .tgp-imc, #tgc-evo-montaje .tgp-tile, #tgc-evo-montaje .tgp-log li { background: var(--fondo); }
#tgc-evo-montaje .tgp-tile { border-color: transparent; }
#tgc-evo-montaje .tgp-seg button.is-on { background: var(--tinta); color: var(--fondo); }
#tgc-evo-montaje .tgp-btn { min-height: 44px; border-radius: 14px; border-width: 1.5px; font-weight: 700; }
#tgc-evo-montaje .tgp-btn:hover { box-shadow: none; border-color: var(--tinta-2); }
#tgc-evo-montaje .tgp-btn.gold, #tgc-evo-montaje .tgp-btn.gold:hover { background: var(--oro-vivo); border-color: var(--oro-vivo); color: var(--boton-tinta); }
#tgc-evo-montaje .tgp-imc .val, #tgc-evo-montaje .tgp-ranges button.is-on { color: var(--tinta); }
#tgc-evo-montaje .tgp-ranges button.is-on { background: var(--oro-f); border-color: var(--oro); }
#tgc-evo-montaje .tgp-imc .cat { background: var(--suave); }
#tgc-evo-montaje .tgp-imc .cat.ok { background: var(--verde-f); color: var(--verde); }
#tgc-evo-montaje .tgp-imc .cat.warn { background: var(--oro-f); color: var(--oro); }
#tgc-evo-montaje .tgp-imc .cat.bad { background: var(--rojo-f); color: var(--rojo); }
#tgc-evo-montaje .tgp-tile .v.up, #tgc-evo-montaje .tgp-tip b { color: var(--oro); }
#tgc-evo-montaje .tgp-chart .grid { stroke: var(--suave-2); }
#tgc-evo-montaje .tgp-chart .bar { opacity: 1; }
#tgc-evo-montaje .tgp-tip { background: var(--hoja); box-shadow: var(--sombra); }
#tgc-evo-montaje :focus-visible { outline: 3px solid var(--zonas); outline-offset: 2px; }

/* ── la barra de modos, abajo ── */
.tgc-modos {
  position: fixed; z-index: 8; left: 0; right: 0; bottom: 0; margin: 0 auto; width: 100%; max-width: 560px; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 2px;
  background: var(--tarjeta); border-top: 1px solid var(--linea);
  padding: 6px max(8px, env(safe-area-inset-right, 0px)) calc(6px + env(safe-area-inset-bottom, 0px)) max(8px, env(safe-area-inset-left, 0px));
}
.tgc-modos button {
  min-width: 0; min-height: 56px; padding: 4px 2px; border: 0; border-radius: 14px; background: transparent; color: var(--tinta-2);
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; font-size: 12px; font-weight: 600; line-height: 1.15;
  transition: color var(--t-normal) var(--ease-out), background var(--t-normal) var(--ease-out);
}
.tgc-modos button .txt { max-width: 100%; overflow-wrap: anywhere; hyphens: auto; text-align: center; }
.tgc-modos button svg { flex: none; }
.tgc-modos button[aria-pressed="true"] { color: var(--tinta); background: var(--oro-f); }
.tgc-modos button[aria-pressed="true"] svg { color: var(--oro); }

/* ── las hojas: la de un grupo, la ficha de un ejercicio y «Las cifras» ── */
.tgc-velo { position: fixed; inset: 0; z-index: 10; background: var(--velo); -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px); }
.tgc-hoja {
  position: fixed; left: 0; right: 0; bottom: 0; z-index: 11; margin: 0 auto; width: 100%; max-width: 560px; max-height: 80vh; max-height: 80svh; overflow: auto; overscroll-behavior: contain;
  border-radius: 26px 26px 0 0; background: linear-gradient(var(--hoja), var(--hoja)) var(--hoja); color: var(--tinta);
  padding: 10px max(18px, env(safe-area-inset-right, 0px)) calc(20px + env(safe-area-inset-bottom, 0px)) max(18px, env(safe-area-inset-left, 0px));
  display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; box-shadow: 0 -10px 40px rgba(0,0,0,0.25); animation: tgc-sube var(--t-slow) var(--ease-emph);
}
/* (27 de diciembre de 2026) El fondo de la hoja, como imagen (del mismo color al mismo color) y no solo como color. Uno liso, Chromium lo pinta en
   la capa que se desplaza y la da por opaca de lado a lado, también en las dos esquinas redondas: en cuanto algo se anima dentro con su propio
   recorte redondo (la cortinilla del vídeo, la barra del descanso), deja de pintar el velo detrás de ellas y salen dos triángulos claros. Con una
   imagen lo pinta en la caja de la hoja, con su curva. Lo mira el bloque 54 de tools/probar_cuerpo.js, punto a punto. */
/* (18 de diciembre de 2026) La columna de la hoja, como mucho la hoja (minmax(0, 1fr)): con la de por defecto, un boton
   que no cabia la ensanchaba, y en un iPhone de 320 px, en bulgaro, «Записване на движение» medía 329 px y su X de cerrar
   quedaba 9 px fuera de la pantalla. Y los botones de las filas de opciones (.tgc-seg) parten linea si no caben en
   la fila entera (abajo). */
@keyframes tgc-sube { from { transform: translateY(28px); opacity: .4; } to { transform: none; opacity: 1; } }
.tgc-asa { justify-self: center; width: 44px; height: 5px; border-radius: 5px; background: var(--linea); }
.tgc-hoja-cab { display: flex; align-items: flex-start; gap: 12px; }
.tgc-hoja-cab h2 { flex: 1; min-width: 0; margin: 0; padding-top: 6px; font: 600 30px/1.05 var(--font-display); color: var(--tinta); outline: none; text-wrap: balance; }
.tgc-hoja-cab.dos { flex-wrap: wrap; } .tgc-hoja-cab.dos h2 { order: 3; flex: 1 0 100%; padding-top: 0; } .tgc-hoja-cab.dos .tgc-icon-btn:last-child { margin-left: auto; }
.tgc-hoja-cab.parte h2 { overflow-wrap: anywhere; -webkit-hyphens: auto; hyphens: auto; }
.tgc-hoja-cab h2:focus-visible { outline: 3px solid var(--zonas); outline-offset: 2px; border-radius: 6px; }
.tgc-hoja .tgc-icon-btn { width: 44px; height: 44px; background: var(--fondo); border-color: transparent; color: var(--tinta); -webkit-backdrop-filter: none; backdrop-filter: none; }
.tgc-hoja p { margin: 0; }
.tgc-hoja-desc { color: var(--tinta); font-size: 15px; line-height: 1.5; }
.tgc-hoja-latin { color: var(--tinta-2); font: italic 500 16px/1.35 var(--font-display); }
.tgc-hoja h3 { margin: 6px 0 0; font-size: 15px; font-weight: 700; color: var(--tinta); }
/* el marcador: las series de 7 días en grande, el nivel y diez puntos (la referencia del ACSM) */
.tgc-marcador { padding: 14px 16px; border-radius: 20px; background: var(--fondo); display: grid; grid-template-columns: auto 1fr; gap: 6px 16px; align-items: center; }
.tgc-marc-n { grid-row: span 2; display: flex; align-items: center; gap: 10px; min-width: 1.1ch; font: 600 64px/.85 var(--font-display); letter-spacing: -2px; color: var(--tinta); font-variant-numeric: tabular-nums; }
.tgc-marc-n .tgc-nivel { width: 16px; height: 16px; }
.tgc-marc-t { font-size: 14px; color: var(--tinta-2); }
.tgc-marc-t b { color: var(--tinta); font-weight: 600; }
.tgc-diez { display: flex; gap: 5px; flex-wrap: wrap; align-items: center; }
.tgc-diez i { width: 17px; height: 17px; border-radius: 50%; border: 1.5px solid var(--tinta-2); transition: background var(--t-normal) var(--ease-out), transform var(--t-slow) var(--ease-bounce), border-color var(--t-normal) var(--ease-out); }
.tgc-diez i.si { border-color: var(--suave-3); transform: scale(1.06); }
.tgc-diez i.n1 { background: var(--n1); } .tgc-diez i.n2 { background: var(--n2); } .tgc-diez i.n3 { background: var(--n3); }
.tgc-diez .mas { font-size: 13px; font-weight: 700; margin-left: 2px; }
.tgc-h-linea { font-size: 14px; color: var(--tinta-2); }
.tgc-h-linea b { color: var(--tinta); font-weight: 600; }
/* «−», «+ 1 serie» y «+3» */
.tgc-sumar { display: grid; grid-template-columns: 56px 1fr 72px; gap: 10px; }
.tgc-sumar button { min-height: 60px; border-radius: 16px; font-weight: 700; font-size: 17px; display: flex; align-items: center; justify-content: center; gap: 8px; background: transparent; }
.tgc-sumar .tgc-menos { border: 1.5px solid var(--linea); font-size: 24px; }
.tgc-sumar .tgc-tres { border: 1.5px solid var(--tinta); }
.tgc-sumar button:disabled { opacity: .35; cursor: default; }
.tgc-sumar .tgc-btn.gold { padding: 0 12px; }
.tgc-h-fila { display: flex; align-items: center; justify-content: space-between; gap: 8px 12px; flex-wrap: wrap; }
.tgc-dias { display: inline-flex; gap: 8px; }
.tgc-dias button { min-height: 44px; padding: 0 14px; border-radius: 12px; border: 1.5px solid var(--linea); background: transparent; font-weight: 600; font-size: 14px; transition: border-color var(--t-fast) var(--ease-out), background var(--t-fast) var(--ease-out), color var(--t-fast) var(--ease-out); }
.tgc-dias button[aria-pressed="true"] { border-color: var(--tinta); background: var(--tinta); color: var(--fondo); }
.tgc-hist { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
.tgc-hist-fila { display: grid; grid-template-columns: minmax(0, 1fr) auto 40px; align-items: center; gap: 10px; padding: 4px 4px 4px 12px; border-radius: 12px; background: var(--fondo); }
.tgc-hist-n { font-weight: 600; font-variant-numeric: tabular-nums; }
.tgc-hist-f { color: var(--tinta-2); font-size: 13px; }
.tgc-hist-x { width: 40px; height: 40px; border: 0; border-radius: 10px; background: transparent; color: var(--tinta-2); font-size: 20px; line-height: 1; }
.tgc-hist-x:hover { color: var(--rojo); background: var(--rojo-f); }
/* (27-12-2026) corregir lo anotado: el lápiz de cada línea y su formulario, dentro de ella; en un móvil estrecho, la fecha debajo */
.tgc-hist-fila.con-lapiz { grid-template-columns: minmax(0, 1fr) auto auto; column-gap: 8px; }
.tgc-hist-bot { display: flex; gap: 2px; }
.tgc-hist-ed { display: grid; place-items: center; width: 40px; height: 40px; border: 0; border-radius: 10px; background: transparent; color: var(--tinta-2); }
.tgc-hist-ed:hover, .tgc-hist-ed[aria-expanded="true"] { color: var(--tinta); background: var(--tarjeta); }
@media (max-width: 379px) {
  .tgc-hist-fila.con-lapiz { grid-template-columns: minmax(0, 1fr) auto; row-gap: 0; }
  .con-lapiz .tgc-hist-f { grid-area: 2 / 1; padding-bottom: 4px; } .con-lapiz .tgc-hist-bot { grid-area: 1 / 2 / span 2; }
}
#tgc-hist-mas { justify-self: start; } #tgc-ej-corr-sitio:empty { display: none; }
.tgc-corr { grid-column: 1 / -1; outline: none; }
.tgc-hist .tgc-corr { margin: 2px 0 4px; padding: 12px 8px 8px 0; border-radius: 0; border-top: 1px solid var(--linea); background: none; }
.tgc-corr-tit { font-weight: 700; font-size: 15px; font-variant-numeric: tabular-nums; }
/* el día, entre sus dos flechas: no se mueven aunque cambie su nombre */
.tgc-paso.tgc-corr-dias { display: grid; grid-template-columns: 44px minmax(0, 1fr) 44px; width: min(100%, 250px); }
.tgc-corr-dias span { text-align: center; font-weight: 600; font-size: 14.5px; line-height: 1.25; }
.tgc-corr-pie { display: flex; flex-wrap: wrap; gap: 8px; } .tgc-corr-pie .tgc-btn { flex: 1 1 auto; white-space: normal; padding-block: 8px; line-height: 1.25; }
@keyframes tgc-corregida { from { background: var(--oro-f); } to { background: var(--fondo); } }
.tgc-hist-fila.corregida { animation: tgc-corregida 2s var(--ease-out); }
/* la ficha de un ejercicio: el paso de «Anotar series» */
.tgc-anotar { display: grid; gap: 12px; padding: 14px; border-radius: 18px; background: var(--fondo); }
.tgc-fila-ctl { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.tgc-fila-ctl > span { font-weight: 600; font-size: 14px; }
.tgc-paso { display: inline-flex; align-items: center; gap: 6px; }
.tgc-paso button { width: 44px; height: 44px; border-radius: 12px; border: 1.5px solid var(--linea); background: var(--tarjeta); font-size: 20px; line-height: 1; display: grid; place-items: center; }
.tgc-paso button:disabled { opacity: .4; cursor: default; }
.tgc-paso input {
  width: 64px; height: 44px; border-radius: 12px; border: 1.5px solid var(--linea); background: var(--tarjeta); text-align: center;
  font: 600 20px/1 var(--font-body); font-variant-numeric: tabular-nums; -moz-appearance: textfield; appearance: textfield;
}
.tgc-paso input::-webkit-outer-spin-button, .tgc-paso input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
/* (#120) las repeticiones y el peso: del tamaño del número de series, para escribir con el teclado numérico */
.tgc-fila-ctl > label { font-weight: 600; font-size: 14px; }
.tgc-carga {
  width: 108px; height: 44px; border-radius: 12px; border: 1.5px solid var(--linea); background: var(--tarjeta); color: inherit; text-align: center;
  font: 600 20px/1 var(--font-body); font-variant-numeric: tabular-nums; -moz-appearance: textfield; appearance: textfield;
}
.tgc-carga::-webkit-outer-spin-button, .tgc-carga::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.tgc-carga:focus-visible { outline: 2px solid var(--oro); outline-offset: 2px; }
.tgc-carga[aria-invalid="true"] { border-color: var(--rojo); background: var(--rojo-f); }
.tgc-ej-carga-ayuda { margin: -4px 0 0; }
/* (#120) «¿Qué entreno hoy?»: el botón dorado arriba de «Músculos»; abierto, el sitio (y en casa, el material), los
   grupos que tocan (con la misma marca de prioridad que la lista) y los que descansan */
.tgc-plan { display: grid; gap: 10px; }
.tgc-plan-btn { white-space: normal; text-align: center; line-height: 1.25; padding-top: 10px; padding-bottom: 10px; }
.tgc-plan-btn svg { flex: none; }
.tgc-plan-resumen { margin: 0; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.tgc-plan-cuerpo { display: grid; gap: 14px; }
.tgc-plan-cuerpo[hidden] { display: none; }
.tgc-plan-cuerpo h3 { margin: 2px 0 0; font-size: 16px; }
.tgc-plan-cuerpo > .tgc-ayuda { margin: 0; }
.tgc-plan-lista { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.tgc-plan-lista[hidden] { display: none; }
.tgc-plan-g {
  width: 100%; display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 12px; min-height: 52px; padding: 10px 14px;
  border-radius: 14px; border: 1.5px solid var(--linea); background: var(--fondo); color: inherit; text-align: start; font: inherit;
}
.tgc-plan-g.prio { border: 1.5px dashed var(--tinta); }
.tgc-plan-g:focus-visible { outline: 2px solid var(--oro); outline-offset: 2px; }
.tgc-plan-g-nom { font-weight: 700; font-size: 15px; }
.tgc-plan-g-meta { display: inline-flex; flex-wrap: wrap; gap: 2px 10px; font-size: 13px; color: var(--tinta-2); font-variant-numeric: tabular-nums; }
.tgc-plan-g-meta .n { padding: 0 8px; border-radius: 999px; border: 1px solid var(--linea); background: var(--tarjeta); color: var(--tinta); }
.tgc-plan-g-meta .sin { color: var(--rojo); font-weight: 600; }
.tgc-plan-mat { display: grid; gap: 8px; }
.tgc-plan-mat[hidden] { display: none; }
.tgc-plan-mat > summary { cursor: pointer; list-style: none; display: grid; gap: 2px; padding: 8px 32px 8px 0; position: relative; font-weight: 600; font-size: 14px; }
.tgc-plan-mat > summary::-webkit-details-marker { display: none; }
.tgc-plan-mat > summary::after { content: ''; position: absolute; right: 8px; top: 14px; width: 8px; height: 8px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: rotate(45deg); transition: transform var(--t-fast) var(--ease-out); }
.tgc-plan-mat[open] > summary::after { transform: rotate(-135deg); top: 18px; }
.tgc-plan-mat > summary:focus-visible { outline: 2px solid var(--oro); outline-offset: 2px; border-radius: 8px; }
.tgc-plan-mat-sel { font-weight: 400; font-size: 13px; color: var(--tinta-2); }
.tgc-plan-mat .tgc-ayuda { margin: 0; }
/* (nota 34) «Su sesión de hoy»: el nombre de la sesión, la frase de esfuerzo, cada ejercicio con su pauta (toda la fila
   abre su ficha), lo que descansa, sus alternativas y las fuentes de las cifras */
.tgc-ses { display: grid; gap: 10px; }
.tgc-ses h3 { margin: 2px 0 0; font-size: 16px; }
.tgc-ses-nom { margin: -6px 0 0; font-size: 14px; font-weight: 600; color: var(--tinta-2); }
.tgc-ses .tgc-ayuda { margin: 0; }
.tgc-ses-sust-txt { display: grid; gap: 8px; }
.tgc-ses-lista { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; counter-reset: tgc-ses; }
.tgc-ses-ej { display: grid; gap: 6px; padding: 10px 14px; border-radius: 14px; border: 1.5px solid var(--linea); background: var(--fondo); counter-increment: tgc-ses; }
.tgc-ses-ej.descansa { border-style: dashed; }
.tgc-ses-ej.descansa .tgc-ses-ej-btn { opacity: .72; }
.tgc-ses-ej-btn { display: grid; gap: 3px; width: 100%; min-height: 44px; padding: 0; border: 0; background: none; color: inherit; font: inherit; text-align: start; cursor: pointer; }
.tgc-ses-ej-btn:focus-visible { outline: 2px solid var(--oro); outline-offset: 3px; border-radius: 8px; }
.tgc-ses-ej-nom-lin { font-size: 15px; line-height: 1.3; }
.tgc-ses-ej-nom { font-weight: 700; font-size: 15px; line-height: 1.3; }
.tgc-ses-ej-nom::before { content: counter(tgc-ses) ". "; color: var(--tinta-2); font-weight: 600; font-variant-numeric: tabular-nums; }
.tgc-ses-ej-pauta { justify-self: start; padding: 1px 10px; border-radius: 999px; border: 1px solid var(--linea); background: var(--tarjeta); font-size: 13px; line-height: 1.6; font-variant-numeric: tabular-nums; }
.tgc-ses-ej-esf { margin: 0; font-size: 13px; line-height: 1.4; color: var(--tinta-2); }
.tgc-ses-no { margin: 0; font-size: 13px; line-height: 1.4; font-weight: 600; color: var(--rojo); }
.tgc-ses-alt > summary { cursor: pointer; list-style: none; display: flex; align-items: center; gap: 8px; min-height: 32px; font-size: 13px; font-weight: 600; color: var(--tinta-2); }
.tgc-ses-alt > summary::-webkit-details-marker { display: none; }
.tgc-ses-alt > summary::before { content: "›"; display: inline-block; color: var(--oro); font-weight: 700; transition: transform var(--t-fast) var(--ease-out); }
.tgc-ses-alt[open] > summary::before { transform: rotate(90deg); }
.tgc-ses-alt .tgc-ver { flex: 0 1 auto; min-width: 0; max-width: 100%; }   /* (nota 168) un nombre largo baja de línea: a 320 px se salía de la pantalla */
.tgc-ses-alt > summary:focus-visible { outline: 2px solid var(--oro); outline-offset: 2px; border-radius: 8px; }
.tgc-ses-alts { display: flex; flex-wrap: wrap; gap: 2px 16px; }
.tgc-ej-casa { margin: 0; }
/* (27-12-2026) la sesión, ejercicio a ejercicio: la hoja, de alto fijo, y abajo una consola que no se mueve: el botón principal está siempre en el
   mismo sitio, para darle sin mirar */
.tgc-ses-guia svg { flex: none; } .tgc-ses-guia { white-space: normal; padding-block: 8px; line-height: 1.25; }
.tgc-ses-hecha { margin: 0; padding: 12px 14px; border-radius: 14px; background: var(--verde-f); color: var(--tinta); font-weight: 600; font-size: 15px; }
.tgc-hoja.con-guia { height: 92vh; height: 92svh; max-height: 780px; grid-template-rows: auto 1fr; padding-bottom: 0; }
.tgc-guia-paso { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; min-width: 0; min-height: 100%; } .tgc-guia-paso > * { max-width: 100%; }
.tgc-guia-paso > .tgc-hoja-cab, .tgc-guia-top, .tgc-guia-paso > .tgc-ej-video, .tgc-guia-det, .tgc-guia-consola { width: 100%; }
.tgc-guia-top { display: flex; align-items: center; gap: 8px; }
.tgc-guia-dos { width: 100%; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 14px; align-items: start; } .tgc-guia-datos { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 12px; }
.tgc-guia-datos .tgc-ej-ultima { padding: 0; } .tgc-guia-datos .tgc-ej-vervideo { min-height: 44px; } .tgc-guia-fig { width: 82px; } .tgc-guia-fig svg { display: block; width: 100%; height: auto; }
.tgc-guia-paso > .tgc-ej-video { align-self: center; } .con-video .tgc-guia-fig { display: none; }
.tgc-guia-top .tgc-icon-btn:disabled { opacity: .35; cursor: default; }
.tgc-guia-cuenta { flex: 1; min-width: 0; display: grid; gap: 7px; text-align: center; font-size: 13.5px; line-height: 1.25; font-weight: 600; color: var(--tinta-2); font-variant-numeric: tabular-nums; }
.tgc-guia-segs { display: flex; gap: 4px; } .tgc-guia-segs i { flex: 1; height: 6px; border-radius: 6px; background: var(--linea); }
.tgc-guia-segs i.ya { background: linear-gradient(90deg, var(--verde) 50%, var(--linea) 50%); } .tgc-guia-segs i.si { background: var(--verde); } .tgc-guia-segs i.es { box-shadow: 0 0 0 2px var(--hoja), 0 0 0 3.5px var(--oro); }
.tgc-guia-paso > .tgc-ses-ej-pauta { max-width: 100%; border-radius: 14px; font-size: 14px; line-height: 1.45; padding: 3px 11px; }
.tgc-guia-det > summary { min-height: 44px; font-size: 15px; } .tgc-guia-det .tgc-ej-pasos { margin-top: 6px; } .tgc-guia-det .tgc-ver { min-height: 44px; }
.tgc-guia-consola {
  position: sticky; bottom: 0; z-index: 2; margin: auto 0 0; padding: 12px 0 calc(8px + env(safe-area-inset-bottom, 0px)); display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px;
  background: var(--hoja); border-top: 1.5px solid var(--linea);
}
.tgc-guia-consola.suelta { position: static; }
.tgc-guia-avisos { display: flex; align-items: center; justify-content: space-between; gap: 4px 12px; font-size: 14px; line-height: 1.35; color: var(--tinta-2); }
.tgc-guia-avisos.vacio { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); } .tgc-guia-avisos p { min-width: 0; } .tgc-guia-avisos .tgc-ver { flex: none; min-height: 36px; }
.tgc-guia-tit { font: 600 23px/1.15 var(--font-display); color: var(--tinta); font-variant-numeric: tabular-nums; }
.tgc-guia-serie, .tgc-guia-reloj { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; }
.tgc-guia-serie.hecha .tgc-guia-tit::before { content: "✓ "; color: var(--verde); }
.tgc-guia-campos { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 10px 12px; }
.tgc-guia-campo { display: grid; gap: 4px; } .tgc-guia-campo label { font-size: 13.5px; font-weight: 600; color: var(--tinta-2); }
.tgc-guia-campo .tgc-paso button { width: 48px; height: 48px; } .tgc-guia-campo .tgc-paso input, .tgc-guia-campo .tgc-carga { height: 48px; } .tgc-guia-campo .tgc-carga { width: 96px; }
.tgc-guia-campo .tgc-paso input::placeholder { font-size: 14px; font-weight: 600; color: var(--tinta-2); opacity: .8; } .tgc-guia-campo .tgc-paso input[aria-invalid="true"] { border-color: var(--rojo); background: var(--rojo-f); }
#tgc-guia-crono { min-height: 48px; flex: 1 1 132px; min-width: 0; white-space: normal; line-height: 1.2; padding-inline: 10px; } #tgc-guia-crono svg { flex: none; }
.tgc-guia-cifras { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 10px; }
.tgc-guia-cifras .tgc-btn { min-height: 48px; padding: 0 10px; font-variant-numeric: tabular-nums; } #tgc-guia-desc-menos { justify-self: start; } #tgc-guia-desc-mas { justify-self: end; grid-column: 3; }
.tgc-guia-cifra { grid-column: 2; min-width: 3.2ch; text-align: center; font: 600 58px/1 var(--font-display); letter-spacing: -1px; color: var(--tinta); font-variant-numeric: tabular-nums; }
.tgc-guia-pista { position: relative; height: 8px; border-radius: 8px; background: var(--linea); overflow: hidden; }
.tgc-guia-pista i { position: absolute; inset: 0; border-radius: 8px; background: var(--oro-vivo); transform-origin: 0 50%; transition: transform .2s linear; } .tgc-guia-pista b { position: absolute; top: 0; bottom: 0; width: 3px; margin-left: -1.5px; background: var(--tinta); }
.tgc-guia-son { justify-self: center; display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; border: 0; background: none; font-size: 14px; font-weight: 600; color: var(--tinta-2); }
.tgc-guia-son svg { flex: none; } .tgc-guia-son[aria-pressed="true"] .no, .tgc-guia-son[aria-pressed="false"] .si { display: none; } .tgc-guia-son[aria-pressed="false"] span { text-decoration: line-through; }
.tgc-guia-si { min-height: 58px; font-size: 18px; white-space: normal; line-height: 1.2; } .tgc-guia-pie { display: grid; justify-items: center; min-height: 44px; } .tgc-guia-pie .tgc-ver { min-height: 44px; font-size: 15px; font-weight: 600; }
/* con el vídeo abierto, la consola se queda en lo justo: el vídeo se ve entero encima */
.con-video .tgc-guia-campos, .con-video .tgc-guia-son { display: none; } .con-video .tgc-guia-reloj { gap: 6px; } .con-video .tgc-guia-cifra { font-size: 34px; } .con-video .tgc-guia-tit { font-size: 18px; }
#tgc-guia-video .tgv-escena { width: min(100%, max(230px, (min(92vh, 780px) - 420px) * .87)); width: min(100%, max(230px, (min(92svh, 780px) - 420px) * .87)); margin-inline: auto; }
.tgc-guia-fin { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 14px; padding-bottom: calc(20px + env(safe-area-inset-bottom, 0px)); }
.tgc-guia-fin .tgc-ses-nom { margin: -6px 0 0; } .tgc-guia-fin-n { font: 600 23px/1.2 var(--font-display); color: var(--tinta); font-variant-numeric: tabular-nums; }
.tgc-guia-fin-l { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.tgc-guia-hizo, .tgc-guia-falta { width: 100%; display: grid; gap: 2px; padding: 10px 14px; border-radius: 14px; border: 1.5px solid var(--linea); background: var(--fondo); text-align: start; }
.tgc-guia-falta { min-height: 52px; border-style: dashed; } .tgc-guia-fin-nom { font-weight: 700; font-size: 15px; line-height: 1.3; } .tgc-guia-fin-que { font-size: 14px; line-height: 1.4; color: var(--tinta-2); font-variant-numeric: tabular-nums; }
.tgc-guia-hizo .tgc-guia-fin-nom::before { content: "✓ "; color: var(--verde); }
/* en un móvil bajo (los de 568 y 667 de alto), la consola se aprieta: que se vean el nombre y la pauta encima */
@media (max-height: 700px) {
  .tgc-guia-paso { gap: 8px; } .tgc-guia-consola { padding-top: 8px; gap: 6px; } .tgc-guia-serie, .tgc-guia-reloj { gap: 6px; } .tgc-guia-tit { font-size: 20px; } .tgc-guia-cifra { font-size: 46px; }
  .tgc-guia-si { min-height: 52px; } .tgc-hoja.con-guia .tgc-guia-paso > .tgc-hoja-cab h2 { font-size: 25px; } .tgc-guia-fig { width: 66px; }
}
/* (#120) «Su fuerza», en «Evolución»: cada ejercicio con su última vez, su mejor marca y la primera, y una línea pequeña */
.tgc-fuerza { display: grid; gap: 10px; margin-top: 14px; }
.tgc-fuerza h2 { margin: 0; }
.tgc-fuerza .tgc-ayuda { margin: 0; }
.tgc-fuerza-lista { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.tgc-fuerza-lista[hidden] { display: none; }
.tgc-fuerza-ej { display: grid; gap: 6px; padding: 12px 14px; border-radius: 14px; background: var(--fondo); border: 1px solid var(--linea); }
.tgc-fuerza-cab { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 2px 10px; }
.tgc-fuerza-nom { font-weight: 700; font-size: 15px; }
.tgc-fuerza-veces { font-size: 13px; color: var(--tinta-2); font-variant-numeric: tabular-nums; }
.tgc-fuerza-cuerpo { display: grid; gap: 6px; }
.tgc-fuerza-datos { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; font-size: 13.5px; line-height: 1.4; font-variant-numeric: tabular-nums; min-width: 0; }
.tgc-fuerza-datos .mejor { font-weight: 700; }
.tgc-fuerza-linea { display: block; width: 100%; height: 30px; }
.tgc-fuerza-linea polyline { fill: none; stroke: var(--oro); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.tgc-fuerza-linea circle { fill: var(--oro); }
.tgc-ej-previa { display: flex; align-items: center; gap: 8px; margin: 0 0 10px; padding: 5px 5px 5px 12px; border-radius: 14px; background: var(--oro-f); }
.tgc-ej-previa .tgc-btn { flex: none; gap: 6px; padding-inline: 12px; }
.tgc-ej-ultima { flex: 1; min-width: 0; padding: 5px 0; text-wrap: pretty; font-weight: 600; font-size: 14px; line-height: 1.4; font-variant-numeric: tabular-nums; }

/* «Anotar movimiento» (bloque 4): «Qué ha hecho» encima de sus cinco tipos, con su icono */
.tgc-campo { display: grid; gap: 8px; }
.tgc-campo > span { font-weight: 600; font-size: 14px; }
.tgc-tipos .tgc-tipo { display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 13px 0 10px; }
.tgc-tipos .tgc-tipo svg { flex: none; }
.tgc-paso input.tgc-km { width: 72px; }
/* ── (bloque 7) el movimiento por deporte: la intensidad en la hoja, «Por deporte» en la semana y lo que cuenta
   para el GR 131 en «Cruce la isla» ── */
.tgc-int-ayuda { margin: -4px 0 0; }
.tgc-int-marca { display: inline-block; margin-left: 6px; padding: 1px 7px; border-radius: 999px; font-size: 11.5px; font-weight: 700; background: var(--oro-f); color: var(--oro); vertical-align: 1px; }
.tgc-deps { display: grid; gap: 8px; min-width: 0; }
.tgc-deps h3 { margin: 0; font-size: 14px; font-weight: 700; color: var(--tinta); }
.tgc-deps-lista { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.tgc-dep { display: grid; grid-template-columns: 36px minmax(0, 1fr); gap: 10px; align-items: start; padding: 8px 10px; border-radius: 14px; background: var(--fondo); }
.tgc-dep-ico { width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center; background: var(--mov-f); color: var(--mov); }
.tgc-dep-txt { display: grid; gap: 2px; min-width: 0; }
.tgc-dep-nom { font-size: 14px; font-weight: 700; }
.tgc-dep-cifras { font-size: 13px; line-height: 1.4; color: var(--tinta-2); font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.tgc-dep-dan { margin: 4px 0 0; padding: 6px 9px; border-radius: 10px; font-size: 13px; line-height: 1.4; background: var(--oro-f); color: var(--tinta); }
.tgc-gr { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; }
.tgc-gr-l { width: 100%; font-size: 13px; font-weight: 600; color: var(--tinta-2); }
.tgc-gr-fijo { display: inline-flex; align-items: center; gap: 5px; min-height: 38px; padding: 0 12px 0 10px; border-radius: 999px; background: var(--mov); color: var(--fondo); font-size: 13px; font-weight: 600; }
.tgc-gr-ops { display: contents; }
.tgc-gr-op { display: inline-flex; align-items: center; gap: 6px; min-height: 38px; padding: 0 12px 0 9px; border-radius: 999px; border: 1.5px solid var(--linea); background: transparent; font-size: 13px; color: var(--tinta); transition: border-color var(--t-fast) var(--ease-out), background var(--t-fast) var(--ease-out); }
.tgc-gr-ico { display: inline-flex; flex: none; }
.tgc-gr-op svg { width: 18px; height: 18px; flex: none; }
.tgc-gr-op[aria-pressed="true"] { border-color: var(--mov); background: var(--mov); color: var(--fondo); font-weight: 600; }
.tgc-gr-op .tgc-gr-si { display: none; width: 14px; height: 14px; }
.tgc-gr-op[aria-pressed="true"] .tgc-gr-si { display: block; }
.tgc-gr-op[aria-pressed="true"] .tgc-gr-ico { display: none; }

/* ── los ejercicios: la lista del grupo y la ficha de cada uno ── */
.tgc-pag { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; min-width: 0; }
.tgc-filtros { display: grid; gap: 8px; min-width: 0; }
.tgc-seg { display: flex; flex-wrap: wrap; gap: 6px; }
.tgc-seg button {
  flex: none; min-height: 38px; padding: 0 13px; border-radius: 999px; border: 1.5px solid var(--linea); background: transparent;
  font-size: 13px; white-space: nowrap; transition: border-color var(--t-fast) var(--ease-out), background var(--t-fast) var(--ease-out), color var(--t-fast) var(--ease-out);
}
/* Un boton que no cabe en la fila entera («Скуош, бадминтон и тенис на маса», 18 de diciembre de 2026) parte linea
   dentro de si mismo, en vez de salirse: los que caben siguen en una linea, como siempre. */
.tgc-seg button { max-width: 100%; white-space: normal; overflow-wrap: anywhere; text-align: start; line-height: 1.25; padding-top: 4px; padding-bottom: 4px; }
.tgc-seg button[aria-pressed="true"] { border-color: var(--tinta); background: var(--tinta); color: var(--fondo); font-weight: 600; }
.tgc-buscar {
  width: 100%; min-height: 46px; padding: 0 14px 0 40px; border-radius: 14px; border: 1.5px solid var(--linea);
  background: var(--fondo) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%2351627A' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M20 20l-3.5-3.5'/%3E%3C/svg%3E") no-repeat 13px 50%;
  font-size: 16px; /* 16px: Safari en iPhone no hace zoom al escribir */
}
.tgc-buscar::placeholder { color: var(--tinta-2); opacity: 1; }
/* (nota 168) lo que dice un buscador vacío, que quepa entero también a 320 px (lo que se escribe va como siempre). Con la letra más grande, si no
   cabe, con puntos y no con una letra a medias */
#cuerpo-panel input:placeholder-shown { text-overflow: ellipsis; }
@media (max-width: 359px) { .tgc-buscar::placeholder, #tgc-preg::placeholder { font-size: .88em; } }
.tgc-buscar:focus { border-color: var(--tinta); outline: none; }
.tgc-buscar:focus-visible { outline: 3px solid var(--zonas); outline-offset: 2px; }
.tgc-ej-lista { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.tgc-ej-lista[hidden], .tgc-lista[hidden], .tgc-lista li[hidden] { display: none; } .tgc-lista.filtrada { grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); }
.tgc-ej-grupo { font-weight: 600; color: var(--tinta); }
.tgc-ver.tgc-ir-grupos { flex: 1 1 100%; min-height: 44px; }
/* al ir a los grupos (o al escribir), el título queda justo debajo de la cabecera pegada, no tapado por ella */
#tgc-grupos, #tgc-todo-buscar { scroll-margin-top: calc(var(--cab) + var(--arriba) + 14px); }
#tgc-grupos-tit:focus, #tgc-ej-tit:focus { outline: none; }
.tgc-ej-fila {
  width: 100%; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 12px; min-height: 58px; padding: 9px 14px;
  border-radius: 14px; border: 1px solid var(--linea); background: var(--fondo); text-align: start;
  transition: border-color var(--t-fast) var(--ease-out), background var(--t-fast) var(--ease-out);
}
.tgc-ej-fila:hover { border-color: var(--tinta-2); }
.tgc-ej-txt { display: grid; gap: 2px; min-width: 0; }
.tgc-ej-nombre { font-weight: 600; overflow-wrap: anywhere; line-height: 1.3; }
/* (15-11-2026) el nombre y su 🎬 en la misma línea; el 🎬 en inline-block (el subrayado de .tgc-ver y del enlace
   «Variante de …» no le llega) */
.tgc-ej-nombre-lin { overflow-wrap: anywhere; line-height: 1.3; }
/* el envoltorio no se parte: con el «word joiner» de delante, el 🎬 baja con la última palabra y no se queda solo */
.tgc-vid-w { white-space: nowrap; }
.tgc-vid { display: inline-block; margin-inline-start: 6px; font-size: .95em; font-weight: 400; line-height: 1; text-decoration: none; }
.tgc-vid-ico { font-size: 1.1em; line-height: 1; }
#tgc-ej-vid { display: inline-flex; align-items: center; gap: 6px; }
.tgc-ej-vervideo { justify-self: start; }
.tgc-ej-meta { display: flex; flex-wrap: wrap; gap: 0 10px; font-size: 13px; color: var(--tinta-2); }
.tgc-ej-niv { color: var(--oro); }
.tgc-ej-lado { display: grid; justify-items: end; gap: 3px; }
.tgc-ej-puntos { display: inline-flex; gap: 3px; }
.tgc-ej-puntos i { width: 7px; height: 7px; border-radius: 50%; box-shadow: inset 0 0 0 1.5px var(--oro); }
.tgc-ej-puntos i.si { background: var(--oro); }
.tgc-ej-ult { font-size: 12px; color: var(--tinta-2); white-space: nowrap; }
.tgc-hist-ej { display: block; font-weight: 400; font-size: 13px; color: var(--tinta-2); overflow-wrap: anywhere; }
.tgc-ej-chips { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.tgc-ej-chips li { display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px; border-radius: 999px; font-size: 13px; background: var(--fondo); border: 1px solid var(--linea); }
.tgc-ej-chips li.ent { border-color: var(--oro-vivo); color: var(--oro); }
.tgc-ej-chips li.niv .tgc-ej-puntos i { width: 6px; height: 6px; }
/* el vídeo del ejercicio (modulos/entrenador.js): Jérôme lo enseña paso a paso; sin coreografía, no sale */
.tgc-ej-video { width: 100%; max-width: 430px; min-width: 0; justify-self: center; }
.tgc-ej-cuerpo { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 16px; align-items: center; padding: 12px; border-radius: 18px; background: var(--fondo); border: 1px solid var(--linea); }
.tgc-ej-figuras { display: flex; gap: 4px; }
.tgc-ej-fig { width: 68px; aspect-ratio: 320 / 784; }
.tgc-ej-fig svg { display: block; width: 100%; height: 100%; overflow: visible; }
.tgc-ej-musc { display: grid; gap: 10px; min-width: 0; }
.tgc-ej-musc h3 { margin: 0 !important; }
.tgc-ej-mlin { display: grid !important; grid-template-columns: 14px minmax(0, 1fr); gap: 8px; align-items: start; margin: 0; font-size: 14px; }
.tgc-ej-mlin .tgc-nivel { margin-top: 3px; }
.tgc-ej-g { display: block; }
.tgc-ej-mlin b { display: block; font-size: 12px; color: var(--tinta-2); font-weight: 600; }
/* «Cómo se hace» es una secuencia: sus pasos van numerados */
.tgc-ej-pasos { list-style: none; counter-reset: paso; margin: 0; padding: 0; display: grid; gap: 12px; line-height: 1.5; }
.tgc-ej-pasos li { counter-increment: paso; display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 10px; }
.tgc-ej-pasos li::before { content: counter(paso); display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; border: 1.5px solid var(--tinta); color: var(--tinta); font: 600 15px/1 var(--font-display); }
.tgc-ej-base { justify-self: start; padding: 0; color: var(--zonas); text-align: start; }
.tgc-ej-variantes { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.tgc-ej-var { min-height: 38px; padding: 4px 13px; border-radius: 999px; border: 1.5px solid var(--linea); background: transparent; font-size: 13px; text-align: start; }
.tgc-ej-var:hover { border-color: var(--tinta); }
.tgc-ej-fuentes { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; font-size: 13px; }
.tgc-ej-fuentes a { color: var(--zonas); text-decoration: underline; text-underline-offset: 3px; overflow-wrap: anywhere; }
.tgc-ej-nota { margin: 10px 0 0; font-size: 13px; line-height: 1.45; color: var(--tinta-2); }
/* (13-11-2026) las fuentes de la ficha, plegadas como las de «Preguntar», con su número en una pastilla */
.tgc-ej-fuentes-det { margin-top: 4px; }
.tgc-ej-fuentes-det > summary { font-weight: 600; }
.tgc-ej-fuentes-det > summary:focus-visible { outline: 2px solid var(--oro); outline-offset: 2px; border-radius: 8px; }
.tgc-ej-fuentes-n { display: inline-grid; place-items: center; min-width: 22px; height: 22px; padding: 0 7px; box-sizing: border-box;
  border-radius: 999px; background: var(--suave-2); color: var(--tinta); font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }

/* ── el asistente: el modo «Preguntar» ── */
.tgc-asis { gap: 12px; }
.tgc-charla { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
.tgc-charla:empty { display: none; }
.tgc-turno { display: grid; gap: 8px; outline: none; scroll-margin-top: calc(var(--cab) + 12px); }
.tgc-yo { justify-self: end; max-width: 88%; margin: 0; padding: 9px 14px; border-radius: 16px 16px 4px 16px; background: var(--oro-f); color: var(--tinta); overflow-wrap: anywhere; }
.tgc-resp { display: grid; gap: 10px; padding: 14px; border-radius: 16px 16px 16px 4px; border: 1px solid var(--linea); background: var(--fondo); animation: tgc-entra 420ms var(--ease-emph); }
.tgc-resp.es-urgente { border-color: var(--rojo); box-shadow: inset 0 0 0 1px var(--rojo); }
.tgc-resp.es-vacia { border-style: dashed; }
.tgc-resp-urg { margin: 0; display: flex; align-items: center; gap: 8px; font-weight: 700; color: var(--rojo); font-size: 15px; }
.tgc-resp-urg::before { content: ""; flex: none; width: 10px; height: 10px; border-radius: 50%; background: var(--rojo); box-shadow: 0 0 0 4px var(--rojo-f); }
.tgc-resp-t { margin: 0; font-size: 16px; line-height: 1.5; font-weight: 500; }
.tgc-resp-p { margin: 0; padding-left: 18px; display: grid; gap: 6px; line-height: 1.45; }
.tgc-resp-p li::marker { color: var(--oro); }
.tgc-resp-c { display: grid; gap: 4px; padding: 10px 12px; border-radius: 12px; background: var(--oro-f); border-left: 3px solid var(--oro-vivo); }
.tgc-resp-c b { font-size: 14px; font-weight: 700; color: var(--oro); }
.tgc-resp-c p { margin: 0; line-height: 1.45; }
.tgc-resp-n { margin: 0; font-size: 13px; line-height: 1.45; color: var(--tinta-2); }
.tgc-resp-links { display: flex; flex-wrap: wrap; gap: 8px; }
.tgc-enlace { text-decoration: none; }
.tgc-resp-f { font-size: 13px; border-top: 1px solid var(--linea); padding-top: 8px; }
.tgc-resp-f summary { cursor: pointer; color: var(--tinta-2); min-height: 32px; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; list-style: none; }
.tgc-resp-f summary::-webkit-details-marker { display: none; }
.tgc-resp-f summary::before { content: "›"; display: inline-block; transition: transform var(--t-fast) var(--ease-out); color: var(--oro); font-weight: 700; }
.tgc-resp-f[open] summary::before { transform: rotate(90deg); }
.tgc-resp-f ul { list-style: none; margin: 10px 0 0; padding: 0; display: grid; gap: 10px; }
.tgc-resp-f a { color: var(--zonas); text-decoration: underline; text-underline-offset: 3px; overflow-wrap: anywhere; }
.tgc-resp-fecha { color: var(--tinta-2); }
.tgc-resp-leido { margin: 4px 0 0; color: var(--tinta-2); font: italic 500 15px/1.4 var(--font-display); }
.tgc-resp-leido b { font: 600 12px/1.4 var(--font-body); font-style: normal; }
.tgc-resp-certayuda { margin: 10px 0 0; color: var(--tinta-2); font-size: 12px; line-height: 1.4; }
.tgc-cert { display: inline-block; padding: 2px 9px; border-radius: 999px; font-size: 12px; font-weight: 600; letter-spacing: .02em; border: 1px solid transparent; }
.tgc-cert.c-alta { background: var(--oro-f); color: var(--oro); border-color: var(--oro-vivo); }
.tgc-cert.c-moderada { background: var(--suave); color: var(--tinta); border-color: var(--linea); }
.tgc-cert.c-baja { background: var(--rojo-f); color: var(--rojo); border-color: var(--rojo); }
.tgc-resp-rel { display: grid; gap: 6px; }
.tgc-sugeridas { display: flex; flex-wrap: wrap; gap: 8px; }
.tgc-sugeridas .tgc-ayuda { width: 100%; }
.tgc-chip-preg {
  min-height: 38px; padding: 7px 13px; border-radius: 999px; border: 1.5px solid var(--linea); background: var(--fondo); color: var(--tinta);
  font-size: 14px; text-align: start; line-height: 1.3; transition: border-color var(--t-fast) var(--ease-out), background var(--t-fast) var(--ease-out);
}
.tgc-chip-preg:hover { border-color: var(--tinta); }
/* La pregunta, al final de la charla y quieta (3 de noviembre de 2026; Jerome, con una captura
   del iPhone: «cuando sube la página por arriba sigue subiendo con la persona») */
.tgc-preg { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; align-items: center; padding: 8px; margin: 0 -8px; border-radius: 16px; background: var(--fondo); }
.tgc-preg input {
  width: 100%; min-height: 46px; padding: 0 14px; border-radius: 12px; border: 1.5px solid var(--linea); background: var(--tarjeta);
  font-size: 16px; /* 16px: Safari en iPhone no hace zoom al escribir */
}
.tgc-preg input::placeholder { color: var(--tinta-2); opacity: .85; }
.tgc-preg input:focus { border-color: var(--tinta); outline: none; }
.tgc-preg input:focus-visible { outline: 3px solid var(--zonas); outline-offset: 2px; }
.tgc-preg .tgc-btn { min-height: 46px; padding-inline: 14px; }
.tgc-preg .tgc-btn span { display: none; }
#tgc-asis-vaciar { justify-self: start; }
@media (min-width: 420px) { .tgc-preg .tgc-btn span { display: inline; } }

/* ── su deporte (parte 4): el selector, la ficha y la marca de los prioritarios ── */
/* La columna de la tarjeta, no más ancha que ella: con la letra a 16 px, el nombre de deporte más largo ensanchaba la
   tarjeta y se salía 3 px a 320 px en búlgaro (nota 48, 4a). Ahora, a 320 y 340 px, el desplegable cerrado acorta
   con «…» el nombre más largo en alemán, italiano, neerlandés y búlgaro; al abrirlo, la lista lo enseña entero. */
.tgc-deporte { grid-template-columns: minmax(0, 1fr); }
.tgc-dep-top { display: flex; align-items: center; justify-content: space-between; gap: 10px 14px; flex-wrap: wrap; }
.tgc-dep-sel { position: relative; display: inline-flex; align-items: center; min-width: 0; max-width: 100%; }
.tgc-dep-sel select {
  -webkit-appearance: none; appearance: none; min-height: 44px; max-width: 100%; padding: 0 38px 0 14px; border-radius: 12px;
  border: 1.5px solid var(--linea); background: var(--fondo); color: var(--tinta); font: 600 16px/1.2 var(--font-body);
  cursor: pointer; text-overflow: ellipsis; transition: border-color var(--t-fast) var(--ease-out);
}
.tgc-dep-sel select:hover { border-color: var(--tinta); }
.tgc-dep-sel select:focus-visible { outline: 3px solid var(--zonas); outline-offset: 2px; }
.tgc-dep-sel select option { background: var(--tarjeta); color: var(--tinta); }
.tgc-dep-sel select optgroup { background: var(--tarjeta); color: var(--tinta-2); font-style: normal; font-weight: 700; }
.tgc-dep-sel svg { position: absolute; right: 13px; pointer-events: none; color: var(--tinta-2); }
/* Su columna, nunca mas ancha que la tarjeta (18 de diciembre de 2026): con la columna por defecto (auto), la crecia lo
   que no cabia dentro (una fila de ejercicio con su etiqueta), y en un iPhone de 320 px, en bulgaro, toda la ficha se
   salia 3 px por la derecha. Y la fila de un ejercicio parte linea: la etiqueta baja debajo del nombre si no cabe. */
.tgc-dep-ficha { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; min-width: 0; }
.tgc-dep-cab { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.tgc-dep-t { font-size: 15px; line-height: 1.5; font-weight: 500; }
.tgc-cert.c-indirecta { background: transparent; color: var(--tinta); border: 1px dashed var(--tinta-2); }
.tgc-cert.c-ninguna { background: transparent; color: var(--tinta-2); border-color: var(--linea); }
.tgc-dep-gs { display: grid; gap: 6px; }
.tgc-dep-gs h3 { margin: 4px 0 0; font-size: 12px; font-weight: 600; color: var(--tinta-2); letter-spacing: .01em; }
.tgc-dep-chips { display: flex; flex-wrap: wrap; gap: 6px; }
/* los prioritarios, con la misma línea discontinua que el personaje; los secundarios, con línea continua */
.tgc-dep-g {
  min-height: 38px; padding: 6px 13px; border-radius: 999px; border: 1.5px dashed var(--tinta); background: transparent; color: var(--tinta);
  font-size: 13px; line-height: 1.25; text-align: start; transition: border-color var(--t-fast) var(--ease-out), background var(--t-fast) var(--ease-out);
}
.tgc-dep-g.sec { border: 1px solid var(--linea); color: var(--tinta-2); }
.tgc-dep-g:hover { background: var(--oro-f); }
.tgc-dep-grado { margin-top: 2px; font-size: 13px; line-height: 1.4; color: var(--tinta-2); }
.tgc-dep-sec { border-top: 1px solid var(--linea); }
.tgc-dep-sec summary { cursor: pointer; min-height: 46px; display: flex; align-items: center; gap: 10px; list-style: none; font-weight: 600; font-size: 14px; }
.tgc-dep-sec summary::-webkit-details-marker { display: none; }
.tgc-dep-sec summary::before { content: "›"; flex: none; width: 10px; color: var(--oro); font-weight: 700; transition: transform var(--t-fast) var(--ease-out); }
.tgc-dep-sec[open] summary::before { transform: rotate(90deg); }
.tgc-dep-sec summary:focus-visible { outline: 3px solid var(--zonas); outline-offset: 2px; border-radius: 6px; }
.tgc-dep-sec > ul, .tgc-dep-sec > p, .tgc-dep-sec > div { margin: 0 0 12px 20px; }
.tgc-dep-sec > ul { padding-left: 16px; display: grid; gap: 7px; line-height: 1.45; }
.tgc-dep-sec > ul li::marker { color: var(--oro); }
.tgc-dep-sec > p { line-height: 1.45; }
.tgc-dep-dosis b { color: var(--oro); font-weight: 600; }
.tgc-dep-sec > ul.tgc-dep-ej { list-style: none; padding: 0; gap: 6px; }
.tgc-dep-ej button {
  width: 100%; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; min-height: 48px; padding: 8px 12px;
  border-radius: 12px; border: 1px solid var(--linea); background: var(--fondo); text-align: start; transition: border-color var(--t-fast) var(--ease-out);
}
.tgc-dep-ej button:hover { border-color: var(--tinta-2); }
.tgc-dep-tag { flex: none; padding: 2px 9px; border-radius: 999px; border: 1px solid var(--oro-vivo); color: var(--oro); font-size: 11px; font-weight: 600; white-space: nowrap; }
.tgc-dep-tag.i { border: 1px dashed var(--tinta-2); color: var(--tinta-2); }
.tgc-dep-isla li .tgc-link { padding: 4px 2px; font-size: 13px; color: var(--zonas); }
.tgc-dep-qs { display: flex; flex-wrap: wrap; gap: 8px; }
.tgc-dep-sec > ul.tgc-dep-f { list-style: none; padding: 0; gap: 9px; font-size: 13px; }
.tgc-dep-f a { color: var(--zonas); text-decoration: underline; text-underline-offset: 3px; overflow-wrap: anywhere; }

/* ── su comida (parte 5): el diario por raciones de AESAN, sin calorías ni objetivos ── */
.tgc-com { gap: 14px; }
.tgc-com h3 { margin: 8px 0 0; font: 600 20px/1.2 var(--font-display); color: var(--tinta); }
.tgc-com-intro { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; }
.tgc-com-diario { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; }
.tgc-com-lista { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
.tgc-com-fila {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: "txt paso" "barra paso" "cuenta paso";
  column-gap: 12px; row-gap: 6px; align-items: center; padding: 10px 0; border-top: 1px solid var(--linea);
}
.tgc-com-txt { grid-area: txt; display: grid; gap: 2px; min-width: 0; }
.tgc-com-nom { font-weight: 600; }
.tgc-com-frec { font-size: 13px; color: var(--tinta); }
.tgc-com-rac { font-size: 12px; color: var(--tinta-2); line-height: 1.35; }
.tgc-com-barra { grid-area: barra; position: relative; display: block; height: 8px; border-radius: 4px; background: var(--suave); overflow: hidden; }
/* la franja de la guía: más clara, sin color de «bien» ni de «mal» */
.tgc-com-banda { position: absolute; top: 0; bottom: 0; background: var(--suave-2); border-left: 2px solid var(--suave-3); }
.tgc-com-banda.hasta { border-left: 0; border-right: 2px solid var(--suave-3); }
/* (6-11-2026) el oro de siempre, escrito aquí: «Comida» no usa los niveles del mapa de músculos */
.tgc-com-lleno { position: absolute; left: 0; top: 2px; bottom: 2px; border-radius: 3px; background: #E0B44C; }
.tgc-com-cuenta { grid-area: cuenta; font-size: 12px; color: var(--tinta-2); font-variant-numeric: tabular-nums; }
.tgc-com-paso { grid-area: paso; }
.tgc-com-n { min-width: 2ch; text-align: center; font-weight: 700; font-size: 17px; font-variant-numeric: tabular-nums; }
.tgc-com-notas { margin: 2px 0 0; padding-left: 18px; display: grid; gap: 6px; font-size: 13px; line-height: 1.45; }
.tgc-com-notas li::marker { color: var(--oro); }
.tgc-com-fuentes a, .tgc-com a#tgc-com-fuente-a { color: var(--zonas); text-decoration: underline; text-underline-offset: 3px; }
.tgc-com-ayuda { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; justify-items: start; padding: 12px 14px; border-radius: 14px; background: var(--fondo); border: 1px solid var(--linea); font-size: 13px; line-height: 1.45; }
.tgc-com-ayuda .tgc-btn { text-decoration: none; }
.tgc-com-pie { display: flex; flex-wrap: wrap; gap: 4px 18px; justify-content: center; }
.tgc-com-pausado { padding: 10px 12px; border-radius: 12px; border: 1px dashed var(--tinta-2); }

/* ── el aviso de abajo, por encima de la barra de modos ── */
.tgc-toast {
  position: fixed; left: 50%; bottom: calc(96px + env(safe-area-inset-bottom, 0px)); transform: translate(-50%, 20px); z-index: 12;
  display: flex; align-items: center; gap: 12px; width: max-content; max-width: min(calc(100% - 32px), 440px); padding: 10px 12px 10px 16px; border-radius: 14px;
  background: var(--tinta); color: var(--fondo); font-size: 14px; font-weight: 600; box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  opacity: 0; pointer-events: none; transition: opacity var(--t-slow) var(--ease-out), transform var(--t-slow) var(--ease-bounce);
}
.tgc-toast.show { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; }
.tgc-toast button { border: 0; background: transparent; color: var(--aviso-btn); font-weight: 700; padding: 6px 8px; border-radius: 10px; white-space: nowrap; text-decoration: underline; text-underline-offset: 3px; }

/* en un móvil estrecho, la rejilla de los 12 va a dos columnas */
@media (max-width: 359px) {
  .tgc-lista { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .tgc-meta-n { font-size: 44px; }
  .tgc-meta-n.larga { font-size: 31px; }
  .tgc-meta-n.muy-larga { font-size: 25px; }
  .tgc-isla-cifra { font-size: 44px; }
  .tgc-top h1 { font-size: 26px; }
  /* (nota 168) las cinco pestañas, sin partir ninguna: «Preguntar», «Apparence», «Aussehen» y «Напредък» no cabían */
  .tgc-modos { padding-left: max(4px, env(safe-area-inset-left, 0px)); padding-right: max(4px, env(safe-area-inset-right, 0px)); }
  .tgc-modos button { padding-inline: 0; font-size: 11.5px; }
  .tgc-postal-caja { grid-template-columns: 80px minmax(0, 1fr); gap: 12px; padding: 14px; }
  html[data-letra] .tgc-postal-caja { grid-template-columns: minmax(0, 1fr); }      /* con la letra más grande, la foto encima del texto (nota 168) */
  .tgc-postal-mini { width: 80px; }
  .tgc-postal-txt .tgc-btn { white-space: normal; text-align: left; min-height: 44px; padding: 8px 14px; max-width: 100%; }
}
/* en una pantalla ancha la escena deja de ir de borde a borde */
@media (min-width: 600px) {
  .tgc-escena { border-radius: 28px; margin-inline: 8px; }
}
@media (prefers-reduced-motion: reduce) {
  #cuerpo-panel *, #cuerpo-panel *::before, #cuerpo-panel *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}
`;
  var CUERPO = `
<div class="tgc" id="tgc">
  <header class="tgc-top" id="tgc-top">
    <button type="button" class="tgc-icon-btn" id="tgc-back">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
    </button>
    <h1 id="tgc-titulo">Su cuerpo</h1>
    <span class="tgc-hueco"></span>
    <button type="button" class="tgc-icon-btn" id="tgc-tema">
      <svg class="tgc-ico-luna" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5z"/></svg>
      <svg class="tgc-ico-sol" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/></svg>
    </button>
    <button type="button" class="tgc-icon-btn" id="tgc-cifras-btn">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.2"/></svg>
    </button>
  </header>

  <section class="tgc-escena" id="tgc-escena">
    <div class="tgc-cielo" id="tgc-cielo" aria-hidden="true"></div>
    <p class="tgc-pista" id="tgc-pista" hidden>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M12 10.5V9a1.5 1.5 0 0 1 3 0v2"/><path d="M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.6-2.2L4.4 15.9a1.6 1.6 0 0 1 2.3-2.2L9 15.5"/></svg>
      <span id="tgc-pista-txt"></span>
    </p>
    <div class="tgc-fig" id="tgc-fig">
      <div class="tgc-giro" id="tgc-giro">
        <div class="tgc-cara" id="tgc-cara"></div>
      </div>
    </div>
    <button type="button" class="tgc-girar" id="tgc-girar">
      <span class="tgc-girar-mini" id="tgc-girar-mini" aria-hidden="true"></span>
      <span class="tgc-girar-lbl"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.6M20 4v4.6h-4.6M20 12a8 8 0 0 1-13.7 5.6L4 15.4M4 20v-4.6h4.6"/></svg><span id="tgc-girar-txt">Girar</span></span>
    </button>
  </section>

  <div class="tgc-vista-m" id="tgc-vista-musculos">
    <div class="tgc-leyenda" id="tgc-leyenda">
      <p id="tgc-leyenda-tit">Series en los últimos 7 días</p>
      <ul>
        <li><i class="tgc-nivel n0" aria-hidden="true"></i><span id="tgc-ley-0">Ninguna</span></li>
        <li><i class="tgc-nivel n1" aria-hidden="true"></i><span id="tgc-ley-1">De 1 a 4</span></li>
        <li><i class="tgc-nivel n2" aria-hidden="true"></i><span id="tgc-ley-2">De 5 a 9</span></li>
        <li><i class="tgc-nivel n3" aria-hidden="true"></i><span id="tgc-ley-3">10 o más</span></li>
        <li id="tgc-ley-prio-li" hidden><i class="tgc-prio-mues" aria-hidden="true"></i><span id="tgc-ley-prio">Prioridad de su deporte</span></li>
      </ul>
      <button type="button" class="tgc-ver tgc-ir-grupos" id="tgc-ir-grupos">Buscar un ejercicio o elegir un grupo</button>
    </div>
    <section class="tgc-card tgc-plan" id="tgc-plan">
      <button type="button" class="tgc-btn gold wide tgc-plan-btn" id="tgc-plan-btn" aria-expanded="false" aria-controls="tgc-plan-cuerpo">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12"/></svg>
        <span id="tgc-plan-btn-txt">¿Qué entreno hoy?</span>
      </button>
      <p class="tgc-ayuda tgc-plan-resumen" id="tgc-plan-resumen"></p>
      <div class="tgc-plan-cuerpo" id="tgc-plan-cuerpo" hidden>
        <fieldset class="tgc-op">
          <legend id="tgc-plan-donde">¿Dónde entrena hoy?</legend>
          <div class="tgc-seg" id="tgc-plan-sitios"></div>
        </fieldset>
        <details class="tgc-plan-mat" id="tgc-plan-mat" hidden>
          <summary><span id="tgc-plan-mat-tit">¿Qué tiene en casa?</span><span class="tgc-plan-mat-sel" id="tgc-plan-mat-sel" hidden></span></summary>
          <div class="tgc-seg" id="tgc-plan-mats"></div>
          <p class="tgc-ayuda" id="tgc-plan-mat-ayuda">De entrada van marcadas botellas, silla, toalla y mesa: quite lo que no tenga y marque lo demás que tenga. Sin nada marcado, salen los ejercicios sin material.</p>
        </details>
        <fieldset class="tgc-op" id="tgc-plan-que-f" hidden>
          <legend id="tgc-plan-que-tit">¿Qué quiere hacer hoy?</legend>
          <div class="tgc-seg" id="tgc-plan-que"></div>
        </fieldset>
        <fieldset class="tgc-op" id="tgc-plan-nivel-f" hidden>
          <legend id="tgc-plan-nivel-tit">¿A qué nivel entrena?</legend>
          <div class="tgc-seg" id="tgc-plan-niveles"></div>
        </fieldset>
        <button type="button" class="tgc-ver" id="tgc-plan-edad" hidden></button>
        <section class="tgc-ses" id="tgc-ses" aria-labelledby="tgc-ses-tit" hidden>
          <h3 id="tgc-ses-tit">Su sesión de hoy</h3>
          <p class="tgc-ses-nom" id="tgc-ses-nom"></p>
          <p class="tgc-ayuda tgc-ses-esf" id="tgc-ses-esf" hidden></p>
          <details class="tgc-plan-mat tgc-ses-sust" id="tgc-ses-sust" hidden>
            <summary><span id="tgc-ses-sust-tit">¿Sin mancuernas, disco o banco?</span></summary>
            <div class="tgc-ses-sust-txt" id="tgc-ses-sust-txt"></div>
          </details>
          <button type="button" class="tgc-ver" id="tgc-ses-banda" hidden>¿Sin banda elástica? Haga la sesión de calistenia del mismo nivel, en un parque con barras.</button>
          <button type="button" class="tgc-ver" id="tgc-ses-calentar">Antes de empezar: cómo calentar</button>
          <button type="button" class="tgc-btn gold wide tgc-ses-guia" id="tgc-ses-guia" hidden><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l10.7-6.8a.8.8 0 0 0 0-1.4L9.2 4.5A.8.8 0 0 0 8 5.2z"/></svg><span id="tgc-ses-guia-txt">Empezar la sesión</span></button>
          <p class="tgc-ses-hecha" id="tgc-ses-hecha" tabindex="-1" hidden>Sesión de hoy, hecha.</p>
          <ol class="tgc-ses-lista" id="tgc-ses-lista"></ol>
          <button type="button" class="tgc-ver" id="tgc-ses-estirar" hidden>Después: estire lo que ha trabajado</button>
          <div id="tgc-ses-f"></div>
        </section>
        <section class="tgc-ses tgc-est" id="tgc-est" aria-labelledby="tgc-est-tit" hidden>
          <h3 id="tgc-est-tit">Sus estiramientos</h3>
          <p class="tgc-ses-nom" id="tgc-est-nom"></p>
          <div class="tgc-seg" id="tgc-est-zonas" role="group" aria-labelledby="tgc-est-tit"></div>
          <p class="tgc-ayuda tgc-ses-esf" id="tgc-est-como"></p>
          <p class="tgc-ayuda" id="tgc-est-intro"></p>
          <button type="button" class="tgc-ver" id="tgc-est-antes">¿Tengo que estirar antes o después de entrenar?</button>
          <ol class="tgc-ses-lista" id="tgc-est-lista"></ol>
          <div id="tgc-est-f"></div>
        </section>
        <h3 id="tgc-plan-tit"></h3>
        <p class="tgc-ayuda" id="tgc-plan-txt"></p>
        <ul class="tgc-plan-lista" id="tgc-plan-lista"></ul>
        <p class="tgc-ayuda" id="tgc-plan-descansan" hidden></p>
        <button type="button" class="tgc-ver" id="tgc-plan-porque">¿Por qué?</button>
      </div>
    </section>
    <section class="tgc-card tgc-deporte" id="tgc-deporte" aria-labelledby="tgc-dep-tit">
      <div class="tgc-dep-top">
        <h2 id="tgc-dep-tit">Su deporte</h2>
        <span class="tgc-dep-sel">
          <select id="tgc-dep-sel" aria-labelledby="tgc-dep-tit"></select>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
        </span>
      </div>
      <p class="tgc-ayuda" id="tgc-dep-lema"></p>
      <p class="tgc-ayuda" id="tgc-dep-estado" role="status"></p>
      <button type="button" class="tgc-btn sm ghost" id="tgc-dep-reintentar" hidden><span>Reintentar</span></button>
      <div class="tgc-dep-ficha" id="tgc-dep-ficha" hidden></div>
    </section>
    <section class="tgc-semana" id="tgc-resumen">
      <div class="tgc-cab">
        <h2 id="tgc-resumen-tit">Sus últimos 7 días</h2>
        <button type="button" class="tgc-ver" id="tgc-cifras-link">Las cifras</button>
      </div>
      <div class="tgc-metas">
        <div class="tgc-meta fuerza" id="tgc-meta-fuerza" role="group">
          <div class="tgc-meta-n"><b id="tgc-st-dias">0</b><small class="tgc-meta-ok" hidden><span aria-hidden="true">✓</span><span class="tgc-sr">Meta cumplida</span></small></div>
          <p class="tgc-meta-de">de <b>2</b> días con fuerza</p>
          <div class="tgc-meta-raya" aria-hidden="true"><i></i></div>
        </div>
        <div class="tgc-meta mov" id="tgc-meta-mov" role="group">
          <div class="tgc-meta-n"><b id="tgc-st-min">0</b><small class="tgc-meta-ok" hidden><span aria-hidden="true">✓</span><span class="tgc-sr">Meta cumplida</span></small></div>
          <p class="tgc-meta-de">de <b>150</b> min de movimiento</p>
          <div class="tgc-meta-raya" aria-hidden="true"><i></i></div>
        </div>
        <div class="tgc-meta grupos" id="tgc-meta-grupos" role="group">
          <div class="tgc-meta-n"><b id="tgc-st-grupos">0</b><small class="tgc-meta-ok" hidden><span aria-hidden="true">✓</span><span class="tgc-sr">Meta cumplida</span></small></div>
          <p class="tgc-meta-de">de <b>12</b> grupos trabajados</p>
          <div class="tgc-meta-raya" aria-hidden="true"><i></i></div>
        </div>
      </div>
      <ol class="tgc-dias7" id="tgc-dias7"></ol>
      <div class="tgc-dia-info" id="tgc-dia-info" aria-live="polite">
        <p class="tgc-dia-txt" id="tgc-dia-txt"></p>
        <p class="tgc-dia-grupos" id="tgc-dia-grupos"></p>
      </div>
      <div class="tgc-deps" id="tgc-deps" hidden>
        <h3 id="tgc-deps-tit">Por deporte</h3>
        <ul class="tgc-deps-lista" id="tgc-deps-lista"></ul>
      </div>
      <button type="button" class="tgc-btn wide tgc-mov-btn" id="tgc-mov-btn">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13" cy="4.2" r="1.8"/><path d="M13 8l-3 3 1 4-2.5 6M13 8l1.5 4 3 2M11 15l3 2.5 1 4.5M10 11l-3 1.5"/></svg>
        <span>Anotar movimiento</span>
      </button>
      <div class="tgc-reco">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg>
        <div class="tgc-reco-txt">
          <p id="tgc-reco"></p>
          <p id="tgc-reco-mov"></p>
        </div>
      </div>
    </section>
    <section class="tgc-hoy-isla" id="tgc-hoy-isla" aria-labelledby="tgc-hoy-tit">
      <div class="tgc-hoy-caja">
        <div class="tgc-hoy-cab">
          <h2 id="tgc-hoy-tit">Hoy en la isla</h2>
          <label class="tgc-hoy-zona"><span class="tgc-sr" id="tgc-hoy-zona-l">Zona</span><select id="tgc-hoy-zona"></select>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></label>
        </div>
        <div class="tgc-hoy-chips" id="tgc-hoy-chips"></div>
        <p class="tgc-hoy-estado" id="tgc-hoy-estado" role="status"></p>
        <div class="tgc-hoy-aviso" id="tgc-hoy-aviso" hidden></div>
        <p class="tgc-hoy-consejo" id="tgc-hoy-consejo"></p>
        <p class="tgc-hoy-fuente" id="tgc-hoy-fuente"></p>
        <div class="tgc-hoy-credito" id="tgc-hoy-credito" hidden></div>
      </div>
    </section>
    <section class="tgc-isla" id="tgc-isla" aria-labelledby="tgc-isla-tit">
      <div class="tgc-cab">
        <div><h2 id="tgc-isla-tit">Cruce la isla</h2><p class="tgc-sub" id="tgc-isla-sub"></p></div>
      </div>
      <div class="tgc-gr" id="tgc-gr" role="group" aria-labelledby="tgc-gr-l">
        <span class="tgc-gr-l" id="tgc-gr-l">Cuentan para su travesía</span>
        <span class="tgc-gr-fijo"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg><span id="tgc-gr-pie">A pie</span><span class="tgc-sr">, <span id="tgc-gr-siempre">siempre</span></span></span>
        <span class="tgc-gr-ops" id="tgc-gr-ops"></span>
      </div>
      <div class="tgc-mapa" id="tgc-mapa"><span class="tgc-etiqueta" id="tgc-isla-esquema">Esquema</span></div>
      <div class="tgc-cuenta"><span class="tgc-isla-cifra" id="tgc-isla-km">0</span><span class="tgc-de" id="tgc-isla-de"></span></div>
      <div class="tgc-tramo" id="tgc-tramo" aria-hidden="true"><i id="tgc-tramo-hecho"></i></div>
      <p class="tgc-sig" id="tgc-isla-sig" aria-live="polite"></p>
      <div class="tgc-comp" id="tgc-comp" role="group" aria-labelledby="tgc-comp-l">
        <span class="tgc-gr-l" id="tgc-comp-l">Su compañero de travesía</span>
        <div class="tgc-comp-f"><span class="tgc-comp-fl" id="tgc-comp-pie-l">A pie</span><div class="tgc-comp-ops" id="tgc-comp-pie" role="group" aria-labelledby="tgc-comp-pie-l"></div></div>
        <div class="tgc-comp-f" id="tgc-comp-bici-f" hidden><span class="tgc-comp-fl" id="tgc-comp-bici-l">En bici</span><div class="tgc-comp-ops" id="tgc-comp-bici" role="group" aria-labelledby="tgc-comp-bici-l"></div></div>
        <p class="tgc-ayuda" id="tgc-comp-ayuda"></p>
      </div>
    </section>
    <section class="tgc-send" id="tgc-send" aria-labelledby="tgc-send-tit">
      <div class="tgc-cab">
        <div><h2 id="tgc-send-tit">Senderos de la isla</h2><p class="tgc-sub" id="tgc-send-sub"></p></div>
      </div>
      <div class="tgc-send-cuenta" id="tgc-send-cuenta"><span class="tgc-send-pc" id="tgc-send-pc">0 %</span><span class="tgc-de" id="tgc-send-de"></span></div>
      <div class="tgc-send-barra" aria-hidden="true"><i id="tgc-send-hecho"></i></div>
      <div class="tgc-send-lista" id="tgc-send-lista"></div>
    </section>
    <section class="tgc-grupos" id="tgc-grupos">
      <h2 id="tgc-grupos-tit" tabindex="-1">Los 12 grupos musculares</h2>
      <input type="search" class="tgc-buscar" id="tgc-todo-buscar" autocomplete="off" spellcheck="false" enterkeyhint="search" maxlength="60">
      <p class="tgc-ayuda" id="tgc-grupos-ayuda"></p>
      <ul class="tgc-lista" id="tgc-lista"></ul>
      <p class="tgc-ayuda" id="tgc-todo-estado" role="status" hidden></p>
      <ul class="tgc-ej-lista" id="tgc-todo-lista" hidden></ul>
    </section>
    <section class="tgc-sellos" id="tgc-sellos" aria-labelledby="tgc-sellos-tit">
      <div class="tgc-sellos-cab">
        <div><h2 id="tgc-sellos-tit">Sus sellos</h2><p class="tgc-sub" id="tgc-sellos-sub"></p></div>
        <span class="tgc-etiqueta tgc-sellos-n" id="tgc-sellos-n"></span>
      </div>
      <ul class="tgc-sellos-lista" id="tgc-sellos-lista"></ul>
    </section>
    <section class="tgc-postal" id="tgc-postal" aria-labelledby="tgc-postal-tit">
      <div class="tgc-postal-caja">
        <div class="tgc-postal-mini" id="tgc-postal-mini" aria-hidden="true"></div>
        <div class="tgc-postal-txt">
          <h2 id="tgc-postal-tit">Su postal</h2>
          <p id="tgc-postal-p"></p>
          <button type="button" class="tgc-btn gold" id="tgc-postal-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 15l5-4.5 4 3.5 3-2.5 6 5"/><circle cx="15.5" cy="9.5" r="1.4"/></svg><span id="tgc-postal-btn-txt">Crear mi postal</span></button>
        </div>
      </div>
    </section>
  </div>

<div class="tgc-vista-a" id="tgc-vista-aspecto" hidden>
    <section class="tgc-card tgc-editor" id="tgc-editor">
      <div class="tgc-editor-top">
        <h2 id="tgc-aspecto-tit">Su aspecto</h2>
        <button type="button" class="tgc-btn sm ghost" id="tgc-azar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.3" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>
          <span>Al azar</span>
        </button>
      </div>
      <p class="tgc-ayuda" id="tgc-aspecto-lema"></p>
      <div id="tgc-opciones"></div>
      <button type="button" class="tgc-btn gold wide" id="tgc-listo"><span>Listo</span></button>
    </section>
  </div>

  <div class="tgc-vista-c" id="tgc-vista-comida" hidden>
    <section class="tgc-card tgc-com" id="tgc-com" aria-labelledby="tgc-com-tit">
      <h2 id="tgc-com-tit">Su comida</h2>
      <p class="tgc-ayuda" id="tgc-com-lema"></p>
      <div class="tgc-com-intro" id="tgc-com-intro">
        <button type="button" class="tgc-btn gold wide" id="tgc-com-empezar"><span>Empezar a anotar</span></button>
        <p class="tgc-ayuda" id="tgc-com-privado"></p>
      </div>
      <p class="tgc-ayuda tgc-com-pausado" id="tgc-com-pausado" hidden></p>
      <div class="tgc-com-diario" id="tgc-com-diario" hidden>
        <div class="tgc-fila-ctl">
          <span id="tgc-com-cuando">Anotar en</span>
          <div class="tgc-dias" role="group" aria-labelledby="tgc-com-cuando">
            <button type="button" id="tgc-com-hoy" aria-pressed="true">Hoy</button>
            <button type="button" id="tgc-com-ayer" aria-pressed="false">Ayer</button>
          </div>
        </div>
        <h3 id="tgc-com-dia-tit">Cada día</h3>
        <ul class="tgc-com-lista" id="tgc-com-dia" aria-labelledby="tgc-com-dia-tit"></ul>
        <h3 id="tgc-com-sem-tit">Cada semana</h3>
        <ul class="tgc-com-lista" id="tgc-com-sem" aria-labelledby="tgc-com-sem-tit"></ul>
        <ul class="tgc-com-notas">
          <li id="tgc-com-aceite"></li>
          <li id="tgc-com-agua"></li>
        </ul>
        <p class="tgc-fuentes"><span id="tgc-com-fuente"></span> <a id="tgc-com-fuente-a" href="https://www.aesan.gob.es/dam/jcr:303bc425-0df3-4124-abe9-75499ce573fa/RECOMENDACIONES_DIETETICAS.pdf" target="_blank" rel="noopener noreferrer">Ver la guía</a></p>
      </div>
      <div class="tgc-com-ayuda">
        <p id="tgc-com-ayuda"></p>
        <a class="tgc-btn sm ghost" id="tgc-com-llamar" href="tel:+34922641206"><span>Llamar a ALABENTE</span></a>
      </div>
      <div class="tgc-com-pie" id="tgc-com-pie" hidden>
        <button type="button" class="tgc-link" id="tgc-com-pausar">Pausar el diario</button>
        <button type="button" class="tgc-link" id="tgc-com-borrar">Borrar lo anotado</button>
      </div>
      <div class="tgc-confirm" id="tgc-com-borrar-confirm" hidden>
        <p id="tgc-com-borrar-seguro"></p>
        <div>
          <button type="button" class="tgc-btn sm" id="tgc-com-borrar-si"><span>Sí, borrar</span></button>
          <button type="button" class="tgc-btn sm ghost" id="tgc-com-borrar-no"><span>Cancelar</span></button>
        </div>
      </div>
      <p class="tgc-sr" id="tgc-com-vivo" role="status" aria-live="polite"></p>
    </section>
  </div>

  <div class="tgc-vista-e" id="tgc-vista-evolucion" hidden>
    <div id="tgc-evo-montaje"></div>
    <section class="tgc-card tgc-fuerza" id="tgc-fuerza" aria-labelledby="tgc-fuerza-tit">
      <h2 id="tgc-fuerza-tit">Su fuerza</h2>
      <p class="tgc-ayuda" id="tgc-fuerza-ayuda"></p>
      <ul class="tgc-fuerza-lista" id="tgc-fuerza-lista"></ul>
    </section>
  </div>

  <div class="tgc-vista-p" id="tgc-vista-preguntar" hidden>
    <section class="tgc-card tgc-asis" id="tgc-asis" aria-labelledby="tgc-asis-tit">
      <h2 id="tgc-asis-tit">Pregunte lo que quiera</h2>
      <p class="tgc-ayuda" id="tgc-asis-lema"></p>
      <ol class="tgc-charla" id="tgc-charla"></ol>
      <div class="tgc-sugeridas" id="tgc-sugeridas" role="group"></div>
      <form class="tgc-preg" id="tgc-preg-form" autocomplete="off">
        <input type="text" id="tgc-preg" maxlength="200" autocomplete="off" autocapitalize="sentences" spellcheck="true" enterkeyhint="send">
        <button type="submit" class="tgc-btn gold" id="tgc-preg-enviar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M12 5l7 7-7 7"/></svg>
          <span id="tgc-preg-enviar-txt">Enviar</span>
        </button>
      </form>
      <p class="tgc-ayuda" id="tgc-asis-estado" role="status"></p>
      <button type="button" class="tgc-btn sm ghost" id="tgc-asis-reintentar" hidden><span>Reintentar</span></button>
      <p class="tgc-fuentes" id="tgc-asis-pie"></p>
    </section>
  </div>

  <footer class="tgc-pie">
    <p id="tgc-privacidad"></p>
    <p id="tgc-aviso"></p>
    <p id="tgc-ia"></p>
    <button type="button" class="tgc-link" id="tgc-borrar"></button>
    <div class="tgc-confirm" id="tgc-borrar-confirm" hidden>
      <p id="tgc-borrar-seguro"></p>
      <div>
        <button type="button" class="tgc-btn sm" id="tgc-borrar-si"><span>Sí, borrar</span></button>
        <button type="button" class="tgc-btn sm ghost" id="tgc-borrar-no"><span>Cancelar</span></button>
      </div>
    </div>
  </footer>
</div>

<nav class="tgc-modos" id="tgc-modos">
  <button type="button" id="tgc-modo-m" aria-pressed="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 9.5v5M6.5 6.5v11M17.5 6.5v11M20.5 9.5v5M6.5 12h11"/></svg><span class="txt">Músculos</span></button>
  <button type="button" id="tgc-modo-a" aria-pressed="false"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="7.5" r="3.5"/><path d="M5 20c.5-4 3.2-6 7-6s6.5 2 7 6"/></svg><span class="txt">Aspecto</span></button>
  <button type="button" id="tgc-modo-c" aria-pressed="false"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3v7a2 2 0 0 0 4 0V3M9 12v9M16 3c-1.8 1.5-2.5 3.8-2.5 6.5 0 1.5 1 2.5 2.5 2.5v9"/></svg><span class="txt">Comida</span></button>
  <button type="button" id="tgc-modo-e" aria-pressed="false"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16"/><path d="M5 15.5l4.5-4.5 3.5 3.5 6-6.5"/><path d="M14.5 8h4.5v4.5"/></svg><span class="txt">Evolución</span></button>
  <button type="button" id="tgc-modo-p" aria-pressed="false"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H12l-4.5 4v-4h-1A2.5 2.5 0 0 1 4 13.5z"/><path d="M9.8 8.6a2.3 2.3 0 0 1 4.4.7c0 1.5-2.2 1.8-2.2 3.2M12 14.3v.1"/></svg><span class="txt">Preguntar</span></button>
</nav>

<div class="tgc-velo" id="tgc-velo" hidden></div>
<div class="tgc-hoja" id="tgc-hoja" role="dialog" aria-modal="true" aria-labelledby="tgc-hoja-tit" hidden>
  <div class="tgc-asa" aria-hidden="true"></div>
  <div class="tgc-pag" id="tgc-pag-grupo">
  <div class="tgc-hoja-cab">
    <h2 id="tgc-hoja-tit" tabindex="-1"></h2>
    <button type="button" class="tgc-icon-btn" id="tgc-hoja-cerrar">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
  </div>
  <p class="tgc-hoja-desc" id="tgc-hoja-desc"></p>
  <p class="tgc-hoja-latin" id="tgc-hoja-latin" lang="la" data-sin-traducir="nombres latinos de la Terminologia Anatomica"></p>
  <div class="tgc-marcador">
    <div class="tgc-marc-n"><i class="tgc-nivel n0" id="tgc-hoja-nivel" aria-hidden="true"></i><span id="tgc-h-series">0</span></div>
    <p class="tgc-marc-t"><b id="tgc-h-series-l">Series, 7 días</b><span class="tgc-marc-sep" aria-hidden="true"> · </span><span id="tgc-h-nivel"></span></p>
    <div class="tgc-diez" id="tgc-diez" aria-hidden="true"></div>
  </div>
  <p class="tgc-h-linea"><span id="tgc-h-dias-l">Días, 7 días</span> <b id="tgc-h-dias">0/7</b><span class="tgc-marc-sep" aria-hidden="true"> · </span><span id="tgc-h-ultima-l">Última vez</span> <b id="tgc-h-ultima">—</b></p>
  <div class="tgc-sumar">
    <button type="button" class="tgc-menos" id="tgc-menos">−</button>
    <button type="button" class="tgc-btn gold" id="tgc-guardar"><span id="tgc-guardar-txt">+ 1 serie</span></button>
    <button type="button" class="tgc-tres" id="tgc-mas3" data-sin-traducir="cifra">+3</button>
  </div>
  <div class="tgc-h-fila">
    <div class="tgc-dias" role="group" id="tgc-dias" aria-labelledby="tgc-cuando">
      <span class="tgc-sr" id="tgc-cuando">Cuándo</span>
      <button type="button" id="tgc-hoy" aria-pressed="true">Hoy</button>
      <button type="button" id="tgc-ayer" aria-pressed="false">Ayer</button>
    </div>
    <button type="button" class="tgc-ver" id="tgc-h-ref">Referencia: 10 series (ACSM)</button>
  </div>
  <p class="tgc-hoja-sello" id="tgc-hoja-sello" role="status" hidden></p>
  <h3 id="tgc-hist-tit" tabindex="-1">Lo último anotado</h3>
  <ul class="tgc-hist" id="tgc-hist"></ul>
  <button type="button" class="tgc-btn sm ghost" id="tgc-hist-mas" hidden><span>Ver anteriores</span></button>
  <p class="tgc-ayuda" id="tgc-hist-nada"></p>
  <div id="tgc-corr-sitio" hidden>
    <div class="tgc-anotar tgc-corr" id="tgc-corr" role="group" aria-labelledby="tgc-corr-tit" tabindex="-1">
      <p class="tgc-corr-tit" id="tgc-corr-tit"></p>
      <div class="tgc-fila-ctl">
        <span id="tgc-corr-cuantas">Series</span>
        <div class="tgc-paso">
          <button type="button" id="tgc-corr-menos">−</button>
          <input type="number" id="tgc-corr-n" inputmode="numeric" min="1" max="30" step="1" value="1" aria-labelledby="tgc-corr-cuantas">
          <button type="button" id="tgc-corr-mas">+</button>
        </div>
      </div>
      <div class="tgc-fila-ctl" id="tgc-corr-reps-fila">
        <label for="tgc-corr-reps" id="tgc-corr-reps-l">Repeticiones</label>
        <input type="number" class="tgc-carga" id="tgc-corr-reps" inputmode="numeric" min="1" max="200" step="1" autocomplete="off">
      </div>
      <div class="tgc-fila-ctl" id="tgc-corr-kg-fila">
        <label for="tgc-corr-kg" id="tgc-corr-kg-l">Peso (kg)</label>
        <input type="text" class="tgc-carga" id="tgc-corr-kg" inputmode="decimal" maxlength="6" autocomplete="off" spellcheck="false">
      </div>
      <div class="tgc-fila-ctl">
        <span id="tgc-corr-cuando">Cuándo</span>
        <div class="tgc-paso tgc-corr-dias" role="group" aria-labelledby="tgc-corr-cuando">
          <button type="button" id="tgc-corr-antes"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button>
          <span id="tgc-corr-dia" aria-live="polite"></span>
          <button type="button" id="tgc-corr-despues"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button>
        </div>
      </div>
      <p class="tgc-ayuda" id="tgc-corr-varios" hidden></p>
      <div class="tgc-corr-pie">
        <button type="button" class="tgc-btn gold" id="tgc-corr-guardar"><span>Guardar los cambios</span></button>
        <button type="button" class="tgc-btn ghost" id="tgc-corr-no"><span>Cancelar</span></button>
      </div>
    </div>
  </div>
  <h3 id="tgc-ej-tit" tabindex="-1">Ejercicios</h3>
  <div class="tgc-filtros">
    <div class="tgc-seg" role="group" id="tgc-ej-ent">
      <button type="button" data-v="todos" aria-pressed="true">Todos</button>
      <button type="button" data-v="gimnasio" aria-pressed="false">Gimnasio</button>
      <button type="button" data-v="fuera" aria-pressed="false">Fuera</button>
      <button type="button" data-v="calistenia" aria-pressed="false">Calistenia</button>
      <button type="button" data-v="casa" aria-pressed="false">En casa</button>
    </div>
    <div class="tgc-seg" role="group" id="tgc-ej-niv">
      <button type="button" data-v="0" aria-pressed="true">Todos los niveles</button>
      <button type="button" data-v="1" aria-pressed="false">Inicial</button>
      <button type="button" data-v="2" aria-pressed="false">Intermedio</button>
      <button type="button" data-v="3" aria-pressed="false">Avanzado</button>
    </div>
    <div class="tgc-seg" id="tgc-ej-vid-fila" hidden>
      <button type="button" id="tgc-ej-vid" aria-pressed="false"><span class="tgc-vid-ico" aria-hidden="true">🎬</span><span id="tgc-ej-vid-txt">Solo con vídeo</span></button>
    </div>
    <input type="search" class="tgc-buscar" id="tgc-ej-buscar" autocomplete="off" spellcheck="false" enterkeyhint="search" maxlength="60">
  </div>
  <p class="tgc-ayuda tgc-ej-casa" id="tgc-ej-casa-ayuda" hidden></p>
  <p class="tgc-ayuda" id="tgc-ej-estado" role="status"></p>
  <p class="tgc-ayuda" id="tgc-ej-ocultos" hidden></p>
  <button type="button" class="tgc-btn sm ghost" id="tgc-ej-quitar" hidden><span>Quitar los filtros</span></button>
  <button type="button" class="tgc-btn sm ghost" id="tgc-ej-reintentar" hidden><span>Reintentar</span></button>
  <ul class="tgc-ej-lista" id="tgc-ej-lista"></ul>
  <p class="tgc-fuentes" id="tgc-ej-propias"></p>
  </div>

  <div class="tgc-pag" id="tgc-pag-ej" hidden>
    <div class="tgc-hoja-cab">
      <button type="button" class="tgc-icon-btn" id="tgc-ej-volver">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <h2 id="tgc-ej-nom" tabindex="-1"></h2>
      <button type="button" class="tgc-icon-btn" id="tgc-ej-cerrar">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
    <button type="button" class="tgc-link tgc-ej-base" id="tgc-ej-variante" hidden></button>
    <ul class="tgc-ej-chips" id="tgc-ej-chips"></ul>
    <button type="button" class="tgc-btn sm gold tgc-ej-vervideo" id="tgc-ej-vervideo" hidden><span class="tgc-vid-ico" aria-hidden="true">🎬</span><span id="tgc-ej-vervideo-txt">Ver el vídeo</span></button>
    <div class="tgc-ej-video" id="tgc-ej-video" hidden></div>
    <div class="tgc-ej-cuerpo">
      <div class="tgc-ej-figuras" id="tgc-ej-figuras" aria-hidden="true">
        <div class="tgc-ej-fig" id="tgc-ej-fig-frente"></div>
        <div class="tgc-ej-fig" id="tgc-ej-fig-espalda"></div>
      </div>
      <div class="tgc-ej-musc">
        <h3 id="tgc-ej-musc-tit">Músculos</h3>
        <p class="tgc-ej-mlin"><i class="tgc-nivel n3" aria-hidden="true"></i><span><b id="tgc-ej-prim-l">Principal</b><span id="tgc-ej-prim"></span></span></p>
        <p class="tgc-ej-mlin" id="tgc-ej-sec-fila"><i class="tgc-nivel n1" aria-hidden="true"></i><span><b id="tgc-ej-sec-l">Secundario</b><span id="tgc-ej-sec"></span></span></p>
      </div>
    </div>
    <h3 id="tgc-ej-como">Cómo se hace</h3>
    <ol class="tgc-ej-pasos" id="tgc-ej-pasos"></ol>
    <div id="tgc-ej-var-caja" hidden>
      <h3 id="tgc-ej-var-tit">Variantes</h3>
      <ul class="tgc-ej-variantes" id="tgc-ej-variantes"></ul>
    </div>
    <h3 id="tgc-ej-anotar-tit">Anotar series de este ejercicio</h3>
    <div class="tgc-ej-previa" id="tgc-ej-previa" hidden>
      <p class="tgc-ej-ultima" id="tgc-ej-ultima" hidden></p>
      <button type="button" class="tgc-btn sm ghost" id="tgc-ej-corregir" aria-expanded="false"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5 4 20zM14.5 6l3 3"/></svg><span>Corregir</span></button>
    </div>
    <div id="tgc-ej-corr-sitio"></div>
    <div class="tgc-anotar" id="tgc-ej-nueva">
      <div class="tgc-fila-ctl">
        <span id="tgc-ej-cuantas">Series</span>
        <div class="tgc-paso">
          <button type="button" id="tgc-ej-menos">−</button>
          <input type="number" id="tgc-ej-n" inputmode="numeric" min="1" max="30" step="1" value="3" aria-labelledby="tgc-ej-cuantas">
          <button type="button" id="tgc-ej-mas">+</button>
        </div>
      </div>
      <div class="tgc-fila-ctl">
        <label for="tgc-ej-reps" id="tgc-ej-reps-l">Repeticiones</label>
        <input type="number" class="tgc-carga" id="tgc-ej-reps" inputmode="numeric" min="1" max="200" step="1" autocomplete="off">
      </div>
      <div class="tgc-fila-ctl">
        <label for="tgc-ej-kg" id="tgc-ej-kg-l">Peso (kg)</label>
        <input type="text" class="tgc-carga" id="tgc-ej-kg" inputmode="decimal" maxlength="6" autocomplete="off" spellcheck="false">
      </div>
      <p class="tgc-ayuda tgc-ej-carga-ayuda" id="tgc-ej-carga-ayuda">Las repeticiones y el peso son opcionales: con ellos verá cómo progresa, en «Evolución».</p>
      <div class="tgc-fila-ctl">
        <span id="tgc-ej-cuando">Cuándo</span>
        <div class="tgc-dias" role="group" aria-labelledby="tgc-ej-cuando">
          <button type="button" id="tgc-ej-hoy" aria-pressed="true">Hoy</button>
          <button type="button" id="tgc-ej-ayer" aria-pressed="false">Ayer</button>
        </div>
      </div>
      <button type="button" class="tgc-btn gold wide" id="tgc-ej-guardar"><span>Guardar</span></button>
    </div>
    <details class="tgc-resp-f tgc-ej-fuentes-det" id="tgc-ej-fuentes-det">
      <summary><span id="tgc-ej-fuentes-tit">Fuentes</span><span class="tgc-ej-fuentes-n" id="tgc-ej-fuentes-n"></span></summary>
      <ul class="tgc-ej-fuentes" id="tgc-ej-fuentes"></ul>
    </details>
    <p class="tgc-ej-nota" id="tgc-ej-nota"></p>
  </div>

  <div class="tgc-pag" id="tgc-pag-cifras" hidden>
    <div class="tgc-hoja-cab">
      <h2 id="tgc-cifras-tit" tabindex="-1">De dónde salen las cifras</h2>
      <button type="button" class="tgc-icon-btn" id="tgc-cifras-cerrar">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
    <p class="tgc-cifras-p" id="tgc-cifras-reco"></p>
    <p class="tgc-cifras-p" id="tgc-cifras-mov"></p>
    <p class="tgc-cifras-p" id="tgc-cifras-int"></p>
    <p class="tgc-cifras-p" id="tgc-cifras-dan"></p>
    <p class="tgc-cifras-p" id="tgc-cifras-ref"></p>
    <p class="tgc-cifras-p" id="tgc-cifras-isla"></p>
    <p class="tgc-cifras-p" id="tgc-cifras-mapa"></p>
    <p class="tgc-cifras-p" id="tgc-cifras-send"></p>
    <p class="tgc-fuentes" id="tgc-fuentes"></p>
  </div>

  <div class="tgc-pag tgc-guia" id="tgc-pag-guia" hidden>
    <div class="tgc-guia-paso" id="tgc-guia-paso">
      <div class="tgc-guia-top">
        <button type="button" class="tgc-icon-btn" id="tgc-guia-ant">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <div class="tgc-guia-cuenta">
          <p id="tgc-guia-num"></p>
          <div class="tgc-guia-segs" id="tgc-guia-segs" aria-hidden="true"></div>
        </div>
        <button type="button" class="tgc-icon-btn" id="tgc-guia-sig">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
        </button>
        <button type="button" class="tgc-icon-btn" id="tgc-guia-cerrar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
      <div class="tgc-hoja-cab"><h2 id="tgc-guia-nom" tabindex="-1" aria-describedby="tgc-guia-num tgc-guia-pauta"></h2></div>
      <p class="tgc-ses-ej-pauta" id="tgc-guia-pauta"></p>
      <div class="tgc-guia-dos">
        <div class="tgc-guia-datos">
          <p class="tgc-ayuda" id="tgc-guia-esf" hidden></p>
          <p class="tgc-ej-ultima" id="tgc-guia-ultima" hidden></p>
          <button type="button" class="tgc-btn sm tgc-ej-vervideo" id="tgc-guia-vervideo" aria-expanded="false" hidden><span class="tgc-vid-ico" aria-hidden="true">🎬</span><span id="tgc-guia-vervideo-txt">Ver el vídeo</span></button>
        </div>
        <div class="tgc-guia-fig" id="tgc-guia-fig" aria-hidden="true"></div>
      </div>
      <div class="tgc-ej-video" id="tgc-guia-video" hidden></div>
      <details class="tgc-ses-alt tgc-guia-det" id="tgc-guia-como">
        <summary><span id="tgc-guia-como-t">Cómo se hace</span></summary>
        <ol class="tgc-ej-pasos" id="tgc-guia-pasos"></ol>
      </details>
      <details class="tgc-ses-alt tgc-guia-det" id="tgc-guia-alt" hidden>
        <summary><span id="tgc-guia-alt-t">Alternativas</span></summary>
        <div class="tgc-ses-alts" id="tgc-guia-alts"></div>
      </details>
      <div class="tgc-guia-consola" id="tgc-guia-consola">
        <div class="tgc-guia-avisos" id="tgc-guia-avisos">
          <p id="tgc-guia-dice" role="status"></p>
          <button type="button" class="tgc-ver" id="tgc-guia-deshacer" hidden>Deshacer</button>
        </div>
        <div class="tgc-guia-serie" id="tgc-guia-serie">
          <p class="tgc-guia-tit" id="tgc-guia-stit"></p>
          <div class="tgc-guia-campos" id="tgc-guia-campos">
            <div class="tgc-guia-campo" id="tgc-guia-reps-caja">
              <label for="tgc-guia-reps" id="tgc-guia-reps-l">Repeticiones</label>
              <div class="tgc-paso">
                <button type="button" id="tgc-guia-reps-menos">−</button>
                <input type="number" id="tgc-guia-reps" inputmode="numeric" enterkeyhint="done" min="1" max="200" step="1" autocomplete="off">
                <button type="button" id="tgc-guia-reps-mas">+</button>
              </div>
            </div>
            <div class="tgc-guia-campo">
              <label for="tgc-guia-kg" id="tgc-guia-kg-l">Peso (kg)</label>
              <input type="text" class="tgc-carga" id="tgc-guia-kg" inputmode="decimal" enterkeyhint="done" maxlength="6" autocomplete="off" spellcheck="false">
            </div>
            <button type="button" class="tgc-btn sm" id="tgc-guia-crono" hidden><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.5M9.5 2.5h5M12 2.5V6"/></svg><span id="tgc-guia-crono-txt"></span></button>
          </div>
        </div>
        <div class="tgc-guia-reloj" id="tgc-guia-reloj" hidden>
          <p class="tgc-guia-tit" id="tgc-guia-rtit"></p>
          <div class="tgc-guia-cifras">
            <button type="button" class="tgc-btn sm" id="tgc-guia-desc-menos"></button>
            <p class="tgc-guia-cifra" id="tgc-guia-cifra" role="timer"></p>
            <button type="button" class="tgc-btn sm" id="tgc-guia-desc-mas"></button>
          </div>
          <div class="tgc-guia-pista" aria-hidden="true"><i id="tgc-guia-barra"></i><b id="tgc-guia-marca" hidden></b></div>
          <button type="button" class="tgc-guia-son" id="tgc-guia-son" aria-pressed="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z"/><path class="si" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/><path class="no" d="M16 9.5l5 5M21 9.5l-5 5"/></svg><span id="tgc-guia-son-t">Avisar con sonido</span></button>
        </div>
        <button type="button" class="tgc-btn gold wide tgc-guia-si" id="tgc-guia-si"><span id="tgc-guia-si-txt"></span></button>
        <div class="tgc-guia-pie"><button type="button" class="tgc-ver" id="tgc-guia-otro" hidden></button></div>
      </div>
    </div>
    <div class="tgc-guia-fin" id="tgc-guia-fin" hidden>
      <div class="tgc-hoja-cab">
        <h2 id="tgc-guia-fin-tit" tabindex="-1">Sesión terminada</h2>
        <button type="button" class="tgc-icon-btn" id="tgc-guia-fin-x">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
      <p class="tgc-ses-nom" id="tgc-guia-fin-nom"></p>
      <p class="tgc-guia-fin-n" id="tgc-guia-fin-n"></p>
      <button type="button" class="tgc-ver" id="tgc-guia-fin-estirar" hidden>Después: estire lo que ha trabajado</button>
      <ol class="tgc-guia-fin-l" id="tgc-guia-fin-l"></ol>
      <button type="button" class="tgc-btn gold wide" id="tgc-guia-fin-cerrar"><span id="tgc-guia-fin-cerrar-t">Cerrar</span></button>
    </div>
  </div>

  <div class="tgc-pag" id="tgc-pag-mov" hidden>
    <div class="tgc-hoja-cab">
      <h2 id="tgc-mov-tit" tabindex="-1">Anotar movimiento</h2>
      <button type="button" class="tgc-icon-btn" id="tgc-mov-cerrar">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
    <p class="tgc-hoja-desc" id="tgc-mov-lema"></p>
    <div class="tgc-anotar">
      <div class="tgc-campo">
        <span id="tgc-mov-que">Qué ha hecho</span>
        <div class="tgc-seg tgc-tipos" role="group" id="tgc-mov-tipos" aria-labelledby="tgc-mov-que"></div>
      </div>
      <div class="tgc-fila-ctl">
        <span id="tgc-mov-min-l">Minutos</span>
        <div class="tgc-paso">
          <button type="button" id="tgc-mov-min-menos">−</button>
          <input type="number" id="tgc-mov-min" inputmode="numeric" min="1" max="600" step="1" value="30" aria-labelledby="tgc-mov-min-l">
          <button type="button" id="tgc-mov-min-mas">+</button>
        </div>
      </div>
      <div class="tgc-fila-ctl" id="tgc-mov-km-fila">
        <span id="tgc-mov-km-l">Kilómetros</span>
        <div class="tgc-paso">
          <button type="button" id="tgc-mov-km-menos">−</button>
          <input type="text" class="tgc-km" id="tgc-mov-km" inputmode="decimal" autocomplete="off" value="2,5" aria-labelledby="tgc-mov-km-l">
          <button type="button" id="tgc-mov-km-mas">+</button>
        </div>
      </div>
      <div class="tgc-fila-ctl" id="tgc-mov-des-fila" hidden>
        <span id="tgc-mov-des-l">Desnivel positivo (m)</span>
        <div class="tgc-paso">
          <button type="button" id="tgc-mov-des-menos">−</button>
          <input type="text" class="tgc-km" id="tgc-mov-des" inputmode="numeric" autocomplete="off" value="0" aria-labelledby="tgc-mov-des-l">
          <button type="button" id="tgc-mov-des-mas">+</button>
        </div>
      </div>
      <div class="tgc-fila-ctl">
        <span id="tgc-mov-int-l">Intensidad</span>
        <div class="tgc-dias tgc-int" role="group" aria-labelledby="tgc-mov-int-l">
          <button type="button" id="tgc-mov-int-m" aria-pressed="false">Moderada</button>
          <button type="button" id="tgc-mov-int-v" aria-pressed="false">Intensa</button>
        </div>
      </div>
      <p class="tgc-ayuda tgc-int-ayuda" id="tgc-mov-int-ayuda"></p>
      <div class="tgc-fila-ctl">
        <span id="tgc-mov-cuando">Cuándo</span>
        <div class="tgc-dias" role="group" aria-labelledby="tgc-mov-cuando">
          <button type="button" id="tgc-mov-hoy" aria-pressed="true">Hoy</button>
          <button type="button" id="tgc-mov-ayer" aria-pressed="false">Ayer</button>
        </div>
      </div>
      <button type="button" class="tgc-btn gold wide" id="tgc-mov-guardar"><span id="tgc-mov-guardar-txt">Anotar 30 min</span></button>
      <p class="tgc-ayuda" id="tgc-mov-nota"></p>
    </div>
    <h3 id="tgc-mov-hist-tit">Lo último anotado</h3>
    <ul class="tgc-hist" id="tgc-mov-hist"></ul>
    <p class="tgc-ayuda" id="tgc-mov-hist-nada"></p>
  </div>
</div>
<div class="tgc-toast" id="tgc-toast" role="status" aria-live="polite"><span id="tgc-toast-txt"></span><button type="button" id="tgc-toast-btn" hidden></button></div>
<div class="tgc-fiesta" id="tgc-fiesta" hidden></div>
`;
  /* Las claves de los textos fijos del cuerpo: [selector, como, clave]; como es tx (el texto),
     aria (aria-label) o ph (placeholder, data-tx-ph: el mismo atributo que traduce applyUiTx de la app). No van en la cadena como marcas (fuente.py pega el modulo dentro de
     un <script>, y auditar_seguridad.py no deja ninguna ahi): montar() las pone con
     setAttribute, y desde ahi las traducen aplicarTextos() y, al cambiar de idioma, applyUiTx()
     de la app. Cada selector da un solo elemento (lo mira tools/probar_cuerpo.js). */
  var TEXTOS = [
    ['#tgc-back', 'aria', 'cuerpoVolverPerfil'],
    ['#tgc-titulo', 'tx', 'cuerpoTitulo'],
    ['#tgc-cifras-btn', 'aria', 'cuerpoCifrasDe'],
    ['#tgc-modos', 'aria', 'cuerpoModos'],
    ['#tgc-modo-m .txt', 'tx', 'cuerpoModoMusculos'],
    ['#tgc-modo-a .txt', 'tx', 'cuerpoModoAspecto'],
    ['#tgc-modo-p .txt', 'tx', 'cuerpoModoPreguntar'],
    ['#tgc-modo-c .txt', 'tx', 'cuerpoModoComida'],
    ['#tgc-modo-e .txt', 'tx', 'cuerpoModoEvolucion'],
    ['#tgc-com-tit', 'tx', 'cuerpoComTitulo'],
    ['#tgc-com-lema', 'tx', 'cuerpoComLema'],
    ['#tgc-com-empezar span', 'tx', 'cuerpoComEmpezar'],
    ['#tgc-com-privado', 'tx', 'cuerpoComPrivado'],
    ['#tgc-com-pausado', 'tx', 'cuerpoComPausado'],
    ['#tgc-com-cuando', 'tx', 'cuerpoComCuando'],
    ['#tgc-com-hoy', 'tx', 'cuerpoHoyB'],
    ['#tgc-com-ayer', 'tx', 'cuerpoAyerB'],
    ['#tgc-com-dia-tit', 'tx', 'cuerpoComDia'],
    ['#tgc-com-sem-tit', 'tx', 'cuerpoComSemana'],
    ['#tgc-com-aceite', 'tx', 'cuerpoComAceite'],
    ['#tgc-com-agua', 'tx', 'cuerpoComAgua'],
    ['#tgc-com-fuente', 'tx', 'cuerpoComFuente'],
    ['#tgc-com-fuente-a', 'tx', 'cuerpoComFuenteVer'],
    ['#tgc-com-ayuda', 'tx', 'cuerpoComAyuda'],
    ['#tgc-com-llamar span', 'tx', 'cuerpoComLlamar'],
    ['#tgc-com-borrar-seguro', 'tx', 'cuerpoComBorrarSeguro'],
    ['#tgc-com-borrar-si span', 'tx', 'cuerpoBorrarSi'],
    ['#tgc-com-borrar-no span', 'tx', 'cuentaBorrarNo'],
    ['#tgc-asis-tit', 'tx', 'cuerpoAsisTitulo'],
    ['#tgc-asis-lema', 'tx', 'cuerpoAsisLema'],
    ['#tgc-sugeridas', 'aria', 'cuerpoAsisSugeridas'],
    ['#tgc-preg', 'aria', 'cuerpoAsisPregunta'],
    ['#tgc-preg', 'ph', 'cuerpoAsisEscriba'],
    ['#tgc-preg-enviar-txt', 'tx', 'cuerpoAsisEnviar'],
    ['#tgc-asis-reintentar span', 'tx', 'cuerpoReintentar'],
    ['#tgc-asis-pie', 'tx', 'cuerpoAsisPie'],
    ['#tgc-girar-txt', 'tx', 'cuerpoGirar'],
    ['#tgc-leyenda-tit', 'tx', 'cuerpoLeyenda'],
    ['#tgc-ley-0', 'tx', 'cuerpoNivel0'],
    ['#tgc-ley-1', 'tx', 'cuerpoNivel1'],
    ['#tgc-ley-2', 'tx', 'cuerpoNivel2'],
    ['#tgc-ley-3', 'tx', 'cuerpoNivel3'],
    ['#tgc-ley-prio', 'tx', 'cuerpoDepPrioLeyenda'],
    ['#tgc-dep-tit', 'tx', 'cuerpoDepTitulo'],
    ['#tgc-dep-lema', 'tx', 'cuerpoDepLema'],
    ['#tgc-dep-reintentar span', 'tx', 'cuerpoReintentar'],
    ['#tgc-resumen-tit', 'tx', 'cuerpoResumenTitulo'],
    /* (7-11-2026, bloque 4) las tres metas: el nombre de cada una va en el grupo; «de {n} …» lo pone renderResumen */
    ['#tgc-meta-fuerza', 'aria', 'cuerpoStatDias'],
    ['#tgc-meta-mov', 'aria', 'cuerpoStatMin'],
    ['#tgc-meta-grupos', 'aria', 'cuerpoStatGrupos'],
    ['#tgc-meta-fuerza .tgc-sr', 'tx', 'cuerpoMetaHecha'],
    ['#tgc-meta-mov .tgc-sr', 'tx', 'cuerpoMetaHecha'],
    ['#tgc-meta-grupos .tgc-sr', 'tx', 'cuerpoMetaHecha'],
    ['#tgc-mov-btn span', 'tx', 'cuerpoMovAnotar'],
    ['#tgc-mov-tit', 'tx', 'cuerpoMovAnotar'],
    ['#tgc-mov-cerrar', 'aria', 'ariaCerrar'],
    ['#tgc-mov-lema', 'tx', 'cuerpoMovLema'],
    ['#tgc-mov-que', 'tx', 'cuerpoMovQue'],
    ['#tgc-mov-min-l', 'tx', 'cuerpoMovMinutos'],
    ['#tgc-mov-min-menos', 'aria', 'cuerpoMovMenos5'],
    ['#tgc-mov-min-mas', 'aria', 'cuerpoMovMas5'],
    ['#tgc-mov-km-l', 'tx', 'cuerpoMovKm'],
    ['#tgc-mov-km-menos', 'aria', 'cuerpoMovMenosKm'],
    ['#tgc-mov-km-mas', 'aria', 'cuerpoMovMasKm'],
    /* (bloque 7) el desnivel, la intensidad, «Por deporte» y lo que cuenta para el GR 131 */
    ['#tgc-mov-des-l', 'tx', 'cuerpoMovDes'],
    ['#tgc-mov-des-menos', 'aria', 'cuerpoMovMenosM'],
    ['#tgc-mov-des-mas', 'aria', 'cuerpoMovMasM'],
    ['#tgc-mov-int-l', 'tx', 'cuerpoMovInt'],
    ['#tgc-mov-int-m', 'tx', 'cuerpoIntM'],
    ['#tgc-mov-int-v', 'tx', 'cuerpoIntV'],
    ['#tgc-deps-tit', 'tx', 'cuerpoDepsTit'],
    ['#tgc-gr-l', 'tx', 'cuerpoGrCuentan'],
    ['#tgc-gr-pie', 'tx', 'cuerpoGrPie'],
    ['#tgc-gr-siempre', 'tx', 'cuerpoGrSiempre'],
    ['#tgc-mov-cuando', 'tx', 'cuerpoCuando'],
    ['#tgc-mov-hoy', 'tx', 'cuerpoHoyB'],
    ['#tgc-mov-ayer', 'tx', 'cuerpoAyerB'],
    ['#tgc-mov-hist-tit', 'tx', 'cuerpoHistorial'],
    ['#tgc-mov-hist-nada', 'tx', 'cuerpoMovSinHistorial'],
    /* (8-11-2026, bloque 5) «Hoy en la isla» y «Cruce la isla»: lo fijo; lo demás lo ponen renderHoy y renderIsla */
    ['#tgc-hoy-tit', 'tx', 'cuerpoHoyTitulo'],
    ['#tgc-hoy-zona-l', 'tx', 'cuerpoHoyZona'],
    ['#tgc-isla-tit', 'tx', 'cuerpoIslaTitulo'],
    ['#tgc-isla-esquema', 'tx', 'cuerpoIslaEsquema'],
    ['#tgc-comp-l', 'tx', 'cuerpoCompTit'],
    ['#tgc-comp-pie-l', 'tx', 'cuerpoGrPie'],
    ['#tgc-comp-bici-l', 'tx', 'cuerpoGrBici'],
    ['#tgc-comp-ayuda', 'tx', 'cuerpoCompAyuda'],
    ['#tgc-send-tit', 'tx', 'cuerpoSendTit'],
    /* (8-11-2026, bloque 6) los sellos y la postal: lo fijo; los sellos los pone renderSellos */
    ['#tgc-sellos-tit', 'tx', 'cuerpoSellosTitulo'],
    ['#tgc-sellos-sub', 'tx', 'cuerpoSellosSub'],
    ['#tgc-postal-tit', 'tx', 'cuerpoPostalTitulo'],
    ['#tgc-postal-p', 'tx', 'cuerpoPostalTexto'],
    ['#tgc-postal-btn-txt', 'tx', 'cuerpoPostalCrear'],
    ['#tgc-cifras-link', 'tx', 'cuerpoCifras'],
    ['#tgc-grupos-tit', 'tx', 'cuerpoGruposTitulo'],
    ['#tgc-grupos-ayuda', 'tx', 'cuerpoGruposAyuda'],
    ['#tgc-aspecto-tit', 'tx', 'cuerpoAspectoTitulo'],
    ['#tgc-azar span', 'tx', 'cuerpoAlAzar'],
    ['#tgc-aspecto-lema', 'tx', 'cuerpoAspectoLema'],
    ['#tgc-listo span', 'tx', 'cuerpoListo'],
    ['#tgc-privacidad', 'tx', 'cuerpoPrivacidad'],
    ['#tgc-aviso', 'tx', 'cuerpoAviso'],
    /* el pie dice la IA (articulo 50 del Reglamento de IA de la UE, desde el 2 de agosto de 2026):
       la frase que decidio Jerome el 1 de noviembre, la misma de cada respuesta y de cada ficha */
    ['#tgc-ia', 'tx', 'cuerpoAsisRevisado'],
    ['#tgc-borrar', 'tx', 'cuerpoBorrar'],
    ['#tgc-borrar-seguro', 'tx', 'cuerpoBorrarSeguro'],
    ['#tgc-borrar-si span', 'tx', 'cuerpoBorrarSi'],
    ['#tgc-borrar-no span', 'tx', 'cuentaBorrarNo'],
    ['#tgc-hoja-cerrar', 'aria', 'ariaCerrar'],
    ['#tgc-h-series-l', 'tx', 'cuerpoStatSeries7'],
    ['#tgc-h-dias-l', 'tx', 'cuerpoStatDias7'],
    ['#tgc-h-ultima-l', 'tx', 'cuerpoStatUltima'],
    ['#tgc-menos', 'aria', 'cuerpoMenos'],
    ['#tgc-guardar-txt', 'tx', 'cuerpoMasUna'],
    ['#tgc-mas3', 'aria', 'cuerpoMasTres'],
    ['#tgc-cuando', 'tx', 'cuerpoCuando'],
    ['#tgc-hoy', 'tx', 'cuerpoHoyB'],
    ['#tgc-ayer', 'tx', 'cuerpoAyerB'],
    ['#tgc-h-ref', 'tx', 'cuerpoRefCorta'],
    ['#tgc-hist-tit', 'tx', 'cuerpoHistorial'],
    ['#tgc-hist-nada', 'tx', 'cuerpoSinHistorial'],
    ['#tgc-hist-mas span', 'tx', 'cuerpoHistMas'],
    /* (27-12-2026) corregir lo anotado */
    ['#tgc-corr-cuantas', 'tx', 'cuerpoCuantas'],
    ['#tgc-corr-menos', 'aria', 'cuerpoMenos'],
    ['#tgc-corr-mas', 'aria', 'cuerpoMas'],
    ['#tgc-corr-reps-l', 'tx', 'cuerpoEjReps'],
    ['#tgc-corr-kg-l', 'tx', 'cuerpoEjKg'],
    ['#tgc-corr-cuando', 'tx', 'cuerpoCuando'],
    ['#tgc-corr-antes', 'aria', 'cuerpoDiaAntes'],
    ['#tgc-corr-despues', 'aria', 'cuerpoDiaDespues'],
    ['#tgc-corr-guardar span', 'tx', 'cuerpoGuardarCambios'],
    ['#tgc-corr-no span', 'tx', 'cuentaBorrarNo'],
    ['#tgc-ej-corregir span', 'tx', 'cuerpoCorregir'],
    ['#tgc-ej-tit', 'tx', 'cuerpoEjercicios'],
    ['#tgc-ej-ent', 'aria', 'cuerpoEntorno'],
    ['#tgc-ej-ent [data-v="todos"]', 'tx', 'cuerpoEntTodos'],
    ['#tgc-ej-ent [data-v="gimnasio"]', 'tx', 'cuerpoEnt_gimnasio'],
    ['#tgc-ej-ent [data-v="fuera"]', 'tx', 'cuerpoEnt_fuera'],
    ['#tgc-ej-ent [data-v="calistenia"]', 'tx', 'cuerpoEnt_calistenia'],
    ['#tgc-ej-ent [data-v="casa"]', 'tx', 'cuerpoSitio_casa'],
    ['#tgc-plan-btn-txt', 'tx', 'cuerpoPlanBtn'],
    ['#tgc-plan-donde', 'tx', 'cuerpoPlanDonde'],
    ['#tgc-plan-mat-tit', 'tx', 'cuerpoPlanMat'],
    ['#tgc-plan-mat-ayuda', 'tx', 'cuerpoPlanMatAyuda'],
    ['#tgc-plan-porque', 'tx', 'cuerpoPlanPorQue'],
    ['#tgc-plan-nivel-tit', 'tx', 'cuerpoPlanNivel'],
    ['#tgc-ses-tit', 'tx', 'cuerpoRutHoy'],
    ['#tgc-ses-sust-tit', 'tx', 'cuerpoRutSust'],
    ['#tgc-ses-banda', 'tx', 'cuerpoRutSinBanda'],
    ['#tgc-ses-calentar', 'tx', 'cuerpoRutCalentar'],
    ['#tgc-plan-que-tit', 'tx', 'cuerpoPlanQue'],
    ['#tgc-ses-estirar', 'tx', 'cuerpoSesEstirar'],
    /* (27-12-2026) la sesión, ejercicio a ejercicio */
    ['#tgc-ses-hecha', 'tx', 'cuerpoGuiaHoyHecha'],
    ['#tgc-guia-ant', 'aria', 'cuerpoGuiaAnt'],
    ['#tgc-guia-sig', 'aria', 'cuerpoGuiaSig'],
    ['#tgc-guia-cerrar', 'aria', 'ariaCerrar'],
    ['#tgc-guia-como-t', 'tx', 'cuerpoComoSeHace'],
    ['#tgc-guia-alt-t', 'tx', 'cuerpoRutAlt'],
    ['#tgc-guia-deshacer', 'tx', 'cuerpoDeshacer'],
    ['#tgc-guia-reps-l', 'tx', 'cuerpoEjReps'],
    ['#tgc-guia-kg-l', 'tx', 'cuerpoEjKg'],
    ['#tgc-guia-reps-menos', 'aria', 'cuerpoGuiaMenosR'],
    ['#tgc-guia-reps-mas', 'aria', 'cuerpoGuiaMasR'],
    ['#tgc-guia-son-t', 'tx', 'cuerpoGuiaSonido'],
    ['#tgc-guia-fin-tit', 'tx', 'cuerpoGuiaFin'],
    ['#tgc-guia-fin-x', 'aria', 'ariaCerrar'],
    ['#tgc-guia-fin-estirar', 'tx', 'cuerpoSesEstirar'],
    ['#tgc-guia-fin-cerrar-t', 'tx', 'cuerpoCerrarB'],
    ['#tgc-est-tit', 'tx', 'cuerpoEstTit'],
    ['#tgc-est-antes', 'tx', 'cuerpoEstAntes'],
    ['#tgc-fuerza-tit', 'tx', 'cuerpoFuerzaTit'],
    ['#tgc-ej-niv', 'aria', 'cuerpoNivelFiltro'],
    ['#tgc-ej-niv [data-v="0"]', 'tx', 'cuerpoNivelTodos'],
    ['#tgc-ej-niv [data-v="1"]', 'tx', 'cuerpoNivel_1'],
    ['#tgc-ej-niv [data-v="2"]', 'tx', 'cuerpoNivel_2'],
    ['#tgc-ej-niv [data-v="3"]', 'tx', 'cuerpoNivel_3'],
    ['#tgc-ej-vid-txt', 'tx', 'cuerpoEjSoloVideo'],
    ['#tgc-ej-quitar span', 'tx', 'cuerpoEjQuitar'],
    ['#tgc-ir-grupos', 'tx', 'cuerpoIrGrupos'],
    ['#tgc-todo-buscar', 'aria', 'cuerpoBuscarTodo'],
    ['#tgc-todo-buscar', 'ph', 'cuerpoBuscarTodoPh'],
    ['#tgc-ej-buscar', 'aria', 'cuerpoBuscarEj'],
    ['#tgc-ej-buscar', 'ph', 'cuerpoBuscarEjPh'],
    ['#tgc-ej-reintentar span', 'tx', 'cuerpoReintentar'],
    ['#tgc-ej-propias', 'tx', 'cuerpoFichasPropias'],
    ['#tgc-ej-cerrar', 'aria', 'ariaCerrar'],
    ['#tgc-ej-vervideo-txt', 'tx', 'cuerpoEjVerVideo'],
    ['#tgc-ej-musc-tit', 'tx', 'cuerpoMusculosEj'],
    ['#tgc-ej-prim-l', 'tx', 'cuerpoPrincipal'],
    ['#tgc-ej-sec-l', 'tx', 'cuerpoSecundario'],
    ['#tgc-ej-como', 'tx', 'cuerpoComoSeHace'],
    ['#tgc-ej-anotar-tit', 'tx', 'cuerpoAnotarEj'],
    ['#tgc-ej-cuantas', 'tx', 'cuerpoCuantas'],
    ['#tgc-ej-menos', 'aria', 'cuerpoMenos'],
    ['#tgc-ej-mas', 'aria', 'cuerpoMas'],
    ['#tgc-ej-reps-l', 'tx', 'cuerpoEjReps'],
    ['#tgc-ej-kg-l', 'tx', 'cuerpoEjKg'],
    ['#tgc-ej-cuando', 'tx', 'cuerpoCuando'],
    ['#tgc-ej-hoy', 'tx', 'cuerpoHoyB'],
    ['#tgc-ej-ayer', 'tx', 'cuerpoAyerB'],
    ['#tgc-ej-guardar span', 'tx', 'cuerpoGuardar'],
    ['#tgc-ej-fuentes-tit', 'tx', 'cuerpoFuentesEj'],
    ['#tgc-ej-nota', 'tx', 'cuerpoNotaFuentesEj'],
    ['#tgc-ej-var-tit', 'tx', 'cuerpoVariantes'],
    ['#tgc-cifras-tit', 'tx', 'cuerpoCifrasDe'],
    ['#tgc-cifras-cerrar', 'aria', 'ariaCerrar'],
    ['#tgc-fuentes', 'tx', 'cuerpoFuentes']
  ];

  /* estado() es para las pruebas (tools/probar_cuerpo.js) */
  window.TG_CUERPO = {
    abrir: abrir,
    cerrar: function () { cerrar(); },
    abierto: function () { return abierto; },
    /* lo que el perfil tiene que respetar con «atrás» y Escape (modulos/perfil.js, fichaEncima): la
       pantalla, que va encima (sin incrustar desde el 6 de noviembre de 2026, bloque 2) */
    encima: function () { return abierto; },
    /* el personaje en pequeño para la tarjeta de la pestaña Cuerpo del perfil */
    mini: mini,
    tema: function () { return tema; },
    mapa: mapa,
    repintar: repintar,
    /* (nota 168) al cambiar de modo: con otro tema se pinta todo; con el mismo, nada de lo de dentro se toca (un vídeo a medias, lo escrito…) */
    otroModo: function () { if (!abierto) return; if (leerTema() !== tema) repintar(); else if (ropa) ropa.cambia(modo); },
    /* (nota 168) quien viste esta pantalla con un modo (modulos/modos-cuerpo.js): cambia(pestaña), que se ha pasado a otra o se ha repintado, y
       pasos(), cuántas páginas suyas hay en el historial encima de la entrada de esta pantalla */
    vestir: function (o) { ropa = o; },
    /* (#99) el botón «Anotar movimiento» de «Su evolución» (modulos/perfil.js): la hoja, con la pantalla abierta;
       y el nombre de cada deporte, para su lista de kilómetros */
    anotarMovimiento: function () { if (abierto && !fiestaActiva) abrirMov(); },
    nombreMov: function (id) { return MOV_IDS.indexOf(id) >= 0 ? nombreMov(id) : ''; },
    /* (#99) lo anotado con km, tal como esta pantalla lo ha leído y validado (una copia): el perfil lo suma en
       «Su evolución → Kilómetros» con los km que se anotaron antes allí */
    kmMov: function () { return st.mov.filter(function (x) { return x.km > 0; }).map(function (x) { return { d: x.d, tipo: x.tipo, min: x.min, km: x.km, t: x.t }; }); },
    /* (8-11-2026, bloque 6) cierra la tarjeta de celebración que haya y vacía la cola */
    cerrarFiesta: cerrarFiesta,
    estado: function () { return st; },
    preguntar: function (q) { abrir({ pregunta: q }); },
    asistente: function () { return { buscador: buscador, datos: ASIS, preguntar: responder }; },
    /* el personaje en 3D (7-11-2026, bloque 3): cómo está (no | cargando | activo | reserva), el motor, el
       cargador y el lienzo, para los controles (tools/probar_cuerpo.js) */
    tresD: function () { return { estado: estado3d, motor: M3, cargador: C3, lienzo: lienzo3d, vista: vista }; }
  };
})();
