RDB.add({
  "id": "2026-12-cert-eu-cyber-brief-26-12",
  "vendor": "certeu",
  "title": "Cyber Brief 26-12 - November 2026",
  "title_ru": "CERT-EU, киберобзор за ноябрь 2026: всплеск автономных ИИ-вторжений через ARTEX и Cairn, кража $6,3 млрд у Binance, атаки на холодильные системы",
  "url": "https://www.cert.europa.eu/publications/threat-intelligence/cb26-12/",
  "pdf_url": "https://www.cert.europa.eu/publications/threat-intelligence/cb26-12/pdf",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "landscape",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "ежемесячный",
    "ИИ в атаках",
    "ИИ-агенты",
    "цепочка поставок",
    "кибершпионаж",
    "ЕС"
  ],
  "sectors": [
    "Госсектор",
    "Финансы",
    "ИТ и телеком",
    "Ритейл",
    "Оборона"
  ],
  "regions": [
    "Европа",
    "Глобально"
  ],
  "tldr": "Ежемесячный обзор CERT-EU по 389 открытым отчётам за ноябрь 2026 года. Главная тема — резкий рост сообщений о вторжениях, которые операторы ведут руками автономных ИИ-агентов на базе открытых фреймворков ARTEX, Cairn и CyberStrikeAI. Также в фокусе кража у Binance на $6,3 млрд, атрибутированная КНДР, компрометация Optimizely у 178 организаций и новая волна атак на холодильные системы европейских супермаркетов.",
  "summary": "Самым заметным трендом месяца CERT-EU называет «управляемые человеком автономные вторжения». Китайскоязычный оператор две недели атаковал европейского телеком-оператора силами ИИ-агентов, похищая данные абонентов, биллинга и медицинские данные. Unit 42 описал CL-STA-1238 с фреймворком Cairn: 19 целей, доступ к 10 организациям. Amazon сообщил, как агенты Cairn нашли и проэксплуатировали 0-day в медицинском ПО университета. Microsoft перечислил госгруппировки и киберпреступников, использующих ARTEX, через который также взломаны WorkOS и, вероятно, облако Barracuda. NCSC-CH зафиксировал первые в Швейцарии успешные атаки с участием ИИ-агентов на операторов критической инфраструктуры. Среди прочего: Франция (C4) атрибутировала октябрьские атаки на контроллеры холодильников примерно на 700 объектах подразделению КСИР Shahid Kaveh (не менее 15 пожаров), а в ноябре новая волна затронула более 115 магазинов в семи странах ЕС. Binance потерял около $6,3 млрд после компрометации ноутбука DevOps-инженера (TraderTraitor). Через Optimizely Web вредоносный код попал в скрипты 178 организаций. China-linked Armory Castle эксплуатировала 0-day в VMware vCenter (CVE-2026-123890). В Apache Axis 1.x эксплуатируется RCE (CVE-2026-90436) против Confluence и N-central, в установщике Drupal — CVE-2026-132165. Europol в рамках Operation Endgame изъял 235 серверов и 257 доменов Gootloader, CastleRAT и StealC.",
  "key_findings": [
    "Ноябрь принёс всплеск сообщений об автономных вторжениях под управлением людей с открытыми фреймворками ARTEX, Cairn и CyberStrikeAI — от кибершпионажа до краж криптовалюты.",
    "Европейский телеком-оператор две недели атаковался ИИ-агентами китайскоязычного оператора; агент сам определил 13 организаций на инфраструктуре провайдера как цели.",
    "NCSC-CH получил первые сообщения об успешных атаках с ИИ-агентами на организации и операторов КИИ Швейцарии — все зафиксированные атаки удались.",
    "Binance потерял около $6,3 млрд в криптовалюте после компрометации ноутбука DevOps-инженера; атрибуция — TraderTraitor (КНДР).",
    "Атаки на холодильные системы продолжились: Франция атрибутировала октябрьскую волну (~700 объектов, не менее 15 пожаров) подразделению КСИР, ноябрьская волна затронула более 115 магазинов в 7 странах.",
    "Цепочки поставок: вредоносный код в Optimizely Web у 178 организаций и скомпрометированные версии Microsoft agent-framework в PyPI."
  ],
  "stats": [
    {
      "value": "389",
      "label": "открытых отчётов проанализировано"
    },
    {
      "value": "$6,3 млрд",
      "label": "кража криптовалюты у Binance"
    },
    {
      "value": "178",
      "label": "организаций затронуты компрометацией Optimizely"
    },
    {
      "value": "235 / 257",
      "label": "серверов / доменов изъято в Operation Endgame"
    }
  ],
  "actors": [
    "CL-STA-1238",
    "Armory Castle",
    "TraderTraitor",
    "Shahid Kaveh",
    "GT13",
    "Onyx Sleet",
    "Salt Typhoon"
  ],
  "malware": [
    "ARTEX",
    "Cairn",
    "CyberStrikeAI",
    "Phantom53",
    "Havoc",
    "Gootloader",
    "CastleRAT",
    "StealC"
  ],
  "cves": [
    "CVE-2026-123890",
    "CVE-2026-90436",
    "CVE-2026-132165"
  ],
  "ttps": [
    "T1190",
    "T1078",
    "T1195.002",
    "T1566",
    "T1204.004",
    "T1486"
  ],
  "recommendations": [
    "Сократить внешнюю поверхность атаки и ускорить установку исправлений для периметровых и управляющих систем (vCenter, Confluence, N-central, Drupal, Check Point Management): ИИ-агенты находят и эксплуатируют слабые места за часы.",
    "Отслеживать поведенческие признаки автоматизированных вторжений — массовую разведку, перебор учётных данных и быстрое боковое перемещение — и защищать облачные ключи доступа и токены разработчиков.",
    "Проверить сторонние скрипты и пакеты в цепочке поставок (веб-скрипты, PyPI) и иметь план быстрого отзыва скомпрометированных учётных данных.",
    "Операторам торговых и промышленных объектов — убрать контроллеры холодильного и другого OT-оборудования из прямого доступа в интернет."
  ],
  "why_it_matters": "Обзор CERT-EU даёт компактную картину месяца глазами CERT институтов ЕС и фиксирует перелом: использование открытых агентных фреймворков для реальных вторжений стало массовым и охватывает и госгруппировки, и киберпреступников.",
  "source_note": "Выжимка по веб-версии Cyber Brief 26-12 на сайте CERT-EU (PDF-версия из среды недоступна). Как указывает CERT-EU, выводы и атрибуции отражают открытые источники, а не позицию CERT-EU.",
  "en": {
    "tldr": "CERT-EU's monthly brief based on 389 open-source reports for November 2026. The main theme is a sharp rise in reported intrusions run by operators through autonomous AI agents built on open frameworks such as ARTEX, Cairn and CyberStrikeAI. Also in focus: a USD 6.3 billion theft from Binance attributed to North Korea, the Optimizely compromise affecting 178 organisations, and a new wave of attacks on European supermarket refrigeration systems.",
    "summary": "CERT-EU names human-directed autonomous intrusions as the month's most notable trend. A Chinese-speaking operator spent two weeks attacking a European telecoms provider with AI agents, stealing subscriber, billing and healthcare data. Unit 42 described CL-STA-1238 using the Cairn framework: 19 targets and access at 10 organisations. Amazon reported Cairn agents finding and exploiting a zero-day in a university's medical imaging software. Microsoft listed state-sponsored and criminal actors abusing ARTEX, which was also behind the WorkOS breach and likely the Barracuda cloud intrusion. NCSC-CH recorded the first successful attacks involving AI agents against organisations and critical infrastructure operators in Switzerland. Elsewhere: France (C4) attributed the October attacks on refrigeration controllers at around 700 sites to the IRGC's Shahid Kaveh unit (at least 15 fires), and a new November wave hit more than 115 stores in seven EU countries. Binance lost about USD 6.3 billion after a DevOps engineer's laptop was compromised (TraderTraitor). Malicious code injected via Optimizely Web reached scripts of 178 organisations. China-linked Armory Castle exploited a VMware vCenter zero-day (CVE-2026-123890). An Apache Axis 1.x RCE (CVE-2026-90436) is exploited against Confluence and N-central, and a Drupal installer flaw (CVE-2026-132165) against live sites. Europol's Operation Endgame seized 235 servers and 257 domains used by Gootloader, CastleRAT and StealC.",
    "key_findings": [
      "November saw a surge in reports of human-directed autonomous intrusions using the open ARTEX, Cairn and CyberStrikeAI frameworks, from espionage to cryptocurrency theft.",
      "A European telecoms provider was attacked for two weeks by a Chinese-speaking operator's AI agents; the agent itself identified 13 organisations hosted on the provider as in scope.",
      "NCSC-CH received its first reports of successful AI-agent-assisted attacks on Swiss organisations and critical infrastructure operators; all the reported attacks succeeded.",
      "Binance lost about USD 6.3 billion in cryptocurrency after a DevOps engineer's laptop was compromised; attributed to TraderTraitor (North Korea).",
      "Refrigeration attacks continued: France attributed the October wave (about 700 sites, at least 15 fires) to an IRGC unit, and the November wave hit more than 115 stores in 7 countries.",
      "Supply chain: malicious code via Optimizely Web at 178 organisations and compromised Microsoft agent-framework versions on PyPI."
    ],
    "stats": [
      {
        "value": "389",
        "label": "open-source reports analysed"
      },
      {
        "value": "USD 6.3 bn",
        "label": "cryptocurrency stolen from Binance"
      },
      {
        "value": "178",
        "label": "organisations hit by the Optimizely compromise"
      },
      {
        "value": "235 / 257",
        "label": "servers / domains seized in Operation Endgame"
      }
    ],
    "recommendations": [
      "Shrink the external attack surface and speed up patching of perimeter and management systems (vCenter, Confluence, N-central, Drupal, Check Point Management), since AI agents find and exploit weaknesses within hours.",
      "Watch for behavioural signs of automated intrusions, such as mass reconnaissance, credential testing and rapid lateral movement, and protect cloud access keys and developer tokens.",
      "Review third-party scripts and packages in the supply chain (web scripts, PyPI) and keep a plan to rapidly revoke compromised credentials.",
      "Retail and industrial operators should remove refrigeration controllers and other OT equipment from direct internet exposure."
    ],
    "why_it_matters": "The CERT-EU brief gives a compact view of the month from the EU institutions' CERT and marks a turning point: using open agentic frameworks for real intrusions has become widespread among both state-sponsored actors and cybercriminals.",
    "source_note": "Summary based on the web version of Cyber Brief 26-12 on the CERT-EU site (the PDF version was unreachable from the environment). As CERT-EU notes, conclusions and attributions reflect public sources, not CERT-EU's own position."
  }
});
