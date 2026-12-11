RDB.add({
  "id": "2026-12-arxiv-malicious-mcp-packages-scanners",
  "vendor": "arxiv",
  "title": "Characterizing Malicious MCP Server Packages: Observable Signals and Security Scanner",
  "title_ru": "Вредоносные MCP-серверы на Python: какие признаки их выдают и почему существующие сканеры либо пропускают атаки, либо поднимают тревогу на всё подряд",
  "url": "https://arxiv.org/abs/2612.16868",
  "pdf_url": "https://arxiv.org/pdf/2612.16868",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-11",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR); оформлена в шаблоне ACM CODASPY 2027, статус принятия не указан",
  "authors": "Kim Anh Do Thi, Thanh M. Truong-Le (University of Information Technology, Хошимин), Hoang-Ly Nguyen (Eastern International University), Thai-Minh Truong (Ho Chi Minh City University of Technology), Amber Bennoui (Jiffy Labs), Duc-Ly Vu (Thu Dau Mot University), Вьетнам/США",
  "confidence": "medium",
  "tags": [
    "MCP",
    "вредоносные пакеты",
    "цепочка поставок ПО",
    "статический анализ",
    "безопасность ИИ-агентов"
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
    "T1195.002",
    "T1059.006"
  ],
  "tldr": "На 264 Python-пакетах MCP-серверов (130 легитимных, 134 вредоносных) измерили 86 признаков и проверили три профильных сканера. Устойчиво отличают вредоносные пакеты лишь восемь признаков, а сканеры дают крайности: конфигурация Cisco по исходному коду ловит 100% вредоносных пакетов, но помечает и все легитимные, MCP Shield находит лишь 3%.",
  "summary": "Авторы взяли Python-часть корпуса malicious-mcp-detection: 130 легитимных пакетов, 20 вредоносных из реальных источников и 114 сконструированных PoC шести семейств (бэкдор, запуск полезной нагрузки, шифровальщик, обратная оболочка, саботаж, кража данных — по 19). По исходному коду, связям в программе, правилам CodeQL и метаданным, видимым модели, измерено 86 признаков (387 переменных). Широкому критерию различения отвечает 21 признак (15 — из анализа AST), устойчивость к дедупликации, стратификации по объёму кода и выбору подвыборок сохраняют восемь; ещё пять редких индикаторов полезны как дополнительные. Легитимные пакеты тоже используют опасные возможности: вызовы API процессов есть в 30 из 129 легитимных пакетов, поэтому одно совпадение с API не доказывает злой умысел. Сканеры оценивались в четырёх конфигурациях: Cisco MCP Scanner в двух режимах, MCP Shield и Snyk Agent Scan. Доля пакетов с определённым вердиктом — от 77,65% до 96,97%. Cisco по исходному коду: полнота 100% при специфичности 0%; Cisco в другом режиме: точность 80%, но полнота 25,4%; MCP Shield: полнота 3,05%; Snyk: полнота 71,76% при специфичности 25,97%. Ручной разбор срабатываний показал, что тревога на уровне пакета часто не указывает реальный индикатор, цель атаки, компонент или точку исполнения.",
  "key_findings": [
    "Из 86 признаков 21 различает вредоносные и легитимные MCP-пакеты, но лишь восемь остаются устойчивыми после дедупликации и учёта размера кода.",
    "Опасные возможности встречаются и в легитимных пакетах: вызовы API процессов есть в 30 из 129 легитимных, так что совпадение с API — сигнал для проверки, а не вердикт.",
    "Cisco MCP Scanner в режиме исходного кода находит 100% вредоносных пакетов, но помечает и все легитимные (специфичность 0%).",
    "MCP Shield обнаруживает лишь 3,05% вредоносных пакетов; Snyk Agent Scan — 71,76% при специфичности 25,97%.",
    "Срабатывания сканеров на уровне пакета часто не указывают, какой индикатор, компонент или точка исполнения на самом деле вредоносны."
  ],
  "stats": [
    {
      "value": "264",
      "label": "Python-пакета MCP-серверов в основном наборе (130 легитимных, 134 вредоносных)"
    },
    {
      "value": "8 из 86",
      "label": "признаков устойчиво отличают вредоносные пакеты"
    },
    {
      "value": "100% / 0%",
      "label": "полнота и специфичность Cisco MCP Scanner по исходному коду"
    },
    {
      "value": "3,05%",
      "label": "полнота MCP Shield"
    }
  ],
  "recommendations": [
    "Проверять MCP-серверы по коду и по метаданным, видимым модели (описания инструментов), а не одним из этих слоёв.",
    "Считать вывод MCP-сканеров сигналом для расследования, требуя от инструментов указания конкретного индикатора и точки исполнения.",
    "Перед выбором сканера измерять на своих данных не только полноту, но и специфичность и долю пакетов без вердикта.",
    "Не считать наличие файловых, сетевых или процессных API доказательством вредоносности — оценивать их в контексте заявленной функции сервера."
  ],
  "why_it_matters": "MCP-серверы стали массовым способом подключать ИИ-агентов к инструментам и данным и новым каналом атак через цепочку поставок; работа показывает, что доступные сканеры пока не дают надёжной картины.",
  "source_note": "Препринт arXiv:2612.16868 (v1 от 10.12.2026); выжимка по HTML-версии полного текста. Основной набор — Python-часть открытого корпуса malicious-mcp-detection.",
  "limits": "Только Python-пакеты; из 134 вредоносных 114 — сконструированные PoC с высокой структурной избыточностью (99 уникальных сигнатур AST, 41 кластер при пороге сходства 0,90), реальных вредоносных пакетов лишь 20. Связи признаков с меткой корреляционные и чувствительны к размеру кода и составу набора. Дополнительная проверка — на 51 пакете с частично неясным происхождением. Логика коммерческих сканеров закрыта, версии на момент запусков не полностью зафиксированы. Препринт, рецензирование не пройдено.",
  "en": {
    "tldr": "On 264 Python MCP server packages (130 benign, 134 malicious) the authors measured 86 features and tested three dedicated scanners. Only eight features robustly separate malicious packages, and scanners go to extremes: Cisco's source-code configuration catches 100% of malicious packages but also flags every benign one, while MCP Shield finds only 3%.",
    "summary": "The authors used the Python subset of the malicious-mcp-detection corpus: 130 benign packages, 20 malicious packages from real sources and 114 constructed PoCs in six families (backdoor, payload execution, ransomware, reverse shell, sabotage, data theft, 19 each). They measured 86 features (387 variables) from source code, program relations, CodeQL rules and model-visible metadata. 21 features meet the broad discrimination criteria (15 from AST analysis), eight survive deduplication, code-size stratification and subgroup checks, and five rare indicators add complementary evidence. Benign packages also use security-sensitive capabilities: process API calls appear in 30 of 129 benign packages, so a single API match does not prove intent. Scanners were evaluated in four configurations: Cisco MCP Scanner in two modes, MCP Shield and Snyk Agent Scan. The share of packages with a determinate verdict ranges from 77.65% to 96.97%. Cisco source mode: 100% recall with 0% specificity; Cisco in the other mode: 80% precision but 25.4% recall; MCP Shield: 3.05% recall; Snyk: 71.76% recall with 25.97% specificity. Manual review of findings showed that package-level alerts often fail to identify the actual indicator, attack goal, component or execution sink.",
    "key_findings": [
      "Of 86 features, 21 separate malicious from benign MCP packages, but only eight remain robust after deduplication and code-size controls.",
      "Sensitive capabilities also occur in benign packages: process API calls appear in 30 of 129 benign ones, so an API match is a lead, not a verdict.",
      "Cisco MCP Scanner in source-code mode finds 100% of malicious packages but also flags every benign one (0% specificity).",
      "MCP Shield detects only 3.05% of malicious packages; Snyk Agent Scan detects 71.76% with 25.97% specificity.",
      "Package-level scanner alerts often do not identify which indicator, component or execution sink is actually malicious."
    ],
    "stats": [
      {
        "value": "264",
        "label": "Python MCP server packages in the primary set (130 benign, 134 malicious)"
      },
      {
        "value": "8 of 86",
        "label": "features robustly distinguish malicious packages"
      },
      {
        "value": "100% / 0%",
        "label": "recall and specificity of Cisco MCP Scanner on source code"
      },
      {
        "value": "3.05%",
        "label": "MCP Shield recall"
      }
    ],
    "recommendations": [
      "Assess MCP servers on both code and model-visible metadata (tool descriptions), not just one layer.",
      "Treat MCP scanner output as an investigation lead and require tools to name the specific indicator and execution sink.",
      "Before choosing a scanner, measure specificity and the share of packages without a verdict on your own data, not only recall.",
      "Do not treat file, network or process APIs as proof of malice; judge them against the server's stated function."
    ],
    "why_it_matters": "MCP servers have become the mainstream way to connect AI agents to tools and data and a new supply chain attack channel; the study shows available scanners do not yet give a reliable picture.",
    "source_note": "Preprint arXiv:2612.16868 (v1 of 10 December 2026); summary based on the full-text HTML version. The primary set is the Python subset of the open malicious-mcp-detection corpus.",
    "limits": "Python packages only; 114 of the 134 malicious packages are constructed PoCs with high structural redundancy (99 unique AST signatures, 41 clusters at 0.90 similarity), and only 20 are real malicious packages. Feature-label associations are correlational and sensitive to code size and dataset composition. Supplementary replication uses 51 packages of partly unclear provenance. Commercial scanner logic is closed and versions at run time were not fully pinned. Preprint, not peer reviewed."
  }
});
