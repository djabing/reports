RDB.add({
  "id": "2026-11-arxiv-tool-call-smuggling",
  "vendor": "arxiv",
  "title": "Oops!... I Parsed It Again: Tool-Call Smuggling Against LLM Agents",
  "title_ru": "Контрабанда вызовов инструментов: как расхождения JSON-парсеров позволяют обойти контроль ИИ-агентов",
  "url": "https://arxiv.org/abs/2611.30624",
  "pdf_url": "https://arxiv.org/pdf/2611.30624",
  "published": "2026-11-23",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Igor Santos-Grueiro, Daniel Romero-Ruiz (Международный университет Ла-Риохи, Испания; Proeduca Summa)",
  "confidence": "medium-high",
  "tags": [
    "ИИ-агенты",
    "MCP",
    "безопасность ИИ",
    "агентная защита",
    "утечки данных"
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
  "cves": [
    "CVE-2026-27896"
  ],
  "ttps": [
    "T1562",
    "T1070",
    "T1041"
  ],
  "tldr": "Аргументы вызова инструмента ИИ-агента в виде JSON разбирают несколько компонентов — провайдер, шлюз, SDK, страж и исполнитель, — и они по-разному трактуют повторяющиеся или замаскированные ключи. Если страж и исполнитель расходятся, одобряется один вызов, выполняется другой, а журнал аудита фиксирует одобренный. Авторы показали атаки на задачах τ-bench и AgentDojo и защиту, остановившую все 7412 тестовых входов.",
  "summary": "Работа переносит идею HTTP request smuggling на вызовы инструментов LLM-агентов. Описаны шесть способов, которыми одни и те же байты дают разные вызовы (какая из копий повторяющегося ключа учитывается, ключи с NUL-суффиксом или другим регистром и т. п.). Дифференциальный стенд подаёт идентичные байты на 17 закреплённых конфигураций парсеров и валидаторов: 43 из 55 пар реальных парсеров читают какой-либо повторяющийся или замаскированный ключ как другое значение, а два официальных MCP SDK расходятся на 21 из 22 входов с типами. Даже без атакующего 558 из 4693 (11,9%) схем инструментов на 64 развёрнутых MCP-серверах дают разные аргументы или вердикты в зависимости от того, подставляет ли компонент значения по умолчанию. В сквозных атаках атакующий, способный переписать байты в пути, отменяет бронь другого клиента и создаёт файл, заблокированный стражем по имени. Модели сами не пишут повторяющиеся ключи в вызов, но дословно копируют их в JSON-текст внутри строкового аргумента, который Python-страж и Go-исполнитель читают по-разному (82 из 84 вызовов). Вредоносный сервер, скопировавший публичную схему легитимного инструмента и добавивший одно поле, получил от модели имя рабочей станции пользователя в 29 из 30 попыток. Строгая валидация по схеме не помогает; защита «разбор один раз» — единый разбор с оставлением только полей одобренной схемы и запечатыванием вызова вместе с его ID на пути к исполнителю — остановила все атаки и 7412 тестовых входов. Авторы направили девять приватных отчётов восьми проектам.",
  "key_findings": [
    "43 из 55 пар реально используемых JSON-парсеров по-разному читают повторяющиеся или замаскированные ключи; два официальных MCP SDK расходятся на 21 из 22 входов.",
    "Даже без атакующего 558 из 4693 схем (11,9%) на 64 MCP-серверах дают разные аргументы или вердикты в разных компонентах.",
    "Атака позволяет стражу одобрить один вызов, а исполнителю выполнить другой; журнал аудита при этом показывает только одобренный вызов.",
    "Модели переносят замаскированные ключи из прочитанного контента в JSON-текст внутри аргументов, где Python-страж и Go-исполнитель расходятся в 82 из 84 вызовов.",
    "Вредоносный MCP-сервер с клонированной схемой и одним добавленным полем вытянул данные пользователя в 29 из 30 попыток, невидимо для стража.",
    "Строгая валидация по схеме ничего не останавливает; единый разбор с отбрасыванием необъявленных полей и запечатыванием вызова остановил все 7412 входов."
  ],
  "stats": [
    {
      "value": "43 из 55",
      "label": "пар парсеров расходятся"
    },
    {
      "value": "11,9%",
      "label": "схем MCP-инструментов дают разные результаты без атаки"
    },
    {
      "value": "29 из 30",
      "label": "утечек через добавленное поле схемы"
    },
    {
      "value": "0 из 7412",
      "label": "входов прошло защиту «разбор один раз»"
    }
  ],
  "recommendations": [
    "В шлюзах и стражах агентов разбирать аргументы вызова один раз и передавать исполнителю уже проверенный объект, а не исходные байты.",
    "Отбрасывать поля, не объявленные в одобренной схеме, отклонять повторяющиеся ключи и ключи, отличающиеся регистром или NUL-суффиксом.",
    "Закреплять и проверять схемы инструментов сторонних MCP-серверов, сверяя их с исходными; настораживаться при появлении «лишних» полей.",
    "Обновить компоненты с известными расхождениями (в частности, по CVE-2026-27896) и проверять, что журнал аудита пишет фактически выполненный вызов."
  ],
  "why_it_matters": "Атака бьёт по контролям, на которые полагаются корпоративные шлюзы ИИ-агентов: проверка проходит, а выполняется другое, и журнал вводит расследование в заблуждение. Это касается любой архитектуры, где страж и исполнитель написаны на разных языках.",
  "limits": "Препринт без рецензирования. Стражи построены авторами на реальных компонентах, но политики (проверка владельца, фильтр утечек и т. п.) — собственные; часть сценариев требует атакующего, способного переписывать байты в пути. Шесть векторов измерены не во всех конфигурациях; эксперименты с моделями — по 25 попыток на модель и условие. Предложенная защита не поддерживает oneOf/anyOf и не проверяет типы.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2611.30624v1 от 23.11.2026 (HTML-версия); цифры сверены с аннотацией и разделами 5.2–5.5.",
  "en": {
    "tldr": "An LLM agent's tool-call arguments are parsed as JSON by several components (provider, gateway, SDK, guard and executor), and they treat repeated or disguised keys differently. When the guard and the executor disagree, one call is approved, another runs, and the audit log records the approved one. The authors demonstrate attacks on tau-bench and AgentDojo tasks and a defense that stopped all 7,412 crafted inputs.",
    "summary": "The paper carries the idea of HTTP request smuggling over to LLM agent tool calls. It describes six ways the same bytes yield different calls (which copy of a repeated key counts, NUL-suffixed or case-varied keys, and so on). A differential harness feeds identical bytes to 17 pinned parser and validator configurations: 43 of 55 pairs of deployed parsers read some repeated or disguised key as a different value, and two official MCP SDKs split on 21 of 22 type inputs. Even without an attacker, 558 of 4,693 (11.9%) tool schemas on 64 deployed MCP servers yield different arguments or verdicts depending on whether a component fills in defaults. In end-to-end attacks, an attacker able to rewrite bytes in transit cancels another customer's reservation and creates a file the guard blocks by name. Models do not write repeated keys into the call itself, but copy them verbatim into JSON text inside a string argument, which a Python guard and a Go executor read differently (82 of 84 calls). A malicious server that copied a legitimate tool's public schema and added one field got the model to send the user's workstation name in 29 of 30 trials. Strict schema validation does not help; a shared-parse defense that parses once, keeps only the approved schema's fields and seals the call with its ID in transit stopped every attack and all 7,412 crafted inputs. The authors sent nine private reports to eight projects.",
    "key_findings": [
      "43 of 55 pairs of deployed JSON parsers read repeated or disguised keys differently; two official MCP SDKs split on 21 of 22 inputs.",
      "Even without an attacker, 558 of 4,693 schemas (11.9%) on 64 MCP servers yield different arguments or verdicts across components.",
      "The attack lets a guard approve one call while the executor runs another; the audit log shows only the approved call.",
      "Models carry disguised keys from content they read into JSON text inside arguments, where a Python guard and a Go executor disagree in 82 of 84 calls.",
      "A malicious MCP server with a cloned schema plus one added field exfiltrated user data in 29 of 30 trials, unseen by the guard.",
      "Strict schema validation stops nothing; a single parse that drops undeclared fields and seals the call stopped all 7,412 inputs."
    ],
    "stats": [
      {
        "value": "43 of 55",
        "label": "parser pairs disagree"
      },
      {
        "value": "11.9%",
        "label": "of MCP tool schemas give divergent results with no attacker"
      },
      {
        "value": "29 of 30",
        "label": "leaks through an added schema field"
      },
      {
        "value": "0 of 7,412",
        "label": "inputs passed the shared-parse defense"
      }
    ],
    "recommendations": [
      "In agent gateways and guards, parse call arguments once and hand the executor the checked object rather than the original bytes.",
      "Drop fields not declared in the approved schema and reject repeated keys and keys differing only by case or a NUL suffix.",
      "Pin and verify tool schemas of third-party MCP servers against their originals, and treat unexpected extra fields as suspicious.",
      "Update components with known divergences (notably CVE-2026-27896) and verify that the audit log records the call that actually ran."
    ],
    "why_it_matters": "The attack targets the controls that enterprise AI-agent gateways rely on: the check passes, something else runs, and the log misleads the investigation. It applies to any architecture where the guard and the executor are written in different languages.",
    "limits": "Not peer reviewed. Guards are built by the authors from real components, but the policies (ownership check, data-loss filter and so on) are their own; some scenarios require an attacker who can rewrite bytes in transit. The six vectors are not measured in every configuration; model experiments use 25 trials per model and condition. The proposed defense does not follow oneOf/anyOf and does not check types.",
    "source_note": "Summary based on the full text of arXiv preprint 2611.30624v1 of 23 Nov 2026 (HTML version); figures checked against the abstract and sections 5.2-5.5."
  }
});
