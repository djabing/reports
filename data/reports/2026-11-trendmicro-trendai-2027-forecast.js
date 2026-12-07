RDB.add({
  "id": "2026-11-trendmicro-trendai-2027-forecast",
  "vendor": "trendmicro",
  "title": "TrendAI 2027 Security Forecast: AI Everywhere, All at Once",
  "title_ru": "TrendAI (Trend Micro): прогноз угроз на 2027 год — ИИ везде и сразу",
  "url": "https://www.trendaisecurity.com/en/resources-insights/research/trendai-2027-security-forecast",
  "pdf_url": "https://cdn.sanity.io/files/ch6z6vqj/production/532679fb587348f92ef1199f6d9a2e110500d77c.pdf/TrendAI-2027-Security-Forecast.pdf",
  "published": "2026-11-30",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "forecast",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "tags": [
    "прогноз 2027",
    "инфраструктура ИИ",
    "наступательный ИИ",
    "вымогатели",
    "госгруппировки"
  ],
  "sectors": [
    "Все отрасли",
    "Облачные сервисы"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Корпоративное подразделение Trend Micro (бренд TrendAI) выпустило прогноз на 2027 год: ИИ поможет преступникам связывать существующие инструменты и сокращать паузы между этапами атаки, мишенью станут учётные данные и среды разработки ИИ, а разрыв между скоростью поиска уязвимостей ИИ и патчингом будет расти.",
  "summary": "Прогноз представлен 30 ноября 2026 года на AWS re:Invent и разделён на три блока: субъекты и типы атак, поверхности атаки и условия, способствующие атакам. TrendAI ожидает, что ИИ будет не столько создавать новые атаки, сколько ускорять «киберпреступность как прислугу» — координацию существующих инструментов. Злоумышленники будут охотиться за учётными данными ИИ-сервисов, ИИ-шлюзами и средами разработки, чтобы получить вычислительные ресурсы, данные и доступ к связанным бизнес-приложениям; по данным профильных СМИ, TrendAI Research нашла более 23 тыс. открытых в интернет экземпляров LiteLLM, из них более 3 тыс. — с включённым MCP. Компания также предупреждает о риске масштабного сбоя ИТ из-за поспешно выпущенного защитного обновления, сохранении геополитической мотивации APT (шпионаж, доступ к критической инфраструктуре) и использовании ИИ вымогателями для анализа украденных данных.",
  "key_findings": [
    "ИИ сократит интервалы между этапами атаки, оставляя защитникам меньше времени на реакцию.",
    "Учётные данные ИИ-сервисов, ИИ-шлюзы и инструменты разработки станут новыми точками входа в компании; по данным СМИ, в сети открыто более 23 тыс. экземпляров LiteLLM, из них 3 тыс.+ с MCP.",
    "ИИ находит уязвимости быстрее, чем их успевают исправлять, и разрыв в 2027 году вырастет.",
    "Давление на вендоров ускорять выпуск патчей может привести к крупному сбою ИТ из-за дефектного обновления безопасности.",
    "Вымогатели сохранят шифрование и будут применять ИИ для поиска ценных записей и рычагов давления в украденных данных."
  ],
  "stats": [
    {
      "value": "23 000+",
      "label": "экземпляров LiteLLM доступны из интернета (по данным СМИ)"
    },
    {
      "value": "3 000+",
      "label": "из них с включённым MCP"
    },
    {
      "value": "3",
      "label": "блока прогноза: акторы, поверхности атаки, условия"
    }
  ],
  "recommendations": [
    "Использовать ИИ для приоритизации угроз и закрывать открытые системы до выхода исправлений.",
    "Исходить из того, что патч не удаляет уже проникшего атакующего, и искать механизмы закрепления, особенно в ИИ-нагрузках.",
    "Инвентаризировать и закрыть из интернета ИИ-шлюзы и прокси моделей, защищать ключи и учётные данные ИИ-сервисов."
  ],
  "why_it_matters": "Прогноз одного из крупнейших вендоров совпадает с общим трендом 2027 года: инфраструктура ИИ превращается в отдельную поверхность атаки, а скорость эксплуатации опережает цикл патчинга.",
  "source_note": "Страница прогноза TrendAI и пресс-релиз PR Newswire от 30.11.2026. Полный PDF (cdn.sanity.io) недоступен из среды; цифры по LiteLLM/MCP и прогноз о сбое из-за патча взяты из пересказа в профильных СМИ и требуют сверки с PDF.",
  "en": {
    "title": "TrendAI 2027 Security Forecast: AI Everywhere, All at Once",
    "tldr": "Trend Micro's enterprise unit (TrendAI brand) released its 2027 forecast: AI will help criminals chain existing tools and shorten gaps between attack stages, AI credentials and development environments will become targets, and the gap between AI-speed vulnerability discovery and patching will widen.",
    "summary": "The forecast was presented on 30 November 2026 at AWS re:Invent and covers three areas: threat actors and attack types, attack surfaces and enabling conditions. TrendAI expects AI to accelerate 'cybercrime as a servant', coordinating existing tools rather than inventing new attacks. Attackers will pursue AI service credentials, AI gateways and development environments to obtain compute, data and access to connected business applications; according to trade media, TrendAI Research found more than 23,000 internet-exposed LiteLLM instances, over 3,000 of them with MCP enabled. The company also warns of the risk of a major IT outage caused by a rushed security update, continued geopolitically driven APT activity (espionage, access to critical infrastructure) and ransomware operators using AI to mine stolen data.",
    "key_findings": [
      "AI will shorten the intervals between attack stages, leaving defenders less time to respond.",
      "AI service credentials, AI gateways and development tools will become new enterprise entry points; trade media report more than 23,000 exposed LiteLLM instances, 3,000+ with MCP.",
      "AI is finding vulnerabilities faster than they can be patched, and the gap will widen in 2027.",
      "Pressure on vendors to ship patches faster could lead to a major IT outage caused by a faulty security update.",
      "Ransomware operators will keep encrypting and use AI to find valuable records and extortion leverage in stolen data."
    ],
    "stats": [
      {
        "value": "23,000+",
        "label": "internet-exposed LiteLLM instances (per trade media)"
      },
      {
        "value": "3,000+",
        "label": "of them with MCP enabled"
      },
      {
        "value": "3",
        "label": "forecast areas: actors, attack surfaces, enabling conditions"
      }
    ],
    "recommendations": [
      "Use AI to prioritise threats and shield exposed systems before fixes are available.",
      "Assume patching does not evict an attacker already inside and hunt for persistence, especially in AI workloads.",
      "Inventory AI gateways and model proxies, remove their internet exposure and protect AI service keys and credentials."
    ],
    "why_it_matters": "A forecast from one of the largest vendors matches the wider 2027 trend: AI infrastructure is becoming its own attack surface, and exploitation speed is outpacing the patch cycle.",
    "source_note": "TrendAI forecast page and PR Newswire release of 30 November 2026. The full PDF (cdn.sanity.io) was unreachable from this environment; the LiteLLM/MCP figures and the patch-outage prediction come from trade media summaries and should be checked against the PDF."
  }
});
