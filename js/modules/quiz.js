(function (root) {
  'use strict';

  root.N5Go = root.N5Go || {};
  root.N5Go.modules = root.N5Go.modules || {};

  let quizState = {
    active: false,
    finished: false,
    mode: 'mini',
    questions: [],
    currentIndex: 0,
    answers: [],
    timerSec: 0,
    timerInterval: null
  };

  function calculateJlptScore(correct, total) {
    if (!total) return { pct: 0, jlptScore: 0, passed: false };
    const pct = Math.round((correct / total) * 100);
    const jlptScore = Math.round((correct / total) * 180);
    return { pct, jlptScore, passed: jlptScore >= 80 };
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function stopTimer() {
    if (quizState.timerInterval) {
      clearInterval(quizState.timerInterval);
      quizState.timerInterval = null;
    }
    quizState.active = false;
  }

  function start(mode) {
    stopTimer();
    const all = root.N5Data.QUIZ_DATA || [];
    let pool = [];
    let count = 15;
    let duration = 480;

    if (mode === 'mojigoi') {
      pool = all.filter((q) => q.type === 'mojigoi');
      count = 15; duration = 480;
    } else if (mode === 'bunpou') {
      pool = all.filter((q) => q.type === 'bunpou');
      count = 15; duration = 480;
    } else if (mode === 'dokkai_choukai') {
      pool = all.filter((q) => q.type === 'dokkai' || q.type === 'choukai');
      count = 12; duration = 600;
    } else if (mode === 'full') {
      pool = [...all];
      count = 40; duration = 1500;
    } else {
      pool = [...all];
      count = 20; duration = 720;
    }

    pool = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(count, pool.length));

    quizState = {
      active: true,
      finished: false,
      mode,
      questions: pool,
      currentIndex: 0,
      answers: new Array(pool.length).fill(null),
      timerSec: duration,
      timerInterval: null
    };

    quizState.timerInterval = setInterval(() => {
      quizState.timerSec -= 1;
      const el = document.getElementById('quiz-timer');
      if (el) el.textContent = `⏱ ${formatTime(quizState.timerSec)}`;
      if (quizState.timerSec <= 0) finish();
    }, 1000);

    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function selectAnswer(optIdx) {
    quizState.answers[quizState.currentIndex] = optIdx;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function go(delta) {
    const next = quizState.currentIndex + delta;
    if (next >= 0 && next < quizState.questions.length) {
      quizState.currentIndex = next;
      if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
    }
  }

  function finish() {
    stopTimer();
    quizState.finished = true;

    let score = 0;
    quizState.questions.forEach((q, i) => {
      if (quizState.answers[i] === q.ans) score += 1;
    });
    const res = calculateJlptScore(score, quizState.questions.length);

    const modeNames = {
      mojigoi: 'Moji-Goi',
      bunpou: 'Bunpou',
      dokkai_choukai: 'Dokkai & Choukai',
      mini: 'Mini Mock Test',
      full: 'Full Mock Test N5'
    };

    const state = root.N5Go.state;
    state.quizHistory.unshift({
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
      mode: modeNames[quizState.mode] || 'Simulasi N5',
      score,
      total: quizState.questions.length,
      jlptScore: res.jlptScore,
      passed: res.passed
    });
    if (state.quizHistory.length > 15) state.quizHistory.pop();
    if (root.N5Go.saveState) root.N5Go.saveState();
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function backToMenu() {
    stopTimer();
    quizState.finished = false;
    if (root.N5Go.renderCurrentTab) root.N5Go.renderCurrentTab();
  }

  function typeLabel(t) {
    if (t === 'mojigoi') return 'Moji-Goi (Huruf & Kosakata)';
    if (t === 'bunpou') return 'Bunpou (Tata Bahasa)';
    if (t === 'dokkai') return 'Dokkai (Pemahaman Bacaan)';
    return 'Choukai (Mendengarkan)';
  }

  function render(el) {
    const state = root.N5Go.state;

    if (quizState.active) {
      const q = quizState.questions[quizState.currentIndex];
      const chosen = quizState.answers[quizState.currentIndex];
      const isLast = quizState.currentIndex === quizState.questions.length - 1;

      el.innerHTML = `
        <div class="stack-md" style="max-width:680px; margin:0 auto">
          <div class="card card-sm row-between">
            <span class="text-xs muted" style="font-weight:800; text-transform:uppercase">Soal ${quizState.currentIndex + 1} / ${quizState.questions.length}</span>
            <span id="quiz-timer" class="font-mono text-accent" style="font-weight:800">⏱ ${formatTime(quizState.timerSec)}</span>
          </div>

          <div class="card stack-md">
            <span class="badge badge-indigo" style="width:fit-content">${typeLabel(q.type)}</span>

            ${q.passage ? `
              <div class="card-soft font-jp" style="font-size:15px; line-height:1.7">${q.passage}</div>
            ` : ''}

            ${q.audioText ? `
              <div class="card-soft row-between">
                <span class="text-xs muted">Dengarkan audio soal dengan saksama:</span>
                <button class="btn btn-sm btn-primary" onclick="N5Go.audio.speak('${q.audioText.replace(/'/g, "\\'")}')">🔊 Putar Audio Soal</button>
              </div>
            ` : ''}

            <h3 class="h3 font-jp" style="line-height:1.6">${q.q}</h3>

            <div class="stack-sm">
              ${q.opts.map((opt, idx) => `
                <button class="option-btn font-jp ${chosen === idx ? 'selected' : ''}" onclick="N5Go.modules.quiz.selectAnswer(${idx})">
                  <span class="option-num">${idx + 1}</span>
                  <span>${opt}</span>
                </button>
              `).join('')}
            </div>

            <div class="row-between" style="padding-top:14px; border-top:1px solid var(--border)">
              <button class="btn btn-outline btn-sm" ${quizState.currentIndex === 0 ? 'disabled' : ''} onclick="N5Go.modules.quiz.go(-1)">← Sebelumnya</button>
              ${isLast ? `
                <button class="btn btn-primary" onclick="N5Go.modules.quiz.finish()">Selesai &amp; Lihat Nilai</button>
              ` : `
                <button class="btn btn-dark" onclick="N5Go.modules.quiz.go(1)">Selanjutnya →</button>
              `}
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (quizState.finished) {
      let score = 0;
      quizState.questions.forEach((q, i) => { if (quizState.answers[i] === q.ans) score += 1; });
      const res = calculateJlptScore(score, quizState.questions.length);

      el.innerHTML = `
        <div class="stack-lg" style="max-width:740px; margin:0 auto">
          <div class="card stack-sm" style="text-align:center">
            <span class="badge ${res.passed ? 'badge-success' : 'badge-accent'}" style="margin:0 auto">
              ${res.passed ? '🎉 LULUS STANDAR JLPT N5' : '💪 BELUM LULUS — TERUS BERLATIH'}
            </span>
            <div style="font-size:40px; font-weight:800">${res.jlptScore} <span class="text-sm muted">/ 180</span></div>
            <p class="text-sm muted" style="margin:0">Benar ${score} dari ${quizState.questions.length} soal (${res.pct}%). Standar kelulusan N5: 80/180.</p>
            <div style="margin-top:8px">
              <button class="btn btn-dark" onclick="N5Go.modules.quiz.backToMenu()">Kembali ke Menu Simulasi</button>
            </div>
          </div>

          <div class="stack-sm">
            <h4 class="h4">Pembahasan Lengkap</h4>
            ${quizState.questions.map((q, i) => {
              const ua = quizState.answers[i];
              const ok = ua === q.ans;
              return `
                <div class="card card-sm ${ok ? 'card-done' : ''} stack-sm">
                  <div class="row-between">
                    <span class="font-jp text-sm" style="font-weight:700">${i + 1}. ${q.q}</span>
                    <span class="badge ${ok ? 'badge-success' : 'badge-accent'}">${ok ? '✓ Benar' : '✗ Salah'}</span>
                  </div>
                  ${q.audioText ? `<div class="text-xs muted font-jp">Transkrip: ${q.audioText}</div>` : ''}
                  <div class="text-xs muted">
                    Jawabanmu: <strong class="font-jp">${ua !== null ? q.opts[ua] : 'Kosong'}</strong> •
                    Kunci: <strong class="font-jp text-success">${q.opts[q.ans]}</strong>
                  </div>
                  <div class="card-soft text-xs">${q.exp}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
      return;
    }

    el.innerHTML = `
      <div class="stack-lg">
        <div class="grid grid-3">
          <div class="card stack-sm">
            <span class="text-xs text-accent" style="font-weight:800">15 Soal • 8 Menit</span>
            <h3 class="h3">Latihan Moji-Goi</h3>
            <p class="text-xs muted" style="margin:0; flex:1">Cara baca Kanji, pemilihan huruf, lawan kata, dan kosakata N5.</p>
            <button class="btn btn-dark btn-block" onclick="N5Go.modules.quiz.start('mojigoi')">Mulai Moji-Goi</button>
          </div>

          <div class="card stack-sm">
            <span class="text-xs text-indigo" style="font-weight:800">15 Soal • 8 Menit</span>
            <h3 class="h3">Latihan Bunpou</h3>
            <p class="text-xs muted" style="margin:0; flex:1">Partikel, konjugasi kata kerja/sifat, dan pola kalimat wajib N5.</p>
            <button class="btn btn-dark btn-block" onclick="N5Go.modules.quiz.start('bunpou')">Mulai Bunpou</button>
          </div>

          <div class="card stack-sm">
            <span class="text-xs text-success" style="font-weight:800">12 Soal • 10 Menit</span>
            <h3 class="h3">Dokkai &amp; Choukai</h3>
            <p class="text-xs muted" style="margin:0; flex:1">Pemahaman bacaan mini dan latihan mendengarkan soal audio.</p>
            <button class="btn btn-dark btn-block" onclick="N5Go.modules.quiz.start('dokkai_choukai')">Mulai Baca &amp; Dengar</button>
          </div>
        </div>

        <div class="grid grid-2">
          <div class="card card-accent stack-sm">
            <span class="text-xs text-accent" style="font-weight:800">20 Soal • 12 Menit • Campuran</span>
            <h3 class="h3">Mini JLPT N5 Mock Test</h3>
            <p class="text-xs muted" style="margin:0">Simulasi cepat mencakup semua sesi (Moji-Goi, Bunpou, Dokkai, Choukai) dengan skor 0–180.</p>
            <button class="btn btn-primary btn-block" onclick="N5Go.modules.quiz.start('mini')">Mulai Mini Mock Test</button>
          </div>

          <div class="card card-accent stack-sm">
            <span class="text-xs text-indigo" style="font-weight:800">40 Soal • 25 Menit • Lengkap</span>
            <h3 class="h3">Full JLPT N5 Mock Test</h3>
            <p class="text-xs muted" style="margin:0">Uji ketahanan penuh sebelum hari-H ujian dengan 40 soal acak standar N5.</p>
            <button class="btn btn-primary btn-block" onclick="N5Go.modules.quiz.start('full')">Mulai Full Mock Test</button>
          </div>
        </div>

        <div class="card stack-sm">
          <h3 class="h3">Riwayat Simulasi Terakhir</h3>
          ${state.quizHistory.length === 0 ? `
            <p class="text-sm muted" style="margin:0">Belum ada riwayat simulasi. Pilih salah satu mode di atas untuk mulai!</p>
          ` : `
            <div class="stack-sm">
              ${state.quizHistory.map((h) => `
                <div class="card-soft row-between">
                  <div>
                    <div class="text-sm" style="font-weight:700">${h.mode}</div>
                    <div class="text-xxs muted">${h.date}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="text-sm ${h.passed ? 'text-success' : 'text-accent'}" style="font-weight:800">${h.jlptScore}/180 (${h.score}/${h.total})</div>
                    <span class="text-xxs ${h.passed ? 'text-success' : 'text-accent'}" style="font-weight:800; text-transform:uppercase">${h.passed ? 'Lulus' : 'Belum Lulus'}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      </div>
    `;
  }

  root.N5Go.modules.quiz = {
    calculateJlptScore,
    start,
    selectAnswer,
    go,
    finish,
    backToMenu,
    stopTimer,
    render
  };
})(typeof window !== 'undefined' ? window : globalThis);
