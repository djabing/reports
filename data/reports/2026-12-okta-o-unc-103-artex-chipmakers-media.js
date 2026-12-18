RDB.add({
  "id": "2026-12-okta-o-unc-103-artex-chipmakers-media",
  "vendor": "okta",
  "title": "State-aligned ARTEX operator targets chipmakers and newsmakers",
  "title_ru": "Okta: связанный с интересами КНР кластер O-UNC-103 с помощью ARTEX атакует полупроводниковую отрасль и СМИ через Okta и Auth0",
  "url": "https://www.okta.com/blog/threat-intelligence/state-aligned-artex-operator-targets-chipmakers-and-newsmakers/",
  "pdf_url": "",
  "published": "2026-12-17",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "ARTEX",
    "агентные фреймворки атак",
    "кибершпионаж",
    "облачная идентификация",
    "OAuth",
    "кража токенов"
  ],
  "sectors": [
    "Полупроводники и производство",
    "СМИ",
    "Госсектор",
    "Телеком",
    "Добывающая промышленность"
  ],
  "regions": [
    "США",
    "Великобритания"
  ],
  "actors": [
    "O-UNC-103"
  ],
  "malware": [
    "ARTEX"
  ],
  "cves": [],
  "ttps": [
    "T1595",
    "T1136.003",
    "T1078.004",
    "T1528",
    "T1552",
    "T1098",
    "T1550.001",
    "T1556.006"
  ],
  "tldr": "Okta описала кластер O-UNC-103, который с помощью агентных фреймворков, включая ARTEX, атакует американские полупроводниковые компании, СМИ США и Великобритании, регуляторов и аналитические центры. Okta оценивает связь кластера с интересами КНР как «вероятную» (55–80%); ко всем парольным взломам привели учётные записи без обязательной MFA.",
  "summary": "Разведка включала картирование провайдеров идентификации и их связей, регистрацию фиктивных учётных записей через самостоятельную регистрацию с одноразовыми адресами mail[.]tm и «тестовыми» именами, проверку мисконфигураций OAuth 2.0 (открытые редиректы, слабые типы грантов, отсутствие проверки подписи JWT); в одном случае разведка шла 36 часов до первого входа. Масштабного фишинга, подбора и распыления паролей против Okta и Auth0 не наблюдалось: агенты использовали уже добытые секреты — пароли сервисных учёток AD, статические API-токены, сессионные токены и секреты M2M-клиентов. Закрепившись, они создавали пользователей, сбрасывали пароли и факторы MFA привилегированных учёток, читали секреты OAuth-клиентов и в одном случае аутентифицировались от имени десятков сервисных клиентов, а затем назначали себе доступ к Office 365, облачным консолям, CI/CD, базам данных и VPN. Okta отмечает пересечения TTP с описанной CrowdStrike VAPOR PANDA и общие IP с отчётами Wiz, но конкретной структуре кластер не приписывает.",
  "key_findings": [
    "Цели находятся на стыке ИИ-процессоров, полупроводников, федерального регулирования США и освещающих их СМИ.",
    "Все взломы с паролем пришлись на учётные записи, для которых политика не требовала MFA.",
    "Вместо массового фишинга агенты использовали ранее украденные секреты сервисных учёток, API-токены и секреты M2M-клиентов.",
    "Разведка через самостоятельную регистрацию с одноразовой почтой mail[.]tm даёт защитникам ранний сигнал атаки.",
    "Неудачные попытки доступа к неназначенным приложениям создают возможности для детектирования."
  ],
  "stats": [
    {
      "value": "55–80%",
      "label": "вероятность связи с интересами КНР по шкале Okta («likely»)"
    },
    {
      "value": "36 часов",
      "label": "разведки до первого доступа в одном из вторжений"
    },
    {
      "value": "десятки",
      "label": "сервисных клиентов, от имени которых атакующий аутентифицировался в одном случае"
    }
  ],
  "recommendations": [
    "Требовать MFA, в том числе фишингоустойчивую, для всех учётных записей, включая сервисные; заменить долгоживущие секреты на OAuth-интеграции с ограничением по IP.",
    "Блокировать или детектировать самостоятельную регистрацию с одноразовых доменов, включая mail[.]tm.",
    "Привязывать токены к клиенту (DPoP) и ограничивать сетевые зоны для статических API-токенов.",
    "Требовать повторной аутентификации для чувствительных административных действий и отслеживать аномальный доступ к приложениям."
  ],
  "why_it_matters": "Агентные фреймворки позволяют шпионским группам системно перебирать мисконфигурации облачных систем идентификации; отчёт показывает, что базовая гигиена — MFA для всех учёток и отказ от статических секретов — остаётся решающей.",
  "source_note": "Блог Okta Threat Intelligence (Alex Tilley, Brett Winterford, Katie Nickels), 17.12.2026. Связь с КНР — вероятностная оценка Okta; IoC доступны только контактам по безопасности клиентов Okta.",
  "en": {
    "tldr": "Okta describes O-UNC-103, a cluster using agentic frameworks including ARTEX against US semiconductor firms, US and UK media, regulators and think tanks. Okta rates its alignment with PRC interests as 'likely' (55-80%); every password-based intrusion involved accounts without an MFA requirement.",
    "summary": "Reconnaissance included mapping identity providers and their connections, registering fake accounts through self-service sign-up with mail[.]tm disposable addresses and probe-style names, and testing OAuth 2.0 misconfigurations (open redirects, weak grant types, missing JWT signature validation); in one case reconnaissance ran for 36 hours before first access. No large-scale phishing, credential stuffing or password spraying against Okta and Auth0 was seen: agents used previously obtained secrets such as AD service account passwords, static API tokens, session tokens and M2M client secrets. Once inside, they created users, reset passwords and MFA factors on privileged accounts, read OAuth client secrets and in one case authenticated as dozens of service clients, then assigned themselves access to Office 365, cloud consoles, CI/CD, databases and VPNs. Okta notes TTP overlap with CrowdStrike's VAPOR PANDA and shared IPs with Wiz reporting but does not attribute the cluster to a specific entity.",
    "key_findings": [
      "Targets sit at the intersection of AI processors, semiconductors, US federal regulation and the media covering them.",
      "Every password-based intrusion involved accounts whose policy did not require MFA.",
      "Instead of mass phishing, agents used previously stolen service account secrets, API tokens and M2M client secrets.",
      "Reconnaissance through self-service sign-up with mail[.]tm disposable email gives defenders an early warning signal.",
      "Failed attempts to access unassigned apps create detection opportunities."
    ],
    "stats": [
      {
        "value": "55–80%",
        "label": "likelihood of PRC alignment on Okta's scale ('likely')"
      },
      {
        "value": "36 hours",
        "label": "of reconnaissance before first access in one intrusion"
      },
      {
        "value": "dozens",
        "label": "service clients the attacker authenticated as in one case"
      }
    ],
    "recommendations": [
      "Require MFA, ideally phishing-resistant, for all accounts including service accounts; replace long-lived secrets with IP-restricted OAuth integrations.",
      "Block or detect self-service sign-ups from disposable domains, including mail[.]tm.",
      "Bind tokens to the client (DPoP) and restrict network zones for static API tokens.",
      "Require step-up authentication for sensitive admin actions and monitor anomalous application access."
    ],
    "why_it_matters": "Agentic frameworks let espionage groups systematically work through misconfigurations in cloud identity systems; the report shows that basic hygiene, MFA on every account and no static secrets, remains decisive.",
    "source_note": "Okta Threat Intelligence blog (Alex Tilley, Brett Winterford, Katie Nickels), 17 Dec 2026. The PRC link is Okta's probabilistic assessment; IoCs are available only to Okta customer security contacts."
  }
});
