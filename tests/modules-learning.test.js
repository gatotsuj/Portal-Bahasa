const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

function loadLearningModules() {
  const win = { document: { getElementById: () => null } };
  const files = [
    'js/data/vocab.js',
    'js/data/vocab-extra.js',
    'js/data/grammar.js',
    'js/storage.js',
    'js/audio.js',
    'js/modules/vocab.js',
    'js/modules/grammar.js'
  ];
  for (const rel of files) {
    const code = fs.readFileSync(path.resolve(__dirname, '..', rel), 'utf8');
    const fn = new Function('window', 'globalThis', 'document', code);
    fn(win, win, win.document);
  }
  win.N5Go.state = win.N5Go.storage.loadState(null, '2026-12-31');
  return win;
}

test('vocab filterVocab supports due, unmastered, and all deck modes', () => {
  const win = loadLearningModules();
  const vocab = win.N5Go.modules.vocab;
  const state = win.N5Go.state;

  // Review v1 as Good -> not due today (2026-12-31)
  win.N5Go.storage.reviewVocabSrs(state, 'v1', 2, '2026-12-31');
  state.masteredVocab.push('v2');

  const dueDeck = vocab.filterVocab('', 'Semua', 'due', state, '2026-12-31');
  assert.ok(!dueDeck.some((v) => v.id === 'v1'), 'Reviewed card should not be due today');

  const unmastered = vocab.filterVocab('', 'Semua', 'unmastered', state, '2026-12-31');
  assert.ok(!unmastered.some((v) => v.id === 'v2'), 'Mastered card should be excluded');

  const all = vocab.filterVocab('kopi', 'Semua', 'all', state, '2026-12-31');
  assert.ok(all.some((v) => v.jp === 'コーヒー'));
});

test('vocab and grammar update #vocab-list and #grammar-list directly without re-rendering search input', () => {
  const win = loadLearningModules();
  const vocabListEl = { innerHTML: '' };
  const grammarListEl = { innerHTML: '' };
  win.document.getElementById = (id) => {
    if (id === 'vocab-list') return vocabListEl;
    if (id === 'grammar-list') return grammarListEl;
    return null;
  };

  win.N5Go.modules.vocab.updateListOnly();
  assert.ok(vocabListEl.innerHTML.includes('おはようございます'));

  win.N5Go.modules.grammar.updateListOnly();
  assert.ok(grammarListEl.innerHTML.includes('A は B です'));
});

test('grammar filterGrammar filters by level and search query', () => {
  const win = loadLearningModules();
  const grammar = win.N5Go.modules.grammar;

  const partikel = grammar.filterGrammar('', 'Partikel', 'Semua', []);
  assert.ok(partikel.length >= 5);
  assert.ok(partikel.every((g) => g.level === 'Partikel'));

  const byText = grammar.filterGrammar('sebaiknya', 'Semua', 'Semua', []);
  assert.ok(byText.some((g) => g.id === 'g16'));
});

test('vocab list paginates to 60 items initially and loadMore expands the rendered list', () => {
  const win = loadLearningModules();
  const vocabListEl = { innerHTML: '' };
  win.document.getElementById = (id) => (id === 'vocab-list' ? vocabListEl : null);

  win.N5Go.modules.vocab.updateListOnly();
  assert.ok(vocabListEl.innerHTML.includes('Muat Lebih Banyak'), 'Should show Load More button when > 60 items');
  assert.equal(typeof win.N5Go.modules.vocab.loadMore, 'function');
  const initialCount = (vocabListEl.innerHTML.match(/toggleMaster\('/g) || []).length;
  assert.equal(initialCount, 60);

  win.N5Go.modules.vocab.loadMore();
  const expandedCount = (vocabListEl.innerHTML.match(/toggleMaster\('/g) || []).length;
  assert.equal(expandedCount, 120);
});
