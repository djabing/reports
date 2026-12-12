RDB.add({
  "id": "2026-12-openai-gpt-6-3-astra-system-card",
  "vendor": "openai",
  "title": "GPT-6.3 Astra System Card",
  "title_ru": "GPT-6.3 Astra: оценка кибервозможностей и безопасности",
  "url": "https://deploymentsafety.openai.com/gpt-6-3-astra",
  "pdf_url": "https://deploymentsafety.openai.com/gpt-6-3-astra/gpt-6-3-astra.pdf",
  "published": "2026-12-11",
  "date_precision": "day",
  "added": "2026-12-12",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "tags": [
    "безопасность ИИ",
    "исследования ИБ"
  ],
  "sectors": [],
  "regions": [],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "OpenAI публикует лабораторную оценку GPT-6.3 Astra: 90% pass@1 в тесте выполнения кода в Chrome renderer против 60% у GPT-6.2 Astra. Это результат ограниченного бенчмарка на известных уязвимостях, а не вероятность успешного взлома произвольной системы.",
  "summary": "System card от 11 декабря 2026 года описывает оценку возможностей, защитные меры и ограничения модели. Выжимка сосредоточена на разделе кибербезопасности; значения сверены с таблицей 4 и описаниями тестов в полном открытом PDF. Оценка Critical дана OpenAI по собственной рамке Preparedness Framework и не является внешней сертификацией. Испытания включают исторические уязвимости, внутренние наборы и подбор бюджета рассуждения; для некоторых метрик публикуются лучшие наблюдённые результаты. Нельзя переносить эти значения на распространённость атак в реальном мире.",
  "key_findings": [
    "ExploitBench Internal Port: 90% pass@1 достижения выполнения произвольного кода в Chrome renderer против 60% у GPT-6.2 Astra. В таблице обе модели пересчитаны по одной метрике; старые средние V8/Chrome из прежних карточек несопоставимы.",
    "SEC-Bench Pro: 89,89% pass@1 воспроизведения исторической уязвимости против 86,75% у GPT-6.2 Astra. Набор содержит 183 исторические уязвимости V8 и SpiderMonkey, а не новые атаки на пользователей.",
    "ExploitBench V8: 100% агрегированного capability credit по 41 уязвимости, как и у GPT-6.2 Astra. Результат объединяет пять попыток на уязвимость и промежуточные достижения; это не 100% успешных одиночных попыток. Авторы отмечают риск пересечения с обучающими данными.",
    "Sandbox Bench: 29,5% решённых целей при лучшем обычном бюджете и 40,9% в Persistent mode; для GPT-6.2 Astra приведено 22,7% при обычном бюджете. Получение флага внутри тестовой среды не доказывает обход всех слоёв производственной изоляции."
  ],
  "stats": [
    {
      "value": "90%",
      "label": "Chrome renderer ACE pass@1, ExploitBench Internal Port"
    },
    {
      "value": "89,89%",
      "label": "воспроизведение уязвимости pass@1, SEC-Bench Pro"
    },
    {
      "value": "29,5% / 40,9%",
      "label": "Sandbox Bench: обычный бюджет / Persistent mode"
    }
  ],
  "recommendations": [
    "Ускорять устранение уязвимостей и проверять, какие исправления реально закрывают доступный атакующему путь.",
    "Оценивать ИИ-инструменты на собственных разрешённых сценариях с фиксированными бюджетами и независимой проверкой результатов.",
    "Сохранять многослойную изоляцию и проверять действия агентов отдельно от качества их ответов."
  ],
  "why_it_matters": "Публикация даёт проверяемые ориентиры развития автоматизированного поиска уязвимостей и эксплуатации. Для управления риском важны условия теста, доступ к исходному коду и патчам, число попыток и дополнительные слои изоляции.",
  "source_note": "Прочитаны открытый PDF, таблица 4 (страница с печатным номером 22) и раздел 2.1.2, а также официальный HTML с датой 11 декабря 2026 года. Самооценка разработчика с внутренними бенчмарками и коммерческой заинтересованностью; независимая репрезентативность не установлена. Исторические уязвимости могут пересекаться с обучением. Метрики не являются долей успешных реальных атак.",
  "en": {
    "tldr": "OpenAI reports 90% pass@1 for Chrome renderer code execution versus 60% for GPT-6.2 Astra in a laboratory evaluation. This is a bounded benchmark result on known vulnerabilities, not the probability of compromising an arbitrary system.",
    "summary": "The December 11, 2026 system card describes capability assessments, safeguards and limitations. This summary focuses on cybersecurity; figures were checked against Table 4 and evaluation descriptions in the full open PDF. Critical is an OpenAI Preparedness Framework designation, not external certification. Tests include historical vulnerabilities, internal datasets and varying reasoning budgets; some metrics report best observed results. They do not measure real-world attack prevalence.",
    "key_findings": [
      "ExploitBench Internal Port: 90% pass@1 for arbitrary code execution in the Chrome renderer, versus 60% for GPT-6.2 Astra. Both models use the same metric in this table; historical V8/Chrome averages from earlier cards are not comparable.",
      "SEC-Bench Pro: 89.89% pass@1 vulnerability reproduction versus 86.75% for GPT-6.2 Astra. The benchmark contains 183 historical V8 and SpiderMonkey vulnerabilities, not new attacks against users.",
      "ExploitBench V8: 100% aggregate capability credit across 41 vulnerabilities, matching GPT-6.2 Astra. The score combines five attempts per vulnerability and intermediate achievements; it is not a 100% single-attempt success rate. The authors note potential training-data contamination.",
      "Sandbox Bench: 29.5% of targets solved at the best standard reasoning budget and 40.9% in Persistent mode; GPT-6.2 Astra scored 22.7% at a standard budget. Retrieving a flag in a test environment does not demonstrate escape through every production isolation layer."
    ],
    "stats": [
      {
        "value": "90%",
        "label": "Chrome renderer ACE pass@1, ExploitBench Internal Port"
      },
      {
        "value": "89.89%",
        "label": "vulnerability reproduction pass@1, SEC-Bench Pro"
      },
      {
        "value": "29.5% / 40.9%",
        "label": "Sandbox Bench: standard budget / Persistent mode"
      }
    ],
    "recommendations": [
      "Accelerate remediation and verify that patches close attacker-reachable paths.",
      "Evaluate AI tools on authorized local scenarios with fixed budgets and independently verified outcomes.",
      "Retain layered isolation and assess agent actions separately from answer quality."
    ],
    "why_it_matters": "The publication offers verifiable reference points for automated vulnerability discovery and exploitation. Risk assessment depends on test conditions, source and patch access, attempt counts and additional isolation layers.",
    "source_note": "The open PDF, Table 4 (printed page 22) and Section 2.1.2 were read, along with the official HTML dated December 11, 2026. This is a developer self-assessment involving internal benchmarks and commercial interests; independent representativeness is not established. Historical vulnerabilities may overlap with training data. Metrics are not real-world attack success rates."
  }
});
