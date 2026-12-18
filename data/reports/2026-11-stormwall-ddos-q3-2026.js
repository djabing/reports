RDB.add({
  "id": "2026-11-stormwall-ddos-q3-2026",
  "vendor": "stormwall",
  "title": "Эксперты StormWall выявили ключевые тренды в области DDoS-атак в России по итогам 3 квартала 2026 года",
  "title_ru": "StormWall: DDoS в России в III квартале 2026 — терабитные атаки ежемесячно, L7-атак в 3,5 раза больше, ботнет на 9,4 млн IP",
  "url": "https://safe.cnews.ru/news/line/2026-11-09_eksperty_stormwall_vyyavili_klyuchevye",
  "pdf_url": "",
  "published": "2026-11-09",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "landscape",
  "lang": "ru",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "DDoS",
    "ботнеты",
    "атаки L7"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Россия",
    "Латинская Америка"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1498",
    "T1499.002",
    "T1499.003"
  ],
  "tldr": "По данным аналитического центра StormWall, в III квартале 2026 года DDoS-атаки мощнее 2 Тбит/с в России происходили каждый месяц, атак свыше 100 млн пакетов/с стало в четыре раза больше, а число атак на уровне приложений (L7) выросло в 3,5 раза год к году. В июле зафиксирован рекордный ботнет на 9,4 млн IP-адресов.",
  "summary": "Если в III квартале 2025 года атаки мощнее 2 Тбит/с были только в сентябре, то в 2026 году они фиксировались во все три месяца, нередкими стали атаки свыше 3 Тбит/с. Атак свыше 100 млн пакетов/с стало 20,92 тыс. против 5,28 тыс., а атак 20–100 млн пакетов/с — на 13% меньше (70,6 тыс.). L7-атак мощнее 100 тыс. запросов/с стало в 3,7 раза больше (644 против 175), 10–100 тыс. запросов/с — на 90% больше (1631 против 858); преобладали короткие залпы. Крупнейший ботнет в России вырос с 3,1 млн IP годом ранее до 9,4 млн IP, а ботнетов от 1 млн IP в ежемесячных топах стало на 35% больше. Источники атак сместились из Азии в Латинскую Америку: в топ вошли Мексика, США, Вьетнам, Бразилия и Россия, а Тайвань, Сингапур, Китай и Таиланд покинули топ-10. Среди типов атак — многовекторные (46%, рост втрое), зондирующие (31%, рост в 50 раз), L7 (12%) и «ковровые бомбардировки» (8%).",
  "key_findings": [
    "Атаки мощнее 2 Тбит/с стали ежемесячными, нередки атаки свыше 3 Тбит/с.",
    "Атак свыше 100 млн пакетов/с — 20,92 тыс. против 5,28 тыс. годом ранее.",
    "Общее число L7-атак выросло в 3,5 раза, атак мощнее 100 тыс. запросов/с — в 3,7 раза.",
    "Рекордный ботнет в России — 9,4 млн IP (июль 2026) против 3,1 млн годом ранее.",
    "Многовекторных атак стало втрое больше (46% инцидентов), зондирующих — в 50 раз (31%)."
  ],
  "stats": [
    {
      "value": "3,5×",
      "label": "рост числа L7-атак в России год к году"
    },
    {
      "value": "9,4 млн",
      "label": "IP-адресов в крупнейшем ботнете (июль 2026)"
    },
    {
      "value": "20,92 тыс.",
      "label": "атак мощнее 100 млн пакетов/с"
    },
    {
      "value": "46%",
      "label": "доля многовекторных атак"
    }
  ],
  "recommendations": [
    "Рассчитывать защиту на терабитные атаки как регулярный, а не исключительный сценарий.",
    "Защищать уровень приложений (L7) от коротких залповых атак, а не только сетевой уровень.",
    "Учитывать смену географии источников трафика при настройке фильтрации."
  ],
  "why_it_matters": "Квартальная статистика провайдера защиты показывает резкое укрупнение ботнетов и рост сложных многовекторных атак на российские ресурсы, что повышает требования к DDoS-защите бизнеса.",
  "source_note": "Выжимка по публикации CNews от 09.11.2026 со слов представителей StormWall; сайт stormwall.pro недоступен из среды. Данные отражают только трафик клиентов StormWall.",
  "en": {
    "title": "StormWall experts identify key DDoS trends in Russia in Q3 2026",
    "tldr": "According to StormWall's analytics centre, DDoS attacks above 2 Tbps hit Russia every month in Q3 2026, attacks above 100 million packets per second quadrupled, and application-layer (L7) attacks grew 3.5x year on year. A record botnet of 9.4 million IP addresses was recorded in July.",
    "summary": "Whereas in Q3 2025 attacks above 2 Tbps occurred only in September, in 2026 they were seen in all three months, and attacks above 3 Tbps became common. Attacks above 100 million pps rose to 20,920 from 5,280, while 20-100 million pps attacks fell 13% (70,600). L7 attacks above 100,000 requests per second grew 3.7x (644 versus 175) and those of 10,000-100,000 rps grew 90% (1,631 versus 858); short bursts dominated. The largest botnet in Russia grew from 3.1 million IPs a year earlier to 9.4 million, and botnets of 1 million IPs or more in monthly top lists increased by 35%. Attack sources shifted from Asia to Latin America: Mexico, the US, Vietnam, Brazil and Russia led, while Taiwan, Singapore, China and Thailand left the top 10. Attack types were multi-vector (46%, up threefold), probing (31%, up 50x), L7 (12%) and carpet bombing (8%).",
    "key_findings": [
      "Attacks above 2 Tbps became monthly, and attacks above 3 Tbps are common.",
      "Attacks above 100 million pps reached 20,920 versus 5,280 a year earlier.",
      "Total L7 attacks grew 3.5x and those above 100,000 rps 3.7x.",
      "The record botnet in Russia had 9.4 million IPs (July 2026) versus 3.1 million a year earlier.",
      "Multi-vector attacks tripled (46% of incidents) and probing attacks grew 50x (31%)."
    ],
    "stats": [
      {
        "value": "3.5x",
        "label": "year-on-year growth in L7 attacks in Russia"
      },
      {
        "value": "9.4M",
        "label": "IP addresses in the largest botnet (July 2026)"
      },
      {
        "value": "20.92K",
        "label": "attacks above 100 million pps"
      },
      {
        "value": "46%",
        "label": "share of multi-vector attacks"
      }
    ],
    "recommendations": [
      "Plan protection for terabit-scale attacks as a regular rather than exceptional scenario.",
      "Protect the application layer (L7) against short burst attacks, not just the network layer.",
      "Account for the changing geography of attack sources when tuning filtering."
    ],
    "why_it_matters": "Quarterly statistics from a protection provider show sharp growth in botnet size and complex multi-vector attacks on Russian resources, raising the bar for business DDoS protection.",
    "source_note": "Summarised from a CNews item of 9 Nov 2026 based on statements by StormWall representatives; stormwall.pro was unreachable from the environment. Data reflect StormWall customer traffic only."
  }
});
