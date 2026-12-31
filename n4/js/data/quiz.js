(function (root) {
  'use strict';
  root.N4Data = root.N4Data || {};

  // 64 Unique JLPT N4 Simulation Quiz Questions
  // 18 Mojigoi + 18 Bunpou + 12 Dokkai + 16 Choukai
  root.N4Data.QUIZ_DATA = [
    // --- MOJIGOI (18) ---
    { type:'mojigoi', q:'「出発」の正しい読み方はどれですか。', opts:['しゅっぱつ','しゅうはつ','でっぱつ','しゅつはつ'], ans:0, exp:'出発 dibaca しゅっぱつ (keberangkatan).' },
    { type:'mojigoi', q:'「到着」の正しい読み方はどれですか。', opts:['とうぎ','とうちゃく','どうちゃく','とうき'], ans:1, exp:'到着 dibaca とうちゃく (kedatangan).' },
    { type:'mojigoi', q:'「経験」の正しい読み方はどれですか。', opts:['けいけん','きょうけん','けいげん','きょけん'], ans:0, exp:'経験 dibaca けいけん (pengalaman).' },
    { type:'mojigoi', q:'「計画」の正しい読み方はどれですか。', opts:['けいがく','けいかく','きかく','けいが'], ans:1, exp:'計画 dibaca けいかく (rencana).' },
    { type:'mojigoi', q:'「説明」の正しい読み方はどれですか。', opts:['せつめい','せつあき','ぜつめい','せつみょう'], ans:0, exp:'説明 dibaca せつめい (penjelasan).' },
    { type:'mojigoi', q:'「習慣」の正しい読み方はどれですか。', opts:['しゅうかん','しゅかん','ならかん','しゅうがん'], ans:0, exp:'習慣 dibaca しゅうかん (kebiasaan).' },
    { type:'mojigoi', q:'「住所」の正しい読み方はどれですか。', opts:['じゅうしょ','すむしょ','じゅしょ','じゅうところ'], ans:0, exp:'住所 dibaca じゅうしょ (alamat).' },
    { type:'mojigoi', q:'「準備」の正しい読み方はどれですか。', opts:['じゅんび','しゅんび','じゅんぴ','じゅうび'], ans:0, exp:'準備 dibaca じゅんび (persiapan).' },
    { type:'mojigoi', q:'「復習」の正しい読み方はどれですか。', opts:['ふくしゅう','ふっしゅう','よしゅう','ふくしゅ'], ans:0, exp:'復習 dibaca ふくしゅう (mengulas pelajaran).' },
    { type:'mojigoi', q:'「遅刻」の正しい読み方はどれですか。', opts:['ちこく','おこく','じこく','ちごく'], ans:0, exp:'遅刻 dibaca ちこく (terlambat datang).' },
    { type:'mojigoi', q:'電車に傘を____しまいました。', opts:['わすれて','おぼえて','しらべて','きめて'], ans:0, exp:'忘れてしまいました = terlanjur lupa/meninggalkan.' },
    { type:'mojigoi', q:'次の駅で急行に____ください。', opts:['のりかえて','とりかえて','かたづけて','ひっこして'], ans:0, exp:'乗り換える (のりかえる) = transit / pindah kereta.' },
    { type:'mojigoi', q:'来週の旅行のために、ホテルを____おきました。', opts:['よやくして','えんりょして','はんたいして','しっぱいして'], ans:0, exp:'予約する (よやくする) = memesan / reservasi.' },
    { type:'mojigoi', q:'テストに合格して、とても____です。', opts:['うれしい','かなしい','さびしい','こわい'], ans:0, exp:'嬉しい (うれしい) = senang / gembira.' },
    { type:'mojigoi', q:'パソコンが____して、動かなくなりました。', opts:['こしょう','あんしん','しょうたい','あんない'], ans:0, exp:'故障する (こしょうする) = rusak (mesin/perangkat).' },
    { type:'mojigoi', q:'わからないことがあれば、何でも____してください。', opts:['そうだん','ちゅうし','そつぎょう','ゆしゅつ'], ans:0, exp:'相談する (そうだんする) = berkonsultasi.' },
    { type:'mojigoi', q:'「引っ越し」の意味はどれですか。', opts:['pindah rumah','pindah pekerjaan','pulang kampung','perjalanan dinas'], ans:0, exp:'引っ越し (ひっこし) berarti pindah rumah.' },
    { type:'mojigoi', q:'「遠慮する」の意味はどれですか。', opts:['sungkan / menahan diri','terburu-buru','berusaha keras','meminta maaf'], ans:0, exp:'遠慮する (えんりょする) berarti sungkan / segan.' },

    // --- BUNPOU (18) ---
    { type:'bunpou', q:'毎日練習したので、日本語が話せる____なりました。', opts:['ように','ために','ことに','そうに'], ans:0, exp:'V-potensial + ようになる menyatakan perubahan menjadi bisa.' },
    { type:'bunpou', q:'忘れない____、ノートにメモを書いておきます。', opts:['ように','ために','せいで','おかげで'], ans:0, exp:'V-ない + ように = supaya tidak ...' },
    { type:'bunpou', q:'先生____、JLPT N4に合格することができました。', opts:['のおかげで','のせいで','のわりに','のかわりに'], ans:0, exp:'～のおかげで = berkat ... (hasil positif).' },
    { type:'bunpou', q:'台風____、今日の飛行機は欠航になりました。', opts:['のせいで','のおかげで','のために','のように'], ans:0, exp:'～のせいで = gara-gara ... (hasil negatif).' },
    { type:'bunpou', q:'一生懸命勉強した____、試験に落ちてしまいました。', opts:['のに','ので','から','し'], ans:0, exp:'～のに = padahal ... (kontras disertai rasa kecewa).' },
    { type:'bunpou', q:'今にも雨が降り____です。傘を持って行きましょう。', opts:['そう','よう','らしい','はず'], ans:0, exp:'V-ますstem + そうだ menyatakan dugaan berdasarkan penglihatan.' },
    { type:'bunpou', q:'天気予報によると、明日は雪が降る____です。', opts:['そう','みたい','すぎ','やすい'], ans:0, exp:'Bentuk biasa + そうだ = kabarnya / katanya.' },
    { type:'bunpou', q:'この靴はとても軽くて、歩き____です。', opts:['やすい','すぎる','がる','ばかり'], ans:0, exp:'V-ますstem + やすい = mudah dipakai untuk ...' },
    { type:'bunpou', q:'弟に私のプリンを食べ____しまいました。', opts:['られて','させて','てみて','ておいて'], ans:0, exp:'Bentuk pasif (食べられて) + しまった = kue dimakan (merugikan).' },
    { type:'bunpou', q:'来月、大阪支店へ転勤する____なりました。', opts:['ことに','ように','そうに','はず'], ans:0, exp:'～ことになる = diputuskan (oleh perusahaan/pihak luar).' },
    { type:'bunpou', q:'健康のために、毎日歩く____しています。', opts:['ように','ことに','ために','ばかり'], ans:0, exp:'～ようにしている = berusaha menjaga kebiasaan rutin.' },
    { type:'bunpou', q:'テレビをつけた____、寝てしまいました。', opts:['まま','ながら','ばかり','ところ'], ans:0, exp:'V-た + まま = tetap dalam keadaan ...' },
    { type:'bunpou', q:'駅に着い____、すぐに連絡してください。', opts:['たら','なら','ば','と'], ans:0, exp:'V-たら cocok untuk urutan perintah setelah aksi selesai.' },
    { type:'bunpou', q:'社長はもうお帰りに____。', opts:['なりました','しました','いました','ありました'], ans:0, exp:'お + V-ますstem + になる adalah bentuk hormat (Sonkeigo).' },
    { type:'bunpou', q:'重いですね。私がお持ち____か。', opts:['しましょう','になりましょう','ください','でしょう'], ans:0, exp:'お + V-ますstem + する adalah bentuk merendah (Kenjougo).' },
    { type:'bunpou', q:'財布に５００円____ありません。', opts:['しか','だけ','ばかり','ほど'], ans:0, exp:'～しか + negatif = hanya ... saja (nuansa sedikit).' },
    { type:'bunpou', q:'明日パーティーに参加できる____教えてください。', opts:['かどうか','けれど','ので','ながら'], ans:0, exp:'～かどうか = apakah ... atau tidak.' },
    { type:'bunpou', q:'このレストランは安い____、美味しい____、人気があります。', opts:['し / し','たり / たり','なら / なら','ほど / ほど'], ans:0, exp:'～し、～し dipakai untuk mendaftar beberapa alasan sekaligus.' },

    // --- DOKKAI (12) ---
    { type:'dokkai', q:'「このドアは押すと開きます。」このドアはどうやって開けますか。', opts:['引く','押す','鍵を使う','自動で開く'], ans:1, exp:'押すと開きます = jika ditekan/didorong akan terbuka.' },
    { type:'dokkai', q:'「会議室では飲食禁止です。」会議室でしてはいけないことは何ですか。', opts:['話すこと','食べたり飲んだりすること','メモを書くこと','パソコンを使うこと'], ans:1, exp:'飲食禁止 = dilarang makan dan minum.' },
    { type:'dokkai', q:'「雨天の場合は中止します。」雨が降ったらどうなりますか。', opts:['室内で行う','時間を遅らせる','イベントは行われない','翌日に行う'], ans:2, exp:'中止 (ちゅうし) = dibatalkan.' },
    { type:'dokkai', q:'「この薬は食後に飲んでください。」いつ薬を飲みますか。', opts:['ご飯を食べる前','ご飯を食べた後','寝る前だけ','朝起きたすぐ'], ans:1, exp:'食後 (しょくご) = setelah makan.' },
    { type:'dokkai', q:'「レポートは金曜日の夕方５時までに提出してください。」正しいのはどれですか。', opts:['金曜日の夜６時に出してもいい','金曜日の夕方５時より前に出す','土曜日に出す','提出しなくてもいい'], ans:1, exp:'～までに = paling lambat sebelum batas waktu tersebut.' },
    { type:'dokkai', q:'「当店はキャッシュレス決済のみです。」現金で払うことができますか。', opts:['はい、できます','いいえ、できません','千円札だけ使えます','午前中だけ使えます'], ans:1, exp:'キャッシュレス決済のみ = hanya pembayaran non-tunai.' },
    { type:'dokkai', q:'「先月から毎日走っているおかげで、３キロ痩せました。」どうして痩せましたか。', opts:['病気になったから','毎日走っているから','ご飯を食べていないから','仕事が忙しいから'], ans:1, exp:'毎日走っているおかげで = berkat berlari setiap hari.' },
    { type:'dokkai', q:'「田中さんは今日休むらしいです。」話し手はどうしてそう言っていますか。', opts:['自分で決めたから','他の人から聞いたから','昨日見たから','嘘だから'], ans:1, exp:'～らしい digunakan saat menyampaikan informasi/dugaan dari luar.' },
    { type:'dokkai', q:'「靴を脱いでお上がりください。」何をしなければなりませんか。', opts:['靴を履いたまま入る','靴を脱いで中に入る','外で待つ','靴を洗う'], ans:1, exp:'靴を脱いで = melepas sepatu lalu masuk.' },
    { type:'dokkai', q:'「３歳以下のお子様は無料です。」２歳の子供はいくら払いますか。', opts:['半額','無料（０円）','大人と同じ','５００円'], ans:1, exp:'３歳以下は無料 = usia 3 tahun ke bawah gratis.' },
    { type:'dokkai', q:'「駅前に新しいパン屋ができたらしいよ。今度行ってみよう。」二人はどうしますか。', opts:['もう行った','今度行ってみるつもりだ','行かないことにした','パン屋で働く'], ans:1, exp:'今度行ってみよう = lain kali ayo coba pergi ke sana.' },
    { type:'dokkai', q:'「エアコンの調子が悪いので、修理をお願いしました。」エアコンはどうなっていますか。', opts:['新しく買った','調子が悪くて修理を頼んだ','とてもよく冷える','捨ててしまった'], ans:1, exp:'調子が悪い = kondisinya bermasalah/kurang baik.' },

    // --- CHOUKAI (16) ---
    { type:'choukai', audio:'明日のテストは午前９時から始まります。１０分前までに教室に入ってください。', q:'何時までに教室に入らなければなりませんか。', opts:['８時５０分','９時００分','９時１０分','８時３０分'], ans:0, exp:'10 menit sebelum jam 9:00 = 8:50.' },
    { type:'choukai', audio:'すみません、このシャツのMサイズはありますか。今着ているLは少し大きいんです。', q:'お客さんはどのサイズを探していますか。', opts:['Sサイズ','Mサイズ','Lサイズ','LLサイズ'], ans:1, exp:'Audio: "このシャツのMサイズはありますか".' },
    { type:'choukai', audio:'雨がたくさん降ってきたから、歩いて帰るのはやめて、タクシーに乗ろう。', q:'どうやって帰ることにしましたか。', opts:['歩いて帰る','バスに乗る','タクシーに乗る','電車で帰る'], ans:2, exp:'Audio: "タクシーに乗ろう" (naik taksi).' },
    { type:'choukai', audio:'佐藤さん、先ほどお電話がありましたよ。折り返しご連絡くださいとのことでした。', q:'佐藤さんはこれから何をしますか。', opts:['メールを送る','折り返し電話する','帰る','会議室へ行く'], ans:1, exp:'Audio: "折り返しご連絡ください" (tolong telepon balik).' },
    { type:'choukai', audio:'この美術館は月曜日が休みですが、祝日の場合は火曜日が休みになります。', q:'月曜日が祝日のとき、いつ休みになりますか。', opts:['日曜日','月曜日','火曜日','水曜日'], ans:2, exp:'Audio: "祝日の場合は火曜日が休みになります".' },
    { type:'choukai', audio:'荷物は昨日送ったので、明日の午前中には届くはずです。', q:'荷物はいつ届く予定ですか。', opts:['昨日','今日','明日の午前中','明日の夜'], ans:2, exp:'Audio: "明日の午前中には届くはずです".' },
    { type:'choukai', audio:'コーヒーと紅茶、どちらになさいますか。あ、冷たいお茶もありますよ。じゃあ、冷たいお茶をお願いします。', q:'注文した飲み物はどれですか。', opts:['ホットコーヒー','紅茶','冷たいお茶','水'], ans:2, exp:'Audio: "じゃあ、冷たいお茶をお願いします".' },
    { type:'choukai', audio:'次のバスは１５分後に出発します。乗り場は２番です。', q:'バスはどこから出発しますか。', opts:['１番乗り場','２番乗り場','３番乗り場','１５番乗り場'], ans:1, exp:'Audio: "乗り場は２番です".' },
    { type:'choukai', audio:'日本語の勉強を始めてから、もう２年になります。最近は漫画も読めるようになりました。', q:'話し手は最近何ができるようになりましたか。', opts:['小説を書くこと','漫画を読むこと','通訳をすること','漢字を千個書くこと'], ans:1, exp:'Audio: "最近は漫画も読めるようになりました".' },
    { type:'choukai', audio:'今日はとても寒いですね。暖房をつけましょうか。ええ、お願いします。', q:'これから何をしますか。', opts:['窓を開ける','冷房をつける','暖房をつける','電気を消す'], ans:2, exp:'Audio: "暖房をつけましょうか。ええ、お願いします。"' },
    { type:'choukai', audio:'お会計は全部で２４００円です。あ、学生証を見せると１０パーセント割引になりますよ。', q:'割引を受けるために何が必要ですか。', opts:['パスポート','学生証','保険証','免許証'], ans:1, exp:'Audio: "学生証を見せると１０パーセント割引になります".' },
    { type:'choukai', audio:'来週の日曜日にみんなでバーベキューをしますが、雨が降ったら中止にします。', q:'雨が降った場合、バーベキューはどうなりますか。', opts:['中止になる','部屋の中で行う','土曜日に行う','時間だけ変える'], ans:0, exp:'Audio: "雨が降ったら中止にします".' },
    { type:'choukai', audio:'すみません、ここで写真を撮ってもいいですか。申し訳ありませんが、館内は撮影禁止となっております。', q:'館内で写真を撮ることができますか。', opts:['はい、自由に撮れる','フラッシュなしなら撮れる','いいえ、禁止されている','お金を払えば撮れる'], ans:2, exp:'Audio: "館内は撮影禁止となっております".' },
    { type:'choukai', audio:'電車が混んでいるので、リュックは前に持ってください。', q:'乗客に何をお願いしていますか。', opts:['座ること','リュックを前に持つこと','次の駅で降りること','電話を切ること'], ans:1, exp:'Audio: "リュックは前に持ってください".' },
    { type:'choukai', audio:'風邪を引いたようなので、今日は早く寝ることにします。', q:'話し手は今日どうしますか。', opts:['病院へ行く','薬を買いに行く','早く寝る','残業する'], ans:2, exp:'Audio: "今日は早く寝ることにします".' },
    { type:'choukai', audio:'空港までは特急電車で４０分、バスだと１時間かかります。急いでいるから特急で行こう。', q:'どうして特急電車を選びましたか。', opts:['安いから','急いでいるから','景色が綺麗だから','バスが満席だから'], ans:1, exp:'Audio: "急いでいるから特急で行こう".' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
