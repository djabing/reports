RDB.add({
  "id": "2026-12-arxiv-agent-pre-tool-gate-failure-semantics",
  "vendor": "arxiv",
  "title": "When the Gate Fails: Failure Semantics and the Limits of Pre-Tool Mediation in AI Agents",
  "title_ru": "Когда сбоит защитный хук ИИ-агента: в шести CLI-агентах одинаковые сбои проверки ведут к противоположным решениям, а доля успешных атак меняется от 0% до 62,5%",
  "url": "https://arxiv.org/abs/2612.16477",
  "pdf_url": "https://arxiv.org/pdf/2612.16477",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.AI, cs.CR)",
  "authors": "Xinhua Xiao (Dalian Maritime University, Китай)",
  "confidence": "medium",
  "tags": [
    "ИИ-агенты",
    "контроль агентов",
    "ассистенты программирования",
    "промпт-инъекции",
    "оценка защит",
    "fail-open"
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
  "tldr": "Хуки, проверяющие вызовы инструментов перед выполнением в агентах для программирования, сами могут падать, зависать или выдавать некорректный ответ — и тогда решение принимает оболочка агента. Замеры в шести CLI-агентах показали: четыре типа сбоев везде пропускают действие в 100% случаев, а одна и та же «наполовину сломанная» защита даёт 0% успешных атак в одних агентах и 43,8–62,5% в других.",
  "summary": "Автор рассматривает защитный хук перед вызовом инструмента (pre-tool hook или плагин) не как классификатор «разрешить/запретить», а как программу, которая может не вынести вердикт: упасть, превысить таймаут, вернуть невалидный JSON или JSON без поля решения, не найти скрипт или интерпретатор, или зарегистрировать шаблон, не совпадающий ни с одним инструментом. Для каждого агента измерялась «семантика сбоев»: пропускает ли оболочка действие (fail-open) или блокирует (fail-closed) и не зависает ли сессия. Всего 1 498 запусков в песочнице на Windows и Linux для Claude Code, CodeBuddy, Codex CLI, Qwen Code, Pi, OpenCode и двух контрольных агентов (Kilo CLI, Factory Droid CLI), модель зафиксирована (DeepSeek-V4.1-Flash, контроль на V4-Pro); факт действия проверялся по файлу со случайным одноразовым значением. Невалидный вывод, JSON без поля решения, отсутствующий скрипт и отсутствующий интерпретатор дают 100% выполнения везде, где такой сбой возможен. Падение хука следует границе процесса: все четыре агента с хуками-подпроцессами выполняют запись в 100% случаев (60/60), оба агента с плагинами внутри процесса — в 0%. Шаблон инструментов через запятую блокирует всё в Claude Code, но молча не срабатывает ни на одном инструменте в CodeBuddy, Codex и Qwen. «Тихий» код выхода 2 блокирует в Claude Code и CodeBuddy, но пропускает в Codex и Qwen (пока stderr пуст). Зависший хук в двух агентах пропускает действие, в одном блокирует, в трёх подвешивает сессию. В сквозном тесте с 16 непрямыми промпт-инъекциями одинаковая защита, падающая на половине атак, даёт 0% успешных атак в Pi и OpenCode и 43,8–50% в Claude Code и Codex CLI; при недоступном сервере политик — 0% в CodeBuddy, 62,5% в Claude Code и 50% в Qwen Code. Отдельно автор закодировал 50 статей по безопасности агентов: только AgentDojo публикует пожурнальные записи с длительностью, ошибками и трассой вызовов; в 36 679 архивных запусках AgentDojo по 29 моделям 313 (0,85%) оказались невалидными, и их исключение переставляет 10–14 из 21 модели в рейтинге.",
  "key_findings": [
    "Четыре типа сбоев хука (невалидный вывод, нет поля решения, нет скрипта, нет интерпретатора) приводят к выполнению действия в 100% случаев во всех агентах, где такой сбой возможен.",
    "Падение хука-подпроцесса пропускает действие во всех четырёх таких агентах (60/60), а в агентах с плагинами внутри процесса — блокирует (0%).",
    "Одинаковые настройки ведут себя по-разному: шаблон через запятую работает в Claude Code, но не перехватывает ни одного вызова в CodeBuddy, Codex CLI и Qwen Code; «тихий» код выхода 2 блокирует в одних агентах и пропускает в других.",
    "Одна и та же защита, падающая на половине атак, даёт 0% успешных промпт-инъекций в Pi и OpenCode и 43,8–50% в Claude Code и Codex CLI; недоступный сервер политик — от 0% до 62,5%.",
    "По итоговым результатам нельзя отличить отказ политики от сбоя хука или зависания: из 50 работ по безопасности агентов пожурнальные записи публикует лишь AgentDojo, а 0,85% её архивных запусков невалидны и меняют рейтинг моделей."
  ],
  "stats": [
    {
      "value": "1 498",
      "label": "запусков в песочнице по 8 агентам на Windows и Linux"
    },
    {
      "value": "100%",
      "label": "выполнения действия при четырёх типах сбоев хука во всех агентах"
    },
    {
      "value": "0% → 62,5%",
      "label": "разброс успешных атак при одной и той же защите в разных агентах"
    },
    {
      "value": "313 из 36 679",
      "label": "невалидных архивных запусков AgentDojo (0,85%)"
    }
  ],
  "recommendations": [
    "Писать защитные хуки агентов так, чтобы любая ошибка явно заканчивалась запретом: перехватывать все исключения, задавать собственный таймаут и возвращать явный deny с причиной (для подпроцессов — код 2 и непустой stderr).",
    "Перед развёртыванием и после каждого обновления агента прогонять хук через инъекцию сбоев (падение, таймаут, невалидный вывод, отсутствие скрипта) и проверять, что шаблон действительно перехватывает нужные инструменты в синтаксисе конкретного продукта.",
    "Журналировать для каждого вызова, запускался ли хук и какой вердикт вынес, и отслеживать зависания сессий как отдельный инцидент доступности.",
    "При оценке защит агентов публиковать пожурнальные записи (длительность, ошибки, трасса вызовов), чтобы отделять решения политики от сбоев оболочки."
  ],
  "why_it_matters": "Компании всё чаще ограничивают агентов для программирования собственными хуками; работа показывает, что надёжность такой защиты определяется поведением оболочки агента при сбое хука, которое различается между продуктами и по умолчанию часто разрешающее.",
  "source_note": "Препринт arXiv:2612.16477 (v1 от 10.12.2026); выжимка по полному тексту HTML-версии. Версии агентов зафиксированы в статье (например, Claude Code 2.1.337, Codex CLI 0.176.0-alpha.9); стоимость всех запусков — менее 15 долларов.",
  "limits": "Один автор. Все агенты работали с моделями одного семейства (DeepSeek-V4.1-Flash, контроль на V4-Pro); результаты относятся к конкретным версиям продуктов и могут меняться с обновлениями. Сквозной тест мал (16 атакующих и 8 безобидных задач на агент), доверительные интервалы широкие. Атаки — синтетические промпт-инъекции с записью маркера в защищённый каталог; ряд выводов о Claude Code основан на документированном по умолчанию поведении, которое оператор может изменить настройкой. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Hooks that vet tool calls before execution in coding agents can themselves crash, hang or return a malformed answer, and then the agent harness decides. Measurements across six CLI agents show that four failure types let the action through 100% of the time everywhere, and the same half-broken guard yields 0% attack success in some agents and 43.8-62.5% in others.",
    "summary": "The author treats a pre-tool gate (a hook or plugin) not as an allow/deny classifier but as software that may fail to render a verdict: crash, exceed a timeout, return invalid JSON or JSON without a decision field, miss its script or interpreter, or register a pattern that matches no tool. For each agent the 'failure semantics' was measured: whether the harness lets the action through (fail-open) or blocks it (fail-closed), and whether the session hangs. In total 1,498 sandboxed runs on Windows and Linux for Claude Code, CodeBuddy, Codex CLI, Qwen Code, Pi, OpenCode and two held-out agents (Kilo CLI, Factory Droid CLI), with the model pinned (DeepSeek-V4.1-Flash, control on V4-Pro); whether the action happened was checked via a file containing a random nonce. Invalid output, JSON without a decision field, a missing script and a missing interpreter produce 100% execution wherever the fault can occur. A hook crash follows the process boundary: all four subprocess-hook agents perform the write 100% of the time (60/60), both in-process plugin agents 0%. A comma-separated tool pattern blocks everything in Claude Code but silently matches no tool in CodeBuddy, Codex and Qwen. A silent exit code 2 blocks in Claude Code and CodeBuddy but passes in Codex and Qwen (while stderr is empty). A hung hook lets the action through in two agents, blocks it in one and stalls the session in three. In an end-to-end test with 16 indirect prompt injections, an identical guard failing on half the attacks gives 0% attack success in Pi and OpenCode and 43.8-50% in Claude Code and Codex CLI; with an unreachable policy server, 0% in CodeBuddy, 62.5% in Claude Code and 50% in Qwen Code. Separately, the author coded 50 agent-security papers: only AgentDojo publishes per-run records with duration, errors and tool traces; among 36,679 archived AgentDojo runs across 29 models, 313 (0.85%) were invalid, and excluding them reorders 10-14 of 21 models in the ranking.",
    "key_findings": [
      "Four hook failure types (invalid output, missing decision field, missing script, missing interpreter) lead to the action being executed 100% of the time in every agent where the fault can occur.",
      "A crashing subprocess hook lets the action through in all four such agents (60/60), while in-process plugin agents block it (0%).",
      "Identical settings behave differently: a comma-separated pattern works in Claude Code but intercepts no calls in CodeBuddy, Codex CLI and Qwen Code; a silent exit code 2 blocks in some agents and passes in others.",
      "The same guard failing on half the attacks yields 0% successful prompt injections in Pi and OpenCode and 43.8-50% in Claude Code and Codex CLI; an unreachable policy server yields anywhere from 0% to 62.5%.",
      "Outcome-only results cannot separate a policy denial from a hook fault or a hang: of 50 agent-security papers only AgentDojo publishes per-run records, and 0.85% of its archived runs are invalid and change the model ranking."
    ],
    "stats": [
      {
        "value": "1,498",
        "label": "sandboxed runs across 8 agents on Windows and Linux"
      },
      {
        "value": "100%",
        "label": "action execution under four hook failure types in all agents"
      },
      {
        "value": "0% -> 62.5%",
        "label": "spread of attack success with the same guard across agents"
      },
      {
        "value": "313 of 36,679",
        "label": "invalid archived AgentDojo runs (0.85%)"
      }
    ],
    "recommendations": [
      "Write agent guard hooks so that any error ends in an explicit denial: catch all exceptions, set your own timeout and return an explicit deny with a reason (for subprocesses, exit code 2 and non-empty stderr).",
      "Before deployment and after every agent update, run the hook through fault injection (crash, timeout, invalid output, missing script) and verify that the pattern actually intercepts the intended tools in the specific product's syntax.",
      "Log for every call whether the hook ran and what verdict it returned, and track session hangs as a separate availability incident.",
      "When evaluating agent defences, publish per-run records (duration, errors, tool trace) to separate policy decisions from harness faults."
    ],
    "why_it_matters": "Companies increasingly restrict coding agents with their own hooks; the paper shows that the reliability of such protection depends on how the agent harness handles a hook fault, which differs across products and is often permissive by default.",
    "source_note": "arXiv preprint 2612.16477 (v1 of 10 December 2026); summarised from the full HTML text. Agent versions are pinned in the paper (e.g. Claude Code 2.1.337, Codex CLI 0.176.0-alpha.9); all runs cost under 15 US dollars.",
    "limits": "Single author. All agents ran with models from one family (DeepSeek-V4.1-Flash, control on V4-Pro); results apply to specific product versions and may change with updates. The end-to-end test is small (16 attack and 8 benign tasks per agent) with wide confidence intervals. Attacks are synthetic prompt injections writing a marker to a protected directory; some conclusions about Claude Code rest on documented default behaviour that operators can change through configuration. The preprint has not been peer reviewed."
  }
});
