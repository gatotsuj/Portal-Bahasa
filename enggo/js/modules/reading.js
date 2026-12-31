(function (root) {
  'use strict';
  root.EngGo = root.EngGo || {};
  root.EngGo.modules = root.EngGo.modules || {};

  let selectedId = 'r1';
  let showTranslation = false;
  let answers = {}; // { 'r1-0': chosenIndex }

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

  function selectPassage(id) {
    root.EngGo.audio.stop();
    selectedId = id;
    showTranslation = false;
    root.EngGo.renderCurrentTab();
  }

  function toggleTranslation() {
    showTranslation = !showTranslation;
    root.EngGo.renderCurrentTab();
  }

  function readAloud() {
    const passage = root.EngData.READING_DATA.find((r) => r.id === selectedId);
    if (!passage) return;
    const text = passage.paragraphs.map((p) => p.en).join(' ');
    root.EngGo.audio.speak(text);
  }

  function answerQuestion(passageId, qIdx, optIdx) {
    const key = `${passageId}-${qIdx}`;
    if (answers[key] !== undefined) return;
    answers[key] = optIdx;

    const passage = root.EngData.READING_DATA.find((r) => r.id === passageId);
    if (passage) {
      const allAnswered = passage.questions.every((_, i) => answers[`${passageId}-${i}`] !== undefined);
      if (allAnswered && !root.EngGo.state.masteredReading.includes(passageId)) {
        root.EngGo.state.masteredReading.push(passageId);
        root.EngGo.storage.saveState(root.EngGo.state);
        root.EngGo.showToast('Bacaan selesai & tersimpan ✓');
      }
    }
    root.EngGo.renderCurrentTab();
  }

  function toggleMastered(id) {
    const list = root.EngGo.state.masteredReading;
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(id);
    root.EngGo.storage.saveState(root.EngGo.state);
    root.EngGo.renderCurrentTab();
  }

  function render() {
    const list = root.EngData.READING_DATA;
    const mastered = new Set(root.EngGo.state.masteredReading);
    const active = list.find((r) => r.id === selectedId) || list[0];
    const isDone = mastered.has(active.id);

    return `
      <div class="stack-lg">
        <div class="row-between">
          <div>
            <h2 class="h2">Reading Comprehension (${mastered.size}/${list.length})</h2>
            <p class="text-sm muted" style="margin:2px 0 0">Latihan membaca email, pengumuman, cerita pendek, dan artikel singkat CEFR A1–A2.</p>
          </div>
          <button class="btn btn-sm btn-outline" onclick="EngGo.modules.reading.toggleTranslation()">
            ${showTranslation ? '🙈 Sembunyikan Terjemahan' : '👁 Lihat Terjemahan'}
          </button>
        </div>

        <div class="row-wrap">
          ${list.map((r, i) => {
            const done = mastered.has(r.id);
            const isSel = r.id === active.id;
            return `
              <button class="btn btn-sm ${isSel ? 'btn-primary' : (done ? 'btn-success' : 'btn-soft')}" onclick="EngGo.modules.reading.selectPassage('${r.id}')">
                ${i + 1}. ${escapeHtml(r.type)} (${r.level}) ${done ? '✓' : ''}
              </button>
            `;
          }).join('')}
        </div>

        <div class="card card-accent stack-md">
          <div class="row-between">
            <div>
              <div class="row-wrap">
                <span class="badge badge-indigo">CEFR ${escapeHtml(active.level)}</span>
                <span class="badge">${escapeHtml(active.type)}</span>
              </div>
              <h3 class="h3" style="margin-top:6px">${escapeHtml(active.title)}</h3>
            </div>
            <div class="row-wrap">
              <button class="btn btn-sm btn-primary" onclick="EngGo.modules.reading.readAloud()">🔊 Dengarkan Teks</button>
              <button class="btn btn-sm ${isDone ? 'btn-success' : 'btn-outline'}" onclick="EngGo.modules.reading.toggleMastered('${active.id}')">
                ${isDone ? '✓ Selesai' : 'Tandai Selesai'}
              </button>
            </div>
          </div>

          <div class="stack-sm">
            ${active.paragraphs.map((p) => `
              <div class="card-soft stack-sm">
                <p class="text-sm" style="margin:0; line-height:1.7; font-weight:500">${escapeHtml(p.en)}</p>
                ${showTranslation ? `<p class="text-xs muted" style="margin:0; border-top:1px solid var(--border); padding-top:8px">${escapeHtml(p.id)}</p>` : ''}
              </div>
            `).join('')}
          </div>

          <div class="stack-md" style="padding-top:8px; border-top:1px solid var(--border)">
            <h4 class="h4">Pertanyaan Pemahaman</h4>
            ${active.questions.map((q, qi) => {
              const chosen = answers[`${active.id}-${qi}`];
              const answered = chosen !== undefined;
              return `
                <div class="card card-sm stack-sm">
                  <div class="text-sm" style="font-weight:700">${qi + 1}. ${escapeHtml(q.q)}</div>
                  <div class="grid grid-2">
                    ${q.opts.map((opt, oi) => {
                      let cls = 'option-btn';
                      if (answered) {
                        if (oi === q.ans) cls += ' correct';
                        else if (oi === chosen) cls += ' wrong';
                      }
                      return `
                        <button class="${cls}" ${answered ? 'disabled' : ''} onclick="EngGo.modules.reading.answerQuestion('${active.id}', ${qi}, ${oi})">
                          <span class="option-num">${String.fromCharCode(65 + oi)}</span>
                          <span>${escapeHtml(opt)}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                  ${answered ? `
                    <div class="text-xs muted" style="padding-top:4px">
                      ${chosen === q.ans ? '<strong class="text-success">Benar! ✓</strong>' : '<strong class="text-rose">Kurang tepat.</strong>'}
                      ${escapeHtml(q.exp)}
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  root.EngGo.modules.reading = {
    render,
    selectPassage,
    toggleTranslation,
    readAloud,
    answerQuestion,
    toggleMastered,
  };
})(typeof window !== 'undefined' ? window : globalThis);
