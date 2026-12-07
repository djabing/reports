RDB.add({
  "id": "2026-09-eset-sparrowocky-famoussparrow",
  "vendor": "eset",
  "title": "Beware the SparroWock: The backdoor that bites, the commands that catch",
  "title_ru": "ESET: новый бэкдор SparroWocky группировки FamousSparrow против госорганов Латинской Америки",
  "url": "https://www.eset.com/blog/en/research/beware-sparrowock-backdoor-bites-commands-catch/",
  "pdf_url": "",
  "published": "2026-09-17",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "бэкдор",
    "Exchange",
    "DLL side-loading"
  ],
  "sectors": [
    "Госсектор"
  ],
  "regions": [
    "Латинская Америка",
    "Аргентина",
    "Панама",
    "Перу"
  ],
  "actors": [
    "FamousSparrow"
  ],
  "malware": [
    "SparroWocky",
    "SparrowDoor"
  ],
  "cves": [
    "CVE-2021-26855"
  ],
  "ttps": [
    "T1190",
    "T1574.001",
    "T1620",
    "T1543.003",
    "T1547.001",
    "T1113",
    "T1090.001",
    "T1573.002",
    "T1041"
  ],
  "tldr": "ESET описала SparroWocky — новый модульный C++-бэкдор китайской группировки FamousSparrow, сменивший SparrowDoor. С середины 2025 года около 90% целей группы в телеметрии — госорганы Латинской Америки, а первоначальный доступ даёт эксплуатация открытых в интернет серверов Exchange.",
  "summary": "FamousSparrow активна с 2019 года; ESET с высокой уверенностью приписывает ей SparroWocky, поскольку часть ранних атак развёртывалась через SparrowDoor, а многие жертвы ранее атаковались им же. Публичные отчёты связывают группу с Salt Typhoon и Earth Estries, но ESET отслеживает их раздельно. Цели — Аргентина, Эквадор, Гватемала, Гондурас, Панама, Перу, Пуэрто-Рико и Венесуэла; одна панамская цель вовлечена в спор о портовой концессии, что ESET связывает с реакцией Китая на возросший интерес США к региону. Загрузчик-«трезубец» (легитимный EXE, пропатченная DLL, зашифрованный RC4 .dat) отражённо загружает бэкдор в память без записи на диск. SparroWocky версии 1.8 использует Mbed TLS, MinHook, загрузчик COFF для Beacon Object Files, подмену стека вызовов в стиле SilentMoonwalk и около 40 команд: выполнение команд, TCP-прокси, работа с файлами, периодические скриншоты, запуск в других сессиях. Найдено 18 IP-адресов C&C, впервые замеченных с декабря 2025 по июнь 2026 года.",
  "key_findings": [
    "SparroWocky заменил SparrowDoor в качестве основного импланта FamousSparrow; атрибуция — высокая уверенность.",
    "Около 90% целей группы с середины 2025 года — в Латинской Америке, в основном госорганы восьми стран.",
    "Первоначальный доступ — эксплуатация доступных из интернета серверов Exchange; ранее группа использовала ProxyLogon.",
    "Бэкдор работает только в памяти, прячет потоки через MinHook, подменяет стек вызовов и умеет исполнять BOF-модули Cobalt Strike.",
    "Выявлено 18 IP-адресов C&C, активных с декабря 2025 по июнь 2026 года."
  ],
  "stats": [
    {
      "value": "~90%",
      "label": "целей группы — в Латинской Америке"
    },
    {
      "value": "8",
      "label": "стран-целей в регионе"
    },
    {
      "value": "~40",
      "label": "команд в бэкдоре"
    },
    {
      "value": "18",
      "label": "IP-адресов C&C"
    }
  ],
  "recommendations": [
    "Не публиковать Exchange напрямую в интернет, своевременно ставить обновления и проверять серверы на веб-шеллы и аномальные процессы.",
    "Отслеживать DLL side-loading: загрузку неподписанных DLL легитимными исполняемыми файлами из нестандартных каталогов.",
    "Проверять создание служб и ключей Run с нетипичными именами (например, ProcAuditManager, SnapCart) и использовать IoC ESET с GitHub."
  ],
  "why_it_matters": "Смещение китайского кибершпионажа в Латинскую Америку отражает геополитическую конкуренцию за регион, а устаревшие Exchange-серверы остаются для госорганов главным уязвимым местом.",
  "source_note": "Исследование ESET Research (авторы Alexandre Côté Cyr, Romain Dumont), 17.09.2026. Связь с Salt Typhoon/Earth Estries ESET не подтверждает. Раздела рекомендаций в публикации нет, рекомендации сформулированы по описанным техникам.",
  "en": {
    "tldr": "ESET describes SparroWocky, a new modular C++ backdoor from the China-aligned FamousSparrow group that replaced SparrowDoor. Since mid-2025 about 90% of the group's targets in telemetry are Latin American government entities, with initial access via exploitation of internet-facing Exchange servers.",
    "summary": "FamousSparrow has been active since 2019; ESET attributes SparroWocky to it with high confidence because some early attacks were deployed via SparrowDoor and many victims had been hit with it before. Public reports link the group to Salt Typhoon and Earth Estries, but ESET tracks them separately. Targets are in Argentina, Ecuador, Guatemala, Honduras, Panama, Peru, Puerto Rico and Venezuela; one Panamanian target is involved in a port concession dispute, which ESET connects to China's reaction to renewed US interest in the region. A 'trident' loader (legitimate EXE, patched DLL, RC4-encrypted .dat) reflectively loads the backdoor in memory without touching disk. SparroWocky version 1.8 uses Mbed TLS, MinHook, a COFF loader for Beacon Object Files, SilentMoonwalk-style call stack spoofing and about 40 commands: command execution, TCP proxying, file operations, periodic screenshots and running in other sessions. ESET found 18 C&C IP addresses first seen between December 2025 and June 2026.",
    "key_findings": [
      "SparroWocky replaced SparrowDoor as FamousSparrow's main implant; attribution is high confidence.",
      "About 90% of the group's targets since mid-2025 are in Latin America, mainly government entities in eight countries.",
      "Initial access is exploitation of internet-facing Exchange servers; the group previously used ProxyLogon.",
      "The backdoor runs only in memory, hides threads via MinHook, spoofs call stacks and can execute Cobalt Strike BOF modules.",
      "18 C&C IP addresses active from December 2025 to June 2026 were identified."
    ],
    "stats": [
      {
        "value": "~90%",
        "label": "of the group's targets are in Latin America"
      },
      {
        "value": "8",
        "label": "targeted countries in the region"
      },
      {
        "value": "~40",
        "label": "backdoor commands"
      },
      {
        "value": "18",
        "label": "C&C IP addresses"
      }
    ],
    "recommendations": [
      "Do not expose Exchange directly to the internet, patch promptly and check servers for web shells and anomalous processes.",
      "Monitor DLL side-loading: unsigned DLLs loaded by legitimate executables from non-standard directories.",
      "Check for services and Run keys with unusual names (e.g. ProcAuditManager, SnapCart) and use ESET's IoCs from GitHub."
    ],
    "why_it_matters": "The shift of Chinese cyberespionage to Latin America reflects geopolitical competition for the region, and outdated Exchange servers remain governments' main weak spot.",
    "source_note": "ESET Research publication (authors Alexandre Cote Cyr, Romain Dumont), 17 September 2026. ESET does not confirm the link to Salt Typhoon/Earth Estries. The post has no recommendations section; recommendations are derived from the described techniques."
  }
});
