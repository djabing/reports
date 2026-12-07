RDB.add({
  "id": "2026-10-moodys-kev-patching-ai-credit-risk",
  "vendor": "moodys",
  "title": "Moody's: known exploited vulnerabilities take a median 87 days to patch as AI raises cyber credit risk",
  "title_ru": "Moody's: эксплуатируемые уязвимости закрываются в среднем за 87 дней, а ИИ повышает кредитный риск слабой киберзащиты",
  "url": "https://www.infosecurity-magazine.com/news/exploited-vulnerabilities-three/",
  "pdf_url": "",
  "published": "2026-10-19",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "кредитный риск",
    "управление патчами",
    "уязвимости",
    "наступательный ИИ",
    "поверхность атаки",
    "управление рисками"
  ],
  "sectors": [
    "Все отрасли",
    "Финансы"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Рейтинговое агентство Moody's проанализировало около 9 500 эмитентов с рейтингом: у 60% в сети был хотя бы один внешне наблюдаемый известный эксплуатируемый (KEV) дефект, а медианное время его устранения — 87 дней. Агентство предупреждает, что ИИ ускоряет эксплуатацию и слабая практика обновлений будет всё сильнее влиять на кредитоспособность.",
  "summary": "Отчёт Moody's от 19 октября 2026 года связывает скорость устранения уязвимостей с кредитным риском. Основа — данные Bitsight за февраль 2026 года по уязвимостям, раскрытым за предыдущие два года. Половина известных эксплуатируемых уязвимостей остаётся незакрытой спустя три месяца после раскрытия, а для уязвимостей без признаков эксплуатации медиана ещё выше — 107 дней. Агентство указывает, что ИИ-поиск уязвимостей резко увеличивает поток исправлений (Microsoft три Patch Tuesday подряд ставила рекорды по числу обновлений), а ИИ-агенты уже способны эксплуатировать уязвимости и компрометировать системы за дни. Полностью автономные атаки пока сдерживаются стоимостью вычислений и ограниченным доступом к передовым моделям, но Moody's считает эти барьеры временными, ссылаясь на оценку британского AI Security Institute о сокращении отставания открытых моделей от передовых по кибервозможностям до 4–7 месяцев. Наибольший кредитный риск — у организаций со слабыми процессами обновления и большой цифровой инфраструктурой; малые и средние компании становятся экономически выгоднее для атак. Сам отчёт оговаривает, что после февраля 2026 года время до эксплуатации могло сократиться ещё сильнее.",
  "key_findings": [
    "У 60% из примерно 9 500 проанализированных эмитентов был хотя бы один внешне видимый известный эксплуатируемый дефект (KEV).",
    "Медианное время устранения KEV — 87 дней, то есть половина таких уязвимостей остаётся открытой через три месяца; для уязвимостей без признаков эксплуатации — 107 дней.",
    "ИИ-поиск уязвимостей увеличивает поток исправлений, а ИИ-агенты уже способны эксплуатировать уязвимости и компрометировать системы за дни.",
    "Барьеры для полностью автономных атак (стоимость вычислений, доступ к передовым моделям) Moody's считает временными: отставание открытых моделей сократилось до 4–7 месяцев по оценке AISI.",
    "Сильнее всего риск для кредитоспособности у организаций со слабыми процессами обновления и большой цифровой инфраструктурой; малый и средний бизнес становится более выгодной целью."
  ],
  "stats": [
    {
      "value": "60%",
      "label": "эмитентов с хотя бы одной известной эксплуатируемой уязвимостью"
    },
    {
      "value": "87 дней",
      "label": "медианное время устранения KEV"
    },
    {
      "value": "107 дней",
      "label": "медиана для уязвимостей без признаков эксплуатации"
    },
    {
      "value": "~9500",
      "label": "эмитентов с рейтингом в анализе"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1190"
  ],
  "recommendations": [
    "Отслеживать время устранения известных эксплуатируемых уязвимостей как ключевую метрику и докладывать её совету директоров наравне с финансовыми рисками.",
    "Приоритизировать исправления по признаку активной эксплуатации (каталог KEV) и сокращать целевые сроки для внешне доступных систем до дней.",
    "Сокращать внешнюю поверхность атаки и инвентаризировать доступные из интернета активы, поскольку именно их видят рейтинговые агентства и атакующие."
  ],
  "why_it_matters": "Скорость обновлений становится не только технической, но и финансовой метрикой: рейтинговое агентство прямо связывает её с кредитоспособностью и стоимостью заимствований.",
  "source_note": "Сайт Moody's из среды недоступен, отчёт закрыт для клиентов; выжимка по публикации Infosecurity Magazine от 19.10.2026 (графики и цитаты из отчёта) и TechTarget от 21.10.2026. Данные — Bitsight, февраль 2026 года.",
  "en": {
    "tldr": "Rating agency Moody's analysed about 9,500 rated issuers: 60% had at least one externally observable known exploited vulnerability (KEV) on their networks, and the median time to fix one was 87 days. The agency warns that AI is speeding up exploitation and weak patching will weigh ever more on creditworthiness.",
    "summary": "Moody's 19 October 2026 report links remediation speed to credit risk. It is based on Bitsight data from February 2026 covering vulnerabilities disclosed over the previous two years. Half of known exploited vulnerabilities remain unpatched three months after disclosure, and vulnerabilities with no known exploitation have an even longer median of 107 days. The agency notes that AI-driven vulnerability discovery is swelling patch volumes (Microsoft set records for the number of updates in three consecutive Patch Tuesdays) and that AI agents can already exploit vulnerabilities and compromise systems within days. Fully autonomous attacks are still held back by compute costs and restricted access to frontier models, but Moody's sees these barriers as temporary, citing the UK AI Security Institute's estimate that the cyber-capability gap between open-weight and frontier models has narrowed to four to seven months. Credit risk is highest for organisations with weak patching and large digital footprints; small and mid-sized companies become more economically viable targets. The report itself cautions that time to exploit may have shrunk further since February 2026.",
    "key_findings": [
      "60% of roughly 9,500 analysed issuers had at least one externally visible known exploited vulnerability (KEV).",
      "The median time to remediate a KEV is 87 days, so half remain open after three months; for vulnerabilities without known exploitation it is 107 days.",
      "AI-driven discovery is increasing patch volumes, and AI agents can already exploit vulnerabilities and compromise systems within days.",
      "Moody's sees the barriers to fully autonomous attacks (compute cost, frontier model access) as temporary: AISI estimates the open-weight model lag has narrowed to four to seven months.",
      "Credit risk is greatest for organisations with weak patching and large digital footprints; SMEs become more attractive targets."
    ],
    "stats": [
      {
        "value": "60%",
        "label": "of issuers with at least one known exploited vulnerability"
      },
      {
        "value": "87 days",
        "label": "median time to remediate a KEV"
      },
      {
        "value": "107 days",
        "label": "median for vulnerabilities without known exploitation"
      },
      {
        "value": "~9500",
        "label": "rated issuers in the analysis"
      }
    ],
    "recommendations": [
      "Track time to remediate known exploited vulnerabilities as a key metric and report it to the board alongside financial risks.",
      "Prioritise fixes by evidence of active exploitation (the KEV catalogue) and cut target timelines for internet-facing systems to days.",
      "Shrink the external attack surface and inventory internet-facing assets, since those are what rating agencies and attackers both see."
    ],
    "why_it_matters": "Patch speed is becoming a financial as well as a technical metric: a rating agency now explicitly ties it to creditworthiness and borrowing costs.",
    "source_note": "Moody's site was unreachable from the collector environment and the report is client-only; summary based on Infosecurity Magazine's 19 Oct 2026 coverage (charts and quotes from the report) and TechTarget's 21 Oct 2026 article. Underlying data: Bitsight, February 2026."
  }
});
