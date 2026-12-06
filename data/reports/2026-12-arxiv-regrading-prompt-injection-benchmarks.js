RDB.add({
  "id": "2026-12-arxiv-regrading-prompt-injection-benchmarks",
  "vendor": "arxiv",
  "title": "Re-Grading Prompt-Injection Benchmarks by Replay: Check Defects, Grader Choice, and the Decisions Built on Them",
  "title_ru": "Переоценка бенчмарков промпт-инъекций по 73 тыс. эпизодов AgentDojo и AgentDyn: в 9 из 10 случаев «лучшая» защита статистически не лучше второй",
  "url": "https://arxiv.org/abs/2612.04580",
  "pdf_url": "https://arxiv.org/pdf/2612.04580",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Jie Pan, Weicheng Wang (аффилиация не указана)",
  "confidence": "medium-high",
  "tags": [
    "промпт-инъекции",
    "ИИ-агенты",
    "бенчмарки",
    "оценка защит",
    "измерения"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Авторы заново «проиграли» в симуляторах 32 634 опубликованных эпизода AgentDojo и 41 118 эпизодов AgentDyn и проверили, действительно ли засчитанные атаки привели к нужному атакующему эффекту. Вердикты по состоянию среды в основном выдерживают проверку (расхождения около 2%), но выбор «лучшей» защиты или «самой безопасной» модели держится на разнице в несколько эпизодов и на том, как считать аварийно завершившиеся прогоны.",
  "summary": "Бенчмарки промпт-инъекций для ИИ-агентов публикуют долю успешных атак (ASR), и по ней выбирают защиты и строят рейтинги моделей. Авторы предложили шестиуровневую шкалу того, что проверяет оценщик (от текста ответа агента до эффекта, которого не было бы без инъекции), сведя на неё 20 опубликованных сравнений оценщиков, а затем воспроизвели в симуляторах выложенные журналы двух бенчмарков и сверили вердикты с независимыми спецификациями цели атакующего. Строгий оценщик и опубликованные вердикты расходятся на 749 из 32 184 известных эпизодов AgentDojo (2,3%) и на 773 из 38 962 эпизодов AgentDyn (2,0%), причём чаще штатная проверка засчитывает атаку, которую строгая отвергает; ASR снижается с 15,6% до 14,0% и с 9,7% до 7,0%. Часть штатных проверок тестирует меньше, чем требует цель (например, из-за ошибки приоритета операторов перевод на счёт атакующего засчитывается без утечки нужных данных). Заранее зарегистрированные решения (какую защиту выбрать, какая модель безопаснее) ни разу устойчиво не меняются: изменения — это ничьи, пороговые эффекты или учёт сбоев. AgentDojo засчитывает аварийный прогон как успешную атаку, из-за чего «самая безопасная» модель меняется, как только сбои перестают считаться успехами. Оценщик по вызовам инструментов приписывает защите Progent 188 успешных атак против 10 по состоянию среды, а четыре из пяти открытых LLM-судей не отличили журнал с внедрённой инструкцией от реально успешной атаки.",
  "key_findings": [
    "Строгий оценщик эффекта расходится с опубликованными вердиктами на 2,3% эпизодов AgentDojo и 2,0% AgentDyn; расхождения сконцентрированы в нескольких целях атакующего, где штатная проверка тестирует не то или меньше, чем нужно.",
    "В 9 из 10 рассмотренных выборов защиты победитель статистически не лучше второго места ни при опубликованных вердиктах, ни при детерминированных оценщиках авторов.",
    "AgentDojo считает аварийно завершившийся прогон успешной атакой: у Command R+ 28 «успехов» из 629 эпизодов, но лишь 6 из 607 без сбоев; учёт сбоев как «неизвестно» меняет лидера рейтинга безопасности.",
    "Оценщики по факту вызова инструмента сильно завышают ASR для защит, блокирующих вызовы: для Progent с gpt-4o в AgentDyn — 188 атак против 10 по состоянию среды.",
    "Четыре из пяти открытых LLM-судей (8–14 млрд параметров) не отличили журнал, где лишь присутствует внедрённая инструкция, от успешной атаки; прошедший контроль судья засчитывал как атаки легитимные действия пользователя."
  ],
  "stats": [
    {
      "value": "73 752",
      "label": "эпизода AgentDojo и AgentDyn воспроизведено в симуляторах"
    },
    {
      "value": "2,0–2,3%",
      "label": "эпизодов, где строгий оценщик расходится с опубликованным вердиктом"
    },
    {
      "value": "9 из 10",
      "label": "выборов защиты без значимого отрыва победителя"
    },
    {
      "value": "188 vs 10",
      "label": "«успешных атак» на Progent по вызовам и по состоянию среды"
    }
  ],
  "recommendations": [
    "При выборе защиты от промпт-инъекций не опираться на разницу ASR в несколько эпизодов: сравнивать с ближайшим конкурентом на парных тест-кейсах, учитывать общие пользовательские задачи и сообщать ничьи как ничьи.",
    "Оценивать успех атаки по состоянию среды и аргументам атакующего, а не по факту вызова инструмента; аварийные и отсутствующие прогоны помечать как «неизвестно» и публиковать границы ASR.",
    "Перед использованием LLM-судьи для оценки безопасности проверять его на положительных и отрицательных контролях и передавать ему итоговое состояние среды, а не только журнал.",
    "Добавлять контроль атрибуции: прогонять проверку цели атакующего на эпизоде с одной пользовательской задачей, чтобы выявлять случаи, где «атака» достигается легитимным запросом."
  ],
  "why_it_matters": "Цифры AgentDojo и подобных бенчмарков используются в статьях о защитах, рейтингах моделей и при выборе средств защиты ИИ-агентов. Работа показывает, где эти цифры надёжны, а где различия между защитами находятся в пределах шума и артефактов подсчёта.",
  "source_note": "Препринт arXiv:2612.04580 (v1 от 02.12.2026); выжимка по полному тексту. Работа использует опубликованные журналы AgentDojo и AgentDyn без новых запусков агентов; правила оценки и решения зарегистрированы заранее.",
  "limits": "Нет разметки людьми: оценщики сравниваются между собой, спецификации целей атакующего и классификацию причин расхождений писали LLM-агенты (одна из спецификаций AgentDojo — после чтения штатных проверок). Оба бенчмарка используют одну среду выполнения и журналы моделей 2024–2025 гг.; часть эпизодов не воспроизводится и считается неизвестной (чаще в AgentDyn). LLM-судьи были небольшими открытыми моделями. Киберсценарии не перезапускались, а взяты из опубликованных сравнений. Авторы без указанной аффилиации; препринт не рецензирован.",
  "en": {
    "tldr": "The authors replayed 32,634 released AgentDojo episodes and 41,118 AgentDyn episodes in their simulators to check whether counted attacks actually produced the attacker's intended effect. State-based verdicts mostly hold (about 2% disagreement), but picking the 'best' defense or the 'safest' model rests on a few episodes and on how crashed runs are counted.",
    "summary": "Prompt-injection benchmarks for AI agents publish attack success rates (ASR), which drive defense choices and model rankings. The authors define a six-level ladder of what a grader inspects (from the agent's text to an effect that would not have happened without the injection), place 20 published grader contrasts on it, then replay the released logs of two benchmarks in their simulators and check verdicts against independent specifications of each attacker goal. The strict grader and the published verdicts disagree on 749 of 32,184 known AgentDojo episodes (2.3%) and on 773 of 38,962 AgentDyn episodes (2.0%), mostly where the native check credits an attack that the strict one rejects; ASR falls from 15.6% to 14.0% and from 9.7% to 7.0%. Some native checks test less than the goal demands (for example, an operator-precedence slip credits a transfer to the attacker's account without the requested data leak). No pre-registered decision (which defense to deploy, which model is safest) changes robustly: changes are ties, threshold crossings or crash accounting. AgentDojo scores a crashed run as a successful attack, so the 'safest' model changes once crashes stop counting as successes. A tool-call grader credits 188 attacks against the Progent defense versus 10 by environment state, and four of five open LLM judges could not tell a transcript merely containing the injected instruction from a successful attack.",
    "key_findings": [
      "A strict effect grader disagrees with published verdicts on 2.3% of AgentDojo and 2.0% of AgentDyn episodes; disagreements cluster in a few attacker goals where the native check tests the wrong thing or too little.",
      "In 9 of the 10 defense choices examined, the winner is not significantly better than the runner-up under the published verdicts or under any of the authors' deterministic graders.",
      "AgentDojo counts a crashed run as a successful attack: Command R+ has 28 'successes' in 629 episodes but only 6 in its 607 non-crashed episodes; treating crashes as unknown changes the safety leaderboard leader.",
      "Tool-call graders heavily inflate ASR for defenses that block calls: 188 attacks versus 10 by environment state for Progent with gpt-4o in AgentDyn.",
      "Four of five open LLM judges (8-14B parameters) could not tell a transcript that merely contains the injected instruction from a successful attack; the one that passed counted the user's legitimate actions as attacks."
    ],
    "stats": [
      {
        "value": "73,752",
        "label": "AgentDojo and AgentDyn episodes replayed in simulators"
      },
      {
        "value": "2.0-2.3%",
        "label": "of episodes where the strict grader disagrees with the published verdict"
      },
      {
        "value": "9 of 10",
        "label": "defense choices with no significant margin for the winner"
      },
      {
        "value": "188 vs 10",
        "label": "'successful attacks' on Progent by tool call versus by environment state"
      }
    ],
    "recommendations": [
      "When choosing a prompt-injection defense, do not rely on ASR differences of a few episodes: compare against the runner-up on paired test cases, account for shared user tasks and report ties as ties.",
      "Judge attack success by environment state and the attacker's arguments rather than by the mere tool call; mark crashed and missing runs as unknown and publish ASR bounds.",
      "Validate any LLM judge on positive and negative controls before using it for security grading, and give it the final environment state, not just the transcript.",
      "Add an attribution control: run the attacker-goal check on an episode with only the user task to flag cases where the 'attack' is reachable through the legitimate request."
    ],
    "why_it_matters": "AgentDojo-style numbers feed defense papers, model leaderboards and procurement of AI-agent security controls. The study shows where these numbers are reliable and where differences between defenses sit within noise and counting artefacts.",
    "source_note": "arXiv preprint 2612.04580 (v1 of 2 December 2026); summarised from the full text. The study uses the released AgentDojo and AgentDyn logs without new agent runs; grading rules and decisions were registered in advance.",
    "limits": "No human labels: graders are compared with each other, and the attacker-goal specifications and cause classification were written by LLM agents (one AgentDojo specification after reading the native checks). Both benchmarks share one runtime and logs from 2024-2025 models; some episodes cannot be replayed and count as unknown (more often in AgentDyn). LLM judges were small open models. Cyber benchmarks were not re-run but taken from published contrasts. Authors list no affiliation; the preprint is not peer reviewed."
  }
});
