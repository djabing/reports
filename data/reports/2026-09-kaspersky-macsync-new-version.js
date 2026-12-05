RDB.add({
  "id": "2026-09-kaspersky-macsync-new-version",
  "vendor": "kaspersky-securelist",
  "title": "MacSync under the microscope: new delivery methods and a new payload",
  "title_ru": "MacSync под микроскопом: новые способы доставки и новая нагрузка",
  "url": "https://securelist.com/macsync-new-version/121383/",
  "pdf_url": "",
  "published": "2026-09-24",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "macOS",
    "инфостилер",
    "бэкдор",
    "MaaS",
    "Криптовалюта",
    "iCloud"
  ],
  "sectors": [
    "Частные пользователи",
    "Криптовалюта",
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Kaspersky описала новую цепочку заражения macOS-стилера MacSync (MaaS, ранее Mac.c), замеченную в сентябре 2026 г.: скриптовые дропперы заменены бинарными, основная нагрузка переписана на Objective-C и Swift, следующий этап доставляется через публичный календарь iCloud, а бэкдор закрепляется даже через Git-хуки.",
  "summary": "MacSync — быстро развивающееся семейство крипто- и инфостилеров для macOS, распространяемое по модели «вредонос как услуга». Новая версия начинает заражение с DMG-образов фейковых приложений (например, несуществующего криптокошелька Toria). Загрузчик снимает атрибут карантина, расшифровывает URL из оверлея; в одном образце ссылка вела на публичный календарь iCloud, а вредоносные команды были спрятаны в поле DESCRIPTION события и выполнялись через zsh. Далее цепочка дропперов с проверкой на виртуальную машину и защитой от отладки, AES-шифрование и собственная утилита pkgunpack с обменом ключами Curve25519 для расшифровки модулей. Стилер на Swift запрашивает пароль администратора через окно под видом системного, проверяет его через PAM API (техника, впервые замеченная в июле 2026 г. у Pam Stealer) и собирает данные браузеров, криптокошельков, Telegram, связку ключей, конфигурации SSH, AWS, Kubernetes и Git, историю команд. Бэкдор на Objective-C закрепляется через LaunchAgent, .zshrc и глобальные Git-хуки, а команды получает в виде AppleScript.",
  "key_findings": [
    "Разработчики MacSync заменили скриптовые дропперы бинарными, а основные модули теперь написаны на Objective-C и Swift.",
    "Для доставки следующего этапа злоумышленники использовали публичный календарь iCloud: команды спрятаны в описании события.",
    "Стилер проверяет пароль пользователя через PAM API — новая для macOS-вредоносов техника, которая, по оценке экспертов, будет распространяться.",
    "Похищаются данные браузеров и криптокошельков, Telegram, связка ключей, а также конфигурации SSH, AWS, Kubernetes и Git — риск и для разработчиков.",
    "Бэкдор закрепляется через LaunchAgent, .zshrc и глобальные Git-хуки и подавляет системные уведомления о новых агентах автозапуска."
  ],
  "stats": [
    {
      "value": "сентябрь 2026",
      "label": "первое обнаружение новой цепочки"
    },
    {
      "value": "90 МБ",
      "label": "размер частей при выгрузке украденных данных"
    },
    {
      "value": "3",
      "label": "способа закрепления бэкдора (LaunchAgent, .zshrc, Git-хуки)"
    }
  ],
  "actors": [],
  "malware": [
    "MacSync",
    "Mac.c",
    "AMOS",
    "Pam Stealer"
  ],
  "cves": [],
  "ttps": [
    {
      "id": "T1204.002",
      "name": "User Execution: Malicious File"
    },
    {
      "id": "T1553.001",
      "name": "Subvert Trust Controls: Gatekeeper Bypass"
    },
    {
      "id": "T1056.002",
      "name": "Input Capture: GUI Input Capture"
    },
    {
      "id": "T1555.001",
      "name": "Credentials from Password Stores: Keychain"
    },
    {
      "id": "T1543.001",
      "name": "Create or Modify System Process: Launch Agent"
    },
    {
      "id": "T1546.004",
      "name": "Event Triggered Execution: Unix Shell Configuration Modification"
    }
  ],
  "recommendations": [
    "Устанавливать приложения для macOS только из App Store и с официальных сайтов разработчиков, не запускать «взломанные» версии.",
    "Не вводить пароль администратора в окна, появившиеся после запуска неизвестного приложения.",
    "Проверять .zshrc, глобальные Git-хуки и LaunchAgents на посторонние команды; хранить ключи облаков и SSH вне незащищённых конфигураций.",
    "Использовать защитное решение для macOS и блокировать индикаторы из отчёта."
  ],
  "why_it_matters": "macOS-стилеры по модели MaaS быстро усложняются и всё чаще охотятся за ключами разработчиков и облаков, а злоупотребление iCloud и Git-хуками затрудняет обнаружение.",
  "source_note": "Выжимка по первоисточнику — статье Kaspersky на Securelist от 24.09.2026 (Malware descriptions); пресс-релиз Kaspersky о новой версии MacSync датирован 17.09.2026. Масштаб заражений в публикации не указан.",
  "en": {
    "tldr": "Kaspersky described a new infection chain of the macOS stealer MacSync (MaaS, formerly Mac.c), seen in September 2026: script droppers were replaced with binary ones, the main payload was rewritten in Objective-C and Swift, the next stage was delivered via a public iCloud calendar, and the backdoor even persists through Git hooks.",
    "summary": "MacSync is a rapidly evolving family of crypto and info stealers for macOS sold as malware-as-a-service. The new version starts with DMG images of fake apps (for example, a non-existent crypto wallet called Toria). The loader strips the quarantine attribute and decrypts a URL from its overlay; in one sample the link pointed to a public iCloud calendar, with malicious commands hidden in the event DESCRIPTION field and executed via zsh. A chain of droppers with VM checks and anti-debugging follows, using AES encryption and a custom pkgunpack utility with Curve25519 key exchange to decrypt modules. The Swift stealer asks for the administrator password via a fake system-style window, verifies it through the PAM API (a technique first seen in July 2026 in Pam Stealer) and collects browser data, crypto wallets, Telegram, the keychain, SSH, AWS, Kubernetes and Git configurations and command history. The Objective-C backdoor persists via a LaunchAgent, .zshrc and global Git hooks and receives commands as AppleScript.",
    "key_findings": [
      "MacSync developers replaced script droppers with binary ones, and the main modules are now written in Objective-C and Swift.",
      "The attackers used a public iCloud calendar to deliver the next stage, hiding commands in the event description.",
      "The stealer verifies the user's password through the PAM API — a technique new to macOS malware that experts expect to spread.",
      "It steals browser and crypto wallet data, Telegram, the keychain and SSH, AWS, Kubernetes and Git configurations — a risk for developers too.",
      "The backdoor persists via a LaunchAgent, .zshrc and global Git hooks and suppresses system notifications about new launch agents."
    ],
    "stats": [
      {
        "value": "September 2026",
        "label": "first detection of the new chain"
      },
      {
        "value": "90 MB",
        "label": "chunk size for uploading stolen data"
      },
      {
        "value": "3",
        "label": "backdoor persistence methods (LaunchAgent, .zshrc, Git hooks)"
      }
    ],
    "recommendations": [
      "Install macOS apps only from the App Store and official developer sites; do not run cracked versions.",
      "Do not enter the administrator password into windows that appear after launching an unknown app.",
      "Check .zshrc, global Git hooks and LaunchAgents for foreign commands; keep cloud and SSH keys out of unprotected configs.",
      "Use a macOS security solution and block the report's indicators."
    ],
    "why_it_matters": "MaaS macOS stealers are quickly becoming more sophisticated and increasingly hunt for developer and cloud keys, while abuse of iCloud and Git hooks makes detection harder.",
    "source_note": "Summary based on the primary source — Kaspersky's Securelist article of 24 Sep 2026 (Malware descriptions); Kaspersky's press release on the new MacSync version is dated 17 Sep 2026. The scale of infections is not given."
  }
});
