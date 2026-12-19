RDB.add({
  "id": "2026-12-arxiv-openclaw-input-surfaces-taint",
  "vendor": "arxiv",
  "title": "Understanding External Input Surfaces in Agentic Systems: A Taint-Guided Study of OpenClaw",
  "title_ru": "Анализ потоков данных в OpenClaw: текст пользователя — лишь 0,24–1,10% контекста модели, остальное дают конфигурация, расширения и результаты инструментов; защиты агента разрознены",
  "url": "https://arxiv.org/abs/2612.23098",
  "pdf_url": "https://arxiv.org/pdf/2612.23098",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Chijin Zhou, Quan Zhang, Geguang Pu (East China Normal University, Китай); Gwihwan Go, Juanen Li, Yuanyuan Yuan, Yu Jiang (Tsinghua University, Китай); Bin Gu (Beijing Institute of Control Engineering, Китай)",
  "confidence": "medium",
  "tags": [
    "ИИ-агенты",
    "OpenClaw",
    "агентные навыки",
    "промпт-инъекции",
    "статический анализ",
    "поверхность атаки"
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
  "tldr": "Авторы из Восточно-Китайского педагогического университета и Университета Цинхуа проследили межпроцедурным анализом помеченных данных (taint analysis), как внешние данные попадают в контекст модели, состояние рассуждений и управление выполнением в агенте OpenClaw. Найдены 181 функция-источник и 316 путей, сгруппированных в восемь поверхностей ввода; пять из них влияют на управление выполнением. В реальных прогонах текст пользователя занимает лишь 0,24–1,10% видимого модели контекста, а 63,22% связанных с вводом CVE приходятся на две поверхности из восьми.",
  "summary": "Агент рассматривается как программа с тремя стадиями: восприятие (сообщения, результаты инструментов), рассуждение (LLM и логика оркестрации) и действие (вызовы инструментов, команды ОС). Авторы задали три класса семантических приёмников — начальный ввод задачи, состояние рассуждения и управление выполнением — и с помощью межпроцедурного taint-анализа, учитывающего колбэки, нашли в коде OpenClaw 181 функцию-источник и 316 путей от источника к приёмнику. Источники объединены в восемь поверхностей ввода: взаимодействие с пользователем, сетевое управление, конфигурация, расширения (навыки), результаты инструментов, внешний контент, постоянное состояние и автоматические триггеры. Пять из них достигают управления выполнением, что обычно упускают при анализе, сосредоточенном на промптах. Многие пути проходят неявно, через колбэки и диспетчеры, а не через явную сборку промпта. При выполнении 23 задач PinchBench (почта, файлы, исследование рынка) и 7 собственных задач на четырёх моделях (qwen3.5-plus, glm-5, kimi-k2.5, gemini-3-flash-preview) текст пользователя составил лишь 0,24–1,10% видимого модели контекста. Конфигурация, расширения, результаты инструментов и внешний контент дали 97,84–99,21%, а расширения — 88,16–92,33% событий управления выполнением. На 20% функций вдоль найденных путей приходится 85,67% коммитов с исправлениями ошибок. Из 194 собранных CVE OpenClaw 174 удалось отнести к поверхностям, и 63,22% из них приходятся на взаимодействие с пользователем и сетевое управление. В OpenClaw более 20 механизмов защиты, но они разрознены и не следуют единой модели. Например, инструмент apply_patch ограничивает запись рабочим каталогом, а файловый инструмент fs позволяет читать и писать за его пределами, так что граница безопасности зависит от того, какой инструмент вызван. Те же закономерности подтвердились на открытом фреймворке Agent-TARS (ByteDance): 95,63–99,74% контекста приходится на источники, не связанные с пользователем.",
  "key_findings": [
    "Taint-анализ OpenClaw выявил 181 функцию-источник и 316 путей к приёмникам, сгруппированных в восемь поверхностей ввода; пять из них влияют на управление выполнением.",
    "Текст пользователя занимает лишь 0,24–1,10% контекста модели; конфигурация, расширения, результаты инструментов и внешний контент дают 97,84–99,21%.",
    "Расширения (навыки) отвечают за 88,16–92,33% событий управления выполнением, но их защита ограничена отдельными проверками, такими как аудит навыков.",
    "174 из 194 CVE OpenClaw укладываются в таксономию; 63,22% приходятся на взаимодействие с пользователем и сетевое управление; на 20% функций приходится 85,67% исправлений.",
    "Защиты разрознены: разные инструменты по-разному ограничивают доступ к файловой системе, а изоляция от промпт-инъекций применяется выборочно."
  ],
  "stats": [
    {
      "value": "0,24–1,10%",
      "label": "доля текста пользователя в контексте модели"
    },
    {
      "value": "316",
      "label": "путей от внешних источников к приёмникам агента"
    },
    {
      "value": "88,16–92,33%",
      "label": "событий управления выполнением от расширений"
    },
    {
      "value": "63,22%",
      "label": "CVE в двух поверхностях из восьми"
    }
  ],
  "recommendations": [
    "Рассматривать конфигурацию, навыки, результаты инструментов и внешний контент как основные недоверенные входы агента, а не только сообщения пользователя.",
    "Строго проверять и ограничивать сторонние навыки и расширения: они доминируют в управлении выполнением агента.",
    "Задавать единую политику доступа к файловой системе и сети для всех инструментов агента вместо локальных проверок в каждом инструменте.",
    "Применять анализ потоков данных к коду агентных платформ, чтобы понять, где ставить проверки и изоляцию."
  ],
  "why_it_matters": "OpenClaw и подобные персональные агенты получают доступ к файлам, шеллу и мессенджерам, а по OpenClaw уже зарегистрированы сотни CVE; работа показывает, что основная поверхность атаки лежит не в промпте пользователя, а в расширениях, конфигурации и данных инструментов.",
  "source_note": "Препринт arXiv:2612.23098 (v1 от 14.12.2026); выжимка по полному тексту HTML-версии. Код анализа опубликован на GitHub.",
  "limits": "Исследуются только две системы (OpenClaw и Agent-TARS); переносимость на другие архитектуры не доказана. Статический анализ даёт кандидатные пути, проверялись выборочно. Оценивается покрытие защитами, а не их эффективность; концентрация исправлений и CVE отражает историю сопровождения и раскрытия, а не тяжесть уязвимостей. Доля контекста измерена на ограниченном наборе из 30 задач. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Authors from East China Normal University and Tsinghua University used interprocedural taint analysis to trace how external data reaches the model context, reasoning state and execution control in the OpenClaw agent. They found 181 source functions and 316 paths grouped into eight input surfaces, five of which reach execution control. In real runs user text is only 0.24-1.10% of model-visible context, and 63.22% of input-related CVEs fall into two of the eight surfaces.",
    "summary": "The agent is treated as a program with three stages: perception (messages, tool outputs), reasoning (the LLM and orchestration logic) and action (tool calls, OS commands). The authors defined three semantic sink classes (initial task input, reasoning state and execution control) and, with callback-aware interprocedural taint analysis, found 181 source functions and 316 source-to-sink paths in OpenClaw's code. Sources group into eight input surfaces: user interaction, network control, configuration, extensions (skills), runtime observations from tools, external content, persistent state and automated triggers. Five of them reach execution control, which prompt-centric analyses usually overlook. Many paths run implicitly through callbacks and dispatchers rather than explicit prompt assembly. Running 23 PinchBench tasks (email, file operations, market research) and 7 custom tasks on four models (qwen3.5-plus, glm-5, kimi-k2.5, gemini-3-flash-preview), user text made up only 0.24-1.10% of model-visible context. Configuration, extensions, tool outputs and external content contributed 97.84-99.21%, and extensions accounted for 88.16-92.33% of execution-control events. The top 20% of functions along the paths account for 85.67% of bug-fix commits. Of 194 collected OpenClaw CVEs, 174 map to the surfaces, and 63.22% of them fall in user interaction and network control. OpenClaw has more than 20 protection mechanisms, but they are fragmented and lack a unified model. For example, the apply_patch tool restricts writes to the workspace while the fs tool allows reads and writes beyond it, so the effective boundary depends on which tool is called. The same patterns held on the open-source Agent-TARS framework (ByteDance), where non-user sources make up 95.63-99.74% of context.",
    "key_findings": [
      "Taint analysis of OpenClaw found 181 source functions and 316 paths to sinks, grouped into eight input surfaces; five of them affect execution control.",
      "User text is only 0.24-1.10% of model context; configuration, extensions, tool outputs and external content contribute 97.84-99.21%.",
      "Extensions (skills) account for 88.16-92.33% of execution-control events, yet their protection is limited to component-specific checks such as skill audits.",
      "174 of 194 OpenClaw CVEs fit the taxonomy; 63.22% fall in user interaction and network control; 20% of functions account for 85.67% of fixes.",
      "Protections are fragmented: tools restrict filesystem access inconsistently, and prompt-injection isolation is applied selectively."
    ],
    "stats": [
      {
        "value": "0.24-1.10%",
        "label": "share of user text in model context"
      },
      {
        "value": "316",
        "label": "paths from external sources to agent sinks"
      },
      {
        "value": "88.16-92.33%",
        "label": "execution-control events from extensions"
      },
      {
        "value": "63.22%",
        "label": "CVEs in two of eight surfaces"
      }
    ],
    "recommendations": [
      "Treat configuration, skills, tool outputs and external content as the agent's main untrusted inputs, not just user messages.",
      "Vet and constrain third-party skills and extensions strictly: they dominate the agent's execution control.",
      "Define a single filesystem and network access policy for all agent tools instead of local checks in each tool.",
      "Apply data-flow analysis to agent platform code to decide where to place checks and isolation."
    ],
    "why_it_matters": "OpenClaw and similar personal agents get access to files, shell and messengers, and hundreds of OpenClaw CVEs are already recorded; the paper shows the main attack surface lies not in the user's prompt but in extensions, configuration and tool data.",
    "source_note": "arXiv preprint 2612.23098 (v1 of 14 December 2026); summarised from the full HTML text. Analysis code is published on GitHub.",
    "limits": "Only two systems are studied (OpenClaw and Agent-TARS); transfer to other architectures is not established. Static analysis yields candidate paths, validated selectively. The study measures protection coverage, not effectiveness; concentrations of fixes and CVEs reflect maintenance and disclosure history, not severity. Context shares are measured on a limited set of 30 tasks. The preprint has not been peer reviewed."
  }
});
