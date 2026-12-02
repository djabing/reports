RDB.add({
  "id": "2026-11-okta-inception-o-unc-053",
  "vendor": "okta",
  "title": "Former ShinyHunters-affiliated cluster O-UNC-053 moves to new INCEPTION leak site",
  "title_ru": "Okta: кластер O-UNC-053 (бывшие аффилиаты ShinyHunters) перешёл на новый сайт утечек INCEPTION",
  "url": "https://www.okta.com/blog/threat-intelligence/former_shinyhunters_cluster_moves_to_new_inception_site/",
  "pdf_url": "",
  "published": "2026-11-23",
  "date_precision": "day",
  "added": "2026-12-02",
  "type": "phishing",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "вишинг",
    "SSO",
    "вымогательство",
    "фишинг-кит",
    "обход MFA"
  ],
  "sectors": [
    "Технологии",
    "Здравоохранение",
    "Финансы",
    "Ритейл"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [
    "O-UNC-053",
    "ShinyHunters",
    "INCEPTION"
  ],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1566.004",
    "T1621",
    "T1078.004",
    "T1530",
    "T1657"
  ],
  "tldr": "Okta Threat Intelligence сообщает, что жертвы кластера O-UNC-053 с ноября 2026 года публикуются на новом сайте утечек INCEPTION вместо прежнего сайта ShinyHunters. Операторы продолжают вишинг: звонят от имени поддержки, перехватывают SSO-учётные данные и MFA-коды, затем крадут данные из SaaS и вымогают выкуп.",
  "summary": "O-UNC-053 активен с марта 2026 года и атакует технологические, медицинские, биотехнологические, финансовые, страховые, игровые, розничные, транспортные, гостиничные и юридические компании. Фишинг-кит перехватывает процесс аутентификации: сначала логин и пароль, затем различные факторы MFA, а оператор по телефону уговаривает жертву назвать одноразовый код или подтвердить push. Темы фишинговых доменов меняются каждые 4–6 недель; домены регистрируются в основном через NICENIC и скрываются за Cloudflare. Кит не способен обойти фишингоустойчивые методы — Okta FastPass и FIDO2/WebAuthn. Параллельно ReversingLabs опубликовала собственный разбор той же кампании.",
  "key_findings": [
    "С ноября 2026 года жертвы кластера появляются на сайте утечек INCEPTION; ранее (март–сентябрь 2026) — на сайте ShinyHunters.",
    "Схема: звонок от имени поддержки, срочный сброс пароля, фишинговая страница SSO, выманивание OTP и подтверждение push.",
    "После входа операторы получают доступ к SaaS-приложениям и выгружают данные для вымогательства.",
    "Тематика фишинговых доменов меняется каждые 4–6 недель; регистратор — преимущественно NICENIC, фронтинг через Cloudflare.",
    "Фишинг-кит не обходит FastPass и FIDO2/WebAuthn-ключи доступа."
  ],
  "stats": [
    {
      "value": "с марта 2026",
      "label": "активность кластера O-UNC-053"
    },
    {
      "value": "4–6 недель",
      "label": "период смены тематики фишинговых доменов"
    },
    {
      "value": "10+",
      "label": "отраслей среди целей"
    }
  ],
  "recommendations": [
    "Перевести доступ к SSO на фишингоустойчивую аутентификацию (FIDO2/passkeys, FastPass).",
    "Ввести процедуру верификации звонящих «из поддержки» и запретить сброс факторов по телефону без проверки.",
    "Отслеживать регистрацию доменов с названием компании (например, шаблоны legal-<компания>)."
  ],
  "why_it_matters": "Ребрендинг не меняет тактику: вишинг на SSO остаётся одним из главных путей массовой кражи данных из SaaS, и закрывается он только фишингоустойчивой MFA.",
  "source_note": "Блог Okta Threat Intelligence от 23.11.2026; параллельный разбор опубликовала ReversingLabs. Список доменов и индикаторы в выжимку не включены.",
  "en": {
    "tldr": "Okta Threat Intelligence reports that since November 2026 victims of cluster O-UNC-053 appear on a new INCEPTION data leak site instead of the former ShinyHunters site. The operators continue vishing: posing as support, harvesting SSO credentials and MFA codes, then stealing SaaS data for extortion.",
    "summary": "O-UNC-053 has been active since March 2026, targeting technology, healthcare, biotech, financial services, insurance, gaming, retail, transport, hospitality and legal organisations. Its phishing kit intercepts authentication flows: first username and password, then various MFA factors, while the caller persuades the victim to share one-time codes or approve push prompts. Phishing domain themes change every 4-6 weeks; domains are registered mainly through NICENIC and fronted by Cloudflare. The kit cannot bypass phishing-resistant methods such as Okta FastPass and FIDO2/WebAuthn. ReversingLabs published its own analysis of the same campaign.",
    "key_findings": [
      "Since November 2026 the cluster's victims appear on the INCEPTION leak site; earlier (March-September 2026) on the ShinyHunters site.",
      "Playbook: a call posing as support, an urgent password reset, an SSO phishing page, and coaxing out OTPs and push approvals.",
      "Once in, operators access SaaS applications and exfiltrate data for extortion.",
      "Phishing domain themes rotate every 4-6 weeks; mostly registered via NICENIC and fronted by Cloudflare.",
      "The phishing kit cannot bypass FastPass or FIDO2/WebAuthn passkeys."
    ],
    "stats": [
      {
        "value": "since March 2026",
        "label": "O-UNC-053 activity"
      },
      {
        "value": "4-6 weeks",
        "label": "phishing domain theme rotation"
      },
      {
        "value": "10+",
        "label": "industries targeted"
      }
    ],
    "recommendations": [
      "Move SSO access to phishing-resistant authentication (FIDO2/passkeys, FastPass).",
      "Introduce caller verification for 'support' calls and ban phone-based factor resets without checks.",
      "Monitor domain registrations containing the company name (for example legal-<company> patterns)."
    ],
    "why_it_matters": "Rebranding does not change tactics: SSO vishing remains a leading path to mass SaaS data theft, and only phishing-resistant MFA closes it.",
    "source_note": "Okta Threat Intelligence blog, 23 November 2026; ReversingLabs published a parallel analysis. Domain lists and indicators are not included in this summary."
  }
});
