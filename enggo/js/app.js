(function (root) {
  'use strict';
  root.EngGo = root.EngGo || {};

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', short: 'Beranda', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>' },
    { id: 'ipa', label: 'Fonetik & IPA', short: 'IPA', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"/>' },
    { id: 'vocab', label: 'Kosakata & SRS', short: 'Vocab', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>' },
    { id: 'grammar', label: 'Grammar & Verbs', short: 'Grammar', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>' },
    { id: 'speaking', label: 'Speaking Dialog', short: 'Speaking', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>' },
    { id: 'reading', label: 'Reading A1–A2', short: 'Reading', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>' },
    { id: 'quiz', label: 'Simulasi CEFR', short: 'Quiz', icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>' },
  ];

  const MOBILE_PRIMARY = ['dashboard', 'vocab', 'grammar', 'speaking'];
  const MOBILE_MORE = ['ipa', 'reading', 'quiz'];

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
    root.document.documentElement.classList.toggle('dark', Boolean(root.EngGo.state.darkMode));
    const icon = root.document.getElementById('theme-icon');
    if (icon) icon.textContent = root.EngGo.state.darkMode ? '☀️' : '🌙';
  }

  function syncTopbarControls() {
    const acc = root.EngGo.state.accent === 'UK' ? 'UK' : 'US';
    root.EngGo.audio.setAccent(acc);
    root.EngGo.audio.setRate(root.EngGo.state.audioRate || 1);

    const btnUs = root.document.getElementById('btn-accent-us');
    const btnUk = root.document.getElementById('btn-accent-uk');
    if (btnUs) btnUs.classList.toggle('active', acc === 'US');
    if (btnUk) btnUk.classList.toggle('active', acc === 'UK');

    const sel = root.document.getElementById('audio-rate-select');
    if (sel) sel.value = String(root.EngGo.state.audioRate || 1);

    const streak = root.document.getElementById('sidebar-streak');
    if (streak) streak.textContent = `${root.EngGo.state.streak || 1} Hari`;
  }

  function toggleDarkMode() {
    root.EngGo.state.darkMode = !root.EngGo.state.darkMode;
    root.EngGo.storage.saveState(root.EngGo.state);
    applyTheme();
  }

  function setAccent(accent) {
    root.EngGo.state.accent = accent === 'UK' ? 'UK' : 'US';
    root.EngGo.storage.saveState(root.EngGo.state);
    syncTopbarControls();
    showToast(root.EngGo.state.accent === 'UK' ? 'Aksen: British English (en-GB)' : 'Aksen: American English (en-US)');
    renderCurrentTab();
  }

  function setAudioRate(rate) {
    root.EngGo.state.audioRate = rate;
    root.EngGo.storage.saveState(root.EngGo.state);
    syncTopbarControls();
    showToast(`Kecepatan audio: ${rate}x`);
  }

  function testAudio() {
    const acc = root.EngGo.audio.getAccent();
    const sample = acc === 'UK'
      ? 'Hello! Welcome to EngGo. Today we are practicing British English.'
      : 'Hello! Welcome to EngGo. Today we are practicing American English.';
    if (!root.EngGo.audio.speak(sample)) {
      showToast('Browser tidak mendukung TTS audio');
    }
  }

  function renderNavigation() {
    const desktop = root.document.getElementById('desktop-nav');
    if (desktop) {
      desktop.innerHTML = NAV_ITEMS.map((item) => `
        <button class="nav-item ${currentTab === item.id ? 'active' : ''}" onclick="EngGo.switchTab('${item.id}')">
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
          <button class="mobile-nav-btn ${currentTab === id ? 'active' : ''}" onclick="EngGo.switchTab('${id}')">
            <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">${item.icon}</svg>
            <span>${item.short}</span>
          </button>
        `;
      }).join('') + `
        <button class="mobile-nav-btn ${moreActive ? 'active' : ''}" onclick="EngGo.openMoreSheet()">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
          <span>Lainnya</span>
        </button>
      `;
    }

    const moreLinks = root.document.getElementById('mobile-more-links');
    if (moreLinks) {
      moreLinks.innerHTML = MOBILE_MORE.map((id) => {
        const item = NAV_ITEMS.find((n) => n.id === id);
        return `
          <button class="btn ${currentTab === id ? 'btn-primary' : 'btn-soft'}" onclick="EngGo.closeMoreSheet(); EngGo.switchTab('${id}')">
            ${item.label}
          </button>
        `;
      }).join('');
    }
  }

  function renderCurrentTab() {
    const container = root.document.getElementById('app-content');
    const titleEl = root.document.getElementById('header-title');
    const navMeta = NAV_ITEMS.find((n) => n.id === currentTab) || NAV_ITEMS[0];
    if (titleEl) titleEl.textContent = navMeta.label;
    const mod = root.EngGo.modules && root.EngGo.modules[currentTab];
    if (container && mod && typeof mod.render === 'function') {
      container.innerHTML = mod.render();
    }
    syncTopbarControls();
  }

  function switchTab(tabId) {
    if (!root.EngGo.modules || !root.EngGo.modules[tabId]) return;
    root.EngGo.audio.stop();
    currentTab = tabId;
    renderNavigation();
    renderCurrentTab();
    if (typeof root.scrollTo === 'function') root.scrollTo(0, 0);
  }

  function openMoreSheet() {
    const el = root.document.getElementById('mobile-more-sheet');
    if (el) el.classList.add('open');
  }
  function closeMoreSheet() {
    const el = root.document.getElementById('mobile-more-sheet');
    if (el) el.classList.remove('open');
  }

  function openBackupModal() {
    const el = root.document.getElementById('backup-modal');
    if (el) el.classList.add('open');
  }
  function closeBackupModal() {
    const el = root.document.getElementById('backup-modal');
    if (el) el.classList.remove('open');
  }

  function handleExportBackup() {
    const json = root.EngGo.storage.exportProgressJson(root.EngGo.state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = root.document.createElement('a');
    a.href = url;
    a.download = `enggo-backup-${root.EngGo.storage.getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('File backup EngGo! berhasil diunduh');
  }

  function handleImportBackup(input) {
    const file = input && input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      try {
        root.EngGo.state = root.EngGo.storage.importProgressJson(String(reader.result || ''));
        applyTheme();
        syncTopbarControls();
        closeBackupModal();
        renderCurrentTab();
        showToast('Progres berhasil dipulihkan ✓');
      } catch (e) {
        showToast('Gagal membaca file backup JSON');
      }
      input.value = '';
    };
    reader.readAsText(file);
  }

  function openResetModal() {
    const el = root.document.getElementById('reset-modal');
    if (el) el.classList.add('open');
  }
  function closeResetModal() {
    const el = root.document.getElementById('reset-modal');
    if (el) el.classList.remove('open');
  }
  function confirmResetProgress() {
    root.EngGo.state = root.EngGo.storage.resetState();
    applyTheme();
    syncTopbarControls();
    closeResetModal();
    renderCurrentTab();
    showToast('Progres EngGo! berhasil direset');
  }

  function init() {
    root.EngGo.state = root.EngGo.storage.loadState();
    applyTheme();
    syncTopbarControls();
    renderNavigation();
    renderCurrentTab();

    // Keyboard shortcut: Space flips flashcard when not focused on form controls
    root.document.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && currentTab === 'vocab' && root.EngGo.modules.vocab.isFlashcardActive()) {
        const tag = root.document.activeElement && root.document.activeElement.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return;
        e.preventDefault();
        root.EngGo.modules.vocab.flipCard();
      }
    });

    // Conditional PWA Service Worker registration (safe on file://)
    if (
      root.navigator &&
      'serviceWorker' in root.navigator &&
      root.location &&
      (root.location.protocol === 'http:' || root.location.protocol === 'https:')
    ) {
      root.navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  root.EngGo.switchTab = switchTab;
  root.EngGo.renderCurrentTab = renderCurrentTab;
  root.EngGo.showToast = showToast;
  root.EngGo.toggleDarkMode = toggleDarkMode;
  root.EngGo.setAccent = setAccent;
  root.EngGo.setAudioRate = setAudioRate;
  root.EngGo.testAudio = testAudio;
  root.EngGo.openMoreSheet = openMoreSheet;
  root.EngGo.closeMoreSheet = closeMoreSheet;
  root.EngGo.openBackupModal = openBackupModal;
  root.EngGo.closeBackupModal = closeBackupModal;
  root.EngGo.handleExportBackup = handleExportBackup;
  root.EngGo.handleImportBackup = handleImportBackup;
  root.EngGo.openResetModal = openResetModal;
  root.EngGo.closeResetModal = closeResetModal;
  root.EngGo.confirmResetProgress = confirmResetProgress;

  init();
})(typeof window !== 'undefined' ? window : globalThis);
