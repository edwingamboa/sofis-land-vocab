// Shared phrases of the Sofis Land universe: short German sentences and
// chunks for talking, with their Spanish meaning. No pictures: apps show
// the text and say it (speech synthesis). Keys are stable forever and are
// the same in every app's journal, so progress can be shared (progress.js).
//
// A phrase: { key, category, de, es, aliases? }. "…" marks a gap the
// speaker fills ("Ich heiße …"). Keys by kind:
// - "phrase:talk.<id>": conversation phrases; "phrase:<id>": the daily
//   wishes ("Ich möchte …"); "phrase:farm.<id>": the farm (what animals
//   need, what you do for them, what they say).
// - "phrase:card.<id>": encouragement cards ("Du schaffst das!");
//   "phrase:ich.<id>": affirmations in the first person ("Ich bin mutig.").
// - "phrase:news.<id>": what you answer to news ("Gute Besserung!").
// - "phrase:do.<id>": everyday activities as infinitives ("Zähne putzen").
// - "phrase:weather.<id>": the weather and the seasons.
// - "phrase:body.<id>": the parts of the body (der Kopf, die Hand).
// - "phrase:home.<id>": furniture; "phrase:look.<id>": what a thing looks
//   like (patterns and motifs: gestreift, mit Sternen).
// Words without a picture are phrases too: a word with a picture is in
// words.js. aliases: other keys that name the same phrase in an app's
// journal (Sofis Land's "activity:zaehnePutzen"…), as in words.js.
// Wording conventions: Sofis Land docs/VocabularyList.md (A1).

export const PHRASE_CATEGORIES = [
  { id: 'kennenlernen', de: 'sich kennenlernen', es: 'presentarse' },
  { id: 'hoeflichkeit', de: 'höflich sein', es: 'cortesía' },
  { id: 'fragen', de: 'Fragen', es: 'preguntas' },
  { id: 'vorlieben', de: 'was ich mag', es: 'gustos' },
  { id: 'gefuehle', de: 'Gefühle', es: 'sentimientos' },
  { id: 'spielen', de: 'spielen', es: 'jugar y planes' },
  { id: 'weg', de: 'der Weg', es: 'indicar el camino' },
  { id: 'alltag', de: 'der Alltag', es: 'el día a día' },
  { id: 'wuensche', de: 'Wünsche', es: 'deseos (Ich möchte …)' },
  { id: 'bauernhof', de: 'auf dem Bauernhof', es: 'en la granja' },
  { id: 'mutmacher', de: 'Mut machen', es: 'dar ánimo' },
  { id: 'reagieren', de: 'auf Neuigkeiten antworten', es: 'responder a noticias' },
  { id: 'taetigkeiten', de: 'was ich mache', es: 'actividades' },
  { id: 'wetter', de: 'das Wetter', es: 'el tiempo y las estaciones' },
  { id: 'zuhause', de: 'die Möbel', es: 'los muebles' },
  { id: 'aussehen', de: 'wie etwas aussieht', es: 'estampados y motivos' },
  { id: 'koerper', de: 'der Körper', es: 'el cuerpo' },
];

const t = (category, id, de, es) => ({ key: `phrase:talk.${id}`, category, de, es });
const w = (id, de, es) => ({ key: `phrase:${id}`, category: 'wuensche', de, es });
const f = (id, de, es) => ({ key: `phrase:farm.${id}`, category: 'bauernhof', de, es });
const kind = (prefix, category) => (id, de, es, aliases) => ({ key: `phrase:${prefix}.${id}`, category, de, es, ...(aliases ? { aliases } : {}) });
const card = kind('card', 'mutmacher'), ich = kind('ich', 'mutmacher'), news = kind('news', 'reagieren');
const body = kind('body', 'koerper');
const wetter = kind('weather', 'wetter'), home = kind('home', 'zuhause'), look = kind('look', 'aussehen');
// Activities are journaled by Sofis Land as "activity:<id>".
const d = (id, de, es, aliases = [`activity:${id}`]) => ({ key: `phrase:do.${id}`, category: 'taetigkeiten', de, es, aliases });

export const PHRASES = [
  // kennenlernen
  t("kennenlernen", "wieHeisstDu", "Wie heißt du?", "¿Cómo te llamas?"),
  t("kennenlernen", "ichHeisse", "Ich heiße …", "Me llamo …"),
  t("kennenlernen", "freutMich", "Freut mich!", "¡Encantada!"),
  t("kennenlernen", "werBistDu", "Wer bist du?", "¿Quién eres?"),
  t("kennenlernen", "kommeAus", "Ich komme aus …", "Soy de …"),
  t("kennenlernen", "duSagen", "Du kannst du zu mir sagen.", "Puedes tutearme."),
  t("kennenlernen", "wieGehts", "Wie geht's?", "¿Qué tal?"),
  t("kennenlernen", "undIhnen", "Und Ihnen? / Und dir?", "¿Y usted? / ¿Y tú?"),
  t("kennenlernen", "ihnenAuch", "Danke, Ihnen auch!", "¡Gracias, igualmente! (de usted)"),
  // hoeflichkeit
  t("hoeflichkeit", "gernGeschehen", "Gern geschehen!", "¡De nada!"),
  t("hoeflichkeit", "entschuldigung", "Entschuldigung!", "¡Perdón!"),
  t("hoeflichkeit", "guterAppetit", "Guten Appetit!", "¡Buen provecho!"),
  t("hoeflichkeit", "darfIch", "Darf ich es sehen?", "¿Puedo verlo?"),
  t("hoeflichkeit", "helfen", "Kannst du mir helfen?", "¿Me puedes ayudar?"),
  t("hoeflichkeit", "kannIchHelfen", "Kann ich helfen?", "¿Puedo ayudar?"),
  // fragen
  t("fragen", "wieSpaet", "Wie spät ist es?", "¿Qué hora es?"),
  t("fragen", "wieIstDasWetter", "Wie ist das Wetter?", "¿Qué tiempo hace?"),
  t("fragen", "wieWar", "Wie war die Schule?", "¿Qué tal la escuela?"),
  t("fragen", "haustier", "Hast du ein Haustier?", "¿Tienes mascota?"),
  t("fragen", "wasHabtIhr", "Was habt ihr gemacht?", "¿Qué habéis hecho?"),
  t("fragen", "weisstDuNoch", "Weißt du noch?", "¿Te acuerdas?"),
  t("fragen", "welcheFarbe", "Welche Farbe …?", "¿Qué color …?"),
  t("fragen", "welcheSorte", "Welche Sorte magst du?", "¿Qué sabor te gusta?"),
  t("fragen", "rateMal", "Rate mal!", "¡Adivina!"),
  // vorlieben
  t("vorlieben", "amLiebsten", "Ich esse am liebsten …", "Lo que más me gusta comer es …"),
  t("vorlieben", "hoerstDuGern", "Hörst du gern Musik?", "¿Te gusta escuchar música?"),
  t("vorlieben", "malstDuGern", "Malst du gern?", "¿Te gusta pintar?"),
  t("vorlieben", "gefaellt", "Was gefällt dir?", "¿Qué te gusta?"),
  t("vorlieben", "gefaelltDir", "Gefällt es dir?", "¿Te gusta?"),
  t("vorlieben", "lieblingsfach", "das Lieblingsfach", "la asignatura favorita"),
  t("vorlieben", "lieblingssorte", "die Lieblingssorte", "el sabor favorito"),
  t("vorlieben", "lecker", "lecker", "rico"),
  t("vorlieben", "ichAuch", "Ich auch!", "¡Yo también!"),
  t("vorlieben", "ichAuchNicht", "Ich auch nicht.", "Yo tampoco."),
  t("vorlieben", "werden", "Ich möchte … werden.", "Quiero ser …"),
  // gefuehle
  t("gefuehle", "angst", "Ich habe Angst vor …", "Me da miedo …"),
  t("gefuehle", "mutig", "Du bist mutig!", "¡Eres valiente!"),
  t("gefuehle", "sichTrauen", "Heute traue ich mich!", "¡Hoy me atrevo!"),
  t("gefuehle", "wussteNicht", "Das wusste ich nicht!", "¡No lo sabía!"),
  t("gefuehle", "vergessen", "Du hast es nicht vergessen!", "¡No lo has olvidado!"),
  t("gefuehle", "nichtGut", "Das ist nicht gut für …", "Eso no es bueno para …"),
  // spielen
  t("spielen", "spielstDu", "Spielst du mit mir?", "¿Juegas conmigo?"),
  t("spielen", "heuteNicht", "Heute nicht.", "Hoy no."),
  t("spielen", "verstecken", "Verstecken spielen", "jugar al escondite"),
  t("spielen", "zaehlen", "bis zehn zählen", "contar hasta diez"),
  t("spielen", "spazieren", "spazieren gehen", "ir de paseo"),
  t("spielen", "guteIdee", "Gute Idee!", "¡Buena idea!"),
  // weg
  t("weg", "ichSuche", "Ich suche …", "Busco …"),
  t("weg", "nachLinks", "nach links / nach rechts", "a la izquierda / a la derecha"),
  t("weg", "neben", "neben dem …, neben der …", "al lado del …, al lado de la …"),
  t("weg", "gleichHier", "Es ist gleich hier.", "Está justo aquí."),
  // alltag
  t("alltag", "kugel", "eine Kugel, zwei Kugeln", "una bola, dos bolas"),
  t("alltag", "leise", "leise", "en voz baja"),
  t("alltag", "wach", "Sie ist wach.", "Está despierta."),
  t("alltag", "winken", "winken", "saludar con la mano"),
  t("alltag", "streicheln", "Du darfst ihn streicheln.", "Puedes acariciarlo."),
  t("alltag", "mantel", "der Mantel", "el abrigo"),
  t("alltag", "lehrerin", "die Lehrerin", "la profesora"),
  t("alltag", "blaetter", "die Blätter", "las hojas"),
  // wuensche
  w("aufstehen", "Ich möchte aufstehen.", "Me gustaría levantarme."),
  w("sichAnziehen", "Ich möchte mich anziehen.", "Me gustaría vestirme."),
  w("zaehnePutzen", "Ich möchte Zähne putzen.", "Me gustaría cepillarme los dientes."),
  w("duschen", "Ich möchte duschen.", "Me gustaría ducharme."),
  w("einBuchLesen", "Ich möchte ein Buch lesen.", "Me gustaría leer un libro."),
  w("musikHoeren", "Ich möchte Musik hören.", "Me gustaría escuchar música."),
  w("schlafen", "Ich möchte schlafen.", "Me gustaría dormir."),
  w("zumHofGehen", "Ich möchte nach Hause gehen.", "Me gustaría volver a casa."),
  w("wasser", "Ich möchte Wasser trinken.", "Me gustaría beber agua."),
  w("milch", "Ich möchte Milch trinken.", "Me gustaría beber leche."),
  w("saft", "Ich möchte Saft trinken.", "Me gustaría beber jugo."),
  w("tee", "Ich möchte Tee trinken.", "Me gustaría beber té."),
  // bauernhof
  f('hunger', '… hat Hunger.', '… tiene hambre.'),
  f('durst', '… hat Durst.', '… tiene sed.'),
  f('schmutzig', '… ist schmutzig.', '… está sucio.'),
  f('traurig', '… ist traurig.', '… está triste.'),
  f('fuettern', 'füttern', 'dar de comer'),
  f('wasserGeben', 'Wasser geben', 'dar agua'),
  f('baden', 'baden', 'bañar'),
  f('streicheln', 'streicheln', 'acariciar'),
  f('kuh', 'Die Kuh macht Muh.', 'La vaca hace mu.'),
  f('schwein', 'Das Schwein macht Oink oink.', 'El cerdo hace oinc oinc.'),
  f('schaf', 'Das Schaf macht Mäh.', 'La oveja hace bee.'),
  f('huhn', 'Das Huhn macht Gack gack.', 'La gallina hace co-co.'),
  f('pferd', 'Das Pferd macht Wieher.', 'El caballo hace jiii.'),
  f('ziege', 'Die Ziege macht Meck meck.', 'La cabra hace mee.'),
  // mutmacher: encouragement cards (du) — Sofis Land's witch reads them
  card('schaffen', 'Du schaffst das!', '¡Tú puedes con esto!', ['phrase:witch-schaffen']),
  card('guterTag', 'Heute ist ein guter Tag.', 'Hoy es un buen día.', ['phrase:witch-guterTag']),
  card('schritte', 'Kleine Schritte sind auch Schritte.', 'Los pasos pequeños también son pasos.', ['phrase:witch-schritte']),
  card('stolz', 'Du darfst stolz auf dich sein.', 'Puedes estar orgullosa de ti.', ['phrase:witch-stolz']),
  card('fehler', 'Aus Fehlern lernst du viel.', 'De los errores aprendes mucho.', ['phrase:witch-fehler']),
  card('lachen', 'Dein Lachen macht andere froh.', 'Tu risa alegra a los demás.', ['phrase:witch-lachen']),
  card('probieren', 'Probier es einfach!', '¡Simplemente pruébalo!', ['phrase:witch-probieren']),
  card('regenbogen', 'Nach dem Regen kommt die Sonne.', 'Después de la lluvia sale el sol.', ['phrase:witch-regenbogen']),
  card('mutiger', 'Du bist mutiger, als du denkst.', 'Eres más valiente de lo que crees.', ['phrase:witch-mutiger']),
  card('nochmal', 'Morgen kannst du es noch einmal versuchen.', 'Mañana puedes intentarlo otra vez.', ['phrase:witch-nochmal']),
  card('einzigartig', 'Es gibt dich nur einmal.', 'Solo hay una como tú.', ['phrase:witch-einzigartig']),
  card('geduld', 'Blumen wachsen langsam. Du auch.', 'Las flores crecen despacio. Tú también.', ['phrase:witch-geduld']),
  card('ideen', 'Du hast tolle Ideen.', 'Tienes ideas geniales.', ['phrase:witch-ideen']),
  card('freunde', 'Gute Freunde helfen dir gern.', 'Los buenos amigos te ayudan con gusto.', ['phrase:witch-freunde']),
  card('herz', 'Dein Herz kennt den Weg.', 'Tu corazón conoce el camino.', ['phrase:witch-herz']),
  card('atmen', 'Atme tief ein. Alles wird gut.', 'Respira hondo. Todo irá bien.', ['phrase:witch-atmen']),
  // mutmacher: affirmations (ich) — Sofis Land's daily card
  ich("schoen", "Ich bin schön, so wie ich bin.", "Soy una persona hermosa tal como soy."),
  ich("fehler", "Ich darf Fehler machen.", "Puedo cometer errores."),
  ich("genug", "Ich bin genug.", "Soy suficiente."),
  ich("lernen", "Ich kann jeden Tag etwas Neues lernen.", "Puedo aprender algo nuevo cada día."),
  ich("mutig", "Ich bin mutig.", "Soy valiente."),
  ich("pause", "Ich darf eine Pause machen.", "Puedo tomarme un descanso."),
  ich("gefuehle", "Meine Gefühle sind wichtig.", "Mis sentimientos son importantes."),
  ich("wachsen", "Ich wachse in meinem eigenen Tempo.", "Crezco a mi propio ritmo."),
  ich("hilfe", "Ich darf um Hilfe bitten.", "Puedo pedir ayuda."),
  ich("freundlich", "Ich bin freundlich zu mir selbst.", "Me trato con amabilidad."),
  ich("stark", "Ich bin stark.", "Soy fuerte."),
  ich("wichtig", "Ich bin wichtig.", "Soy importante."),
  ich("richtig", "Ich bin richtig, so wie ich bin.", "Está bien ser como soy."),
  ich("glauben", "Ich glaube an mich.", "Creo en mí."),
  ich("liebe", "Ich liebe mich, so wie ich bin.", "Me quiero tal como soy."),
  ich("allein", "Ich bin nicht allein.", "No estoy a solas."),
  ich("wertvoll", "Ich bin wertvoll.", "Tengo valor."),
  ich("beweisen", "Ich muss niemandem etwas beweisen.", "No tengo que demostrarle nada a nadie."),
  // reagieren: answers to someone's news
  news("glueckwunsch", "Herzlichen Glückwunsch!", "¡Muchas felicidades!"),
  news("schoen", "Wie schön!", "¡Qué bonito!"),
  news("super", "Super!", "¡Genial!"),
  news("lustig", "Wie lustig!", "¡Qué gracioso!"),
  news("wunderschoen", "Wunderschön!", "¡Precioso!"),
  news("gemuetlich", "Wie gemütlich!", "¡Qué a gusto!"),
  news("zurueck", "Willkommen zurück!", "¡Bienvenida de vuelta!"),
  news("komme", "Toll! Ich komme!", "¡Genial! ¡Allí estaré!"),
  news("hierSchoen", "Schön, dass du hier bist!", "¡Qué bien que estés aquí!"),
  news("reise", "Gute Reise!", "¡Buen viaje!"),
  news("spass", "Viel Spaß!", "¡Que lo pases bien!"),
  news("besserung", "Gute Besserung!", "¡Que te mejores!"),
  news("glueck", "Viel Glück!", "¡Mucha suerte!"),
  news("leid", "Oh nein, das tut mir leid!", "¡Oh, no, lo siento!"),
  news("schaffst", "Oh nein! Du schaffst das!", "¡Oh, no! ¡Tú puedes!"),
  news("lecker", "Lecker!", "¡Qué rico!"),
  // taetigkeiten
  d("aufstehen", "aufstehen", "levantarse"),
  d("sichAnziehen", "sich anziehen", "vestirse"),
  d("zaehnePutzen", "Zähne putzen", "cepillarse los dientes"),
  d("sichKaemmen", "sich kämmen", "peinarse"),
  d("sichSchminken", "sich schminken", "maquillarse"),
  d("duschen", "duschen", "ducharse"),
  d("mitSpielzeugSpielen", "mit Spielzeug spielen", "jugar con juguetes"),
  d("geschenkeAuspacken", "die Geschenke auspacken", "abrir los regalos"),
  d("spielsachenAufraeumen", "die Spielsachen aufräumen", "recoger los juguetes"),
  d("freiSpielen", "frei spielen", "jugar libremente"),
  d("einBuchLesen", "ein Buch lesen", "leer un libro"),
  d("sichVerkleiden", "sich verkleiden", "disfrazarse"),
  d("badeanzugAnziehen", "den Badeanzug anziehen", "ponerse el vestido de baño"),
  d("schlafanzugAnziehen", "den Schlafanzug anziehen", "ponerse la pijama"),
  d("fernsehen", "fernsehen", "ver tele"),
  d("stereoAusschalten", "die Stereoanlage ausschalten", "apagar el equipo de música"),
  d("musikHoeren", "Musik hören", "escuchar música"),
  d("videospieleSpielen", "Videospiele spielen", "jugar videojuegos", ["activity:spielen"]),
  d("fruehstueckBacken", "etwas zum Frühstück backen", "hornear algo para el desayuno"),
  d("mittagessenZubereiten", "das Mittagessen zubereiten", "preparar el almuerzo"),
  d("abendessenKochen", "das Abendessen kochen", "cocinar la cena"),
  d("fruehstuecken", "frühstücken", "desayunar"),
  d("zuMittagEssen", "zu Mittag essen", "almorzar"),
  d("trinken", "trinken", "beber algo"),
  d("zuAbendEssen", "zu Abend essen", "cenar"),
  d("nachtischEssen", "Nachtisch essen", "comer postre"),
  d("schlafen", "schlafen", "dormir"),
  d("nickerchenMachen", "ein Nickerchen machen", "hacer una siesta"),
  d("wandDekorieren", "die Wand dekorieren", "decorar la pared", ["activity:wandDekorierenBedroom","activity:wandDekorierenBathroom","activity:wandDekorierenLivingRoom","activity:wandDekorierenKitchen","activity:wandDekorierenCorridor"]),
  d("bildAufhaengen", "ein Bild aufhängen", "colgar un cuadro", ["activity:bildAufhaengenBedroom","activity:bildAufhaengenBathroom","activity:bildAufhaengenLivingRoom","activity:bildAufhaengenKitchen","activity:bildAufhaengenCorridor"]),
  d("tuerOeffnen", "die Tür öffnen", "abrir la puerta"),
  d("tuerSchliessen", "die Tür schließen", "cerrar la puerta"),
  d("inDieStadtGehen", "in die Stadt gehen", "ir a la ciudad", ["activity:zurStrasseGehen"]),
  d("nachHauseGehen", "nach Hause gehen", "volver a casa", ["activity:zumHofGehen"]),
  d("rutschen", "rutschen", "tirarse por el tobogán"),
  d("schaukeln", "schaukeln", "columpiarse"),
  d("entenFuettern", "die Enten füttern", "alimentar a los patos"),
  d("imSandkastenSpielen", "im Sandkasten spielen", "jugar en la caja de arena"),
  d("blumenPflanzen", "Blumen pflanzen", "plantar flores"),
  d("blumenGiessen", "die Blumen gießen", "regar las flores"),
  d("gemuesePflanzen", "Gemüse pflanzen", "plantar verduras"),
  d("gemueseGiessen", "das Gemüse gießen", "regar las verduras"),
  d("gemueseErnten", "Gemüse ernten", "cosechar verduras"),
  d("fahrradFahren", "Fahrrad fahren", "andar en bicicleta"),
  d("imWasserSpielen", "im Wasser spielen", "jugar en el agua"),
  d("ballSpielen", "Ball spielen", "jugar a la pelota"),
  d("einBildMalen", "ein Bild malen", "pintar un cuadro"),
  d("karteZiehen", "eine Karte ziehen", "sacar una carta"),
  d("inDieZukunftSchauen", "in die Zukunft schauen", "ver el futuro"),
  d("tiereBesuchen", "die Tiere besuchen", "visitar a los animales"),
  d("aufDemBauernhofArbeiten", "auf dem Bauernhof arbeiten", "trabajar en la granja"),
  d("kuscheltierKaufen", "ein Kuscheltier kaufen", "comprar un peluche"),
  d("moebelAussuchen", "Möbel aussuchen", "elegir muebles", ["activity:moebelKaufen"]),
  d("zurSchuleGehen", "zur Schule gehen", "ir al colegio"),
  d("aufzugFahren", "mit dem Aufzug fahren", "usar el ascensor"),
  d("schulsachenKaufen", "Schulsachen kaufen", "comprar útiles escolares"),
  d("pipiMachen", "Pipi machen", "hacer pipí"),
  d("kackaMachen", "Kacka machen", "hacer popó"),
  d("kleidungKaufen", "Kleidung kaufen", "comprar ropa"),
  d("kostuemeKaufen", "Kostüme kaufen", "comprar disfraces", ["activity:disfracesKaufen"]),
  d("eisEssen", "ein Eis essen", "comer un helado"),
  d("zurAerztinGehen", "zur Ärztin gehen", "ir a la doctora"),
  d("fotosMachen", "Fotos machen", "hacer fotos"),
  d("imFlussSchwimmen", "im Fluss schwimmen", "nadar en el río"),
  d("inDerSchwimmhalleSchwimmen", "in der Schwimmhalle schwimmen", "nadar en la piscina cubierta"),
  d("badeanzugAusziehen", "den Badeanzug ausziehen", "quitarse el vestido de baño"),
  d("geschichteLesen", "eine Geschichte lesen", "leer un cuento"),
  // wetter
  wetter('sonnig', 'Die Sonne scheint.', 'Hace sol.'),
  wetter('bewoelkt', 'Es ist bewölkt.', 'Está nublado.'),
  wetter('regen', 'Es regnet.', 'Llueve.'),
  wetter('schnee', 'Es schneit.', 'Nieva.'),
  wetter('heiss', 'Es ist heiß.', 'Hace calor.'),
  wetter('warm', 'Es ist warm.', 'Hace buen tiempo.'),
  wetter('kuehl', 'Es ist kühl.', 'Hace fresco.'),
  wetter('kalt', 'Es ist kalt.', 'Hace frío.'),
  wetter('fruehling', 'der Frühling', 'la primavera'),
  wetter('sommer', 'der Sommer', 'el verano'),
  wetter('herbst', 'der Herbst', 'el otoño'),
  wetter('winter', 'der Winter', 'el invierno'),
  // zuhause (Sofis Land journals them as "furniture:<id>")
  home('bett', 'das Bett', 'la cama', ['furniture:bed']),
  home('kleiderschrank', 'der Kleiderschrank', 'el armario', ['furniture:closet']),
  home('buecherregal', 'das Bücherregal', 'la estantería', ['furniture:bookshelf']),
  home('spielzeugkiste', 'die Spielzeugkiste', 'el baúl de juguetes', ['furniture:toybox']),
  home('bettdecke', 'die Bettdecke', 'la cobija', ['furniture:bettdecke']),
  // aussehen: patterns and motifs ("pattern:<id>" in Sofis Land's journal;
  // der Stern is a word with a picture, words.js's shape:stern)
  look('glatt', 'glatt', 'liso'),
  look('gestreift', 'gestreift', 'a rayas', ['pattern:gestreift']),
  look('gepunktet', 'gepunktet', 'de lunares', ['pattern:gepunktet']),
  look('kariert', 'kariert', 'a cuadros', ['pattern:kariert']),
  look('herz', 'das Herz', 'el corazón', ['pattern:herz']),
  look('blume', 'die Blume', 'la flor', ['pattern:blume']),
  look('krone', 'die Krone', 'la corona'),
  // koerper
  body('kopf', 'der Kopf', 'la cabeza'),
  body('auge', 'das Auge', 'el ojo'),
  body('ohr', 'das Ohr', 'la oreja'),
  body('nase', 'die Nase', 'la nariz'),
  body('mund', 'der Mund', 'la boca'),
  body('arm', 'der Arm', 'el brazo'),
  body('hand', 'die Hand', 'la mano'),
  body('bauch', 'der Bauch', 'la barriga'),
  body('bein', 'das Bein', 'la pierna'),
  body('fuss', 'der Fuß', 'el pie'),
];

const byKey = new Map(PHRASES.flatMap((p) => [[p.key, p], ...(p.aliases ?? []).map((a) => [a, p])]));
// The phrase for a key or an alias (null if it isn't a universe phrase).
export function phraseFor(key) { return byKey.get(key) ?? null; }
// A conversation phrase by its short id: talkPhrase("wieHeisstDu").
export function talkPhrase(id) { return byKey.get(`phrase:talk.${id}`) ?? null; }

export function listPhrases({ category, categories } = {}) {
  const wanted = categories ?? (category ? [category] : null);
  return PHRASES.filter((p) => !wanted || wanted.includes(p.category));
}
