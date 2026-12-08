RDB.add({
  "id": "2026-12-huntress-artex-intrusions",
  "vendor": "huntress",
  "title": "ARTEX Intrusions: Noisy Signs Defenders Can Spot",
  "title_ru": "Huntress: признаки вторжений с ИИ-фреймворком ARTEX, которые может заметить защита",
  "url": "https://www.huntress.com/blog/detecting-artex-intrusions",
  "pdf_url": null,
  "published": "2026-12-07",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "агентные атаки",
    "наступательный ИИ",
    "детектирование",
    "веб-шеллы",
    "PowerShell"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "ARTEX"
  ],
  "cves": [],
  "ttps": [
    "T1190",
    "T1059.001",
    "T1059.003",
    "T1027",
    "T1505.003",
    "T1552.005",
    "T1070"
  ],
  "tldr": "SOC Huntress с 15 ноября 2026 года связывает с агентным фреймворком ARTEX как минимум четыре инцидента. Главный признак — огромный объём и темп команд: в одном случае агент выполнил более 270 команд меньше чем за час, из них 82 — за 10 минут.",
  "summary": "ARTEX — открытый фреймворк для пентеста на базе LLM, опубликованный на GitHub в июле; разработчик удалил репозиторий в октябре после сообщений о злоупотреблениях, но к ноябрю насчитывалось не менее 1600 публично доступных консолей ARTEX. Huntress описывает вторжения через Tomcat (26 ноября: загрузка полезной нагрузки, разведка, запрос учётных данных роли экземпляра AWS, скиммер на страницах оплаты с закреплением, доступ к секретам, вмешательство в конвейер сборки, правка журналов) и через SQL Server (27 ноября: sqlservr.exe порождал cmd.exe от NT AUTHORITY\\SYSTEM для разведки и поиска учётных данных). Агент «шумный»: много повторяющихся тестовых команд (вывод OKQUOTED/OKENC), закодированный PowerShell от процессов SQL Server, неудачные задания агента SQL с именами вида zz201_136494, усечённые команды, маркеры ===, утёкшие разделители LLM (==EC2==, ==WEBCONFIG==), идентификаторы подцелей фреймворка (i34211) в именах файлов и учётных записей, китайские символы в командах. Индикаторы: файлы artx_* в C:\\Windows\\Temp, скрипты artx*.ps1 в C:\\Users\\Public, /tmp/zz*.jsp.",
  "key_findings": [
    "Не менее четырёх инцидентов с признаками ARTEX с 15 ноября 2026 года; к ноябрю в интернете было не менее 1600 открытых консолей фреймворка.",
    "Определяющий признак — объём и скорость: более 270 команд менее чем за час, 82 из них за одно 10-минутное окно.",
    "Агент неэффективен и шумен: повторяющиеся тестовые команды, бессмысленный закодированный PowerShell, сбойные задания SQL Server Agent.",
    "Артефакты LLM просачиваются в среду жертвы: идентификаторы подцелей (i + цифры), разделители ==EC2==, префиксы artx_ и zz.",
    "Техники те же, что у людей-операторов (эксплуатация веб-серверов и СУБД, кража облачных учётных данных, правка журналов), поэтому базовые меры защиты остаются ключевыми."
  ],
  "stats": [
    {
      "value": "4+",
      "label": "инцидента с признаками ARTEX с 15 ноября"
    },
    {
      "value": "270+",
      "label": "команд агента менее чем за час"
    },
    {
      "value": "82",
      "label": "команды за одно 10-минутное окно"
    },
    {
      "value": "1600+",
      "label": "открытых консолей ARTEX в интернете (ноябрь)"
    }
  ],
  "recommendations": [
    "Искать артефакты ARTEX: имена с префиксами artx и zz, идентификаторы подцелей, повторяющиеся echo-команды, закодированный PowerShell от SQL Server и веб-серверов, утёкшие разделители.",
    "Собирать журналы в отдельно контролируемый SIEM с защитой от изменения и отслеживать всплески активности и отключение средств защиты.",
    "Сократить внешнюю поверхность атаки, закрыть уязвимости публичных сервисов, включить MFA и сегментировать сеть."
  ],
  "why_it_matters": "Практическое руководство по выявлению агентных атак: высокий темп команд и артефакты LLM — это одновременно угроза и надёжный сигнал для детектирования.",
  "source_note": "Блог Huntress (Mark O'Halloran, Lindsey O'Donnell-Welch), 07.12.2026. Сведения о жертвах в госорганах США — пересказ прессы, а не данные Huntress; в портал не включены.",
  "en": {
    "tldr": "The Huntress SOC has linked at least four incidents since 15 November 2026 to the ARTEX agentic framework. The defining sign is the sheer volume and pace of commands: in one case the agent ran more than 270 commands in under an hour, 82 of them within 10 minutes.",
    "summary": "ARTEX is an open-source LLM-driven pentesting framework published on GitHub in July; its developer removed the repository in October after reports of abuse, but by November at least 1,600 public ARTEX consoles were counted. Huntress describes intrusions via Tomcat (26 November: payload downloads, discovery, a request for AWS instance role credentials, a checkout-page skimmer with persistence, secrets access, build pipeline tampering, log alteration) and via SQL Server (27 November: sqlservr.exe spawning cmd.exe as NT AUTHORITY\\SYSTEM for discovery and credential searches). The agent is noisy: many repetitive test commands (OKQUOTED/OKENC output), encoded PowerShell from SQL Server processes, failed SQL Agent jobs named like zz201_136494, truncated commands, === markers, leaked LLM delimiters (==EC2==, ==WEBCONFIG==), framework sub-goal intent IDs (i34211) in file and account names, and Chinese characters in commands. Indicators: artx_* files in C:\\Windows\\Temp, artx*.ps1 scripts in C:\\Users\\Public, /tmp/zz*.jsp.",
    "key_findings": [
      "At least four incidents with ARTEX hallmarks since 15 November 2026; by November at least 1,600 framework consoles were exposed online.",
      "The defining sign is volume and speed: more than 270 commands in under an hour, 82 of them in a single 10-minute window.",
      "The agent is inefficient and noisy: repetitive test commands, nonsensical encoded PowerShell, failed SQL Server Agent jobs.",
      "LLM artefacts leak into victim environments: intent IDs (i plus digits), ==EC2== delimiters, artx_ and zz prefixes.",
      "Techniques match those of human operators (web server and DBMS exploitation, cloud credential theft, log tampering), so security basics remain key."
    ],
    "stats": [
      {
        "value": "4+",
        "label": "incidents with ARTEX hallmarks since 15 November"
      },
      {
        "value": "270+",
        "label": "agent commands in under an hour"
      },
      {
        "value": "82",
        "label": "commands in a single 10-minute window"
      },
      {
        "value": "1,600+",
        "label": "exposed ARTEX consoles online (November)"
      }
    ],
    "recommendations": [
      "Hunt for ARTEX artefacts: artx and zz naming, intent IDs, repetitive echo commands, encoded PowerShell from SQL Server and web servers, leaked delimiters.",
      "Centralise logs in a separately monitored, tamper-protected SIEM and watch for activity spikes and disabled security tools.",
      "Reduce the external attack surface, patch public-facing services, enforce MFA and segment networks."
    ],
    "why_it_matters": "A practical guide to spotting agentic attacks: the high command tempo and LLM artefacts are both the threat and a reliable detection signal.",
    "source_note": "Huntress blog (Mark O'Halloran, Lindsey O'Donnell-Welch), 7 December 2026. Claims about US government victims are press reports, not Huntress findings, and are not included here."
  }
});
