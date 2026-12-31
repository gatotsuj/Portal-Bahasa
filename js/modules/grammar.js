(function (root) {
  'use strict';

  root.N5Go = root.N5Go || {};
  root.N5Go.modules = root.N5Go.modules || {};

  let search = '';
  let levelFilter = 'Semua';
  let statusFilter = 'Semua';
  let subMode = 'list'; // 'list' | 'conjugation'

  const FORM_LABELS = {
    masu: 'Bentuk ます (Sopan)',
    te: 'Bentuk て (Te-form)',
    nai: 'Bentuk ない (Negatif biasa)',
    ta: 'Bentuk た (Lampau biasa)'
  };

  let conj = { score: 0, total: 0, item: null, targetForm: 'te', options: [], answered: false, chosen: null };

  function filterGrammar(query, level, status, masteredIds) {
    const q = String(query || '').trim().toLowerCase();
    const doneSet = new Set(masteredIds || []);
    return (root.N5Data.GRAMMAR_DATA || []).filter((g) => {
      const matchLevel = level === 'Semua' || g.level === level;
      const isDone = doneSet.has(g.id);
      const matchStatus =
        status === 'Semua' ||
        (status === 'Sudah Paham' && isDone) ||
        (status === 'Belum Paham' && !isDone);
      const matchQ =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.formula.toLowerCase().includes(q) ||
        g.desc.toLowerCase().includes(q);
      return matchLevel && matchStatus && matchQ;
    });
  }

  function renderListHtml() {
    const state = root.N5Go.state;
    const filtered = filterGrammar(search, levelFilter, statusFilter, state.masteredGrammar);
    if (filtered.length === 0) {
      return '<div class="card muted" style="text-align:center; padding:36px">Pola tata bahasa tidak ditemukan.</div>';
    }
    return `
      <div class="stack-md">
        ${filtered.map((g, idx) => {
          const done = state.masteredGrammar.includes(g.id);
          return `
            <div class="card ${done ? 'card-done' : ''} stack-sm">
              <div class="row-between">
                <div>
                  <span class="text-xxs text-accent" style="font-weight:800; text-transform:uppercase">#${idx + 1} • ${g.level}</span>
                  <h3 class="h3 font-jp" style="margin-top:2px">${g.title}</h3>
                </div>
                <button class="btn btn-sm ${done ? 'btn-success' : 'btn-soft'}" onclick="N5Go.modules.grammar.toggleMaster('${g.id}')">
                  ${done ? '✓ Sudah Paham' : 'Tandai Paham'}
                </button>
              </div>
              <div class="formula-box font-jp">Rumus: ${g.formula}</div>
              <p class="text-sm muted" style="margin:0">${g.desc}</p>
              <div class="stack-sm">
                ${g.examples.map((ex) => `
                  <div class="card-soft row-between" style="flex-wrap:nowrap">
                    <div>
                      <div class="font-jp" style="font-weight:700">${ex.jp}</div>
                      ${state.showReading ? `<div class="text-xs muted font-jp">${ex.furi} • ${ex.roma}</div>` : ''}
                      <div class="text-xs" style="margin-top:3px">${ex.id}</div>
                    </div>
                    <button class="btn-icon" onclick="N5Go.audio.speak('${ex.jp}')" title="Putar Kalimat">🔊</button>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function updateListOnly() {
    const el = document.getElementById('grammar-list');
    if (el) el.innerHTML = renderListHtml();
  }

  function setSearch(val) {
    search = val;
    updateListOnly();
  }

  function setLevel(lv) {
    levelFilter = lv;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function setStatus(st) {
    statusFilter = st;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function setSubMode(m) {
    subMode = m;
    if (m === 'conjugation' && !conj.item) startConjugationDrill();
    else if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function toggleMaster(id) {
    const arr = root.N5Go.state.masteredGrammar;
    const idx = arr.indexOf(id);
    if (idx > -1) arr.splice(idx, 1);
    else arr.push(id);
    if (root.N5Go.saveState) root.N5Go.saveState();
    updateListOnly();
  }

  function startConjugationDrill() {
    subMode = 'conjugation';
    conj.score = 0;
    conj.total = 0;
    nextConjugation();
  }

  function nextConjugation() {
    const pool = root.N5Data.CONJUGATION_DATA || [];
    const formKeys = ['masu', 'te', 'nai', 'ta'];
    const item = pool[Math.floor(Math.random() * pool.length)];
    const targetForm = formKeys[Math.floor(Math.random() * formKeys.length)];
    const correct = item.forms[targetForm];

    // Distractors: other forms of same verb + same form of other verbs
    const distractors = new Set([correct]);
    for (const k of formKeys) {
      if (item.forms[k] !== correct && distractors.size < 3) distractors.add(item.forms[k]);
    }
    while (distractors.size < 4) {
      const rand = pool[Math.floor(Math.random() * pool.length)];
      distractors.add(rand.forms[targetForm]);
    }

    conj.item = item;
    conj.targetForm = targetForm;
    conj.options = [...distractors].sort(() => Math.random() - 0.5);
    conj.answered = false;
    conj.chosen = null;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function checkConjugation(choice) {
    if (conj.answered) return;
    conj.answered = true;
    conj.chosen = choice;
    conj.total += 1;
    const correct = conj.item.forms[conj.targetForm];
    if (choice === correct) {
      conj.score += 1;
      if (root.N5Go.audio) root.N5Go.audio.speak(correct);
    }
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function render(el) {
    const all = root.N5Data.GRAMMAR_DATA || [];
    const levels = ['Semua', ...new Set(all.map((g) => g.level))];

    if (subMode === 'conjugation' && conj.item) {
      const correct = conj.item.forms[conj.targetForm];
      el.innerHTML = `
        <div class="stack-md">
          <div class="row-between">
            <button class="btn btn-sm btn-outline" onclick="N5Go.modules.grammar.setSubMode('list')">← Kembali ke Daftar Bunpou</button>
            <span class="badge badge-success">Skor: ${conj.score}/${conj.total}</span>
          </div>

          <div class="card stack-md" style="max-width:500px; margin:0 auto; text-align:center">
            <span class="badge badge-indigo" style="margin:0 auto">${conj.item.group}</span>
            <div>
              <div class="font-jp" style="font-size:40px; font-weight:800">${conj.item.dict}</div>
              <div class="text-sm muted font-jp">${conj.item.furi} — <strong>${conj.item.mean}</strong></div>
            </div>

            <div class="formula-box">Ubah ke: ${FORM_LABELS[conj.targetForm]}</div>

            <div class="grid grid-2" style="grid-template-columns:repeat(2,1fr)">
              ${conj.options.map((opt) => {
                let cls = '';
                if (conj.answered) {
                  if (opt === correct) cls = 'correct';
                  else if (opt === conj.chosen) cls = 'wrong';
                }
                return `
                  <button class="option-btn font-jp ${cls}" style="justify-content:center; font-size:17px" ${conj.answered ? 'disabled' : ''} onclick="N5Go.modules.grammar.checkConjugation('${opt}')">
                    ${opt}
                  </button>
                `;
              }).join('')}
            </div>

            ${conj.answered ? `
              <div class="card-soft text-xs" style="text-align:left">
                <strong>Ringkasan ${conj.item.dict}:</strong>
                ます: <span class="font-jp">${conj.item.forms.masu}</span> •
                て: <span class="font-jp">${conj.item.forms.te}</span> •
                ない: <span class="font-jp">${conj.item.forms.nai}</span> •
                た: <span class="font-jp">${conj.item.forms.ta}</span>
              </div>
              <button class="btn btn-primary btn-block" onclick="N5Go.modules.grammar.nextConjugation()">Kata Kerja Berikutnya →</button>
            ` : ''}
          </div>
        </div>
      `;
      return;
    }

    el.innerHTML = `
      <div class="stack-md">
        <div class="card card-sm stack-sm">
          <div class="row-between">
            <input type="text" class="input" style="flex:1; min-width:200px" value="${search.replace(/"/g, '&quot;')}" oninput="N5Go.modules.grammar.setSearch(this.value)" placeholder="Cari pola tata bahasa, rumus, atau arti..." />
            <div class="row-wrap">
              ${['Semua', 'Belum Paham', 'Sudah Paham'].map((st) => `
                <button class="btn btn-sm ${statusFilter === st ? 'btn-dark' : 'btn-soft'}" onclick="N5Go.modules.grammar.setStatus('${st}')">${st}</button>
              `).join('')}
              <button class="btn btn-sm btn-primary" onclick="N5Go.modules.grammar.startConjugationDrill()">⚡ Latihan Konjugasi</button>
            </div>
          </div>
          <div class="row-wrap">
            ${levels.map((lv) => `
              <button class="btn btn-sm ${levelFilter === lv ? 'btn-accent-soft' : 'btn-soft'}" onclick="N5Go.modules.grammar.setLevel('${lv}')">${lv}</button>
            `).join('')}
          </div>
        </div>

        <div id="grammar-list">${renderListHtml()}</div>
      </div>
    `;
  }

  root.N5Go.modules.grammar = {
    filterGrammar,
    updateListOnly,
    setSearch,
    setLevel,
    setStatus,
    setSubMode,
    toggleMaster,
    startConjugationDrill,
    nextConjugation,
    checkConjugation,
    render
  };
})(typeof window !== 'undefined' ? window : globalThis);
