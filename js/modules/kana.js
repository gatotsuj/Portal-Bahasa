(function (root) {
  'use strict';

  root.N5Go = root.N5Go || {};
  root.N5Go.modules = root.N5Go.modules || {};

  let scriptType = 'hiragana'; // 'hiragana' | 'katakana'
  let groupType = 'basic';     // 'basic' | 'dakuten' | 'youon'
  let subView = 'chart';       // 'chart' | 'write' | 'drill'
  let selectedChar = null;
  let showGhost = true;

  let drill = { score: 0, total: 0, current: null, options: [], answered: false, chosen: null, audioOnly: false };
  let canvasStrokes = [];
  let currentStroke = null;

  function getActiveList() {
    const d = root.N5Data || {};
    if (scriptType === 'hiragana') {
      if (groupType === 'dakuten') return d.HIRAGANA_DAKUTEN || [];
      if (groupType === 'youon') return d.HIRAGANA_YOUON || [];
      return d.HIRAGANA_BASIC || [];
    }
    if (groupType === 'dakuten') return d.KATAKANA_DAKUTEN || [];
    if (groupType === 'youon') return d.KATAKANA_YOUON || [];
    return d.KATAKANA_BASIC || [];
  }

  function ensureSelected() {
    const list = getActiveList().filter((x) => x.c);
    if (!selectedChar || !list.some((x) => x.c === selectedChar.c)) {
      selectedChar = list[0] || { c: 'あ', r: 'a', s: 3, tip: '' };
    }
    return selectedChar;
  }

  function setMode(script, group) {
    if (script) scriptType = script;
    if (group) groupType = group;
    selectedChar = null;
    ensureSelected();
    canvasStrokes = [];
    if (subView === 'drill') nextDrill();
    else if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function setSubView(view) {
    subView = view;
    if (view === 'drill') startDrill();
    else if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function selectChar(ch) {
    const found = getActiveList().find((x) => x.c === ch);
    if (!found) return;
    selectedChar = found;
    canvasStrokes = [];
    if (root.N5Go.audio) root.N5Go.audio.speak(found.c);
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function toggleMaster(ch) {
    const arr = root.N5Go.state.masteredKana;
    const idx = arr.indexOf(ch);
    if (idx > -1) arr.splice(idx, 1);
    else arr.push(ch);
    if (root.N5Go.saveState) root.N5Go.saveState();
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function startDrill(audioOnly) {
    subView = 'drill';
    drill.score = 0;
    drill.total = 0;
    drill.audioOnly = Boolean(audioOnly);
    nextDrill();
  }

  function nextDrill() {
    const pool = getActiveList().filter((x) => x.c);
    const target = pool[Math.floor(Math.random() * pool.length)];
    const opts = [target];
    while (opts.length < 4 && opts.length < pool.length) {
      const rand = pool[Math.floor(Math.random() * pool.length)];
      if (!opts.some((o) => o.r === rand.r)) opts.push(rand);
    }
    opts.sort(() => Math.random() - 0.5);
    drill.current = target;
    drill.options = opts;
    drill.answered = false;
    drill.chosen = null;
    if (drill.audioOnly && root.N5Go.audio) root.N5Go.audio.speak(target.c);
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function answerDrill(romaji) {
    if (drill.answered) return;
    drill.answered = true;
    drill.chosen = romaji;
    drill.total += 1;
    if (romaji === drill.current.r) {
      drill.score += 1;
      if (root.N5Go.audio) root.N5Go.audio.speak(drill.current.c);
    }
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  // --- Writing Canvas ---
  function redrawCanvas() {
    const canvas = document.getElementById('kana-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isDark = document.documentElement.classList.contains('dark');
    ctx.strokeStyle = isDark ? '#F8FAFC' : '#0F172A';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (const stroke of canvasStrokes) {
      if (stroke.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(stroke[0].x, stroke[0].y);
      for (let i = 1; i < stroke.length; i++) {
        ctx.lineTo(stroke[i].x, stroke[i].y);
      }
      ctx.stroke();
    }
  }

  function initCanvas() {
    const canvas = document.getElementById('kana-canvas');
    if (!canvas) return;
    redrawCanvas();

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) * (canvas.width / rect.width),
        y: (e.clientY - rect.top) * (canvas.height / rect.height)
      };
    }

    canvas.onpointerdown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      currentStroke = [getPos(e)];
      canvasStrokes.push(currentStroke);
    };
    canvas.onpointermove = (e) => {
      if (!currentStroke) return;
      currentStroke.push(getPos(e));
      redrawCanvas();
    };
    canvas.onpointerup = () => { currentStroke = null; };
    canvas.onpointercancel = () => { currentStroke = null; };
  }

  function clearCanvas() {
    canvasStrokes = [];
    redrawCanvas();
  }

  function undoCanvas() {
    canvasStrokes.pop();
    redrawCanvas();
  }

  function toggleGhost() {
    showGhost = !showGhost;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function nextWriteChar(delta) {
    const list = getActiveList().filter((x) => x.c);
    const cur = ensureSelected();
    const idx = list.findIndex((x) => x.c === cur.c);
    selectedChar = list[(idx + delta + list.length) % list.length];
    canvasStrokes = [];
    if (root.N5Go.audio) root.N5Go.audio.speak(selectedChar.c);
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function render(el) {
    const state = root.N5Go.state;
    const list = getActiveList();
    const cur = ensureSelected();
    const isMastered = state.masteredKana.includes(cur.c);
    const colsClass = groupType === 'youon' ? 'grid-3' : 'grid-5';

    el.innerHTML = `
      <div class="stack-md">
        <!-- Controls Bar -->
        <div class="card card-sm stack-sm">
          <div class="row-between">
            <div class="row-wrap">
              <button class="btn btn-sm ${scriptType === 'hiragana' ? 'btn-primary' : 'btn-soft'}" onclick="N5Go.modules.kana.setMode('hiragana', null)">Hiragana (あ)</button>
              <button class="btn btn-sm ${scriptType === 'katakana' ? 'btn-primary' : 'btn-soft'}" onclick="N5Go.modules.kana.setMode('katakana', null)">Katakana (ア)</button>
              <span class="muted">|</span>
              <button class="btn btn-sm ${groupType === 'basic' ? 'btn-dark' : 'btn-outline'}" onclick="N5Go.modules.kana.setMode(null, 'basic')">Dasar (46)</button>
              <button class="btn btn-sm ${groupType === 'dakuten' ? 'btn-dark' : 'btn-outline'}" onclick="N5Go.modules.kana.setMode(null, 'dakuten')">Dakuten (25)</button>
              <button class="btn btn-sm ${groupType === 'youon' ? 'btn-dark' : 'btn-outline'}" onclick="N5Go.modules.kana.setMode(null, 'youon')">Youon (33)</button>
            </div>

            <div class="row-wrap">
              <button class="btn btn-sm ${subView === 'chart' ? 'btn-accent-soft' : 'btn-soft'}" onclick="N5Go.modules.kana.setSubView('chart')">📋 Tabel</button>
              <button class="btn btn-sm ${subView === 'write' ? 'btn-accent-soft' : 'btn-soft'}" onclick="N5Go.modules.kana.setSubView('write')">✍️ Menulis</button>
              <button class="btn btn-sm ${subView === 'drill' ? 'btn-accent-soft' : 'btn-soft'}" onclick="N5Go.modules.kana.startDrill(false)">⚡ Drill</button>
            </div>
          </div>
        </div>

        ${subView === 'chart' ? `
          <div class="grid-kana-layout stack-md">
            <div class="card">
              <div class="grid ${colsClass}" style="gap:8px">
                ${list.map((item) => {
                  if (!item.c) return '<div></div>';
                  const active = cur.c === item.c;
                  const done = state.masteredKana.includes(item.c);
                  return `
                    <button class="kana-cell ${active ? 'active' : done ? 'done' : ''}" onclick="N5Go.modules.kana.selectChar('${item.c}')">
                      ${done ? '<span class="dot-done"></span>' : ''}
                      <span class="font-jp" style="font-size:${groupType === 'youon' ? '22px' : '26px'}; font-weight:800; line-height:1.1">${item.c}</span>
                      ${state.showReading ? `<span class="text-xs muted" style="font-weight:700; margin-top:4px">${item.r}</span>` : ''}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="card stack-md" style="position:sticky; top:80px">
              <div style="text-align:center">
                <div class="card-soft font-jp text-accent" style="width:116px; height:116px; margin:0 auto; display:flex; align-items:center; justify-content:center; font-size:${cur.c.length > 1 ? '44px' : '60px'}; font-weight:800">
                  ${cur.c}
                </div>
                <div class="row" style="justify-content:center; margin-top:12px">
                  <span style="font-size:24px; font-weight:800; text-transform:uppercase">${cur.r}</span>
                  <button class="btn btn-sm btn-accent-soft" onclick="N5Go.audio.speak('${cur.c}')">🔊 Putar</button>
                </div>
                <p class="text-xs muted" style="margin:4px 0 0">Jumlah Goresan: <strong>${cur.s}</strong></p>
              </div>

              <div class="card-soft stack-sm">
                <span class="text-xxs muted" style="font-weight:800; text-transform:uppercase">Tips Mengingat</span>
                <p class="text-sm" style="margin:0">${cur.tip}</p>
              </div>

              <button class="btn btn-block ${isMastered ? 'btn-success' : 'btn-dark'}" onclick="N5Go.modules.kana.toggleMaster('${cur.c}')">
                ${isMastered ? '✓ Sudah Hafal' : 'Tandai Sudah Hafal'}
              </button>
              <button class="btn btn-outline btn-sm btn-block" onclick="N5Go.modules.kana.setSubView('write')">
                ✍️ Latih Tulis "${cur.c}" di Kanvas
              </button>
            </div>
          </div>
        ` : subView === 'write' ? `
          <div class="card stack-md" style="max-width:460px; margin:0 auto; text-align:center">
            <div class="row-between">
              <button class="btn btn-sm btn-outline" onclick="N5Go.modules.kana.nextWriteChar(-1)">← Sebelumnya</button>
              <div>
                <strong class="font-jp" style="font-size:20px">${cur.c}</strong>
                <span class="badge badge-accent" style="margin-left:6px">${cur.r.toUpperCase()}</span>
              </div>
              <button class="btn btn-sm btn-outline" onclick="N5Go.modules.kana.nextWriteChar(1)">Berikutnya →</button>
            </div>

            <div class="canvas-wrap">
              <div class="canvas-guide-lines"></div>
              ${showGhost ? `<div class="canvas-ghost" style="font-size:${cur.c.length > 1 ? '115px' : '180px'}">${cur.c}</div>` : ''}
              <canvas id="kana-canvas" width="280" height="280"></canvas>
            </div>

            <p class="text-xs muted" style="margin:0">${cur.tip} (${cur.s} goresan)</p>

            <div class="row-wrap" style="justify-content:center">
              <button class="btn btn-sm btn-soft" onclick="N5Go.modules.kana.toggleGhost()">${showGhost ? '👁 Sembunyikan Panduan' : '👁 Tampilkan Panduan'}</button>
              <button class="btn btn-sm btn-outline" onclick="N5Go.modules.kana.undoCanvas()">↶ Undo</button>
              <button class="btn btn-sm btn-outline" onclick="N5Go.modules.kana.clearCanvas()">🗑 Hapus</button>
              <button class="btn btn-sm btn-accent-soft" onclick="N5Go.audio.speak('${cur.c}')">🔊 Suara</button>
            </div>
          </div>
        ` : `
          <div class="card stack-md" style="max-width:440px; margin:0 auto; text-align:center">
            <div class="row-between">
              <div class="row">
                <button class="btn btn-sm ${!drill.audioOnly ? 'btn-primary' : 'btn-soft'}" onclick="N5Go.modules.kana.startDrill(false)">Tebak Huruf</button>
                <button class="btn btn-sm ${drill.audioOnly ? 'btn-primary' : 'btn-soft'}" onclick="N5Go.modules.kana.startDrill(true)">🔊 Tebak Suara</button>
              </div>
              <span class="badge badge-success">Skor: ${drill.score}/${drill.total}</span>
            </div>

            <div class="card-soft" style="width:136px; height:136px; margin:0 auto; display:flex; align-items:center; justify-content:center">
              ${drill.audioOnly && !drill.answered ? `
                <button class="btn btn-primary" onclick="N5Go.audio.speak('${drill.current.c}')">🔊 Dengarkan</button>
              ` : `
                <span class="font-jp" style="font-size:${drill.current.c.length > 1 ? '48px' : '68px'}; font-weight:800">${drill.current.c}</span>
              `}
            </div>

            <div class="grid grid-2" style="grid-template-columns:repeat(2,1fr)">
              ${drill.options.map((opt) => {
                let cls = '';
                if (drill.answered) {
                  if (opt.r === drill.current.r) cls = 'correct';
                  else if (opt.r === drill.chosen) cls = 'wrong';
                }
                return `
                  <button class="option-btn ${cls}" style="justify-content:center; font-size:18px; text-transform:uppercase" ${drill.answered ? 'disabled' : ''} onclick="N5Go.modules.kana.answerDrill('${opt.r}')">
                    ${opt.r}
                  </button>
                `;
              }).join('')}
            </div>

            ${drill.answered ? `
              <button class="btn btn-primary btn-block" onclick="N5Go.modules.kana.nextDrill()">Soal Berikutnya →</button>
            ` : ''}
          </div>
        `}
      </div>
    `;

    if (subView === 'write') {
      initCanvas();
    }
  }

  root.N5Go.modules.kana = {
    getActiveList,
    setMode,
    setSubView,
    selectChar,
    toggleMaster,
    startDrill,
    answerDrill,
    nextDrill,
    initCanvas,
    clearCanvas,
    undoCanvas,
    toggleGhost,
    nextWriteChar,
    render
  };
})(typeof window !== 'undefined' ? window : globalThis);
