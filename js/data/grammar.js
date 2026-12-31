(function (root) {
  'use strict';
  root.N5Data = root.N5Data || {};

  // 46 Pola Tata Bahasa (Bunpou) Wajib New JLPT N5 (g1-g20 dipertahankan untuk migrasi v1)
  root.N5Data.GRAMMAR_DATA = [
    {
      id:'g1', title:'A は B です', level:'Dasar',
      formula:'[Kata Benda 1] は [Kata Benda 2] です',
      desc:'Menyatakan topik kalimat ("A adalah B"). Partikel は ditulis "ha" namun dibaca "wa".',
      examples:[
        { jp:'私は学生です。', furi:'わたし は がくせい です。', roma:'Watashi wa gakusei desu.', id:'Saya adalah pelajar.' },
        { jp:'これは私の本です。', furi:'これ は わたし の ほん です。', roma:'Kore wa watashi no hon desu.', id:'Ini adalah buku saya.' }
      ]
    },
    {
      id:'g2', title:'Partikel を (Objek)', level:'Partikel',
      formula:'[Kata Benda] を [Kata Kerja Transitif]',
      desc:'Menunjukkan objek langsung dari suatu kata kerja. Ditulis を dan dibaca "o".',
      examples:[
        { jp:'りんごを食べます。', furi:'りんご を たべます。', roma:'Ringo o tabemasu.', id:'Saya makan apel.' },
        { jp:'日本語を勉強します。', furi:'にほんご を べんきょうします。', roma:'Nihongo o benkyou shimasu.', id:'Saya belajar bahasa Jepang.' }
      ]
    },
    {
      id:'g3', title:'Partikel に / で / へ', level:'Partikel',
      formula:'に (waktu spesifik/tujuan/keberadaan) | で (tempat aktivitas/alat) | へ (arah)',
      desc:'に menandai waktu tepat atau titik tujuan; で menandai tempat aktivitas atau alat transportasi; へ (dibaca "e") menandai arah.',
      examples:[
        { jp:'七時に学校へ行きます。', furi:'しちじ に がっこう へ いきます。', roma:'Shichiji ni gakkou e ikimasu.', id:'Jam 7 pergi ke sekolah.' },
        { jp:'図書館で本を読みます。', furi:'としょかん で ほん を よみます。', roma:'Toshokan de hon o yomimasu.', id:'Membaca buku di perpustakaan.' },
        { jp:'電車で行きます。', furi:'でんしゃ で いきます。', roma:'Densha de ikimasu.', id:'Pergi naik kereta.' }
      ]
    },
    {
      id:'g4', title:'Partikel が (Subjek / Suka / Bisa)', level:'Partikel',
      formula:'[Kata Benda] が あります/います/好きです/分かります',
      desc:'Menandai subjek secara spesifik, dan wajib dipakai dengan 好き (suka), 上手 (pandai), 分かる (mengerti), serta あります/います (ada).',
      examples:[
        { jp:'私は猫が好きです。', furi:'わたし は ねこ が すき です。', roma:'Watashi wa neko ga suki desu.', id:'Saya suka kucing.' },
        { jp:'机の上に本があります。', furi:'つくえ の うえ に ほん が あります。', roma:'Tsukue no ue ni hon ga arimasu.', id:'Di atas meja ada buku.' }
      ]
    },
    {
      id:'g5', title:'Bentuk ます / ません / ました / ませんでした', level:'Konjugasi',
      formula:'V-ます (positif) | V-ません (negatif) | V-ました (lampau) | V-ませんでした (lampau negatif)',
      desc:'Bentuk sopan (Teineigo) dari kata kerja untuk kebiasaan, masa depan, atau kejadian lampau.',
      examples:[
        { jp:'昨日、勉強しました。', furi:'きのう、べんきょうしました。', roma:'Kinou, benkyou shimashita.', id:'Kemarin saya belajar.' },
        { jp:'今朝、朝ごはんを食べませんでした。', furi:'けさ、あさごはん を たべませんでした。', roma:'Kesa, asagohan o tabemasen deshita.', id:'Tadi pagi saya tidak sarapan.' }
      ]
    },
    {
      id:'g6', title:'Bentuk て (Te-form) & ～てください', level:'Konjugasi',
      formula:'[Kata Kerja bentuk-て] + ください',
      desc:'Digunakan untuk meminta seseorang melakukan sesuatu secara sopan ("Tolong ...").',
      examples:[
        { jp:'ここに名前を書いてください。', furi:'ここ に なまえ を かいて ください。', roma:'Koko ni namae o kaite kudasai.', id:'Tolong tulis nama di sini.' },
        { jp:'ちょっと待ってください。', furi:'ちょっと まって ください。', roma:'Chotto matte kudasai.', id:'Tolong tunggu sebentar.' }
      ]
    },
    {
      id:'g7', title:'～ています (Sedang / Keadaan)', level:'Pola Kalimat',
      formula:'[Kata Kerja bentuk-て] + います',
      desc:'Menyatakan aksi yang sedang berlangsung sekarang ("sedang ...") atau keadaan menetap (tinggal, bekerja, menikah).',
      examples:[
        { jp:'今、音楽を聞いています。', furi:'いま、おんがく を きいています。', roma:'Ima, ongaku o kiite imasu.', id:'Sekarang saya sedang mendengarkan musik.' },
        { jp:'私はジャカルタに住んでいます。', furi:'わたし は ジャカルタ に すんでいます。', roma:'Watashi wa Jakaruta ni sunde imasu.', id:'Saya tinggal di Jakarta.' }
      ]
    },
    {
      id:'g8', title:'～てもいいですか (Bolehkah?)', level:'Pola Kalimat',
      formula:'[Kata Kerja bentuk-て] + もいいですか',
      desc:'Digunakan untuk meminta izin dengan sopan ("Bolehkah saya ...?").',
      examples:[
        { jp:'写真を撮ってもいいですか。', furi:'しゃしん を とっても いいですか。', roma:'Shashin o tottemo ii desu ka.', id:'Bolehkah saya mengambil foto?' },
        { jp:'ここに座ってもいいですか。', furi:'ここ に すわっても いいですか。', roma:'Koko ni suwattemo ii desu ka.', id:'Bolehkah saya duduk di sini?' }
      ]
    },
    {
      id:'g9', title:'～てはいけません (Dilarang)', level:'Pola Kalimat',
      formula:'[Kata Kerja bentuk-て] + はいけません',
      desc:'Menyatakan larangan atau aturan ("Tidak boleh / Dilarang ...").',
      examples:[
        { jp:'ここでたばこを吸ってはいけません。', furi:'ここ で たばこ を すって は いけません。', roma:'Koko de tabako o sutte wa ikemasen.', id:'Dilarang merokok di sini.' },
        { jp:'美術館で写真を撮ってはいけません。', furi:'びじゅつかん で しゃしん を とって は いけません。', roma:'Bijutsukan de shashin o totte wa ikemasen.', id:'Tidak boleh memotret di museum.' }
      ]
    },
    {
      id:'g10', title:'Bentuk ない (Nai-form) & ～ないでください', level:'Konjugasi',
      formula:'[Kata Kerja bentuk-ない] + でください',
      desc:'Digunakan untuk meminta seseorang agar TIDAK melakukan sesuatu ("Tolong jangan ...").',
      examples:[
        { jp:'忘れないでください。', furi:'わすれないで ください。', roma:'Wasurenaide kudasai.', id:'Tolong jangan lupa.' },
        { jp:'心配しないでください。', furi:'しんぱいしないで ください。', roma:'Shinpai shinaide kudasai.', id:'Tolong jangan khawatir.' }
      ]
    },
    {
      id:'g11', title:'～なければなりません (Harus)', level:'Pola Kalimat',
      formula:'[Kata Kerja bentuk-ない (hilangkan い)] + ければなりません',
      desc:'Menyatakan kewajiban ("Harus ...").',
      examples:[
        { jp:'毎日薬を飲まなければなりません。', furi:'まいにち くすり を のまなければなりません。', roma:'Mainichi kusuri o nomanakereba narimasen.', id:'Setiap hari harus minum obat.' },
        { jp:'明日、早く起きなければなりません。', furi:'あした、はやく おきなければなりません。', roma:'Ashita, hayaku okinakereba narimasen.', id:'Besok saya harus bangun pagi.' }
      ]
    },
    {
      id:'g12', title:'～たいです (Ingin)', level:'Pola Kalimat',
      formula:'[Kata Kerja bentuk-ます (hilangkan ます)] + たいです',
      desc:'Menyatakan keinginan pembicara untuk melakukan suatu tindakan ("Saya ingin ...").',
      examples:[
        { jp:'日本へ行きたいです。', furi:'にほん へ いきたいです。', roma:'Nihon e ikitai desu.', id:'Saya ingin pergi ke Jepang.' },
        { jp:'ラーメンを食べたいです。', furi:'ラーメン を たべたいです。', roma:'Raamen o tabetai desu.', id:'Saya ingin makan ramen.' }
      ]
    },
    {
      id:'g13', title:'～から (Karena)', level:'Penghubung',
      formula:'[Alasan] から、[Hasil/Kesimpulan]',
      desc:'Menyatakan sebab akibat ("Karena ..., maka ...").',
      examples:[
        { jp:'雨が降っていますから、傘を持って行きます。', furi:'あめ が ふっていますから、かさ を もっていきます。', roma:'Ame ga futte imasu kara, kasa o motte ikimasu.', id:'Karena sedang hujan, saya membawa payung.' },
        { jp:'時間がないから、急ぎましょう。', furi:'じかん が ないから、いそぎましょう。', roma:'Jikan ga nai kara, isogimashou.', id:'Karena tidak ada waktu, ayo cepat.' }
      ]
    },
    {
      id:'g14', title:'～ことができます (Bisa / Mampu)', level:'Pola Kalimat',
      formula:'[Kata Kerja bentuk Kamus] + ことができます',
      desc:'Menyatakan kemampuan atau kemungkinan ("Bisa / Dapat ...").',
      examples:[
        { jp:'私はピアノを弾くことができます。', furi:'わたし は ピアノ を ひく ことができます。', roma:'Watashi wa piano o hiku koto ga dekimasu.', id:'Saya bisa bermain piano.' },
        { jp:'ここでカードを使うことができますか。', furi:'ここ で カード を つかう ことができますか。', roma:'Koko de kaado o tsukau koto ga dekimasu ka.', id:'Apakah di sini bisa menggunakan kartu?' }
      ]
    },
    {
      id:'g15', title:'～たことがあります (Pernah)', level:'Pola Kalimat',
      formula:'[Kata Kerja bentuk-た] + ことがあります',
      desc:'Menyatakan pengalaman di masa lalu ("Pernah ...").',
      examples:[
        { jp:'富士山に登ったことがあります。', furi:'ふじさん に のぼった ことがあります。', roma:'Fujisan ni nobotta koto ga arimasu.', id:'Saya pernah mendaki Gunung Fuji.' },
        { jp:'納豆を食べたことがありません。', furi:'なっとう を たべた ことがありません。', roma:'Nattou o tabeta koto ga arimasen.', id:'Saya belum pernah makan natto.' }
      ]
    },
    {
      id:'g16', title:'～たほうがいいです (Sebaiknya)', level:'Pola Kalimat',
      formula:'[Kata Kerja bentuk-た / bentuk-ない] + ほうがいいです',
      desc:'Memberikan saran atau rekomendasi ("Sebaiknya ... / Sebaiknya jangan ...").',
      examples:[
        { jp:'早く病院へ行ったほうがいいです。', furi:'はやく びょういん へ いった ほうがいいです。', roma:'Hayaku byouin e itta hou ga ii desu.', id:'Sebaiknya cepat pergi ke rumah sakit.' },
        { jp:'お酒を飲まないほうがいいです。', furi:'おさけ を のまない ほうがいいです。', roma:'Osake o nomanai hou ga ii desu.', id:'Sebaiknya jangan minum alkohol.' }
      ]
    },
    {
      id:'g17', title:'～まえに / ～あとで (Sebelum / Setelah)', level:'Penghubung',
      formula:'[V-kamus / KB の] + まえに | [V-た / KB の] + あとで',
      desc:'Menyatakan urutan waktu: まえに berarti "sebelum", sedangkan あとで berarti "setelah".',
      examples:[
        { jp:'寝るまえに、歯を磨きます。', furi:'ねる まえに、は を みがきます。', roma:'Neru mae ni, ha o migakimasu.', id:'Sebelum tidur, saya menggosok gigi.' },
        { jp:'仕事が終わったあとで、飲みに行きます。', furi:'しごと が おわった あとで、のみにいきます。', roma:'Shigoto ga owatta ato de, nomi ni ikimasu.', id:'Setelah pekerjaan selesai, pergi minum.' }
      ]
    },
    {
      id:'g18', title:'～たり～たりします (Melakukan ini dan itu)', level:'Pola Kalimat',
      formula:'[V1-たり] [V2-たり] します',
      desc:'Menyebutkan beberapa contoh aktivitas di antara banyak kegiatan lainnya tanpa urutan tertentu.',
      examples:[
        { jp:'日曜日は掃除したり、洗濯したりします。', furi:'にちようび は そうじしたり、せんたくしたり します。', roma:'Nichiyoubi wa souji shitari, sentaku shitari shimasu.', id:'Hari Minggu saya bersih-bersih, mencuci baju, dan lain-lain.' }
      ]
    },
    {
      id:'g19', title:'A より B のほうが (Perbandingan)', level:'Perbandingan',
      formula:'[A] より [B] のほうが [Kata Sifat] です',
      desc:'Membandingkan dua hal: "Dibandingkan A, B lebih ...".',
      examples:[
        { jp:'バスより電車のほうが速いです。', furi:'バス より でんしゃ のほうが はやいです。', roma:'Basu yori densha no hou ga hayai desu.', id:'Dibandingkan bus, kereta lebih cepat.' }
      ]
    },
    {
      id:'g20', title:'～つもりです (Berencana)', level:'Pola Kalimat',
      formula:'[Kata Kerja bentuk Kamus / ない] + つもりです',
      desc:'Menyatakan niat atau rencana yang sudah dipikirkan pembicara ("Berencana untuk ...").',
      examples:[
        { jp:'来年、日本へ留学するつもりです。', furi:'らいねん、にほん へ りゅうがくする つもりです。', roma:'Rainen, Nihon e ryuugaku suru tsumori desu.', id:'Tahun depan saya berencana studi ke Jepang.' }
      ]
    },
    {
      id:'g21', title:'A は B じゃありません (Negatif Kata Benda)', level:'Dasar',
      formula:'[KB 1] は [KB 2] じゃありません / ではありません',
      desc:'Bentuk negatif sopan untuk menyatakan "A bukan B".',
      examples:[
        { jp:'私は先生じゃありません。', furi:'わたし は せんせい じゃありません。', roma:'Watashi wa sensei ja arimasen.', id:'Saya bukan guru.' },
        { jp:'明日は休みではありません。', furi:'あした は やすみ ではありません。', roma:'Ashita wa yasumi dewa arimasen.', id:'Besok bukan hari libur.' }
      ]
    },
    {
      id:'g22', title:'Kalimat Tanya ～か', level:'Dasar',
      formula:'[Kalimat sopan] + か',
      desc:'Menambahkan か di akhir kalimat mengubahnya menjadi kalimat tanya.',
      examples:[
        { jp:'これはあなたの傘ですか。', furi:'これ は あなた の かさ ですか。', roma:'Kore wa anata no kasa desu ka.', id:'Apakah ini payung Anda?' }
      ]
    },
    {
      id:'g23', title:'これ / それ / あれ (Kata Tunjuk Benda)', level:'Dasar',
      formula:'これ (ini, dekat pembicara) | それ (itu, dekat lawan bicara) | あれ (itu, jauh dari keduanya)',
      desc:'Kata ganti penunjuk benda yang berdiri sendiri tanpa diikuti kata benda.',
      examples:[
        { jp:'それは日本の辞書です。', furi:'それ は にほん の じしょ です。', roma:'Sore wa Nihon no jisho desu.', id:'Itu adalah kamus Jepang.' },
        { jp:'あれは富士山です。', furi:'あれ は ふじさん です。', roma:'Are wa Fujisan desu.', id:'Itu (di sana) adalah Gunung Fuji.' }
      ]
    },
    {
      id:'g24', title:'この / その / あの + Kata Benda', level:'Dasar',
      formula:'この / その / あの + [Kata Benda]',
      desc:'Kata tunjuk yang WAJIB langsung diikuti oleh kata benda.',
      examples:[
        { jp:'この本はとても面白いです。', furi:'この ほん は とても おもしろいです。', roma:'Kono hon wa totemo omoshiroi desu.', id:'Buku ini sangat menarik.' }
      ]
    },
    {
      id:'g25', title:'ここ / そこ / あそこ (Kata Tunjuk Tempat)', level:'Dasar',
      formula:'ここ (di sini) | そこ (di situ) | あそこ (di sana)',
      desc:'Menunjukkan lokasi tempat relatif terhadap pembicara dan lawan bicara.',
      examples:[
        { jp:'トイレはあそこです。', furi:'トイレ は あそこ です。', roma:'Toire wa asoko desu.', id:'Toilet ada di sana.' }
      ]
    },
    {
      id:'g26', title:'Partikel の (Kepemilikan / Keterangan)', level:'Partikel',
      formula:'[KB 1] の [KB 2]',
      desc:'Menghubungkan dua kata benda untuk menyatakan kepemilikan, asal, atau keterangan.',
      examples:[
        { jp:'これは山田さんの車です。', furi:'これ は やまださん の くるま です。', roma:'Kore wa Yamada-san no kuruma desu.', id:'Ini adalah mobil milik Yamada.' },
        { jp:'日本語の先生です。', furi:'にほんご の せんせい です。', roma:'Nihongo no sensei desu.', id:'Guru bahasa Jepang.' }
      ]
    },
    {
      id:'g27', title:'Partikel も (Juga)', level:'Partikel',
      formula:'[Kata Benda] も ...',
      desc:'Menggantikan は/が/を untuk menyatakan makna "juga".',
      examples:[
        { jp:'私も学生です。', furi:'わたし も がくせい です。', roma:'Watashi mo gakusei desu.', id:'Saya juga pelajar.' }
      ]
    },
    {
      id:'g28', title:'Partikel と (Dan / Bersama)', level:'Partikel',
      formula:'[KB 1] と [KB 2] (lengkap) | [Orang] と [Kata Kerja]',
      desc:'Menghubungkan kata benda secara lengkap ("A dan B") atau menyatakan partner aksi ("bersama ...").',
      examples:[
        { jp:'パンと卵を食べます。', furi:'パン と たまご を たべます。', roma:'Pan to tamago o tabemasu.', id:'Makan roti dan telur.' },
        { jp:'家族と旅行します。', furi:'かぞく と りょこうします。', roma:'Kazoku to ryokou shimasu.', id:'Berwisata bersama keluarga.' }
      ]
    },
    {
      id:'g29', title:'Partikel や (Dan lain-lain)', level:'Partikel',
      formula:'[KB 1] や [KB 2] (など)',
      desc:'Menyebutkan beberapa contoh benda (tidak semuanya), sering dipasangkan dengan など.',
      examples:[
        { jp:'かばんの中に本やペンなどがあります。', furi:'かばん の なか に ほん や ペン など が あります。', roma:'Kaban no naka ni hon ya pen nado ga arimasu.', id:'Di dalam tas ada buku, pulpen, dan lain-lain.' }
      ]
    },
    {
      id:'g30', title:'Partikel から～まで (Dari ... Sampai ...)', level:'Partikel',
      formula:'[Waktu/Tempat A] から [Waktu/Tempat B] まで',
      desc:'Menyatakan rentang waktu atau jarak tempat dari titik awal hingga titik akhir.',
      examples:[
        { jp:'九時から五時まで働きます。', furi:'くじ から ごじ まで はたらきます。', roma:'Kuji kara goji made hatarakimasu.', id:'Bekerja dari jam 9 sampai jam 5.' }
      ]
    },
    {
      id:'g31', title:'あります / います (Keberadaan)', level:'Dasar',
      formula:'[Tempat] に [Benda mati] が あります | [Makhluk hidup] が います',
      desc:'あります dipakai untuk benda mati/tumbuhan; います dipakai untuk manusia dan hewan.',
      examples:[
        { jp:'部屋に机があります。', furi:'へや に つくえ が あります。', roma:'Heya ni tsukue ga arimasu.', id:'Di kamar ada meja.' },
        { jp:'公園に犬がいます。', furi:'こうえん に いぬ が います。', roma:'Kouen ni inu ga imasu.', id:'Di taman ada anjing.' }
      ]
    },
    {
      id:'g32', title:'Konjugasi Kata Sifat-い', level:'Konjugasi',
      formula:'～いです | ～くないです (neg) | ～かったです (lampau) | ～くなかったです (lampau neg)',
      desc:'Perubahan bentuk kata sifat berakhiran い (pengecualian: いい → よくない / よかった).',
      examples:[
        { jp:'昨日は暑くなかったです。', furi:'きのう は あつくなかったです。', roma:'Kinou wa atsukunakatta desu.', id:'Kemarin tidak panas.' },
        { jp:'テストは難しかったです。', furi:'テスト は むずかしかったです。', roma:'Tesuto wa muzukashikatta desu.', id:'Ujiannya sulit.' }
      ]
    },
    {
      id:'g33', title:'Konjugasi Kata Sifat-な', level:'Konjugasi',
      formula:'[KS-な] です | じゃありません | でした | じゃありませんでした (+ な sebelum KB)',
      desc:'Kata sifat-な berubah seperti kata benda, dan memakai な saat menerangkan kata benda di belakangnya.',
      examples:[
        { jp:'ここは静かな町です。', furi:'ここ は しずかな まち です。', roma:'Koko wa shizuka na machi desu.', id:'Ini kota yang tenang.' },
        { jp:'先週はひまじゃありませんでした。', furi:'せんしゅう は ひま じゃありませんでした。', roma:'Senshuu wa hima ja arimasen deshita.', id:'Minggu lalu tidak senggang.' }
      ]
    },
    {
      id:'g34', title:'～ませんか (Ajakan Sopan)', level:'Pola Kalimat',
      formula:'[Kata Kerja bentuk-ます (ganti ます → ませんか)]',
      desc:'Mengajak lawan bicara secara sopan ("Maukah Anda ... bersama?").',
      examples:[
        { jp:'いっしょに映画を見ませんか。', furi:'いっしょ に えいが を みませんか。', roma:'Issho ni eiga o mimasen ka.', id:'Maukah menonton film bersama?' }
      ]
    },
    {
      id:'g35', title:'～ましょう / ～ましょうか (Ayo / Biar saya bantu)', level:'Pola Kalimat',
      formula:'[V-stem] + ましょう (ayo) | + ましょうか (menawarkan bantuan)',
      desc:'ましょう mengajak langsung ("Ayo ..."); ましょうか menawarkan bantuan ("Bagaimana kalau saya ...?").',
      examples:[
        { jp:'少し休みましょう。', furi:'すこし やすみましょう。', roma:'Sukoshi yasumimashou.', id:'Ayo istirahat sebentar.' },
        { jp:'荷物を持ちましょうか。', furi:'にもつ を もちましょうか。', roma:'Nimotsu o mochimashou ka.', id:'Biar saya bawakan barangnya?' }
      ]
    },
    {
      id:'g36', title:'～てから (Setelah melakukan...)', level:'Penghubung',
      formula:'[V1 bentuk-て] + から、[V2]',
      desc:'Menyatakan dua aksi yang terjadi berurutan: setelah aksi pertama selesai, baru aksi kedua dilakukan.',
      examples:[
        { jp:'手を洗ってから、ご飯を食べます。', furi:'て を あらってから、ごはん を たべます。', roma:'Te o aratte kara, gohan o tabemasu.', id:'Setelah mencuci tangan, saya makan.' }
      ]
    },
    {
      id:'g37', title:'～ながら (Sambil)', level:'Penghubung',
      formula:'[V1-stem] + ながら、[V2]',
      desc:'Menyatakan dua tindakan yang dilakukan bersamaan oleh subjek yang sama (V2 adalah aksi utama).',
      examples:[
        { jp:'音楽を聞きながら勉強します。', furi:'おんがく を ききながら べんきょうします。', roma:'Ongaku o kikinagara benkyou shimasu.', id:'Belajar sambil mendengarkan musik.' }
      ]
    },
    {
      id:'g38', title:'～くなります / ～になります (Menjadi)', level:'Pola Kalimat',
      formula:'[KS-い (い→く)] なります | [KS-な / KB] に なります',
      desc:'Menyatakan perubahan keadaan ("menjadi ...").',
      examples:[
        { jp:'だんだん暖かくなりました。', furi:'だんだん あたたかくなりました。', roma:'Dandan atatakaku narimashita.', id:'Lama-kelamaan menjadi hangat.' },
        { jp:'部屋がきれいになりました。', furi:'へや が きれい に なりました。', roma:'Heya ga kirei ni narimashita.', id:'Kamar menjadi bersih.' }
      ]
    },
    {
      id:'g39', title:'～のが好きです / 上手です', level:'Pola Kalimat',
      formula:'[V-kamus] + のが 好きです / 上手です / 下手です',
      desc:'Mengubah kata kerja menjadi kata benda (nominalisasi) dengan の agar bisa dipasangkan dengan 好き/上手.',
      examples:[
        { jp:'私は料理を作るのが好きです。', furi:'わたし は りょうり を つくる のが すき です。', roma:'Watashi wa ryouri o tsukuru no ga suki desu.', id:'Saya suka memasak.' }
      ]
    },
    {
      id:'g40', title:'一番 (Paling / Superlatif)', level:'Perbandingan',
      formula:'[Kelompok] の中で [A] が 一番 [Kata Sifat] です',
      desc:'Menyatakan tingkat paling ("Di antara ..., A yang paling ...").',
      examples:[
        { jp:'スポーツの中でサッカーが一番好きです。', furi:'スポーツ の なか で サッカー が いちばん すき です。', roma:'Supootsu no naka de sakkaa ga ichiban suki desu.', id:'Di antara olahraga, saya paling suka sepak bola.' }
      ]
    },
    {
      id:'g41', title:'もう～ました / まだ～ていません (Sudah / Belum)', level:'Pola Kalimat',
      formula:'もう [V-ました] (sudah) | まだ [V-ていません] (belum)',
      desc:'Menyatakan apakah suatu aksi sudah selesai atau belum dilakukan hingga saat ini.',
      examples:[
        { jp:'もう昼ごはんを食べましたか。', furi:'もう ひるごはん を たべましたか。', roma:'Mou hirugohan o tabemashita ka.', id:'Apakah sudah makan siang?' },
        { jp:'いいえ、まだ食べていません。', furi:'いいえ、まだ たべていません。', roma:'Iie, mada tabete imasen.', id:'Belum, saya belum makan.' }
      ]
    },
    {
      id:'g42', title:'～が (Tetapi / Namun)', level:'Penghubung',
      formula:'[Kalimat 1] が、[Kalimat 2]',
      desc:'Menghubungkan dua klausa yang berlawanan atau memberi kalimat pembuka yang sopan.',
      examples:[
        { jp:'この店は安いですが、おいしいです。', furi:'この みせ は やすい ですが、おいしいです。', roma:'Kono mise wa yasui desu ga, oishii desu.', id:'Toko ini murah, tetapi enak.' }
      ]
    },
    {
      id:'g43', title:'～と思います (Menurut saya / Saya pikir)', level:'Pola Kalimat',
      formula:'[Bentuk biasa (Futsuukei)] + と思います',
      desc:'Menyatakan pendapat atau perkiraan pembicara ("Saya rasa ...").',
      examples:[
        { jp:'明日は雨が降ると思います。', furi:'あした は あめ が ふる と おもいます。', roma:'Ashita wa ame ga furu to omoimasu.', id:'Saya rasa besok akan turun hujan.' }
      ]
    },
    {
      id:'g44', title:'～と言いました (Berkata bahwa...)', level:'Pola Kalimat',
      formula:'「...」 / [Bentuk biasa] + と言いました',
      desc:'Mengutip perkataan seseorang secara langsung maupun tidak langsung.',
      examples:[
        { jp:'先生は明日テストがあると言いました。', furi:'せんせい は あした テスト が ある と いいました。', roma:'Sensei wa ashita tesuto ga aru to iimashita.', id:'Guru berkata besok ada ujian.' }
      ]
    },
    {
      id:'g45', title:'～でしょう (Mungkin / Bukankah begitu?)', level:'Pola Kalimat',
      formula:'[Bentuk biasa / KB / KS-な] + でしょう',
      desc:'Menyatakan dugaan dengan keyakinan cukup tinggi ("Sepertinya / Mungkin ...") atau meminta persetujuan.',
      examples:[
        { jp:'明日は晴れるでしょう。', furi:'あした は はれる でしょう。', roma:'Ashita wa hareru deshou.', id:'Besok sepertinya akan cerah.' }
      ]
    },
    {
      id:'g46', title:'Partikel Akhir ね & よ', level:'Partikel',
      formula:'[Kalimat] + ね (persetujuan) | [Kalimat] + よ (informasi baru/penekanan)',
      desc:'ね mencari persetujuan ("... ya kan?"); よ memberi informasi baru atau penekanan ("... lho!").',
      examples:[
        { jp:'今日は寒いですね。', furi:'きょう は さむい ですね。', roma:'Kyou wa samui desu ne.', id:'Hari ini dingin ya.' },
        { jp:'このラーメンはおいしいですよ。', furi:'この ラーメン は おいしい ですよ。', roma:'Kono raamen wa oishii desu yo.', id:'Ramen ini enak lho!' }
      ]
    },
    {
      id:'g47', title:'～なくてもいいです (Tidak Perlu / Tidak Harus)', level:'Pola Kalimat',
      formula:'[Kata Kerja bentuk-ない (hilangkan い)] + くてもいいです',
      desc:'Menyatakan sesuatu tidak wajib dilakukan ("Tidak perlu / Tidak harus ...").',
      examples:[
        { jp:'明日は早く起きなくてもいいです。', furi:'あした は はやく おきなくてもいいです。', roma:'Ashita wa hayaku okinakutemo ii desu.', id:'Besok tidak perlu bangun pagi.' },
        { jp:'靴を脱がなくてもいいです。', furi:'くつ を ぬがなくてもいいです。', roma:'Kutsu o nuganakutemo ii desu.', id:'Tidak perlu melepas sepatu.' }
      ]
    },
    {
      id:'g48', title:'～に行きます / 来ます (Pergi / Datang Untuk...)', level:'Pola Kalimat',
      formula:'[V-stem / KB aktivitas] + に + 行きます / 来ます / 帰ります',
      desc:'Menyatakan tujuan dari suatu pergerakan ("Pergi/datang untuk melakukan ...").',
      examples:[
        { jp:'デパートへ靴を買いに行きます。', furi:'デパート へ くつ を かい に いきます。', roma:'Depaato e kutsu o kai ni ikimasu.', id:'Pergi ke mal untuk membeli sepatu.' },
        { jp:'日本へ日本語の勉強に来ました。', furi:'にほん へ にほんご の べんきょう に きました。', roma:'Nihon e nihongo no benkyou ni kimashita.', id:'Datang ke Jepang untuk belajar bahasa Jepang.' }
      ]
    },
    {
      id:'g49', title:'～ほしいです (Ingin Benda)', level:'Pola Kalimat',
      formula:'[Kata Benda] が ほしいです',
      desc:'Menyatakan keinginan memiliki suatu benda ("Saya ingin [benda]"). Bandingkan dengan ～たい untuk kata kerja.',
      examples:[
        { jp:'新しいカメラがほしいです。', furi:'あたらしい カメラ が ほしいです。', roma:'Atarashii kamera ga hoshii desu.', id:'Saya ingin kamera baru.' },
        { jp:'今、一番ほしいものは時間です。', furi:'いま、いちばん ほしい もの は じかん です。', roma:'Ima, ichiban hoshii mono wa jikan desu.', id:'Sekarang, hal yang paling saya inginkan adalah waktu.' }
      ]
    },
    {
      id:'g50', title:'～とき (Ketika / Saat)', level:'Penghubung',
      formula:'[V-kamus/た/ない | KS-い | KS-な な | KB の] + とき',
      desc:'Menyatakan waktu terjadinya suatu kejadian ("Ketika / Saat ...").',
      examples:[
        { jp:'暇なとき、よく本を読みます。', furi:'ひまな とき、よく ほん を よみます。', roma:'Hima na toki, yoku hon o yomimasu.', id:'Ketika senggang, saya sering membaca buku.' },
        { jp:'日本へ行くとき、この辞書を買いました。', furi:'にほん へ いく とき、この じしょ を かいました。', roma:'Nihon e iku toki, kono jisho o kaimashita.', id:'Saat akan pergi ke Jepang, saya membeli kamus ini.' }
      ]
    },
    {
      id:'g51', title:'～たら (Kalau / Setelah)', level:'Penghubung',
      formula:'[Bentuk-た] + ら、[Kalimat 2]',
      desc:'Menyatakan pengandaian ("Kalau ...") atau kondisi yang pasti terjadi ("Setelah ...").',
      examples:[
        { jp:'雨が降ったら、出かけません。', furi:'あめ が ふったら、でかけません。', roma:'Ame ga futtara, dekakemasen.', id:'Kalau turun hujan, saya tidak keluar.' },
        { jp:'駅に着いたら、電話してください。', furi:'えき に ついたら、でんわしてください。', roma:'Eki ni tsuitara, denwa shite kudasai.', id:'Setelah sampai di stasiun, tolong telepon saya.' }
      ]
    },
    {
      id:'g52', title:'～ので (Karena — Halus)', level:'Penghubung',
      formula:'[Bentuk biasa (KB/KS-な + な)] + ので、[Hasil]',
      desc:'Menyatakan alasan secara lebih halus dan objektif dibanding から.',
      examples:[
        { jp:'頭が痛いので、早く帰ります。', furi:'あたま が いたい ので、はやく かえります。', roma:'Atama ga itai node, hayaku kaerimasu.', id:'Karena kepala sakit, saya pulang lebih cepat.' },
        { jp:'今日は日曜日なので、道が空いています。', furi:'きょう は にちようび なので、みち が すいています。', roma:'Kyou wa nichiyoubi nanode, michi ga suite imasu.', id:'Karena hari ini Minggu, jalanan lengang.' }
      ]
    },
    {
      id:'g53', title:'～んです / ～のです (Penjelasan Situasi)', level:'Pola Kalimat',
      formula:'[Bentuk biasa (KB/KS-な + な)] + んです',
      desc:'Digunakan untuk menjelaskan alasan, meminta penjelasan, atau memberi penekanan dalam percakapan sehari-hari.',
      examples:[
        { jp:'どうしたんですか。— お腹が痛いんです。', furi:'どうしたんですか。— おなか が いたいんです。', roma:'Doushita n desu ka. — Onaka ga itai n desu.', id:'Ada apa? — Perut saya sakit.' },
        { jp:'明日テストがあるんです。', furi:'あした テスト が あるんです。', roma:'Ashita tesuto ga aru n desu.', id:'Besok ada ujian lho (alasan).' }
      ]
    },
    {
      id:'g54', title:'～方 (かた) (Cara Melakukan...)', level:'Pola Kalimat',
      formula:'[Kata Kerja V-stem] + 方 (かた)',
      desc:'Mengubah kata kerja menjadi kata benda yang berarti "cara melakukan ...".',
      examples:[
        { jp:'この漢字の読み方を教えてください。', furi:'この かんじ の よみかた を おしえてください。', roma:'Kono kanji no yomikata o oshiete kudasai.', id:'Tolong beritahu cara membaca kanji ini.' },
        { jp:'おいしいカレーの作り方を知っていますか。', furi:'おいしい カレー の つくりかた を しっていますか。', roma:'Oishii karee no tsukurikata o shitte imasu ka.', id:'Apakah tahu cara membuat kari yang enak?' }
      ]
    },
    {
      id:'g55', title:'～ないで (Tanpa Melakukan...)', level:'Penghubung',
      formula:'[Kata Kerja bentuk-ない] + で、[V2]',
      desc:'Menyatakan melakukan aksi kedua tanpa melakukan aksi pertama ("Tanpa ...").',
      examples:[
        { jp:'朝ごはんを食べないで学校へ行きました。', furi:'あさごはん を たべないで がっこう へ いきました。', roma:'Asagohan o tabenaide gakkou e ikimashita.', id:'Pergi ke sekolah tanpa sarapan.' },
        { jp:'辞書を使わないで読んでください。', furi:'じしょ を つかわないで よんでください。', roma:'Jisho o tsukawanaide yonde kudasai.', id:'Tolong baca tanpa menggunakan kamus.' }
      ]
    },
    {
      id:'g56', title:'～かもしれません (Mungkin)', level:'Pola Kalimat',
      formula:'[Bentuk biasa (KB/KS-な tanpa だ)] + かもしれません',
      desc:'Menyatakan kemungkinan yang belum pasti (~50%) ("Mungkin ...").',
      examples:[
        { jp:'午後は雨が降るかもしれません。', furi:'ごご は あめ が ふる かもしれません。', roma:'Gogo wa ame ga furu kamoshiremasen.', id:'Siang nanti mungkin akan turun hujan.' },
        { jp:'田中さんは今日休みかもしれません。', furi:'たなかさん は きょう やすみ かもしれません。', roma:'Tanaka-san wa kyou yasumi kamoshiremasen.', id:'Tanaka-san mungkin libur hari ini.' }
      ]
    },
    {
      id:'g57', title:'～てみます (Mencoba Melakukan...)', level:'Pola Kalimat',
      formula:'[Kata Kerja bentuk-て] + みます',
      desc:'Menyatakan mencoba melakukan sesuatu untuk mengetahui hasilnya ("Mencoba ...").',
      examples:[
        { jp:'この靴を履いてみてもいいですか。', furi:'この くつ を はいてみても いいですか。', roma:'Kono kutsu o haite mitemo ii desu ka.', id:'Bolehkah saya mencoba memakai sepatu ini?' },
        { jp:'日本の納豆を食べてみました。', furi:'にほん の なっとう を たべてみました。', roma:'Nihon no nattou o tabete mimashita.', id:'Saya sudah mencoba makan natto Jepang.' }
      ]
    },
    {
      id:'g58', title:'～すぎる (Terlalu...)', level:'Pola Kalimat',
      formula:'[V-stem / KS-い (hapus い) / KS-な] + すぎます',
      desc:'Menyatakan kadar atau tindakan yang berlebihan ("Terlalu ...").',
      examples:[
        { jp:'昨日お酒を飲みすぎました。', furi:'きのう おさけ を のみすぎました。', roma:'Kinou osake o nomisugimashita.', id:'Kemarin terlalu banyak minum alkohol.' },
        { jp:'この部屋は少し狭すぎます。', furi:'この へや は すこし せますぎます。', roma:'Kono heya wa sukoshi semasugimasu.', id:'Kamar ini terlalu sempit.' }
      ]
    },
    {
      id:'g59', title:'A と B と どちらが... (Mana yang Lebih...)', level:'Perbandingan',
      formula:'[A] と [B] と どちらが [KS] ですか',
      desc:'Menanyakan perbandingan di antara dua pilihan ("Antara A dan B, mana yang lebih ...?").',
      examples:[
        { jp:'肉と魚とどちらが好きですか。', furi:'にく と さかな と どちらが すき ですか。', roma:'Niku to sakana to dochira ga suki desu ka.', id:'Antara daging dan ikan, mana yang lebih kamu suka?' },
        { jp:'魚のほうが好きです。', furi:'さかな のほうが すき です。', roma:'Sakana no hou ga suki desu.', id:'Saya lebih suka ikan.' }
      ]
    },
    {
      id:'g60', title:'～だけ (Hanya)', level:'Partikel',
      formula:'[Kata Benda / Bilangan / V-kamus] + だけ',
      desc:'Membatasi jumlah atau cakupan ("Hanya / Cuma ..."). Dapat dipakai dalam kalimat positif maupun negatif.',
      examples:[
        { jp:'りんごを一つだけ買いました。', furi:'りんご を ひとつ だけ かいました。', roma:'Ringo o hitotsu dake kaimashita.', id:'Saya hanya membeli satu buah apel.' },
        { jp:'日曜日だけ休みです。', furi:'にちようび だけ やすみ です。', roma:'Nichiyoubi dake yasumi desu.', id:'Hanya hari Minggu yang libur.' }
      ]
    },
    {
      id:'g61', title:'～しか～ない (Hanya — Nuansa Sedikit)', level:'Partikel',
      formula:'[Kata Benda / Bilangan] + しか + [Bentuk Negatif]',
      desc:'Berarti "hanya ..." tetapi WAJIB diikuti kata kerja negatif, dengan nuansa jumlahnya terasa kurang/sedikit.',
      examples:[
        { jp:'財布に百円しかありません。', furi:'さいふ に ひゃくえん しか ありません。', roma:'Saifu ni hyakuen shika arimasen.', id:'Di dompet hanya ada 100 yen.' },
        { jp:'ひらがなしか読めません。', furi:'ひらがな しか よめません。', roma:'Hiragana shika yomemasen.', id:'Saya hanya bisa membaca hiragana.' }
      ]
    },
    {
      id:'g62', title:'～ぐらい vs ～ごろ (Kira-kira)', level:'Partikel',
      formula:'[Durasi / Jumlah] + ぐらい | [Titik Waktu/Jam] + ごろ',
      desc:'ぐらい dipakai untuk perkiraan durasi atau jumlah; ごろ dipakai khusus untuk perkiraan titik waktu (jam/hari/bulan).',
      examples:[
        { jp:'毎日二時間ぐらい勉強します。', furi:'まいにち にじかん ぐらい べんきょうします。', roma:'Mainichi nijikan gurai benkyou shimasu.', id:'Setiap hari belajar kira-kira 2 jam.' },
        { jp:'七時ごろ家へ帰ります。', furi:'しちじ ごろ いえ へ かえります。', roma:'Shichiji goro ie e kaerimasu.', id:'Pulang ke rumah sekitar jam 7.' }
      ]
    },
    {
      id:'g63', title:'Kata Tanya + か (Sesuatu / Seseorang / Suatu Tempat)', level:'Dasar',
      formula:'何か (sesuatu) | 誰か (seseorang) | どこか (suatu tempat) | いつか (kapan-kapan)',
      desc:'Menambahkan か setelah kata tanya mengubahnya menjadi kata ganti tak tentu.',
      examples:[
        { jp:'何か冷たい飲み物をください。', furi:'なにか つめたい のみもの を ください。', roma:'Nanika tsumetai nomimono o kudasai.', id:'Tolong minuman dingin apa saja.' },
        { jp:'冬休みにどこかへ行きますか。', furi:'ふゆやすみ に どこか へ いきますか。', roma:'Fuyuyasumi ni dokoka e ikimasu ka.', id:'Libur musim dingin mau pergi ke suatu tempat?' }
      ]
    },
    {
      id:'g64', title:'Kata Tanya + も + Negatif (Tidak Ada Sama Sekali)', level:'Dasar',
      formula:'何も～ない (tidak apa-apa) | 誰も～ない (tidak siapa-siapa) | どこも～ない (tidak ke mana-mana)',
      desc:'Kata tanya + も diikuti bentuk negatif menyatakan penyangkalan total.',
      examples:[
        { jp:'今朝は何も食べませんでした。', furi:'けさ は なにも たべませんでした。', roma:'Kesa wa nanimo tabemasen deshita.', id:'Tadi pagi saya tidak makan apa-apa.' },
        { jp:'教室に誰もいません。', furi:'きょうしつ に だれも いません。', roma:'Kyoushitsu ni daremo imasen.', id:'Di kelas tidak ada siapa-siapa.' }
      ]
    },
    {
      id:'g65', title:'Modifikasi Kata Benda dengan Kalimat', level:'Pola Kalimat',
      formula:'[Kalimat Bentuk Biasa] + [Kata Benda]',
      desc:'Menerangkan kata benda dengan klausa kata kerja ("... yang ..."). Sangat penting untuk memahami bacaan Dokkai N5!',
      examples:[
        { jp:'これは昨日買った本です。', furi:'これ は きのう かった ほん です。', roma:'Kore wa kinou katta hon desu.', id:'Ini adalah buku yang saya beli kemarin.' },
        { jp:'あそこに立っている人は山田さんです。', furi:'あそこ に たっている ひと は やまださん です。', roma:'Asoko ni tatte iru hito wa Yamada-san desu.', id:'Orang yang sedang berdiri di sana adalah Yamada-san.' }
      ]
    },
    {
      id:'g66', title:'Bentuk Biasa (Futsuukei / 普通形)', level:'Konjugasi',
      formula:'V-kamus / V-ない / V-た / V-なかった | KS-い | KB/KS-な + だ/じゃない/だった',
      desc:'Bentuk kasual untuk berbicara dengan teman dekat/keluarga, dan wajib dipakai sebelum と思います, と言いました, んです, まえに.',
      examples:[
        { jp:'明日、学校へ行く？— うん、行くよ。', furi:'あした、がっこう へ いく？— うん、いくよ。', roma:'Ashita, gakkou e iku? — Un, iku yo.', id:'Besok pergi ke sekolah? — Ya, pergi kok.' },
        { jp:'昨日の映画は面白かった。', furi:'きのう の えいが は おもしろかった。', roma:'Kinou no eiga wa omoshirokatta.', id:'Film kemarin menarik.' }
      ]
    },
    {
      id:'g67', title:'～て、～ (Urutan Aksi dengan Bentuk-て)', level:'Penghubung',
      formula:'[V1 bentuk-て]、[V2 bentuk-て]、[V3]',
      desc:'Menyambungkan beberapa tindakan yang dilakukan secara berurutan dari awal hingga akhir.',
      examples:[
        { jp:'朝六時に起きて、顔を洗って、朝ごはんを食べます。', furi:'あさ ろくじ に おきて、かお を あらって、あさごはん を たべます。', roma:'Asa rokuji ni okite, kao o aratte, asagohan o tabemasu.', id:'Pagi bangun jam 6, cuci muka, lalu sarapan.' }
      ]
    },
    {
      id:'g68', title:'Menyambung Kata Sifat (～くて / ～で)', level:'Konjugasi',
      formula:'[KS-い (い→くて)] + [KS2] | [KS-な / KB + で] + [KS2]',
      desc:'Menyambungkan dua kata sifat atau kata benda dalam satu kalimat ("... dan ...").',
      examples:[
        { jp:'この店は安くておいしいです。', furi:'この みせ は やすくて おいしいです。', roma:'Kono mise wa yasukute oishii desu.', id:'Toko ini murah dan enak.' },
        { jp:'田中さんは親切で元気な人です。', furi:'たなかさん は しんせつ で げんきな ひと です。', roma:'Tanaka-san wa shinsetsu de genki na hito desu.', id:'Tanaka-san adalah orang yang ramah dan bersemangat.' }
      ]
    },
    {
      id:'g69', title:'～てあげます / ～てもらいます / ～てくれます', level:'Pola Kalimat',
      formula:'[V-て] + あげます (memberi bantuan) | もらいます (menerima) | くれます (diberi untuk saya)',
      desc:'Menyatakan aksi memberi atau menerima bantuan/kebaikan antar orang.',
      examples:[
        { jp:'友達に日本語を教えてもらいました。', furi:'ともだち に にほんご を おしえてもらいました。', roma:'Tomodachi ni nihongo o oshiete moraimashita.', id:'Saya diajari bahasa Jepang oleh teman.' },
        { jp:'母が弁当を作ってくれました。', furi:'はは が べんとう を つくってくれました。', roma:'Haha ga bentou o tsukutte kuremashita.', id:'Ibu membuatkan bekal untuk saya.' }
      ]
    },
    {
      id:'g70', title:'～てしまいます (Selesai / Tidak Sengaja)', level:'Pola Kalimat',
      formula:'[Kata Kerja bentuk-て] + しまいます',
      desc:'Menyatakan aksi selesai tuntas atau terjadi di luar keinginan (penyesalan/tidak sengaja).',
      examples:[
        { jp:'電車に傘を忘れてしまいました。', furi:'でんしゃ に かさ を わすれてしまいました。', roma:'Densha ni kasa o wasurete shimaimashita.', id:'Saya tidak sengaja melupakan payung di kereta.' },
        { jp:'この本を全部読んでしまいました。', furi:'この ほん を ぜんぶ よんでしまいました。', roma:'Kono hon o zenbu yonde shimaimashita.', id:'Saya sudah selesai membaca habis buku ini.' }
      ]
    },
    {
      id:'g71', title:'～やすい / ～にくい (Mudah / Sulit Dilakukan)', level:'Pola Kalimat',
      formula:'[V-stem] + やすいです (mudah) | + にくいです (sulit)',
      desc:'Menyatakan sifat suatu hal yang mudah atau sulit dilakukan (berubah seperti kata sifat-い).',
      examples:[
        { jp:'このペンはとても書きやすいです。', furi:'この ペン は とても かきやすいです。', roma:'Kono pen wa totemo kakiyasui desu.', id:'Pulpen ini sangat enak/mudah dipakai menulis.' },
        { jp:'この漢字は覚えにくいです。', furi:'この かんじ は おぼえにくいです。', roma:'Kono kanji wa oboenikui desu.', id:'Kanji ini sulit dihafal.' }
      ]
    },
    {
      id:'g72', title:'～けれど / ～けど (Tetapi — Percakapan)', level:'Penghubung',
      formula:'[Kalimat 1] けれど / けど、[Kalimat 2]',
      desc:'Versi percakapan dari が ("tetapi / namun"), juga dipakai untuk kalimat pembuka yang halus.',
      examples:[
        { jp:'日本語は難しいけど、楽しいです。', furi:'にほんご は むずかしい けど、たのしいです。', roma:'Nihongo wa muzukashii kedo, tanoshii desu.', id:'Bahasa Jepang sulit, tetapi menyenangkan.' }
      ]
    },
    {
      id:'g73', title:'～ずつ (Masing-masing)', level:'Partikel',
      formula:'[Bilangan + Satuan] + ずつ',
      desc:'Menyatakan pembagian atau pengulangan dengan jumlah yang sama ("masing-masing ...").',
      examples:[
        { jp:'毎日漢字を十個ずつ覚えます。', furi:'まいにち かんじ を じゅっこ ずつ おぼえます。', roma:'Mainichi kanji o jukko zutsu oboemasu.', id:'Setiap hari menghafal 10 kanji satu per satu.' },
        { jp:'この薬を二錠ずつ飲んでください。', furi:'この くすり を にじょう ずつ のんでください。', roma:'Kono kusuri o nijou zutsu nonde kudasai.', id:'Minumlah obat ini masing-masing 2 tablet.' }
      ]
    },
    {
      id:'g74', title:'～ほど (Kira-kira / Tidak Se-...)', level:'Perbandingan',
      formula:'[A] は [B] ほど [KS negatif]',
      desc:'Membandingkan dengan kalimat negatif ("A tidak se-[KS] B").',
      examples:[
        { jp:'今日は昨日ほど寒くないです。', furi:'きょう は きのう ほど さむくないです。', roma:'Kyou wa kinou hodo samukunai desu.', id:'Hari ini tidak sedingin kemarin.' }
      ]
    },
    {
      id:'g75', title:'～ておきます (Melakukan Sebagai Persiapan)', level:'Pola Kalimat',
      formula:'[Kata Kerja bentuk-て] + おきます',
      desc:'Melakukan sesuatu lebih dulu sebagai persiapan untuk keperluan berikutnya.',
      examples:[
        { jp:'旅行の前にホテルを予約しておきます。', furi:'りょこう の まえ に ホテル を よやくしておきます。', roma:'Ryokou no mae ni hoteru o yoyaku shite okimasu.', id:'Sebelum berwisata, memesan hotel dulu sebagai persiapan.' }
      ]
    },
    {
      id:'g76', title:'～てあります (Keadaan Hasil Tindakan)', level:'Pola Kalimat',
      formula:'[Kata Benda] が [V-transitif bentuk-て] + あります',
      desc:'Menunjukkan keadaan hasil dari suatu tindakan yang sengaja dilakukan seseorang ("Sudah ter-...").',
      examples:[
        { jp:'壁にカレンダーが掛けてあります。', furi:'かべ に カレンダー が かけてあります。', roma:'Kabe ni karendaa ga kakete arimasu.', id:'Di dinding sudah tergantung kalender.' }
      ]
    },
    {
      id:'g77', title:'～くします / ～にします (Membuat Jadi / Memilih)', level:'Pola Kalimat',
      formula:'[KS-い→く / KS-な・KB に] + します',
      desc:'Menyatakan secara aktif mengubah keadaan ("membuat jadi ..."), atau [KB] にします untuk memilih pesanan.',
      examples:[
        { jp:'部屋をきれいにします。', furi:'へや を きれい に します。', roma:'Heya o kirei ni shimasu.', id:'Membuat kamar menjadi bersih.' },
        { jp:'私はコーヒーにします。', furi:'わたし は コーヒー に します。', roma:'Watashi wa koohii ni shimasu.', id:'Saya pilih kopi saja.' }
      ]
    },
    {
      id:'g78', title:'あまり～ない / ぜんぜん～ない (Tidak Terlalu / Sama Sekali Tidak)', level:'Dasar',
      formula:'あまり + [Negatif] (tidak terlalu) | ぜんぜん + [Negatif] (sama sekali tidak)',
      desc:'Kata keterangan derajat yang wajib dipasangkan dengan bentuk negatif.',
      examples:[
        { jp:'この料理はあまり辛くないです。', furi:'この りょうり は あまり からくないです。', roma:'Kono ryouri wa amari karakunai desu.', id:'Masakan ini tidak terlalu pedas.' },
        { jp:'今日はぜんぜん忙しくないです。', furi:'きょう は ぜんぜん いそがしくないです。', roma:'Kyou wa zenzen isogashikunai desu.', id:'Hari ini sama sekali tidak sibuk.' }
      ]
    },
    {
      id:'g79', title:'～の (Kata Ganti Benda "Yang ...")', level:'Partikel',
      formula:'[KS-い / KS-な な / KB の] + の',
      desc:'Menggantikan kata benda yang sudah disebut sebelumnya agar tidak diulang ("yang merah", "milik saya").',
      examples:[
        { jp:'大きいりんごより小さいのが好きです。', furi:'おおきい りんご より ちいさい の が すき です。', roma:'Ookii ringo yori chiisai no ga suki desu.', id:'Dibanding apel besar, saya lebih suka yang kecil.' },
        { jp:'その傘は私のです。', furi:'その かさ は わたし の です。', roma:'Sono kasa wa watashi no desu.', id:'Payung itu milik saya.' }
      ]
    },
    {
      id:'g80', title:'～ませんか / ～でしょうか (Permintaan Sangat Sopan)', level:'Pola Kalimat',
      formula:'[V-ていただけませんか] / [Kalimat + でしょうか]',
      desc:'Ungkapan sangat sopan untuk bertanya atau meminta bantuan kepada orang yang lebih tua/asing.',
      examples:[
        { jp:'駅はどちらでしょうか。', furi:'えき は どちら でしょうか。', roma:'Eki wa dochira deshou ka.', id:'Permisi, stasiun sebelah mana ya?' },
        { jp:'もう少しゆっくり話していただけませんか。', furi:'もう すこし ゆっくり はなしていただけませんか。', roma:'Mou sukoshi yukkuri hanashite itadakemasen ka.', id:'Bolehkah Anda berbicara sedikit lebih pelan?' }
      ]
    }
  ];

  // 25 Kata Kerja untuk Latihan Konjugasi (Golongan 1, 2, 3)
  root.N5Data.CONJUGATION_DATA = [
    { dict:'行く', furi:'いく', mean:'pergi', group:'Gol. 1 (khusus)', forms:{ masu:'行きます', te:'行って', nai:'行かない', ta:'行った' } },
    { dict:'買う', furi:'かう', mean:'membeli', group:'Gol. 1 (う)', forms:{ masu:'買います', te:'買って', nai:'買わない', ta:'買った' } },
    { dict:'待つ', furi:'まつ', mean:'menunggu', group:'Gol. 1 (つ)', forms:{ masu:'待ちます', te:'待って', nai:'待たない', ta:'待った' } },
    { dict:'帰る', furi:'かえる', mean:'pulang', group:'Gol. 1 (る)', forms:{ masu:'帰ります', te:'帰って', nai:'帰らない', ta:'帰った' } },
    { dict:'飲む', furi:'のむ', mean:'minum', group:'Gol. 1 (む)', forms:{ masu:'飲みます', te:'飲んで', nai:'飲まない', ta:'飲んだ' } },
    { dict:'読む', furi:'よむ', mean:'membaca', group:'Gol. 1 (む)', forms:{ masu:'読みます', te:'読んで', nai:'読まない', ta:'読んだ' } },
    { dict:'遊ぶ', furi:'あそぶ', mean:'bermain', group:'Gol. 1 (ぶ)', forms:{ masu:'遊びます', te:'遊んで', nai:'遊ばない', ta:'遊んだ' } },
    { dict:'書く', furi:'かく', mean:'menulis', group:'Gol. 1 (く)', forms:{ masu:'書きます', te:'書いて', nai:'書かない', ta:'書いた' } },
    { dict:'聞く', furi:'きく', mean:'mendengar', group:'Gol. 1 (く)', forms:{ masu:'聞きます', te:'聞いて', nai:'聞かない', ta:'聞いた' } },
    { dict:'泳ぐ', furi:'およぐ', mean:'berenang', group:'Gol. 1 (ぐ)', forms:{ masu:'泳ぎます', te:'泳いで', nai:'泳がない', ta:'泳いだ' } },
    { dict:'話す', furi:'はなす', mean:'berbicara', group:'Gol. 1 (す)', forms:{ masu:'話します', te:'話して', nai:'話さない', ta:'話した' } },
    { dict:'会う', furi:'あう', mean:'bertemu', group:'Gol. 1 (う)', forms:{ masu:'会います', te:'会って', nai:'会わない', ta:'会った' } },
    { dict:'作る', furi:'つくる', mean:'membuat', group:'Gol. 1 (る)', forms:{ masu:'作ります', te:'作って', nai:'作らない', ta:'作った' } },
    { dict:'乗る', furi:'のる', mean:'naik kendaraan', group:'Gol. 1 (る)', forms:{ masu:'乗ります', te:'乗って', nai:'乗らない', ta:'乗った' } },
    { dict:'撮る', furi:'とる', mean:'memotret', group:'Gol. 1 (る)', forms:{ masu:'撮ります', te:'撮って', nai:'撮らない', ta:'撮った' } },
    { dict:'食べる', furi:'たべる', mean:'makan', group:'Gol. 2 (る)', forms:{ masu:'食べます', te:'食べて', nai:'食べない', ta:'食べた' } },
    { dict:'見る', furi:'みる', mean:'melihat', group:'Gol. 2 (る)', forms:{ masu:'見ます', te:'見て', nai:'見ない', ta:'見た' } },
    { dict:'起きる', furi:'おきる', mean:'bangun tidur', group:'Gol. 2 (る)', forms:{ masu:'起きます', te:'起きて', nai:'起きない', ta:'起きた' } },
    { dict:'寝る', furi:'ねる', mean:'tidur', group:'Gol. 2 (る)', forms:{ masu:'寝ます', te:'寝て', nai:'寝ない', ta:'寝た' } },
    { dict:'開ける', furi:'あける', mean:'membuka', group:'Gol. 2 (る)', forms:{ masu:'開けます', te:'開けて', nai:'開けない', ta:'開けた' } },
    { dict:'教える', furi:'おしえる', mean:'mengajar', group:'Gol. 2 (る)', forms:{ masu:'教えます', te:'教えて', nai:'教えない', ta:'教えた' } },
    { dict:'忘れる', furi:'わすれる', mean:'lupa', group:'Gol. 2 (る)', forms:{ masu:'忘れます', te:'忘れて', nai:'忘れない', ta:'忘れた' } },
    { dict:'借りる', furi:'かりる', mean:'meminjam', group:'Gol. 2 (る)', forms:{ masu:'借ります', te:'借りて', nai:'借りない', ta:'借りた' } },
    { dict:'する', furi:'する', mean:'melakukan', group:'Gol. 3 (tidak beraturan)', forms:{ masu:'します', te:'して', nai:'しない', ta:'した' } },
    { dict:'来る', furi:'くる', mean:'datang', group:'Gol. 3 (tidak beraturan)', forms:{ masu:'来ます', te:'来て', nai:'来ない', ta:'来た' } }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
