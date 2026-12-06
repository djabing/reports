RDB.add({
  "id": "2026-12-arcticwolf-agentic-intrusions-in-the-wild",
  "vendor": "arcticwolf",
  "title": "Agentic Intrusions in the Wild: Familiar Tactics at an Unprecedented Speed",
  "title_ru": "Arctic Wolf: агентные фреймворки ARTEX, PentAGI и CAIRN — 54,6 млн сетевых наблюдений и вторжения, где шаги разделяют секунды",
  "url": "https://arcticwolf.com/resources/blog/agentic-intrusions-in-the-wild/",
  "pdf_url": "",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "агентные атаки",
    "наступательный ИИ",
    "веб-шеллы",
    "облако",
    "латеральное перемещение",
    "телеметрия"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Arctic Wolf проанализировала активность агентных фреймворков для пентеста (ARTEX, PentAGI, CyberStrikeAI, CAIRN, Redamon) у своих клиентов с 23 октября по 24 ноября 2026 года: 54,6 млн сетевых наблюдений и около 1,28 млн эпизодов. Техники в подтверждённых вторжениях знакомые, но интервалы между разведкой, использованием учётных данных и доступом к данным измеряются секундами.",
  "summary": "Активность была сосредоточена во всплесках: 1% самых активных всплесков давал от 75 до 98% событий, а один IP с PentAGI за 15 минут затронул сотни организаций. Из 1,28 млн эпизодов (наблюдения одного IP фреймворка по одной организации с паузами не более 5 минут) 28% расширялись на другой хост, 16% — на другой порт; медианное время перехода к новому хосту — 63–80 секунд, к новому порту — 115–159 секунд. Большая часть трафика не привела к эксплуатации. В подтверждённых вторжениях точкой входа служили интернет-приложения на IIS и PHP с загрузкой файлов: процессы w3wp.exe и PHP-FPM порождали cmd.exe, PowerShell и sh, операторы итеративно разворачивали веб-шеллы (файлы с префиксом ARTEX_), читали web.config и переменные окружения, извлекали строки подключения и сразу использовали их против MS SQL и MySQL. В одном вторжении на Linux за два часа выполнено 90 команд с медианным интервалом 27 секунд; часть скриптов (Python внутри heredoc Bash) автоматический анализ определил как полностью сгенерированные ИИ. В случае с AntiFox (форк ARTEX) за примерно два часа доступ из приложения IIS на EC2 расширился на AWS: шесть пользователей IAM проверены за четыре секунды, затем задействованы Secrets Manager, S3, Lambda, ECR, API Gateway, CloudWatch Logs, SES и Bedrock, а один производственный секрет изменён 16 раз. Вывод Arctic Wolf: каждое вторжение по-прежнему зависело от известных уязвимостей, открытых сервисов и пригодных учётных данных и оставляло заметные следы.",
  "key_findings": [
    "54,6 млн наблюдений с инфраструктуры агентных фреймворков за месяц; 1% самых активных всплесков — 75–98% событий, один IP с PentAGI за 15 минут прошёлся по сотням организаций.",
    "Из 1,28 млн эпизодов 28% расширялись на новый хост с медианным временем 63–80 секунд — атака переходит к следующей цели почти без пауз.",
    "Точкой входа служили интернет-приложения на IIS и PHP: веб-шеллы с префиксом ARTEX_, чтение конфигураций и немедленное использование найденных строк подключения к СУБД.",
    "Ошибки сразу приводили к правке скриптов, смене формата учётных данных или цели; часть скриптов определена как полностью сгенерированная ИИ.",
    "В вторжении с форком ARTEX AntiFox доступ из веб-приложения на EC2 за ~2 часа распространился на AWS Secrets Manager, S3, Lambda и Bedrock; секрет изменён 16 раз."
  ],
  "stats": [
    {
      "value": "54,6 млн",
      "label": "сетевых наблюдений агентной инфраструктуры"
    },
    {
      "value": "1,28 млн",
      "label": "эпизодов атак по организациям"
    },
    {
      "value": "63–80 с",
      "label": "медиана перехода к новому хосту"
    },
    {
      "value": "27 с",
      "label": "медианный интервал между командами в одном вторжении"
    }
  ],
  "actors": [],
  "malware": [
    "ARTEX",
    "PentAGI",
    "CyberStrikeAI",
    "CAIRN",
    "Redamon",
    "AntiFox"
  ],
  "cves": [],
  "ttps": [
    "T1190",
    "T1505.003",
    "T1059.001",
    "T1059.004",
    "T1552.001",
    "T1078.004",
    "T1046",
    "T1580",
    "T1555.006"
  ],
  "recommendations": [
    "Минимизировать публикацию в интернет интерфейсов управления и приложений с загрузкой файлов, вести инвентаризацию периметра для приоритизации обновлений.",
    "Не хранить долговременные учётные данные и ключи облака в конфигурационных файлах, резервных копиях и журналах приложений.",
    "Детектировать запуск командных оболочек процессами веб-серверов (w3wp.exe, PHP-FPM) и обращения к внешним OAST-сервисам.",
    "Связывать телеметрию приложений, конечных точек, идентификации, СУБД и облака: атака из веб-приложения за минуты доходит до облачных секретов."
  ],
  "why_it_matters": "Одно из первых количественных описаний агентных атак в реальной телеметрии: ИИ не изобретает новых техник, но сжимает цикл атаки до секунд, поэтому время реакции, основанное на ручном разборе, становится критическим ограничением защиты.",
  "source_note": "Выжимка по первоисточнику — блогу Arctic Wolf Labs (2 декабря 2026 года). Данные отражают телеметрию клиентов Arctic Wolf за 23 октября — 24 ноября 2026 года; модель ИИ, стоящую за конкретным вторжением, по телеметрии жертвы определить нельзя.",
  "en": {
    "tldr": "Arctic Wolf analyzed activity of agentic penetration testing frameworks (ARTEX, PentAGI, CyberStrikeAI, CAIRN, Redamon) across its customers from 23 October to 24 November 2026: 54.6 million network observations and about 1.28 million episodes. Techniques in confirmed intrusions were familiar, but the intervals between discovery, credential use and data access were measured in seconds.",
    "summary": "Activity came in bursts: the most active 1% of bursts accounted for 75 to 98% of events, and a single PentAGI IP touched hundreds of organizations within 15 minutes. Of 1.28 million episodes (observations of one framework IP against one organization with gaps of no more than 5 minutes), 28% expanded to another host and 16% to another port; median time to a new host was 63-80 seconds and to a new port 115-159 seconds. Most traffic did not lead to exploitation. In confirmed intrusions the entry point was internet-facing IIS and PHP applications with file upload: w3wp.exe and PHP-FPM spawned cmd.exe, PowerShell and sh, operators iteratively deployed web shells (ARTEX_-prefixed files), read web.config and environment variables, extracted connection strings and immediately used them against MS SQL and MySQL. In one Linux intrusion 90 commands ran over two hours with a median interval of 27 seconds; automated analysis judged some scripts (Python inside Bash heredocs) to be entirely AI-generated. In an AntiFox (ARTEX fork) case, access spread from an IIS app on EC2 into AWS within about two hours: six IAM users were validated in four seconds, then Secrets Manager, S3, Lambda, ECR, API Gateway, CloudWatch Logs, SES and Bedrock were touched, and one production secret was modified 16 times. Arctic Wolf concludes that every intrusion still depended on known vulnerabilities, exposed services and usable credentials and left conspicuous traces.",
    "key_findings": [
      "54.6 million observations from agentic framework infrastructure in a month; the top 1% of bursts produced 75-98% of events, and one PentAGI IP swept hundreds of organizations in 15 minutes.",
      "Of 1.28 million episodes, 28% expanded to a new host with a median of 63-80 seconds: the attack moves to the next target almost without pause.",
      "Entry came through internet-facing IIS and PHP applications: ARTEX_-prefixed web shells, configuration reading and immediate use of recovered database connection strings.",
      "Failures immediately triggered script revisions and changes of credential format or target; some scripts were assessed as fully AI-generated.",
      "In an intrusion using the ARTEX fork AntiFox, access from a web app on EC2 spread to AWS Secrets Manager, S3, Lambda and Bedrock within ~2 hours; one secret was modified 16 times."
    ],
    "stats": [
      {
        "value": "54.6M",
        "label": "network observations of agentic infrastructure"
      },
      {
        "value": "1.28M",
        "label": "attack episodes against organizations"
      },
      {
        "value": "63-80 s",
        "label": "median time to a new host"
      },
      {
        "value": "27 s",
        "label": "median interval between commands in one intrusion"
      }
    ],
    "recommendations": [
      "Minimize internet exposure of management interfaces and file-upload applications and keep a perimeter inventory to prioritize patching.",
      "Do not store durable credentials and cloud keys in configuration files, backups or application logs.",
      "Detect shells spawned by web server processes (w3wp.exe, PHP-FPM) and connections to external OAST services.",
      "Correlate application, endpoint, identity, database and cloud telemetry: an attack from a web app reaches cloud secrets within minutes."
    ],
    "why_it_matters": "One of the first quantitative descriptions of agentic attacks in real telemetry: AI does not invent new techniques but compresses the attack cycle to seconds, making response times that rely on manual triage a critical constraint.",
    "source_note": "Summary based on the primary source, the Arctic Wolf Labs blog (2 December 2026). Data reflects Arctic Wolf customer telemetry for 23 October - 24 November 2026; the AI model behind a given intrusion cannot be identified from victim-side telemetry."
  }
});
