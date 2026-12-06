RDB.add({
  "id": "2026-09-kaspersky-hacking-cat-toolkit",
  "vendor": "kaspersky-securelist",
  "title": "Распутывая клубок: разбираем инструментарий группировки Hacking Cat",
  "title_ru": "Хактивисты Hacking Cat атакуют российские организации через Exchange: Gorilla RAT, четыре версии Monkey Ransomware и новый вайпер Nemo Wiper",
  "url": "https://securelist.ru/tr/hacking-cat/117062/",
  "pdf_url": "",
  "published": "2026-09-11",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "apt",
  "lang": "ru",
  "importance": 2,
  "tier": "case",
  "tags": [
    "хактивисты",
    "вымогатели",
    "вайпер",
    "RAT",
    "Exchange",
    "туннелирование",
    "ИИ-вредоносы"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "Securelist разбирает арсенал хактивистской группировки Hacking Cat («Хакерский кiт»), атакующей организации в России: самописный Gorilla RAT с TCP-туннелированием, шифровальщик Monkey Ransomware в версиях на Rust, .NET, C++ и Go (для Linux и ESXi) и новый вайпер Nemo Wiper. Группа делит инструменты и инфраструктуру с Cyber Anarchy Squad и Ukrainian Cyber Alliance, есть пересечения с группировкой Thor.",
  "summary": "Telegram-канал Hacking Cat создан в феврале 2024 года; до лета 2025-го группа занималась дефейсами и утечками данных, затем сменила профиль. Первоначальный доступ — предположительно через уязвимости Exchange (CVE-2021-26855 и CVE-2026-42897). Сначала разворачивалась обратная оболочка на Go с WebSocket, после января 2026 года переписанная в Gorilla RAT: проверки на песочницу по длительности сна, закрепление через ключ Run, туннелирование TCP (команды tconnect/tdata/tclose), в части образцов — управление через VNC; основной C2 — с панелью Lissa C2. Monkey Ransomware появился в конце лета — начале осени 2025 года, и к концу весны 2026-го вышло множество вариаций: версия на Rust (ChaCha20-Poly1305) в ряде сборок не сохраняет ключ и фактически работает как вайпер, версия на .NET (AES-256-CBC) крадёт учётные данные Outlook, версия на C++ обходит AMSI, отключает ETW и чистит журналы, версия на Go для Linux и ESXi содержит бессмысленное там удаление теневых копий — авторы видят в этом признак разработки с помощью генеративного ИИ. Найден и тестовый Hydra Ransomware с идентичной запиской. В атаке, совместной с Cyber Anarchy Squad, применялся шифровальщик ClearWater, самый популярный среди проукраинских хактивистов (предположительно распространяется как RaaS). В инциденте, приписанном совместно с Ukrainian Cyber Alliance, использовалась цепочка, ранее замеченная у 4BID и BO Team (сетевой провайдер-DLL, загрузка в безопасном режиме), но с новой нагрузкой — Nemo Wiper: он показывает фальшивый экран обновления Windows, блокирует ввод, отключает USB-накопители, останавливает СУБД и гипервизоры, перезаписывает фрагменты файлов случайными данными и забивает свободное место файлами .lock. Общий SSH-отпечаток серверов связал инфраструктуру Gorilla RAT, ClearWater и Cobalt Strike 2025 года; одна из цепочек через уязвимость SharePoint CVE-2021-27076 выходила на адрес, ранее связанный с группой Thor.",
  "key_findings": [
    "Hacking Cat перешла от дефейсов и утечек к разрушительным атакам на российские организации; вход — предположительно через уязвимости Exchange.",
    "Gorilla RAT (Go, WebSocket) — развитие обратной оболочки после января 2026 года: туннелирование TCP во внутреннюю сеть, VNC, антипесочные проверки.",
    "Monkey Ransomware существует минимум в четырёх версиях (Rust, .NET, C++, Go для Linux/ESXi); часть сборок не сохраняет ключ и по сути является вайпером.",
    "Быстрое появление множества вариаций и ошибки вроде удаления теневых копий в Linux-версии указывают на вероятное использование генеративного ИИ при разработке.",
    "Новый Nemo Wiper доставляется цепочкой, известной по атакам 4BID и BO Team: хактивистские группы, вероятно, пользуются общим источником самописных инструментов.",
    "Общая инфраструктура связывает Gorilla RAT, ClearWater и Cobalt Strike; найдено возможное пересечение с группировкой Thor."
  ],
  "stats": [
    {
      "value": "4",
      "label": "версии Monkey Ransomware: Rust, .NET, C++, Go"
    },
    {
      "value": "3",
      "label": "уязвимости Exchange и SharePoint в цепочках атак"
    },
    {
      "value": "фев. 2024",
      "label": "создан Telegram-канал группы"
    },
    {
      "value": "~95 МБ",
      "label": "размер файлов-заполнителей, которыми Nemo Wiper забивает диск"
    }
  ],
  "actors": [
    "Hacking Cat",
    "Cyber Anarchy Squad",
    "Ukrainian Cyber Alliance",
    "Thor"
  ],
  "malware": [
    "Gorilla RAT",
    "Monkey Ransomware",
    "Hydra Ransomware",
    "ClearWater",
    "Nemo Wiper",
    "Cobalt Strike"
  ],
  "cves": [
    "CVE-2021-26855",
    "CVE-2026-42897",
    "CVE-2021-27076"
  ],
  "ttps": [
    "T1190",
    "T1071.001",
    "T1572",
    "T1547.001",
    "T1497.003",
    "T1562.001",
    "T1070.001",
    "T1486",
    "T1485",
    "T1490"
  ],
  "recommendations": [
    "Срочно закрыть известные уязвимости Exchange и SharePoint, включая старые (CVE-2021-26855, CVE-2021-27076), и проверить периметр на признаки веб-шеллов и обратных оболочек.",
    "Отслеживать WebSocket-соединения с внешними адресами, добавление исключений в Defender, очистку журналов и удаление теневых копий — характерные этапы атак группы.",
    "Контролировать регистрацию новых сетевых провайдеров, принудительную загрузку в безопасном режиме и создание локальных учётных записей — так работает цепочка доставки Nemo Wiper.",
    "Хранить резервные копии изолированно, включая среды ESXi и Linux, и отрабатывать восстановление после разрушительных атак без возможности выкупа."
  ],
  "why_it_matters": "Хактивисты, атакующие Россию, быстро наращивают собственный арсенал разрушительного ПО (в том числе, вероятно, с помощью ИИ) и обмениваются инструментами между группами, поэтому атрибуция усложняется, а данные жертв часто невозможно восстановить даже после выкупа.",
  "source_note": "Статья Securelist.ru (только на русском) с техническим анализом и индикаторами компрометации; дополнительные IoC и YARA-правила доступны клиентам сервиса аналитических отчётов Kaspersky. Связь с Thor оценена авторами как возможная.",
  "en": {
    "title": "Untangling the knot: analysing the Hacking Cat group's toolkit",
    "tldr": "Securelist analyses the arsenal of the Hacking Cat hacktivist group, which attacks organisations in Russia: the custom Gorilla RAT with TCP tunnelling, Monkey Ransomware in Rust, .NET, C++ and Go (for Linux and ESXi) versions, and a new Nemo Wiper. The group shares tools and infrastructure with Cyber Anarchy Squad and Ukrainian Cyber Alliance, with overlaps with the Thor group.",
    "summary": "Hacking Cat's Telegram channel was created in February 2024; until summer 2025 the group focused on defacements and data leaks before changing profile. Initial access is presumably via Exchange vulnerabilities (CVE-2021-26855 and CVE-2026-42897). A Go reverse shell over WebSocket was deployed first and, after January 2026, rewritten into Gorilla RAT: sandbox checks based on sleep duration, persistence via the Run key, TCP tunnelling (tconnect/tdata/tclose commands) and, in some samples, VNC control; the main C2 hosts a Lissa C2 panel. Monkey Ransomware appeared in late summer to early autumn 2025, with many variations by late spring 2026: the Rust version (ChaCha20-Poly1305) in some builds does not store the key and effectively acts as a wiper, the .NET version (AES-256-CBC) steals Outlook credentials, the C++ version bypasses AMSI, disables ETW and clears logs, and the Go version for Linux and ESXi contains shadow-copy deletion that makes no sense there, which the authors see as a sign of development with generative AI. A test Hydra Ransomware with an identical ransom note was also found. In an attack carried out together with Cyber Anarchy Squad, the ClearWater ransomware was used, the most popular among pro-Ukrainian hacktivists (presumably distributed as RaaS). In an incident shared with Ukrainian Cyber Alliance, a chain previously seen with 4BID and BO Team (a network provider DLL, safe-mode boot) delivered a new payload, Nemo Wiper: it shows a fake Windows update screen, blocks input, disables USB storage, stops DBMS and hypervisor services, overwrites file fragments with random data and fills free disk space with .lock files. A shared SSH fingerprint linked Gorilla RAT, ClearWater and 2025 Cobalt Strike infrastructure; one chain exploiting SharePoint CVE-2021-27076 reached an address previously linked to the Thor group.",
    "key_findings": [
      "Hacking Cat moved from defacements and leaks to destructive attacks on Russian organisations; entry is presumably via Exchange vulnerabilities.",
      "Gorilla RAT (Go, WebSocket) evolved from a reverse shell after January 2026: TCP tunnelling into the internal network, VNC and anti-sandbox checks.",
      "Monkey Ransomware exists in at least four versions (Rust, .NET, C++, Go for Linux/ESXi); some builds do not keep the key and are effectively wipers.",
      "The rapid appearance of many variants and errors such as shadow-copy deletion in the Linux version point to likely use of generative AI in development.",
      "The new Nemo Wiper is delivered via a chain known from 4BID and BO Team attacks: hacktivist groups probably share a common source of custom tools.",
      "Shared infrastructure links Gorilla RAT, ClearWater and Cobalt Strike; a possible overlap with the Thor group was found."
    ],
    "stats": [
      {
        "value": "4",
        "label": "Monkey Ransomware versions: Rust, .NET, C++, Go"
      },
      {
        "value": "3",
        "label": "Exchange and SharePoint vulnerabilities in attack chains"
      },
      {
        "value": "Feb 2024",
        "label": "group's Telegram channel created"
      },
      {
        "value": "~95 MB",
        "label": "size of filler files Nemo Wiper writes to fill the disk"
      }
    ],
    "recommendations": [
      "Patch known Exchange and SharePoint vulnerabilities urgently, including old ones (CVE-2021-26855, CVE-2021-27076), and check the perimeter for web shells and reverse shells.",
      "Monitor WebSocket connections to external addresses, Defender exclusions being added, log clearing and shadow-copy deletion, which are characteristic stages of the group's attacks.",
      "Watch for registration of new network providers, forced safe-mode boot and creation of local accounts, which is how the Nemo Wiper delivery chain works.",
      "Keep backups isolated, including ESXi and Linux environments, and rehearse recovery from destructive attacks where paying a ransom is not an option."
    ],
    "why_it_matters": "Hacktivists attacking Russia are quickly building their own destructive malware arsenal (probably with AI help) and sharing tools between groups, which complicates attribution and often makes victims' data unrecoverable even after payment.",
    "source_note": "Securelist.ru article (Russian only) with technical analysis and indicators of compromise; additional IoCs and YARA rules are available to Kaspersky threat intelligence reporting customers. The link to Thor is assessed by the authors as possible."
  }
});
