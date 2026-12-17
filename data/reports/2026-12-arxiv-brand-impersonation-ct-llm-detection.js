RDB.add({
  "id": "2026-12-arxiv-brand-impersonation-ct-llm-detection",
  "vendor": "arxiv",
  "title": "Automated Brand Impersonation Detection through Proactive Domain Discovery and AI-Assisted Classification",
  "title_ru": "Поиск фишинговых клонов бренда по логам Certificate Transparency с LLM-классификацией: один баннер «учения по безопасности» обрушил детектирование лучшей модели с 97% до 4%",
  "url": "https://arxiv.org/abs/2612.18826",
  "pdf_url": "https://arxiv.org/pdf/2612.18826",
  "published": "2026-12-11",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "phishing",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Bence Korpa, Gergely Zsolt Kovács, Richard A. Dubniczky (Университет имени Лоранда Этвёша, Будапешт)",
  "confidence": "medium",
  "tags": [
    "фишинг",
    "защита бренда",
    "Certificate Transparency",
    "промпт-инъекции",
    "LLM",
    "детектирование"
  ],
  "sectors": [
    "Финансы"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1566.002",
    "T1583.001",
    "T1656"
  ],
  "tldr": "Исследователи ELTE описали работающий в продуктиве конвейер защиты одного бренда (банка) от фишинговых клонов: отбор новых доменов из логов Certificate Transparency, повторный обход «спящих» доменов, локальный детектор логотипа и две мультимодальные LLM. Комбинация дала 97,6% обнаружения на клонах с промпт-инъекциями при стоимости около 1,4 доллара за тысячу страниц, тогда как отдельная LLM обманывалась одним баннером.",
  "summary": "Конвейер из пяти этапов: CatBoost-классификатор отбирает из потока сертификатов CT домены, похожие на бренд; подозрительные домены попадают в список наблюдения и переобходятся по затухающему графику, чтобы поймать момент, когда припаркованный домен сменит содержимое; каждую новую версию страницы оценивают локальный детектор логотипа (57 мс на страницу на потребительской GPU) и две мультимодальные LLM, читающие скриншот и HTML. Оценка на 3324 страницах: 557 клонов главной страницы бренда, сгенерированных 49 разными LLM, 900 клонов, модифицированных атакующей моделью девятью стратегиями промпт-инъекций без нарушения фишинговой функциональности, реальные страницы, размеченные аналитиками, легитимные страницы других банков и сервисов и 1171 случайная главная страница национальной доменной зоны. Ключевой результат об уязвимости LLM: баннер, объявляющий страницу «санкционированными учениями по безопасности», снизил детектирование лучшей модели (GPT-6 Luna Decisions) до 4%, хотя Claude Haiku 5.5 на тех же страницах сохранила 96%; Haiku, в свою очередь, пропускала 12% немодифицированных клонов. Решающее правило требует логотип плюс слабую поддержку любой из LLM либо высокий средний балл двух моделей: итог — 99,5% синтетических клонов, 97,6% клонов с инъекциями (81% при худшей стратегии), все 11 реальных фишинговых страниц, 0% ложных срабатываний на отобранных легитимных страницах и 1,2% на случайных. Каскадный запуск (вторая модель нужна лишь для ~6% обычных страниц) снижает стоимость на 58%, до 1,38 доллара за тысячу страниц.",
  "key_findings": [
    "LLM как единственный классификатор фишинга ненадёжна: текст на странице контролирует атакующий, и одна фраза может отключить детектирование конкретной модели.",
    "Разные модели ломаются на разных инъекциях, поэтому две LLM разных производителей плюс нечувствительный к тексту детектор логотипа дают устойчивость.",
    "Детектор логотипа не обмануть текстом, но он пропускает клоны без логотипа (5% синтетических и 2 из 4 размеченных реальных фишинговых страниц) и срабатывает на собственных страницах бренда.",
    "Проактивный мониторинг CT с повторным обходом позволяет ловить фишинговые домены до появления в блок-листах, включая домены, сначала припаркованные за безобидным содержимым.",
    "Генерация убедительного клона сайта с помощью LLM стоит копейки: 557 клонов обошлись в 4,51 доллара, 87% получили оценку сходства не ниже 8 из 10."
  ],
  "stats": [
    {
      "value": "97% → 4%",
      "label": "детектирование лучшей LLM до и после баннера «санкционированные учения по безопасности»"
    },
    {
      "value": "97,6%",
      "label": "клонов с промпт-инъекциями обнаружил комбинированный классификатор"
    },
    {
      "value": "1,2%",
      "label": "ложных срабатываний на 1171 случайной главной странице"
    },
    {
      "value": "$1,38",
      "label": "стоимость анализа тысячи страниц в каскадном режиме"
    }
  ],
  "recommendations": [
    "Не строить антифишинговую классификацию на одной LLM: комбинировать модели разных производителей с сигналами, нечувствительными к тексту страницы (логотип, инфраструктура).",
    "Тестировать LLM-классификаторы на устойчивость к промпт-инъекциям в контенте страницы, включая фразы о «легитимных учениях» и «предварительной проверке».",
    "Мониторить логи Certificate Transparency на домены, похожие на бренд, и переобходить подозрительные домены, а не проверять их один раз.",
    "Не раскрывать пороги и детали решающих правил боевых детекторов, чтобы не облегчать подстройку инъекций."
  ],
  "why_it_matters": "LLM всё шире используются для автоматической проверки ссылок и страниц; работа на реальном продуктивном конвейере показывает, что атакующий может «уговорить» такой классификатор одной строкой текста, и даёт практичную архитектуру, устойчивую к этому.",
  "limits": "Препринт без рецензирования. Защищается один бренд (банк), большинство фишинговых страниц синтетические: реальных — всего 11, часть найдена с помощью того же детектора логотипа. Пороги решающего правила не раскрыты (авторы проверили его логистической регрессией с кросс-валидацией), один из порогов подобран на тех же группах, на которых получены результаты. Инъекции генерировала одна атакующая модель без обратной связи, адаптивный атакующий может быть сильнее. Случайные страницы считались легитимными без ручной проверки.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2612.18826v1 от 11.12.2026.",
  "en": {
    "tldr": "ELTE researchers describe a production pipeline protecting a single brand (a bank) from phishing clones: selecting new domains from Certificate Transparency logs, re-crawling dormant domains, a local logo detector and two multimodal LLMs. The combination detected 97.6% of prompt-injected clones at about USD 1.4 per thousand pages, whereas a single LLM was fooled by one banner.",
    "summary": "The five-stage pipeline works as follows: a CatBoost classifier selects brand-like domains from the CT certificate stream; suspicious domains enter a watchlist and are re-crawled on a falloff schedule to catch the moment a parked domain changes content; each new page version is scored by a local logo detector (57 ms per page on a consumer GPU) and two multimodal LLMs that read both screenshot and HTML. Evaluation covers 3,324 pages: 557 clones of the brand's homepage generated by 49 different LLMs, 900 clones modified by an attacker model with nine prompt-injection strategies without breaking phishing functionality, real analyst-labelled pages, legitimate pages of other banks and services, and 1,171 random homepages from the national domain zone. The key LLM weakness: a banner presenting the page as an 'authorized security exercise' reduced the best model (GPT-6 Luna Decisions) to 4% detection, while Claude Haiku 5.5 still caught 96% of the same pages; Haiku, in turn, missed 12% of unmodified clones. The decision rule requires the logo plus weak support from either LLM, or a high mean score of both models: the result is 99.5% of synthetic clones, 97.6% of injected clones (81% under the worst strategy), all 11 real phishing pages, 0% false positives on curated legitimate pages and 1.2% on random ones. Cascade execution (the second model is needed for only about 6% of ordinary pages) cuts cost by 58%, to USD 1.38 per thousand pages.",
    "key_findings": [
      "An LLM as the sole phishing classifier is unreliable: page text is attacker-controlled, and a single phrase can disable a given model's detection.",
      "Different models break on different injections, so two LLMs from different vendors plus a text-insensitive logo detector provide robustness.",
      "The logo detector cannot be fooled by text, but it misses clones without a logo (5% of synthetic ones and 2 of 4 labelled real phishing pages) and fires on the brand's own pages.",
      "Proactive CT monitoring with re-crawling catches phishing domains before they reach blocklists, including domains initially parked behind harmless content.",
      "Generating a convincing site clone with an LLM is cheap: 557 clones cost USD 4.51, and 87% scored at least 8 out of 10 for visual fidelity."
    ],
    "stats": [
      {
        "value": "97% → 4%",
        "label": "detection by the best LLM before and after an 'authorized security exercise' banner"
      },
      {
        "value": "97.6%",
        "label": "of prompt-injected clones detected by the combined classifier"
      },
      {
        "value": "1.2%",
        "label": "false positives on 1,171 random homepages"
      },
      {
        "value": "$1.38",
        "label": "cost of analysing a thousand pages in cascade mode"
      }
    ],
    "recommendations": [
      "Do not build phishing classification on a single LLM: combine models from different vendors with signals insensitive to page text (logo, infrastructure).",
      "Test LLM classifiers for robustness to prompt injection in page content, including phrases about 'legitimate exercises' and 'pre-verification'.",
      "Monitor Certificate Transparency logs for brand-like domains and re-crawl suspicious domains rather than checking them once.",
      "Do not disclose thresholds and decision-rule details of production detectors, to avoid making injection tuning easier."
    ],
    "why_it_matters": "LLMs are increasingly used to vet links and pages automatically; this work on a real production pipeline shows that an attacker can talk such a classifier out of a verdict with one line of text, and offers a practical architecture that withstands it.",
    "limits": "Non-peer-reviewed preprint. A single brand (a bank) is protected and most phishing pages are synthetic: only 11 are real, some found with help from the same logo detector. Decision-rule thresholds are withheld (the authors validated the rule with a cross-validated logistic regression), and one threshold was chosen on the same groups used for reporting. Injections were generated by a single attacker model without feedback, so an adaptive attacker may be stronger. Random homepages were assumed benign without manual review.",
    "source_note": "Summary based on the full text of arXiv:2612.18826v1, 11 Dec 2026."
  }
});
