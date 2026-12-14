RDB.add({
  "id": "2026-12-google-plume-castle-flashhill-coldstart",
  "vendor": "google",
  "title": "From Edge Appliances to Fileless Windows Residency: PLUME CASTLE Deploys FLASHHILL Bootkit and COLDSTART Memory-Only Framework",
  "title_ru": "GTIG и Mandiant: Plume Castle (UNC6851) — 0-day в SharePoint за два месяца до патча, буткит FLASHHILL на NetScaler и бесфайловый фреймворк COLDSTART",
  "url": "https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "apt",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "уязвимости нулевого дня",
    "буткит",
    "пограничные устройства",
    "бесфайловое ВПО",
    "кража machine keys"
  ],
  "sectors": [
    "Телеком",
    "Аэрокосмическая отрасль"
  ],
  "regions": [
    "Северная Америка",
    "Европа"
  ],
  "actors": [
    "PLUME CASTLE",
    "UNC6851",
    "Storm-2562"
  ],
  "malware": [
    "FLASHHILL",
    "SMOKEHILL",
    "WINDHILL",
    "PEATWIRE",
    "FLOATWIRE",
    "PHASEWIRE",
    "COLDSTART",
    "REGEORG.NEO"
  ],
  "cves": [
    "CVE-2026-56164"
  ],
  "ttps": [
    "T1190",
    "T1542.003",
    "T1505.003",
    "T1505.004",
    "T1556",
    "T1552.001",
    "T1003.001",
    "T1021.006",
    "T1021.002",
    "T1649",
    "T1562.001",
    "T1070",
    "T1070.006",
    "T1074.001",
    "T1090",
    "T1584.008"
  ],
  "tldr": "GTIG и Mandiant с июля 2025 по июль 2026 года расследовали многомесячные вторжения Plume Castle (ранее UNC6851) — предположительно связанного с КНР кластера кибершпионажа, атаковавшего телеком, аэрокосмические и другие организации Северной Америки и Европы. Группа в мае 2026 года эксплуатировала как 0-day уязвимость обхода аутентификации SharePoint CVE-2026-56164 (патч вышел в июле), а на Citrix NetScaler ставила буткит FLASHHILL, переживающий перезагрузки и обновления прошивки.",
  "summary": "Plume Castle использовала два пути проникновения. Первый — внешние серверы SharePoint: сначала код исполнялся прямо в памяти w3wp.exe через предполагаемую уязвимость, а после майских обновлений с allowlist типов C# группа вернулась с 0-day CVE-2026-56164 (addgallery.aspx + ToolPane.aspx) и снова загрузила COLDSTART в память. Второй — пограничные NetScaler, взломанные через неустановленную уязвимость: буткит FLASHHILL подменяет /flash/boot/loader, на этапе загрузки патчит в RAM стартовые скрипты и httpd.conf, разворачивает PHP-веб-шелл, SUID-оболочку и SMOKEHILL — троянизированный tar, который сохраняет и восстанавливает буткит при обновлении прошивки. Apache-модуль WINDHILL даёт выполнение команд и прокси с подавлением журналов, а скрытые политики Content Switching и аутентификации в ns.conf по секретным заголовкам пропускали трафик мимо входа и MFA к внутренним серверам StoreFront. Оба пути сходились на краже ключей ASP.NET (PEATWIRE, FLOATWIRE), подделке VIEWSTATE и бесфайловом COLDSTART — фреймворке из 9 базовых модулей и 30 плагинов. Через него группа двигалась по WinRM и SMB через jump-хосты, SCCM, Exchange и контроллеры домена, читала память LSASS из w3wp.exe и wsmprovhost.exe, повышала привилегии через учётки SCCM и злоупотребление ADCS PKINIT, выгружала интеллектуальную собственность в архивах под видом .log и чистила журналы IIS, патчила AMSI/ETW и стирала PE-заголовки в памяти. Для маскировки источника использовалась сеть взломанных VoIP/PBX, NAS и роутеров; при подозрении на обнаружение группа замолкала на недели. Активность пересекается с кластером Microsoft Storm-2562.",
  "key_findings": [
    "Mandiant выявила эксплуатацию CVE-2026-56164 в SharePoint как 0-day в мае 2026 года — примерно за два месяца до июльского патча Microsoft; группа использовала её, чтобы вернуться на уже обновлённые серверы.",
    "FLASHHILL работает на уровне загрузчика FreeBSD в NetScaler и вместе с SMOKEHILL переживает перезагрузки, сброс конфигурации, патчи и обновления прошивки; вне EDR-видимости.",
    "Скрытые политики в ns.conf по заголовкам Sec-Fetch-VpnAuth и Sec-Fetch-Vpnmfa обходили вход и MFA и реплицировались на резервные устройства HA.",
    "COLDSTART — один из самых обширных модульных фреймворков в расследованиях Mandiant 2026 года: 9 базовых модулей и 30 плагинов, работающих только в памяти IIS и WinRM.",
    "После детекта PEATWIRE группа прекратила активность на три недели и вернулась с 0-day; GTIG со средней уверенностью считает, что у неё есть ресурсы на поиск уязвимостей или стабильный внешний канал эксплойтов.",
    "Обычные патчи, перезагрузка или сброс конфигурации не выдворяют атакующего: нужны пересборка NetScaler, двойная ротация machine keys и ротация всех секретов."
  ],
  "stats": [
    {
      "value": "~2 мес.",
      "label": "эксплуатации 0-day SharePoint до патча"
    },
    {
      "value": "9 + 30",
      "label": "базовых модулей и плагинов COLDSTART"
    },
    {
      "value": "3 нед.",
      "label": "пауза после обнаружения перед возвращением"
    },
    {
      "value": "88",
      "label": "модулей с затёртыми PE-заголовками в памяти WinRM"
    }
  ],
  "recommendations": [
    "Обновить SharePoint (Subscription Edition 16.0.19725.20434+, 2019 — 16.0.10417.20175+, 2016 — 16.0.5561.1001+) на всех узлах, отключить анонимный доступ к внешним веб-приложениям и /_layouts/15/, отключить UseLegacyTypeHandling.",
    "Проверить Global.asax и Temporary ASP.NET Files на посторонние сборки, при подозрении на PEATWIRE/FLOATWIRE дважды сменить machine keys на всех узлах; включить расширенное журналирование IIS с пользовательскими заголовками и AMSI с полным сканированием тела запроса.",
    "Проверить ns.conf, его резервные копии и логи HA-синхронизации на политики с заголовками Sec-Fetch-VpnAuth/Sec-Fetch-Vpnmfa, запустить обновлённый IoC-сканер NetScaler; скомпрометированные устройства пересобирать (VPX — заново, SDX — заводской сброс, MPX — через поддержку) и ротировать nsroot, KEK, сертификаты и учётки LDAP/RADIUS/AD.",
    "Запретить w3wp.exe исходящие SMB, WinRM и RPC к внутренней инфраструктуре и снимать полные дампы памяти w3wp.exe и wsmprovhost.exe до перезапуска хостов."
  ],
  "why_it_matters": "Отчёт показывает, что на фоне шумных массовых атак продолжаются тихие шпионские операции с 0-day и закреплением ниже уровня EDR на пограничных устройствах: стандартный цикл «патч и перезагрузка» здесь не очищает инфраструктуру.",
  "source_note": "Выжимка по оригинальной публикации Google Cloud Threat Intelligence блога (GTIG и Mandiant, 10.12.2026). Оценка CVSS 5.3 для CVE-2026-56164 и комментарий Citrix об обновлении IoC-сканера — по The Hacker News. Конкретная уязвимость NetScaler, использованная для первичного доступа, в отчёте не установлена; атрибуция КНР обозначена авторами как предположительная.",
  "en": {
    "title": "From Edge Appliances to Fileless Windows Residency: PLUME CASTLE Deploys FLASHHILL Bootkit and COLDSTART Memory-Only Framework",
    "tldr": "Between July 2025 and July 2026, GTIG and Mandiant investigated months-long intrusions by Plume Castle (formerly UNC6851), a suspected PRC-nexus cyber espionage cluster that targeted telecommunications, aerospace and other organisations in North America and Europe. In May 2026 the group exploited SharePoint authentication bypass CVE-2026-56164 as a zero-day (patched in July), and on Citrix NetScaler it installed the FLASHHILL bootkit, which survives reboots and firmware upgrades.",
    "summary": "Plume Castle used two intrusion paths. The first was external SharePoint servers: code initially ran directly in w3wp.exe memory via a suspected vulnerability, and after Microsoft's May updates added C# type allowlisting the group returned with the zero-day CVE-2026-56164 (addgallery.aspx plus ToolPane.aspx) and reloaded COLDSTART into memory. The second was perimeter NetScaler appliances compromised through an unconfirmed vulnerability: the FLASHHILL bootkit replaces /flash/boot/loader, patches startup scripts and httpd.conf in RAM at boot, and deploys a PHP web shell, a SUID shell and SMOKEHILL, a trojanised tar that backs up and restores the bootkit during firmware upgrades. The WINDHILL Apache module provides command execution and proxying while suppressing logs, and hidden Content Switching and authentication policies in ns.conf let requests with secret headers bypass login and MFA to internal StoreFront servers. Both paths converged on ASP.NET key theft (PEATWIRE, FLOATWIRE), VIEWSTATE forging and the fileless COLDSTART framework with 9 core modules and 30 plugins. With it the group moved over WinRM and SMB through jump hosts, SCCM, Exchange and domain controllers, read LSASS memory from w3wp.exe and wsmprovhost.exe, escalated via SCCM accounts and ADCS PKINIT abuse, exfiltrated intellectual property in archives disguised as .log files, and edited IIS logs, patched AMSI/ETW and wiped PE headers in memory. A network of compromised VoIP/PBX, NAS and routers masked its source, and when detection was suspected the group went quiet for weeks. The activity overlaps with Microsoft's Storm-2562 cluster.",
    "key_findings": [
      "Mandiant identified exploitation of SharePoint CVE-2026-56164 as a zero-day in May 2026, about two months before Microsoft's July patch; the group used it to return to already patched servers.",
      "FLASHHILL runs at the FreeBSD bootloader level on NetScaler and, together with SMOKEHILL, survives reboots, configuration resets, patches and firmware upgrades, outside EDR visibility.",
      "Hidden ns.conf policies keyed on the Sec-Fetch-VpnAuth and Sec-Fetch-Vpnmfa headers bypassed login and MFA and replicated to HA peer appliances.",
      "COLDSTART is one of the most expansive modular frameworks in Mandiant's 2026 investigations: 9 core modules and 30 plugins running only in IIS and WinRM memory.",
      "After PEATWIRE was detected the group stopped for three weeks and came back with a zero-day; GTIG assesses with moderate confidence that it has vulnerability research resources or a steady external exploit supply.",
      "Standard patching, rebooting or configuration resets will not evict the actor: NetScaler rebuilds, double machine-key rotation and rotation of all secrets are required."
    ],
    "stats": [
      {
        "value": "~2 months",
        "label": "of SharePoint zero-day exploitation before the patch"
      },
      {
        "value": "9 + 30",
        "label": "COLDSTART core modules and plugins"
      },
      {
        "value": "3 weeks",
        "label": "pause after detection before returning"
      },
      {
        "value": "88",
        "label": "modules with wiped PE headers in WinRM memory"
      }
    ],
    "recommendations": [
      "Update SharePoint (Subscription Edition 16.0.19725.20434+, 2019 16.0.10417.20175+, 2016 16.0.5561.1001+) on all nodes, disable anonymous access to external web applications and /_layouts/15/, and disable UseLegacyTypeHandling.",
      "Audit Global.asax and Temporary ASP.NET Files for rogue assemblies and, if PEATWIRE/FLOATWIRE is suspected, rotate machine keys twice on all nodes; enable IIS Enhanced Logging for custom headers and AMSI with full request body scanning.",
      "Review ns.conf, its backups and HA sync logs for policies matching Sec-Fetch-VpnAuth/Sec-Fetch-Vpnmfa, run the updated NetScaler IoC scanner, rebuild compromised appliances (VPX redeploy, SDX factory reset, MPX via support) and rotate nsroot, KEK, certificates and LDAP/RADIUS/AD credentials.",
      "Block w3wp.exe from outbound SMB, WinRM and RPC to internal infrastructure and capture full memory dumps of w3wp.exe and wsmprovhost.exe before restarting hosts."
    ],
    "why_it_matters": "The report shows that behind noisy mass attacks quiet espionage operations continue, using zero-days and persistence below EDR on edge devices, where the usual patch-and-reboot cycle does not clean the environment.",
    "source_note": "Summary of the original Google Cloud Threat Intelligence blog post (GTIG and Mandiant, 10 December 2026). The CVSS 5.3 score for CVE-2026-56164 and Citrix's comment on the updated IoC scanner come from The Hacker News. The specific NetScaler vulnerability used for initial access was not established; the authors describe the PRC attribution as suspected."
  }
});
