(function (root) {
  'use strict';
  root.EngData = root.EngData || {};

  // Core 66 Oxford 3000 A1-A2 + Phrasal Verbs (v1-v66 preserved verbatim for migration compatibility)
  root.EngData.VOCAB_DATA = [
    // Sehari-hari (10)
    { id:'v1', word:'always', ipa:'/ˈɔːl.weɪz/', pos:'adv.', meaning:'selalu', cat:'Sehari-hari', level:'A1', example:'I always drink water in the morning.', exampleId:'Saya selalu minum air di pagi hari.' },
    { id:'v2', word:'usually', ipa:'/ˈjuː.ʒu.ə.li/', pos:'adv.', meaning:'biasanya', cat:'Sehari-hari', level:'A1', example:'She usually goes to bed at 10 PM.', exampleId:'Dia biasanya tidur pukul 10 malam.' },
    { id:'v3', word:'habit', ipa:'/ˈhæb.ɪt/', pos:'n.', meaning:'kebiasaan', cat:'Sehari-hari', level:'A2', example:'Reading every day is a good habit.', exampleId:'Membaca setiap hari adalah kebiasaan baik.' },
    { id:'v4', word:'neighbor', ipa:'/ˈneɪ.bər/', pos:'n.', meaning:'tetangga', cat:'Sehari-hari', level:'A1', example:'Our neighbor is very friendly.', exampleId:'Tetangga kami sangat ramah.' },
    { id:'v5', word:'borrow', ipa:'/ˈbɒr.əʊ/', pos:'v.', meaning:'meminjam', cat:'Sehari-hari', level:'A2', example:'Can I borrow your pen for a moment?', exampleId:'Bolehkah saya meminjam pulpenmu sebentar?' },
    { id:'v6', word:'remember', ipa:'/rɪˈmem.bər/', pos:'v.', meaning:'mengingat', cat:'Sehari-hari', level:'A1', example:'Please remember to lock the door.', exampleId:'Tolong ingat untuk mengunci pintu.' },
    { id:'v7', word:'decide', ipa:'/dɪˈsaɪd/', pos:'v.', meaning:'memutuskan', cat:'Sehari-hari', level:'A1', example:'We need to decide what to eat tonight.', exampleId:'Kita perlu memutuskan mau makan apa malam ini.' },
    { id:'v8', word:'prefer', ipa:'/prɪˈfɜːr/', pos:'v.', meaning:'lebih memilih', cat:'Sehari-hari', level:'A1', example:'I prefer tea to coffee.', exampleId:'Saya lebih suka teh daripada kopi.' },
    { id:'v9', word:'schedule', ipa:'/ˈskedʒ.uːl/', pos:'n.', meaning:'jadwal', cat:'Sehari-hari', level:'A2', example:'My schedule is very tight today.', exampleId:'Jadwal saya sangat padat hari ini.' },
    { id:'v10', word:'clean', ipa:'/kliːn/', pos:'v./adj.', meaning:'membersihkan / bersih', cat:'Sehari-hari', level:'A1', example:'I clean my room every Sunday.', exampleId:'Saya membersihkan kamar setiap hari Minggu.' },

    // Kerja & Studi (10)
    { id:'v11', word:'colleague', ipa:'/ˈkɒl.iːɡ/', pos:'n.', meaning:'rekan kerja', cat:'Kerja & Studi', level:'A2', example:'I had lunch with my colleagues.', exampleId:'Saya makan siang bersama rekan kerja.' },
    { id:'v12', word:'deadline', ipa:'/ˈded.laɪn/', pos:'n.', meaning:'tenggat waktu', cat:'Kerja & Studi', level:'A2', example:'The deadline for this report is Friday.', exampleId:'Tenggat waktu laporan ini hari Jumat.' },
    { id:'v13', word:'meeting', ipa:'/ˈmiː.tɪŋ/', pos:'n.', meaning:'rapat', cat:'Kerja & Studi', level:'A1', example:'We have a team meeting at 9 AM.', exampleId:'Kami ada rapat tim pukul 9 pagi.' },
    { id:'v14', word:'experience', ipa:'/ɪkˈspɪə.ri.əns/', pos:'n.', meaning:'pengalaman', cat:'Kerja & Studi', level:'A2', example:'She has three years of work experience.', exampleId:'Dia memiliki tiga tahun pengalaman kerja.' },
    { id:'v15', word:'improve', ipa:'/ɪmˈpruːv/', pos:'v.', meaning:'meningkatkan / memperbaiki', cat:'Kerja & Studi', level:'A1', example:'I want to improve my English speaking.', exampleId:'Saya ingin meningkatkan kemampuan bicara bahasa Inggris saya.' },
    { id:'v16', word:'explain', ipa:'/ɪkˈspleɪn/', pos:'v.', meaning:'menjelaskan', cat:'Kerja & Studi', level:'A1', example:'Could you explain this grammar rule?', exampleId:'Bisakah Anda menjelaskan aturan tata bahasa ini?' },
    { id:'v17', word:'prepare', ipa:'/prɪˈpeər/', pos:'v.', meaning:'mempersiapkan', cat:'Kerja & Studi', level:'A1', example:'He is preparing for his job interview.', exampleId:'Dia sedang bersiap untuk wawancara kerjanya.' },
    { id:'v18', word:'assignment', ipa:'/əˈsaɪn.mənt/', pos:'n.', meaning:'tugas', cat:'Kerja & Studi', level:'A2', example:'I finished my English assignment early.', exampleId:'Saya menyelesaikan tugas bahasa Inggris lebih awal.' },
    { id:'v19', word:'career', ipa:'/kəˈrɪər/', pos:'n.', meaning:'karier', cat:'Kerja & Studi', level:'A1', example:'She is building a successful career.', exampleId:'Dia sedang membangun karier yang sukses.' },
    { id:'v20', word:'skill', ipa:'/skɪl/', pos:'n.', meaning:'keterampilan', cat:'Kerja & Studi', level:'A1', example:'Communication is an important skill.', exampleId:'Komunikasi adalah keterampilan yang penting.' },

    // Perjalanan (9)
    { id:'v21', word:'airport', ipa:'/ˈeə.pɔːt/', pos:'n.', meaning:'bandara', cat:'Perjalanan', level:'A1', example:'We arrived at the airport two hours early.', exampleId:'Kami tiba di bandara dua jam lebih awal.' },
    { id:'v22', word:'luggage', ipa:'/ˈlʌɡ.ɪdʒ/', pos:'n.', meaning:'bagasi / koper', cat:'Perjalanan', level:'A2', example:'Please keep your luggage close to you.', exampleId:'Harap jaga bagasi Anda tetap dekat.' },
    { id:'v23', word:'departure', ipa:'/dɪˈpɑː.tʃər/', pos:'n.', meaning:'keberangkatan', cat:'Perjalanan', level:'A2', example:'Check the departure gate on your ticket.', exampleId:'Periksa gerbang keberangkatan di tiket Anda.' },
    { id:'v24', word:'destination', ipa:'/ˌdes.tɪˈneɪ.ʃən/', pos:'n.', meaning:'tujuan perjalanan', cat:'Perjalanan', level:'A2', example:'Bali is a popular holiday destination.', exampleId:'Bali adalah tujuan liburan yang populer.' },
    { id:'v25', word:'direction', ipa:'/daɪˈrek.ʃən/', pos:'n.', meaning:'arah', cat:'Perjalanan', level:'A2', example:'Excuse me, can you give me directions?', exampleId:'Permisi, bisakah Anda memberi saya petunjuk arah?' },
    { id:'v26', word:'book', ipa:'/bʊk/', pos:'v.', meaning:'memesan (tiket/hotel)', cat:'Perjalanan', level:'A2', example:'I booked a hotel room online.', exampleId:'Saya memesan kamar hotel secara online.' },
    { id:'v27', word:'passenger', ipa:'/ˈpæs.ən.dʒər/', pos:'n.', meaning:'penumpang', cat:'Perjalanan', level:'A2', example:'All passengers must wear seatbelts.', exampleId:'Semua penumpang wajib mengenakan sabuk pengaman.' },
    { id:'v28', word:'delay', ipa:'/dɪˈleɪ/', pos:'n./v.', meaning:'penundaan / menunda', cat:'Perjalanan', level:'A2', example:'The train was delayed by twenty minutes.', exampleId:'Keretanya tertunda selama dua puluh menit.' },
    { id:'v29', word:'abroad', ipa:'/əˈbrɔːd/', pos:'adv.', meaning:'ke/di luar negeri', cat:'Perjalanan', level:'A2', example:'She dreams of studying abroad.', exampleId:'Dia bermimpi kuliah di luar negeri.' },

    // Makanan (9)
    { id:'v30', word:'delicious', ipa:'/dɪˈlɪʃ.əs/', pos:'adj.', meaning:'lezat / enak sekali', cat:'Makanan', level:'A1', example:'This fried rice is really delicious!', exampleId:'Nasi goreng ini sangat lezat!' },
    { id:'v31', word:'ingredient', ipa:'/ɪnˈɡriː.di.ənt/', pos:'n.', meaning:'bahan makanan', cat:'Makanan', level:'A2', example:'Fresh ingredients make the food taste better.', exampleId:'Bahan segar membuat makanan terasa lebih enak.' },
    { id:'v32', word:'beverage', ipa:'/ˈbev.ər.ɪdʒ/', pos:'n.', meaning:'minuman', cat:'Makanan', level:'A2', example:'Would you like a hot or cold beverage?', exampleId:'Apakah Anda ingin minuman panas atau dingin?' },
    { id:'v33', word:'spicy', ipa:'/ˈspaɪ.si/', pos:'adj.', meaning:'pedas', cat:'Makanan', level:'A2', example:'Indonesian food is often spicy.', exampleId:'Makanan Indonesia sering kali pedas.' },
    { id:'v34', word:'bill', ipa:'/bɪl/', pos:'n.', meaning:'tagihan / struk', cat:'Makanan', level:'A1', example:'Excuse me, could we have the bill, please?', exampleId:'Permisi, boleh kami minta tagihannya?' },
    { id:'v35', word:'order', ipa:'/ˈɔː.dər/', pos:'v./n.', meaning:'memesan / pesanan', cat:'Makanan', level:'A1', example:'Are you ready to order?', exampleId:'Apakah Anda sudah siap memesan?' },
    { id:'v36', word:'hungry', ipa:'/ˈhʌŋ.ɡri/', pos:'adj.', meaning:'lapar', cat:'Makanan', level:'A1', example:'I am hungry because I skipped breakfast.', exampleId:'Saya lapar karena melewatkan sarapan.' },
    { id:'v37', word:'thirsty', ipa:'/ˈθɜː.sti/', pos:'adj.', meaning:'haus', cat:'Makanan', level:'A1', example:'After running, I felt very thirsty.', exampleId:'Setelah berlari, saya merasa sangat haus.' },
    { id:'v38', word:'dessert', ipa:'/dɪˈzɜːt/', pos:'n.', meaning:'makanan penutup', cat:'Makanan', level:'A2', example:'We shared a chocolate cake for dessert.', exampleId:'Kami berbagi kue cokelat untuk makanan penutup.' },

    // Sifat & Perasaan (10)
    { id:'v39', word:'confident', ipa:'/ˈkɒn.fɪ.dənt/', pos:'adj.', meaning:'percaya diri', cat:'Sifat & Perasaan', level:'A2', example:'She feels confident during presentations.', exampleId:'Dia merasa percaya diri saat presentasi.' },
    { id:'v40', word:'excited', ipa:'/ɪkˈsaɪ.tɪd/', pos:'adj.', meaning:'bersemangat / antusias', cat:'Sifat & Perasaan', level:'A1', example:'I am excited about our trip next week.', exampleId:'Saya sangat antusias dengan perjalanan kita minggu depan.' },
    { id:'v41', word:'nervous', ipa:'/ˈnɜː.vəs/', pos:'adj.', meaning:'gugup', cat:'Sifat & Perasaan', level:'A2', example:'He was nervous before the exam.', exampleId:'Dia gugup sebelum ujian.' },
    { id:'v42', word:'patient', ipa:'/ˈpeɪ.ʃənt/', pos:'adj.', meaning:'sabar', cat:'Sifat & Perasaan', level:'A2', example:'Learning a language requires being patient.', exampleId:'Belajar bahasa membutuhkan kesabaran.' },
    { id:'v43', word:'polite', ipa:'/pəˈlaɪt/', pos:'adj.', meaning:'sopan', cat:'Sifat & Perasaan', level:'A2', example:'It is polite to say thank you.', exampleId:'Mengucapkan terima kasih itu sopan.' },
    { id:'v44', word:'tired', ipa:'/taɪəd/', pos:'adj.', meaning:'lelah', cat:'Sifat & Perasaan', level:'A1', example:'I am too tired to watch a movie tonight.', exampleId:'Saya terlalu lelah untuk menonton film malam ini.' },
    { id:'v45', word:'honest', ipa:'/ˈɒn.ɪst/', pos:'adj.', meaning:'jujur', cat:'Sifat & Perasaan', level:'A2', example:'Thank you for being honest with me.', exampleId:'Terima kasih sudah jujur kepada saya.' },
    { id:'v46', word:'curious', ipa:'/ˈkjʊə.ri.əs/', pos:'adj.', meaning:'penasaran / ingin tahu', cat:'Sifat & Perasaan', level:'A2', example:'Children are naturally curious.', exampleId:'Anak-anak secara alami memiliki rasa ingin tahu.' },
    { id:'v47', word:'generous', ipa:'/ˈdʒen.ər.əs/', pos:'adj.', meaning:'murah hati', cat:'Sifat & Perasaan', level:'A2', example:'My uncle is a very generous person.', exampleId:'Paman saya adalah orang yang sangat murah hati.' },
    { id:'v48', word:'worried', ipa:'/ˈwʌr.id/', pos:'adj.', meaning:'khawatir', cat:'Sifat & Perasaan', level:'A2', example:'Don’t be worried, everything will be fine.', exampleId:'Jangan khawatir, semuanya akan baik-baik saja.' },

    // Teknologi (9)
    { id:'v49', word:'device', ipa:'/dɪˈvaɪs/', pos:'n.', meaning:'perangkat', cat:'Teknologi', level:'A2', example:'You can connect three devices to this Wi-Fi.', exampleId:'Anda bisa menghubungkan tiga perangkat ke Wi-Fi ini.' },
    { id:'v50', word:'download', ipa:'/ˌdaʊnˈləʊd/', pos:'v.', meaning:'mengunduh', cat:'Teknologi', level:'A2', example:'I downloaded a new dictionary app.', exampleId:'Saya mengunduh aplikasi kamus baru.' },
    { id:'v51', word:'password', ipa:'/ˈpɑːs.wɜːd/', pos:'n.', meaning:'kata sandi', cat:'Teknologi', level:'A2', example:'Never share your password with anyone.', exampleId:'Jangan pernah membagikan kata sandimu kepada siapa pun.' },
    { id:'v52', word:'screen', ipa:'/skriːn/', pos:'n.', meaning:'layar', cat:'Teknologi', level:'A2', example:'Looking at a screen all day hurts my eyes.', exampleId:'Menatap layar seharian membuat mata saya sakit.' },
    { id:'v53', word:'battery', ipa:'/ˈbæt.ər.i/', pos:'n.', meaning:'baterai', cat:'Teknologi', level:'A2', example:'My phone battery is almost dead.', exampleId:'Baterai ponsel saya hampir habis.' },
    { id:'v54', word:'search', ipa:'/sɜːtʃ/', pos:'v./n.', meaning:'mencari / pencarian', cat:'Teknologi', level:'A2', example:'Let’s search for the answer online.', exampleId:'Ayo cari jawabannya secara online.' },
    { id:'v55', word:'update', ipa:'/ʌpˈdeɪt/', pos:'v./n.', meaning:'memperbarui / pembaruan', cat:'Teknologi', level:'A2', example:'Please update your software regularly.', exampleId:'Harap perbarui perangkat lunak Anda secara rutin.' },
    { id:'v56', word:'message', ipa:'/ˈmes.ɪdʒ/', pos:'n.', meaning:'pesan', cat:'Teknologi', level:'A1', example:'I will send you a message later.', exampleId:'Saya akan mengirimimu pesan nanti.' },
    { id:'v57', word:'connect', ipa:'/kəˈnekt/', pos:'v.', meaning:'menghubungkan', cat:'Teknologi', level:'A2', example:'I cannot connect to the internet.', exampleId:'Saya tidak bisa terhubung ke internet.' },

    // Phrasal Verbs (9)
    { id:'v58', word:'wake up', ipa:'/weɪk ʌp/', pos:'phr.v.', meaning:'bangun tidur', cat:'Phrasal Verbs', level:'A1', example:'I wake up at 6 AM every weekday.', exampleId:'Saya bangun tidur jam 6 pagi setiap hari kerja.' },
    { id:'v59', word:'give up', ipa:'/ɡɪv ʌp/', pos:'phr.v.', meaning:'menyerah', cat:'Phrasal Verbs', level:'A2', example:'Never give up on learning English!', exampleId:'Jangan pernah menyerah belajar bahasa Inggris!' },
    { id:'v60', word:'look for', ipa:'/lʊk fɔːr/', pos:'phr.v.', meaning:'mencari', cat:'Phrasal Verbs', level:'A1', example:'I am looking for my keys.', exampleId:'Saya sedang mencari kunci saya.' },
    { id:'v61', word:'find out', ipa:'/faɪnd aʊt/', pos:'phr.v.', meaning:'menemukan / mencari tahu', cat:'Phrasal Verbs', level:'A2', example:'Let’s find out what time the train leaves.', exampleId:'Ayo cari tahu jam berapa kereta berangkat.' },
    { id:'v62', word:'turn on', ipa:'/tɜːn ɒn/', pos:'phr.v.', meaning:'menyalakan', cat:'Phrasal Verbs', level:'A1', example:'Could you turn on the air conditioner?', exampleId:'Bisakah kamu menyalakan AC?' },
    { id:'v63', word:'turn off', ipa:'/tɜːn ɒf/', pos:'phr.v.', meaning:'mematikan', cat:'Phrasal Verbs', level:'A1', example:'Don’t forget to turn off the lights.', exampleId:'Jangan lupa mematikan lampu.' },
    { id:'v64', word:'get along', ipa:'/ɡet əˈlɒŋ/', pos:'phr.v.', meaning:'akur / cocok bergaul', cat:'Phrasal Verbs', level:'A2', example:'I get along well with my coworkers.', exampleId:'Saya bergaul dengan baik bersama rekan kerja.' },
    { id:'v65', word:'put off', ipa:'/pʊt ɒf/', pos:'phr.v.', meaning:'menunda', cat:'Phrasal Verbs', level:'A2', example:'Don’t put off your work until tomorrow.', exampleId:'Jangan menunda pekerjaanmu sampai besok.' },
    { id:'v66', word:'run out of', ipa:'/rʌn aʊt əv/', pos:'phr.v.', meaning:'kehabisan', cat:'Phrasal Verbs', level:'A2', example:'We ran out of coffee this morning.', exampleId:'Kami kehabisan kopi pagi ini.' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
