RDB.add({
  "id": "2026-12-sophos-agentic-ai-web-app-attack",
  "vendor": "sophos",
  "title": "Agentic AI framework drives web application attack",
  "title_ru": "Агентный ИИ-фреймворк провёл атаку на веб-приложение: от SQL-инъекции в Azure до xp_cmdshell и боковых перемещений по связанным SQL-серверам за три часа",
  "url": "https://www.sophos.com/en-us/blog/agentic-ai-framework-drives-web-application-attack",
  "pdf_url": "",
  "published": "2026-12-08",
  "date_precision": "day",
  "added": "2026-12-09",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "наступательный ИИ",
    "агентные фреймворки атак",
    "SQL-инъекции",
    "веб-шеллы",
    "латеральное перемещение",
    "повышение привилегий",
    "облачная безопасность"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "США"
  ],
  "actors": [],
  "malware": [
    "CyberStrikeAI",
    "Cairn",
    "GodPotato",
    "PrintSpoofer"
  ],
  "cves": [],
  "ttps": [
    "T1190",
    "T1078",
    "T1059.003",
    "T1059.001",
    "T1505.003",
    "T1552.005",
    "T1082",
    "T1046",
    "T1021",
    "T1134.001",
    "T1620",
    "T1053.005"
  ],
  "tldr": "Sophos CTU разобрала вторжение в американскую организацию в сентябре 2026 года, которое, по её оценке, частично оркестрировали агентные ИИ-фреймворки атак (CyberStrikeAI, Cairn): SQL-инъекция в приложении Azure App Service дала доступ к внутреннему SQL Server, далее xp_cmdshell, зондирование облачных метаданных Azure, перемещение по связанным серверам и повышение привилегий. За около трёх часов атака породила сотни поведенческих детектов.",
  "summary": "Злоумышленник просканировал внешние сервисы (в том числе Acunetix), нашёл SQL-инъекцию в приложении Azure App Service и через рабочий процесс Azure с легитимной учётной записью БД попал на внутренний SQL Server. Он выдал этой учётной записи право на xp_cmdshell и выполнение команд Windows, провёл разведку системы, сети, привилегий и служб, использовал внеполосные (OAST) обратные вызовы для поиска уязвимостей и зондировал Azure IMDS и конечные точки управляемых удостоверений — вероятно, чтобы перейти в управляющую плоскость облака. Далее он перечислил связанные SQL-серверы и через sqlcmd и xp_cmdshell выполнял команды на нижестоящих системах, пытался разместить ASPX веб-шелл, создавал задачи планировщика с правами SYSTEM и задания SQL Agent, повышал привилегии через GodPotato (в одном случае в памяти) и PrintSpoofer, злоупотребляя SeImpersonatePrivilege. Высокий темп и плотность действий — сотни поведенческих детектов примерно за три часа — CTU считает признаком ИИ-оркестрации; порты и артефакты указывают на CyberStrikeAI и Cairn. В телеметрии Sophos найдено ещё три связанных инцидента. Компания приводит 14 правил обнаружения Taegis и индикатор инфраструктуры.",
  "key_findings": [
    "Вторжение, по оценке Sophos CTU, частично оркестрировали открытые агентные фреймворки атак CyberStrikeAI и Cairn; в телеметрии Sophos найдено ещё три связанных инцидента.",
    "Цепочка использовала легитимные возможности SQL Server: выдачу права на xp_cmdshell, sqlcmd и связанные серверы для бокового перемещения.",
    "Атакующий зондировал Azure IMDS и конечные точки управляемых удостоверений, вероятно, чтобы перейти из приложения в облачную управляющую плоскость.",
    "Повышение привилегий через GodPotato и PrintSpoofer, закрепление — задачи планировщика SYSTEM и задания SQL Agent, попытка ASPX веб-шелла.",
    "Индикатор ИИ-атаки — всплеск: сотни поведенческих детектов примерно за три часа."
  ],
  "stats": [
    {
      "value": "~3 ч",
      "label": "длительность активной фазы вторжения"
    },
    {
      "value": "сотни",
      "label": "поведенческих детектов за это время"
    },
    {
      "value": "3",
      "label": "дополнительных связанных инцидента в телеметрии Sophos"
    },
    {
      "value": "14",
      "label": "правил обнаружения Taegis в отчёте"
    }
  ],
  "recommendations": [
    "Искать и устранять уязвимости веб-приложений (SQL-инъекции, загрузку файлов) до злоумышленников; ограничить права учётных записей приложений в БД.",
    "Запретить xp_cmdshell и контролировать выдачу прав на него, а также использование связанных SQL-серверов.",
    "Ограничить доступ рабочих процессов приложений к IMDS и управляемым удостоверениям Azure по принципу минимальных привилегий.",
    "Рассматривать резкий всплеск детектов на одной или нескольких системах как возможный признак ИИ-оркестрированной атаки и сразу эскалировать."
  ],
  "why_it_matters": "Агентные фреймворки атак перешли из демонстраций в реальные вторжения: они сжимают полную цепочку — от веб-уязвимости до перемещения по внутренней сети — до нескольких часов, и SOC должен реагировать в том же темпе.",
  "source_note": "Проверен блог Sophos Counter Threat Unit «Agentic AI framework drives web application attack» (в ленте Sophos — 08.12.2026; дата на странице статьи не указана). Атрибуция ИИ-оркестрации — оценка CTU по темпу, портам и артефактам, а не прямое доказательство. Пострадавшая организация и её отрасль не названы. Техники MITRE ATT&CK в публикации не размечены — сопоставлены редакцией портала по описанию.",
  "en": {
    "tldr": "Sophos CTU analysed a September 2026 intrusion at a US organisation that, it assesses, was partly orchestrated by agentic offensive AI frameworks (CyberStrikeAI, Cairn): an SQL injection in an Azure App Service application led to an internal SQL Server, then xp_cmdshell, probing of Azure cloud metadata, movement across linked servers and privilege escalation. In about three hours the attack generated hundreds of behavioural detections.",
    "summary": "The attacker scanned internet-facing services (including with Acunetix), found an SQL injection in an Azure App Service application and, via an Azure worker process using a legitimate database identity, reached an internal SQL Server. They granted that identity permission to run xp_cmdshell and Windows commands, performed system, network, privilege and service discovery, used out-of-band (OAST) callbacks to find vulnerabilities and probed Azure IMDS and managed identity endpoints, likely to pivot into the cloud control plane. They then enumerated linked SQL servers and ran commands on downstream systems via sqlcmd and xp_cmdshell, attempted to deploy an ASPX web shell, created SYSTEM scheduled tasks and SQL Agent jobs, and escalated privileges with GodPotato (in memory in one case) and PrintSpoofer, abusing SeImpersonatePrivilege. CTU sees the high tempo and density of activity (hundreds of behavioural detections in roughly three hours) as a sign of AI orchestration; ports and artefacts point to CyberStrikeAI and Cairn. Three more related incidents were found in Sophos telemetry. The company lists 14 Taegis countermeasures and an infrastructure indicator.",
    "key_findings": [
      "Sophos CTU assesses the intrusion was partly orchestrated by the open-source agentic offensive frameworks CyberStrikeAI and Cairn; three more related incidents were found in Sophos telemetry.",
      "The chain relied on legitimate SQL Server features: granting xp_cmdshell rights, sqlcmd and linked servers for lateral movement.",
      "The attacker probed Azure IMDS and managed identity endpoints, likely to pivot from the application into the cloud control plane.",
      "Privilege escalation via GodPotato and PrintSpoofer; persistence via SYSTEM scheduled tasks and SQL Agent jobs, plus an attempted ASPX web shell.",
      "The AI-attack indicator was a burst: hundreds of behavioural detections in about three hours."
    ],
    "stats": [
      {
        "value": "~3 h",
        "label": "duration of the active intrusion phase"
      },
      {
        "value": "hundreds",
        "label": "behavioural detections in that time"
      },
      {
        "value": "3",
        "label": "additional related incidents in Sophos telemetry"
      },
      {
        "value": "14",
        "label": "Taegis countermeasures listed in the report"
      }
    ],
    "recommendations": [
      "Find and fix web application flaws (SQL injection, file upload) before attackers do; limit application database identities' privileges.",
      "Disable xp_cmdshell and monitor grants of it, as well as use of linked SQL servers.",
      "Restrict application worker processes' access to Azure IMDS and managed identities on a least-privilege basis.",
      "Treat a sudden burst of detections on one or more systems as a possible sign of an AI-orchestrated attack and escalate immediately."
    ],
    "why_it_matters": "Agentic offensive frameworks have moved from demos to real intrusions: they compress the full chain, from a web flaw to internal lateral movement, into hours, and SOCs must respond at the same pace.",
    "source_note": "The Sophos Counter Threat Unit blog 'Agentic AI framework drives web application attack' was reviewed (dated 8 December 2026 in the Sophos blog feed; the article page shows no date). The AI-orchestration attribution is CTU's assessment based on tempo, ports and artefacts, not direct proof. The victim organisation and its sector are not named. The post does not map MITRE ATT&CK techniques; the portal mapped them from the description."
  }
});
