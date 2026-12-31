# Desain Aplikasi Web: N5Go! — Belajar Mandiri New JLPT N5 (100% Offline)

**Tanggal:** 31 Desember 2026  
**Status:** Draft (Menunggu Review & Persetujuan)  
**Basis Awal:** `belajar_new_jlpt_n5.html` (dipertahankan sebagai arsip)

---

## 1. Tujuan & Latar Belakang (Intent & Why)

Pengguna ingin mengembangkan dan melengkapi aplikasi web belajar bahasa Jepang **N5Go!** agar siap digunakan untuk **belajar mandiri persiapan ujian New JLPT N5** secara **100% offline** tanpa ketergantungan internet.

Prototipe awal (`belajar_new_jlpt_n5.html`) sudah memiliki kerangka 6 modul yang rapi (Beranda, Kana, Kanji, Kosakata, Tata Bahasa, Simulasi), tetapi masih memiliki tiga keterbatasan utama untuk belajar mandiri offline:
1. **Ketergantungan internet (CDN):** Menggunakan Tailwind CSS CDN dan Google Fonts CDN sehingga tampilan rusak total saat dibuka offline.
2. **Materi belum lengkap:** Baru mencakup 48 Kanji (dari ~100+ standar N5), 66 kosakata, 20 pola tata bahasa, belum ada Youon (きゃ/しゃ), dan belum ada modul **Dokkai (Bacaan)** serta **Choukai (Mendengarkan)** yang merupakan bagian resmi ujian JLPT N5.
3. **Fitur belajar mandiri & UX masih dasar:** Flashcard belum memakai *Spaced Repetition* (SRS), belum ada latihan menulis Kana atau latihan konjugasi, belum ada backup/restore progres ke file, dan input pencarian kehilangan fokus setiap kali mengetik karena render ulang seluruh halaman.

---

## 2. Goals, Non-Goals, dan Anti-Goals

### Goals (Target Utama)
- **100% Offline & Zero-CDN:** Seluruh styling, logika, dan data tersimpan lokal. Aplikasi langsung berjalan saat `index.html` dibuka lewat klik ganda (`file://`) **dan** siap di-*install* sebagai PWA (`manifest.json` + `sw.js`) bila dijalankan melalui `http://localhost` atau hosting HTTPS.
- **Kurikulum New JLPT N5 yang Lengkap & Autentik:**
  - **Kana:** Hiragana & Katakana lengkap (46 dasar + 25 dakuten/handakuten + 33 youon masing-masing), **Kanvas Latihan Menulis** (mouse & layar sentuh dengan garis bantu), serta *Quick Drill* (tebak bacaan & tebak suara).
  - **Kanji N5:** **103 Kanji lengkap standar N5** terkelompok per kategori, modal detail (Onyomi, Kunyomi, arti, jumlah goresan, contoh kosakata + audio), dan **Kuis Cepat Kanji**.
  - **Kosakata (Goi) & SRS Flashcard:** **250+ kosakata inti N5** terkelompok rapi, pencarian & filter tanpa kehilangan fokus, serta **Flashcard 3D dengan Spaced Repetition System (SRS)** (4 tingkat: Ulangi, Sulit, Baik, Mudah) dengan filter "Jatuh Tempo Hari Ini".
  - **Tata Bahasa (Bunpou) & Latihan Konjugasi:** **45+ pola tata bahasa N5** lengkap dengan rumus, penjelasan bahasa Indonesia, contoh kalimat + audio, filter kategori & pencarian, serta sub-mode **Latihan Konjugasi** (bentuk ます, て, ない, た).
  - **Modul Baru — Dokkai (読解 / Pemahaman Bacaan):** 8–10 bacaan pendek bergaya JLPT N5 (pengumuman, memo, email, cerita singkat) dengan furigana toggle, terjemahan tersembunyi (klik untuk membuka), dan 2–3 soal pemahaman beserta pembahasan.
  - **Modul Baru — Choukai (聴解 / Pemahaman Mendengarkan):** 10–12 latihan dialog/monolog pendek berbasis Web Speech API (`ja-JP`) offline dengan kontrol kecepatan (0.75x / 0.9x / 1.0x), pemutar ulang, soal 4 pilihan, serta transkrip & terjemahan yang dapat dibuka setelah menjawab.
  - **Simulasi Ujian N5:** Bank soal **60+ soal** (Moji-Goi, Bunpou, Dokkai, Choukai), pilihan mode per-sesi atau **Mini/Full Mock Test** berwaktu, skor skala resmi JLPT 0–180 (ambang lulus 80/180), pembahasan lengkap, dan riwayat ujian.
- **Utilitas Belajar Mandiri:**
  - **Backup & Restore Progres (Export/Import JSON)** agar progres tidak hilang saat pindah perangkat atau membersihkan browser.
  - **Migrasi Otomatis `localStorage`:** Progres yang sudah tersimpan di key lama (`n5go_jlpt_progress_v1`) otomatis terbaca dan dimigrasikan ke struktur state baru.
  - **Identitas Visual & Aksesibilitas:** Mempertahankan desain bersih N5Go! dengan aksen Vermilion (`#DC2626`), Dark Mode, Toggle Furigana/Romaji global, sidebar desktop, dan navigasi bawah di mobile.

### Non-Goals (Di Luar Cakupan Fase Ini)
- Tidak ada backend, login akun, atau sinkronisasi cloud.
- Tidak mencakup materi JLPT N4–N1 (fokus penuh menuntaskan N5; arsitektur modular memudahkan penambahan level lain di masa depan).
- Tidak menyertakan file rekaman audio MP3/WAV manusia (ukuran membengkak); audio menggunakan Web Speech API (`speechSynthesis`) bawaan OS/browser.
- Tidak mewajibkan build step (npm/Vite/Webpack) untuk menjalankan aplikasi.

### Anti-Goals (Hal yang Harus Dihindari)
- Tampilan rusak atau kehilangan CSS saat tidak ada koneksi internet.
- Aplikasi blank/error saat dibuka via protokol `file://` (misalnya akibat CORS dari `<script type="module">` atau registrasi Service Worker tanpa cek protokol).
- Input pencarian kehilangan fokus/kursor setiap kali pengguna mengetik.
- Menghapus atau menimpa file prototipe awal `belajar_new_jlpt_n5.html`.

---

## 3. Batasan Teknis (Constraints)

1. **Kompatibilitas `file://` Penuh:** Semua file JS dimuat dengan `<script src="...">` klasik (menggunakan namespace global `window.N5Data` dan `window.N5Go`) tanpa ES Modules (`import`/`export`) agar tidak terkena blokir CORS browser lokal saat dibuka lewat klik ganda.
2. **Service Worker Kondisional:** Registrasi `sw.js` hanya dijalankan ketika `location.protocol === 'http:' || location.protocol === 'https:'` sehingga tidak memunculkan error di `file://`.
3. **Zero External Requests:** Tidak ada link ke `cdn.tailwindcss.com`, `fonts.googleapis.com`, atau aset eksternal lainnya. Font Jepang memakai system font stack berkualitas tinggi (`'Hiragino Kaku Gothic ProN', 'Yu Gothic', 'Meiryo', 'Noto Sans CJK JP', 'Noto Sans JP', sans-serif`).
4. **Audio TTS Offline Graceful Fallback:** Audio menggunakan `window.speechSynthesis` dengan preferensi suara `ja-JP`. Jika perangkat tidak memiliki paket suara Jepang terpasang, aplikasi tetap berfungsi normal dan menampilkan pesan bantuan singkat (toast/banner) agar pengguna tahu cara mengaktifkan suara Jepang di OS-nya.
5. **Bahasa Antarmuka:** Bahasa Indonesia yang jelas, ramah, dan konsisten untuk instruksi, penjelasan tata bahasa, dan pembahasan soal.

---

## 4. Pendekatan yang Dipertimbangkan (Approaches)

### Pendekatan 1: Folder Modular Hybrid (`index.html` + `css/` + `js/data/` + PWA) — **Dipilih Pengguna**
- Memisahkan aplikasi menjadi file-file terstruktur (HTML shell, CSS mandiri, modul data per topik, modul logika UI, serta `manifest.json` & `sw.js`).
- Menggunakan `<script src>` klasik sehingga **tetap berjalan 100% offline lewat klik ganda `index.html` (`file://`)**, sekaligus mendukung instalasi **PWA** jika dibuka lewat server lokal/hosting.
- *Trade-off:* Saat menyalin ke perangkat lain, pengguna menyalin satu folder proyek (bukan satu file tunggal), namun jauh lebih rapi, cepat dikembangkan, dan mudah diperluas (misalnya menambah N4 nanti).

### Pendekatan 2: Satu File HTML Tunggal (`belajar_new_jlpt_n5.html`)
- Menggabungkan seluruh CSS mandiri, 103 Kanji, 250+ kosakata, 45+ tata bahasa, Dokkai, Choukai, 60+ soal, dan semua logika dalam satu file HTML.
- *Trade-off:* Paling mudah dibagikan sebagai satu file, tetapi ukuran file membengkak (±4.000+ baris), sulit dirawat/diperluas, dan tidak dapat di-*install* sebagai PWA.

---

## 5. Keputusan Arsitektur & Struktur File

*Catatan: Pengguna memilih Pendekatan 1 (Folder Modular Hybrid) dan menyerahkan detail struktur teknis kepada pengembang.*

### Struktur Folder
```
Jepang N5/
├── belajar_new_jlpt_n5.html          # Arsip prototipe awal (tidak diubah)
├── index.html                        # Entry point utama N5Go! Offline
├── manifest.json                     # Manifest PWA
├── sw.js                             # Service Worker (cache-first untuk HTTP/HTTPS)
├── assets/
│   └── icon.svg                      # Ikon aplikasi (五 / Vermilion) untuk favicon & PWA
├── css/
│   └── styles.css                    # Seluruh styling mandiri (Light/Dark mode, responsif, 3D card)
└── js/
    ├── audio.js                      # Wrapper TTS ja-JP, kontrol kecepatan, pemutar dialog Choukai
    ├── storage.js                    # State, localStorage + migrasi v1, SRS engine, Export/Import JSON
    ├── data/
    │   ├── kana.js                   # Hiragana & Katakana (Basic 46, Dakuten 25, Youon 33)
    │   ├── kanji.js                  # 103 Kanji N5 lengkap
    │   ├── vocab.js                  # 250+ Kosakata N5
    │   ├── grammar.js                # 45+ Pola Bunpou N5 + dataset latihan konjugasi
    │   ├── dokkai.js                 # 8–10 bacaan pendek Dokkai + soal
    │   ├── choukai.js                # 10–12 dialog Choukai + soal
    │   └── quiz.js                   # 60+ soal simulasi JLPT N5
    ├── modules/
    │   ├── dashboard.js              # Beranda, ringkasan progres, target harian, struktur JLPT
    │   ├── kana.js                   # Tabel Kana, inspector, Kanvas Menulis, Quick Drill
    │   ├── kanji.js                  # Grid Kanji, filter, modal detail, Kuis Cepat Kanji
    │   ├── vocab.js                  # Daftar kosakata, Flashcard 3D + SRS
    │   ├── grammar.js                # Daftar Bunpou, filter, Latihan Konjugasi
    │   ├── dokkai.js                 # Modul Pemahaman Bacaan (読解)
    │   ├── choukai.js                # Modul Pemahaman Mendengarkan (聴解)
    │   └── quiz.js                   # Simulasi Ujian & riwayat skor
    └── app.js                        # Navigasi 8 tab, modal global, shortcut, inisialisasi PWA
```

### Desain Modul Utama & UX Penting
1. **Navigasi 8 Modul:** Beranda, Kana, Kanji, Kosakata, Tata Bahasa, Dokkai, Choukai, Simulasi.
   - Desktop: Sidebar kiri tetap (256px) dengan indikator streak harian, tombol Backup/Restore, dan Reset Progres.
   - Mobile: Navigasi bawah yang nyaman (menampilkan 5 tab utama + menu "Lainnya" atau horizontal scrollable tab bar agar tidak sesak di layar kecil).
2. **Perbaikan Fokus Input Pencarian:** Pada modul Kanji, Kosakata, dan Tata Bahasa, bar pencarian/filter dirender terpisah dari kontainer daftar hasil (`#kanji-grid`, `#vocab-list`, `#grammar-list`), sehingga mengetik di kotak pencarian hanya memperbarui kontainer hasil tanpa menghapus elemen `<input>`.
3. **Sistem SRS pada Flashcard Kosakata:**
   - Setiap kosakata menyimpan metadata SRS di `state.vocabSrs[id] = { interval, ease, reps, dueDate }`.
   - Pengguna dapat memilih mode dek: **Jatuh Tempo Hari Ini**, **Belum Hafal**, atau **Semua (sesuai kategori)**.
   - Setelah membalik kartu, tersedia 4 tombol penilaian: **Ulangi (0h)**, **Sulit**, **Baik**, **Mudah**, yang memperbarui `dueDate` dan menandai status hafal secara otomatis ketika `reps >= 2`.
4. **Kanvas Latihan Menulis Kana:**
   - HTML5 `<canvas>` dengan garis bantu silang putus-putus + siluet karakter tipis (bisa di-toggle on/off), mendukung pointer/mouse dan sentuhan jari (`pointerdown/move/up` dengan `touch-action: none`), tombol Hapus & Undo.
5. **Kontrol Audio Global & Choukai:**
   - Pilihan kecepatan TTS (0.75x Pelan, 0.9x Normal, 1.0x Cepat) tersimpan di state.
   - Pada Choukai, dialog terdiri dari beberapa giliran bicara (Pembicara A & B) yang diputar berurutan dengan jeda singkat dan variasi pitch ringan agar terdengar seperti percakapan dua orang.
6. **Perhitungan Progres Akurat:**
   - Progres Kana menghitung total karakter yang tersedia per kelompok (atau 92 dasar sebagai metrik utama dengan info tambahan dakuten/youon, konsisten antara label dan penyebut).
   - Progres Dokkai & Choukai ikut ditampilkan di Beranda.

---

## 6. Yang Diserahkan kepada Pengembang (Left to the Builder)

- Penamaan kelas CSS, detail spacing, dan transisi mikro selama konsisten dengan tema Vermilion & Light/Dark mode N5Go!.
- Pemilihan spesifik 250+ kosakata, 45+ pola tata bahasa, 8–10 bacaan Dokkai, 10–12 dialog Choukai, dan 60+ soal simulasi selama akurat, autentik level New JLPT N5, dan memakai bahasa Indonesia yang alami.
- Konstanta detail algoritma SRS (misalnya SM-2 sederhana dengan ease factor awal 2.5, interval awal 1 → 3 → 6 hari).
- Desain menu navigasi mobile untuk 8 modul (misal 4 tab utama + drawer/sheet "Lainnya", atau tab bar scrollable yang ergonomis).
- Strategi verifikasi menyeluruh: pengecekan sintaks & integritas data seluruh file JS, uji fungsi di browser (baik lewat `http://localhost` maupun verifikasi kompatibilitas `file://`), dan memastikan tidak ada request jaringan eksternal.
