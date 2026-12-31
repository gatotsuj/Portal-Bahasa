(function (root) {
  'use strict';
  root.EngData = root.EngData || {};

  // 64 CEFR A1-A2 Simulation Quiz Questions
  // 16 Listening + 20 Grammar + 16 Vocabulary + 12 Reading
  root.EngData.QUIZ_DATA = [
    // --- LISTENING (16) ---
    { type:'listening', audio:'The train to London departs at quarter past nine from platform four.', q:'Dengarkan audio: dari peron berapa kereta ke London berangkat?', opts:['Platform 2','Platform 4','Platform 5','Platform 9'], ans:1, exp:'Audio: "...departs at quarter past nine from platform four" (peron 4).' },
    { type:'listening', audio:'I usually drink coffee, but today I would like a cup of green tea, please.', q:'Apa yang ingin diminum pembicara hari ini?', opts:['Coffee','Orange juice','Green tea','Cold water'], ans:2, exp:'Audio: "...today I would like a cup of green tea" (teh hijau).' },
    { type:'listening', audio:'Excuse me, the museum is closed on Mondays. We open from Tuesday to Sunday.', q:'Kapan museum tersebut TUTUP?', opts:['On Mondays','On Tuesdays','On Saturdays','On Sundays'], ans:0, exp:'Audio: "the museum is closed on Mondays" (tutup hari Senin).' },
    { type:'listening', audio:'Sarah has worked as a nurse at the city hospital for five years.', q:'Berapa lama Sarah sudah bekerja sebagai perawat?', opts:['Two years','Three years','Five years','Ten years'], ans:2, exp:'Audio: "...for five years" (selama lima tahun).' },
    { type:'listening', audio:'Don’t forget to bring your umbrella because it is going to rain this afternoon.', q:'Mengapa pembicara menyarankan membawa payung?', opts:['It is very hot','It is going to rain','It is snowing','It is windy'], ans:1, exp:'Audio: "...because it is going to rain this afternoon" (akan hujan sore ini).' },
    { type:'listening', audio:'Go straight ahead and turn right at the bank. The post office is next to the bakery.', q:'Di mana letak kantor pos (post office)?', opts:['Opposite the bank','Behind the school','Next to the bakery','Inside the station'], ans:2, exp:'Audio: "The post office is next to the bakery" (di sebelah toko roti).' },
    { type:'listening', audio:'Our team meeting has been moved from ten AM to two PM.', q:'Pukul berapa rapat tim akan diadakan sekarang?', opts:['10:00 AM','12:00 PM','2:00 PM','4:00 PM'], ans:2, exp:'Audio: "...moved from ten AM to two PM" (pukul 2 siang).' },
    { type:'listening', audio:'I’m sorry I missed your call. I was taking a shower when my phone rang.', q:'Apa yang sedang dilakukan pembicara saat telepon berdering?', opts:['Cooking dinner','Driving a car','Taking a shower','Sleeping'], ans:2, exp:'Audio: "I was taking a shower when my phone rang" (sedang mandi).' },
    { type:'listening', audio:'This blue jacket costs forty-five dollars, and the red one is fifty dollars.', q:'Berapa harga jaket berwarna BIRU?', opts:['$40','$45','$50','$55'], ans:1, exp:'Audio: "This blue jacket costs forty-five dollars" ($45).' },
    { type:'listening', audio:'Please turn off your mobile phones before the movie starts.', q:'Apa yang diminta pembicara sebelum film dimulai?', opts:['Buy popcorn','Turn off mobile phones','Change seats','Open the door'], ans:1, exp:'Audio: "Please turn off your mobile phones" (matikan ponsel).' },
    { type:'listening', audio:'Flight 208 to Singapore is now boarding at Gate twelve.', q:'Di gerbang (gate) berapa penerbangan 208 ke Singapura boarding?', opts:['Gate 8','Gate 10','Gate 12','Gate 20'], ans:2, exp:'Audio: "boarding at Gate twelve" (Gerbang 12).' },
    { type:'listening', audio:'Breakfast at our hotel is served from half past six until ten in the morning.', q:'Mulai pukul berapa sarapan di hotel disajikan?', opts:['6:00 AM','6:30 AM','7:30 AM','10:00 AM'], ans:1, exp:'Audio: "half past six" berarti 06:30 pagi.' },
    { type:'listening', audio:'Take this medicine twice a day after meals and drink plenty of warm water.', q:'Berapa kali sehari obat tersebut harus diminum?', opts:['Once a day','Twice a day','Three times a day','Before sleeping only'], ans:1, exp:'Audio: "Take this medicine twice a day after meals" (dua kali sehari).' },
    { type:'listening', audio:'I’d like an iced latte with less sugar and a chocolate croissant, please.', q:'Makanan apa yang dipesan pembicara bersama es latte?', opts:['A cheese sandwich','A chocolate croissant','A banana cake','A bowl of salad'], ans:1, exp:'Audio: "...and a chocolate croissant, please."' },
    { type:'listening', audio:'Could you please send me the monthly report before Friday afternoon?', q:'Kapan batas waktu pengiriman laporan bulanan tersebut?', opts:['Wednesday morning','Thursday night','Friday afternoon','Monday morning'], ans:2, exp:'Audio: "...before Friday afternoon" (sebelum Jumat sore).' },
    { type:'listening', audio:'My brother used to play the guitar, but now he prefers playing the piano.', q:'Alat musik apa yang dimainkan saudara laki-lakinya SEKARANG?', opts:['The guitar','The violin','The drums','The piano'], ans:3, exp:'Audio: "...but now he prefers playing the piano."' },

    // --- GRAMMAR & STRUCTURE (20) ---
    { type:'grammar', q:'She ____ to the gym three times a week.', opts:['go','goes','going','is go'], ans:1, exp:'Simple Present untuk subjek tunggal (She) menggunakan V1 + es → goes.' },
    { type:'grammar', q:'I didn’t ____ breakfast this morning because I was late.', opts:['ate','eaten','eat','eating'], ans:2, exp:'Setelah "didn’t", kata kerja selalu kembali ke bentuk dasar (V1) → eat.' },
    { type:'grammar', q:'We have lived in this house ____ 2018.', opts:['for','since','at','on'], ans:1, exp:'"Since" digunakan untuk titik awal waktu (2018), sedangkan "for" untuk durasi.' },
    { type:'grammar', q:'My birthday is ____ July 15th.', opts:['in','at','on','to'], ans:2, exp:'Tanggal spesifik (July 15th) selalu menggunakan preposisi "on".' },
    { type:'grammar', q:'You ____ wear a helmet when riding a motorcycle. It’s the law.', opts:['must','might','can','would'], ans:0, exp:'"Must" menyatakan kewajiban kuat atau aturan hukum.' },
    { type:'grammar', q:'How ____ money do you need for the trip?', opts:['many','much','few','some'], ans:1, exp:'"Money" adalah uncountable noun, sehingga memakai "much".' },
    { type:'grammar', q:'Jakarta is ____ than Bandung.', opts:['more big','biger','bigger','the biggest'], ans:2, exp:'Comparative 1 suku kata berpola CVC menggandakan huruf akhir → bigger.' },
    { type:'grammar', q:'If it ____ tomorrow, we will cancel the picnic.', opts:['rain','rains','will rain','rained'], ans:1, exp:'Conditional Type 1 menggunakan Simple Present di klausa If → If it rains.' },
    { type:'grammar', q:'I really enjoy ____ English podcasts on my way to work.', opts:['listen','to listen','listening','listened'], ans:2, exp:'Kata kerja "enjoy" selalu diikuti Gerund (V-ing) → listening.' },
    { type:'grammar', q:'This email ____ sent by the manager yesterday.', opts:['is','are','was','were'], ans:2, exp:'Passive Voice lampau (yesterday) untuk subjek tunggal → was sent.' },
    { type:'grammar', q:'You speak English very well, ____ you?', opts:['aren’t','isn’t','don’t','didn’t'], ans:2, exp:'Simple Present positif (You speak) → question tag negatif "don’t you?".' },
    { type:'grammar', q:'There ____ many students waiting outside the library.', opts:['is','are','was','has'], ans:1, exp:'"Many students" berbentuk jamak sehingga memakai "There are".' },
    { type:'grammar', q:'He waited for ____ hour at the airport.', opts:['a','an','the','some'], ans:1, exp:'"Hour" diawali bunyi vokal /aʊər/, sehingga memakai artikel "an".' },
    { type:'grammar', q:'You ____ pay for the workshop; it is completely free.', opts:['mustn’t','don’t have to','couldn’t','haven’t'], ans:1, exp:'"Don’t have to" berarti tidak perlu / tidak wajib (berbeda dengan "mustn’t" yang berarti dilarang).' },
    { type:'grammar', q:'She is the teacher ____ helped me improve my pronunciation.', opts:['which','who','where','whose'], ans:1, exp:'Relative pronoun untuk orang adalah "who" (atau "that").' },
    { type:'grammar', q:'This suitcase is ____ heavy for me to carry alone.', opts:['enough','too','such','many'], ans:1, exp:'"Too + adjective" menyatakan sifat yang berlebihan (terlalu berat).' },
    { type:'grammar', q:'Have you finished reading the article ____?', opts:['already','just','yet','since'], ans:2, exp:'Pada kalimat tanya Present Perfect di akhir kalimat, gunakan "yet".' },
    { type:'grammar', q:'I need to ____ my homework before watching TV.', opts:['make','do','take','say'], ans:1, exp:'Kolokasi yang benar untuk tugas/PR adalah "do homework".' },
    { type:'grammar', q:'She ____ me that the flight was delayed.', opts:['said','told','spoke','talked'], ans:1, exp:'"Tell" langsung diikuti objek orang ("told me").' },
    { type:'grammar', q:'If I ____ more free time, I would learn Japanese too.', opts:['have','had','will have','having'], ans:1, exp:'Conditional Type 2 memakai Simple Past (V2: had) di klausa If.' },

    // --- VOCABULARY (16) ---
    { type:'vocab', q:'I’m ____ my glasses. Have you seen them anywhere?', opts:['looking for','giving up','turning off','putting off'], ans:0, exp:'"Look for" berarti mencari.' },
    { type:'vocab', q:'Don’t ____! You are making great progress in English.', opts:['wake up','give up','run out','turn on'], ans:1, exp:'"Give up" berarti menyerah.' },
    { type:'vocab', q:'My flight was ____ by two hours because of bad weather.', opts:['borrowed','prepared','delayed','decided'], ans:2, exp:'"Delayed" berarti tertunda.' },
    { type:'vocab', q:'A person who works with you in the same office is your ____.', opts:['passenger','neighbor','colleague','customer'], ans:2, exp:'"Colleague" berarti rekan kerja.' },
    { type:'vocab', q:'We ____ milk, so I need to go to the supermarket.', opts:['ran out of','got along','found out','woke up'], ans:0, exp:'"Run out of" (lampau: ran out of) berarti kehabisan.' },
    { type:'vocab', q:'Lawan kata (antonym) dari "polite" (sopan) adalah...', opts:['honest','rude','generous','patient'], ans:1, exp:'"Rude" berarti kasar / tidak sopan.' },
    { type:'vocab', q:'Which word is an UNCOUNTABLE noun?', opts:['apple','device','luggage','chair'], ans:2, exp:'"Luggage" (bagasi) adalah uncountable noun (tidak ada "luggages").' },
    { type:'vocab', q:'"Could we have the ____, please?" — Ungkapan di restoran saat ingin membayar.', opts:['recipe','bill','ingredient','dessert'], ans:1, exp:'"Bill" berarti tagihan / struk pembayaran.' },
    { type:'vocab', q:'He felt very ____ before his first job interview, so he took a deep breath.', opts:['delicious','nervous','spicy','abroad'], ans:1, exp:'"Nervous" berarti gugup.' },
    { type:'vocab', q:'Please ____ your phone before the battery dies.', opts:['charge','print','attach','delete'], ans:0, exp:'"Charge" berarti mengisi daya baterai.' },
    { type:'vocab', q:'You can ____ a jacket at the fitting room before buying it.', opts:['try on','throw away','break down','slow down'], ans:0, exp:'"Try on" berarti mencoba pakaian.' },
    { type:'vocab', q:'I’m really ____ seeing my family during the holiday.', opts:['looking after','looking forward to','catching up','carrying on'], ans:1, exp:'"Look forward to + V-ing" berarti menantikan dengan gembira.' },
    { type:'vocab', q:'My car ____ on the highway, so I called a mechanic.', opts:['broke down','checked in','grew up','woke up'], ans:0, exp:'"Break down" (lampau: broke down) berarti mogok/rusak (mesin/kendaraan).' },
    { type:'vocab', q:'Could I ____ your umbrella? I will give it back tomorrow.', opts:['lend','borrow','earn','spend'], ans:1, exp:'"Borrow" berarti meminjam (menerima pinjaman dari orang lain).' },
    { type:'vocab', q:'Fresh vegetables and fruit are essential for a healthy ____.', opts:['diet','deadline','fare','route'], ans:0, exp:'"Diet" berarti pola makan.' },
    { type:'vocab', q:'What is the V3 (past participle) of "write"?', opts:['writed','wrote','written','writing'], ans:2, exp:'Irregular verb: write (V1) → wrote (V2) → written (V3).' },

    // --- READING COMPREHENSION (12) ---
    { type:'reading', q:'Bacaan: "Tom works from 9 AM to 5 PM. After work, he goes to a language school for two hours." Jam berapa Tom selesai kursus bahasa?', opts:['5:00 PM','6:00 PM','7:00 PM','8:00 PM'], ans:2, exp:'Selesai kerja jam 5 PM + 2 jam kursus = 7:00 PM.' },
    { type:'reading', q:'Bacaan: "Notice: The elevator is out of order. Please use the stairs." Apa maksud pengumuman tersebut?', opts:['Lift sedang rusak','Tangga ditutup','Lift hanya untuk staf','Gedung sedang tutup'], ans:0, exp:'"Out of order" berarti sedang rusak / tidak berfungsi.' },
    { type:'reading', q:'Bacaan: "Sale! Buy one coffee, get the second one at half price — valid until 11 AM." Kapan promo ini berakhir?', opts:['Pukul 11 siang','Pukul 11 malam','Sepanjang hari','Hanya akhir pekan'], ans:0, exp:'"Valid until 11 AM" berarti berlaku hingga pukul 11 pagi/siang.' },
    { type:'reading', q:'Bacaan: "Hi Mia, I left your notebook on your desk. Call me when you get back!" Di mana buku catatan Mia diletakkan?', opts:['Di dalam tasnya','Di atas meja kerjanya','Di perpustakaan','Di resepsionis'], ans:1, exp:'"left your notebook on your desk" (di atas meja).' },
    { type:'reading', q:'Bacaan: "Passengers with small children may board the plane first." Siapa yang boleh naik pesawat lebih dulu?', opts:['Penumpang kelas bisnis','Penumpang yang membawa anak kecil','Penumpang dengan koper besar','Semua penumpang di gerbang 1'], ans:1, exp:'"Passengers with small children may board the plane first."' },
    { type:'reading', q:'Bacaan: "Do not leave your luggage unattended at the airport." Apa arti larangan tersebut?', opts:['Jangan membawa koper berat','Jangan meninggalkan bagasi tanpa pengawasan','Jangan membuka koper di bandara','Jangan membayar bagasi tunai'], ans:1, exp:'"Unattended" berarti tanpa pengawasan.' },
    { type:'reading', q:'Bacaan: "Our cafe now accepts card and QR payments only. No cash, please." Metode pembayaran apa yang TIDAK diterima?', opts:['Kartu debit','Kartu kredit','QR payment','Uang tunai (cash)'], ans:3, exp:'"No cash, please" berarti tidak menerima uang tunai.' },
    { type:'reading', q:'Bacaan: "Ben usually takes the bus, but today he walked because the weather was sunny." Mengapa Ben berjalan kaki hari ini?', opts:['Busnya mogok','Dia ketinggalan bus','Cuacanya cerah','Kantornya sangat dekat'], ans:2, exp:'"because the weather was sunny" (karena cuaca cerah).' },
    { type:'reading', q:'Bacaan: "Please keep quiet inside the study room. Phone calls must be taken in the hallway." Di mana pengunjung boleh menelepon?', opts:['Di dalam ruang belajar','Di koridor / lorong (hallway)','Di dekat rak buku','Di depan komputer'], ans:1, exp:'"Phone calls must be taken in the hallway."' },
    { type:'reading', q:'Bacaan: "Dr. Lin’s clinic is open Monday to Friday, 9 AM to 4 PM. Closed on public holidays." Apakah klinik buka pada hari Sabtu?', opts:['Ya, sampai jam 4 sore','Ya, hanya pagi hari','Tidak, hanya Senin sampai Jumat','Buka 24 jam'], ans:2, exp:'Klinik hanya buka Monday to Friday (Senin sampai Jumat).' },
    { type:'reading', q:'Bacaan: "Emma has visited three countries in Asia, and next year she plans to visit Australia." Negara mana yang akan dikunjungi Emma tahun depan?', opts:['Japan','Thailand','Australia','Singapore'], ans:2, exp:'"next year she plans to visit Australia."' },
    { type:'reading', q:'Bacaan: "To reset your password, click the link in the email we sent you within 15 minutes." Berapa lama batas waktu untuk mengklik tautan reset kata sandi?', opts:['5 menit','15 menit','30 menit','1 jam'], ans:1, exp:'"within 15 minutes" (dalam waktu 15 menit).' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
