RDB.add({
  "id": "2026-11-google-armory-castle-vsphere",
  "vendor": "google",
  "title": "ARMORY CASTLE Exploits vSphere",
  "title_ru": "ARMORY CASTLE: от взлома BeyondTrust к захвату VMware vCenter через вторую уязвимость нулевого дня",
  "url": "https://cloud.google.com/blog/topics/threat-intelligence/armory-castle-exploits-vsphere",
  "pdf_url": "",
  "published": "2026-11-19",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "apt",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "APT",
    "кибершпионаж",
    "уязвимости нулевого дня",
    "VMware",
    "боковое перемещение",
    "пост-эксплуатация"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Mandiant и GTIG описали продолжение кампании ARMORY CASTLE (бывш. UNC5221), которую GTIG считает предположительно связанной с КНР: после взлома BeyondTrust Remote Support группа переместилась на внутренние Linux-устройства и эксплуатировала уязвимость нулевого дня CVE-2026-123890 в VMware vCenter. С помощью утилиты BONESAW она похитила базу каталога, ключ подписи SAML и создала SSO-администратора, а затем добралась до ESXi и выгрузила NTDS контроллера домена.",
  "summary": "CVE-2026-123890 — раскрытие сеансового ключа SRP-6a через интерфейс DCE/RPC службы vmdird (порт 2012), которое без аутентификации даёт сеанс administrator@vsphere.local; VMware раскрыла её 19.11.2026, а ARMORY CASTLE эксплуатировала уже в начале сентября 2026 г. Из устройства Remote Support группа просканировала сеть nmap по портам VMware (9080, 5480, 2012), закрепилась на Linux-устройстве без EDR через веб-шеллы SLIMSAVAGE и CAGEMATCH и повысила права до root, выставив SUID на /bin/env через gdb. Go-утилита BONESAW выгружала LMDB-базу data.mdb, извлекала закрытый ключ STS SAML, создавала машинную учётную запись и SSO-администратора с правами Global Administrator; SAWSNAKE (порт vcenter_saml_login.py на Go) подделывал SAML-утверждения (Golden SAML). BEARBONES — бэкдор на основе Dropbear SSH с обходом проверки пароля и журналированием учётных данных; по его баннеру SSH-2.0-pulsesecure_23345 выявлена маскировочная сеть из взломанных межсетевых экранов и маршрутизаторов. На vCenter группа включила SSH через VAMI API, украла мастер-ключ и пароль PostgreSQL, затем на ESXi через vmfs_browser.py извлекла из дисков ВМ NTDS, SYSTEM, SECURITY. На ещё одном устройстве развёрнут бэкдор LAZYBONES с C2 через Slack. Сборка BONESAW датирована 13.07.2026 — за 16 дней до раскрытия родственной CVE-2026-59309.",
  "key_findings": [
    "За одну кампанию ARMORY CASTLE использовала две уязвимости нулевого дня (BeyondTrust и vCenter) и три набора специализированного ВПО под разные платформы — признак значительных ресурсов.",
    "BONESAW впервые показывает применение группой нулевого дня не для первичного доступа, а на этапе пост-эксплуатации внутри сети.",
    "Встроенный межсетевой экран VCSA, управляемый через VAMI, не спасает: доступ к VAMI позволяет его отключить, он не фильтрует исходящий трафик и не журналирует отказы.",
    "Группа целенаправленно двигалась на внутренние Linux-устройства без EDR и удаляла инструменты и их вывод с диска.",
    "Утилита BONESAW собрана 13.07.2026 и применена в сентябре — вероятно, разработана для более широких операций."
  ],
  "stats": [
    {
      "value": "2",
      "label": "уязвимости нулевого дня в одной кампании"
    },
    {
      "value": "5",
      "label": "новых семейств ВПО и утилит (SLIMSAVAGE, CAGEMATCH, BEARBONES, BONESAW, SAWSNAKE)"
    },
    {
      "value": "16 дней",
      "label": "сборка BONESAW предшествовала раскрытию CVE-2026-59309"
    }
  ],
  "actors": [
    "ARMORY CASTLE",
    "UNC5221"
  ],
  "malware": [
    "BONESAW",
    "SAWSNAKE",
    "BEARBONES",
    "SLIMSAVAGE",
    "CAGEMATCH",
    "LAZYBONES"
  ],
  "cves": [
    "CVE-2026-123890",
    "CVE-2026-102764",
    "CVE-2026-59309",
    "CVE-2025-22457"
  ],
  "ttps": [
    {
      "id": "T1046",
      "name": "Network Service Discovery"
    },
    {
      "id": "T1210",
      "name": "Exploitation of Remote Services"
    },
    {
      "id": "T1505.003",
      "name": "Server Software Component: Web Shell"
    },
    {
      "id": "T1548.001",
      "name": "Abuse Elevation Control Mechanism: Setuid and Setgid"
    },
    {
      "id": "T1606.002",
      "name": "Forge Web Credentials: SAML Tokens"
    },
    {
      "id": "T1556",
      "name": "Modify Authentication Process"
    },
    {
      "id": "T1098.004",
      "name": "Account Manipulation: SSH Authorized Keys"
    },
    {
      "id": "T1003.003",
      "name": "OS Credential Dumping: NTDS"
    },
    {
      "id": "T1102.002",
      "name": "Web Service: Bidirectional Communication"
    },
    {
      "id": "T1070.004",
      "name": "Indicator Removal: File Deletion"
    }
  ],
  "recommendations": [
    "Немедленно установить патч Broadcom для CVE-2026-123890 и BT26-05 для BeyondTrust Remote Support.",
    "Ограничить доступ к портам управления vCenter (443, 2012, 5480, 22) правилами iptables по белым спискам на уровне ядра Photon OS, а не только через межсетевой экран VAMI.",
    "Ввести запрет исходящих соединений для VCSA и пересылку журналов команд и отброшенных пакетов в SIEM (например, через VCSA Hardening & Logging Tool Mandiant).",
    "Следить за включением SSH через VAMI API, созданием новых SSO-учётных записей и обращениями внутренних Linux-устройств к vCenter."
  ],
  "why_it_matters": "vCenter — единая плоскость управления виртуальной инфраструктурой, и ARMORY CASTLE показала, что одного оперативного патчинга мало: защиту нужно строить на сегментации, контроле исходящего трафика и телеметрии самой платформы.",
  "source_note": "Выжимка по первоисточнику — публикации Mandiant/Google Threat Intelligence Group от 19.11.2026; продолжение отчёта от 15.10.2026 о взломе BeyondTrust. Атрибуция — оценка GTIG; число жертв не указано.",
  "en": {
    "tldr": "Mandiant and GTIG describe the continuation of an ARMORY CASTLE (formerly UNC5221) campaign, which GTIG assesses as suspected PRC-nexus: after breaching BeyondTrust Remote Support, the group moved to internal Linux appliances and exploited zero-day CVE-2026-123890 in VMware vCenter. Using the BONESAW utility it stole the directory database and SAML signing key and created an SSO admin, then reached ESXi and extracted a domain controller's NTDS.",
    "summary": "CVE-2026-123890 is an unauthenticated SRP-6a session key disclosure over the vmdird DCE/RPC interface (port 2012) that yields an administrator@vsphere.local session; VMware disclosed it on 19 Nov 2026, while ARMORY CASTLE exploited it in early September 2026. From the Remote Support appliance the group scanned the network with nmap for VMware ports (9080, 5480, 2012), gained a foothold on a Linux appliance without EDR via the SLIMSAVAGE and CAGEMATCH web shells, and escalated to root by setting SUID on /bin/env with gdb. The Go utility BONESAW streamed the data.mdb LMDB database, extracted the STS SAML private key, created a machine account and an SSO admin with Global Administrator rights; SAWSNAKE (a Go port of vcenter_saml_login.py) forged SAML assertions (Golden SAML). BEARBONES is a Dropbear SSH-based backdoor that bypasses password checks and logs credentials; pivoting on its SSH-2.0-pulsesecure_23345 banner revealed an obfuscation network of compromised firewalls and routers. On vCenter the group enabled SSH via the VAMI API, stole the master key and PostgreSQL password, then on ESXi used vmfs_browser.py to extract NTDS, SYSTEM and SECURITY from VM disks. The Slack-based LAZYBONES backdoor was deployed on another appliance. BONESAW's build timestamp is 13 Jul 2026, 16 days before the related CVE-2026-59309 was disclosed.",
    "key_findings": [
      "In a single campaign ARMORY CASTLE used two zero-days (BeyondTrust and vCenter) and three sets of malware tailored to different platforms, indicating significant resources.",
      "BONESAW is the first sign of the group using a zero-day not for initial access but for post-compromise operations inside the network.",
      "The native VCSA firewall managed through VAMI is insufficient: VAMI access lets an attacker disable it, it does not filter egress and it does not log denied connections.",
      "The group deliberately moved to internal Linux appliances lacking EDR and deleted its tools and their output from disk.",
      "BONESAW was built on 13 Jul 2026 and used in September, so it was likely developed for broader operations."
    ],
    "stats": [
      {
        "value": "2",
        "label": "zero-days in one campaign"
      },
      {
        "value": "5",
        "label": "newly identified malware families and utilities (SLIMSAVAGE, CAGEMATCH, BEARBONES, BONESAW, SAWSNAKE)"
      },
      {
        "value": "16 days",
        "label": "BONESAW build predates CVE-2026-59309 disclosure"
      }
    ],
    "recommendations": [
      "Immediately apply the Broadcom patch for CVE-2026-123890 and BT26-05 for BeyondTrust Remote Support.",
      "Restrict vCenter management ports (443, 2012, 5480, 22) with allowlist iptables rules at the Photon OS kernel level rather than relying on the VAMI firewall.",
      "Enforce default-deny egress for the VCSA and forward command and dropped-packet logs to a SIEM (e.g. with Mandiant's VCSA Hardening & Logging Tool).",
      "Monitor SSH enablement via the VAMI API, creation of new SSO accounts and connections from internal Linux appliances to vCenter."
    ],
    "why_it_matters": "vCenter is the single control plane of virtual infrastructure, and ARMORY CASTLE shows that prompt patching alone is not enough: protection must rely on segmentation, egress control and telemetry from the platform itself.",
    "source_note": "Summary based on the primary source — Mandiant/Google Threat Intelligence Group post of 19 Nov 2026, a follow-up to the 15 Oct 2026 BeyondTrust report. Attribution is GTIG's assessment; the number of victims is not given."
  }
});
