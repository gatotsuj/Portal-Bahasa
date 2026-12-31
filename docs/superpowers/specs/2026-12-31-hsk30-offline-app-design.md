# Desain Aplikasi Web: HSK3.0 Go! — Belajar Mandiri New HSK 3.0 Band 1 (100% Offline)

**Tanggal:** 31 Desember 2026  
**Folder:** `hsk30/` (terpisah dari N5Go!; arsip `belajar_new_hsk_3_0_band_1.html` tetap utuh)  
**Arsitektur:** Folder Modular Hybrid + PWA (`hsk30/index.html`, `css/styles.css`, `js/data/*.js`, `js/modules/*.js`, `manifest.json`, `sw.js`) — 100% offline, zero CDN, `<script src>` klasik (`window.HSKData`, `window.HSKGo`), Service Worker kondisional `http(s):`.

## Cakupan New HSK 3.0 Band 1
- **Pinyin & Nada:** 5 nada berwarna (Merah/Kuning/Hijau/Biru/Abu), 23 Initial, 26 Final, 40+ soal Drill Tebak Nada.
- **Hanzi Band 1:** 300 karakter lengkap standar New HSK 3.0 Band 1 (`h1`–`h300`, mempertahankan `h1`–`h52` untuk migrasi `hsk30go_progress_v1`), modal detail + radikal + **Kanvas Menulis Tian Zi Ge (田字格)** (Pointer Events + Undo/Hapus + panduan toggle) + Kuis Cepat Hanzi.
- **Kosakata & Flashcard 3D SRS:** 500 kosakata lengkap Band 1 (`v1`–`v500`, mempertahankan `v1`–`v75`), kelas kata, Pinyin berwarna, pencarian tanpa hilang fokus di Daftar & Flashcard, paginasi 60/halaman, dan SRS (Ulangi/Sulit/Baik/Mudah).
- **Tata Bahasa (Yufa):** 50 pola lengkap Band 1 (`g1`–`g50`, mempertahankan `g1`–`g20`) + Latihan Lengkapi Kalimat.
- **Yuedu (阅读 — Membaca):** 8 bacaan pendek Band 1 dengan toggle Pinyin & terjemahan + soal pemahaman.
- **Tingli (听力 — Mendengarkan):** 10 dialog Mandarin (`zh-CN` TTS offline, multi-pembicara) + transkrip & soal.
- **Simulasi Ujian HSK 3.0:** 60+ soal (Listening, Vocab/Hanzi, Grammar/Reading), skor skala 0–200 (ambang lulus resmi HSK 1: 120/200), pembahasan, riwayat, plus Backup/Restore JSON.
