RDB.add({
  "id": "2026-12-bitdefender-pendlock-rust-implant",
  "vendor": "bitdefender",
  "title": "Pendlock: A Rust Implant That Only Unlocks for Its Victim",
  "title_ru": "Bitdefender: Pendlock — Rust-имплант, который выдаётся только одобренным оператором машинам",
  "url": "https://businessinsights.bitdefender.com/pendlock-rust-implant-malware-research",
  "pdf_url": "",
  "published": "2026-12-15",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "other",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "бэкдоры",
    "Rust",
    "обход детектирования",
    "резервное копирование"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Великобритания",
    "Италия",
    "Европа"
  ],
  "actors": [],
  "malware": [
    "Pendlock",
    "OpsAgent",
    "Orion"
  ],
  "cves": [
    "CVE-2026-105133",
    "CVE-2026-105134"
  ],
  "ttps": [
    "T1190",
    "T1569.002",
    "T1059.003",
    "T1574.001",
    "T1036.005",
    "T1055",
    "T1134.004",
    "T1480.001",
    "T1027",
    "T1562.006",
    "T1082",
    "T1550.002"
  ],
  "tldr": "Bitdefender описала Pendlock — Rust-переписанную версию RAT OpsAgent: стейджер снимает отпечаток хоста и ждёт ручного одобрения оператора, а имплант шифруется под конкретную машину и домен. Найдено два вторжения — в Великобритании (заблокировано) и Италии (имплант работал).",
  "summary": "Загрузчик KcInst32.dll подгружается через DLL side-loading и запускает стейджер в скрытом приостановленном процессе msiexec.exe. Стейджер отправляет отпечаток машины и остаётся в статусе «pending»; полезная нагрузка выдаётся только после одобрения, ключи расшифровки выводятся из имени AD-домена и имени компьютера, а каждая загрузка перешифровывается новым ключом, что ломает детектирование по хешам. Имплант (40 команд: шеллы, кейлоггинг, кража буфера обмена и учётных данных, выполнение .NET в памяти, P2P-связь с изолированными хостами) ослепляет ETW и не создаёт закрепления. В британском случае команды запуска шли с внутреннего сервера резервного копирования AhsayCBS — Bitdefender подозревает CVE-2026-105133/105134 как точку входа, но не подтверждает. Pendlock связан с OpsAgent, который Kaspersky относит к вымогательской группе AuditTeam, однако программ-вымогателей у жертв не найдено и операторы не установлены.",
  "key_findings": [
    "Сервер вручную одобряет каждую жертву: без одобрения песочницы и исследователи не получают имплант.",
    "Привязка ключей к домену и имени машины плюс уникальное перешифрование делают хеши бесполезными для детектирования.",
    "Оператор пересобрал заблокированный загрузчик трижды за девять дней.",
    "Вероятная точка входа — сервер резервного копирования, что требует защищать его наравне с основными системами."
  ],
  "stats": [
    {
      "value": "2",
      "label": "вторжения (Великобритания, Италия)"
    },
    {
      "value": "40",
      "label": "команд в импланте"
    },
    {
      "value": "3 за 9 дней",
      "label": "сборки загрузчика после блокировки"
    }
  ],
  "recommendations": [
    "Отслеживать поведение «жертвенных» процессов (msiexec.exe, wsmprovhost.exe), запущенных приостановленными и выходящих в сеть, а не хеши файлов.",
    "Оповещать о короткоживущих службах, запускающих bat-файлы из C:\\Users\\Public (событие 7045).",
    "Ограничить исходящий трафик серверов и считать необъяснимые обращения к GitHub и CloudFront сигналом.",
    "Защищать и мониторить инфраструктуру резервного копирования так же, как защищаемые ею системы."
  ],
  "why_it_matters": "Схема с ручным одобрением жертв и ключами, привязанными к машине, лишает защитников привычных способов анализа и детектирования, а атака через сервер резервного копирования бьёт по последней линии восстановления.",
  "source_note": "Исследование Bitdefender Labs (Victor Vrabie) от 15.12.2026; путь первичного доступа через AhsayCBS — предположение, не подтверждённое Bitdefender. Связь с AuditTeam — через OpsAgent по данным Kaspersky.",
  "en": {
    "tldr": "Bitdefender describes Pendlock, a Rust rewrite of the OpsAgent RAT: the stager fingerprints the host and waits for manual operator approval, and the implant is encrypted for a specific machine and domain. Two intrusions were found, in the UK (blocked) and Italy (the implant ran).",
    "summary": "The KcInst32.dll loader is side-loaded and runs the stager inside a hidden, suspended msiexec.exe process. The stager reports a host fingerprint and stays in a pending state; the payload is released only on approval, decryption keys derive from the AD domain name and computer name, and each download is re-encrypted with a fresh key, defeating hash-based detection. The implant (40 commands: shells, keylogging, clipboard and credential theft, in-memory .NET execution, P2P links to offline hosts) blinds ETW and installs no persistence. In the UK case launch commands came from an internal AhsayCBS backup server; Bitdefender suspects CVE-2026-105133/105134 as the entry point but does not confirm it. Pendlock is linked to OpsAgent, which Kaspersky ties to the AuditTeam extortion group, but no ransomware was found and the operators are unknown.",
    "key_findings": [
      "The server manually approves each victim, so sandboxes and researchers do not receive the implant without approval.",
      "Keys bound to the domain and machine name plus unique re-encryption make hashes useless for detection.",
      "The operator rebuilt the blocked loader three times in nine days.",
      "The likely entry point is a backup server, which needs the same protection as primary systems."
    ],
    "stats": [
      {
        "value": "2",
        "label": "intrusions (UK, Italy)"
      },
      {
        "value": "40",
        "label": "implant commands"
      },
      {
        "value": "3 in 9 days",
        "label": "loader rebuilds after blocking"
      }
    ],
    "recommendations": [
      "Monitor behaviour of sacrificial processes (msiexec.exe, wsmprovhost.exe) started suspended and making outbound connections, not file hashes.",
      "Alert on short-lived services running batch files from C:\\Users\\Public (event 7045).",
      "Restrict server egress and treat unexplained GitHub and CloudFront traffic as a signal.",
      "Protect and monitor backup infrastructure like the systems it protects."
    ],
    "why_it_matters": "Manual victim approval and machine-bound keys deprive defenders of the usual analysis and detection methods, and an attack via the backup server targets the last line of recovery.",
    "source_note": "Bitdefender Labs research by Victor Vrabie, 15 Dec 2026; initial access via AhsayCBS is suspected, not confirmed by Bitdefender. The AuditTeam link goes through OpsAgent per Kaspersky."
  }
});
