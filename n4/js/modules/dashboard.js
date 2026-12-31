(function (root) {
  'use strict';
  root.N4Go = root.N4Go || {};
  root.N4Go.modules = root.N4Go.modules || {};

  function render() {
    const state = root.N4Go.state;
    const data = root.N4Data;
    const storage = root.N4Go.storage;

    const totalKanji = data.KANJI_DATA.length;
    const totalVocab = data.VOCAB_DATA.length;
    const totalGrammar = data.GRAMMAR_DATA.length;
    const totalDokkai = data.DOKKAI_DATA.length;
    const totalChoukai = data.CHOUKAI_DATA.length;

    const doneKanji = state.masteredKanji.length;
    const doneVocab = state.masteredVocab.length;
    const doneGrammar = state.masteredGrammar.length;
    const doneDokkai = state.masteredDokkai.length;
    const doneChoukai = state.masteredChoukai.length;

    const totalAll = totalKanji + totalVocab + totalGrammar + totalDokkai + totalChoukai;
    const doneAll = doneKanji + doneVocab + doneGrammar + doneDokkai + doneChoukai;
    const overallPct = totalAll ? Math.round((doneAll / totalAll) * 100) : 0;

    const dueIds = storage.getDueVocabIds(state, data.VOCAB_DATA.map((v) => v.id));
    const lastQuiz = state.quizHistory[0] || null;

    const ttsWarn = !root.N4Go.audio.isSupported()
      ? `<div class="banner-warn"><strong>Catatan Audio:</strong> Browser ini tidak mendukung Web Speech API (TTS). Semua fitur bacaan, Kanji, Flashcard, dan Quiz tetap jalan 100% offline.</div>`
      : '';

    return `
      <div class="stack-lg">
        ${ttsWarn}

        <div class="card card-accent">
          <div class="row-between">
            <div class="stack-sm" style="max-width:640px">
              <div class="row-wrap">
                <span class="badge badge-accent">JLPT N4 • Lanjutan N5</span>
                <span class="badge badge-success">✓ 100% Offline</span>
                <span class="badge">Target Lulus: ≥ 90 / 180</span>
              </div>
              <h2 class="h2">Selamat Datang di N4Go! <span class="font-jp">頑張ろう！</span></h2>
              <p class="text-sm muted" style="margin:0">
                Kurikulum khusus materi baru JLPT N4: ${totalKanji} Kanji baru N4 (+ Kanvas Menulis), ${totalVocab} Kosakata baru N4 + SRS, ${totalGrammar} Pola Bunpou N4 + Konjugasi (Potensial/Pasif/Kausatif/Keigo), ${totalDokkai} Dokkai, ${totalChoukai} Choukai, dan ${data.QUIZ_DATA.length} Soal Simulasi N4.
                <br/><em>(Gabungan N5Go! + N4Go! mencapai 300+ Kanji, 1.800+ Kosakata, dan 200+ Pola Tata Bahasa!)</em>
              </p>
            </div>
            <div style="text-align:center; min-width:130px" class="card-soft">
              <div class="text-xs muted" style="font-weight:700">Total Progres N4</div>
              <div style="font-size:32px; font-weight:900; color:var(--accent); line-height:1.1; margin:4px 0">${overallPct}%</div>
              <div class="text-xxs muted">${doneAll} / ${totalAll} item</div>
            </div>
          </div>

          <div class="row-wrap" style="margin-top:16px">
            <button class="btn btn-primary" onclick="N4Go.switchTab('vocab'); N4Go.modules.vocab.openDueReview()">
              🗂 Review Flashcard SRS (${dueIds.length} jatuh tempo)
            </button>
            <button class="btn btn-dark" onclick="N4Go.switchTab('quiz')">
              🏆 Simulasi JLPT N4 (0–180)
            </button>
            <button class="btn btn-outline" onclick="N4Go.switchTab('kanji')">
              ✍️ Latihan Kanji N4
            </button>
          </div>
        </div>

        <div class="grid grid-stats">
          <div class="card card-sm stack-sm" style="cursor:pointer" onclick="N4Go.switchTab('kanji')">
            <div class="row-between">
              <span class="text-xs muted" style="font-weight:700">Kanji Baru N4</span>
              <span class="badge badge-accent">${Math.round((doneKanji / totalKanji) * 100)}%</span>
            </div>
            <div class="h2">${doneKanji} <span class="text-sm muted">/ ${totalKanji}</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${Math.round((doneKanji / totalKanji) * 100)}%"></div></div>
          </div>

          <div class="card card-sm stack-sm" style="cursor:pointer" onclick="N4Go.switchTab('vocab')">
            <div class="row-between">
              <span class="text-xs muted" style="font-weight:700">Kosakata N4 (SRS)</span>
              <span class="badge badge-accent">${Math.round((doneVocab / totalVocab) * 100)}%</span>
            </div>
            <div class="h2">${doneVocab} <span class="text-sm muted">/ ${totalVocab}</span></div>
            <div class="progress-track"><div class="progress-fill sky" style="width:${Math.round((doneVocab / totalVocab) * 100)}%"></div></div>
          </div>

          <div class="card card-sm stack-sm" style="cursor:pointer" onclick="N4Go.switchTab('grammar')">
            <div class="row-between">
              <span class="text-xs muted" style="font-weight:700">Bunpou / Tata Bahasa</span>
              <span class="badge badge-success">${Math.round((doneGrammar / totalGrammar) * 100)}%</span>
            </div>
            <div class="h2">${doneGrammar} <span class="text-sm muted">/ ${totalGrammar}</span></div>
            <div class="progress-track"><div class="progress-fill emerald" style="width:${Math.round((doneGrammar / totalGrammar) * 100)}%"></div></div>
          </div>

          <div class="card card-sm stack-sm" style="cursor:pointer" onclick="N4Go.switchTab('dokkai')">
            <div class="row-between">
              <span class="text-xs muted" style="font-weight:700">Dokkai (Membaca)</span>
              <span class="badge badge-amber">${Math.round((doneDokkai / totalDokkai) * 100)}%</span>
            </div>
            <div class="h2">${doneDokkai} <span class="text-sm muted">/ ${totalDokkai}</span></div>
            <div class="progress-track"><div class="progress-fill amber" style="width:${Math.round((doneDokkai / totalDokkai) * 100)}%"></div></div>
          </div>

          <div class="card card-sm stack-sm" style="cursor:pointer" onclick="N4Go.switchTab('choukai')">
            <div class="row-between">
              <span class="text-xs muted" style="font-weight:700">Choukai (Menyimak)</span>
              <span class="badge badge-rose">${Math.round((doneChoukai / totalChoukai) * 100)}%</span>
            </div>
            <div class="h2">${doneChoukai} <span class="text-sm muted">/ ${totalChoukai}</span></div>
            <div class="progress-track"><div class="progress-fill rose" style="width:${Math.round((doneChoukai / totalChoukai) * 100)}%"></div></div>
          </div>

          <div class="card card-sm stack-sm" style="cursor:pointer" onclick="N4Go.switchTab('quiz')">
            <div class="row-between">
              <span class="text-xs muted" style="font-weight:700">Skor Simulasi N4</span>
              <span class="badge">${state.quizHistory.length}x Tes</span>
            </div>
            <div class="h2">${lastQuiz ? `${lastQuiz.score}/180` : '—'}</div>
            <div class="text-xxs muted">${lastQuiz ? `${lastQuiz.passed ? '✓ LULUS N4' : 'Belum lulus (≥90)'} • ${lastQuiz.date}` : 'Belum ada riwayat tes'}</div>
          </div>
        </div>
      </div>
    `;
  }

  root.N4Go.modules.dashboard = { render };
})(typeof window !== 'undefined' ? window : globalThis);
