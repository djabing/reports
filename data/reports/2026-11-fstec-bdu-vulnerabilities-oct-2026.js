RDB.add({
  "id": "2026-11-fstec-bdu-vulnerabilities-oct-2026",
  "vendor": "fstec",
  "title": "Статистика уязвимостей за октябрь 2026 года по данным БДУ ФСТЭК: 2011 новых записей",
  "title_ru": "БДУ ФСТЭК: в октябре 2026 года — 2011 новых уязвимостей, 59% критические и высокие, для 397 известен эксплойт",
  "url": "https://cisoclub.ru/statistika-uyazvimostej-bdu-fstek-2026-10",
  "pdf_url": "",
  "published": "2026-11-01",
  "date_precision": "day",
  "added": "2026-12-08",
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
  "tldr": "За октябрь 2026 года в банк данных угроз (БДУ) ФСТЭК России внесена 2011 новая уязвимость — примерно на 13% меньше, чем в сентябре. 15% записей критические, 44% — высокого уровня; для 397 уязвимостей (20%) известен эксплойт, по 23 зафиксирована эксплуатация.",
  "summary": "Ежемесячный разбор CISOCLUB по официальной выгрузке БДУ ФСТЭК (срез на 01.11.2026). Из 2011 новых записей октября 294 (15%) имеют критический уровень опасности (CVSS 9,0–10,0), 886 (44%) — высокий; средний балл CVSS за месяц — 7,1, медианный — 7,5. Для 397 уязвимостей известен эксплойт, из них для 371 он опубликован в открытом доступе; 220 из этих уязвимостей — критического или высокого уровня. По 23 уязвимостям зафиксированы случаи эксплуатации. Доля записей без информации об устранении снизилась с 6% в сентябре до 1% (16 уязвимостей). Среди самых опасных записей месяца (CVSS 10,0) — уязвимость GitLab (BDU:2026-16567) с публичным эксплойтом и подтверждённой эксплуатацией, а также уязвимости шлюза удалённого доступа SonicWall SMA 1000 (BDU:2026-16180) и домашних маршрутизаторов Netis Netcore NR268, Linksys E1700 и D-Link DIR-868L с публичными эксплойтами. Сентябрьские данные уточнены: ФСТЭК задним числом добавила 5 записей к 2305 учтённым ранее; в следующем выпуске октябрьский итог, в свою очередь, увеличен до 2015.",
  "key_findings": [
    "2011 новых уязвимостей за месяц — около 13% меньше, чем в рекордном на тот момент сентябре (2310).",
    "59% новых записей — критического (15%) или высокого (44%) уровня; средний CVSS 7,1, медианный 7,5.",
    "Для 397 уязвимостей (20%) известен эксплойт, для 371 — публичный; 220 из них критические или высокие.",
    "По 23 уязвимостям зафиксирована эксплуатация; среди записей с CVSS 10,0 — GitLab и шлюз удалённого доступа SonicWall SMA 1000.",
    "Доля записей без информации об устранении сократилась с 6% до 1% (16 уязвимостей)."
  ],
  "stats": [
    {
      "value": "2011",
      "label": "новых уязвимостей в БДУ за октябрь"
    },
    {
      "value": "≈−13%",
      "label": "к сентябрю 2026 года"
    },
    {
      "value": "397",
      "label": "уязвимостей с известным эксплойтом"
    },
    {
      "value": "23",
      "label": "уязвимости с зафиксированной эксплуатацией"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1190",
    "T1133",
    "T1203"
  ],
  "recommendations": [
    "В первую очередь закрывать 220 критических и высоких уязвимостей с известным эксплойтом, начиная с тех, по которым зафиксирована эксплуатация.",
    "Обновить GitLab и SonicWall SMA 1000, ограничить доступ к их интерфейсам из интернета; вывести из эксплуатации или изолировать устаревшие домашние маршрутизаторы в корпоративной сети.",
    "Учитывать наличие эксплойта при приоритизации и за пределами критического и высокого уровней, а 16 записей без сведений об устранении держать на контроле."
  ],
  "why_it_matters": "БДУ ФСТЭК — опорный реестр уязвимостей для субъектов КИИ и операторов ГИС; даже при снижении общего притока записей в октябре каждая пятая уязвимость имела известный эксплойт, а среди наиболее опасных снова оказались средства удалённого доступа и платформы разработки.",
  "source_note": "Выжимка по ежемесячному обзору CISOCLUB (01.11.2026) на основе официальной выгрузки БДУ ФСТЭК России (срез на 01.11.2026); сайт bdu.fstec.ru из среды сбора напрямую не проверялся. Итоги месяца могут уточняться: БДУ пополняется задним числом (по ноябрьскому выпуску октябрьский итог увеличен до 2015 записей). Процентное сравнение с сентябрём рассчитано по цифрам обзоров.",
  "en": {
    "title": "Vulnerability statistics for October 2026 based on the FSTEC BDU: 2,011 new entries",
    "tldr": "In October 2026, 2,011 new vulnerabilities were added to the FSTEC of Russia threat database (BDU), about 13% fewer than in September. 15% of entries are critical and 44% high; an exploit is known for 397 vulnerabilities (20%), and exploitation has been recorded for 23.",
    "summary": "Monthly analysis by CISOCLUB based on the official FSTEC BDU export (cut-off 1 Nov 2026). Of 2,011 new October entries, 294 (15%) are rated critical (CVSS 9.0-10.0) and 886 (44%) high; the month's mean CVSS score is 7.1 and the median 7.5. An exploit is known for 397 vulnerabilities, publicly available for 371 of them; 220 of these are critical or high. Exploitation has been recorded for 23 vulnerabilities. The share of entries without remediation information fell from 6% in September to 1% (16 vulnerabilities). The most severe entries of the month (CVSS 10.0) include a GitLab flaw (BDU:2026-16567) with a public exploit and confirmed exploitation, plus vulnerabilities with public exploits in the SonicWall SMA 1000 remote access gateway (BDU:2026-16180) and the Netis Netcore NR268, Linksys E1700 and D-Link DIR-868L home routers. September figures were revised: FSTEC retroactively added 5 entries to the 2,305 counted earlier; in the next issue the October total was in turn raised to 2,015.",
    "key_findings": [
      "2,011 new vulnerabilities in a month, about 13% fewer than in September (2,310), which was then a record.",
      "59% of new entries are critical (15%) or high (44%); mean CVSS 7.1, median 7.5.",
      "An exploit is known for 397 vulnerabilities (20%), public for 371; 220 of them are critical or high.",
      "Exploitation recorded for 23 vulnerabilities; CVSS 10.0 entries include GitLab and the SonicWall SMA 1000 remote access gateway.",
      "The share of entries without remediation information fell from 6% to 1% (16 vulnerabilities)."
    ],
    "stats": [
      {
        "value": "2,011",
        "label": "new BDU vulnerabilities in October"
      },
      {
        "value": "approx. -13%",
        "label": "vs September 2026"
      },
      {
        "value": "397",
        "label": "vulnerabilities with a known exploit"
      },
      {
        "value": "23",
        "label": "vulnerabilities with recorded exploitation"
      }
    ],
    "recommendations": [
      "Prioritise the 220 critical and high vulnerabilities with a known exploit, starting with those with recorded exploitation.",
      "Update GitLab and SonicWall SMA 1000 and restrict internet access to their interfaces; retire or isolate outdated home routers inside the corporate network.",
      "Take exploit availability into account beyond the critical and high levels, and keep the 16 entries without remediation information under review."
    ],
    "why_it_matters": "The FSTEC BDU is the reference vulnerability registry for critical information infrastructure owners and state information system operators; even with a lower inflow in October, one in five vulnerabilities had a known exploit, and remote access tools and development platforms were again among the most severe.",
    "source_note": "Summary based on CISOCLUB's monthly review (1 Nov 2026) of the official FSTEC of Russia BDU export (cut-off 1 Nov 2026); bdu.fstec.ru itself was not checked directly from the collection environment. Monthly totals may be revised as the BDU is back-filled (the November issue raised the October total to 2,015 entries). The percentage comparison with September was calculated from the reviews' figures."
  }
});
