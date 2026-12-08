RDB.add({
  "id": "2026-12-netskope-middle-east-2026",
  "vendor": "netskope",
  "title": "Netskope Threat Labs Report: Middle East 2026",
  "title_ru": "Netskope Threat Labs: Ближний Восток 2026 — ИИ-приложения, MCP-агенты и утечки данных",
  "url": "https://threatlabs.netskope.com/reports/2026/threat-labs-report-middle-east-2026",
  "pdf_url": null,
  "published": "2026-12-07",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "теневой ИИ",
    "MCP",
    "утечки данных",
    "ClickFix",
    "региональный обзор"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Ближний Восток"
  ],
  "actors": [],
  "malware": [
    "ClickFix",
    "FakeCaptcha",
    "EtherHiding"
  ],
  "cves": [],
  "ttps": [
    "T1204.004",
    "T1566.002",
    "T1189",
    "T1567"
  ],
  "tldr": "По телеметрии Netskope One за июль 2025 — сентябрь 2026 года, на Ближнем Востоке медианная доля пользователей ИИ-приложений выросла примерно с 55% до 77%, а число агентов, подключающихся к удалённым MCP-серверам, — примерно на 1170% с апреля. Половина нарушений политик данных при работе с ИИ касается регулируемых данных; промпт-инъекции и джейлбрейки дают почти 6% ИИ-оповещений — вчетверо больше мирового уровня.",
  "summary": "Отчёт основан на анонимизированной телеметрии клиентов Netskope в регионе (производство, профессиональные услуги, технологии, финансы, госсектор и образование, здравоохранение), без опросов. Самые распространённые ИИ-приложения: Anthropic Claude Platform (78% организаций), ChatGPT (77%), Microsoft 365 Copilot (74%); Claude Code вырос примерно с 2% до 67%, Codex — с 2% до 53%. 97% пользователей обращаются к ИИ косвенно через встроенные функции других приложений, 90% — через приложения, обучающиеся на данных пользователей; около 30% переключаются между личными и корпоративными аккаунтами, а доля личных аккаунтов после мая снова выросла примерно до 70%. Среди нарушений политик данных — регулируемые данные (50%), интеллектуальная собственность (29%), пароли и ключи (12%), исходный код (9%). С 20 апреля по 21 сентября 2026 года число агентов, подключающихся к удалённым MCP-серверам, выросло примерно на 1170%, MCP-событий — на 2290%. ИИ-тематические приманки достигли пика около 120 на 100 тыс. пользователей ИИ в марте 2026 года, вредоносные ссылки в ответах ИИ-приложений — около 375 в августе. Чаще всего встречались ClickFix (20% организаций) и FakeCaptcha (18%).",
  "key_findings": [
    "ИИ стал массовым: медианная доля пользователей ИИ-приложений за год выросла примерно с 55% до 77%, Claude Platform обогнал ChatGPT по охвату организаций.",
    "Агентный ИИ растёт взрывно: подключения агентов к удалённым MCP-серверам выросли примерно на 1170% за пять месяцев — заметно быстрее, чем в мире.",
    "Половина нарушений политик данных при работе с ИИ связана с регулируемыми данными, ещё 29% — с интеллектуальной собственностью.",
    "Промпт-инъекции и джейлбрейки составляют почти 6% ИИ-оповещений в региональной телеметрии; это доля срабатываний, а не компаний или подтверждённых взломов.",
    "ИИ-приложения стали каналом доставки угроз: в августе 2026 года они вернули около 375 вредоносных ссылок на 100 тыс. пользователей; ClickFix затронул 20% организаций."
  ],
  "stats": [
    {
      "value": "~77%",
      "label": "медианная доля пользователей ИИ-приложений (сентябрь 2026)"
    },
    {
      "value": "~1170%",
      "label": "рост числа агентов, подключающихся к удалённым MCP-серверам"
    },
    {
      "value": "50%",
      "label": "нарушений политик данных в ИИ — регулируемые данные"
    },
    {
      "value": "20%",
      "label": "организаций столкнулись с ClickFix"
    }
  ],
  "recommendations": [
    "Проверять все HTTP/HTTPS-загрузки, включая облачный трафик, и блокировать ИИ-приложения без бизнес-назначения.",
    "Применять DLP к отправке исходного кода, регулируемых данных, паролей и ключей в личные и ИИ-приложения.",
    "Использовать ИИ-шлюз и guardrails для контроля API-взаимодействий с LLM и MCP-подключений агентов.",
    "Изолировать в удалённом браузере сайты из рискованных категорий, например недавно зарегистрированные домены."
  ],
  "why_it_matters": "Телеметрия показывает необходимость учитывать личные ИИ-аккаунты, удалённые MCP-серверы и ссылки в ответах ассистентов в контроле данных и веб-доступа. Региональный рост использования ИИ не доказывает увеличение числа успешных атак.",
  "source_note": "Отчёт Netskope Threat Labs, 07.12.2026, по анонимизированной телеметрии платформы Netskope One (июль 2025 — сентябрь 2026). Выборка ограничена клиентами Netskope; часть значений прочитана с графиков и указана приблизительно. Число организаций и пользователей в выборке не раскрыто. Проценты нарушений политик относятся к зафиксированным нарушениям, а рост MCP — к наблюдаемым подключениям, не к успешным атакам. Переносить региональные показатели на Россию и СНГ нельзя. В источнике округлённые «почти 6%», «около 1%» и «примерно вчетверо» не позволяют независимо восстановить точное межрегиональное отношение; в карточке оно не используется. Отдельный PDF не найден.",
  "en": {
    "tldr": "Netskope One telemetry for July 2025-September 2026 shows the median share of AI app users in the Middle East rising from about 55% to 77%, and agents connecting to remote MCP servers growing about 1,170% since April. Half of AI data policy violations involve regulated data; prompt injection and jailbreaking account for nearly 6% of AI alerts, about four times the global level.",
    "summary": "The report is based on anonymised telemetry from Netskope customers in the region (manufacturing, professional services, technology, financial services, government and education, healthcare), not surveys. The most widely used AI apps are Anthropic Claude Platform (78% of organisations), ChatGPT (77%) and Microsoft 365 Copilot (74%); Claude Code grew from about 2% to 67% and Codex from 2% to 53%. 97% of users reach AI indirectly through features in other apps and 90% use apps that train on user data; nearly 30% switch between personal and corporate accounts, and personal account use climbed back to about 70% after May. AI data policy violations involve regulated data (50%), intellectual property (29%), passwords and keys (12%) and source code (9%). Between 20 April and 21 September 2026 agents connecting to remote MCP servers grew about 1,170% and MCP events about 2,290%. AI-themed lures peaked at about 120 per 100,000 AI users in March 2026 and malicious links returned by AI apps at about 375 in August. The most common threats were ClickFix (20% of organisations) and FakeCaptcha (18%).",
    "key_findings": [
      "AI is mainstream: the median share of AI app users rose from about 55% to 77% in a year, and Claude Platform overtook ChatGPT in organisational reach.",
      "Agentic AI is growing explosively: agent connections to remote MCP servers grew about 1,170% in five months, much faster than globally.",
      "Half of AI-related data policy violations involve regulated data, and another 29% involve intellectual property.",
      "Prompt injection and jailbreaking account for nearly 6% of AI alerts in the regional telemetry; this is a share of alerts, not companies or confirmed compromises.",
      "AI apps have become a threat delivery channel: in August 2026 they returned about 375 malicious links per 100,000 users; ClickFix reached 20% of organisations."
    ],
    "stats": [
      {
        "value": "~77%",
        "label": "median share of AI app users (September 2026)"
      },
      {
        "value": "~1,170%",
        "label": "growth in agents connecting to remote MCP servers"
      },
      {
        "value": "50%",
        "label": "of AI data policy violations involve regulated data"
      },
      {
        "value": "20%",
        "label": "of organisations encountered ClickFix"
      }
    ],
    "recommendations": [
      "Inspect all HTTP/HTTPS downloads, including cloud traffic, and block AI apps with no business purpose.",
      "Apply DLP to source code, regulated data, passwords and keys sent to personal and AI apps.",
      "Use an AI gateway and guardrails to control API interactions with LLMs and agents' MCP connections.",
      "Use remote browser isolation for higher-risk categories such as newly registered domains."
    ],
    "why_it_matters": "The telemetry highlights personal AI accounts, remote MCP servers and links in assistant responses as areas for data and web-access controls. Regional AI adoption growth does not establish growth in successful attacks.",
    "source_note": "Netskope Threat Labs report, 7 December 2026, based on anonymised Netskope One telemetry (July 2025-September 2026). The sample is limited to Netskope customers; some values are read from charts and approximate. Organisation and user sample sizes are not disclosed. Data-policy percentages describe observed violations; MCP growth describes observed connections, not successful attacks. Regional figures cannot be extrapolated to Russia or the CIS. The source's rounded figures of nearly 6%, about 1% and about four times do not permit an independent reconstruction of the exact cross-region ratio; this card omits that ratio. No separate PDF was found."
  }
});
