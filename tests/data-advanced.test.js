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

test('grammar data has >= 80 unique patterns and >= 24 conjugation items', () => {
  const data = loadDataFiles(['js/data/grammar.js']);
  assert.ok(data.GRAMMAR_DATA.length >= 80, `Expected >= 80 grammar, got ${data.GRAMMAR_DATA.length}`);
  assert.ok(data.CONJUGATION_DATA.length >= 24, `Expected >= 24 conjugation, got ${data.CONJUGATION_DATA.length}`);

  const ids = new Set();
  for (const g of data.GRAMMAR_DATA) {
    assert.ok(!ids.has(g.id), `Duplicate grammar id: ${g.id}`);
    ids.add(g.id);
    assert.ok(g.title && g.level && g.formula && g.desc, `Invalid grammar: ${g.id}`);
    assert.ok(Array.isArray(g.examples) && g.examples.length >= 1, `Grammar ${g.id} needs examples`);
    for (const ex of g.examples) {
      assert.ok(ex.jp && ex.furi && ex.roma && ex.id, `Invalid example in ${g.id}`);
    }
  }

  for (const c of data.CONJUGATION_DATA) {
    assert.ok(c.dict && c.furi && c.mean && c.group && c.forms);
    assert.ok(c.forms.masu && c.forms.te && c.forms.nai && c.forms.ta, `Incomplete forms for ${c.dict}`);
  }
});

test('dokkai data has >= 8 passages with >= 2 valid questions each', () => {
  const data = loadDataFiles(['js/data/dokkai.js']);
  assert.ok(data.DOKKAI_DATA.length >= 8, `Expected >= 8 dokkai, got ${data.DOKKAI_DATA.length}`);
  const ids = new Set();
  for (const d of data.DOKKAI_DATA) {
    assert.ok(!ids.has(d.id), `Duplicate dokkai id: ${d.id}`);
    ids.add(d.id);
    assert.ok(d.title && d.type && Array.isArray(d.paragraphs) && d.paragraphs.length >= 1);
    assert.ok(Array.isArray(d.questions) && d.questions.length >= 2);
    for (const q of d.questions) {
      assert.ok(q.q && Array.isArray(q.opts) && q.opts.length === 4);
      assert.ok(Number.isInteger(q.ans) && q.ans >= 0 && q.ans < 4);
      assert.ok(q.exp);
    }
  }
});

test('choukai data has >= 10 dialogues with >= 2 lines and valid question', () => {
  const data = loadDataFiles(['js/data/choukai.js']);
  assert.ok(data.CHOUKAI_DATA.length >= 10, `Expected >= 10 choukai, got ${data.CHOUKAI_DATA.length}`);
  const ids = new Set();
  for (const c of data.CHOUKAI_DATA) {
    assert.ok(!ids.has(c.id), `Duplicate choukai id: ${c.id}`);
    ids.add(c.id);
    assert.ok(c.title && c.scene && Array.isArray(c.lines) && c.lines.length >= 2);
    for (const line of c.lines) {
      assert.ok(line.speaker && line.jp && line.furi && line.id);
    }
    assert.ok(c.question && Array.isArray(c.opts) && c.opts.length === 4);
    assert.ok(Number.isInteger(c.ans) && c.ans >= 0 && c.ans < 4);
    assert.ok(c.exp);
  }
});

test('quiz data has >= 60 unique questions covering mojigoi, bunpou, dokkai, and choukai', () => {
  const data = loadDataFiles(['js/data/quiz.js']);
  assert.ok(data.QUIZ_DATA.length >= 60, `Expected >= 60 quiz questions, got ${data.QUIZ_DATA.length}`);
  const ids = new Set();
  const types = new Set();
  for (const q of data.QUIZ_DATA) {
    assert.ok(!ids.has(q.id), `Duplicate quiz id: ${q.id}`);
    ids.add(q.id);
    types.add(q.type);
    assert.ok(q.q && Array.isArray(q.opts) && q.opts.length === 4);
    assert.ok(Number.isInteger(q.ans) && q.ans >= 0 && q.ans < 4);
    assert.ok(q.exp);
    if (q.type === 'choukai') assert.ok(q.audioText, `Choukai quiz ${q.id} missing audioText`);
    if (q.type === 'dokkai') assert.ok(q.passage, `Dokkai quiz ${q.id} missing passage`);
  }
  for (const reqType of ['mojigoi', 'bunpou', 'dokkai', 'choukai']) {
    assert.ok(types.has(reqType), `Quiz missing type: ${reqType}`);
  }
});
