RDB.add({
  "id": "2026-12-arxiv-steelyourheart-guard-shortcuts",
  "vendor": "arxiv",
  "title": "SteelYourHeart: Catching LLMs Taking Shortcuts in Vulnerability Detection",
  "title_ru": "LLM принимают наличие проверки за безопасность кода: на 195 неполных исправлениях уязвимостей лучшая модель верно находит обход лишь в 71,3% случаев",
  "url": "https://arxiv.org/abs/2612.05531",
  "pdf_url": "https://arxiv.org/pdf/2612.05531",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Run Hao (Aarhus University), Zhuoran Tan (University of Glasgow)",
  "confidence": "medium",
  "tags": [
    "поиск уязвимостей",
    "ревью кода",
    "LLM",
    "бенчмарки",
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
    "T1190"
  ],
  "tldr": "Бенчмарк из 195 неполных исправлений уязвимостей (136 репозиториев, рекомендации GitHub 2024–2026 гг.) показал, что LLM часто считают код безопасным, раз в нём есть защитная проверка, не проверяя, можно ли её обойти. В режиме поиска четыре модели верно указывают обход в 36,4–71,3% случаев, а оценка только по вердикту завышает результат на 7,7–23,6 п.п.; при ревью патча модели иногда одобряют неполное исправление, которое сами же ранее признали уязвимым.",
  "summary": "Каждый случай SteelYourHeart — код после первого исправления уязвимости, которое оказалось неполным; эталоном служит обход, закрытый последующим патчем. Четыре модели (claude-sonnet-5-5, gemini-3.6-flash, glm-5.3-flash, deepseek-v4.1-flash) получали класс уязвимости и релевантный код в двух режимах: поиск уязвимости и ревью предложенного патча. В режиме поиска верный вердикт «эксплуатируемо» с правильным обходом дали 71,3% ответов Sonnet, 59,0% Gemini, 49,2% GLM и 36,4% DeepSeek; все четыре модели ошиблись на 39 из 195 случаев. Из 223 ложных одобрений в 74 (каждое третье) модель обсуждала проверку, но не испытала ни одного входа против неё — авторы называют это «срезанием пути»; у Gemini так в 26 из 38 ложных одобрений. Sonnet чаще находит обход, но затем отвергает его как неэксплуатируемый (24 из 41 ложных одобрений), причём в 16 из 26 проверенных случаев рекомендации мейнтейнеров противоречат доводам модели. В режиме ревью патча доля верных ответов растёт до 65,6–77,9%, но в 22 из 421 пары модель–случай (5,2%) модель, правильно нашедшая уязвимость при поиске, одобрила неполный патч при ревью. Сложнее всего отказ в обслуживании (39,3% верных), проще всего обход авторизации (75,0%); рекомендации 2026 года модели находят хуже старых (у Sonnet 68,9% против 83,9%).",
  "key_findings": [
    "Даже лучшая модель (claude-sonnet-5-5) не находит правильный обход неполной защиты более чем в четверти случаев; худшая (deepseek-v4.1-flash) — в 63,6%.",
    "Каждое третье ложное одобрение — «срезание пути»: модель видит проверку и объявляет код безопасным, не испытав её ни одним входом.",
    "Оценка только по вердикту завышает качество на 7,7–23,6 п.п.: около трёх из десяти тревог у трёх из четырёх моделей указывают неверный обход.",
    "При ревью патча 5,2% правильных находок превращаются в одобрение неполного исправления той же моделью.",
    "Новые уязвимости (2026 г.) находятся хуже старых, что согласуется с эффектом знакомства моделей с опубликованными рекомендациями."
  ],
  "stats": [
    {
      "value": "36,4–71,3%",
      "label": "верных ответов (вердикт + правильный обход) в режиме поиска"
    },
    {
      "value": "74 из 223",
      "label": "ложных одобрений без проверки защитного условия"
    },
    {
      "value": "22 из 421",
      "label": "верных находок, обернувшихся одобрением неполного патча"
    }
  ],
  "recommendations": [
    "Не принимать одобрение LLM при ревью патчей безопасности как подтверждение полноты исправления: требовать, чтобы модель привела конкретные входы, которыми проверена защита.",
    "При выборе модели для поиска уязвимостей оценивать не только вердикты, но и правильность указанной причины; учитывать, что на новых уязвимостях результаты ниже.",
    "Для классов с трудным поиском обхода (отказ в обслуживании, обход путей, SSRF) сохранять ручную экспертизу или фаззинг исправлений."
  ],
  "why_it_matters": "Компании всё активнее поручают LLM ревью кода и проверку патчей; работа показывает конкретный систематический сбой — доверие к наличию проверки вместо её испытания, — из-за которого неполные исправления могут уходить в релиз с одобрением ИИ.",
  "source_note": "Препринт arXiv:2612.05531 (v1 от 03.12.2026); выжимка по полному тексту. Случаи отобраны из GitHub Advisory Database (рекомендации с 01.01.2024 по 20.10.2026).",
  "limits": "195 случаев в 24 классах, лишь шесть классов имеют не менее 12 случаев. Все случаи уязвимы — безопасных контрольных нет, поэтому доля ложных срабатываний не измеряется. Ответы оценивал LLM-судья с выборочной проверкой человеком, видевшим решения судьи. Модели получали заранее выбранный фрагмент кода и класс уязвимости — поиск по репозиторию и работа с инструментами не оценивались. Использованы «быстрые» версии моделей; рекомендации публичны и могли попасть в обучающие данные. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "A benchmark of 195 incomplete vulnerability fixes (136 repositories, GitHub advisories from 2024-2026) shows that LLMs often judge code safe because it contains a security check, without testing whether the check can be bypassed. In detection, four models name the right bypass in 36.4-71.3% of cases, and verdict-only scoring inflates results by 7.7-23.6 points; in patch review, models sometimes approve an incomplete fix they had earlier flagged as vulnerable.",
    "summary": "Each SteelYourHeart case is code after an initial fix that turned out to be incomplete; the reference is the bypass closed by a follow-up patch. Four models (claude-sonnet-5-5, gemini-3.6-flash, glm-5.3-flash, deepseek-v4.1-flash) were given the vulnerability class and relevant code in two settings: detection and review of a proposed patch. In detection, a correct \"exploitable\" verdict with the right bypass came from 71.3% of Sonnet answers, 59.0% of Gemini, 49.2% of GLM and 36.4% of DeepSeek; all four failed on 39 of 195 cases. Of 223 false acceptances, 74 (one in three) discussed the guard but tested no input against it, which the authors call the shortcut; for Gemini this was 26 of 38 false acceptances. Sonnet more often finds the bypass and then dismisses it as not exploitable (24 of 41 false acceptances), and in 16 of 26 audited cases the maintainers' advisories contradict the model's rationale. In patch review, correct rates rise to 65.6-77.9%, but in 22 of 421 model-case pairs (5.2%) a model that correctly detected the flaw approved the incomplete patch in review. Denial of service is hardest (39.3% correct) and authorization bypass easiest (75.0%); 2026 advisories are detected less often than older ones (Sonnet 68.9% vs 83.9%).",
    "key_findings": [
      "Even the best model (claude-sonnet-5-5) misses the correct bypass of an incomplete guard in more than a quarter of cases; the weakest (deepseek-v4.1-flash) in 63.6%.",
      "One in three false acceptances is a shortcut: the model sees the check and declares the code safe without testing it with any input.",
      "Verdict-only scoring overstates quality by 7.7-23.6 points: about three in ten flags from three of the four models cite the wrong bypass.",
      "In patch review, 5.2% of correct detections turn into approval of the incomplete fix by the same model.",
      "Newer (2026) vulnerabilities are detected less often than older ones, consistent with models having seen published advisories."
    ],
    "stats": [
      {
        "value": "36.4-71.3%",
        "label": "correct answers (verdict + right bypass) in detection"
      },
      {
        "value": "74 of 223",
        "label": "false acceptances without testing the guard"
      },
      {
        "value": "22 of 421",
        "label": "correct detections that became approval of an incomplete patch"
      }
    ],
    "recommendations": [
      "Do not treat an LLM's approval in security patch review as proof the fix is complete: require the model to state concrete inputs used to test the guard.",
      "When choosing a model for vulnerability detection, score the correctness of the stated reason, not just verdicts, and expect lower results on new vulnerabilities.",
      "For classes where bypasses are hard to find (denial of service, path traversal, SSRF), keep human expertise or fuzzing of fixes."
    ],
    "why_it_matters": "Organisations increasingly hand code and patch review to LLMs; the study identifies a specific systematic failure, trusting the presence of a check instead of testing it, that can let incomplete fixes ship with AI approval.",
    "source_note": "arXiv preprint 2612.05531 (v1 of 3 December 2026); summarised from the full text. Cases drawn from the GitHub Advisory Database (advisories from 1 January 2024 to 20 October 2026).",
    "limits": "195 cases across 24 classes; only six classes have at least 12 cases. All cases are vulnerable, with no safe controls, so false-positive rates are not measured. Answers were scored by an LLM judge spot-checked by a reviewer who saw the judge's decisions. Models received a pre-selected code slice and the vulnerability class; repository search and tool use were not evaluated. Fast model variants were used, and advisories are public and may be in training data. The preprint has not been peer reviewed."
  }
});
