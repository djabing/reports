RDB.add({
  "id": "2026-11-checkpoint-copperdragon-sparrow",
  "vendor": "checkpoint",
  "title": "Not All That Glitters Is Gold: Tracking CopperDragon's Sparrow Framework Around the Globe",
  "title_ru": "Не всё то золото, что блестит: как CopperDragon распространяет фреймворк Sparrow по миру",
  "url": "https://research.checkpoint.com/2026/not-all-that-glitters-is-gold-tracking-copperdragons-sparrow-framework-around-the-globe/",
  "pdf_url": "",
  "published": "2026-11-10",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "apt",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "государственные группировки",
    "бэкдор",
    "эксплуатация уязвимостей",
    "учётные данные",
    "пост-эксплуатация",
    "боковое перемещение"
  ],
  "sectors": [
    "Телеком",
    "Госсектор",
    "Оборона",
    "Наука",
    "Критическая инфраструктура",
    "Транспорт"
  ],
  "regions": [
    "Латинская Америка",
    "Азия",
    "Европа",
    "Тайвань",
    "Германия",
    "Франция"
  ],
  "tldr": "За год расследования Check Point Research связала три кластера атак в Латинской Америке, Азии и Европе — SilentDelivery, OceanGate и DarkWire — общим вредоносным фреймворком Sparrow. Его вероятного разработчика и поставщика для ряда связанных с Китаем группировок (FamousSparrow, Earth Estries, TropicTrooper, UAT-9244 и др.) исследователи назвали CopperDragon.",
  "summary": "Кампании против нескольких десятков крупных организаций сначала выглядели независимыми, но общая инфраструктура и сходство кода связали их с одной экосистемой Sparrow. SilentDelivery (с начала 2026 года, Европа и Азия) использует избирательные атаки watering hole: на взломанных сайтах госсектора, судоходства, ИТ и науки внедрённый JavaScript подменяет страницу поддельной ошибкой SSL-сертификата Chrome и предлагает «Certificate Fix» — MSI-установщик нового бэкдора SquadC или варианта SparrowDoor; по телеметрии цели находились в Чехии, Германии, Франции, Тайване, Непале, Гонконге и Индонезии; SquadC распространялся и через целевой фишинг. OceanGate (2025–2026, госорганы и критическая инфраструктура Азии) начинал со взлома внешнего Linux-сервера, разворачивал Go-бэкдор AnnobinDoor и модульный SparrowShell (Linux-версия SparrowDoor с руткитом на базе Reptile), подменял SSH-клиент и SSHD для кражи паролей, затем через RDP переходил в Windows-среду с набором инструментов CopperAdu, CopperList, CopperLogger и CopperLsa; часть версий SparrowDoor через драйвер WinDivert работает как пассивный бэкдор на порту легитимного сервиса. Исследователи также связали SparrowShell с бэкдором Melofee. DarkWire (с середины 2025 года) атакует операторов связи — минимум трёх крупных в регионе — и госорганы Латинской Америки бэкдорами CopperDoor (он же SparroWocky) и CopperDNS (DNS-туннелирование через MX-запросы), загрузчиком CopperLoader через DLL sideloading, прокси CopperProxy/PyProxy и модулем CopperLsass для дампа LSASS; серверы управления размещаются в тех же странах, что и жертвы.",
  "key_findings": [
    "Три кластера — SilentDelivery, OceanGate и DarkWire — связаны общей инфраструктурой и сходством кода фреймворка Sparrow; Check Point отслеживает его поставщика как CopperDragon, возможного «цифрового интенданта» связанных с Китаем группировок.",
    "SilentDelivery: избирательные watering hole-атаки с поддельной ошибкой сертификата Chrome и MSI-установщиком «Certificate Fix», который доставляет новый бэкдор SquadC; скомпрометированы сайты госсектора, судоходства, ИТ и науки.",
    "OceanGate: вход через уязвимый внешний Linux-сервер, бэкдоры AnnobinDoor и SparrowShell, троянизированные SSH/SSHD для кражи учётных данных, затем переход в Windows и получение прав администратора домена.",
    "Обнаружены ядровые возможности: SparrowShell загружает модифицированный руткит Reptile, а SparrowDoor через драйвер WinDivert превращается в пассивный бэкдор, принимающий трафик через порт легитимного сервиса (например, 443).",
    "DarkWire: как минимум три крупных телеком-оператора Латинской Америки, а также ведомства иностранных дел и юстиции; основные импланты — CopperDoor (SparroWocky) и CopperDNS с DNS-туннелированием через MX-запросы.",
    "Сходство кода и инфраструктуры позволило связать SparrowShell с бэкдором Melofee: по оценке Check Point, CopperDragon также поддерживает и поставляет варианты Melofee."
  ],
  "stats": [
    {
      "value": "3",
      "label": "кластера активности на трёх континентах"
    },
    {
      "value": "22",
      "label": "инструмента в техническом приложении"
    },
    {
      "value": "≥3",
      "label": "крупных телеком-оператора Латинской Америки (DarkWire)"
    },
    {
      "value": "300",
      "label": "одновременных клиентов поддерживает CopperProxy"
    }
  ],
  "actors": [
    "CopperDragon",
    "FamousSparrow",
    "Earth Estries",
    "TropicTrooper",
    "UAT-9244",
    "Salt Typhoon"
  ],
  "malware": [
    "SquadC",
    "SparrowDoor",
    "SparrowShell",
    "AnnobinDoor",
    "CopperDoor",
    "SparroWocky",
    "CopperDNS",
    "CopperLoader",
    "CopperProxy",
    "PyProxy",
    "CopperLsass",
    "CopperLsa",
    "CopperLogger",
    "CopperAdu",
    "CopperList",
    "Melofee",
    "Reptile"
  ],
  "cves": [],
  "ttps": [
    {
      "id": "T1189",
      "name": "Drive-by Compromise"
    },
    {
      "id": "T1190",
      "name": "Exploit Public-Facing Application"
    },
    {
      "id": "T1574.001",
      "name": "Hijack Execution Flow: DLL"
    },
    {
      "id": "T1554",
      "name": "Compromise Host Software Binary"
    },
    {
      "id": "T1547.005",
      "name": "Boot or Logon Autostart Execution: Security Support Provider"
    },
    {
      "id": "T1003.001",
      "name": "OS Credential Dumping: LSASS Memory"
    },
    {
      "id": "T1056.001",
      "name": "Input Capture: Keylogging"
    },
    {
      "id": "T1014",
      "name": "Rootkit"
    },
    {
      "id": "T1071.004",
      "name": "Application Layer Protocol: DNS"
    },
    {
      "id": "T1136.001",
      "name": "Create Account: Local Account"
    },
    {
      "id": "T1564.002",
      "name": "Hide Artifacts: Hidden Users"
    },
    {
      "id": "T1021.001",
      "name": "Remote Services: Remote Desktop Protocol"
    }
  ],
  "recommendations": [
    "Проверить внешние Linux-серверы на признаки компрометации: целостность бинарников ssh/sshd, неизвестные модули ядра, задания cron/systemd, туннели FRP и Chisel.",
    "Отслеживать в Windows регистрацию новых пакетов безопасности LSA, обращения к памяти LSASS, создание скрытых локальных администраторов и изменение LocalAccountTokenFilterPolicy.",
    "Обучать пользователей: «ошибка сертификата» с предложением скачать утилиту исправления — признак атаки; блокировать запуск MSI из загрузок браузера без проверки.",
    "Операторам связи и госорганам Латинской Америки, Азии и Европы — проверить телеметрию по опубликованным индикаторам и аномальному DNS-трафику (MX-запросы к внешним доменам)."
  ],
  "why_it_matters": "Исследование показывает, что под «зонтиком» FamousSparrow скрываются несколько разных операторов с общим поставщиком инструментов. Для защиты это значит: совпадение бэкдора или инфраструктуры ещё не означает один и тот же субъект, а телеком и госсектор остаются приоритетными целями связанного с Китаем шпионажа.",
  "source_note": "Выжимка по публикации Check Point Research от 10.11.2026; полный список индикаторов — в первоисточнике.",
  "en": {
    "tldr": "Over a year-long investigation, Check Point Research linked three attack clusters across Latin America, Asia and Europe — SilentDelivery, OceanGate and DarkWire — through the shared Sparrow malware framework. The researchers track its likely developer and supplier to several China-nexus groups (FamousSparrow, Earth Estries, TropicTrooper, UAT-9244 and others) as CopperDragon.",
    "summary": "Campaigns against several dozen high-profile organisations initially looked independent, but shared infrastructure and code similarities tied them to the same Sparrow ecosystem. SilentDelivery (since early 2026, Europe and Asia) uses highly selective watering-hole attacks: on compromised government, shipping, IT and research websites, injected JavaScript replaces the page with a fake Chrome SSL certificate error and offers a 'Certificate Fix' — an MSI installer for the new SquadC backdoor or a SparrowDoor variant; telemetry shows targets in the Czech Republic, Germany, France, Taiwan, Nepal, Hong Kong and Indonesia, and SquadC was also spread via spear phishing. OceanGate (2025–2026, government and critical infrastructure in Asia) began by compromising an internet-facing Linux server, deployed the Go-based AnnobinDoor and the modular SparrowShell (a Linux version of SparrowDoor with a Reptile-based rootkit), replaced the SSH client and SSHD to harvest passwords, then moved into Windows via RDP with the CopperAdu, CopperList, CopperLogger and CopperLsa tools; some SparrowDoor builds use the WinDivert driver to act as a passive backdoor behind a legitimate service port. The researchers also linked SparrowShell to the Melofee backdoor. DarkWire (since mid-2025) targets telecom operators — at least three major ones in the region — and government bodies in Latin America with the CopperDoor (aka SparroWocky) and CopperDNS (DNS tunnelling over MX queries) backdoors, the CopperLoader loader via DLL sideloading, the CopperProxy/PyProxy proxies and the CopperLsass LSASS-dumping module; C2 servers are hosted in the same countries as the victims.",
    "key_findings": [
      "Three clusters — SilentDelivery, OceanGate and DarkWire — are linked by shared infrastructure and Sparrow framework code similarities; Check Point tracks the supplier as CopperDragon, a possible digital quartermaster for China-nexus groups.",
      "SilentDelivery: selective watering-hole attacks with a fake Chrome certificate error and a 'Certificate Fix' MSI that delivers the new SquadC backdoor; compromised sites belong to government, shipping, IT and research.",
      "OceanGate: entry via a vulnerable internet-facing Linux server, AnnobinDoor and SparrowShell backdoors, trojanised SSH/SSHD for credential theft, then a move into Windows and domain administrator access.",
      "Kernel-level capabilities were found: SparrowShell loads a modified Reptile rootkit, and SparrowDoor uses the WinDivert driver to become a passive backdoor receiving traffic through a legitimate service port (e.g. 443).",
      "DarkWire: at least three major Latin American telecom operators plus foreign affairs and justice bodies; the main implants are CopperDoor (SparroWocky) and CopperDNS with DNS tunnelling over MX queries.",
      "Code and infrastructure overlaps tie SparrowShell to the Melofee backdoor: Check Point assesses that CopperDragon also maintains and supplies Melofee variants."
    ],
    "stats": [
      {
        "value": "3",
        "label": "activity clusters on three continents"
      },
      {
        "value": "22",
        "label": "tools listed in the technical appendix"
      },
      {
        "value": "3+",
        "label": "major Latin American telecom operators (DarkWire)"
      },
      {
        "value": "300",
        "label": "concurrent clients supported by CopperProxy"
      }
    ],
    "recommendations": [
      "Check internet-facing Linux servers for compromise: integrity of ssh/sshd binaries, unknown kernel modules, cron/systemd jobs, FRP and Chisel tunnels.",
      "On Windows, monitor registration of new LSA security packages, access to LSASS memory, creation of hidden local administrators and changes to LocalAccountTokenFilterPolicy.",
      "Train users that a 'certificate error' offering a fix utility download is a sign of attack; block execution of MSI files from browser downloads without vetting.",
      "Telecom operators and government bodies in Latin America, Asia and Europe should hunt in telemetry for the published indicators and anomalous DNS traffic (MX queries to external domains)."
    ],
    "why_it_matters": "The research shows that several distinct operators with a common tool supplier sit under the FamousSparrow umbrella. For defenders, a shared backdoor or infrastructure does not necessarily mean the same actor, and telecoms and government remain priority targets of China-nexus espionage.",
    "source_note": "Summary based on the Check Point Research publication of 10 Nov 2026; the full list of indicators is in the original."
  }
});
