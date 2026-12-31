(function (root) {
  'use strict';
  root.EngData = root.EngData || {};

  root.EngData.IPA_DATA = [
    // Short vs Long Vowels
    { id:'ipa1', sym:'/ɪ/', cat:'Short vs Long Vowels', word:'ship', ipa:'/ʃɪp/', mean:'kapal', idGuide:'"i" pendek dan rileks, sedikit condong ke "e".', tip:'Bibir santai, lidah agak rendah dibanding "i" Indonesia.' },
    { id:'ipa2', sym:'/iː/', cat:'Short vs Long Vowels', word:'sheep', ipa:'/ʃiːp/', mean:'domba', idGuide:'"ii" panjang dan tegang.', tip:'Tarik sudut bibir seperti tersenyum lebar, tahan bunyi sedikit lebih lama.' },
    { id:'ipa3', sym:'/ʊ/', cat:'Short vs Long Vowels', word:'full', ipa:'/fʊl/', mean:'penuh', idGuide:'"u" pendek dan rileks.', tip:'Bibir sedikit membulat tapi tidak terlalu maju, bunyikan singkat.' },
    { id:'ipa4', sym:'/uː/', cat:'Short vs Long Vowels', word:'fool', ipa:'/fuːl/', mean:'bodoh', idGuide:'"uu" panjang dan bulat.', tip:'Majukan bibir membentuk lingkaran kecil dan tahan bunyi "u".' },
    { id:'ipa5', sym:'/æ/', cat:'Short vs Long Vowels', word:'bat', ipa:'/bæt/', mean:'kelelawar / pemukul', idGuide:'Antara "a" dan "e" terbuka.', tip:'Buka mulut cukup lebar seperti hendak mengucap "a", tapi lidah di posisi "e".' },
    { id:'ipa6', sym:'/e/', cat:'Short vs Long Vowels', word:'bet', ipa:'/bet/', mean:'taruhan', idGuide:'"e" jelas seperti kata "bebek".', tip:'Mulut terbuka sedang, tidak selebar /æ/, bunyikan singkat.' },
    { id:'ipa7', sym:'/ʌ/', cat:'Short vs Long Vowels', word:'cup', ipa:'/kʌp/', mean:'cangkir', idGuide:'"a" pendek, ringan di tengah mulut.', tip:'Rahang turun sedikit saja, lidah santai di tengah, bunyikan cepat.' },
    { id:'ipa8', sym:'/ɑː/', cat:'Short vs Long Vowels', word:'car', ipa:'/kɑː(r)/', mean:'mobil', idGuide:'"aa" panjang dan dalam.', tip:'Buka mulut lebar seperti saat dokter meminta bilang "Aaa".' },
    { id:'ipa19', sym:'/ə/', cat:'Short vs Long Vowels', word:'about', ipa:'/əˈbaʊt/', mean:'tentang', idGuide:'Schwa — "e" sangat lemah dan singkat (seperti "e" pada "emas").', tip:'Bunyi paling sering di bahasa Inggris; otot mulut dan lidah benar-benar rileks.' },
    { id:'ipa20', sym:'/ɜː/', cat:'Short vs Long Vowels', word:'work', ipa:'/wɜːrk/', mean:'bekerja', idGuide:'"e" panjang dan dalam di tengah mulut.', tip:'Lidah di tengah mulut, bibir netral, tahan bunyi sedikit lama.' },
    { id:'ipa21', sym:'/ɒ/', cat:'Short vs Long Vowels', word:'hot', ipa:'/hɒt/', mean:'panas', idGuide:'"o" pendek dan terbuka.', tip:'Buka mulut agak lebar dengan bibir sedikit membulat, bunyikan singkat.' },
    { id:'ipa22', sym:'/ɔː/', cat:'Short vs Long Vowels', word:'walk', ipa:'/wɔːk/', mean:'berjalan', idGuide:'"oo" panjang dan bulat.', tip:'Bulatkan bibir lebih rapat dari /ɒ/ dan tahan bunyinya.' },

    // Diphthongs
    { id:'ipa9', sym:'/eɪ/', cat:'Diphthongs', word:'day', ipa:'/deɪ/', mean:'hari', idGuide:'Luncuran "e" ke "i" (dei).', tip:'Mulai dari "e" lalu tutup rahang perlahan menuju bunyi "i".' },
    { id:'ipa10', sym:'/aɪ/', cat:'Diphthongs', word:'time', ipa:'/taɪm/', mean:'waktu', idGuide:'Luncuran "a" ke "i" (taim).', tip:'Mulai dengan mulut terbuka "a" lalu naikkan lidah ke "i".' },
    { id:'ipa11', sym:'/əʊ/', cat:'Diphthongs', word:'go', ipa:'/ɡəʊ/', mean:'pergi', idGuide:'Luncuran "o" ke "u" (gou).', tip:'Bukan "o" datar Indonesia; akhiri dengan membulatkan bibir ke "u".' },
    { id:'ipa23', sym:'/aʊ/', cat:'Diphthongs', word:'house', ipa:'/haʊs/', mean:'rumah', idGuide:'Luncuran "a" ke "u" (haus).', tip:'Mulai dengan mulut terbuka "a", lalu bulatkan bibir menuju "u".' },
    { id:'ipa24', sym:'/ɔɪ/', cat:'Diphthongs', word:'voice', ipa:'/vɔɪs/', mean:'suara', idGuide:'Luncuran "o" ke "i" (vois).', tip:'Mulai dengan bibir membulat "o" lalu tarik ke posisi "i".' },

    // Tricky Consonants
    { id:'ipa12', sym:'/θ/', cat:'Konsonan Sulit', word:'think', ipa:'/θɪŋk/', mean:'berpikir', idGuide:'Desis "th" tanpa getaran suara.', tip:'Selipkan ujung lidah sedikit di antara gigi atas & bawah, hembuskan udara (jangan jadi "t" atau "s").' },
    { id:'ipa13', sym:'/ð/', cat:'Konsonan Sulit', word:'this', ipa:'/ðɪs/', mean:'ini', idGuide:'"th" bergetar (bersuara).', tip:'Posisi lidah sama dengan /θ/ di antara gigi, namun getarkan pita suara (jangan jadi "d").' },
    { id:'ipa14', sym:'/ʃ/', cat:'Konsonan Sulit', word:'she', ipa:'/ʃiː/', mean:'dia (pr)', idGuide:'"sy" tebal seperti menyuruh diam "ssshhh".', tip:'Bulatkan bibir sedikit ke depan, lidah sedikit ditarik ke belakang.' },
    { id:'ipa15', sym:'/tʃ/', cat:'Konsonan Sulit', word:'check', ipa:'/tʃek/', mean:'periksa', idGuide:'"c" tegas dengan hembusan udara (ch).', tip:'Tekan ujung lidah ke langit-langit belakang gigi lalu lepaskan dengan hembusan.' },
    { id:'ipa16', sym:'/v/', cat:'Konsonan Sulit', word:'van', ipa:'/væn/', mean:'mobil van', idGuide:'"v" bergetar (bukan "f" atau "p").', tip:'Tempelkan gigi atas ke bibir bawah, lalu getarkan pita suara saat menghembus.' },
    { id:'ipa17', sym:'/f/', cat:'Konsonan Sulit', word:'fan', ipa:'/fæn/', mean:'kipas / penggemar', idGuide:'"f" tanpa getaran suara.', tip:'Gigi atas menyentuh bibir bawah, hembuskan udara murni tanpa getaran tenggorokan.' },
    { id:'ipa18', sym:'/ʒ/', cat:'Konsonan Sulit', word:'vision', ipa:'/ˈvɪʒ.ən/', mean:'visi / penglihatan', idGuide:'"z/j" lembut seperti pada "television".', tip:'Posisi mulut seperti /ʃ/ ("sssh"), namun getarkan pita suara.' },
    { id:'ipa25', sym:'/dʒ/', cat:'Konsonan Sulit', word:'job', ipa:'/dʒɒb/', mean:'pekerjaan', idGuide:'"j" tegas dan bergetar.', tip:'Posisi lidah seperti /tʃ/ tetapi getarkan pita suara (bandingkan "job" vs "chop").' },
    { id:'ipa26', sym:'/ŋ/', cat:'Konsonan Sulit', word:'sing', ipa:'/sɪŋ/', mean:'bernyanyi', idGuide:'"ng" sengau tanpa bunyi "g" keras di akhir.', tip:'Naikkan belakang lidah ke langit-langit lunak; jangan ucapkan "sing-g".' }
  ];

  root.EngData.MINIMAL_PAIRS = [
    { a:'ship', ipaA:'/ʃɪp/', meaningA:'kapal', b:'sheep', ipaB:'/ʃiːp/', meaningB:'domba', focus:'/ɪ/ vs /iː/' },
    { a:'live', ipaA:'/lɪv/', meaningA:'tinggal', b:'leave', ipaB:'/liːv/', meaningB:'berangkat', focus:'/ɪ/ vs /iː/' },
    { a:'bit', ipaA:'/bɪt/', meaningA:'sedikit', b:'beat', ipaB:'/biːt/', meaningB:'memukul / irama', focus:'/ɪ/ vs /iː/' },
    { a:'sit', ipaA:'/sɪt/', meaningA:'duduk', b:'seat', ipaB:'/siːt/', meaningB:'tempat duduk', focus:'/ɪ/ vs /iː/' },
    { a:'fit', ipaA:'/fɪt/', meaningA:'bugar / pas', b:'feet', ipaB:'/fiːt/', meaningB:'kaki (jamak)', focus:'/ɪ/ vs /iː/' },
    { a:'slip', ipaA:'/slɪp/', meaningA:'terpeleset', b:'sleep', ipaB:'/sliːp/', meaningB:'tidur', focus:'/ɪ/ vs /iː/' },
    { a:'full', ipaA:'/fʊl/', meaningA:'penuh', b:'fool', ipaB:'/fuːl/', meaningB:'bodoh', focus:'/ʊ/ vs /uː/' },
    { a:'pull', ipaA:'/pʊl/', meaningA:'menarik', b:'pool', ipaB:'/puːl/', meaningB:'kolam', focus:'/ʊ/ vs /uː/' },
    { a:'bat', ipaA:'/bæt/', meaningA:'kelelawar', b:'bet', ipaB:'/bet/', meaningB:'taruhan', focus:'/æ/ vs /e/' },
    { a:'bad', ipaA:'/bæd/', meaningA:'buruk', b:'bed', ipaB:'/bed/', meaningB:'tempat tidur', focus:'/æ/ vs /e/' },
    { a:'man', ipaA:'/mæn/', meaningA:'pria (tunggal)', b:'men', ipaB:'/men/', meaningB:'pria (jamak)', focus:'/æ/ vs /e/' },
    { a:'pan', ipaA:'/pæn/', meaningA:'wajan', b:'pen', ipaB:'/pen/', meaningB:'pulpen', focus:'/æ/ vs /e/' },
    { a:'cup', ipaA:'/kʌp/', meaningA:'cangkir', b:'cap', ipaB:'/kæp/', meaningB:'topi', focus:'/ʌ/ vs /æ/' },
    { a:'walk', ipaA:'/wɔːk/', meaningA:'berjalan', b:'work', ipaB:'/wɜːrk/', meaningB:'bekerja', focus:'/ɔː/ vs /ɜː/' },
    { a:'short', ipaA:'/ʃɔːt/', meaningA:'pendek', b:'shirt', ipaB:'/ʃɜːt/', meaningB:'kemeja', focus:'/ɔː/ vs /ɜː/' },
    { a:'think', ipaA:'/θɪŋk/', meaningA:'berpikir', b:'sink', ipaB:'/sɪŋk/', meaningB:'wastafel', focus:'/θ/ vs /s/' },
    { a:'three', ipaA:'/θriː/', meaningA:'tiga', b:'tree', ipaB:'/triː/', meaningB:'pohon', focus:'/θ/ vs /t/' },
    { a:'thank', ipaA:'/θæŋk/', meaningA:'berterima kasih', b:'tank', ipaB:'/tæŋk/', meaningB:'tangki', focus:'/θ/ vs /t/' },
    { a:'they', ipaA:'/ðeɪ/', meaningA:'mereka', b:'day', ipaB:'/deɪ/', meaningB:'hari', focus:'/ð/ vs /d/' },
    { a:'fan', ipaA:'/fæn/', meaningA:'kipas', b:'van', ipaB:'/væn/', meaningB:'mobil van', focus:'/f/ vs /v/' },
    { a:'fine', ipaA:'/faɪn/', meaningA:'baik-baik saja', b:'vine', ipaB:'/vaɪn/', meaningB:'tanaman merambat', focus:'/f/ vs /v/' },
    { a:'very', ipaA:'/ˈver.i/', meaningA:'sangat', b:'berry', ipaB:'/ˈber.i/', meaningB:'buah beri', focus:'/v/ vs /b/' },
    { a:'cheap', ipaA:'/tʃiːp/', meaningA:'murah', b:'sheep', ipaB:'/ʃiːp/', meaningB:'domba', focus:'/tʃ/ vs /ʃ/' },
    { a:'chair', ipaA:'/tʃeər/', meaningA:'kursi', b:'share', ipaB:'/ʃeər/', meaningB:'berbagi', focus:'/tʃ/ vs /ʃ/' },
    { a:'watch', ipaA:'/wɒtʃ/', meaningA:'jam tangan / menonton', b:'wash', ipaB:'/wɒʃ/', meaningB:'mencuci', focus:'/tʃ/ vs /ʃ/' },
    { a:'light', ipaA:'/laɪt/', meaningA:'cahaya / ringan', b:'right', ipaB:'/raɪt/', meaningB:'kanan / benar', focus:'/l/ vs /r/' },
    { a:'glass', ipaA:'/ɡlɑːs/', meaningA:'gelas', b:'grass', ipaB:'/ɡrɑːs/', meaningB:'rumput', focus:'/l/ vs /r/' },
    { a:'thin', ipaA:'/θɪn/', meaningA:'tipis', b:'thing', ipaB:'/θɪŋ/', meaningB:'benda / hal', focus:'/n/ vs /ŋ/' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
