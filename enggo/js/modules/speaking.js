(function (root) {
  'use strict';
  root.EngGo = root.EngGo || {};
  root.EngGo.modules = root.EngGo.modules || {};

  let selectedId = 'd1';
  let showTranslation = true;
  let playingLine = -1;
  let isPlayingAll = false;

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeJs(s) {
    return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  }

  function selectDialog(id) {
    root.EngGo.audio.stop();
    selectedId = id;
    playingLine = -1;
    isPlayingAll = false;
    root.EngGo.renderCurrentTab();
  }

  function toggleTranslation() {
    showTranslation = !showTranslation;
    root.EngGo.renderCurrentTab();
  }

  function playAll() {
    const dialog = root.EngData.DIALOG_DATA.find((d) => d.id === selectedId);
    if (!dialog) return;
    if (isPlayingAll) {
      root.EngGo.audio.stop();
      return;
    }
    isPlayingAll = true;
    root.EngGo.audio.speakDialog(
      dialog.lines,
      (idx) => {
        playingLine = idx;
        root.EngGo.renderCurrentTab();
      },
      () => {
        playingLine = -1;
        isPlayingAll = false;
        root.EngGo.renderCurrentTab();
      }
    );
  }

  function toggleMastered(id) {
    const list = root.EngGo.state.masteredDialog;
    const idx = list.indexOf(id);
    if (idx >= 0) {
      list.splice(idx, 1);
      root.EngGo.showToast('Tanda selesai dialog dilepas');
    } else {
      list.push(id);
      root.EngGo.showToast('Dialog ditandai selesai ✓');
    }
    root.EngGo.storage.saveState(root.EngGo.state);
    root.EngGo.renderCurrentTab();
  }

  function render() {
    const dialogs = root.EngData.DIALOG_DATA;
    const mastered = new Set(root.EngGo.state.masteredDialog);
    const active = dialogs.find((d) => d.id === selectedId) || dialogs[0];
    const isDone = mastered.has(active.id);

    return `
      <div class="stack-lg">
        <div class="row-between">
          <div>
            <h2 class="h2">Speaking &amp; Dialogues (${mastered.size}/${dialogs.length})</h2>
            <p class="text-sm muted" style="margin:2px 0 0">Latihan shadowing dengan audio US/UK TTS — putar dialog lalu tirukan keras-keras.</p>
          </div>
          <div class="row-wrap">
            <button class="btn btn-sm btn-outline" onclick="EngGo.modules.speaking.toggleTranslation()">
              ${showTranslation ? '🙈 Sembunyikan Terjemahan' : '👁 Tampilkan Terjemahan'}
            </button>
          </div>
        </div>

        <div class="row-wrap">
          ${dialogs.map((d) => {
            const done = mastered.has(d.id);
            const isSel = d.id === active.id;
            return `
              <button class="btn btn-sm ${isSel ? 'btn-primary' : (done ? 'btn-success' : 'btn-soft')}" onclick="EngGo.modules.speaking.selectDialog('${d.id}')">
                ${d.icon} ${escapeHtml(d.title)} ${done ? '✓' : ''}
              </button>
            `;
          }).join('')}
        </div>

        <div class="card card-accent stack-md">
          <div class="row-between">
            <div>
              <div class="row-wrap">
                <span class="badge badge-indigo">CEFR ${escapeHtml(active.level)}</span>
                <span class="badge">${active.lines.length} baris percakapan</span>
              </div>
              <h3 class="h3" style="margin-top:6px">${active.icon} ${escapeHtml(active.title)}</h3>
              <p class="text-xs muted" style="margin:4px 0 0">${escapeHtml(active.desc)}</p>
            </div>
            <div class="row-wrap">
              <button class="btn ${isPlayingAll ? 'btn-dark' : 'btn-primary'}" onclick="EngGo.modules.speaking.playAll()">
                ${isPlayingAll ? '⏹ Hentikan Audio' : `▶ Putar Semua Dialog (${root.EngGo.audio.getAccent()})`}
              </button>
              <button class="btn ${isDone ? 'btn-success' : 'btn-outline'}" onclick="EngGo.modules.speaking.toggleMastered('${active.id}')">
                ${isDone ? '✓ Selesai' : 'Tandai Selesai'}
              </button>
            </div>
          </div>

          <div class="stack-sm">
            ${active.lines.map((line, i) => `
              <div class="dialog-line ${playingLine === i ? 'speaking' : ''}">
                <div class="row-between">
                  <div style="flex:1">
                    <span class="badge badge-accent" style="margin-bottom:4px">${escapeHtml(line.sp)}</span>
                    <div class="text-sm" style="font-weight:700">${escapeHtml(line.en)}</div>
                    ${showTranslation ? `<div class="text-xs muted" style="margin-top:2px">${escapeHtml(line.id)}</div>` : ''}
                  </div>
                  <button class="btn-icon" title="Putar baris ini" onclick="EngGo.audio.speak('${escapeJs(line.en)}')">🔊</button>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="card-soft stack-sm">
            <div class="text-xs" style="font-weight:800; text-transform:uppercase; color:var(--accent)">Frasa Kunci (Key Phrases)</div>
            <div class="grid grid-3">
              ${active.phrases.map((ph) => `
                <div class="card card-sm stack-sm" style="cursor:pointer" onclick="EngGo.audio.speak('${escapeJs(ph.en)}')">
                  <div class="text-sm" style="font-weight:700">🔊 ${escapeHtml(ph.en)}</div>
                  <div class="text-xs muted">${escapeHtml(ph.id)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  root.EngGo.modules.speaking = {
    render,
    selectDialog,
    toggleTranslation,
    playAll,
    toggleMastered,
  };
})(typeof window !== 'undefined' ? window : globalThis);
