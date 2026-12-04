RDB.add({
  "id": "2026-12-solar-waf-mining-web-attacks",
  "vendor": "solar",
  "title": "Solar WAF: добывающую отрасль РФ накрыло веб-атаками с целью шантажа и шпионажа",
  "title_ru": "Solar WAF: веб-атаки на добывающую отрасль России выросли в 8–9 раз за осень 2026 года",
  "url": "https://rt-solar.ru/events/news/7357/",
  "pdf_url": "",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-04",
  "type": "industry",
  "lang": "ru",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "веб-атаки",
    "WAF",
    "сканирование",
    "SQL-инъекции"
  ],
  "sectors": [
    "Добывающая промышленность",
    "Промышленность",
    "Энергетика",
    "Финансы"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1595.002",
    "T1190",
    "T1199"
  ],
  "tldr": "По данным Solar WAF, в сентябре 2026 года число срабатываний защиты веб-приложений у компаний добывающей отрасли выросло на 821% год к году (69,2 тыс.), в октябре — на 746% (85,6 тыс.). Около 70% активности — сканеры, резко выросли SQL-инъекции, Path Traversal, LFI и SSRF; «Солар» связывает рост с масштабной разведкой и использованием ИИ.",
  "summary": "За январь–октябрь 2026 года добывающая отрасль заняла первое место по росту событий ИБ на веб-приложениях (+88% год к году), опередив машиностроение (+30%), энергетику (+20%), финансы и страхование (+16%) и ИТ (+8%). Осенью рост резко ускорился: в сентябре 69,2 тыс. событий (из них 49,3 тыс., или 71%, — сканеры), в октябре 85,6 тыс. (58,7 тыс., или 69%). Число SQL-инъекций выросло с 398 до 3489 в сентябре и с 300 до 4560 в октябре, Path Traversal — с 50 до 5559, Local File Inclusion — с 50 до 3084, SSRF — с 5 до 1446 (сентябрь–октябрь 2025 против 2026). По оценке «Солара», атакующие пока в основном на этапе разведки; вероятные цели — шантаж через шифрование данных и нарушение процессов, шпионаж и проникновение к связанным госорганизациям и госкорпорациям через доверительные отношения. ИИ позволяет меньшему числу злоумышленников проводить больше сканирований.",
  "key_findings": [
    "Добывающая отрасль — лидер по росту веб-атак за январь–октябрь 2026 года: +88% год к году.",
    "В сентябре и октябре рост составил 821% и 746% соответственно; около 70% событий приходится на сканеры.",
    "Число попыток Path Traversal выросло с 50 до 5559, SSRF — с 5 до 1446, SQL-инъекций — более чем в 8 раз.",
    "Взлом добывающего предприятия может стать промежуточным этапом атаки на связанные госструктуры и госкорпорации.",
    "Учитываются срабатывания защиты, а не успешные атаки — статистика отражает интенсивность разведки и попыток."
  ],
  "stats": [
    {
      "value": "+821%",
      "label": "рост событий ИБ на веб-приложениях добывающей отрасли в сентябре 2026 (год к году)"
    },
    {
      "value": "85,6 тыс.",
      "label": "событий в октябре 2026 (+746%)"
    },
    {
      "value": "~70%",
      "label": "активности — автоматизированные сканеры"
    },
    {
      "value": "+88%",
      "label": "рост веб-атак на отрасль за январь–октябрь 2026"
    }
  ],
  "recommendations": [
    "Защищать внешние веб-приложения средствами WAF и закрывать уязвимости к инъекциям, обходу путей и SSRF.",
    "Ограничивать доступ партнёров и подрядчиков и контролировать доверительные связи с госструктурами и смежными организациями.",
    "Отслеживать признаки массового сканирования как ранний индикатор подготовки целевой атаки."
  ],
  "why_it_matters": "Резкий рост разведки против добывающих компаний указывает на подготовку атак на критически важную отрасль, которая может служить точкой входа в связанные госструктуры.",
  "source_note": "Новость ГК «Солар» по данным сервиса Solar WAF от 03.12.2026; цифры — срабатывания системы защиты, а не подтверждённые инциденты.",
  "en": {
    "title": "Solar WAF: Russia's mining industry hit by web attacks aimed at extortion and espionage",
    "tldr": "According to Solar WAF, web application protection events at Russian mining companies rose 821% year on year in September 2026 (69,200) and 746% in October (85,600). About 70% of the activity came from scanners, and SQL injection, path traversal, LFI and SSRF attempts surged; Solar links the growth to large-scale reconnaissance and the use of AI.",
    "summary": "In January-October 2026 mining led all industries in growth of web application security events (+88% year on year), ahead of machine building (+30%), energy (+20%), finance and insurance (+16%) and IT (+8%). Growth accelerated sharply in autumn: 69,200 events in September (49,300, or 71%, from scanners) and 85,600 in October (58,700, or 69%). SQL injection attempts rose from 398 to 3,489 in September and from 300 to 4,560 in October, path traversal from 50 to 5,559, local file inclusion from 50 to 3,084 and SSRF from 5 to 1,446 (September-October 2025 versus 2026). Solar believes attackers are mostly still in the reconnaissance phase; likely goals are extortion via data encryption and business disruption, espionage and access to connected government bodies and state corporations through trust relationships. AI lets fewer attackers run more scans.",
    "key_findings": [
      "Mining led growth in web attacks in January-October 2026: +88% year on year.",
      "In September and October growth reached 821% and 746% respectively; about 70% of events came from scanners.",
      "Path traversal attempts rose from 50 to 5,559, SSRF from 5 to 1,446, and SQL injection more than eightfold.",
      "Compromising a mining company can be an intermediate step towards attacking connected government bodies and state corporations.",
      "The figures count protection triggers, not successful attacks: they reflect the intensity of reconnaissance and attempts."
    ],
    "stats": [
      {
        "value": "+821%",
        "label": "growth in web application security events in mining in September 2026 (year on year)"
      },
      {
        "value": "85.6K",
        "label": "events in October 2026 (+746%)"
      },
      {
        "value": "~70%",
        "label": "of activity from automated scanners"
      },
      {
        "value": "+88%",
        "label": "growth in web attacks on the industry in January-October 2026"
      }
    ],
    "recommendations": [
      "Protect external web applications with a WAF and fix injection, path traversal and SSRF flaws.",
      "Restrict partner and contractor access and control trust relationships with government bodies and related organisations.",
      "Treat mass scanning as an early indicator of preparation for a targeted attack."
    ],
    "why_it_matters": "The sharp rise in reconnaissance against mining companies points to preparation of attacks on a critical industry that can serve as an entry point into connected government organisations.",
    "source_note": "Solar Group news based on Solar WAF data, 3 December 2026; the figures are protection system triggers, not confirmed incidents."
  }
});
