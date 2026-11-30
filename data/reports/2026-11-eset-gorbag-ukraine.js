RDB.add({
  "id": "2026-11-eset-gorbag-ukraine",
  "vendor": "eset",
  "title": "Gorbag: Orcs at the border harvesting intelligence from Ukraine",
  "title_ru": "ESET: группа Gorbag собирает данные украинских организаций с помощью простых инфостилеров",
  "url": "https://www.welivesecurity.com/en/eset-research/gorbag-orcs-border-harvesting-intelligence-ukraine/",
  "pdf_url": "https://virusbulletin.com/uploads/pdf/conference/vb2026/papers/Gorbag-Orcs-at-the-border.pdf",
  "published": "2026-11-03",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "APT",
    "кибершпионаж",
    "государственные группировки",
    "новая группа",
    "инфостилеры",
    "фишинг",
    "эксплуатация уязвимостей",
    "брокеры доступа"
  ],
  "sectors": [
    "Правоохранительные органы",
    "Госсектор",
    "Оборона",
    "Логистика"
  ],
  "regions": [
    "Украина"
  ],
  "tldr": "ESET описала связанную с Россией группу Gorbag, которая как минимум с февраля 2025 года атакует только украинские организации: правоохранительные и судебные органы, местные администрации и оборонный сектор. Вместо сложных имплантов группа использует простые инструменты для однократного сбора учётных данных и документов с последующим самоудалением. В начале 2026 года в цепочку атаки добавлена эксплуатация уязвимости WinRAR CVE-2025-8088.",
  "summary": "Отдельные инструменты группы, в первую очередь инфостилер GIFTEDCROOK, который CERT-UA связывает с UAC-0226, ранее упоминались в публичных отчётах, но общая активность Gorbag оставалась малоизученной. По данным ESET, около четверти целей — организации правоохранительной и судебной системы, ещё около четверти — местные администрации, в основном городские советы в районах, близких к линии фронта; остальные — организации оборонного сектора и крупный транспортный узел. В 2025 году группа рассылала целевые письма с вложениями на темы административных штрафов и налогов, в том числе со скомпрометированного ящика местного органа власти; макрос в файле .xlsm извлекал и запускал BeautyStealer. В начале 2026 года группа перешла на RAR-архивы с эксплойтом CVE-2025-8088: архив показывает PDF-приманку и помещает LNK-файл в папку автозагрузки вместе с зашифрованной нагрузкой и загрузчиком на PowerShell. На раннем этапе использовался Prime ReverseShell — обратная оболочка на PowerShell, упакованная через PS2EXE; один из вариантов содержал комментарий, рассчитанный на то, чтобы ввести в заблуждение ИИ-ассистентов (два протестированных ассистента не были обмануты). BeautyStealer (C++, версии от 0.9 до 2.0) собирает данные браузеров Chrome, Edge, Opera и Firefox, конфигурации OpenVPN и файлы по списку расширений, передаёт их через Telegram API или, начиная с версии 1.2, на собственный сервер на FastAPI, после чего удаляет себя. ESET предполагает, что Gorbag может выступать брокером первоначального доступа для других групп. Результаты представлены на конференции Virus Bulletin 14 октября 2026 года.",
  "key_findings": [
    "Все выявленные ESET цели Gorbag находятся в Украине; первая активность против организации судебной системы зафиксирована в конце марта 2025 года.",
    "Около четверти целей — правоохранительные и судебные органы, около четверти — местные администрации; остальные относятся к оборонному сектору и логистике.",
    "С начала 2026 года для первоначального доступа используются RAR-архивы с эксплойтом уязвимости обхода пути WinRAR CVE-2025-8088.",
    "BeautyStealer целенаправленно ищет файлы с ключами и учётными данными: .ovpn, .kdbx, .jks, .rdp, .pfx и .zs2 — формат секретного ключа электронной подписи, выдаваемого украинскими аккредитованными центрами сертификации ключей.",
    "После выгрузки данных BeautyStealer удаляет себя; версия 2.0 перешла на RC4 и самоудаление через вызовы Windows API вместо BAT-скриптов.",
    "Вариант Prime ReverseShell содержал комментарий для ИИ-систем о «безвредной» генерации простых чисел; оба протестированных ESET ИИ-ассистента распознали обратную оболочку."
  ],
  "stats": [
    {
      "value": "с февраля 2025",
      "label": "период наблюдаемой активности группы"
    },
    {
      "value": "~25%",
      "label": "целей — правоохранительные и судебные органы"
    },
    {
      "value": "~25%",
      "label": "целей — местные администрации"
    },
    {
      "value": "0.9–2.0",
      "label": "отслеженные версии BeautyStealer"
    }
  ],
  "actors": [
    "Gorbag",
    "UAC-0226"
  ],
  "malware": [
    "BeautyStealer",
    "Prime ReverseShell",
    "GIFTEDCROOK"
  ],
  "cves": [
    "CVE-2025-8088"
  ],
  "ttps": [
    "T1583",
    "T1586.002",
    "T1587.001",
    "T1588.001",
    "T1588.005",
    "T1566.001",
    "T1199",
    "T1059",
    "T1203",
    "T1204.002",
    "T1547.001",
    "T1070.004",
    "T1027.009",
    "T1555.003",
    "T1539",
    "T1217",
    "T1005",
    "T1560",
    "T1071.001",
    "T1567",
    "T1048.001"
  ],
  "recommendations": [
    "Обновить WinRAR до версии с исправлением CVE-2025-8088 и проверять входящие RAR-архивы.",
    "Блокировать макросы в документах из внешней почты, в том числе в письмах с адресов знакомых организаций.",
    "Отслеживать появление LNK-файлов в папке автозагрузки и запуск PowerShell-загрузчиков из %ProgramData%.",
    "Не хранить в открытом виде конфигурации VPN, файлы ключей (.zs2, .pfx, .kdbx) и пароли в браузере; при компрометации отзывать сессии и перевыпускать ключи."
  ],
  "why_it_matters": "Кейс показывает, что целевой сбор данных может вестись без сложного ВПО: однократный сбор учётных данных и ключей может служить первым этапом более длительного вторжения других групп.",
  "source_note": "Выжимка по блогу ESET Research на WeLiveSecurity; полный технический анализ — в докладе ESET для Virus Bulletin. Атрибуция и оценки — ESET.",
  "en": {
    "tldr": "ESET describes Gorbag, a Russia-aligned group that has targeted only Ukrainian organizations since at least February 2025: law enforcement and justice entities, local administrations and the defense sector. Rather than sophisticated implants, the group uses simple tools for one-time collection of credentials and documents, followed by self-deletion. In early 2026 it added exploitation of the WinRAR vulnerability CVE-2025-8088 to its compromise chain.",
    "summary": "Parts of the group's tooling, most notably the GIFTEDCROOK infostealer that CERT-UA attributes to UAC-0226, had appeared in public reporting, but Gorbag's overall activity remained largely unexamined. According to ESET, about a quarter of targets are law enforcement and justice organizations, another quarter are local administrations, mostly city councils in areas close to the front line, and the rest are defense-sector entities and a major transportation hub. In 2025 the group sent spearphishing emails with attachments themed around administrative fines and taxes, including from a compromised mailbox of a local government; a macro in an .xlsm file extracted and ran BeautyStealer. In early 2026 the group switched to RAR archives exploiting CVE-2025-8088: the archive displays a decoy PDF and drops a LNK file into the Startup folder along with an encrypted payload and a PowerShell loader. Early on, Gorbag used Prime ReverseShell, a PowerShell reverse shell packaged with PS2EXE; one variant contained a comment intended to mislead AI assistants (two tested assistants were not misled). BeautyStealer (C++, versions 0.9 to 2.0) collects data from the Chrome, Edge, Opera and Firefox browsers, OpenVPN configurations and files by extension, exfiltrates them via the Telegram API or, from version 1.2, to a custom FastAPI server, and then deletes itself. ESET assesses that Gorbag may act as an initial access broker for other groups. The findings were presented at the Virus Bulletin conference on October 14th, 2026.",
    "key_findings": [
      "All Gorbag targets identified by ESET are located in Ukraine; the first activity against a justice entity was observed in late March 2025.",
      "About a quarter of targets are law enforcement and justice bodies and about a quarter are local administrations; the rest belong to the defense sector and logistics.",
      "Since early 2026, initial access relies on RAR archives exploiting the WinRAR path traversal vulnerability CVE-2025-8088.",
      "BeautyStealer specifically looks for files holding keys and credentials: .ovpn, .kdbx, .jks, .rdp, .pfx and .zs2, a format for secret electronic signature keys issued by Ukrainian accredited key certification centers.",
      "BeautyStealer removes itself after exfiltration; version 2.0 moved to RC4 and self-deletion through Windows API calls instead of BAT scripts.",
      "A Prime ReverseShell variant included a comment addressed to AI systems claiming harmless prime number generation; both AI assistants tested by ESET identified the reverse shell."
    ],
    "stats": [
      {
        "value": "since February 2025",
        "label": "period of observed group activity"
      },
      {
        "value": "~25%",
        "label": "of targets are law enforcement and justice bodies"
      },
      {
        "value": "~25%",
        "label": "of targets are local administrations"
      },
      {
        "value": "0.9-2.0",
        "label": "tracked BeautyStealer versions"
      }
    ],
    "recommendations": [
      "Update WinRAR to a version that fixes CVE-2025-8088 and inspect inbound RAR archives.",
      "Block macros in documents from external email, including messages from familiar organizations' addresses.",
      "Monitor for LNK files in the Startup folder and PowerShell loaders launched from %ProgramData%.",
      "Avoid storing VPN configurations, key files (.zs2, .pfx, .kdbx) and browser passwords in cleartext; after a compromise, revoke sessions and reissue keys."
    ],
    "why_it_matters": "The case shows that targeted data collection can be carried out without sophisticated malware: one-time harvesting of credentials and keys may serve as the first stage of a longer intrusion by other groups.",
    "source_note": "Summary of the ESET Research blogpost on WeLiveSecurity; the full technical analysis is in ESET's Virus Bulletin paper. Attribution and assessments are ESET's."
  }
});
