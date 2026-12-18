RDB.add({
  "id": "2026-10-f6-qrgos-qr-phishing",
  "vendor": "f6",
  "title": "«Повторите попытку через Google»: мошенники используют для обмана сбои в работе интернет-сервисов",
  "title_ru": "F6: злоумышленник QRGos TA рассылает компаниям «извещения о проверках» от имени госорганов с QR-кодами на оплату «спецдоставки»",
  "url": "https://www.f6.ru/media-center/press-releases/internet-problems/",
  "pdf_url": "",
  "published": "2026-10-14",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "phishing",
  "lang": "ru",
  "importance": 1,
  "tier": "case",
  "tags": [
    "фишинг",
    "QR-фишинг",
    "имитация госорганов",
    "мошенничество"
  ],
  "sectors": [
    "Промышленность",
    "Логистика",
    "Строительство",
    "Ритейл",
    "Электронная коммерция"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [
    "QRGos TA"
  ],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1566.001",
    "T1566.002",
    "T1583.001",
    "T1656"
  ],
  "tldr": "F6 Threat Intelligence отслеживает злоумышленника QRGos TA, который с осени 2025 года рассылает российским компаниям письма от имени федеральных служб о «внеплановых проверках» с QR-кодом для оплаты «спецдоставки» документов. Цель — перевод 400–600 рублей и кража данных банковской карты, ФИО и адреса; осенью 2026 года в письмах эксплуатируется тема сбоев Яндекса.",
  "summary": "Письма маскируются под официальные извещения, требования и предписания с подписью «старшего инспектора» и сообщают о проверке «на основании жалобы» или о привлечении к административной ответственности. Подробности якобы направлены спецдоставкой, а инструкция в PDF или теле письма предлагает отсканировать QR-код, оплатить доставку и указать ФИО и адрес; с начала 2026 года в текст добавлен совет при сбоях Яндекса открыть страницу через Google. В первой половине 2026 года рассылки шли от имени трёх федеральных служб, в сентябре–октябре — ещё двух ведомств. Осенью получателями стали компании как минимум пяти отраслей — промышленность, логистика, строительство, ретейл и интернет-торговля, а также операторы по обращению с отходами. Фишинговые страницы имитируют сервисы доставки и размещаются в зонах .ru, .beer, .biz, .cam, .casa, .click, .info, .lat, .me, .rest, .shop, .space и .wiki; домены отправителей маскируются под сайты госорганов.",
  "key_findings": [
    "QRGos TA действует как минимум с осени 2025 года, рассылая письма с QR-кодами от имени госорганов.",
    "Цель — небольшой перевод (400–600 руб.) и кража реквизитов карты, ФИО и адреса для последующих атак.",
    "Число имитируемых ведомств выросло с трёх в первом полугодии до пяти осенью 2026 года.",
    "Атакующий использует тему сбоев в работе интернет-сервисов, чтобы объяснить необходимость открыть страницу через другие сервисы."
  ],
  "stats": [
    {
      "value": "400–600 руб.",
      "label": "типичная сумма «оплаты спецдоставки»"
    },
    {
      "value": "5",
      "label": "отраслей среди получателей осенью 2026 года"
    },
    {
      "value": "13",
      "label": "доменных зон фишинговых страниц"
    }
  ],
  "recommendations": [
    "Не сканировать QR-коды из писем от неизвестных отправителей.",
    "Проверять домены отправителя и ссылок: лишние слова, дефисы и нетипичные для госорганов зоны — признак подделки.",
    "Перепроверять любые «извещения о проверках» по контактам с официального сайта ведомства."
  ],
  "why_it_matters": "QR-фишинг обходит почтовые фильтры ссылок и переносит атаку на личный смартфон сотрудника; имитация госорганов делает схему эффективной против компаний разных отраслей.",
  "source_note": "Пресс-релиз F6 от 14.10.2026 (департамент Threat Intelligence); рассылки заблокированы у клиентов F6 Business Email Protection.",
  "en": {
    "title": "'Try again via Google': scammers exploit internet service outages",
    "tldr": "F6 Threat Intelligence tracks the threat actor QRGos TA, which since autumn 2025 has been sending Russian companies emails on behalf of federal agencies about 'unscheduled inspections' with a QR code to pay for 'special delivery' of documents. The aim is a RUB 400-600 payment plus theft of bank card details, names and addresses; in autumn 2026 the emails exploit Yandex outages.",
    "summary": "The emails are disguised as official notices, demands and orders signed by a 'senior inspector' and claim an inspection 'based on a complaint' or administrative liability. Details are supposedly sent by special delivery, and instructions in a PDF or the email body ask the recipient to scan a QR code, pay for delivery and give their name and address; since early 2026 the text has advised opening the page via Google if Yandex is not working. In the first half of 2026 the emails impersonated three federal services, and in September-October two more agencies. In autumn the recipients included companies in at least five sectors - manufacturing, logistics, construction, retail and e-commerce - as well as waste management operators. Phishing pages imitate delivery services and are hosted in the .ru, .beer, .biz, .cam, .casa, .click, .info, .lat, .me, .rest, .shop, .space and .wiki zones; sender domains imitate government websites.",
    "key_findings": [
      "QRGos TA has been active since at least autumn 2025, sending QR-code emails on behalf of government agencies.",
      "The goal is a small payment (RUB 400-600) and theft of card details, names and addresses for follow-on attacks.",
      "The number of impersonated agencies grew from three in the first half to five in autumn 2026.",
      "The actor uses internet service outages as a pretext for opening the page via other services."
    ],
    "stats": [
      {
        "value": "RUB 400-600",
        "label": "typical 'special delivery' payment"
      },
      {
        "value": "5",
        "label": "sectors among recipients in autumn 2026"
      },
      {
        "value": "13",
        "label": "domain zones used for phishing pages"
      }
    ],
    "recommendations": [
      "Do not scan QR codes from emails sent by unknown senders.",
      "Check sender and link domains: extra words, hyphens and zones unusual for government bodies are signs of forgery.",
      "Verify any 'inspection notices' using contacts from the agency's official website."
    ],
    "why_it_matters": "QR phishing bypasses email link filters and moves the attack to an employee's personal smartphone; impersonating government agencies makes the scheme effective against companies across sectors.",
    "source_note": "F6 press release of 14 Oct 2026 (Threat Intelligence department); the emails were blocked for F6 Business Email Protection customers."
  }
});
