(function (root) {
  'use strict';
  root.EngGo = root.EngGo || {};
  root.EngGo.modules = root.EngGo.modules || {};

  let session = {
    active: false,
    finished: false,
    mode: 'full',
    questions: [],
    currentIndex: 0,
    answers: [],
    replaysLeft: [],
    secondsLeft: 0,
    timerId: null,
  };

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    return arr.slice().sort(() => Math.random() - 0.5);
  }

  function estimateCefr(pct) {
    if (pct >= 85) return 'B1 Ready';
    if (pct >= 65) return 'CEFR A2';
    return 'CEFR A1';
  }

  function stopTimer() {
    if (session.timerId) {
      root.clearInterval(session.timerId);
      session.timerId = null;
    }
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startQuiz(mode) {
    stopTimer();
    root.EngGo.audio.stop();
    const bank = root.EngData.QUIZ_DATA;
    let pool = [];
    let minutes = 15;

    if (mode === 'listening') {
      pool = shuffle(bank.filter((q) => q.type === 'listening')).slice(0, 12);
      minutes = 10;
    } else if (mode === 'grammar') {
      pool = shuffle(bank.filter((q) => q.type === 'grammar')).slice(0, 15);
      minutes = 12;
    } else if (mode === 'vocab') {
      pool = shuffle(bank.filter((q) => q.type === 'vocab')).slice(0, 15);
      minutes = 10;
    } else if (mode === 'reading') {
      pool = shuffle(bank.filter((q) => q.type === 'reading')).slice(0, 10);
      minutes = 10;
    } else {
      // Full CEFR A1-A2 Placement / Simulation (24 balanced questions)
      pool = [
        ...shuffle(bank.filter((q) => q.type === 'listening')).slice(0, 6),
        ...shuffle(bank.filter((q) => q.type === 'grammar')).slice(0, 7),
        ...shuffle(bank.filter((q) => q.type === 'vocab')).slice(0, 6),
        ...shuffle(bank.filter((q) => q.type === 'reading')).slice(0, 5),
      ];
      minutes = 20;
    }

    session = {
      active: true,
      finished: false,
      mode,
      questions: pool,
      currentIndex: 0,
      answers: new Array(pool.length).fill(-1),
      replaysLeft: pool.map(() => 2),
      secondsLeft: minutes * 60,
      timerId: null,
    };

    session.timerId = root.setInterval(() => {
      if (!session.active || session.finished) {
        stopTimer();
        return;
      }
      session.secondsLeft -= 1;
      const timerEl = root.document.getElementById('quiz-timer');
      if (timerEl) timerEl.textContent = formatTime(Math.max(0, session.secondsLeft));
      if (session.secondsLeft <= 0) {
        finishQuiz();
      }
    }, 1000);

    root.EngGo.renderCurrentTab();
  }

  function playListening() {
    const idx = session.currentIndex;
    const q = session.questions[idx];
    if (!q || !q.audio) return;
    if (session.replaysLeft[idx] <= 0) {
      root.EngGo.showToast('Batas putar ulang audio (2x) sudah habis');
      return;
    }
    session.replaysLeft[idx] -= 1;
    root.EngGo.audio.speak(q.audio);
    root.EngGo.renderCurrentTab();
  }

  function selectAnswer(optIdx) {
    session.answers[session.currentIndex] = optIdx;
    root.EngGo.renderCurrentTab();
  }

  function goTo(idx) {
    if (idx >= 0 && idx < session.questions.length) {
      root.EngGo.audio.stop();
      session.currentIndex = idx;
      root.EngGo.renderCurrentTab();
    }
  }

  function finishQuiz() {
    stopTimer();
    root.EngGo.audio.stop();
    if (!session.active || session.finished) return;
    session.finished = true;

    let score = 0;
    session.questions.forEach((q, i) => {
      if (session.answers[i] === q.ans) score += 1;
    });
    const total = session.questions.length;
    const pct = total ? Math.round((score / total) * 100) : 0;

    root.EngGo.state.quizHistory.unshift({
      date: root.EngGo.storage.getTodayStr(),
      mode: session.mode,
      score,
      total,
      pct,
      level: estimateCefr(pct),
    });
    root.EngGo.state.quizHistory = root.EngGo.state.quizHistory.slice(0, 30);
    root.EngGo.storage.saveState(root.EngGo.state);
    root.EngGo.renderCurrentTab();
  }

  function resetToMenu() {
    stopTimer();
    root.EngGo.audio.stop();
    session.active = false;
    session.finished = false;
    root.EngGo.renderCurrentTab();
  }

  function renderMenu() {
    const bank = root.EngData.QUIZ_DATA;
    const history = root.EngGo.state.quizHistory;

    return `
      <div class="stack-lg">
        <div>
          <h2 class="h2">Simulasi Ujian &amp; Placement CEFR A1–A2</h2>
          <p class="text-sm muted" style="margin:2px 0 0">Bank ${bank.length} soal offline: Listening (US/UK TTS), Grammar, Vocabulary, dan Reading Comprehension.</p>
        </div>

        <div class="grid grid-3">
          <div class="card card-accent stack-sm">
            <span class="badge badge-accent">Direkomendasikan</span>
            <h3 class="h3">🏆 Simulasi Lengkap CEFR</h3>
            <p class="text-xs muted" style="margin:0">24 soal gabungan (Listening, Grammar, Vocab, Reading) • 20 menit + estimasi level A1/A2/B1.</p>
            <button class="btn btn-primary btn-block" style="margin-top:auto" onclick="EngGo.modules.quiz.startQuiz('full')">Mulai Simulasi Lengkap</button>
          </div>

          <div class="card stack-sm">
            <span class="badge badge-indigo">Audio US/UK</span>
            <h3 class="h3">🎧 Fokus Listening</h3>
            <p class="text-xs muted" style="margin:0">12 soal mendengarkan percakapan &amp; pengumuman (maks. 2x putar per soal) • 10 menit.</p>
            <button class="btn btn-outline btn-block" style="margin-top:auto" onclick="EngGo.modules.quiz.startQuiz('listening')">Mulai Listening</button>
          </div>

          <div class="card stack-sm">
            <span class="badge badge-success">Struktur</span>
            <h3 class="h3">📘 Fokus Grammar</h3>
            <p class="text-xs muted" style="margin:0">15 soal Tenses, Preposisi, Modal, Conditional, Passive, dan Gerund • 12 menit.</p>
            <button class="btn btn-outline btn-block" style="margin-top:auto" onclick="EngGo.modules.quiz.startQuiz('grammar')">Mulai Grammar</button>
          </div>

          <div class="card stack-sm">
            <span class="badge badge-amber">Oxford 3000</span>
            <h3 class="h3">🗂 Fokus Vocabulary</h3>
            <p class="text-xs muted" style="margin:0">15 soal kosakata inti A1–A2, antonim, uncountable, dan Phrasal Verbs • 10 menit.</p>
            <button class="btn btn-outline btn-block" style="margin-top:auto" onclick="EngGo.modules.quiz.startQuiz('vocab')">Mulai Vocabulary</button>
          </div>

          <div class="card stack-sm">
            <span class="badge">Pemahaman Teks</span>
            <h3 class="h3">📖 Fokus Reading</h3>
            <p class="text-xs muted" style="margin:0">10 soal membaca pengumuman, email, dan pesan pendek • 10 menit.</p>
            <button class="btn btn-outline btn-block" style="margin-top:auto" onclick="EngGo.modules.quiz.startQuiz('reading')">Mulai Reading</button>
          </div>
        </div>

        ${history.length ? `
          <div class="card stack-sm">
            <h3 class="h3">Riwayat Tes Terakhir</h3>
            <div class="stack-sm">
              ${history.slice(0, 8).map((h) => `
                <div class="card-soft row-between text-sm">
                  <div><strong>${escapeHtml(h.mode || 'full').toUpperCase()}</strong> • <span class="muted">${escapeHtml(h.date)}</span></div>
                  <div class="row">
                    <span class="badge badge-indigo">${escapeHtml(h.level || estimateCefr(h.pct || 0))}</span>
                    <strong>${h.score}/${h.total} (${h.pct}%)</strong>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderActive() {
    const idx = session.currentIndex;
    const q = session.questions[idx];
    const chosen = session.answers[idx];
    const total = session.questions.length;
    const answeredCount = session.answers.filter((a) => a >= 0).length;

    return `
      <div class="stack-md" style="max-width:740px; margin:0 auto; width:100%">
        <div class="card card-sm row-between">
          <div class="row">
            <span class="badge badge-indigo">Soal ${idx + 1} / ${total}</span>
            <span class="badge">${escapeHtml(q.type).toUpperCase()}</span>
          </div>
          <div class="row">
            <span class="badge badge-amber">⏱ <span id="quiz-timer">${formatTime(session.secondsLeft)}</span></span>
            <button class="btn btn-sm btn-soft" onclick="EngGo.modules.quiz.resetToMenu()">Keluar</button>
          </div>
        </div>

        <div class="card stack-md">
          ${q.type === 'listening' ? `
            <div class="card-soft row-between">
              <div>
                <div class="text-sm" style="font-weight:700">🎧 Soal Mendengarkan (${root.EngGo.audio.getAccent()})</div>
                <div class="text-xs muted">Sisa putar ulang: <strong>${session.replaysLeft[idx]}x</strong></div>
              </div>
              <button class="btn btn-primary" ${session.replaysLeft[idx] <= 0 ? 'disabled' : ''} onclick="EngGo.modules.quiz.playListening()">
                🔊 Putar Audio
              </button>
            </div>
          ` : ''}

          <h3 class="h3">${escapeHtml(q.q)}</h3>

          <div class="stack-sm">
            ${q.opts.map((opt, oi) => `
              <button class="option-btn ${chosen === oi ? 'selected' : ''}" onclick="EngGo.modules.quiz.selectAnswer(${oi})">
                <span class="option-num">${String.fromCharCode(65 + oi)}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `).join('')}
          </div>

          <div class="row-between" style="padding-top:8px; border-top:1px solid var(--border)">
            <button class="btn btn-outline" ${idx === 0 ? 'disabled' : ''} onclick="EngGo.modules.quiz.goTo(${idx - 1})">← Sebelumnya</button>
            <span class="text-xs muted">Terjawab: ${answeredCount}/${total}</span>
            ${idx < total - 1
              ? `<button class="btn btn-primary" onclick="EngGo.modules.quiz.goTo(${idx + 1})">Berikutnya →</button>`
              : `<button class="btn btn-success" onclick="EngGo.modules.quiz.finishQuiz()">✓ Selesaikan &amp; Nilai</button>`}
          </div>
        </div>
      </div>
    `;
  }

  function renderResults() {
    let score = 0;
    session.questions.forEach((q, i) => {
      if (session.answers[i] === q.ans) score += 1;
    });
    const total = session.questions.length;
    const pct = total ? Math.round((score / total) * 100) : 0;
    const level = estimateCefr(pct);

    return `
      <div class="stack-lg">
        <div class="card card-accent" style="text-align:center">
          <span class="badge badge-indigo">Hasil Simulasi CEFR</span>
          <div style="font-size:44px; font-weight:900; color:var(--accent); margin:8px 0">${pct}%</div>
          <div class="h3">${score} benar dari ${total} soal • Estimasi Level: <span class="text-accent">${level}</span></div>
          <div class="row-wrap" style="justify-content:center; margin-top:16px">
            <button class="btn btn-primary" onclick="EngGo.modules.quiz.startQuiz('${session.mode}')">↻ Ulangi Mode Ini</button>
            <button class="btn btn-outline" onclick="EngGo.modules.quiz.resetToMenu()">← Kembali ke Menu Quiz</button>
          </div>
        </div>

        <div class="stack-sm">
          <h3 class="h3">Pembahasan Soal</h3>
          ${session.questions.map((q, i) => {
            const chosen = session.answers[i];
            const ok = chosen === q.ans;
            return `
              <div class="card card-sm stack-sm ${ok ? 'card-done' : ''}">
                <div class="row-between">
                  <span class="badge">${i + 1}. ${escapeHtml(q.type).toUpperCase()}</span>
                  <span class="badge ${ok ? 'badge-success' : 'badge-rose'}">${ok ? '✓ Benar' : '✕ Salah'}</span>
                </div>
                <div class="text-sm" style="font-weight:700">${escapeHtml(q.q)}</div>
                <div class="text-xs">
                  Jawabanmu: <strong>${chosen >= 0 ? escapeHtml(q.opts[chosen]) : 'Tidak dijawab'}</strong> •
                  Kunci: <strong class="text-success">${escapeHtml(q.opts[q.ans])}</strong>
                </div>
                <div class="text-xs muted">${escapeHtml(q.exp)}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function render() {
    if (!session.active) return renderMenu();
    if (session.finished) return renderResults();
    return renderActive();
  }

  root.EngGo.modules.quiz = {
    render,
    estimateCefr,
    startQuiz,
    playListening,
    selectAnswer,
    goTo,
    finishQuiz,
    resetToMenu,
  };
})(typeof window !== 'undefined' ? window : globalThis);
