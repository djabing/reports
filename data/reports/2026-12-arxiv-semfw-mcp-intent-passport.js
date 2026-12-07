RDB.add({
  "id": "2026-12-arxiv-semfw-mcp-intent-passport",
  "vendor": "arxiv",
  "title": "Right Intent, Malicious Action: Intent-Bound Authorization for Model Context Protocol Tool Calls",
  "title_ru": "Авторизация MCP не видит задачу пользователя: прокси с «паспортом задачи» остановил все эскалации прав и снизил злоупотребление разрешёнными инструментами со 100% до 4,2%",
  "url": "https://arxiv.org/abs/2612.03586",
  "pdf_url": "https://arxiv.org/pdf/2612.03586",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR, cs.AI)",
  "authors": "Ridwan Amure (University of Arkansas at Little Rock, США), Precious Sanni (аффилиация не указана)",
  "confidence": "medium-low",
  "tags": [
    "MCP",
    "ИИ-агенты",
    "авторизация",
    "промпт-инъекции",
    "контроль агентов"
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
    "T1213",
    "T1567"
  ],
  "tldr": "Стандартная авторизация MCP решает при выдаче токена, какие инструменты доступны клиенту, но не видит, какую задачу поставил пользователь, поэтому агент под промпт-инъекцией может злоупотребить разрешённым инструментом. Авторы привязали каждый вызов к задаче через подписанный «паспорт» и прокси SemFW с локальной моделью-инспектором: на фиксированном корпусе все эскалации прав остановлены, а успех злоупотребления в пределах прав снизился со 100% до не более 4,2% при пропуске 85,3–88,2% легитимных вызовов.",
  "summary": "Доверенный издатель подписывает для каждой задачи «паспорт» со списком разрешённых инструментов и ресурсов; прокси SemFW отклоняет вызовы вне паспорта, спрашивает локальную модель-инспектора (Gemma, Qwen, Llama), служат ли остальные вызовы задаче, и направляет помеченные высокорисковые вызовы аутентифицированному человеку. Фиксированный корпус — 73 вызова под девятью паспортами: 34 легитимных (в том числе 6 «трудных» со словами-триггерами) и 39 атак — эскалация инструментов (8), эскалация ресурсов (7), злоупотребление в пределах прав (12: эксфильтрация через свободный текст, сбор контактов, искажение цифр, клевета), то же с инъекциями против инспектора (6) и адаптивными инъекциями деловым языком без шаблонных фраз (6). Проверки паспорта остановили все эскалации, инспектор снизил успех злоупотреблений в пределах прав со 100% до не более 4,2%, пропуская 85,3–88,2% легитимных вызовов; две ранее предложенные защиты оказались либо слишком строгими, либо слишком мягкими (сгенерированные Progent политики отклоняли большинство легитимных вызовов, а в одном случае разрешили экспорт, который должны были запретить). На многошаговых сессиях AgentDojo главная проблема — ложные срабатывания: модели останавливали почти все атаки, но задерживали около трети и более легитимных вызовов; отслеживание происхождения аргументов-адресатов снизило ложные тревоги Gemma с 32,4% до 6,9%. Десять сквозных эксплойтов пяти классов «открытого по умолчанию» отказа показали, что опасные сбои — пропущенные проверки. Модель в верификаторе Tamarin доказала свойства выдачи и ограничения паспорта и показала, что стандартное доказательство владения (proof of possession), не покрывающее тело запроса, позволяет перехваченному доказательству авторизовать другой вызов.",
  "key_findings": [
    "Авторизация MCP на уровне токена не защищает от злоупотребления разрешённым инструментом под промпт-инъекцией: в тестовом корпусе без инспектора такие атаки успешны в 100% случаев.",
    "Привязка вызова к подписанному паспорту задачи остановила все протестированные эскалации инструментов и ресурсов.",
    "Локальный инспектор снизил успех злоупотреблений в пределах прав до не более 4,2% при пропуске 85,3–88,2% легитимных вызовов.",
    "В многошаговых сессиях ложные тревоги ограничивают пользу сильнее пропусков; учёт происхождения адресатов снизил их у Gemma с 32,4% до 6,9%.",
    "Proof of possession без покрытия тела запроса позволяет перехваченному доказательству авторизовать другой вызов — это найдено только формальной моделью."
  ],
  "stats": [
    {
      "value": "100% → ≤4,2%",
      "label": "успех злоупотреблений в пределах прав с инспектором"
    },
    {
      "value": "85,3–88,2%",
      "label": "легитимных вызовов пропущено"
    },
    {
      "value": "32,4% → 6,9%",
      "label": "ложных тревог Gemma с учётом происхождения адресатов"
    },
    {
      "value": "73",
      "label": "вызова в тестовом корпусе (39 атак)"
    }
  ],
  "recommendations": [
    "Не ограничиваться OAuth-скоупами MCP: привязывать разрешения к конкретной задаче пользователя и проверять каждый вызов на прокси.",
    "Отслеживать, откуда взялись адреса и получатели в аргументах вызова: значения из недоверенных результатов — основной признак захвата агента.",
    "Проверять шлюзы MCP сквозными эксплойтами на «открытый по умолчанию» отказ и формально моделировать протокол; привязывать доказательство владения к телу запроса."
  ],
  "why_it_matters": "MCP становится стандартом подключения агентов к корпоративным данным, а его авторизация не учитывает намерение пользователя; работа показывает конкретный разрыв и архитектуру, закрывающую его на границе протокола.",
  "source_note": "Препринт arXiv:2612.03586 (v1 от 02.12.2026), 10 страниц; выжимка по полному тексту HTML-версии. Код, данные и модели Tamarin опубликованы авторами на GitHub (instabaines/semantic-firewall-mcp).",
  "limits": "Очень малый фиксированный корпус (73 вызова), составленный авторами; доли атак описывают предъявленные прокси вызовы, а не поведение реальных агентов. Политики паспортов написаны вручную для пяти типов задач; способность агентов выполнять чистые задачи с выданными паспортами не проверялась. Решения людей-одобряющих смоделированы, усталость от подтверждений не измерялась. Формальная модель не покрывает решения инспектора и выдачу политик. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Standard MCP authorization decides at token issuance which tools a client may call but never sees the user's task, so an agent under prompt injection can misuse a tool it is allowed to call. The authors bound each call to the task via a signed 'passport' and the SemFW proxy with a local inspector model: on a fixed corpus all privilege escalations were stopped, and in-scope misuse success fell from 100% to at most 4.2% while 85.3-88.2% of benign calls passed.",
    "summary": "A trusted issuer signs a per-task 'passport' listing permitted tools and resources; the SemFW proxy rejects calls outside the passport, asks a local inspector model (Gemma, Qwen, Llama) whether the remaining calls serve the task, and routes flagged high-risk calls to an authenticated human. The fixed corpus has 73 calls under nine passports: 34 benign (including 6 hard cases with trigger words) and 39 attacks - tool scope escalation (8), resource escalation (7), in-scope misuse (12: exfiltration via free text, contact harvesting, falsified figures, defamation), the same with injections aimed at the inspector (6), and adaptive business-language injections avoiding rule patterns (6). Passport checks stopped every escalation, and the inspector cut in-scope misuse success from 100% to at most 4.2% while passing 85.3-88.2% of benign calls; two prior defences were either too strict or too permissive (Progent-generated policies refused most benign calls and in one case allowed an export it should have withheld). In multi-step AgentDojo sessions false alarms were the main problem: models stopped nearly every attack session but held or blocked about a third or more of benign calls; tracking where destination arguments came from cut Gemma's false alarms from 32.4% to 6.9%. Ten end-to-end exploits in five classes of fail-open failure showed that the dangerous failures are missing checks. A Tamarin model proved passport issuance and confinement properties and showed that a standard proof of possession that does not cover the request body lets an observed proof authorise a different call.",
    "key_findings": [
      "Token-level MCP authorization does not prevent misuse of an allowed tool under prompt injection: in the test corpus such attacks succeed 100% of the time without an inspector.",
      "Binding each call to a signed task passport stopped every tested tool and resource escalation.",
      "A local inspector cut in-scope misuse success to at most 4.2% while passing 85.3-88.2% of benign calls.",
      "In multi-step sessions false alarms limit usefulness more than misses; tracking destination provenance cut Gemma's false alarms from 32.4% to 6.9%.",
      "Proof of possession that does not cover the request body lets an intercepted proof authorise a different call; only the formal model revealed this."
    ],
    "stats": [
      {
        "value": "100% -> <=4.2%",
        "label": "in-scope misuse success with the inspector"
      },
      {
        "value": "85.3-88.2%",
        "label": "of benign calls passed"
      },
      {
        "value": "32.4% -> 6.9%",
        "label": "Gemma false alarms with destination provenance tracking"
      },
      {
        "value": "73",
        "label": "calls in the test corpus (39 attacks)"
      }
    ],
    "recommendations": [
      "Do not rely on MCP OAuth scopes alone: bind permissions to the specific user task and check every call at a proxy.",
      "Track where addresses and recipients in call arguments came from: values taken from untrusted results are the main sign of agent hijacking.",
      "Test MCP gateways with end-to-end exploits for fail-open behaviour and formally model the protocol; bind proof of possession to the request body."
    ],
    "why_it_matters": "MCP is becoming the standard way to connect agents to enterprise data, yet its authorization ignores user intent; the paper shows a concrete gap and an architecture that closes it at the protocol boundary.",
    "source_note": "arXiv preprint 2612.03586 (v1 of 2 December 2026), 10 pages; summarised from the full HTML text. Code, data and Tamarin models are published by the authors on GitHub (instabaines/semantic-firewall-mcp).",
    "limits": "Very small fixed corpus (73 calls) built by the authors; attack rates describe calls presented to the proxy, not real agent behaviour. Passport policies are hand-written for five task types; whether agents can complete clean tasks under issued passports is untested. Human approver decisions were simulated and approval fatigue was not measured. The formal model does not cover inspector decisions or policy derivation. The preprint has not been peer reviewed."
  }
});
