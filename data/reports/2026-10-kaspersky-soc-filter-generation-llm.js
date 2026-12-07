RDB.add({
  "id": "2026-10-kaspersky-soc-filter-generation-llm",
  "vendor": "kaspersky-securelist",
  "title": "Filter generation in practice: from algorithms to LLMs",
  "title_ru": "Генерация фильтров на практике: от алгоритмов к LLM",
  "url": "https://securelist.com/practical-filter-generation/121697/",
  "pdf_url": "",
  "published": "2026-10-30",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "SOC",
    "ложные срабатывания",
    "ИИ в защите",
    "LLM",
    "детектирование"
  ],
  "sectors": [
    "Вендоры ИБ",
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Эксперты «Лаборатории Касперского» сравнили три способа автоматически генерировать фильтры для ложных срабатываний SOC: алгоритм на FP-Growth, одну LLM с единым системным промптом и цепочку из четырёх ИИ-агентов. В продуктив пошла одна LLM: ложных срабатываний стало на 99% меньше, фильтров в день — на 28% больше, обработка алертов ускорилась на 17%.",
  "summary": "Фильтр в SOC — комбинация значений полей события, помечающая срабатывание как ложное. Писать такие фильтры вручную долго: событие содержит в среднем около 400 полей, а фильтр должен покрывать весь контекст фрагмента правила, не выходя за него, и не дублировать запрос самого правила (иначе правило фактически отключается). Алгоритмический генератор определяет контекст, отбирает поля, нормализует строки (пути, папки пользователей), ищет частые комбинации полей алгоритмом FP-Growth и предлагает аналитику три лучших варианта; он детерминирован и разворачивается в любой среде, но не работает без накопленного контекста (например, при первом срабатывании правила) и ошибается на нетипичной нормализации. Вариант с LLM сохраняет алгоритмический отбор полей, а модель генерирует три фильтра с объяснением; недостатки — нет проверки синтаксиса и все задачи в одном промпте. Мультиагентная схема (Selector, Generator, Validator, Commentator) умеет валидировать и исправлять фильтры, но медленнее и требует доступа к модели. По метрикам approval rate (аналитик выбрал хотя бы один из трёх фильтров) и снижению ложных срабатываний обе LLM-схемы почти равны и заметно лучше алгоритма, поэтому выбрана более простая и быстрая — одна LLM.",
  "key_findings": [
    "Событие в SOC содержит в среднем около 400 полей, но для фильтра часто достаточно четырёх; отбор полей надёжно решается простым алгоритмом, и его не стали передавать модели.",
    "Алгоритмический генератор (FP-Growth + ранжирование) даёт устраивающий аналитика фильтр примерно в двух третях случаев, но не работает без накопленного контекста.",
    "Одна LLM и цепочка из четырёх агентов показали почти одинаковое качество; агентная схема делает больше вызовов модели и медленнее, поэтому на текущем этапе признана избыточной.",
    "В примерах из статьи один из трёх предложенных фильтров обычно оказывался слишком широким — окончательный выбор остаётся за аналитиком.",
    "После внедрения LLM-генератора ложные срабатывания сократились на 99%, число фильтров в день выросло на 28%, эффективность обработки алертов — на 17%."
  ],
  "stats": [
    {
      "value": "−99%",
      "label": "ложных срабатываний после внедрения LLM-генератора фильтров"
    },
    {
      "value": "+28%",
      "label": "фильтров, создаваемых за день"
    },
    {
      "value": "+17%",
      "label": "эффективность обработки алертов аналитиками"
    },
    {
      "value": "~400",
      "label": "полей в среднем в одном событии"
    }
  ],
  "recommendations": [
    "Автоматизировать создание фильтров ложных срабатываний, оставив аналитику выбор из нескольких вариантов и объяснение логики фильтра.",
    "Исключать из фильтра поля, которые использует само правило детектирования, чтобы фильтр не отключал правило целиком.",
    "Если модель доступна, начинать с одной LLM для нескольких этапов; в изолированных средах использовать детерминированный алгоритмический генератор.",
    "Оценивать фильтры по доле принятых аналитиком вариантов и по снижению ложных срабатываний за период до и после внедрения."
  ],
  "why_it_matters": "Редкий практический отчёт о применении LLM в SOC с метриками из продуктива: показывает, где модель реально лучше алгоритма, и что сложная агентная архитектура не всегда оправдана.",
  "source_note": "Статья Securelist (автор — Артемий Обухов, «Лаборатория Касперского») от 30.10.2026, прочитана полностью. Сравнение трёх подходов по метрикам дано в статье только диаграммой без чисел; итоговые проценты (−99%, +28%, +17%) приведены без описания выборки, периода и базовой линии, это собственные данные вендора.",
  "en": {
    "tldr": "Kaspersky experts compared three ways to auto-generate filters for SOC false positives: an FP-Growth algorithm, a single LLM with one system prompt, and a chain of four AI agents. The single LLM went into production: false positives fell by 99%, daily filters rose by 28%, and alert handling became 17% more efficient.",
    "summary": "A SOC filter is a combination of event field values that marks a detection as a false positive. Writing filters manually is slow: an event has about 400 fields on average, and a filter must cover the whole context of the rule fragment without going beyond it, and must not mirror the rule's own query (which would effectively disable the rule). The algorithmic generator determines the context, selects fields, normalizes strings (paths, user folders), finds frequent field combinations with FP-Growth and offers the analyst the top three; it is deterministic and deployable anywhere, but cannot work without accumulated context (e.g., a rule's first trigger) and fails on atypical normalization. The LLM variant keeps algorithmic field selection, while the model generates three filters with an explanation; its drawbacks are no syntax validation and all tasks in one prompt. The multi-agent scheme (Selector, Generator, Validator, Commentator) can validate and fix filters but is slower and needs model access. On approval rate (the analyst picks at least one of three filters) and false-positive reduction, both LLM schemes are nearly equal and clearly better than the algorithm, so the simpler and faster single LLM was chosen.",
    "key_findings": [
      "A SOC event has about 400 fields on average, but four are often enough for a filter; field selection is reliably handled by a simple algorithm and was not handed to the model.",
      "The algorithmic generator (FP-Growth plus ranking) produces a filter the analyst accepts in about two-thirds of cases, but does not work without accumulated context.",
      "A single LLM and a four-agent chain performed almost identically; the agent scheme makes more model calls and is slower, so it was deemed excessive at this stage.",
      "In the article's examples, one of the three suggested filters was usually too broad; the final choice stays with the analyst.",
      "After deploying the LLM generator, false positives fell by 99%, filters per day rose by 28%, and alert-handling efficiency by 17%."
    ],
    "stats": [
      {
        "value": "-99%",
        "label": "false positives after deploying the LLM filter generator"
      },
      {
        "value": "+28%",
        "label": "filters generated per day"
      },
      {
        "value": "+17%",
        "label": "analyst alert-handling efficiency"
      },
      {
        "value": "~400",
        "label": "fields in an average event"
      }
    ],
    "recommendations": [
      "Automate false-positive filter creation while leaving the analyst a choice among several options and an explanation of the filter logic.",
      "Exclude fields used by the detection rule itself so the filter does not disable the whole rule.",
      "If a model is available, start with a single LLM covering several stages; in isolated environments use a deterministic algorithmic generator.",
      "Evaluate filters by the share of options analysts accept and by the reduction in false positives before and after deployment."
    ],
    "why_it_matters": "A rare practical report on LLM use in a SOC with production metrics: it shows where the model actually beats the algorithm, and that a complex agent architecture is not always justified.",
    "source_note": "Securelist article (author Artemy Obukhov, Kaspersky) dated 30 October 2026, read in full. The comparison of the three approaches is given only as a chart without numbers; the headline figures (-99%, +28%, +17%) are given without the sample, period or baseline and are the vendor's own data."
  }
});
