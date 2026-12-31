const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

function loadCoreModules() {
  const win = { document: { getElementById: () => null } };
  const files = [
    'js/data/kana.js',
    'js/data/kanji.js',
    'js/data/vocab.js',
    'js/data/vocab-extra.js',
    'js/data/grammar.js',
    'js/data/dokkai.js',
    'js/data/choukai.js',
    'js/storage.js',
    'js/audio.js',
    'js/modules/dashboard.js',
    'js/modules/kana.js',
    'js/modules/kanji.js'
  ];
  for (const rel of files) {
    const code = fs.readFileSync(path.resolve(__dirname, '..', rel), 'utf8');
    const fn = new Function('window', 'globalThis', 'document', code);
    fn(win, win, win.document);
  }
  win.N5Go.state = win.N5Go.storage.loadState(null, '2026-12-31');
  return win;
}

test('dashboard getProgressStats calculates accurate bounded percentages including Dokkai and Choukai', () => {
  const win = loadCoreModules();
  const dash = win.N5Go.modules.dashboard;

  const emptyStats = dash.getProgressStats(win.N5Go.state);
  assert.equal(emptyStats.overall, 0);
  assert.equal(emptyStats.kanaTotal, 208); // (46 + 25 + 33) * 2
  assert.equal(emptyStats.dokkaiPct, 0);
  assert.equal(emptyStats.choukaiPct, 0);

  // Fill everything including all kana
  const allKana = [
    ...win.N5Data.HIRAGANA_BASIC.filter((x) => x.c),
    ...win.N5Data.HIRAGANA_DAKUTEN,
    ...win.N5Data.HIRAGANA_YOUON,
    ...win.N5Data.KATAKANA_BASIC.filter((x) => x.c),
    ...win.N5Data.KATAKANA_DAKUTEN,
    ...win.N5Data.KATAKANA_YOUON
  ].map((x) => x.c);

  const fullState = {
    ...win.N5Go.state,
    masteredKana: allKana,
    masteredKanji: win.N5Data.KANJI_DATA.map((k) => k.id),
    masteredVocab: win.N5Data.VOCAB_DATA.map((v) => v.id),
    masteredGrammar: win.N5Data.GRAMMAR_DATA.map((g) => g.id),
    masteredDokkai: win.N5Data.DOKKAI_DATA.map((d) => d.id),
    masteredChoukai: win.N5Data.CHOUKAI_DATA.map((c) => c.id),
    quizHistory: [{ score: 20, total: 20 }]
  };
  const fullStats = dash.getProgressStats(fullState);
  assert.equal(fullStats.kanaPct, 100);
  assert.equal(fullStats.kanjiPct, 100);
  assert.equal(fullStats.vocabPct, 100);
  assert.equal(fullStats.grammarPct, 100);
  assert.equal(fullStats.dokkaiPct, 100);
  assert.equal(fullStats.choukaiPct, 100);
  assert.equal(fullStats.overall, 100);
});

test('kana module supports basic, dakuten, and youon for both Hiragana and Katakana', () => {
  const win = loadCoreModules();
  const kana = win.N5Go.modules.kana;

  kana.setMode('hiragana', 'basic');
  assert.equal(kana.getActiveList().filter((x) => x.c).length, 46);
  kana.setMode('hiragana', 'dakuten');
  assert.equal(kana.getActiveList().length, 25);
  kana.setMode('hiragana', 'youon');
  assert.equal(kana.getActiveList().length, 33);
  kana.setMode('katakana', 'youon');
  assert.equal(kana.getActiveList().length, 33);
});

test('kanji module filters accurately and updates #kanji-grid without re-rendering search input', () => {
  const win = loadCoreModules();
  const kanji = win.N5Go.modules.kanji;

  const waterResults = kanji.filterKanji('air', 'Semua', 'Semua', []);
  assert.ok(waterResults.some((k) => k.char === '水'));

  const masteredOnly = kanji.filterKanji('', 'Semua', 'Sudah Hafal', ['k1', 'k2']);
  assert.equal(masteredOnly.length, 2);

  // Verify focus-preserving partial DOM update
  const kanjiGridEl = { innerHTML: '' };
  win.document.getElementById = (id) => (id === 'kanji-grid' ? kanjiGridEl : null);
  kanji.updateGridOnly();
  assert.ok(kanjiGridEl.innerHTML.includes('k1'), 'updateGridOnly must populate #kanji-grid directly');
});
