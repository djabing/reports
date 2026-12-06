RDB.add({
  "id": "2026-12-rkn-ddos-phishing-november-2026",
  "vendor": "rkn",
  "title": "Статистика ЦМУ ССОП Роскомнадзора за ноябрь 2026 года: DDoS-атаки, фишинговые ресурсы, нарушения маршрутизации",
  "title_ru": "Роскомнадзор: в ноябре 2026 года отражено 3478 DDoS-атак, пиковая мощность впервые превысила 1 Тбит/с, самая долгая атака шла 20 суток",
  "url": "https://tass.ru/obschestvo/28384883",
  "pdf_url": "",
  "published": "2026-12-04",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "landscape",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "DDoS",
    "фишинг",
    "статистика",
    "BGP",
    "телеком-операторы"
  ],
  "sectors": [
    "Телеком",
    "Госсектор",
    "Финансы",
    "Критическая инфраструктура"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "Ежемесячная статистика Центра мониторинга и управления сетью связи общего пользования (ЦМУ ССОП) Роскомнадзора: в ноябре 2026 года отражено 3478 DDoS-атак (в октябре — 2521), пиковая мощность достигла 1,03 Тбит/с и 196,68 млн пакетов в секунду, а самая продолжительная атака длилась около 20 суток 11 часов. Заблокировано 3497 фишинговых ресурсов и 1451 сайт с вредоносным ПО.",
  "summary": "По данным Роскомнадзора, опубликованным 4 декабря 2026 года, в ноябре специалисты ЦМУ ССОП отразили 3478 DDoS-атак на системы госуправления, топливно-энергетического и финансового секторов и операторов связи. Основной целью стала телекоммуникационная отрасль, больше всего инцидентов пришлось на Центральный федеральный округ. Пиковая мощность атак — 1,03 Тбит/с и 196,68 млн пакетов в секунду, самая продолжительная атака длилась 20 суток 10 часов 51 минуту. Чаще всего атаки шли с IP-адресов, зарегистрированных в США, Бразилии, Германии, Индии и Аргентине. За месяц заблокировано 3497 фишинговых ресурсов и 1451 сайт с вредоносным ПО, выявлено и устранено 1222 нарушения маршрутизации трафика со стороны 237 организаций. По сравнению с октябрём (2521 атака, пик 766,96 Гбит/с и 71,44 млн пакетов/с, самая длинная атака — почти 11 суток) число DDoS-атак выросло примерно на 38%, пиковая мощность — примерно на треть, интенсивность в пакетах — в 2,8 раза, а длительность самой долгой атаки почти удвоилась. Число заблокированных фишинговых ресурсов, напротив, снизилось после октябрьского пика (4721).",
  "key_findings": [
    "3478 отражённых DDoS-атак за ноябрь — примерно на 38% больше, чем в октябре (2521).",
    "Пиковая мощность превысила терабит — 1,03 Тбит/с и 196,68 млн пакетов в секунду (в октябре — 766,96 Гбит/с и 71,44 млн пакетов/с).",
    "Самая продолжительная атака длилась 20 суток 10 часов 51 минуту — почти вдвое дольше октябрьского рекорда.",
    "Главная цель — телекоммуникационная отрасль, больше всего инцидентов — в Центральном федеральном округе.",
    "Заблокировано 3497 фишинговых ресурсов и 1451 сайт с ВПО; устранено 1222 нарушения маршрутизации у 237 организаций."
  ],
  "stats": [
    {
      "value": "3478",
      "label": "DDoS-атак отражено в ноябре"
    },
    {
      "value": "1,03 Тбит/с",
      "label": "пиковая мощность атаки"
    },
    {
      "value": "20 сут.",
      "label": "длительность самой долгой атаки"
    },
    {
      "value": "3497",
      "label": "фишинговых ресурсов заблокировано"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1498",
    "T1498.001",
    "T1566",
    "T1583.001"
  ],
  "recommendations": [
    "Операторам связи и владельцам госсистем — проверить ёмкость фильтрации DDoS с расчётом на атаки мощностью более 1 Тбит/с и высокой пакетной интенсивностью.",
    "Готовить сценарии работы при многосуточных атаках: резервные каналы, распределение нагрузки, план коммуникаций с клиентами.",
    "Контролировать корректность анонсов маршрутов и реагировать на уведомления ЦМУ ССОП о нарушениях маршрутизации."
  ],
  "why_it_matters": "Официальная статистика фиксирует переход DDoS-атак на российские сети в терабитный диапазон и рост их длительности до нескольких недель, причём основной удар приходится на операторов связи, от устойчивости которых зависят все остальные отрасли.",
  "source_note": "Сайт Роскомнадзора, а также страницы ТАСС, «Интерфакса» и М24 из среды сбора недоступны; выжимка по данным РКН в изложении ТАСС и «Интерфакса» от 04.12.2026 (цифры сверены по нескольким публикациям, в том числе М24, и совпадают). Сравнение с октябрём — по октябрьской статистике РКН, уже учтённой на портале.",
  "en": {
    "title": "Roskomnadzor CMU SSOP statistics for November 2026: DDoS attacks, phishing resources, routing violations",
    "tldr": "Monthly statistics from Roskomnadzor's Centre for Monitoring and Management of the Public Communications Network (CMU SSOP): in November 2026, 3,478 DDoS attacks were mitigated (2,521 in October), peak power reached 1.03 Tbps and 196.68 million packets per second, and the longest attack lasted about 20 days 11 hours. 3,497 phishing resources and 1,451 malware sites were blocked.",
    "summary": "According to Roskomnadzor data published on 4 December 2026, in November CMU SSOP specialists mitigated 3,478 DDoS attacks on government systems, the fuel and energy and financial sectors, and telecom operators. The telecom industry was the main target, and the Central Federal District saw the most incidents. Peak attack power was 1.03 Tbps and 196.68 million packets per second, and the longest attack lasted 20 days 10 hours 51 minutes. Attacks most often came from IP addresses registered in the US, Brazil, Germany, India and Argentina. During the month 3,497 phishing resources and 1,451 malware sites were blocked, and 1,222 traffic routing violations by 237 organisations were detected and fixed. Compared with October (2,521 attacks, a peak of 766.96 Gbps and 71.44 million packets per second, and a longest attack of almost 11 days), the number of DDoS attacks rose by about 38%, peak power by about a third, packet intensity 2.8-fold, and the duration of the longest attack almost doubled. The number of blocked phishing resources, by contrast, fell after the October peak (4,721).",
    "key_findings": [
      "3,478 DDoS attacks mitigated in November, about 38% more than in October (2,521).",
      "Peak power exceeded a terabit: 1.03 Tbps and 196.68 million packets per second (October: 766.96 Gbps and 71.44 million packets per second).",
      "The longest attack lasted 20 days 10 hours 51 minutes, almost twice as long as the October record.",
      "The main target was the telecom industry; the Central Federal District saw the most incidents.",
      "3,497 phishing resources and 1,451 malware sites blocked; 1,222 routing violations fixed at 237 organisations."
    ],
    "stats": [
      {
        "value": "3,478",
        "label": "DDoS attacks mitigated in November"
      },
      {
        "value": "1.03 Tbps",
        "label": "peak attack power"
      },
      {
        "value": "20 days",
        "label": "duration of the longest attack"
      },
      {
        "value": "3,497",
        "label": "phishing resources blocked"
      }
    ],
    "recommendations": [
      "Telecom operators and owners of government systems should check DDoS filtering capacity against attacks above 1 Tbps with high packet rates.",
      "Prepare playbooks for multi-day attacks: backup channels, load distribution and a customer communication plan.",
      "Monitor the correctness of route announcements and act on CMU SSOP notifications of routing violations."
    ],
    "why_it_matters": "Official statistics show DDoS attacks on Russian networks moving into the terabit range and lasting up to several weeks, with the main blow falling on telecom operators, on whose resilience every other industry depends.",
    "source_note": "The Roskomnadzor website and the TASS, Interfax and M24 pages were unreachable from the collection environment; summary based on Roskomnadzor data as reported by TASS and Interfax on 4 Dec 2026 (figures cross-checked across several outlets, including M24, and consistent). The comparison with October uses Roskomnadzor's October statistics already on the portal."
  }
});
