RDB.add({
  "id": "2026-12-fbi-psa-tradertraitor-cita-lab",
  "vendor": "fbi",
  "title": "North Korean TraderTraitor Operated Fictitious Company \"CITA Lab\" to Target Blockchain and Cryptocurrency Company DevOps Employees (I-121726-PSA)",
  "title_ru": "ФБР: северокорейская TraderTraitor вела фиктивную компанию CITA Lab, чтобы через «тестовые задания» взламывать DevOps-инженеров криптокомпаний",
  "url": "https://www.ic3.gov/PSA/2026/PSA261217",
  "pdf_url": "",
  "published": "2026-12-17",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "КНДР",
    "поддельные собеседования",
    "социальная инженерия",
    "цепочка поставок ПО",
    "кража учётных данных",
    "криптовалюта"
  ],
  "sectors": [
    "Криптовалюты",
    "Финансы"
  ],
  "regions": [
    "США",
    "Глобально"
  ],
  "actors": [
    "TraderTraitor"
  ],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1583.001",
    "T1585.001",
    "T1566.003",
    "T1204",
    "T1657"
  ],
  "tldr": "ФБР (IC3) раскрыло, что северокорейская группировка TraderTraitor как минимум с конца июля 2026 года действовала от имени фиктивного «блокчейн-инфраструктурного» поставщика CITA Lab. DevOps-сотрудникам криптокомпаний предлагали работу и «код-ревью» — клонирование репозитория с ВПО, после запуска которого похищались учётные данные и криптовалюта.",
  "summary": "Публичное уведомление I-121726-PSA от 17.12.2026. Северокорейские операторы TraderTraitor создали фиктивную компанию CITA Lab с сайтом, вакансиями и «сотрудниками» в LinkedIn, Maimai, Job3.co, Medium, dejob.ai, Bebee, Jooble, X и Facebook. Целями были DevOps-инженеры блокчейн- и криптокомпаний с доступом к системам, через которые можно похищать крупные суммы. Кандидатов просили пройти тест навыков или «код-ревью»: склонировать репозиторий и запустить код локально; в репозитории было ВПО, дававшее атакующим доступ. Дальше — кража учётных данных, повышение привилегий и вывод криптоактивов. Для правдоподобия использовались похожие домены, адреса отправителей и платформы совместной работы, имитирующие инфраструктуру реальной организации. В октябре 2026 года инфраструктура кампании была отключена, пострадавшие компании уведомлены; ФБР публикует сведения, чтобы другие организации проверили себя на необнаруженные компрометации. Индикаторы — домены citalab[.]com, git.citalab[.]com, citalab[.]net, git.citalab[.]net.",
  "key_findings": [
    "TraderTraitor (КНДР) как минимум с конца июля 2026 года использовала фиктивную компанию CITA Lab, выдававшую себя за поставщика блокчейн-инфраструктуры.",
    "Мишени — DevOps-сотрудники блокчейн- и криптокомпаний, имеющие доступ к системам, через которые возможны крупные кражи криптовалюты.",
    "Вектор — «тестовое задание» или «код-ревью»: жертву просили склонировать и запустить репозиторий с ВПО.",
    "После заражения атакующие похищали учётные данные, повышали привилегии и выводили криптоактивы.",
    "Инфраструктура отключена в октябре 2026 года; ФБР опубликовало четыре домена-индикатора для ретроспективной проверки."
  ],
  "stats": [
    {
      "value": "4",
      "label": "домена-индикатора CITA Lab в уведомлении"
    },
    {
      "value": "9",
      "label": "платформ, через которые шёл поиск кандидатов"
    },
    {
      "value": "июль 2026",
      "label": "начало активности (как минимум с конца месяца)"
    }
  ],
  "recommendations": [
    "Запретить запуск кода из внешних репозиториев на корпоративных и допущенных личных устройствах в рамках найма и «тестовых заданий»; при необходимости — только в изолированной среде.",
    "Проверять работодателей и рекрутеров по реестрам, возрасту домена (WHOIS) и независимым контактам, а не по данным из переписки.",
    "Развернуть EDR на всех устройствах с доступом к корпоративной сети и сверить телеметрию с доменами citalab[.]com/.net.",
    "Обучить DevOps- и инженерные команды признакам фальшивого найма и немедленно эскалировать подозрительные обращения."
  ],
  "why_it_matters": "Поддельный найм остаётся главным входом КНДР в криптокомпании: одна успешная компрометация инженера с доступом к инфраструктуре кошельков может обернуться кражей сотен миллионов долларов.",
  "source_note": "Официальное уведомление ФБР/IC3 I-121726-PSA от 17.12.2026 на ic3.gov; выжимка по тексту уведомления. Сумм ущерба по этой кампании ФБР не приводит.",
  "en": {
    "title": "North Korean TraderTraitor Operated Fictitious Company \"CITA Lab\" to Target Blockchain and Cryptocurrency Company DevOps Employees (I-121726-PSA)",
    "tldr": "The FBI (IC3) disclosed that North Korea's TraderTraitor has, since at least late July 2026, posed as a fictitious blockchain infrastructure provider called CITA Lab. DevOps staff at crypto firms were offered jobs and a 'code review' that required cloning a malware-laced repository, after which credentials and cryptocurrency were stolen.",
    "summary": "Public service announcement I-121726-PSA of 17 Dec 2026. North Korean TraderTraitor operators built a front company, CITA Lab, with a website, job listings and 'staff' on LinkedIn, Maimai, Job3.co, Medium, dejob.ai, Bebee, Jooble, X and Facebook. Targets were DevOps engineers at blockchain and cryptocurrency firms with access to systems enabling large thefts. Candidates were asked to complete a skills test or code review by cloning a repository and running it locally; the repository contained malware that gave the actors access. They then stole credentials, escalated privileges and exfiltrated crypto assets. Look-alike domains, sender addresses and collaboration platforms simulated a real organisation. The campaign infrastructure was taken offline in October 2026 and affected companies were notified; the FBI is publishing the details so other organisations can check for unreported compromises. Indicators are the domains citalab[.]com, git.citalab[.]com, citalab[.]net and git.citalab[.]net.",
    "key_findings": [
      "North Korea's TraderTraitor used a fictitious company, CITA Lab, posing as a blockchain infrastructure provider since at least late July 2026.",
      "Targets were DevOps employees at blockchain and crypto firms with access to systems that enable large cryptocurrency thefts.",
      "The vector was a 'skills test' or 'code review' asking the victim to clone and run a malware-laced repository.",
      "After infection the actors stole credentials, escalated privileges and drained crypto assets.",
      "Infrastructure was taken down in October 2026; the FBI published four indicator domains for retrospective hunting."
    ],
    "stats": [
      {
        "value": "4",
        "label": "CITA Lab indicator domains in the alert"
      },
      {
        "value": "9",
        "label": "platforms used to approach candidates"
      },
      {
        "value": "July 2026",
        "label": "start of activity (since at least late in the month)"
      }
    ],
    "recommendations": [
      "Prohibit running code from external repositories on company and permitted personal devices as part of hiring or skills tests; use an isolated environment if needed.",
      "Verify employers and recruiters via business registries, domain age (WHOIS) and independent contact details rather than those in the conversation.",
      "Deploy EDR on all devices that access the corporate network and check telemetry against the citalab[.]com/.net domains.",
      "Train DevOps and engineering teams on fake-recruitment red flags and escalate suspicious approaches immediately."
    ],
    "why_it_matters": "Fake recruitment remains North Korea's main way into crypto firms: a single compromised engineer with access to wallet infrastructure can lead to the theft of hundreds of millions of dollars.",
    "source_note": "Official FBI/IC3 alert I-121726-PSA of 17 Dec 2026 on ic3.gov; summarised from the alert text. The FBI gives no loss figures for this campaign."
  }
});
