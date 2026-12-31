(function (root) {
  'use strict';
  root.N4Go = root.N4Go || {};

  const STORAGE_KEY = 'n4go_jlpt_progress_v1';

  function getTodayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function addDays(dateStr, days) {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + days));
    return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
  }

  function diffDays(fromStr, toStr) {
    if (!fromStr || !toStr) return 999;
    const [y1, m1, d1] = fromStr.split('-').map(Number);
    const [y2, m2, d2] = toStr.split('-').map(Number);
    return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
  }

  function uniqStrings(arr) {
    if (!Array.isArray(arr)) return [];
    const seen = new Set();
    const out = [];
    for (const item of arr) {
      if (typeof item === 'string' && item && !seen.has(item)) {
        seen.add(item);
        out.push(item);
      }
    }
    return out;
  }

  function createDefaultState(todayStr) {
    const today = todayStr || getTodayStr();
    return {
      version: 1,
      darkMode: false,
      showReading: true,
      audioRate: 0.9,
      streak: 1,
      lastStudyDate: today,
      masteredKanji: [],
      masteredVocab: [],
      masteredGrammar: [],
      masteredDokkai: [],
      masteredChoukai: [],
      vocabSrs: {},
      quizHistory: [],
    };
  }

  function normalizeState(raw, todayStr) {
    const today = todayStr || getTodayStr();
    const base = createDefaultState(today);
    if (!raw || typeof raw !== 'object') return base;

    const rate = typeof raw.audioRate === 'number' && raw.audioRate >= 0.5 && raw.audioRate <= 1.5 ? raw.audioRate : 0.9;
    const srsOut = {};
    if (raw.vocabSrs && typeof raw.vocabSrs === 'object') {
      for (const [k, v] of Object.entries(raw.vocabSrs)) {
        if (v && typeof v === 'object') {
          srsOut[k] = {
            reps: Number.isFinite(v.reps) ? Math.max(0, v.reps) : 0,
            interval: Number.isFinite(v.interval) ? Math.max(1, v.interval) : 1,
            ease: Number.isFinite(v.ease) ? Math.max(1.3, v.ease) : 2.5,
            dueDate: typeof v.dueDate === 'string' ? v.dueDate : today,
          };
        }
      }
    }

    const history = Array.isArray(raw.quizHistory)
      ? raw.quizHistory.filter((h) => h && typeof h === 'object' && typeof h.score === 'number' && typeof h.total === 'number').slice(0, 30)
      : [];

    return {
      version: 1,
      darkMode: Boolean(raw.darkMode),
      showReading: raw.showReading !== undefined ? Boolean(raw.showReading) : true,
      audioRate: rate,
      streak: Number.isFinite(raw.streak) && raw.streak >= 1 ? Math.floor(raw.streak) : 1,
      lastStudyDate: typeof raw.lastStudyDate === 'string' ? raw.lastStudyDate : today,
      masteredKanji: uniqStrings(raw.masteredKanji),
      masteredVocab: uniqStrings(raw.masteredVocab),
      masteredGrammar: uniqStrings(raw.masteredGrammar),
      masteredDokkai: uniqStrings(raw.masteredDokkai),
      masteredChoukai: uniqStrings(raw.masteredChoukai),
      vocabSrs: srsOut,
      quizHistory: history,
    };
  }

  function updateStreak(state, todayStr) {
    const today = todayStr || getTodayStr();
    const gap = diffDays(state.lastStudyDate, today);
    if (gap === 1) {
      state.streak = (state.streak || 1) + 1;
      state.lastStudyDate = today;
    } else if (gap > 1) {
      state.streak = 1;
      state.lastStudyDate = today;
    } else if (!state.lastStudyDate) {
      state.lastStudyDate = today;
    }
    return state;
  }

  function saveState(state) {
    try {
      root.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function loadState(todayStr) {
    const today = todayStr || getTodayStr();
    try {
      const raw = root.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = normalizeState(JSON.parse(raw), today);
        updateStreak(parsed, today);
        saveState(parsed);
        return parsed;
      }
    } catch (e) {}
    const fresh = createDefaultState(today);
    saveState(fresh);
    return fresh;
  }

  function resetState(todayStr) {
    const fresh = createDefaultState(todayStr || getTodayStr());
    saveState(fresh);
    return fresh;
  }

  function rateVocabSrs(state, vocabId, quality, todayStr) {
    const today = todayStr || getTodayStr();
    const prev = state.vocabSrs[vocabId] || { reps: 0, interval: 1, ease: 2.5, dueDate: today };
    let { reps, interval, ease } = prev;

    if (quality === 0) {
      reps = 0;
      interval = 1;
      ease = Math.max(1.3, ease - 0.2);
      state.masteredVocab = state.masteredVocab.filter((id) => id !== vocabId);
    } else if (quality === 1) {
      reps = Math.max(1, reps);
      interval = reps === 1 ? 1 : Math.max(2, Math.round(interval * 1.2));
      ease = Math.max(1.3, ease - 0.1);
    } else if (quality === 2) {
      reps += 1;
      interval = reps === 1 ? 1 : (reps === 2 ? 6 : Math.round(interval * ease));
    } else {
      reps += 1;
      ease = Math.min(3.0, ease + 0.15);
      interval = reps === 1 ? 3 : (reps === 2 ? 8 : Math.round(interval * ease * 1.25));
    }

    const nextDue = addDays(today, interval);
    state.vocabSrs[vocabId] = { reps, interval, ease: Number(ease.toFixed(2)), dueDate: nextDue };
    if (reps >= 2 && !state.masteredVocab.includes(vocabId)) {
      state.masteredVocab.push(vocabId);
    }
    return state.vocabSrs[vocabId];
  }

  function getDueVocabIds(state, allIds, todayStr) {
    const today = todayStr || getTodayStr();
    const due = [];
    for (const id of allIds) {
      const rec = state.vocabSrs[id];
      if (!rec || rec.dueDate <= today) due.push(id);
    }
    return due;
  }

  function exportProgressJson(state) {
    return JSON.stringify({
      app: 'N4Go! JLPT N4 Offline',
      exportedAt: new Date().toISOString(),
      data: state,
    }, null, 2);
  }

  function importProgressJson(jsonStr, todayStr) {
    const parsed = JSON.parse(jsonStr);
    if (!parsed || typeof parsed !== 'object') throw new Error('Format JSON tidak valid.');
    const payload = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
    const normalized = normalizeState(payload, todayStr || getTodayStr());
    saveState(normalized);
    return normalized;
  }

  root.N4Go.storage = {
    STORAGE_KEY,
    getTodayStr,
    addDays,
    createDefaultState,
    normalizeState,
    loadState,
    saveState,
    resetState,
    rateVocabSrs,
    getDueVocabIds,
    exportProgressJson,
    importProgressJson,
  };
})(typeof window !== 'undefined' ? window : globalThis);
