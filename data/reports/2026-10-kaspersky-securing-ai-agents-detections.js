RDB.add({
  "id": "2026-10-kaspersky-securing-ai-agents-detections",
  "vendor": "kaspersky-securelist",
  "title": "Deploying AI agents securely: how Kaspersky products mitigate AI threats",
  "title_ru": "Безопасное внедрение ИИ-агентов: как продукты «Лаборатории Касперского» митигируют ИИ-угрозы",
  "url": "https://securelist.com/tr/how-to-secure-ai-agents/121444/",
  "pdf_url": "",
  "published": "2026-10-26",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "безопасность ИИ-агентов",
    "MCP",
    "вредоносные скиллы",
    "EDR",
    "теневой ИИ"
  ],
  "sectors": [
    "Все отрасли",
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально",
    "Россия"
  ],
  "actors": [
    "Armored Likho"
  ],
  "malware": [
    "BusySnake"
  ],
  "cves": [],
  "ttps": [
    "T1059.001",
    "T1218.011",
    "T1497.001"
  ],
  "tldr": "Двенадцать экспертов «Лаборатории Касперского» описали модель угроз для ИИ-агентов на рабочих станциях: несанкционированные агенты, вредоносные скиллы, подложные MCP-серверы, опасные режимы без подтверждений и использование агентов в ClickFix-подобных атаках. Угрозы сопоставлены с правилами EDR и средствами контроля; в статье есть разбор ИИ-сгенерированных образцов Armored Likho и рейтинг агентов по телеметрии.",
  "summary": "ИИ-агенты работают как процессы ОС с правами пользователя: читают данные, запускают команды, обращаются к внешним сервисам и порождают дочерние процессы — поэтому их нужно контролировать на уровне конечных точек. Авторы выделяют риски: использование агентов без ведома ИБ, вредоносные скиллы (наборы инструкций, которые могут ссылаться на внешние программы и содержать вредоносные команды), подложные MCP-серверы в скрытых, временных и кэш-каталогах, запуск агентов в режиме без подтверждений или без песочницы, обращение агентов к файлам с учётными данными и ключами, а также выполнение агентом инструкций из документов, веб-страниц и писем. Отдельно разобран кейс Armored Likho: признаки генерации загрузчиков и дропперов BusySnake с помощью ИИ (обильные комментарии, иконки в скриптах) и ИИ-написанный модуль оценки виртуальной среды; их команды ловились штатными поведенческими правилами EDR. По телеметрии за сентябрь 2026 года в топ-10 установленных агентов вошли Claude, Claude Code, Codex, OpenCode, Zed, Wispr Flow, LM Studio, ZCode, Chatbox и Cherry Studio. С 2025 года опубликовано более 2500 уязвимостей в LLM, ИИ-инструментах и плагинах. Значительная часть статьи — сопоставление угроз с продуктами вендора.",
  "key_findings": [
    "ИИ-агент — процесс ОС с правами пользователя, поэтому его запуск, обращения к чувствительным файлам и порождаемые процессы нужно отслеживать средствами EDR.",
    "Новые векторы: вредоносные скиллы, подложные MCP-серверы в скрытых/временных каталогах, режимы работы агентов без подтверждений и ClickFix-подобный запуск инструкций из документов и писем.",
    "Armored Likho, по оценке авторов, генерировала с помощью ИИ загрузчики и дропперы BusySnake и модуль проверки песочницы; их детектировали обычные поведенческие правила, не зависящие от «авторства» кода.",
    "Топ-10 установленных агентов по телеметрии (сентябрь 2026): Claude, Claude Code, Codex, OpenCode, Zed, Wispr Flow, LM Studio, ZCode, Chatbox, Cherry Studio.",
    "С 2025 года опубликовано более 2500 уязвимостей в LLM, ИИ-инструментах и плагинах."
  ],
  "stats": [
    {
      "value": "2500+",
      "label": "уязвимостей в LLM, ИИ-инструментах и плагинах с 2025 года"
    },
    {
      "value": "10",
      "label": "самых распространённых ИИ-агентов в телеметрии (сентябрь 2026)"
    }
  ],
  "recommendations": [
    "Инвентаризировать ИИ-агентов: на каких узлах и под какими учётными записями они запускаются; ограничивать их запуск политиками контроля приложений.",
    "Проверять внешние скиллы, вспомогательные скрипты и файлы моделей (PTH, PKL и др.) до использования.",
    "Отслеживать агентов в режиме без подтверждений, их доступ к файлам с секретами и MCP-артефакты в нетипичных каталогах.",
    "Сочетать несколько уровней защиты и связывать подозрительные действия с конкретным агентом и контекстом его запуска."
  ],
  "why_it_matters": "ИИ-агенты массово появляются на рабочих станциях, часто вне контроля ИБ; статья даёт практическую модель угроз и конкретные точки для детектирования, хотя эффективность защит подтверждена только заявлениями вендора.",
  "source_note": "Статья Securelist от 26.10.2026 (12 авторов «Лаборатории Касперского»), прочитана по веб-версии. Около половины материала — описание продуктов вендора без независимых тестов и метрик эффективности; рейтинг агентов отражает установки, а не активное использование; поквартальная динамика уязвимостей дана только диаграммой.",
  "en": {
    "tldr": "Twelve Kaspersky experts describe a threat model for AI agents on workstations: unsanctioned agents, malicious skills, rogue MCP servers, dangerous no-confirmation modes and the use of agents in ClickFix-like attacks. Threats are mapped to EDR rules and controls; the article includes an analysis of AI-generated Armored Likho samples and a telemetry-based ranking of agents.",
    "summary": "AI agents run as OS processes with the user's privileges: they read data, run commands, call external services and spawn child processes, so they must be controlled at the endpoint level. The authors highlight risks: agent use without the security team's knowledge, malicious skills (instruction sets that can reference external programs and embed malicious commands), rogue MCP servers in hidden, temporary and cache directories, agents running without confirmations or sandboxing, agents accessing files with credentials and keys, and agents executing instructions from documents, web pages and emails. A separate case covers Armored Likho: signs that BusySnake loaders and droppers were generated with AI (heavy comments, icons in scripts) and an AI-written virtual-environment check module; their commands were caught by standard EDR behavioural rules. In September 2026 telemetry, the top 10 installed agents were Claude, Claude Code, Codex, OpenCode, Zed, Wispr Flow, LM Studio, ZCode, Chatbox and Cherry Studio. More than 2,500 vulnerabilities in LLMs, AI tools and plugins have been published since 2025. A large part of the article maps threats to the vendor's products.",
    "key_findings": [
      "An AI agent is an OS process with user privileges, so its launch, access to sensitive files and child processes should be monitored with EDR.",
      "New vectors: malicious skills, rogue MCP servers in hidden/temporary directories, agent modes without confirmations, and ClickFix-like execution of instructions from documents and emails.",
      "Armored Likho, in the authors' assessment, used AI to generate BusySnake loaders and droppers and a sandbox-check module; they were detected by ordinary behavioural rules that do not depend on who wrote the code.",
      "Top 10 installed agents in telemetry (September 2026): Claude, Claude Code, Codex, OpenCode, Zed, Wispr Flow, LM Studio, ZCode, Chatbox, Cherry Studio.",
      "More than 2,500 vulnerabilities in LLMs, AI tools and plugins have been published since 2025."
    ],
    "stats": [
      {
        "value": "2,500+",
        "label": "vulnerabilities in LLMs, AI tools and plugins since 2025"
      },
      {
        "value": "10",
        "label": "most common AI agents in telemetry (September 2026)"
      }
    ],
    "recommendations": [
      "Inventory AI agents: on which hosts and under which accounts they run; restrict their launch with application-control policies.",
      "Check external skills, helper scripts and model files (PTH, PKL, etc.) before use.",
      "Monitor agents running without confirmations, their access to secret files, and MCP artefacts in unusual directories.",
      "Combine several layers of protection and tie suspicious actions to the specific agent and its launch context."
    ],
    "why_it_matters": "AI agents are spreading across workstations, often outside security control; the article provides a practical threat model and concrete detection points, although the effectiveness of the protections is supported only by vendor claims.",
    "source_note": "Securelist article dated 26 October 2026 (12 Kaspersky authors), read from the web version. About half of the material describes vendor products without independent tests or efficacy metrics; the agent ranking reflects installations, not active use; the quarterly vulnerability trend is shown only as a chart."
  }
});
