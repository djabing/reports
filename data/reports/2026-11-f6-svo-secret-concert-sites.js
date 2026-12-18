RDB.add({
  "id": "2026-11-f6-svo-secret-concert-sites",
  "vendor": "f6",
  "title": "Не в ту дверь: киберпреступники приглашают родственников участников СВО на секретный концерт",
  "title_ru": "F6: сеть из 11 фальшивых сайтов «секретного концерта» для родственников участников СВО имитирует кражу данных для запугивания",
  "url": "https://www.f6.ru/media-center/press-releases/secret-concert/",
  "pdf_url": "",
  "published": "2026-11-03",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "phishing",
  "lang": "ru",
  "importance": 1,
  "tier": "case",
  "tags": [
    "мошенничество",
    "социальная инженерия"
  ],
  "sectors": [
    "Потребители"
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
  "tldr": "F6 совместно со специалистами Минобороны выявила сеть как минимум из 11 сайтов, созданных за 11 дней с 17 октября 2026 года от имени вымышленного «Комитета по делам семей участников СВО». Сайты предлагают скачать билет на секретный концерт, запрашивают доступ к камере и имитируют выгрузку персональных данных, вероятно, чтобы затем запугивать жертв.",
  "summary": "Сайты оформлены как приглашение на концерт-награждение 7 ноября 2026 года без указания места. После нажатия «Скачать билет» страница запрашивает доступ к камере и вне зависимости от ответа имитирует выгрузку 2-НДФЛ, СНИЛС, паспортных данных, кредитной истории и регистрацию электронной подписи, показывает надпись «Сканирование лица» и имитирует скачивание APK-файла. На большинстве сайтов файл фактически не скачивался, на одном под видом APK находился аудиофайл. В отличие от летних фальшивых сайтов Минобороны, данные у посетителей не запрашиваются: по оценке F6, цель — внушить жертве, что её данные скомпрометированы, и использовать это для давления, вымогательства денег или подстрекательства к преступлениям. Домены сочетают слова geroy/geroi, koncert/concert, svo, zov и bilet в зонах .tech, .site, .online и .space; способ доставки ссылок не установлен, возможно — личные сообщения.",
  "key_findings": [
    "Не менее 11 фальшивых сайтов создано за 11 дней, начиная с 17 октября 2026 года.",
    "Сайты имитируют сканирование лица и выгрузку документов, не собирая данные фактически, — сценарий запугивания по аналогии с «имитацией взлома» госсервисов.",
    "Цель — родственники участников СВО; вероятный канал — личные сообщения по собранным контактам.",
    "Домены используют слова svo, zov, bilet, koncert в недорогих зонах .tech, .site, .online, .space."
  ],
  "stats": [
    {
      "value": "11",
      "label": "фальшивых сайтов «секретного концерта»"
    },
    {
      "value": "11 дней",
      "label": "за которые была создана сеть"
    }
  ],
  "recommendations": [
    "Не переходить по ссылкам от незнакомцев и запретить в мессенджерах звонки, сообщения и приглашения от незнакомых пользователей.",
    "Помнить, что представители госструктур не общаются через мессенджеры; при попытках запугивания посоветоваться с близкими и обратиться в полицию.",
    "Сообщать о подозрительных сайтах на платформу «Антифишинг»."
  ],
  "why_it_matters": "Кейс показывает развитие схем психологического давления, в которых злоумышленникам не нужно реально похищать данные: достаточно убедить жертву в компрометации, чтобы затем манипулировать ею.",
  "source_note": "Пресс-релиз F6 от 03.11.2026 (департамент Digital Risk Protection, совместно со специалистами Минобороны России).",
  "en": {
    "title": "Wrong door: cybercriminals invite relatives of special military operation participants to a secret concert",
    "tldr": "F6, together with specialists from Russia's Ministry of Defence, found a network of at least 11 sites created within 11 days from 17 October 2026 on behalf of a fictitious 'Committee for families of special military operation participants'. The sites offer a ticket to a secret concert, request camera access and simulate exfiltration of personal data, probably to intimidate victims later.",
    "summary": "The sites are styled as an invitation to an awards concert on 7 November 2026 with no venue given. After clicking 'Download ticket' the page asks for camera access and, regardless of the answer, simulates uploading tax certificates, social insurance numbers, passport data, credit history and an electronic signature registration, shows a 'face scanning' caption and simulates downloading an APK file. On most sites nothing was actually downloaded; on one, the 'APK' was an audio file. Unlike fake Ministry of Defence sites seen in the summer, no data are requested: F6 believes the aim is to convince victims that their data have been compromised and then use this to pressure them, extort money or incite crimes. Domains combine the words geroy/geroi, koncert/concert, svo, zov and bilet in the .tech, .site, .online and .space zones; the delivery method is unknown, possibly direct messages.",
    "key_findings": [
      "At least 11 fake sites were created in 11 days starting 17 October 2026.",
      "The sites simulate face scanning and document exfiltration without actually collecting data - an intimidation scenario similar to fake government account 'hacks'.",
      "Targets are relatives of special military operation participants; the likely channel is direct messages using harvested contacts.",
      "Domains use the words svo, zov, bilet and koncert in cheap .tech, .site, .online and .space zones."
    ],
    "stats": [
      {
        "value": "11",
        "label": "fake 'secret concert' sites"
      },
      {
        "value": "11 days",
        "label": "taken to build the network"
      }
    ],
    "recommendations": [
      "Do not follow links from strangers and block calls, messages and chat invitations from unknown users in messengers.",
      "Remember that government officials do not communicate via messengers; if someone tries to intimidate you, talk to people you trust and contact the police.",
      "Report suspicious sites to the Antiphishing platform."
    ],
    "why_it_matters": "The case shows how psychological pressure schemes evolve: attackers do not need to steal data, only to convince the victim that it has been compromised in order to manipulate them.",
    "source_note": "F6 press release of 3 Nov 2026 (Digital Risk Protection department, together with specialists from Russia's Ministry of Defence)."
  }
});
