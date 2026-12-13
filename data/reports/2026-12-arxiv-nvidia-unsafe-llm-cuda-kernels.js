RDB.add({
  "id": "2026-12-arxiv-nvidia-unsafe-llm-cuda-kernels",
  "vendor": "arxiv",
  "title": "Correct but Unsafe: Memory- and Thread-Safety Violations in LLM-Generated CUDA Kernels",
  "title_ru": "Корректные, но небезопасные: каждое 17-е CUDA-ядро от LLM, прошедшее тесты, читает за границами памяти, неинициализированные данные или содержит гонку",
  "url": "https://arxiv.org/abs/2612.06798",
  "pdf_url": "https://arxiv.org/pdf/2612.06798",
  "published": "2026-12-04",
  "date_precision": "day",
  "added": "2026-12-13",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR, cs.AI)",
  "authors": "Mohamed Tarek Ibn Ziad, Bodhisatwa Chatterjee, Siva Kumar Sastry Hari, Rajan Yadav, Humphrey Shi, Christos Kozyrakis (NVIDIA)",
  "confidence": "medium-high",
  "tags": [
    "генерация кода ИИ",
    "GPU",
    "безопасность памяти",
    "агентные циклы оптимизации",
    "санитайзеры"
  ],
  "sectors": [
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Исследователи NVIDIA проверили 2876 CUDA-ядер, которые написали восемь LLM и которые прошли тесты бенчмарка: в 170 (5,9%) подтверждены выход за границы памяти, чтение неинициализированных данных или гонка потоков. Почти половина таких ядер всё равно выдаёт верный результат, а половина нарушений проявляется только на непротестированных входах.",
  "summary": "Восемь передовых и открытых моделей писали ядра для 201 задачи бенчмарка SOL-ExecBench; помимо проверки корректности авторы прогоняли каждое ядро через «оракул безопасности» — санитайзеры (memcheck, racecheck, initcheck) на опубликованных и других допустимых входах, а также на входах, специально построенных под подозреваемую ошибку; каждое нарушение подтверждалось вручную. Доля небезопасных ядер — от 1,8% у gpt-oss-120b до 10% у Gemini 3.1 Pro; 100 нарушают безопасность памяти, 85 содержат гонку. Небезопасные ядра не быстрее чистых (0,92× латентности). Проблема воспроизводится на FlashInfer-Bench, CUDABench и в промышленном агентном фреймворке: 2 из 12 отобранных им лучших ядер содержат нарушения. Ни одна из трёх правок промпта (убрать требование скорости, добавить инструкцию о безопасности, требовать корректности на всех входах) не дала заметного эффекта; самопроверка моделью — плохой фильтр. Проверка безопасности в каждом раунде агентного цикла оптимизации снизила число небезопасных финальных ядер GPT-6 Sol с 17 до 2 из 157 ценой 14% скорости для простейшей проверки.",
  "key_findings": [
    "Нарушение подтверждено в 170 из 2876 ядер, допущенных бенчмарком (5,9%, ДИ 5,1–6,8%); всего модели отправили 6010 ядер.",
    "86 из 170 нарушают безопасность только за пределами опубликованных входов, поэтому санитайзер на тестовых входах их не видит; 76 из 170 на нарушающем входе всё равно выдают правильный ответ.",
    "Шансы получить небезопасное ядро у GPT-6 Sol примерно в 21 раз выше, чем у Claude Opus 5.5 (ДИ 7,4–59,3); модель влияет сильнее любого промпта — даже со всеми тремя правками 2,5% ядер небезопасны.",
    "Пример: ядро внимания от Gemini 3.1 Pro для Qwen3-8B считало индекс в 32 битах, который переполнялся с 8193 токенов — модель падала на всех 18 запросах длиной 8193–32 768 токенов.",
    "Самопроверка находит около трети собственных нарушений, но столько же ложных срабатываний; с подсказкой «ошибка есть» модель отмечает 9 из 10 чистых ядер.",
    "Ядра на безопасном Rust не дают отчётов санитайзера, но работают примерно в 20 раз медленнее."
  ],
  "stats": [
    {
      "value": "5,9%",
      "label": "допущенных тестами ядер с подтверждённым нарушением (170 из 2876)"
    },
    {
      "value": "17 → 2 из 157",
      "label": "небезопасных финальных ядер GPT-6 Sol при проверке в каждом раунде"
    },
    {
      "value": "2 из 12",
      "label": "лучших ядер промышленного агентного фреймворка с нарушением"
    },
    {
      "value": "~21×",
      "label": "шансы небезопасного ядра у GPT-6 Sol против Claude Opus 5.5"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "recommendations": [
    "Не считать прохождение функциональных тестов доказательством безопасности: запускать санитайзеры памяти и гонок на входах, которые тесты не покрывают, включая граничные размеры.",
    "Встраивать проверку безопасности в каждый раунд агентного цикла оптимизации, а не только на финальном ядре.",
    "Передавать модели точные размеры и раскладку памяти, которые ядро должно поддерживать: это снижает нарушения за пределами тестов более чем вдвое.",
    "Не полагаться на самопроверку моделью как на фильтр; учитывать выбор модели как фактор риска."
  ],
  "why_it_matters": "Сгенерированные ИИ GPU-ядра попадают в лидерборды, обучающие данные и продакшен-инференс; ошибки памяти на GPU могут вести к утечке данных и подмене модели, а принятые сегодня проверки их не замечают.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2612.06798v1 (4 декабря 2026 г.); цифры сверены с PDF. Все авторы — сотрудники NVIDIA, эксперименты на GPU Blackwell Ultra. Также использована публикация Help Net Security от 10.12.2026.",
  "limits": "Препринт без рецензирования. Оракул проверяет гонки только в разделяемой памяти и не проверяет порядок асинхронных операций Blackwell; racecheck завершился лишь на 48–64% пар «ядро–вход», поэтому реальная доля нарушений, вероятно, выше. Направленные триггеры ограничены бюджетом 1 ГиБ. Несколько моделей дают основную часть нарушений, а у части открытых моделей мало допущенных ядер. Все авторы работают в NVIDIA — производителе платформы.",
  "en": {
    "tldr": "NVIDIA researchers examined 2,876 CUDA kernels written by eight LLMs that passed benchmark tests: 170 (5.9%) had a confirmed out-of-bounds read, uninitialised read or data race. Nearly half of them still return correct outputs, and half of the violations occur only at untested inputs.",
    "summary": "Eight frontier and open-weight models wrote kernels for 201 SOL-ExecBench tasks; besides the correctness check, the authors ran every kernel through a safety oracle of sanitizers (memcheck, racecheck, initcheck) at published and other legal inputs and at inputs built to hit a suspected bug, confirming each violation. Unsafe rates ranged from 1.8% for gpt-oss-120b to 10% for Gemini 3.1 Pro; 100 kernels violate memory safety and 85 contain a race. Unsafe kernels are not faster (0.92x latency). The gap extends to FlashInfer-Bench, CUDABench and a production agentic framework, where 2 of the 12 kernels it selected as best carry a violation. None of three prompt changes (dropping the speed request, adding a safety instruction, requiring correctness at all inputs) had a detectable effect, and self-review is a poor gate. Checking safety in every round of an agentic optimisation loop cut GPT-6 Sol's unsafe final kernels from 17 to 2 of 157 at a 14% speed cost for the simplest check.",
    "key_findings": [
      "A violation was confirmed in 170 of 2,876 benchmark-admitted kernels (5.9%, CI 5.1-6.8%) out of 6,010 submitted.",
      "86 of the 170 violate only beyond the published workloads, so a sanitizer at the tested inputs misses them; 76 of the 170 still return the correct output at the violating input.",
      "GPT-6 Sol's odds of an unsafe kernel are about 21x those of Claude Opus 5.5 (CI 7.4-59.3); the model matters more than any prompt, and 2.5% of kernels stay unsafe even with all three prompt changes.",
      "Example: Gemini 3.1 Pro's attention kernel for Qwen3-8B computed a 32-bit index that wrapped from 8,193 tokens, crashing the model on all 18 prompts between 8,193 and 32,768 tokens.",
      "Self-review finds about a third of its own violations but flags as many clean kernels; told a bug is present, the model flags 9 of 10 clean kernels.",
      "Kernels written in safe Rust produce no sanitizer reports but run about 20x slower."
    ],
    "stats": [
      {
        "value": "5.9%",
        "label": "of test-passing kernels with a confirmed violation (170 of 2,876)"
      },
      {
        "value": "17 to 2 of 157",
        "label": "unsafe GPT-6 Sol final kernels with a per-round safety check"
      },
      {
        "value": "2 of 12",
        "label": "best kernels of a production agentic framework with a violation"
      },
      {
        "value": "~21x",
        "label": "odds of an unsafe kernel for GPT-6 Sol vs Claude Opus 5.5"
      }
    ],
    "recommendations": [
      "Do not treat passing functional tests as proof of safety: run memory and race sanitizers at inputs the tests do not cover, including boundary sizes.",
      "Build a safety check into every round of an agentic optimisation loop, not just the final kernel.",
      "Give the model the exact sizes and memory layouts the kernel must handle; this more than halves violations beyond the tested inputs.",
      "Do not rely on model self-review as a gate, and treat model choice as a risk factor."
    ],
    "why_it_matters": "AI-generated GPU kernels flow into leaderboards, training data and production inference; GPU memory errors can lead to data leakage and model manipulation, and today's admission checks do not catch them.",
    "source_note": "Summary based on the full text of arXiv:2612.06798v1 (4 December 2026); figures checked against the PDF. All authors are NVIDIA employees; experiments ran on Blackwell Ultra GPUs. Help Net Security coverage of 10 December 2026 was also used.",
    "limits": "Not peer reviewed. The oracle checks races only in shared memory and does not check ordering of Blackwell asynchronous operations; racecheck completed on only 48-64% of kernel-input pairs, so the true violation rate is likely higher. Directed triggers are capped at a 1 GiB budget. A few models contribute most violations, and some open models have few admitted kernels. All authors work for NVIDIA, the platform vendor."
  }
});
