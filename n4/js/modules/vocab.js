(function (root) {
  'use strict';
  root.N4Go = root.N4Go || {};
  root.N4Go.modules = root.N4Go.modules || {};

  const PAGE_SIZE = 60;
  let viewMode = 'list';
  let searchQuery = '';
  let catFilter = 'Semua';
  let statusFilter = 'all';
  let currentPage = 1;
  let cardIndex = 0;
  let isFlipped = false;

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function escapeJs(s) {
    return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  }

  function getFilteredList() {
    const all = root.N4Data.VOCAB_DATA;
    const state = root.N4Go.state;
    const mastered = new Set(state.masteredVocab);
    const dueSet = new Set(root.N4Go.storage.getDueVocabIds(state, all.map((v) => v.id)));
    const q = searchQuery.trim().toLowerCase();

    return all.filter((v) => {
      if (catFilter !== 'Semua' && v.cat !== catFilter) return false;
      if (statusFilter === 'mastered' && !mastered.has(v.id)) return false;
      if (statusFilter === 'unmastered' && mastered.has(v.id)) return false;
      if (statusFilter === 'due' && !dueSet.has(v.id)) return false;
      if (q) {
        const hay = `${v.jp} ${v.reading} ${v.romaji} ${v.meaning} ${v.cat}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderListInner(list) {
    const total = list.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = totalPages;
    const start = (currentPage - 1) * PAGE_SIZE;
    const slice = list.slice(start, start + PAGE_SIZE);
    const mastered = new Set(root.N4Go.state.masteredVocab);
    const showReading = root.N4Go.state.showReading;

    if (!slice.length) {
      return `<div class="card" style="text-align:center; padding:32px"><p class="muted" style="margin:0">Tidak ada kosakata yang cocok.</p></div>`;
    }

    const cards = slice.map((v) => {
      const done = mastered.has(v.id);
      return `
        <div class="card card-sm stack-sm ${done ? 'card-done' : ''}">
          <div class="row-between">
            <div>
              <div class="row" style="gap:6px">
                <strong class="font-jp" style="font-size:18px">${escapeHtml(v.jp)}</strong>
                <span class="badge">${escapeHtml(v.pos)}</span>
              </div>
              ${showReading ? `<div class="font-jp text-xs muted">${escapeHtml(v.reading)} • ${escapeHtml(v.romaji)}</div>` : ''}
            </div>
            <div class="row" style="gap:6px">
              <button class="btn-icon" title="Dengarkan" onclick="N4Go.audio.speak('${escapeJs(v.jp)}')">🔊</button>
              <button class="btn btn-sm ${done ? 'btn-success' : 'btn-outline'}" onclick="N4Go.modules.vocab.toggleMastered('${v.id}')">
                ${done ? '✓' : 'Hafal'}
              </button>
            </div>
          </div>
          <div class="text-sm" style="font-weight:700">${escapeHtml(v.meaning)}</div>
          <div class="text-xxs muted">${escapeHtml(v.cat)}</div>
        </div>
      `;
    }).join('');

    const pagination = `
      <div class="row-between card card-sm">
        <span class="text-xs muted">Halaman ${currentPage} dari ${totalPages} (${total} kata)</span>
        <div class="row">
          <button class="btn btn-sm btn-outline" ${currentPage <= 1 ? 'disabled' : ''} onclick="N4Go.modules.vocab.setPage(${currentPage - 1})">← Sebelumnya</button>
          <button class="btn btn-sm btn-outline" ${currentPage >= totalPages ? 'disabled' : ''} onclick="N4Go.modules.vocab.setPage(${currentPage + 1})">Berikutnya →</button>
        </div>
      </div>
    `;

    return `<div class="stack-md">${pagination}<div class="grid grid-3">${cards}</div>${pagination}</div>`;
  }

  function renderFlashcardInner(list) {
    if (!list.length) {
      return `
        <div class="card" style="text-align:center; padding:36px">
          <h3 class="h3">Semua kartu di dek ini sudah selesai! 🎉</h3>
          <button class="btn btn-primary" style="margin-top:12px" onclick="N4Go.modules.vocab.setStatus('all')">Lihat Semua Kosakata</button>
        </div>
      `;
    }
    if (cardIndex >= list.length) cardIndex = 0;
    if (cardIndex < 0) cardIndex = list.length - 1;
    const item = list[cardIndex];
    const srs = root.N4Go.state.vocabSrs[item.id];
    const showReading = root.N4Go.state.showReading;

    return `
      <div class="stack-md" style="max-width:560px; margin:0 auto; width:100%">
        <div class="row-between text-xs muted">
          <span>Kartu ${cardIndex + 1} dari ${list.length} • ${escapeHtml(item.cat)}</span>
          <span>${srs ? `SRS reps: ${srs.reps} • Interval: ${srs.interval}h` : 'Kartu Baru'}</span>
        </div>

        <div class="perspective">
          <div class="flip-card" onclick="N4Go.modules.vocab.flipCard()">
            <div class="flip-card-inner ${isFlipped ? 'is-flipped' : ''}">
              <div class="flip-face flip-front stack-sm">
                <span class="badge badge-accent">${escapeHtml(item.pos)}</span>
                <div class="font-jp" style="font-size:36px; font-weight:900; margin-top:8px">${escapeHtml(item.jp)}</div>
                ${showReading ? `<div class="font-jp text-sm muted">${escapeHtml(item.reading)}</div>` : ''}
                <button class="btn btn-sm btn-accent-soft" style="margin-top:12px" onclick="event.stopPropagation(); N4Go.audio.speak('${escapeJs(item.jp)}')">
                  🔊 Dengarkan (ja-JP)
                </button>
                <div class="text-xxs muted" style="margin-top:14px">Klik kartu atau tekan Spasi untuk membalik</div>
              </div>

              <div class="flip-face flip-back stack-sm">
                <span class="badge" style="background:rgba(255,255,255,0.12); color:#fff">${escapeHtml(item.cat)}</span>
                <div style="font-size:26px; font-weight:900; margin-top:6px">${escapeHtml(item.meaning)}</div>
                <div class="font-jp text-sm" style="opacity:0.9">${escapeHtml(item.jp)} (${escapeHtml(item.reading)})</div>
                <div class="text-xs" style="opacity:0.75">${escapeHtml(item.romaji)}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="stack-sm">
          <div class="grid grid-4">
            <button class="btn btn-sm btn-outline" onclick="N4Go.modules.vocab.rateFlashcard(0)">↺ Lagi (1h)</button>
            <button class="btn btn-sm btn-soft" onclick="N4Go.modules.vocab.rateFlashcard(1)">😬 Sulit</button>
            <button class="btn btn-sm btn-primary" onclick="N4Go.modules.vocab.rateFlashcard(2)">👍 Baik</button>
            <button class="btn btn-sm btn-success" onclick="N4Go.modules.vocab.rateFlashcard(3)">⚡ Mudah</button>
          </div>
          <div class="row-between">
            <button class="btn btn-sm btn-outline" onclick="N4Go.modules.vocab.prevCard()">← Sebelumnya</button>
            <button class="btn btn-sm btn-soft" onclick="N4Go.modules.vocab.flipCard()">🔄 Balik</button>
            <button class="btn btn-sm btn-outline" onclick="N4Go.modules.vocab.nextCard()">Berikutnya →</button>
          </div>
        </div>
      </div>
    `;
  }

  function updatePartialDom() {
    const list = getFilteredList();
    const countEl = root.document.getElementById('vocab-count');
    if (countEl) countEl.textContent = `${list.length} kata ditemukan`;
    if (viewMode === 'list') {
      const el = root.document.getElementById('vocab-list');
      if (el) el.innerHTML = renderListInner(list);
    } else {
      const stage = root.document.getElementById('vocab-flashcard-stage');
      if (stage) stage.innerHTML = renderFlashcardInner(list);
    }
  }

  function setSearch(val) { searchQuery = String(val || ''); currentPage = 1; cardIndex = 0; isFlipped = false; updatePartialDom(); }
  function setCat(cat) { catFilter = cat; currentPage = 1; cardIndex = 0; isFlipped = false; root.N4Go.renderCurrentTab(); }
  function setStatus(st) { statusFilter = st; currentPage = 1; cardIndex = 0; isFlipped = false; root.N4Go.renderCurrentTab(); }
  function setView(mode) { viewMode = mode === 'flashcard' ? 'flashcard' : 'list'; isFlipped = false; root.N4Go.renderCurrentTab(); }
  function openDueReview() { statusFilter = 'due'; viewMode = 'flashcard'; cardIndex = 0; isFlipped = false; root.N4Go.renderCurrentTab(); }
  function setPage(p) { currentPage = Math.max(1, p); updatePartialDom(); }

  function toggleMastered(id) {
    const list = root.N4Go.state.masteredVocab;
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(id);
    root.N4Go.storage.saveState(root.N4Go.state);
    updatePartialDom();
  }

  function flipCard() { isFlipped = !isFlipped; updatePartialDom(); }
  function nextCard() { cardIndex += 1; isFlipped = false; updatePartialDom(); }
  function prevCard() { cardIndex -= 1; isFlipped = false; updatePartialDom(); }

  function rateFlashcard(quality) {
    const list = getFilteredList();
    if (!list.length) return;
    const item = list[cardIndex % list.length];
    const rec = root.N4Go.storage.rateVocabSrs(root.N4Go.state, item.id, quality);
    root.N4Go.storage.saveState(root.N4Go.state);
    const leavesDeck = (statusFilter === 'due' && quality > 0) || (statusFilter === 'unmastered' && rec.reps >= 2);
    if (!leavesDeck) cardIndex += 1;
    isFlipped = false;
    root.N4Go.showToast(quality === 0 ? 'Dijadwalkan ulang besok (1 hari)' : `Tersimpan! Ulas lagi dalam ${rec.interval} hari`);
    updatePartialDom();
  }

  function render() {
    const all = root.N4Data.VOCAB_DATA;
    const cats = ['Semua', ...Array.from(new Set(all.map((v) => v.cat)))];
    const list = getFilteredList();
    const done = root.N4Go.state.masteredVocab.length;
    const due = root.N4Go.storage.getDueVocabIds(root.N4Go.state, all.map((v) => v.id)).length;

    return `
      <div class="stack-lg">
        <div class="row-between">
          <div>
            <h2 class="h2">Kosakata Baru JLPT N4 (${done}/${all.length})</h2>
            <p class="text-sm muted" style="margin:2px 0 0">Dilengkapi bacaan Hiragana, Romaji, audio ja-JP, dan Flashcard 3D SRS.</p>
          </div>
          <div class="row-wrap">
            <button class="btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-soft'}" onclick="N4Go.modules.vocab.setView('list')">📋 Daftar Kata</button>
            <button class="btn btn-sm ${viewMode === 'flashcard' ? 'btn-primary' : 'btn-soft'}" onclick="N4Go.modules.vocab.setView('flashcard')">🗂 Flashcard 3D SRS</button>
          </div>
        </div>

        <div class="card card-sm stack-sm">
          <div class="grid grid-3">
            <input type="search" class="input" value="${escapeHtml(searchQuery)}" placeholder="Cari Kanji, Hiragana, Romaji, atau arti..." oninput="N4Go.modules.vocab.setSearch(this.value)" />
            <select class="select" onchange="N4Go.modules.vocab.setCat(this.value)">
              ${cats.map((c) => `<option value="${escapeHtml(c)}" ${catFilter === c ? 'selected' : ''}>Kategori: ${escapeHtml(c)}</option>`).join('')}
            </select>
            <select class="select" onchange="N4Go.modules.vocab.setStatus(this.value)">
              <option value="all" ${statusFilter === 'all' ? 'selected' : ''}>Status: Semua (${all.length})</option>
              <option value="due" ${statusFilter === 'due' ? 'selected' : ''}>Jatuh Tempo SRS (${due})</option>
              <option value="unmastered" ${statusFilter === 'unmastered' ? 'selected' : ''}>Belum Hafal (${all.length - done})</option>
              <option value="mastered" ${statusFilter === 'mastered' ? 'selected' : ''}>Sudah Hafal (${done})</option>
            </select>
          </div>
          <div id="vocab-count" class="text-xs muted">${list.length} kata ditemukan</div>
        </div>

        ${viewMode === 'list'
          ? `<div id="vocab-list">${renderListInner(list)}</div>`
          : `<div id="vocab-flashcard-stage">${renderFlashcardInner(list)}</div>`}
      </div>
    `;
  }

  root.N4Go.modules.vocab = {
    render, setSearch, setCat, setStatus, setView, openDueReview, setPage,
    toggleMastered, flipCard, nextCard, prevCard, rateFlashcard,
    isFlashcardActive: () => viewMode === 'flashcard',
  };
})(typeof window !== 'undefined' ? window : globalThis);
