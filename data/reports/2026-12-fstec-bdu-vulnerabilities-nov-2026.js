RDB.add({
  "id": "2026-12-fstec-bdu-vulnerabilities-nov-2026",
  "vendor": "fstec",
  "title": "Статистика уязвимостей за ноябрь 2026 года по данным БДУ ФСТЭК: 2371 новая запись",
  "title_ru": "БДУ ФСТЭК: в ноябре 2026 года — рекордные за год 2371 новая уязвимость, 63% критические и высокие, для 452 известен эксплойт",
  "url": "https://cisoclub.ru/statistika-uyazvimostej-bdu-fstek-2026-11",
  "pdf_url": "",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "vulnerabilities",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "уязвимости",
    "статистика",
    "эксплойты",
    "управление уязвимостями"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "За ноябрь 2026 года в банк данных угроз (БДУ) ФСТЭК России внесена 2371 новая уязвимость — максимум за 12 месяцев наблюдений и на 18% больше, чем в октябре. 16% записей критические, 47% — высокого уровня; для 452 уязвимостей (19%) известен эксплойт, по 20 зафиксирована эксплуатация.",
  "summary": "Ежемесячный разбор CISOCLUB по официальной выгрузке БДУ ФСТЭК (срез на 01.12.2026). Из 2371 новой записи 378 (16%) имеют критический уровень опасности (CVSS 9,0–10,0), 1110 (47%) — высокий; средний балл CVSS за месяц — 7,2, медианный — 7,5. Для 452 уязвимостей известен эксплойт, из них для 419 он опубликован в открытом доступе; 321 из этих уязвимостей — критического или высокого уровня (71%). По 20 уязвимостям зафиксированы случаи эксплуатации. У 48 записей (2%) на дату среза нет информации об устранении. Среди самых опасных записей месяца (CVSS 10,0) — уязвимость в средстве удалённой поддержки SimpleHelp (BDU:2026-19310) с публичным эксплойтом и подтверждённой эксплуатацией, уязвимости маршрутизаторов Linksys E5350 и E5600, D-Link M60 и платформы OpenRemote Core. Октябрьские данные уточнены: ФСТЭК задним числом добавила ещё 4 записи к 2011 учтённым ранее.",
  "key_findings": [
    "2371 новая уязвимость за месяц — максимум за последние 12 месяцев, рост на 18% к октябрю.",
    "63% новых записей — критического (16%) или высокого (47%) уровня; средний CVSS 7,2, медианный 7,5.",
    "Для 452 уязвимостей (19%) известен эксплойт, для 419 — публичный; 71% из них критические или высокие.",
    "По 20 уязвимостям зафиксирована эксплуатация, в том числе в SimpleHelp (CVSS 10,0).",
    "Среди записей с максимальной оценкой преобладают сетевые устройства — маршрутизаторы Linksys и D-Link."
  ],
  "stats": [
    {
      "value": "2371",
      "label": "новых уязвимостей в БДУ за ноябрь"
    },
    {
      "value": "+18%",
      "label": "к октябрю 2026 года"
    },
    {
      "value": "452",
      "label": "уязвимости с известным эксплойтом"
    },
    {
      "value": "20",
      "label": "уязвимостей с зафиксированной эксплуатацией"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1190",
    "T1203",
    "T1133"
  ],
  "recommendations": [
    "В первую очередь закрывать критические и высокие уязвимости с публичным эксплойтом и подтверждённой эксплуатацией (в ноябре — 321 запись).",
    "Проверить периметр на наличие SimpleHelp и устаревших маршрутизаторов Linksys и D-Link, ограничить их доступность из интернета.",
    "Записи без информации об устранении держать на отдельном контроле и уточнять статус у производителя, а не считать патч отсутствующим."
  ],
  "why_it_matters": "БДУ ФСТЭК — опорный реестр уязвимостей для субъектов КИИ и операторов ГИС; рекордный за год приток записей с большой долей эксплуатируемых уязвимостей увеличивает нагрузку на процессы управления уязвимостями и сроки установки обновлений.",
  "source_note": "Выжимка по ежемесячному обзору CISOCLUB на основе официальной выгрузки БДУ ФСТЭК России (срез на 01.12.2026); сайт bdu.fstec.ru из среды сбора напрямую не проверялся. Итоги месяца могут уточняться: БДУ пополняется задним числом.",
  "en": {
    "title": "Vulnerability statistics for November 2026 based on the FSTEC BDU: 2,371 new entries",
    "tldr": "In November 2026, 2,371 new vulnerabilities were added to the FSTEC of Russia threat database (BDU), the highest in 12 months of observation and 18% more than in October. 16% of entries are critical and 47% high; an exploit is known for 452 vulnerabilities (19%), and exploitation has been recorded for 20.",
    "summary": "Monthly analysis by CISOCLUB based on the official FSTEC BDU export (cut-off 1 Dec 2026). Of 2,371 new entries, 378 (16%) are rated critical (CVSS 9.0-10.0) and 1,110 (47%) high; the month's mean CVSS score is 7.2 and the median 7.5. An exploit is known for 452 vulnerabilities, publicly available for 419 of them; 321 of these are critical or high (71%). Exploitation has been recorded for 20 vulnerabilities. For 48 entries (2%) there was no remediation information at the cut-off date. The most severe entries of the month (CVSS 10.0) include a flaw in the SimpleHelp remote support tool (BDU:2026-19310) with a public exploit and confirmed exploitation, plus vulnerabilities in Linksys E5350 and E5600 and D-Link M60 routers and the OpenRemote Core platform. October figures were revised: FSTEC retroactively added 4 more entries to the 2,011 counted earlier.",
    "key_findings": [
      "2,371 new vulnerabilities in a month, the highest in the past 12 months and up 18% on October.",
      "63% of new entries are critical (16%) or high (47%); mean CVSS 7.2, median 7.5.",
      "An exploit is known for 452 vulnerabilities (19%), public for 419; 71% of them are critical or high.",
      "Exploitation recorded for 20 vulnerabilities, including SimpleHelp (CVSS 10.0).",
      "Network devices, namely Linksys and D-Link routers, dominate the entries with the maximum score."
    ],
    "stats": [
      {
        "value": "2,371",
        "label": "new BDU vulnerabilities in November"
      },
      {
        "value": "+18%",
        "label": "vs October 2026"
      },
      {
        "value": "452",
        "label": "vulnerabilities with a known exploit"
      },
      {
        "value": "20",
        "label": "vulnerabilities with recorded exploitation"
      }
    ],
    "recommendations": [
      "Prioritise critical and high vulnerabilities with a public exploit and confirmed exploitation (321 entries in November).",
      "Check the perimeter for SimpleHelp and outdated Linksys and D-Link routers and restrict their exposure to the internet.",
      "Track entries without remediation information separately and confirm their status with the vendor rather than assuming no patch exists."
    ],
    "why_it_matters": "The FSTEC BDU is the reference vulnerability registry for critical information infrastructure owners and state information system operators; a year-high inflow of entries with a large share of exploited vulnerabilities increases the load on vulnerability management and patching timelines.",
    "source_note": "Summary based on CISOCLUB's monthly review of the official FSTEC of Russia BDU export (cut-off 1 Dec 2026); bdu.fstec.ru itself was not checked directly from the collection environment. Monthly totals may be revised as the BDU is back-filled."
  }
});
