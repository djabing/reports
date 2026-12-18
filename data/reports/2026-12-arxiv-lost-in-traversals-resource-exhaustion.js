RDB.add({
  "id": "2026-12-arxiv-lost-in-traversals-resource-exhaustion",
  "vendor": "arxiv",
  "title": "Lost in Traversals: Uncontrolled Resource Consumption in the Wild",
  "title_ru": "DoS через маленькие входные файлы: из 240 библиотек-парсеров в семи экосистемах 123 падают или зависают на вложенности, ссылках и заявленной длине — 210 случаев исчерпания ресурсов",
  "url": "https://arxiv.org/abs/2612.25497",
  "pdf_url": "https://arxiv.org/pdf/2612.25497",
  "published": "2026-12-15",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Shawn Rasheed, Jens Dietrich (Victoria University of Wellington, Новая Зеландия); Elliott Wen, Chenye Ni (University of Auckland, Новая Зеландия)",
  "confidence": "medium-high",
  "tags": [
    "отказ в обслуживании",
    "парсеры",
    "цепочка поставок ПО",
    "открытый код",
    "поиск уязвимостей",
    "статический анализ"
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
  "tldr": "Авторы проверили 240 библиотек загрузки структурированных данных (24 группы форматов: YAML, JSON, XML, MessagePack, PDF и др.) в Java, Python, JavaScript, Go, .NET, Rust и PHP. Из 620 попыток с параметризованными входами получено 210 случаев исчерпания ресурсов в 123 библиотеках: 113 переполнений стека, 25 взрывов времени и 72 исчерпания памяти. Из 19 переданных мейнтейнерам случаев 10 признаны дефектами, 4 — уязвимостями.",
  "summary": "Небольшой структурированный вход может исчерпать ресурсы приложения: глубокая вложенность съедает стек, общие ссылки (алиасы YAML, подстановки HOCON) вызывают экспоненциальную работу, а заявленная в заголовке длина — огромное выделение памяти. Библиотеки часто перекладывают ответственность на клиентов, требуя «доверенный вход», хотя клиент не может оценить стоимость загрузки, не выполнив её. Методика сочетает статический анализ по модели Topology–Traversal–Trigger, построение полезных нагрузок с помощью LLM, перенос между экосистемами, ограниченное по ресурсам исполнение и ручную проверку; используются четыре формы входа — глубина, ширина, алиасинг и заявленная длина. Пример: в npm-пакете yaml 2.9.0 защита maxAliasCount останавливает обычную «бомбу алиасов», но ключи слияния YAML 1.1 обходят её, и время растёт вдвое с каждым уровнем. В pyhocon вход растёт с 562 до 657 байт, а время обработки — с 0,22 до 33,65 с. Нагрузки затронули 23 из 24 групп форматов; ещё 170 запусков закончились штатной ошибкой валидации — авторы отмечают, что часть библиотек отказывает только после дорогой обработки. Из 19 случаев, переданных в 14 проектов, ответ пришёл по 13; 4 признаны уязвимостями, ещё 4 — ошибками, 4 оспорены, 6 остались без ответа.",
  "key_findings": [
    "210 случаев исчерпания ресурсов в 123 из 240 библиотек-загрузчиков и в 23 из 24 групп форматов.",
    "Типы отказов: 113 переполнений стека, 72 исчерпания памяти, 25 взрывов времени обработки.",
    "Защиты часто покрывают одну форму входа или один путь: например, лимит алиасов в npm yaml обходится через ключи слияния YAML 1.1.",
    "Некоторые библиотеки отклоняют вредный вход лишь после дорогой обработки, а перевод ошибки рантайма в библиотечную не ограничивает затраты.",
    "Из 19 переданных случаев 10 приняты как дефекты, 4 — как уязвимости; 6 остались без ответа, ряд мейнтейнеров оспорил значимость для безопасности."
  ],
  "stats": [
    {
      "value": "210",
      "label": "случаев исчерпания ресурсов из 620 попыток"
    },
    {
      "value": "123 из 240",
      "label": "библиотек с подтверждённым исчерпанием"
    },
    {
      "value": "7",
      "label": "экосистем (Java, Python, JS, Go, .NET, Rust, PHP)"
    },
    {
      "value": "4",
      "label": "случая признаны уязвимостями мейнтейнерами"
    }
  ],
  "recommendations": [
    "Не передавать недоверенные данные в парсеры без явных лимитов глубины, числа элементов, расширения ссылок и объёма выделяемой памяти; проверять, что лимиты включены по умолчанию.",
    "Изолировать разбор недоверенных файлов (отдельный процесс, ограничения памяти и времени), а не полагаться на исключения рантайма вроде StackOverflowError.",
    "Тестировать загрузчики на четыре формы вредного входа — глубину, ширину, алиасинг и заявленную длину — и учитывать, что отказ после дорогой работы тоже вектор DoS."
  ],
  "why_it_matters": "Парсеры YAML, JSON, XML и бинарных форматов есть почти в каждом сервисе; работа показывает, что DoS-риски через маленькие входы массово остаются в распространённых библиотеках, а ответственность за их ограничение размыта между библиотекой и приложением.",
  "source_note": "Препринт arXiv:2612.25497 (v1 от 15.12.2026), 14 страниц; выжимка по полному тексту HTML-версии, цифры сверены с разделами 5–6.",
  "limits": "Выборка библиотек отобрана, а не случайна, поэтому цифры не оценивают распространённость в экосистемах. Один прогон на экземпляр, пороги зависят от хоста и рантайма; классификацию каждого случая проверял один автор. Вклад LLM в построение нагрузок не измерялся. Эксплуатируемость в реальных приложениях зависит от достижимости и конфигурации. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "The authors tested 240 structured-data loader libraries (24 format groups including YAML, JSON, XML, MessagePack and PDF) in Java, Python, JavaScript, Go, .NET, Rust and PHP. 620 attempts with parameterised inputs produced 210 resource-exhaustion cases in 123 libraries: 113 stack overflows, 25 time blowups and 72 memory exhaustions. Of 19 cases reported to maintainers, 10 were accepted as defects and 4 as vulnerabilities.",
    "summary": "A small structured input can exhaust an application's resources: deep nesting consumes the stack, shared references (YAML aliases, HOCON substitutions) trigger exponential work, and a declared length in a header causes a huge allocation. Libraries often push responsibility to clients by requiring 'trusted input', although a client cannot assess the cost of loading without incurring it. The method combines Topology–Traversal–Trigger static analysis, LLM-assisted payload construction, porting across ecosystems, bounded execution and human review, using four input shapes: depth, width, aliasing and declared length. For example, in the npm yaml package 2.9.0 the maxAliasCount guard stops an ordinary alias bomb, but YAML 1.1 merge keys bypass it and time doubles with each level. In pyhocon the input grows from 562 to 657 bytes while processing time rises from 0.22 to 33.65 s. Payloads affected 23 of 24 format groups; another 170 runs ended in a regular validation error, and the authors note that some libraries refuse only after expensive processing. Of 19 cases sent to 14 projects, 13 drew a response; 4 were accepted as vulnerabilities, 4 more as bugs, 4 were contested and 6 got no answer.",
    "key_findings": [
      "210 resource-exhaustion cases in 123 of 240 loader libraries and in 23 of 24 format groups.",
      "Failure types: 113 stack overflows, 72 memory exhaustions, 25 processing-time blowups.",
      "Guards often cover one input shape or one path: for example, the alias limit in npm yaml is bypassed via YAML 1.1 merge keys.",
      "Some libraries reject a malicious input only after expensive processing, and translating a runtime error into a library error does not bound the cost.",
      "Of 19 reported cases, 10 were accepted as defects and 4 as vulnerabilities; 6 got no answer and some maintainers disputed the security relevance."
    ],
    "stats": [
      {
        "value": "210",
        "label": "resource-exhaustion cases from 620 attempts"
      },
      {
        "value": "123 of 240",
        "label": "libraries with confirmed exhaustion"
      },
      {
        "value": "7",
        "label": "ecosystems (Java, Python, JS, Go, .NET, Rust, PHP)"
      },
      {
        "value": "4",
        "label": "cases accepted as vulnerabilities by maintainers"
      }
    ],
    "recommendations": [
      "Do not pass untrusted data to parsers without explicit limits on depth, element count, reference expansion and allocation size, and check that the limits are on by default.",
      "Isolate parsing of untrusted files (separate process, memory and time limits) rather than relying on runtime exceptions such as StackOverflowError.",
      "Test loaders against four malicious input shapes (depth, width, aliasing and declared length) and treat refusal after expensive work as a DoS vector too."
    ],
    "why_it_matters": "YAML, JSON, XML and binary-format parsers are in almost every service; the paper shows that DoS risks from small inputs remain widespread in popular libraries, while responsibility for bounding them is blurred between library and application.",
    "source_note": "arXiv preprint 2612.25497 (v1 of 15 December 2026), 14 pages; summarised from the full HTML text, numbers checked against Sections 5–6.",
    "limits": "The library corpus is selected rather than randomly sampled, so counts are not prevalence estimates. One run per instance, thresholds depend on host and runtime, and each classification was reviewed by one author. The LLM's contribution to payload construction was not measured. Exploitability in real applications depends on reachability and configuration. The preprint has not been peer reviewed."
  }
});
