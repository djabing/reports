RDB.add({
  "id": "2026-12-solar-insider-factor-2026",
  "vendor": "solar",
  "title": "Фактор инсайдера-2026",
  "title_ru": "«Фактор инсайдера-2026»: 14,7% российских компаний столкнулись с подтверждёнными инсайдерскими инцидентами, 38% запросов к нейросетям содержат конфиденциальные данные",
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
    "14,7% компаний столкнулись с подтверждёнными инсайдерскими инцидентами за год, 23,3% — с подозрительной активностью без подтверждённого ущерба; реальный масштаб, по оценке авторов, выше.",
    "Ведущие сценарии — утечки информации (55,2%), удаление и искажение данных (38,8%), передача учётных данных третьим лицам (34,5%).",
    "Главная группа риска — пользователи с расширенными правами (55,2%).",
    "38% обращений сотрудников крупных компаний к публичным нейросетям содержали конфиденциальные данные; 41% чувствительных запросов — исходный код и конфигурации.",
    "Половина компаний (50,9%) не измеряет эффективность защиты от внутренних угроз; основной барьер — дефицит специалистов (46,6%)."
  ],
  "stats": [
    {
      "value": "14,7%",
      "label": "компаний с подтверждёнными инсайдерскими инцидентами"
    },
    {
      "value": "38%",
      "label": "запросов к публичным нейросетям с конфиденциальными данными"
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
  "why_it_matters": "Каждая седьмая компания уже сталкивалась с подтверждённым внутренним инцидентом, а сотрудники массово переносят чувствительные данные в публичные ИИ-сервисы — внутренний контур становится не менее значимым источником утечек, чем внешние атаки.",
  "source_note": "Выжимка по пресс-релизу ГК «Солар» (04.12.2026) и публикации CNews; полный отчёт в открытом доступе не найден. Данные об инцидентах — по ответам респондентов, данные о нейросетях — по DLP-телеметрии «Солара».",
  "en": {
    "title": "Insider Factor 2026",
    "tldr": "A joint study by Kontur, Solar, Garda and RED Security covering 250 Russian companies: 14.7% faced confirmed insider incidents in the past year and another 23.3% saw suspicious activity. According to Solar Dozor DLP data, 38% of employee requests to public neural networks at large companies in H1 2026 contained confidential information.",
    "summary": "The study covers risks from intentional and accidental actions of users with access to corporate resources. The main scenarios are leaks (55.2%), deletion or distortion of data (38.8%) and sharing credentials with third parties (34.5%); the main risk group is employees with elevated privileges (55.2%). The most sensitive consequences are loss of customer and personal data (48.3%) and damage to financial assets (37.9%). About 60% of companies plan to strengthen data protection in 2027, but 16.4% do not; the barriers are staff shortages (46.6%) and budget (31.9%), and 50.9% of in-depth survey participants use no formal effectiveness metrics. Separately, Solar analysed 12,000 interactions with public neural networks: of sensitive requests, 41% involved source code and configurations, 30% personal and financial data and 18% trade secrets. The authors expect 2027 to bring tighter control of departing and privileged users, access governance for AI agents and integration of DLP with IDM and AI firewalls.",
    "key_findings": [
      "14.7% of companies had confirmed insider incidents in the past year and 23.3% saw suspicious activity without confirmed damage; the authors believe the true scale is higher.",
      "Leading scenarios are information leaks (55.2%), deletion and distortion of data (38.8%) and sharing credentials with third parties (34.5%).",
      "The main risk group is users with elevated privileges (55.2%).",
      "38% of employee requests to public neural networks at large companies contained confidential data; 41% of sensitive requests involved source code and configurations.",
      "Half of companies (50.9%) do not measure the effectiveness of insider threat protection; the main barrier is a shortage of specialists (46.6%)."
    ],
    "stats": [
      {
        "value": "14.7%",
        "label": "of companies with confirmed insider incidents"
      },
      {
        "value": "38%",
        "label": "of requests to public neural networks containing confidential data"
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
    "why_it_matters": "One in seven companies has already faced a confirmed internal incident, and employees are moving sensitive data into public AI services en masse, so the internal perimeter is becoming as significant a source of leaks as external attacks.",
    "source_note": "Summary based on the Solar press release (4 December 2026) and CNews coverage; the full report was not found publicly. Incident data reflects respondent answers; neural network data comes from Solar DLP telemetry."
  }
});
