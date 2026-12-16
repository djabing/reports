RDB.add({
  "id": "2026-12-huntress-hostile-harbor-phishing-kit",
  "vendor": "huntress",
  "title": "Hostile Harbor Phishing Kit Launches a Scripted Account Takeover in Seconds",
  "title_ru": "Huntress: AiTM-кит Hostile Harbor регистрирует свой MFA-аутентификатор через 18 секунд после входа",
  "url": "https://www.huntress.com/blog/hostile-harbor-phishing-kit",
  "pdf_url": "",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-16",
  "type": "phishing",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "фишинг-кит",
    "AiTM",
    "обход MFA",
    "захват аккаунтов",
    "Microsoft 365"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "Hostile Harbor",
    "RedLogin"
  ],
  "cves": [],
  "ttps": [
    "T1566.002",
    "T1557",
    "T1528",
    "T1098.005",
    "T1078.004",
    "T1564.008",
    "T1534",
    "T1090.002",
    "T1114.002"
  ],
  "tldr": "Huntress описала AiTM-фишинг-кит Hostile Harbor (вероятно, вариант RedLogin): более 2890 успешных входов в 286 учётных записей в 265 организациях. Кит автоматически регистрирует собственный TOTP-аутентификатор примерно через 18 секунд после первого входа, поэтому смена пароля не выгоняет атакующего.",
  "summary": "Письма приходят обычно со взломанных ящиков деловых партнёров: обновления регламентов, подписи документов, счета, «вам открыли доступ». Ссылки ведут через доверенные сервисы (SendGrid, Google Apps Script, Smartsheet, OneDrive) или напрямую на authorize-URL Microsoft с prompt=none через одноразовые мультитенантные приложения (найдено 11, каждое жило до ~14 дней). Страница за Cloudflare фильтрует датацентровые IP и исследователей. Пароль ретранслируется через резидентный прокси в городе жертвы, затем кит ждёт подтверждения MFA. После получения токена скрипт за 3–6 секунд открывает страницы безопасности учётной записи и через ~18 секунд регистрирует аутентификатор NO_DEVICE; в 206 из 256 изученных инцидентов цепочка прошла полностью. Сессия передаётся на отдельную инфраструктуру (медиана — 3,5 минуты), где атакующие читают почту, создают правила-невидимки с именами «.», «..», «...» и рассылают внутренний фишинг.",
  "key_findings": [
    "Захват аккаунта автоматизирован: свой аутентификатор появляется через ~18 секунд после первого входа, раньше, чем успевает среагировать SOC.",
    "Для обхода фильтров используются одноразовые OAuth-приложения с редиректом на кит и ссылки с prompt=none на домене Microsoft.",
    "Пароль ретранслируется через резидентные прокси в городе жертвы, что делает блокировку по IP малоэффективной.",
    "После захвата создаются правила почты с именами из точек, скрывающие переписку с внешним доменом.",
    "Основной сервер кита виден в детектах с февраля 2026 года; инфраструктура регулярно переезжает между хостингами."
  ],
  "stats": [
    {
      "value": "2890+",
      "label": "успешных входов через кит"
    },
    {
      "value": "265",
      "label": "организаций-клиентов Huntress затронуто"
    },
    {
      "value": "~18 с",
      "label": "от первого входа до регистрации собственного аутентификатора"
    },
    {
      "value": "206 из 256",
      "label": "инцидентов прошли полную автоматическую цепочку захвата"
    }
  ],
  "recommendations": [
    "Перейти на фишингоустойчивую MFA (FIDO2, ключи доступа, Windows Hello for Business).",
    "Защитить регистрацию методов аутентификации политикой Conditional Access (управляемое устройство, доверенная локация или Temporary Access Pass).",
    "Ограничить согласие пользователей на OAuth-приложения и проверять внешние мультитенантные приложения.",
    "При реагировании отзывать все сессии и токены и удалять неизвестные методы MFA до смены пароля."
  ],
  "why_it_matters": "Скорость скриптового захвата сводит на нет ручное реагирование: без фишингоустойчивой MFA и контроля регистрации методов аутентификации атакующий закрепляется за секунды.",
  "source_note": "Исследование Huntress (Andrea Hatcher, Grant Wilsey) от 14.12.2026 по телеметрии клиентов компании; связь с RedLogin оценена с умеренной-высокой уверенностью.",
  "en": {
    "tldr": "Huntress documented the Hostile Harbor AiTM phishing kit (likely a RedLogin variant): over 2,890 successful logins into 286 identities across 265 organisations. The kit automatically registers its own TOTP authenticator about 18 seconds after the first sign-in, so a password reset does not evict the attacker.",
    "summary": "Lures usually come from compromised business contacts: handbook updates, e-signature requests, invoices and 'shared with you' notices. Links pass through trusted services (SendGrid, Google Apps Script, Smartsheet, OneDrive) or go straight to a Microsoft authorize URL with prompt=none tied to disposable multitenant apps (11 found, each used for up to about 14 days). A Cloudflare-fronted page filters datacenter IPs and researchers. The password is relayed via a residential proxy in the victim's city, then the kit waits for MFA approval. Once it has the token, a script opens account security pages within 3-6 seconds and registers a NO_DEVICE authenticator about 18 seconds in; 206 of 256 sampled incidents followed the full path. The session is handed to separate infrastructure (median 3.5 minutes), where attackers read mail, create hidden inbox rules named '.', '..' or '...' and send internal phishing.",
    "key_findings": [
      "Account takeover is automated: the attacker's authenticator appears about 18 seconds after the first sign-in, before a SOC can react.",
      "Disposable OAuth apps redirecting to the kit and prompt=none links on a Microsoft domain are used to bypass filters.",
      "Passwords are relayed through residential proxies in the victim's city, making IP blocking largely ineffective.",
      "After takeover, punctuation-named inbox rules hide correspondence with an external domain.",
      "The kit's main server appears in detections since February 2026; infrastructure regularly moves between hosting providers."
    ],
    "stats": [
      {
        "value": "2,890+",
        "label": "successful logins through the kit"
      },
      {
        "value": "265",
        "label": "Huntress partner organisations affected"
      },
      {
        "value": "~18 s",
        "label": "from first sign-in to the attacker's own authenticator"
      },
      {
        "value": "206 of 256",
        "label": "incidents followed the full automated takeover path"
      }
    ],
    "recommendations": [
      "Move to phishing-resistant MFA (FIDO2, passkeys, Windows Hello for Business).",
      "Protect security-info registration with Conditional Access (compliant device, trusted location or Temporary Access Pass).",
      "Restrict user consent to OAuth apps and review external multitenant apps.",
      "During response, revoke all sessions and tokens and remove unknown MFA methods before resetting the password."
    ],
    "why_it_matters": "Scripted takeover speed defeats manual response: without phishing-resistant MFA and control over authentication method registration, attackers persist within seconds.",
    "source_note": "Huntress research by Andrea Hatcher and Grant Wilsey, 14 Dec 2026, based on the company's partner telemetry; the RedLogin link is assessed with moderate-to-high confidence."
  }
});
