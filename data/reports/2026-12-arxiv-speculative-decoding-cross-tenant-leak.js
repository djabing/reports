RDB.add({
  "id": "2026-12-arxiv-speculative-decoding-cross-tenant-leak",
  "vendor": "arxiv",
  "title": "Beyond KV Isolation: Cross-Tenant Leakage from Shared Speculative Corpora in LLM Serving",
  "title_ru": "Утечка между клиентами LLM-сервиса в обход изоляции KV-кеша: общий корпус спекулятивного декодирования в SGLang позволил определить секрет другого арендатора в 30 из 30 попыток",
  "url": "https://arxiv.org/abs/2612.26615",
  "pdf_url": "https://arxiv.org/pdf/2612.26615",
  "published": "2026-12-16",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Yunlong Lyu, Hao Chen (The University of Hong Kong); Peng Chen (независимый исследователь)",
  "confidence": "medium-high",
  "tags": [
    "инфраструктура ИИ",
    "побочные каналы",
    "утечки данных",
    "изоляция арендаторов",
    "LLM"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Облачные сервисы"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Спекулятивное декодирование на основе истории (вариант NGRAM в SGLang, suffix decoding в vLLM) добавляет токены живых запросов в общий корпус черновиков, не разделяя его по арендаторам. Атакующий видит в своих же ответах счётчики принятых черновых токенов и по ним определяет приватное значение другого клиента среди 20 кандидатов в 30 из 30 попыток даже при изолированном KV-кеше. Без списка кандидатов удалось точно восстановить 7 из 18 синтетических секретов; разделение корпуса по арендаторам устраняет сигнал.",
  "summary": "Многие провайдеры уже изолируют KV-кеш по арендаторам после работ о тайминговых утечках через общий префиксный кеш. Авторы показывают вторую границу: исторические методы спекулятивного декодирования вставляют последовательности токенов из запросов и ответов в общий корпус, а при генерации ищут в нём продолжения для черновиков. Если в корпусе есть чужая история, модель принимает больше черновых токенов, и это видно из счётчиков, которые клиент SGLang может запросить без прав администратора (return_spec_tokens_details), а в vLLM — при включённых детальных метриках. Атакующий отправляет «эхо»-запросы с повтором своей догадки и по числу токенов на шаг проверки выбирает кандидата. На SGLang v0.5.21 с Qwen2.5-7B-Instruct после одного запроса жертвы (ответ — только «OK») атакующий без сброса корпуса выбирает верное значение среди 20 кандидатов в 30 из 30 испытаний против 3 из 30 в контроле; через шлюз с аутентификацией арендаторов и фоновым трафиком — тоже 30 из 30; на QwQ-32B-AWQ — 29 из 30. Даже без счётчиков группировка SSE-событий потокового вывода дала 29 из 30. В vLLM suffix decoding идентификация по ответной истории — 30 из 30. Восстановление без кандидатов при известном алфавите и длине: 4 из 18 секретов без сброса корпуса и 7 из 18 (38,9%) со сбросом и повтором запроса жертвы, в среднем раскрыто 84,6% секрета. Разделение вставки и поиска в корпусе по арендаторам подавляет межарендаторный сигнал, сохраняя ускорение внутри арендатора. SGLang признал проблему и готовит исправление; ответа vLLM авторы ждут.",
  "key_findings": [
    "Изоляция KV-кеша не закрывает утечку: общий корпус черновиков спекулятивного декодирования передаёт информацию между арендаторами.",
    "Канал не тайминговый: атакующий читает счётчики принятых черновых токенов в собственных ответах; в SGLang их может запросить любой клиент.",
    "Идентификация секрета среди 20 кандидатов: 30/30 (SGLang), 30/30 через шлюз с аутентификацией, 29/30 на QwQ-32B, 30/30 в vLLM suffix decoding.",
    "Отключение счётчиков не спасает: по группировке потоковых SSE-событий атака угадывает в 29 из 30 случаев.",
    "Полное восстановление без кандидатов: 7 из 18 синтетических секретов (38,9%) в режиме со сбросом корпуса, в среднем 84,6% символов."
  ],
  "stats": [
    {
      "value": "30/30",
      "label": "верных идентификаций секрета другого арендатора"
    },
    {
      "value": "29/30",
      "label": "без счётчиков, по группировке SSE-событий"
    },
    {
      "value": "7 из 18",
      "label": "секретов восстановлено полностью (со сбросом корпуса)"
    },
    {
      "value": "84,6%",
      "label": "средняя доля раскрытого секрета"
    }
  ],
  "recommendations": [
    "Операторам мультиарендных LLM-сервисов разделять корпус спекулятивного декодирования по арендаторам и при вставке, и при поиске — или отключить исторические варианты (NGRAM, suffix) до выхода исправлений.",
    "Не отдавать клиентам детальные метрики спекулятивного декодирования и учитывать, что гранулярность потоковых событий тоже несёт сигнал.",
    "При аудите изоляции LLM-инфраструктуры проверять всё состояние, сохраняемое ради оптимизаций (кеши, корпуса черновиков, маршрутизацию), а не только KV-кеш."
  ],
  "why_it_matters": "Спекулятивное декодирование широко применяется для снижения задержек в облачных LLM-сервисах; работа показывает новый класс межклиентских утечек, который не закрывается уже внедрёнными мерами изоляции.",
  "source_note": "Препринт arXiv:2612.26615 (v1 от 16.12.2026); выжимка по полному тексту HTML-версии, цифры сверены с разделами VI–VIII. Уязвимость раскрыта мейнтейнерам SGLang и vLLM.",
  "limits": "Только локальные контролируемые стенды и синтетические секреты (цифры и hex известной длины); восстановление со сбросом корпуса и повтором запроса жертвы требует возможностей оператора. Для vLLM нужен включённый оператором режим детальных метрик. Восстановление естественного текста не показано. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "History-based speculative decoding (the NGRAM variant in SGLang, suffix decoding in vLLM) adds tokens from live requests to a shared draft corpus without separating tenants. An attacker reads accepted-draft counters in its own responses and uses them to identify another client's private value among 20 candidates in 30 of 30 trials, even with an isolated KV cache. Without a candidate list, 7 of 18 synthetic secrets were recovered exactly; partitioning the corpus by tenant removes the signal.",
    "summary": "Many providers already isolate the KV cache per tenant after research on timing leaks through shared prefix caches. The authors show a second boundary: history-based speculative decoding inserts token sequences from requests and responses into a shared corpus and retrieves continuations from it as drafts. If the corpus holds another tenant's history, the model accepts more draft tokens, which is visible in counters that an SGLang client can request without admin rights (return_spec_tokens_details), and in vLLM when detailed metrics are enabled. The attacker sends 'echo' requests repeating its guess and picks the candidate by tokens per verification step. On SGLang v0.5.21 with Qwen2.5-7B-Instruct, after one victim request (answered only 'OK') and without corpus resets, the attacker picks the right value among 20 candidates in 30 of 30 trials versus 3 of 30 in the control; through a gateway enforcing tenant identities with background traffic, also 30 of 30; on QwQ-32B-AWQ, 29 of 30. Even without counters, the grouping of streamed SSE events gave 29 of 30. In vLLM suffix decoding, identification through response history was 30 of 30. Reconstruction without candidates, with known alphabet and length: 4 of 18 secrets without resets and 7 of 18 (38.9%) with corpus reset and victim replay, revealing 84.6% of a secret on average. Partitioning corpus insertion and lookup by tenant suppresses the cross-tenant signal while keeping same-tenant speed-ups. SGLang has acknowledged the issue and shaped a fix; the authors await a response from vLLM.",
    "key_findings": [
      "KV-cache isolation does not close the leak: the shared speculative draft corpus carries information between tenants.",
      "The channel is not timing-based: the attacker reads accepted-draft counters in its own responses, which any SGLang client can request.",
      "Secret identification among 20 candidates: 30/30 (SGLang), 30/30 via an authenticated gateway, 29/30 on QwQ-32B, 30/30 in vLLM suffix decoding.",
      "Disabling counters is not enough: using the grouping of streamed SSE events the attack guesses right in 29 of 30 cases.",
      "Full reconstruction without candidates: 7 of 18 synthetic secrets (38.9%) in the reset mode, 84.6% of characters on average."
    ],
    "stats": [
      {
        "value": "30/30",
        "label": "correct identifications of another tenant's secret"
      },
      {
        "value": "29/30",
        "label": "without counters, from SSE event grouping"
      },
      {
        "value": "7 of 18",
        "label": "secrets fully reconstructed (with corpus reset)"
      },
      {
        "value": "84.6%",
        "label": "average share of the secret revealed"
      }
    ],
    "recommendations": [
      "Operators of multi-tenant LLM services should partition the speculative decoding corpus by tenant for both insertion and lookup, or disable history-based variants (NGRAM, suffix) until fixes ship.",
      "Do not expose detailed speculative decoding metrics to clients, and remember that the granularity of streaming events also carries a signal.",
      "When auditing LLM infrastructure isolation, check all state retained for optimisations (caches, draft corpora, routing), not only the KV cache."
    ],
    "why_it_matters": "Speculative decoding is widely used to cut latency in cloud LLM services; the paper shows a new class of cross-client leaks that existing isolation measures do not close.",
    "source_note": "arXiv preprint 2612.26615 (v1 of 16 December 2026); summarised from the full HTML text, numbers checked against Sections VI–VIII. The issue was disclosed to the SGLang and vLLM maintainers.",
    "limits": "Only local controlled testbeds and synthetic secrets (digits and hex of known length); reconstruction with corpus reset and victim replay needs operator capabilities. vLLM requires the operator to enable detailed metrics. Recovery of natural-language text is not shown. The preprint has not been peer reviewed."
  }
});
