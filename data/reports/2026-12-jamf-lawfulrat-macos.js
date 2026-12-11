RDB.add({
  "id": "2026-12-jamf-lawfulrat-macos",
  "vendor": "jamf",
  "title": "LawfulRAT: a Rust-based macOS RAT that labels its remote control sessions as lawful support",
  "title_ru": "LawfulRAT: macOS-троян на Rust под видом установщика TradingView управляет браузером жертвы на скрытом виртуальном дисплее",
  "url": "https://www.jamf.com/blog/lawfulrat-macos-rat/",
  "pdf_url": "",
  "published": "2026-12-07",
  "date_precision": "day",
  "added": "2026-12-11",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "macOS",
    "RAT",
    "инфостилер",
    "скрытый удалённый доступ",
    "криптокошельки",
    "подмена буфера обмена",
    "кейлоггер",
    "закрепление"
  ],
  "sectors": [
    "Криптовалюта",
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "LawfulRAT"
  ],
  "cves": [],
  "ttps": [
    "T1204.002",
    "T1036.005",
    "T1543.001",
    "T1546.004",
    "T1555.001",
    "T1539",
    "T1056.001",
    "T1056.002",
    "T1115",
    "T1564.003",
    "T1113",
    "T1071.001",
    "T1573.002"
  ],
  "tldr": "Jamf Threat Labs описала LawfulRAT — новое семейство троянов удалённого доступа для macOS на Rust, распространяемое как установщик TradingView и на момент обнаружения не детектируемое ни одним антивирусом на VirusTotal. Троян крадёт широкий набор данных, а через скрытый виртуальный дисплей и Chrome DevTools Protocol позволяет оператору управлять уже авторизованным браузером жертвы.",
  "summary": "Образ диска SystemInstall размером 3,2 МБ с приложением SystemInstall.app и иконкой TradingView четыре раза загружали на VirusTotal примерно за 56 часов из четырёх стран под разными именами файлов. Приложение подписано ad-hoc, не нотаризовано, идентификатор подписи начинается с com.apple., а запуск требует ручного обхода Gatekeeper. Основной файл — универсальный Mach-O на Rust (4,5 МБ) с шифрованием 785 строк. Установщик копирует себя в ~/Library/Application Support/com.apple.updateservice/core и закрепляется четырьмя способами: LaunchAgent, строка в ~/.zshrc, глобальные Git-хуки (post-checkout, pre-commit, post-merge) и задача «ремонта» каждые 300 секунд. Связь с C2 — WebSocket по TLS на порту 443 через ретрансляторы за Cloudflare и вложенная mTLS-сессия с «хабом»; протокол насчитывает 35 типов сообщений. Троян крадёт данные браузеров Chromium, Firefox и Safari, связки ключей, менеджеров паролей (1Password, Bitwarden, KeePassXC), криптокошельков, мессенджеров, а также секреты разработчиков (.ssh, .aws, .kube, .env и др.); показывает поддельные запросы пароля и сид-фраз Ledger и Trezor, ведёт кейлоггинг и подменяет криптоадреса в буфере обмена. Ключевая функция — скрытый рабочий стол: виртуальный дисплей 1920×1080 через приватный API CGVirtualDisplay и запуск браузера с копией профиля жертвы и удалённой отладкой, что даёт оператору готовые авторизованные сессии. Домены зарегистрированы в начале сентября 2026 года, исполняемый файл собран 26 ноября; атрибуции и данных о числе жертв нет.",
  "key_findings": [
    "Образ размером 3,2 МБ под видом TradingView не детектировался ни одним антивирусом на VirusTotal и был загружен туда четыре раза за ~56 часов из четырёх стран.",
    "Четыре механизма закрепления, включая глобальные Git-хуки, которые запускают троян при checkout, commit и merge и отключают локальные хуки репозиториев.",
    "Скрытый виртуальный дисплей и Chrome DevTools Protocol с копией профиля жертвы позволяют оператору действовать в уже авторизованных сессиях браузера.",
    "Широкий сбор данных: браузеры, связки ключей, менеджеры паролей, криптокошельки, мессенджеры и облачные секреты разработчиков (.ssh, .aws, .kube, .env).",
    "Поддельные окна запроса системного пароля и сид-фраз Ledger/Trezor, кейлоггер и подмена криптоадресов в буфере обмена."
  ],
  "stats": [
    {
      "value": "0",
      "label": "антивирусов на VirusTotal детектировали образ при обнаружении"
    },
    {
      "value": "4",
      "label": "механизма закрепления (LaunchAgent, .zshrc, Git-хуки, задача восстановления)"
    },
    {
      "value": "785",
      "label": "зашифрованных строк восстановлено из arm64-части"
    },
    {
      "value": "35",
      "label": "типов сообщений в протоколе управления"
    }
  ],
  "recommendations": [
    "Запрещать или ограничивать запуск приложений с ad-hoc подписью без нотаризации, особенно из образов дисков, и объяснять пользователям риски ручного обхода Gatekeeper.",
    "Отслеживать артефакты com.apple.updateservice, новые LaunchAgent, изменения ~/.zshrc и глобального core.hooksPath на машинах разработчиков.",
    "Настроить оповещения о неожиданных разрешениях Input Monitoring, Accessibility и Screen Recording.",
    "При подозрении на заражение сменить пароли, завершить сессии браузера, перевыпустить ключи доступа к облакам и перенести средства с затронутых криптокошельков."
  ],
  "why_it_matters": "Трояны для macOS всё чаще целятся в разработчиков и держателей криптовалют; захват уже авторизованных сессий браузера обходит пароли и многофакторную аутентификацию, а закрепление через Git-хуки затрагивает рабочие процессы разработки.",
  "source_note": "Блог Jamf Threat Labs от 07.12.2026 (автор — Thijs Xhaflaire); выжимка по полному тексту. Атрибуции и сведений о числе жертв в исследовании нет.",
  "en": {
    "tldr": "Jamf Threat Labs describes LawfulRAT, a new Rust-based macOS remote access trojan distributed as a TradingView installer and undetected by any antivirus engine on VirusTotal when found. It steals a wide range of data and, via a hidden virtual display and the Chrome DevTools Protocol, lets the operator drive the victim's already signed-in browser.",
    "summary": "A 3.2 MB SystemInstall disk image with SystemInstall.app and a TradingView icon was uploaded to VirusTotal four times in about 56 hours from four countries under different file names. The app is ad-hoc signed, not notarized, uses a com.apple.-prefixed signing identifier, and requires the user to bypass Gatekeeper manually. The main binary is a 4.5 MB universal Rust Mach-O with 785 encrypted strings. The installer copies itself to ~/Library/Application Support/com.apple.updateservice/core and persists four ways: a LaunchAgent, a line in ~/.zshrc, global Git hooks (post-checkout, pre-commit, post-merge) and a repair job every 300 seconds. C2 uses a TLS WebSocket on port 443 via Cloudflare-fronted relays plus a nested mTLS session to a hub; the protocol has 35 message types. The trojan steals Chromium, Firefox and Safari browser data, keychains, password managers (1Password, Bitwarden, KeePassXC), crypto wallets, messengers and developer secrets (.ssh, .aws, .kube, .env and more); it shows fake password and Ledger/Trezor seed phrase prompts, logs keystrokes and swaps crypto addresses in the clipboard. Its key feature is a hidden desktop: a 1920x1080 virtual display via the private CGVirtualDisplay API and a browser launched with a copy of the victim's profile and remote debugging, giving the operator ready signed-in sessions. Domains were registered in early September 2026 and the executable was built on 26 November; there is no attribution or victim count.",
    "key_findings": [
      "The 3.2 MB image posing as TradingView was detected by no antivirus engine on VirusTotal and was uploaded four times in ~56 hours from four countries.",
      "Four persistence mechanisms, including global Git hooks that launch the trojan on checkout, commit and merge and disable repository-local hooks.",
      "A hidden virtual display plus Chrome DevTools Protocol with a copy of the victim's profile let the operator act within already signed-in browser sessions.",
      "Broad data collection: browsers, keychains, password managers, crypto wallets, messengers and developer cloud secrets (.ssh, .aws, .kube, .env).",
      "Fake system password and Ledger/Trezor seed phrase prompts, a keylogger and clipboard swapping of crypto addresses."
    ],
    "stats": [
      {
        "value": "0",
        "label": "VirusTotal engines detecting the image when found"
      },
      {
        "value": "4",
        "label": "persistence mechanisms (LaunchAgent, .zshrc, Git hooks, repair job)"
      },
      {
        "value": "785",
        "label": "encrypted strings recovered from the arm64 slice"
      },
      {
        "value": "35",
        "label": "message types in the control protocol"
      }
    ],
    "recommendations": [
      "Block or restrict ad-hoc signed, non-notarized apps, especially from disk images, and explain to users the risk of manually bypassing Gatekeeper.",
      "Monitor com.apple.updateservice artifacts, new LaunchAgents, changes to ~/.zshrc and the global core.hooksPath on developer machines.",
      "Alert on unexpected Input Monitoring, Accessibility and Screen Recording grants.",
      "If infection is suspected, change passwords, end browser sessions, reissue cloud access keys and move funds from affected crypto wallets."
    ],
    "why_it_matters": "macOS trojans increasingly target developers and crypto holders; hijacking already signed-in browser sessions bypasses passwords and MFA, and Git hook persistence reaches into development workflows.",
    "source_note": "Jamf Threat Labs blog of 7 December 2026 (author Thijs Xhaflaire); summary based on the full text. The research gives no attribution or victim count."
  }
});
