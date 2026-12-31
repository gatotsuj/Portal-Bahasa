(function (root) {
  'use strict';
  root.N4Go = root.N4Go || {};
  root.N4Go.modules = root.N4Go.modules || {};

  let selectedId = 'd1';
  let showTranslation = false;
  let answers = {};

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function selectPassage(id) {
    root.N4Go.audio.stop();
    selectedId = id;
    showTranslation = false;
    root.N4Go.renderCurrentTab();
  }

  function toggleTranslation() {
    showTranslation = !showTranslation;
    root.N4Go.renderCurrentTab();
  }

  function readAloud() {
    const p = root.N4Data.DOKKAI_DATA.find((x) => x.id === selectedId);
    if (!p) return;
    root.N4Go.audio.speak(p.paragraphs.map((x) => x.jp).join(' '));
  }

  function answerQuestion(pid, qi, oi) {
    const key = `${pid}-${qi}`;
    if (answers[key] !== undefined) return;
    answers[key] = oi;
    const p = root.N4Data.DOKKAI_DATA.find((x) => x.id === pid);
    if (p && p.questions.every((_, i) => answers[`${pid}-${i}`] !== undefined)) {
      if (!root.N4Go.state.masteredDokkai.includes(pid)) {
        root.N4Go.state.masteredDokkai.push(pid);
        root.N4Go.storage.saveState(root.N4Go.state);
        root.N4Go.showToast('Dokkai N4 selesai ✓');
      }
    }
    root.N4Go.renderCurrentTab();
  }

  function toggleMastered(id) {
    const list = root.N4Go.state.masteredDokkai;
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(id);
    root.N4Go.storage.saveState(root.N4Go.state);
    root.N4Go.renderCurrentTab();
  }

  function render() {
    const list = root.N4Data.DOKKAI_DATA;
    const mastered = new Set(root.N4Go.state.masteredDokkai);
    const active = list.find((x) => x.id === selectedId) || list[0];
    const isDone = mastered.has(active.id);
    const showReading = root.N4Go.state.showReading;

    return `
      <div class="stack-lg">
        <div class="row-between">
          <div>
            <h2 class="h2">Dokkai / Membaca N4 (${mastered.size}/${list.length})</h2>
            <p class="text-sm muted" style="margin:2px 0 0">8 bacaan JLPT N4 lengkap dengan toggle bacaan Hiragana &amp; terjemahan Indonesia.</p>
          </div>
          <button class="btn btn-sm btn-outline" onclick="N4Go.modules.dokkai.toggleTranslation()">
            ${showTranslation ? '🙈 Sembunyikan Terjemahan' : '👁 Lihat Terjemahan'}
          </button>
        </div>

        <div class="row-wrap">
          ${list.map((d, i) => `
            <button class="btn btn-sm ${d.id === active.id ? 'btn-primary' : (mastered.has(d.id) ? 'btn-success' : 'btn-soft')}" onclick="N4Go.modules.dokkai.selectPassage('${d.id}')">
              ${i + 1}. ${escapeHtml(d.type)} ${mastered.has(d.id) ? '✓' : ''}
            </button>
          `).join('')}
        </div>

        <div class="card card-accent stack-md">
          <div class="row-between">
            <div>
              <span class="badge badge-accent">${escapeHtml(active.type)}</span>
              <h3 class="h3 font-jp" style="margin-top:6px">${escapeHtml(active.title)}</h3>
            </div>
            <div class="row-wrap">
              <button class="btn btn-sm btn-primary" onclick="N4Go.modules.dokkai.readAloud()">🔊 Dengarkan</button>
              <button class="btn btn-sm ${isDone ? 'btn-success' : 'btn-outline'}" onclick="N4Go.modules.dokkai.toggleMastered('${active.id}')">
                ${isDone ? '✓ Selesai' : 'Tandai Selesai'}
              </button>
            </div>
          </div>

          <div class="stack-sm">
            ${active.paragraphs.map((p) => `
              <div class="card-soft stack-sm">
                <p class="font-jp text-sm" style="margin:0; line-height:1.8; font-weight:600">${escapeHtml(p.jp)}</p>
                ${showReading ? `<p class="font-jp text-xs muted" style="margin:0">${escapeHtml(p.reading)}</p>` : ''}
                ${showTranslation ? `<p class="text-xs muted" style="margin:0; border-top:1px solid var(--border); padding-top:8px">${escapeHtml(p.id)}</p>` : ''}
              </div>
            `).join('')}
          </div>

          <div class="stack-md" style="padding-top:8px; border-top:1px solid var(--border)">
            <h4 class="h4">Soal Pemahaman</h4>
            ${active.questions.map((q, qi) => {
              const chosen = answers[`${active.id}-${qi}`];
              const answered = chosen !== undefined;
              return `
                <div class="card card-sm stack-sm">
                  <div class="font-jp text-sm" style="font-weight:700">${qi + 1}. ${escapeHtml(q.q)}</div>
                  <div class="grid grid-2">
                    ${q.opts.map((opt, oi) => {
                      let cls = 'option-btn font-jp';
                      if (answered) {
                        if (oi === q.ans) cls += ' correct';
                        else if (oi === chosen) cls += ' wrong';
                      }
                      return `
                        <button class="${cls}" ${answered ? 'disabled' : ''} onclick="N4Go.modules.dokkai.answerQuestion('${active.id}', ${qi}, ${oi})">
                          <span class="option-num">${String.fromCharCode(65 + oi)}</span>
                          <span>${escapeHtml(opt)}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                  ${answered ? `<div class="text-xs muted">${chosen === q.ans ? '<strong class="text-success">Benar! ✓</strong>' : '<strong class="text-rose">Kurang tepat.</strong>'} ${escapeHtml(q.exp)}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  root.N4Go.modules.dokkai = { render, selectPassage, toggleTranslation, readAloud, answerQuestion, toggleMastered };
})(typeof window !== 'undefined' ? window : globalThis);
