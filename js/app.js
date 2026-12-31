(function (root) {
  'use strict';

  root.N5Go = root.N5Go || {};
  const N5Go = root.N5Go;

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Beranda', short: 'Beranda', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>' },
    { id: 'kana', label: 'Kana (あ/ア)', short: 'Kana', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/>' },
    { id: 'kanji', label: 'Kanji N5 (103)', short: 'Kanji', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>' },
    { id: 'vocab', label: 'Kosakata & SRS', short: 'Kosakata', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>' },
    { id: 'grammar', label: 'Tata Bahasa', short: 'Bunpou', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>' },
    { id: 'dokkai', label: 'Dokkai (Bacaan)', short: 'Dokkai', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"/>' },
    { id: 'choukai', label: 'Choukai (Dengar)', short: 'Choukai', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/>' },
    { id: 'quiz', label: 'Simulasi Ujian', short: 'Simulasi', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>' }
  ];

  const MOBILE_PRIMARY = ['dashboard', 'kana', 'kanji', 'vocab'];
  const MOBILE_MORE = ['grammar', 'dokkai', 'choukai', 'quiz'];

  let currentTab = 'dashboard';
  let toastTimer = null;

  N5Go.state = null;

  N5Go.saveState = function () {
    N5Go.storage.saveState(N5Go.state);
  };

  N5Go.showToast = function (msg) {
    const el = document.getElementById('toast');
    const msgEl = document.getElementById('toast-msg');
    if (!el || !msgEl) return;
    msgEl.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  };

  function applyTheme() {
    document.documentElement.classList.toggle('dark', Boolean(N5Go.state.darkMode));
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = N5Go.state.darkMode ? '☀️' : '🌙';
  }

  N5Go.toggleDarkMode = function () {
    N5Go.state.darkMode = !N5Go.state.darkMode;
    applyTheme();
    N5Go.saveState();
    if (currentTab === 'kana') N5Go.renderCurrentTab();
  };

  function updateReadingButton() {
    const btn = document.getElementById('btn-toggle-reading');
    const label = document.getElementById('reading-label');
    if (!btn || !label) return;
    if (N5Go.state.showReading) {
      btn.className = 'btn btn-sm btn-accent-soft';
      label.textContent = 'Furigana: ON';
    } else {
      btn.className = 'btn btn-sm btn-outline';
      label.textContent = 'Furigana: OFF';
    }
  }

  N5Go.toggleReadingGuide = function () {
    N5Go.state.showReading = !N5Go.state.showReading;
    N5Go.saveState();
    updateReadingButton();
    N5Go.renderCurrentTab();
  };

  N5Go.setAudioRate = function (rate) {
    const applied = N5Go.audio.setRate(rate);
    N5Go.state.audioRate = applied;
    N5Go.saveState();
    N5Go.showToast(`Kecepatan audio: ${applied}x`);
  };

  N5Go.testAudio = function () {
    const ok = N5Go.audio.speak('こんにちは、がんばりましょう', {
      onUnavailable: () => N5Go.showToast('Audio TTS tidak tersedia di browser ini')
    });
    if (ok && !N5Go.audio.hasJapaneseVoice()) {
      N5Go.showToast('Suara ja-JP belum terpasang di OS (menggunakan suara default)');
    }
  };

  N5Go.openMoreSheet = function () {
    const el = document.getElementById('mobile-more-sheet');
    if (el) el.classList.add('open');
  };

  N5Go.closeMoreSheet = function () {
    const el = document.getElementById('mobile-more-sheet');
    if (el) el.classList.remove('open');
  };

  N5Go.openBackupModal = function () {
    const el = document.getElementById('backup-modal');
    if (el) el.classList.add('open');
  };

  N5Go.closeBackupModal = function () {
    const el = document.getElementById('backup-modal');
    if (el) el.classList.remove('open');
  };

  N5Go.handleExportBackup = function () {
    const json = N5Go.storage.exportProgressJson(N5Go.state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `n5go-backup-${N5Go.storage.getTodayStr()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    N5Go.showToast('File backup berhasil diunduh');
  };

  N5Go.handleImportBackup = function (inputEl) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      const res = N5Go.storage.importProgressJson(String(reader.result || ''), N5Go.state);
      inputEl.value = '';
      if (!res.ok) {
        N5Go.showToast(res.error || 'Gagal memulihkan backup');
        return;
      }
      N5Go.state = res.state;
      N5Go.saveState();
      applyTheme();
      updateReadingButton();
      const rateSel = document.getElementById('audio-rate-select');
      if (rateSel) rateSel.value = String(N5Go.state.audioRate);
      N5Go.audio.setRate(N5Go.state.audioRate);
      N5Go.closeBackupModal();
      renderNavigation();
      N5Go.renderCurrentTab();
      N5Go.showToast('Progres berhasil dipulihkan!');
    };
    reader.readAsText(file);
  };

  N5Go.openResetModal = function () {
    const el = document.getElementById('reset-modal');
    if (el) el.classList.add('open');
  };

  N5Go.closeResetModal = function () {
    const el = document.getElementById('reset-modal');
    if (el) el.classList.remove('open');
  };

  N5Go.confirmResetProgress = function () {
    N5Go.state = N5Go.storage.resetState(N5Go.state);
    N5Go.closeResetModal();
    renderNavigation();
    N5Go.renderCurrentTab();
    N5Go.showToast('Semua progres berhasil direset');
  };

  function renderNavigation() {
    const desktopNav = document.getElementById('desktop-nav');
    const mobileNav = document.getElementById('mobile-nav');
    const moreLinks = document.getElementById('mobile-more-links');
    const streakEl = document.getElementById('sidebar-streak');
    const titleEl = document.getElementById('header-title');

    if (streakEl) streakEl.textContent = `${N5Go.state.streak} Hari`;
    const activeItem = NAV_ITEMS.find((i) => i.id === currentTab);
    if (titleEl && activeItem) titleEl.textContent = activeItem.label;

    if (desktopNav) {
      desktopNav.innerHTML = NAV_ITEMS.map((item) => `
        <button class="nav-item ${item.id === currentTab ? 'active' : ''}" onclick="N5Go.switchTab('${item.id}')">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${item.icon}</svg>
          <span>${item.label}</span>
        </button>
      `).join('');
    }

    if (mobileNav) {
      const moreActive = MOBILE_MORE.includes(currentTab);
      const primaryHtml = MOBILE_PRIMARY.map((id) => {
        const item = NAV_ITEMS.find((n) => n.id === id);
        return `
          <button class="mobile-nav-btn ${item.id === currentTab ? 'active' : ''}" onclick="N5Go.switchTab('${item.id}')">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${item.icon}</svg>
            <span>${item.short}</span>
          </button>
        `;
      }).join('');

      mobileNav.innerHTML = primaryHtml + `
        <button class="mobile-nav-btn ${moreActive ? 'active' : ''}" onclick="N5Go.openMoreSheet()">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
          <span>Lainnya</span>
        </button>
      `;
    }

    if (moreLinks) {
      moreLinks.innerHTML = MOBILE_MORE.map((id) => {
        const item = NAV_ITEMS.find((n) => n.id === id);
        return `
          <button class="btn ${item.id === currentTab ? 'btn-primary' : 'btn-soft'}" style="justify-content:flex-start" onclick="N5Go.closeMoreSheet(); N5Go.switchTab('${item.id}')">
            <span>${item.label}</span>
          </button>
        `;
      }).join('');
    }
  }

  N5Go.switchTab = function (tabId) {
    if (N5Go.modules.quiz) N5Go.modules.quiz.stopTimer();
    if (N5Go.audio) N5Go.audio.stop();
    currentTab = tabId;
    renderNavigation();
    N5Go.renderCurrentTab();
    if (typeof window.scrollTo === 'function') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  N5Go.renderCurrentTab = function () {
    const el = document.getElementById('app-content');
    if (!el) return;
    const mod = N5Go.modules[currentTab];
    if (mod && typeof mod.render === 'function') {
      mod.render(el);
    }
  };

  function registerServiceWorker() {
    if (
      typeof navigator !== 'undefined' &&
      'serviceWorker' in navigator &&
      (location.protocol === 'http:' || location.protocol === 'https:')
    ) {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Offline SW registration optional on unsupported contexts
      });
    }
  }

  function init() {
    N5Go.state = N5Go.storage.loadState();
    N5Go.audio.setRate(N5Go.state.audioRate || 0.9);
    const rateSel = document.getElementById('audio-rate-select');
    if (rateSel) rateSel.value = String(N5Go.state.audioRate || 0.9);

    applyTheme();
    updateReadingButton();
    renderNavigation();
    N5Go.renderCurrentTab();
    registerServiceWorker();

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (N5Go.modules.kanji) N5Go.modules.kanji.closeModal();
        N5Go.closeBackupModal();
        N5Go.closeResetModal();
        N5Go.closeMoreSheet();
      } else if (e.code === 'Space' && currentTab === 'vocab' && N5Go.modules.vocab.isFlashcardView()) {
        const tag = (e.target && e.target.tagName) || '';
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
          e.preventDefault();
          N5Go.modules.vocab.flipFlashcard();
        }
      }
    });
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', init);
  }
})(typeof window !== 'undefined' ? window : globalThis);
