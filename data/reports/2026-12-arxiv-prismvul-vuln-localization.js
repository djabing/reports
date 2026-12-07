RDB.add({
  "id": "2026-12-arxiv-prismvul-vuln-localization",
  "vendor": "arxiv",
  "title": "An Empirical Study of Vulnerability Localization with Third-Party Reports",
  "title_ru": "LLM-агенты находят уязвимый код по сторонним отчётам об уязвимостях: до 86% Recall@5 на 6851 уязвимости из 831 open-source проекта",
  "url": "https://arxiv.org/abs/2612.00291",
  "pdf_url": "https://arxiv.org/pdf/2612.00291",
  "published": "2026-11-30",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.SE, cs.AI, cs.CR)",
  "authors": "Mingsheng Cai, Adriana Sejfia (University of Edinburgh, Великобритания), Joanna Cecilia da Silva Santos (University of Notre Dame, США)",
  "confidence": "medium-high",
  "tags": [
    "управление уязвимостями",
    "раскрытие уязвимостей",
    "открытый код",
    "ИИ для защиты",
    "наборы данных",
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
  "ttps": [],
  "tldr": "Сторонние отчёты об уязвимостях описывают симптомы, а не место в коде, и на локализацию и исправление уходит от 24 дней до 9 месяцев. На наборе PrismVul (6851 уязвимость из 831 проекта на 11 языках) LLM-агенты с историческими отчётами находят уязвимую функцию в топ-5 в 86,09% случаев и в 81,76% — на незнакомых проектах, заметно опережая статистические, ML-методы и поиск по коду. Описания из NVD могут заменить отсутствующие исторические отчёты почти без потерь.",
  "summary": "Авторы собрали PrismVul — 6851 запись из 831 open-source проекта на 11 языках, где каждый сторонний отчёт (баг-трекеры, Huntr, HackerOne и т. п.) связан с уязвимыми функциями; из обсуждений удалены «утечки» исправлений, а описания NVD переписаны без указаний на место в коде. Сравнивались статистические методы, ML, поиск по коду (плотные ретриверы с реранкерами) и LLM-агенты (GPT-5.6 Sol, Qwen3.7-Plus, DeepSeek-V4-Pro в mini-swe-agent), а также методы общей локализации багов Agentless и CoSIL. Для 88,67% тестовых записей уязвимые функции ранее в истории проекта не встречались, поэтому методы, опирающиеся на прошлые места, ограничены Recall@5 около 14%. Агенты достигают до 86,09% Recall@5 внутри проектов и 81,76% на незнакомых проектах (не менее 77,48% для всех агентов), против примерно 61% у лучшего ретривера с реранкером на незнакомых проектах; медианный проектный Recall@5 внутри проектов — около 95% у DeepSeek-V4-Pro против около 64% у ретривера Qwen3. Исторические отчёты повышают Recall@5 агентов до 7,17 п.п. и поиска по коду до 20,08 п.п.; замена их на очищенные описания NVD снижает результат агентов лишь на 2,09–3,05 п.п., но у дообученного ретривера — более чем на 27 п.п. Главная трудность — уязвимости, разнесённые по нескольким функциям и файлам: даже при найденной корневой функции полный набор функций для исправления в топ-10 находится лишь в 55,69% случаев. Проверка запоминания (модели получали только проект и CVE) дала лишь 0,46–6,71% Recall@5.",
  "key_findings": [
    "В 88,67% случаев уязвимость находится в функции, которая ранее в истории проекта не фигурировала, поэтому статистические и ML-методы на прошлых местах малоэффективны.",
    "LLM-агенты с историческими отчётами находят уязвимую функцию в топ-5 в 86,09% случаев и в 81,76% на незнакомых проектах, обходя Agentless и CoSIL.",
    "Очищенные описания NVD почти полностью заменяют исторические сторонние отчёты для агентов (потеря 2,09–3,05 п.п.), но не для поиска по коду.",
    "Разнесённые уязвимости остаются слабым местом: полный набор функций для исправления в топ-10 находится лишь в 55,69% случаев.",
    "Запоминание CVE моделями не объясняет результат: без отчёта Recall@5 — 0,46–6,71%."
  ],
  "stats": [
    {
      "value": "6851",
      "label": "уязвимостей из 831 проекта на 11 языках в PrismVul"
    },
    {
      "value": "86,09%",
      "label": "Recall@5 LLM-агентов внутри проектов"
    },
    {
      "value": "81,76%",
      "label": "Recall@5 на незнакомых проектах"
    },
    {
      "value": "55,69%",
      "label": "лучшая доля полностью найденных функций для исправления (топ-10)"
    }
  ],
  "recommendations": [
    "Использовать LLM-агентов для первичной локализации уязвимостей по входящим отчётам баг-баунти, чтобы сократить время до исправления.",
    "Сохранять и структурировать историю прошлых отчётов и исправлений: она заметно повышает точность агентов; при её отсутствии использовать описания NVD.",
    "Не считать найденную корневую функцию полным исправлением: проверять вызывающие и связанные функции, где агенты чаще всего пропускают части уязвимости."
  ],
  "why_it_matters": "Окно между сообщением об уязвимости и её исправлением измеряется неделями и месяцами; работа даёт реалистичный ориентир, насколько LLM-агенты могут сократить самый трудоёмкий этап — поиск места в коде.",
  "source_note": "Препринт arXiv:2612.00291 (v1 от 30.11.2026), 12 страниц; выжимка по полному тексту HTML-версии. Набор PrismVul заявлен как открытый (раздел Data Availability).",
  "limits": "Разметка «истинных» уязвимых функций построена с помощью GPT-5.6 Sol, который затем оценивается и как агент, что может давать смещение (ручная проверка 55 записей изменила Recall@5 не более чем на 0,11 п.п.). Повторных прогонов и оценки дисперсии нет из-за стоимости; API моделей недетерминированы. Анализ причин неудач — лишь на пяти проектах. Набор требует публичных отчётов и цепочек исправлений, распределение по языкам и CWE неравномерное. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Third-party vulnerability reports describe symptoms rather than code locations, and localisation and fixing take from 24 days to 9 months. On the PrismVul dataset (6,851 vulnerabilities from 831 projects in 11 languages), LLM agents with historical reports place the vulnerable function in the top 5 in 86.09% of cases and in 81.76% on unseen projects, well ahead of statistical, ML and code-retrieval methods. NVD descriptions can stand in for missing historical reports with little loss.",
    "summary": "The authors built PrismVul: 6,851 entries from 831 open-source projects in 11 languages, each linking a third-party report (bug trackers, Huntr, HackerOne, etc.) to the vulnerable functions; fix leaks were removed from discussions and NVD descriptions were rewritten without location cues. They compared statistical methods, ML, code retrieval (dense retrievers with rerankers) and LLM agents (GPT-5.6 Sol, Qwen3.7-Plus, DeepSeek-V4-Pro in mini-swe-agent), plus the general bug-localisation methods Agentless and CoSIL. For 88.67% of test entries none of the vulnerable functions had appeared in the project's history, limiting methods based on past locations to about 14% Recall@5. Agents reach up to 86.09% Recall@5 within projects and 81.76% on unseen projects (at least 77.48% for every agent), versus about 61% for the best reranked retriever on unseen projects; within projects the median project-level Recall@5 is about 95% for DeepSeek-V4-Pro versus about 64% for the Qwen3 retriever. Historical reports raise agent Recall@5 by up to 7.17 points and code retrieval by up to 20.08 points; replacing them with scrubbed NVD descriptions costs agents only 2.09-3.05 points but costs a fine-tuned retriever over 27 points. The main difficulty is vulnerabilities spread over several functions and files: even when the root-cause function is found, the full set of functions needed for the fix appears in the top 10 in only 55.69% of cases. A memorisation probe (models given only the project and CVE ID) yielded just 0.46-6.71% Recall@5.",
    "key_findings": [
      "In 88.67% of cases the vulnerability lies in a function that never appeared in the project's history, so statistical and ML methods based on past locations perform poorly.",
      "LLM agents with historical reports find the vulnerable function in the top 5 in 86.09% of cases and 81.76% on unseen projects, outperforming Agentless and CoSIL.",
      "Scrubbed NVD descriptions almost fully substitute for historical third-party reports for agents (a loss of 2.09-3.05 points), but not for code retrieval.",
      "Dispersed vulnerabilities remain a weak spot: the full set of fix functions is found in the top 10 in only 55.69% of cases.",
      "Model memorisation of CVEs does not explain the results: without the report Recall@5 is 0.46-6.71%."
    ],
    "stats": [
      {
        "value": "6,851",
        "label": "vulnerabilities from 831 projects in 11 languages in PrismVul"
      },
      {
        "value": "86.09%",
        "label": "LLM agent Recall@5 within projects"
      },
      {
        "value": "81.76%",
        "label": "Recall@5 on unseen projects"
      },
      {
        "value": "55.69%",
        "label": "best rate of fully recovered fix functions (top 10)"
      }
    ],
    "recommendations": [
      "Use LLM agents for first-pass localisation of vulnerabilities from incoming bug-bounty reports to shorten time to fix.",
      "Keep and structure the history of past reports and fixes, which noticeably improves agent accuracy; where it is missing, use NVD descriptions.",
      "Do not treat the located root-cause function as the complete fix: check callers and related functions, where agents most often miss parts of the vulnerability."
    ],
    "why_it_matters": "The window between a vulnerability report and its fix is measured in weeks or months; the study gives a realistic benchmark of how far LLM agents can shorten the most labour-intensive step, finding the location in code.",
    "source_note": "arXiv preprint 2612.00291 (v1 of 30 November 2026), 12 pages; summarised from the full HTML text. The PrismVul dataset is stated to be available (Data Availability section).",
    "limits": "Ground-truth vulnerable functions were built with the help of GPT-5.6 Sol, which is also evaluated as an agent, a possible source of bias (manual checks on 55 entries changed Recall@5 by at most 0.11 points). No repeated runs or variance estimates because of cost; hosted APIs are nondeterministic. Failure analysis covers only five projects. The dataset requires public reports and fix chains, with uneven language and CWE distributions. The preprint has not been peer reviewed."
  }
});
