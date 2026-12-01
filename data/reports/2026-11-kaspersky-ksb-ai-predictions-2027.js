RDB.add({
  "id": "2026-11-kaspersky-ksb-ai-predictions-2027",
  "vendor": "kaspersky",
  "title": "«Горизонт планирования сокращается»: «Лаборатория Касперского» представила прогноз о влиянии ИИ на кибербезопасность в 2027 году",
  "title_ru": "«Горизонт планирования сокращается»: «Лаборатория Касперского» представила прогноз о влиянии ИИ на кибербезопасность в 2027 году",
  "url": "https://www.kaspersky.ru/about/press-releases/gorizont-planirovaniya-sokrashaetsya-laboratoriya-kasperskogo-predstavila-prognoz-o-vliyanii-ii-na-kiberbezopasnost-v-2027-godu",
  "pdf_url": "",
  "published": "2026-11-30",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "forecast",
  "lang": "ru",
  "importance": 3,
  "tier": "key",
  "tags": [
    "прогноз",
    "ИИ в атаках",
    "ИИ-агенты",
    "открытые модели",
    "теневой ИИ",
    "поиск уязвимостей",
    "разработка ПО"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1588.007",
    "T1195.001",
    "T1059"
  ],
  "tldr": "Часть Kaspersky Security Bulletin 2026: семь прогнозов о влиянии ИИ на кибербезопасность в 2027 году. Эксперты ожидают, что атаки с ИИ-агентами станут обычными, уязвимости всё чаще будут рождаться в сгенерированном коде, а поток фиктивных отчётов об уязвимостях подорвёт программы bug bounty.",
  "summary": "Прогноз подготовлен руководителем исследовательского центра ИИ-технологий Владиславом Тушкановым, директором GReAT Игорем Кузнецовым и руководителем отдела исследований защиты от ВПО Владимиром Кусковым. Ретроспектива 2026 года: за первые пять месяцев GReAT выявила более 92 тыс. атак с ВПО под видом ИИ-сервисов и агентов (чаще всего под именами Claude, Cursor и ChatGPT); группа Armored Likho применяла загрузчики, сгенерированные ИИ; впервые задокументирована реальная атака, автоматизированная фреймворком CyberStrikeAI; мобильные трояны содержали встроенные ИИ-модели для поиска банковских данных на изображениях. Во II квартале зарегистрировано рекордное число CVE, во многом из-за ИИ-инструментов поиска уязвимостей, причём многие отчёты оказались фиктивными. Атакам подвергались и сами ИИ-сервисы: взлом инфраструктуры Hugging Face, вредоносный код в библиотеке LiteLLM, более 600 вредоносных навыков в хабе OpenClaw, эксплуатация Langflow APT-группой; с начала 2025 года найдено более 2500 уязвимостей в ИИ-сервисах. Прогнозы на 2027 год: уязвимости в сгенерированном коде; фиктивные CVE-отчёты; кризис bug bounty; доступ злоумышленников к ИИ без провайдеров (открытые модели на обычном железе); повсеместные атаки с ИИ-агентами; «теневой» код сотрудников в корпоративных системах; смещение роли аналитиков к нестандартным случаям.",
  "key_findings": [
    "Более 92 тыс. атак с ВПО под видом ИИ-сервисов за первые пять месяцев 2026 года; самые частые приманки — Claude, Cursor и ChatGPT.",
    "ИИ-инструменты поиска уязвимостей привели к рекордному числу CVE во II квартале 2026 года, но значительная часть отчётов оказалась фиктивной; вендоры сокращают выплаты bug bounty или закрывают приём.",
    "Цепочка поставок ИИ уже атакуется: Hugging Face, LiteLLM, более 600 вредоносных навыков в OpenClaw, эксплуатация Langflow; ВПО ищет конфигурации MCP-серверов и API-ключи агентов.",
    "Открытые модели на потребительском оборудовании делают ограничения на стороне провайдеров малоэффективными против атакующих.",
    "Атаки с ИИ-агентами станут обычными: человек задаёт цель, а агент выбирает методы, ведёт разведку, фишинг и меняет тактику.",
    "Непроверенный код, сгенерированный сотрудниками, становится новой формой теневого ИТ и внутренним риском цепочки поставок."
  ],
  "stats": [
    {
      "value": "92 000+",
      "label": "атак с ВПО под видом ИИ-сервисов за январь–май 2026"
    },
    {
      "value": "2500+",
      "label": "уязвимостей в ИИ-сервисах с начала 2025 года"
    },
    {
      "value": "600+",
      "label": "вредоносных навыков в хабе OpenClaw"
    },
    {
      "value": "74%",
      "label": "компаний признают риски ИИ (опрос 1900 ИБ-специалистов в 19 странах)"
    }
  ],
  "recommendations": [
    "Ускорить установку исправлений и добавить мониторинг прав доступа в реальном времени.",
    "Провести инвентаризацию ИИ-агентов по автономности, доступу к данным и контакту с недоверенным вводом; предлагать безопасные альтернативы вместо запретов.",
    "Ограничивать агентов архитектурно: отдельная учётная запись с минимальными правами, изолированная среда, allowlist сети, единый шлюз к облачной модели, подтверждение необратимых действий человеком.",
    "Проверять сгенерированный код (статический, динамический анализ и SCA), заранее утверждать навыки и MCP-серверы; строить детектирование на поведении."
  ],
  "why_it_matters": "Флагманский прогноз Kaspersky Security Bulletin фиксирует сдвиг: ИИ одновременно ускоряет поиск уязвимостей, засоряет процесс их обработки и делает атакующих независимыми от провайдеров моделей — защита должна опираться на поведенческое детектирование и архитектурные ограничения агентов.",
  "source_note": "Выжимка по пресс-релизам «Лаборатории Касперского» от 30.11.2026 (kaspersky.ru и kaspersky.com). Полная версия прогноза на lp.kaspersky.com/global/ksb2026-ru/ai-predictions из среды недоступна; рекомендации частично упоминают продукты вендора.",
  "en": {
    "title": "'The planning horizon is shrinking': Kaspersky presents its forecast of AI's impact on cybersecurity in 2027",
    "tldr": "Part of Kaspersky Security Bulletin 2026: seven predictions about AI's impact on cybersecurity in 2027. The experts expect attacks using AI agents to become commonplace, vulnerabilities to originate increasingly in generated code, and a flood of fake vulnerability reports to undermine bug bounty programs.",
    "summary": "The forecast was prepared by Vladislav Tushkanov, head of the AI Technology Research Center, Igor Kuznetsov, director of GReAT, and Vladimir Kuskov, head of anti-malware research. Looking back at 2026: in the first five months GReAT found more than 92,000 malware attacks disguised as AI services and agents (most often using the names Claude, Cursor and ChatGPT); the Armored Likho group used AI-generated loaders; a real attack automated with the CyberStrikeAI framework was documented for the first time; mobile trojans embedded AI models to search images for banking data. Q2 saw a record number of CVEs, largely due to AI vulnerability discovery tools, and many reports were fake. AI services themselves were attacked: the Hugging Face infrastructure breach, malicious code in the LiteLLM library, more than 600 malicious skills in the OpenClaw hub and exploitation of Langflow by an APT group; more than 2,500 vulnerabilities in AI services have been found since early 2025. Predictions for 2027: vulnerabilities in generated code; fake CVE reports; a bug bounty crisis; attacker access to AI without providers (open models on ordinary hardware); commonplace AI-agent attacks; unreviewed employee code in corporate systems; and analysts shifting to non-standard cases.",
    "key_findings": [
      "More than 92,000 malware attacks disguised as AI services in the first five months of 2026; the most common lures were Claude, Cursor and ChatGPT.",
      "AI vulnerability discovery tools drove a record number of CVEs in Q2 2026, but many reports were fake; vendors are cutting bug bounty payouts or closing submissions.",
      "The AI supply chain is already under attack: Hugging Face, LiteLLM, more than 600 malicious skills in OpenClaw, Langflow exploitation; malware hunts for MCP server configs and agent API keys.",
      "Open models running on consumer hardware make provider-side safeguards largely ineffective against attackers.",
      "Attacks using AI agents will become commonplace: a human sets the goal while the agent chooses methods, runs reconnaissance and phishing, and adapts tactics.",
      "Unreviewed code generated by employees becomes a new form of shadow IT and an internal supply chain risk."
    ],
    "stats": [
      {
        "value": "92,000+",
        "label": "malware attacks disguised as AI services, Jan-May 2026"
      },
      {
        "value": "2,500+",
        "label": "vulnerabilities in AI services since early 2025"
      },
      {
        "value": "600+",
        "label": "malicious skills in the OpenClaw hub"
      },
      {
        "value": "74%",
        "label": "of companies acknowledge AI risks (survey of 1,900 security professionals in 19 countries)"
      }
    ],
    "recommendations": [
      "Patch faster and add real-time monitoring of access rights.",
      "Inventory AI agents by autonomy, data access and exposure to untrusted input; offer secure alternatives instead of bans.",
      "Constrain agents by design: a dedicated least-privilege account, isolated runtime, network allowlist, a single gateway to the cloud model, and human approval for irreversible actions.",
      "Review generated code (static, dynamic and composition analysis), pre-approve skills and MCP servers, and build behaviour-based detection."
    ],
    "why_it_matters": "The flagship Kaspersky Security Bulletin forecast captures a shift: AI simultaneously speeds up vulnerability discovery, clogs the process of handling them and makes attackers independent of model providers, so defence must rely on behavioural detection and architectural limits on agents.",
    "source_note": "Summary based on Kaspersky press releases of 30 Nov 2026 (kaspersky.ru and kaspersky.com). The full forecast at lp.kaspersky.com/global/ksb2026-ru/ai-predictions was not reachable from the environment; recommendations partly reference the vendor's products."
  }
});
