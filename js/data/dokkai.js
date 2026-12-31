(function (root) {
  'use strict';
  root.N5Data = root.N5Data || {};

  // 8 Bacaan Pendek Bergaya New JLPT N5 (Dokkai / 読解)
  root.N5Data.DOKKAI_DATA = [
    {
      id: 'd1',
      title: 'Pengumuman Jam Buka Perpustakaan',
      type: 'Pengumuman',
      level: 'N5 Dasar',
      paragraphs: [
        {
          jp: 'さくら図書館は火曜日から日曜日まで開いています。月曜日は休みです。',
          furi: 'さくら としょかん は かようび から にちようび まで あいています。げつようび は やすみ です。',
          id: 'Perpustakaan Sakura buka dari hari Selasa sampai Minggu. Hari Senin tutup/libur.'
        },
        {
          jp: '時間は午前九時から午後七時までです。一人五冊まで二週間本を借りることができます。',
          furi: 'じかん は ごぜん くじ から ごご しちじ まで です。ひとり ごさつ まで にしゅうかん ほん を かりる ことができます。',
          id: 'Jam buka dari pukul 09.00 pagi hingga 19.00 malam. Setiap orang bisa meminjam maksimal 5 buku selama 2 minggu.'
        }
      ],
      questions: [
        {
          q: 'さくら図書館の休みは何曜日ですか。',
          opts: ['日曜日', '月曜日', '火曜日', '土曜日'],
          ans: 1,
          exp: 'Di teks tertulis「月曜日は休みです」(Hari Senin libur).'
        },
        {
          q: '一人で何冊まで本を借りることができますか。',
          opts: ['二冊', '五冊', '七冊', '九冊'],
          ans: 1,
          exp: 'Tertulis「一人五冊まで」(maksimal 5 buku per orang).'
        }
      ]
    },
    {
      id: 'd2',
      title: 'Memo Ibu di Meja Makan',
      type: 'Memo Singkat',
      level: 'N5 Dasar',
      paragraphs: [
        {
          jp: 'けんじへ。お母さんは今スーパーへ買い物に行っています。五時ごろ帰ります。',
          furi: 'けんじ へ。おかあさん は いま スーパー へ かいもの に いっています。ごじ ごろ かえります。',
          id: 'Untuk Kenji. Ibu sekarang sedang pergi berbelanja ke supermarket. Akan pulang sekitar jam 5.'
        },
        {
          jp: '冷蔵庫の中にりんごとお茶がありますから、食べていいですよ。晩ご飯は六時半に食べましょう。',
          furi: 'れいぞうこ の なか に りんご と おちゃ が ありますから、たべていいですよ。ばんごはん は ろくじはん に たべましょう。',
          id: 'Di dalam kulkas ada apel dan teh hijau, boleh dimakan/diminum ya. Makan malamnya ayo jam 6.30.'
        }
      ],
      questions: [
        {
          q: 'お母さんは今どこにいますか。',
          opts: ['家', '学校', 'スーパー', '駅'],
          ans: 2,
          exp: 'Ibu menulis「今スーパーへ買い物に行っています」(sekarang pergi belanja ke supermarket).'
        },
        {
          q: '晩ご飯は何時に食べますか。',
          opts: ['五時', '五時半', '六時', '六時半'],
          ans: 3,
          exp: 'Tertulis「晩ご飯は六時半に食べましょう」(makan malam jam 6.30).'
        }
      ]
    },
    {
      id: 'd3',
      title: 'Email Rencana Akhir Pekan',
      type: 'Email',
      level: 'N5 Dasar',
      paragraphs: [
        {
          jp: 'アリさん、こんにちは。今週の土曜日に友達と京都へ行くつもりです。アリさんもいっしょに行きませんか。',
          furi: 'アリさん、こんにちは。こんしゅう の どようび に ともだち と きょうと へ いく つもりです。アリさん も いっしょに いきませんか。',
          id: 'Halo Ari-san. Sabtu minggu ini saya berencana pergi ke Kyoto bersama teman. Maukah Ari-san ikut bersama?'
        },
        {
          jp: '午前八時に駅の北口で会いましょう。電車で一時間ぐらいかかります。雨が降ったら、美術館へ行きます。',
          furi: 'ごぜん はちじ に えき の きたぐち で あいましょう。でんしゃ で いちじかん ぐらい かかります。あめ が ふったら、びじゅつかん へ いきます。',
          id: 'Ayo bertemu jam 8 pagi di pintu utara stasiun. Naik kereta memakan waktu sekitar 1 jam. Kalau turun hujan, kita pergi ke museum seni.'
        }
      ],
      questions: [
        {
          q: 'どこで会いますか。',
          opts: ['駅の南口', '駅の北口', '美術館の前', '京都駅'],
          ans: 1,
          exp: 'Tertulis「午前八時に駅の北口で会いましょう」(bertemu di pintu utara stasiun jam 8 pagi).'
        },
        {
          q: '雨が降ったら、どうしますか。',
          opts: ['家へ帰ります', '公園へ行きます', '美術館へ行きます', '日曜日に行きます'],
          ans: 2,
          exp: 'Tertulis「雨が降ったら、美術館へ行きます」(kalau hujan, pergi ke museum seni).'
        }
      ]
    },
    {
      id: 'd4',
      title: 'Keseharian Mahasiswa di Tokyo',
      type: 'Cerita Pendek',
      level: 'N5 Menengah',
      paragraphs: [
        {
          jp: '私は毎朝六時半に起きます。朝ごはんはいつもパンとコーヒーです。七時半にうちを出て、自転車で駅まで行きます。',
          furi: 'わたし は まいあさ ろくじはん に おきます。あさごはん は いつも パン と コーヒー です。しちじはん に うち を でて、じてんしゃ で えき まで いきます。',
          id: 'Setiap pagi saya bangun jam 6.30. Sarapan selalu roti dan kopi. Jam 7.30 keluar rumah dan naik sepeda sampai stasiun.'
        },
        {
          jp: '駅から大学まで電車で二十分かかります。授業は九時から始まります。放課後は図書館で二時間ぐらい勉強してから帰ります。',
          furi: 'えき から だいがく まで でんしゃ で にじゅっぷん かかります。じゅぎょう は くじ から はじまります。ほうかご は としょかん で にじかん ぐらい べんきょうしてから かえります。',
          id: 'Dari stasiun ke universitas butuh 20 menit naik kereta. Kuliah mulai jam 9. Setelah pulang kuliah, saya belajar di perpustakaan sekitar 2 jam lalu pulang.'
        }
      ],
      questions: [
        {
          q: 'この人はどうやって駅まで行きますか。',
          opts: ['歩いて行きます', 'バスで行きます', '自転車で行きます', '電車で行きます'],
          ans: 2,
          exp: 'Tertulis「自転車で駅まで行きます」(pergi ke stasiun naik sepeda).'
        },
        {
          q: '授業が終わったあと、何をしますか。',
          opts: ['すぐ帰ります', '図書館で勉強します', 'スーパーへ行きます', 'コーヒーを飲みます'],
          ans: 1,
          exp: 'Tertulis「図書館で二時間ぐらい勉強してから帰ります」(belajar di perpustakaan dulu baru pulang).'
        }
      ]
    },
    {
      id: 'd5',
      title: 'Menu & Diskon Kafe Midori',
      type: 'Iklan / Brosur',
      level: 'N5 Dasar',
      paragraphs: [
        {
          jp: 'みどりカフェへようこそ！コーヒーは三百円、紅茶は三百五十円、ケーキは四百円です。',
          furi: 'みどりカフェ へ ようこそ！コーヒー は さんびゃくえん、こうちゃ は さんびゃくごじゅうえん、ケーキ は よんひゃくえん です。',
          id: 'Selamat datang di Kafe Midori! Kopi 300 yen, teh hitam 350 yen, kue 400 yen.'
        },
        {
          jp: '午前十一時から午後二時まではランチセットがあります。サンドイッチとコーヒーで六百円です。とても安いですよ！',
          furi: 'ごぜん じゅういちじ から ごご にじ まで は ランチセット が あります。サンドイッチ と コーヒー で ろっぴゃくえん です。とても やすいですよ！',
          id: 'Dari jam 11.00 sampai 14.00 tersedia paket makan siang. Sandwich dan kopi 600 yen. Sangat murah lho!'
        }
      ],
      questions: [
        {
          q: 'ケーキとコーヒーを一つずつ買うと、いくらですか。',
          opts: ['六百円', '六百五十円', '七百円', '七百五十円'],
          ans: 2,
          exp: 'Kue (400 yen) + Kopi (300 yen) = 700 yen (七百円).'
        },
        {
          q: 'ランチセットは何時まで食べられますか。',
          opts: ['午前十一時', '午後一時', '午後二時', '午後三時'],
          ans: 2,
          exp: 'Tertulis「午前十一時から午後二時まではランチセットがあります」(sampai jam 2 siang).'
        }
      ]
    },
    {
      id: 'd6',
      title: 'Buku Harian Liburan ke Gunung Fuji',
      type: 'Buku Harian',
      level: 'N5 Menengah',
      paragraphs: [
        {
          jp: '先週の日曜日、家族と車で富士山を見に行きました。朝は少し寒かったですが、天気がとてもよかったです。',
          furi: 'せんしゅう の にちようび、かぞく と くるま で ふじさん を みにいきました。あさ は すこし さむかったですが、てんき が とても よかったです。',
          id: 'Hari Minggu minggu lalu, saya pergi melihat Gunung Fuji bersama keluarga naik mobil. Pagi agak dingin, tetapi cuacanya sangat bagus.'
        },
        {
          jp: '湖の近くで写真をたくさん撮ったり、おいしいうどんを食べたりしました。お土産に赤いお茶碗を買いました。とても楽しかったです。',
          furi: 'みずうみ の ちかく で しゃしん を たくさん とったり、おいしい うどん を たべたりしました。おみやげ に あかい おちゃわん を かいました。とても たのしかったです。',
          id: 'Di dekat danau kami mengambil banyak foto, makan udon yang enak, dan lain-lain. Untuk oleh-oleh saya membeli mangkuk nasi merah. Sangat menyenangkan.'
        }
      ],
      questions: [
        {
          q: 'どうやって富士山を見に行きましたか。',
          opts: ['電車で', 'バスで', '車で', '飛行機で'],
          ans: 2,
          exp: 'Tertulis「家族と車で富士山を見に行きました」(naik mobil bersama keluarga).'
        },
        {
          q: 'お土産に何を買いましたか。',
          opts: ['うどん', '写真', '赤いお茶碗', '白い帽子'],
          ans: 2,
          exp: 'Tertulis「お土産に赤いお茶碗を買いました」(membeli mangkuk merah untuk oleh-oleh).'
        }
      ]
    },
    {
      id: 'd7',
      title: 'Petunjuk Jalan ke Rumah Sakit',
      type: 'Petunjuk Arah',
      level: 'N5 Menengah',
      paragraphs: [
        {
          jp: '駅の東口を出て、この大きい道をまっすぐ五分ぐらい歩いてください。右側に銀行があります。',
          furi: 'えき の ひがしぐち を でて、この おおきい みち を まっすぐ ごふん ぐらい あるいてください。みぎがわ に ぎんこう が あります。',
          id: 'Keluar dari pintu timur stasiun, jalan lurus di jalan besar ini sekitar 5 menit. Di sebelah kanan ada bank.'
        },
        {
          jp: 'その銀行の角を左に曲がってください。少し歩くと、郵便局の隣に白い病院があります。',
          furi: 'その ぎんこう の かど を ひだり に まがってください。すこし あるくと、ゆうびんきょく の となり に しろい びょういん が あります。',
          id: 'Belok kiri di sudut bank itu. Jalan sedikit, di sebelah kantor pos ada rumah sakit berwarna putih.'
        }
      ],
      questions: [
        {
          q: '銀行の角をどちらに曲がりますか。',
          opts: ['右', '左', 'まっすぐ', '後ろ'],
          ans: 1,
          exp: 'Tertulis「その銀行の角を左に曲がってください」(belok kiri di sudut bank).'
        },
        {
          q: '病院はどこにありますか。',
          opts: ['駅の東口の前', '銀行の隣', '郵便局の隣', '公園の中'],
          ans: 2,
          exp: 'Tertulis「郵便局の隣に白い病院があります」(di sebelah kantor pos).'
        }
      ]
    },
    {
      id: 'd8',
      title: 'Jadwal Kelas Bahasa Jepang',
      type: 'Informasi Sekolah',
      level: 'N5 Menengah',
      paragraphs: [
        {
          jp: '日本語のクラスは毎週火曜日と木曜日の午後六時から八時までです。教室は二階の203号室です。',
          furi: 'にほんご の クラス は まいしゅう かようび と もくようび の ごご ろくじ から はちじ まで です。きょうしつ は にかい の 203ごうしつ です。',
          id: 'Kelas bahasa Jepang setiap minggu hari Selasa dan Kamis dari jam 6 sampai 8 malam. Ruang kelasnya di lantai 2 ruang 203.'
        },
        {
          jp: '来週の木曜日はテストがありますから、新しい教科書と鉛筆を忘れないでください。辞書は使ってはいけません。',
          furi: 'らいしゅう の もくようび は テスト が ありますから、あたらしい きょうかしょ と えんぴつ を わすれないでください。じしょ は つかってはいけません。',
          id: 'Kamis minggu depan ada ujian, jadi jangan lupa buku teks baru dan pensil. Dilarang menggunakan kamus.'
        }
      ],
      questions: [
        {
          q: '日本語のクラスは一週間に何回ありますか。',
          opts: ['一回', '二回', '三回', '五回'],
          ans: 1,
          exp: 'Ada setiap hari Selasa dan Kamis (火曜日と木曜日), jadi 2 kali seminggu (二回).'
        },
        {
          q: 'テストの日、使ってはいけないものは何ですか。',
          opts: ['鉛筆', '新しい教科書', '辞書', '消しゴム'],
          ans: 2,
          exp: 'Tertulis「辞書は使ってはいけません」(dilarang menggunakan kamus).'
        }
      ]
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
