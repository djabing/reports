RDB.add({
  "id": "2026-11-netskope-manufacturing-2026",
  "vendor": "netskope",
  "title": "Netskope Threat Labs Report: Manufacturing 2026",
  "title_ru": "Netskope Threat Labs: производство 2026 — ИИ в промышленности, MCP и утечки регулируемых данных",
  "url": "https://threatlabs.netskope.com/reports/2026/threat-labs-report-manufacturing-2026",
  "pdf_url": null,
  "published": "2026-11-10",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "industry",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "теневой ИИ",
    "MCP",
    "утечки данных",
    "отраслевой обзор"
  ],
  "sectors": [
    "Промышленность"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1566.002",
    "T1189",
    "T1567"
  ],
  "tldr": "По телеметрии Netskope One за июнь 2025 — август 2026 года, в производственных компаниях доля активных пользователей ИИ выросла с 40% до 67%, а использование корпоративных ИИ-приложений — с 35% до 70%. 57% нарушений политик данных при работе с ИИ касаются регулируемых данных; подключения к удалённым MCP-серверам выросли на 490%.",
  "summary": "Отчёт охватывает автомобилестроение, химию, потребительские товары, пищевую промышленность, авиакосмическую и оборонную отрасль и тяжёлое машиностроение и основан на анонимизированной телеметрии клиентов Netskope. Microsoft Copilot впервые стал самым распространённым ИИ-приложением (90% организаций), за ним Claude Platform (89%) и ChatGPT (76%). Личные ИИ-аккаунты сократились с 75% до 55%, но доля пользователей, переключающихся между личными и корпоративными аккаунтами, выросла с 9% до 25%; 96% сотрудников используют приложения со встроенным ИИ, 90% — системы, обучающиеся на данных пользователей. Нарушения политик данных: регулируемые данные — 57%, пароли и ключи — 19%, интеллектуальная собственность — 16%, исходный код — 9%. Число нечеловеческих сущностей, подключающихся к удалённым MCP-серверам, выросло на 490%, MCP-событий — на 600%. ИИ-тематические приманки выросли примерно с 25 до почти 175 на 100 тыс. пользователей к июню 2026 года, вредоносные ссылки от ИИ-приложений достигли 200 на 100 тыс. в марте 2026 года.",
  "key_findings": [
    "Доля активных пользователей ИИ в производстве выросла с 40% до 67%, Microsoft Copilot используется в 90% организаций.",
    "Корпоративные ИИ-приложения вытесняют личные (70% против 55%), но каждый четвёртый пользователь переключается между ними.",
    "57% нарушений политик данных при работе с ИИ связаны с регулируемыми данными, 19% — с паролями и ключами.",
    "Подключения нечеловеческих сущностей к удалённым MCP-серверам выросли на 490% — новый канал доступа агентов к внешним и внутренним данным.",
    "ИИ-тематические приманки и вредоносные ссылки в ответах ИИ-приложений приходят волнами, пик приманок — около 175 на 100 тыс. пользователей в июне 2026 года."
  ],
  "stats": [
    {
      "value": "67%",
      "label": "сотрудников — активные пользователи ИИ"
    },
    {
      "value": "57%",
      "label": "нарушений политик данных в ИИ — регулируемые данные"
    },
    {
      "value": "+490%",
      "label": "подключений к удалённым MCP-серверам"
    },
    {
      "value": "~175",
      "label": "ИИ-приманок на 100 тыс. пользователей (июнь 2026)"
    }
  ],
  "recommendations": [
    "Применять DLP к отправке регулируемых данных, учётных данных, ИС и кода в личные и ИИ-приложения.",
    "Блокировать ИИ-приложения без бизнес-назначения и контролировать API-трафик к LLM через ИИ-шлюз.",
    "Изолировать в удалённом браузере недавно зарегистрированные домены и проводить red teaming собственных ИИ-развёртываний."
  ],
  "why_it_matters": "Промышленность быстро переходит от чат-ботов к встроенному и агентному ИИ, и главным риском становится утечка регулируемых данных и секретов.",
  "source_note": "Отчёт Netskope Threat Labs, 10.11.2026, по анонимизированной телеметрии Netskope One (июнь 2025 — август 2026). Выборка ограничена клиентами Netskope; часть значений прочитана с графиков.",
  "en": {
    "tldr": "Netskope One telemetry for June 2025-August 2026 shows active AI users in manufacturing rising from 40% to 67% and use of organisation-managed AI apps from 35% to 70%. 57% of AI-related data policy violations involve regulated data; connections to remote MCP servers grew 490%.",
    "summary": "The report covers automotive, chemicals, consumer goods, food and beverage, aerospace and defence and heavy engineering, based on anonymised Netskope customer telemetry. Microsoft Copilot became the most widely used AI app for the first time (90% of organisations), followed by Claude Platform (89%) and ChatGPT (76%). Personal AI accounts fell from 75% to 55%, but users switching between personal and corporate accounts rose from 9% to 25%; 96% of employees use apps with embedded AI and 90% use systems that train on user data. Data policy violations: regulated data 57%, passwords and keys 19%, intellectual property 16%, source code 9%. Non-human entities connecting to remote MCP servers grew 490% and MCP events 600%. AI-themed lures rose from about 25 to nearly 175 per 100,000 users by June 2026, and malicious links returned by AI apps reached 200 per 100,000 in March 2026.",
    "key_findings": [
      "Active AI users in manufacturing rose from 40% to 67%, and Microsoft Copilot is used by 90% of organisations.",
      "Corporate AI apps are displacing personal ones (70% vs 55%), but one in four users switches between them.",
      "57% of AI data policy violations involve regulated data and 19% passwords and keys.",
      "Non-human connections to remote MCP servers grew 490%, a new channel for agents to reach external and internal data.",
      "AI-themed lures and malicious links in AI app responses arrive in waves; lures peaked at about 175 per 100,000 users in June 2026."
    ],
    "stats": [
      {
        "value": "67%",
        "label": "of employees are active AI users"
      },
      {
        "value": "57%",
        "label": "of AI data policy violations involve regulated data"
      },
      {
        "value": "+490%",
        "label": "connections to remote MCP servers"
      },
      {
        "value": "~175",
        "label": "AI lures per 100,000 users (June 2026)"
      }
    ],
    "recommendations": [
      "Apply DLP to regulated data, credentials, IP and code sent to personal and AI apps.",
      "Block AI apps with no business purpose and control API traffic to LLMs through an AI gateway.",
      "Isolate newly registered domains in a remote browser and red-team in-house AI deployments."
    ],
    "why_it_matters": "Manufacturing is moving quickly from chatbots to embedded and agentic AI, and leakage of regulated data and secrets is becoming the main risk.",
    "source_note": "Netskope Threat Labs report, 10 November 2026, based on anonymised Netskope One telemetry (June 2025-August 2026). The sample is limited to Netskope customers; some values are read from charts."
  }
});
