RDB.add({
  "id": "2026-11-unit42-cyberav3ngers-water",
  "vendor": "unit42",
  "title": "The Evolution of CyberAv3ngers Water and Wastewater Systems Targeting",
  "title_ru": "Эволюция атак CyberAv3ngers на системы водоснабжения и водоотведения",
  "url": "https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/",
  "pdf_url": "",
  "published": "2026-11-30",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "ics",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "АСУ ТП",
    "ПЛК",
    "водоснабжение",
    "госгруппировки",
    "инфраструктура атакующих",
    "Иран"
  ],
  "sectors": [
    "Водоснабжение",
    "Энергетика",
    "Госсектор",
    "Образование"
  ],
  "regions": [
    "США",
    "Великобритания",
    "Европа"
  ],
  "actors": [
    "CyberAv3ngers",
    "TGR-STA-1128",
    "Storm-0784"
  ],
  "malware": [],
  "cves": [],
  "ttps": [
    "T0883",
    "T0843",
    "T0889",
    "T0832",
    "T1583.003",
    "T1595"
  ],
  "tldr": "Unit 42 проследил 18 месяцев инфраструктуры CyberAv3ngers (TGR-STA-1128, Storm-0784): группа перешла от дефейсов HMI в 2023 году к ручному изменению управляющей и защитной логики ПЛК на объектах водоснабжения США и энергетики Великобритании. Атаки опирались только на выставленные в интернет ПЛК и легитимное инженерное ПО, без собственного ВПО.",
  "summary": "Исследование Unit 42 (совместно с OT Threat Research Lab и Siemens ProductCERT) реконструирует инфраструктуру CyberAv3ngers с февраля 2025 по август 2026 года: более 65 хостов на 11 портах, несколько кластеров VPS у хостеров в Нидерландах (основной хаб), Болгарии, Швейцарии, Германии, Румынии и Молдове. Группа переиспользует один образ Windows на ротируемых VPS; по самоподписанным RDP-сертификатам (CN=WIN-UIFT12B70G4, CN=DESKTOP-BOE5MUC) и именам хостов кластеры удалось связать. Наблюдались массовое сканирование ICS-протоколов (EtherNet/IP 44818, ISO-TSAP 102, OPC UA 4840) — например, 4 423 пробы по 2 268 портам против 16 организаций 24.11.2025, — и подтверждённые CIP-транзакции SendRRData против OT-сетей властей штатов и университетов США в марте 2026 года. Злоумышленники извлекали проекты, изменяли и удаляли логику ПЛК (включая add-on instructions) и подменяли значения HMI/SCADA. Один хост в течение ~11 недель наращивал ICS-возможности для разных производителей и «затих» через несколько дней после публикации предупреждения CISA. Unit 42 предупреждает, что заранее подготовленный доступ может быть задействован при следующем геополитическом обострении.",
  "key_findings": [
    "CyberAv3ngers эволюционировали от идеологических дефейсов HMI (конец 2023) к ручной модификации управляющей и защитной логики ПЛК.",
    "Атаки использовали только выставленные в интернет ПЛК и штатное инженерное ПО; собственного ВПО и CVE не зафиксировано.",
    "Инфраструктура готовилась около 18 месяцев: более 65 хостов, один образ Windows на ротируемых VPS и одноразовые узлы в Германии, Румынии и Молдове.",
    "Хост 141.11.164.153 с марта по июнь 2026 года последовательно добавлял поддержку четырёх экосистем промышленных вендоров с интервалом около месяца.",
    "Помимо водоснабжения США и энергетики Великобритании сканирование затронуло органы власти, здравоохранение и высшее образование."
  ],
  "stats": [
    {
      "value": "65+",
      "label": "хостов инфраструктуры на 11 портах"
    },
    {
      "value": "18 мес.",
      "label": "период анализа (02.2025–08.2026)"
    },
    {
      "value": "4 423",
      "label": "пробы по 2 268 портам против 16 организаций за один день"
    },
    {
      "value": "~11 недель",
      "label": "наращивание ICS-возможностей одного хоста"
    }
  ],
  "recommendations": [
    "Убрать прямой доступ из интернета к ПЛК, HMI и инженерным станциям; удалённый доступ — только через защищённые каналы с MFA.",
    "Включить CIP Security и другие защитные механизмы производителя, внедрить микросегментацию по идентификаторам устройств.",
    "Для устаревших ПЛК и HMI применять виртуальный патчинг на сетевом уровне.",
    "Мониторить RDP на нестандартных портах и отслеживать в Certificate Transparency сертификаты CN=WIN-UIFT12B70G4 и CN=DESKTOP-BOE5MUC; использовать опубликованные IoC."
  ],
  "why_it_matters": "Пример того, как госгруппировка годами готовит доступ к критической инфраструктуре без ВПО, используя лишь доступные из интернета контроллеры: защита OT упирается в базовую гигиену — экспозицию и сегментацию.",
  "source_note": "Выжимка по публикации Unit 42 от 30.11.2026 (подготовлена с OT Threat Research Lab и Siemens ProductCERT). В тексте есть мелкие расхождения дат (начало периода — январь или февраль 2025 года; ссылки на AA26-097A и AA26-231A). Техники ATT&CK for ICS, кроме T0883, сопоставлены по описанию.",
  "en": {
    "tldr": "Unit 42 traced 18 months of CyberAv3ngers (TGR-STA-1128, Storm-0784) infrastructure: the group moved from HMI defacements in 2023 to hands-on manipulation of PLC control and safety logic at US water utilities and in the UK energy sector. The attacks relied only on internet-exposed PLCs and legitimate engineering software, with no custom malware.",
    "summary": "The Unit 42 study, conducted with the OT Threat Research Lab and Siemens ProductCERT, reconstructs CyberAv3ngers infrastructure from February 2025 to August 2026: more than 65 hosts on 11 ports and several VPS clusters at providers in the Netherlands (primary hub), Bulgaria, Switzerland, Germany, Romania and Moldova. The group reuses one Windows build image across rotating VPS hosts; self-signed RDP certificates (CN=WIN-UIFT12B70G4, CN=DESKTOP-BOE5MUC) and host names link the clusters. Researchers observed mass scanning of ICS protocols (EtherNet/IP 44818, ISO-TSAP 102, OPC UA 4840), for example 4,423 probes across 2,268 ports against 16 organisations on 24 Nov 2025, and confirmed CIP SendRRData transactions against US state government and academic OT networks in March 2026. The actors extracted project files, modified and deleted PLC logic (including add-on instructions) and manipulated HMI/SCADA values. One host built up multi-vendor ICS capability over about 11 weeks and went dark within days of a CISA advisory. Unit 42 warns that pre-positioned access could be activated at the next geopolitical flashpoint.",
    "key_findings": [
      "CyberAv3ngers evolved from ideological HMI defacements (late 2023) to hands-on modification of PLC control and safety logic.",
      "The attacks used only internet-exposed PLCs and standard engineering software; no custom malware or CVEs were observed.",
      "Infrastructure was staged for about 18 months: 65+ hosts, one Windows image reused across rotating VPS and disposable nodes in Germany, Romania and Moldova.",
      "Host 141.11.164.153 added support for four industrial vendor ecosystems at roughly monthly intervals from March to June 2026.",
      "Besides US water and UK energy, scanning also hit government, healthcare and higher education organisations."
    ],
    "stats": [
      {
        "value": "65+",
        "label": "infrastructure hosts across 11 ports"
      },
      {
        "value": "18 months",
        "label": "analysis period (Feb 2025 to Aug 2026)"
      },
      {
        "value": "4,423",
        "label": "probes across 2,268 ports against 16 organisations in one day"
      },
      {
        "value": "~11 weeks",
        "label": "ICS capability build-up on a single host"
      }
    ],
    "recommendations": [
      "Remove direct internet exposure of PLCs, HMIs and engineering workstations; allow remote access only via secured channels with MFA.",
      "Enable CIP Security and other vendor controls, and enforce microsegmentation based on device identity.",
      "Use network-layer virtual patching for legacy PLCs and HMIs.",
      "Monitor for RDP on non-standard ports and watch Certificate Transparency for CN=WIN-UIFT12B70G4 and CN=DESKTOP-BOE5MUC; use the published IoCs."
    ],
    "why_it_matters": "It shows a state-linked group preparing access to critical infrastructure for years without malware, using only internet-reachable controllers: OT defence comes down to basic hygiene, exposure and segmentation.",
    "source_note": "Summary based on the Unit 42 post of 30 Nov 2026 (prepared with the OT Threat Research Lab and Siemens ProductCERT). The text contains minor date inconsistencies (period start January or February 2025; references to AA26-097A and AA26-231A). ATT&CK for ICS techniques other than T0883 were mapped from the description."
  }
});
