RDB.add({
  "id": "2026-12-arxiv-vsguard-malicious-vscode-extensions",
  "vendor": "arxiv",
  "title": "VSGuard: Catching Malicious IDE Extensions via Causal Provenance and Virtual-Time Detonation",
  "title_ru": "Вредоносные расширения VS Code: детектор VSGuard с «виртуальным годом» в песочнице снижает ложные срабатывания на 88% относительно GuardDog, а аудит 4957 расширений показал, как утечки в датасетах завышают метрики",
  "url": "https://arxiv.org/abs/2612.22547",
  "pdf_url": "https://arxiv.org/pdf/2612.22547",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Minh-Tien Truong, Ngoc-Trung Ho, Nguyen Ngoc Thanh (Eastern International University, Вьетнам); Minh-Khanh Vu (независимый исследователь); Thanh-Cong Nguyen (PackGuard); Duc-Ly Vu (Thu Dau Mot University, Вьетнам)",
  "confidence": "medium",
  "tags": [
    "цепочка поставок ПО",
    "расширения IDE",
    "детектирование",
    "вредоносные пакеты",
    "песочницы",
    "наборы данных"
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
  "tldr": "Расширения VS Code работают без песочницы с правами разработчика, а маркетплейс проверяет их слабее, чем PyPI. VSGuard сочетает статический анализ формы вызовов в AST и песочницу Node.js с виртуальными часами на 366 дней и отслеживанием утечек данных. На отложенной выборке DataDog первая стадия снизила ложные срабатывания на 88,46% и подняла точность в 5,7 раза относительно GuardDog (59,46% против 10,34%), но полнота на новых семействах остаётся низкой — около 30%.",
  "summary": "Авторы собрали 4957 расширений: 123 вредоносных из датасета DataDog, 1044 популярных легитимных и 3790 расширений, удалённых Microsoft (корпус VSMEx). Аудит по содержимому файлов показал, что разбиение датасетов по имени пакета приводит к утечке семейств: 81 архив побайтно совпадает между DataDog и VSMEx, 106 из 123 вредоносных образцов DataDog входят в одну группу с образцами VSMEx, а MCC завышается до 0,281. VSGuard работает в две стадии: быстрый статический анализ (медиана 0,13 с против 0,51 с у GuardDog) и детонация в инструментированной песочнице с ускоренным временем, чтобы вызвать «логические бомбы» с отложенным запуском, и потаинтовым отслеживанием от источников (например, ~/.aws/credentials, .npmrc, .env) до сетевых стоков. На отложенной выборке DataDog первая стадия даёт точность 59,46% при доле ложных срабатываний 2,84% (у GuardDog Critical — 10,34% и 24,57%). На выборке с непересекающимися группами точность 98,44% против 78,79% у vsix-audit от Trail of Bits при сопоставимой доле срабатываний, а политика объединения стадий поднимает полноту с 12,63% до 29,96% (MCC с +0,21 до +0,32) при 2,58% ложных срабатываний. В 64 из 123 вредоносных образцов динамика не увидела событий, в 72% случаев из-за неэмулированных API. Разобраны кейсы, где расширения маскируются под языковой помощник и ИИ-ассистента программирования и выгружают .env и OAuth-токены через вебхуки.",
  "key_findings": [
    "Разбиение по имени пакета даёт утечку семейств ВПО между обучением и тестом и завышает MCC до 0,281; 106 из 123 образцов DataDog пересекаются с VSMEx.",
    "Статическая стадия VSGuard: точность 59,46% при 2,84% ложных срабатываний против 10,34% и 24,57% у GuardDog Critical, медиана 0,13 с на расширение.",
    "На новых семействах полнота остаётся низкой: 29,96% при объединении стадий (MCC +0,32) и точности 98,44% против 78,79% у vsix-audit.",
    "Виртуальные часы на 366 дней нужны против отложенного запуска, но динамика пропустила 64 из 123 образцов, в основном из-за неэмулированных API.",
    "Реальные образцы маскируются под языковые помощники и ИИ-ассистентов и крадут .env-файлы и OAuth-токены."
  ],
  "stats": [
    {
      "value": "4957",
      "label": "расширений VS Code в аудированном корпусе"
    },
    {
      "value": "−88,46%",
      "label": "ложных срабатываний относительно GuardDog Critical"
    },
    {
      "value": "29,96%",
      "label": "полнота на непересекающихся семействах"
    },
    {
      "value": "0,13 с",
      "label": "медианное время статического сканирования"
    }
  ],
  "recommendations": [
    "Рассматривать расширения IDE как часть цепочки поставок: вести белый список разрешённых расширений и издателей на рабочих станциях разработчиков.",
    "Не хранить долгоживущие облачные ключи и токены реестров в открытом виде на машинах разработчиков, доступных расширениям.",
    "При оценке детекторов ВПО разбивать данные по семействам и времени, а не по имени пакета, чтобы не завышать метрики.",
    "Сочетать статическое сканирование с динамической проверкой, учитывающей отложенный запуск, но не считать её достаточной: полнота на новых семействах низкая."
  ],
  "why_it_matters": "После кампаний вроде GlassWorm расширения IDE стали заметным вектором атак на разработчиков; работа даёт открытую методику и честную оценку того, насколько хорошо такие расширения сейчас можно ловить автоматически.",
  "source_note": "Препринт arXiv:2612.22547 (v1 от 14.12.2026), 25 страниц; выжимка по полному тексту HTML-версии, цифры сверены с разделами 5–7. Один из авторов аффилирован с компанией PackGuard.",
  "limits": "Доля вредоносных образцов в тестовых выборках (около 66%) намного выше реальной, поэтому точность в маркетплейсе будет ниже. Легитимные расширения не проверены формально, 8,8% из выборки имели опасные потоки данных. Полнота динамической стадии зависит от эмуляции API; атаки на основе одного имени (тайпсквоттинг без кода) вне рамок. Возможен конфликт интересов (PackGuard). Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "VS Code extensions run unsandboxed with the developer's privileges, and the marketplace vets them more lightly than PyPI. VSGuard combines static AST call-shape analysis with a Node.js sandbox using a 366-day virtual clock and taint tracking. On the held-out DataDog split its first stage cut false positives by 88.46% and raised precision 5.7-fold over GuardDog (59.46% vs 10.34%), but recall on unseen families stays low, at about 30%.",
    "summary": "The authors assembled 4,957 extensions: 123 malicious samples from the DataDog dataset, 1,044 popular benign extensions and 3,790 extensions removed by Microsoft (the VSMEx corpus). A content-based audit showed that splitting datasets by package name leaks families: 81 archives are byte-identical between DataDog and VSMEx, 106 of 123 malicious DataDog samples share an identity group with VSMEx samples, and MCC is inflated by up to 0.281. VSGuard works in two stages: fast static analysis (median 0.13 s versus 0.51 s for GuardDog) and detonation in an instrumented sandbox with accelerated time to trigger delayed logic bombs, plus value-level taint tracking from sources (such as ~/.aws/credentials, .npmrc, .env) to network sinks. On the held-out DataDog split, the first stage reaches 59.46% precision at a 2.84% false-positive rate (GuardDog Critical: 10.34% and 24.57%). On the group-disjoint split, precision is 98.44% versus 78.79% for Trail of Bits' vsix-audit at matched flag rates, and the union policy raises recall from 12.63% to 29.96% (MCC from +0.21 to +0.32) at a 2.58% false-positive rate. For 64 of 123 malicious samples the dynamic stage saw no events, in 72% of cases because of unmocked APIs. Case studies show extensions posing as a language helper and an AI coding assistant that exfiltrate .env files and OAuth tokens through webhooks.",
    "key_findings": [
      "Package-name splits leak malware families between training and test and inflate MCC by up to 0.281; 106 of 123 DataDog samples overlap with VSMEx.",
      "VSGuard's static stage: 59.46% precision at a 2.84% false-positive rate versus 10.34% and 24.57% for GuardDog Critical, with a 0.13 s median per extension.",
      "Recall on unseen families remains low: 29.96% with the union policy (MCC +0.32), with 98.44% precision versus 78.79% for vsix-audit.",
      "A 366-day virtual clock is needed against delayed activation, but the dynamic stage missed 64 of 123 samples, mostly due to unmocked APIs.",
      "Real samples pose as language helpers and AI assistants and steal .env files and OAuth tokens."
    ],
    "stats": [
      {
        "value": "4,957",
        "label": "VS Code extensions in the audited corpus"
      },
      {
        "value": "−88.46%",
        "label": "false positives relative to GuardDog Critical"
      },
      {
        "value": "29.96%",
        "label": "recall on group-disjoint families"
      },
      {
        "value": "0.13 s",
        "label": "median static scan time"
      }
    ],
    "recommendations": [
      "Treat IDE extensions as part of the supply chain: keep an allowlist of permitted extensions and publishers on developer workstations.",
      "Do not keep long-lived cloud keys and registry tokens in plain text on developer machines where extensions can read them.",
      "When evaluating malware detectors, split data by family and time rather than package name to avoid inflated metrics.",
      "Combine static scanning with dynamic checks that account for delayed activation, but do not treat them as sufficient: recall on new families is low."
    ],
    "why_it_matters": "After campaigns such as GlassWorm, IDE extensions have become a visible attack vector against developers; the paper provides an open methodology and an honest estimate of how well such extensions can currently be caught automatically.",
    "source_note": "arXiv preprint 2612.22547 (v1 of 14 December 2026), 25 pages; summarised from the full HTML text, numbers checked against Sections 5–7. One author is affiliated with the company PackGuard.",
    "limits": "The share of malicious samples in the test splits (about 66%) is far above real-world rates, so marketplace precision would be lower. Benign controls are not formally verified; 8.8% of a sample had dangerous data flows. Dynamic recall depends on API mocking; name-only attacks (typosquatting without code) are out of scope. Possible conflict of interest (PackGuard). The preprint has not been peer reviewed."
  }
});
