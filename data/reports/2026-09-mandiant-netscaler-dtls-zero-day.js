RDB.add({
  "id": "2026-09-mandiant-netscaler-dtls-zero-day",
  "vendor": "mandiant",
  "title": "Defending Against Active Exploitation of Citrix NetScaler ADC and Gateway Appliances",
  "title_ru": "Mandiant и GTIG: эксплуатация нулевого дня в Citrix NetScaler через DTLS, веб-шеллы WHIPSHOT и туннелер SLAPSHOT",
  "url": "https://cloud.google.com/blog/topics/threat-intelligence/defending-against-active-exploitation-of-citrix-netscaler-adc-and-gateway-appliances",
  "pdf_url": "",
  "published": "2026-09-29",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "уязвимости нулевого дня",
    "пограничные устройства",
    "веб-шеллы",
    "туннелирование"
  ],
  "sectors": [
    "Госсектор",
    "Финансы",
    "Технологии",
    "Образование",
    "Юридические услуги"
  ],
  "regions": [
    "Северная Америка",
    "Европа"
  ],
  "actors": [],
  "malware": [
    "WHIPSHOT",
    "SLAPSHOT"
  ],
  "cves": [
    "CVE-2026-88772",
    "CVE-2026-88771"
  ],
  "ttps": [
    "T1190",
    "T1505.003",
    "T1548.001",
    "T1572",
    "T1070.002",
    "T1071.001"
  ],
  "tldr": "Mandiant и Google Threat Intelligence Group зафиксировали с начала сентября 2026 года эксплуатацию нулевого дня CVE-2026-88772 в Citrix NetScaler ADC/Gateway: искажённые записи DTLS по UDP/443 приводят к повреждению кучи в NSPPE и выполнению кода с правами root. Атакующие ставили PHP-веб-шеллы, SUID-оболочку и Python-туннелер SLAPSHOT для продвижения во внутреннюю сеть.",
  "summary": "Неназванный актор атаковал организации госсектора, финансов, технологий, образования, юридических и профессиональных услуг в Северной Америке и Европе. Эксплойт доставляется по DTLSv1.0 на UDP/443 и до аутентификации вызывает аварийное завершение Packet Processing Engine с получением root на FreeBSD. Для закрепления меняется httpd.conf: расширения .deb и .sig регистрируются как PHP, а /vpn/media/*.ico перенаправляется на веб-шеллы; /bin/sh получает SUID. Команды передаются в Base64 в нестандартных HTTP-заголовках, логи и crontab вычищаются, ответы маскируются под 404. Веб-шелл WHIPSHOT передаёт запросы туннелеру SLAPSHOT, через который ведётся разведка и кража учётных данных во внутренней сети. Исправления — NetScaler 14.1-73.37 и 13.1-64.23; бюллетень Citrix охватывает CVE-2026-88771…88778. Mandiant напоминает, что в 2025 году около половины уязвимостей нулевого дня в корпоративных продуктах пришлось на пограничные устройства.",
  "key_findings": [
    "CVE-2026-88772 — предаутентификационная уязвимость в NSPPE, эксплуатируемая через DTLS на UDP/443, даёт root на устройстве.",
    "Закрепление через правку httpd.conf (PHP-обработчики для .deb/.sig, алиасы /vpn/media/*.ico) и SUID на /bin/sh переживает перезагрузку.",
    "WHIPSHOT и SLAPSHOT обеспечивают туннель во внутреннюю сеть для разведки и кражи учётных данных; C2 — Base64 в заголовках HTTP_NSC_LDAP и HTTP_X_UX.",
    "Сильный индикатор — SSL_HANDSHAKE_FAILURE с DTLSv1.0 и «Internal Error», за которым в течение минут следует падение NSPPE.",
    "Отключение DTLS не закрывает вторую эксплуатируемую уязвимость CVE-2026-88771 — обязательно обновление."
  ],
  "stats": [
    {
      "value": "~50%",
      "label": "корпоративных 0-day 2025 года — в пограничных устройствах"
    },
    {
      "value": "2",
      "label": "эксплуатируемые уязвимости нулевого дня"
    },
    {
      "value": "5",
      "label": "сегментов-целей: госсектор, финансы, технологии, образование, юрсектор"
    }
  ],
  "recommendations": [
    "Обновиться до NetScaler 14.1-73.37 / 13.1-64.23 или новее; до этого отключить DTLS и блокировать входящий UDP/443 на внешнем периметре.",
    "Ограничить NSIP и интерфейсы управления сетью администраторов и включить запрет исходящих соединений по умолчанию.",
    "При подозрении на компрометацию изолировать устройство, снять снимок с памятью и после обновления сменить все учётные данные, ключи и сертификаты.",
    "Передавать ns.log, httpaccess/httperror и системные логи в SIEM и применить опубликованные YARA-правила и команды поиска."
  ],
  "why_it_matters": "NetScaler — один из главных шлюзов удалённого доступа в мире; очередной 0-day показывает, что пограничные устройства остаются самым выгодным входом для целевых атак и требуют мониторинга как полноценные серверы.",
  "source_note": "Блог Google Threat Intelligence (Mandiant и GTIG), 29.09.2026. Актор в публикации не назван; полный набор IoC доступен в коллекции GTI на VirusTotal для зарегистрированных пользователей.",
  "en": {
    "tldr": "Mandiant and Google Threat Intelligence Group observed exploitation since early September 2026 of the zero-day CVE-2026-88772 in Citrix NetScaler ADC/Gateway: malformed DTLS records over UDP/443 corrupt the heap in NSPPE and yield root code execution. Attackers deployed PHP web shells, a SUID shell and the SLAPSHOT Python tunneler to move into internal networks.",
    "summary": "An unnamed actor targeted government, financial services, technology, education, legal and professional services organisations in North America and Europe. The exploit is delivered over DTLSv1.0 on UDP/443 and, pre-authentication, crashes the Packet Processing Engine to gain root on FreeBSD. Persistence is achieved by editing httpd.conf so that .deb and .sig files are handled as PHP and /vpn/media/*.ico is aliased to web shells; /bin/sh gets SUID. Commands travel Base64-encoded in custom HTTP headers, logs and crontab are scrubbed and responses are disguised as 404s. The WHIPSHOT web shell relays requests to the SLAPSHOT tunneler used for reconnaissance and credential theft inside the network. Fixed builds are NetScaler 14.1-73.37 and 13.1-64.23; Citrix's bulletin covers CVE-2026-88771 to 88778. Mandiant notes that about half of enterprise zero-days in 2025 hit edge devices.",
    "key_findings": [
      "CVE-2026-88772 is a pre-auth flaw in NSPPE exploited via DTLS on UDP/443 that gives root on the appliance.",
      "Persistence via httpd.conf edits (PHP handlers for .deb/.sig, /vpn/media/*.ico aliases) and SUID on /bin/sh survives reboots.",
      "WHIPSHOT and SLAPSHOT provide a tunnel into the internal network for reconnaissance and credential theft; C2 uses Base64 in HTTP_NSC_LDAP and HTTP_X_UX headers.",
      "A strong indicator is SSL_HANDSHAKE_FAILURE with DTLSv1.0 and 'Internal Error' followed within minutes by an NSPPE crash.",
      "Disabling DTLS does not address the second exploited flaw, CVE-2026-88771, so patching is mandatory."
    ],
    "stats": [
      {
        "value": "~50%",
        "label": "of 2025 enterprise zero-days were in edge devices"
      },
      {
        "value": "2",
        "label": "exploited zero-day vulnerabilities"
      },
      {
        "value": "5",
        "label": "targeted segments: government, finance, technology, education, legal"
      }
    ],
    "recommendations": [
      "Upgrade to NetScaler 14.1-73.37 / 13.1-64.23 or later; until then disable DTLS and block inbound UDP/443 at the upstream perimeter.",
      "Restrict NSIP and management interfaces to admin networks and enforce default-deny egress.",
      "If compromise is suspected, isolate the appliance, take a snapshot with memory and, after patching, rotate all credentials, keys and certificates.",
      "Forward ns.log, httpaccess/httperror and system logs to the SIEM and apply the published YARA rules and hunting commands."
    ],
    "why_it_matters": "NetScaler is one of the world's main remote access gateways; another zero-day shows that edge devices remain the most rewarding entry point for targeted attacks and need monitoring like full servers.",
    "source_note": "Google Threat Intelligence blog (Mandiant and GTIG), 29 September 2026. The actor is unnamed; the full IoC set is in a GTI collection on VirusTotal for registered users."
  }
});
