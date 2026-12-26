# sofis-land-vocab

The shared vocabulary of the **Sofis Land** universe: German words with
their Spanish meaning and one procedural picture each, short phrases, and
progress shared by every app. Sofis Land (the life-sim game) uses it, and
any other game of the universe (memory, vocabulary quizzes…) can use it the
same way, so all apps teach the same words, draw them the same way and
know what the player already practiced elsewhere.

- **98 words** in 11 categories: colors, numbers, shapes, fruit, food,
  drinks, animals, toys, clothing, nature, the farm. Nouns carry article
  and plural.
- **84 phrases** in 10 categories (introducing yourself, politeness,
  questions, likes, feelings, playing, giving directions, everyday life,
  "Ich möchte …" wishes, on the farm). No pictures: show the text and say it.
- **Pictures are code**: Canvas 2D drawings, no image files. `drawWord`
  paints any word into any canvas at any size.
- **No dependencies**, plain ES modules: works with Vite, any bundler, or
  straight in the browser.

Browse everything in the gallery: open `gallery/index.html` through any
static server (it is also deployed to this repo's GitHub Pages).

## Install

As a dependency straight from GitHub, pinned to a released tag:

```json
"dependencies": {
  "sofis-land-vocab": "github:edwingamboa/sofis-land-vocab#v1.1.0"
}
```

`npm install`, then import it. To update, change the tag and reinstall.

Without a bundler, import the files from the Pages site:

```js
import { drawWord } from 'https://edwingamboa.github.io/sofis-land-vocab/index.js';
```

## Words and pictures

```js
import { listWords, randomWords, wordFor, drawWord } from 'sofis-land-vocab';

const canvas = document.querySelector('canvas');           // e.g. 240×240
drawWord(canvas.getContext('2d'), 'animal:kuh', 240);      // the cow, filling the canvas

wordFor('animal:kuh');
// { key: 'animal:kuh', category: 'animal', de: 'die Kuh', es: 'la vaca',
//   article: 'die', noun: 'Kuh', plural: 'Kühe' }

listWords({ category: 'fruit' });                           // all fruit
listWords({ categories: ['food', 'drink'], exclude: ['food:sushi'] });
randomWords(8, { category: 'animal' });                     // 8 different animals
randomWords(8, {}, seededRandom);                           // repeatable with your own [0,1) generator
```

- `drawWord(ctx, key, size, x = 0, y = 0)` paints into the square
  `(x, y)`–`(x + size, y + size)` and returns `false` (painting nothing) for
  a key that isn't a word. For a crisp picture, size the canvas in device
  pixels (e.g. a 120 CSS px canvas with `width = height = 240`).
- `hasPicture(key)`, `CATEGORIES` (with German and Spanish names),
  `COLORS` (with `hex`), `NEUTRAL` (the teal things are drawn in before a
  color is chosen).
- Clothing: `CLOTHING_CATEGORIES`, `ALL_CLOTHING`, `SWIMSUIT`, with plural
  and Spanish forms.
- The single drawings are also exported for apps that compose scenes:
  `sofis-land-vocab/render/shapes.js` (primitives), `items.js` (clothing,
  any color: `drawItemIcon(ctx, id, hex, size)`), `plushies.js`,
  `tvAnimals.js`, `objects.js`, `teaching.js`, `restaurant.js`,
  `countingHand.js`.

## Phrases

```js
import { listPhrases, phraseFor, talkPhrase } from 'sofis-land-vocab';

talkPhrase('wieHeisstDu');      // { key: 'phrase:talk.wieHeisstDu', category: 'kennenlernen', de: 'Wie heißt du?', es: '¿Cómo te llamas?' }
listPhrases({ category: 'wuensche' });   // "Ich möchte …" sentences
phraseFor('phrase:farm.kuh');   // { …, category: 'bauernhof', de: 'Die Kuh macht Muh.', es: 'La vaca hace mu.' }
```

Keys: `phrase:talk.<id>` (conversations), `phrase:<id>` (wishes),
`phrase:farm.<id>` (the farm: what animals say and need, what you do for
them).

"…" marks a gap the speaker fills ("Ich heiße …"). For audio, use the
browser's speech synthesis with `lang = 'de-DE'` (drop the "…").

## Shared progress

Every app on `https://edwingamboa.github.io/…` shares one `localStorage`,
so practice in one app shows up in the others:

```js
import { createProgress } from 'sofis-land-vocab';

const progress = createProgress('memory');          // your app's id
progress.record('animal:kuh', { correct: true });   // one practice
progress.record('phrase:talk.freutMich', { wrong: true });
progress.setAppProgress(myJournalMap);              // or write all your counts at once
progress.word('animal:kuh');   // { key, seen, correct, wrong, apps: ['memory', 'sofis-land'] }
progress.words({ elsewhere: true });   // practiced in other apps: good review candidates
```

- Stored under `localStorage["sofis-universe-vocab"]` (`PROGRESS_KEY`), as
  `{ version: 1, words: { key: { appId: { seen, correct, wrong, last } } } }`.
  Each app writes only its own counts, so writing again never double counts.
- Only universe words and phrases are stored. Keys of an app's own catalog
  that name a universe word (Sofis Land's `recipes:suppe`) are resolved
  through the word's `aliases`.
- Apps on another origin (another domain, `localhost`) have their own
  storage: progress is shared only between apps served from the same origin.
- Storage that is missing, full or corrupt never throws.

## Rules for changing the catalog

- **Keys are forever.** Saved progress uses them. Never rename or reuse a
  key; to retire a word, keep it (or add its old key as an alias).
- New words need a picture (`drawWord` must paint it) and pass the tests;
  check them in the gallery at a small size.
- German at A1, nouns with article and plural, the conventions of Sofis
  Land's `docs/VocabularyList.md`. Spanish is the help language.
- Release: bump `version` in `package.json` (minor for new words or
  phrases, major for a breaking API change) and push to `main`. The
  Release workflow (`.github/workflows/release.yml`) runs the tests, tags
  `vX.Y.Z` and publishes the GitHub release by itself; then update the tag
  in each app. Never tag by hand.

## Development

```bash
npm test                          # node --test tests/*.test.js
python3 -m http.server 5190       # then open http://localhost:5190/gallery/
```

To try a change inside an app before releasing, install it from a local
checkout as a copy (a symlink would sit outside the app's dev server root):

```bash
npm install ../sofis-land-vocab --install-links   # reinstall after each change
```
