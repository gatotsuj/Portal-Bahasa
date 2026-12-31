(function (root) {
  'use strict';
  root.N4Go = root.N4Go || {};

  let currentRate = 0.9;
  let dialogSession = 0;
  let activeDialogOnDone = null;

  function isSupported() {
    return Boolean(root.speechSynthesis && typeof SpeechSynthesisUtterance !== 'undefined');
  }

  function pickJapaneseVoice() {
    if (!isSupported()) return null;
    const voices = root.speechSynthesis.getVoices() || [];
    const exact = voices.find((v) => v.lang && v.lang.toLowerCase().replace('_', '-') === 'ja-jp');
    if (exact) return exact;
    return voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ja')) || null;
  }

  function hasJapaneseVoice() {
    return Boolean(pickJapaneseVoice());
  }

  function setRate(rate) {
    if (typeof rate === 'number' && rate >= 0.5 && rate <= 1.5) currentRate = rate;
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
    if (isSupported()) root.speechSynthesis.cancel();
    flushActiveDialogDone();
  }

  function speak(text, opts) {
    if (!text || !isSupported()) return false;
    dialogSession += 1;
    root.speechSynthesis.cancel();
    flushActiveDialogDone();

    const options = opts || {};
    const u = new SpeechSynthesisUtterance(String(text));
    u.lang = 'ja-JP';
    u.rate = typeof options.rate === 'number' ? options.rate : currentRate;
    u.pitch = typeof options.pitch === 'number' ? options.pitch : 1;
    const voice = pickJapaneseVoice();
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
    const voice = pickJapaneseVoice();

    function next() {
      if (mySession !== dialogSession) return;
      if (idx >= lines.length) {
        flushActiveDialogDone();
        return;
      }
      const line = lines[idx];
      if (typeof onLineStart === 'function') onLineStart(idx, line);

      const u = new SpeechSynthesisUtterance(String(line.jp || line.text || ''));
      u.lang = 'ja-JP';
      u.rate = currentRate;
      u.pitch = idx % 2 === 0 ? 1.0 : 1.1;
      if (voice) u.voice = voice;
      u.onend = () => { idx += 1; next(); };
      u.onerror = () => { flushActiveDialogDone(); };
      root.speechSynthesis.speak(u);
    }

    next();
    return true;
  }

  if (isSupported() && typeof root.speechSynthesis.onvoiceschanged !== 'undefined') {
    root.speechSynthesis.onvoiceschanged = function () { pickJapaneseVoice(); };
  }

  root.N4Go.audio = {
    isSupported,
    hasJapaneseVoice,
    setRate,
    getRate,
    speak,
    speakDialog,
    stop,
  };
})(typeof window !== 'undefined' ? window : globalThis);
