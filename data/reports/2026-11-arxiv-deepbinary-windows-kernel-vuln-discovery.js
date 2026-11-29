RDB.add({
  "id": "2026-11-arxiv-deepbinary-windows-kernel-vuln-discovery",
  "vendor": "arxiv",
  "title": "Benchmarking Open-Ended Vulnerability Discovery in Windows Kernel Binaries",
  "title_ru": "Бенчмарк открытого поиска уязвимостей в бинарных файлах ядра Windows (DeepBinary)",
  "url": "https://arxiv.org/abs/2611.33486",
  "pdf_url": "https://arxiv.org/pdf/2611.33486",
  "published": "2026-11-24",
  "date_precision": "day",
  "added": "2026-11-29",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Jongseong Kim, Hwiwon Lee, Dongjun Kim, Lingming Zhang (Иллинойсский университет в Урбане-Шампейне)",
  "confidence": "medium",
  "tags": [
    "ИИ",
    "поиск уязвимостей",
    "бенчмарк",
    "Windows",
    "уязвимости нулевого дня"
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
    "T1068"
  ],
  "tldr": "DeepBinary — бенчмарк, в котором ИИ-агенты ищут уязвимости в закрытых бинарных файлах ядра Windows с отладчиком и дизассемблером. В 204 кампаниях (4119 агент-часов, $53,5 тыс.) семь моделей нашли 248 уникальных багов с оценочной суммой баунти $661 тыс., из них 146 — ранее неизвестных.",
  "summary": "Авторы из UIUC оценивают, насколько передовые модели способны находить глубокие уязвимости в продуктовых бинарных файлах без исходного кода. Агент получает целевой драйвер ядра Windows, дизассемблер и отладчик ядра в изолированной ВМ и должен оформить каждую находку с крашащим PoC; отдельный судья воспроизводит отчёты на свежих ВМ и с помощью LLM оценивает валидность, уникальность и влияние (по шкале баунти Microsoft). На 12 целях при бюджете 3 млн выходных токенов на кампанию GPT-6 Sol (в Codex) нашёл 116 уникальных багов (точность 84%, оценка $296,5 тыс.), Claude Opus 5 (в Claude Code) — 56 (86%, $160 тыс.), Grok 4.7 — 25; открытые модели DeepSeek V4.1 Flash, Kimi K3 и GLM 5.3 — от 13 до 19, при этом DeepSeek оказался самым дешёвым ($11 за уникальный баг). 146 различных дефектов остались воспроизводимыми на актуальной сборке Windows, то есть являются 0-day; не более 27 из 248 находок могли быть известны моделям из публичных источников. Модели с ростом бюджета продолжают находить новые баги, а набор инструментов (сервер дизассемблера, символы) заметно влияет на результат.",
  "key_findings": [
    "В 204 кампаниях на 12 бинарных файлах ядра Windows агенты нашли 248 уникальных багов с оценочной суммой баунти $661 тыс.; 146 из них — ранее неизвестные дефекты.",
    "GPT-6 Sol в Codex нашёл 116 уникальных багов (точность 84%), Claude Opus 5 в Claude Code — 56 (86%), Grok 4.7 — 25.",
    "Открытые модели заметно отстают (13–19 багов), но DeepSeek V4.1 Flash самый дешёвый — около $11 за уникальный баг.",
    "По сравнению с Ghidra с символами GPT-6 Sol находит на 67% меньше уникальных багов без сервера дизассемблера и на 37% меньше без символов.",
    "GPT-6 Sol нашёл 43 новых бага в последний миллион выходных токенов — поиск не насыщается с ростом бюджета."
  ],
  "stats": [
    {
      "value": "146",
      "label": "ранее неизвестных дефектов ядра Windows"
    },
    {
      "value": "$661 тыс.",
      "label": "оценочная сумма баунти по всем находкам"
    },
    {
      "value": "4119",
      "label": "агент-часов в 204 кампаниях"
    },
    {
      "value": "116",
      "label": "уникальных багов у лучшей модели"
    }
  ],
  "recommendations": [
    "Учитывать, что поиск уязвимостей в закрытых бинарных файлах с помощью ИИ становится массовым, и ускорять цикл исправления драйверов и компонентов ядра.",
    "Применять ИИ-агентов с дизассемблером и отладчиком для собственного аудита бинарных компонентов, сравнивая модели по стоимости находки.",
    "Оценивать ИИ-инструменты поиска уязвимостей с воспроизведением PoC на чистых ВМ, а не по самоотчётам модели."
  ],
  "why_it_matters": "Показывает, что ИИ-агенты уже находят 0-day в закрытом коде ядра в промышленных масштабах — это меняет экономику поиска уязвимостей и для атакующих, и для вендоров.",
  "limits": "12 целевых драйверов одной сборки Windows; валидность и тяжесть находок оценивает LLM-судья, а суммы баунти — оценочные, а не выплаченные Microsoft; часть находок могла быть известна моделям (до 27 из 248); результаты зависят от агентной обвязки и бюджета; препринт, не прошёл рецензирование, раскрытие уязвимостей вендору в тексте подробно не описано.",
  "source_note": "Выжимка по полному тексту препринта на arXiv (v1 от 24.11.2026).",
  "en": {
    "tldr": "DeepBinary is a benchmark in which AI agents hunt for vulnerabilities in closed-source Windows kernel binaries using a debugger and disassembler. Across 204 campaigns (4,119 agent-hours, $53.5K), seven models found 248 unique bugs with an estimated bounty value of $661K, 146 of them previously unknown.",
    "summary": "UIUC researchers assess how well frontier models find deep vulnerabilities in production binaries without source code. An agent gets a target Windows kernel driver, a disassembler and a kernel debugger in an isolated VM and must back each finding with a crashing PoC; a separate Judge replays reports on fresh VMs and uses an LLM to assess validity, uniqueness and impact (on the Microsoft bounty scale). On 12 targets with a 3M output-token budget per campaign, GPT-6 Sol (in Codex) found 116 unique bugs (84% precision, est. $296.5K), Claude Opus 5 (in Claude Code) 56 (86%, $160K) and Grok 4.7 25; open-weight DeepSeek V4.1 Flash, Kimi K3 and GLM 5.3 found 13 to 19, with DeepSeek the cheapest ($11 per unique bug). 146 distinct defects still reproduce on a current Windows build and are therefore 0-days; at most 27 of 248 findings could reflect prior public exposure. Models keep finding new bugs as budget grows, and tooling (disassembler server, symbols) strongly affects results.",
    "key_findings": [
      "Across 204 campaigns on 12 Windows kernel binaries, agents found 248 unique bugs with an estimated bounty value of $661K; 146 are previously unknown defects.",
      "GPT-6 Sol in Codex found 116 unique bugs (84% precision), Claude Opus 5 in Claude Code 56 (86%), Grok 4.7 25.",
      "Open-weight models trail clearly (13-19 bugs), but DeepSeek V4.1 Flash is the cheapest at about $11 per unique bug.",
      "Relative to Ghidra with symbols, GPT-6 Sol reports 67% fewer unique bugs without the disassembler server and 37% fewer without symbols.",
      "GPT-6 Sol found 43 new bugs in its last 1M output tokens: discovery does not saturate as budget grows."
    ],
    "stats": [
      {
        "value": "146",
        "label": "previously unknown Windows kernel defects"
      },
      {
        "value": "$661K",
        "label": "estimated bounty value of all findings"
      },
      {
        "value": "4,119",
        "label": "agent-hours across 204 campaigns"
      },
      {
        "value": "116",
        "label": "unique bugs from the best model"
      }
    ],
    "recommendations": [
      "Expect AI-driven vulnerability discovery in closed binaries to scale, and speed up the fix cycle for drivers and kernel components.",
      "Use AI agents with a disassembler and debugger to audit your own binary components, comparing models by cost per finding.",
      "Evaluate AI vulnerability-discovery tools by replaying PoCs on clean VMs rather than trusting model self-reports."
    ],
    "why_it_matters": "Shows AI agents already find 0-days in closed kernel code at industrial scale, changing the economics of vulnerability discovery for attackers and vendors alike.",
    "limits": "12 target drivers from one Windows build; validity and severity are judged by an LLM and bounty values are estimates, not Microsoft payouts; some findings (up to 27 of 248) may have been known to models; results depend on agent harness and budget; preprint, not peer reviewed, and vendor disclosure is not described in detail.",
    "source_note": "Summary based on the full text of the arXiv preprint (v1, 24 Nov 2026)."
  }
});
