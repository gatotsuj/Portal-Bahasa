(function (root) {
  'use strict';
  root.EngGo = root.EngGo || {};
  root.EngGo.modules = root.EngGo.modules || {};

  let subTab = 'chart'; // 'chart' | 'pairs'
  let catFilter = 'Semua';
  let selectedId = 'ipa1';
  let drill = { score: 0, total: 0, pair: null, target: 'a', answered: false, chosen: null };

  function nextPair() {
    const pairs = root.EngData.MINIMAL_PAIRS;
    const picked = pairs[Math.floor(Math.random() * pairs.length)];
    drill = {
      score: drill.score,
      total: drill.total,
      pair: picked,
      target: Math.random() < 0.5 ? 'a' : 'b',
      answered: false,
      chosen: null,
    };
  }

  function setSubTab(tab) {
    subTab = tab;
    if (tab === 'pairs' && !drill.pair) nextPair();
    root.EngGo.renderCurrentTab();
  }

  function setCat(cat) {
    catFilter = cat;
    root.EngGo.renderCurrentTab();
  }

  function selectSymbol(id) {
    selectedId = id;
    const item = root.EngData.IPA_DATA.find((x) => x.id === id);
    if (item) root.EngGo.audio.speak(item.word);
    root.EngGo.renderCurrentTab();
  }

  function toggleMastered(id) {
    const list = root.EngGo.state.masteredIPA;
    const idx = list.indexOf(id);
    if (idx >= 0) {
      list.splice(idx, 1);
      root.EngGo.showToast('Tanda hafal IPA dilepas');
    } else {
      list.push(id);
      root.EngGo.showToast('Simbol IPA ditandai dikuasai ✓');
    }
    root.EngGo.storage.saveState(root.EngGo.state);
    root.EngGo.renderCurrentTab();
  }

  function playDrillAudio() {
    if (!drill.pair) nextPair();
    const word = drill.target === 'a' ? drill.pair.a : drill.pair.b;
    root.EngGo.audio.speak(word);
  }

  function answerDrill(choice) {
    if (drill.answered || !drill.pair) return;
    drill.answered = true;
    drill.chosen = choice;
    drill.total += 1;
    if (choice === drill.target) drill.score += 1;
    root.EngGo.renderCurrentTab();
  }

  function nextDrill() {
    nextPair();
    root.EngGo.renderCurrentTab();
    playDrillAudio();
  }

  function renderChart() {
    const items = root.EngData.IPA_DATA;
    const mastered = new Set(root.EngGo.state.masteredIPA);
    const cats = ['Semua', ...Array.from(new Set(items.map((x) => x.cat)))];
    const filtered = catFilter === 'Semua' ? items : items.filter((x) => x.cat === catFilter);
    const selected = items.find((x) => x.id === selectedId) || items[0];
    const isDone = mastered.has(selected.id);

    return `
      <div class="stack-md">
        <div class="row-wrap">
          ${cats.map((c) => `
            <button class="btn btn-sm ${catFilter === c ? 'btn-primary' : 'btn-soft'}" onclick="EngGo.modules.ipa.setCat('${c}')">${c}</button>
          `).join('')}
        </div>

        <div class="card card-accent stack-md">
          <div class="row-between">
            <div class="row" style="gap:14px">
              <div style="width:64px; height:64px; border-radius:16px; background:var(--accent-soft); color:var(--accent); display:flex; align-items:center; justify-content:center; font-size:26px; font-weight:900" class="font-mono">${selected.sym}</div>
              <div>
                <span class="badge">${selected.cat}</span>
                <h3 class="h2" style="margin-top:4px">${selected.word} <span class="font-mono text-sm muted">${selected.ipa}</span></h3>
                <div class="text-sm muted">Arti: <strong>${selected.mean}</strong></div>
              </div>
            </div>
            <div class="row-wrap">
              <button class="btn btn-primary" onclick="EngGo.audio.speak('${selected.word}')">🔊 Dengarkan (${root.EngGo.audio.getAccent()})</button>
              <button class="btn ${isDone ? 'btn-success' : 'btn-outline'}" onclick="EngGo.modules.ipa.toggleMastered('${selected.id}')">
                ${isDone ? '✓ Dikuasai' : 'Tandai Kuasai'}
              </button>
            </div>
          </div>

          <div class="grid grid-2">
            <div class="card-soft">
              <div class="text-xs muted" style="font-weight:700">Panduan Bunyi (Bahasa Indonesia)</div>
              <div class="text-sm" style="margin-top:4px; font-weight:600">${selected.idGuide}</div>
            </div>
            <div class="card-soft">
              <div class="text-xs muted" style="font-weight:700">Tips Posisi Mulut &amp; Lidah</div>
              <div class="text-sm" style="margin-top:4px">${selected.tip}</div>
            </div>
          </div>
        </div>

        <div class="grid grid-4">
          ${filtered.map((item) => {
            const done = mastered.has(item.id);
            const active = item.id === selected.id;
            return `
              <button class="card card-sm ${done ? 'card-done' : ''} ${active ? 'card-accent' : ''}" style="text-align:left; position:relative" onclick="EngGo.modules.ipa.selectSymbol('${item.id}')">
                <div class="row-between">
                  <span class="font-mono" style="font-size:20px; font-weight:800; color:var(--accent)">${item.sym}</span>
                  ${done ? '<span class="badge badge-success">✓</span>' : ''}
                </div>
                <div style="font-weight:800; margin-top:6px">${item.word}</div>
                <div class="text-xs muted">${item.mean}</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderPairs() {
    if (!drill.pair) nextPair();
    const p = drill.pair;
    const acc = drill.total ? Math.round((drill.score / drill.total) * 100) : 0;

    function btnClass(key) {
      if (!drill.answered) return 'option-btn';
      if (key === drill.target) return 'option-btn correct';
      if (key === drill.chosen) return 'option-btn wrong';
      return 'option-btn';
    }

    return `
      <div class="stack-md">
        <div class="card stack-md" style="max-width:640px; margin:0 auto; width:100%">
          <div class="row-between">
            <div>
              <span class="badge badge-indigo">Fokus Bunyi: ${p.focus}</span>
              <h3 class="h3" style="margin-top:6px">Tebak Kata yang Diucapkan</h3>
            </div>
            <span class="badge badge-accent">Skor: ${drill.score}/${drill.total} (${acc}%)</span>
          </div>

          <div class="card-soft" style="text-align:center; padding:24px">
            <button class="btn btn-primary" onclick="EngGo.modules.ipa.playDrillAudio()">
              🔊 Putar Audio (${root.EngGo.audio.getAccent()})
            </button>
            <div class="text-xs muted" style="margin-top:8px">Dengarkan perbedaan bunyi vokal/konsonan dengan teliti</div>
          </div>

          <div class="grid grid-2">
            <button class="${btnClass('a')}" ${drill.answered ? 'disabled' : ''} onclick="EngGo.modules.ipa.answerDrill('a')">
              <span class="option-num">A</span>
              <div>
                <div style="font-size:17px; font-weight:800">${p.a}</div>
                <div class="font-mono text-xs muted">${p.ipaA} • ${p.meaningA}</div>
              </div>
            </button>
            <button class="${btnClass('b')}" ${drill.answered ? 'disabled' : ''} onclick="EngGo.modules.ipa.answerDrill('b')">
              <span class="option-num">B</span>
              <div>
                <div style="font-size:17px; font-weight:800">${p.b}</div>
                <div class="font-mono text-xs muted">${p.ipaB} • ${p.meaningB}</div>
              </div>
            </button>
          </div>

          ${drill.answered ? `
            <div class="row-between card-soft">
              <div class="text-sm">
                ${drill.chosen === drill.target ? '<strong class="text-success">Benar! ✓</strong>' : '<strong class="text-rose">Kurang tepat.</strong>'}
                Kata yang diputar: <strong>${drill.target === 'a' ? p.a : p.b}</strong> (${drill.target === 'a' ? p.ipaA : p.ipaB})
              </div>
              <div class="row-wrap">
                <button class="btn btn-sm btn-outline" onclick="EngGo.audio.speak('${p.a}')">🔊 ${p.a}</button>
                <button class="btn btn-sm btn-outline" onclick="EngGo.audio.speak('${p.b}')">🔊 ${p.b}</button>
                <button class="btn btn-sm btn-primary" onclick="EngGo.modules.ipa.nextDrill()">Soal Berikutnya →</button>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  function render() {
    const done = root.EngGo.state.masteredIPA.length;
    const total = root.EngData.IPA_DATA.length;

    return `
      <div class="stack-lg">
        <div class="row-between">
          <div>
            <h2 class="h2">Fonetik &amp; IPA (${done}/${total})</h2>
            <p class="text-sm muted" style="margin:2px 0 0">Kuasai ${total} simbol bunyi penting Bahasa Inggris dan latih pendengaran lewat ${root.EngData.MINIMAL_PAIRS.length} Minimal Pairs.</p>
          </div>
          <div class="row-wrap">
            <button class="btn btn-sm ${subTab === 'chart' ? 'btn-primary' : 'btn-soft'}" onclick="EngGo.modules.ipa.setSubTab('chart')">📊 Peta IPA (${total})</button>
            <button class="btn btn-sm ${subTab === 'pairs' ? 'btn-primary' : 'btn-soft'}" onclick="EngGo.modules.ipa.setSubTab('pairs')">🎧 Minimal Pairs Drill (${root.EngData.MINIMAL_PAIRS.length})</button>
          </div>
        </div>
        ${subTab === 'chart' ? renderChart() : renderPairs()}
      </div>
    `;
  }

  root.EngGo.modules.ipa = {
    render,
    setSubTab,
    setCat,
    selectSymbol,
    toggleMastered,
    playDrillAudio,
    answerDrill,
    nextDrill,
  };
})(typeof window !== 'undefined' ? window : globalThis);
