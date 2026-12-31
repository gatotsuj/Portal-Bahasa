const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');

function loadAllModules() {
  const win = {
    document: { getElementById: () => null, querySelectorAll: () => [] },
    location: { protocol: 'file:' }
  };
  const files = [
    'js/data/pinyin.js',
    'js/data/hanzi.js',
    'js/data/vocab.js',
    'js/data/vocab-extra.js',
    'js/data/grammar.js',
    'js/data/yuedu.js',
    'js/data/tingli.js',
    'js/data/quiz.js',
    'js/storage.js',
    'js/audio.js',
    'js/modules/dashboard.js',
    'js/modules/pinyin.js',
    'js/modules/hanzi.js',
    'js/modules/vocab.js',
    'js/modules/grammar.js',
    'js/modules/yuedu.js',
    'js/modules/tingli.js',
    'js/modules/quiz.js'
  ];
  for (const rel of files) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    new Function('window', 'globalThis', 'document', code)(win, win, win.document);
  }
  win.HSKGo.state = win.HSKGo.storage.loadState(null, '2026-12-31');
  return win;
}

test('dashboard computes accurate bounded stats for all Band 1 pillars', () => {
  const win = loadAllModules();
  const s = win.HSKGo.modules.dashboard.getProgressStats(win.HSKGo.state);
  assert.equal(s.overall, 0);
  assert.ok(s.hanziTotal >= 300);
  assert.ok(s.vocabTotal >= 500);
  assert.ok(s.grammarTotal >= 50);
  assert.equal(s.yueduTotal, 8);
  assert.equal(s.tingliTotal, 10);
});

test('hanzi, vocab (list + flashcard), and grammar preserve search input focus via partial DOM updates', () => {
  const win = loadAllModules();
  const grid = { innerHTML: '' };
  const vList = { innerHTML: '' };
  const vStage = { innerHTML: '' };
  const gList = { innerHTML: '' };
  win.document.getElementById = (id) => {
    if (id === 'hanzi-grid') return grid;
    if (id === 'vocab-list') return vList;
    if (id === 'vocab-flashcard-stage') return vStage;
    if (id === 'grammar-list') return gList;
    return null;
  };
  let fullRenders = 0;
  win.HSKGo.renderCurrentTab = () => { fullRenders++; };

  win.HSKGo.modules.hanzi.setSearch('air');
  assert.ok(grid.innerHTML.includes('水'));
  assert.equal(fullRenders, 0);

  win.HSKGo.modules.vocab.setSearch('kopi');
  assert.ok(vList.innerHTML.includes('咖啡'));
  assert.equal(fullRenders, 0);

  win.HSKGo.modules.vocab.setView('flashcard');
  fullRenders = 0;
  win.HSKGo.modules.vocab.setSearch('苹果');
  assert.ok(vStage.innerHTML.includes('苹果'));
  assert.equal(fullRenders, 0);

  win.HSKGo.modules.grammar.setSearch('比');
  assert.ok(gList.innerHTML.includes('比'));
  assert.equal(fullRenders, 0);
});

test('vocab list paginates at 60 and quiz calculates 0-200 HSK score with 120 pass threshold', () => {
  const win = loadAllModules();
  const vList = { innerHTML: '' };
  win.document.getElementById = (id) => (id === 'vocab-list' ? vList : null);

  win.HSKGo.modules.vocab.updateListOnly();
  assert.equal((vList.innerHTML.match(/toggleMaster\('/g) || []).length, 60);
  win.HSKGo.modules.vocab.loadMore();
  assert.equal((vList.innerHTML.match(/toggleMaster\('/g) || []).length, 120);

  const passRes = win.HSKGo.modules.quiz.calculateHskScore(12, 20);
  assert.equal(passRes.hskScore, 120);
  assert.equal(passRes.passed, true);

  const failRes = win.HSKGo.modules.quiz.calculateHskScore(11, 20);
  assert.equal(failRes.hskScore, 110);
  assert.equal(failRes.passed, false);
});

test('all HSK3.0 JS files pass node --check and app.js guards serviceWorker for file://', () => {
  const jsFiles = [
    'sw.js', 'js/storage.js', 'js/audio.js', 'js/app.js',
    'js/data/pinyin.js', 'js/data/hanzi.js', 'js/data/vocab.js', 'js/data/vocab-extra.js',
    'js/data/grammar.js', 'js/data/yuedu.js', 'js/data/tingli.js', 'js/data/quiz.js',
    'js/modules/dashboard.js', 'js/modules/pinyin.js', 'js/modules/hanzi.js', 'js/modules/vocab.js',
    'js/modules/grammar.js', 'js/modules/yuedu.js', 'js/modules/tingli.js', 'js/modules/quiz.js'
  ];
  for (const rel of jsFiles) {
    const full = path.join(ROOT, rel);
    assert.ok(fs.existsSync(full), `Missing: ${rel}`);
    execFileSync(process.execPath, ['--check', full], { stdio: 'pipe' });
  }
  const appCode = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  assert.match(appCode, /location\.protocol\s*===\s*['"]http:['"]/);
  assert.match(appCode, /serviceWorker\.register/);
});
