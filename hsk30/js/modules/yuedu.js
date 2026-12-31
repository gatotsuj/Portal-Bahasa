(function (root) {
  'use strict';

  root.HSKGo = root.HSKGo || {};
  root.HSKGo.modules = root.HSKGo.modules || {};

  let selectedId = null;
  let showTranslation = false;
  let userAnswers = {};

  function selectPassage(id) { selectedId = id; showTranslation = false; if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab(); }
  function backToList() { selectedId = null; showTranslation = false; if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab(); }
  function toggleTranslation() { showTranslation = !showTranslation; if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab(); }

  function answerQuestion(qIdx, optIdx) {
    if (!selectedId) return;
    userAnswers[selectedId] = userAnswers[selectedId] || {};
    userAnswers[selectedId][qIdx] = optIdx;
    const p = (root.HSKData.YUEDU_DATA || []).find((x) => x.id === selectedId);
    if (p) {
      const allRight = p.questions.every((q, i) => userAnswers[selectedId][i] === q.ans);
      if (allRight && !root.HSKGo.state.masteredYuedu.includes(selectedId)) {
        root.HSKGo.state.masteredYuedu.push(selectedId);
        if (root.HSKGo.saveState) root.HSKGo.saveState();
        if (root.HSKGo.showToast) root.HSKGo.showToast('Bacaan Yuedu selesai ✓');
      }
    }
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function toggleMaster(id) {
    const arr = root.HSKGo.state.masteredYuedu;
    const idx = arr.indexOf(id);
    if (idx > -1) arr.splice(idx, 1);
    else arr.push(id);
    if (root.HSKGo.saveState) root.HSKGo.saveState();
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function render(el) {
    const state = root.HSKGo.state;
    const list = root.HSKData.YUEDU_DATA || [];

    if (!selectedId) {
      el.innerHTML = `
        <div class="stack-md">
          <div class="row-between">
            <div>
              <h3 class="h3">Yuedu (阅读 — Pemahaman Bacaan Band 1)</h3>
              <p class="text-xs muted" style="margin:2px 0 0">Baca teks pendek bergaya HSK 3.0 lengkap dengan Pinyin berwarna, audio, dan soal pemahaman.</p>
            </div>
            <span class="badge badge-success">${state.masteredYuedu.length} / ${list.length} Selesai</span>
          </div>
          <div class="grid grid-2">
            ${list.map((y, i) => {
              const done = state.masteredYuedu.includes(y.id);
              return `
                <button class="card ${done ? 'card-done' : ''} stack-sm" style="text-align:left" onclick="HSKGo.modules.yuedu.selectPassage('${y.id}')">
                  <div class="row-between">
                    <span class="badge badge-indigo">#${i + 1} • ${y.type}</span>
                    ${done ? '<span class="badge badge-success">✓ Selesai</span>' : `<span class="text-xs muted">${y.questions.length} Soal</span>`}
                  </div>
                  <h4 class="h4">${y.title}</h4>
                  <p class="font-zh text-xs muted" style="margin:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis">${y.paragraphs[0].zh}</p>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
      return;
    }

    const y = list.find((x) => x.id === selectedId);
    if (!y) { selectedId = null; return render(el); }
    const done = state.masteredYuedu.includes(y.id);
    const ansMap = userAnswers[y.id] || {};

    el.innerHTML = `
      <div class="stack-md">
        <div class="row-between">
          <button class="btn btn-sm btn-outline" onclick="HSKGo.modules.yuedu.backToList()">← Daftar Bacaan</button>
          <div class="row-wrap">
            <button class="btn btn-sm btn-soft" onclick="HSKGo.modules.yuedu.toggleTranslation()">${showTranslation ? '🙈 Sembunyikan Terjemahan' : '👁 Lihat Terjemahan'}</button>
            <button class="btn btn-sm ${done ? 'btn-success' : 'btn-dark'}" onclick="HSKGo.modules.yuedu.toggleMaster('${y.id}')">${done ? '✓ Selesai' : 'Tandai Selesai'}</button>
          </div>
        </div>

        <div class="card stack-md">
          <div>
            <span class="badge badge-indigo">${y.type}</span>
            <h3 class="h3" style="margin-top:6px">${y.title}</h3>
          </div>
          <div class="stack-sm">
            ${y.paragraphs.map((p) => `
              <div class="card-soft row-between" style="align-items:flex-start; flex-wrap:nowrap">
                <div style="flex:1">
                  <p class="font-zh" style="font-size:18px; font-weight:700; margin:0; line-height:1.8">${p.zh}</p>
                  ${state.showPinyin ? `<p class="text-xs" style="margin:4px 0 0">${root.HSKGo.audio.colorizePinyin(p.pin)}</p>` : ''}
                  ${showTranslation ? `<p class="text-sm text-indigo" style="margin:8px 0 0; font-weight:600">${p.id}</p>` : ''}
                </div>
                <button class="btn-icon" onclick="HSKGo.audio.speak('${p.zh.replace(/'/g, "\\'")}')" title="Bacakan Paragraf">🔊</button>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="stack-md">
          <h4 class="h4">Pertanyaan Pemahaman</h4>
          ${y.questions.map((q, qIdx) => {
            const chosen = ansMap[qIdx];
            const answered = chosen !== undefined;
            return `
              <div class="card stack-sm">
                <p class="font-zh" style="font-weight:700; margin:0">${qIdx + 1}. ${q.q}</p>
                <div class="grid grid-2">
                  ${q.opts.map((opt, oIdx) => {
                    let cls = '';
                    if (answered) {
                      if (oIdx === q.ans) cls = 'correct';
                      else if (oIdx === chosen) cls = 'wrong';
                    }
                    return `
                      <button class="option-btn font-zh ${cls}" onclick="HSKGo.modules.yuedu.answerQuestion(${qIdx}, ${oIdx})">
                        <span class="option-num">${oIdx + 1}</span>
                        <span>${opt}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
                ${answered ? `
                  <div class="card-soft text-xs">
                    <strong class="${chosen === q.ans ? 'text-success' : 'text-accent'}">${chosen === q.ans ? '✓ Benar!' : '✗ Belum tepat.'}</strong>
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

  root.HSKGo.modules.yuedu = { selectPassage, backToList, toggleTranslation, answerQuestion, toggleMaster, render };
})(typeof window !== 'undefined' ? window : globalThis);
