(function (root) {
  'use strict';
  root.EngGo = root.EngGo || {};
  root.EngGo.modules = root.EngGo.modules || {};

  let subTab = 'patterns'; // 'patterns' | 'irregulars'
  let searchQuery = '';
  let catFilter = 'Semua';
  let drillState = { item: null, askForm: 'v2', options: [], answered: false, chosen: '', score: 0, total: 0 };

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

  function getFilteredPatterns() {
    const q = searchQuery.trim().toLowerCase();
    return root.EngData.GRAMMAR_DATA.filter((g) => {
      if (catFilter !== 'Semua' && g.cat !== catFilter) return false;
      if (q) {
        const hay = `${g.title} ${g.cat} ${g.level} ${g.formula} ${g.desc}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderPatternCards(list) {
    const mastered = new Set(root.EngGo.state.masteredGrammar);
    if (!list.length) {
      return `<div class="card" style="text-align:center; padding:28px"><p class="muted" style="margin:0">Tidak ada pola grammar yang cocok.</p></div>`;
    }

    return list.map((g) => {
      const done = mastered.has(g.id);
      return `
        <div class="card stack-md ${done ? 'card-done' : ''}">
          <div class="row-between">
            <div>
              <div class="row-wrap">
                <span class="badge badge-indigo">${escapeHtml(g.level)}</span>
                <span class="badge">${escapeHtml(g.cat)}</span>
              </div>
              <h3 class="h3" style="margin-top:6px">${escapeHtml(g.title)}</h3>
            </div>
            <button class="btn btn-sm ${done ? 'btn-success' : 'btn-outline'}" onclick="EngGo.modules.grammar.toggleMastered('${g.id}')">
              ${done ? '✓ Paham' : 'Tandai Paham'}
            </button>
          </div>

          <div class="formula-box font-mono">${escapeHtml(g.formula)}</div>
          <p class="text-sm muted" style="margin:0">${escapeHtml(g.desc)}</p>

          ${g.mistake ? `
            <div class="mistake-box stack-sm">
              <div style="font-weight:800; color:var(--rose)">⚠ Kesalahan Umum (Common Mistake)</div>
              <div><span style="text-decoration:line-through; color:var(--rose)">${escapeHtml(g.mistake.wrong)}</span> → <strong class="text-success">${escapeHtml(g.mistake.right)}</strong></div>
              <div class="muted">${escapeHtml(g.mistake.why)}</div>
            </div>
          ` : ''}

          <div class="stack-sm">
            ${g.examples.map((ex) => `
              <div class="card-soft row-between">
                <div>
                  <div class="text-sm" style="font-weight:700">${escapeHtml(ex.en)}</div>
                  <div class="text-xs muted">${escapeHtml(ex.id)}</div>
                </div>
                <button class="btn-icon" title="Dengarkan" onclick="EngGo.audio.speak('${escapeJs(ex.en)}')">🔊</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  function updatePatternListDom() {
    const list = getFilteredPatterns();
    const countEl = root.document.getElementById('grammar-count');
    if (countEl) countEl.textContent = `${list.length} pola grammar ditampilkan`;
    const el = root.document.getElementById('grammar-list');
    if (el) el.innerHTML = renderPatternCards(list);
  }

  function nextIrregularDrill() {
    const verbs = root.EngData.IRREGULAR_VERBS;
    const item = verbs[Math.floor(Math.random() * verbs.length)];
    const askForm = Math.random() < 0.5 ? 'v2' : 'v3';
    const correct = item[askForm];
    const pool = new Set([correct]);
    while (pool.size < 4) {
      const rand = verbs[Math.floor(Math.random() * verbs.length)];
      pool.add(rand[askForm]);
    }
    const options = Array.from(pool).sort(() => Math.random() - 0.5);
    drillState = {
      item,
      askForm,
      options,
      answered: false,
      chosen: '',
      score: drillState.score,
      total: drillState.total,
    };
  }

  function answerIrregular(choice) {
    if (drillState.answered || !drillState.item) return;
    drillState.answered = true;
    drillState.chosen = choice;
    drillState.total += 1;
    if (choice === drillState.item[drillState.askForm]) {
      drillState.score += 1;
    }
    root.EngGo.renderCurrentTab();
  }

  function nextDrillBtn() {
    nextIrregularDrill();
    root.EngGo.renderCurrentTab();
  }

  function renderIrregulars() {
    if (!drillState.item) nextIrregularDrill();
    const d = drillState;
    const correct = d.item[d.askForm];
    const verbs = root.EngData.IRREGULAR_VERBS;

    return `
      <div class="stack-lg">
        <div class="card card-accent stack-md">
          <div class="row-between">
            <div>
              <span class="badge badge-indigo">Latihan Cepat V1 → V2 → V3</span>
              <h3 class="h3" style="margin-top:6px">
                Apa bentuk <strong>${d.askForm.toUpperCase()}</strong> dari kata kerja <span class="text-accent">"${escapeHtml(d.item.v1)}"</span> (${escapeHtml(d.item.meaning)})?
              </h3>
            </div>
            <span class="badge badge-accent">Skor: ${d.score}/${d.total}</span>
          </div>

          <div class="grid grid-2">
            ${d.options.map((opt, idx) => {
              let cls = 'option-btn';
              if (d.answered) {
                if (opt === correct) cls += ' correct';
                else if (opt === d.chosen) cls += ' wrong';
              }
              return `
                <button class="${cls}" ${d.answered ? 'disabled' : ''} onclick="EngGo.modules.grammar.answerIrregular('${escapeJs(opt)}')">
                  <span class="option-num">${String.fromCharCode(65 + idx)}</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `;
            }).join('')}
          </div>

          ${d.answered ? `
            <div class="row-between card-soft">
              <div class="text-sm">
                <strong>${escapeHtml(d.item.v1)} → ${escapeHtml(d.item.v2)} → ${escapeHtml(d.item.v3)}</strong> (${escapeHtml(d.item.meaning)})
              </div>
              <div class="row-wrap">
                <button class="btn btn-sm btn-outline" onclick="EngGo.audio.speak('${escapeJs(d.item.v1)}, ${escapeJs(d.item.v2)}, ${escapeJs(d.item.v3)}')">🔊 Dengarkan</button>
                <button class="btn btn-sm btn-primary" onclick="EngGo.modules.grammar.nextDrillBtn()">Soal Berikutnya →</button>
              </div>
            </div>
          ` : ''}
        </div>

        <div class="card stack-sm">
          <h3 class="h3">Daftar ${verbs.length} Irregular Verbs Wajib (CEFR A1–A2)</h3>
          <div class="table-wrap">
            <table class="verb-table">
              <thead>
                <tr>
                  <th>V1 (Base)</th>
                  <th>V2 (Past Simple)</th>
                  <th>V3 (Past Participle)</th>
                  <th>Arti</th>
                  <th>Audio</th>
                </tr>
              </thead>
              <tbody>
                ${verbs.map((v) => `
                  <tr>
                    <td><strong>${escapeHtml(v.v1)}</strong></td>
                    <td>${escapeHtml(v.v2)}</td>
                    <td>${escapeHtml(v.v3)}</td>
                    <td class="muted">${escapeHtml(v.meaning)}</td>
                    <td><button class="btn btn-sm btn-soft" onclick="EngGo.audio.speak('${escapeJs(v.v1)}, ${escapeJs(v.v2)}, ${escapeJs(v.v3)}')">🔊</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function setSubTab(tab) {
    subTab = tab === 'irregulars' ? 'irregulars' : 'patterns';
    root.EngGo.renderCurrentTab();
  }

  function setSearch(val) {
    searchQuery = String(val || '');
    updatePatternListDom();
  }

  function setCat(cat) {
    catFilter = cat;
    root.EngGo.renderCurrentTab();
  }

  function toggleMastered(id) {
    const list = root.EngGo.state.masteredGrammar;
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(id);
    root.EngGo.storage.saveState(root.EngGo.state);
    updatePatternListDom();
  }

  function render() {
    const all = root.EngData.GRAMMAR_DATA;
    const done = root.EngGo.state.masteredGrammar.length;
    const cats = ['Semua', ...Array.from(new Set(all.map((g) => g.cat)))];
    const filtered = getFilteredPatterns();

    return `
      <div class="stack-lg">
        <div class="row-between">
          <div>
            <h2 class="h2">Grammar &amp; Irregular Verbs (${done}/${all.length})</h2>
            <p class="text-sm muted" style="margin:2px 0 0">${all.length} pola grammar CEFR A1–A2 lengkap dengan Common Mistakes + drill ${root.EngData.IRREGULAR_VERBS.length} Irregular Verbs.</p>
          </div>
          <div class="row-wrap">
            <button class="btn btn-sm ${subTab === 'patterns' ? 'btn-primary' : 'btn-soft'}" onclick="EngGo.modules.grammar.setSubTab('patterns')">📘 Pola Grammar (${all.length})</button>
            <button class="btn btn-sm ${subTab === 'irregulars' ? 'btn-primary' : 'btn-soft'}" onclick="EngGo.modules.grammar.setSubTab('irregulars')">⚡ Irregular Verbs (${root.EngData.IRREGULAR_VERBS.length})</button>
          </div>
        </div>

        ${subTab === 'patterns' ? `
          <div class="card card-sm stack-sm">
            <div class="grid grid-2">
              <input type="search" class="input" value="${escapeHtml(searchQuery)}" placeholder="Cari pola grammar (misal: Present Perfect, Conditional, Modal)..." oninput="EngGo.modules.grammar.setSearch(this.value)" />
              <select class="select" onchange="EngGo.modules.grammar.setCat(this.value)">
                ${cats.map((c) => `<option value="${escapeHtml(c)}" ${catFilter === c ? 'selected' : ''}>Kategori: ${escapeHtml(c)}</option>`).join('')}
              </select>
            </div>
            <div id="grammar-count" class="text-xs muted">${filtered.length} pola grammar ditampilkan</div>
          </div>
          <div id="grammar-list" class="stack-md">${renderPatternCards(filtered)}</div>
        ` : renderIrregulars()}
      </div>
    `;
  }

  root.EngGo.modules.grammar = {
    render,
    setSubTab,
    setSearch,
    setCat,
    toggleMastered,
    answerIrregular,
    nextDrillBtn,
  };
})(typeof window !== 'undefined' ? window : globalThis);
