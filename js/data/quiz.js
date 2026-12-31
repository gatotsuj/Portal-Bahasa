(function (root) {
  'use strict';
  root.N5Data = root.N5Data || {};

  // 64 Soal Simulasi New JLPT N5 (22 Moji-Goi, 22 Bunpou, 10 Dokkai, 10 Choukai)
  root.N5Data.QUIZ_DATA = [
    // --- MOJI-GOI (22 Soal) ---
    { id:'q1', type:'mojigoi', q:'Cara baca Kanji: 毎日「学校」へ行きます。', opts:['がっこう','がくこう','かっこう','がこ'], ans:0, exp:'学校 dibaca がっこう (gakkou) = sekolah.' },
    { id:'q2', type:'mojigoi', q:'Cara baca Kanji: 今日は「天気」がいいですね。', opts:['でんき','てんき','げんき','けんき'], ans:1, exp:'天気 dibaca てんき (tenki) = cuaca.' },
    { id:'q3', type:'mojigoi', q:'Cara baca Kanji: 「千円」を貸してください。', opts:['ひゃくえん','まんえん','せんえん','じゅうえん'], ans:2, exp:'千 (sen) + 円 (en) = せんえん (1.000 yen).' },
    { id:'q4', type:'mojigoi', q:'Cara baca Kanji: 「水曜日」にテストがあります。', opts:['かようび','もくようび','きんようび','すいようび'], ans:3, exp:'水曜日 dibaca すいようび (suiyoubi) = hari Rabu.' },
    { id:'q5', type:'mojigoi', q:'Cara baca Kanji: 「友達」と映画を見ました。', opts:['ともだち','とだち','ゆうだち','どもだち'], ans:0, exp:'友達 dibaca ともだち (tomodachi) = teman.' },
    { id:'q6', type:'mojigoi', q:'Pilih Kanji yang tepat untuk「たべます」:', opts:['飲みます','食べます','見ます','聞きます'], ans:1, exp:'食べます = makan.' },
    { id:'q7', type:'mojigoi', q:'Pilih Kanji yang tepat untuk「よみます」:', opts:['書きます','話します','読みます','買います'], ans:2, exp:'読みます = membaca.' },
    { id:'q8', type:'mojigoi', q:'Arti dari kata「図書館 (としょかん)」adalah...', opts:['Rumah sakit','Stasiun','Bank','Perpustakaan'], ans:3, exp:'図書館 = perpustakaan.' },
    { id:'q9', type:'mojigoi', q:'Lawan kata dari「新しい (あたらしい)」adalah...', opts:['古い (ふるい)','安い (やすい)','高い (たかい)','小さい (ちいさい)'], ans:0, exp:'新しい (baru) >< 古い (lama/tua untuk benda).' },
    { id:'q10', type:'mojigoi', q:'Lawan kata dari「高い (たかい / mahal)」adalah...', opts:['重い','安い','近い','長い'], ans:1, exp:'安い (murah) adalah lawan kata 高い (mahal).' },
    { id:'q11', type:'mojigoi', q:'Lengkapi kalimat: 毎朝、六時に（　　）。', opts:['寝ます','帰ります','起きます','飲みます'], ans:2, exp:'毎朝 (setiap pagi) jam 6 → 起きます (bangun tidur).' },
    { id:'q12', type:'mojigoi', q:'Lengkapi kalimat: 雨が降っていますから、（　　）を持って行きます。', opts:['くつ','ぼうし','かばん','かさ'], ans:3, exp:'かさ (傘) = payung.' },
    { id:'q13', type:'mojigoi', q:'Cara baca Kanji: 「午前」九時に会いましょう。', opts:['ごぜん','ごご','ごまえ','ごあと'], ans:0, exp:'午前 = ごぜん (pagi/AM).' },
    { id:'q14', type:'mojigoi', q:'Cara baca Kanji: 「手紙」を書きました。', opts:['てかみ','てがみ','しゅがみ','てじ'], ans:1, exp:'手紙 = てがみ (surat).' },
    { id:'q15', type:'mojigoi', q:'Arti dari「静か (しずか)」adalah...', opts:['Ramai','Kotor','Tenang / Sepi','Sibuk'], ans:2, exp:'静か = tenang/sepi.' },
    { id:'q16', type:'mojigoi', q:'Cara baca Kanji: 「電車」で会社へ行きます。', opts:['てんしゃ','でんしゃ','でんくるま','ちかてつ'], ans:1, exp:'電車 dibaca でんしゃ (kereta listrik).' },
    { id:'q17', type:'mojigoi', q:'Cara baca Kanji: 駅の「東口」で会いましょう。', opts:['にしぐち','きたぐち','ひがしぐち','みなみぐち'], ans:2, exp:'東口 = ひがしぐち (pintu timur).' },
    { id:'q18', type:'mojigoi', q:'Cara baca Kanji: 「新聞」を読みます。', opts:['しんぶん','しんもん','あたらぶん','にいぶん'], ans:0, exp:'新聞 = しんぶん (koran).' },
    { id:'q19', type:'mojigoi', q:'Lengkapi kalimat: 暑いので、窓を（　　）ください。', opts:['閉めて','消して','開けて','降りて'], ans:2, exp:'Karena panas, tolong buka (開けて) jendela.' },
    { id:'q20', type:'mojigoi', q:'Lengkapi kalimat: 部屋が暗いですから、電気を（　　）。', opts:['消します','つけます','閉めます','脱ぎます'], ans:1, exp:'Kamar gelap → nyalakan lampu (電気をつけます).' },
    { id:'q21', type:'mojigoi', q:'Arti dari「郵便局 (ゆうびんきょく)」adalah...', opts:['Bank','Kantor pos','Kantor polisi','Bandara'], ans:1, exp:'郵便局 = kantor pos.' },
    { id:'q22', type:'mojigoi', q:'Cara baca Kanji: 昨日は「半分」食べました。', opts:['はんふん','はんぶん','ほんぶん','ぱんぶん'], ans:1, exp:'半分 dibaca はんぶん (setengah).' },

    // --- BUNPOU (22 Soal) ---
    { id:'q23', type:'bunpou', q:'私は毎日バス（　　）会社へ行きます。', opts:['に','で','を','が'], ans:1, exp:'Partikel で menyatakan alat transportasi (naik bus).' },
    { id:'q24', type:'bunpou', q:'図書館（　　）日本語を勉強しました。', opts:['へ','に','で','を'], ans:2, exp:'Partikel で menandai tempat aktivitas berlangsung.' },
    { id:'q25', type:'bunpou', q:'明日、七時（　　）起きます。', opts:['に','で','を','は'], ans:0, exp:'Partikel に menandai waktu spesifik (jam 7).' },
    { id:'q26', type:'bunpou', q:'私はコーヒー（　　）好きです。', opts:['を','に','で','が'], ans:3, exp:'好き (suka) selalu memakai partikel が.' },
    { id:'q27', type:'bunpou', q:'すみません、ここに座って（　　）いいですか。', opts:['は','も','が','を'], ans:1, exp:'Pola izin: ～てもいいですか.' },
    { id:'q28', type:'bunpou', q:'ここで写真を（　　）はいけません。', opts:['撮る','撮って','撮った','撮らない'], ans:1, exp:'Pola larangan: [Bentuk-て] + はいけません.' },
    { id:'q29', type:'bunpou', q:'寝る（　　）、歯を磨きます。', opts:['あとで','まえに','ながら','から'], ans:1, exp:'[V-kamus] + まえに = sebelum tidur, gosok gigi.' },
    { id:'q30', type:'bunpou', q:'私はすしを食べたこと（　　）あります。', opts:['を','に','が','は'], ans:2, exp:'Pola pengalaman: ～たことがあります.' },
    { id:'q31', type:'bunpou', q:'熱がありますから、早く寝た（　　）いいです。', opts:['ほうが','ことが','つもりが','まえに'], ans:0, exp:'Pola saran: [V-た] + ほうがいいです.' },
    { id:'q32', type:'bunpou', q:'バス（　　）電車のほうが速いです。', opts:['から','まで','より','ほど'], ans:2, exp:'Perbandingan: A より B のほうが.' },
    { id:'q33', type:'bunpou', q:'日曜日、映画を見（　　）買い物し（　　）します。', opts:['て / て','たり / たり','ながら / ながら','から / から'], ans:1, exp:'Pola contoh beberapa kegiatan: ～たり～たりします.' },
    { id:'q34', type:'bunpou', q:'日本語を話すこと（　　）できます。', opts:['を','に','で','が'], ans:3, exp:'Pola kemampuan: [V-kamus] + ことができます.' },
    { id:'q35', type:'bunpou', q:'頭が痛いです（　　）、今日は休みます。', opts:['から','けど','より','まで'], ans:0, exp:'から menyatakan alasan/sebab.' },
    { id:'q36', type:'bunpou', q:'ここに名前を（　　）ください。', opts:['書く','書いて','書いた','書かない'], ans:1, exp:'Permintaan sopan: [Bentuk-て] + ください → 書いてください.' },
    { id:'q37', type:'bunpou', q:'私は日本へ（　　）たいです。', opts:['行く','行って','行き','行った'], ans:2, exp:'～たい menempel pada V-stem (行きます → 行き + たい).' },
    { id:'q38', type:'bunpou', q:'公園に子ども（　　）います。', opts:['を','で','が','へ'], ans:2, exp:'Keberadaan memakai partikel が (子どもがいます).' },
    { id:'q39', type:'bunpou', q:'音楽を（　　）ながら、勉強します。', opts:['聞く','聞き','聞いて','聞いた'], ans:1, exp:'～ながら menempel pada V-stem (聞きます → 聞きながら).' },
    { id:'q40', type:'bunpou', q:'手を洗って（　　）、ご飯を食べます。', opts:['まえに','から','ながら','より'], ans:1, exp:'～てから berarti "setelah melakukan V1, lalu V2".' },
    { id:'q41', type:'bunpou', q:'だんだん暖かく（　　）。', opts:['しました','なりました','ありました','いました'], ans:1, exp:'Perubahan keadaan: [KS-い → く] + なります (menjadi hangat).' },
    { id:'q42', type:'bunpou', q:'スポーツの中でサッカーが（　　）好きです。', opts:['とても','いちばん','もっと','あまり'], ans:1, exp:'Superlatif: ～の中で ... が一番 (paling).' },
    { id:'q43', type:'bunpou', q:'もう宿題をしましたか。— いいえ、まだ（　　）。', opts:['しません','しませんでした','していません','します'], ans:2, exp:'Jawaban negatif untuk もう～ましたか adalah まだ～ていません (belum).' },
    { id:'q44', type:'bunpou', q:'明日は雨が（　　）と思います。', opts:['降ります','降る','降って','降り'], ans:1, exp:'Sebelum と思います memakai bentuk biasa (Futsuukei) → 降る.' },

    // --- DOKKAI MINI (10 Soal) ---
    { id:'q45', type:'dokkai', passage:'この店は毎日午前十時から午後八時まで開いています。水曜日は休みです。', q:'この店の休みは何曜日ですか。', opts:['月曜日','火曜日','水曜日','日曜日'], ans:2, exp:'Tertulis「水曜日は休みです」(hari Rabu libur).' },
    { id:'q46', type:'dokkai', passage:'田中さんは毎朝七時に起きて、コーヒーを飲みます。でも、朝ごはんは食べません。', q:'田中さんは朝、何をしますか。', opts:['パンを食べます','コーヒーだけ飲みます','お茶を飲みます','六時に起きます'], ans:1, exp:'Tanaka minum kopi (コーヒーを飲みます) dan tidak sarapan.' },
    { id:'q47', type:'dokkai', passage:'明日のパーティーは午後六時からです。飲み物はありますから、食べ物を少し持って来てください。', q:'パーティーに何を持って行きますか。', opts:['飲み物','食べ物','お金','花'], ans:1, exp:'Tertulis「食べ物を少し持って来てください」(bawa sedikit makanan).' },
    { id:'q48', type:'dokkai', passage:'私のうちから駅まで歩いて十分です。自転車なら三分ぐらいで行けます。', q:'自転車で駅までどのくらいかかりますか。', opts:['三分ぐらい','五分ぐらい','十分ぐらい','十五分ぐらい'], ans:0, exp:'Tertulis「自転車なら三分ぐらい」(kalau naik sepeda sekitar 3 menit).' },
    { id:'q49', type:'dokkai', passage:'リンさんは中国語と英語ができます。今、学校で日本語も勉強しています。', q:'リンさんが今勉強している言葉は何ですか。', opts:['中国語','英語','日本語','韓国語'], ans:2, exp:'Tertulis「今、学校で日本語も勉強しています」.' },
    { id:'q50', type:'dokkai', passage:'机の上に本が三冊とノートが二冊あります。ペンはかばんの中です。', q:'机の上にないものはどれですか。', opts:['本','ノート','ペン','全部ある'], ans:2, exp:'Pulpen ada di dalam tas (ペンはかばんの中です), bukan di atas meja.' },
    { id:'q51', type:'dokkai', passage:'来週の月曜日、山田先生は東京へ出張しますから、日本語のクラスはありません。', q:'来週の月曜日、日本語のクラスはありますか。', opts:['はい、あります','いいえ、ありません','午後だけあります','東京であります'], ans:1, exp:'Tertulis「日本語のクラスはありません」(tidak ada kelas).' },
    { id:'q52', type:'dokkai', passage:'夏休みは海へ行ったり、山に登ったりしたいです。でも、お金があまりありません。', q:'この人は夏休みに何をしたいですか。', opts:['海や山へ行きたい','アルバイトをしたい','家にいたい','映画を見たい'], ans:0, exp:'Tertulis「海へ行ったり、山に登ったりしたいです」.' },
    { id:'q53', type:'dokkai', passage:'この薬は朝と夜、ご飯を食べたあとで二錠ずつ飲んでください。昼は飲まなくてもいいです。', q:'薬は一日に何回飲みますか。', opts:['一回','二回','三回','四回'], ans:1, exp:'Hanya pagi dan malam (朝と夜), siang tidak perlu → 2 kali sehari.' },
    { id:'q54', type:'dokkai', passage:'デパートの五階にレストランがあります。本屋は三階で、靴の売り場は一階です。', q:'本屋は何階にありますか。', opts:['一階','三階','五階','地下一階'], ans:1, exp:'Tertulis「本屋は三階」(toko buku di lantai 3).' },

    // --- CHOUKAI AUDIO (10 Soal) ---
    { id:'q55', type:'choukai', audioText:'すみません、今の時間は午前十時十五分です。', q:'Sekarang jam berapa menurut audio?', opts:['10:05','10:15','10:50','11:15'], ans:1, exp:'Audio menyebutkan 午前十時十五分 (10:15 AM).' },
    { id:'q56', type:'choukai', audioText:'私は毎日、電車で大学へ行きます。バスは使いません。', q:'Naik apa pembicara pergi ke universitas?', opts:['Bus','Sepeda','Kereta','Jalan kaki'], ans:2, exp:'Audio menyebutkan 電車で大学へ行きます (naik kereta).' },
    { id:'q57', type:'choukai', audioText:'りんごを二つと、みかんを三つください。', q:'Apa yang dibeli pembicara?', opts:['2 apel dan 3 jeruk','3 apel dan 2 jeruk','2 apel saja','5 jeruk'], ans:0, exp:'りんごを二つ (2 apel) + みかんを三つ (3 jeruk).' },
    { id:'q58', type:'choukai', audioText:'明日は雨が降りますから、傘を忘れないでください。', q:'Apa yang diingatkan dalam audio?', opts:['Jangan lupa topi','Jangan lupa payung','Jangan lupa kamus','Jangan lupa dompet'], ans:1, exp:'傘を忘れないでください = jangan lupa payung.' },
    { id:'q59', type:'choukai', audioText:'図書館は月曜日が休みです。火曜日から日曜日まで開いています。', q:'Hari apa perpustakaan tutup?', opts:['Minggu','Senin','Selasa','Sabtu'], ans:1, exp:'月曜日が休みです = hari Senin libur.' },
    { id:'q60', type:'choukai', audioText:'私は猫が好きですが、犬はあまり好きじゃありません。', q:'Hewan apa yang disukai pembicara?', opts:['Anjing','Kucing','Burung','Ikan'], ans:1, exp:'猫が好きです = suka kucing.' },
    { id:'q61', type:'choukai', audioText:'次の交差点を左に曲がると、右側に銀行があります。', q:'Ke arah mana harus berbelok di persimpangan?', opts:['Kanan','Kiri','Lurus','Putar balik'], ans:1, exp:'次の交差点を左に曲がる = belok kiri di persimpangan berikutnya.' },
    { id:'q62', type:'choukai', audioText:'昨日の夜、友達とレストランでラーメンを食べました。', q:'Makan apa pembicara tadi malam?', opts:['Sushi','Udon','Ramen','Kari'], ans:2, exp:'ラーメンを食べました = makan ramen.' },
    { id:'q63', type:'choukai', audioText:'会議は午後三時から四時半までです。', q:'Kapan rapat berakhir?', opts:['15:00','16:00','16:30','17:00'], ans:2, exp:'四時半まで = sampai jam 16:30.' },
    { id:'q64', type:'choukai', audioText:'このカメラは三万円です。あのカメラは二万五千円です。', q:'Berapa harga kamera yang itu (あのカメラ)?', opts:['20.000 yen','25.000 yen','30.000 yen','35.000 yen'], ans:1, exp:'あのカメラは二万五千円です (25.000 yen).' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
