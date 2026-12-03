RDB.add({
  "id": "2026-11-f6-court-summons-fakehack",
  "vendor": "f6",
  "title": "«Вам повестка в суд»: новый сценарий телефонных мошенников с имитацией взлома, утечками и дипфейками",
  "title_ru": "F6: мошенники рассылают «повестки в суд» в Telegram, имитируют взлом госсервиса и запугивают дипфейками",
  "url": "https://www.f6.ru/media-center/press-releases/fakehack-and-leaks/",
  "pdf_url": "",
  "published": "2026-11-23",
  "date_precision": "day",
  "added": "2026-12-03",
  "type": "phishing",
  "lang": "ru",
  "importance": 1,
  "tier": "case",
  "tags": [
    "мошенничество",
    "Telegram",
    "дипфейки",
    "социальная инженерия",
    "утечки данных"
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
    "T1566.003",
    "T1598"
  ],
  "tldr": "F6 зафиксировала новый сценарий целевых атак телефонных мошенников, применяемый как минимум с ноября 2026 года: в Telegram от имени «Реестр ФССП» приходит «повестка в суд», PDF ведёт на фальшивый сайт с имитацией взлома личного кабинета госсервиса, после чего жертву атакуют дипфейками и угрозами с нескольких аккаунтов.",
  "summary": "Сообщение содержит настоящие ФИО жертвы, а адрес суда обещан в приложенном PDF «Постановление [ФИО]». Файл не вредоносный, но целиком является ссылкой на уникальный для каждой жертвы сайт без домена — только IP-адрес. На сайте жертве предлагают «подтвердить просмотр материалов дела» шестизначным кодом, который тут же показывается во всплывающем уведомлении, после чего выводится сообщение о «взломе» аккаунта госсервиса и номер «службы поддержки» — мошеннического колл-центра. Одновременно с разных аккаунтов приходят дипфейки и угрозы, а от имени госсервиса — фальшивые уведомления о выгрузке документов и оформлении доверенностей; в переписке используются данные из утечек.",
  "key_findings": [
    "Приманка — «уведомление о явке в суд» от аккаунта «Реестр ФССП» с реальными ФИО получателя.",
    "Ссылка в PDF уникальна для каждой жертвы и ведёт на сайт, доступный только по IP-адресу.",
    "Сайт сам выдаёт «код подтверждения» и сразу показывает фальшивое сообщение о взломе госсервиса.",
    "Жертву атакуют параллельно с нескольких аккаунтов, используя дипфейки и сведения из утечек данных.",
    "Цель — заставить человека самому позвонить в мошеннический колл-центр."
  ],
  "stats": [
    {
      "value": "11.2026",
      "label": "начало использования сценария (не позднее)"
    },
    {
      "value": "6",
      "label": "цифр в «коде подтверждения», который сайт показывает сам"
    }
  ],
  "recommendations": [
    "Не открывать документы от незнакомых аккаунтов в мессенджерах; судебные повестки не приходят через Telegram.",
    "Проверять сведения о судебных делах и состоянии аккаунта только на официальных сайтах.",
    "Не звонить по номерам «службы поддержки» из сообщений и всплывающих окон."
  ],
  "why_it_matters": "Мошенники комбинируют утечки персональных данных, дипфейки и многоканальное давление — персонализированные сценарии повышают доверие жертвы и снижают эффективность общих предупреждений.",
  "source_note": "Пресс-релиз F6 (департамент противодействия финансовому мошенничеству) от 23.11.2026; число пострадавших и ущерб не раскрываются.",
  "en": {
    "title": "'You are summoned to court': a new phone scam scenario with simulated hacking, data leaks and deepfakes",
    "tldr": "F6 recorded a new targeted phone fraud scenario in use since at least November 2026: a 'court summons' arrives in Telegram from a 'Bailiff Registry' account, a PDF leads to a fake site simulating a hack of the victim's government services account, and the victim is then hit with deepfakes and threats from several accounts.",
    "summary": "The message contains the victim's real full name, while the court address is promised in an attached PDF named 'Ruling [name]'. The file is not malicious but is entirely a link to a site unique to each victim with no domain, only an IP address. The site asks the victim to 'confirm viewing the case files' with a six-digit code that it immediately displays in a pop-up, then shows a message about the government services account being 'hacked' and a 'support' number that belongs to a scam call centre. At the same time, deepfakes and threats arrive from different accounts, along with fake government notifications about document exports and powers of attorney; the messages use data from leaks.",
    "key_findings": [
      "The lure is a 'notice to appear in court' from a 'Bailiff Registry' account with the recipient's real name.",
      "The PDF link is unique per victim and leads to a site reachable only by IP address.",
      "The site generates its own 'confirmation code' and immediately shows a fake government account hack message.",
      "Victims are attacked in parallel from several accounts using deepfakes and leaked personal data.",
      "The aim is to make the person call the scam call centre themselves."
    ],
    "stats": [
      {
        "value": "11.2026",
        "label": "scenario in use since (at the latest)"
      },
      {
        "value": "6",
        "label": "digits in the 'confirmation code' the site displays itself"
      }
    ],
    "recommendations": [
      "Do not open documents from unknown messenger accounts; court summons are not delivered via Telegram.",
      "Verify court cases and account status only on official websites.",
      "Never call 'support' numbers from messages or pop-ups."
    ],
    "why_it_matters": "Fraudsters combine leaked personal data, deepfakes and multi-channel pressure; personalised scenarios increase victim trust and blunt generic warnings.",
    "source_note": "F6 press release (financial fraud prevention department) of 23 November 2026; the number of victims and losses are not disclosed."
  }
});
