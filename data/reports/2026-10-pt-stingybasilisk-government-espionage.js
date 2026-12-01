RDB.add({
  "id": "2026-10-pt-stingybasilisk-government-espionage",
  "vendor": "pt",
  "title": "Positive Technologies выявила APT-группировку StingyBasilisk, годами шпионившую в сети госучреждения",
  "title_ru": "Positive Technologies выявила APT-группировку StingyBasilisk, годами шпионившую в сети госучреждения",
  "url": "https://ptsecurity.com/about/news/pt-uncovers-apt-group-behind-years-of-espionage-in-a-government-agency-s-network/",
  "pdf_url": "",
  "published": "2026-10-29",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "apt",
  "lang": "ru",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "новая группа",
    "бесфайловое ВПО",
    "расследование",
    "госсектор"
  ],
  "sectors": [
    "Госсектор"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [
    "StingyBasilisk"
  ],
  "malware": [
    "SilentCOM",
    "TediousLoader",
    "CunningDoor"
  ],
  "cves": [],
  "ttps": [
    "T1021.002",
    "T1053.005",
    "T1546.015",
    "T1547.003",
    "T1620",
    "T1036",
    "T1570"
  ],
  "tldr": "Команда PT ESC IR при расследовании инцидента в госучреждении обнаружила новую APT-группировку StingyBasilisk, которая незаметно находилась в сети не менее 1398 дней — с апреля 2022 года. Группа использует бесфайловые модули SilentCOM, TediousLoader и CunningDoor, маскирует инструменты под ИБ-ПО организации и управляет агентами через именованные каналы Windows.",
  "summary": "StingyBasilisk обнаружена в 2026 году в ходе реагирования на инцидент в одном из государственных учреждений. Анализ показал, что злоумышленники присутствовали в инфраструктуре как минимум с апреля 2022 года, а с февраля 2026 года начали активно расширять присутствие; первоначальный вектор проникновения установить не удалось. Арсенал включает модули SilentCOM, TediousLoader и CunningDoor, выполняющие вредоносный код прямо в памяти, и собственное средство скрытого управления, код которого не сохраняется на диске; агентская сеть управляется через именованные каналы Windows. Для перемещения по сети применялся SMB, для удалённого запуска — планировщик заданий, для закрепления — COM Hijacking и регистрация DLL в качестве поставщика времени службы W32Time (Time Providers). Инструменты маскировались под средства защиты самой организации. По словам эксперта PT ESC IR Даниила Григоряна, это одна из самых сложных угроз, с которыми команда столкнулась в 2026 году.",
  "key_findings": [
    "Группировка оставалась незамеченной 1398 дней — почти четыре года — в сети госучреждения.",
    "Все основные модули (SilentCOM, TediousLoader, CunningDoor) работают в памяти; код средства управления не сохраняется на диск.",
    "Закрепление через COM Hijacking и поставщика времени W32Time, перемещение — через SMB и планировщик заданий.",
    "Инструменты маскировались под ИБ-ПО самой организации, что затрудняло обнаружение.",
    "С февраля 2026 года группа активно расширяла присутствие в сети; начальный вектор не установлен."
  ],
  "stats": [
    {
      "value": "1398 дней",
      "label": "скрытого присутствия в сети"
    },
    {
      "value": "апрель 2022",
      "label": "самые ранние следы активности"
    },
    {
      "value": "3",
      "label": "собственных бесфайловых модуля"
    }
  ],
  "recommendations": [
    "Провести инвентаризацию инфраструктуры и выделить системы, компрометация которых нанесёт наибольший ущерб (контроллеры домена, серверы централизованного управления).",
    "Усилить контроль доступа к критичным системам, регулярно обновлять и мониторить их.",
    "Проверять инфраструктуру на индикаторы компрометации и при расследовании искать более ранние следы многолетней кампании.",
    "Отслеживать нетипичные регистрации COM-объектов и поставщиков времени W32Time."
  ],
  "why_it_matters": "Кейс подтверждает, что в российском госсекторе действуют группировки, способные годами оставаться незамеченными за счёт бесфайловых инструментов и маскировки под легитимное ПО, — разовое реагирование без ретроспективного анализа их не выявит.",
  "source_note": "Сайт ptsecurity.com из среды был недоступен (HTTP 503); выжимка сделана по публикации CNews от 29.10.2026 с данными PT ESC IR и комментариями Даниила Григоряна. Индикаторы компрометации в публикации не приводятся.",
  "en": {
    "title": "Positive Technologies uncovers StingyBasilisk, an APT group that spied in a government agency's network for years",
    "tldr": "While investigating an incident at a government agency, the PT ESC IR team discovered a new APT group, StingyBasilisk, that stayed undetected in the network for at least 1,398 days, since April 2022. The group uses the fileless modules SilentCOM, TediousLoader and CunningDoor, disguises its tools as the organisation's security software and controls agents via Windows named pipes.",
    "summary": "StingyBasilisk was discovered in 2026 during incident response at a government institution. Analysis showed the attackers had been in the infrastructure since at least April 2022 and began actively expanding their presence in February 2026; the initial infection vector could not be determined. The toolset includes the SilentCOM, TediousLoader and CunningDoor modules, which execute malicious code directly in memory, and a proprietary covert control tool whose code is never written to disk; the agent network is controlled via Windows named pipes. SMB was used for lateral movement, Task Scheduler for remote execution, and COM hijacking plus registration of a DLL as a W32Time time provider for persistence. The tools were disguised as the organisation's own security software. According to Daniil Grigoryan of PT ESC IR, it is one of the most sophisticated threats the team encountered in 2026.",
    "key_findings": [
      "The group went undetected for 1,398 days, almost four years, in a government agency's network.",
      "All main modules (SilentCOM, TediousLoader, CunningDoor) run in memory; the control tool's code is never written to disk.",
      "Persistence via COM hijacking and a W32Time time provider; lateral movement via SMB and Task Scheduler.",
      "The tools were disguised as the organisation's own security software, which hampered detection.",
      "From February 2026 the group actively expanded its presence in the network; the initial vector is unknown."
    ],
    "stats": [
      {
        "value": "1,398 days",
        "label": "of hidden presence in the network"
      },
      {
        "value": "April 2022",
        "label": "earliest traces of activity"
      },
      {
        "value": "3",
        "label": "proprietary fileless modules"
      }
    ],
    "recommendations": [
      "Inventory the infrastructure and identify systems whose compromise would cause the most damage (domain controllers, central management servers).",
      "Strengthen access control for critical systems and keep them updated and monitored.",
      "Check the infrastructure for indicators of compromise and look for earlier traces of a multi-year campaign during investigations.",
      "Monitor for unusual COM object registrations and W32Time time providers."
    ],
    "why_it_matters": "The case confirms that groups able to stay hidden for years through fileless tooling and masquerading as legitimate software are active in the Russian public sector; one-off incident response without retrospective analysis will not find them.",
    "source_note": "ptsecurity.com was unreachable from the environment (HTTP 503); the summary is based on the CNews article of 29 Oct 2026 with PT ESC IR data and comments by Daniil Grigoryan. No indicators of compromise are given in the article."
  }
});
