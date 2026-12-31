(function (root) {
  'use strict';

  root.HSKGo = root.HSKGo || {};
  root.HSKGo.modules = root.HSKGo.modules || {};

  let view = 'list';         // 'list' | 'flashcard'
  let deckMode = 'due';      // 'due' | 'unmastered' | 'all'
  let search = '';
  let cat = 'Semua';
  let cardIndex = 0;
  let isFlipped = false;
  let listLimit = 60;

  function filterVocab(query, category, mode, state, todayStr) {
    const q = String(query || '').trim().toLowerCase();
    const s = state || root.HSKGo.state || { masteredVocab: [], vocabSrs: {} };
    const masteredSet = new Set(s.masteredVocab || []);

    return (root.HSKData.VOCAB_DATA || []).filter((v) => {
      const matchCat = category === 'Semua' || v.cat === category;
      if (!matchCat) return false;
      if (mode === 'due') {
        if (root.HSKGo.storage && !root.HSKGo.storage.isVocabDue(s, v.id, todayStr)) return false;
      } else if (mode === 'unmastered') {
        if (masteredSet.has(v.id)) return false;
      }
      if (!q) return true;
      return (
        v.zh.includes(q) ||
        v.pin.toLowerCase().includes(q) ||
        v.mean.toLowerCase().includes(q) ||
        v.pos.toLowerCase().includes(q)
      );
    });
  }

  function renderListHtml() {
    const state = root.HSKGo.state;
    const filtered = filterVocab(search, cat, 'all', state);
    if (!filtered.length) {
      return '<div class="card muted" style="text-align:center; padding:36px">Kosakata tidak ditemukan.</div>';
    }
    const visible = filtered.slice(0, listLimit);
    const remaining = filtered.length - visible.length;

    return `
      <div class="stack-md">
        <div class="grid grid-2">
          ${visible.map((v) => {
            const done = state.masteredVocab.includes(v.id);
            const srs = state.vocabSrs && state.vocabSrs[v.id];
            const dueLabel = srs && srs.dueDate ? `SRS: ${srs.dueDate}` : 'Baru';
            return `
              <div class="card card-sm ${done ? 'card-done' : ''} row-between" style="flex-wrap:nowrap">
                <div style="min-width:0; flex:1">
                  <div class="row-wrap" style="gap:6px">
                    <span class="font-zh" style="font-size:18px; font-weight:800">${v.zh}</span>
                    <span class="badge" style="padding:2px 7px">${v.pos}</span>
                    ${state.showPinyin ? `<span class="text-xs">${root.HSKGo.audio.colorizePinyin(v.pin)}</span>` : ''}
                  </div>
                  <div class="text-sm" style="font-weight:700; margin-top:2px">${v.mean}</div>
                  <div class="text-xs muted font-zh" style="margin-top:3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis">${v.ex}</div>
                  <div class="text-xxs muted" style="margin-top:4px">${v.cat} • ${dueLabel}</div>
                </div>
                <div class="row" style="gap:6px; flex-shrink:0">
                  <button class="btn-icon" onclick="HSKGo.audio.speak('${v.zh.replace(/\s*\/\s*.*$/, '')}')" title="Audio">🔊</button>
                  <button class="btn btn-sm ${done ? 'btn-success' : 'btn-soft'}" onclick="HSKGo.modules.vocab.toggleMaster('${v.id}')" title="Tandai Hafal">✓</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        ${remaining > 0 ? `
          <div style="text-align:center">
            <button class="btn btn-outline" onclick="HSKGo.modules.vocab.loadMore()">
              Muat Lebih Banyak (+${Math.min(60, remaining)} • tampil ${visible.length} dari ${filtered.length})
            </button>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderFlashcardHtml() {
    const state = root.HSKGo.state;
    const dueCount = filterVocab('', cat, 'due', state).length;
    const deck = filterVocab(search, cat, deckMode, state);
    if (!deck.length) {
      return `
        <div class="card stack-md" style="max-width:520px; margin:0 auto; text-align:center; padding:36px">
          <div style="font-size:40px">🎉</div>
          <h3 class="h3">Semua Kartu di Dek Ini Selesai!</h3>
          <p class="text-sm muted" style="margin:0">Hebat! Review hari ini tuntas. Pilih dek lain untuk lanjut latihan.</p>
          <div class="row-wrap" style="justify-content:center">
            <button class="btn btn-sm btn-primary" onclick="HSKGo.modules.vocab.setDeckMode('unmastered')">Latih Belum Hafal</button>
            <button class="btn btn-sm btn-outline" onclick="HSKGo.modules.vocab.setDeckMode('all')">Latih Semua Kartu</button>
          </div>
        </div>
      `;
    }
    const card = deck[cardIndex % deck.length];
    return `
      <div class="stack-md" style="max-width:540px; margin:0 auto">
        <div class="row-between">
          <div class="row-wrap">
            <button class="btn btn-sm ${deckMode === 'due' ? 'btn-accent-soft' : 'btn-soft'}" onclick="HSKGo.modules.vocab.setDeckMode('due')">Jatuh Tempo (${dueCount})</button>
            <button class="btn btn-sm ${deckMode === 'unmastered' ? 'btn-accent-soft' : 'btn-soft'}" onclick="HSKGo.modules.vocab.setDeckMode('unmastered')">Belum Hafal</button>
            <button class="btn btn-sm ${deckMode === 'all' ? 'btn-accent-soft' : 'btn-soft'}" onclick="HSKGo.modules.vocab.setDeckMode('all')">Semua</button>
          </div>
          <span class="text-xs muted" style="font-weight:700">Kartu ${(cardIndex % deck.length) + 1} / ${deck.length}</span>
        </div>

        <div class="perspective">
          <div class="flip-card" onclick="HSKGo.modules.vocab.flipFlashcard()">
            <div id="flashcard-inner" class="flip-card-inner ${isFlipped ? 'is-flipped' : ''}">
              <div class="flip-face flip-front">
                <span class="text-xxs muted" style="font-weight:800; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:12px">Klik kartu atau tekan Spasi untuk membalik</span>
                <div class="font-zh" style="font-size:44px; font-weight:800">${card.zh}</div>
                <div class="row" style="margin-top:8px">
                  <span class="badge">${card.pos}</span>
                  ${state.showPinyin ? `<span style="font-size:17px">${root.HSKGo.audio.colorizePinyin(card.pin)}</span>` : ''}
                </div>
                <button class="btn btn-sm btn-accent-soft" style="margin-top:16px" onclick="event.stopPropagation(); HSKGo.audio.speak('${card.zh.replace(/\s*\/\s*.*$/, '')}')">🔊 Putar Pelafalan</button>
              </div>
              <div class="flip-face flip-back">
                <span class="text-xxs" style="color:#fca5a5; font-weight:800; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:6px">Arti Bahasa Indonesia</span>
                <div style="font-size:26px; font-weight:800; margin-bottom:14px">${card.mean}</div>
                <div style="width:100%; padding:12px 14px; border-radius:14px; background:rgba(255,255,255,0.1); text-align:left">
                  <div class="font-zh text-sm" style="font-weight:600">${card.ex}</div>
                  <div class="text-xs" style="color:#e2e8f0; margin-top:2px">${card.exPin}</div>
                  <div class="text-xs" style="color:#cbd5e1; margin-top:4px">${card.exMean}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="srs-actions" class="${isFlipped ? '' : 'hidden'} stack-sm">
          <div class="text-xs muted" style="text-align:center; font-weight:700">Seberapa mudah kamu mengingat kata ini?</div>
          <div class="grid grid-4">
            <button class="btn btn-outline" onclick="HSKGo.modules.vocab.rateFlashcard(0)">↺ Ulangi</button>
            <button class="btn btn-soft" onclick="HSKGo.modules.vocab.rateFlashcard(1)">😅 Sulit</button>
            <button class="btn btn-dark" onclick="HSKGo.modules.vocab.rateFlashcard(2)">👍 Baik</button>
            <button class="btn btn-success" onclick="HSKGo.modules.vocab.rateFlashcard(3)">⚡ Mudah</button>
          </div>
        </div>
      </div>
    `;
  }

  function updateListOnly() {
    const el = document.getElementById('vocab-list');
    if (el) el.innerHTML = renderListHtml();
  }

  function updateFlashcardOnly() {
    const el = document.getElementById('vocab-flashcard-stage');
    if (el) el.innerHTML = renderFlashcardHtml();
  }

  function loadMore() { listLimit += 60; updateListOnly(); }

  function setSearch(val) {
    search = val;
    cardIndex = 0;
    isFlipped = false;
    listLimit = 60;
    if (view === 'list') updateListOnly();
    else updateFlashcardOnly();
  }

  function setCategory(c) {
    cat = c;
    cardIndex = 0;
    isFlipped = false;
    listLimit = 60;
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function setView(v) {
    view = v;
    cardIndex = 0;
    isFlipped = false;
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function setDeckMode(m) {
    deckMode = m;
    cardIndex = 0;
    isFlipped = false;
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function openSrsReview() { view = 'flashcard'; deckMode = 'due'; cardIndex = 0; isFlipped = false; }

  function toggleMaster(id) {
    const arr = root.HSKGo.state.masteredVocab;
    const idx = arr.indexOf(id);
    if (idx > -1) arr.splice(idx, 1);
    else arr.push(id);
    if (root.HSKGo.saveState) root.HSKGo.saveState();
    updateListOnly();
  }

  function flipFlashcard() {
    isFlipped = !isFlipped;
    const inner = document.getElementById('flashcard-inner');
    if (inner) {
      inner.classList.toggle('is-flipped', isFlipped);
      const actions = document.getElementById('srs-actions');
      if (actions) actions.classList.toggle('hidden', !isFlipped);
    } else if (root.HSKGo.renderCurrentTab) {
      root.HSKGo.renderCurrentTab();
    }
  }

  function rateFlashcard(quality) {
    const state = root.HSKGo.state;
    const deck = filterVocab(search, cat, deckMode, state);
    if (!deck.length) return;
    const card = deck[cardIndex % deck.length];
    const res = root.HSKGo.storage.reviewVocabSrs(state, card.id, quality);
    if (root.HSKGo.saveState) root.HSKGo.saveState();

    const labels = ['Ulangi hari ini', `Review +${res.card.interval} hari`, `Review +${res.card.interval} hari`, `Mantap! +${res.card.interval} hari`];
    if (root.HSKGo.showToast) root.HSKGo.showToast(labels[quality] || 'Tersimpan');

    isFlipped = false;
    const leftDeck = (deckMode === 'due' && quality > 0) || (deckMode === 'unmastered' && res.card.reps >= 2);
    if (!leftDeck) cardIndex += 1;
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function isFlashcardView() { return view === 'flashcard'; }

  function render(el) {
    const state = root.HSKGo.state;
    const all = root.HSKData.VOCAB_DATA || [];
    const categories = ['Semua', ...new Set(all.map((v) => v.cat))];
    const dueCount = filterVocab('', cat, 'due', state).length;

    el.innerHTML = `
      <div class="stack-md">
        <div class="card card-sm stack-sm">
          <div class="row-between">
            <div class="row-wrap">
              <button class="btn btn-sm ${view === 'list' ? 'btn-primary' : 'btn-soft'}" onclick="HSKGo.modules.vocab.setView('list')">📚 Daftar (${all.length})</button>
              <button class="btn btn-sm ${view === 'flashcard' ? 'btn-primary' : 'btn-soft'}" onclick="HSKGo.modules.vocab.setView('flashcard')">🃏 Flashcard 3D SRS (${dueCount} jatuh tempo)</button>
            </div>
            <input type="text" class="input" style="max-width:260px" value="${search.replace(/"/g, '&quot;')}" oninput="HSKGo.modules.vocab.setSearch(this.value)" placeholder="Cari Hanzi, Pinyin, arti..." />
          </div>
          <div class="row-wrap">
            ${categories.map((c) => `
              <button class="btn btn-sm ${cat === c ? 'btn-dark' : 'btn-soft'}" onclick="HSKGo.modules.vocab.setCategory('${c}')">${c}</button>
            `).join('')}
          </div>
        </div>

        ${view === 'list'
          ? `<div id="vocab-list">${renderListHtml()}</div>`
          : `<div id="vocab-flashcard-stage">${renderFlashcardHtml()}</div>`}
      </div>
    `;
  }

  root.HSKGo.modules.vocab = {
    filterVocab,
    updateListOnly,
    updateFlashcardOnly,
    loadMore,
    setSearch,
    setCategory,
    setView,
    setDeckMode,
    openSrsReview,
    toggleMaster,
    flipFlashcard,
    rateFlashcard,
    isFlashcardView,
    render
  };
})(typeof window !== 'undefined' ? window : globalThis);
