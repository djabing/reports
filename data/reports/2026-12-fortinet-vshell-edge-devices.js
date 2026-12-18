RDB.add({
  "id": "2026-12-fortinet-vshell-edge-devices",
  "vendor": "fortinet",
  "title": "From Edge Device to Backdoor: Inside a Multi-Architecture VShell Campaign",
  "title_ru": "FortiGuard Labs: кампания VShell через уязвимые маршрутизаторы DCN и Tenda с бэкдорами под четыре архитектуры",
  "url": "https://www.fortinet.com/blog/threat-research/from-edge-device-to-backdoor-inside-multi-architecture-vshell-campaign",
  "pdf_url": "",
  "published": "2026-12-17",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "пограничные устройства",
    "маршрутизаторы",
    "IoT",
    "бэкдоры",
    "Linux",
    "обфускация"
  ],
  "sectors": [
    "ИТ",
    "Производство",
    "Строительство",
    "Госсектор",
    "Здравоохранение",
    "Транспорт и логистика"
  ],
  "regions": [
    "Вьетнам",
    "Бразилия",
    "Индия",
    "ЮАР",
    "Индонезия"
  ],
  "actors": [],
  "malware": [
    "VShell",
    "m12-agent"
  ],
  "cves": [
    "CVE-2025-9387",
    "CVE-2023-30135"
  ],
  "ttps": [
    "T1190",
    "T1059.004",
    "T1105",
    "T1037.004",
    "T1027",
    "T1071.001",
    "T1573",
    "T1113",
    "T1567",
    "T1070.006"
  ],
  "tldr": "FortiGuard Labs описала кампанию октября 2026 года, в которой через уязвимости внедрения команд в устройствах DCN DCME-720 (CVE-2025-9387) и маршрутизаторах Tenda AC18 (CVE-2023-30135) устанавливался Go-бэкдор VShell в сборках для i386, x86_64, ARM и ARM64, а на MIPS — отдельный агент m12-agent.",
  "summary": "Скрипт canary.sh определяет архитектуру, проверяет запись в /dev/shm, скачивает нужную сборку как скрытый файл .m12 и закрепляется через /etc/rc.local, при каждой загрузке заново получая скрипт по TFTP. Образец обфусцирован Garble, с подменой магического значения pclntab; конфигурация зашифрована AES-CBC и задаёт обратное подключение к C2 по WebSocket. VShell поддерживает шесть типов потоков (команды, терминал, захват экрана, HTTP- и SOCKS5-прокси, проброс портов) и 27 команд, включая загрузку плагинов в память, закрепление, timestomping, самоудаление и выгрузку данных в Alibaba Cloud OSS. Жертвы — во Вьетнаме, Бразилии, Индии, ЮАР и Индонезии, в технологиях, производстве, строительстве, госсекторе, у MSSP, в здравоохранении, логистике и сельском хозяйстве. Атрибуции нет; Fortinet отмечает, что уязвимость Tenda известна под множеством идентификаторов с 2018 года.",
  "key_findings": [
    "Атакующие начинали с DCN DCME-720, затем переключились на старую уязвимость маршрутизаторов Tenda AC18, известную под восемью CVE.",
    "Один загрузчик доставляет VShell под i386, x86_64, ARM и ARM64 и отдельный бэкдор для MIPS.",
    "VShell предоставляет 27 команд и прокси-функции, превращая маршрутизатор в точку для дальнейших атак.",
    "Жертвы распределены по пяти странам и восьми отраслям, включая MSSP и госсектор."
  ],
  "stats": [
    {
      "value": "4+1",
      "label": "архитектуры VShell (i386, x86_64, ARM, ARM64) плюс агент для MIPS"
    },
    {
      "value": "27",
      "label": "команд бэкдора VShell"
    },
    {
      "value": "5",
      "label": "стран с жертвами"
    }
  ],
  "recommendations": [
    "Обновить или вывести из эксплуатации уязвимые устройства DCN и Tenda.",
    "Не публиковать веб-панели администрирования устройств в интернете.",
    "Проверять /etc/rc.local на неожиданные записи и блокировать опубликованные домены и IP."
  ],
  "why_it_matters": "Старые уязвимости потребительских и SOHO-устройств продолжают давать атакующим постоянный плацдарм и прокси-инфраструктуру, в том числе в сетях MSSP и госорганов.",
  "source_note": "Блог FortiGuard Labs (Vincent Li), 17.12.2026. Техники MITRE ATT&CK сопоставлены по описанию в отчёте, сам отчёт их не приводит.",
  "en": {
    "tldr": "FortiGuard Labs describes an October 2026 campaign that used command-injection flaws in DCN DCME-720 devices (CVE-2025-9387) and Tenda AC18 routers (CVE-2023-30135) to install the Go backdoor VShell in i386, x86_64, ARM and ARM64 builds, plus a separate m12-agent on MIPS.",
    "summary": "The canary.sh script detects the architecture, checks whether /dev/shm is writable, downloads the matching build as a hidden .m12 file and persists via /etc/rc.local, re-fetching the script over TFTP at each boot. The sample is obfuscated with Garble and an altered pclntab magic value; its AES-CBC encrypted configuration sets a reverse WebSocket connection to the C2. VShell supports six stream types (commands, terminal, screen capture, HTTP and SOCKS5 relays, port forwarding) and 27 commands, including in-memory plugin loading, persistence, timestomping, self-deletion and exfiltration to Alibaba Cloud OSS. Victims are in Vietnam, Brazil, India, South Africa and Indonesia, across technology, manufacturing, construction, government, MSSPs, healthcare, logistics and agriculture. There is no attribution; Fortinet notes the Tenda flaw has been tracked under many IDs since 2018.",
    "key_findings": [
      "Attackers started with DCN DCME-720 and then switched to an old Tenda AC18 router flaw tracked under eight CVEs.",
      "A single loader delivers VShell for i386, x86_64, ARM and ARM64 and a separate backdoor for MIPS.",
      "VShell offers 27 commands and proxy functions, turning a router into a staging point for further attacks.",
      "Victims span five countries and eight sectors, including MSSPs and government."
    ],
    "stats": [
      {
        "value": "4+1",
        "label": "VShell architectures (i386, x86_64, ARM, ARM64) plus a MIPS agent"
      },
      {
        "value": "27",
        "label": "VShell backdoor commands"
      },
      {
        "value": "5",
        "label": "countries with victims"
      }
    ],
    "recommendations": [
      "Update or retire vulnerable DCN and Tenda devices.",
      "Keep device administration web panels off the internet.",
      "Check /etc/rc.local for unexpected entries and block the published domains and IPs."
    ],
    "why_it_matters": "Old flaws in consumer and SOHO devices keep giving attackers persistent footholds and proxy infrastructure, including inside MSSP and government networks.",
    "source_note": "FortiGuard Labs blog (Vincent Li), 17 Dec 2026. MITRE ATT&CK techniques are mapped from the report's description; the report itself does not list them."
  }
});
