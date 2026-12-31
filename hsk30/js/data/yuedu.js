(function (root) {
  'use strict';
  root.HSKData = root.HSKData || {};

  // 8 Bacaan Pendek (Yuedu / 阅读) New HSK 3.0 Band 1
  root.HSKData.YUEDU_DATA = [
    {
      id: 'y1',
      title: 'Perkenalan Mahasiswa Baru',
      type: 'Perkenalan',
      paragraphs: [
        { zh: '大家好！我叫阿里，今年二十岁，是印度尼西亚人。现在我在北京的一所大学学习汉语。', pin: 'Dà jiā hǎo! Wǒ jiào Ā lǐ, jīn nián èr shí suì, shì Yìn dù ní xī yà rén. Xiàn zài wǒ zài Běi jīng de yī suǒ dà xué xué xí hàn yǔ.', id: 'Halo semuanya! Nama saya Ari, tahun ini 20 tahun, orang Indonesia. Sekarang saya belajar Mandarin di sebuah universitas di Beijing.' },
        { zh: '我每天早上八点上课，下午在图书馆看书、写汉字。我有很多中国朋友，他们都非常热情。', pin: 'Wǒ měi tiān zǎo shang bā diǎn shàng kè, xià wǔ zài tú shū guǎn kàn shū, xiě hàn zì. Wǒ yǒu hěn duō Zhōng guó péng you, tā men dōu fēi cháng rè qíng.', id: 'Setiap pagi saya masuk kelas jam 8, sore membaca buku dan menulis Hanzi di perpustakaan. Saya punya banyak teman Tiongkok, mereka semua sangat ramah.' }
      ],
      questions: [
        { q: '阿里现在在哪儿学习汉语？', opts: ['上海', '北京', '雅加达', '医院'], ans: 1, exp: 'Tertulis「现在我在北京的一所大学学习汉语」(di Beijing).' },
        { q: '下午阿里在哪儿看书？', opts: ['公园', '商店', '图书馆', '饭店'], ans: 2, exp: 'Tertulis「下午在图书馆看书」(di perpustakaan).' }
      ]
    },
    {
      id: 'y2',
      title: 'Jadwal Toko Buku Xinhua',
      type: 'Pengumuman',
      paragraphs: [
        { zh: '新华书店每天上午九点开门，晚上九点关门。星期一到星期天都营业，没有休息日。', pin: 'Xīn huá shū diàn měi tiān shàng wǔ jiǔ diǎn kāi mén, wǎn shang jiǔ diǎn guān mén. Xīng qī yī dào xīng qī tiān dōu yíng yè, méi yǒu xiū xi rì.', id: 'Toko Buku Xinhua buka setiap hari pukul 9 pagi sampai 9 malam. Senin sampai Minggu semua buka, tidak ada hari libur.' },
        { zh: '二楼卖汉语词典和HSK课本，学生买书可以打九折。欢迎大家光临！', pin: 'Èr lóu mài hàn yǔ cí diǎn hé HSK kè běn, xué sheng mǎi shū kě yǐ dǎ jiǔ zhé. Huān yíng dà jiā guāng lín!', id: 'Lantai 2 menjual kamus Mandarin dan buku teks HSK, pelajar beli buku dapat diskon 10% (打九折). Selamat datang!' }
      ],
      questions: [
        { q: '新华书店晚上几点关门？', opts: ['七点', '八点', '九点', '十点'], ans: 2, exp: 'Tertulis「晚上九点关门」(tutup pukul 9 malam).' },
        { q: 'HSK课本在几楼卖？', opts: ['一楼', '二楼', '三楼', '四楼'], ans: 1, exp: 'Tertulis「二楼卖汉语词典和HSK课本」(di lantai 2).' }
      ]
    },
    {
      id: 'y3',
      title: 'Rencana Akhir Pekan Bersama Teman',
      type: 'Pesan WeChat',
      paragraphs: [
        { zh: '大卫，这个星期六天气很好，不冷也不热。我想跟你一起去公园拍照，然后去旁边的饭店吃牛肉面。', pin: 'Dà wèi, zhè ge xīng qī liù tiān qì hěn hǎo, bù lěng yě bù rè. Wǒ xiǎng gēn nǐ yī qǐ qù gōng yuán pāi zhào, rán hòu qù páng biān de fàn diàn chī niú ròu miàn.', id: 'David, Sabtu ini cuacanya bagus, tidak dingin dan tidak panas. Saya ingin pergi memotret ke taman bersamamu, lalu makan mi sapi di restoran sebelah.' },
        { zh: '我们上午九点半在地铁站B出口见面，好吗？如果你有时间，请回复我！', pin: 'Wǒ men shàng wǔ jiǔ diǎn bàn zài dì tiě zhàn B chū kǒu jiàn miàn, hǎo ma? Rú guǒ nǐ yǒu shí jiān, qǐng huí fù wǒ!', id: 'Kita bertemu jam 9.30 pagi di pintu keluar B stasiun MRT, oke? Kalau kamu ada waktu, tolong balas ya!' }
      ],
      questions: [
        { q: '他们打算中午吃什么？', opts: ['米饭', '苹果', '牛肉面', '饺子'], ans: 2, exp: 'Tertulis「去旁边的饭店吃牛肉面」(makan mi daging sapi).' },
        { q: '他们约定几点见面？', opts: ['八点半', '九点', '九点半', '十点'], ans: 2, exp: 'Tertulis「上午九点半在地铁站B出口见面」(jam 9.30 pagi).' }
      ]
    },
    {
      id: 'y4',
      title: 'Keluarga Kecil Guru Wang',
      type: 'Cerita Pendek',
      paragraphs: [
        { zh: '王老师家有四口人：王老师、他妻子、一个儿子和一个女儿。王老师在大学教汉语，他妻子是医院的医生。', pin: 'Wáng lǎo shī jiā yǒu sì kǒu rén: Wáng lǎo shī, tā qī zi, yī gè ér zi hé yī gè nǚ ér. Wáng lǎo shī zài dà xué jiāo hàn yǔ, tā qī zi shì yī yuàn de yī shēng.', id: 'Keluarga Guru Wang ada 4 orang: Guru Wang, istrinya, seorang putra dan seorang putri. Guru Wang mengajar Mandarin di universitas, istrinya dokter rumah sakit.' },
        { zh: '他们的儿子今年十二岁，喜欢踢足球；女儿八岁，很喜欢画画。周末他们一家人常常去公园散步。', pin: 'Tā men de ér zi jīn nián shí èr suì, xǐ huan tī zú qiú; nǚ ér bā suì, hěn xǐ huan huà huà. Zhōu mò tā men yī jiā rén cháng cháng qù gōng yuán sàn bù.', id: 'Putra mereka tahun ini 12 tahun, suka main sepak bola; putrinya 8 tahun, sangat suka menggambar. Akhir pekan sekeluarga sering jalan-jalan di taman.' }
      ],
      questions: [
        { q: '王老师的妻子做什么工作？', opts: ['老师', '医生', '司机', '服务员'], ans: 1, exp: 'Tertulis「他妻子是医院的医生」(dokter di rumah sakit).' },
        { q: '王老师的女儿喜欢做什么？', opts: ['踢足球', '游泳', '画画', '唱歌'], ans: 2, exp: 'Tertulis「女儿八岁，很喜欢画画」(sangat suka menggambar).' }
      ]
    },
    {
      id: 'y5',
      title: 'Belanja Buah di Supermarket',
      type: 'Keseharian',
      paragraphs: [
        { zh: '今天下午我和妈妈去超市买东西。超市里的水果非常新鲜，苹果五块钱一斤，香蕉四块钱一斤。', pin: 'Jīn tiān xià wǔ wǒ hé mā ma qù chāo shì mǎi dōng xi. Chāo shì lǐ de shuǐ guǒ fēi cháng xīn xiān, píng guǒ wǔ kuài qián yī jīn, xiāng jiāo sì kuài qián yī jīn.', id: 'Sore ini saya dan ibu pergi belanja ke supermarket. Buah di supermarket sangat segar, apel 5 yuan per jin (500g), pisang 4 yuan per jin.' },
        { zh: '我们买了两斤苹果、一斤香蕉和两瓶牛奶。一共花了二十八块钱，妈妈用手机支付，非常方便。', pin: 'Wǒ men mǎi le liǎng jīn píng guǒ, yī jīn xiāng jiāo hé liǎng píng niú nǎi. Yī gòng huā le èr shí bā kuài qián, mā ma yòng shǒu jī zhī fù, fēi cháng fāng biàn.', id: 'Kami membeli 2 jin apel, 1 jin pisang, dan 2 botol susu. Totalnya 28 yuan, ibu membayar pakai HP, sangat praktis.' }
      ],
      questions: [
        { q: '苹果多少钱一斤？', opts: ['三块', '四块', '五块', '六块'], ans: 2, exp: 'Tertulis「苹果五块钱一斤」(5 yuan per jin).' },
        { q: '妈妈怎么付钱？', opts: ['用手机支付', '用现金', '没买', '去银行'], ans: 0, exp: 'Tertulis「妈妈用手机支付」(membayar menggunakan HP).' }
      ]
    },
    {
      id: 'y6',
      title: 'Keseharian Menjaga Kesehatan',
      type: 'Artikel Mini',
      paragraphs: [
        { zh: '以前我经常晚上十二点才睡觉，早上很累，也没有时间吃早饭。后来医生告诉我，这样对身体不好。', pin: 'Yǐ qián wǒ jīng cháng wǎn shang shí èr diǎn cái shuì jiào, zǎo shang hěn lèi, yě méi yǒu shí jiān chī zǎo fàn. Hòu lái yī shēng gào su wǒ, zhè yàng duì shēn tǐ bù hǎo.', id: 'Dulu saya sering baru tidur jam 12 malam, pagi sangat lelah dan tidak sempat sarapan. Kemudian dokter memberitahu saya, begini tidak baik bagi tubuh.' },
        { zh: '现在我每天晚上十点半睡觉，早上六点半起床，先喝一杯温水，再去公园跑步三十分钟。我的身体比以前健康多了！', pin: 'Xiàn zài wǒ měi tiān wǎn shang shí diǎn bàn shuì jiào, zǎo shang liù diǎn bàn qǐ chuáng, xiān hē yī bēi wēn shuǐ, zài qù gōng yuán pǎo bù sān shí fēn zhōng. Wǒ de shēn tǐ bǐ yǐ qián jiàn kāng duō le!', id: 'Sekarang tiap malam saya tidur jam 10.30, bangun jam 6.30, minum segelas air hangat dulu, lalu joging di taman 30 menit. Badan saya jauh lebih sehat dari dulu!' }
      ],
      questions: [
        { q: '现在作者每天早上几点起床？', opts: ['六点', '六点半', '七点', '八点'], ans: 1, exp: 'Tertulis「早上六点半起床」(bangun jam 6.30 pagi).' },
        { q: '作者起床后先做什么？', opts: ['看电视', '喝一杯温水', '吃米饭', '打电话'], ans: 1, exp: 'Tertulis「先喝一杯温水，再去公园跑步」(minum segelas air hangat dulu).' }
      ]
    },
    {
      id: 'y7',
      title: 'Pengalaman Wisata ke Shanghai',
      type: 'Buku Harian',
      paragraphs: [
        { zh: '去年十月，我和大学同学坐高铁去上海旅游。从北京到上海坐高铁只要四个半小时，又快又舒服。', pin: 'Qù nián shí yuè, wǒ hé dà xué tóng xué zuò gāo tiě qù Shàng hǎi lǚ yóu. Cóng Běi jīng dào Shàng hǎi zuò gāo tiě zhǐ yào sì gè bàn xiǎo shí, yòu kuài yòu shū fu.', id: 'Oktober tahun lalu, saya dan teman kuliah naik kereta cepat ke Shanghai. Dari Beijing ke Shanghai naik kereta cepat hanya butuh 4,5 jam, cepat dan nyaman.' },
        { zh: '我们在上海住了三天，去了外滩拍照，还吃了很多好吃的小笼包。虽然有点儿累，但是我们玩得很开心。', pin: 'Wǒ men zài Shàng hǎi zhù le sān tiān, qù le Wài tān pāi zhào, hái chī le hěn duō hǎo chī de xiǎo lóng bāo. Suī rán yǒu diǎnr lèi, dàn shì wǒ men wán de hěn kāi xīn.', id: 'Kami menginap 3 hari di Shanghai, pergi ke The Bund berfoto, dan makan banyak xiaolongbao yang enak. Meskipun agak lelah, kami sangat senang.' }
      ],
      questions: [
        { q: '他们怎么去上海的？', opts: ['坐飞机', '坐高铁', '开车', '坐船'], ans: 1, exp: 'Tertulis「坐高铁去上海旅游」(naik kereta cepat).' },
        { q: '他们在上海住了几天？', opts: ['两天', '三天', '四天', '五天'], ans: 1, exp: 'Tertulis「在上海住了三天」(menginap 3 hari).' }
      ]
    },
    {
      id: 'y8',
      title: 'Cara Belajar Mandiri HSK 3.0',
      type: 'Tips Belajar',
      paragraphs: [
        { zh: '很多朋友问我怎么自学汉语。其实方法很简单：第一，每天背十五个生词，并且大声读出来。', pin: 'Hěn duō péng you wèn wǒ zěn me zì xué hàn yǔ. Qí shí fāng fǎ hěn jiǎn dān: dì yī, měi tiān bèi shí wǔ gè shēng cí, bìng qiě dà shēng dú chū lái.', id: 'Banyak teman bertanya bagaimana belajar Mandarin mandiri. Sebenarnya caranya sederhana: pertama, tiap hari hafalkan 15 kata baru dan baca dengan suara keras.' },
        { zh: '第二，每天练习写五个汉字，注意笔画顺序。第三，多听录音，坚持三个月，你一定能顺利通过HSK一级！', pin: 'Dì èr, měi tiān liàn xí xiě wǔ gè hàn zì, zhù yì bǐ huà shùn xù. Dì sān, duō tīng lù yīn, jiān chí sān gè yuè, nǐ yī dìng néng shùn lì tōng guò HSK yī jí!', id: 'Kedua, tiap hari latih tulis 5 Hanzi, perhatikan urutan goresan. Ketiga, banyak dengar rekaman, konsisten 3 bulan, kamu pasti bisa lulus HSK 1 dengan lancar!' }
      ],
      questions: [
        { q: '作者建议每天背多少个生词？', opts: ['五个', '十个', '十五个', '二十个'], ans: 2, exp: 'Tertulis「每天背十五个生词」(15 kata baru tiap hari).' },
        { q: '文章里提到学语言要坚持多久？', opts: ['一星期', '一个月', '三个月', '一年'], ans: 2, exp: 'Tertulis「坚持三个月」(konsisten selama 3 bulan).' }
      ]
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
