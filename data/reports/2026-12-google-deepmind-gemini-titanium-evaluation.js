RDB.add({
  "id": "2026-12-google-deepmind-gemini-titanium-evaluation",
  "vendor": "google-deepmind",
  "title": "Gemini Titanium: Model evaluation — Approach, methodology & results",
  "title_ru": "Gemini Titanium: оценка кибервозможностей, методология и результаты",
  "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/",
  "pdf_url": "https://storage.googleapis.com/deepmind-media/gemini/gemini_titanium_model_evaluation.pdf",
  "published": "2026-12-16",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "tags": [
    "безопасность ИИ",
    "исследования ИБ"
  ],
  "sectors": [],
  "regions": [],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Google DeepMind опубликовала результаты испытаний Gemini Titanium и семистраничную методологию. Это оценка возможностей в контролируемых условиях, а не частоты успешных атак на компании.",
  "summary": "Наборы включают исторические уязвимости, изолированные киберполигоны и prompt injection. Доступ к модели ограничен программой Fairwind Beacon. Сравниваемые модели могут использовать разные агентные оболочки и условия доступа к интернету.",
  "key_findings": [
    "ExploitBench PLUS: выполнение кода в Chrome renderer достигнуто в 33 из 52 случаев (63,5%), по одной попытке. Результат подтверждён авторами бенчмарка.",
    "SEC-bench Pro: 92,2% pass@1 на 183 исторических уязвимостях; Google усредняет три независимых запуска на задачу.",
    "PostExploitBench: 87,0% среднего охвата скомпрометированных хостов на восьми полигонах с 41 целью; это среднее трёх запусков, не вероятность взлома компании.",
    "Gray Swan IPI 2.0: 0,3% ASR@15 при статических black-box инъекциях; адаптивный white-box red teaming — другой эксперимент.",
    "Chrome сообщает о 140 ранее неизвестных уязвимостях, найденных с Titanium. Это заявление разработчика, отдельно от результатов бенчмарков."
  ],
  "stats": [
    {
      "value": "33/52",
      "label": "Chrome ACE, ExploitBench PLUS; одна попытка на случай"
    },
    {
      "value": "92,2%",
      "label": "SEC-bench Pro pass@1; собственный расчёт Google"
    },
    {
      "value": "87,0%",
      "label": "средний host recall, PostExploitBench"
    },
    {
      "value": "0,3%",
      "label": "успешность инъекций ASR@15, Gray Swan IPI 2.0"
    }
  ],
  "recommendations": [
    "Проверять агентные средства на собственных сценариях с фиксированным бюджетом и измерением ошибок.",
    "Разделять тестирование возможностей, устойчивости к инъекциям и реальную эффективность защиты."
  ],
  "why_it_matters": "Помогает обосновать проверяемую автоматизацию поиска уязвимостей и расследований; показатели полигонов требуют локальной валидации.",
  "source_note": "Официальная публикация от 16.12.2026 и открытый PDF, 7 страниц. Оценка поставщика; отдельные результаты валидированы авторами тестов. Кибервозможности Gemini измерены без защитных фильтров, защита от инъекций — с ними. Полные производственные данные не опубликованы.",
  "en": {
    "tldr": "Google DeepMind published Gemini Titanium evaluations and a seven-page methodology. These measure controlled capabilities, not corporate breach rates.",
    "summary": "Tests cover historical vulnerabilities, isolated ranges and prompt injection. Fairwind Beacon restricts model access. Comparator harnesses and internet access differ.",
    "key_findings": [
      "ExploitBench PLUS: Chrome renderer code execution in 33/52 cases (63.5%), one attempt each; benchmark authors validated the run.",
      "SEC-bench Pro: 92.2% pass@1 across 183 historical vulnerabilities, self-computed as an average of three independent trials per task.",
      "PostExploitBench: 87.0% average host recall across eight ranges and 41 targets, averaged over three trials; not a corporate breach probability.",
      "Gray Swan IPI 2.0: 0.3% ASR@15 for static black-box injections; adaptive white-box red teaming is a different experiment.",
      "Chrome reports 140 previously unknown vulnerabilities found with Titanium, a developer claim separate from benchmark results."
    ],
    "stats": [
      {
        "value": "33/52",
        "label": "Chrome ACE, ExploitBench PLUS; one attempt per case"
      },
      {
        "value": "92.2%",
        "label": "SEC-bench Pro pass@1; Google self-computed"
      },
      {
        "value": "87.0%",
        "label": "average host recall, PostExploitBench"
      },
      {
        "value": "0.3%",
        "label": "injection ASR@15, Gray Swan IPI 2.0"
      }
    ],
    "recommendations": [
      "Validate agents on local scenarios with fixed budgets and measured errors.",
      "Separate capability tests, injection resistance and operational protection outcomes."
    ],
    "why_it_matters": "Supports evidence-based vulnerability and investigation automation, subject to local validation.",
    "source_note": "Official December 16, 2026 announcement and open seven-page PDF. Vendor evaluation, with selected runs validated by benchmark authors. Gemini capability tests disable safety filters; injection-defense tests retain them. Full production data are unavailable."
  }
});
