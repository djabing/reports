RDB.add({
  "id": "2026-12-arxiv-terraform-iac-tflow",
  "vendor": "arxiv",
  "title": "Playing with Fire: A Systematic Study of Infrastructure-as-Code Security and its Ecosystem",
  "title_ru": "Terraform как поверхность атаки: в 47 репозиториях Amazon, Google и Microsoft найдены 144 уязвимых потока данных, а встроенные защиты есть лишь в 4,55% файлов экосистемы",
  "url": "https://arxiv.org/abs/2612.29095",
  "pdf_url": "https://arxiv.org/pdf/2612.29095",
  "published": "2026-12-17",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "pub_status": "peer_reviewed",
  "venue": "USENIX Security 2027 (принята к публикации); препринт arXiv (cs.CR)",
  "authors": "Mojtaba Moazen, Musard Balliu (KTH Royal Institute of Technology, Швеция); David Spielmann, Luca Di Grazia, Matteo Biagiola, Guido Salvaneschi (University of St. Gallen, Швейцария); при участии Università della Svizzera italiana",
  "confidence": "high",
  "tags": [
    "Terraform",
    "инфраструктура как код",
    "цепочка поставок ПО",
    "статический анализ",
    "облако",
    "CI/CD",
    "измерения"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Облачные сервисы"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1195.001",
    "T1059.004",
    "T1552.001"
  ],
  "tldr": "Первый систематический анализ безопасности Terraform: авторы выделили пять классов угроз — от цепочки поставок модулей и провайдеров до компрометации state-файла — и подтвердили их PoC-эксплойтами. Их статический анализатор TFlow нашёл 144 подтверждённых уязвимых потока в 47 из 75 репозиториев Amazon, Google и Microsoft (точность 88,9%); все 11 отправленных отчётов подтверждены сопровождающими. В 1,5 млн файлов Terraform хотя бы одна встроенная защита встречается лишь в 4,55%.",
  "summary": "Исследователи KTH и Университета Санкт-Галлена построили модель исполнения Terraform с шестью границами доверия и вывели пять классов угроз: компрометация цепочки поставок (модули и провайдеры), подмена входных данных и плоскости управления, атаки на этапе выполнения (provisioner local-exec/remote-exec, внешние источники данных), компрометация артефактов (план, выходные значения, логи) и нарушение конфиденциальности или целостности state-файла и бэкенда. Типичный пример — реальная командная инъекция в репозитории AWS: переменная ветки подставлялась без проверки в команду git clone в local-exec, и контроль над одной переменной (через флаг CLI или переменную CI/CD-конвейера) давал выполнение произвольных команд с правами раннера, включая доступ к облачным учётным данным; уязвимость раскрыта через HackerOne и исправлена. Для потоковых угроз авторы создали межмодульный анализатор TFlow (проверен на 106 эталонных тестах). На 75 репозиториях Amazon, Google и Microsoft он выдал 162 кандидата в 49 репозиториях, ручная проверка подтвердила 144 уязвимых потока в 47 (точность 88,9%). По результатам TFlow и дополнительного анализа отправлено 11 отчётов, охватывающих 14 репозиториев; все подтверждены, большинство исправлено. Прогон по набору TerraDS (394 004 программы, 1 516 588 файлов из 82 749 публичных репозиториев) дал 553,5 тыс. потенциальных путей, в том числе 34,5 тыс. путей к прямому выполнению команд (26,2 тыс. к local_exec и 8,4 тыс. к remote_exec) в 4,4 тыс. репозиториев. Из 12 встроенных механизмов защиты хотя бы один встречается лишь в 69 061 файле (4,55%): фиксация версии провайдера — в 0,84% файлов, валидация входных переменных — в 0,35%, блоки check — в 0,03%, эфемерные значения вне state — в 0,01%.",
  "key_findings": [
    "Пять классов угроз Terraform: цепочка поставок модулей и провайдеров, входные данные и плоскость управления, выполнение (provisioner, внешние данные), артефакты (план, выходы, логи) и state/бэкенд; каждый подтверждён PoC.",
    "TFlow нашёл 144 подтверждённых уязвимых потока в 47 из 75 репозиториев Amazon, Google и Microsoft при точности 88,9%; все 11 отправленных отчётов подтверждены сопровождающими.",
    "В реальном репозитории AWS непроверенная переменная попадала в команду local-exec, что давало выполнение кода на CI-раннере с доступом к облачным секретам; уязвимость исправлена после отчёта через HackerOne.",
    "В 82,7 тыс. публичных репозиториев найдено 553,5 тыс. потенциальных путей от источников к опасным приёмникам, из них 34,5 тыс. ведут к local_exec/remote_exec.",
    "Встроенные защиты Terraform используются редко: хотя бы одна есть в 4,55% файлов, фиксация версии провайдера — в 0,84%, валидация входных данных — в 0,35%."
  ],
  "stats": [
    {
      "value": "144 / 47",
      "label": "подтверждённых уязвимых потоков / репозиториев Amazon, Google, Microsoft"
    },
    {
      "value": "88,9%",
      "label": "точность анализатора TFlow"
    },
    {
      "value": "34,5 тыс.",
      "label": "путей к выполнению команд в 82,7 тыс. публичных репозиториев"
    },
    {
      "value": "4,55%",
      "label": "файлов Terraform с хотя бы одной встроенной защитой"
    }
  ],
  "recommendations": [
    "Фиксировать точные версии провайдеров и модулей и проверять их контрольные суммы; по возможности использовать локальные или внутренние зеркала модулей.",
    "Не подставлять переменные и внешние данные в local-exec/remote-exec без валидации; задавать типы и блоки validation для всех входных переменных, особенно получаемых из CI/CD.",
    "Помечать секреты как sensitive/ephemeral, хранить state в шифрованном бэкенде с минимальными правами чтения и записи, ограничивать доступ к планам и логам запусков.",
    "Добавить в конвейер проверку потоков данных между модулями (source-to-sink), а не только поиск типовых ошибок конфигурации сканерами."
  ],
  "why_it_matters": "Terraform исполняется в CI/CD с облачными учётными данными, поэтому одна непроверенная переменная или модуль даёт атакующему контроль над инфраструктурой; работа впервые измеряет масштаб проблемы и показывает, что даже репозитории крупнейших облачных провайдеров уязвимы.",
  "source_note": "Препринт arXiv:2612.29095 (v1 от 17.12.2026), 20 страниц; принят на USENIX Security 2027. Выжимка по полному тексту PDF; артефакты опубликованы на Zenodo.",
  "limits": "Классы угроз выведены вручную и могут быть неполными. TFlow статически переоценивает потоки данных: 553,5 тыс. путей в TerraDS — кандидаты, а не подтверждённые уязвимости; ручная проверка подтверждает поток, но не эксплуатируемость, которая зависит от контекста развёртывания. Доля 4,55% считается от всех файлов, включая те, где защита неприменима, и отражает наличие синтаксиса, а не эффективность. Выборка ограничена публичными репозиториями; часть отчётов ещё не раскрыта публично.",
  "en": {
    "tldr": "The first systematic security analysis of Terraform: the authors define five threat classes, from module and provider supply chain to state-file compromise, and validate them with PoC exploits. Their static analyser TFlow found 144 confirmed vulnerable flows in 47 of 75 Amazon, Google and Microsoft repositories (88.9% precision); all 11 submitted reports were confirmed by maintainers. Across 1.5 million Terraform files, only 4.55% contain at least one native defence.",
    "summary": "Researchers from KTH and the University of St. Gallen model Terraform's execution with six trust boundaries and derive five threat classes: supply-chain compromise (modules and providers), input and control-plane compromise, runtime execution attacks (local-exec/remote-exec provisioners, external data sources), core-artifact compromise (plan, outputs, logs) and state/backend confidentiality or integrity violations. A motivating example is a real command injection in an AWS repository: a branch variable was interpolated unsanitised into a git clone command in local-exec, so control over one variable (via a CLI flag or a CI/CD pipeline variable) gave arbitrary command execution with the runner's privileges, including access to cloud credentials; it was disclosed via HackerOne and patched. For flow-dependent threats the authors built TFlow, an inter-module analyser validated on 106 ground-truth tests. On 75 Amazon, Google and Microsoft repositories it reported 162 candidate paths in 49 repositories; manual validation confirmed 144 vulnerable flows in 47 (88.9% precision). TFlow and complementary analysis produced 11 upstream reports covering 14 repositories, all confirmed and most fixed. Running on the TerraDS dataset (394,004 programs, 1,516,588 files from 82,749 public repositories) yielded 553.5k candidate paths, including 34.5k paths to direct command execution (26.2k to local_exec and 8.4k to remote_exec) in 4.4k repositories. Of 12 native defence mechanisms, at least one appears in only 69,061 files (4.55%): exact provider pinning in 0.84% of files, input validation in 0.35%, check blocks in 0.03%, ephemeral state boundaries in 0.01%.",
    "key_findings": [
      "Five Terraform threat classes: module and provider supply chain, inputs and control plane, runtime execution (provisioners, external data), artifacts (plan, outputs, logs) and state/backend; each validated with a PoC.",
      "TFlow found 144 confirmed vulnerable flows in 47 of 75 Amazon, Google and Microsoft repositories at 88.9% precision; all 11 submitted reports were confirmed by maintainers.",
      "In a real AWS repository an unsanitised variable reached a local-exec command, enabling code execution on the CI runner with access to cloud secrets; it was fixed after a HackerOne report.",
      "Across 82.7k public repositories there are 553.5k candidate source-to-sink paths, of which 34.5k reach local_exec/remote_exec.",
      "Native Terraform defences are rare: at least one appears in 4.55% of files, exact provider pinning in 0.84%, input validation in 0.35%."
    ],
    "stats": [
      {
        "value": "144 / 47",
        "label": "confirmed vulnerable flows / Amazon, Google, Microsoft repositories"
      },
      {
        "value": "88.9%",
        "label": "TFlow precision"
      },
      {
        "value": "34.5k",
        "label": "paths to command execution in 82.7k public repositories"
      },
      {
        "value": "4.55%",
        "label": "Terraform files with at least one native defence"
      }
    ],
    "recommendations": [
      "Pin exact provider and module versions and verify their checksums; use local or internal module mirrors where possible.",
      "Never interpolate variables or external data into local-exec/remote-exec without validation; declare types and validation blocks for all input variables, especially those coming from CI/CD.",
      "Mark secrets as sensitive/ephemeral, keep state in an encrypted backend with least-privilege read and write access, and restrict access to plans and run logs.",
      "Add inter-module source-to-sink data-flow checks to the pipeline rather than relying only on misconfiguration scanners."
    ],
    "why_it_matters": "Terraform runs in CI/CD with cloud credentials, so a single unvalidated variable or module can hand an attacker control of the infrastructure; the paper is the first to measure the scale of the problem and shows that even repositories of the largest cloud providers are affected.",
    "source_note": "arXiv preprint 2612.29095 (v1 of 17 December 2026), 20 pages; accepted at USENIX Security 2027. Summarised from the full PDF; artifacts are published on Zenodo.",
    "limits": "Threat classes are derived manually and may be incomplete. TFlow statically over-approximates data flow: the 553.5k TerraDS paths are candidates, not confirmed vulnerabilities; manual validation confirms a flow, not exploitability, which depends on deployment context. The 4.55% figure uses all files as the denominator, including those where a defence does not apply, and reflects syntax presence rather than effectiveness. The sample covers public repositories only; some reports are not yet publicly disclosed."
  }
});
