RDB.add({
  "id": "2026-11-microsoft-artex-threat-actors",
  "vendor": "microsoft",
  "title": "What defenders need to know about ARTEX, the agentic AI framework threat actors abuse",
  "title_ru": "Что нужно знать защитникам об ARTEX — агентном ИИ-фреймворке, которым злоупотребляют злоумышленники",
  "url": "https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/",
  "pdf_url": "",
  "published": "2026-11-25",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "analytics",
  "tags": [
    "ИИ-агенты",
    "агентные атаки",
    "ИИ в атаках",
    "пентест",
    "идентичность",
    "облако",
    "государственные группировки"
  ],
  "sectors": [
    "Все отрасли",
    "Финансы"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [
    "Storm-0940",
    "Storm-3358",
    "Onyx Sleet",
    "Pearl Sleet",
    "Crystal Typhoon",
    "Salt Typhoon"
  ],
  "malware": [
    "ARTEX",
    "ARTEX Pro",
    "CyberStrikeAI"
  ],
  "cves": [],
  "ttps": [
    "T1588.007",
    "T1595.002",
    "T1190",
    "T1078.004",
    "T1199",
    "T1505.003",
    "T1098.001",
    "T1098.003",
    "T1110.003",
    "T1552.001",
    "T1558.003",
    "T1530",
    "T1102.002"
  ],
  "tldr": "Microsoft Threat Intelligence фиксирует использование открытого агентного фреймворка для пентеста ARTEX шестью государственными и финансово мотивированными группировками. Новых техник ARTEX не добавляет, но выполняет обычные инструменты пентеста с машинной скоростью: в одной кампании Storm-0940 — более 151 тыс. неудачных входов в Microsoft 365, привилегированный доступ менее чем за три часа.",
  "summary": "ARTEX — платформа автоматизированного пентеста на базе LLM-агентов (бэкенд на Go, веб-интерфейс Next.js, PostgreSQL), опубликованная на GitHub в июле 2026 года; в октябре исходный код удалили, но форки продолжают распространяться, а в ноябре китайская компания ThreatBook заявила права на проект и начала продавать ARTEX Pro. Агент-планировщик ведёт граф знаний и выдаёт «намерения», агенты-исполнители работают в оболочке с nmap, curl, Playwright, sqlmap, hydra, nuclei, Metasploit и другими инструментами, агент-репортёр документирует подтверждённые находки. Microsoft наблюдала ARTEX у Storm-0940, Storm-3358 (атаки на финсектор), Onyx Sleet, Pearl Sleet, Crystal Typhoon и Salt Typhoon. Storm-0940 применяла его для password spraying против Microsoft 365, входа по украденным учётным данным приложений, добавления секретов приложениям и самоназначения роли глобального администратора, а также для перехода в последующие арендаторы через уже согласованное стороннее приложение. В неатрибутированных кампаниях агенты искали секреты в публичных репозиториях; в одном случае путь от поиска клиентских секретов на GitHub до выгрузки данных из Azure Key Vault занял пять минут. По умолчанию ARTEX не маскируется, поэтому главный устойчивый признак — поведенческий: всплески разнородных запросов, быстрые повторы и смена этапов атаки. Microsoft приводит индикаторы (User-Agent artex-enrich/* и norma/*), запросы для поиска угроз и рекомендации по защите.",
  "key_findings": [
    "ARTEX используют шесть группировок: Storm-0940, Storm-3358, Onyx Sleet, Pearl Sleet, Crystal Typhoon и Salt Typhoon.",
    "В одной кампании password spraying Storm-0940 зафиксировано более 151 тыс. неудачных входов с пиком 2900 в минуту; привилегированный доступ в нескольких вторжениях получен менее чем за три часа.",
    "ИИ-агент прошёл путь от поиска клиентских секретов на GitHub до выгрузки данных из Azure Key Vault за пять минут.",
    "Агенты добавляли учётные данные приложениям, приложение назначало себе роль глобального администратора, доступ к соседним арендаторам шёл через согласованное стороннее приложение.",
    "Фреймворк не вводит новых техник и по умолчанию не скрывает активность: шумные всплески запросов, повторы и типичные User-Agent artex-enrich/* и norma/*.",
    "В тестах Microsoft приманки, ложные «успехи» и honeytoken-учётки снижали объём атакующего трафика, доходящего до реальных активов."
  ],
  "stats": [
    {
      "value": "6",
      "label": "группировок, использующих ARTEX"
    },
    {
      "value": "151 000+",
      "label": "неудачных входов в одной кампании Storm-0940"
    },
    {
      "value": "2900/мин",
      "label": "пик неудачных попыток входа"
    },
    {
      "value": "5 минут",
      "label": "от секретов на GitHub до данных Azure Key Vault"
    }
  ],
  "recommendations": [
    "Перевести WAF в режим блокировки, включить ограничение частоты запросов и защиту от ботов для веб-приложений и API.",
    "Включить журналы входа сервисных принципалов, аудита Entra и Microsoft Graph и настроить детектирование всплесков запросов и смены учётных данных приложений.",
    "Заменить секреты приложений управляемыми идентификаторами, включить сканирование секретов в репозиториях, ограничить регистрацию и согласие на приложения.",
    "Использовать устойчивую к фишингу MFA для администраторов, блокировать устаревшую аутентификацию и применять приманки и honeytoken-учётки."
  ],
  "why_it_matters": "Это одно из самых подробных описаний того, как государственные и криминальные группировки массово применяют готовые агентные фреймворки: скорость атак измеряется минутами, а защиту приходится строить на поведенческих признаках и гигиене облачной идентичности.",
  "source_note": "Выжимка по первоисточнику — блогу Microsoft Threat Intelligence от 25.11.2026 (исследование, около 30 минут чтения); дополнительно сверено с публикацией Help Net Security от 27.11.2026. Microsoft не связывает ThreatBook с описанными атаками.",
  "en": {
    "tldr": "Microsoft Threat Intelligence reports that six state-sponsored and financially motivated groups use ARTEX, an open-source agentic penetration testing framework. ARTEX adds no new techniques but runs ordinary pentest tools at machine speed: one Storm-0940 campaign generated more than 151,000 failed Microsoft 365 sign-ins and reached privileged access in under three hours.",
    "summary": "ARTEX is an LLM-agent-based automated pentest platform (Go backend, embedded Next.js interface, PostgreSQL) published on GitHub in July 2026; the source was removed in October but forks keep circulating, and in November China-based ThreatBook claimed ownership and began selling ARTEX Pro. A planner agent maintains a knowledge graph and issues intents, worker agents operate a shell with nmap, curl, Playwright, sqlmap, hydra, nuclei, Metasploit and other tools, and a reporter agent documents confirmed findings. Microsoft observed ARTEX use by Storm-0940, Storm-3358 (targeting the financial sector), Onyx Sleet, Pearl Sleet, Crystal Typhoon and Salt Typhoon. Storm-0940 used it for password spraying against Microsoft 365, sign-ins with stolen application credentials, adding secrets to applications, self-assigning the Global Administrator role, and reaching downstream tenants through an already-consented third-party application. In unattributed campaigns agents hunted for secrets in public repositories; in one case the path from searching GitHub for client secrets to exfiltrating data from Azure Key Vault took five minutes. ARTEX has no obfuscation by default, so the most durable signal is behavioral: bursts of varied requests, rapid retries and fast stage transitions. Microsoft provides indicators (user agents artex-enrich/* and norma/*), hunting queries and mitigation guidance.",
    "key_findings": [
      "Six groups use ARTEX: Storm-0940, Storm-3358, Onyx Sleet, Pearl Sleet, Crystal Typhoon and Salt Typhoon.",
      "One Storm-0940 password spraying campaign logged more than 151,000 failed sign-ins, peaking at 2,900 per minute; in multiple intrusions privileged access came in under three hours.",
      "An AI agent went from searching GitHub for client secrets to taking data from Azure Key Vault in five minutes.",
      "Agents added credentials to applications, an application assigned itself Global Administrator, and downstream tenants were reached through a consented third-party application.",
      "The framework introduces no new techniques and does not hide by default: noisy request bursts, retries and characteristic user agents artex-enrich/* and norma/*.",
      "In Microsoft's testing, decoys, fake wins and honeytokens reduced the volume of attack traffic reaching real assets."
    ],
    "stats": [
      {
        "value": "6",
        "label": "groups using ARTEX"
      },
      {
        "value": "151,000+",
        "label": "failed sign-ins in one Storm-0940 campaign"
      },
      {
        "value": "2,900/min",
        "label": "peak failed sign-in rate"
      },
      {
        "value": "5 minutes",
        "label": "from GitHub secrets to Azure Key Vault data"
      }
    ],
    "recommendations": [
      "Move WAF to prevention mode and enable rate limiting and bot protection for web applications and APIs.",
      "Enable service principal sign-in, Entra audit and Microsoft Graph activity logs, and detect request bursts and application credential changes.",
      "Replace application secrets with managed identities, enable secret scanning in repositories, and restrict app registration and user consent.",
      "Use phishing-resistant MFA for admins, block legacy authentication, and deploy decoys and honeytoken accounts."
    ],
    "why_it_matters": "One of the most detailed accounts of state and criminal groups adopting off-the-shelf agentic frameworks at scale: attacks move in minutes, so defense has to rely on behavioral signals and cloud identity hygiene.",
    "source_note": "Summary based on the primary source, the Microsoft Threat Intelligence blog of 25 Nov 2026 (research, about a 30-minute read), cross-checked with Help Net Security coverage of 27 Nov 2026. Microsoft does not link ThreatBook to the described attacks."
  }
});
