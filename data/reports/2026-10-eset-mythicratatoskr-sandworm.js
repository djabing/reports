RDB.add({
  "id": "2026-10-eset-mythicratatoskr-sandworm",
  "vendor": "eset",
  "title": "MythicRatatoskr: An Yggdrasil-enabled backdoor deployed in a UAC-0099-Sandworm collaboration",
  "title_ru": "ESET: бэкдор MythicRatatoskr с C&C в сети Yggdrasil и передача доступа от UAC-0099 к Sandworm",
  "url": "https://www.welivesecurity.com/en/eset-research/mythicratatoskr-yggdrasil-enabled-backdoor-deployed-uac0099-sandworm-collaboration/",
  "pdf_url": "",
  "published": "2026-10-22",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "APT",
    "государственные группировки",
    "бэкдор",
    "брокеры доступа",
    "прокси",
    "Yggdrasil",
    "wiper"
  ],
  "sectors": [
    "Сельское хозяйство",
    "Логистика"
  ],
  "regions": [
    "Украина"
  ],
  "tldr": "ESET описала вторжение в украинскую компанию по логистике зерна: группа UAC-0099 получила доступ 16 июля 2025 года, а 17 сентября 2025 года Sandworm провела атаку с уничтожением данных. Ключевая находка — ранее неизвестный бэкдор MythicRatatoskr на Go, C&C-сервер которого размещён внутри децентрализованной mesh-сети Yggdrasil. По данным ESET, это первый задокументированный случай такого использования Yggdrasil государственной группировкой.",
  "summary": "Первоначальный доступ получен через целевое письмо с вредоносным вложением; цепочка запустила загрузчик MATCHBOIL и бэкдор MATCHWOK, а на следующий день был развёрнут MythicRatatoskr. Затем бэкдор распространили на другие машины через сервер OpenSSH SFTP, а на части машин появился отдельный SOCKS5-сервер (внутреннее имя bindProxy), вероятно доставленный через MythicRatatoskr. Примерно через два месяца Sandworm удалила данные утилитой SDelete, развернув её через групповую политику Active Directory, — это типичная для группы техника. ESET с высокой уверенностью атрибутирует первую стадию UAC-0099, а уничтожение данных — Sandworm и считает, что UAC-0099 может выступать группой первоначального доступа для Sandworm; кто из них управлял MythicRatatoskr, не установлено. Бэкдор основан на проекте yggstack, выбирает три из 32 встроенных публичных пиров для подключения к сети и обменивается с C&C JSON-сообщениями по HTTPS. Конфигурация шифруется AES-256-CFB с ключом в бинарном файле; пути вида .crond указывают на возможное существование Linux-версии. ESET построила собственную карту сети Yggdrasil и нашла C&C-сервер, поскольку сеть не предназначена для анонимности. Результаты представлены на LABScon и Virus Bulletin.",
  "key_findings": [
    "UAC-0099 получила доступ к украинской компании по логистике зерна 16 июля 2025 года; MythicRatatoskr развёрнут на следующий день, а 17 сентября 2025 года произошло уничтожение данных, атрибутированное Sandworm.",
    "C&C-сервер MythicRatatoskr находится внутри публичной mesh-сети Yggdrasil (IPv6-адреса из диапазона 200::/7), что затрудняет определение его физического расположения.",
    "Бэкдор поддерживает выполнение команд через cmd.exe, работу с файлами, снимки экрана, обратный SOCKS5-прокси и проброс локальных портов в сеть Yggdrasil.",
    "Уничтожение данных выполнено утилитой SDelete через групповую политику Active Directory — техника, которую ESET многократно наблюдала у Sandworm.",
    "Конфигурационные пути .crond и /tmp/.test_config указывают на возможную Linux-версию бэкдора."
  ],
  "stats": [
    {
      "value": "~2 месяца",
      "label": "между первоначальным доступом и уничтожением данных"
    },
    {
      "value": "32",
      "label": "публичных пира Yggdrasil во встроенном списке, из которых случайно выбираются 3"
    },
    {
      "value": "10 минут",
      "label": "задержка запуска в части образцов MythicRatatoskr"
    }
  ],
  "actors": [
    "UAC-0099",
    "Sandworm"
  ],
  "malware": [
    "MythicRatatoskr",
    "MATCHBOIL",
    "MATCHWOK"
  ],
  "cves": [],
  "ttps": [
    "T1566.001",
    "T1059.003",
    "T1543.003",
    "T1027.013",
    "T1113",
    "T1005",
    "T1090.001",
    "T1090.003",
    "T1573",
    "T1105",
    "T1071.001",
    "T1132.001",
    "T1041",
    "T1485",
    "T1484.001"
  ],
  "recommendations": [
    "Блокировать адреса публичных пиров Yggdrasil из списка ESET — по оценке исследователей, это действенная мера против связи бэкдора с C&C.",
    "Контролировать создание служб с именами вроде ieupdate и запуск исполняемых файлов из System32 и папки Downloads под видом обновлений Windows, OneDrive или Defender.",
    "Отслеживать изменения групповых политик Active Directory, которые разворачивают SDelete или другие утилиты удаления данных.",
    "Использовать IoC из репозитория ESET на GitHub для поиска MythicRatatoskr, SOCKS5-сервера и следов MATCHBOIL/MATCHWOK."
  ],
  "why_it_matters": "Кейс показывает передачу доступа между группами с разными ролями и использование экспериментальной p2p-сети для устойчивой и скрытной C&C-инфраструктуры, которую сложно заблокировать традиционными средствами.",
  "source_note": "Выжимка по блогу ESET Research на WeLiveSecurity. Атрибуция и оценки — ESET; ранние версии MATCHBOIL и MATCHWOK описаны CERT-UA.",
  "en": {
    "tldr": "ESET describes an intrusion into a Ukrainian grain logistics company: UAC-0099 gained access on July 16th, 2025, and on September 17th, 2025 Sandworm carried out a data-wiping attack. The key finding is MythicRatatoskr, a previously unknown Go backdoor whose C&C server is hosted inside the decentralized Yggdrasil mesh network. According to ESET, this is the first documented case of a state-aligned actor abusing Yggdrasil this way.",
    "summary": "Initial access came through a spearphishing email with a malicious attachment; the chain launched the MATCHBOIL downloader and the MATCHWOK backdoor, and MythicRatatoskr was deployed the next day. The backdoor was then spread to other machines via an OpenSSH SFTP server, and a standalone SOCKS5 server (internally named bindProxy), probably delivered via MythicRatatoskr, appeared on some machines. About two months later Sandworm wiped data with the SDelete utility deployed via Active Directory Group Policy, a technique typical of the group. ESET attributes the first stage to UAC-0099 and the wiping to Sandworm with high confidence and assesses that UAC-0099 can act as an initial access group for Sandworm; which of them operated MythicRatatoskr is undetermined. The backdoor is based on the yggstack project, picks three of 32 embedded public peers to join the network and exchanges JSON messages with the C&C over HTTPS. Its configuration is encrypted with AES-256-CFB using a key embedded in the binary; paths such as .crond suggest that a Linux variant may exist. ESET built its own map of the Yggdrasil network and located the C&C server, since the network is not designed for anonymity. The findings were presented at LABScon and Virus Bulletin.",
    "key_findings": [
      "UAC-0099 gained access to a Ukrainian grain logistics company on July 16th, 2025; MythicRatatoskr was deployed the next day, and on September 17th, 2025 a data-wiping attack attributed to Sandworm followed.",
      "The MythicRatatoskr C&C server sits inside the public Yggdrasil mesh network (IPv6 addresses in the 200::/7 range), which makes determining its physical location difficult.",
      "The backdoor supports command execution via cmd.exe, file operations, screenshots, a reverse SOCKS5 proxy and exposing local ports to the Yggdrasil network.",
      "Data was wiped with SDelete deployed via Active Directory Group Policy, a technique ESET has observed many times from Sandworm.",
      "The configuration paths .crond and /tmp/.test_config suggest a possible Linux variant of the backdoor."
    ],
    "stats": [
      {
        "value": "~2 months",
        "label": "between initial access and data wiping"
      },
      {
        "value": "32",
        "label": "public Yggdrasil peers in the embedded list, of which 3 are picked at random"
      },
      {
        "value": "10 minutes",
        "label": "startup delay in some MythicRatatoskr samples"
      }
    ],
    "recommendations": [
      "Block the public Yggdrasil peer addresses listed by ESET, which the researchers describe as a viable mitigation against the backdoor's C&C communication.",
      "Monitor creation of services named like ieupdate and execution of binaries from System32 and Downloads disguised as Windows, OneDrive or Defender updates.",
      "Monitor Active Directory Group Policy changes that deploy SDelete or other data-wiping utilities.",
      "Use the IoCs from ESET's GitHub repository to hunt for MythicRatatoskr, the SOCKS5 server and traces of MATCHBOIL/MATCHWOK."
    ],
    "why_it_matters": "The case shows an access handoff between groups with different roles and the use of an experimental peer-to-peer network for resilient, stealthy C&C infrastructure that is hard to block with traditional means.",
    "source_note": "Summary of the ESET Research blogpost on WeLiveSecurity. Attribution and assessments are ESET's; early versions of MATCHBOIL and MATCHWOK were documented by CERT-UA."
  }
});
