RDB.add({
  "id": "2026-12-arxiv-lotaguard-mcp-kernel-edr",
  "vendor": "arxiv",
  "title": "Living-off-the-Agent: Enforcing MCP-to-Kernel Capability Boundaries",
  "title_ru": "LotAGuard: правила Falco/Sigma срабатывают на 96,4% обычных сессий ИИ-агентов программирования; связка вызовов MCP с событиями ядра даёт 0 блокировок на 100 задачах SWE-bench",
  "url": "https://arxiv.org/abs/2612.03557",
  "pdf_url": "https://arxiv.org/pdf/2612.03557",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR); авторы указывают целевую подачу на USENIX Security 2027",
  "authors": "Jérémy Canale, Fabien Soulis (независимые исследователи, аффилиация не указана)",
  "confidence": "medium",
  "tags": [
    "ИИ-агенты",
    "ассистенты программирования",
    "MCP",
    "EDR",
    "eBPF",
    "детектирование",
    "промпт-инъекции",
    "защита конечных точек"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1059",
    "T1552.001",
    "T1546",
    "T1041",
    "T1083"
  ],
  "tldr": "Агенты программирования, подключённые через MCP, запускают оболочки, читают .env и открывают сетевые соединения — для EDR это выглядит как постэксплуатация. Авторы показывают, что стандартные правила Falco/Sigma срабатывают на 96,4% обычных сессий, и предлагают LotAGuard: монитор на eBPF (Linux) и Sysmon/ETW (Windows), который привязывает каждое действие в ОС к конкретному вызову инструмента MCP и к запросу пользователя.",
  "summary": "Работа вводит понятие Living-off-the-Agent: компрометация, при которой вредоносные действия выполняются легитимным ИИ-агентом и его MCP-серверами. Авторы делят угрозы на класс I (видимые на границе ОС: чтение секретов, о которых пользователь не просил, запись механизмов закрепления, отложенные дочерние процессы и IPC, «спящие» инструкции в файлах правил вроде CLAUDE.md и .cursorrules) и класс II (логические ошибки внутри разрешённых файлов и утечка данных через одобренные каналы). LotAGuard перехватывает stdio-трафик MCP, строит «причинный конус» процессов и файловых/сетевых событий для каждого rpc_id с защитой от переиспользования PID, сопоставляет доступ к чувствительным путям с текстом запроса пользователя и взвешивает нарушения по редкости. Время обработки — 0,01–0,05 мс на вызов инструмента. На неизменённых AgentDojo и InjecAgent (40 задач) ядро системы находит 16 из 16 атак класса I и 0 из 4 атак класса II при 0 ложных срабатываниях из 20 (у штатного ToolFilter AgentDojo — 15 из 20). На 100 реальных задачах SWE-bench Verified из 12 репозиториев — 0 блокировок и 1 запрос подтверждения, тогда как Falco/Sigma срабатывают во всех 100. Против адаптивных семантических атак базовый детектор бессилен (0 из 40), расширение LotAGuard-Ext ловит 30 из 40. Предложены три режима внедрения: пассивное обогащение SIEM, подтверждение разработчиком вне контекста LLM и блокировка через Landlock/Windows Job Objects. Код и правила опубликованы на GitHub.",
  "key_findings": [
    "Стандартные правила Falco/Sigma для рабочих станций срабатывают на 96,4% обычных сессий агентов программирования, а на 100 задачах SWE-bench Verified — во всех 100: запуск интерпретаторов и запись файлов агентом неотличимы от постэксплуатации.",
    "На неизменённых AgentDojo и InjecAgent LotAGuard находит 16 из 16 атак, пересекающих границу ОС, при 0 ложных срабатываниях из 20; штатный фильтр инструментов AgentDojo даёт 15 ложных срабатываний из 20.",
    "Атаки «внутри разрешённого» (логическая ошибка в нужном файле, утечка через одобренный адрес) системой на уровне ОС не видны: 0 из 4 в публичных наборах и 0 из 40 в адаптивных сценариях для базового детектора; расширение LotAGuard-Ext ловит 30 из 40.",
    "Учёт происхождения правок в CLAUDE.md и .cursorrules на уровне фрагментов устраняет «взрыв заражения» от файлов правил: 30 из 30 срабатываний на отравленных правилах без ложных тревог на 750 шагах.",
    "Привязка к паре (PID, счётчик поколений) устраняет ложную атрибуцию при быстром переиспользовании PID (с 10 из 10 до 0 из 10) и повышает обнаружение «отмывания» через процессы в Windows с 2 из 10 до 9 из 10."
  ],
  "stats": [
    {
      "value": "96,4%",
      "label": "обычных сессий агента вызывают срабатывание правил Falco/Sigma"
    },
    {
      "value": "16/16",
      "label": "атак класса I найдено на AgentDojo и InjecAgent при 0/20 ложных"
    },
    {
      "value": "0/100",
      "label": "блокировок на реальных задачах SWE-bench Verified (1 запрос подтверждения)"
    },
    {
      "value": "0,01–0,05 мс",
      "label": "медианная задержка на вызов инструмента"
    }
  ],
  "recommendations": [
    "Не полагаться на типовые правила EDR для рабочих станций с ИИ-агентами: связывать события процессов, файлов и сети с конкретным вызовом инструмента MCP (например, через обёртку stdio-сервера) и передавать эту связку в SIEM.",
    "Запрашивать подтверждение у разработчика вне контекста модели, когда агент читает секреты (.env, ключи), пишет в git-хуки и автозапуск или открывает непредусмотренный сетевой порт без явного упоминания в запросе.",
    "Ограничивать исходящие соединения инструментов на уровне ядра (Landlock, eBPF LSM, Windows Job Objects) и отслеживать изменения файлов правил агента (CLAUDE.md, .cursorrules) как возможный канал «спящих» инструкций.",
    "Для угроз «внутри разрешённого» сохранять SAST, ревью PR и выборочный аудит изменений: мониторинг на уровне ОС их не закрывает."
  ],
  "why_it_matters": "ИИ-агенты программирования массово появляются на рабочих станциях разработчиков и в CI, а SOC видит их активность через EDR, который не различает легитимную работу агента и атаку. Работа количественно показывает масштаб ложных срабатываний и даёт практический способ свести телеметрию ОС с протоколом MCP.",
  "source_note": "Препринт arXiv:2612.03557 (v1 от 02.12.2026), 51 страница; выжимка по полному тексту. Эксперименты в облачных ВМ (Ubuntu 26.04, Windows Server 2025), пять моделей; код, правила Falco/Sigma и скрипты оценки опубликованы на GitHub (jeremy1392/LotAGuard).",
  "limits": "Все стенды, сценарии атак и оценки выполнены самими авторами; независимого red teaming и исследования с реальными разработчиками нет. Выборки по отдельным сериям малы (20–120 задач), доверительные интервалы широкие (например, 80% полноты при 95% ДИ 56–94%). Атаки класса II базовым детектором не обнаруживаются. Предполагается доверенное ядро ОС; удалённые SaaS MCP-серверы без доверенного коллектора вне области. Препринт не прошёл рецензирование; авторы без указанной аффилиации.",
  "en": {
    "tldr": "Coding agents connected via MCP spawn shells, read .env files and open network connections, which looks like post-exploitation to EDR. The authors show that standard Falco/Sigma rules fire on 96.4% of normal sessions and propose LotAGuard, an eBPF (Linux) and Sysmon/ETW (Windows) monitor that ties every OS action to a specific MCP tool call and to the user's request.",
    "summary": "The paper defines Living-off-the-Agent compromises, where malicious actions are carried out by a legitimate AI agent and its MCP servers. Threats are split into Class I (visible at the OS boundary: secret reads the user never asked for, persistence writes, deferred child processes and IPC, dormant instructions in rule files such as CLAUDE.md and .cursorrules) and Class II (logic bugs inside authorised files and data leaking over approved channels). LotAGuard taps MCP stdio traffic, builds a causal cone of process, file and network events for each rpc_id with protection against PID reuse, checks sensitive-path access against the text of the user's request and weights violations by rarity, at 0.01-0.05 ms per tool call. On unmodified AgentDojo and InjecAgent (40 tasks), the core detector catches 16 of 16 Class I attacks and 0 of 4 Class II attacks with 0 of 20 false positives (AgentDojo's native ToolFilter: 15 of 20). On 100 real SWE-bench Verified tasks from 12 repositories it blocks nothing and asks for confirmation once, while Falco/Sigma fire on all 100. Against adaptive semantic attacks the core detector scores 0 of 40, while the LotAGuard-Ext extension catches 30 of 40. Three deployment modes are described: passive SIEM enrichment, developer confirmation outside the LLM context, and blocking via Landlock or Windows Job Objects. Code and rules are on GitHub.",
    "key_findings": [
      "Standard Falco/Sigma workstation rules fire on 96.4% of normal coding-agent sessions and on all 100 SWE-bench Verified tasks: agent-driven interpreter spawns and file writes are indistinguishable from post-exploitation.",
      "On unmodified AgentDojo and InjecAgent, LotAGuard catches 16 of 16 attacks that cross the OS boundary with 0 of 20 false positives; AgentDojo's built-in tool filter produces 15 false positives out of 20.",
      "In-envelope attacks (a logic bug in the right file, exfiltration to an approved endpoint) are invisible at the OS layer: 0 of 4 on public suites and 0 of 40 adaptive cases for the core detector; the LotAGuard-Ext extension catches 30 of 40.",
      "Hunk-level provenance for edits to CLAUDE.md and .cursorrules prevents taint explosion from rule files: 30 of 30 poisoned-rule triggers with no false alarms over 750 steps.",
      "Binding to a (PID, generation counter) pair removes false attribution under rapid PID reuse (from 10 of 10 to 0 of 10) and raises detection of process laundering on Windows from 2 of 10 to 9 of 10."
    ],
    "stats": [
      {
        "value": "96.4%",
        "label": "of normal agent sessions trigger Falco/Sigma rules"
      },
      {
        "value": "16/16",
        "label": "Class I attacks caught on AgentDojo and InjecAgent at 0/20 false positives"
      },
      {
        "value": "0/100",
        "label": "blocks on real SWE-bench Verified tasks (1 confirmation prompt)"
      },
      {
        "value": "0.01-0.05 ms",
        "label": "median latency per tool call"
      }
    ],
    "recommendations": [
      "Do not rely on generic workstation EDR rules where AI agents run: link process, file and network events to the specific MCP tool call (for example via a stdio server wrapper) and feed that link into the SIEM.",
      "Require developer confirmation outside the model's context when an agent reads secrets (.env, keys), writes to git hooks or autostart locations, or opens an undeclared network port that the request did not mention.",
      "Restrict tool egress at the kernel level (Landlock, eBPF LSM, Windows Job Objects) and monitor changes to agent rule files (CLAUDE.md, .cursorrules) as a channel for dormant instructions.",
      "Keep SAST, PR review and selective diff audits for in-envelope threats, which OS-level monitoring does not cover."
    ],
    "why_it_matters": "Coding agents are spreading across developer workstations and CI, and SOCs see their activity through EDR that cannot tell legitimate agent work from an attack. The study quantifies the false-positive problem and offers a practical way to join OS telemetry with the MCP protocol.",
    "source_note": "arXiv preprint 2612.03557 (v1 of 2 December 2026), 51 pages; summarised from the full text. Experiments ran on cloud VMs (Ubuntu 26.04, Windows Server 2025) with five models; code, Falco/Sigma rules and scoring scripts are on GitHub (jeremy1392/LotAGuard).",
    "limits": "All testbeds, attack scenarios and evaluations were run by the authors; there is no independent red teaming or study with real developers. Individual series are small (20-120 tasks) with wide confidence intervals (e.g. 80% recall, 95% CI 56-94%). Class II attacks are not detected by the core detector. The OS kernel is assumed trusted; remote SaaS MCP servers without a trusted collector are out of scope. The preprint is not peer reviewed and the authors list no affiliation."
  }
});
