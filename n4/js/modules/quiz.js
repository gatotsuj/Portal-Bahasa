(function (root) {
  'use strict';
  root.N4Go = root.N4Go || {};
  root.N4Go.modules = root.N4Go.modules || {};

  let session = {
    active: false, finished: false, mode: 'full',
    questions: [], currentIndex: 0, answers: [], replaysLeft: [],
    secondsLeft: 0, timerId: null,
  };

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function shuffle(arr) { return arr.slice().sort(() => Math.random() - 0.5); }

  // Official JLPT N4 Scale: 0-180, Pass >= 90/180
  function calculateJlptScore(correct, total) {
    const score180 = total ? Math.round((correct / total) * 180) : 0;
    return { score180, passed: score180 >= 90 };
  }

  function stopTimer() {
    if (session.timerId) { root.clearInterval(session.timerId); session.timerId = null; }
  }
  function formatTime(sec) {
    return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  }

  function startQuiz(mode) {
    stopTimer();
    root.N4Go.audio.stop();
    const bank = root.N4Data.QUIZ_DATA;
    let pool = [];
    let minutes = 20;

    if (mode === 'mojigoi') { pool = shuffle(bank.filter((q) => q.type === 'mojigoi')).slice(0, 15); minutes = 12; }
    else if (mode === 'bunpou') { pool = shuffle(bank.filter((q) => q.type === 'bunpou')).slice(0, 15); minutes = 12; }
    else if (mode === 'dokkai') { pool = shuffle(bank.filter((q) => q.type === 'dokkai')).slice(0, 10); minutes = 12; }
    else if (mode === 'choukai') { pool = shuffle(bank.filter((q) => q.type === 'choukai')).slice(0, 12); minutes = 12; }
    else {
      pool = [
        ...shuffle(bank.filter((q) => q.type === 'mojigoi')).slice(0, 6),
        ...shuffle(bank.filter((q) => q.type === 'bunpou')).slice(0, 6),
        ...shuffle(bank.filter((q) => q.type === 'dokkai')).slice(0, 6),
        ...shuffle(bank.filter((q) => q.type === 'choukai')).slice(0, 6),
      ];
      minutes = 25;
    }

    session = {
      active: true, finished: false, mode, questions: pool,
      currentIndex: 0, answers: new Array(pool.length).fill(-1),
      replaysLeft: pool.map(() => 2), secondsLeft: minutes * 60, timerId: null,
    };

    session.timerId = root.setInterval(() => {
      if (!session.active || session.finished) { stopTimer(); return; }
      session.secondsLeft -= 1;
      const el = root.document.getElementById('quiz-timer');
      if (el) el.textContent = formatTime(Math.max(0, session.secondsLeft));
      if (session.secondsLeft <= 0) finishQuiz();
    }, 1000);

    root.N4Go.renderCurrentTab();
  }

  function playChoukai() {
    const idx = session.currentIndex;
    const q = session.questions[idx];
    if (!q || !q.audio) return;
    if (session.replaysLeft[idx] <= 0) { root.N4Go.showToast('Batas putar ulang (2x) habis'); return; }
    session.replaysLeft[idx] -= 1;
    root.N4Go.audio.speak(q.audio);
    root.N4Go.renderCurrentTab();
  }

  function selectAnswer(oi) { session.answers[session.currentIndex] = oi; root.N4Go.renderCurrentTab(); }
  function goTo(idx) {
    if (idx >= 0 && idx < session.questions.length) {
      root.N4Go.audio.stop();
      session.currentIndex = idx;
      root.N4Go.renderCurrentTab();
    }
  }

  function finishQuiz() {
    stopTimer();
    root.N4Go.audio.stop();
    if (!session.active || session.finished) return;
    session.finished = true;

    let correct = 0;
    session.questions.forEach((q, i) => { if (session.answers[i] === q.ans) correct += 1; });
    const { score180, passed } = calculateJlptScore(correct, session.questions.length);

    root.N4Go.state.quizHistory.unshift({
      date: root.N4Go.storage.getTodayStr(),
      mode: session.mode,
      score: score180,
      total: 180,
      correct,
      count: session.questions.length,
      passed,
    });
    root.N4Go.state.quizHistory = root.N4Go.state.quizHistory.slice(0, 30);
    root.N4Go.storage.saveState(root.N4Go.state);
    root.N4Go.renderCurrentTab();
  }

  function resetToMenu() {
    stopTimer();
    root.N4Go.audio.stop();
    session.active = false;
    session.finished = false;
    root.N4Go.renderCurrentTab();
  }

  function renderMenu() {
    const bank = root.N4Data.QUIZ_DATA;
    const history = root.N4Go.state.quizHistory;
    return `
      <div class="stack-lg">
        <div>
          <h2 class="h2">Simulasi Ujian JLPT N4 (Skala 0–180)</h2>
          <p class="text-sm muted" style="margin:2px 0 0">Bank ${bank.length} soal offline • Batas lulus resmi JLPT N4: <strong>90 / 180</strong>.</p>
        </div>

        <div class="grid grid-3">
          <div class="card card-accent stack-sm">
            <span class="badge badge-accent">Direkomendasikan</span>
            <h3 class="h3">🏆 Simulasi Lengkap N4</h3>
            <p class="text-xs muted" style="margin:0">24 soal gabungan (Mojigoi, Bunpou, Dokkai, Choukai) • 25 menit.</p>
            <button class="btn btn-primary btn-block" style="margin-top:auto" onclick="N4Go.modules.quiz.startQuiz('full')">Mulai Simulasi Lengkap</button>
          </div>
          <div class="card stack-sm">
            <span class="badge">文字・語彙</span>
            <h3 class="h3">🈶 Fokus Mojigoi</h3>
            <p class="text-xs muted" style="margin:0">15 soal bacaan Kanji N4 &amp; pemakaian kosakata • 12 menit.</p>
            <button class="btn btn-outline btn-block" style="margin-top:auto" onclick="N4Go.modules.quiz.startQuiz('mojigoi')">Mulai Mojigoi</button>
          </div>
          <div class="card stack-sm">
            <span class="badge badge-success">文法</span>
            <h3 class="h3">📘 Fokus Bunpou</h3>
            <p class="text-xs muted" style="margin:0">15 soal pola tata bahasa N4, pasif, kausatif &amp; Keigo • 12 menit.</p>
            <button class="btn btn-outline btn-block" style="margin-top:auto" onclick="N4Go.modules.quiz.startQuiz('bunpou')">Mulai Bunpou</button>
          </div>
          <div class="card stack-sm">
            <span class="badge badge-amber">読解</span>
            <h3 class="h3">📖 Fokus Dokkai</h3>
            <p class="text-xs muted" style="margin:0">10 soal pemahaman bacaan &amp; pengumuman N4 • 12 menit.</p>
            <button class="btn btn-outline btn-block" style="margin-top:auto" onclick="N4Go.modules.quiz.startQuiz('dokkai')">Mulai Dokkai</button>
          </div>
          <div class="card stack-sm">
            <span class="badge badge-rose">聴解</span>
            <h3 class="h3">🎧 Fokus Choukai</h3>
            <p class="text-xs muted" style="margin:0">12 soal audio ja-JP TTS (maks. 2x putar) • 12 menit.</p>
            <button class="btn btn-outline btn-block" style="margin-top:auto" onclick="N4Go.modules.quiz.startQuiz('choukai')">Mulai Choukai</button>
          </div>
        </div>

        ${history.length ? `
          <div class="card stack-sm">
            <h3 class="h3">Riwayat Simulasi N4</h3>
            ${history.slice(0, 8).map((h) => `
              <div class="card-soft row-between text-sm">
                <div><strong>${escapeHtml(h.mode || 'full').toUpperCase()}</strong> • <span class="muted">${escapeHtml(h.date)}</span></div>
                <div class="row">
                  <span class="badge ${h.passed ? 'badge-success' : 'badge-rose'}">${h.passed ? '✓ LULUS' : 'Belum Lulus'}</span>
                  <strong>${h.score}/180</strong>
                </div>
              </div>
            `).join('')}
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
            <span class="badge badge-accent">Soal ${idx + 1} / ${total}</span>
            <span class="badge">${escapeHtml(q.type).toUpperCase()}</span>
          </div>
          <div class="row">
            <span class="badge badge-amber">⏱ <span id="quiz-timer">${formatTime(session.secondsLeft)}</span></span>
            <button class="btn btn-sm btn-soft" onclick="N4Go.modules.quiz.resetToMenu()">Keluar</button>
          </div>
        </div>

        <div class="card stack-md">
          ${q.type === 'choukai' ? `
            <div class="card-soft row-between">
              <div>
                <div class="text-sm" style="font-weight:700">🎧 Audio Choukai (ja-JP)</div>
                <div class="text-xs muted">Sisa putar ulang: <strong>${session.replaysLeft[idx]}x</strong></div>
              </div>
              <button class="btn btn-primary" ${session.replaysLeft[idx] <= 0 ? 'disabled' : ''} onclick="N4Go.modules.quiz.playChoukai()">🔊 Putar Audio</button>
            </div>
          ` : ''}

          <h3 class="h3 font-jp">${escapeHtml(q.q)}</h3>

          <div class="stack-sm">
            ${q.opts.map((opt, oi) => `
              <button class="option-btn font-jp ${chosen === oi ? 'selected' : ''}" onclick="N4Go.modules.quiz.selectAnswer(${oi})">
                <span class="option-num">${String.fromCharCode(65 + oi)}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `).join('')}
          </div>

          <div class="row-between" style="padding-top:8px; border-top:1px solid var(--border)">
            <button class="btn btn-outline" ${idx === 0 ? 'disabled' : ''} onclick="N4Go.modules.quiz.goTo(${idx - 1})">← Sebelumnya</button>
            <span class="text-xs muted">Terjawab: ${answeredCount}/${total}</span>
            ${idx < total - 1
              ? `<button class="btn btn-primary" onclick="N4Go.modules.quiz.goTo(${idx + 1})">Berikutnya →</button>`
              : `<button class="btn btn-success" onclick="N4Go.modules.quiz.finishQuiz()">✓ Selesaikan &amp; Nilai</button>`}
          </div>
        </div>
      </div>
    `;
  }

  function renderResults() {
    let correct = 0;
    session.questions.forEach((q, i) => { if (session.answers[i] === q.ans) correct += 1; });
    const { score180, passed } = calculateJlptScore(correct, session.questions.length);

    return `
      <div class="stack-lg">
        <div class="card card-accent" style="text-align:center">
          <span class="badge ${passed ? 'badge-success' : 'badge-rose'}">${passed ? '🎉 LULUS JLPT N4 (≥ 90/180)' : 'Belum Lulus (Target ≥ 90/180)'}</span>
          <div style="font-size:44px; font-weight:900; color:var(--accent); margin:8px 0">${score180} / 180</div>
          <div class="h4 muted">${correct} benar dari ${session.questions.length} soal</div>
          <div class="row-wrap" style="justify-content:center; margin-top:16px">
            <button class="btn btn-primary" onclick="N4Go.modules.quiz.startQuiz('${session.mode}')">↻ Ulangi Mode Ini</button>
            <button class="btn btn-outline" onclick="N4Go.modules.quiz.resetToMenu()">← Kembali ke Menu Quiz</button>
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
                <div class="font-jp text-sm" style="font-weight:700">${escapeHtml(q.q)}</div>
                <div class="text-xs font-jp">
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

  root.N4Go.modules.quiz = {
    render, calculateJlptScore, startQuiz, playChoukai, selectAnswer, goTo, finishQuiz, resetToMenu,
  };
})(typeof window !== 'undefined' ? window : globalThis);
