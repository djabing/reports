RDB.add({
  "id": "2026-12-netskope-clickfix-year-end-surge",
  "vendor": "netskope",
  "title": "The ClickFix Year-End Surge: 2026 Social Engineering Lures, Techniques, and Payloads",
  "title_ru": "Netskope: число организаций, затронутых ClickFix, за год выросло в 10 раз — новые техники Win+X, msiexec /package и EtherHiding",
  "url": "https://threatlabs.netskope.com/blog/2026/12/clickfix_surge",
  "pdf_url": "",
  "published": "2026-12-08",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "phishing",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "ClickFix",
    "социальная инженерия",
    "фальшивая капча",
    "EtherHiding",
    "инфостилер",
    "LOLBin"
  ],
  "sectors": [
    "Финансы",
    "ИТ",
    "Все отрасли"
  ],
  "regions": [
    "Глобально",
    "США",
    "Индия",
    "Бразилия",
    "Австралия",
    "Великобритания"
  ],
  "actors": [],
  "malware": [
    "Vidar",
    "LimeLogger"
  ],
  "cves": [],
  "ttps": [
    "T1204.004",
    "T1218.007",
    "T1059.001",
    "T1102",
    "T1027",
    "T1564.003",
    "T1555.003",
    "T1553.002"
  ],
  "tldr": "По телеметрии Netskope, в ноябре 2026 года кампании ClickFix затронули 569 организаций и 1053 пользователя — примерно в 10 раз больше организаций, чем в ноябре 2025 года. Атакующие перешли на запуск через меню Win+X, недокументированный ключ msiexec /package и получение адресов C2 из смарт-контрактов Ethereum и Polygon.",
  "summary": "Активность росла с сентября, резко поднялась в ноябре и продолжала расти в начале декабря; в первом полугодии был всплеск в июне (173 организации). Основные цели — США, Индия, Бразилия, Австралия и Великобритания; отрасли — финансы, банки и технологии. Новые приёмы ноябрьской волны: инструкция открыть меню Win+X и запустить Terminal (минуя журнал RunMRU и привычную цепочку explorer.exe), вызов msiexec.exe с ключом /package для удалённых пакетов, которого нет в документации LOLBAS, смешанный регистр имён, Unicode-пробелы для скрытия URL, скрытие окна через WMI. Страницы-приманки не содержат статической инфраструктуры: JavaScript запрашивает адрес бэкенда из смарт-контрактов Ethereum, Polygon или Base. В ноябре Netskope выделила пять семейств нагрузок: RAT на .NET 8 Native AOT, Node.js-стилер, Vidar с поддельно выданным сертификатом DigiCert, кейлоггер LimeLogger и скомпилированный стилер для macOS. Сохраняются каналы 2025 года: SEO-PDF с поддельной капчей, взломанные сайты и фальшивые рекрутеры в соцсетях.",
  "key_findings": [
    "В ноябре 2026 года ClickFix затронул 569 организаций и 1053 пользователя — примерно в 10 раз больше организаций, чем годом ранее.",
    "Запуск через Win+X и Windows Terminal обходит детекты, завязанные на диалог «Выполнить» и RunMRU.",
    "Ключ msiexec /package для удалённой установки не описан в LOLBAS и пропускается правилами, ищущими /i.",
    "Адреса C2 всё чаще получают из смарт-контрактов блокчейна, что делает инфраструктуру устойчивой к блокировкам.",
    "Скриптовые нагрузки сменяются скомпилированными бинарниками, в том числе для macOS."
  ],
  "stats": [
    {
      "value": "569",
      "label": "организаций затронуто ClickFix в ноябре 2026 года"
    },
    {
      "value": "≈10×",
      "label": "рост числа затронутых организаций к ноябрю 2025 года"
    },
    {
      "value": "1053",
      "label": "пользователя, столкнувшихся с ClickFix в ноябре"
    },
    {
      "value": "5",
      "label": "семейств нагрузок в ноябрьской волне"
    }
  ],
  "recommendations": [
    "Использовать блокировку на уровне веб-шлюза как основной контроль против ClickFix.",
    "Отслеживать запуск PowerShell из WindowsTerminal.exe, пути Win+X и Win+R, а также msiexec.exe с /package и удалёнными URL.",
    "Ограничить доступ к диалогу «Выполнить» и терминалу у пользователей, которым они не нужны, и обучать сотрудников распознавать поддельные капчи."
  ],
  "why_it_matters": "ClickFix стал одной из главных техник первичного доступа 2026 года, и операторы быстро меняют способы запуска, чтобы обойти правила детектирования, созданные за последний год.",
  "source_note": "Блог Netskope Threat Labs (Jan Michael Alcantara), 8.12.2026; цифры — по телеметрии Netskope. IoC опубликованы в репозитории Netskope на GitHub.",
  "en": {
    "tldr": "Netskope telemetry shows ClickFix campaigns affected 569 organisations and 1,053 users in November 2026, about ten times as many organisations as in November 2025. Attackers have moved to launching via the Win+X menu, the undocumented msiexec /package switch and C2 addresses resolved from Ethereum and Polygon smart contracts.",
    "summary": "Activity rose from September, climbed sharply in November and was still rising in early December; the first half had a spike in June (173 organisations). The main targets were the US, India, Brazil, Australia and the UK, and the leading sectors finance, banking and technology. New tricks in the November wave include telling victims to open the Win+X menu and launch Terminal (bypassing RunMRU logging and the usual explorer.exe chain), calling msiexec.exe with the /package switch for remote packages, which LOLBAS does not document, mixed-case binary names, Unicode whitespace to hide URLs and WMI window hiding. Lure pages hold no static infrastructure: JavaScript resolves the backend from Ethereum, Polygon or Base smart contracts. In November Netskope identified five payload families: a .NET 8 Native AOT RAT, a Node.js stealer, Vidar signed with a fraudulently issued DigiCert-chained certificate, the LimeLogger keylogger and a compiled macOS stealer. 2025 channels persist: SEO PDFs with fake CAPTCHAs, compromised websites and fake recruiters on social media.",
    "key_findings": [
      "In November 2026 ClickFix affected 569 organisations and 1,053 users, about ten times as many organisations as a year earlier.",
      "Launching via Win+X and Windows Terminal evades detections tied to the Run dialog and RunMRU.",
      "The msiexec /package switch for remote installs is not in LOLBAS and slips past rules looking for /i.",
      "C2 addresses are increasingly resolved from blockchain smart contracts, making infrastructure takedown-resistant.",
      "Scripted payloads are giving way to compiled binaries, including on macOS."
    ],
    "stats": [
      {
        "value": "569",
        "label": "organisations affected by ClickFix in November 2026"
      },
      {
        "value": "≈10×",
        "label": "growth in affected organisations versus November 2025"
      },
      {
        "value": "1,053",
        "label": "users who encountered ClickFix in November"
      },
      {
        "value": "5",
        "label": "payload families in the November wave"
      }
    ],
    "recommendations": [
      "Use web-gateway blocking as the primary ClickFix control.",
      "Monitor PowerShell spawned by WindowsTerminal.exe, Win+X and Win+R paths, and msiexec.exe with /package and remote URLs.",
      "Restrict the Run dialog and terminal for users who do not need them and train staff to recognise fake CAPTCHAs."
    ],
    "why_it_matters": "ClickFix has become one of the main initial-access techniques of 2026, and operators are quickly changing launch methods to evade the detection rules built over the past year.",
    "source_note": "Netskope Threat Labs blog (Jan Michael Alcantara), 8 Dec 2026; figures from Netskope telemetry. IoCs are in Netskope's GitHub repository."
  }
});
