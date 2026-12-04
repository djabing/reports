RDB.add({
  "id": "2026-12-arxiv-dfir-incident-causes",
  "vendor": "arxiv",
  "title": "Beg to DFIR: How Little We Know About the Causes of Security Incidents",
  "title_ru": "Отчёты DFIR-компаний и киберстраховщиков противоречат друг другу: нет согласия даже о главном векторе первоначального доступа",
  "url": "https://arxiv.org/abs/2612.00774",
  "pdf_url": "https://arxiv.org/pdf/2612.00774",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-04",
  "type": "landscape",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Kimberly Ruth (University of Chicago; работа выполнена в Stanford University), Raymond Buernor Obu, Karena Gau, Tara Dixit, Zakir Durumeric (Stanford University)",
  "confidence": "medium-high",
  "tags": [
    "реагирование на инциденты",
    "первоначальный доступ",
    "киберразведка",
    "страхование",
    "измерения"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально",
    "США"
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2023-48788",
    "CVE-2023-3519",
    "CVE-2024-21887",
    "CVE-2023-46805",
    "CVE-2024-3400"
  ],
  "ttps": [
    "T1078",
    "T1190",
    "T1133",
    "T1566"
  ],
  "tldr": "Исследователи Стэнфорда сравнили 31 отчёт DFIR-компаний, киберстраховщиков и агрегаторов (Verizon DBIR, Cyentia IRIS и др.) за три года. Отчёты не сходятся даже в главном векторе первоначального доступа: доля инцидентов через внешне доступные сервисы оценивается от 1,45% до 56%, а ни одна CVE не попала во все пять рейтингов самых эксплуатируемых уязвимостей.",
  "summary": "Авторы проверили 93 компании (66 DFIR-фирм, 24 киберстраховщика, 3 агрегатора): у 60 есть публикации, но только 25 выпускают отчёты с агрегированными данными по собственным инцидентам. Основной анализ — 21 отчёт по данным 2024 года и ещё 10 для трёхлетних трендов. Методология раскрыта слабо: размер выборки указан в 3 из 21 отчётов, география — в 8 из 21, разбивка по типам инцидентов — в 13 из 21, а долю инцидентов с неустановленным вектором называют лишь 2 из 17. Доля вымогательства колеблется от 15% (Palo Alto Networks) до 53% (Check Point), финансового мошенничества — от менее 1% (IRIS) до 32% (At-Bay). Злоупотребление учётными данными чаще всего называют главным вектором, но лишь половина отчётов ставит его на первое место; оценки — от 16% (Mandiant, Unit 42) до 67% (Rapid7), медиана 35,7%. Эксплуатация уязвимостей — медиана 22,5%, от 2,4% (eSentire) до «почти 50%» (Secureworks). У Unit 42 и Mandiant собственные списки векторов и списки техник ATT&CK внутренне противоречат друг другу. В пяти сопоставимых списках самых эксплуатируемых CVE нет ни одной общей; чаще всего (в 4 из 5) встречается CVE-2023-48788 (Fortinet). Рекомендации тоже расходятся: при фишинге обучение пользователей советуют чаще, чем MFA (12 из 15 против 11 из 15), а сокращать внешнюю поверхность атаки предлагают только 5 из 13 отчётов.",
  "key_findings": [
    "Наиболее устойчиво в отчётах повторяются три вектора первоначального доступа: злоупотребление учётными данными, эксплуатация уязвимостей и внешне доступные сервисы.",
    "Оценки долей расходятся на десятки процентных пунктов: учётные данные — от 16% до 67%, внешне доступные сервисы — от 1,45% до 56%.",
    "Ни одна CVE не входит во все пять сопоставимых списков самых эксплуатируемых; во всех списках доминируют уязвимости периферийных устройств.",
    "Отраслевые разбивки почти не информативны: доля инцидентов в финансах — от 1,5% до 23%, а поправку на число компаний в отрасли делают только 3 источника.",
    "Только 3 из 10 отчётов, рекомендующих MFA против захвата учётных записей, уточняют, что MFA должна быть устойчивой к фишингу.",
    "16 из 17 отчётов рекламируют продукты авторов; в 2 случаях продукт подаётся как единственный способ выполнить рекомендацию."
  ],
  "stats": [
    {
      "value": "31",
      "label": "отчёт DFIR-компаний, страховщиков и агрегаторов в анализе"
    },
    {
      "value": "35,7%",
      "label": "медианная доля инцидентов через скомпрометированные учётные данные (разброс 16–67%)"
    },
    {
      "value": "1,45–56%",
      "label": "разброс оценок доли атак через внешне доступные сервисы"
    },
    {
      "value": "0 из 5",
      "label": "CVE, общих для всех пяти списков самых эксплуатируемых"
    }
  ],
  "recommendations": [
    "Не строить приоритеты защиты по одному вендорскому отчёту: сверять несколько источников и учитывать клиентскую базу и методологию автора.",
    "В первую очередь закрывать три устойчивых вектора: учётные данные (MFA, устойчивая к фишингу), уязвимости периферийных устройств (патчи) и сокращение внешне доступных сервисов.",
    "При подготовке собственной статистики инцидентов раскрывать число случаев, определения типов инцидентов и долю случаев с неустановленным вектором.",
    "Хранить и защищать журналы так, чтобы при расследовании можно было установить реальный вектор входа, а не относить случай к «неизвестным»."
  ],
  "why_it_matters": "На вендорских отчётах строят бюджеты ИБ, страховые тарифы и государственные программы, но их цифры не согласуются между собой; работа показывает, каким выводам из них можно доверять, а каким нет.",
  "source_note": "Препринт arXiv:2612.00774 (01.12.2026), 19 страниц; выжимка по полному тексту. Сбор отчётов проведён в июне 2025 года, основная выборка — отчёты по данным 2024 года.",
  "limits": "Анализ вторичный: авторы сравнивают опубликованные отчёты, а не сами данные об инцидентах, и не могут установить, какой источник ближе к истине. Перечень компаний смещён в сторону американских, поиск отчётов проводился вручную в июне 2025 года и может быть неполным. Часть значений снята с диаграмм без подписей и приведена диапазонами. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Stanford researchers compared 31 reports from DFIR firms, cyber insurers and aggregators (Verizon DBIR, Cyentia IRIS and others) over three years. The reports do not even agree on the top initial access vector: estimates of incidents via externally exposed services range from 1.45% to 56%, and no CVE appears in all five lists of the most exploited vulnerabilities.",
    "summary": "The authors screened 93 companies (66 DFIR firms, 24 cyber insurers, 3 aggregators): 60 publish reports, but only 25 publish aggregated data from their own incidents. The core analysis covers 21 reports based on 2024 data plus 10 more for three-year trends. Methodology is poorly disclosed: sample size is given in 3 of 21 reports, geography in 8 of 21, a breakdown by incident type in 13 of 21, and only 2 of 17 state how often the initial access vector was unknown. The share of ransomware ranges from 15% (Palo Alto Networks) to 53% (Check Point), and financial fraud from under 1% (IRIS) to 32% (At-Bay). Credential misuse is the most frequently cited top vector, but only half of the reports rank it first; estimates run from 16% (Mandiant, Unit 42) to 67% (Rapid7), median 35.7%. Vulnerability exploitation has a median of 22.5%, from 2.4% (eSentire) to 'nearly 50%' (Secureworks). Unit 42 and Mandiant each contradict themselves between their own vector lists and their ATT&CK technique lists. The five comparable lists of most exploited CVEs share no common entry; the most cited is CVE-2023-48788 (Fortinet), in 4 of 5. Recommendations diverge too: for phishing, user training is recommended more often than MFA (12 of 15 vs 11 of 15), and only 5 of 13 reports advise reducing external exposure.",
    "key_findings": [
      "Three initial access vectors recur most consistently: credential misuse, vulnerability exploitation and externally exposed services.",
      "Share estimates differ by tens of percentage points: credentials from 16% to 67%, externally exposed services from 1.45% to 56%.",
      "No CVE appears in all five comparable most-exploited lists; edge-device vulnerabilities dominate every list.",
      "Sector breakdowns are barely informative: finance accounts for 1.5% to 23% of incidents, and only 3 sources correct for the number of companies per sector.",
      "Only 3 of the 10 reports recommending MFA against account misuse specify that it should be phishing-resistant.",
      "16 of 17 reports promote the authors' products; in 2 cases a product is presented as the only way to implement a recommendation."
    ],
    "stats": [
      {
        "value": "31",
        "label": "reports from DFIR firms, insurers and aggregators analysed"
      },
      {
        "value": "35.7%",
        "label": "median share of incidents via compromised credentials (range 16-67%)"
      },
      {
        "value": "1.45-56%",
        "label": "range of estimates for attacks via externally exposed services"
      },
      {
        "value": "0 of 5",
        "label": "CVEs shared by all five most-exploited lists"
      }
    ],
    "recommendations": [
      "Do not set defensive priorities from a single vendor report: cross-check several sources and account for each author's customer base and methodology.",
      "Address the three consistent vectors first: credentials (phishing-resistant MFA), edge-device vulnerabilities (patching) and reducing externally exposed services.",
      "When publishing your own incident statistics, disclose case counts, incident-type definitions and the share of cases with an unknown vector.",
      "Retain and protect logs so that investigations can establish the real entry vector instead of filing cases as 'unknown'."
    ],
    "why_it_matters": "Vendor reports drive security budgets, insurance pricing and government programmes, yet their figures do not agree; the study shows which conclusions from them can be trusted and which cannot.",
    "source_note": "arXiv preprint 2612.00774 (1 December 2026), 19 pages; summarised from the full text. Reports were collected in June 2025; the core sample is reports based on 2024 data.",
    "limits": "Secondary analysis: the authors compare published reports rather than underlying incident data and cannot tell which source is closest to the truth. The company list is biased toward US firms, and the manual search in June 2025 may be incomplete. Some values were read from unlabelled charts and are given as ranges. The preprint has not been peer reviewed."
  }
});
