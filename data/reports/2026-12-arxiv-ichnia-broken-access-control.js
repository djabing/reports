RDB.add({
  "id": "2026-12-arxiv-ichnia-broken-access-control",
  "vendor": "arxiv",
  "title": "Ichnia: Semantic Effect Oracles for Black-Box Broken Access Control Detection in Web Applications",
  "title_ru": "Ichnia: LLM-тестирование методом «чёрного ящика» нашло 103 уязвимости нарушенного контроля доступа в 20 веб-приложениях, 31 новую и 18 CVE",
  "url": "https://arxiv.org/abs/2612.03182",
  "pdf_url": "https://arxiv.org/pdf/2612.03182",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Ruozhao Yang, Xiaofei Xie (Университет менеджмента Сингапура), Jiongchi Yu, Yuqiang Sun (Наньянский технологический университет, Сингапур), Junjie Wang (Тяньцзиньский университет, Китай)",
  "confidence": "medium-high",
  "tags": [
    "веб-уязвимости",
    "авторизация",
    "поиск уязвимостей",
    "безопасность приложений",
    "ИИ-агенты",
    "IDOR"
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
    "T1190"
  ],
  "tldr": "Нарушенный контроль доступа (BAC, первое место в OWASP Top 10) часто не виден по ответу сервера: несанкционированная операция меняет состояние приложения, но ответ выглядит обычным. Ichnia с помощью LLM выводит, какие последствия должна иметь операция, находит способ их проверить и сравнивает выполнение от имени разных пользователей. На 20 реальных приложениях на Java, PHP и Go найдено 103 уязвимости (31 ранее неизвестная, 18 CVE) при точности 94,5% и полноте 93,5%.",
  "summary": "Существующие инструменты «чёрного ящика» для поиска BAC (Autorize, EvoCrawl, BACScan) сравнивают ответы сервера или отслеживают внедрённые значения в последующих ответах и пропускают случаи, когда несанкционированная операция меняет состояние приложения или набор доступных действий без характерного ответа. Ichnia по веб-взаимодействиям выводит ожидаемые постусловия операции (например, «изменился e-mail пользователя 8»), ищет исполнимые пути их проверки через наблюдение состояния и пробные действия, калибрует эти проверки на авторизованных выполнениях и затем применяет их в дифференциальном тестировании от имени неавторизованного пользователя. На 20 приложениях (Java, PHP, Go) с основной моделью Ichnia нашла 103 уязвимости (72 известные и 31 новую) при 6 ложных срабатываниях; полнота на известных уязвимостях — 93,51% против 53,25% у лучшего базового инструмента BACScan при сопоставимой точности. Из 31 новой уязвимости 58,1% не нашёл ни один базовый инструмент; разработчики подтвердили 23, присвоено 18 CVE. Три повторных прогона дали 103, 101 и 103 находки (96,1% стабильно). Медианное время — 3,9 часа и 16,9 доллара на приложение (3,76 доллара на найденную уязвимость); с другими моделями (Claude Opus 4.8, Grok 4.7, DeepSeek-V4) результаты сопоставимы, DeepSeek-V4 в шесть раз дешевле при полноте на 9 п. п. ниже.",
  "key_findings": [
    "Ichnia нашла 103 уязвимости нарушенного контроля доступа в 20 реальных веб-приложениях (72 известные, 31 новая) при точности 94,50% и полноте 93,51%.",
    "Лучший существующий инструмент «чёрного ящика» BACScan нашёл 51 уязвимость при полноте 53,25%; Autorize и EvoCrawl — 39 и 23 при 15 и 12 ложных срабатываниях.",
    "58,1% новых уязвимостей не нашёл ни один базовый инструмент — это изменения связей и прав, которые не видны в прямом ответе сервера.",
    "Из 31 новой уязвимости разработчики подтвердили 23, присвоено 18 CVE.",
    "Стоимость: медиана 3,9 часа и 16,9 доллара на приложение, 3,76 доллара на найденную уязвимость; результат слабо зависит от модели."
  ],
  "stats": [
    {
      "value": "103",
      "label": "уязвимости BAC в 20 приложениях (31 новая)"
    },
    {
      "value": "18",
      "label": "новых CVE"
    },
    {
      "value": "93,5% vs 53,3%",
      "label": "полнота Ichnia и лучшего базового инструмента"
    },
    {
      "value": "3,76 $",
      "label": "стоимость одной найденной уязвимости"
    }
  ],
  "recommendations": [
    "При тестировании авторизации проверять не только ответ сервера, но и фактическое изменение состояния: повторно читать объект от имени владельца после попытки изменения другим пользователем.",
    "Включить в DAST и пентест сценарии межпользовательского и межподразделенческого изменения объектов (IDOR, изменение чужих профилей, связей и прав), а также вызовы административных API без сессии.",
    "Рассматривать LLM-управляемое дифференциальное тестирование как дополнение к ручным проверкам BAC: оно дешевле ручного аудита и находит классы ошибок, которые пропускают инструменты сравнения ответов."
  ],
  "why_it_matters": "Нарушенный контроль доступа — самая распространённая критичная категория веб-уязвимостей, и именно её плохо находят автоматические сканеры. Работа показывает практичный и недорогой способ автоматизировать поиск таких ошибок, подтверждённый новыми CVE.",
  "source_note": "Препринт arXiv:2612.03182 (v1 от 02.12.2026); выжимка по полному тексту. Идентификаторы CVE в работе не раскрываются по условиям ответственного раскрытия.",
  "limits": "Бенчмарк из 20 приложений восстановлен по публичным уведомлениям к работе BACAgent; оценивались уязвимые версии, на новых версиях и других приложениях результаты могут отличаться. Подготовка фикстур и проверка отчётов включали ручные суждения; результаты базовых инструментов зависят от их настройки. Известные уязвимости могли попасть в обучающие данные моделей. Покрытие зависит от достигнутых при обходе операций. Препринт не рецензирован.",
  "en": {
    "tldr": "Broken access control (BAC, number one in the OWASP Top 10) is often invisible in the server response: an unauthorised operation changes application state while the reply looks normal. Ichnia uses an LLM to infer what effects an operation should have, finds a way to observe them and compares executions as different users. On 20 real applications in Java, PHP and Go it found 103 vulnerabilities (31 previously unknown, 18 CVEs) at 94.5% precision and 93.5% recall.",
    "summary": "Existing black-box BAC tools (Autorize, EvoCrawl, BACScan) compare server responses or track injected values in later responses and miss cases where an unauthorised operation changes application state or available actions without a distinctive response. Ichnia infers an operation's expected postconditions from web interactions (for example, 'user 8's e-mail has changed'), searches for executable ways to verify them through state observations and behavioural probes, calibrates these checks on authorised executions and then applies them in differential testing as an unauthorised user. On 20 applications (Java, PHP, Go) with the primary model, Ichnia found 103 vulnerabilities (72 known and 31 new) with 6 false positives; recall on known vulnerabilities is 93.51% versus 53.25% for BACScan, the best baseline, at comparable precision. Of the 31 new vulnerabilities, 58.1% were missed by every baseline; developers confirmed 23 and 18 CVEs were assigned. Three repeated runs gave 103, 101 and 103 findings (96.1% stable). The median cost is 3.9 hours and 16.9 USD per application (3.76 USD per vulnerability found); other models (Claude Opus 4.8, Grok 4.7, DeepSeek-V4) give comparable results, with DeepSeek-V4 six times cheaper at 9 points lower recall.",
    "key_findings": [
      "Ichnia found 103 broken access control vulnerabilities in 20 real web applications (72 known, 31 new) at 94.50% precision and 93.51% recall.",
      "The best existing black-box tool, BACScan, found 51 at 53.25% recall; Autorize and EvoCrawl found 39 and 23 with 15 and 12 false positives.",
      "58.1% of the new vulnerabilities were missed by every baseline: relation and capability changes that do not show in the direct server response.",
      "Of the 31 new vulnerabilities, developers confirmed 23 and 18 CVEs were assigned.",
      "Cost: a median of 3.9 hours and 16.9 USD per application, 3.76 USD per vulnerability found; results depend only weakly on the model."
    ],
    "stats": [
      {
        "value": "103",
        "label": "BAC vulnerabilities in 20 applications (31 new)"
      },
      {
        "value": "18",
        "label": "new CVEs"
      },
      {
        "value": "93.5% vs 53.3%",
        "label": "recall of Ichnia and the best baseline"
      },
      {
        "value": "3.76 USD",
        "label": "cost per vulnerability found"
      }
    ],
    "recommendations": [
      "When testing authorisation, check the actual state change, not just the server response: re-read the object as its owner after another user attempts to modify it.",
      "Add cross-user and cross-department object modification scenarios (IDOR, changing other users' profiles, relations and permissions) and session-less calls to admin APIs to DAST and penetration tests.",
      "Treat LLM-driven differential testing as a complement to manual BAC checks: it is cheaper than manual audit and finds bug classes that response-comparison tools miss."
    ],
    "why_it_matters": "Broken access control is the most common critical class of web vulnerability and the one automated scanners handle worst. The study shows a practical, inexpensive way to automate finding such bugs, backed by new CVEs.",
    "source_note": "arXiv preprint 2612.03182 (v1 of 2 December 2026); summarised from the full text. The CVE identifiers are withheld in the paper under responsible disclosure.",
    "limits": "The 20-application benchmark was reconstructed from public advisories linked to the BACAgent study, and vulnerable versions were evaluated; results may differ on newer versions and other applications. Fixture construction and report verification involved human judgement, and baseline results depend on tool configuration. Known vulnerabilities may appear in model training data. Coverage depends on the operations reached during exploration. The preprint is not peer reviewed."
  }
});
