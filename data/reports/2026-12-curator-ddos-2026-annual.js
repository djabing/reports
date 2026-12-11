RDB.add({
  "id": "2026-12-curator-ddos-2026-annual",
  "vendor": "curator",
  "title": "Curator: в 2026 г. число DDoS-атак выросло на 57%",
  "title_ru": "CURATOR: итоги 2026 года — DDoS-атак на 57% больше, терабитных атак в 3,3 раза больше, финтех получает 38,8% атак",
  "url": "https://www.cnews.ru/news/line/2026-12-10_curator_v_2026_gchislo_ddos-atak",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-11",
  "type": "landscape",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": ["DDoS", "ботнеты", "боты", "годовой отчёт"],
  "sectors": ["Финансы", "ИТ и телеком", "Электронная коммерция", "СМИ", "Букмекеры"],
  "regions": ["Россия"],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": ["T1498", "T1499"],
  "tldr": "Предварительные итоги 2026 года по инфраструктуре защиты CURATOR: число DDoS-атак выросло на 57%, мультивекторных — на 78%, атак мощнее 1 Тбит/с — в 3,3 раза (20 против 6). Финтех получил 38,8% атак против 21,7% годом ранее, самая долгая атака на банк длилась 200 часов.",
  "summary": "CURATOR подвёл итоги 2026 года по данным собственной сети защиты (январь — начало декабря). Число DDoS-атак выросло на 57% к 2025 году, мультивекторных — на 78%, атак интенсивностью свыше 1 Тбит/с стало 20 против шести. Рекорд 2025 года (3,5 Тбит/с) не побит: генеральный директор Дмитрий Ткачёв связывает это с фрагментацией крупных ботнетов после действий правоохранителей и конкуренцией группировок за уязвимые устройства; при этом крупнейший обнаруженный ботнет насчитывал 13,5 млн устройств. Самая мощная атака года — на букмекерскую контору в марте, далее маркетплейс (1,7 Тбит/с) и телеком-оператор (1,4 Тбит/с). Самая долгая атака — 200 часов на банк (в 1,7 раза дольше рекорда 2025 года), следом онлайн-ритейл (79,9 ч) и медиа (75,3 ч). Отраслевое распределение: финтех — 38,8% (21,7% в 2025 году), ИТ и телеком — 16,3%, электронная коммерция — 15,9%, онлайн-ставки — 7,3%, медиа — 6,9%; промышленность выпала из пятёрки. Среди стран-источников лидируют США (15,7%), Россия и Бразилия (по 8,9%), на десятку крупнейших приходится 53,3% атак — геоблокировка защищает всё хуже. Объём бот-запросов вырос на 6,1%; почти 87% вредоносной бот-активности пришлось на онлайн-ритейл (46,84%), онлайн-ставки (17%), медиа (11,8%) и транспорт и логистику (11,04%). Пик бот-атаки — 180 тыс. запросов в секунду на медиа; самая долгая длилась более двух недель (178 млн заблокированных запросов). На 2027 год компания ожидает удешевления атак за счёт ИИ, использования DDoS для недобросовестной конкуренции и роста трафика от ИИ-агентов-покупателей.",
  "key_findings": [
    "DDoS-атак на клиентов CURATOR стало на 57% больше, мультивекторных — на 78%, атак свыше 1 Тбит/с — 20 против шести в 2025 году.",
    "Финтех — главная цель: 38,8% атак против 21,7% годом ранее; онлайн-ставки вошли в пятёрку, вытеснив промышленность.",
    "Пиковая мощность снизилась относительно рекорда 2025 года (3,5 Тбит/с) — ботнеты дробятся после действий правоохранителей, но крупнейший насчитывал 13,5 млн устройств.",
    "Самая долгая атака — 200 часов на банк, в 1,7 раза дольше прошлогоднего рекорда.",
    "Десять крупнейших стран-источников дают лишь 53,3% атак, поэтому блокировка по географии всё менее эффективна.",
    "87% вредоносной бот-активности пришлось на четыре отрасли, почти половина — на онлайн-ритейл (46,84%)."
  ],
  "stats": [
    { "value": "+57%", "label": "рост числа DDoS-атак в 2026 году" },
    { "value": "×3,3", "label": "рост числа атак мощнее 1 Тбит/с (20 против 6)" },
    { "value": "38,8%", "label": "атак пришлось на финтех (21,7% в 2025 году)" },
    { "value": "200 ч", "label": "самая продолжительная атака (банк)" }
  ],
  "recommendations": [
    "Не полагаться на геоблокировку: распределять фильтрацию по сигнатурам и поведению трафика, а не по странам-источникам.",
    "Финансовым организациям учитывать, что DDoS может отвлекать внимание от попытки проникновения, и усиливать мониторинг во время атак.",
    "Готовить защиту к многосуточным атакам на уровне приложений и к мультивекторным сценариям, а не только к пиковой мощности.",
    "Заранее отделять легитимный трафик ИИ-агентов-покупателей от вредоносных ботов, чтобы защита не блокировала клиентов."
  ],
  "why_it_matters": "Годовая статистика одного из крупных российских провайдеров защиты от DDoS показывает рост числа и длительности атак и смещение на финтех, онлайн-ставки и ритейл — ориентир для планирования защиты на 2027 год.",
  "source_note": "Выжимка по пресс-релизу CURATOR в CNews (10.12.2026) и материалу Anti-Malware.ru с пресс-конференции компании; сайт curator.pro недоступен из среды запуска. Данные отражают только клиентов CURATOR, а не весь рынок. Расхождение: по CNews, самая мощная атака года — 2,07 Тбит/с, по Anti-Malware.ru со слов гендиректора — 2,7 Тбит/с.",
  "en": {
    "title": "Curator: DDoS attacks grew 57% in 2026",
    "tldr": "Preliminary 2026 results from CURATOR's protection infrastructure: DDoS attacks grew 57%, multi-vector attacks 78%, and attacks above 1 Tbps 3.3-fold (20 vs 6). Fintech received 38.8% of attacks versus 21.7% a year earlier, and the longest attack, on a bank, lasted 200 hours.",
    "summary": "CURATOR summarised 2026 based on its own protection network (January to early December). DDoS attacks grew 57% on 2025, multi-vector attacks 78%, and attacks above 1 Tbps reached 20 versus six. The 2025 record (3.5 Tbps) was not broken: CEO Dmitry Tkachev links this to the fragmentation of large botnets after law enforcement action and competition among groups for vulnerable devices; still, the largest botnet detected had 13.5 million devices. The most powerful attack of the year hit a bookmaker in March, followed by a marketplace (1.7 Tbps) and a telecom operator (1.4 Tbps). The longest attack lasted 200 hours against a bank (1.7 times the 2025 record), followed by online retail (79.9 h) and media (75.3 h). Sector breakdown: fintech 38.8% (21.7% in 2025), IT and telecom 16.3%, e-commerce 15.9%, online betting 7.3%, media 6.9%; manufacturing dropped out of the top five. Leading source countries are the US (15.7%), Russia and Brazil (8.9% each); the top ten account for 53.3% of attacks, so geoblocking is increasingly ineffective. Bot request volume grew 6.1%; almost 87% of malicious bot activity targeted online retail (46.84%), online betting (17%), media (11.8%) and transport and logistics (11.04%). The peak bot attack reached 180,000 requests per second against media; the longest lasted over two weeks (178 million requests blocked). For 2027 the company expects AI to make attacks cheaper, DDoS to be used for unfair competition, and traffic from AI shopping agents to grow.",
    "key_findings": [
      "DDoS attacks on CURATOR customers grew 57%, multi-vector attacks 78%, and attacks above 1 Tbps reached 20 versus six in 2025.",
      "Fintech is the main target: 38.8% of attacks versus 21.7% a year earlier; online betting entered the top five, displacing manufacturing.",
      "Peak power fell below the 2025 record (3.5 Tbps) as botnets fragment after law enforcement action, but the largest still had 13.5 million devices.",
      "The longest attack lasted 200 hours against a bank, 1.7 times last year's record.",
      "The top ten source countries account for only 53.3% of attacks, so geography-based blocking is increasingly ineffective.",
      "87% of malicious bot activity hit four sectors, almost half of it online retail (46.84%)."
    ],
    "stats": [
      { "value": "+57%", "label": "growth in DDoS attacks in 2026" },
      { "value": "x3.3", "label": "growth in attacks above 1 Tbps (20 vs 6)" },
      { "value": "38.8%", "label": "of attacks hit fintech (21.7% in 2025)" },
      { "value": "200 h", "label": "longest attack (bank)" }
    ],
    "recommendations": [
      "Do not rely on geoblocking: filter by traffic signatures and behaviour rather than source country.",
      "Financial organisations should assume DDoS may divert attention from an intrusion attempt and strengthen monitoring during attacks.",
      "Prepare defences for multi-day application-layer attacks and multi-vector scenarios, not only peak volume.",
      "Separate legitimate AI shopping-agent traffic from malicious bots in advance so protection does not block customers."
    ],
    "why_it_matters": "Annual statistics from one of the large Russian DDoS protection providers show more and longer attacks shifting to fintech, online betting and retail - a reference point for 2027 defence planning.",
    "source_note": "Summary based on CURATOR's press release in CNews (10 December 2026) and Anti-Malware.ru coverage of the company's press conference; curator.pro was not reachable from the run environment. Data reflects CURATOR customers only, not the whole market. Discrepancy: CNews gives the year's most powerful attack as 2.07 Tbps, Anti-Malware.ru quoting the CEO as 2.7 Tbps."
  }
});
