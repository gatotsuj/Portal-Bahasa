const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function loadExamData() {
  const win = {};
  win.window = win;
  win.globalThis = win;
  for (const rel of ['js/data/grammar.js', 'js/data/dokkai.js', 'js/data/choukai.js', 'js/data/quiz.js']) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    new Function('window', 'globalThis', code)(win, win);
  }
  return win.N4Data;
}

test('N4 Grammar has >= 120 unique patterns and >= 24 conjugation drill items', () => {
  const data = loadExamData();
  assert.ok(Array.isArray(data.GRAMMAR_DATA));
  assert.ok(data.GRAMMAR_DATA.length >= 120, `Expected >= 120 N4 grammar patterns, got ${data.GRAMMAR_DATA.length}`);
  const ids = new Set();
  const patterns = new Set();
  for (const g of data.GRAMMAR_DATA) {
    assert.ok(g.id && g.pattern && g.meaning && g.cat && g.formula && g.example && g.exampleId);
    assert.ok(!ids.has(g.id));
    assert.ok(!patterns.has(g.pattern), `Duplicate grammar pattern ${g.pattern}`);
    ids.add(g.id);
    patterns.add(g.pattern);
  }
  assert.ok(Array.isArray(data.CONJUGATION_DRILL));
  assert.ok(data.CONJUGATION_DRILL.length >= 24, `Expected >= 24 conjugation drill items, got ${data.CONJUGATION_DRILL.length}`);
});

test('N4 Dokkai has >= 8 passages with >= 2 questions each', () => {
  const data = loadExamData();
  assert.ok(Array.isArray(data.DOKKAI_DATA));
  assert.ok(data.DOKKAI_DATA.length >= 8, `Expected >= 8 dokkai, got ${data.DOKKAI_DATA.length}`);
  for (const d of data.DOKKAI_DATA) {
    assert.ok(d.id && d.title && d.type && Array.isArray(d.paragraphs) && d.paragraphs.length >= 1);
    assert.ok(Array.isArray(d.questions) && d.questions.length >= 2);
    for (const q of d.questions) {
      assert.ok(q.q && Array.isArray(q.opts) && q.opts.length === 4 && q.ans >= 0 && q.ans < 4 && q.exp);
    }
  }
});

test('N4 Choukai has >= 10 dialogues with >= 2 lines and valid question', () => {
  const data = loadExamData();
  assert.ok(Array.isArray(data.CHOUKAI_DATA));
  assert.ok(data.CHOUKAI_DATA.length >= 10, `Expected >= 10 choukai, got ${data.CHOUKAI_DATA.length}`);
  for (const c of data.CHOUKAI_DATA) {
    assert.ok(c.id && c.title && Array.isArray(c.lines) && c.lines.length >= 2);
    assert.ok(c.question && c.question.q && Array.isArray(c.question.opts) && c.question.opts.length === 4);
  }
});

test('N4 Quiz has >= 60 unique questions across mojigoi, bunpou, dokkai, choukai', () => {
  const data = loadExamData();
  assert.ok(Array.isArray(data.QUIZ_DATA));
  assert.ok(data.QUIZ_DATA.length >= 60, `Expected >= 60 quiz questions, got ${data.QUIZ_DATA.length}`);
  const counts = { mojigoi: 0, bunpou: 0, dokkai: 0, choukai: 0 };
  const seen = new Set();
  for (const q of data.QUIZ_DATA) {
    assert.ok(counts[q.type] !== undefined);
    counts[q.type] += 1;
    assert.ok(q.q && Array.isArray(q.opts) && q.opts.length === 4 && q.ans >= 0 && q.ans < 4 && q.exp);
    if (q.type === 'choukai') assert.ok(q.audio);
    const key = `${q.type}|${q.q}`;
    assert.ok(!seen.has(key), `Duplicate quiz question: ${q.q}`);
    seen.add(key);
  }
  assert.ok(counts.mojigoi >= 16);
  assert.ok(counts.bunpou >= 18);
  assert.ok(counts.dokkai >= 12);
  assert.ok(counts.choukai >= 14);
});
