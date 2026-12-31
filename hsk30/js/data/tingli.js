(function (root) {
  'use strict';
  root.HSKData = root.HSKData || {};

  // 10 Latihan Mendengarkan Dialog Pendek (Tingli / 听力) berbasis TTS zh-CN offline
  root.HSKData.TINGLI_DATA = [
    {
      id: 't1',
      title: 'Memesan Minuman di Kafe',
      scene: 'Pelanggan memesan minuman kepada pelayan kafe.',
      lines: [
        { speaker: 'Pelayan', zh: '你好，请问你想喝点儿什么？', pin: 'Nǐ hǎo, qǐng wèn nǐ xiǎng hē diǎnr shén me?', id: 'Halo, permisi mau minum apa?' },
        { speaker: 'Pelanggan', zh: '我要一杯热咖啡，不要加糖，谢谢。', pin: 'Wǒ yào yī bēi rè kā fēi, bù yào jiā táng, xiè xie.', id: 'Saya mau secangkir kopi panas, tanpa gula, terima kasih.' },
        { speaker: 'Pelayan', zh: '好的，一共二十块钱，请稍等。', pin: 'Hǎo de, yī gòng èr shí kuài qián, qǐng shāo děng.', id: 'Baik, totalnya 20 yuan, mohon tunggu sebentar.' }
      ],
      question: 'Pelanggan memesan apa?',
      opts: ['Es kopi manis', 'Kopi panas tanpa gula', 'Teh hijau panas', 'Susu hangat'],
      ans: 1,
      exp: 'Pelanggan berkata「我要一杯热咖啡，不要加糖」(kopi panas tanpa gula).'
    },
    {
      id: 't2',
      title: 'Menanyakan Jalan ke Stasiun MRT',
      scene: 'Seorang pejalan kaki bertanya arah ke stasiun MRT.',
      lines: [
        { speaker: 'A', zh: '不好意思，请问地铁站怎么走？', pin: 'Bù hǎo yì si, qǐng wèn dì tiě zhàn zěn me zǒu?', id: 'Maaf, permisi bagaimana jalan ke stasiun MRT?' },
        { speaker: 'B', zh: '你一直往前走，到前面的红绿灯往左拐就到了，很近。', pin: 'Nǐ yī zhí wǎng qián zǒu, dào qián miàn de hóng lǜ dēng wǎng zuǒ guǎi jiù dào le, hěn jìn.', id: 'Kamu jalan lurus ke depan, sampai lampu merah depan belok kiri sudah sampai, dekat sekali.' },
        { speaker: 'A', zh: '太谢谢你了！', pin: 'Tài xiè xie nǐ le!', id: 'Terima kasih banyak!' }
      ],
      question: 'Di lampu merah depan, harus belok ke mana?',
      opts: ['Belok kanan', 'Belok kiri', 'Putar balik', 'Naik bus'],
      ans: 1,
      exp: 'Tertulis「到前面的红绿灯往左拐」(belok kiri di lampu merah depan).'
    },
    {
      id: 't3',
      title: 'Menanyakan Waktu & Jadwal Film',
      scene: 'Dua teman membicarakan jam mulai film.',
      lines: [
        { speaker: 'Lina', zh: '现在几点了？', pin: 'Xiàn zài jǐ diǎn le?', id: 'Sekarang jam berapa?' },
        { speaker: 'Ming', zh: '现在六点半了。电影七点开始，我们快走吧！', pin: 'Xiàn zài liù diǎn bàn le. Diàn yǐng qī diǎn kāi shǐ, wǒ men kuài zǒu ba!', id: 'Sekarang jam 6.30. Film mulai jam 7, ayo cepat berangkat!' },
        { speaker: 'Lina', zh: '好的，坐地铁十分钟就到电影院了。', pin: 'Hǎo de, zuò dì tiě shí fēn zhōng jiù dào diàn yǐng yuàn le.', id: 'Oke, naik MRT 10 menit sudah sampai bioskop.' }
      ],
      question: 'Jam berapa film dimulai?',
      opts: ['Jam 6.00', 'Jam 6.30', 'Jam 7.00', 'Jam 7.30'],
      ans: 2,
      exp: 'Ming berkata「电影七点开始」(film mulai jam 7).'
    },
    {
      id: 't4',
      title: 'Membeli Apel di Toko Buah',
      scene: 'Pembeli menanyakan harga apel kepada penjual.',
      lines: [
        { speaker: 'Pembeli', zh: '请问，这个苹果多少钱一斤？', pin: 'Qǐng wèn, zhè ge píng guǒ duō shao qián yī jīn?', id: 'Permisi, apel ini berapa harga per jin?' },
        { speaker: 'Penjual', zh: '六块钱一斤，很甜的！', pin: 'Liù kuài qián yī jīn, hěn tián de!', id: '6 yuan per jin, manis sekali!' },
        { speaker: 'Pembeli', zh: '那我买三斤吧。', pin: 'Nà wǒ mǎi sān jīn ba.', id: 'Kalau begitu saya beli 3 jin.' }
      ],
      question: 'Berapa total harga 3 jin apel?',
      opts: ['6 yuan', '12 yuan', '18 yuan', '24 yuan'],
      ans: 2,
      exp: '6 yuan × 3 jin = 18 yuan (十八块).'
    },
    {
      id: 't5',
      title: 'Cuaca Besok & Membawa Payung',
      scene: 'Dua teman membicarakan cuaca besok.',
      lines: [
        { speaker: 'A', zh: '你看天气预报了吗？明天天气怎么样？', pin: 'Nǐ kàn tiān qì yù bào le ma? Míng tiān tiān qì zěn me yàng?', id: 'Sudah lihat prakiraan cuaca? Bagaimana cuaca besok?' },
        { speaker: 'B', zh: '明天上午是晴天，但是下午会下雨，还刮大风。', pin: 'Míng tiān shàng wǔ shì qíng tiān, dàn shì xià wǔ huì xià yǔ, hái guā dà fēng.', id: 'Besok pagi cerah, tetapi sore akan turun hujan dan angin kencang.' },
        { speaker: 'A', zh: '那明天出门一定要带雨伞。', pin: 'Nà míng tiān chū mén yī dìng yào dài yǔ sǎn.', id: 'Kalau begitu besok keluar pasti harus bawa payung.' }
      ],
      question: 'Kapan besok diperkirakan turun hujan?',
      opts: ['Pagi hari', 'Sore hari', 'Tidak hujan', 'Sepanjang hari'],
      ans: 1,
      exp: 'Tertulis「下午会下雨」(sore hari akan turun hujan).'
    },
    {
      id: 't6',
      title: 'Izin Absen Karena Flu',
      scene: 'Siswa menelepon guru untuk meminta izin absen.',
      lines: [
        { speaker: 'Siswa', zh: '王老师您好，我今天感冒了，有点儿发烧。', pin: 'Wáng lǎo shī nín hǎo, wǒ jīn tiān gǎn mào le, yǒu diǎnr fā shāo.', id: 'Halo Guru Wang, hari ini saya flu dan agak demam.' },
        { speaker: 'Guru', zh: '没关系，你今天好好在家休息，别忘了吃药。', pin: 'Méi guān xi, nǐ jīn tiān hǎo hǎo zài jiā xiū xi, bié wàng le chī yào.', id: 'Tidak apa-apa, hari ini istirahatlah baik-baik di rumah, jangan lupa minum obat.' },
        { speaker: 'Siswa', zh: '谢谢老师，明天好了我就去上课。', pin: 'Xiè xie lǎo shī, míng tiān hǎo le wǒ jiù qù shàng kè.', id: 'Terima kasih Guru, kalau besok sembuh saya masuk kelas.' }
      ],
      question: 'Mengapa siswa tersebut tidak masuk kelas hari ini?',
      opts: ['Pergi wisata', 'Flu dan demam', 'Terlambat bangun', 'Ada rapat'],
      ans: 1,
      exp: 'Siswa berkata「我今天感冒了，有点儿发烧」(flu dan agak demam).'
    },
    {
      id: 't7',
      title: 'Meminjam Buku di Perpustakaan',
      scene: 'Mahasiswa bertanya kepada petugas perpustakaan.',
      lines: [
        { speaker: 'Mahasiswa', zh: '你好，请问我可以借这三本中文书吗？', pin: 'Nǐ hǎo, qǐng wèn wǒ kě yǐ jiè zhè sān běn zhōng wén shū ma?', id: 'Halo, permisi bolehkah saya meminjam 3 buku Mandarin ini?' },
        { speaker: 'Petugas', zh: '可以，请给我看一下你的学生证。这些书可以借两个星期。', pin: 'Kě yǐ, qǐng gěi wǒ kàn yī xià nǐ de xué sheng zhèng. Zhè xiē shū kě yǐ jiè liǎng gè xīng qī.', id: 'Boleh, tolong tunjukkan kartu pelajarmu. Buku-buku ini boleh dipinjam 2 minggu.' },
        { speaker: 'Mahasiswa', zh: '好的，谢谢您！', pin: 'Hǎo de, xiè xie nín!', id: 'Baik, terima kasih!' }
      ],
      question: 'Berapa lama buku tersebut boleh dipinjam?',
      opts: ['3 hari', '1 minggu', '2 minggu', '1 bulan'],
      ans: 2,
      exp: 'Petugas berkata「可以借两个星期」(boleh dipinjam 2 minggu).'
    },
    {
      id: 't8',
      title: 'Berangkat Kerja Naik MRT',
      scene: 'Dua rekan kerja berbincang tentang transportasi.',
      lines: [
        { speaker: 'A', zh: '你每天怎么来公司上班？', pin: 'Nǐ měi tiān zěn me lái gōng sī shàng bān?', id: 'Kamu tiap hari naik apa datang kerja ke kantor?' },
        { speaker: 'B', zh: '我以前开车，但是路上太堵了。现在我坐地铁，只要二十分钟。', pin: 'Wǒ yǐ qián kāi chē, dàn shì lù shang tài dǔ le. Xiàn zài wǒ zuò dì tiě, zhǐ yào èr shí fēn zhōng.', id: 'Dulu saya menyetir, tapi jalanan terlalu macet. Sekarang naik MRT, hanya butuh 20 menit.' },
        { speaker: 'A', zh: '坐地铁确实又快又方便。', pin: 'Zuò dì tiě què shí yòu kuài yòu fāng biàn.', id: 'Naik MRT memang cepat dan praktis.' }
      ],
      question: 'Sekarang B berangkat kerja naik apa?',
      opts: ['Menyetir mobil', 'Naik sepeda', 'Naik MRT (地铁)', 'Berjalan kaki'],
      ans: 2,
      exp: 'B berkata「现在我坐地铁」(sekarang saya naik MRT).'
    },
    {
      id: 't9',
      title: 'Memilih Hadiah Ulang Tahun',
      scene: 'Dua teman memilih hadiah ulang tahun.',
      lines: [
        { speaker: 'A', zh: '明天是小丽的生日，你买了什么礼物？', pin: 'Míng tiān shì Xiǎo lì de shēng rì, nǐ mǎi le shén me lǐ wù?', id: 'Besok ulang tahun Xiao Li, kamu beli hadiah apa?' },
        { speaker: 'B', zh: '她很喜欢画画，所以我买了一本漂亮的画册。你呢？', pin: 'Tā hěn xǐ huan huà huà, suǒ yǐ wǒ mǎi le yī běn piào liang de huà cè. Nǐ ne?', id: 'Dia sangat suka menggambar, jadi saya beli buku sketsa/album gambar yang bagus. Kamu?' },
        { speaker: 'A', zh: '我买了一个大蛋糕，大家一起吃！', pin: 'Wǒ mǎi le yī gè dà dàn gāo, dà jiā yī qǐ chī!', id: 'Saya beli sebuah kue tart besar, biar makan bersama semua!' }
      ],
      question: 'Apa hadiah yang dibeli oleh A?',
      opts: ['Buku sketsa', 'Kue tart besar', 'Pakaian baru', 'Bunga mawar'],
      ans: 1,
      exp: 'A berkata「我买了一个大蛋糕」(membeli sebuah kue tart besar).'
    },
    {
      id: 't10',
      title: 'Rencana Liburan ke Beijing',
      scene: 'Percakapan tentang rencana perjalanan.',
      lines: [
        { speaker: 'A', zh: '你去过北京吗？', pin: 'Nǐ qù guo Běi jīng ma?', id: 'Apakah kamu pernah pergi ke Beijing?' },
        { speaker: 'B', zh: '还没去过。我打算今年十月和家人一起去。', pin: 'Hái méi qù guo. Wǒ dǎ suàn jīn nián shí yuè hé jiā rén yī qǐ qù.', id: 'Belum pernah. Saya berencana pergi Oktober tahun ini bersama keluarga.' },
        { speaker: 'A', zh: '十月的北京不冷不热，是最好的旅游季节！', pin: 'Shí yuè de Běi jīng bù lěng bù rè, shì zuì hǎo de lǚ yóu jì jié!', id: 'Oktober di Beijing tidak dingin dan tidak panas, musim wisata terbaik!' }
      ],
      question: 'Kapan B berencana pergi ke Beijing?',
      opts: ['Bulan Januari', 'Bulan Juli', 'Bulan Oktober', 'Bulan Desember'],
      ans: 2,
      exp: 'B berkata「我打算今年十月和家人一起去」(Oktober tahun ini).'
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
