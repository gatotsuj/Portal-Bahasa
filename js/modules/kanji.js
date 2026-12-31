(function (root) {
  'use strict';

  root.N5Go = root.N5Go || {};
  root.N5Go.modules = root.N5Go.modules || {};

  let search = '';
  let cat = 'Semua';
  let statusFilter = 'Semua';
  let mode = 'grid'; // 'grid' | 'quiz'
  let kQuiz = { score: 0, total: 0, current: null, options: [], answered: false, chosen: null };
  let drawing = false;
  let strokeHistory = [];
  let currentPath = [];

  function filterKanji(query, category, status, masteredIds) {
    const q = String(query || '').trim().toLowerCase();
    const doneSet = new Set(masteredIds || []);
    return (root.N5Data.KANJI_DATA || []).filter((k) => {
      const matchCat = category === 'Semua' || k.cat === category;
      const isDone = doneSet.has(k.id);
      const matchStatus =
        status === 'Semua' ||
        (status === 'Sudah Hafal' && isDone) ||
        (status === 'Belum Hafal' && !isDone);
      const matchQ =
        !q ||
        k.char.includes(q) ||
        k.mean.toLowerCase().includes(q) ||
        k.on.toLowerCase().includes(q) ||
        k.kun.toLowerCase().includes(q);
      return matchCat && matchStatus && matchQ;
    });
  }

  function renderGridHtml() {
    const state = root.N5Go.state;
    const filtered = filterKanji(search, cat, statusFilter, state.masteredKanji);
    if (filtered.length === 0) {
      return '<div class="card muted" style="text-align:center; padding:36px">Tidak ada Kanji yang cocok dengan filter.</div>';
    }
    return `
      <div class="grid grid-kanji">
        ${filtered.map((k) => {
          const done = state.masteredKanji.includes(k.id);
          return `
            <button class="card card-sm ${done ? 'card-done' : ''}" style="position:relative; display:flex; flex-direction:column; align-items:center; text-align:center; gap:4px" onclick="N5Go.modules.kanji.openModal('${k.id}')">
              ${done ? '<span class="dot-done" title="Sudah Hafal"></span>' : ''}
              <span class="font-jp" style="font-size:34px; font-weight:800; line-height:1.1">${k.char}</span>
              <span class="text-xs" style="font-weight:700">${k.mean}</span>
              ${state.showReading ? `<span class="font-jp text-xxs muted">${k.on}</span>` : ''}
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function updateGridOnly() {
    const gridEl = document.getElementById('kanji-grid');
    if (gridEl) gridEl.innerHTML = renderGridHtml();
  }

  function setSearch(val) {
    search = val;
    updateGridOnly();
  }

  function setCategory(c) {
    cat = c;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function setStatus(st) {
    statusFilter = st;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function redrawKanjiCanvas() {
    const canvas = document.getElementById('kanji-canvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 7;
    ctx.strokeStyle = document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a';
    for (const path of strokeHistory) {
      if (path.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(path[0].x, path[0].y);
      for (let i = 1; i < path.length; i += 1) ctx.lineTo(path[i].x, path[i].y);
      ctx.stroke();
    }
  }

  function initKanjiCanvas() {
    const canvas = document.getElementById('kanji-canvas');
    if (!canvas || !canvas.getContext) return;
    strokeHistory = [];
    currentPath = [];
    drawing = false;

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const pt = e.touches ? e.touches[0] : e;
      return {
        x: ((pt.clientX - rect.left) / rect.width) * canvas.width,
        y: ((pt.clientY - rect.top) / rect.height) * canvas.height,
      };
    }

    function start(e) {
      e.preventDefault();
      drawing = true;
      currentPath = [getPos(e)];
      strokeHistory.push(currentPath);
    }
    function move(e) {
      if (!drawing) return;
      e.preventDefault();
      currentPath.push(getPos(e));
      redrawKanjiCanvas();
    }
    function end() {
      drawing = false;
      currentPath = [];
    }

    canvas.onmousedown = start;
    canvas.onmousemove = move;
    canvas.onmouseup = end;
    canvas.onmouseleave = end;
    canvas.ontouchstart = start;
    canvas.ontouchmove = move;
    canvas.ontouchend = end;
  }

  function clearCanvas() {
    strokeHistory = [];
    redrawKanjiCanvas();
  }

  function undoCanvas() {
    strokeHistory.pop();
    redrawKanjiCanvas();
  }

  function openModal(id) {
    const k = (root.N5Data.KANJI_DATA || []).find((x) => x.id === id);
    if (!k) return;
    const done = root.N5Go.state.masteredKanji.includes(k.id);
    const body = document.getElementById('kanji-modal-body');
    const modal = document.getElementById('kanji-modal');
    if (!body || !modal) return;

    body.innerHTML = `
      <div class="stack-md">
        <div class="row-between">
          <span class="badge">${k.cat} • ${k.strokes} Goresan</span>
          <button class="btn btn-sm btn-soft" onclick="N5Go.modules.kanji.closeModal()">✕ Tutup</button>
        </div>

        <div class="grid-modal-2">
          <div class="stack-md">
            <div class="row" style="gap:16px">
              <div class="card-soft font-jp text-accent" style="width:88px; height:88px; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:52px; font-weight:800">
                ${k.char}
              </div>
              <div class="stack-sm">
                <h3 class="h2">${k.mean}</h3>
                <div class="text-xs muted"><strong>Onyomi:</strong> <span class="font-jp">${k.on}</span></div>
                <div class="text-xs muted"><strong>Kunyomi:</strong> <span class="font-jp">${k.kun}</span></div>
              </div>
            </div>

            <div class="stack-sm">
              <span class="text-xxs muted" style="font-weight:800; text-transform:uppercase">Contoh Kosakata</span>
              ${k.ex.map((e) => `
                <div class="card-soft row-between">
                  <div>
                    <div class="font-jp" style="font-weight:700">${e.w} <span class="text-xs muted">(${e.r})</span></div>
                    <div class="text-xs muted">${e.m}</div>
                  </div>
                  <button class="btn btn-sm btn-accent-soft" onclick="N5Go.audio.speak('${e.r}')">🔊</button>
                </div>
              `).join('')}
            </div>

            <button class="btn btn-block ${done ? 'btn-success' : 'btn-primary'}" onclick="N5Go.modules.kanji.toggleMaster('${k.id}')">
              ${done ? '✓ Sudah Hafal (Klik untuk batal)' : 'Tandai Sudah Hafal'}
            </button>
          </div>

          <div class="stack-sm" style="text-align:center">
            <div class="text-xs muted" style="font-weight:700">Kanvas Pola Latihan Menulis</div>
            <div class="canvas-wrap sm">
              <div class="canvas-guide-lines"></div>
              <div class="canvas-ghost">${k.char}</div>
              <canvas id="kanji-canvas" width="240" height="240"></canvas>
            </div>
            <div class="row" style="justify-content:center">
              <button class="btn btn-sm btn-outline" onclick="N5Go.modules.kanji.undoCanvas()">↶ Undo</button>
              <button class="btn btn-sm btn-soft" onclick="N5Go.modules.kanji.clearCanvas()">🗑 Bersihkan</button>
            </div>
          </div>
        </div>
      </div>
    `;
    modal.classList.add('open');
    initKanjiCanvas();
  }

  function closeModal() {
    const modal = document.getElementById('kanji-modal');
    if (modal) modal.classList.remove('open');
  }

  function toggleMaster(id) {
    const arr = root.N5Go.state.masteredKanji;
    const idx = arr.indexOf(id);
    if (idx > -1) arr.splice(idx, 1);
    else arr.push(id);
    if (root.N5Go.saveState) root.N5Go.saveState();
    openModal(id);
    updateGridOnly();
  }

  function startQuiz() {
    mode = 'quiz';
    kQuiz.score = 0;
    kQuiz.total = 0;
    nextQuiz();
  }

  function nextQuiz() {
    const pool = root.N5Data.KANJI_DATA || [];
    const target = pool[Math.floor(Math.random() * pool.length)];
    const opts = [target];
    while (opts.length < 4 && opts.length < pool.length) {
      const rand = pool[Math.floor(Math.random() * pool.length)];
      if (!opts.some((o) => o.id === rand.id)) opts.push(rand);
    }
    opts.sort(() => Math.random() - 0.5);
    kQuiz.current = target;
    kQuiz.options = opts;
    kQuiz.answered = false;
    kQuiz.chosen = null;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function answerQuiz(idx) {
    if (kQuiz.answered) return;
    kQuiz.answered = true;
    kQuiz.chosen = idx;
    kQuiz.total += 1;
    if (kQuiz.options[idx].id === kQuiz.current.id) {
      kQuiz.score += 1;
      if (root.N5Go.audio) root.N5Go.audio.speak(kQuiz.current.ex[0].r);
    }
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function render(el) {
    const all = root.N5Data.KANJI_DATA || [];
    const categories = ['Semua', ...new Set(all.map((k) => k.cat))];

    if (mode === 'quiz' && kQuiz.current) {
      el.innerHTML = `
        <div class="stack-md">
          <div class="row-between">
            <button class="btn btn-sm btn-outline" onclick="N5Go.modules.kanji.setMode('grid')">← Kembali ke Daftar Kanji</button>
            <span class="badge badge-success">Skor: ${kQuiz.score}/${kQuiz.total}</span>
          </div>
          <div class="card stack-md" style="max-width:480px; margin:0 auto; text-align:center">
            <span class="text-xs muted" style="font-weight:700">Apa arti dari Kanji ini?</span>
            <div class="card-soft font-jp text-accent" style="width:130px; height:130px; margin:0 auto; display:flex; align-items:center; justify-content:center; font-size:70px; font-weight:800">
              ${kQuiz.current.char}
            </div>
            <div class="stack-sm">
              ${kQuiz.options.map((opt, idx) => {
                let cls = '';
                if (kQuiz.answered) {
                  if (opt.id === kQuiz.current.id) cls = 'correct';
                  else if (idx === kQuiz.chosen) cls = 'wrong';
                }
                return `
                  <button class="option-btn ${cls}" ${kQuiz.answered ? 'disabled' : ''} onclick="N5Go.modules.kanji.answerQuiz(${idx})">
                    <span class="option-num">${idx + 1}</span>
                    <span>${opt.mean} <span class="text-xs muted font-jp">(${opt.on})</span></span>
                  </button>
                `;
              }).join('')}
            </div>
            ${kQuiz.answered ? `
              <div class="card-soft text-xs" style="text-align:left">
                <strong>${kQuiz.current.char}</strong> = ${kQuiz.current.mean} • On: <span class="font-jp">${kQuiz.current.on}</span> • Kun: <span class="font-jp">${kQuiz.current.kun}</span>
              </div>
              <button class="btn btn-primary btn-block" onclick="N5Go.modules.kanji.nextQuiz()">Kanji Berikutnya →</button>
            ` : ''}
          </div>
        </div>
      `;
      return;
    }

    el.innerHTML = `
      <div class="stack-md">
        <div class="card card-sm stack-sm">
          <div class="row-between">
            <input type="text" class="input" style="flex:1; min-width:200px" value="${search.replace(/"/g, '&quot;')}" oninput="N5Go.modules.kanji.setSearch(this.value)" placeholder="Cari Kanji, arti, Onyomi, Kunyomi..." />
            <div class="row-wrap">
              ${['Semua', 'Belum Hafal', 'Sudah Hafal'].map((st) => `
                <button class="btn btn-sm ${statusFilter === st ? 'btn-dark' : 'btn-soft'}" onclick="N5Go.modules.kanji.setStatus('${st}')">${st}</button>
              `).join('')}
              <button class="btn btn-sm btn-primary" onclick="N5Go.modules.kanji.startQuiz()">⚡ Kuis Kanji</button>
            </div>
          </div>
          <div class="row-wrap">
            ${categories.map((c) => `
              <button class="btn btn-sm ${cat === c ? 'btn-accent-soft' : 'btn-soft'}" onclick="N5Go.modules.kanji.setCategory('${c}')">${c}</button>
            `).join('')}
          </div>
        </div>

        <div id="kanji-grid">${renderGridHtml()}</div>
      </div>
    `;
  }

  function setMode(m) {
    mode = m;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  root.N5Go.modules.kanji = {
    filterKanji,
    updateGridOnly,
    setSearch,
    setCategory,
    setStatus,
    setMode,
    openModal,
    closeModal,
    clearCanvas,
    undoCanvas,
    toggleMaster,
    startQuiz,
    answerQuiz,
    nextQuiz,
    render
  };
})(typeof window !== 'undefined' ? window : globalThis);
