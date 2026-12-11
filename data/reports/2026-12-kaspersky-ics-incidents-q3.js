RDB.add({
  "id": "2026-12-kaspersky-ics-incidents-q3",
  "vendor": "kaspersky-ics",
  "title": "Краткий обзор основных инцидентов в области промышленной кибербезопасности за третий квартал 2026 года",
  "title_ru": "Краткий обзор основных инцидентов в области промышленной кибербезопасности за третий квартал 2026 года",
  "url": "https://ics-cert.kaspersky.ru/publications/reports/2026/12/10/a-brief-overview-of-the-main-incidents-in-industrial-cybersecurity-q3-2026/",
  "pdf_url": "https://ics-cert.kaspersky.ru/media/Kaspersky-ICS-CERT-Q3-2026-a-brief-overview-of-the-main-incidents-in-industrial-cybersecurity-Ru.pdf?download=1",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-11",
  "type": "ics",
  "lang": "ru",
  "importance": 3,
  "tier": "analytics",
  "tags": [
    "промышленная безопасность",
    "критическая инфраструктура",
    "цепочка поставок"
  ],
  "sectors": [],
  "regions": [],
  "tldr": "ICS CERT собрал 158 публично подтверждённых жертвами инцидентов, раскрытых в III квартале. Обзор показывает последствия для промышленности и инфраструктуры; дата раскрытия не всегда совпадает с датой атаки.",
  "summary": "Качественный обзор общедоступных сообщений об инцидентах на промышленных предприятиях, в транспорте, энергетике и коммунальном хозяйстве. Таблица содержит 158 подтверждений, опубликованных в III квартале 2026 года; отдельные атаки произошли раньше. Это не статистика Kaspersky Security Network, не случайная выборка и не оценка распространённости атак во всём промышленном секторе.",
  "key_findings": [
    "В III квартале жертвами публично подтверждены 158 инцидентов; подборка организована по периоду раскрытия, а не обязательно по времени компрометации.",
    "В обзоре описана остановка неназванного британского объекта электрогенерации на четыре дня после кибератаки.",
    "В случае Stadler Rail злоумышленники потребовали 10 млн швейцарских франков после компрометации доступа к общей платформе с поставщиком; собственные системы и производство продолжили работу.",
    "Указанные 10 млн франков — требование вымогателей, а не выплаченный выкуп или установленный ущерб. Этот пример отделяет риск данных цепочки поставок от нарушения технологического процесса."
  ],
  "stats": [
    {
      "value": "158",
      "label": "публичных подтверждений инцидентов в III квартале"
    },
    {
      "value": "4 дня",
      "label": "остановка объекта электрогенерации в одном из случаев"
    },
    {
      "value": "10 млн CHF",
      "label": "требование вымогателей в случае Stadler Rail, не выплата"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "recommendations": [
    "Проверять доступ поставщиков к общим платформам и технической документации.",
    "Разделять сценарии нарушения IT-сервисов, утечки данных и воздействия на АСУ.",
    "Отрабатывать восстановление операций и резервные процедуры для критичных процессов."
  ],
  "why_it_matters": "Разобранные случаи дают материал для отраслевых сценариев реагирования и проверки устойчивости. Число публичных подтверждений нельзя использовать как вероятность инцидента или показатель эффективности средств защиты.",
  "source_note": "Дата и содержание проверены по полному открытому HTML ICS CERT от 10 декабря 2026 года; прямая ссылка PDF найдена в исходной странице. Коллекция публичных сообщений, без общей базы предприятий и оценки нераскрытых инцидентов. 158 относится к подтверждениям в квартале; отдельные даты атак в таблице более ранние.",
  "en": {
    "title": "A brief overview of the main incidents in industrial cybersecurity in Q3 2026",
    "tldr": "ICS CERT compiled 158 incidents publicly confirmed by victims in Q3. The overview illustrates industrial and infrastructure consequences; disclosure dates do not always match attack dates.",
    "summary": "A qualitative overview of public incident disclosures involving industry, transport, energy and utilities. The table contains 158 confirmations published in Q3 2026; some attacks occurred earlier. This is not Kaspersky Security Network telemetry, a random sample or an estimate of attack prevalence across industry.",
    "key_findings": [
      "Victims publicly confirmed 158 incidents in Q3; the collection follows the disclosure period, not necessarily compromise dates.",
      "One case describes a four-day shutdown of an unnamed UK power generation facility following a cyberattack.",
      "In the Stadler Rail case, attackers demanded CHF 10 million after compromising access to a platform shared with a supplier; internal systems and production continued operating.",
      "CHF 10 million was a ransom demand, not a payment or established loss. This case separates supply-chain data risk from industrial process disruption."
    ],
    "stats": [
      {
        "value": "158",
        "label": "public incident confirmations in Q3"
      },
      {
        "value": "4 days",
        "label": "generation facility shutdown in one case"
      },
      {
        "value": "CHF 10m",
        "label": "Stadler Rail ransom demand, not a payment"
      }
    ],
    "recommendations": [
      "Review supplier access to shared platforms and technical documentation.",
      "Distinguish IT-service outages, data theft and direct industrial-control impacts.",
      "Exercise operational recovery and fallback procedures for critical processes."
    ],
    "why_it_matters": "The cases support sector-specific response scenarios and resilience exercises. Public disclosure counts cannot establish incident probability or security-product effectiveness.",
    "source_note": "Publication date and contents checked against the full open ICS CERT HTML dated December 10, 2026; the direct PDF link was located in the source page. This is a collection of public disclosures, without a population denominator or an estimate of undisclosed incidents. The 158 figure refers to confirmations in the quarter; some attack dates in the table are earlier."
  }
});
