import test from 'node:test';
import assert from 'node:assert/strict';
import { PHRASES, PHRASE_CATEGORIES, phraseFor, talkPhrase, listPhrases, WORDS, createProgress } from '../index.js';

test('phrases have unique keys, a known category, German and Spanish', () => {
  const cats = new Set(PHRASE_CATEGORIES.map((c) => c.id)), keys = new Set();
  for (const p of PHRASES) {
    assert.match(p.key, /^phrase:((talk|farm|card|ich|news|do|weather|home|look|body)\.)?[a-zA-Z]+$/, p.key);
    assert.ok(!keys.has(p.key), p.key); keys.add(p.key);
    assert.ok(cats.has(p.category), p.key);
    assert.ok(p.de.trim() && p.es.trim(), p.key);
  }
  assert.ok(!WORDS.some((w) => keys.has(w.key)), 'no word shares a phrase key');
  const wordKeys = new Set(WORDS.flatMap((w) => [w.key, ...(w.aliases ?? [])])), aliases = new Set();
  for (const p of PHRASES) for (const a of p.aliases ?? []) {
    assert.ok(!keys.has(a) && !aliases.has(a) && !wordKeys.has(a), `alias ${a} clashes`); aliases.add(a);
  }
  for (const c of PHRASE_CATEGORIES) assert.ok(listPhrases({ category: c.id }).length > 0, c.id);
});

test('lookup and wishes', () => {
  assert.equal(talkPhrase('wieHeisstDu').de, 'Wie heißt du?');
  assert.equal(phraseFor('phrase:aufstehen').es, 'Me gustaría levantarme.');
  for (const p of listPhrases({ category: 'wuensche' })) assert.match(p.de, /^Ich möchte .+\.$/);
  assert.equal(phraseFor('phrase:nope'), null);
  // aliases: an app's own journal keys
  assert.equal(phraseFor('activity:zaehnePutzen').key, 'phrase:do.zaehnePutzen');
  assert.equal(phraseFor('activity:wandDekorierenKitchen').de, 'die Wand dekorieren');
  assert.equal(phraseFor('phrase:witch-atmen').key, 'phrase:card.atmen');
  assert.equal(phraseFor('furniture:bed').de, 'das Bett');
  assert.equal(phraseFor('pattern:gestreift').de, 'gestreift');
});

test('phrases count in the shared progress', () => {
  const m = new Map(), storage = { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
  const p = createProgress('memory', storage);
  assert.equal(p.record('phrase:talk.freutMich', { correct: true }), true);
  assert.equal(p.word('phrase:talk.freutMich').correct, 1);
  assert.equal(p.record('phrase:talk.gibtsNicht'), false);
  p.record('activity:zaehnePutzen', { correct: true });
  assert.equal(p.word('phrase:do.zaehnePutzen').correct, 1, 'an alias counts for its phrase');
});
