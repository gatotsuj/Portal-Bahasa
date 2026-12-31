(function (root) {
  'use strict';

  root.HSKGo = root.HSKGo || {};

  const STORAGE_KEY = 'hsk30go_progress_v2';
  const LEGACY_STORAGE_KEY = 'hsk30go_progress_v1';

  function getTodayStr() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addDays(dateStr, days) {
    const parts = String(dateStr).split('-').map(Number);
    const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    dt.setUTCDate(dt.getUTCDate() + days);
    return dt.toISOString().slice(0, 10);
  }

  function diffDays(fromStr, toStr) {
    const a = String(fromStr).split('-').map(Number);
    const b = String(toStr).split('-').map(Number);
    if (a.length !== 3 || b.length !== 3) return 0;
    return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000);
  }

  function createDefaultState(today) {
    return {
      version: 2,
      darkMode: false,
      showPinyin: true,
      speechRate: 0.9,
      streak: 1,
      lastStudyDate: today || getTodayStr(),
      dailyReviewed: 0,
      dailyGoal: 20,
      masteredPinyin: [],
      masteredHanzi: [],
      masteredVocab: [],
      masteredGrammar: [],
      masteredYuedu: [],
      masteredTingli: [],
      vocabSrs: {},
      quizHistory: []
    };
  }

  function normalizeState(raw, today) {
    const base = createDefaultState(today);
    if (!raw || typeof raw !== 'object') return base;

    const merged = {
      ...base,
      version: 2,
      darkMode: Boolean(raw.darkMode),
      showPinyin: raw.showPinyin !== undefined ? Boolean(raw.showPinyin) : true,
      speechRate: typeof raw.speechRate === 'number' && raw.speechRate >= 0.6 && raw.speechRate <= 1.2 ? raw.speechRate : 0.9,
      streak: typeof raw.streak === 'number' && raw.streak >= 1 ? Math.floor(raw.streak) : 1,
      lastStudyDate: typeof raw.lastStudyDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.lastStudyDate)
        ? raw.lastStudyDate
        : base.lastStudyDate,
      dailyReviewed: typeof raw.dailyReviewed === 'number' && raw.dailyReviewed >= 0 ? Math.floor(raw.dailyReviewed) : 0,
      dailyGoal: typeof raw.dailyGoal === 'number' && raw.dailyGoal >= 5 ? Math.floor(raw.dailyGoal) : 20,
      masteredPinyin: Array.isArray(raw.masteredPinyin) ? [...new Set(raw.masteredPinyin)] : [],
      masteredHanzi: Array.isArray(raw.masteredHanzi) ? [...new Set(raw.masteredHanzi)] : [],
      masteredVocab: Array.isArray(raw.masteredVocab) ? [...new Set(raw.masteredVocab)] : [],
      masteredGrammar: Array.isArray(raw.masteredGrammar) ? [...new Set(raw.masteredGrammar)] : [],
      masteredYuedu: Array.isArray(raw.masteredYuedu) ? [...new Set(raw.masteredYuedu)] : [],
      masteredTingli: Array.isArray(raw.masteredTingli) ? [...new Set(raw.masteredTingli)] : [],
      vocabSrs: raw.vocabSrs && typeof raw.vocabSrs === 'object' && !Array.isArray(raw.vocabSrs) ? { ...raw.vocabSrs } : {},
      quizHistory: Array.isArray(raw.quizHistory)
        ? raw.quizHistory.filter((q) => q && typeof q === 'object' && typeof q.score === 'number' && typeof q.total === 'number' && q.total > 0).slice(0, 15)
        : []
    };

    const todayStr = today || getTodayStr();
    if (merged.lastStudyDate !== todayStr) {
      const delta = diffDays(merged.lastStudyDate, todayStr);
      if (delta === 1) {
        merged.streak += 1;
        merged.dailyReviewed = 0;
      } else if (delta > 1) {
        merged.streak = 1;
        merged.dailyReviewed = 0;
      }
      merged.lastStudyDate = todayStr;
    }

    return merged;
  }

  function getStore(storageImpl) {
    if (storageImpl) return storageImpl;
    try { return root.localStorage; } catch (e) { return null; }
  }

  function loadState(storageImpl, todayStr) {
    const store = getStore(storageImpl);
    const today = todayStr || getTodayStr();
    if (!store) return createDefaultState(today);
    try {
      const rawV2 = store.getItem(STORAGE_KEY);
      if (rawV2) return normalizeState(JSON.parse(rawV2), today);
    } catch (e) { /* fall through to v1 */ }
    try {
      const rawV1 = store.getItem(LEGACY_STORAGE_KEY);
      if (rawV1) {
        const migrated = normalizeState(JSON.parse(rawV1), today);
        saveState(migrated, store);
        return migrated;
      }
    } catch (e) { /* ignore */ }
    return createDefaultState(today);
  }

  function saveState(state, storageImpl) {
    const store = getStore(storageImpl);
    if (!store) return false;
    try {
      store.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  function resetState(currentState, storageImpl, todayStr) {
    const fresh = createDefaultState(todayStr);
    if (currentState) {
      fresh.darkMode = Boolean(currentState.darkMode);
      fresh.showPinyin = Boolean(currentState.showPinyin);
      fresh.speechRate = currentState.speechRate || 0.9;
    }
    saveState(fresh, storageImpl);
    return fresh;
  }

  function isVocabDue(state, vocabId, todayStr) {
    const today = todayStr || getTodayStr();
    const card = state.vocabSrs && state.vocabSrs[vocabId];
    if (!card || !card.dueDate) return true;
    return card.dueDate <= today;
  }

  function reviewVocabSrs(state, vocabId, quality, todayStr) {
    const today = todayStr || getTodayStr();
    state.vocabSrs = state.vocabSrs || {};
    const prev = state.vocabSrs[vocabId] || { interval: 0, ease: 2.5, reps: 0, dueDate: today };

    let interval = prev.interval || 0;
    let ease = typeof prev.ease === 'number' ? prev.ease : 2.5;
    let reps = prev.reps || 0;

    if (quality === 0) {
      reps = 0; interval = 0;
    } else if (quality === 1) {
      reps = Math.max(1, reps); interval = 1; ease = Math.max(1.3, Number((ease - 0.15).toFixed(2)));
    } else if (quality === 2) {
      reps += 1;
      interval = reps === 1 ? 1 : reps === 2 ? 3 : Math.max(4, Math.round(interval * ease));
    } else {
      reps += 1;
      interval = reps === 1 ? 3 : Math.max(6, Math.round(interval * ease * 1.3));
      ease = Math.min(3.0, Number((ease + 0.15).toFixed(2)));
    }

    const dueDate = addDays(today, interval);
    const card = { interval, ease, reps, dueDate, lastReviewed: today };
    state.vocabSrs[vocabId] = card;
    state.dailyReviewed = (state.dailyReviewed || 0) + 1;

    const idx = state.masteredVocab.indexOf(vocabId);
    if (reps >= 2 && idx === -1) state.masteredVocab.push(vocabId);
    else if (quality === 0 && idx > -1) state.masteredVocab.splice(idx, 1);

    return { state, card };
  }

  function exportProgressJson(state) {
    return JSON.stringify({
      app: 'HSK3.0 Go!',
      schemaVersion: 2,
      exportedAt: new Date().toISOString(),
      data: state
    }, null, 2);
  }

  function importProgressJson(jsonStr, currentState, todayStr) {
    if (typeof jsonStr !== 'string' || !jsonStr.trim()) {
      return { ok: false, error: 'File backup kosong.' };
    }
    let parsed;
    try { parsed = JSON.parse(jsonStr); } catch (e) {
      return { ok: false, error: 'Format JSON tidak valid atau rusak.' };
    }

    const payload = parsed && parsed.app === 'HSK3.0 Go!' && parsed.data && typeof parsed.data === 'object'
      ? parsed.data
      : parsed;

    const required = ['masteredPinyin', 'masteredHanzi', 'masteredVocab', 'masteredGrammar'];
    const ok = payload && typeof payload === 'object' && required.every((k) => Array.isArray(payload[k]));
    if (!ok) {
      return { ok: false, error: 'Struktur data tidak cocok dengan format backup HSK3.0 Go!.' };
    }

    return { ok: true, state: normalizeState(payload, todayStr || getTodayStr()) };
  }

  root.HSKGo.storage = {
    STORAGE_KEY,
    LEGACY_STORAGE_KEY,
    DEFAULT_STATE: createDefaultState(),
    getTodayStr,
    loadState,
    saveState,
    resetState,
    isVocabDue,
    reviewVocabSrs,
    exportProgressJson,
    importProgressJson
  };
})(typeof window !== 'undefined' ? window : globalThis);
