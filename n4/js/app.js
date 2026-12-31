(function (root) {
  'use strict';
  root.N4Go = root.N4Go || {};

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Beranda N4', short: 'Beranda', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>' },
    { id: 'kanji', label: 'Kanji N4', short: 'Kanji', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h7"/>' },
    { id: 'vocab', label: 'Kosakata & SRS', short: 'Vocab', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>' },
    { id: 'grammar', label: 'Bunpou & Konjugasi', short: 'Bunpou', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>' },
    { id: 'dokkai', label: 'Dokkai (Membaca)', short: 'Dokkai', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>' },
    { id: 'choukai', label: 'Choukai (Menyimak)', short: 'Choukai', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/>' },
    { id: 'quiz', label: 'Simulasi JLPT N4', short: 'Simulasi', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>' },
  ];

  const MOBILE_PRIMARY = ['dashboard', 'kanji', 'vocab', 'grammar'];
  const MOBILE_MORE = ['dokkai', 'choukai', 'quiz'];

  let currentTab = 'dashboard';
  let toastTimer = null;

  function showToast(msg) {
    const el = root.document.getElementById('toast');
    const txt = root.document.getElementById('toast-msg');
    if (!el || !txt) return;
    txt.textContent = msg;
    el.classList.add('show');
    root.clearTimeout(toastTimer);
    toastTimer = root.setTimeout(() => el.classList.remove('show'), 2200);
  }

  function applyTheme() {
    root.document.documentElement.classList.toggle('dark', Boolean(root.N4Go.state.darkMode));
    const icon = root.document.getElementById('theme-icon');
    if (icon) icon.textContent = root.N4Go.state.darkMode ? '☀️' : '🌙';
  }

  function syncTopbarControls() {
    root.N4Go.audio.setRate(root.N4Go.state.audioRate || 0.9);
    const lbl = root.document.getElementById('reading-label');
    if (lbl) lbl.textContent = root.N4Go.state.showReading ? 'Furigana: ON' : 'Furigana: OFF';
    const sel = root.document.getElementById('audio-rate-select');
    if (sel) sel.value = String(root.N4Go.state.audioRate || 0.9);
    const streak = root.document.getElementById('sidebar-streak');
    if (streak) streak.textContent = `${root.N4Go.state.streak || 1} Hari`;
  }

  function toggleDarkMode() {
    root.N4Go.state.darkMode = !root.N4Go.state.darkMode;
    root.N4Go.storage.saveState(root.N4Go.state);
    applyTheme();
  }

  function toggleReadingGuide() {
    root.N4Go.state.showReading = !root.N4Go.state.showReading;
    root.N4Go.storage.saveState(root.N4Go.state);
    syncTopbarControls();
    renderCurrentTab();
  }

  function setAudioRate(rate) {
    root.N4Go.state.audioRate = rate;
    root.N4Go.storage.saveState(root.N4Go.state);
    syncTopbarControls();
    showToast(`Kecepatan audio: ${rate}x`);
  }

  function testAudio() {
    if (!root.N4Go.audio.speak('こんにちは。JLPT N4の勉強を頑張りましょう。')) {
      showToast('Browser tidak mendukung TTS audio');
    }
  }

  function renderNavigation() {
    const desktop = root.document.getElementById('desktop-nav');
    if (desktop) {
      desktop.innerHTML = NAV_ITEMS.map((item) => `
        <button class="nav-item ${currentTab === item.id ? 'active' : ''}" onclick="N4Go.switchTab('${item.id}')">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${item.icon}</svg>
          <span>${item.label}</span>
        </button>
      `).join('');
    }
    const mobile = root.document.getElementById('mobile-nav');
    if (mobile) {
      const moreActive = MOBILE_MORE.includes(currentTab);
      mobile.innerHTML = MOBILE_PRIMARY.map((id) => {
        const item = NAV_ITEMS.find((n) => n.id === id);
        return `
          <button class="mobile-nav-btn ${currentTab === id ? 'active' : ''}" onclick="N4Go.switchTab('${id}')">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${item.icon}</svg>
            <span>${item.short}</span>
          </button>
        `;
      }).join('') + `
        <button class="mobile-nav-btn ${moreActive ? 'active' : ''}" onclick="N4Go.openMoreSheet()">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
          <span>Lainnya</span>
        </button>
      `;
    }
    const moreLinks = root.document.getElementById('mobile-more-links');
    if (moreLinks) {
      moreLinks.innerHTML = MOBILE_MORE.map((id) => {
        const item = NAV_ITEMS.find((n) => n.id === id);
        return `<button class="btn ${currentTab === id ? 'btn-primary' : 'btn-soft'}" onclick="N4Go.closeMoreSheet(); N4Go.switchTab('${id}')">${item.label}</button>`;
      }).join('');
    }
  }

  function renderCurrentTab() {
    const container = root.document.getElementById('app-content');
    const titleEl = root.document.getElementById('header-title');
    const navMeta = NAV_ITEMS.find((n) => n.id === currentTab) || NAV_ITEMS[0];
    if (titleEl) titleEl.textContent = navMeta.label;
    const mod = root.N4Go.modules && root.N4Go.modules[currentTab];
    if (container && mod && typeof mod.render === 'function') {
      container.innerHTML = mod.render();
    }
    syncTopbarControls();
  }

  function switchTab(tabId) {
    if (!root.N4Go.modules || !root.N4Go.modules[tabId]) return;
    root.N4Go.audio.stop();
    currentTab = tabId;
    renderNavigation();
    renderCurrentTab();
    if (typeof root.scrollTo === 'function') root.scrollTo(0, 0);
  }

  function openMoreSheet() { const el = root.document.getElementById('mobile-more-sheet'); if (el) el.classList.add('open'); }
  function closeMoreSheet() { const el = root.document.getElementById('mobile-more-sheet'); if (el) el.classList.remove('open'); }
  function openBackupModal() { const el = root.document.getElementById('backup-modal'); if (el) el.classList.add('open'); }
  function closeBackupModal() { const el = root.document.getElementById('backup-modal'); if (el) el.classList.remove('open'); }
  function openResetModal() { const el = root.document.getElementById('reset-modal'); if (el) el.classList.add('open'); }
  function closeResetModal() { const el = root.document.getElementById('reset-modal'); if (el) el.classList.remove('open'); }

  function handleExportBackup() {
    const json = root.N4Go.storage.exportProgressJson(root.N4Go.state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = root.document.createElement('a');
    a.href = url;
    a.download = `n4go-backup-${root.N4Go.storage.getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup N4Go! berhasil diunduh');
  }

  function handleImportBackup(input) {
    const file = input && input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      try {
        root.N4Go.state = root.N4Go.storage.importProgressJson(String(reader.result || ''));
        applyTheme();
        syncTopbarControls();
        closeBackupModal();
        renderCurrentTab();
        showToast('Progres N4 berhasil dipulihkan ✓');
      } catch (e) {
        showToast('Gagal membaca file backup JSON');
      }
      input.value = '';
    };
    reader.readAsText(file);
  }

  function confirmResetProgress() {
    root.N4Go.state = root.N4Go.storage.resetState();
    applyTheme();
    syncTopbarControls();
    closeResetModal();
    renderCurrentTab();
    showToast('Progres N4Go! berhasil direset');
  }

  function init() {
    root.N4Go.state = root.N4Go.storage.loadState();
    applyTheme();
    syncTopbarControls();
    renderNavigation();
    renderCurrentTab();

    root.document.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && currentTab === 'vocab' && root.N4Go.modules.vocab.isFlashcardActive()) {
        const tag = root.document.activeElement && root.document.activeElement.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return;
        e.preventDefault();
        root.N4Go.modules.vocab.flipCard();
      }
    });

    if (
      root.navigator &&
      'serviceWorker' in root.navigator &&
      root.location &&
      (root.location.protocol === 'http:' || root.location.protocol === 'https:')
    ) {
      root.navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  root.N4Go.switchTab = switchTab;
  root.N4Go.renderCurrentTab = renderCurrentTab;
  root.N4Go.showToast = showToast;
  root.N4Go.toggleDarkMode = toggleDarkMode;
  root.N4Go.toggleReadingGuide = toggleReadingGuide;
  root.N4Go.setAudioRate = setAudioRate;
  root.N4Go.testAudio = testAudio;
  root.N4Go.openMoreSheet = openMoreSheet;
  root.N4Go.closeMoreSheet = closeMoreSheet;
  root.N4Go.openBackupModal = openBackupModal;
  root.N4Go.closeBackupModal = closeBackupModal;
  root.N4Go.handleExportBackup = handleExportBackup;
  root.N4Go.handleImportBackup = handleImportBackup;
  root.N4Go.openResetModal = openResetModal;
  root.N4Go.closeResetModal = closeResetModal;
  root.N4Go.confirmResetProgress = confirmResetProgress;

  init();
})(typeof window !== 'undefined' ? window : globalThis);
