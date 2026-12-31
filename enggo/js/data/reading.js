(function (root) {
  'use strict';
  root.EngData = root.EngData || {};

  // 8 CEFR A1-A2 Reading Passages (Emails, Notices, Articles, Stories)
  root.EngData.READING_DATA = [
    {
      id:'r1', title:'Email: Team Lunch on Friday', level:'A1', type:'Email',
      paragraphs:[
        { en:'Hi everyone, I hope you are having a productive week. Because we finished the website redesign ahead of our deadline, our manager wants to celebrate with a team lunch this Friday at 12:30 PM.', id:'Hai semuanya, semoga minggu kalian produktif. Karena kita menyelesaikan desain ulang situs web lebih cepat dari tenggat waktu, manajer kita ingin merayakannya dengan makan siang tim hari Jumat ini pukul 12:30 siang.' },
        { en:'We will go to Green Garden Restaurant, which is just five minutes on foot from our office. Please reply to this email before Thursday afternoon if you have any food allergies.', id:'Kita akan pergi ke Green Garden Restaurant, yang hanya lima menit jalan kaki dari kantor kita. Harap balas email ini sebelum Kamis sore jika Anda memiliki alergi makanan.' }
      ],
      questions:[
        { q:'Why is the team having a special lunch?', opts:['It is the manager’s birthday','They finished a project early','A new colleague is joining','The office is moving'], ans:1, exp:'Teks menyebutkan: "Because we finished the website redesign ahead of our deadline..."' },
        { q:'When should employees report food allergies?', opts:['Before Friday noon','Before Thursday afternoon','At the restaurant','Next Monday'], ans:1, exp:'Teks menyebutkan: "Please reply to this email before Thursday afternoon if you have any food allergies."' }
      ]
    },
    {
      id:'r2', title:'Notice: City Library Weekend Hours', level:'A1', type:'Pengumuman',
      paragraphs:[
        { en:'Attention Visitors: Starting next month, the Central City Library will open earlier on weekends. On Saturdays and Sundays, our doors will open from 8:00 AM to 6:00 PM.', id:'Perhatian Pengunjung: Mulai bulan depan, Perpustakaan Kota Pusat akan buka lebih awal di akhir pekan. Pada hari Sabtu dan Minggu, pintu kami buka dari pukul 08:00 hingga 18:00.' },
        { en:'Please note that the quiet study room on the third floor will be closed this Saturday morning for air conditioner repairs. Free Wi-Fi and computer desks on the second floor remain available.', id:'Harap diperhatikan bahwa ruang belajar tenang di lantai tiga akan tutup Sabtu pagi ini untuk perbaikan AC. Wi-Fi gratis dan meja komputer di lantai dua tetap tersedia.' }
      ],
      questions:[
        { q:'What time will the library open on Sundays starting next month?', opts:['6:00 AM','8:00 AM','9:00 AM','10:00 AM'], ans:1, exp:'Teks: "On Saturdays and Sundays, our doors will open from 8:00 AM to 6:00 PM."' },
        { q:'Why is the third-floor study room closed this Saturday morning?', opts:['There is a book fair','It is being painted','The air conditioner is being repaired','There is no Wi-Fi'], ans:2, exp:'Teks: "closed this Saturday morning for air conditioner repairs."' }
      ]
    },
    {
      id:'r3', title:'My Morning Routine in Bandung', level:'A1', type:'Cerita Pendek',
      paragraphs:[
        { en:'My name is Nadia, and I usually wake up at 5:30 AM. The air in Bandung is cool and fresh in the morning, so I love going for a twenty-minute walk around my neighborhood.', id:'Nama saya Nadia, dan saya biasanya bangun pukul 05:30 pagi. Udara di Bandung sejuk dan segar di pagi hari, jadi saya suka jalan kaki dua puluh menit di sekitar lingkungan rumah.' },
        { en:'After I get home, I take a quick shower and make a cup of hot tea. I prefer tea to coffee because coffee makes me feel nervous. At 7:30 AM, I ride my motorbike to work.', id:'Setelah pulang, saya mandi cepat dan membuat secangkir teh panas. Saya lebih suka teh daripada kopi karena kopi membuat saya merasa gugup/gelisah. Pukul 07:30 pagi, saya naik motor ke kantor.' }
      ],
      questions:[
        { q:'How long does Nadia walk in the morning?', opts:['10 minutes','15 minutes','20 minutes','30 minutes'], ans:2, exp:'Teks: "going for a twenty-minute walk around my neighborhood."' },
        { q:'Why does Nadia prefer tea to coffee?', opts:['Tea is cheaper','Coffee makes her feel nervous','She ran out of coffee','Her doctor told her to'], ans:1, exp:'Teks: "I prefer tea to coffee because coffee makes me feel nervous."' }
      ]
    },
    {
      id:'r4', title:'Travel Blog: First Trip to Kyoto', level:'A2', type:'Artikel',
      paragraphs:[
        { en:'Last autumn, I traveled abroad for the first time and visited Kyoto, Japan. I was a little worried about getting lost, so I downloaded an offline map app before my departure.', id:'Musim gugur lalu, saya bepergian ke luar negeri untuk pertama kalinya dan mengunjungi Kyoto, Jepang. Saya agak khawatir tersesat, jadi saya mengunduh aplikasi peta offline sebelum keberangkatan.' },
        { en:'The city was even more beautiful than the photos! I visited ancient temples, ate delicious ramen, and met very polite local people. Although I only stayed for four days, it was an unforgettable experience.', id:'Kotanya bahkan lebih indah daripada di foto! Saya mengunjungi kuil-kuil kuno, makan ramen yang lezat, dan bertemu penduduk lokal yang sangat sopan. Meskipun hanya tinggal selama empat hari, itu adalah pengalaman yang tak terlupakan.' }
      ],
      questions:[
        { q:'How did the writer prepare so they would not get lost?', opts:['Hired a private driver','Bought a paper dictionary','Downloaded an offline map app','Studied Japanese for five years'], ans:2, exp:'Teks: "so I downloaded an offline map app before my departure."' },
        { q:'How long did the writer stay in Kyoto?', opts:['Two days','Four days','One week','Two weeks'], ans:1, exp:'Teks: "Although I only stayed for four days..."' }
      ]
    },
    {
      id:'r5', title:'Tips for Better Sleep', level:'A2', type:'Artikel Kesehatan',
      paragraphs:[
        { en:'Many people feel tired during the day because they do not get enough quality sleep. Doctors recommend sleeping seven to eight hours every night and going to bed at the same time daily.', id:'Banyak orang merasa lelah di siang hari karena tidak mendapatkan tidur berkualitas yang cukup. Dokter menyarankan tidur tujuh hingga delapan jam setiap malam dan tidur pada jam yang sama setiap hari.' },
        { en:'Another simple habit is to turn off smartphones and laptops at least thirty minutes before bed. Bright screens tell your brain to stay awake. Instead, try reading a printed book or listening to calm music.', id:'Kebiasaan sederhana lainnya adalah mematikan ponsel pintar dan laptop setidaknya tiga puluh menit sebelum tidur. Layar terang memberi tahu otak untuk tetap terjaga. Sebagai gantinya, cobalah membaca buku cetak atau mendengarkan musik tenang.' }
      ],
      questions:[
        { q:'How many hours of sleep do doctors recommend?', opts:['4 to 5 hours','5 to 6 hours','7 to 8 hours','10 to 12 hours'], ans:2, exp:'Teks: "Doctors recommend sleeping seven to eight hours every night."' },
        { q:'Why should you turn off bright screens before bed?', opts:['To save electricity','Because they tell your brain to stay awake','Because apps update at night','To keep your phone cool'], ans:1, exp:'Teks: "Bright screens tell your brain to stay awake."' }
      ]
    },
    {
      id:'r6', title:'Job Ad: Junior Customer Support', level:'A2', type:'Lowongan Kerja',
      paragraphs:[
        { en:'BrightTech is looking for a friendly and patient Junior Customer Support Officer to join our remote team. Your main responsibility is to answer customer emails and chat messages in clear English.', id:'BrightTech sedang mencari Junior Customer Support Officer yang ramah dan sabar untuk bergabung dengan tim jarak jauh kami. Tanggung jawab utama Anda adalah menjawab email dan pesan chat pelanggan dalam bahasa Inggris yang jelas.' },
        { en:'You do not need prior experience because full training will be provided. However, good communication skills and a reliable internet connection are required. Send your CV before May 20th.', id:'Anda tidak memerlukan pengalaman sebelumnya karena pelatihan penuh akan disediakan. Namun, keterampilan komunikasi yang baik dan koneksi internet yang andal diwajibkan. Kirim CV Anda sebelum 20 Mei.' }
      ],
      questions:[
        { q:'Where will the successful candidate work?', opts:['At a factory','Remotely (from home)','At the airport','In a retail store'], ans:1, exp:'Teks: "to join our remote team" (tim kerja jarak jauh).' },
        { q:'What is NOT required to apply for this job?', opts:['Good communication skills','Clear written English','Previous work experience','Reliable internet connection'], ans:2, exp:'Teks: "You do not need prior experience because full training will be provided."' }
      ]
    },
    {
      id:'r7', title:'Message: Rescheduling Coffee', level:'A1', type:'Pesan Singkat',
      paragraphs:[
        { en:'Hey Sam, I’m really sorry, but I have to put off our coffee meeting this afternoon. My train was delayed by forty minutes because of heavy rain, and I still have to finish an urgent report before 5 PM.', id:'Hei Sam, saya benar-benar minta maaf, tapi saya harus menunda pertemuan ngopi kita sore ini. Kereta saya tertunda empat puluh menit karena hujan deras, dan saya masih harus menyelesaikan laporan mendesak sebelum jam 5 sore.' },
        { en:'Are you free tomorrow morning around 9:30 AM instead? I’ll buy your coffee to make up for today! Let me know if that works for you.', id:'Apakah kamu luang besok pagi sekitar jam 9:30 sebagai gantinya? Saya akan traktir kopimu untuk menebus hari ini! Kabari saya kalau waktunya cocok.' }
      ],
      questions:[
        { q:'Why was the sender’s train delayed?', opts:['A broken engine','Heavy rain','Too many passengers','A schedule change'], ans:1, exp:'Teks: "My train was delayed by forty minutes because of heavy rain."' },
        { q:'What does the sender offer to do tomorrow?', opts:['Finish Sam’s report','Drive Sam to work','Buy Sam’s coffee','Meet at 5 PM'], ans:2, exp:'Teks: "I’ll buy your coffee to make up for today!"' }
      ]
    },
    {
      id:'r8', title:'Learning English by Yourself', level:'A2', type:'Artikel Edukasi',
      paragraphs:[
        { en:'You do not need to live abroad to become confident in English. Research shows that studying for fifteen minutes every day is much more effective than studying for three hours only once a week.', id:'Anda tidak perlu tinggal di luar negeri untuk menjadi percaya diri dalam bahasa Inggris. Penelitian menunjukkan bahwa belajar lima belas menit setiap hari jauh lebih efektif daripada belajar tiga jam hanya seminggu sekali.' },
        { en:'Try combining four habits: review vocabulary with flashcards, listen to short dialogues, read simple articles, and speak out loud even when you are alone. Remember, making mistakes is a natural part of learning.', id:'Cobalah menggabungkan empat kebiasaan: ulas kosakata dengan flashcard, dengarkan dialog singkat, baca artikel sederhana, dan ucapkan keras-keras meski sedang sendirian. Ingat, membuat kesalahan adalah bagian alami dari belajar.' }
      ],
      questions:[
        { q:'According to the article, which study habit is more effective?', opts:['15 minutes every day','3 hours once a week','Only memorizing grammar rules','Never making mistakes'], ans:0, exp:'Teks: "studying for fifteen minutes every day is much more effective than studying for three hours only once a week."' },
        { q:'What attitude toward mistakes does the writer suggest?', opts:['Avoid speaking until perfect','Mistakes are a natural part of learning','Only write instead of speaking','Restart from zero after a mistake'], ans:1, exp:'Teks: "Remember, making mistakes is a natural part of learning."' }
      ]
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
