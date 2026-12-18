RDB.add({
  "id": "2026-11-sekoia-india-china-cyber-espionage",
  "vendor": "sekoia",
  "title": "Neighbors being neighborly: A glimpse into the India-China cyber espionage landscape",
  "title_ru": "Sekoia: обзор взаимного кибершпионажа Индии и Китая — группировки, цели и прогноз",
  "url": "https://www.sekoia.com/blog/neighbors-being-neighborly-a-glimpse-into-the-india-china-cyber-espionage-landscape",
  "pdf_url": "",
  "published": "2026-11-17",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "кибершпионаж",
    "госгруппировки",
    "геополитика",
    "критическая инфраструктура",
    "атаки типа watering hole"
  ],
  "sectors": [
    "Госсектор",
    "Оборона",
    "Энергетика",
    "Финансы",
    "Здравоохранение",
    "Наука"
  ],
  "regions": [
    "Индия",
    "Китай",
    "Южная Азия"
  ],
  "actors": [
    "Mustang Panda",
    "RedFoxtrot",
    "RedEcho",
    "APT10",
    "ChamelGang",
    "Evasive Panda",
    "Patchwork",
    "BitterAPT",
    "CNC",
    "Confucius",
    "SideWinder"
  ],
  "malware": [
    "LOTUSLITE",
    "BADNEWS",
    "ORPCBackdoor"
  ],
  "cves": [],
  "ttps": [
    "T1566.001",
    "T1189",
    "T1190",
    "T1574.002",
    "T1486",
    "T1105"
  ],
  "tldr": "Sekoia TDR проанализировала взаимный кибершпионаж Китая и Индии с 2010-х годов: операции продолжались и во время дипломатического потепления 2024–2026 годов. Китайские группы, по оценке Sekoia, имеют преимущество за счёт институционализированного аппарата и эксплуатации zero-day, индийские действуют разрозненнее, через подрядчиков и общий инструментарий.",
  "summary": "Драйверы противостояния — пограничные споры (граница 3488 км), Тибет и преемственность Далай-ламы, гидроэнергетика и трансграничные реки (плотина Медог), фармацевтика, научные исследования и финансы. Китайские группы атаковали индийских оборонных подрядчиков и телеком (RedFoxtrot), 10 организаций энергосистемы и два порта, включая четыре из пяти региональных диспетчерских центров (RedEcho), производителей вакцин (APT10), больницу AIIMS в Дели (ChamelGang, пять серверов выведены из строя более чем на 10 дней), тибетские сайты (Evasive Panda). С апреля 2026 года Mustang Panda атакует индийские банки обновлённым бэкдором LOTUSLITE с приманками под HDFC Bank — Sekoia связывает это с ослаблением ограничений на китайские инвестиции. Индийские группы (Patchwork, CNC, BitterAPT и др.) атакуют китайских дипломатов, экономистов, энергетику, аэрокосмические и морские исследовательские институты; ORPCBackdoor используется сразу несколькими кластерами. Sekoia считает весьма вероятным продолжение и расширение шпионажа; гидроэнергетика и водные ресурсы останутся приоритетными темами.",
  "key_findings": [
    "Кибершпионаж между Индией и Китаем не прекращался даже в период дипломатического потепления 2024–2026 годов.",
    "С апреля 2026 года Mustang Panda атакует индийские банки бэкдором LOTUSLITE на фоне смягчения ограничений на китайские инвестиции.",
    "Китайские группы ранее закреплялись в индийской энергосистеме: затронуты четыре из пяти региональных диспетчерских центров.",
    "Индийские кластеры делят инструменты (ORPCBackdoor, общая инфраструктура GitHub), что затрудняет атрибуцию.",
    "Атрибуция индийских групп основана на оценках вендоров; государственных атрибуций нет."
  ],
  "stats": [
    {
      "value": "10 + 2",
      "label": "организаций энергосистемы и морских порта Индии в кампании RedEcho"
    },
    {
      "value": "4 из 5",
      "label": "региональных диспетчерских центров энергосистемы Индии под атакой"
    },
    {
      "value": "апрель 2026",
      "label": "начало атак Mustang Panda на индийские банки с LOTUSLITE"
    },
    {
      "value": ">10 дней",
      "label": "простоя пяти серверов AIIMS Delhi после атаки 2022 года"
    }
  ],
  "recommendations": [
    "Организациям энергетики, фармацевтики и финансов региона — учитывать долгосрочную шпионскую угрозу и признаки преднамеренного закрепления в сетях.",
    "Отслеживать фишинг с геополитическими, банковскими и университетскими приманками и атаки через сайты сообществ (watering hole).",
    "Своевременно закрывать уязвимости периметра, учитывая использование zero-day китайскими группировками."
  ],
  "why_it_matters": "Отчёт показывает, как геоэкономические решения — например, открытие рынка для инвестиций — сразу меняют цели госгруппировок, а соседние державы используют кибершпионаж как основной канал противостояния ниже порога конфликта.",
  "source_note": "Блог Sekoia Threat Detection & Research (Saee V.), 17.11.2026. Обзор во многом опирается на публикации других вендоров; атрибуции — оценки исследователей, а не правительств.",
  "en": {
    "tldr": "Sekoia TDR analysed mutual cyber espionage between China and India since the 2010s: operations continued even during the 2024-2026 diplomatic thaw. Sekoia judges that Chinese groups hold an edge through an institutionalised apparatus and zero-day exploitation, while Indian groups operate more diffusely through contractors and shared tooling.",
    "summary": "Drivers include border disputes (a 3,488 km border), Tibet and the Dalai Lama's succession, hydropower and transboundary rivers (the Medog dam), pharmaceuticals, scientific research and finance. Chinese groups targeted Indian defence contractors and telecoms (RedFoxtrot), 10 power-sector organisations and two seaports including four of five regional load despatch centres (RedEcho), vaccine makers (APT10), the AIIMS hospital in Delhi (ChamelGang, five servers down for over 10 days) and Tibetan websites (Evasive Panda). Since April 2026 Mustang Panda has hit Indian banks with an updated LOTUSLITE backdoor and HDFC Bank lures, which Sekoia links to eased curbs on Chinese investment. Indian groups (Patchwork, CNC, BitterAPT and others) target Chinese diplomats, economists, energy, and aerospace and marine research institutes; ORPCBackdoor is shared by several clusters. Sekoia considers continued and expanding espionage highly likely, with hydropower and water remaining priority themes.",
    "key_findings": [
      "Cyber espionage between India and China did not stop even during the 2024-2026 diplomatic thaw.",
      "Since April 2026 Mustang Panda has targeted Indian banks with the LOTUSLITE backdoor as curbs on Chinese investment eased.",
      "Chinese groups previously gained footholds in India's power grid, hitting four of five regional load despatch centres.",
      "Indian clusters share tooling (ORPCBackdoor, common GitHub infrastructure), complicating attribution.",
      "Attribution of Indian groups rests on vendor assessments; there are no government attributions."
    ],
    "stats": [
      {
        "value": "10 + 2",
        "label": "Indian power-sector organisations and seaports in the RedEcho campaign"
      },
      {
        "value": "4 of 5",
        "label": "Indian regional load despatch centres targeted"
      },
      {
        "value": "April 2026",
        "label": "start of Mustang Panda's LOTUSLITE attacks on Indian banks"
      },
      {
        "value": ">10 days",
        "label": "downtime of five AIIMS Delhi servers after the 2022 attack"
      }
    ],
    "recommendations": [
      "Energy, pharma and finance organisations in the region should plan for long-term espionage and signs of pre-positioning.",
      "Monitor phishing with geopolitical, banking and university lures and watering-hole attacks on community sites.",
      "Patch perimeter flaws promptly, given Chinese groups' use of zero-days."
    ],
    "why_it_matters": "The report shows how geo-economic decisions, such as opening a market to investment, immediately shift state actors' targets, and how neighbouring powers use cyber espionage as the main sub-threshold channel of rivalry.",
    "source_note": "Sekoia Threat Detection & Research blog (Saee V.), 17 Nov 2026. The overview relies heavily on other vendors' reporting; attributions are researchers' assessments, not governments'."
  }
});
