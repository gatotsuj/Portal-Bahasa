(function (root) {
  'use strict';
  root.N4Data = root.N4Data || {};

  // 8 JLPT N4 Dokkai (Reading Comprehension) Passages
  root.N4Data.DOKKAI_DATA = [
    {
      id:'d1', title:'お知らせ：図書館の工事について', type:'Pengumuman',
      paragraphs:[
        { jp:'来月の５日から１０日まで、エアコンの工事を行うため、３階の自習室を使うことができません。', reading:'らいげつの いつから とおかまで、えあこんの こうじを おこなうため、さんがいの じしゅうしつを つかうことが できません。', id:'Dari tanggal 5 sampai 10 bulan depan, karena dilakukan perbaikan AC, ruang belajar mandiri lantai 3 tidak dapat digunakan.' },
        { jp:'１階と２階はいつもどおり開いています。ご不便をおかけしますが、よろしくお願いいたします。', reading:'いっかいと にかいは いつもどおり あいています。ごふべんを おかけしますが、よろしく おねがいいたします。', id:'Lantai 1 dan 2 buka seperti biasa. Mohon maaf atas ketidaknyamanannya.' }
      ],
      questions:[
        { q:'３階の自習室が使えない理由はどれですか。', opts:['本を片付けるため','エアコンの工事があるため','図書館が休みだから','試験が行われるため'], ans:1, exp:'Teks: "エアコンの工事を行うため" (karena perbaikan AC).' },
        { q:'工事の間、２階はどうなりますか。', opts:['閉まっています','午後だけ開いています','いつもどおり開いています','予約が必要です'], ans:2, exp:'Teks: "１階と２階はいつもどおり開いています" (buka seperti biasa).' }
      ]
    },
    {
      id:'d2', title:'メール：歓迎会のご案内', type:'Email Kantor',
      paragraphs:[
        { jp:'お疲れ様です。来週の金曜日の夜７時から、新しく入ったリナさんの歓迎会を開くことになりました。', reading:'おつかれさまです。らいしゅうの きんようびの よる しちじから、あたらしく はいった りなさんの かんげいかいを ひらくことに なりました。', id:'Terima kasih atas kerja kerasnya. Diputuskan bahwa Jumat depan pukul 7 malam akan diadakan pesta penyambutan untuk Rina yang baru bergabung.' },
        { jp:'場所は駅前の「さくら食堂」です。参加できるかどうか、水曜日までに私にメールで知らせてください。', reading:'ばしょは えきまえの さくらしょくどうです。さんかできるかどうか、すいようびまでに わたしに めーるで しらせてください。', id:'Tempatnya di "Sakura Shokudou" depan stasiun. Tolong kabari saya lewat email paling lambat hari Rabu apakah bisa ikut atau tidak.' }
      ],
      questions:[
        { q:'歓迎会はいつ行われますか。', opts:['今週の水曜日','来週の水曜日','来週の金曜日の夜７時','来週の土曜日の夜７時'], ans:2, exp:'Teks: "来週の金曜日の夜７時から" (Jumat depan jam 7 malam).' },
        { q:'参加するかどうか、いつまでに連絡しなければなりませんか。', opts:['月曜日まで','水曜日まで','金曜日の朝まで','連絡は不要'], ans:1, exp:'Teks: "水曜日までに私にメールで知らせてください" (paling lambat hari Rabu).' }
      ]
    },
    {
      id:'d3', title:'日本でのアルバイト経験', type:'Esai Pendek',
      paragraphs:[
        { jp:'私は先月からコンビニでアルバイトを始めました。最初はレジの使い方や敬語が難しくて、よく間違えてしまいました。', reading:'わたしは せんげつから こんびにで あるばいとを はじめました。さいしょは れじの つかいかたや けいごが むずかしくて、よく まちがえて しまいました。', id:'Sejak bulan lalu saya mulai kerja paruh waktu di minimarket. Awalnya cara pakai kasir dan bahasa sopan (Keigo) sulit, sehingga saya sering salah.' },
        { jp:'でも、店長や先輩が親切に教えてくれたおかげで、最近は少しずつ慣れてきました。日本語も前より上手になったと思います。', reading:'でも、てんちょうや せんぱいが しんせつに おしえてくれた おかげで、さいきんは すこしずつ なれてきました。にほんごも まえより じょうずに なったと おもいます。', id:'Namun, berkat manajer toko dan senior yang mengajari dengan ramah, belakangan saya sedikit demi sedikit mulai terbiasa. Bahasa Jepang saya pun terasa lebih mahir dari sebelumnya.' }
      ],
      questions:[
        { q:'筆者が最初、大変だったことは何ですか。', opts:['早起きすること','レジの使い方と敬語','重い荷物を運ぶこと','店が遠すぎること'], ans:1, exp:'Teks: "最初はレジの使い方や敬語が難しくて..."' },
        { q:'今、筆者はどう思っていますか。', opts:['アルバイトを辞めたい','仕事に慣れて、日本語も上手になった','先輩が厳しくて困っている','別の店に移りたい'], ans:1, exp:'Teks: "少しずつ慣れてきました。日本語も前より上手になったと思います。"' }
      ]
    },
    {
      id:'d4', title:'京都への週末旅行', type:'Blog Wisata',
      paragraphs:[
        { jp:'先週の週末、友達と新幹線に乗って京都へ行きました。紅葉の季節だったので、お寺や神社は観光客でとても賑やかでした。', reading:'せんしゅうの しゅうまつ、ともだちと しんかんせんに のって きょうとへ いきました。こうようの きせつだったので、おてらや じんじゃは かんこうきゃくで とても にぎやかでした。', id:'Akhir pekan lalu saya naik Shinkansen ke Kyoto bersama teman. Karena sedang musim daun gugur, kuil-kuil sangat ramai wisatawan.' },
        { jp:'たくさん歩いて疲れましたが、綺麗な景色を見て美味しい抹茶アイスも食べられたので、素晴らしい思い出になりました。', reading:'たくさん あるいて つかれましたが、きれいな けしきを みて おいしい まっちゃあいすも たべられたので、すばらしい おもいでに なりました。', id:'Meski lelah banyak berjalan kaki, karena bisa melihat pemandangan indah dan makan es krim matcha yang lezat, itu menjadi kenangan luar biasa.' }
      ],
      questions:[
        { q:'京都はどうして賑やかでしたか。', opts:['お祭りがあったから','紅葉の季節だったから','無料の日だったから','新しい駅ができたから'], ans:1, exp:'Teks: "紅葉の季節だったので" (karena musim daun gugur/koyo).' },
        { q:'筆者はこの旅行についてどう感じていますか。', opts:['疲れただけで楽しくなかった','雨が降って残念だった','素晴らしい思い出になった','高すぎたと思う'], ans:2, exp:'Teks: "素晴らしい思い出になりました" (menjadi kenangan yang luar biasa).' }
      ]
    },
    {
      id:'d5', title:'健康のための小さな習慣', type:'Artikel Kesehatan',
      paragraphs:[
        { jp:'毎日忙しくても、健康を守るために少しだけ生活を変えることができます。例えば、駅の階段を使ったり、寝る前にスマホを見ないようにしたりすることです。', reading:'まいにち いそがしくても、けんこうを まもるために すこしだけ せいかつを かえることが できます。たとえば、えきの かいだんを つかったり、ねるまえに すまほを みないように したりすることです。', id:'Meskipun sibuk setiap hari, kita bisa sedikit mengubah gaya hidup demi menjaga kesehatan. Misalnya memakai tangga stasiun atau berusaha tidak melihat smartphone sebelum tidur.' },
        { jp:'無理な運動を始めるより、毎日続けられる小さな習慣を作るほうが、体にとってずっと効果的だと言われています。', reading:'むりな うんどうを はじめるより、まいにち つづけられる ちいさな しゅうかんを つくるほうが、からだに とって ずっと こうかてきだと いわれています。', id:'Dikatakan bahwa dibanding memulai olahraga yang memaksakan, membuat kebiasaan kecil yang bisa diteruskan setiap hari jauh lebih efektif bagi tubuh.' }
      ],
      questions:[
        { q:'記事の中で勧められている習慣はどれですか。', opts:['毎日３時間走ること','寝る前にスマホを見ないようにすること','朝ご飯を食べないこと','薬を毎日飲むこと'], ans:1, exp:'Teks: "寝る前にスマホを見ないようにしたりすることです。"' },
        { q:'記事が一番伝えたいことは何ですか。', opts:['毎日続けられる小さな習慣が大切だ','高いジムに通うべきだ','忙しい人は運動できない','スマホを使ってはいけない'], ans:0, exp:'Teks: "毎日続けられる小さな習慣を作るほうが、体にとってずっと効果的だ".' }
      ]
    },
    {
      id:'d6', title:'ゴミの出し方のルール', type:'Aturan Kota',
      paragraphs:[
        { jp:'この町では、燃えるゴミは火曜日と金曜日の朝８時までに出すことになっています。前の日の夜に出してはいけません。', reading:'このまちでは、もえるごみは かようびと きんようびの あさ はちじまでに だすことに なっています。まえのひの よるに だしては いけません。', id:'Di kota ini, sampah mudah terbakar aturannya dibuang paling lambat jam 8 pagi hari Selasa dan Jumat. Tidak boleh ditaruh pada malam sebelumnya.' },
        { jp:'ペットボトルや空き缶などの資源ゴミは、水曜日の朝に洗ってから出してください。', reading:'ぺっとぼとるや あきかんなどの しげんごみは、すいようびの あさに あらってから だしてください。', id:'Sampah daur ulang seperti botol plastik dan kaleng kosong harap dicuci dulu lalu dikeluarkan pada Rabu pagi.' }
      ],
      questions:[
        { q:'燃えるゴミはいつ出さなければなりませんか。', opts:['火曜と金曜の夜','火曜と金曜の朝８時まで','水曜日の朝','いつでもいい'], ans:1, exp:'Teks: "火曜日と金曜日の朝８時までに出すことになっています".' },
        { q:'ペットボトルを出すとき、何をしなければなりませんか。', opts:['燃えるゴミと混ぜる','洗ってから水曜の朝に出す','夜のうちに出す','切手を貼る'], ans:1, exp:'Teks: "水曜日の朝に洗ってから出してください".' }
      ]
    },
    {
      id:'d7', title:'友達からのメッセージ', type:'Pesan Singkat',
      paragraphs:[
        { jp:'ケンジさん、ごめん！今乗っている電車が事故のせいで止まってしまったんだ。待ち合わせの３時には間に合いそうにない。', reading:'けんじさん、ごめん！いま のっている でんしゃが じこの せいで とまってしまったんだ。まちあわせの さんじには まにあいそうにない。', id:'Kenji, maaf! Kereta yang sedang kunaiki berhenti gara-gara kecelakaan. Kelihatannya tidak akan sempat untuk janji jam 3.' },
        { jp:'たぶん３０分くらい遅れると思う。先にカフェに入って待っていてくれる？コーヒー代は私が払うよ！', reading:'たぶん さんじゅっぷんくらい おくれると おもう。さきに かふぇに はいって まっていてくれる？こーひーだいは わたしが はらうよ！', id:'Mungkin bakal telat sekitar 30 menit. Maukah kamu masuk ke kafe duluan dan menunggu? Kopinya aku yang bayar!' }
      ],
      questions:[
        { q:'どうして遅れそうですか。', opts:['寝坊したから','道に迷ったから','電車が事故で止まったから','傘を取りに戻ったから'], ans:2, exp:'Teks: "電車が事故のせいで止まってしまったんだ".' },
        { q:'ケンジさんに何をお願いしていますか。', opts:['今日は中止すること','先にカフェで待っていること','駅まで迎えに来ること','明日会うこと'], ans:1, exp:'Teks: "先にカフェに入って待っていてくれる？"' }
      ]
    },
    {
      id:'d8', title:'日本語の勉強法について', type:'Artikel Edukasi',
      paragraphs:[
        { jp:'JLPT N4に合格するためには、文法を覚えるだけではなく、実際に声に出して読む練習がとても役に立ちます。', reading:'じぇーえるぴーてぃー えぬよんに ごうかくするためには、ぶんぽうを おぼえるだけではなく、じっさいに こえに だして よむ れんしゅうが とても やくにたちます。', id:'Agar lulus JLPT N4, bukan hanya menghafal tata bahasa, tetapi latihan membaca bersuara secara langsung sangat bermanfaat.' },
        { jp:'最初は速く読めなくても、毎日１５分ずつ続ければ、３ヶ月後にはきっと長い文章も楽に読めるようになるはずです。', reading:'さいしょは はやく よめなくても、まいにち じゅうごふんずつ つづければ、さんかげつごには きっと ながい ぶんしょうも らくに よめるように なるはずです。', id:'Meski awalnya belum bisa membaca cepat, jika diteruskan 15 menit setiap hari, 3 bulan kemudian seharusnya kamu pasti menjadi bisa membaca teks panjang dengan mudah.' }
      ],
      questions:[
        { q:'N4合格のために、文法以外に何が役に立つと書いてありますか。', opts:['辞書を全部暗記すること','声に出して読む練習','徹夜して勉強すること','映画を字幕なしで見ること'], ans:1, exp:'Teks: "実際に声に出して読む練習がとても役に立ちます".' },
        { q:'毎日１５分ずつ続けるとどうなると書かれていますか。', opts:['１週間で完璧になる','３ヶ月後に長い文章も楽に読めるようになるはず','漢字を覚えなくてよくなる','聴解が免除される'], ans:1, exp:'Teks: "３ヶ月後にはきっと長い文章も楽に読めるようになるはずです".' }
      ]
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
