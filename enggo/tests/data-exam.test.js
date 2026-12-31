const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function loadExamData() {
  const win = {};
  win.window = win;
  win.globalThis = win;
  for (const rel of ['js/data/speaking.js', 'js/data/reading.js', 'js/data/quiz.js']) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    new Function('window', 'globalThis', code)(win, win);
  }
  return win.EngData;
}

test('Speaking dialogues has >= 10 scenarios preserving d1-d5', () => {
  const data = loadExamData();
  assert.ok(Array.isArray(data.DIALOG_DATA));
  assert.ok(data.DIALOG_DATA.length >= 10, `Expected >= 10 dialogues, got ${data.DIALOG_DATA.length}`);
  const ids = new Set(data.DIALOG_DATA.map((d) => d.id));
  assert.equal(ids.size, data.DIALOG_DATA.length);
  for (let i = 1; i <= 5; i += 1) {
    assert.ok(ids.has(`d${i}`), `Missing d${i}`);
  }
  for (const d of data.DIALOG_DATA) {
    assert.ok(d.title && d.level && d.desc && Array.isArray(d.lines) && d.lines.length >= 4);
    assert.ok(Array.isArray(d.phrases) && d.phrases.length >= 2);
  }
});

test('Reading passages has >= 8 A1-A2 texts with >= 2 questions each', () => {
  const data = loadExamData();
  assert.ok(Array.isArray(data.READING_DATA));
  assert.ok(data.READING_DATA.length >= 8, `Expected >= 8 reading passages, got ${data.READING_DATA.length}`);
  const ids = new Set();
  for (const r of data.READING_DATA) {
    assert.ok(r.id && r.title && r.level && r.type && Array.isArray(r.paragraphs) && r.paragraphs.length >= 1);
    assert.ok(!ids.has(r.id));
    ids.add(r.id);
    assert.ok(Array.isArray(r.questions) && r.questions.length >= 2);
    for (const q of r.questions) {
      assert.ok(q.q && Array.isArray(q.opts) && q.opts.length === 4);
      assert.ok(q.ans >= 0 && q.ans < 4 && q.exp);
    }
  }
});

test('CEFR Quiz bank has >= 60 unique questions across listening, grammar, vocab, reading', () => {
  const data = loadExamData();
  assert.ok(Array.isArray(data.QUIZ_DATA));
  assert.ok(data.QUIZ_DATA.length >= 60, `Expected >= 60 quiz questions, got ${data.QUIZ_DATA.length}`);
  const counts = { listening: 0, grammar: 0, vocab: 0, reading: 0 };
  const prompts = new Set();
  for (const q of data.QUIZ_DATA) {
    assert.ok(counts[q.type] !== undefined, `Unknown quiz type ${q.type}`);
    counts[q.type] += 1;
    assert.ok(q.q && Array.isArray(q.opts) && q.opts.length === 4 && q.ans >= 0 && q.ans < 4 && q.exp);
    if (q.type === 'listening') assert.ok(q.audio);
    const key = `${q.type}|${q.q}`;
    assert.ok(!prompts.has(key), `Duplicate quiz question: ${q.q}`);
    prompts.add(key);
  }
  assert.ok(counts.listening >= 15, `Need >= 15 listening, got ${counts.listening}`);
  assert.ok(counts.grammar >= 18, `Need >= 18 grammar, got ${counts.grammar}`);
  assert.ok(counts.vocab >= 15, `Need >= 15 vocab, got ${counts.vocab}`);
  assert.ok(counts.reading >= 10, `Need >= 10 reading, got ${counts.reading}`);
});
