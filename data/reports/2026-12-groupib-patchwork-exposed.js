RDB.add({
  "id": "2026-12-groupib-patchwork-exposed",
  "vendor": "groupib",
  "title": "Patchwork Exposed: Revealing the Tradecraft and Operations",
  "title_ru": "Group-IB: открытые рабочие директории Patchwork раскрыли атаки на госорганы и телеком Пакистана и кампании с бэкдором BADNEWS",
  "url": "https://www.group-ib.com/blog/patchwork-exposed/",
  "pdf_url": "",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "открытая директория",
    "целевой фишинг",
    "DLL side-loading",
    "подбор паролей",
    "веб-почта"
  ],
  "sectors": [
    "Госсектор",
    "Телеком",
    "Образование и наука",
    "Энергетика",
    "Оборона"
  ],
  "regions": [
    "Пакистан",
    "Китай",
    "Шри-Ланка",
    "Южная Азия"
  ],
  "tldr": "Group-IB нашла две открытые рабочие директории индийской группировки Patchwork: в них лежали сотни скриптов разведки, подбора паролей и эксплуатации против более чем 100 организаций Пакистана. Файлы операторов позволили связать их с серией фишинговых кампаний 2026 года, доставлявших бэкдор BADNEWS, и найти новую инфраструктуру C2.",
  "summary": "Workspace_A содержала наступательный инструментарий, журналы и результаты работы: сканирование диапазонов IP, поиск API и эндпоинтов SMS/OTP в мобильных приложениях, распыление паролей против веб-почты, SSH, панелей и СУБД, поддельный IMAP-сервер для перехвата учётных данных через Roundcube, подделку сессионных cookie Roundcube по украденному ключу шифрования, попытки эксплуатации Roundcube, Zimbra, Control Web Panel, GeoServer, плагинов WordPress и злоупотребление Cisco Smart Install (из сетевого устройства получена конфигурация). Около трёх пятых из более чем сотни упомянутых организаций — федеральные и провинциальные госорганы Пакистана, около четверти — частный сектор, остальное — провайдеры и телеком. Workspace_B содержала только списки паролей против одной организации: более четырёх пятых паролей — вариации её названия. Связь с Patchwork подтвердило уведомление о недоставке письма, совпавшее с реальным фишинговым письмом со ссылкой на pakonline[.]org (атрибуция — высокая уверенность). Фишинговые кампании шли с взломанных почтовых ящиков и использовали подлинные украденные документы как приманки: зашифрованный RAR с LNK запускает обфусцированный PowerShell, скачивает легитимный подписанный исполняемый файл (Tencent, NVIDIA) с вредоносной DLL и создаёт задачу планировщика под видом обновлений Google/Microsoft; финальная нагрузка — BADNEWS (команды, файлы, скриншоты, кейлоггер). Модифицированная сборка с шифрованием Salsa20 применялась в кампаниях против Китая (университеты, аэрокосмос, энергетика) и Шри-Ланки (военные). C2-серверы прятались за Cloudflare и клонами легитимных сайтов; общие SSL-сертификаты вывели на дополнительные домены, ещё не замеченные в атаках.",
  "key_findings": [
    "Две открытые директории Patchwork дали редкий взгляд на ручную работу операторов: сотни скриптов (одно семейство — от probe2.sh до probe64.sh), журналы и результаты атак.",
    "Workspace_A упоминала более 100 организаций Пакистана — около 60% госорганы, около 25% частный сектор, остальное провайдеры и телеком; подтверждённый доступ ограничен несколькими случаями.",
    "Операторы применяли поддельный IMAP-сервер и подделку cookie Roundcube по украденному ключу шифрования, а также злоупотребляли Cisco Smart Install и получили конфигурацию сетевого устройства.",
    "Фишинг с взломанных ящиков с подлинными документами-приманками доставлял BADNEWS через LNK, PowerShell и DLL side-loading с подписанными файлами Tencent и NVIDIA.",
    "Пересечения инфраструктуры вывели на кампании против Китая и Шри-Ланки и на новые C2-домены, подготовленные для будущих операций."
  ],
  "stats": [
    {
      "value": "100+",
      "label": "организаций Пакистана в рабочей директории"
    },
    {
      "value": "~60%",
      "label": "из них — госорганы"
    },
    {
      "value": ">80%",
      "label": "паролей в списке — вариации названия цели"
    }
  ],
  "actors": [
    "Patchwork"
  ],
  "malware": [
    "BADNEWS",
    "Protego",
    "GoProxy"
  ],
  "cves": [],
  "ttps": [
    "T1566.002",
    "T1204.002",
    "T1059.001",
    "T1574.002",
    "T1053.005",
    "T1110.003",
    "T1190",
    "T1056.001",
    "T1113"
  ],
  "recommendations": [
    "Проверять почтовые серверы Roundcube и Zimbra на актуальность обновлений и не хранить резервные копии конфигурации с ключами шифрования в доступных извне каталогах.",
    "Блокировать или проверять зашифрованные архивы с LNK-файлами во вложениях и ссылках, даже если письмо пришло от знакомого контрагента.",
    "Отключить Cisco Smart Install на сетевых устройствах и защитить веб-почту, SSH и панели от распыления паролей (MFA, блокировка по числу попыток).",
    "Отслеживать задачи планировщика, запускающие подписанные исполняемые файлы из C:\\Users\\Public и C:\\Windows\\Tasks каждую минуту."
  ],
  "why_it_matters": "Редкий случай, когда открытая инфраструктура группировки показывает не только вредоносное ПО, но и ручные приёмы операторов против госорганов и телекома: многие из них (распыление паролей, атаки на веб-почту) закрываются базовой гигиеной.",
  "source_note": "Выжимка по первоисточнику — блогу Group-IB Threat Intelligence (3 декабря 2026 года). Данные получены из публично доступных директорий; Group-IB уведомила затронутые стороны. Упоминание организации в рабочей директории не означает её компрометации.",
  "en": {
    "tldr": "Group-IB found two exposed workspaces of the India-nexus group Patchwork containing hundreds of reconnaissance, password-attack and exploitation scripts aimed at more than 100 organizations in Pakistan. The operators' own files linked them to a series of 2026 phishing campaigns delivering the BADNEWS backdoor and revealed new C2 infrastructure.",
    "summary": "Workspace_A held the offensive toolkit, logs and output: scanning of IP ranges, harvesting of API and SMS/OTP endpoints from mobile apps, password spraying against webmail, SSH, panels and databases, a rogue IMAP server to capture credentials via Roundcube, forging of Roundcube session cookies from a stolen encryption key, exploitation attempts against Roundcube, Zimbra, Control Web Panel, GeoServer and WordPress plugins, and abuse of Cisco Smart Install (configuration data was obtained from a network device). Roughly three in five of the 100+ referenced organizations were federal and provincial government bodies in Pakistan, about a quarter private-sector firms and the rest ISPs and telecoms. Workspace_B held only password lists for one organization, more than four in five of them variations of its name. The link to Patchwork came from a bounce notification matching a delivered phishing email linking to pakonline[.]org (high-confidence attribution). The phishing campaigns were sent from compromised mailboxes and used genuine stolen documents as decoys: an encrypted RAR with an LNK runs obfuscated PowerShell, downloads a legitimately signed executable (Tencent, NVIDIA) with a malicious DLL and creates a scheduled task posing as Google/Microsoft updates; the final payload is BADNEWS (commands, files, screenshots, keylogging). A modified Salsa20-encrypted build was used in campaigns against China (universities, aerospace, energy) and Sri Lanka (armed forces). C2 servers hid behind Cloudflare and cloned legitimate websites; shared SSL certificates exposed further domains not yet seen in attacks.",
    "key_findings": [
      "Two exposed Patchwork directories gave a rare view of hands-on operator work: hundreds of scripts (one family running from probe2.sh to probe64.sh), logs and attack output.",
      "Workspace_A referenced more than 100 organizations in Pakistan, about 60% government bodies, about 25% private sector and the rest ISPs and telecoms; confirmed access was limited to a few cases.",
      "Operators used a rogue IMAP server and forged Roundcube cookies with a stolen encryption key, abused Cisco Smart Install and obtained a network device's configuration.",
      "Phishing from compromised mailboxes with genuine decoy documents delivered BADNEWS via LNK, PowerShell and DLL side-loading of Tencent- and NVIDIA-signed binaries.",
      "Infrastructure overlaps revealed campaigns against China and Sri Lanka and new C2 domains staged for future operations."
    ],
    "stats": [
      {
        "value": "100+",
        "label": "Pakistani organizations in the workspace"
      },
      {
        "value": "~60%",
        "label": "of them government bodies"
      },
      {
        "value": ">80%",
        "label": "of passwords in the list are variations of the target's name"
      }
    ],
    "recommendations": [
      "Keep Roundcube and Zimbra mail servers patched and never leave configuration backups containing encryption keys in externally reachable directories.",
      "Block or inspect encrypted archives containing LNK files in attachments and links, even when the email comes from a known counterparty.",
      "Disable Cisco Smart Install on network devices and protect webmail, SSH and panels against password spraying (MFA, attempt-based lockout).",
      "Monitor scheduled tasks that launch signed executables from C:\\Users\\Public and C:\\Windows\\Tasks every minute."
    ],
    "why_it_matters": "A rare case where exposed group infrastructure reveals not just malware but the operators' manual tradecraft against government and telecom targets; much of it (password spraying, webmail attacks) is countered by basic hygiene.",
    "source_note": "Summary based on the primary source, the Group-IB Threat Intelligence blog (3 December 2026). Data was obtained from publicly accessible directories; Group-IB notified affected parties. A reference to an organization in the workspace does not mean it was compromised."
  }
});
