RDB.add({
  "id": "2026-12-intel-etherscape-sr-iov-vm-escape",
  "vendor": "intel",
  "title": "What is Etherscape? How Network Cards Can Break Cloud Isolation",
  "title_ru": "Intel INT31: Etherscape — побег из виртуальной машины через управляющий канал SR-IOV сетевой карты, найдено 25+ уязвимостей высокой и критической опасности",
  "url": "https://www.intel.com/content/www/us/en/newsroom/news/client-computing/etherscape-network-cards-cloud-isolation.html",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-13",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "побег из ВМ",
    "SR-IOV",
    "драйверы",
    "изоляция арендаторов",
    "фаззинг"
  ],
  "sectors": [
    "Облачные провайдеры"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Команда наступательной безопасности Intel INT31 показала на Black Hat Europe атаку Etherscape: непривилегированная гостевая ВМ облачного арендатора через управляющий канал SR-IOV сетевой карты получает выполнение кода в ядре хоста. Поиск аналогичных ошибок в драйверах выявил более 25 уязвимостей высокой и критической опасности; исправления выпущены до раскрытия.",
  "summary": "SR-IOV делит физическую сетевую карту на виртуальные функции, которые напрямую отдаются ВМ, а запросы управления от них обрабатывает драйвер на хосте. Исследователи Intel показали, что специально сформированные команды через этот канал эксплуатируют ошибки проверки ввода и разбора команд в драйвере и дают выполнение произвольного кода в ring 0 хоста с обходом SMEP/SMAP. Атака не зависит от гипервизора, так как слабое место — в драйвере, а не в гипервизоре; после эксплуатации продемонстрирован двунаправленный шелл через аппаратный командный канал. Публично связана CVE-2024-23497 (драйвер Linux для Ethernet 800 Series, бюллетень INTEL-SA-00918). Intel предупреждает, что модель угроз распространяется на SmartNIC, DPU и GPU с аналогичной виртуализацией, и выпускает открытый грамматический фаззер на базе syzkaller для управляющего канала SR-IOV.",
  "key_findings": [
    "Гостевая ВМ без привилегий может через управляющий канал SR-IOV выполнить код в ядре хоста и получить доступ к данным других арендаторов на том же сервере.",
    "Техника не зависит от гипервизора и обходит SMEP/SMAP: уязвимость находится в драйвере, управляющем виртуальными функциями.",
    "Поиск вариантов в кодовых базах драйверов выявил более 25 уязвимостей высокой и критической опасности.",
    "Поверхность атаки шире сетевых карт: SmartNIC, DPU и GPU используют похожие схемы виртуализации ускорителей.",
    "Intel скоординировала исправления с партнёрами до раскрытия и публикует открытый фаззер на базе syzkaller."
  ],
  "stats": [
    {
      "value": "25+",
      "label": "уязвимостей высокой и критической опасности в драйверах"
    },
    {
      "value": "ring 0",
      "label": "уровень выполнения кода на хосте после побега"
    },
    {
      "value": "CVE-2024-23497",
      "label": "публично связанная уязвимость драйвера Ethernet 800 Series"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2024-23497"
  ],
  "ttps": [
    "T1611",
    "T1068"
  ],
  "recommendations": [
    "Считать драйверы виртуализированных ускорителей частью границы безопасности облака и своевременно обновлять их и прошивки.",
    "Включать управляющие каналы виртуального ввода-вывода (SR-IOV, DPU, GPU) в моделирование угроз и проверки драйверов.",
    "Использовать фаззинг управляющих каналов (в том числе открытый инструмент Intel) при разработке и приёмке драйверов."
  ],
  "why_it_matters": "Многоарендные облака опираются на изоляцию ВМ; Etherscape показывает, что её можно обойти через аппаратные ускорители, минуя гипервизор, — это риск для провайдеров и клиентов, размещающих чувствительные нагрузки.",
  "source_note": "Выжимка по публикации Intel Newsroom (команда INT31, 10.12.2026) и материалу SecurityWeek от 11.12.2026; доклад «Escape the Ether» прозвучал на Black Hat Europe 10 декабря. Полный перечень уязвимых моделей и CVE в источниках не приведён.",
  "en": {
    "tldr": "Intel's INT31 offensive security team presented Etherscape at Black Hat Europe: an unprivileged cloud-tenant guest VM abuses a network card's SR-IOV control channel to gain code execution in the host kernel. A variant hunt across drivers found more than 25 high- and critical-severity flaws; fixes shipped before disclosure.",
    "summary": "SR-IOV splits a physical NIC into virtual functions assigned directly to VMs, while a host driver handles their management requests. Intel researchers showed that crafted commands sent through this channel exploit improper input validation and command parsing in the driver, yielding arbitrary code execution at host ring 0 and bypassing SMEP/SMAP. The technique is hypervisor-agnostic because the weakness sits in the driver rather than the hypervisor; post-exploitation they demonstrated a bidirectional shell over the hardware command channel. The publicly linked flaw is CVE-2024-23497 (Linux driver for Ethernet 800 Series, advisory INTEL-SA-00918). Intel warns the threat model extends to SmartNICs, DPUs and GPUs with similar virtualisation and is releasing an open-source grammar-based fuzzer built on syzkaller for the SR-IOV control plane.",
    "key_findings": [
      "An unprivileged guest VM can execute code in the host kernel via the SR-IOV control channel and reach other tenants' data on the same server.",
      "The technique is hypervisor-agnostic and bypasses SMEP/SMAP because the flaw lies in the driver managing virtual functions.",
      "A variant hunt across driver codebases found more than 25 high- and critical-severity vulnerabilities.",
      "The attack surface goes beyond NICs: SmartNICs, DPUs and GPUs use similar accelerator virtualisation designs.",
      "Intel coordinated fixes with partners before disclosure and is publishing an open-source syzkaller-based fuzzer."
    ],
    "stats": [
      {
        "value": "25+",
        "label": "high- and critical-severity driver vulnerabilities"
      },
      {
        "value": "ring 0",
        "label": "host execution level after the escape"
      },
      {
        "value": "CVE-2024-23497",
        "label": "publicly linked Ethernet 800 Series driver flaw"
      }
    ],
    "recommendations": [
      "Treat virtualised accelerator drivers as part of the cloud security boundary and keep drivers and firmware updated.",
      "Include virtual I/O control planes (SR-IOV, DPUs, GPUs) in threat modelling and driver assurance.",
      "Fuzz control planes (including with Intel's open-source tool) when developing and accepting drivers."
    ],
    "why_it_matters": "Multi-tenant clouds rely on VM isolation; Etherscape shows it can be bypassed through hardware accelerators without touching the hypervisor, a risk for providers and customers running sensitive workloads.",
    "source_note": "Summary based on the Intel Newsroom post (INT31 team, 10 December 2026) and SecurityWeek coverage of 11 December 2026; the talk 'Escape the Ether' was given at Black Hat Europe on 10 December. The sources do not list all affected models or CVEs."
  }
});
