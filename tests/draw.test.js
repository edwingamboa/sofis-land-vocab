// Every word draws (with a recording fake context) and unknown keys don't.
import test from 'node:test';
import assert from 'node:assert/strict';
import { WORDS, drawWord, hasPicture } from '../index.js';

function fakeContext() {
  const calls = [];
  const gradient = { addColorStop() {} };
  return new Proxy({ calls }, {
    get(target, prop) {
      if (prop in target) return target[prop];
      if (prop === 'createLinearGradient' || prop === 'createRadialGradient') return () => gradient;
      if (prop === 'measureText') return () => ({ width: 10 });
      return (...args) => { calls.push(prop); };
    },
    set(target, prop, value) { target[prop] = value; return true; },
  });
}

test('every word paints something', () => {
  for (const w of WORDS) {
    const ctx = fakeContext();
    assert.equal(drawWord(ctx, w.key, 120), true, w.key);
    const painted = ctx.calls.filter((c) => c === 'fill' || c === 'stroke').length;
    assert.ok(painted >= 2, `${w.key} painted ${painted}`);
    assert.equal(ctx.calls.filter((c) => c === 'save').length, ctx.calls.filter((c) => c === 'restore').length, `${w.key} save/restore`);
  }
});

test('aliases draw too; unknown keys draw nothing', () => {
  assert.equal(drawWord(fakeContext(), 'drinks:milch', 80), true);
  const ctx = fakeContext();
  assert.equal(drawWord(ctx, 'nope:nichts', 80), false);
  assert.equal(ctx.calls.length, 0);
  assert.equal(hasPicture('toys:ball'), true);
});
