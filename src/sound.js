// Sound that the iPhone's silent switch does not mute, for every app of
// the Sofis Land universe. Safari on iPhone and iPad treats a page's sound
// as "ambient" by default, and the switch mutes that: Web Audio, and on
// some iOS versions speech too. Listening is half of learning a language,
// so the apps should not go quiet because a phone is in silent mode; each
// app's own mute button is the way to silence it.
//
// unmuteSilentSwitch({ onUnlock }) acts on the first tap or key that
// Safari accepts for starting media (the end of a touch, a click or a key;
// not its start), and tries again on the next one until it worked:
//
// - navigator.audioSession.type = "playback" (Audio Session API, iOS 17+);
// - and, on iPhone and iPad whatever the version, a silent WAV built in
//   code looping in an <audio> element: playing media is what moves the
//   page into the media category on every iOS. It pauses while the page
//   is hidden and plays again when it is back.
// - speech is unlocked by saying nothing inside the same gesture, so the
//   app can speak later on its own;
// - onUnlock() then lets the app restart an AudioContext created before,
//   which can stay in the old category until it is resumed again.
//
// Done on a gesture, not on load: sound only starts after one, and the
// "playback" category stops other apps' audio once the page plays.

const GESTURES = ["touchend", "click", "keydown"];
let started = false;
let silentLoop = null;
let spokeOnce = false;

export function isAppleTouch(nav = globalThis.navigator) {
  return /iP(hone|ad|od)/.test(nav?.userAgent ?? "") || (nav?.platform === "MacIntel" && nav?.maxTouchPoints > 1);
}

export function unmuteSilentSwitch({ onUnlock } = {}, doc = globalThis.document, nav = globalThis.navigator) {
  if (started || !doc) return;
  started = true;
  let unlocked = false, trying = false;
  const done = () => {
    if (unlocked) return;
    unlocked = true;
    for (const type of GESTURES) doc.removeEventListener(type, attempt, true);
    onUnlock?.();
  };
  const attempt = () => {
    if (unlocked || trying) return;   // the touchend and click of one tap
    trying = true;
    const settle = (ok) => { trying = false; if (ok) done(); };
    const result = preferMediaPlayback(doc, nav);
    if (!result || !result.playing) return settle(true); // nothing more to start
    result.playing.then(() => settle(true), () => settle(false)); // else retry on the next gesture
  };
  for (const type of GESTURES) doc.addEventListener(type, attempt, true);
}

// Returns null where nothing is needed, else { session, playing } with the
// silent loop's play() promise.
export function preferMediaPlayback(doc = globalThis.document, nav = globalThis.navigator) {
  let session = false;
  try {
    if (nav?.audioSession) { nav.audioSession.type = "playback"; session = true; }
  } catch { /* read-only in this browser */ }
  if (!isAppleTouch(nav) || typeof Audio === "undefined") return session ? { session, playing: null } : null;
  if (!silentLoop) {
    silentLoop = new Audio(URL.createObjectURL(new Blob([silentWav()], { type: "audio/wav" })));
    silentLoop.loop = true;
    silentLoop.preload = "auto";
    silentLoop.setAttribute("playsinline", "");
    silentLoop.setAttribute("x-webkit-airplay", "deny");
    doc.addEventListener("visibilitychange", () => {
      if (doc.hidden) silentLoop.pause(); else silentLoop.play().catch(() => {});
    });
  }
  // Speech too: iOS lets a page speak on its own (a greeting from a timer)
  // only after it spoke once inside a gesture, so say nothing, silently.
  const synth = globalThis.speechSynthesis;
  if (synth && typeof SpeechSynthesisUtterance !== "undefined" && !spokeOnce) {
    spokeOnce = true;
    const hush = new SpeechSynthesisUtterance(" ");
    hush.volume = 0;
    synth.speak(hush);
  }
  const playing = silentLoop.play();
  return { session, playing: playing && typeof playing.then === "function" ? playing : Promise.resolve() };
}

// A quarter second of silence as a WAV file: 44.1 kHz, 16-bit mono, the
// format every iOS version plays.
export function silentWav(samples = 11025) {
  const bytes = new Uint8Array(44 + samples * 2);
  const view = new DataView(bytes.buffer);
  const text = (at, str) => { for (let i = 0; i < str.length; i++) bytes[at + i] = str.charCodeAt(i); };
  text(0, "RIFF"); view.setUint32(4, 36 + samples * 2, true); text(8, "WAVEfmt ");
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, 44100, true); view.setUint32(28, 88200, true);
  view.setUint16(32, 2, true); view.setUint16(34, 16, true);
  text(36, "data"); view.setUint32(40, samples * 2, true);
  return bytes; // 16-bit silence is all zeros
}
