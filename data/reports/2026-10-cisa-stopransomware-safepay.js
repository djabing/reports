RDB.add({
  "id": "2026-10-cisa-stopransomware-safepay",
  "vendor": "cisa",
  "title": "#StopRansomware: SafePay Ransomware (AA26-293A)",
  "title_ru": "#StopRansomware: шифровальщик SafePay — совместное предупреждение FBI, CISA и партнёров (AA26-293A)",
  "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa26-293a",
  "pdf_url": "https://www.ic3.gov/CSA/2026/261020.pdf",
  "published": "2026-10-20",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "ransomware",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "group": "intl",
  "tags": [
    "программы-вымогатели",
    "шифровальщики",
    "критическая инфраструктура",
    "межсетевые экраны",
    "эксплуатация уязвимостей",
    "легитимные инструменты",
    "госрегулятор"
  ],
  "sectors": [
    "Критическая инфраструктура",
    "Все отрасли"
  ],
  "regions": [
    "Глобально",
    "Северная Америка",
    "Южная Америка",
    "Европа",
    "Австралия"
  ],
  "tldr": "FBI, CISA, Секретная служба США, LKA Рейнланд-Пфальц и британские NCA и NWROCU выпустили совместное предупреждение о группе SafePay: с августа 2024 года она поразила не менее 600 организаций, в том числе в критической инфраструктуре, и была среди самых активных вымогателей 2026 года. Основной вход — украденные или подобранные пароли и уязвимости VPN и межсетевых экранов.",
  "summary": "Предупреждение серии #StopRansomware основано на расследованиях FBI, USSS и LKA Рейнланд-Пфальц (данные по август 2026 года) и описывает полную цепочку атаки SafePay с привязкой к MITRE ATT&CK. Первичный доступ: утёкшие учётные данные, перебор паролей, вход через VPN с фишингом учётных записей и эксплуатация пяти известных уязвимостей периферийных устройств и систем резервного копирования (Cisco ASA/FTD, Veeam Backup & Replication, SonicWall SonicOS). Внутри сети операторы повышают привилегии существующих или новых учётных записей, работают «подножными» средствами (PsExec, WinRM, RMM, RDP), ищут ценные файловые ресурсы через ShareFinder.ps1 и SharpShares, отключают защитное ПО, используют обход UAC и подмену токенов. Данные упаковываются 7-Zip/WinRAR и выводятся через RClone, WinSCP, FileZilla, OneDrive и Backblaze B2; затем останавливается служба теневых копий, NAS с резервными копиями сбрасывается до заводских настроек, а файлы шифруются гибридной схемой ChaCha20 + RSA (расширение .SafePay). Выкуп требуется в криптовалюте как доля выручки, давление усиливается телефонными звонками жертвам и публикацией данных на сайте утечек. Приложены IOC (IP-адреса, хэши, имена хостов, STIX) за период с ноября 2024 по август 2026 года.",
  "key_findings": [
    "Не менее 600 жертв из нескольких секторов критической инфраструктуры в Северной и Южной Америке, Европе и Австралии; SafePay названа одной из самых активных групп 2026 года.",
    "Первичный доступ: утёкшие и подобранные пароли, VPN с фишинговыми учётными записями и эксплуатация CVE-2020-3259, CVE-2023-20269 (Cisco ASA/FTD), CVE-2023-27532, CVE-2024-40711 (Veeam) и CVE-2024-40766 (SonicWall) через автоматические скрипты.",
    "Боковое перемещение и закрепление — легитимными средствами: PsExec, WinRM, RMM-инструменты, RDP, AnyDesk/TeamViewer, ScreenConnect, NetExec; учётные данные извлекаются Mimikatz и DCSync.",
    "Перед шифрованием атакующие целенаправленно уничтожают возможность восстановления: останавливают службу теневых копий и сбрасывают NAS с резервными копиями до заводских настроек.",
    "Двойное вымогательство: шифрование ChaCha20 + RSA с полным или частичным шифрованием по типу и размеру файла, звонки жертвам и публикация украденных данных при отказе платить."
  ],
  "stats": [
    {
      "value": "≥600",
      "label": "пострадавших организаций с августа 2024 года"
    },
    {
      "value": "5",
      "label": "эксплуатируемых CVE в периферийных устройствах и ПО резервного копирования"
    },
    {
      "value": "6",
      "label": "ведомств-соавторов из США, Германии и Великобритании"
    },
    {
      "value": "11.2024–08.2026",
      "label": "период наблюдения опубликованных IOC"
    }
  ],
  "actors": [
    "SafePay"
  ],
  "malware": [
    "SafePay",
    "Mimikatz"
  ],
  "cves": [
    "CVE-2020-3259",
    "CVE-2023-20269",
    "CVE-2023-27532",
    "CVE-2024-40711",
    "CVE-2024-40766"
  ],
  "ttps": [
    "T1078",
    "T1110",
    "T1133",
    "T1190",
    "T1566",
    "T1098",
    "T1136",
    "T1059.001",
    "T1059.003",
    "T1569.002",
    "T1218",
    "T1548.002",
    "T1134.001",
    "T1562.001",
    "T1027.002",
    "T1070.004",
    "T1003.006",
    "T1135",
    "T1021.001",
    "T1021.002",
    "T1021.006",
    "T1219",
    "T1560.001",
    "T1048",
    "T1567",
    "T1490",
    "T1486"
  ],
  "recommendations": [
    "Приоритетно закрыть пять перечисленных CVE и в целом обновлять межсетевые экраны, VPN-шлюзы и серверы резервного копирования, которые доступны из интернета.",
    "Включить устойчивую к фишингу MFA для VPN и административного доступа, ограничить использование PsExec, WinRM, RMM и средств удалённого доступа только необходимыми пользователями.",
    "Хранить резервные копии офлайн или в неизменяемом виде, отдельно от домена, и отслеживать остановку службы теневых копий и сброс NAS как признаки подготовки к шифрованию.",
    "Загрузить IOC из STIX-файлов предупреждения, проверить по ним телеметрию и протестировать средства защиты на сценариях из сопоставления с MITRE ATT&CK."
  ],
  "why_it_matters": "Одно из самых массовых вымогательских семейств 2026 года атакует в первую очередь через непропатченные периферийные устройства и системы резервного копирования, поэтому предупреждение даёт конкретный список того, что закрыть в первую очередь.",
  "source_note": "Выжимка по полному тексту совместного предупреждения AA26-293A (PDF на ic3.gov, 19 страниц) от 20.10.2026. Сайт cisa.gov из среды сборщика недоступен (403), ссылка на страницу предупреждения дана по стандартной схеме CISA.",
  "en": {
    "tldr": "The FBI, CISA, the US Secret Service, Germany's LKA Rhineland-Palatinate and the UK's NCA and NWROCU issued a joint advisory on SafePay: since August 2024 the group has hit at least 600 organisations, including critical infrastructure, and was among the most active ransomware groups of 2026. Its main entry routes are stolen or guessed passwords and VPN and firewall vulnerabilities.",
    "summary": "This #StopRansomware advisory draws on FBI, USSS and LKA Rhineland-Palatinate investigations (data up to August 2026) and maps SafePay's full attack chain to MITRE ATT&CK. Initial access: leaked credentials, brute force, VPN logins using phished accounts and exploitation of five known flaws in edge devices and backup systems (Cisco ASA/FTD, Veeam Backup & Replication, SonicWall SonicOS). Inside the network the operators elevate privileges on existing or new accounts, live off the land (PsExec, WinRM, RMM, RDP), hunt for valuable file shares with ShareFinder.ps1 and SharpShares, disable security software, and use UAC bypass and token impersonation. Data is packed with 7-Zip/WinRAR and exfiltrated via RClone, WinSCP, FileZilla, OneDrive and Backblaze B2; the Volume Shadow Copy Service is then stopped, backup NAS devices are reset to factory settings and files are encrypted with a hybrid ChaCha20 + RSA scheme (.SafePay extension). Ransom is demanded in cryptocurrency as a share of revenue, with pressure from phone calls to victims and leak-site publication. IOCs (IPs, hashes, hostnames, STIX) cover November 2024 to August 2026.",
    "key_findings": [
      "At least 600 victims across multiple critical infrastructure sectors in North and South America, Europe and Australia; SafePay is described as one of the most active groups of 2026.",
      "Initial access: leaked and brute-forced passwords, VPN access with phished accounts and scripted exploitation of CVE-2020-3259, CVE-2023-20269 (Cisco ASA/FTD), CVE-2023-27532, CVE-2024-40711 (Veeam) and CVE-2024-40766 (SonicWall).",
      "Lateral movement and persistence rely on legitimate tools: PsExec, WinRM, RMM tools, RDP, AnyDesk/TeamViewer, ScreenConnect, NetExec; credentials are harvested with Mimikatz and DCSync.",
      "Before encryption the attackers deliberately destroy recovery options: they stop the Volume Shadow Copy Service and reset backup NAS devices to factory settings.",
      "Double extortion: ChaCha20 + RSA encryption with full or partial encryption depending on file type and size, phone calls to victims and leak-site publication if they refuse to pay."
    ],
    "stats": [
      {
        "value": "≥600",
        "label": "victim organisations since August 2024"
      },
      {
        "value": "5",
        "label": "exploited CVEs in edge devices and backup software"
      },
      {
        "value": "6",
        "label": "co-authoring agencies from the US, Germany and the UK"
      },
      {
        "value": "11.2024–08.2026",
        "label": "observation period of the published IOCs"
      }
    ],
    "recommendations": [
      "Prioritise the five listed CVEs and, more broadly, keep internet-facing firewalls, VPN gateways and backup servers patched.",
      "Enforce phishing-resistant MFA for VPN and administrative access, and restrict PsExec, WinRM, RMM and remote access tools to the users who need them.",
      "Keep backups offline or immutable and separate from the domain, and alert on shadow copy service shutdowns and NAS resets as signs of imminent encryption.",
      "Load the IOCs from the advisory's STIX files, sweep telemetry for them and test controls against the scenarios in the MITRE ATT&CK mapping."
    ],
    "why_it_matters": "One of 2026's most prolific ransomware families gets in mainly through unpatched edge devices and backup systems, so the advisory gives defenders a concrete list of what to fix first.",
    "source_note": "Summary based on the full text of joint advisory AA26-293A (PDF on ic3.gov, 19 pages) dated 20 Oct 2026. cisa.gov was unreachable from the collector environment (403); the advisory page link follows CISA's standard URL scheme."
  }
});
