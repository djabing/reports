RDB.add({
  "id": "2026-12-arxiv-kv-reuse-security-review",
  "vendor": "arxiv",
  "title": "Fast but Forgetful: Cross-Agent KV Reuse Breaks Decision Fidelity in LLM Security Review",
  "title_ru": "Ускорение инференса ценой находок: повторное использование KV-кеша между агентами меняет 41–86% отчётов LLM-ревью безопасности и «глушит» 22–90% уязвимостей",
  "url": "https://arxiv.org/abs/2612.03697",
  "pdf_url": "https://arxiv.org/pdf/2612.03697",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "pub_status": "peer_reviewed",
  "venue": "NeurIPS 2026, воркшоп Agents in the Wild (AIWILD); препринт arXiv (cs.CR)",
  "authors": "Gurjot Singh (Университет Нового Южного Уэльса, Австралия), Shreyas Mahajan, Ishpuneet Singh, Maninder Singh (Thapar Institute of Engineering & Technology, Индия)",
  "confidence": "medium",
  "tags": [
    "мультиагентные системы",
    "ревью кода",
    "безопасная разработка",
    "инфраструктура ИИ",
    "измерения"
  ],
  "sectors": [
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "В мультиагентных конвейерах, где один агент пишет код, а другой проверяет его безопасность, для ускорения применяют приближённое повторное использование KV-кеша между контекстами. На трёх открытых моделях метод KVCOMM ускоряет первый токен в 2,52 раза, но меняет 40,6–85,7% отчётов о безопасности и убирает 21,7–89,5% находок, которые та же модель выдаёт при обычном инференсе.",
  "summary": "Авторы построили парный конвейер «генератор кода — валидатор безопасности», в котором модель, код, промпт и параметры декодирования фиксированы, а меняется только способ вычисления KV-состояний для переданного кода: приближённое повторное использование (KVCOMM, CacheBlend) против точного плотного инференса на идентичном входе. Валидатор оценивает код по десяти правилам аутентификации и безопасного программирования (по мотивам NIST SP 800-63B) с вердиктами PASS, FAIL или «неприменимо». На 533 парных выполнениях с тремя моделями (Qwen2.5-3B-Instruct, Llama-3.2-3B-Instruct, Qwen2.5-Coder-7B-Instruct) KVCOMM допускает к повторному использованию 65,8% вызовов валидатора и даёт среднее ускорение времени до первого токена в 2,52 раза. При этом 40,6–85,7% отчётов меняются, а 21,7–89,5% находок плотного инференса исчезают; 85,5–93,0% «заглушённых» находок переходят из FAIL не в PASS, а в «неприменимо», то есть модель перестаёт видеть, что правило относится к коду. Для кодовой модели итог — чистая потеря находок, для моделей общего назначения находки подменяются другими. CacheBlend ведёт себя так же при частичном пересчёте, а при полном пересчёте отклонения исчезают. На размеченных функциях PrimeVul оба механизма подавляют обнаружение реальных уязвимостей с внешней разметкой, хотя агрегированные метрики это скрывают.",
  "key_findings": [
    "KVCOMM повторно использует кеш для 65,8% вызовов валидатора и ускоряет первый токен в среднем в 2,52 раза, но меняет 40,6–85,7% отчётов о безопасности.",
    "Приближённый инференс убирает 21,7–89,5% находок, которые та же модель выдаёт при точном инференсе на идентичном входе.",
    "85,5–93,0% исчезнувших находок переходят из FAIL в «неприменимо», а не в PASS: анализ только прямых переходов FAIL→PASS этот дрейф пропускает.",
    "Отклонения воспроизводятся для другого механизма (CacheBlend) при частичном пересчёте и исчезают при полном пересчёте, что указывает именно на приближение KV.",
    "На размеченных уязвимостях PrimeVul подавляются реальные обнаружения, хотя агрегированная полнота может оставаться прежней."
  ],
  "stats": [
    {
      "value": "2,52×",
      "label": "среднее ускорение времени до первого токена (KVCOMM)"
    },
    {
      "value": "40,6–85,7%",
      "label": "отчётов о безопасности меняются при повторном использовании кеша"
    },
    {
      "value": "21,7–89,5%",
      "label": "находок точного инференса исчезают"
    },
    {
      "value": "533",
      "label": "парных выполнения на трёх открытых моделях"
    }
  ],
  "recommendations": [
    "Не включать приближённое повторное использование KV-кеша (KVCOMM, CacheBlend и аналоги) для агентов, принимающих решения по безопасности, без проверки на совпадение решений с точным инференсом.",
    "При оценке оптимизаций инференса в конвейерах ревью кода сравнивать не только агрегированные метрики, но и парные решения по каждому правилу, отдельно отслеживая переходы в «неприменимо».",
    "Если повторное использование необходимо, ограничивать его жёстким порогом и использовать полный пересчёт для кода, который проверяется на уязвимости."
  ],
  "why_it_matters": "Компании внедряют мультиагентное ревью кода и одновременно оптимизируют стоимость инференса. Работа показывает, что серверная оптимизация, невидимая для пользователя, может незаметно отключать находки безопасности, поэтому её нужно проверять как изменение логики контроля.",
  "source_note": "Статья принята на воркшоп NeurIPS 2026 «Agents in the Wild»; препринт arXiv:2612.03697 (v2 от 03.12.2026, v1 — 02.12.2026); выжимка по полному тексту.",
  "limits": "Только три небольшие открытые модели (3–7 млрд параметров), которые сами по себе слабые детекторы уязвимостей, — переносить выводы на сильные модели нельзя. Плотный инференс — эталон воспроизведения, а не истина о наличии уязвимостей. Одна топология из двух агентов и одна политика по аутентификации; на PrimeVul малые знаменатели. Механизм дрейфа в «неприменимо» не установлен, меры защиты кроме порога не проверялись; эффект чувствителен к порядку правил в политике. Воркшопная статья.",
  "en": {
    "tldr": "Multi-agent pipelines where one agent writes code and another reviews its security use approximate cross-context KV-cache reuse to save compute. On three open models, KVCOMM speeds up time to first token 2.52 times but changes 40.6-85.7% of security reports and removes 21.7-89.5% of the findings the same model produces under ordinary inference.",
    "summary": "The authors built a paired 'code generator - security validator' pipeline in which the model, code, prompt and decoding settings are fixed and only the way KV states for the communicated code are computed changes: approximate reuse (KVCOMM, CacheBlend) versus exact dense inference on identical input. The validator checks the code against ten authentication and secure-coding rules (inspired by NIST SP 800-63B) with PASS, FAIL or NOT APPLICABLE verdicts. Across 533 paired executions with three models (Qwen2.5-3B-Instruct, Llama-3.2-3B-Instruct, Qwen2.5-Coder-7B-Instruct), KVCOMM admits 65.8% of validator calls to reuse and gives a mean 2.52x time-to-first-token speedup. Yet 40.6-85.7% of reports change and 21.7-89.5% of dense findings disappear; 85.5-93.0% of silenced findings move from FAIL to NOT APPLICABLE rather than to PASS, meaning the model stops seeing that the rule applies to the code. For the code model the net effect is a loss of findings; for the general-purpose models findings are replaced by different ones. CacheBlend behaves the same under partial recomputation, and deviations disappear under full recomputation. On labelled PrimeVul functions both mechanisms suppress detections of externally labelled vulnerabilities, even though aggregate metrics hide this.",
    "key_findings": [
      "KVCOMM reuses the cache for 65.8% of validator calls and speeds up the first token 2.52 times on average, but changes 40.6-85.7% of security reports.",
      "Approximate inference removes 21.7-89.5% of the findings that the same model produces under exact inference on identical input.",
      "85.5-93.0% of lost findings move from FAIL to NOT APPLICABLE rather than to PASS: looking only at direct FAIL-to-PASS flips misses this drift.",
      "Deviations reproduce with a different mechanism (CacheBlend) under partial recomputation and vanish under full recomputation, pointing to the KV approximation itself.",
      "On labelled PrimeVul vulnerabilities, real detections are suppressed even when aggregate recall stays the same."
    ],
    "stats": [
      {
        "value": "2.52x",
        "label": "mean time-to-first-token speedup (KVCOMM)"
      },
      {
        "value": "40.6-85.7%",
        "label": "of security reports change under cache reuse"
      },
      {
        "value": "21.7-89.5%",
        "label": "of exact-inference findings disappear"
      },
      {
        "value": "533",
        "label": "paired executions on three open models"
      }
    ],
    "recommendations": [
      "Do not enable approximate KV-cache reuse (KVCOMM, CacheBlend and similar) for agents that make security decisions without checking decision agreement with exact inference.",
      "When evaluating inference optimisations in code-review pipelines, compare paired per-rule decisions, not just aggregate metrics, and track transitions to NOT APPLICABLE separately.",
      "If reuse is necessary, restrict it with a strict threshold and use full recomputation for code that is being checked for vulnerabilities."
    ],
    "why_it_matters": "Companies are adopting multi-agent code review while also optimising inference costs. The study shows that a server-side optimisation invisible to users can silently switch off security findings, so it must be validated like a change to control logic.",
    "source_note": "Accepted at the NeurIPS 2026 'Agents in the Wild' workshop; arXiv preprint 2612.03697 (v2 of 3 December 2026, v1 of 2 December 2026); summarised from the full text.",
    "limits": "Only three small open models (3-7B parameters), which are weak vulnerability detectors on their own, so results should not be extrapolated to strong models. Dense inference is a reproduction reference, not ground truth about vulnerabilities. One two-agent topology and one authentication policy; PrimeVul denominators are small. The mechanism behind the drift to NOT APPLICABLE is not established, mitigations beyond thresholding were not tested, and the effect is sensitive to rule order in the policy. Workshop paper."
  }
});
