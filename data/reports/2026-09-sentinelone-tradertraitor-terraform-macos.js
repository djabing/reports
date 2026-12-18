RDB.add({
  "id": "2026-09-sentinelone-tradertraitor-terraform-macos",
  "vendor": "sentinelone",
  "title": "Don't Call Us, We'll Call Your APIs | TraderTraitor Backdoors Resurface on Victim With No Crypto Ties",
  "title_ru": "SentinelLABS: бэкдоры TraderTraitor из взлома LayerZero найдены у ИТ-компании без связи с криптовалютой — заражение через поддельные тестовые задания с Terraform",
  "url": "https://www.sentinelone.com/labs/dont-call-us-well-call-your-apis-tradertraitor-backdoors-resurface-on-victim-with-no-crypto-ties/",
  "pdf_url": "",
  "published": "2026-09-18",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "КНДР",
    "поддельные собеседования",
    "цепочка поставок ПО",
    "macOS",
    "бэкдоры",
    "Terraform"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Криптовалюта"
  ],
  "regions": [
    "Индия",
    "Глобально"
  ],
  "actors": [
    "TraderTraitor (UNC4899, Jade Sleet)"
  ],
  "malware": [
    "FLATROOF",
    "ROOFDECK"
  ],
  "cves": [],
  "ttps": [
    "T1566.003",
    "T1195.001",
    "T1204.002",
    "T1553.001",
    "T1543.001",
    "T1102",
    "T1555.001",
    "T1115",
    "T1070.004",
    "T1036.005"
  ],
  "tldr": "SentinelOne нашла в своей телеметрии вторую жертву macOS-бэкдоров FLATROOF и ROOFDECK, которые северокорейская группа TraderTraitor применила при взломе LayerZero Labs (кража 292 млн долларов у KelpDAO). Новой жертвой оказался DevOps-инженер индийского ИТ-сервисного провайдера, не связанного с криптовалютой; доставка идёт через «тестовые задания» с подменённым .terraform.lock.hcl.",
  "summary": "TraderTraitor (UNC4899, Jade Sleet) связывается с соискателями из DevOps и финтеха под видом работодателя и даёт репозиторий с инфраструктурным проектом; файл блокировки Terraform указывает на поддельный реестр провайдеров (registry.hashicorp-aws[.]com, .io и registry.hashicorp-terraform[.]io), и terraform init скачивает и запускает вредоносный провайдер. SentinelLABS нашла дополнительные репозитории-приманки (Northwind, Novacart). На MacBook жертвы бэкдоры лежали с 18 марта и запустились 29 марта, когда инженер открыл рабочее пространство в Cursor; маяки шли только при запущенном Cursor. FLATROOF снимает атрибут карантина Gatekeeper и собирает данные браузеров, историю терминала и копию login.keychain-db с выгрузкой через Telegram; ROOFDECK на Rust получает адрес C2 из профиля в сети Nostr, проверяет подпись команд RSA и реализует оболочку, прокси, работу с буфером обмена и самообновление. 20 апреля, через день после публичного заявления LayerZero, атакующие поставили версию ROOFDECK без символов и удалили старые импланты; маяки продолжались до 1 июня. По оценке SentinelOne, жертва оказалась недостаточно ценной для продолжения операции.",
  "key_findings": [
    "TraderTraitor расширяет круг жертв за пределы криптоотрасли: целью может стать любой инженер с доступом к облаку и исходному коду.",
    "Поддельный реестр провайдеров в .terraform.lock.hcl превращает terraform init в запуск вредоносного кода.",
    "ROOFDECK получает адрес C2 через профиль Nostr и исполняет только команды, подписанные ключом оператора.",
    "Импланты запускались и работали в связке с IDE Cursor, маскируясь под процессы --type=renderer.",
    "После публичного раскрытия взлома LayerZero атакующие оперативно обновили бэкдор и подчистили следы."
  ],
  "stats": [
    {
      "value": "292 млн долларов",
      "label": "похищено у KelpDAO при взломе LayerZero, связанном с теми же бэкдорами"
    },
    {
      "value": "3",
      "label": "поддельных домена реестра провайдеров Terraform"
    },
    {
      "value": "29 марта – 1 июня 2026",
      "label": "период активности бэкдоров у новой жертвы"
    }
  ],
  "recommendations": [
    "Выделить инженеров с облачными правами и доступом к исходному коду в группу усиленного мониторинга конечных точек.",
    "Отслеживать неподписанные бинарники в домашних каталогах и дочерние процессы IDE, не являющиеся её компонентами.",
    "Запретить использование рабочих машин для внешних собеседований и тестовых заданий.",
    "Перед terraform init проверять, что реестры провайдеров в lock-файле принадлежат официальному registry.terraform.io."
  ],
  "why_it_matters": "Схема «поддельных собеседований» КНДР бьёт по рабочим станциям разработчиков, которые дают прямой путь в облако и CI/CD, а значит, под угрозой оказываются и компании вне криптоотрасли.",
  "source_note": "Блог SentinelLABS, 18.09.2026, опубликован вместе с докладом на LABScon 2026; при участии Google/Mandiant. Сведения о LayerZero — по отчёту LayerZero Labs.",
  "en": {
    "tldr": "SentinelOne found in its telemetry a second victim of the FLATROOF and ROOFDECK macOS backdoors that North Korea's TraderTraitor used in the LayerZero Labs breach (292 million dollars stolen from KelpDAO). The new victim was a DevOps engineer at an Indian IT services provider with no crypto ties; delivery uses 'coding tests' with a tampered .terraform.lock.hcl.",
    "summary": "TraderTraitor (UNC4899, Jade Sleet) approaches DevOps and fintech job seekers posing as an employer and hands over an infrastructure project repository; the Terraform lock file points to a fake provider registry (registry.hashicorp-aws[.]com, .io and registry.hashicorp-terraform[.]io), so terraform init downloads and runs a malicious provider. SentinelLABS found more lure repositories (Northwind, Novacart). On the victim's MacBook the backdoors were on disk from 18 March and launched on 29 March when the engineer opened a workspace in Cursor; beaconing occurred only while Cursor ran. FLATROOF strips the Gatekeeper quarantine attribute and collects browser data, terminal history and a copy of login.keychain-db, exfiltrating via Telegram; the Rust-based ROOFDECK resolves its C2 from a Nostr profile, verifies RSA-signed commands and offers a shell, proxying, clipboard access and self-update. On 20 April, a day after LayerZero's public statement, the attackers deployed a stripped ROOFDECK and deleted the old implants; beaconing continued until 1 June. SentinelOne assesses the victim proved not valuable enough to sustain the operation.",
    "key_findings": [
      "TraderTraitor is widening its victim pool beyond crypto: any engineer with cloud and source code access can be a target.",
      "A fake provider registry in .terraform.lock.hcl turns terraform init into malicious code execution.",
      "ROOFDECK resolves its C2 via a Nostr profile and only executes commands signed with the operator's key.",
      "The implants launched and ran alongside the Cursor IDE, masquerading as --type=renderer processes.",
      "After the LayerZero breach was disclosed, the attackers quickly updated the backdoor and cleaned up."
    ],
    "stats": [
      {
        "value": "292 million dollars",
        "label": "stolen from KelpDAO in the LayerZero breach tied to the same backdoors"
      },
      {
        "value": "3",
        "label": "fake Terraform provider registry domains"
      },
      {
        "value": "29 Mar – 1 Jun 2026",
        "label": "backdoor activity window at the new victim"
      }
    ],
    "recommendations": [
      "Treat engineers with cloud permissions and source control access as a sensitive group for endpoint monitoring.",
      "Watch for unsigned binaries in home directories and IDE child processes that are not IDE components.",
      "Prohibit using work machines for external job interviews and take-home tests.",
      "Before terraform init, check that provider registries in the lock file belong to the official registry.terraform.io."
    ],
    "why_it_matters": "North Korea's fake-interview scheme hits developer workstations that lead straight into cloud and CI/CD, putting companies outside the crypto sector at risk too.",
    "source_note": "SentinelLABS blog, 18 Sep 2026, published with a LABScon 2026 talk; with input from Google/Mandiant. LayerZero details come from LayerZero Labs' report."
  }
});
