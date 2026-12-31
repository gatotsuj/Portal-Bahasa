const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function loadCore(mockWin = {}) {
  const win = { ...mockWin };
  function MockUtterance(text) {
    this.text = text;
    this.lang = '';
    this.rate = 1;
    this.pitch = 1;
    this.voice = null;
    this.onend = null;
    this.onerror = null;
  }
  for (const rel of ['js/storage.js', 'js/audio.js']) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const fn = new Function('window', 'globalThis', 'SpeechSynthesisUtterance', code);
    fn(win, win, MockUtterance);
  }
  return win.HSKGo;
}

function makeMockStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k)
  };
}

test('storage migrates legacy hsk30go_progress_v1 and sanitizes malformed quizHistory', () => {
  const core = loadCore();
  const v1 = {
    darkMode: true,
    showPinyin: false,
    speechRate: 0.7,
    streak: 4,
    lastStudyDate: '2026-12-31',
    masteredPinyin: ['b', 'a'],
    masteredHanzi: ['h1', 'h2'],
    masteredVocab: ['v1'],
    masteredGrammar: ['g1'],
    quizHistory: [null, { score: 15, total: 20, hskScore: 150, passed: true, mode: 'Mini', date: '31 Des' }]
  };
  const state = core.storage.loadState(makeMockStorage({ hsk30go_progress_v1: JSON.stringify(v1) }), '2026-12-31');
  assert.equal(state.version, 2);
  assert.equal(state.speechRate, 0.7);
  assert.equal(state.showPinyin, false);
  assert.deepEqual(state.masteredHanzi, ['h1', 'h2']);
  assert.deepEqual(state.masteredYuedu, []);
  assert.deepEqual(state.masteredTingli, []);
  assert.equal(state.quizHistory.length, 1);
});

test('SRS review schedules intervals and import rejects corrupt JSON', () => {
  const core = loadCore();
  const state = core.storage.loadState(makeMockStorage(), '2026-12-31');
  core.storage.reviewVocabSrs(state, 'v1', 2, '2026-12-31');
  assert.ok(!state.masteredVocab.includes('v1'));
  core.storage.reviewVocabSrs(state, 'v1', 2, '2027-01-01');
  assert.ok(state.masteredVocab.includes('v1'));

  const bad = core.storage.importProgressJson('{bad', state);
  assert.equal(bad.ok, false);
});

test('audio colorizePinyin assigns tone-1..4 and tone-0 classes, and zh-CN TTS stops cleanly', () => {
  const spoken = [];
  const core = loadCore({
    speechSynthesis: {
      cancel() {},
      getVoices: () => [{ lang: 'zh-CN', name: 'Ting-Ting' }],
      speak: (u) => spoken.push(u)
    }
  });

  const html = core.audio.colorizePinyin('mā má mǎ mà ma');
  assert.ok(html.includes('tone-1') && html.includes('tone-2') && html.includes('tone-3') && html.includes('tone-4') && html.includes('tone-0'));

  let doneCount = 0;
  core.audio.speakDialog([{ speaker: 'A', text: '你好' }], { onDone: () => { doneCount++; } });
  assert.equal(spoken[0].lang, 'zh-CN');
  core.audio.stop();
  assert.equal(doneCount, 1, 'stop() must invoke active dialog onDone');
});
