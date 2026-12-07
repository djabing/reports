RDB.add({
  "id": "2026-10-eset-matchboil-uac0099",
  "vendor": "eset",
  "title": "MATCHBOIL: New tricks, same old evil intentions",
  "title_ru": "ESET: эволюция загрузчика MATCHBOIL группировки UAC-0099, атакующей Украину",
  "url": "https://www.eset.com/blog/en/research/matchboil-new-tricks-same-old-evil-intentions/",
  "pdf_url": "",
  "published": "2026-10-08",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "загрузчики",
    "целевой фишинг",
    "обход песочниц",
    "брокеры доступа"
  ],
  "sectors": [
    "Госсектор",
    "Финансы",
    "СМИ",
    "Транспорт",
    "Промышленность",
    "Энергетика"
  ],
  "regions": [
    "Украина"
  ],
  "actors": [
    "UAC-0099",
    "Sandworm"
  ],
  "malware": [
    "MATCHBOIL",
    "MATCHWOK",
    "LONEPAGE"
  ],
  "cves": [],
  "ttps": [
    "T1566.002",
    "T1204.002",
    "T1547.001",
    "T1053.005",
    "T1622",
    "T1497.001",
    "T1140",
    "T1071.001",
    "T1047"
  ],
  "tldr": "ESET проследила развитие C#-загрузчика MATCHBOIL группировки UAC-0099 с 2024 по апрель 2026 года: обфускация .NET Reactor, проверки песочниц по журналу событий и дате установки ОС, переход на DLL с отдельным загрузчиком. Группа атакует только Украину и, по оценке ESET, может служить брокером первоначального доступа для Sandworm.",
  "summary": "UAC-0099 активна минимум с 2022 года; ESET со средней уверенностью относит её к группам, действующим в интересах России. Цепочка начинается с целевого письма со ссылкой на архив с VBScript, который пользователь должен запустить сам; скрипт загружает MATCHBOIL, а тот после трёх HTTPS-запросов к C&C извлекает из HTML полезную нагрузку — обычно эксклюзивный бэкдор MATCHWOK — и закрепляет её через планировщик задач или ключ Run. Цели — госорганы, финансы и СМИ, а в 2025–2026 годах также транспортные компании, производитель и энергетическая компания. Версии конца 2025 года получили обфускацию Eziriz .NET Reactor, ложный GUI «ежедневника», проверку аптайма по событию 6013 и детект отладчика; в апреле 2026 года MATCHBOIL стал DLL (у CERT-UA — MATCHBOIL.V2) и проверяет, не установлена ли ОС менее чем за 10 дней до запуска. Инфраструктура — VPS BitLaunch за Cloudflare с отдельными сертификатами Let's Encrypt.",
  "key_findings": [
    "UAC-0099 может выступать брокером первоначального доступа для Sandworm, известной разрушительными атаками на Украину.",
    "Все наблюдаемые жертвы MATCHBOIL находятся в Украине; среди новых целей — транспорт (2025), производство (декабрь 2025) и энергетика (июнь 2026).",
    "С конца 2025 года загрузчик защищён .NET Reactor, маскируется под ежедневник и проверяет аптайм по событию Windows 6013 для обхода песочниц.",
    "С апреля 2026 года MATCHBOIL распространяется как DLL с собственным загрузчиком и выходит, если ОС установлена слишком давно.",
    "C&C-серверы размещены на VPS BitLaunch за Cloudflare, сертификаты Let's Encrypt не переиспользуются между доменами."
  ],
  "stats": [
    {
      "value": "2022",
      "label": "год начала активности UAC-0099"
    },
    {
      "value": "6",
      "label": "этапов эволюции MATCHBOIL с 2024 по 2026 год"
    },
    {
      "value": "3",
      "label": "HTTPS-запроса к C&C для получения нагрузки"
    }
  ],
  "recommendations": [
    "Блокировать запуск VBScript из архивов и вложений, загруженных из интернета, и обучать сотрудников не запускать скрипты из писем.",
    "Отслеживать создание задач планировщика и ключей Run от недавно появившихся исполняемых файлов в %LOCALAPPDATA%.",
    "Использовать IoC и правила из репозитория ESET на GitHub для поиска MATCHBOIL и MATCHWOK."
  ],
  "why_it_matters": "Связка шпионской группы-«брокера» с Sandworm означает, что заражение простым загрузчиком может стать первым шагом к разрушительной атаке на энергетику и транспорт.",
  "source_note": "Исследование ESET Research (автор Fernando Tavella), 08.10.2026. Атрибуция в интересах России — средняя уверенность ESET; связь с Sandworm описана как вероятная. Раздела рекомендаций в публикации нет, рекомендации сформулированы по описанным техникам.",
  "en": {
    "tldr": "ESET traced the evolution of UAC-0099's C# downloader MATCHBOIL from 2024 to April 2026: .NET Reactor obfuscation, sandbox checks via the event log and OS install date, and a move to a DLL with a separate loader. The group targets only Ukraine and, in ESET's view, may act as an initial access broker for Sandworm.",
    "summary": "UAC-0099 has been active since at least 2022; ESET assesses with medium confidence that it is aligned with Russian interests. The chain starts with a spearphishing email linking to an archive with a VBScript the user must run; the script downloads MATCHBOIL, which after three HTTPS requests to the C&C extracts a payload from HTML (usually the exclusive MATCHWOK backdoor) and persists it via a scheduled task or Run key. Targets are government, finance and media, and in 2025-2026 also transport companies, a manufacturer and an energy company. Late-2025 versions gained Eziriz .NET Reactor obfuscation, a decoy 'daily planner' GUI, an uptime check via event 6013 and debugger detection; in April 2026 MATCHBOIL became a DLL (MATCHBOIL.V2 per CERT-UA) and exits if the OS was installed 10 or more days before execution. Infrastructure uses BitLaunch VPSs behind Cloudflare with distinct Let's Encrypt certificates.",
    "key_findings": [
      "UAC-0099 may act as an initial access broker for Sandworm, known for destructive attacks on Ukraine.",
      "All observed MATCHBOIL victims are in Ukraine; new targets include transport (2025), manufacturing (December 2025) and energy (June 2026).",
      "Since late 2025 the downloader is protected with .NET Reactor, poses as a planner and checks uptime via Windows event 6013 to evade sandboxes.",
      "Since April 2026 MATCHBOIL ships as a DLL with its own loader and exits if the OS was installed too long ago.",
      "C&C servers run on BitLaunch VPSs behind Cloudflare, and Let's Encrypt certificates are not reused across domains."
    ],
    "stats": [
      {
        "value": "2022",
        "label": "year UAC-0099 activity began"
      },
      {
        "value": "6",
        "label": "MATCHBOIL evolution stages from 2024 to 2026"
      },
      {
        "value": "3",
        "label": "HTTPS requests to the C&C to fetch the payload"
      }
    ],
    "recommendations": [
      "Block execution of VBScript from internet-downloaded archives and attachments and train staff not to run scripts from emails.",
      "Monitor creation of scheduled tasks and Run keys by newly created executables in %LOCALAPPDATA%.",
      "Use the IoCs and rules from ESET's GitHub repository to hunt for MATCHBOIL and MATCHWOK."
    ],
    "why_it_matters": "The link between a 'broker' espionage group and Sandworm means that a simple downloader infection can be the first step toward a destructive attack on energy and transport.",
    "source_note": "ESET Research publication (author Fernando Tavella), 8 October 2026. Russia-aligned attribution is ESET's medium-confidence assessment; the Sandworm link is described as possible. The post has no recommendations section; recommendations are derived from the described techniques."
  }
});
