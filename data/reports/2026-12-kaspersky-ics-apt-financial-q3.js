RDB.add({
  "id": "2026-12-kaspersky-ics-apt-financial-q3",
  "vendor": "kaspersky-ics",
  "title": "APT and financial attacks on industrial organizations in Q3 2026",
  "title_ru": "APT и финансовые атаки на промышленные организации в III квартале 2026",
  "url": "https://ics-cert.kaspersky.com/publications/reports/2026/12/17/apt-and-financial-attacks-on-industrial-organizations-in-q3-2026/",
  "pdf_url": "",
  "published": "2026-12-17",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "ics",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "АСУ ТП",
    "APT",
    "квартальный",
    "кибершпионаж",
    "хактивизм",
    "программы-вымогатели",
    "руткит"
  ],
  "sectors": [
    "Промышленность",
    "Энергетика",
    "ОПК",
    "Аэрокосмическая отрасль",
    "Госсектор"
  ],
  "regions": [
    "Россия",
    "Азия",
    "Ближний Восток",
    "Европа",
    "США",
    "Глобально"
  ],
  "tldr": "Квартальная сводка Kaspersky ICS CERT о публично описанных APT- и финансовых атаках на промышленность: в III квартале 2026 года доминировали проукраинские группы, атакующие Россию, и китайскоязычные группы по всему миру. Ключевые тренды — частое применение руткитов, локализация ландшафта угроз вслед за локализацией ИТ/ОТ и атаки на киберфизические системы с физическими последствиями.",
  "summary": "Обзор собирает отчёты исследователей (Kaspersky, Positive Technologies, BI.ZONE, F6, Solar 4RAYS, Proofpoint, Symantec, Hunt.io, CERT Polska, CISA/FBI и др.) об атаках на промышленные предприятия, раскрытых в III квартале 2026 года, и группирует их по регионам. По России описаны кампании Santa Stealer (ClickFix), CloudAtlas, Core Werewolf (новый CoreRAT), GOFFEE, Hacking Cat, Head Mare (цепочка уязвимостей TrueConf, PhantomCore и PhantomGraph), новые группы Malinsure и Mimbrob, Insolent Hyena, DENOmination (злоупотребление средой Deno) и кампания HelloNet через систему обновления ViPNet. Среди китайскоязычных — обнаружение руткита Daxin и бэкдора Stupig, проработавших в сети жертвы около 13 лет, набор эксплойтов BlueMoon у TA412 и UNK_LateNight против аэрокосмических компаний США, платформа QTFY. ICS CERT выделяет атаки на Польскую энергосистему (остановка ТЭЦ через APN системного оператора), атаки на доступные из интернета ПЛК в США, вымогатель для полупроводниковой компании, портированный на PowerPC, RISC-V, SPARC и s390x, «полуклик»-уязвимость в Outlook Web Access и новые Linux-ботнеты, нацеленные в том числе на промышленные RTU.",
  "key_findings": [
    "Большинство технических отчётов квартала — о проукраинских группах против российских организаций и о китайскоязычных группах по всему миру.",
    "Явный тренд — частое использование руткитов в кампаниях китайскоязычных и корейскоязычных групп; руткит Daxin и бэкдор Stupig работали в сети жертвы около 13 лет до обнаружения.",
    "Ландшафт угроз локализуется вслед за локализацией ИТ/ОТ-экосистем: злоумышленники эксплуатируют слабости местных вендоров и ИТ-подрядчиков (особенно в Южной Корее и России) — пример: HelloNet через систему обновления ViPNet, Head Mare через TrueConf.",
    "Атаки с физическими последствиями: остановка ТЭЦ в Польше через APN системного оператора; атаки на доступные из интернета ПЛК на объектах водоснабжения и энергетики в США.",
    "Инструменты атак на компоненты АСУ ТП уже пишутся с помощью ИИ; вымогатель для полупроводниковой компании портирован на PowerPC, RISC-V, SPARC и IBM s390x."
  ],
  "stats": [
    {
      "value": "~13 лет",
      "label": "руткит Daxin и бэкдор Stupig работали в сети жертвы до обнаружения"
    },
    {
      "value": "4",
      "label": "экзотические платформы (PowerPC, RISC-V, SPARC, s390x), на которые портирован вымогатель"
    }
  ],
  "actors": [
    "Head Mare",
    "GOFFEE",
    "Core Werewolf",
    "CloudAtlas",
    "Hacking Cat",
    "Malinsure",
    "Mimbrob",
    "Insolent Hyena",
    "DENOmination Group",
    "Rare Werewolf",
    "BO Team",
    "Hive0117",
    "TA412",
    "UNK_LateNight",
    "Jewelbug",
    "QTFY",
    "Lazarus",
    "Mirage Kitten",
    "BlueDelta"
  ],
  "malware": [
    "Santa Stealer",
    "CoreRAT",
    "WarpRAT",
    "PhantomCore",
    "PhantomGraph",
    "SafeMostSSH",
    "DenoRAT",
    "HelloInjector",
    "HelloProxy",
    "Daxin",
    "Stupig",
    "ShadowPad",
    "ClientKing"
  ],
  "cves": [
    "CVE-2026-72529",
    "CVE-2026-72530",
    "CVE-2026-21509",
    "CVE-2021-26855"
  ],
  "ttps": [
    "T1566.001",
    "T1190",
    "T1574.002",
    "T1204.004",
    "T1014",
    "T1195.002",
    "T1102"
  ],
  "recommendations": [
    "Проверить отечественное ПО с собственными механизмами обновления (VPN-клиенты, ВКС-серверы) на предмет подмены компонентов и DLL sideloading; своевременно ставить исправления TrueConf.",
    "Не выставлять ПЛК и другие компоненты АСУ ТП в интернет; сегментировать сети энергообъектов и каналы связи с системным оператором.",
    "Распространить EDR и мониторинг на Linux и нестандартные платформы в ОТ-сегменте, включая RTU и периферийные устройства.",
    "Сверить IoC и TTP перечисленных групп с журналами промышленной инфраструктуры и усилить фильтрацию целевого фишинга."
  ],
  "why_it_matters": "Ежеквартальный обзор ICS CERT — единая карта атак на промышленность по всем публичным источникам; в III квартале он фиксирует переход к атакам с физическими последствиями и эксплуатацию локальных ИТ-экосистем, что особенно актуально для российских промышленных компаний.",
  "source_note": "Выжимка по полному тексту отчёта на сайте Kaspersky ICS CERT (обзор собирает публикации разных исследовательских команд; отдельные кампании описаны по первоисточникам, на которые ссылается ICS CERT).",
  "en": {
    "tldr": "Kaspersky ICS CERT's quarterly roundup of publicly reported APT and financial attacks on industry: Q3 2026 was dominated by pro-Ukrainian groups attacking Russia and Chinese-speaking groups worldwide. Key trends are frequent rootkit use, localisation of the threat landscape following the localisation of IT/OT, and attacks on cyber-physical systems with physical consequences.",
    "summary": "The review collects researchers' reports (Kaspersky, Positive Technologies, BI.ZONE, F6, Solar 4RAYS, Proofpoint, Symantec, Hunt.io, CERT Polska, CISA/FBI and others) on attacks against industrial enterprises disclosed in Q3 2026 and groups them by region. For Russia it covers Santa Stealer (ClickFix), CloudAtlas, Core Werewolf (new CoreRAT), GOFFEE, Hacking Cat, Head Mare (a TrueConf vulnerability chain, PhantomCore and PhantomGraph), the new Malinsure and Mimbrob groups, Insolent Hyena, DENOmination (abusing the Deno runtime) and the HelloNet campaign via the ViPNet update system. Among Chinese-speaking actors: the discovery of the Daxin rootkit and Stupig backdoor, which ran in a victim network for about 13 years, the BlueMoon exploit kit used by TA412 and UNK_LateNight against US aerospace firms, and the QTFY platform. ICS CERT highlights attacks on Poland's power grid (a CHP plant halted via the system operator's APN), attacks on internet-exposed PLCs in the US, ransomware built for a semiconductor company and ported to PowerPC, RISC-V, SPARC and s390x, a 'half-click' Outlook Web Access vulnerability and new Linux botnets that also target industrial RTUs.",
    "key_findings": [
      "Most technical reports of the quarter concerned pro-Ukrainian groups targeting Russian organisations and Chinese-speaking groups active worldwide.",
      "A clear trend is frequent rootkit use by Chinese- and Korean-speaking groups; the Daxin rootkit and Stupig backdoor operated in a victim network for about 13 years before detection.",
      "The threat landscape is localising along with IT/OT ecosystems: attackers exploit weaknesses of local vendors and IT providers (notably in South Korea and Russia), e.g. HelloNet via the ViPNet update system and Head Mare via TrueConf.",
      "Attacks with physical consequences: a CHP plant in Poland halted via the system operator's APN; attacks on internet-exposed PLCs at US water and energy facilities.",
      "Tools for attacking ICS components are now being written with AI; ransomware for a semiconductor company was ported to PowerPC, RISC-V, SPARC and IBM s390x."
    ],
    "stats": [
      {
        "value": "~13 years",
        "label": "Daxin rootkit and Stupig backdoor ran in a victim network before detection"
      },
      {
        "value": "4",
        "label": "exotic platforms (PowerPC, RISC-V, SPARC, s390x) the ransomware was ported to"
      }
    ],
    "recommendations": [
      "Check domestic software with its own update mechanisms (VPN clients, videoconferencing servers) for component substitution and DLL sideloading; patch TrueConf promptly.",
      "Do not expose PLCs and other ICS components to the internet; segment power-facility networks and links to the system operator.",
      "Extend EDR and monitoring to Linux and non-standard platforms in OT, including RTUs and edge devices.",
      "Match the IoCs and TTPs of the listed groups against industrial infrastructure logs and strengthen spear-phishing filtering."
    ],
    "why_it_matters": "ICS CERT's quarterly review is a single map of attacks on industry across all public sources; in Q3 it records a shift towards attacks with physical consequences and exploitation of local IT ecosystems, which is especially relevant to Russian industrial companies.",
    "source_note": "Summary based on the full report on the Kaspersky ICS CERT website (the review aggregates publications by various research teams; individual campaigns are described from the primary sources ICS CERT cites)."
  }
});
