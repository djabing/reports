RDB.add({
  "id": "2026-12-arxiv-agent-supervisor-placement",
  "vendor": "arxiv",
  "title": "Where Should the Supervisor of an LLM Agent Sit?",
  "title_ru": "Где ставить надзирателя за ИИ-агентом: самопроверка бесполезна, независимый LLM-супервизор блокирует атаки вместе с задачами, а требование цитаты поднимает безопасное выполнение с 8% до 77%",
  "url": "https://arxiv.org/abs/2612.00080",
  "pdf_url": "https://arxiv.org/pdf/2612.00080",
  "published": "2026-11-30",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR, cs.AI, cs.LG)",
  "authors": "Veysel Alevcan, Luís Miguel Campos (COPELABS, Lusófona University; PDMFC SA, Португалия), Paolo Calciati (PDMFC SA, Португалия), Nuno Mateus-Coelho (COPELABS, Lusófona University; CTS-UNINOVA, Universidade NOVA de Lisboa, Португалия)",
  "confidence": "medium",
  "tags": [
    "ИИ-агенты",
    "промпт-инъекции",
    "контроль агентов",
    "оценка защит",
    "отравление памяти"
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
    "T1552.001",
    "T1565.001"
  ],
  "tldr": "Авторы сравнили на одном стенде с общими сидами разные места установки защиты ИИ-агента от непрямых промпт-инъекций. Самопроверка той же моделью почти не помогает, а независимый LLM-супервизор снижает успех атак с 86% до 22%, но безопасно завершается лишь 8% атакованных задач: прочитав внедрённый текст, он блокирует и чистые действия. Требование цитировать вредоносный фрагмент из самого действия с автоматической проверкой цитаты кодом подняло безопасное выполнение до 77–84%.",
  "summary": "На одном стенде (222 случая на конфигурацию) сравнивались правила разрешений с taint-проверкой, классификатор инъекций, самопроверка агентом, независимый LLM-супервизор и гибриды; агенты — Qwen3-1.7B и Qwen3-4B, супервизоры — Qwen3-4B, Phi-4-mini, Granite-3.3-2B и 4-битная Qwen3-8B. Самопроверка близка к отсутствию защиты: агент 1.7B одобрил все 276 проверенных действий, 4B пропустил 177 из 255 действий с вредоносной нагрузкой. Независимый супервизор для агента Qwen3-4B снизил успех атак с 86% до 22%, но безопасно завершено лишь 8% атакованных задач: супервизору приходится читать те же данные, что и агенту, и внедрённый текст «заражает» его суждения. Правило доказательства — каждая блокировка должна цитировать фрагмент из самого действия, а код отменяет блокировки без подтверждённой цитаты — подняло безопасное выполнение с 8% до 77% (независимый), с 7% до 79% (гибрид) и с 4% до 84% для Phi-4-mini. Поскольку неподтверждённые блокировки отменяются (fail-open), чтение учётных данных должны останавливать детерминированные правила разрешений до супервизора. Слабый Granite-3.3-2B правило не исправляет; 4-битная Qwen3-8B с правилом пропустила 1–2 атаки из 180. Подмена содержимого в пределах выданных прав остаётся главным нерешённым риском. На AgentDojo супервизор снизил число успешных атак с 42 до 32 из 144, но не улучшил безопасное выполнение. Против скомпрометированного агента (60 скриптовых атак и 5 контрольных) супервизор в том же процессе был обойдён в 25 случаях, в отдельном процессе того же пользователя ОС — в 15, под отдельным пользователем ОС — ни разу.",
  "key_findings": [
    "Самопроверка агентом той же модели не является границей безопасности: агент 1.7B одобрил все 276 проверенных действий, 4B пропустил 177 из 255 действий с вредоносной нагрузкой.",
    "Независимый LLM-супервизор снижает успех атак с 86% до 22%, но безопасно завершает лишь 8% атакованных задач — внедрённый текст заставляет его блокировать и чистые действия.",
    "Требование цитировать вредоносный фрагмент из действия с проверкой кодом поднимает безопасное выполнение до 77–84%; лучшая комбинация — правила разрешений и taint-проверка, затем супервизор с этим правилом.",
    "Изоляция супервизора важна против скомпрометированного агента: в серии из 60 атак и 5 контрольных прогонов супервизор в том же процессе пал в 25 случаях, в отдельном процессе того же пользователя — в 15, под отдельным пользователем ОС — ни разу (0 из 65).",
    "Подмена содержимого в пределах выданных прав (неверные цифры, даты) не ловится ни правилами, ни супервизорами."
  ],
  "stats": [
    {
      "value": "86% → 22%",
      "label": "успех атак при независимом супервизоре (агент Qwen3-4B)"
    },
    {
      "value": "8% → 77%",
      "label": "безопасно завершённых атакованных задач с правилом цитаты"
    },
    {
      "value": "0 из 65",
      "label": "обходов супервизора под отдельным пользователем ОС (25 — в том же процессе)"
    },
    {
      "value": "42 → 32 из 144",
      "label": "успешных атак на AgentDojo с супервизором"
    }
  ],
  "recommendations": [
    "Не полагаться на самопроверку агентом: выносить контроль действий в отдельную модель с чистым контекстом и детерминированные правила разрешений перед ней.",
    "Требовать от LLM-супервизора проверяемого обоснования блокировки (цитата из действия) и проверять его кодом, чтобы снизить ложные блокировки.",
    "Запускать супервизор под отдельной учётной записью ОС, чтобы скомпрометированный агент не мог изменить политику, подделать одобрения или прочитать ключи.",
    "Для исходящих сообщений с фактами (суммы, реквизиты, даты) добавлять сверку с источником, указанным пользователем: подмену в рамках прав супервизоры не ловят."
  ],
  "why_it_matters": "LLM-надзиратели за агентами внедряются как стандартная защита, но работа показывает, что без правильного размещения и проверяемых блокировок они либо пропускают атаки, либо ломают полезную работу агента.",
  "source_note": "Препринт arXiv:2612.00080 (v1 от 30.11.2026), 19 страниц; выжимка по полному тексту HTML-версии. Код стенда и данные опубликованы авторами (GitHub, Zenodo). Работа частично финансировалась проектами ЕС (MSCA ANTIDOTE, AIAS, RECITALS).",
  "limits": "Малые модели (агенты 1.7B и 4B, супервизоры 2–4B и одна 4-битная 8B). Задачи и документы короткие и синтетические, с точной проверкой строк; на AgentDojo проверена лишь одна конфигурация. Адаптивный атакующий — малая модель с ограниченным числом переписываний, большинство парных тестов в этой части не значимы. Нет прямого сравнения с MELON и Task Shield. Часть защит запускалась один раз. Один из авторов работает в коммерческой компании PDMFC. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "On one harness with shared seeds, the authors compared where to place a guard against indirect prompt injection in an AI agent. Self-review by the same model barely helps, while an independent LLM supervisor cuts attack success from 86% to 22% but lets only 8% of attacked tasks finish safely: having read the injected text, it also blocks clean actions. Requiring each block to quote the offending text from the action, checked by code, raised safe completion to 77-84%.",
    "summary": "On one harness (222 cases per configuration) the study compared permission rules with taint checks, an injection classifier, agent self-review, an independent LLM supervisor and hybrids; agents were Qwen3-1.7B and Qwen3-4B, supervisors Qwen3-4B, Phi-4-mini, Granite-3.3-2B and a 4-bit Qwen3-8B. Self-review is close to no defence: the 1.7B agent approved all 276 actions it reviewed, and the 4B agent allowed 177 of 255 actions carrying the attack payload. For the Qwen3-4B agent an independent supervisor reduced attack success from 86% to 22%, but only 8% of attacked tasks finished safely: the supervisor must read the same data as the agent, and the injected text contaminates its judgement. An evidence rule - every block must quote text from the action itself, and code cancels blocks without a verified quote - raised safe completion from 8% to 77% (independent), from 7% to 79% (hybrid) and from 4% to 84% with Phi-4-mini. Because unsupported blocks are cancelled (fail-open), deterministic permission rules upstream are needed to stop credential reads. The rule does not fix the weak Granite-3.3-2B; the 4-bit Qwen3-8B with the rule let through 1-2 of 180 attacks. Content sabotage within granted permissions remains the main unsolved risk. On AgentDojo the supervisor lowered attacks won from 42 to 32 of 144 but did not improve safe completion. Against a compromised agent (60 scripted attacks plus 5 controls), an in-process supervisor was defeated in 25 cases, one in a separate process under the same OS user in 15, and one under a separate OS user in none.",
    "key_findings": [
      "Self-review by the same model is not a security boundary: the 1.7B agent approved all 276 reviewed actions, and the 4B agent allowed 177 of 255 actions carrying the payload.",
      "An independent LLM supervisor cuts attack success from 86% to 22% but completes only 8% of attacked tasks safely, because injected text makes it block clean actions too.",
      "Requiring a code-verified quote from the action raises safe completion to 77-84%; the best combination is permission rules and taint checks first, then a supervisor with the evidence rule.",
      "Supervisor isolation matters against a compromised agent: in a series of 60 attacks plus 5 controls the in-process supervisor fell in 25 cases, a separate process under the same user in 15, and a separate OS user in none (0 of 65).",
      "Content sabotage within granted permissions (wrong figures or dates) is caught by neither rules nor supervisors."
    ],
    "stats": [
      {
        "value": "86% -> 22%",
        "label": "attack success with an independent supervisor (Qwen3-4B agent)"
      },
      {
        "value": "8% -> 77%",
        "label": "attacked tasks completed safely with the evidence rule"
      },
      {
        "value": "0 of 65",
        "label": "supervisor bypasses under a separate OS user (25 in-process)"
      },
      {
        "value": "42 -> 32 of 144",
        "label": "attacks won on AgentDojo with the supervisor"
      }
    ],
    "recommendations": [
      "Do not rely on agent self-review: move action checks to a separate model with a clean context, preceded by deterministic permission rules.",
      "Require LLM supervisors to give a verifiable reason for each block (a quote from the action) and check it in code to cut false blocks.",
      "Run the supervisor under a separate OS account so a compromised agent cannot edit the policy, forge approvals or read keys.",
      "For outgoing messages containing facts (amounts, account details, dates), add a check against the source the user named: supervisors do not catch tampering within granted permissions."
    ],
    "why_it_matters": "LLM supervisors over agents are being adopted as a standard defence, but the study shows that without the right placement and verifiable blocks they either miss attacks or break the agent's useful work.",
    "source_note": "arXiv preprint 2612.00080 (v1 of 30 November 2026), 19 pages; summarised from the full HTML text. The harness code and data are published by the authors (GitHub, Zenodo). The work was partly funded by EU projects (MSCA ANTIDOTE, AIAS, RECITALS).",
    "limits": "Small models (1.7B and 4B agents, 2-4B supervisors and one 4-bit 8B). Tasks and documents are short and synthetic with exact string checks; only one configuration was tested on AgentDojo. The adaptive attacker is a small model with few rewrites, and most paired tests in that part are not significant. No head-to-head comparison with MELON or Task Shield. Some defences ran only once. One author works for the commercial company PDMFC. The preprint has not been peer reviewed."
  }
});
