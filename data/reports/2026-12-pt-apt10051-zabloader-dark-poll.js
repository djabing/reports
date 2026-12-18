RDB.add({
  "id": "2026-12-pt-apt10051-zabloader-dark-poll",
  "vendor": "pt",
  "title": "Операция Dark Poll. Как APT10051 использовала ZabLoader для построения скрытой mesh-сети поверх Zabbix",
  "title_ru": "PT ESC: APT10051 268 дней пряталась в сети российской организации, передавая управление через процессы Zabbix (ZabLoader, ZabTunnel)",
  "url": "https://ptsecurity.com/research/pt-esc-threat-intelligence/operation-dark-poll-how-apt10051-used-zabloader-to-build-a-hidden-mesh-network-over-zabbix/",
  "pdf_url": "",
  "published": "2026-12-08",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "apt",
  "lang": "ru",
  "importance": 2,
  "tier": "case",
  "tags": [
    "APT",
    "кибершпионаж",
    "Linux",
    "инъекция в процессы",
    "туннелирование"
  ],
  "sectors": [],
  "regions": [
    "Россия"
  ],
  "actors": [
    "APT10051"
  ],
  "malware": [
    "ZabLoader",
    "ZabTunnel",
    "jaxLoader"
  ],
  "cves": [],
  "ttps": [
    "T1055.008",
    "T1036.004",
    "T1205",
    "T1572",
    "T1090.001",
    "T1021.004",
    "T1082",
    "T1059.006"
  ],
  "tldr": "Эксперты PT ESC IR и PT ESC TI обнаружили в сети российской организации ранее неизвестную группировку APT10051, которая 268 дней оставалась незамеченной и объединила десятки заражённых Linux-серверов в скрытую mesh-сеть. Команды управления передавались под видом штатного трафика системы мониторинга Zabbix, что позволяло достигать изолированных сегментов без выхода в интернет.",
  "summary": "Поводом для расследования стал неожиданный запуск Python на сервере и команды разведки, выполнявшиеся по SSH с Zabbix Proxy. Аналитики нашли процессы sshd и crond, которые внешне выглядели легитимными, но обменивались данными с процессами Zabbix через Unix-сокеты, а в сообщениях заражённых процессов фигурировала версия Zabbix 6.4.15, не используемая в организации. Бэкдор-оркестратор ZabLoader для Linux через шелл-код-инжектор внедрялся в память работающих процессов (zabbix_agentd: listener, zabbix_proxy: poller, history syncer и др.), так что файлы на диске оставались подлинными; соединение с оператором поднималось только при появлении файла-триггера. Транспортный компонент ZabTunnel в активном и пассивном вариантах передавал трафик по штатным портам и маршрутам мониторинга, формируя mesh-сеть между узлами; дополнительно найден загрузчик jaxLoader, активирующийся по подключению с заданного порта. PT подчёркивает, что уязвимость Zabbix не использовалась: атакующие злоупотребили разрешёнными каналами уже после проникновения. Вектор первоначального доступа и отрасль жертвы не раскрываются.",
  "key_findings": [
    "APT10051 оставалась незамеченной 268 дней и связала десятки заражённых серверов в скрытую mesh-сеть.",
    "Управляющий трафик маскировался под штатные сообщения Zabbix и шёл по тем же портам и маршрутам, что позволяло обходить сегментацию сети.",
    "ZabLoader внедряется в память легитимных процессов Zabbix, sshd и crond, не изменяя файлы на диске.",
    "Выдали атаку поведенческие аномалии: listener без прослушивающих сокетов, планировщик с сетевым соединением и чужая версия Zabbix в сообщениях.",
    "Уязвимости в Zabbix нет: злоумышленники использовали доверенную систему с доступом ко всем сегментам."
  ],
  "stats": [
    {
      "value": "268 дней",
      "label": "скрытого присутствия APT10051 в сети"
    },
    {
      "value": "3",
      "label": "ранее неизвестных инструмента: ZabLoader, ZabTunnel, jaxLoader"
    }
  ],
  "recommendations": [
    "Сопоставлять имя процесса с его реальным поведением и сетевыми дескрипторами.",
    "Строить baseline для систем мониторинга, резервного копирования и администрирования не только по направлениям соединений, но и по содержимому протоколов.",
    "Отслеживать ptrace, process_vm_writev и запись в /proc/pid/mem на ключевых Linux-хостах и включить контроль целостности механизмов автозапуска."
  ],
  "why_it_matters": "Кейс показывает, что сегментация не защищает, если внутри есть доверенная система с доступом ко всем сегментам: системы мониторинга становятся идеальным каналом для долгого незаметного шпионажа.",
  "source_note": "Исследование PT ESC (IR и TI) от 08.12.2026; выжимка сделана по публикации Positive Technologies на Хабре (habr.com/ru/companies/pt/articles/1117360/) и новости CNews от 08.12.2026, так как сайт ptsecurity.com был недоступен из среды. IP-адреса и идентификаторы в публикации условные.",
  "en": {
    "title": "Operation Dark Poll: how APT10051 used ZabLoader to build a hidden mesh network over Zabbix",
    "tldr": "PT ESC IR and PT ESC TI found a previously unknown group, APT10051, in the network of a Russian organisation; it went undetected for 268 days and linked dozens of infected Linux servers into a hidden mesh network. Command traffic was disguised as legitimate Zabbix monitoring traffic, letting the attackers reach isolated segments without internet access.",
    "summary": "The investigation started with an unexpected Python launch on a server and reconnaissance commands run over SSH from a Zabbix Proxy. Analysts found sshd and crond processes that looked legitimate but exchanged data with Zabbix processes over Unix sockets, and the infected processes' messages referenced Zabbix 6.4.15, a version not used in the organisation. The ZabLoader Linux backdoor-orchestrator was injected via shellcode into the memory of running processes (zabbix_agentd: listener, zabbix_proxy: poller, history syncer and others), leaving files on disk intact; a connection to the operator was opened only when a trigger file appeared. The ZabTunnel transport component, in active and passive variants, carried traffic over standard monitoring ports and routes, forming a mesh between nodes; a further loader, jaxLoader, activated on a connection from a predefined port. PT stresses that no Zabbix vulnerability was used: the attackers abused permitted channels after gaining access. The initial access vector and victim sector are not disclosed.",
    "key_findings": [
      "APT10051 went undetected for 268 days and linked dozens of infected servers into a hidden mesh network.",
      "Command traffic was disguised as standard Zabbix messages over the same ports and routes, bypassing network segmentation.",
      "ZabLoader is injected into the memory of legitimate Zabbix, sshd and crond processes without modifying files on disk.",
      "The attack was revealed by behavioural anomalies: a listener without listening sockets, a scheduler holding a network connection and a foreign Zabbix version in messages.",
      "There is no Zabbix vulnerability: the attackers abused a trusted system with access to all segments."
    ],
    "stats": [
      {
        "value": "268 days",
        "label": "of hidden APT10051 presence in the network"
      },
      {
        "value": "3",
        "label": "previously unknown tools: ZabLoader, ZabTunnel, jaxLoader"
      }
    ],
    "recommendations": [
      "Compare process names with their actual behaviour and network descriptors.",
      "Baseline monitoring, backup and administration systems not only by connection direction but by protocol content.",
      "Monitor ptrace, process_vm_writev and writes to /proc/pid/mem on key Linux hosts and enable integrity monitoring of autostart mechanisms."
    ],
    "why_it_matters": "The case shows that segmentation does not help if a trusted system inside can reach every segment: monitoring systems become an ideal channel for long, stealthy espionage.",
    "source_note": "PT ESC (IR and TI) research of 8 Dec 2026; summarised from Positive Technologies' Habr post (habr.com/ru/companies/pt/articles/1117360/) and a CNews item of 8 Dec 2026, as ptsecurity.com was unreachable from the environment. IP addresses and identifiers in the publication are illustrative."
  }
});
