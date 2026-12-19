RDB.add({
  "id": "2026-12-sophos-nemesiis-hands-on-intruder",
  "vendor": "sophos",
  "title": "The NemesIIS case that wasn't: how a hands-on intruder hid among the exploiters",
  "title_ru": "Sophos: «не тот NemesIIS» — оператор вручную взламывал IIS-серверы под шумом массовой эксплуатации",
  "url": "https://www.sophos.com/en-us/blog/the-nemesiis-case-that-wasnt",
  "pdf_url": "",
  "published": "2026-12-18",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "NemesIIS",
    "SQL-инъекции",
    "туннелирование",
    "боковое перемещение",
    "веб-серверы",
    "ИИ в защите"
  ],
  "sectors": [],
  "regions": [],
  "actors": [
    "GOLD ENCOUNTER"
  ],
  "malware": [
    "Troj/PyRAT-AN",
    "GodPotato",
    "PrintSpoofer",
    "sing-box",
    "QEMU",
    "NeoRouter",
    "Zoho Assist"
  ],
  "cves": [
    "CVE-2026-142748"
  ],
  "ttps": [
    "T1078",
    "T1190",
    "T1505.001",
    "T1053.005",
    "T1564.006",
    "T1572",
    "T1003.002",
    "T1021.001",
    "T1047",
    "T1068"
  ],
  "tldr": "Sophos MDR разобрала инцидент, в котором на одних и тех же IIS-серверах одновременно действовали массовые эксплуататоры NemesIIS и отдельный оператор. Тот проник через валидную учётную запись и SQL-инъекцию, получил права администратора домена и спрятал туннель в виртуальной машине QEMU; ИИ-агент Sophos изолировал сервер через 34 минуты после запуска туннеля.",
  "summary": "Пока более 1800 серверов клиентов Sophos MDR подвергались массовой эксплуатации NemesIIS (CVE-2026-142748), на одной организации работали два независимых источника угроз. Оппортунистические эксплуататоры (не менее 25 IP-адресов и четырёх инструментов) выполняли код и разведку. Отдельный оператор начал со сканирования (около 14 000 запросов за 18 минут), 360 неудачных попыток эксплуатации NemesIIS, затем вошёл под валидной доменной учётной записью в веб-приложение заявок и провёл аутентифицированную SQL-инъекцию. Включив xp_cmdshell, он выполнил более 2700 команд, а после вмешательства защитников вернулся через учётную запись компьютера контроллера домена, добавил аккаунт в Domain Admins и Enterprise Admins и за пять часов достиг ещё четырёх серверов. Возвращению помогли девять устройств без агента MDR. На седьмой день оператор запустил портативную QEMU с туннелем sing-box (VLESS поверх TLS) и обратным SSH; ИИ-агент Sophos обнаружил его и изолировал сервер. Авторы связывают приёмы с QEMU с кластером GOLD ENCOUNTER (STAC4713, вымогатель PayoutsKing). С 9 по 17 декабря Sophos выделила 45 наборов действий после эксплуатации NemesIIS; на 46% затронутых хостов встречалось больше одного набора.",
  "key_findings": [
    "Массовая эксплуатация NemesIIS маскировала ручное вторжение: в первые часы активность оператора выглядела как ещё одна попытка эксплуатации.",
    "Реальный вход произошёл через валидную доменную учётную запись и SQL-инъекцию в собственном веб-приложении, а не через NemesIIS (все 360 попыток провалились).",
    "Девять устройств без мониторинга MDR позволили оператору вернуться после первой реакции и получить права администратора домена.",
    "Туннель скрывался в портативной виртуальной машине QEMU, запускаемой задачей планировщика «Chrome» от SYSTEM; ИИ-агент изолировал сервер через 34 минуты.",
    "На 46% хостов, затронутых NemesIIS, Sophos видела более одного набора постэксплуатационных действий — то есть нескольких атакующих."
  ],
  "stats": [
    {
      "value": "1800+",
      "label": "серверов клиентов Sophos MDR с массовой эксплуатацией NemesIIS"
    },
    {
      "value": "2700+",
      "label": "команд через xp_cmdshell на одном сервере"
    },
    {
      "value": "45",
      "label": "наборов постэксплуатационных действий NemesIIS (9–17 декабря)"
    },
    {
      "value": "34 мин",
      "label": "работы туннеля до изоляции сервера"
    }
  ],
  "recommendations": [
    "Установить исправление NemesIIS, перезапустить службы и сменить machine keys ASP.NET и секреты в конфигурационных файлах на затронутых серверах.",
    "Запускать пулы приложений и SQL Server под учётными записями с минимальными правами, отключить xp_cmdshell и ad hoc distributed queries с оповещением об их включении.",
    "После компрометации администратора домена сбросить все учётные данные, включая компьютерные, служебные и KRBTGT, и повторить сброс после повторного проникновения.",
    "Обеспечить полное покрытие EDR, сверяя инвентаризацию, DHCP и объекты AD; искать QEMU в пользовательских и временных каталогах и параметры hostfwd= в командных строках."
  ],
  "why_it_matters": "Во время массовой эксплуатации громкой уязвимости SOC легко принять целевое вторжение за шум; кейс показывает, как неполное покрытие EDR и слабые веб-приложения дают оператору вернуться даже после реакции.",
  "source_note": "Блог Sophos (авторы — Anthony Bradshaw и Morgan Demboski, Sophos MDR); дата 18.12.2026 по ленте блога. Отрасль и регион жертвы не раскрыты; связь с GOLD ENCOUNTER — оценка авторов по сходству приёмов. В отчёте есть IOC и детекты Sophos.",
  "en": {
    "tldr": "Sophos MDR describes an incident in which mass NemesIIS exploiters and a separate hands-on operator were active on the same IIS servers. The operator got in via a valid account and SQL injection, gained domain admin and hid a tunnel inside a QEMU virtual machine; a Sophos AI agent isolated the server 34 minutes after the tunnel went live.",
    "summary": "While more than 1,800 Sophos MDR customer servers saw mass exploitation of NemesIIS (CVE-2026-142748), one organisation faced two independent threats. Opportunistic exploiters (at least 25 IPs and four tools) ran code and discovery. A separate operator began with a scan (about 14,000 requests in 18 minutes) and 360 failed NemesIIS attempts, then signed in to a quote-request web app with a valid domain account and ran authenticated SQL injection. After enabling xp_cmdshell they executed more than 2,700 commands, and after defenders intervened they returned via the domain controller's computer account, added an account to Domain Admins and Enterprise Admins and reached four more servers within five hours. Nine devices without the MDR agent helped them return. On day seven the operator launched a portable QEMU VM with a sing-box tunnel (VLESS over TLS) and reverse SSH; a Sophos AI agent detected it and isolated the server. The authors link the QEMU tradecraft to GOLD ENCOUNTER (STAC4713, PayoutsKing ransomware). Between 9 and 17 December Sophos clustered 45 NemesIIS post-exploitation behaviour sets; 46% of affected hosts showed more than one set.",
    "key_findings": [
      "Mass NemesIIS exploitation masked a hands-on intrusion: in the first hours the operator looked like just another exploiter.",
      "The real entry was a valid domain account and SQL injection in a custom web app, not NemesIIS (all 360 attempts failed).",
      "Nine devices without MDR coverage let the operator return after the first response and obtain domain admin rights.",
      "The tunnel ran inside a portable QEMU VM launched by a SYSTEM scheduled task named \"Chrome\"; the AI agent isolated the server after 34 minutes.",
      "On 46% of NemesIIS-affected hosts Sophos saw more than one post-exploitation behaviour set, i.e. multiple attackers."
    ],
    "stats": [
      {
        "value": "1,800+",
        "label": "Sophos MDR customer servers hit by mass NemesIIS exploitation"
      },
      {
        "value": "2,700+",
        "label": "commands run via xp_cmdshell on one server"
      },
      {
        "value": "45",
        "label": "NemesIIS post-exploitation behaviour sets (9-17 December)"
      },
      {
        "value": "34 min",
        "label": "tunnel uptime before server isolation"
      }
    ],
    "recommendations": [
      "Patch NemesIIS, restart, and rotate ASP.NET machine keys and config-file secrets on exploited servers.",
      "Run app pools and SQL Server under least-privilege accounts; disable xp_cmdshell and ad hoc distributed queries and alert on changes.",
      "After domain admin compromise, reset all credentials including computer, service and KRBTGT accounts, and reset again after re-entry.",
      "Ensure full EDR coverage by reconciling inventory, DHCP and AD objects; hunt for QEMU in user or temp paths and hostfwd= in command lines."
    ],
    "why_it_matters": "During mass exploitation of a high-profile bug a SOC can easily mistake a targeted intrusion for noise; the case shows how EDR gaps and weak web apps let an operator come back even after a response.",
    "source_note": "Sophos blog (authors Anthony Bradshaw and Morgan Demboski, Sophos MDR); dated 18 December 2026 per the blog feed. Victim sector and region not disclosed; the GOLD ENCOUNTER link is the authors' assessment based on tradecraft. The report includes IOCs and Sophos detections."
  }
});
