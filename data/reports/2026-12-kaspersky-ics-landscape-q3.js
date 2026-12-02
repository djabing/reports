RDB.add({
  "id": "2026-12-kaspersky-ics-landscape-q3",
  "vendor": "kaspersky-ics",
  "title": "Threat landscape for industrial automation systems. Q3 2026",
  "title_ru": "Ландшафт угроз для систем промышленной автоматизации. III квартал 2026 года",
  "url": "https://ics-cert.kaspersky.com/publications/reports/2026/12/01/threat-landscape-for-industrial-automation-systems-q3-2026/",
  "pdf_url": "https://ics-cert.kaspersky.ru/media/Kaspersky-ICS-CERT-Threat-landscape-for-industrial-automation-systems-Q3-2026-Ru.pdf?download=1",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-02",
  "type": "ics",
  "lang": "en",
  "importance": 3,
  "tier": "analytics",
  "tags": [
    "АСУ ТП",
    "телеметрия",
    "квартальный обзор",
    "шпионское ПО"
  ],
  "sectors": [
    "Промышленность / OT",
    "Энергетика",
    "Нефтегаз",
    "Строительство"
  ],
  "regions": [
    "Глобально",
    "Восточная Азия",
    "Африка",
    "Юго-Восточная Азия",
    "Россия"
  ],
  "actors": [],
  "malware": [
    "XRed"
  ],
  "cves": [],
  "ttps": [],
  "tldr": "Доля компьютеров АСУ, на которых блокировались вредоносные объекты, в III квартале 2026 года немного выросла — до 19,17%, но остаётся ниже значений четырёх предыдущих лет. Рост зафиксирован в шести из семи отраслей, сильнее всего в электроэнергетике; Восточная Азия поднялась на второе место из-за самораспространяющегося бэкдора XRed.",
  "summary": "Квартальный отчёт Kaspersky ICS CERT основан на телеметрии с компьютеров АСУ клиентов. Разброс по регионам — от 7,9% в Северной Европе до 28% в Африке. Восточная Азия (27,2%) вытеснила Юго-Восточную Азию (24,8%) со второго места, прибавив 5,37 п. п. Биометрические системы остаются самым атакуемым направлением (27,6%), а электроэнергетика показала наибольший рост (+2,04 п. п.); снижение отмечено только в нефтегазе. Вредоносные скрипты и фишинговые страницы остаются самой распространённой категорией (6,07%), доля компьютеров АСУ с заблокированными шифровальщиками достигла максимума за четыре квартала. В России почти все показатели снизились.",
  "key_findings": [
    "Доля компьютеров АСУ с заблокированными вредоносными объектами выросла до 19,17%; значения 2026 года ниже, чем в 2022–2025 годах.",
    "Регионы: от 7,9% (Северная Европа) до 28% (Африка); Восточная Азия поднялась на второе место (27,2%, +5,37 п. п.) из-за распространения бэкдора-червя XRed.",
    "Рост в шести из семи отраслей: электроэнергетика +2,04 п. п. (до 22,71%), биометрия 27,62%, строительство 21,04%; снижение только в нефтегазе (−1,11 п. п., до 14,9%).",
    "В электроэнергетике Восточной Азии показатель достиг 41,82% — в 1,8 раза выше мирового среднего по отрасли.",
    "За квартал заблокировано ВПО 10 410 семейств; доля компьютеров АСУ с заблокированными шифровальщиками — 0,17%, максимум за четыре квартала.",
    "В России снизились почти все показатели; выросла лишь доля вредоносных скриптов и фишинговых страниц (+0,23 п. п.); по майнерам Россия на втором месте среди регионов."
  ],
  "stats": [
    {
      "value": "19,17%",
      "label": "компьютеров АСУ с заблокированными вредоносными объектами"
    },
    {
      "value": "28%",
      "label": "максимум по регионам — Африка"
    },
    {
      "value": "10 410",
      "label": "семейств ВПО заблокировано на системах АСУ"
    },
    {
      "value": "0,17%",
      "label": "компьютеров АСУ с заблокированными шифровальщиками — максимум за 4 квартала"
    }
  ],
  "recommendations": [
    "Проводить аудит безопасности OT-систем и выстроить управление уязвимостями с учётом промышленной специфики.",
    "Своевременно обновлять ОС, приложения и прошивки OT-инфраструктуры или применять компенсирующие меры.",
    "Ограничить доступ компьютеров АСУ в интернет, к почте и съёмным носителям — главным источникам угроз.",
    "Использовать EDR на узлах технологической сети и обучать ИБ-специалистов и OT-инженеров реагированию."
  ],
  "why_it_matters": "Позволяет выбирать отраслевые приоритеты защиты АСУ и отслеживать изменения состава угроз. Рост отдельных категорий на фоне почти неизменной общей доли блокировок требует анализа конкретных путей доставки и отраслевой специфики.",
  "source_note": "Проверены открытые веб-версии Kaspersky ICS CERT и русский PDF (93 страницы), публикация от 01.12.2026. Методика на страницах 91–93: анонимная телеметрия KSN с добровольным согласием, защищаемые Windows-компьютеры технологической инфраструктуры (SCADA, HMI, инженерные станции и др.). Это не измерение всех ПЛК или всех промышленных организаций. Общий размер выборки не раскрыт; блокировка не означает успешную компрометацию. Отраслевые значения по России в карточке дополнены сведениями пресс-релиза, переданного CNews 01.12.2026.",
  "en": {
    "tldr": "The share of ICS computers on which malicious objects were blocked rose slightly in Q3 2026 to 19.17%, still below the previous four years. Six of seven industries grew, electric power the most; East Asia rose to second place due to the self-propagating XRed backdoor.",
    "summary": "Kaspersky ICS CERT's quarterly report is based on telemetry from customers' ICS computers. Regional figures ranged from 7.9% in Northern Europe to 28% in Africa. East Asia (27.2%) displaced Southeast Asia (24.8%) from second place, gaining 5.37 pp. Biometrics remains the most affected sector (27.6%), while electric power showed the largest increase (+2.04 pp); only oil and gas declined. Malicious scripts and phishing pages remain the most common category (6.07%), and the share of ICS computers with blocked ransomware reached a four-quarter high. In Russia almost all indicators declined.",
    "key_findings": [
      "The share of ICS computers with blocked malicious objects rose to 19.17%; 2026 values are below those of 2022-2025.",
      "Regions ranged from 7.9% (Northern Europe) to 28% (Africa); East Asia rose to second place (27.2%, +5.37 pp) due to the spread of the XRed worm-like backdoor.",
      "Six of seven industries grew: electric power +2.04 pp (to 22.71%), biometrics 27.62%, construction 21.04%; only oil and gas declined (-1.11 pp, to 14.9%).",
      "Electric power in East Asia reached 41.82%, 1.8 times the global industry average.",
      "Malware from 10,410 families was blocked during the quarter; the share of ICS computers with blocked ransomware reached 0.17%, a four-quarter high.",
      "In Russia nearly all indicators declined; only malicious scripts and phishing pages grew (+0.23 pp), and Russia ranked second among regions for miners."
    ],
    "stats": [
      {
        "value": "19.17%",
        "label": "ICS computers with blocked malicious objects"
      },
      {
        "value": "28%",
        "label": "highest regional figure: Africa"
      },
      {
        "value": "10,410",
        "label": "malware families blocked on ICS systems"
      },
      {
        "value": "0.17%",
        "label": "ICS computers with blocked ransomware, a four-quarter high"
      }
    ],
    "recommendations": [
      "Audit OT security and build vulnerability management suited to industrial environments.",
      "Update OS, applications and firmware in OT infrastructure promptly or apply compensating controls.",
      "Restrict ICS computers' access to the internet, email and removable media, the main threat sources.",
      "Deploy EDR on OT network hosts and train security staff and OT engineers in incident response."
    ],
    "why_it_matters": "Supports sector-specific ICS protection priorities and tracking changes in threat composition. Rising categories alongside a nearly flat overall blocking rate call for analysis of delivery paths and industry-specific exposure.",
    "source_note": "Open Kaspersky ICS CERT web versions and the Russian PDF (93 pages) were checked; publication date 1 December 2026. Methodology on pages 91-93: anonymized opt-in KSN telemetry from protected Windows computers in technological infrastructure (SCADA, HMI, engineering stations and related roles). This does not measure every PLC or industrial organization. Overall sample size is undisclosed; a block does not mean successful compromise. Russia-specific industry figures in this card are supplemented by the press release carried by CNews on 1 December 2026."
  }
});
