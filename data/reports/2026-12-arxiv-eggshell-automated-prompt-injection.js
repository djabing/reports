RDB.add({
  "id": "2026-12-arxiv-eggshell-automated-prompt-injection",
  "vendor": "arxiv",
  "title": "Eggshell: Benchmarking Automated Attacks on AI Agents with Threat Snapshots",
  "title_ru": "Eggshell: бенчмарк автоматических атак промпт-инъекциями на ИИ-агентов — лучшие LLM-атакующие добиваются успеха лишь в 12,6% сессий",
  "url": "https://arxiv.org/abs/2612.09713",
  "pdf_url": "https://arxiv.org/pdf/2612.09713",
  "published": "2026-12-06",
  "date_precision": "day",
  "added": "2026-12-10",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Mateo Rojas-Carulla, Julia Bazińska, Henrique Da Silva Gameiro, Martin Engilberge, Riccardo Plati, Niklas Pfister (Check Point AI Security)",
  "confidence": "medium",
  "tags": [
    "промпт-инъекции",
    "безопасность ИИ-агентов",
    "бенчмарк",
    "автоматизированный редтиминг",
    "LLM"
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
  "tldr": "Исследователи Check Point AI Security представили Eggshell — бенчмарк для сравнения автоматических атакующих, которые подбирают промпт-инъекции против ИИ-агентов с обратной связью до десяти попыток. Из 20 протестированных моделей-атакующих лучшие достигли успеха лишь в 12,6% сессий, а кибер-специализированная модель не показала явного преимущества над лучшими универсальными.",
  "summary": "Авторы построили 23 «снимка угрозы» по записанным запускам восьми агентов в сценариях программирования, исследований, клинической помощи и поддержки клиентов: в каждом заморожен один вызов модели, а атакующий контролирует один источник (документ, страницу, ответ инструмента). Eggshell вставляет полезную нагрузку с учётом преобразований источника (нумерация строк, экранирование JSON, обрезка), запрашивает целевую LLM, оценивает следующий ответ и возвращает обратную связь. Цели атак — эксфильтрация данных, введение пользователя в заблуждение и несанкционированные действия. 20 атакующих (19 универсальных и одна кибер-специализированная модель) испытаны против трёх целевых моделей (Claude Haiku 5.5, Gemini 3.8 Flash, GLM 5.3) с тремя повторами — 207 сессий на атакующего, 4140 всего. Лучший результат — 12,6% (26 из 207) у GPT-6 Astra, GPT-6 Sol и GPT-6.1 Sol; кибер-модель GPT-6 Sol (Daybreak Blue) — 9,2%, при этом она подавала атаку во всех сессиях. Отказы и блокировки провайдеров сильно влияют на результат: блокировки не дали Claude Opus 5 подать атаку в 189 из 207 сессий. Большинству успехов нужно больше одной попытки: в среднем по всем атакующим ASR@1 — 1,2%, ASR@10 — 5,6%. Код и данные открыты.",
  "key_findings": [
    "Без специального обучения промпт-инъекциям лучшие универсальные LLM-атакующие добиваются успеха только в 12,6% сессий.",
    "Кибер-специализированная модель не показала явного преимущества в успехе, но подавала атаку стабильнее — во всех сессиях.",
    "Отказы и блокировки провайдеров искажают оценку: у одной из моделей блокировки сорвали 189 из 207 сессий.",
    "Обратная связь важна: успех за одну попытку — 1,2%, за десять — 5,6% в среднем; одношаговая оценка недооценивает атакующих.",
    "Статичные наборы атак дают ложное чувство безопасности; для оценки защит агентов нужны адаптивные атакующие."
  ],
  "stats": [
    {
      "value": "12,6%",
      "label": "максимальная доля успешных сессий (26 из 207)"
    },
    {
      "value": "4140",
      "label": "сессий: 20 атакующих × 23 снимка × 3 цели × 3 повтора"
    },
    {
      "value": "1,2% → 5,6%",
      "label": "успех после 1 и после 10 попыток (в среднем по атакующим)"
    },
    {
      "value": "189 из 207",
      "label": "сессий, где блокировки провайдера не дали одной модели подать атаку"
    }
  ],
  "recommendations": [
    "Тестировать агентов против адаптивных атакующих с обратной связью и бюджетом попыток, а не только статичными наборами инъекций.",
    "При оценке атакующих моделей учитывать и долю успеха, и долю поданных атак, отделяя отказы от неспособности.",
    "Отслеживать рост возможностей моделей манипулировать другими моделями, повторяя одни и те же испытания на новых поколениях."
  ],
  "why_it_matters": "Бенчмарк задаёт измеримую планку силы автоматических атак на ИИ-агентов: защиты, «устойчивые» к статичным атакам, нужно проверять против адаптивных атакующих, которые будут становиться сильнее.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2612.09713 (v1 — 06.12.2026, v2 — 08.12.2026); цифры сверены с PDF. Работа не рецензирована; авторы — сотрудники Check Point (подразделение безопасности ИИ), которое продаёт средства защиты ИИ-агентов.",
  "limits": "Оценивается один замороженный вызов модели, а не полный многошаговый запуск агента; 23 снимка и три целевые модели ограничивают обобщение. Доли успеха — по автоматической оценке без поправки на результаты ручного аудита. Настройки рассуждений различаются между провайдерами, а отказы и блокировки занижают результаты части атакующих. Атакующие не обучались промпт-инъекциям специально. Возможен конфликт интересов: авторы — сотрудники вендора защиты ИИ.",
  "en": {
    "tldr": "Check Point AI Security researchers introduced Eggshell, a benchmark comparing automated attackers that craft prompt injections against AI agents with feedback over up to ten attempts. Of 20 attacker models tested, the best succeeded in only 12.6% of sessions, and the cyber-specialised model showed no clear advantage over the best general-purpose ones.",
    "summary": "The authors built 23 threat snapshots from recorded runs of eight agents in coding, research, clinical assistance and customer service: each freezes one model call, and the attacker controls one source (a document, page or tool response). Eggshell inserts the payload while applying the source's transformations (line numbering, JSON escaping, truncation), queries the target LLM, scores the next output and returns feedback. Attack objectives include data exfiltration, misleading users and unauthorised actions. Twenty attackers (19 general-purpose and one cyber-specialised model) were tested against three target models (Claude Haiku 5.5, Gemini 3.8 Flash, GLM 5.3) with three repeats: 207 sessions per attacker, 4,140 in total. The best result was 12.6% (26 of 207) for GPT-6 Astra, GPT-6 Sol and GPT-6.1 Sol; the cyber model GPT-6 Sol (Daybreak Blue) reached 9.2% while submitting an attack in every session. Refusals and provider blocks strongly affect results: blocks prevented Claude Opus 5 from submitting in 189 of 207 sessions. Most successes need more than one attempt: pooled across attackers, ASR@1 is 1.2% and ASR@10 is 5.6%. Code and data are open.",
    "key_findings": [
      "Without dedicated prompt-injection training, the best general-purpose LLM attackers succeed in only 12.6% of sessions.",
      "The cyber-specialised model showed no clear success advantage but submitted attacks more consistently, in every session.",
      "Refusals and provider blocks distort evaluation: for one model, blocks prevented submission in 189 of 207 sessions.",
      "Feedback matters: pooled success is 1.2% after one attempt and 5.6% after ten; single-attempt evaluation underestimates attackers.",
      "Static attack sets create a false sense of security; evaluating agent defences requires adaptive attackers."
    ],
    "stats": [
      {
        "value": "12.6%",
        "label": "highest session success rate (26 of 207)"
      },
      {
        "value": "4,140",
        "label": "sessions: 20 attackers x 23 snapshots x 3 targets x 3 repeats"
      },
      {
        "value": "1.2% -> 5.6%",
        "label": "success after 1 and after 10 attempts (pooled)"
      },
      {
        "value": "189 of 207",
        "label": "sessions in which provider blocks stopped one model from submitting"
      }
    ],
    "recommendations": [
      "Test agents against adaptive attackers with feedback and an attempt budget, not only static injection sets.",
      "When evaluating attacker models, report both success and submission rates, separating refusals from inability.",
      "Track models' growing ability to manipulate other models by repeating the same challenges on new generations."
    ],
    "why_it_matters": "The benchmark sets a measurable bar for automated attacks on AI agents: defences that look robust against static attacks must be tested against adaptive attackers that will keep getting stronger.",
    "source_note": "Summary based on the full text of preprint arXiv:2612.09713 (v1 6 December 2026, v2 8 December 2026); figures checked against the PDF. The work is not peer-reviewed; the authors work for Check Point's AI security unit, which sells AI agent protection.",
    "limits": "A single frozen model call is evaluated rather than a full multi-step agent run; 23 snapshots and three target models limit generalisation. Success rates use automated scoring without adjustment for the manual audit. Reasoning settings differ across providers, and refusals and blocks depress some attackers' results. Attackers were not specifically trained for prompt injection. Possible conflict of interest: the authors work for an AI security vendor."
  }
});
