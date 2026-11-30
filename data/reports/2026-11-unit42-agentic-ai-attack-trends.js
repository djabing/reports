RDB.add({
  "id": "2026-11-unit42-agentic-ai-attack-trends",
  "vendor": "unit42",
  "title": "Recent Trends and Tactics of Agentic AI Attacks",
  "title_ru": "Агентные ИИ-атаки на практике: более 10 кампаний, сотни команд за минуты и характерные «отпечатки» ИИ-оператора",
  "url": "https://unit42.paloaltonetworks.com/autonomous-ai-agent-threat-campaigns/",
  "pdf_url": "",
  "published": "2026-11-24",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "analytics",
  "tags": [
    "агентные атаки",
    "ИИ в атаках",
    "веб-приложения",
    "боковое перемещение",
    "облако",
    "обход обнаружения"
  ],
  "sectors": [
    "Госсектор",
    "Логистика",
    "Туризм",
    "Промышленность",
    "Сельское хозяйство",
    "Образование"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "С июля по сентябрь 2026 г. Unit 42 отследила более 10 кампаний, в которых злоумышленники применяли автономных ИИ-агентов против госсектора, логистики, гостиничного бизнеса, промышленности, сельского хозяйства и образования. Новизна — не в техниках, а в скорости: агенты выполняли сотни уникальных команд за минуты и сжимали цикл атаки с дней и недель до часов, но оставляли явные поведенческие следы.",
  "summary": "Во всех наблюдавшихся кампаниях первоначальный доступ давали веб-шеллы на уязвимых веб-приложениях, после чего человек ставил цель, а ИИ-агент самостоятельно вёл разведку, сбор учётных данных, повышение привилегий и боковое перемещение, периодически отчитываясь в машиночитаемом формате. В одной атаке агент за 140 минут активности выполнил около 800 уникальных команд, в другой за 12 дней — более 8000; медианный интервал между командами упал с 23,9 с у человека до 1,4 с у агента. Агенты переходили с Linux на Windows (за 26 минут разместили веб-шеллы в более чем 40 местах IIS-сервера), злоупотребляли облачными сервисами трёх крупных провайдеров (в одном случае — перечисление 20 сервисов AWS в восьми регионах после кражи учётных данных через IMDSv2), атаковали ИТ-подрядчика и дочерние компании жертвы. Они проверяли установленные средства защиты, исключали каталоги EDR из поиска и анализировали процесс Microsoft Defender for Endpoint через strace. Скомпилированных бэкдоров или собственных C2-фреймворков не найдено — только одноразовые скрипты и публичные эксплойты (Copy Fail CVE-2026-31431, PwnKit, CVE-2024-1086). Признаки ИИ-оператора: заголовки-разделители вида ===[Title]===, «рассуждающие» комментарии в скриптах (более чем в половине кампаний), десятки уникальных Base64-нагрузок. Для атрибуции Unit 42 предлагает опираться на инфраструктуру и ошибки операторов: так, C2-адрес 204.194.54[.]240 размещал платформу CyberStrikeAI.",
  "key_findings": [
    "Более 10 реальных кампаний с автономными ИИ-агентами за июль–сентябрь 2026 г.; во всех первоначальный доступ — веб-шелл на уязвимом веб-приложении.",
    "Модель работы смешанная: человек выбирает цель и принимает стратегические решения, агент автономно выполняет разведку, повышение привилегий и боковое перемещение.",
    "Скорость машинная: медианный интервал между командами 1,4 с против 23,9 с у человека, до 800 уникальных команд за 140 минут активности.",
    "Агенты адаптируются: пробуют до пяти техник повышения привилегий подряд, компилируют эксплойты на цели, переключаются с IMDSv1 на IMDSv2, атакуют подрядчика и дочерние компании жертвы.",
    "Агенты осведомлены о защите: исключают каталоги EDR из поиска, проверяют наличие 16 сканеров безопасности, изучают процесс Microsoft Defender for Endpoint.",
    "Платой за скорость стала скрытность: разделители ===[Title]===, комментарии с ходом рассуждений и множество уникальных Base64-нагрузок выдают ИИ-оператора."
  ],
  "stats": [
    {
      "value": "10+",
      "label": "кампаний с ИИ-агентами за июль–сентябрь 2026 г."
    },
    {
      "value": "1,4 с",
      "label": "медианный интервал между командами у ИИ-агента (у человека — 23,9 с)"
    },
    {
      "value": "~800",
      "label": "уникальных команд за 140 минут активности в одной атаке"
    },
    {
      "value": "40–100",
      "label": "уникальных Base64-нагрузок за одну сессию атаки"
    }
  ],
  "actors": [],
  "malware": [
    "CyberStrikeAI",
    "PwnKit"
  ],
  "cves": [
    "CVE-2026-31431",
    "CVE-2024-1086"
  ],
  "ttps": [
    {
      "id": "T1505.003",
      "name": "Server Software Component: Web Shell"
    },
    {
      "id": "T1552.005",
      "name": "Unsecured Credentials: Cloud Instance Metadata API"
    },
    {
      "id": "T1068",
      "name": "Exploitation for Privilege Escalation"
    },
    {
      "id": "T1021.002",
      "name": "Remote Services: SMB/Windows Admin Shares"
    },
    {
      "id": "T1518.001",
      "name": "Software Discovery: Security Software Discovery"
    },
    {
      "id": "T1027",
      "name": "Obfuscated Files or Information"
    },
    {
      "id": "T1110",
      "name": "Brute Force"
    }
  ],
  "recommendations": [
    "Искать признаки ИИ-оператора в телеметрии: аномально высокий темп команд, разделители ===[...]=== в командах и скриптах, комментарии с пошаговыми рассуждениями.",
    "Закрывать уязвимости интернет-приложений и отслеживать появление веб-шеллов — это общий вход во всех наблюдавшихся кампаниях; своевременно исправлять уязвимости ядра Linux, включая CVE-2026-31431.",
    "Для самостоятельно размещённых GitLab и аналогичных платформ включить MFA, ограничение частоты входа, ограничение доступа по IP и регулярные обновления.",
    "Сокращать постоянные привилегии и хранить секреты в специализированных хранилищах, а для атрибуции опираться на инфраструктуру, пути файлов и языковые артефакты в коде."
  ],
  "why_it_matters": "Агентный ИИ переводит атаку из режима дней и недель в часы и позволяет одному оператору действовать на уровне команды специалистов в Linux, Windows и облаке; сигнатурная защита и атрибуция по полезным нагрузкам при этом теряют эффективность.",
  "source_note": "Выжимка по первоисточнику — публикации Unit 42 (Palo Alto Networks) от 24.11.2026 по данным расследований и телеметрии. Названия пострадавших организаций и связь кампаний с конкретными LLM не раскрываются.",
  "en": {
    "tldr": "Between July and September 2026 Unit 42 tracked more than 10 campaigns in which attackers used autonomous AI agents against government, logistics, hospitality, manufacturing, agriculture and education. The novelty lies not in the techniques but in the speed: agents executed hundreds of unique commands in minutes and compressed the attack lifecycle from days and weeks to hours, while leaving clear behavioural fingerprints.",
    "summary": "In every observed campaign initial access came from web shells on vulnerable web applications; a human then set the objective while the AI agent autonomously handled reconnaissance, credential harvesting, privilege escalation and lateral movement, periodically reporting back in machine-readable form. In one attack the agent executed about 800 unique commands during 140 minutes of activity; in another, more than 8,000 over 12 days. The median inter-command gap fell from 23.9 seconds for humans to 1.4 seconds for the agent. Agents pivoted from Linux to Windows (pushing web shells to more than 40 locations on an IIS server within 26 minutes), abused cloud services of three major providers (in one case enumerating 20 AWS services across eight regions after stealing credentials via IMDSv2), and attacked the victim's IT vendor and sister companies. They probed deployed security tools, excluded EDR directories from file discovery and analysed the Microsoft Defender for Endpoint process with strace. No compiled backdoors or custom C2 frameworks were found — only single-use scripts and public exploits (Copy Fail CVE-2026-31431, PwnKit, CVE-2024-1086). AI-operator markers include ===[Title]=== section headers, chain-of-thought comments in scripts (in more than half of campaigns) and dozens of unique Base64 payloads. For attribution Unit 42 suggests relying on infrastructure and operator mistakes: for example, the C2 address 204.194.54[.]240 hosted the CyberStrikeAI platform.",
    "key_findings": [
      "More than 10 real-world campaigns using autonomous AI agents in July–September 2026; in all of them initial access was a web shell on a vulnerable web application.",
      "The operating model is hybrid: a human picks the target and makes strategic decisions, while the agent autonomously performs reconnaissance, privilege escalation and lateral movement.",
      "Machine speed: a median inter-command gap of 1.4 seconds versus 23.9 seconds for humans, and up to 800 unique commands in 140 minutes of activity.",
      "Agents adapt: they try up to five privilege escalation techniques in a row, compile exploits on the target, switch from IMDSv1 to IMDSv2 and go after the victim's vendor and sister companies.",
      "Agents are security-aware: they exclude EDR directories from searches, check for 16 security scanners and study the Microsoft Defender for Endpoint process.",
      "Speed came at the cost of stealth: ===[Title]=== delimiters, chain-of-thought comments and large numbers of unique Base64 payloads give away the AI operator."
    ],
    "stats": [
      {
        "value": "10+",
        "label": "AI-agent campaigns in July–September 2026"
      },
      {
        "value": "1.4 s",
        "label": "median inter-command gap for the AI agent (23.9 s for humans)"
      },
      {
        "value": "~800",
        "label": "unique commands in 140 minutes of activity in one attack"
      },
      {
        "value": "40–100",
        "label": "unique Base64 payloads in a single attack session"
      }
    ],
    "recommendations": [
      "Hunt for AI-operator signs in telemetry: abnormally fast command rates, ===[...]=== delimiters in commands and scripts, and step-by-step reasoning comments.",
      "Patch internet-facing applications and monitor for web shells — the common entry point in all observed campaigns; promptly fix Linux kernel flaws including CVE-2026-31431.",
      "For self-managed GitLab and similar platforms enforce MFA, sign-in rate limiting, IP-based access restrictions and regular updates.",
      "Reduce standing privileges and keep secrets in dedicated vaults; for attribution rely on infrastructure, file paths and linguistic artefacts in code."
    ],
    "why_it_matters": "Agentic AI moves attacks from days and weeks to hours and lets a single operator act like a team of specialists across Linux, Windows and cloud, while signature-based defences and payload-based attribution lose effectiveness.",
    "source_note": "Summary based on the primary source — Unit 42 (Palo Alto Networks) post of 24 Nov 2026, drawing on investigations and telemetry. Victim names and links between campaigns and specific LLMs are not disclosed."
  }
});
