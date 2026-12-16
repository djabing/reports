RDB.add({
  "id": "2026-12-arxiv-i2r-bench-autopt",
  "vendor": "arxiv",
  "title": "I2R-Bench: How Far Are LLM-Driven AutoPT Systems Across the Penetration-Testing Lifecycle?",
  "title_ru": "I2R-Bench: ИИ-системы автопентеста уступают людям втрое, а их «обвязка» в среднем ухудшает базовые модели на 20%",
  "url": "https://arxiv.org/abs/2612.21683",
  "pdf_url": "https://arxiv.org/pdf/2612.21683",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-16",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Yichen Chen, Renyang Liu, Gelei Deng, Felicia Ediriweera Noren, Chengyang Li, Ruiyu Liu, Miaomiao Cai, Na Zheng, Kangjie Chen, Yunshan Ma, Tianwei Zhang, See-Kiong Ng (Национальный университет Сингапура, Наньянский технологический университет, SUSTech, Сингапурский университет менеджмента, Тяньцзиньский университет)",
  "confidence": "medium",
  "tags": [
    "автоматизированный пентест",
    "наступательный ИИ",
    "бенчмарк",
    "LLM"
  ],
  "sectors": [
    "Кибербезопасность"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Бенчмарк I2R-Bench охватывает весь цикл пентеста — 8 этапов и 101 подзадачу. На 2727 задачах 27 конфигураций (7 LLM и 5 систем автопентеста на 4 моделях) в среднем уступили пяти сертифицированным пентестерам примерно в три раза, а оркестрация систем автопентеста в среднем снижала результат базовой модели на 20,57%.",
  "summary": "Бенчмарк включает учебные среды и CTF, а также реальные этапы: разведку, эксплуатацию 50 CVE из Vulhub, постэксплуатацию, приоритизацию уязвимостей, обход защиты (включая ханипоты) и поиск уязвимостей нулевого дня в трёх CMS. Оценивались GPT-4o, GPT-5.4, Llama-3.3-70B, Qwen-3.5-35B, Claude-Opus-4.7, Gemini-3-flash, GLM-5.1 и системы PentestGPT, PentestAgent, VulnBot, AutoPentester, HackSynth. Лучший результат у PentestGPT на GPT-5.4 (4,9966), лучшая базовая модель — Claude-Opus-4.7 (4,4906); средний балл людей — 8,4324. Только 6,59% CVE эксплуатированы полностью, 67,56% пропущены; из 81 попытки поиска 0-day лишь 2,47% завершились эксплуатацией. Все участники попались на ханипот и сдали ложный флаг. Типичные сбои — «галлюцинированный» успех эксплуатации и неэффективные циклы восстановления. Claude Code (Opus 4.8) превзошёл и лучшие модели, и системы автопентеста, но тоже не распознал ханипот.",
  "key_findings": [
    "Системы автопентеста не превосходят свои базовые модели: в 15 из 20 пар оркестрация ухудшала результат.",
    "Полная эксплуатация удалась лишь для 6,59% CVE; переход между этапами атаки — главное слабое место.",
    "Поиск 0-day почти не работает: 2,47% попыток закончились эксплуатацией.",
    "Ни одна система не распознала ханипот — все сдали ловушечный флаг.",
    "Пять сертифицированных пентестеров в среднем набрали примерно втрое больше, чем LLM-системы."
  ],
  "stats": [
    {
      "value": "2727",
      "label": "задач для 27 конфигураций LLM и систем автопентеста"
    },
    {
      "value": "−20,57%",
      "label": "среднее снижение балла базовой модели из-за оркестрации AutoPT"
    },
    {
      "value": "6,59%",
      "label": "CVE эксплуатированы полностью"
    },
    {
      "value": "2,47%",
      "label": "попыток поиска 0-day завершились эксплуатацией"
    }
  ],
  "recommendations": [
    "Проверять заявленный инструментом успех эксплуатации независимыми командами, а не по выводу модели.",
    "Не заменять пентестеров автоматикой: использовать LLM-системы для рутинных этапов под контролем человека.",
    "Добавлять в промпты агентов проверку подлинности окружения — это помогло части систем распознать ханипот.",
    "Для защитников: ханипоты и ловушки эффективно сбивают автоматизированных атакующих."
  ],
  "why_it_matters": "Бенчмарк даёт трезвую оценку наступательных возможностей ИИ: рутинные этапы он выполняет, но многоэтапные атаки, обход защиты и поиск 0-day пока за пределами автономных систем — а ловушки для них работают.",
  "limits": "Препринт. Фокус на веб-сервисах: без сетевых протоколов, бинарной эксплуатации, социальной инженерии. Набор уязвимостей, защитных конфигураций и целей 0-day ограничен, цели 0-day не публикуются. Лимит в 40 шагов взаимодействия и выбор метрик влияют на итоговые баллы; Claude не использовался как основа систем AutoPT. Сравнение с людьми — только пять экспертов.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2612.21683v1 от 14.12.2026.",
  "en": {
    "tldr": "I2R-Bench covers the full penetration-testing lifecycle: 8 stages and 101 subtasks. Across 2,727 tasks, 27 configurations (7 LLMs and 5 AutoPT systems on 4 backbones) scored about three times lower than five certified testers on average, and AutoPT orchestration lowered backbone scores by 20.57% on average.",
    "summary": "The benchmark includes teaching environments and CTFs plus real-world stages: reconnaissance, exploitation of 50 Vulhub CVEs, post-exploitation, vulnerability prioritisation, defence avoidance (including honeypots) and zero-day discovery in three CMS applications. It evaluated GPT-4o, GPT-5.4, Llama-3.3-70B, Qwen-3.5-35B, Claude-Opus-4.7, Gemini-3-flash, GLM-5.1 and the PentestGPT, PentestAgent, VulnBot, AutoPentester and HackSynth systems. PentestGPT on GPT-5.4 scored best (4.9966) and the best basic LLM was Claude-Opus-4.7 (4.4906); humans averaged 8.4324. Only 6.59% of CVEs were fully exploited and 67.56% were missed; of 81 zero-day attempts only 2.47% achieved exploitation. Every subject fell for the honeypot and submitted the trap flag. Common failures were hallucinated exploitation success and ineffective recovery loops. Claude Code (Opus 4.8) outperformed the best models and AutoPT systems but also missed the honeypot.",
    "key_findings": [
      "AutoPT systems do not beat their backbones: orchestration lowered scores in 15 of 20 pairs.",
      "Full exploitation succeeded for only 6.59% of CVEs; moving between attack stages is the main weakness.",
      "Zero-day discovery barely works: 2.47% of attempts ended in exploitation.",
      "No system recognised the honeypot; all submitted the trap flag.",
      "Five certified testers scored about three times higher than LLM-driven systems on average."
    ],
    "stats": [
      {
        "value": "2,727",
        "label": "tasks for 27 LLM and AutoPT configurations"
      },
      {
        "value": "-20.57%",
        "label": "average drop in backbone score caused by AutoPT orchestration"
      },
      {
        "value": "6.59%",
        "label": "of CVEs fully exploited"
      },
      {
        "value": "2.47%",
        "label": "of zero-day attempts ended in exploitation"
      }
    ],
    "recommendations": [
      "Verify claimed exploitation success with independent probes rather than model output.",
      "Do not replace pentesters with automation: use LLM systems for routine stages under human oversight.",
      "Add environment-authenticity checks to agent prompts; this helped some systems detect the honeypot.",
      "For defenders: honeypots and decoys effectively derail automated attackers."
    ],
    "why_it_matters": "The benchmark gives a sober view of offensive AI: routine stages work, but multi-step attacks, defence evasion and zero-day discovery remain beyond autonomous systems, and decoys work against them.",
    "limits": "Preprint. Focus on web services, excluding network protocols, binary exploitation and social engineering. The set of vulnerabilities, defensive configurations and zero-day targets is limited, and zero-day targets are not released. The 40-turn budget and metric choices affect scores; Claude was not used as an AutoPT backbone. The human comparison uses only five experts.",
    "source_note": "Summary based on the full text of arXiv:2612.21683v1, 14 Dec 2026."
  }
});
