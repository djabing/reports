RDB.add({
  "id": "2026-12-arxiv-quicksign-nids-rules",
  "vendor": "arxiv",
  "title": "QuickSign: Translating Network Intrusion Detection Models into Signature Rules",
  "title_ru": "QuickSign: решения нейросетевых систем обнаружения вторжений переводятся в правила Suricata — точность и полнота около 95%, выше ручного набора Emerging Threats, а число уникальных алертов в тысячи раз меньше",
  "url": "https://arxiv.org/abs/2612.02701",
  "pdf_url": "https://arxiv.org/pdf/2612.02701",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Xin Fan Guo (Imperial College London, University College London), Giovanni Apruzzese (Reykjavik University), Lorenzo Cavallaro (University College London), Sergio Maffeis (Imperial College London), Fabio Pierazzi (University College London)",
  "confidence": "medium",
  "tags": [
    "IDS",
    "Suricata",
    "сигнатуры",
    "машинное обучение",
    "SOC",
    "детектирование",
    "ботнеты"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "Mirai"
  ],
  "cves": [],
  "ttps": [
    "T1498",
    "T1110",
    "T1071"
  ],
  "tldr": "Нейросетевые системы обнаружения вторжений выдают лишь «атака/не атака», что неудобно аналитикам SOC. QuickSign дистиллирует такую модель в «студента», который по трафику генерирует правила для Suricata, повторяющие решения исходной модели. На четырёх известных детекторах и четырёх наборах данных правила дали в среднем 95,1% точности и 94,8% полноты — выше автоматических генераторов Syrius и Firma и ручных правил Emerging Threats (83,1% и 85,5%), а после группировки по SID аналитику остаётся не более 1,1% ложных срабатываний исходной модели.",
  "summary": "Авторы (Imperial College London, UCL, Reykjavik University) решают практическую проблему внедрения нейросетевых IDS: их вывод — бинарная метка или аномальный балл, который нельзя разобрать и встроить в привычный процесс триажа. QuickSign берёт обученную модель-«учителя» и через дистилляцию знаний обучает «студента», который для каждого pcap-трейса выдаёт сигнатурные правила, совместимые с Suricata (реализован как плагин), на уровне потоков (частота пакетов, флаги, размеры окна и т. п.). Оценка на четырёх известных NNIDS (Kitsune, KnowML, Trident, Lucid) и четырёх эталонных наборах данных (CIC-IDS2017, CICIoT2023, IoT-23, DataSense-IIoT-25), пять категорий атак: при точном учителе точность и полнота правил остаются в пределах 1% от учителя в 11 из 12 пар категорий (объёмные атаки, ботнеты, C2); при шумном учителе правила повышают точность — для Lucid на атаках класса Non-Throughput (NT) с 40,94% до 99,48% при потере 6% полноты. Число алертов после группировки по SID сокращается в 38–8700 раз (например, у Lucid 1,38 млн алертов против 487 уникальных); доля ложных срабатываний учителя снижается на 73,6–92% по сырым алертам и на 98,9–99,7% после триажа. В среднем по категориям QuickSign даёт 94,8% полноты и 95,1% точности против 52,5% и 56,4% у Syrius и 16,5% и 32,9% у Firma, а также опережает ручной набор Emerging Threats по точности во всех категориях. Абляция подтверждает, что вклад даёт именно дистилляция: без неё точность падает до 77,19% (9,76% на подборе паролей). Разбор трафика Mirai из IoT-23 показывает, как по сработавшим правилам восстанавливается ход атаки — загрузка ВПО, команды и типы флуда.",
  "key_findings": [
    "Правила QuickSign в среднем достигают 95,1% точности и 94,8% полноты против 83,1% и 85,5% у ручных правил Emerging Threats на тех же атаках.",
    "Автоматические генераторы правил по содержимому пакетов проигрывают: Syrius — 56,4% точности и 52,5% полноты, Firma — 32,9% и 16,5%.",
    "После группировки по SID число уникальных алертов в 38–8700 раз меньше, чем у исходной нейросети, а её ложные срабатывания сокращаются на 98,9–99,7%.",
    "Качество правил ограничено качеством учителя: на подборе паролей с Trident обе метрики падают из-за незнакомых долгоживущих потоков.",
    "Правила читаемы и позволяют восстановить этапы атаки — на примере ботнета Mirai (загрузка, команды, SYN/XMAS/UDP-флуд)."
  ],
  "stats": [
    {
      "value": "95,1% / 94,8%",
      "label": "средняя точность и полнота правил QuickSign"
    },
    {
      "value": "83,1% / 85,5%",
      "label": "точность и полнота ручных правил Emerging Threats"
    },
    {
      "value": "1,38 млн → 487",
      "label": "алерты Lucid против уникальных алертов QuickSign"
    },
    {
      "value": "98,9–99,7%",
      "label": "сокращение ложных срабатываний после триажа"
    }
  ],
  "recommendations": [
    "Командам, экспериментирующим с ML-детекторами сетевых атак, рассматривать перевод их решений в сигнатуры существующего IDS вместо отдельного «чёрного ящика» с бинарными алертами.",
    "Перед внедрением сгенерированных правил проверять качество модели-учителя на собственном трафике: слабый учитель передаёт ошибки правилам.",
    "Вводить сгенерированные правила в основной набор постепенно, с контролем ложных срабатываний на чистом трафике и периодическим обновлением при дрейфе."
  ],
  "why_it_matters": "Работа предлагает способ сделать исследовательские ML-детекторы применимыми в реальном SOC — через привычные аналитикам сигнатуры Suricata с объяснимыми срабатываниями и резко меньшим числом алертов.",
  "source_note": "Препринт arXiv:2612.02701 (v1 от 01.12.2026); выжимка по полному тексту HTML-версии. Прототип (плагин Suricata) и дополнительные результаты опубликованы в репозитории авторов.",
  "limits": "Оценка выполнена на эталонных наборах данных, а правила генерируются и проверяются по каждому трейсу отдельно; работа единого постоянно обновляемого набора правил в реальной сети не проверена. Качество ограничено моделью-учителем и пределами дистилляции. Сравнение с Emerging Threats — только на выбранном подмножестве атак. Устойчивость к адаптивному противнику не исследовалась. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Neural network intrusion detectors output only 'attack / no attack', which is awkward for SOC analysts. QuickSign distils such a model into a student that generates Suricata rules from traffic reproducing the original model's decisions. Across four well-known detectors and four datasets, the rules averaged 95.1% precision and 94.8% recall, beating the Syrius and Firma automatic generators and hand-written Emerging Threats rules (83.1% and 85.5%), and after grouping by SID analysts are left with at most 1.1% of the teacher's false positives.",
    "summary": "The authors (Imperial College London, UCL, Reykjavik University) tackle a practical obstacle to deploying neural IDS: their output is a binary label or anomaly score that cannot be inspected or fitted into the usual triage process. QuickSign takes a trained teacher model and, via knowledge distillation, trains a student that emits Suricata-compatible signature rules for each pcap trace (implemented as a Suricata plugin), using flow-level predicates such as packet rate, flags and window size. Evaluated on four established NNIDS (Kitsune, KnowML, Trident, Lucid) and four benchmark datasets (CIC-IDS2017, CICIoT2023, IoT-23, DataSense-IIoT-25), five attack categories: with an accurate teacher, rule precision and recall stay within 1% of the teacher in 11 of 12 category pairs (volumetric, botnet, C2); with a noisy teacher the rules raise precision, for Lucid on non-throughput attacks from 40.94% to 99.48% at a 6% recall loss. After grouping by SID, alerts fall 38 to 8,700 times (e.g. Lucid's 1.38 million alerts versus 487 unique ones); the teacher's false positives drop by 73.6% to 92% on raw alerts and by 98.9% to 99.7% after triage. Averaged over categories QuickSign reaches 94.8% recall and 95.1% precision versus 52.5% and 56.4% for Syrius and 16.5% and 32.9% for Firma, and beats the hand-written Emerging Threats ruleset on precision in every category. An ablation confirms that distillation is what helps: without it precision drops to 77.19% (9.76% on brute force). A walkthrough of Mirai traffic from IoT-23 shows how the triggered rules reconstruct the attack, including malware download, commands and flood types.",
    "key_findings": [
      "QuickSign rules average 95.1% precision and 94.8% recall versus 83.1% and 85.5% for hand-written Emerging Threats rules on the same attacks.",
      "Payload-based automatic rule generators fall behind: Syrius reaches 56.4% precision and 52.5% recall, Firma 32.9% and 16.5%.",
      "After grouping by SID there are 38 to 8,700 times fewer unique alerts than the neural model raises, and its false positives drop by 98.9% to 99.7%.",
      "Rule quality is bounded by the teacher: on brute force with Trident both metrics drop because of unfamiliar long-lived flows.",
      "Rules are readable and let analysts reconstruct attack stages, as shown for the Mirai botnet (download, commands, SYN/XMAS/UDP floods)."
    ],
    "stats": [
      {
        "value": "95.1% / 94.8%",
        "label": "average precision and recall of QuickSign rules"
      },
      {
        "value": "83.1% / 85.5%",
        "label": "precision and recall of hand-written Emerging Threats rules"
      },
      {
        "value": "1.38M → 487",
        "label": "Lucid alerts versus unique QuickSign alerts"
      },
      {
        "value": "98.9–99.7%",
        "label": "reduction in false positives after triage"
      }
    ],
    "recommendations": [
      "Teams experimenting with ML network detectors should consider translating their decisions into signatures for the existing IDS instead of running a separate black box with binary alerts.",
      "Before deploying generated rules, validate the teacher model on your own traffic: a weak teacher passes its errors to the rules.",
      "Add generated rules to the main ruleset gradually, monitoring false positives on clean traffic and refreshing them periodically under drift."
    ],
    "why_it_matters": "The paper offers a way to make research ML detectors usable in a real SOC, through Suricata signatures analysts already know, with explainable alerts and far fewer of them.",
    "source_note": "arXiv preprint 2612.02701 (v1 of 1 December 2026); summarised from the full HTML text. The prototype (a Suricata plugin) and additional results are in the authors' repository.",
    "limits": "Evaluation uses benchmark datasets, and rules are generated and tested per trace; a single continuously updated ruleset on a live network was not tested. Quality is bounded by the teacher model and the limits of distillation. The comparison with Emerging Threats covers only the selected subset of attacks. Robustness to an adaptive adversary was not studied. The preprint has not been peer reviewed."
  }
});
