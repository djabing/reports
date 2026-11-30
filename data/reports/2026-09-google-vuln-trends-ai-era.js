RDB.add({
  "id": "2026-09-google-vuln-trends-ai-era",
  "vendor": "google",
  "title": "Vulnerability Discovery and Exploitation Trends in the AI Era",
  "title_ru": "Поиск и эксплуатация уязвимостей в эпоху ИИ: число раскрытий удвоилось, эксплуатация почти удвоилась",
  "url": "https://cloud.google.com/blog/topics/threat-intelligence/vulnerability-discovery-and-exploitation-trends-in-the-ai-era",
  "pdf_url": "",
  "published": "2026-09-30",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "tags": [
    "уязвимости",
    "эксплуатация уязвимостей",
    "уязвимости нулевого дня",
    "поиск уязвимостей",
    "безопасность ИИ",
    "статистика"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "GTIG проанализировала уязвимости, раскрытые с января 2025 по август 2026 г.: ежемесячное число раскрытий выросло с 5045 в январе 2026 г. до 10 740 в августе, эксплуатация в среднем — с 10,5 до 18 уязвимостей в месяц. ИИ-поиск находит относительно больше опасных уязвимостей, а сами ИИ-компоненты стали заметной мишенью: более 1500 CVE за восемь месяцев 2026 г.",
  "summary": "Рост раскрытий частично раздут автоматической выдачей CVE: только описания с «Linux Kernel» дали около 5000 CVE за январь–август 2026 г. без единой эксплуатируемой уязвимости нулевого дня. Уязвимости высокого риска по шкале GTIG выросли со 131 в январе до 350 в августе 2026 г. (+167%), но это лишь 3% всех раскрытий; всплески дали массовые публикации по прошивкам TOTOLINK (75 уязвимостей) и квартальные обновления Oracle вместе с драйверами Linux (128 в августе, почти 37%). За январь–август 2026 г. эксплуатировались 141 уязвимость — больше, чем за весь 2025 г. (127), но это лишь 0,23% раскрытых (≈1 из 431). Уязвимости нулевого дня — в среднем 11 в месяц против 8 в 2025 г., в августе скачок до 22; они составляют 62% эксплуатируемых. Основной рост, по оценке GTIG, — за счёт быстрой вепонизации n-day, возможно с помощью LLM; эксплуатация уязвимостей высокого риска выросла с 28 до 75. Пограничные устройства — 14% эксплуатируемых, более 65% из них высокого/критического риска. Среди найденных ИИ уязвимостей 58% среднего риска (против 28%) и 39% низкого (против 69%), 50% ведут к RCE (против 26%). Пример — CVE-2026-1731 в BeyondTrust, найденная Hacktron AI: через четыре дня после раскрытия её эксплуатировал первый кластер, за неделю — ещё пять. Из 2076 CVE в ИИ-стеке половина приходится на фреймворки оркестрации агентов (+347% в 2026 г.); эксплуатировались, в частности, CVE-2026-42271 (LiteLLM), CVE-2026-5027 и CVE-2025-3248 (Langflow).",
  "key_findings": [
    "Объём раскрытий удвоился, но доля эксплуатируемых уязвимостей ничтожна (0,23%) — нужен приоритет по данным разведки, а не массовый патчинг.",
    "Рост эксплуатации идёт прежде всего за счёт n-day и уязвимостей высокого риска, а не всплеска уязвимостей нулевого дня.",
    "Найденные ИИ уязвимости вдвое чаще ведут к удалённому выполнению кода (50% против 26%).",
    "Уязвимость, найденная ИИ-агентом (CVE-2026-1731), была взята на вооружение шестью кластерами в течение недели после раскрытия.",
    "Фреймворки оркестрации агентов дают половину CVE в ИИ-стеке, а 24% уязвимостей серверов инференса связаны с неаутентифицированными API или SSRF.",
    "Публичные данные недооценивают вклад ИИ: нет единой метки в CVE, а облачные провайдеры часто исправляют найденное без CVE."
  ],
  "stats": [
    {
      "value": "5045 → 10 740",
      "label": "раскрытых уязвимостей в месяц, январь → август 2026 г."
    },
    {
      "value": "141",
      "label": "эксплуатируемая уязвимость за январь–август 2026 г. (127 за весь 2025 г.)"
    },
    {
      "value": "62%",
      "label": "доля уязвимостей нулевого дня среди эксплуатируемых"
    },
    {
      "value": "2076",
      "label": "CVE в ИИ-стеке за январь 2025 — август 2026 г."
    }
  ],
  "actors": [],
  "malware": [
    "SNOWLIGHT",
    "SPARKRAT"
  ],
  "cves": [
    "CVE-2026-1731",
    "CVE-2026-42271",
    "CVE-2026-5027",
    "CVE-2025-3248"
  ],
  "ttps": [
    {
      "id": "T1190",
      "name": "Exploit Public-Facing Application"
    },
    {
      "id": "T1588.006",
      "name": "Obtain Capabilities: Vulnerabilities"
    },
    {
      "id": "T1587.004",
      "name": "Develop Capabilities: Exploits"
    }
  ],
  "recommendations": [
    "Перейти от неприоритизированного массового патчинга к сортировке по данным разведки об эксплуатации и рейтингам риска, а не только CVSS.",
    "В первую очередь защищать пограничные устройства и неаутентифицированные интерфейсы управления, которые выпадают из поля зрения EDR.",
    "Изолировать и ограничивать агентные нагрузки, не открывать в интернет серверы инференса, шлюзы и конструкторы агентов (LiteLLM, Langflow, Ollama и т. п.).",
    "Использовать автоматизированное, в том числе агентное, исправление уязвимостей, чтобы успевать за скоростью их вепонизации."
  ],
  "why_it_matters": "Это одна из первых количественных оценок того, как ИИ меняет и поток уязвимостей, и их опасность; она показывает, где ограниченные ресурсы на патчинг дадут наибольший эффект.",
  "source_note": "Выжимка по первоисточнику — исследованию Google Threat Intelligence Group от 30.09.2026 по данным GTIG за январь 2025 — август 2026 г. Рейтинги риска — шкала GTIG, а не CVSS; доля найденных ИИ уязвимостей, по признанию авторов, недооценена.",
  "en": {
    "tldr": "GTIG analysed vulnerabilities disclosed from January 2025 to August 2026: monthly disclosures rose from 5,045 in January 2026 to 10,740 in August, and average exploitation from 10.5 to 18 vulnerabilities per month. AI-assisted discovery finds proportionally more dangerous flaws, and AI components themselves have become a notable target with over 1,500 CVEs in eight months of 2026.",
    "summary": "Part of the disclosure growth is inflated by automated CVE assignment: descriptions mentioning 'Linux Kernel' alone produced about 5,000 CVEs in January-August 2026 with zero exploited zero-days. High-Risk vulnerabilities on GTIG's scale grew from 131 in January to 350 in August 2026 (+167%) but are only 3% of all disclosures; spikes came from mass TOTOLINK firmware disclosures (75 flaws) and Oracle's quarterly updates plus Linux drivers (128 in August, nearly 37%). In January-August 2026, 141 vulnerabilities were exploited — more than in all of 2025 (127) — yet only 0.23% of those disclosed (about 1 in 431). Zero-days averaged 11 per month versus 8 in 2025, jumping to 22 in August; they make up 62% of exploited vulnerabilities. GTIG attributes most of the growth to rapid n-day weaponisation, possibly LLM-assisted; exploitation of High-Risk flaws rose from 28 to 75. Edge appliances account for 14% of exploited flaws, over 65% of them High/Critical. Among AI-discovered vulnerabilities 58% are Medium risk (versus 28%) and 39% Low (versus 69%), and 50% lead to RCE (versus 26%). An example is CVE-2026-1731 in BeyondTrust, found by Hacktron AI: one cluster exploited it four days after disclosure and five more within a week. Of 2,076 AI stack CVEs, half are in agent orchestration frameworks (+347% in 2026); exploited examples include CVE-2026-42271 (LiteLLM), CVE-2026-5027 and CVE-2025-3248 (Langflow).",
    "key_findings": [
      "Disclosure volume has doubled, but the exploited share is tiny (0.23%) — intelligence-led prioritisation is needed rather than mass patching.",
      "Exploitation growth is driven mainly by n-days and High-Risk vulnerabilities, not a surge of zero-days.",
      "AI-discovered vulnerabilities lead to remote code execution about twice as often (50% vs 26%).",
      "A vulnerability found by an AI agent (CVE-2026-1731) was weaponised by six clusters within a week of disclosure.",
      "Agent orchestration frameworks account for half of AI stack CVEs, and 24% of inference server flaws stem from unauthenticated APIs or SSRF.",
      "Public data undercounts AI's contribution: CVEs lack a standard AI tag and cloud providers often fix findings without CVEs."
    ],
    "stats": [
      {
        "value": "5,045 -> 10,740",
        "label": "vulnerabilities disclosed per month, January -> August 2026"
      },
      {
        "value": "141",
        "label": "vulnerabilities exploited in January-August 2026 (127 in all of 2025)"
      },
      {
        "value": "62%",
        "label": "share of zero-days among exploited vulnerabilities"
      },
      {
        "value": "2,076",
        "label": "AI stack CVEs, January 2025 - August 2026"
      }
    ],
    "recommendations": [
      "Move from unprioritised mass patching to triage based on exploitation intelligence and risk ratings rather than CVSS alone.",
      "Prioritise edge appliances and unauthenticated management interfaces that fall outside EDR visibility.",
      "Sandbox and restrict agentic workloads, and do not expose inference servers, gateways and agent builders (LiteLLM, Langflow, Ollama, etc.) to the internet.",
      "Use automated, including agentic, remediation to keep pace with the speed of weaponisation."
    ],
    "why_it_matters": "This is one of the first quantitative assessments of how AI changes both the flow of vulnerabilities and their severity, showing where limited patching resources have the greatest effect.",
    "source_note": "Summary based on the primary source — Google Threat Intelligence Group study of 30 Sep 2026 using GTIG data for January 2025 - August 2026. Risk ratings are GTIG's scale, not CVSS; the authors acknowledge that the share of AI-discovered vulnerabilities is undercounted."
  }
});
