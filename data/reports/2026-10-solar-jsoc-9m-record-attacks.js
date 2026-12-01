RDB.add({
  "id": "2026-10-solar-jsoc-9m-record-attacks",
  "vendor": "solar",
  "title": "Solar JSOC: в 2026 году из-за ИИ хакеры побили рекорд 2022-го по количеству атак",
  "title_ru": "Solar JSOC: в 2026 году из-за ИИ хакеры побили рекорд 2022-го по количеству атак",
  "url": "https://rt-solar.ru/events/news/7155/",
  "pdf_url": "",
  "published": "2026-10-27",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "landscape",
  "lang": "ru",
  "importance": 3,
  "tier": "analytics",
  "tags": [
    "инциденты",
    "статистика",
    "ИИ в атаках",
    "SOC",
    "квартальный"
  ],
  "sectors": [
    "Ритейл",
    "Промышленность",
    "Финансы",
    "Телеком"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1595",
    "T1204",
    "T1588.007"
  ],
  "tldr": "Solar JSOC зафиксировал 31,7 тыс. подтверждённых инцидентов в российских организациях за январь–сентябрь 2026 года — на 38% больше, чем годом ранее. В III квартале — рекордные 14,3 тыс., на 28% выше прежнего пика 2022 года; доля сетевых атак и разведки выросла с 9% до 19%.",
  "summary": "Отчёт центра мониторинга Solar JSOC за три квартала 2026 года подготовлен к SOC Forum. Учитываются инциденты, подтверждённые заказчиками. После спада во II квартале в III квартале произошёл резкий рост: 14,3 тыс. инцидентов — почти половина всех за период и на 28% больше рекордного III квартала 2022 года. Заражение ВПО остаётся самым частым типом инцидентов (доля выросла с 49% до 55%), а доля сетевых атак и разведки удвоилась — с 9% до 19%, что, по оценке компании, может предшествовать более сложным операциям. По числу критичных инцидентов на организацию лидируют торговля (2153), пищевая промышленность (1998), добыча полезных ископаемых (1857), финансы и страхование (1689) и телеком (1369). Причины роста — ИИ-инструменты, ускоряющие написание ВПО и масштабирование атак, модель Malware-as-a-Service и снижение порога входа благодаря LLM; при этом часть роста объясняется и улучшением средств обнаружения.",
  "key_findings": [
    "31,7 тыс. подтверждённых инцидентов за 9 месяцев 2026 года — на 38% больше, чем годом ранее.",
    "III квартал 2026 года стал рекордным: 14,3 тыс. инцидентов, на 28% выше пика 2022 года.",
    "Доля сетевых атак и разведки выросла вдвое — с 9% до 19%; заражение ВПО — с 49% до 55%.",
    "Больше всего критичных инцидентов на организацию — в торговле, пищевой промышленности и добыче полезных ископаемых.",
    "Solar связывает рост с ИИ и MaaS, оговаривая, что часть прироста дают более совершенные средства обнаружения."
  ],
  "stats": [
    {
      "value": "31,7 тыс.",
      "label": "инцидентов за январь–сентябрь 2026 (+38%)"
    },
    {
      "value": "14,3 тыс.",
      "label": "инцидентов в III квартале — рекорд"
    },
    {
      "value": "19%",
      "label": "доля сетевых атак и разведки (было 9%)"
    },
    {
      "value": "2153",
      "label": "критичных инцидента на организацию в торговле"
    }
  ],
  "recommendations": [
    "Обеспечить непрерывный мониторинг и быстрое отделение критичных сигналов от шума.",
    "Иметь проверенный план реагирования на инциденты.",
    "Рассматривать рост разведки и сетевого сканирования как ранний индикатор подготовки сложных атак и закрывать обнаруженные слабые места периметра."
  ],
  "why_it_matters": "Одна из крупнейших российских выборок SOC-инцидентов фиксирует рекордный уровень атак и смещение к разведке, что согласуется с тезисом об ИИ как ускорителе поиска уязвимостей.",
  "source_note": "Выжимка по пресс-релизу ГК «Солар» от 27.10.2026 с данными Solar JSOC за январь–сентябрь 2026 года; учитываются инциденты, подтверждённые заказчиками. Рекомендации отражают комментарий Дмитрия Иванова и частично продвигают сервис JSOC ONE.",
  "en": {
    "title": "Solar JSOC: AI helped hackers beat the 2022 record for the number of attacks in 2026",
    "tldr": "Solar JSOC recorded 31,700 confirmed incidents at Russian organisations in January-September 2026, 38% more than a year earlier. Q3 set a record of 14,300, 28% above the previous 2022 peak; the share of network attacks and reconnaissance rose from 9% to 19%.",
    "summary": "The Solar JSOC monitoring centre's report for the first three quarters of 2026 was prepared for SOC Forum. It counts incidents confirmed by customers. After a dip in Q2, Q3 saw a sharp rise: 14,300 incidents, almost half of the period's total and 28% above the record Q3 of 2022. Malware infection remains the most common incident type (its share rose from 49% to 55%), while the share of network attacks and reconnaissance doubled from 9% to 19%, which the company says may precede more complex operations. The sectors with the most critical incidents per organisation are trade (2,153), the food industry (1,998), mining (1,857), finance and insurance (1,689) and telecoms (1,369). Drivers include AI tools that speed up malware development and scale attacks, Malware-as-a-Service and the lower entry barrier provided by LLMs, although part of the growth is explained by better detection.",
    "key_findings": [
      "31,700 confirmed incidents over 9 months of 2026, 38% more than a year earlier.",
      "Q3 2026 set a record: 14,300 incidents, 28% above the 2022 peak.",
      "The share of network attacks and reconnaissance doubled from 9% to 19%; malware infection rose from 49% to 55%.",
      "Trade, the food industry and mining saw the most critical incidents per organisation.",
      "Solar links the growth to AI and MaaS, noting that better detection also accounts for part of the increase."
    ],
    "stats": [
      {
        "value": "31,700",
        "label": "incidents in Jan-Sep 2026 (+38%)"
      },
      {
        "value": "14,300",
        "label": "incidents in Q3, a record"
      },
      {
        "value": "19%",
        "label": "share of network attacks and reconnaissance (was 9%)"
      },
      {
        "value": "2,153",
        "label": "critical incidents per organisation in trade"
      }
    ],
    "recommendations": [
      "Ensure continuous monitoring and fast separation of critical signals from noise.",
      "Maintain a tested incident response plan.",
      "Treat rising reconnaissance and network scanning as an early indicator of complex attacks and close discovered perimeter weaknesses."
    ],
    "why_it_matters": "One of the largest Russian samples of SOC incidents shows a record level of attacks and a shift towards reconnaissance, consistent with AI acting as an accelerator of vulnerability discovery.",
    "source_note": "Summary based on the Solar press release of 27 Oct 2026 with Solar JSOC data for January-September 2026; only customer-confirmed incidents are counted. Recommendations reflect comments by Dmitry Ivanov and partly promote the JSOC ONE service."
  }
});
