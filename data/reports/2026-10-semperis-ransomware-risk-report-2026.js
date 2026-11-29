RDB.add({
  "id": "2026-10-semperis-ransomware-risk-report-2026",
  "vendor": "semperis",
  "title": "2026 Ransomware Risk Report",
  "title_ru": "Отчёт о рисках программ-вымогателей 2026",
  "url": "https://www.semperis.com/ransomware-risk-report/",
  "pdf_url": "",
  "published": "2026-10-14",
  "date_precision": "day",
  "added": "2026-11-29",
  "type": "ransomware",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "программы-вымогатели",
    "идентификация",
    "ИИ",
    "опрос"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1486",
    "T1078",
    "T1657"
  ],
  "tldr": "Semperis опросила 1200 ИТ- и ИБ-специалистов из организаций, переживших успешную атаку вымогателей за последние 12 месяцев. В 37% организаций злоумышленники угрожали родственникам или друзьям сотрудников, в 87% случаев атаковали системы идентификации; выкуп заплатили 59%.",
  "summary": "Ежегодный опрос Semperis (исследование проводила Censuswide) охватил 1200 ИТ- и ИБ-специалистов в девяти странах и восьми отраслях; в выборку вошли только организации, пережившие хотя бы одну успешную атаку вымогателей за год. Главный акцент — давление на людей: 37% сообщили об угрозах родственникам или друзьям сотрудников, 23% — о сваттинге (ложных вызовах полиции), четверть — о том, что сотрудникам или их семьям потребовалась медицинская или психологическая помощь. 69% организаций пережили несколько успешных атак за год, что авторы связывают с восстановлением систем до полного устранения доступа злоумышленников. Системы идентификации (Active Directory, Entra ID, Okta) были целью или средством атаки в 87% случаев, при этом выделенные резервные копии идентификационных данных есть лишь у половины организаций. Доля заплативших выкуп снизилась до 59% (69% годом ранее), но выборка в этом году ограничена успешно атакованными организациями, поэтому прямое сравнение некорректно. По данным СМИ, ИИ применялся в 84% описанных атак, а 44% жертв сообщили об эксплуатации их собственных ИИ-агентов или систем.",
  "key_findings": [
    "В 37% опрошенных организаций злоумышленники угрожали родственникам или друзьям сотрудников; 23% сообщили о сваттинге.",
    "Четверть респондентов сообщили, что сотрудникам или их семьям потребовалась медицинская или психологическая помощь из-за угроз.",
    "69% организаций пережили несколько успешных атак вымогателей за год — часто из-за восстановления систем до вытеснения злоумышленника.",
    "Системы идентификации были целью или средством атаки в 87% случаев; выделенные резервные копии идентификационных данных есть у 50% организаций.",
    "Выкуп заплатили 59% организаций; причины — защита данных клиентов, ограничение простоя и репутационного ущерба, невозможность вытеснить атакующих."
  ],
  "stats": [
    {
      "value": "1200",
      "label": "респондентов из организаций, переживших успешную атаку"
    },
    {
      "value": "37%",
      "label": "организаций, где угрожали родственникам или друзьям сотрудников"
    },
    {
      "value": "87%",
      "label": "атак, затронувших системы идентификации"
    },
    {
      "value": "59%",
      "label": "организаций заплатили выкуп"
    }
  ],
  "recommendations": [
    "Включить в план реагирования процедуры на случай угроз сотрудникам и их семьям, заранее наладить контакт с правоохранительными органами.",
    "Не возвращать системы в работу, пока не подтверждено, что доступ атакующих (бэкдоры, скомпрометированные учётные записи) устранён.",
    "Создать выделенные резервные копии и план восстановления Active Directory / Entra ID и других систем идентификации.",
    "Определить роли и каналы коммуникации в кризисном плане и регулярно его обновлять."
  ],
  "why_it_matters": "Фиксирует смещение вымогателей к давлению на людей и подчёркивает, что восстановление идентификационной инфраструктуры — ключевое условие, чтобы не стать жертвой повторной атаки.",
  "source_note": "Выжимка по публикации Help Net Security от 19.10.2026 и материалам СМИ о пресс-релизе Semperis от 14.10.2026; сайт semperis.com из среды сборщика недоступен. Данные — самоотчёт респондентов, не верифицированная статистика; доля «84% атак с ИИ» приводится по СМИ, а для доли атак на системы идентификации в региональных релизах встречается и 92%.",
  "en": {
    "tldr": "Semperis surveyed 1,200 IT and security professionals at organizations hit by a successful ransomware attack in the previous 12 months. Attackers threatened employees' family members or friends at 37% of organizations, identity systems were targeted in 87% of cases, and 59% paid a ransom.",
    "summary": "Semperis' annual survey (fieldwork by Censuswide) covered 1,200 IT and security professionals in nine countries and eight sectors; only organizations that suffered at least one successful ransomware attack in the past year were included. The headline theme is pressure on people: 37% reported threats against employees' relatives or friends, 23% reported swatting, and a quarter said employees or their families needed medical or psychological treatment. 69% of organizations suffered multiple successful attacks in the year, which the authors link to restoring systems before attacker access was removed. Identity systems (Active Directory, Entra ID, Okta) were targeted or exploited in 87% of cases, yet only half of organizations keep dedicated identity backups. The share paying a ransom fell to 59% (69% a year earlier), but this year's sample is restricted to successfully attacked organizations, so a direct comparison is not valid. According to media coverage, AI was involved in 84% of described attacks and 44% of victims said attackers exploited their own AI agents or systems.",
    "key_findings": [
      "At 37% of surveyed organizations attackers threatened employees' relatives or friends; 23% reported swatting.",
      "A quarter of respondents said employees or their families needed medical or psychological treatment because of the threats.",
      "69% of organizations suffered multiple successful ransomware attacks in a year, often because systems were restored before the attacker was evicted.",
      "Identity systems were targeted or exploited in 87% of cases; 50% of organizations have dedicated identity backups.",
      "59% of organizations paid a ransom, citing customer data protection, limiting downtime and reputational damage, and inability to evict attackers."
    ],
    "stats": [
      {
        "value": "1,200",
        "label": "respondents from organizations hit by a successful attack"
      },
      {
        "value": "37%",
        "label": "organizations where employees' relatives or friends were threatened"
      },
      {
        "value": "87%",
        "label": "attacks involving identity systems"
      },
      {
        "value": "59%",
        "label": "organizations that paid a ransom"
      }
    ],
    "recommendations": [
      "Add procedures for threats against employees and their families to the response plan and build law-enforcement contacts before an incident.",
      "Do not return systems to service until attacker access (backdoors, compromised accounts) is confirmed removed.",
      "Maintain dedicated backups and a recovery plan for Active Directory / Entra ID and other identity systems.",
      "Define roles and communication channels in the crisis plan and update it regularly."
    ],
    "why_it_matters": "Documents ransomware's shift toward pressuring people and shows that recovering identity infrastructure is key to avoiding repeat compromise.",
    "source_note": "Summary based on Help Net Security coverage of 19 Oct 2026 and media reports on the Semperis press release of 14 Oct 2026; semperis.com was unreachable from the collector environment. Figures are respondent self-reports, not verified statistics; the 84% AI figure comes from media coverage, and some regional releases give 92% for identity-system involvement."
  }
});
