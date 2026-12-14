RDB.add({
  "id": "2026-12-microsoft-shadowwraith-secret-blizzard",
  "vendor": "microsoft",
  "title": "ShadowWraith & FrostyMorph: Reverse engineering Secret Blizzard's .NET arsenal",
  "title_ru": "Microsoft: бэкдор ShadowWraith кластера Storm-2453 (подкластер Secret Blizzard), фреймворк FrostyStash и обфускатор FrostyMorph",
  "url": "https://www.microsoft.com/en-us/security/blog/2026/12/11/shadowwraith-frostymorph-reverse-engineering-secret-blizzards-net-arsenal/",
  "pdf_url": "",
  "published": "2026-12-11",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "бэкдор",
    "ВПО на .NET",
    "выполнение в памяти",
    "обфускация",
    "шифрование C2"
  ],
  "sectors": [
    "Госсектор",
    "дипломатия",
    "Оборона",
    "ОПК"
  ],
  "regions": [
    "Азия",
    "Ближний Восток",
    "Украина",
    "Европа",
    "Южная Америка"
  ],
  "actors": [
    "Secret Blizzard",
    "Storm-2453",
    "Turla"
  ],
  "malware": [
    "ShadowWraith",
    "FrostyStash",
    "STOCKSTAY",
    "FrostyMorph",
    "K1MORPHER",
    "Kazuar"
  ],
  "cves": [],
  "ttps": [
    "T1027.004",
    "T1620",
    "T1140",
    "T1573.002",
    "T1071.001",
    "T1083",
    "T1113",
    "T1560.002",
    "T1082",
    "T1070.004"
  ],
  "tldr": "Microsoft Threat Intelligence разобрала ShadowWraith — 64-битный .NET-бэкдор для Windows, который компилирует и исполняет в памяти C#-код, присланный операторами. Его использует кластер Storm-2453, который Microsoft со средней уверенностью относит к подкластерам Secret Blizzard (Turla); в том же отчёте описаны фреймворк FrostyStash (STOCKSTAY по Google) и обфускатор FrostyMorph, для которого Microsoft выложила деобфускатор.",
  "summary": "Secret Blizzard, по данным Microsoft, использует собственные .NET-фреймворки для долгосрочного доступа и сбора разведданных; основные цели — МИДы, посольства, госорганы, оборонные ведомства и оборонные компании. Storm-2453 с ShadowWraith работает преимущественно по Азии и Ближнему Востоку, Kazuar-подкластер с FrostyStash — по Европе, Азии и Южной Америке; оба активно атакуют Украину, где сосредоточена значительная часть операций группы. ShadowWraith читает XML-конфигурацию с диска или встроенную копию, зашифрованную AES (в наблюдениях — только встроенную); в ней GUID, интервал опроса (60 в образце), параметры криптослоя и список C2. Протокол C2 четырёхслойный: регистрация с новым публичным ключом, RSA_AES (свежий 32-байтный AES-ключ на каждое сообщение, обёрнутый RSA, плюс подпись SHA-1 хэша), XOR-слой транспорта со случайным 51-байтным массивом и HTTPS POST в одном из трёх форматов. Операторы могут выполнить код однократно или скомпилировать его в постоянный модуль в памяти, менять интервалы, добавлять и удалять C2, останавливать работу и удалять имплант. FrostyStash состоит из трёх скрытых WinForms-компонентов (мост, сетевой и системный), обменивающихся оконными сообщениями и очередями в SQLite; системный модуль собирает файлы, делает скриншоты и запускает процессы, сетевой держит WebSocket к C2. FrostyMorph (K1MORPHER по Google) скрывает строки и константы в FrostyStash и Kazuar, выводя ключ из ModuleVersionId сборки и используя генератор Squirrel3. В отчёте не указано, как ShadowWraith попадает на машину, когда впервые замечен и сколько организаций затронуто.",
  "key_findings": [
    "ShadowWraith компилирует присланный операторами C#-код прямо в памяти: однократно или как постоянный модуль, поэтому функциональность импланта задаётся уже после заражения.",
    "Storm-2453 со средней уверенностью отнесён к подкластерам Secret Blizzard; он нацелен в основном на Азию и Ближний Восток, а вместе с Kazuar-подкластером — на Украину.",
    "Канал C2 защищён четырьмя слоями: новый 32-байтный AES-ключ на каждое сообщение, обёртка RSA, подпись SHA-1 хэша, XOR-обфускация и HTTPS POST.",
    "FrostyStash — то же семейство, что Google называет STOCKSTAY; FrostyMorph соответствует K1MORPHER и защищает FrostyStash и Kazuar.",
    "Microsoft опубликовала деобфускатор FrostyMorph в репозитории MIRAGE на GitHub и сигнатуры Defender для ShadowWraith, FrostyStash и FrostyMorph."
  ],
  "stats": [
    {
      "value": "32 байта",
      "label": "новый AES-ключ для каждого сообщения ShadowWraith"
    },
    {
      "value": "4",
      "label": "слоя в протоколе C2 ShadowWraith"
    },
    {
      "value": "3",
      "label": "взаимодействующих компонента FrostyStash"
    },
    {
      "value": "2",
      "label": "подкластера Secret Blizzard атакуют Украину"
    }
  ],
  "recommendations": [
    "Охотиться за индикаторами из отчёта (хэши ShadowWraith и FrostyStash) и детектами Backdoor:Win64/ShadowWraith.A!dha, Backdoor:MSIL/ShadowWraith.B!dha, HackTool:MSIL/FrostyStash и HackTool:MSIL/FrostyMorph.A!dha.",
    "Включить защиту от изменений, сетевую защиту, облачную и постоянную защиту, EDR в режиме блокировки и правила сокращения поверхности атаки (обфусцированные скрипты, исполняемые вложения, запуск процессов через PsExec/WMI).",
    "Ограничить или заблокировать исходящие RDP-подключения к публичным сетям на межсетевом экране.",
    "Использовать деобфускатор FrostyMorph из репозитория MIRAGE (только в изолированной среде) для анализа найденных образцов FrostyStash и Kazuar."
  ],
  "why_it_matters": "Бэкдор, чьё поведение задаётся компилируемым в памяти кодом, почти не оставляет статических признаков, а связка ShadowWraith, FrostyStash и Kazuar показывает, что Secret Blizzard параллельно развивает несколько .NET-арсеналов против дипломатических и оборонных целей.",
  "source_note": "Выжимка по оригинальной публикации Microsoft Security Blog (Microsoft Threat Intelligence, 11.12.2026). ID техник MITRE ATT&CK в публикации не приведены — сопоставлены по описанному поведению. Отчёт сосредоточен на одном образце ShadowWraith; вектор заражения и число жертв не раскрыты. Связь Secret Blizzard с ФСБ указана Microsoft со ссылкой на оценку CISA.",
  "en": {
    "title": "ShadowWraith & FrostyMorph: Reverse engineering Secret Blizzard's .NET arsenal",
    "tldr": "Microsoft Threat Intelligence analysed ShadowWraith, a 64-bit .NET Windows backdoor that compiles and runs operator-supplied C# code in memory. It is used by Storm-2453, a cluster Microsoft assesses with moderate confidence to be a Secret Blizzard (Turla) sub-cluster; the same report covers the FrostyStash framework (Google's STOCKSTAY) and the FrostyMorph obfuscator, for which Microsoft released a deobfuscator.",
    "summary": "According to Microsoft, Secret Blizzard relies on custom .NET frameworks for long-term access and intelligence collection; its main targets are foreign ministries, embassies, government offices, defence departments and defence companies. Storm-2453 with ShadowWraith operates mainly in Asia and the Middle East, while the Kazuar sub-cluster with FrostyStash focuses on Europe, Asia and South America; both actively target Ukraine, where much of the group's activity is concentrated. ShadowWraith reads an XML configuration from disk or an embedded AES-encrypted copy (only the embedded one has been observed), holding a GUID, a polling interval (60 in the sample), crypto layer settings and a C2 list. The C2 protocol has four layers: registration with a fresh public key, RSA_AES (a new 32-byte AES key per message wrapped with RSA plus a signed SHA-1 hash), an XOR transport layer using a random 51-byte array, and an HTTPS POST in one of three formats. Operators can run code once or compile it into a persistent in-memory module, change intervals, add and remove C2 servers, stop execution and remove the implant. FrostyStash consists of three hidden WinForms components (bridge, network and system) exchanging window messages and SQLite queues; the system component collects files, takes screenshots and runs processes, the network component keeps a WebSocket to C2. FrostyMorph (Google's K1MORPHER) hides strings and constants in FrostyStash and Kazuar, deriving its key from the assembly's ModuleVersionId and using the Squirrel3 generator. The report does not say how ShadowWraith reaches a machine, when it was first seen or how many organisations were affected.",
    "key_findings": [
      "ShadowWraith compiles operator-supplied C# code directly in memory, either once or as a persistent module, so the implant's functionality is defined after infection.",
      "Storm-2453 is assessed with moderate confidence to be a Secret Blizzard sub-cluster; it mainly targets Asia and the Middle East and, together with the Kazuar sub-cluster, Ukraine.",
      "The C2 channel has four layers: a fresh 32-byte AES key per message, RSA wrapping, a signed SHA-1 hash, XOR obfuscation and HTTPS POST.",
      "FrostyStash is the family Google calls STOCKSTAY; FrostyMorph matches K1MORPHER and protects both FrostyStash and Kazuar.",
      "Microsoft released a FrostyMorph deobfuscator in its MIRAGE GitHub repository and Defender signatures for ShadowWraith, FrostyStash and FrostyMorph."
    ],
    "stats": [
      {
        "value": "32 bytes",
        "label": "fresh AES key for every ShadowWraith message"
      },
      {
        "value": "4",
        "label": "layers in the ShadowWraith C2 protocol"
      },
      {
        "value": "3",
        "label": "cooperating FrostyStash components"
      },
      {
        "value": "2",
        "label": "Secret Blizzard sub-clusters targeting Ukraine"
      }
    ],
    "recommendations": [
      "Hunt for the report's indicators (ShadowWraith and FrostyStash hashes) and the detections Backdoor:Win64/ShadowWraith.A!dha, Backdoor:MSIL/ShadowWraith.B!dha, HackTool:MSIL/FrostyStash and HackTool:MSIL/FrostyMorph.A!dha.",
      "Enable tamper protection, network protection, cloud-delivered and real-time protection, EDR in block mode and attack surface reduction rules (obfuscated scripts, executable attachments, PsExec/WMI process creation).",
      "Restrict or block outbound RDP connections to public networks at the firewall.",
      "Use the FrostyMorph deobfuscator from the MIRAGE repository (in a sandbox only) to analyse recovered FrostyStash and Kazuar samples."
    ],
    "why_it_matters": "A backdoor whose behaviour is defined by code compiled in memory leaves few static traces, and the ShadowWraith, FrostyStash and Kazuar trio shows Secret Blizzard developing several .NET toolsets in parallel against diplomatic and defence targets.",
    "source_note": "Summary of the original Microsoft Security Blog post (Microsoft Threat Intelligence, 11 December 2026). The post does not list MITRE ATT&CK technique IDs; they were mapped from the described behaviour. The report focuses on a single ShadowWraith sample; the infection vector and number of victims are not disclosed. Microsoft links Secret Blizzard to the FSB by citing the CISA assessment."
  }
});
