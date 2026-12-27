  /* ───────────────────────── el reproductor ─────────────────────────
     El «vídeo» de un ejercicio: la cabecera (Jérôme saluda), un tramo por cada paso de la ficha
     (el texto del paso, tal cual, debajo; arriba, lo que ese paso describe) y el cierre. Con sus
     mandos: pausa, paso a paso, despacio, girar y la voz del móvil.
     EN PAUSA (nota 168) se estudia: el paso se lee entero, cada paso enseña SU postura, «Girar» gira, una lupa acerca lo que el paso
     nombra y con la barra de abajo se lleva a Jérôme por el movimiento con el dedo. */
  var ENT_UI = {
    "entCon": {"es": "Jérôme se lo enseña", "en": "Jérôme shows you how", "fr": "Jérôme vous montre", "de": "Jérôme zeigt es Ihnen", "it": "Jérôme Le mostra come", "nl": "Jérôme doet het voor", "zh": "热罗姆为您示范", "zht": "熱羅姆為您示範", "bg": "Жером ще ви покаже", "pl": "Jérôme pokazuje, jak to zrobić", "ro": "Jérôme vă arată"},
    "entVideo": {"es": "Vídeo del ejercicio", "en": "Exercise video", "fr": "Vidéo de l’exercice", "de": "Video zur Übung", "it": "Video dell’esercizio", "nl": "Video van de oefening", "zh": "动作视频", "zht": "動作影片", "bg": "Видео на упражнението", "pl": "Film z ćwiczeniem", "ro": "Videoclipul exercițiului"},
    "entPaso": {"es": "Paso {n} de {N}", "en": "Step {n} of {N}", "fr": "Étape {n} sur {N}", "de": "Schritt {n} von {N}", "it": "Passo {n} di {N}", "nl": "Stap {n} van {N}", "zh": "第 {n} 步，共 {N} 步", "zht": "第 {n} 步，共 {N} 步", "bg": "Стъпка {n} от {N}", "pl": "Krok {n} z {N}", "ro": "Pasul {n} din {N}"},
    "entPlay": {"es": "Reproducir", "en": "Play", "fr": "Lire", "de": "Abspielen", "it": "Riproduci", "nl": "Afspelen", "zh": "播放", "zht": "播放", "bg": "Пусни", "pl": "Odtwórz", "ro": "Redați"},
    "entEnPausa": {"es": "En pausa", "en": "Paused", "fr": "En pause", "de": "Angehalten", "it": "In pausa", "nl": "Gepauzeerd", "zh": "已暂停", "zht": "已暫停", "bg": "На пауза", "pl": "Wstrzymano", "ro": "În pauză"},
    "entMover": {"es": "Mover el ejercicio a mano", "en": "Move through the exercise by hand", "fr": "Faire défiler l’exercice à la main", "de": "Übung von Hand durchgehen", "it": "Scorrere l’esercizio a mano", "nl": "Met de hand door de oefening gaan", "zh": "手动拖动，查看动作", "zht": "手動拖曳，查看動作", "bg": "Преминаване през упражнението с ръка", "pl": "Ręczne przewijanie ćwiczenia", "ro": "Parcurgerea manuală a exercițiului"},
    "entLupa": {"es": "Ver de cerca", "en": "Close-up", "fr": "Voir de près", "de": "Aus der Nähe ansehen", "it": "Vedere da vicino", "nl": "Van dichtbij bekijken", "zh": "放大查看", "zht": "放大查看", "bg": "Поглед отблизо", "pl": "Zbliżenie", "ro": "Vedere de aproape"},
    "entPausa": {"es": "Pausa", "en": "Pause", "fr": "Pause", "de": "Pause", "it": "Pausa", "nl": "Pauze", "zh": "暂停", "zht": "暫停", "bg": "Пауза", "pl": "Pauza", "ro": "Pauză"},
    "entAnt": {"es": "Paso anterior", "en": "Previous step", "fr": "Étape précédente", "de": "Vorheriger Schritt", "it": "Passo precedente", "nl": "Vorige stap", "zh": "上一步", "zht": "上一步", "bg": "Предишна стъпка", "pl": "Poprzedni krok", "ro": "Pasul anterior"},
    "entSig": {"es": "Paso siguiente", "en": "Next step", "fr": "Étape suivante", "de": "Nächster Schritt", "it": "Passo successivo", "nl": "Volgende stap", "zh": "下一步", "zht": "下一步", "bg": "Следваща стъпка", "pl": "Następny krok", "ro": "Pasul următor"},
    "entLento": {"es": "A cámara lenta", "en": "Slow motion", "fr": "Au ralenti", "de": "Zeitlupe", "it": "Al rallentatore", "nl": "Vertraagd", "zh": "慢动作", "zht": "慢動作", "bg": "Забавен каданс", "pl": "Zwolnione tempo", "ro": "Cu încetinitorul"},
    "entGirar": {"es": "Girar", "en": "Turn", "fr": "Tourner", "de": "Drehen", "it": "Gira", "nl": "Draaien", "zh": "转身", "zht": "轉身", "bg": "Завърти", "pl": "Obróć", "ro": "Întoarceți"},
    "entVozOn": {"es": "Escuchar a Jérôme", "en": "Listen to Jérôme", "fr": "Écouter Jérôme", "de": "Jérôme zuhören", "it": "Ascoltare Jérôme", "nl": "Naar Jérôme luisteren", "zh": "听热罗姆讲解", "zht": "聽熱羅姆講解", "bg": "Гласът на Жером", "pl": "Głos Jérôme’a", "ro": "Ascultați-l pe Jérôme"},
    "entVozOff": {"es": "Parar la voz", "en": "Stop the voice", "fr": "Arrêter la voix", "de": "Stimme anhalten", "it": "Fermare la voce", "nl": "Stem stoppen", "zh": "停止朗读", "zht": "停止朗讀", "bg": "Спиране на гласа", "pl": "Zatrzymanie głosu", "ro": "Opriți vocea"},
    "entOtraVez": {"es": "Ver otra vez", "en": "Watch again", "fr": "Revoir", "de": "Noch einmal ansehen", "it": "Rivedi", "nl": "Opnieuw bekijken", "zh": "再看一遍", "zht": "再看一遍", "bg": "Гледай отново", "pl": "Obejrzyj ponownie", "ro": "Vedeți din nou"},
    "entConsejo": {"es": "Un consejo", "en": "A tip", "fr": "Un conseil", "de": "Ein Tipp", "it": "Un consiglio", "nl": "Een tip", "zh": "小贴士", "zht": "小提醒", "bg": "Един съвет", "pl": "Wskazówka", "ro": "Un sfat"},
    "entTurno": {"es": "¡Su turno!", "en": "Your turn!", "fr": "À vous !", "de": "Jetzt sind Sie dran!", "it": "Tocca a Lei!", "nl": "Nu u!", "zh": "轮到您了！", "zht": "輪到您了！", "bg": "Ваш ред е!", "pl": "Pora spróbować!", "ro": "E rândul dumneavoastră!"},
    "entTrabaja": {"es": "Trabaja", "en": "Works", "fr": "Travaille", "de": "Trainiert", "it": "Allena", "nl": "Traint", "zh": "锻炼部位", "zht": "鍛鍊部位", "bg": "Натоварва", "pl": "Pracują", "ro": "Mușchi lucrați"},
    "entFin1": {"es": "Yo ya he hecho las mías. Bueno, casi.", "en": "I’ve already done mine. Well, nearly.", "fr": "Moi, j’ai déjà fait les miennes. Enfin, presque.", "de": "Ich habe meine schon gemacht. Na ja, fast.", "it": "Io le mie le ho già fatte. Beh, quasi.", "nl": "Ik heb de mijne al gedaan. Nou ja, bijna.", "zh": "我的已经做完了。嗯，差不多吧。", "zht": "我的已經做完了。嗯，差不多吧。", "bg": "Аз моите вече ги направих. Е, почти.", "pl": "Ja swoje już zrobiłem. No, prawie.", "ro": "Eu le-am făcut deja pe ale mele. Ei, aproape."},
    "entFin2": {"es": "Hoy lo enseño yo. Mañana me lo enseña usted.", "en": "Today I’m showing you. Tomorrow you can show me.", "fr": "Aujourd’hui, c’est moi qui montre. Demain, ce sera vous.", "de": "Heute zeige ich es. Morgen zeigen Sie es mir.", "it": "Oggi lo mostro io. Domani me lo mostra Lei.", "nl": "Vandaag doe ik het voor. Morgen doet u het voor.", "zh": "今天我示范，明天换您教我。", "zht": "今天我示範，明天換您教我。", "bg": "Днес показвам аз. Утре ще ми покажете вие.", "pl": "Dziś pokazuję ja. Jutro może być odwrotnie.", "ro": "Azi vă arăt eu. Mâine îmi arătați dumneavoastră."},
    "entFin3": {"es": "Con calma: la isla no se va a ninguna parte.", "en": "Take your time: the island isn’t going anywhere.", "fr": "Prenez votre temps : l’île ne va nulle part.", "de": "Ganz in Ruhe: Die Insel läuft nicht weg.", "it": "Con calma: l’isola non va da nessuna parte.", "nl": "Rustig aan: het eiland loopt niet weg.", "zh": "慢慢来，岛又不会跑。", "zht": "慢慢來，島又不會跑。", "bg": "Спокойно: островът няма да избяга.", "pl": "Spokojnie: wyspa nigdzie nie ucieknie.", "ro": "Cu calm: insula nu pleacă nicăieri."},
    "entFin4": {"es": "Yo me quedo aquí, por si quiere verlo otra vez.", "en": "I’ll stay right here in case you want to see it again.", "fr": "Je reste ici, au cas où vous voudriez le revoir.", "de": "Ich bleibe hier, falls Sie es noch einmal sehen möchten.", "it": "Io resto qui, nel caso volesse rivederlo.", "nl": "Ik blijf hier, voor als u het nog eens wilt zien.", "zh": "我就在这儿，您想再看一遍随时可以。", "zht": "我就在這兒，您想再看一遍隨時可以。", "bg": "Аз оставам тук, ако искате да го видите пак.", "pl": "Zostaję tutaj, gdyby trzeba było obejrzeć to jeszcze raz.", "ro": "Eu rămân aici, dacă doriți să-l mai vedeți o dată."},
    "entFin5": {"es": "A mí también me costó la primera.", "en": "The first one was hard for me too.", "fr": "Moi aussi, la première m’a coûté.", "de": "Die erste ist mir auch schwergefallen.", "it": "Anche a me la prima è costata.", "nl": "De eerste kostte mij ook moeite.", "zh": "第一个，我当初也觉得难。", "zht": "第一個，我當初也覺得難。", "bg": "И на мен първото ми беше трудно.", "pl": "Mnie pierwsze też przyszło z trudem.", "ro": "Și mie mi-a fost greu la prima."},
    "entCrono": {"es": "Cronómetro", "en": "Timer", "fr": "Chronomètre", "de": "Stoppuhr", "it": "Cronometro", "nl": "Stopwatch", "zh": "计时器", "zht": "計時器", "bg": "Хронометър", "pl": "Stoper", "ro": "Cronometru"},
    "entSeg": {"es": "{n} s", "en": "{n} s", "fr": "{n} s", "de": "{n} s", "it": "{n} s", "nl": "{n} s", "zh": "{n}秒", "zht": "{n}秒", "bg": "{n} с", "pl": "{n} s", "ro": "{n} s"},
    "entPrepare": {"es": "Prepárese", "en": "Get ready", "fr": "Préparez-vous", "de": "Machen Sie sich bereit", "it": "Prepararsi", "nl": "Maak u klaar", "zh": "请准备", "zht": "請準備", "bg": "Пригответе се", "pl": "Przygotować się", "ro": "Pregătiți-vă"},
    "entOtroLado": {"es": "El otro lado", "en": "Other side", "fr": "L’autre côté", "de": "Die andere Seite", "it": "L’altro lato", "nl": "De andere kant", "zh": "换另一侧", "zht": "換邊", "bg": "Другата страна", "pl": "Druga strona", "ro": "Cealaltă parte"},
    "entOtraPos": {"es": "La otra posición", "en": "Other position", "fr": "L’autre position", "de": "Die andere Position", "it": "L’altra posizione", "nl": "De andere houding", "zh": "换另一个姿势", "zht": "換另一個姿勢", "bg": "Другата позиция", "pl": "Druga pozycja", "ro": "Cealaltă poziție"},
    "entHecho": {"es": "¡Hecho!", "en": "Done!", "fr": "C’est fait !", "de": "Geschafft!", "it": "Fatto!", "nl": "Klaar!", "zh": "完成！", "zht": "完成！", "bg": "Готово!", "pl": "Gotowe!", "ro": "Gata!"},
    "entTerminar": {"es": "Terminar", "en": "Finish", "fr": "Terminer", "de": "Beenden", "it": "Termina", "nl": "Stoppen", "zh": "结束", "zht": "結束", "bg": "Край", "pl": "Zakończ", "ro": "Terminați"},
    "entRepetir": {"es": "Repetir", "en": "Again", "fr": "Recommencer", "de": "Noch einmal", "it": "Ripeti", "nl": "Opnieuw", "zh": "再来一次", "zht": "再來一次", "bg": "Отново", "pl": "Jeszcze raz", "ro": "Încă o dată"},
    "entFin6": {"es": "Sin prisa. Yo no tengo otra cosa que hacer.", "en": "No rush. I’ve got nothing else on.", "fr": "Rien ne presse. Je n’ai rien d’autre à faire.", "de": "Keine Eile. Ich habe sonst nichts vor.", "it": "Senza fretta. Io non ho altro da fare.", "nl": "Geen haast. Ik heb toch niets anders te doen.", "zh": "不着急，我也没别的事。", "zht": "不急，我也沒別的事。", "bg": "Без бързане. Аз нямам друга работа.", "pl": "Bez pośpiechu. I tak nie mam nic innego do roboty.", "ro": "Fără grabă. Eu n-am altceva de făcut."}
  };
  var N_FIN = 6;
  /* SIN-TRADUCIR: VOZ_LOCALE — esto no son textos, son los códigos de idioma que espera speechSynthesis (como
     TTS_LOCALE en el tour): «bg-BG» se escribe así o no hay voz. */
  var VOZ_LOCALE = { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', nl: 'nl-NL', zh: 'zh-CN', zht: 'zh-TW', bg: 'bg-BG', pl: 'pl-PL', ro: 'ro-RO' };

  var CSS_V = [
'.tgv { --tv-tinta: var(--tinta, #12233A); --tv-tinta2: var(--tinta-2, #51627A); --tv-fondo: var(--fondo, #EEF3F8); --tv-tarjeta: var(--tarjeta, #FFFFFF); --tv-linea: var(--linea, #D5DFEA); --tv-oro: var(--oro, #8A6A12); --tv-orov: var(--oro-vivo, #D4AF37);',
'  --tv-titulo: var(--font-display, "Cormorant Garamond", Georgia, serif); --tv-texto: var(--font-body, "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif);',
'  display: grid; gap: 10px; min-width: 0; font: 400 15px/1.5 var(--tv-texto); color: var(--tv-tinta); -webkit-tap-highlight-color: transparent; }',
'.tgv *, .tgv *::before, .tgv *::after { box-sizing: border-box; }',
'.tgv[data-tema="noche"] { --tv-tinta: var(--tinta, #F0ECE4); --tv-tinta2: var(--tinta-2, #A8B3C4); --tv-fondo: var(--fondo, #0F1117); --tv-tarjeta: var(--tarjeta, #1B2330); --tv-linea: var(--linea, #2D3A4A); --tv-oro: var(--oro, #F5C76B); }',
'.tgv-escena { position: relative; border-radius: 22px; overflow: hidden; background: #8FA8E6; aspect-ratio: 400 / 460; isolation: isolate; touch-action: manipulation; -webkit-user-select: none; user-select: none; }',
'.tgv-escena .tge-svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }',
'.tgv-escena .tgv-lienzo { position: absolute; display: block; pointer-events: none; }',
'.tgv-sombra-alta { position: absolute; left: 0; right: 0; top: 0; height: 86px; background: linear-gradient(180deg, rgba(10,16,32,.42), rgba(10,16,32,0)); pointer-events: none; z-index: 2; }',
/* la barra de tramos, como las historias */
'.tgv-barras { position: absolute; z-index: 4; left: 12px; right: 12px; top: 11px; display: flex; gap: 4px; pointer-events: none; }',
'.tgv-barras i { flex: 1 1 0; height: 3.5px; border-radius: 3px; background: rgba(255,255,255,.38); overflow: hidden; }',
'.tgv-barras i.corto { flex: 0.45 1 0; }',
'.tgv-barras b { display: block; height: 100%; width: 0; border-radius: 3px; background: #fff; }',
'.tgv-barras i.hecho b { width: 100%; }',
'.tgv-cab { position: absolute; z-index: 4; left: 12px; right: 12px; top: 24px; display: flex; align-items: center; gap: 8px; pointer-events: none; }',
'.tgv-chip { display: inline-flex; align-items: center; gap: 6px; min-height: 28px; padding: 3px 11px; border-radius: 999px; background: rgba(13,20,36,.55); color: #fff; font-size: 12.5px; font-weight: 600; letter-spacing: .1px; -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }',
'.tgv-chip svg { width: 14px; height: 14px; flex: none; }',
'.tgv-hueco { flex: 1; }',
'.tgv-rep { min-width: 28px; justify-content: center; font-variant-numeric: tabular-nums; }',
'.tgv-chip[hidden], .tgv[data-estado="pausa"] .tgv-rep { display: none; }',
/* (nota 173) el cronómetro de lo que se mantiene: los segundos, en grande (se miran desde el suelo, a un par de metros) */
'.tgv-crono { min-width: 76px; min-height: 52px; padding: 4px 14px; border-radius: 18px; justify-content: center; font-size: 28px; font-weight: 700; letter-spacing: 0; font-variant-numeric: tabular-nums; transition: opacity .2s ease; }',
'.tgv-crono.ya { background: linear-gradient(180deg, #f6d268, #D4AF37); color: #171106; }',
'.tgv-crono[hidden] { display: none; }',
'.tgv-cab.con-crono { align-items: flex-start; }',
/* la cabecera y el cierre: el título, en grande */
'.tgv-titulo { position: absolute; z-index: 3; left: 16px; right: 16px; bottom: 16px; display: grid; gap: 4px; pointer-events: none; opacity: 0; transform: translateY(10px); transition: opacity .35s ease, transform .45s cubic-bezier(.2,.9,.3,1); }',
'.tgv-titulo.ve { opacity: 1; transform: none; }',
'.tgv-titulo::before { content: ""; position: absolute; left: -16px; right: -16px; bottom: -16px; top: -46px; background: linear-gradient(180deg, rgba(10,16,32,0), rgba(10,16,32,.74)); z-index: -1; }',
'.tgv-kicker { font-size: 12px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: #F5C76B; }',
'.tgv-nombre { margin: 0; font: 600 30px/1.02 var(--tv-titulo); color: #fff; text-wrap: balance; overflow-wrap: anywhere; }',
'.tgv-etiquetas { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 2px; }',
'.tgv-etiquetas span { padding: 2px 9px; border-radius: 999px; border: 1px solid rgba(255,255,255,.5); color: #fff; font-size: 12px; }',
/* la leyenda de músculos: en su fila, debajo del vídeo (dentro del dibujo tapaba a Jérôme: los pies, las manos…).
   En una pantalla baja (un móvil pequeño, o tumbado) pasa detrás de la tarjeta del paso, más abajo: al pulsar «Ver el
   vídeo» ya no cabía todo, y con tres líneas de píldoras el texto del paso se quedaba fuera de la vista (16-11-2026) */
'.tgv-musc { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 6px; min-width: 0; min-height: 23px; margin: -2px 2px; transition: opacity .3s ease; }',
'.tgv-musc span { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; padding: 1px 10px 1px 8px; border-radius: 999px; border: 1px solid var(--tv-linea); background: var(--tv-fondo); color: var(--tv-tinta); font-size: 11.5px; font-weight: 600; line-height: 1.6; overflow-wrap: anywhere; }',
'.tgv-musc i { width: 9px; height: 9px; border-radius: 50%; flex: none; background: #FFD24A; box-shadow: 0 0 0 2px rgba(255,150,60,.75); }',
'.tgv-musc .sec i { background: #EE5F7E; box-shadow: none; }',
'.tgv-oculto { opacity: 0 !important; }',
/* las zonas de toque: atrás, pausa, adelante */
'.tgv-zona { position: absolute; z-index: 1; top: 0; bottom: 0; border: 0; padding: 0; margin: 0; background: transparent; cursor: pointer; }',
'.tgv-zona.izq { left: 0; width: 28%; } .tgv-zona.cen { left: 28%; width: 44%; } .tgv-zona.der { right: 0; width: 28%; }',
'.tgv-zona:focus-visible { outline: 3px solid #F5C76B; outline-offset: -6px; border-radius: 22px; }',
/* el botón grande: al empezar y al acabar. En pausa no (nota 168): caía justo encima del cuerpo, que es lo que se está mirando; se reanuda
   con el botón dorado de abajo o tocando el dibujo, y arriba pone «En pausa». Al empezar, en el hueco que deja el título (--gy y --gd salen
   de colocar(): en un móvil estrecho, con un nombre de tres líneas, le caía encima). Al acabar, abajo a la derecha: en el centro le tapaba la
   boca a Jérôme en los tres cierres; el título le deja su sitio */
'.tgv-gran { position: absolute; z-index: 5; left: 50%; top: var(--gy, 50%); width: var(--gd, 76px); height: var(--gd, 76px); margin: calc(var(--gd, 76px) / -2) 0 0 calc(var(--gd, 76px) / -2); padding: 0; border-radius: 50%; border: 0; background: linear-gradient(180deg, #f6d268, #D4AF37); color: #171106; display: grid; place-items: center; box-shadow: 0 10px 28px rgba(10,16,32,.4); cursor: pointer; transition: transform .2s ease, opacity .2s ease; }',
'.tgv-gran svg { width: 45%; height: 45%; }',
'.tgv[data-estado="fin"] .tgv-gran { left: auto; right: 12px; top: auto; bottom: 12px; width: 60px; height: 60px; margin: 0; }',
'.tgv-titulo.cierre .tgv-nombre, .tgv-titulo.cierre .tgv-etiquetas { padding-right: 64px; }',
'.tgv-titulo.cierre .tgv-kicker { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }',
/* (sin el sitio y el nivel, «¡Su turno!» queda a la altura del botón, y el nombre del ejercicio, siempre por encima de él) */
'.tgv-titulo.justo .tgv-etiquetas { display: none; } .tgv-titulo.cierre.justo .tgv-nombre { display: flex; align-items: center; min-height: 58px; }',
'.tgv-gran:active { transform: scale(.94); }',
'.tgv-gran[hidden] { display: none; }',
/* (nota 170) en pausa dentro de un paso, el dibujo queda libre: el botón grande solo sale en la portada y al acabar */
'.tgv-libre .tgv-gran { display: none; }',
/* en pausa: la lupa, y la barra con la que se lleva a Jérôme por el movimiento (en el hueco que el encuadre deja por abajo) */
'.tgv-lupa { position: absolute; z-index: 4; right: 10px; top: 58px; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: rgba(13,20,36,.55); color: #fff; display: grid; place-items: center; cursor: pointer; -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); transition: background .15s ease, color .15s ease; }',
'.tgv-lupa svg { width: 22px; height: 22px; }',
'.tgv-lupa[aria-pressed="true"] { background: #F5C76B; color: #171106; }',
'.tgv-lupa[aria-pressed="true"] .tgv-mas, .tgv-lupa[hidden], .tgv-desliza[hidden] { display: none; }',
'.tgv-desliza { position: absolute; z-index: 4; left: 8px; right: 8px; bottom: 0; height: 44px; cursor: ew-resize; touch-action: pan-y; --p: 0; }',
'.tgv-desliza input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; pointer-events: none; }',
'.tgv-pista { position: absolute; left: 6px; right: 6px; bottom: 13px; height: 10px; border-radius: 5px; background: rgba(13,20,36,.6); overflow: hidden; pointer-events: none; }',
'.tgv-pista::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: calc(16px + (100% - 32px) * var(--p)); background: #D4AF37; }',
'.tgv-pomo { position: absolute; left: calc(6px + (100% - 40px) * var(--p)); bottom: 4px; width: 28px; height: 28px; border-radius: 50%; background: linear-gradient(180deg, #f6d268, #D4AF37); color: #171106; display: grid; place-items: center; box-shadow: 0 3px 10px rgba(10,16,32,.45); pointer-events: none; }',
'.tgv-pomo svg { width: 18px; height: 18px; }',
'.tgv-desliza input:focus-visible ~ .tgv-pomo, .tgv-lupa:focus-visible { outline: 3px solid #fff; outline-offset: 2px; box-shadow: 0 0 0 5px rgba(13,20,36,.8); }',
/* el corte entre dos planos: una cortinilla dorada que cruza */
'.tgv-corte { position: absolute; z-index: 6; inset: -4px -30%; background: linear-gradient(100deg, rgba(212,175,55,0) 0%, #D4AF37 22%, #F5C76B 50%, #D4AF37 78%, rgba(212,175,55,0) 100%); transform: translateX(-120%) skewX(-12deg); pointer-events: none; will-change: transform; }',
/* debajo: el paso y los mandos */
'.tgv-pie { display: grid; gap: 10px; min-width: 0; }',
'.tgv-paso { display: grid; grid-template-columns: 34px minmax(0, 1fr); gap: 10px; align-items: start; align-content: start; min-height: 96px; padding: 12px 14px; border-radius: 18px; background: var(--tv-fondo); }',
'.tgv-paso-n { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: linear-gradient(180deg, #f6d268, #D4AF37); color: #171106; font-weight: 700; font-size: 15px; font-variant-numeric: tabular-nums; }',
'.tgv-paso-n svg { width: 17px; height: 17px; }',
'.tgv-paso-t { margin: 0; font-size: 15.5px; line-height: 1.45; color: var(--tv-tinta); overflow-wrap: anywhere; }',
'.tgv-paso-t b { display: block; font: 600 22px/1.1 var(--tv-titulo); margin-bottom: 2px; }',
'.tgv-paso-t .tgv-pal { opacity: 0; transition: opacity .22s ease; }',
'.tgv-paso-t .tgv-pal.ve { opacity: 1; }',
'.tgv-paso-t em { font-style: italic; color: var(--tv-oro); }',
'.tgv-practica { grid-column: 2; justify-self: start; max-width: 100%; min-height: 42px; padding: 6px 16px 6px 12px; border-radius: 14px; border: 0; background: linear-gradient(180deg, #f6d268, #D4AF37); color: #171106; display: inline-flex; align-items: center; gap: 8px; font: 700 14.5px/1.15 var(--tv-texto); text-align: left; cursor: pointer; }',
'.tgv-practica[hidden] { display: none; }',
'.tgv-practica svg { width: 19px; height: 19px; flex: none; }',
'.tgv-practica.otro { padding-left: 16px; background: var(--tv-tarjeta); color: var(--tv-tinta); border: 1.5px solid var(--tv-linea); }',
'.tgv-practica:active { transform: scale(.97); }',
'.tgv-practica:focus-visible { outline: 3px solid var(--tv-orov); outline-offset: 2px; }',
'.tgv-mandos { display: flex; align-items: center; gap: 7px; min-width: 0; }',
'.tgv-btn { position: relative; flex: 0 1 46px; min-width: 34px; width: 46px; height: 46px; border-radius: 14px; border: 1.5px solid var(--tv-linea); background: var(--tv-tarjeta); color: var(--tv-tinta); display: grid; place-items: center; padding: 0; cursor: pointer; font: 700 13.5px/1 var(--tv-texto); transition: background .15s ease, border-color .15s ease, color .15s ease, transform .12s ease; }',
'.tgv-btn svg { width: 21px; height: 21px; }',
'.tgv-btn:active { transform: scale(.94); }',
'.tgv-btn:focus-visible, .tgv-gran:focus-visible { outline: 3px solid var(--tv-orov); outline-offset: 2px; }',
'.tgv-btn[aria-pressed="true"] { background: var(--tv-tinta); border-color: var(--tv-tinta); color: var(--tv-fondo); }',
'.tgv-btn.play { flex-basis: 58px; min-width: 42px; width: 58px; border: 0; background: linear-gradient(180deg, #f6d268, #D4AF37); color: #171106; }',
'.tgv-btn.ancho { width: auto; padding: 0 13px; gap: 7px; display: inline-flex; align-items: center; }',
'.tgv-btn:disabled { opacity: .38; cursor: default; }',
'.tgv-sep { flex: 1 1 0; min-width: 0; }',
'.tgv .tgv-solo-lector { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }',
'@media (max-height: 700px) { .tgv-musc { order: 1; } .tgv-mandos { order: 2; } }',
'@media (prefers-reduced-motion: reduce) { .tgv-titulo, .tgv-musc, .tgv-paso-t .tgv-pal, .tgv-btn, .tgv-gran, .tgv-lupa { transition: none; } }'
  ].join('\n');
  function ponerEstilosV() {
    if (document.getElementById('tgv-estilos')) return;
    var s = document.createElement('style'); s.id = 'tgv-estilos'; s.textContent = CSS_V;
    document.head.appendChild(s);
  }
  var ICO = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2z"/></svg>',
    pausa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.4" height="14" rx="1.3"/><rect x="13.6" y="5" width="4.4" height="14" rx="1.3"/></svg>',
    ant: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg>',
    sig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg>',
    girar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20.4 3.6v4.6h-4.6"/></svg>',
    voz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6"/><path d="M18 6.8a7.4 7.4 0 0 1 0 10.4"/></svg>',
    otra: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M3.6 3.6v4.6h4.6"/></svg>',
    lupa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.3"/><path d="M15.2 15.2L20 20M8 10.5h5"/><path class="tgv-mas" d="M10.5 8v5"/></svg>',
    lados: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.6 7.5L4 12l4.6 4.5M15.4 7.5L20 12l-4.6 4.5"/></svg>',
    bombilla: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg>',
    crono: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.6v3.9l2.6 1.7M9.6 2.8h4.8M12 2.8V6"/></svg>',
    mano: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10M10 10V4a1.5 1.5 0 0 1 3 0v6M13 10V5a1.5 1.5 0 0 1 3 0v7M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7 6 6 0 0 1-5-2.6L4 14a1.5 1.5 0 0 1 2.4-1.8L7 13"/></svg>'
  };
  /* de qué habla un paso (por sus palabras, en castellano): dónde se pone el anillo */
  var NOMBRA = [
    [/puntas? de(l| los)? pies?|\bpies?\b|pisa|planta/, ['pi', 'pd']], [/tal[oó]n(es)?/, ['tli', 'tld']], [/rodillas?/, ['ri', 'rd']], [/cadera/, ['cadera']],
    [/gl[uú]teos?/, ['gluteos']], [/abdomen|ombligo/, ['abdomen']], [/zona lumbar|espalda|columna|tronco/, ['espalda']], [/\bpecho\b/, ['pecho']],
    [/om[oó]platos?|esc[aá]pulas?|hombros?/, ['hi', 'hd']], [/codos?/, ['ci', 'cd']], [/mu[ñn]ecas?|manos?|palmas?|agarr|dedos/, ['mi', 'md']], [/cabeza|cuello|barbilla/, ['cab']]
  ];
  function nombrados(texto, cuantos) {
    var t = String(texto || '').toLowerCase(), halla = [];
    NOMBRA.forEach(function (q) { var m = q[0].exec(t); if (m) halla.push([m.index, q[1]]); });
    halla.sort(function (a, b) { return a[0] - b[0]; });
    var r = [];
    halla.slice(0, cuantos || 2).forEach(function (h) { r = r.concat(h[1]); });
    return r;
  }
  /* un paso de repetición: 'rep', o { rep: desde qué instante } */
  function esRep(a) { return a === 'rep' || !!(a && a.rep != null); }
  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }

  /* datos: { id, nombre, pasos: [texto…], pasosEs: [texto en castellano…] (para los anillos), prim: [grupos], sec: [grupos],
              nombres: { grupo: su nombre }, etiquetas: [texto…], entorno: 'gimnasio' | 'fuera' | 'calistenia', nivel: 1-3 }
     opc:   { idioma, tema: 'dia' | 'noche', tx: función que da un texto de ENT_UI (si la app tiene los suyos), alAcabar, auto } */
  /* ── qué voz ──
     La del móvil (Web Speech), como la audioguía, pero ELIGIÉNDOLA. Un iPhone enseña a las webs, lo primero de cada
     idioma, las voces «Eloquence» (Eddy, Flo, Grandma, Grandpa, Reed, Rocko, Sandy, Shelley): un sintetizador por
     reglas de hace más de veinte años (ETI-Eloquence; su empresa se vendió en 2001). Quedarse con «la primera del
     idioma» es acabar con una de esas: suena a navegador viejo. Aquí se puntúan: primero las buenas (premium,
     mejorada, Siri), luego las normales del sistema; las robóticas y las de broma, nunca. Y si el aparato no enseña
     ninguna que valga (Safari no deja ver a las webs las voces que se descargan: lo dice Apple en sus foros de
     desarrolladores, hilo 723503), no se elige: se le da el idioma y pone la suya, la que el sistema tiene para ese
     idioma. Solo voces del dispositivo: ninguna manda el texto fuera (por eso «que ponga la suya» solo vale en
     aparatos de Apple, donde todas lo son). */
  var VOZ_NO = /eloquence|\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b|\b(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph)\b|espeak/i;
  var VOZ_BUENA = [[/premium/i, 30], [/enhanced|mejorada|optimizada|améliorée|erweitert|ottimizzata|verbeterd|ulepszon|增强|優化/i, 22], [/siri/i, 18], [/natural|neural/i, 16]];
  /* Jérôme es un hombre: a igual calidad, una voz de hombre */
  var VOZ_EL = /\b(jorge|diego|carlos|juan|enrique|pablo|daniel|arthur|oliver|gordon|george|thomas|jacques|nicolas|paul|markus|yannick|viktor|martin|stefan|luca|cosimo|xander|frank|krzysztof|jacek|adam|ivan|li-mu|kangkang)\b/i;
  function notaVoz(v, quiero) {
    var uri = String(v.voiceURI || ''), todo = uri + ' ' + String(v.name || ''), lang = String(v.lang || '').replace('_', '-').toLowerCase(), n, i;
    if (v.localService === false || VOZ_NO.test(todo)) return -1;
    n = lang === quiero ? 40 : (lang.slice(0, 2) === quiero.slice(0, 2) && lang.slice(0, 2) !== 'zh') ? 10 : -1;
    if (n < 0) return -1;
    for (i = 0; i < VOZ_BUENA.length; i++) if (VOZ_BUENA[i][0].test(todo)) { n += VOZ_BUENA[i][1]; break; }
    if (i === VOZ_BUENA.length) n += /super-compact/i.test(uri) ? 0 : /compact/i.test(uri) ? 6 : 8;
    if (VOZ_EL.test(todo)) n += 3;
    return n;
  }
  function vocesDe(idioma) {
    var locale = (window.TG_VOZ && window.TG_VOZ.locale(idioma)) || VOZ_LOCALE[idioma] || 'es-ES', quiero = locale.toLowerCase(), lista = [], mejor = null, nota = -1, del = false, ag = '';
    try { lista = window.speechSynthesis.getVoices() || []; } catch (e) { lista = []; }
    for (var i = 0; i < lista.length; i++) {
      var n = notaVoz(lista[i], quiero), lg = String(lista[i].lang || '').replace('_', '-').toLowerCase();
      if (lg.slice(0, 2) === quiero.slice(0, 2)) del = true;
      if (n > nota) { nota = n; mejor = lista[i]; }
    }
    try { ag = navigator.userAgent || ''; } catch (e2) { ag = ''; }
    var apple = /iP(hone|ad|od)/.test(ag) || (/Macintosh/.test(ag) && lista.some(function (v) { return /^com\.apple\./.test(String(v.voiceURI || '')); }));
    /* «que ponga la suya»: en un aparato de Apple, si aún no hay lista o si las del idioma que enseña son las robóticas */
    return { locale: locale, voz: nota >= 0 ? mejor : null, nota: nota, sistema: !(nota >= 0) && apple && (!lista.length || del), lista: lista };
  }
  /* (nota 170) a cámara lenta el ejercicio va a la mitad, que es lo que pone su botón («½×»): iba a 0,45 */
  var LENTO = 0.5;
  /* (nota 170) lo más que se alarga un paso de repeticiones, en segundos del ejercicio: para que la repetición acabe la vuelta que
     aún no se ha visto entera (una marcha o una carrera, que no tienen pausas, solo lo de ESPERA_GESTO); y, si la vuelta queda más
     lejos, para que al menos acabe el gesto en curso */
  var ESPERA_VUELTA = 6.5, ESPERA_GESTO = 4.5;
  /* y lo que se queda después de cerrar la vuelta, para que el «× 1» del contador llegue a verse antes de la cortinilla */
  var ESPERA_CUENTA = 0.25;
  /* (nota 173) LO QUE SE MANTIENE. Un vídeo enseña el gesto; no es un cronómetro: donde la ficha dice «mantenga 30 segundos», el
     paso dura lo que se tarda en leerlo (de 4 a 10 s). Para hacerlo de verdad, esos pasos ofrecen un cronómetro aparte (practicar):
     Jérôme se queda en la postura y cuentan los segundos. Esta tabla dice qué pasos lo llevan: los que piden mantener 10 s o más
     (los de menos se cuentan como una repetición). Por ejercicio, una lista de:
       p   el paso (el primero es el 1);
       s   [mínimo, máximo], en segundos, como lo dice su texto («de 20 a 30 segundos»: [20, 30]; «unos 30»: [30, 30]);
       en  en qué postura de la secuencia del paso se mantiene; con dos, la segunda es el otro lado (o la otra posición, con
           otra: 'pos'), y el paso de una a otra lo enseña la propia secuencia. Sin «en», donde se enseña el paso en pausa (vaDe, nota 168: la postura a la que lleva).
     tools/auditar_entrenador.js coteja la tabla con los textos, en los once idiomas: que cada paso que pide mantener 10 s o más
     esté, con sus cifras, y que no haya ninguno de más */
  var PRACTICA = {
    'abrazo-espalda-alta': [{ p: 3, s: [30, 30], en: ['b'] }],
    'apoyo-una-pierna-ojos-cerrados': [{ p: 3, s: [60, 60], en: ['o', 'o2'] }],
    'empuje-isometrico-hombro-pared': [{ p: 3, s: [20, 30], en: ['b'] }],
    'equilibrio-pies-juntos-ojos-cerrados': [{ p: 2, s: [20, 30], en: ['o'] }],
    'estiramiento-aductores-escalon': [{ p: 3, s: [20, 20], en: ['b', 'bg'] }],
    'estiramiento-antebrazos-rodillas-manos-suelo': [{ p: 3, s: [20, 20] }],
    'estiramiento-banda-iliotibial-de-pie': [{ p: 3, s: [30, 30], en: ['e', 'eg'] }],
    'estiramiento-brazos-arriba-manos-entrelazadas': [{ p: 3, s: [10, 12], en: ['b'] }],
    'estiramiento-cadera-rodilla-al-lado': [{ p: 3, s: [10, 30], en: ['b', 'b2'] }],
    'estiramiento-cadera-rodillas-giro': [{ p: 3, s: [20, 20], en: ['g', 'g2'] }],
    'estiramiento-cadera-zancada-giro': [{ p: 3, s: [20, 20], en: ['g', 'g2'] }],
    'estiramiento-cobra': [{ p: 3, s: [15, 30], en: ['b'] }],
    'estiramiento-cuadriceps-de-pie': [{ p: 3, s: [20, 30], en: ['b', 'b2'] }],
    'estiramiento-cuadriceps-tumbado': [{ p: 3, s: [15, 20], en: ['b', 'b2'] }],
    'estiramiento-cuello-botella': [{ p: 3, s: [30, 30], en: ['b', 'b2'] }],
    'estiramiento-dorsal-rodillas-banco': [{ p: 4, s: [30, 45] }],
    'estiramiento-durmiente': [{ p: 3, s: [10, 10], en: ['s'] }],
    'estiramiento-espalda-manos-pared': [{ p: 3, s: [20, 20], en: ['c', 'cr'] }],
    'estiramiento-flexor-cadera-rodillas': [{ p: 4, s: [30, 45], en: ['b', 'b2'] }],
    'estiramiento-flexores-muneca': [{ p: 3, s: [30, 30] }],
    'estiramiento-gemelo-escalon': [{ p: 3, s: [15, 30], en: ['f', 'f2'] }],
    'estiramiento-gemelo-pared': [{ p: 3, s: [15, 20], en: ['b', 'b2'] }],
    'estiramiento-gluteo-tumbado': [{ p: 3, s: [15, 20], en: ['e', 'e2'] }],
    'estiramiento-hombros-pared-brazos-en-cruz': [{ p: 2, s: [10, 30], en: ['e'] }, { p: 3, s: [10, 30], en: ['i'] }],
    'estiramiento-ingle-zancada-lateral': [{ p: 3, s: [20, 30], en: ['c', 'b2'] }],
    'estiramiento-isquios-desde-cuclillas': [{ p: 3, s: [20, 20] }],
    'estiramiento-isquios-escalon': [{ p: 3, s: [20, 30], en: ['b', 'b2'] }],
    'estiramiento-isquios-sentado': [{ p: 3, s: [10, 30], en: ['e', 'e2'] }],
    'estiramiento-isquios-silla': [{ p: 3, s: [15, 15], en: ['b', 'b2'] }],
    'estiramiento-isquios-talon-pared': [{ p: 3, s: [30, 30], en: ['e', 'e2'] }],
    'estiramiento-isquios-tumbado': [{ p: 3, s: [15, 20], en: ['e', 'e2'] }],
    'estiramiento-lateral-brazos-arriba': [{ p: 3, s: [20, 30], en: ['l', 'l2'] }],
    'estiramiento-mariposa': [{ p: 3, s: [15, 20], en: ['e'] }],
    'estiramiento-nuca': [{ p: 3, s: [15, 30], en: ['c'] }],
    'estiramiento-pantorrilla-toalla': [{ p: 3, s: [20, 30], en: ['b', 'b2'] }],
    'estiramiento-pecho-manos-entrelazadas-espalda': [{ p: 3, s: [15, 15], en: ['b'] }],
    'estiramiento-soleo-escalon': [{ p: 3, s: [10, 10], en: ['b', 'b2'] }],
    'estiramiento-soleo-pared': [{ p: 3, s: [20, 30], en: ['b', 'b2'] }],
    'estiramiento-tibial-rodillas': [{ p: 3, s: [15, 30], en: ['e'] }],
    'extension-isometrica-hombro-pared': [{ p: 3, s: [20, 30], en: ['b'] }],
    'extension-tronco-de-pie': [{ p: 3, s: [15, 15], en: ['b'] }],
    'extension-y-flexion-en-plancha': [{ p: 2, s: [20, 30], en: ['s'] }, { p: 4, s: [20, 30], en: ['v'] }],
    'gato-vaca': [{ p: 2, s: [10, 15], en: ['g'] }, { p: 3, s: [10, 15], en: ['v'] }],
    'giro-cabeza-estiramiento': [{ p: 2, s: [10, 12], en: ['g', 'g2'] }],
    'guerrero-uno': [{ p: 3, s: [20, 30], en: ['g3', 'g3b'] }],
    'letras-t-l-brazos': [{ p: 3, s: [20, 20], en: ['l', 't'], otra: 'pos' }],
    'letras-y-w-candelabro': [{ p: 3, s: [20, 20], en: ['w', 'y'], otra: 'pos' }],
    'marcha-dedos-movilidad-hombros': [{ p: 2, s: [10, 10], en: ['w4'] }],
    'perro-boca-abajo': [{ p: 4, s: [10, 15] }],
    'postura-del-nino': [{ p: 3, s: [30, 60] }],
    'rodillas-al-pecho': [{ p: 3, s: [30, 30] }],
    'rotacion-hombros-tumbado': [{ p: 3, s: [15, 60], en: ['e'] }],
    'rotacion-rodillas-tumbado': [{ p: 3, s: [30, 30], en: ['b', 'b2'] }],
    'sentadilla-isometrica-pared': [{ p: 3, s: [30, 30], en: ['c'] }],
    'subir-manos-por-la-pared': [{ p: 3, s: [10, 30], en: ['w4'] }],
    'torsion-figura-cuatro-tumbado': [{ p: 3, s: [30, 60], en: ['b', 'b2'] }]
  };
  /* lo que se tarda en prepararse antes de mantener, y lo que se deja para asentarse al llegar al otro lado */
  var PREPARA = 5, ASIENTA = 3;
  /* lo que ocupa el botón del cronómetro en la tarjeta del paso, con su separación (medir) */
  var ALTO_PRACT = 52;
  /* (nota 173) el texto de un paso, palabra a palabra (en chino, letra a letra), dentro de «cont»: devuelve las palabras. Lo usan
     quien lo escribe (entrar) y quien lo mide (medir), para que midan lo mismo: con el texto de un tirón, sin sus palabras
     sueltas, las líneas se parten de otra manera y un paso podía medir una línea menos de la que luego ocupa (la tarjeta crecía
     al llegar a él y los mandos bajaban) */
  function enPalabras(cont, texto, idioma, vistas) {
    var pal = [];
    (/^zh/.test(idioma) ? texto.split('') : texto.split(/(\s+)/)).forEach(function (w) {
      if (/^\s+$/.test(w)) cont.appendChild(document.createTextNode(w));
      else if (w) { var s = el('span', vistas ? 'tgv-pal ve' : 'tgv-pal', w); cont.appendChild(s); pal.push(s); }
    });
    return pal;
  }
  function Reproductor(caja, datos, opc) {
    opc = opc || {};
    var yo = this, co = COREO[datos.id];
    this.co = co; this.datos = datos; this.opc = opc; this.idioma = opc.idioma || 'es';
    ponerEstilosV();
    var T = function (k, v) {
      var s = (opc.tx && opc.tx(k)) || (ENT_UI[k] && (ENT_UI[k][yo.idioma] || ENT_UI[k].en || ENT_UI[k].es)) || '';
      if (v) for (var n in v) s = s.split('{' + n + '}').join(v[n]);
      return s;
    };
    this.T = T;
    var raiz = el('div', 'tgv'); raiz.setAttribute('data-tema', opc.tema === 'noche' ? 'noche' : 'dia');
    this.raiz = raiz;
    var escena = el('div', 'tgv-escena'); escena.setAttribute('role', 'group'); escena.setAttribute('aria-label', T('entVideo') + ': ' + datos.nombre);
    raiz.appendChild(escena);
    this.esc = new Escenario(escena);
    /* en Samsung Internet, el dibujo en un canvas encima del SVG (85-lienzo.js): su modo oscuro no lo repinta */
    this.lienzo = EN_SAMSUNG ? lienzo(this.esc.svg, escena, 0) : null;
    this.esc.ambiente(co.ambiente || datos.entorno || 'fuera', opc.tema);
    this.dir = new Director(this.esc);
    this.dir.cargar(co);
    this.esc.fig.musculos(datos.prim, datos.sec);
    escena.appendChild(el('div', 'tgv-sombra-alta'));
    /* los tramos: la cabecera, un tramo por paso y el cierre */
    var pasos = datos.pasos || [], acc = co.pasos || [];
    this.tramos = [{ tipo: 'cabecera', dur: 3.1 }];
    pasos.forEach(function (tx, i) {
      var a = acc[i] != null ? acc[i] : (i === 0 ? (co.inicio || 'a') : 'rep');
      /* un paso dura lo que se tarda en leerlo; o lo que diga su acción (dura), si lo que hay que enseñar no cabe en ese tiempo */
      yo.tramos.push({ tipo: 'paso', i: i, texto: tx, es: (datos.pasosEs || pasos)[i], accion: a, dur: Math.max(4.4, 1.9 + tx.length * (/^zh/.test(yo.idioma) ? 0.16 : 0.058), (a && a.dura) || 0) });
    });
    this.tramos.push({ tipo: 'cierre', dur: 4.2 });
    /* (nota 173) lo que el vídeo pide mantener: de cada vez, su tramo, sus segundos, en qué postura y cómo se llama el cambio */
    this.manten = [];
    (PRACTICA[datos.id] || []).forEach(function (h) {
      var k = -1; yo.tramos.forEach(function (t, i) { if (t.tipo === 'paso' && t.i === h.p - 1) k = i; });
      if (k < 0) return;
      (h.en && h.en.length ? h.en : [null]).forEach(function (nom, j) {
        yo.manten.push({ k: k, s: h.s, en: nom, otra: j ? (h.otra === 'pos' ? 'entOtraPos' : 'entOtroLado') : (yo.manten.length ? 'entOtraPos' : null) });
      });
    });
    this.barras = el('div', 'tgv-barras');
    this.tramos.forEach(function (t) { var i = el('i', t.tipo === 'paso' ? '' : 'corto'); i.appendChild(el('b')); yo.barras.appendChild(i); t.barra = i; });
    escena.appendChild(this.barras);
    var cab = el('div', 'tgv-cab');
    this.chipPaso = el('span', 'tgv-chip'); cab.appendChild(this.chipPaso);
    cab.appendChild(el('span', 'tgv-hueco'));
    this.chipRep = el('span', 'tgv-chip tgv-rep tgv-oculto', '0'); this.chipRep.setAttribute('aria-hidden', 'true'); cab.appendChild(this.chipRep);
    this.chipPausa = el('span', 'tgv-chip'); this.chipPausa.innerHTML = ICO.pausa; this.chipPausa.appendChild(document.createTextNode(T('entEnPausa'))); this.chipPausa.hidden = true; cab.appendChild(this.chipPausa);
    this.chipCrono = el('span', 'tgv-chip tgv-crono tgv-oculto', ''); this.chipCrono.setAttribute('aria-hidden', 'true'); this.chipCrono.hidden = true; cab.appendChild(this.chipCrono);
    this.cab = cab;
    escena.appendChild(cab); this.cajaEsc = escena; this.cajaCab = cab;
    /* el título (cabecera y cierre) */
    var tit = el('div', 'tgv-titulo'); this.titulo = tit;
    this.kicker = el('span', 'tgv-kicker', T('entCon')); tit.appendChild(this.kicker);
    this.nombre = el('p', 'tgv-nombre', datos.nombre); tit.appendChild(this.nombre);
    var etq = el('div', 'tgv-etiquetas'); (datos.etiquetas || []).forEach(function (e) { etq.appendChild(el('span', '', e)); }); tit.appendChild(etq);
    escena.appendChild(tit);
    /* la leyenda de músculos (se cuelga más abajo, en el pie: aparece y desaparece sin que nada se mueva de sitio) */
    var mus = el('div', 'tgv-musc tgv-oculto'); this.musc = mus;
    var nomb = datos.nombres || {};
    (datos.prim || []).forEach(function (g) { var s = el('span'); s.appendChild(el('i')); s.appendChild(document.createTextNode(nomb[g] || g)); mus.appendChild(s); });
    var secs = datos.sec || [], cabenSec = Math.max(1, 4 - (datos.prim || []).length);
    if (secs.length > cabenSec) cabenSec = Math.max(1, cabenSec - 1);
    secs.slice(0, cabenSec).forEach(function (g) { var s = el('span', 'sec'); s.appendChild(el('i')); s.appendChild(document.createTextNode(nomb[g] || g)); mus.appendChild(s); });
    if (secs.length > cabenSec) { var mas2 = el('span', 'sec'); mas2.appendChild(el('i')); mas2.appendChild(document.createTextNode('+' + (secs.length - cabenSec))); mas2.title = secs.slice(cabenSec).map(function (g) { return nomb[g] || g; }).join(', '); mus.appendChild(mas2); }
    /* las zonas de toque */
    var zona = function (cls, rot, f) { var b = el('button', 'tgv-zona ' + cls); b.type = 'button'; b.setAttribute('aria-label', rot); b.addEventListener('click', f); escena.appendChild(b); return b; };
    zona('izq', T('entAnt'), function () { yo.irA(yo.n - 1); });
    this.zCen = zona('cen', T('entPlay'), function () { yo.alternar(); });
    zona('der', T('entSig'), function () { yo.irA(yo.n + 1); });
    this.gran = el('button', 'tgv-gran'); this.gran.type = 'button'; this.gran.innerHTML = ICO.play; this.gran.setAttribute('aria-label', T('entPlay'));
    this.gran.addEventListener('click', function () { if (yo.fin) yo.irA(0); yo.reproducir(); });
    escena.appendChild(this.gran);
    /* en pausa: la lupa y la barra del movimiento */
    this.bLupa = el('button', 'tgv-lupa'); this.bLupa.type = 'button'; this.bLupa.innerHTML = ICO.lupa; this.bLupa.setAttribute('aria-label', T('entLupa')); this.bLupa.title = T('entLupa'); this.bLupa.hidden = true;
    this.bLupa.addEventListener('click', function () { yo.deCerca(!yo.dir.lupa); });
    escena.appendChild(this.bLupa);
    this.montarBarra(escena);
    this.corte = el('div', 'tgv-corte'); escena.appendChild(this.corte);
    /* debajo: la leyenda de músculos (en su fila: ya no va sobre el dibujo), el paso y los mandos; en una pantalla baja,
       el paso, la leyenda y los mandos (el orden lo cambia la hoja de estilo, no esto) */
    var pie = el('div', 'tgv-pie');
    pie.appendChild(mus);
    var paso = el('div', 'tgv-paso'); paso.setAttribute('aria-live', 'polite');
    this.pasoN = el('span', 'tgv-paso-n'); this.pasoT = el('p', 'tgv-paso-t');
    this.pasoL = el('span', 'tgv-solo-lector');       /* el paso entero, de una vez, para los lectores de pantalla */
    paso.appendChild(this.pasoN); paso.appendChild(this.pasoT); paso.appendChild(this.pasoL);
    this.pasoT.setAttribute('aria-hidden', 'true');
    /* (nota 173) el botón del cronómetro: en la tarjeta, bajo el texto del paso que pide mantener y bajo el del cierre («¡Su turno!»).
       Lo que cambia en él no lo lee el lector de pantalla por su cuenta (va dentro de la tarjeta, que sí avisa de sus cambios) */
    this.bPract = el('button', 'tgv-practica'); this.bPract.type = 'button'; this.bPract.hidden = true; this.bPract.setAttribute('aria-live', 'off');
    this.bPract.addEventListener('click', function () {
      var P = yo.pract;
      if (!P) yo.practicar(yo.mantenDe(yo.n));
      else if (P.fase === 'hecho') yo.practicar(P.de);
      else if (P.i < yo.manten.length - 1) yo.alOtroLado();
      else yo.acabaPract();
    });
    paso.appendChild(this.bPract);
    pie.appendChild(paso);
    var mandos = el('div', 'tgv-mandos');
    var boton = function (cls, ico, rot, f, txt) {
      var b = el('button', 'tgv-btn ' + cls); b.type = 'button'; b.innerHTML = ico || ''; if (txt) b.appendChild(el('span', '', txt));
      b.setAttribute('aria-label', rot); b.title = rot; b.addEventListener('click', f); mandos.appendChild(b); return b;
    };
    this.bAnt = boton('', ICO.ant, T('entAnt'), function () { yo.irA(yo.n - 1); });
    this.bPlay = boton('play', ICO.play, T('entPlay'), function () { if (yo.fin) yo.irA(0); yo.alternar(); });
    this.bSig = boton('', ICO.sig, T('entSig'), function () { yo.irA(yo.n + 1); });
    mandos.appendChild(el('span', 'tgv-sep'));
    this.bLento = boton('', '', T('entLento'), function () { yo.lento = !yo.lento; if (!yo.pract) yo.dir.vel = yo.lento ? LENTO : 1; yo.bLento.setAttribute('aria-pressed', yo.lento ? 'true' : 'false'); }, '½×');
    this.bLento.setAttribute('aria-pressed', 'false');
    this.bGirar = boton('', ICO.girar, T('entGirar'), function () { yo.dir.girar(); if (!yo.suena) yo.asentar(); });
    this.bVoz = boton('', ICO.voz, T('entVozOn'), function () { yo.voz(!yo.conVoz); });
    this.bVoz.setAttribute('aria-pressed', 'false');
    if (!this.hayVoz()) this.bVoz.hidden = true;
    /* las voces llegan tarde en algunos navegadores: cuando lleguen, se vuelve a mirar si hay alguna que valga */
    try { if (window.speechSynthesis && window.speechSynthesis.addEventListener) { this._voces = function () { yo.bVoz.hidden = !yo.hayVoz(); if (yo.bVoz.hidden && yo.conVoz) yo.voz(false); }; window.speechSynthesis.addEventListener('voiceschanged', this._voces); } } catch (e) {}
    pie.appendChild(mandos);
    raiz.appendChild(pie);
    caja.appendChild(raiz);

    this.cajaPaso = paso;
    this.n = 0; this.tt = 0; this.tm = 0; this.suena = false; this.fin = false; this.lento = false; this.conVoz = false; this.antes = 0; this.raf = 0;
    this.rafCam = 0; this.posado = false;
    this.dir.alRepetir = function (r) { yo.chipRep.textContent = '\u00d7 ' + r; yo.chipRep.classList.toggle('tgv-oculto', !yo.repVisible); };
    this.dir.aBusto(true);
    this.entrar(0, true);
    this.dir.cuadro(0.016, true);
    this.quieto = quieto();
    this._cuadro = function (ahora) { yo.cuadro(ahora); };
    /* solo corre mientras se ve */
    if ('IntersectionObserver' in window) {
      this.io = new IntersectionObserver(function (es) { yo.visible = es[0].isIntersecting; if (yo.visible) yo.medir(); else if (yo.suena) yo.pausar(); });
      this.io.observe(escena);
    }
    this.visible = true;
    /* y al bloquear el móvil o cambiar de aplicación, se para (nota 168): el dibujo se quedaba quieto solo, pero la voz del sistema se corta
       sin avisar, y el vídeo se pasaba hasta 22 s en el mismo paso esperando a que acabara */
    this._tapa = function () { if (document.hidden) yo.pausar(); };
    document.addEventListener('visibilitychange', this._tapa);
    this.medir();
    this._medir = function () { yo.medir(); };
    window.addEventListener('resize', this._medir);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { yo.anchoMedido = 0; yo.medir(); });
    if (opc.auto) this.reproducir();
  }
  /* mide el paso más largo y deja ese alto fijo (si aún no se ve, lo intenta al reproducir) */
  Reproductor.prototype.medir = function () {
    var c = this.cajaPaso, t = this.pasoT, ancho = t.clientWidth, max = 0, yo = this;
    if (!ancho) return;
    this.colocar();
    if (this.anchoMedido === ancho) return;
    var p = document.createElement('p'); p.className = 'tgv-paso-t'; p.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:' + ancho + 'px';
    c.style.position = 'relative'; c.appendChild(p);
    this.tramos.forEach(function (q, k) {
      /* (nota 173) también la portada y el cierre, que no se medían: con pasos de una línea la tarjeta crecía al llegar al cierre
         (el título y su frase) y los mandos bajaban, hasta 24 px. Y donde sale el botón del cronómetro (el paso que pide mantener,
         con su título mientras se practica, y el cierre), con él */
      var conBoton = yo.manten.length && (q.tipo === 'cierre' || yo.manten.some(function (h) { return h.k === k; })), em, et;
      p.textContent = '';
      if (q.tipo === 'cabecera') { p.appendChild(el('b', '', yo.datos.nombre)); et = (yo.datos.etiquetas || []).join(' \u00b7 '); if (et) p.appendChild(document.createTextNode(et)); }
      else if (q.tipo === 'cierre') { p.appendChild(el('b', '', yo.T('entTurno'))); em = el('em'); enPalabras(em, yo.T('entFin' + (1 + (yo.hash() % N_FIN))), yo.idioma); p.appendChild(em); }
      else { if (q.accion === 'nota') p.appendChild(el('b', '', yo.T('entConsejo'))); else if (conBoton) p.appendChild(el('b', '', yo.T('entPrepare'))); enPalabras(p, q.texto, yo.idioma); }
      max = Math.max(max, p.offsetHeight + (conBoton ? ALTO_PRACT : 0));
    });
    c.removeChild(p);
    if (max) { c.style.minHeight = Math.ceil(max + 26) + 'px'; this.anchoMedido = ancho; }
  };
  /* el título y el botón de empezar, cada uno en su hueco (nota 168). El título, por debajo de la barbilla: con un nombre largo, en un móvil
     estrecho, se subía encima de la cara; ahora baja de letra lo justo y, si ni así cabe, se quedan fuera el sitio, el nivel y el material, que
     ya van en la ficha, encima del vídeo (en el cierre, donde ya salieron al empezar, eso va antes que bajar de letra). El botón, entre la
     cabecera y el título: en el centro si cabe; si no, más arriba y algo más pequeño (nunca menos de 44) */
  Reproductor.prototype.colocar = function () {
    var alto = this.cajaEsc.clientHeight, fin = this.tramos[this.n].tipo === 'cierre', tit = this.titulo, nom = this.nombre;
    if (!alto || (this.n && !fin)) return;
    var cabe = function () { return tit.offsetTop >= alto * 0.57; };
    var letra = function () { nom.style.fontSize = ''; [27, 24, 22].forEach(function (px) { if (!cabe()) nom.style.fontSize = px + 'px'; }); };
    nom.style.fontSize = ''; tit.classList.remove('justo');
    if (!fin) letra();
    if (!cabe()) { tit.classList.add('justo'); letra(); }
    if (this.n) return;
    var techo = this.cajaCab.offsetTop + this.cajaCab.offsetHeight + 6, suelo = tit.offsetTop - 8, d = entre(suelo - techo, 44, 76);
    this.gran.style.setProperty('--gd', d + 'px');
    this.gran.style.setProperty('--gy', Math.max(techo + d / 2, Math.min(alto / 2, suelo - d / 2)).toFixed(1) + 'px');
  };
  Reproductor.prototype.hayVoz = function () {
    try {
      if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance !== 'function') return false;
      var v = vocesDe(this.idioma);
      /* si el navegador aún no ha dicho qué voces tiene, se ofrece; al ir a hablar se vuelve a mirar */
      return !v.lista.length || !!v.voz || v.sistema;
    } catch (e) { return false; }
  };
  Reproductor.prototype.reproducir = function () {
    if (this.suena) return;
    if (this.fin) { this.fin = false; this.entrar(0); }
    /* (nota 173) acabado el cronómetro, reproducir es volver al vídeo: sigue por este paso, desde su principio */
    if (this.pract && this.pract.fase === 'hecho') { this.salirPract(); this.entrar(this.n); }
    this.suena = true; cancelAnimationFrame(this.rafCam);
    this.dir.lupa = null;
    this.medir();
    this.pintarEstado();
    this.antes = performance.now();
    if (this.conVoz && this.vozPendiente) this.decir(this.vozPendiente);
    if (this.pract) this.despierta(true);
    this.raf = requestAnimationFrame(this._cuadro);
  };
  /* (nota 168) al pararlo, lo que estaba a medias se acaba: la cortinilla (se quedaba parada tapando el dibujo) y el cambio de plano que
     llevaba dentro, y las palabras del paso que aún no habían salido (se quedaban sin salir: con el vídeo parado no se leía el paso) */
  Reproductor.prototype.pausar = function () {
    if (!this.suena) return;
    this.suena = false; cancelAnimationFrame(this.raf);
    var g = this.pendiente; this.pendiente = null; this.quitarCorte();
    if (g) { g(); this.dir.cuadro(0, true); }
    this.textoEntero();
    this.callar();
    this.alFinal();
    this.pintarEstado();
    this.asentar();
    this.despierta(false);
  };
  /* parado en el cierre ya no queda nada por ver: es el final, con su «Ver otra vez» */
  Reproductor.prototype.alFinal = function () { if (this.n === this.tramos.length - 1) { this.fin = true; this.tramos[this.n].barra.classList.add('hecho'); } };
  Reproductor.prototype.quitarCorte = function () { this.corteT = null; this.corte.style.transform = ''; };
  Reproductor.prototype.textoEntero = function () { this.palabras.forEach(function (w) { w.classList.add('ve'); }); this.palN = this.palabras.length; };
  /* en qué anda (sin empezar, en marcha, en pausa o acabado), y lo que se ve en pausa. Lo que dice cada mando y cuándo sale el botón
     grande, en rotulos() (nota 170), que se llama solo desde aquí */
  Reproductor.prototype.pintarEstado = function () {
    var t = this.tramos[this.n], e = this.suena ? 'marcha' : this.fin ? 'fin' : this.n || this.tt ? 'pausa' : 'inicio', enPausa = e === 'pausa';
    var ejercicio = t.tipo === 'paso' && t.accion !== 'nota', foco = document.activeElement;
    if (this.raiz.getAttribute('data-estado') !== e) this.raiz.setAttribute('data-estado', e);
    this.dir.enPausa = enPausa;
    this.rotulos();
    this.chipPausa.hidden = !enPausa || !!this.pract;        /* (nota 173) con el cronómetro puesto, su ficha dice lo que pasa */
    /* de cerca no hay nada que girar: Jérôme mira a quien le escucha */
    this.bGirar.disabled = !ejercicio || this.dir.vistas.length < 2;
    this.bLupa.hidden = !(enPausa && ejercicio && !this.pract && nombrados(t.es, 1).length);
    this.bLupa.setAttribute('aria-pressed', this.dir.lupa ? 'true' : 'false');
    /* (nota 173) con el cronómetro puesto no hay barra: moverlo sacaría a Jérôme de la postura que se está manteniendo */
    this.barraMov.hidden = !(enPausa && !this.pract && this.duraMov());
    this.pintarBarra();
    /* quien va con el teclado o con un lector de pantalla estaba en un botón que se ha ido: pasa al de abajo, que hace lo mismo */
    if (foco && (foco === this.gran && (this.gran.hidden || this.gran.parentNode.classList.contains('tgv-libre')) || foco === this.bLupa && this.bLupa.hidden || foco === this.barraIn && this.barraMov.hidden)) this.bPlay.focus({ preventScroll: true });
  };
  /* en pausa, la cámara va hasta su sitio (al girar, con la lupa) y ahí se queda. El ejercicio no se mueve */
  Reproductor.prototype.asentar = function () {
    var yo = this, antes = performance.now();
    cancelAnimationFrame(this.rafCam);
    var paso = function (ahora) {
      if (yo.suena) return;
      var dt = entre((ahora - antes) / 1000, 0.001, 0.1); antes = ahora;
      if (yo.dir.foto(dt)) yo.rafCam = requestAnimationFrame(paso);
    };
    if (!this.suena) this.rafCam = requestAnimationFrame(paso);
  };
  /* lo que dura el movimiento de este paso (0: es una postura, o Jérôme de cerca) */
  Reproductor.prototype.duraMov = function () {
    var t = this.tramos[this.n], a = t.accion;
    if (t.tipo !== 'paso' || a === 'nota') return 0;
    return esRep(a) ? (this.dir.rep.length ? this.dir.T : 0) : a && a.sec ? a.sec.reduce(function (n, q) { return n + q[1]; }, 0) : 0;
  };
  /* en pausa, cada paso enseña SU postura: adonde lleva su movimiento (poses, en el Director) */
  Reproductor.prototype.posar = function () {
    var t = this.tramos[this.n], a = t.accion, d = this.dir;
    this.esc.cab.hablar(0); this.posado = false;
    if (t.tipo === 'cabecera') d.posar(0);
    else if (t.tipo === 'cierre' || a === 'nota') { d.posar(d.dura()); this.posado = true; }
    else { d.posar(this.vaDe(t.i).llega, this.vaDe(t.i).sale); this.posado = !!this.duraMov(); }
    this.ponerCara(); d.foto(0);
    this.pintarBarra();
  };
  Reproductor.prototype.vaDe = function (i) {
    if (!this.van) { var ps = this.tramos.filter(function (q) { return q.tipo === 'paso'; }); this.van = this.dir.poses(ps.map(function (q) { return q.accion; }), ps.map(function (q) { return q.es; })); }
    return this.van[i] || { sale: 0, llega: 0 };
  };
  /* al reanudar desde esa postura, el paso empieza por el principio */
  Reproductor.prototype.alPrincipio = function () {
    var t = this.tramos[this.n], a = t.accion, d = this.dir;
    this.posado = false;
    if (t.tipo !== 'paso' || a === 'nota') { if (this.gesto) this.gesto(); return; }
    if (esRep(a)) { d.aRep(0); d.posar(this.vaDe(t.i).sale, this.vaDe(t.i).sale); }
    else if (a && a.sec) { d.aSecuencia(a.sec, a.desde); d.posar(0); }
    d.marcar(nombrados(t.es)); this.esc.cab.hablar(Math.min(1.6, t.dur * 0.3));
  };
  /* ── la lupa ── */
  Reproductor.prototype.deCerca = function (si) {
    var t = this.tramos[this.n], que = nombrados(t.es, 1);
    this.dir.lupa = si && !this.suena && que.length ? que : null;
    this.bLupa.setAttribute('aria-pressed', this.dir.lupa ? 'true' : 'false');
    this.asentar();
  };
  /* ── la barra del movimiento: un control deslizante de los de siempre (con las flechas del teclado y con los lectores de pantalla), y
     encima el dedo, que vale en cualquier punto y no solo en el pomo ── */
  Reproductor.prototype.montarBarra = function (escena) {
    var yo = this, c = el('div', 'tgv-desliza'), i = el('input'), pomo = el('span', 'tgv-pomo'), dedo = null, x0 = null, u = 0, pide = 0;
    i.type = 'range'; i.min = 0; i.max = 100; i.step = 1; i.value = 0; i.setAttribute('aria-label', this.T('entMover')); pomo.innerHTML = ICO.lados;
    c.appendChild(i); c.appendChild(el('span', 'tgv-pista')); c.appendChild(pomo); c.hidden = true;
    i.addEventListener('input', function () { yo.llevar(i.value / 100); });
    var va = function (ev) {
      var r = c.getBoundingClientRect(); u = entre((ev.clientX - r.left - 20) / Math.max(1, r.width - 40), 0, 1);
      if (!pide) pide = requestAnimationFrame(function () { pide = 0; yo.llevar(u); });
    };
    /* con el dedo, hasta que se va de lado (o se levanta donde estaba) no se mueve nada: puede que quiera bajar por la ficha */
    c.addEventListener('pointerdown', function (ev) { if (ev.button || dedo != null) return; dedo = ev.pointerId; try { c.setPointerCapture(dedo); } catch (e) {} x0 = ev.pointerType === 'mouse' ? null : ev.clientX; if (x0 == null) va(ev); });
    c.addEventListener('pointermove', function (ev) { if (ev.pointerId !== dedo) return; if (x0 != null && Math.abs(ev.clientX - x0) < 4) return; x0 = null; va(ev); });
    c.addEventListener('pointerup', function (ev) { if (ev.pointerId !== dedo) return; dedo = null; if (x0 != null) va(ev); });
    ['pointercancel', 'lostpointercapture'].forEach(function (n) { c.addEventListener(n, function (ev) { if (ev.pointerId === dedo) dedo = null; }); });
    this.barraMov = c; this.barraIn = i; escena.appendChild(c);
  };
  /* lleva a Jérôme a un punto del movimiento (de 0 a 1). De ahí sigue, si se reanuda: el instante lo ha elegido quien mira */
  Reproductor.prototype.llevar = function (u) {
    var t = this.tramos[this.n], a = t.accion, d = this.dir, dur = this.duraMov();
    if (this.suena || !dur) return;
    cancelAnimationFrame(this.rafCam);
    if (esRep(a)) d.aRep(0); else if (d.modo !== 'sec') d.aSecuencia(a.sec, a.desde);
    d.posar(u * dur, this.vaDe(t.i).sale); this.posado = false; this.salida = null;      /* lo que el paso fuera a esperar (nota 170), desde ahí */
    if (this.ponerCara()) d.foto(0);
    /* una secuencia va a la par que su paso: el reloj del paso se pone donde ella, o no le daría tiempo a acabar */
    if (!esRep(a)) { this.tm = Math.min(d.tau, t.dur); t.barra.firstChild.style.width = (entre(this.tm / t.dur, 0, 1) * 100).toFixed(1) + '%'; }
    this.pintarBarra();
  };
  Reproductor.prototype.pintarBarra = function () {
    if (this.barraMov.hidden) return;
    /* (una secuencia acabada deja a Jérôme en su última postura: el final de la barra) */
    var dur = this.duraMov(), d = this.dir, u = d.modo === 'postura' ? 1 : entre(d.tau / dur, 0, 1);
    this.barraMov.style.setProperty('--p', u.toFixed(4)); this.barraIn.value = Math.round(u * 100);
  };
  Reproductor.prototype.alternar = function () { if (this.suena) this.pausar(); else this.reproducir(); };
  /* (nota 170) LOS MANDOS DICEN LO QUE HACEN. El icono, el nombre que oye un lector de pantalla y el rótulo de cada mando salen
     de aquí, del estado, y no de quien lo cambió por última vez: la zona del centro nacía diciendo «Pausa» con el vídeo parado, y
     al volver atrás desde el final el botón grande seguía diciendo «Ver otra vez» con el icono de reproducir (y reproducía).
     Y EL BOTÓN GRANDE NO TAPA EL EJERCICIO: se ve en la portada (la cabecera, antes de empezar o al volver a ella) y al acabar
     («Ver otra vez»). En pausa dentro de un paso no: quien para el vídeo es para mirar la postura, y el botón caía encima del
     tronco, de las manos o de lo que lleva en ellas (en la sentadilla con garrafa, sobre la garrafa). Para seguir quedan el
     botón de abajo, que hace lo mismo, y el toque en el dibujo. Se quita con una clase en la escena (tgv-libre) y no con
     «hidden», que sigue queriendo decir lo de siempre: el vídeo está en marcha (así lo leen las pruebas de la app). */
  Reproductor.prototype.rotulos = function () {
    var T = this.T, t = this.tramos[this.n], rot = T(this.suena ? 'entPausa' : 'entPlay'), deOtra = this.fin && !this.suena;
    /* (nota 168) el icono, solo cuando cambia: rehacerlo con el dedo encima, justo al pasar de paso, podía comerse el toque */
    var icono = function (b, i) { if (b._ico !== i) { b._ico = i; b.innerHTML = ICO[i]; } };
    icono(this.bPlay, this.suena ? 'pausa' : 'play'); this.bPlay.setAttribute('aria-label', rot); this.bPlay.title = rot;
    this.zCen.setAttribute('aria-label', rot);
    icono(this.gran, deOtra ? 'otra' : 'play'); this.gran.setAttribute('aria-label', T(deOtra ? 'entOtraVez' : 'entPlay'));
    this.gran.hidden = !!this.suena;
    this.gran.parentNode.classList.toggle('tgv-libre', !this.suena && !(deOtra || (t && t.tipo === 'cabecera')));
    this.rotuloPract();
  };
  /* un cuadro */
  Reproductor.prototype.cuadro = function (ahora) {
    if (!this.suena) return;
    /* si al móvil le cuesta (más de media ración de cuadro solo en mover el dibujo), pinta uno de cada dos: 30 por
       segundo, a su velocidad. Y si aun así va justo, se saltan cuadros antes que ir a cámara lenta (hasta 10 por segundo). */
    if (this.aMitad && (this.par = !this.par)) { this.raf = requestAnimationFrame(this._cuadro); return; }
    var dt = Math.min(0.1, Math.max(0, (ahora - this.antes) / 1000));
    /* (nota 173) el cronómetro cuenta lo que ha pasado de verdad aunque el móvil vaya a menos de diez cuadros por segundo (el vídeo,
       antes que saltar, va más despacio); pero no lo que se haya estado fuera (la pantalla apagada, otra pestaña) */
    this.dtReal = Math.min(1, Math.max(0, (ahora - this.antes) / 1000)); this.antes = ahora;
    var t0 = performance.now();
    this.avanzar(dt);
    this.dtReal = null;
    var coste = performance.now() - t0;
    this.costeM = this.costeM == null ? coste : this.costeM + (coste - this.costeM) * 0.06; this.nCoste = (this.nCoste || 0) + 1;
    if (this.nCoste > 45) this.aMitad = this.costeM > (this.aMitad ? 5.5 : 9);
    if (this.suena) this.raf = requestAnimationFrame(this._cuadro);
  };
  /* avanza el tiempo (lo usa también la grabación, cuadro a cuadro) */
  Reproductor.prototype.avanzar = function (dt) {
    var t = this.tramos[this.n], yo = this;
    /* (nota 173) con el cronómetro en marcha manda él, y cuenta el tiempo de verdad */
    if (this.pract) return this.avanzarPract(this.dtReal != null ? this.dtReal : dt);
    if (this.posado) { this.posado = false; if (this.dir.busto) this.alPrincipio(); else this.cortar(function () { yo.alPrincipio(); }); }
    this.tt += dt;
    /* el reloj del tramo va a la velocidad de lo que se está viendo, que es la del Director. A cámara lenta («½×») el ejercicio va
       más despacio y su paso dura en proporción: se ve lo mismo que a velocidad normal (la secuencia entera, las mismas repeticiones),
       más despacio. De cerca (la cabecera, un consejo, el cierre) no hay ejercicio que mirar despacio: todo va a su velocidad. La
       cortinilla y el cambio de plano que lleva dentro van con el mismo reloj: al dejar un ejercicio, la cortinilla lo tapa a su
       paso (y el ejercicio avanza debajo lo mismo que a velocidad normal); al dejar un plano de cerca, al suyo. A velocidad normal
       dv es dt. tt sigue siendo el tiempo de verdad: el texto y la voz no se frenan */
    var dv = dt * (this.dir.busto ? 1 : this.dir.vel);
    this.tm += dv;
    if (this.pendiente) { this.pendT -= dv; if (this.pendT <= 0) { var g0 = this.pendiente; this.pendiente = null; g0(); } }
    if (this.corteT != null) {
      this.corteT += dv;
      var uc = this.corteT / 0.52;
      if (uc >= 1) { this.corteT = null; this.corte.style.transform = ''; }
      else { uc = uc < 0.5 ? 2 * uc * uc : 1 - 2 * (1 - uc) * (1 - uc); this.corte.style.transform = 'translateX(' + (-120 + 240 * uc).toFixed(1) + '%) skewX(-12deg)'; }
    }
    /* las palabras del paso van saliendo */
    if (this.palabras && this.palabras.length) {
      var hasta = Math.floor(this.tt / 0.055);
      while (this.palN < Math.min(hasta, this.palabras.length)) this.palabras[this.palN++].classList.add('ve');
    }
    if (this.conVoz && this.hablando && ((!this.vozArranco && this.tt > 2.5) || this.tt > t.dur + 22)) { this.hablando = false; this.esc.cab.hablar(0); }
    var esperaVoz = this.conVoz && this.hablando;
    var f = entre(this.tm / t.dur, 0, 1);
    t.barra.firstChild.style.width = (f * 100).toFixed(1) + '%';
    if (this.tm >= (this.salida != null ? this.salida : t.dur) && !esperaVoz) {
      if (this.n >= this.tramos.length - 1) { this.acabar(); }
      else {
        /* (nota 170) si la repetición aún no se ha visto entera y le falta poco, el paso espera a que acabe (una vez por paso) */
        var falta = this.salida == null ? this.vueltaAMedias(t) : 0;
        /* el reloj del paso y el de la repetición van a la par (los dos avanzan dv por cuadro): cuando al uno le falte eso, al otro también */
        if (falta > 0) { this.salida = this.tm + falta; t.mas = this.salida - t.dur; }
        else { if (this.salida == null) t.mas = 0; this.entrar(this.n + 1); }
      }
    }
    this.ponerCara();
    this.dir.cuadro(dt, false);
  };
  /* la cara: según el esfuerzo. Dice si ha cambiado */
  Reproductor.prototype.ponerCara = function () {
    var d = this.dir, cab = this.esc.cab, nivel = this.datos.nivel || 1, emo;
    if (d.busto) return false;
    emo = d.esf > 0.55 ? (nivel >= 2 ? 'esfuerzo' : 'concentra') : (d.modo === 'rep' ? 'concentra' : 'atento');
    if (d.modo === 'rep' && d.tramo && d.tramo.de === d.tramo.a && d.esf < 0.3) emo = 'contento';
    cab.sudar(nivel >= 3 && d.modo === 'rep');
    if (cab.emo === emo) return false;
    cab.emocion(emo); return true;
  };
  /* (nota 170) EL CIERRE NO SE LLEVA UNA REPETICIÓN QUE AÚN NO SE HA VISTO ENTERA. Un paso dura lo que se tarda en leerlo, y la
     repetición «da las vueltas que quepan». Pero a veces no cabe ni una (el curl alterno: la vuelta son los dos brazos, 8,4 s, y su
     último paso se lee en 5,5; la elevación de rodilla: 10,4 s y 4,6), y el vídeo se iba al cierre con el segundo lado a medias,
     sin que el contador hubiera llegado a «× 1». Ahora, al acabarse el tiempo de un paso de repeticiones QUE SE CUENTAN, si lo
     que viene es un plano de cerca (el cierre o un consejo) y la tanda no ha dado todavía una vuelta entera:
       1. si a la vuelta le falta poco (ESPERA_VUELTA; en una repetición sin ninguna pausa, que es una marcha o una carrera,
          ESPERA_GESTO), el paso espera a que se cierre, y un cuarto de segundo más (ESPERA_CUENTA): se ve la repetición
          entera y el contador marca la primera;
       2. si le falta más (un paseo de zancadas de 17 s), que al menos no corte el gesto en curso: espera a la primera pausa de la
          repetición (un tramo de una postura a ella misma), si está a ESPERA_GESTO o menos; en una pausa, se va ya.
     El texto sigue en pantalla y la barra del paso, llena. Devuelve cuántos segundos del ejercicio hay que esperar (0: ninguno).
     No espera en lo que no se cuenta (sinCuenta: una carrera en la que cada vuelta es una zancada), ni cuando ya se ha visto una
     vuelta entera (lo de siempre: sale de donde esté), ni cuando lo que sigue es otro paso del ejercicio (sigue, mezclando). Va
     por el reloj del ejercicio (tm): a cámara lenta espera lo mismo, más despacio; con la voz puesta, cuenta desde que la voz
     acaba. La vuelta que se entra a medias ({ rep: 2.1 }) viene de una secuencia que ya enseñó lo anterior: cerrarla es haberla
     visto entera. */
  Reproductor.prototype.vueltaAMedias = function (t) {
    var d = this.dir, sig = this.tramos[this.n + 1], L = d.rep || [], i, falta, pausas = false;
    if (t.tipo !== 'paso' || d.busto || d.modo !== 'rep' || this.co.sinCuenta || this.pendiente) return 0;
    if (!sig || (sig.tipo === 'paso' && sig.accion !== 'nota')) return 0;
    if (this.rep0 == null || d.reps !== this.rep0) return 0;                 /* ya ha dado una vuelta entera */
    for (i = 0; i < L.length; i++) if (L[i].de === L[i].a) { pausas = true; break; }
    falta = d.T - d.tau;
    if (falta <= (pausas ? ESPERA_VUELTA : ESPERA_GESTO)) return falta + ESPERA_CUENTA;      /* 1: la vuelta entera */
    for (i = 0; i < L.length; i++) if (d.tau < L[i].t0 + L[i].dur) break;
    if (i >= L.length || L[i].de === L[i].a) return 0;                       /* 2: está en una pausa, buen momento para irse */
    falta = L[i].t0 + L[i].dur - d.tau;
    for (i++; i < L.length && L[i].de !== L[i].a; i++) falta += L[i].dur;     /*    o hasta la primera pausa */
    return falta <= ESPERA_GESTO ? falta : 0;
  };
  /* lo que la regla de arriba puede esperar, para quien la mida (pruebas/auditoria.html) */
  Reproductor.ESPERA = { vuelta: ESPERA_VUELTA, gesto: ESPERA_GESTO, cuenta: ESPERA_CUENTA };
  /* y lo que tarda el cronómetro en prepararse y en asentarse (pruebas/auditoria.html) */
  Reproductor.PRACTICA = { prepara: PREPARA, asienta: ASIENTA };
  Reproductor.prototype.acabar = function () {
    this.fin = true; this.tramos[this.n].barra.classList.add('hecho');
    this.pausar();
    if (this.opc.alAcabar) this.opc.alAcabar();
  };
  Reproductor.prototype.irA = function (n) {
    n = entre(n, 0, this.tramos.length - 1);
    this.fin = false; this.dir.lupa = null;
    this.entrar(n, false, true);
    if (!this.suena) { cancelAnimationFrame(this.rafCam); this.posar(); this.alFinal(); this.pintarEstado(); }
  };
  /* el corte de plano: la cortinilla cruza y, cuando tapa, se cambia */
  Reproductor.prototype.cortar = function (f) {
    var c = this.corte, yo = this;
    if (this.quieto || !this.suena) { f(); return; }
    this.corteT = 0;
    this.pendiente = f; this.pendT = 0.25;       /* se cambia de plano cuando la cortinilla tapa (lo cuenta avanzar) */
  };
  /* entra en un tramo. salta: ha llegado con los mandos, y no porque el anterior haya acabado. Entonces el paso puede empezar lejos de donde
     está Jérôme (de pie, y el paso empieza tumbado): se cambia con la cortinilla, como de un plano a otro. Hasta la nota 168 el dibujo
     se deformaba de una postura a otra en medio segundo, con los pies resbalando: a más de 40 cm, en 1.289 de los 2.928 saltos posibles */
  Reproductor.prototype.entrar = function (n, sinCorte, salta) {
    var yo = this, T = this.T, d = this.dir, cab = this.esc.cab, t = this.tramos[n], antes = this.tramos[this.n];
    if (this.pendiente) { var g = this.pendiente; this.pendiente = null; g(); }
    if (!this.suena) this.quitarCorte();
    this.n = n; this.tt = 0; this.tm = 0; this.posado = false; this.gesto = null;
    if (this.pract && !this.pract.dentro) this.salirPract();        /* (nota 173) irse a otro paso es dejar el cronómetro */
    this.tramos.forEach(function (q, i) { q.barra.classList.toggle('hecho', i < n); q.barra.firstChild.style.width = i < n ? '100%' : '0%'; });
    this.bAnt.disabled = n === 0; this.bSig.disabled = n === this.tramos.length - 1;
    var N = this.tramos.length - 2;
    this.callar();
    var escribir = function (num, ico, titulo, texto, aparte) {
      yo.pasoN.textContent = ''; if (ico) yo.pasoN.innerHTML = ico; else yo.pasoN.textContent = num;
      yo.pasoT.textContent = ''; yo.palabras = []; yo.palN = 0;
      if (titulo) yo.pasoT.appendChild(el('b', '', titulo));
      var cont = aparte ? el('em') : yo.pasoT;
      /* palabra a palabra (en chino, letra a letra) */
      yo.palabras = enPalabras(cont, texto, yo.idioma);
      if (aparte) yo.pasoT.appendChild(cont);
      yo.pasoL.textContent = (titulo ? titulo + '. ' : '') + texto;
      if (yo.quieto || !yo.suena) yo.textoEntero();
    };
    var lejos = false;
    var plano = function (busto, f) { if ((d.busto !== busto || lejos) && !sinCorte) yo.cortar(function () { d.aBusto(busto); f(); }); else { d.aBusto(busto); f(); } };
    this.titulo.classList.toggle('ve', t.tipo !== 'paso' || false); this.titulo.classList.toggle('cierre', t.tipo === 'cierre');
    var conMusc = t.tipo === 'paso' && t.accion !== 'nota';
    if (!conMusc) this.musc.classList.add('tgv-oculto');
    this.chipRep.classList.add('tgv-oculto'); this.repVisible = false;
    if (t.tipo === 'cabecera') {
      this.chipPaso.textContent = T('entVideo');
      this.kicker.textContent = T('entCon'); this.nombre.textContent = this.datos.nombre;
      this.titulo.classList.add('ve'); this.colocar();
      escribir('', ICO.mano, '', this.datos.nombre);
      this.pasoT.textContent = ''; this.pasoT.appendChild(el('b', '', this.datos.nombre)); this.palabras = [];
      var et = (this.datos.etiquetas || []).join(' · '); if (et) this.pasoT.appendChild(document.createTextNode(et));
      plano(true, function () { d.gesto(d.gestoPara('cabecera', yo.hash()), true); d.marcar([]); });
      this.decir(this.datos.nombre);
    } else if (t.tipo === 'cierre') {
      this.chipPaso.textContent = T('entVideo');
      var fr = T('entFin' + (1 + (this.hash() % N_FIN)));
      this.kicker.textContent = this.datos.nombre; this.nombre.textContent = T('entTurno'); this.colocar();
      escribir('', ICO.mano, T('entTurno'), fr, true);
      var deCerca = d.busto, cierra = function (deGolpe) { d.gesto(d.gestoPara('cierre', yo.hash() >>> 3), deGolpe); d.marcar([]); };
      this.gesto = function () { cierra(false); };
      plano(true, function () { cierra(!deCerca); });
      this.decir(T('entTurno') + ' ' + fr);
    } else {
      var a = t.accion;
      this.chipPaso.textContent = T('entPaso', { n: t.i + 1, N: N });
      this.titulo.classList.remove('ve');
      if (a === 'nota') {
        escribir('', ICO.bombilla, T('entConsejo'), t.texto);
        /* un consejo corto, con el índice en alto; uno largo, explicándolo con la mano abierta (por el texto en castellano: igual en todos los idiomas) */
        var yaCerca = d.busto, consejo = function (deGolpe) { d.gesto(d.gestoPara('consejo', (t.es || t.texto).length > 110 ? 1 : 0), deGolpe); cab.hablar(Math.min(t.dur - 0.6, 3.2)); d.marcar([]); };
        this.gesto = function () { consejo(false); };
        plano(true, function () { consejo(!yaCerca); });
      } else {
        escribir(String(t.i + 1), '', '', t.texto);
        lejos = !!salta && this.suena && !d.busto && d.lejosDe(a) > 25;
        plano(false, function () {
          var desdeBusto = lejos || (antes && (antes.tipo !== 'paso' || antes.accion === 'nota'));
          if (esRep(a)) {
            if (desdeBusto) { d.aPostura(d.inicio, 0); d.cuadro(0.001, true); }
            if (d.modo !== 'rep') { d.aRep(desdeBusto ? 0 : 0.6); if (a.rep != null) d.tau = a.rep; yo.rep0 = d.reps; }
            /* la cuenta de repeticiones no sale en lo que no se cuenta (una carrera: sinCuenta) */
            yo.repVisible = !yo.co.sinCuenta; yo.chipRep.classList.toggle('tgv-oculto', !d.reps || !yo.repVisible);
          } else if (a && a.sec) {
            if (desdeBusto || !d.E) { d.aPostura(a.desde || d.inicio, 0); d.cuadro(0.001, true); }
            d.aSecuencia(a.sec, a.desde);
          } else d.aPostura(typeof a === 'string' ? a : d.inicio, desdeBusto ? 0 : 0.7);
          d.marcar(nombrados(t.es));
          yo.musc.classList.remove('tgv-oculto');
          cab.hablar(Math.min(1.6, t.dur * 0.3));
        });
      }
      this.decir(t.texto);
    }
    this.salida = null;
    this.pintarEstado();
  };
  /* ── (nota 173) EL CRONÓMETRO DE LO QUE SE MANTIENE ──
     Lo arranca el botón de la tarjeta, en el paso que pide mantener o en el cierre. Jérôme se pone en la postura y se queda en
     ella (vivo: respira; el reloj de su secuencia, parado: dir.vel = 0), y la ficha grande de arriba cuenta:
       prep      unos segundos para colocarse (PREPARA), hacia atrás;
       mantiene  los segundos, hacia arriba, hasta el máximo que dice el paso; al llegar al mínimo («de 20 a 30»: a los 20) la
                 ficha se pone dorada y el móvil vibra: ya vale, y se puede seguir hasta el máximo;
       cambio    si hay otro lado u otra posición, Jérôme enseña el cambio (la propia secuencia del paso, o los pasos que haya
                 entre uno y otro) y se dejan unos segundos para asentarse (ASIENTA);
       hecho     se acabó: el vídeo queda parado ahí, con «Repetir».
     El botón de reproducir y el toque en el dibujo paran y siguen (el cronómetro también); el de la tarjeta pasa ya al otro lado,
     o termina. Irse a otro paso lo deja. Mientras cuenta, la pantalla no se apaga (donde el navegador deja pedirlo). Lo que pasa se
     le dice al lector de pantalla (pasoL) y, con la voz puesta, lo dice Jérôme. */
  /* la primera vez que hay que mantener desde un tramo (en el cierre, desde el principio) */
  Reproductor.prototype.mantenDe = function (n) { for (var i = 0; i < this.manten.length; i++) if (this.manten[i].k === n) return i; return 0; };
  /* en qué instante de la secuencia de su paso se mantiene: cuando llega a su postura (o, sin postura dicha, donde se enseña el
     paso en pausa); null si su paso no es una secuencia (una postura: es ella) */
  Reproductor.prototype.dondeMantiene = function (h) {
    var t = this.tramos[h.k], a = t.accion, t0 = 0, i;
    if (!(a && a.sec)) return null;
    if (!h.en) return this.vaDe(t.i).llega;
    if ((a.desde || this.dir.inicio) === h.en) return 0;
    for (i = 0; i < a.sec.length; i++) { t0 += a.sec[i][1]; if (a.sec[i][0] === h.en) return t0; }
    return this.vaDe(t.i).llega;
  };
  /* cuándo deja esa postura la secuencia (pasada la espera que el vídeo hace en ella): desde ahí se enseña el cambio */
  Reproductor.prototype.trasMantener = function (h) {
    var a = this.tramos[h.k].accion, tau = this.dondeMantiene(h), t0 = 0, i;
    for (i = 0; i < a.sec.length; i++) { if (t0 >= tau - 1e-9 && a.sec[i][0] !== h.en) return t0; t0 += a.sec[i][1]; }
    return t0;
  };
  /* pone a Jérôme, de golpe, en lo que hay que mantener */
  Reproductor.prototype.ponerEn = function (h) {
    var d = this.dir, a = this.tramos[h.k].accion, tau = this.dondeMantiene(h);
    if (tau != null) { d.aPostura(a.desde || d.inicio, 0); d.cuadro(0.001, true); d.aSecuencia(a.sec, a.desde); d.tau = tau; d.w = 1; }
    d.cuadro(0.016, true);
  };
  Reproductor.prototype.practicar = function (i) {
    var h = this.manten[i = i || 0]; if (!h) return;
    if (this.suena) this.pausar();
    this.salirPract();
    this.fin = false;
    this.irA(h.k);                              /* en pausa: su plano, su texto entero, sus músculos */
    this.vozPendiente = null;
    this.pract = { i: i, de: i, fase: 'prep', t: 0, dura: PREPARA, cola: [], titulo: 'entPrepare' };
    this.dir.vel = 0;
    this.ponerEn(h);
    this.chipCrono.hidden = false; this.cab.classList.add('con-crono');
    this.pintaPract(true);
    this.reproducir();
    this.avisa(this.T('entCrono') + '. ' + this.T('entPrepare'));
  };
  /* al otro lado (o a la otra posición): lo que Jérôme tiene que hacer para llegar, en cola */
  Reproductor.prototype.alOtroLado = function () {
    var P = this.pract, d = this.dir, h = this.manten[P.i], h2 = this.manten[P.i + 1], cola = [], k, t, a, tau;
    if (!h2) return this.acabaPract();
    if (h2.k === h.k) cola.push({ k: h.k, de: this.trasMantener(h), a: this.dondeMantiene(h2) });
    else {
      for (k = h.k + 1; k < h2.k; k++) { t = this.tramos[k]; a = t.accion; if (t.tipo !== 'paso' || a === 'nota') continue; cola.push(a && a.sec ? { k: k, de: 0, a: Infinity } : { k: k, espera: 0.9 }); }
      tau = this.dondeMantiene(h2); cola.push(tau == null ? { k: h2.k, espera: 0.9 } : { k: h2.k, de: 0, a: tau });
    }
    this.tramos[h.k].barra.firstChild.style.width = '100%';
    P.i++; P.fase = 'cambio'; P.t = 0; P.cola = cola; P.titulo = h2.otra || 'entOtroLado';
    this.trozo();
    this.pintaPract(true);
    this.vibra(60);
    this.avisa(this.T(P.titulo));
  };
  /* arranca el primer trozo de la cola: en su tramo (entrando en él, si es otro) y desde su instante */
  Reproductor.prototype.trozo = function () {
    var P = this.pract, d = this.dir, c = P.cola[0], a;
    if (!c) return;
    if (c.k !== this.n) { P.dentro = true; this.entrar(c.k); P.dentro = false; this.vozPendiente = null; this.pintaPract(true); }
    else if (c.de != null) {
      a = this.tramos[c.k].accion;
      if (d.modo !== 'sec') { d.aPostura(a.desde || d.inicio, 0); d.cuadro(0.001, true); d.aSecuencia(a.sec, a.desde); d.w = 1; }
      d.tau = c.de;
    }
  };
  Reproductor.prototype.acabaPract = function () {
    var P = this.pract, h = this.manten[P.i];
    P.fase = 'hecho'; P.cola = []; this.dir.vel = 0;
    this.tramos[h.k].barra.firstChild.style.width = '100%';
    this.pintaPract(true);
    this.vibra([80, 60, 80]);
    this.avisa(this.T('entHecho'));
    /* se para sin cortar la voz, que está diciendo que ya está */
    this.suena = false; cancelAnimationFrame(this.raf);
    this.pintarEstado(); this.dir.foto(0); this.despierta(false);
  };
  Reproductor.prototype.salirPract = function () {
    if (!this.pract) return;
    this.pract = null; this.dir.vel = this.lento ? LENTO : 1;
    this.chipCrono.hidden = true; this.chipCrono.classList.add('tgv-oculto'); this.chipCrono.classList.remove('ya'); this.cab.classList.remove('con-crono');
    this.despierta(false);
  };
  Reproductor.prototype.avanzarPract = function (dt) {
    var P = this.pract, d = this.dir, h = this.manten[P.i], cab = this.esc.cab, c, antes;
    this.tt += dt;
    if (P.fase === 'prep') {
      P.t += dt;
      if (P.t >= P.dura) { P.fase = 'mantiene'; P.t = 0; this.pintaPract(true); this.vibra(40); this.avisa(this.rango(h.s)); }
    } else if (P.fase === 'mantiene') {
      antes = P.t; P.t += dt;
      if (antes < h.s[0] && P.t >= h.s[0] && h.s[0] < h.s[1]) { this.vibra(60); this.pasoL.textContent = this.T('entSeg', { n: h.s[0] }); }
      if (P.t >= h.s[1]) { P.t = h.s[1]; this.pintaPract(false); if (P.i < this.manten.length - 1) this.alOtroLado(); else this.acabaPract(); return; }
    } else if (P.fase === 'cambio') {
      P.t += dt;
      c = P.cola[0];
      if (c && c.espera != null) { c.espera -= dt; if (c.espera <= 0) { P.cola.shift(); this.trozo(); } }
      else if (c && (d.modo !== 'sec' || d.tau >= c.a - 1e-6)) { if (d.modo === 'sec' && c.a < d.secT - 1e-6) d.tau = c.a; P.cola.shift(); this.trozo(); }
      if (!P.cola.length) { P.fase = 'prep'; P.t = 0; P.dura = ASIENTA; }
    }
    c = P.cola[0];
    d.vel = P.fase === 'cambio' && c && c.espera == null ? 1 : 0;
    this.pintaPract(false);
    var emo = P.fase === 'mantiene' ? 'concentra' : 'atento';
    if (!d.busto && cab.emo !== emo) cab.emocion(emo);
    d.cuadro(dt, false);
  };
  /* «30 s», o «20–30 s» */
  Reproductor.prototype.rango = function (s) { return this.T('entSeg', { n: s[0] === s[1] ? s[0] : s[0] + '\u2013' + s[1] }); };
  /* lo que falta del cambio: lo que le queda a Jérôme por hacer y lo que se deja para asentarse */
  Reproductor.prototype.faltaCambio = function () {
    var P = this.pract, d = this.dir, yo = this, falta = ASIENTA;
    P.cola.forEach(function (c, j) {
      if (c.espera != null) { falta += Math.max(0, c.espera); return; }
      var T = 0, a; yo.tramos[c.k].accion.sec.forEach(function (q) { T += q[1]; });
      a = Math.min(c.a, T);
      falta += Math.max(0, a - (j === 0 && yo.n === c.k && d.modo === 'sec' ? d.tau : c.de || 0));
    });
    return falta;
  };
  /* lo que se ve del cronómetro: la ficha de los segundos y la barra del paso, a cada cuadro (solo se toca el DOM cuando cambia lo
     que dice); y, con «todo», la ficha de la izquierda, la tarjeta y el botón */
  Reproductor.prototype.pintaPract = function (todo) {
    var P = this.pract, T = this.T, h = this.manten[P.i], t = this.tramos[h.k], dice, ya = false, titulo, hay = 0, i;
    if (P.fase === 'prep') dice = String(Math.max(1, Math.ceil(P.dura - P.t)));
    else if (P.fase === 'cambio') dice = String(Math.max(1, Math.ceil(this.faltaCambio())));
    else if (P.fase === 'mantiene') { dice = T('entSeg', { n: Math.floor(P.t + 1e-6) }); ya = P.t >= h.s[0]; }
    else { dice = '\u2713'; ya = true; }
    if (dice !== P.dice) { P.dice = dice; this.chipCrono.textContent = dice; }
    if (ya !== P.ya) { P.ya = ya; this.chipCrono.classList.toggle('ya', ya); }
    this.chipCrono.classList.remove('tgv-oculto');
    if (P.fase === 'mantiene') t.barra.firstChild.style.width = (entre(P.t / h.s[1], 0, 1) * 100).toFixed(1) + '%';
    else if (P.fase === 'prep') t.barra.firstChild.style.width = '0%';
    if (!todo) return;
    for (i = 0; i < this.manten.length; i++) if (i >= P.de) hay++;
    this.chipPaso.textContent = T('entCrono') + (hay > 1 ? ' \u00b7 ' + (P.i - P.de + 1) + '/' + hay : '');
    this.chipRep.classList.add('tgv-oculto'); this.repVisible = false;
    titulo = P.fase === 'mantiene' ? this.rango(h.s) : P.fase === 'hecho' ? T('entHecho') : T(P.titulo);
    t = this.tramos[this.n];
    this.pasoN.textContent = ''; this.pasoN.innerHTML = ICO.crono;
    this.pasoT.textContent = ''; this.palabras = []; this.palN = 0;
    this.pasoT.appendChild(el('b', '', titulo));
    if (t.tipo === 'paso') enPalabras(this.pasoT, t.texto, this.idioma, true);
    this.rotuloPract();
  };
  /* el botón de la tarjeta: lo que hace ahora, y si sale */
  Reproductor.prototype.rotuloPract = function () {
    var P = this.pract, T = this.T, b = this.bPract, n = this.n, t = this.tramos[n], M = this.manten, h, sale;
    if (!b) return;
    sale = !!M.length && (!!P || (t && (t.tipo === 'cierre' || M.some(function (q) { return q.k === n; }))));
    b.hidden = !sale;
    if (!sale) return;
    if (!P) { h = M[this.mantenDe(n)]; b.className = 'tgv-practica'; b.innerHTML = ICO.crono; b.appendChild(el('span', '', T('entCrono') + ' \u00b7 ' + this.rango(h.s))); }
    else if (P.fase === 'hecho') { b.className = 'tgv-practica'; b.innerHTML = ICO.crono; b.appendChild(el('span', '', T('entRepetir'))); }
    else { b.className = 'tgv-practica otro'; b.textContent = ''; b.appendChild(el('span', '', P.i < M.length - 1 ? T(M[P.i + 1].otra || 'entOtroLado') : T('entTerminar'))); }
  };
  /* que la pantalla no se apague mientras se cuenta (el vídeo de siempre no lo necesita: sus pasos se tocan cada poco) */
  Reproductor.prototype.despierta = function (si) {
    var yo = this;
    try {
      if (si) {
        if ((!this.cerrojo || this.cerrojo.released) && !this.pideCerrojo && navigator.wakeLock && navigator.wakeLock.request) {
          this.pideCerrojo = true;
          navigator.wakeLock.request('screen').then(function (l) { yo.pideCerrojo = false; if (yo.pract && yo.suena) yo.cerrojo = l; else l.release(); }).catch(function () { yo.pideCerrojo = false; });
        }
      } else if (this.cerrojo) { this.cerrojo.release(); this.cerrojo = null; }
    } catch (e) {}
  };
  Reproductor.prototype.vibra = function (p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} };
  /* lo dice el lector de pantalla y, con la voz puesta, Jérôme */
  Reproductor.prototype.avisa = function (texto) { this.pasoL.textContent = texto; this.decir(texto); this.vozPendiente = null; };
  /* un número fijo por ejercicio, para elegir su frase de cierre */
  Reproductor.prototype.hash = function () { var s = this.datos.id || '', h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
  /* ── la voz: la del móvil (las voces instaladas), elegida con vocesDe ── */
  Reproductor.prototype.voz = function (si) {
    this.conVoz = !!si && this.hayVoz();
    this.bVoz.setAttribute('aria-pressed', this.conVoz ? 'true' : 'false');
    this.bVoz.setAttribute('aria-label', this.T(this.conVoz ? 'entVozOff' : 'entVozOn')); this.bVoz.title = this.bVoz.getAttribute('aria-label');
    if (!this.conVoz) this.callar(); else if (this.vozPendiente && this.suena) this.decir(this.vozPendiente);
  };
  Reproductor.prototype.decir = function (texto) {
    var yo = this;
    this.vozPendiente = texto;
    if (!this.conVoz || !this.suena) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(texto), v = vocesDe(this.idioma);
      /* ninguna voz del dispositivo que valga, y no es un aparato que ponga la suya: mejor callado que robótico */
      if (!v.voz && !v.sistema) { this.conVoz = false; this.bVoz.hidden = true; this.bVoz.setAttribute('aria-pressed', 'false'); return; }
      u.lang = v.locale;
      if (v.voz) u.voice = v.voz;
      u.rate = 0.97; u.pitch = 1;
      this.hablando = true; this.vozArranco = false; this.esc.cab.hablar(60);
      var fin = function () { if (yo.uVoz === u) { yo.hablando = false; yo.esc.cab.hablar(0); } };
      u.onstart = function () { if (yo.uVoz === u) yo.vozArranco = true; };
      /* (nota 173) la frase que ya se ha dicho entera no se repite al seguir tras una pausa («evitar la doble lectura», auditoría V13):
         al acabar de decirla deja de estar pendiente. La que la pausa corta sí se vuelve a decir (callar la suelta antes de cortarla) */
      u.onend = function () { if (yo.uVoz === u && yo.vozPendiente === texto) yo.vozPendiente = null; fin(); }; u.onerror = fin; this.uVoz = u;
      window.speechSynthesis.speak(u);
    } catch (e) { this.hablando = false; }
  };
  Reproductor.prototype.callar = function () {
    this.hablando = false; this.uVoz = null;
    try { if (this.conVoz && window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    this.esc.cab.hablar(0);
  };
  Reproductor.prototype.tema = function (t) { this.raiz.setAttribute('data-tema', t === 'noche' ? 'noche' : 'dia'); this.esc.ambiente(this.esc.nombreAmb, t); if (!this.suena) this.dir.foto(0); };
  Reproductor.prototype.quitar = function () {
    this.pausar(); this.callar(); cancelAnimationFrame(this.rafCam); this.despierta(false);
    window.removeEventListener('resize', this._medir);
    document.removeEventListener('visibilitychange', this._tapa);
    try { if (this._voces) window.speechSynthesis.removeEventListener('voiceschanged', this._voces); } catch (e) {}
    if (this.io) this.io.disconnect();
    if (this.lienzo) { try { this.lienzo.soltar(); } catch (e) {} this.lienzo = null; }
    if (this.raiz.parentNode) this.raiz.parentNode.removeChild(this.raiz);
  };
