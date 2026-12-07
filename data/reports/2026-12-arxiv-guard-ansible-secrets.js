RDB.add({
  "id": "2026-12-arxiv-guard-ansible-secrets",
  "vendor": "arxiv",
  "title": "Guard: Robust Detection of Hardcoded Secrets in Ansible Playbooks",
  "title_ru": "Поиск захардкоженных секретов в Ansible: лёгкий классификатор по именам ключей ловит столько же секретов, сколько Claude, и не ломается, когда словарь регулярных выражений исчерпан",
  "url": "https://arxiv.org/abs/2612.03789",
  "pdf_url": "https://arxiv.org/pdf/2612.03789",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "other",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Matteo Grella, Willem Jonker, Andrea Continella, Luca Mariot (University of Twente, Нидерланды)",
  "confidence": "medium",
  "tags": [
    "Infrastructure as Code",
    "Ansible",
    "утечка секретов",
    "статический анализ",
    "безопасная разработка"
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
  "ttps": [
    "T1552.001"
  ],
  "tldr": "Авторы предложили GUARD — классификатор захардкоженных секретов в плейбуках Ansible, работающий только по именам ключей и не зависящий от вручную поддерживаемого словаря. По полноте он статистически не уступает Claude Sonnet 4.6 и Fable 5 (около 0,76), уступая им в точности, и значимо превосходит регулярный детектор GLITCH и Mistral 7B. Когда из словаря GLITCH последовательно удаляют ключевые слова, его F1 падает с 0,662 до нуля, а GUARD сохраняет F1 0,287 при точности 0,78–0,87.",
  "summary": "Инструменты поиска «запахов безопасности» в Infrastructure as Code обычно сопоставляют имена ключей со списками слов вроде password или token, которые нужно поддерживать вручную. GUARD контекстуализирует ключи плейбука, сопоставляет их с шаблонами и классифицирует семантически (эмбеддинги предложений плюс логистическая регрессия), распознавая варианты известных имён и ключи, токены которых не встречались в обучении. Разметка взята из пометок no_log, которые авторы модулей Ansible Galaxy ставят на параметры с секретами, и спроецирована на конечные ключи. В 30 парных прогонах медианы F1 составили: Fable 5 — 0,791, Sonnet 4.6 — 0,787, GUARD — 0,764, GLITCH — 0,673, Mistral 7B — 0,560. По точности GUARD (0,759) уступает двум LLM (0,816–0,821), но по полноте (0,759 против 0,758–0,765) статистически неотличим от них; при этом работает детерминированно, почти без затрат на инференс и без отправки конфигураций стороннему сервису. В эксперименте с поэтапным удалением словаря GLITCH его F1 падает с 0,662 до 0 по построению, а GUARD, обученный на оставшихся 46 положительных примерах (8,9% исходных 519), сохраняет F1 0,287 при точности в диапазоне 0,783–0,868.",
  "key_findings": [
    "Регулярные детекторы секретов в IaC полностью зависят от словаря: при его исчерпании F1 GLITCH падает с 0,662 до 0.",
    "Классификатор по именам ключей ловит столько же секретов, сколько Claude Sonnet 4.6 и Fable 5 (полнота около 0,76), но даёт больше ложных срабатываний.",
    "Небольшая открытая модель Mistral 7B в режиме zero-shot уступает и GUARD, и регулярному GLITCH по F1 и точности.",
    "GUARD работает локально и детерминированно, без передачи потенциально чувствительных конфигураций внешнему LLM-сервису."
  ],
  "stats": [
    {
      "value": "0,764",
      "label": "медианный F1 GUARD (Sonnet 4.6 — 0,787, GLITCH — 0,673)"
    },
    {
      "value": "0,662 → 0",
      "label": "F1 GLITCH при исчерпании словаря"
    },
    {
      "value": "0,287",
      "label": "F1 GUARD на 8,9% исходных положительных примеров"
    }
  ],
  "recommendations": [
    "Не полагаться только на регулярные выражения по именам ключей при поиске секретов в плейбуках: дополнять их обучаемыми классификаторами или LLM-проверкой.",
    "Для чувствительных IaC-репозиториев предпочитать локальные детекторы, чтобы не отправлять конфигурации во внешние LLM-сервисы.",
    "Помечать параметры с секретами (no_log) и выносить значения в хранилища секретов (Ansible Vault и аналоги)."
  ],
  "why_it_matters": "Захардкоженные учётные данные в инфраструктурном коде — частая причина компрометации облаков; работа показывает пределы словарных сканеров и дешёвую альтернативу без отправки кода во внешние LLM.",
  "source_note": "Препринт arXiv:2612.03789 (v1 от 02.12.2026), 25 страниц; выжимка по полному тексту HTML-версии. Разметка основана на открытом наборе Opdebeeck et al. (пометки no_log в модулях Ansible Galaxy).",
  "limits": "Только Ansible и один источник разметки; разметка спроецирована на конечные ключи и частично получена эвристикой, поэтому возможен шум меток. Не проверялась устойчивость к злоумышленнику, намеренно выбирающему неочевидные имена ключей; валидность самих секретов вне рамок. Затраты на LLM оценены по одному прогону. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "The authors propose GUARD, a classifier for hardcoded secrets in Ansible playbooks that uses only key names and does not depend on a hand-maintained vocabulary. Its recall is statistically indistinguishable from Claude Sonnet 4.6 and Fable 5 (about 0.76) though its precision is lower, and it significantly outperforms the regex-based GLITCH detector and Mistral 7B. When keywords are progressively removed from GLITCH's vocabulary, GLITCH's F1 falls from 0.662 to zero while GUARD keeps an F1 of 0.287 at 0.78-0.87 precision.",
    "summary": "Infrastructure-as-Code security smell tools usually match key names against word lists such as password or token that must be maintained by hand. GUARD contextualises playbook keys, matches patterns and classifies them semantically (sentence embeddings plus logistic regression), recognising variants of known names and keys whose tokens never appeared in training. Labels come from the no_log flags that Ansible Galaxy module authors set on secret parameters, projected onto leaf keys. Across 30 paired runs median F1 was: Fable 5 0.791, Sonnet 4.6 0.787, GUARD 0.764, GLITCH 0.673, Mistral 7B 0.560. GUARD's precision (0.759) trails the two LLMs (0.816-0.821), but its recall (0.759 vs 0.758-0.765) is statistically indistinguishable from them; it runs deterministically, at negligible inference cost and without sending configurations to a third-party service. In a vocabulary-erosion experiment GLITCH's F1 drops from 0.662 to 0 by construction, while GUARD retrained on the remaining 46 positives (8.9% of the original 519) keeps an F1 of 0.287 with precision in the 0.783-0.868 range.",
    "key_findings": [
      "Regex-based IaC secret detectors depend entirely on their vocabulary: once it is exhausted, GLITCH's F1 drops from 0.662 to 0.",
      "A key-name classifier catches as many secrets as Claude Sonnet 4.6 and Fable 5 (recall about 0.76) but produces more false positives.",
      "The small open model Mistral 7B in zero-shot mode trails both GUARD and regex-based GLITCH on F1 and precision.",
      "GUARD runs locally and deterministically, without sending potentially sensitive configurations to an external LLM service."
    ],
    "stats": [
      {
        "value": "0.764",
        "label": "GUARD median F1 (Sonnet 4.6 0.787, GLITCH 0.673)"
      },
      {
        "value": "0.662 -> 0",
        "label": "GLITCH F1 when its vocabulary is exhausted"
      },
      {
        "value": "0.287",
        "label": "GUARD F1 with 8.9% of the original positives"
      }
    ],
    "recommendations": [
      "Do not rely solely on regexes over key names to find secrets in playbooks: complement them with learned classifiers or LLM checks.",
      "For sensitive IaC repositories prefer local detectors so configurations are not sent to external LLM services.",
      "Mark secret parameters (no_log) and move values into secret stores (Ansible Vault or equivalents)."
    ],
    "why_it_matters": "Hardcoded credentials in infrastructure code are a frequent cause of cloud compromise; the study shows the limits of vocabulary-based scanners and a cheap alternative that keeps code away from external LLMs.",
    "source_note": "arXiv preprint 2612.03789 (v1 of 2 December 2026), 25 pages; summarised from the full HTML text. Labels are based on the public Opdebeeck et al. dataset (no_log flags in Ansible Galaxy modules).",
    "limits": "Ansible only and a single source of ground truth; labels are projected onto leaf keys and partly derived heuristically, so label noise is possible. Robustness to an adversary deliberately choosing non-suggestive key names was not tested; secret validity is out of scope. LLM costs are based on a single run. The preprint has not been peer reviewed."
  }
});
