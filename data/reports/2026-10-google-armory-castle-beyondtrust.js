RDB.add({
  "id": "2026-10-google-armory-castle-beyondtrust",
  "vendor": "google",
  "title": "ARMORY CASTLE Exploits BeyondTrust",
  "title_ru": "ARMORY CASTLE эксплуатировала уязвимость нулевого дня в BeyondTrust Remote Support",
  "url": "https://cloud.google.com/blog/topics/threat-intelligence/armory-castle-exploits-beyondtrust",
  "pdf_url": "",
  "published": "2026-10-15",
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
    "периметр",
    "учётные данные",
    "пост-эксплуатация"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Mandiant выявила, что ARMORY CASTLE (бывш. UNC5221), которую GTIG считает предположительно связанной с КНР, в конце августа 2026 г. эксплуатировала как уязвимость нулевого дня CVE-2026-102764 в BeyondTrust Remote Support (произвольная загрузка файлов). Группа установила веб-шелл SAWFLY, получила root, пыталась выгрузить хранилище учётных данных устройства, закрепилась через шаблоны конфигурации и прокинула туннель BARECLAW через HAProxy.",
  "summary": "BeyondTrust раскрыла CVE-2026-102764 15.10.2026; уязвимы все поддерживаемые версии Remote Support до 26.2.3, исправление — BT26-05 (SaaS-тенанты пропатчены 9.10.2026). После эксплуатации появился обфусцированный PHP-веб-шелл SAWFLY (mangoapi.php) с шифрованием RC4 и транспортом Base32, отвечающий 404 без нужного параметра. Для повышения прав группа скопировала /bin/sh в /usr/bin/dbus-authd и выставила SUID, затем перебирала синтаксис штатной утилиты bt-secrets, чтобы выгрузить хранилище паролей и ключей, и стирала её журнал. Закрепление — скрипт zz-root-persist в post_boot.d, дописывающий NOPASSWD в шаблон sudoers и пересобирающий конфигурацию через bt-sysconfig, что переживает перезагрузку и сброс настроек. В веб-консоли группа подняла права взломанного администратора на Jump Items до Administrator, открыла сеансы удалённой поддержки к внутренним ПК и выкачала документы штатной передачей файлов. Туннелер BARECLAW (SOCKS5 поверх WebSocket) слушал локальный порт 19800, а изменённый haproxy.conf направлял на него запросы с пути /uidchanarge из интернета. Группа систематически удаляла журналы. GTIG ожидает массовой эксплуатации после раскрытия, как это было в 2024 г. с CVE-2023-46805 и CVE-2024-21887.",
  "key_findings": [
    "Атакующие глубоко знают внутреннее устройство BeyondTrust: используют штатные CLI-утилиты, шаблоны конфигурации и обратный прокси HAProxy.",
    "Закрепление через шаблон sudoers и post_boot.d переживает перезагрузку и сброс конфигурации — чистка устройства не гарантирует выдворения.",
    "Повышение роли Jump Items до Administrator дало постоянный доступ к удалённым сеансам на все подключённые системы.",
    "Журналы устройства удалялись на протяжении всего вторжения, поэтому нужны внешние копии syslog и журналов прокси/WAF.",
    "Группа активна с октября 2023 г. и после раскрытия ранее эксплуатировала уязвимости массово и оппортунистически."
  ],
  "stats": [
    {
      "value": "до 26.2.3",
      "label": "уязвимые версии Remote Support"
    },
    {
      "value": "2",
      "label": "новых семейства ВПО (SAWFLY, BARECLAW)"
    },
    {
      "value": "с 2023",
      "label": "активность ARMORY CASTLE"
    }
  ],
  "actors": [
    "ARMORY CASTLE",
    "UNC5221"
  ],
  "malware": [
    "SAWFLY",
    "BARECLAW"
  ],
  "cves": [
    "CVE-2026-102764",
    "CVE-2023-46805",
    "CVE-2024-21887"
  ],
  "ttps": [
    {
      "id": "T1190",
      "name": "Exploit Public-Facing Application"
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
      "id": "T1548.003",
      "name": "Abuse Elevation Control Mechanism: Sudo and Sudo Caching"
    },
    {
      "id": "T1555",
      "name": "Credentials from Password Stores"
    },
    {
      "id": "T1037",
      "name": "Boot or Logon Initialization Scripts"
    },
    {
      "id": "T1098",
      "name": "Account Manipulation"
    },
    {
      "id": "T1070.002",
      "name": "Indicator Removal: Clear Linux or Mac System Logs"
    },
    {
      "id": "T1572",
      "name": "Protocol Tunneling"
    }
  ],
  "recommendations": [
    "Немедленно установить BT26-05; устройства, доступные из интернета на уязвимой версии, считать потенциально скомпрометированными и при сомнениях пересобирать из чистого образа.",
    "Ротировать учётные данные только после патча или пересборки: администраторы, API-секреты, ключи SAML, содержимое Vault и всё, что вводилось в сеансах поддержки.",
    "Ограничить доступ к /login и /appliance по IP, требовать SAML SSO с фишингоустойчивой MFA и задать роль Jump Items по умолчанию No Access.",
    "Пересылать syslog в SIEM по TLS, логировать URI на обратном прокси/WAF и отслеживать повышение ролей, неизвестные .php-пути и разрывы в журналах."
  ],
  "why_it_matters": "Средства удалённого доступа хранят учётные данные ко множеству внутренних систем, поэтому их компрометация открывает путь во всю сеть; продолжение кампании через vCenter это подтвердило.",
  "source_note": "Выжимка по первоисточнику — публикации Mandiant/Google Threat Intelligence Group от 15.10.2026. Атрибуция — оценка GTIG; число жертв не указано.",
  "en": {
    "tldr": "Mandiant found that ARMORY CASTLE (formerly UNC5221), which GTIG assesses as suspected PRC-nexus, exploited CVE-2026-102764 in BeyondTrust Remote Support (arbitrary file upload) as a zero-day in late August 2026. The group installed the SAWFLY web shell, gained root, tried to dump the appliance credential vault, persisted via configuration templates and exposed the BARECLAW tunneler through HAProxy.",
    "summary": "BeyondTrust disclosed CVE-2026-102764 on 15 Oct 2026; all supported Remote Support versions up to 26.2.3 are affected and the fix is BT26-05 (SaaS tenants were patched on 9 Oct 2026). Exploitation was followed by SAWFLY (mangoapi.php), an obfuscated PHP web shell with RC4 encryption and a Base32 transport that returns 404 without the expected parameter. To escalate privileges the group copied /bin/sh to /usr/bin/dbus-authd with SUID set, then iterated through syntax of the native bt-secrets utility to dump the password and key vault and deleted its log. Persistence came from a zz-root-persist script in post_boot.d that appends NOPASSWD to the sudoers template and rebuilds configuration via bt-sysconfig, surviving reboots and configuration resets. In the web console the group raised a compromised admin's Jump Item roles to Administrator, opened remote support sessions to internal endpoints and pulled documents via the built-in file transfer. The BARECLAW tunneler (SOCKS5 over WebSocket) listened on local port 19800, and a modified haproxy.conf routed internet requests for /uidchanarge to it. Logs were deleted systematically. GTIG expects mass exploitation after disclosure, as seen in 2024 with CVE-2023-46805 and CVE-2024-21887.",
    "key_findings": [
      "The attackers know BeyondTrust internals deeply, abusing native CLI utilities, configuration templates and the HAProxy reverse proxy.",
      "Persistence via the sudoers template and post_boot.d survives reboot and configuration reset, so cleaning the appliance does not guarantee eviction.",
      "Raising Jump Item roles to Administrator gave permanent access to remote sessions on all connected systems.",
      "Appliance logs were deleted throughout the intrusion, so off-box syslog and proxy/WAF logs are essential.",
      "The group has been active since October 2023 and has previously carried out mass opportunistic exploitation after disclosure."
    ],
    "stats": [
      {
        "value": "up to 26.2.3",
        "label": "affected Remote Support versions"
      },
      {
        "value": "2",
        "label": "new malware families (SAWFLY, BARECLAW)"
      },
      {
        "value": "since 2023",
        "label": "ARMORY CASTLE activity"
      }
    ],
    "recommendations": [
      "Apply BT26-05 immediately; treat internet-exposed appliances that ran a vulnerable version as potentially compromised and rebuild from a clean image when in doubt.",
      "Rotate credentials only after patching or rebuilding: admins, API secrets, SAML keys, Vault contents and anything typed into support sessions.",
      "Restrict /login and /appliance by IP, require SAML SSO with phishing-resistant MFA and set the default Jump Item role to No Access.",
      "Forward syslog to a SIEM over TLS, log URIs at a reverse proxy/WAF, and alert on role escalations, unknown .php paths and gaps in logging."
    ],
    "why_it_matters": "Remote access tools hold credentials for many internal systems, so compromising them opens the whole network; the campaign's later move into vCenter confirmed this.",
    "source_note": "Summary based on the primary source — Mandiant/Google Threat Intelligence Group post of 15 Oct 2026. Attribution is GTIG's assessment; the number of victims is not given."
  }
});
