RDB.add({
  "id": "2026-11-google-llmjacking",
  "vendor": "google",
  "title": "The Rise of LLMJacking: How Threat Actors Monetize Compromised Cloud and Model Resources",
  "title_ru": "LLMJacking: как злоумышленники монетизируют украденный доступ к облачным ИИ-моделям",
  "url": "https://cloud.google.com/blog/topics/threat-intelligence/llmjacking-monetizing-compromised-cloud-models",
  "pdf_url": "",
  "published": "2026-11-02",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "безопасность ИИ",
    "стоимость ИИ",
    "облако",
    "учётные данные",
    "секреты",
    "киберпреступность",
    "андеграунд"
  ],
  "sectors": [
    "Финансы",
    "Ритейл",
    "ИТ",
    "Транспорт"
  ],
  "regions": [
    "Северная Америка",
    "Южная Америка",
    "Азия"
  ],
  "tldr": "Mandiant в 2026 г. расследовала несколько инцидентов LLMJacking — захвата корпоративного доступа к LLM в облаках: мошеннические расходы превышали $100 000 в день, а у отдельных организаций накапливались до $1 млн. GTIG фиксирует разделение труда между теми, кто получает доступ, и операторами «LLM-миксеров», перепродающих украденные квоты подписчикам.",
  "summary": "Пострадали организации финансов, ритейла, технологий и транспорта в Северной и Южной Америке и АТР. Основной вектор первичного доступа — утёкшие или украденные облачные токены: IAM-ключи, ключи сервисных аккаунтов, GitHub PAT, сессионные токены; также сканировались открытые эндпоинты Ollama и собирались ключи LLM API из публичных репозиториев с проверкой запросами max_tokens=1. UNC6993 через неверно настроенный ключ сервисного аккаунта получил доступ к LLM API и размещал страницу кражи токена сессии под видом портала; за короткое время он набрал более $100 000 счетов. Злоумышленники повышали привилегии через создание токенов сервисных аккаунтов, создавали IAM-учётки, внедряли SSH-ключи в метаданные ВМ, а один кластер эксплуатировал уязвимость CVE-2026-40217 в шлюзе LiteLLM, превращая виртуальные ключи в PROXY_ADMIN. Монетизация — включение платных моделей, стратегия «сжечь и сменить» сервисные аккаунты, GPU-инстансы, собственные прокси (персона D1337-KAIROS) и перепродажа через new-api, gcli2api, ai-relay и экосистему newapi[.]pro. Злоумышленник, питавший украденными ключами сервис jet-night.com, менее чем за 8 часов выполнил свыше 500 000 вызовов API, а сервис переложил на жертву почти $1 млн затрат; он предлагает безлимит примерно за $60 в месяц против обычных $100–250.",
  "key_findings": [
    "В отличие от криптоджекинга, LLMJacking даёт резкие всплески расходов за часы — до $100 000+ в сутки.",
    "Во многих инцидентах сервисы LLM даже не были включены у жертвы: атакующие включали их сами через украденные ключи.",
    "Сложилась специализация: брокеры доступа передают проверенные ключи операторам LLM-миксеров, которые перепродают квоты.",
    "Целью становится и промежуточное ПО маршрутизации моделей — пример: CVE-2026-40217 в LiteLLM.",
    "GTIG ожидает, что LLMJacking будет вытеснять криптоджекинг из-за более быстрой и маржинальной монетизации."
  ],
  "stats": [
    {
      "value": "$100 000+",
      "label": "мошеннических расходов за один день"
    },
    {
      "value": "$1 млн",
      "label": "накопленные расходы у отдельных организаций"
    },
    {
      "value": "500 000+",
      "label": "вызовов LLM API менее чем за 8 часов (ключи для jet-night.com)"
    },
    {
      "value": "~$60/мес.",
      "label": "безлимитный тариф сервиса на украденных ключах"
    }
  ],
  "actors": [
    "UNC6993"
  ],
  "malware": [],
  "cves": [
    "CVE-2026-40217"
  ],
  "ttps": [
    {
      "id": "T1078.004",
      "name": "Valid Accounts: Cloud Accounts"
    },
    {
      "id": "T1552.001",
      "name": "Unsecured Credentials: Credentials In Files"
    },
    {
      "id": "T1213.003",
      "name": "Data from Information Repositories: Code Repositories"
    },
    {
      "id": "T1098.001",
      "name": "Account Manipulation: Additional Cloud Credentials"
    },
    {
      "id": "T1098.004",
      "name": "Account Manipulation: SSH Authorized Keys"
    },
    {
      "id": "T1136.003",
      "name": "Create Account: Cloud Account"
    },
    {
      "id": "T1550.001",
      "name": "Use Alternate Authentication Material: Application Access Token"
    },
    {
      "id": "T1496.004",
      "name": "Resource Hijacking: Cloud Service Hijacking"
    }
  ],
  "recommendations": [
    "Считать включение сервисов LLM (Bedrock, Gemini API, Azure Cognitive Services) без согласования критическим событием и запрещать доступ к ним всем, кому он не нужен.",
    "Хранить ключи в менеджере секретов с автоматической ротацией, сканировать репозитории на секреты и ограничивать ключи API по моделям, средам и лимитам.",
    "Задать квоты и бюджетные лимиты на LLM-сервисы, отслеживать в журналах аудита микро-запросы вроде max_tokens=1 и попытки отключить журналирование вызовов моделей.",
    "Своевременно патчить шлюзы маршрутизации моделей (LiteLLM и др.) и включать Data Access-журналы для инференса."
  ],
  "why_it_matters": "По мере внедрения дорогих моделей и агентных сценариев украденный облачный ключ превращается в прямой финансовый ущерб за часы, а вокруг этого уже сложился теневой рынок перепродажи.",
  "source_note": "Выжимка по первоисточнику — публикации Google Threat Intelligence Group/Mandiant от 02.11.2026. Суммы ущерба приведены по отдельным инцидентам, общей статистики нет.",
  "en": {
    "tldr": "In 2026 Mandiant investigated several LLMJacking incidents — hijacking of enterprise access to cloud LLMs — with fraudulent charges exceeding $100,000 in a single day and cumulative charges reaching $1 million at some organisations. GTIG sees a division of labour between initial access actors and operators of 'LLM Mixers' that resell stolen quotas to subscribers.",
    "summary": "Victims were in financial services, retail, technology and transportation across North America, South America and Asia Pacific. The dominant initial access vector is exposed or stolen cloud tokens: IAM keys, service account keys, GitHub PATs and session tokens; actors also scanned for exposed Ollama endpoints and harvested LLM API keys from public repositories, validating them with max_tokens=1 requests. UNC6993 used a misconfigured service account key to gain LLM API access and hosted a session-token theft page posing as a portal, quickly accumulating over $100,000 in charges. Actors escalated privileges via service account token creation, created IAM accounts, injected SSH keys into VM metadata, and one cluster exploited CVE-2026-40217 in a LiteLLM gateway to turn virtual keys into PROXY_ADMIN. Monetisation included enabling premium models, a 'burn and rotate' service account strategy, GPU instances, own proxies (the D1337-KAIROS persona) and resale through new-api, gcli2api, ai-relay and the newapi[.]pro ecosystem. An actor powering the jet-night.com service with stolen keys ran over 500,000 API calls in under 8 hours, and the service passed nearly $1 million in costs to the victim; it offers an unlimited plan for about $60 a month versus a typical $100-250.",
    "key_findings": [
      "Unlike cryptojacking, LLMJacking produces sharp cost spikes within hours — over $100,000 per day.",
      "In many incidents LLM services were not even enabled at the victim; attackers enabled them using stolen keys.",
      "Specialisation has emerged: access brokers hand validated keys to LLM Mixer operators who resell the quotas.",
      "Model routing middleware is also a target, e.g. CVE-2026-40217 in LiteLLM.",
      "GTIG expects LLMJacking to displace cryptojacking thanks to faster, higher-margin monetisation."
    ],
    "stats": [
      {
        "value": "$100,000+",
        "label": "fraudulent charges in a single day"
      },
      {
        "value": "$1 million",
        "label": "cumulative charges at some organisations"
      },
      {
        "value": "500,000+",
        "label": "LLM API calls in under 8 hours (keys powering jet-night.com)"
      },
      {
        "value": "~$60/month",
        "label": "unlimited plan of a service running on stolen keys"
      }
    ],
    "recommendations": [
      "Treat unapproved enablement of LLM services (Bedrock, Gemini API, Azure Cognitive Services) as a critical event and deny access to everyone who does not need it.",
      "Keep keys in a secrets manager with automatic rotation, scan repositories for secrets and scope API keys by model, environment and usage limits.",
      "Set quotas and budget caps on LLM services, monitor audit logs for micro-requests such as max_tokens=1 and attempts to disable model invocation logging.",
      "Patch model routing gateways (LiteLLM and others) promptly and enable Data Access logs for inference."
    ],
    "why_it_matters": "As expensive models and agentic workflows are deployed, a stolen cloud key turns into direct financial loss within hours, and an underground resale market has already formed around it.",
    "source_note": "Summary based on the primary source — Google Threat Intelligence Group/Mandiant post of 2 Nov 2026. Loss figures refer to individual incidents; no aggregate statistics are given."
  }
});
