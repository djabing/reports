RDB.add({
  "id": "2026-12-kaspersky-ai-ticket-bots",
  "vendor": "kaspersky",
  "title": "Охота за удобными местами: злоумышленники начали использовать ИИ-агентов для массовой скупки транспортных билетов",
  "title_ru": "Охота за удобными местами: злоумышленники начали использовать ИИ-агентов для массовой скупки транспортных билетов",
  "url": "https://www.kaspersky.ru/about/press-releases/ohota-za-udobnymi-mestami-zloumyshlenniki-nachali-ispolzovat-ii-agentov-dlya-massovoj-skupki-transportnyh-biletov",
  "pdf_url": "",
  "published": "2026-12-17",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "ai",
  "lang": "ru",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "боты",
    "ИИ-агенты",
    "антифрод",
    "мошенничество"
  ],
  "sectors": [
    "Транспорт",
    "Потребители"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "Kaspersky Fraud Prevention проанализировала сотни GitHub-репозиториев с ботами для поиска и бронирования транспортных билетов в российских сервисах: у 24% проектов 2026 года есть признаки разработки с помощью ИИ. Появились инструменты, позволяющие ИИ-агентам напрямую управлять такими ботами.",
  "summary": "Билетные боты существуют больше 15 лет: они отслеживают появление свободных мест и бронируют их. В недобросовестных схемах массовое бронирование создаёт искусственный дефицит, после чего билеты перепродаются через посредников по завышенной цене, а поток автоматических запросов нагружает сайты перевозчиков. Эксперты Kaspersky Fraud Prevention изучили сотни открытых репозиториев с такими ботами: среди новых проектов 2011–2025 годов следы использования ИИ почти не встречались (исключение — 2023 год, около 6%), а в 2026 году доля выросла до 24%. Кроме того, в 2026 году появились инструменты нового типа, через которые ИИ-агенты сами управляют ботами — ищут направления, отслеживают места и бронируют их, что дополнительно автоматизирует и масштабирует скупку.",
  "key_findings": [
    "У четверти (24%) новых проектов билетных ботов 2026 года есть признаки разработки с помощью ИИ.",
    "В 2011–2025 годах такие признаки почти не встречались; исключение — 2023 год (около 6% репозиториев).",
    "В 2026 году появились инструменты, позволяющие ИИ-агентам напрямую управлять ботами поиска и бронирования билетов.",
    "Массовая скупка ботами создаёт искусственный дефицит и перепродажу по завышенным ценам, бьёт по репутации перевозчиков и нагружает их сайты."
  ],
  "stats": [
    {
      "value": "24%",
      "label": "новых проектов билетных ботов 2026 года с признаками разработки с помощью ИИ"
    },
    {
      "value": "~6%",
      "label": "такая доля в 2023 году"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "recommendations": [
    "Перевозчикам и билетным сервисам анализировать трафик и поведение пользователей, выявляя автоматизированное бронирование.",
    "Использовать антифрод-решения, способные отличать действия ботов и ИИ-агентов от действий людей.",
    "Пассажирам покупать билеты только через официальные каналы и не передавать третьим лицам данные для входа в аккаунты."
  ],
  "why_it_matters": "Пример того, как ИИ-агенты снижают порог входа для автоматизированного фрода: бизнес-логику онлайн-сервисов начинают эксплуатировать не скрипты по жёсткому сценарию, а агенты, способные адаптироваться.",
  "source_note": "Выжимка по пресс-релизу «Лаборатории Касперского» (kaspersky.ru, 17.12.2026); полный отчёт не публиковался, методика (число и критерии отбора репозиториев) раскрыта только в общих чертах.",
  "en": {
    "title": "Hunting for good seats: attackers start using AI agents to buy up transport tickets en masse",
    "tldr": "Kaspersky Fraud Prevention analysed hundreds of GitHub repositories with bots for searching and booking transport tickets on Russian services: 24% of 2026 projects show signs of AI-assisted development. Tools have also appeared that let AI agents control such bots directly.",
    "summary": "Ticket bots have existed for more than 15 years: they watch for available seats and book them. In abusive schemes, mass booking creates artificial scarcity, tickets are then resold through intermediaries at inflated prices, and the flood of automated requests loads carriers' websites. Kaspersky Fraud Prevention experts examined hundreds of public repositories with such bots: signs of AI use were almost absent among new projects from 2011 to 2025 (except 2023, at about 6%), but in 2026 the share rose to 24%. In addition, 2026 saw a new type of tool through which AI agents operate the bots themselves, searching routes, tracking seats and booking them, which further automates and scales ticket hoarding.",
    "key_findings": [
      "A quarter (24%) of new ticket-bot projects in 2026 show signs of AI-assisted development.",
      "In 2011-2025 such signs were almost absent, except in 2023 (about 6% of repositories).",
      "In 2026 tools appeared that let AI agents directly control ticket search and booking bots.",
      "Mass buying by bots creates artificial scarcity and resale at inflated prices, harms carriers' reputation and loads their websites."
    ],
    "stats": [
      {
        "value": "24%",
        "label": "of new 2026 ticket-bot projects show signs of AI-assisted development"
      },
      {
        "value": "~6%",
        "label": "the same share in 2023"
      }
    ],
    "recommendations": [
      "Carriers and ticketing services should analyse traffic and user behaviour to detect automated booking.",
      "Use anti-fraud solutions able to tell bot and AI-agent activity from human activity.",
      "Passengers should buy tickets only through official channels and never share account credentials with third parties."
    ],
    "why_it_matters": "An example of AI agents lowering the barrier to automated fraud: online services' business logic is increasingly abused not by fixed-scenario scripts but by agents that can adapt.",
    "source_note": "Summary based on Kaspersky's press release (kaspersky.ru, 17 Dec 2026); no full report was published and the methodology (number of repositories and selection criteria) is described only in general terms."
  }
});
