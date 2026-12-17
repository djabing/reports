RDB.add({
  "id": "2026-12-elastic-agentic-attack-containment",
  "vendor": "elastic",
  "title": "36 hours, no isolation: Automating containment for agentic attacks",
  "title_ru": "Elastic: 36 часов без изоляции — телеметрия четырёх предполагаемых агентных атак и автоматическое сдерживание",
  "url": "https://www.elastic.co/security-labs/threat-command/agentic-attack-endpoint-telemetry-detection",
  "pdf_url": "",
  "published": "2026-12-11",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "агентные фреймворки атак",
    "телеметрия",
    "сдерживание инцидентов",
    "EDR"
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
    "T1003.001",
    "T1003.002",
    "T1003.006",
    "T1552.006",
    "T1053.005",
    "T1047",
    "T1021.006",
    "T1059.001",
    "T1140",
    "T1046"
  ],
  "tldr": "Elastic проанализировала 30 дней телеметрии Elastic Defend по четырём предполагаемым агентным атакам на восемь хостов: более 15 000 поведенческих алертов и почти 37 часов суммарной активности без изоляции хостов. Вывод — такие сессии нужно сдерживать автоматически.",
  "summary": "Точками входа служили серверы приложений IIS, сайты на PHP/WordPress, экземпляры SQL Server и контейнер базы данных. Агентные сессии узнаются по идентификаторам задач, закодированным в base64 скриптам, повторяющимся циклам shell/curl и структурированному выводу. На хостах фиксировались выгрузка кустов реестра SAM/SECURITY/SYSTEM, дамп LSASS, DCSync учётной записи krbtgt, поиск паролей в SYSVOL, задания планировщика от SYSTEM, выполнение через WinRM и WMI. На одном Linux-сервере правило «декодированная нагрузка передана интерпретатору» сработало 1151 раз, на Windows-сервере было более 5000 заблокированных поведенческих алертов. Поведенческие алерты превосходили файловые примерно в 50 раз. Elastic предлагает правило группировки алертов в сессии и сценарий автоматической изоляции, выполняющийся примерно за 3 секунды; атрибуция к конкретному фреймворку не подтверждена.",
  "key_findings": [
    "Агентные атаки порождают поток поведенческих алертов, а не файловых срабатываний — примерно 50 к 1.",
    "Хосты оставались неизолированными часами: в среднем 4 ч 37 мин суммарной активности на хост.",
    "Три самых частых правила дали почти 80% поведенческих алертов.",
    "Группировка алертов по хосту и времени выявляет сессии, которые теряются среди отдельных срабатываний."
  ],
  "stats": [
    {
      "value": ">15 000",
      "label": "поведенческих алертов за 30 дней"
    },
    {
      "value": "36 ч 54 мин",
      "label": "суммарной активности по 30 визитам"
    },
    {
      "value": "~50:1",
      "label": "соотношение поведенческих и файловых алертов"
    },
    {
      "value": "~3 с",
      "label": "время выполнения автоматической изоляции"
    }
  ],
  "recommendations": [
    "Коррелировать паттерны — идентификаторы задач, закодированные скрипты, циклы shell/curl — вместо одиночных индикаторов.",
    "Группировать поведенческие алерты по хосту и временному окну.",
    "Включать автоматическую изоляцию хостов при высокой уверенности детектирования с учётом критичности сервиса.",
    "Не полагаться только на файловое детектирование: агенты используют штатные утилиты."
  ],
  "why_it_matters": "Скорость агентных атак делает ручную реакцию слишком медленной; отчёт даёт измеримые данные о том, сколько времени атакующие проводят на хостах, пока SOC разбирает алерты.",
  "source_note": "Блог Elastic Security Labs (Samir Bousseaden) от 11.12.2026 по телеметрии Elastic Defend; агентный характер сессий и фреймворк — вывод автора, а не подтверждённый факт.",
  "en": {
    "tldr": "Elastic analysed 30 days of Elastic Defend telemetry from four suspected agentic attacks on eight hosts: more than 15,000 behaviour alerts and nearly 37 hours of cumulative activity without host isolation. The conclusion is that such sessions need automated containment.",
    "summary": "Footholds included IIS application servers, PHP/WordPress sites, SQL Server instances and a database container. Agentic sessions are recognisable by task identifiers, base64-encoded staged scripts, repeated shell/curl loops and structured output. Hosts showed SAM/SECURITY/SYSTEM hive exports, LSASS dumps, DCSync of krbtgt, SYSVOL password searches, SYSTEM scheduled tasks, and WinRM and WMI execution. On one Linux server the decoded-payload-piped-to-interpreter rule fired 1,151 times; a Windows server had more than 5,000 denied behaviour alerts. Behaviour alerts outnumbered file-based alerts about 50 to 1. Elastic proposes a rule that groups alerts into sessions and an automated isolation workflow that runs in about 3 seconds; framework attribution is unconfirmed.",
    "key_findings": [
      "Agentic attacks produce a stream of behaviour alerts rather than file detections, about 50 to 1.",
      "Hosts stayed unisolated for hours, averaging 4 h 37 min of cumulative alerting per host.",
      "The top three rules produced nearly 80% of behaviour alerts.",
      "Grouping alerts by host and time window reveals sessions lost among individual detections."
    ],
    "stats": [
      {
        "value": ">15,000",
        "label": "behaviour alerts over 30 days"
      },
      {
        "value": "36 h 54 min",
        "label": "cumulative alerting across 30 visits"
      },
      {
        "value": "~50:1",
        "label": "ratio of behaviour to file-based alerts"
      },
      {
        "value": "~3 s",
        "label": "automated isolation execution time"
      }
    ],
    "recommendations": [
      "Correlate patterns such as task identifiers, encoded scripts and shell/curl loops instead of single indicators.",
      "Group behaviour alerts by host and time window.",
      "Enable automated host isolation at high detection confidence, weighing service criticality.",
      "Do not rely on file-based detection alone, since agents use built-in utilities."
    ],
    "why_it_matters": "The speed of agentic attacks makes manual response too slow; the report gives measured data on how long attackers spend on hosts while the SOC works through alerts.",
    "source_note": "Elastic Security Labs blog by Samir Bousseaden, 11 Dec 2026, based on Elastic Defend telemetry; the agentic nature of the sessions and the framework are the author's inference, not confirmed fact."
  }
});
