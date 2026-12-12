RDB.add({
  "id": "2026-12-kaspersky-ml-lateral-movement",
  "vendor": "kaspersky-securelist",
  "title": "ML algorithm for detecting lateral movement",
  "title_ru": "ML-алгоритм для обнаружения бокового перемещения: опыт SOC Kaspersky MDR на 60 млн входов в день",
  "url": "https://securelist.com/ml-algorithm-for-detecting-lateral-movement/122219/",
  "pdf_url": "",
  "published": "2026-12-11",
  "date_precision": "day",
  "added": "2026-12-12",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "боковое перемещение",
    "машинное обучение",
    "SOC",
    "MDR",
    "обнаружение",
    "ИИ в защите",
    "учётные данные"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1021.001",
    "T1021.002",
    "T1021.006",
    "T1047",
    "T1078",
    "T1003.001",
    "T1059.001"
  ],
  "tldr": "Команды SOC и Data Science «Лаборатории Касперского» описали, как строили статистический детектор бокового перемещения для сервиса MDR: при 60 млн успешных входов в день от более чем 2 млн учётных записей правила корреляции не масштабируются. Итоговая схема — сравнение числа новых хостов на учётную запись с её историей и предразбор алертов LLM.",
  "summary": "Боковое перемещение (TA0008) трудно ловить: злоумышленник использует действующие учётные записи и штатные RDP, SMB, WinRM и WMI. Исходные данные — события Windows 4624/4625 с типами входа 3 и 10; позже команда отказалась от неудачных входов и имени пользователя в пользу SID и добавила события Kerberos 4768/4769. Наивный поиск «новизны» дал около 187 тыс. аномалий за восемь дней (104 тыс. после исключения контроллеров домена и учёток с короткой историей); пороговое правило «три и более новых IP или хоста в день» — меньше сотни. Isolation Forest с признаками неудачных входов давал избыточные срабатывания на работу администраторов и неверно настроенные сервисные учётки. Рабочий вариант — суточные ряды новых хостов по каждой учётной записи с оценкой z-score или сглаженным отношением relscore = (X+1)/(X̄+1), исключением выбросов по IQR, недельными накопительными счётчиками для медленных атак и хранением истории в Redis. В эксперименте доля подтверждённых срабатываний выросла с 0,9% (аномалии по IP: 8 из 829) и 2,8% (по именам хостов: 31 из 1099) до 4,8% (42 из 878) после доработок. Каждый алерт сопровождается сводкой LLM, построенной по событиям через собственный парсер event2text, и оценкой подозрительности от 1 до 5 для приоритизации. Среди примеров — учётная запись, зашедшая на 278 новых хостов при трёх исторических, с запуском закодированного PowerShell и дампом памяти lsass.exe.",
  "key_findings": [
    "Масштаб телеметрии MDR — около 60 млн успешных входов в день от более чем 2 млн учётных записей, поэтому индивидуальные правила под каждую инфраструктуру неприменимы.",
    "Алерты по новым IP-адресам дают слишком много ложных срабатываний в средах с VPN, DHCP, jump-хостами и прокси — от них отказались в пользу новых хостов.",
    "Доля подтверждённых инцидентов среди алертов выросла с 0,9–2,8% до 4,8% после перехода на SID, исключения выбросов и недельных счётчиков.",
    "LLM-предразбор каждого алерта и оценка подозрительности 1–5 помогают аналитикам переупорядочить очередь при жёстких SLA.",
    "Пример реальной атаки: 278 новых хостов против трёх в истории, удалённый запуск PowerShell в Base64 и дамп памяти lsass.exe."
  ],
  "stats": [
    {
      "value": "60 млн",
      "label": "успешных входов в день в телеметрии MDR"
    },
    {
      "value": "187 тыс.",
      "label": "аномалий за 8 дней при наивном поиске новизны"
    },
    {
      "value": "4,8%",
      "label": "доля подтверждённых алертов после доработок (42 из 878)"
    },
    {
      "value": "278",
      "label": "новых хостов у одной скомпрометированной учётной записи"
    }
  ],
  "recommendations": [
    "Идентифицировать учётные записи по SID, а не по имени, и строить базовую линию по истории за несколько месяцев.",
    "Не алертить на новые IP-адреса в средах с динамической адресацией; использовать новые хосты и обогащение контекстом (страна, имя исходного хоста).",
    "Исключать выбросы из базовой линии и добавлять накопительные недельные счётчики, чтобы ловить медленное перемещение.",
    "Сопровождать статистические алерты автоматической сводкой событий для аналитика и приоритизировать по контексту, а не по объёму срабатываний."
  ],
  "why_it_matters": "Боковое перемещение с легитимными учётными данными — ключевой этап большинства целевых атак и шифровальщиков; практический опыт крупного MDR показывает, какие статистические признаки работают в масштабе, а какие тонут в ложных срабатываниях.",
  "source_note": "Статья Securelist от 11.12.2026 (авторы — Дмитрий Аникин и Денис Кулик, SOC и Data Science «Лаборатории Касперского»); выжимка по полному тексту. Полноту обнаружения (recall) статья не приводит.",
  "en": {
    "tldr": "Kaspersky's SOC and Data Science teams describe how they built a statistical lateral movement detector for the MDR service: with 60 million successful logons a day from more than 2 million accounts, correlation rules do not scale. The final design compares each account's count of new hosts against its history and adds LLM pre-investigation of alerts.",
    "summary": "Lateral movement (TA0008) is hard to catch because attackers use valid accounts and standard RDP, SMB, WinRM and WMI. The input was Windows events 4624/4625 with logon types 3 and 10; later the team dropped failed logons and user names in favour of SIDs and added Kerberos events 4768/4769. Naive novelty detection produced about 187,000 anomalies over eight days (104,000 after excluding domain controllers and short-history accounts); a threshold rule of three or more new IPs or hosts per day produced fewer than a hundred. Isolation Forest with failed-logon features over-detected admin work and misconfigured service accounts. The working design uses per-account daily series of new hosts scored with a z-score or a smoothed ratio relscore = (X+1)/(X̄+1), IQR-based outlier exclusion, weekly cumulative counters for slow attacks, and Redis for history. In the experiment the share of confirmed alerts rose from 0.9% (IP anomalies: 8 of 829) and 2.8% (host name anomalies: 31 of 1,099) to 4.8% (42 of 878) after the fixes. Each alert gets an LLM summary built from events via the in-house event2text parser and a 1-5 suspicion score for prioritisation. One example is an account that logged on to 278 new hosts versus three historical ones, with encoded PowerShell execution and an lsass.exe memory dump.",
    "key_findings": [
      "MDR telemetry runs at about 60 million successful logons a day from more than 2 million accounts, so per-infrastructure tailored rules are impractical.",
      "Alerts on new IP addresses produce too many false positives in environments with VPN, DHCP, jump hosts and proxies, so they were dropped in favour of new hosts.",
      "The share of confirmed incidents among alerts rose from 0.9-2.8% to 4.8% after switching to SIDs, excluding outliers and adding weekly counters.",
      "LLM pre-investigation of each alert and a 1-5 suspicion score help analysts re-rank the queue under tight SLAs.",
      "A real attack example: 278 new hosts versus three in history, remote Base64 PowerShell execution and an lsass.exe memory dump."
    ],
    "stats": [
      {
        "value": "60M",
        "label": "successful logons per day in MDR telemetry"
      },
      {
        "value": "187K",
        "label": "anomalies in 8 days with naive novelty detection"
      },
      {
        "value": "4.8%",
        "label": "confirmed alert share after fixes (42 of 878)"
      },
      {
        "value": "278",
        "label": "new hosts for one compromised account"
      }
    ],
    "recommendations": [
      "Identify accounts by SID rather than name and build baselines from several months of history.",
      "Do not alert on new IP addresses in dynamic-addressing environments; use new hosts and context enrichment (country, source host name).",
      "Exclude outliers from the baseline and add weekly cumulative counters to catch slow lateral movement.",
      "Attach an automatic event summary to statistical alerts and prioritise by context rather than alert volume."
    ],
    "why_it_matters": "Lateral movement with valid credentials is a key stage of most targeted and ransomware attacks; hands-on experience from a large MDR service shows which statistical signals work at scale and which drown in false positives.",
    "source_note": "Securelist article of 11 December 2026 (authors Dmitry Anikin and Denis Kulik, Kaspersky SOC and Data Science); summary based on the full text. The article does not report detection recall."
  }
});
