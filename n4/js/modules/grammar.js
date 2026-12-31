(function (root) {
  'use strict';
  root.N4Go = root.N4Go || {};
  root.N4Go.modules = root.N4Go.modules || {};

  let subTab = 'patterns'; // 'patterns' | 'conjugation'
  let searchQuery = '';
  let catFilter = 'Semua';
  let drill = { item: null, answered: false, chosen: '', score: 0, total: 0 };

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function escapeJs(s) {
    return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  }

  function getFiltered() {
    const q = searchQuery.trim().toLowerCase();
    return root.N4Data.GRAMMAR_DATA.filter((g) => {
      if (catFilter !== 'Semua' && g.cat !== catFilter) return false;
      if (q) {
        const hay = `${g.pattern} ${g.reading} ${g.meaning} ${g.cat} ${g.formula} ${g.desc}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderCards(list) {
    const mastered = new Set(root.N4Go.state.masteredGrammar);
    if (!list.length) return `<div class="card" style="text-align:center; padding:28px"><p class="muted" style="margin:0">Tidak ada pola tata bahasa yang cocok.</p></div>`;

    return list.map((g) => {
      const done = mastered.has(g.id);
      return `
        <div class="card stack-sm ${done ? 'card-done' : ''}">
          <div class="row-between">
            <div>
              <span class="badge badge-accent">${escapeHtml(g.cat)}</span>
              <h3 class="h3 font-jp" style="margin-top:6px">${escapeHtml(g.pattern)} — <span style="font-weight:700">${escapeHtml(g.meaning)}</span></h3>
            </div>
            <button class="btn btn-sm ${done ? 'btn-success' : 'btn-outline'}" onclick="N4Go.modules.grammar.toggleMastered('${g.id}')">
              ${done ? '✓ Paham' : 'Tandai Paham'}
            </button>
          </div>
          <div class="formula-box font-jp">${escapeHtml(g.formula)}</div>
          <p class="text-sm muted" style="margin:0">${escapeHtml(g.desc)}</p>
          <div class="card-soft row-between">
            <div>
              <div class="font-jp text-sm" style="font-weight:700">${escapeHtml(g.example)}</div>
              <div class="text-xs muted">${escapeHtml(g.exampleId)}</div>
            </div>
            <button class="btn-icon" onclick="N4Go.audio.speak('${escapeJs(g.example)}')">🔊</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function updateListDom() {
    const list = getFiltered();
    const countEl = root.document.getElementById('grammar-count');
    if (countEl) countEl.textContent = `${list.length} pola Bunpou ditampilkan`;
    const listEl = root.document.getElementById('grammar-list');
    if (listEl) listEl.innerHTML = renderCards(list);
  }

  function nextDrillItem() {
    const pool = root.N4Data.CONJUGATION_DRILL;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    drill = {
      item: { ...picked, opts: picked.opts.slice().sort(() => Math.random() - 0.5) },
      answered: false,
      chosen: '',
      score: drill.score,
      total: drill.total,
    };
  }

  function answerDrill(choice) {
    if (drill.answered || !drill.item) return;
    drill.answered = true;
    drill.chosen = choice;
    drill.total += 1;
    if (choice === drill.item.answer) drill.score += 1;
    root.N4Go.renderCurrentTab();
  }

  function nextDrillBtn() {
    nextDrillItem();
    root.N4Go.renderCurrentTab();
  }

  function renderConjugation() {
    if (!drill.item) nextDrillItem();
    const d = drill;
    return `
      <div class="card card-accent stack-md" style="max-width:680px; margin:0 auto; width:100%">
        <div class="row-between">
          <div>
            <span class="badge badge-accent">Target: ${escapeHtml(d.item.target)}</span>
            <h3 class="h2 font-jp" style="margin-top:6px">${escapeHtml(d.item.dict)} <span class="text-sm muted">(${escapeHtml(d.item.meaning)})</span></h3>
          </div>
          <span class="badge">Skor: ${d.score}/${d.total}</span>
        </div>

        <div class="grid grid-2">
          ${d.item.opts.map((opt, idx) => {
            let cls = 'option-btn font-jp';
            if (d.answered) {
              if (opt === d.item.answer) cls += ' correct';
              else if (opt === d.chosen) cls += ' wrong';
            }
            return `
              <button class="${cls}" ${d.answered ? 'disabled' : ''} onclick="N4Go.modules.grammar.answerDrill('${escapeJs(opt)}')">
                <span class="option-num">${String.fromCharCode(65 + idx)}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${d.answered ? `
          <div class="row-between card-soft">
            <div class="text-sm">Jawaban benar: <strong class="font-jp text-success">${escapeHtml(d.item.answer)}</strong></div>
            <div class="row">
              <button class="btn btn-sm btn-outline" onclick="N4Go.audio.speak('${escapeJs(d.item.answer)}')">🔊 Dengarkan</button>
              <button class="btn btn-sm btn-primary" onclick="N4Go.modules.grammar.nextDrillBtn()">Soal Berikutnya →</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function setSubTab(t) { subTab = t === 'conjugation' ? 'conjugation' : 'patterns'; root.N4Go.renderCurrentTab(); }
  function setSearch(val) { searchQuery = String(val || ''); updateListDom(); }
  function setCat(cat) { catFilter = cat; root.N4Go.renderCurrentTab(); }
  function toggleMastered(id) {
    const list = root.N4Go.state.masteredGrammar;
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(id);
    root.N4Go.storage.saveState(root.N4Go.state);
    updateListDom();
  }

  function render() {
    const all = root.N4Data.GRAMMAR_DATA;
    const done = root.N4Go.state.masteredGrammar.length;
    const cats = ['Semua', ...Array.from(new Set(all.map((g) => g.cat)))];
    const filtered = getFiltered();

    return `
      <div class="stack-lg">
        <div class="row-between">
          <div>
            <h2 class="h2">Bunpou / Tata Bahasa N4 (${done}/${all.length})</h2>
            <p class="text-sm muted" style="margin:2px 0 0">${all.length} pola Bunpou baru N4 + Latihan Konjugasi Potensial, Pasif, Kausatif, Kondisional &amp; Volitional.</p>
          </div>
          <div class="row-wrap">
            <button class="btn btn-sm ${subTab === 'patterns' ? 'btn-primary' : 'btn-soft'}" onclick="N4Go.modules.grammar.setSubTab('patterns')">📘 Pola Bunpou (${all.length})</button>
            <button class="btn btn-sm ${subTab === 'conjugation' ? 'btn-primary' : 'btn-soft'}" onclick="N4Go.modules.grammar.setSubTab('conjugation')">⚡ Drill Konjugasi (${root.N4Data.CONJUGATION_DRILL.length})</button>
          </div>
        </div>

        ${subTab === 'patterns' ? `
          <div class="card card-sm stack-sm">
            <div class="grid grid-2">
              <input type="search" class="input" value="${escapeHtml(searchQuery)}" placeholder="Cari pola Bunpou (misal: おかげで, ように, られる, 敬語)..." oninput="N4Go.modules.grammar.setSearch(this.value)" />
              <select class="select" onchange="N4Go.modules.grammar.setCat(this.value)">
                ${cats.map((c) => `<option value="${escapeHtml(c)}" ${catFilter === c ? 'selected' : ''}>Kategori: ${escapeHtml(c)}</option>`).join('')}
              </select>
            </div>
            <div id="grammar-count" class="text-xs muted">${filtered.length} pola Bunpou ditampilkan</div>
          </div>
          <div id="grammar-list" class="stack-md">${renderCards(filtered)}</div>
        ` : renderConjugation()}
      </div>
    `;
  }

  root.N4Go.modules.grammar = {
    render, setSubTab, setSearch, setCat, toggleMastered, answerDrill, nextDrillBtn,
  };
})(typeof window !== 'undefined' ? window : globalThis);
