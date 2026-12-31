(function (root) {
  'use strict';

  root.N5Go = root.N5Go || {};
  root.N5Go.modules = root.N5Go.modules || {};

  let selectedId = null;
  let showTranscript = false;
  let isPlaying = false;
  let activeLineIdx = -1;
  let userAnswers = {}; // { [id]: optIdx }

  function stopDialog() {
    isPlaying = false;
    activeLineIdx = -1;
    if (root.N5Go.audio) root.N5Go.audio.stop();
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function selectItem(id) {
    stopDialog();
    selectedId = id;
    showTranscript = false;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function backToList() {
    stopDialog();
    selectedId = null;
    showTranscript = false;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function playDialog() {
    const item = (root.N5Data.CHOUKAI_DATA || []).find((c) => c.id === selectedId);
    if (!item || !root.N5Go.audio) return;

    isPlaying = true;
    activeLineIdx = 0;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();

    const ok = root.N5Go.audio.speakDialog(
      item.lines.map((l) => ({ speaker: l.speaker, text: l.jp })),
      {
        onLineStart: (idx) => {
          activeLineIdx = idx;
          const lineEls = document.querySelectorAll('[data-dialog-line]');
          lineEls.forEach((el, i) => el.classList.toggle('speaking', i === idx));
        },
        onDone: () => {
          isPlaying = false;
          activeLineIdx = -1;
          if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
        },
        onUnavailable: () => {
          isPlaying = false;
          activeLineIdx = -1;
          if (root.N5Go.showToast) root.N5Go.showToast('Audio TTS tidak didukung browser ini. Buka transkrip untuk berlatih.');
          if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
        }
      }
    );

    if (!ok) {
      isPlaying = false;
      activeLineIdx = -1;
    }
  }

  function answer(optIdx) {
    if (!selectedId) return;
    userAnswers[selectedId] = optIdx;
    const item = (root.N5Data.CHOUKAI_DATA || []).find((c) => c.id === selectedId);
    if (item && optIdx === item.ans && !root.N5Go.state.masteredChoukai.includes(selectedId)) {
      root.N5Go.state.masteredChoukai.push(selectedId);
      if (root.N5Go.saveState) root.N5Go.saveState();
      if (root.N5Go.showToast) root.N5Go.showToast('Benar! Latihan Choukai ditandai selesai ✓');
    }
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function toggleTranscript() {
    showTranscript = !showTranscript;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function toggleMaster(id) {
    const arr = root.N5Go.state.masteredChoukai;
    const idx = arr.indexOf(id);
    if (idx > -1) arr.splice(idx, 1);
    else arr.push(id);
    if (root.N5Go.saveState) root.N5Go.saveState();
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function render(el) {
    const state = root.N5Go.state;
    const list = root.N5Data.CHOUKAI_DATA || [];
    const hasJpVoice = root.N5Go.audio && root.N5Go.audio.hasJapaneseVoice();
    const ttsSupported = root.N5Go.audio && root.N5Go.audio.isSupported();

    if (!selectedId) {
      el.innerHTML = `
        <div class="stack-md">
          <div class="row-between">
            <div>
              <h3 class="h3">Choukai (聴解 — Pemahaman Mendengarkan)</h3>
              <p class="text-xs muted" style="margin:2px 0 0">Dengarkan dialog pendek bahasa Jepang (TTS offline), jawab pertanyaannya, lalu cek transkripnya.</p>
            </div>
            <span class="badge badge-success">${state.masteredChoukai.length} / ${list.length} Selesai</span>
          </div>

          ${(!ttsSupported || !hasJpVoice) ? `
            <div class="banner-warn">
              <strong>Info Audio Offline:</strong> ${!ttsSupported
                ? 'Browser ini belum mendukung Web Speech API. Kamu tetap bisa membuka transkrip dialog untuk berlatih.'
                : 'Paket suara bahasa Jepang (<code>ja-JP</code>) belum terdeteksi di sistemmu. Audio tetap akan dicoba diputar; untuk suara offline terbaik, pasang bahasa Jepang di pengaturan Text-to-Speech OS.'}
            </div>
          ` : ''}

          <div class="grid grid-2">
            ${list.map((c, i) => {
              const done = state.masteredChoukai.includes(c.id);
              return `
                <button class="card ${done ? 'card-done' : ''} stack-sm" style="text-align:left" onclick="N5Go.modules.choukai.selectItem('${c.id}')">
                  <div class="row-between">
                    <span class="badge badge-accent">Dialog #${i + 1}</span>
                    ${done ? '<span class="badge badge-success">✓ Selesai</span>' : `<span class="text-xs muted">${c.lines.length} baris</span>`}
                  </div>
                  <h4 class="h4">${c.title}</h4>
                  <p class="text-xs muted" style="margin:0">${c.scene}</p>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
      return;
    }

    const c = list.find((x) => x.id === selectedId);
    if (!c) {
      selectedId = null;
      return render(el);
    }

    const done = state.masteredChoukai.includes(c.id);
    const chosen = userAnswers[c.id];
    const answered = chosen !== undefined;

    el.innerHTML = `
      <div class="stack-md">
        <div class="row-between">
          <button class="btn btn-sm btn-outline" onclick="N5Go.modules.choukai.backToList()">← Daftar Dialog</button>
          <button class="btn btn-sm ${done ? 'btn-success' : 'btn-dark'}" onclick="N5Go.modules.choukai.toggleMaster('${c.id}')">
            ${done ? '✓ Selesai' : 'Tandai Selesai'}
          </button>
        </div>

        <div class="card stack-md">
          <div>
            <span class="badge badge-accent">Latihan Mendengarkan</span>
            <h3 class="h3" style="margin-top:6px">${c.title}</h3>
            <p class="text-sm muted" style="margin:4px 0 0">${c.scene}</p>
          </div>

          <div class="row-wrap">
            ${isPlaying ? `
              <button class="btn btn-primary" onclick="N5Go.modules.choukai.stopDialog()">⏹ Hentikan Audio</button>
            ` : `
              <button class="btn btn-primary" onclick="N5Go.modules.choukai.playDialog()">▶ Putar Dialog (${state.audioRate}x)</button>
            `}
            <button class="btn btn-soft" onclick="N5Go.modules.choukai.toggleTranscript()">
              ${showTranscript ? '🙈 Sembunyikan Transkrip' : '📄 Buka Transkrip & Terjemahan'}
            </button>
          </div>

          ${showTranscript ? `
            <div class="stack-sm">
              ${c.lines.map((l, idx) => `
                <div data-dialog-line="${idx}" class="dialog-line ${activeLineIdx === idx ? 'speaking' : ''} row-between" style="flex-wrap:nowrap">
                  <div>
                    <div class="text-xxs text-accent" style="font-weight:800">${l.speaker}</div>
                    <div class="font-jp" style="font-weight:700">${l.jp}</div>
                    ${state.showReading ? `<div class="font-jp text-xs muted">${l.furi}</div>` : ''}
                    <div class="text-xs muted" style="margin-top:2px">${l.id}</div>
                  </div>
                  <button class="btn-icon" onclick="N5Go.audio.speak('${l.jp.replace(/'/g, "\\'")}')" title="Putar Baris Ini">🔊</button>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div class="card stack-sm">
          <h4 class="h4">Pertanyaan: ${c.question}</h4>
          <div class="stack-sm">
            ${c.opts.map((opt, idx) => {
              let cls = '';
              if (answered) {
                if (idx === c.ans) cls = 'correct';
                else if (idx === chosen) cls = 'wrong';
              }
              return `
                <button class="option-btn ${cls}" onclick="N5Go.modules.choukai.answer(${idx})">
                  <span class="option-num">${idx + 1}</span>
                  <span>${opt}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${answered ? `
            <div class="card-soft text-xs">
              <strong class="${chosen === c.ans ? 'text-success' : 'text-accent'}">${chosen === c.ans ? '✓ Benar!' : '✗ Belum tepat.'}</strong>
              ${c.exp}
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  root.N5Go.modules.choukai = {
    selectItem,
    backToList,
    playDialog,
    stopDialog,
    answer,
    toggleTranscript,
    toggleMaster,
    render
  };
})(typeof window !== 'undefined' ? window : globalThis);
