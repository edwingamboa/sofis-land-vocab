import test from 'node:test';
import assert from 'node:assert/strict';
import { WORDS, CATEGORIES, wordFor, resolveKey, listWords, randomWords } from '../index.js';

test('every word has a unique key in a known category, German and Spanish', () => {
  const keys = new Set(), cats = new Set(CATEGORIES.map((c) => c.id));
  for (const w of WORDS) {
    assert.match(w.key, /^[a-z]+:[a-z0-9]+$/, w.key);
    assert.ok(!keys.has(w.key), `duplicate ${w.key}`); keys.add(w.key);
    assert.ok(cats.has(w.category), w.key);
    assert.equal(w.key.split(':')[0], w.category, w.key);
    assert.ok(w.de && w.es, w.key);
  }
});

test('nouns carry their article; plural-only nouns say so', () => {
  for (const w of WORDS.filter((x) => x.noun)) {
    assert.ok(['der', 'die', 'das'].includes(w.article), w.key);
    assert.equal(w.de, `${w.article} ${w.noun}`);
    if (w.pluralOnly) { assert.equal(w.article, 'die'); assert.equal(w.plural, w.noun); }
  }
});

test('aliases resolve to their word and never clash', () => {
  const seen = new Map();
  for (const w of WORDS) for (const a of w.aliases ?? []) {
    assert.ok(!seen.has(a), `${a} twice`); seen.set(a, w.key);
    assert.ok(!WORDS.some((x) => x.key === a), `${a} is also a key`);
  }
  assert.equal(resolveKey('recipes:suppe'), 'food:suppe');
  assert.equal(resolveKey('lunchRecipes:suppe'), 'food:suppe');
  assert.equal(wordFor('plush:hase').de, 'der Hase');
  assert.equal(resolveKey('activity:schlafen'), null);
  assert.equal(resolveKey('flower:rose'), 'garden:rose');
  assert.equal(resolveKey('vegetable:salat'), 'garden:salat');
});

test('listing and random picks', () => {
  assert.equal(listWords({ category: 'color' }).length, 10);
  assert.ok(listWords({ categories: ['fruit', 'drink'] }).every((w) => ['fruit', 'drink'].includes(w.category)));
  const picks = randomWords(8, { exclude: ['color:rot'] });
  assert.equal(new Set(picks.map((w) => w.key)).size, 8);
  assert.ok(!picks.some((w) => w.key === 'color:rot'));
  let s = 1; const seeded = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const a = randomWords(5, {}, seeded).map((w) => w.key); s = 1;
  assert.deepEqual(randomWords(5, {}, seeded).map((w) => w.key), a);
});
