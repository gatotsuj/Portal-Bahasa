(function (root) {
  'use strict';
  root.EngGo = root.EngGo || {};
  root.EngGo.modules = root.EngGo.modules || {};

  function render() {
    const state = root.EngGo.state;
    const data = root.EngData;
    const storage = root.EngGo.storage;
    const audio = root.EngGo.audio;

    const totalIPA = data.IPA_DATA.length;
    const totalVocab = data.VOCAB_DATA.length;
    const totalGrammar = data.GRAMMAR_DATA.length;
    const totalDialogs = data.DIALOG_DATA.length;
    const totalReading = data.READING_DATA.length;

    const doneIPA = state.masteredIPA.length;
    const doneVocab = state.masteredVocab.length;
    const doneGrammar = state.masteredGrammar.length;
    const doneDialogs = state.masteredDialog.length;
    const doneReading = state.masteredReading.length;

    const totalAll = totalIPA + totalVocab + totalGrammar + totalDialogs + totalReading;
    const doneAll = doneIPA + doneVocab + doneGrammar + doneDialogs + doneReading;
    const overallPct = totalAll ? Math.round((doneAll / totalAll) * 100) : 0;

    const dueIds = storage.getDueVocabIds(state, data.VOCAB_DATA.map((v) => v.id));
    const lastQuiz = state.quizHistory[0] || null;
    const cefrEstimate = lastQuiz
      ? root.EngGo.modules.quiz.estimateCefr(lastQuiz.pct)
      : (overallPct >= 75 ? 'CEFR A2' : 'CEFR A1');

    const ttsWarn = !audio.isSupported()
      ? `<div class="banner-warn"><strong>Catatan Audio:</strong> Browser ini tidak mendukung Web Speech API (TTS). Fitur belajar teks, flashcard, grammar, reading, dan quiz tetap berjalan 100% offline.</div>`
      : '';

    return `
      <div class="stack-lg">
        ${ttsWarn}

        <!-- Hero Card -->
        <div class="card card-accent">
          <div class="row-between">
            <div class="stack-sm" style="max-width:620px">
              <div class="row-wrap">
                <span class="badge badge-accent">CEFR A1–A2 Foundation</span>
                <span class="badge badge-success">✓ 100% Offline</span>
                <span class="badge badge-indigo">Estimasi: ${cefrEstimate}</span>
              </div>
              <h2 class="h2">Selamat Datang di EngGo! 🇬🇧🇺🇸</h2>
              <p class="text-sm muted" style="margin:0">
                Aplikasi belajar mandiri Bahasa Inggris dari dasar hingga lancar percakapan harian:
                ${totalIPA} simbol IPA + ${data.MINIMAL_PAIRS.length} Minimal Pairs, ${totalVocab} kosakata Oxford 3000 + SRS, ${totalGrammar} pola Grammar + ${data.IRREGULAR_VERBS.length} Irregular Verbs, ${totalDialogs} Speaking Dialogues, ${totalReading} Reading Passages, dan ${data.QUIZ_DATA.length} soal Simulasi CEFR.
              </p>
            </div>
            <div style="text-align:center; min-width:130px" class="card-soft">
              <div class="text-xs muted" style="font-weight:700">Total Progres</div>
              <div style="font-size:32px; font-weight:900; color:var(--accent); line-height:1.1; margin:4px 0">${overallPct}%</div>
              <div class="text-xxs muted">${doneAll} / ${totalAll} item</div>
            </div>
          </div>

          <div class="row-wrap" style="margin-top:16px">
            <button class="btn btn-primary" onclick="EngGo.switchTab('vocab'); EngGo.modules.vocab.openDueReview()">
              🗂 Review Flashcard SRS (${dueIds.length} jatuh tempo)
            </button>
            <button class="btn btn-dark" onclick="EngGo.switchTab('quiz')">
              🏆 Mulai Simulasi CEFR
            </button>
            <button class="btn btn-outline" onclick="EngGo.switchTab('speaking')">
              💬 Latihan Speaking (${audio.getAccent()})
            </button>
          </div>
        </div>

        <!-- 5 Module Progress Cards -->
        <div class="grid grid-stats">
          <div class="card card-sm stack-sm" style="cursor:pointer" onclick="EngGo.switchTab('ipa')">
            <div class="row-between">
              <span class="text-xs muted" style="font-weight:700">Fonetik &amp; IPA</span>
              <span class="badge badge-accent">${Math.round((doneIPA / totalIPA) * 100)}%</span>
            </div>
            <div class="h2">${doneIPA} <span class="text-sm muted">/ ${totalIPA}</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${Math.round((doneIPA / totalIPA) * 100)}%"></div></div>
          </div>

          <div class="card card-sm stack-sm" style="cursor:pointer" onclick="EngGo.switchTab('vocab')">
            <div class="row-between">
              <span class="text-xs muted" style="font-weight:700">Kosakata (SRS)</span>
              <span class="badge badge-indigo">${Math.round((doneVocab / totalVocab) * 100)}%</span>
            </div>
            <div class="h2">${doneVocab} <span class="text-sm muted">/ ${totalVocab}</span></div>
            <div class="progress-track"><div class="progress-fill indigo" style="width:${Math.round((doneVocab / totalVocab) * 100)}%"></div></div>
          </div>

          <div class="card card-sm stack-sm" style="cursor:pointer" onclick="EngGo.switchTab('grammar')">
            <div class="row-between">
              <span class="text-xs muted" style="font-weight:700">Grammar A1–A2</span>
              <span class="badge badge-success">${Math.round((doneGrammar / totalGrammar) * 100)}%</span>
            </div>
            <div class="h2">${doneGrammar} <span class="text-sm muted">/ ${totalGrammar}</span></div>
            <div class="progress-track"><div class="progress-fill emerald" style="width:${Math.round((doneGrammar / totalGrammar) * 100)}%"></div></div>
          </div>

          <div class="card card-sm stack-sm" style="cursor:pointer" onclick="EngGo.switchTab('speaking')">
            <div class="row-between">
              <span class="text-xs muted" style="font-weight:700">Speaking Dialog</span>
              <span class="badge badge-amber">${Math.round((doneDialogs / totalDialogs) * 100)}%</span>
            </div>
            <div class="h2">${doneDialogs} <span class="text-sm muted">/ ${totalDialogs}</span></div>
            <div class="progress-track"><div class="progress-fill amber" style="width:${Math.round((doneDialogs / totalDialogs) * 100)}%"></div></div>
          </div>

          <div class="card card-sm stack-sm" style="cursor:pointer" onclick="EngGo.switchTab('reading')">
            <div class="row-between">
              <span class="text-xs muted" style="font-weight:700">Reading A1–A2</span>
              <span class="badge badge-accent">${Math.round((doneReading / totalReading) * 100)}%</span>
            </div>
            <div class="h2">${doneReading} <span class="text-sm muted">/ ${totalReading}</span></div>
            <div class="progress-track"><div class="progress-fill sky" style="width:${Math.round((doneReading / totalReading) * 100)}%"></div></div>
          </div>

          <div class="card card-sm stack-sm" style="cursor:pointer" onclick="EngGo.switchTab('quiz')">
            <div class="row-between">
              <span class="text-xs muted" style="font-weight:700">Skor Quiz Terakhir</span>
              <span class="badge">${state.quizHistory.length}x Tes</span>
            </div>
            <div class="h2">${lastQuiz ? `${lastQuiz.pct}%` : '—'}</div>
            <div class="text-xxs muted">${lastQuiz ? `${lastQuiz.score}/${lastQuiz.total} benar • ${lastQuiz.date}` : 'Belum ada riwayat simulasi'}</div>
          </div>
        </div>

        <!-- Study Plan Card -->
        <div class="card stack-md">
          <div class="row-between">
            <h3 class="h3">🎯 Alur Belajar Mandiri (15–20 Menit/Hari)</h3>
            <span class="badge">Streak: 🔥 ${state.streak} Hari</span>
          </div>
          <div class="grid grid-3">
            <div class="card-soft stack-sm">
              <strong class="text-sm">1. Pelafalan &amp; Telinga (3 mnt)</strong>
              <p class="text-xs muted" style="margin:0">Latih 5 soal Minimal Pairs di tab Fonetik &amp; IPA dengan aksen US/UK.</p>
            </div>
            <div class="card-soft stack-sm">
              <strong class="text-sm">2. Kosakata SRS (7 mnt)</strong>
              <p class="text-xs muted" style="margin:0">Ulas 10–15 kartu Flashcard jatuh tempo dan pelajari 1 pola Grammar + Irregular Verbs.</p>
            </div>
            <div class="card-soft stack-sm">
              <strong class="text-sm">3. Konteks Nyata (8 mnt)</strong>
              <p class="text-xs muted" style="margin:0">Putar 1 dialog Speaking (tirukan bersuara) atau baca 1 teks Reading A1–A2.</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  root.EngGo.modules.dashboard = { render };
})(typeof window !== 'undefined' ? window : globalThis);
