// sofis-land-vocab: the shared vocabulary of the Sofis Land universe.
// Words (German + Spanish) with one procedural picture each, phrases, and progress
// shared by every app on the same origin. See README.md.
export { WORDS, CATEGORIES, wordFor, resolveKey, listWords, randomWords } from './src/words.js';
export { PHRASES, PHRASE_CATEGORIES, phraseFor, talkPhrase, listPhrases } from './src/phrases.js';
export { drawWord, hasPicture, NEUTRAL } from './src/draw.js';
export { createProgress, PROGRESS_KEY } from './src/progress.js';
export { COLORS } from './src/data/colors.js';
export { CLOTHING_CATEGORIES, ALL_CLOTHING, SWIMSUIT } from './src/data/clothing.js';
