export type LanguageCode = 'uz' | 'uzc' | 'ru' | 'en';

export const languages: Record<LanguageCode, string> = {
  uz: "O‘zbekcha (Lotin)",
  uzc: "Ўзбекча (Кирилл)",
  ru: "Русский",
  en: "English",
};

const templateHtmlUz = `<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <title>SUCCESS SCORE AI - Startap Tahlili Uchun Shablon</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; line-height: 1.6; color: #333; background-color: #fdfdfd; margin: 0; padding: 0; }
        .container { width: 100%; max-width: 800px; margin: 20px auto; padding: 40px; border: 1px solid #e0e0e0; background-color: #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
        h1, h2, h3 { color: #0056b3; border-bottom: 2px solid #0056b3; padding-bottom: 8px; margin-top: 30px; }
        h1 { text-align: center; border-bottom: none; font-size: 2.5em; margin-bottom: 20px; }
        .header-sub { text-align: center; color: #555; font-style: italic; margin-bottom: 40px; }
        p, li { font-size: 16px; color: #444; }
        .placeholder { background-color: #f0f8ff; border-left: 4px solid #007bff; padding: 15px; margin: 15px 0; color: #555; font-style: italic; border-radius: 4px; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
        th, td { border: 1px solid #ddd; padding: 12px 15px; text-align: left; }
        th { background-color: #f2f8fc; color: #0056b3; font-weight: bold; }
        tbody tr:nth-child(even) { background-color: #f9f9f9; }
        .section-intro { color: #666; margin-bottom: 20px; padding: 15px; background-color: #f9f9f9; border-radius: 5px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>SUCCESS SCORE AI</h1>
        <p class="header-sub">Startap Tahlili Uchun Zamonaviy Shablon</p>

        <p class="section-intro"><strong>Yo'riqnoma:</strong> Iltimos, har bir bo'lim uchun iloji boricha batafsil ma'lumot bering. Qanchalik ko'p va aniq ma'lumot taqdim etsangiz, sun'iy intellekt tahlili shunchalik chuqur va foydali bo'ladi. <i>[Yozuvli]</i> qismlar o'rniga o'z ma'lumotlaringizni kiriting.</p>
        
        <h2>1. ASOSIY MA'LUMOTLAR</h2>
        <table><tbody>
            <tr><th>Loyiha Nomi</th><td><p class="placeholder">[Loyiha nomini kiriting]</p></td></tr>
            <tr><th>Soha / Sektor</th><td><p class="placeholder">[Masalan, FinTech, EdTech, AgriTech, SaaS]</p></td></tr>
            <tr><th>Bir Jumlada Xulosa</th><td><p class="placeholder">[Startapingiz nima bilan shug'ullanishini qisqa va jozibali tarzda ta'riflang.]</p></td></tr>
        </tbody></table>

        <h2>2. MUAMMO VA YECHIM</h2>
        <h3>Muammo</h3>
        <p class="placeholder">[Qanday aniq muammoni hal qilmoqdasiz? Bu muammo kim uchun dolzarb? Ular hozirda bu muammoni qanday muqobil yo'llar bilan hal qilmoqda?]</p>
        <h3>Yechim</h3>
        <p class="placeholder">[Sizning mahsulotingiz/xizmatingiz bu muammoni qanday hal qiladi? Raqobatchilardan farqli o'laroq, sizning yechimingizning noyobligi nimada? Asosiy qiymat taklifingizni (Unique Value Proposition) ta'riflang.]</p>
        
        <h2>3. JAMOANGIZ</h2>
        <table><thead><tr><th>Ism-sharif</th><th>Lavozim</th><th>Asosiy Tajriba va Mas'uliyatlar</th></tr></thead>
        <tbody>
            <tr><td><p class="placeholder">[Asoschi 1]</p></td><td><p class="placeholder">[CEO/CTO]</p></td><td><p class="placeholder">[Masalan: 5 yillik dasturlash tajribasi, AI modellarini yaratish]</p></td></tr>
            <tr><td><p class="placeholder">[Asoschi 2]</p></td><td><p class="placeholder">[CMO/COO]</p></td><td><p class="placeholder">[Masalan: Marketingda 7 yillik tajriba, biznesni rivojlantirish]</p></td></tr>
        </tbody></table>
        <h3>Jamoaning umumiy kuchli va zaif tomonlari</h3>
        <p class="placeholder">[Jamoangizning umumiy kuchli tomonlari (masalan, texnik ekspertiza, sohani tushunish) va hozirgi bo'shliqlar (masalan, marketing, sotuvlar, moliya) haqida yozing.]</p>
        
        <h2>4. BOZOR TAHLILI</h2>
        <h3>Maqsadli Auditoriya</h3>
        <p class="placeholder">[Ideal mijozingizni (persona) batafsil tasvirlab bering: yoshi, kasbi, qiziqishlari, ehtiyojlari, "og'riqlari".]</p>
        <h3>Bozor Hajmi</h3>
        <table><thead><tr><th>Bozor segmenti</th><th>Hajmi (USD)</th><th>Hisoblash manbasi/metodi</th></tr></thead>
        <tbody>
            <tr><td><strong>TAM</strong> (Umumiy Mavjud Bozor)</td><td><p class="placeholder">[$XX Mln]</p></td><td><p class="placeholder">[Masalan, Jahon banki hisoboti, sohaviy tadqiqotlar]</p></td></tr>
            <tr><td><strong>SAM</strong> (Xizmat Ko'rsatiladigan Bozor)</td><td><p class="placeholder">[$XX Mln]</p></td><td><p class="placeholder">[Masalan, O'zbekiston/M.Osiyo bozoridagi segment ulushi]</p></td></tr>
            <tr><td><strong>SOM</strong> (Erishish Mumkin Bo'lgan Bozor)</td><td><p class="placeholder">[$X Mln (dastlabki 3 yilda)]</p></td><td><p class="placeholder">[Masalan, marketing strategiyasi va byudjetiga asoslangan realistik prognoz]</p></td></tr>
        </tbody></table>
        
        <h2>5. MAHSULOT / XIZMAT</h2>
        <h3>Mahsulot Tavsifi</h3>
        <p class="placeholder">[Mahsulotingiz qanday ishlaydi? Foydalanuvchi nuqtai nazaridan asosiy xususiyatlari nimalardan iborat? Rivojlanish bosqichi qanday (G'oya, Prototip, MVP)?]</p>
        
        <h2>6. BIZNES MODEL VA MOLIYA</h2>
        <h3>Daromad Modeli</h3>
        <p class="placeholder">[Qanday qilib pul ishlaysiz? (Masalan, Freemium, Oylik/Yillik obuna, komissiya, reklama). Narxlaringizni va nima uchun shunday ekanligini tushuntiring.]</p>
        <h3>Asosiy Xarajatlar</h3>
        <p class="placeholder">[Asosiy xarajatlaringiz nimalardan iborat? (Masalan, Ish haqi, marketing, serverlar, ofis ijarasi).]</p>

        <h2>7. RAQOBAT TAHLILI</h2>
        <table><thead><tr><th>Raqobatchi</th><th>Ularning yechimi</th><th>Sizning ustunligingiz</th></tr></thead>
        <tbody>
            <tr><td><p class="placeholder">[Asosiy raqobatchi 1]</p></td><td><p class="placeholder">[Ular muammoni qanday hal qiladi?]</p></td><td><p class="placeholder">[Nima uchun sizning yechimingiz yaxshiroq?]</p></td></tr>
            <tr><td><p class="placeholder">[Bilvosita raqobatchi 2]</p></td><td><p class="placeholder">[Mavjud muqobil yechimlar]</p></td><td><p class="placeholder">[Nima uchun mijozlar sizni tanlashi kerak?]</p></td></tr>
        </tbody></table>
        <h3>Noyob Ustunlik (Moat)</h3>
        <p class="placeholder">[Sizning raqobatchilar osonlikcha ko'chira olmaydigan noyob, himoyalangan ustunligingiz nima? (Masalan, patentlangan texnologiya, kuchli brend, tarmoq effekti, eksklyuziv hamkorlik).]</p>
        
        <h2>8. BOZORGA KIRISH STRATEGIYASI</h2>
        <h3>Marketing va Sotuv Kanallari</h3>
        <p class="placeholder">[Maqsadli mijozlaringizga qanday yetib borasiz? (Masalan, Raqamli marketing (SMM, SEO), kontent marketing, B2B sotuvlar, hamkorlik dasturlari).]</p>
        <h3>Dastlabki Qadamlar</h3>
        <p class="placeholder">[Birinchi 100 yoki 1000 mijozni jalb qilish uchun aniq rejangiz qanday?]</p>
    </div>
</body>
</html>`;

const templateHtmlUzs = `<!DOCTYPE html>
<html lang="uz-cyrl">
<head>
    <meta charset="UTF-8">
    <title>SUCCESS SCORE AI - Стартап Таҳлили Учун Шаблон</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; line-height: 1.6; color: #333; background-color: #fdfdfd; margin: 0; padding: 0; }
        .container { width: 100%; max-width: 800px; margin: 20px auto; padding: 40px; border: 1px solid #e0e0e0; background-color: #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
        h1, h2, h3 { color: #0056b3; border-bottom: 2px solid #0056b3; padding-bottom: 8px; margin-top: 30px; }
        h1 { text-align: center; border-bottom: none; font-size: 2.5em; margin-bottom: 20px; }
        .header-sub { text-align: center; color: #555; font-style: italic; margin-bottom: 40px; }
        p, li { font-size: 16px; color: #444; }
        .placeholder { background-color: #f0f8ff; border-left: 4px solid #007bff; padding: 15px; margin: 15px 0; color: #555; font-style: italic; border-radius: 4px; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
        th, td { border: 1px solid #ddd; padding: 12px 15px; text-align: left; }
        th { background-color: #f2f8fc; color: #0056b3; font-weight: bold; }
        tbody tr:nth-child(even) { background-color: #f9f9f9; }
        .section-intro { color: #666; margin-bottom: 20px; padding: 15px; background-color: #f9f9f9; border-radius: 5px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>SUCCESS SCORE AI</h1>
        <p class="header-sub">Стартап Таҳлили Учун Замонавий Шаблон</p>

        <p class="section-intro"><strong>Йўриқнома:</strong> Илтимос, ҳар бир бўлим учун иложи борича батафсил маълумот беринг. Қанчалик кўп ва аниқ маълумот тақдим этсангиз, сунъий интеллект таҳлили шунчалик чуқур ва фойдали бўлади. <i>[Ёзувли]</i> қисмлар ўрнига ўз маълумотларингизни киритинг.</p>
        
        <h2>1. АСОСИЙ МАЪЛУМОТЛАР</h2>
        <table><tbody>
            <tr><th>Лойиҳа Номи</th><td><p class="placeholder">[Лойиҳа номини киритинг]</p></td></tr>
            <tr><th>Соҳа / Сектор</th><td><p class="placeholder">[Масалан, FinTech, EdTech, AgriTech, SaaS]</p></td></tr>
            <tr><th>Бир Жумлада Хулоса</th><td><p class="placeholder">[Стартапингиз нима билан шуғулланишини қисқа ва жозибали тарзда таърифланг.]</p></td></tr>
        </tbody></table>

        <h2>2. МУАММО ВА ЕЧИМ</h2>
        <h3>Муаммо</h3>
        <p class="placeholder">[Қандай аниқ муаммони ҳал қилмоқдасиз? Бу муаммо ким учун долзарб? Улар ҳозирда бу муаммони қандай муқобил йўллар билан ҳал қилмоқда?]</p>
        <h3>Ечим</h3>
        <p class="placeholder">[Сизнинг маҳсулотингиз/хизматингиз бу муаммони қандай ҳал қилади? Рақобатчилардан фарқли ўлароқ, сизнинг ечимингизнинг ноёблиги нимада? Асосий қиймат таклифингизни (Unique Value Proposition) таърифланг.]</p>
        
        <h2>3. ЖАМОАНГИЗ</h2>
        <table><thead><tr><th>Исм-шариф</th><th>Лавозим</th><th>Асосий Тажриба ва Масъулиятлар</th></tr></thead>
        <tbody>
            <tr><td><p class="placeholder">[Асосчи 1]</p></td><td><p class="placeholder">[CEO/CTO]</p></td><td><p class="placeholder">[Масалан: 5 йиллик дастурлаш тажрибаси, АИ моделларини яратиш]</p></td></tr>
            <tr><td><p class="placeholder">[Асосчи 2]</p></td><td><p class="placeholder">[CMO/COO]</p></td><td><p class="placeholder">[Масалан: Маркетингда 7 йиллик тажриба, бизнесни ривожлантириш]</p></td></tr>
        </tbody></table>
        <h3>Жамоанинг умумий кучли ва заиф томонлари</h3>
        <p class="placeholder">[Жамоангизнинг умумий кучли томонлари (масалан, техник экспертиза, соҳани тушуниш) ва ҳозирги бўшлиқлар (масалан, маркетинг, сотувлар, молия) ҳақида ёзинг.]</p>
        
        <h2>4. БОЗОР ТАҲЛИЛИ</h2>
        <h3>Мақсадли Аудитория</h3>
        <p class="placeholder">[Идеал мижозингизни (персона) батафсил тасвирлаб беринг: ёши, касби, қизиқишлари, эҳтиёжлари, "оғриқлари".]</p>
        <h3>Бозор Ҳажми</h3>
        <table><thead><tr><th>Бозор сегменти</th><th>Ҳажми (USD)</th><th>Ҳисоблаш манбаси/методи</th></tr></thead>
        <tbody>
            <tr><td><strong>TAM</strong> (Умумий Мавжуд Бозор)</td><td><p class="placeholder">[$XX Млн]</p></td><td><p class="placeholder">[Масалан, Жаҳон банки ҳисоботи, соҳавий тадқиқотлар]</p></td></tr>
            <tr><td><strong>SAM</strong> (Хизмат Кўрсатиладиган Бозор)</td><td><p class="placeholder">[$XX Млн]</p></td><td><p class="placeholder">[Масалан, Ўзбекистон/М.Осиё бозоридаги сегмент улуши]</p></td></tr>
            <tr><td><strong>SOM</strong> (Эришиш Мумкин Бўлган Бозор)</td><td><p class="placeholder">[$X Млн (дастлабки 3 йилда)]</p></td><td><p class="placeholder">[Масалан, маркетинг стратегияси ва бюджетига асосланган реалистик прогноз]</p></td></tr>
        </tbody></table>
        
        <h2>5. МАҲСУЛОТ / ХИЗМАТ</h2>
        <h3>Маҳсулот Тавсифи</h3>
        <p class="placeholder">[Маҳсулотингиз қандай ишлайди? Фойдаланувчи нуқтаи назаридан асосий хусусиятлари нималардан иборат? Ривожланиш босқичи қандай (Ғоя, Прототип, MVP)?]</p>
        
        <h2>6. БИЗНЕС МОДЕЛ ВА МОЛИЯ</h2>
        <h3>Даромад Модели</h3>
        <p class="placeholder">[Қандай қилиб пул ишлайсиз? (Масалан, Freemium, Ойлик/Йиллик обуна, комиссия, реклама). Нархларингизни ва нима учун шундай эканлигини тушунтиринг.]</p>
        <h3>Асосий Харажатлар</h3>
        <p class="placeholder">[Асосий харажатларингиз нималардан иборат? (Масалан, Иш ҳақи, маркетинг, серверлар, офис ижараси).]</p>

        <h2>7. РАҚОБАТ ТАҲЛИЛИ</h2>
        <table><thead><tr><th>Рақобатчи</th><th>Уларнинг ечими</th><th>Сизнинг устунлигингиз</th></tr></thead>
        <tbody>
            <tr><td><p class="placeholder">[Асосий рақобатчи 1]</p></td><td><p class="placeholder">[Улар муаммони қандай ҳал қилади?]</p></td><td><p class="placeholder">[Нима учун сизнинг ечимингиз яхшироқ?]</p></td></tr>
            <tr><td><p class="placeholder">[Билвосита рақобатчи 2]</p></td><td><p class="placeholder">[Мавжуд муқобил ечимлар]</p></td><td><p class="placeholder">[Нима учун мижозлар сизни танлаши керак?]</p></td></tr>
        </tbody></table>
        <h3>Ноёб Устунлик (Moat)</h3>
        <p class="placeholder">[Сизнинг рақобатчилар осонликча кўчира олмайдиган ноёб, ҳимояланган устунлигингиз нима? (Масалан, патентланган технология, кучли бренд, тармоқ эффекти, эксклюзив ҳамкорлик).]</p>
        
        <h2>8. БОЗОРГА КИРИШ СТРАТЕГИЯСИ</h2>
        <h3>Маркетинг ва Сотув Каналлари</h3>
        <p class="placeholder">[Мақсадли мижозларингизга қандай етиб борасиз? (Масалан, Рақамли маркетинг (SMM, SEO), контент маркетинг, B2B сотувлар, ҳамкорлик дастурлари).]</p>
        <h3>Дастлабки Қадамлар</h3>
        <p class="placeholder">[Биринчи 100 ёки 1000 мижозни жалб қилиш учун аниқ режангиз қандай?]</p>
    </div>
</body>
</html>`;

const templateHtmlRu = `<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>SUCCESS SCORE AI - Шаблон для Анализа Стартапа</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; line-height: 1.6; color: #333; background-color: #fdfdfd; margin: 0; padding: 0; }
        .container { width: 100%; max-width: 800px; margin: 20px auto; padding: 40px; border: 1px solid #e0e0e0; background-color: #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
        h1, h2, h3 { color: #0056b3; border-bottom: 2px solid #0056b3; padding-bottom: 8px; margin-top: 30px; }
        h1 { text-align: center; border-bottom: none; font-size: 2.5em; margin-bottom: 20px; }
        .header-sub { text-align: center; color: #555; font-style: italic; margin-bottom: 40px; }
        p, li { font-size: 16px; color: #444; }
        .placeholder { background-color: #f0f8ff; border-left: 4px solid #007bff; padding: 15px; margin: 15px 0; color: #555; font-style: italic; border-radius: 4px; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
        th, td { border: 1px solid #ddd; padding: 12px 15px; text-align: left; }
        th { background-color: #f2f8fc; color: #0056b3; font-weight: bold; }
        tbody tr:nth-child(even) { background-color: #f9f9f9; }
        .section-intro { color: #666; margin-bottom: 20px; padding: 15px; background-color: #f9f9f9; border-radius: 5px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>SUCCESS SCORE AI</h1>
        <p class="header-sub">Современный Шаблон для Анализа Стартапа</p>

        <p class="section-intro"><strong>Инструкция:</strong> Пожалуйста, предоставьте как можно больше подробной информации по каждому разделу. Чем больше и точнее информация, тем глубже и полезнее будет анализ ИИ. Замените <i>[текст-заполнитель]</i> вашей информацией.</p>
        
        <h2>1. ОСНОВНАЯ ИНФОРМАЦИЯ</h2>
        <table><tbody>
            <tr><th>Название проекта</th><td><p class="placeholder">[Введите название проекта]</p></td></tr>
            <tr><th>Отрасль / Сектор</th><td><p class="placeholder">[Например, FinTech, EdTech, AgriTech, SaaS]</p></td></tr>
            <tr><th>Резюме в одном предложении</th><td><p class="placeholder">[Кратко и убедительно опишите, чем занимается ваш стартап.]</p></td></tr>
        </tbody></table>

        <h2>2. ПРОБЛЕМА И РЕШЕНИЕ</h2>
        <h3>Проблема</h3>
        <p class="placeholder">[Какую конкретную проблему вы решаете? Для кого эта проблема актуальна? Как они решают эту проблему сейчас, используя альтернативы?]</p>
        <h3>Решение</h3>
        <p class="placeholder">[Как ваш продукт/услуга решает эту проблему? В чем уникальность вашего решения по сравнению с конкурентами? Опишите ваше уникальное ценностное предложение (Unique Value Proposition).]</p>
        
        <h2>3. КОМАНДА</h2>
        <table><thead><tr><th>Имя и Фамилия</th><th>Должность</th><th>Ключевой Опыт и Обязанности</th></tr></thead>
        <tbody>
            <tr><td><p class="placeholder">[Основатель 1]</p></td><td><p class="placeholder">[CEO/CTO]</p></td><td><p class="placeholder">[Например: 5 лет опыта в программировании, создание моделей ИИ]</p></td></tr>
            <tr><td><p class="placeholder">[Основатель 2]</p></td><td><p class="placeholder">[CMO/COO]</p></td><td><p class="placeholder">[Например: 7 лет опыта в маркетинге, развитие бизнеса]</p></td></tr>
        </tbody></table>
        <h3>Общие сильные и слабые стороны команды</h3>
        <p class="placeholder">[Опишите общие сильные стороны вашей команды (например, техническая экспертиза, понимание отрасли) и текущие пробелы (например, маркетинг, продажи, финансы).]</p>
        
        <h2>4. АНАЛИЗ РЫНКА</h2>
        <h3>Целевая Аудитория</h3>
        <p class="placeholder">[Подробно опишите вашего идеального клиента (персону): возраст, профессия, интересы, потребности, "боли".]</p>
        <h3>Размер Рынка</h3>
        <table><thead><tr><th>Сегмент рынка</th><th>Объем (USD)</th><th>Источник/метод расчета</th></tr></thead>
        <tbody>
            <tr><td><strong>TAM</strong> (Общий адресуемый рынок)</td><td><p class="placeholder">[$XX Млн]</p></td><td><p class="placeholder">[Например, отчет Всемирного банка, отраслевые исследования]</p></td></tr>
            <tr><td><strong>SAM</strong> (Доступный объем рынка)</td><td><p class="placeholder">[$XX Млн]</p></td><td><p class="placeholder">[Например, доля сегмента на рынке Узбекистана/Ц.Азии]</p></td></tr>
            <tr><td><strong>SOM</strong> (Реально достижимый объем рынка)</td><td><p class="placeholder">[$X Млн (в первые 3 года)]</p></td><td><p class="placeholder">[Например, реалистичный прогноз на основе маркетинговой стратегии и бюджета]</p></td></tr>
        </tbody></table>
        
        <h2>5. ПРОДУКТ / УСЛУГА</h2>
        <h3>Описание Продукта</h3>
        <p class="placeholder">[Как работает ваш продукт? Каковы его ключевые функции с точки зрения пользователя? На какой стадии разработки он находится (Идея, Прототип, MVP)?]</p>
        
        <h2>6. БИЗНЕС-МОДЕЛЬ И ФИНАНСЫ</h2>
        <h3>Модель Дохода</h3>
        <p class="placeholder">[Как вы зарабатываете деньги? (Например, Freemium, Ежемесячная/Годовая подписка, комиссия, реклама). Объясните ваши цены и почему они такие.]</p>
        <h3>Основные Расходы</h3>
        <p class="placeholder">[Каковы ваши основные статьи расходов? (Например, зарплаты, маркетинг, серверы, аренда офиса).]</p>

        <h2>7. АНАЛИЗ КОНКУРЕНТОВ</h2>
        <table><thead><tr><th>Конкурент</th><th>Их решение</th><th>Ваше преимущество</th></tr></thead>
        <tbody>
            <tr><td><p class="placeholder">[Основной конкурент 1]</p></td><td><p class="placeholder">[Как они решают проблему?]</p></td><td><p class="placeholder">[Почему ваше решение лучше?]</p></td></tr>
            <tr><td><p class="placeholder">[Косвенный конкурент 2]</p></td><td><p class="placeholder">[Существующие альтернативы]</p></td><td><p class="placeholder">[Почему клиенты должны выбрать вас?]</p></td></tr>
        </tbody></table>
        <h3>Уникальное Преимущество (Moat)</h3>
        <p class="placeholder">[В чем ваше уникальное, защищенное преимущество, которое конкурентам будет сложно скопировать? (Например, патентованная технология, сильный бренд, сетевой эффект, эксклюзивные партнерства).]</p>
        
        <h2>8. СТРАТЕГИЯ ВЫХОДА НА РЫНОК</h2>
        <h3>Каналы Маркетинга и Продаж</h3>
        <p class="placeholder">[Как вы будете достигать своей целевой аудитории? (Например, Цифровой маркетинг (SMM, SEO), контент-маркетинг, B2B-продажи, партнерские программы).]</p>
        <h3>Первые Шаги</h3>
        <p class="placeholder">[Каков ваш конкретный план по привлечению первых 100 или 1000 клиентов?]</p>
    </div>
</body>
</html>`;

const templateHtmlEn = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>SUCCESS SCORE AI - Startup Analysis Template</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; line-height: 1.6; color: #333; background-color: #fdfdfd; margin: 0; padding: 0; }
        .container { width: 100%; max-width: 800px; margin: 20px auto; padding: 40px; border: 1px solid #e0e0e0; background-color: #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
        h1, h2, h3 { color: #0056b3; border-bottom: 2px solid #0056b3; padding-bottom: 8px; margin-top: 30px; }
        h1 { text-align: center; border-bottom: none; font-size: 2.5em; margin-bottom: 20px; }
        .header-sub { text-align: center; color: #555; font-style: italic; margin-bottom: 40px; }
        p, li { font-size: 16px; color: #444; }
        .placeholder { background-color: #f0f8ff; border-left: 4px solid #007bff; padding: 15px; margin: 15px 0; color: #555; font-style: italic; border-radius: 4px; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
        th, td { border: 1px solid #ddd; padding: 12px 15px; text-align: left; }
        th { background-color: #f2f8fc; color: #0056b3; font-weight: bold; }
        tbody tr:nth-child(even) { background-color: #f9f9f9; }
        .section-intro { color: #666; margin-bottom: 20px; padding: 15px; background-color: #f9f9f9; border-radius: 5px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>SUCCESS SCORE AI</h1>
        <p class="header-sub">Modern Startup Analysis Template</p>

        <p class="section-intro"><strong>Instructions:</strong> Please provide as much detail as possible for each section. The more specific and comprehensive your information, the deeper and more valuable the AI analysis will be. Replace the <i>[placeholder text]</i> with your own data.</p>
        
        <h2>1. BASIC INFORMATION</h2>
        <table><tbody>
            <tr><th>Project Name</th><td><p class="placeholder">[Enter project name]</p></td></tr>
            <tr><th>Industry / Sector</th><td><p class="placeholder">[e.g., FinTech, EdTech, AgriTech, SaaS]</p></td></tr>
            <tr><th>One-Sentence Summary</th><td><p class="placeholder">[Briefly and compellingly describe what your startup does.]</p></td></tr>
        </tbody></table>

        <h2>2. PROBLEM & SOLUTION</h2>
        <h3>The Problem</h3>
        <p class="placeholder">[What specific problem are you solving? Who is this problem critical for? How are they currently solving it with alternatives?]</p>
        <h3>The Solution</h3>
        <p class="placeholder">[How does your product/service solve this problem? What is unique about your solution compared to competitors? Describe your Unique Value Proposition.]</p>
        
        <h2>3. YOUR TEAM</h2>
        <table><thead><tr><th>Name</th><th>Role</th><th>Key Experience & Responsibilities</th></tr></thead>
        <tbody>
            <tr><td><p class="placeholder">[Founder 1]</p></td><td><p class="placeholder">[CEO/CTO]</p></td><td><p class="placeholder">[e.g., 5 years of programming experience, creating AI models]</p></td></tr>
            <tr><td><p class="placeholder">[Founder 2]</p></td><td><p class="placeholder">[CMO/COO]</p></td><td><p class="placeholder">[e.g., 7 years of marketing experience, business development]</p></td></tr>
        </tbody></table>
        <h3>Team's Overall Strengths and Gaps</h3>
        <p class="placeholder">[Describe your team's collective strengths (e.g., technical expertise, industry insight) and current gaps (e.g., marketing, sales, finance).]</p>
        
        <h2>4. MARKET ANALYSIS</h2>
        <h3>Target Audience</h3>
        <p class="placeholder">[Describe your ideal customer (persona) in detail: age, profession, interests, needs, "pain points".]</p>
        <h3>Market Size</h3>
        <table><thead><tr><th>Market Segment</th><th>Size (USD)</th><th>Source/Method of Calculation</th></tr></thead>
        <tbody>
            <tr><td><strong>TAM</strong> (Total Addressable Market)</td><td><p class="placeholder">[$XX M]</p></td><td><p class="placeholder">[e.g., World Bank report, industry research]</p></td></tr>
            <tr><td><strong>SAM</strong> (Serviceable Available Market)</td><td><p class="placeholder">[$XX M]</p></td><td><p class="placeholder">[e.g., Segment share in the Uzbekistan/Central Asia market]</p></td></tr>
            <tr><td><strong>SOM</strong> (Serviceable Obtainable Market)</td><td><p class="placeholder">[$X M (in the first 3 years)]</p></td><td><p class="placeholder">[e.g., Realistic forecast based on marketing strategy and budget]</p></td></tr>
        </tbody></table>
        
        <h2>5. PRODUCT / SERVICE</h2>
        <h3>Product Description</h3>
        <p class="placeholder">[How does your product work? What are its key features from a user's perspective? What is its development stage (Idea, Prototype, MVP)?]</p>
        
        <h2>6. BUSINESS MODEL & FINANCIALS</h2>
        <h3>Revenue Model</h3>
        <p class="placeholder">[How do you make money? (e.g., Freemium, Monthly/Annual Subscription, Commission, Ads). Explain your pricing and why it's set that way.]</p>
        <h3>Key Expenses</h3>
        <p class="placeholder">[What are your main cost drivers? (e.g., Salaries, marketing, servers, office rent).]</p>

        <h2>7. COMPETITIVE ANALYSIS</h2>
        <table><thead><tr><th>Competitor</th><th>Their Solution</th><th>Your Advantage</th></tr></thead>
        <tbody>
            <tr><td><p class="placeholder">[Main Competitor 1]</p></td><td><p class="placeholder">[How do they solve the problem?]</p></td><td><p class="placeholder">[Why is your solution better?]</p></td></tr>
            <tr><td><p class="placeholder">[Indirect Competitor 2]</p></td><td><p class="placeholder">[Existing alternatives]</p></td><td><p class="placeholder">[Why should customers choose you?]</p></td></tr>
        </tbody></table>
        <h3>Unique Advantage (Moat)</h3>
        <p class="placeholder">[What is your unique, defensible advantage that competitors cannot easily replicate? (e.g., patented technology, strong brand, network effect, exclusive partnerships).]</p>
        
        <h2>8. GO-TO-MARKET STRATEGY</h2>
        <h3>Marketing & Sales Channels</h3>
        <p class="placeholder">[How will you reach your target audience? (e.g., Digital Marketing (SMM, SEO), content marketing, B2B sales, affiliate programs).]</p>
        <h3>Initial Steps</h3>
        <p class="placeholder">[What is your concrete plan to acquire the first 100 or 1000 customers?]</p>
    </div>
</body>
</html>`;


export const translations = {
  uz: {
    langName: "O‘zbekcha (Lotin)",
    header: {
      title: "SUCCESS SCORE AI",
      nav: {
        currentReport: "Joriy Hisobot",
        dashboard: "Boshqaruv Paneli",
      },
      actions: {
        print: "Chop etish",
        printTooltip: "Hisobotni chop etish",
        download: "Yuklab olish",
        downloadTooltip: "Hisobotni PDF sifatida yuklab olish",
        newAnalysis: "Yangi tahlil",
        newAnalysisShort: "Yangi",
        newAnalysisTooltip: "Yangi tahlilni boshlash",
      },
    },
    footer: {
      copyright: "© 2025 SUCCESS SCORE AI. Barcha huquqlar himoyalangan.",
      developer: "Ishlab chiqaruvchi:",
      supporter: "Qo'llab-quvvatlovchi:",
      contact: "Aloqa",
    },
    fileUpload: {
      title: "Yangi Tahlilni Boshlash",
      subtitle: "Yangi startapni tahlil qilish uchun ma'lumotlarni kiriting yoki tayyor shablonimizdan foydalaning.",
      projectName: "Loyiha nomi",
      projectNamePlaceholder: "Masalan, NavoAI",
      industry: "Soha",
      industryPlaceholder: "Masalan, FinTech, AgriTech, AI",
      documents: "Loyiha hujjatlari",
      uploadPrompt: "Hujjatlarni tanlang",
      dragDrop: "yoki bu yerga tortib keling",
      fileTypes: "PDF, TXT, DOCX, JPG, PNG tavsiya etiladi",
      unsupportedFile: "Bu fayl turi to'liq tahlil qilinmasligi mumkin. Eng yaxshi natija uchun PDF yoki TXT dan foydalaning.",
      removeFile: "{file} faylini o'chirish",
      orDescription: "...yoki loyiha tavsifini kiriting",
      descriptionPlaceholder: "Loyihangiz, maqsadingiz, jamoangiz va bozordagi o'rningiz haqida batafsil ma'lumotni shu yerga yozing.",
      analyzeButton: "Tahlil qilish",
      demoButton: "Demo",
      filesUploadedMessage: "Yuklangan fayllar: {files}. Tahlilni boshlash uchun \"Tahlil qilish\" tugmasini bosing.",
      downloadTemplate: "Tahlil shablonini yuklab olish (Word)",
      templateHtml: templateHtmlUz,
    },
    app: {
      loadingTitle: "Tahlil qilinmoqda...",
      loadingSubtitle: "Bu bir necha daqiqa vaqt olishi mumkin. Iltimos, kuting.",
      errorTitle: "Xatolik yuz berdi",
      backToHome: "Bosh Sahifaga",
      pdfLoadingTitle: "PDF yaratilmoqda...",
      pdfLoadingSubtitle: "Bu biroz vaqt olishi mumkin. Iltimos kuting.",
      pdfError: "PDF faylini yuklab olib bo'lmadi. Xatolik: {error}",
      pdfNotFoundError: "Tahlil panelini topib bo'lmadi.",
      mainDashboard: {
        title: "Boshqaruv Paneli",
        subtitle: "Tahlillar bo'yicha umumiy statistika va loyihalar tarixi.",
        noAnalysisTitle: "Hali hech qanday tahlil o'tkazilmagan",
        noAnalysisSubtitle: "Boshlash uchun yangi tahlil yarating yoki demo-versiyani ko'ring.",
        startNewAnalysis: "Yangi tahlilni boshlash",
      }
    },
    dashboard: {
      sidebarTitle: "Tahlil Bo'limlari",
      nav: {
        home: "Asosiy Ko'rsatkichlar",
        assessment: "Mezonlar bo'yicha Baholash",
        swot: "SWOT-tahlil",
        team: "Jamoa Tahlili",
        market: "Bozor Tahlili",
        competitors: "Raqobatchilar Tahlili",
        moat: "Raqobat Ustunligi (Moat)",
        gtm: "Bozorga Kirish Strategiyasi",
        roadmap: "MVP Yo'l Xaritasi",
        financials: "Moliyaviy Prognozlar",
        'financial-stress-test': "Moliyaviy Stress-Test",
        benchmarking: "Benchmarking",
        investors: "Investorlar",
        partners: "Hamkorlar",
        grants: "Grantlar",
        pitchdeck: "Pitch Deck",
        'landing-page': "Landing Page Matni",
        'content-calendar': "Kontent-Reja",
        'lean-canvas': "Lean Canvas",
        interactive: "Interaktiv Tahlil",
      },
    },
    home: {
      successScore: "Muvaffaqiyat Balli",
      overallSummary: "Umumiy Xulosa",
      topCriteria: "Eng Kuchli Mezonlar",
      bottomCriteria: "E'tibor Talab Mezonlar",
      analysisDynamics: "Tahlil Dinamikasi",
      score: "Ball",
    },
    assessment: {
      title: "Muvaffaqiyat Mezonlari Bo'yicha Baholash",
      subtitle: "Loyiha 10 ta asosiy mezon bo'yicha tahlil qilindi. Har bir mezonning hissasi va unga berilgan baho startapning umumiy \"Muvaffaqiyat Balli\"ni shakllantiradi.",
    },
    redFlags: {
      title: "\"Qizil bayroqlar\"",
    },
    recommendations: {
      title: "Strategik tavsiyalar",
    },
    swot: {
      title: "SWOT-tahlil",
      strengths: "Kuchli tomonlar",
      weaknesses: "Zaif tomonlar",
      opportunities: "Imkoniyatlar",
      threats: "Tahdidlar",
    },
    team: {
        title: "Jamoa Tahlili",
        strengths: "Kuchli Tomonlar",
        gaps: "Potentsial Bo'shliqlar",
        hires: "Tavsiya Etilgan Lavozimlar",
    },
    market: {
        title: "Bozor Imkoniyatlarini Tahlil Qilish",
        tam: "Umumiy Mavjud Bozor (TAM)",
        sam: "Xizmat Ko'rsatiladigan Bozor (SAM)",
        som: "Erishish Mumkin Bo'lgan Bozor (SOM)",
        trends: "Asosiy Trendlar",
        context: "O'zbekiston Konteksti",
    },
    competitors: {
        title: "Raqobatchilar Tahlili",
        feature: "Xususiyat / Mezon",
        yourStartup: "Sizning Startapingiz",
        mainCompetitors: "Asosiy Raqobatchilar",
    },
    moat: {
        title: "Raqobat Ustunligi (\"Moat\") Tahlili",
        strength: "\"Himoya Xandaqi\" Mustahkamligi",
        scenarios: "Stress-Test Senariylari",
        scenario: "Senariy",
        impact: "Ta'siri",
        recommendation: "Tavsiya",
    },
    gtm: {
        title: "Bozorga Kirish Strategiyasi (Go-to-Market)",
        audience: "Maqsadli Auditoriya",
        channels: "Tavsiya etilgan Marketing Kanallari",
        steps: "Dastlabki Amaliy Qadamlar",
    },
    roadmap: {
        title: "MVP (Minimal Hayotiy Mahsulot) Yo'l Xaritasi",
        phase: "Bosqich",
        goal: "Maqsad",
    },
    financials: {
        title: "Moliyaviy Prognozlar va Metrikalar",
        revenueForecast: "3 yillik daromad prognozi",
        year: "-yil",
    },
    stressTest: {
        title: "Moliyaviy Stress-Test",
        subtitle: "Biznes-modelning zaif nuqtalarini aniqlash va ularga tayyorgarlik ko'rish uchun potentsial moliyaviy qiyinchiliklar tahlili.",
        scenario: "Senariy",
        impact: "Ta'siri",
        recommendation: "Tavsiya",
    },
    benchmarking: {
        title: "Solishtirma Tahlil (Benchmarking)",
        subtitle: "Loyiha ko'rsatkichlarini sohadagi o'rtacha (anonim) ko'rsatkichlar bilan taqqoslash.",
    },
    investors: {
        title: "Potentsial Investorlar",
        subtitle: "Loyiha profili, sohasi va bosqichiga asoslangan holda O'zbekiston va Markaziy Osiyo bozoridagi eng mos investorlar.",
        whyFit: "Nima uchun mos",
        focus: "Fokus",
    },
    partners: {
        title: "Hamkorlik bo'yicha Tavsiyalar",
        subtitle: "O'sishni tezlashtirish uchun O'zbekistondagi potentsial strategik hamkorlar.",
    },
    grants: {
        title: "Grantlar va Imkoniyatlar",
        subtitle: "Loyiha profiliga mos keladigan mahalliy va xalqaro grant dasturlari va tanlovlar.",
        moreInfo: "Batafsil",
    },
    pitchDeck: {
        title: "Pitch Deck Kontent Generator",
    },
    landingPage: {
        title: "Veb-sayt (Landing Page) uchun matn",
        subtitle: "Tahlil natijalariga asoslangan holda yaratilgan va veb-saytingizda foydalanishga tayyor marketing matnlari.",
        headline: "Sarlavha",
        subheadline: "Qo'shimcha Sarlavha",
        valueProps: "Asosiy Afzalliklar",
        cta: "Harakatga Chorlov (CTA)",
    },
    contentCalendar: {
        title: "Haftalik Kontent-Reja Namuna",
        subtitle: "Potentsial mijozlarni jalb qilish va brendni tanitish uchun ijtimoiy tarmoqlarda foydalanishga tayyor g'oyalar.",
        day: "Kun",
        platform: "Platforma",
        idea: "Post G'oyasi",
        caption: "Namuna (Caption)",
    },
    leanCanvas: {
        title: "Lean Canvas",
        subtitle: "Biznes-modelning barcha muhim elementlarini o'z ichiga olgan bir sahifali strategik reja.",
        problem: "Muammo",
        solution: "Yechim",
        keyMetrics: "Asosiy Metrikalar",
        uvp: "Noyob Qiymat Taklifi",
        unfairAdvantage: "Adolatsiz Ustunlik",
        channels: "Kanallar",
        customerSegments: "Mijozlar Segmenti",
        costStructure: "Xarajatlar Tuzilmasi",
        revenueStreams: "Daromad Oqimlari",
    },
    interactive: {
      title: "Interaktiv Tahlil",
      subtitle: "Savolingizni bering va turli nuqtai nazarlardan javob oling.",
      personaLabel: "Kim sifatida javob berilsin?",
      personas: {
        investor: "Investor",
        mentor: "Mentor",
        customer: "Mijoz",
      },
      placeholder: "Masalan, 'Ushbu biznesdagi eng katta risk nima?'",
      thinking: "AI o'ylanmoqda...",
    },
    mainDashboardTabs: {
        analytics: "Umumiy Statistika",
        history: "Tahlillar Tarixi",
    },
    analyticsSummary: {
        title: "Umumiy Statistika",
        totalAnalyses: "Jami Tahlillar",
        avgScore: "O'rtacha Ball",
        highestScore: "Eng Yuqori Ball",
        scoreDistribution: "Ballar Taqsimoti",
    },
    historyList: {
        title: "Tahlillar Tarixi",
        score: "Ball",
        view: "Ko'rish",
        delete: "O'chirish",
    },
    contactModal: {
      title: "Biz bilan bog'laning",
      subtitle: "Savol, taklif yoki hamkorlik uchun murojaat qiling.",
    },
  },
  uzc: {
    langName: "Ўзбекча (Кирилл)",
    header: {
      title: "SUCCESS SCORE AI",
      nav: {
        currentReport: "Жорий Ҳисобот",
        dashboard: "Бошқарув Панели",
      },
      actions: {
        print: "Чоп этиш",
        printTooltip: "Ҳисоботни чоп этиш",
        download: "Юклаб олиш",
        downloadTooltip: "Ҳисоботни PDF сифатида юклаб олиш",
        newAnalysis: "Янги таҳлил",
        newAnalysisShort: "Янги",
        newAnalysisTooltip: "Янги таҳлилни бошлаш",
      },
    },
    footer: {
      copyright: "© 2025 SUCCESS SCORE AI. Барча ҳуқуқлар ҳимояланган.",
      developer: "Ишлаб чиқарувчи:",
      supporter: "Қўллаб-қувватловчи:",
      contact: "Алоқа",
    },
    fileUpload: {
      title: "Янги Таҳлилни Бошлаш",
      subtitle: "Янги стартапни таҳлил қилиш учун маълумотларни киритинг ёки тайёр шаблонимиздан фойдаланинг.",
      projectName: "Лойиҳа номи",
      projectNamePlaceholder: "Масалан, NavoAI",
      industry: "Соҳа",
      industryPlaceholder: "Масалан, FinTech, AgriTech, AI",
      documents: "Лойиҳа ҳужжатлари",
      uploadPrompt: "Ҳужжатларни танланг",
      dragDrop: "ёки бу ерга тортиб келинг",
      fileTypes: "PDF, TXT, DOCX, JPG, PNG тавсия этилади",
      unsupportedFile: "Бу файл тури тўлиқ таҳлил қилинмаслиги мумкин. Энг яхши натижа учун PDF ёки TXT дан фойдаланинг.",
      removeFile: "{file} файлини ўчириш",
      orDescription: "...ёки лойиҳа тавсифини киритинг",
      descriptionPlaceholder: "Лойиҳангиз, мақсадингиз, жамоангиз ва бозордаги ўрнингиз ҳақида батафсил маълумотни шу ерга ёзинг.",
      analyzeButton: "Таҳлил қилиш",
      demoButton: "Демо",
      filesUploadedMessage: "Юкланган файллар: {files}. Таҳлилни бошлаш учун \"Таҳлил қилиш\" тугмасини босинг.",
      downloadTemplate: "Таҳлил шаблонини юклаб олиш (Word)",
      templateHtml: templateHtmlUzs,
    },
    app: {
      loadingTitle: "Таҳлил қилинмоқда...",
      loadingSubtitle: "Бу бир неча дақиқа вақт олиши мумкин. Илтимос, кутинг.",
      errorTitle: "Хатолик юз берди",
      backToHome: "Бош Саҳифага",
      pdfLoadingTitle: "PDF яратилмоқда...",
      pdfLoadingSubtitle: "Бу бироз вақт олиши мумкин. Илтимос кутинг.",
      pdfError: "PDF файлини юклаб олиб бўлмади. Хатолик: {error}",
      pdfNotFoundError: "Таҳлил панелини топиб бўлмади.",
      mainDashboard: {
        title: "Бошқарув Панели",
        subtitle: "Таҳлиллар бўйича умумий статистика ва лойиҳалар тарихи.",
        noAnalysisTitle: "Ҳали ҳеч қандай таҳлил ўтказилмаган",
        noAnalysisSubtitle: "Бошлаш учун янги таҳлил яратинг ёки демо-версияни кўринг.",
        startNewAnalysis: "Янги таҳлилни бошлаш",
      }
    },
    dashboard: {
      sidebarTitle: "Таҳлил Бўлимлари",
      nav: {
        home: "Асосий Кўрсаткичлар",
        assessment: "Мезонлар бўйича Баҳолаш",
        swot: "SWOT-таҳлил",
        team: "Жамоа Таҳлили",
        market: "Бозор Таҳлили",
        competitors: "Рақобатчилар Таҳлили",
        moat: "Рақобат Устунлиги (Moat)",
        gtm: "Бозорга Кириш Стратегияси",
        roadmap: "MVP Йўл Харитаси",
        financials: "Молиявий Прогнозлар",
        'financial-stress-test': "Молиявий Стресс-Тест",
        benchmarking: "Бенчмаркинг",
        investors: "Инвесторлар",
        partners: "Ҳамкорлар",
        grants: "Грантлар",
        pitchdeck: "Pitch Deck",
        'landing-page': "Landing Page Матн",
        'content-calendar': "Контент-Режа",
        'lean-canvas': "Lean Canvas",
        interactive: "Интерактив Таҳлил",
      },
    },
    home: {
      successScore: "Муваффақият Балли",
      overallSummary: "Умумий Хулоса",
      topCriteria: "Энг Кучли Мезонлар",
      bottomCriteria: "Эътибор Талаб Мезонлар",
      analysisDynamics: "Таҳлил Динамикаси",
      score: "Балл",
    },
    assessment: {
      title: "Муваффақият Мезонлари Бўйича Баҳолаш",
      subtitle: "Лойиҳа 10 та асосий мезон бўйича таҳлил қилинди. Ҳар бир мезоннинг ҳиссаси ва унга берилган баҳо стартапнинг умумий \"Муваффақият Балли\"ни шакллантиради.",
    },
    redFlags: {
      title: "\"Қизил байроқлар\"",
    },
    recommendations: {
      title: "Стратегик тавсиялар",
    },
    swot: {
      title: "SWOT-таҳлил",
      strengths: "Кучли томонлар",
      weaknesses: "Заиф томонлар",
      opportunities: "Имкониятлар",
      threats: "Таҳдидлар",
    },
    team: {
        title: "Жамоа Таҳлили",
        strengths: "Кучли Томонлар",
        gaps: "Потенциал Бўшлиқлар",
        hires: "Тавсия Этиладиган Лавозимлар",
    },
    market: {
        title: "Бозор Имкониятларини Таҳлил Қилиш",
        tam: "Умумий Мавжуд Бозор (TAM)",
        sam: "Хизмат Кўрсатиладиган Бозор (SAM)",
        som: "Эришиш Мумкин Бўлган Бозор (SOM)",
        trends: "Асосий Трендлар",
        context: "Ўзбекистон Контексти",
    },
    competitors: {
        title: "Рақобатчилар Таҳлили",
        feature: "Хусусият / Мезон",
        yourStartup: "Сизнинг Стартапингиз",
        mainCompetitors: "Асосий Рақобатчилар",
    },
    moat: {
        title: "Рақобат Устунлиги (\"Moat\") Таҳлили",
        strength: "\"Ҳимоя Хандақи\" Мустаҳкамлиги",
        scenarios: "Стресс-Тест Сценарийлари",
        scenario: "Сценарий",
        impact: "Таъсири",
        recommendation: "Тавсия",
    },
    gtm: {
        title: "Бозорга Кириш Стратегияси (Go-to-Market)",
        audience: "Мақсадли Аудитория",
        channels: "Тавсия этилган Маркетинг Каналлари",
        steps: "Дастлабки Амалий Қадамлар",
    },
    roadmap: {
        title: "MVP (Минимал Ҳаётий Маҳсулот) Йўл Харитаси",
        phase: "Босқич",
        goal: "Мақсад",
    },
    financials: {
        title: "Молиявий Прогнозлар ва Метрикалар",
        revenueForecast: "3 йиллик даромад прогнози",
        year: "-йил",
    },
    stressTest: {
        title: "Молиявий Стресс-Тест",
        subtitle: "Бизнес-моделнинг заиф нуқталарини аниқлаш ва уларга тайёргарлик кўриш учун потенциал молиявий қийинчиликлар таҳлили.",
        scenario: "Сценарий",
        impact: "Таъсири",
        recommendation: "Тавсия",
    },
    benchmarking: {
        title: "Солиштирма Таҳлил (Бенчмаркинг)",
        subtitle: "Лойиҳа кўрсаткичларини соҳадаги ўртача (аноним) кўрсаткичлар билан таққослаш.",
    },
    investors: {
        title: "Потенциал Инвесторлар",
        subtitle: "Лойиҳа профили, соҳаси ва босқичига асосланган ҳолда Ўзбекистон ва Марказий Осиё бозоридаги энг мос инвесторлар.",
        whyFit: "Нима учун мос",
        focus: "Фокус",
    },
    partners: {
        title: "Ҳамкорлик бўйича Тавсиялар",
        subtitle: "Ўсишни тезлаштириш учун Ўзбекистондаги потенциал стратегик ҳамкорлар.",
    },
    grants: {
        title: "Грантлар ва Имкониятлар",
        subtitle: "Лойиҳа профилига мос келадиган маҳаллий ва халқаро грант дастурлари ва танловлар.",
        moreInfo: "Батафсил",
    },
    pitchDeck: {
        title: "Pitch Deck Контент Генератор",
    },
    landingPage: {
        title: "Веб-сайт (Landing Page) учун матн",
        subtitle: "Таҳлил натижаларига асосланган ҳолда яратилган ва веб-сайтингизда фойдаланишга тайёр маркетинг матнлари.",
        headline: "Сарлавҳа",
        subheadline: "Қўшимча Сарлавҳа",
        valueProps: "Асосий Афзалликлар",
        cta: "Ҳаракатга Чорлов (CTA)",
    },
    contentCalendar: {
        title: "Ҳафталик Контент-Режа Намуна",
        subtitle: "Потенциал мижозларни жалб қилиш ва брендни танитиш учун ижтимоий тармоқларда фойдаланишга тайёр ғоялар.",
        day: "Кун",
        platform: "Платформа",
        idea: "Пост Ғояси",
        caption: "Намуна (Caption)",
    },
    leanCanvas: {
        title: "Lean Canvas",
        subtitle: "Бизнес-моделнинг барча муҳим элементларини ўз ичига олган бир саҳифали стратегик режа.",
        problem: "Муаммо",
        solution: "Ечим",
        keyMetrics: "Асосий Метрикалар",
        uvp: "Ноёб Қиймат Таклифи",
        unfairAdvantage: "Адолатсиз Устунлик",
        channels: "Каналлар",
        customerSegments: "Мижозлар Сегменти",
        costStructure: "Харажатлар Тузилмаси",
        revenueStreams: "Даромад Оқимлари",
    },
    interactive: {
      title: "Интерактив Таҳлил",
      subtitle: "Саволингизни беринг ва турли нуқтаи назарлардан жавоб олинг.",
      personaLabel: "Ким сифатида жавоб берилсин?",
      personas: {
        investor: "Инвестор",
        mentor: "Ментор",
        customer: "Мижоз",
      },
      placeholder: "Масалан, 'Ушбу бизнесдаги энг катта риск нима?'",
      thinking: "АИ ўйланмоқда...",
    },
    mainDashboardTabs: {
        analytics: "Умумий Статистика",
        history: "Таҳлиллар Тарихи",
    },
    analyticsSummary: {
        title: "Умумий Статистика",
        totalAnalyses: "Жами Таҳлиллар",
        avgScore: "Ўртача Балл",
        highestScore: "Энг Юқори Балл",
        scoreDistribution: "Баллар Тақсимоти",
    },
    historyList: {
        title: "Таҳлиллар Тарихи",
        score: "Балл",
        view: "Кўриш",
        delete: "Ўчириш",
    },
    contactModal: {
      title: "Биз билан боғланинг",
      subtitle: "Савол, таклиф ёки ҳамкорлик учун мурожаат қилинг.",
    },
  },
  ru: {
    langName: "Русский",
    header: {
      title: "SUCCESS SCORE AI",
      nav: {
        currentReport: "Текущий Отчет",
        dashboard: "Панель Управления",
      },
      actions: {
        print: "Печать",
        printTooltip: "Распечатать отчет",
        download: "Скачать",
        downloadTooltip: "Скачать отчет в формате PDF",
        newAnalysis: "Новый анализ",
        newAnalysisShort: "Новый",
        newAnalysisTooltip: "Начать новый анализ",
      },
    },
    footer: {
      copyright: "© 2025 SUCCESS SCORE AI. Все права защищены.",
      developer: "Разработчик:",
      supporter: "Поддержка:",
      contact: "Контакт",
    },
    fileUpload: {
      title: "Начать Новый Анализ",
      subtitle: "Введите информацию для анализа нового стартапа или воспользуйтесь нашим готовым шаблоном.",
      projectName: "Название проекта",
      projectNamePlaceholder: "Например, NavoAI",
      industry: "Отрасль",
      industryPlaceholder: "Например, FinTech, AgriTech, AI",
      documents: "Документы проекта",
      uploadPrompt: "Выберите документы",
      dragDrop: "или перетащите их сюда",
      fileTypes: "Рекомендуются PDF, TXT, DOCX, JPG, PNG",
      unsupportedFile: "Этот тип файла может быть проанализирован не полностью. Для лучших результатов используйте PDF или TXT.",
      removeFile: "Удалить файл {file}",
      orDescription: "...или введите описание проекта",
      descriptionPlaceholder: "Напишите здесь подробную информацию о вашем проекте, целях, команде и позиции на рынке.",
      analyzeButton: "Анализировать",
      demoButton: "Демо",
      filesUploadedMessage: "Загруженные файлы: {files}. Нажмите \"Анализировать\", чтобы начать анализ.",
      downloadTemplate: "Скачать шаблон для анализа (Word)",
      templateHtml: templateHtmlRu,
    },
    app: {
      loadingTitle: "Идет анализ...",
      loadingSubtitle: "Это может занять несколько минут. Пожалуйста, подождите.",
      errorTitle: "Произошла ошибка",
      backToHome: "На Главную",
      pdfLoadingTitle: "Создание PDF...",
      pdfLoadingSubtitle: "Это может занять некоторое время. Пожалуйста, подождите.",
      pdfError: "Не удалось скачать PDF-файл. Ошибка: {error}",
      pdfNotFoundError: "Не удалось найти панель анализа.",
      mainDashboard: {
        title: "Панель Управления",
        subtitle: "Общая статистика и история проектов.",
        noAnalysisTitle: "Анализы еще не проводились",
        noAnalysisSubtitle: "Создайте новый анализ, чтобы начать, или посмотрите демо-версию.",
        startNewAnalysis: "Начать новый анализ",
      }
    },
    dashboard: {
      sidebarTitle: "Разделы Анализа",
      nav: {
        home: "Основные Показатели",
        assessment: "Оценка по Критериям",
        swot: "SWOT-анализ",
        team: "Анализ Команды",
        market: "Анализ Рынка",
        competitors: "Анализ Конкурентов",
        moat: "Конкурентное Преимущество (Moat)",
        gtm: "Стратегия Выхода на Рынок",
        roadmap: "Дорожная Карта MVP",
        financials: "Финансовые Прогнозы",
        'financial-stress-test': "Финансовый Стресс-Тест",
        benchmarking: "Бенчмаркинг",
        investors: "Инвесторы",
        partners: "Партнеры",
        grants: "Гранты",
        pitchdeck: "Pitch Deck",
        'landing-page': "Текст для Landing Page",
        'content-calendar': "Контент-План",
        'lean-canvas': "Lean Canvas",
        interactive: "Интерактивный Анализ",
      },
    },
    home: {
      successScore: "Оценка Успеха",
      overallSummary: "Общее Резюме",
      topCriteria: "Сильнейшие Критерии",
      bottomCriteria: "Критерии, Требующие Внимания",
      analysisDynamics: "Динамика Анализа",
      score: "Балл",
    },
    assessment: {
      title: "Оценка по Критериям Успеха",
      subtitle: "Проект был проанализирован по 10 ключевым критериям. Вклад и оценка каждого критерия формируют общую 'Оценку Успеха' стартапа.",
    },
    redFlags: {
      title: "\"Красные флаги\"",
    },
    recommendations: {
      title: "Стратегические рекомендации",
    },
    swot: {
      title: "SWOT-анализ",
      strengths: "Сильные стороны",
      weaknesses: "Слабые стороны",
      opportunities: "Возможности",
      threats: "Угрозы",
    },
    team: {
        title: "Анализ Команды",
        strengths: "Сильные Стороны",
        gaps: "Потенциальные Пробелы",
        hires: "Рекомендуемые Должности",
    },
    market: {
        title: "Анализ Рыночных Возможностей",
        tam: "Общий Доступный Рынок (TAM)",
        sam: "Доступный Объем Рынка (SAM)",
        som: "Реально Достижимый Объем Рынка (SOM)",
        trends: "Основные Тренды",
        context: "Контекст Узбекистана",
    },
    competitors: {
        title: "Анализ Конкурентов",
        feature: "Функция / Критерий",
        yourStartup: "Ваш Стартап",
        mainCompetitors: "Основные Конкуренты",
    },
    moat: {
        title: "Анализ Конкурентного Преимущества (\"Moat\")",
        strength: "Прочность \"Защитного Рва\"",
        scenarios: "Сценарии Стресс-Теста",
        scenario: "Сценарий",
        impact: "Влияние",
        recommendation: "Рекомендация",
    },
    gtm: {
        title: "Стратегия Выхода на Рынок (Go-to-Market)",
        audience: "Целевая Аудитория",
        channels: "Рекомендуемые Маркетинговые Каналы",
        steps: "Первые Практические Шаги",
    },
    roadmap: {
        title: "Дорожная Карта MVP (Минимально Жизнеспособный Продукт)",
        phase: "Этап",
        goal: "Цель",
    },
    financials: {
        title: "Финансовые Прогнозы и Метрики",
        revenueForecast: "Прогноз дохода на 3 года",
        year: "-год",
    },
    stressTest: {
        title: "Финансовый Стресс-Тест",
        subtitle: "Анализ потенциальных финансовых трудностей для выявления слабых мест бизнес-модели и подготовки к ним.",
        scenario: "Сценарий",
        impact: "Влияние",
        recommendation: "Рекомендация",
    },
    benchmarking: {
        title: "Сравнительный Анализ (Бенчмаркинг)",
        subtitle: "Сравнение показателей проекта со средними (анонимными) показателями в отрасли.",
    },
    investors: {
        title: "Потенциальные Инвесторы",
        subtitle: "Наиболее подходящие инвесторы на рынке Узбекистана и Центральной Азии на основе профиля, отрасли и стадии проекта.",
        whyFit: "Почему подходит",
        focus: "Фокус",
    },
    partners: {
        title: "Рекомендации по Партнерству",
        subtitle: "Потенциальные стратегические партнеры в Узбекистане для ускорения роста.",
    },
    grants: {
        title: "Гранты и Возможности",
        subtitle: "Местные и международные грантовые программы и конкурсы, соответствующие профилю проекта.",
        moreInfo: "Подробнее",
    },
    pitchDeck: {
        title: "Генератор Контента для Pitch Deck",
    },
    landingPage: {
        title: "Текст для Веб-сайта (Landing Page)",
        subtitle: "Готовые к использованию на вашем сайте маркетинговые тексты, созданные на основе результатов анализа.",
        headline: "Заголовок",
        subheadline: "Подзаголовок",
        valueProps: "Ключевые Преимущества",
        cta: "Призыв к Действию (CTA)",
    },
    contentCalendar: {
        title: "Пример Недельного Контент-Плана",
        subtitle: "Готовые идеи для использования в социальных сетях для привлечения потенциальных клиентов и повышения узнаваемости бренда.",
        day: "День",
        platform: "Платформа",
        idea: "Идея Поста",
        caption: "Пример (Caption)",
    },
    leanCanvas: {
        title: "Lean Canvas",
        subtitle: "Одностраничный стратегический план, включающий все важные элементы бизнес-модели.",
        problem: "Проблема",
        solution: "Решение",
        keyMetrics: "Ключевые Метрики",
        uvp: "Уникальное Ценностное Предложение",
        unfairAdvantage: "Нечестное Преимущество",
        channels: "Каналы",
        customerSegments: "Клиентские Сегменты",
        costStructure: "Структура Расходов",
        revenueStreams: "Потоки Доходов",
    },
    interactive: {
      title: "Интерактивный Анализ",
      subtitle: "Задайте свой вопрос и получите ответ с разных точек зрения.",
      personaLabel: "Ответить от лица:",
      personas: {
        investor: "Инвестора",
        mentor: "Ментора",
        customer: "Клиента",
      },
      placeholder: "Например, 'Каков самый большой риск в этом бизнесе?'",
      thinking: "ИИ думает...",
    },
    mainDashboardTabs: {
        analytics: "Общая Статистика",
        history: "История Анализов",
    },
    analyticsSummary: {
        title: "Общая Статистика",
        totalAnalyses: "Всего Анализов",
        avgScore: "Средний Балл",
        highestScore: "Высший Балл",
        scoreDistribution: "Распределение Баллов",
    },
    historyList: {
        title: "История Анализов",
        score: "Балл",
        view: "Смотреть",
        delete: "Удалить",
    },
    contactModal: {
      title: "Свяжитесь с нами",
      subtitle: "Обращайтесь с вопросами, предложениями или для сотрудничества.",
    },
  },
  en: {
    langName: "English",
    header: {
      title: "SUCCESS SCORE AI",
      nav: {
        currentReport: "Current Report",
        dashboard: "Dashboard",
      },
      actions: {
        print: "Print",
        printTooltip: "Print the report",
        download: "Download",
        downloadTooltip: "Download the report as PDF",
        newAnalysis: "New Analysis",
        newAnalysisShort: "New",
        newAnalysisTooltip: "Start a new analysis",
      },
    },
    footer: {
      copyright: "© 2025 SUCCESS SCORE AI. All rights reserved.",
      developer: "Developer:",
      supporter: "Supported by:",
      contact: "Contact",
    },
    fileUpload: {
      title: "Start New Analysis",
      subtitle: "Enter the information to analyze a new startup or use our prepared template.",
      projectName: "Project Name",
      projectNamePlaceholder: "E.g., NavoAI",
      industry: "Industry",
      industryPlaceholder: "E.g., FinTech, AgriTech, AI",
      documents: "Project Documents",
      uploadPrompt: "Choose documents",
      dragDrop: "or drag and drop",
      fileTypes: "PDF, TXT, DOCX, JPG, PNG are recommended",
      unsupportedFile: "This file type may not be fully analyzed. For best results, use PDF or TXT.",
      removeFile: "Remove file {file}",
      orDescription: "...or enter the project description",
      descriptionPlaceholder: "Write detailed information about your project, goals, team, and market position here.",
      analyzeButton: "Analyze",
      demoButton: "Demo",
      filesUploadedMessage: "Uploaded files: {files}. Click \"Analyze\" to start the analysis.",
      downloadTemplate: "Download analysis template (Word)",
      templateHtml: templateHtmlEn,
    },
    app: {
      loadingTitle: "Analyzing...",
      loadingSubtitle: "This may take a few minutes. Please wait.",
      errorTitle: "An error occurred",
      backToHome: "Back to Home",
      pdfLoadingTitle: "Creating PDF...",
      pdfLoadingSubtitle: "This might take a moment. Please wait.",
      pdfError: "Failed to download PDF file. Error: {error}",
      pdfNotFoundError: "Could not find the analysis dashboard.",
      mainDashboard: {
        title: "Dashboard",
        subtitle: "Overall statistics and project history.",
        noAnalysisTitle: "No analyses have been conducted yet",
        noAnalysisSubtitle: "Create a new analysis to start, or view the demo version.",
        startNewAnalysis: "Start New Analysis",
      }
    },
    dashboard: {
      sidebarTitle: "Analysis Sections",
      nav: {
        home: "Key Metrics",
        assessment: "Criteria Assessment",
        swot: "SWOT Analysis",
        team: "Team Analysis",
        market: "Market Analysis",
        competitors: "Competitor Analysis",
        moat: "Competitive Advantage (Moat)",
        gtm: "Go-to-Market Strategy",
        roadmap: "MVP Roadmap",
        financials: "Financial Projections",
        'financial-stress-test': "Financial Stress Test",
        benchmarking: "Benchmarking",
        investors: "Investors",
        partners: "Partners",
        grants: "Grants",
        pitchdeck: "Pitch Deck",
        'landing-page': "Landing Page Copy",
        'content-calendar': "Content Calendar",
        'lean-canvas': "Lean Canvas",
        interactive: "Interactive Analysis",
      },
    },
    home: {
      successScore: "Success Score",
      overallSummary: "Overall Summary",
      topCriteria: "Top Criteria",
      bottomCriteria: "Criteria to Improve",
      analysisDynamics: "Analysis Dynamics",
      score: "Score",
    },
    assessment: {
      title: "Success Criteria Assessment",
      subtitle: "The project was analyzed based on 10 key criteria. The weight and score of each criterion contribute to the startup's overall 'Success Score'.",
    },
    redFlags: {
      title: "Red Flags",
    },
    recommendations: {
      title: "Strategic Recommendations",
    },
    swot: {
      title: "SWOT Analysis",
      strengths: "Strengths",
      weaknesses: "Weaknesses",
      opportunities: "Opportunities",
      threats: "Threats",
    },
    team: {
        title: "Team Analysis",
        strengths: "Key Strengths",
        gaps: "Potential Gaps",
        hires: "Recommended Hires",
    },
    market: {
        title: "Market Opportunity Analysis",
        tam: "Total Addressable Market (TAM)",
        sam: "Serviceable Available Market (SAM)",
        som: "Serviceable Obtainable Market (SOM)",
        trends: "Key Trends",
        context: "Uzbekistan Context",
    },
    competitors: {
        title: "Competitor Analysis",
        feature: "Feature / Criterion",
        yourStartup: "Your Startup",
        mainCompetitors: "Main Competitors",
    },
    moat: {
        title: "Competitive Advantage (\"Moat\") Analysis",
        strength: "Moat Strength",
        scenarios: "Stress-Test Scenarios",
        scenario: "Scenario",
        impact: "Impact",
        recommendation: "Recommendation",
    },
    gtm: {
        title: "Go-to-Market Strategy",
        audience: "Target Audience",
        channels: "Recommended Marketing Channels",
        steps: "Initial Practical Steps",
    },
    roadmap: {
        title: "MVP (Minimum Viable Product) Roadmap",
        phase: "Phase",
        goal: "Goal",
    },
    financials: {
        title: "Financial Projections and Metrics",
        revenueForecast: "3-year revenue forecast",
        year: "Year",
    },
    stressTest: {
        title: "Financial Stress Test",
        subtitle: "Analysis of potential financial challenges to identify weaknesses in the business model and prepare for them.",
        scenario: "Scenario",
        impact: "Impact",
        recommendation: "Recommendation",
    },
    benchmarking: {
        title: "Benchmarking",
        subtitle: "Comparison of project metrics with industry average (anonymous) metrics.",
    },
    investors: {
        title: "Potential Investors",
        subtitle: "The most suitable investors in the Uzbekistan and Central Asian market based on the project's profile, industry, and stage.",
        whyFit: "Why it's a fit",
        focus: "Focus",
    },
    partners: {
        title: "Partnership Recommendations",
        subtitle: "Potential strategic partners in Uzbekistan to accelerate growth.",
    },
    grants: {
        title: "Grants and Opportunities",
        subtitle: "Local and international grant programs and competitions that match the project's profile.",
        moreInfo: "More Info",
    },
    pitchDeck: {
        title: "Pitch Deck Content Generator",
    },
    landingPage: {
        title: "Landing Page Copy",
        subtitle: "Marketing copy generated based on the analysis results, ready to use on your website.",
        headline: "Headline",
        subheadline: "Subheadline",
        valueProps: "Key Value Propositions",
        cta: "Call to Action (CTA)",
    },
    contentCalendar: {
        title: "Sample Weekly Content Calendar",
        subtitle: "Ready-to-use ideas for social media to attract potential customers and build brand awareness.",
        day: "Day",
        platform: "Platform",
        idea: "Post Idea",
        caption: "Sample Caption",
    },
    leanCanvas: {
        title: "Lean Canvas",
        subtitle: "A one-page strategic plan that covers all essential elements of the business model.",
        problem: "Problem",
        solution: "Solution",
        keyMetrics: "Key Metrics",
        uvp: "Unique Value Proposition",
        unfairAdvantage: "Unfair Advantage",
        channels: "Channels",
        customerSegments: "Customer Segments",
        costStructure: "Cost Structure",
        revenueStreams: "Revenue Streams",
    },
    interactive: {
      title: "Interactive Analysis",
      subtitle: "Ask your question and get answers from different perspectives.",
      personaLabel: "Answer as a:",
      personas: {
        investor: "Investor",
        mentor: "Mentor",
        customer: "Customer",
      },
      placeholder: "E.g., 'What is the biggest risk in this business?'",
      thinking: "AI is thinking...",
    },
    mainDashboardTabs: {
        analytics: "Overall Statistics",
        history: "Analysis History",
    },
    analyticsSummary: {
        title: "Overall Statistics",
        totalAnalyses: "Total Analyses",
        avgScore: "Average Score",
        highestScore: "Highest Score",
        scoreDistribution: "Score Distribution",
    },
    historyList: {
        title: "Analysis History",
        score: "Score",
        view: "View",
        delete: "Delete",
    },
    contactModal: {
      title: "Contact Us",
      subtitle: "Get in touch with questions, suggestions, or for collaboration.",
    },
  },
};