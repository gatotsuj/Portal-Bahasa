(function (root) {
  'use strict';

  root.HSKGo = root.HSKGo || {};
  root.HSKGo.modules = root.HSKGo.modules || {};

  let search = '';
  let catFilter = 'Semua';
  let statusFilter = 'Semua';

  function filterGrammar(query, cat, status, masteredIds) {
    const q = String(query || '').trim().toLowerCase();
    const doneSet = new Set(masteredIds || []);
    return (root.HSKData.GRAMMAR_DATA || []).filter((g) => {
      const matchCat = cat === 'Semua' || g.cat === cat;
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
      return matchCat && matchStatus && matchQ;
    });
  }

  function renderListHtml() {
    const state = root.HSKGo.state;
    const filtered = filterGrammar(search, catFilter, statusFilter, state.masteredGrammar);
    if (!filtered.length) {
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
                  <span class="text-xxs text-accent" style="font-weight:800; text-transform:uppercase">#${idx + 1} • ${g.cat}</span>
                  <h3 class="h3 font-zh" style="margin-top:2px">${g.title}</h3>
                </div>
                <button class="btn btn-sm ${done ? 'btn-success' : 'btn-soft'}" onclick="HSKGo.modules.grammar.toggleMaster('${g.id}')">
                  ${done ? '✓ Sudah Paham' : 'Tandai Paham'}
                </button>
              </div>
              <div class="formula-box font-zh">Rumus: ${g.formula}</div>
              <p class="text-sm muted" style="margin:0">${g.desc}</p>
              <div class="stack-sm">
                ${g.ex.map((e) => `
                  <div class="card-soft row-between" style="flex-wrap:nowrap">
                    <div>
                      <div class="font-zh" style="font-weight:700">${e.zh}</div>
                      ${state.showPinyin ? `<div class="text-xs">${root.HSKGo.audio.colorizePinyin(e.pin)}</div>` : ''}
                      <div class="text-xs muted" style="margin-top:2px">${e.id}</div>
                    </div>
                    <button class="btn-icon" onclick="HSKGo.audio.speak('${e.zh.replace(/'/g, "\\'")}')" title="Putar Kalimat">🔊</button>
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

  function setSearch(val) { search = val; updateListOnly(); }
  function setCategory(c) { catFilter = c; if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab(); }
  function setStatus(st) { statusFilter = st; if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab(); }

  function toggleMaster(id) {
    const arr = root.HSKGo.state.masteredGrammar;
    const idx = arr.indexOf(id);
    if (idx > -1) arr.splice(idx, 1);
    else arr.push(id);
    if (root.HSKGo.saveState) root.HSKGo.saveState();
    updateListOnly();
  }

  function render(el) {
    const all = root.HSKData.GRAMMAR_DATA || [];
    const cats = ['Semua', ...new Set(all.map((g) => g.cat))];
    el.innerHTML = `
      <div class="stack-md">
        <div class="card card-sm stack-sm">
          <div class="row-between">
            <input type="text" class="input" style="flex:1; min-width:200px" value="${search.replace(/"/g, '&quot;')}" oninput="HSKGo.modules.grammar.setSearch(this.value)" placeholder="Cari pola Yufa, rumus, atau arti..." />
            <div class="row-wrap">
              ${['Semua', 'Belum Paham', 'Sudah Paham'].map((st) => `
                <button class="btn btn-sm ${statusFilter === st ? 'btn-dark' : 'btn-soft'}" onclick="HSKGo.modules.grammar.setStatus('${st}')">${st}</button>
              `).join('')}
            </div>
          </div>
          <div class="row-wrap">
            ${cats.map((c) => `
              <button class="btn btn-sm ${catFilter === c ? 'btn-accent-soft' : 'btn-soft'}" onclick="HSKGo.modules.grammar.setCategory('${c}')">${c}</button>
            `).join('')}
          </div>
        </div>
        <div id="grammar-list">${renderListHtml()}</div>
      </div>
    `;
  }

  root.HSKGo.modules.grammar = {
    filterGrammar,
    updateListOnly,
    setSearch,
    setCategory,
    setStatus,
    toggleMaster,
    render
  };
})(typeof window !== 'undefined' ? window : globalThis);
