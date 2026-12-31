const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function loadAppEnv(mockWin = {}) {
  const win = {
    document: {
      getElementById: () => null,
      querySelectorAll: () => []
    },
    ...mockWin
  };
  const files = [
    'js/data/kana.js',
    'js/data/kanji.js',
    'js/data/vocab.js',
    'js/data/vocab-extra.js',
    'js/data/grammar.js',
    'js/data/dokkai.js',
    'js/data/choukai.js',
    'js/data/quiz.js',
    'js/storage.js',
    'js/audio.js',
    'js/modules/dashboard.js',
    'js/modules/kana.js',
    'js/modules/kanji.js',
    'js/modules/vocab.js',
    'js/modules/grammar.js',
    'js/modules/dokkai.js',
    'js/modules/choukai.js',
    'js/modules/quiz.js'
  ];
  function MockUtterance(text) {
    this.text = text;
    this.lang = '';
    this.rate = 1;
    this.pitch = 1;
    this.voice = null;
    this.onend = null;
    this.onerror = null;
  }
  for (const rel of files) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const fn = new Function('window', 'globalThis', 'document', 'SpeechSynthesisUtterance', code);
    fn(win, win, win.document, MockUtterance);
  }
  win.N5Go.state = win.N5Go.storage.loadState(null, '2026-12-31');
  return win;
}

test('Important #1: stopping or interrupting audio calls dialog onDone so Choukai never stays stuck playing', () => {
  const win = loadAppEnv({
    speechSynthesis: {
      cancel() {},
      getVoices: () => [{ lang: 'ja-JP', name: 'JP' }],
      speak() {}
    }
  });
  let doneCount = 0;
  win.N5Go.audio.speakDialog(
    [{ speaker: 'A', text: 'テスト' }, { speaker: 'B', text: 'はい' }],
    { onDone: () => { doneCount++; } }
  );
  // Interrupt via audio.stop()
  win.N5Go.audio.stop();
  assert.equal(doneCount, 1, 'audio.stop() must invoke active dialog onDone');

  // Interrupt via single-line audio.speak()
  win.N5Go.audio.speakDialog(
    [{ speaker: 'A', text: 'テスト' }],
    { onDone: () => { doneCount++; } }
  );
  win.N5Go.audio.speak('こんにちは');
  assert.equal(doneCount, 2, 'audio.speak() interrupting dialog must invoke active dialog onDone');
});

test('Important #2: vocab search in flashcard mode updates #vocab-flashcard-stage without full re-render', () => {
  const win = loadAppEnv();
  let fullRenders = 0;
  win.N5Go.renderCurrentTab = () => { fullRenders++; };

  const stageEl = { innerHTML: '' };
  win.document.getElementById = (id) => (id === 'vocab-flashcard-stage' ? stageEl : null);

  win.N5Go.modules.vocab.setView('flashcard');
  fullRenders = 0;
  win.N5Go.modules.vocab.setSearch('コーヒー');

  assert.equal(fullRenders, 0, 'setSearch in flashcard mode must not trigger full tab re-render');
  assert.ok(stageEl.innerHTML.includes('コーヒー'), 'stage must update with filtered flashcard');
});

test('Important #3: vocab flashcard in unmastered mode does not skip next card when auto-mastering', () => {
  const win = loadAppEnv();
  const vocab = win.N5Go.modules.vocab;
  const state = win.N5Go.state;

  // Set v1 to reps=1 so next Good (2) rating auto-masters v1
  state.vocabSrs.v1 = { interval: 1, ease: 2.5, reps: 1, dueDate: '2026-12-31' };
  vocab.setView('flashcard');
  vocab.setDeckMode('unmastered');

  const stageEl = { innerHTML: '' };
  win.document.getElementById = (id) => (id === 'vocab-flashcard-stage' ? stageEl : null);
  win.N5Go.renderCurrentTab = () => {
    const container = { innerHTML: '' };
    vocab.render(container);
    stageEl.innerHTML = container.innerHTML;
  };

  vocab.rateFlashcard(2); // v1 auto-mastered -> leaves unmastered deck; next card MUST be v2 (こんにちは), not v3
  assert.ok(state.masteredVocab.includes('v1'));
  assert.ok(stageEl.innerHTML.includes('こんにちは'), 'Next card should be v2 (こんにちは), not skipped');
});

test('Important #4: kana setMode refreshes drill question immediately when in drill view', () => {
  const win = loadAppEnv();
  const kana = win.N5Go.modules.kana;

  kana.setMode('hiragana', 'basic');
  kana.startDrill(false);
  const el = { innerHTML: '' };
  kana.render(el);
  const hiraChars = win.N5Data.HIRAGANA_BASIC.filter((x) => x.c).map((x) => x.c);
  const kataChars = win.N5Data.KATAKANA_BASIC.filter((x) => x.c).map((x) => x.c);

  // Switch to katakana while in drill view
  kana.setMode('katakana', 'basic');
  kana.render(el);
  const hasKata = kataChars.some((c) => el.innerHTML.includes(`>${c}<`));
  assert.equal(hasKata, true, 'Switching to katakana in drill mode must immediately show a Katakana character');
  assert.ok(hiraChars.length === 46);
});

test('Important #5: normalizeState/importProgressJson strips malformed quizHistory entries so dashboard never crashes', () => {
  const win = loadAppEnv();
  const badBackup = JSON.stringify({
    masteredKana: [],
    masteredKanji: [],
    masteredVocab: [],
    masteredGrammar: [],
    quizHistory: [null, 'oops', { score: 10, total: 20, jlptScore: 90, passed: true, mode: 'Mini', date: '31 Des' }]
  });
  const res = win.N5Go.storage.importProgressJson(badBackup, win.N5Go.state);
  assert.equal(res.ok, true);
  assert.equal(res.state.quizHistory.length, 1);

  // Must not throw in dashboard stats
  const stats = win.N5Go.modules.dashboard.getProgressStats(res.state);
  assert.equal(stats.bestQuiz, 50);
});
