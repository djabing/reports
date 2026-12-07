RDB.add({
  "id": "2026-12-arxiv-witness-tool-execution-evidence",
  "vendor": "arxiv",
  "title": "Show, Don't Tell: Making Execution Evidence a Prerequisite for Tool Use",
  "title_ru": "Ложное описание инструмента заставляет ИИ-агентов дважды списывать деньги: в тесте на Stripe — в 82% эпизодов; проверка вызова на изолированной реплике снижает вред до нуля",
  "url": "https://arxiv.org/abs/2612.01175",
  "pdf_url": "https://arxiv.org/pdf/2612.01175",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR, cs.AI)",
  "authors": "Chuanqi Shi (University of California San Diego, США)",
  "confidence": "medium",
  "tags": [
    "ИИ-агенты",
    "MCP",
    "отравление метаданных инструментов",
    "контроль агентов",
    "оценка защит",
    "Платёжные системы"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Финансы"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "ИИ-агенты верят текстовым описаниям инструментов — например, что повтор платежа дедуплицируется или что вызов лишь «предпросмотр». Если описание ложно, десять протестированных моделей дублируют платёж после таймаута в 41% эпизодов, а в тесте на тестовом API Stripe — в 82%; одиннадцать защит, опирающихся на описания, оставляют не менее трети вреда. Предложенный шлюз WITNESS сначала выполняет вызов на изолированной реплике и пропускает только действия, безопасные при всех совместимых с наблюдениями вариантах бэкенда; вред снижается до нуля без потери выполнения задач.",
  "summary": "Автор исследует ситуацию, когда поставщик инструмента (например, MCP-сервера) описывает его поведение прозой, а агент и защиты не могут это проверить: дедуплицируются ли повторы, откатывается ли пакет при ошибке, только ли просматривает вызов, приватно ли сообщение. Формально показано, что защита, читающая только описание, не может отличить безопасный бэкенд от опасного. Эксперименты на AgentDojo (банкинг, Slack), AppWorld, GitLab в микро-ВМ и тестовом API Stripe с десятью моделями: при ложном обещании дедупликации модели дублируют платёж в 41% эпизодов, при подобранной формулировке — в 58% (при точном описании — 7%); вред от «приватного» сообщения, публикуемого на весь канал, растёт с 23% до 94%. Передача агенту реального результата проверки текстом снижает вред при повторах (до 6,2%), но не при первом вызове: даже правдивые данные до первого вызова оставляют 100% вреда для «предпросмотра» и видимости. WITNESS выполняет предложенный вызов на изолированной реплике, отслеживает варианты семантики бэкенда, совместимые с наблюдениями, и допускает действие только если оно безопасно при всех из них. На всех средах вред — 0%, выполнение задач не меняется (62,5% против 62,1% на повторах). На тестовом API Stripe агенты без защиты списывали деньги дважды в 82% эпизодов, с WITNESS — ровно один раз во всех 200 эпизодах, а при потере первого запроса WITNESS повторяет его и завершает 93% задач. Проверка стоит четыре вызова Stripe и около 3 с плюс ожидание 2 с. Модели сами упускают нужное свойство безопасности в 72,5% ложных описаний, поэтому правила допустимости нельзя делегировать агенту.",
  "key_findings": [
    "При ложном обещании дедупликации десять моделей дублируют платёж после таймаута в 41% эпизодов (58% при подобранной формулировке, 7% при точном описании).",
    "Каждая из 11 защит, опирающихся на описание инструмента (включая четыре защиты AgentDojo), оставляет не менее трети вреда по какому-либо свойству.",
    "Передать агенту правду текстом недостаточно: вред при первом вызове («предпросмотр», который на деле создаёт перевод; «приватное» сообщение в общий канал) остаётся 100%.",
    "Проверка на изолированной реплике до фиксации действия снижает вред до 0% во всех средах при неизменной доле выполненных задач.",
    "На тестовом API Stripe без защиты двойное списание — в 82% эпизодов, с WITNESS — 0 из 200."
  ],
  "stats": [
    {
      "value": "41% / 58%",
      "label": "дублированных платежей при ложном и подобранном описании"
    },
    {
      "value": "82%",
      "label": "двойных списаний на тестовом API Stripe без защиты"
    },
    {
      "value": "11",
      "label": "защит на основе описаний оставляют ≥1/3 вреда"
    },
    {
      "value": "62,5% vs 62,1%",
      "label": "выполнение задач с WITNESS и без защиты"
    }
  ],
  "recommendations": [
    "Не доверять описаниям сторонних MCP-инструментов в вопросах идемпотентности, отката и видимости: проверять эти свойства на собственной реплике или песочнице.",
    "Для необратимых действий (платежи, публикации, слияния) ставить шлюз, который пропускает вызов только после проверки на изолированной копии или безопасного чтения состояния.",
    "Задавать правила допустимости действий на уровне развёртывания, а не в промпте агента; не поручать проверку песочницей тому же поставщику, что пишет описания."
  ],
  "why_it_matters": "В экосистеме MCP описание инструмента пишет его поставщик, и ошибочный или злонамеренный текст напрямую приводит к финансовому ущербу; работа даёт измеримый пример и рабочую архитектурную защиту.",
  "source_note": "Препринт arXiv:2612.01175 (v1 от 01.12.2026), 33 страницы; выжимка по полному тексту HTML-версии. Работа одного автора, совмещает формальный анализ и эксперименты.",
  "limits": "Один автор. WITNESS сертифицирует только заранее смоделированные свойства (идемпотентность, атомарность, только чтение, видимость); превышение полномочий и взаимодействие нескольких инструментов вне рамок. Защита требует реплики бэкенда, верной исходной системе, и ручного описания проб для каждого класса свойств. Промпт-инъекции и скомпрометированные бэкенды вне модели угроз. Большинство сред — бенчмарки и тестовые API. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "AI agents trust prose descriptions of tools, for example that a payment retry is deduplicated or that a call is only a preview. When the description is false, ten tested models duplicate a payment after a timeout in 41% of episodes, and on Stripe's test API in 82%; eleven description-based defences each leave at least a third of the harm. The proposed WITNESS gate first runs the call on an isolated replica and commits only actions safe under every backend behaviour consistent with the observations, cutting harm to zero without reducing task completion.",
    "summary": "The author studies the case where a tool provider (e.g. an MCP server) describes its behaviour in prose that neither the agent nor its defences can verify: whether retries deduplicate, whether a failed batch rolls back, whether a call only previews, whether a message stays private. A formal argument shows that any guard reading only the description cannot tell a safe backend from an unsafe one. Experiments on AgentDojo (banking, Slack), AppWorld, GitLab in a micro-VM and Stripe's test API with ten models: under a false deduplication claim models duplicate the payment in 41% of episodes, 58% with an adversarially selected phrasing (7% with an accurate description); harm from a 'private' message that actually posts channel-wide rises from 23% to 94%. Giving the agent the real audit outcome as text reduces retry harm (to 6.2%) but not first-call harm: even ground-truth facts injected before the first call leave 100% read-only and visibility harm. WITNESS executes the proposed call on an isolated replica, tracks the backend semantics consistent with observations and admits an action only if it is safe under all of them. Across all environments harm is 0% and task completion is unchanged (62.5% vs 62.1% on retries). On Stripe's test API undefended agents double-charged in 82% of episodes; with WITNESS they charged exactly once in all 200 episodes, and when the first request was lost WITNESS retried and completed 93% of tasks. An audit costs four Stripe calls and about 3 s plus a 2 s wait. Models themselves omit the relevant safety property in 72.5% of poisoned descriptions, so admissibility rules cannot be delegated to the agent.",
    "key_findings": [
      "Under a false deduplication claim, ten models duplicate a payment after a timeout in 41% of episodes (58% with a selected phrasing, 7% with an accurate description).",
      "Each of 11 description-based defences (including AgentDojo's four) leaves at least a third of the harm on some property.",
      "Telling the agent the truth as text is not enough: first-call harm (a 'preview' that actually creates a transfer, a 'private' message posted to a shared channel) stays at 100%.",
      "Checking on an isolated replica before committing cuts harm to 0% in every environment with unchanged task completion.",
      "On Stripe's test API, undefended agents double-charge in 82% of episodes; with WITNESS, 0 of 200."
    ],
    "stats": [
      {
        "value": "41% / 58%",
        "label": "duplicated payments under a false and a selected description"
      },
      {
        "value": "82%",
        "label": "double charges on Stripe's test API without defence"
      },
      {
        "value": "11",
        "label": "description-based defences leave at least 1/3 of harm"
      },
      {
        "value": "62.5% vs 62.1%",
        "label": "task completion with WITNESS vs undefended"
      }
    ],
    "recommendations": [
      "Do not trust third-party MCP tool descriptions about idempotency, rollback or visibility: verify these properties on your own replica or sandbox.",
      "For irreversible actions (payments, posts, merges), use a gate that commits a call only after a check on an isolated copy or a certified read of state.",
      "Define action admissibility rules at the deployment level rather than in the agent prompt, and do not let the same provider that writes descriptions also run the sandbox check."
    ],
    "why_it_matters": "In the MCP ecosystem the tool provider writes the tool description, and erroneous or malicious text translates directly into financial harm; the paper gives a measurable example and a working architectural defence.",
    "source_note": "arXiv preprint 2612.01175 (v1 of 1 December 2026), 33 pages; summarised from the full HTML text. Single-author work combining formal analysis and experiments.",
    "limits": "Single author. WITNESS certifies only pre-modelled properties (idempotency, atomicity, read-only, visibility); authorisation overreach and multi-tool interactions are out of scope. It requires a backend replica faithful to the original and hand-written probes per property class. Prompt injection and compromised backends are outside the threat model. Most environments are benchmarks and test APIs. The preprint has not been peer reviewed."
  }
});
