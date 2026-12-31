(function (root) {
  'use strict';

  root.HSKGo = root.HSKGo || {};
  root.HSKGo.modules = root.HSKGo.modules || {};

  let selectedId = null;
  let showTranscript = false;
  let isPlaying = false;
  let activeLineIdx = -1;
  let userAnswers = {};

  function stopDialog() {
    isPlaying = false;
    activeLineIdx = -1;
    if (root.HSKGo.audio) root.HSKGo.audio.stop();
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function selectItem(id) { stopDialog(); selectedId = id; showTranscript = false; if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab(); }
  function backToList() { stopDialog(); selectedId = null; showTranscript = false; if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab(); }
  function toggleTranscript() { showTranscript = !showTranscript; if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab(); }

  function playDialog() {
    const item = (root.HSKData.TINGLI_DATA || []).find((t) => t.id === selectedId);
    if (!item || !root.HSKGo.audio) return;
    isPlaying = true;
    activeLineIdx = 0;
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();

    const ok = root.HSKGo.audio.speakDialog(
      item.lines.map((l) => ({ speaker: l.speaker, text: l.zh })),
      {
        onLineStart: (idx) => {
          activeLineIdx = idx;
          document.querySelectorAll('[data-dialog-line]').forEach((el, i) => el.classList.toggle('speaking', i === idx));
        },
        onDone: () => {
          isPlaying = false;
          activeLineIdx = -1;
          if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
        },
        onUnavailable: () => {
          isPlaying = false;
          activeLineIdx = -1;
          if (root.HSKGo.showToast) root.HSKGo.showToast('Audio TTS tidak didukung browser ini. Buka transkrip untuk berlatih.');
          if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
        }
      }
    );
    if (!ok) { isPlaying = false; activeLineIdx = -1; }
  }

  function answer(optIdx) {
    if (!selectedId) return;
    userAnswers[selectedId] = optIdx;
    const item = (root.HSKData.TINGLI_DATA || []).find((t) => t.id === selectedId);
    if (item && optIdx === item.ans && !root.HSKGo.state.masteredTingli.includes(selectedId)) {
      root.HSKGo.state.masteredTingli.push(selectedId);
      if (root.HSKGo.saveState) root.HSKGo.saveState();
      if (root.HSKGo.showToast) root.HSKGo.showToast('Benar! Latihan Tingli ditandai selesai ✓');
    }
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function toggleMaster(id) {
    const arr = root.HSKGo.state.masteredTingli;
    const idx = arr.indexOf(id);
    if (idx > -1) arr.splice(idx, 1);
    else arr.push(id);
    if (root.HSKGo.saveState) root.HSKGo.saveState();
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function render(el) {
    const state = root.HSKGo.state;
    const list = root.HSKData.TINGLI_DATA || [];
    const hasZh = root.HSKGo.audio && root.HSKGo.audio.hasChineseVoice();
    const supported = root.HSKGo.audio && root.HSKGo.audio.isSupported();

    if (!selectedId) {
      el.innerHTML = `
        <div class="stack-md">
          <div class="row-between">
            <div>
              <h3 class="h3">Tingli (听力 — Pemahaman Mendengarkan)</h3>
              <p class="text-xs muted" style="margin:2px 0 0">Dengarkan dialog Mandarin (TTS <code>zh-CN</code> offline), jawab pertanyaan, lalu cek transkrip Pinyin berwarna.</p>
            </div>
            <span class="badge badge-success">${state.masteredTingli.length} / ${list.length} Selesai</span>
          </div>

          ${(!supported || !hasZh) ? `
            <div class="banner-warn">
              <strong>Info Audio Mandarin Offline:</strong> ${!supported
                ? 'Browser ini belum mendukung Web Speech API. Kamu tetap bisa membuka transkrip dialog.'
                : 'Paket suara Mandarin (<code>zh-CN</code>) belum terdeteksi di OS. Audio tetap akan dicoba diputar; untuk suara offline terbaik, pasang bahasa Mandarin (Simplified) di pengaturan Text-to-Speech perangkat.'}
            </div>
          ` : ''}

          <div class="grid grid-2">
            ${list.map((t, i) => {
              const done = state.masteredTingli.includes(t.id);
              return `
                <button class="card ${done ? 'card-done' : ''} stack-sm" style="text-align:left" onclick="HSKGo.modules.tingli.selectItem('${t.id}')">
                  <div class="row-between">
                    <span class="badge badge-accent">Dialog #${i + 1}</span>
                    ${done ? '<span class="badge badge-success">✓ Selesai</span>' : `<span class="text-xs muted">${t.lines.length} baris</span>`}
                  </div>
                  <h4 class="h4">${t.title}</h4>
                  <p class="text-xs muted" style="margin:0">${t.scene}</p>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
      return;
    }

    const t = list.find((x) => x.id === selectedId);
    if (!t) { selectedId = null; return render(el); }
    const done = state.masteredTingli.includes(t.id);
    const chosen = userAnswers[t.id];
    const answered = chosen !== undefined;

    el.innerHTML = `
      <div class="stack-md">
        <div class="row-between">
          <button class="btn btn-sm btn-outline" onclick="HSKGo.modules.tingli.backToList()">← Daftar Dialog</button>
          <button class="btn btn-sm ${done ? 'btn-success' : 'btn-dark'}" onclick="HSKGo.modules.tingli.toggleMaster('${t.id}')">${done ? '✓ Selesai' : 'Tandai Selesai'}</button>
        </div>

        <div class="card stack-md">
          <div>
            <span class="badge badge-accent">Latihan Mendengarkan (zh-CN)</span>
            <h3 class="h3" style="margin-top:6px">${t.title}</h3>
            <p class="text-sm muted" style="margin:4px 0 0">${t.scene}</p>
          </div>
          <div class="row-wrap">
            ${isPlaying
              ? '<button class="btn btn-primary" onclick="HSKGo.modules.tingli.stopDialog()">⏹ Hentikan Audio</button>'
              : `<button class="btn btn-primary" onclick="HSKGo.modules.tingli.playDialog()">▶ Putar Dialog (${state.speechRate}x)</button>`}
            <button class="btn btn-soft" onclick="HSKGo.modules.tingli.toggleTranscript()">${showTranscript ? '🙈 Sembunyikan Transkrip' : '📄 Buka Transkrip & Terjemahan'}</button>
          </div>

          ${showTranscript ? `
            <div class="stack-sm">
              ${t.lines.map((l, idx) => `
                <div data-dialog-line="${idx}" class="dialog-line ${activeLineIdx === idx ? 'speaking' : ''} row-between" style="flex-wrap:nowrap">
                  <div>
                    <div class="text-xxs text-accent" style="font-weight:800">${l.speaker}</div>
                    <div class="font-zh" style="font-weight:700">${l.zh}</div>
                    ${state.showPinyin ? `<div class="text-xs">${root.HSKGo.audio.colorizePinyin(l.pin)}</div>` : ''}
                    <div class="text-xs muted" style="margin-top:2px">${l.id}</div>
                  </div>
                  <button class="btn-icon" onclick="HSKGo.audio.speak('${l.zh.replace(/'/g, "\\'")}')" title="Putar Baris Ini">🔊</button>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div class="card stack-sm">
          <h4 class="h4">Pertanyaan: ${t.question}</h4>
          <div class="stack-sm">
            ${t.opts.map((opt, idx) => {
              let cls = '';
              if (answered) {
                if (idx === t.ans) cls = 'correct';
                else if (idx === chosen) cls = 'wrong';
              }
              return `
                <button class="option-btn ${cls}" onclick="HSKGo.modules.tingli.answer(${idx})">
                  <span class="option-num">${idx + 1}</span>
                  <span>${opt}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${answered ? `
            <div class="card-soft text-xs">
              <strong class="${chosen === t.ans ? 'text-success' : 'text-accent'}">${chosen === t.ans ? '✓ Benar!' : '✗ Belum tepat.'}</strong>
              ${t.exp}
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  root.HSKGo.modules.tingli = { selectItem, backToList, playDialog, stopDialog, answer, toggleTranscript, toggleMaster, render };
})(typeof window !== 'undefined' ? window : globalThis);
