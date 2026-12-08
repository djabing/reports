RDB.add({
  "id": "2026-12-sophos-state-of-ransomware-healthcare-2026",
  "vendor": "sophos",
  "title": "The State of Ransomware in Healthcare 2026",
  "title_ru": "Sophos: состояние вымогательства в здравоохранении 2026",
  "url": "https://www.sophos.com/en-us/blog/the-state-of-ransomware-in-healthcare-2026",
  "pdf_url": null,
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "ransomware",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "вымогатели",
    "выкуп",
    "кадровый дефицит",
    "резервное копирование",
    "опрос"
  ],
  "sectors": [
    "Здравоохранение"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1486",
    "T1078",
    "T1566",
    "T1190",
    "T1657"
  ],
  "tldr": "Шестой ежегодный отчёт Sophos по здравоохранению (167 пострадавших организаций в 17 странах) показывает резкий рост ущерба: медианный выплаченный выкуп вырос со 155 тыс. до 1,5 млн долларов, доля атак с шифрованием — с 34% до 52%, а среднее время восстановления — 3,87 недели, худший показатель среди отраслей.",
  "summary": "Опрос 167 руководителей ИТ и ИБ медицинских организаций, пострадавших от вымогателей за предыдущие 12 месяцев, проведён в январе–марте 2026 года. Технические причины: скомпрометированные учётные данные (32%), вредоносная почта (26%), эксплуатация уязвимостей (19%, против 33% в 2025 году), фишинг (15%); в сумме векторы, связанные с идентификацией, дали 77% атак. Операционные причины: 71% указали нехватку экспертизы или людей (максимум среди отраслей), 38% — человеческую ошибку (было 28%). Данные зашифрованы в 52% атак (34% в 2025 году), одновременно зашифрованы и украдены — в 16%. 67% восстанавливались из резервных копий, 45% заплатили выкуп (36% годом ранее). Медианное требование выросло с 500 тыс. до 1,32 млн долларов, 55% требований — 1 млн долларов и более; медианный платёж — 1,5 млн долларов, равный 100% требования. Средние затраты на восстановление без учёта выкупа — 1,71 млн долларов (+68%). У 98% жертв атак через учётные данные была включена MFA, но в 60% случаев данные всё равно зашифровали; межсетевые экраны предупредили об атаке в 70% случаев, но шифрование произошло в 45% из них.",
  "key_findings": [
    "Медианный выплаченный выкуп в здравоохранении вырос почти в 10 раз — со 155 тыс. до 1,5 млн долларов; медицинские организации платили 100% требуемой суммы.",
    "Доля атак с шифрованием данных выросла с 34% до 52%, а с одновременным шифрованием и кражей — с 9% до 16%.",
    "77% атак начались с векторов, связанных с идентификацией; скомпрометированные учётные данные — главная техническая причина (32%).",
    "71% пострадавших называют нехватку экспертизы или людей — максимум среди отраслей; лишь 35% восстановились за неделю.",
    "Средства защиты собирают сигналы, но не реагируют согласованно: при включённой MFA данные всё равно шифровали в 60% случаев, при раннем предупреждении межсетевого экрана — в 45%."
  ],
  "stats": [
    {
      "value": "$1,5 млн",
      "label": "медианный выплаченный выкуп (было $155 тыс.)"
    },
    {
      "value": "52%",
      "label": "атак завершились шифрованием данных"
    },
    {
      "value": "3,87 нед.",
      "label": "среднее время полного восстановления"
    },
    {
      "value": "$1,71 млн",
      "label": "средние затраты на восстановление без выкупа"
    }
  ],
  "recommendations": [
    "Выстраивать связанную систему защиты, в которой средства для идентификации, почты, конечных точек и сети реагируют совместно, а не только собирают сигналы.",
    "Приоритизировать защиту идентификационных данных: MFA, контроль сессий и токенов, мониторинг аномальных входов.",
    "Закрывать дефицит кадров и экспертизы, в том числе через MDR с круглосуточным мониторингом."
  ],
  "why_it_matters": "Здравоохранение стало самой дорогой и медленно восстанавливающейся отраслью для вымогателей, что напрямую влияет на доступность медицинской помощи.",
  "source_note": "Блог Sophos (автор Mitch Pronschinske), 03.12.2026; опрос 167 медицинских организаций в 17 странах, январь–март 2026 года. Данные основаны на самооценке респондентов.",
  "en": {
    "tldr": "Sophos's sixth annual healthcare report (167 victim organisations in 17 countries) shows sharply higher damage: the median ransom paid rose from $155,000 to $1.5 million, the share of attacks with encryption from 34% to 52%, and mean recovery time reached 3.87 weeks, the slowest of any sector.",
    "summary": "The survey of 167 IT and security leaders at healthcare organisations hit by ransomware in the previous 12 months ran from January to March 2026. Technical root causes: compromised credentials (32%), malicious email (26%), exploited vulnerabilities (19%, down from 33% in 2025) and phishing (15%); identity-based vectors together started 77% of attacks. Operational causes: 71% cited a lack of expertise or capacity (highest of any sector) and 38% human error (up from 28%). Data was encrypted in 52% of attacks (34% in 2025) and both encrypted and stolen in 16%. 67% restored from backups and 45% paid the ransom (36% a year earlier). The median demand rose from $500,000 to $1.32 million, with 55% of demands at $1 million or more; the median payment was $1.5 million, 100% of the demand. Mean recovery cost excluding ransom was $1.71 million (+68%). 98% of victims of credential-based attacks had MFA enabled, yet 60% still had data encrypted; firewalls flagged 70% of attacks early, but encryption still occurred in 45% of those cases.",
    "key_findings": [
      "The median ransom paid in healthcare rose almost tenfold, from $155,000 to $1.5 million, and healthcare organisations paid 100% of the demand.",
      "The share of attacks that encrypted data rose from 34% to 52%, and of attacks that both encrypted and stole data from 9% to 16%.",
      "77% of attacks started with identity-based vectors; compromised credentials were the top technical cause (32%).",
      "71% of victims cite a lack of expertise or staff, the highest of any sector; only 35% recovered within a week.",
      "Controls gather signals but do not respond together: with MFA enabled data was still encrypted in 60% of cases, and after early firewall warnings in 45%."
    ],
    "stats": [
      {
        "value": "$1.5M",
        "label": "median ransom paid (was $155K)"
      },
      {
        "value": "52%",
        "label": "of attacks resulted in data encryption"
      },
      {
        "value": "3.87 wks",
        "label": "mean time to full recovery"
      },
      {
        "value": "$1.71M",
        "label": "mean recovery cost excluding ransom"
      }
    ],
    "recommendations": [
      "Build a connected defence system in which identity, email, endpoint and network controls respond together rather than only collecting signals.",
      "Prioritise identity security: MFA, session and token controls, monitoring of anomalous sign-ins.",
      "Close staffing and expertise gaps, including through 24/7 MDR."
    ],
    "why_it_matters": "Healthcare has become the costliest and slowest-recovering sector for ransomware, directly affecting the availability of medical care.",
    "source_note": "Sophos blog (author Mitch Pronschinske), 3 December 2026; survey of 167 healthcare organisations in 17 countries, January-March 2026. Figures are self-reported by respondents."
  }
});
