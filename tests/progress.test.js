import test from 'node:test';
import assert from 'node:assert/strict';
import { createProgress, PROGRESS_KEY } from '../index.js';

function memoryStorage() {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), map: m };
}

test('each app writes its own counts; totals add up; rewriting never double counts', () => {
  const storage = memoryStorage();
  const land = createProgress('sofis-land', storage), memory = createProgress('memory', storage);
  land.setAppProgress(new Map([['recipes:suppe', { seen: 3, correct: 2 }], ['lunchRecipes:suppe', { seen: 5, wrong: 1 }], ['activity:eisArbeiten', { seen: 9 }]]));
  land.setAppProgress([['recipes:suppe', { seen: 3, correct: 2 }], ['lunchRecipes:suppe', { seen: 5, wrong: 1 }]]);
  memory.record('food:suppe', { correct: true });
  const soup = memory.word('food:suppe');
  assert.deepEqual({ seen: soup.seen, correct: soup.correct, wrong: soup.wrong }, { seen: 6, correct: 3, wrong: 1 });
  assert.deepEqual(soup.apps.sort(), ['memory', 'sofis-land']);
  assert.equal(land.words({ elsewhere: true }).length, 1);
  assert.equal(memory.words({ elsewhere: true }).length, 1);
  assert.ok(!JSON.parse(storage.getItem(PROGRESS_KEY)).words['activity:eisArbeiten']);
});

test('broken or missing storage never throws', () => {
  const storage = memoryStorage(); storage.setItem(PROGRESS_KEY, '{oops');
  const p = createProgress('memory', storage);
  assert.equal(p.word('color:rot').seen, 0);
  assert.equal(p.record('color:rot'), true);
  const none = createProgress('memory', null);
  assert.equal(none.record('color:rot'), false);
  assert.deepEqual(none.words(), []);
  assert.throws(() => createProgress(''));
});
