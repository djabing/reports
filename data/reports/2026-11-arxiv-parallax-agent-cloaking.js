RDB.add({
  "id": "2026-11-arxiv-parallax-agent-cloaking",
  "vendor": "arxiv",
  "title": "Agent-Targeted Cloaking on the Web",
  "title_ru": "Клоакинг против ИИ-агентов: каждый пятый сайт отказывает агенту, которого обслужил бы как браузер",
  "url": "https://arxiv.org/abs/2611.38549",
  "pdf_url": "https://arxiv.org/pdf/2611.38549",
  "published": "2026-11-28",
  "date_precision": "day",
  "added": "2026-12-02",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Mu Chen, Zhimei Chen, Fakhri Karray (Mohamed bin Zayed University of Artificial Intelligence)",
  "confidence": "medium-high",
  "tags": [
    "ИИ-агенты",
    "веб-безопасность",
    "клоакинг",
    "измерения"
  ],
  "sectors": [
    "Интернет-сервисы"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Авторы создали Parallax — систему, которая одновременно смотрит на сайт глазами ИИ-агента и обычного браузера и отличает намеренную подмену контента от естественных изменений. На топ-10 000 Tranco заявленный ChatGPT-User получает ту же страницу на 74% сайтов, другую — на 5%, отказ — на 21%.",
  "summary": "Работа проверяет неявное допущение агентного веба: агент видит по URL ту же страницу, что и пользователь. Parallax сравнивает выдачу для заявленного агента и идентичного браузера, отделяет намеренное различие от «шума» страниц и находит сигнал, который его вызывает; ложные срабатывания — ниже 1%, восстановление подложенных различий — 97%. Отказы определяются в основном именем в User-Agent: при одинаковом движке, адресе и TLS-отпечатке ИИ-токены блокируются на 18–28% сайтов, токен Firefox — на 0,5%, неизвестный бот — на 5,7%. Эти отказы задаются небольшим числом посредников и не описаны в опубликованных политиках, при этом верифицированный фетчер вендора получает 77% страниц, отказанных самозаявленной копии. Контент, написанный только для агентов, встречается редко.",
  "key_findings": [
    "На топ-10 000 Tranco самозаявленный ChatGPT-User получает ту же страницу на 74% сайтов, иную — на 5% и отказ — на 21%.",
    "При прочих равных ИИ-токены в User-Agent блокируются на 18–28% сайтов против 0,5% для Firefox и 5,7% для неизвестного бота.",
    "Отказы задаются несколькими посредниками (CDN/антибот) и в основном не отражены в опубликованных политиках сайтов.",
    "Верифицированный фетчер вендора (тот же токен с опубликованного адреса) получает 77% страниц, на которых самозаявленный агент получает отказ.",
    "Отказы меняют ответы агентов пользователям на большинстве затронутых страниц; контент только для агентов встречается редко."
  ],
  "stats": [
    {
      "value": "21%",
      "label": "сайтов топ-10 000 отказывают заявленному ИИ-агенту"
    },
    {
      "value": "<1%",
      "label": "ложных срабатываний Parallax при 97% восстановленных различий"
    },
    {
      "value": "354 204",
      "label": "запроса к 19 678 страницам в основном прогоне"
    },
    {
      "value": "77%",
      "label": "отказанных страниц доступны верифицированному фетчеру"
    }
  ],
  "recommendations": [
    "Вендорам агентов — использовать верифицируемую идентичность (подписанные запросы, опубликованные адреса) вместо одной строки User-Agent.",
    "Владельцам сайтов и CDN — документировать политику для агентного трафика и проверять, не подменяется ли контент.",
    "При использовании веб-агентов в бизнес-процессах учитывать, что агент может видеть не то, что видит человек."
  ],
  "why_it_matters": "Агентный веб уязвим к скрытому манипулированию на уровне выдачи: сайт может незаметно для пользователя влиять на то, что агент ему сообщит, а верифицируемая идентичность агента становится базовым механизмом доверия.",
  "limits": "Препринт без рецензирования; код и результаты обещаны после принятия статьи. Детектор анализирует только текст — изменения изображений или цен без изменения текста не видны. Замеры охватывают одну неделю октября 2026 года и точки наблюдения авторов; часть доменов недоступна из-за национальной фильтрации.",
  "source_note": "Препринт arXiv 2611.38549 от 28.11.2026; цифры сверены с полным текстом (HTML-версия arXiv).",
  "en": {
    "tldr": "The authors built Parallax, which views a site simultaneously as an AI agent and as an ordinary browser and separates deliberate content differences from natural churn. On the Tranco top 10,000, a declared ChatGPT-User gets the same page on 74% of sites, a different page on 5% and a refusal on 21%.",
    "summary": "The paper tests an implicit assumption of the agentic web: that an agent sees the same page at a URL as the user would. Parallax compares what a site serves to a declared agent and an otherwise identical browser, separates deliberate treatment from page churn and traces each difference to its trigger, keeping false alarms below 1% while recovering 97% of planted differences. Refusals are driven mostly by the User-Agent name: with engine, address and TLS fingerprint fixed, AI tokens are denied on 18-28% of sites, a Firefox token on 0.5% and an unknown bot on 5.7%. These refusals are set by a few intermediaries and absent from published policies, while the vendor's verified fetcher receives 77% of pages refused to the self-declared copy. Agent-only content is rare.",
    "key_findings": [
      "On the Tranco top 10,000, a self-declared ChatGPT-User gets the same page on 74% of sites, a different one on 5% and a refusal on 21%.",
      "All else equal, AI tokens in the User-Agent are blocked on 18-28% of sites versus 0.5% for Firefox and 5.7% for an unknown bot.",
      "Refusals are set by a few intermediaries (CDN/anti-bot) and are mostly not reflected in published site policies.",
      "The vendor's verified fetcher (same token from a published address) receives 77% of pages that refuse the self-declared agent.",
      "Refusals change what agents tell users on most affected pages; agent-only content is rare."
    ],
    "stats": [
      {
        "value": "21%",
        "label": "of top-10,000 sites refuse a declared AI agent"
      },
      {
        "value": "<1%",
        "label": "Parallax false alarms with 97% of planted differences recovered"
      },
      {
        "value": "354,204",
        "label": "requests to 19,678 pages in the main sweep"
      },
      {
        "value": "77%",
        "label": "of refused pages served to the verified fetcher"
      }
    ],
    "recommendations": [
      "Agent vendors should use verifiable identity (signed requests, published addresses) instead of a User-Agent string alone.",
      "Site owners and CDNs should document agent traffic policies and check whether content is being swapped.",
      "When using web agents in business processes, account for the agent possibly seeing something different from a human."
    ],
    "why_it_matters": "The agentic web is open to covert manipulation at the serving layer: a site can invisibly influence what an agent tells its user, making verifiable agent identity a basic trust mechanism.",
    "limits": "Preprint, not peer-reviewed; code and results are promised upon acceptance. The detector reads text only, so image or price changes without text changes are missed. Sweeps cover one week of October 2026 from the authors' vantage points; some domains were unreachable due to national filtering.",
    "source_note": "arXiv preprint 2611.38549, 28 November 2026; figures checked against the full text (arXiv HTML version)."
  }
});
