RDB.add({
  "id": "2026-09-solar-blockchain-c2-dead-drop",
  "vendor": "solar",
  "title": "Blockchain и ВПО: децентрализованное зазеркалье",
  "title_ru": "Solar 4RAYS: как вредоносы прячут адреса C2 в блокчейне — от Cerber до Webrat с доменами .ton и клипера на 600+ контрактах Polygon",
  "url": "https://rt-solar.ru/solar-4rays/blog/7010/",
  "pdf_url": "",
  "published": "2026-09-24",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "other",
  "lang": "ru",
  "importance": 1,
  "tier": "analytics",
  "tags": ["блокчейн", "смарт-контракты", "TON", "блокчейн-C2", "стилеры", "EtherHiding"],
  "sectors": ["Кросс-отраслевой", "Криптовалюты"],
  "regions": ["Россия", "Глобально"],
  "actors": ["NyashTeam", "RTM"],
  "malware": ["Webrat (SalatStealer)", "TonResolver", "TrickMo", "Glupteba", "Cerber", "CLEARFAKE", "Aeternum"],
  "cves": [],
  "ttps": ["T1102.001", "T1568", "T1071.001", "T1090.001", "T1027", "T1573.001", "T1115"],
  "tldr": "Solar 4RAYS разобрала технику Blockchain Dead Drop — получение адреса управляющего сервера из транзакций, смарт-контрактов и доменов TON/Namecoin — на примерах от Cerber (2016) до семейств 2026 года. Собственные находки: стилер Webrat (SalatStealer) группы NyashTeam резолвит C2 через домены .ton, а клипер, возможно связанный с ботнетом Aeternum, использует более 600 похожих контрактов в сети Polygon.",
  "summary": "Обзор показывает эволюцию использования блокчейна для C2: Cerber (2016) формировал домен из адреса Bitcoin-кошелька, Glupteba (2019) хранил зашифрованный адрес C2 в поле OP_RETURN, RTM использовала децентрализованный DNS Namecoin (.bit), CLEARFAKE (EtherHiding, 2023) загружала вторую стадию из смарт-контракта Binance Smart Chain на взломанных сайтах WordPress — позже технику переняли группировки КНДР. В 2026 году в фокусе сеть TON: TonResolver читает домен C2 из собственного контракта, банковский троян TrickMo поднимает TON proxy на loopback и общается по ADNL, а новая версия стилера Webrat (SalatStealer) группы NyashTeam получила домены .ton. Исследователи нашли в конфигурации Webrat 8 адресов C2, из них 4 — домены TON, резолвящиеся через TONAPI без прямых DNS-запросов жертвы; «кошелёк» TON служит хранилищем IP-адреса в hex-виде. Анализ платежей показал продажу лицензий примерно за 1500 рублей и около 5000 USDT на одном из связанных кошельков. Отдельно описан клипер, возможно часть ботнета Aeternum, который получает домен из обфусцированных контрактов Polygon через бесплатный eth_call; найдено более 600 контрактов с похожей функциональностью, а смена C2 видна в транзакциях updateDomain. Вывод авторов: децентрализованная инфраструктура делает «отключение» C2 практически невозможным без блокировки легитимных ресурсов, а смена сервера требует лишь новой транзакции.",
  "key_findings": [
    "Блокчейн как «мёртвый ящик» для C2 эволюционировал от Bitcoin-транзакций (Cerber, Glupteba) и Namecoin (RTM) к смарт-контрактам BSC (EtherHiding) и сети TON.",
    "Новая версия стилера Webrat (SalatStealer) группы NyashTeam содержит 8 адресов C2, из них 4 — домены .ton, резолвящиеся через TONAPI без DNS-запросов жертвы.",
    "Клипер, возможно связанный с ботнетом Aeternum, читает домен C2 из обфусцированных контрактов Polygon; найдено более 600 похожих контрактов.",
    "Смена C2 требует только новой транзакции, а запрос домена через eth_call бесплатен и выглядит как обычное обращение к публичному RPC.",
    "Банковский троян TrickMo поднимает локальный TON proxy и маскирует связь с C2 под трафик узлов TON."
  ],
  "stats": [
    { "value": "600+", "label": "смарт-контрактов Polygon с функциональностью клипера" },
    { "value": "4 из 8", "label": "адресов C2 в конфигурации Webrat — домены TON" },
    { "value": "~1500 ₽", "label": "стоимость лицензии Webrat по анализу платежей" },
    { "value": "~5000 USDT", "label": "на одном из связанных кошельков на момент исследования" }
  ],
  "recommendations": [
    "Отслеживать в корпоративном трафике обращения к API и RPC блокчейнов (TONAPI, узлы BSC и Polygon, electrum-серверы), не связанные с бизнес-процессами.",
    "Контролировать запуск TON proxy и подозрительных локальных прокси на loopback.",
    "Проверять процессы, обращающиеся к доменам .ton и .bit и к RPC смарт-контрактов, и использовать IOC из исследования для поиска в инфраструктуре."
  ],
  "why_it_matters": "Децентрализованная C2-инфраструктура уже используется массовыми стилерами, ориентированными на русскоязычную аудиторию, и обходит привычные меры — блокировку доменов и изъятие серверов, поэтому защитникам нужны новые сигналы детектирования.",
  "source_note": "Выжимка по первоисточнику — блогу Solar 4RAYS (rt-solar.ru, 24.09.2026), автор — Pandora Hive Mind. Обзорная часть (Cerber, Glupteba, CLEARFAKE, TrickMo) опирается в том числе на публикации других исследователей; собственные данные — анализ Webrat (SalatStealer) и клипера на Polygon. Связь клипера с Aeternum авторы называют возможной.",
  "en": {
    "title": "Blockchain and malware: a decentralised looking-glass",
    "tldr": "Solar 4RAYS analysed the Blockchain Dead Drop technique - retrieving a command server address from transactions, smart contracts and TON/Namecoin domains - from Cerber (2016) to 2026 families. Its own findings: the Webrat (SalatStealer) stealer of the NyashTeam group resolves C2 via .ton domains, and a clipper possibly linked to the Aeternum botnet uses more than 600 similar contracts on Polygon.",
    "summary": "The review traces the evolution of blockchain-based C2: Cerber (2016) derived a domain from a Bitcoin wallet address, Glupteba (2019) stored an encrypted C2 address in the OP_RETURN field, RTM used Namecoin decentralised DNS (.bit), and CLEARFAKE (EtherHiding, 2023) loaded a second stage from a Binance Smart Chain smart contract on compromised WordPress sites - a technique later adopted by DPRK groups. In 2026 the focus is the TON network: TonResolver reads its C2 domain from its own contract, the TrickMo banking trojan runs a TON proxy on loopback and communicates over ADNL, and a new version of the Webrat (SalatStealer) stealer from the NyashTeam group gained .ton domains. The researchers found 8 C2 addresses in Webrat's configuration, 4 of them TON domains resolved through TONAPI with no direct DNS queries from the victim; a TON 'wallet' stores an IP address in hex form. Payment analysis showed licences sold for about 1,500 roubles and about 5,000 USDT on one linked wallet. Separately, a clipper possibly part of the Aeternum botnet retrieves its domain from obfuscated Polygon contracts via a free eth_call; more than 600 contracts with similar functionality were found, and C2 changes are visible in updateDomain transactions. The authors conclude that decentralised infrastructure makes taking down C2 practically impossible without blocking legitimate resources, while changing the server takes only a new transaction.",
    "key_findings": [
      "Blockchain as a C2 dead drop has evolved from Bitcoin transactions (Cerber, Glupteba) and Namecoin (RTM) to BSC smart contracts (EtherHiding) and the TON network.",
      "A new version of the Webrat (SalatStealer) stealer from NyashTeam contains 8 C2 addresses, 4 of them .ton domains resolved through TONAPI without DNS queries from the victim.",
      "A clipper possibly linked to the Aeternum botnet reads its C2 domain from obfuscated Polygon contracts; more than 600 similar contracts were found.",
      "Changing C2 requires only a new transaction, and querying the domain via eth_call is free and looks like an ordinary public RPC request.",
      "The TrickMo banking trojan runs a local TON proxy and disguises C2 communication as TON node traffic."
    ],
    "stats": [
      { "value": "600+", "label": "Polygon smart contracts with clipper functionality" },
      { "value": "4 of 8", "label": "C2 addresses in Webrat's configuration are TON domains" },
      { "value": "~1,500 RUB", "label": "Webrat licence price based on payment analysis" },
      { "value": "~5,000 USDT", "label": "on one linked wallet at the time of research" }
    ],
    "recommendations": [
      "Monitor corporate traffic for calls to blockchain APIs and RPC endpoints (TONAPI, BSC and Polygon nodes, electrum servers) unrelated to business processes.",
      "Watch for TON proxy launches and suspicious local proxies on loopback.",
      "Inspect processes that access .ton and .bit domains and smart-contract RPC endpoints, and use the IOCs from the research to hunt in the infrastructure."
    ],
    "why_it_matters": "Decentralised C2 infrastructure is already used by mass-market stealers aimed at Russian-speaking users and bypasses familiar measures such as domain blocking and server seizure, so defenders need new detection signals.",
    "source_note": "Summary based on the primary source, the Solar 4RAYS blog (rt-solar.ru, 24 September 2026), author Pandora Hive Mind. The review part (Cerber, Glupteba, CLEARFAKE, TrickMo) draws partly on other researchers' publications; original data covers the Webrat (SalatStealer) and Polygon clipper analysis. The authors describe the clipper's link to Aeternum as possible."
  }
});
