RDB.add({
  "id": "2026-07-fstec-bdu-vulnerabilities-h1",
  "vendor": "fstec",
  "title": "Статистика уязвимостей за первое полугодие 2026 года по данным БДУ ФСТЭК",
  "title_ru": "БДУ ФСТЭК: 8,7 тыс. новых уязвимостей за I полугодие 2026 года",
  "url": "https://cisoclub.ru/statistika-uyazvimostej-bdu-fstek-2026-h1",
  "pdf_url": "",
  "published": "2026-07-21",
  "date_precision": "day",
  "added": "2026-12-04",
  "type": "vulnerabilities",
  "lang": "ru",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "уязвимости",
    "статистика",
    "полугодовой",
    "эксплойты"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "За первое полугодие 2026 года в банк данных угроз ФСТЭК внесено 8725 новых уязвимостей: 9% критических и 42% высокого уровня; для 23% известен эксплойт, по 124 зафиксирована эксплуатация, а для 8% нет информации об устранении.",
  "summary": "Статистика по официальной выгрузке БДУ ФСТЭК России, подготовленная CISOCLUB. Больше всего новых записей касается Linux (2648) и РЕД ОС (2054) — это важно для организаций, переходящих на отечественные ОС. Средний балл CVSS — 6,8, медианный — 7,0. БДУ пополняется задним числом, поэтому цифры периода со временем растут.",
  "key_findings": [
    "8725 новых уязвимостей за полугодие: 784 критических (9%) и 3670 высокого уровня (42%).",
    "Эксплойт известен для 1975 уязвимостей (23%), публичный — для 1580; по 124 зафиксированы случаи эксплуатации.",
    "Для 720 уязвимостей (8%) на дату среза нет информации об устранении.",
    "Больше всего новых записей для Linux (2648) и РЕД ОС (2054).",
    "Средний балл CVSS — 6,8, медианный — 7,0."
  ],
  "stats": [
    {
      "value": "8725",
      "label": "новых уязвимостей"
    },
    {
      "value": "51%",
      "label": "критических и высоких"
    },
    {
      "value": "23%",
      "label": "с известным эксплойтом"
    },
    {
      "value": "2054",
      "label": "уязвимостей РЕД ОС"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "recommendations": [
    "В первую очередь закрывать 1406 критических и высоких уязвимостей с известным эксплойтом.",
    "Организациям на Linux и РЕД ОС — сверить инвентаризацию и охват обновлениями.",
    "Для уязвимостей без сведений об устранении планировать компенсирующие меры."
  ],
  "why_it_matters": "Официальная база уязвимостей ФСТЭК показывает нагрузку на управление уязвимостями, включая отечественные ОС, на которые переходит российский бизнес.",
  "source_note": "Выжимка по обзору CISOCLUB на основе официальной выгрузки БДУ ФСТЭК (срез на 01.11.2026); цифры могут расти из-за пополнения базы задним числом.",
  "en": {
    "title": "FSTEC BDU: 8,700 new vulnerabilities in H1 2026",
    "tldr": "In H1 2026, 8,725 new vulnerabilities were added to FSTEC's threat database (BDU): 9% critical and 42% high; exploits are known for 23%, exploitation was recorded for 124, and 8% have no remediation information.",
    "summary": "Statistics based on the official FSTEC BDU export, prepared by CISOCLUB. The most new entries concern Linux (2,648) and RED OS (2,054) — important for organisations moving to domestic operating systems. Average CVSS is 6.8, median 7.0. The BDU is back-filled, so period figures grow over time.",
    "key_findings": [
      "8,725 new vulnerabilities in the half-year: 784 critical (9%) and 3,670 high (42%).",
      "Exploits are known for 1,975 vulnerabilities (23%), public ones for 1,580; exploitation recorded for 124.",
      "720 vulnerabilities (8%) had no remediation information at the cut-off date.",
      "Most new entries for Linux (2,648) and RED OS (2,054).",
      "Average CVSS 6.8, median 7.0."
    ],
    "stats": [
      {
        "value": "8,725",
        "label": "new vulnerabilities"
      },
      {
        "value": "51%",
        "label": "critical and high"
      },
      {
        "value": "23%",
        "label": "with a known exploit"
      },
      {
        "value": "2,054",
        "label": "RED OS vulnerabilities"
      }
    ],
    "recommendations": [
      "Prioritise the 1,406 critical and high vulnerabilities with known exploits.",
      "Organisations on Linux and RED OS should reconcile inventory and update coverage.",
      "Plan compensating controls for vulnerabilities without remediation information."
    ],
    "why_it_matters": "FSTEC's official vulnerability database shows the vulnerability management load, including domestic OSs that Russian businesses are moving to.",
    "source_note": "Summary based on CISOCLUB's review of the official FSTEC BDU export (cut-off 1 Nov 2026); figures may grow as the database is back-filled."
  }
});
