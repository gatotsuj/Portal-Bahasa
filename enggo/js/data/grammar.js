(function (root) {
  'use strict';
  root.EngData = root.EngData || {};

  // 40 CEFR A1-A2 Grammar Patterns (g1-g18 preserved verbatim with mistake callouts)
  root.EngData.GRAMMAR_DATA = [
    {
      id:'g1', title:'Simple Present Tense', level:'A1', cat:'Tenses',
      formula:'S + V1 (s/es untuk He/She/It) | Negatif: S + do/does + not + V1',
      desc:'Digunakan untuk kebiasaan rutin, fakta umum, dan jadwal tetap.',
      mistake:{ wrong:'She go to work every day.', right:'She goes to work every day.', why:'Untuk subjek tunggal (He/She/It), kata kerja wajib ditambah -s/-es.' },
      examples:[
        { en:'I drink coffee every morning.', id:'Saya minum kopi setiap pagi.' },
        { en:'He works in a tech company.', id:'Dia bekerja di perusahaan teknologi.' }
      ]
    },
    {
      id:'g2', title:'Present Continuous Tense', level:'A1', cat:'Tenses',
      formula:'S + am / is / are + V-ing',
      desc:'Menyatakan aksi yang sedang berlangsung saat ini juga atau rencana dekat yang sudah pasti.',
      mistake:{ wrong:'I am study English right now.', right:'I am studying English right now.', why:'Setelah to be (am/is/are) untuk aksi sedang berlangsung, kata kerja harus berbentuk V-ing.' },
      examples:[
        { en:'She is reading a book at the moment.', id:'Dia sedang membaca buku saat ini.' },
        { en:'We are having a meeting now.', id:'Kami sedang rapat sekarang.' }
      ]
    },
    {
      id:'g3', title:'Simple Past Tense (Regular & Irregular)', level:'A1', cat:'Tenses',
      formula:'S + V2 | Negatif: S + did + not + V1',
      desc:'Menyatakan kejadian yang sudah selesai di masa lampau (yesterday, last week, ago).',
      mistake:{ wrong:'I didn’t went to the party.', right:'I didn’t go to the party.', why:'Setelah "did" atau "didn’t", kata kerja selalu kembali ke bentuk dasar (V1).' },
      examples:[
        { en:'I visited Yogyakarta last month.', id:'Saya mengunjungi Yogyakarta bulan lalu.' },
        { en:'They bought a new laptop yesterday.', id:'Mereka membeli laptop baru kemarin.' }
      ]
    },
    {
      id:'g4', title:'Future: Will vs Going to', level:'A1', cat:'Tenses',
      formula:'S + will + V1 (spontan/janji) | S + am/is/are + going to + V1 (rencana)',
      desc:'"Will" untuk keputusan spontan atau prediksi; "Going to" untuk rencana yang sudah dipikirkan sebelumnya.',
      mistake:{ wrong:'I will going to Jakarta tomorrow.', right:'I am going to go to Jakarta tomorrow.', why:'Jangan menggabungkan "will" langsung dengan "going to".' },
      examples:[
        { en:'The phone is ringing. I will answer it.', id:'Telepon berdering. Saya akan mengangkatnya.' },
        { en:'We are going to launch the app next week.', id:'Kami berencana meluncurkan aplikasi minggu depan.' }
      ]
    },
    {
      id:'g5', title:'Present Perfect Tense', level:'A2', cat:'Tenses',
      formula:'S + have / has + V3',
      desc:'Menyatakan pengalaman hidup (tanpa waktu spesifik) atau kejadian lampau yang masih berdampak hingga sekarang.',
      mistake:{ wrong:'I have visited Bali yesterday.', right:'I visited Bali yesterday. / I have visited Bali.', why:'Jangan gunakan penanda waktu lampau spesifik (yesterday) bersama Present Perfect.' },
      examples:[
        { en:'I have lived in Indonesia for ten years.', id:'Saya sudah tinggal di Indonesia selama sepuluh tahun.' },
        { en:'Have you ever tried Japanese ramen?', id:'Apakah kamu pernah mencoba ramen Jepang?' }
      ]
    },
    {
      id:'g6', title:'Past Continuous Tense', level:'A2', cat:'Tenses',
      formula:'S + was / were + V-ing',
      desc:'Menyatakan aksi yang sedang berlangsung pada titik waktu tertentu di masa lalu, sering disela Simple Past.',
      mistake:{ wrong:'I was sleep when you called.', right:'I was sleeping when you called.', why:'Past Continuous selalu menggunakan was/were + V-ing.' },
      examples:[
        { en:'I was cooking dinner when she arrived.', id:'Saya sedang memasak makan malam ketika dia tiba.' },
        { en:'They were studying at 8 PM last night.', id:'Mereka sedang belajar jam 8 malam tadi.' }
      ]
    },
    {
      id:'g7', title:'Articles: a / an / the', level:'A1', cat:'Dasar',
      formula:'a (bunyi konsonan) | an (bunyi vokal) | the (spesifik/sudah diketahui)',
      desc:'Kata sandang sebelum kata benda tunggal. "An" mengikuti BUNYI vokal, bukan sekadar huruf vokal (misal: an hour, a university).',
      mistake:{ wrong:'She is teacher. / I waited for a hour.', right:'She is a teacher. / I waited for an hour.', why:'Profesi tunggal butuh a/an, dan "hour" dibaca /aʊər/ (bunyi vokal) sehingga pakai "an".' },
      examples:[
        { en:'He is an honest engineer.', id:'Dia adalah seorang insinyur yang jujur.' },
        { en:'Please close the window.', id:'Tolong tutup jendela itu.' }
      ]
    },
    {
      id:'g8', title:'Prepositions of Time & Place (in / on / at)', level:'A1', cat:'Preposisi',
      formula:'AT (jam/titik tepat) | ON (hari/tanggal/permukaan) | IN (bulan/tahun/ruangan)',
      desc:'Digunakan untuk menunjukkan waktu dan lokasi dari yang paling spesifik (at) hingga paling luas (in).',
      mistake:{ wrong:'See you in Monday at the morning.', right:'See you on Monday in the morning.', why:'Hari selalu pakai ON, bagian hari (morning/afternoon) pakai IN.' },
      examples:[
        { en:'The class starts at 8 AM on Friday.', id:'Kelas mulai pukul 8 pagi pada hari Jumat.' },
        { en:'My keys are on the table in the kitchen.', id:'Kunci saya ada di atas meja di dapur.' }
      ]
    },
    {
      id:'g9', title:'Modal Verbs (can / must / should)', level:'A1', cat:'Modal',
      formula:'S + can / must / should + V1 (tanpa "to")',
      desc:'Can (kemampuan/izin), Must (kewajiban kuat), Should (saran/anjuran).',
      mistake:{ wrong:'You must to study hard. / She cans swim.', right:'You must study hard. / She can swim.', why:'Modal verbs tidak pernah diikuti "to" dan tidak ditambah "-s".' },
      examples:[
        { en:'You should drink more water.', id:'Kamu sebaiknya minum lebih banyak air.' },
        { en:'We must submit the project today.', id:'Kita harus mengumpulkan proyek hari ini.' }
      ]
    },
    {
      id:'g10', title:'Countable & Uncountable (much / many / some / any)', level:'A1', cat:'Kuantitas',
      formula:'Many (bisa dihitung) | Much (tak bisa dihitung) | Some (positif) | Any (negatif/tanya)',
      desc:'Membedakan benda yang bisa dihitung (books, apples) dan tidak bisa dihitung (water, money, information).',
      mistake:{ wrong:'I have many informations.', right:'I have much information. / a lot of information.', why:'"Information", "advice", dan "luggage" adalah uncountable (tidak pakai -s atau many).' },
      examples:[
        { en:'How many books do you have?', id:'Berapa banyak buku yang kamu punya?' },
        { en:'There isn’t any milk left in the fridge.', id:'Tidak ada susu tersisa di kulkas.' }
      ]
    },
    {
      id:'g11', title:'Comparative & Superlative', level:'A2', cat:'Perbandingan',
      formula:'1 suku kata: -er / the -est | 2+ suku kata: more ... / the most ...',
      desc:'Membandingkan dua hal (comparative + than) atau menyatakan yang paling (the + superlative).',
      mistake:{ wrong:'This phone is more cheaper than that one.', right:'This phone is cheaper than that one.', why:'Jangan memakai "more" dan "-er" secara bersamaan (double comparative).' },
      examples:[
        { en:'English is easier than I thought.', id:'Bahasa Inggris lebih mudah dari yang saya kira.' },
        { en:'She is the most diligent student in class.', id:'Dia adalah siswa paling rajin di kelas.' }
      ]
    },
    {
      id:'g12', title:'Passive Voice Dasar', level:'A2', cat:'Struktur',
      formula:'S + to be (is/are/was/were) + V3 (+ by ...)',
      desc:'Digunakan ketika fokus kalimat ada pada objek yang dikenai tindakan, bukan pelakunya.',
      mistake:{ wrong:'This cake was make by my mom.', right:'This cake was made by my mom.', why:'Kalimat pasif WAJIB menggunakan kata kerja bentuk ketiga (V3).' },
      examples:[
        { en:'English is spoken all over the world.', id:'Bahasa Inggris dituturkan di seluruh dunia.' },
        { en:'The email was sent this morning.', id:'Email tersebut dikirim pagi ini.' }
      ]
    },
    {
      id:'g13', title:'Conditional Type 0 & 1', level:'A2', cat:'Pengandaian',
      formula:'Type 0: If + Present, Present | Type 1: If + Present, will + V1',
      desc:'Type 0 untuk fakta ilmiah/pasti; Type 1 untuk kemungkinan nyata di masa depan.',
      mistake:{ wrong:'If it will rain, I will stay home.', right:'If it rains, I will stay home.', why:'Di dalam klausa "If" Type 1, gunakan Simple Present (jangan pakai "will").' },
      examples:[
        { en:'If you heat ice, it melts.', id:'Jika kamu memanaskan es, es itu mencair.' },
        { en:'If I have time, I will call you tonight.', id:'Jika saya punya waktu, saya akan meneleponmu malam ini.' }
      ]
    },
    {
      id:'g14', title:'Question Tags', level:'A2', cat:'Kalimat Tanya',
      formula:'Kalimat Positif, tag Negatif? | Kalimat Negatif, tag Positif?',
      desc:'Pertanyaan singkat di akhir kalimat untuk meminta konfirmasi ("... bukan? / ... kan?").',
      mistake:{ wrong:'You like coffee, isn’t it?', right:'You like coffee, don’t you?', why:'Question tag harus menyesuaikan kata kerja bantu (auxiliary) dan subjek kalimat utamanya.' },
      examples:[
        { en:'It’s a nice day, isn’t it?', id:'Hari ini cerah, bukan?' },
        { en:'She can speak English, can’t she?', id:'Dia bisa berbahasa Inggris, kan?' }
      ]
    },
    {
      id:'g15', title:'Gerund (V-ing) vs Infinitive (to V1)', level:'A2', cat:'Kata Kerja',
      formula:'enjoy/finish/avoid + V-ing | want/decide/hope + to V1',
      desc:'Beberapa kata kerja tertentu wajib diikuti V-ing (Gerund), sementara lainnya diikuti to + V1 (Infinitive).',
      mistake:{ wrong:'I enjoy to listen to music.', right:'I enjoy listening to music.', why:'Kata kerja "enjoy" selalu diikuti V-ing (Gerund), bukan "to V1".' },
      examples:[
        { en:'I finished writing the report.', id:'Saya selesai menulis laporan.' },
        { en:'They decided to move to a new city.', id:'Mereka memutuskan untuk pindah ke kota baru.' }
      ]
    },
    {
      id:'g16', title:'Pronouns & Possessives', level:'A1', cat:'Dasar',
      formula:'I/me/my/mine | He/him/his | She/her/hers | They/them/their',
      desc:'Membedakan kata ganti subjek, objek, dan kepemilikan.',
      mistake:{ wrong:'This book is my. / Give it to I.', right:'This book is mine. / Give it to me.', why:'Gunakan possessive pronoun (mine) tanpa kata benda, dan object pronoun (me) setelah preposisi.' },
      examples:[
        { en:'That blue bag is hers.', id:'Tas biru itu miliknya.' },
        { en:'Can you help us with this task?', id:'Bisakah kamu membantu kami dengan tugas ini?' }
      ]
    },
    {
      id:'g17', title:'Used to (Kebiasaan Masa Lalu)', level:'A2', cat:'Tenses',
      formula:'S + used to + V1 | Negatif: S + didn’t use to + V1',
      desc:'Menyatakan kebiasaan atau keadaan di masa lalu yang sekarang sudah tidak dilakukan lagi.',
      mistake:{ wrong:'I use to live in Bandung five years ago.', right:'I used to live in Bandung five years ago.', why:'Bentuk positifnya selalu "used to" (dengan huruf -d).' },
      examples:[
        { en:'I used to play football every weekend.', id:'Dulu saya biasa bermain sepak bola setiap akhir pekan.' },
        { en:'She didn’t use to like spicy food.', id:'Dulu dia tidak suka makanan pedas.' }
      ]
    },
    {
      id:'g18', title:'Conjunctions (although / because / however)', level:'A2', cat:'Penghubung',
      formula:'Although (meskipun) | Because (karena) | However, ... (namun)',
      desc:'Menghubungkan ide sebab-akibat atau pertentangan dalam kalimat.',
      mistake:{ wrong:'Although it was raining, but we went out.', right:'Although it was raining, we went out.', why:'Jangan memakai "although" dan "but" bersamaan dalam satu kalimat.' },
      examples:[
        { en:'I stayed home because I was sick.', id:'Saya tinggal di rumah karena saya sakit.' },
        { en:'The test was hard. However, I passed it.', id:'Ujiannya sulit. Namun, saya lulus.' }
      ]
    },

    // Additional 22 Essential A1-A2 Patterns (g19-g40)
    {
      id:'g19', title:'Verb "to be" (am / is / are / was / were)', level:'A1', cat:'Dasar',
      formula:'I am | He/She/It is | You/We/They are (Lampau: was / were)',
      desc:'Kata kerja penghubung utama untuk identitas, profesi, sifat, usia, dan lokasi.',
      mistake:{ wrong:'I very happy today.', right:'I am very happy today.', why:'Kalimat tanpa kata kerja aksi wajib memakai to be (am/is/are).' },
      examples:[
        { en:'They are students at the university.', id:'Mereka adalah mahasiswa di universitas.' },
        { en:'She was tired yesterday.', id:'Dia lelah kemarin.' }
      ]
    },
    {
      id:'g20', title:'There is / There are', level:'A1', cat:'Dasar',
      formula:'There is + benda tunggal/uncountable | There are + benda jamak',
      desc:'Menyatakan keberadaan sesuatu di suatu tempat ("Ada ...").',
      mistake:{ wrong:'There is many people in the park.', right:'There are many people in the park.', why:'"People" berbentuk jamak sehingga wajib menggunakan "There are".' },
      examples:[
        { en:'There is a cafe near my office.', id:'Ada sebuah kafe di dekat kantor saya.' },
        { en:'There are three bedrooms in this house.', id:'Ada tiga kamar tidur di rumah ini.' }
      ]
    },
    {
      id:'g21', title:'Demonstratives (this / that / these / those)', level:'A1', cat:'Dasar',
      formula:'Dekat: this (tunggal), these (jamak) | Jauh: that (tunggal), those (jamak)',
      desc:'Kata tunjuk untuk membedakan jarak (dekat/jauh) dan jumlah (tunggal/jamak).',
      mistake:{ wrong:'This shoes are very comfortable.', right:'These shoes are very comfortable.', why:'"Shoes" jamak sehingga gunakan "these", bukan "this".' },
      examples:[
        { en:'These apples are fresh and sweet.', id:'Apel-apel ini segar dan manis.' },
        { en:'Who lives in that house?', id:'Siapa yang tinggal di rumah itu?' }
      ]
    },
    {
      id:'g22', title:'Possessive ’s (Kepemilikan)', level:'A1', cat:'Dasar',
      formula:'Pemilik tunggal + ’s | Pemilik jamak berakhiran -s + ’',
      desc:'Menunjukkan kepemilikan orang atau hewan secara ringkas.',
      mistake:{ wrong:'The car of my brother is new.', right:'My brother’s car is new.', why:'Untuk kepemilikan orang, bentuk "My brother’s car" jauh lebih alami.' },
      examples:[
        { en:'Sarah’s laptop is on the desk.', id:'Laptop Sarah ada di atas meja.' },
        { en:'My parents’ house is near the beach.', id:'Rumah orang tua saya dekat pantai.' }
      ]
    },
    {
      id:'g23', title:'Wh- Questions (What / Where / When / Why / How)', level:'A1', cat:'Kalimat Tanya',
      formula:'Wh-word + do/does/did/to be + Subjek + Kata Kerja?',
      desc:'Membentuk kalimat tanya informasi terbuka dengan urutan kata yang benar.',
      mistake:{ wrong:'Where you live?', right:'Where do you live?', why:'Pertanyaan Simple Present butuh kata kerja bantu "do/does" sebelum subjek.' },
      examples:[
        { en:'What time does the train leave?', id:'Jam berapa kereta berangkat?' },
        { en:'Why did you choose this course?', id:'Mengapa kamu memilih kursus ini?' }
      ]
    },
    {
      id:'g24', title:'Adverbs of Frequency (always / usually / often / never)', level:'A1', cat:'Dasar',
      formula:'Sebelum kata kerja utama (I always eat) | Setelah to be (She is never late)',
      desc:'Menunjukkan seberapa sering suatu aktivitas dilakukan.',
      mistake:{ wrong:'He goes always to school by bus.', right:'He always goes to school by bus.', why:'Adverb of frequency diletakkan SEBELUM kata kerja utama.' },
      examples:[
        { en:'We usually have dinner at 7 PM.', id:'Kami biasanya makan malam pukul 7 malam.' },
        { en:'She is rarely late for meetings.', id:'Dia jarang terlambat rapat.' }
      ]
    },
    {
      id:'g25', title:'Imperatives (Kalimat Perintah & Larangan)', level:'A1', cat:'Struktur',
      formula:'Positif: V1 ... | Negatif: Don’t + V1 ...',
      desc:'Memberikan instruksi, arahan, ajakan, atau larangan secara langsung.',
      mistake:{ wrong:'No smoke here!', right:'Don’t smoke here!', why:'Larangan dalam bahasa Inggris memakai "Don’t + V1".' },
      examples:[
        { en:'Please open your book to page ten.', id:'Tolong buka bukumu halaman sepuluh.' },
        { en:'Don’t forget to bring your passport.', id:'Jangan lupa membawa paspormu.' }
      ]
    },
    {
      id:'g26', title:'Would like & Polite Requests', level:'A1', cat:'Modal',
      formula:'I would like + noun / to V1 | Could you + V1, please?',
      desc:'Cara sopan memesan makanan, menyatakan keinginan, dan meminta bantuan.',
      mistake:{ wrong:'I want a coffee (terlalu langsung di kafe).', right:'I’d like a coffee, please.', why:'"I’d like" jauh lebih sopan dan natural dibanding "I want".' },
      examples:[
        { en:'Would you like something to drink?', id:'Apakah Anda ingin sesuatu untuk diminum?' },
        { en:'Could you speak a bit slower, please?', id:'Bisakah Anda berbicara sedikit lebih lambat?' }
      ]
    },
    {
      id:'g27', title:'Have to vs Must vs Don’t have to', level:'A2', cat:'Modal',
      formula:'have to (aturan luar) | don’t have to (tidak wajib) | mustn’t (dilarang!)',
      desc:'Membedakan kewajiban, ketidakwajiban (tidak perlu), dan larangan keras.',
      mistake:{ wrong:'You mustn’t come if you are busy (padahal maksudnya tidak wajib).', right:'You don’t have to come if you are busy.', why:'"Mustn’t" berarti DILARANG, sedangkan "don’t have to" berarti TIDAK WAJIB.' },
      examples:[
        { en:'I have to wear a uniform at work.', id:'Saya harus memakai seragam di kantor.' },
        { en:'You don’t have to pay; the event is free.', id:'Kamu tidak perlu membayar; acaranya gratis.' }
      ]
    },
    {
      id:'g28', title:'May / Might / Could (Kemungkinan)', level:'A2', cat:'Modal',
      formula:'S + may / might / could + V1',
      desc:'Menyatakan kemungkinan sesuatu terjadi di masa kini atau masa depan (belum 100% pasti).',
      mistake:{ wrong:'It might rains tonight.', right:'It might rain tonight.', why:'Setelah modal verb (may/might/could), kata kerja selalu bentuk dasar (V1).' },
      examples:[
        { en:'Bring a jacket; it might get cold later.', id:'Bawa jaket; nanti mungkin menjadi dingin.' },
        { en:'She may be in a meeting right now.', id:'Dia mungkin sedang rapat sekarang.' }
      ]
    },
    {
      id:'g29', title:'Present Perfect: For vs Since', level:'A2', cat:'Tenses',
      formula:'FOR + durasi (for 3 years) | SINCE + titik awal (since 2021)',
      desc:'Menjelaskan berapa lama sebuah kondisi atau kebiasaan telah berlangsung hingga sekarang.',
      mistake:{ wrong:'I have known him since five years.', right:'I have known him for five years.', why:'"Five years" adalah durasi, jadi gunakan "for", bukan "since".' },
      examples:[
        { en:'She has worked here since January.', id:'Dia telah bekerja di sini sejak Januari.' },
        { en:'We have studied English for two hours.', id:'Kami telah belajar bahasa Inggris selama dua jam.' }
      ]
    },
    {
      id:'g30', title:'Present Perfect: Already / Yet / Just', level:'A2', cat:'Tenses',
      formula:'just (baru saja) | already (sudah, kalimat +) | yet (belum/sudah, kalimat -/?)',
      desc:'Penanda waktu penting dalam Present Perfect untuk menekankan penyelesaian aksi.',
      mistake:{ wrong:'I haven’t finished my work already.', right:'I haven’t finished my work yet.', why:'Pada kalimat negatif dan tanya, gunakan "yet" di akhir kalimat.' },
      examples:[
        { en:'I have just finished lunch.', id:'Saya baru saja selesai makan siang.' },
        { en:'Have you booked the tickets yet?', id:'Apakah kamu sudah memesan tiketnya?' }
      ]
    },
    {
      id:'g31', title:'Relative Clauses (who / which / that / where)', level:'A2', cat:'Struktur',
      formula:'who (orang) | which (benda) | that (orang/benda) | where (tempat)',
      desc:'Menggabungkan dua informasi untuk menjelaskan kata benda secara lebih spesifik.',
      mistake:{ wrong:'The woman which lives next door is a doctor.', right:'The woman who lives next door is a doctor.', why:'Untuk orang, gunakan "who" atau "that", bukan "which".' },
      examples:[
        { en:'This is the book that helped me pass the exam.', id:'Ini adalah buku yang membantu saya lulus ujian.' },
        { en:'That’s the cafe where we first met.', id:'Itu adalah kafe tempat kita pertama kali bertemu.' }
      ]
    },
    {
      id:'g32', title:'Too & Enough', level:'A2', cat:'Kuantitas',
      formula:'too + adj (terlalu) | adj + enough (cukup) | enough + noun',
      desc:'Menyatakan sesuatu yang berlebihan (too) atau mencukupi syarat (enough).',
      mistake:{ wrong:'He is enough old to drive.', right:'He is old enough to drive.', why:'"Enough" diletakkan SETELAH kata sifat (old enough), tetapi SEBELUM kata benda (enough money).' },
      examples:[
        { en:'This coffee is too hot to drink.', id:'Kopi ini terlalu panas untuk diminum.' },
        { en:'Do we have enough time to catch the train?', id:'Apakah kita punya cukup waktu untuk mengejar kereta?' }
      ]
    },
    {
      id:'g33', title:'So & Such', level:'A2', cat:'Perbandingan',
      formula:'so + adj/adv | such + (a/an) + adj + noun',
      desc:'Menekankan intensitas sifat ("sangat / begitu ...").',
      mistake:{ wrong:'It was so a nice day.', right:'It was such a nice day. / The day was so nice.', why:'Jika ada kata benda (a nice day), gunakan "such", bukan "so".' },
      examples:[
        { en:'The movie was so interesting!', id:'Filmnya sangat menarik!' },
        { en:'She is such a kind teacher.', id:'Dia adalah guru yang sangat baik hati.' }
      ]
    },
    {
      id:'g34', title:'A few / A little / A lot of', level:'A2', cat:'Kuantitas',
      formula:'a few + countable jamak | a little + uncountable | a lot of + keduanya',
      desc:'Menyatakan jumlah kecil (sedikit tapi cukup) dan jumlah besar.',
      mistake:{ wrong:'I only have a few money left.', right:'I only have a little money left.', why:'"Money" adalah uncountable sehingga memakai "a little".' },
      examples:[
        { en:'I have a few questions about the schedule.', id:'Saya punya beberapa pertanyaan tentang jadwal.' },
        { en:'Could I have a little sugar in my tea?', id:'Bolehkah saya minta sedikit gula di teh saya?' }
      ]
    },
    {
      id:'g35', title:'Indefinite Pronouns (someone / anything / nowhere)', level:'A2', cat:'Dasar',
      formula:'some- (positif) | any- (negatif/tanya) | no- (kalimat positif bermakna negatif)',
      desc:'Menyebut orang, benda, atau tempat yang tidak spesifik; selalu dianggap tunggal.',
      mistake:{ wrong:'Everybody are ready.', right:'Everybody is ready.', why:'Indefinite pronouns (everyone, someone, nobody) selalu menggunakan kata kerja TUNGGAL.' },
      examples:[
        { en:'Someone left their umbrella at the door.', id:'Seseorang meninggalkan payungnya di pintu.' },
        { en:'I didn’t buy anything at the mall.', id:'Saya tidak membeli apa pun di mal.' }
      ]
    },
    {
      id:'g36', title:'Prepositions of Movement (into / out of / across / through)', level:'A2', cat:'Preposisi',
      formula:'into (ke dalam), out of (keluar dari), across (menyeberangi), through (melewati terowongan/hutan)',
      desc:'Menggambarkan arah perpindahan atau pergerakan dari satu titik ke titik lain.',
      mistake:{ wrong:'Walk across the tunnel.', right:'Walk through the tunnel.', why:'Untuk ruang tertutup/berkeliling (terowongan, hutan), gunakan "through".' },
      examples:[
        { en:'She walked into the room with a smile.', id:'Dia berjalan masuk ke ruangan sambil tersenyum.' },
        { en:'Be careful when you go across the street.', id:'Hati-hati saat menyeberang jalan.' }
      ]
    },
    {
      id:'g37', title:'As ... as (Perbandingan Setara)', level:'A2', cat:'Perbandingan',
      formula:'as + adj/adv + as | not as + adj/adv + as',
      desc:'Membandingkan dua hal yang setara atau tidak setara.',
      mistake:{ wrong:'This bag is as heavier as mine.', right:'This bag is as heavy as mine.', why:'Di antara "as ... as", gunakan kata sifat dasar (heavy), bukan comparative.' },
      examples:[
        { en:'My laptop is as fast as yours.', id:'Laptop saya sama cepatnya dengan milikmu.' },
        { en:'Today is not as hot as yesterday.', id:'Hari ini tidak sepanas kemarin.' }
      ]
    },
    {
      id:'g38', title:'Make vs Do (Kolokasi Wajib)', level:'A2', cat:'Kata Kerja',
      formula:'MAKE (menciptakan/keputusan: make a mistake, make coffee) | DO (tugas/aktivitas: do homework, do exercise)',
      desc:'Perbedaan dua kata kerja yang sama-sama sering diterjemahkan "melakukan/membuat".',
      mistake:{ wrong:'I need to make my homework.', right:'I need to do my homework.', why:'Tugas rutin seperti homework, housework, dan exercise selalu memakai "do".' },
      examples:[
        { en:'Don’t be afraid to make mistakes.', id:'Jangan takut membuat kesalahan.' },
        { en:'I do my best in every project.', id:'Saya melakukan yang terbaik di setiap proyek.' }
      ]
    },
    {
      id:'g39', title:'Say vs Tell', level:'A2', cat:'Kata Kerja',
      formula:'say + sesuatu (+ to orang) | tell + ORANG + sesuatu',
      desc:'"Tell" wajib langsung diikuti objek orang yang diajak bicara; "Say" langsung diikuti ucapannya.',
      mistake:{ wrong:'She said me the news.', right:'She told me the news. / She said that to me.', why:'Setelah "say" tidak boleh langsung objek orang tanpa "to".' },
      examples:[
        { en:'He told me that the meeting was canceled.', id:'Dia memberi tahu saya bahwa rapatnya dibatalkan.' },
        { en:'She said she would arrive at 9 AM.', id:'Dia berkata akan tiba pukul 9 pagi.' }
      ]
    },
    {
      id:'g40', title:'Conditional Type 2 (Pengandaian Tidak Nyata)', level:'A2', cat:'Pengandaian',
      formula:'If + Simple Past (V2 / were), S + would + V1',
      desc:'Membayangkan situasi hipotetis atau tidak nyata di masa sekarang ("Seandainya...").',
      mistake:{ wrong:'If I would have more time, I would travel.', right:'If I had more time, I would travel.', why:'Di dalam klausa "If" Type 2, gunakan Simple Past (V2), bukan "would".' },
      examples:[
        { en:'If I lived near the beach, I would swim every day.', id:'Seandainya saya tinggal dekat pantai, saya akan berenang setiap hari.' },
        { en:'If I were you, I would accept the job offer.', id:'Seandainya saya jadi kamu, saya akan menerima tawaran kerja itu.' }
      ]
    }
  ];

  // 45 Most Frequent Irregular Verbs (V1 - V2 - V3) for CEFR A1-A2 Drill
  root.EngData.IRREGULAR_VERBS = [
    { v1:'be', v2:'was / were', v3:'been', meaning:'menjadi / berada' },
    { v1:'become', v2:'became', v3:'become', meaning:'menjadi' },
    { v1:'begin', v2:'began', v3:'begun', meaning:'mulai' },
    { v1:'break', v2:'broke', v3:'broken', meaning:'memecahkan / merusak' },
    { v1:'bring', v2:'brought', v3:'brought', meaning:'membawa' },
    { v1:'build', v2:'built', v3:'built', meaning:'membangun' },
    { v1:'buy', v2:'bought', v3:'bought', meaning:'membeli' },
    { v1:'catch', v2:'caught', v3:'caught', meaning:'menangkap' },
    { v1:'choose', v2:'chose', v3:'chosen', meaning:'memilih' },
    { v1:'come', v2:'came', v3:'come', meaning:'datang' },
    { v1:'cut', v2:'cut', v3:'cut', meaning:'memotong' },
    { v1:'do', v2:'did', v3:'done', meaning:'melakukan' },
    { v1:'drink', v2:'drank', v3:'drunk', meaning:'minum' },
    { v1:'drive', v2:'drove', v3:'driven', meaning:'mengemudi' },
    { v1:'eat', v2:'ate', v3:'eaten', meaning:'makan' },
    { v1:'fall', v2:'fell', v3:'fallen', meaning:'jatuh' },
    { v1:'feel', v2:'felt', v3:'felt', meaning:'merasa' },
    { v1:'find', v2:'found', v3:'found', meaning:'menemukan' },
    { v1:'fly', v2:'flew', v3:'flown', meaning:'terbang' },
    { v1:'forget', v2:'forgot', v3:'forgotten', meaning:'lupa' },
    { v1:'get', v2:'got', v3:'gotten / got', meaning:'mendapatkan' },
    { v1:'give', v2:'gave', v3:'given', meaning:'memberi' },
    { v1:'go', v2:'went', v3:'gone', meaning:'pergi' },
    { v1:'grow', v2:'grew', v3:'grown', meaning:'tumbuh' },
    { v1:'have', v2:'had', v3:'had', meaning:'memiliki' },
    { v1:'hear', v2:'heard', v3:'heard', meaning:'mendengar' },
    { v1:'keep', v2:'kept', v3:'kept', meaning:'menyimpan / menjaga' },
    { v1:'know', v2:'knew', v3:'known', meaning:'mengetahui' },
    { v1:'leave', v2:'left', v3:'left', meaning:'meninggalkan / berangkat' },
    { v1:'lose', v2:'lost', v3:'lost', meaning:'kehilangan / kalah' },
    { v1:'make', v2:'made', v3:'made', meaning:'membuat' },
    { v1:'meet', v2:'met', v3:'met', meaning:'bertemu' },
    { v1:'pay', v2:'paid', v3:'paid', meaning:'membayar' },
    { v1:'put', v2:'put', v3:'put', meaning:'meletakkan' },
    { v1:'read', v2:'read', v3:'read', meaning:'membaca' },
    { v1:'run', v2:'ran', v3:'run', meaning:'berlari' },
    { v1:'say', v2:'said', v3:'said', meaning:'berkata' },
    { v1:'see', v2:'saw', v3:'seen', meaning:'melihat' },
    { v1:'send', v2:'sent', v3:'sent', meaning:'mengirim' },
    { v1:'sleep', v2:'slept', v3:'slept', meaning:'tidur' },
    { v1:'speak', v2:'spoke', v3:'spoken', meaning:'berbicara' },
    { v1:'spend', v2:'spent', v3:'spent', meaning:'menghabiskan' },
    { v1:'take', v2:'took', v3:'taken', meaning:'mengambil' },
    { v1:'teach', v2:'taught', v3:'taught', meaning:'mengajar' },
    { v1:'write', v2:'wrote', v3:'written', meaning:'menulis' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
