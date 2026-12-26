// Shared phrases of the Sofis Land universe: short German sentences and
// chunks for talking, with their Spanish meaning. No pictures: apps show
// the text and say it (speech synthesis). Keys are stable forever and are
// the same in every app's journal, so progress can be shared (progress.js).
//
// A phrase: { key, category, de, es }. "…" marks a gap the speaker fills
// ("Ich heiße …"). Conversation phrases are "phrase:talk.<id>"; the daily
// wishes ("Ich möchte …") are "phrase:<id>"; the farm's are "phrase:farm.<id>"
// (what animals need, what you do for them, what they say).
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
];

const t = (category, id, de, es) => ({ key: `phrase:talk.${id}`, category, de, es });
const w = (id, de, es) => ({ key: `phrase:${id}`, category: 'wuensche', de, es });
const f = (id, de, es) => ({ key: `phrase:farm.${id}`, category: 'bauernhof', de, es });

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
];

const byKey = new Map(PHRASES.map((p) => [p.key, p]));
// The phrase for a key (null if it isn't a universe phrase).
export function phraseFor(key) { return byKey.get(key) ?? null; }
// A conversation phrase by its short id: talkPhrase("wieHeisstDu").
export function talkPhrase(id) { return byKey.get(`phrase:talk.${id}`) ?? null; }

export function listPhrases({ category, categories } = {}) {
  const wanted = categories ?? (category ? [category] : null);
  return PHRASES.filter((p) => !wanted || wanted.includes(p.category));
}
