RDB.add({
  "id": "2026-10-solar-hypeagent-rat",
  "vendor": "solar",
  "title": "HypeAgent: возможности RAT, скрытое управление и 195 команд",
  "title_ru": "Solar 4RAYS: HypeAgent — RAT «старой школы» со 195 командами, HVNC, скрытым RDP, HTTPS-прокси и проверкой украденных сессий ChatGPT, Claude и Cursor",
  "url": "https://rt-solar.ru/solar-4rays/blog/7135/",
  "pdf_url": "",
  "published": "2026-10-16",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "other",
  "lang": "ru",
  "importance": 1,
  "tier": "case",
  "tags": [
    "RAT",
    "стилеры",
    "HVNC",
    "майнеры",
    "криптовалюта",
    "фишинг"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "HypeAgent"
  ],
  "cves": [],
  "ttps": [
    "T1566.001",
    "T1204.002",
    "T1059.007",
    "T1059.001",
    "T1027.003",
    "T1055",
    "T1539",
    "T1115",
    "T1496",
    "T1112",
    "T1557"
  ],
  "tldr": "Solar 4RAYS разобрал HypeAgent — многофункциональный RAT, распространяемый через JavaScript-вложения под видом заказов и платёжных документов. В исследованном образце 195 команд верхнего уровня: от HVNC и скрытого RDP до HTTPS-прокси, криптоклиппера, майнера и проверки украденных cookies на десятках сервисов, включая ChatGPT, Claude и Cursor.",
  "summary": "Вложения с именами вроде RFQ 8498.js и PI_93842_Remitance.js скрыто запускают PowerShell, после чего цепочка .NET-загрузчиков работает в памяти; одна из последних стадий спрятана в чанке iTXt корректного PNG-файла (около 2,44 МБ, почти 79% файла), а HypeAgent запускается внутри svchost.exe. Помимо стандартного арсенала (файлы, процессы, службы, реестр, камера, микрофон, буфер обмена, DLL-инъекция, автозапуск) он предлагает три способа удалённого управления: трансляцию экрана, HVNC с клонированием браузерного профиля и Hidden RDP через подмену ServiceDll на собственные обёртки TermWrap.dll и UmWrap.dll. HypeAgent умеет поднимать HTTPS-прокси с отключением QUIC для вмешательства в веб-трафик, проверять украденные cookies через API десятков сервисов, модифицировать ASAR-архивы electron-кошельков (Exodus) для перехвата паролей и сид-фраз, а встроенный майнер учитывает питание от батареи и активность пользователя. Есть и «развлекательные» функции вроде открытия лотка CD-привода.",
  "key_findings": [
    "HypeAgent распространяется через почтовые JavaScript-вложения на деловые темы (заказы, оплата, поставки).",
    "Полезная нагрузка прячется в метаданных PNG и запускается в памяти svchost.exe.",
    "В образце 195 команд верхнего уровня, включая HVNC, Hidden RDP и HTTPS-прокси для перехвата веб-трафика.",
    "Украденные cookies проверяются через API сервисов (Discord, Steam, GitHub, Telegram, Binance, ChatGPT, Claude, Cursor и др.), чтобы отделить рабочие сессии.",
    "Внедрение в electron-кошельки (Exodus) нацелено на пароли, PIN-коды, сид-фразы и приватные ключи."
  ],
  "stats": [
    {
      "value": "195",
      "label": "команд верхнего уровня в исследованном образце"
    },
    {
      "value": "2,44 МБ",
      "label": "зашифрованная нагрузка в чанке iTXt PNG (около 79% файла)"
    },
    {
      "value": "3",
      "label": "способа удалённого управления рабочим столом"
    }
  ],
  "recommendations": [
    "Блокировать на почтовом шлюзе вложения JavaScript и других скриптовых форматов.",
    "Контролировать изменения параметра ServiceDll службы удалённых рабочих столов и появление DLL в %ProgramData%.",
    "Отслеживать запуск PowerShell из Windows Script Host и аномальные изменения прокси-настроек WinINet."
  ],
  "why_it_matters": "HypeAgent показывает тренд на кражу не паролей, а действующих сессий, включая аккаунты ИИ-сервисов и инструментов разработки, и сочетает в одном трояне средства шпионажа, мошенничества и майнинга.",
  "source_note": "Исследование Solar 4RAYS в блоге ГК «Солар» от 16.10.2026.",
  "en": {
    "title": "HypeAgent: RAT capabilities, hidden control and 195 commands",
    "tldr": "Solar 4RAYS analysed HypeAgent, a multi-functional RAT spread via JavaScript attachments disguised as orders and payment documents. The examined sample has 195 top-level commands, from HVNC and hidden RDP to an HTTPS proxy, crypto clipper, miner and validation of stolen cookies on dozens of services including ChatGPT, Claude and Cursor.",
    "summary": "Attachments named like RFQ 8498.js and PI_93842_Remitance.js silently launch PowerShell, after which a chain of .NET loaders runs in memory; one of the last stages is hidden in the iTXt chunk of a valid PNG file (about 2.44 MB, almost 79% of the file), and HypeAgent runs inside svchost.exe. Besides the standard arsenal (files, processes, services, registry, webcam, microphone, clipboard, DLL injection, autostart) it offers three remote control methods: screen streaming, HVNC with browser profile cloning, and Hidden RDP by redirecting ServiceDll to its own TermWrap.dll and UmWrap.dll wrappers. HypeAgent can run an HTTPS proxy with QUIC disabled to tamper with web traffic, validate stolen cookies via the APIs of dozens of services, modify ASAR archives of Electron wallets (Exodus) to capture passwords and seed phrases, and its built-in miner considers battery power and user activity. It also has 'prank' features such as opening the CD tray.",
    "key_findings": [
      "HypeAgent spreads via business-themed JavaScript email attachments (orders, payments, supplies).",
      "The payload is hidden in PNG metadata and runs in memory inside svchost.exe.",
      "The sample has 195 top-level commands, including HVNC, Hidden RDP and an HTTPS proxy for intercepting web traffic.",
      "Stolen cookies are validated via service APIs (Discord, Steam, GitHub, Telegram, Binance, ChatGPT, Claude, Cursor and others) to separate live sessions.",
      "Injection into Electron wallets (Exodus) targets passwords, PINs, seed phrases and private keys."
    ],
    "stats": [
      {
        "value": "195",
        "label": "top-level commands in the examined sample"
      },
      {
        "value": "2.44 MB",
        "label": "encrypted payload in a PNG iTXt chunk (about 79% of the file)"
      },
      {
        "value": "3",
        "label": "methods of remote desktop control"
      }
    ],
    "recommendations": [
      "Block JavaScript and other script attachments at the email gateway.",
      "Monitor changes to the Remote Desktop Services ServiceDll parameter and new DLLs in %ProgramData%.",
      "Watch for PowerShell launched from Windows Script Host and anomalous WinINet proxy changes."
    ],
    "why_it_matters": "HypeAgent reflects the trend towards stealing live sessions rather than passwords, including AI service and developer tool accounts, and combines espionage, fraud and mining in one trojan.",
    "source_note": "Solar 4RAYS research on the Solar group blog, 16 Oct 2026."
  }
});
