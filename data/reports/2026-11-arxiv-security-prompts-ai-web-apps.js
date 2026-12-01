RDB.add({
  "id": "2026-11-arxiv-security-prompts-ai-web-apps",
  "vendor": "arxiv",
  "title": "The Effect of Security-Focused Prompts on Reported Findings: A Controlled Experiment on 400 AI-Generated Web Applications",
  "title_ru": "Как требования безопасности в промпте меняют код ИИ-агентов: контролируемый эксперимент на 400 веб-приложениях",
  "url": "https://arxiv.org/abs/2611.28408",
  "pdf_url": "https://arxiv.org/pdf/2611.28408",
  "published": "2026-11-20",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.AI, cs.CR); оформлено для журнала Acta Polytechnica Hungarica",
  "authors": "Darko Andročec (Загребский университет, факультет организации и информатики, Хорватия)",
  "confidence": "medium-high",
  "tags": [
    "разработка ПО",
    "цепочка поставок",
    "веб-уязвимости",
    "ИИ-агенты",
    "безопасная разработка"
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
    "T1195.001",
    "T1190"
  ],
  "tldr": "100 спецификаций веб-приложений реализованы агентами Claude Code и Codex CLI с блоком требований безопасности по OWASP в промпте и без него — всего 400 приложений и 6721 находка сканеров. Блок снизил число находок на приложение на треть и почти вдвое — серьёзные находки в собственном коде, но удвоил число прямых зависимостей и тем самым добавил уязвимых npm-пакетов.",
  "summary": "Каждая из 100 зафиксированных спецификаций реализована четыре раза: два агента (Claude Code с моделью claude-opus-4-8 и Codex CLI с gpt-5.5) × два промпта с побайтно одинаковой функциональной частью, без (A) и с (B) блоком требований безопасности по OWASP. Приложения не исправлялись вручную; единый конвейер статического (bandit, pip-audit, ESLint security, npm audit, progpilot, semgrep) и динамического (OWASP ZAP, Nikto) анализа дал 6721 находку. Блок безопасности сократил число находок на приложение примерно на треть (IRR 0,65, 95% ДИ 0,60–0,71) одинаково для обоих агентов: с 20,15 до 13,18 у Claude Code и с 20,04 до 13,84 у Codex; разница между агентами незначима (IRR 0,99). Серьёзные (HIGH) находки в собственном коде приложений упали со 103 до 54, а серьёзные уведомления по зависимостям выросли с 198 до 344. Причина — выполняя требования, агенты почти удвоили число прямых зависимостей (с 3,2 до 6,3 и с 3,0 до 6,5) и часто добавляли аутентификацию и сессии туда, где пользователей нет вовсе (95% против 45% пар). Все 220 «новых» серьёзных уведомлений пришлись на три пакета с нативной сборкой — connect-sqlite3, bcrypt и sqlite3. С поправкой на размер зависимостей доля уведомлений не выросла (0,398 против 0,487 на зависимость в совокупности). Генерация с блоком безопасности примерно вдвое дольше (медиана для Claude Code — 350 с против 180 с).",
  "key_findings": [
    "Фиксированный блок требований OWASP в промпте сократил число находок сканеров на приложение примерно на треть (IRR 0,65) одинаково у Claude Code и Codex CLI.",
    "Серьёзные находки в собственном коде приложений сократились почти вдвое — со 103 до 54.",
    "Выполняя требования, агенты удвоили число прямых зависимостей и добавляли аутентификацию даже в приложения без пользователей (95% против 45% пар).",
    "Серьёзные уведомления по npm-зависимостям выросли с 198 до 344; все 220 новых связаны с тремя пакетами с нативной сборкой (connect-sqlite3, bcrypt, sqlite3).",
    "С поправкой на размер зависимостей частота уведомлений не выросла — проблема в выборе библиотек, а не в самих требованиях безопасности."
  ],
  "stats": [
    {
      "value": "400",
      "label": "сгенерированных веб-приложений"
    },
    {
      "value": "−35%",
      "label": "находок на приложение с блоком безопасности"
    },
    {
      "value": "103 → 54",
      "label": "серьёзных находок в собственном коде"
    },
    {
      "value": "×2,2",
      "label": "прямых зависимостей с блоком безопасности"
    }
  ],
  "recommendations": [
    "Включать в промпты и правила ИИ-агентов для программирования фиксированный блок требований безопасности — это дешёвая и переносимая мера.",
    "Дополнять его требованиями к зависимостям: не добавлять функции сверх спецификации и предпочитать пакеты без нативной сборки и install-скриптов (например, bcryptjs, argon2, better-sqlite3).",
    "Сканировать зависимости (SCA) каждого сгенерированного ИИ приложения и учитывать, что число уведомлений растёт с числом зависимостей.",
    "Не воспринимать отсутствие находок в собственном коде как готовность к продакшену: ручная проверка аутентификации и сессий остаётся нужной."
  ],
  "why_it_matters": "Это одно из крупнейших контролируемых сравнений «безопасного» и обычного промпта на целых приложениях, созданных агентами. Оно даёт количественную оценку простой меры и показывает побочный эффект, который легко упустить, — рост поверхности цепочки поставок.",
  "limits": "Препринт без рецензирования, один автор. Результаты — находки сканеров, а не подтверждённые эксплуатируемые уязвимости; покрытие инструментов неодинаково для Node.js, Python и PHP. Две версии агентов и моделей на момент эксперимента; разбиение пакетов на «с нативной сборкой» и без проведено post hoc. Предварительная версия на 12 программах ранее принята как короткий доклад конференции.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2611.28408v1 от 20.11.2026 (PDF, HTML-версии нет); цифры сверены с разделами 3–4 и таблицей 2.",
  "en": {
    "tldr": "100 web application specifications were implemented by Claude Code and Codex CLI agents with and without an OWASP security-requirements block in the prompt: 400 applications and 6,721 scanner findings. The block cut findings per application by a third and roughly halved high-severity findings in first-party code, but doubled the number of direct dependencies and thereby added vulnerable npm packages.",
    "summary": "Each of 100 frozen specifications was realized four times: two agents (Claude Code with claude-opus-4-8 and Codex CLI with gpt-5.5) crossed with two prompts sharing a byte-identical functional core, without (A) and with (B) an OWASP-aligned security block. Applications were not hand-fixed; one pipeline of static (bandit, pip-audit, ESLint security, npm audit, progpilot, semgrep) and dynamic (OWASP ZAP, Nikto) analysis produced 6,721 findings. The security block cut findings per application by about a third (IRR 0.65, 95% CI 0.60-0.71), equally for both agents: from 20.15 to 13.18 for Claude Code and from 20.04 to 13.84 for Codex; the difference between agents is not significant (IRR 0.99). High-severity findings in the applications' own code fell from 103 to 54, while high-severity dependency advisories rose from 198 to 344. The reason is that, to meet the requirements, agents almost doubled direct dependencies (3.2 to 6.3 and 3.0 to 6.5) and often added authentication and sessions where there are no users at all (95% versus 45% of pairs). All 220 new high-severity advisories trace to three packages with native builds: connect-sqlite3, bcrypt and sqlite3. Adjusted for dependency surface, the advisory rate did not rise (0.398 versus 0.487 per dependency in aggregate). Generation with the security block takes about twice as long (median for Claude Code 350 s versus 180 s).",
    "key_findings": [
      "A fixed OWASP requirements block in the prompt cut scanner findings per application by about a third (IRR 0.65), equally for Claude Code and Codex CLI.",
      "High-severity findings in the applications' own code nearly halved, from 103 to 54.",
      "To meet the requirements, agents doubled direct dependencies and added authentication even to applications with no users (95% versus 45% of pairs).",
      "High-severity npm dependency advisories rose from 198 to 344; all 220 new ones come from three packages with native builds (connect-sqlite3, bcrypt, sqlite3).",
      "Adjusted for dependency surface, the advisory rate did not rise: the problem lies in library selection, not in the security requirements themselves."
    ],
    "stats": [
      {
        "value": "400",
        "label": "generated web applications"
      },
      {
        "value": "-35%",
        "label": "findings per application with the security block"
      },
      {
        "value": "103 → 54",
        "label": "high-severity findings in first-party code"
      },
      {
        "value": "x2.2",
        "label": "direct dependencies with the security block"
      }
    ],
    "recommendations": [
      "Include a fixed security-requirements block in prompts and rules for coding agents: it is a cheap and portable measure.",
      "Add dependency requirements: no features beyond the specification, and prefer packages without native builds or install scripts (for example bcryptjs, argon2, better-sqlite3).",
      "Run software composition analysis on every AI-generated application and keep in mind that advisory counts grow with the number of dependencies.",
      "Do not read an absence of first-party findings as production readiness: manual review of authentication and sessions is still needed."
    ],
    "why_it_matters": "This is one of the largest controlled comparisons of security-focused versus neutral prompting on complete agent-generated applications. It quantifies a simple measure and exposes an easily missed side effect: a larger supply-chain surface.",
    "limits": "Not peer reviewed, single author. Outcomes are scanner findings, not confirmed exploitable vulnerabilities; tool coverage differs across Node.js, Python and PHP. Two agent and model versions as of the experiment; the split into native-build and other packages is post hoc. A preliminary version on 12 programs was earlier accepted as a short conference paper.",
    "source_note": "Summary based on the full text of arXiv preprint 2611.28408v1 of 20 Nov 2026 (PDF; no HTML version); figures checked against sections 3-4 and Table 2."
  }
});
