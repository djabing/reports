RDB.add({
  "id": "2026-12-arxiv-pama-vuln-detection-agents",
  "vendor": "arxiv",
  "title": "Now You See It, Now You Don't: Manipulating Perception and Attention in Code Vulnerability Detection LLM Agents",
  "title_ru": "PAMA: правдоподобные комментарии и «защитные» обёртки скрывают реальные уязвимости от LLM-агентов поиска уязвимостей в 61% случаев",
  "url": "https://arxiv.org/abs/2612.00836",
  "pdf_url": "https://arxiv.org/pdf/2612.00836",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR); на рецензировании в IEEE Transactions on Dependable and Secure Computing",
  "authors": "Shanquan Yang, Boyu Kuang, Chunyi Zhou, Anmin Fu (Нанкинский университет науки и технологий, Китай), Yifeng Zheng (Гонконгский политехнический университет), Yansong Gao (Юго-Восточный университет, Китай)",
  "confidence": "medium",
  "tags": [
    "поиск уязвимостей",
    "ИИ-агенты",
    "ревью кода",
    "обход защиты",
    "обфускация",
    "цепочка поставок ПО"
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
    "T1027"
  ],
  "tldr": "Первое систематическое исследование устойчивости LLM-агентов поиска уязвимостей, которые подтягивают структуру программы, контекст и базы CWE/CVE. Такие агенты втрое устойчивее к известным атакам (обход 25% против 61% у обычных LLM-детекторов), но атака PAMA — дробление идентификаторов, разнесение логики по вспомогательному коду, комментарии и «защитные» обёртки без реальной проверки — снова скрывает уязвимость в 61% случаев.",
  "summary": "Агенты обнаружения уязвимостей (VDA) расширяют LLM-детекторы инструментами: строят графы потоков управления и данных, извлекают нелокальный контекст из репозитория или подтягивают описания CWE/CVE. В пилотном замере авторы показывают, что это снижает средний уровень обхода известных атак (CodeBreaker, FPA, обфускации) с 61,19% до 25,43%. Затем они предлагают PAMA — атаку «чёрного ящика», которая одновременно влияет на то, какую дополнительную информацию добывает агент, и на то, куда смотрит модель. Четыре стратегии: дробление характерных идентификаторов, разнесение связки «вход — срабатывание» через вспомогательные функции, вставка правдоподобных комментариев и безопасно звучащих имён, а также «защитные» обёртки с неполными проверками. Уязвимость при этом сохраняется. На 120 реальных C/C++-функциях с CVE из PrimeVul (20 типов CWE) против трёх агентов (структурного GRACE, контекстного JITVul и знаниевого Vul-RAG) на базе GPT-5.4 PAMA обходит обнаружение в 60,98% случаев — на 25,23 п. п. выше лучшего базового метода. На других моделях (DeepSeek-V4-Flash, GLM-4.7, Qwen3.7-Plus) — 60,65%; специализированная LLMxCPG тоже уязвима. Люди распознают изменённый код лишь на 9 п. п. лучше случайного угадывания, а одна атака стоит около 17,7 тыс. токенов.",
  "key_findings": [
    "Подключение инструментов (структура, контекст, база знаний) снижает успешность известных атак с 61,19% до 25,43%, но не делает агентов устойчивыми.",
    "PAMA скрывает реальные уязвимости от агентов на GPT-5.4 в 60,98% случаев — на 25,23 п. п. больше лучшего из трёх базовых методов.",
    "Замена модели не восстанавливает устойчивость: в среднем 60,65% обхода на DeepSeek-V4-Flash, GLM-4.7 и Qwen3.7-Plus (от 51% до 68% по сочетаниям агента и модели); специализированная LLMxCPG — 47–62% в зависимости от агента.",
    "Агенты со структурной информацией (графы программы) — самая трудная цель; контекстные и знаниевые агенты уязвимы примерно одинаково.",
    "Изменённый код малозаметен: в опросе люди выявляли образцы PAMA лишь на 9 п. п. чаще случайного угадывания (базовый уровень 20%)."
  ],
  "stats": [
    {
      "value": "60,98%",
      "label": "обхода обнаружения против агентов на GPT-5.4"
    },
    {
      "value": "61% → 25%",
      "label": "успешность известных атак: LLM-детектор против агента"
    },
    {
      "value": "120",
      "label": "реальных функций C/C++ с CVE (20 типов CWE)"
    },
    {
      "value": "≈17,7 тыс.",
      "label": "токенов на создание одной атаки (в 2,7–5,8 раза меньше базовых)"
    }
  ],
  "recommendations": [
    "Не считать вердикт LLM-агента «уязвимостей нет» достаточным для кода из недоверенных источников (сторонние PR, зависимости): перепроверять программным анализом (SAST, анализ потоков данных) и разбирать расхождения.",
    "Включать в регрессионное тестирование агентов состязательные образцы с сохранённой уязвимостью и сравнивать добытый агентом контекст с итоговым решением.",
    "Обращать внимание при ревью на признаки маскировки: «защитные» обёртки без реальной проверки, успокаивающие комментарии рядом с опасными операциями, логику, раздробленную по вспомогательным функциям.",
    "Комбинировать несколько видов контекста (структура, контекст, знания), ограничивая объём подаваемой информации, чтобы не размывать внимание модели."
  ],
  "why_it_matters": "LLM-агенты всё чаще используются для ревью кода и поиска уязвимостей в цепочке поставок, в том числе для проверки сторонних изменений. Работа показывает, что злоумышленник может целенаправленно оформить вредоносный или уязвимый код так, чтобы агент его пропустил, и даёт конкретные меры проверки.",
  "source_note": "Препринт arXiv:2612.00836 (v1 от 01.12.2026), на рецензировании в IEEE TDSC; выжимка по полному тексту. Артефакт опубликован на GitHub (dierye/PAMA_public).",
  "limits": "Небольшая выборка (120 функций C/C++ из PrimeVul, по 6 на CWE) ради экономии; три агента-прототипа из научных работ, а не коммерческие продукты; только C/C++. Исследование наступательное: защиты лишь предложены, но не проверены. Оценка заметности основана на небольшом опросе. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "The first systematic robustness study of LLM vulnerability-detection agents that pull in program structure, context and CWE/CVE knowledge. Such agents are far more robust to known attacks (25% evasion versus 61% for plain LLM detectors), but the PAMA attack, which fragments identifiers, spreads logic across helper code and adds comments and 'defensive' wrappers without real checks, hides the vulnerability again in 61% of cases.",
    "summary": "Vulnerability-detection agents (VDAs) extend LLM detectors with tools: they build control- and data-flow graphs, retrieve non-local repository context or fetch CWE/CVE descriptions. In a pilot measurement the authors show that this cuts the average evasion rate of known attacks (CodeBreaker, FPA, obfuscation) from 61.19% to 25.43%. They then present PAMA, a black-box attack that jointly shapes what extra information the agent acquires and where the model focuses. Four strategies are used: fragmenting salient identifiers, splitting the entry-to-trigger chain through helper functions, inserting plausible comments and safe-sounding names, and adding 'defensive' wrappers with incomplete checks, all while preserving the vulnerability. On 120 real CVE-linked C/C++ functions from PrimeVul (20 CWE types), against three agents (structure-based GRACE, context-based JITVul and knowledge-based Vul-RAG) running on GPT-5.4, PAMA evades detection in 60.98% of cases, 25.23 points above the best baseline. On other models (DeepSeek-V4-Flash, GLM-4.7, Qwen3.7-Plus) it reaches 60.65%, and the specialised LLMxCPG is also affected. Human evaluators spot modified code only 9 points above random guessing, and one attack costs about 17.7K tokens.",
    "key_findings": [
      "Tool augmentation (structure, context, knowledge) lowers the success of known attacks from 61.19% to 25.43%, but does not make agents robust.",
      "PAMA hides real vulnerabilities from GPT-5.4-based agents in 60.98% of cases, 25.23 points more than the best of three baselines.",
      "Swapping the model does not restore robustness: 60.65% average evasion on DeepSeek-V4-Flash, GLM-4.7 and Qwen3.7-Plus (51% to 68% across agent-model pairs); the specialised LLMxCPG ranges from 47% to 62% depending on the agent.",
      "Structure-augmented agents (program graphs) are the hardest target; context- and knowledge-augmented agents are similarly susceptible.",
      "Modified code is hard to notice: in a user study, people identified PAMA samples only 9 points above random guessing (20% baseline)."
    ],
    "stats": [
      {
        "value": "60.98%",
        "label": "evasion rate against GPT-5.4-based agents"
      },
      {
        "value": "61% -> 25%",
        "label": "known-attack success: LLM detector versus agent"
      },
      {
        "value": "120",
        "label": "real CVE-linked C/C++ functions (20 CWE types)"
      },
      {
        "value": "~17.7K",
        "label": "tokens to craft one attack (2.7-5.8x fewer than baselines)"
      }
    ],
    "recommendations": [
      "Do not treat an LLM agent's 'no vulnerability' verdict as sufficient for untrusted code (third-party PRs, dependencies): cross-check with program analysis (SAST, data-flow analysis) and investigate disagreements.",
      "Include adversarial samples with preserved vulnerabilities in agent regression testing and compare the context the agent acquired with its final decision.",
      "During review, watch for camouflage: 'defensive' wrappers without real checks, reassuring comments next to dangerous operations, and logic fragmented across helper functions.",
      "Combine several kinds of context (structure, context, knowledge) while limiting the volume fed to the model to avoid diluting its attention."
    ],
    "why_it_matters": "LLM agents are increasingly used for code review and supply-chain vulnerability hunting, including checks of third-party changes. The study shows that an attacker can deliberately shape vulnerable or malicious code so that the agent misses it, and gives concrete verification measures.",
    "source_note": "arXiv preprint 2612.00836 (v1 of 1 December 2026), under review at IEEE TDSC; summarised from the full text. The artifact is on GitHub (dierye/PAMA_public).",
    "limits": "Small sample (120 C/C++ functions from PrimeVul, 6 per CWE) to save cost; three research-prototype agents rather than commercial products; C/C++ only. The study is offensive: defenses are proposed but not evaluated. Stealthiness relies on a small user study. The preprint is not peer reviewed."
  }
});
