RDB.add({
  "id": "2026-12-arxiv-pidsbench-provenance-ids-evaluation",
  "vendor": "arxiv",
  "title": "PIDSBench: Towards Solid Ground for Evaluating Provenance-based Intrusion Detection",
  "title_ru": "Детекторы APT по графам происхождения оцениваются на устаревших данных: в DARPA E3 атаки отделяются простой таблицей событий, а на реалистичном фоне разработчика результат лидера падает с 0,999 до 0,02–0,10",
  "url": "https://arxiv.org/abs/2612.12181",
  "pdf_url": "https://arxiv.org/pdf/2612.12181",
  "published": "2026-12-07",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Lingzhi Wang (University of South Carolina, США)",
  "confidence": "medium",
  "tags": [
    "детектирование",
    "обнаружение вторжений",
    "графы происхождения",
    "APT",
    "бенчмарки",
    "наборы данных",
    "оценка защит"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1036.005",
    "T1053.005",
    "T1071.001",
    "T1105",
    "T1003.002",
    "T1547.001",
    "T1074.001",
    "T1560",
    "T1052.001"
  ],
  "tldr": "Системы обнаружения вторжений по графам происхождения (PIDS) почти всегда проверяют на наборах DARPA Engagement 3 семилетней давности, и автор показывает, что там атаки отделяются простой таблицей частот единичных событий, а смена разметки меняет показатель обнаружения до 63 п.п. Новый фреймворк PIDSBench генерирует разнообразный фон с помощью ИИ-агента, имитирующего пользователя, и на фоне «разработчика» ведущий детектор Orthrus падает с 0,999 до 0,021–0,097 на тех же атаках.",
  "summary": "Работа разбирает, почему оценки PIDS — детекторов APT по журналам системных событий в виде графа происхождения — вводят в заблуждение. Во всех 10 случайно выбранных статьях 2025 г. и позже использовались наборы данных старше семи лет. Разметка непрозрачна: в разных работах число атакующих узлов на одних и тех же данных отличается более чем на два порядка. Автор вводит многоуровневую разметку (L0–L3: от ядра атаки до затронутых, но неопределённых сущностей) и две метрики: TW-EDP учитывает, насколько рано обнаружена атака, TTPDP — сколько техник ATT&CK покрыто. Смена разметки на DARPA E3 меняет метрику точности обнаружения атак ADP до 63 п.п., а выбор метрики меняет порядок детекторов. В DARPA E3 есть «короткий путь»: ни одного запуска файла из /tmp в обучающих данных и 14 таких запусков в тесте, все атакующие; таблица частот категорий единичных событий даёт ADP 0,758 на CADETS и 0,727 на THEIA — выше всех четырёх детекторов. Атаки там сжаты во времени: 24 из них длятся в среднем 45 минут, 75% короче часа, а между ключевыми шагами атаки на THEIA в 79% интервалов нет посторонней активности. PIDSBench запускает на виртуальной машине Windows ИИ-агента (Claude Sonnet 5 с инструментом управления компьютером), который весь день изображает офисного сотрудника или разработчика, и встраивает цепочки атак из эмулятора Aurora: загрузка и запуск импланта с дампом SAM и закреплением, а также инсайдерский сбор файлов с архивацией и выносом на съёмный носитель, в открытом и маскирующемся вариантах. В шести из восьми новых сценариев таблица событий даёт ADP не выше 0,21, а доля тестовых событий с ранее невиданными файлами — 54–66% против 1–25% в E3. Результаты сильно зависят от фона: Orthrus обнаруживает атаки с загрузкой импланта на фоне офиса с ADP 0,999, а на фоне разработчика — лишь 0,097 и 0,021; маскировка под инструменты разработчика увеличивает число ложных срабатываний до первого верного (у Velox — с 574 до 8 970).",
  "key_findings": [
    "На DARPA E3 простая таблица частот единичных событий отделяет атаки лучше всех протестированных PIDS (ADP 0,758 и 0,727 на CADETS и THEIA): фон там узкий и однообразный, например, запуск файлов из /tmp встречается только у атакующих.",
    "Замена непрозрачной разметки на многоуровневую меняет ADP до 63 п.п., а новые метрики раннего обнаружения (TW-EDP) и покрытия техник (TTPDP) меняют порядок детекторов.",
    "Атаки в E3 короткие и плотные: в среднем 45 минут, 75% короче часа, ключевые шаги почти не перемежаются обычной активностью — это может объяснять, почему детектор с короткой памятью обгоняет детектор с длинной.",
    "На реалистичном фоне разработчика, сгенерированном ИИ-агентом, Orthrus обнаруживает те же атаки с ADP 0,021–0,097 вместо 0,999 на фоне офиса; вывод о том, какой детектор лучше, зависит от сценария.",
    "Маскировка импланта под утилиту разработчика, загрузка curl по HTTPS и закрепление через планировщик задач мало меняют кривые, но сильно увеличивают число ложных срабатываний до первого верного."
  ],
  "stats": [
    {
      "value": "до 63 п.п.",
      "label": "изменение ADP на DARPA E3 при смене разметки"
    },
    {
      "value": "0,758",
      "label": "ADP простой таблицы событий на CADETS — выше всех PIDS"
    },
    {
      "value": "0,999 → 0,021",
      "label": "ADP Orthrus на скрытной атаке: фон офиса против фона разработчика"
    },
    {
      "value": "54–66%",
      "label": "тестовых событий с новыми файлами в PIDSBench против 1–25% в E3"
    }
  ],
  "recommendations": [
    "Не переносить высокие результаты PIDS из статей на DARPA E3 в ожидания от продукта: проверять детектор на собственном фоне (рабочие станции разработчиков, офис) и с атаками, маскирующимися под легитимные действия.",
    "Оценивать детекторы не только по факту обнаружения, но и по раннему выявлению (сколько шагов атаки прошло) и покрытию техник ATT&CK, а также по числу ложных срабатываний до первого верного.",
    "В SOC учитывать, что на рабочих станциях разработчиков сигналы загрузки и запуска утилит, PowerShell и планировщика задач тонут в фоне; для них нужны отдельные правила и базовые профили.",
    "Отслеживать запись в нетипичные общие каталоги (например, C:\\Users\\Public) и массовое копирование с архивацией — в эксперименте это был сильный сигнал инсайдерского сбора данных."
  ],
  "why_it_matters": "Детектирование по графам происхождения — одно из основных направлений исследований по обнаружению APT, а его результаты переносятся в EDR/XDR; работа показывает, что опубликованные цифры могут быть артефактом устаревших данных, и даёт воспроизводимый способ проверять детекторы на реалистичном фоне.",
  "source_note": "Препринт arXiv:2612.12181 (v1 от 07.12.2026); выжимка по полному тексту HTML-версии. Код PIDSBench и набор данных опубликованы на GitHub (LexusWang/PIDSBench).",
  "limits": "Один автор. Новый набор невелик: два фоновых сценария на Windows и пять цепочек атак (восемь комбинаций), сгенерированных одним эмулятором; цепочки «растянуты» лишь на минуты, поэтому вопрос о долгой памяти детекторов не решён. Оценены два детектора на новых данных и четыре на DARPA E3, сами детекторы нестабильны между запусками. Разметка DARPA E3 частично основана на экспертном суждении. В двух сценариях сохранился сильный одиночный сигнал (каталог C:\\Users\\Public). Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Provenance-based intrusion detection systems (PIDS) are almost always tested on seven-year-old DARPA Engagement 3 datasets, and the author shows that attacks there are separable by a simple single-event frequency table, while switching the annotation changes the detection score by up to 63 points. The new PIDSBench framework generates diverse background activity with an AI agent simulating a user, and against a 'developer' background the leading detector Orthrus drops from 0.999 to 0.021-0.097 on the same attacks.",
    "summary": "The paper examines why evaluations of PIDS, APT detectors working on system event logs as a provenance graph, are misleading. All 10 randomly sampled papers from 2025 onwards used datasets older than seven years. Annotation is opaque: across papers the number of attack nodes on the same data differs by more than two orders of magnitude. The author introduces layered annotation (L0-L3, from the attack core to touched but undetermined entities) and two metrics: TW-EDP rewards early detection and TTPDP measures ATT&CK technique coverage. Switching annotation on DARPA E3 changes attack detection precision (ADP) by up to 63 points, and the choice of metric changes detector rankings. DARPA E3 contains a shortcut: no file executions from /tmp in training and 14 in test, all of them attack events; a frequency table of single-event categories reaches ADP 0.758 on CADETS and 0.727 on THEIA, higher than all four detectors. Attacks there are compressed in time: 24 of them last 45 minutes on average, 75% under an hour, and on THEIA 79% of intervals between key attack steps contain no other activity. PIDSBench runs an AI agent (Claude Sonnet 5 with the computer-use tool) on a Windows virtual machine that acts as an office worker or a developer for a full day, and embeds attack chains from the Aurora emulator: download and execution of an implant with SAM dumping and persistence, and insider file collection with archiving and exfiltration to removable media, in overt and masquerading variants. In six of eight new scenarios the event table reaches ADP no higher than 0.21, and the share of test events involving previously unseen files is 54-66% versus 1-25% in E3. Results depend heavily on the background: Orthrus detects implant-download attacks against the office background with ADP 0.999 but against the developer background only 0.097 and 0.021; masquerading as developer tools raises the number of false positives before the first true one (for Velox from 574 to 8,970).",
    "key_findings": [
      "On DARPA E3 a simple single-event frequency table separates attacks better than every tested PIDS (ADP 0.758 and 0.727 on CADETS and THEIA): the background there is narrow and repetitive, e.g. file execution from /tmp occurs only in attacks.",
      "Replacing opaque annotation with layered annotation changes ADP by up to 63 points, and the new metrics for early detection (TW-EDP) and technique coverage (TTPDP) change detector rankings.",
      "E3 attacks are short and dense: 45 minutes on average, 75% under an hour, with key steps rarely interleaved with normal activity, which may explain why a short-memory detector beats a long-memory one.",
      "Against a realistic developer background generated by an AI agent, Orthrus detects the same attacks with ADP 0.021-0.097 instead of 0.999 against an office background; which detector looks better depends on the scenario.",
      "Masquerading the implant as a developer utility, downloading it with curl over HTTPS and persisting via a scheduled task barely change the curves but sharply increase false positives before the first true detection."
    ],
    "stats": [
      {
        "value": "up to 63 pp",
        "label": "change in ADP on DARPA E3 when switching annotation"
      },
      {
        "value": "0.758",
        "label": "ADP of a simple event table on CADETS, higher than every PIDS"
      },
      {
        "value": "0.999 -> 0.021",
        "label": "Orthrus ADP on the stealthy attack: office vs developer background"
      },
      {
        "value": "54-66%",
        "label": "test events with unseen files in PIDSBench vs 1-25% in E3"
      }
    ],
    "recommendations": [
      "Do not carry high PIDS results from DARPA E3 papers over into product expectations: test a detector on your own background (developer workstations, office) and with attacks that masquerade as legitimate activity.",
      "Evaluate detectors not only on whether they detect, but on early detection (how many attack steps have passed) and ATT&CK technique coverage, plus false positives before the first true detection.",
      "In the SOC, expect download-and-run of utilities, PowerShell and scheduled-task signals on developer workstations to drown in background noise; they need separate rules and baselines.",
      "Monitor writes to atypical shared directories (e.g. C:\\Users\\Public) and bulk copying with archiving; in the experiment this was a strong signal of insider data collection."
    ],
    "why_it_matters": "Provenance-graph detection is a major research direction for APT detection and feeds into EDR/XDR; the paper shows that published numbers may be artefacts of outdated data and provides a reproducible way to test detectors against a realistic background.",
    "source_note": "arXiv preprint 2612.12181 (v1 of 7 December 2026); summarised from the full HTML text. PIDSBench code and the dataset are published on GitHub (LexusWang/PIDSBench).",
    "limits": "Single author. The new dataset is small: two Windows background scenarios and five attack chains (eight combinations) produced by one emulator; chains are spread over only minutes, so the question of long detector memory remains open. Two detectors were evaluated on the new data and four on DARPA E3, and the detectors themselves are unstable across runs. DARPA E3 annotation partly relies on expert judgement. Two scenarios retain a strong single-event signal (the C:\\Users\\Public directory). The preprint has not been peer reviewed."
  }
});
