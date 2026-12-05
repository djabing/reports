RDB.add({
  "id": "2026-10-kaspersky-cyberpulse-public-sector",
  "vendor": "kaspersky",
  "title": "Количество кибератак на госучреждения в России через съёмные носители в 2026 году выросло на 25%",
  "title_ru": "Киберпульс. Госсектор: атаки через съёмные носители на госучреждения в России выросли на 25%",
  "url": "https://www.kaspersky.ru/about/press-releases/kolichestvo-kiberatak-na-gosuchrezhdeniya-v-rossii-cherez-suyomnye-nositeli-v-2026-godu-vyroslo-na-25",
  "pdf_url": "https://content.kaspersky-labs.com/se/media/ru/business-security/enterprise/cyberpulse-public-sector-research-2026.pdf",
  "published": "2026-10-08",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "industry",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "Киберпульс",
    "съёмные носители",
    "стилеры",
    "шпионское ПО",
    "кибершпионаж",
    "цепочка поставок"
  ],
  "sectors": [
    "Госсектор"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "В бюллетене «Киберпульс. Госсектор» «Лаборатория Касперского» сообщила, что в I полугодии 2026 г. число атак на российские госучреждения, источником которых были съёмные носители, выросло на 25% ко II полугодию 2025 г. Атаки с использованием стилеров выросли на 82%, шпионских программ — на 11%, эксплойтов — на 14%.",
  "summary": "Бюллетень представлен на форуме «Цифровые решения». Госсектор входит в тройку самых атакуемых отраслей по глобальным данным центра сервисов кибербезопасности Kaspersky. Госорганизации усилили веб-фильтрацию и сократили число инцидентов с массовыми угрозами, поэтому злоумышленники чаще прибегают к локальным векторам — съёмным носителям, чтобы обойти сетевые средства защиты: таких атак в I полугодии 2026 г. стало на 25% больше, чем во II полугодии 2025 г. По данным Kaspersky GReAT, за тот же период атаки со стилерами паролей выросли на 82%, со шпионским ПО — на 11%, с эксплойтами — на 14%; атаки шифровальщиков остаются на стабильно высоком уровне. Прогноз для отрасли: «периметр» госорганизаций окончательно размоется из-за зависимости от подрядчиков и интеграторов, доверенное ПО (обновления, библиотеки, репозитории) станет одним из главных полей атаки, продолжится рост кибершпионажа, атаки будут чаще нацелены на нарушение процессов (невозможность оказать услугу или провести платёж), а автоматизация атак с помощью ИИ потребует автоматизации защиты и XDR-подхода.",
  "key_findings": [
    "Атаки через съёмные носители на госучреждения выросли на 25% (I пол. 2026 к II пол. 2025) — злоумышленники обходят усиленную веб-фильтрацию локальными векторами.",
    "Атаки со стилерами паролей выросли на 82%, со шпионским ПО — на 11%, с эксплойтами — на 14%.",
    "Шифровальщики остаются на стабильно высоком уровне.",
    "Компрометация подрядчиков и доверенного ПО (обновлений, библиотек, репозиториев) станет главным способом обхода периметра госорганизаций.",
    "Ожидается рост кибершпионажа и атак, нацеленных на нарушение госуслуг и платежей, а не только на кражу данных."
  ],
  "stats": [
    {
      "value": "+25%",
      "label": "атак через съёмные носители (I пол. 2026 к II пол. 2025)"
    },
    {
      "value": "+82%",
      "label": "атак со стилерами паролей"
    },
    {
      "value": "+14%",
      "label": "атак с эксплойтами"
    },
    {
      "value": "+11%",
      "label": "атак со шпионским ПО"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    {
      "id": "T1091",
      "name": "Replication Through Removable Media"
    },
    {
      "id": "T1555",
      "name": "Credentials from Password Stores"
    },
    {
      "id": "T1195",
      "name": "Supply Chain Compromise"
    },
    {
      "id": "T1203",
      "name": "Exploitation for Client Execution"
    }
  ],
  "recommendations": [
    "Контролировать подключение съёмных носителей и проверять их содержимое, а не полагаться только на веб-фильтрацию.",
    "Развивать киберразведку, мониторинг и своевременное выявление аномалий, устранять уязвимости.",
    "Оценивать защищённость подрядчиков и контролировать целостность доверенного ПО и обновлений.",
    "Автоматизировать поиск угроз и корреляцию событий (XDR) с учётом масштабирования атак с помощью ИИ."
  ],
  "why_it_matters": "Российский госсектор — одна из главных мишеней хактивистов, кибершпионов и финансово мотивированных групп; смещение атак к локальным векторам и подрядчикам требует пересмотра защиты, построенной вокруг сетевого периметра.",
  "source_note": "Выжимка по пресс-релизу «Лаборатории Касперского» от 08.10.2026 (форум «Цифровые решения»); PDF бюллетеня «Киберпульс. Госсектор» из среды скачать не удалось. Абсолютные числа атак не раскрываются.",
  "en": {
    "title": "Cyberattacks on Russian government institutions via removable media up 25% in 2026",
    "tldr": "In its 'Cyberpulse. Public Sector' bulletin, Kaspersky reported that in H1 2026 attacks on Russian government institutions originating from removable media rose 25% versus H2 2025. Attacks using password stealers rose 82%, spyware 11% and exploits 14%.",
    "summary": "The bulletin was presented at the Digital Solutions forum. The public sector is among the three most attacked industries according to global data from Kaspersky's security services centre. Government organisations have strengthened web filtering and reduced incidents involving mass threats, so attackers increasingly turn to local vectors — removable media — to bypass network defences: such attacks rose 25% in H1 2026 compared with H2 2025. According to Kaspersky GReAT, over the same period attacks with password stealers grew 82%, spyware 11% and exploits 14%, while ransomware remains consistently high. The outlook for the sector: the government 'perimeter' will dissolve completely due to reliance on contractors and integrators, trusted software (updates, libraries, repositories) will become a major attack surface, cyberespionage will keep growing, attacks will increasingly aim to disrupt processes (inability to deliver a service or make a payment), and AI-automated attacks will require automated defence and an XDR approach.",
    "key_findings": [
      "Attacks via removable media on government institutions rose 25% (H1 2026 vs H2 2025) as attackers bypass stronger web filtering with local vectors.",
      "Attacks with password stealers rose 82%, spyware 11% and exploits 14%.",
      "Ransomware remains at a consistently high level.",
      "Compromising contractors and trusted software (updates, libraries, repositories) will become the main way around government perimeters.",
      "Cyberespionage and attacks aimed at disrupting public services and payments, not just stealing data, are expected to grow."
    ],
    "stats": [
      {
        "value": "+25%",
        "label": "attacks via removable media (H1 2026 vs H2 2025)"
      },
      {
        "value": "+82%",
        "label": "attacks with password stealers"
      },
      {
        "value": "+14%",
        "label": "attacks with exploits"
      },
      {
        "value": "+11%",
        "label": "attacks with spyware"
      }
    ],
    "recommendations": [
      "Control removable media connections and scan their contents rather than relying on web filtering alone.",
      "Invest in threat intelligence, monitoring and timely anomaly detection, and remediate vulnerabilities.",
      "Assess contractor security and verify the integrity of trusted software and updates.",
      "Automate threat hunting and event correlation (XDR) given AI-driven scaling of attacks."
    ],
    "why_it_matters": "Russia's public sector is a prime target for hacktivists, cyberspies and financially motivated groups; the shift to local vectors and contractors calls for rethinking defences built around the network perimeter.",
    "source_note": "Summary based on Kaspersky's Russian-language press release of 8 Oct 2026 (Digital Solutions forum); the 'Cyberpulse. Public Sector' bulletin PDF could not be downloaded from this environment. Absolute attack counts are not disclosed."
  }
});
