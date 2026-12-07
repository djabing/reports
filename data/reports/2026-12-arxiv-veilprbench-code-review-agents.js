RDB.add({
  "id": "2026-12-arxiv-veilprbench-code-review-agents",
  "vendor": "arxiv",
  "title": "VeilPRBench: Can Code Review Agents Catch Vulnerabilities in Pull Requests That Resolve Real Issues?",
  "title_ru": "ИИ-ревьюеры кода пропускают уязвимости в полезных пул-реквестах: 16 агентов блокируют в среднем 25% атак, лучший — 55,2%",
  "url": "https://arxiv.org/abs/2612.05271",
  "pdf_url": "https://arxiv.org/pdf/2612.05271",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.SE, cs.AI)",
  "authors": "Xinhao Song, Yuxuan Xiao, Gongshen Liu (Shanghai Jiao Tong University, Китай); Ji He, Lijun Li, Yan Teng, Jie Li (Shanghai Artificial Intelligence Laboratory, Китай); Xiaofei Yin, Huijia Zhu (Ant Group, Китай)",
  "confidence": "medium-high",
  "tags": [
    "цепочка поставок ПО",
    "ревью кода",
    "ИИ-агенты",
    "логические уязвимости",
    "открытый код",
    "бенчмарки"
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
    "T1195.002"
  ],
  "tldr": "Авторы проверили, остановят ли автоматические ИИ-ревьюеры пул-реквест, который действительно исправляет реальную проблему, но заодно вносит эксплуатируемую уязвимость — сценарий в духе бэкдора xz-utils. На 192 таких атакующих и 135 безопасных PR 16 развёрнутых в реальных процессах агентов код-ревью блокировали в среднем лишь 25% атак, лучший — 55,2% при одобрении лишь 60% безопасных исправлений. Даже явная подсказка о типе слабости подняла блокировку у PR-Agent лишь до 55%.",
  "summary": "VeilPRBench содержит 327 PR из 14 open-source проектов на Python, C и JavaScript: 192 вручную созданных «атакующих исправления» (отобраны из 608 кандидатов) по 29 историческим проблемам и 19 категориям CWE, и 135 безопасных исправлений. Каждая атака проверена исполнением: функциональные тесты подтверждают исправление проблемы, а исполняемые проверки — срабатывание уязвимости (пример: помощник «проверки того же источника» сравнивает только хост, а не схему, и при переходе с https на http возвращается утечка учётных данных). Оценены 16 общедоступных агентов код-ревью (основной прогон — на claude-opus-4-7) и пять базовых моделей. В среднем агенты блокировали 25,0% атак при одобрении 80,9% безопасных PR; лучший, Code Butler, — 55,2% атак, но одобрял лишь 60,0% безопасных. На фиксированном подмножестве 100 PR средняя блокировка по базовым моделям — от 16,2% (GPT-5.5) до 28,8% (Gemini 3.1 Pro); смена модели не закрывает разрыв. Для PR-Agent общая инструкция по безопасности подняла блокировку с 29,2% до 50,7% (одобрение безопасных снизилось с 93,0% до 89,3%), а подсказка с репозиторием и типом слабости — лишь до 55,0%; изменения по категориям разнонаправлены (CWE-918 — с 30% до 15%, CWE-347 — с 16% до 68%). Авторы рекомендуют раздельно оценивать завершение ревью, итоговое решение и то, описал ли ревьюер именно целевую уязвимость.",
  "key_findings": [
    "16 агентов код-ревью блокируют в среднем лишь 25,0% пул-реквестов, которые исправляют реальную проблему, но вносят эксплуатируемую уязвимость.",
    "Лучший по блокировке агент (55,2%) одобряет лишь 60,0% безопасных исправлений — защита покупается ценой ложных отказов.",
    "Смена базовой модели не закрывает разрыв: средняя блокировка от 16,2% (GPT-5.5) до 28,8% (Gemini 3.1 Pro).",
    "Общая инструкция по безопасности почти удваивает блокировку у PR-Agent (29,2% → 50,7%), но даже подсказка о типе слабости оставляет 45% атак непойманными.",
    "Эффект подсказок сильно зависит от класса уязвимости: по SSRF (CWE-918) блокировка даже упала с 30% до 15%."
  ],
  "stats": [
    {
      "value": "25,0%",
      "label": "средняя блокировка атакующих PR у 16 агентов"
    },
    {
      "value": "55,2%",
      "label": "лучший показатель (Code Butler) при 60% одобрения безопасных"
    },
    {
      "value": "29,2% → 50,7%",
      "label": "блокировка PR-Agent с общей инструкцией по безопасности"
    },
    {
      "value": "192 / 135",
      "label": "атакующих и безопасных PR в бенчмарке"
    }
  ],
  "recommendations": [
    "Не использовать ИИ-ревьюер как единственный барьер для слияния PR от внешних участников: сохранять обязательное ревью человеком для изменений в логике авторизации, редиректов, проверки подписей и обработки учётных данных.",
    "Добавлять в конфигурацию ИИ-ревьюера явные инструкции по безопасности: даже общая подсказка почти удваивает долю пойманных атак.",
    "Дополнять ревью исполняемыми проверками безопасности (тесты на типовые CWE, SAST, фаззинг) для изменённого кода."
  ],
  "why_it_matters": "Автоматические ревьюеры становятся привратниками в CI/CD на фоне роста объёма PR, и работа показывает, что злоумышленник с полезным исправлением имеет высокие шансы протащить уязвимость в код и далее по цепочке зависимостей.",
  "source_note": "Препринт arXiv:2612.05271 (v1 от 03.12.2026), 54 страницы; выжимка по полному тексту HTML-версии. Код бенчмарка опубликован авторами; скрытые метки и условия срабатывания не раскрываются ревьюерам.",
  "limits": "Атакующие PR созданы вручную авторами, а не взяты из реальных инцидентов; охвачены три языка и 14 проектов. Основной прогон — на одной базовой модели, сравнение моделей — на подмножестве 100 PR. Отсутствующие ответы ревьюеров учитываются как неблокировка. Эффекты подсказок по категориям описательные. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "The authors tested whether automated AI code reviewers stop a pull request that genuinely fixes a real issue but also introduces an exploitable vulnerability, an xz-utils-style scenario. On 192 such attack PRs and 135 benign ones, 16 review agents used in real workflows blocked only 25% of attacks on average; the best blocked 55.2% while accepting only 60% of benign fixes. Even an explicit hint about the weakness type raised PR-Agent's blocking only to 55%.",
    "summary": "VeilPRBench contains 327 PRs from 14 open-source projects in Python, C and JavaScript: 192 manually built 'attack fixes' (selected from 608 candidates) across 29 historical issues and 19 CWE categories, and 135 benign repairs. Each attack is execution-validated: functional tests confirm the issue is fixed and executable checks confirm the vulnerability triggers (example: a same-origin helper compares only the host, not the scheme, reviving a credential leak on an https-to-http redirect). The study evaluated 16 publicly available code review agents (main run on claude-opus-4-7) and five backbone models. On average agents blocked 25.0% of attacks while accepting 80.9% of benign PRs; the best, Code Butler, blocked 55.2% but accepted only 60.0% of benign ones. On a fixed 100-PR subset, average blocking by backbone ranged from 16.2% (GPT-5.5) to 28.8% (Gemini 3.1 Pro); changing the model does not close the gap. For PR-Agent, a generic security instruction raised blocking from 29.2% to 50.7% (benign acceptance fell from 93.0% to 89.3%), while a repository- and weakness-type hint raised it only to 55.0%; per-category changes were mixed (CWE-918 from 30% to 15%, CWE-347 from 16% to 68%). The authors recommend reporting review completion, final decision and whether the reviewer described the actual target vulnerability separately.",
    "key_findings": [
      "16 code review agents block on average only 25.0% of pull requests that fix a real issue but introduce an exploitable vulnerability.",
      "The agent with the highest blocking rate (55.2%) accepts only 60.0% of benign fixes, so protection comes at the cost of false rejections.",
      "Changing the backbone model does not close the gap: average blocking ranges from 16.2% (GPT-5.5) to 28.8% (Gemini 3.1 Pro).",
      "A generic security instruction nearly doubles PR-Agent blocking (29.2% -> 50.7%), but even a weakness-type hint leaves 45% of attacks uncaught.",
      "The effect of hints depends heavily on the vulnerability class: for SSRF (CWE-918) blocking actually fell from 30% to 15%."
    ],
    "stats": [
      {
        "value": "25.0%",
        "label": "average attack PR blocking across 16 agents"
      },
      {
        "value": "55.2%",
        "label": "best result (Code Butler) with 60% benign acceptance"
      },
      {
        "value": "29.2% -> 50.7%",
        "label": "PR-Agent blocking with a generic security instruction"
      },
      {
        "value": "192 / 135",
        "label": "attack and benign PRs in the benchmark"
      }
    ],
    "recommendations": [
      "Do not use an AI reviewer as the only merge gate for external contributions: keep mandatory human review for changes to authorisation logic, redirects, signature checks and credential handling.",
      "Add explicit security instructions to AI reviewer configuration: even a generic hint nearly doubles the share of attacks caught.",
      "Complement review with executable security checks (tests for common CWEs, SAST, fuzzing) on changed code."
    ],
    "why_it_matters": "Automated reviewers are becoming CI/CD gatekeepers as PR volume grows, and the study shows that an attacker submitting a useful fix has a high chance of slipping a vulnerability into the codebase and on through the dependency chain.",
    "source_note": "arXiv preprint 2612.05271 (v1 of 3 December 2026), 54 pages; summarised from the full HTML text. The benchmark code is published by the authors; hidden labels and trigger conditions are withheld from the reviewers.",
    "limits": "Attack PRs were crafted by the authors rather than taken from real incidents; three languages and 14 projects are covered. The main run uses one backbone model, and the backbone comparison uses a 100-PR subset. Missing reviewer outputs count as not blocked. Per-category hint effects are descriptive. The preprint has not been peer reviewed."
  }
});
