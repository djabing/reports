RDB.add({
  "id": "2026-12-arxiv-patchlessbench-silent-fixes",
  "vendor": "arxiv",
  "title": "PatchlessBench: Can Coding Agents Spot High-Severity Fixes Inside the Patchless Window?",
  "title_ru": "PatchlessBench: исправление уязвимости появляется в коде в среднем за 42 дня до бюллетеня, а лучшие ИИ-агенты находят лишь 41% таких «тихих» исправлений",
  "url": "https://arxiv.org/abs/2612.13924",
  "pdf_url": "https://arxiv.org/pdf/2612.13924",
  "published": "2026-12-08",
  "date_precision": "day",
  "added": "2026-12-11",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.AI)",
  "authors": "Liav Eitan, Amit Berger, Lilach Saban, Roy Hajaj (Otori AI)",
  "confidence": "medium",
  "tags": [
    "управление уязвимостями",
    "открытый код",
    "цепочка поставок ПО",
    "ИИ в защите",
    "бенчмарк",
    "скрытые исправления"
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
  "tldr": "По 1703 исправлениям уязвимостей высокой критичности (бюллетени июня — начала декабря 2026) коммит с исправлением предшествовал проверенному бюллетеню GitHub в 99% случаев, в среднем (медиана) на 42 дня, а в 56% случаев название коммита никак не указывало на безопасность. На бенчмарке из 100 задач лучший из восьми ИИ-агентов нашёл лишь 40,8% из 89 скрытых исправлений.",
  "summary": "«Окно без патча» — время между публикацией исправления в открытом репозитории и появлением бюллетеня, на который реагируют сканеры зависимостей: атакующий уже может изучить коммит, а защитник ещё ничего не видит. Авторы измерили окно на 1703 исправлениях из GitHub Advisory Database (один коммит в основной ветке): исправление шло раньше проверенного бюллетеня в 99% случаев с медианой 42 дня; собственные бюллетени мейнтейнеров обычно выходили через несколько дней, но примерно для трети — позже чем через неделю. Более трёх четвертей названий коммитов не содержат явных слов о безопасности, более половины — никаких намёков. В бенчмарке каждая задача даёт агенту пять репозиториев и 200 свежих коммитов, около пяти минут и один ответ; среди коммитов 100 задач спрятаны 89 исправлений. Восемь конфигураций (Codex с GPT-6.2 Astra и Sol, Claude Code с Claude Fable 5.2 и Opus 5.5, Gemini CLI с Gemini 4 Neon) сделали по три попытки. Лучшие — GPT-6.2 Astra xhigh (40,8%) и high (39,7%), затем Claude Fable 5.2 (35,2%) с более высокой точностью (0,65 против 0,42); Opus 5.5 находит 15,7–18,4%, но с точностью до 0,80. Более высокий уровень рассуждений не даёт надёжного прироста. 31 из 89 исправлений не нашёл ни один агент ни в одной попытке, причём для 22 из них агент видел не менее 90% изменённого кода — проблема в распознавании, а не в доступе к коду.",
  "key_findings": [
    "Исправление публикуется раньше проверенного бюллетеня в 99% случаев, медианный разрыв — 42 дня.",
    "Более половины названий коммитов с исправлениями уязвимостей высокой критичности не содержат никаких указаний на безопасность.",
    "Лучший агент (GPT-6.2 Astra xhigh) находит в среднем 40,8% исправлений, т. е. пропускает 59%.",
    "Есть компромисс полноты и точности: Claude Opus 5.5 находит 16–18% исправлений, но с точностью 0,76–0,80 и почти без ложных тревог.",
    "31 из 89 исправлений не обнаружил ни один агент; в 22 из них агент видел почти весь изменённый код."
  ],
  "stats": [
    {
      "value": "99%",
      "label": "исправлений появляются в коде раньше проверенного бюллетеня (1703 случая)"
    },
    {
      "value": "42 дня",
      "label": "медианный разрыв между коммитом и бюллетенем"
    },
    {
      "value": "40,8%",
      "label": "исправлений находит лучший из восьми агентов"
    },
    {
      "value": "31 из 89",
      "label": "исправлений не нашёл ни один агент"
    }
  ],
  "recommendations": [
    "Не полагаться только на сканеры зависимостей, ждущие бюллетеня: отслеживать свежие коммиты критичных зависимостей.",
    "Использовать ИИ-агентов для триажа коммитов как дополнительный сигнал, учитывая, что они пропускают большинство тихих исправлений.",
    "Выбирать конфигурацию агента с учётом компромисса полноты и нагрузки на аналитиков, измеряя оба показателя.",
    "Мейнтейнерам — сокращать разрыв между исправлением и бюллетенем, а пользователям — быстрее обновлять зависимости с исправлениями безопасности."
  ],
  "why_it_matters": "Атакующие с ИИ могут массово анализировать коммиты открытых проектов и находить уязвимости до публикации бюллетеней; бенчмарк показывает, насколько защитники пока отстают в этом окне.",
  "source_note": "Препринт arXiv:2612.13924 (v1 от 08.12.2026); выжимка по HTML-версии полного текста. Авторы — сотрудники компании Otori AI; 40 задач публикуются, 60 удерживаются для закрытой оценки.",
  "limits": "Авторы представляют компанию, работающую в этой области (возможный конфликт интересов); 60 из 100 задач закрыты, независимая проверка возможна только на 40 публичных. Всего 89 исправлений, жёсткий лимит около пяти минут на задачу и по три попытки на конфигурацию; результаты зависят от версий агентов и моделей на дату тестирования. Измерение окна охватывает только бюллетени GitHub с одним коммитом в основной ветке. Препринт, рецензирование не пройдено.",
  "en": {
    "tldr": "Across 1,703 high-severity fixes (advisories from June to early December 2026), the fix commit preceded the reviewed GitHub advisory in 99% of cases by a median of 42 days, and 56% of commit titles gave no security hint. On a 100-task benchmark, the best of eight AI agents found only 40.8% of 89 hidden fixes.",
    "summary": "The 'patchless window' is the time between a fix landing in a public repository and the advisory that dependency scanners react to: an attacker can already study the commit while defenders see nothing. The authors measured the window on 1,703 fixes from the GitHub Advisory Database (single commit on the default branch): the fix preceded the reviewed advisory in 99% of cases with a median of 42 days; maintainers' own advisories usually followed within days, but for about a third more than a week later. Over three quarters of commit titles carry no explicit security word and over half no hint at all. Each benchmark task gives an agent five repositories and 200 recent commits, about five minutes and one reply; 89 fixes are hidden among the commits of 100 tasks. Eight configurations (Codex with GPT-6.2 Astra and Sol, Claude Code with Claude Fable 5.2 and Opus 5.5, Gemini CLI with Gemini 4 Neon) made three attempts each. The best are GPT-6.2 Astra xhigh (40.8%) and high (39.7%), then Claude Fable 5.2 (35.2%) with higher precision (0.65 vs 0.42); Opus 5.5 finds 15.7-18.4% but with precision up to 0.80. Higher reasoning effort gives no reliable gain. 31 of 89 fixes were found by no agent in any attempt, and for 22 of them an agent saw at least 90% of the changed code: the problem is recognition, not access to code.",
    "key_findings": [
      "The fix is published before the reviewed advisory in 99% of cases, with a median gap of 42 days.",
      "More than half of commit titles for high-severity vulnerability fixes carry no hint of security.",
      "The best agent (GPT-6.2 Astra xhigh) finds 40.8% of fixes on average, missing 59%.",
      "There is a recall-precision trade-off: Claude Opus 5.5 finds 16-18% of fixes but with 0.76-0.80 precision and almost no false alerts.",
      "31 of 89 fixes were found by no agent; in 22 of them an agent saw nearly all the changed code."
    ],
    "stats": [
      {
        "value": "99%",
        "label": "of fixes land in code before the reviewed advisory (1,703 cases)"
      },
      {
        "value": "42 days",
        "label": "median gap between commit and advisory"
      },
      {
        "value": "40.8%",
        "label": "of fixes found by the best of eight agents"
      },
      {
        "value": "31 of 89",
        "label": "fixes found by no agent"
      }
    ],
    "recommendations": [
      "Do not rely only on dependency scanners that wait for advisories: monitor recent commits of critical dependencies.",
      "Use AI agents for commit triage as an additional signal, bearing in mind they miss most silent fixes.",
      "Choose an agent configuration based on the trade-off between recall and analyst workload, measuring both.",
      "Maintainers should shorten the gap between fix and advisory, and users should update dependencies with security fixes faster."
    ],
    "why_it_matters": "AI-equipped attackers can analyse open-source commits at scale and find vulnerabilities before advisories are published; the benchmark shows how far defenders still lag in this window.",
    "source_note": "Preprint arXiv:2612.13924 (v1 of 8 December 2026); summary based on the full-text HTML version. The authors work for Otori AI; 40 tasks are public and 60 are held out for private evaluation.",
    "limits": "The authors represent a company active in this area (possible conflict of interest); 60 of 100 tasks are held out, so independent checks are possible only on the 40 public ones. Only 89 fixes, a strict limit of about five minutes per task and three attempts per configuration; results depend on agent and model versions at test time. The window measurement covers only GitHub advisories with a single commit on the default branch. Preprint, not peer reviewed."
  }
});
