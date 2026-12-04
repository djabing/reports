RDB.add({
  "id": "2026-12-sophos-state-of-ransomware-enterprise-2026",
  "vendor": "sophos",
  "title": "The State of Ransomware in Enterprise 2026",
  "title_ru": "Sophos: программы-вымогатели в крупных компаниях в 2026 году — медианное требование выкупа выросло до $2 млн, шифрование в 55% атак",
  "url": "https://www.sophos.com/en-us/blog/the-state-of-ransomware-in-enterprise-2026",
  "pdf_url": "",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-04",
  "type": "ransomware",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "tags": [
    "программы-вымогатели",
    "выкуп",
    "компрометация учётных данных",
    "MFA",
    "резервное копирование"
  ],
  "sectors": [
    "Крупный бизнес",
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
    "T1566",
    "T1190",
    "T1110",
    "T1657"
  ],
  "tldr": "Второй ежегодный отчёт Sophos о вымогателях в крупных компаниях (1001–5000 сотрудников): данные зашифрованы в 55% атак против 49% годом ранее, медианное требование выкупа почти удвоилось до $2 млн, медианный платёж — $1,54 млн. Главная техническая причина — скомпрометированные учётные данные (27%), а 66% жертв таких атак были зашифрованы, несмотря на включённую MFA.",
  "summary": "Опрос 1097 руководителей ИТ и ИБ крупных организаций из 17 стран, пострадавших от вымогателей за последние 12 месяцев, проведён в январе–марте 2026 года; для сравнения приведены данные по средним компаниям (100–1000 сотрудников). Атаки с использованием идентификационных векторов составили 76% (годом ранее 67%), 69% назвали атаку вымогателя и своим самым значимым инцидентом с идентификацией. Доля атак с шифрованием выросла после двух лет снижения, двойное вымогательство — 17%. 54% заплатили выкуп, 67% восстанавливались из резервных копий (было 53%). Медианный платёж составил 88% от первоначального требования (98% в 2025 году и 100% в 2024). Медианная стоимость восстановления без учёта выкупа удвоилась с $375 тыс. до $750 тыс., средняя — $2,12 млн; полное восстановление в среднем занимало 2,89 недели, 55% справились за неделю. Межсетевые экраны выявили 64% атак до запуска шифровальщика, но в 51% таких случаев данные всё равно были зашифрованы. У средних компаний медианы требований и платежей снизились до $300 тыс. и $260 тыс.",
  "key_findings": [
    "Скомпрометированные учётные данные — главная техническая причина (27%, было 21%), затем вредоносная почта (25%), фишинг (21%) и эксплуатация уязвимостей (20%, против 36% в 2023 году).",
    "Медианное требование выкупа выросло с $1,03 млн до $2 млн, медианный платёж — на 49%, до $1,54 млн; у средних компаний суммы снизились.",
    "97% жертв атак через учётные данные имели MFA, но 66% из них всё равно были зашифрованы.",
    "Межсетевые экраны заметили 64% атак заранее, но в 51% таких случаев шифрование всё же произошло — сигналы не превращаются в реагирование.",
    "Медианные затраты на восстановление удвоились до $750 тыс., при этом время восстановления сократилось до 2,89 недели."
  ],
  "stats": [
    {
      "value": "55%",
      "label": "атак на крупные компании закончились шифрованием данных (49% годом ранее)"
    },
    {
      "value": "$2 млн",
      "label": "медианное требование выкупа (было $1,03 млн)"
    },
    {
      "value": "$1,54 млн",
      "label": "медианный выплаченный выкуп"
    },
    {
      "value": "76%",
      "label": "атак начались с идентификационных векторов"
    }
  ],
  "recommendations": [
    "Усиливать защиту идентификации: фишингоустойчивая MFA, контроль сессий и токенов, мониторинг злоупотреблений учётными записями.",
    "Связывать между собой средства защиты почты, конечных точек, сети и идентификации, чтобы ранние сигналы автоматически запускали реагирование.",
    "Сокращать незакрытые и неизвестные пробелы в защите (их назвали причиной 63% жертв) и уделять внимание открытым в интернет приложениям."
  ],
  "why_it_matters": "Отчёт показывает, что базовые меры вроде MFA и межсетевых экранов уже есть почти у всех, но не останавливают вымогателей без интеграции и быстрого реагирования, а сумма выкупа для крупных компаний резко растёт.",
  "source_note": "Отчёт Sophos (опубликован 01.12.2026) по опросу 1097 крупных организаций в 17 странах (январь–март 2026); выжимка по официальной публикации Sophos и обзору Help Net Security. Цифры — по ответам респондентов, а не по телеметрии.",
  "en": {
    "tldr": "Sophos's second annual report on ransomware in enterprises (1,001-5,000 employees): data was encrypted in 55% of attacks versus 49% a year earlier, the median ransom demand nearly doubled to $2 million and the median payment was $1.54 million. Compromised credentials were the top technical root cause (27%), and 66% of victims of such attacks were encrypted despite having MFA enabled.",
    "summary": "The survey of 1,097 IT and security leaders at enterprises in 17 countries hit by ransomware in the past 12 months ran from January to March 2026; data for mid-sized organisations (100-1,000 employees) is given for comparison. Identity-based vectors accounted for 76% of attacks (67% a year earlier), and 69% said the ransomware attack was also their most significant identity attack. The share of attacks ending in encryption rose after two years of decline, and double extortion stood at 17%. 54% paid the ransom and 67% restored from backups (up from 53%). The median payment was 88% of the initial demand (98% in 2025 and 100% in 2024). The median recovery cost excluding ransom doubled from $375,000 to $750,000, with a mean of $2.12 million; full recovery took 2.89 weeks on average and 55% recovered within a week. Firewalls detected 64% of attacks before ransomware deployment, yet data was still encrypted in 51% of those cases. For mid-sized organisations median demands and payments fell to $300,000 and $260,000.",
    "key_findings": [
      "Compromised credentials were the top technical root cause (27%, up from 21%), followed by malicious email (25%), phishing (21%) and exploited vulnerabilities (20%, down from 36% in 2023).",
      "The median ransom demand rose from $1.03 million to $2 million and the median payment by 49% to $1.54 million; mid-sized organisations saw amounts fall.",
      "97% of victims of credential-based attacks had MFA, yet 66% of them were still encrypted.",
      "Firewalls flagged 64% of attacks early, but encryption still happened in 51% of those cases: signals are not turning into response.",
      "Median recovery costs doubled to $750,000 while recovery time shortened to 2.89 weeks."
    ],
    "stats": [
      {
        "value": "55%",
        "label": "of attacks on enterprises ended in data encryption (49% a year earlier)"
      },
      {
        "value": "$2M",
        "label": "median ransom demand (up from $1.03M)"
      },
      {
        "value": "$1.54M",
        "label": "median ransom payment"
      },
      {
        "value": "76%",
        "label": "of attacks started with identity-based vectors"
      }
    ],
    "recommendations": [
      "Strengthen identity security: phishing-resistant MFA, session and token controls, and monitoring for account abuse.",
      "Connect email, endpoint, network and identity controls so that early signals automatically trigger response.",
      "Close known and unknown security gaps (cited by 63% of victims) and focus on internet-exposed applications."
    ],
    "why_it_matters": "The report shows that baseline controls such as MFA and firewalls are almost universal but do not stop ransomware without integration and fast response, while ransom amounts for large enterprises are rising sharply.",
    "source_note": "Sophos report (published 1 December 2026) based on a survey of 1,097 enterprises in 17 countries (January-March 2026); summary based on Sophos's official publication and Help Net Security coverage. Figures reflect respondent answers, not telemetry."
  }
});
