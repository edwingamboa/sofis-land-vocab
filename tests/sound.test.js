import test from 'node:test';
import assert from 'node:assert/strict';
import { silentWav, preferMediaPlayback, unmuteSilentSwitch } from '../src/sound.js';

test('the silent WAV is a valid, silent RIFF file', () => {
  const wav = silentWav(100);
  const ascii = (a, b) => String.fromCharCode(...wav.slice(a, b));
  assert.equal(ascii(0, 4), 'RIFF');
  assert.equal(ascii(8, 16), 'WAVEfmt ');
  assert.equal(ascii(36, 40), 'data');
  assert.equal(wav.length, 144);
  assert.ok(wav.slice(44).every((b) => b === 128));
});

test('asks Safari for media playback where the Audio Session API exists', () => {
  const nav = { audioSession: { type: 'auto' }, userAgent: 'iPhone' };
  assert.equal(preferMediaPlayback({}, nav), 'audioSession');
  assert.equal(nav.audioSession.type, 'playback');
});

test('does nothing in browsers that are not on an iPhone or iPad', () => {
  assert.equal(preferMediaPlayback({}, { userAgent: 'Mozilla/5.0 (X11; Linux x86_64)' }), null);
});

test('waits for the first tap or key, once', () => {
  const listeners = [];
  const doc = { addEventListener: (type, fn) => listeners.push({ type, fn }), removeEventListener: (type, fn) => { const i = listeners.findIndex((l) => l.type === type && l.fn === fn); if (i >= 0) listeners.splice(i, 1); } };
  unmuteSilentSwitch(doc);
  assert.deepEqual(listeners.map((l) => l.type), ['pointerdown', 'keydown']);
  listeners[0].fn();
  assert.equal(listeners.length, 0, 'both listeners removed after the first gesture');
});
