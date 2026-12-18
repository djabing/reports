RDB.add({
  "id": "2026-12-forescout-holiday-lure-fraud-infrastructure",
  "vendor": "forescout",
  "title": "Behind the Holiday Lure: Tracking Digital Fraud Infrastructure",
  "title_ru": "Forescout: инфраструктура праздничного мошенничества с подарочными картами живёт почти год — 476 хостов под PayPal и Walmart",
  "url": "https://www.forescout.com/blog/behind-the-holiday-lure-tracking-digital-fraud-infrastructure/",
  "pdf_url": "",
  "published": "2026-12-15",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "phishing",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "мошенничество",
    "подарочные карты",
    "имперсонация брендов",
    "фишинг",
    "генерация кода ИИ",
    "мошеннические сайты"
  ],
  "sectors": [
    "Частные пользователи",
    "Ритейл"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1583.001",
    "T1583.006",
    "T1566.002",
    "T1598.003",
    "T1656"
  ],
  "tldr": "Forescout Vedere Labs проследила инфраструктуру сезонного мошенничества с вознаграждениями и проверкой подарочных карт: 476 хостов на Cloudflare Pages имитировали PayPal, Walmart и сервисы аутентификации, собирая учётные данные почты, данные подарочных карт и криптоплатежи. Часть инфраструктуры оставалась активной почти год.",
  "summary": "Исследование началось с PayPal-страниц, ссылавшихся на домен contextio[.]one: по данным urlscan, 24 444 сканирования использовали тот же ресурсный домен и 23 687 — тот же HTML-отпечаток. Хосты делятся на 197 «аутентификационных», 98 PayPal, 95 Walmart TenX и 86 Walmart Reward; приманки варьируются от «криптовознаграждения» с внесением «комиссии за газ» до «десятикратного увеличения» подарочной карты. Для 97 PayPal-хостов с точным совпадением отпечатка медианный срок наблюдения составил 254 дня, максимальный — 360. Чекер баланса подарочных карт Apple содержал инструменты оператора для просмотра введённых карт и управления ответами — признак многопользовательской фишинговой кампании. Восемь промо-страниц с марта по ноябрь использовали один аффилиатный идентификатор, несмотря на смену брендов. На ряде страниц найдены артефакты ИИ-платформ разработки Lovable и v0. Forescout подчёркивает, что объём сканирований не равен числу жертв.",
  "key_findings": [
    "Сезонные приманки переиспользуют инфраструктуру между кампаниями и в течение всего года.",
    "476 хостов на Cloudflare Pages имитировали PayPal, Walmart и страницы проверки почты на 119 языковых конфигурациях.",
    "Медианный срок наблюдения PayPal-хостов — 254 дня, что говорит о слабом противодействии со стороны платформ.",
    "Мошеннические чекеры подарочных карт содержат панели оператора для работы с украденными картами.",
    "Артефакты Lovable и v0 указывают на использование ИИ-инструментов для быстрого создания мошеннических сайтов."
  ],
  "stats": [
    {
      "value": "476",
      "label": "хостов Cloudflare Pages в кластере мошеннических приложений"
    },
    {
      "value": "254 дня",
      "label": "медианный срок наблюдения 97 PayPal-хостов (максимум 360)"
    },
    {
      "value": "23 687",
      "label": "сканирований urlscan с идентичным HTML-отпечатком"
    },
    {
      "value": "119",
      "label": "языковых конфигураций у страниц «проверки почты»"
    }
  ],
  "recommendations": [
    "Проверять балансы и доставку только через официальные сайты и приложения ритейлеров и эмитентов.",
    "Не участвовать в «акциях», требующих покупки подарочной карты или криптоплатежа.",
    "Компаниям — блокировать новые и низкорепутационные домены и ненужные поддомены бесплатного хостинга, отслеживать имперсонацию бренда по отпечаткам кода, а не отдельным доменам."
  ],
  "why_it_matters": "Мошенническая инфраструктура живёт месяцами на бесплатных платформах хостинга и создаётся всё быстрее с помощью ИИ, поэтому блокировка отдельных доменов перед праздниками малоэффективна без отслеживания общих отпечатков.",
  "source_note": "Блог Forescout Vedere Labs (Sai Molige), 15.12.2026. Данные основаны на urlscan, архивах и анализе кода; число сканирований не отражает число жертв, факты мошенничества отдельных обменников не установлены.",
  "en": {
    "tldr": "Forescout Vedere Labs traced the infrastructure behind seasonal reward and gift-card-checker fraud: 476 Cloudflare Pages hosts impersonated PayPal, Walmart and authentication services to harvest email credentials, gift card details and crypto payments. Some of the infrastructure stayed live for almost a year.",
    "summary": "The research began with PayPal pages referencing contextio[.]one: urlscan showed 24,444 scans using the same resource domain and 23,687 using the same HTML fingerprint. The hosts split into 197 authentication, 98 PayPal, 95 Walmart TenX and 86 Walmart Reward; lures range from a 'crypto reward' requiring a 'gas fee' deposit to a tenfold gift card 'upgrade'. For 97 PayPal hosts with an exact fingerprint match the median observation span was 254 days and the longest 360. An Apple gift card balance checker contained operator tools for viewing submitted cards and controlling responses, a sign of a multi-user phishing operation. Eight promotional pages from March to November shared one affiliate ID despite changing brands. Several pages carried artefacts of the Lovable and v0 AI development platforms. Forescout stresses that scan volume does not equal the number of victims.",
    "key_findings": [
      "Seasonal lures reuse infrastructure across campaigns and throughout the year.",
      "476 Cloudflare Pages hosts impersonated PayPal, Walmart and email verification pages across 119 language configurations.",
      "The median observation span of PayPal hosts was 254 days, suggesting weak platform enforcement.",
      "Fraudulent gift card checkers include operator panels for handling stolen cards.",
      "Lovable and v0 artefacts point to AI tools being used to build fraud sites quickly."
    ],
    "stats": [
      {
        "value": "476",
        "label": "Cloudflare Pages hosts in the fraud application cluster"
      },
      {
        "value": "254 days",
        "label": "median observation span of 97 PayPal hosts (maximum 360)"
      },
      {
        "value": "23,687",
        "label": "urlscan scans with an identical HTML fingerprint"
      },
      {
        "value": "119",
        "label": "language configurations on the 'email verification' pages"
      }
    ],
    "recommendations": [
      "Check balances and deliveries only through official retailer and issuer sites and apps.",
      "Do not take part in 'promotions' that require buying a gift card or paying in crypto.",
      "Businesses should block new and low-reputation domains and unneeded free-hosting subdomains, and track brand impersonation by code fingerprints rather than individual domains."
    ],
    "why_it_matters": "Fraud infrastructure survives for months on free hosting platforms and is built ever faster with AI, so blocking individual domains before the holidays achieves little without tracking shared fingerprints.",
    "source_note": "Forescout Vedere Labs blog (Sai Molige), 15 Dec 2026. Based on urlscan, archives and code analysis; scan counts do not reflect victims, and fraud by individual exchange sites is not established."
  }
});
