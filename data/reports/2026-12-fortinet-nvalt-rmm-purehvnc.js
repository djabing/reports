RDB.add({
  "id": "2026-12-fortinet-nvalt-rmm-purehvnc",
  "vendor": "fortinet",
  "title": "Malicious Customer Complaints Deliver a New RMM Tool and PureHVNC RAT",
  "title_ru": "FortiGuard Labs: фишинг под жалобы клиентов устанавливает новый Python-RMM Nvalt, который доставляет PureHVNC — цели в 46 странах",
  "url": "https://www.fortinet.com/blog/threat-research/malicious-customer-complaints-deliver-a-new-rmm-tool-and-purehvnc-rat",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "phishing",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "фишинг",
    "RMM-инструменты",
    "удалённый доступ",
    "загрузчик",
    "криптокошельки"
  ],
  "sectors": [
    "Промышленность",
    "Ритейл",
    "Наука",
    "НКО и гражданское общество"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "FortiGuard Labs описала оппортунистическую фишинговую кампанию октября–ноября 2026 года: письма от «недовольных клиентов» с PDF ведут на поддельный Google Drive, откуда загружается установщик нового Python-RMM Nvalt. Nvalt по одобрению оператора загружает загрузчик, который через Donut запускает в памяти коммерческий RAT PureHVNC. Адреса жертв найдены у организаций в 46 странах.",
  "summary": "Письмо имитирует жалобу клиента на бракованный товар и обещает счёт и видео дефекта. Вложенный PDF показывает фальшивую ошибку «видео недоступно» и ссылку на поддельный Google Drive (mailgoogle[.]app); в углу PDF обычно указан адрес получателя, взятый с публичных контактов организации. Установщик, маскирующийся под «pdfstudio», показывает приманки — счёт за покупку домена с одинаковыми продавцом и покупателем и ролик с косметикой, — а в фоне кладёт в %LOCALAPPDATA%\\DrivePdfWindows скомпилированный Python-байткод с рантаймом (это и есть Nvalt) и прописывает его в ключ Run. Запуск через Run обеспечивает закрепление, разрывает связь родитель–потомок с установщиком и мешает песочницам, не имитирующим вход пользователя. Nvalt защищён двумя слоями обфускации (Base85, zlib, marshal, цепочка AES/XOR/RC4 с RSA-зашифрованными ключами), регистрирует хост на api[.]nvalt-manager[.]com и выполняет задания только после одобрения оператора, запрашивая разрешение перед каждым и отчитываясь о результатах. Полезная нагрузка — Python-загрузчик, запускающий через Donut в памяти PureHVNC (коммерческий RAT от PureCoder), который собирает данные пользователя, ищет криптокошельки и получает плагины удалённого рабочего стола и управления системой, хранимые в реестре. Найдена также страница входа веб-панели оператора.",
  "key_findings": [
    "Кампания оппортунистическая: адреса жертв совпадают с публичными контактами организаций в 46 странах — НИИ, НКО, производителей и ритейлеров.",
    "Nvalt — ранее не описанный Python-RMM, который в основном работает как загрузчик: скачивает файлы и выполняет команды сервера, запрашивая одобрение оператора перед каждым заданием.",
    "Запуск Nvalt через ключ Run, а не напрямую установщиком, даёт закрепление, разрывает цепочку процессов и позволяет уйти от песочниц без имитации входа пользователя.",
    "Финальная нагрузка — PureHVNC: загрузка в память через Donut, поиск криптокошельков, плагины удалённого рабочего стола (PluginRemoteDesktop.dll) и управления системой (PluginPcOption.dll).",
    "Ключевые индикаторы заражения — журнал %LOCALAPPDATA%\\Nvalt\\PrivateRMM\\Agent.log и ключи реестра HKCU\\SOFTWARE\\Nvalt и HKCU\\Software\\{VictimID}."
  ],
  "stats": [
    {
      "value": "46",
      "label": "стран, где найдены организации-цели"
    },
    {
      "value": "2",
      "label": "плагина PureHVNC получено с C2"
    },
    {
      "value": "Высокий",
      "label": "уровень угрозы для Windows по оценке Fortinet"
    }
  ],
  "actors": [],
  "malware": [
    "Nvalt",
    "PureHVNC",
    "Donut"
  ],
  "cves": [],
  "ttps": [
    "T1566.001",
    "T1204.002",
    "T1547.001",
    "T1027",
    "T1219",
    "T1620",
    "T1071.001"
  ],
  "recommendations": [
    "Проверять PDF-вложения в песочнице и удалять из них активные ссылки; настороженно относиться к «жалобам клиентов» со ссылками на видео в облачных хранилищах.",
    "Искать на хостах Agent.log в %LOCALAPPDATA%\\Nvalt\\PrivateRMM, ключ HKCU\\SOFTWARE\\Nvalt и новые записи в Run, указывающие на Python-рантайм в %LOCALAPPDATA%.",
    "Контролировать и ограничивать запуск несанкционированных RMM-агентов и блокировать опубликованные домены (nvalt-manager[.]com, drivewindows[.]com, mailgoogle[.]app).",
    "Использовать песочницы с имитацией перезагрузки и входа пользователя, чтобы отлавливать нагрузки, стартующие через автозапуск."
  ],
  "why_it_matters": "Злоумышленники всё чаще используют самописные или легитимные RMM-инструменты как промежуточное звено перед RAT; ручное одобрение заданий оператором и запуск через автозапуск снижают заметность цепочки для автоматического анализа, а широкая рассылка по публичным контактам делает целью любую организацию.",
  "source_note": "Выжимка по публикации FortiGuard Labs (автор — Rachael Liao) от 10.12.2026; сверено с заметкой Infosecurity Magazine. Распределение жертв по странам основано на телеметрии и адресах в PDF, полного списка стран нет.",
  "en": {
    "title": "Malicious Customer Complaints Deliver a New RMM Tool and PureHVNC RAT",
    "tldr": "FortiGuard Labs described an opportunistic phishing campaign from October and November 2026: emails from 'unhappy customers' carry PDFs linking to a fake Google Drive that downloads an installer for Nvalt, a new Python RMM tool. Once the operator approves, Nvalt fetches a loader that runs the commercial PureHVNC RAT in memory via Donut. Targeted addresses belong to organisations in 46 countries.",
    "summary": "The email poses as a customer complaint about a defective product and promises an invoice and a video of the defect. The attached PDF shows a fake 'video unavailable' error and a link to a fake Google Drive (mailgoogle[.]app); the recipient's address, taken from the organisation's public contact details, usually appears in the corner of the PDF. The installer, masquerading as 'pdfstudio', shows decoys (an invoice for a domain purchase with the same buyer and seller, and a makeup clip) while dropping compiled Python bytecode and a runtime into %LOCALAPPDATA%\\DrivePdfWindows (this is Nvalt) and registering it in the Run key. Launching via Run provides persistence, breaks the parent-child link to the installer and evades sandboxes that do not simulate a user logon. Nvalt is protected by two obfuscation layers (Base85, zlib, marshal, an AES/XOR/RC4 chain with RSA-encrypted keys), registers the host with api[.]nvalt-manager[.]com and runs jobs only after operator approval, requesting permission before each and reporting results. The payload is a Python loader that runs PureHVNC (a commercial RAT sold by PureCoder) in memory via Donut; it collects user data, searches for crypto wallets and receives remote desktop and system management plugins stored in the registry. Researchers also found the login page of the operator's web panel.",
    "key_findings": [
      "The campaign is opportunistic: victim addresses match public contact details of organisations in 46 countries, including research institutes, NGOs, manufacturers and retailers.",
      "Nvalt is a previously undocumented Python RMM tool that mainly acts as a downloader, fetching files and running server commands and asking the operator for approval before each job.",
      "Launching Nvalt via the Run key rather than directly from the installer provides persistence, breaks the process chain and helps evade sandboxes that do not simulate a logon.",
      "The final payload is PureHVNC: loaded in memory via Donut, it searches for crypto wallets and uses remote desktop (PluginRemoteDesktop.dll) and system management (PluginPcOption.dll) plugins.",
      "Key infection indicators are the log %LOCALAPPDATA%\\Nvalt\\PrivateRMM\\Agent.log and the registry keys HKCU\\SOFTWARE\\Nvalt and HKCU\\Software\\{VictimID}."
    ],
    "stats": [
      {
        "value": "46",
        "label": "countries with targeted organisations"
      },
      {
        "value": "2",
        "label": "PureHVNC plugins received from C2"
      },
      {
        "value": "High",
        "label": "severity for Windows users per Fortinet"
      }
    ],
    "recommendations": [
      "Detonate PDF attachments in a sandbox and strip active links; treat 'customer complaints' linking to videos in cloud storage with suspicion.",
      "Hunt for Agent.log in %LOCALAPPDATA%\\Nvalt\\PrivateRMM, the HKCU\\SOFTWARE\\Nvalt key and new Run entries pointing to a Python runtime in %LOCALAPPDATA%.",
      "Monitor and restrict unauthorised RMM agents and block the published domains (nvalt-manager[.]com, drivewindows[.]com, mailgoogle[.]app).",
      "Use sandboxes that simulate reboots and user logons to catch payloads that start via autorun."
    ],
    "why_it_matters": "Attackers increasingly use custom or legitimate RMM tools as a stepping stone to a RAT; manual operator approval of jobs and autorun-based launch make the chain less visible to automated analysis, while mass mailing to public contacts makes any organisation a target.",
    "source_note": "Summary based on the FortiGuard Labs post by Rachael Liao of 10 December 2026, cross-checked with Infosecurity Magazine coverage. The country spread is based on telemetry and addresses in the PDFs; a full country list was not published."
  }
});
