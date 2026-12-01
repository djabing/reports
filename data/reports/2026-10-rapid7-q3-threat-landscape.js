RDB.add({
  "id": "2026-10-rapid7-q3-threat-landscape",
  "vendor": "rapid7",
  "title": "Quarterly Threat Landscape Report: Q3 2026",
  "title_ru": "Rapid7: квартальный обзор ландшафта угроз, III квартал 2026 года",
  "url": "https://www.rapid7.com/research/report/quarterly-threat-landscape-report/",
  "pdf_url": "",
  "published": "2026-10-21",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "landscape",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "квартальный обзор",
    "уязвимости",
    "шифровальщики",
    "брокеры доступа",
    "ИИ в атаках"
  ],
  "sectors": [
    "Бизнес-услуги",
    "Промышленность",
    "Здравоохранение",
    "Технологии",
    "Госсектор"
  ],
  "regions": [
    "США",
    "Германия",
    "Италия",
    "Канада",
    "Великобритания",
    "Глобально"
  ],
  "actors": [
    "The Gentlemen",
    "Qilin",
    "INC Ransom",
    "DeadLock",
    "Akira",
    "APT31",
    "Sandworm",
    "Lazarus"
  ],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1190",
    "T1059",
    "T1027",
    "T1036",
    "T1486"
  ],
  "tldr": "Rapid7 фиксирует, что в III квартале 2026 года уязвимости высокой критичности эксплуатировались в среднем через три дня после раскрытия: 71% эксплуатации пришлось на первую неделю. Из 43 новых эксплуатируемых уязвимостей 79% не требовали аутентификации и действий пользователя; в шифровальщиках лидировали The Gentlemen (342 публикации) и Qilin (339).",
  "summary": "Квартальный отчёт Rapid7 объединяет данные об эксплуатации уязвимостей, публикациях на сайтах утечек, активности госгруппировок и теневых площадках. За квартал отслежено 43 новых эксплуатируемых уязвимости высокой и критической степени — на 7% меньше, чем во II квартале, но на 19% больше, чем годом ранее; 34 из них (79%) удалённые и не требуют аутентификации. Среднее время от раскрытия до эксплуатации — три дня, 80% эксплуатации — в течение 14 дней, 90% — в течение 30. В рейтинге шифровальщиков по публикациям лидируют The Gentlemen (342) и Qilin (339) с почти равным результатом, далее INC Ransom (99), DeadLock (98) и KryBit (95); 60,4% инцидентов приходятся на США, среди отраслей — бизнес-услуги (17%), промышленность (16,1%) и здравоохранение (14,9%). Атаки на госсектор выросли до 55 инцидентов против 48 кварталом ранее. В госактивности упомянуты 15 CVE и шесть акторов (APT31, ENERGETIC BEAR, Lazarus, Operation C-Major, Sandworm, Void Blizzard), включая Linux-бэкдор в троянизированной сборке HAProxy против южнокорейского автопрома и СМИ. 8% отслеживаемых отчётов упоминают ИИ как операционный компонент атак: он помогает выбирать технику и восстанавливаться после неудачных шагов, а злоумышленники дробят задачи между сессиями, чтобы обойти защитные механизмы моделей. На теневых форумах из 63 изученных публикаций 41 продавала доступ.",
  "key_findings": [
    "Среднее время от раскрытия уязвимости высокой критичности до эксплуатации — три дня; 71% эксплуатации — в первые семь дней.",
    "79% новых эксплуатируемых уязвимостей (34 из 43) не требовали аутентификации и взаимодействия с пользователем.",
    "The Gentlemen (342 публикации) и Qilin (339) почти поровну делят лидерство среди шифровальщиков; на США приходится 60,4% инцидентов.",
    "8% отчётов об угрозах указывают на ИИ как операционный компонент; цели и задачи по-прежнему выбирают люди.",
    "Продажа доступа — крупнейшая категория на теневых форумах: 41 из 63 изученных публикаций."
  ],
  "stats": [
    {
      "value": "3 дня",
      "label": "среднее время от раскрытия до эксплуатации"
    },
    {
      "value": "43",
      "label": "новых эксплуатируемых уязвимости (+19% г/г)"
    },
    {
      "value": "79%",
      "label": "из них без аутентификации и действий пользователя"
    },
    {
      "value": "55",
      "label": "атак шифровальщиков на госсектор (48 кварталом ранее)"
    }
  ],
  "recommendations": [
    "Инвентаризировать внешние активы и в первую очередь закрывать эксплуатируемые уязвимости без аутентификации на критичных системах.",
    "Если немедленное обновление невозможно, оценить компенсирующие меры и покрытие детектированием.",
    "Отслеживать продажу доступа к своей инфраструктуре на теневых площадках, а не только уязвимости.",
    "Делать ставку на поведенческое детектирование, а не только на сигнатуры и известных акторов."
  ],
  "why_it_matters": "Окно на установку обновлений сократилось до дней: фиксированные циклы патчинга больше не успевают за атакующими, а приоритизация по CVSS без учёта доступности из интернета вводит в заблуждение.",
  "source_note": "Выжимка по веб-версии квартального отчёта Rapid7 и посту Rapid7 Intelligence от 21.10.2026. На странице отчёта часть карточек с цифрами не отображалась, использованы данные из текста.",
  "en": {
    "title": "Quarterly Threat Landscape Report: Q3 2026",
    "tldr": "Rapid7 reports that in Q3 2026 high-severity vulnerabilities were exploited on average three days after disclosure, with 71% of exploitation in the first week. Of 43 newly exploited vulnerabilities, 79% required no authentication or user interaction; The Gentlemen (342 posts) and Qilin (339) led ransomware activity.",
    "summary": "Rapid7's quarterly report combines data on vulnerability exploitation, leak-site posts, nation-state activity and dark web markets. Rapid7 tracked 43 newly exploited high and critical vulnerabilities, 7% fewer than in Q2 but 19% more than a year earlier; 34 of them (79%) were remote and unauthenticated. The average time from disclosure to exploitation was three days, with 80% of exploitation within 14 days and 90% within 30. Among ransomware groups by leak-site posts, The Gentlemen (342) and Qilin (339) were nearly tied, followed by INC Ransom (99), DeadLock (98) and KryBit (95); 60.4% of incidents hit the US, and the top sectors were business services (17%), manufacturing (16.1%) and healthcare (14.9%). Government-sector ransomware rose to 55 incidents from 48 in the previous quarter. Nation-state coverage lists 15 CVEs and six actors (APT31, ENERGETIC BEAR, Lazarus, Operation C-Major, Sandworm, Void Blizzard), including a Linux backdoor in a trojanised HAProxy build used against South Korean automotive and media firms. 8% of tracked threat reporting cites AI as an operational component: it helps choose techniques and recover from failed steps, and attackers split tasks across sessions to evade model safeguards. On underground forums, 41 of 63 reviewed posts were selling access.",
    "key_findings": [
      "The average time from disclosure of a high-severity vulnerability to exploitation was three days; 71% of exploitation occurred in the first seven days.",
      "79% of newly exploited vulnerabilities (34 of 43) required no authentication or user interaction.",
      "The Gentlemen (342 posts) and Qilin (339) almost tied for the ransomware lead; the US accounted for 60.4% of incidents.",
      "8% of threat reporting cites AI as an operational component; humans still choose targets and objectives.",
      "Access sales are the largest underground forum category: 41 of 63 reviewed posts."
    ],
    "stats": [
      {
        "value": "3 days",
        "label": "average time from disclosure to exploitation"
      },
      {
        "value": "43",
        "label": "newly exploited vulnerabilities (+19% YoY)"
      },
      {
        "value": "79%",
        "label": "of them unauthenticated with no user interaction"
      },
      {
        "value": "55",
        "label": "ransomware attacks on government (48 in Q2)"
      }
    ],
    "recommendations": [
      "Inventory external assets and prioritise exploited unauthenticated vulnerabilities on critical systems.",
      "Where immediate patching is not possible, assess compensating controls and detection coverage.",
      "Monitor underground markets for access to your infrastructure, not just for vulnerabilities.",
      "Rely on behavioural detection rather than only on signatures and known actors."
    ],
    "why_it_matters": "The patch window has shrunk to days: fixed patch cycles no longer keep pace with attackers, and CVSS-only prioritisation without reachability context is misleading.",
    "source_note": "Summary based on the web version of Rapid7's quarterly report and the Rapid7 Intelligence post of 21 Oct 2026. Some headline stat cards on the report page did not render, so figures from the body text were used."
  }
});
