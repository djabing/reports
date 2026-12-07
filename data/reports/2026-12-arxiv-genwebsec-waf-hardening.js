RDB.add({
  "id": "2026-12-arxiv-genwebsec-waf-hardening",
  "vendor": "arxiv",
  "title": "GenWebSec: Adaptive Web Application Firewall Hardening with Co-Evolving LLM Attack and Defense Agents",
  "title_ru": "LLM-агент обходит OWASP CRS в 78–99,6% случаев SQLi и XSS, а агент-защитник закрывает обходы 1–3 правилами на страницу",
  "url": "https://arxiv.org/abs/2612.04641",
  "pdf_url": "https://arxiv.org/pdf/2612.04641",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR, cs.AI)",
  "authors": "Vahid Babaey, Arun Ravindran (University of North Carolina at Charlotte, США)",
  "confidence": "medium-high",
  "tags": [
    "WAF",
    "веб-атаки",
    "SQL-инъекции",
    "XSS",
    "наступательный ИИ",
    "ИИ для защиты"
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
    "T1190",
    "T1059.007"
  ],
  "tldr": "LLM-агент (GPT-4.1-mini) сгенерировал рабочие SQL-инъекции и XSS, которые обходили ModSecurity с OWASP CRS 4.29.0 на уровне PL1 в 78,0–99,6% случаев; все подтверждённые обходы проходили и через Coraza и BunkerWeb с тем же набором правил. Агент-защитник в замкнутом цикле «атака — правило — новая атака» сводил защиту к 1–3 компактным правилам на страницу и блокировал 99,6–100% обходов при доле ложных срабатываний не выше 0,28%.",
  "summary": "Авторы построили замкнутый цикл, в котором LLM-агент атакующего генерирует полезные нагрузки SQLi и XSS, каждая проверяется реальным выполнением в приложении и прогоном через WAF, а LLM-агент защитника синтезирует правила ModSecurity. Правило принимается только после проверки покрытия атак и жёсткого лимита ложных срабатываний на легитимном трафике, после чего атакующий снова ищет обходы уже против обновлённой защиты. На шести собственных тестовых страницах за ModSecurity с OWASP CRS 4.29.0 (уровень паранойи PL1) 78,0–99,6% работоспособных нагрузок обходили CRS. Повышение до PL2 блокировало 100% SQLi и 98,8% XSS из этих обходов, но отвергало 10,5% легитимных запросов корпуса CSIC 2012 против 0,072% на PL1. Групповой синтез правил сократил медианное число правил со 93,5–297 (по правилу на нагрузку) до 1–3 на страницу при блокировке 99,6–100% обходов; контроль со случайной группировкой показал, что компактность даёт именно проверка покрытия при приёме правила, а не кластеризация. В адаптивном режиме атакующий находил новые обходы после обновления в 19 из 60 прогонов, но итоговый набор сходился к медиане в одно правило, блокировал 2420 из 2421 обходов, а добавленные ложные срабатывания не превышали 0,28%. Замороженные правила блокировали 96,3–100% атак, сгенерированных другой моделью (Claude Opus 4.7), и без изменений переносились на bWAPP и OWASP Juice Shop (атаки Llama 4 Maverick): 89,4–94,9% обходов SQLi и 97,6–97,7% XSS без новых ложных срабатываний на внешнем легитимном трафике. Промпты атакующего агента авторы не публикуют.",
  "key_findings": [
    "Стандартная конфигурация OWASP CRS 4.29.0 на PL1 пропускала 78,0–99,6% работоспособных SQLi- и XSS-нагрузок, сгенерированных недорогой LLM; обходы переносились на Coraza и BunkerWeb с тем же набором правил.",
    "Повышение уровня паранойи до PL2 почти закрывает эти обходы, но отклоняет 10,5% легитимных запросов вместо 0,072% — дорогой для продакшна компромисс.",
    "Проверка покрытия при приёме правила, а не кластеризация атак, позволяет держать набор правил компактным: 1–3 правила на страницу вместо 93,5–297.",
    "В адаптивном цикле правила блокировали 2420 из 2421 обходов, найденных атакующим; добавленные ложные срабатывания — не выше 0,28%.",
    "Правила, выученные против одной модели, блокировали 96,3–100% атак другой LLM и 89,4–97,7% обходов на независимых приложениях; на одном прогоне в bWAPP было замечено слишком широкое правило."
  ],
  "stats": [
    {
      "value": "78,0–99,6%",
      "label": "работоспособных нагрузок обходили OWASP CRS 4.29.0 на PL1"
    },
    {
      "value": "10,5%",
      "label": "легитимных запросов отклоняет CRS на PL2 (0,072% на PL1)"
    },
    {
      "value": "2420 из 2421",
      "label": "обходов заблокировано в адаптивном цикле"
    },
    {
      "value": "1–3",
      "label": "правила на страницу вместо 93,5–297 при поштучном синтезе"
    }
  ],
  "recommendations": [
    "Не считать стандартный OWASP CRS на PL1 достаточной защитой от SQLi и XSS: регулярно проверять WAF генерируемыми LLM нагрузками с подтверждением выполнения на стенде.",
    "Добавлять сгенерированные правила только после проверки на собственном легитимном трафике и сначала в режиме логирования (shadow mode), пока CRS продолжает блокировать.",
    "Рассматривать правила WAF как компенсирующую меру и параллельно исправлять уязвимый код (параметризованные запросы, экранирование вывода)."
  ],
  "why_it_matters": "LLM удешевляют подбор обходов WAF, и статичные наборы правил отстают; работа показывает и масштаб проблемы для самого распространённого открытого набора правил, и рабочую схему автоматического усиления без раздувания правил.",
  "source_note": "Препринт arXiv:2612.04641 (v1 от 02.12.2026); выжимка по полному тексту HTML-версии. Атакующий и защитник — GPT-4.1-mini, для проверки переноса — Claude Opus 4.7 и Llama 4 Maverick. Промпты защитника и процесс усиления выложены авторами; промпты атакующего не публикуются по этическим соображениям.",
  "limits": "Только два класса уязвимостей (SQLi, XSS), шесть собственных тестовых страниц и два внешних приложения; только WAF с поддержкой CRS. Сходимость и отсутствие ложных срабатываний — эмпирические свойства в пределах бюджета поиска и использованных корпусов легитимного трафика. Кластеризация по расстоянию Левенштейна не отражает семантику атак. Результаты могут меняться с другими моделями и промптами. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "An LLM agent (GPT-4.1-mini) generated working SQL injection and XSS payloads that bypassed ModSecurity with OWASP CRS 4.29.0 at paranoia level 1 in 78.0-99.6% of cases; every confirmed bypass also evaded Coraza and BunkerWeb with the same ruleset. A defender agent in a closed attack-rule-attack loop reduced the defence to 1-3 compact rules per page, blocking 99.6-100% of bypasses with added false positives of at most 0.28%.",
    "summary": "The authors built a closed loop in which an attacker LLM agent generates SQLi and XSS payloads, each validated by real execution in the application and replay through the WAF, while a defender LLM agent synthesises ModSecurity rules. A rule is admitted only after coverage checks and a strict false-positive bound on benign traffic, after which the attacker searches again against the updated defence. On six custom target pages behind ModSecurity with OWASP CRS 4.29.0 (paranoia level PL1), 78.0-99.6% of application-valid payloads bypassed CRS. Raising to PL2 blocked 100% of SQLi and 98.8% of XSS bypasses but rejected 10.5% of legitimate CSIC 2012 requests versus 0.072% at PL1. Grouped rule synthesis cut the median rule count from 93.5-297 (one rule per payload) to 1-3 per page while blocking 99.6-100% of bypasses; a random-grouping control showed that compactness comes from coverage-checked admission rather than clustering. In adaptive mode the attacker found post-update bypasses in 19 of 60 runs, yet the final ruleset converged to a median of one rule, blocked 2,420 of 2,421 bypasses and kept added false positives at or below 0.28%. Frozen rules blocked 96.3-100% of attacks generated by a different model (Claude Opus 4.7) and transferred unchanged to bWAPP and OWASP Juice Shop (Llama 4 Maverick attacks): 89.4-94.9% of SQLi and 97.6-97.7% of XSS bypasses with no added false positives on external benign traffic. The authors do not release the attacker prompts.",
    "key_findings": [
      "Default OWASP CRS 4.29.0 at PL1 let through 78.0-99.6% of working SQLi and XSS payloads generated by an inexpensive LLM; the bypasses carried over to Coraza and BunkerWeb with the same ruleset.",
      "Raising the paranoia level to PL2 nearly closes these bypasses but rejects 10.5% of legitimate requests instead of 0.072%, a costly trade-off in production.",
      "Coverage-checked rule admission, not attack clustering, keeps the ruleset compact: 1-3 rules per page instead of 93.5-297.",
      "In the adaptive loop the rules blocked 2,420 of 2,421 bypasses found by the attacker, with added false positives of at most 0.28%.",
      "Rules learned against one model blocked 96.3-100% of another LLM's attacks and 89.4-97.7% of bypasses on independent applications; one over-broad rule was observed in a bWAPP run."
    ],
    "stats": [
      {
        "value": "78.0-99.6%",
        "label": "of working payloads bypassed OWASP CRS 4.29.0 at PL1"
      },
      {
        "value": "10.5%",
        "label": "of legitimate requests rejected by CRS at PL2 (0.072% at PL1)"
      },
      {
        "value": "2,420 of 2,421",
        "label": "bypasses blocked in the adaptive loop"
      },
      {
        "value": "1-3",
        "label": "rules per page instead of 93.5-297 with per-payload synthesis"
      }
    ],
    "recommendations": [
      "Do not treat default OWASP CRS at PL1 as sufficient protection against SQLi and XSS: test WAFs regularly with LLM-generated payloads whose execution is confirmed on a staging target.",
      "Deploy generated rules only after testing against your own benign traffic, and first in shadow (log-only) mode while CRS keeps blocking.",
      "Treat WAF rules as a compensating control and fix the vulnerable code in parallel (parameterised queries, output encoding)."
    ],
    "why_it_matters": "LLMs make WAF bypass discovery cheap and static rulesets fall behind; the study shows both the scale of the problem for the most widely used open ruleset and a working scheme for automated hardening without rule bloat.",
    "source_note": "arXiv preprint 2612.04641 (v1 of 2 December 2026); summarised from the full HTML text. Attacker and defender are GPT-4.1-mini; Claude Opus 4.7 and Llama 4 Maverick were used for transfer tests. The authors release the defender prompts and hardening workflow; attacker prompts are withheld for ethical reasons.",
    "limits": "Only two vulnerability classes (SQLi, XSS), six custom target pages and two external applications; only CRS-compatible WAFs. Convergence and absence of false positives are empirical properties bounded by the search budget and the benign corpora used. Levenshtein-based clustering does not capture attack semantics. Results may vary with other models and prompts. The preprint has not been peer reviewed."
  }
});
