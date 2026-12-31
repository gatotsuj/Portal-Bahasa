(function (root) {
  'use strict';

  root.N5Go = root.N5Go || {};
  root.N5Go.modules = root.N5Go.modules || {};

  function getKanaTotal() {
    const d = root.N5Data || {};
    const hBasic = (d.HIRAGANA_BASIC || []).filter((x) => x.c).length;
    const hDak = (d.HIRAGANA_DAKUTEN || []).length;
    const hYou = (d.HIRAGANA_YOUON || []).length;
    const kBasic = (d.KATAKANA_BASIC || []).filter((x) => x.c).length;
    const kDak = (d.KATAKANA_DAKUTEN || []).length;
    const kYou = (d.KATAKANA_YOUON || []).length;
    return hBasic + hDak + hYou + kBasic + kDak + kYou;
  }

  function pct(count, total) {
    if (!total) return 0;
    return Math.min(100, Math.round((count / total) * 100));
  }

  function getProgressStats(state) {
    const d = root.N5Data || {};
    const kanaTotal = getKanaTotal();
    const kanjiTotal = (d.KANJI_DATA || []).length;
    const vocabTotal = (d.VOCAB_DATA || []).length;
    const grammarTotal = (d.GRAMMAR_DATA || []).length;
    const dokkaiTotal = (d.DOKKAI_DATA || []).length;
    const choukaiTotal = (d.CHOUKAI_DATA || []).length;

    const kanaPct = pct((state.masteredKana || []).length, kanaTotal);
    const kanjiPct = pct((state.masteredKanji || []).length, kanjiTotal);
    const vocabPct = pct((state.masteredVocab || []).length, vocabTotal);
    const grammarPct = pct((state.masteredGrammar || []).length, grammarTotal);
    const dokkaiPct = pct((state.masteredDokkai || []).length, dokkaiTotal);
    const choukaiPct = pct((state.masteredChoukai || []).length, choukaiTotal);
    const bestQuiz = (state.quizHistory || []).length
      ? Math.max(...state.quizHistory.map((q) => pct(q.score, q.total)))
      : 0;

    const overall = Math.round((kanaPct + kanjiPct + vocabPct + grammarPct + dokkaiPct + choukaiPct + bestQuiz) / 7);
    const dueVocabCount = (d.VOCAB_DATA || []).filter((v) =>
      root.N5Go.storage ? root.N5Go.storage.isVocabDue(state, v.id) : true
    ).length;

    return {
      kanaTotal, kanjiTotal, vocabTotal, grammarTotal, dokkaiTotal, choukaiTotal,
      kanaPct, kanjiPct, vocabPct, grammarPct, dokkaiPct, choukaiPct, bestQuiz, overall,
      dueVocabCount
    };
  }

  function render(el) {
    const state = root.N5Go.state;
    const stats = getProgressStats(state);
    const dailyPct = pct(state.dailyReviewed || 0, state.dailyGoal || 20);

    const cards = [
      { title: 'Kana Lengkap', val: `${state.masteredKana.length}/${stats.kanaTotal}`, pct: stats.kanaPct, tab: 'kana', fill: '' },
      { title: 'Kanji N5', val: `${state.masteredKanji.length}/${stats.kanjiTotal}`, pct: stats.kanjiPct, tab: 'kanji', fill: 'indigo' },
      { title: 'Kosakata (Goi)', val: `${state.masteredVocab.length}/${stats.vocabTotal}`, pct: stats.vocabPct, tab: 'vocab', fill: 'emerald' },
      { title: 'Tata Bahasa', val: `${state.masteredGrammar.length}/${stats.grammarTotal}`, pct: stats.grammarPct, tab: 'grammar', fill: 'amber' },
      { title: 'Dokkai (Bacaan)', val: `${state.masteredDokkai.length}/${stats.dokkaiTotal}`, pct: stats.dokkaiPct, tab: 'dokkai', fill: 'sky' },
      { title: 'Choukai (Dengar)', val: `${state.masteredChoukai.length}/${stats.choukaiTotal}`, pct: stats.choukaiPct, tab: 'choukai', fill: 'indigo' },
      { title: 'Skor Simulasi', val: `${stats.bestQuiz}%`, pct: stats.bestQuiz, tab: 'quiz', fill: 'rose' },
      { title: 'Target Harian SRS', val: `${state.dailyReviewed || 0}/${state.dailyGoal || 20}`, pct: dailyPct, tab: 'vocab', fill: 'emerald' }
    ];

    el.innerHTML = `
      <div class="stack-lg">
        <!-- Hero Banner -->
        <div class="card">
          <div class="row-between" style="align-items:stretch">
            <div class="stack-sm" style="max-width:560px">
              <div class="row-wrap">
                <span class="badge badge-accent font-jp">日本語能力試験 N5</span>
                <span class="badge badge-success">✓ 100% Offline Ready</span>
                <span class="badge">🔥 Streak ${state.streak} Hari</span>
              </div>
              <h2 class="h2">Siap Lulus New JLPT N5!</h2>
              <p class="text-sm muted" style="margin:0">
                Kurikulum lengkap belajar mandiri offline: Kana &amp; Menulis, ${stats.kanjiTotal} Kanji, ${stats.vocabTotal} Kosakata SRS, ${stats.grammarTotal} Bunpou, Dokkai, Choukai, dan Simulasi Ujian.
              </p>
            </div>

            <div class="card-soft stack-sm" style="min-width:250px; flex:0 1 280px; justify-content:center">
              <div class="row-between">
                <span class="text-xs muted" style="font-weight:700">Kesiapan N5 Keseluruhan</span>
                <span style="font-size:24px; font-weight:800" class="text-accent">${stats.overall}%</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${stats.overall}%"></div>
              </div>
              <span class="text-xxs muted">Target kelulusan resmi JLPT N5: <strong>80 / 180</strong> poin.</span>
            </div>
          </div>
        </div>

        <!-- Progress Grid -->
        <div class="grid grid-stats">
          ${cards.map((c) => `
            <button class="card card-sm stack-sm" style="text-align:left" onclick="N5Go.switchTab('${c.tab}')">
              <div class="row-between">
                <span class="text-xs muted" style="font-weight:700">${c.title}</span>
                <span class="text-xs" style="font-weight:800">${c.pct}%</span>
              </div>
              <div style="font-size:18px; font-weight:800">${c.val}</div>
              <div class="progress-track" style="height:6px">
                <div class="progress-fill ${c.fill}" style="width:${c.pct}%"></div>
              </div>
            </button>
          `).join('')}
        </div>

        <!-- Quick Actions -->
        <div class="stack-sm">
          <h3 class="h3">Lanjut Belajar Hari Ini</h3>
          <div class="grid grid-3">
            <button class="card stack-sm" style="text-align:left" onclick="N5Go.modules.vocab.openSrsReview(); N5Go.switchTab('vocab')">
              <div class="row-between">
                <span class="brand-mark sm font-jp">語</span>
                <span class="badge badge-accent">${stats.dueVocabCount} Jatuh Tempo</span>
              </div>
              <h4 class="h4">Review Flashcard SRS</h4>
              <p class="text-xs muted" style="margin:0">Latih kosakata dengan pengulangan terjadwal (Spaced Repetition) agar cepat hafal.</p>
            </button>

            <button class="card stack-sm" style="text-align:left" onclick="N5Go.switchTab('dokkai')">
              <div class="row-between">
                <span class="brand-mark sm font-jp" style="background:var(--indigo)">読</span>
                <span class="badge badge-indigo">${stats.dokkaiTotal} Bacaan</span>
              </div>
              <h4 class="h4">Latihan Dokkai &amp; Choukai</h4>
              <p class="text-xs muted" style="margin:0">Baca teks pendek bergaya JLPT N5 dan latih pendengaran dialog dengan audio offline.</p>
            </button>

            <button class="card stack-sm" style="text-align:left" onclick="N5Go.switchTab('quiz')">
              <div class="row-between">
                <span class="brand-mark sm font-jp" style="background:var(--emerald)">試</span>
                <span class="badge badge-success">${(root.N5Data.QUIZ_DATA || []).length} Soal</span>
              </div>
              <h4 class="h4">Simulasi Ujian N5</h4>
              <p class="text-xs muted" style="margin:0">Uji kemampuan Moji-Goi, Bunpou, Dokkai, &amp; Choukai dengan skala resmi 0–180.</p>
            </button>
          </div>
        </div>

        <!-- Struktur Resmi New JLPT N5 -->
        <div class="card stack-md">
          <h3 class="h3">Struktur Ujian Resmi New JLPT N5</h3>
          <div class="grid grid-3">
            <div class="card-soft stack-sm">
              <span class="text-xxs text-accent" style="font-weight:800; text-transform:uppercase">Sesi 1 • 20 Menit</span>
              <strong class="text-sm">Moji-Goi (文字・語彙)</strong>
              <p class="text-xs muted" style="margin:0">Hiragana, Katakana, ~100 Kanji dasar, dan ~800 kosakata sehari-hari.</p>
            </div>
            <div class="card-soft stack-sm">
              <span class="text-xxs text-indigo" style="font-weight:800; text-transform:uppercase">Sesi 2 • 40 Menit</span>
              <strong class="text-sm">Bunpou &amp; Dokkai (文法・読解)</strong>
              <p class="text-xs muted" style="margin:0">Tata bahasa dasar, susunan kalimat, dan bacaan pendek (Sesi 1+2 min 38/120).</p>
            </div>
            <div class="card-soft stack-sm">
              <span class="text-xxs text-success" style="font-weight:800; text-transform:uppercase">Sesi 3 • 30 Menit</span>
              <strong class="text-sm">Choukai (聴解)</strong>
              <p class="text-xs muted" style="margin:0">Mendengarkan percakapan pendek lambat &amp; jelas (min 19/60). Total lulus: <strong>80/180</strong>.</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  root.N5Go.modules.dashboard = {
    getProgressStats,
    render
  };
})(typeof window !== 'undefined' ? window : globalThis);
