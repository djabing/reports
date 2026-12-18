RDB.add({
  "id": "2026-12-sophos-nemesiis-ransomware-strains",
  "vendor": "sophos",
  "title": "NemesIIS leads to multiple strains of ransomware",
  "title_ru": "Sophos: эксплуатация NemesIIS привела к атакам двух разных шифровальщиков — Weaxor и .sorry",
  "url": "https://www.sophos.com/en-us/blog/nemesiis-leads-to-multiple-strains-of-ransomware",
  "pdf_url": "",
  "published": "2026-12-13",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "ransomware",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "NemesIIS",
    "IIS",
    "ASP.NET",
    "программы-вымогатели",
    "криптомайнеры",
    "кража machine keys"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Ритейл",
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "Weaxor",
    ".sorry",
    "XMRig"
  ],
  "cves": [
    "CVE-2026-142748"
  ],
  "ttps": [
    "T1190",
    "T1505.003",
    "T1127.001",
    "T1053.005",
    "T1055",
    "T1036.005",
    "T1486",
    "T1490",
    "T1546.012",
    "T1496"
  ],
  "tldr": "Sophos разобрала два инцидента, в которых массовая эксплуатация уязвимости NemesIIS (CVE-2026-142748) в ASP.NET на IIS завершилась шифрованием: Weaxor на сервере софтверной компании и неизвестный ранее шифровальщик .sorry у ритейлера. С 8 по 13 декабря Sophos MDR расследовала активность на более чем 1600 серверах IIS у 1200+ клиентов.",
  "summary": "Ежедневное число случаев в MDR выросло с менее чем 10 до более чем 600 10 декабря; в большинстве случаев атаки ограничивались разведкой, майнингом или кражей machine keys и секретов. В первом инциденте у софтверной компании эксплуатировались минимум шесть серверов, ни на одном исправление не действовало: три работали на Windows Server 2012 R2 без поддержки, семь получили обновление, но не были перезагружены. Через сутки после майнера XMRig внедрённый в notepad.exe код запустил шифровальщик Weaxor (развитие Mallox), который зашифровал файлы с расширением .rox, включая C:\\bootmgr, и через IFEO отключил агенты резервного копирования; от первого запроса до шифрования прошло около 22 часов. Во втором инциденте у ритейлера загрузчик из инфраструктуры майнинговой кампании (не менее 574 серверов) через подписанный MSBuild с inline-задачей C# расшифровывал и загружал в память .NET-шифровальщик, который останавливал SQL Server и MySQL и за 30 минут затронул не менее 4363 файлов; та же цепочка замечена на 27 серверах у 25 организаций. Латерального перемещения не обнаружено. Sophos с умеренной уверенностью ожидает роста числа атак шифровальщиков через NemesIIS и повторных проникновений с украденными machine keys.",
  "key_findings": [
    "Активность NemesIIS в Sophos MDR выросла с менее чем 10 случаев в день до более чем 600 10 декабря; за 8–13 декабря затронуто более 1600 серверов у 1200+ клиентов.",
    "Атаки, начавшиеся с майнинга, в обоих случаях менее чем за сутки переросли в шифрование.",
    "Сервер, дошедший до шифрования Weaxor, работал на неподдерживаемой Windows Server 2012 R2; многие другие получили патч, но не были перезагружены.",
    "Шифровальщик .sorry запускался без файла на диске — через подписанный MSBuild (T1127.001) и Assembly.Load; цепочка выявлена на 27 серверах 25 организаций.",
    "Атакующие не пытались двигаться по сети: модель — быстро «снять» один сервер у многих жертв до установки патчей."
  ],
  "stats": [
    {
      "value": ">1600",
      "label": "серверов IIS у более чем 1200 клиентов с активностью NemesIIS (8–13 декабря)"
    },
    {
      "value": ">600",
      "label": "случаев в MDR за 10 декабря против <10 в день до раскрытия"
    },
    {
      "value": "~22 часа",
      "label": "от первого запроса эксплойта до запуска Weaxor"
    },
    {
      "value": "574",
      "label": "сервера в майнинговой кампании, инфраструктура которой доставила .sorry"
    }
  ],
  "recommendations": [
    "Установить все декабрьские обновления .NET на каждом сервере IIS, перезагрузить и проверить, что эксплуатация прекратилась.",
    "Сменить machine keys ASP.NET, учётные данные пулов приложений и секреты web.config; вывести из эксплуатации Windows Server 2012 R2.",
    "Считать «только майнер» предвестником вымогателя и полностью расследовать каждый эксплуатированный сервер.",
    "Искать w3wp.exe, запускающий notepad.exe без аргументов, файлы System32\\svchost.<5 символов>.exe и MSBuild с проектами из C:\\ProgramData\\DeviceHealth_*."
  ],
  "why_it_matters": "NemesIIS стала одной из самых массовых уязвимостей года; отчёт показывает, что неперезагруженные и устаревшие серверы превращают оппортунистический майнинг в шифрование за сутки, а простой патч не убирает уже украденные ключи.",
  "source_note": "Блог Sophos (серия The Frontlines, Anthony Bradshaw, данные по 13.12.2026), опубликован 13.12.2026; IoC — в репозитории Sophos X-Ops на GitHub. Оценки будущей активности — Sophos CTU, умеренная уверенность.",
  "en": {
    "tldr": "Sophos details two incidents in which mass exploitation of NemesIIS (CVE-2026-142748) in ASP.NET on IIS ended in encryption: Weaxor at a software company and a previously unknown .sorry ransomware at a retailer. From 8 to 13 December Sophos MDR investigated activity on more than 1,600 IIS servers at over 1,200 customers.",
    "summary": "Daily MDR cases rose from fewer than 10 to more than 600 on 10 December; most activity stopped at reconnaissance, cryptomining or theft of machine keys and secrets. In the first incident at least six servers were exploited and the fix was effective on none: three ran unsupported Windows Server 2012 R2 and seven had the update installed but not rebooted. A day after an XMRig miner, code injected into notepad.exe launched Weaxor (a Mallox derivative), which encrypted files with a .rox extension, including C:\\bootmgr, and used IFEO to disable backup agents; about 22 hours passed from first exploit request to encryption. In the second incident, at a retailer, a loader from the infrastructure of a cryptomining campaign (at least 574 servers) used signed MSBuild with an inline C# task to decrypt and load a .NET encryptor in memory; it stopped SQL Server and MySQL and hit at least 4,363 files in 30 minutes, and the same chain was seen on 27 servers at 25 organisations. No lateral movement was found. Sophos assesses with moderate confidence that NemesIIS ransomware deployments and re-entry with stolen machine keys will increase.",
    "key_findings": [
      "NemesIIS activity in Sophos MDR rose from fewer than 10 cases a day to over 600 on 10 December; from 8 to 13 December more than 1,600 servers at 1,200+ customers were affected.",
      "In both cases, attacks that started with mining escalated to encryption within a day.",
      "The server that reached Weaxor encryption ran unsupported Windows Server 2012 R2; many others had the patch installed but were not rebooted.",
      "The .sorry encryptor ran filelessly via signed MSBuild (T1127.001) and Assembly.Load; the chain was seen on 27 servers at 25 organisations.",
      "Attackers made no attempt to move laterally: the model is to quickly hit one server at many victims before they patch."
    ],
    "stats": [
      {
        "value": ">1,600",
        "label": "IIS servers at over 1,200 customers with NemesIIS activity (8-13 Dec)"
      },
      {
        "value": ">600",
        "label": "MDR cases on 10 December versus <10 a day before disclosure"
      },
      {
        "value": "~22 hours",
        "label": "from first exploit request to Weaxor execution"
      },
      {
        "value": "574",
        "label": "servers in the cryptomining campaign whose infrastructure delivered .sorry"
      }
    ],
    "recommendations": [
      "Install every December .NET update on each IIS server, reboot and verify that exploitation has stopped.",
      "Rotate ASP.NET machine keys, app pool credentials and web.config secrets; retire Windows Server 2012 R2.",
      "Treat 'miner-only' hits as ransomware precursors and fully investigate every exploited server.",
      "Hunt for w3wp.exe spawning notepad.exe with no arguments, System32\\svchost.<5 chars>.exe files and MSBuild loading projects from C:\\ProgramData\\DeviceHealth_*."
    ],
    "why_it_matters": "NemesIIS has become one of the most widely exploited flaws of the year; the report shows that unrebooted and outdated servers turn opportunistic mining into encryption within a day, and that patching alone does not remove keys already stolen.",
    "source_note": "Sophos blog (The Frontlines series, Anthony Bradshaw, data through 13 Dec 2026), published 13 Dec 2026; IoCs in the Sophos X-Ops GitHub repository. Forward-looking assessments are Sophos CTU's, moderate confidence."
  }
});
