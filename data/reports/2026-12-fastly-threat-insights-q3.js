RDB.add({
  "id": "2026-12-fastly-threat-insights-q3",
  "vendor": "fastly",
  "title": "The Race From Disclosure to Exploit: Inside Fastly's Threat Insights Report",
  "title_ru": "Fastly Threat Insights: эксплуатация начинается через часы после раскрытия, а старые уязвимости остаются главной мишенью",
  "url": "https://www.fastly.com/blog/exploits-in-hours-fastly-threat-insights-report/",
  "pdf_url": "https://www.fastly.com/resources/report/threat-insights-report",
  "published": "2026-12-15",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "эксплуатация уязвимостей",
    "веб-приложения",
    "боты",
    "ИИ-краулеры",
    "сканирование",
    "n-day уязвимости"
  ],
  "sectors": [
    "Электронная коммерция",
    "Технологии",
    "Финансы",
    "Госсектор"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2026-75650",
    "CVE-2026-109618",
    "CVE-2021-44228"
  ],
  "ttps": [
    "T1190",
    "T1595.002"
  ],
  "tldr": "По телеметрии Fastly за III квартал 2026 года, попытки эксплуатации новых веб-уязвимостей начинаются через 10–45 часов после бюллетеня, а у трети отслеживаемых уязвимостей — ещё до него. При этом 13 из 20 самых зондируемых уязвимостей раскрыты до 2024 года, а автоматизированный трафик превысил половину запросов.",
  "summary": "Fastly отследила шесть веб-уязвимостей, раскрытых с конца августа по конец октября 2026 года. По четырём попытки эксплуатации начались примерно через 10–45 часов после бюллетеня, по двум — до него: для Adobe Commerce StyleSmuggler (CVE-2026-75650) примерно за 70 часов до раскрытия, для PHP php2shell (CVE-2026-109618) — примерно за 9,5 часа после утечки идентификаторов и видео с PoC; по Atlassian Data Center массовая активность началась примерно через 40 минут после технического разбора. Одновременно 13 из 20 самых зондируемых уязвимостей квартала (65%) раскрыты до 2024 года, девять — в 2021 году или раньше; Log4Shell ежемесячно затрагивал 14% организаций, а попытки по React2Shell — в среднем 84%. Не менее 93% попыток исходили от известных сканеров, самоидентифицирующихся инструментов или источников, атакующих 10+ организаций в день. Число опубликованных CVE к концу III квартала выросло на 51% к 2025 году. Доля автоматизированных клиентов достигла пика 51,3% в августе (45,1% в январе), 99% бот-запросов не верифицированы, а ИИ-запросы в 5–6 раз чаще доходят до origin-серверов, чем запросы людей.",
  "key_findings": [
    "Окно защиты начинается с первого публичного артефакта (патча, сборки или разбора), а не с CVE: у трети отслеживаемых уязвимостей зондирование началось до бюллетеня.",
    "Для Adobe Commerce StyleSmuggler попытки эксплуатации появились примерно за 70 часов до раскрытия; для Atlassian Data Center — через ~40 минут после публикации разбора.",
    "65% самых зондируемых уязвимостей квартала раскрыты до 2024 года; Log4Shell по-прежнему затрагивает 14% организаций в месяц.",
    "Доля автоматизированного трафика выросла до 51,3% (61% в e-commerce, 57% в high tech), при этом 99% бот-запросов не верифицированы.",
    "45–49% ИИ-запросов обслуживались origin-серверами против ~9% запросов людей, что повышает нагрузку и поверхность атаки."
  ],
  "stats": [
    {
      "value": "10–45 ч",
      "label": "от бюллетеня до первых попыток эксплуатации (4 из 6 уязвимостей)"
    },
    {
      "value": "65%",
      "label": "самых зондируемых уязвимостей раскрыты до 2024 года"
    },
    {
      "value": "51,3%",
      "label": "пиковая доля автоматизированного трафика (август)"
    },
    {
      "value": "+51%",
      "label": "рост числа опубликованных CVE к 2025 году"
    }
  ],
  "recommendations": [
    "Считать началом окна уязвимости первый публичный артефакт — патч, исправленную сборку или технический разбор.",
    "Инвентаризировать интернет-компоненты и выводить из эксплуатации бесхозные: старые CVE продолжают активно зондировать.",
    "Держать включёнными детекты по классам атак и закрывать пробелы виртуальными патчами.",
    "Проверять подлинность ботов, а не доверять User-Agent, и осознанно решать, какой ИИ-трафик пропускать, ограничивать или блокировать."
  ],
  "why_it_matters": "Данные CDN-провайдера показывают, что срок от раскрытия до атаки измеряется часами, а иногда эксплуатация опережает бюллетень, — классические циклы патчинга не успевают.",
  "source_note": "Блог Fastly (15.12.2026) с обзором Threat Insights Report за III квартал 2026 года; полный отчёт — на странице Fastly. Часть попыток (≥93%) может быть безвредным сканированием, что оговаривают сами авторы.",
  "en": {
    "tldr": "Fastly Q3 2026 telemetry shows exploit attempts against new web vulnerabilities start 10-45 hours after the advisory, and for a third of tracked flaws before it. Meanwhile 13 of the 20 most-probed vulnerabilities were disclosed before 2024, and automated traffic passed half of all requests.",
    "summary": "Fastly tracked six web vulnerabilities disclosed between late August and late October 2026. For four, exploit attempts began roughly 10-45 hours after the advisory; for two, before it: about 70 hours early for Adobe Commerce StyleSmuggler (CVE-2026-75650) and about 9.5 hours early for PHP php2shell (CVE-2026-109618) after CVE IDs and a PoC video leaked; for Atlassian Data Center, large-scale activity began about 40 minutes after a technical write-up. At the same time, 13 of the quarter's 20 most-probed vulnerabilities (65%) were disclosed before 2024 and nine in 2021 or earlier; Log4Shell reached 14% of organisations a month and React2Shell attempts an average of 84%. At least 93% of attempts came from known scanners, self-identified tools or sources hitting 10+ organisations a day. Published CVEs through Q3 were up 51% on 2025. Automated clients peaked at 51.3% of requests in August (45.1% in January), 99% of bot requests were unverified, and AI requests were 5-6 times as likely as human ones to reach origin servers.",
    "key_findings": [
      "The exposure window starts with the first public artefact (patch, build or write-up), not the CVE: a third of tracked vulnerabilities were probed before the advisory.",
      "Adobe Commerce StyleSmuggler saw exploit attempts about 70 hours before disclosure; Atlassian Data Center about 40 minutes after a write-up.",
      "65% of the quarter's most-probed vulnerabilities predate 2024; Log4Shell still reaches 14% of organisations a month.",
      "Automated traffic rose to 51.3% (61% in commerce, 57% in high tech), and 99% of bot requests were unverified.",
      "45-49% of AI requests were served by origin servers versus about 9% of human requests, adding load and attack surface."
    ],
    "stats": [
      {
        "value": "10-45 h",
        "label": "from advisory to first exploit attempts (4 of 6 flaws)"
      },
      {
        "value": "65%",
        "label": "of most-probed vulnerabilities disclosed before 2024"
      },
      {
        "value": "51.3%",
        "label": "peak share of automated traffic (August)"
      },
      {
        "value": "+51%",
        "label": "growth in published CVEs versus 2025"
      }
    ],
    "recommendations": [
      "Treat the first public artefact - patch, fixed build or write-up - as the start of the exposure window.",
      "Inventory internet-facing components and retire unowned ones, since old CVEs are still actively probed.",
      "Keep attack-class detection enabled and cover gaps with virtual patches.",
      "Verify bot identity instead of trusting User-Agent strings, and decide deliberately which AI traffic to allow, rate-limit or block."
    ],
    "why_it_matters": "CDN-scale data shows the gap between disclosure and attack is measured in hours and exploitation sometimes precedes the advisory, outpacing traditional patch cycles.",
    "source_note": "Fastly blog (15 December 2026) summarising the Threat Insights Report for Q3 2026; the full report is on Fastly's site. Some attempts (at least 93%) may be benign scanning, as the authors note."
  }
});
