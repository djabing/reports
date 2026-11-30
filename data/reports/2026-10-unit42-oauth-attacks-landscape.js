RDB.add({
  "id": "2026-10-unit42-oauth-attacks-landscape",
  "vendor": "unit42",
  "title": "The Current Landscape of OAuth Attacks",
  "title_ru": "Атаки на OAuth: кража токенов обходит MFA и переживает смену пароля — обзор Unit 42",
  "url": "https://unit42.paloaltonetworks.com/current-landscape-oauth-attacks/",
  "pdf_url": "",
  "published": "2026-10-22",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "phishing",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "OAuth",
    "фишинг",
    "угон аккаунтов",
    "идентичность",
    "ИИ в атаках",
    "обход обнаружения"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "С распространением MFA атакующие переключаются с кражи паролей на кражу OAuth-токенов: жертва честно проходит аутентификацию и MFA, а злоумышленник получает долгоживущий токен, который переживает смену пароля. Unit 42 систематизирует OAuth-фишинг в три класса — угон учётной записи, угон разрешений и вредоносное перенаправление — и показывает, как PhaaS-шаблоны и LLM ускоряют такие кампании.",
  "summary": "OAuth-атаки происходят на уровне авторизации, после аутентификации пользователя, поэтому украденные токены доступа и обновления обходят MFA, сохраняются после сброса пароля и дают устойчивый доступ. Угон учётной записи реализуется через злоупотребление device authorization flow (жертву просят ввести код атакующего на настоящей странице входа) или через кражу кода авторизации с помощью redirect_uri легитимных приложений. Угон разрешений строится на экранах согласия: приложения с расплывчатыми названиями вроде «Security App» или с подменой бренда запрашивают избыточные права. Вредоносное перенаправление использует доверие к доменам провайдеров идентификации — в том числе через намеренно вызванные ошибки OAuth (prompt=none), описанные Microsoft в марте 2026 г. Unit 42 также описывает уязвимости классов Cross-User OAuth Session Fixation, Cross-Tenant Client ID Confusion и Cross-Connector OAuth Account Takeover. Фишинговые страницы перешли к динамической расшифровке нагрузки (AES-GCM через Cloudflare Workers), снятию отпечатков среды и петлям debugger против анализа; одни и те же шаблоны и токены антибот-защиты встречаются в разных кампаниях, что указывает на PhaaS-экосистему; часть страниц, по признакам, сгенерирована LLM. Расширение экосистемы OAuth (например, сторонние OAuth-клиенты Cloudflare с июня 2026 г.) создаёт новые поверхности согласия с большим радиусом поражения.",
  "key_findings": [
    "Токены OAuth обходят MFA (жертва уже прошла её) и не отзываются при смене пароля; токены обновления позволяют выпускать новые токены доступа днями и месяцами.",
    "Три класса OAuth-фишинга: угон учётной записи (device code и кража кода авторизации), угон разрешений (согласие на вредоносное приложение) и вредоносное перенаправление через домены провайдеров идентификации.",
    "Уязвимости архитектуры OAuth-as-a-service — Cross-Tenant Client ID Confusion и Cross-Connector OAuth Account Takeover — тем опаснее, чем дольше живёт токен.",
    "Фишинговые страницы используют расшифровку нагрузки в браузере, детект песочниц и инструментов разработчика, а общие шаблоны и токены указывают на арендуемую PhaaS-инфраструктуру.",
    "LLM помогают быстро генерировать убедительные локализованные копии брендов и целевые страницы под конкретные организации."
  ],
  "stats": [
    {
      "value": "18,53%",
      "label": "сайтов с OAuth запрашивают права сверх минимально необходимых (по внешнему масштабному исследованию)"
    },
    {
      "value": "3",
      "label": "класса OAuth-фишинга: угон учётной записи, угон разрешений, вредоносное перенаправление"
    },
    {
      "value": "3",
      "label": "класса уязвимостей авторизации, усиливаемых долгоживущими токенами"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    {
      "id": "T1528",
      "name": "Steal Application Access Token"
    },
    {
      "id": "T1566.002",
      "name": "Phishing: Spearphishing Link"
    },
    {
      "id": "T1550.001",
      "name": "Use Alternate Authentication Material: Application Access Token"
    },
    {
      "id": "T1656",
      "name": "Impersonation"
    },
    {
      "id": "T1497",
      "name": "Virtualization/Sandbox Evasion"
    }
  ],
  "recommendations": [
    "Отключить самостоятельное согласие пользователей на сторонние приложения и направлять все запросы через процедуру одобрения администратором; блокировать приложения с расплывчатыми и имитирующими бренд названиями.",
    "Отслеживать события копирования и вставки кодов авторизации и device-кодов из недоверенных источников.",
    "Непрерывно проводить инвентаризацию зарегистрированных приложений и аудит redirect_uri; помещать в карантин приложения с внешними, недавно созданными или неуправляемыми доменами обратного вызова.",
    "Применять принцип наименьших привилегий и единообразно отзывать рискованные выданные разрешения независимо от провайдера идентификации."
  ],
  "why_it_matters": "Внедрение MFA не закрывает угрозу захвата учётных записей: атаки на OAuth происходят после успешной аутентификации и не вызывают срабатываний, завязанных на учётные данные, поэтому защищаться нужно в браузере и в момент авторизации.",
  "source_note": "Выжимка по первоисточнику — аналитической публикации Unit 42 (Palo Alto Networks) от 22.10.2026. Количественных данных о числе кампаний нет; показатель 18,53% Unit 42 приводит по внешнему академическому исследованию.",
  "en": {
    "tldr": "As MFA spreads, attackers are shifting from stealing passwords to stealing OAuth tokens: the victim genuinely completes authentication and MFA, and the attacker obtains a long-lived token that survives a password reset. Unit 42 groups OAuth phishing into three classes — account hijacking, permission hijacking and malicious redirect — and shows how PhaaS templates and LLMs accelerate such campaigns.",
    "summary": "OAuth attacks happen at the authorization layer, after user authentication, so stolen access and refresh tokens bypass MFA, survive password resets and grant durable access. Account hijacking abuses the device authorization flow (the victim is asked to enter the attacker's code on a genuine login page) or steals authorization codes via legitimate applications' redirect_uri. Permission hijacking targets consent screens: apps with vague names such as \"Security App\" or impersonated brands request excessive permissions. Malicious redirects exploit trust in identity provider domains, including deliberately triggered OAuth errors (prompt=none) documented by Microsoft in March 2026. Unit 42 also describes the Cross-User OAuth Session Fixation, Cross-Tenant Client ID Confusion and Cross-Connector OAuth Account Takeover vulnerability classes. Phishing pages have moved to runtime payload decryption (AES-GCM via Cloudflare Workers), environment fingerprinting and debugger loops against analysis; the same templates and anti-bot tokens appear across campaigns, pointing to a PhaaS ecosystem; some pages show signs of LLM generation. The expanding OAuth ecosystem (e.g. Cloudflare's third-party OAuth clients since June 2026) creates new consent surfaces with a large blast radius.",
    "key_findings": [
      "OAuth tokens bypass MFA (the victim has already completed it) and are not revoked by a password reset; refresh tokens can mint new access tokens for days or months.",
      "Three classes of OAuth phishing: account hijacking (device code and authorization code theft), permission hijacking (consent to a malicious app) and malicious redirect via identity provider domains.",
      "OAuth-as-a-service architecture flaws — Cross-Tenant Client ID Confusion and Cross-Connector OAuth Account Takeover — become more dangerous the longer a token lives.",
      "Phishing pages use in-browser payload decryption and detect sandboxes and developer tools, while shared templates and tokens point to rented PhaaS infrastructure.",
      "LLMs help rapidly generate convincing, localised brand imitations and landing pages tailored to specific organisations."
    ],
    "stats": [
      {
        "value": "18.53%",
        "label": "of OAuth sites request permissions beyond the minimum required (per an external large-scale study)"
      },
      {
        "value": "3",
        "label": "classes of OAuth phishing: account hijacking, permission hijacking, malicious redirect"
      },
      {
        "value": "3",
        "label": "authorization vulnerability classes amplified by long-lived tokens"
      }
    ],
    "recommendations": [
      "Disable end-user consent for third-party apps and route all requests through an admin approval workflow; block apps with vague or brand-impersonating names.",
      "Monitor copy-and-paste events for authorization codes and device codes coming from untrusted sources.",
      "Continuously inventory registered applications and audit redirect_uri values; quarantine apps using external, newly created or unmanaged callback domains.",
      "Enforce least privilege and revoke risky grants uniformly regardless of the identity provider."
    ],
    "why_it_matters": "Rolling out MFA does not close off account takeover: OAuth attacks occur after successful authentication and do not trigger credential-based alerts, so defences must operate in the browser and at the moment of authorization.",
    "source_note": "Summary based on the primary source — Unit 42 (Palo Alto Networks) analytical post of 22 Oct 2026. No quantitative data on campaign counts is given; the 18.53% figure is cited by Unit 42 from an external academic study."
  }
});
