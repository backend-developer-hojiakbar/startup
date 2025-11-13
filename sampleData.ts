import { AnalysisResult } from './types';

export const sampleAnalysisResult: AnalysisResult = {
  id: 'demo-12345',
  projectName: "NavoAI",
  industry: "EdTech / AI",
  successScore: 785,
  summary: "NavoAI - O'zbekiston bozori uchun mo'ljallangan, sun'iy intellektga asoslangan innovatsion ta'lim platformasi. Loyiha kuchli texnologik asosga va bozorga kirish strategiyasiga ega, ammo jamoani kengaytirish va raqobatchilardan ustunlikni ta'minlash muhim vazifadir.",
  criteria: [
    { name: "Team", score: 85, weight: 20, reasoning: "Jamoa kuchli texnik tajribaga ega, ammo biznesni rivojlantirish va marketing sohasida bo'shliqlar mavjud." },
    { name: "Market Size & Fit", score: 90, weight: 15, reasoning: "O'zbekistonda EdTech bozori jadal o'sib bormoqda va AI-ga asoslangan yechimlarga talab yuqori." },
    { name: "Product-Market Fit", score: 80, weight: 15, reasoning: "Mahsulot bozorning asosiy ehtiyojlarini qondiradi, ammo foydalanuvchi tajribasini (UX) yanada takomillashtirish kerak." },
    { name: "Business Model", score: 75, weight: 10, reasoning: "Obunaga asoslangan model yaxshi tanlov, ammo narxlarni optimallashtirish va qo'shimcha daromad manbalarini o'rganish lozim." },
    { name: "Competitive Advantage (Moat)", score: 70, weight: 10, reasoning: "AI algoritmlari va mahalliy kontent ustunlik beradi, ammo bu ustunlikni uzoq muddatda saqlab qolish qiyin bo'lishi mumkin." },
    { name: "Scalability", score: 85, weight: 5, reasoning: "Platforma arxitekturasi kengayish uchun qulay, Markaziy Osiyo bozorlariga chiqish potentsiali mavjud." },
    { name: "Financial Viability", score: 65, weight: 5, reasoning: "Dastlabki moliyalashtirish mavjud, ammo keyingi bosqichlar uchun aniq reja va prognozlar talab etiladi." },
    { name: "Go-to-Market Strategy", score: 80, weight: 10, reasoning: "Raqamli marketing va ta'lim muassasalari bilan hamkorlik yaxshi strategiya, ammo uning amaliy ijrosi muhim." },
    { name: "Uzbekistan Market Context", score: 90, weight: 5, reasoning: "Loyiha O'zbekiston ta'lim tizimining o'ziga xos xususiyatlarini va tilini chuqur hisobga olgan." },
    { name: "Execution Risk", score: 65, weight: 5, reasoning: "Tez o'zgaruvchan AI texnologiyalari va bozor sharoitlariga moslashishda qiyinchiliklar bo'lishi mumkin." },
  ],
  swot: {
    strengths: ["Innovatsion AI texnologiyasi", "Mahalliylashtirilgan kontent", "Tajribali texnik jamoa"],
    weaknesses: ["Marketing va sotuvlar bo'yicha tajriba yetishmasligi", "Brendning hali tanilmaganligi", "Foydalanuvchilarni jalb qilish xarajatlari"],
    opportunities: ["Raqamli ta'limga talabning ortishi", "Korporativ sektor uchun maxsus yechimlar yaratish", "Markaziy Osiyo bozorlariga chiqish"],
    threats: ["Yangi raqobatchilarning paydo bo'lishi", "AI texnologiyalarining tez eskirishi", "Ma'lumotlar xavfsizligi bilan bog'liq xavflar"],
  },
  redFlags: ["Biznesni rivojlantirish bo'yicha yetakchining yo'qligi", "Keyingi 18 oy uchun moliyaviy prognozlarning noaniqligi"],
  recommendations: [
    {
      title: "Marketing va sotuvlar bo'yicha mutaxassisni jamoaga jalb qilish",
      steps: [
        "Vakansiya uchun aniq talablarni (job description) ishlab chiqish.",
        "LinkedIn va mahalliy IT portallarida e'lon berish.",
        "Nomzodlar bilan suhbat o'tkazishda amaliy keys-topshiriqlardan foydalanish."
      ]
    },
    {
      title: "Mahsulotning MVP versiyasini tezroq ishga tushirib, bozor reaksiyasini o'rganish",
      steps: [
        "Eng muhim 1-2 ta funksiyani aniqlab, faqat ularni MVP ga kiritish.",
        "Beta-test uchun 50-100 kishilik foydalanuvchilar guruhini shakllantirish.",
        "Foydalanuvchilardan fikr-mulohazalarni yig'ish uchun aniq mexanizm (so'rovnomalar, intervyular) yaratish."
      ]
    },
    {
      title: "Potentsial investorlar uchun moliyaviy modelni batafsil ishlab chiqish",
      steps: [
        "Keyingi 3 yil uchun daromadlar va xarajatlar prognozini tuzish.",
        "Asosiy metrikalar (CAC, LTV, Churn rate) bo'yicha hisob-kitoblarni amalga oshirish.",
        "Bir nechta senariy (optimistik, realistik, pessimistik) uchun moliyaviy prognozlarni tayyorlash."
      ]
    }
  ],
  competitorAnalysis: {
    summary: "Bozorda bir nechta an'anaviy ta'lim markazlari va onlayn kurslar mavjud, ammo AI-ga asoslangan individual yondashuv NavoAI uchun asosiy ustunlik bo'lishi mumkin.",
    comparison: [
      { feature: "Individual yondashuv", userStartup: "AI-ga asoslangan to'liq avtomatlashtirilgan", competitors: "Asosan o'qituvchiga bog'liq" },
      { feature: "Narxi", userStartup: "O'rtacha (obuna)", competitors: "Yuqori (har bir kurs uchun)" },
    ],
  },
  goToMarketStrategy: {
    targetAudience: "Oliy o'quv yurtlariga kirish imtihonlariga tayyorlanayotgan abituriyentlar va maktab o'quvchilari.",
    marketingChannels: ["Ijtimoiy tarmoqlar (Instagram, Telegram)", "Ta'lim muassasalari bilan hamkorlik", "YouTube orqali foydali kontent marketingi"],
    initialSteps: ["Telegramda kanal ochib, foydali testlar va maslahatlar berish", "Bir nechta maktablar bilan pilot loyiha ishga tushirish", "Beta-versiyani 100 nafar foydalanuvchi uchun ochish"],
  },
  pitchDeckContent: [
    { slideNumber: 1, title: "Muqova", content: ["Loyiha nomi: NavoAI", "Slogan: Ta'limdagi shaxsiy yo'ldoshingiz"] },
    { slideNumber: 2, title: "Muammo", content: ["Abituriyentlar uchun individual yondashuvning yetishmasligi", "Repetitorlarning yuqori narxi"] },
  ],
  financialProjections: {
    summary: "Loyiha birinchi yilda 5000 nafar pullik foydalanuvchini jalb qilishni va ikkinchi yilda o'z-o'zini qoplash nuqtasiga chiqishni rejalashtirmoqda.",
    keyMetrics: [{ metric: "Mijozni jalb qilish narxi (CAC)", value: "$5", explanation: "Dastlabki marketing kampaniyalari asosida hisoblangan." }],
    revenueForecast: [{ year: 1, revenue: "$150,000" }, { year: 2, revenue: "$500,000" }],
  },
  mvpRoadmap: {
    summary: "MVP 3 oy ichida ishga tushirilishi rejalashtirilgan bo'lib, asosiy e'tibor matematika va fizika fanlariga qaratiladi.",
    phases: [
      { phase: 1, title: "Asosiy funksionallik", features: ["Test yechish", "AI-tavsiyalar"], goal: "Mahsulotning yashovchanligini tekshirish" },
    ],
  },
  teamAssessment: {
    summary: "Jamoa 3 kishidan iborat: 2 nafar dasturchi (AI/Backend) va 1 nafar mahsulot menejeri. Asosiy bo'shliqlar marketing va dizayn yo'nalishlarida.",
    keyStrengths: ["Sun'iy intellekt sohasida chuqur texnik bilim", "Mahsulotni rivojlantirish tajribasi"],
    potentialGaps: ["Marketing strategiyasi", "UI/UX dizayn", "Sotuvlar"],
    recommendedHires: ["Marketing menejeri", "UI/UX dizayner (autsors/frilans)"],
  },
  marketAnalysis: {
    summary: "O'zbekistonda har yili 1 milliondan ortiq abituriyent OTMlarga hujjat topshiradi. Bu esa EdTech loyihalari uchun katta bozor imkoniyatini yaratadi.",
    marketSize: { tam: "$50M", sam: "$20M", som: "$2M (birinchi 2 yilda)" },
    trends: ["Onlayn ta'limning ommalashuvi", "Mobil qurilmalar orqali o'qish"],
    uzbekistanContext: "Hukumat tomonidan raqamli ta'limni qo'llab-quvvatlash dasturlari mavjud.",
  },
  investorMatching: [
      { name: "UzVC", type: "Venchur Fondi", reasoning: "EdTech startaplariga aktiv sarmoya kiritadi.", focus: "Seed, Pre-seed" },
      { name: "Startup Angels Tashkent", type: "Farishta Investorlar Klubi", reasoning: "Dastlabki bosqichdagi loyihalarni qo'llab-quvvatlaydi.", focus: "Pre-seed" },
  ],
  moatAnalysis: {
      summary: "Haqiqiy raqobatbardosh ustunlik (moat) bir nechta himoya qatlamini qurish orqali yaratiladi. Asosiy strategiya: (1) O'quv markazlari bilan chuqur integratsiya qilish orqali ekotizim yaratish, (2) foydalanuvchilar o'rtasida tarmoq effektini (network effects) kuchaytirish, va (3) to'plangan ma'lumotlar asosida shaxsiylashtirishni chuqurlashtirib, platformadan ketishni 'og'riqli' qilish (high switching costs).",
      moatStrengthScore: 7,
      scenarios: [
          {
              scenario: "Yirik xalqaro kompaniya (masalan, Yandex) bozorga o'xshash mahsulot bilan kirsa.",
              impact: "Yuqori. Katta marketing byudjeti va mavjud brend bilan tezda bozor ulushini egallashi mumkin.",
              recommendation: "O'quv markazlari bilan eksklyuziv B2B hamkorlikni yo'lga qo'ying, ularga o'quvchilarini kuzatish uchun maxsus panel (dashboard) taklif qiling. Bu ularni sizning ekotizimingizga 'bog'laydi' va raqobatchiga o'tishni qiyinlashtiradi."
          },
          {
              scenario: "Yangi mahalliy startap asosiy funksiyalarni ko'chirib, arzonroq narx taklif qilsa.",
              impact: "O'rta. Narxga sezgir segmentni yo'qotish xavfi mavjud.",
              recommendation: "Platformada ijtimoiy funksiyalarni (guruhlarda test ishlash, reytinglar, forumlar) joriy qiling. Foydalanuvchilar o'z do'stlari va hamjamiyati uchun platformada qolsin (network effect). Bu narx omilining ta'sirini kamaytiradi."
          },
          {
              scenario: "Foydalanuvchilar bir necha oylik foydalanishdan so'ng platformani tark etsa (high churn rate).",
              impact: "Yuqori. Bu obunaga asoslangan biznes modelning barqarorligiga jiddiy putur yetkazadi.",
              recommendation: "Har bir foydalanuvchi uchun uzoq muddatli, shaxsiy 'bilim grafigi'ni yarating. Foydalanuvchi qancha ko'p ishlatsa, platforma uning bilimini shuncha yaxshi tushunsin. Platformadan ketish - o'zining bir necha oylik mehnati va shaxsiy ma'lumotlaridan voz kechish degani bo'lishi kerak (switching cost)."
          }
      ]
  },
  financialStressTest: [
      { scenario: "Foydalanuvchilarni jalb qilish narxi 2 barobar oshsa", impact: "Moliyaviy zaxiralar tez tugaydi.", recommendation: "Kamxarj marketing kanallariga (SMM, kontent-marketing) e'tiborni kuchaytirish." },
      { scenario: "Asosiy raqobatchi o'xshash xizmatni 6 oy davomida bepul taqdim etsa", impact: "Yangi foydalanuvchilarni jalb qilish keskin qiyinlashadi, mavjud mijozlarning bir qismi yo'qolishi mumkin.", recommendation: "Mahsulotning noyob qiymat taklifiga (UVP) e'tiborni kuchaytirish. Sodiqlik dasturini ishga tushirish va mavjud foydalanuvchilar hamjamiyatini mustahkamlash." },
      { scenario: "Kutilmaganda asosiy AI xizmati provayderi narxlarini 50% ga oshirsa", impact: "Mahsulot tannarxi oshadi, bu esa foyda marjasini kamaytiradi yoki narxlarni oshirishga majbur qiladi.", recommendation: "Xarajatlarni optimallashtirish, muqobil AI provayderlarini doimiy o'rganib borish va kichikroq, ixtisoslashgan modellarni ishlab chiqishni ko'rib chiqish." }
  ],
  benchmarking: [
      { metric: "Foydalanuvchining o'rtacha umr (LTV)", value: "$60", comparison: "Sohadagi o'rtacha ko'rsatkichdan 15% past.", insight: "Foydalanuvchilarni uzoqroq muddatga saqlab qolish strategiyalarini ishlab chiqish kerak." }
  ],
  partnerRecommendations: [
      { category: "Ta'lim", partnerName: "Xususiy o'quv markazlari", reasoning: "O'z o'quvchilariga platformani tavsiya qilishlari orqali mijozlar oqimini ta'minlash." }
  ],
  grantOpportunities: [
      { name: "IT Park Grant Program", provider: "IT Park Uzbekistan", description: "Istiqbolli IT loyihalari uchun moliyaviy qo'llab-quvvatlash.", link: "https://it-park.uz" }
  ],
  landingPageCopy: {
      headline: "Imtihonlarga AI bilan samarali tayyorlaning",
      subheadline: "NavoAI - har bir abituriyent uchun shaxsiy repetitor. O'z bilim darajangizni aniqlang va individual reja asosida shug'ullaning.",
      valueProposition: ["Sizning kuchli va zaif tomonlaringizni aniqlaydigan aqlli tahlil", "Har bir mavzu bo'yicha shaxsiy tavsiyalar", "Minglab testlar va video darslar bazasi"],
      callToAction: "Bepul sinab ko'rish"
  },
  contentCalendar: [
      { day: "Dushanba", platform: "Instagram", postIdea: "Haftalik maqsad qo'yish", sampleCaption: "Bu hafta qaysi fandan nechta mavzu o'tishni reja qildingiz? Kommentariyada yozib qoldiring!" }
  ],
  leanCanvas: {
      problem: ["Samarasiz guruhli darslar", "Qimmat repetitorlar"],
      solution: ["AI asosida individual o'quv rejasi", "Hamyonbop narx"],
      keyMetrics: ["Aktiv foydalanuvchilar soni (DAU/MAU)", "Konversiya darajasi"],
      uniqueValueProposition: ["Har bir o'quvchi uchun shaxsiylashtirilgan ta'lim tajribasi"],
      unfairAdvantage: ["O'zbek tilidagi ma'lumotlar asosida o'rgatilgan noyob AI modeli"],
      channels: ["Ijtimoiy tarmoqlar", "O'quv markazlari"],
      customerSegments: ["Abituriyentlar", "Yuqori sinf o'quvchilari"],
      costStructure: ["Server xarajatlari", "Ish haqi", "Marketing"],
      revenueStreams: ["Oylik/Yillik obuna"],
  },
  timestamp: new Date().toISOString(),
};