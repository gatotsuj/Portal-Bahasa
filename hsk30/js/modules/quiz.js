(function (root) {
  'use strict';

  root.HSKGo = root.HSKGo || {};
  root.HSKGo.modules = root.HSKGo.modules || {};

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

  function calculateHskScore(correct, total) {
    if (!total) return { pct: 0, hskScore: 0, passed: false };
    const pct = Math.round((correct / total) * 100);
    const hskScore = Math.round((correct / total) * 200);
    return { pct, hskScore, passed: hskScore >= 120 };
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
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
    if (root.HSKGo.audio) root.HSKGo.audio.stop();
    const all = root.HSKData.QUIZ_DATA || [];
    let pool = [];
    let count = 15;
    let duration = 480;

    if (mode === 'listening') { pool = all.filter((q) => q.type === 'listening'); count = 15; duration = 600; }
    else if (mode === 'vocab') { pool = all.filter((q) => q.type === 'vocab'); count = 15; duration = 480; }
    else if (mode === 'grammar') { pool = all.filter((q) => q.type === 'grammar'); count = 15; duration = 480; }
    else if (mode === 'full') { pool = [...all]; count = 40; duration = 1500; }
    else { pool = [...all]; count = 20; duration = 720; }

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

    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function selectAnswer(idx) {
    quizState.answers[quizState.currentIndex] = idx;
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function go(delta) {
    const next = quizState.currentIndex + delta;
    if (next >= 0 && next < quizState.questions.length) {
      if (root.HSKGo.audio) root.HSKGo.audio.stop();
      quizState.currentIndex = next;
      if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
    }
  }

  function finish() {
    stopTimer();
    if (root.HSKGo.audio) root.HSKGo.audio.stop();
    quizState.finished = true;

    let score = 0;
    quizState.questions.forEach((q, i) => { if (quizState.answers[i] === q.ans) score += 1; });
    const res = calculateHskScore(score, quizState.questions.length);

    const names = { listening: 'Listening (听力)', vocab: 'Vocab & Hanzi', grammar: 'Grammar & Reading', mini: 'Mini Mock Test', full: 'Full Mock Test HSK 1' };
    const state = root.HSKGo.state;
    state.quizHistory.unshift({
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
      mode: names[quizState.mode] || 'Simulasi HSK',
      score,
      total: quizState.questions.length,
      hskScore: res.hskScore,
      passed: res.passed
    });
    if (state.quizHistory.length > 15) state.quizHistory.pop();
    if (root.HSKGo.saveState) root.HSKGo.saveState();
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function backToMenu() {
    stopTimer();
    quizState.finished = false;
    if (root.HSKGo.renderCurrentTab) root.HSKGo.renderCurrentTab();
  }

  function render(el) {
    const state = root.HSKGo.state;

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
            <span class="badge badge-indigo" style="width:fit-content">${q.type === 'listening' ? 'Listening (听力)' : q.type === 'vocab' ? 'Vocab & Hanzi' : 'Grammar & Reading'}</span>

            ${q.audio ? `
              <div class="card-soft row-between">
                <span class="text-xs muted">Dengarkan audio Mandarin (zh-CN):</span>
                <button class="btn btn-sm btn-primary" onclick="HSKGo.audio.speak('${q.audio.replace(/'/g, "\\'")}')">🔊 Putar Audio Soal</button>
              </div>
            ` : ''}

            <h3 class="h3 font-zh" style="line-height:1.6">${q.q}</h3>

            <div class="stack-sm">
              ${q.opts.map((opt, idx) => `
                <button class="option-btn font-zh ${chosen === idx ? 'selected' : ''}" onclick="HSKGo.modules.quiz.selectAnswer(${idx})">
                  <span class="option-num">${idx + 1}</span>
                  <span>${opt}</span>
                </button>
              `).join('')}
            </div>

            <div class="row-between" style="padding-top:14px; border-top:1px solid var(--border)">
              <button class="btn btn-outline btn-sm" ${quizState.currentIndex === 0 ? 'disabled' : ''} onclick="HSKGo.modules.quiz.go(-1)">← Sebelumnya</button>
              ${isLast
                ? '<button class="btn btn-primary" onclick="HSKGo.modules.quiz.finish()">Selesai &amp; Lihat Nilai</button>'
                : '<button class="btn btn-dark" onclick="HSKGo.modules.quiz.go(1)">Selanjutnya →</button>'}
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (quizState.finished) {
      let score = 0;
      quizState.questions.forEach((q, i) => { if (quizState.answers[i] === q.ans) score += 1; });
      const res = calculateHskScore(score, quizState.questions.length);

      el.innerHTML = `
        <div class="stack-lg" style="max-width:740px; margin:0 auto">
          <div class="card stack-sm" style="text-align:center">
            <span class="badge ${res.passed ? 'badge-success' : 'badge-accent'}" style="margin:0 auto">
              ${res.passed ? '🎉 LULUS STANDAR HSK 3.0 BAND 1' : '💪 BELUM LULUS — TERUS BERLATIH'}
            </span>
            <div style="font-size:40px; font-weight:800">${res.hskScore} <span class="text-sm muted">/ 200</span></div>
            <p class="text-sm muted" style="margin:0">Benar ${score} dari ${quizState.questions.length} soal (${res.pct}%). Standar kelulusan: 120/200.</p>
            <div style="margin-top:8px"><button class="btn btn-dark" onclick="HSKGo.modules.quiz.backToMenu()">Kembali ke Menu Simulasi</button></div>
          </div>

          <div class="stack-sm">
            <h4 class="h4">Pembahasan Lengkap</h4>
            ${quizState.questions.map((q, i) => {
              const ua = quizState.answers[i];
              const ok = ua === q.ans;
              return `
                <div class="card card-sm ${ok ? 'card-done' : ''} stack-sm">
                  <div class="row-between">
                    <span class="font-zh text-sm" style="font-weight:700">${i + 1}. ${q.q}</span>
                    <span class="badge ${ok ? 'badge-success' : 'badge-accent'}">${ok ? '✓ Benar' : '✗ Salah'}</span>
                  </div>
                  ${q.audio ? `<div class="text-xs muted font-zh">Transkrip: ${q.audio}</div>` : ''}
                  <div class="text-xs muted">
                    Jawabanmu: <strong class="font-zh">${ua !== null ? q.opts[ua] : 'Kosong'}</strong> •
                    Kunci: <strong class="font-zh text-success">${q.opts[q.ans]}</strong>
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
            <span class="text-xs text-accent" style="font-weight:800">15 Soal • 10 Menit</span>
            <h3 class="h3">Listening (听力)</h3>
            <p class="text-xs muted" style="margin:0; flex:1">Latihan mendengarkan kalimat Mandarin berbasis TTS zh-CN offline.</p>
            <button class="btn btn-dark btn-block" onclick="HSKGo.modules.quiz.start('listening')">Mulai Listening</button>
          </div>
          <div class="card stack-sm">
            <span class="text-xs text-indigo" style="font-weight:800">15 Soal • 8 Menit</span>
            <h3 class="h3">Vocab &amp; Hanzi</h3>
            <p class="text-xs muted" style="margin:0; flex:1">Pinyin, arti kosakata, lawan kata, dan kata bantu bilangan Band 1.</p>
            <button class="btn btn-dark btn-block" onclick="HSKGo.modules.quiz.start('vocab')">Mulai Vocab</button>
          </div>
          <div class="card stack-sm">
            <span class="text-xs text-success" style="font-weight:800">15 Soal • 8 Menit</span>
            <h3 class="h3">Grammar &amp; Reading</h3>
            <p class="text-xs muted" style="margin:0; flex:1">Tata bahasa Yufa, partikel, urutan kalimat, dan bacaan singkat.</p>
            <button class="btn btn-dark btn-block" onclick="HSKGo.modules.quiz.start('grammar')">Mulai Grammar</button>
          </div>
        </div>

        <div class="grid grid-2">
          <div class="card card-accent stack-sm">
            <span class="text-xs text-accent" style="font-weight:800">20 Soal • 12 Menit • Campuran</span>
            <h3 class="h3">Mini HSK 3.0 Mock Test</h3>
            <p class="text-xs muted" style="margin:0">Simulasi cepat campuran Listening, Vocab, dan Grammar dengan skor skala 0–200.</p>
            <button class="btn btn-primary btn-block" onclick="HSKGo.modules.quiz.start('mini')">Mulai Mini Mock Test</button>
          </div>
          <div class="card card-accent stack-sm">
            <span class="text-xs text-indigo" style="font-weight:800">40 Soal • 25 Menit • Lengkap</span>
            <h3 class="h3">Full HSK 3.0 Band 1 Mock Test</h3>
            <p class="text-xs muted" style="margin:0">Simulasi penuh 40 soal acak standar kelulusan 120/200.</p>
            <button class="btn btn-primary btn-block" onclick="HSKGo.modules.quiz.start('full')">Mulai Full Mock Test</button>
          </div>
        </div>

        <div class="card stack-sm">
          <h3 class="h3">Riwayat Simulasi Terakhir</h3>
          ${state.quizHistory.length === 0
            ? '<p class="text-sm muted" style="margin:0">Belum ada riwayat simulasi. Pilih salah satu mode di atas!</p>'
            : `<div class="stack-sm">${state.quizHistory.map((h) => `
                <div class="card-soft row-between">
                  <div><div class="text-sm" style="font-weight:700">${h.mode}</div><div class="text-xxs muted">${h.date}</div></div>
                  <div style="text-align:right">
                    <div class="text-sm ${h.passed ? 'text-success' : 'text-accent'}" style="font-weight:800">${h.hskScore || Math.round((h.score / h.total) * 200)}/200 (${h.score}/${h.total})</div>
                    <span class="text-xxs ${h.passed ? 'text-success' : 'text-accent'}" style="font-weight:800; text-transform:uppercase">${h.passed ? 'Lulus' : 'Belum Lulus'}</span>
                  </div>
                </div>
              `).join('')}</div>`}
        </div>
      </div>
    `;
  }

  root.HSKGo.modules.quiz = { calculateHskScore, start, selectAnswer, go, finish, backToMenu, stopTimer, render };
})(typeof window !== 'undefined' ? window : globalThis);
