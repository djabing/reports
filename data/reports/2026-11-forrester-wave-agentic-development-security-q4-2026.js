RDB.add({
  "id": "2026-11-forrester-wave-agentic-development-security-q4-2026",
  "vendor": "forrester",
  "group": "intl",
  "title": "The Forrester Wave: Agentic Development Security Tools, Q4 2026",
  "title_ru": "Forrester Wave: средства безопасности агентной разработки, IV квартал 2026",
  "url": "https://www.forrester.com/blogs/agentic-development-security-picks-up-where-traditional-security-tools-leave-off/",
  "pdf_url": "",
  "published": "2026-11-04",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "industry",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "рынок",
    "безопасность приложений",
    "безопасность ИИ",
    "ИИ-агенты",
    "разработка ПО",
    "цепочка поставок"
  ],
  "sectors": [
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Первая волна Forrester по новому классу решений — безопасности разработки с ИИ-ассистентами и агентами: 12 поставщиков, 29 критериев. Ни один поставщик не получил высший балл по всем критериям текущего предложения; лидерами, по их собственным сообщениям, названы Snyk и Endor Labs.",
  "summary": "Forrester оценила 12 поставщиков по 29 критериям (материалы принимались до 28.08.2026). Класс «agentic development security» шире классического сканирования кода: он включает защитные ограничения для ИИ-ассистентов программирования и защиту их инструментария, поиск специфичных для ИИ и семантических дефектов, безопасность цепочки поставок ИИ-компонентов, управление защищённостью ИИ-приложений, контекстную приоритизацию и автономное исправление. Аналитик Джанет Уортингтон выделяет пять выводов: ограничения должны применяться не только к сгенерированному коду, но и к действиям агентов (локальных, облачных, фоновых) с возможностью блокировать рискованные вызовы инструментов; модели, MCP-серверы, навыки (skills), хуки, расширения и инструкции — это зависимости и потенциальные векторы атаки; сгенерированное ИИ исправление ещё не проверенное исправление; приоритизация должна опираться на достижимость, экспозицию в рантайме, чувствительность данных и объяснимость; поддержка secure-by-design незрелая — анализ требований и ИИ-моделирование угроз почти не продемонстрированы. Snyk сообщает о статусе лидера с наивысшей оценкой стратегии, Endor Labs — о статусе лидера и высшем балле по семи критериям, Semgrep — о статусе Strong Performer, Cycode — об участии.",
  "key_findings": [
    "Оценены 12 поставщиков по 29 критериям; это первое издание волны по данному классу.",
    "Ни один поставщик не получил высший балл по всем критериям текущего предложения: сильные стороны распределены между анализом ИИ-кода, цепочкой поставок ИИ, управлением, удобством для разработчиков и исправлением.",
    "Инструментарий ИИ-разработки (модели, MCP-серверы, skills, хуки, расширения, инструкции) рассматривается как поверхность атаки, которую нужно не только инвентаризировать, но и контролировать до выполнения действий.",
    "Сгенерированные ИИ исправления не равны проверенному устранению: Forrester отдельно оценивает рекомендации, PR, валидацию изменений и автоматизацию по политикам.",
    "Поддержка secure-by-design и ИИ-моделирования угроз остаётся незрелой у большинства поставщиков."
  ],
  "stats": [
    {
      "value": "12",
      "label": "поставщиков в оценке"
    },
    {
      "value": "29",
      "label": "критериев оценки"
    },
    {
      "value": "28.08.2026",
      "label": "дата отсечки материалов вендоров"
    }
  ],
  "recommendations": [
    "Начинать выбор с рисков и рабочих процессов, которые нужно контролировать, и заранее определить пробелы, закрываемые интеграциями.",
    "Требовать от поставщиков разделять доступное сейчас, дорожную карту, отдельно устанавливаемые компоненты и функции партнёров.",
    "Тестировать короткий список на одинаковых сценариях, включая обновления зависимостей, требующие правок собственного кода.",
    "Проводить оценку совместно руководителям ИБ и разработки, взвешивая критерии под свою организацию."
  ],
  "why_it_matters": "ИИ-ассистенты и агенты программирования стали частью цепочки поставок ПО; волна фиксирует появление отдельного рынка средств их защиты и показывает, что проверка действий агентов и их инструментария важнее простого сканирования сгенерированного кода.",
  "source_note": "Полный отчёт Forrester платный. Выжимка по блогу аналитика Forrester Джанет Уортингтон от 05.11.2026; статусы участников — по сообщениям Snyk, Endor Labs, Semgrep и Cycode (сайты вендоров из среды сбора не открывались, использованы поисковые выдержки). Дата 04.11.2026 — по данным Snyk и Endor Labs.",
  "en": {
    "tldr": "Forrester's first Wave for a new category, security for AI-assisted and agentic software development, covers 12 providers on 29 criteria. No provider earned the top score on every current offering criterion; Snyk and Endor Labs say they were named Leaders.",
    "summary": "Forrester evaluated 12 providers against 29 criteria (vendor materials accepted through 28 Aug 2026). Agentic development security goes beyond classic code scanning: it covers guardrails for AI coding assistants and protection of their toolchain, detection of AI-specific and semantic flaws, AI software supply chain security, posture management for AI applications, contextual prioritisation and autonomous remediation. Analyst Janet Worthington highlights five takeaways: guardrails must apply not only to generated code but to agent actions (local, cloud and background agents), with the ability to block risky tool calls; models, MCP servers, skills, hooks, extensions and instructions are dependencies and potential attack vectors; an AI-generated fix is not validated remediation; prioritisation should rest on reachability, runtime exposure, data sensitivity and explainable reasoning; secure-by-design support is immature, with requirements analysis and AI threat modelling barely demonstrated. Snyk reports Leader status with the highest strategy score, Endor Labs reports Leader status and top scores on seven criteria, Semgrep reports Strong Performer status and Cycode reports inclusion.",
    "key_findings": [
      "12 providers were evaluated on 29 criteria; this is the first edition of the Wave for this category.",
      "No provider earned the top score on all current offering criteria: strengths are spread across AI code analysis, AI supply chain controls, governance, developer experience and remediation.",
      "The AI coding toolchain (models, MCP servers, skills, hooks, extensions, instructions) is treated as attack surface that must be controlled before actions run, not just inventoried.",
      "AI-generated fixes are not validated remediation: Forrester scores guidance, pull requests, change validation and policy-driven automation separately.",
      "Secure-by-design and AI threat modelling support remains immature at most vendors."
    ],
    "stats": [
      {
        "value": "12",
        "label": "providers evaluated"
      },
      {
        "value": "29",
        "label": "evaluation criteria"
      },
      {
        "value": "28 Aug 2026",
        "label": "vendor materials cut-off"
      }
    ],
    "recommendations": [
      "Start from the risks and workflows you need to control and identify gaps that integrations must fill.",
      "Ask vendors to separate what is available now from roadmap items, separately installed components and partner-dependent features.",
      "Test shortlisted tools on the same workflows, including dependency updates that require first-party code changes.",
      "Run the evaluation jointly with security and development leaders and weight criteria for your organisation."
    ],
    "why_it_matters": "AI coding assistants and agents are now part of the software supply chain; the Wave marks the emergence of a dedicated market to secure them and shows that controlling agent actions and their toolchain matters more than scanning generated code.",
    "source_note": "The full Forrester report is paid. Summary based on the Forrester analyst blog by Janet Worthington of 5 Nov 2026; participant placements are from Snyk, Endor Labs, Semgrep and Cycode announcements (vendor sites could not be opened from the collection environment; search excerpts were used). The 4 Nov 2026 date follows Snyk and Endor Labs."
  }
});
