const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

function loadAudioModule(mockWin = {}) {
  const code = fs.readFileSync(path.resolve(__dirname, '../js/audio.js'), 'utf8');
  const win = { ...mockWin };
  const fn = new Function('window', 'globalThis', 'SpeechSynthesisUtterance', code);
  function MockUtterance(text) {
    this.text = text;
    this.lang = '';
    this.rate = 1;
    this.pitch = 1;
    this.voice = null;
    this.onend = null;
    this.onerror = null;
  }
  fn(win, win, mockWin.SpeechSynthesisUtterance !== undefined ? mockWin.SpeechSynthesisUtterance : MockUtterance);
  return win.N5Go.audio;
}

test('speak selects ja-JP voice and applies configured rate', () => {
  const spoken = [];
  const jaVoice = { lang: 'ja-JP', name: 'Kyoko' };
  const enVoice = { lang: 'en-US', name: 'Alex' };
  const audio = loadAudioModule({
    speechSynthesis: {
      cancel() {},
      getVoices: () => [enVoice, jaVoice],
      speak: (u) => spoken.push(u)
    }
  });

  audio.setRate(0.75);
  assert.equal(audio.getRate(), 0.75);
  assert.equal(audio.hasJapaneseVoice(), true);

  const ok = audio.speak('こんにちは');
  assert.equal(ok, true);
  assert.equal(spoken.length, 1);
  assert.equal(spoken[0].lang, 'ja-JP');
  assert.equal(spoken[0].voice, jaVoice);
  assert.equal(spoken[0].rate, 0.75);
});

test('graceful fallback when speechSynthesis is unavailable', () => {
  const audio = loadAudioModule({ speechSynthesis: undefined });
  assert.equal(audio.isSupported(), false);
  let unavailableCalled = 0;
  const ok1 = audio.speak('テスト', { onUnavailable: () => { unavailableCalled++; } });
  const ok2 = audio.speakDialog([{ speaker: 'A', text: 'はい' }], { onUnavailable: () => { unavailableCalled++; } });
  assert.equal(ok1, false);
  assert.equal(ok2, false);
  assert.equal(unavailableCalled, 2);
});

test('hasJapaneseVoice returns false when only non-Japanese voices exist, still attempts ja-JP', () => {
  const spoken = [];
  const audio = loadAudioModule({
    speechSynthesis: {
      cancel() {},
      getVoices: () => [{ lang: 'en-US', name: 'English' }],
      speak: (u) => spoken.push(u)
    }
  });

  assert.equal(audio.hasJapaneseVoice(), false);
  const ok = audio.speak('ありがとう');
  assert.equal(ok, true);
  assert.equal(spoken.length, 1);
  assert.equal(spoken[0].lang, 'ja-JP');
  assert.equal(spoken[0].voice, null);
});

test('speakDialog plays lines sequentially with speaker pitch variation and stops cleanly', () => {
  const spoken = [];
  let cancelCount = 0;
  const audio = loadAudioModule({
    speechSynthesis: {
      cancel() { cancelCount++; },
      getVoices: () => [{ lang: 'ja-JP', name: 'JP' }],
      speak: (u) => spoken.push(u)
    }
  });

  const started = [];
  let doneCalled = false;
  const lines = [
    { speaker: 'A', text: 'すみません、駅はどこですか。' },
    { speaker: 'B', text: 'まっすぐ行ってください。' }
  ];

  const ok = audio.speakDialog(lines, {
    onLineStart: (idx) => started.push(idx),
    onDone: () => { doneCalled = true; }
  });
  assert.equal(ok, true);
  assert.deepEqual(started, [0]);
  assert.equal(spoken.length, 1);

  // Finish first line -> triggers second line
  spoken[0].onend();
  assert.deepEqual(started, [0, 1]);
  assert.equal(spoken.length, 2);
  assert.notEqual(spoken[0].pitch, spoken[1].pitch);

  // Finish second line -> done
  spoken[1].onend();
  assert.equal(doneCalled, true);

  // Start again and stop mid-way
  doneCalled = false;
  audio.speakDialog(lines, { onDone: () => { doneCalled = true; } });
  const beforeStopLen = spoken.length;
  audio.stop();
  spoken[beforeStopLen - 1].onend();
  assert.equal(spoken.length, beforeStopLen, 'Should not speak next line after stop()');
  assert.ok(cancelCount >= 1);
});
