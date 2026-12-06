RDB.add({
  "id": "2026-12-anthropic-llm-logic-bug-discovery",
  "vendor": "anthropic",
  "title": "Finding logic bugs with LLMs",
  "title_ru": "Anthropic: агентное ревью кода с Claude находит логические уязвимости лучше фаззинга — 316 новых багов, уязвимости в macOS, Caliptra, eBPF и компиляторе Rust",
  "url": "https://www.anthropic.com/research/finding-logic-bugs",
  "pdf_url": "",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "tags": [
    "поиск уязвимостей",
    "логические уязвимости",
    "ИИ для защиты",
    "ревью кода",
    "ядро Linux",
    "открытый код"
  ],
  "sectors": [
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Anthropic сравнила четыре способа поиска логических уязвимостей с помощью LLM на наборе из 21 исторического бага (SQLite, zstd, brotli, image-png). Простое агентное ревью кода и «неформальные доказательства корректности» заметно обошли фаззинг и символьное исполнение с LLM; попутно найдено 316 уникальных багов и раскрыты уязвимости в macOS, Caliptra, верификаторе eBPF и компиляторе Rust.",
  "summary": "Логические уязвимости нарушают неявные инварианты программы и не ловятся санитайзерами, поэтому их поиск обычно ручной. В «слепом» режиме (инвариант не сообщается) агентное ревью в Claude Code переоткрыло 11 из 21 бага, неформальные доказательства — 8, а фаззинг с LLM-оракулом и символьное исполнение — ни одного. Когда инвариант задан, доказательства находят все 21, агентное ревью — 20, символьное исполнение — 13 (но почти всё — благодаря чтению кода моделью, движок подтвердил лишь 2), фаззинг — 1. По поколениям моделей в слепом агентном ревью: Claude Sonnet 4.5 — 1 баг, Opus 4.5 — 5, новые Opus — 9–13, Claude Mythos — 11–15; авторы отдельно проверили эффект запоминания багов из обучающих данных. Вне набора Claude Mythos 5.2 нашёл 241 баг, из них 216 логических (модели поколения 4.5 — 17–18). Всего найдено 316 уникальных багов в старых версиях целей: 189 уже исправлены или известны, остальные 127 передаются сопровождающим. На реальных целях: TOCTOU в обновлении прошивки корня доверия Caliptra (CVE-2026-11835) позволял исполнить непроверенную прошивку; в macOS DesktopServicesHelper (CVE-2026-43783) любой локальный пользователь мог стать владельцем незащищённых SIP файлов и получить root; доказательство типобезопасности Rust выявило несколько десятков ошибок компилятора; в верификаторе eBPF найдено более сотни ошибок корректности, одна из них — CVE-2026-98041.",
  "key_findings": [
    "Простота выигрывает: агентное ревью кода и неформальные доказательства корректности переоткрыли 11 и 8 из 21 бага вслепую, фаззинг и символьное исполнение с LLM — ноль.",
    "Если инвариант задан человеком, проверка гипотезы уже не проблема: найдено 20–21 из 21 бага; узкое место — способность модели самой сформулировать инвариант.",
    "Новые модели заметно сильнее: Claude Sonnet 4.5 — 1 баг вслепую, Claude Mythos 5.2 — 15; вне набора Mythos 5.2 нашёл 241 баг, из них 216 логических.",
    "Попутно найдено 316 уникальных багов; 127 ещё не известных передаются сопровождающим.",
    "Найдены и исправлены уязвимости в Caliptra (CVE-2026-11835, исполнение непроверенной прошивки) и macOS (CVE-2026-43783, повышение до root); в eBPF — более 100 ошибок верификатора."
  ],
  "stats": [
    {
      "value": "11 из 21",
      "label": "багов вслепую нашло агентное ревью кода"
    },
    {
      "value": "316",
      "label": "уникальных багов найдено попутно"
    },
    {
      "value": "216 из 241",
      "label": "логических багов у Claude Mythos 5.2 вне набора"
    },
    {
      "value": "100+",
      "label": "ошибок в верификаторе eBPF"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2026-11835",
    "CVE-2026-43783",
    "CVE-2026-98041"
  ],
  "ttps": [
    "T1068",
    "T1542"
  ],
  "recommendations": [
    "Прежде чем строить сложные конвейеры с фаззингом и символьным исполнением, применить к своему коду агентное ревью и неформальные доказательства корректности с LLM.",
    "Явно формулировать инварианты критичных компонентов (обновление прошивки, проверки прав привилегированных служб): с заданным инвариантом модели находят почти все нарушения.",
    "Проверять привилегированные вспомогательные службы и верификаторы на логические ошибки: защиты от повреждения памяти (PAC, MIE, санитайзеры) от них не спасают."
  ],
  "why_it_matters": "Логические уязвимости долго оставались слепой зоной автоматизированного поиска; исследование показывает, что LLM закрывают этот пробел и для защитников, и потенциально для атакующих, а значит, объём находимых ошибок в зрелом коде будет расти.",
  "source_note": "Выжимка по первоисточнику — исследовательскому блогу Anthropic (2 декабря 2026 года) и пересказу Help Net Security (4 декабря 2026 года). Исследование проведено разработчиком оцениваемых моделей; оценка на исторических багах частично подвержена эффекту запоминания, что авторы оговаривают.",
  "en": {
    "tldr": "Anthropic compared four ways of finding logic bugs with LLMs on a benchmark of 21 historical bugs (SQLite, zstd, brotli, image-png). Simple agentic code review and 'informal correctness proofs' clearly beat LLM-driven fuzzing and symbolic execution; the work also surfaced 316 unique bugs and disclosed flaws in macOS, Caliptra, the eBPF verifier and the Rust compiler.",
    "summary": "Logic bugs violate a program's implicit invariants and are not caught by sanitizers, so finding them is usually manual. In the blind setting (invariant not given), agentic review in Claude Code rediscovered 11 of 21 bugs, informal proofs 8, and LLM-oracle fuzzing and symbolic execution none. With the invariant supplied, proofs found all 21, agentic review 20, symbolic execution 13 (almost entirely thanks to the model reading code; the engine confirmed only 2) and fuzzing 1. Across model generations in blind agentic review, Claude Sonnet 4.5 found 1 bug, Opus 4.5 found 5, newer Opus models 9-13 and Claude Mythos models 11-15; the authors separately measured memorization of bugs from training data. Outside the benchmark, Claude Mythos 5.2 found 241 bugs, 216 of them logic bugs (versus 17-18 for 4.5-generation models). In total 316 unique bugs were found in outdated target versions: 189 are already fixed or known, and the remaining 127 are being reported to maintainers. On real targets: a TOCTOU in the firmware update flow of the Caliptra root of trust (CVE-2026-11835) allowed unverified firmware to run; in macOS DesktopServicesHelper (CVE-2026-43783) any local user could take ownership of files not protected by SIP and gain root; proving Rust type safety exposed several dozen compiler issues; and more than a hundred soundness bugs were found in the eBPF verifier, one of them CVE-2026-98041.",
    "key_findings": [
      "Simplicity wins: agentic code review and informal correctness proofs rediscovered 11 and 8 of 21 bugs blind, while LLM fuzzing and symbolic execution found none.",
      "When a human supplies the invariant, testing the hypothesis is no longer the problem (20-21 of 21 found); the bottleneck is the model forming the invariant itself.",
      "Newer models are much stronger: Claude Sonnet 4.5 found 1 bug blind, Claude Mythos 5.2 found 15; outside the benchmark Mythos 5.2 found 241 bugs, 216 of them logic bugs.",
      "316 unique bugs were found along the way; 127 previously unknown ones are being reported to maintainers.",
      "Flaws found and fixed in Caliptra (CVE-2026-11835, execution of unverified firmware) and macOS (CVE-2026-43783, escalation to root); over 100 eBPF verifier bugs."
    ],
    "stats": [
      {
        "value": "11 of 21",
        "label": "bugs found blind by agentic code review"
      },
      {
        "value": "316",
        "label": "unique bugs found along the way"
      },
      {
        "value": "216 of 241",
        "label": "logic bugs by Claude Mythos 5.2 outside the benchmark"
      },
      {
        "value": "100+",
        "label": "eBPF verifier bugs"
      }
    ],
    "recommendations": [
      "Before building complex fuzzing and symbolic execution pipelines, apply LLM agentic code review and informal correctness proofs to your own code.",
      "State the invariants of critical components explicitly (firmware update, permission checks in privileged services): given the invariant, models find nearly all violations.",
      "Review privileged helper services and verifiers for logic errors: memory-corruption defenses (PAC, MIE, sanitizers) do not protect against them."
    ],
    "why_it_matters": "Logic bugs have long been a blind spot for automated discovery; the study shows LLMs closing that gap for defenders and potentially attackers, so the volume of bugs found in mature code will keep growing.",
    "source_note": "Summary based on the primary source, the Anthropic research blog (2 December 2026), and Help Net Security coverage (4 December 2026). The study was conducted by the developer of the evaluated models; evaluation on historical bugs is partly exposed to memorization, which the authors acknowledge."
  }
});
