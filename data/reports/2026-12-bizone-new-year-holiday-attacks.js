RDB.add({
  "id": "2026-12-bizone-new-year-holiday-attacks",
  "vendor": "bizone",
  "title": "В новогодние каникулы ожидается рост числа кибератак с целью кражи данных",
  "title_ru": "BI.ZONE DFIR: 46% случаев шифрования и уничтожения данных в 2026 году пришлись на выходные — прогноз атак на новогодние каникулы",
  "url": "https://bi.zone/news/v-novogodnie-kanikuly-ozhidaetsya-rost-chisla-kiberatak-s-tselyu-krazhi-dannykh/",
  "pdf_url": "",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "forecast",
  "lang": "ru",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "программы-вымогатели",
    "ИИ-агенты",
    "прогноз"
  ],
  "sectors": [
    "Все отрасли",
    "СМИ"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [],
  "malware": [
    "ARTEX",
    "Cairn"
  ],
  "cves": [],
  "ttps": [
    "T1486",
    "T1485",
    "T1190"
  ],
  "tldr": "По данным BI.ZONE DFIR, в 2026 году 46% случаев шифрования и уничтожения данных пришлись на выходные, а среднесуточное число таких инцидентов в нерабочие дни было почти вдвое выше, чем в рабочие. На новогодние каникулы компания прогнозирует рост атак на приложения с целью кражи данных, в том числе с помощью ИИ-платформ автоматизации атак ARTEX и Cairn.",
  "summary": "BI.ZONE связывает концентрацию разрушительных атак в нерабочие дни с сокращением дежурных смен мониторинга и задержками в привлечении специалистов для восстановления. Особенно чувствительны к простоям в праздники компании, обслуживающие конечных потребителей, например онлайн-кинотеатры. Помимо традиционного риска шифрования, эксперты ожидают, что в праздничный период злоумышленники будут осваивать платформы автоматизации атак на базе ИИ, такие как ARTEX и Cairn, и прогнозируют рост атак на приложения ради кражи данных. Перед праздниками компания рекомендует провести инвентаризацию внешних сервисов, закрыть уязвимости, проверить покрытие EDR и антивирусом, включить WAF в режиме блокировки и организовать дежурства при отсутствии SOC.",
  "key_findings": [
    "46% случаев шифрования и уничтожения данных в 2026 году пришлись на выходные дни.",
    "Среднесуточное число таких инцидентов в нерабочие дни почти в 2 раза выше, чем в рабочие.",
    "BI.ZONE ожидает, что в праздники злоумышленники будут активно использовать ИИ-платформы автоматизации атак ARTEX и Cairn.",
    "Прогнозируется рост атак на приложения с целью кражи данных, а не только шифрования."
  ],
  "stats": [
    {
      "value": "46%",
      "label": "случаев шифрования и уничтожения данных пришлись на выходные"
    },
    {
      "value": "~2×",
      "label": "превышение среднесуточного числа таких инцидентов в нерабочие дни"
    }
  ],
  "recommendations": [
    "До праздников провести инвентаризацию и сканирование доступных из интернета сервисов (EASM), устранить уязвимости и закрыть лишний внешний доступ.",
    "Проверить покрытие инфраструктуры EDR и антивирусом и включить WAF в режиме блокировки.",
    "При отсутствии собственного или внешнего SOC заранее организовать дежурства специалистов на все праздничные дни."
  ],
  "why_it_matters": "Длинные российские новогодние каникулы — традиционное окно для разрушительных атак; данные DFIR подтверждают, что именно в нерабочие дни реагирование запаздывает, а ИИ-инструменты добавляют риск быстрой кражи данных.",
  "source_note": "Новость BI.ZONE от 14.12.2026 на сайте компании с данными BI.ZONE DFIR за 2026 год и комментарием Фёдора Скворцова; прогноз — оценка компании.",
  "en": {
    "title": "Data-theft cyberattacks expected to rise over the New Year holidays",
    "tldr": "According to BI.ZONE DFIR, 46% of data encryption and destruction cases in 2026 happened on weekends, and the average daily number of such incidents on non-working days was almost twice that of working days. For the New Year holidays the company forecasts more attacks on applications aimed at data theft, including with the AI attack-automation platforms ARTEX and Cairn.",
    "summary": "BI.ZONE links the concentration of destructive attacks on non-working days to reduced monitoring shifts and delays in calling in specialists for recovery. Consumer-facing companies such as online cinemas are especially sensitive to downtime during the holidays. Beyond the usual ransomware risk, experts expect attackers to adopt AI-based attack-automation platforms such as ARTEX and Cairn over the holiday period and forecast growth in attacks on applications aimed at stealing data. Before the holidays the company recommends inventorying external services, closing vulnerabilities, checking EDR and antivirus coverage, switching WAF to blocking mode and arranging on-call duty if there is no SOC.",
    "key_findings": [
      "46% of data encryption and destruction cases in 2026 occurred on weekends.",
      "The average daily number of such incidents on non-working days was almost twice that on working days.",
      "BI.ZONE expects attackers to actively use the AI attack-automation platforms ARTEX and Cairn over the holidays.",
      "Growth is forecast in attacks on applications aimed at data theft, not only encryption."
    ],
    "stats": [
      {
        "value": "46%",
        "label": "of encryption and destruction cases happened on weekends"
      },
      {
        "value": "~2x",
        "label": "higher average daily rate of such incidents on non-working days"
      }
    ],
    "recommendations": [
      "Before the holidays, inventory and scan internet-facing services (EASM), fix vulnerabilities and remove unnecessary external access.",
      "Check EDR and antivirus coverage and switch WAF to blocking mode.",
      "Without an in-house or external SOC, arrange specialist on-call duty for all holiday days in advance."
    ],
    "why_it_matters": "Russia's long New Year holidays are a classic window for destructive attacks; DFIR data confirm that response lags on non-working days, and AI tools add the risk of fast data theft.",
    "source_note": "BI.ZONE news item of 14 Dec 2026 on the company website with BI.ZONE DFIR data for 2026 and comments by Fyodor Skvortsov; the forecast is the company's assessment."
  }
});
