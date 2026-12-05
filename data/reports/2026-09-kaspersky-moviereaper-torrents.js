RDB.add({
  "id": "2026-09-kaspersky-moviereaper-torrents",
  "vendor": "kaspersky-great",
  "title": "The Odyssey and Trojans again: MovieReaper attacks users in multiple countries through compromised torrents",
  "title_ru": "«Одиссея» и снова трояны: MovieReaper атакует пользователей в разных странах через скомпрометированные торренты",
  "url": "https://securelist.com/moviereaper-malware-torrent-odyssey-solana/121344/",
  "pdf_url": "",
  "published": "2026-09-17",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "торренты",
    "загрузчик",
    "блокчейн",
    "обход песочниц",
    "цепочка поставок"
  ],
  "sectors": [
    "Частные пользователи",
    "Госсектор",
    "ИТ",
    "Ритейл",
    "Транспорт",
    "Сельское хозяйство"
  ],
  "regions": [
    "Глобально",
    "Россия",
    "Европа",
    "Азия",
    "Африка",
    "Латинская Америка"
  ],
  "tldr": "Kaspersky GReAT обнаружила новый модульный фреймворк MovieReaper, который распространяется под видом популярных фильмов (например, «Одиссеи» 2026 г.) через подменённый публичный архив торрент-файлов itorrents. Жертвами стали несколько сотен пользователей и организаций в России, Европе, Азии, Африке и Латинской Америке; адрес второго C2 хранится в блокчейне Solana.",
  "summary": "В середине августа 2026 г. исследователи выявили массовую кампанию: злоумышленник не взламывал трекеры, а изменил широко используемый публичный репозиторий торрент-файлов itorrents[.]org, и трекеры, опиравшиеся на него, стали раздавать вредоносные торренты. По magnet-ссылке пользователь получал исполняемый загрузчик с длинным именем вроде «the odyssey (2026) [1080p]...exe». Загрузчик проводит проверки против песочниц, скачивает шеллкод по HTTP с deadhub[.]org (резерв — IP-адрес) и запускает его через EtwpCreateEtwThread. Второй этап получает адрес следующего C2 из аккаунта в блокчейне Solana и общается по HTTPS с закреплённым сертификатом, загружая COFF-модули. Третий этап обходит UAC и закрепляется под видом msedge.exe в папке Telemetry, финальный модуль — «файловый менеджер» с 21 командой, включая выгрузку превью файлов. Активность того же оператора прослеживается с октября 2025 г. Среди жертв — частные лица и организации из госсектора, ИТ, консалтинга, ритейла, транспорта и сельского хозяйства.",
  "key_findings": [
    "Вместо взлома отдельных трекеров атакующий подменил общий репозиторий торрент-файлов itorrents, охватив пользователей многих трекеров сразу; на момент публикации архив оставался скомпрометированным.",
    "Пострадали несколько сотен жертв, в том числе в России, Испании, Германии, Финляндии, Турции, Японии, Кении, Колумбии.",
    "Адрес второго C2 хранится в блокчейне Solana, что затрудняет блокировку инфраструктуры.",
    "Загрузчик активно обходит песочницы и избегает вызовов LoadLibrary/GetProcAddress, шеллкод скачивается по частям под видом картинок.",
    "Финальный модуль даёт оператору 21 команду для работы с файлами; другие модули, вероятно, подгружаются по запросу.",
    "Тот же оператор активен как минимум с октября 2025 г."
  ],
  "stats": [
    {
      "value": "сотни",
      "label": "жертв — частных лиц и организаций"
    },
    {
      "value": "21",
      "label": "команда финального модуля «файловый менеджер»"
    },
    {
      "value": "с окт. 2025",
      "label": "период активности оператора"
    }
  ],
  "actors": [],
  "malware": [
    "MovieReaper"
  ],
  "cves": [],
  "ttps": [
    {
      "id": "T1204.002",
      "name": "User Execution: Malicious File"
    },
    {
      "id": "T1036",
      "name": "Masquerading"
    },
    {
      "id": "T1497",
      "name": "Virtualization/Sandbox Evasion"
    },
    {
      "id": "T1548.002",
      "name": "Abuse Elevation Control Mechanism: Bypass User Account Control"
    },
    {
      "id": "T1102",
      "name": "Web Service"
    },
    {
      "id": "T1005",
      "name": "Data from Local System"
    }
  ],
  "recommendations": [
    "Запретить загрузку и запуск пиратского контента и исполняемых файлов из торрентов на рабочих устройствах.",
    "Блокировать индикаторы из отчёта (deadhub[.]org, IP-адреса C2) и отслеживать обращения процессов к RPC-узлам Solana.",
    "Контролировать появление файла msedge.exe в каталоге ProgramData\\Microsoft\\Windows\\Telemetry и попытки обхода UAC.",
    "Не отключать антивирус по требованию «инструкций по установке»."
  ],
  "why_it_matters": "Компрометация общего источника торрент-файлов — по сути атака на цепочку поставок контента, которая бьёт и по организациям, в том числе в России; блокчейн-C2 делает такие кампании устойчивыми к отключению.",
  "source_note": "Выжимка по первоисточнику — исследованию Kaspersky GReAT на Securelist от 17.09.2026 — и пресс-релизу «Лаборатории Касперского» от того же дня. Точное число жертв не раскрывается («несколько сотен»).",
  "en": {
    "tldr": "Kaspersky GReAT found a new modular framework, MovieReaper, spread under the guise of popular films (such as 2026's The Odyssey) through a tampered public torrent-file archive, itorrents. Several hundred users and organisations in Russia, Europe, Asia, Africa and Latin America were hit; the second-stage C2 address is stored on the Solana blockchain.",
    "summary": "In mid-August 2026 researchers spotted a mass campaign: rather than hacking trackers, the attacker modified the widely used public torrent-file repository itorrents[.]org, so trackers relying on it began serving malicious torrents. Via a magnet link, users received an executable loader with a long name such as 'the odyssey (2026) [1080p]...exe'. The loader runs anti-sandbox checks, downloads shellcode over HTTP from deadhub[.]org (with an IP fallback) and launches it via EtwpCreateEtwThread. The second stage fetches the next C2 address from a Solana blockchain account and talks over HTTPS with a pinned certificate, loading COFF modules. The third stage bypasses UAC and persists as msedge.exe in a Telemetry folder; the final module is a 'file manager' with 21 commands, including exfiltration of file previews. The same operator's activity dates back to October 2025. Victims include individuals and organisations in government, IT, consulting, retail, transport and agriculture.",
    "key_findings": [
      "Instead of hacking individual trackers, the attacker tampered with the shared itorrents torrent-file repository, reaching users of many trackers at once; the archive remained compromised at publication time.",
      "Several hundred victims were affected, including in Russia, Spain, Germany, Finland, Turkey, Japan, Kenya and Colombia.",
      "The second-stage C2 address is stored on the Solana blockchain, which hampers infrastructure takedown.",
      "The loader aggressively evades sandboxes and avoids LoadLibrary/GetProcAddress calls; shellcode is downloaded in parts disguised as images.",
      "The final module gives the operator 21 file-system commands; other modules are likely loaded on demand.",
      "The same operator has been active since at least October 2025."
    ],
    "stats": [
      {
        "value": "hundreds",
        "label": "victims — individuals and organisations"
      },
      {
        "value": "21",
        "label": "commands in the final 'file manager' module"
      },
      {
        "value": "since Oct 2025",
        "label": "operator activity period"
      }
    ],
    "recommendations": [
      "Prohibit downloading and running pirated content and executables from torrents on work devices.",
      "Block the report's indicators (deadhub[.]org, C2 IP addresses) and monitor processes contacting Solana RPC endpoints.",
      "Watch for msedge.exe appearing in ProgramData\\Microsoft\\Windows\\Telemetry and for UAC bypass attempts.",
      "Never disable antivirus because 'installation guides' say so."
    ],
    "why_it_matters": "Compromising a shared torrent-file source is effectively a content supply-chain attack that also hits organisations, including in Russia; blockchain-based C2 makes such campaigns resilient to takedown.",
    "source_note": "Summary based on the primary source — Kaspersky GReAT research on Securelist of 17 Sep 2026 — and Kaspersky's press release of the same day. The exact victim count is not disclosed ('several hundred')."
  }
});
