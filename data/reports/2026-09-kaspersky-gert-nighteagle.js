RDB.add({
  "id": "2026-09-kaspersky-gert-nighteagle",
  "vendor": "kaspersky-gert",
  "title": "NightEagle targets Russian companies",
  "title_ru": "Группа NightEagle атакует российские компании",
  "url": "https://securelist.com/tr/nighteagle-apt-ghostcontainer-and-tunneling/121323/",
  "pdf_url": "",
  "published": "2026-09-16",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "APT",
    "бэкдор",
    "Microsoft Exchange",
    "туннелирование",
    "Active Directory",
    "реагирование на инциденты"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "Команда Kaspersky GERT расследовала несколько инцидентов с участием APT-группы NightEagle (APT-Q-95), которая ранее атаковала Азию, а теперь переключилась и на компании в России. Группа заходит через VPN с украденными учётными данными, ставит бэкдор GhostContainer на серверы Microsoft Exchange и туннелирует RDP через Microsoft dev tunnels и rdp2tcp.",
  "summary": "NightEagle активна как минимум с 2023 г. В российских инцидентах первоначальный доступ получали через корпоративные VPN с действительными скомпрометированными учётными данными; подключения шли с российских IP-адресов Cloudflare WARP и европейских хостингов. На серверах Microsoft Exchange разворачивался .NET-бэкдор GhostContainer, собранный из открытых компонентов (туннель Neo-reGeorg, эксплойт CVE-2020-0688, GhostWebShell из ysoserial); вероятно, он внедрялся через подмену параметра VIEWSTATE с использованием извлечённых ключей ASP.NET. Бэкдор принимает команды через заголовок x-owa-urlpostdata и обходит AMSI и журнал событий. Инструменты туннелирования хранились в замаскированных репозиториях GitHub под именами вроде trueconf.exe и 1cbroker.exe. Для туннелей использовались Microsoft dev tunnels (публикация порта 3389) и rdp2tcp, а также netsh portproxy через atexec из Impacket. Для повышения привилегий атакующие эксплуатировали BlueKeep (CVE-2019-0708), запрашивали Kerberos-билеты с нестандартными флагами и пытались провести DCSync, чтобы в итоге захватить контроллеры домена.",
  "key_findings": [
    "NightEagle (APT-Q-95), ранее нацеленная на Азию, расширила географию атак на российский бизнес.",
    "Первоначальный доступ — через VPN с действительными скомпрометированными учётными данными, в том числе с IP-адресов Cloudflare WARP.",
    "Бэкдор GhostContainer на Exchange собран из публичных компонентов и обходит AMSI и журналирование Windows.",
    "Вредоносные утилиты маскировались под ПО TrueConf, 1С и Adobe и хранились в репозиториях GitHub.",
    "Для скрытого доступа используются легитимные Microsoft dev tunnels и rdp2tcp без открытия новых портов.",
    "Для захвата домена — BlueKeep (CVE-2019-0708), долгоживущие Kerberos-билеты и DCSync."
  ],
  "stats": [
    {
      "value": "2023",
      "label": "год начала активности NightEagle"
    },
    {
      "value": "2",
      "label": "старые CVE в цепочке атаки (CVE-2020-0688, CVE-2019-0708)"
    },
    {
      "value": "2",
      "label": "репозитория GitHub с инструментами атакующих"
    }
  ],
  "actors": [
    "NightEagle"
  ],
  "malware": [
    "GhostContainer",
    "Neo-reGeorg",
    "rdp2tcp",
    "Impacket"
  ],
  "cves": [
    "CVE-2020-0688",
    "CVE-2019-0708"
  ],
  "ttps": [
    {
      "id": "T1133",
      "name": "External Remote Services"
    },
    {
      "id": "T1078",
      "name": "Valid Accounts"
    },
    {
      "id": "T1505.003",
      "name": "Server Software Component: Web Shell"
    },
    {
      "id": "T1572",
      "name": "Protocol Tunneling"
    },
    {
      "id": "T1003.006",
      "name": "OS Credential Dumping: DCSync"
    },
    {
      "id": "T1562.001",
      "name": "Impair Defenses: Disable or Modify Tools"
    }
  ],
  "recommendations": [
    "Включить MFA для VPN и отслеживать подключения с IP-адресов Cloudflare WARP и облачных хостингов.",
    "Своевременно обновлять Exchange и RDP, ротировать ключи ASP.NET (machineKey) после подозрений на компрометацию.",
    "Мониторить обращения к доменам *.devtunnels.ms, события RDP-каналов 132/148 с нетипичными именами и правила netsh portproxy.",
    "Отслеживать признаки DCSync и аномальные запросы Kerberos-билетов."
  ],
  "why_it_matters": "Ещё одна азиатская APT-группа переключилась на российские компании и строит атаки на легитимных инструментах и старых уязвимостях, которые часто остаются незакрытыми.",
  "source_note": "Выжимка по первоисточнику — публикации Kaspersky GERT на Securelist (16.09.2026) — и пресс-релизу «Лаборатории Касперского» от 18.09.2026. Число пострадавших организаций не раскрывается.",
  "en": {
    "tldr": "Kaspersky GERT investigated several incidents involving the NightEagle APT group (APT-Q-95), which previously focused on Asia and has now also turned to companies in Russia. The group enters via VPN with stolen credentials, installs the GhostContainer backdoor on Microsoft Exchange servers and tunnels RDP through Microsoft dev tunnels and rdp2tcp.",
    "summary": "NightEagle has been active since at least 2023. In the Russian incidents, initial access came through corporate VPNs using valid compromised credentials, with connections from Russian Cloudflare WARP IP addresses and European hosting providers. The .NET backdoor GhostContainer was deployed on Microsoft Exchange servers; it is built from open-source components (the Neo-reGeorg tunnel, a CVE-2020-0688 exploit and GhostWebShell from ysoserial) and was likely injected by overwriting the VIEWSTATE parameter using extracted ASP.NET keys. The backdoor receives commands via the x-owa-urlpostdata header and evades AMSI and event logging. Tunnelling tools were stored in disguised GitHub repositories under names such as trueconf.exe and 1cbroker.exe. Tunnels relied on Microsoft dev tunnels (exposing port 3389) and rdp2tcp, plus netsh portproxy via Impacket's atexec. To escalate privileges the attackers exploited BlueKeep (CVE-2019-0708), requested Kerberos tickets with unusual flags and attempted DCSync, ultimately aiming to take over domain controllers.",
    "key_findings": [
      "NightEagle (APT-Q-95), previously focused on Asia, has extended its targeting to Russian businesses.",
      "Initial access is via VPN with valid compromised credentials, including from Cloudflare WARP IP addresses.",
      "The GhostContainer backdoor on Exchange is built from public components and evades AMSI and Windows logging.",
      "Malicious utilities were disguised as TrueConf, 1C and Adobe software and hosted in GitHub repositories.",
      "Stealthy access relies on legitimate Microsoft dev tunnels and rdp2tcp without opening new ports.",
      "Domain takeover uses BlueKeep (CVE-2019-0708), long-lived Kerberos tickets and DCSync."
    ],
    "stats": [
      {
        "value": "2023",
        "label": "year NightEagle activity began"
      },
      {
        "value": "2",
        "label": "old CVEs in the attack chain (CVE-2020-0688, CVE-2019-0708)"
      },
      {
        "value": "2",
        "label": "GitHub repositories hosting attacker tools"
      }
    ],
    "recommendations": [
      "Enforce MFA on VPN and monitor connections from Cloudflare WARP and cloud hosting IP addresses.",
      "Patch Exchange and RDP promptly and rotate ASP.NET machineKey values after any suspected compromise.",
      "Monitor access to *.devtunnels.ms domains, RDP channel events 132/148 with unusual names and netsh portproxy rules.",
      "Watch for signs of DCSync and anomalous Kerberos ticket requests."
    ],
    "why_it_matters": "Another Asian APT group has turned to Russian companies, building attacks on legitimate tools and old vulnerabilities that often remain unpatched.",
    "source_note": "Summary based on the primary source — Kaspersky GERT's Securelist post (16 Sep 2026) — and Kaspersky's press release of 18 Sep 2026. The number of affected organisations is not disclosed."
  }
});
