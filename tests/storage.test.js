const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadStorageModule() {
  const code = fs.readFileSync(path.resolve(__dirname, '../js/storage.js'), 'utf8');
  const win = {};
  const fn = new Function('window', 'globalThis', code);
  fn(win, win);
  return win.N5Go.storage;
}

function makeMockStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k)
  };
}

test('loadState returns clean default state when storage is empty', () => {
  const storage = loadStorageModule();
  const mock = makeMockStorage();
  const state = storage.loadState(mock, '2026-12-31');
  assert.equal(state.version, 2);
  assert.equal(state.streak, 1);
  assert.equal(state.audioRate, 0.9);
  assert.deepEqual(state.masteredDokkai, []);
  assert.deepEqual(state.masteredChoukai, []);
  assert.deepEqual(state.vocabSrs, {});
});

test('loadState migrates legacy n5go_jlpt_progress_v1 without losing progress', () => {
  const storage = loadStorageModule();
  const v1Data = {
    darkMode: true,
    showReading: false,
    streak: 5,
    lastStudyDate: '2026-12-31',
    masteredKana: ['あ', 'い'],
    masteredKanji: ['k1', 'k2'],
    masteredVocab: ['v1'],
    masteredGrammar: ['g1'],
    quizHistory: [{ date: '30 Des', mode: 'Moji-Goi', score: 10, total: 12, jlptScore: 150, passed: true }]
  };
  const mock = makeMockStorage({ n5go_jlpt_progress_v1: JSON.stringify(v1Data) });
  const state = storage.loadState(mock, '2026-12-31');

  assert.equal(state.version, 2);
  assert.equal(state.darkMode, true);
  assert.equal(state.showReading, false);
  assert.equal(state.streak, 5);
  assert.deepEqual(state.masteredKana, ['あ', 'い']);
  assert.deepEqual(state.masteredKanji, ['k1', 'k2']);
  assert.deepEqual(state.masteredVocab, ['v1']);
  assert.deepEqual(state.masteredGrammar, ['g1']);
  assert.equal(state.quizHistory.length, 1);
  assert.deepEqual(state.masteredDokkai, []);
  assert.deepEqual(state.masteredChoukai, []);
  assert.deepEqual(state.vocabSrs, {});
  assert.equal(state.audioRate, 0.9);
});

test('daily streak increments for consecutive day and resets after gap', () => {
  const storage = loadStorageModule();
  const mockConsecutive = makeMockStorage({
    n5go_jlpt_progress_v2: JSON.stringify({
      version: 2, streak: 3, lastStudyDate: '2026-12-30', dailyReviewed: 15
    })
  });
  const s1 = storage.loadState(mockConsecutive, '2026-12-31');
  assert.equal(s1.streak, 4);
  assert.equal(s1.dailyReviewed, 0);

  const mockGap = makeMockStorage({
    n5go_jlpt_progress_v2: JSON.stringify({
      version: 2, streak: 7, lastStudyDate: '2026-12-25', dailyReviewed: 10
    })
  });
  const s2 = storage.loadState(mockGap, '2026-12-31');
  assert.equal(s2.streak, 1);
  assert.equal(s2.dailyReviewed, 0);
});

test('SRS review schedules intervals and auto-masters at reps >= 2', () => {
  const storage = loadStorageModule();
  const state = storage.loadState(makeMockStorage(), '2026-12-31');

  // First Good review -> reps 1, interval 1 day, not mastered yet
  let res = storage.reviewVocabSrs(state, 'v1', 2, '2026-12-31');
  assert.equal(res.card.reps, 1);
  assert.equal(res.card.interval, 1);
  assert.equal(res.card.dueDate, '2027-01-01');
  assert.ok(!state.masteredVocab.includes('v1'));
  assert.equal(storage.isVocabDue(state, 'v1', '2026-12-31'), false);
  assert.equal(storage.isVocabDue(state, 'v1', '2027-01-01'), true);

  // Second Good review -> reps 2, interval 3 days, auto-mastered
  res = storage.reviewVocabSrs(state, 'v1', 2, '2027-01-01');
  assert.equal(res.card.reps, 2);
  assert.equal(res.card.interval, 3);
  assert.equal(res.card.dueDate, '2027-01-04');
  assert.ok(state.masteredVocab.includes('v1'));

  // Again (0) resets reps to 0 and due today
  res = storage.reviewVocabSrs(state, 'v1', 0, '2027-01-04');
  assert.equal(res.card.reps, 0);
  assert.equal(res.card.interval, 0);
  assert.equal(res.card.dueDate, '2027-01-04');
  assert.ok(!state.masteredVocab.includes('v1'));
});

test('exportProgressJson and importProgressJson round-trip valid backup', () => {
  const storage = loadStorageModule();
  const state = storage.loadState(makeMockStorage(), '2026-12-31');
  state.masteredKanji.push('k1', 'k10');
  state.masteredDokkai.push('d1');

  const json = storage.exportProgressJson(state);
  const fresh = storage.loadState(makeMockStorage(), '2026-12-31');
  const imported = storage.importProgressJson(json, fresh);

  assert.equal(imported.ok, true);
  assert.deepEqual(imported.state.masteredKanji, ['k1', 'k10']);
  assert.deepEqual(imported.state.masteredDokkai, ['d1']);
});

test('importProgressJson rejects corrupt or wrong-schema JSON without mutating state', () => {
  const storage = loadStorageModule();
  const current = storage.loadState(makeMockStorage(), '2026-12-31');
  current.masteredKanji.push('k1');

  const badJson = storage.importProgressJson('{broken json', current);
  assert.equal(badJson.ok, false);
  assert.ok(badJson.error);
  assert.deepEqual(current.masteredKanji, ['k1']);

  const wrongSchema = storage.importProgressJson(JSON.stringify({ hello: 'world' }), current);
  assert.equal(wrongSchema.ok, false);
  assert.deepEqual(current.masteredKanji, ['k1']);
});
