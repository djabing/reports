RDB.add({
  "id": "2026-10-kaspersky-ai-agents-cyber-immunity",
  "vendor": "kaspersky",
  "title": "Kaspersky issues guidelines on securing AI agents with Cyber Immunity approach",
  "title_ru": "Kaspersky выпустила руководство по безопасности ИИ-агентов: недоверие к LLM по умолчанию, минимальная доверенная база, изоляция и политика default-deny",
  "url": "https://www.kaspersky.com/about/press-releases/kaspersky-issues-guidelines-on-securing-ai-agents-with-cyber-immunity-approach",
  "pdf_url": "",
  "published": "2026-10-07",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "ИИ-агенты",
    "агентный ИИ",
    "безопасная разработка",
    "кибериммунитет",
    "контроль агентов"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Kaspersky опубликовала доклад «AI agent security through the lens of Cyber Immunity»: на основе реальных инцидентов с ИИ-агентами и существующих моделей угроз он систематизирует риски автономных агентов и предлагает четыре принципа их безопасной архитектуры, а также практические рекомендации для CISO, CIO и CTO.",
  "summary": "Документ представлен на выставке AI Everything Global в Абу-Даби (6–7 октября). Он разбирает типовые сценарии применения ИИ-агентов — от автоматизации бизнес-процессов до задач разработки ПО и ИБ, — уровни их автономности и реальные инциденты, в которых агенты нанесли ущерб: злонамеренная эксплуатация, избыточные привилегии, удаление данных. Принципы кибериммунитета: определять допущения безопасности на этапе проектирования (LLM и любые внешние данные по умолчанию недоверенные, необратимые действия — только с явным подтверждением человека); минимизировать доверенную вычислительную базу; изолировать компоненты (песочницы и виртуальные машины, разделение доверенного и недоверенного контекстов, изоляция агентов в мультиагентных системах); контролировать взаимодействия по принципу default-deny (политики для вызовов инструментов и их аргументов, контроль сетевого трафика, запрет агенту динамически менять собственную цепочку поставок). Практические рекомендации включают инвентаризацию ИИ-агентов, гибкие политики изоляции и контейнеризации и управление цепочкой поставок агентной инфраструктуры.",
  "key_findings": [
    "LLM и любые данные из внешних источников следует по умолчанию считать недоверенными, а необратимые действия агента — подтверждать человеком.",
    "Доверенная вычислительная база агентной системы должна быть минимальной.",
    "Агентов нужно изолировать в песочницах и виртуальных машинах, разделяя доверенный и недоверенный контексты и отдельные агенты в мультиагентных системах.",
    "Вызовы инструментов и их аргументы контролируются политиками default-deny; агент не должен менять свою цепочку поставок.",
    "Компаниям рекомендуется вести инвентаризацию ИИ-агентов и управлять агентной цепочкой поставок."
  ],
  "stats": [
    {
      "value": "4",
      "label": "принципа кибериммунитета для архитектуры ИИ-агентов"
    },
    {
      "value": "3",
      "label": "класса рисков: злонамеренная эксплуатация, избыточные привилегии, удаление данных"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "recommendations": [
    "Провести инвентаризацию ИИ-агентов в инфраструктуре и выдавать им минимально необходимые права.",
    "Запускать агентов в изолированных средах и применять политики default-deny к вызовам инструментов и сетевому трафику.",
    "Требовать явного подтверждения человеком любых необратимых действий агента.",
    "Контролировать цепочку поставок агентной инфраструктуры: модели, инструменты, плагины и зависимости."
  ],
  "why_it_matters": "ИИ-агенты получают права пользователей и доступ к данным и командам, а инциденты с ними уже приводят к реальному ущербу; архитектурные принципы помогают ограничить последствия ошибок и компрометации до того, как агенты станут массовыми.",
  "source_note": "Выжимка по пресс-релизу Kaspersky (7.10.2026); полный доклад доступен через страницу lp.kaspersky.com/global/ai-agent-cyber-immunity (по регистрации) и в среде не прочитан. Это методический документ, а не статистика угроз.",
  "en": {
    "tldr": "Kaspersky published the report \"AI agent security through the lens of Cyber Immunity\": based on real incidents involving AI agents and existing threat models, it systematises the risks of autonomous agents and proposes four principles for their secure architecture, along with practical recommendations for CISOs, CIOs and CTOs.",
    "summary": "The document was presented at the AI Everything Global expo in Abu Dhabi (6-7 October). It examines typical AI agent use cases, from business process automation to software development and security tasks, levels of autonomy and real incidents in which agents caused harm: malicious exploitation, excessive privileges and data deletion. The Cyber Immunity principles are: define security assumptions at the design stage (LLMs and any external data are untrusted by default, irreversible actions require explicit human confirmation); minimise the Trusted Computing Base; isolate components (sandboxes and virtual machines, separation of trusted and untrusted contexts, isolation of agents in multi-agent systems); and control interactions with a default-deny approach (policies on tool calls and their arguments, network traffic control, preventing the agent from dynamically modifying its own supply chain). Practical recommendations include inventorying AI agents, flexible isolation and containerisation policies, and managing the agentic supply chain.",
    "key_findings": [
      "LLMs and any data from external sources should be treated as untrusted by default, and irreversible agent actions confirmed by a human.",
      "The trusted computing base of an agentic system should be minimal.",
      "Agents should be isolated in sandboxes and virtual machines, separating trusted and untrusted contexts and individual agents in multi-agent systems.",
      "Tool calls and their arguments are governed by default-deny policies; an agent must not modify its own supply chain.",
      "Companies are advised to inventory AI agents and manage the agentic supply chain."
    ],
    "stats": [
      {
        "value": "4",
        "label": "Cyber Immunity principles for AI agent architecture"
      },
      {
        "value": "3",
        "label": "risk classes: malicious exploitation, excessive privileges, data deletion"
      }
    ],
    "recommendations": [
      "Inventory AI agents in the infrastructure and grant them only the minimum rights needed.",
      "Run agents in isolated environments and apply default-deny policies to tool calls and network traffic.",
      "Require explicit human confirmation for any irreversible agent action.",
      "Control the agentic infrastructure supply chain: models, tools, plug-ins and dependencies."
    ],
    "why_it_matters": "AI agents receive user rights and access to data and commands, and incidents involving them already cause real damage; architectural principles help contain the impact of errors and compromise before agents become widespread.",
    "source_note": "Summary based on Kaspersky's press release (7 October 2026); the full report is available via lp.kaspersky.com/global/ai-agent-cyber-immunity (registration) and was not read in the environment. This is a methodological document, not threat statistics."
  }
});
