RDB.add({
  "id": "2026-12-europol-cargo-fraud-spotlight",
  "vendor": "europol",
  "title": "Cargo fraud in the digital age: impersonation, deception, and online facilitation (Europol Spotlight)",
  "title_ru": "Европол: мошенничество с грузами уходит в онлайн — фишинг логинов фрахтовых бирж, домены-двойники перевозчиков и подставные компании",
  "url": "https://www.europol.europa.eu/publications-events/publications/cargo-fraud-in-digital-age-impersonation-deception-and-online-facilitation",
  "pdf_url": "https://www.europol.europa.eu/cms/sites/default/files/documents/Cargo-fraud-spotlight-report.pdf",
  "published": "2026-12-04",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "phishing",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "мошенничество",
    "имперсонация брендов",
    "фишинг",
    "поддельные документы",
    "организованная преступность",
    "цепочка поставок"
  ],
  "sectors": [
    "Транспорт и логистика",
    "Страхование"
  ],
  "regions": [
    "ЕС"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1566",
    "T1583.001",
    "T1656",
    "T1078"
  ],
  "tldr": "Европол описывает, как кража грузов смещается «с асфальта в киберпространство»: преступные сети получают доступ к онлайн-биржам грузоперевозок, выдают себя за реальных перевозчиков с почти идентичных доменов и перенаправляют грузы. В первом полугодии 2026 года TAPA зафиксировала более 9 000 инцидентов с грузами в странах ЕС, а мошенничество, сообщённое Европолу, принесло потери в десятки миллионов евро.",
  "summary": "Ключевые схемы — имперсонация существующих транспортных компаний и создание или покупка подставных фирм, иногда с хорошими рейтингами на фрахтовых биржах. Доступ к биржам злоумышленники получают, взламывая ИТ-системы легитимных компаний и выманивая логины фишингом, через сообщников у легальных перевозчиков или регистрируясь по поддельным документам. Затем они предлагают владельцу груза цену ниже рынка с адреса, почти совпадающего с адресом настоящей компании (домены регистрируются через обычных регистраторов), забирают груз своими машинами с поддельными номерами или нанимают легальных перевозчиков и в пути меняют адрес разгрузки. Есть и вариант с заказом товаров от имени реальных компаний. Европол признаёт, что сведения о структуре сетей и о том, покупается ли фишинг как услуга, фрагментарны. По данным TAPA EMEA, потери от грузовых преступлений с начала 2026 года превысили несколько сотен миллионов евро. В прогнозе — рост роли генеративного ИИ для обхода проверок KYC, подделки документов и масштабного фишинга, а также возможное вовлечение вымогателей.",
  "key_findings": [
    "Мошенничество с грузами всё больше опирается на онлайн-обман и киберметоды, а не на физическую кражу.",
    "Логины фрахтовых бирж крадут фишингом и взломом ИТ-систем легитимных перевозчиков.",
    "Для имперсонации используются почтовые домены с минимальными отличиями от доменов настоящих компаний.",
    "Подставные и купленные транспортные компании поддерживают репутацию, а после хищения исчезают или продаются.",
    "Европол ожидает, что генеративный ИИ поможет обходить KYC на биржах и подделывать документы, а атаки вымогателей могут втянуть в эту сферу киберпреступников."
  ],
  "stats": [
    {
      "value": ">9 000",
      "label": "инцидентов с грузами в странах ЕС в I полугодии 2026 года (TAPA)"
    },
    {
      "value": "десятки млн €",
      "label": "потери от мошенничества с грузами, сообщённого Европолу, за I полугодие 2026 года"
    },
    {
      "value": "сотни млн €",
      "label": "потери от грузовых преступлений с начала 2026 года по данным TAPA EMEA"
    }
  ],
  "recommendations": [
    "Проверять контрагентов на фрахтовых биржах по независимым каналам и настороженно относиться к ценам ниже рынка и смене водителя или машины в последний момент.",
    "Защищать учётные записи бирж от фишинга (MFA) и отслеживать регистрацию доменов-двойников своей компании.",
    "Запретить изменение адреса разгрузки по звонку без подтверждения через доверенный канал."
  ],
  "why_it_matters": "Отчёт показывает, как классическая организованная преступность использует фишинг и имперсонацию для краж в реальной экономике; это риск для логистики, страховщиков и цепочек поставок.",
  "source_note": "Отчёт Europol Spotlight, опубликован 04.12.2026; выжимка по полному PDF (9 стр.). Статистика инцидентов и потерь — данные TAPA EMEA, приведённые Европолом. Сопоставление с техниками ATT&CK — по описанию схем, сам отчёт их не приводит.",
  "en": {
    "tldr": "Europol describes how cargo crime is moving 'from the asphalt to cyberspace': criminal networks gain access to online freight exchanges, pose as real hauliers from near-identical domains and divert loads. In the first half of 2026 TAPA recorded over 9,000 cargo crime incidents in EU member states, and fraud reported to Europol caused losses in the tens of millions of euro.",
    "summary": "The main schemes are impersonation of existing transport companies and the creation or purchase of front companies, sometimes with good ratings on freight platforms. Criminals reach the platforms by breaching legitimate companies' IT systems and phishing logins, via associates at legitimate carriers, or by registering with forged documents. They then offer cargo owners below-market quotes from addresses almost identical to real companies' (domains registered through ordinary registrars), collect loads with their own trucks on fake plates or hire legitimate carriers and change the unloading location en route. A variant involves ordering goods in the name of real companies. Europol admits intelligence on network structure, and on whether the phishing is bought as a service, is fragmented. According to TAPA EMEA, cargo crime losses since the start of 2026 exceed several hundred million euro. The outlook expects generative AI to help bypass KYC checks, forge documents and scale phishing, and possibly draw in ransomware actors.",
    "key_findings": [
      "Cargo fraud increasingly relies on online deception and cyber techniques rather than physical theft.",
      "Freight exchange logins are stolen via phishing and intrusions into legitimate carriers' IT systems.",
      "Impersonation uses email domains with minimal differences from real companies' domains.",
      "Front and acquired transport companies maintain a reputation, then vanish or are sold after the theft.",
      "Europol expects generative AI to help defeat platform KYC and forge documents, and ransomware attacks may bring cybercriminals into this crime area."
    ],
    "stats": [
      {
        "value": ">9,000",
        "label": "cargo crime incidents in EU member states in H1 2026 (TAPA)"
      },
      {
        "value": "tens of millions EUR",
        "label": "losses from cargo fraud reported to Europol in H1 2026"
      },
      {
        "value": "hundreds of millions EUR",
        "label": "cargo crime losses since the start of 2026 per TAPA EMEA"
      }
    ],
    "recommendations": [
      "Verify freight platform counterparties through independent channels and treat below-market quotes and last-minute driver or vehicle changes with suspicion.",
      "Protect freight platform accounts against phishing (MFA) and monitor lookalike registrations of your company's domain.",
      "Do not accept changes to the unloading location by phone without confirmation through a trusted channel."
    ],
    "why_it_matters": "The report shows how traditional organised crime uses phishing and impersonation to steal in the physical economy, a risk for logistics, insurers and supply chains.",
    "source_note": "Europol Spotlight report, published 4 Dec 2026; summarised from the full 9-page PDF. Incident and loss figures are TAPA EMEA data cited by Europol. The ATT&CK mapping is based on the described schemes; the report itself does not list techniques."
  }
});
