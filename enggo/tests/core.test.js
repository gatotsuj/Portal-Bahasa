const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function loadEnv() {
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
      getVoices: () => [
        { lang: 'en-US', name: 'Google US English' },
        { lang: 'en-GB', name: 'Google UK English Female' },
      ],
      speak: (u) => {
        spoken.push(u);
      },
    },
    SpeechSynthesisUtterance: function (text) {
      this.text = text;
      this.lang = '';
      this.rate = 1;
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

test('storage migrates legacy enggo_cefr_progress_v1 to v2 cleanly', () => {
  const { win, store } = loadEnv();
  store.enggo_cefr_progress_v1 = JSON.stringify({
    darkMode: true,
    accent: 'UK',
    speechRate: 0.75,
    masteredIPA: ['ipa1', 'ipa2'],
    masteredVocab: ['v1', 'v5'],
    masteredGrammar: ['g1'],
    masteredDialog: ['d1'],
    quizHistory: [{ date: '2026-01-01', score: 8, total: 10, pct: 80 }, null, { bad: true }],
  });

  const s = win.EngGo.storage.loadState('2026-12-31');
  assert.equal(s.darkMode, true);
  assert.equal(s.accent, 'UK');
  assert.equal(s.audioRate, 0.75);
  assert.deepEqual(s.masteredIPA, ['ipa1', 'ipa2']);
  assert.deepEqual(s.masteredVocab, ['v1', 'v5']);
  assert.deepEqual(s.masteredGrammar, ['g1']);
  assert.deepEqual(s.masteredDialog, ['d1']);
  assert.equal(s.quizHistory.length, 1);
  assert.ok(store.enggo_cefr_progress_v2);
});

test('SRS scheduling updates intervals and auto-masters at reps >= 2', () => {
  const { win } = loadEnv();
  const s = win.EngGo.storage.createDefaultState('2026-12-31');

  win.EngGo.storage.rateVocabSrs(s, 'v1', 2, '2026-12-31');
  assert.equal(s.vocabSrs.v1.reps, 1);
  assert.equal(s.vocabSrs.v1.interval, 1);
  assert.equal(s.vocabSrs.v1.dueDate, '2027-01-01');
  assert.ok(!s.masteredVocab.includes('v1'));

  win.EngGo.storage.rateVocabSrs(s, 'v1', 2, '2027-01-01');
  assert.equal(s.vocabSrs.v1.reps, 2);
  assert.equal(s.vocabSrs.v1.interval, 6);
  assert.ok(s.masteredVocab.includes('v1'));

  win.EngGo.storage.rateVocabSrs(s, 'v1', 0, '2027-01-07');
  assert.equal(s.vocabSrs.v1.reps, 0);
  assert.equal(s.vocabSrs.v1.interval, 1);
  assert.ok(!s.masteredVocab.includes('v1'));
});

test('importProgressJson rejects malformed JSON and accepts valid backup', () => {
  const { win } = loadEnv();
  assert.throws(() => win.EngGo.storage.importProgressJson('{not json', '2026-12-31'));
  const valid = win.EngGo.storage.importProgressJson(
    JSON.stringify({ masteredVocab: ['v1', 'v2'], masteredReading: ['r1'], accent: 'UK', darkMode: true }),
    '2026-12-31'
  );
  assert.deepEqual(valid.masteredVocab, ['v1', 'v2']);
  assert.deepEqual(valid.masteredReading, ['r1']);
  assert.equal(valid.accent, 'UK');
  assert.equal(valid.darkMode, true);
});

test('audio selects en-US vs en-GB voice and stop() invokes activeDialogOnDone', () => {
  const { win, spoken } = loadEnv();
  win.EngGo.audio.setAccent('US');
  win.EngGo.audio.speak('Schedule');
  assert.equal(spoken[0].lang, 'en-US');
  assert.equal(spoken[0].voice.lang, 'en-US');

  win.EngGo.audio.setAccent('UK');
  win.EngGo.audio.speak('Schedule');
  assert.equal(spoken[1].lang, 'en-GB');
  assert.equal(spoken[1].voice.lang, 'en-GB');

  let doneCalled = 0;
  win.EngGo.audio.speakDialog(
    [{ en: 'Hello' }, { en: 'Hi there' }],
    () => {},
    () => { doneCalled += 1; }
  );
  win.EngGo.audio.stop();
  assert.equal(doneCalled, 1);
});
