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

test('yuedu data has >= 8 passages with >= 2 valid questions each', () => {
  const d = loadData(['js/data/yuedu.js']);
  assert.ok(d.YUEDU_DATA.length >= 8);
  for (const y of d.YUEDU_DATA) {
    assert.ok(y.id && y.title && y.type && y.paragraphs.length >= 1 && y.questions.length >= 2);
    for (const q of y.questions) {
      assert.ok(q.q && q.opts.length === 4 && q.ans >= 0 && q.ans < 4 && q.exp);
    }
  }
});

test('tingli data has >= 10 dialogues with >= 2 lines and valid question', () => {
  const d = loadData(['js/data/tingli.js']);
  assert.ok(d.TINGLI_DATA.length >= 10);
  for (const t of d.TINGLI_DATA) {
    assert.ok(t.id && t.title && t.scene && t.lines.length >= 2 && t.opts.length === 4 && t.ans >= 0 && t.ans < 4 && t.exp);
  }
});

test('quiz data has >= 60 unique questions covering listening, vocab, and grammar', () => {
  const d = loadData(['js/data/quiz.js']);
  assert.ok(d.QUIZ_DATA.length >= 60, `Expected >= 60 quiz, got ${d.QUIZ_DATA.length}`);
  const ids = new Set();
  const types = new Set();
  for (const q of d.QUIZ_DATA) {
    assert.ok(!ids.has(q.id), `Duplicate quiz id: ${q.id}`);
    ids.add(q.id);
    types.add(q.type);
    assert.ok(q.q && q.opts.length === 4 && q.ans >= 0 && q.ans < 4 && q.exp);
    if (q.type === 'listening') assert.ok(q.audio);
  }
  assert.ok(types.has('listening') && types.has('vocab') && types.has('grammar'));
});
