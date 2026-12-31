(function (root) {
  'use strict';

  root.HSKGo = root.HSKGo || {};

  let currentRate = 0.9;
  let dialogRunId = 0;
  let activeDialogOnDone = null;

  function clearActiveDialog() {
    const cb = activeDialogOnDone;
    activeDialogOnDone = null;
    if (typeof cb === 'function') cb();
  }

  function getToneClass(syllable) {
    if (/[āēīōūǖĀĒĪŌŪǕ]/.test(syllable)) return 'tone-1';
    if (/[áéíóúǘÁÉÍÓÚǗ]/.test(syllable)) return 'tone-2';
    if (/[ǎěǐǒǔǚǍĚǏǑǓǙ]/.test(syllable)) return 'tone-3';
    if (/[àèìòùǜÀÈÌÒÙǛ]/.test(syllable)) return 'tone-4';
    return 'tone-0';
  }

  function colorizePinyin(text) {
    if (!text) return '';
    return String(text).split(/(\s+|\/|,|\.|？|！|\(|\))/).map((part) => {
      if (!part || /^(\s+|\/|,|\.|？|！|\(|\))$/.test(part)) return part;
      return `<span class="${getToneClass(part)}">${part}</span>`;
    }).join('');
  }

  function getSynth() {
    return root && root.speechSynthesis ? root.speechSynthesis : null;
  }

  function getUtteranceCtor() {
    if (typeof SpeechSynthesisUtterance !== 'undefined') return SpeechSynthesisUtterance;
    if (root && typeof root.SpeechSynthesisUtterance !== 'undefined') return root.SpeechSynthesisUtterance;
    return null;
  }

  function isSupported() {
    return Boolean(getSynth() && getUtteranceCtor());
  }

  function getChineseVoice() {
    const synth = getSynth();
    if (!synth || typeof synth.getVoices !== 'function') return null;
    try {
      const voices = synth.getVoices() || [];
      return voices.find((v) => v && v.lang && v.lang.toLowerCase() === 'zh-cn')
        || voices.find((v) => v && v.lang && v.lang.toLowerCase().startsWith('zh'))
        || null;
    } catch (e) {
      return null;
    }
  }

  function hasChineseVoice() {
    return Boolean(getChineseVoice());
  }

  function getRate() { return currentRate; }
  function setRate(rate) {
    if (typeof rate === 'number' && !Number.isNaN(rate)) {
      currentRate = Math.min(1.2, Math.max(0.6, rate));
    }
    return currentRate;
  }

  function stop() {
    dialogRunId += 1;
    const synth = getSynth();
    if (synth && typeof synth.cancel === 'function') {
      try { synth.cancel(); } catch (e) { /* ignore */ }
    }
    clearActiveDialog();
  }

  function speak(text, opts) {
    const options = opts || {};
    if (!text) return false;
    if (!isSupported()) {
      if (typeof options.onUnavailable === 'function') options.onUnavailable();
      return false;
    }

    const synth = getSynth();
    const Utter = getUtteranceCtor();
    try {
      dialogRunId += 1;
      clearActiveDialog();
      synth.cancel();
      const utter = new Utter(String(text));
      utter.lang = 'zh-CN';
      utter.rate = typeof options.rate === 'number' ? options.rate : currentRate;
      utter.pitch = typeof options.pitch === 'number' ? options.pitch : 1.0;
      const zhVoice = getChineseVoice();
      if (zhVoice) utter.voice = zhVoice;
      if (typeof options.onEnd === 'function') {
        utter.onend = options.onEnd;
        utter.onerror = options.onEnd;
      }
      synth.speak(utter);
      return true;
    } catch (e) {
      if (typeof options.onUnavailable === 'function') options.onUnavailable();
      return false;
    }
  }

  function speakDialog(lines, opts) {
    const options = opts || {};
    if (!Array.isArray(lines) || lines.length === 0) return false;
    if (!isSupported()) {
      if (typeof options.onUnavailable === 'function') options.onUnavailable();
      return false;
    }

    const synth = getSynth();
    const Utter = getUtteranceCtor();
    dialogRunId += 1;
    const myRunId = dialogRunId;
    clearActiveDialog();
    activeDialogOnDone = typeof options.onDone === 'function' ? options.onDone : null;

    try { synth.cancel(); } catch (e) { /* ignore */ }

    const speakerPitches = {};
    let pitchToggle = 0;

    function playNext(index) {
      if (myRunId !== dialogRunId) return;
      if (index >= lines.length) {
        clearActiveDialog();
        return;
      }
      const line = lines[index];
      const spk = line.speaker || 'A';
      if (speakerPitches[spk] === undefined) {
        speakerPitches[spk] = pitchToggle % 2 === 0 ? 1.0 : 1.15;
        pitchToggle += 1;
      }
      if (typeof options.onLineStart === 'function') options.onLineStart(index);
      try {
        const utter = new Utter(String(line.text || line.zh || ''));
        utter.lang = 'zh-CN';
        utter.rate = typeof options.rate === 'number' ? options.rate : currentRate;
        utter.pitch = speakerPitches[spk];
        const zhVoice = getChineseVoice();
        if (zhVoice) utter.voice = zhVoice;
        utter.onend = function () {
          if (myRunId !== dialogRunId) return;
          playNext(index + 1);
        };
        utter.onerror = function () {
          if (myRunId !== dialogRunId) return;
          clearActiveDialog();
        };
        synth.speak(utter);
      } catch (e) {
        clearActiveDialog();
      }
    }

    playNext(0);
    return true;
  }

  root.HSKGo.audio = {
    getToneClass,
    colorizePinyin,
    isSupported,
    hasChineseVoice,
    getRate,
    setRate,
    stop,
    speak,
    speakDialog
  };
})(typeof window !== 'undefined' ? window : globalThis);
