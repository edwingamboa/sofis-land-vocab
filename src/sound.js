// Sound that the iPhone's silent switch does not mute, for every app of
// the Sofis Land universe. Safari on iPhone and iPad treats a page's sound
// as "ambient" by default, and the switch mutes that: Web Audio, and on
// some iOS versions speech too. Asking for "playback" makes the app sound
// like a video does. Listening is half of learning a language, so the
// apps should not go quiet because a phone is in silent mode; each app's
// own mute button is the way to silence it.
//
// unmuteSilentSwitch() waits for the first tap or key, because sound only
// starts after a gesture and the "playback" category stops other apps'
// audio once the page plays: asking on load would be too early.
//
// - Safari on iOS 17+: navigator.audioSession.type = "playback" (Audio
//   Session API). Other browsers have no such API and no such problem.
// - Older iOS: a silent half-second WAV, built in code, loops in an
//   <audio> element, which moves the page into the same media category.
//   It pauses while the page is hidden.

let started = false;
let silentLoop = null;

export function unmuteSilentSwitch(doc = globalThis.document) {
  if (started || !doc) return;
  started = true;
  const once = () => {
    for (const type of GESTURES) doc.removeEventListener(type, once, true);
    preferMediaPlayback(doc);
  };
  for (const type of GESTURES) doc.addEventListener(type, once, true);
}
const GESTURES = ["pointerdown", "keydown"];

export function preferMediaPlayback(doc = globalThis.document, nav = globalThis.navigator) {
  try {
    if (nav?.audioSession) { nav.audioSession.type = "playback"; return "audioSession"; }
  } catch { /* read-only in this browser */ }
  const appleTouch = /iP(hone|ad|od)/.test(nav?.userAgent ?? "") || (nav?.platform === "MacIntel" && nav?.maxTouchPoints > 1);
  if (!appleTouch || silentLoop || typeof Audio === "undefined") return null;
  silentLoop = new Audio(URL.createObjectURL(new Blob([silentWav()], { type: "audio/wav" })));
  silentLoop.loop = true;
  silentLoop.setAttribute("playsinline", "");
  silentLoop.play().catch(() => {});
  doc.addEventListener("visibilitychange", () => {
    if (doc.hidden) silentLoop.pause(); else silentLoop.play().catch(() => {});
  });
  return "silentLoop";
}

// Half a second of silence as a WAV file: 8 kHz, 8-bit mono.
export function silentWav(samples = 4000) {
  const bytes = new Uint8Array(44 + samples);
  const view = new DataView(bytes.buffer);
  const text = (at, str) => { for (let i = 0; i < str.length; i++) bytes[at + i] = str.charCodeAt(i); };
  text(0, "RIFF"); view.setUint32(4, 36 + samples, true); text(8, "WAVEfmt ");
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, 8000, true); view.setUint32(28, 8000, true);
  view.setUint16(32, 1, true); view.setUint16(34, 8, true);
  text(36, "data"); view.setUint32(40, samples, true);
  bytes.fill(128, 44); // in 8-bit audio, 128 is silence
  return bytes;
}
