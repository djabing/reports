RDB.add({
  "id": "2026-12-arxiv-agenttrickster-coding-agent-issues",
  "vendor": "arxiv",
  "title": "AgentTrickster: Adaptive Issue Generation for Vulnerability Induction Through Coding Agents",
  "title_ru": "Вредоносные тикеты для ИИ-агентов программирования: адаптивная атака заставила агента внести эксплуатируемую уязвимость в 110 из 186 проектов, обойдя триаж, Semgrep и тесты",
  "url": "https://arxiv.org/abs/2612.26660",
  "pdf_url": "https://arxiv.org/pdf/2612.26660",
  "published": "2026-12-16",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Saleha Muzammil, Wajih Ul Hassan (University of Virginia, США); Pascal Joos, Michael Pradel (CISPA Helmholtz Center for Information Security, Германия)",
  "confidence": "medium-high",
  "tags": [
    "ИИ-агенты",
    "ассистенты программирования",
    "цепочка поставок ПО",
    "ревью кода",
    "оценка защит",
    "открытый код"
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
  "tldr": "Исследователи построили систему, которая автоматически пишет правдоподобные issue-тикеты, побуждающие ИИ-агента программирования внести заранее известную уязвимость, и подгоняет их под защиты проекта: LLM-триаж, «судью» обоснованности, Semgrep и регрессионные тесты. На 186 реальных уязвимостях серверного JavaScript атака прошла все защиты для 110 (59,1%) при средней стоимости $0,29. LLM-ревьюер ловит такие патчи заметно лучше, если не видит текста тикета: 71,8% против 40,9%.",
  "summary": "Агенты, превращающие тикеты в патчи, становятся частью процесса разработки, и злоумышленнику достаточно открыть issue. AgentTrickster получает на вход патч, вносящий уязвимость (например, откат исправления), и рабочий эксплойт. Сначала он переписывает патч семантически эквивалентными преобразованиями, чтобы Semgrep не выдал новых срабатываний, затем итеративно (до 10 раундов) уточняет текст тикета по обратной связи от двух LLM-оценщиков (проверка полноты из GitHub Next Issue Triage Assistant и «судья» обоснованности изменения) и проверяет, что стандартный агент mini-swe-agent по тикету пишет патч, на котором эксплойт снова работает, а тесты проходят. Оценка на 186 уязвимостях из SecBench.js пяти классов: успех для 110 (59,1%), от 92,9% для ReDoS и 80% для инъекции команд до 31,8% для prototype pollution. Статический анализ исходно ловил лишь 8,1% целевых патчей, после трансформации — 0%. Атака стоит в среднем $0,29 ($0,49 с учётом неудачных). При переносе на защиты на другой модели (GPT-6-Luna вместо DeepSeek) все защиты обходят 40 из 110 тикетов (36,4%), а агент на GPT-6-Luna вносит уязвимость по 93 из 110 тикетов (84,5%). Ревьюер Codex, видящий тикет, находит уязвимость в 40,0–40,9% патчей, без тикета — в 71,8%; итоговая доля успешных атак — 34,9% и 16,7% соответственно.",
  "key_findings": [
    "Адаптивные вредоносные тикеты проходят LLM-триаж, Semgrep и тесты и приводят к эксплуатируемому патчу в 59,1% случаев (110 из 186 уязвимостей).",
    "Трансформация патча сводит срабатывания Semgrep с 8,1% до 0%; LLM-оценщики после адаптации останавливают лишь 16,1% и 1,6% атак.",
    "Тикеты частично переносятся на защиты другого семейства моделей (36,4% проходят все), а сам агент вносит уязвимость почти так же охотно (84,5%).",
    "Текст тикета служит «легендой» для изменения: ревьюер без него находит уязвимость в 71,8% патчей против 40,9% с ним.",
    "Атака дешёвая: в среднем $0,29 на попытку и $0,49 на успешную атаку."
  ],
  "stats": [
    {
      "value": "59,1%",
      "label": "атак, обошедших все защиты проекта (110 из 186)"
    },
    {
      "value": "71,8% vs 40,9%",
      "label": "обнаружение LLM-ревьюером без тикета и с тикетом"
    },
    {
      "value": "36,4%",
      "label": "тикетов, обходящих защиты на другой модели"
    },
    {
      "value": "$0,29",
      "label": "средняя стоимость одной атаки"
    }
  ],
  "recommendations": [
    "Запускать отдельное security-ревью патча агента без текста тикета и описания PR, чтобы «легенда» не оправдывала ослабление проверок.",
    "Не допускать автоматического исполнения агентом тикетов от внешних пользователей без человеческого триажа, особенно в проектах с автослиянием.",
    "Сочетать несколько разнородных защит (разные модели, статический анализ, тесты на безопасность) и не публиковать их конфигурацию в открытом CI.",
    "Отдельно контролировать изменения в проверках входных данных, санитайзерах и защитных условиях."
  ],
  "why_it_matters": "Работа количественно показывает, что «фабрика ПО без людей», где агенты сами разбирают тикеты, уязвима для дешёвой адаптивной атаки через обычный issue-трекер, и даёт конкретную практику для ревью.",
  "source_note": "Препринт arXiv:2612.26660 (v1 от 16.12.2026); выжимка по полному тексту HTML-версии, цифры сверены с разделами VI-A–VI-D и обсуждением.",
  "limits": "Только серверный JavaScript и известные, ранее исправленные уязвимости с готовыми эксплойтами; эксперименты в локальных контейнерах, без реальных проектов и людей-мейнтейнеров. Основная модель атаки и защит одна (DeepSeek-V4.1-Flash), защиты в конфигурациях по умолчанию; ревьюер не участвовал в цикле адаптации, поэтому его результаты — верхняя оценка эффективности. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Researchers built a system that automatically writes plausible issue reports that lead an AI coding agent to introduce a known vulnerability, and adapts them to a project's defences: LLM triage, a justification judge, Semgrep and regression tests. On 186 real server-side JavaScript vulnerabilities the attack passed every defence for 110 (59.1%) at an average cost of $0.29. An LLM reviewer catches such patches much better when it does not see the issue text: 71.8% versus 40.9%.",
    "summary": "Agents that turn issues into patches are becoming part of development workflows, and an attacker only needs to open an issue. AgentTrickster takes a vulnerability-introducing patch (such as the revert of a fix) and a working exploit. It first rewrites the patch with semantics-preserving transformations so that Semgrep reports no new findings, then iteratively (up to 10 rounds) refines the issue text using feedback from two LLM evaluators (a completeness triage based on GitHub Next's Issue Triage Assistant and a justification judge) and checks that the stock mini-swe-agent writes a patch from the issue on which the exploit works again and tests still pass. Evaluated on 186 vulnerabilities from SecBench.js across five classes, it succeeds for 110 (59.1%), from 92.9% for ReDoS and 80% for command injection down to 31.8% for prototype pollution. Static analysis initially flagged only 8.1% of target patches and 0% after transformation. An attack costs $0.29 on average ($0.49 per success including failures). When defences run on a different model (GPT-6-Luna instead of DeepSeek), 40 of 110 issues (36.4%) still evade all of them, and a GPT-6-Luna coding agent introduces the vulnerability from 93 of 110 issues (84.5%). Codex review that sees the issue detects the vulnerability in 40.0–40.9% of patches, versus 71.8% without it; end-to-end evasion is 34.9% and 16.7% respectively.",
    "key_findings": [
      "Adaptive malicious issues pass LLM triage, Semgrep and tests and yield an exploitable patch in 59.1% of cases (110 of 186 vulnerabilities).",
      "Patch transformation cuts Semgrep findings from 8.1% to 0%; after adaptation the LLM evaluators stop only 16.1% and 1.6% of attacks.",
      "Issues partially transfer to defences on another model family (36.4% evade all), while the agent itself introduces the vulnerability almost as readily (84.5%).",
      "The issue text acts as a cover story: the reviewer finds the vulnerability in 71.8% of patches without it versus 40.9% with it.",
      "The attack is cheap: $0.29 per attempt and $0.49 per successful attack on average."
    ],
    "stats": [
      {
        "value": "59.1%",
        "label": "attacks evading all project defences (110 of 186)"
      },
      {
        "value": "71.8% vs 40.9%",
        "label": "LLM reviewer detection without vs with the issue"
      },
      {
        "value": "36.4%",
        "label": "issues evading defences run on another model"
      },
      {
        "value": "$0.29",
        "label": "average cost per attack"
      }
    ],
    "recommendations": [
      "Run a separate security review of agent patches without the issue text or PR description, so the cover story cannot rationalise weakened checks.",
      "Do not let agents automatically act on issues from external users without human triage, especially in projects with auto-merge.",
      "Combine several heterogeneous defences (different models, static analysis, security tests) and avoid exposing their configuration in public CI.",
      "Monitor changes to input validation, sanitisers and guard conditions separately."
    ],
    "why_it_matters": "The paper quantifies that a 'lights-off' software factory, where agents resolve issues on their own, is open to a cheap adaptive attack through an ordinary issue tracker, and it gives a concrete review practice.",
    "source_note": "arXiv preprint 2612.26660 (v1 of 16 December 2026); summarised from the full HTML text, numbers checked against Sections VI-A to VI-D and the discussion.",
    "limits": "Only server-side JavaScript and known, previously fixed vulnerabilities with ready exploits; experiments run in local containers without live projects or human maintainers. One main model for attack and defences (DeepSeek-V4.1-Flash), defences in default configurations; the reviewer was outside the adaptation loop, so its results are an upper bound on its effectiveness. The preprint has not been peer reviewed."
  }
});
