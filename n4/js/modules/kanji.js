(function (root) {
  'use strict';
  root.N4Go = root.N4Go || {};
  root.N4Go.modules = root.N4Go.modules || {};

  let searchQuery = '';
  let catFilter = 'Semua';
  let statusFilter = 'all';
  let drawing = false;
  let strokeHistory = [];
  let currentPath = [];

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function escapeJs(s) {
    return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  }

  function getFiltered() {
    const q = searchQuery.trim().toLowerCase();
    const mastered = new Set(root.N4Go.state.masteredKanji);
    return root.N4Data.KANJI_DATA.filter((k) => {
      if (catFilter !== 'Semua' && k.cat !== catFilter) return false;
      if (statusFilter === 'mastered' && !mastered.has(k.id)) return false;
      if (statusFilter === 'unmastered' && mastered.has(k.id)) return false;
      if (q) {
        const exText = (k.examples || []).map((e) => `${e.word} ${e.reading} ${e.meaning}`).join(' ');
        const hay = `${k.char} ${k.on} ${k.kun} ${k.meaning} ${k.cat} ${exText}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderGridInner(list) {
    const mastered = new Set(root.N4Go.state.masteredKanji);
    if (!list.length) {
      return `<div class="card" style="text-align:center; padding:28px"><p class="muted" style="margin:0">Tidak ada Kanji yang cocok.</p></div>`;
    }
    return `
      <div class="grid grid-kanji">
        ${list.map((k) => {
          const done = mastered.has(k.id);
          return `
            <button class="card card-sm ${done ? 'card-done' : ''}" style="text-align:center; position:relative" onclick="N4Go.modules.kanji.openModal('${k.id}')">
              ${done ? '<span class="badge badge-success" style="position:absolute; top:6px; right:6px; padding:2px 6px">✓</span>' : ''}
              <div class="font-jp" style="font-size:34px; font-weight:800; line-height:1.2; margin-top:4px">${escapeHtml(k.char)}</div>
              <div class="text-xs" style="font-weight:700; margin-top:4px">${escapeHtml(k.meaning)}</div>
              <div class="text-xxs muted" style="margin-top:2px">${k.strokes} goresan</div>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function updateGridDom() {
    const list = getFiltered();
    const countEl = root.document.getElementById('kanji-count');
    if (countEl) countEl.textContent = `${list.length} Kanji ditemukan`;
    const gridEl = root.document.getElementById('kanji-grid');
    if (gridEl) gridEl.innerHTML = renderGridInner(list);
  }

  function setSearch(val) {
    searchQuery = String(val || '');
    updateGridDom();
  }

  function setCat(cat) {
    catFilter = cat;
    root.N4Go.renderCurrentTab();
  }

  function setStatus(st) {
    statusFilter = st;
    root.N4Go.renderCurrentTab();
  }

  function toggleMastered(id) {
    const list = root.N4Go.state.masteredKanji;
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(id);
    root.N4Go.storage.saveState(root.N4Go.state);
    updateGridDom();
    openModal(id);
  }

  function redrawCanvas() {
    const canvas = root.document.getElementById('kanji-canvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 7;
    ctx.strokeStyle = root.document.documentElement.classList.contains('dark') ? '#f1f5f9' : '#0f172a';
    for (const path of strokeHistory) {
      if (path.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(path[0].x, path[0].y);
      for (let i = 1; i < path.length; i += 1) ctx.lineTo(path[i].x, path[i].y);
      ctx.stroke();
    }
  }

  function initCanvas() {
    const canvas = root.document.getElementById('kanji-canvas');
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
      redrawCanvas();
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
    redrawCanvas();
  }

  function undoCanvas() {
    strokeHistory.pop();
    redrawCanvas();
  }

  function openModal(id) {
    const k = root.N4Data.KANJI_DATA.find((x) => x.id === id);
    const modal = root.document.getElementById('kanji-modal');
    const body = root.document.getElementById('kanji-modal-body');
    if (!k || !modal || !body) return;
    const done = root.N4Go.state.masteredKanji.includes(k.id);

    body.innerHTML = `
      <div class="stack-md">
        <div class="row-between">
          <div class="row">
            <span class="badge badge-accent">${escapeHtml(k.cat)}</span>
            <span class="badge">${k.strokes} goresan</span>
          </div>
          <button class="btn btn-sm btn-soft" onclick="N4Go.modules.kanji.closeModal()">✕ Tutup</button>
        </div>

        <div class="grid-modal-2">
          <div class="stack-md">
            <div class="row" style="gap:16px">
              <div class="font-jp" style="font-size:64px; font-weight:900; line-height:1">${escapeHtml(k.char)}</div>
              <div>
                <h3 class="h2">${escapeHtml(k.meaning)}</h3>
                <div class="text-xs muted" style="margin-top:4px">On: <strong class="font-jp">${escapeHtml(k.on)}</strong></div>
                <div class="text-xs muted">Kun: <strong class="font-jp">${escapeHtml(k.kun)}</strong></div>
              </div>
            </div>

            <div class="stack-sm">
              <div class="text-xs muted" style="font-weight:700">Contoh Kata</div>
              ${k.examples.map((ex) => `
                <div class="card-soft row-between">
                  <div>
                    <div class="font-jp" style="font-weight:800">${escapeHtml(ex.word)} <span class="text-xs muted">(${escapeHtml(ex.reading)})</span></div>
                    <div class="text-xs muted">${escapeHtml(ex.meaning)}</div>
                  </div>
                  <button class="btn-icon" onclick="N4Go.audio.speak('${escapeJs(ex.word)}')">🔊</button>
                </div>
              `).join('')}
            </div>

            <button class="btn ${done ? 'btn-success' : 'btn-primary'} btn-block" onclick="N4Go.modules.kanji.toggleMastered('${k.id}')">
              ${done ? '✓ Sudah Hafal Kanji Ini' : 'Tandai Sudah Hafal'}
            </button>
          </div>

          <div class="stack-sm" style="text-align:center">
            <div class="text-xs muted" style="font-weight:700">Kanvas Latihan Menulis</div>
            <div class="kanji-canvas-wrap">
              <div class="kanji-grid-lines"></div>
              <div class="kanji-ghost">${escapeHtml(k.char)}</div>
              <canvas id="kanji-canvas" width="240" height="240"></canvas>
            </div>
            <div class="row" style="justify-content:center">
              <button class="btn btn-sm btn-outline" onclick="N4Go.modules.kanji.undoCanvas()">↶ Undo</button>
              <button class="btn btn-sm btn-soft" onclick="N4Go.modules.kanji.clearCanvas()">🗑 Bersihkan</button>
            </div>
          </div>
        </div>
      </div>
    `;
    modal.classList.add('open');
    initCanvas();
  }

  function closeModal() {
    const modal = root.document.getElementById('kanji-modal');
    if (modal) modal.classList.remove('open');
  }

  function render() {
    const all = root.N4Data.KANJI_DATA;
    const done = root.N4Go.state.masteredKanji.length;
    const cats = ['Semua', ...Array.from(new Set(all.map((k) => k.cat)))];
    const filtered = getFiltered();

    return `
      <div class="stack-lg">
        <div>
          <h2 class="h2">Kanji Baru JLPT N4 (${done}/${all.length})</h2>
          <p class="text-sm muted" style="margin:2px 0 0">Klik kartu Kanji untuk melihat On/Kun, contoh kosakata, audio, dan latihan menulis di kanvas.</p>
        </div>

        <div class="card card-sm stack-sm">
          <div class="grid grid-3">
            <input type="search" class="input" value="${escapeHtml(searchQuery)}" placeholder="Cari Kanji, bacaan, atau arti..." oninput="N4Go.modules.kanji.setSearch(this.value)" />
            <select class="select" onchange="N4Go.modules.kanji.setCat(this.value)">
              ${cats.map((c) => `<option value="${escapeHtml(c)}" ${catFilter === c ? 'selected' : ''}>Kategori: ${escapeHtml(c)}</option>`).join('')}
            </select>
            <select class="select" onchange="N4Go.modules.kanji.setStatus(this.value)">
              <option value="all" ${statusFilter === 'all' ? 'selected' : ''}>Status: Semua (${all.length})</option>
              <option value="unmastered" ${statusFilter === 'unmastered' ? 'selected' : ''}>Belum Hafal (${all.length - done})</option>
              <option value="mastered" ${statusFilter === 'mastered' ? 'selected' : ''}>Sudah Hafal (${done})</option>
            </select>
          </div>
          <div id="kanji-count" class="text-xs muted">${filtered.length} Kanji ditemukan</div>
        </div>

        <div id="kanji-grid">${renderGridInner(filtered)}</div>
      </div>
    `;
  }

  root.N4Go.modules.kanji = {
    render,
    setSearch,
    setCat,
    setStatus,
    openModal,
    closeModal,
    toggleMastered,
    clearCanvas,
    undoCanvas,
  };
})(typeof window !== 'undefined' ? window : globalThis);
