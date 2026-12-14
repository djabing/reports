RDB.add({
  "id": "2026-12-microsoft-nemesiis-artex-iis",
  "vendor": "microsoft",
  "title": "Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance",
  "title_ru": "Microsoft: эксплуатация NemesIIS (CVE-2026-142748) и CVE-2026-105519 в IIS — агентный фреймворк ARTEX ищет machine keys и секреты на взломанных серверах",
  "url": "https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/",
  "pdf_url": "",
  "published": "2026-12-11",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "RCE",
    "веб-серверы",
    "агентные фреймворки атак",
    "кража machine keys",
    "веб-шеллы",
    "внеплановое обновление"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "ARTEX",
    "GodPotato",
    "PrintSpoofer"
  ],
  "cves": [
    "CVE-2026-142748",
    "CVE-2026-105519"
  ],
  "ttps": [
    "T1190",
    "T1059.001",
    "T1059.003",
    "T1505.003",
    "T1505.002",
    "T1027",
    "T1140",
    "T1003",
    "T1552.004",
    "T1033",
    "T1082",
    "T1049",
    "T1087",
    "T1083",
    "T1105",
    "T1071.001"
  ],
  "tldr": "Microsoft Threat Intelligence напрямую наблюдала агентный фреймворк ARTEX во многих атаках на NemesIIS (CVE-2026-142748) — RCE в конвейере компиляции классического ASP.NET на .NET Framework 3.5/4.x, закрытую 8 декабря 2026 года. На одном сервере первая команда ARTEX прозвучала примерно через секунду после компиляции кода атакующих, а затем 21 минуту агенты искали machine keys, хэши паролей и другие секреты. Параллельно Microsoft выпустила внеплановое обновление для второй уязвимости — CVE-2026-105519 в самом IIS.",
  "summary": "Microsoft описывает две активно эксплуатируемые уязвимости. CVE-2026-142748 (NemesIIS) позволяет неаутентифицированному атакующему одним запросом внедрить VB-код в генерируемый ASP.NET исходник: w3wp.exe запускает компилятор vbc.exe и загружает App_Web_*.dll, после чего код выполняется с правами веб-приложения; под удар попадают Exchange Server, SharePoint Server и сторонние ASP.NET-приложения, но не ASP.NET Core. В примере атаки на Exchange EWS внедрённый код искал и экспортировал сертификат Exchange Server Auth вместе с закрытым ключом. CVE-2026-105519 — ошибка в IIS: специально сформированные cookieless-пути заставляют авторизацию и выбор обработчика оценивать разные пути, что даёт обход ограничений доступа, утечку данных (вплоть до извлечения machine keys на классическом ASP.NET), отказ в обслуживании или RCE в зависимости от конфигурации; следов на диске не остаётся, основной источник улик — журналы запросов. Атаки шли в четыре фазы: массовое сканирование, эксплуатация, разведка командами whoami/ipconfig/netstat и закрепление с кражей секретов. Отдельно разобраны четыре сервера с ARTEX: поиск machineKey, запросы к БД за хэшами паролей и проба локального эндпоинта идентификации Azure Arc; поиск ссылок на HashiCorp Vault, токенов и строк подключения с попытками доступа к IPC$, NETLOGON и SYSVOL; попытка записать веб-шелл sh.aspx в корень Office Web Apps; загрузка GodPotato и PrintSpoofer и пробы Redis с учётными данными (часть, включая GodPotato, заблокирована). ARTEX выдаёт себя, вписывая в команды своё имя и номер «интента». Microsoft оценивает как весьма вероятное использование агентных фреймворков и для CVE-2026-105519; атаки ни одной группировке не приписаны.",
  "key_findings": [
    "ARTEX и другие неопознанные агентные фреймворки атак напрямую наблюдались во многих атаках на CVE-2026-142748; Microsoft ожидает их применения и против CVE-2026-105519.",
    "На одном сервере проба выполнения (echo artex-7421) запустилась примерно через секунду после компиляции внедрённого кода, а затем агенты 21 минуту исследовали, куда может дотянуться контекст приложения.",
    "Цели агентов на четырёх разобранных серверах — machine keys, хэши паролей в БД, токены HashiCorp Vault и строки подключения, доступ к SYSVOL/NETLOGON, веб-шелл sh.aspx, повышение привилегий через GodPotato и PrintSpoofer.",
    "Вторая уязвимость CVE-2026-105519 в IIS (внеплановое обновление 10 декабря) даёт обход авторизации и в ряде конфигураций RCE или извлечение machine keys, не оставляя артефактов на диске.",
    "Установка патча не отзывает доступ, полученный через украденные machine keys: при подозрении на компрометацию ключи нужно заменить на всех узлах фермы, причём одной общей парой.",
    "Обновления вступают в силу только после полной перезагрузки сервера; перезапуска IIS или пулов приложений недостаточно."
  ],
  "stats": [
    {
      "value": "~1 с",
      "label": "от компиляции кода до первой команды ARTEX"
    },
    {
      "value": "21 мин",
      "label": "агенты ARTEX исследовали один сервер"
    },
    {
      "value": "4",
      "label": "сервера с ARTEX в техническом разборе"
    },
    {
      "value": "2",
      "label": "эксплуатируемые уязвимости (.NET Framework и IIS)"
    }
  ],
  "recommendations": [
    "Установить обновление .NET Framework от 8 декабря (CVE-2026-142748) и внеплановое обновление IIS от 10 декабря (CVE-2026-105519), затем полностью перезагрузить сервер и проверить установку.",
    "Проверить незакрытые серверы, доступные из интернета, на веб-шеллы, подозрительные дочерние процессы w3wp.exe (vbc.exe, загрузка App_Web_*.dll) и признаки утечки machine keys; при подозрении сменить ключи одной парой на всех узлах и ротировать прочие секреты приложений.",
    "Если патч пока невозможен — ограничить доступ к серверам по IP, применить правила Azure WAF, отключить UseLegacyPathHandling и urlLinePragmas; это не заменяет обновления.",
    "Держать AMSI включённым на Exchange и SharePoint, EDR в режиме блокировки и убрать исключения антивируса для каталога временной компиляции ASP.NET."
  ],
  "why_it_matters": "Это первый подробный разбор от самого вендора, где агентный фреймворк атак наблюдается в массовой эксплуатации свежей RCE: от взлома до поиска ключей и учётных данных проходят секунды, поэтому одного патча мало — нужна ротация machine keys и секретов на всех серверах, которые были открыты до обновления.",
  "source_note": "Выжимка по оригинальной публикации Microsoft Security Blog (Microsoft Threat Intelligence, 11.12.2026). Контекст масштаба волны (данные Huntress, Bitdefender, Sophos, eSentire) — по The Hacker News и в цифры отчёта не включён. Microsoft не сообщает, удался ли поиск секретов, и не называет стоящих за атаками группировок; оценки CVSS в публикации не приведены.",
  "en": {
    "title": "Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance",
    "tldr": "Microsoft Threat Intelligence directly observed the ARTEX agentic offensive framework in many attacks on NemesIIS (CVE-2026-142748), an RCE in the classic ASP.NET compilation pipeline of .NET Framework 3.5/4.x patched on 8 December 2026. On one server the first ARTEX command ran about a second after the attackers' code was compiled, and the agents then spent 21 minutes hunting for machine keys, password hashes and other secrets. Microsoft also shipped an out-of-band fix for a second flaw, CVE-2026-105519 in IIS itself.",
    "summary": "Microsoft describes two actively exploited vulnerabilities. CVE-2026-142748 (NemesIIS) lets an unauthenticated attacker inject VB code into ASP.NET generated source with a single request: w3wp.exe runs the vbc.exe compiler and loads an App_Web_*.dll, and the code runs with the web application's permissions; Exchange Server, SharePoint Server and third-party ASP.NET applications are affected, ASP.NET Core is not. In an Exchange EWS example the injected code located and exported the Exchange Server Auth Certificate with its private key. CVE-2026-105519 is an IIS flaw: crafted cookieless paths make authorization and handler selection evaluate different paths, leading to access-restriction bypass, information disclosure (including machine-key extraction on classic ASP.NET), denial of service or RCE depending on configuration; it leaves no artifacts on disk, so request logs are the main evidence. Attacks followed four phases: broad scanning, exploitation, reconnaissance with whoami/ipconfig/netstat, and persistence with secret theft. Four ARTEX servers are analysed: machineKey searches, database queries for password hashes and probing of a local Azure Arc identity endpoint; searches for HashiCorp Vault references, tokens and connection strings with access attempts on IPC$, NETLOGON and SYSVOL; an attempt to write the sh.aspx web shell into an Office Web Apps root; retrieval of GodPotato and PrintSpoofer and Redis probes with credentials (partly blocked, including GodPotato). ARTEX gives itself away by writing its name and an intent number into commands. Microsoft considers it highly likely that agentic frameworks will also be used against CVE-2026-105519; the attacks are not attributed to any group.",
    "key_findings": [
      "ARTEX and other unidentified agentic offensive frameworks were directly observed in many attacks on CVE-2026-142748; Microsoft expects them to be used against CVE-2026-105519 as well.",
      "On one server an execution probe (echo artex-7421) ran about one second after the injected code was compiled, and agents then spent 21 minutes exploring what the application context could reach.",
      "Agent objectives across the four analysed servers were machine keys, database password hashes, HashiCorp Vault tokens and connection strings, SYSVOL/NETLOGON access, an sh.aspx web shell and privilege escalation via GodPotato and PrintSpoofer.",
      "The second flaw, CVE-2026-105519 in IIS (out-of-band update on 10 December), enables authorization bypass and in some configurations RCE or machine-key extraction, leaving no artifacts on disk.",
      "Patching does not revoke access gained with stolen machine keys: if compromise is suspected the keys must be replaced on every farm node with a single shared pair.",
      "The updates only take effect after a full server reboot; restarting IIS or recycling application pools is not enough."
    ],
    "stats": [
      {
        "value": "~1 s",
        "label": "from code compilation to the first ARTEX command"
      },
      {
        "value": "21 min",
        "label": "ARTEX agents explored a single server"
      },
      {
        "value": "4",
        "label": "ARTEX servers in the technical analysis"
      },
      {
        "value": "2",
        "label": "exploited vulnerabilities (.NET Framework and IIS)"
      }
    ],
    "recommendations": [
      "Install the 8 December .NET Framework update (CVE-2026-142748) and the 10 December out-of-band IIS update (CVE-2026-105519), then fully reboot the server and verify deployment.",
      "Check unpatched internet-facing servers for web shells, suspicious w3wp.exe child processes (vbc.exe, App_Web_*.dll loads) and signs of machine-key exposure; if compromise is suspected, replace the keys with one shared pair on all nodes and rotate other application secrets.",
      "If patching is not yet possible, restrict server access by IP, apply the Azure WAF rules and disable UseLegacyPathHandling and urlLinePragmas; this does not replace the updates.",
      "Keep AMSI enabled on Exchange and SharePoint, run EDR in block mode and remove antivirus exclusions for the ASP.NET temporary compilation directory."
    ],
    "why_it_matters": "This is the first detailed vendor analysis of an agentic offensive framework observed in mass exploitation of a fresh RCE: only seconds pass between break-in and the hunt for keys and credentials, so patching alone is not enough and machine keys and secrets must be rotated on every server exposed before the update.",
    "source_note": "Summary of the original Microsoft Security Blog post (Microsoft Threat Intelligence, 11 December 2026). Context on the scale of the wave (Huntress, Bitdefender, Sophos and eSentire data) comes from The Hacker News and is not included in the report figures. Microsoft does not say whether the secret searches succeeded and names no threat actors; CVSS scores are not given in the post."
  }
});
