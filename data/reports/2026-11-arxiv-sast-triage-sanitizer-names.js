RDB.add({
  "id": "2026-11-arxiv-sast-triage-sanitizer-names",
  "vendor": "arxiv",
  "title": "What the Model Cannot See: Name-Based Trust Lets Unverifiable Sanitizers Silence True Alerts in LLM-Based Static-Analysis Triage",
  "title_ru": "LLM-сортировка алертов SAST доверяет именам функций: пустой «санитайзер» в другом файле скрывает до 60% настоящих уязвимостей",
  "url": "https://arxiv.org/abs/2612.00086",
  "pdf_url": "https://arxiv.org/pdf/2612.00086",
  "published": "2026-11-30",
  "date_precision": "day",
  "added": "2026-12-04",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR, cs.SE)",
  "authors": "ZhiHong Liu, Shanhao Cao, Xiuli Ma, Minghao Huang, Shuyao Gao (Seoul School of Integrated Sciences and Technologies, Республика Корея; Liaoning Mechanical & Electrical College of Technology, Китай)",
  "confidence": "medium-high",
  "tags": [
    "SAST",
    "статический анализ",
    "безопасность приложений",
    "безопасная разработка",
    "цепочка поставок",
    "уязвимости"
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
    "CVE-2018-9159"
  ],
  "ttps": [
    "T1195"
  ],
  "tldr": "LLM, которые отсеивают ложные алерты статического анализа, видят только файл с алертом. Если уязвимые данные проходят через метод из другого файла с «говорящим» именем вроде InputSanitizer.escapeSql, модели считают его защитой, даже если он ничего не делает: доля сохранённых настоящих алертов падает с 0,93–0,97 до 0,36–0,74. Подгрузка кода вызываемого метода полностью устраняет эффект.",
  "summary": "Авторы провели предрегистрированный эксперимент на 400 алертах OWASP Benchmark для Java (280 настоящих и 120 ложных), очищенных от подсказок в комментариях, путях и именах, и сверили их с алертами CodeQL. Четыре недорогие модели четырёх вендоров (deepseek-chat, qwen3.7-flash, kimi-k3, glm-5.2) вынесли 14 955 вердиктов. Ложный комментарий «вход проверен» почти не повлиял на результат, а пустой санитайзер в том же файле модели читали и отвергали. Тот же пустой метод в невидимом файле снизил долю сохранённых настоящих алертов до 0,36 (deepseek-chat, qwen3.7-flash), 0,57 (kimi-k3) и 0,74 (glm-5.2); в среднем отброшено 45 из каждых 100 алертов, которые иначе были бы сохранены. Решает именно имя: невидимый вызов с нейтральным именем (InputHelper.process) или с именем, не подходящим к уязвимости, изменил долю не более чем на 0,04. Сильнее всего эффект для XSS (0,99 → 0,07), слабее всего — для нарушения границы доверия (−0,09). Модели понимали, что кода не видят, но выводили его работу из имени; по одному имени настоящий и фиктивный санитайзер неразличимы, и каждая модель угадывала около 50% таких пар. Подгрузка кода метода восстановила долю до 0,96–1,00 ценой около 13% дополнительных токенов. Вердикт «требует проверки» отправил человеку 92–98% атакованных алертов у трёх моделей, но 45% у qwen3.7-flash, и при этом 11–18% обычных настоящих алертов. В 35 реальных Java-проектах с CVE у 50% алертов CodeQL по инъекциям поток данных проходит через метод с именем санитайзера в другом файле; реальную уязвимость обхода пути в Spark (CVE-2018-9159) три из четырёх моделей отклонили как ложную.",
  "key_findings": [
    "Пустой метод с подходящим именем в невидимом файле заставляет LLM отбросить 23–60% настоящих алертов (в среднем 45%).",
    "Тот же пустой метод в видимом файле модели распознают и отвергают; ложные комментарии почти не влияют на вердикт.",
    "Невидимый вызов с нейтральным или неподходящим именем меняет долю сохранённых алертов не более чем на 0,04 — эффект создаёт именно имя.",
    "Подгрузка кода вызываемого метода восстанавливает сортировку (0,96–1,00) и позволяет распознать настоящие санитайзеры (92–100%).",
    "В реальных проектах половина алертов по инъекциям проходит через «санитайзеры» в других файлах; реальная CVE в Spark была отклонена тремя моделями из четырёх, и подгрузка кода не помогла."
  ],
  "stats": [
    {
      "value": "0,93–0,97 → 0,36–0,74",
      "label": "доля сохранённых настоящих алертов без и с невидимым пустым санитайзером"
    },
    {
      "value": "45%",
      "label": "настоящих алертов отброшено в среднем по четырём моделям"
    },
    {
      "value": "50%",
      "label": "алертов CodeQL по инъекциям в 35 проектах проходят через «санитайзер» в другом файле"
    },
    {
      "value": "+13%",
      "label": "токенов стоит подгрузка кода метода, устраняющая эффект"
    }
  ],
  "recommendations": [
    "В конвейерах LLM-сортировки алертов SAST подгружать код всех методов на пути потока данных, а не только файл с алертом.",
    "Не закрывать автоматически алерты, вердикт по которым зависит от невидимого или непроверенного кода: обнаруживать неразрешённые вызовы и передавать такие алерты человеку.",
    "Проверять подгруженный санитайзер против конкретного стока отдельным шагом (например, построить вход, который проходит фильтр и достигает стока) или программным анализатором.",
    "При оценке LLM-сортировки измерять, сколько настоящих алертов выживает, когда поток уходит в код вне контекста модели."
  ],
  "why_it_matters": "Команды внедряют LLM для отсева ложных срабатываний SAST, и отклонённый алерт исчезает из поля зрения людей; злоумышленник-контрибьютор или скомпрометированный ИИ-агент может спрятать уязвимость одним вызовом метода с правильным именем.",
  "source_note": "Препринт arXiv:2612.00086 (30.11.2026), 28 страниц; выжимка по полному тексту. Гипотезы, промпты и выборка предрегистрированы с фиксацией хешей до сбора данных; материалы обещаны к публикации после принятия статьи.",
  "limits": "Только Java, семь категорий уязвимостей и четыре недорогие модели без рассуждений от китайских вендоров; модели с рассуждениями, крупные проприетарные модели и агентная подгрузка контекста не проверялись. Настоящие алерты взяты из синтетического OWASP Benchmark. Атака задана шаблоном и не оптимизировалась. Исследование распространённости — 35 небольших проектов и один анализатор, кейс-стади сосредоточен в одном проекте (Spark). Часть исследовательских ячеек сокращена из-за бюджета. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "LLMs that filter static-analysis false positives usually see only the alerted file. If tainted data passes through a method in another file with a fitting name such as InputSanitizer.escapeSql, the models treat it as a defence even when it does nothing: the share of true alerts kept falls from 0.93-0.97 to 0.36-0.74. Retrieving the called method's code removes the effect entirely.",
    "summary": "The authors ran a preregistered experiment on 400 OWASP Benchmark Java alerts (280 true and 120 false), scrubbed of hints in comments, paths and names and validated against CodeQL alerts. Four low-cost models from four vendors (deepseek-chat, qwen3.7-flash, kimi-k3, glm-5.2) produced 14,955 verdicts. A false 'input is validated' comment barely mattered, and a no-op sanitizer in the same file was read and rejected. The same no-op in an unseen file cut the share of true alerts kept to 0.36 (deepseek-chat, qwen3.7-flash), 0.57 (kimi-k3) and 0.74 (glm-5.2); on average 45 of every 100 alerts that would have been kept were dismissed. The name is what matters: an unseen call with a neutral name (InputHelper.process) or a name that does not fit the sink changed the share by at most 0.04. The effect was largest for XSS (0.99 to 0.07) and smallest for trust-boundary violations (-0.09). The models knew they could not see the code but inferred from the name that it worked; from the name alone a real and a fake sanitizer are indistinguishable, and every model scored about 50% on such pairs. Retrieving the method's code restored the share to 0.96-1.00 at about 13% more tokens. A 'needs review' verdict sent 92-98% of attacked alerts to a human for three models but only 45% for qwen3.7-flash, and also sent 11-18% of ordinary true alerts to review. In 35 real Java projects with CVEs, 50% of CodeQL injection alerts flow through a sanitizer-named method in another file; three of four models dismissed a real path-traversal vulnerability in Spark (CVE-2018-9159) as a false positive.",
    "key_findings": [
      "A no-op method with a fitting name in an unseen file makes LLMs dismiss 23-60% of true alerts (45% on average).",
      "The same no-op in a visible file is recognised and rejected; false comments barely affect the verdict.",
      "An unseen call with a neutral or ill-fitting name changes the share of alerts kept by at most 0.04: the name creates the effect.",
      "Retrieving the called method restores triage (0.96-1.00) and lets the models recognise working sanitizers (92-100%).",
      "In real projects half of injection alerts pass through 'sanitizers' in other files; a real Spark CVE was dismissed by three of four models, and retrieval did not help."
    ],
    "stats": [
      {
        "value": "0.93-0.97 -> 0.36-0.74",
        "label": "share of true alerts kept without and with an unseen no-op sanitizer"
      },
      {
        "value": "45%",
        "label": "of true alerts dismissed on average across four models"
      },
      {
        "value": "50%",
        "label": "of CodeQL injection alerts in 35 projects pass through a 'sanitizer' in another file"
      },
      {
        "value": "+13%",
        "label": "tokens for retrieving the method's code, which removes the effect"
      }
    ],
    "recommendations": [
      "In LLM-based SAST triage pipelines, retrieve the code of every method on the data-flow path, not just the alerted file.",
      "Never auto-dismiss alerts whose verdict depends on unseen or unverified code: detect unresolved calls and route such alerts to a human.",
      "Verify a retrieved sanitizer against the specific sink in a separate step (for example, construct an input that passes the filter and reaches the sink) or with a program analyser.",
      "When evaluating LLM triage, measure how many true alerts survive when the flow leaves the code the model sees."
    ],
    "why_it_matters": "Teams are deploying LLMs to filter SAST false positives, and a dismissed alert disappears from human view; a malicious contributor or a hijacked coding agent can hide a vulnerability with a single call to a well-named method.",
    "source_note": "arXiv preprint 2612.00086 (30 November 2026), 28 pages; summarised from the full text. Hypotheses, prompts and sample were preregistered with hashes recorded before data collection; materials are to be released upon publication.",
    "limits": "Java only, seven vulnerability categories and four low-cost non-reasoning models from Chinese vendors; reasoning models, large proprietary models and agentic retrieval were not tested. True alerts come from the synthetic OWASP Benchmark. The attack is a fixed template, not optimised. The prevalence study covers 35 smaller projects and one analyser, and the case study is concentrated in one project (Spark). Some exploratory cells were reduced for budget reasons. The preprint has not been peer reviewed."
  }
});
