RDB.add({
  "id": "2026-12-arxiv-falcon-ransomware-lifecycle-detector",
  "vendor": "arxiv",
  "title": "Falcon: A Lifecycle-Aware Cross-Stack Ransomware Detector",
  "title_ru": "Falcon: детектор вымогателей по всему жизненному циклу атаки (сеть, системные вызовы, аппаратные счётчики) — ROC-AUC выше 0,99 и 28 из 50 атак пойманы до шифрования",
  "url": "https://arxiv.org/abs/2612.01011",
  "pdf_url": "https://arxiv.org/pdf/2612.01011",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "ransomware",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Prateek Sahu, Alexander Cathis, Andreas Gerstlauer, Mohit Tiwari (Техасский университет в Остине, США), Jessica Tseng (IBM)",
  "confidence": "medium",
  "tags": [
    "вымогатели",
    "детектирование",
    "поведенческий анализ",
    "эксфильтрация",
    "защита конечных точек"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "REvil",
    "RansomHub",
    "LockBit 3.0"
  ],
  "cves": [],
  "ttps": [
    "T1486",
    "T1046",
    "T1083",
    "T1560.001",
    "T1567.002"
  ],
  "tldr": "Поведенческие детекторы вымогателей, смотрящие только на шифрование и массовые файловые операции, дают ложные срабатывания на легитимных нагрузках с шифрованием. Falcon распознаёт стадии атаки (разведка, сжатие, выгрузка, шифрование) по сетевым данным, системным вызовам и аппаратным счётчикам и проверяет их последовательность скрытой марковской моделью: ROC-AUC выше 0,99, точность 96% при FPR 0,08 и 28 из 50 атак обнаружены до начала шифрования.",
  "summary": "Авторы обучают и проверяют детектор на трассах эмулятора OpenRansom: сетевые данные (tshark), системные вызовы (trace-cmd) и аппаратные счётчики производительности (perf, шаг 100 мс). Ложные срабатывания оцениваются на медиасервере PhotoPrism, нагрузках Filebench, браузере Chromium с криптографией и задачах SPEC CPU 2017. Показано, что ни один источник сигналов не покрывает все стадии атаки: у каждого локального классификатора свои «слепые» действия, и они слабо пересекаются. Детектор на системных вызовах, хорошо работающий на прежнем наборе ADFA, не отличает вымогателя от легитимной нагрузки, если в ней тоже есть шифрование (ROC-AUC 0,458), тогда как Falcon в той же постановке достигает 1,0. Falcon использует ансамбль локальных многоклассовых классификаторов по уровням стека и глобальную скрытую марковскую модель со штрафами за плотность и порядок стадий. На эмуляциях профилей REvil, RansomHub и LockBit 3.0 (по описаниям MITRE ATT&CK, с выгрузкой через Rclone на SFTP или в S3) ROC-AUC составляет 0,977–1,0. Атаки с «засыпанием» для обхода временных порогов обнаруживаются с ROC-AUC выше 0,99; при пропуске одной стадии (разведки или сжатия) — 0,95–0,96, но если атакующий ограничивается одной выгрузкой и шифрованием или только шифрованием, ROC-AUC падает до 0,746 и 0,645. При пороге угрозы 0,7 — точность 96%, TPR 1,0, FPR 0,08, среднее время обнаружения 13,8 с.",
  "key_findings": [
    "Ни сетевые данные, ни системные вызовы, ни аппаратные счётчики по отдельности не покрывают весь жизненный цикл вымогателя; их «слепые» стадии слабо пересекаются, поэтому многоуровневый мониторинг надёжнее.",
    "Детектор на системных вызовах, обученный на стадии шифрования, не отличает вымогателя от легитимной нагрузки с шифрованием (ROC-AUC 0,458); учёт всего жизненного цикла даёт 1,0.",
    "На эмуляциях профилей REvil, RansomHub и LockBit 3.0 ROC-AUC — 0,977, 0,983 и 1,0; LockBit 3.0 заметнее из-за стадии сжатия перед выгрузкой.",
    "При пороге 0,7: точность 96%, FPR 0,08, среднее время обнаружения 13,8 с; 28 из 50 атак обнаружены до начала шифрования.",
    "Сжатие и выгрузка данных перед шифрованием (в том числе через Rclone в облако) — полезный ранний сигнал, позволяющий реагировать до потери данных."
  ],
  "stats": [
    {
      "value": ">0,99",
      "label": "ROC-AUC на полном цикле и атаках с «засыпанием»"
    },
    {
      "value": "96% / 0,08",
      "label": "точность и доля ложных срабатываний при пороге 0,7"
    },
    {
      "value": "13,8 с",
      "label": "среднее время обнаружения"
    },
    {
      "value": "28 из 50",
      "label": "атак обнаружены до начала шифрования"
    }
  ],
  "recommendations": [
    "Строить детектирование вымогателей на последовательности стадий (разведка, архивирование, выгрузка, шифрование), а не на одном признаке шифрования или массовых файловых операций.",
    "Коррелировать сетевые, системные и, где возможно, аппаратные сигналы; отдельно отслеживать архивирование и выгрузку через Rclone и облачные хранилища как ранние индикаторы.",
    "Подбирать порог срабатывания с учётом компромисса между ранним обнаружением и ложными тревогами и проверять детекторы на легитимных нагрузках с интенсивным шифрованием."
  ],
  "why_it_matters": "Вымогатели с двойным вымогательством остаются главной угрозой для организаций, а поведенческие детекторы часто «шумят» на серверах с шифрованием и большими объёмами данных. Работа показывает, что учёт всей цепочки атаки снижает ложные срабатывания и даёт шанс обнаружить атаку до шифрования.",
  "source_note": "Препринт arXiv:2612.01011 (v1 от 01.12.2026), 10 страниц; выжимка по полному тексту. Данные — трассы открытого эмулятора OpenRansom тех же авторов.",
  "limits": "Оценка на синтетических трассах: признаки стадий атаки и легитимных приложений сэмплируются и склеиваются, реальные образцы вымогателей не запускались (профили семейств лишены функций проникновения и горизонтального перемещения). Мониторинг на уровне отдельных PID: атакующий может распределить стадии по нескольким процессам. Не покрываются первоначальный доступ и закрепление; атаки только из шифрования распознаются плохо (ROC-AUC 0,645). FPR 0,08 в реальной среде может дать много тревог. Датасет и эмулятор созданы теми же авторами. Препринт не рецензирован.",
  "en": {
    "tldr": "Behavioural ransomware detectors that look only at encryption and mass file operations raise false positives on legitimate encryption-heavy workloads. Falcon recognises attack stages (reconnaissance, compression, data transfer, encryption) from network data, system calls and hardware counters and checks their sequence with a hidden Markov model: ROC-AUC above 0.99, 96% accuracy at a 0.08 false-positive rate, and 28 of 50 attacks detected before encryption began.",
    "summary": "The authors train and test the detector on traces from the OpenRansom emulator: network data (tshark), system calls (trace-cmd) and hardware performance counters (perf, 100 ms samples). False positives are measured on the PhotoPrism media server, Filebench storage workloads, Chromium browsing and cryptographic workloads, and SPEC CPU 2017. No single signal source covers all attack stages: each local classifier has its own blind actions, and these barely overlap. A system-call detector that performs well on the earlier ADFA dataset cannot separate ransomware from benign workloads that also encrypt (ROC-AUC 0.458), whereas Falcon reaches 1.0 in the same setting. Falcon uses an ensemble of per-layer multi-class local classifiers and a global hidden Markov model with density and stage-order penalties. On emulated REvil, RansomHub and LockBit 3.0 profiles (based on MITRE ATT&CK descriptions, with exfiltration via Rclone to SFTP or S3), ROC-AUC is 0.977-1.0. Stalling attacks that evade temporal thresholds are detected with ROC-AUC above 0.99; skipping one stage (reconnaissance or compression) gives 0.95-0.96, but if the attacker only exfiltrates and encrypts, or only encrypts, ROC-AUC drops to 0.746 and 0.645. At a threat-score threshold of 0.7, accuracy is 96%, TPR 1.0, FPR 0.08, and mean time to detection 13.8 s.",
    "key_findings": [
      "Neither network data, system calls nor hardware counters alone cover the full ransomware lifecycle; their blind stages barely overlap, so cross-stack monitoring is more robust.",
      "A system-call detector trained on the encryption stage cannot separate ransomware from benign encryption workloads (ROC-AUC 0.458); modelling the whole lifecycle yields 1.0.",
      "On emulated REvil, RansomHub and LockBit 3.0 profiles, ROC-AUC is 0.977, 0.983 and 1.0; LockBit 3.0 is easier to spot because of its pre-exfiltration compression stage.",
      "At a 0.7 threshold: 96% accuracy, 0.08 FPR, 13.8 s mean time to detection; 28 of 50 attacks were detected before encryption began.",
      "Compression and exfiltration before encryption (including via Rclone to cloud storage) are useful early signals that allow a response before data is lost."
    ],
    "stats": [
      {
        "value": ">0.99",
        "label": "ROC-AUC on full lifecycles and stalling attacks"
      },
      {
        "value": "96% / 0.08",
        "label": "accuracy and false-positive rate at a 0.7 threshold"
      },
      {
        "value": "13.8 s",
        "label": "mean time to detection"
      },
      {
        "value": "28 of 50",
        "label": "attacks detected before encryption began"
      }
    ],
    "recommendations": [
      "Build ransomware detection on the sequence of stages (reconnaissance, archiving, exfiltration, encryption) rather than on a single encryption or mass-file-operation signal.",
      "Correlate network, system and, where possible, hardware signals; track archiving and exfiltration via Rclone and cloud storage as early indicators.",
      "Tune alert thresholds for the trade-off between early detection and false alarms, and test detectors against legitimate encryption-heavy workloads."
    ],
    "why_it_matters": "Double-extortion ransomware remains the top threat for organisations, and behavioural detectors are often noisy on servers that encrypt and move large volumes of data. The study shows that modelling the full attack chain cuts false positives and gives a chance to catch the attack before encryption.",
    "source_note": "arXiv preprint 2612.01011 (v1 of 1 December 2026), 10 pages; summarised from the full text. Data are traces from the open OpenRansom emulator by the same authors.",
    "limits": "Evaluation on synthetic traces: feature vectors of attack stages and benign applications are sampled and concatenated, and no real ransomware samples were run (family profiles are stripped of infiltration and lateral movement). Monitoring is per PID, so an attacker could spread stages across processes. Initial access and persistence are not covered; encryption-only attacks are poorly detected (ROC-AUC 0.645). An FPR of 0.08 could mean many alerts in a real environment. The dataset and emulator come from the same authors. The preprint is not peer reviewed."
  }
});
