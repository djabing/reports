RDB.add({
  "id": "2026-10-unit42-retail-peak-season-threats",
  "vendor": "unit42",
  "title": "Unwrapping Retail Peak Season Cyber Threats",
  "title_ru": "Угрозы для ритейла в сезон праздничных продаж: 565 ритейлеров на сайтах утечек вымогателей с начала 2026 г. и ИИ-ускоренные атаки",
  "url": "https://unit42.paloaltonetworks.com/unwrapping-retail-cyber-threats/",
  "pdf_url": "",
  "published": "2026-10-28",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "industry",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "программы-вымогатели",
    "утечки данных",
    "DDoS",
    "веб-скимминг",
    "угон аккаунтов",
    "мошенничество",
    "ИИ в атаках"
  ],
  "sectors": [
    "Ритейл"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Перед сезоном праздничных продаж 2026 г. Unit 42 перечисляет главные угрозы для ритейла: вымогатели, кража данных с вымогательством, DDoS, веб-скимминг, угон учётных записей покупателей и мошенничество с подарочными картами. По данным Unit 42, к 30 сентября 2026 г. операторы вымогателей заявили о 565 жертвах из розничной торговли, а ИИ-модели уже позволяют сжать вторжение до менее чем 10 часов.",
  "summary": "Чаще всего ритейлеров в 2026 г. заявляли своими жертвами TGR-CRI-1173 (The Gentlemen), Spikey Scorpius (Qilin) и Howling Scorpius (Akira); медианная выручка пострадавших компаний — около 22 млн долл. Bling Libra (ShinyHunters) и Hazy Scorpius (CL0P) делают ставку на кражу данных без шифрования: по отчёту Unit 42 Global IR Report 2026, в 2025 г. доля инцидентов вымогательства без шифрования (78%) впервые за несколько лет опустилась ниже 90%. Среди примеров прошлых сезонов — DDoS-атака NoName057(16) с ботнетом DDoSia в декабре 2025 г., парализовавшая отслеживание посылок и платёжные сервисы, и эксплуатация уязвимости CosmicSting (CVE-2024-34102) в октябре 2024 г., затронувшая около 5% интернет-магазинов на популярных платформах. Unit 42 продолжает отслеживать кампанию по мошенничеству с подарочными картами Jingle Thief как CL-CRI-1032 (Storm-0539): фишинг и смишинг сотрудников, доступ к облачной инфраструктуре и выпуск несанкционированных подарочных карт. Прогноз Unit 42 о применении передовых ИИ-моделей злоумышленниками в течение 3–5 месяцев уже сбылся: в одном инциденте атака заняла менее 10 часов вместо как минимум двух недель работы нескольких операторов-людей.",
  "key_findings": [
    "К 30 сентября 2026 г. операторы вымогателей заявили о 565 жертвах из розничной торговли; лидеры — The Gentlemen, Qilin и Akira.",
    "Кража данных без шифрования (Bling Libra, CL0P) продолжает расти и бьёт по доверию покупателей к сохранности их персональных данных.",
    "В сезон продаж ритейлеру угрожают DDoS на e-commerce и платёжные API, веб-скимминг на страницах оформления заказа и credential stuffing против программ лояльности.",
    "Мошенничество с подарочными картами CL-CRI-1032 (Storm-0539, кампания Jingle Thief) начинается с фишинга и смишинга сотрудников и продолжается в облачной инфраструктуре ритейлера.",
    "ИИ-модели позволяют одному атакующему провести вторжение менее чем за 10 часов вместо двух недель работы команды."
  ],
  "stats": [
    {
      "value": "565",
      "label": "ритейлеров заявлены жертвами вымогателей с начала 2026 г. (на 30 сентября)"
    },
    {
      "value": "~$22 млн",
      "label": "медианная выручка пострадавших ритейлеров"
    },
    {
      "value": "<10 ч",
      "label": "длительность ИИ-ускоренного вторжения вместо как минимум двух недель"
    },
    {
      "value": "~5%",
      "label": "интернет-магазинов на популярных платформах затронула эксплуатация CosmicSting в 2024 г."
    }
  ],
  "actors": [
    "TGR-CRI-1173",
    "The Gentlemen",
    "Spikey Scorpius",
    "Qilin",
    "Howling Scorpius",
    "Akira",
    "Bling Libra",
    "ShinyHunters",
    "Hazy Scorpius",
    "CL0P",
    "NoName057(16)",
    "CL-CRI-1032",
    "Storm-0539"
  ],
  "malware": [
    "DDoSia"
  ],
  "cves": [
    "CVE-2024-34102"
  ],
  "ttps": [
    {
      "id": "T1486",
      "name": "Data Encrypted for Impact"
    },
    {
      "id": "T1498",
      "name": "Network Denial of Service"
    },
    {
      "id": "T1110.004",
      "name": "Brute Force: Credential Stuffing"
    },
    {
      "id": "T1056.003",
      "name": "Input Capture: Web Portal Capture"
    },
    {
      "id": "T1566",
      "name": "Phishing"
    }
  ],
  "recommendations": [
    "Сочетать поведенческую защиту конечных точек с автоматической изоляцией, сегментацией сети и доступом по модели нулевого доверия, чтобы ограничить вымогателей.",
    "Развернуть DLP и непрерывное управление поверхностью атаки для выявления утечек и публично доступных систем.",
    "Защищать веб-приложения и API (WAAP) с ограничением частоты запросов и защитой от ботов, а уязвимости и дрейф конфигураций устранять до праздничной заморозки изменений.",
    "Объединить телеметрию конечных точек, сети, облака и учётных записей в автоматизированный SOC, чтобы сократить время обнаружения и реагирования с часов до минут."
  ],
  "why_it_matters": "Праздничный сезон — самый прибыльный для ритейла, а заморозка изменений ограничивает возможности защиты; на этом фоне ИИ-ускоренные атаки, сжимающие вторжение до часов, требуют реагирования за минуты.",
  "source_note": "Выжимка по первоисточнику — публикации Unit 42 (Palo Alto Networks) от 28.10.2026. Собственные данные Unit 42 — статистика заявленных жертв вымогателей и отслеживание кластеров; рыночные цифры и часть исторических примеров приведены Unit 42 по внешним источникам.",
  "en": {
    "tldr": "Ahead of the 2026 holiday shopping season Unit 42 lists the main threats to retail: ransomware, data theft and extortion, DDoS, digital skimming, customer account takeover and gift card fraud. According to Unit 42, ransomware operators had claimed 565 retail victims by 30 September 2026, and frontier AI models already allow an intrusion to be compressed to under 10 hours.",
    "summary": "The top ransomware operators claiming retail victims in 2026 are TGR-CRI-1173 (The Gentlemen), Spikey Scorpius (Qilin) and Howling Scorpius (Akira); the median victim revenue is around $22 million. Bling Libra (ShinyHunters) and Hazy Scorpius (CL0P) rely on data theft without encryption: per the 2026 Unit 42 Global IR Report, the share of extortion incidents without encryption (78%) in 2025 dropped below the 90% range for the first time in several years. Examples from past seasons include a December 2025 DDoS attack by NoName057(16) using the DDoSia botnet that paralysed package tracking and payment services, and exploitation of the CosmicSting flaw (CVE-2024-34102) in October 2024 that affected roughly 5% of online stores on prominent platforms. Unit 42 continues to track the Jingle Thief gift card fraud campaign as CL-CRI-1032 (Storm-0539): phishing and smishing of employees, access to cloud infrastructure and issuance of unauthorised gift cards. Unit 42's prediction that attackers would weaponise frontier AI within 3–5 months has come true: in one incident the intrusion took under 10 hours instead of at least two weeks of work by several human operators.",
    "key_findings": [
      "By 30 September 2026 ransomware operators had claimed 565 retail victims; the leaders are The Gentlemen, Qilin and Akira.",
      "Encryption-free data theft (Bling Libra, CL0P) keeps growing and undermines shoppers' trust that their personal data is safe.",
      "In peak season retailers face DDoS on e-commerce and payment APIs, skimming on checkout pages and credential stuffing against loyalty programmes.",
      "Gift card fraud by CL-CRI-1032 (Storm-0539, the Jingle Thief campaign) starts with phishing and smishing of employees and continues in the retailer's cloud infrastructure.",
      "AI models let a single attacker complete an intrusion in under 10 hours instead of two weeks of team effort."
    ],
    "stats": [
      {
        "value": "565",
        "label": "retailers claimed as ransomware victims in 2026 (as of 30 September)"
      },
      {
        "value": "~$22M",
        "label": "median revenue of affected retailers"
      },
      {
        "value": "<10 h",
        "label": "duration of an AI-accelerated intrusion instead of at least two weeks"
      },
      {
        "value": "~5%",
        "label": "of online stores on prominent platforms affected by CosmicSting exploitation in 2024"
      }
    ],
    "recommendations": [
      "Combine behavioural endpoint protection with automated isolation, network segmentation and zero trust access to contain ransomware.",
      "Deploy DLP and continuous attack surface management to detect exfiltration and publicly accessible systems.",
      "Protect web apps and APIs (WAAP) with rate limiting and bot mitigation, and fix vulnerabilities and configuration drift before holiday code freezes.",
      "Unify endpoint, network, cloud and identity telemetry in an automated SOC to cut detection and response times from hours to minutes."
    ],
    "why_it_matters": "The holiday season is retail's most profitable period while code freezes limit defensive changes; against this backdrop, AI-accelerated attacks that compress intrusions to hours demand response in minutes.",
    "source_note": "Summary based on the primary source — Unit 42 (Palo Alto Networks) post of 28 Oct 2026. Unit 42's own data covers claimed ransomware victim statistics and cluster tracking; market figures and some historical examples are cited by Unit 42 from external sources."
  }
});
