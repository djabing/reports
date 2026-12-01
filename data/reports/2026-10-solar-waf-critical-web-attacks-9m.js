RDB.add({
  "id": "2026-10-solar-waf-critical-web-attacks-9m",
  "vendor": "solar",
  "title": "«Солар»: из-за ИИ число высококритичных веб-атак в РФ выросло на 108% в 2026 году",
  "title_ru": "«Солар»: из-за ИИ число высококритичных веб-атак в РФ выросло на 108% в 2026 году",
  "url": "https://rt-solar.ru/events/news/7154/",
  "pdf_url": "",
  "published": "2026-10-27",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "landscape",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "веб-приложения",
    "веб-уязвимости",
    "ИИ в атаках",
    "статистика",
    "эксплуатация уязвимостей"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1595.002",
    "T1190",
    "T1059"
  ],
  "tldr": "По данным Solar WAF, за январь–сентябрь 2026 года на веб-ресурсы российских компаний пришлось 24,7 млн высококритичных атак — вдвое больше (+108%), чем годом ранее. «Солар» связывает рост с ИИ-сканерами уязвимостей: в июле зафиксирован рекорд в 389,4 млн событий сканирования, а пики эксплуатации пришлись на III квартал.",
  "summary": "Аналитика сервиса защиты веб-приложений Solar WAF за девять месяцев 2026 года: 24,7 млн высококритичных атак против 12,1 млн годом ранее. В июле Solar WAF зарегистрировал рекордные 389,4 млн событий, связанных со сканированием (+53% к июлю 2025 года), после чего в III квартале злоумышленники начали эксплуатировать найденные уязвимости. SQL-инъекции выросли на 79% — с 2,1 до 3,8 млн, причём в июле их было 1,18 млн против 217 тыс. годом ранее (+444%). DNS Rebinding — рост на 37%, с 4,1 до 5,7 млн, а в июле — в 15 раз (1,83 млн против 120 тыс.). Попытки удалённого выполнения кода (RCE) выросли на 31% — со 144 до 189 тыс., в сентябре — примерно вчетверо (40,8 тыс. против 9,9 тыс.). Руководитель направления WAF Алексей Пашков считает, что ИИ упрощает сканирование и привлекает менее квалифицированных атакующих.",
  "key_findings": [
    "Высококритичных веб-атак за 9 месяцев 2026 года — 24,7 млн, на 108% больше, чем годом ранее.",
    "Рекорд сканирования в июле 2026 года — 389,4 млн событий (+53%) — предшествовал волне эксплуатации в III квартале.",
    "SQL-инъекций в июле стало в 5,4 раза больше, чем годом ранее (1,18 млн против 217 тыс.).",
    "Атаки DNS Rebinding в июле выросли более чем в 15 раз.",
    "Попыток RCE в сентябре было примерно в 4 раза больше, чем годом ранее."
  ],
  "stats": [
    {
      "value": "24,7 млн",
      "label": "высококритичных веб-атак за январь–сентябрь 2026 (+108%)"
    },
    {
      "value": "389,4 млн",
      "label": "событий сканирования в июле 2026"
    },
    {
      "value": "3,8 млн",
      "label": "SQL-инъекций за 9 месяцев (+79%)"
    },
    {
      "value": "189 тыс.",
      "label": "попыток RCE (+31%)"
    }
  ],
  "recommendations": [
    "Защищать публичные веб-приложения WAF и своевременно закрывать найденные уязвимости — между сканированием и эксплуатацией проходят недели.",
    "Рассматривать всплески сканирования как ранний сигнал и проверять собственные ресурсы на те же уязвимости.",
    "Использовать параметризованные запросы и валидацию ввода против SQL-инъекций, проверять заголовок Host и защищаться от DNS Rebinding на внутренних сервисах."
  ],
  "why_it_matters": "Данные WAF количественно показывают эффект ИИ-сканеров: массовая разведка в одном месяце превращается в волну эксплуатации в следующем квартале.",
  "source_note": "Выжимка по пресс-релизу ГК «Солар» от 27.10.2026 с аналитикой Solar WAF за январь–сентябрь 2026 года; разбивки по отраслям нет. Связь роста с ИИ — оценка компании; рекомендации сформулированы по выводам релиза.",
  "en": {
    "title": "Solar: AI drove a 108% rise in high-severity web attacks in Russia in 2026",
    "tldr": "According to Solar WAF, Russian companies' web resources faced 24.7 million high-severity attacks in January-September 2026, double (+108%) the figure a year earlier. Solar links the growth to AI vulnerability scanners: a record 389.4 million scanning events were recorded in July, and exploitation peaked in Q3.",
    "summary": "Analytics from the Solar WAF web application protection service for nine months of 2026: 24.7 million high-severity attacks versus 12.1 million a year earlier. In July Solar WAF registered a record 389.4 million scanning-related events (+53% on July 2025), after which attackers began exploiting the vulnerabilities they had found in Q3. SQL injections rose 79% from 2.1 to 3.8 million, with 1.18 million in July versus 217,000 a year earlier (+444%). DNS rebinding rose 37% from 4.1 to 5.7 million, and in July grew more than 15-fold (1.83 million vs 120,000). Remote code execution attempts rose 31% from 144,000 to 189,000, and roughly quadrupled in September (40,800 vs 9,900). Alexey Pashkov, head of WAF, says AI makes scanning easier and draws in less-skilled attackers.",
    "key_findings": [
      "24.7 million high-severity web attacks over 9 months of 2026, 108% more than a year earlier.",
      "A scanning record in July 2026, 389.4 million events (+53%), preceded a wave of exploitation in Q3.",
      "SQL injections in July were 5.4 times higher than a year earlier (1.18 million vs 217,000).",
      "DNS rebinding attacks grew more than 15-fold in July.",
      "RCE attempts in September were about 4 times higher than a year earlier."
    ],
    "stats": [
      {
        "value": "24.7M",
        "label": "high-severity web attacks in Jan-Sep 2026 (+108%)"
      },
      {
        "value": "389.4M",
        "label": "scanning events in July 2026"
      },
      {
        "value": "3.8M",
        "label": "SQL injections over 9 months (+79%)"
      },
      {
        "value": "189K",
        "label": "RCE attempts (+31%)"
      }
    ],
    "recommendations": [
      "Protect public web applications with a WAF and close discovered vulnerabilities promptly, since weeks pass between scanning and exploitation.",
      "Treat scanning spikes as an early signal and check your own resources for the same vulnerabilities.",
      "Use parameterised queries and input validation against SQL injection, validate the Host header and protect internal services against DNS rebinding."
    ],
    "why_it_matters": "The WAF data quantify the effect of AI scanners: mass reconnaissance in one month turns into a wave of exploitation in the following quarter.",
    "source_note": "Summary based on the Solar press release of 27 Oct 2026 with Solar WAF analytics for January-September 2026; there is no sector breakdown. The link to AI is the company's assessment; recommendations are derived from the release's findings."
  }
});
