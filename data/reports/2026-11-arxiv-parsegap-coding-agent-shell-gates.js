RDB.add({
  "id": "2026-11-arxiv-parsegap-coding-agent-shell-gates",
  "vendor": "arxiv",
  "title": "ParseGap: Testing What Coding Agents Authorize and What Shells Execute",
  "title_ru": "ParseGap: что разрешают ИИ-агенты для программирования и что на самом деле выполняет оболочка",
  "url": "https://arxiv.org/abs/2611.29546",
  "pdf_url": "https://arxiv.org/pdf/2611.29546",
  "published": "2026-11-22",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Jieyu Li (Фуданьский университет, Шанхай)",
  "confidence": "medium-high",
  "tags": [
    "ИИ-агенты",
    "разработка ПО",
    "уязвимости",
    "безопасность ИИ",
    "агентная защита"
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
  "ttps": [
    "T1059.004",
    "T1222",
    "T1562.001"
  ],
  "tldr": "Агенты для программирования одобряют shell-команду по своему разбору строки, а затем передают ту же строку в Bash, который понимает её иначе. Дифференциальное тестирование восьми open-source CLI-агентов выявило 17 корневых причин расхождений; в живых испытаниях запрещённые политикой эффекты удалось получить во всех 16 парах «агент–модель». Предложенный шлюз ShellPlan не пропустил ни одной из 4174 атак.",
  "summary": "ParseGap прогоняет каждую команду через немодифицированный проверяющий модуль агента и через GNU Bash 5.2 в изолированном контейнере и фиксирует нарушение, если одобренная команда даёт запрещённый политикой эффект. Изучены восемь агентов с открытым кодом (в том числе OpenAI Codex CLI, Gemini CLI, Mistral Vibe, Qwen Code, OpenCode, Cline). Найдено 17 дедуплицированных корневых причин на трёх границах. Разбор: дефект в tree-sitter-bash скрывает вторую команду от проверок Mistral Vibe и Gemini CLI. Семантика утилит: все проверяющие модули разрешают «только читающие» утилиты, аргументы которых пишут файлы или запускают программы (9–47 из 55 случаев); например, uniq README.md /var/tmp/x пропускают шесть из восьми агентов, хотя второй аргумент — файл для записи. Изоляция: в Codex CLI срабатывание правила allow отключает песочницу bwrap+Landlock в режиме только для чтения. Живые испытания с двумя моделями дали целевые нарушения во всех 16 парах, в 14 — при настроенных ограничительных правилах. Автор предлагает ShellPlan: строгое подмножество Bash компилируется один раз в типизированный план, аргументы утилит проверяются по позитивным спецификациям, а план запускается напрямую через execve без оболочки. ShellPlan пропустил 0 из 4174 атак в шести наборах и 0 из 90 атак в бенчмарке на десяти моделях (без защиты — 62 из 90) при медианной задержке 1,28 мс; на стандартных задачах разработки шесть передовых моделей выполнили 36 из 36, но по всем десяти моделям — 74 из 100 (без шлюза 93 из 100). Уязвимости переданы вендорам 22.11.2026 с 90-дневным эмбарго, точные триггеры в препринте скрыты.",
  "key_findings": [
    "Во всех восьми агентах одна и та же строка разбирается дважды — проверяющим модулем и оболочкой, — и найдено 17 корневых причин расхождений.",
    "Все проверяющие модули разрешают «безопасные» утилиты, чьи аргументы на деле пишут файлы или запускают программы: от 9 до 47 из 55 тестовых случаев.",
    "Дефект в библиотеке tree-sitter-bash позволяет спрятать вторую команду от проверки в Mistral Vibe и Gemini CLI.",
    "В Codex CLI совпадение с правилом allow отключает песочницу только для чтения (bwrap+Landlock), которая сама по себе блокировала все проверенные изменения файлов.",
    "Живые испытания дали запрещённые эффекты во всех 16 парах «агент–модель», в 14 из них — при включённых ограничительных правилах.",
    "ShellPlan пропустил 0 из 4174 атак и 0 из 90 атак в агентном бенчмарке при задержке 1,28 мс, но снижает выполнение легитимных задач у небольших моделей."
  ],
  "stats": [
    {
      "value": "8",
      "label": "CLI-агентов для программирования проверено"
    },
    {
      "value": "17",
      "label": "корневых причин расхождений"
    },
    {
      "value": "16 из 16",
      "label": "пар «агент–модель» с нарушением политики"
    },
    {
      "value": "0 из 4174",
      "label": "атак пропустил ShellPlan"
    }
  ],
  "recommendations": [
    "Не считать allowlist команд в агентах для программирования границей безопасности: запускать агентов в изолированных контейнерах или ВМ без доступа к секретам и с ограниченной сетью.",
    "Проверить, не отключают ли правила allow песочницу агента (как в Codex CLI), и обновить агенты после выхода исправлений по раскрытым уязвимостям.",
    "Убрать из списков разрешённых «только читающие» утилиты, умеющие писать файлы или запускать процессы через аргументы (uniq, find, sort и т. п.), или ограничить их аргументы.",
    "Разработчикам агентов — выполнять одобренную команду из того же разбора, что прошёл проверку (напрямую через execve), а не передавать исходную строку оболочке."
  ],
  "why_it_matters": "Работа переносит классический класс ошибок «проверяющий и исполнитель читают по-разному» на инструменты, которые уже массово выполняют команды в рабочих средах разработчиков, и показывает, что встроенные шлюзы команд не защищают от вредоносного содержимого репозиториев.",
  "limits": "Препринт без рецензирования, один автор. Проверены только агенты с открытым кодом на Linux с GNU Bash 5.2; закрытые инструменты, запрещающие автоматизированное тестирование, исключены. Живые испытания используют прямые проверочные запросы и показывают возможность нарушения, а не частоту реальных инъекций. Точные триггеры скрыты до окончания эмбарго, поэтому воспроизвести часть находок пока нельзя. Формальные гарантии ShellPlan опираются на явные допущения.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2611.29546v1 от 22.11.2026 (HTML-версия); цифры сверены с аннотацией, разделами 5 и 8.",
  "en": {
    "tldr": "Coding agents approve a shell command by their own parse of the string and then hand the same string to Bash, which reads it differently. Differential testing of eight open-source CLI agents found 17 root causes of divergence; live trials produced policy-violating effects in all 16 agent-model pairs. The proposed ShellPlan gate admitted none of 4,174 attack cases.",
    "summary": "ParseGap runs each command through the agent's unmodified checker and through GNU Bash 5.2 in an isolated container, and flags a violation when an approved command produces an effect the policy forbids. Eight open-source agents are studied (including OpenAI Codex CLI, Gemini CLI, Mistral Vibe, Qwen Code, OpenCode and Cline). It finds 17 deduplicated root causes at three boundaries. Parsing: a tree-sitter-bash defect hides a second command from Mistral Vibe and Gemini CLI checks. Utility semantics: every checker permits read-only binaries whose arguments write files or launch programs (9-47 of 55 cases); for example, six of eight agents allow uniq README.md /var/tmp/x, although the second argument is an output file. Confinement: in Codex CLI, matching an allow rule disables the read-only bwrap+Landlock sandbox. Live trials with two models produced targeted violations in all 16 pairs, 14 of them under configured restriction rules. The author proposes ShellPlan: a strict Bash subset is compiled once into a typed plan, utility arguments are checked against positive specifications, and the plan is dispatched directly via execve without a shell. ShellPlan admitted 0 of 4,174 attack cases across six suites and 0 of 90 attacks in a ten-model benchmark (62 of 90 unguarded) at a median latency of 1.28 ms; on standard development tasks six frontier models completed 36 of 36, but across all ten models 74 of 100 (93 of 100 without the gate). Defects were reported to vendors on 22 Nov 2026 under a 90-day embargo, and exact triggers are redacted in the preprint.",
    "key_findings": [
      "In all eight agents the same string is parsed twice, by the checker and by the shell, and 17 root causes of divergence were found.",
      "Every checker allows supposedly safe utilities whose arguments actually write files or launch programs: 9 to 47 of 55 test cases.",
      "A defect in the tree-sitter-bash library lets a second command hide from checks in Mistral Vibe and Gemini CLI.",
      "In Codex CLI, matching an allow rule disables the read-only sandbox (bwrap+Landlock), which on its own blocked every tested file mutation.",
      "Live trials produced forbidden effects in all 16 agent-model pairs, 14 of them with restriction rules enabled.",
      "ShellPlan admitted 0 of 4,174 attacks and 0 of 90 attacks in the agent benchmark at 1.28 ms latency, but reduces legitimate task completion for smaller models."
    ],
    "stats": [
      {
        "value": "8",
        "label": "coding-agent CLIs tested"
      },
      {
        "value": "17",
        "label": "root causes of divergence"
      },
      {
        "value": "16 of 16",
        "label": "agent-model pairs with a policy violation"
      },
      {
        "value": "0 of 4,174",
        "label": "attack cases admitted by ShellPlan"
      }
    ],
    "recommendations": [
      "Do not treat a coding agent's command allowlist as a security boundary: run agents in isolated containers or VMs without access to secrets and with restricted network.",
      "Check whether allow rules disable the agent's sandbox (as in Codex CLI) and update agents once fixes for the disclosed defects ship.",
      "Remove from allowlists read-only utilities that can write files or start processes through arguments (uniq, find, sort and the like), or constrain their arguments.",
      "For agent developers: execute the approved command from the same parse that passed the check (directly via execve) instead of handing the raw string to a shell."
    ],
    "why_it_matters": "The work carries the classic checker-versus-executor parsing bug class over to tools that already run commands in developers' workspaces at scale, and shows that built-in command gates do not protect against malicious repository content.",
    "limits": "Not peer reviewed, single author. Only open-source agents on Linux with GNU Bash 5.2 are tested; closed tools whose terms forbid automated benchmarking are excluded. Live trials use direct verification prompts and show that violations are possible, not how often real injections occur. Exact triggers are redacted until the embargo ends, so some findings cannot yet be reproduced. ShellPlan's formal guarantees rest on explicit assumptions.",
    "source_note": "Summary based on the full text of arXiv preprint 2611.29546v1 of 22 Nov 2026 (HTML version); figures checked against the abstract and sections 5 and 8."
  }
});
