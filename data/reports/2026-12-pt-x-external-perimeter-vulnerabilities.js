RDB.add({
  "id": "2026-12-pt-x-external-perimeter-vulnerabilities",
  "vendor": "pt",
  "title": "У 88% проверенных компаний нашли опасные уязвимости в системах, доступных из интернета",
  "title_ru": "Positive Technologies (PT X): у 88% проверенных компаний — опасные уязвимости на внешнем периметре, успешных атак на российские организации стало на 40% больше",
  "url": "https://safe.cnews.ru/news/line/2026-12-11_u_88_proverennyh_kompanij",
  "pdf_url": "",
  "published": "2026-12-11",
  "date_precision": "day",
  "added": "2026-12-13",
  "type": "vulnerabilities",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "внешний периметр",
    "управление уязвимостями",
    "ИИ-атаки",
    "открытые сервисы"
  ],
  "sectors": [
    "Ритейл",
    "Промышленность",
    "Транспорт и логистика",
    "ИТ и разработка ПО",
    "Финансы",
    "Телеком"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "По итогам года сопровождения клиентов сервиса PT X специалисты Positive Technologies нашли 6783 уязвимости на внешнем периметре — в среднем около 15 уязвимостей категорий Storm, Critical и High на клиента; хотя бы одна такая есть у 88% компаний. С октября 2025 по сентябрь 2026 года число успешных атак на российские организации выросло на 40%.",
  "summary": "PT X сканировал внешний периметр, конечные устройства и серверы клиентов при подключении и в ходе сопровождения; в выборке — торговля, производство, транспорт, ИТ, финансы и телеком. Регулярно встречаются доступные из интернета системы управления проектами, хранилища исходного кода и другие сервисы, не предназначенные для публичного доступа, а корпоративные сайты и клиентские сервисы бывают напрямую связаны с внутренними системами — через них можно добраться, например, до обработки заказов. В одном расследованном случае от проникновения через внешний сервис до утечки данных из критичных систем прошло три часа; характер и скорость атаки, по оценке экспертов, указывают на участие ИИ-агентов.",
  "key_findings": [
    "6783 уязвимости на внешнем периметре клиентов PT X за год, в среднем около 15 опасных (Storm, Critical, High) на клиента.",
    "Хотя бы одна опасная уязвимость найдена у 88% проверенных компаний.",
    "Число успешных атак на российские организации за октябрь 2025 — сентябрь 2026 года выросло на 40% год к году.",
    "В одном инциденте от проникновения через внешний сервис до утечки из критичных систем прошло три часа; эксперты связывают скорость с ИИ-агентами.",
    "Из интернета доступны системы управления проектами и репозитории кода; клиентские сайты бывают напрямую связаны с внутренними системами."
  ],
  "stats": [
    {
      "value": "88%",
      "label": "компаний с опасной уязвимостью на периметре"
    },
    {
      "value": "6783",
      "label": "уязвимости найдено за год"
    },
    {
      "value": "~15",
      "label": "опасных уязвимостей на клиента"
    },
    {
      "value": "+40%",
      "label": "успешных атак на российские организации"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1190",
    "T1133",
    "T1595"
  ],
  "recommendations": [
    "Автоматизировать выявление опасных изменений на периметре и признаков атаки — ручных проверок недостаточно при атаках, занимающих часы.",
    "Убрать из публичного доступа системы управления проектами, репозитории кода и служебные сервисы; разорвать прямые связи клиентских сайтов с внутренними системами.",
    "Приоритизировать уязвимости по простоте эксплуатации и возможному ущербу для бизнеса, оценив стоимость часа простоя ключевых процессов."
  ],
  "why_it_matters": "Внешний периметр остаётся главным входом в российские компании, а сокращение времени атаки до часов из-за ИИ-агентов делает непрерывный контроль периметра обязательным.",
  "source_note": "Выжимка по публикации CNews от 11.12.2026 с данными Positive Technologies и комментарием директора продукта PT X Владимира Мирошкина; отдельный отчёт не опубликован. Данные отражают клиентов сервиса PT X, а не все российские компании.",
  "en": {
    "title": "88% of assessed companies have dangerous vulnerabilities in internet-facing systems",
    "tldr": "After a year of monitoring PT X customers, Positive Technologies found 6,783 vulnerabilities on their external perimeters, about 15 Storm, Critical or High issues per customer on average; 88% of companies had at least one. Between October 2025 and September 2026 successful attacks on Russian organisations rose by 40%.",
    "summary": "PT X scanned customers' external perimeter, endpoints and servers at onboarding and during ongoing service; the sample spans retail and wholesale, manufacturing, transport, IT, finance and telecoms. Internet-exposed project management systems, source code repositories and other services not meant to be public are found regularly, and corporate websites and customer services are sometimes linked directly to internal systems, giving a path to order processing, for example. In one investigated case, three hours passed from intrusion via an external service to data theft from critical systems; experts say the nature and speed of the attack point to AI agents.",
    "key_findings": [
      "6,783 vulnerabilities on PT X customers' external perimeters in a year, about 15 dangerous (Storm, Critical, High) per customer.",
      "At least one dangerous vulnerability was found at 88% of assessed companies.",
      "Successful attacks on Russian organisations from October 2025 to September 2026 rose 40% year on year.",
      "In one incident three hours passed from intrusion via an external service to a leak from critical systems; experts link the speed to AI agents.",
      "Project management systems and code repositories are exposed to the internet; customer-facing sites are sometimes linked directly to internal systems."
    ],
    "stats": [
      {
        "value": "88%",
        "label": "of companies with a dangerous perimeter vulnerability"
      },
      {
        "value": "6,783",
        "label": "vulnerabilities found in a year"
      },
      {
        "value": "~15",
        "label": "dangerous vulnerabilities per customer"
      },
      {
        "value": "+40%",
        "label": "successful attacks on Russian organisations"
      }
    ],
    "recommendations": [
      "Automate detection of dangerous perimeter changes and attack signs; manual checks are not enough when attacks take hours.",
      "Remove project management systems, code repositories and internal services from public access, and break direct links between customer sites and internal systems.",
      "Prioritise vulnerabilities by ease of exploitation and business impact, estimating the cost of an hour of downtime for key processes."
    ],
    "why_it_matters": "The external perimeter remains the main way into Russian companies, and AI agents cutting attack time to hours make continuous perimeter monitoring essential.",
    "source_note": "Summary based on CNews coverage of 11 December 2026 with Positive Technologies data and comments from PT X product director Vladimir Miroshkin; no separate report was published. The data covers PT X customers, not all Russian companies."
  }
});
