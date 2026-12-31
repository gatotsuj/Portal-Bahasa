const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

test('n4 has zero external http/https URLs in index.html or css/styles.css', () => {
  const html = read('index.html').replace(/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, '');
  const css = read('css/styles.css');
  assert.doesNotMatch(html, /https?:\/\//i);
  assert.doesNotMatch(css, /https?:\/\//i);
});

test('n4 index.html uses classic scripts in dependency order', () => {
  const html = read('index.html');
  assert.doesNotMatch(html, /type=["']module["']/i);
  const srcs = [...html.matchAll(/<script\s+src="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(srcs.length >= 16, `Expected >= 16 script tags, got ${srcs.length}`);
  assert.ok(srcs.indexOf('js/data/kanji.js') < srcs.indexOf('js/storage.js'));
  assert.ok(srcs.indexOf('js/storage.js') < srcs.indexOf('js/audio.js'));
  assert.ok(srcs.indexOf('js/audio.js') < srcs.indexOf('js/modules/dashboard.js'));
  assert.equal(srcs[srcs.length - 1], 'js/app.js');
});

test('n4 manifest.json and sw.js are valid offline PWA files', () => {
  const manifest = JSON.parse(read('manifest.json'));
  assert.ok(manifest.name && manifest.short_name);
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.theme_color, '#4F46E5');
  assert.ok(fs.existsSync(path.join(ROOT, 'assets/icon.svg')));
  const sw = read('sw.js');
  assert.match(sw, /addEventListener\(['"]install['"]/);
  assert.match(sw, /addEventListener\(['"]fetch['"]/);
  assert.ok(sw.includes('js/app.js') && sw.includes('js/data/kanji.js') && sw.includes('js/data/vocab.js') && sw.includes('js/data/grammar.js'));
});
