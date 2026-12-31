(function (root) {
  'use strict';

  root.HSKGo = root.HSKGo || {};
  const HSKGo = root.HSKGo;

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Beranda', short: 'Beranda', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>' },
    { id: 'pinyin', label: 'Pinyin & Nada', short: 'Pinyin', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/>' },
    { id: 'hanzi', label: 'Hanzi (300)', short: 'Hanzi', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>' },
    { id: 'vocab', label: 'Kosakata (500+)', short: 'Kosakata', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>' },
    { id: 'grammar', label: 'Tata Bahasa (50)', short: 'Yufa', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>' },
    { id: 'yuedu', label: 'Yuedu (阅读)', short: 'Yuedu', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"/>' },
    { id: 'tingli', label: 'Tingli (听力)', short: 'Tingli', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/>' },
    { id: 'quiz', label: 'Simulasi Ujian', short: 'Simulasi', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>' }
  ];

  const MOBILE_PRIMARY = ['dashboard', 'pinyin', 'hanzi', 'vocab'];
  const MOBILE_MORE = ['grammar', 'yuedu', 'tingli', 'quiz'];

  let currentTab = 'dashboard';
  let toastTimer = null;
  HSKGo.state = null;

  HSKGo.saveState = function () { HSKGo.storage.saveState(HSKGo.state); };

  HSKGo.showToast = function (msg) {
    const el = document.getElementById('toast');
    const msgEl = document.getElementById('toast-msg');
    if (!el || !msgEl) return;
    msgEl.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  };

  function applyTheme() {
    document.documentElement.classList.toggle('dark', Boolean(HSKGo.state.darkMode));
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = HSKGo.state.darkMode ? '☀️' : '🌙';
  }

  HSKGo.toggleDarkMode = function () {
    HSKGo.state.darkMode = !HSKGo.state.darkMode;
    applyTheme();
    HSKGo.saveState();
  };

  function updatePinyinButton() {
    const btn = document.getElementById('btn-toggle-pinyin');
    const label = document.getElementById('pinyin-label');
    if (!btn || !label) return;
    if (HSKGo.state.showPinyin) {
      btn.className = 'btn btn-sm btn-accent-soft';
      label.textContent = 'Pinyin: ON';
    } else {
      btn.className = 'btn btn-sm btn-outline';
      label.textContent = 'Pinyin: OFF';
    }
  }

  HSKGo.togglePinyinGuide = function () {
    HSKGo.state.showPinyin = !HSKGo.state.showPinyin;
    HSKGo.saveState();
    updatePinyinButton();
    HSKGo.renderCurrentTab();
  };

  HSKGo.setAudioRate = function (rate) {
    const applied = HSKGo.audio.setRate(rate);
    HSKGo.state.speechRate = applied;
    HSKGo.saveState();
    HSKGo.showToast(`Kecepatan audio Mandarin: ${applied}x`);
    if (currentTab === 'tingli') HSKGo.renderCurrentTab();
  };

  HSKGo.testAudio = function () {
    const ok = HSKGo.audio.speak('你好，欢迎学习新HSK三级标准', {
      onUnavailable: () => HSKGo.showToast('Audio TTS tidak tersedia di browser ini')
    });
    if (ok && !HSKGo.audio.hasChineseVoice()) {
      HSKGo.showToast('Suara zh-CN belum terpasang di OS (menggunakan suara default)');
    }
  };

  HSKGo.openMoreSheet = () => { const el = document.getElementById('mobile-more-sheet'); if (el) el.classList.add('open'); };
  HSKGo.closeMoreSheet = () => { const el = document.getElementById('mobile-more-sheet'); if (el) el.classList.remove('open'); };
  HSKGo.openBackupModal = () => { const el = document.getElementById('backup-modal'); if (el) el.classList.add('open'); };
  HSKGo.closeBackupModal = () => { const el = document.getElementById('backup-modal'); if (el) el.classList.remove('open'); };
  HSKGo.openResetModal = () => { const el = document.getElementById('reset-modal'); if (el) el.classList.add('open'); };
  HSKGo.closeResetModal = () => { const el = document.getElementById('reset-modal'); if (el) el.classList.remove('open'); };

  HSKGo.handleExportBackup = function () {
    const json = HSKGo.storage.exportProgressJson(HSKGo.state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hsk30go-backup-${HSKGo.storage.getTodayStr()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    HSKGo.showToast('File backup HSK3.0 berhasil diunduh');
  };

  HSKGo.handleImportBackup = function (inputEl) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      const res = HSKGo.storage.importProgressJson(String(reader.result || ''), HSKGo.state);
      inputEl.value = '';
      if (!res.ok) { HSKGo.showToast(res.error || 'Gagal memulihkan backup'); return; }
      HSKGo.state = res.state;
      HSKGo.saveState();
      applyTheme();
      updatePinyinButton();
      const rateSel = document.getElementById('audio-rate-select');
      if (rateSel) rateSel.value = String(HSKGo.state.speechRate);
      HSKGo.audio.setRate(HSKGo.state.speechRate);
      HSKGo.closeBackupModal();
      renderNavigation();
      HSKGo.renderCurrentTab();
      HSKGo.showToast('Progres berhasil dipulihkan!');
    };
    reader.readAsText(file);
  };

  HSKGo.confirmResetProgress = function () {
    HSKGo.state = HSKGo.storage.resetState(HSKGo.state);
    HSKGo.closeResetModal();
    renderNavigation();
    HSKGo.renderCurrentTab();
    HSKGo.showToast('Semua progres berhasil direset');
  };

  function renderNavigation() {
    const desktopNav = document.getElementById('desktop-nav');
    const mobileNav = document.getElementById('mobile-nav');
    const moreLinks = document.getElementById('mobile-more-links');
    const streakEl = document.getElementById('sidebar-streak');
    const titleEl = document.getElementById('header-title');

    if (streakEl) streakEl.textContent = `${HSKGo.state.streak} Hari`;
    const activeItem = NAV_ITEMS.find((i) => i.id === currentTab);
    if (titleEl && activeItem) titleEl.textContent = activeItem.label;

    if (desktopNav) {
      desktopNav.innerHTML = NAV_ITEMS.map((item) => `
        <button class="nav-item ${item.id === currentTab ? 'active' : ''}" onclick="HSKGo.switchTab('${item.id}')">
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
          <button class="mobile-nav-btn ${item.id === currentTab ? 'active' : ''}" onclick="HSKGo.switchTab('${item.id}')">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${item.icon}</svg>
            <span>${item.short}</span>
          </button>
        `;
      }).join('');
      mobileNav.innerHTML = primaryHtml + `
        <button class="mobile-nav-btn ${moreActive ? 'active' : ''}" onclick="HSKGo.openMoreSheet()">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
          <span>Lainnya</span>
        </button>
      `;
    }

    if (moreLinks) {
      moreLinks.innerHTML = MOBILE_MORE.map((id) => {
        const item = NAV_ITEMS.find((n) => n.id === id);
        return `
          <button class="btn ${item.id === currentTab ? 'btn-primary' : 'btn-soft'}" style="justify-content:flex-start" onclick="HSKGo.closeMoreSheet(); HSKGo.switchTab('${item.id}')">
            <span>${item.label}</span>
          </button>
        `;
      }).join('');
    }
  }

  HSKGo.switchTab = function (tabId) {
    if (HSKGo.modules.quiz) HSKGo.modules.quiz.stopTimer();
    if (HSKGo.audio) HSKGo.audio.stop();
    currentTab = tabId;
    renderNavigation();
    HSKGo.renderCurrentTab();
    if (typeof window.scrollTo === 'function') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  HSKGo.renderCurrentTab = function () {
    const el = document.getElementById('app-content');
    if (!el) return;
    const mod = HSKGo.modules[currentTab];
    if (mod && typeof mod.render === 'function') mod.render(el);
  };

  function registerServiceWorker() {
    if (
      typeof navigator !== 'undefined' &&
      'serviceWorker' in navigator &&
      (location.protocol === 'http:' || location.protocol === 'https:')
    ) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  function init() {
    HSKGo.state = HSKGo.storage.loadState();
    HSKGo.audio.setRate(HSKGo.state.speechRate || 0.9);
    const rateSel = document.getElementById('audio-rate-select');
    if (rateSel) rateSel.value = String(HSKGo.state.speechRate || 0.9);

    applyTheme();
    updatePinyinButton();
    renderNavigation();
    HSKGo.renderCurrentTab();
    registerServiceWorker();

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (HSKGo.modules.hanzi) HSKGo.modules.hanzi.closeModal();
        HSKGo.closeBackupModal();
        HSKGo.closeResetModal();
        HSKGo.closeMoreSheet();
      } else if (e.code === 'Space' && currentTab === 'vocab' && HSKGo.modules.vocab.isFlashcardView()) {
        const tag = (e.target && e.target.tagName) || '';
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT' && tag !== 'BUTTON') {
          e.preventDefault();
          HSKGo.modules.vocab.flipFlashcard();
        }
      }
    });
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', init);
  }
})(typeof window !== 'undefined' ? window : globalThis);
