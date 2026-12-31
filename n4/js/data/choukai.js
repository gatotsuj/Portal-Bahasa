(function (root) {
  'use strict';
  root.N4Data = root.N4Data || {};

  // 10 JLPT N4 Choukai (Listening) Dialogues
  root.N4Data.CHOUKAI_DATA = [
    {
      id:'c1', title:'会議の時間変更', level:'N4',
      lines:[
        { sp:'女', jp:'田中さん、明日の会議は１０時からでしたよね。', id:'Tanaka-san, rapat besok mulai jam 10 kan ya?' },
        { sp:'男', jp:'あ、さっき部長から連絡があって、午後２時に変わったんですよ。', id:'Oh, tadi ada kabar dari kepala departemen, berubah jadi jam 2 siang.' },
        { sp:'女', jp:'そうですか。教えてくれてありがとうございます。', id:'Oh begitu. Terima kasih sudah memberi tahu.' }
      ],
      question:{ q:'明日の会議は何時からになりましたか。', opts:['午前１０時','正午１２時','午後２時','午後４時'], ans:2, exp:'Pria: "午後２時に変わったんですよ" (berubah ke jam 2 siang).' }
    },
    {
      id:'c2', title:'病院の予約', level:'N4',
      lines:[
        { sp:'受付', jp:'さくら病院です。どうなさいましたか。', id:'Rumah Sakit Sakura. Ada yang bisa dibantu?' },
        { sp:'男', jp:'すみません、歯が痛いので予約を取りたいんですが。', id:'Permisi, gigi saya sakit jadi saya ingin membuat janji.' },
        { sp:'受付', jp:'では、明日の午後３時半はいかがでしょうか。保険証をお持ちくださいね。', id:'Kalau begitu, bagaimana besok jam 3:30 sore? Harap bawa kartu asuransi ya.' }
      ],
      question:{ q:'男の人は明日、何を持って行かなければなりませんか。', opts:['パスポート','保険証','写真','領収書'], ans:1, exp:'Resepsionis: "保険証をお持ちくださいね" (harap bawa kartu asuransi).' }
    },
    {
      id:'c3', title:'引っ越しの手伝い', level:'N4',
      lines:[
        { sp:'男', jp:'今度の日曜日に引っ越しをするんだけど、手伝ってもらえる？', id:'Hari Minggu ini aku pindahan, bisa bantu tidak?' },
        { sp:'女', jp:'午前中はアルバイトがあるけど、午後１時からなら大丈夫だよ。', id:'Pagi aku ada kerja paruh waktu, tapi kalau mulai jam 1 siang bisa kok.' },
        { sp:'男', jp:'ありがとう！すごく助かるよ。', id:'Terima kasih! Sangat terbantu.' }
      ],
      question:{ q:'女の人は何時から手伝うことができますか。', opts:['午前９時','午前１１時','午後１時','手伝えない'], ans:2, exp:'Wanita: "午後１時からなら大丈夫だよ" (mulai jam 1 siang bisa).' }
    },
    {
      id:'c4', title:'レストランでの注文', level:'N4',
      lines:[
        { sp:'店員', jp:'ご注文はお決まりでしょうか。', id:'Apakah pesanan Anda sudah ditentukan?' },
        { sp:'女', jp:'天ぷら定食を一つお願いします。それから、ご飯は少なめにしていただけますか。', id:'Satu paket tempura. Lalu, bisakah nasinya dibuat lebih sedikit?' },
        { sp:'店員', jp:'かしこまりました。天ぷら定食、ご飯少なめですね。', id:'Baik, paket tempura dengan nasi sedikit ya.' }
      ],
      question:{ q:'女の人は店員に何をお願いしましたか。', opts:['お水をもう一杯','ご飯を少なめにすること','天ぷらを別にすること','すぐにお会計すること'], ans:1, exp:'Wanita: "ご飯は少なめにしていただけますか" (minta nasi sedikit).' }
    },
    {
      id:'c5', title:'天気予報と洗濯', level:'N4',
      lines:[
        { sp:'女', jp:'今日はよく晴れているから、外に洗濯物を干しておこうかな。', id:'Hari ini cerah sekali, jemur cucian di luar dulu kali ya.' },
        { sp:'男', jp:'天気予報によると、夕方から急に雨が降るらしいよ。部屋の中に干したほうがいいんじゃない？', id:'Menurut prakiraan cuaca, kabarnya mulai sore hujan turun mendadak. Lebih baik jemur di dalam ruangan, kan?' },
        { sp:'女', jp:'本当？じゃあ、部屋に干すことにする。', id:'Benarkah? Kalau begitu aku jemur di kamar saja.' }
      ],
      question:{ q:'女の人はどこに洗濯物を干しますか。', opts:['庭','ベランダ','部屋の中','コインランドリー'], ans:2, exp:'Wanita: "じゃあ、部屋に干すことにする" (memutuskan jemur di dalam kamar).' }
    },
    {
      id:'c6', title:'駅での乗り換え案内', level:'N4',
      lines:[
        { sp:'男', jp:'すみません、空港へ行くには、この電車に乗ればいいですか。', id:'Permisi, untuk ke bandara, apakah naik kereta ini?' },
        { sp:'駅員', jp:'これは普通電車ですから、次の駅で急行に乗り換えたほうが早いですよ。', id:'Ini kereta biasa, jadi lebih cepat kalau transit ke kereta ekspres di stasiun berikutnya.' },
        { sp:'男', jp:'分かりました。次の駅ですね。ありがとうございます。', id:'Mengerti. Stasiun berikutnya ya. Terima kasih.' }
      ],
      question:{ q:'男の人は次の駅で何をしますか。', opts:['切符を買い直す','急行に乗り換える','バスに乗る','改札を出る'], ans:1, exp:'Petugas: "次の駅で急行に乗り換えたほうが早いですよ" (transit ke ekspres).' }
    },
    {
      id:'c7', title:'忘れ物の問い合わせ', level:'N4',
      lines:[
        { sp:'女', jp:'すみません、さっき教室に青い傘を忘れてしまったんですが。', id:'Permisi, tadi saya terlanjur meninggalkan payung biru di kelas.' },
        { sp:'係員', jp:'ちょっと待ってくださいね。あ、黒い傘はありますが、青い傘はまだ届いていませんね。', id:'Tunggu sebentar ya. Oh, payung hitam ada, tapi payung biru belum sampai ke sini.' },
        { sp:'女', jp:'そうですか。もう一度教室を探してみます。', id:'Begitu ya. Saya akan coba cari lagi di kelas.' }
      ],
      question:{ q:'女の人はこれからどうしますか。', opts:['黒い傘をもらう','新しい傘を買う','もう一度教室を探す','警察へ行く'], ans:2, exp:'Wanita: "もう一度教室を探してみます" (mencari lagi di kelas).' }
    },
    {
      id:'c8', title:'プレゼント選び', level:'N4',
      lines:[
        { sp:'男', jp:'母の誕生日に何を贈ろうか迷っているんだ。', id:'Aku bingung mau kasih hadiah apa untuk ulang tahun ibu.' },
        { sp:'女', jp:'お母さん、お茶が好きだって言っていたよね。綺麗な茶碗はどう？', id:'Ibumu dulu bilang suka teh kan ya. Bagaimana kalau mangkuk teh yang cantik?' },
        { sp:'男', jp:'いいね！デパートで探してみるよ。', id:'Bagus juga! Aku akan coba cari di department store.' }
      ],
      question:{ q:'男の人はお母さんに何を買うつもりですか。', opts:['花束','茶碗','マフラー','お菓子'], ans:1, exp:'Pria menyetujui saran "綺麗な茶碗" (mangkuk teh cantik).' }
    },
    {
      id:'c9', title:'図書館での貸出', level:'N4',
      lines:[
        { sp:'男', jp:'この３冊を借りたいんですが、いつまでに返せばいいですか。', id:'Saya mau meminjam 3 buku ini, paling lambat kapan harus dikembalikan?' },
        { sp:'司書', jp:'２週間以内にお願いします。もし読み終わらなかったら、インターネットで延長することもできますよ。', id:'Dalam 2 minggu ya. Kalau belum selesai dibaca, bisa diperpanjang lewat internet juga.' },
        { sp:'男', jp:'便利ですね。分かりました。', id:'Praktis ya. Baik, mengerti.' }
      ],
      question:{ q:'本を延長したいとき、どうすればいいですか。', opts:['もう一度図書館へ来る','インターネットで延長する','延長はできない','電話だけ可能'], ans:1, exp:'Pustakawan: "インターネットで延長することもできますよ".' }
    },
    {
      id:'c10', title:'日本語の勉強方法', level:'N4',
      lines:[
        { sp:'女', jp:'アリさん、漢字がとても上手になりましたね。どうやって勉強しているんですか。', id:'Ali-san, Kanjimu jadi mahir sekali ya. Bagaimana cara belajarnya?' },
        { sp:'男', jp:'毎日寝る前に、アプリで１０個ずつ復習するようにしているんです。', id:'Setiap hari sebelum tidur, saya berusaha mengulas 10 kanji lewat aplikasi.' },
        { sp:'女', jp:'毎日続けることが大切なんですね。私もやってみます！', id:'Terus-menerus setiap hari itu penting ya. Saya juga mau coba!' }
      ],
      question:{ q:'アリさんはいつ漢字を復習していますか。', opts:['朝起きたとき','昼休みに','電車の中で','毎日寝る前に'], ans:3, exp:'Ali: "毎日寝る前に、アプリで１０個ずつ復習するようにしているんです".' }
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
