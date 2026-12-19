RDB.add({
  "id": "2026-10-fbi-psa-dprk-it-workers-facilitators",
  "vendor": "fbi",
  "title": "North Korean IT Workers Expanding Use of Facilitators, Broadening Recruitment (I-101326-PSA)",
  "title_ru": "ФБР: северокорейские ИТ-работники опираются на сеть посредников — фермы ноутбуков, аренда аккаунтов, подставные кандидаты и угрозы насилием",
  "url": "https://www.ic3.gov/PSA/2026/PSA261013",
  "pdf_url": "",
  "published": "2026-10-13",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "КНДР",
    "ИТ-работники КНДР",
    "инсайдеры",
    "удалённый доступ",
    "RMM-инструменты",
    "вымогательство",
    "поддельные собеседования"
  ],
  "sectors": [
    "Технологии",
    "Оборона",
    "Кросс-отраслевой"
  ],
  "regions": [
    "США",
    "Пакистан",
    "Индия",
    "Нигерия"
  ],
  "actors": [
    "North Korean IT workers"
  ],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1585.001",
    "T1586.001",
    "T1078",
    "T1219",
    "T1200",
    "T1657"
  ],
  "tldr": "ФБР обновило предупреждение о тысячах удалённых ИТ-работников КНДР: в ответ на детектирование и действия правоохранителей они всё шире используют посредников — операторов ферм ноутбуков, арендаторов аккаунтов, подставных собеседников и фрилансеров из третьих стран. Около 85–90% их дохода уходит государству КНДР, в том числе на ядерную и военную программы.",
  "summary": "Публичное уведомление I-101326-PSA от 13.10.2026. Действуют десятки команд по дюжине человек под руководством структур КНДР, включая Разведывательное главное бюро и, вероятно, крупнейшего оператора — Департамент военной промышленности ЦК ТПК. Посредники выполняют роли: держат корпоративные ноутбуки дома (фермы стали многочисленнее, но с меньшим числом устройств — чтобы не было единой точки отказа), сдают в аренду «возрастные» профили соцсетей, предоставляют свои личности, проходят собеседования и видеозвонки вместо работника, сдают анализы и отпечатки, пересылают посылки. Фрилансеры, в основном из Пакистана, Индии и Нигерии, массово подают заявки и выполняют работу за часть зарплаты; в США посредники приходили к компаниям и операторам ферм с запугиванием. ИТ-работники ищут американцев в финансовых трудностях и военнослужащих, готовых держать ноутбуки, а также кандидатов с допусками в оборонных подрядчиках. Техника: украденные личности, купленные аккаунты сервисов проверки личности, AnyDesk, TeamViewer, RustDesk, Chrome Remote Desktop, Splashtop и RMM, IP-KVM (TinyPilot, PiKVM, GL.iNet), OBS с VDO.Ninja, вынос обязательных записей экрана на свои устройства, частая смена счетов и адресов. После увольнения — угрозы убийством, шантаж утечкой корпоративных данных и репутационным ущербом.",
  "key_findings": [
    "КНДР держит тысячи удалённых ИТ-работников в десятках команд; государству уходит около 85–90% их дохода.",
    "Ответ на противодействие — разветвлённая сеть посредников: фермы ноутбуков, аренда аккаунтов, подставные собеседники, сдача биометрии и пересылка устройств.",
    "Фрилансеры из Пакистана, Индии, Нигерии и соседних стран массово подают заявки и выполняют работу за часть оплаты.",
    "Особый интерес — личности и посредники с допусками в оборонных подрядчиках и компаниях с госконтрактами США.",
    "После увольнения работники угрожают насилием бывшим руководителям, шантажируют утечкой данных и репутационным ущербом."
  ],
  "stats": [
    {
      "value": "85–90%",
      "label": "дохода ИТ-работников получает государство КНДР"
    },
    {
      "value": "~12",
      "label": "человек в типичной команде ИТ-работников"
    },
    {
      "value": "тысячи",
      "label": "ИТ-работников КНДР внедрены в западные компании"
    }
  ],
  "recommendations": [
    "Строить «идентификацию в глубину»: многоуровневые проверки личности на всём цикле занятости — от отбора до увольнения, включая живую верификацию.",
    "Комбинировать слабые сигналы (IP-KVM и средства удалённого доступа на корпоративных устройствах, нетипичное ПО, вынос записей экрана, частая смена реквизитов) вместо одиночных правил и стоп-листов имён.",
    "Наладить обмен сигналами между ИТ, HR, ИБ и руководителями и калибровать детектирование по результатам расследований.",
    "Сообщать о подозрительной активности, адресах получения техники и идентификаторах в ФБР (IC3)."
  ],
  "why_it_matters": "Схема превращает найм в канал доступа к коду, данным и инфраструктуре и в источник финансирования оружейных программ; уход в сеть посредников делает её устойчивее к стоп-листам и разовым проверкам.",
  "source_note": "Официальное уведомление ФБР/IC3 I-101326-PSA от 13.10.2026 на ic3.gov (обновление предыдущих рекомендаций); выжимка по тексту уведомления.",
  "en": {
    "title": "North Korean IT Workers Expanding Use of Facilitators, Broadening Recruitment (I-101326-PSA)",
    "tldr": "The FBI updated its warning on thousands of North Korean remote IT workers: in response to detections and law-enforcement action they increasingly rely on facilitators - laptop-farm operators, account renters, interview proxies and freelancers in third countries. Around 85-90% of their revenue goes to the North Korean state, including its nuclear and military programmes.",
    "summary": "Public service announcement I-101326-PSA of 13 Oct 2026. Dozens of teams of about a dozen people operate under North Korean organisations, including the Reconnaissance General Bureau and, likely the largest operator, the Munitions Industry Department of the Workers' Party Central Committee. Facilitators host employer laptops at home (farms are now more numerous but hold fewer devices to avoid single points of failure), rent aged social-media and professional accounts, lend their identities, sit interviews and video calls on the workers' behalf, complete urinalysis and fingerprinting and ship packages. Freelancers, mainly in Pakistan, India and Nigeria, apply in bulk and do the work for a fraction of the salary; US-based facilitators have visited companies and laptop-farm operators to intimidate them. The workers seek Americans under financial stress and military members willing to host laptops, as well as candidates with clearances at defence contractors. Techniques include stolen identities, purchased identity-verification accounts, AnyDesk, TeamViewer, RustDesk, Chrome Remote Desktop, Splashtop and RMM tools, IP-KVM devices (TinyPilot, PiKVM, GL.iNet), OBS with VDO.Ninja, moving mandatory screen recordings to their own devices, and frequent changes of bank accounts and addresses. After termination they make death threats, threaten to leak corporate data and threaten reputational harm.",
    "key_findings": [
      "North Korea fields thousands of remote IT workers in dozens of teams; the state takes about 85-90% of their revenue.",
      "Countermeasures have pushed them to a broad facilitator network: laptop farms, rented accounts, interview proxies, biometric stand-ins and device shipping.",
      "Freelancers in Pakistan, India, Nigeria and neighbouring countries apply in bulk and do the work for part of the pay.",
      "Identities and facilitators with security clearances at defence contractors and US government contractors are of particular interest.",
      "After termination workers threaten former managers with violence and extort with data leaks and reputational harm."
    ],
    "stats": [
      {
        "value": "85-90%",
        "label": "of IT-worker revenue received by the North Korean state"
      },
      {
        "value": "~12",
        "label": "people in a typical IT-worker team"
      },
      {
        "value": "thousands",
        "label": "North Korean IT workers embedded in Western companies"
      }
    ],
    "recommendations": [
      "Apply identity in depth: layered identity checks across the whole employment lifecycle, from screening to termination, including live verification.",
      "Combine weak signals (IP-KVM and remote-access tools on employer devices, unrelated software, screen recordings leaving company systems, frequent changes of details) rather than single rules or name ban lists.",
      "Share signals across IT, HR, security and line managers and calibrate detections based on investigation outcomes.",
      "Report suspicious activity, device delivery addresses and identifiers to the FBI (IC3)."
    ],
    "why_it_matters": "The scheme turns hiring into a channel for access to code, data and infrastructure and a revenue source for weapons programmes; the shift to facilitator networks makes it more resilient to ban lists and one-off checks.",
    "source_note": "Official FBI/IC3 alert I-101326-PSA of 13 Oct 2026 on ic3.gov (update to earlier guidance); summarised from the alert text."
  }
});
