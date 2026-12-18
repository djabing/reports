RDB.add({
  "id": "2026-12-pt-amnesiagorat",
  "vendor": "pt",
  "title": "Amnesia — старое имя, новый RAT",
  "title_ru": "PT ESC: AmnesiaGoRAT — новый Go-RAT с HVNC и криптоклиппером распространяется через ярлыки .pdf.lnk под видом бухгалтерских сверок",
  "url": "https://habr.com/ru/companies/pt/articles/1119130/",
  "pdf_url": "",
  "published": "2026-12-16",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "other",
  "lang": "ru",
  "importance": 1,
  "tier": "case",
  "tags": [
    "RAT",
    "стилеры",
    "HVNC",
    "криптовалюта",
    "LNK"
  ],
  "sectors": [
    "Все отрасли",
    "Потребители"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [
    "PT_ESC_TI_2982"
  ],
  "malware": [
    "AmnesiaGoRAT",
    "Amnesia Premium Control Panel"
  ],
  "cves": [],
  "ttps": [
    "T1204.002",
    "T1036.007",
    "T1547.001",
    "T1555.003",
    "T1539",
    "T1115",
    "T1564.003",
    "T1105",
    "T1059.007"
  ],
  "tldr": "Киберразведка Positive Technologies в ноябре 2026 года выявила ранее не описанный RAT для Windows под брендом Amnesia: основной агент на Go сочетает кражу данных Chromium и криптокошельков с удалённым управлением, а вспомогательный модуль на C добавляет скрытый рабочий стол (HVNC) и криптоклиппер. Распространение идёт через ярлыки с двойным расширением .pdf.lnk под видом бухгалтерских сверок и сканов, есть и англоязычная ветка.",
  "summary": "Цепочка начинается с файла вроде сверка_20.11.2026.pdf.lnk, который загружает RC4-дроппер; тот извлекает полезную нагрузку из PE overlay и запускает агента, устанавливающегося как identitycrl.exe в %APPDATA%\\Microsoft\\IdentityCRL с автозапуском через ключ Run. Альтернативные загрузчики на C (WinINet) и JScript (через curl.exe) получают агента с сервера. Go-агент (Go 1.26.8, проект goagent, Gorilla WebSocket) содержит модули сбора данных браузеров, работы с App-Bound Encryption Chromium, клонирования профилей и сессий, поиска криптокошельков и BIP39-фраз в памяти, файлового менеджера, удалённой оболочки и наблюдения за пользователем. HVNC Helper создаёт скрытый рабочий стол и подменяет адреса Bitcoin, Ethereum и Tron в буфере обмена. Управление идёт через WebSocket и панель Amnesia Premium Control Panel. PT связывает активность с финансово мотивированным кластером PT_ESC_TI_2982 и считает AmnesiaGoRAT самостоятельным инструментом, не связанным с одноимёнными Amnesia RAT и AmnesiaStealer.",
  "key_findings": [
    "AmnesiaGoRAT объединяет функции стилера и интерактивного RAT: браузерные данные, кошельки, сид-фразы, файлы, камера, микрофон, удалённая оболочка.",
    "Приманки — ярлыки .pdf.lnk под видом бухгалтерских сверок и сканов; англоязычная ветка распространялась через Google Share.",
    "Вспомогательный модуль на C даёт скрытый рабочий стол и криптоклиппер для адресов BTC, ETH и TRX.",
    "Кластер PT_ESC_TI_2982 финансово мотивирован и, вероятно, использует похищенные авторизованные сессии."
  ],
  "stats": [
    {
      "value": "ноябрь 2026",
      "label": "выявление ранее не описанного ВПО"
    },
    {
      "value": "3",
      "label": "криптовалюты, адреса которых подменяет клиппер (BTC, ETH, TRX)"
    },
    {
      "value": "10",
      "label": "файловых IOC в публикации"
    }
  ],
  "recommendations": [
    "Блокировать или помечать вложения и архивы с ярлыками .lnk, особенно с двойными расширениями.",
    "Отслеживать новые записи автозапуска в ключе Run и исполняемые файлы в %APPDATA% с именами, похожими на компоненты Microsoft.",
    "Использовать опубликованные IOC для поиска следов заражения и защищать браузерные сессии и криптокошельки."
  ],
  "why_it_matters": "Сочетание стилера, HVNC и клиппера позволяет не только красть данные, но и действовать от имени пользователя в его авторизованных сессиях, а бухгалтерские приманки нацелены на корпоративных сотрудников.",
  "source_note": "Исследование группы киберразведки Positive Technologies (Александр Бадаев) на Хабре от 16.12.2026 с IOC.",
  "en": {
    "title": "Amnesia: an old name, a new RAT",
    "tldr": "Positive Technologies threat intelligence found a previously undescribed Windows RAT under the Amnesia brand in November 2026: the main Go agent combines theft of Chromium data and crypto wallets with remote control, while a helper module in C adds a hidden desktop (HVNC) and a crypto clipper. It spreads via double-extension .pdf.lnk shortcuts posing as accounting reconciliations and scans, with an English-language branch as well.",
    "summary": "The chain starts with a file such as a reconciliation-themed .pdf.lnk that downloads an RC4 dropper; it extracts the payload from the PE overlay and runs the agent, which installs itself as identitycrl.exe in %APPDATA%\\Microsoft\\IdentityCRL with autostart via a Run key. Alternative loaders in C (WinINet) and JScript (via curl.exe) fetch the agent from a server. The Go agent (Go 1.26.8, project goagent, Gorilla WebSocket) includes modules for browser data collection, Chromium App-Bound Encryption, profile and session cloning, searching memory for crypto wallets and BIP39 phrases, file management, a remote shell and user surveillance. The HVNC Helper creates a hidden desktop and swaps Bitcoin, Ethereum and Tron addresses in the clipboard. Control runs over WebSocket and the Amnesia Premium Control Panel. PT attributes the activity to the financially motivated cluster PT_ESC_TI_2982 and considers AmnesiaGoRAT a standalone tool unrelated to the earlier Amnesia RAT and AmnesiaStealer.",
    "key_findings": [
      "AmnesiaGoRAT combines stealer and interactive RAT functions: browser data, wallets, seed phrases, files, camera, microphone and a remote shell.",
      "Lures are .pdf.lnk shortcuts posing as accounting reconciliations and scans; an English-language branch was distributed via Google Share.",
      "A helper module in C provides a hidden desktop and a clipper for BTC, ETH and TRX addresses.",
      "The PT_ESC_TI_2982 cluster is financially motivated and likely abuses stolen authenticated sessions."
    ],
    "stats": [
      {
        "value": "November 2026",
        "label": "discovery of the previously undescribed malware"
      },
      {
        "value": "3",
        "label": "cryptocurrencies whose addresses the clipper swaps (BTC, ETH, TRX)"
      },
      {
        "value": "10",
        "label": "file IOCs in the publication"
      }
    ],
    "recommendations": [
      "Block or flag attachments and archives containing .lnk shortcuts, especially with double extensions.",
      "Monitor new Run key autostart entries and executables in %APPDATA% with Microsoft-like names.",
      "Use the published IOCs to hunt for infections and protect browser sessions and crypto wallets."
    ],
    "why_it_matters": "Combining a stealer, HVNC and a clipper lets attackers not only steal data but act as the user in authenticated sessions, and accounting lures target corporate staff.",
    "source_note": "Positive Technologies threat intelligence research (Alexander Badaev) on Habr, 16 Dec 2026, with IOCs."
  }
});
