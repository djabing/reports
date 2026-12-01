RDB.add({
  "id": "2026-11-kaspersky-virtualization-security-esxi-proxmox",
  "vendor": "kaspersky-gert",
  "title": "Virtualization security: attack layers and misconfiguration impact",
  "title_ru": "Безопасность систем виртуализации: атаки на разных уровнях и последствия ошибок в конфигурации",
  "url": "https://securelist.com/virtualization-security-esxi-and-proxmox-ransomware-cases/121819/",
  "pdf_url": "",
  "published": "2026-11-06",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "ransomware",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "шифровальщики",
    "ESXi",
    "Proxmox",
    "контейнеры",
    "учётные данные",
    "реагирование на инциденты"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [
    "The Gentlemen"
  ],
  "malware": [
    "BlackNevas"
  ],
  "cves": [
    "CVE-2025-22224",
    "CVE-2026-31431",
    "CVE-2024-21626",
    "CVE-2026-41567",
    "CVE-2026-41568",
    "CVE-2026-42306"
  ],
  "ttps": [
    "T1078",
    "T1552.001",
    "T1021.004",
    "T1219",
    "T1562.001",
    "T1070",
    "T1486",
    "T1611"
  ],
  "tldr": "Kaspersky GERT на двух инцидентах показывает, что виртуальные среды чаще захватывают через административные пути, а не через побег из ВМ: в одном случае BlackNevas зашифровал ESXi через учётные данные из системы мониторинга, в другом The Gentlemen зашифровали кластер Proxmox по паролям из текстовых заметок администратора.",
  "summary": "Статья GERT разбирает уровни атак на виртуализацию — от побега из ВМ и контейнера до компрометации плоскости управления. Кейс 1: после заражения сегмента с виртуализированным контроллером домена (AnyDesk, GMER) атакующий воспользовался тем, что PRTG Network Monitor имел широкий доступ к хостам ESXi, а один пароль root повторялся на нескольких узлах; по SSH он загрузил бинарник esx, отключил execInstalledOnly через esxcli, запустил шифрование /vmfs/ и стёр журналы. Кейс 2: на скомпрометированной рабочей станции администратора лежали учётные данные в открытом виде; злоумышленник вошёл в Proxmox как root, через VNC websocket добрался до других хостов и зашифровал всю виртуальную среду (шифровальщик The Gentlemen). Отдельно рассмотрены уязвимости побега и изоляции: CVE-2025-22224 в VMware (эксплуатировалась в реальных атаках), Copy Fail в ядре Linux, runc и Docker, обход проверки bind-mount в Portainer. Агрегированной статистики нет.",
  "key_findings": [
    "В обоих кейсах атакующему не понадобилась уязвимость гипервизора — хватило обычного административного доступа.",
    "Система мониторинга с правами администрирования ESXi и общий пароль root превратили один секрет в доступ ко всей ферме.",
    "Защитный параметр execInstalledOnly отключался той же повседневной учётной записью, что лишало его смысла.",
    "Пароли в текстовых заметках на рабочей станции администратора позволили зашифровать весь кластер Proxmox за несколько минут.",
    "Для контейнеров основные риски — привилегированный режим, лишние capabilities, записываемые монтирования хоста и доступ к Docker socket."
  ],
  "stats": [
    {
      "value": "2",
      "label": "разобранных инцидента GERT (ESXi и Proxmox)"
    },
    {
      "value": "5",
      "label": "запросов через VNC websocket за 16 минут во втором кейсе"
    },
    {
      "value": "6",
      "label": "CVE побега из ВМ/контейнера в обзоре"
    }
  ],
  "recommendations": [
    "Разделить мониторинг и администрирование: отдельные учётные записи с минимальными правами, без root для опроса.",
    "Убрать хранимые пароли root в хранилища секретов, ротировать после использования, управлять ESXi через vCenter с Lockdown Mode и выключенным SSH.",
    "Включить Secure Boot и execInstalledOnly с защитой от изменения и оповещать об изменениях критичных настроек.",
    "Изолировать сеть управления, выводить журналы и резервные копии из досягаемости обычных администраторов, своевременно обновлять ядро и среды выполнения контейнеров."
  ],
  "why_it_matters": "Гипервизоры дают вымогателям максимальный эффект одним действием; кейсы показывают, что ключевые риски — в гигиене учётных данных и архитектуре управления, а не в экзотических эксплойтах.",
  "source_note": "Выжимка по статье Securelist от 06.11.2026 (автор Rauf Johari, кейсы Kaspersky GERT). Первый кейс частично пересекается со статьёй GERT о шифровальщиках для ESXi от 13.11.2026; в материале продвигается Kaspersky Cloud Workload Security.",
  "en": {
    "tldr": "Using two incidents, Kaspersky GERT shows that virtual environments are more often taken over through administrative paths than through VM escapes: in one case BlackNevas encrypted ESXi using credentials from a monitoring system, in the other The Gentlemen encrypted a Proxmox cluster using passwords from an administrator's plaintext notes.",
    "summary": "The GERT article examines attack layers in virtualisation, from VM and container escapes to compromise of the management plane. Case 1: after infecting a segment with a virtualised domain controller (AnyDesk, GMER), the attacker exploited the fact that PRTG Network Monitor had broad access to ESXi hosts and one root password was reused across several nodes; over SSH they uploaded an esx binary, disabled execInstalledOnly via esxcli, encrypted /vmfs/ and wiped logs. Case 2: a compromised administrator workstation held credentials in plaintext; the attacker logged into Proxmox as root, used the VNC websocket to reach other hosts and encrypted the entire virtual environment (The Gentlemen ransomware). The article also reviews escape and isolation flaws: CVE-2025-22224 in VMware (exploited in the wild), Copy Fail in the Linux kernel, runc and Docker, and a bind-mount check bypass in Portainer. No aggregate statistics are given.",
    "key_findings": [
      "In both cases the attacker needed no hypervisor vulnerability; ordinary administrative access was enough.",
      "A monitoring system with ESXi admin rights and a shared root password turned one secret into access to the whole farm.",
      "The execInstalledOnly protection could be disabled by the same everyday account, which made it pointless.",
      "Passwords in plaintext notes on an administrator workstation allowed the entire Proxmox cluster to be encrypted within minutes.",
      "For containers the main risks are privileged mode, excess capabilities, writable host mounts and Docker socket access."
    ],
    "stats": [
      {
        "value": "2",
        "label": "GERT incidents analysed (ESXi and Proxmox)"
      },
      {
        "value": "5",
        "label": "VNC websocket requests within 16 minutes in the second case"
      },
      {
        "value": "6",
        "label": "VM/container escape CVEs reviewed"
      }
    ],
    "recommendations": [
      "Separate monitoring from administration: dedicated least-privilege accounts, no root for polling.",
      "Move stored root passwords into secret vaults, rotate after use, manage ESXi through vCenter with Lockdown Mode and SSH disabled.",
      "Enable Secure Boot and execInstalledOnly with tamper protection, and alert on changes to critical settings.",
      "Isolate the management network, keep logs and backups out of reach of ordinary administrators, and patch kernels and container runtimes promptly."
    ],
    "why_it_matters": "Hypervisors give ransomware operators maximum impact with a single action; the cases show that the key risks lie in credential hygiene and management architecture rather than exotic exploits.",
    "source_note": "Summary based on the Securelist article of 6 Nov 2026 (author Rauf Johari, Kaspersky GERT cases). The first case partly overlaps with GERT's ESXi ransomware article of 13 Nov 2026; the article promotes Kaspersky Cloud Workload Security."
  }
});
