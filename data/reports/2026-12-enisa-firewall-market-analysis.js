RDB.add({
  "id": "2026-12-enisa-firewall-market-analysis",
  "vendor": "enisa",
  "title": "Firewall - Cybersecurity Market Analysis",
  "title_ru": "ENISA: анализ европейского рынка межсетевых экранов — рост выше 10% в год, доминирование поставщиков из США и атаки на периметр",
  "url": "https://www.enisa.europa.eu/publications/firewall-cybersecurity-market-analysis",
  "pdf_url": "https://www.enisa.europa.eu/sites/default/files/2026-12/ENISA_firewall_market.pdf",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "industry",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "рынок ИБ",
    "межсетевые экраны",
    "пограничные устройства",
    "цифровой суверенитет",
    "Cyber Resilience Act",
    "открытый код"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Европа",
    "ЕС"
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2024-3400",
    "CVE-2024-47575",
    "CVE-2025-20333",
    "CVE-2024-55591",
    "CVE-2024-0012",
    "CVE-2023-3519",
    "CVE-2023-27997"
  ],
  "ttps": [
    "T1190",
    "T1133",
    "T1505"
  ],
  "tldr": "ENISA выпустила анализ рынка межсетевых экранов в рамках подготовки к Cyber Resilience Act: рынок зрелый и растёт более чем на 10% в год во всех сегментах, около 69% европейского рынка приходится на крупных поставщиков из США и Израиля. Отдельный раздел посвящён критическим уязвимостям МЭ 2023–2025 годов, через которые атакующие получали root-доступ и ставили бэкдоры.",
  "summary": "Отчёт подготовлен по методике ENISA Cybersecurity Market Analysis Framework (ECSMAF v3.0) на открытых вторичных данных (сбор и анализ — I квартал 2026 года, период 2023 — I кв. 2026 с прогнозом до 2030). В периметр включены аппаратные и программные МЭ, межсетевые экраны нового поколения (NGFW) и WAF; FWaaS исключён, так как услуги не подпадают под CRA, где МЭ отнесены к важным продуктам класса II. Мировой рынок корпоративных МЭ оценён примерно в 12,5 млрд евро в 2025 году (доля Европы — 28%), европейский — 3,31 млрд евро с ростом до 5,32 млрд к 2030 году (CAGR 9,95%); рынок WAF в Европе растёт быстрее всех (CAGR 18,7%). Около 69,2% европейского рынка занимают крупные поставщики (Fortinet, Palo Alto Networks, Check Point, Cisco, Juniper, Sophos), остальные ~30% (около 1 млрд евро) — в основном европейские нишевые производители, на которых работают требования NIS2/GDPR, суверенитет и сертификация EAL4+. ENISA выделяет семь трендов: ИИ в МЭ, рост open source, NGFW как платформа интеграции, проблема шифрованного трафика (более 90% веб-трафика зашифровано), регуляторные требования, цифровой суверенитет и потребность в доверии к инфраструктуре. В разделе об инцидентах перечислены наиболее критичные уязвимости МЭ (PAN-OS, FortiManager, Cisco ASA/FTD, FortiOS, NetScaler) — их эксплуатация давала выполнение кода с root-привилегиями, захват плоскости управления и постоянные бэкдоры; по данным источников, периметр был точкой входа более чем в трети зафиксированных компрометаций.",
  "key_findings": [
    "Рынок МЭ зрелый и конкурентный: прогнозируемый CAGR превышает 10% во всех сегментах, драйвер — встраивание новых функций (ИИ, NGFW, работа с шифрованным трафиком).",
    "Около 69,2% европейского рынка в 2025 году контролировали крупные поставщики из США, Израиля и Великобритании; по отраслевым оценкам, у Fortinet более 50% европейского рынка корпоративных МЭ.",
    "Сертифицированные высоконадёжные компоненты (EAL4+, «без бэкдоров») пока нишевые, но их роль вырастет по мере внедрения NIS2 и Cyber Resilience Act.",
    "Распространение open source (например, pfSense — около 6,5% рынка) даёт малому и среднему бизнесу недорогие и прозрачные решения.",
    "Критические уязвимости МЭ 2023–2025 годов (до CVSS 10.0) массово эксплуатировались: атакующие получали root, меняли правила и закрепляли бэкдоры; пограничные устройства нужно мониторить как единый контур защиты сети."
  ],
  "stats": [
    {
      "value": "≈12,5 млрд €",
      "label": "мировой рынок корпоративных межсетевых экранов в 2025 году (доля Европы — 28%)"
    },
    {
      "value": "3,31 → 5,32 млрд €",
      "label": "европейский рынок корпоративных МЭ в 2025 и 2030 годах (CAGR 9,95%)"
    },
    {
      "value": "69,2%",
      "label": "доля крупных поставщиков из США и других стран вне ЕС на европейском рынке МЭ в 2025 году"
    },
    {
      "value": "18,7%",
      "label": "среднегодовой рост европейского рынка WAF (1,1 → 2,7 млрд € к 2030 году)"
    }
  ],
  "recommendations": [
    "Мониторить атаки на пограничные устройства и управлять МЭ вместе с остальными средствами сетевой защиты как единым контуром.",
    "Оперативно закрывать критические уязвимости МЭ и VPN-шлюзов и проверять устройства на признаки бэкдоров после эксплуатации.",
    "При выборе продуктов учитывать требования CRA и NIS2: secure-by-design, сторонняя оценка соответствия, управление уязвимостями и SBOM.",
    "Для критически важных сетей рассматривать сертифицированные решения (Common Criteria EAL4+) и учитывать зависимость от поставщиков вне ЕС."
  ],
  "why_it_matters": "Межсетевые экраны и VPN-шлюзы остаются одной из главных точек входа для атакующих, а с вступлением в силу CRA к ним предъявят обязательные требования. Отчёт ENISA показывает, как устроен рынок, на какие тренды опираться при закупках и почему периметр нужно защищать как отдельный объект мониторинга.",
  "source_note": "Отчёт ENISA «Firewall — Cybersecurity market analysis» (версия 1.0, декабрь 2026, 32 стр.), прочитан полностью в PDF. Рыночные цифры ENISA приводит по открытым вторичным источникам (медианы оценок аналитических компаний), поэтому они приблизительны; данные по инцидентам — также по открытым источникам.",
  "en": {
    "tldr": "ENISA published a market analysis of firewalls as part of its Cyber Resilience Act preparation: the market is mature and growing by more than 10% a year in every segment, and about 69% of the European market belongs to large US and Israeli vendors. A dedicated section covers the critical firewall vulnerabilities of 2023-2025 that gave attackers root access and persistent backdoors.",
    "summary": "The report follows ENISA's Cybersecurity Market Analysis Framework (ECSMAF v3.0) and uses public secondary data (collected and analysed in Q1 2026, covering 2023 to Q1 2026 with forecasts to 2030). Scope includes hardware and software firewalls, next-generation firewalls (NGFW) and WAFs; FWaaS is excluded because services fall outside the CRA, which classes firewalls as Class II important products. The global enterprise firewall market is put at about EUR 12.5 billion in 2025 (Europe 28%), and the European market at EUR 3.31 billion, rising to EUR 5.32 billion by 2030 (CAGR 9.95%); the European WAF market grows fastest (CAGR 18.7%). Around 69.2% of the European market is held by large vendors (Fortinet, Palo Alto Networks, Check Point, Cisco, Juniper, Sophos), while the remaining ~30% (about EUR 1 billion) is served mostly by specialised European suppliers whose selling points are NIS2/GDPR compliance, sovereignty and EAL4+ certification. ENISA identifies seven trends: AI in firewalls, growing open source, NGFW as an integration platform, encrypted traffic (over 90% of web traffic), regulatory compliance, digital sovereignty and the need for trusted infrastructure. The incident section lists the most critical firewall vulnerabilities (PAN-OS, FortiManager, Cisco ASA/FTD, FortiOS, NetScaler), whose exploitation led to root-level code execution, management-plane takeover and persistent backdoors; according to cited sources, the network edge was the entry point for over a third of reported compromises.",
    "key_findings": [
      "The firewall market is mature and competitive, with forecast CAGRs above 10% in all segments, driven by new built-in capabilities (AI, NGFW, encrypted-traffic handling).",
      "About 69.2% of the European market in 2025 was held by large US, Israeli and UK vendors; industry estimates give Fortinet over 50% of the European enterprise firewall market.",
      "Certified high-assurance components (EAL4+, 'backdoor-free') are still niche but will gain importance as NIS2 and the Cyber Resilience Act are implemented.",
      "The spread of open source (for example, pfSense with about 6.5% of the market) offers SMEs affordable and transparent options.",
      "Critical firewall vulnerabilities of 2023-2025 (up to CVSS 10.0) were exploited at scale: attackers gained root, changed rules and planted backdoors; edge devices must be monitored as one unit with the rest of network defence."
    ],
    "stats": [
      {
        "value": "~EUR 12.5bn",
        "label": "global enterprise firewall market in 2025 (Europe's share 28%)"
      },
      {
        "value": "EUR 3.31bn -> 5.32bn",
        "label": "European enterprise firewall market in 2025 and 2030 (CAGR 9.95%)"
      },
      {
        "value": "69.2%",
        "label": "share of large non-EU vendors in the European firewall market in 2025"
      },
      {
        "value": "18.7%",
        "label": "annual growth of the European WAF market (EUR 1.1bn -> 2.7bn by 2030)"
      }
    ],
    "recommendations": [
      "Monitor attacks on edge devices and manage firewalls together with other network protections as a single defensive layer.",
      "Patch critical firewall and VPN gateway vulnerabilities quickly and check devices for backdoors after exploitation.",
      "Factor CRA and NIS2 requirements into product selection: secure by design, third-party conformity assessment, vulnerability handling and SBOMs.",
      "For critical networks, consider certified products (Common Criteria EAL4+) and account for dependence on non-EU suppliers."
    ],
    "why_it_matters": "Firewalls and VPN gateways remain a top entry point for attackers, and the CRA will soon impose mandatory requirements on them. ENISA's report shows how the market is structured, which trends to rely on when buying, and why the perimeter needs its own monitoring.",
    "source_note": "ENISA report 'Firewall - Cybersecurity market analysis' (version 1.0, December 2026, 32 pages), read in full from the PDF. ENISA's market figures come from public secondary sources (median analyst estimates) and are approximate; incident data also come from public sources."
  }
});
