const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function loadData(files) {
  const win = {};
  for (const rel of files) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    new Function('window', 'globalThis', code)(win, win);
  }
  return win.HSKData;
}

test('vocab data has >= 500 unique Band 1 entries preserving v1-v75', () => {
  const d = loadData(['js/data/vocab.js', 'js/data/vocab-extra.js']);
  assert.ok(d.VOCAB_DATA.length >= 500, `Expected >= 500 vocab, got ${d.VOCAB_DATA.length}`);
  const ids = new Set();
  const zhs = new Set();
  for (const v of d.VOCAB_DATA) {
    assert.ok(!ids.has(v.id), `Duplicate vocab id: ${v.id}`);
    assert.ok(!zhs.has(v.zh), `Duplicate vocab zh: ${v.zh} (${v.id})`);
    ids.add(v.id);
    zhs.add(v.zh);
    assert.ok(v.zh && v.pin && v.pos && v.mean && v.cat && v.ex && v.exPin && v.exMean, `Invalid vocab: ${v.id}`);
  }
  assert.equal(d.VOCAB_DATA[0].id, 'v1');
  assert.equal(d.VOCAB_DATA[74].id, 'v75');
});

test('grammar data has >= 50 unique Band 1 patterns preserving g1-g20', () => {
  const d = loadData(['js/data/grammar.js']);
  assert.ok(d.GRAMMAR_DATA.length >= 50, `Expected >= 50 grammar, got ${d.GRAMMAR_DATA.length}`);
  const ids = new Set();
  for (const g of d.GRAMMAR_DATA) {
    assert.ok(!ids.has(g.id), `Duplicate grammar id: ${g.id}`);
    ids.add(g.id);
    assert.ok(g.title && g.cat && g.formula && g.desc && Array.isArray(g.ex) && g.ex.length >= 1, `Invalid grammar: ${g.id}`);
    for (const e of g.ex) {
      assert.ok(e.zh && e.pin && e.id);
    }
  }
  assert.equal(d.GRAMMAR_DATA[0].id, 'g1');
  assert.equal(d.GRAMMAR_DATA[19].id, 'g20');
});
