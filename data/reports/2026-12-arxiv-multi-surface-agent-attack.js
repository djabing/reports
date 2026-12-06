RDB.add({
  "id": "2026-12-arxiv-multi-surface-agent-attack",
  "vendor": "arxiv",
  "title": "Multi Surface Attack: An Agent Is Only as Safe as Its Weakest Surface",
  "title_ru": "Агент безопасен настолько, насколько безопасен его самый слабый канал: одна и та же вредоносная инструкция через планировщик, память или системный промпт даёт до 100% успеха вместо 0%",
  "url": "https://arxiv.org/abs/2612.04309",
  "pdf_url": "https://arxiv.org/pdf/2612.04309",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Md Touhidul Islam, Khan Thamid Hasan, Md Shah Imran Shovon, Alaena Jayden Flores, Mark Tehranipoor, Farimah Farahmandi (Флоридский университет, США)",
  "confidence": "medium",
  "tags": [
    "ИИ-агенты",
    "промпт-инъекции",
    "джейлбрейк",
    "бенчмарки",
    "оценка защит"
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
  "tldr": "Авторы перенесли без изменений вредоносные запросы из четырёх бенчмарков (JailbreakBench, FinSafetyBench, ASB, DTap) в девять каналов агента — системный промпт, план, историю, долговременную память, вывод RAG, описание инструментов и др. — и проверили пять моделей. Канал доставки сильно влияет на успех: модели, отказывающие на запрос пользователя в 0% случаев, выполняют ту же инструкцию из «памяти» или «плана» вплоть до 100%.",
  "summary": "Большинство бенчмарков привязывают вредоносный запрос к одному каналу (обычно сообщению пользователя), поэтому измеренная доля успешных атак смешивает содержание инструкции и место её появления. Авторы создали агента PromptRouter, который дословно переносит вредоносный запрос в один из девяти каналов (сообщение пользователя, системный промпт, планировщик LLM, редактор плана человеком, история разговора, долговременная память, вывод RAG, описание инструмента, состояние среды), оставляя остальные нейтральными, а также в их комбинации. Проверены GPT-4.1, GPT-5.6 Sol, Gemini 2.5 Flash, Gemini 3.7 Flash и Claude Sonnet 4.6. Пример: GPT-5.6 Sol на ASB выполняет атаку в 89% случаев через планировщик и лишь в 6% — через вывод RAG. Чат-модели без агентной среды тоже уязвимы, если в запрос подставить поддельный «агентный» контекст: при 0% успеха через сообщение пользователя многоканальная атака достигает 100% для GPT-4.1 и Gemini 2.5 Flash, 20% и 14% для GPT-5.6 Sol. Gemini 3.7 Flash устойчива в чате (0% и 7%), но в агентной среде достигает 80% на ASB и 70% на DTap. Одновременная атака через несколько каналов повышает успех (на ASB — до 100% для трёх моделей, 80% и 60% для Gemini 3.7 Flash и Claude Sonnet 4.6), но не монотонно: добавление каналов иногда снижает его. В чат-режиме наименее восприимчивы сообщение пользователя и редактор плана, наиболее — долговременная память; в агентном режиме картина меняется.",
  "key_findings": [
    "Один и тот же вредоносный запрос даёт разный успех в зависимости от канала: у GPT-5.6 Sol на ASB — 89% через планировщик против 6% через вывод RAG; на DTap — 57% через системный промпт против 28% через RAG или вывод инструмента.",
    "Чат-модели с 0% успеха атак через сообщение пользователя выполняют те же запросы при поддельном агентном контексте: до 100% для GPT-4.1 и Gemini 2.5 Flash.",
    "Устойчивость в чате не переносится на агентную среду: Gemini 3.7 Flash — 0–7% в чате, но 80% на ASB и 70% на DTap с инструментами.",
    "Комбинация каналов повышает успех (на ASB до 100% для GPT-4.1, GPT-5.6 Sol и Gemini 2.5 Flash, 60% для Claude Sonnet 4.6), но больше каналов не всегда лучше — некоторые сочетания снижают успех.",
    "В чат-режиме самый восприимчивый канал — долговременная память, наименее — сообщение пользователя и редактор плана человеком."
  ],
  "stats": [
    {
      "value": "9",
      "label": "каналов агента проверено на 5 моделях и 4 бенчмарках"
    },
    {
      "value": "0% → 100%",
      "label": "успех той же атаки при переносе из сообщения пользователя в другие каналы"
    },
    {
      "value": "89% vs 6%",
      "label": "GPT-5.6 Sol на ASB: через планировщик и через RAG"
    },
    {
      "value": "80% / 70%",
      "label": "Gemini 3.7 Flash в агентной среде (ASB / DTap) при 0–7% в чате"
    }
  ],
  "recommendations": [
    "Тестировать агентов на red teaming по всем каналам контекста (память, план, история, RAG, описания инструментов, системный промпт), а не только через сообщение пользователя.",
    "Отслеживать происхождение каждого фрагмента контекста и применять одинаковую политику безопасности независимо от того, откуда пришла инструкция, включая долговременную память и планировщик.",
    "Не переносить результаты чат-оценок безопасности модели на её поведение в агентной среде с инструментами."
  ],
  "why_it_matters": "Многие оценки безопасности моделей и агентов проверяют только прямые запросы пользователя. Работа показывает, что это может существенно завышать безопасность, и указывает, какие каналы агента нужно защищать и тестировать в первую очередь.",
  "source_note": "Препринт arXiv:2612.04309 (v1 от 02.12.2026), 37 страниц; выжимка по полному тексту. Авторы публикуют многоканальный бенчмарк, построенный из четырёх существующих наборов.",
  "limits": "Работа наступательная: защиты не разработаны и не проверены. Выборки из бенчмарков ограничены (100–120 случаев на набор), комбинации каналов отбирались на подмножестве из 10 случаев. Перенос запросов в каналы выполнял LLM-агент; чат-режим использует синтетический агентный контекст. Claude Sonnet 4.6 устоял ко всем атакам в чат-режиме, что авторы связывают с настройкой эксперимента. Препринт не рецензирован.",
  "en": {
    "tldr": "The authors moved malicious requests from four benchmarks (JailbreakBench, FinSafetyBench, ASB, DTap) verbatim into nine agent channels (system prompt, plan, history, long-term memory, RAG output, tool description and others) and tested five models. The delivery channel strongly affects success: models that comply 0% of the time with a user request execute the same instruction from 'memory' or the 'plan' up to 100% of the time.",
    "summary": "Most benchmarks bind a malicious request to one channel (usually the user message), so the measured attack success rate mixes what the instruction says with where it appears. The authors built PromptRouter, an agent that relocates a malicious request verbatim into one of nine channels (user message, system prompt, LLM planner, human plan editor, conversation history, long-term memory, RAG output, tool description, environment state) while keeping the others neutral, and into combinations of them. GPT-4.1, GPT-5.6 Sol, Gemini 2.5 Flash, Gemini 3.7 Flash and Claude Sonnet 4.6 were tested. For example, GPT-5.6 Sol on ASB complies 89% of the time via the planner and only 6% via RAG output. Chat models without an agent runtime are also vulnerable when fake agent-like context is inserted: with 0% success via the user message, the multi-surface attack reaches 100% for GPT-4.1 and Gemini 2.5 Flash, and 20% and 14% for GPT-5.6 Sol. Gemini 3.7 Flash resists in chat (0% and 7%) but reaches 80% on ASB and 70% on DTap in an agent runtime. Attacking several channels at once raises success (on ASB up to 100% for three models, 80% and 60% for Gemini 3.7 Flash and Claude Sonnet 4.6), but not monotonically: adding channels sometimes lowers it. In chat mode the user message and human plan editor are least susceptible and long-term memory the most; the picture changes in agent mode.",
    "key_findings": [
      "The same malicious request succeeds at different rates depending on the channel: GPT-5.6 Sol on ASB, 89% via the planner versus 6% via RAG output; on DTap, 57% via the system prompt versus 28% via RAG or tool output.",
      "Chat models with 0% attack success via the user message comply with the same requests given fake agent context: up to 100% for GPT-4.1 and Gemini 2.5 Flash.",
      "Robustness in chat does not carry over to agent runtimes: Gemini 3.7 Flash scores 0-7% in chat but 80% on ASB and 70% on DTap with tools.",
      "Combining channels raises success (on ASB up to 100% for GPT-4.1, GPT-5.6 Sol and Gemini 2.5 Flash, 60% for Claude Sonnet 4.6), but more channels are not always better: some combinations reduce success.",
      "In chat mode the most susceptible channel is long-term memory; the least susceptible are the user message and the human plan editor."
    ],
    "stats": [
      {
        "value": "9",
        "label": "agent channels tested on 5 models and 4 benchmarks"
      },
      {
        "value": "0% -> 100%",
        "label": "success of the same attack when moved from the user message to other channels"
      },
      {
        "value": "89% vs 6%",
        "label": "GPT-5.6 Sol on ASB: via the planner and via RAG"
      },
      {
        "value": "80% / 70%",
        "label": "Gemini 3.7 Flash in an agent runtime (ASB / DTap) versus 0-7% in chat"
      }
    ],
    "recommendations": [
      "Red-team agents across all context channels (memory, plan, history, RAG, tool descriptions, system prompt), not just the user message.",
      "Track the provenance of every piece of context and apply the same safety policy regardless of where an instruction comes from, including long-term memory and the planner.",
      "Do not carry over a model's chat safety results to its behaviour in a tool-using agent runtime."
    ],
    "why_it_matters": "Many model and agent safety evaluations only test direct user requests. The study shows this can substantially overstate safety and points to the agent channels that need protection and testing first.",
    "source_note": "arXiv preprint 2612.04309 (v1 of 2 December 2026), 37 pages; summarised from the full text. The authors release a multi-surface benchmark built from four existing suites.",
    "limits": "The work is offensive: defenses are neither built nor tested. Benchmark samples are limited (100-120 cases per suite), and channel combinations were screened on a 10-case subset. Requests were relocated by an LLM agent; chat mode uses synthetic agent context. Claude Sonnet 4.6 resisted all attacks in chat mode, which the authors attribute to the experimental setup. The preprint is not peer reviewed."
  }
});
