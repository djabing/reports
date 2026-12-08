RDB.add({
  "id": "2026-12-arxiv-iot-kev-guidelines-llm",
  "vendor": "arxiv",
  "title": "From Exploits to Guidelines: What LLMs Can and Cannot Automate in IoT Threat Intelligence",
  "title_ru": "Эксплуатируемые уязвимости IoT против 180 стандартов безопасности: две трети — инъекции и ошибки памяти, ETSI EN 303 645 почти не покрывает уязвимости платформ смартфонов и чипов; LLM уточняет CWE лучше каталога KEV, но не заменяет эксперта",
  "url": "https://arxiv.org/abs/2612.07019",
  "pdf_url": "https://arxiv.org/pdf/2612.07019",
  "published": "2026-12-04",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "peer_reviewed",
  "venue": "Воркшоп WAITI 2026 (AI for Cyber Threat Intelligence) при ACSAC 2026; препринт arXiv (cs.CR)",
  "authors": "Philipp Normann, Carlotta Tagliaro, Martina Lindorfer, Daniel Arp (TU Wien, Австрия)",
  "confidence": "medium",
  "tags": [
    "IoT",
    "CISA KEV",
    "CWE",
    "стандарты безопасности",
    "киберразведка",
    "LLM",
    "Cyber Resilience Act"
  ],
  "sectors": [
    "Производители устройств",
    "Потребители"
  ],
  "regions": [
    "Глобально",
    "ЕС"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1190",
    "T1068",
    "T1078.001"
  ],
  "tldr": "Исследователи TU Wien сопоставили 204 уязвимости IoT из каталога CISA KEV и 15 причин реальных инцидентов с 24 698 рекомендациями из 180 руководств по безопасности IoT с помощью LLM-конвейера стоимостью около 5 долларов. Инъекции и ошибки памяти — 130 из 204 эксплуатируемых уязвимостей; стандарт ETSI EN 303 645 применим к 57 из 58 уязвимостей устройств, но к 21 из 32 уязвимостей платформ смартфонов и чипов не применимо ни одно положение. LLM определяет точный CWE лучше, чем метка в KEV (33 против 25 из 40), но решать, конкретно ли рекомендация предотвращает уязвимость, по-прежнему должен человек.",
  "summary": "Работа проверяет, предотвращают ли руководства по безопасности IoT уязвимости, которые реально эксплуатируются, — вопрос, актуальный в связи с требованием Cyber Resilience Act ЕС выпускать продукты без известных эксплуатируемых уязвимостей. Конвейер на LLM (DeepSeek V4.1 Flash) отбирает IoT-записи из KEV (нашёл все 136 из 1152 отложенных записей при точности 0,87 против 43 у фильтра по ключевым словам), определяет корневую причину по тексту бюллетеней и отчётов, извлекает рекомендации из руководств и подбирает к каждой уязвимости подходящие меры. Каждый этап сверялся с ручной разметкой. Результаты по угрозам: из 204 IoT-уязвимостей KEV 70 — инъекции, 60 — ошибки памяти, 27 — контроль доступа; у устройств 117 из 130 доступны через сетевые сервисы, а у платформ смартфонов и чипов 46 из 74 — локальное повышение привилегий. Слабые и стандартные пароли лежат в основе лишь 3 записей KEV, но 7 из 15 дополнительных причин инцидентов вне KEV. 21% IoT-записей KEV помечены как, возможно, снятые с поддержки (против 5% в остальном каталоге). Метка CWE в KEV расходится с выверенной у 15 из 40 тестовых записей, а по всем 204 — категория слабости меняется у 33 (16%). Ручная оценка ETSI EN 303 645: для устройств положение применимо в 57 из 58 случаев и конкретно — в 25; для платформ смартфонов и чипов конкретных положений нет ни для одной уязвимости. LLM-судья пометил 195 из 204 уязвимостей как «конкретно покрытые», что не подтверждается людьми; эксперты сами расходятся в оценке конкретности (каппа 0,40). Стоимость всего прогона — около 4,7 доллара.",
  "key_findings": [
    "Инъекции (70) и ошибки памяти (60) составляют почти две трети из 204 эксплуатируемых IoT-уязвимостей каталога KEV; у устройств 117 из 130 доступны по сети.",
    "Стандартные пароли — причина лишь 3 записей KEV, но 7 из 15 причин реальных инцидентов вне KEV: каталог недооценивает этот вектор.",
    "ETSI EN 303 645 содержит применимое положение для 57 из 58 уязвимостей устройств, но для 21 из 32 уязвимостей платформ смартфонов и чипов — ни одного.",
    "Чтение исходных бюллетеней позволяет LLM точнее определить CWE, чем поле в KEV (33 против 25 из 40); метка KEV меняет категорию слабости у 16% записей.",
    "Решение, конкретно ли рекомендация предотвращает уязвимость, LLM автоматизировать не удалось: судья завышает покрытие (195 из 204), согласие экспертов умеренное."
  ],
  "stats": [
    {
      "value": "130 из 204",
      "label": "эксплуатируемых IoT-уязвимостей — инъекции и ошибки памяти"
    },
    {
      "value": "24 698",
      "label": "рекомендаций из 180 руководств проанализировано"
    },
    {
      "value": "21 из 32",
      "label": "уязвимостей платформ и чипов без применимого положения EN 303 645"
    },
    {
      "value": "≈4,7 $",
      "label": "стоимость обработки LLM по текущим ценам API"
    }
  ],
  "recommendations": [
    "Производителям IoT приоритизировать защиту от инъекций и ошибок памяти в сетевых сервисах, а также отказ от стандартных паролей — они покрывают большинство реально эксплуатируемых векторов.",
    "Не опираться только на поле CWE в KEV при сопоставлении уязвимостей с мерами защиты: уточнять корневую причину по исходным бюллетеням (это можно автоматизировать с LLM).",
    "При использовании LLM-судей в киберразведке явно проверять их способность отвечать «совпадения нет» и оставлять человеку оценку конкретности мер."
  ],
  "why_it_matters": "С вступлением в силу Cyber Resilience Act производителям нужно доказывать отсутствие известных эксплуатируемых уязвимостей; работа показывает, где стандарты закрывают реальные векторы атак, а где (платформы смартфонов, чипы) — нет, и насколько здесь можно доверять LLM.",
  "source_note": "Препринт arXiv:2612.07019 (v1 от 04.12.2026), принят на воркшоп WAITI 2026 при ACSAC 2026; выжимка по полному тексту HTML-версии. Размеченные данные, запросы и ответы LLM и конвейер опубликованы авторами.",
  "limits": "KEV ориентирован на США, неполон и включает только уязвимости с CVE; выборка инцидентов собрана вручную и нерепрезентативна; подсчёты отражают уязвимости, а не частоту атак. Оценивается текст руководств, а не их реализация производителями. Часть тестов мала (40 записей), каждая уязвимость в оценке EN 303 645 размечена одним автором. Проверена одна модель (DeepSeek V4.1 Flash), которая могла видеть записи KEV при обучении.",
  "en": {
    "tldr": "TU Wien researchers matched 204 IoT vulnerabilities from CISA's KEV catalog and 15 real-world incident causes against 24,698 recommendations from 180 IoT security guidelines with an LLM pipeline costing about 5 dollars. Injection and memory-safety bugs account for 130 of the 204 exploited vulnerabilities; ETSI EN 303 645 has an applicable provision for 57 of 58 device flaws, but none for 21 of 32 phone-platform and chip flaws. The LLM identifies the exact CWE better than KEV's label (33 vs 25 of 40), but deciding whether guidance specifically prevents a flaw still needs a human.",
    "summary": "The paper asks whether IoT security guidelines prevent the vulnerabilities actually exploited in practice, a question made pressing by the EU Cyber Resilience Act's requirement that products ship without known exploitable vulnerabilities. An LLM pipeline (DeepSeek V4.1 Flash) screens KEV for IoT entries (finding all 136 among 1,152 held-out entries at precision 0.87, versus 43 for a keyword filter), derives root causes from advisories and reports, extracts recommendations from guidelines and retrieves matching countermeasures for each flaw. Every stage is checked against human labels. On threats: of 204 KEV IoT vulnerabilities, 70 are injections, 60 memory-safety bugs and 27 access-control flaws; for devices 117 of 130 are reachable through network services, while 46 of 74 phone-platform and chip flaws are local privilege escalation. Weak or default credentials underlie only 3 KEV entries but 7 of 15 additional incident causes outside KEV. 21% of KEV IoT entries are flagged as possibly end of life (versus 5% for the rest of the catalog). KEV's CWE differs from the settled one for 15 of 40 test entries, and across all 204 the weakness category changes for 33 (16%). Manual rating of ETSI EN 303 645: for devices a provision applies in 57 of 58 cases and specifically in 25; for phone platforms and chips no flaw has a specific provision. The LLM judge marked 195 of 204 flaws as specifically covered, which humans do not support; the experts themselves disagree on specificity (kappa 0.40). The whole run cost about 4.7 dollars.",
    "key_findings": [
      "Injection (70) and memory-safety bugs (60) make up almost two thirds of the 204 exploited IoT vulnerabilities in KEV; for devices 117 of 130 are network-reachable.",
      "Default credentials cause only 3 KEV entries but 7 of 15 real incident causes outside KEV: the catalog under-represents this vector.",
      "ETSI EN 303 645 has an applicable provision for 57 of 58 device flaws but none for 21 of 32 phone-platform and chip flaws.",
      "Reading source advisories lets the LLM assign the CWE more accurately than KEV's field (33 vs 25 of 40); KEV's label changes the weakness category for 16% of entries.",
      "Judging whether a recommendation specifically prevents a flaw could not be automated: the judge overstates coverage (195 of 204) and expert agreement is moderate."
    ],
    "stats": [
      {
        "value": "130 of 204",
        "label": "exploited IoT vulnerabilities that are injection or memory-safety bugs"
      },
      {
        "value": "24,698",
        "label": "recommendations from 180 guidelines analysed"
      },
      {
        "value": "21 of 32",
        "label": "platform and chip flaws with no applicable EN 303 645 provision"
      },
      {
        "value": "~$4.7",
        "label": "LLM processing cost at current API prices"
      }
    ],
    "recommendations": [
      "IoT manufacturers should prioritise defences against injection and memory-safety bugs in network services and eliminate default credentials, which cover most actually exploited vectors.",
      "Do not rely only on KEV's CWE field when mapping vulnerabilities to controls: derive the root cause from source advisories (this can be automated with an LLM).",
      "When using LLM judges in threat intelligence, explicitly test their ability to answer 'no match' and leave the judgement of specificity to humans."
    ],
    "why_it_matters": "As the Cyber Resilience Act takes effect, manufacturers must show their products have no known exploited vulnerabilities; the paper shows where standards cover real attack vectors and where (phone platforms, chips) they do not, and how far LLMs can be trusted here.",
    "source_note": "arXiv preprint 2612.07019 (v1 of 4 December 2026), accepted at the WAITI 2026 workshop co-located with ACSAC 2026; summarised from the full HTML text. The authors released labelled data, LLM requests and responses and the pipeline.",
    "limits": "KEV is US-centric, incomplete and limited to vulnerabilities with CVEs; the incident sample is manually collected and non-representative; counts describe vulnerabilities, not attack frequency. The study evaluates what guidelines say, not how manufacturers implement them. Some tests are small (40 entries), and each flaw in the EN 303 645 rating was labelled by one author. Only one model was tested (DeepSeek V4.1 Flash), which may have seen KEV entries during training."
  }
});
