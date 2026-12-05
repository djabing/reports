RDB.add({
  "id": "2026-10-kaspersky-warehouse-security",
  "vendor": "kaspersky-securelist",
  "title": "The journey of a paper unicorn: adventures inside a modern warehouse",
  "title_ru": "Путешествие бумажного единорога: как атаковать современный склад",
  "url": "https://securelist.com/paper-unicorn-warehouse-security/121537/",
  "pdf_url": "",
  "published": "2026-10-20",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "логистика",
    "склады",
    "Bluetooth",
    "OT",
    "WMS",
    "пентест"
  ],
  "sectors": [
    "Транспорт и логистика",
    "Ритейл",
    "Промышленность / OT"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Kaspersky Security Services на SAS 2026 показала модель угроз для современного склада: от сканеров штрихкодов и терминалов сбора данных до системы управления складом (WMS) и ПЛК. Найден новый вектор — инъекция нажатий клавиш через беспроводную связь сканера с базовой станцией без аутентификации, позволяющая потенциально выполнить код на подключённом ПК без участия пользователя.",
  "summary": "Исследователи «проводят» заказ через восемь этапов работы склада и показывают, где на каждом этапе есть точки входа для атакующего: интернет-сервисы, Wi-Fi, Bluetooth, Zigbee, LoRaWAN, физическая сеть, сканеры штрихкодов, терминалы сбора данных (ТСД) в режиме киоска, мобильные термопринтеры. Главный найденный вектор — отсутствие аутентификации между беспроводным сканером и базовой станцией: атакующий в радиусе действия может отправлять «нажатия клавиш» на подключённый компьютер и потенциально выполнить код без взаимодействия с пользователем; паттерн встречается у разных производителей, например у устройств Honeywell (CVE-2026-4272). У принтера Zebra ZQ630 из-за ошибки настройки сопряжения можно было загрузить и запустить приложение по Bluetooth. Выход из режима киоска на ТСД раскрывает пароль Wi-Fi и даёт доступ к API WMS. Компрометация WMS — «операционной системы склада» — позволяет искажать остатки, задания на комплектацию и отгрузки, а через ПЛК влиять на конвейеры и сортировщики; пример уязвимости — CVE-2026-70774 в Oracle Warehouse Management.",
  "key_findings": [
    "Связь беспроводного сканера штрихкодов с базовой станцией не аутентифицируется: возможна инъекция нажатий клавиш и потенциальное выполнение кода на ПК; проблема затрагивает устройства нескольких производителей (например, Honeywell, CVE-2026-4272).",
    "Мобильный термопринтер Zebra ZQ630 при ошибке настройки сопряжения позволяет загрузить и запустить приложение по Bluetooth.",
    "Выход из режима киоска на Android-ТСД раскрывает пароль Wi-Fi и наследует доверенный доступ к API WMS.",
    "WMS — центральная точка риска: её компрометация искажает «цифрового двойника» склада и может распространиться на ПЛК конвейеров и сортировщиков.",
    "Единой «складской сети» не существует: ИТ, OT, радиоканалы, облака и физическая безопасность наслаиваются, поэтому одного сканера уязвимостей недостаточно."
  ],
  "stats": [
    {
      "value": "8",
      "label": "этапов складского процесса в модели угроз"
    },
    {
      "value": "> $6 трлн",
      "label": "мировые продажи e-commerce (почти вдвое больше, чем в 2019 г.)"
    },
    {
      "value": "2",
      "label": "CVE в примерах (Honeywell CVE-2026-4272, Oracle WMS CVE-2026-70774)"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2026-4272",
    "CVE-2026-70774"
  ],
  "ttps": [
    {
      "id": "T1200",
      "name": "Hardware Additions"
    },
    {
      "id": "T1190",
      "name": "Exploit Public-Facing Application"
    },
    {
      "id": "T1059",
      "name": "Command and Scripting Interpreter"
    },
    {
      "id": "T1565.001",
      "name": "Data Manipulation: Stored Data Manipulation"
    },
    {
      "id": "T0831",
      "name": "Manipulation of Control"
    }
  ],
  "recommendations": [
    "Сегментировать сети: отделить корпоративную ИТ-сеть, складскую OT, операционные устройства, сети управления и внешние подключения.",
    "Провести комплексную оценку защищённости склада, включая радиоканалы, сканеры, ТСД, принтеры и WMS, а не только сканирование уязвимостей.",
    "Отключать неиспользуемые беспроводные интерфейсы, проверять настройки сопряжения Bluetooth и своевременно обновлять прошивки.",
    "Ограничить права устройств и учётных записей в WMS по принципу минимальных привилегий и контролировать целостность складских данных."
  ],
  "why_it_matters": "Склады и логистика — критическое звено e-commerce, где ИТ и OT тесно связаны; атака через сканер или принтер может остановить отгрузки и исказить учёт без традиционного взлома периметра.",
  "source_note": "Выжимка по первоисточнику — статье Kaspersky Security Services на Securelist от 20.10.2026 — и пресс-релизу «Лаборатории Касперского» от того же дня (доклад на SAS 2026). Производитель уязвимого сканера в пресс-релизе не назван; Honeywell упоминается в статье как пример.",
  "en": {
    "tldr": "At SAS 2026, Kaspersky Security Services presented a threat model for a modern warehouse, from barcode scanners and portable data terminals to the warehouse management system (WMS) and PLCs. It found a new vector: keystroke injection over the unauthenticated wireless link between a scanner and its base station, potentially allowing code execution on the connected PC without user interaction.",
    "summary": "The researchers follow an order through eight warehouse stages and show where an attacker can get in at each: internet-facing services, Wi-Fi, Bluetooth, Zigbee, LoRaWAN, the physical network, barcode scanners, portable data terminals (PDTs) in kiosk mode and mobile thermal printers. The main new vector is the lack of authentication between a wireless scanner and its base station: an attacker within range can send 'keystrokes' to the connected computer and potentially execute code without user interaction; the pattern was seen across vendors, for example Honeywell devices (CVE-2026-4272). On a Zebra ZQ630 printer, a pairing misconfiguration allowed apps to be uploaded and run over Bluetooth. Escaping kiosk mode on a PDT exposes the Wi-Fi password and grants trusted WMS API access. Compromising the WMS — the warehouse's 'operating system' — allows falsifying stock, picking tasks and shipments and, via PLCs, affecting conveyors and sorters; an example flaw is CVE-2026-70774 in Oracle Warehouse Management.",
    "key_findings": [
      "The link between a wireless barcode scanner and its base station is unauthenticated, enabling keystroke injection and potential code execution on the PC; the issue affects several vendors (e.g. Honeywell, CVE-2026-4272).",
      "A misconfigured pairing on the Zebra ZQ630 mobile thermal printer allows apps to be uploaded and executed over Bluetooth.",
      "Escaping kiosk mode on Android PDTs exposes the Wi-Fi password and inherits trusted WMS API access.",
      "The WMS is the central point of risk: compromising it corrupts the warehouse's 'digital twin' and can extend to PLCs driving conveyors and sorters.",
      "There is no single 'warehouse network': IT, OT, radio, cloud and physical security overlap, so a lone vulnerability scanner is not enough."
    ],
    "stats": [
      {
        "value": "8",
        "label": "warehouse process stages in the threat model"
      },
      {
        "value": "> $6 trillion",
        "label": "global e-commerce sales (almost double 2019)"
      },
      {
        "value": "2",
        "label": "CVEs cited as examples (Honeywell CVE-2026-4272, Oracle WMS CVE-2026-70774)"
      }
    ],
    "recommendations": [
      "Segment networks, separating corporate IT, warehouse OT, operational devices, management networks and external connections.",
      "Run a comprehensive warehouse security assessment covering radio links, scanners, PDTs, printers and the WMS, not just vulnerability scanning.",
      "Disable unused wireless interfaces, review Bluetooth pairing settings and keep firmware up to date.",
      "Apply least privilege to devices and accounts in the WMS and monitor the integrity of warehouse data."
    ],
    "why_it_matters": "Warehouses and logistics are a critical link in e-commerce where IT and OT are tightly coupled; an attack via a scanner or printer can halt shipments and corrupt inventory without a classic perimeter breach.",
    "source_note": "Summary based on the primary source — Kaspersky Security Services' Securelist article of 20 Oct 2026 — and Kaspersky's press release of the same day (SAS 2026 talk). The press release does not name the vulnerable scanner vendor; the article cites Honeywell as an example."
  }
});
