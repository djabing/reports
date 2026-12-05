RDB.add({
  "id": "2026-10-kaspersky-africa-threat-landscape",
  "vendor": "kaspersky",
  "title": "Форум «Россия — Африка»: APT-группы начали активно атаковать организации в Африке",
  "title_ru": "Ландшафт киберугроз в Африке: APT-группы начали активно атаковать организации региона",
  "url": "https://www.kaspersky.ru/about/press-releases/forum-rossiya-afrika-apt-gruppy-nachali-aktivno-atakovat-organizacii-v-afrike",
  "pdf_url": "",
  "published": "2026-10-28",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "landscape",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "APT",
    "шифровальщики",
    "фишинг",
    "BEC",
    "региональный обзор"
  ],
  "sectors": [
    "Госсектор",
    "Телеком",
    "Энергетика",
    "Финансы"
  ],
  "regions": [
    "Африка"
  ],
  "tldr": "В отчёте «Ландшафт киберугроз в Африке», представленном на форуме «Россия — Африка», «Лаборатория Касперского» отмечает, что в 2025–2026 гг. регионом всерьёз заинтересовались APT-группы, включая APT41; главные мишени — госучреждения, телеком и энергетика. По итогам 2025 г. Африка заняла третье место по доле организаций, атакованных шифровальщиками (7,62%).",
  "summary": "Цифровизация Африки расширяет поверхность атаки. По данным Интерпола, в регионе наиболее распространены онлайн-мошенничество, программы-вымогатели, BEC-атаки и шантаж с использованием личных материалов, а на киберпреступность в 2025 г. пришлось 30% всех зарегистрированных преступлений. Эксперты Kaspersky фиксируют, что APT-группы, ранее почти не действовавшие в регионе, в 2025–2026 гг. стали активно атаковать африканские организации — прежде всего госучреждения, телеком и энергетику; в 2025 г. регион начала атаковать APT41. По данным Kaspersky Security Network, по итогам 2025 г. Африка была на третьем месте среди регионов по доле организаций, атакованных вымогателями (7,62%), после Латинской Америки (8,13%) и АТР (7,89%); в I полугодии 2026 г. — 5,2%, чаще всего на Мадагаскаре, в Мозамбике, Уганде, Эфиопии и Алжире. Вымогатели всё чаще крадут и публикуют данные, а не только шифруют их. В B2B-секторе в I полугодии 2026 г. зафиксировано более 6 млн попыток перехода по фишинговым ссылкам (+5,3% год к году); распространены BEC-атаки, особенно на финансовые компании с международными транзакциями.",
  "key_findings": [
    "APT-группы, прежде почти не активные в Африке, в 2025–2026 гг. стали активно атаковать госучреждения, телеком и энергетику региона; среди них — APT41.",
    "По итогам 2025 г. Африка — третья среди регионов по доле организаций, атакованных шифровальщиками (7,62%).",
    "В I полугодии 2026 г. вымогатели атаковали 5,2% компаний региона, чаще всего на Мадагаскаре, в Мозамбике, Уганде, Эфиопии и Алжире.",
    "Более 6 млн попыток перехода по фишинговым ссылкам в B2B-секторе за I полугодие 2026 г. (+5,3%).",
    "BEC-атаки нацелены прежде всего на финансовый сектор с международными транзакциями и слабой защитой."
  ],
  "stats": [
    {
      "value": "7,62%",
      "label": "организаций в Африке атакованы вымогателями в 2025 г. (3-е место)"
    },
    {
      "value": "5,2%",
      "label": "доля атакованных вымогателями компаний в I пол. 2026"
    },
    {
      "value": "6 млн+",
      "label": "попыток перехода по фишингу в B2B (I пол. 2026, +5,3%)"
    },
    {
      "value": "30%",
      "label": "доля киберпреступности среди всех преступлений в регионе (Интерпол, 2025)"
    }
  ],
  "actors": [
    "APT41"
  ],
  "malware": [],
  "cves": [],
  "ttps": [
    {
      "id": "T1566",
      "name": "Phishing"
    },
    {
      "id": "T1486",
      "name": "Data Encrypted for Impact"
    },
    {
      "id": "T1657",
      "name": "Financial Theft"
    }
  ],
  "recommendations": [
    "Госорганизациям, телеком- и энергетическим компаниям региона — строить защиту с учётом целевых APT-атак: киберразведка, EDR/XDR, мониторинг.",
    "Готовиться к вымогателям с кражей данных: резервное копирование, сегментация, контроль утечек.",
    "Обучать сотрудников распознавать фишинг и BEC, внедрить проверку платёжных запросов по независимому каналу."
  ],
  "why_it_matters": "Африка — растущий рынок для российских компаний и партнёр по форуму «Россия — Африка»; приход APT-групп и рост вымогательства в регионе важно учитывать при работе с местными организациями и инфраструктурой.",
  "source_note": "Выжимка по пресс-релизу «Лаборатории Касперского» от 28.10.2026 о докладе «Ландшафт киберугроз в Африке» (форум «Россия — Африка»); полный текст отчёта по ссылке из релиза не найден. Данные о преступности приведены по Интерполу. Рекомендации — обобщение выводов релиза.",
  "en": {
    "title": "Russia–Africa Forum: APT groups have begun actively attacking organisations in Africa",
    "tldr": "In its 'Cyberthreat landscape in Africa' report presented at the Russia–Africa forum, Kaspersky notes that in 2025–2026 APT groups, including APT41, took serious interest in the region, chiefly targeting government bodies, telecoms and energy. In 2025 Africa ranked third by share of organisations attacked by ransomware (7.62%).",
    "summary": "Africa's digitalisation is widening the attack surface. According to Interpol, the most common threats in the region are online fraud, ransomware, BEC and sextortion, and cybercrime accounted for 30% of all recorded crimes in 2025. Kaspersky experts observe that APT groups, previously almost absent from the region, began actively attacking African organisations in 2025–2026 — primarily government institutions, telecoms and energy; APT41 started targeting the region in 2025. According to Kaspersky Security Network, in 2025 Africa ranked third among regions by share of organisations attacked by ransomware (7.62%), after Latin America (8.13%) and APAC (7.89%); in H1 2026 the share was 5.2%, highest in Madagascar, Mozambique, Uganda, Ethiopia and Algeria. Ransomware actors increasingly steal and publish data rather than just encrypting it. In H1 2026 more than 6 million phishing link click attempts were recorded in the B2B sector (+5.3% year on year); BEC is widespread, especially against financial firms handling international transactions.",
    "key_findings": [
      "APT groups, previously barely active in Africa, began actively attacking the region's government, telecom and energy organisations in 2025–2026; APT41 is among them.",
      "In 2025 Africa ranked third among regions by share of organisations attacked by ransomware (7.62%).",
      "In H1 2026 ransomware hit 5.2% of companies in the region, most often in Madagascar, Mozambique, Uganda, Ethiopia and Algeria.",
      "More than 6 million phishing link click attempts in the B2B sector in H1 2026 (+5.3%).",
      "BEC attacks focus on the financial sector, especially firms with international transactions and weak controls."
    ],
    "stats": [
      {
        "value": "7.62%",
        "label": "organisations in Africa hit by ransomware in 2025 (3rd place)"
      },
      {
        "value": "5.2%",
        "label": "share of companies hit by ransomware in H1 2026"
      },
      {
        "value": "6 million+",
        "label": "B2B phishing click attempts (H1 2026, +5.3%)"
      },
      {
        "value": "30%",
        "label": "cybercrime share of all crime in the region (Interpol, 2025)"
      }
    ],
    "recommendations": [
      "Government, telecom and energy organisations in the region should defend against targeted APT attacks with threat intelligence, EDR/XDR and monitoring.",
      "Prepare for data-stealing ransomware with backups, segmentation and leak monitoring.",
      "Train staff to recognise phishing and BEC and verify payment requests via an independent channel."
    ],
    "why_it_matters": "Africa is a growing market for Russian companies and a Russia–Africa forum partner; the arrival of APT groups and rising extortion in the region matter when working with local organisations and infrastructure.",
    "source_note": "Summary based on Kaspersky's Russian-language press release of 28 Oct 2026 on the 'Cyberthreat landscape in Africa' report (Russia–Africa forum); the full report text was not found via the release. Crime figures are from Interpol. Recommendations generalise the release's findings."
  }
});
