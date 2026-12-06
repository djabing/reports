RDB.add({
  "id": "2026-09-kaspersky-megafon-phishing-simulations",
  "vendor": "kaspersky",
  "title": "Срочно и официально: «Лаборатория Касперского» и МегаФон выяснили, какие фишинговые письма привлекают внимание сотрудников",
  "title_ru": "Учебный фишинг Kaspersky и МегаФона: сотрудники больше всего доверяют письмам «от ФНС и Госуслуг», доля ввода учётных данных выросла до 11,3%",
  "url": "https://www.kaspersky.ru/about/press-releases/srochno-i-oficialno-laboratoriya-kasperskogo-i-megafon-vyyasnili-kakie-fishingovye-pisma-privlekayut-vnimanie-sotrudnikov",
  "pdf_url": "",
  "published": "2026-09-07",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "phishing",
  "lang": "ru",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "фишинговые симуляции",
    "обучение сотрудников",
    "социальная инженерия",
    "фишинг"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "По статистике учебных фишинговых рассылок платформ МегаФона и Kaspersky ASAP за 2024 — август 2026 года, сотрудники стали чаще открывать письма (43%), но реже переходить по ссылкам (22%); при этом доля ввода учётных данных выросла до 11,3%. Сильнее всего срабатывают имитации писем от госорганов и срочных рабочих запросов.",
  "summary": "Раньше сотрудники чаще реагировали на письма о корпоративных мероприятиях и премиях: в 2024 году лидировали шаблоны «введение дресс-кода» (77% переходов) и «фото с корпоратива» (32%), в 2025-м — «расчёт премий» (66,5%) и «пароль к аккаунту». В 2026 году наибольшее доверие вызывают письма от имени ФНС и Госуслуг. По данным МегаФона, доля открытых писем выросла с 40% до 43%, доля переходов по ссылкам после прочтения снизилась до 22% (40% в 2025-м и 35% в 2024-м), доля открытых вложений — до 7% (9% и 8,3%), но доля компрометации данных (переход и ввод учётных данных) выросла до 11,3% против 10% в два предыдущих года. По данным «Лаборатории Касперского», в 2026 году по ссылке из письма «Необходимо согласование запроса» перешли 48% получателей, из уведомления о нарушении политики использования интернет-ресурсов — 38%, из письма о новом плане эвакуации — 34%. После обучения переходят по ссылке лишь 1,5% сотрудников, а доля компрометации данных падает до 0,3%.",
  "key_findings": [
    "Фокус доверия сместился с корпоративных тем (дресс-код, премии) на письма от госорганов — ФНС и Госуслуг.",
    "Сотрудники чаще открывают учебные фишинговые письма (43% против 40%), но реже переходят по ссылкам (22% против 40% годом ранее).",
    "Доля компрометации — ввода учётных данных после перехода — выросла до 11,3% (10% в 2024–2025 годах).",
    "Самые эффективные приманки 2026 года — срочные рабочие запросы (48%), уведомления ИБ о нарушениях (38%) и план эвакуации (34%).",
    "После обучения доля переходов падает до 1,5%, а компрометации — до 0,3%."
  ],
  "stats": [
    {
      "value": "11,3%",
      "label": "сотрудников ввели учётные данные в учебной атаке"
    },
    {
      "value": "43%",
      "label": "открывают имитации фишинговых писем"
    },
    {
      "value": "48%",
      "label": "перешли по ссылке из письма «Необходимо согласование запроса»"
    },
    {
      "value": "0,3%",
      "label": "компрометация после обучения"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1566.002",
    "T1566.001",
    "T1598.003",
    "T1656"
  ],
  "recommendations": [
    "Включать в учебные рассылки актуальные приманки — письма от имени госорганов, службы ИБ и срочные рабочие запросы.",
    "Регулярно обучать сотрудников и измерять не только переходы, но и ввод учётных данных — именно этот показатель растёт.",
    "Дополнить обучение технической защитой: MFA и фильтрацией почты, чтобы снизить ущерб от тех, кто всё же введёт пароль."
  ],
  "why_it_matters": "Рост доли сотрудников, вводящих учётные данные, и доверие к письмам «от госорганов» показывают, на какие темы будут опираться реальные фишинговые кампании против российских компаний.",
  "source_note": "Пресс-релиз «Лаборатории Касперского» (7.09.2026) по статистике платформ МегаФон Security Awareness и Kaspersky Automated Security Awareness Platform за 2024–2025 годы и январь–август 2026 года. Данные учебных, а не реальных атак; часть показателей — по данным МегаФона.",
  "en": {
    "title": "Urgent and official: Kaspersky and MegaFon find out which phishing emails attract employees' attention",
    "tldr": "According to simulated phishing statistics from MegaFon's and Kaspersky ASAP platforms for 2024 to August 2026, employees open emails more often (43%) but click links less (22%), while the share entering credentials rose to 11.3%. Emails imitating government agencies and urgent work requests work best.",
    "summary": "Employees used to respond more to emails about corporate events and bonuses: in 2024 the top templates were \"new dress code\" (77% clicks) and \"corporate party photos\" (32%), in 2025 \"bonus calculation\" (66.5%) and \"account password\". In 2026 emails purporting to come from the Federal Tax Service and the Gosuslugi public services portal inspire the most trust. According to MegaFon, the share of opened emails rose from 40% to 43%, the share of link clicks after reading fell to 22% (40% in 2025 and 35% in 2024) and opened attachments to 7% (9% and 8.3%), but the data compromise rate (clicking and entering credentials) rose to 11.3% from 10% in the previous two years. According to Kaspersky, in 2026 48% of recipients clicked the link in a \"request approval needed\" email, 38% in a notice of internet use policy violation and 34% in an email about a new evacuation plan. After training only 1.5% of employees click links and data compromise falls to 0.3%.",
    "key_findings": [
      "Trust has shifted from corporate themes (dress code, bonuses) to emails from government bodies such as the tax service and Gosuslugi.",
      "Employees open simulated phishing emails more often (43% vs 40%) but click links less (22% vs 40% a year earlier).",
      "The compromise rate, entering credentials after clicking, rose to 11.3% (10% in 2024-2025).",
      "The most effective 2026 lures are urgent work requests (48%), security policy violation notices (38%) and an evacuation plan (34%).",
      "After training, clicks fall to 1.5% and compromise to 0.3%."
    ],
    "stats": [
      {
        "value": "11.3%",
        "label": "of employees entered credentials in a simulated attack"
      },
      {
        "value": "43%",
        "label": "open simulated phishing emails"
      },
      {
        "value": "48%",
        "label": "clicked a \"request approval needed\" email"
      },
      {
        "value": "0.3%",
        "label": "compromise rate after training"
      }
    ],
    "recommendations": [
      "Include current lures in simulations: emails from government bodies, the security team and urgent work requests.",
      "Train employees regularly and measure not just clicks but credential entry, the metric that is growing.",
      "Back training with technical controls such as MFA and email filtering to limit damage from those who still enter a password."
    ],
    "why_it_matters": "The rising share of employees entering credentials and trust in emails \"from government agencies\" show which themes real phishing campaigns against Russian companies will rely on.",
    "source_note": "Kaspersky press release (7 September 2026) based on MegaFon Security Awareness and Kaspersky Automated Security Awareness Platform statistics for 2024-2025 and January-August 2026. The data come from simulated rather than real attacks; some figures are MegaFon's."
  }
});
