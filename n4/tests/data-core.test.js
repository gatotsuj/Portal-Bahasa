const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function loadData() {
  const win = {};
  win.window = win;
  win.globalThis = win;
  for (const rel of ['js/data/kanji.js', 'js/data/vocab.js']) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    new Function('window', 'globalThis', code)(win, win);
  }
  return win.N4Data;
}

test('N4 Kanji dataset has >= 200 unique kanji with readings, strokes, and examples', () => {
  const data = loadData();
  assert.ok(Array.isArray(data.KANJI_DATA));
  assert.ok(data.KANJI_DATA.length >= 200, `Expected >= 200 N4 kanji, got ${data.KANJI_DATA.length}`);
  const chars = new Set();
  const ids = new Set();
  for (const k of data.KANJI_DATA) {
    assert.ok(k.id && k.char && k.meaning && k.cat && k.strokes > 0);
    assert.ok(!ids.has(k.id), `Duplicate kanji id ${k.id}`);
    assert.ok(!chars.has(k.char), `Duplicate kanji char ${k.char}`);
    ids.add(k.id);
    chars.add(k.char);
    assert.ok(Array.isArray(k.examples) && k.examples.length >= 1);
  }
});

test('N4 Vocab dataset has >= 800 unique words with reading and meaning', () => {
  const data = loadData();
  assert.ok(Array.isArray(data.VOCAB_DATA));
  assert.ok(data.VOCAB_DATA.length >= 800, `Expected >= 800 N4 vocab, got ${data.VOCAB_DATA.length}`);
  const ids = new Set();
  const keys = new Set();
  for (const v of data.VOCAB_DATA) {
    assert.ok(v.id && v.jp && v.reading && v.meaning && v.cat && v.pos);
    assert.ok(!ids.has(v.id), `Duplicate vocab id ${v.id}`);
    ids.add(v.id);
    const key = `${v.jp}|${v.reading}`;
    assert.ok(!keys.has(key), `Duplicate vocab ${key}`);
    keys.add(key);
  }
});
