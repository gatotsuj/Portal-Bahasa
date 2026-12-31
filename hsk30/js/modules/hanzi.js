(function (root) {
  'use strict';

  root.HSKGo = root.HSKGo || {};
  root.HSKGo.modules = root.HSKGo.modules || {};

  let search = '';
  let cat = 'Semua';
  let statusFilter = 'Semua';
  let mode = 'grid'; // 'grid' | 'quiz'
  let activeModalId = null;
  let showGuide = true;
  let strokes = [];
  let currentStroke = null;
  let hQuiz = { score: 0, total: 0, current: null, options: [], answered: false, chosen: null };

  function filterHanzi(query, category, status, masteredIds) {
    const q = String(query || '').trim().toLowerCase();
    const doneSet = new Set(masteredIds || []);
    return (root.HSKData.HANZI_DATA || []).filter((h) => {
      const matchCat = category === 'Semua' || h.cat === category;
      const isDone = doneSet.has(h.id);
      const matchStatus =
        status === 'Semua' ||
        (status === 'Sudah Hafal' && isDone) ||
        (status === 'Belum Hafal' && !isDone);
      const matchQ =
        !q ||
        h.char.includes(q) ||
        h.pin.toLowerCase().includes(q) ||
        h.mean.toLowerCase().includes(q) ||
        h.rad.toLowerCase().includes(q);
      return matchCat && matchStatus && matchQ;
    });
  }

  function renderGridHtml() {
    const state = root.HSKGo.state;
    const filtered = filterHanzi(search, cat, statusFilter, state.masteredHanzi);
    if (!filtered.length) {
      return '<div class="card muted" style="text-align:center; padding:36px">Tidak ada Hanzi yang cocok dengan filter.</div>';
    }
    return `
      <div class="grid grid-hanzi">
        ${filtered.map((h) => {
          const done = state.masteredHanzi.includes(h.id);
          return `
            <button class="card card-sm ${done ? 'card-done' : ''}" style="position:relative; display:flex; flex-direction:column; align-items:center; text-align:center; gap:3px" onclick="HSKGo.modules.hanzi.openModal('${h.id}')">
              ${done ? '<span class="dot-done"></span>' : ''}
              <span class="font-zh" style="font-size:34px; font-weight:800; line-height:1.15">${h.char}</span>
              ${state.showPinyin ? `<span class="text-xs">${root.HSKGo.audio.colorizePinyin(h.pin)}</span>` : ''}
              <span class="text-xxs muted" style="font-weight:700">${h.mean}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function updateGridOnly() {
    const el = document.getElementById('hanzi-grid');
    if (el) el.innerHTML = renderGridHtml();
  }

  function setSearch(val) {
    search = val;
    updateGridOnly();
  }

  function setCategory(c) {
    cat = c;
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function setStatus(st) {
    statusFilter = st;
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function setMode(m) {
    mode = m;
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  // --- Tian Zi Ge Canvas ---
  function redrawCanvas() {
    const canvas = document.getElementById('hanzi-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isDark = document.documentElement.classList.contains('dark');
    ctx.strokeStyle = isDark ? '#F8FAFC' : '#0F172A';
    ctx.fillStyle = ctx.strokeStyle;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (const st of strokes) {
      if (st.length === 1) {
        ctx.beginPath();
        ctx.arc(st[0].x, st[0].y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }
      if (st.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(st[0].x, st[0].y);
      for (let i = 1; i < st.length; i++) ctx.lineTo(st[i].x, st[i].y);
      ctx.stroke();
    }
  }

  function initCanvas() {
    const canvas = document.getElementById('hanzi-canvas');
    if (!canvas) return;
    redrawCanvas();

    function getPos(e) {
      const r = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - r.left) * (canvas.width / r.width),
        y: (e.clientY - r.top) * (canvas.height / r.height)
      };
    }

    canvas.onpointerdown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      currentStroke = [getPos(e)];
      strokes.push(currentStroke);
      redrawCanvas();
    };
    canvas.onpointermove = (e) => {
      if (!currentStroke) return;
      currentStroke.push(getPos(e));
      redrawCanvas();
    };
    canvas.onpointerup = () => { currentStroke = null; };
    canvas.onpointercancel = () => { currentStroke = null; };
  }

  function clearCanvas() { strokes = []; redrawCanvas(); }
  function undoCanvas() { strokes.pop(); redrawCanvas(); }
  function toggleGuide() {
    showGuide = !showGuide;
    if (activeModalId) openModal(activeModalId, true);
  }

  function openModal(id, keepStrokes) {
    const h = (root.HSKData.HANZI_DATA || []).find((x) => x.id === id);
    if (!h) return;
    activeModalId = id;
    if (!keepStrokes) strokes = [];
    const done = root.HSKGo.state.masteredHanzi.includes(h.id);
    const body = document.getElementById('hanzi-modal-body');
    const modal = document.getElementById('hanzi-modal');
    if (!body || !modal) return;

    body.innerHTML = `
      <div class="stack-md">
        <div class="row-between">
          <span class="badge">${h.cat} • ${h.strokes} Goresan • Radikal: <span class="font-zh">${h.rad}</span></span>
          <button class="btn btn-sm btn-soft" onclick="HSKGo.modules.hanzi.closeModal()">✕</button>
        </div>

        <div class="grid-modal-2 stack-md">
          <!-- Left: Info -->
          <div class="stack-md">
            <div class="row" style="gap:14px">
              <div class="card-soft font-zh text-accent" style="width:88px; height:88px; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:52px; font-weight:800">
                ${h.char}
              </div>
              <div class="stack-sm">
                <h3 class="h2">${h.mean}</h3>
                <div class="row">
                  <span style="font-size:18px">${root.HSKGo.audio.colorizePinyin(h.pin)}</span>
                  <button class="btn btn-sm btn-accent-soft" onclick="HSKGo.audio.speak('${h.char}')">🔊</button>
                </div>
              </div>
            </div>

            <div class="stack-sm">
              <span class="text-xxs muted" style="font-weight:800; text-transform:uppercase">Contoh Kata</span>
              ${h.ex.map((e) => `
                <div class="card-soft row-between">
                  <div>
                    <div class="font-zh" style="font-weight:700">${e.w} <span class="text-xs">${root.HSKGo.audio.colorizePinyin(e.p)}</span></div>
                    <div class="text-xs muted">${e.m}</div>
                  </div>
                  <button class="btn btn-sm btn-accent-soft" onclick="HSKGo.audio.speak('${e.w}')">🔊</button>
                </div>
              `).join('')}
            </div>

            <button class="btn btn-block ${done ? 'btn-success' : 'btn-primary'}" onclick="HSKGo.modules.hanzi.toggleMaster('${h.id}')">
              ${done ? '✓ Sudah Hafal (Klik untuk batal)' : 'Tandai Sudah Hafal'}
            </button>
          </div>

          <!-- Right: Tian Zi Ge Canvas -->
          <div class="stack-sm" style="text-align:center">
            <span class="text-xs muted" style="font-weight:800">✍️ Kanvas Menulis Tian Zi Ge (田字格)</span>
            <div class="tianzige-wrap">
              <div class="tianzige-lines"></div>
              ${showGuide ? `<div class="tianzige-ghost">${h.char}</div>` : ''}
              <canvas id="hanzi-canvas" width="240" height="240"></canvas>
            </div>
            <div class="row-wrap" style="justify-content:center">
              <button class="btn btn-sm btn-soft" onclick="HSKGo.modules.hanzi.toggleGuide()">${showGuide ? '👁 Sembunyi' : '👁 Panduan'}</button>
              <button class="btn btn-sm btn-outline" onclick="HSKGo.modules.hanzi.undoCanvas()">↶ Undo</button>
              <button class="btn btn-sm btn-outline" onclick="HSKGo.modules.hanzi.clearCanvas()">🗑 Hapus</button>
            </div>
          </div>
        </div>
      </div>
    `;
    modal.classList.add('open');
    initCanvas();
  }

  function closeModal() {
    activeModalId = null;
    const modal = document.getElementById('hanzi-modal');
    if (modal) modal.classList.remove('open');
  }

  function toggleMaster(id) {
    const arr = root.HSKGo.state.masteredHanzi;
    const idx = arr.indexOf(id);
    if (idx > -1) arr.splice(idx, 1);
    else arr.push(id);
    if (root.HSKGo.saveState) root.HSKGo.saveState();
    openModal(id, true);
    updateGridOnly();
  }

  function startQuiz() {
    mode = 'quiz';
    hQuiz.score = 0;
    hQuiz.total = 0;
    nextQuiz();
  }

  function nextQuiz() {
    const pool = root.HSKData.HANZI_DATA || [];
    const target = pool[Math.floor(Math.random() * pool.length)];
    const opts = [target];
    while (opts.length < 4 && opts.length < pool.length) {
      const rand = pool[Math.floor(Math.random() * pool.length)];
      if (!opts.some((o) => o.id === rand.id)) opts.push(rand);
    }
    opts.sort(() => Math.random() - 0.5);
    hQuiz.current = target;
    hQuiz.options = opts;
    hQuiz.answered = false;
    hQuiz.chosen = null;
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function answerQuiz(idx) {
    if (hQuiz.answered) return;
    hQuiz.answered = true;
    hQuiz.chosen = idx;
    hQuiz.total += 1;
    if (hQuiz.options[idx].id === hQuiz.current.id) {
      hQuiz.score += 1;
      if (root.HSKGo.audio) root.HSKGo.audio.speak(hQuiz.current.char);
    }
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function render(el) {
    const all = root.HSKData.HANZI_DATA || [];
    const categories = ['Semua', ...new Set(all.map((h) => h.cat))];

    if (mode === 'quiz' && hQuiz.current) {
      el.innerHTML = `
        <div class="stack-md">
          <div class="row-between">
            <button class="btn btn-sm btn-outline" onclick="HSKGo.modules.hanzi.setMode('grid')">← Kembali ke Daftar Hanzi</button>
            <span class="badge badge-success">Skor: ${hQuiz.score}/${hQuiz.total}</span>
          </div>
          <div class="card stack-md" style="max-width:480px; margin:0 auto; text-align:center">
            <span class="text-xs muted" style="font-weight:700">Apa arti &amp; Pinyin dari Hanzi ini?</span>
            <div class="card-soft font-zh text-accent" style="width:130px; height:130px; margin:0 auto; display:flex; align-items:center; justify-content:center; font-size:70px; font-weight:800">
              ${hQuiz.current.char}
            </div>
            <div class="stack-sm">
              ${hQuiz.options.map((opt, idx) => {
                let cls = '';
                if (hQuiz.answered) {
                  if (opt.id === hQuiz.current.id) cls = 'correct';
                  else if (idx === hQuiz.chosen) cls = 'wrong';
                }
                return `
                  <button class="option-btn ${cls}" ${hQuiz.answered ? 'disabled' : ''} onclick="HSKGo.modules.hanzi.answerQuiz(${idx})">
                    <span class="option-num">${idx + 1}</span>
                    <span>${opt.mean} (${root.HSKGo.audio.colorizePinyin(opt.pin)})</span>
                  </button>
                `;
              }).join('')}
            </div>
            ${hQuiz.answered ? `
              <button class="btn btn-primary btn-block" onclick="HSKGo.modules.hanzi.nextQuiz()">Hanzi Berikutnya →</button>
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
            <input type="text" class="input" style="flex:1; min-width:200px" value="${search.replace(/"/g, '&quot;')}" oninput="HSKGo.modules.hanzi.setSearch(this.value)" placeholder="Cari Hanzi, Pinyin, arti, atau radikal..." />
            <div class="row-wrap">
              ${['Semua', 'Belum Hafal', 'Sudah Hafal'].map((st) => `
                <button class="btn btn-sm ${statusFilter === st ? 'btn-dark' : 'btn-soft'}" onclick="HSKGo.modules.hanzi.setStatus('${st}')">${st}</button>
              `).join('')}
              <button class="btn btn-sm btn-primary" onclick="HSKGo.modules.hanzi.startQuiz()">⚡ Kuis Hanzi</button>
            </div>
          </div>
          <div class="row-wrap">
            ${categories.map((c) => `
              <button class="btn btn-sm ${cat === c ? 'btn-accent-soft' : 'btn-soft'}" onclick="HSKGo.modules.hanzi.setCategory('${c}')">${c}</button>
            `).join('')}
          </div>
        </div>
        <div id="hanzi-grid">${renderGridHtml()}</div>
      </div>
    `;
  }

  root.HSKGo.modules.hanzi = {
    filterHanzi,
    updateGridOnly,
    setSearch,
    setCategory,
    setStatus,
    setMode,
    openModal,
    closeModal,
    toggleMaster,
    clearCanvas,
    undoCanvas,
    toggleGuide,
    startQuiz,
    answerQuiz,
    nextQuiz,
    render
  };
})(typeof window !== 'undefined' ? window : globalThis);
