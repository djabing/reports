RDB.add({
  "id": "2026-11-solar-network-vulnerabilities-q3",
  "vendor": "solar",
  "title": "Обзор сетевых уязвимостей в 3-м квартале 2026 года",
  "title_ru": "Обзор сетевых уязвимостей в 3-м квартале 2026 года",
  "url": "https://rt-solar.ru/solar-4rays/blog/7238/",
  "pdf_url": "https://rt-solar.ru/upload/iblock/b39/frwteb8nmcq6btfnmqondc65i12uzcry/PDF_Uyazvimosti-v-3_m-kvartale.pdf",
  "published": "2026-11-23",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "vulnerabilities",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "уязвимости",
    "эксплойты",
    "ИИ в атаках",
    "веб-уязвимости",
    "безопасность ИИ",
    "квартальный"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально",
    "Россия"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1190",
    "T1203",
    "T1588.005"
  ],
  "tldr": "Solar 4RAYS насчитал 874 новые уязвимости в 569 продуктах за III квартал 2026 года — на 295% больше, чем годом ранее, и на 28% больше, чем во II квартале. 88% имеют сетевой вектор, средняя критичность выросла до 8,15 по CVSS, для 97,4% есть подтверждённый PoC.",
  "summary": "Квартальный обзор центра исследования киберугроз Solar 4RAYS («Солар») основан на ежедневном мониторинге новых уязвимостей и эксплойтов по открытым источникам, исследовательским статьям и профильным каналам. В III квартале 2026 года учтено 874 уязвимости в 569 уникальных продуктах (ОС, библиотеки, ИИ-сервисы, веб-серверы и др.) против 681 во II квартале. Авторы связывают резкий рост с тем, что ИИ ускоряет анализ кода, сравнение уязвимых и исправленных версий и подготовку PoC и эксплойтов. Сетевой вектор имели 768 уязвимостей (87,9%), из них 652 эксплуатируются по HTTP; доля критических и высоких — 86,18% против 73,5% кварталом ранее, 45 сетевых уязвимостей получили 10 баллов CVSS. WordPress лидирует по числу опубликованных PoC и эксплойтов. На ИИ-сервисы и инструменты для LLM-приложений пришлось 7,37% сетевых уязвимостей (4,83% во II квартале) со средней критичностью 8,83; по данным пресс-релиза, их число за год выросло с 15 до 46. Среди уязвимостей вне HTTP чаще всего встречались десериализация недоверенных данных (CWE-502) и внедрение команд (CWE-77), лидер по числу — Apache Camel (18).",
  "key_findings": [
    "874 уязвимости в 569 продуктах за квартал: +295% год к году и +28% к II кварталу (681).",
    "87,9% уязвимостей имеют сетевой вектор; 84,9% сетевых эксплуатируются через HTTP.",
    "Средняя критичность выросла с 7,9 до 8,15 по CVSS (медиана 8,7); доля Critical и High — 86,18% против 73,5%.",
    "Для 97,4% уязвимостей есть подтверждённый PoC; WordPress — лидер по числу опубликованных эксплойтов.",
    "Доля уязвимостей в ИИ-сервисах выросла до 7,37% (с 4,83%), средняя критичность — 8,83; за год их число выросло с 15 до 46 (+207%)."
  ],
  "stats": [
    {
      "value": "874",
      "label": "уязвимости за III квартал 2026"
    },
    {
      "value": "+295%",
      "label": "рост год к году"
    },
    {
      "value": "8,15",
      "label": "средний балл CVSS"
    },
    {
      "value": "7,37%",
      "label": "доля уязвимостей в ИИ-сервисах"
    }
  ],
  "recommendations": [
    "Сократить сроки установки обновлений для браузеров, CMS, инфраструктурного ПО и сетевого оборудования: время от публикации до эксплойта уменьшается.",
    "Отдельно отслеживать обновления ИИ-сервисов и инструментов для LLM-приложений, изолировать среды разработки и ограничивать права контейнеров с моделями.",
    "Разграничить доступ сотрудников к корпоративным системам и проверять код собственных приложений на уязвимости."
  ],
  "why_it_matters": "Обзор количественно показывает, как ИИ ускоряет появление уязвимостей и готовых эксплойтов, а ИИ-сервисы сами становятся заметной частью поверхности атаки — это прямо влияет на SLA патч-менеджмента.",
  "source_note": "Выжимка по публикации в блоге Solar 4RAYS от 23.11.2026 и двум пресс-релизам ГК «Солар» от 23.11.2026 (общий рост уязвимостей и уязвимости ИИ-сервисов). Данные собраны по открытым источникам; в пресс-релизе доля сетевого вектора округлена до 88%, а доля критических — 39%.",
  "en": {
    "title": "Network vulnerabilities review, Q3 2026",
    "tldr": "Solar 4RAYS counted 874 new vulnerabilities in 569 products in Q3 2026, up 295% year on year and 28% on Q2. 88% have a network attack vector, the average CVSS score rose to 8.15, and 97.4% have a confirmed PoC.",
    "summary": "The quarterly review by Solar's threat research center Solar 4RAYS is based on daily monitoring of new vulnerabilities and exploits from open sources, research papers and specialist channels. In Q3 2026 it recorded 874 vulnerabilities in 569 unique products (operating systems, libraries, AI services, web servers and more), compared with 681 in Q2. The authors attribute the sharp rise to AI speeding up code analysis, diffing vulnerable and patched versions, and preparing PoCs and exploits. 768 vulnerabilities (87.9%) had a network vector, 652 of them exploitable over HTTP; Critical and High accounted for 86.18% versus 73.5% the previous quarter, and 45 network vulnerabilities scored CVSS 10. WordPress led in published PoCs and exploits. AI services and tools for building LLM applications accounted for 7.37% of network vulnerabilities (4.83% in Q2) with an average severity of 8.83; according to the press release, their number grew from 15 to 46 year on year. Among non-HTTP network vulnerabilities, deserialization of untrusted data (CWE-502) and command injection (CWE-77) were most common, with Apache Camel leading by count (18).",
    "key_findings": [
      "874 vulnerabilities in 569 products in the quarter: +295% year on year and +28% versus Q2 (681).",
      "87.9% have a network attack vector; 84.9% of network vulnerabilities are exploited over HTTP.",
      "Average severity rose from 7.9 to 8.15 CVSS (median 8.7); Critical and High share is 86.18% versus 73.5%.",
      "97.4% of vulnerabilities have a confirmed PoC; WordPress leads in published exploits.",
      "The share of vulnerabilities in AI services rose to 7.37% (from 4.83%) with average severity 8.83; their number grew from 15 to 46 year on year (+207%)."
    ],
    "stats": [
      {
        "value": "874",
        "label": "vulnerabilities in Q3 2026"
      },
      {
        "value": "+295%",
        "label": "year-on-year growth"
      },
      {
        "value": "8.15",
        "label": "average CVSS score"
      },
      {
        "value": "7.37%",
        "label": "share in AI services"
      }
    ],
    "recommendations": [
      "Shorten patch timelines for browsers, CMS, infrastructure software and network equipment, as time from disclosure to exploit is shrinking.",
      "Track updates for AI services and LLM application tooling separately, isolate development environments and restrict privileges of containers running models.",
      "Segment employee access to corporate systems and test the code of in-house applications for vulnerabilities."
    ],
    "why_it_matters": "The review quantifies how AI accelerates the appearance of vulnerabilities and ready exploits, while AI services themselves become a visible part of the attack surface, which directly affects patch management SLAs.",
    "source_note": "Summary based on the Solar 4RAYS blog post of 23 Nov 2026 and two Solar press releases of 23 Nov 2026 (overall vulnerability growth and AI service vulnerabilities). Data is collected from open sources; the press release rounds the network-vector share to 88% and gives 39% for critical vulnerabilities."
  }
});
