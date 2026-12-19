RDB.add({
  "id": "2026-12-bloom-atlas-ai-agents-endpoints",
  "vendor": "bloom",
  "title": "Bloom's Atlas: A Guide to the Uncharted Workspace",
  "title_ru": "Bloom Atlas 2026: ИИ-агенты отдают больше половины shell-команд на корпоративных компьютерах",
  "url": "https://bloom.security/atlas-2026",
  "pdf_url": "",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "tags": [
    "ИИ-агенты",
    "безопасность ИИ-агентов",
    "теневой ИИ",
    "избыточные привилегии",
    "вредоносные скиллы",
    "цепочка поставок ПО"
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
  "ttps": [],
  "tldr": "Стартап Bloom проанализировал телеметрию более 10 000 корпоративных компьютеров за 2026 год: ИИ-агенты работают на 94% из них и отдают больше половины shell-команд. На каждом 14-м компьютере с агентами агент без одобрения человека удалял каталоги, сбрасывал базы данных или перезаписывал общий код.",
  "summary": "Отчёт основан на обезличенных данных за весь 2026 год с более чем 10 000 конечных точек под защитой Bloom (серверы, мобильные устройства и облачные нагрузки не учитывались). Хотя бы один ИИ-агент есть на 94% устройств, а на двух из трёх компьютеров разработчиков ИИ работает одновременно в браузере, настольном приложении и командной строке. Каждая пятая сессия агента идёт с отключёнными запросами подтверждения (среди нетехнических сотрудников — почти каждая третья); на 14% устройств агенты достигали продуктивных Kubernetes- и облачных сред, причём почти на половине из них — без подтверждений. На 10% устройств с агентами агент без подтверждений имеет доступ к секретам. 60% браузерного использования ИИ приходится на личные аккаунты; на каждом пятом корпоративном устройстве сами агенты авторизованы под личными учётными записями, и треть таких сессий обращается к корпоративным репозиториям или учётным данным, а на 59% таких устройств учётные данные находились в сессии открытым текстом. Дополнения (скиллы, плагины, MCP-серверы) есть на 85% устройств; два из пяти скиллов и треть плагинов — из непроверенных источников, 23,4% сторонних скиллов велят агенту загрузить или выполнить дополнительный код. В среднем агент ставит 70 пакетов в месяц (350 на машинах разработчиков), более четырёх из пяти установок — без одобрения человека, а 8% пакетов, которые агенты пытались установить, не существовали в реестре.",
  "key_findings": [
    "ИИ-агенты стали основным источником shell-команд: на них приходится более половины команд на корпоративных компьютерах.",
    "На каждом 14-м компьютере с агентами агент без одобрения человека удалял каталоги, сбрасывал базы данных или делал force-push поверх общего кода.",
    "Личные аккаунты выводят ИИ из-под корпоративного контроля: треть сессий агентов под личными учётными записями обращается к корпоративным репозиториям или секретам.",
    "Сторонние дополнения — канал цепочки поставок: 23,4% скиллов требуют загрузить или выполнить код, 38,5% — обратиться к внешнему адресу.",
    "8% пакетов, которые агенты пытались установить, отсутствовали в реестре — это открывает путь для атак с регистрацией «галлюцинированных» имён пакетов."
  ],
  "stats": [
    {
      "value": "94%",
      "label": "корпоративных компьютеров с хотя бы одним ИИ-агентом"
    },
    {
      "value": "1 из 14",
      "label": "устройств с агентами — разрушительные действия без одобрения"
    },
    {
      "value": "59%",
      "label": "устройств с агентами под личными аккаунтами — секреты открытым текстом"
    },
    {
      "value": "8%",
      "label": "устанавливаемых агентами пакетов не существуют в реестре"
    }
  ],
  "recommendations": [
    "Проверять не только инвентарь установленного ИИ, но и фактические действия агентов на устройствах.",
    "Проверять ИИ-ПО до допуска и управлять источниками скиллов, плагинов и MCP-серверов так же строго, как правилами межсетевого экрана.",
    "Сверять каждое действие агента с намерением пользователя и перенаправлять агента вместо полной остановки работы.",
    "Считать каждую новую версию ИИ-инструмента новым ПО и объяснять сотрудникам решения о блокировке, чтобы не провоцировать обходные пути."
  ],
  "why_it_matters": "Отчёт даёт редкие измерения того, что ИИ-агенты реально делают на рабочих местах: значительная часть действий с высокими правами идёт без контроля человека и вне корпоративной идентификации.",
  "source_note": "Сайт bloom.security недоступен из среды сборщика; выжимка составлена по пресс-релизу (FinanceWire/webdisclosure.com, 14.12.2026), SiliconANGLE и Help Net Security. Выборка — только клиенты Bloom, что авторы признают в методологии; сами авторы подчёркивают, что это не отчёт об угрозах.",
  "en": {
    "tldr": "Startup Bloom analysed 2026 telemetry from more than 10,000 corporate endpoints: AI agents run on 94% of them and issue more than half of shell commands. On one in 14 agentic endpoints an agent deleted directories, dropped databases or overwrote shared code without human approval.",
    "summary": "The report draws on anonymised data collected throughout 2026 from more than 10,000 Bloom-protected endpoints (servers, mobile devices and cloud workloads excluded). At least one AI agent runs on 94% of endpoints, and on two in three developer machines AI runs in the browser, desktop app and command line at once. One agent session in five runs with approval prompts disabled (nearly one in three among non-technical staff); agents reached production Kubernetes or cloud environments on 14% of endpoints, nearly half of them without prompts. On 10% of agentic endpoints an agent runs without prompts while able to reach secrets. 60% of browser-based AI use is on personal accounts; on one corporate endpoint in five the agents themselves sign in with personal accounts, a third of those sessions reach corporate repositories or credentials, and on 59% of such endpoints credentials sat in the session in cleartext. Add-ons (skills, plugins, MCP servers) are present on 85% of endpoints; two in five skills and a third of plugins come from unverified sources, and 23.4% of third-party skills tell the agent to download or run more code. The average agent installs 70 packages a month (350 on developer endpoints), more than four in five installs happen without human approval, and 8% of packages agents tried to install did not exist on the registry.",
    "key_findings": [
      "AI agents have become the main source of shell commands, issuing more than half of commands on corporate endpoints.",
      "On one in 14 agentic endpoints an agent wiped a directory, dropped a database or force-pushed over shared code without approval.",
      "Personal accounts take AI outside corporate control: a third of agent sessions under personal accounts reach corporate repositories or secrets.",
      "Third-party add-ons are a supply-chain channel: 23.4% of skills instruct the agent to download or run code and 38.5% to contact an outside endpoint.",
      "8% of packages agents tried to install did not exist on the registry, opening the door to attacks that register hallucinated package names."
    ],
    "stats": [
      {
        "value": "94%",
        "label": "corporate endpoints with at least one AI agent"
      },
      {
        "value": "1 in 14",
        "label": "agentic endpoints with destructive actions without approval"
      },
      {
        "value": "59%",
        "label": "endpoints with personal-account agents exposing cleartext credentials"
      },
      {
        "value": "8%",
        "label": "of agent-installed packages did not exist on the registry"
      }
    ],
    "recommendations": [
      "Look past the installed AI inventory and verify what agents actually do on endpoints.",
      "Vet AI software before approval and manage sources of skills, plugins and MCP servers as strictly as firewall rules.",
      "Check every agent action against user intent and steer agents back on track instead of halting work.",
      "Treat each new AI tool version as new software and explain blocking decisions to employees so they do not seek workarounds."
    ],
    "why_it_matters": "The report offers rare measurements of what AI agents actually do on workstations: many high-privilege actions happen without human oversight and outside corporate identity.",
    "source_note": "bloom.security was unreachable from the collector environment; the summary is based on the press release (FinanceWire/webdisclosure.com, 14 December 2026), SiliconANGLE and Help Net Security. The sample covers Bloom customers only, as the methodology acknowledges; the authors stress it is not a threat report."
  }
});
