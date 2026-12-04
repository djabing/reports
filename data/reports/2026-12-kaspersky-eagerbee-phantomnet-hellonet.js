RDB.add({
  "id": "2026-12-kaspersky-eagerbee-phantomnet-hellonet",
  "vendor": "kaspersky-great",
  "title": "From EAGERBEE to PhantomNet 2026: tracing the links between backdoors and the HelloNet campaign in attacks on Russia",
  "title_ru": "Kaspersky GReAT: EAGERBEE, ShadowRelay и PhantomNet 2026 — три связанных бэкдора в атаках на Россию и Беларусь и их связь с кампанией HelloNet",
  "url": "https://securelist.com/eagerbee-phantomnet-2026-backdoors-hellonet/122145/",
  "pdf_url": "",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-04",
  "type": "apt",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "бэкдор",
    "цепочка поставок",
    "латеральное перемещение"
  ],
  "sectors": [
    "Госсектор",
    "Образование и наука",
    "Крупный бизнес",
    "МСБ"
  ],
  "regions": [
    "Россия",
    "Беларусь"
  ],
  "actors": [
    "CoughingDown"
  ],
  "malware": [
    "EAGERBEE",
    "ShadowRelay",
    "PhantomNet",
    "HelloBackdoor",
    "Typhoon Loader"
  ],
  "cves": [],
  "ttps": [
    "T1195.002",
    "T1574.001",
    "T1543.003",
    "T1047",
    "T1053.005",
    "T1572",
    "T1090",
    "T1003",
    "T1562.001",
    "T1070.006"
  ],
  "tldr": "Kaspersky GReAT связала модульный бэкдор EAGERBEE (с плагином HiveMind), загрузчик ShadowRelay и новую версию PhantomNet с кампанией HelloNet, распространявшейся через систему обновлений ViPNet. EAGERBEE и ShadowRelay найдены в десятках организаций России и Беларуси, PhantomNet 2026 — менее чем в десяти российских госструктурах и научно-образовательных организациях. Инструменты приписаны группе CoughingDown.",
  "summary": "Самый ранний известный образец EAGERBEE применялся против России в апреле 2022 года; плагин HiveMind используется против российских организаций как минимум с июля 2024 года. EAGERBEE — модульный бэкдор с более чем 50 командами: перемещение по сети через WMI, планировщик задач и RPC, мини-оболочка, SOCKS-прокси, сбор сертификатов, рефлективная загрузка DLL. ShadowRelay (замечен с июля 2025 года) устанавливал EAGERBEE как службу и использовал общую с HelloNet C2-инфраструктуру. В HelloNet злоумышленники размещали HelloInjector как wtsapi32.dll в каталоге системы обновлений ViPNet; в мае–июле 2026 года через HelloBackdoor запускались PhantomNet, обратные SSH-туннели (переименованный plink), загрузчик Typhoon Loader под VMProtect и утилита, добавляющая исключения в ViPNet Application Control. PhantomNet 2026 загружает модули через WasmLoader на базе Wasm3, общается по WebSocket с AES-256-CBC и поддерживает до пяти C2. Исследователи подчёркивают, что пересечения касаются лишь отдельных эпизодов HelloNet и неясно, проводила ли CoughingDown всю кампанию сама.",
  "key_findings": [
    "Три бэкдора (EAGERBEE, ShadowRelay, PhantomNet 2026) связаны общей инфраструктурой и цепочкой установки: ShadowRelay ставил EAGERBEE как службу Ntmssvc.",
    "Часть эпизодов HelloNet шла через систему обновлений ViPNet: вредоносная wtsapi32.dll в её каталоге и добавление исключений в ViPNet Application Control.",
    "EAGERBEE и ShadowRelay обнаружены в десятках организаций России и Беларуси — госсектор, наука и образование, крупный и малый бизнес.",
    "PhantomNet 2026 нацелен только на Россию: менее десяти организаций из госсектора и науки/образования; режимы Cascade и HideNet в атаках пока не наблюдались.",
    "Начальный вектор заражения EAGERBEE остаётся неизвестным; атрибуция CoughingDown распространяется только на эпизоды с этими инструментами."
  ],
  "stats": [
    {
      "value": "50+",
      "label": "команд в бэкдоре EAGERBEE с плагином HiveMind"
    },
    {
      "value": "<10",
      "label": "организаций в России атакованы PhantomNet 2026"
    },
    {
      "value": "2022",
      "label": "год самого раннего известного образца EAGERBEE против России"
    },
    {
      "value": "5",
      "label": "C2-серверов максимум поддерживает PhantomNet 2026"
    }
  ],
  "recommendations": [
    "При обнаружении любого из трёх бэкдоров искать в инфраструктуре и два других, а также проверять C2-индикаторы из отчёта.",
    "Контролировать целостность каталогов и обновлений ViPNet и изменения в исключениях ViPNet Application Control.",
    "Отслеживать новые службы Windows (Ntmssvc и др.), переименованные plink и ProcDump, обратные SSH-туннели и изменение параметра WDigest UseLogonCredential."
  ],
  "why_it_matters": "Кампания использует доверенный механизм обновлений отечественного средства защиты для доступа к госорганам и научным организациям; связка трёх инструментов показывает долговременную шпионскую операцию против России и Беларуси.",
  "source_note": "Исследование Kaspersky GReAT (авторы — Антон Каргин и Константин Исаков) на Securelist от 03.12.2026; выжимка по полному тексту статьи. YARA-правила и дополнительные IoC доступны клиентам Kaspersky APT Intelligence Reporting.",
  "en": {
    "tldr": "Kaspersky GReAT linked the modular EAGERBEE backdoor (with its HiveMind plugin), the ShadowRelay loader and a new PhantomNet version to the HelloNet campaign spread via the ViPNet update system. EAGERBEE and ShadowRelay were found in dozens of organisations in Russia and Belarus, PhantomNet 2026 in fewer than ten Russian government and science/education organisations. The tools are attributed to the CoughingDown group.",
    "summary": "The earliest known EAGERBEE sample was used against Russia in April 2022; the HiveMind plugin has been used against Russian organisations since at least July 2024. EAGERBEE is a modular backdoor with more than 50 commands: lateral movement via WMI, Task Scheduler and RPC, a mini-shell, a SOCKS proxy, certificate harvesting and reflective DLL loading. ShadowRelay (seen since July 2025) installed EAGERBEE as a service and shared C2 infrastructure with HelloNet. In HelloNet the attackers placed HelloInjector as wtsapi32.dll in the ViPNet update system folder; in May-July 2026 HelloBackdoor launched PhantomNet, reverse SSH tunnels (renamed plink), the VMProtect-packed Typhoon Loader and a tool adding exclusions to ViPNet Application Control. PhantomNet 2026 loads modules via a Wasm3-based WasmLoader, talks over WebSocket with AES-256-CBC and supports up to five C2s. The researchers stress that the overlaps cover only some HelloNet episodes and it is unclear whether CoughingDown ran the whole campaign itself.",
    "key_findings": [
      "The three backdoors (EAGERBEE, ShadowRelay, PhantomNet 2026) share infrastructure and an installation chain: ShadowRelay installed EAGERBEE as the Ntmssvc service.",
      "Some HelloNet episodes ran through the ViPNet update system: a malicious wtsapi32.dll in its folder and exclusions added to ViPNet Application Control.",
      "EAGERBEE and ShadowRelay were found in dozens of organisations in Russia and Belarus: government, science and education, large enterprises and SMBs.",
      "PhantomNet 2026 targets only Russia: fewer than ten government and science/education organisations; its Cascade and HideNet modes have not yet been seen in attacks.",
      "EAGERBEE's initial infection vector remains unknown; the CoughingDown attribution covers only episodes involving these tools."
    ],
    "stats": [
      {
        "value": "50+",
        "label": "commands in the EAGERBEE backdoor with the HiveMind plugin"
      },
      {
        "value": "<10",
        "label": "organisations in Russia hit by PhantomNet 2026"
      },
      {
        "value": "2022",
        "label": "year of the earliest known EAGERBEE sample used against Russia"
      },
      {
        "value": "5",
        "label": "maximum C2 servers supported by PhantomNet 2026"
      }
    ],
    "recommendations": [
      "If any of the three backdoors is found, hunt for the other two and check the C2 indicators from the report.",
      "Monitor the integrity of ViPNet folders and updates and changes to ViPNet Application Control exclusions.",
      "Watch for new Windows services (Ntmssvc and others), renamed plink and ProcDump, reverse SSH tunnels and changes to the WDigest UseLogonCredential value."
    ],
    "why_it_matters": "The campaign abuses the trusted update mechanism of a domestic security product to reach government bodies and research organisations; the three linked tools point to a long-running espionage operation against Russia and Belarus.",
    "source_note": "Kaspersky GReAT research (authors Anton Kargin and Konstantin Isakov) on Securelist, 3 December 2026; summary based on the full article. YARA rules and additional IoCs are available to Kaspersky APT Intelligence Reporting customers."
  }
});
