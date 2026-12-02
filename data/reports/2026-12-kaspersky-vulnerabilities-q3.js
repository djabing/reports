RDB.add({
  "id": "2026-12-kaspersky-vulnerabilities-q3",
  "vendor": "kaspersky-securelist",
  "title": "Exploits and vulnerabilities in Q3 2026",
  "title_ru": "Эксплойты и уязвимости в III квартале 2026 года",
  "url": "https://securelist.com/vulnerabilities-and-exploits-in-q3-2026/122124/",
  "pdf_url": "",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-02",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 3,
  "tier": "analytics",
  "tags": [
    "уязвимости",
    "эксплойты",
    "ИИ",
    "C2-фреймворки",
    "квартальный обзор"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "Cobalt Strike",
    "Metasploit",
    "AdaptixC2",
    "Havoc",
    "Sliver"
  ],
  "cves": [
    "CVE-2026-0257",
    "CVE-2026-15409",
    "CVE-2025-62593",
    "CVE-2026-49869",
    "CVE-2026-55255",
    "CVE-2026-64849",
    "CVE-2026-43503",
    "CVE-2026-43284",
    "CVE-2018-0802",
    "CVE-2017-11882",
    "CVE-2025-8088"
  ],
  "ttps": [
    "T1190",
    "T1203",
    "T1068",
    "T1071"
  ],
  "tldr": "Квартальный обзор Kaspersky фиксирует экспоненциальный рост регистрации уязвимостей из-за массового поиска багов с помощью ИИ: по данным компании, критических уязвимостей в III квартале стало в 2,5 раза больше, чем годом ранее (около 5 тыс.), а всех — в 2,9 раза. Вендоры не успевают проверять и исправлять находки, а часть публикуемых «ИИ-эксплойтов» оказывается нерабочей.",
  "summary": "Отчёт основан на базе знаний уязвимостей Kaspersky (CVE, российская БДУ и GitHub Advisory) и телеметрии. Он описывает дисбаланс: ИИ-инструменты стали рутинным средством поиска уязвимостей, число регистрируемых CVE растёт быстрее возможностей проверки, а AI-сгенерированный код попадает в продакшн без ревью. Число пользователей, столкнувшихся с эксплойтами, выросло и на Windows, и на Linux; в детектированиях по-прежнему лидируют «ветераны» — Equation Editor и WinRAR. В APT-атаках снова доминируют системы удалённого доступа и управления инфраструктурой, в топ-10 вернулась уязвимость Langflow, а самым популярным C2-фреймворком у APT стал Cobalt Strike. Отдельный раздел посвящён уязвимостям ИИ-инструментов: главные слабости — отсутствие аутентификации и инъекции кода в компонентах, обрабатывающих вывод LLM.",
  "key_findings": [
    "По данным Kaspersky, число критических уязвимостей (CVSS > 9) в III квартале 2026 года выросло в 2,5 раза год к году — примерно до 5 тыс.; общее число зарегистрированных уязвимостей — в 2,9 раза. После пика в августе число критических в сентябре снизилось.",
    "Число пользователей Windows, столкнувшихся с эксплойтами, выросло на 21% к прошлому кварталу, Linux — на 37% (пресс-релиз); в детектированиях лидируют старые уязвимости Equation Editor (CVE-2017-11882, CVE-2018-0802) и WinRAR (CVE-2023-38831, CVE-2025-6218, CVE-2025-8088).",
    "APT-группы почти сразу эксплуатируют свежие уязвимости (CVE-2026-0257, CVE-2026-15409), в основном в системах удалённого доступа и управления инфраструктурой; в топ-10 снова попала уязвимость Langflow.",
    "Cobalt Strike вернулся на первое место среди C2-фреймворков APT; популярны также Metasploit, AdaptixC2, Havoc и Sliver.",
    "В продуктах с ИИ/LLM-логикой чаще всего встречаются CWE-306 (нет аутентификации критической функции, 24 случая) и CWE-94 (инъекция кода, 23); отмечены эксплуатируемые уязвимости в Ray, Kestra, Langflow и MLflow.",
    "Растёт доля «эксплойтов», сгенерированных ИИ: их трудно отличить от рабочих, и проверка отнимает время исследователей и вендоров."
  ],
  "stats": [
    {
      "value": "×2,5",
      "label": "рост числа критических уязвимостей в III кв. 2026 г. год к году (≈5 тыс.)"
    },
    {
      "value": "×2,9",
      "label": "рост общего числа зарегистрированных уязвимостей год к году"
    },
    {
      "value": "+21% / +37%",
      "label": "пользователи Windows / Linux, столкнувшиеся с эксплойтами, к II кв."
    },
    {
      "value": "24",
      "label": "уязвимости CWE-306 в продуктах с ИИ/LLM-логикой"
    }
  ],
  "recommendations": [
    "Приоритизировать исправления по вероятности эксплуатации и реальному использованию ПО, а не только по CVSS.",
    "Если патча нет — сразу применять сдерживающие меры: ограничивать сетевой доступ уязвимого компонента, особенно ИИ-оркестраторов и MLOps-панелей.",
    "Закрыть старые уязвимости Office и WinRAR, контролировать публичную доступность систем удалённого доступа.",
    "Проверять опубликованные PoC перед использованием: часть «ИИ-эксплойтов» нерабочая."
  ],
  "why_it_matters": "Показывает, что ИИ кратно ускорил поиск уязвимостей и создал перегрузку на стороне защиты: управлять уязвимостями по старым циклам патчинга становится невозможно.",
  "source_note": "Проверены Securelist от 01.12.2026 (Александр Колесников) и официальный пресс-релиз Kaspersky той же даты: https://www.kaspersky.ru/about/press-releases/chislo-kriticheskih-uyazvimostej-v-tretem-kvartale-2026-goda-vyroslo-v-25-raza . База знаний Kaspersky объединяет CVE, БДУ и GHSA; исторические значения могут пересчитываться. Рост ×2,5/×2,9 год к году и +21%/+37% по пользователям Windows/Linux к предыдущему кварталу — из официального релиза. Графики пользователей в Securelist нормированы к I кварталу 2025 года: изменения индекса в п. п. не следует смешивать с относительным ростом. Размер телеметрической выборки не раскрыт; детектирование эксплойта не равно успешной компрометации. Отдельный PDF не указан.",
  "en": {
    "tldr": "Kaspersky's quarterly review records exponential growth in vulnerability registrations driven by mass AI-assisted bug hunting: according to the company, critical vulnerabilities in Q3 were 2.5 times higher year on year (about 5,000) and all vulnerabilities 2.9 times higher. Vendors cannot verify and fix findings fast enough, and some published 'AI exploits' do not work.",
    "summary": "The report draws on Kaspersky's vulnerability knowledge base (CVE, Russia's BDU and GitHub Advisory) and telemetry. It describes an imbalance: AI tools have become a routine way to find vulnerabilities, CVE registrations outpace verification capacity, and AI-generated code reaches production unreviewed. The number of users encountering exploits rose on both Windows and Linux, with veteran Equation Editor and WinRAR flaws still leading detections. APT attacks again focus on remote access and infrastructure management systems, a Langflow flaw returned to the top 10, and Cobalt Strike became the most used C2 framework among APTs. A dedicated section covers AI tool vulnerabilities, where missing authentication and code injection in components handling LLM output dominate.",
    "key_findings": [
      "According to Kaspersky, critical vulnerabilities (CVSS > 9) in Q3 2026 grew 2.5 times year on year to about 5,000; total registered vulnerabilities grew 2.9 times. Critical registrations peaked in August and fell in September.",
      "Windows users encountering exploits rose 21% quarter on quarter and Linux users 37% (press release); veteran Equation Editor (CVE-2017-11882, CVE-2018-0802) and WinRAR (CVE-2023-38831, CVE-2025-6218, CVE-2025-8088) flaws still lead detections.",
      "APT groups exploit fresh vulnerabilities almost immediately (CVE-2026-0257, CVE-2026-15409), mostly in remote access and infrastructure management systems; a Langflow flaw re-entered the top 10.",
      "Cobalt Strike returned to first place among APT C2 frameworks; Metasploit, AdaptixC2, Havoc and Sliver remain popular.",
      "In products implementing AI/LLM logic, CWE-306 (missing authentication for a critical function, 24 cases) and CWE-94 (code injection, 23) are most common; exploitable flaws in Ray, Kestra, Langflow and MLflow are highlighted.",
      "A growing share of 'exploits' are AI-generated: they are hard to tell apart from working ones and checking them consumes researcher and vendor time."
    ],
    "stats": [
      {
        "value": "x2.5",
        "label": "growth in critical vulnerabilities in Q3 2026 year on year (about 5,000)"
      },
      {
        "value": "x2.9",
        "label": "growth in total registered vulnerabilities year on year"
      },
      {
        "value": "+21% / +37%",
        "label": "Windows / Linux users encountering exploits vs Q2"
      },
      {
        "value": "24",
        "label": "CWE-306 vulnerabilities in products with AI/LLM logic"
      }
    ],
    "recommendations": [
      "Prioritise patches by exploitation likelihood and actual software use, not CVSS alone.",
      "Where no patch exists, apply containment immediately: restrict network access to the vulnerable component, especially AI orchestrators and MLOps dashboards.",
      "Close old Office and WinRAR vulnerabilities and control internet exposure of remote access systems.",
      "Validate published PoCs before relying on them: some 'AI exploits' do not work."
    ],
    "why_it_matters": "Shows that AI has multiplied the pace of vulnerability discovery and overloaded defenders: managing vulnerabilities on legacy patch cycles is no longer viable.",
    "source_note": "Securelist dated 1 December 2026 (Alexander Kolesnikov) and the same-day official Kaspersky release were reviewed: https://www.kaspersky.ru/about/press-releases/chislo-kriticheskih-uyazvimostej-v-tretem-kvartale-2026-goda-vyroslo-v-25-raza . The Kaspersky knowledge base combines CVE, BDU and GHSA; historical counts may be revised. The 2.5x/2.9x year-over-year increases and 21%/37% quarter-over-quarter Windows/Linux user increases come from the official release. Securelist user charts are indexed to Q1 2025: index-point changes must not be confused with relative growth. Telemetry sample size is not disclosed; exploit detection does not mean successful compromise. No standalone PDF is listed."
  }
});
