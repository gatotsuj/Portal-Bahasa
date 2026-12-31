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
    'btn-accent-us', 'btn-accent-uk', 'audio-rate-select',
    'toast', 'toast-msg', 'backup-modal', 'reset-modal',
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
      getVoices: () => [{ lang: 'en-US', name: 'US' }, { lang: 'en-GB', name: 'UK' }],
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
    'js/data/ipa.js',
    'js/data/vocab.js',
    'js/data/vocab-extra.js',
    'js/data/grammar.js',
    'js/data/speaking.js',
    'js/data/reading.js',
    'js/data/quiz.js',
    'js/storage.js',
    'js/audio.js',
    'js/modules/dashboard.js',
    'js/modules/ipa.js',
    'js/modules/vocab.js',
    'js/modules/grammar.js',
    'js/modules/speaking.js',
    'js/modules/reading.js',
    'js/modules/quiz.js',
    'js/app.js',
  ];

  for (const rel of scripts) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    new Function('window', 'globalThis', 'document', 'SpeechSynthesisUtterance', code)(
      win, win, doc, win.SpeechSynthesisUtterance
    );
  }
  return { win, els, scripts };
}

test('all enggo JS files pass node --check syntax validation', () => {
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
  assert.ok(checked >= 17, `Expected >= 17 JS files, checked ${checked}`);
});

test('dashboard, vocab pagination/search, grammar search, and quiz CEFR estimation work', () => {
  const { win, els } = createHarness();
  const EngGo = win.EngGo;
  assert.ok(EngGo && EngGo.modules);

  // Dashboard renders all 5 progress areas
  const dashHtml = EngGo.modules.dashboard.render();
  assert.match(dashHtml, /IPA|Fonetik/i);
  assert.match(dashHtml, /Kosakata|Vocab/i);
  assert.match(dashHtml, /Grammar/i);
  assert.match(dashHtml, /Speaking/i);
  assert.match(dashHtml, /Reading/i);

  // Vocab pagination (60 per page) and focus-preserving list/flashcard search
  const vocabHtml = EngGo.modules.vocab.render();
  assert.match(vocabHtml, /Halaman 1/);
  els['app-content'].innerHTML = 'SENTINEL';
  EngGo.modules.vocab.setSearch('airport');
  assert.equal(els['app-content'].innerHTML, 'SENTINEL');
  assert.match(els['vocab-list'].innerHTML, /airport/i);

  EngGo.modules.vocab.setView('flashcard');
  els['app-content'].innerHTML = 'SENTINEL_FC';
  EngGo.modules.vocab.setSearch('deadline');
  assert.equal(els['app-content'].innerHTML, 'SENTINEL_FC');
  assert.match(els['vocab-flashcard-stage'].innerHTML, /deadline/i);

  // Grammar focus-preserving search & Irregular Verbs tab
  EngGo.modules.grammar.render();
  els['app-content'].innerHTML = 'SENTINEL_GR';
  EngGo.modules.grammar.setSearch('Present Perfect');
  assert.equal(els['app-content'].innerHTML, 'SENTINEL_GR');
  assert.match(els['grammar-list'].innerHTML, /Present Perfect/i);

  // CEFR estimation
  assert.equal(EngGo.modules.quiz.estimateCefr(90), 'B1 Ready');
  assert.equal(EngGo.modules.quiz.estimateCefr(75), 'CEFR A2');
  assert.equal(EngGo.modules.quiz.estimateCefr(45), 'CEFR A1');
});

test('app.js guards serviceWorker registration for http/https only', () => {
  const appCode = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  assert.match(appCode, /location\.protocol\s*===\s*['"]http:['"]/);
  assert.match(appCode, /location\.protocol\s*===\s*['"]https:['"]/);
});
