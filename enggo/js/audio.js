(function (root) {
  'use strict';
  root.EngGo = root.EngGo || {};

  let currentAccent = 'US';
  let currentRate = 1;
  let dialogSession = 0;
  let activeDialogOnDone = null;

  function isSupported() {
    return Boolean(root.speechSynthesis && typeof SpeechSynthesisUtterance !== 'undefined');
  }

  function getLangCode(accentOverride) {
    const acc = accentOverride || currentAccent;
    return acc === 'UK' ? 'en-GB' : 'en-US';
  }

  function pickEnglishVoice(langCode) {
    if (!isSupported()) return null;
    const voices = root.speechSynthesis.getVoices() || [];
    const target = langCode.toLowerCase();
    const exact = voices.find((v) => v.lang && v.lang.toLowerCase().replace('_', '-') === target);
    if (exact) return exact;
    const prefix = voices.find((v) => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith(target));
    if (prefix) return prefix;
    return voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en')) || null;
  }

  function hasEnglishVoice() {
    return Boolean(pickEnglishVoice(getLangCode()));
  }

  function setAccent(accent) {
    currentAccent = accent === 'UK' ? 'UK' : 'US';
  }

  function getAccent() {
    return currentAccent;
  }

  function setRate(rate) {
    if (typeof rate === 'number' && rate >= 0.5 && rate <= 1.5) {
      currentRate = rate;
    }
  }

  function getRate() {
    return currentRate;
  }

  function flushActiveDialogDone() {
    if (typeof activeDialogOnDone === 'function') {
      const cb = activeDialogOnDone;
      activeDialogOnDone = null;
      cb();
    }
  }

  function stop() {
    dialogSession += 1;
    if (isSupported()) {
      root.speechSynthesis.cancel();
    }
    flushActiveDialogDone();
  }

  function speak(text, opts) {
    if (!text || !isSupported()) return false;
    dialogSession += 1;
    root.speechSynthesis.cancel();
    flushActiveDialogDone();

    const options = opts || {};
    const langCode = getLangCode(options.accent);
    const u = new SpeechSynthesisUtterance(String(text));
    u.lang = langCode;
    u.rate = typeof options.rate === 'number' ? options.rate : currentRate;
    u.pitch = typeof options.pitch === 'number' ? options.pitch : 1;
    const voice = pickEnglishVoice(langCode);
    if (voice) u.voice = voice;
    if (typeof options.onEnd === 'function') u.onend = options.onEnd;
    if (typeof options.onError === 'function') u.onerror = options.onError;
    root.speechSynthesis.speak(u);
    return true;
  }

  function speakDialog(lines, onLineStart, onDone) {
    if (!Array.isArray(lines) || !lines.length || !isSupported()) {
      if (typeof onDone === 'function') onDone();
      return false;
    }
    stop();
    const mySession = dialogSession;
    activeDialogOnDone = typeof onDone === 'function' ? onDone : null;

    let idx = 0;
    const langCode = getLangCode();
    const voice = pickEnglishVoice(langCode);

    function next() {
      if (mySession !== dialogSession) return;
      if (idx >= lines.length) {
        flushActiveDialogDone();
        return;
      }
      const line = lines[idx];
      if (typeof onLineStart === 'function') onLineStart(idx, line);

      const u = new SpeechSynthesisUtterance(String(line.en || line.text || ''));
      u.lang = langCode;
      u.rate = currentRate;
      u.pitch = idx % 2 === 0 ? 1.0 : 1.08;
      if (voice) u.voice = voice;
      u.onend = () => {
        idx += 1;
        next();
      };
      u.onerror = () => {
        flushActiveDialogDone();
      };
      root.speechSynthesis.speak(u);
    }

    next();
    return true;
  }

  if (isSupported() && typeof root.speechSynthesis.onvoiceschanged !== 'undefined') {
    root.speechSynthesis.onvoiceschanged = function () {
      pickEnglishVoice(getLangCode());
    };
  }

  root.EngGo.audio = {
    isSupported,
    hasEnglishVoice,
    setAccent,
    getAccent,
    setRate,
    getRate,
    speak,
    speakDialog,
    stop,
  };
})(typeof window !== 'undefined' ? window : globalThis);
