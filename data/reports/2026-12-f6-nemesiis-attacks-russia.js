RDB.add({
  "id": "2026-12-f6-nemesiis-attacks-russia",
  "vendor": "f6",
  "title": "F6 зафиксировал эксплуатацию критической уязвимости NemesIIS в Microsoft IIS и ASP.NET в атаках на российские компании",
  "title_ru": "F6: уязвимость NemesIIS в IIS и ASP.NET уже эксплуатируют в атаках на российские компании — код выполнен на сервере через несколько часов после публикации цепочки",
  "url": "https://www.cnews.ru/news/line/2026-12-10_f6_zafiksiroval_ekspluatatsiyu",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-10",
  "type": "vulnerabilities",
  "lang": "ru",
  "importance": 2,
  "tier": "case",
  "tags": [
    "RCE",
    "веб-серверы",
    "PoC-эксплойты",
    "сканирование",
    "управление уязвимостями"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2026-142748"
  ],
  "ttps": [
    "T1190",
    "T1595.002",
    "T1059.003",
    "T1033"
  ],
  "tldr": "Центр кибербезопасности F6 обнаружил атаки на серверы двух российских компаний через CVE-2026-142748 (NemesIIS, CVSS 9,8) в ASP.NET на .NET Framework. Через несколько часов после публикации полной цепочки эксплуатации 9 декабря сканер выполнил whoami на одном из серверов IIS; F6 MXDR поднял алерт через 18 секунд.",
  "summary": "Microsoft выпустила исправление 8 декабря, утром 9 декабря исследователи Searchlight Cyber опубликовали полную цепочку, и уже с 11:36 по московскому времени на внешние ресурсы одной из компаний пошли пробные запросы по образцу публичного PoC: их нагрузка лишь добавляет заголовок X-Marker, по которому сканер находит уязвимые серверы. С 13:45 сканер вернулся с командой и за 20 минут прошёл три сервера; в 13:59 на одном из них сработала вся цепочка — w3wp.exe скомпилировал служебную страницу default.aspx из каталога WinSxS с внедрённым кодом VB.NET, запустил whoami с правами доменной учётной записи пула приложений и вернул результат. Вторую компанию нашли поиском по телеметрии: другой инструмент атаковал её сервер в 13:23, нагрузка только возвращала имя учётной записи пула. Служебная страница есть в любой Windows с .NET Framework 4.x, поэтому под угрозой каждый необновлённый IIS с ASP.NET, включая Exchange, WSUS и RD Web. F6 опубликовала IP-адреса эксплойта и сканеров, User-Agent и признаки в журналах, а также отметила, что накопительное обновление Windows уязвимость не закрывает, а для Windows Server 2012/2012 R2 исправления нет.",
  "key_findings": [
    "Первые пробные запросы к российской компании пришли через несколько часов после публикации полной цепочки эксплуатации 9 декабря.",
    "Сканер за 20 минут прошёл три сервера компании и на одном выполнил команду с правами доменной учётной записи пула приложений.",
    "Вторая атакованная компания найдена по телеметрии: другой инструмент без запуска процессов, следы — только компиляция страницы и запись в журнале IIS.",
    "Накопительное обновление Windows уязвимость не закрывает — нужно отдельное обновление .NET Framework; для Windows Server 2012/2012 R2 исправления нет.",
    "У одной из компаний IIS стоял за прокси, и в журналах был только адрес прокси — без X-Forwarded-For расследование затруднено."
  ],
  "stats": [
    {
      "value": "2",
      "label": "российские компании, атакованные через NemesIIS (по данным F6 на 10.12)"
    },
    {
      "value": "20 мин",
      "label": "на проверку сканером трёх серверов одной компании"
    },
    {
      "value": "18 с",
      "label": "от запуска команды до алерта F6 MXDR"
    },
    {
      "value": "9,8",
      "label": "CVSS уязвимости CVE-2026-142748"
    }
  ],
  "recommendations": [
    "Установить обновление .NET Framework от 8 декабря 2026 года и перезагрузить сервер; серверы на Windows Server 2012/2012 R2 убрать из интернета.",
    "Если обновить нельзя — отключить устаревшую обработку путей в web.config или поднять targetFramework до 4.6.2+ после теста, блокировать признаки атаки на прокси или WAF.",
    "Искать в журналах IIS пути /.../.../Windows/WinSxS/…/default.aspx и Unicode-кавычки, а на сервере — запуск vbc.exe из w3wp.exe и новые App_Web_default.aspx.*.dll.",
    "Запускать пулы приложений под ApplicationPoolIdentity или учётной записью с минимальными правами и записывать X-Forwarded-For."
  ],
  "why_it_matters": "Подтверждение, что NemesIIS уже эксплуатируют против российских организаций в день публикации эксплойта: для компаний с IIS и ASP.NET на периметре окно на обновление измеряется часами.",
  "source_note": "Выжимка по публикации CNews от 10.12.2026 со ссылкой на представителей F6; отдельной публикации на сайте F6 на момент сбора не найдено. Индикаторы (IP-адреса, User-Agent) в выжимку не включены — см. первоисточник. Техники MITRE ATT&CK сопоставлены редакцией портала по описанию.",
  "en": {
    "title": "F6 detects exploitation of the critical NemesIIS vulnerability in Microsoft IIS and ASP.NET in attacks on Russian companies",
    "tldr": "F6's cybersecurity centre detected attacks on servers of two Russian companies via CVE-2026-142748 (NemesIIS, CVSS 9.8) in ASP.NET on .NET Framework. Within hours of the full exploit chain being published on 9 December, a scanner ran whoami on one IIS server; F6 MXDR raised an alert in 18 seconds.",
    "summary": "Microsoft released a fix on 8 December, Searchlight Cyber researchers published the full chain on the morning of 9 December, and from 11:36 Moscow time probe requests modelled on the public PoC hit one company's external resources; their payload only adds an X-Marker header that lets the scanner find vulnerable servers. From 13:45 the scanner returned with a command and covered three servers in 20 minutes; at 13:59 the full chain worked on one of them: w3wp.exe compiled the default.aspx service page from the WinSxS directory together with injected VB.NET code, ran whoami under the application pool's domain account and returned the result. A second company was found through telemetry search: a different tool hit its server at 13:23 with a payload that only returned the pool account name. The service page exists on any Windows with .NET Framework 4.x, so every unpatched IIS with ASP.NET is at risk, including Exchange, WSUS and RD Web. F6 published exploit and scanner IP addresses, the User-Agent and log indicators, and noted that the Windows cumulative update does not fix the flaw and that there is no fix for Windows Server 2012/2012 R2.",
    "key_findings": [
      "The first probe requests against a Russian company arrived within hours of the full exploit chain being published on 9 December.",
      "The scanner covered three of the company's servers in 20 minutes and executed a command on one under the application pool's domain account.",
      "The second victim was found via telemetry: a different tool that spawns no processes, leaving only page compilation and an IIS log entry.",
      "The Windows cumulative update does not fix the flaw; a separate .NET Framework update is required, and there is no fix for Windows Server 2012/2012 R2.",
      "At one company IIS sat behind a proxy and the logs held only the proxy address; without X-Forwarded-For, investigation is harder."
    ],
    "stats": [
      {
        "value": "2",
        "label": "Russian companies attacked via NemesIIS (F6 data as of 10 Dec)"
      },
      {
        "value": "20 min",
        "label": "for the scanner to cover three of one company's servers"
      },
      {
        "value": "18 s",
        "label": "from command execution to an F6 MXDR alert"
      },
      {
        "value": "9.8",
        "label": "CVSS score of CVE-2026-142748"
      }
    ],
    "recommendations": [
      "Install the 8 December 2026 .NET Framework update and reboot; take Windows Server 2012/2012 R2 servers off the internet.",
      "If patching is not possible, disable legacy path handling in web.config or raise targetFramework to 4.6.2+ after testing, and block attack indicators at the proxy or WAF.",
      "Search IIS logs for /.../.../Windows/WinSxS/.../default.aspx paths and Unicode quotation marks, and servers for vbc.exe launched by w3wp.exe and new App_Web_default.aspx.*.dll files.",
      "Run application pools under ApplicationPoolIdentity or a least-privilege account and log X-Forwarded-For."
    ],
    "why_it_matters": "It confirms NemesIIS is already being exploited against Russian organisations on the day the exploit was published: for companies with IIS and ASP.NET on the perimeter, the patching window is measured in hours.",
    "source_note": "Summary based on a CNews article of 10 December 2026 citing F6 representatives; no separate publication on the F6 website was found at the time of collection. Indicators (IP addresses, User-Agent) are omitted here; see the source. MITRE ATT&CK techniques were mapped by the portal from the description."
  }
});
