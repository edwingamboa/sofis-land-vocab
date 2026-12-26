// Shared progress across the apps of the Sofis Land universe. Apps served
// from the same origin (all of https://edwingamboa.github.io/…) share
// localStorage, so one key holds what each app has practiced:
//
//   localStorage["sofis-universe-vocab"] = {
//     version: 1,
//     words: { "animal:kuh": { "memory": { seen, correct, wrong, last }, "sofis-land": {…} } }
//   }
//
// Each app writes only its own counts (setAppProgress / record), so writing
// again never double counts; totals add the apps up. Only universe words
// and phrases are kept (word aliases resolve to their universe key).
import { resolveKey as resolveWordKey } from './words.js';
import { phraseFor } from './phrases.js';

// Words (with aliases) and phrases share one key space.
const resolveKey = (key) => resolveWordKey(key) ?? phraseFor(key)?.key ?? null;

export const PROGRESS_KEY = 'sofis-universe-vocab';
const VERSION = 1;

function defaultStorage() {
  try { return globalThis.localStorage ?? null; } catch { return null; }
}

function read(storage) {
  try {
    const data = JSON.parse(storage?.getItem(PROGRESS_KEY) ?? 'null');
    if (data?.version === VERSION && data.words && typeof data.words === 'object') return data;
  } catch { /* unreadable: start over */ }
  return { version: VERSION, words: {} };
}
function write(storage, data) {
  if (!storage) return false;
  try { storage.setItem(PROGRESS_KEY, JSON.stringify(data)); return true; } catch { return false; }
}
const count = (n) => (Number.isSafeInteger(n) && n > 0 ? n : 0);
const today = () => new Date().toISOString().slice(0, 10);

export function createProgress(app, storage = defaultStorage()) {
  if (!app || typeof app !== 'string') throw new Error('createProgress needs the app id, e.g. "memory"');

  // Replaces this app's counts for many words at once: entries is an
  // iterable of [key, {seen, correct, wrong}] (e.g. an app's journal Map).
  // Keys that aren't universe words are skipped. Returns how many were kept.
  function setAppProgress(entries) {
    // Several app keys can name one word (aliases): keep the larger counts.
    const incoming = new Map();
    for (const [rawKey, entry] of entries) {
      const key = resolveKey(rawKey);
      if (!key || !entry) continue;
      const prev = incoming.get(key) ?? { seen: 0, correct: 0, wrong: 0 };
      incoming.set(key, {
        seen: Math.max(prev.seen, count(entry.seen)),
        correct: Math.max(prev.correct, count(entry.correct)),
        wrong: Math.max(prev.wrong, count(entry.wrong)),
      });
    }
    const data = read(storage);
    for (const [key, mine] of incoming) {
      const words = (data.words[key] ??= {});
      const before = words[app];
      const same = before && before.seen === mine.seen && before.correct === mine.correct && before.wrong === mine.wrong;
      words[app] = { ...mine, last: same ? before.last : today() };
    }
    write(storage, data);
    return incoming.size;
  }

  // One practice of one word: seen +1, and correct or wrong +1 if given.
  function record(rawKey, { correct = false, wrong = false } = {}) {
    const key = resolveKey(rawKey);
    if (!key) return false;
    const data = read(storage);
    const words = (data.words[key] ??= {});
    const mine = words[app] ?? { seen: 0, correct: 0, wrong: 0 };
    words[app] = { seen: mine.seen + 1, correct: mine.correct + (correct ? 1 : 0), wrong: mine.wrong + (wrong ? 1 : 0), last: today() };
    return write(storage, data);
  }

  // Totals for one word across every app, plus which apps practiced it.
  function word(rawKey) {
    const key = resolveKey(rawKey);
    const apps = key ? read(storage).words[key] ?? {} : {};
    const total = { key, seen: 0, correct: 0, wrong: 0, apps: Object.keys(apps) };
    for (const p of Object.values(apps)) { total.seen += p.seen; total.correct += p.correct; total.wrong += p.wrong; }
    return total;
  }

  // Every word practiced somewhere, with totals. `elsewhere: true` keeps
  // only words another app has practiced.
  function words({ elsewhere = false } = {}) {
    const all = read(storage).words;
    return Object.keys(all)
      .filter((key) => !elsewhere || Object.keys(all[key]).some((a) => a !== app))
      .map(word);
  }

  return { app, setAppProgress, record, word, words };
}
