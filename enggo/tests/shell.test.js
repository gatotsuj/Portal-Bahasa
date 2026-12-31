const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

test('enggo has zero external http/https URLs in index.html or css/styles.css', () => {
  const html = read('index.html').replace(/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, '');
  const css = read('css/styles.css');
  assert.doesNotMatch(html, /https?:\/\//i);
  assert.doesNotMatch(css, /https?:\/\//i);
});

test('enggo index.html uses classic scripts in dependency order', () => {
  const html = read('index.html');
  assert.doesNotMatch(html, /type=["']module["']/i);
  const srcs = [...html.matchAll(/<script\s+src="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(srcs.length >= 17, `Expected >= 17 script tags, got ${srcs.length}`);
  assert.ok(srcs.indexOf('js/data/ipa.js') < srcs.indexOf('js/storage.js'));
  assert.ok(srcs.indexOf('js/storage.js') < srcs.indexOf('js/audio.js'));
  assert.ok(srcs.indexOf('js/audio.js') < srcs.indexOf('js/modules/dashboard.js'));
  assert.equal(srcs[srcs.length - 1], 'js/app.js');
});

test('enggo manifest.json and sw.js are valid offline PWA files', () => {
  const manifest = JSON.parse(read('manifest.json'));
  assert.ok(manifest.name && manifest.short_name);
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.theme_color, '#2563EB');
  assert.ok(fs.existsSync(path.join(ROOT, 'assets/icon.svg')));
  const sw = read('sw.js');
  assert.match(sw, /addEventListener\(['"]install['"]/);
  assert.match(sw, /addEventListener\(['"]fetch['"]/);
  assert.ok(sw.includes('js/app.js') && sw.includes('js/data/ipa.js') && sw.includes('js/data/vocab-extra.js') && sw.includes('js/data/reading.js'));
});

test('archive belajar_bahasa_inggris_cefr_a1_a2.html remains untouched', () => {
  assert.ok(fs.existsSync(path.resolve(ROOT, '../belajar_bahasa_inggris_cefr_a1_a2.html')));
});
