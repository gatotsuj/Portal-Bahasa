(function (root) {
  'use strict';
  root.N4Go = root.N4Go || {};
  root.N4Go.modules = root.N4Go.modules || {};

  let selectedId = 'c1';
  let showScript = false;
  let playingLine = -1;
  let isPlaying = false;
  let answers = {};

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function escapeJs(s) {
    return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  }

  function selectDialog(id) {
    root.N4Go.audio.stop();
    selectedId = id;
    showScript = false;
    playingLine = -1;
    isPlaying = false;
    root.N4Go.renderCurrentTab();
  }

  function toggleScript() {
    showScript = !showScript;
    root.N4Go.renderCurrentTab();
  }

  function playDialog() {
    const item = root.N4Data.CHOUKAI_DATA.find((x) => x.id === selectedId);
    if (!item) return;
    if (isPlaying) {
      root.N4Go.audio.stop();
      return;
    }
    isPlaying = true;
    root.N4Go.audio.speakDialog(
      item.lines,
      (idx) => { playingLine = idx; root.N4Go.renderCurrentTab(); },
      () => { playingLine = -1; isPlaying = false; root.N4Go.renderCurrentTab(); }
    );
  }

  function answerQuestion(cid, oi) {
    if (answers[cid] !== undefined) return;
    answers[cid] = oi;
    if (!root.N4Go.state.masteredChoukai.includes(cid)) {
      root.N4Go.state.masteredChoukai.push(cid);
      root.N4Go.storage.saveState(root.N4Go.state);
      root.N4Go.showToast('Choukai N4 selesai ✓');
    }
    root.N4Go.renderCurrentTab();
  }

  function render() {
    const list = root.N4Data.CHOUKAI_DATA;
    const mastered = new Set(root.N4Go.state.masteredChoukai);
    const active = list.find((x) => x.id === selectedId) || list[0];
    const chosen = answers[active.id];
    const answered = chosen !== undefined;

    return `
      <div class="stack-lg">
        <div class="row-between">
          <div>
            <h2 class="h2">Choukai / Menyimak N4 (${mastered.size}/${list.length})</h2>
            <p class="text-sm muted" style="margin:2px 0 0">Dengarkan dialog JLPT N4 (ja-JP TTS), jawab soalnya, lalu cek skrip percakapan.</p>
          </div>
          <button class="btn btn-sm btn-outline" onclick="N4Go.modules.choukai.toggleScript()">
            ${showScript ? '🙈 Sembunyikan Skrip' : '📜 Lihat Skrip &amp; Arti'}
          </button>
        </div>

        <div class="row-wrap">
          ${list.map((c, i) => `
            <button class="btn btn-sm ${c.id === active.id ? 'btn-primary' : (mastered.has(c.id) ? 'btn-success' : 'btn-soft')}" onclick="N4Go.modules.choukai.selectDialog('${c.id}')">
              ${i + 1}. ${escapeHtml(c.title)} ${mastered.has(c.id) ? '✓' : ''}
            </button>
          `).join('')}
        </div>

        <div class="card card-accent stack-md">
          <div class="row-between">
            <div>
              <span class="badge badge-accent">JLPT N4 • Audio Dialog</span>
              <h3 class="h3 font-jp" style="margin-top:6px">${escapeHtml(active.title)}</h3>
            </div>
            <button class="btn ${isPlaying ? 'btn-dark' : 'btn-primary'}" onclick="N4Go.modules.choukai.playDialog()">
              ${isPlaying ? '⏹ Hentikan Audio' : '▶ Putar Dialog (ja-JP)'}
            </button>
          </div>

          ${showScript ? `
            <div class="stack-sm">
              ${active.lines.map((l, i) => `
                <div class="dialog-line ${playingLine === i ? 'speaking' : ''}">
                  <div class="row-between">
                    <div>
                      <span class="badge badge-accent">${escapeHtml(l.sp)}</span>
                      <div class="font-jp text-sm" style="font-weight:700; margin-top:4px">${escapeHtml(l.jp)}</div>
                      <div class="text-xs muted">${escapeHtml(l.id)}</div>
                    </div>
                    <button class="btn-icon" onclick="N4Go.audio.speak('${escapeJs(l.jp)}')">🔊</button>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `<div class="card-soft text-xs muted" style="text-align:center">Skrip disembunyikan untuk melatih pendengaran. Klik "Putar Dialog" lalu jawab soal di bawah.</div>`}

          <div class="card card-sm stack-sm">
            <div class="font-jp text-sm" style="font-weight:700">質問: ${escapeHtml(active.question.q)}</div>
            <div class="grid grid-2">
              ${active.question.opts.map((opt, oi) => {
                let cls = 'option-btn font-jp';
                if (answered) {
                  if (oi === active.question.ans) cls += ' correct';
                  else if (oi === chosen) cls += ' wrong';
                }
                return `
                  <button class="${cls}" ${answered ? 'disabled' : ''} onclick="N4Go.modules.choukai.answerQuestion('${active.id}', ${oi})">
                    <span class="option-num">${String.fromCharCode(65 + oi)}</span>
                    <span>${escapeHtml(opt)}</span>
                  </button>
                `;
              }).join('')}
            </div>
            ${answered ? `<div class="text-xs muted">${chosen === active.question.ans ? '<strong class="text-success">Benar! ✓</strong>' : '<strong class="text-rose">Kurang tepat.</strong>'} ${escapeHtml(active.question.exp)}</div>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  root.N4Go.modules.choukai = { render, selectDialog, toggleScript, playDialog, answerQuestion };
})(typeof window !== 'undefined' ? window : globalThis);
