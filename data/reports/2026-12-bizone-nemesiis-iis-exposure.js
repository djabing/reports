RDB.add({
  "id": "2026-12-bizone-nemesiis-iis-exposure",
  "vendor": "bizone",
  "title": "80 тысяч хостов в России могут быть уязвимы для атак через Microsoft IIS",
  "title_ru": "BI.ZONE: более 10 тыс. попыток эксплуатации NemesIIS (CVE-2026-142748), признаки атак у 15% клиентов SOC, около 80 тыс. уязвимых хостов в России",
  "url": "https://bi.zone/news/80-tysyach-khostov-v-rossii-mogut-byt-uyazvimy-dlya-atak-cherez-microsoft-iis/",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "vulnerabilities",
  "lang": "ru",
  "importance": 2,
  "tier": "case",
  "tags": [
    "уязвимости",
    "эксплуатация уязвимостей",
    "веб-серверы",
    "IIS"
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
    "T1505.003"
  ],
  "tldr": "BI.ZONE WAF зафиксировал более 10 тысяч попыток эксплуатации критической уязвимости NemesIIS (CVE-2026-142748, CVSS 9,8) в ASP.NET на .NET Framework, а BI.ZONE SOC нашёл признаки такой активности более чем у 15% клиентов. В России потенциально уязвимы около 80 тысяч хостов с Microsoft IIS.",
  "summary": "NemesIIS затрагивает веб-серверы Microsoft IIS, использующие классический ASP.NET на .NET Framework 3.5, 4.6.2, 4.7–4.8.1 под Windows Server 2016–2025 (по данным Searchlight Cyber, возможно и 2012); ASP.NET Core не затронут. Эксплуатация не требует предварительного доступа и может привести к краже данных, изменению сайтов, нарушению работы сервисов и полной компрометации сервера, который затем становится плацдармом для проникновения во внутреннюю сеть. По оценке BI.ZONE, в России потенциально подвержены уязвимости около 80 тысяч хостов. Компания рекомендует оперативно устанавливать обновления Windows и .NET Framework, а при невозможности — ограничить доступ к уязвимым серверам из интернета; для клиентов WAF выпущены блокирующие правила.",
  "key_findings": [
    "Более 10 тысяч попыток эксплуатации NemesIIS зафиксировано BI.ZONE WAF.",
    "Признаки эксплуатации обнаружены в инфраструктуре более 15% клиентов BI.ZONE SOC.",
    "Около 80 тысяч хостов в России потенциально уязвимы; под угрозой классический ASP.NET на .NET Framework, ASP.NET Core не затронут.",
    "Компрометация даже сервера, на котором размещён только сайт, может стать точкой входа во внутреннюю сеть."
  ],
  "stats": [
    {
      "value": ">10 тыс.",
      "label": "попыток эксплуатации NemesIIS (BI.ZONE WAF)"
    },
    {
      "value": ">15%",
      "label": "клиентов BI.ZONE SOC с признаками эксплуатации"
    },
    {
      "value": "~80 тыс.",
      "label": "потенциально уязвимых хостов в России"
    }
  ],
  "recommendations": [
    "Своевременно устанавливать обновления безопасности Windows и .NET Framework.",
    "Если обновление невозможно, ограничить доступ к уязвимым веб-серверам IIS из интернета.",
    "Инвентаризировать доступные из интернета приложения на ASP.NET и приоритизировать их исправление."
  ],
  "why_it_matters": "Телеметрия BI.ZONE дополняет данные F6 о первых атаках через NemesIIS и показывает масштаб: массовая эксплуатация уже идёт, а число уязвимых серверов в России исчисляется десятками тысяч.",
  "source_note": "Новость BI.ZONE от 10.12.2026 на сайте компании с данными BI.ZONE WAF, SOC и EASM; оценка числа уязвимых хостов — данные BI.ZONE. О тех же атаках сообщала F6 (отдельный отчёт на портале).",
  "en": {
    "title": "80,000 hosts in Russia may be vulnerable to attacks via Microsoft IIS",
    "tldr": "BI.ZONE WAF recorded more than 10,000 attempts to exploit the critical NemesIIS vulnerability (CVE-2026-142748, CVSS 9.8) in ASP.NET on .NET Framework, and BI.ZONE SOC found signs of such activity at more than 15% of its clients. About 80,000 hosts running Microsoft IIS in Russia are potentially vulnerable.",
    "summary": "NemesIIS affects Microsoft IIS web servers running classic ASP.NET on .NET Framework 3.5, 4.6.2 and 4.7-4.8.1 on Windows Server 2016-2025 (and possibly 2012, according to Searchlight Cyber); ASP.NET Core is not affected. Exploitation requires no prior access and can lead to data theft, website defacement, service disruption and full server compromise, after which the server becomes a foothold into the internal network. BI.ZONE estimates that about 80,000 hosts in Russia are potentially exposed. The company recommends promptly installing Windows and .NET Framework updates and, if that is not possible, restricting internet access to vulnerable servers; blocking rules have been released for WAF customers.",
    "key_findings": [
      "BI.ZONE WAF recorded more than 10,000 NemesIIS exploitation attempts.",
      "Signs of exploitation were found in the infrastructure of more than 15% of BI.ZONE SOC clients.",
      "About 80,000 hosts in Russia are potentially vulnerable; classic ASP.NET on .NET Framework is affected, ASP.NET Core is not.",
      "Compromising even a server that only hosts a website can become an entry point into the internal network."
    ],
    "stats": [
      {
        "value": ">10K",
        "label": "NemesIIS exploitation attempts (BI.ZONE WAF)"
      },
      {
        "value": ">15%",
        "label": "of BI.ZONE SOC clients with signs of exploitation"
      },
      {
        "value": "~80K",
        "label": "potentially vulnerable hosts in Russia"
      }
    ],
    "recommendations": [
      "Install Windows and .NET Framework security updates promptly.",
      "If patching is not possible, restrict internet access to vulnerable IIS web servers.",
      "Inventory internet-facing ASP.NET applications and prioritise their remediation."
    ],
    "why_it_matters": "BI.ZONE telemetry complements F6's report of the first NemesIIS attacks and shows the scale: mass exploitation is under way and vulnerable servers in Russia number in the tens of thousands.",
    "source_note": "BI.ZONE news item of 10 Dec 2026 on the company website with BI.ZONE WAF, SOC and EASM data; the vulnerable host estimate is BI.ZONE's. F6 reported on the same attacks (separate report on the portal)."
  }
});
