RDB.add({
  "id": "2026-12-kaspersky-moon-likho-torrents",
  "vendor": "kaspersky-securelist",
  "title": "Moon Likho наблюдает за вами из торрентов. Часть 1",
  "title_ru": "Moon Likho: от майнеров на торрент-трекерах к кибершпионажу — бэкдор MoonTitle и загрузчики HappyLink",
  "url": "https://securelist.ru/tr/moon-likho-part-1-miners-and-moontitle/117968/",
  "pdf_url": "",
  "published": "2026-12-09",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "apt",
  "lang": "ru",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "торренты",
    "пиратский контент",
    "криптомайнеры",
    "бэкдоры",
    "загрузчики",
    "Node.js"
  ],
  "sectors": [
    "Госсектор",
    "Потребители"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [
    "Moon Likho"
  ],
  "malware": [
    "MoonTitle",
    "CortelMoney",
    "MoonHauler",
    "HappyLink",
    "HappyLink2",
    "XMRig"
  ],
  "cves": [],
  "ttps": [
    "T1204.002",
    "T1036.007",
    "T1027",
    "T1059.007",
    "T1059.003",
    "T1053.005",
    "T1543.003",
    "T1112",
    "T1082",
    "T1016.001",
    "T1071.001",
    "T1105",
    "T1496"
  ],
  "tldr": "Первая часть расследования «Лаборатории Касперского» о группировке Moon Likho, активной как минимум с 2017 года: она распространяла майнер CortelMoney и бэкдор MoonTitle через русскоязычные сайты с читами и пиратским софтом и партнёрскую программу для торрент-трекеров, а с конца 2022 года перешла к скрытому наблюдению за жертвами, в том числе интересуясь рабочими станциями российского госсектора.",
  "summary": "Расследование началось в мае 2026 года, когда при установке Kaspersky Endpoint Security у нового клиента нашли неизвестное ВПО, получавшее обновления с C2 и выполнявшее произвольный JavaScript. Код и инфраструктура связали находку с кампаниями майнеров со второй половины 2017 года. Схема заражения: пользователь скачивает «пиратский» файл (читы, игры, софт) на сайте партнёрской программы, получает защищённый паролем архив с приманкой вида .torrent.exe или BAT-файлом; загрузчик MoonHauler (C# или BAT) распаковывает 7-Zip, node.exe, main.js и raw.bin, после чего main.js расшифровывает полезную нагрузку XOR. Бэкдор MoonTitle на Node.js закрепляется через планировщик задач от имени SYSTEM, хранит данные в реестре, проверяет ответы C2 по RSA и SHA-256 и синхронизируется раз в 4 часа. В 2018 году заработала партнёрская программа для владельцев торрент-трекеров, плативших за заражения; с середины 2020 года вместо CortelMoney и MoonTitle распространялся загрузчик HappyLink (закрепление через NSSM), затем HappyLink2 с ежечасным получением заданий. В конце 2022 года партнёрская программа закрылась, и основным направлением стал кибершпионаж. Авторы описывают группу как проукраинскую; возможная связь с задержанным в 2018 году организатором международного ботнета упоминается, но уверенной атрибуции нет. Вторая часть обещана отдельно.",
  "key_findings": [
    "Moon Likho активна как минимум с 2017 года: сначала монетизировала заражения через майнер CortelMoney на базе XMRig, с конца 2022 года перешла к кибершпионажу.",
    "Распространение — русскоязычные сайты с читами, модами и пиратским ПО, а также партнёрская программа 2018 года, платившая владельцам торрент-трекеров за заражения посетителей.",
    "Приманки маскируются под Windows, Photoshop, AutoCAD, MATLAB, CCleaner и учебные материалы по ИБ с двойным расширением .torrent.exe; в статье перечислено 53 имени файлов-приманок.",
    "Встроенный node.exe позволяет запускать JavaScript-бэкдор MoonTitle и загрузчики HappyLink без установленного Node.js; закрепление — планировщик задач от имени SYSTEM и службы через NSSM.",
    "Заражения через пиратский контент сохранились и после перехода к шпионажу; среди интересов группы — рабочие станции российского госсектора."
  ],
  "stats": [
    {
      "value": "2017",
      "label": "год начала активности группировки"
    },
    {
      "value": "4 часа",
      "label": "интервал синхронизации бэкдора MoonTitle с C2"
    },
    {
      "value": "53",
      "label": "имени файлов-приманок MoonHauler в статье"
    },
    {
      "value": "~50",
      "label": "MD5-хешей вредоносных ISO-образов в индикаторах"
    }
  ],
  "recommendations": [
    "Запретить установку пиратского и непроверенного ПО на рабочих станциях, особенно в госсекторе, и контролировать загрузки с файлообменников.",
    "Отслеживать запуск node.exe и JavaScript из нестандартных каталогов, создание служб через NSSM и задач планировщика от имени SYSTEM.",
    "Включить отображение расширений файлов, чтобы двойные расширения вида .torrent.exe были заметны пользователям.",
    "Проверить инфраструктуру по опубликованным индикаторам компрометации (домены, IP-адреса, хеши)."
  ],
  "why_it_matters": "Кейс показывает, как массовая инфраструктура заражения через пиратский контент годами сохраняет доступ к тысячам машин и затем превращается в инструмент выборочного шпионажа, в том числе за организациями госсектора.",
  "source_note": "Статья Securelist (securelist.ru, раздел Threat Response, автор AMR) от 09.12.2026, сверено с пересказом SecurityLab от того же дня. Отдельного раздела с рекомендациями в статье нет — рекомендации сформулированы по описанным техникам. Число заражённых устройств в первой части не приводится.",
  "en": {
    "title": "Moon Likho is watching you from torrents. Part 1",
    "tldr": "Part one of Kaspersky's investigation into Moon Likho, a group active since at least 2017: it spread the CortelMoney miner and the MoonTitle backdoor through Russian-language cheat and pirated-software sites and an affiliate programme for torrent trackers, and since late 2022 has switched to covert surveillance of victims, including interest in Russian public-sector workstations.",
    "summary": "The investigation began in May 2026 when unknown malware receiving updates from a C2 server and executing arbitrary JavaScript was found while installing Kaspersky Endpoint Security for a new customer. Code and infrastructure linked it to miner campaigns dating back to the second half of 2017. Infection chain: a user downloads a 'pirated' file (cheats, games, software) from an affiliate site and receives a password-protected archive with a .torrent.exe lure or a BAT file; the MoonHauler loader (C# or BAT) unpacks 7-Zip, node.exe, main.js and raw.bin, and main.js XOR-decrypts the payload. The Node.js MoonTitle backdoor persists via a scheduled task running as SYSTEM, stores data in the registry, verifies C2 responses with RSA and SHA-256 and syncs every 4 hours. In 2018 an affiliate programme paid torrent tracker owners for infections; from mid-2020 the HappyLink loader (NSSM persistence) replaced CortelMoney and MoonTitle, followed by HappyLink2 fetching tasks hourly. In late 2022 the affiliate programme was shut down and cyberespionage became the main focus. The authors describe the group as pro-Ukrainian; a possible link to an international botnet operator arrested in 2018 is mentioned without confident attribution. Part two is to follow.",
    "key_findings": [
      "Moon Likho has been active since at least 2017: it first monetised infections with the XMRig-based CortelMoney miner and moved to cyberespionage in late 2022.",
      "Distribution relied on Russian-language cheat, mod and pirated-software sites and a 2018 affiliate programme that paid torrent tracker owners for infecting visitors.",
      "Lures impersonate Windows, Photoshop, AutoCAD, MATLAB, CCleaner and security training materials with a double .torrent.exe extension; the article lists 53 lure file names.",
      "A bundled node.exe lets the JavaScript MoonTitle backdoor and HappyLink loaders run without Node.js installed; persistence uses scheduled tasks as SYSTEM and NSSM services.",
      "Infection via pirated content continued after the shift to espionage; the group's interests include Russian public-sector workstations."
    ],
    "stats": [
      {
        "value": "2017",
        "label": "year the group's activity began"
      },
      {
        "value": "4 hours",
        "label": "MoonTitle C2 sync interval"
      },
      {
        "value": "53",
        "label": "MoonHauler lure file names listed in the article"
      },
      {
        "value": "~50",
        "label": "MD5 hashes of malicious ISO images in the IoCs"
      }
    ],
    "recommendations": [
      "Ban pirated and unverified software on workstations, especially in the public sector, and control downloads from file-sharing sites.",
      "Monitor node.exe and JavaScript launched from non-standard directories, NSSM service creation and scheduled tasks running as SYSTEM.",
      "Show file extensions so that double extensions such as .torrent.exe are visible to users.",
      "Check infrastructure against the published indicators of compromise (domains, IP addresses, hashes)."
    ],
    "why_it_matters": "The case shows how mass infection infrastructure built on pirated content can retain access to many machines for years and then turn into a tool for selective espionage, including against public-sector organisations.",
    "source_note": "Securelist article (securelist.ru, Threat Response section, author AMR) of 9 Dec 2026, cross-checked with SecurityLab's summary of the same day. The article has no recommendations section; recommendations are derived from the described techniques. Part one gives no count of infected devices."
  }
});
