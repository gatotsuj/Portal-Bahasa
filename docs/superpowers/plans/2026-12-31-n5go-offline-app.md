# N5Go! Offline JLPT N5 Web App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun aplikasi web belajar mandiri **N5Go! — New JLPT N5** yang 100% offline, modular, kompatibel dengan klik ganda `file://` sekaligus siap PWA, dengan kurikulum N5 lengkap (Kana + Youon + Kanvas Menulis, 103 Kanji, 250+ Kosakata + SRS Flashcard, 45+ Bunpou + Latihan Konjugasi, Dokkai, Choukai, dan 60+ Soal Simulasi).

**Architecture:** Aplikasi berbasis HTML/CSS/JS klasik tanpa build step dan tanpa CDN eksternal. Seluruh data dimuat ke namespace global `window.N5Data`, layanan inti (storage/SRS, audio TTS) dan modul UI (8 tab) dimuat ke `window.N5Go` lewat `<script src>` berurutan agar berjalan murni di `file://`. Service Worker (`sw.js`) dan `manifest.json` diregistrasi kondisional hanya pada protokol `http:`/`https:`.

**Tech Stack:** HTML5, Vanilla CSS3 (custom properties Light/Dark mode, responsive layout, 3D card flip), Vanilla JavaScript (ES6+ tanpa ES Modules), HTML5 Canvas (Pointer Events), Web Speech API (`ja-JP`), `localStorage`, Service Worker, Node.js `node --test` untuk pengujian otomatis.

**Spec:** `docs/superpowers/specs/2026-12-31-n5go-offline-app-design.md`

## Global Constraints

- **Zero External Requests:** Tidak boleh ada referensi ke `cdn.tailwindcss.com`, `fonts.googleapis.com`, atau URL eksternal apa pun di `index.html`, `css/`, maupun `js/`.
- **Kompatibilitas `file://` Penuh:** Semua file JS menggunakan `<script src="...">` klasik (namespace `window.N5Data` dan `window.N5Go`), tanpa `import`/`export` dan tanpa `fetch()` untuk memuat data kurikulum.
- **Service Worker Kondisional:** `sw.js` hanya diregistrasi ketika `location.protocol === 'http:' || location.protocol === 'https:'`.
- **Arsip Aman:** File `belajar_new_jlpt_n5.html` tidak boleh dihapus atau dimodifikasi.
- **Bahasa Antarmuka:** Bahasa Indonesia alami dan konsisten; font Jepang memakai system font stack (`'Hiragino Kaku Gothic ProN', 'Yu Gothic', 'Meiryo', 'Noto Sans CJK JP', 'Noto Sans JP', sans-serif`).
- **Identitas Visual:** Tema bersih N5Go! dengan aksen Vermilion (`#DC2626`), Dark Mode, Toggle Furigana/Romaji global, sidebar desktop (256px), dan navigasi mobile ergonomis untuk 8 modul.

## Review Focus

1. **Buka langsung via `file://`:** Tidak ada ES module, `fetch()`, atau registrasi SW tanpa cek protokol yang menimbulkan error CORS/SecurityError — dipin di `tests/shell.test.js` (Task 1).
2. **Import JSON rusak/salah format:** Backup JSON yang korup atau tidak memiliki struktur valid harus ditolak tanpa menimpa progres yang ada — dipin di `tests/storage.test.js` (Task 2).
3. **Migrasi `localStorage` versi lama:** Data lama di key `n5go_jlpt_progress_v1` tanpa field baru (`vocabSrs`, `masteredDokkai`, `masteredChoukai`, `audioRate`) harus bermigrasi mulus tanpa kehilangan progres — dipin di `tests/storage.test.js` (Task 2).
4. **Audio offline tanpa suara `ja-JP`:** Perangkat tanpa `speechSynthesis` atau tanpa voice `ja-JP` tidak boleh throw error atau membuat dialog Choukai macet di status "sedang memutar" — dipin di `tests/audio.test.js` (Task 3).
5. **Fokus input pencarian tidak hilang saat mengetik:** Render ulang hasil filter di Kanji, Kosakata, dan Tata Bahasa hanya memperbarui kontainer hasil (`#kanji-grid`, `#vocab-list`, `#grammar-list`) tanpa merender ulang `<input>` — dipin di `tests/modules-core.test.js` (Task 6) dan `tests/modules-learning.test.js` (Task 7).

---

### Task 1: Foundation Shell, Offline CSS & PWA Assets

**Files:**
- Create: `assets/icon.svg`
- Create: `manifest.json`
- Create: `sw.js`
- Create: `css/styles.css`
- Create: `index.html`
- Test: `tests/shell.test.js`

**Interfaces:**
- Produces:
  - DOM containers di `index.html`: `#desktop-nav`, `#mobile-nav`, `#mobile-more-sheet`, `#header-title`, `#sidebar-streak`, `#btn-toggle-reading`, `#reading-label`, `#audio-rate-select`, `#app-content`, `#kanji-modal`, `#kanji-modal-body`, `#reset-modal`, `#backup-modal`, `#toast`, `#toast-msg`.
  - Script load order di `index.html`: `js/data/*.js` → `js/storage.js` → `js/audio.js` → `js/modules/*.js` → `js/app.js`.
  - `sw.js` cache list mencakup seluruh aset lokal di atas.

- [ ] **Step 1: Write the failing test**

Buat `tests/shell.test.js` menggunakan `node:test` dan `node:assert/strict`:
- `test_no_external_urls_in_html_and_css`: baca `index.html` dan `css/styles.css`, pastikan tidak mengandung `https://` atau `http://` (kecuali `xmlns="http://www.w3.org/2000/svg"` pada inline SVG).
- `test_classic_scripts_only`: pastikan tidak ada `type="module"` di `index.html`, dan urutan `<script src>` memuat data sebelum `storage.js`, `audio.js`, `modules/*.js`, dan `app.js` paling akhir.
- `test_required_dom_ids_exist`: pastikan seluruh ID kontainer DOM di atas ada di `index.html`.
- `test_manifest_and_sw_valid`: parse `manifest.json` (pastikan `name`, `short_name`, `start_url`, `display: "standalone"`, `icons` valid) dan pastikan `sw.js` memiliki handler `install`, `activate`, `fetch`, serta mencantumkan semua file lokal.
- `test_archive_untouched`: pastikan `belajar_new_jlpt_n5.html` masih ada.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/shell.test.js`
Expected: FAIL (file `index.html`, `css/styles.css`, `manifest.json`, `sw.js` belum ada).

- [ ] **Step 3: Implement `assets/icon.svg`, `manifest.json`, `sw.js`, `css/styles.css`, and `index.html`**

- `assets/icon.svg`: Ikon kotak membulat warna `#DC2626` dengan karakter putih `五`.
- `manifest.json`: PWA manifest untuk `N5Go! — Belajar New JLPT N5`, `theme_color: "#DC2626"`, `background_color: "#F8FAFC"`, `display: "standalone"`.
- `sw.js`: Cache name `n5go-offline-v1`, precache seluruh file HTML, CSS, JS, dan `assets/icon.svg`; strategi cache-first dengan pembersihan cache lama saat `activate`.
- `css/styles.css`: Sistem styling mandiri lengkap menggunakan CSS variables (`--bg`, `--surface`, `--surface-2`, `--border`, `--text`, `--text-muted`, `--accent: #DC2626`, `--accent-hover`, `--success`, `--warning`, `--indigo`) dengan override `.dark` pada `<html>`; layout shell (desktop sidebar 256px + mobile bottom nav + sheet "Lainnya"), grid responsif, kartu, tombol, pill/badge, 3D flashcard flip (`.perspective`, `.flip-card`, `.flip-card-inner`, `.is-flipped`), kanvas menulis dengan garis bantu silang, dialog Choukai, dan modal/toast.
- `index.html`: Shell aplikasi lengkap dengan header global (toggle Furigana/Romaji, pemilih kecepatan audio `0.75x / 0.9x / 1.0x`, tombol tes audio, toggle Dark Mode), sidebar (navigasi, streak, Backup/Restore, Reset), mobile bottom nav + sheet menu lainnya, modal Kanji/Reset/Backup, toast, dan urutan `<script src>` klasik.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/shell.test.js`
Expected: PASS (5/5 tests pass).

---

### Task 2: Storage, V1 Migration, SRS Engine & Backup/Restore

**Files:**
- Create: `js/storage.js`
- Test: `tests/storage.test.js`

**Interfaces:**
- Produces on `window.N5Go.storage`:
  - `STORAGE_KEY = 'n5go_jlpt_progress_v2'`
  - `LEGACY_STORAGE_KEY = 'n5go_jlpt_progress_v1'`
  - `DEFAULT_STATE`: `{ version: 2, darkMode: false, showReading: true, audioRate: 0.9, streak: 1, lastStudyDate: 'YYYY-MM-DD', dailyReviewed: 0, dailyGoal: 20, masteredKana: [], masteredKanji: [], masteredVocab: [], masteredGrammar: [], masteredDokkai: [], masteredChoukai: [], vocabSrs: {}, quizHistory: [] }`
  - `loadState(storageImpl?) -> state`
  - `saveState(state, storageImpl?) -> boolean`
  - `resetState(currentState, storageImpl?) -> state`
  - `reviewVocabSrs(state, vocabId, quality, todayStr?) -> { state, card }` (`quality`: `0` Ulangi, `1` Sulit, `2` Baik, `3` Mudah; jika `reps >= 2` otomatis masuk `masteredVocab`)
  - `isVocabDue(state, vocabId, todayStr?) -> boolean`
  - `exportProgressJson(state) -> string`
  - `importProgressJson(jsonStr, currentState) -> { ok: boolean, state?: object, error?: string }`

- [ ] **Step 1: Write the failing test**

Buat `tests/storage.test.js`:
- `test_load_default_state_when_empty`: mengembalikan salinan `DEFAULT_STATE` yang valid.
- `test_migrate_from_v1_preserves_progress`: isi mock `localStorage` dengan `n5go_jlpt_progress_v1` (punya `masteredKana`, `masteredKanji`, `masteredVocab`, `masteredGrammar`, `quizHistory`, `streak`), pastikan `loadState()` memigrasikan semua nilai itu ke v2 dan menambahkan field baru (`vocabSrs: {}`, `masteredDokkai: []`, `masteredChoukai: []`, `audioRate: 0.9`).
- `test_daily_streak_increment_and_reset`: jika `lastStudyDate` kemarin → `streak + 1` dan `dailyReviewed = 0`; jika 3 hari lalu → `streak = 1`.
- `test_srs_review_intervals_and_auto_master`: review dengan quality `2` (Baik) dua kali meningkatkan `reps` ke 2, mengatur `dueDate` ke masa depan, dan otomatis menambahkan `vocabId` ke `masteredVocab`; quality `0` (Ulangi) mereset `reps` ke 0 dan `dueDate` ke hari ini.
- `test_export_and_import_valid_json`: round-trip export → import berhasil dan mempertahankan seluruh array progres.
- `test_import_corrupt_or_invalid_json_rejected`: JSON rusak (`"{bad"`) atau objek tanpa struktur valid (`'{"foo":1}'`) mengembalikan `{ ok: false, error: ... }` tanpa mengubah `currentState`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/storage.test.js`
Expected: FAIL (`js/storage.js` belum ada).

- [ ] **Step 3: Implement `js/storage.js`**

Implementasikan modul IIFE yang mengekspos `window.N5Go.storage` (serta kompatibel dengan `globalThis` untuk pengujian Node). Gunakan algoritma SM-2 ringan:
- `quality === 0` (Ulangi): `reps = 0`, `interval = 0`, `dueDate = today`.
- `quality === 1` (Sulit): `reps = Math.max(1, reps)`, `interval = 1`, `ease = Math.max(1.3, ease - 0.15)`.
- `quality === 2` (Baik): `reps += 1`, `interval = reps === 1 ? 1 : reps === 2 ? 3 : Math.round(interval * ease)`.
- `quality === 3` (Mudah): `reps += 1`, `interval = reps === 1 ? 3 : Math.round(interval * ease * 1.3)`, `ease = Math.min(3.0, ease + 0.15)`.
Tambahkan `dailyReviewed += 1` setiap kali review SRS dilakukan.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/storage.test.js`
Expected: PASS (6/6 tests pass).

---

### Task 3: Offline Audio TTS & Multi-Speaker Dialog Engine

**Files:**
- Create: `js/audio.js`
- Test: `tests/audio.test.js`

**Interfaces:**
- Produces on `window.N5Go.audio`:
  - `isSupported() -> boolean`
  - `hasJapaneseVoice() -> boolean`
  - `getRate() -> number`
  - `setRate(rate: number) -> number` (clamp ke `[0.75, 0.9, 1.0]` atau range `0.6..1.2`)
  - `stop() -> void`
  - `speak(text: string, opts?: { rate?: number, pitch?: number, onEnd?: fn, onUnavailable?: fn }) -> boolean`
  - `speakDialog(lines: Array<{ speaker: string, text: string }>, opts?: { rate?: number, onLineStart?: fn, onDone?: fn, onUnavailable?: fn }) -> boolean`

- [ ] **Step 1: Write the failing test**

Buat `tests/audio.test.js`:
- `test_speak_selects_japanese_voice_and_rate`: dengan mock `speechSynthesis` berisi suara `en-US` dan `ja-JP`, `speak('こんにちは')` memilih voice `ja-JP`, mengatur `lang = 'ja-JP'` dan `rate` sesuai konfigurasi.
- `test_graceful_fallback_without_speech_synthesis`: jika `speechSynthesis` undefined, `speak()` dan `speakDialog()` tidak throw error, memanggil `onUnavailable`, dan mengembalikan `false`.
- `test_graceful_fallback_without_ja_voice`: jika `getVoices()` hanya berisi `en-US`, `speak()` tetap mencoba memutar dengan `lang = 'ja-JP'` dan memberi flag bahwa suara Jepang lokal belum terdeteksi (`hasJapaneseVoice() === false`).
- `test_speak_dialog_plays_sequentially_and_can_stop`: `speakDialog` memutar 2 baris berurutan dengan pitch berbeda untuk pembicara A/B, memanggil `onLineStart(idx)` dan `onDone()`; memanggil `stop()` di tengah jalan menghentikan antrean tanpa memutar baris berikutnya.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/audio.test.js`
Expected: FAIL (`js/audio.js` belum ada).

- [ ] **Step 3: Implement `js/audio.js`**

Implementasikan wrapper Web Speech API pada `window.N5Go.audio` dengan pembatalan aman (`cancel()`), pelacakan token sesi (`dialogRunId`) agar `stop()` langsung membatalkan dialog yang sedang berjalan, serta variasi pitch ringan (`1.0` untuk pembicara pertama, `1.12` untuk pembicara kedua).

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/audio.test.js`
Expected: PASS (4/4 tests pass).

---

### Task 4: Complete JLPT N5 Curriculum Data — Kana, Kanji & Vocab

**Files:**
- Create: `js/data/kana.js`
- Create: `js/data/kanji.js`
- Create: `js/data/vocab.js`
- Test: `tests/data-core.test.js`

**Interfaces:**
- Produces on `window.N5Data`:
  - `HIRAGANA_BASIC` (50 slot grid termasuk 4 slot kosong → 46 karakter), `HIRAGANA_DAKUTEN` (25 karakter), `HIRAGANA_YOUON` (33 karakter: きゃ..ぴょ).
  - `KATAKANA_BASIC` (50 slot grid → 46 karakter), `KATAKANA_DAKUTEN` (25 karakter), `KATAKANA_YOUON` (33 karakter: キャ..ピョ).
  - `KANJI_DATA`: minimal **103** item `{ id, char, cat, on, kun, mean, strokes, ex: [{ w, r, m }] }`.
  - `VOCAB_DATA`: minimal **250** item `{ id, jp, furi, roma, mean, cat, ex, exMean }`.

- [ ] **Step 1: Write the failing test**

Buat `tests/data-core.test.js`:
- `test_kana_counts_and_fields`: verifikasi 46 basic, 25 dakuten, 33 youon untuk Hiragana dan Katakana; setiap karakter non-kosong punya `c`, `r`, `s > 0`, `tip`.
- `test_kanji_has_at_least_103_unique_entries`: verifikasi `KANJI_DATA.length >= 103`, semua `id` dan `char` unik, setiap item punya `cat`, `on`, `kun`, `mean`, `strokes > 0`, dan minimal 2 contoh `ex`.
- `test_vocab_has_at_least_250_unique_entries`: verifikasi `VOCAB_DATA.length >= 250`, semua `id` unik, setiap item punya `jp`, `furi`, `roma`, `mean`, `cat`, `ex`, `exMean` tidak kosong.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/data-core.test.js`
Expected: FAIL (file data belum ada).

- [ ] **Step 3: Implement `js/data/kana.js`, `js/data/kanji.js`, and `js/data/vocab.js`**

- `js/data/kana.js`: Pindahkan dan lengkapi data Hiragana & Katakana dari prototipe awal + tambahkan `HIRAGANA_YOUON` (33 kombinasi) dan `KATAKANA_YOUON` (33 kombinasi) lengkap dengan romaji, jumlah goresan, dan tips pengucapan.
- `js/data/kanji.js`: Pertahankan 48 Kanji awal (`k1`–`k48` agar progres v1 pengguna tetap cocok!) dan tambahkan 55 Kanji N5 sisanya (`k49`–`k103`: Arah & Posisi 上下左右中内外前後北南東西, Sekolah & Belajar 学先生校本語名文, Kata Sifat 大小長新高安古多小白赤青, Kehidupan & Kata Kerja 車電駅店社道国口目耳足立休入出言話買売作使知思待持帰起寝会泳乗).
- `js/data/vocab.js`: Pertahankan 66 kosakata awal (`v1`–`v66` agar progres v1 tetap cocok!) dan tambahkan 190+ kosakata inti JLPT N5 (`v67`–`v260`) mencakup kategori: Salam & Dasar, Waktu & Kalender, Kata Kerja, Kata Sifat-i & -na, Makanan & Minuman, Tempat & Transportasi, Keluarga & Orang, Benda Sehari-hari, Alam & Cuaca, Tubuh & Kesehatan, Hobi & Sekolah.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/data-core.test.js`
Expected: PASS (3/3 tests pass).

---

### Task 5: Complete JLPT N5 Curriculum Data — Grammar, Dokkai, Choukai & Quiz

**Files:**
- Create: `js/data/grammar.js`
- Create: `js/data/dokkai.js`
- Create: `js/data/choukai.js`
- Create: `js/data/quiz.js`
- Test: `tests/data-advanced.test.js`

**Interfaces:**
- Produces on `window.N5Data`:
  - `GRAMMAR_DATA`: minimal **45** item `{ id, title, level, formula, desc, examples: [{ jp, furi, roma, id }] }`.
  - `CONJUGATION_DATA`: minimal **24** kata kerja/sifat `{ dict, furi, mean, group, forms: { masu, te, nai, ta } }` untuk Latihan Konjugasi.
  - `DOKKAI_DATA`: minimal **8** bacaan `{ id, title, type, level, paragraphs: [{ jp, furi, id }], questions: [{ q, opts, ans, exp }] }` (masing-masing 2–3 soal).
  - `CHOUKAI_DATA`: minimal **10** latihan `{ id, title, scene, lines: [{ speaker, jp, furi, id }], question, opts, ans, exp }`.
  - `QUIZ_DATA`: minimal **60** soal `{ id, type: 'mojigoi'|'bunpou'|'dokkai'|'choukai', q, audioText?, passage?, opts: [4 strings], ans: 0..3, exp }`.

- [ ] **Step 1: Write the failing test**

Buat `tests/data-advanced.test.js`:
- `test_grammar_and_conjugation_counts`: `GRAMMAR_DATA.length >= 45` (IDs unik, `g1`–`g20` dipertahankan), `CONJUGATION_DATA.length >= 24` dengan 4 bentuk (`masu`, `te`, `nai`, `ta`).
- `test_dokkai_counts_and_valid_answers`: `DOKKAI_DATA.length >= 8`, setiap bacaan punya minimal 2 soal dengan 4 opsi dan `0 <= ans < 4`.
- `test_choukai_counts_and_dialog_lines`: `CHOUKAI_DATA.length >= 10`, setiap item punya minimal 2 baris dialog `lines` dan 4 opsi dengan `0 <= ans < 4`.
- `test_quiz_has_at_least_60_questions_covering_all_types`: `QUIZ_DATA.length >= 60`, mencakup `mojigoi`, `bunpou`, `dokkai`, dan `choukai`, setiap soal punya 4 opsi, `ans` valid, dan `exp` tidak kosong.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/data-advanced.test.js`
Expected: FAIL (file data belum ada).

- [ ] **Step 3: Implement `js/data/grammar.js`, `js/data/dokkai.js`, `js/data/choukai.js`, and `js/data/quiz.js`**

- `js/data/grammar.js`: Pertahankan `g1`–`g20` + tambahkan 26 pola wajib N5 lainnya (`g21`–`g46`: これ/それ/あれ, ここ/そこ/あそこ, Partikel の/と/も/や/ね/よ, あります/います, Kata Sifat-i & -na positif/negatif/lampau, ～ませんか, ～ましょう, ～ましょうか, ～ながら, ～てから, ～くなります/～になります, ～のが好きです/上手です, 一番, まだ～ていません, もう～ました, どのくらい/いくつ/だれ/いつ/どこ, ～でしょう, ～と思います, ～と言いました, dll.) + `CONJUGATION_DATA` (25 kata kerja Golongan 1, 2, 3).
- `js/data/dokkai.js`: 8 bacaan pendek autentik N5 (Jadwal Toko, Memo di Kulkas, Email Rencana Akhir Pekan, Pengumuman Perpustakaan, Buku Harian Liburan, Peta/Arah ke Stasiun, Surat Perkenalan, Jadwal Kelas Bahasa Jepang) masing-masing 2–3 soal pemahaman.
- `js/data/choukai.js`: 10 latihan dialog/monolog N5 (Di Stasiun, Memesan Makanan, Janji Bertemu, Belanja di Toko, Menanyakan Jalan, Rencana Akhir Pekan, Cuaca & Pakaian, Di Rumah Sakit, Pengumuman Sekolah, Perkenalan Teman Baru).
- `js/data/quiz.js`: 64 soal simulasi JLPT N5 (22 Moji-Goi, 22 Bunpou, 10 Dokkai mini, 10 Choukai audio) dengan pembahasan bahasa Indonesia yang jelas.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/data-advanced.test.js`
Expected: PASS (4/4 tests pass).

---

### Task 6: Core UI Modules — Dashboard, Kana (+ Writing Canvas & Drill) & Kanji (+ Quick Quiz)

**Files:**
- Create: `js/modules/dashboard.js`
- Create: `js/modules/kana.js`
- Create: `js/modules/kanji.js`
- Test: `tests/modules-core.test.js`

**Interfaces:**
- Consumes: `window.N5Data` (`HIRAGANA_*`, `KATAKANA_*`, `KANJI_DATA`, `VOCAB_DATA`, `GRAMMAR_DATA`, `DOKKAI_DATA`, `CHOUKAI_DATA`), `window.N5Go.state`, `window.N5Go.saveState()`, `window.N5Go.audio.speak()`, `window.N5Go.switchTab()`.
- Produces:
  - `window.N5Go.modules.dashboard`: `{ getProgressStats(state), render(el) }`
  - `window.N5Go.modules.kana`: `{ getActiveList(), render(el), initCanvas(), clearCanvas(), undoCanvas(), startDrill(), answerDrill(romaji), nextDrill() }`
  - `window.N5Go.modules.kanji`: `{ filterKanji(query, cat, status, masteredIds), render(el), updateGridOnly(), openModal(id), closeModal(), startQuiz(), answerQuiz(idx), nextQuiz() }`

- [ ] **Step 1: Write the failing test**

Buat `tests/modules-core.test.js`:
- `test_progress_stats_accurate_and_bounded`: uji `dashboard.getProgressStats` untuk state kosong (semua 0%) dan state penuh (tidak melebihi 100%, termasuk saat `masteredKana` berisi karakter dasar + dakuten + youon; progres Dokkai & Choukai ikut dihitung).
- `test_kanji_filter_and_focus_preservation`: uji `kanji.filterKanji` dengan kata kunci kanji/arti/onyomi/kunyomi dan status hafal; pastikan `kanji.js` memisahkan render bar pencarian dengan `updateGridOnly()` yang hanya menulis ke `#kanji-grid`.
- `test_kana_supports_basic_dakuten_youon`: verifikasi `kana.getActiveList()` mengembalikan daftar benar untuk mode `basic`, `dakuten`, dan `youon` baik Hiragana maupun Katakana.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/modules-core.test.js`
Expected: FAIL (modul belum ada).

- [ ] **Step 3: Implement `js/modules/dashboard.js`, `js/modules/kana.js`, and `js/modules/kanji.js`**

- `dashboard.js`: Hero readiness banner, streak & target harian (`dailyReviewed / dailyGoal`), 7 kartu progres (Kana, Kanji, Kosakata, Tata Bahasa, Dokkai, Choukai, Skor Simulasi), quick action cards (termasuk "Review Flashcard Jatuh Tempo Hari Ini" dengan badge jumlah kartu), dan info struktur resmi New JLPT N5.
- `kana.js`: Switcher Hiragana/Katakana + 3 sub-kelompok (`Dasar`, `Dakuten`, `Youon`), 3 mode tampilan: `Tabel & Detail`, `✍️ Latihan Menulis` (HTML5 Canvas dengan Pointer Events, garis bantu silang, siluet guide toggle, Hapus & Undo), dan `⚡ Latihan Cepat` (tebak bacaan + mode audio).
- `kanji.js`: Search bar & filter dirender sekali; hasil hanya merender `#kanji-grid` (sehingga input tidak kehilangan fokus). Modal detail Kanji + audio contoh kosakata. Sub-mode `⚡ Kuis Cepat Kanji` (tebak arti atau cara baca dari Kanji N5).

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/modules-core.test.js`
Expected: PASS (3/3 tests pass).

---

### Task 7: Learning Modules — Vocab (+ 3D SRS Flashcard) & Grammar (+ Conjugation Drill)

**Files:**
- Create: `js/modules/vocab.js`
- Create: `js/modules/grammar.js`
- Test: `tests/modules-learning.test.js`

**Interfaces:**
- Consumes: `window.N5Data.VOCAB_DATA`, `window.N5Data.GRAMMAR_DATA`, `window.N5Data.CONJUGATION_DATA`, `window.N5Go.storage` (`reviewVocabSrs`, `isVocabDue`), `window.N5Go.audio.speak()`.
- Produces:
  - `window.N5Go.modules.vocab`: `{ filterVocab(query, cat, deckMode, state), render(el), updateListOnly(), rateFlashcard(quality), flipFlashcard() }`
  - `window.N5Go.modules.grammar`: `{ filterGrammar(query, level, status, masteredIds), render(el), updateListOnly(), startConjugationDrill(), checkConjugation(choice) }`

- [ ] **Step 1: Write the failing test**

Buat `tests/modules-learning.test.js`:
- `test_vocab_deck_modes_due_unmastered_all`: uji `vocab.filterVocab` untuk mode `due` (hanya kartu jatuh tempo hari ini), `unmastered`, dan `all`.
- `test_vocab_and_grammar_preserve_search_focus`: pastikan `vocab.js` memperbarui `#vocab-list` via `updateListOnly()` dan `grammar.js` memperbarui `#grammar-list` via `updateListOnly()` tanpa merender ulang `<input>`.
- `test_grammar_filter_by_level_and_query`: uji pencarian berdasarkan judul pola, rumus, dan penjelasan.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/modules-learning.test.js`
Expected: FAIL (modul belum ada).

- [ ] **Step 3: Implement `js/modules/vocab.js` and `js/modules/grammar.js`**

- `vocab.js`: Mode `Daftar Kosakata` (dengan `#vocab-list` terpisah agar pencarian tidak kehilangan fokus) dan `🃏 Flashcard 3D SRS` dengan pemilih dek (`Jatuh Tempo Hari Ini`, `Belum Hafal`, `Semua`), tombol 4 tingkat penilaian (`Ulangi`, `Sulit`, `Baik`, `Mudah`) yang memanggil `N5Go.storage.reviewVocabSrs`, serta dukungan shortcut tombol `Spasi` untuk membalik kartu.
- `grammar.js`: Pencarian & filter kategori (`Semua`, `Dasar`, `Partikel`, `Konjugasi`, `Pola Kalimat`, `Penghubung`, `Perbandingan`) dengan `#grammar-list` terpisah, plus sub-mode `⚡ Latihan Konjugasi` (memilih bentuk `ます`, `て`, `ない`, atau `た` yang tepat dari kata kerja/sifat dasar dengan skor dan pembahasan).

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/modules-learning.test.js`
Expected: PASS (3/3 tests pass).

---

### Task 8: Exam & Comprehension Modules — Dokkai, Choukai, Simulasi Ujian & App Router

**Files:**
- Create: `js/modules/dokkai.js`
- Create: `js/modules/choukai.js`
- Create: `js/modules/quiz.js`
- Create: `js/app.js`
- Test: `tests/modules-exam.test.js`

**Interfaces:**
- Consumes: `window.N5Data` (`DOKKAI_DATA`, `CHOUKAI_DATA`, `QUIZ_DATA`), `window.N5Go.storage`, `window.N5Go.audio`, semua `window.N5Go.modules.*`.
- Produces:
  - `window.N5Go.modules.dokkai`: `{ render(el), selectPassage(id), answerQuestion(qIdx, optIdx), toggleTranslation() }`
  - `window.N5Go.modules.choukai`: `{ render(el), selectItem(id), playDialog(), stopDialog(), answer(optIdx), toggleTranscript() }`
  - `window.N5Go.modules.quiz`: `{ calculateJlptScore(correct, total), start(mode), selectAnswer(optIdx), finish(), render(el) }`
  - `window.N5Go` app controller di `js/app.js`: `switchTab(tabId)`, `toggleDarkMode()`, `toggleReadingGuide()`, `setAudioRate(rate)`, `openBackupModal()`, `handleExportBackup()`, `handleImportBackup(file)`, `openResetModal()`, `confirmResetProgress()`, `showToast(msg)`.

- [ ] **Step 1: Write the failing test**

Buat `tests/modules-exam.test.js`:
- `test_jlpt_score_calculation_and_pass_threshold`: `calculateJlptScore(10, 20)` → `{ pct: 50, jlptScore: 90, passed: true }`; `calculateJlptScore(8, 20)` → `{ pct: 40, jlptScore: 72, passed: false }` (ambang lulus 80/180).
- `test_all_js_files_pass_node_syntax_check`: jalankan `node --check` pada seluruh file `.js` di `js/` dan `sw.js`, pastikan exit code 0.
- `test_app_sw_registration_guarded_for_file_protocol`: pastikan `js/app.js` memeriksa `location.protocol === 'http:' || location.protocol === 'https:'` sebelum `navigator.serviceWorker.register`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/modules-exam.test.js`
Expected: FAIL (modul belum ada).

- [ ] **Step 3: Implement `js/modules/dokkai.js`, `js/modules/choukai.js`, `js/modules/quiz.js`, and `js/app.js`**

- `dokkai.js`: Daftar 8+ bacaan pendek + tampilan bacaan lengkap dengan furigana mengikuti toggle global, tombol audio per paragraf, tombol "Lihat/Sembunyikan Terjemahan", soal pemahaman 4 pilihan dengan feedback instan & pembahasan, serta tombol "Tandai Selesai".
- `choukai.js`: Daftar 10+ latihan mendengarkan + tombol Putar Dialog / Hentikan (memakai `N5Go.audio.speakDialog` dengan indikator baris aktif dan banner peringatan ramah bila suara `ja-JP` tidak tersedia), 4 pilihan jawaban, pembahasan, serta tombol "Buka Transkrip & Terjemahan".
- `quiz.js`: 5 mode latihan: `Moji-Goi` (15 soal / 8 menit), `Bunpou` (15 soal / 8 menit), `Dokkai & Choukai` (12 soal / 10 menit), `Mini Mock Test` (20 soal / 12 menit), dan `Full Mock Test` (40 soal / 25 menit). Soal Choukai di dalam simulasi dilengkapi tombol putar audio. Hasil menampilkan skor 0–180, status lulus (>= 80), pembahasan tiap soal, dan riwayat 15 ujian terakhir.
- `app.js`: Router 8 tab (`dashboard`, `kana`, `kanji`, `vocab`, `grammar`, `dokkai`, `choukai`, `quiz`), navigasi desktop sidebar + mobile bottom bar (4 tab utama + tombol `Lainnya` yang membuka bottom sheet untuk 4 tab sisanya), Backup/Restore JSON modal (download file `.json` & file picker import), Reset modal, keyboard shortcut (`Spasi` di Flashcard, `Escape` untuk tutup modal), dan registrasi `sw.js` kondisional.

- [ ] **Step 4: Run all automated tests & verify in browser**

Run: `node --test tests/*.test.js`
Expected: ALL PASS (semua suite tes hijau).

Verifikasi tambahan di akhir:
- Jalankan server lokal sementara (`python3 -m http.server`) dan uji aplikasi di browser (atau verifikasi menyeluruh seluruh 8 tab, dark mode, furigana toggle, pencarian tanpa kehilangan fokus, flashcard SRS, kanvas Kana, Dokkai, Choukai, Simulasi, dan Export/Import backup) serta pastikan 0 console error dan 0 external network requests.
