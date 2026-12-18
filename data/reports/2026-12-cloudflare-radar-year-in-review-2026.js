RDB.add({
  "id": "2026-12-cloudflare-radar-year-in-review-2026",
  "vendor": "cloudflare",
  "title": "A year in milliseconds: 2026 Radar Year in Review",
  "title_ru": "Cloudflare Radar 2026: боты — 60% HTML-запросов, 137 отключений интернета и 73% соединений с постквантовым шифрованием",
  "url": "https://blog.cloudflare.com/radar-2026-year-in-review/",
  "pdf_url": "",
  "published": "2026-12-16",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "landscape",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "tags": [
    "годовой отчёт",
    "боты",
    "ИИ-краулеры",
    "отключения интернета",
    "постквантовая криптография",
    "безопасность маршрутизации"
  ],
  "sectors": [
    "Интернет-сервисы",
    "Все отрасли"
  ],
  "regions": [
    "Глобально",
    "Иран",
    "Ближний Восток"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Годовой обзор Cloudflare Radar за 2026 год: боты обеспечили около 60% HTML-запросов в сети Cloudflare, автоматизированный трафик на стабильных сайтах вырос на 94% против 27% у людей. Radar зафиксировал 137 отключений интернета, из них 40 — по решению властей; доля человеческих HTTPS-соединений с постквантовым шифрованием выросла до ~73%.",
  "summary": "Доля Google в верифицированном бот-трафике снизилась с 37% в январе до 26% в ноябре; ИИ-краулеры для обучения моделей достигли ~18% верифицированных запросов и с февраля обходят Googlebot по объёму; в четвёртом квартале Claude давал в среднем 50% запросов ИИ-агентов. Из 137 отключений 102 вызваны сбоями энергосистем, геополитическими конфликтами и отключениями по решению властей; Иран суммарно был офлайн 110 дней, а удары Ирана по дата-центрам AWS нарушили работу облачного региона в ОАЭ на 31 день. Постквантовый гибридный обмен ключами X25519MLKEM768 используется в ~73% человеческих HTTPS-соединений против ~60% в начале года; Cloudflare перенесла цель полного постквантового перехода, включая аутентификацию, с 2029 на 2027 год. Покрытие маршрутов IPv4 записями ROA выросло примерно до 70%, а число внедрений ASPA — примерно в 50 раз, до ~4500. Статистика DDoS в этом обзоре не приводится.",
  "key_findings": [
    "Автоматизированный трафик стал большинством: ~60% HTML-запросов, причём рост ботов (+94%) втрое опережает рост людей (+27%).",
    "ИИ-краулеры для обучения с февраля 2026 года обходят Googlebot по объёму запросов.",
    "Отключения по решению властей (40) и конфликты остаются ключевым фактором недоступности интернета; Иран был офлайн 110 дней.",
    "Постквантовое шифрование стало нормой для большинства человеческих HTTPS-соединений (~73%).",
    "Безопасность маршрутизации улучшается: ROA покрывают ~70% маршрутов IPv4, внедрения ASPA выросли в ~50 раз."
  ],
  "stats": [
    {
      "value": "~60%",
      "label": "HTML-запросов в сети Cloudflare приходится на ботов"
    },
    {
      "value": "137",
      "label": "отключений интернета, зафиксированных Radar в 2026 году"
    },
    {
      "value": "~73%",
      "label": "человеческих HTTPS-соединений с постквантовым шифрованием"
    },
    {
      "value": "110 дней",
      "label": "суммарно Иран был отключён от интернета"
    }
  ],
  "recommendations": [
    "Включать постквантовые гибридные алгоритмы обмена ключами на своих серверах и планировать переход аутентификации.",
    "Учитывать рост доли ботов и ИИ-агентов при защите веб-приложений и API.",
    "Публиковать ROA и внедрять ASPA для защиты маршрутов своих сетей."
  ],
  "why_it_matters": "Обзор фиксирует структурный сдвиг: интернет-трафик стал преимущественно машинным, а отключения и удары по инфраструктуре — регулярным фактором риска для доступности сервисов.",
  "source_note": "Блог Cloudflare, 16.12.2026; данные Cloudflare Radar по сети Cloudflare. Статистика DDoS и атак в этот обзор не входит.",
  "en": {
    "tldr": "Cloudflare Radar's 2026 Year in Review: bots accounted for about 60% of HTML requests on Cloudflare's network, with automated traffic on steady sites up 94% versus 27% for humans. Radar recorded 137 internet outages, 40 of them government-directed, and the share of human HTTPS connections using post-quantum encryption rose to about 73%.",
    "summary": "Google's share of verified bot traffic fell from 37% in January to 26% in November; AI training crawlers reached about 18% of verified requests and have out-crawled Googlebot since February; in Q4 Claude averaged 50% of AI agent requests. Of the 137 outages, 102 were caused by power failures, geopolitical conflict and government shutdowns; Iran was offline for 110 days in total, and Iranian strikes on AWS data centres disrupted the UAE cloud region for 31 days. The hybrid post-quantum key agreement X25519MLKEM768 is used in about 73% of human HTTPS connections, up from about 60% at the start of the year; Cloudflare moved its goal of full post-quantum protection, including authentication, from 2029 to 2027. ROA coverage of IPv4 routes rose to about 70%, and ASPA deployments grew roughly 50-fold to about 4,500. The review does not include DDoS statistics.",
    "key_findings": [
      "Automated traffic is now the majority: ~60% of HTML requests, with bot growth (+94%) three times human growth (+27%).",
      "AI training crawlers have out-crawled Googlebot since February 2026.",
      "Government shutdowns (40) and conflicts remain key drivers of internet outages; Iran was offline for 110 days.",
      "Post-quantum encryption is now the norm for most human HTTPS connections (~73%).",
      "Routing security is improving: ROAs cover ~70% of IPv4 routes and ASPA deployments grew ~50-fold."
    ],
    "stats": [
      {
        "value": "~60%",
        "label": "of HTML requests on Cloudflare's network come from bots"
      },
      {
        "value": "137",
        "label": "internet outages recorded by Radar in 2026"
      },
      {
        "value": "~73%",
        "label": "of human HTTPS connections use post-quantum encryption"
      },
      {
        "value": "110 days",
        "label": "total time Iran was offline"
      }
    ],
    "recommendations": [
      "Enable hybrid post-quantum key agreement on your servers and plan the migration of authentication.",
      "Account for the growing share of bots and AI agents when protecting web applications and APIs.",
      "Publish ROAs and deploy ASPA to protect your network's routes."
    ],
    "why_it_matters": "The review captures a structural shift: internet traffic is now mostly machine-generated, and outages and strikes on infrastructure are a recurring risk to service availability.",
    "source_note": "Cloudflare blog, 16 Dec 2026; Cloudflare Radar data from Cloudflare's network. DDoS and attack statistics are not part of this review."
  }
});
