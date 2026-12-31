(function (root) {
  'use strict';

  root.N5Go = root.N5Go || {};
  root.N5Go.modules = root.N5Go.modules || {};

  let selectedId = null;
  let showTranslation = false;
  let userAnswers = {}; // { [passageId]: { [qIdx]: optIdx } }

  function selectPassage(id) {
    selectedId = id;
    showTranslation = false;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function backToList() {
    selectedId = null;
    showTranslation = false;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function toggleTranslation() {
    showTranslation = !showTranslation;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function answerQuestion(qIdx, optIdx) {
    if (!selectedId) return;
    userAnswers[selectedId] = userAnswers[selectedId] || {};
    userAnswers[selectedId][qIdx] = optIdx;

    // Auto-mark mastered if all questions answered correctly
    const passage = (root.N5Data.DOKKAI_DATA || []).find((d) => d.id === selectedId);
    if (passage) {
      const allCorrect = passage.questions.every((q, i) => userAnswers[selectedId][i] === q.ans);
      if (allCorrect && !root.N5Go.state.masteredDokkai.includes(selectedId)) {
        root.N5Go.state.masteredDokkai.push(selectedId);
        if (root.N5Go.saveState) root.N5Go.saveState();
        if (root.N5Go.showToast) root.N5Go.showToast('Bacaan selesai! Ditandai paham ✓');
      }
    }
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function toggleMaster(id) {
    const arr = root.N5Go.state.masteredDokkai;
    const idx = arr.indexOf(id);
    if (idx > -1) arr.splice(idx, 1);
    else arr.push(id);
    if (root.N5Go.saveState) root.N5Go.saveState();
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function render(el) {
    const state = root.N5Go.state;
    const list = root.N5Data.DOKKAI_DATA || [];

    if (!selectedId) {
      el.innerHTML = `
        <div class="stack-md">
          <div class="row-between">
            <div>
              <h3 class="h3">Dokkai (読解 — Pemahaman Bacaan N5)</h3>
              <p class="text-xs muted" style="margin:2px 0 0">Latih membaca pengumuman, memo, email, dan cerita pendek bergaya New JLPT N5.</p>
            </div>
            <span class="badge badge-success">${state.masteredDokkai.length} / ${list.length} Selesai</span>
          </div>

          <div class="grid grid-2">
            ${list.map((d, i) => {
              const done = state.masteredDokkai.includes(d.id);
              return `
                <button class="card ${done ? 'card-done' : ''} stack-sm" style="text-align:left" onclick="N5Go.modules.dokkai.selectPassage('${d.id}')">
                  <div class="row-between">
                    <span class="badge badge-indigo">#${i + 1} • ${d.type}</span>
                    ${done ? '<span class="badge badge-success">✓ Selesai</span>' : `<span class="text-xs muted">${d.questions.length} Soal</span>`}
                  </div>
                  <h4 class="h4">${d.title}</h4>
                  <p class="font-jp text-xs muted" style="margin:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis">${d.paragraphs[0].jp}</p>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
      return;
    }

    const d = list.find((x) => x.id === selectedId);
    if (!d) {
      selectedId = null;
      return render(el);
    }

    const done = state.masteredDokkai.includes(d.id);
    const ansMap = userAnswers[d.id] || {};

    el.innerHTML = `
      <div class="stack-md">
        <div class="row-between">
          <button class="btn btn-sm btn-outline" onclick="N5Go.modules.dokkai.backToList()">← Daftar Bacaan</button>
          <div class="row-wrap">
            <button class="btn btn-sm btn-soft" onclick="N5Go.modules.dokkai.toggleTranslation()">
              ${showTranslation ? '🙈 Sembunyikan Terjemahan' : '👁 Lihat Terjemahan'}
            </button>
            <button class="btn btn-sm ${done ? 'btn-success' : 'btn-dark'}" onclick="N5Go.modules.dokkai.toggleMaster('${d.id}')">
              ${done ? '✓ Selesai' : 'Tandai Selesai'}
            </button>
          </div>
        </div>

        <div class="card stack-md">
          <div>
            <span class="badge badge-indigo">${d.type} • ${d.level}</span>
            <h3 class="h3" style="margin-top:6px">${d.title}</h3>
          </div>

          <div class="stack-sm">
            ${d.paragraphs.map((p) => `
              <div class="card-soft stack-sm">
                <div class="row-between" style="align-items:flex-start; flex-wrap:nowrap">
                  <div style="flex:1">
                    <p class="font-jp" style="font-size:17px; font-weight:700; margin:0; line-height:1.8">${p.jp}</p>
                    ${state.showReading ? `<p class="font-jp text-xs muted" style="margin:4px 0 0">${p.furi}</p>` : ''}
                    ${showTranslation ? `<p class="text-sm text-indigo" style="margin:8px 0 0; font-weight:600">${p.id}</p>` : ''}
                  </div>
                  <button class="btn-icon" onclick="N5Go.audio.speak('${p.jp.replace(/'/g, "\\'")}')" title="Bacakan Paragraf">🔊</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="stack-md">
          <h4 class="h4">Pertanyaan Pemahaman</h4>
          ${d.questions.map((q, qIdx) => {
            const chosen = ansMap[qIdx];
            const answered = chosen !== undefined;
            return `
              <div class="card stack-sm">
                <p class="font-jp" style="font-weight:700; margin:0">${qIdx + 1}. ${q.q}</p>
                <div class="grid grid-2">
                  ${q.opts.map((opt, oIdx) => {
                    let cls = '';
                    if (answered) {
                      if (oIdx === q.ans) cls = 'correct';
                      else if (oIdx === chosen) cls = 'wrong';
                    }
                    return `
                      <button class="option-btn font-jp ${cls}" onclick="N5Go.modules.dokkai.answerQuestion(${qIdx}, ${oIdx})">
                        <span class="option-num">${oIdx + 1}</span>
                        <span>${opt}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
                ${answered ? `
                  <div class="card-soft text-xs">
                    <strong class="${chosen === q.ans ? 'text-success' : 'text-accent'}">${chosen === q.ans ? '✓ Benar!' : '✗ Kurang tepat.'}</strong>
                    ${q.exp}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  root.N5Go.modules.dokkai = {
    selectPassage,
    backToList,
    toggleTranslation,
    answerQuestion,
    toggleMaster,
    render
  };
})(typeof window !== 'undefined' ? window : globalThis);
