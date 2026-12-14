RDB.add({
  "id": "2026-12-pointwild-stormstealer-mp4",
  "vendor": "pointwild",
  "title": "Hidden in Plain Sight: StormStealer's MP4 Steganography Infection Chain",
  "title_ru": "Point Wild (Lat61): инфостилер StormStealer прячет финальные стадии в воспроизводимом MP4-ролике",
  "url": "https://www.pointwild.com/threat-intelligence/hidden-in-plain-sight-stormstealers-mp4-steganography-infection-chain/",
  "pdf_url": "",
  "published": "2026-12-08",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "инфостилер",
    "стеганография",
    "ClickFix",
    "криптокошельки",
    "браузерные расширения",
    "обход MFA"
  ],
  "sectors": [],
  "regions": [
    "Глобально"
  ],
  "tldr": "Команда Lat61 Threat Intelligence компании Point Wild описала цепочку заражения инфостилером StormStealer, финальные стадии которой спрятаны в MP4-файле: ролик нормально воспроизводится как короткий чёрный клип, а почти все ~6 МБ файла занимает зашифрованный раздел, который плееры пропускают. Стилер получает список целей с сервера и атакует браузеры, 186 расширений (кошельки, аутентификаторы, менеджеры паролей), сессии мессенджеров и облачные ключи.",
  "summary": "Цепочка начинается с сайта, имитирующего проверку в стиле Cloudflare, который вынуждает жертву выполнить обфусцированный PowerShell; как пользователи попадали на сайт, исследователи не установили. Загрузчик завершает работу в песочнице, собирает геолокацию, провайдера, версию ОС, наличие прав администратора и данные пользователя и отправляет их злоумышленникам через Telegram-бота. Если подходящего Python нет, он скачивает официальный рантайм — так цепочка работает на любых Windows-машинах. Следующая стадия загружает MP4: видео занимает несколько килобайт, а остальное — пользовательский раздел с зашифрованными и сжатыми данными, похожими на шум; извлечь из него исполняемый файл StormStealer умеет только загрузчик атакующих. Запущенный стилер получает от C2 конфигурацию, определяющую, что собирать, поэтому список целей хранится на сервере, а не в коде. Он крадёт логины, cookie, историю и автозаполнение (включая карты) из Chrome, Edge и других браузеров, данные 186 расширений, папки десктопных кошельков, сессии Discord и Telegram, облачные и SSH-учётные данные, скриншоты и буфер обмена. Конфигурация упоминает App-Bound Encryption Google, и стилер запускает вторую копию браузера, чтобы расшифровать cookie его же средствами, хотя успешность этого исследователи не показали.",
  "key_findings": [
    "Финальные стадии StormStealer спрятаны стеганографически в воспроизводимом MP4: видео — несколько килобайт, остальные ~6 МБ — зашифрованный раздел, игнорируемый плеерами.",
    "Первичный вход — поддельная проверка в стиле Cloudflare, вынуждающая жертву выполнить обфусцированный PowerShell; приманка, приводящая на сайт, не установлена.",
    "Загрузчик проверяет песочницу, профилирует жертву через Telegram-бота и при необходимости скачивает официальный Python, чтобы работать на машинах без него.",
    "Список целей стилер получает с C2, а не хранит в коде; среди целей — 186 браузерных расширений, включая криптокошельки, аутентификаторы и менеджеры паролей.",
    "Похищенные cookie позволяют обходить MFA; стилер пытается обойти App-Bound Encryption, запуская вторую копию браузера."
  ],
  "stats": [
    {
      "value": "~6 МБ",
      "label": "размер MP4, почти целиком — скрытая нагрузка"
    },
    {
      "value": "186",
      "label": "браузерных расширений в списке целей"
    }
  ],
  "actors": [],
  "malware": [
    "StormStealer"
  ],
  "cves": [],
  "ttps": [
    "T1204.004",
    "T1059.001",
    "T1027.003",
    "T1497",
    "T1555.003",
    "T1539",
    "T1113",
    "T1115",
    "T1102"
  ],
  "recommendations": [
    "Обучать пользователей не вставлять и не выполнять команды по просьбе «страниц проверки»; ограничить запуск PowerShell и диалога «Выполнить» для обычных пользователей.",
    "Отслеживать скачивание и запуск Python-рантайма вне штатных средств установки ПО и обращения процессов к Telegram API с рабочих станций.",
    "Учитывать, что медиафайлы могут нести полезную нагрузку: анализировать загрузки по поведению, а не только по типу файла.",
    "При подозрении на заражение отзывать сессии и cookie, менять пароли и облачные ключи, проверять расширения-кошельки и аутентификаторы."
  ],
  "why_it_matters": "Сокрытие нагрузки в настоящем воспроизводимом видео и хранение списка целей на сервере затрудняют статическое обнаружение, а кража cookie, облачных и SSH-ключей превращает заражение домашнего или рабочего ПК в точку входа в корпоративную сеть.",
  "source_note": "Первоисточник Point Wild (Lat61 Threat Intelligence Team) недоступен для автоматической загрузки (защита Cloudflare); выжимка сделана по подробной заметке Infosecurity Magazine от 09.12.2026, ссылающейся на исследование от 08.12.2026. Название исследования восстановлено по адресу публикации. Других профильных публикаций на момент подготовки не найдено.",
  "en": {
    "title": "Hidden in Plain Sight: StormStealer's MP4 Steganography Infection Chain",
    "tldr": "Point Wild's Lat61 Threat Intelligence Team described an infection chain for the StormStealer infostealer whose final stages are hidden in an MP4 file: the clip plays normally as a short black video, while almost all of the roughly 6MB file is an encrypted section that players skip. The stealer receives its target list from the server and goes after browsers, 186 extensions (wallets, authenticators, password managers), messenger sessions and cloud keys.",
    "summary": "The chain starts at a site posing as a Cloudflare-style check that tricks the victim into running obfuscated PowerShell; the researchers did not identify how victims reached the site. The loader exits in sandboxes, collects location, ISP, OS version, admin rights and user details and sends them to the attackers via a Telegram bot. If no usable Python is present, it downloads the official runtime, so the chain works on any Windows machine. The next stage downloads an MP4: the video takes a few kilobytes, and the rest is a custom section of encrypted, compressed data that looks like noise; only the attackers' downloader can extract the StormStealer executable from it. Once running, the stealer fetches a configuration from C2 that defines what to collect, keeping the target list on the server rather than in the code. It steals logins, cookies, history and autofill data (including cards) from Chrome, Edge and other browsers, data from 186 extensions, desktop wallet folders, Discord and Telegram sessions, cloud and SSH credentials, screenshots and clipboard contents. The configuration references Google's App-Bound Encryption, and the stealer launches a second copy of the browser to have cookies decrypted by it, although the researchers did not show this succeeding.",
    "key_findings": [
      "StormStealer's final stages are hidden by steganography in a playable MP4: the video is a few kilobytes, and the remaining ~6MB is an encrypted section ignored by players.",
      "Initial access is a fake Cloudflare-style check that makes the victim run obfuscated PowerShell; the lure leading to the site was not identified.",
      "The loader checks for sandboxes, profiles the victim via a Telegram bot and downloads official Python if needed so it can run on machines without it.",
      "The stealer gets its target list from C2 rather than its code; targets include 186 browser extensions such as crypto wallets, authenticators and password managers.",
      "Stolen cookies can be used to bypass MFA; the stealer tries to get around App-Bound Encryption by launching a second copy of the browser."
    ],
    "stats": [
      {
        "value": "~6MB",
        "label": "MP4 size, almost all hidden payload"
      },
      {
        "value": "186",
        "label": "browser extensions targeted"
      }
    ],
    "recommendations": [
      "Train users not to paste or run commands requested by 'verification pages'; restrict PowerShell and the Run dialog for standard users.",
      "Monitor downloads and launches of a Python runtime outside approved software deployment, and workstation processes contacting the Telegram API.",
      "Assume media files can carry payloads: analyse downloads by behaviour, not only by file type.",
      "If infection is suspected, revoke sessions and cookies, rotate passwords and cloud keys, and review wallet and authenticator extensions."
    ],
    "why_it_matters": "Hiding the payload in a genuinely playable video and keeping the target list server-side hinder static detection, while theft of cookies, cloud and SSH keys turns an infected home or work PC into an entry point to corporate networks.",
    "source_note": "The Point Wild (Lat61 Threat Intelligence Team) original could not be fetched automatically (Cloudflare protection); the summary is based on detailed Infosecurity Magazine coverage of 9 December 2026 citing research published on 8 December 2026. The research title was reconstructed from the publication URL. No other specialist coverage was found at the time of writing."
  }
});
