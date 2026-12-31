(function (root) {
  'use strict';
  root.EngData = root.EngData || {};

  // 10 Interactive Speaking Dialogues (d1-d5 preserved verbatim + d6-d10 new practical A1-A2 scenarios)
  root.EngData.DIALOG_DATA = [
    {
      id:'d1', title:'Perkenalan & Small Talk', level:'A1', icon:'👋',
      desc:'Memperkenalkan diri, menanyakan asal, pekerjaan, dan basa-basi sopan.',
      lines:[
        { sp:'Alex', en:'Hi! I don’t think we’ve met before. I’m Alex.', id:'Hai! Sepertinya kita belum pernah bertemu. Saya Alex.' },
        { sp:'Rina', en:'Nice to meet you, Alex. I’m Rina from Indonesia.', id:'Senang bertemu denganmu, Alex. Saya Rina dari Indonesia.' },
        { sp:'Alex', en:'Nice to meet you too! What do you do for a living?', id:'Senang bertemu denganmu juga! Apa pekerjaanmu?' },
        { sp:'Rina', en:'I work as a graphic designer. How about you?', id:'Saya bekerja sebagai desainer grafis. Bagaimana denganmu?' },
        { sp:'Alex', en:'I’m a software developer. Are you enjoying the event so far?', id:'Saya seorang pengembang perangkat lunak. Apakah kamu menikmati acaranya sejauh ini?' },
        { sp:'Rina', en:'Yes, it’s been great! Everyone here is very friendly.', id:'Ya, luar biasa! Semua orang di sini sangat ramah.' }
      ],
      phrases:[
        { en:'What do you do for a living?', id:'Apa pekerjaanmu?' },
        { en:'I work as a ...', id:'Saya bekerja sebagai ...' },
        { en:'Nice to meet you!', id:'Senang bertemu denganmu!' }
      ]
    },
    {
      id:'d2', title:'Memesan di Kafe', level:'A1', icon:'☕',
      desc:'Memesan minuman dan makanan dengan sopan menggunakan "I’d like" dan "Could I".',
      lines:[
        { sp:'Barista', en:'Good morning! Welcome to Blue Bean Cafe. What can I get for you?', id:'Selamat pagi! Selamat datang di Blue Bean Cafe. Mau pesan apa?' },
        { sp:'Budi', en:'Hi, I’d like an iced latte with less sugar, please.', id:'Hai, saya mau pesan es latte dengan sedikit gula, tolong.' },
        { sp:'Barista', en:'Sure! Would you like that for here or to go?', id:'Tentu! Untuk diminum di sini atau dibawa pulang?' },
        { sp:'Budi', en:'For here, please. Also, could I have a chocolate croissant?', id:'Di sini saja. Juga, boleh saya pesan satu croissant cokelat?' },
        { sp:'Barista', en:'Of course. That will be seven dollars and fifty cents.', id:'Tentu saja. Totalnya tujuh dolar lima puluh sen.' },
        { sp:'Budi', en:'Here you go. Can I pay by card?', id:'Ini dia. Bisakah saya bayar dengan kartu?' }
      ],
      phrases:[
        { en:'I’d like ..., please.', id:'Saya ingin memesan ..., tolong.' },
        { en:'For here or to go?', id:'Makan di sini atau dibawa pulang?' },
        { en:'Can I pay by card?', id:'Bisakah saya bayar pakai kartu?' }
      ]
    },
    {
      id:'d3', title:'Menanyakan Arah', level:'A2', icon:'🗺️',
      desc:'Menanyakan jalan menuju stasiun dan memahami petunjuk arah dasar.',
      lines:[
        { sp:'Siti', en:'Excuse me, could you tell me how to get to the train station?', id:'Permisi, bisakah Anda memberi tahu cara menuju stasiun kereta?' },
        { sp:'Local', en:'Sure! Go straight ahead for two blocks, then turn left at the traffic light.', id:'Tentu! Jalan lurus terus selama dua blok, lalu belok kiri di lampu lalu lintas.' },
        { sp:'Siti', en:'Okay, straight for two blocks and turn left. Is it far from here?', id:'Oke, lurus dua blok lalu belok kiri. Apakah jauh dari sini?' },
        { sp:'Local', en:'Not at all. It takes about five minutes on foot. You’ll see it on your right.', id:'Tidak sama sekali. Sekitar lima menit jalan kaki. Kamu akan melihatnya di sebelah kanan.' },
        { sp:'Siti', en:'Thank you so much for your help!', id:'Terima kasih banyak atas bantuannya!' },
        { sp:'Local', en:'You’re welcome! Have a safe trip.', id:'Sama-sama! Semoga perjalananmu aman.' }
      ],
      phrases:[
        { en:'Could you tell me how to get to ...?', id:'Bisakah Anda beri tahu cara menuju ...?' },
        { en:'Go straight ahead / Turn left', id:'Jalan lurus / Belok kiri' },
        { en:'It takes about five minutes on foot.', id:'Butuh sekitar 5 menit jalan kaki.' }
      ]
    },
    {
      id:'d4', title:'Wawancara Kerja Dasar', level:'A2', icon:'💼',
      desc:'Menjawab pertanyaan umum wawancara kerja seperti perkenalan dan kelebihan diri.',
      lines:[
        { sp:'HRD', en:'Thank you for coming today. Can you tell me a little about yourself?', id:'Terima kasih sudah datang hari ini. Bisakah Anda ceritakan sedikit tentang diri Anda?' },
        { sp:'Andi', en:'Thank you for having me. I’m Andi, a computer science graduate with two years of experience.', id:'Terima kasih telah mengundang saya. Saya Andi, lulusan ilmu komputer dengan 2 tahun pengalaman.' },
        { sp:'HRD', en:'What would you say is your greatest strength?', id:'Menurut Anda, apa kelebihan terbesar Anda?' },
        { sp:'Andi', en:'I am a fast learner and I work well in a team. I always meet my deadlines.', id:'Saya cepat belajar dan bisa bekerja sama dalam tim. Saya selalu memenuhi tenggat waktu.' },
        { sp:'HRD', en:'That’s great. Why do you want to work at our company?', id:'Bagus sekali. Mengapa Anda ingin bekerja di perusahaan kami?' },
        { sp:'Andi', en:'I admire your innovative products and I want to grow my career here.', id:'Saya mengagumi produk inovatif Anda dan ingin mengembangkan karier saya di sini.' }
      ],
      phrases:[
        { en:'Thank you for having me.', id:'Terima kasih telah mengundang saya.' },
        { en:'I am a fast learner.', id:'Saya orang yang cepat belajar.' },
        { en:'I always meet my deadlines.', id:'Saya selalu memenuhi tenggat waktu.' }
      ]
    },
    {
      id:'d5', title:'Daily Standup / Diskusi Kerja', level:'A2', icon:'💻',
      desc:'Melaporkan progres kerja harian dan kendala dalam rapat tim singkat.',
      lines:[
        { sp:'Lead', en:'Good morning, everyone. Let’s start our daily standup. Maya, what’s your update?', id:'Selamat pagi semuanya. Ayo mulai standup harian. Maya, bagaimana progresmu?' },
        { sp:'Maya', en:'Yesterday, I finished designing the login page. Today, I’m going to work on the dashboard.', id:'Kemarin saya selesai mendesain halaman login. Hari ini saya akan mengerjakan dashboard.' },
        { sp:'Lead', en:'Awesome. Do you have any blockers?', id:'Keren. Apakah kamu ada kendala?' },
        { sp:'Maya', en:'Not right now, everything is on track. I’ll share the preview this afternoon.', id:'Tidak ada saat ini, semuanya sesuai rencana. Saya akan bagikan pratinjaunya sore ini.' },
        { sp:'Lead', en:'Sounds good! Let me know if you need any help.', id:'Kedengarannya bagus! Beri tahu saya jika kamu butuh bantuan.' }
      ],
      phrases:[
        { en:'What’s your update?', id:'Bagaimana progres terbarumu?' },
        { en:'Do you have any blockers?', id:'Apakah ada kendala?' },
        { en:'Everything is on track.', id:'Semuanya berjalan sesuai rencana.' }
      ]
    },
    {
      id:'d6', title:'Check-in di Hotel', level:'A1', icon:'🏨',
      desc:'Melakukan check-in di resepsionis hotel, menanyakan Wi-Fi, dan jam sarapan.',
      lines:[
        { sp:'Receptionist', en:'Good evening! Welcome to Grand Park Hotel. How may I help you?', id:'Selamat malam! Selamat datang di Grand Park Hotel. Ada yang bisa saya bantu?' },
        { sp:'Dina', en:'Hi, I have a reservation under the name Dina Kusuma.', id:'Hai, saya punya reservasi atas nama Dina Kusuma.' },
        { sp:'Receptionist', en:'Let me check... Yes, a deluxe room for two nights. May I see your passport, please?', id:'Biar saya periksa... Ya, kamar deluxe untuk dua malam. Boleh saya lihat paspor Anda?' },
        { sp:'Dina', en:'Sure, here it is. What time is breakfast served?', id:'Tentu, ini dia. Jam berapa sarapan disajikan?' },
        { sp:'Receptionist', en:'Breakfast is from 6:30 to 10 AM on the second floor. Here is your key card, room 405.', id:'Sarapan dari pukul 6:30 sampai 10 pagi di lantai dua. Ini kartu kunci Anda, kamar 405.' },
        { sp:'Dina', en:'Thank you! Is Wi-Fi included in the room?', id:'Terima kasih! Apakah Wi-Fi sudah termasuk di kamar?' }
      ],
      phrases:[
        { en:'I have a reservation under the name ...', id:'Saya punya reservasi atas nama ...' },
        { en:'What time is breakfast served?', id:'Jam berapa sarapan disajikan?' },
        { en:'Here is your key card.', id:'Ini kartu kunci Anda.' }
      ]
    },
    {
      id:'d7', title:'Berbelanja Pakaian', level:'A1', icon:'🛍️',
      desc:'Menanyakan ukuran baju, mencoba di ruang pas, dan menanyakan harga atau diskon.',
      lines:[
        { sp:'Staff', en:'Hello! Are you looking for anything special today?', id:'Halo! Apakah Anda sedang mencari sesuatu yang khusus hari ini?' },
        { sp:'Raka', en:'Hi, I’m looking for a casual blue jacket. Do you have this in medium?', id:'Hai, saya sedang mencari jaket biru kasual. Apakah ada ukuran M?' },
        { sp:'Staff', en:'Let me check for you. Yes, we have one left in medium. Would you like to try it on?', id:'Biar saya cek. Ya, tersisa satu ukuran M. Apakah Anda ingin mencobanya?' },
        { sp:'Raka', en:'Yes, please. Where are the fitting rooms?', id:'Ya, tolong. Di mana ruang pasnya?' },
        { sp:'Staff', en:'Right over there, next to the mirror. It’s also twenty percent off today.', id:'Di sebelah sana, dekat cermin. Hari ini juga ada diskon 20 persen.' },
        { sp:'Raka', en:'Oh, that fits great! I’ll take it.', id:'Oh, ini pas sekali! Saya ambil ini.' }
      ],
      phrases:[
        { en:'Do you have this in medium?', id:'Apakah ada ukuran M untuk ini?' },
        { en:'Would you like to try it on?', id:'Apakah Anda ingin mencobanya?' },
        { en:'I’ll take it.', id:'Saya ambil / beli ini.' }
      ]
    },
    {
      id:'d8', title:'Berkunjung ke Klinik / Dokter', level:'A2', icon:'🩺',
      desc:'Menjelaskan gejala sakit ringan dan memahami saran obat dari dokter.',
      lines:[
        { sp:'Doctor', en:'Good morning. What seems to be the problem today?', id:'Selamat pagi. Apa keluhan Anda hari ini?' },
        { sp:'Tari', en:'I’ve had a sore throat and a mild fever since yesterday evening.', id:'Saya mengalami sakit tenggorokan dan demam ringan sejak kemarin malam.' },
        { sp:'Doctor', en:'I see. Do you have a cough or any headache?', id:'Begitu. Apakah Anda batuk atau sakit kepala?' },
        { sp:'Tari', en:'A little headache, and I feel quite tired.', id:'Sedikit sakit kepala, dan saya merasa cukup lelah.' },
        { sp:'Doctor', en:'It looks like a common cold. Take this medicine twice a day after meals and get plenty of rest.', id:'Sepertinya flu biasa. Minum obat ini dua kali sehari setelah makan dan banyak istirahat.' },
        { sp:'Tari', en:'Thank you, Doctor. I will drink lots of warm water too.', id:'Terima kasih, Dokter. Saya juga akan minum banyak air hangat.' }
      ],
      phrases:[
        { en:'What seems to be the problem?', id:'Apa keluhannya?' },
        { en:'I’ve had a sore throat since ...', id:'Saya sakit tenggorokan sejak ...' },
        { en:'Take this medicine twice a day.', id:'Minum obat ini dua kali sehari.' }
      ]
    },
    {
      id:'d9', title:'Check-in Bandara & Imigrasi', level:'A2', icon:'✈️',
      desc:'Menyerahkan paspor, memilih kursi pesawat, dan menanyakan gerbang keberangkatan.',
      lines:[
        { sp:'Agent', en:'Good morning! Where are you flying today?', id:'Selamat pagi! Anda terbang ke mana hari ini?' },
        { sp:'Fajar', en:'Good morning. I’m flying to Singapore.', id:'Selamat pagi. Saya terbang ke Singapura.' },
        { sp:'Agent', en:'May I see your passport and ticket, please? Are you checking any luggage?', id:'Boleh saya lihat paspor dan tiket Anda? Apakah ada bagasi yang didaftarkan?' },
        { sp:'Fajar', en:'Just this one suitcase. Could I have a window seat, if possible?', id:'Hanya satu koper ini. Bolehkah saya minta kursi dekat jendela, jika tersedia?' },
        { sp:'Agent', en:'Sure, seat 14A is available. Here is your boarding pass. Boarding starts at 10:15 at Gate 7.', id:'Tentu, kursi 14A tersedia. Ini boarding pass Anda. Boarding dimulai pukul 10:15 di Gerbang 7.' },
        { sp:'Fajar', en:'Got it, Gate 7. Thank you very much!', id:'Baik, Gerbang 7. Terima kasih banyak!' }
      ],
      phrases:[
        { en:'Are you checking any luggage?', id:'Apakah ada bagasi yang masuk kargo?' },
        { en:'Could I have a window seat?', id:'Bolehkah saya minta kursi dekat jendela?' },
        { en:'Boarding starts at ...', id:'Boarding dimulai pukul ...' }
      ]
    },
    {
      id:'d10', title:'Membuat Janji Akhir Pekan', level:'A1', icon:'📅',
      desc:'Mengajak teman bertemu, mengusulkan waktu, dan menyepakati lokasi.',
      lines:[
        { sp:'Lina', en:'Hey Kevin! Are you free this Saturday afternoon?', id:'Hei Kevin! Apakah kamu luang hari Sabtu sore ini?' },
        { sp:'Kevin', en:'Hi Lina! Let me check. Yes, I don’t have any plans after 2 PM. Why?', id:'Hai Lina! Biar saya cek. Ya, saya tidak ada rencana setelah jam 2 siang. Kenapa?' },
        { sp:'Lina', en:'There’s a new art exhibition at the city museum. Would you like to go together?', id:'Ada pameran seni baru di museum kota. Mau pergi bareng?' },
        { sp:'Kevin', en:'That sounds fun! What time should we meet?', id:'Kedengarannya seru! Jam berapa sebaiknya kita bertemu?' },
        { sp:'Lina', en:'How about 3 PM at the main entrance? We can grab coffee afterward.', id:'Bagaimana kalau jam 3 sore di pintu masuk utama? Kita bisa ngopi setelahnya.' },
        { sp:'Kevin', en:'Perfect! See you on Saturday at three.', id:'Sempurna! Sampai jumpa hari Sabtu jam tiga.' }
      ],
      phrases:[
        { en:'Are you free this Saturday?', id:'Apakah kamu luang hari Sabtu ini?' },
        { en:'Would you like to go together?', id:'Maukah kamu pergi bersama?' },
        { en:'How about 3 PM at ...?', id:'Bagaimana kalau jam 3 sore di ...?' }
      ]
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
