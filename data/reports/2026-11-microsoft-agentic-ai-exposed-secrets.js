RDB.add({
  "id": "2026-11-microsoft-agentic-ai-exposed-secrets",
  "vendor": "microsoft",
  "title": "Threat actors use agentic AI tooling to find and abuse exposed secrets",
  "title_ru": "Microsoft: злоумышленники с агентным ИИ ищут утёкшие секреты на GitHub и атакуют облака",
  "url": "https://www.microsoft.com/en-us/security/blog/2026/11/05/threat-actors-use-agentic-ai-tooling-to-find-and-abuse-exposed-secrets/",
  "pdf_url": null,
  "published": "2026-11-05",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "агентные атаки",
    "утечка секретов",
    "облачная идентификация",
    "OAuth",
    "наступательный ИИ"
  ],
  "sectors": [
    "Облачные сервисы",
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "ARTEX"
  ],
  "cves": [],
  "ttps": [
    "T1593.003",
    "T1552.001",
    "T1078.004",
    "T1528",
    "T1555.006",
    "T1651",
    "T1530",
    "T1090.003"
  ],
  "tldr": "Microsoft Threat Intelligence с августа 2026 года наблюдает, как агентный фреймворк ARTEX массово ищет в публичных репозиториях GitHub утёкшие секреты — учётные данные приложений и API-ключи ИИ-сервисов — и сразу использует их для атак на Entra ID и Azure. В одном случае от поиска секрета до выгрузки данных из Azure Key Vault прошло пять минут.",
  "summary": "Агенты отправляли большие объёмы поисковых запросов к GitHub с названием целевой организации и ключевыми словами о секретах, облачных сервисах и ИИ-провайдерах. Первые успешные входы сервисных принципалов зафиксированы 28 октября 2026 года, главным образом с 199.19.77[.]84 и выходного узла Tor 199.19.77[.]18. Далее — сбор ключей учётных записей хранения, настроек App Service, строк подключения, учётных данных AKS; картирование подписок, разрешений и развёртываний моделей; доступ к SharePoint и OneDrive и поиск через Microsoft Graph; получение токенов OAuth-приложений, кража секретов Key Vault, поиск секретов в Azure DevOps и выполнение команд на ВМ через Run Command. В ряде случаев скомпрометированный секрет мультитенантного приложения у поставщика использовался против клиентских арендаторов. Агенты целенаправленно искали API-ключи ИИ-провайдеров и пытались проверить украденные ресурсы Azure AI. Агент адаптировался к ошибкам: повторял неудачные запросы ARM с исправленной версией API через 28–80 секунд. Атакующие меняют IP и отпечатки, поэтому сетевых блокировок недостаточно.",
  "key_findings": [
    "Агентный ИИ автоматизирует всю цепочку — поиск секретов на GitHub, вход, разведку облака и кражу данных — с минимальным участием оператора.",
    "Скорость критична: в одном случае от поиска client secret до эксфильтрации из Azure Key Vault прошло пять минут.",
    "Секрет мультитенантного приложения, украденный у поставщика, позволил атаковать десятки приложений в нескольких клиентских арендаторах.",
    "API-ключи ИИ-провайдеров и ресурсы Azure AI стали отдельной целью — для злоупотребления вычислениями и поддержки атак.",
    "Агент сам исправлял ошибочные запросы (подбирал версию API за 28–80 секунд), что делает его поведение похожим на поведение человека, но с машинной скоростью."
  ],
  "stats": [
    {
      "value": "5 мин",
      "label": "от поиска секрета на GitHub до кражи из Key Vault"
    },
    {
      "value": "с августа 2026",
      "label": "наблюдается массовый поиск секретов агентами"
    },
    {
      "value": "десятки",
      "label": "приложений в нескольких арендаторах затронуты"
    },
    {
      "value": "28–80 с",
      "label": "на самоисправление неудачного запроса агентом"
    }
  ],
  "recommendations": [
    "Не хранить секреты в коде и публичных репозиториях; включить защиту от push с секретами и считать любой опубликованный секрет скомпрометированным даже после удаления.",
    "Перевести OAuth-приложения с секретов на управляемые идентификаторы, ограничить срок жизни секретов и права сервисных принципалов.",
    "Отслеживать аномалии: один IP входит в три и более сервисных принципала, одно приложение за короткое время запрашивает токены к ARM, Key Vault, Storage и Graph.",
    "При компрометации отозвать сессии и токены, удалить секреты и сертификаты приложений и сменить всё содержимое доступных им Key Vault."
  ],
  "why_it_matters": "Утёкшие секреты, которые раньше годами лежали незамеченными, теперь находят и используют агенты за минуты — окно между утечкой и атакой практически исчезло.",
  "source_note": "Блог Microsoft Security (Microsoft Threat Intelligence и Microsoft Security Research), 05.11.2026. Активность не атрибутирована конкретной группировке.",
  "en": {
    "tldr": "Since August 2026 Microsoft Threat Intelligence has seen the ARTEX agentic framework mass-searching public GitHub repositories for exposed secrets (application credentials and AI service API keys) and immediately using them against Entra ID and Azure. In one case it took five minutes from the secret search to data exfiltration from Azure Key Vault.",
    "summary": "The agents issued large volumes of GitHub search queries combining a target organisation's name with keywords for secrets, cloud services and AI providers. The first successful service principal sign-ins were seen on 28 October 2026, mainly from 199.19.77[.]84 and the Tor exit node 199.19.77[.]18. Follow-on activity included harvesting storage account keys, App Service settings, connection strings and AKS credentials; mapping subscriptions, permissions and model deployments; accessing SharePoint and OneDrive and searching via Microsoft Graph; obtaining OAuth app tokens, stealing Key Vault secrets, searching Azure DevOps for secrets and running commands on VMs via Run Command. In some cases a multitenant application secret compromised at the vendor was used against downstream tenants. The agents specifically sought AI provider API keys and tried to validate stolen Azure AI resources. The agent adapted to errors, retrying failed ARM requests with a corrected API version within 28-80 seconds. Attackers rotate IPs and fingerprints, so network blocking alone is insufficient.",
    "key_findings": [
      "Agentic AI automates the whole chain (GitHub secret discovery, sign-in, cloud reconnaissance and data theft) with minimal operator involvement.",
      "Speed is critical: in one case five minutes passed from a client secret search to exfiltration from Azure Key Vault.",
      "A multitenant application secret stolen from a vendor enabled attacks on dozens of applications across several customer tenants.",
      "AI provider API keys and Azure AI resources became a target in their own right, for compute abuse and attack support.",
      "The agent corrected failed requests itself (finding the right API version in 28-80 seconds), behaving like a human but at machine speed."
    ],
    "stats": [
      {
        "value": "5 min",
        "label": "from GitHub secret search to Key Vault theft"
      },
      {
        "value": "since Aug 2026",
        "label": "mass secret searching by agents observed"
      },
      {
        "value": "dozens",
        "label": "of applications across several tenants affected"
      },
      {
        "value": "28-80 s",
        "label": "for the agent to self-correct a failed request"
      }
    ],
    "recommendations": [
      "Keep secrets out of code and public repositories, enable push protection, and treat any published secret as compromised even after removal.",
      "Move OAuth apps from secrets to managed identities, limit secret lifetimes and service principal permissions.",
      "Watch for anomalies: one IP authenticating to three or more service principals, or one app requesting tokens for ARM, Key Vault, Storage and Graph in a short window.",
      "After compromise, revoke sessions and tokens, remove app secrets and certificates, and rotate everything in Key Vaults those apps could read."
    ],
    "why_it_matters": "Leaked secrets that once lay unnoticed for years are now found and used by agents within minutes; the window between leak and attack has practically disappeared.",
    "source_note": "Microsoft Security blog (Microsoft Threat Intelligence and Microsoft Security Research), 5 November 2026. The activity is not attributed to a named actor."
  }
});
