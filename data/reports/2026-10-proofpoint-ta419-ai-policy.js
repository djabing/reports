RDB.add({
  "id": "2026-10-proofpoint-ta419-ai-policy",
  "vendor": "proofpoint",
  "title": "Hallucinating Credibility: China-Aligned TA419 Impersonates its Way into US AI Policy Circles",
  "title_ru": "Иллюзия доверия: связанная с Китаем TA419 выдаёт себя за экспертов, чтобы проникнуть в круги ИИ-политики США",
  "url": "https://www.proofpoint.com/us/blog/threat-insight/hallucinating-credibility-china-aligned-ta419-impersonates-its-way-us-ai-policy",
  "pdf_url": "",
  "published": "2026-10-01",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "государственные группировки",
    "фишинг",
    "социальная инженерия",
    "кража cookie",
    "учётные данные",
    "новая группа"
  ],
  "sectors": [
    "НКО и гражданское общество",
    "Образование",
    "ОПК"
  ],
  "regions": [
    "США",
    "Китай"
  ],
  "tldr": "Proofpoint впервые публично описала связанную с Китаем шпионскую группировку TA419, которая в июле 2026 года выдавала себя за известных экономистов и специалистов по ИИ-политике, чтобы похитить учётные данные экспертов по ИИ из аналитических центров, университетов и юридических организаций США. Для обхода MFA используется AitM-фишинг на базе доработанного набора Frameless BitB.",
  "summary": "TA419 — связанная с Китаем группировка шпионской направленности, которую Proofpoint отслеживает как минимум с апреля 2025 года: она регулярно проводит целевые фишинговые кампании против сотрудников аналитических центров, оборонных подрядчиков, университетов и юридических фирм в США и Японии. С 8 июля 2026 года группа выдавала себя за бывшего руководителя Управления научно-технической политики Белого дома и известного экономиста, приглашая экспертов в фиктивный «Консультативный комитет по ИИ-политике» или к участию в докладе о контроле экспорта ИИ и цепочках поставок. После ответа жертвы приходила короткая ссылка, ведущая через цепочку перенаправлений с проверкой Cloudflare Turnstile на поддельную страницу OneDrive с AitM-фишингом. В феврале 2026 года группа также выдавала себя за сотрудника Anthropic, используя тему о военном применении моделей Claude. Фишинговый набор основан на open-source Frameless BitB (окно «браузер в браузере» плюс Evilginx-фишлет для Microsoft 365) и дополнен собственным модулем телеметрии и автоматизации: прокси ретранслирует настоящий вход Microsoft, пароль, код MFA и проверки условного доступа проходят успешно, а атакующий получает сессионные cookie; скрипт автоматически подтверждает «Оставаться в системе» и отправляет одноразовые коды. Домены группы тематически связаны с файлообменниками и облаками, регистрируются через NameSilo и скрываются за CDN Cloudflare; часть доменов имитирует конкретные организации США, Японии и Тайваня. Письма отправлялись с VPS с общим самоподписанным TLS-сертификатом (вероятно, анонимизирующая сеть) или через резидентные прокси. По оценке Proofpoint, активность связана с интересом китайской разведки к развитию политики и регулирования ИИ в США.",
  "key_findings": [
    "TA419 — ранее не описанная публично связанная с Китаем шпионская группа, активная как минимум с апреля 2025 года и атакующая аналитические центры, оборонных подрядчиков, университеты и юридические фирмы США и Японии.",
    "В июле 2026 года группа выдавала себя за бывшего руководителя Управления научно-технической политики Белого дома и известного экономиста, приглашая экспертов по ИИ в фиктивные комитеты и доклады.",
    "В феврале 2026 года TA419 выдавала себя за сотрудника Anthropic, используя тему военного применения моделей Claude.",
    "Сначала отправляются безобидные письма для установления контакта; вредоносная ссылка приходит только после ответа жертвы.",
    "AitM-фишинг на базе доработанного Frameless BitB ретранслирует настоящий вход Microsoft 365 и перехватывает сессионные cookie, обходя MFA; кастомный скрипт автоматизирует подтверждение кодов и «Оставаться в системе».",
    "Нацеленность на экспертов по ИИ-политике — расширение прежнего интереса группы к обороне, национальной безопасности, энергетике и внешней политике на фоне конкуренции США и Китая в области ИИ."
  ],
  "stats": [
    {
      "value": "апрель 2025",
      "label": "начало наблюдаемой активности TA419"
    },
    {
      "value": "19",
      "label": "доменов в списке индикаторов (фишинговые и отправительские)"
    },
    {
      "value": "2",
      "label": "июльские кампании на общей двухступенчатой инфраструктуре"
    }
  ],
  "actors": [
    "TA419",
    "UNK_SweetSpecter"
  ],
  "malware": [
    "Frameless BitB",
    "Evilginx"
  ],
  "cves": [],
  "ttps": [
    {
      "id": "T1566.002",
      "name": "Phishing: Spearphishing Link"
    },
    {
      "id": "T1656",
      "name": "Impersonation"
    },
    {
      "id": "T1557",
      "name": "Adversary-in-the-Middle"
    },
    {
      "id": "T1539",
      "name": "Steal Web Session Cookie"
    },
    {
      "id": "T1111",
      "name": "Multi-Factor Authentication Interception"
    },
    {
      "id": "T1583.001",
      "name": "Acquire Infrastructure: Domains"
    },
    {
      "id": "T1585.002",
      "name": "Establish Accounts: Email Accounts"
    },
    {
      "id": "T1090",
      "name": "Proxy"
    }
  ],
  "recommendations": [
    "Организациям в зоне интереса TA419 перейти на фишингоустойчивую аутентификацию, привязанную к источнику, — например, ключи доступа (passkeys).",
    "Рассматривать непрошеные предложения от «экспертов» как возможный этап подготовки атаки и проверять отправителя по независимому каналу связи.",
    "Мониторить входы в Microsoft 365 с новых сессий после переходов по коротким ссылкам и блокировать опубликованные домены и адреса группы."
  ],
  "why_it_matters": "ИИ-политика стала предметом государственного шпионажа наравне с обороной и экспортным контролем. Кейс показывает, что MFA с одноразовыми кодами не защищает от AitM-фишинга, а доверие к известным именам используется как основной инструмент социальной инженерии.",
  "source_note": "Выжимка по публикации Proofpoint от 01.10.2026; индикаторы приведены в первоисточнике.",
  "en": {
    "tldr": "Proofpoint has publicly described for the first time TA419, a China-aligned espionage group that in July 2026 impersonated prominent economists and AI policymakers to steal credentials from AI experts at US think tanks, universities and legal organisations. To bypass MFA it uses AitM phishing built on a customised Frameless BitB kit.",
    "summary": "TA419 is a China-aligned, espionage-motivated group that Proofpoint has tracked since at least April 2025, regularly running targeted credential phishing against staff of think tanks, defence contractors, universities and law firms in the US and Japan. From 8 July 2026 the group impersonated a former senior official of the White House Office of Science and Technology Policy and a prominent economist, inviting experts to join a fictitious 'AI Policy Advisory Committee' or contribute to a report on AI export controls and supply chains. Once the target replied, a shortened link led through a redirect chain with a Cloudflare Turnstile check to a fake OneDrive AitM phishing page. In February 2026 the group also impersonated an Anthropic employee, using the theme of military use of Claude models. The phishing kit is built on the open-source Frameless BitB (a browser-in-the-browser overlay plus an Evilginx phishlet for Microsoft 365) and extended with a custom telemetry and automation module: the proxy relays the genuine Microsoft sign-in, so password, MFA code and conditional access checks succeed while the attacker captures session cookies; the script auto-accepts 'Keep me signed in' and auto-submits one-time codes. The group's domains are themed around file sharing and cloud services, registered via NameSilo and fronted by Cloudflare's CDN; some impersonate specific organisations in the US, Japan and Taiwan. Emails were sent from VPSs sharing a self-signed TLS certificate (likely an anonymisation network) or via residential proxies. Proofpoint assesses the activity supports Chinese intelligence interest in US AI policy and regulatory developments.",
    "key_findings": [
      "TA419 is a previously unreported China-aligned espionage group, active since at least April 2025 and targeting think tanks, defence contractors, universities and law firms in the US and Japan.",
      "In July 2026 the group impersonated a former senior White House OSTP official and a prominent economist, inviting AI experts to fictitious committees and reports.",
      "In February 2026 TA419 impersonated an Anthropic employee, using the theme of military use of Claude models.",
      "Benign rapport-building emails come first; the malicious link is sent only after the target replies.",
      "AitM phishing based on a customised Frameless BitB relays the genuine Microsoft 365 sign-in and captures session cookies, bypassing MFA; a custom script automates code submission and 'Keep me signed in'.",
      "Targeting AI policy experts extends the group's long-standing focus on defence, national security, energy and foreign policy amid US–China AI competition."
    ],
    "stats": [
      {
        "value": "Apr 2025",
        "label": "start of observed TA419 activity"
      },
      {
        "value": "19",
        "label": "domains in the indicator list (phishing and sender)"
      },
      {
        "value": "2",
        "label": "July campaigns on shared two-stage infrastructure"
      }
    ],
    "recommendations": [
      "Organisations in TA419's scope should adopt phishing-resistant, origin-bound authentication such as passkeys.",
      "Treat unsolicited outreach from 'experts' as a possible pretext stage and verify the sender through an independent channel.",
      "Monitor Microsoft 365 sign-ins from new sessions following short-link clicks, and block the group's published domains and addresses."
    ],
    "why_it_matters": "AI policy has become a target of state espionage on a par with defence and export controls. The case shows that MFA with one-time codes does not stop AitM phishing, and that trust in well-known names is used as the main social-engineering tool.",
    "source_note": "Summary based on the Proofpoint publication of 1 Oct 2026; indicators are listed in the original."
  }
});
