// Karayolları standartlarına uygun temiz vektör (SVG) trafik levhaları
window.TRAFFIC_SIGNS = {
  dur: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="DUR Levhası">
      <polygon points="37,8 83,8 112,37 112,83 83,112 37,112 8,83 8,37" fill="#DC2626" stroke="#FFFFFF" stroke-width="5"/>
      <polygon points="39,12 81,12 108,39 108,81 81,108 39,108 12,81 12,39" fill="none" stroke="#DC2626" stroke-width="2"/>
      <text x="60" y="71" text-anchor="middle" fill="#FFFFFF" font-family="Arial, sans-serif" font-weight="900" font-size="32" letter-spacing="1">DUR</text>
    </svg>`,

  yol_ver: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Yol Ver Levhası">
      <polygon points="10,16 110,16 60,106" fill="#FFFFFF" stroke="#DC2626" stroke-width="11" stroke-linejoin="round"/>
    </svg>`,

  girisi_olmayan_yol: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Girişi Olmayan Yol">
      <circle cx="60" cy="60" r="52" fill="#DC2626"/>
      <rect x="20" y="49" width="80" height="22" rx="3" fill="#FFFFFF"/>
    </svg>`,

  tasit_trafigine_kapali: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Taşıt Trafiğine Kapalı Yol">
      <circle cx="60" cy="60" r="50" fill="#FFFFFF" stroke="#DC2626" stroke-width="13"/>
    </svg>`,

  saga_donulmez: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Sağa Dönülmez">
      <circle cx="60" cy="60" r="50" fill="#FFFFFF" stroke="#DC2626" stroke-width="11"/>
      <path d="M44 86 V54 Q44 42 56 42 H76" fill="none" stroke="#111827" stroke-width="9" stroke-linecap="round"/>
      <polygon points="73,30 92,42 73,54" fill="#111827"/>
      <line x1="25" y1="25" x2="95" y2="95" stroke="#DC2626" stroke-width="10" stroke-linecap="round"/>
    </svg>`,

  sola_donulmez: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Sola Dönülmez">
      <circle cx="60" cy="60" r="50" fill="#FFFFFF" stroke="#DC2626" stroke-width="11"/>
      <path d="M76 86 V54 Q76 42 64 42 H44" fill="none" stroke="#111827" stroke-width="9" stroke-linecap="round"/>
      <polygon points="47,30 28,42 47,54" fill="#111827"/>
      <line x1="25" y1="25" x2="95" y2="95" stroke="#DC2626" stroke-width="10" stroke-linecap="round"/>
    </svg>`,

  u_donusu_yasak: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="U Dönüşü Yapılmaz">
      <circle cx="60" cy="60" r="50" fill="#FFFFFF" stroke="#DC2626" stroke-width="11"/>
      <path d="M76 86 V50 A16 16 0 0 0 44 50 V72" fill="none" stroke="#111827" stroke-width="9" stroke-linecap="round"/>
      <polygon points="32,68 44,86 56,68" fill="#111827"/>
      <line x1="25" y1="25" x2="95" y2="95" stroke="#DC2626" stroke-width="10" stroke-linecap="round"/>
    </svg>`,

  azami_hiz_50: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Azami Hız Sınırlaması 50">
      <circle cx="60" cy="60" r="50" fill="#FFFFFF" stroke="#DC2626" stroke-width="12"/>
      <text x="60" y="75" text-anchor="middle" fill="#111827" font-family="Arial, sans-serif" font-weight="900" font-size="44">50</text>
    </svg>`,

  sollama_yasak: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Öndeki Taşıtı Geçmek Yasaktır">
      <circle cx="60" cy="60" r="50" fill="#FFFFFF" stroke="#DC2626" stroke-width="11"/>
      <rect x="26" y="55" width="28" height="17" rx="4" fill="#DC2626"/>
      <path d="M30 55 L34 44 H46 L50 55 Z" fill="#DC2626"/>
      <rect x="34" y="47" width="12" height="6" rx="1.5" fill="#FFFFFF"/>
      <rect x="29" y="71" width="6" height="6" rx="2" fill="#DC2626"/>
      <rect x="45" y="71" width="6" height="6" rx="2" fill="#DC2626"/>
      <rect x="66" y="55" width="28" height="17" rx="4" fill="#111827"/>
      <path d="M70 55 L74 44 H86 L90 55 Z" fill="#111827"/>
      <rect x="74" y="47" width="12" height="6" rx="1.5" fill="#FFFFFF"/>
      <rect x="69" y="71" width="6" height="6" rx="2" fill="#111827"/>
      <rect x="85" y="71" width="6" height="6" rx="2" fill="#111827"/>
    </svg>`,

  park_yasak: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Park Etmek Yasaktır">
      <circle cx="60" cy="60" r="50" fill="#1D4ED8" stroke="#DC2626" stroke-width="12"/>
      <line x1="25" y1="25" x2="95" y2="95" stroke="#DC2626" stroke-width="12"/>
    </svg>`,

  duraklamak_park_yasak: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Duraklamak ve Park Etmek Yasaktır">
      <circle cx="60" cy="60" r="50" fill="#1D4ED8" stroke="#DC2626" stroke-width="12"/>
      <line x1="25" y1="25" x2="95" y2="95" stroke="#DC2626" stroke-width="11"/>
      <line x1="95" y1="25" x2="25" y2="95" stroke="#DC2626" stroke-width="11"/>
    </svg>`,

  kaygan_yol: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Kaygan Yol">
      <polygon points="60,12 110,102 10,102" fill="#FFFFFF" stroke="#DC2626" stroke-width="10" stroke-linejoin="round"/>
      <rect x="46" y="49" width="28" height="13" rx="3" fill="#111827"/>
      <path d="M50 49 L53 40 H67 L70 49 Z" fill="#111827"/>
      <rect x="54" y="42.5" width="12" height="5" rx="1" fill="#FFFFFF"/>
      <rect x="49" y="61" width="5" height="5" rx="1.5" fill="#111827"/>
      <rect x="66" y="61" width="5" height="5" rx="1.5" fill="#111827"/>
      <path d="M51 69 C42 75 58 83 45 93" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
      <path d="M69 69 C60 75 76 83 63 93" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
    </svg>`,

  yaya_gecidi: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Yaya Geçidi">
      <polygon points="60,12 110,102 10,102" fill="#FFFFFF" stroke="#DC2626" stroke-width="10" stroke-linejoin="round"/>
      <circle cx="60" cy="46" r="6" fill="#111827"/>
      <path d="M60 53 L58 70 L50 86 M58 70 L68 86 M60 56 L49 66 M60 56 L70 65" stroke="#111827" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <line x1="34" y1="93" x2="46" y2="93" stroke="#111827" stroke-width="4"/>
      <line x1="54" y1="93" x2="66" y2="93" stroke="#111827" stroke-width="4"/>
      <line x1="74" y1="93" x2="86" y2="93" stroke="#111827" stroke-width="4"/>
    </svg>`,

  kontrolsuz_kavsak: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Kontrolsüz Kavşak">
      <polygon points="60,12 110,102 10,102" fill="#FFFFFF" stroke="#DC2626" stroke-width="10" stroke-linejoin="round"/>
      <line x1="45" y1="54" x2="75" y2="84" stroke="#111827" stroke-width="9" stroke-linecap="round"/>
      <line x1="75" y1="54" x2="45" y2="84" stroke="#111827" stroke-width="9" stroke-linecap="round"/>
    </svg>`,

  donel_kavsak: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Dönel Kavşak Yaklaşımı">
      <polygon points="60,12 110,102 10,102" fill="#FFFFFF" stroke="#DC2626" stroke-width="10" stroke-linejoin="round"/>
      <g transform="translate(60,72)">
        <path d="M-12,-14 A18,18 0 0,1 14,-11" fill="none" stroke="#111827" stroke-width="5.5" stroke-linecap="round"/>
        <polygon points="10,-18 20,-8 8,-5" fill="#111827"/>
        <path d="M17,2 A18,18 0 0,1 0,18" fill="none" stroke="#111827" stroke-width="5.5" stroke-linecap="round"/>
        <polygon points="5,12 -6,19 4,24" fill="#111827"/>
        <path d="M-12,13 A18,18 0 0,1 -16,-6" fill="none" stroke="#111827" stroke-width="5.5" stroke-linecap="round"/>
        <polygon points="-22,-2 -15,-14 -10,-2" fill="#111827"/>
      </g>
    </svg>`,

  mecburi_saga: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="İleri ve Sağa Mecburi Yön">
      <circle cx="60" cy="60" r="52" fill="#1D4ED8"/>
      <line x1="48" y1="92" x2="48" y2="34" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>
      <polygon points="34,42 48,22 62,42" fill="#FFFFFF"/>
      <path d="M48 66 H78" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>
      <polygon points="72,53 94,66 72,79" fill="#FFFFFF"/>
    </svg>`,

  okul_gecidi: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Okul Geçidi">
      <polygon points="60,12 110,102 10,102" fill="#FFFFFF" stroke="#DC2626" stroke-width="10" stroke-linejoin="round"/>
      <circle cx="51" cy="52" r="5.5" fill="#111827"/>
      <path d="M51 59 L49 76 L43 92 M49 76 L56 92 M51 63 L42 72 M51 63 L60 70" stroke="#111827" stroke-width="4" stroke-linecap="round" fill="none"/>
      <circle cx="71" cy="58" r="4.8" fill="#111827"/>
      <path d="M71 64 L70 79 L64 92 M70 79 L76 92 M71 68 L62 72 M71 68 L79 76" stroke="#111827" stroke-width="3.6" stroke-linecap="round" fill="none"/>
    </svg>`,

  iki_yonlu_trafik: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="İki Yönlü Trafik">
      <polygon points="60,12 110,102 10,102" fill="#FFFFFF" stroke="#DC2626" stroke-width="10" stroke-linejoin="round"/>
      <line x1="49" y1="88" x2="49" y2="54" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
      <polygon points="40,59 49,43 58,59" fill="#111827"/>
      <line x1="71" y1="52" x2="71" y2="85" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
      <polygon points="62,79 71,95 80,79" fill="#111827"/>
    </svg>`,

  ana_yol_tali_yol: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Ana Yol Tali Yol Kavşağı">
      <polygon points="60,12 110,102 10,102" fill="#FFFFFF" stroke="#DC2626" stroke-width="10" stroke-linejoin="round"/>
      <polygon points="60,38 70,54 64,54 64,92 56,92 56,54 50,54" fill="#111827"/>
      <rect x="37" y="69" width="46" height="7" rx="2" fill="#111827"/>
    </svg>`,

  aku_lambasi: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Şarj / Akü İkaz Lambası">
      <rect x="8" y="8" width="104" height="104" rx="22" fill="#111827"/>
      <rect x="24" y="42" width="72" height="46" rx="6" fill="none" stroke="#EF4444" stroke-width="6"/>
      <rect x="34" y="33" width="14" height="9" rx="2" fill="#EF4444"/>
      <rect x="72" y="33" width="14" height="9" rx="2" fill="#EF4444"/>
      <line x1="35" y1="65" x2="49" y2="65" stroke="#EF4444" stroke-width="5" stroke-linecap="round"/>
      <line x1="71" y1="65" x2="85" y2="65" stroke="#EF4444" stroke-width="5" stroke-linecap="round"/>
      <line x1="78" y1="58" x2="78" y2="72" stroke="#EF4444" stroke-width="5" stroke-linecap="round"/>
    </svg>`,

  hararet_lambasi: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Motor Hararet İkaz Lambası">
      <rect x="8" y="8" width="104" height="104" rx="22" fill="#111827"/>
      <line x1="60" y1="26" x2="60" y2="68" stroke="#EF4444" stroke-width="7" stroke-linecap="round"/>
      <circle cx="60" cy="72" r="9" fill="#EF4444"/>
      <line x1="60" y1="36" x2="74" y2="36" stroke="#EF4444" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="60" y1="47" x2="74" y2="47" stroke="#EF4444" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="60" y1="58" x2="74" y2="58" stroke="#EF4444" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M26 88 Q35 81 44 88 T62 88 T80 88 T94 88" fill="none" stroke="#EF4444" stroke-width="5" stroke-linecap="round"/>
    </svg>`,

  uzun_far: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Uzun Hüzmeli Far İkaz Lambası">
      <rect x="8" y="8" width="104" height="104" rx="22" fill="#111827"/>
      <path d="M58 35 C79 35 92 46 92 60 C92 74 79 85 58 85 Z" fill="none" stroke="#3B82F6" stroke-width="6" stroke-linejoin="round"/>
      <line x1="25" y1="42" x2="48" y2="42" stroke="#3B82F6" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="25" y1="54" x2="48" y2="54" stroke="#3B82F6" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="25" y1="66" x2="48" y2="66" stroke="#3B82F6" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="25" y1="78" x2="48" y2="78" stroke="#3B82F6" stroke-width="5.5" stroke-linecap="round"/>
    </svg>`,

  kisa_far: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Kısa Hüzmeli Far İkaz Lambası">
      <rect x="8" y="8" width="104" height="104" rx="22" fill="#111827"/>
      <path d="M58 35 C79 35 92 46 92 60 C92 74 79 85 58 85 Z" fill="none" stroke="#10B981" stroke-width="6" stroke-linejoin="round"/>
      <line x1="26" y1="48" x2="48" y2="40" stroke="#10B981" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="26" y1="60" x2="48" y2="52" stroke="#10B981" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="26" y1="72" x2="48" y2="64" stroke="#10B981" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="26" y1="84" x2="48" y2="76" stroke="#10B981" stroke-width="5.5" stroke-linecap="round"/>
    </svg>`,

  yag_lambasi: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Yağ Basıncı İkaz Lambası">
      <rect x="8" y="8" width="104" height="104" rx="22" fill="#111827"/>
      <path d="M26 56 L36 48 H64 L78 58 L92 52 L96 58 L74 76 H38 L26 62 Z" fill="none" stroke="#EF4444" stroke-width="5.5" stroke-linejoin="round"/>
      <line x1="48" y1="48" x2="48" y2="39" stroke="#EF4444" stroke-width="5" stroke-linecap="round"/>
      <line x1="40" y1="39" x2="56" y2="39" stroke="#EF4444" stroke-width="5" stroke-linecap="round"/>
      <path d="M95 66 Q99 74 95 79 Q91 74 95 66 Z" fill="#EF4444"/>
    </svg>`,

  el_freni: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="El Freni ve Fren Sistemi İkaz Lambası">
      <rect x="8" y="8" width="104" height="104" rx="22" fill="#111827"/>
      <circle cx="60" cy="60" r="24" fill="none" stroke="#EF4444" stroke-width="6"/>
      <path d="M30 38 A36 36 0 0 0 30 82" fill="none" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/>
      <path d="M90 38 A36 36 0 0 1 90 82" fill="none" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/>
      <line x1="60" y1="46" x2="60" y2="62" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/>
      <circle cx="60" cy="72" r="3.8" fill="#EF4444"/>
    </svg>`,

  emniyet_kemeri: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Emniyet Kemeri İkaz Lambası">
      <rect x="8" y="8" width="104" height="104" rx="22" fill="#111827"/>
      <circle cx="62" cy="31" r="9.5" fill="#EF4444"/>
      <path d="M40 88 L46 47 C47 42 52 40 57 42 L68 48 L79 70 L90 70 C94 70 96 74 95 78 L88 88 Z" fill="#EF4444" opacity="0.22"/>
      <path d="M36 44 L42 86 H84" fill="none" stroke="#EF4444" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M52 48 L50 74 H76 L86 90" fill="none" stroke="#EF4444" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="46" y1="45" x2="77" y2="78" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round"/>
    </svg>`,

  motor_ariza: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Motor Arıza İkaz Lambası">
      <rect x="8" y="8" width="104" height="104" rx="22" fill="#111827"/>
      <path d="M36 48 H48 V40 H72 V48 H84 V56 H92 V74 H84 V82 H44 L36 74 V48 Z" fill="none" stroke="#F59E0B" stroke-width="5.5" stroke-linejoin="round"/>
      <line x1="48" y1="33" x2="72" y2="33" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
      <line x1="24" y1="53" x2="24" y2="71" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
      <line x1="24" y1="62" x2="36" y2="62" stroke="#F59E0B" stroke-width="5"/>
    </svg>`,

  yaya_giremez: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Yaya Giremez">
      <circle cx="60" cy="60" r="50" fill="#FFFFFF" stroke="#DC2626" stroke-width="11"/>
      <circle cx="60" cy="36" r="7" fill="#111827"/>
      <path d="M60 44 L58 64 L48 86 M58 64 L70 86 M60 49 L46 61 M60 49 L74 60" stroke="#111827" stroke-width="6" stroke-linecap="round" fill="none"/>
      <line x1="25" y1="25" x2="95" y2="95" stroke="#DC2626" stroke-width="10" stroke-linecap="round"/>
    </svg>`,

  korna_yasak: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Sesli İkaz Cihazı Kullanmak Yasaktır">
      <circle cx="60" cy="60" r="50" fill="#FFFFFF" stroke="#DC2626" stroke-width="11"/>
      <g transform="rotate(-14 60 60)">
        <rect x="26" y="55" width="9" height="12" rx="3" fill="#111827"/>
        <path d="M34 58 H62 L87 42 V80 L62 64 H34 Z" fill="#111827"/>
        <path d="M45 64 C45 77 65 77 65 64" fill="none" stroke="#111827" stroke-width="5.5" stroke-linecap="round"/>
        <ellipse cx="88" cy="61" rx="3.5" ry="19" fill="#111827"/>
      </g>
      <line x1="25" y1="25" x2="95" y2="95" stroke="#DC2626" stroke-width="9.5" stroke-linecap="round"/>
    </svg>`,

  hiz_siniri_sonu: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Azami Hız Sınırlaması Sonu 50">
      <defs>
        <clipPath id="clipHizSonu">
          <circle cx="60" cy="60" r="47"/>
        </clipPath>
      </defs>
      <circle cx="60" cy="60" r="50" fill="#FFFFFF" stroke="#111827" stroke-width="6"/>
      <text x="60" y="75" text-anchor="middle" fill="#6B7280" font-family="Arial, sans-serif" font-weight="900" font-size="42">50</text>
      <g clip-path="url(#clipHizSonu)">
        <line x1="20" y1="100" x2="100" y2="20" stroke="#111827" stroke-width="4.5"/>
        <line x1="13" y1="93" x2="93" y2="13" stroke="#111827" stroke-width="3.5"/>
        <line x1="27" y1="107" x2="107" y2="27" stroke="#111827" stroke-width="3.5"/>
      </g>
      <circle cx="60" cy="60" r="50" fill="none" stroke="#111827" stroke-width="6"/>
    </svg>`,

  hemzemin_gecit: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Kontrolsüz Demiryolu Hemzemin Geçidi">
      <polygon points="60,12 110,102 10,102" fill="#FFFFFF" stroke="#DC2626" stroke-width="10" stroke-linejoin="round"/>
      <rect x="42" y="68" width="38" height="15" rx="2.5" fill="#111827"/>
      <rect x="65" y="57" width="15" height="13" rx="2" fill="#111827"/>
      <rect x="68" y="60" width="9" height="6" rx="1" fill="#FFFFFF"/>
      <rect x="46" y="57" width="7" height="12" rx="1" fill="#111827"/>
      <polygon points="36,83 42,74 42,83" fill="#111827"/>
      <circle cx="48" cy="86" r="4.8" fill="#111827"/>
      <circle cx="60" cy="86" r="4.8" fill="#111827"/>
      <circle cx="73" cy="86" r="5.5" fill="#111827"/>
      <circle cx="52" cy="51" r="3.2" fill="#4B5563"/>
      <circle cx="58" cy="46" r="4" fill="#6B7280"/>
      <circle cx="65" cy="43" r="3.5" fill="#9CA3AF"/>
    </svg>`,

  kamyon_giremez: `
    <svg viewBox="0 0 120 120" class="sign-svg" aria-label="Kamyon Giremez">
      <circle cx="60" cy="60" r="50" fill="#FFFFFF" stroke="#DC2626" stroke-width="11"/>
      <rect x="28" y="45" width="42" height="27" rx="3" fill="#111827"/>
      <path d="M72 52 H85 L92 61 V72 H72 Z" fill="#111827"/>
      <circle cx="40" cy="76" r="6" fill="#111827"/>
      <circle cx="80" cy="76" r="6" fill="#111827"/>
      <rect x="75" y="55" width="9" height="7" fill="#FFFFFF"/>
    </svg>`
};
