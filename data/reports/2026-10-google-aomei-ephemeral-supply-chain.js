RDB.add({
  "id": "2026-10-google-aomei-ephemeral-supply-chain",
  "vendor": "google",
  "title": "Investigating Ephemeral Supply Chain Tampering",
  "title_ru": "Кратковременная подмена обновлений AOMEI: атака на цепочку поставок окнами по 5–10 минут",
  "url": "https://cloud.google.com/blog/topics/threat-intelligence/investigating-ephemeral-supply-chain-tampering",
  "pdf_url": "",
  "published": "2026-10-15",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "цепочка поставок",
    "загрузчик",
    "бэкдор",
    "обход обнаружения",
    "легитимные инструменты"
  ],
  "sectors": [
    "ИТ",
    "Телеком",
    "Образование"
  ],
  "regions": [
    "Австралия",
    "Бразилия",
    "Индия",
    "Испания",
    "США",
    "Глобально"
  ],
  "tldr": "GTIG и Mandiant расследовали кампанию кластера UNC7017 против инфраструктуры обновлений AOMEI (Backupper, AnyViewer) в апреле–июле 2026 г.: конфигурационные файлы на серверах вендора подменялись лишь на 5–10 минут и затем возвращались к оригиналу. Клиенты, проверявшие обновления в эти окна, получали загрузчик CROSSROAD и бэкдор SHINYROAD.",
  "summary": "Кампанию первой заметила ManageEngine Threat Analysis Lab (Zoho) в конце мая по телеметрии EDR. В окна подмены (28 мая — 10 мин, 16 июля — 6 мин, 20 июля — 5 мин) UNC7017 правил down_html.ini, перенаправляя загрузку upgrade-now.zip на свои серверы с повышенным номером версии и новым MD5, и Notifycfg.ini — 16 июля в него добавили более 35 000 строк-заглушек, чтобы обойти проверку версии и сразу запустить загрузчик. Площадки доставки менялись: Alibaba Cloud OSS, затем домены storage-data.com, затем публичный бакет Google Cloud Storage для обхода блокировок новых доменов. 20 июля в уведомления добавили невидимое окно 1×1 с путём WebDAV, принуждающее к отправке хешей NetNTLMv2 на сервер атакующих. CROSSROAD (C) проверяет геолокацию и прекращает основной сценарий для Китая, откатывает локальные настройки, ставит задачу RadminComponentRuntime и удаляет себя через альтернативный поток NTFS. SHINYROAD загружается через подмену BlkScrDl.dll в легитимном Radmin, выполняет зашифрованный ChaCha20 байт-код Python во встроенном интерпретаторе PocketPy. Позже доставлялся агент Adaptix C2 (ADAPTAGENT) под видом Nitro PDF. Пострадали организации ИТ, телекома и высшего образования в 11 странах; AOMEI уведомлена 17.07 и 29.07 сообщила об исправлении.",
  "key_findings": [
    "Это первая на памяти GTIG атака на цепочку поставок с такими короткими окнами подмены: проверки по факту видят только чистые файлы.",
    "Атака не требовала уязвимостей — использовались штатные механизмы обновления и всплывающих уведомлений AOMEI, доверяющие MD5 из неподписанного конфига.",
    "Исправление на сервере не лечит конечные точки: загруженные полезные нагрузки сохраняются через планировщик задач.",
    "Аналитики SOC рискуют принять срабатывание за ложное, проверив URL вендора после закрытия окна.",
    "Жертвы выбирались оппортунистически — все, кто опрашивал сервер в нужные минуты, поэтому охват, вероятно, шире выявленного."
  ],
  "stats": [
    {
      "value": "5–10 мин",
      "label": "длительность окон подмены"
    },
    {
      "value": "11",
      "label": "стран с выявленными пострадавшими организациями"
    },
    {
      "value": "35 000+",
      "label": "строк-заглушек в подменённом Notifycfg.ini"
    }
  ],
  "actors": [
    "UNC7017"
  ],
  "malware": [
    "CROSSROAD",
    "SHINYROAD",
    "ADAPTAGENT",
    "Adaptix C2"
  ],
  "cves": [],
  "ttps": [
    {
      "id": "T1195.002",
      "name": "Supply Chain Compromise: Compromise Software Supply Chain"
    },
    {
      "id": "T1187",
      "name": "Forced Authentication"
    },
    {
      "id": "T1053.005",
      "name": "Scheduled Task/Job: Scheduled Task"
    },
    {
      "id": "T1574.001",
      "name": "Hijack Execution Flow: DLL"
    },
    {
      "id": "T1614",
      "name": "System Location Discovery"
    },
    {
      "id": "T1070.006",
      "name": "Indicator Removal: Timestomp"
    },
    {
      "id": "T1564.004",
      "name": "Hide Artifacts: NTFS File Attributes"
    },
    {
      "id": "T1219",
      "name": "Remote Access Tools"
    }
  ],
  "recommendations": [
    "Пользователям AOMEI провести ретроспективный поиск по конечным точкам и сети за апрель–июль 2026 г.: задачи RadminComponentRuntime и NitroRuntime, каталоги %LOCALAPPDATA%\\Radmin и Nitro Pro, кэш Tmphtml.",
    "Не проверять срабатывания по живому URL вендора — сохранять кэшированные на хосте конфиги и журналы прокси на момент события.",
    "Блокировать исходящие SMB (TCP 445) и WebDAV к внешним адресам, чтобы исключить принудительную отправку NTLM.",
    "Вендорам — подписывать конфигурационные файлы и пакеты обновлений, закреплять домены загрузки, запрещать file:// и UNC в окнах уведомлений и отделять обновления от маркетинговых каналов."
  ],
  "why_it_matters": "Атака на уровень распространения, а не исходного кода, почти не оставляет следов у вендора и обходит привычную проверку «скачать и посмотреть» — это новый класс рисков для любых программ с удалёнными конфигами.",
  "source_note": "Выжимка по первоисточнику — публикации Google Threat Intelligence Group/Mandiant от 15.10.2026, подготовленной совместно с ManageEngine Threat Analysis Lab. Мотивация и происхождение UNC7017 в отчёте не указаны.",
  "en": {
    "tldr": "GTIG and Mandiant investigated a campaign by cluster UNC7017 against AOMEI's update infrastructure (Backupper, AnyViewer) in April-July 2026: configuration files on the vendor's servers were altered for only 5-10 minutes and then reverted. Clients checking for updates during those windows received the CROSSROAD downloader and the SHINYROAD backdoor.",
    "summary": "The campaign was first spotted by the ManageEngine Threat Analysis Lab (Zoho) in late May via EDR telemetry. During tampering windows (28 May — 10 min, 16 July — 6 min, 20 July — 5 min) UNC7017 edited down_html.ini to redirect the upgrade-now.zip download to its servers with a bumped version number and new MD5, and Notifycfg.ini — on 16 July it was bloated with over 35,000 dummy lines to override version checks and immediately run the loader. Staging moved from Alibaba Cloud OSS to storage-data.com domains and then to a public Google Cloud Storage bucket to evade newly-registered-domain blocks. On 20 July an invisible 1x1 notification window with a WebDAV path was added to coerce NetNTLMv2 hashes to an attacker server. CROSSROAD (written in C) checks geolocation and aborts its main path for China, reverts local settings, creates the RadminComponentRuntime task and deletes itself via an NTFS alternate data stream. SHINYROAD is loaded by hijacking BlkScrDl.dll in legitimate Radmin and runs ChaCha20-encrypted Python bytecode in an embedded PocketPy interpreter. Later an Adaptix C2 agent (ADAPTAGENT) was delivered disguised as Nitro PDF. Victims in IT, telecoms and higher education spanned 11 countries; AOMEI was notified on 17 July and reported corrective action on 29 July.",
    "key_findings": [
      "This is the first supply chain compromise GTIG has seen with such short tampering windows: after-the-fact checks only see clean files.",
      "No vulnerability was needed: the attack abused AOMEI's native update and pop-up mechanisms, which trust an MD5 from an unsigned config.",
      "Server-side remediation does not clean endpoints: downloaded payloads persist via scheduled tasks.",
      "SOC analysts risk dismissing alerts as false positives after checking the vendor URL once the window has closed.",
      "Victimology was opportunistic — anyone polling during those minutes — so the reach is likely wider than identified."
    ],
    "stats": [
      {
        "value": "5-10 min",
        "label": "duration of tampering windows"
      },
      {
        "value": "11",
        "label": "countries with identified affected organisations"
      },
      {
        "value": "35,000+",
        "label": "dummy lines in the tampered Notifycfg.ini"
      }
    ],
    "recommendations": [
      "AOMEI users should hunt retrospectively across endpoints and network for April-July 2026: RadminComponentRuntime and NitroRuntime tasks, %LOCALAPPDATA%\\Radmin and Nitro Pro folders, the Tmphtml cache.",
      "Do not validate alerts against the live vendor URL — preserve host-cached configs and proxy logs for the moment of the alert.",
      "Block outbound SMB (TCP 445) and WebDAV to external addresses to prevent NTLM coercion.",
      "Vendors should sign configuration files and update packages, pin download domains, disallow file:// and UNC in notification windows and decouple updates from marketing channels."
    ],
    "why_it_matters": "Attacking the distribution layer rather than source code leaves almost no trace at the vendor and defeats the usual 'download and check' triage — a new class of risk for any software that relies on remote configs.",
    "source_note": "Summary based on the primary source — Google Threat Intelligence Group/Mandiant post of 15 Oct 2026, prepared jointly with the ManageEngine Threat Analysis Lab. The motivation and origin of UNC7017 are not stated."
  }
});
