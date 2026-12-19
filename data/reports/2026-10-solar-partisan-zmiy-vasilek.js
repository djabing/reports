RDB.add({
  "id": "2026-10-solar-partisan-zmiy-vasilek",
  "vendor": "solar",
  "title": "Partisan Zmiy: снова на радаре",
  "title_ru": "Solar 4RAYS: Partisan Zmiy два года скрытно находилась в сети медицинской организации с бэкдором Vasilek и новым загрузчиком-планировщиком",
  "url": "https://rt-solar.ru/solar-4rays/blog/7027/",
  "pdf_url": "",
  "published": "2026-10-02",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "apt",
  "lang": "ru",
  "importance": 2,
  "tier": "case",
  "tags": ["кибершпионаж", "бэкдор", "Telegram как C2", "туннелирование", "доверительные отношения", "DLL hijacking"],
  "sectors": ["Здравоохранение"],
  "regions": ["Россия"],
  "actors": ["Partisan Zmiy"],
  "malware": ["Vasilek", "DNSCat2", "PartisanDNS", "GOST", "3proxy"],
  "cves": [],
  "ttps": ["T1047", "T1569.002", "T1059.003", "T1106", "T1543.003", "T1574.001", "T1548.002", "T1480.001", "T1036.005", "T1070.006", "T1070.004", "T1027.002", "T1140", "T1497.001", "T1021.001", "T1021.002", "T1113", "T1056.001", "T1102.002", "T1071.004", "T1568.002", "T1573.002", "T1090", "T1105", "T1041", "T1199"],
  "tldr": "Solar 4RAYS описала расследование атаки группировки Partisan Zmiy на медицинскую организацию: первые следы относятся к началу 2024 года, около двух лет атакующие оставались в сети без деструктивных действий, используя бэкдор Vasilek 1.5.8 с управлением через Telegram Bot API, DNS-туннели и ранее не описанный загрузчик-планировщик, маскирующийся под VMware Tools и WSUS.",
  "summary": "Partisan Zmiy, по данным Solar 4RAYS, связана с объединением «Киберпартизаны BY» (признано в РФ экстремистским, деятельность запрещена) и известна как деструктивными, так и шпионскими кампаниями. Поводом для расследования в декабре 2025 года стало сканирование домена заказчика из сети дочерней медицинской организации; антивирус срабатывал на Vasilek и GOST, но сработки долго не разбирались. Ранние следы компрометации относятся к началу 2024 года: выполнение команд в стиле Impacket wmiexec с выводом в ADMIN$, боковое перемещение через легитимный RDP и SMB. У атакованной организации были двусторонние доверительные отношения с многочисленными дочерними медучреждениями; злоумышленники получили доступ к чувствительным медицинским данным и контроллерам домена. Закрепление — через службы Windows с правдоподобными именами (события 7045), временную подмену параметров службы AppMgmt и подмену vmtools.dll в каталоге установленного, но не использовавшегося VMware Tools; применялись тайм-стомпинг и ротация инструментов по одному пути. Ранее не описанный загрузчик-планировщик authd.exe запускает нагрузки по cron-подобному расписанию (например, по субботам с 22:00 до 23:00 и с задержкой 8 часов после старта) и поддерживает привязку к хосту по SHA-256 имени. Бэкдор Vasilek 1.5.8 обфусцирован OLLVM, содержит 59 команд (выполнение команд, файлы, скриншоты, кейлоггер, имитация ввода, повышение привилегий через UAC, самоудаление), получает команды из Telegram-группы через Bot API, использует собственный TLS-стек (возможна идентификация по JA3/JA4) и резервный HTTP(S)-канал. Дополнительно — DNSCat2, PartisanDNS с DGA-доменами, прокси-цепочки GOST и 3proxy. Часть C2-доменов повторяет инфраструктуру из отчёта Kaspersky ICS CERT, четыре домена отличаются одним добавленным символом. Авторы отмечают, что блокировка Telegram в России нарушила работу Vasilek, но не устранила угрозу благодаря альтернативным каналам.",
  "key_findings": [
    "Атакующие находились в сети медицинской организации около двух лет (с начала 2024 года) без деструктивных действий, вероятно ради шпионажа и доступа к доверенным дочерним структурам.",
    "Бэкдор Vasilek 1.5.8 содержит 59 команд и управляется через Telegram Bot API; за четыре ревизии функциональность почти не менялась — упор сделан на скрытность.",
    "Ранее не описанный загрузчик-планировщик authd.exe маскируется под VMware Tools и WSUS и запускает нагрузки по расписанию в нерабочее время.",
    "Закрепление через службы Windows, подмену vmtools.dll и временную перезапись параметров службы AppMgmt; использовались тайм-стомпинг и ротация файлов.",
    "Резервные каналы C2 — DNSCat2, PartisanDNS с DGA-доменами и прокси-цепочки GOST/3proxy, поэтому блокировка Telegram не устраняет угрозу.",
    "Атака долго оставалась незамеченной, хотя средства защиты срабатывали на Vasilek и GOST."
  ],
  "stats": [
    { "value": "~2 года", "label": "скрытого присутствия в сети до обнаружения" },
    { "value": "59", "label": "команд в бэкдоре Vasilek 1.5.8" },
    { "value": "19", "label": "DGA-доменов PartisanDNS в индикаторах компрометации" },
    { "value": "9", "label": "C2-доменов (помимо DGA) в индикаторах компрометации" }
  ],
  "recommendations": [
    "Разбирать срабатывания средств защиты, а не только устанавливать их: в этом инциденте сигналы на Vasilek и GOST долго игнорировались.",
    "Проверять подписи файлов в каталогах доверенного ПО (VMware Tools, WSUS) и проводить аудит установленного, но не используемого ПО.",
    "Анализировать создание служб (событие 7045), параметры служб и следы Impacket wmiexec (вывод в ADMIN$, события SMBServer 1015).",
    "Контролировать исходящие соединения серверов к api.telegram.org, DNS-туннели и нестандартные TLS-отпечатки (JA3/JA4); проверять доверительные связи с дочерними организациями."
  ],
  "why_it_matters": "Редкий подробный разбор долговременного шпионского присутствия в российском здравоохранении: показывает, как группировка, известная деструктивными атаками, годами использует доверительные связи и маскировку под легитимное ПО.",
  "source_note": "Выжимка по первоисточнику — блогу Solar 4RAYS (rt-solar.ru, 02.10.2026), авторы — Афина Спика и Токумэй Кагэ. Связь Partisan Zmiy с «Киберпартизанами BY» и страна происхождения (Беларусь) — по оценке Solar 4RAYS. «Киберпартизаны BY» признаны Верховным судом РФ экстремистской организацией (решение от 21.07.2026). Техники ATT&CK уточнены порталом (в статье для подмены DLL и UAC указаны неверные ID). В материале приведены IOC: хеши, 3 IP, 9 доменов и 19 DGA-доменов.",
  "en": {
    "title": "Partisan Zmiy: back on the radar",
    "tldr": "Solar 4RAYS described its investigation of a Partisan Zmiy attack on a healthcare organisation: the earliest traces date to early 2024, and for about two years the attackers stayed in the network without destructive actions, using the Vasilek 1.5.8 backdoor controlled via the Telegram Bot API, DNS tunnels and a previously undescribed loader-scheduler disguised as VMware Tools and WSUS.",
    "summary": "According to Solar 4RAYS, Partisan Zmiy is linked to the Cyber Partisans BY collective (designated extremist and banned in Russia) and is known for both destructive and espionage campaigns. The investigation began in December 2025 after the customer's domain was scanned from the network of a subsidiary medical organisation; antivirus had flagged Vasilek and GOST, but the alerts went unexamined for a long time. The earliest traces of compromise date to early 2024: command execution in the style of Impacket wmiexec with output redirected to ADMIN$, and lateral movement via legitimate RDP and SMB. The targeted organisation had two-way trust relationships with many subsidiary medical institutions; the attackers gained access to sensitive medical data and domain controllers. Persistence was achieved through Windows services with plausible names (event 7045), temporary tampering with AppMgmt service parameters and replacing vmtools.dll in the directory of VMware Tools, which was installed but unused; timestomping and rotation of tools under a single path were used. A previously undescribed loader-scheduler, authd.exe, launches payloads on a cron-like schedule (for example on Saturdays between 22:00 and 23:00, and 8 hours after start) and supports host binding via a SHA-256 of the host name. The Vasilek 1.5.8 backdoor is obfuscated with OLLVM, has 59 commands (command execution, files, screenshots, keylogging, input simulation, UAC-based privilege escalation, self-deletion), receives commands from a Telegram group via the Bot API, uses its own TLS stack (potentially identifiable via JA3/JA4) and a fallback HTTP(S) channel. DNSCat2, PartisanDNS with DGA domains and GOST and 3proxy proxy chains were also used. Some C2 domains reuse infrastructure from a Kaspersky ICS CERT report, and four domains differ by one added character. The authors note that the blocking of Telegram in Russia disrupted Vasilek but did not remove the threat because of alternative channels.",
    "key_findings": [
      "The attackers stayed in the healthcare organisation's network for about two years (from early 2024) without destructive actions, probably for espionage and access to trusted subsidiaries.",
      "The Vasilek 1.5.8 backdoor has 59 commands and is controlled via the Telegram Bot API; its functionality barely changed across four revisions, with the emphasis on stealth.",
      "A previously undescribed loader-scheduler, authd.exe, poses as VMware Tools and WSUS and runs payloads on a schedule outside working hours.",
      "Persistence via Windows services, a replaced vmtools.dll and temporary overwriting of AppMgmt service parameters; timestomping and file rotation were used.",
      "Fallback C2 channels include DNSCat2, PartisanDNS with DGA domains and GOST/3proxy proxy chains, so blocking Telegram does not remove the threat.",
      "The attack went unnoticed for a long time even though security tools flagged Vasilek and GOST."
    ],
    "stats": [
      { "value": "~2 years", "label": "of covert presence in the network before detection" },
      { "value": "59", "label": "commands in the Vasilek 1.5.8 backdoor" },
      { "value": "19", "label": "PartisanDNS DGA domains in the indicators of compromise" },
      { "value": "9", "label": "C2 domains (besides DGA) in the indicators of compromise" }
    ],
    "recommendations": [
      "Investigate security tool alerts rather than just deploying tools: in this incident alerts on Vasilek and GOST were ignored for a long time.",
      "Check file signatures in trusted software directories (VMware Tools, WSUS) and audit software that is installed but unused.",
      "Analyse service creation (event 7045), service parameters and traces of Impacket wmiexec (output to ADMIN$, SMBServer event 1015).",
      "Monitor outbound server connections to api.telegram.org, DNS tunnels and non-standard TLS fingerprints (JA3/JA4); review trust relationships with subsidiaries."
    ],
    "why_it_matters": "A rare detailed analysis of long-term espionage presence in Russian healthcare, showing how a group known for destructive attacks spends years exploiting trust relationships and disguising itself as legitimate software.",
    "source_note": "Summary based on the primary source, the Solar 4RAYS blog (rt-solar.ru, 2 October 2026), authors Afina Spika and Tokumei Kage. The link between Partisan Zmiy and Cyber Partisans BY and the country of origin (Belarus) are Solar 4RAYS assessments. Cyber Partisans BY was designated an extremist organisation by Russia's Supreme Court (ruling of 21 July 2026). ATT&CK techniques were corrected by the portal (the article gives wrong IDs for DLL replacement and UAC). The article includes IOCs: hashes, 3 IPs, 9 domains and 19 DGA domains."
  }
});
