RDB.add({
  "id": "2026-12-bizone-corporate-access-risks",
  "vendor": "bizone",
  "title": "Более трети киберинцидентов связаны с рисками корпоративного доступа",
  "title_ru": "Более трети киберинцидентов связаны с рисками корпоративного доступа",
  "url": "https://bi.zone/news/bolee-treti-kiberintsidentov-svyazany-s-riskami-korporativnogo-dostupa/",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-11",
  "type": "landscape",
  "lang": "ru",
  "importance": 3,
  "tier": "analytics",
  "tags": [
    "учётные записи",
    "удалённый доступ"
  ],
  "sectors": [],
  "regions": [],
  "tldr": "В наблюдениях BI.ZONE SOC доля инцидентов с рисками корпоративного доступа достигла 35%. В 67% инцидентов этой группы использовались действующие учётные записи; это не 67% всех инцидентов.",
  "summary": "Краткая публикация результатов собственного анализа BI.ZONE SOC за период с 1 октября 2025 по 1 октября 2026 года. Рассмотрены техники MITRE ATT&CK, связанные с учётными записями, удалёнными сервисами и доступом к инфраструктуре. Абсолютное число инцидентов, организаций и структура выборки не раскрыты, поэтому оценка описывает наблюдения поставщика услуг, а не весь рынок России.",
  "key_findings": [
    "Доля инцидентов, связанных с корпоративным доступом, выросла до 35%; предыдущая доля и абсолютное число случаев не указаны.",
    "Действующие учётные записи использовались в 67% инцидентов исследуемой группы, что затрудняет отделение действий атакующего от легитимных подключений.",
    "Удалённые сервисы встречались в 21% инцидентов, а число соответствующих срабатываний выросло на 30% за год; использование внешних служб удалённого доступа отмечено в 13%.",
    "Доля подбора учётных данных снизилась с 20% до 16%; обнаружение сетевых сервисов отмечено в 13% исследуемой группы, число соответствующих срабатываний удвоилось."
  ],
  "stats": [
    {
      "value": "35%",
      "label": "доля инцидентов с рисками корпоративного доступа"
    },
    {
      "value": "67%",
      "label": "действующие учётные записи внутри исследуемой группы"
    },
    {
      "value": "+30%",
      "label": "годовой рост срабатываний по удалённым сервисам"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "recommendations": [
    "Сопоставлять события авторизации с поведением на конечных устройствах и внутри сети.",
    "Ограничивать полномочия сотрудников, администраторов и поставщиков необходимыми ресурсами.",
    "Проверять контекст удалённого подключения и реагирование на перемещение между системами."
  ],
  "why_it_matters": "Материал помогает уточнить сценарии контроля доступа и корреляции в SOC. Проценты техник нельзя складывать; рост числа срабатываний не равен росту числа успешных атак.",
  "source_note": "Проверена открытая первичная публикация BI.ZONE от 10 декабря 2026 года. Период наблюдений: 01.10.2025–01.10.2026. n, клиентский охват и способ дедупликации не опубликованы; база отдельных процентов сформулирована не полностью, поэтому сохранены формулировки источника. Техники могут пересекаться. Отдельный PDF не найден.",
  "en": {
    "title": "More than a third of cyber incidents are linked to corporate access risks",
    "tldr": "In BI.ZONE SOC observations, access-related incidents reached 35%. Valid accounts appeared in 67% of that study group, not 67% of all incidents.",
    "summary": "A short publication of BI.ZONE SOC analysis covering October 1, 2025 to October 1, 2026. It examines MITRE ATT&CK techniques involving accounts, remote services and infrastructure access. Absolute incident and organization counts and sample composition are not disclosed, so these are provider observations rather than a measure of the entire Russian market.",
    "key_findings": [
      "The access-risk incident share rose to 35%; the previous share and absolute case count are not provided.",
      "Valid accounts appeared in 67% of incidents in the study group, making attacker activity harder to distinguish from legitimate connections.",
      "Remote services appeared in 21% of incidents and corresponding alerts increased 30% year on year; external remote services appeared in 13%.",
      "The credential guessing share fell from 20% to 16%; network service discovery appeared in 13% of the study group and corresponding alerts doubled."
    ],
    "stats": [
      {
        "value": "35%",
        "label": "incident share linked to corporate access risks"
      },
      {
        "value": "67%",
        "label": "valid accounts within the study group"
      },
      {
        "value": "+30%",
        "label": "year-on-year increase in remote-service alerts"
      }
    ],
    "recommendations": [
      "Correlate authentication events with endpoint and network behavior.",
      "Limit staff, administrator and supplier permissions to required resources.",
      "Review remote connection context and response to lateral movement."
    ],
    "why_it_matters": "The findings help refine access-control and SOC correlation scenarios. Technique shares must not be added, and alert growth is not equivalent to growth in successful attacks.",
    "source_note": "The open primary BI.ZONE publication of December 10, 2026 was checked. Observation period: October 1, 2025 to October 1, 2026. Sample size, customer coverage and deduplication are not disclosed; denominators for some percentages are incompletely specified, so source wording is retained. Techniques may overlap. No separate PDF was found."
  }
});
