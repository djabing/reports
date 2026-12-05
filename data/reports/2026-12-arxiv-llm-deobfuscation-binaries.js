RDB.add({
  "id": "2026-12-arxiv-llm-deobfuscation-binaries",
  "vendor": "arxiv",
  "title": "From Binary to Source Code: Measuring LLMs Reverse Engineering Capabilities on Obfuscated Binaries",
  "title_ru": "GPT 5.5 с Ghidra и Binary Ninja через MCP восстанавливает исходный код обфусцированных бинарников в 91,7% случаев; заметно защищает только виртуализация",
  "url": "https://arxiv.org/abs/2612.05213",
  "pdf_url": "https://arxiv.org/pdf/2612.05213",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "David Schmidt, Patrick Felbauer, Philip König, Sebastian Schrittwieser (University of Vienna; CDL AsTra), Gabriel Gegenhuber (Interdisciplinary Transformation University, IT:U), Sebastian Raubitzek, Georg Goldenits (SBA Research, Австрия)",
  "confidence": "medium-high",
  "tags": [
    "обфускация",
    "реверс-инжиниринг",
    "анализ ВПО",
    "MCP",
    "наступательный ИИ",
    "LLM"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Вендоры ИБ"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1027",
    "T1140"
  ],
  "tldr": "Исследователи из Вены проверили, насколько обфускация нативных программ защищает от реверс-инжиниринга передовой LLM. GPT 5.5 (через Codex) с доступом к Ghidra и Binary Ninja по MCP восстановил функционально эквивалентный исходный код для 91,7% обфусцированных бинарников при максимальном уровне рассуждений — почти как для необфусцированных (92,5%). Заметную защиту даёт только виртуализация и отдельные комбинации преобразований.",
  "summary": "Авторы взяли 40 программ на C с распространёнными алгоритмами и добавили в каждую скрытый «бэкдор» — особое поведение на определённом входе, чтобы отличать полную реконструкцию от воспроизведения только основного алгоритма. Программы обфусцированы 18 вариантами преобразований Tigress (по одному и попарно, всего 12 120 образцов), скомпилированы GCC с -O3 и удалением символов под x86_64. Модель восстанавливала код, вызывая функции декомпиляторов через MCP; результат проверялся компиляцией, тестами (включая тест бэкдора), метриками упрощения и сходства. При среднем уровне рассуждений тесты проходили 85–87,5% необфусцированных и 78,4–79,8% обфусцированных образцов; при максимальном — 92,5% и 91,7% соответственно. Кодирование литералов снижало результат до 63,7% при среднем уровне, но при максимальном он возвращался к 91,2%. Виртуализация (прямая и интерполяционная) при среднем уровне снижала долю успешных реконструкций до 28,8% и 10,1%, при максимальном — лишь до 78,8% и 83,3%. Попарное наслоение преобразований может усиливать защиту (некоторые комбинации дают 0%), но эффект сильно зависит от выбора и порядка: перестановка меняет результат до 36 п.п.; комбинации без виртуализации защищают хуже, чем предсказывает независимое сложение. Ghidra и Binary Ninja дают схожее качество, но настройка с Ghidra требует до 59,7% больше токенов; неудачные попытки на обфусцированных образцах расходуют более чем вдвое больше токенов, чем успешные.",
  "key_findings": [
    "При максимальном уровне рассуждений модель восстанавливает функционально эквивалентный код для 91,7% обфусцированных бинарников против 92,5% без обфускации — большинство преобразований Tigress почти не защищают.",
    "Виртуализация — самая стойкая техника: при среднем уровне рассуждений успех падает до 28,8% и 10,1%, но при максимальном снова растёт до 78,8% и 83,3%.",
    "Наслоение преобразований может довести успех до 0%, однако порядок применения меняет результат до 36 п.п., а пары без виртуализации защищают хуже ожидаемого.",
    "Главный эффект обфускации теперь — рост стоимости анализа: неудачные попытки на обфусцированном коде потребляют более чем вдвое больше токенов.",
    "Связка LLM + декомпилятор по MCP пригодна для автоматического разбора обфусцированных образцов, что важно и для аналитиков ВПО, и для злоумышленников, взламывающих защиту ПО."
  ],
  "stats": [
    {
      "value": "91,7%",
      "label": "обфусцированных бинарников восстановлено функционально эквивалентно"
    },
    {
      "value": "78,8%",
      "label": "успех даже против виртуализации при максимальном уровне рассуждений"
    },
    {
      "value": "12 120",
      "label": "образцов в наборе (40 программ, 18 вариантов обфускации и пары)"
    },
    {
      "value": "до 36 п.п.",
      "label": "разница в защите от смены порядка двух преобразований"
    }
  ],
  "recommendations": [
    "Разработчикам, полагающимся на обфускацию для защиты логики и лицензий, пересмотреть модель угроз: использовать виртуализацию и проверенные комбинации слоёв и не считать обфускацию самостоятельной мерой защиты секретов.",
    "Аналитикам ВПО и SOC использовать LLM с декомпиляторами через MCP для ускорения разбора обфусцированных образцов, но проверять реконструкцию тестами — модель может воспроизвести алгоритм и пропустить скрытую функциональность.",
    "Учитывать, что злоумышленники получают тот же инструмент для анализа защищённого ПО и патчей; сокращать окно между выпуском исправления и его установкой."
  ],
  "why_it_matters": "Обфускация традиционно повышала стоимость анализа и для защитников (разбор ВПО), и для атакующих (взлом и поиск уязвимостей в закрытом ПО); работа количественно показывает, что передовые LLM в связке с декомпиляторами снимают большую часть этого барьера.",
  "source_note": "Препринт arXiv:2612.05213 (v1 от 03.12.2026), 12 страниц; выжимка по полному тексту PDF. Авторы заявляют публикацию кода, набора данных и артефактов оценки.",
  "limits": "Одна модель (GPT 5.5 через Codex); 40 сравнительно небольших учебных программ, а не реальное ПО или ВПО; один компилятор, флаги и архитектура (GCC -O3 -s, x86_64); только обфускатор Tigress и не более двух слоёв. Программы реализуют распространённые алгоритмы, которые модель могла видеть при обучении. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Researchers in Vienna measured how well obfuscation of native programs resists reverse engineering by a frontier LLM. GPT 5.5 (via Codex) with Ghidra and Binary Ninja access over MCP reconstructed functionally equivalent source code for 91.7% of obfuscated binaries at extra-high reasoning effort, nearly matching unobfuscated ones (92.5%). Only virtualization and selected combinations of transformations offer noticeable protection.",
    "summary": "The authors took 40 C programs implementing common algorithms and added a hidden \"backdoor\" to each (special behaviour on a specific input) to distinguish full reconstruction from reproducing only the main algorithm. Programs were obfuscated with 18 Tigress transformation options, individually and in pairs (12,120 samples in total), and compiled with GCC -O3 and stripped symbols for x86_64. The model reconstructed code by calling decompiler functions over MCP; results were checked by compilation, tests (including the backdoor test), simplification and similarity metrics. At medium reasoning effort, tests passed for 85-87.5% of unobfuscated and 78.4-79.8% of obfuscated samples; at extra-high effort, 92.5% and 91.7% respectively. Literal encoding cut results to 63.7% at medium effort, but extra-high effort restored 91.2%. Virtualization (direct and interpolation-based) reduced success to 28.8% and 10.1% at medium effort, but only to 78.8% and 83.3% at extra-high effort. Pairing transformations can strengthen protection (some combinations reach 0%), but the effect depends heavily on choice and order: reversing the order changes the result by up to 36 points, and pairs without virtualization protect less than independent composition predicts. Ghidra and Binary Ninja give similar quality, but the Ghidra setup needs up to 59.7% more tokens; failed runs on obfuscated samples consume more than twice as many tokens as successful ones.",
    "key_findings": [
      "At extra-high reasoning effort, the model reconstructs functionally equivalent code for 91.7% of obfuscated binaries versus 92.5% without obfuscation; most Tigress transformations offer little protection.",
      "Virtualization is the most resistant technique: success falls to 28.8% and 10.1% at medium effort, but rises again to 78.8% and 83.3% at extra-high effort.",
      "Layering can drive success to 0%, but application order changes the result by up to 36 points, and pairs without virtualization protect less than expected.",
      "Obfuscation's main effect is now higher analysis cost: failed attempts on obfuscated code consume more than twice as many tokens.",
      "An LLM plus decompiler over MCP is usable for automated analysis of obfuscated samples, which matters both to malware analysts and to attackers cracking software protection."
    ],
    "stats": [
      {
        "value": "91.7%",
        "label": "of obfuscated binaries reconstructed functionally equivalent"
      },
      {
        "value": "78.8%",
        "label": "success even against virtualization at extra-high effort"
      },
      {
        "value": "12,120",
        "label": "samples in the dataset (40 programs, 18 obfuscations and pairs)"
      },
      {
        "value": "up to 36 pp",
        "label": "protection difference from swapping the order of two transformations"
      }
    ],
    "recommendations": [
      "Developers relying on obfuscation to protect logic and licensing should revisit their threat model: use virtualization and tested layer combinations, and do not treat obfuscation as a standalone control for secrets.",
      "Malware analysts and SOC teams can use LLMs with decompilers over MCP to speed up analysis of obfuscated samples, but should verify reconstructions with tests, since the model may reproduce the algorithm and miss hidden functionality.",
      "Assume attackers gain the same tool for analysing protected software and patches, and shorten the window between a fix's release and its installation."
    ],
    "why_it_matters": "Obfuscation has traditionally raised analysis cost for defenders (malware analysis) and attackers (cracking and finding flaws in closed software); the study quantifies how far frontier LLMs paired with decompilers remove much of that barrier.",
    "source_note": "arXiv preprint 2612.05213 (v1 of 3 December 2026), 12 pages; summarised from the full PDF text. The authors state that code, dataset and evaluation artefacts are released.",
    "limits": "One model (GPT 5.5 via Codex); 40 relatively small textbook programs rather than real software or malware; a single compiler, flag set and architecture (GCC -O3 -s, x86_64); only the Tigress obfuscator and at most two layers. Programs implement common algorithms the model may have seen in training. The preprint has not been peer reviewed."
  }
});
