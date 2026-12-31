const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

function loadDataFiles(files) {
  const win = {};
  for (const rel of files) {
    const code = fs.readFileSync(path.resolve(__dirname, '..', rel), 'utf8');
    const fn = new Function('window', 'globalThis', code);
    fn(win, win);
  }
  return win.N5Data;
}

test('kana data has 46 basic, 25 dakuten, and 33 youon for Hiragana and Katakana', () => {
  const data = loadDataFiles(['js/data/kana.js']);

  const hBasic = data.HIRAGANA_BASIC.filter((x) => x.c);
  const kBasic = data.KATAKANA_BASIC.filter((x) => x.c);
  assert.equal(hBasic.length, 46);
  assert.equal(kBasic.length, 46);
  assert.equal(data.HIRAGANA_DAKUTEN.length, 25);
  assert.equal(data.KATAKANA_DAKUTEN.length, 25);
  assert.equal(data.HIRAGANA_YOUON.length, 33);
  assert.equal(data.KATAKANA_YOUON.length, 33);

  const all = [
    ...hBasic, ...data.HIRAGANA_DAKUTEN, ...data.HIRAGANA_YOUON,
    ...kBasic, ...data.KATAKANA_DAKUTEN, ...data.KATAKANA_YOUON
  ];
  for (const item of all) {
    assert.ok(item.c && item.r && item.s > 0 && item.tip, `Invalid kana entry: ${JSON.stringify(item)}`);
  }
});

test('kanji data has at least 103 unique N5 entries with examples', () => {
  const data = loadDataFiles(['js/data/kanji.js']);
  assert.ok(Array.isArray(data.KANJI_DATA));
  assert.ok(data.KANJI_DATA.length >= 103, `Expected >= 103 kanji, got ${data.KANJI_DATA.length}`);

  const ids = new Set();
  const chars = new Set();
  for (const k of data.KANJI_DATA) {
    assert.ok(!ids.has(k.id), `Duplicate kanji id: ${k.id}`);
    assert.ok(!chars.has(k.char), `Duplicate kanji char: ${k.char}`);
    ids.add(k.id);
    chars.add(k.char);
    assert.ok(k.cat && k.on && k.kun && k.mean && k.strokes > 0, `Invalid kanji: ${k.id}`);
    assert.ok(Array.isArray(k.ex) && k.ex.length >= 2, `Kanji ${k.id} needs >= 2 examples`);
    for (const e of k.ex) {
      assert.ok(e.w && e.r && e.m, `Invalid kanji example in ${k.id}`);
    }
  }
});

test('vocab data has at least 800 unique N5 entries with examples', () => {
  const data = loadDataFiles(['js/data/vocab.js', 'js/data/vocab-extra.js']);
  assert.ok(Array.isArray(data.VOCAB_DATA));
  assert.ok(data.VOCAB_DATA.length >= 800, `Expected >= 800 vocab, got ${data.VOCAB_DATA.length}`);

  const ids = new Set();
  const jps = new Set();
  for (const v of data.VOCAB_DATA) {
    assert.ok(!ids.has(v.id), `Duplicate vocab id: ${v.id}`);
    assert.ok(!jps.has(v.jp), `Duplicate vocab jp: ${v.jp} (${v.id})`);
    ids.add(v.id);
    jps.add(v.jp);
    assert.ok(v.jp && v.furi && v.roma && v.mean && v.cat && v.ex && v.exMean, `Invalid vocab: ${v.id}`);
  }
});
