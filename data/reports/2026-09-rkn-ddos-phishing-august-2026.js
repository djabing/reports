RDB.add({
  "id": "2026-09-rkn-ddos-phishing-august-2026",
  "vendor": "rkn",
  "title": "Статистика ЦМУ ССОП Роскомнадзора за август 2026 года: DDoS-атаки, фишинговые ресурсы, нарушения маршрутизации",
  "title_ru": "Роскомнадзор: DDoS-атаки и фишинг в августе 2026 года",
  "url": "https://www.comnews.ru/content/247279/2026-09-09/2026-w37/1008/avgustovskiy-kiberputch-specialisty-roskomnadzora-zablokirovali-bolee-16-tys-ddos-atak",
  "pdf_url": "",
  "published": "2026-09-09",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "landscape",
  "lang": "ru",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "DDoS",
    "фишинг",
    "ежемесячный",
    "статистика"
  ],
  "sectors": [
    "Госсектор",
    "Финансы",
    "Энергетика",
    "Телеком"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "В августе 2026 года Центр мониторинга и управления сетью связи общего пользования (ЦМУ ССОП) Роскомнадзора отразил 1663 DDoS-атаки — в полтора раза больше, чем в июле (1073). Пиковая мощность достигла 562,16 Гбит/с, самая долгая атака длилась почти 10 суток; заблокировано 2917 фишинговых ресурсов и 685 сайтов с вредоносным ПО.",
  "summary": "Ежемесячная статистика ЦМУ ССОП о защите систем госуправления, энергетики, финансового сектора и операторов связи. Число отражённых DDoS-атак выросло с 1073 в июле до 1663 в августе; максимальная мощность составила 562,16 Гбит/с, скорость — 52,88 млн пакетов в секунду, максимальная продолжительность — 9 суток 21 час 9 минут. Атаки чаще всего шли с IP-адресов, зарегистрированных в Бразилии, США, Германии, Аргентине и Индии; главной целью была телекоммуникационная отрасль, больше всего инцидентов пришлось на Центральный федеральный округ. За месяц также заблокированы 2917 фишинговых ресурсов (в июле — 2580) и 685 сайтов с ВПО, выявлены и устранены 1521 нарушение маршрутизации трафика со стороны 274 организаций. Опрошенные ComNews эксперты связывают рост с концом отпускного сезона и подготовкой инфраструктуры атак перед единым днём голосования. В следующие месяцы рост продолжился: 2521 атака в октябре и 3478 в ноябре.",
  "key_findings": [
    "1663 отражённые DDoS-атаки в августе против 1073 в июле — рост примерно в 1,5 раза.",
    "Пиковая мощность — 562,16 Гбит/с и 52,88 млн пакетов в секунду; самая длинная атака — 9 суток 21 час.",
    "Основная цель — телеком; больше всего инцидентов — в Центральном федеральном округе.",
    "Заблокированы 2917 фишинговых ресурсов (+13% к июлю) и 685 сайтов с вредоносным ПО.",
    "Устранено 1521 нарушение маршрутизации трафика со стороны 274 организаций."
  ],
  "stats": [
    {
      "value": "1663",
      "label": "DDoS-атаки отражены в августе"
    },
    {
      "value": "562,16 Гбит/с",
      "label": "пиковая мощность атаки"
    },
    {
      "value": "2917",
      "label": "фишинговых ресурсов заблокировано"
    },
    {
      "value": "1521",
      "label": "нарушение маршрутизации устранено"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1498",
    "T1566"
  ],
  "recommendations": [
    "Операторам связи и госорганам готовить ёмкость защиты от DDoS к пикам активности, связанным с выборами и началом делового сезона.",
    "Не делать выводов об атакующих по стране регистрации IP-адресов: трафик идёт через ботнеты и арендованные облачные мощности.",
    "Отслеживать не только число атак, но и их сложность и длительность — многодневные атаки требуют устойчивых договорённостей с провайдерами защиты."
  ],
  "why_it_matters": "Августовская сводка открывает осенний рост DDoS-активности, который к ноябрю дошёл до 3478 атак в месяц и мощности свыше 1 Тбит/с.",
  "source_note": "Сайт Роскомнадзора (rkn.gov.ru) недоступен из среды сбора; выжимка по публикации ComNews от 09.09.2026, пересказывающей ежемесячный отчёт ЦМУ ССОП. Данные за октябрь и ноябрь — по ранее добавленным на портал сводкам Роскомнадзора.",
  "en": {
    "title": "Roskomnadzor CMU SSOP statistics for August 2026: DDoS attacks, phishing resources, routing violations",
    "tldr": "In August 2026 Roskomnadzor's Centre for Monitoring and Management of the Public Communications Network (CMU SSOP) repelled 1,663 DDoS attacks, one and a half times more than in July (1,073). Peak power reached 562.16 Gbps and the longest attack lasted almost 10 days; 2,917 phishing resources and 685 malware sites were blocked.",
    "summary": "Monthly CMU SSOP statistics on protecting government, energy, financial and telecom systems. The number of DDoS attacks repelled rose from 1,073 in July to 1,663 in August; peak power was 562.16 Gbps, peak rate 52.88 million packets per second, and the longest attack lasted 9 days 21 hours 9 minutes. Attacks most often came from IP addresses registered in Brazil, the USA, Germany, Argentina and India; the main target was the telecom industry, and the Central Federal District saw the most incidents. During the month 2,917 phishing resources (2,580 in July) and 685 malware sites were also blocked, and 1,521 traffic routing violations by 274 organisations were found and fixed. Experts interviewed by ComNews link the rise to the end of the holiday season and attackers preparing infrastructure ahead of the single voting day. The growth continued in the following months: 2,521 attacks in October and 3,478 in November.",
    "key_findings": [
      "1,663 DDoS attacks repelled in August versus 1,073 in July, a rise of about 1.5 times.",
      "Peak power 562.16 Gbps and 52.88 million packets per second; the longest attack lasted 9 days 21 hours.",
      "The main target was telecom; the Central Federal District saw the most incidents.",
      "2,917 phishing resources (+13% on July) and 685 malware sites were blocked.",
      "1,521 traffic routing violations by 274 organisations were fixed."
    ],
    "stats": [
      {
        "value": "1,663",
        "label": "DDoS attacks repelled in August"
      },
      {
        "value": "562.16 Gbps",
        "label": "peak attack power"
      },
      {
        "value": "2,917",
        "label": "phishing resources blocked"
      },
      {
        "value": "1,521",
        "label": "routing violations fixed"
      }
    ],
    "recommendations": [
      "Telecom operators and government bodies should provision DDoS protection capacity for activity peaks around elections and the start of the business season.",
      "Do not draw conclusions about attackers from the country of IP registration: traffic comes through botnets and rented cloud capacity.",
      "Track not only the number of attacks but their complexity and duration; multi-day attacks need durable arrangements with protection providers."
    ],
    "why_it_matters": "The August summary marks the start of the autumn rise in DDoS activity, which by November reached 3,478 attacks a month and peaks above 1 Tbps.",
    "source_note": "The Roskomnadzor website was not reachable from the collection environment; summary based on ComNews's report of 9 Sep 2026 on the monthly CMU SSOP report. October and November figures are from the Roskomnadzor summaries already on the portal."
  }
});
