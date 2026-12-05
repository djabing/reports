RDB.add({
  "id": "2026-10-curator-ddos-q3-2026",
  "vendor": "curator",
  "title": "DDoS, боты и BGP-инциденты в 3 квартале 2026 года: статистика и тренды",
  "title_ru": "CURATOR: DDoS-атаки за девять месяцев 2026 года выросли на 140,7%, атаки на банки — в 7,4 раза, терабитных атак — 20",
  "url": "https://curator.pro/library/blog/ddos-boty-i-bgp-incidenty-v-3-kvartale-2026-goda-statistika-i-trendy/",
  "pdf_url": "",
  "published": "2026-10-13",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "landscape",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "DDoS",
    "ботнеты",
    "финсектор",
    "квартальный",
    "статистика"
  ],
  "sectors": [
    "Финансы",
    "ИТ и телеком",
    "Электронная коммерция"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "Квартальный отчёт CURATOR: число DDoS-атак L3–L4 за январь–сентябрь 2026 года выросло на 140,7% год к году, атаки на банки — на 642% (в 7,4 раза). Финтех получил 41,7% всех инцидентов, атак мощнее 1 Тбит/с зафиксировано 20 против одной годом ранее; самая долгая атака на банк длилась 200 часов.",
  "summary": "В 2025 году за тот же период число атак снижалось на 3,6%, в 2026-м начался резкий рост. Доля финтеха выросла до 41,7% (24,4% в 2025 и 27,4% в 2024), ИТ и телеком — до 21,7%, а доля электронной коммерции почти вдвое снизилась (с 23,4% до 12,8%). Атаки на платёжные системы выросли на 142,6%, на торговые и биржевые площадки — в десятки раз. Рекорд длительности — 200 часов непрерывной нагрузки на банковскую организацию в III квартале (прежний рекорд 2025 года — 119,2 часа), при этом средняя длительность снизилась с 2764 до 1571 секунды, медиана — со 150 до 120 секунд. Доля мультивекторных атак в III квартале — 6,8%, атак одновременно на L3–L4 и L7 — 4,1%. По данным, приводимым ComNews, крупнейший ботнет III квартала насчитывал 3,56 млн устройств (2,09 млн во II квартале), а в III квартале на финтех пришлось 31,3% атак.",
  "key_findings": [
    "Число DDoS-атак L3–L4 за девять месяцев 2026 года выросло на 140,7% год к году (годом ранее — снижение на 3,6%).",
    "Атаки на банки выросли на 642%, на платёжные системы — на 142,6%; финтех — 41,7% всех инцидентов.",
    "20 атак мощностью свыше 1 Тбит/с за девять месяцев против одной в 2025 году и ни одной в 2024-м.",
    "Рекордная атака на банк длилась 200 часов, хотя средняя длительность атак снизилась почти вдвое — до 1571 секунды.",
    "Крупнейший ботнет III квартала вырос до 3,56 млн устройств после спада во II квартале."
  ],
  "stats": [
    {
      "value": "+140,7%",
      "label": "рост числа DDoS-атак за 9 месяцев"
    },
    {
      "value": "×7,4",
      "label": "рост атак на банки"
    },
    {
      "value": "41,7%",
      "label": "доля финтеха в инцидентах"
    },
    {
      "value": "200 ч",
      "label": "самая длительная атака на банк"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1498",
    "T1498.001",
    "T1498.002",
    "T1499.002",
    "T1583.005"
  ],
  "recommendations": [
    "Финансовым организациям — заранее подключить защиту от DDoS с запасом по ёмкости фильтрации на терабитные атаки и проверить сценарии многосуточной нагрузки.",
    "Защищать не только сетевой уровень, но и приложения (L7): комбинированные атаки сложнее отражать.",
    "Отслеживать BGP-инциденты и иметь план переключения маршрутов при длительных атаках."
  ],
  "why_it_matters": "Рост DDoS-атак более чем вдвое и появление регулярных терабитных и многосуточных атак на банки делают защиту от отказа в обслуживании обязательной частью непрерывности бизнеса для финсектора.",
  "source_note": "Первоисточник — блог CURATOR (curator.pro) из среды недоступен; выжимка по публикации SecurityLab (13.10.2026) со ссылкой на отчёт и по ComNews (15.10.2026) — данные о ботнете и доле финтеха за квартал взяты оттуда. Большинство показателей даны за девять месяцев, а не за квартал.",
  "en": {
    "title": "DDoS, bots and BGP incidents in Q3 2026: statistics and trends",
    "tldr": "CURATOR's quarterly report: L3-L4 DDoS attacks in January-September 2026 grew 140.7% year on year, and attacks on banks rose 642% (7.4-fold). Fintech accounted for 41.7% of all incidents, there were 20 attacks above 1 Tbps versus one a year earlier, and the longest attack on a bank lasted 200 hours.",
    "summary": "In the same period of 2025 attack numbers fell by 3.6%; 2026 brought a sharp rise. Fintech's share rose to 41.7% (24.4% in 2025 and 27.4% in 2024), IT and telecom to 21.7%, while e-commerce's share almost halved (from 23.4% to 12.8%). Attacks on payment systems grew 142.6% and on trading and exchange platforms by dozens of times. The duration record was 200 hours of continuous load on a banking organisation in Q3 (the previous 2025 record was 119.2 hours), while average duration fell from 2,764 to 1,571 seconds and the median from 150 to 120 seconds. Multi-vector attacks made up 6.8% in Q3, and attacks hitting both L3-L4 and L7 4.1%. According to figures cited by ComNews, the largest botnet of Q3 numbered 3.56 million devices (2.09 million in Q2), and fintech took 31.3% of attacks in Q3.",
    "key_findings": [
      "L3-L4 DDoS attacks over nine months of 2026 grew 140.7% year on year (after a 3.6% decline a year earlier).",
      "Attacks on banks rose 642% and on payment systems 142.6%; fintech accounted for 41.7% of all incidents.",
      "20 attacks above 1 Tbps in nine months, versus one in 2025 and none in 2024.",
      "The record attack on a bank lasted 200 hours, even though average attack duration nearly halved to 1,571 seconds.",
      "The largest Q3 botnet grew to 3.56 million devices after a dip in Q2."
    ],
    "stats": [
      {
        "value": "+140.7%",
        "label": "growth in DDoS attacks over 9 months"
      },
      {
        "value": "x7.4",
        "label": "growth in attacks on banks"
      },
      {
        "value": "41.7%",
        "label": "fintech share of incidents"
      },
      {
        "value": "200 h",
        "label": "longest attack on a bank"
      }
    ],
    "recommendations": [
      "Financial organisations should connect DDoS protection in advance with filtering capacity headroom for terabit attacks and test multi-day load scenarios.",
      "Protect applications (L7) as well as the network layer, since combined attacks are harder to mitigate.",
      "Monitor BGP incidents and keep a route-switching plan for prolonged attacks."
    ],
    "why_it_matters": "DDoS attacks more than doubling and the emergence of regular terabit and multi-day attacks on banks make denial-of-service protection a mandatory part of business continuity for the financial sector.",
    "source_note": "The primary source, CURATOR's blog (curator.pro), was unreachable from the environment; summary based on SecurityLab (13 October 2026), which links to the report, and ComNews (15 October 2026), the source of the botnet and quarterly fintech figures. Most indicators cover nine months rather than the quarter."
  }
});
