const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');

function loadExamModules() {
  const win = { document: { getElementById: () => null }, location: { protocol: 'file:' } };
  const files = [
    'js/data/dokkai.js',
    'js/data/choukai.js',
    'js/data/quiz.js',
    'js/storage.js',
    'js/audio.js',
    'js/modules/dokkai.js',
    'js/modules/choukai.js',
    'js/modules/quiz.js'
  ];
  for (const rel of files) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const fn = new Function('window', 'globalThis', 'document', code);
    fn(win, win, win.document);
  }
  win.N5Go.state = win.N5Go.storage.loadState(null, '2026-12-31');
  return win;
}

test('quiz calculateJlptScore computes 0-180 scale and 80/180 pass threshold', () => {
  const win = loadExamModules();
  const quiz = win.N5Go.modules.quiz;

  const passCase = quiz.calculateJlptScore(10, 20);
  assert.equal(passCase.pct, 50);
  assert.equal(passCase.jlptScore, 90);
  assert.equal(passCase.passed, true);

  const failCase = quiz.calculateJlptScore(8, 20);
  assert.equal(failCase.pct, 40);
  assert.equal(failCase.jlptScore, 72);
  assert.equal(failCase.passed, false);
});

test('all JS files in js/ and sw.js pass node --check syntax validation', () => {
  const jsFiles = [
    'sw.js',
    'js/storage.js',
    'js/audio.js',
    'js/app.js',
    'js/data/kana.js',
    'js/data/kanji.js',
    'js/data/vocab.js',
    'js/data/vocab-extra.js',
    'js/data/grammar.js',
    'js/data/dokkai.js',
    'js/data/choukai.js',
    'js/data/quiz.js',
    'js/modules/dashboard.js',
    'js/modules/kana.js',
    'js/modules/kanji.js',
    'js/modules/vocab.js',
    'js/modules/grammar.js',
    'js/modules/dokkai.js',
    'js/modules/choukai.js',
    'js/modules/quiz.js'
  ];
  for (const rel of jsFiles) {
    const full = path.join(ROOT, rel);
    assert.ok(fs.existsSync(full), `Missing JS file: ${rel}`);
    execFileSync(process.execPath, ['--check', full], { stdio: 'pipe' });
  }
});

test('app.js guards serviceWorker registration so file:// never throws', () => {
  const appCode = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  assert.match(appCode, /location\.protocol\s*===\s*['"]http:['"]/);
  assert.match(appCode, /location\.protocol\s*===\s*['"]https:['"]/);
  assert.match(appCode, /serviceWorker\.register/);
});
