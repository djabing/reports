RDB.add({
  "id": "2026-12-proofpoint-ta393-gulf-hack-for-hire",
  "vendor": "proofpoint",
  "title": "Killing Me Softly: TA393 Hackers-for-Hire Cultivate Gulf Targets for Credential Phishing",
  "title_ru": "Proofpoint: наёмная группа TA393 месяцами «обхаживает» госструктуры и инвесторов ОАЭ и Саудовской Аравии ради кражи учётных данных",
  "url": "https://www.proofpoint.com/us/blog/threat-insight/killing-me-softly-ta393-hackers-hire-cultivate-gulf-targets-credential-phishing",
  "pdf_url": "",
  "published": "2026-12-16",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "хакеры по найму",
    "целевой фишинг",
    "AiTM-фишинг",
    "кража учётных данных",
    "социальная инженерия"
  ],
  "sectors": [
    "Госсектор",
    "Финансы",
    "Энергетика",
    "Юридические услуги",
    "Дипломатия"
  ],
  "regions": [
    "ОАЭ",
    "Саудовская Аравия",
    "Ближний Восток"
  ],
  "actors": [
    "TA393",
    "Bahamut"
  ],
  "malware": [
    "EvilGinx"
  ],
  "cves": [],
  "ttps": [
    "T1566.002",
    "T1598.003",
    "T1557",
    "T1539",
    "T1583.001",
    "T1585.002",
    "T1589.002",
    "T1204.001"
  ],
  "tldr": "Proofpoint описала TA393 — шпионский кластер, предположительно наёмный, который с ноября 2025 по сентябрь 2026 года атаковал министерства, суверенные фонды, энергетические и финансовые организации ОАЭ и Саудовской Аравии, а также их консультантов и юристов. Группа сначала месяцами ведёт безобидную переписку и лишь после ответа присылает AiTM-ссылку на базе EvilGinx.",
  "summary": "Более трети наблюдаемых кампаний TA393 — «разговорные» письма без ссылок и вложений, которые нужны для установления доверия и сбора телеметрии через трекинг-пиксели. Затем в той же ветке приходит фишинговая ссылка: страницы на EvilGinx проксируют вход в Microsoft 365 вместе с запросом MFA. Группа рассылает письма с доменов, имитирующих региональные сервисы и СМИ (организатор оборонной конференции, национальный туристический совет, британское издание, сервис цифровой идентификации), использует открытый редирект на государственном сервисе eID, WeTransfer, SMS-приманки для кражи Apple ID и страницу с QR-кодом привязки устройства Signal. Приманки привязаны к реальным событиям — например, к меморандуму США и Ирана и ограничениям в Ормузском проливе. Анализ времени отправки (98% писем — 04:00–15:00 UTC, нет писем по пятницам), часового пояса почтового ящика и метаданных PDF указывает на оператора в UTC+3 с рабочей неделей воскресенье–четверг. Proofpoint видит пересечения с группой Bahamut и считает апрельскую кампанию, ранее приписанную Bitter (TA397), активностью TA393; страну заказчика компания не называет.",
  "key_findings": [
    "TA393 атакует госорганы, суверенные инвестфонды, энергетику и финансы ОАЭ и Саудовской Аравии, а также консалтинговые и юридические фирмы, работающие с ними.",
    "Более трети кампаний — безобидные письма для поддержания контакта; фишинговая ссылка приходит только после ответа цели.",
    "Кража учётных данных Microsoft 365 идёт через AiTM-страницы EvilGinx с геофенсингом и серверным фингерпринтингом браузера.",
    "Для доступа к переписке без пароля группа пытается привязать устройство жертвы к Signal через QR-код.",
    "Временные метки указывают на оператора в UTC+3 с рабочей неделей воскресенье–четверг; ошибки в текстах — на ненативное владение английским и арабским."
  ],
  "stats": [
    {
      "value": "ноябрь 2025 – сентябрь 2026",
      "label": "период наблюдения активности TA393"
    },
    {
      "value": ">1/3",
      "label": "кампаний — «разговорные» письма без ссылок и вложений"
    },
    {
      "value": "98%",
      "label": "писем отправлено в интервале 04:00–15:00 UTC"
    },
    {
      "value": "27",
      "label": "доменов отправки и фишинга в списке индикаторов"
    }
  ],
  "recommendations": [
    "Внедрить фишингоустойчивую MFA (FIDO2/passkeys) для руководителей и сотрудников, работающих с госзаказчиками в регионе.",
    "Обучать сотрудников распознавать длительную «прогревающую» переписку и письма с «Re:» без реальной предыстории.",
    "Отслеживать привязку новых устройств к Signal и другим мессенджерам у сотрудников из группы риска.",
    "Использовать сигнатуры ET (SID 2066266, 2865359, 2865360) и опубликованные домены для детектирования."
  ],
  "why_it_matters": "Отчёт показывает, как рынок наёмных хакеров делает кибершпионаж доступным заказчикам без собственных возможностей: техника стандартная, но подготовка и терпение операторов делают атаки трудноотличимыми от деловой переписки.",
  "source_note": "Блог Proofpoint Threat Insight (Konstantin Klinger и команда Proofpoint Threat Research), 16.12.2026. Атрибуция к наёмной группе и пересечения с Bahamut — оценка Proofpoint; страна-заказчик не названа.",
  "en": {
    "tldr": "Proofpoint profiles TA393, an espionage cluster suspected to be a hack-for-hire group, which from November 2025 to September 2026 targeted ministries, sovereign funds, energy and finance organisations in the UAE and Saudi Arabia, plus their consultants and law firms. The group spends months on benign conversation before sending an EvilGinx-based AiTM link once the target replies.",
    "summary": "More than a third of observed TA393 campaigns were benign conversation starters with no links or attachments, used to build trust and collect telemetry via tracking pixels. A phishing link then follows in the same thread: EvilGinx pages proxy the Microsoft 365 sign-in including the MFA prompt. Senders use domains impersonating regional services and media (a defence conference organiser, a national tourism board, a UK news outlet, a digital identity service), an open redirect on a government eID service, WeTransfer, SMS lures harvesting Apple IDs and a page with a Signal device-pairing QR code. Lures are timed to real events such as the US-Iran memorandum and Strait of Hormuz restrictions. Send-time analysis (98% of messages between 04:00 and 15:00 UTC, none on Fridays), mailbox timezone and PDF metadata point to an operator in UTC+3 working Sunday to Thursday. Proofpoint sees overlaps with Bahamut and assesses an April campaign previously attributed to Bitter (TA397) as TA393 activity; it does not name the client country.",
    "key_findings": [
      "TA393 targets government bodies, sovereign investment funds, energy and finance in the UAE and Saudi Arabia, plus the consultancies and law firms that serve them.",
      "Over a third of campaigns are benign relationship-maintenance emails; the phishing link arrives only after the target replies.",
      "Microsoft 365 credentials are stolen through EvilGinx AiTM pages with geofencing and server-side browser fingerprinting.",
      "To read messages without a password, the group tries to link the victim's Signal account to its own device via a QR code.",
      "Timestamps point to an operator in UTC+3 on a Sunday-Thursday week; language errors suggest non-native English and Arabic."
    ],
    "stats": [
      {
        "value": "Nov 2025 – Sep 2026",
        "label": "observation window for TA393 activity"
      },
      {
        "value": ">1/3",
        "label": "of campaigns were benign conversation emails with no links or attachments"
      },
      {
        "value": "98%",
        "label": "of messages sent between 04:00 and 15:00 UTC"
      },
      {
        "value": "27",
        "label": "sender and phishing domains in the indicator list"
      }
    ],
    "recommendations": [
      "Deploy phishing-resistant MFA (FIDO2/passkeys) for executives and staff dealing with government clients in the region.",
      "Train staff to spot long 'warm-up' correspondence and 'Re:' emails with no real prior thread.",
      "Monitor new device links to Signal and other messengers for high-risk employees.",
      "Use the ET signatures (SIDs 2066266, 2865359, 2865360) and the published domains for detection."
    ],
    "why_it_matters": "The report shows how the hack-for-hire market makes espionage available to clients without their own capabilities: the techniques are standard, but operator preparation and patience make the attacks hard to tell apart from business correspondence.",
    "source_note": "Proofpoint Threat Insight blog (Konstantin Klinger and the Proofpoint Threat Research team), 16 Dec 2026. The hack-for-hire assessment and Bahamut overlaps are Proofpoint's; no client country is named."
  }
});
