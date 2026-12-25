// Ek MEB Bilgi Kartları (+32 -> Toplam 80 Kart), Ek MEB Soruları (+60 -> Toplam 120 Soru)
// ve Levha Avı 60 sn Oyunu Veri Seti
(() => {
  'use strict';

  const EXTRA_FLASHCARDS = [
    // LEVHALAR & GÖSTERGE LAMBALARI (+10)
    {
      id: 'c_lev_13',
      category: 'levhalar',
      sign: 'okul_gecidi',
      front: 'Okul geçidi levhasını gören sürücü ne yapmalıdır?',
      back: 'Hızını azaltmalı, sollama yapmamalı ve öğrencilere ilk geçiş hakkını vermelidir.',
      tip: 'Okul ve yaya geçitlerine yaklaşırken öndeki aracı geçmek kesinlikle yasaktır.'
    },
    {
      id: 'c_lev_14',
      category: 'levhalar',
      sign: 'ana_yol_tali_yol',
      front: 'Kalın dikey ok ve yanlardan ince kollar bulunan bu levha hangi yola konulur?',
      back: 'Ana Yol - Tali Yol Kavşağı (Ana yola konulur)',
      tip: 'Kalın çizgi senin bulunduğun ana yolu, ince yan çizgiler ise geçiş hakkı vermesi gereken tali yolları gösterir.'
    },
    {
      id: 'c_lev_15',
      category: 'levhalar',
      sign: 'iki_yonlu_trafik',
      front: 'Üçgen içinde biri yukarı biri aşağı bakan iki ok neyi bildirir?',
      back: 'İki Yönlü Trafik',
      tip: 'Tek yönlü bir yoldan çıkıp karşıdan da araç gelecek iki yönlü bir yola girdiğini haber verir.'
    },
    {
      id: 'c_lev_16',
      category: 'levhalar',
      sign: 'yaya_giremez',
      front: 'Bu trafik tanzim levhası kimin girişini yasaklar?',
      back: 'Yaya Giremez',
      tip: 'Genellikle otoyol girişlerinde, tünellerde veya yayalar için tehlikeli geçişlerde bulunur.'
    },
    {
      id: 'c_lev_17',
      category: 'levhalar',
      sign: 'korna_yasak',
      front: 'Kırmızı daire içinde üzeri çizili korna sembolü ne demektir?',
      back: 'Sesli İkaz Cihazlarının Kullanımı Yasaktır',
      tip: 'Hastane, okul çevreleri ve yerleşim alanlarında gürültüyü önlemek için konulur.'
    },
    {
      id: 'c_lev_18',
      category: 'levhalar',
      sign: 'hiz_siniri_sonu',
      front: 'Gri/siyah dairede üzeri çapraz çizili "50" levhası ne anlama gelir?',
      back: 'Azami Hız Sınırlaması Sonu (50 km/sa sınırı bitti)',
      tip: 'Üzeri çapraz siyah çizgili beyaz/gri yuvarlak levhalar daha önceki yasaklamanın sona erdiğini bildirir.'
    },
    {
      id: 'c_lev_19',
      category: 'levhalar',
      sign: 'hemzemin_gecit',
      front: 'Üçgen içinde lokomotif bulunan bu levha neyi gösterir?',
      back: 'Kontrolsüz Demiryolu (Hemzemin) Geçidi',
      tip: 'Bariyer/çit resmi varsa kontrollü, tren/lokomotif resmi varsa kontrolsüz demiryolu geçididir. Geçiş hakkı her zaman trenindir!'
    },
    {
      id: 'c_lev_20',
      category: 'levhalar',
      sign: 'kamyon_giremez',
      front: 'Kırmızı çerçeveli yuvarlak levha içindeki kamyon figürü neyi yasaklar?',
      back: 'Kamyon Giremez',
      tip: 'Çapraz çizgi olmasa bile kırmızı daire içindeki araç figürü o aracın girişinin yasak olduğunu gösterir.'
    },
    {
      id: 'c_mot_11',
      category: 'motor',
      sign: 'yag_lambasi',
      front: 'Gösterge panelindeki bu kırmızı yağdanlık ikaz lambası yanarsa ne yapılmalıdır?',
      back: 'Motor Yağ Basıncı Düşük — Araç DERHAL durdurulup kontak kapatılmalıdır.',
      tip: 'Yağlama yapmayan motor birkaç dakika içinde yatak sarar ve kalıcı hasar görür.'
    },
    {
      id: 'c_mot_12',
      category: 'motor',
      sign: 'el_freni',
      front: 'Gösterge panelindeki bu kırmızı (!) ikaz lambası neyi gösterir?',
      back: 'El Freni Çekili veya Fren Hidroliği / Sistemi Arızalı',
      tip: 'El frenini indirdiğin halde sönmüyorsa fren hidroliği eksilmiş olabilir; araç kullanılmamalıdır.'
    },

    // TRAFİK & ÇEVRE (+6)
    {
      id: 'c_trf_11',
      category: 'trafik',
      front: 'Gece sürüşünde kısa farlar ve uzun farlar kaç metre önünü aydınlatmalıdır?',
      back: 'Kısa hüzmeli farlar: 25 metre\nUzun hüzmeli farlar: 100 metre',
      tip: 'Karşıdan araç gelirken veya öndeki aracı yakından takip ederken mutlaka KISA far yakılır.'
    },
    {
      id: 'c_trf_12',
      category: 'trafik',
      front: 'Otoyollarda aksine işaret yoksa asgari (en düşük) hız sınırı kaç km/saattir?',
      back: '40 km/saat',
      tip: 'Otoyola yayalar, hayvanlar, motorsuz araçlar, bisikletler ve iş makineleri giremez!'
    },
    {
      id: 'c_trf_13',
      category: 'trafik',
      front: 'Kavşaklara yaklaşırken yerleşim yeri içinde ve dışında kaç metre kala şerit değiştirilmez?',
      back: 'Yerleşim yeri içinde: 30 metre\nYerleşim yeri dışında: 150 metre',
      tip: 'Dönüş yapacağın şeride bu mesafelerden önce geçmiş olmalısın.'
    },
    {
      id: 'c_trf_14',
      category: 'trafik',
      front: 'Arızalanan bir aracın ön ve arkasına yansıtıcı (reflektör) kaç metre mesafeye konulmalıdır?',
      back: 'Şehir içi: En az 30 metre\nŞehir dışı: En az 150 metre (diğer sürücülerin 150 m’den göreceği şekilde)',
      tip: 'Dönemeç veya tepe üstünde reflektör mutlaka görünür noktaya yerleştirilir.'
    },
    {
      id: 'c_trf_15',
      category: 'trafik',
      front: 'Hangi durumlarda sürücülerin hız sınırını %10 aşmasına yasal tolerans tanınır?',
      back: 'Radarla hız tespitinde yasal hız sınırının %10’una kadar tolerans uygulanır.',
      tip: 'Örneğin 110 km/sa sınır olan bölünmüş yolda 121 km/sa’e kadar ceza kesilmez.'
    },
    {
      id: 'c_trf_16',
      category: 'trafik',
      front: 'Araç kullanırken emniyet kemeri takmak kimler için zorunludur?',
      back: 'Sürücü ve ön/arka koltuktaki TÜM yolcular için zorunludur.',
      tip: '150 cm’den kısa ve 36 kg’dan hafif çocuklar için uygun çocuk bağlama sistemi (oto koltuğu) zorunludur.'
    },

    // İLK YARDIM (+6)
    {
      id: 'c_ilk_11',
      category: 'ilkyardim',
      front: 'Delici göğüs yaralanması olan ve bilinci açık kazazedeye hangi pozisyon verilir?',
      back: 'Yarı oturur pozisyon',
      tip: 'Açık göğüs yarası varsa üzerine temiz plastik/naylon poşet konulup üç kenarı bantlanır, bir kenarı hava çıkışı için açık bırakılır.'
    },
    {
      id: 'c_ilk_12',
      category: 'ilkyardim',
      front: 'Delici karın yaralanmasında organlar dışarı çıkmışsa ilk yardımcı ne yapmalıdır?',
      back: 'Organlar kesinlikle içeri itilmez; üzerine ıslak temiz bez örtülür ve bacaklar bükülerek sırtüstü yatırılır.',
      tip: 'Ağızdan kesinlikle su veya yiyecek verilmez!'
    },
    {
      id: 'c_ilk_13',
      category: 'ilkyardim',
      front: 'Yanık oluşan bölgeye ilk yardımda ne uygulanır, ne uygulanmaz?',
      back: 'En az 20 dakika soğuk (çeşme) su altında tutulur.\nYoğurt, diş macunu, salça sürülmez; su kabarcıkları patlatılmaz!',
      tip: 'Kimyasal yanıklarda kıyafetler çıkarılır ve bol tazyiksiz suyla yıkanır.'
    },
    {
      id: 'c_ilk_14',
      category: 'ilkyardim',
      front: 'Sara (epilepsi) krizi geçiren bir kişiye ilk yardımda ne yapılır?',
      back: 'Krizin kendi sürecini tamamlaması beklenir, başını çarpmaması için altına yumuşak bir şey konulur.',
      tip: 'Tuzak soru: Kilitlenen çene açılmaya çalışılmaz, soğan/kolonya koklatılmaz, elleri bağlanmaz!'
    },
    {
      id: 'c_ilk_15',
      category: 'ilkyardim',
      front: 'Sindirim yoluyla zehirlenmelerde hasta ne zaman KUSTURULMAZ?',
      back: 'Yakıcı madde (çamaşır suyu, tuz ruhu, asit) içmişse veya bilinci kapalıysa kesinlikle kusturulmaz!',
      tip: 'Yakıcı madde geri çıkarken yemek borusunu ikinci kez yakar.'
    },
    {
      id: 'c_ilk_16',
      category: 'ilkyardim',
      front: 'Sıcak çarpmasında ilk yardım nasıl uygulanır?',
      back: 'Hasta serin ve havadar bir yere alınır, giysileri gevşetilir, sırtüstü yatırılıp kol ve bacaklar yükseltilir.',
      tip: 'Bilinci açıksa ve kusmuyorsa 1 litre suya 1 çay kaşığı tuz ve 1 çay kaşığı karbonat karışımı yudum yudum içirilebilir.'
    },

    // MOTOR / ARAÇ TEKNİĞİ (+6)
    {
      id: 'c_mot_13',
      category: 'motor',
      sign: 'kisa_far',
      front: 'Gösterge panelindeki bu YEŞİL ikaz lambası neyi gösterir?',
      back: 'Kısa Hüzmeli (Yakını Gösteren) Farlar Açık',
      tip: 'Yeşil = Kısa far (25 m), Mavi = Uzun far (100 m)!'
    },
    {
      id: 'c_mot_14',
      category: 'motor',
      sign: 'motor_ariza',
      front: 'Gösterge panelindeki bu SARI motor sembolü ne anlama gelir?',
      back: 'Motor Arıza (Check Engine) İkaz Lambası',
      tip: 'Yakıt, ateşleme veya egzoz emisyon sisteminde arıza olduğunu gösterir; en kısa sürede servise gidilmelidir.'
    },
    {
      id: 'c_mot_15',
      category: 'motor',
      front: 'Debriyaj (kavrama) sisteminin temel görevi nedir?',
      back: 'Motorun hareketini isteğe bağlı olarak vites kutusuna (şanzımana) iletmek veya kesmek.',
      tip: 'Vites değiştirirken debriyaja sonuna kadar basılır; seyir halinde ayağı debriyajda tutmak balatayı aşındırır.'
    },
    {
      id: 'c_mot_16',
      category: 'motor',
      front: 'Diferansiyelin görevi nedir?',
      back: 'Vites kutusundan gelen hareketi akslara iletir ve virajlarda iç-dış tekerleklerin farklı hızlarda dönmesini sağlar.',
      tip: 'Anahtar ifade: "Virajda tekerleklerin farklı hızda dönmesi" = Diferansiyel.'
    },
    {
      id: 'c_mot_17',
      category: 'motor',
      front: 'Hava filtresi kirli veya tıkalı olursa motorda ne meydana gelir?',
      back: 'Motor zengin karışımla çalışır, yakıt tüketimi artar, çekiş düşer ve egzozdan SİYAH duman çıkar.',
      tip: 'Siyah duman = Yakıt/hava karışımı bozuk (hava filtresi tıkalı). Mavi duman = Motor yağ yakıyor.'
    },
    {
      id: 'c_mot_18',
      category: 'motor',
      front: 'Marş yapıldığında marş motoru yavaş dönüyor ve farlar sönük yanıyorsa arıza nerededir?',
      back: 'Akü boşalmış (zayıflamış) veya kutup başları gevşek/oksitlenmiştir.',
      tip: 'Kutup başları sıcak su veya sodalı su ile temizlenip sıkılmalıdır.'
    },

    // TRAFİK ADABI (+4)
    {
      id: 'c_adb_7',
      category: 'adab',
      front: 'Trafikte "beden dili" ve göz teması neden önemlidir?',
      back: 'Diğer sürücü ve yayalarla niyetimizi netleştirerek yanlış anlaşılmaları ve kazaları önler.',
      tip: 'Örneğin yaya geçidinde durduğunda yayanın geçebileceğini baş/el işaretiyle nazikçe göstermek.'
    },
    {
      id: 'c_adb_8',
      category: 'adab',
      front: 'Trafikte "tahammül" ve "sabır" davranışına en iyi örnek nedir?',
      back: 'Acemi veya aracı stop eden bir sürücüye korna çalmadan sakinleşip kalkması için zaman tanımaktır.',
      tip: 'Korna çalmak acemi sürücünün panikleyip tekrar stop etmesine ve trafiğin daha çok aksamasına yol açar.'
    },
    {
      id: 'c_adb_9',
      category: 'adab',
      front: 'Emniyet şeridini acil durum olmadan kullanmak hangi temel hak ihlalidir?',
      back: 'Yaşam hakkı ve kamu hakkı ihlalidir.',
      tip: 'Emniyet şeridi ambulans ve itfaiye gibi hayat kurtaran araçların ulaşım koridorudur.'
    },
    {
      id: 'c_adb_10',
      category: 'adab',
      front: 'Trafik kurallarının uygulanmasında temel amaç ceza kesmek midir?',
      back: 'Hayır; can ve mal güvenliğini korumak, düzenli ve saygılı bir trafik ortamı sağlamaktır.',
      tip: 'Trafik adabı, yazılı kuralların ötesinde karşılıklı saygı ve empati kültürüdür.'
    }
  ];

  const EXTRA_QUIZ_QUESTIONS = [
    // LEVHALAR & TRAFİK (+26 -> Toplam 52)
    {
      id: 'q_61',
      category: 'levhalar',
      sign: 'yaya_giremez',
      question: 'Şekildeki trafik tanzim işaretinin anlamı nedir?',
      options: ['Yaya geçidi', 'Okul geçidi', 'Yaya giremez', 'Yaya bölgesi'],
      correct: 2,
      explanation: 'Kırmızı daire içinde üzeri çapraz çizili yaya figürü "Yaya Giremez" yasaklama levhasıdır.'
    },
    {
      id: 'q_62',
      category: 'levhalar',
      sign: 'korna_yasak',
      question: 'Şekildeki levhanın bulunduğu bölgede sürücü ne yapmamalıdır?',
      options: [
        'Farlarını yakmamalıdır',
        'Korna (sesli ikaz cihazı) çalmamalıdır',
        'Sağa dönmemelidir',
        'Yavaşlamamalıdır'
      ],
      correct: 1,
      explanation: 'Bu levha sesli ikaz cihazlarının (korna) kullanımının yasak olduğunu bildirir.'
    },
    {
      id: 'q_63',
      category: 'levhalar',
      sign: 'hiz_siniri_sonu',
      question: 'Şekildeki trafik levhası sürücüye neyi bildirir?',
      options: [
        'Saatte 50 km hız sınırı başladığını',
        'Saatte 50 km azami hız sınırlamasının sona erdiğini',
        'En az 50 km hızla gidilmesi gerektiğini',
        '50 metre ileride çalışma olduğunu'
      ],
      correct: 1,
      explanation: 'Üzeri çapraz çizgili gri/siyah "50" levhası daha önce konulan 50 km/sa hız sınırlamasının sona erdiğini bildirir.'
    },
    {
      id: 'q_64',
      category: 'levhalar',
      sign: 'hemzemin_gecit',
      question: 'Şekildeki tehlike uyarı işaretini gören sürücü hangi geçide yaklaştığını anlar?',
      options: [
        'Kontrollü demiryolu geçidine',
        'Kontrolsüz demiryolu (hemzemin) geçidine',
        'Tramvay durağına',
        'Otoyol gişelerine'
      ],
      correct: 1,
      explanation: 'Üçgen içinde lokomotif sembolü kontrolsüz demiryolu hemzemin geçidine yaklaşıldığını bildirir.'
    },
    {
      id: 'q_65',
      category: 'levhalar',
      sign: 'kamyon_giremez',
      question: 'Şekildeki trafik işaret levhası hangi aracın o yola girmesini yasaklar?',
      options: ['Otomobillerin', 'Motosikletlerin', 'Kamyonların', 'Bisikletlerin'],
      correct: 2,
      explanation: 'Kırmızı çerçeveli yuvarlak levha içinde kamyon figürü "Kamyon Giremez" anlamına gelir.'
    },
    {
      id: 'q_66',
      category: 'levhalar',
      sign: 'saga_donulmez',
      question: 'Şekildeki levhayı gören sürücü kavşakta hangi manevrayı YAPAMAZ?',
      options: ['Düz gitmek', 'Sola dönmek', 'Sağa dönmek', 'Durmak'],
      correct: 2,
      explanation: 'Sağa bakan okun üzerinde kırmızı yasaklama çizgisi "Sağa Dönülmez" işaretidir.'
    },
    {
      id: 'q_67',
      category: 'levhalar',
      sign: 'sola_donulmez',
      question: 'Şekildeki trafik tanzim işaretinin anlamı nedir?',
      options: ['Sağa dönülmez', 'Sola dönülmez', 'U dönüşü yapılmaz', 'İleri mecburi yön'],
      correct: 1,
      explanation: 'Sola bakan okun kırmızı çizgiyle kesilmesi "Sola Dönülmez" anlamına gelir.'
    },
    {
      id: 'q_68',
      category: 'levhalar',
      sign: 'u_donusu_yasak',
      question: 'Şekildeki levhanın bulunduğu yolda hangi manevra yasaklanmıştır?',
      options: ['Sola dönüş', 'Sağa dönüş', 'U dönüşü (geri dönüş)', 'Şerit değiştirme'],
      correct: 2,
      explanation: 'Geriye kıvrılan okun kırmızı çizgiyle kapatılması "U Dönüşü Yapılmaz" yasaklama levhasıdır.'
    },
    {
      id: 'q_69',
      category: 'levhalar',
      sign: 'tasit_trafigine_kapali',
      question: 'İçi boş kırmızı çember şeklindeki bu levhanın anlamı nedir?',
      options: [
        'Girişi olmayan yol',
        'Taşıt trafiğine kapalı yol',
        'Park etmek yasaktır',
        'Mecburi bisiklet yolu'
      ],
      correct: 1,
      explanation: 'İçi beyaz, çevresi kırmızı daire her iki yönden tüm taşıt trafiğine kapalı yolu bildirir.'
    },
    {
      id: 'q_70',
      category: 'levhalar',
      sign: 'donel_kavsak',
      question: 'Şekildeki tehlike uyarı işaretine yaklaşan sürücü geçiş hakkını kime vermelidir?',
      options: [
        'Kavşağa yeni giren araca',
        'Dönel kavşak içerisinde dönmekte olan araca',
        'Kendi sağından gelen yayaya değil sadece kamyona',
        'En hızlı giden araca'
      ],
      correct: 1,
      explanation: 'Dönel kavşaklarda geçiş hakkı her zaman kavşak adası etrafında dönmekte olan araca aittir.'
    },
    {
      id: 'q_71',
      category: 'levhalar',
      sign: 'yaya_gecidi',
      question: 'Şekildeki levhayı gören sürücü aşağıdakilerden hangisini yapmalıdır?',
      options: [
        'Hızını azaltmalı, yaya varsa durup geçiş hakkı vermelidir',
        'Öndeki aracı geçmelidir',
        'Korna çalarak yayayı durdurmalıdır',
        'Şerit değiştirmelidir'
      ],
      correct: 0,
      explanation: 'Yaya geçidine yaklaşırken yavaşlanır, öndeki araç geçilmez ve yayalara ilk geçiş hakkı verilir.'
    },
    {
      id: 'q_72',
      category: 'trafik',
      question: 'Şehirlerarası yolda arızalanıp yol kenarında kalan aracın ön ve arkasına yansıtıcı (reflektör) diğer sürücülerin kaç metreden görebileceği şekilde konulmalıdır?',
      options: ['30 metre', '50 metre', '100 metre', '150 metre'],
      correct: 3,
      explanation: 'Şehir içi yollarda en az 30 metre, şehir dışı yollarda ise diğer sürücülerin 150 metreden görebileceği şekilde reflektör konulur.'
    },
    {
      id: 'q_73',
      category: 'trafik',
      question: 'Aşağıdaki araçlardan hangisinin otoyola girmesi YASAKTIR?',
      options: ['Otomobil', 'Otobüs', 'Kamyonet', 'Lastik tekerlekli traktör'],
      correct: 3,
      explanation: 'Otoyollara yayalar, hayvanlar, motorsuz araçlar, bisikletler, traktörler ve iş makineleri giremez.'
    },
    {
      id: 'q_74',
      category: 'trafik',
      question: 'Yerleşim yeri içinde otomobillerin aksine bir işaret yoksa azami hız sınırı kaç km/saattir?',
      options: ['30 km/sa', '50 km/sa', '70 km/sa', '80 km/sa'],
      correct: 1,
      explanation: 'Tüm motorlu araçlar için yerleşim yeri içi genel hız sınırı aksine işaret yoksa 50 km/saattir.'
    },
    {
      id: 'q_75',
      category: 'trafik',
      question: 'Aralıklı (fasılalı) olarak yanıp sönen SARI ışık aşağıdakilerden hangisi ile aynı anlamdadır?',
      options: [
        'DUR levhası',
        'Yol Ver levhası (yavaşla ve dikkatli geç)',
        'Taşıt trafiğine kapalı yol',
        'Girişi olmayan yol'
      ],
      correct: 1,
      explanation: 'Yanıp sönen sarı ışık bu yerin yavaş ve dikkatli geçilmesi gerektiğini bildirir (Yol Ver levhası ile aynıdır).'
    },
    {
      id: 'q_76',
      category: 'trafik',
      question: 'Trafik polisinin kolları omuz hizasında iki yana açık duruyorsa hangi yöndeki araçlar GEÇEBİLİR?',
      options: [
        'Polisin ön ve arka tarafındaki araçlar',
        'Polisin kollarının gösterdiği (omuz) doğrultusundaki araçlar',
        'Tüm araçlar durmalıdır',
        'Sadece sağa dönecek araçlar'
      ],
      correct: 1,
      explanation: 'Trafik görevlisinin omuz (kol) doğrultusuna yol açık, ön ve arka yüzüne yol kapalıdır.'
    },
    {
      id: 'q_77',
      category: 'trafik',
      question: 'Yolcu indirmek veya bindirmek amacıyla aracın en fazla 5 dakika süreyle durdurulmasına ne ad verilir?',
      options: ['Durma', 'Duraklama', 'Park etme', 'Bekleme'],
      correct: 1,
      explanation: 'Trafik zorunluluğu dışında yolcu indirme/bindirme veya yük yükleme/boşaltma amaçlı en fazla 5 dakikalık beklemeye duraklama denir.'
    },
    {
      id: 'q_78',
      category: 'trafik',
      question: 'Bir sürücü ilk kez 0.50 promilin üzerinde alkollü olarak araç kullanırken yakalanırsa sürücü belgesine ne kadar süreyle el konulur?',
      options: ['1 ay', '3 ay', '6 ay', '2 yıl'],
      correct: 2,
      explanation: 'İlk defa yasal sınırın üzerinde alkollü yakalanan sürücünün ehliyetine 6 ay (ikincide 2 yıl, üçüncüde 5 yıl) el konulur.'
    },
    {
      id: 'q_79',
      category: 'trafik',
      question: 'Sürücü belgesini yanında bulundurmadan araç kullanan kişiye hangi yaptırım uygulanır?',
      options: [
        'Sadece sözlü uyarı yapılır',
        'İdari para cezası uygulanır',
        'Ehliyeti süresiz iptal edilir',
        'Hapis cezası verilir'
      ],
      correct: 1,
      explanation: 'Sürücü belgesi olduğu halde yanında bulundurmayan sürücüye idari para cezası kesilir.'
    },
    {
      id: 'q_80',
      category: 'trafik',
      question: 'Kontrolsüz bir kavşakta biri düz giden otomobil, diğeri sola dönüş yapan otomobil karşılaşırsa geçiş hakkı kimindir?',
      options: [
        'Sola dönüş yapan otomobilin',
        'Düz giden otomobilin',
        'Kornaya önce basanın',
        'Hızlı gidenin'
      ],
      correct: 1,
      explanation: 'Dönüş yapan sürücüler, doğru geçmekte olan araçlara her zaman ilk geçiş hakkını vermek zorundadır.'
    },
    {
      id: 'q_81',
      category: 'trafik',
      question: 'Aşağıdaki yerlerin hangisinde öndeki aracı geçmek (sollama yapmak) YASAKTIR?',
      options: [
        'Bölünmüş yollarda',
        'Görüşün açık olduğu düz yollarda',
        'Tepe üstlerine ve dönemeçlere yaklaşırken',
        'Çok şeritli otoyollarda'
      ],
      correct: 2,
      explanation: 'Tepe üstü, dönemeç, yaya/okul geçidi, köprü, tünel ve demiryolu geçitlerine yaklaşırken sollama yasaktır.'
    },
    {
      id: 'q_82',
      category: 'trafik',
      question: 'Boyu 150 cm’den kısa ve ağırlığı 36 kg’dan az olan çocukların otomobilde taşınmasında ne kullanılması zorunludur?',
      options: [
        'Sadece yetişkin kucağı',
        'Çocuğun ağırlığına uygun çocuk bağlama sistemi (oto koltuğu)',
        'Ön koltukta sadece yastık',
        'Hiçbir ekipman gerekmez'
      ],
      correct: 1,
      explanation: '150 cm altı ve 36 kg altı çocuklar için uygun çocuk bağlama sistemi (oto koltuğu) kullanılması yasal zorunluluktur.'
    },
    {
      id: 'q_83',
      category: 'trafik',
      question: 'Geceleyin öndeki bir aracı yakından takip eden sürücü hangi ışıkları kullanmalıdır?',
      options: [
        'Uzun hüzmeli farları',
        'Kısa (yakını gösteren) farları',
        'Arka sis lambasını',
        'Dörtlü flaşörleri'
      ],
      correct: 1,
      explanation: 'Öndeki sürücünün dikiz aynasından gözünün kamaşmaması için yakın takipte kısa farlar yakılır.'
    },
    {
      id: 'q_84',
      category: 'trafik',
      question: 'Yol çizgilerinde KESİK çizgi ile DEVAMLI çizgi yan yana bulunuyorsa hangi taraftaki sürücü şerit değiştirebilir?',
      options: [
        'Devamlı çizgi tarafındaki sürücü',
        'Kesik çizgi tarafındaki sürücü',
        'Her iki taraftaki sürücü de değiştiremez',
        'Sadece kamyonlar değiştirebilir'
      ],
      correct: 1,
      explanation: 'Kendine en yakın çizgi KESİK ise kurallara uyarak sollama yapılabilir; DEVAMLI çizgi tarafı şerit değiştiremez.'
    },
    {
      id: 'q_85',
      category: 'trafik',
      question: 'B sınıfı sürücü belgesi ile aşağıdaki araçlardan hangisi KULLANILAMAZ?',
      options: ['Otomobil', 'Kamyonet', 'Moped (M sınıfı)', 'Ağır yük taşıyan çekici (Tır)'],
      correct: 3,
      explanation: 'B sınıfı otomobil ve kamyonet kullanabilir (M, B1, F dahildir); tır/çekici için CE sınıfı gerekir.'
    },
    {
      id: 'q_86',
      category: 'trafik',
      question: 'İki saniye kuralı (88–89 diye sayma) trafikte neyi belirlemek için kullanılır?',
      options: [
        'Lastik hava basıncını',
        'Güvenli takip mesafesini',
        'Fren balatası ömrünü',
        'Trafik ışığı süresini'
      ],
      correct: 1,
      explanation: 'Öndeki araç sabit bir noktayı geçtikten sonra 88–89 (2 saniye) sayıldığında aynı noktaya geliniyorsa takip mesafesi güvenlidir.'
    },

    // İLK YARDIM (+14 -> Toplam 28)
    {
      id: 'q_87',
      category: 'ilkyardim',
      question: 'Delici karın yaralanmasında dışarı çıkmış organlar varsa ilk yardımcı ne yapmalıdır?',
      options: [
        'Organları nazikçe karın içine geri itmelidir',
        'Organlara dokunmadan üzerini temiz ıslak bezle örtmelidir',
        'Yaralıya bol su içirmelidir',
        'Yaralıyı yüzüstü yatırmalıdır'
      ],
      correct: 1,
      explanation: 'Dışarı çıkan organlar asla içeri itilmez; enfeksiyon ve kurumayı önlemek için ıslak temiz bezle örtülür.'
    },
    {
      id: 'q_88',
      category: 'ilkyardim',
      question: 'Isı ile oluşan hafif bir yanıkta ilk olarak yapılması gereken en doğru uygulama hangisidir?',
      options: [
        'Yanık bölgeye diş macunu veya yoğurt sürmek',
        'Oluşan su kabarcıklarını patlatmak',
        'Bölgeyi en az 20 dakika soğuk çeşme suyu altında tutmak',
        'Bölgeyi pamukla sıkıca sarmak'
      ],
      correct: 2,
      explanation: 'Yanık bölge en az 20 dakika soğuk (buzsuz) su altında tutulur; yoğurt/diş macunu sürülmez ve kabarcıklar patlatılmaz.'
    },
    {
      id: 'q_89',
      category: 'ilkyardim',
      question: 'Sara (epilepsi) krizi geçiren bir kazazedeye aşağıdakilerden hangisi YAPILMALIDIR?',
      options: [
        'Kilitlenmiş çenesi kaşıkla zorla açılmalıdır',
        'Kolonya veya soğan koklatılmalıdır',
        'Krizin bitmesi beklenirken başını çarpmaması için altına yumuşak bir şey konulmalıdır',
        'Kolları ve bacakları sıkıca bağlanmalıdır'
      ],
      correct: 2,
      explanation: 'Sara krizinde kişi kısıtlanmaz ve çenesi zorlanmaz; yalnızca kendini yaralamaması için çevresi güvenli hale getirilir.'
    },
    {
      id: 'q_90',
      category: 'ilkyardim',
      question: 'Çamaşır suyu veya asit gibi YAKICI bir madde içerek zehirlenen kişiye aşağıdakilerden hangisi kesinlikle YAPILMAZ?',
      options: [
        '112 acil servis aranması',
        'Hastanın kusturulmaya çalışılması',
        'Yaşamsal bulgularının izlenmesi',
        'Zehirlenmeye yol açan maddenin ambalajının saklanması'
      ],
      correct: 1,
      explanation: 'Yakıcı madde içen hasta kesinlikle kusturulmaz; madde geri çıkarken yemek borusunu ikinci kez tahriş eder.'
    },
    {
      id: 'q_91',
      category: 'ilkyardim',
      question: 'Kaza yerinde ilk yardımcının ÖNCELİKLE yapması gereken uygulama hangisidir?',
      options: [
        'Yaralıları hemen araçtan çıkarmak',
        'Kaza yerinin güvenliğini sağlamak (kontağı kapatmak, reflektör koymak) ve 112’yi aramak',
        'Yaralılara su içirmek',
        'Fotoğraf çekmek'
      ],
      correct: 1,
      explanation: 'İlk yardımın ilk kuralı "Koruma"dır: ikinci kazayı önlemek için olay yeri güvenliği sağlanır ve 112 aranır.'
    },
    {
      id: 'q_92',
      category: 'ilkyardim',
      question: 'Yetişkinlerde kalp masajı yapılırken dakikada kaç bası uygulanmalıdır?',
      options: ['Dakikada 40 bası', 'Dakikada 60 bası', 'Dakikada 100 bası', 'Dakikada 160 bası'],
      correct: 2,
      explanation: 'Temel Yaşam Desteğinde kalp masajı hızı dakikada 100 bası olacak şekilde ritmik uygulanır.'
    },
    {
      id: 'q_93',
      category: 'ilkyardim',
      question: 'Koyu kırmızı renkte ve sızıntı/taşma şeklinde akan kanama hangi damara aittir?',
      options: [
        'Atardamar kanaması',
        'Toplardamar kanaması',
        'Kılcal damar kanaması',
        'Burun kanaması'
      ],
      correct: 1,
      explanation: 'Toplardamar kanı oksijence fakir olduğu için koyu kırmızı renktedir ve fışkırmadan, taşma şeklinde akar.'
    },
    {
      id: 'q_94',
      category: 'ilkyardim',
      question: 'Omurilik (bel veya boyun) yaralanması şüphesi olan bir kazazede nasıl taşınmalıdır?',
      options: [
        'Oturtularak kucakta',
        'Baş-boyun-gövde ekseni bozulmadan düz ve sert bir sedye üzerinde',
        'Omuzda itfaiyeci yöntemiyle',
        'Kollarından tutularak sürüklenerek'
      ],
      correct: 1,
      explanation: 'Omurilik yaralanmalarında baş-boyun-gövde ekseni kesinlikle bozulmamalıdır, aksi halde kalıcı felç oluşabilir.'
    },
    {
      id: 'q_95',
      category: 'ilkyardim',
      question: 'Bir kazazedenin bilincinin yerinde olup olmadığını anlamak için yetişkinlerde ne yapılır?',
      options: [
        'Yüzüne soğuk su dökülür',
        'Omuzlarına hafifçe dokunulup "İyi misiniz?" diye sorulur',
        'Hemen kalp masajına başlanır',
        'Ayak tabanına sertçe vurulur'
      ],
      correct: 1,
      explanation: 'Yetişkin ve çocuklarda omuzlara hafifçe dokunup seslenerek, bebeklerde ise ayak tabanına hafifçe vurarak bilinç kontrol edilir.'
    },
    {
      id: 'q_96',
      category: 'ilkyardim',
      question: 'Aşağıdaki durumların hangisinde ŞOK POZİSYONU verilmesi SAKINCALIDIR?',
      options: [
        'Hafif bayılmada',
        'Bacak kanaması durdurulduktan sonra',
        'Kafa travması ve beyin kanaması şüphesinde',
        'Sıcak bitkinliğinde'
      ],
      correct: 2,
      explanation: 'Kafa travması veya beyin kanaması şüphesinde ayakları kaldırmak beyindeki basıncı ve kanamayı artırır.'
    },
    {
      id: 'q_97',
      category: 'ilkyardim',
      question: 'Burkulma meydana gelen eklem bölgesinde aşağıdakilerden hangisi uygulanmalıdır?',
      options: [
        'Sıcak su torbası konulmalıdır',
        'Eklem zorlanarak hareket ettirilmelidir',
        'Sıkıştırıcı bandajla sabitlenip soğuk uygulama yapılmalı ve kalp seviyesinden yukarı kaldırılmalıdır',
        'Hiçbir şey yapılmadan yürütülmelidir'
      ],
      correct: 2,
      explanation: 'Burkulmada şişliği azaltmak için soğuk uygulama, sabitleme ve kalp seviyesinden yukarı kaldırma uygulanır.'
    },
    {
      id: 'q_98',
      category: 'ilkyardim',
      question: 'Gözüne küçük bir toz veya kirpik kaçan kişiye ilk yardımda ne yapılır?',
      options: [
        'Gözünü sertçe ovuşturması istenir',
        'Cımbızla çıkarılmaya çalışılır',
        'Göz bol temiz suyla yıkanır veya nemli temiz bezle nazikçe alınır',
        'Gözüne limon sıkılır'
      ],
      correct: 2,
      explanation: 'Göz kesinlikle ovuşturulmaz; bol suyla yıkanır, batmış bir cisim varsa çıkarılmadan her iki göz kapatılarak hastaneye gidilir.'
    },
    {
      id: 'q_99',
      category: 'ilkyardim',
      question: 'Ağız ve burun çevresinde koyu renkli kanama ve kulaktan şeffaf sıvı gelmesi neyin belirtisidir?',
      options: [
        'Basit bir nezlenin',
        'Kafa tası kırığı ve ciddi baş yaralanmasının',
        'Ayak burkulmasının',
        'Güneş yanığının'
      ],
      correct: 1,
      explanation: 'Kulaktan veya burundan kan/berrak sıvı gelmesi ciddi kafa travması belirtisidir; sıvı tıkanmadan acil tıbbi yardım istenir.'
    },
    {
      id: 'q_100',
      category: 'ilkyardim',
      question: 'Yaralıya ilk yardım uygulanırken "Baş geri – çene yukarı" pozisyonu hangi amaçla verilir?',
      options: [
        'Kanamayı durdurmak için',
        'Solunum yolunu (hava yolunu) açmak için',
        'Bacak kırığını sabitlemek için',
        'Yaralıyı uyutmak için'
      ],
      correct: 1,
      explanation: 'Baş geri-çene yukarı pozisyonu dilin geriye düşmesini önleyerek soluk borusunun açılmasını sağlar.'
    },

    // MOTOR / ARAÇ TEKNİĞİ (+12 -> Toplam 24)
    {
      id: 'q_101',
      category: 'motor',
      sign: 'yag_lambasi',
      question: 'Gösterge panelinde şekildeki kırmızı yağdanlık sembolü seyir halindeyken yanarsa sürücü ne yapmalıdır?',
      options: [
        'Hızını düşürüp eve kadar devam etmelidir',
        'Aracı derhal durdurup motoru (kontağı) kapatmalıdır',
        'Sadece cam suyunu kontrol etmelidir',
        'Vitesi boşa alıp gaza basmalıdır'
      ],
      correct: 1,
      explanation: 'Yağ basıncı ikaz lambası yandığında yağlama kesilmiş demektir; motorun zarar görmemesi için araç derhal durdurulur.'
    },
    {
      id: 'q_102',
      category: 'motor',
      sign: 'el_freni',
      question: 'Gösterge panelinde şekildeki kırmızı ikaz lambasının el freni indirildiği halde sönmemesi neyi gösterebilir?',
      options: [
        'Silecek suyunun bittiğini',
        'Fren hidroliği seviyesinin azaldığını veya fren sisteminde arıza olduğunu',
        'Kısa farların açık olduğunu',
        'Yakıt deposunun dolu olduğunu'
      ],
      correct: 1,
      explanation: 'El freni inikken bu lambanın yanmaya devam etmesi fren hidroliğinin eksildiğini veya fren arızasını gösterir.'
    },
    {
      id: 'q_103',
      category: 'motor',
      sign: 'kisa_far',
      question: 'Gösterge panelinde şekildeki YEŞİL ikaz lambası hangi ışığın açık olduğunu bildirir?',
      options: [
        'Uzun hüzmeli farların',
        'Kısa hüzmeli (yakını gösteren) farların',
        'Dörtlü ikaz lambalarının',
        'Arka cam rezistansının'
      ],
      correct: 1,
      explanation: 'Aşağı eğik ışınlı yeşil sembol kısa hüzmeli farların açık olduğunu gösterir.'
    },
    {
      id: 'q_104',
      category: 'motor',
      sign: 'emniyet_kemeri',
      question: 'Gösterge panelinde şekildeki kırmızı ikaz lambası neyi hatırlatır?',
      options: [
        'Kapıların kilitli olduğunu',
        'Emniyet kemerinin takılı olmadığını',
        'Hava yastığının açıldığını',
        'Koltuk ısıtmasının açık olduğunu'
      ],
      correct: 1,
      explanation: 'Bu sembol sürücü veya yolcunun emniyet kemerini takmadığını uyarır.'
    },
    {
      id: 'q_105',
      category: 'motor',
      sign: 'motor_ariza',
      question: 'Gösterge panelinde şekildeki SARI ikaz lambasının yanması ne anlama gelir?',
      options: [
        'Lastik basıncı yüksek',
        'Motor veya egzoz emisyon sisteminde arıza var',
        'Silecekler çalışıyor',
        'Akü tam dolu'
      ],
      correct: 1,
      explanation: 'Motor arıza (Check Engine) lambası motor yönetim veya emisyon sisteminde arıza olduğunu gösterir.'
    },
    {
      id: 'q_106',
      category: 'motor',
      question: 'Motorun ürettiği hareketi isteğe bağlı olarak vites kutusuna ileten veya kesen sistem hangisidir?',
      options: ['Radyatör', 'Kavrama (Debriyaj)', 'Alternatör', 'Katalitik konvertör'],
      correct: 1,
      explanation: 'Debriyaj (kavrama), motor ile vites kutusu arasındaki güç aktarımını kesip bağlayarak vites değişimini sağlar.'
    },
    {
      id: 'q_107',
      category: 'motor',
      question: 'Virajlarda aracın iç ve dış tekerleklerinin farklı hızlarda dönmesini sağlayan güç aktarma organı hangisidir?',
      options: ['Diferansiyel', 'Buji', 'Termostat', 'Volan'],
      correct: 0,
      explanation: 'Diferansiyel, hareketi akslara iletir ve dönüşlerde tekerleklerin kaymadan farklı hızlarda dönmesini sağlar.'
    },
    {
      id: 'q_108',
      category: 'motor',
      question: 'Hava filtresinin aşırı kirli ve tıkalı olması araçta aşağıdakilerden hangisine yol açar?',
      options: [
        'Yakıt tüketiminin azalmasına',
        'Motorun zengin karışımla çalışıp yakıt tüketiminin artmasına ve siyah duman çıkmasına',
        'Frenlerin tutmamasına',
        'Akünün aşırı şarj olmasına'
      ],
      correct: 1,
      explanation: 'Tıkalı hava filtresi motora yeterli hava girmesini engeller; yakıt tüketimi artar ve egzozdan siyah duman çıkar.'
    },
    {
      id: 'q_109',
      category: 'motor',
      question: 'Akü kutup başları sökülürken ve takılırken doğru sıra hangisidir?',
      options: [
        'Sökerken önce (+), takarken önce (-)',
        'Sökerken önce (-), takarken önce (+)',
        'İkisi aynı anda sökülür',
        'Sıra önemli değildir'
      ],
      correct: 1,
      explanation: 'Kısa devre ve kıvılcımı önlemek için sökerken önce EKSİ (-), takarken önce ARTI (+) kutup başı bağlanır.'
    },
    {
      id: 'q_110',
      category: 'motor',
      question: 'Marş yapıldığında marş motoru çok yavaş dönüyor ve gösterge ışıkları sönükleşiyorsa en olası sebep nedir?',
      options: [
        'Motor yağı fazla konulmuştur',
        'Akü zayıflamış veya kutup başları oksitlenmiştir',
        'Lastik havaları fazladır',
        'Hava filtresi yenidir'
      ],
      correct: 1,
      explanation: 'Marş motorunun yavaş dönmesi ve ışıkların sönükleşmesi akünün deşarj olduğunu veya bağlantının gevşek olduğunu gösterir.'
    },
    {
      id: 'q_111',
      category: 'motor',
      question: 'Lastik hava basınçları ne zaman ve hangi durumda kontrol edilmelidir?',
      options: [
        'Uzun yolculuktan hemen sonra lastikler sıcakken',
        'Lastikler soğukken',
        'Sadece yılda bir kez',
        'Sadece araç yüklüyken'
      ],
      correct: 1,
      explanation: 'Sıcak lastikte hava genleştiği için doğru ölçüm mutlaka lastikler soğukken yapılır.'
    },
    {
      id: 'q_112',
      category: 'motor',
      question: 'Araçta yakıt tasarrufu sağlamak için aşağıdakilerden hangisinin yapılması DOĞRUDUR?',
      options: [
        'Ani hızlanma ve sert fren yapmak',
        'Düşük viteste yüksek devirle gitmek',
        'Lastik hava basınçlarını ideal değerde tutmak ve bakımları zamanında yaptırmak',
        'Araçta gereksiz ağır yükler taşımak'
      ],
      correct: 2,
      explanation: 'Doğru lastik basıncı, zamanında bakım, yumuşak gaz/fren kullanımı ve gereksiz yükten kaçınmak yakıt tüketimini azaltır.'
    },

    // TRAFİK ADABI (+8 -> Toplam 16)
    {
      id: 'q_113',
      category: 'adab',
      question: 'Yeşil ışık yandığı anda aracı stop eden acemi bir sürücüye karşı trafik adabına uygun davranış hangisidir?',
      options: [
        'Uzun süre korna çalıp paniğe sokmak',
        'Aracından inip tartışmak',
        'Sabırla bekleyip aracını tekrar çalıştırmasına fırsat tanımak',
        'Hemen tehlikeli şekilde makas atarak geçmek'
      ],
      correct: 2,
      explanation: 'Sabır ve hoşgörü, trafikteki stresi azaltır ve acemi sürücünün güvenli şekilde hareket etmesini sağlar.'
    },
    {
      id: 'q_114',
      category: 'adab',
      question: 'Acil bir durum olmadığı halde emniyet şeridini kullanarak trafiği aşmaya çalışan sürücü en başta hangi hakkı ihlal etmiş olur?',
      options: [
        'Yaşam hakkını (ambulans ve itfaiyenin geçişini engelleyerek)',
        'Sadece kendi zaman hakkını',
        'Yalnızca yakıt hakkını',
        'Hiçbir hakkı ihlal etmez'
      ],
      correct: 0,
      explanation: 'Emniyet şeridi ambulans ve itfaiye içindir; gereksiz işgali doğrudan insanların yaşam hakkını tehlikeye atar.'
    },
    {
      id: 'q_115',
      category: 'adab',
      question: 'Trafikte diğer sürücü veya yayalarla olumlu beden dili ve göz teması kurmanın temel faydası nedir?',
      options: [
        'Aracın hızını artırmak',
        'Niyetleri netleştirerek yanlış anlaşılmaları ve olası kazaları önlemek',
        'Trafik cezalarından kurtulmak',
        'Sadece zaman geçirmek'
      ],
      correct: 1,
      explanation: 'Göz teması ve nazik el/baş işaretleri trafikte sağlıklı iletişim kurarak kazaları önler.'
    },
    {
      id: 'q_116',
      category: 'adab',
      question: 'Sürücünün yorgun, uykusuz veya aşırı stresli olduğu bir anda araç kullanmaktan kaçınması neyin göstergesidir?',
      options: [
        'Korkaklığın',
        'Sorumluluk bilinci ve güvenli sürüş kültürünün',
        'Zaman kaybının',
        'Kural ihlalinin'
      ],
      correct: 1,
      explanation: 'Uykusuz ve stresli araç kullanmak refleksleri yavaşlatır; ara vermek sorumluluk bilincinin göstergesidir.'
    },
    {
      id: 'q_117',
      category: 'adab',
      question: 'Aracının camından yola çöp veya sigara izmariti atan bir sürücü hangi hakka saygısızlık etmiş olur?',
      options: [
        'Çevre ve toplum hakkına',
        'Sadece geçiş üstünlüğü hakkına',
        'Hız sınırı hakkına',
        'Hiçbir hakka'
      ],
      correct: 0,
      explanation: 'Yola çöp ve izmarit atmak çevre kirliliğine, orman yangınlarına ve diğer sürücüler için tehlikeye yol açar.'
    },
    {
      id: 'q_118',
      category: 'adab',
      question: 'Kendi hatası sonucu başka bir sürücüyü zor durumda bırakan kişinin trafik adabına uygun tepkisi nasıl olmalıdır?',
      options: [
        'Suçu diğer sürücüye atıp bağırmak',
        'El kaldırarak nazikçe özür dilemek ve daha dikkatli devam etmek',
        'Hızlanıp olay yerinden kaçmak',
        'Korna ile karşılık vermek'
      ],
      correct: 1,
      explanation: 'Hatayı kabul edip nazikçe özür dilemek trafikteki gerginliği anında düşürür.'
    },
    {
      id: 'q_119',
      category: 'adab',
      question: 'Trafik kurallarının var olma sebebi aşağıdakilerden hangisidir?',
      options: [
        'Sadece sürücülere para cezası kesmek',
        'Can ve mal güvenliğini koruyarak düzenli ve huzurlu ulaşım sağlamak',
        'Yolculuk sürelerini uzatmak',
        'Sadece büyük araçlara öncelik tanımak'
      ],
      correct: 1,
      explanation: 'Trafik kuralları tüm yol kullanıcılarının can ve mal güvenliğini güvence altına almak için vardır.'
    },
    {
      id: 'q_120',
      category: 'adab',
      question: 'Gece yerleşim yeri içinde yüksek sesle müzik dinleyerek ve gereksiz korna çalarak ilerlemek hangi olumsuz davranışa girer?',
      options: [
        'Empatik sürüş',
        'Toplum ve çevre hakkı ihlali (gürültü kirliliği)',
        'Diğergamlık',
        'Güvenli sürüş'
      ],
      correct: 1,
      explanation: 'Gereksiz gürültü çıkararak çevredeki insanları rahatsız etmek toplum hakkı ihlalidir.'
    }
  ];

  // Levha Avı 60 sn Hızlı Oyun Havuzu (26 net vektör levha + gösterge ikonu)
  window.SIGN_GAME_ITEMS = [
    { sign: 'dur', label: 'DUR (Tam Durma)' },
    { sign: 'yol_ver', label: 'Yol Ver' },
    { sign: 'girisi_olmayan_yol', label: 'Girişi Olmayan Yol' },
    { sign: 'tasit_trafigine_kapali', label: 'Taşıt Trafiğine Kapalı' },
    { sign: 'saga_donulmez', label: 'Sağa Dönülmez' },
    { sign: 'sola_donulmez', label: 'Sola Dönülmez' },
    { sign: 'u_donusu_yasak', label: 'U Dönüşü Yapılmaz' },
    { sign: 'azami_hiz_50', label: 'Azami Hız Sınırı 50' },
    { sign: 'hiz_siniri_sonu', label: 'Hız Sınırlaması Sonu' },
    { sign: 'sollama_yasak', label: 'Sollama Yasaktır' },
    { sign: 'park_yasak', label: 'Park Etmek Yasaktır' },
    { sign: 'duraklamak_park_yasak', label: 'Duraklamak ve Park Yasak' },
    { sign: 'kaygan_yol', label: 'Kaygan Yol' },
    { sign: 'yaya_gecidi', label: 'Yaya Geçidi' },
    { sign: 'okul_gecidi', label: 'Okul Geçidi' },
    { sign: 'kontrolsuz_kavsak', label: 'Kontrolsüz Kavşak' },
    { sign: 'donel_kavsak', label: 'Dönel Kavşak' },
    { sign: 'ana_yol_tali_yol', label: 'Ana Yol - Tali Yol' },
    { sign: 'iki_yonlu_trafik', label: 'İki Yönlü Trafik' },
    { sign: 'mecburi_saga', label: 'İleri ve Sağa Mecburi' },
    { sign: 'yaya_giremez', label: 'Yaya Giremez' },
    { sign: 'korna_yasak', label: 'Korna Çalmak Yasaktır' },
    { sign: 'hemzemin_gecit', label: 'Kontrolsüz Hemzemin Geçit' },
    { sign: 'kamyon_giremez', label: 'Kamyon Giremez' },
    { sign: 'yag_lambasi', label: 'Yağ Basıncı İkazı' },
    { sign: 'aku_lambasi', label: 'Şarj (Akü) İkazı' },
    { sign: 'hararet_lambasi', label: 'Motor Hararet İkazı' },
    { sign: 'el_freni', label: 'El Freni / Fren İkazı' },
    { sign: 'uzun_far', label: 'Uzun Hüzmeli Far' },
    { sign: 'kisa_far', label: 'Kısa Hüzmeli Far' },
    { sign: 'emniyet_kemeri', label: 'Emniyet Kemeri İkazı' },
    { sign: 'motor_ariza', label: 'Motor Arıza İkazı' }
  ];

  if (Array.isArray(window.FLASHCARDS)) {
    window.FLASHCARDS.push(...EXTRA_FLASHCARDS);
  }
  if (Array.isArray(window.QUIZ_QUESTIONS)) {
    window.QUIZ_QUESTIONS.push(...EXTRA_QUIZ_QUESTIONS);
  }
})();
