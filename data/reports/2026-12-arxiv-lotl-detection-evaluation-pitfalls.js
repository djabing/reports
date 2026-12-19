RDB.add({
  "id": "2026-12-arxiv-lotl-detection-evaluation-pitfalls",
  "vendor": "arxiv",
  "title": "Beyond Pooled AUC: Diagnosing Label Circularity, Background Dilution, and Low-FPR Calibration Collapse in LOTL Telemetry",
  "title_ru": "Почему детекторы атак living-off-the-land выглядят лучше, чем есть: 60% «вредоносных» меток в публичном наборе оказались безобидными, а 1404 правила SigmaHQ почти не видят аномальных цепочек процессов",
  "url": "https://arxiv.org/abs/2612.22030",
  "pdf_url": "https://arxiv.org/pdf/2612.22030",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Vignesh Kondeti, Niruban R, Krishna Gupta (независимые исследователи, Индия)",
  "confidence": "medium",
  "tags": [
    "LOTL",
    "детектирование",
    "SOC",
    "телеметрия",
    "Sigma",
    "машинное обучение",
    "наборы данных"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "Cobalt Strike"
  ],
  "cves": [],
  "ttps": [
    "T1218",
    "T1003.001",
    "T1197",
    "T1059.001"
  ],
  "tldr": "Аудит оценки детекторов атак living-off-the-land на 82 243 событиях Sysmon/Security из публичных наборов OTRF и Splunk Attack Data и на эталоне DARPA OpTC. Слепая проверка двумя аналитиками показала, что 60% «вредоносных» меток, полученных эвристикой, на деле безобидны, а 13,9% «чистых» — вредоносны. При разбиении по хостам метрики ML-детектора резко падают, а 1404 правила SigmaHQ дают мало ложных срабатываний, но ловят лишь 2% аномальных цепочек процессов.",
  "summary": "Авторы проверяют, насколько корректны типичные оценки детекторов LOTL — злоупотреблений штатными утилитами вроде powershell.exe и bitsadmin.exe. Набор Windows: 213 пар «подозрительное событие — лексически похожее безобидное» и 81 817 фоновых событий. Повторное применение эвристики, которой размечали данные, воспроизводит все 213 положительных меток и ни одной отрицательной, то есть метрики измеряют согласие с правилом, а не вредоносность. Два аналитика вслепую разметили 100 событий: из 40 единогласно оценённых «положительных» 24 (60%) оказались безобидными. В основном это VBoxService.exe и svchost.exe с доступом к lsass.exe только на чтение (маски 0x1000/0x1400). Из 36 «отрицательных» 5 (13,9%) — вредоносные, включая маяк Cobalt Strike и WINWORD.EXE с полным доступом 0x1fffff. При случайном разбиении TF-IDF с логистической регрессией показывает ROC-AUC 0,998. Если обучать и тестировать на разных хостах, AUC падает до 0,769, а без метаданных JSON — до 0,675; эффект сохраняется при выравнивании размеров выборок, то есть дело в утечке признаков хоста. Низкая общая доля ложных срабатываний (0,644% при бюджете 1%) скрывает, что детектор помечает 50,5% «похожих» безобидных событий. В конфигурации без метаданных порог, откалиброванный на валидации, выше всех тестовых оценок, и полнота падает до 0% при AUC 0,675. Все 1404 правила SigmaHQ, скомпилированные через pySigma, срабатывают лишь на 0,036% негативных событий и не помечают ни одного из 8 безобидных тестовых событий, подтверждённых аналитиками. Однако они ловят 100% случаев «административных двойников» и 72,7% обфускации, но лишь 13,3% подозрительного доступа к памяти процессов и 2,0% аномальных цепочек «родитель — потомок». Авторы приводят практический чек-лист оценки.",
  "key_findings": [
    "Метки, полученные эвристикой, цикличны: правило воспроизводит все 213 положительных меток; при слепой проверке 60% «вредоносных» событий оказались безобидными, а 13,9% «чистых» — вредоносными.",
    "Доступ к lsass.exe только на чтение (0x1000/0x1400) системными службами часто ошибочно размечается как кража учётных данных.",
    "Случайное разбиение завышает качество: ROC-AUC 0,998 против 0,769 при разбиении по хостам и 0,675 без метаданных.",
    "Общая доля ложных срабатываний 0,644% скрывает 50,5% ошибок на похожих безобидных событиях; калибровка порога под низкий FPR на новых хостах обнуляет полноту.",
    "1404 правила SigmaHQ дают 0,036% ложных срабатываний и сильны против обфускации (72,7%), но ловят лишь 2,0% аномальных цепочек процессов и 13,3% подозрительного доступа к памяти."
  ],
  "stats": [
    {
      "value": "60%",
      "label": "«вредоносных» эвристических меток оказались безобидными"
    },
    {
      "value": "0,998 → 0,769",
      "label": "ROC-AUC при случайном разбиении и разбиении по хостам"
    },
    {
      "value": "50,5%",
      "label": "похожих безобидных событий помечено при общем FPR 0,644%"
    },
    {
      "value": "2,0%",
      "label": "аномальных цепочек процессов, найденных правилами SigmaHQ"
    }
  ],
  "recommendations": [
    "Не оценивать детекторы только на эвристически размеченных данных: проверять стратифицированную выборку вслепую минимум двумя аналитиками и отделять доступ к lsass только на чтение от чтения учётных данных.",
    "Разбивать данные по хостам и выравнивать размеры выборок, добавлять проверку без метаданных, чтобы отделить сигнал полезной нагрузки от артефактов сбора.",
    "Отдельно отчитываться о срабатываниях на похожих безобидных событиях и на фоне; сравнивать ML-детекторы с правилами SigmaHQ до заявлений о превосходстве.",
    "Дополнять правила по командной строке детектированием по родословной процессов и маскам доступа, где правила SigmaHQ наиболее слабы."
  ],
  "why_it_matters": "SOC закупают и настраивают детекторы LOTL по метрикам на публичных наборах; работа показывает, что эти метрики систематически завышены, и даёт конкретные проверки, позволяющие увидеть реальное качество при низком уровне ложных срабатываний.",
  "source_note": "Препринт arXiv:2612.22030 (v1 от 14.12.2026), 6 страниц; выжимка по полному тексту HTML-версии. Скрипты аудита и разметка опубликованы на GitHub.",
  "limits": "Небольшая работа независимых авторов; слепую разметку выполняли два соавтора, внешней экспертизы и полной разметки 426 событий нет. В наборе Windows формат источника (OTRF или Splunk) совпадает с группой хостов, валидация перекошена в сторону одного класса. На событиях Security 4688 часть полей Sysmon для правил SigmaHQ отсутствует, что может занижать их полноту. Отрицательные примеры OpTC взяты из одного вечернего окна. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "An audit of how living-off-the-land detectors are evaluated, on 82,243 Sysmon/Security events from the public OTRF and Splunk Attack Data sets and a DARPA OpTC benchmark. A blinded review by two analysts found that 60% of heuristic 'malicious' labels were actually benign and 13.9% of 'clean' ones were malicious. With host-disjoint splits, ML detector metrics drop sharply, while 1,404 SigmaHQ rules produce few false positives but catch only 2% of anomalous process lineages.",
    "summary": "The authors examine how sound typical LOTL detector evaluations are, LOTL being abuse of native utilities such as powershell.exe and bitsadmin.exe. The Windows set has 213 pairs of a suspicious event and a lexically similar benign one plus 81,817 background events. Re-applying the labelling heuristic reproduces all 213 positives and no negatives, so metrics measure agreement with the rule, not maliciousness. Two analysts blindly labelled 100 events: of 40 unanimously judged 'positives', 24 (60%) were benign, mostly VBoxService.exe and svchost.exe with query-only access to lsass.exe (masks 0x1000/0x1400). Of 36 'negatives', 5 (13.9%) were malicious, including a Cobalt Strike beacon and WINWORD.EXE with full 0x1fffff access. With a random split, TF-IDF with logistic regression reaches ROC-AUC 0.998. Training and testing on different hosts drops AUC to 0.769, and to 0.675 without JSON metadata; the effect persists when sample sizes are matched, so the cause is host-feature leakage. A low overall false-positive rate (0.644% at a 1% budget) hides that the detector flags 50.5% of benign lookalike events. Without metadata, the validation-calibrated threshold exceeds every test score and recall falls to 0% despite an AUC of 0.675. All 1,404 SigmaHQ rules compiled via pySigma fire on only 0.036% of negatives and flag none of the 8 analyst-confirmed benign test events. They catch 100% of 'benign admin twin' cases and 72.7% of obfuscation, but only 13.3% of suspicious process-memory access and 2.0% of anomalous parent-child lineages. The authors provide a practical evaluation checklist.",
    "key_findings": [
      "Heuristic labels are circular: the rule reproduces all 213 positives; in blinded review 60% of 'malicious' events were benign and 13.9% of 'clean' ones malicious.",
      "Query-only access to lsass.exe (0x1000/0x1400) by system services is often mislabelled as credential theft.",
      "Random splits inflate quality: ROC-AUC 0.998 versus 0.769 with host-disjoint splits and 0.675 without metadata.",
      "An overall false-positive rate of 0.644% hides 50.5% errors on benign lookalikes; calibrating thresholds for low FPR on new hosts drives recall to zero.",
      "1,404 SigmaHQ rules have a 0.036% false-positive rate and are strong on obfuscation (72.7%), but catch only 2.0% of anomalous process lineages and 13.3% of suspicious memory access."
    ],
    "stats": [
      {
        "value": "60%",
        "label": "heuristic 'malicious' labels that were actually benign"
      },
      {
        "value": "0.998 to 0.769",
        "label": "ROC-AUC with random vs host-disjoint splits"
      },
      {
        "value": "50.5%",
        "label": "benign lookalikes flagged at an overall FPR of 0.644%"
      },
      {
        "value": "2.0%",
        "label": "anomalous process lineages caught by SigmaHQ rules"
      }
    ],
    "recommendations": [
      "Do not evaluate detectors only on heuristically labelled data: blind-review a stratified sample with at least two analysts and separate query-only lsass access from credential-reading access.",
      "Split data by host and match sample sizes, and add a metadata-stripped ablation to separate payload signal from capture artefacts.",
      "Report flag rates on benign lookalikes and on background separately, and benchmark ML detectors against SigmaHQ rules before claiming superiority.",
      "Complement command-line rules with detection based on process lineage and access masks, where SigmaHQ rules are weakest."
    ],
    "why_it_matters": "SOCs buy and tune LOTL detectors based on metrics from public datasets; the paper shows these metrics are systematically inflated and gives concrete checks to see real quality at low false-positive rates.",
    "source_note": "arXiv preprint 2612.22030 (v1 of 14 December 2026), 6 pages; summarised from the full HTML text. Audit scripts and labels are published on GitHub.",
    "limits": "A small paper by independent authors; the blinded labelling was done by two co-authors, with no external expert review or full labelling of all 426 events. In the Windows set, source format (OTRF or Splunk) co-varies with host group and validation is skewed toward one class. On Security 4688 events some Sysmon fields used by SigmaHQ rules are missing, which may understate their recall. OpTC negatives come from a single evening window. The preprint has not been peer reviewed."
  }
});
