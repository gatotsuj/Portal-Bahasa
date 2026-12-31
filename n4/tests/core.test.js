const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function loadCore() {
  const store = {};
  const spoken = [];
  const win = {
    localStorage: {
      getItem: (k) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: (k) => { delete store[k]; },
    },
    speechSynthesis: {
      cancel: () => {},
      getVoices: () => [{ lang: 'ja-JP', name: 'Google 日本語' }],
      speak: (u) => spoken.push(u),
    },
    SpeechSynthesisUtterance: function (text) {
      this.text = text;
      this.lang = '';
      this.rate = 0.9;
      this.pitch = 1;
      this.voice = null;
      this.onend = null;
      this.onerror = null;
    },
  };
  win.window = win;
  win.globalThis = win;

  for (const rel of ['js/storage.js', 'js/audio.js']) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    new Function('window', 'globalThis', 'SpeechSynthesisUtterance', code)(win, win, win.SpeechSynthesisUtterance);
  }
  return { win, store, spoken };
}

test('N4 storage creates default state, sanitizes quizHistory, and persists SRS', () => {
  const { win, store } = loadCore();
  const s = win.N4Go.storage.loadState('2026-12-31');
  assert.equal(s.streak, 1);
  assert.equal(s.showReading, true);

  win.N4Go.storage.rateVocabSrs(s, 'v1', 2, '2026-12-31');
  assert.equal(s.vocabSrs.v1.reps, 1);
  win.N4Go.storage.rateVocabSrs(s, 'v1', 2, '2027-01-01');
  assert.equal(s.vocabSrs.v1.reps, 2);
  assert.ok(s.masteredVocab.includes('v1'));

  const imported = win.N4Go.storage.importProgressJson(
    JSON.stringify({ masteredKanji: ['k1'], quizHistory: [null, { score: 120, total: 180, passed: true }] }),
    '2026-12-31'
  );
  assert.deepEqual(imported.masteredKanji, ['k1']);
  assert.equal(imported.quizHistory.length, 1);
  assert.ok(store.n4go_jlpt_progress_v1);
});

test('N4 audio selects ja-JP voice and invokes activeDialogOnDone on stop()', () => {
  const { win, spoken } = loadCore();
  win.N4Go.audio.speak('こんにちは');
  assert.equal(spoken[0].lang, 'ja-JP');
  assert.equal(spoken[0].voice.lang, 'ja-JP');

  let done = 0;
  win.N4Go.audio.speakDialog([{ jp: 'あした' }, { jp: 'いく' }], () => {}, () => { done += 1; });
  win.N4Go.audio.stop();
  assert.equal(done, 1);
});
