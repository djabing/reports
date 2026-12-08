RDB.add({
  "id": "2026-12-f6-fake-documents-network",
  "vendor": "f6",
  "title": "«Купите новую личность»: F6 раскрыла сеть из 1100 мошеннических сайтов для продажи документов",
  "title_ru": "F6: сеть из более чем 1100 мошеннических сайтов по «продаже» водительских прав, паспортов и дипломов",
  "url": "https://www.f6.ru/media-center/press-releases/document-sale/",
  "pdf_url": null,
  "published": "2026-12-07",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "phishing",
  "lang": "ru",
  "importance": 2,
  "tier": "case",
  "tags": [
    "скам",
    "мошеннические сайты",
    "поддельные документы",
    "персональные данные"
  ],
  "sectors": [
    "Частные пользователи"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1583.001",
    "T1656"
  ],
  "tldr": "Специалисты Digital Risk Protection F6 обнаружили сеть из более чем 1100 доменов, почти все созданы в 2026 году, где мошенники предлагают «легально» оформить водительские права, паспорта и дипломы «с внесением в базу МВД». Покупатель теряет деньги и отдаёт персональные данные, которые могут использоваться в других схемах.",
  "summary": "Около 98% доменов сети связаны с водительскими удостоверениями: продавцы уверяют, что продают не сами права, а «законное оформление» через «партнёров» в автошколах и ГИБДД, обещают доставку за 2–7 дней и возврат денег, если документ не пройдёт проверку. Цены — от 30 тыс. рублей (категория M) до 75 тыс. рублей (категория D). Около 15 доменов предлагают внутренние и заграничные паспорта, в том числе «на новую личность» с выдуманными данными: внутренний паспорт — 120–260 тыс. рублей в зависимости от города, заграничный — 6–15 тыс. рублей. Ещё два сайта торгуют аттестатами и дипломами (16–23 тыс. рублей). В ходе эксперимента F6 «заказала» паспорт на новую личность в Санкт-Петербурге за 200 тыс. рублей: мошенники запросили ФИО, дату и место рождения, фото и образец подписи и обещали видео готового документа до оплаты. Часть доменов неактивна и, вероятно, держится в резерве; CERT F6 инициировал блокировку активных доменов.",
  "key_findings": [
    "Сеть насчитывает более 1100 доменов, почти все зарегистрированы в 2026 году; около 98% предлагают водительские права.",
    "Мошенники маскируют продажу под «легальное оформление» через «партнёров» в автошколах и ГИБДД и обещают возврат денег — это снижает настороженность жертв.",
    "Паспорта «на новую личность» продаются за 135–260 тыс. рублей; цены в эксперименте F6 различались по городам — от 120 тыс. (Пенза) до 260 тыс. рублей (Москва).",
    "Жертвы передают ФИО, фото, образец подписи и сканы документов — эти данные затем используются для давления и других мошеннических схем.",
    "Часть доменов держится в резерве и связана с активными сайтами, что позволяет быстро восстанавливать сеть после блокировок."
  ],
  "stats": [
    {
      "value": "1100+",
      "label": "доменов в мошеннической сети"
    },
    {
      "value": "98%",
      "label": "доменов предлагают водительские права"
    },
    {
      "value": "30–75 тыс. ₽",
      "label": "цена «прав» в зависимости от категории"
    },
    {
      "value": "120–260 тыс. ₽",
      "label": "цена внутреннего паспорта"
    }
  ],
  "recommendations": [
    "Считать любое предложение купить паспорт, права, военный билет или другой официальный документ мошенничеством.",
    "Не передавать персональные данные, фото и образцы подписи неизвестным продавцам: эти данные используются в других схемах.",
    "Брендам и госсервисам — отслеживать регистрацию доменов, имитирующих автошколы и госуслуги, и инициировать их блокировку."
  ],
  "why_it_matters": "Масштаб сети показывает, что мошенничество с «документами» превратилось в индустрию с резервной инфраструктурой, а утечки персональных данных её клиентов подпитывают другие схемы обмана.",
  "source_note": "Пресс-релиз F6 и статья в блоге F6 на Хабре, 07.12.2026. Цены — по объявлениям и переписке с мошенниками в ходе эксперимента F6.",
  "en": {
    "title": "\"Buy a new identity\": F6 uncovers a network of 1,100 fraudulent document-sale sites",
    "tldr": "F6 Digital Risk Protection found a network of more than 1,100 domains, almost all created in 2026, where scammers offer to \"legally\" obtain driving licences, passports and diplomas \"entered in the Interior Ministry database\". Buyers lose money and hand over personal data that can be reused in other schemes.",
    "summary": "About 98% of the domains relate to driving licences: sellers claim to sell not the licence itself but \"legal processing\" via \"partners\" in driving schools and the traffic police, promise delivery in 2-7 days and a refund if the document fails a check. Prices range from 30,000 roubles (category M) to 75,000 roubles (category D). About 15 domains offer internal and foreign passports, including \"new identity\" passports with invented data: internal passports cost 120,000-260,000 roubles depending on the city, foreign ones 6,000-15,000 roubles. Two more sites sell school certificates and diplomas (16,000-23,000 roubles). In an experiment F6 \"ordered\" a new-identity passport in St Petersburg for 200,000 roubles; the scammers asked for full name, date and place of birth, a photo and a signature sample and promised a video of the finished document before payment. Some domains are dormant and probably kept in reserve; CERT F6 started blocking the active domains.",
    "key_findings": [
      "The network has more than 1,100 domains, almost all registered in 2026; about 98% offer driving licences.",
      "Scammers present the sale as \"legal processing\" through \"partners\" in driving schools and the traffic police and promise refunds, which lowers victims' guard.",
      "\"New identity\" passports sell for 135,000-260,000 roubles; prices quoted in F6's experiment varied by city from 120,000 (Penza) to 260,000 roubles (Moscow).",
      "Victims hand over their name, photo, signature sample and document scans, which are later used for pressure and other fraud schemes.",
      "Some domains are kept in reserve and linked to active sites, letting the network recover quickly after takedowns."
    ],
    "stats": [
      {
        "value": "1,100+",
        "label": "domains in the fraud network"
      },
      {
        "value": "98%",
        "label": "of domains offer driving licences"
      },
      {
        "value": "30-75k RUB",
        "label": "price of a \"licence\" by category"
      },
      {
        "value": "120-260k RUB",
        "label": "price of an internal passport"
      }
    ],
    "recommendations": [
      "Treat any offer to buy a passport, driving licence, military ID or other official document as fraud.",
      "Do not give personal data, photos or signature samples to unknown sellers: the data is reused in other schemes.",
      "Brands and public services should monitor registrations of domains imitating driving schools and government portals and request takedowns."
    ],
    "why_it_matters": "The scale of the network shows that document fraud has become an industry with reserve infrastructure, and the personal data of its customers feeds other scams.",
    "source_note": "F6 press release and F6 blog post on Habr, 7 December 2026. Prices are from listings and correspondence with scammers during F6's experiment."
  }
});
