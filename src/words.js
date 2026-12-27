// The shared vocabulary of the Sofis Land universe: every word here has a
// picture (drawWord) and the same key in every app, so progress can be
// shared (progress.js). German is the target language, Spanish the help.
//
// A word: { key, category, de, es, article?, noun?, plural?, aliases? }
// - key: "<category>:<id>", stable forever (saved progress uses it).
// - de: how a card shows it, nouns with their article ("die Suppe").
// - article + noun + plural: the parts, for apps that build sentences.
//   A noun used in the plural (die Nudeln) has article "die" and plural
//   equal to noun, with `pluralOnly: true`.
// - aliases: other keys that name the same word in an app's journal
//   (Sofis Land's catalogs: "recipes:suppe", "plush:hase", …).
// Wording conventions: Sofis Land docs/VocabularyList.md (A1).
import { COLORS } from './data/colors.js';
import { ALL_CLOTHING, SWIMSUIT } from './data/clothing.js';

export const CATEGORIES = [
  { id: 'color', de: 'die Farben', es: 'colores' },
  { id: 'number', de: 'die Zahlen', es: 'números' },
  { id: 'shape', de: 'die Formen', es: 'formas' },
  { id: 'fruit', de: 'das Obst', es: 'frutas' },
  { id: 'food', de: 'das Essen', es: 'comida' },
  { id: 'drink', de: 'die Getränke', es: 'bebidas' },
  { id: 'animal', de: 'die Tiere', es: 'animales' },
  { id: 'toy', de: 'das Spielzeug', es: 'juguetes' },
  { id: 'clothing', de: 'die Kleidung', es: 'ropa' },
  { id: 'nature', de: 'die Natur', es: 'naturaleza' },
  { id: 'farm', de: 'der Bauernhof', es: 'la granja' },
  { id: 'garden', de: 'der Garten', es: 'el jardín' },
];

// [id, article, noun, plural, es, extra]
const noun = (category, id, article, nounWord, plural, es, extra = {}) => ({
  key: `${category}:${id}`, category, de: `${article} ${nounWord}`, es, article, noun: nounWord,
  ...(plural ? { plural } : {}), ...extra,
});
const pl = (category, id, nounWord, es, extra = {}) => noun(category, id, 'die', nounWord, nounWord, es, { pluralOnly: true, ...extra });

export const WORDS = [
  ...COLORS.map((c) => ({ key: `color:${c.id}`, category: 'color', de: c.word, es: c.translation, hex: c.hex })),

  ...[['eins', 'uno', 1], ['zwei', 'dos', 2], ['drei', 'tres', 3], ['vier', 'cuatro', 4]]
    .map(([id, es, count]) => ({ key: `number:${id}`, category: 'number', de: id, es, count })),

  noun('shape', 'kreis', 'der', 'Kreis', 'Kreise', 'el círculo'),
  noun('shape', 'quadrat', 'das', 'Quadrat', 'Quadrate', 'el cuadrado'),
  noun('shape', 'dreieck', 'das', 'Dreieck', 'Dreiecke', 'el triángulo'),
  noun('shape', 'stern', 'der', 'Stern', 'Sterne', 'la estrella', { aliases: ['squishyShape:stern', 'pattern:stern'] }),

  noun('fruit', 'apfel', 'der', 'Apfel', 'Äpfel', 'la manzana'),
  noun('fruit', 'banane', 'die', 'Banane', 'Bananen', 'el plátano'),
  noun('fruit', 'erdbeere', 'die', 'Erdbeere', 'Erdbeeren', 'la fresa'),
  noun('fruit', 'orange', 'die', 'Orange', 'Orangen', 'la naranja'),
  noun('fruit', 'zitrone', 'die', 'Zitrone', 'Zitronen', 'el limón'),
  noun('fruit', 'himbeere', 'die', 'Himbeere', 'Himbeeren', 'la frambuesa'),
  noun('fruit', 'kokosnuss', 'die', 'Kokosnuss', 'Kokosnüsse', 'el coco'),

  noun('food', 'brot', 'das', 'Brot', 'Brote', 'el pan', { aliases: ['breakfastRecipes:brot'] }),
  pl('food', 'broetchen', 'Brötchen', 'los panecillos', { aliases: ['breakfastRecipes:broetchen'] }),
  pl('food', 'waffeln', 'Waffeln', 'los waffles', { aliases: ['breakfastRecipes:waffeln'] }),
  pl('food', 'muffins', 'Muffins', 'los muffins', { aliases: ['breakfastRecipes:muffins'] }),
  noun('food', 'suppe', 'die', 'Suppe', 'Suppen', 'la sopa', { aliases: ['lunchRecipes:suppe', 'recipes:suppe'] }),
  pl('food', 'nudeln', 'Nudeln', 'los fideos', { aliases: ['lunchRecipes:nudeln', 'recipes:nudeln'] }),
  noun('food', 'reis', 'der', 'Reis', null, 'el arroz', { aliases: ['lunchRecipes:reis'] }),
  noun('food', 'salat', 'der', 'Salat', 'Salate', 'la ensalada', { aliases: ['lunchRecipes:salat'] }),
  pl('food', 'pfannkuchen', 'Pfannkuchen', 'los panqueques', { aliases: ['recipes:pfannkuchen'] }),
  noun('food', 'kuchen', 'der', 'Kuchen', 'Kuchen', 'el pastel', { aliases: ['recipes:kuchen', 'desserts:kuchen'] }),
  noun('food', 'eis', 'das', 'Eis', null, 'el helado', { aliases: ['desserts:eis'] }),
  pl('food', 'kekse', 'Kekse', 'las galletas', { aliases: ['desserts:kekse'] }),
  noun('food', 'obst', 'das', 'Obst', null, 'la fruta', { aliases: ['desserts:obst'] }),
  noun('food', 'sushi', 'das', 'Sushi', null, 'el sushi', { aliases: ['restaurantDishes:sushi'] }),
  pl('food', 'ramen', 'Ramen', 'el ramen', { aliases: ['restaurantDishes:ramen'] }),

  noun('drink', 'wasser', 'das', 'Wasser', null, 'el agua', { aliases: ['drinks:wasser'] }),
  noun('drink', 'milch', 'die', 'Milch', null, 'la leche', { aliases: ['drinks:milch'] }),
  noun('drink', 'saft', 'der', 'Saft', 'Säfte', 'el jugo', { aliases: ['drinks:saft'] }),
  noun('drink', 'tee', 'der', 'Tee', 'Tees', 'el té', { aliases: ['drinks:tee'] }),

  noun('animal', 'hund', 'der', 'Hund', 'Hunde', 'el perro'),
  noun('animal', 'katze', 'die', 'Katze', 'Katzen', 'el gato'),
  noun('animal', 'hase', 'der', 'Hase', 'Hasen', 'el conejo', { aliases: ['plush:hase'] }),
  noun('animal', 'fuchs', 'der', 'Fuchs', 'Füchse', 'el zorro', { aliases: ['plush:fuchs'] }),
  noun('animal', 'panda', 'der', 'Panda', 'Pandas', 'el panda', { aliases: ['plush:panda'] }),
  noun('animal', 'pinguin', 'der', 'Pinguin', 'Pinguine', 'el pingüino', { aliases: ['plush:pinguin'] }),
  noun('animal', 'fisch', 'der', 'Fisch', 'Fische', 'el pez'),
  noun('animal', 'wal', 'der', 'Wal', 'Wale', 'la ballena'),
  noun('animal', 'krabbe', 'die', 'Krabbe', 'Krabben', 'el cangrejo'),
  noun('animal', 'qualle', 'die', 'Qualle', 'Quallen', 'la medusa'),
  noun('animal', 'ente', 'die', 'Ente', 'Enten', 'el pato'),
  noun('animal', 'eule', 'die', 'Eule', 'Eulen', 'el búho'),
  noun('animal', 'papagei', 'der', 'Papagei', 'Papageien', 'el loro'),
  noun('animal', 'flamingo', 'der', 'Flamingo', 'Flamingos', 'el flamenco'),
  noun('animal', 'kuh', 'die', 'Kuh', 'Kühe', 'la vaca'),
  noun('animal', 'schwein', 'das', 'Schwein', 'Schweine', 'el cerdo'),
  noun('animal', 'schaf', 'das', 'Schaf', 'Schafe', 'la oveja'),
  noun('animal', 'huhn', 'das', 'Huhn', 'Hühner', 'la gallina'),
  noun('animal', 'pferd', 'das', 'Pferd', 'Pferde', 'el caballo'),
  noun('animal', 'ziege', 'die', 'Ziege', 'Ziegen', 'la cabra'),
  noun('animal', 'dinosaurier', 'der', 'Dinosaurier', 'Dinosaurier', 'el dinosaurio', { aliases: ['plush:dinosaurier'] }),
  noun('animal', 'einhorn', 'das', 'Einhorn', 'Einhörner', 'el unicornio'),

  noun('toy', 'ball', 'der', 'Ball', 'Bälle', 'la pelota', { aliases: ['toys:ball'] }),
  noun('toy', 'puppe', 'die', 'Puppe', 'Puppen', 'la muñeca', { aliases: ['toys:puppe'] }),
  noun('toy', 'auto', 'das', 'Spielzeugauto', 'Spielzeugautos', 'el carro de juguete', { aliases: ['toys:auto'] }),
  pl('toy', 'bauklotze', 'Bauklötze', 'los bloques', { aliases: ['toys:bauklotze'] }),
  noun('toy', 'teddybaer', 'der', 'Teddybär', 'Teddybären', 'el oso de peluche', { aliases: ['toys:teddybaer', 'plush:teddybaer'] }),

  ...[...ALL_CLOTHING, SWIMSUIT].map((c) => ({
    key: `clothing:${c.id}`, category: 'clothing', de: `${c.article} ${c.word}`, es: `${c.translation}`,
    article: c.article, noun: c.word, plural: c.plural,
  })),

  noun('nature', 'pflanze', 'die', 'Pflanze', 'Pflanzen', 'la planta'),
  noun('nature', 'busch', 'der', 'Busch', 'Büsche', 'el arbusto'),

  noun('farm', 'scheune', 'die', 'Scheune', 'Scheunen', 'el granero'),
  noun('farm', 'traktor', 'der', 'Traktor', 'Traktoren', 'el tractor'),
  noun('farm', 'heu', 'das', 'Heu', null, 'el heno'),
  noun('farm', 'futter', 'das', 'Futter', null, 'el pienso'),
  noun('farm', 'eimer', 'der', 'Eimer', 'Eimer', 'el cubo'),
  noun('farm', 'schwamm', 'der', 'Schwamm', 'Schwämme', 'la esponja'),

  noun('garden', 'rose', 'die', 'Rose', 'Rosen', 'la rosa', { aliases: ['flower:rose'] }),
  noun('garden', 'tulpe', 'die', 'Tulpe', 'Tulpen', 'el tulipán', { aliases: ['flower:tulpe'] }),
  noun('garden', 'sonnenblume', 'die', 'Sonnenblume', 'Sonnenblumen', 'el girasol', { aliases: ['flower:sonnenblume'] }),
  noun('garden', 'karotte', 'die', 'Karotte', 'Karotten', 'la zanahoria', { aliases: ['vegetable:karotte'] }),
  noun('garden', 'tomate', 'die', 'Tomate', 'Tomaten', 'el tomate', { aliases: ['vegetable:tomate'] }),
  noun('garden', 'kartoffel', 'die', 'Kartoffel', 'Kartoffeln', 'la papa', { aliases: ['vegetable:kartoffel'] }),
  noun('garden', 'salat', 'der', 'Salat', 'Salate', 'la lechuga', { aliases: ['vegetable:salat'] }),
];

const byKey = new Map();
for (const w of WORDS) {
  byKey.set(w.key, w);
  for (const alias of w.aliases ?? []) byKey.set(alias, w);
}

// The word for a key or one of its aliases (null if it isn't a universe word).
export function wordFor(key) { return byKey.get(key) ?? null; }
// The universe key for an app's key: "recipes:suppe" → "food:suppe".
export function resolveKey(key) { return byKey.get(key)?.key ?? null; }

export function listWords({ category, categories, exclude } = {}) {
  const wanted = categories ?? (category ? [category] : null);
  const skip = new Set(exclude ?? []);
  return WORDS.filter((w) => (!wanted || wanted.includes(w.category)) && !skip.has(w.key));
}

// `count` different words at random (for a memory game, a quiz…). `random`
// can be a seeded generator returning [0, 1).
export function randomWords(count, options = {}, random = Math.random) {
  const pool = listWords(options);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}
