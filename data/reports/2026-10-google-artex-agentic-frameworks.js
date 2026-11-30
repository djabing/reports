RDB.add({
  "id": "2026-10-google-artex-agentic-frameworks",
  "vendor": "google",
  "title": "ARTEX and Friends: Enter Agentic Offensive Frameworks",
  "title_ru": "ARTEX и другие: агентные наступательные фреймворки вышли в реальные атаки",
  "url": "https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks",
  "pdf_url": "",
  "published": "2026-10-30",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "analytics",
  "tags": [
    "агентные атаки",
    "ИИ в атаках",
    "ИИ-агенты",
    "пентест",
    "облако",
    "боковое перемещение"
  ],
  "sectors": [
    "Госсектор",
    "ИТ",
    "Промышленность",
    "Полупроводники и производство",
    "Телеком",
    "Финансы"
  ],
  "regions": [
    "США",
    "Европа",
    "Азия"
  ],
  "tldr": "С конца августа 2026 г. GTIG и Mandiant видят в расследованиях инцидентов, как злоумышленники применяют открытые мультиагентные пентест-фреймворки ARTEX, PentAGI, CAIRN и собственные агентные обвязки для разведки, повышения привилегий, бокового перемещения и подготовки эксфильтрации. Атаки идут на машинной скорости, но пока шумные; Mandiant предлагает пять уровней защиты.",
  "summary": "ARTEX — написанная на Go платформа для автономного пентеста и C2 с шестью специализированными субагентами; оригинальный репозиторий автор удалил в октябре 2026 г. из-за злоупотреблений, но распространяются форки (ScopeWeaver) и коммерческая ARTEX PRO. Её применяют и финансово мотивированные вымогатели, и предполагаемые кибершпионы: кластер UNC7228, пересекающийся со STORM-0940 по классификации Microsoft, по данным Wiz атаковал компании в США и Европе (корпоративное ПО, промавтоматизация, полупроводники, телеком), обычно доходя от первой учётной записи до глубокого доступа примерно за четыре часа, а однажды — за 15 минут. Получив украденные учётные данные, ARTEX работал всплесками по 2–25 с (27 событий за 23 с при проверке прав AWS), исправлял собственные ошибки, через SQL API отравлял журнал MySQL, чтобы записать JSP-веб-шеллы, проводил Kerberoasting и DCSync, перечислял более 110 000 объектов AD, отправлял результаты на 491 сменяемый адрес webhook.site и разослал тестовые письма через штатные уведомления более чем 1300 сотрудникам. PentAGI в основном использовался для разведки и сканирования, в том числе против интеграторов и телеком-операторов Азии. GTIG описывает семь стадий эволюции применения LLM; текущая — пятая, а полностью автономные малозаметные атаки ожидаются в горизонте 3–6 месяцев.",
  "key_findings": [
    "Агентные фреймворки не меняют сами техники атак, но сжимают время между первичным доступом, повышением прав и доступом к данным до минут.",
    "Сейчас такие инструменты меняют скрытность на скорость: шумные всплески, узнаваемые имена (artex-probe-*, ArtexProbe) и сотни событий в журналах.",
    "ARTEX охотно злоупотребляет легитимными функциями — Kudu API, SQL API, системой уведомлений приложения — вместо отдельного ВПО.",
    "GTIG с высокой уверенностью ожидает роста использования автономных фреймворков киберпреступниками: охват компенсирует снижение доли успешных атак.",
    "По оценке GTIG, в ближайшие 1–3 месяца вероятны полностью автоматизированные, но шумные атаки без участия человека."
  ],
  "stats": [
    {
      "value": "~4 ч",
      "label": "типичное время UNC7228 от первой учётной записи до глубокого доступа (минимум — 15 мин)"
    },
    {
      "value": "110 000+",
      "label": "объектов AD перечислил ARTEX с контроллера домена"
    },
    {
      "value": "491",
      "label": "сменяемых адресов webhook.site для C2"
    },
    {
      "value": "1300+",
      "label": "сотрудников получили письма через захваченную систему уведомлений"
    }
  ],
  "actors": [
    "UNC7228",
    "STORM-0940"
  ],
  "malware": [
    "ARTEX",
    "PentAGI",
    "CAIRN",
    "Hexstrike"
  ],
  "cves": [],
  "ttps": [
    {
      "id": "T1078.004",
      "name": "Valid Accounts: Cloud Accounts"
    },
    {
      "id": "T1505.003",
      "name": "Server Software Component: Web Shell"
    },
    {
      "id": "T1558.003",
      "name": "Steal or Forge Kerberos Tickets: Kerberoasting"
    },
    {
      "id": "T1003.006",
      "name": "OS Credential Dumping: DCSync"
    },
    {
      "id": "T1087.002",
      "name": "Account Discovery: Domain Account"
    },
    {
      "id": "T1550.002",
      "name": "Use Alternate Authentication Material: Pass the Hash"
    },
    {
      "id": "T1578.002",
      "name": "Modify Cloud Compute Infrastructure: Create Cloud Instance"
    },
    {
      "id": "T1136",
      "name": "Create Account"
    },
    {
      "id": "T1102",
      "name": "Web Service"
    }
  ],
  "recommendations": [
    "Изолировать плоскость управления: административные API, консоли, Kudu/SCM, CI/CD доступны только из доверенных сетей и с управляемых устройств.",
    "Заменить долгоживущие секреты краткоживущими учётными данными рабочих нагрузок (IAM-роли, Managed Identities, Workload Identity Federation) и ограничить, откуда они действуют.",
    "Сегментировать уровни приложений, урезать привилегии СУБД и не отдавать внешним пользователям подробные ошибки, ускоряющие автоматический перебор.",
    "Строить детектирование на поведении и объёмах: всплески вызовов API, проверки прав, массовое чтение хранилищ и новые внешние адреса вроде webhook.site."
  ],
  "why_it_matters": "Отчёт фиксирует переход ИИ-агентов из экспериментов в реальные вторжения; защита, рассчитанная на часы ручной работы атакующего, перестаёт успевать.",
  "source_note": "Выжимка по первоисточнику — публикации Google Threat Intelligence Group/Mandiant от 30.10.2026; данные о UNC7228 приведены GTIG со ссылкой на исследование Wiz. Прогноз стадий — оценка GTIG.",
  "en": {
    "tldr": "Since late August 2026 GTIG and Mandiant have seen threat actors in incident response cases use open-source multi-agent pentesting frameworks ARTEX, PentAGI, CAIRN and custom agentic harnesses for reconnaissance, privilege escalation, lateral movement and exfiltration preparation. The attacks run at machine speed but are still noisy; Mandiant proposes five layers of defence.",
    "summary": "ARTEX is a Go-based autonomous pentesting and C2 platform with six specialised sub-agents; its author took the original repository down in October 2026 due to abuse, but forks (ScopeWeaver) and a commercial ARTEX PRO keep spreading. It is used by both financially motivated extortion groups and suspected espionage operators: cluster UNC7228, overlapping with Microsoft's STORM-0940, per Wiz targeted companies in the US and Europe (enterprise software, industrial automation, semiconductors, telecoms), typically moving from the first compromised account to deep access in about four hours and once in 15 minutes. Supplied with stolen credentials, ARTEX worked in 2-25 second bursts (27 events in 23 seconds probing AWS permissions), fixed its own errors, poisoned the MySQL log via a SQL API to write JSP web shells, ran Kerberoasting and DCSync, enumerated over 110,000 AD objects, posted results to 491 rotating webhook.site URLs and sent test emails through an application's notification system to over 1,300 staff. PentAGI was mostly used for reconnaissance and scanning, including against system integrators and telecoms in Asia. GTIG describes seven stages of LLM adoption; the current one is stage five, with fully autonomous stealthy attacks expected within 3-6 months.",
    "key_findings": [
      "Agentic frameworks do not change attack techniques themselves but compress the time between initial access, privilege escalation and data access to minutes.",
      "For now these tools trade stealth for speed: noisy bursts, recognisable names (artex-probe-*, ArtexProbe) and hundreds of log events.",
      "ARTEX readily abuses legitimate features such as the Kudu API, SQL APIs and an application's notification system instead of dedicated malware.",
      "GTIG assesses with high confidence that cyber criminals will increasingly adopt autonomous frameworks because wider reach offsets lower success rates.",
      "GTIG expects highly autonomous but noisy attacks without human involvement within the next 1-3 months."
    ],
    "stats": [
      {
        "value": "~4 h",
        "label": "typical UNC7228 time from first account to deep access (fastest 15 min)"
      },
      {
        "value": "110,000+",
        "label": "AD objects enumerated by ARTEX from a domain controller"
      },
      {
        "value": "491",
        "label": "rotating webhook.site URLs used for C2"
      },
      {
        "value": "1,300+",
        "label": "staff emailed via a hijacked notification system"
      }
    ],
    "recommendations": [
      "Isolate the control plane: admin APIs, consoles, Kudu/SCM and CI/CD reachable only from trusted networks and managed devices.",
      "Replace long-lived secrets with short-lived workload credentials (IAM roles, Managed Identities, Workload Identity Federation) and restrict where they can be used.",
      "Segment application tiers, reduce database runtime privileges and avoid returning detailed errors to external users, which speed up automated trial and error.",
      "Build behavioural and volumetric detections: API call bursts, permission probing, bulk storage reads and new external destinations such as webhook.site."
    ],
    "why_it_matters": "The report marks AI agents moving from experiments into real intrusions; defences calibrated to hours of manual attacker work can no longer keep up.",
    "source_note": "Summary based on the primary source — Google Threat Intelligence Group/Mandiant post of 30 Oct 2026; UNC7228 details are cited by GTIG from Wiz research. The stage forecast is GTIG's assessment."
  }
});
