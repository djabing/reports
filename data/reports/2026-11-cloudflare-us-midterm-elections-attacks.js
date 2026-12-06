RDB.add({
  "id": "2026-11-cloudflare-us-midterm-elections-attacks",
  "vendor": "cloudflare",
  "title": "Internet traffic and attacks during the 2026 U.S. midterm elections",
  "title_ru": "Cloudflare: 392 млн веб-атак на избирательные сайты США за год перед выборами 2026 года — в 180 раз больше, чем DDoS",
  "url": "https://blog.cloudflare.com/internet-traffic-2026-us-election/",
  "pdf_url": "",
  "published": "2026-11-19",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "industry",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "выборы",
    "веб-атаки",
    "DDoS",
    "WAF",
    "фишинг",
    "статистика"
  ],
  "sectors": [
    "Госсектор",
    "СМИ",
    "НКО и гражданское общество"
  ],
  "regions": [
    "США"
  ],
  "tldr": "Cloudflare проанализировала трафик и атаки на около 1400 защищаемых сайтов, связанных с промежуточными выборами в США 3 ноября 2026 года. Значимых DDoS-атак в день выборов не было, зато за 12 месяцев до выборов отражено 392 млн атак на уязвимости веб-сайтов избирательных органов — в 180 раз чаще DDoS и вдесятеро выше среднего по клиентам Cloudflare.",
  "summary": "Посещаемость государственных избирательных сайтов 3 ноября выросла на 363%: число запросов к сайтам штатов и муниципалитетов достигло около 602 млн против 130 млн 1 ноября (по остальной сети — +12%). Единственная значимая DDoS-атака пришлась на 2 ноября — 520 тыс. запросов против кандидата в Палату представителей от Калифорнии. Основная угроза — атаки на веб-уязвимости (в основном XSS и SQL-инъекции) с целью кражи учётных данных, дефейса или доступа к спискам избирателей: ежедневное число попыток выросло примерно с 200 тыс. в январе до около 2 млн в октябре с пиком в конце октября, за несколько недель до голосования. После раскрытия уязвимости php2shell 21 октября правила WAF на одном избирательном сайте штата на западе США сработали 22 октября более 9 тыс. раз. Для журналистов и гражданских организаций (Project Galileo) главной угрозой оставался DDoS: более 10,8 млрд запросов за 12 месяцев, крупнейшая атака — 3,04 млрд запросов на американское СМИ 10 сентября 2026 года. Среди писем участникам Cloudflare for Campaigns 3,9% были вредоносными (базовый уровень по клиентам — 4,8%), и около 42% из них проходили базовую почтовую аутентификацию.",
  "key_findings": [
    "В день выборов значимых DDoS-атак на около 1400 избирательных сайтов не было; трафик к сайтам штатов и муниципалитетов вырос на 363%, до около 602 млн запросов.",
    "За 12 месяцев отражено 392 млн атак на веб-уязвимости избирательных сайтов — в 180 раз чаще DDoS; число попыток в день выросло с ~200 тыс. в январе до ~2 млн в октябре.",
    "Пик атак пришёлся на конец октября, за несколько недель до голосования; после раскрытия php2shell WAF на одном сайте сработал более 9 тыс. раз за день.",
    "СМИ и гражданские организации получили более 10,8 млрд DDoS-запросов, крупнейшая атака — 3,04 млрд запросов на американское СМИ.",
    "3,9% писем политическим кампаниям были вредоносными, около 42% из них проходили базовую почтовую аутентификацию."
  ],
  "stats": [
    {
      "value": "392 млн",
      "label": "атак на веб-уязвимости избирательных сайтов за год"
    },
    {
      "value": "×180",
      "label": "веб-атак больше, чем DDoS"
    },
    {
      "value": "+363%",
      "label": "посещаемость избирательных сайтов в день выборов"
    },
    {
      "value": "3,04 млрд",
      "label": "запросов в крупнейшей DDoS-атаке на СМИ"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1190",
    "T1491.002",
    "T1498",
    "T1566"
  ],
  "recommendations": [
    "Готовить инфраструктуру избирательных сайтов к многократному росту легитимного трафика в день голосования.",
    "Держать защиту включённой круглый год, а не только в период выборов: пик атак приходится на недели до голосования.",
    "Использовать автоматически обновляемые управляемые правила WAF, чтобы защита от новых уязвимостей появлялась до их массовой эксплуатации."
  ],
  "why_it_matters": "Данные показывают, что основная угроза избирательной инфраструктуре — не громкие DDoS-атаки в день голосования, а длительные попытки эксплуатации веб-уязвимостей в предшествующие месяцы.",
  "source_note": "Выжимка по первоисточнику — блогу Cloudflare (19 ноября 2026 года). Данные охватывают только сайты, защищаемые Cloudflare в рамках Athenian Project, Cloudflare for Campaigns и Project Galileo.",
  "en": {
    "tldr": "Cloudflare analyzed traffic and attacks against roughly 1,400 protected sites linked to the 3 November 2026 US midterm elections. There were no significant DDoS attacks on Election Day, but in the 12 months before the vote it mitigated 392 million attacks on website vulnerabilities of election bodies, 180 times more often than DDoS and ten times the rate across Cloudflare customers.",
    "summary": "Visits to government election websites rose 363% on 3 November: requests to state and local sites reached about 602 million versus 130 million on 1 November (+12% across the rest of the network). The only significant DDoS attack came on 2 November, 520,000 requests against a California US House candidate. The main threat was attacks on web vulnerabilities (mostly XSS and SQL injection) aimed at stealing credentials, defacing sites or reaching voter records: daily attempts grew from about 200,000 in January to about 2 million in October, peaking in late October, weeks before the vote. After the php2shell vulnerability was disclosed on 21 October, WAF rules on one Western US state election site fired more than 9,000 times on 22 October. For journalists and civil society (Project Galileo), DDoS remained the main threat: more than 10.8 billion requests in 12 months, with the largest attack, 3.04 billion requests, hitting a US news organization on 10 September 2026. Of emails to Cloudflare for Campaigns participants, 3.9% were malicious (customer baseline 4.8%), and about 42% of those passed basic email authentication.",
    "key_findings": [
      "No significant DDoS attacks hit the ~1,400 election sites on Election Day; traffic to state and local sites rose 363% to about 602 million requests.",
      "392 million attacks on election site web vulnerabilities were mitigated in 12 months, 180 times more often than DDoS; daily attempts grew from ~200,000 in January to ~2 million in October.",
      "Attacks peaked in late October, weeks before the vote; after the php2shell disclosure, WAF fired more than 9,000 times in a day on one site.",
      "News and civil society organizations received more than 10.8 billion DDoS requests; the largest attack was 3.04 billion requests against a US news outlet.",
      "3.9% of emails to political campaigns were malicious, and about 42% of those passed basic email authentication."
    ],
    "stats": [
      {
        "value": "392M",
        "label": "web vulnerability attacks on election sites in a year"
      },
      {
        "value": "x180",
        "label": "more web attacks than DDoS"
      },
      {
        "value": "+363%",
        "label": "election site visits on Election Day"
      },
      {
        "value": "3.04B",
        "label": "requests in the largest DDoS attack on a news outlet"
      }
    ],
    "recommendations": [
      "Prepare election site infrastructure for multi-fold surges of legitimate traffic on voting day.",
      "Keep protections active year-round, not only during elections: attacks peak in the weeks before the vote.",
      "Use automatically updated managed WAF rules so protection against new vulnerabilities is in place before mass exploitation."
    ],
    "why_it_matters": "The data shows that the main threat to election infrastructure is not headline DDoS on voting day but sustained web vulnerability exploitation attempts in the preceding months.",
    "source_note": "Summary based on the primary source, the Cloudflare blog (19 November 2026). Data covers only sites protected by Cloudflare under the Athenian Project, Cloudflare for Campaigns and Project Galileo."
  }
});
