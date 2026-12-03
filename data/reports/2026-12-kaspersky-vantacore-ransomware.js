RDB.add({
  "id": "2026-12-kaspersky-vantacore-ransomware",
  "vendor": "kaspersky-securelist",
  "title": "ВTHORой акт: технический анализ инструментария VantaCore",
  "title_ru": "VantaCore: возрождённая группа Thor атакует Россию и Беларусь собственным шифровальщиком",
  "url": "https://securelist.ru/tr/vantacore/117830/",
  "pdf_url": "",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-03",
  "type": "ransomware",
  "lang": "ru",
  "importance": 3,
  "tier": "case",
  "tags": [
    "шифровальщики",
    "ESXi",
    "BYOVD",
    "RMM-инструменты",
    "обход EDR"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Россия",
    "Беларусь",
    "Казахстан"
  ],
  "actors": [
    "VantaCore",
    "Thor"
  ],
  "malware": [
    "VantaCore Ransomware",
    "VantaCoreRAT",
    "VantaCoreLoader",
    "SnowKiller"
  ],
  "cves": [
    "CVE-2026-16232",
    "CVE-2021-26855"
  ],
  "ttps": [
    "T1190",
    "T1505.003",
    "T1219",
    "T1055.012",
    "T1562.001",
    "T1068",
    "T1486",
    "T1070.001"
  ],
  "tldr": "«Лаборатория Касперского» описала вымогательскую группу VantaCore, активную с июня 2026 года: она атакует организации в России и Беларуси (включая филиалы в Казахстане) собственными шифровальщиками для Windows и ESXi, RAT на Go и EDR-киллером SnowKiller. По TTP исследователи считают VantaCore ребрендингом группы Thor.",
  "summary": "Первоначальный доступ — уязвимости в публичных приложениях: обход аутентификации в Check Point Security Management (CVE-2026-16232) и, со средней уверенностью, ProxyLogon на Exchange с веб-шеллом fd.aspx. Далее — Tactical RMM и MeshAgent (в ранних атаках DameWare), разведка (Defender, BitLocker, диски, домен), RDP и обратный SSH-туннель к C2, создание доменных пользователей. Собственный арсенал: загрузчик VantaCoreRAT (process hollowing в svchost.exe), RAT на Go с SOCKS5-прокси, имперсонацией токенов и снятием хуков ntdll, PsExec-подобный VantaCoreLoader и SnowKiller, который через уязвимый драйвер GPU-Z (BYOVD, аналог CVE-2025-7771) завершает процессы защитных решений. Шифровальщик для Windows использует XChaCha20 и X25519, отключает ETW, очищает журналы, меняет расширения файлов на случайные и печатает записку на всех принтерах; версия для ESXi останавливает ВМ, подменяет веб-интерфейс и закрепляется через rc-скрипты.",
  "key_findings": [
    "VantaCore впервые замечена в июне 2026 года; цели — организации в России и Беларуси, а также их филиалы в Казахстане.",
    "Группа, по оценке Kaspersky, — ребрендинг Thor: совпадают методы доступа и TTP, но вместо LockBit и Babuk теперь собственный шифровальщик.",
    "Вход через интернет-доступные системы: CVE-2026-16232 в Check Point Security Management и, вероятно, ProxyLogon на Exchange.",
    "SnowKiller в Windows ниже 11 24H2 загружает уязвимый драйвер GPU-Z и снимает защиту процессов, обнуляя PreviousMode; в списке целей — Kaspersky, Bitdefender, Avast, Dr.Web, Trend Micro и PT.",
    "Шифровальщик печатает записку о выкупе на всех принтерах по 100 копий; ESXi-версия подменяет веб-интерфейс гипервизора."
  ],
  "stats": [
    {
      "value": "06.2026",
      "label": "впервые замечены шифровальщики VantaCore для Windows и ESXi"
    },
    {
      "value": "4",
      "label": "собственных инструмента: шифровальщик, RAT, загрузчик и EDR-киллер"
    },
    {
      "value": "100",
      "label": "копий записки о выкупе печатается на каждом принтере"
    },
    {
      "value": "3",
      "label": "страны с пострадавшими: Россия, Беларусь, Казахстан"
    }
  ],
  "recommendations": [
    "Срочно обновить и убрать из интернета интерфейсы управления межсетевыми экранами и серверы Exchange.",
    "Контролировать установку RMM-агентов (Tactical RMM, MeshAgent) и создание служб с произвольными именами SvcXXXXXXXX.",
    "Блокировать загрузку уязвимых драйверов (blocklist Microsoft, HVCI) и следить за попытками завершить процессы защитных решений.",
    "Хранить офлайн-копии резервных данных, включая образы ВМ ESXi."
  ],
  "why_it_matters": "Группа, начинавшая с публичных инструментов и чужих шифровальщиков, за год перешла к собственному арсеналу для Windows и ESXi со стойкой криптографией — восстановить данные без ключа или резервных копий невозможно.",
  "source_note": "Технический отчёт на Securelist.ru (02.12.2026) и пресс-релиз «Лаборатории Касперского» от той же даты. Связь с Thor — оценка исследователей по совпадению TTP; ProxyLogon как вектор указан со средней уверенностью.",
  "en": {
    "title": "The second act: technical analysis of the VantaCore toolset",
    "tldr": "Kaspersky described VantaCore, a ransomware group active since June 2026 that targets organisations in Russia and Belarus (including subsidiaries in Kazakhstan) with its own Windows and ESXi encryptors, a Go RAT and the SnowKiller EDR killer. Based on TTPs, the researchers believe VantaCore is a rebrand of the Thor group.",
    "summary": "Initial access comes through vulnerabilities in public-facing applications: an authentication bypass in Check Point Security Management (CVE-2026-16232) and, with medium confidence, ProxyLogon on Exchange with an fd.aspx web shell. The attackers then deploy Tactical RMM and MeshAgent (DameWare in early attacks), run reconnaissance (Defender, BitLocker, disks, domain), open RDP with a reverse SSH tunnel to C2 and create domain users. The custom arsenal includes the VantaCoreRAT loader (process hollowing into svchost.exe), a Go RAT with SOCKS5 proxying, token impersonation and ntdll unhooking, the PsExec-like VantaCoreLoader and SnowKiller, which abuses a vulnerable GPU-Z driver (BYOVD, analogous to CVE-2025-7771) to kill security processes. The Windows encryptor uses XChaCha20 and X25519, disables ETW, clears logs, replaces file extensions with random strings and prints the ransom note on every printer; the ESXi variant stops VMs, replaces the web UI and persists via rc scripts.",
    "key_findings": [
      "VantaCore was first seen in June 2026; targets are organisations in Russia and Belarus and their subsidiaries in Kazakhstan.",
      "Kaspersky assesses the group as a rebrand of Thor: access methods and TTPs match, but LockBit and Babuk have been replaced by a custom encryptor.",
      "Entry is via internet-facing systems: CVE-2026-16232 in Check Point Security Management and probably ProxyLogon on Exchange.",
      "On Windows older than 11 24H2, SnowKiller loads a vulnerable GPU-Z driver and strips process protection by zeroing PreviousMode; targets include Kaspersky, Bitdefender, Avast, Dr.Web, Trend Micro and PT products.",
      "The encryptor prints 100 copies of the ransom note on every printer; the ESXi variant replaces the hypervisor web interface."
    ],
    "stats": [
      {
        "value": "06.2026",
        "label": "VantaCore Windows and ESXi encryptors first seen"
      },
      {
        "value": "4",
        "label": "custom tools: encryptor, RAT, loader and EDR killer"
      },
      {
        "value": "100",
        "label": "copies of the ransom note printed on each printer"
      },
      {
        "value": "3",
        "label": "countries with victims: Russia, Belarus, Kazakhstan"
      }
    ],
    "recommendations": [
      "Urgently patch firewall management interfaces and Exchange servers and remove them from the internet.",
      "Monitor installation of RMM agents (Tactical RMM, MeshAgent) and creation of services with random SvcXXXXXXXX names.",
      "Block vulnerable driver loading (Microsoft blocklist, HVCI) and watch for attempts to kill security product processes.",
      "Keep offline backups, including ESXi VM images."
    ],
    "why_it_matters": "A group that started with public tools and borrowed ransomware has moved within a year to a custom Windows and ESXi arsenal with strong cryptography, so data cannot be recovered without the key or backups.",
    "source_note": "Technical report on Securelist.ru (2 December 2026) and Kaspersky press release of the same date. The Thor link is the researchers' assessment based on TTP overlap; ProxyLogon as the vector is stated with medium confidence."
  }
});
