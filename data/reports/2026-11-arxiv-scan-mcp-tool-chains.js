RDB.add({
  "id": "2026-11-arxiv-scan-mcp-tool-chains",
  "vendor": "arxiv",
  "title": "Agent Smith in Action: Internet-scale, Automated Security Analysis of MCP Tools",
  "title_ru": "Agent Smith в деле: автоматический анализ безопасности MCP-инструментов в масштабе интернета",
  "url": "https://arxiv.org/abs/2611.36552",
  "pdf_url": "https://arxiv.org/pdf/2611.36552",
  "published": "2026-11-26",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Mingming Zha (Индианский университет в Блумингтоне), Ying Li, Yuan Tian (Калифорнийский университет в Лос-Анджелесе), XiaoFeng Wang (Наньянский технологический университет)",
  "confidence": "medium-high",
  "tags": [
    "MCP",
    "ИИ-агенты",
    "цепочка поставок",
    "уязвимости",
    "безопасность ИИ",
    "поиск уязвимостей"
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
    "T1059",
    "T1190",
    "T1083",
    "T1005"
  ],
  "tldr": "Авторы проанализировали 10 121 MCP-сервер с 90 200 инструментами и показали, что опасны не только отдельные инструменты, но и их цепочки: безобидные по отдельности инструменты в связке обходят ограничения. Фреймворк SCAN-MCP выдал 27 123 находки, из них 31% — цепочки; на выборке из 100 серверов точность подтверждённых в песочнице находок — 82,67%.",
  "summary": "MCP-серверы объединяют независимо написанные инструменты, которые LLM или пользователь сочетают во время работы через файлы, общее состояние, параметры и контекст диалога. Такие неявные межинструментальные зависимости не видны в классических графах вызовов, поэтому правила Semgrep и интерпроцедурные анализаторы их пропускают. SCAN-MCP сочетает LLM-сопоставление инструментов с обработчиками, статические срезы на Tree-sitter, семантический вывод источников и стоков, граф зависимостей между инструментами и детерминированные проверки; LLM предлагает потоки и наброски PoC, а находки на выборке вручную подтверждаются в изолированной песочнице. На корпусе из 10 121 сервера (MCP.so, Pulse, Glama, Smithery; 57% — TypeScript, 44% — Python) получено 27 123 находки, включая 8422 цепочки (31,05%); основные категории — нарушение контроля доступа (9111), внедрение (8669), SSRF (3067). На стратифицированной выборке из 100 серверов подтверждено 105 из 130 одиночных находок и 19 из 20 цепочек (124/150, точность 82,67%, 95% ДИ 76,7–88,7%) — выше, чем у Semgrep (19,15%), AI-InfraGuard (36,65%), mcp-scanner Cisco (0%) и «чистой» LLM (50,79%). Для всех 19 подтверждённых цепочек вызов только последнего инструмента эффект не воспроизвёл — уязвимость возникает именно из композиции. Типичный пример: инструмент записи файлов позволяет создать скрипт, который затем запускает инструмент выполнения команд, обходя запрет на rm.",
  "key_findings": [
    "Корпус: 10 121 MCP-сервер и 90 200 инструментов; SCAN-MCP выдал 27 123 находки, из них 8422 (31,05%) — уязвимые цепочки инструментов.",
    "На выборке из 100 серверов подтверждено 124 из 150 находок (82,67%) против 19–51% у Semgrep, AI-InfraGuard и «чистой» LLM; mcp-scanner дал два ложных срабатывания.",
    "Ни одна из 19 подтверждённых цепочек не воспроизводится вызовом только конечного инструмента — риск создаёт композиция.",
    "Чаще всего встречаются нарушение контроля доступа (включая избыточный доступ к файлам), внедрение команд и SSRF.",
    "Подтверждённые находки переданы разработчикам; одна из них в популярном MCP-сервере для автоматизации браузера была позже исправлена."
  ],
  "stats": [
    {
      "value": "10 121",
      "label": "проанализированный MCP-сервер"
    },
    {
      "value": "31%",
      "label": "находок — цепочки инструментов"
    },
    {
      "value": "82,67%",
      "label": "точность на ручной выборке"
    },
    {
      "value": "0 из 19",
      "label": "цепочек воспроизводятся одним инструментом"
    }
  ],
  "recommendations": [
    "При аудите MCP-серверов проверять сочетания инструментов (запись файла → выполнение, браузер → загрузка), а не только каждый инструмент отдельно.",
    "Ограничивать для агента совместный доступ к инструментам записи и выполнения, изолировать файловую систему и сетевые запросы MCP-серверов.",
    "Не полагаться только на правила статического анализа и LLM-сканеры: проверять находки в песочнице."
  ],
  "why_it_matters": "Крупнейшее на сегодня измерение экосистемы MCP показывает, что безопасность агентских инструментов нельзя оценивать по отдельности: уязвимости рождаются в их композиции, а существующие сканеры этот класс почти не видят.",
  "limits": "Препринт без рецензирования. Анализируются только цепочки внутри одного сервера, межсерверные не охвачены. Цифры по всему корпусу — это выданные находки, а не подтверждённые уязвимости; точность оценена на выборке из 100 серверов, полнота (recall) не измерена. Песочница не воспроизводит часть сценариев без учётных данных и сетевых зависимостей; результаты зависят от используемых облачных моделей (Qwen3-coder, Grok-4-fast, gpt-oss-120b).",
  "source_note": "Выжимка по полному тексту препринта arXiv:2611.36552v1 от 26.11.2026; цифры сверены с PDF.",
  "en": {
    "tldr": "The authors analyzed 10,121 MCP servers with 90,200 tools and showed that risk lies not only in individual tools but in their chains: tools that are benign alone bypass restrictions when combined. The SCAN-MCP framework produced 27,123 findings, 31% of them tool chains; on a 100-server sample, sandbox-confirmed precision was 82.67%.",
    "summary": "MCP servers bundle independently written tools that an LLM or user composes at run time through files, shared state, parameters and conversational context. These implicit cross-tool dependencies are absent from conventional call graphs, so Semgrep rules and interprocedural analyzers miss them. SCAN-MCP combines LLM-assisted tool-handler mapping, Tree-sitter static slicing, semantic source and sink inference, an inter-tool dependency graph and deterministic checks; the LLM proposes flows and PoC sketches, and findings on the sample are manually confirmed in an isolated sandbox. On a corpus of 10,121 servers (MCP.so, Pulse, Glama, Smithery; 57% TypeScript, 44% Python) it produced 27,123 findings, including 8,422 tool chains (31.05%); the main categories are broken access control (9,111), injection (8,669) and SSRF (3,067). On a stratified 100-server sample, 105 of 130 single-tool and 19 of 20 tool-chain reports were confirmed (124/150, 82.67% precision, 95% CI 76.7-88.7%), higher than Semgrep (19.15%), AI-InfraGuard (36.65%), Cisco mcp-scanner (0%) and a pure-LLM baseline (50.79%). For all 19 confirmed chains, calling only the final tool did not reproduce the effect, so the vulnerability arises from composition. A typical example: a file-write tool creates a script that a command-execution tool then runs, bypassing a ban on rm.",
    "key_findings": [
      "Corpus: 10,121 MCP servers and 90,200 tools; SCAN-MCP produced 27,123 findings, 8,422 (31.05%) of them vulnerable tool chains.",
      "On the 100-server sample, 124 of 150 findings were confirmed (82.67%) versus 19-51% for Semgrep, AI-InfraGuard and a pure LLM; mcp-scanner produced two false positives.",
      "None of the 19 confirmed chains is reproduced by calling only the final tool: the risk comes from composition.",
      "The most common categories are broken access control (including over-broad file access), command injection and SSRF.",
      "Confirmed findings were reported to developers; one in a widely used browser-automation MCP server was later patched."
    ],
    "stats": [
      {
        "value": "10,121",
        "label": "MCP servers analyzed"
      },
      {
        "value": "31%",
        "label": "of findings are tool chains"
      },
      {
        "value": "82.67%",
        "label": "precision on the manual sample"
      },
      {
        "value": "0 of 19",
        "label": "chains reproduced by one tool alone"
      }
    ],
    "recommendations": [
      "When auditing MCP servers, check tool combinations (file write then execute, browse then upload), not only each tool in isolation.",
      "Restrict an agent's joint access to write and execute tools and isolate MCP servers' filesystem and network access.",
      "Do not rely only on static rules and LLM scanners: validate findings in a sandbox."
    ],
    "why_it_matters": "The largest measurement of the MCP ecosystem to date shows that agent tool security cannot be judged tool by tool: vulnerabilities emerge from composition, and existing scanners barely see this class.",
    "limits": "Not peer reviewed. Only single-server chains are analyzed; cross-server chains are out of scope. Full-corpus figures are reported findings, not confirmed vulnerabilities; precision is estimated on a 100-server sample and recall is not measured. The sandbox cannot reproduce some scenarios lacking credentials or network dependencies; results depend on hosted models (Qwen3-coder, Grok-4-fast, gpt-oss-120b).",
    "source_note": "Summary based on the full text of arXiv preprint 2611.36552v1 of 26 Nov 2026; figures checked against the PDF."
  }
});
