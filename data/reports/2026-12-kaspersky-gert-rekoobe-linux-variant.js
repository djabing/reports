RDB.add({
  "id": "2026-12-kaspersky-gert-rekoobe-linux-variant",
  "vendor": "kaspersky-gert",
  "title": "A new Rekoobe variant seen in the wild",
  "title_ru": "Новый вариант Linux-бэкдора Rekoobe, обнаруженный при реагировании на инцидент",
  "url": "https://securelist.com/new-rekoobe-variant-linux-backdoor/122374/",
  "pdf_url": "",
  "published": "2026-12-18",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "Linux",
    "бэкдор",
    "реагирование на инциденты",
    "обход обнаружения",
    "кибершпионаж",
    "открытый код"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Россия",
    "Китай",
    "Индия",
    "Глобально"
  ],
  "tldr": "Kaspersky GERT при расследовании инцидента нашла на Linux-сервере новый вариант бэкдора Rekoobe — наследника открытого Tiny SHell, который ассоциируют с APT31. Новая версия заметно лучше прячется: XOR-кодированная конфигурация, подмена аргументов процесса, скрытый tmpfs в отдельном пространстве имён монтирования, отключение core dump и смена контекста SELinux.",
  "summary": "Образец найден в ходе реагирования на инцидент на Linux-системе; собственного механизма закрепления и эксплуатации уязвимостей у бэкдора нет — его закрепляют и запускают сами операторы. Конфигурация хранится в блоке 0x200 байт между маркерами 0x55AA и закодирована однобайтовым XOR (ключ 0xAA); в изученном образце бэкдор слушал TCP-порт 35895 и маскировался под процесс iscsistatd. После запуска он перезапускает себя под фальшивым именем и затирает аргументы командной строки, отключает дампы памяти (RLIMIT_CORE = 0), пытается перейти в неограниченный домен SELinux, демонизируется и при работе от root монтирует скрытый tmpfs (по умолчанию 256 МБ) в случайный каталог /usr/share внутри приватного пространства имён монтирования. Единственность экземпляра обеспечивается абстрактным AF_UNIX-сокетом, поэтому файл блокировки на диске не остаётся. Подключение принимается только после 16-байтового «рукопожатия», так что сканирование баннеров ничего не показывает; трафик шифруется AES-128 с ключом на основе SHA-1 от секрета и соли каждого сообщения (опционально — однобайтовый XOR), а в запускаемых оболочках отключается история команд. Бэкдор поддерживает 23 параметра командной строки и 10 удалённых команд. Исследователи приводят YARA-правило, скрипт для извлечения конфигурации, 11 SHA-1-хешей, 8 конфигураций (порты 443, 8958, 35895, 4040, 49413, 7110) и три C2-адреса. По открытым данным, активность Rekoobe в 2025–2026 годах отмечалась в России, Китае и Индии.",
  "key_findings": [
    "Новый вариант Rekoobe (на базе открытого Tiny SHell) обнаружен Kaspersky GERT при реагировании на инцидент; семейство ранее связывали с APT31, но открытый код позволяет использовать его и другим группам.",
    "Конфигурация закодирована однобайтовым XOR (0xAA); бэкдор маскируется под системные процессы (iscsistatd, rpcbind, nscd, auditd и др.) и затирает свои аргументы командной строки.",
    "Для сокрытия бэкдор отключает core dump, меняет контекст SELinux, монтирует скрытый tmpfs в приватном пространстве имён и использует абстрактный UNIX-сокет вместо файла блокировки.",
    "Подключение возможно только после 16-байтового рукопожатия, трафик шифруется AES-128 (ключ на основе SHA-1 с солью), история команд в оболочках отключается.",
    "Собственного закрепления нет — его нужно искать в cron, юнитах systemd и rc-скриптах, куда бэкдор прописывают операторы."
  ],
  "stats": [
    {
      "value": "23",
      "label": "параметра командной строки поддерживает новый вариант"
    },
    {
      "value": "10",
      "label": "удалённых команд бэкдора"
    },
    {
      "value": "11",
      "label": "SHA-1-хешей образцов в списке IoC"
    },
    {
      "value": "256 МБ",
      "label": "размер скрытого tmpfs по умолчанию"
    }
  ],
  "actors": [
    "APT31"
  ],
  "malware": [
    "Rekoobe",
    "Tiny SHell",
    "Syslogk"
  ],
  "cves": [],
  "ttps": [
    "T1059.004",
    "T1036.011",
    "T1564.011",
    "T1027.013",
    "T1140",
    "T1562.001",
    "T1562.003",
    "T1573.001",
    "T1571",
    "T1041"
  ],
  "recommendations": [
    "Проверить память и диск Linux-серверов опубликованным YARA-правилом и извлечь конфигурацию подозрительных файлов скриптом из отчёта.",
    "Не полагаться на имена процессов и открытые порты: сверять /proc/<PID>/exe и сетевые слушатели (netstat -nlp) с ожидаемыми бинарными файлами.",
    "Перед остановкой процесса сохранить копию /proc/<PID>/exe для расследования, затем проверить cron, юниты systemd и rc-скрипты на закрепление.",
    "Заблокировать опубликованные C2-адреса и провести полноценное реагирование на инцидент, чтобы установить масштаб компрометации."
  ],
  "why_it_matters": "Rekoobe — давно известный инструмент шпионских атак на Linux-серверы, в том числе в России; новый вариант специально усложняет обнаружение по процессам, портам и артефактам на диске, поэтому типовые проверки администраторов его пропустят.",
  "source_note": "Выжимка по полному тексту отчёта на Securelist (автор — Cristian Souza, Kaspersky Security Services / GERT) и пресс-релизу Kaspersky от 18.12.2026. Техники T1562.001 и T1562.003 подобраны по описанию поведения вместо идентификаторов, указанных в отчёте.",
  "en": {
    "tldr": "During an incident investigation Kaspersky GERT found a new variant of the Rekoobe backdoor on a Linux server. Rekoobe descends from the open-source Tiny SHell and has been associated with APT31. The new version hides much better: XOR-encoded configuration, process argument spoofing, a hidden tmpfs in a private mount namespace, disabled core dumps and a changed SELinux context.",
    "summary": "The sample was found during incident response on a Linux system; the backdoor has no persistence or exploitation of its own, so operators install and launch it themselves. Its configuration sits in a 0x200-byte block between 0x55AA markers and is encoded with single-byte XOR (key 0xAA); the analysed sample listened on TCP port 35895 and masqueraded as the iscsistatd process. On start it re-executes itself under a fake name and zeroes its command-line arguments, disables core dumps (RLIMIT_CORE = 0), tries to switch to an unconfined SELinux domain, daemonizes and, when running as root, mounts a hidden tmpfs (256 MB by default) under a random /usr/share directory inside a private mount namespace. A single instance is enforced with an abstract AF_UNIX socket, so no lock file is left on disk. Connections are accepted only after a 16-byte handshake, so banner grabbing returns nothing; traffic is encrypted with AES-128 keyed from SHA-1 over the secret and a per-message salt (optionally single-byte XOR), and spawned shells have command history disabled. The backdoor supports 23 command-line options and 10 remote commands. The researchers publish a YARA rule, a configuration extraction script, 11 SHA-1 hashes, 8 configurations (ports 443, 8958, 35895, 4040, 49413, 7110) and three C2 addresses. According to public reporting, Rekoobe activity in 2025-2026 was seen in Russia, China and India.",
    "key_findings": [
      "Kaspersky GERT found a new Rekoobe variant (based on the open-source Tiny SHell) during incident response; the family has been linked to APT31, but the open code lets other groups use it too.",
      "The configuration is encoded with single-byte XOR (0xAA); the backdoor masquerades as system processes (iscsistatd, rpcbind, nscd, auditd and others) and wipes its command-line arguments.",
      "To hide, it disables core dumps, changes its SELinux context, mounts a hidden tmpfs in a private namespace and uses an abstract UNIX socket instead of a lock file.",
      "Connections require a 16-byte handshake, traffic is encrypted with AES-128 (SHA-1-derived key with salt) and shell command history is disabled.",
      "It has no persistence of its own, so defenders must look for it in cron, systemd units and rc scripts where operators register it."
    ],
    "stats": [
      {
        "value": "23",
        "label": "command-line options supported by the new variant"
      },
      {
        "value": "10",
        "label": "remote commands supported by the backdoor"
      },
      {
        "value": "11",
        "label": "SHA-1 sample hashes in the IoC list"
      },
      {
        "value": "256 MB",
        "label": "default size of the hidden tmpfs"
      }
    ],
    "recommendations": [
      "Scan Linux server memory and disk with the published YARA rule and extract configurations from suspicious files with the script from the report.",
      "Do not rely on process names and open ports: match /proc/<PID>/exe and network listeners (netstat -nlp) against expected binaries.",
      "Preserve a copy of /proc/<PID>/exe before killing the process, then check cron, systemd units and rc scripts for persistence.",
      "Block the published C2 addresses and run a full incident response to establish the scope of the compromise."
    ],
    "why_it_matters": "Rekoobe is a long-known tool in espionage attacks on Linux servers, including in Russia; the new variant is specifically built to defeat detection by process, port and on-disk artefacts, so routine admin checks will miss it.",
    "source_note": "Summary based on the full Securelist report (author Cristian Souza, Kaspersky Security Services / GERT) and the Kaspersky press release of 18 December 2026. Techniques T1562.001 and T1562.003 were mapped from the described behaviour in place of the identifiers listed in the report."
  }
});
