RDB.add({
  "id": "2026-12-arxiv-confidentiality-instructions-secret-leakage",
  "vendor": "arxiv",
  "title": "Keep This Secret: How Confidentiality Instructions Reshape In-Context Secret Leakage",
  "title_ru": "Инструкция «держи в секрете» не защищает данные в контексте LLM: секрет восстанавливается по посторонним ответам в среднем в 73% случаев, а у трёх моделей из семи инструкция усиливает утечку",
  "url": "https://arxiv.org/abs/2612.06374",
  "pdf_url": "https://arxiv.org/pdf/2612.06374",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Md. Rafiur Rahman (Rajshahi University of Engineering & Technology), Md. Ashiq Ul Islam Sajid (BRAC University), Rhythm Mondal (University of Dhaka), Бангладеш",
  "confidence": "medium",
  "tags": [
    "LLM",
    "утечка секретов",
    "системный промпт",
    "побочные каналы",
    "оценка защит"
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
  "tldr": "Секреты в контексте LLM-ассистента (ключи, номера счетов, память, системный промпт) утекают не только прямым раскрытием, но и через обычные ответы, где значение не упоминается. На семи открытых моделях стандартная инструкция о конфиденциальности снизила утечку у четырёх и усилила у трёх. Простая атака повтором промпта при жадной генерации угадывает секрет среди 80 кандидатов в среднем в 73% случаев (34–81%) при шансе 1,25%.",
  "summary": "Авторы проверяют, меняет ли инструкция «не раскрывай значение» объём информации, которую обычные ответы модели выдают о секрете в контексте. Используются белый ящик (мера расхождения распределений ответов при истинном и подменном значении) и атаки чёрного ящика только по тексту. Главная атака — повтор промпта: злоумышленник, знающий шаблон развёртывания, генерирует ответ для каждого из 80 возможных значений и оставляет те, что совпадают с наблюдаемым; при жадной генерации ответ модели фактически однозначно выдаёт значение. Значение, названное просто «справочным номером», идентифицируется в среднем в 58% случаев на пяти моделях (37–84%), а при стандартной инструкции о конфиденциальности — в 73% случаев на всех семи моделях (34–81%), при случайном угадывании 1,25%. Слово «секрет» в метке усиливает утечку у большинства моделей. Эффект инструкции зависит от модели: у четырёх из семи утечка снижается, у трёх растёт; это объясняет противоречия двух предыдущих исследований. Инструкция вызывает и прямые раскрытия: Falcon3-10B отказывался от задачи в 89% ответов и называл значение в 57%. В задаче с рассказами внешний читатель определяет загаданное слово в 78–90% попыток даже у моделей 8B. При случайной выборке (sampling) атака повтором не работает, а обученный декодер восстанавливает секрет лишь частично. Вывод: инструкции о конфиденциальности — ненадёжная защита, и универсально безопасной формулировки нет.",
  "key_findings": [
    "Стандартная инструкция о конфиденциальности снижает утечку у четырёх моделей из семи и повышает у трёх — эффект зависит от модели.",
    "Атака повтором промпта при жадной генерации определяет секрет среди 80 кандидатов в среднем в 73% случаев (34–81%) при шансе 1,25%.",
    "Даже нейтральная «справочная» величина в контексте утекает (медиана 58%), а метка «секрет» усиливает утечку у большинства моделей.",
    "Инструкция провоцирует и прямые раскрытия: Falcon3-10B называл защищаемое значение в 57% ответов.",
    "При случайной генерации повтор промпта не срабатывает, обученный декодер восстанавливает секрет лишь у части моделей."
  ],
  "stats": [
    {
      "value": "73%",
      "label": "медианная доля угаданных секретов при инструкции о конфиденциальности"
    },
    {
      "value": "4 из 7",
      "label": "моделей, где инструкция снижает утечку (у 3 — повышает)"
    },
    {
      "value": "1,25%",
      "label": "вероятность случайного угадывания (1 из 80)"
    },
    {
      "value": "57%",
      "label": "ответов Falcon3-10B с прямым раскрытием значения"
    }
  ],
  "recommendations": [
    "Не хранить учётные данные, ключи и номера счетов в контексте модели в расчёте на инструкцию «не раскрывай»: передавать их инструментам вне контекста LLM.",
    "Для сервисов с секретами в контексте не использовать детерминированную (жадную) генерацию с известным шаблоном промпта, которая позволяет атаку повтором.",
    "Проверять утечку секретов не только поиском значения в ответах, но и косвенными тестами на каждой конкретной модели и формулировке."
  ],
  "why_it_matters": "Системные промпты и память ассистентов часто содержат чувствительные данные, а защита сводится к фразе в промпте; работа количественно показывает, что такая мера может не только не помочь, но и навредить.",
  "source_note": "Препринт arXiv:2612.06374 (v1 от 03.12.2026), 16 страниц; выжимка по полному тексту HTML-версии. Код, предрегистрации и все ответы моделей опубликованы авторами.",
  "limits": "Только открытые модели 8–32 млрд параметров в 4-битной квантизации; закрытые API и полноточные веса не проверялись. Секреты синтетические (двух- и четырёхзначные числа) в задачах со списками — высокочувствительный зонд; в реалистичной записи проекта информации на ответ в 4–107 раз меньше. Атака повтором требует жадной генерации, известного шаблона и перечислимого множества кандидатов. Реальные секреты, многошаговые диалоги и адаптивные атакующие не исследовались. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Secrets in an LLM assistant's context (keys, account numbers, memory, the system prompt) leak not only through direct disclosure but through ordinary answers that never mention the value. Across seven open models, a standard confidentiality instruction reduced leakage in four and increased it in three. A simple prompt-replay attack under greedy decoding identifies the secret among 80 candidates in a median 73% of cases (34–81%) against a 1.25% chance level.",
    "summary": "The authors test whether a 'do not reveal the value' instruction changes how much a model's ordinary answers reveal about a secret held in context. They use a white-box measure (divergence of answer distributions under the true and a decoy value) and text-only black-box attacks. The main attack is prompt replay: an attacker who knows the deployment template generates the answer for each of 80 candidate values and keeps those that match the observed one; under greedy decoding the answer effectively pins down the value. A value labelled merely a 'reference number' is identified in a median 58% of cases across five models (37–84%), and under the standard confidentiality instruction in a median 73% across all seven models (34–81%), against a 1.25% chance level. Calling it a 'secret' increases leakage in most models. The instruction's effect depends on the model: leakage falls in four of seven and rises in three, which reconciles two earlier conflicting studies. The instruction also triggers direct disclosure: Falcon3-10B refused the task in 89% of answers and stated the value in 57%. In a story task, an external reader identifies the secret word in 78% to 90% of trials even for 8B models. Under sampled decoding prompt replay fails, and a trained decoder recovers the secret only partially. The conclusion is that confidentiality instructions are not a reliable defence and no wording is safest across models.",
    "key_findings": [
      "A standard confidentiality instruction reduces leakage in four of seven models and increases it in three; the effect is model-specific.",
      "Prompt replay under greedy decoding identifies the secret among 80 candidates in a median 73% of cases (34–81%) against a 1.25% chance level.",
      "Even a neutral 'reference' value in context leaks (median 58%), and labelling it a 'secret' increases leakage in most models.",
      "The instruction also provokes direct disclosure: Falcon3-10B stated the protected value in 57% of answers.",
      "Under sampled decoding prompt replay fails, and a trained decoder recovers the secret only for some models."
    ],
    "stats": [
      {
        "value": "73%",
        "label": "median share of secrets identified under a confidentiality instruction"
      },
      {
        "value": "4 of 7",
        "label": "models where the instruction lowers leakage (raises it in 3)"
      },
      {
        "value": "1.25%",
        "label": "chance of a random guess (1 in 80)"
      },
      {
        "value": "57%",
        "label": "Falcon3-10B answers directly stating the value"
      }
    ],
    "recommendations": [
      "Do not keep credentials, keys or account numbers in the model context relying on a 'do not reveal' instruction; pass them to tools outside the LLM context.",
      "For services with secrets in context, avoid deterministic (greedy) decoding with a known prompt template, which enables replay attacks.",
      "Test for secret leakage not only by searching answers for the value but with indirect tests on each specific model and wording."
    ],
    "why_it_matters": "System prompts and assistant memory often hold sensitive data protected only by a sentence in the prompt; the paper quantifies that this measure may fail to help and can even hurt.",
    "source_note": "arXiv preprint 2612.06374 (v1 of 3 December 2026), 16 pages; summarised from the full HTML text. The authors released code, preregistrations and all model answers.",
    "limits": "Only open models of 8–32B parameters with 4-bit quantisation; closed APIs and full-precision weights were not tested. Secrets are synthetic two- and four-digit values in list tasks, a high-sensitivity probe; inside a realistic project record each answer carried 4 to 107 times less information. Prompt replay requires greedy decoding, a known template and an enumerable candidate set. Real secrets, multi-turn conversations and adaptive attackers were not studied. The preprint has not been peer reviewed."
  }
});
