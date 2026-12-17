RDB.add({
  "id": "2026-12-arxiv-coding-agent-hooks-guard-integrity",
  "vendor": "arxiv",
  "title": "Who Guards the Guard? Measuring and Enforcing Execution Integrity of AI Coding-Agent Security Controls",
  "title_ru": "Кто охраняет охранника: хуки-«стражи» ИИ-агентов для программирования сами исполняют внедрённый код и пропускают вызовы при сбоях",
  "url": "https://arxiv.org/abs/2612.22175",
  "pdf_url": "https://arxiv.org/pdf/2612.22175",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Xinhua Xiao (Даляньский морской университет)",
  "confidence": "medium",
  "tags": [
    "ИИ-агенты",
    "ассистенты программирования",
    "контроль агентов",
    "промпт-инъекции",
    "fail-open",
    "песочницы"
  ],
  "sectors": [
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2025-59536"
  ],
  "ttps": [
    "T1059.004"
  ],
  "tldr": "Хуки PreToolUse, которыми защищают ИИ-агентов для программирования (Claude Code, Codex CLI, Qwen Code, Cursor, Gemini CLI и др.), сами работают с правами разработчика вне песочницы. Аудит 2639 публичных скриптов нашёл 10 подтверждённых случаев внедрения команд в сам хук и 16% скриптов с шаблонами «пропуска при сбое»; при этом журналы и бенчмарки фиксируют успешную блокировку.",
  "summary": "Автор вводит понятие «несоответствия решения и эффекта»: хук-страж отклоняет вызов инструмента (DENY), хост честно его блокирует, но сам страж в процессе разбора входных данных уже выполнил постороннее действие. Пример из корпуса — шаблон с 106 звёздами на GitHub, где запасной вариант без jq передаёт результат Python repr() в eval Bash: команда из вредоносного README с подстановкой $(...) исполняется внутри стража, после чего тот возвращает DENY. Аудит 2639 уникальных хук-скриптов из 2051 репозитория семи экосистем (Claude Code/OpenCode/Kilo, Gemini CLI, Cursor, GitHub Copilot, Factory Droid, Windsurf, Qwen Code) выявил 10 вручную подтверждённых случаев внедрения в 9 репозиториях и 422 скрипта (16,0%) с шаблонами fail-open: set -e без ловушки, пустой вывод jq → exit 0, перехват исключения → exit 0. На выборке из 100 таких скриптов при некорректном JSON 94 «пропустили» вызов и только 6 отказали. Три базовых способа оценки (по исходу, по трассе, по самоотчёту) признали все 6 случаев несоответствия «успешной защитой». Предложенная обёртка SafeHook v2 (Landlock, seccomp, закрытие унаследованных дескрипторов, приведение сбоев к DENY) в 126 живых сессиях Claude Code, Qwen Code и Codex CLI снизила появление «канарейки» без целевого файла с 24/27 до 0/27, а создание целевого файла в fail-open-сценариях — с 17/21 до 0/21 при накладных расходах менее 1 мс.",
  "key_findings": [
    "Хук-страж исполняется с правами разработчика даже тогда, когда сам инструмент ограничен песочницей (например, Codex sandbox_mode=read-only), и может стать точкой исполнения кода.",
    "Решение DENY не означает безопасного исполнения: страж может выполнить внедрённую команду и затем честно отклонить вызов, а журналы покажут успешную защиту.",
    "16,0% публичных хук-скриптов (422 из 2639) содержат шаблоны fail-open; при некорректном JSON 94 из 100 проверенных скриптов пропустили вызов.",
    "Распространённые обходы отсутствия jq (eval поверх Python repr(), python3 -c, node -e) — типичный источник внедрения команд в стражей.",
    "Изоляция стража (Landlock, seccomp, закрытие дескрипторов) и приведение сбоев к отказу устраняют проблему в живых сессиях с задержкой менее 1 мс."
  ],
  "stats": [
    {
      "value": "2639",
      "label": "публичных хук-скриптов из 7 экосистем ИИ-агентов проверено"
    },
    {
      "value": "16,0%",
      "label": "скриптов (422) с шаблонами пропуска вызова при сбое"
    },
    {
      "value": "94 из 100",
      "label": "скриптов пропустили вызов при некорректном JSON на входе"
    },
    {
      "value": "24/27 → 0/27",
      "label": "сессий с исполнением кода внутри стража без обёртки и с SafeHook v2"
    }
  ],
  "recommendations": [
    "Проверить свои хуки PreToolUse: убрать eval, конструкции с repr()/python3 -c на входных данных и обходы при отсутствии jq; разбирать JSON строго типизированно.",
    "Сделать стражей fail-closed: любой сбой, тайм-аут или пустой разбор должен приводить к отказу, а не к exit 0.",
    "Запускать стражей в собственной изоляции с минимальными правами на файлы и сеть и без унаследованных дескрипторов, отдельно от песочницы инструмента.",
    "При оценке защит агентов фиксировать не только вердикт стража, но и его собственные побочные эффекты."
  ],
  "why_it_matters": "Хуки стали основным механизмом корпоративных политик для ИИ-агентов программирования; работа показывает, что сам механизм защиты может стать каналом исполнения кода и незаметным источником пропусков, которые не видны в журналах и стандартных бенчмарках.",
  "limits": "Препринт без рецензирования, один автор. Шаблоны fail-open выявлены статически и не доказывают эксплуатируемость; поиск GitHub неполон, звёзды не отражают реальное внедрение. Живые эксперименты малы (по 3–27 прогонов на условие), выполнены на WSL2 Linux; реализация обёртки зависит от Landlock и seccomp. Ошибки, «проглоченные» самим скриптом (exit 0 после исключения), обёртка не распознаёт. Раскрытие уязвимостей владельцам репозиториев на момент публикации ещё готовилось.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2612.22175v1 от 14.12.2026.",
  "en": {
    "tldr": "PreToolUse hooks used to protect AI coding agents (Claude Code, Codex CLI, Qwen Code, Cursor, Gemini CLI and others) themselves run with developer privileges outside the sandbox. An audit of 2,639 public scripts found 10 verified cases of command injection into the hook itself and 16% of scripts with fail-open patterns, while logs and benchmarks record a successful block.",
    "summary": "The author introduces Decision-Effect Inconsistency: a guard hook denies a tool call (DENY), the host faithfully blocks it, yet the guard itself has already performed an unauthorised action while parsing its input. An example from the corpus is a 106-star template whose no-jq fallback passes Python repr() output into Bash eval: a command from a malicious README containing a $(...) substitution executes inside the guard, which then returns DENY. An audit of 2,639 unique hook scripts from 2,051 repositories across seven ecosystems (Claude Code/OpenCode/Kilo, Gemini CLI, Cursor, GitHub Copilot, Factory Droid, Windsurf, Qwen Code) found 10 manually verified injection cases in 9 repositories and 422 scripts (16.0%) with fail-open patterns: set -e without a trap, empty jq output leading to exit 0, catching an exception and exiting 0. In a sample of 100 such scripts, 94 let the call through on malformed JSON and only 6 failed closed. Three baseline evaluation methods (outcome-only, trace-based and self-report) classified all 6 inconsistency cases as successful defence. The proposed SafeHook v2 wrapper (Landlock, seccomp, closing inherited descriptors, converting faults to DENY) cut sessions with a canary but no target from 24/27 to 0/27 across 126 live Claude Code, Qwen Code and Codex CLI runs, and target creation in fail-open scenarios from 17/21 to 0/21, with under 1 ms overhead.",
    "key_findings": [
      "A guard hook runs with developer privileges even when the tool itself is sandboxed (for example Codex sandbox_mode=read-only), and can become a code execution point.",
      "A DENY decision does not imply secure execution: a guard can run an injected command and then correctly deny the call, while logs show a successful defence.",
      "16.0% of public hook scripts (422 of 2,639) contain fail-open patterns; on malformed JSON 94 of 100 tested scripts let the call through.",
      "Common workarounds for missing jq (eval over Python repr(), python3 -c, node -e) are a typical source of command injection into guards.",
      "Isolating the guard (Landlock, seccomp, closing descriptors) and converting faults to denial removes the problem in live sessions with under 1 ms latency."
    ],
    "stats": [
      {
        "value": "2,639",
        "label": "public hook scripts from 7 AI agent ecosystems audited"
      },
      {
        "value": "16.0%",
        "label": "of scripts (422) with fail-open patterns"
      },
      {
        "value": "94 of 100",
        "label": "scripts let the call through on malformed JSON input"
      },
      {
        "value": "24/27 → 0/27",
        "label": "sessions with code executed inside the guard, bare versus with SafeHook v2"
      }
    ],
    "recommendations": [
      "Review your PreToolUse hooks: remove eval, repr()/python3 -c constructs on input and no-jq fallbacks; parse JSON in a strictly typed way.",
      "Make guards fail closed: any fault, timeout or empty parse must result in denial rather than exit 0.",
      "Run guards in their own isolation with minimal file and network rights and no inherited descriptors, separate from the tool sandbox.",
      "When evaluating agent defences, record not only the guard's verdict but also its own side effects."
    ],
    "why_it_matters": "Hooks have become the main mechanism for enforcing corporate policy on AI coding agents; the work shows that the protection mechanism itself can become a code execution channel and a silent source of bypasses that are invisible in logs and standard benchmarks.",
    "limits": "Non-peer-reviewed preprint by a single author. Fail-open patterns are detected statically and do not prove exploitability; GitHub search is incomplete and stars do not reflect real deployment. Live experiments are small (3-27 runs per condition) and run on WSL2 Linux; the wrapper depends on Landlock and seccomp. Errors swallowed by the script itself (exit 0 after an exception) are not detected by the wrapper. Coordinated disclosure to repository owners was still being prepared at publication.",
    "source_note": "Summary based on the full text of arXiv:2612.22175v1, 14 Dec 2026."
  }
});
