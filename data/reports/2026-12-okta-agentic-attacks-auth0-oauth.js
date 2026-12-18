RDB.add({
  "id": "2026-12-okta-agentic-attacks-auth0-oauth",
  "vendor": "okta",
  "title": "Agentic attacks target overprivileged clients, insecure OAuth grants",
  "title_ru": "Okta: ИИ-агенты массово сканируют арендаторов Auth0 в поисках небезопасных OAuth-грантов и избыточных прав клиентов",
  "url": "https://www.okta.com/blog/threat-intelligence/agentic-attacks-target/",
  "pdf_url": "",
  "published": "2026-12-16",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "агентные фреймворки атак",
    "OAuth",
    "облачная идентификация",
    "мисконфигурации",
    "автоматизированный пентест",
    "избыточные привилегии"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "pentest2browser",
    "ARTEX"
  ],
  "cves": [],
  "ttps": [
    "T1595.002",
    "T1585.002",
    "T1136.003",
    "T1078.004",
    "T1528",
    "T1555.006",
    "T1484",
    "T1087.004",
    "T1070.009",
    "T1090.002"
  ],
  "tldr": "С конца октября 2026 года Okta наблюдает агрессивную разведку арендаторов Auth0, которую с оценкой «почти наверняка» проводят ИИ-агенты мультиагентных фреймворков автоматизированного пентеста. Агенты регистрировали учётки в десятках арендаторов, перебирали все потоки аутентификации и как минимум один арендатор полностью скомпрометировали через устаревший Implicit Grant и избыточные права приложений.",
  "summary": "Атакующие использовали агентный инструмент pentest2browser, связанный с ARTEX и продававшийся через Telegram-бота поштучно и пакетами, и адреса на домене pentest2bot[.]ink с «тестовыми» именами (probe, nonexistent, zzz, audit). Проходя каждый поток входа, агенты выясняли настройки арендатора: беспарольный вход, проверку почты, поведение Implicit Grant, обнаружение аномалий и ботов; затем удаляли созданные учётки через curl. В скомпрометированном арендаторе был включён устаревший Implicit Grant — атакующий получил токен Management API для своей учётки; Client Credentials grant был включён у не-M2M-приложения, чьи секреты удалось похитить; ряд веб-приложений имел права, дававшие почти полный административный контроль. Трафик шёл в основном с адресов прокси Webshare. Advisory было разослано клиентам 17 ноября, публичная версия вышла в декабре.",
  "key_findings": [
    "ИИ-агенты проверяют все доступные пути, включая те, которые человек-атакующий пропустил бы.",
    "Регистрация учёток в десятках арендаторов Auth0 позволяла агентам картировать конфигурацию каждого.",
    "Компрометация стала возможной из-за включённого Implicit Grant, Client Credentials у не-M2M-приложения и избыточных прав Management API.",
    "Инструмент pentest2browser продавался через Telegram-бота с оплатой за сканирование.",
    "Агенты удаляли созданные учётные записи вскоре после использования, чтобы скрыть следы."
  ],
  "stats": [
    {
      "value": "десятки",
      "label": "арендаторов Auth0, в которых регистрировались агенты"
    },
    {
      "value": "≥1",
      "label": "арендатор, скомпрометированный полностью"
    },
    {
      "value": "17 ноября 2026",
      "label": "дата первоначального advisory для клиентов Okta"
    }
  ],
  "recommendations": [
    "Перейти с Implicit Grant на Authorization Code с PKCE или отключить его; разрешать Client Credentials только M2M-приложениям, предпочтительно с Private Key JWT.",
    "Ограничить права Management API по принципу наименьших привилегий и убрать read:client_keys, где он не нужен.",
    "Включить проверку почты, блокировать одноразовые и кампанийные домены, хранить журналы Auth0 в SIEM дольше стандартного срока.",
    "Отслеживать всплески регистраций с необычных доменов и удаление учёток вскоре после создания."
  ],
  "why_it_matters": "Автоматизированные агенты делают поиск ошибок конфигурации облачной идентификации дешёвым и массовым, поэтому мисконфигурации, которые раньше «никто не находил», теперь эксплуатируются в масштабе.",
  "source_note": "Блог Okta Threat Intelligence (Mathew Woodyard, Jeremy Kirk), 16.12.2026; advisory для клиентов — 17.11.2026. Точных количественных данных Okta не приводит; полный список IoC доступен клиентам.",
  "en": {
    "tldr": "Since late October 2026 Okta has seen aggressive reconnaissance against Auth0 tenants that it assesses as 'almost certainly' carried out by AI agents from multi-agent automated penetration-testing frameworks. The agents registered accounts in dozens of tenants, exercised every authentication flow and fully compromised at least one tenant via the deprecated Implicit Grant and overprivileged applications.",
    "summary": "The attackers used the agentic tool pentest2browser, associated with ARTEX and sold through a Telegram bot per scan or in bundles, with addresses on the pentest2bot[.]ink domain and probe-style names (probe, nonexistent, zzz, audit). By exercising each sign-in flow, agents learned tenant settings: passwordless login, email verification, Implicit Grant behaviour, anomaly and bot detection; they then deleted the accounts with curl. In the compromised tenant the deprecated Implicit Grant was enabled and the attacker obtained a Management API token for its own account; the Client Credentials grant was enabled on a non-M2M application whose secrets were stolen; and several web applications had scopes giving near-complete admin control. Traffic came mostly from Webshare proxy IPs. The advisory went to customers on 17 November and the public version followed in December.",
    "key_findings": [
      "AI agents try every available path, including ones a human attacker would skip.",
      "Registering accounts in dozens of Auth0 tenants let agents map each tenant's configuration.",
      "The compromise was possible because of an enabled Implicit Grant, Client Credentials on a non-M2M app and overprivileged Management API scopes.",
      "The pentest2browser tool was sold through a Telegram bot priced per scan.",
      "Agents deleted the accounts they created shortly after use to cover their tracks."
    ],
    "stats": [
      {
        "value": "dozens",
        "label": "Auth0 tenants where agents registered accounts"
      },
      {
        "value": "≥1",
        "label": "tenant fully compromised"
      },
      {
        "value": "17 Nov 2026",
        "label": "date of the original advisory to Okta customers"
      }
    ],
    "recommendations": [
      "Move from Implicit Grant to Authorization Code with PKCE or disable it; allow Client Credentials only on M2M apps, preferably with Private Key JWT.",
      "Restrict Management API scopes to least privilege and remove read:client_keys where not needed.",
      "Enable email verification, block disposable and campaign domains, and keep Auth0 logs in a SIEM beyond default retention.",
      "Monitor bursts of sign-ups from unusual domains and accounts deleted soon after creation."
    ],
    "why_it_matters": "Automated agents make hunting for cloud identity misconfigurations cheap and massive, so misconfigurations that 'nobody found' before are now exploited at scale.",
    "source_note": "Okta Threat Intelligence blog (Mathew Woodyard, Jeremy Kirk), 16 Dec 2026; customer advisory 17 Nov 2026. Okta gives no precise counts; the full IoC list is available to customers."
  }
});
