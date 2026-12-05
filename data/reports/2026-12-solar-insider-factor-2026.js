RDB.add({
  "id": "2026-12-solar-insider-factor-2026",
  "vendor": "solar",
  "title": "Фактор инсайдера-2026",
  "title_ru": "«Фактор инсайдера-2026»: внутренние инциденты, планы защиты данных и риски публичного ИИ",
  "url": "https://rt-solar.ru/events/news/7363/",
  "pdf_url": "",
  "published": "2026-12-04",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "industry",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "инсайдеры",
    "утечки данных",
    "DLP",
    "теневой ИИ",
    "опрос"
  ],
  "sectors": [
    "Все отрасли",
    "Крупный бизнес"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "Совместное исследование «Контура», ГК «Солар», «Гарды» и RED Security по 250 российским компаниям: 14,7% столкнулись с подтверждёнными инсайдерскими инцидентами за год, ещё 23,3% — с подозрительной активностью. По данным DLP Solar Dozor, 38% обращений сотрудников крупных компаний к публичным нейросетям в I полугодии 2026 года содержали конфиденциальную информацию.",
  "summary": "Исследование посвящено рискам умышленных и ошибочных действий пользователей с доступом к корпоративным ресурсам. Главные сценарии — утечки (55,2%), удаление или искажение данных (38,8%) и передача учётных данных третьим лицам (34,5%); основная группа риска — сотрудники с расширенными правами (55,2%). Самые чувствительные последствия — потеря клиентских и персональных данных (48,3%) и ущерб финансовым активам (37,9%). Около 60% компаний планируют усилить защиту данных в 2027 году, но 16,4% не намерены этого делать; барьеры — дефицит кадров (46,6%) и бюджета (31,9%), а 50,9% участников углублённого опроса не используют формальные метрики эффективности. Отдельно «Солар» проанализировал 12 тыс. взаимодействий с публичными нейросетями: среди чувствительных запросов 41% — исходный код и конфигурации, 30% — персональные и финансовые данные, 18% — коммерческая тайна. Авторы ожидают в 2027 году контроля увольняющихся и привилегированных пользователей, управления доступом ИИ-агентов и интеграции DLP с IDM и AI Firewall.",
  "key_findings": [
    "14,7% опрошенных компаний сообщили о подтверждённых инсайдерских инцидентах за последний год, ещё 23,3% — о подозрительной активности без подтверждённого ущерба.",
    "Ведущие сценарии — утечки информации (55,2%), удаление и искажение данных (38,8%), передача учётных данных третьим лицам (34,5%).",
    "Главная группа риска — пользователи с расширенными правами (55,2%).",
    "38% обращений сотрудников крупных компаний к публичным нейросетям содержали конфиденциальные данные; 41% чувствительных запросов — исходный код и конфигурации.",
    "50,9% участников углублённого опроса не используют формальные метрики эффективности; размер этой подвыборки не указан. Дефицит специалистов отметили 46,6% участников опроса."
  ],
  "stats": [
    {
      "value": "14,7%",
      "label": "опрошенных компаний сообщили о подтверждённых внутренних инцидентах"
    },
    {
      "value": "38%",
      "label": "из 12 тыс. зафиксированных ИИ-взаимодействий содержали конфиденциальные данные"
    },
    {
      "value": "55,2%",
      "label": "считают утечки главным сценарием"
    },
    {
      "value": "250",
      "label": "компаний в выборке"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1078",
    "T1567",
    "T1485",
    "T1565.001"
  ],
  "recommendations": [
    "Связать кадровые события с управлением учётными записями: оперативно ограничивать права увольняющихся и контролировать привилегированных пользователей.",
    "Ввести политики обращения с конфиденциальной информацией независимо от канала, включая публичные нейросети, и контролировать теневой ИИ (DLP, AI Firewall).",
    "Определить права, журналирование и контроль изменений данных для ИИ-агентов.",
    "Измерять эффективность защиты: долю ложных срабатываний DLP, полноту доказательной базы, повторяемость нарушений."
  ],
  "why_it_matters": "Результаты помогают планировать контроль внутренних рисков, доступов и передачи данных в ИИ-сервисы. Намерение усилить защиту не означает утверждённый бюджет или закупку; при выборе решений полезно измерять точность выявления и нагрузку на аналитиков.",
  "source_note": "По официальному релизу ГК «Солар» от 04.12.2026: совместный опрос представителей 250 российских компаний, самоотчёты специалистов и руководителей служб безопасности. Способ отбора, сроки опроса и размер углублённой подвыборки не раскрыты. Отдельные 12 тыс. взаимодействий с ИИ — телеметрия Solar Dozor за I полугодие 2026 года, а не ответы этих 250 компаний; число организаций в этой телеметрии не указано. 41% относится только к запросам с чувствительными данными. Обобщать проценты на все российские компании нельзя. Полный отчёт и отдельный PDF не найдены; прогнозы на 2027 год отделены от наблюдений. Сопоставление MITRE ATT&CK — редакционное.",
  "en": {
    "title": "Insider Factor 2026",
    "tldr": "A joint study by Kontur, Solar, Garda and RED Security covering 250 Russian companies: 14.7% faced confirmed insider incidents in the past year and another 23.3% saw suspicious activity. According to Solar Dozor DLP data, 38% of employee requests to public neural networks at large companies in H1 2026 contained confidential information.",
    "summary": "The study covers risks from intentional and accidental actions of users with access to corporate resources. The main scenarios are leaks (55.2%), deletion or distortion of data (38.8%) and sharing credentials with third parties (34.5%); the main risk group is employees with elevated privileges (55.2%). The most sensitive consequences are loss of customer and personal data (48.3%) and damage to financial assets (37.9%). About 60% of companies plan to strengthen data protection in 2027, but 16.4% do not; the barriers are staff shortages (46.6%) and budget (31.9%), and 50.9% of in-depth survey participants use no formal effectiveness metrics. Separately, Solar analysed 12,000 interactions with public neural networks: of sensitive requests, 41% involved source code and configurations, 30% personal and financial data and 18% trade secrets. The authors expect 2027 to bring tighter control of departing and privileged users, access governance for AI agents and integration of DLP with IDM and AI firewalls.",
    "key_findings": [
      "14.7% of surveyed companies reported confirmed insider incidents in the past year; another 23.3% reported suspicious activity without confirmed damage.",
      "Leading scenarios are information leaks (55.2%), deletion and distortion of data (38.8%) and sharing credentials with third parties (34.5%).",
      "The main risk group is users with elevated privileges (55.2%).",
      "38% of employee requests to public neural networks at large companies contained confidential data; 41% of sensitive requests involved source code and configurations.",
      "50.9% of in-depth survey participants use no formal effectiveness metrics; this subsample size is not disclosed. Staff shortages were cited by 46.6% of survey respondents."
    ],
    "stats": [
      {
        "value": "14.7%",
        "label": "of surveyed companies reported confirmed insider incidents"
      },
      {
        "value": "38%",
        "label": "of 12,000 observed AI interactions contained confidential information"
      },
      {
        "value": "55.2%",
        "label": "see leaks as the main scenario"
      },
      {
        "value": "250",
        "label": "companies in the sample"
      }
    ],
    "recommendations": [
      "Link HR events to account management: promptly restrict rights of departing staff and monitor privileged users.",
      "Introduce channel-independent policies for confidential information, including public neural networks, and control shadow AI (DLP, AI firewall).",
      "Define permissions, logging and data-change control for AI agents.",
      "Measure protection effectiveness: DLP false-positive rate, completeness of evidence and repeat violations."
    ],
    "why_it_matters": "The findings can inform insider-risk, access and AI data-sharing controls. An intention to strengthen protection does not establish an approved budget or purchase; detection accuracy and analyst workload are useful measures when evaluating solutions.",
    "source_note": "Based on the official Solar release dated 4 December 2026: a joint survey of representatives of 250 Russian companies, with self-reported answers from security staff and leaders. Sampling, survey dates and the size of the in-depth subsample are not disclosed. The separate 12,000 AI interactions are Solar Dozor telemetry from H1 2026, not survey answers from those 250 companies; its organisation count is unspecified. The 41% figure refers only to sensitive requests. Percentages cannot be extrapolated to all Russian companies. No full report or separate PDF was found; 2027 forecasts are distinct from observations. MITRE ATT&CK mapping is editorial."
  }
});
