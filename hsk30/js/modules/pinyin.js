(function (root) {
  'use strict';

  root.HSKGo = root.HSKGo || {};
  root.HSKGo.modules = root.HSKGo.modules || {};

  let subView = 'chart'; // 'chart' | 'drill'
  let selected = null;
  let drill = { score: 0, total: 0, current: null, answered: false, chosen: null };

  function ensureSelected() {
    if (!selected) {
      selected = (root.HSKData.PINYIN_INITIALS || [])[0] || { p: 'b', speak: '波', tip: '' };
    }
    return selected;
  }

  function selectPinyin(p, isInitial) {
    const list = isInitial ? root.HSKData.PINYIN_INITIALS : root.HSKData.PINYIN_FINALS;
    const found = (list || []).find((x) => x.p === p);
    if (!found) return;
    selected = found;
    if (root.HSKGo.audio) root.HSKGo.audio.speak(found.speak);
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function toggleMaster(p) {
    const arr = root.HSKGo.state.masteredPinyin;
    const idx = arr.indexOf(p);
    if (idx > -1) arr.splice(idx, 1);
    else arr.push(p);
    if (root.HSKGo.saveState) root.HSKGo.saveState();
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function startToneDrill() {
    subView = 'drill';
    drill.score = 0;
    drill.total = 0;
    nextToneDrill();
  }

  function nextToneDrill() {
    const pool = root.HSKData.TONE_DRILL_WORDS || [];
    drill.current = pool[Math.floor(Math.random() * pool.length)];
    drill.answered = false;
    drill.chosen = null;
    if (root.HSKGo.audio && drill.current) root.HSKGo.audio.speak(drill.current.zh);
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function answerToneDrill(toneNum) {
    if (drill.answered || !drill.current) return;
    drill.answered = true;
    drill.chosen = toneNum;
    drill.total += 1;
    if (toneNum === drill.current.tone) drill.score += 1;
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function setSubView(v) {
    subView = v;
    if (v === 'drill' && !drill.current) startToneDrill();
    else if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function render(el) {
    const state = root.HSKGo.state;
    const tones = root.HSKData.TONES_INFO || [];
    const initials = root.HSKData.PINYIN_INITIALS || [];
    const finals = root.HSKData.PINYIN_FINALS || [];
    const cur = ensureSelected();
    const done = state.masteredPinyin.includes(cur.p);

    el.innerHTML = `
      <div class="stack-md">
        <div class="card card-sm row-between">
          <div>
            <h3 class="h3">Pinyin &amp; 5 Nada Mandarin</h3>
            <p class="text-xs muted" style="margin:2px 0 0">Klik setiap konsonan awal (Shengmu), vokal akhir (Yunmu), atau latih pendengaran 4 nada utama.</p>
          </div>
          <div class="row-wrap">
            <button class="btn btn-sm ${subView === 'chart' ? 'btn-primary' : 'btn-soft'}" onclick="HSKGo.modules.pinyin.setSubView('chart')">📋 Tabel Pinyin</button>
            <button class="btn btn-sm ${subView === 'drill' ? 'btn-primary' : 'btn-soft'}" onclick="HSKGo.modules.pinyin.startToneDrill()">🎧 Latihan Tebak Nada</button>
          </div>
        </div>

        ${subView === 'chart' ? `
          <div class="grid grid-5">
            ${tones.map((t) => `
              <button class="card card-sm stack-sm" style="text-align:left" onclick="HSKGo.audio.speak('${t.exZh}')">
                <div class="row-between">
                  <span class="${t.cls}" style="font-size:16px">${t.mark}</span>
                  <span>🔊</span>
                </div>
                <strong class="text-xs">${t.name}</strong>
                <div class="font-zh text-sm">${t.exZh} <span class="${t.cls}">${t.exPin}</span> <span class="text-xs muted">(${t.exMean})</span></div>
                <p class="text-xxs muted" style="margin:0">${t.desc}</p>
              </button>
            `).join('')}
          </div>

          <div class="card stack-md">
            <div class="row-between">
              <div class="row">
                <div class="card-soft text-accent" style="min-width:64px; height:64px; display:flex; align-items:center; justify-content:center; font-size:28px; font-weight:800">${cur.p}</div>
                <div>
                  <div class="text-sm" style="font-weight:800">Tips Pengucapan "${cur.p}"</div>
                  <p class="text-xs muted" style="margin:4px 0 0">${cur.tip}</p>
                </div>
              </div>
              <div class="row-wrap">
                <button class="btn btn-sm btn-accent-soft" onclick="HSKGo.audio.speak('${cur.speak}')">🔊 Dengarkan</button>
                <button class="btn btn-sm ${done ? 'btn-success' : 'btn-dark'}" onclick="HSKGo.modules.pinyin.toggleMaster('${cur.p}')">${done ? '✓ Hafal' : 'Tandai Hafal'}</button>
              </div>
            </div>
          </div>

          <div class="grid grid-2">
            <div class="card stack-sm">
              <h4 class="h4">Shengmu — Konsonan Awal (${initials.length})</h4>
              <div class="grid grid-pinyin" style="gap:8px">
                ${initials.map((item) => {
                  const isAct = cur.p === item.p;
                  const isDone = state.masteredPinyin.includes(item.p);
                  return `
                    <button class="card card-sm ${isDone ? 'card-done' : ''}" style="position:relative; padding:10px 4px; text-align:center; ${isAct ? 'border-color:var(--accent); background:var(--accent-soft)' : ''}" onclick="HSKGo.modules.pinyin.selectPinyin('${item.p}', true)">
                      ${isDone ? '<span class="dot-done"></span>' : ''}
                      <strong style="font-size:15px">${item.p}</strong>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="card stack-sm">
              <h4 class="h4">Yunmu — Vokal Akhir (${finals.length})</h4>
              <div class="grid grid-pinyin" style="gap:8px">
                ${finals.map((item) => {
                  const isAct = cur.p === item.p;
                  const isDone = state.masteredPinyin.includes(item.p);
                  return `
                    <button class="card card-sm ${isDone ? 'card-done' : ''}" style="position:relative; padding:10px 4px; text-align:center; ${isAct ? 'border-color:var(--accent); background:var(--accent-soft)' : ''}" onclick="HSKGo.modules.pinyin.selectPinyin('${item.p}', false)">
                      ${isDone ? '<span class="dot-done"></span>' : ''}
                      <strong style="font-size:15px">${item.p}</strong>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        ` : `
          <div class="card stack-md" style="max-width:480px; margin:0 auto; text-align:center">
            <div class="row-between">
              <span class="badge badge-indigo">Tebak Nada (Tone Drill)</span>
              <span class="badge badge-success">Skor: ${drill.score}/${drill.total}</span>
            </div>

            <div class="card-soft stack-sm" style="padding:24px">
              <div class="font-zh" style="font-size:64px; font-weight:800; line-height:1.1">${drill.current.zh}</div>
              ${drill.answered ? `
                <div style="font-size:20px">${root.HSKGo.audio.colorizePinyin(drill.current.pin)} <span class="text-sm muted">(${drill.current.mean})</span></div>
              ` : `
                <div class="text-xs muted">Dengarkan audio lalu pilih nada 1, 2, 3, atau 4</div>
              `}
              <div>
                <button class="btn btn-sm btn-primary" onclick="HSKGo.audio.speak('${drill.current.zh}')">🔊 Putar Ulang Audio</button>
              </div>
            </div>

            <div class="grid grid-2" style="grid-template-columns:repeat(2,1fr)">
              ${[
                { n: 1, label: 'Nada 1 (ā)', cls: 'tone-1' },
                { n: 2, label: 'Nada 2 (á)', cls: 'tone-2' },
                { n: 3, label: 'Nada 3 (ǎ)', cls: 'tone-3' },
                { n: 4, label: 'Nada 4 (à)', cls: 'tone-4' }
              ].map((t) => {
                let cls = '';
                if (drill.answered) {
                  if (t.n === drill.current.tone) cls = 'correct';
                  else if (t.n === drill.chosen) cls = 'wrong';
                }
                return `
                  <button class="option-btn ${cls}" style="justify-content:center" ${drill.answered ? 'disabled' : ''} onclick="HSKGo.modules.pinyin.answerToneDrill(${t.n})">
                    <span class="${t.cls}">${t.label}</span>
                  </button>
                `;
              }).join('')}
            </div>

            ${drill.answered ? `
              <button class="btn btn-primary btn-block" onclick="HSKGo.modules.pinyin.nextToneDrill()">Soal Berikutnya →</button>
            ` : ''}
          </div>
        `}
      </div>
    `;
  }

  root.HSKGo.modules.pinyin = {
    selectPinyin,
    toggleMaster,
    startToneDrill,
    nextToneDrill,
    answerToneDrill,
    setSubView,
    render
  };
})(typeof window !== 'undefined' ? window : globalThis);
