RDB.add({
  "id": "2026-12-cccs-national-cyber-threat-assessment-2027-2028",
  "vendor": "cccs",
  "title": "National Cyber Threat Assessment 2027-2028",
  "title_ru": "Канадский центр кибербезопасности: Национальная оценка киберугроз 2027–2028 — кибероперации в конфликтах, цифровой суверенитет и агентный ИИ",
  "url": "https://www.cyber.gc.ca/en/guidance/national-cyber-threat-assessment-2027-2028",
  "pdf_url": "https://www.cyber.gc.ca/sites/default/files/national-cyber-threat-assessment-2027-2028.pdf",
  "published": "2026-12-15",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "landscape",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "tags": [
    "ландшафт угроз",
    "годовой отчёт",
    "госгруппировки",
    "ИИ-атаки",
    "автономные агенты",
    "цифровой суверенитет",
    "программы-вымогатели",
    "постквантовая криптография"
  ],
  "sectors": [
    "Госсектор",
    "Критическая инфраструктура",
    "Энергетика",
    "Телеком",
    "Оборона",
    "Наука"
  ],
  "regions": [
    "Канада",
    "Глобально"
  ],
  "actors": [
    "Salt Typhoon",
    "Sandworm",
    "APT5",
    "Handala",
    "ShinyHunters"
  ],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Новая двухлетняя оценка Канадского центра кибербезопасности (CSE) строится вокруг четырёх тем: кибероперации в конфликтах, угрозы экономической безопасности, цифровой суверенитет и ускорение технологий. Главный вывод — ИИ почти наверняка станет определяющим фактором киберугроз до 2028 года, а государства-противники (прежде всего Россия и КНР, по оценке ведомства) заранее закрепляются в западных системах на случай конфликта.",
  "summary": "NCTA 2027–2028 обновляет оценки 2023–2024 и 2025–2026 и основана на открытых и закрытых источниках по состоянию на 25 ноября 2026 года; вероятность выражена стандартной оценочной шкалой. В теме конфликтов ведомство считает очень вероятным, что критическая инфраструктура Канады (вода, электроэнергия, топливо, связь, транспорт) будет рассматриваться как приоритетная цель, а последствия зарубежных конфликтов, таких как война с Ираном 2026 года, могут затрагивать Канаду косвенно. В экономической теме выделены шпионаж против оборонно-промышленной базы и исследований, атаки на личные устройства и программы-вымогатели как крупнейшая киберугроза канадцам: в 2025 году три самые активные группировки дали почти половину всей активности вымогателей в стране, а число инцидентов в ряде отраслей, включая критическую инфраструктуру, заметно выросло с 2023 по 2025 год. Тема цифрового суверенитета описывает зависимость от иностранных поставщиков: американские компании занимают около 60% рынка облачной инфраструктуры Канады и более 90% рынка офисного ПО. Тема технологий фиксирует, что автономные ИИ-агенты резко сокращают время реакции защитников, ИИ-инфраструктура становится целью и стратегической зависимостью, а государства продолжают собирать зашифрованные данные по схеме «собери сейчас — расшифруй потом».",
  "key_findings": [
    "Государственные киберпрограммы, по оценке ведомства прежде всего России и КНР, наращивают наступательный потенциал и в ряде случаев заранее закрепляются в западных системах, чтобы использовать доступ в конфликте.",
    "Критическая инфраструктура Канады очень вероятно будет приоритетной целью в конфликте; удар может задеть и системы двойного назначения.",
    "Программы-вымогатели названы крупнейшей киберугрозой для канадцев; рынок RaaS устойчив к разгромам и, вероятно, будет концентрироваться в руках немногих группировок.",
    "Зависимость от иностранных технологических поставщиков создаёт единые точки отказа и может использоваться как инструмент государственного давления.",
    "ИИ почти наверняка станет главным фактором угроз до 2028 года: агенты автоматизируют многоэтапные кампании, а ИИ-лаборатории, ЦОДы и конвейеры обучения моделей становятся целями."
  ],
  "stats": [
    {
      "value": "~50%",
      "label": "доля трёх самых активных группировок во всей активности вымогателей в Канаде в 2025 году"
    },
    {
      "value": "~60%",
      "label": "доля американских компаний на рынке облачной инфраструктуры Канады"
    },
    {
      "value": ">90%",
      "label": "доля американских компаний на канадском рынке офисного ПО"
    },
    {
      "value": "25.11.2026",
      "label": "дата отсечки информации для оценки"
    }
  ],
  "recommendations": [
    "Рассматривать технический долг (устаревшие и неподдерживаемые системы) как риск безопасности и планомерно его сокращать.",
    "Держать в порядке базовые меры: MFA, устойчивую к фишингу, своевременные обновления, безопасные конфигурации, проверенные резервные копии и журналирование.",
    "Планировать устойчивость к отказу иностранных облачных и программных поставщиков и к последствиям зарубежных конфликтов.",
    "Начать переход на стандартизированную постквантовую криптографию."
  ],
  "why_it_matters": "Флагманская национальная оценка союзной спецслужбы фиксирует перелом: ИИ-агенты и подготовка государств к кибероперациям в конфликтах меняют темп угроз, а базовая гигиена и управление зависимостями становятся вопросом устойчивости страны.",
  "source_note": "Отчёт Canadian Centre for Cyber Security (CSE) «National Cyber Threat Assessment 2027-2028», опубликован 15.12.2026; выжимка сделана по полному PDF. Атрибуция угроз конкретным государствам — оценки канадского ведомства.",
  "en": {
    "tldr": "The Canadian Centre for Cyber Security's (CSE) new two-year assessment is built around four themes: cyber in conflict, threats to economic security, digital sovereignty and accelerating technology. Its central judgement is that AI will almost certainly be the dominant variable in cyber threats through 2028, while state adversaries (chiefly Russia and the PRC, in the agency's assessment) are pre-positioning in Western systems for use in a conflict.",
    "summary": "NCTA 2027-2028 updates the 2023-2024 and 2025-2026 assessments and draws on classified and unclassified reporting as of 25 November 2026, using standard estimative language. On conflict, the agency judges it very likely that Canadian critical infrastructure (water, electricity, fuel, communications, transport) will be seen as a high-value target, and that conflicts abroad, such as the 2026 Iran War, can affect Canada indirectly. The economic theme covers espionage against the defence industrial base and research, targeting of personal devices, and ransomware as the largest cyber threat to Canadians: in 2025 the three most active groups accounted for just under half of all ransomware activity in Canada, and incidents rose significantly in several sectors, including critical infrastructure, between 2023 and 2025. The digital sovereignty theme describes reliance on foreign providers: US companies hold about 60% of Canada's cloud infrastructure market and over 90% of its office software market. The technology theme notes that autonomous AI agents sharply reduce defenders' response time, that AI infrastructure is becoming both a target and a strategic dependency, and that states keep harvesting encrypted data to decrypt later.",
    "key_findings": [
      "State cyber programs, chiefly Russia's and the PRC's in the agency's assessment, are building offensive capability and in some cases pre-positioning in Western systems for use in a conflict.",
      "Canadian critical infrastructure is very likely a high-value target in a conflict, and attacks may also affect dual-use systems.",
      "Ransomware is named the largest cyber threat to Canadians; the RaaS market is resilient to disruption and likely to be dominated by fewer groups.",
      "Dependence on foreign technology providers creates single points of failure and can be used as a tool of state leverage.",
      "AI will almost certainly be the dominant threat variable through 2028: agents automate multi-stage campaigns, and AI labs, data centres and training pipelines are becoming targets."
    ],
    "stats": [
      {
        "value": "~50%",
        "label": "share of all ransomware activity in Canada in 2025 from the three most active groups"
      },
      {
        "value": "~60%",
        "label": "US companies' share of Canada's cloud infrastructure market"
      },
      {
        "value": ">90%",
        "label": "US companies' share of Canada's office software market"
      },
      {
        "value": "25 Nov 2026",
        "label": "information cut-off date for the assessment"
      }
    ],
    "recommendations": [
      "Treat technical debt (outdated and unsupported systems) as a security risk and reduce it systematically.",
      "Keep the basics in place: phishing-resistant MFA, timely patching, secure configurations, tested backups and logging.",
      "Plan for resilience to failures of foreign cloud and software providers and to spillover from conflicts abroad.",
      "Begin migrating to standardised post-quantum cryptography."
    ],
    "why_it_matters": "An allied agency's flagship national assessment marks a turning point: AI agents and state preparation for cyber operations in conflict are changing the tempo of threats, making basic hygiene and dependency management a matter of national resilience.",
    "source_note": "Canadian Centre for Cyber Security (CSE), National Cyber Threat Assessment 2027-2028, published 15 Dec 2026; summarised from the full PDF. Attribution to specific states reflects the Canadian agency's assessments."
  }
});
