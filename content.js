// MEB Ehliyet e-Sınav Müfredatı: Bilgi Kartları ve Mini Test Soruları
window.CATEGORIES = [
  {
    id: 'levhalar',
    name: 'Trafik Levhaları',
    shortName: 'Levhalar',
    icon: '🛑',
    color: '#DC2626',
    bg: '#FEF2F2',
    desc: 'En çok çıkan uyarı, yasaklama ve tanzim işaretleri'
  },
  {
    id: 'trafik',
    name: 'Trafik & Çevre',
    shortName: 'Trafik',
    icon: '🚦',
    color: '#2563EB',
    bg: '#EFF6FF',
    desc: 'Hız sınırları, geçiş üstünlüğü, takip mesafesi ve kurallar'
  },
  {
    id: 'ilkyardim',
    name: 'İlk Yardım',
    shortName: 'İlk Yardım',
    icon: '🩺',
    color: '#059669',
    bg: '#ECFDF5',
    desc: 'Temel yaşam desteği, kanama, şok, kırık ve taşıma teknikleri'
  },
  {
    id: 'motor',
    name: 'Araç Tekniği (Motor)',
    shortName: 'Motor',
    icon: '🔧',
    color: '#D97706',
    bg: '#FFFBEB',
    desc: 'Motor sistemleri, gösterge ikaz lambaları ve periyodik bakım'
  },
  {
    id: 'adab',
    name: 'Trafik Adabı',
    shortName: 'Trafik Adabı',
    icon: '🤝',
    color: '#7C3AED',
    bg: '#F5F3FF',
    desc: 'Empati, öfke kontrolü, hak ihlalleri ve sorumluluk bilinci'
  }
];

window.FLASHCARDS = [
  // --- LEVHALAR (12 Kart) ---
  {
    id: 'c_lev_1',
    category: 'levhalar',
    sign: 'dur',
    front: 'Bu trafik levhasını gördüğünde ne yapmalısın?',
    back: 'DUR (Tam Durma Zorunluluğu)',
    tip: 'Tali yoldan ana yola çıkarken yolu tamamen boş görsen bile tekerlekler tam durmalı, yol kontrol edildikten sonra geçilmelidir.'
  },
  {
    id: 'c_lev_2',
    category: 'levhalar',
    sign: 'yol_ver',
    front: 'Ters üçgen şeklindeki bu levhanın anlamı nedir?',
    back: 'YOL VER (Tali Yol)',
    tip: 'Ana yoldaki araçlara geçiş hakkı vermen gerektiğini bildirir. Yavaşla, gerekirse dur.'
  },
  {
    id: 'c_lev_3',
    category: 'levhalar',
    sign: 'girisi_olmayan_yol',
    front: 'Kırmızı daire içinde beyaz yatay çizgi ne anlama gelir?',
    back: 'Girişi Olmayan Yol (Tek Yön Tersi)',
    tip: 'Bu yönden yola kesinlikle girilmez; karşıdan gelen tek yönlü trafik vardır.'
  },
  {
    id: 'c_lev_4',
    category: 'levhalar',
    sign: 'tasit_trafigine_kapali',
    front: 'İçi boş kırmızı çember levhası neyi yasaklar?',
    back: 'Taşıt Trafiğine Kapalı Yol',
    tip: 'Her iki yönden de tüm motorlu/motorsuz taşıtların girişi yasaktır (sadece yayalara açıktır).'
  },
  {
    id: 'c_lev_5',
    category: 'levhalar',
    sign: 'saga_donulmez',
    front: 'Bu yasaklama levhası neyi ifade eder?',
    back: 'Sağa Dönülmez',
    tip: 'Kırmızı çerçeveli yuvarlak levhalar "tanzim/yasaklama" bildirir. Çapraz çizgi o manevrayı yasaklar.'
  },
  {
    id: 'c_lev_6',
    category: 'levhalar',
    sign: 'u_donusu_yasak',
    front: 'Bu levhanın bulunduğu kavşakta hangi manevra yasaktır?',
    back: 'U Dönüşü Yapılmaz',
    tip: 'Sınavda sıkça "sola dönülmez" ile karıştırılır; ok aşağıya geri kıvrılıyorsa U dönüşüdür.'
  },
  {
    id: 'c_lev_7',
    category: 'levhalar',
    sign: 'sollama_yasak',
    front: 'Solda kırmızı, sağda siyah araç bulunan bu levha ne demektir?',
    back: 'Öndeki Taşıtı Geçmek (Sollama) Yasaktır',
    tip: 'Kırmızı araç sollamaya kalkan yasaklı aracı temsil eder. İki tekerlekli motosikletler hariç sollama yapılmaz.'
  },
  {
    id: 'c_lev_8',
    category: 'levhalar',
    sign: 'park_yasak',
    front: 'Mavi zemin üzerinde TEK kırmızı çapraz çizgi ne anlama gelir?',
    back: 'Park Etmek Yasaktır',
    tip: 'Tek çizgi = Park yasak ama kısa süreli duraklama (yolcu indirme/bindirme) yapılabilir.'
  },
  {
    id: 'c_lev_9',
    category: 'levhalar',
    sign: 'duraklamak_park_yasak',
    front: 'Mavi zemin üzerinde ÇİFT kırmızı çarpı (X) ne anlama gelir?',
    back: 'Duraklamak ve Park Etmek Yasaktır',
    tip: 'Çift çizgi (X) = Yolcu indirmek için bile duramazsın! Sadece trafik zorunluluğu (kırmızı ışık/polis) hariç.'
  },
  {
    id: 'c_lev_10',
    category: 'levhalar',
    sign: 'kaygan_yol',
    front: 'Üçgen içindeki bu tehlike uyarı levhası ne bildirir?',
    back: 'Kaygan Yol',
    tip: 'Kırmızı üçgen levhalar her zaman "Tehlike Uyarı" levhasıdır. Hızı azalt, ani fren ve sert direksiyondan kaçın.'
  },
  {
    id: 'c_lev_11',
    category: 'levhalar',
    sign: 'kontrolsuz_kavsak',
    front: 'Üçgen içinde çarpı (X) işareti bulunan bu levha nedir?',
    back: 'Kontrolsüz Kavşak',
    tip: 'Kavşakta ışık veya levha kontrolü yoktur. Herkes SAĞINDAN gelen araca yol verir!'
  },
  {
    id: 'c_lev_12',
    category: 'levhalar',
    sign: 'mecburi_saga',
    front: 'Mavi daire içindeki bu beyaz oklar ne bildirir?',
    back: 'İleri ve Sağa Mecburi Yön',
    tip: 'Mavi yuvarlak levhalar "Mecburi Yön" bildirir. Bu kavşakta sola dönemezsin.'
  },

  // --- TRAFİK & ÇEVRE (10 Kart) ---
  {
    id: 'c_trf_1',
    category: 'trafik',
    front: 'Geçiş üstünlüğüne sahip araçların kavşakta karşılaşma sırası nedir?',
    back: '1. Cankurtaran (Ambulans) & Organ Nakil\n2. İtfaiye\n3. Polis / Zabıtalar\n4. Sivil Savunma',
    tip: 'Akılda tutma şifresi: C-İ-P-S (Cankurtaran - İtfaiye - Polis - Sivil Savunma).'
  },
  {
    id: 'c_trf_2',
    category: 'trafik',
    front: 'Otomobiller için resmi hız sınırları kaç km/saattir?',
    back: 'Yerleşim yeri içi: 50\nŞehirlerarası çift yönlü: 90\nBölünmüş yol: 110\nOtoyol: 130 (YİD Otoyol: 140)',
    tip: 'Sınavda en sık yerleşim yeri (50) ve bölünmüş yol (110) sorulur.'
  },
  {
    id: 'c_trf_3',
    category: 'trafik',
    front: 'Takip mesafesi nasıl hesaplanır?',
    back: 'Hızın yarısı (metre) veya 2 saniyede gidilen yol (88–89 kuralı).',
    tip: 'Örnek: 90 km/sa hızla giderken en az 45 metre. Tehlikeli madde taşıyan araçlarda hız ne olursa olsun en az 50 metredir!'
  },
  {
    id: 'c_trf_4',
    category: 'trafik',
    front: 'Hususi otomobil ve ticari araç sürücüleri için yasal alkol sınırı kaç promildir?',
    back: 'Hususi otomobil: 0.50 promil\nTicari ve diğer araçlar: 0.20 promil',
    tip: 'İlk defa 0.50 promil üstü yakalanan sürücünün ehliyetine 6 ay el konulur.'
  },
  {
    id: 'c_trf_5',
    category: 'trafik',
    front: 'Kontrolsüz kavşakta bütün araçlar düz gidiyorsa geçiş hakkı kimindir?',
    back: 'Sağdan gelen aracındır.',
    tip: 'İstisna: Motorsuz araçlar motorluya, lastik tekerlekli traktör ve iş makineleri diğer motorlu araçlara her zaman yol verir!'
  },
  {
    id: 'c_trf_6',
    category: 'trafik',
    front: 'Dönel kavşakta geçiş hakkı hangi araca aittir?',
    back: 'Dönel kavşak İÇERİSİNDEKİ araca aittir.',
    tip: 'Kavşağa sonradan giren araç, ada etrafında dönmekte olan araca yol vermek zorundadır.'
  },
  {
    id: 'c_trf_7',
    category: 'trafik',
    front: 'Fasılalı (yanıp sönen) KIRMIZI ışık ile fasılalı SARI ışık arasındaki fark nedir?',
    back: 'Yanıp sönen KIRMIZI = DUR levhası ile aynı (tam dur, kontrol et, geç).\nYanıp sönen SARI = YOL VER levhası ile aynı (yavaşla ve dikkatli geç).',
    tip: 'Kırmızıda mutlaka tekerlekler tam durmalıdır; sarıda yavaşlamak yeterlidir.'
  },
  {
    id: 'c_trf_8',
    category: 'trafik',
    front: 'Trafik polisinin kolları iki yana açık veya kapalıysa hangi yönlere yol açıktır?',
    back: 'Polisin omuz hizasındaki (kollarının gösterdiği) yönlere yol AÇIK, ön ve arka yönlere KAPALIDIR.',
    tip: 'Polisin göğsünü veya sırtını görüyorsan DUR; omzunu (yan profilini) görüyorsan GEÇ.'
  },
  {
    id: 'c_trf_9',
    category: 'trafik',
    front: 'Aday sürücülük süresi ne kadardır ve kaç ceza puanında ehliyet iptal olur?',
    back: 'Süre: 2 yıl\nİptal sınırı: 75 ceza puanı',
    tip: 'Ayrıca aday sürücüler 0.20 promil alkol sınırını aşarsa veya 3 kez kırmızı ışık/hız ihlali yaparsa ehliyetleri iptal edilir.'
  },
  {
    id: 'c_trf_10',
    category: 'trafik',
    front: 'Durma, duraklama ve park etme arasındaki fark nedir?',
    back: 'Durma: Trafik zorunluluğu (kırmızı ışık, polis).\nDuraklama: Yolcu indirme/bindirme (en fazla 5 dk).\nPark etme: 5 dakikadan uzun bırakma.',
    tip: 'Anahtar kelime: 5 dakikayı geçiyorsa artık "park etme" sayılır.'
  },

  // --- İLK YARDIM (10 Kart) ---
  {
    id: 'c_ilk_1',
    category: 'ilkyardim',
    front: 'Yetişkinlerde Temel Yaşam Desteği (Kalp Masajı / Suni Solunum) oranı ve hızı nedir?',
    back: '30 kalp masajı / 2 suni solunum\nHız: Dakikada 100 bası\nDerinlik: 5 cm',
    tip: 'Çocuklarda göğüs 5 cm (tek elle), bebeklerde 4 cm (iki parmakla) çöktürülür. Oran hepsinde 30:2!'
  },
  {
    id: 'c_ilk_2',
    category: 'ilkyardim',
    front: 'Tam tıkanma (hiç nefes alamama, konuşamama) yaşayan kişiye hangi manevra yapılır?',
    back: 'Heimlich Manevrası (Karına Bası Uygulama)',
    tip: 'Kişi öksürebiliyor veya konuşabiliyorsa "kısmi tıkanma" vardır; sırtına vurulmaz, öksürmeye teşvik edilir!'
  },
  {
    id: 'c_ilk_3',
    category: 'ilkyardim',
    front: 'Araçtan yaralı çıkarılırken omuriliğe zarar vermemek için kullanılan teknik nedir?',
    back: 'Rentek Manevrası',
    tip: 'Sadece patlama/yangın tehlikesi varsa veya yaralının solunumu durmuşsa uygulanır. Baş-boyun-gövde ekseni korunur.'
  },
  {
    id: 'c_ilk_4',
    category: 'ilkyardim',
    front: 'Şok pozisyonu nasıl verilir ve neden yapılır?',
    back: 'Yaralı sırtüstü yatırılır, bacakları 30 cm yukarı kaldırılır ve üstü örtülür.',
    tip: 'Amaç: Beyne ve hayati organlara daha fazla kan gitmesini sağlamaktır. (Kafa travması ve beyin kanaması şüphesinde yapılmaz!)'
  },
  {
    id: 'c_ilk_5',
    category: 'ilkyardim',
    front: 'Koma (yarı yüzükoyun yan yatış) pozisyonu hangi durumda verilir?',
    back: 'Bilinci KAPALI ama solunumu ve nabzı VAR olan yaralılara verilir.',
    tip: 'Amaç: Dilin geriye kaçmasını ve kusmuğun soluk borusunu tıkamasını önlemektir.'
  },
  {
    id: 'c_ilk_6',
    category: 'ilkyardim',
    front: 'Atardamar, toplardamar ve kılcal damar kanamaları nasıl ayırt edilir?',
    back: 'Atardamar: Açık kırmızı, kalp atımıyla fışkırır (En tehlikeli).\nToplardamar: Koyu kırmızı, sızıntı/taşma şeklinde.\nKılcal damar: Küçük kabarcıklar şeklinde.',
    tip: 'Anahtar kelime: "Açık kırmızı + fışkırarak" = Atardamar.'
  },
  {
    id: 'c_ilk_7',
    category: 'ilkyardim',
    front: 'Turnike uygulaması en fazla kaç dakikada bir gevşetilmelidir?',
    back: 'Her 15–20 dakikada bir, 5–10 saniye gevşetilir.',
    tip: 'Turnike sadece uzuv kopması veya durdurulamayan büyük kanamalarda, tek kemikli bölgeye (üst kol / uyluk) uygulanır.'
  },
  {
    id: 'c_ilk_8',
    category: 'ilkyardim',
    front: 'İlk yardımın ABC’si neyi ifade eder?',
    back: 'A: Havayolu açıklığının değerlendirilmesi (Baş geri-çene yukarı)\nB: Solunumun değerlendirilmesi (Bak-Dinle-Hisset, 10 sn)\nC: Dolaşımın değerlendirilmesi',
    tip: 'Solunumu kontrol etmek için Bak-Dinle-Hisset yöntemi tam 10 saniye uygulanır.'
  },
  {
    id: 'c_ilk_9',
    category: 'ilkyardim',
    front: 'Burun kanamasında ilk yardım nasıl olmalıdır?',
    back: 'Kişi oturtulur, başı HAFİF ÖNE eğilir ve burun kanatları 5 dakika sıkılır.',
    tip: 'Tuzak soru: Başı kesinlikle GERİYE yatırmıyoruz! Geriye yatırmak kanın boğaza kaçmasına neden olur.'
  },
  {
    id: 'c_ilk_10',
    category: 'ilkyardim',
    front: 'Kırık, çıkık ve burkulmada ortak temel ilk yardım kuralı nedir?',
    back: 'Bölge kesinlikle düzeltilmeye çalışılmaz; bulunduğu pozisyonda sabitlenir (tespit edilir).',
    tip: 'Burkulmada ek olarak soğuk uygulama yapılır ve bölge kalp seviyesinden yukarı kaldırılır.'
  },

  // --- MOTOR / ARAÇ TEKNİĞİ (10 Kart) ---
  {
    id: 'c_mot_1',
    category: 'motor',
    front: 'Seyir halindeyken hangi 3 ikaz lambasından biri yanarsa araç DERHAL durdurulup kontak kapatılmalıdır?',
    back: '1. Yağ basıncı ikaz lambası\n2. Şarj (akü) ikaz lambası\n3. Motor hararet ikaz lambası',
    tip: 'Ayrıca araçtan yanık kablo kokusu veya yakıt kokusu gelirse de derhal durulup kontak kapatılır.'
  },
  {
    id: 'c_mot_2',
    category: 'motor',
    front: '4 zamanlı motorlarda zamanların doğru sırası nedir?',
    back: '1. Emme\n2. Sıkıştırma\n3. Ateşleme (İş)\n4. Egzoz',
    tip: 'Şifre: E-S-A-E. Benzinlide kıvılcımı BUJİ, dizelde ısınmış havaya yakıtı ENJEKTÖR püskürtür.'
  },
  {
    id: 'c_mot_3',
    category: 'motor',
    front: 'Akünün elektrolit seviyesi plakaların ne kadar üzerinde olmalıdır?',
    back: '1 cm üzerinde olmalıdır. Eksilirse SAF SU eklenir.',
    tip: 'Akü kutup başları sökülürken önce EKSİ (-), takılırken önce ARTI (+) kutup takılır!'
  },
  {
    id: 'c_mot_4',
    category: 'motor',
    front: 'Motor yağı seviyesi kontrol edilirken araç nasıl konumlandırılmalıdır?',
    back: 'Düz bir zeminde, motor durdurulup 4–5 dakika beklendikten sonra kontrol edilir.',
    tip: 'Yağ seviyesi, yağ çubuğundaki iki çizgi (min–max) arasında olmalıdır.'
  },
  {
    id: 'c_mot_5',
    category: 'motor',
    front: 'Motorun çalışma sıcaklığını sabit tutan soğutma sistemi parçası hangisidir?',
    back: 'Termostat',
    tip: 'Radyatör soğutma suyuna depoluk eder, devirdaim pompası suyu dolaştırır, termostat sıcaklığı sabit tutar.'
  },
  {
    id: 'c_mot_6',
    category: 'motor',
    front: 'Lastik hava basıncı normalden AZ veya ÇOK olursa ne olur?',
    back: 'Az olursa: Kenarlardan aşınır, yakıt tüketimi artar.\nÇok olursa: Orta kısımdan aşınır, fren mesafesi uzar ve sürüş konforu düşer.',
    tip: 'Lastikler her araca binişte gözle kontrol edilir; hava basıncı lastikler SOĞUKKEN ölçülür.'
  },
  {
    id: 'c_mot_7',
    category: 'motor',
    front: 'Egzozdan MAVİ duman çıkması neyin işaretidir?',
    back: 'Motorun YAĞ yaktığını gösterir.',
    tip: 'Siyah duman = Yakıt fazla/zengin karışım (hava filtresi tıkalı olabilir). Mavi duman = Motor yağ yakıyor!'
  },
  {
    id: 'c_mot_8',
    category: 'motor',
    front: 'Fren sisteminde ABS’nin temel görevi nedir?',
    back: 'Ani frenlemede tekerleklerin kilitlenmesini önleyerek direksiyon hakimiyetini korumak.',
    tip: 'Sınav tuzağı: ABS’nin asıl amacı fren mesafesini sıfırlamak değil, kızaklamayı önleyip direksiyon kontrolünü sağlamaktır.'
  },
  {
    id: 'c_mot_9',
    category: 'motor',
    front: 'Alternatörün (Şarj dinamosu) görevi nedir?',
    back: 'Mekanik enerjiyi elektrik enerjisine çevirerek aküyü şarj etmek ve aracın elektrik ihtiyacını karşılamak.',
    tip: 'Marş motoru ise tam tersi: Aküdeki elektrik enerjisini hareket (mekanik) enerjisine çevirip motora ilk hareketi verir.'
  },
  {
    id: 'c_mot_10',
    category: 'motor',
    front: 'Antifriz nereye konulur ve görevi nedir?',
    back: 'Motor soğutma suyuna (radyatöre) konulur. Suyun donmasını, paslanmayı ve kireçlenmeyi önler.',
    tip: 'Antifriz sadece kışın değil, pas ve hararete karşı dört mevsim kullanılmalıdır.'
  },

  // --- TRAFİK ADABI (6 Kart) ---
  {
    id: 'c_adb_1',
    category: 'adab',
    front: 'Trafikte "empati" kavramı ne anlama gelir?',
    back: 'Kendini diğer sürücü veya yayaların yerine koyarak onların duygu ve durumlarını anlamaktır.',
    tip: 'Örnek: Su birikintisinden geçerken yayaya su sıçratmamak için yavaşlamak.'
  },
  {
    id: 'c_adb_2',
    category: 'adab',
    front: 'Trafikte "diğergamlık" (fedakârlık) ne demektir?',
    back: 'Kendi hakkından vazgeçerek başkasının yararına davranışta bulunmaktır.',
    tip: 'Örnek: Geçiş hakkı sende olduğu halde yaşlı bir yayanın veya sıkışık yolda diğer aracın geçmesine izin vermek.'
  },
  {
    id: 'c_adb_3',
    category: 'adab',
    front: 'Trafik kurallarına uymayı sadece polis korkusuna bağlamak yerine içselleştirmeye ne denir?',
    back: 'Sorumluluk ve öz denetim (trafik kültürü)',
    tip: 'Kamera veya polis yokken bile kırmızı ışıkta durmak trafik adabının temel göstergesidir.'
  },
  {
    id: 'c_adb_4',
    category: 'adab',
    front: 'Engelli park yerine park etmek hangi temel hak ihlalidir?',
    back: 'Başkalarının (birey) hakkını ihlal etmektir.',
    tip: 'Trafik adabında haklar: Birey hakkı, toplum hakkı, kamu hakkı, yaşam hakkı ve çevre hakkı olarak sınıflanır.'
  },
  {
    id: 'c_adb_5',
    category: 'adab',
    front: 'Trafikte öfke yönetimi için doğru sürücü davranışı nedir?',
    back: 'Derin nefes almak, kışkırtmalara karşılık vermemek ve güvenli sürüşe odaklanmaktır.',
    tip: 'Korna çalmak, selektör yapmak veya el kol hareketi trafikte kazaları ve şiddeti tetikler.'
  },
  {
    id: 'c_adb_6',
    category: 'adab',
    front: 'Kaza yerinden geçerken yavaşlayıp sadece merakla izlemek neden yanlıştır?',
    back: 'Trafiği kilitler, ikinci bir kazaya yol açar ve ambulansın ulaşımını geciktirir (yaşam hakkı ihlali).',
    tip: 'Yardım etmiyorsan durmadan, trafiği aksatmadan güvenli şekilde uzaklaşmalısın.'
  }
];

window.QUIZ_QUESTIONS = [
  // LEVHALAR
  {
    id: 'q_1',
    category: 'levhalar',
    sign: 'duraklamak_park_yasak',
    question: 'Şekildeki trafik işaretini gören sürücü aşağıdakilerden hangisini yapamaz?',
    options: [
      'Aracın hızını azaltmak',
      'Kısa süreli yolcu indirmek için duraklamak',
      'Şerit değiştirmek',
      'Sağ şeritten ilerlemek'
    ],
    correct: 1,
    explanation: 'Çift kırmızı çarpı (X) işareti hem duraklamanın hem de park etmenin yasak olduğunu bildirir; yolcu indirmek için bile durulamaz.'
  },
  {
    id: 'q_2',
    category: 'levhalar',
    sign: 'kontrolsuz_kavsak',
    question: 'Şekildeki tehlike uyarı işaretinin anlamı nedir?',
    options: [
      'Demiryolu hemzemin geçidi',
      'Ana yol - tali yol kavşağı',
      'Kontrolsüz kavşak',
      'Dönel kavşak yaklaşımı'
    ],
    correct: 2,
    explanation: 'Üçgen içinde çarpı (X) işareti yaklaşmakta olan kavşağın kontrolsüz kavşak olduğunu bildirir.'
  },
  {
    id: 'q_3',
    category: 'levhalar',
    sign: 'girisi_olmayan_yol',
    question: 'Şekildeki trafik tanzim işareti sürücüye neyi bildirir?',
    options: [
      'Taşıt trafiğine kapalı yol',
      'Girişi olmayan yol',
      'Park etmek yasaktır',
      'Azami hız sınırı sonu'
    ],
    correct: 1,
    explanation: 'Kırmızı daire içinde beyaz yatay çubuk "Girişi Olmayan Yol" işaretidir.'
  },
  {
    id: 'q_4',
    category: 'levhalar',
    sign: 'sollama_yasak',
    question: 'Şekildeki levhayı gören bir otomobil sürücüsü ne yapmalıdır?',
    options: [
      'Öndeki aracı sollamamalıdır',
      'Sağ şeride park etmelidir',
      'Sadece sol şeritten gitmelidir',
      'Hızını en az 50 km/sa yapmalıdır'
    ],
    correct: 0,
    explanation: 'Kırmızı ve siyah yan yana araç figürü "Öndeki Taşıtı Geçmek Yasaktır" anlamına gelir.'
  },
  {
    id: 'q_5',
    category: 'levhalar',
    sign: 'yol_ver',
    question: 'Ters üçgen şeklindeki bu levha hangi yolda bulunur?',
    options: [
      'Ana yolda',
      'Otoyol girişinde hızlanma şeridinde',
      'Tali yolda',
      'Yaya yolunda'
    ],
    correct: 2,
    explanation: '"Yol Ver" levhası tali yoldan ana yola yaklaşan sürücülerin yol vermesi için tali yola konulur.'
  },
  {
    id: 'q_6',
    category: 'levhalar',
    sign: 'park_yasak',
    question: 'Şekildeki levhanın bulunduğu yerde aşağıdakilerden hangisi serbesttir?',
    options: [
      'Aracı 10 dakika bırakıp gitmek',
      'Gece boyu park etmek',
      'Yolcu indirmek için kısa süreli (5 dk altı) duraklamak',
      'Kaldırıma çıkmak'
    ],
    correct: 2,
    explanation: 'Tek kırmızı çizgi sadece park etmeyi yasaklar; 5 dakikayı geçmeyen yolcu indirme/bindirme (duraklama) yapılabilir.'
  },
  {
    id: 'q_7',
    category: 'levhalar',
    sign: 'mecburi_saga',
    question: 'Şekildeki mavi yuvarlak levha hangi manevraya izin VERMEZ?',
    options: [
      'İleri doğru devam etmeye',
      'Sağa dönmeye',
      'Sola dönmeye',
      'Yavaşlayarak kavşağa girmeye'
    ],
    correct: 2,
    explanation: 'Bu levha "İleri ve Sağa Mecburi Yön" bildirir; sola dönüş yapılamaz.'
  },

  // TRAFİK & ÇEVRE
  {
    id: 'q_8',
    category: 'trafik',
    question: 'Kavşakta geçiş üstünlüğüne sahip ambulans, itfaiye, polis ve sivil savunma araçları aynı anda karşılaşırsa ilk geçiş hakkı kimindir?',
    options: [
      'İtfaiye aracı',
      'Polis aracı',
      'Cankurtaran (Ambulans)',
      'Sivil savunma aracı'
    ],
    correct: 2,
    explanation: 'C-İ-P-S kuralına göre her zaman ilk geçiş hakkı Cankurtaran (Ambulans) ve organ nakil araçlarınındır.'
  },
  {
    id: 'q_9',
    category: 'trafik',
    question: 'Saatte 100 km hızla giden bir otomobilin öndeki araçla arasındaki takip mesafesi en az kaç metre olmalıdır?',
    options: ['30 metre', '40 metre', '50 metre', '60 metre'],
    correct: 2,
    explanation: 'Takip mesafesi hızın metre cinsinden en az yarısıdır: 100 / 2 = 50 metre.'
  },
  {
    id: 'q_10',
    category: 'trafik',
    question: 'Otomobillerin şehirlerarası bölünmüş yollardaki azami hız sınırı kaç km/saattir?',
    options: ['90 km/sa', '100 km/sa', '110 km/sa', '120 km/sa'],
    correct: 2,
    explanation: 'Otomobillerde yerleşim içi 50, çift yönlü 90, bölünmüş yol 110, devlet otoyolu 130 km/saattir.'
  },
  {
    id: 'q_11',
    category: 'trafik',
    question: 'Aralıklı (fasılalı) olarak yanıp sönen KIRMIZI ışık aşağıdakilerden hangisi ile aynı anlamdadır?',
    options: [
      'Yol Ver levhası',
      'DUR levhası',
      'Dikkat levhası',
      'Sola Dönülmez levhası'
    ],
    correct: 1,
    explanation: 'Yanıp sönen kırmızı ışık "DUR" levhası ile aynıdır: araç mutlaka tam durmalı, yol kontrol edildikten sonra geçmelidir.'
  },
  {
    id: 'q_12',
    category: 'trafik',
    question: 'Hususi otomobil sürücüsü için yasal alkol sınırı kaç promildir?',
    options: ['0.20 promil', '0.50 promil', '0.80 promil', '1.00 promil'],
    correct: 1,
    explanation: 'Hususi otomobillerde sınır 0.50 promil, ticari araçlarda ve aday sürücülerde 0.20 promildir.'
  },
  {
    id: 'q_13',
    category: 'trafik',
    question: 'Aday sürücülerin ehliyetleri kaç yıl içinde kaç ceza puanını doldururlarsa iptal edilir?',
    options: [
      '1 yıl – 100 puan',
      '2 yıl – 75 puan',
      '2 yıl – 100 puan',
      '3 yıl – 75 puan'
    ],
    correct: 1,
    explanation: 'Aday sürücülük 2 yıl sürer ve bu sürede 75 ceza puanına ulaşan sürücünün belgesi iptal edilir.'
  },
  {
    id: 'q_14',
    category: 'trafik',
    question: 'Kontrolsüz bir kavşakta bir lastik tekerlekli traktör ile bir otomobil aynı anda karşılaşırsa hangisi diğerine yol vermelidir?',
    options: [
      'Sağda olan geçer',
      'Otomobil traktöre yol verir',
      'Traktör otomobile yol verir',
      'Hızlı olan geçer'
    ],
    correct: 2,
    explanation: 'Lastik tekerlekli traktör ve iş makineleri, kontrolsüz kavşakta konumuna bakılmaksızın diğer motorlu araçlara yol verir.'
  },

  // İLK YARDIM
  {
    id: 'q_15',
    category: 'ilkyardim',
    question: 'Yetişkin bir kazazedeye uygulanan Temel Yaşam Desteğinde kalp masajı / suni solunum oranı nedir?',
    options: ['15 / 2', '20 / 2', '30 / 2', '30 / 5'],
    correct: 2,
    explanation: 'Yetişkin, çocuk ve bebeklerin tamamında kalp masajı / suni solunum oranı 30:2’dir.'
  },
  {
    id: 'q_16',
    category: 'ilkyardim',
    question: 'Yaralıyı araçtan omuriliğine zarar vermeden çıkarmak için kullanılan manevra hangisidir?',
    options: [
      'Heimlich manevrası',
      'Rentek manevrası',
      'İtfaiyeci yöntemi',
      'Altın beşik yöntemi'
    ],
    correct: 1,
    explanation: 'Rentek manevrası, araç içindeki yaralının baş-boyun-gövde eksenini bozmadan dışarı çıkarılmasını sağlar.'
  },
  {
    id: 'q_17',
    category: 'ilkyardim',
    question: 'Açık kırmızı renkte ve kalp atımlarıyla uyumlu fışkırarak akan kanama hangi damara aittir?',
    options: [
      'Toplardamar kanaması',
      'Kılcal damar kanaması',
      'Atardamar kanaması',
      'İç kanama'
    ],
    correct: 2,
    explanation: 'Atardamar kanaması oksijenden zengin olduğu için açık kırmızıdır ve yüksek basınçla fışkırarak akar.'
  },
  {
    id: 'q_18',
    category: 'ilkyardim',
    question: 'Şok pozisyonunda yaralının bacakları yerden kaç santimetre yukarı kaldırılır?',
    options: ['10 cm', '20 cm', '30 cm', '50 cm'],
    correct: 2,
    explanation: 'Şok pozisyonunda bacaklar yaklaşık 30 cm yukarı kaldırılarak hayati organlara kan akışı desteklenir.'
  },
  {
    id: 'q_19',
    category: 'ilkyardim',
    question: 'Burnu kanayan bir kişiye ilk yardımda başı hangi pozisyona getirilmelidir?',
    options: [
      'Tam geriye yaslanmalıdır',
      'Hafif öne eğilmelidir',
      'Sırtüstü yatırılmalıdır',
      'Sağa doğru çevrilmelidir'
    ],
    correct: 1,
    explanation: 'Kanın genze ve soluk borusuna kaçmaması için baş hafif öne eğilir ve burun kanatları 5 dakika sıkılır.'
  },
  {
    id: 'q_20',
    category: 'ilkyardim',
    question: 'Boğazına cisim kaçan, hiç nefes alamayan ve ellerini boğazına götüren kişiye ne uygulanır?',
    options: [
      'Su içirilir',
      'Sırtüstü yatırılır',
      'Heimlich manevrası (karına bası) uygulanır',
      'Öksürmesi beklenir'
    ],
    correct: 2,
    explanation: 'Tam tıkanma belirtileri gösteren kazazedeye derhal Heimlich manevrası uygulanır.'
  },
  {
    id: 'q_21',
    category: 'ilkyardim',
    question: 'Turnike uygulaması sırasında doku ölmesini engellemek için bağ kaç dakikada bir gevşetilir?',
    options: [
      '5 dakikada bir',
      '15–20 dakikada bir',
      '45 dakikada bir',
      'Hiç gevşetilmez'
    ],
    correct: 1,
    explanation: 'Turnike her 15–20 dakikada bir 5–10 saniye gevşetilerek dokuların oksijenlenmesi sağlanır.'
  },

  // MOTOR / ARAÇ TEKNİĞİ
  {
    id: 'q_22',
    category: 'motor',
    question: 'Seyir halindeyken gösterge panelinde YAĞ BASINCI ikaz lambası yanarsa sürücü ne yapmalıdır?',
    options: [
      'Hızını artırıp en yakın servise gitmelidir',
      'Aracı derhal güvenli bir yerde durdurup kontağı kapatmalıdır',
      'Klima ve farları kapatıp yola devam etmelidir',
      'Radyatöre soğuk su eklemelidir'
    ],
    correct: 1,
    explanation: 'Yağ basıncı, şarj veya hararet ikaz lambası yandığında motorun zarar görmemesi için araç derhal durdurulup kontak kapatılır.'
  },
  {
    id: 'q_23',
    category: 'motor',
    question: 'Dört zamanlı motorlarda zamanların doğru sıralaması hangisidir?',
    options: [
      'Emme – Ateşleme – Sıkıştırma – Egzoz',
      'Emme – Sıkıştırma – Ateşleme – Egzoz',
      'Sıkıştırma – Emme – Egzoz – Ateşleme',
      'Ateşleme – Emme – Sıkıştırma – Egzoz'
    ],
    correct: 1,
    explanation: 'Doğru sıra Emme, Sıkıştırma, Ateşleme (İş) ve Egzoz şeklindedir.'
  },
  {
    id: 'q_24',
    category: 'motor',
    question: 'Aküdeki elektrolit seviyesi azalmışsa aşağıdakilerden hangisi ilave edilir?',
    options: [
      'Antifriz',
      'Motor yağı',
      'Saf su',
      'Çeşme suyu'
    ],
    correct: 2,
    explanation: 'Akü elektrolit seviyesi plakaların 1 cm üzerinde olmalı, eksilirse sadece saf su eklenmelidir.'
  },
  {
    id: 'q_25',
    category: 'motor',
    question: 'Motor çalışırken egzozdan MAVİ duman çıkması aşağıdakilerden hangisini gösterir?',
    options: [
      'Motorun yağ yaktığını',
      'Hava filtresinin yeni olduğunu',
      'Akünün zayıfladığını',
      'Fren balatalarının bittiğini'
    ],
    correct: 0,
    explanation: 'Egzozdan mavi duman çıkması motorun yanma odasına yağ kaçtığını (yağ yaktığını) gösterir.'
  },
  {
    id: 'q_26',
    category: 'motor',
    question: 'Lastik hava basıncı normal değerinden ÇOK FAZLA olursa aşağıdakilerden hangisi meydana gelir?',
    options: [
      'Lastikler kenarlardan aşınır',
      'Lastikler orta kısımdan aşınır ve fren mesafesi uzar',
      'Direksiyon çok ağırlaşır',
      'Yakıt tüketimi iki katına çıkar'
    ],
    correct: 1,
    explanation: 'Fazla şişirilen lastiklerin orta kısmı yere daha çok bastığı için ortadan aşınır ve yol tutuşu azalır.'
  },
  {
    id: 'q_27',
    category: 'motor',
    question: 'Motor soğutma suyunun çalışma sıcaklığında sabit kalmasını sağlayan parça hangisidir?',
    options: ['Buji', 'Alternatör', 'Termostat', 'Krank mili'],
    correct: 2,
    explanation: 'Termostat, motor soğutma suyunun ideal çalışma sıcaklığında sabit kalmasını sağlar.'
  },

  // TRAFİK ADABI
  {
    id: 'q_28',
    category: 'adab',
    question: 'Yağmurlu havada yol kenarında bekleyen yayaya su sıçratmamak için yavaşlayan sürücü hangi değeri sergilemiştir?',
    options: ['Bencillik', 'Empati ve nezaket', 'Sabırsızlık', 'Sorumsuzluk'],
    correct: 1,
    explanation: 'Kendini yayanın yerine koyarak zarar vermemek empati ve trafik adabının temel örneğidir.'
  },
  {
    id: 'q_29',
    category: 'adab',
    question: 'Geçiş hakkı kendisinde olmasına rağmen dar yolda zorlanan yaşlı bir sürücüye yol vermek hangi kavramla açıklanır?',
    options: ['Diğergamlık (Feragat)', 'Kural ihlali', 'Öfke kontrolsüzlüğü', 'Trafik magandalığı'],
    correct: 0,
    explanation: 'Kendi hakkından başkası yararına vazgeçmeye diğergamlık (fedakârlık) denir.'
  },
  {
    id: 'q_30',
    category: 'adab',
    question: 'Aşağıdakilerden hangisi trafikte öfke yönetimi açısından DOĞRU bir davranıştır?',
    options: [
      'Hata yapan sürücünün önüne kırarak tepki vermek',
      'Uzun süre kornaya basmak',
      'Sakin kalıp güvenli takip mesafesini koruyarak yola devam etmek',
      'Camı açıp tartışmaya girmek'
    ],
    correct: 2,
    explanation: 'Trafikte öfke karşılık vermekle büyür; sakin kalmak ve güvenli sürüşe odaklanmak en doğru davranıştır.'
  },

  // --- EK 30 MEB SORUSU (TOPLAM 60 ÖZGÜN SORU HAVUZU) ---
  // LEVHALAR & TRAFİK (+12)
  {
    id: 'q_31',
    category: 'levhalar',
    sign: 'okul_gecidi',
    question: 'Şekildeki tehlike uyarı levhasına yaklaşan sürücü aşağıdakilerden hangisini yapmalıdır?',
    options: [
      'Hızını artırarak geçitten çabuk geçmelidir',
      'Hızını azaltmalı, geçitteki öğrencilere ilk geçiş hakkını vermelidir',
      'Korna çalarak öğrencileri uyarmalıdır',
      'Öndeki aracı sollamalıdır'
    ],
    correct: 1,
    explanation: 'Okul geçidi levhasını gören sürücü yavaşlamalı, öndeki aracı geçmemeli ve öğrencilere ilk geçiş hakkını vermelidir.'
  },
  {
    id: 'q_32',
    category: 'levhalar',
    sign: 'iki_yonlu_trafik',
    question: 'Şekildeki trafik işaret levhasının anlamı nedir?',
    options: [
      'Tek yönlü yol',
      'İki yönlü trafik',
      'Bölünmüş yol başlangıcı',
      'Önceliği olan yön'
    ],
    correct: 1,
    explanation: 'Üçgen içinde zıt yönlü iki ok, yolun ilerisinde trafiğin iki yönlü aktığını (karşıdan araç gelebileceğini) bildirir.'
  },
  {
    id: 'q_33',
    category: 'levhalar',
    sign: 'ana_yol_tali_yol',
    question: 'Şekildeki "Ana Yol - Tali Yol Kavşağı" işareti hangi yola konulur?',
    options: ['Tali yola', 'Ana yola', 'Otoyol çıkışına', 'Yaya yoluna'],
    correct: 1,
    explanation: 'Ana yol-tali yol kavşağı levhası ana yola konulur ve sürücüye geçiş hakkının kendisinde olduğunu bildirir.'
  },
  {
    id: 'q_34',
    category: 'levhalar',
    sign: 'dur',
    question: 'Şekildeki levhayı gören bir sürücü yol tamamen boş olsa dahi ne yapmalıdır?',
    options: [
      'Yavaşlayarak durmadan geçmelidir',
      'Mutlaka tam durmalı, yolu kontrol ettikten sonra geçmelidir',
      'Sadece korna çalıp devam etmelidir',
      'Dörtlü ikaz lambalarını yakmalıdır'
    ],
    correct: 1,
    explanation: 'DUR levhasında yol boş görünse bile tekerleklerin tam olarak durması zorunludur.'
  },
  {
    id: 'q_35',
    category: 'levhalar',
    sign: 'kaygan_yol',
    question: 'Şekildeki levhanın bulunduğu kesimde sürücü aşağıdakilerden hangisinden kaçınmalıdır?',
    options: [
      'Hızını azaltmaktan',
      'Takip mesafesini artırmaktan',
      'Ani fren ve sert direksiyon hareketlerinden',
      'Dikkatli ve yavaş ilerlemekten'
    ],
    correct: 2,
    explanation: 'Kaygan yolda ani fren ve sert direksiyon aracın savrulmasına (patinaj/kızaklama) neden olur.'
  },
  {
    id: 'q_36',
    category: 'levhalar',
    sign: 'azami_hiz_50',
    question: 'Şekildeki trafik tanzim işareti sürücüye neyi bildirir?',
    options: [
      'En az 50 km/sa hızla gidileceğini',
      '50 metre sonra kavşak olduğunu',
      'Saatte 50 km hızın aşılmaması gerektiğini',
      'Takip mesafesinin 50 metre olduğunu'
    ],
    correct: 2,
    explanation: 'Kırmızı çerçeveli daire içindeki sayı, o yol kesiminde aşılamayacak azami (en yüksek) hız sınırını bildirir.'
  },
  {
    id: 'q_37',
    category: 'trafik',
    question: 'Geceleyin araçların kısa hüzmeli ve uzun hüzmeli farları sırasıyla en az kaç metre önünü aydınlatacak şekilde ayarlanmalıdır?',
    options: [
      'Kısa: 15 m – Uzun: 50 m',
      'Kısa: 25 m – Uzun: 100 m',
      'Kısa: 40 m – Uzun: 120 m',
      'Kısa: 50 m – Uzun: 150 m'
    ],
    correct: 1,
    explanation: 'Kısa hüzmeli farlar 25 metre, uzun hüzmeli farlar ise 100 metre ileriyi aydınlatmalıdır.'
  },
  {
    id: 'q_38',
    category: 'trafik',
    question: 'Geceleyin yerleşim yeri dışında karşı yönden gelen araçla karşılaşmada hangi ışıklar yakılmalıdır?',
    options: [
      'Uzağı gösteren (uzun) farlar',
      'Yakını gösteren (kısa) farlar',
      'Sadece park lambaları',
      'Dörtlü ikaz lambaları'
    ],
    correct: 1,
    explanation: 'Karşıdan gelen sürücünün gözünü kamaştırmamak için yakını gösteren (kısa) farlara geçilmelidir.'
  },
  {
    id: 'q_39',
    category: 'trafik',
    question: 'Tehlikeli madde taşıyan araçların hızları ne olursa olsun öndeki araçla aralarındaki takip mesafesi en az kaç metre olmalıdır?',
    options: ['20 metre', '30 metre', '50 metre', '80 metre'],
    correct: 2,
    explanation: 'Tehlikeli madde taşıyan araçlar yerleşim yeri dışında öndeki aracı en az 50 metre mesafeden takip etmek zorundadır.'
  },
  {
    id: 'q_40',
    category: 'trafik',
    question: 'Trafik ışığında KIRMIZI ışık ile birlikte yanan SARI ışık sürücüye neyi bildirir?',
    options: [
      'Yolun trafiğe kapanmak üzere olduğunu',
      'Yolun trafiğe açılmak üzere olduğunu (harekete hazırlan)',
      'Sadece sağa dönülebileceğini',
      'Işıkların arızalı olduğunu'
    ],
    correct: 1,
    explanation: 'Kırmızı ile birlikte yanan sarı ışık yeşil ışığın yanmak üzere olduğunu ve sürücünün harekete hazırlanması gerektiğini bildirir.'
  },
  {
    id: 'q_41',
    category: 'trafik',
    question: 'Aksine bir işaret yoksa otoyollarda motorlu araçların uyması gereken ASGARİ (en düşük) hız sınırı kaç km/saattir?',
    options: ['30 km/sa', '40 km/sa', '50 km/sa', '60 km/sa'],
    correct: 1,
    explanation: 'Otoyollarda asgari hız sınırı 40 km/saattir; bundan yavaş gitmek tehlike oluşturur.'
  },
  {
    id: 'q_42',
    category: 'trafik',
    question: 'Kavşaklara yaklaşırken yerleşim yeri içinde ve dışında sırasıyla kaç metre mesafede şerit değiştirmek yasaktır?',
    options: [
      'İçinde 15 m – Dışında 50 m',
      'İçinde 30 m – Dışında 150 m',
      'İçinde 50 m – Dışında 100 m',
      'İçinde 100 m – Dışında 200 m'
    ],
    correct: 1,
    explanation: 'Kavşaklara yaklaşırken yerleşim yeri içinde 30 m, yerleşim yeri dışında 150 m kala şerit değiştirilmez.'
  },

  // İLK YARDIM (+7)
  {
    id: 'q_43',
    category: 'ilkyardim',
    question: 'Bilinci kapalı ancak solunumu ve nabzı düzenli olan bir kazazedeye hangi pozisyon verilmelidir?',
    options: [
      'Şok pozisyonu',
      'Koma (yarı yüzükoyun yan yatış) pozisyonu',
      'Dik oturma pozisyonu',
      'Yüzüstü düz yatış'
    ],
    correct: 1,
    explanation: 'Bilinci kapalı ama solunumu olan yaralıya dilin soluk borusunu tıkamaması için koma (yan yatış) pozisyonu verilir.'
  },
  {
    id: 'q_44',
    category: 'ilkyardim',
    question: 'İlk yardımın B aşamasında "Bak-Dinle-Hisset" yöntemi ile kazazedenin solunumu kaç saniye boyunca kontrol edilir?',
    options: ['3 saniye', '5 saniye', '10 saniye', '30 saniye'],
    correct: 2,
    explanation: 'Solunumun varlığı Bak-Dinle-Hisset yöntemi ile tam 10 saniye boyunca değerlendirilir.'
  },
  {
    id: 'q_45',
    category: 'ilkyardim',
    question: 'Bebeklerde kalp masajı uygulanırken göğüs kemiği iki parmakla kaç santimetre aşağı çökecek şekilde bası yapılır?',
    options: ['2 cm', '4 cm', '6 cm', '8 cm'],
    correct: 1,
    explanation: 'Yetişkin ve çocuklarda 5 cm, bebeklerde ise iki parmakla 4 cm çökecek şekilde kalp masajı uygulanır.'
  },
  {
    id: 'q_46',
    category: 'ilkyardim',
    question: 'Boğazına yabancı cisim kaçan ancak öksürebilen ve konuşabilen kişiye ne yapılmalıdır?',
    options: [
      'Hemen sırtına sertçe vurulmalıdır',
      'Su içirilmelidir',
      'Dokunulmadan öksürmeye teşvik edilmelidir',
      'Hemen Heimlich manevrası yapılmalıdır'
    ],
    correct: 2,
    explanation: 'Öksürebilen kişi "kısmi tıkanma" yaşıyordur; sırtına vurulmaz, öksürmeye teşvik edilir.'
  },
  {
    id: 'q_47',
    category: 'ilkyardim',
    question: 'Kırık şüphesi bulunan bir kazazedeye yapılacak en doğru ilk yardım uygulaması hangisidir?',
    options: [
      'Kırık kemik elle düzeltilmeye çalışılır',
      'Bölge sıcak su ile ovulur',
      'Kırık bölge hareket ettirilmeden bulunduğu pozisyonda tespit edilir (sabitlenir)',
      'Kazazede hemen yürütülür'
    ],
    correct: 2,
    explanation: 'Kırık, çıkık ve burkulmalarda bölge kesinlikle yerine oturtulmaya çalışılmaz; bulunduğu pozisyonda sabitlenir.'
  },
  {
    id: 'q_48',
    category: 'ilkyardim',
    question: 'Bilinci açık ve delici göğüs yaralanması olan bir kazazedeye hangi pozisyon verilmelidir?',
    options: [
      'Yarı oturur pozisyon',
      'Şok pozisyonu',
      'Yüzüstü yatış pozisyonu',
      'Baş aşağı pozisyon'
    ],
    correct: 0,
    explanation: 'Delici göğüs yaralanmalarında solunumu rahatlatmak için kazazedeye yarı oturur pozisyon verilir.'
  },
  {
    id: 'q_49',
    category: 'ilkyardim',
    question: 'Kısa süreli bayılma yaşayan ve kusması olmayan bir kişiye hangi pozisyon verilmesi uygundur?',
    options: [
      'Sırtüstü yatırılıp bacakları 30 cm yukarı kaldırılır',
      'Ayakta bekletilip yüzüne soğuk su çarpılır',
      'Koşması istenir',
      'Yüzüstü yatırılır'
    ],
    correct: 0,
    explanation: 'Bayılmada beyne kan akışını hızlandırmak için kişi sırtüstü yatırılıp ayakları 30 cm kaldırılır.'
  },

  // MOTOR / ARAÇ TEKNİĞİ (+6)
  {
    id: 'q_50',
    category: 'motor',
    sign: 'aku_lambasi',
    question: 'Araç seyir halindeyken gösterge panelinde şekildeki kırmızı ikaz lambası yanarsa ne yapılmalıdır?',
    options: [
      'Yola normal şekilde devam edilir',
      'Araç derhal güvenli bir yerde durdurulup kontak kapatılır',
      'Klima son seviyede açılır',
      'Sadece farlar kapatılır'
    ],
    correct: 1,
    explanation: 'Şarj (akü) ikaz lambası akünün şarj olmadığını (ör. V kayışının koptuğunu) bildirir; araç derhal durdurulup kontak kapatılmalıdır.'
  },
  {
    id: 'q_51',
    category: 'motor',
    sign: 'hararet_lambasi',
    question: 'Gösterge panelinde şekildeki kırmızı ikaz lambasının yanması aşağıdakilerden hangisini bildirir?',
    options: [
      'Yakıtın bitmek üzere olduğunu',
      'Motor soğutma suyu sıcaklığının (hararetin) aşırı yükseldiğini',
      'Fren balatalarının aşındığını',
      'El freninin çekili olduğunu'
    ],
    correct: 1,
    explanation: 'Termometre ve dalga sembolü motor hararet lambasıdır; yanarsa motoru korumak için araç derhal durdurulmalıdır.'
  },
  {
    id: 'q_52',
    category: 'motor',
    sign: 'uzun_far',
    question: 'Gösterge panelinde şekildeki mavi ikaz lambasının yanması hangi ışığın açık olduğunu gösterir?',
    options: [
      'Kısa hüzmeli farların',
      'Arka sis lambasının',
      'Uzun hüzmeli farların',
      'Park lambalarının'
    ],
    correct: 2,
    explanation: 'Düz yatay ışık çizgileri bulunan mavi sembol uzun hüzmeli farların açık olduğunu gösterir.'
  },
  {
    id: 'q_53',
    category: 'motor',
    question: 'Dizel motorlarda sıkıştırılarak ısınan havanın üzerine motorini püskürten parça hangisidir?',
    options: ['Buji', 'Enjektör', 'Distribütör', 'Karbüratör'],
    correct: 1,
    explanation: 'Benzinli motorlarda ateşlemeyi buji yaparken, dizel motorlarda yakıtı silindire enjektör püskürtür.'
  },
  {
    id: 'q_54',
    category: 'motor',
    question: 'Aracın elektrik devresinde kısa devre olduğunda akımı keserek yangın çıkmasını önleyen parça hangisidir?',
    options: ['Marş motoru', 'Alternatör', 'Sigorta', 'Konjektör'],
    correct: 2,
    explanation: 'Sigorta, aşırı akım veya kısa devre anında eriyerek devreyi keser ve elektrik tesisatını korur.'
  },
  {
    id: 'q_55',
    category: 'motor',
    question: 'Motor soğutma suyunun donmasını, paslanmayı ve kireçlenmeyi önlemek için soğutma sistemine ne eklenir?',
    options: ['Saf su', 'Antifriz', 'Hidrolik yağı', 'Asitli su'],
    correct: 1,
    explanation: 'Antifriz, dört mevsim boyunca motor soğutma sistemini donmaya, paslanmaya ve hararete karşı korur.'
  },

  // TRAFİK ADABI (+5)
  {
    id: 'q_56',
    category: 'adab',
    question: 'Trafik kurallarına sadece polis veya radar varken değil, her koşulda gönüllü uymak hangi kavramı ifade eder?',
    options: [
      'Ceza korkusu',
      'Sorumluluk ve öz denetim',
      'Sabırsızlık',
      'Bencillik'
    ],
    correct: 1,
    explanation: 'Denetim yokken bile kurallara uymak trafik kültürünün ve öz denetimin temel göstergesidir.'
  },
  {
    id: 'q_57',
    category: 'adab',
    question: 'Engelli sürücüler için ayrılmış park alanına aracını park eden bir sürücü temel olarak hangi hakkı ihlal etmiş olur?',
    options: [
      'Birey (başkalarının) hakkını',
      'Doğa hakkını',
      'Sadece kendi hakkını',
      'Hiçbir hakkı ihlal etmez'
    ],
    correct: 0,
    explanation: 'Engelli park yerini işgal etmek, o alana ihtiyaç duyan engelli bireylerin temel kullanım hakkını ihlal etmektir.'
  },
  {
    id: 'q_58',
    category: 'adab',
    question: 'Kaza yerinden geçerken yardım etmeyeceği halde yavaşlayıp merakla izlemek aşağıdakilerden hangisine yol açar?',
    options: [
      'Trafiğin daha hızlı akmasına',
      'Ambulansın olay yerine ulaşmasının gecikmesine ve ikinci kaza riskine',
      'Yaralıların daha çabuk iyileşmesine',
      'Yakıt tasarrufuna'
    ],
    correct: 1,
    explanation: 'Merak yüzünden yavaşlamak yolu kilitler, ikinci kazalara sebep olur ve ambulansın geçişini geciktirir.'
  },
  {
    id: 'q_59',
    category: 'adab',
    question: 'Trafikte diğer sürücüleri korna, selektör veya el-kol hareketleriyle paniğe sevk etmek nasıl değerlendirilir?',
    options: [
      'Güvenli sürüş tekniği',
      'Trafik adabına aykırı saldırgan sürüş davranışı',
      'Empati göstergesi',
      'Diğergamlık örneği'
    ],
    correct: 1,
    explanation: 'Diğer yol kullanıcılarını taciz etmek veya paniğe sokmak trafik adabına aykırıdır ve kazaları tetikler.'
  },
  {
    id: 'q_60',
    category: 'adab',
    question: 'Aracının egzoz ve periyodik bakımlarını zamanında yaptırarak gereksiz kirliliği önleyen sürücü hangi hakka saygı göstermiştir?',
    options: [
      'Çevre ve doğa hakkına',
      'Sadece yakıt istasyonu hakkına',
      'Hız üstünlüğü hakkına',
      'Geçiş üstünlüğü hakkına'
    ],
    correct: 0,
    explanation: 'Egzoz emisyonunu ve gürültüyü azaltmak çevre ve doğa hakkına saygının bir parçasıdır.'
  }
];
