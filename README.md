# sofis-land-vocab

The shared vocabulary of the **Sofis Land** universe: German words with
their Spanish meaning and one procedural picture each, short phrases, and
progress shared by every app. Sofis Land (the life-sim game) uses it, and
any other game of the universe (memory, vocabulary quizzes…) can use it the
same way, so all apps teach the same words, draw them the same way and
know what the player already practiced elsewhere.

- **105 words** in 12 categories: colors, numbers, shapes, fruit, food,
  drinks, animals, toys, clothing, nature, the farm, the garden (flowers
  and vegetables). Nouns carry article and plural.
- **231 phrases** in 17 categories: introducing yourself, politeness,
  questions, likes, feelings, playing, giving directions, everyday life,
  "Ich möchte …" wishes, on the farm, encouragement (cards and "Ich …"
  affirmations), answering news ("Gute Besserung!"), everyday activities
  ("Zähne putzen"), the weather and seasons, furniture, and what things
  look like (patterns and motifs), the body. No pictures: show the text and say it.
  Words that have no picture yet (das Bett, gestreift) are phrases too.
- **Pictures are code**: Canvas 2D drawings, no image files. `drawWord`
  paints any word into any canvas at any size.
- **No dependencies**, plain ES modules: works with Vite, any bundler, or
  straight in the browser.

Browse everything in the gallery: open `gallery/index.html` through any
static server (it is also deployed to this repo's GitHub Pages). Each word
there has a «PNG para imprimir» button: the drawing alone at 2400 px
(20 cm at 300 ppi) on a transparent background, for books and print. Its header shows the date and
time of the push it was published from and offers newer versions; the Pages
workflow stamps them, so a local copy shows neither.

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
  `countingHand.js` (fingers counted the German way, thumb first; a fractional count catches a finger rising, for animation), `flowers.js` (any flower color and growth stage:
  `drawFlower(ctx, x, y, id, hex, stage)`, `drawFlowerIcon`, `BLOOM_STAGE`),
  `vegetables.js` (`drawVegetablePlant` by stage, `drawVegetable`).

## Phrases

```js
import { listPhrases, phraseFor, talkPhrase } from 'sofis-land-vocab';

talkPhrase('wieHeisstDu');      // { key: 'phrase:talk.wieHeisstDu', category: 'kennenlernen', de: 'Wie heißt du?', es: '¿Cómo te llamas?' }
listPhrases({ category: 'wuensche' });   // "Ich möchte …" sentences
phraseFor('phrase:farm.kuh');   // { …, category: 'bauernhof', de: 'Die Kuh macht Muh.', es: 'La vaca hace mu.' }
```

Keys:

| Key | Category | Example |
| --- | --- | --- |
| `phrase:talk.<id>` | conversations (8 categories) | Wie heißt du? |
| `phrase:<id>` | `wuensche` | Ich möchte schlafen. |
| `phrase:farm.<id>` | `bauernhof` | … hat Hunger. |
| `phrase:card.<id>`, `phrase:ich.<id>` | `mutmacher` | Du schaffst das! / Ich bin mutig. |
| `phrase:news.<id>` | `reagieren` | Gute Besserung! |
| `phrase:do.<id>` | `taetigkeiten` | Zähne putzen |
| `phrase:weather.<id>` | `wetter` | Es regnet. / der Winter |
| `phrase:home.<id>` | `zuhause` | das Bett |
| `phrase:look.<id>` | `aussehen` | gestreift, die Krone |
| `phrase:body.<id>` | `koerper` | der Kopf, die Hand |

A phrase can have `aliases` like a word: other keys that name it in an
app's journal (Sofis Land's `activity:zaehnePutzen`, `furniture:bed`).
`phraseFor` and the shared progress resolve them.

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
  that name a universe word or phrase (Sofis Land's `recipes:suppe`,
  `activity:schlafen`) are resolved through their `aliases`.
- Apps on another origin (another domain, `localhost`) have their own
  storage: progress is shared only between apps served from the same origin.
- Storage that is missing, full or corrupt never throws.

## Sound on an iPhone in silent mode

Safari on iPhone and iPad mutes a page's Web Audio (and on some iOS
versions its speech) when the ringer's silent switch is on. Every app of
the universe should call this once at startup, so it sounds like a video
does; its own mute button stays the way to silence it:

```js
import { unmuteSilentSwitch } from 'sofis-land-vocab/sound';
unmuteSilentSwitch({ onUnlock: () => { /* resume your AudioContext */ } });
```

On the end of the first touch, click or key (iOS does not accept the start
of a touch for media) it sets `navigator.audioSession.type = "playback"`
(Safari on iOS 17+) and, on iPhone and iPad, loops a silent WAV in an
`<audio>` element and unlocks speech with a silent utterance; it retries on
the next gesture until the loop plays. Then
`onUnlock` lets the app suspend and resume an AudioContext it already
made. Other browsers are left as they are. Only a real iPhone can verify
it: switch on, tap, and the app should be heard.

## Rules for changing the catalog

- **Keys are forever.** Saved progress uses them. Never rename or reuse a
  key; to retire a word, keep it (or add its old key as an alias).
- New words need a picture (`drawWord` must paint it) and pass the tests;
  check them in the gallery at a small size and at print size.
- **Book-ready pictures.** Every drawing must hold up printed large, next
  to the others: one brown outline (`outlineColor`) about 2.6 units wide
  in the 120-unit square, flat fills with at most a soft shade or glint,
  rounded friendly shapes. Animals share the plushies' face (dark eyes with
  a white glint, a soft blush); four-legged animals stand on one ground
  line (`tvAnimals.js`). Clothing is laid flat, front view, on one shared
  silhouette per kind (`items.js`: tops, trousers); a fabric pattern lands
  on the torso. Keep the whole drawing inside its square.
- German at A1, nouns with article and plural, the conventions of Sofis
  Land's `docs/VocabularyList.md`. Spanish is the help language.
- Release: bump `version` in `package.json` (minor for new words,
  phrases or redrawn pictures, major for a breaking API change) and push to `main`. The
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
