RDB.add({
  "id": "2026-11-arxiv-linux-kernel-fix-dynamics-ai",
  "vendor": "arxiv",
  "title": "Security Fix Dynamics: the Case of the Linux Kernel",
  "title_ru": "Ядро Linux в 2026 году: старый код исправляют втрое чаще, CVE-исправлений — около 3000 в квартал против 750, доля протестированных исправлений упала с 12% до 7%",
  "url": "https://arxiv.org/abs/2611.41856",
  "pdf_url": "https://arxiv.org/pdf/2611.41856",
  "published": "2026-11-30",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv",
  "authors": "Nicholas Beale (Sciteb); текст и анализ данных, по заявлению автора, выполнены в основном ИИ-моделями под его руководством",
  "confidence": "medium-low",
  "tags": [
    "ядро Linux",
    "управление уязвимостями",
    "открытый код",
    "наступательный ИИ",
    "измерения",
    "безопасная разработка"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Статистический анализ полной истории ядра Linux (1,5 млн коммитов, 18 726 исправлений CVE) показывает перелом в 2026 году: код старше полугода стал получать исправления примерно втрое чаще исторической нормы, причём сильнее всего — код возрастом 5–10 лет. Около 30% таких исправлений заявляют использование ИИ, число исправлений от новичков выросло в 12 раз, а доля исправлений с отметкой о тестировании упала с 12% до 7%.",
  "summary": "Автор использует журнал разработки ядра Linux, где исправление ссылается на исправляемый коммит тегом Fixes:, а с 2024 года CNA ядра присваивает CVE каждому исправлению с возможными последствиями для безопасности. С 2018 по 2025 год процесс был стабилен: медианное исправление CVE — 7 строк независимо от возраста ошибки, ожидаемое число последующих исправлений растёт как степень 0,7 от размера коммита, а частота исправлений кода каждого возраста почти постоянна. С начала 2026 года (совпадает с принятием в ядре правил для ИИ-ассистентов) частота исправлений для всего кода старше шести месяцев выросла примерно в три раза за девять месяцев, для кода возрастом 5–10 лет — в 4–6 раз, включая ключевые подсистемы. CVE-исправлений сейчас около 3000 в квартал против 750 до 2026 года. Среди исправлений кода старше 180 дней в июле–сентябре 2026 года 30% заявляют участие ИИ (тег Assisted-by:), исправления от авторов-новичков выросли с 258 до 3149 в квартал (38% всех), а из 30 самых упоминаемых авторов сообщений об ошибках 25 не фигурировали годом ранее. Рецензирование почти поспевает (доля с Reviewed-by: 54% → 49%), а тестирование нет (Tested-by: 11,8% → 6,9%). Модель ветвящегося процесса и очередей показывает: если множитель сохранится, доля повторных исправлений за пять лет почти удвоится (до ~0,17), а нагрузка на устранение вырастет примерно в 2,5 раза.",
  "key_findings": [
    "Частота исправлений кода старше шести месяцев выросла в 2026 году примерно в 3 раза за девять месяцев; для кода возрастом 5–10 лет множитель — 4–6, для кода 1–4 лет — 2,5–3.",
    "CVE-исправлений в ядре — около 3000 в квартал против примерно 750 до 2026 года; размер исправления не изменился (медиана 7 строк) и не зависит от возраста ошибки.",
    "30% исправлений старого кода в июле–сентябре 2026 года заявляют участие ИИ; без них множитель всё равно около 2,7. Исправления от авторов-новичков выросли в 12 раз и составляют 38%.",
    "Рецензирование почти поспевает за ростом (исправлений с Reviewed-by: +169% при росте исправлений на 202%), а тестирование отстаёт: доля с Tested-by: упала с 11,8% до 6,9%.",
    "Само исправление — новый код с тем же риском: до 2026 года на каждое исправление приходилось около 0,08 последующих за два года; при сохранении текущего множителя пятилетняя доля повторных исправлений вырастет почти до 0,17."
  ],
  "stats": [
    {
      "value": "≈3×",
      "label": "рост частоты исправлений кода старше 6 месяцев в 2026 году"
    },
    {
      "value": "≈3000 / 750",
      "label": "CVE-исправлений в квартал сейчас и до 2026 года"
    },
    {
      "value": "30%",
      "label": "исправлений старого кода заявляют участие ИИ (июль–сентябрь 2026)"
    },
    {
      "value": "11,8% → 6,9%",
      "label": "доля исправлений с отметкой о тестировании"
    }
  ],
  "recommendations": [
    "Закладывать в планы управления уязвимостями многократный рост потока исправлений ядра и дистрибутивов в 2026–2027 годах, в том числе для старого «стабильного» кода и LTS-веток.",
    "Учитывать, что исправления могут требовать доработки: отслеживать последующие исправления по тегу Fixes: и не считать первый патч окончательным, особенно при снижении доли протестированных изменений.",
    "Наращивать собственное тестирование обновлений ядра перед развёртыванием, так как доля исправлений с отметкой о тестировании в апстриме падает."
  ],
  "why_it_matters": "Это одно из первых количественных измерений того, как ИИ-поиск уязвимостей меняет поток исправлений в самом проверяемом проекте открытого кода. Для защитников это означает больше обновлений, больше исправлений старого кода и растущую нагрузку на процессы тестирования и развёртывания патчей.",
  "source_note": "Препринт arXiv:2611.41856 (черновик 11 от 30.11.2026), 21 страница; выжимка по полному тексту. Данные: основной репозиторий ядра Linux (1 508 451 коммит) и CVE List V5 на 26.11.2026.",
  "limits": "Один автор из консалтинговой компании; текст и анализ данных, по его словам, почти полностью выполнены ИИ-моделями, а «рецензирование» проведено другими моделями. Связь роста с ИИ — сильная косвенная, а не доказанная: политика тега Assisted-by: введена и отменена в течение периода, тег не говорит, что именно делал ИИ. Учитываются только завершённые исправления, а не поступление сообщений; последующие исправления без тега Fixes: не видны; базовый уровень оценён по 2018–2025 гг. при допущениях. Модель стационарная и используется для сценариев. Препринт не рецензирован.",
  "en": {
    "tldr": "A statistical analysis of the full Linux kernel history (1.5 million commits, 18,726 CVE fixes) shows a break in 2026: code older than six months is now being fixed about three times as often as its historical norm, most of all code aged 5-10 years. About 30% of these fixes declare AI involvement, fixes from first-time authors rose twelvefold, and the share of fixes carrying a Tested-by tag fell from 12% to 7%.",
    "summary": "The author uses the kernel's development record, where a fix names the commit it repairs with a Fixes: tag and, since 2024, the kernel CNA assigns a CVE to every fix with a plausible security consequence. From 2018 to 2025 the process was stable: the median CVE fix is 7 lines regardless of bug age, expected follow-up fixes grow as the 0.7 power of commit size, and the rate at which code of each age attracts fixes was nearly constant. From early 2026 (coinciding with the kernel's adoption of guidance for AI assistants) the fix rate for all code older than six months rose about threefold within nine months, and 4-6 fold for code aged 5-10 years, including core subsystems. About 3,000 CVE fixes are now made per quarter against 750 before 2026. Among fixes to code older than 180 days in July-September 2026, 30% declare AI involvement (Assisted-by: tag), fixes by first-time authors rose from 258 to 3,149 per quarter (38% of all), and 25 of the 30 most credited bug reporters had no credited report a year earlier. Review nearly keeps pace (Reviewed-by: share 54% to 49%) but testing does not (Tested-by: 11.8% to 6.9%). A branching-process and queueing model shows that if the multiplier persists, the five-year re-fix ratio nearly doubles (to about 0.17) and remediation demand rises about 2.5 times.",
    "key_findings": [
      "The fix rate for code older than six months rose about threefold within nine months in 2026; the multiplier is 4-6 for code aged 5-10 years and 2.5-3 for code aged 1-4 years.",
      "The kernel now makes about 3,000 CVE fixes per quarter versus roughly 750 before 2026; fix size has not changed (median 7 lines) and does not depend on bug age.",
      "30% of fixes to old code in July-September 2026 declare AI involvement; excluding them still leaves a multiplier of about 2.7. Fixes by first-time authors rose twelvefold and make up 38%.",
      "Review nearly keeps up (fixes with Reviewed-by: up 169% as fixes rose 202%), but testing lags: the share with Tested-by: fell from 11.8% to 6.9%.",
      "A fix is new code with the same exposure: before 2026 each fix attracted about 0.08 follow-ups within two years; at the current multiplier the five-year re-fix ratio would rise to nearly 0.17."
    ],
    "stats": [
      {
        "value": "~3x",
        "label": "rise in the fix rate for code older than 6 months in 2026"
      },
      {
        "value": "~3,000 / 750",
        "label": "CVE fixes per quarter now and before 2026"
      },
      {
        "value": "30%",
        "label": "of fixes to old code declare AI involvement (Jul-Sep 2026)"
      },
      {
        "value": "11.8% -> 6.9%",
        "label": "share of fixes with a Tested-by tag"
      }
    ],
    "recommendations": [
      "Plan vulnerability management for a multiple-fold increase in kernel and distribution fixes in 2026-2027, including for old 'stable' code and LTS branches.",
      "Expect fixes to need follow-up: track subsequent fixes via the Fixes: tag and do not treat the first patch as final, especially as the share of tested changes declines.",
      "Expand in-house testing of kernel updates before rollout, since the share of upstream fixes carrying a Tested-by tag is falling."
    ],
    "why_it_matters": "This is one of the first quantitative measurements of how AI-driven vulnerability discovery is changing the flow of fixes in the most scrutinised open-source project. For defenders it means more updates, more fixes to old code and growing pressure on patch testing and deployment.",
    "source_note": "arXiv preprint 2611.41856 (draft 11 of 30 November 2026), 21 pages; summarised from the full text. Data: the mainline Linux kernel repository (1,508,451 commits) and CVE List V5 as of 26 November 2026.",
    "limits": "Single author from a consultancy; by his own statement the text and data analysis were almost entirely produced by AI models, and 'peer review' was done by other models. The link to AI is strong circumstantial evidence, not proof: the Assisted-by: tag policy was introduced and withdrawn within the period, and the tag does not say what the AI did. Only completed fixes are counted, not report arrivals; follow-ups without a Fixes: tag are missed; the baseline is estimated from 2018-2025 under assumptions. The model is stationary and used for scenarios. The preprint is not peer reviewed."
  }
});
