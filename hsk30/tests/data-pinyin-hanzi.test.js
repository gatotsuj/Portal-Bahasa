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

test('pinyin data has 5 tones, 23 initials, 26 finals, and >= 40 tone drill words', () => {
  const d = loadData(['js/data/pinyin.js']);
  assert.equal(d.TONES_INFO.length, 5);
  assert.equal(d.PINYIN_INITIALS.length, 23);
  assert.equal(d.PINYIN_FINALS.length, 26);
  assert.ok(d.TONE_DRILL_WORDS.length >= 40, `Expected >= 40 drill words, got ${d.TONE_DRILL_WORDS.length}`);
  for (const w of d.TONE_DRILL_WORDS) {
    assert.ok(w.zh && w.pin && w.mean && [1, 2, 3, 4].includes(w.tone));
  }
});

test('hanzi data has >= 300 unique Band 1 characters preserving h1-h52', () => {
  const d = loadData(['js/data/hanzi.js']);
  assert.ok(d.HANZI_DATA.length >= 300, `Expected >= 300 hanzi, got ${d.HANZI_DATA.length}`);
  const ids = new Set();
  const chars = new Set();
  for (const h of d.HANZI_DATA) {
    assert.ok(!ids.has(h.id), `Duplicate hanzi id: ${h.id}`);
    assert.ok(!chars.has(h.char), `Duplicate hanzi char: ${h.char} (${h.id})`);
    ids.add(h.id);
    chars.add(h.char);
    assert.ok(h.char && h.pin && h.mean && h.cat && h.strokes > 0 && h.rad, `Invalid hanzi: ${h.id}`);
    assert.ok(Array.isArray(h.ex) && h.ex.length >= 1, `Hanzi ${h.id} needs example`);
  }
  assert.equal(d.HANZI_DATA[0].id, 'h1');
  assert.equal(d.HANZI_DATA[51].id, 'h52');
});
