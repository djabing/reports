RDB.add({
  "id": "2026-11-kaspersky-soc-files-storm-2603-sharepoint",
  "vendor": "kaspersky-securelist",
  "title": "The SOC Files 5: Ghost in the pipeline, or a fileless SharePoint breach by Storm-2603",
  "title_ru": "The SOC Files 5: призрак в конвейере, или бесфайловый взлом SharePoint группой Storm-2603",
  "url": "https://securelist.com/storm-2603-fileless-toolshell-attack/121467/",
  "pdf_url": "",
  "published": "2026-11-05",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "SharePoint",
    "бесфайловое ВПО",
    "веб-шелл",
    "шифровальщики",
    "легитимные инструменты",
    "EDR killer",
    "эксплуатация уязвимостей"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [
    "Storm-2603"
  ],
  "malware": [
    "Warlock",
    "Velociraptor",
    "suo5",
    "EfsPotato (EfsrTiny)"
  ],
  "cves": [
    "CVE-2025-53770",
    "CVE-2025-53771",
    "CVE-2025-6264"
  ],
  "ttps": [
    "T1190",
    "T1505.003",
    "T1620",
    "T1134.001",
    "T1136.001",
    "T1219",
    "T1572",
    "T1090",
    "T1562.001",
    "T1068",
    "T1486"
  ],
  "tldr": "Kaspersky SOC разобрал бесфайловое вторжение Storm-2603 через уязвимости ToolShell в локальном SharePoint: веб-шелл жил только в памяти w3wp.exe, затем злоумышленники развернули Velociraptor, несколько туннелей, EDR-киллер на уязвимом драйвере и попытались запустить шифровальщик Warlock.",
  "summary": "Ретроспективный разбор инцидента: 20 декабря SharePoint-сервер был просканирован на CVE-2025-53770 (вероятно, публичным сканером), через 12 минут — повторный контакт с IP bulletproof-хостинга, затем три дня тишины. 24 декабря специально сформированный запрос загрузил в процесс IIS w3wp.exe веб-шелл, работающий только в памяти: он регистрировал собственный VirtualPathProvider, активировался по определённому User-Agent, поддерживал бинарный C2-протокол, TCP-туннелирование, перечисление пользователей и процессов, установку MSI и создание администратора через SAM RPC. Права SYSTEM получены техникой на базе EfsPotato (EfsrTiny) за счёт SeImpersonatePrivilege. Через msiexec установлен Velociraptor 0.73.4.0 (уязвимая версия, CVE-2025-6264) с Supabase, затем — Zoho Assist, туннель VS Code CLI, Cloudflare Tunnel и обратный прокси для резервных каналов доступа. Защиту пытались отключить через уязвимый драйвер rsndispot.sys и DLL-«убийцу» AV из арсенала Warlock; запуск шифровальщика Warlock заблокировал проактивный модуль Kaspersky Endpoint Security. Инцидент обнаружен 26 декабря; атрибуция Storm-2603 — средней уверенности.",
  "key_findings": [
    "Веб-шелл ToolShell работал полностью в памяти w3wp.exe и исчезал только при перезапуске пула приложений или IIS — файловые индикаторы бесполезны.",
    "Между разведкой и эксплуатацией прошло три дня: низкосигнальные события сканирования стоит коррелировать с последующей привилегированной активностью.",
    "Злоумышленники развернули сразу несколько легитимных каналов удалённого доступа (Velociraptor, Zoho Assist, VS Code CLI, Cloudflare Tunnel), чтобы пережить частичную зачистку.",
    "Для отключения EDR использовался уязвимый драйвер rsndispot.sys (BYOVD), но шифрование Warlock остановило поведенческое детектирование.",
    "Авторы опубликовали инструмент CLRDeserializationExploitFinder и признаки для охоты по событиям ETW IIS-Configuration."
  ],
  "stats": [
    {
      "value": "3 дня",
      "label": "между разведкой и эксплуатацией"
    },
    {
      "value": "~25",
      "label": "индикаторов компрометации в отчёте"
    },
    {
      "value": "4+",
      "label": "независимых канала удалённого доступа"
    }
  ],
  "recommendations": [
    "Считать подтверждённую эксплуатацию SharePoint полной компрометацией: изолировать хост, сменить учётные данные и MachineKey.",
    "Мониторить аномалии w3wp.exe, RPC-принуждение, кражу токенов и появление новых средств удалённого управления и DFIR-инструментов.",
    "Сохранять дампы памяти и телеметрию IIS; инвентаризировать легитимные VirtualPathProvider и искать артефакты десериализации.",
    "Расследовать по TTP, а не только по IOC, и связывать сканирование периметра с последующими действиями."
  ],
  "why_it_matters": "Кейс показывает, как давно известные уязвимости SharePoint продолжают давать вымогателям бесфайловый плацдарм, а злоупотребление легитимными DFIR- и RMM-инструментами делает классическое IOC-детектирование недостаточным.",
  "source_note": "Выжимка по статье Securelist (Kaspersky SOC, серия The SOC Files) от 05.11.2026; сопоставление части техник с MITRE ATT&CK выполнено по описанию поведения. Сектор и регион жертвы не раскрываются.",
  "en": {
    "tldr": "Kaspersky SOC analysed a fileless intrusion by Storm-2603 via the ToolShell vulnerabilities in on-premises SharePoint: the web shell lived only in w3wp.exe memory, after which the attackers deployed Velociraptor, several tunnels, an EDR killer using a vulnerable driver, and tried to launch Warlock ransomware.",
    "summary": "A retrospective incident analysis: on 20 December a SharePoint server was probed for CVE-2025-53770 (probably by a public scanner), followed 12 minutes later by contact from a bulletproof hosting IP and then three days of silence. On 24 December a crafted request loaded a memory-only web shell into the IIS w3wp.exe process: it registered its own VirtualPathProvider, activated on a specific User-Agent and supported a binary C2 protocol, TCP tunnelling, user and process enumeration, MSI installation and admin account creation via SAM RPC. SYSTEM privileges were obtained with an EfsPotato-derived technique (EfsrTiny) abusing SeImpersonatePrivilege. msiexec installed Velociraptor 0.73.4.0 (a vulnerable version, CVE-2025-6264) from Supabase, followed by Zoho Assist, a VS Code CLI tunnel, Cloudflare Tunnel and a reverse proxy as backup access channels. Defences were targeted with the vulnerable rsndispot.sys driver and a Warlock AV-killer DLL; the Warlock ransomware launch was blocked by Kaspersky Endpoint Security's proactive defence. The incident was discovered on 26 December; attribution to Storm-2603 is of moderate confidence.",
    "key_findings": [
      "The ToolShell web shell ran entirely in w3wp.exe memory and disappeared only when the application pool or IIS restarted, so file-based indicators are useless.",
      "Three days passed between reconnaissance and exploitation: low-signal scanning events should be correlated with later privileged activity.",
      "The attackers deployed several legitimate remote access channels at once (Velociraptor, Zoho Assist, VS Code CLI, Cloudflare Tunnel) to survive partial cleanup.",
      "A vulnerable driver, rsndispot.sys (BYOVD), was used to disable EDR, but behavioural detection stopped the Warlock encryption.",
      "The authors published the CLRDeserializationExploitFinder tool and hunting signals based on ETW IIS-Configuration events."
    ],
    "stats": [
      {
        "value": "3 days",
        "label": "between reconnaissance and exploitation"
      },
      {
        "value": "~25",
        "label": "indicators of compromise in the report"
      },
      {
        "value": "4+",
        "label": "independent remote access channels"
      }
    ],
    "recommendations": [
      "Treat confirmed SharePoint exploitation as a full compromise: isolate the host and rotate credentials and MachineKeys.",
      "Monitor for w3wp.exe anomalies, RPC coercion, token theft and newly appearing remote management and DFIR tools.",
      "Preserve memory dumps and IIS telemetry; inventory legitimate VirtualPathProviders and hunt for deserialization artefacts.",
      "Investigate by TTP rather than IOC alone, and link perimeter scanning to subsequent activity."
    ],
    "why_it_matters": "The case shows how long-known SharePoint vulnerabilities still give ransomware operators a fileless foothold, while abuse of legitimate DFIR and RMM tools makes classic IOC-based detection insufficient.",
    "source_note": "Summary based on the Securelist article (Kaspersky SOC, The SOC Files series) of 5 Nov 2026; part of the MITRE ATT&CK mapping is inferred from the described behaviour. The victim's sector and region are not disclosed."
  }
});
