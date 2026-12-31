const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function loadData() {
  const win = {};
  win.window = win;
  win.globalThis = win;
  for (const rel of ['js/data/ipa.js', 'js/data/vocab.js', 'js/data/vocab-extra.js', 'js/data/grammar.js']) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    new Function('window', 'globalThis', code)(win, win);
  }
  return win.EngData;
}

test('IPA dataset has >= 24 symbols preserving ipa1-ipa18 and >= 25 minimal pairs', () => {
  const data = loadData();
  assert.ok(Array.isArray(data.IPA_DATA));
  assert.ok(data.IPA_DATA.length >= 24, `Expected >= 24 IPA symbols, got ${data.IPA_DATA.length}`);
  const ids = new Set(data.IPA_DATA.map((x) => x.id));
  assert.equal(ids.size, data.IPA_DATA.length);
  for (let i = 1; i <= 18; i += 1) {
    assert.ok(ids.has(`ipa${i}`), `Missing ipa${i}`);
  }
  assert.ok(Array.isArray(data.MINIMAL_PAIRS));
  assert.ok(data.MINIMAL_PAIRS.length >= 25, `Expected >= 25 minimal pairs, got ${data.MINIMAL_PAIRS.length}`);
  for (const p of data.MINIMAL_PAIRS) {
    assert.ok(p.a && p.b && p.ipaA && p.ipaB && p.meaningA && p.meaningB);
  }
});

test('Vocab dataset has >= 500 unique words preserving v1-v66 with IPA and POS', () => {
  const data = loadData();
  assert.ok(Array.isArray(data.VOCAB_DATA));
  assert.ok(data.VOCAB_DATA.length >= 500, `Expected >= 500 vocab, got ${data.VOCAB_DATA.length}`);
  const ids = new Set();
  const words = new Set();
  for (const v of data.VOCAB_DATA) {
    assert.ok(v.id && v.word && v.ipa && v.meaning && v.pos && v.cat && v.level);
    assert.ok(!ids.has(v.id), `Duplicate vocab id ${v.id}`);
    ids.add(v.id);
    const key = v.word.toLowerCase().trim();
    assert.ok(!words.has(key), `Duplicate vocab word ${v.word}`);
    words.add(key);
  }
  for (let i = 1; i <= 66; i += 1) {
    assert.ok(ids.has(`v${i}`), `Missing v${i}`);
  }
});

test('Grammar dataset has >= 40 patterns preserving g1-g18 and >= 30 irregular verbs', () => {
  const data = loadData();
  assert.ok(Array.isArray(data.GRAMMAR_DATA));
  assert.ok(data.GRAMMAR_DATA.length >= 40, `Expected >= 40 grammar patterns, got ${data.GRAMMAR_DATA.length}`);
  const ids = new Set(data.GRAMMAR_DATA.map((g) => g.id));
  assert.equal(ids.size, data.GRAMMAR_DATA.length);
  for (let i = 1; i <= 18; i += 1) {
    assert.ok(ids.has(`g${i}`), `Missing g${i}`);
  }
  for (const g of data.GRAMMAR_DATA) {
    assert.ok(g.title && g.level && g.cat && g.formula && g.desc && Array.isArray(g.examples) && g.examples.length >= 1);
  }
  assert.ok(Array.isArray(data.IRREGULAR_VERBS));
  assert.ok(data.IRREGULAR_VERBS.length >= 30, `Expected >= 30 irregular verbs, got ${data.IRREGULAR_VERBS.length}`);
  for (const iv of data.IRREGULAR_VERBS) {
    assert.ok(iv.v1 && iv.v2 && iv.v3 && iv.meaning);
  }
});
