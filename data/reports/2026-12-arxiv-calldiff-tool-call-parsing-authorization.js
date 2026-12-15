RDB.add({
  "id": "2026-12-arxiv-calldiff-tool-call-parsing-authorization",
  "vendor": "arxiv",
  "title": "CallDiff: How Shotgun Tool-Call Parsing Bypasses Whole-Turn Authorization",
  "title_ru": "CallDiff: парсеры серверов LLM молча отбрасывают запрещённые вызовы инструментов, и разрешённое действие проходит авторизацию «всего хода»",
  "url": "https://arxiv.org/abs/2612.17987",
  "pdf_url": "https://arxiv.org/pdf/2612.17987",
  "published": "2026-12-11",
  "date_precision": "day",
  "added": "2026-12-15",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Kailun Xu (University of Michigan, США)",
  "confidence": "medium-low",
  "tags": [
    "безопасность ИИ-агентов",
    "вызовы инструментов",
    "авторизация",
    "LangSec",
    "LLM"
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
  "tldr": "Если агент предлагает в одном ходе несколько вызовов инструментов, а приложение авторизует ход целиком, парсер сервера LLM может молча отбросить запрещённый или некорректный вызов и передать на проверку только разрешённый — тот исполняется, а аудит пуст. Автор показал это на SGLang и других парсерах и предложил fail-closed распознаватель.",
  "summary": "Авторизация «всего хода» предполагает, что если хоть один вызов запрещён или некорректен, ничего не исполняется; но это верно, только если шлюз получает все вызовы. Парсеры вызовов в серверах LLM совмещают извлечение блоков <tool_call>, фильтрацию по объявленным инструментам и восстановление после ошибок JSON — и молча теряют необъявленные или аномальные вызовы («потеря вызова до авторизации»). Аудит AST всех 42 классов детекторов SGLang 0.5.23 и динамическая матрица 11 парсеров выявили пять несогласованных классов и необработанное исключение KeyError. Воспроизведение фиксированных байтов изолировало потерю на уровне парсера в 24 из 24 записей SGLang (vLLM — 0 из 24); фаззинг границ токенов дал 1 023 из 1 356 расхождений в потоковом режиме SGLang. На 12 некорректных случаях и дублях ключей по RFC 8259 парсер qwen25 «открывается» до 10 из 12 раз, hermes — до 6 из 12; прототип Total Fail-Closed Recognizer — 0 из 12 при сохранении 4 из 4 легитимных записей. В «живом» тесте из 404 запросов на Qwen2.5-7B-Instruct-AWQ зафиксированы 24 из 24 необратимых коммитов и 6 из 6 ложных прохождений проверок соответствия; в примере с агентом мерчанта возврат средств исполнен, а запрещённая выгрузка данных клиентов просто исчезла из аудита.",
  "key_findings": [
    "Парсеры вызовов инструментов в серверах LLM могут молча отбросить запрещённый вызов, и шлюз авторизации одобряет оставшийся разрешённый — с пустым аудитом.",
    "В SGLang потеря изолирована на уровне парсера в 24 из 24 воспроизведений; в vLLM — 0 из 24.",
    "На некорректных и дублирующихся JSON-ключах парсер qwen25 пропускал исполнение до 10 из 12 раз, hermes — до 6 из 12.",
    "Прототип fail-closed распознавателя дал 0 из 12 ложных пропусков при сохранении всех легитимных записей.",
    "Флаг пересылки неизвестных инструментов не устраняет проблему в потоковом режиме полностью."
  ],
  "stats": [
    {
      "value": "42",
      "label": "класса детекторов SGLang в аудите"
    },
    {
      "value": "1 023 из 1 356",
      "label": "расхождений в потоковом режиме SGLang при фаззинге"
    },
    {
      "value": "10 из 12",
      "label": "некорректных случаев, где парсер qwen25 пропускал исполнение"
    }
  ],
  "recommendations": [
    "Не полагаться на авторизацию всего хода, если парсер сервера может отбрасывать вызовы: сверять число и состав вызовов с сырым выводом модели.",
    "Использовать парсеры, которые при любой синтаксической аномалии или необъявленном инструменте отклоняют весь ход (fail-closed).",
    "Объявлять серверу полный набор инструментов и логировать отброшенные вызовы как попытки нарушения политики.",
    "Тестировать потоковый и непотоковый режимы отдельно."
  ],
  "why_it_matters": "Слой разбора вызовов между моделью и шлюзом авторизации — неучтённая граница доверия в агентных системах, через которую политика безопасности обходится незаметно.",
  "source_note": "Препринт arXiv:2612.17987 (v1 от 11.12.2026); выжимка по HTML-версии полного текста.",
  "limits": "Один автор, препринт без рецензирования. Основные эксперименты сосредоточены на SGLang и одной локальной модели (Qwen2.5-7B-Instruct-AWQ); результаты для других серверов и моделей ограничены. Набор некорректных случаев мал (12), «живые» сценарии вреда смоделированы в тестовом приложении с SQLite. Прототип защиты не проверен в продуктивных развёртываниях.",
  "en": {
    "tldr": "When an agent proposes several tool calls in one turn and the application authorises the whole turn, the LLM server's parser may silently drop a denied or malformed call and pass only the allowed one to the gate, which then commits with an empty audit. The author demonstrates this on SGLang and other parsers and proposes a fail-closed recognizer.",
    "summary": "Whole-turn authorisation assumes that if any call is denied or malformed, nothing commits; this holds only if the gate receives every call. Tool-call parsers in LLM servers interleave <tool_call> block extraction, filtering against declared tools and JSON error recovery, silently losing undeclared or anomalous calls ('call loss before authorization'). An AST audit of all 42 SGLang 0.5.23 detector classes and a dynamic matrix of 11 parsers found five inconsistent classes and an unhandled KeyError crash. Fixed-byte replay isolated the loss to the parser in 24 of 24 SGLang records (vLLM: 0 of 24); token-boundary fuzzing produced 1,023 of 1,356 SGLang streaming divergences. On 12 malformed and RFC 8259 duplicate-key cases, the qwen25 parser fails open up to 10 of 12 times and hermes up to 6 of 12; the prototype Total Fail-Closed Recognizer achieves 0 of 12 while keeping 4 of 4 benign writes. A live 404-request battery on Qwen2.5-7B-Instruct-AWQ showed 24 of 24 irreversible commits and 6 of 6 false compliance passes; in the merchant agent example the refund executed while the denied customer data export simply vanished from the audit.",
    "key_findings": [
      "Tool-call parsers in LLM servers can silently drop a denied call, so the authorisation gate approves the remaining allowed one with an empty audit.",
      "In SGLang the loss was isolated to the parser in 24 of 24 replays; in vLLM in 0 of 24.",
      "On malformed and duplicate-key JSON, the qwen25 parser failed open up to 10 of 12 times and hermes up to 6 of 12.",
      "The fail-closed recognizer prototype produced 0 of 12 fail-open commits while preserving all benign writes.",
      "The unknown-tool forwarding flag does not fully fix the problem in streaming mode."
    ],
    "stats": [
      {
        "value": "42",
        "label": "SGLang detector classes audited"
      },
      {
        "value": "1,023 of 1,356",
        "label": "SGLang streaming divergences under fuzzing"
      },
      {
        "value": "10 of 12",
        "label": "malformed cases where the qwen25 parser failed open"
      }
    ],
    "recommendations": [
      "Do not rely on whole-turn authorisation if the server parser can drop calls: reconcile the number and set of calls with raw model output.",
      "Use parsers that reject the whole turn on any syntax anomaly or undeclared tool (fail-closed).",
      "Declare the full tool set to the server and log dropped calls as attempted policy violations.",
      "Test streaming and non-streaming modes separately."
    ],
    "why_it_matters": "The parsing layer between the model and the authorisation gate is an unrecognised trust boundary in agentic systems through which security policy can be bypassed silently.",
    "source_note": "Preprint arXiv:2612.17987 (v1 of 11 Dec 2026); summarised from the HTML full text.",
    "limits": "Single author, preprint without peer review. Main experiments focus on SGLang and one local model (Qwen2.5-7B-Instruct-AWQ); results for other servers and models are limited. The malformed case set is small (12) and live harm scenarios are simulated in a test application with SQLite. The defence prototype has not been tested in production deployments."
  }
});
