RDB.add({
  "id": "2026-10-groupib-cyberdakait-indian-banking-trojans",
  "vendor": "groupib",
  "title": "False Protection, Emptied Accounts: The Seven Android Trojan Families Targeting Indian Banking Apps",
  "title_ru": "Group-IB: CyberDakait — семь семейств Android-троянов против клиентов индийских банков",
  "url": "https://www.group-ib.com/blog/cyberdakait-seven-android-trojans-indian-banking/",
  "pdf_url": null,
  "published": "2026-10-28",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "mobile",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "банковские трояны",
    "Android",
    "вишинг",
    "смишинг",
    "перехват SMS"
  ],
  "sectors": [
    "Финансы",
    "Частные пользователи"
  ],
  "regions": [
    "Индия"
  ],
  "actors": [
    "CyberDakait"
  ],
  "malware": [
    "cyb3rx",
    "appkjl",
    "godz",
    "d-passive",
    "d-shine",
    "GhostBat",
    "tenxen"
  ],
  "cves": [],
  "ttps": [
    "T1660",
    "T1655.001",
    "T1636.004",
    "T1417.002",
    "T1481"
  ],
  "tldr": "Group-IB описала финансово мотивированный кластер CyberDakait: под видом отключения платной «защиты кредитной карты» жертв в Индии убеждают установить Android-трояны семи разных семейств. Подтверждено 17 960 заражённых устройств и перехвачено более 7,6 млн SMS, включая одноразовые коды и данные KYC.",
  "summary": "Мошенники звонят от имени банка, часто в течение 24 часов после выдачи новой карты, и сообщают, что за «Credit Card Protection Plan» будут списывать от 5 до 150 долларов, если его не отключить. Ссылки через SMS и WhatsApp ведут на фишинговые страницы, которые в четыре этапа собирают реквизиты карты и CVV, данные интернет-банка, номер телефона, PAN и дату рождения, а также фото карты; кнопки скрыто скачивают APK с GitHub. Дроппер показывает поддельную страницу обновления Google Play и устанавливает троян, просит отключить оптимизацию батареи. Семейства — cyb3rx, appkjl, godz, d-passive, d-shine, GhostBat (GhostGrab) и tenxen — различаются каналами C2 (Telegram, Firebase, собственные серверы), что указывает на независимую разработку; дроппер d-miner связан с криптомайнером XMRig. Имитировались 11 индийских банков и 2 госпрограммы. По уведомлениям об установке выявлено 2364 уникальных устройства, ещё 15 596 — через открытую базу Firebase; перехвачено 7 611 443 сообщения. Подтверждённые потери по нескольким инцидентам превысили 30 500 долларов. Group-IB сообщила о вредоносных аккаунтах GitHub, и они были деактивированы.",
  "key_findings": [
    "Подтверждено 17 960 заражённых устройств (2364 по уведомлениям об установке и 15 596 через открытую базу Firebase).",
    "Перехвачено 7 611 443 SMS, включая OTP, банковские уведомления и данные Aadhaar и PAN.",
    "Сценарий «отключения платной защиты карты» нацелен на владельцев новых карт в первые 24 часа после выдачи.",
    "Семь семейств троянов с разными каналами C2 (Telegram, Firebase, серверы) указывают на рынок независимых разработчиков, а не на одну группу.",
    "Сотни вредоносных APK размещались на GitHub; в одном репозитории найдена админ-панель семейства cyb3rx."
  ],
  "stats": [
    {
      "value": "17 960",
      "label": "подтверждённых заражённых устройств"
    },
    {
      "value": "7,6 млн",
      "label": "перехваченных SMS"
    },
    {
      "value": "11",
      "label": "имитируемых банков (плюс 2 госпрограммы)"
    },
    {
      "value": "$30 500+",
      "label": "подтверждённых потерь по нескольким инцидентам"
    }
  ],
  "recommendations": [
    "Банкам — проводить информирование клиентов о звонках «от банка» и сценариях с отключением платных услуг, особенно при выдаче новых карт.",
    "Отслеживать и сообщать о вредоносных аккаунтах GitHub и фишинговой инфраструктуре, использующих бренд банка.",
    "Пользователям — не устанавливать приложения по ссылкам из сообщений, не сообщать CVV и коды и проверять запросы на чтение SMS и Accessibility."
  ],
  "why_it_matters": "Комбинация вишинга и Android-троянов с перехватом SMS остаётся эффективной схемой массового хищения в регионах, где OTP по SMS — основной второй фактор.",
  "source_note": "Блог Group-IB (Mahima, Ngo Thanh Van), 28.10.2026. Начало кампании в разных разделах отчёта указано по-разному (январь или июль 2025 года).",
  "en": {
    "tldr": "Group-IB describes CyberDakait, a financially motivated cluster that convinces victims in India to install Android trojans from seven different families under the pretext of cancelling a paid \"credit card protection\" plan. 17,960 infected devices were confirmed and more than 7.6 million SMS messages intercepted, including one-time codes and KYC data.",
    "summary": "Scammers call posing as the bank, often within 24 hours of a new card being issued, claiming that a \"Credit Card Protection Plan\" will cost $5-150 unless it is cancelled. Links via SMS and WhatsApp lead to phishing pages that collect, in four stages, card details and CVV, net banking credentials, phone number, PAN and date of birth, and a photo of the card; buttons silently download an APK from GitHub. The dropper shows a fake Google Play update page while installing the trojan and asks to disable battery optimisation. The families (cyb3rx, appkjl, godz, d-passive, d-shine, GhostBat/GhostGrab and tenxen) differ in C2 channels (Telegram, Firebase, own servers), suggesting independent development; the d-miner dropper is linked to an XMRig cryptominer. Eleven Indian banks and two government programmes were impersonated. Installation notifications revealed 2,364 unique devices and an exposed Firebase database another 15,596; 7,611,443 messages were intercepted. Confirmed losses across several incidents exceeded $30,500. Group-IB reported the malicious GitHub accounts, which were deactivated.",
    "key_findings": [
      "17,960 infected devices confirmed (2,364 via installation notifications and 15,596 via an exposed Firebase database).",
      "7,611,443 SMS messages intercepted, including OTPs, bank alerts and Aadhaar and PAN data.",
      "The \"cancel paid card protection\" scenario targets new card holders within 24 hours of issuance.",
      "Seven trojan families with different C2 channels (Telegram, Firebase, servers) point to a market of independent developers rather than one group.",
      "Hundreds of malicious APKs were hosted on GitHub; one repository contained the cyb3rx admin panel."
    ],
    "stats": [
      {
        "value": "17,960",
        "label": "confirmed infected devices"
      },
      {
        "value": "7.6M",
        "label": "SMS messages intercepted"
      },
      {
        "value": "11",
        "label": "banks impersonated (plus 2 government programmes)"
      },
      {
        "value": "$30,500+",
        "label": "confirmed losses across several incidents"
      }
    ],
    "recommendations": [
      "Banks should educate customers about calls \"from the bank\" and paid-service cancellation scenarios, especially when issuing new cards.",
      "Monitor and report malicious GitHub accounts and phishing infrastructure abusing the bank's brand.",
      "Users should not install apps from message links, never share CVV or codes, and scrutinise SMS and Accessibility permission requests."
    ],
    "why_it_matters": "Vishing combined with SMS-stealing Android trojans remains an effective mass theft scheme in regions where SMS OTP is the main second factor.",
    "source_note": "Group-IB blog (Mahima, Ngo Thanh Van), 28 October 2026. The campaign start date differs between report sections (January or July 2025)."
  }
});
