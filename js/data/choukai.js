(function (root) {
  'use strict';
  root.N5Data = root.N5Data || {};

  // 10 Latihan Mendengarkan Dialog Pendek (Choukai / 聴解) Berbasis TTS Offline
  root.N5Data.CHOUKAI_DATA = [
    {
      id: 'c1',
      title: 'Memesan di Kafe',
      scene: 'Seorang pelanggan memesan minuman dan makanan kepada pegawai kafe.',
      lines: [
        { speaker: 'Pegawai', jp: 'いらっしゃいませ。ご注文はお決まりですか。', furi: 'いらっしゃいませ。ごちゅうもん は おきまりですか。', id: 'Selamat datang. Sudah menentukan pesanan?' },
        { speaker: 'Pelanggan', jp: 'はい。冷たいコーヒーを一つと、チーズケーキを一つください。', furi: 'はい。つめたい コーヒー を ひとつ と、チーズケーキ を ひとつ ください。', id: 'Ya. Tolong satu es kopi dan satu cheesecake.' },
        { speaker: 'Pegawai', jp: 'かしこまりました。全部で七百五十円です。', furi: 'かしこまりました。ぜんぶ で ななひゃくごじゅうえん です。', id: 'Baik. Totalnya 750 yen.' }
      ],
      question: 'Pelanggan memesan apa?',
      opts: ['Kopi panas dan roti', 'Es kopi dan cheesecake', 'Teh hijau dan cheesecake', 'Dua es kopi'],
      ans: 1,
      exp: 'Pelanggan berkata「冷たいコーヒーを一つと、チーズケーキを一つください」(es kopi 1 dan cheesecake 1).'
    },
    {
      id: 'c2',
      title: 'Janji Bertemu di Stasiun',
      scene: 'Dua teman membuat janji untuk pergi menonton film besok.',
      lines: [
        { speaker: 'Rina', jp: '明日、映画は何時から始まりますか。', furi: 'あした、えいが は なんじ から はじまりますか。', id: 'Besok filmnya mulai jam berapa?' },
        { speaker: 'Ken', jp: '午後二時からですよ。一時半に駅の南口で会いましょうか。', furi: 'ごご にじ から ですよ。いちじはん に えき の みなみぐち で あいましょうか。', id: 'Mulai jam 2 siang. Bagaimana kalau bertemu jam 1.30 di pintu selatan stasiun?' },
        { speaker: 'Rina', jp: 'いいですね。じゃあ、一時半に南口で！', furi: 'いいですね。じゃあ、いちじはん に みなみぐち で！', id: 'Bagus. Kalau begitu jam 1.30 di pintu selatan!' }
      ],
      question: 'Jam berapa dan di mana mereka akan bertemu?',
      opts: ['Jam 14.00 di pintu selatan', 'Jam 13.30 di pintu utara', 'Jam 13.30 di pintu selatan', 'Jam 13.00 di depan bioskop'],
      ans: 2,
      exp: 'Mereka sepakat「一時半に駅の南口で」(jam 13.30 di pintu selatan stasiun).'
    },
    {
      id: 'c3',
      title: 'Menanyakan Jalan ke Kantor Pos',
      scene: 'Seorang pejalan kaki bertanya arah kepada petugas.',
      lines: [
        { speaker: 'A', jp: 'すみません、この近くに郵便局はありますか。', furi: 'すみません、この ちかく に ゆうびんきょく は ありますか。', id: 'Permisi, apakah di dekat sini ada kantor pos?' },
        { speaker: 'B', jp: 'はい、ありますよ。この道をまっすぐ行って、二つ目の角を右に曲がってください。', furi: 'はい、ありますよ。この みち を まっすぐ いって、ふたつめ の かど を みぎ に まがってください。', id: 'Ya, ada. Jalan lurus di jalan ini, lalu belok kanan di belokan kedua.' },
        { speaker: 'A', jp: '二つ目の角を右ですね。ありがとうございます。', furi: 'ふたつめ の かど を みぎ ですね。ありがとうございます。', id: 'Belok kanan di belokan kedua ya. Terima kasih.' }
      ],
      question: 'Bagaimana cara menuju kantor pos?',
      opts: ['Belok kiri di belokan pertama', 'Belok kanan di belokan pertama', 'Belok kiri di belokan kedua', 'Belok kanan di belokan kedua'],
      ans: 3,
      exp: 'Petugas menjelaskan「二つ目の角を右に曲がってください」(belok kanan di sudut/belokan kedua).'
    },
    {
      id: 'c4',
      title: 'Belanja Buah di Supermarket',
      scene: 'Percakapan di kasir/toko buah.',
      lines: [
        { speaker: 'Pembeli', jp: 'すみません、このりんごはいくらですか。', furi: 'すみません、この りんご は いくらですか。', id: 'Permisi, apel ini berapa harganya?' },
        { speaker: 'Penjual', jp: '一つ百五十円です。三つで四百円になりますよ。', furi: 'ひとつ ひゃくごじゅうえん です。みっつ で よんひゃくえん に なりますよ。', id: 'Satu buah 150 yen. Kalau tiga buah jadi 400 yen lho.' },
        { speaker: 'Pembeli', jp: 'じゃあ、安いですね。三つください。', furi: 'じゃあ、やすいですね。みっつ ください。', id: 'Wah, murah ya. Tolong tiga buah.' }
      ],
      question: 'Berapa total yang harus dibayar pembeli?',
      opts: ['150 yen', '300 yen', '400 yen', '450 yen'],
      ans: 2,
      exp: 'Pembeli membeli 3 apel dengan harga paket「三つで四百円」(400 yen).'
    },
    {
      id: 'c5',
      title: 'Rencana Libur Akhir Pekan',
      scene: 'Dua rekan kerja membicarakan rencana hari Minggu.',
      lines: [
        { speaker: 'Yuki', jp: '田中さん、日曜日は何かしますか。', furi: 'たなかさん、にちようび は なにか しますか。', id: 'Tanaka-san, hari Minggu mau melakukan sesuatu?' },
        { speaker: 'Tanaka', jp: '午前中は部屋を掃除します。午後は友達とテニスをするつもりです。', furi: 'ごぜんちゅう は へや を そうじします。ごご は ともだち と テニス を する つもりです。', id: 'Pagi bersih-bersih kamar. Siang berencana main tenis dengan teman.' },
        { speaker: 'Yuki', jp: 'いいですね。私は家でゆっくり本を読みます。', furi: 'いいですね。わたし は いえ で ゆっくり ほん を よみます。', id: 'Enak ya. Saya akan santai membaca buku di rumah.' }
      ],
      question: 'Apa rencana Tanaka pada Minggu siang?',
      opts: ['Membersihkan kamar', 'Membaca buku di rumah', 'Bermain tenis bersama teman', 'Pergi berbelanja'],
      ans: 2,
      exp: 'Tanaka berkata「午後は友達とテニスをするつもりです」(siang berencana main tenis bersama teman).'
    },
    {
      id: 'c6',
      title: 'Cuaca dan Membawa Payung',
      scene: 'Ibu mengingatkan anaknya sebelum berangkat sekolah.',
      lines: [
        { speaker: 'Ibu', jp: 'いってらっしゃい。あ、ちょっと待って！傘を持った？', furi: 'いってらっしゃい。あ、ちょっと まって！かさ を もった？', id: 'Hati-hati di jalan. Eh, tunggu sebentar! Sudah bawa payung?' },
        { speaker: 'Anak', jp: '今は晴れているから、大丈夫だよ。', furi: 'いま は はれているから、だいじょうぶ だよ。', id: 'Sekarang sedang cerah kok, tidak apa-apa.' },
        { speaker: 'Ibu', jp: '天気予報で、夕方から強い雨が降るって言っていたわよ。持って行きなさい。', furi: 'てんきよほう で、ゆうがた から つよい あめ が ふる って いっていたわよ。もっていきなさい。', id: 'Prakiraan cuaca bilang sore akan turun hujan deras lho. Bawalah.' }
      ],
      question: 'Mengapa ibu menyuruh membawa payung?',
      opts: ['Karena sekarang sedang hujan', 'Karena sore nanti akan turun hujan deras', 'Karena salju akan turun', 'Karena payung temannya tertinggal'],
      ans: 1,
      exp: 'Ibu berkata「夕方から強い雨が降る」(sore akan turun hujan deras).'
    },
    {
      id: 'c7',
      title: 'Naik Kereta ke Bandara',
      scene: 'Wisatawan bertanya kepada petugas stasiun.',
      lines: [
        { speaker: 'Wisatawan', jp: 'すみません、空港行きの電車は何番線ですか。', furi: 'すみません、くうこうゆき の でんしゃ は なんばんせん です か。', id: 'Permisi, kereta tujuan bandara di peron berapa?' },
        { speaker: 'Petugas', jp: '三番線です。次の電車は十時十五分に出ますよ。', furi: 'さんばんせん です。つぎ の でんしゃ は じゅうじ じゅうごふん に でますよ。', id: 'Peron 3. Kereta berikutnya berangkat jam 10.15.' },
        { speaker: 'Wisatawan', jp: 'あと十分ですね。分かりました、ありがとうございます。', furi: 'あと じゅっぷん ですね。わかりました、ありがとうございます。', id: '10 menit lagi ya. Mengerti, terima kasih.' }
      ],
      question: 'Di peron berapa kereta tujuan bandara?',
      opts: ['Peron 1', 'Peron 2', 'Peron 3', 'Peron 5'],
      ans: 2,
      exp: 'Petugas menjawab「三番線です」(peron 3).'
    },
    {
      id: 'c8',
      title: 'Kunjungan ke Klinik / Dokter',
      scene: 'Dokter memeriksa pasien yang sedang flu.',
      lines: [
        { speaker: 'Dokter', jp: 'どうしましたか。', furi: 'どうしましたか。', id: 'Ada keluhan apa?' },
        { speaker: 'Pasien', jp: '昨日の夜から熱があって、頭も痛いです。', furi: 'きのう の よる から ねつ が あって、あたま も いたいです。', id: 'Sejak tadi malam saya demam dan kepala juga sakit.' },
        { speaker: 'Dokter', jp: '風邪ですね。薬を出しますから、ご飯のあとで飲んで、今日は家でゆっくり休んでください。', furi: 'かぜ ですね。くすり を だしますから、ごはん の あとで のんで、きょう は いえ で ゆっくり やすんでください。', id: 'Ini flu ya. Saya beri obat, minumlah setelah makan, dan hari ini istirahatlah di rumah.' }
      ],
      question: 'Kapan pasien harus minum obat?',
      opts: ['Sebelum makan', 'Setelah makan', 'Sebelum tidur saja', 'Pagi saja'],
      ans: 1,
      exp: 'Dokter berpesan「ご飯のあとで飲んで」(minum setelah makan).'
    },
    {
      id: 'c9',
      title: 'Meminjam Buku di Perpustakaan',
      scene: 'Mahasiswa bertanya aturan pinjam kepada pustakawan.',
      lines: [
        { speaker: 'Mahasiswa', jp: 'すみません、この辞書も借りることができますか。', furi: 'すみません、この じしょ も かりる ことができますか。', id: 'Permisi, apakah kamus ini juga boleh dipinjam?' },
        { speaker: 'Pustakawan', jp: 'すみません、辞書は図書館の中で使ってください。持って帰ってはいけません。', furi: 'すみません、じしょ は としょかん の なか で つかってください。もってかえってはいけません。', id: 'Maaf, kamus silakan dipakai di dalam perpustakaan. Tidak boleh dibawa pulang.' },
        { speaker: 'Mahasiswa', jp: 'そうですか。じゃあ、こちらの小説だけ借ります。', furi: 'そうですか。じゃあ、こちら の しょうせつ だけ かります。', id: 'Begitu ya. Kalau begitu saya pinjam novel ini saja.' }
      ],
      question: 'Apa yang akhirnya dipinjam mahasiswa itu?',
      opts: ['Kamus saja', 'Novel saja', 'Kamus dan novel', 'Tidak meminjam apa pun'],
      ans: 1,
      exp: 'Mahasiswa berkata「こちらの小説だけ借ります」(pinjam novel ini saja).'
    },
    {
      id: 'c10',
      title: 'Perkenalan Teman Baru',
      scene: 'Percakapan perkenalan di kelas bahasa Jepang.',
      lines: [
        { speaker: 'Budi', jp: 'はじめまして、ブディです。インドネシアから来ました。', furi: 'はじめまして、ブディ です。インドネシア から きました。', id: 'Perkenalkan, saya Budi. Berasal dari Indonesia.' },
        { speaker: 'Sato', jp: 'はじめまして、佐藤です。日本に来てどのくらいですか。', furi: 'はじめまして、さとう です。にほん に きて どのくらいですか。', id: 'Perkenalkan, saya Sato. Sudah berapa lama di Jepang?' },
        { speaker: 'Budi', jp: 'まだ三か月です。日本の料理が大好きです。', furi: 'まだ さんかげつ です。にほん の りょうり が だいすき です。', id: 'Baru 3 bulan. Saya sangat suka masakan Jepang.' }
      ],
      question: 'Sudah berapa lama Budi berada di Jepang?',
      opts: ['3 minggu', '3 bulan', '3 tahun', '6 bulan'],
      ans: 1,
      exp: 'Budi menjawab「まだ三か月です」(baru 3 bulan).'
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
