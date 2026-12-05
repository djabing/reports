RDB.add({
  "id": "2026-12-arxiv-vex-not-affected-claims",
  "vendor": "arxiv",
  "title": "Not Affected, Says Who? An Empirical Study of the Transparency and Verifiability of Vulnerability Exploitability eXchange (VEX) Claims",
  "title_ru": "VEX-заявления «не затронуто» почти ничего не объясняют: 108 млн утверждений Red Hat, SUSE и Ubuntu, расхождения поставщиков до 28,9%",
  "url": "https://arxiv.org/abs/2612.06042",
  "pdf_url": "https://arxiv.org/pdf/2612.06042",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.SE); подано в Journal of Systems and Software",
  "authors": "Naveen Babu Narayanan Nair (независимый исследователь, Филадельфия, США)",
  "confidence": "medium-high",
  "tags": [
    "цепочка поставок",
    "VEX",
    "SBOM",
    "управление уязвимостями",
    "сканеры уязвимостей",
    "Linux",
    "измерения"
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
  "ttps": [
    "T1195.002"
  ],
  "tldr": "Первое крупное измерение содержания VEX-документов: автор разобрал полные репозитории Red Hat, SUSE и Ubuntu — 94 681 CVE и более 108 млн утверждений «не затронуто», по которым сканеры (Trivy, Grype) автоматически скрывают уязвимости. Почти все такие утверждения не объясняют причину, поставщики расходятся в оценках одних и тех же CVE в 9,2–28,9% случаев, а отзыв утверждений происходит простым удалением файлов.",
  "summary": "VEX (Vulnerability Exploitability eXchange) — машиночитаемые заявления поставщика о том, затронут ли продукт уязвимостью; сканеры и конвейеры применяют их автоматически, поэтому ошибочное «not affected» молча убирает реальную уязвимость из всех панелей. Автор скачал полные VEX-архивы трёх дистрибутивов (снимок на 27.11.2026): у Red Hat 6,9 млн утверждений «не затронуто», у SUSE — 8,8 млн, у Ubuntu — 92,7 млн. Red Hat ставит обоснование на каждое утверждение, но в 99,6% случаев одно и то же (vulnerable_code_not_present); SUSE не даёт ни обоснования, ни пояснения ни к одному; Ubuntu использует шаблонные фразы, а у 67,2% CVE нет заметки. По оценке с ручной проверкой независимым аннотатором, конкретную причину называют лишь 23,4% CVE Red Hat с таким утверждением и 1,9% у Ubuntu. На 69 938 общих CVE поставщики расходятся в 9,2% (Red Hat–SUSE), 24,4% (Red Hat–Ubuntu) и 28,9% (SUSE–Ubuntu) сопоставимых случаев, обычно без объяснений; в 73,5% расхождений «не затронуто» противостоит «исправлено». Проверяемые утверждения Ubuntu в основном верны (архив опровергает 0,48%), но 99,4% утверждений Red Hat «компонент отсутствует» называют пакет, который Red Hat поставляет в той же версии RHEL. Даты обновления отражают массовую регенерацию, а не переоценку (67,8% файлов Red Hat несут одну из пяти дат), а Red Hat удалил 281 259 VEX-файлов — в 3,6 раза больше текущего корпуса — без отметки об отзыве в самих документах.",
  "key_findings": [
    "Red Hat ставит одно и то же обоснование vulnerable_code_not_present на 99,6% из 6,9 млн утверждений «не затронуто»; SUSE не даёт никаких обоснований ни к одному из 8,8 млн.",
    "Конкретную причину неуязвимости называют лишь около 23,4% CVE Red Hat (95% ДИ 19,3–27,4%) и 1,9% CVE Ubuntu с утверждением «не затронуто».",
    "Поставщики расходятся в оценке одного и того же CVE и пакета в 9,2–28,9% сопоставимых случаев; когда Red Hat пишет «не затронуто», SUSE считает пакет уязвимым в 73,6% пар.",
    "99,4% утверждений Red Hat «компонент отсутствует» называют пакет, который сам Red Hat поставляет в той же мажорной версии RHEL, поэтому потребитель не может проверить, к чему относится метка.",
    "Red Hat отозвал 281 259 VEX-файлов удалением; отзыв виден только в отдельном журнале, и кешированные копии продолжают подавлять находки.",
    "Даты обновления не отражают переоценку: 54,4% старых (до 2015 г.) CVE Red Hat с «не затронуто» датированы 2026 годом, у Ubuntu — все."
  ],
  "stats": [
    {
      "value": ">108 млн",
      "label": "утверждений «не затронуто» проанализировано (94 681 CVE)"
    },
    {
      "value": "9,2–28,9%",
      "label": "расхождений поставщиков на одних и тех же CVE"
    },
    {
      "value": "≈23%",
      "label": "CVE Red Hat с «не затронуто» объясняют конкретную причину"
    },
    {
      "value": "281 259",
      "label": "VEX-файлов Red Hat отозвано удалением"
    }
  ],
  "recommendations": [
    "Считать VEX-утверждение «не затронуто» заявлением для оценки, а не истиной: в сканерах помечать утверждения без конкретной причины и показывать расхождения между поставщиками вместо молчаливого подавления.",
    "Обрабатывать журналы удалений VEX-фидов, чтобы отозванные утверждения перестали скрывать находки, и не использовать дату документа как дату последней оценки.",
    "В закупках требовать от поставщиков причину на уровне каждого утверждения, ссылку на проверяемое доказательство (версия, коммит, флаг сборки) и явный статус отзыва с датой."
  ],
  "why_it_matters": "VEX продвигается как способ снизить шум сканеров и как элемент соответствия Cyber Resilience Act и требованиям к SBOM; работа показывает, что на практике он может незаметно скрывать реальные уязвимости в контейнерах и серверах, и даёт проверяемые критерии качества для поставщиков и инструментов.",
  "source_note": "Препринт arXiv:2612.06042 (v1 от 03.12.2026), 30 страниц, подан в Journal of Systems and Software; выжимка по полному тексту. Конвейер, тесты и данные опубликованы (Zenodo, DOI 10.5281/zenodo.24634828).",
  "limits": "Один автор (независимый исследователь); три поставщика — только дистрибутивы Linux. Кодирование пояснений Red Hat основано на правилах, проверено одним независимым аннотатором на 225 образцах (согласие 69,8%); пояснения Ubuntu кодированы теми же правилами без отдельной проверки. Расхождения поставщиков не сверялись с реально поставляемыми версиями, поэтому часть из них может быть законной (бэкпорты). Доли опровержений — верхние оценки. Содержание удалённых файлов недоступно. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "The first large-scale measurement of what VEX documents actually say: the author mined the complete repositories of Red Hat, SUSE and Ubuntu, covering 94,681 CVEs and more than 108 million \"not affected\" statements that scanners such as Trivy and Grype use to suppress findings automatically. Almost none of these claims explain why, suppliers disagree on the same CVEs in 9.2-28.9% of cases, and claims are withdrawn simply by deleting files.",
    "summary": "VEX (Vulnerability Exploitability eXchange) documents are machine-readable supplier statements on whether a product is affected by a vulnerability; scanners and pipelines apply them automatically, so a wrong \"not affected\" silently removes a real vulnerability from every dashboard. The author downloaded the full VEX archives of three distributions (snapshot of 27 November 2026): 6.9 million \"not affected\" statements from Red Hat, 8.8 million from SUSE and 92.7 million from Ubuntu. Red Hat attaches a justification to every statement but uses the same one (vulnerable_code_not_present) for 99.6%; SUSE gives no justification or note at all; Ubuntu uses template sentences and 67.2% of its CVEs have no note. After correction against an independent annotator, only an estimated 23.4% of Red Hat CVEs with such a claim, and 1.9% of Ubuntu's, state a specific reason. On 69,938 shared CVEs, suppliers disagree in 9.2% (Red Hat-SUSE), 24.4% (Red Hat-Ubuntu) and 28.9% (SUSE-Ubuntu) of comparable cases, usually without explanation; 73.5% of disagreements set \"not affected\" against \"fixed\". Ubuntu's checkable claims mostly hold (its archive contradicts 0.48%), but 99.4% of Red Hat's \"component not present\" claims name a package Red Hat ships on the same RHEL version. Update dates reflect bulk regeneration rather than reassessment (67.8% of Red Hat files carry one of five dates), and Red Hat deleted 281,259 VEX files, 3.6 times the current corpus, with no retraction marker in the documents themselves.",
    "key_findings": [
      "Red Hat uses the same justification, vulnerable_code_not_present, on 99.6% of its 6.9 million \"not affected\" statements; SUSE gives no justification for any of its 8.8 million.",
      "Only about 23.4% of Red Hat CVEs (95% CI 19.3-27.4%) and 1.9% of Ubuntu CVEs with a \"not affected\" claim state a specific reason.",
      "Suppliers disagree on the same CVE and package in 9.2-28.9% of comparable cases; when Red Hat says \"not affected\", SUSE lists the package as vulnerable in 73.6% of pairs.",
      "99.4% of Red Hat's \"component not present\" claims name a package that Red Hat itself ships on the same RHEL major version, so consumers cannot check what the label refers to.",
      "Red Hat withdrew 281,259 VEX files by deleting them; the withdrawal is visible only in a separate log, and cached copies keep suppressing findings.",
      "Update dates do not reflect reassessment: 54.4% of Red Hat's old (2015 or earlier) \"not affected\" CVEs carry a 2026 date, and all of Ubuntu's do."
    ],
    "stats": [
      {
        "value": ">108M",
        "label": "\"not affected\" statements analysed (94,681 CVEs)"
      },
      {
        "value": "9.2-28.9%",
        "label": "supplier disagreement on the same CVEs"
      },
      {
        "value": "~23%",
        "label": "of Red Hat \"not affected\" CVEs give a specific reason"
      },
      {
        "value": "281,259",
        "label": "Red Hat VEX files withdrawn by deletion"
      }
    ],
    "recommendations": [
      "Treat a VEX \"not affected\" claim as an assertion to weigh, not ground truth: have scanners flag claims without a specific reason and surface cross-supplier disagreements instead of silently suppressing findings.",
      "Process VEX feed deletion logs so withdrawn claims stop hiding findings, and do not use a document's date as the date of last assessment.",
      "In procurement, require suppliers to give a per-claim reason, a link to checkable evidence (version, commit, build flag) and an explicit, dated retraction status."
    ],
    "why_it_matters": "VEX is promoted as a way to cut scanner noise and as part of Cyber Resilience Act and SBOM compliance; the study shows it can quietly hide real vulnerabilities in containers and servers, and provides checkable quality criteria for suppliers and tools.",
    "source_note": "arXiv preprint 2612.06042 (v1 of 3 December 2026), 30 pages, submitted to the Journal of Systems and Software; summarised from the full text. Pipeline, tests and data are released (Zenodo, DOI 10.5281/zenodo.24634828).",
    "limits": "Single author (independent researcher); three suppliers, all Linux distributions. Coding of Red Hat statements is rule-based and validated by one independent annotator on 225 samples (69.8% agreement); Ubuntu notes were coded with the same rules without separate validation. Disagreements were not checked against the versions each supplier ships, so some may be legitimate (backports). Contradiction rates are upper bounds. The content of deleted files is unavailable. The preprint has not been peer reviewed."
  }
});
