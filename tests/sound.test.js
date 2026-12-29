import test from 'node:test';
import assert from 'node:assert/strict';
import { silentWav, preferMediaPlayback, unmuteSilentSwitch } from '../src/sound.js';

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15';

test('the silent WAV is a valid, silent 16-bit RIFF file', () => {
  const wav = silentWav(100);
  const ascii = (a, b) => String.fromCharCode(...wav.slice(a, b));
  assert.equal(ascii(0, 4), 'RIFF');
  assert.equal(ascii(8, 16), 'WAVEfmt ');
  assert.equal(ascii(36, 40), 'data');
  assert.equal(wav.length, 244);
  assert.ok(wav.slice(44).every((b) => b === 0));
});

test('asks for media playback where the Audio Session API exists', () => {
  const nav = { audioSession: { type: 'auto' }, userAgent: 'Mozilla/5.0 (Macintosh)' };
  assert.deepEqual(preferMediaPlayback({}, nav), { session: true, playing: null });
  assert.equal(nav.audioSession.type, 'playback');
});

test('does nothing in browsers that are not on an iPhone or iPad', () => {
  assert.equal(preferMediaPlayback({}, { userAgent: 'Mozilla/5.0 (X11; Linux x86_64)' }), null);
});

test('acts on the end of a touch, a click or a key, and stops listening once done', () => {
  const listeners = [];
  const doc = { addEventListener: (type, fn) => listeners.push({ type, fn }), removeEventListener: (type, fn) => { const i = listeners.findIndex((l) => l.type === type && l.fn === fn); if (i >= 0) listeners.splice(i, 1); } };
  let unlocked = 0;
  unmuteSilentSwitch({ onUnlock: () => unlocked++ }, doc, { userAgent: 'Linux' });
  assert.deepEqual(listeners.map((l) => l.type), ['touchend', 'click', 'keydown']);
  listeners[0].fn();
  assert.equal(listeners.length, 0, 'all listeners removed');
  assert.equal(unlocked, 1);
});
