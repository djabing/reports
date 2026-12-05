RDB.add({
  "id": "2026-12-microsoft-softwareok-supply-chain",
  "vendor": "microsoft",
  "title": "Unpacking the SoftwareOK attack chain: A Python RAT and native backdoor",
  "title_ru": "Microsoft: атака на цепочку поставок SoftwareOK — троянизированные Q-Dir и DesktopOK доставляли Python-RAT и нативный бэкдор",
  "url": "https://www.microsoft.com/en-us/security/blog/2026/12/02/unpacking-the-softwareok-attack-chain-a-python-rat-and-native-backdoor/",
  "pdf_url": "",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "цепочка поставок ПО",
    "RAT",
    "бэкдор",
    "Python",
    "менеджеры пакетов"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Злоумышленники подменили установщики и обновления утилит Q-Dir и DesktopOK на официальном канале загрузки SoftwareOK. Троянизированные пакеты через менеджеры пакетов и системы развёртывания ставили Python-RAT DeviceSync, а на части устройств — отдельный нативный бэкдор с плагинами; Microsoft атрибуцию не даёт.",
  "summary": "Исполнение зафиксировано после обновления Q-Dir до 12.83.0 через менеджер пакетов; старый апдейтер тоже скачивал подменённую сборку, а в управляемых развёртываниях пакет запускался без участия пользователя. Установщик запускает настоящую утилиту для маскировки, скачивает 7zr.exe и архив с 64-битным Python 3.9 и скриптами агента в C:\\ProgramData\\Microsoft\\DeviceSync\\b2, закрепляется через ключ Run и задачу планировщика. RAT (представляется как VmBaseTool 5.17.6) работает через WebSocket (ws:// без TLS, сообщения AES-GCM): выполнение команд и Python-кода, файлы, скриншоты, ретрансляция; замечены поиски ИИ/ML-пакетов (ollama, vllm, langchain, mlflow). Нативный бэкдор (winhost.exe и др.) держит собственный C2 и выполняет плагины в дочернем процессе KKKD.PluginHost через именованный канал. Удаление утилиты не удаляет вредоносные компоненты. Механизм компрометации у вендора не установлен.",
  "key_findings": [
    "Подменены установщики и апдейтеры Q-Dir и DesktopOK на официальном канале SoftwareOK; опубликованы хэши 10 троянизированных бинарников Q-Dir и 8 — DesktopOK.",
    "Распространение шло также через менеджеры пакетов, системы развёртывания ПО и портативные копии в общих папках и репозиториях.",
    "Python-RAT DeviceSync закрепляется через Run-ключ и задачу \\UPnp\\MicrosoftEdge_dcntel и переживает удаление утилиты.",
    "Операторы искали на устройствах ИИ/ML-компоненты (ollama, vllm, langchain, mlflow).",
    "На части устройств установлен второй, нативный бэкдор с плагинной архитектурой и отдельной инфраструктурой C2."
  ],
  "stats": [
    {
      "value": "12.83.0",
      "label": "версия Q-Dir в заражённом обновлении"
    },
    {
      "value": "18",
      "label": "троянизированных бинарников Q-Dir и DesktopOK"
    },
    {
      "value": "2",
      "label": "независимых бэкдора в цепочке"
    }
  ],
  "actors": [],
  "malware": [
    "DeviceSync"
  ],
  "cves": [],
  "ttps": [
    "T1195.002",
    "T1059.006",
    "T1059.001",
    "T1547.001",
    "T1053.005",
    "T1518",
    "T1071.001",
    "T1105",
    "T1559"
  ],
  "recommendations": [
    "Изъять затронутые установщики и портативные копии из шар, зеркал, кэшей и процессов обновления; проверять внешний исполняемый файл, а не только распакованную утилиту.",
    "Ограничить запуск неутверждённых установщиков и портативных интерпретаторов в доступных на запись каталогах (App Control/аналоги).",
    "Провести охоту по артефактам (Python-рантайм в ProgramData, Run-значение, задача планировщика, соединения с C2) и изолировать устройства с подтверждённым бэкдором.",
    "Удалять оба бэкдора отдельно либо пересобирать систему из доверенного образа; при подтверждённой утечке — сменить учётные данные."
  ],
  "why_it_matters": "Компрометация легитимного канала обновлений нишевых утилит доходит до корпоративных устройств через менеджеры пакетов без участия пользователя — это напоминание о необходимости контроля стороннего ПО и источников обновлений.",
  "source_note": "Выжимка по оригинальной публикации Microsoft Security Blog (02.12.2026; данные расследования на 09.11.2026). Число пострадавших, отрасли и регионы в отчёте не указаны.",
  "en": {
    "tldr": "Attackers tampered with installers and updates for the Q-Dir and DesktopOK utilities on SoftwareOK's official download channel. Trojanised packages delivered via package managers and deployment systems installed the DeviceSync Python RAT and, on some devices, a separate native backdoor with plugins; Microsoft gives no attribution.",
    "summary": "Execution was observed after a package-manager update to Q-Dir 12.83.0; an older updater also fetched the tampered build, and in managed deployments the package ran without user interaction. The installer launches the genuine utility as cover, downloads 7zr.exe and an archive with a 64-bit Python 3.9 runtime and agent scripts into C:\\ProgramData\\Microsoft\\DeviceSync\\b2, and persists via a Run key and a scheduled task. The RAT (identifying as VmBaseTool 5.17.6) uses WebSocket (ws:// without TLS, AES-GCM messages): command and Python execution, file operations, screenshots and relaying; searches for AI/ML packages (ollama, vllm, langchain, mlflow) were observed. The native backdoor (winhost.exe and others) keeps its own C2 and runs plugins in a KKKD.PluginHost child process over a named pipe. Removing the utility does not remove the malware. How the vendor channel was compromised is unconfirmed.",
    "key_findings": [
      "Installers and updaters for Q-Dir and DesktopOK were tampered with on SoftwareOK's official channel; hashes for 10 trojanised Q-Dir and 8 DesktopOK binaries were published.",
      "Distribution also ran through package managers, software deployment systems and portable copies in shared folders and repositories.",
      "The DeviceSync Python RAT persists via a Run key and the \\UPnp\\MicrosoftEdge_dcntel scheduled task and survives removal of the utility.",
      "Operators searched devices for AI/ML components (ollama, vllm, langchain, mlflow).",
      "Some devices received a second, native backdoor with a plugin architecture and separate C2 infrastructure."
    ],
    "stats": [
      {
        "value": "12.83.0",
        "label": "Q-Dir version in the tampered update"
      },
      {
        "value": "18",
        "label": "trojanised Q-Dir and DesktopOK binaries"
      },
      {
        "value": "2",
        "label": "independent backdoors in the chain"
      }
    ],
    "recommendations": [
      "Withdraw affected installers and portable copies from shares, mirrors, caches and update workflows; verify the outer executable, not just the extracted utility.",
      "Restrict execution of unapproved installers and portable interpreters in writable locations (App Control or equivalents).",
      "Hunt for the artefacts (Python runtime in ProgramData, Run value, scheduled task, C2 connections) and isolate devices with confirmed backdoor execution.",
      "Remove both backdoors separately or rebuild from a trusted image; rotate credentials where exposure is confirmed."
    ],
    "why_it_matters": "Compromise of a legitimate update channel for niche utilities reaches corporate devices through package managers without user interaction, a reminder to control third-party software and its update sources.",
    "source_note": "Summary based on the original Microsoft Security Blog post (2 December 2026; investigation status as of 9 November 2026). Victim counts, sectors and regions are not given."
  }
});
