RDB.add({
  "id": "2026-09-kaspersky-1c-compromise-forensics",
  "vendor": "kaspersky-securelist",
  "title": "Где искать следы атакующего при компрометации 1С",
  "title_ru": "Как расследовать взлом 1С: специалисты по реагированию Kaspersky перечислили артефакты атакующих в журналах и на серверах",
  "url": "https://securelist.ru/investigating-1c-compromise/117167/",
  "pdf_url": "",
  "published": "2026-09-30",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "other",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "1С",
    "реагирование на инциденты",
    "цифровая криминалистика",
    "веб-шеллы",
    "кража учётных данных"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "Специалисты по реагированию на инциденты «Лаборатории Касперского» описали на основе реальных расследований, как находить следы атакующих на серверах 1С: подозрительные дочерние процессы rphost.exe, события журнала регистрации и технологического журнала, сеансовый кэш, журналы веб-сервера и вредоносные внешние обработки (1С-шеллы).",
  "summary": "Материал продолжает разбор атак через некорректные настройки 1С, которые приводили к шифрованию данных и удалению виртуальных машин. Самый явный индикатор — рабочий процесс сервера 1С rphost.exe, порождающий cmd.exe: в расследованиях встречались разведка (whoami, systeminfo, quser), выгрузка кустов реестра SAM и SYSTEM, загрузка утилит туннелирования через PowerShell и создание локального администратора для входа по RDP. Журнал регистрации хранится в формате SQLite (.lgd) или наборе файлов .lgf/.lgx/.lgp; сопоставить GUID базы с именем помогает файл 1CV8Clst.lst, где также лежат пароли, зашифрованные AES с известным ключом, — ценная добыча для атакующего. Подозрительными считаются связки событий начала сеанса и аутентификации с чужих хостов, ошибки выполнения при запуске внешних обработок, выгрузка информационной базы через «Конфигуратор», изменение свойств пользователей и попытки поменять настройки журнала. Технологический журнал (logcfg.xml) по умолчанию хранит данные не больше суток; события ADMIN показывают доступ к консоли кластера (пустое поле Administrator= означает, что консоль доступна без аутентификации), события CONN — IP-адрес атакующего. Дополнительные источники — сеансовый кэш snccntx, журналы веб-сервера (запросы к /e1cib/users и успешный POST на /e1cib/login) и рабочие места клиентов 1С, где ищут файлы .epf.",
  "key_findings": [
    "Запуск cmd.exe процессом rphost.exe — главный признак компрометации сервера 1С; типичные команды — разведка, дамп SAM/SYSTEM, загрузка инструментов и создание локального администратора.",
    "Файл 1CV8Clst.lst хранит пароли (например, от СУБД), зашифрованные AES с известными ключом и вектором, и позволяет атакующему двигаться дальше.",
    "Выгрузка информационной базы через «Конфигуратор» во время инцидента почти всегда оказывается действием злоумышленника.",
    "В большинстве расследований технологический журнал 1С отключён или пишет минимум данных; по умолчанию глубина хранения — около суток.",
    "Журналы веб-сервера показывают перебор URL, получение списка пользователей через /e1cib/users и успешный вход через /e1cib/login."
  ],
  "stats": [
    {
      "value": "2",
      "label": "формата журнала регистрации 1С: .lgd и .lgf/.lgx/.lgp"
    },
    {
      "value": "≈1 сутки",
      "label": "глубина хранения технологического журнала по умолчанию"
    },
    {
      "value": "3",
      "label": "семейства вердиктов Kaspersky для 1С-шеллов и агентов"
    }
  ],
  "actors": [],
  "malware": [
    "1CShell"
  ],
  "cves": [],
  "ttps": [
    "T1078",
    "T1059.003",
    "T1059.001",
    "T1003.002",
    "T1136.001",
    "T1105",
    "T1021.001",
    "T1562.002"
  ],
  "recommendations": [
    "Включить и настроить технологический журнал 1С (события ADMIN и CONN) с достаточной глубиной хранения и собирать журнал регистрации в централизованную систему.",
    "Задать учётную запись администратора кластера серверов 1С и закрыть доступ к консоли администрирования без аутентификации.",
    "Ставить на мониторинг запуск командных интерпретаторов процессом rphost.exe и загрузку внешних обработок, ограничив право их запуска.",
    "Не публиковать веб-клиент 1С в интернет без дополнительной защиты и анализировать журналы веб-сервера на обращения к /e1cib/users и /e1cib/login."
  ],
  "why_it_matters": "1С стоит почти в каждой российской компании, и атакующие всё чаще используют её как точку входа и инструмент выполнения команд; без понимания артефактов платформы расследование такого инцидента теряет ключевые улики.",
  "source_note": "Статья Securelist.ru (только на русском) от специалистов по реагированию на инциденты Kaspersky Security Services; практическое руководство по итогам расследований, количественной статистики по инцидентам не приводится.",
  "en": {
    "title": "Where to look for attacker traces when 1C is compromised",
    "tldr": "Kaspersky incident response specialists describe, based on real investigations, how to find attacker traces on 1C servers: suspicious rphost.exe child processes, registration log and technological log events, the session cache, web server logs and malicious external data processors (1C shells).",
    "summary": "The article continues an analysis of attacks via 1C misconfigurations that led to data encryption and deletion of virtual machines. The clearest indicator is the 1C server worker process rphost.exe spawning cmd.exe: investigations showed reconnaissance (whoami, systeminfo, quser), dumping the SAM and SYSTEM registry hives, downloading tunnelling utilities via PowerShell and creating a local administrator for RDP logon. The registration log is stored as SQLite (.lgd) or as a set of .lgf/.lgx/.lgp files; the 1CV8Clst.lst file maps database GUIDs to names and also holds passwords encrypted with AES using a known key, valuable loot for an attacker. Suspicious markers include session start and authentication events from unknown hosts, execution errors when running external data processors, infobase dumps via Designer, changes to user properties and attempts to change log settings. The technological log (logcfg.xml) keeps data for no more than about a day by default; ADMIN events show access to the cluster console (an empty Administrator= field means the console is reachable without authentication) and CONN events reveal the attacker's IP address. Additional sources are the snccntx session cache, web server logs (requests to /e1cib/users and a successful POST to /e1cib/login) and 1C client workstations, where investigators look for .epf files.",
    "key_findings": [
      "rphost.exe launching cmd.exe is the main sign of a compromised 1C server; typical commands are reconnaissance, SAM/SYSTEM dumping, tool downloads and creating a local administrator.",
      "The 1CV8Clst.lst file stores passwords (for example, for the DBMS) encrypted with AES using a known key and IV, letting an attacker move further.",
      "An infobase dump via Designer during an incident is almost always the attacker's doing.",
      "In most investigations the 1C technological log is disabled or records minimal data; default retention is about one day.",
      "Web server logs show URL brute-forcing, retrieval of the user list via /e1cib/users and successful logon via /e1cib/login."
    ],
    "stats": [
      {
        "value": "2",
        "label": "1C registration log formats: .lgd and .lgf/.lgx/.lgp"
      },
      {
        "value": "~1 day",
        "label": "default technological log retention"
      },
      {
        "value": "3",
        "label": "Kaspersky verdict families for 1C shells and agents"
      }
    ],
    "recommendations": [
      "Enable and configure the 1C technological log (ADMIN and CONN events) with sufficient retention and collect the registration log centrally.",
      "Set a 1C server cluster administrator account and close unauthenticated access to the administration console.",
      "Monitor command interpreters launched by rphost.exe and loading of external data processors, restricting the right to run them.",
      "Do not expose the 1C web client to the internet without extra protection, and review web server logs for requests to /e1cib/users and /e1cib/login."
    ],
    "why_it_matters": "1C runs in almost every Russian company, and attackers increasingly use it as an entry point and command execution tool; without knowing the platform's artefacts, investigators lose key evidence.",
    "source_note": "Securelist.ru article (Russian only) by Kaspersky Security Services incident response specialists; a practical guide based on investigations, with no quantitative incident statistics."
  }
});
