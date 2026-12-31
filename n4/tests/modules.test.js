const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');

function createHarness() {
  const store = {};
  const els = {};
  const makeEl = (id) => {
    const el = {
      id,
      innerHTML: '',
      textContent: '',
      value: '',
      classList: {
        _set: new Set(),
        toggle(c, force) {
          if (force === undefined) {
            if (this._set.has(c)) this._set.delete(c);
            else this._set.add(c);
          } else if (force) this._set.add(c);
          else this._set.delete(c);
        },
        add(c) { this._set.add(c); },
        remove(c) { this._set.delete(c); },
        contains(c) { return this._set.has(c); },
      },
    };
    els[id] = el;
    return el;
  };

  for (const id of [
    'app-content', 'desktop-nav', 'mobile-nav', 'mobile-more-links',
    'mobile-more-sheet', 'header-title', 'sidebar-streak', 'theme-icon',
    'reading-label', 'audio-rate-select', 'kanji-modal', 'kanji-modal-body',
    'toast', 'toast-msg', 'backup-modal', 'reset-modal',
    'kanji-grid', 'kanji-count',
    'vocab-list', 'vocab-flashcard-stage', 'vocab-count',
    'grammar-list', 'grammar-count',
  ]) {
    makeEl(id);
  }

  const doc = {
    documentElement: makeEl('html'),
    activeElement: null,
    getElementById: (id) => els[id] || null,
    addEventListener: () => {},
  };

  const win = {
    document: doc,
    location: { protocol: 'file:' },
    navigator: {},
    localStorage: {
      getItem: (k) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: (k) => { delete store[k]; },
    },
    speechSynthesis: {
      cancel: () => {},
      getVoices: () => [{ lang: 'ja-JP', name: 'JP' }],
      speak: () => {},
    },
    SpeechSynthesisUtterance: function (t) { this.text = t; },
    setInterval: () => 1,
    clearInterval: () => {},
    setTimeout: () => 1,
    clearTimeout: () => {},
  };
  win.window = win;
  win.globalThis = win;

  const scripts = [
    'js/data/kanji.js',
    'js/data/vocab.js',
    'js/data/grammar.js',
    'js/data/dokkai.js',
    'js/data/choukai.js',
    'js/data/quiz.js',
    'js/storage.js',
    'js/audio.js',
    'js/modules/dashboard.js',
    'js/modules/kanji.js',
    'js/modules/vocab.js',
    'js/modules/grammar.js',
    'js/modules/dokkai.js',
    'js/modules/choukai.js',
    'js/modules/quiz.js',
    'js/app.js',
  ];

  for (const rel of scripts) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    new Function('window', 'globalThis', 'document', 'SpeechSynthesisUtterance', code)(
      win, win, doc, win.SpeechSynthesisUtterance
    );
  }
  return { win, els };
}

test('all N4Go JS files pass node --check syntax validation', () => {
  const dirs = ['js', 'js/data', 'js/modules'];
  let checked = 0;
  for (const d of dirs) {
    const fullDir = path.join(ROOT, d);
    for (const f of fs.readdirSync(fullDir)) {
      if (f.endsWith('.js')) {
        execFileSync(process.execPath, ['--check', path.join(fullDir, f)]);
        checked += 1;
      }
    }
  }
  assert.ok(checked >= 16, `Expected >= 16 JS files, checked ${checked}`);
});

test('N4Go modules support focus-preserving search, pagination, and 90/180 JLPT N4 scoring', () => {
  const { win, els } = createHarness();
  const N4Go = win.N4Go;

  const dashHtml = N4Go.modules.dashboard.render();
  assert.match(dashHtml, /Kanji/i);
  assert.match(dashHtml, /Kosakata/i);
  assert.match(dashHtml, /Bunpou|Tata Bahasa/i);
  assert.match(dashHtml, /Dokkai/i);
  assert.match(dashHtml, /Choukai/i);

  // Kanji search preserves focus
  N4Go.modules.kanji.render();
  els['app-content'].innerHTML = 'KEEP_KANJI';
  N4Go.modules.kanji.setSearch('旅行');
  assert.equal(els['app-content'].innerHTML, 'KEEP_KANJI');

  // Vocab pagination & search (list + flashcard)
  const vocabHtml = N4Go.modules.vocab.render();
  assert.match(vocabHtml, /Halaman 1/);
  els['app-content'].innerHTML = 'KEEP_VOCAB';
  N4Go.modules.vocab.setSearch('新幹線');
  assert.equal(els['app-content'].innerHTML, 'KEEP_VOCAB');
  assert.match(els['vocab-list'].innerHTML, /新幹線/);

  N4Go.modules.vocab.setView('flashcard');
  els['app-content'].innerHTML = 'KEEP_FC';
  N4Go.modules.vocab.setSearch('予約');
  assert.equal(els['app-content'].innerHTML, 'KEEP_FC');
  assert.match(els['vocab-flashcard-stage'].innerHTML, /予約/);

  // Grammar search preserves focus
  N4Go.modules.grammar.render();
  els['app-content'].innerHTML = 'KEEP_GR';
  N4Go.modules.grammar.setSearch('おかげで');
  assert.equal(els['app-content'].innerHTML, 'KEEP_GR');
  assert.match(els['grammar-list'].innerHTML, /おかげで/);

  // JLPT N4 official pass threshold = 90/180
  const passRes = N4Go.modules.quiz.calculateJlptScore(12, 24);
  assert.equal(passRes.score180, 90);
  assert.equal(passRes.passed, true);
  const failRes = N4Go.modules.quiz.calculateJlptScore(11, 24);
  assert.equal(failRes.passed, false);
});

test('N4 app.js guards serviceWorker registration for http/https only', () => {
  const code = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  assert.match(code, /location\.protocol\s*===\s*['"]http:['"]/);
  assert.match(code, /location\.protocol\s*===\s*['"]https:['"]/);
});
