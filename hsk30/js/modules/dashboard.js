(function (root) {
  'use strict';

  root.HSKGo = root.HSKGo || {};
  root.HSKGo.modules = root.HSKGo.modules || {};

  function pct(count, total) {
    if (!total) return 0;
    return Math.min(100, Math.round((count / total) * 100));
  }

  function getProgressStats(state) {
    const d = root.HSKData || {};
    const pinyinTotal = (d.PINYIN_INITIALS || []).length + (d.PINYIN_FINALS || []).length;
    const hanziTotal = (d.HANZI_DATA || []).length;
    const vocabTotal = (d.VOCAB_DATA || []).length;
    const grammarTotal = (d.GRAMMAR_DATA || []).length;
    const yueduTotal = (d.YUEDU_DATA || []).length;
    const tingliTotal = (d.TINGLI_DATA || []).length;

    const pinyinPct = pct((state.masteredPinyin || []).length, pinyinTotal);
    const hanziPct = pct((state.masteredHanzi || []).length, hanziTotal);
    const vocabPct = pct((state.masteredVocab || []).length, vocabTotal);
    const grammarPct = pct((state.masteredGrammar || []).length, grammarTotal);
    const yueduPct = pct((state.masteredYuedu || []).length, yueduTotal);
    const tingliPct = pct((state.masteredTingli || []).length, tingliTotal);
    const bestQuiz = (state.quizHistory || []).length
      ? Math.max(...state.quizHistory.map((q) => pct(q.score, q.total)))
      : 0;

    const overall = Math.round((pinyinPct + hanziPct + vocabPct + grammarPct + yueduPct + tingliPct + bestQuiz) / 7);
    const dueVocabCount = (d.VOCAB_DATA || []).filter((v) =>
      root.HSKGo.storage ? root.HSKGo.storage.isVocabDue(state, v.id) : true
    ).length;

    return {
      pinyinTotal, hanziTotal, vocabTotal, grammarTotal, yueduTotal, tingliTotal,
      pinyinPct, hanziPct, vocabPct, grammarPct, yueduPct, tingliPct, bestQuiz, overall,
      dueVocabCount
    };
  }

  function render(el) {
    const state = root.HSKGo.state;
    const stats = getProgressStats(state);
    const dailyPct = pct(state.dailyReviewed || 0, state.dailyGoal || 20);

    const cards = [
      { title: 'Pinyin & Nada', val: `${state.masteredPinyin.length}/${stats.pinyinTotal}`, pct: stats.pinyinPct, tab: 'pinyin', fill: '' },
      { title: 'Hanzi Band 1', val: `${state.masteredHanzi.length}/${stats.hanziTotal}`, pct: stats.hanziPct, tab: 'hanzi', fill: 'indigo' },
      { title: 'Kosakata (Cihui)', val: `${state.masteredVocab.length}/${stats.vocabTotal}`, pct: stats.vocabPct, tab: 'vocab', fill: 'emerald' },
      { title: 'Tata Bahasa (Yufa)', val: `${state.masteredGrammar.length}/${stats.grammarTotal}`, pct: stats.grammarPct, tab: 'grammar', fill: 'amber' },
      { title: 'Yuedu (阅读)', val: `${state.masteredYuedu.length}/${stats.yueduTotal}`, pct: stats.yueduPct, tab: 'yuedu', fill: 'sky' },
      { title: 'Tingli (听力)', val: `${state.masteredTingli.length}/${stats.tingliTotal}`, pct: stats.tingliPct, tab: 'tingli', fill: 'indigo' },
      { title: 'Skor Simulasi', val: `${stats.bestQuiz}%`, pct: stats.bestQuiz, tab: 'quiz', fill: 'rose' },
      { title: 'Target Harian SRS', val: `${state.dailyReviewed || 0}/${state.dailyGoal || 20}`, pct: dailyPct, tab: 'vocab', fill: 'emerald' }
    ];

    el.innerHTML = `
      <div class="stack-lg">
        <div class="card">
          <div class="row-between" style="align-items:stretch">
            <div class="stack-sm" style="max-width:560px">
              <div class="row-wrap">
                <span class="badge badge-accent font-zh">新汉语水平考试 HSK 3.0 • 一级</span>
                <span class="badge badge-success">✓ 100% Offline Ready</span>
                <span class="badge">🔥 Streak ${state.streak} Hari</span>
              </div>
              <h2 class="h2">Siap Kuasai New HSK 3.0 Band 1!</h2>
              <p class="text-sm muted" style="margin:0">
                Kurikulum lengkap belajar mandiri offline: Pinyin berwarna &amp; nada, ${stats.hanziTotal} Hanzi (+ kanvas Tian Zi Ge 田字格), ${stats.vocabTotal} Kosakata SRS, ${stats.grammarTotal} Tata Bahasa, Yuedu, Tingli, dan Simulasi Ujian.
              </p>
            </div>

            <div class="card-soft stack-sm" style="min-width:250px; flex:0 1 280px; justify-content:center">
              <div class="row-between">
                <span class="text-xs muted" style="font-weight:700">Kesiapan Band 1</span>
                <span style="font-size:24px; font-weight:800" class="text-accent">${stats.overall}%</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${stats.overall}%"></div></div>
              <span class="text-xxs muted">Standar kelulusan resmi HSK 1: <strong>120 / 200</strong> poin.</span>
            </div>
          </div>
        </div>

        <div class="grid grid-stats">
          ${cards.map((c) => `
            <button class="card card-sm stack-sm" style="text-align:left" onclick="HSKGo.switchTab('${c.tab}')">
              <div class="row-between">
                <span class="text-xs muted" style="font-weight:700">${c.title}</span>
                <span class="text-xs" style="font-weight:800">${c.pct}%</span>
              </div>
              <div style="font-size:18px; font-weight:800">${c.val}</div>
              <div class="progress-track" style="height:6px"><div class="progress-fill ${c.fill}" style="width:${c.pct}%"></div></div>
            </button>
          `).join('')}
        </div>

        <div class="stack-sm">
          <h3 class="h3">Lanjut Belajar Hari Ini</h3>
          <div class="grid grid-3">
            <button class="card stack-sm" style="text-align:left" onclick="HSKGo.modules.vocab.openSrsReview(); HSKGo.switchTab('vocab')">
              <div class="row-between">
                <span class="brand-mark sm font-zh">词</span>
                <span class="badge badge-accent">${stats.dueVocabCount} Jatuh Tempo</span>
              </div>
              <h4 class="h4">Review Flashcard SRS</h4>
              <p class="text-xs muted" style="margin:0">Latih ${stats.vocabTotal} kosakata Band 1 dengan kartu 3D Pinyin berwarna &amp; penjadwalan SRS.</p>
            </button>

            <button class="card stack-sm" style="text-align:left" onclick="HSKGo.switchTab('hanzi')">
              <div class="row-between">
                <span class="brand-mark sm font-zh" style="background:var(--indigo)">字</span>
                <span class="badge badge-indigo">${stats.hanziTotal} Hanzi</span>
              </div>
              <h4 class="h4">Tulis Hanzi di Tian Zi Ge</h4>
              <p class="text-xs muted" style="margin:0">Pelajari radikal, jumlah goresan, dan latih menulis di kanvas kotak 田字格.</p>
            </button>

            <button class="card stack-sm" style="text-align:left" onclick="HSKGo.switchTab('quiz')">
              <div class="row-between">
                <span class="brand-mark sm font-zh" style="background:var(--emerald)">考</span>
                <span class="badge badge-success">${(root.HSKData.QUIZ_DATA || []).length} Soal</span>
              </div>
              <h4 class="h4">Simulasi Ujian HSK 3.0</h4>
              <p class="text-xs muted" style="margin:0">Latihan Listening (zh-CN), Vocab/Hanzi, dan Grammar/Reading skala 0–200.</p>
            </button>
          </div>
        </div>

        <div class="card stack-md">
          <h3 class="h3">Standar Resmi New HSK 3.0 — Band 1 (一级)</h3>
          <div class="grid grid-3">
            <div class="card-soft stack-sm">
              <span class="text-xxs text-accent" style="font-weight:800; text-transform:uppercase">Target Huruf &amp; Kata</span>
              <strong class="text-sm">300 Hanzi • 500 Kosakata</strong>
              <p class="text-xs muted" style="margin:0">New HSK 3.0 meningkatkan standar Band 1 menjadi 300 karakter Hanzi (termasuk menulis) dan 500 kosakata inti.</p>
            </div>
            <div class="card-soft stack-sm">
              <span class="text-xxs text-indigo" style="font-weight:800; text-transform:uppercase">Target Tata Bahasa</span>
              <strong class="text-sm">48–50 Pola Yufa (语法)</strong>
              <p class="text-xs muted" style="margin:0">Mencakup struktur kalimat dasar, partikel aspek (了/过/着), perbandingan (比), dan kalimat penghubung.</p>
            </div>
            <div class="card-soft stack-sm">
              <span class="text-xxs text-success" style="font-weight:800; text-transform:uppercase">Evaluasi &amp; Kelulusan</span>
              <strong class="text-sm">Listening + Reading (120/200)</strong>
              <p class="text-xs muted" style="margin:0">Skor kelulusan standar 60% (120 dari 200 poin) dengan fokus pemahaman mendengar, membaca, dan menulis dasar.</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  root.HSKGo.modules.dashboard = { getProgressStats, render };
})(typeof window !== 'undefined' ? window : globalThis);
