RDB.add({
  "id": "2026-10-fstec-bdu-vulnerabilities-sep-2026",
  "vendor": "fstec",
  "title": "Статистика уязвимостей за сентябрь 2026 года по данным БДУ ФСТЭК: 2310 новых записей",
  "title_ru": "БДУ ФСТЭК: в сентябре 2026 года — 2310 новых уязвимостей, доля критических выросла до 18%, эксплойт известен для каждой пятой",
  "url": "https://cisoclub.ru/statistika-uyazvimostej-bdu-fstek-2026-09",
  "pdf_url": "",
  "published": "2026-10-01",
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
  "tldr": "За сентябрь 2026 года в банк данных угроз (БДУ) ФСТЭК России внесено 2310 новых уязвимостей — на тот момент максимум за 12 месяцев наблюдений. 18% записей критические, 44% — высокого уровня; для 465 уязвимостей (20%) известен эксплойт, по 33 зафиксирована эксплуатация.",
  "summary": "Ежемесячный разбор CISOCLUB по официальной выгрузке БДУ ФСТЭК. Из 2310 новых записей сентября 406 (18%) имеют критический уровень опасности (CVSS 9,0–10,0), 1027 (44%) — высокий; средний балл CVSS за месяц — 7,3, медианный — 7,5. Для 465 уязвимостей известен эксплойт, из них для 426 он опубликован в открытом доступе; 339 из этих уязвимостей — критического или высокого уровня (73%). По 33 уязвимостям зафиксированы случаи эксплуатации. У 139 записей (6%) на дату среза нет информации об устранении. По сравнению с августом доля критических уязвимостей выросла с 11% до 18%, доля уязвимостей с эксплойтом — с 14% до 20%, доля записей без сведений об устранении — с 1% до 6%. Среди самых опасных записей месяца (CVSS 10,0, публичный эксплойт и подтверждённая эксплуатация) — уязвимости NetScaler ADC (BDU:2026-14208), GitLab (BDU:2026-14538), почтового сервера SmarterMail (BDU:2026-14689) и Cisco Identity Services Engine (BDU:2026-14799); также в списке ядро мобильной сети free5GC. Августовские данные уточнены: ФСТЭК задним числом добавила 14 записей к 2275 учтённым ранее.",
  "key_findings": [
    "2310 новых уязвимостей за месяц — максимум за 12 месяцев на момент публикации (в ноябре рекорд обновлён).",
    "62% новых записей — критического (18%) или высокого (44%) уровня; средний CVSS 7,3, медианный 7,5.",
    "Для 465 уязвимостей (20%) известен эксплойт, для 426 — публичный; 73% из них критические или высокие.",
    "По 33 уязвимостям зафиксирована эксплуатация, в том числе в NetScaler ADC, GitLab, SmarterMail и Cisco ISE (все CVSS 10,0).",
    "Доля записей без информации об устранении выросла с 1% в августе до 6% (139 уязвимостей)."
  ],
  "stats": [
    {
      "value": "2310",
      "label": "новых уязвимостей в БДУ за сентябрь"
    },
    {
      "value": "18%",
      "label": "доля критических (в августе — 11%)"
    },
    {
      "value": "465",
      "label": "уязвимостей с известным эксплойтом"
    },
    {
      "value": "33",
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
    "В первую очередь закрывать критические и высокие уязвимости с публичным эксплойтом (в сентябре — 339 записей), прежде всего с подтверждённой эксплуатацией.",
    "Проверить периметр на наличие NetScaler ADC, GitLab, SmarterMail и Cisco ISE и установить обновления или ограничить их доступность из интернета.",
    "Для 139 записей без сведений об устранении уточнять статус у производителя и применять компенсирующие меры."
  ],
  "why_it_matters": "БДУ ФСТЭК — опорный реестр уязвимостей для субъектов КИИ и операторов ГИС; рост доли критических и эксплуатируемых записей в сентябре, особенно в периметровых продуктах (NetScaler, Cisco ISE, GitLab), напрямую влияет на приоритеты установки обновлений.",
  "source_note": "Выжимка по ежемесячному обзору CISOCLUB (опубликован 01.10.2026) на основе официальной выгрузки БДУ ФСТЭК России; страница обзора обновлена по срезу на 01.11.2026, цифры приведены по ней. Сайт bdu.fstec.ru из среды сбора напрямую не проверялся. Итоги месяца могут уточняться: БДУ пополняется задним числом.",
  "en": {
    "title": "Vulnerability statistics for September 2026 based on the FSTEC BDU: 2,310 new entries",
    "tldr": "In September 2026, 2,310 new vulnerabilities were added to the FSTEC of Russia threat database (BDU), at the time the highest in 12 months of observation. 18% of entries are critical and 44% high; an exploit is known for 465 vulnerabilities (20%), and exploitation has been recorded for 33.",
    "summary": "Monthly analysis by CISOCLUB based on the official FSTEC BDU export. Of 2,310 new September entries, 406 (18%) are rated critical (CVSS 9.0-10.0) and 1,027 (44%) high; the month's mean CVSS score is 7.3 and the median 7.5. An exploit is known for 465 vulnerabilities, publicly available for 426 of them; 339 of these are critical or high (73%). Exploitation has been recorded for 33 vulnerabilities. For 139 entries (6%) there was no remediation information at the cut-off date. Compared with August, the share of critical vulnerabilities rose from 11% to 18%, the share with an exploit from 14% to 20%, and the share without remediation information from 1% to 6%. The most severe entries of the month (CVSS 10.0, public exploit and confirmed exploitation) include flaws in NetScaler ADC (BDU:2026-14208), GitLab (BDU:2026-14538), the SmarterMail mail server (BDU:2026-14689) and Cisco Identity Services Engine (BDU:2026-14799); the free5GC mobile core is also on the list. August figures were revised: FSTEC retroactively added 14 entries to the 2,275 counted earlier.",
    "key_findings": [
      "2,310 new vulnerabilities in a month, the highest in 12 months at the time of publication (the record was broken again in November).",
      "62% of new entries are critical (18%) or high (44%); mean CVSS 7.3, median 7.5.",
      "An exploit is known for 465 vulnerabilities (20%), public for 426; 73% of them are critical or high.",
      "Exploitation recorded for 33 vulnerabilities, including NetScaler ADC, GitLab, SmarterMail and Cisco ISE (all CVSS 10.0).",
      "The share of entries without remediation information rose from 1% in August to 6% (139 vulnerabilities)."
    ],
    "stats": [
      {
        "value": "2,310",
        "label": "new BDU vulnerabilities in September"
      },
      {
        "value": "18%",
        "label": "share rated critical (11% in August)"
      },
      {
        "value": "465",
        "label": "vulnerabilities with a known exploit"
      },
      {
        "value": "33",
        "label": "vulnerabilities with recorded exploitation"
      }
    ],
    "recommendations": [
      "Prioritise critical and high vulnerabilities with a public exploit (339 entries in September), above all those with confirmed exploitation.",
      "Check the perimeter for NetScaler ADC, GitLab, SmarterMail and Cisco ISE and patch them or restrict their exposure to the internet.",
      "For the 139 entries without remediation information, confirm the status with the vendor and apply compensating controls."
    ],
    "why_it_matters": "The FSTEC BDU is the reference vulnerability registry for critical information infrastructure owners and state information system operators; the September rise in critical and exploited entries, especially in perimeter products (NetScaler, Cisco ISE, GitLab), directly shapes patching priorities.",
    "source_note": "Summary based on CISOCLUB's monthly review (published 1 Oct 2026) of the official FSTEC of Russia BDU export; the review page has been updated to the 1 Nov 2026 cut-off and the figures follow that version. bdu.fstec.ru itself was not checked directly from the collection environment. Monthly totals may be revised as the BDU is back-filled."
  }
});
