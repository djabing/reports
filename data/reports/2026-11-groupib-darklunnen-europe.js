RDB.add({
  "id": "2026-11-groupib-darklunnen-europe",
  "vendor": "groupib",
  "title": "Inside The Server: 14 Months of Offensive Cyber Operations Targeting Europe",
  "title_ru": "Внутри сервера: 14 месяцев наступательных кибеопераций против Европы",
  "url": "https://www.group-ib.com/blog/offensive-cyber-operations-europe/",
  "pdf_url": "",
  "published": "2026-11-11",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "открытая директория",
    "периметр",
    "FortiGate",
    "VNC",
    "АСУ ТП",
    "кибершпионаж"
  ],
  "sectors": [
    "Оборона",
    "Авиация",
    "Критическая инфраструктура",
    "Госсектор",
    "Образование"
  ],
  "regions": [
    "Европа",
    "Украина",
    "Польша",
    "Турция",
    "Германия",
    "Швейцария"
  ],
  "actors": [
    "DarkLunnen"
  ],
  "malware": [
    "Sliver",
    "Neo-reGeorg",
    "suo5"
  ],
  "cves": [
    "CVE-2024-55591",
    "CVE-2017-7921",
    "CVE-2025-49113",
    "CVE-2025-24071"
  ],
  "ttps": [
    "T1595.002",
    "T1190",
    "T1133",
    "T1136.001",
    "T1505.003",
    "T1110.001",
    "T1003.004",
    "T1550.002",
    "T1572",
    "T1567"
  ],
  "tldr": "Group-IB изучил открытую директорию сервера в Латвии, принадлежащего оператору DarkLunnen, и восстановил 14 месяцев его активности: массовую эксплуатацию FortiGate (CVE-2024-55591) с созданием скрытых суперадминов, брутфорс VNC с 5 775 успешными входами (около четверти — HMI/АСУ ТП), атаки на Exchange, Roundcube и камеры Hikvision. Основные цели — Украина, Польша, Турция и другие страны Европы.",
  "summary": "В конце июля 2026 года Group-IB обнаружил открытый каталог /root/ на сервере 46.8.236.121 (CloudBackbone, Латвия): из 457 файлов до отключения удалось сохранить 35 (3,1 ГБ). История команд (1 368 bash и 1 520 zsh) охватывает около 14 месяцев и минимум 84 дня активности. Оператор доработал публичный PoC watchTowr для пакетной эксплуатации FortiOS/FortiProxy с созданием суперадмина «service»; в отчётах — около 600 уязвимых устройств в Турции, 16 в Украине, 14 в Азербайджане, а целевые списки охватывали около 15 стран (например, 5 199 адресов в Южной Корее и 4 725 в Швейцарии). Украденная конфигурация FortiGate румынской организации содержала 10 VPN-паролей в открытом виде. Брутфорс VNC дал 5 775 успешных аутентификаций, преимущественно в украинских и польских сетях; около 180 записей — «HMI WebServer», панели Weintek и B&R, хотя вмешательство в процессы не подтверждено. Также зафиксированы попытки выгрузки исходного кода оборонных и авиационных организаций Украины через git-dumper, пять компрометаций Exchange, эксплуатация Roundcube и сканирование 12 183 украинских IP на уязвимость Hikvision. Инструментарий — Sliver, Neo-reGeorg, suo5, gost, NetExec, Impacket, DonPAPI; на сервере найдены следы использования ИИ-агента для кода. Ошибки раскладки и комментарий в коде указывают на русскоязычного оператора; государственную атрибуцию Group-IB не делает.",
  "key_findings": [
    "Оператор массово эксплуатировал CVE-2024-55591 во FortiGate и создавал скрытого суперадмина «service»; около 600 уязвимых устройств — в Турции.",
    "Брутфорс VNC дал 5 775 успешных входов; около четверти журнала — HMI и промышленные панели, доступ к ним вероятен, манипуляции не подтверждены.",
    "Цели — оборона, авиация, разработчики БПЛА, критическая инфраструктура, муниципалитеты, больницы и почтовые сервисы в Украине, Польше, Турции, Германии, Чехии, Румынии и других странах.",
    "Инструментарий целиком состоит из открытых и публичных средств (Sliver, туннели, NetExec, Impacket) и модифицированных PoC.",
    "Большая часть данных (422 файла, включая базу Sliver и ключ подписи кода) не восстановлена, поэтому многие исходы атак не подтверждены."
  ],
  "stats": [
    {
      "value": "5 775",
      "label": "успешных входов по VNC"
    },
    {
      "value": "~600",
      "label": "уязвимых FortiGate в Турции по отчётам оператора"
    },
    {
      "value": "14 мес.",
      "label": "активности, не менее 84 дней"
    },
    {
      "value": "35 из 457",
      "label": "файлов удалось сохранить (3,1 ГБ)"
    }
  ],
  "recommendations": [
    "Обновить FortiOS/FortiProxy, убрать интерфейсы администрирования из интернета, искать учётную запись «service» и сменить все секреты на устройствах, бывших уязвимыми.",
    "Убрать VNC и HMI из прямого доступа из интернета, сменить пароли по умолчанию, вынести доступ к OT за VPN с MFA и сегментировать сети.",
    "Обновить Exchange и Roundcube, искать туннелирующие веб-шеллы и закрыть публичный доступ к каталогам .git.",
    "В AD отключить LLMNR/NBT-NS, включить подпись SMB, внедрить LAPS и отслеживать дампы NTLM и wmiexec."
  ],
  "why_it_matters": "Редкий взгляд «изнутри» на долгую операцию одного оператора показывает, как публичные PoC и открытые инструменты позволяют годами атаковать периметр и промышленные интерфейсы в десятках стран.",
  "source_note": "Выжимка по публикации Group-IB от 11.11.2026 (автор Mansour Alhmoud). Атрибуция открыта, оценка языка оператора — по косвенным признакам; часть выводов основана на неполных данных (восстановлено 35 из 457 файлов).",
  "en": {
    "tldr": "Group-IB examined an open directory on a Latvian server belonging to an operator it calls DarkLunnen and reconstructed 14 months of activity: mass exploitation of FortiGate (CVE-2024-55591) with hidden super-admin accounts, VNC brute-forcing with 5,775 successful logins (about a quarter HMI/ICS), and attacks on Exchange, Roundcube and Hikvision cameras. Main targets were Ukraine, Poland, Turkey and other European countries.",
    "summary": "In late July 2026 Group-IB found an exposed /root/ directory on server 46.8.236.121 (CloudBackbone, Latvia); of 457 files, 35 (3.1 GB) were recovered before it went offline. Shell history (1,368 bash and 1,520 zsh commands) spans about 14 months and at least 84 days of activity. The operator modified a public watchTowr PoC to batch-exploit FortiOS/FortiProxy and create a super-admin named service; reports list about 600 vulnerable devices in Turkey, 16 in Ukraine and 14 in Azerbaijan, and target lists covered about 15 countries (for example 5,199 addresses in South Korea and 4,725 in Switzerland). A stolen FortiGate configuration from a Romanian organisation contained 10 cleartext VPN passwords. VNC brute-forcing produced 5,775 successful authentications, mostly in Ukrainian and Polish ranges; about 180 entries were HMI WebServer instances and Weintek and B&R panels, although process manipulation is not confirmed. The operator also tried to dump source code from Ukrainian defence and aviation domains with git-dumper, compromised five Exchange servers, exploited Roundcube and scanned 12,183 Ukrainian IPs for a Hikvision flaw. Tooling includes Sliver, Neo-reGeorg, suo5, gost, NetExec, Impacket and DonPAPI, plus traces of an AI coding agent. Keyboard-layout errors and a code comment suggest a Russian-speaking operator; Group-IB makes no state attribution.",
    "key_findings": [
      "The operator mass-exploited CVE-2024-55591 in FortiGate and created a hidden super-admin named service; about 600 vulnerable devices were in Turkey.",
      "VNC brute-forcing yielded 5,775 successful logins; about a quarter of the log were HMIs and industrial panels, with access likely but manipulation unconfirmed.",
      "Targets included defence, aviation, drone developers, critical infrastructure, municipalities, hospitals and webmail providers in Ukraine, Poland, Turkey, Germany, Czechia, Romania and other countries.",
      "The toolset consists entirely of open-source and public tools (Sliver, tunnelling, NetExec, Impacket) and modified PoCs.",
      "Most data (422 files, including a Sliver database and a code-signing key) was not recovered, so many outcomes remain unconfirmed."
    ],
    "stats": [
      {
        "value": "5,775",
        "label": "successful VNC logins"
      },
      {
        "value": "~600",
        "label": "vulnerable FortiGate devices in Turkey per operator reports"
      },
      {
        "value": "14 months",
        "label": "of activity, at least 84 days"
      },
      {
        "value": "35 of 457",
        "label": "files recovered (3.1 GB)"
      }
    ],
    "recommendations": [
      "Patch FortiOS/FortiProxy, remove admin interfaces from the internet, hunt for the service account and rotate all secrets on devices that were exposed while vulnerable.",
      "Remove VNC and HMIs from direct internet access, change default passwords, put OT access behind VPN with MFA and segment networks.",
      "Patch Exchange and Roundcube, hunt for tunnelling webshells and block public access to .git directories.",
      "In AD, disable LLMNR/NBT-NS, require SMB signing, deploy LAPS and alert on NTLM dumping and wmiexec."
    ],
    "why_it_matters": "A rare inside view of one operator's long campaign shows how public PoCs and open-source tools enable years of attacks on edge devices and industrial interfaces across dozens of countries.",
    "source_note": "Summary based on the Group-IB post of 11 Nov 2026 (author Mansour Alhmoud). Attribution is open and the operator's language is inferred from indirect clues; some conclusions rest on incomplete data (35 of 457 files recovered)."
  }
});
