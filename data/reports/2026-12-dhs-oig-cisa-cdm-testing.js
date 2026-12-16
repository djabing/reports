RDB.add({
  "id": "2026-12-dhs-oig-cisa-cdm-testing",
  "vendor": "dhs-oig",
  "title": "CISA Did Not Fully Test Continuous Diagnostics and Mitigation Capabilities Before Deployment (OIG-27-05)",
  "title_ru": "Генинспектор DHS: CISA развернула средства CDM в 96 федеральных ведомствах без полного тестирования",
  "url": "https://fedscoop.com/cisa-cyber-testing-fail-inspector-general-report/",
  "pdf_url": "https://www.oig.dhs.gov/sites/default/files/assets/2026-12/OIG-27-05-Dec26.pdf",
  "published": "2026-12",
  "date_precision": "month",
  "added": "2026-12-16",
  "type": "industry",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "госаудит",
    "федеральные ведомства",
    "тестирование средств защиты"
  ],
  "sectors": [
    "Госсектор"
  ],
  "regions": [
    "США"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Аудит Генерального инспектора Министерства внутренней безопасности США (OIG-27-05) показал, что CISA развернула средства программы Continuous Diagnostics and Mitigation в 96 федеральных ведомствах, пропустив эксплуатационные испытания по трём из четырёх категорий возможностей. На программу с 2012 по 2025 год потрачено почти 3,9 млрд долларов.",
  "summary": "Аудит проводился с января 2025 по май 2026 года. По данным OIG, CISA полностью развернула инструменты без дополнительных испытаний, даже выявив проблемы с производительностью как минимум в одной категории, и пропустила эксплуатационные испытания и оценку для трёх из четырёх категорий, ссылаясь на перераспределение ресурсов и ограниченный доступ к нужным базам данных. Независимого агента по испытаниям, которого требует политика DHS, не было: соглашение с ним истекло в июле 2025 года, а надзор вёл сотрудник CISA, что ставит под вопрос беспристрастность. OIG предупреждает, что без испытаний критичные системы ведомств могут оставаться уязвимыми. Даны три рекомендации; CISA согласилась, обещает завершить испытания к 29 января 2027 года и уже выбрала независимого агента.",
  "key_findings": [
    "Эксплуатационные испытания пропущены для трёх из четырёх категорий возможностей CDM.",
    "Инструменты развёрнуты даже после выявления проблем с производительностью.",
    "Независимого агента по испытаниям не было с июля 2025 года — надзор вёл сотрудник самой CISA.",
    "Средства используют 96 федеральных гражданских ведомств."
  ],
  "stats": [
    {
      "value": "96",
      "label": "федеральных ведомств используют средства CDM"
    },
    {
      "value": "3,9 млрд $",
      "label": "расходы на программу CDM с 2012 по 2025 год"
    },
    {
      "value": "3 из 4",
      "label": "категорий возможностей развёрнуты без эксплуатационных испытаний"
    }
  ],
  "recommendations": [
    "Обновить и утвердить документы с эксплуатационными требованиями.",
    "Ввести график испытаний и оценки уже развёрнутых средств.",
    "Назначить независимого агента по испытаниям для текущих и будущих проверок."
  ],
  "why_it_matters": "Даже централизованно закупаемые государством средства защиты могут не работать как заявлено; без независимых испытаний ведомства получают ложное чувство защищённости.",
  "source_note": "Выжимка по материалу FedScoop от 11.12.2026 и AP; PDF отчёта OIG (OIG-27-05-Dec26) из среды недоступен, точный день публикации и официальное название не подтверждены — название приведено описательно.",
  "en": {
    "tldr": "An audit by the US Department of Homeland Security Inspector General (OIG-27-05) found CISA deployed Continuous Diagnostics and Mitigation tools across 96 federal agencies while skipping operational testing for three of four capability categories. The programme cost nearly $3.9 billion from 2012 to 2025.",
    "summary": "The audit ran from January 2025 to May 2026. According to the OIG, CISA fully deployed tools without additional testing even after identifying performance issues in at least one category, and bypassed operational test and evaluation for three of four categories, citing shifting resources and limited access to necessary databases. There was no independent test agent as DHS policy requires: the agreement lapsed in July 2025 and a CISA employee handled oversight, raising impartiality concerns. The OIG warns critical systems at participating agencies could remain vulnerable without testing. It made three recommendations; CISA concurred, plans to finish testing by 29 January 2027 and has selected an independent test agent.",
    "key_findings": [
      "Operational testing was skipped for three of four CDM capability categories.",
      "Tools were deployed even after performance issues were identified.",
      "There has been no independent test agent since July 2025; a CISA employee handled oversight.",
      "The tools are used by 96 federal civilian agencies."
    ],
    "stats": [
      {
        "value": "96",
        "label": "federal agencies using CDM tools"
      },
      {
        "value": "$3.9B",
        "label": "CDM programme spending from 2012 to 2025"
      },
      {
        "value": "3 of 4",
        "label": "capability categories deployed without operational testing"
      }
    ],
    "recommendations": [
      "Update and finalise operational requirement documents.",
      "Implement a schedule for testing and evaluating deployed capabilities.",
      "Assign an independent test agent for current and future testing."
    ],
    "why_it_matters": "Even centrally procured government security tools may not work as advertised; without independent testing, agencies get a false sense of security.",
    "source_note": "Summary based on FedScoop (11 Dec 2026) and AP coverage; the OIG PDF (OIG-27-05-Dec26) was unreachable from the environment, so the exact publication day and official title are unconfirmed and the title is descriptive."
  }
});
