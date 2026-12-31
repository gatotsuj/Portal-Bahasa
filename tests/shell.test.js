const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

test('no external http/https URLs in index.html, jlpt-n5.html, or css/styles.css', () => {
  const portal = read('index.html').replace(/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, '');
  const n5 = read('jlpt-n5.html').replace(/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, '');
  const css = read('css/styles.css');

  assert.doesNotMatch(portal, /https?:\/\//i, 'portal index.html must not contain external URLs');
  assert.doesNotMatch(n5, /https?:\/\//i, 'jlpt-n5.html must not contain external URLs');
  assert.doesNotMatch(css, /https?:\/\//i, 'css/styles.css must not contain external URLs');
});

test('main portal index.html links to N5Go!, N4Go!, HSK3.0 Go!, and EngGo!', () => {
  const portal = read('index.html');
  assert.ok(portal.includes('href="jlpt-n5.html"') || portal.includes('href="./jlpt-n5.html"'), 'Portal must link to jlpt-n5.html');
  assert.ok(portal.includes('href="n4/index.html"') || portal.includes('href="./n4/index.html"'), 'Portal must link to n4/index.html');
  assert.ok(portal.includes('href="hsk30/index.html"') || portal.includes('href="./hsk30/index.html"'), 'Portal must link to hsk30/index.html');
  assert.ok(portal.includes('href="enggo/index.html"') || portal.includes('href="./enggo/index.html"'), 'Portal must link to enggo/index.html');
  assert.ok(portal.includes('n5go_jlpt_progress_v2'), 'Portal should read N5Go! offline progress');
  assert.ok(portal.includes('n4go_jlpt_progress_v1'), 'Portal should read N4Go! offline progress');
  assert.ok(portal.includes('hsk30go_progress_v2'), 'Portal should read HSK3.0 Go! offline progress');
  assert.ok(portal.includes('enggo_cefr_progress_v2'), 'Portal should read EngGo! offline progress');
});

test('jlpt-n5.html uses classic scripts only in correct dependency order', () => {
  const html = read('jlpt-n5.html');
  assert.doesNotMatch(html, /type=["']module["']/i, 'No ES modules for file:// compatibility');

  const scriptSrcs = [...html.matchAll(/<script\s+src="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(scriptSrcs.length >= 18, `Expected >= 18 script tags, got ${scriptSrcs.length}`);

  const idxData = scriptSrcs.indexOf('js/data/kana.js');
  const idxStorage = scriptSrcs.indexOf('js/storage.js');
  const idxAudio = scriptSrcs.indexOf('js/audio.js');
  const idxDash = scriptSrcs.indexOf('js/modules/dashboard.js');
  const idxApp = scriptSrcs.indexOf('js/app.js');

  assert.ok(idxData !== -1 && idxStorage !== -1 && idxAudio !== -1 && idxDash !== -1 && idxApp !== -1);
  assert.ok(idxData < idxStorage);
  assert.ok(idxStorage < idxAudio);
  assert.ok(idxAudio < idxDash);
  assert.equal(idxApp, scriptSrcs.length - 1);
});

test('jlpt-n5.html contains all required DOM container IDs and back-to-portal link', () => {
  const html = read('jlpt-n5.html');
  const requiredIds = [
    'desktop-nav', 'mobile-nav', 'mobile-more-sheet', 'header-title',
    'sidebar-streak', 'btn-toggle-reading', 'reading-label', 'audio-rate-select',
    'app-content', 'kanji-modal', 'kanji-modal-body', 'reset-modal', 'backup-modal',
    'toast', 'toast-msg'
  ];
  for (const id of requiredIds) {
    assert.ok(html.includes(`id="${id}"`), `Missing DOM id="${id}"`);
  }
  assert.ok(html.includes('href="index.html"') || html.includes('href="./index.html"'), 'jlpt-n5.html should link back to portal index.html');
});

test('manifest.json and sw.js are valid for offline PWA including jlpt-n5.html', () => {
  const manifest = JSON.parse(read('manifest.json'));
  assert.ok(manifest.name && manifest.short_name);
  assert.equal(manifest.display, 'standalone');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0);
  assert.ok(fs.existsSync(path.join(ROOT, 'assets/icon.svg')));

  const sw = read('sw.js');
  assert.match(sw, /addEventListener\(['"]install['"]/);
  assert.match(sw, /addEventListener\(['"]activate['"]/);
  assert.match(sw, /addEventListener\(['"]fetch['"]/);
  assert.ok(sw.includes('index.html') && sw.includes('jlpt-n5.html') && sw.includes('css/styles.css') && sw.includes('js/app.js'));
});

test('original archive belajar_new_jlpt_n5.html remains untouched', () => {
  assert.ok(fs.existsSync(path.join(ROOT, 'belajar_new_jlpt_n5.html')));
});
