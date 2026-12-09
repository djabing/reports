RDB.add({
  "id": "2026-12-arxiv-alert-bench-soc-triage",
  "vendor": "arxiv",
  "title": "Benchmarking LLM Agents for SOC Alert Triage: Performance and Failure Modes",
  "title_ru": "LLM-агенты в триаже алертов SOC: «самопроверка» чаще портит правильные решения, а пустые ответы телеметрии ведут к пропуску атак",
  "url": "https://arxiv.org/abs/2612.08243",
  "pdf_url": "https://arxiv.org/pdf/2612.08243",
  "published": "2026-12-04",
  "date_precision": "day",
  "added": "2026-12-09",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR, cs.AI); принята на NeurIPS 2026 Workshop on Agents in the Wild",
  "authors": "Saimon Amanuel Tsegai, Peng Gao (Virginia Tech, США)",
  "confidence": "medium-high",
  "tags": [
    "SOC",
    "триаж алертов",
    "ИИ в защите",
    "ИИ-агенты",
    "ложные срабатывания",
    "детектирование"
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
  "ttps": [],
  "tldr": "На бенчмарке Alert-Bench (1664 алерта Wazuh из двух сценариев многоэтапных атак, 24 960 расследований) сравнили пять стратегий рассуждения LLM-агентов на трёх моделях. Универсально лучшей стратегии нет; стратегии с «самопересмотром» (Self-Refine, CoVe) оказались последними в пяти из шести пар, 86% изменённых при пересмотре решений исходно были верными, а больше вычислений не даёт лучшего триажа.",
  "summary": "Alert-Bench построен на открытых наборах AIT-LDSv2 и AIT-ADS: журналы реальной корпоративной среды с размеченными атаками воспроизводятся в Wazuh, и агент начинает расследование с одного алерта без заранее заданного вопроса — сам запрашивает телеметрию через фиксированный интерфейс и решает, закрыть алерт или эскалировать. Сценарий russellmitchell — 1247 алертов (225 атакующих: перебор каталогов, сканирование WordPress и сервисов, повышение привилегий через sudo), wardbeck — 417 (100 атакующих). Сравнивались Direct-Prompt, ReAct, Self-Consistency, Self-Refine и CoVe на GPT-4.1, GPT-5.4 и Claude Haiku 5.5. Лучшая стратегия зависит от модели и сценария (F1 от 0,37 до 0,97). Стратегии с пересмотром проигрывают: CoVe снижает F1 во всех шести парах, Haiku при Self-Refine меняет около половины решений и теряет примерно половину F1. CoVe тратит в 7–15 раз больше токенов, чем прямой промпт, а корреляция токенов и качества отрицательна в пяти из шести пар. Пустые результаты запросов к телеметрии — главный механизм пропусков: для ReAct на GPT-4.1 доля эскалаций атак падает с 86,5% (без пустых ответов) до 11,9% (два пустых ответа). Ошибки разных стратегий слабо пересекаются: все конфигурации пропустили лишь 1 из 325 атак, а «оракульное» объединение стратегий GPT ловит 86–99% атак против 60–90% у лучшей одиночной.",
  "key_findings": [
    "Ни одна из пяти стратегий не лучшая для всех моделей и сценариев; F1 колеблется от 0,37 до 0,97.",
    "Самопересмотр вреден: Self-Refine или CoVe — последние в пяти из шести пар, 86% решений, изменённых при пересмотре, исходно были верными.",
    "Больше вычислений не значит лучше: CoVe расходует в 7–15 раз больше токенов, чем прямой промпт, корреляция токенов и F1 отрицательна в пяти из шести пар.",
    "Пустые ответы телеметрии ведут к закрытию реальных атак: для ReAct на GPT-4.1 эскалация падает с 86,5% до 11,9% при двух пустых результатах.",
    "Ошибки стратегий различны: все 15 прогонов пропустили лишь одну атаку из 325, объединение стратегий ловит 86–99% атак против 60–90% у лучшей одиночной."
  ],
  "stats": [
    {
      "value": "24 960",
      "label": "расследований алертов (1664 алерта × 5 стратегий × 3 модели)"
    },
    {
      "value": "86%",
      "label": "решений, изменённых при пересмотре, были верными"
    },
    {
      "value": "86,5% → 11,9%",
      "label": "эскалация атак при 0 и 2 пустых ответах телеметрии (ReAct, GPT-4.1)"
    },
    {
      "value": "7–15×",
      "label": "больше токенов у CoVe при худшем качестве"
    }
  ],
  "recommendations": [
    "Перед внедрением ИИ-триажа проверять стратегию на собственных моделях и данных: результаты бенчмарков не переносятся между моделями.",
    "Не добавлять этап «самопроверки» по умолчанию: измерять, сколько ошибок он исправляет и сколько верных решений ломает.",
    "Обрабатывать пустые ответы телеметрии как неопределённость, а не как доказательство безопасности; при пробелах в данных эскалировать.",
    "Оценивать траектории расследования агента, а не только итоговые решения; рассматривать ансамбли разных стратегий для повышения полноты."
  ],
  "why_it_matters": "SOC массово внедряют ИИ-агентов для разбора алертов; работа показывает, что популярные «улучшения» рассуждения могут снижать выявление атак, а пробелы в телеметрии превращаются в пропущенные инциденты.",
  "source_note": "Препринт arXiv:2612.08243 (v1 от 04.12.2026), принят на NeurIPS 2026 Workshop on Agents in the Wild; выжимка по HTML-версии полного текста. Использованы открытые наборы данных AIT-LDSv2 и AIT-ADS.",
  "limits": "Только два сценария (с узким набором техник атак — в основном сканирование и перебор), три модели и пять стратегий; каждая конфигурация запускалась один раз. Доля атак в сценарии wardbeck искусственно увеличена. Дизайн сравнивает конфигурации целиком и не выделяет причинный вклад отдельных компонентов; связь пустых ответов с пропусками — корреляционная. Self-Consistency использует другую температуру. Токены Haiku несопоставимы с GPT. Препринт (воркшоп), полное рецензирование не пройдено.",
  "en": {
    "tldr": "On the Alert-Bench benchmark (1,664 Wazuh alerts from two multi-stage attack scenarios, 24,960 investigations), five LLM agent reasoning strategies were compared across three models. No strategy is universally best; revision strategies (Self-Refine, CoVe) ranked last in five of six pairs, 86% of decisions changed on revision were initially correct, and more compute does not yield better triage.",
    "summary": "Alert-Bench is built on the open AIT-LDSv2 and AIT-ADS datasets: logs from a realistic enterprise environment with labelled attacks are replayed into Wazuh, and the agent starts each investigation from a single alert with no predefined question, querying telemetry through a fixed interface and deciding whether to dismiss or escalate. The russellmitchell scenario has 1,247 alerts (225 attacks: directory enumeration, WordPress and service scanning, sudo privilege escalation); wardbeck has 417 (100 attacks). Direct-Prompt, ReAct, Self-Consistency, Self-Refine and CoVe were compared on GPT-4.1, GPT-5.4 and Claude Haiku 5.5. The best strategy depends on model and scenario (F1 from 0.37 to 0.97). Revision strategies lose: CoVe lowers F1 in all six pairs, and Haiku under Self-Refine changes about half its decisions and loses roughly half its F1. CoVe uses 7-15 times the tokens of direct prompting, and token-to-quality correlation is negative in five of six pairs. Empty telemetry query results are the main miss mechanism: for ReAct on GPT-4.1, attack escalation falls from 86.5% (no empty results) to 11.9% (two empty results). Strategies fail differently: only 1 of 325 attacks was missed by every configuration, and an oracle union of GPT strategies catches 86-99% of attacks versus 60-90% for the best single strategy.",
    "key_findings": [
      "None of the five strategies is best for all models and scenarios; F1 ranges from 0.37 to 0.97.",
      "Self-revision hurts: Self-Refine or CoVe ranks last in five of six pairs, and 86% of decisions changed on revision were initially correct.",
      "More compute is not better: CoVe uses 7-15 times the tokens of direct prompting, and token-F1 correlation is negative in five of six pairs.",
      "Empty telemetry results lead to dismissing real attacks: for ReAct on GPT-4.1 escalation falls from 86.5% to 11.9% with two empty results.",
      "Strategies' errors differ: all 15 runs missed only one of 325 attacks, and a union of strategies catches 86-99% of attacks versus 60-90% for the best single one."
    ],
    "stats": [
      {
        "value": "24,960",
        "label": "alert investigations (1,664 alerts x 5 strategies x 3 models)"
      },
      {
        "value": "86%",
        "label": "decisions changed on revision that were initially correct"
      },
      {
        "value": "86.5% -> 11.9%",
        "label": "attack escalation with 0 vs 2 empty telemetry results (ReAct, GPT-4.1)"
      },
      {
        "value": "7-15x",
        "label": "more tokens for CoVe with worse quality"
      }
    ],
    "recommendations": [
      "Before deploying AI triage, test the strategy on your own models and data: benchmark results do not transfer across models.",
      "Do not add a self-check stage by default: measure how many errors it fixes and how many correct decisions it breaks.",
      "Treat empty telemetry results as uncertainty, not evidence of safety; escalate when data is missing.",
      "Evaluate agents' investigation trajectories, not only final decisions; consider ensembles of different strategies to raise recall."
    ],
    "why_it_matters": "SOCs are rapidly adopting AI agents for alert triage; the study shows popular reasoning 'improvements' can reduce attack detection and telemetry gaps turn into missed incidents.",
    "source_note": "Preprint arXiv:2612.08243 (v1 of 4 December 2026), accepted at the NeurIPS 2026 Workshop on Agents in the Wild; summary based on the full-text HTML version. Uses the open AIT-LDSv2 and AIT-ADS datasets.",
    "limits": "Only two scenarios (with a narrow set of attack techniques, mostly scanning and enumeration), three models and five strategies; each configuration was run once. The wardbeck attack share was artificially increased. The design compares whole configurations and does not isolate the causal contribution of components; the empty-result link to misses is correlational. Self-Consistency uses a different temperature. Haiku tokens are not comparable with GPT. Workshop preprint, not fully peer reviewed."
  }
});
