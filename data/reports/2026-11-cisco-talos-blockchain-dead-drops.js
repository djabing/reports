RDB.add({
  "id": "2026-11-cisco-talos-blockchain-dead-drops",
  "vendor": "cisco-talos",
  "title": "The challenge of defending against bulletproof dead drops on public blockchains",
  "title_ru": "Cisco Talos: публичные блокчейны становятся «неуязвимыми тайниками» для конфигурации C2 — от EtherHiding до Solana и TRON",
  "url": "https://blog.talosintelligence.com/the-challenge-of-defending-against-bulletproof-dead-drops-on-public-blockchains/",
  "pdf_url": "",
  "published": "2026-11-18",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "landscape",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "блокчейн-C2",
    "инфраструктура атакующих",
    "EtherHiding",
    "обнаружение"
  ],
  "sectors": [
    "Кросс-отраслевой",
    "Криптовалюта"
  ],
  "regions": [
    "Глобально",
    "КНДР",
    "Иран"
  ],
  "tldr": "Cisco Talos разбирает, как злоумышленники переносят конфигурацию серверов управления в публичные блокчейны (Bitcoin, Ethereum/BNB Smart Chain, TRON, Solana), где её нельзя удалить, изменить или перехватить. Вредонос читает данные через RPC-запросы только на чтение, не оставляя транзакций, а смена адреса C2 не требует обновления бинарника.",
  "summary": "Обзор прослеживает эволюцию техники: ранние эксперименты вымогателя Cerber (2016–2017), ботнет Glupteba, читавший зашифрованные адреса C2 из транзакций Bitcoin (2019), кампания ClearFake группы UNC5142, перешедшая на хранение в смарт-контрактах после блокировок в облаке (EtherHiding), северокорейский кластер UNC5342 (Contagious Interview) с семействами JADESNOW и INVISIBLEFERRET на BNB Smart Chain — его конфигурация менялась более 20 раз за несколько месяцев, Lazarus с C2-конфигурацией в Solana (с марта 2026 года), иранские госгруппировки с резервной маршрутизацией через TRON и UAT-12643 с Overlord RAT, использующий записи SPL Memo в Solana. Talos объясняет выбор Solana высокой пропускной способностью (более 65 тыс. транзакций в секунду, подтверждение около 0,4 с) и ничтожной комиссией (около 0,000025 доллара за транзакцию) против 7 транзакций в секунду и 80-байтного лимита у Bitcoin. Поскольку запросы выглядят как обычная работа с блокчейном, статические блок-листы доменов бесполезны; Talos ожидает перехода атакующих к многоцепочечным резервным схемам.",
  "key_findings": [
    "Конфигурация C2 в публичных блокчейнах не может быть удалена, изменена или перехвачена (sinkhole) одной стороной.",
    "Вредонос читает записи через RPC только на чтение — без транзакций в цепочке, трафик похож на обычную работу с блокчейном.",
    "Технику используют и киберпреступники (ClearFake/UNC5142), и госгруппировки КНДР (UNC5342, Lazarus, UAT-12643) и Ирана (TRON).",
    "UNC5342 обновлял конфигурацию более 20 раз за несколько месяцев без замены вредоноса; Solana привлекает скоростью и комиссией около 0,000025 доллара.",
    "Talos ожидает многоцепочечных резервных схем и призывает считать блокчейн-инфраструктуру активным каналом связи угроз."
  ],
  "stats": [
    {
      "value": "20+",
      "label": "обновлений конфигурации UNC5342 за несколько месяцев"
    },
    {
      "value": "~$0,000025",
      "label": "комиссия за транзакцию в Solana"
    },
    {
      "value": "65 000+",
      "label": "транзакций в секунду у Solana против ~7 у Bitcoin"
    }
  ],
  "actors": [
    "UNC5142",
    "UNC5342",
    "Lazarus",
    "UAT-12643"
  ],
  "malware": [
    "Glupteba",
    "ClearFake",
    "JADESNOW",
    "INVISIBLEFERRET",
    "Overlord RAT",
    "Cerber"
  ],
  "cves": [],
  "ttps": [
    "T1102.001",
    "T1102",
    "T1071.001",
    "T1008"
  ],
  "recommendations": [
    "Блокировать или отслеживать исходящие запросы к публичным RPC-провайдерам (Infura, QuickNode, Tatum) и узлам блокчейнов там, где они не нужны бизнесу.",
    "Построить базовую линию активности разработчиков и выявлять частые автоматические вызовы eth_call, getTransaction, getSignaturesForAddress.",
    "Анализировать полезную нагрузку JSON-RPC на закодированные данные необычной длины и переходить от статических блок-листов к поведенческому детектированию."
  ],
  "why_it_matters": "Перенос C2 в блокчейны лишает защитников привычного инструмента — блокировки и перехвата доменов, поэтому контроль доступа к блокчейн-API и поведенческое детектирование становятся обязательными.",
  "source_note": "Выжимка по первоисточнику — блогу Cisco Talos (рубрика On The Radar, 18 ноября 2026 года, автор Chetan Raghuprasad). Материал во многом обобщает ранее опубликованные исследования других компаний и собственные наблюдения Talos по UAT-12643.",
  "en": {
    "tldr": "Cisco Talos examines how attackers move command-and-control configuration into public blockchains (Bitcoin, Ethereum/BNB Smart Chain, TRON, Solana), where it cannot be deleted, altered or sinkholed. Malware reads the data through read-only RPC queries that leave no transactions, and changing the C2 address requires no binary update.",
    "summary": "The overview traces the technique's evolution: early experiments by Cerber ransomware (2016-2017); the Glupteba botnet reading encrypted C2 addresses from Bitcoin transactions (2019); the ClearFake campaign by UNC5142, which moved to smart-contract storage after cloud takedowns (EtherHiding); the North Korean cluster UNC5342 (Contagious Interview) with the JADESNOW and INVISIBLEFERRET families on BNB Smart Chain, whose configuration changed more than 20 times in a few months; Lazarus with Solana-hosted C2 configuration (since March 2026); Iranian state actors using TRON for fallback routing; and UAT-12643 with Overlord RAT using Solana SPL Memo records. Talos attributes Solana's appeal to high throughput (over 65,000 transactions per second, ~0.4 s confirmation) and negligible fees (about USD 0.000025 per transaction), versus 7 transactions per second and an 80-byte limit on Bitcoin. Because the queries look like ordinary blockchain activity, static domain blocklists are useless; Talos expects attackers to move to multi-chain fallbacks.",
    "key_findings": [
      "C2 configuration in public blockchains cannot be deleted, altered or sinkholed by any single party.",
      "Malware reads records through read-only RPC with no on-chain transactions, so traffic resembles normal blockchain use.",
      "The technique is used both by cybercriminals (ClearFake/UNC5142) and by North Korean (UNC5342, Lazarus, UAT-12643) and Iranian (TRON) state actors.",
      "UNC5342 updated its configuration more than 20 times in a few months without replacing malware; Solana appeals with speed and fees of about USD 0.000025.",
      "Talos expects multi-chain fallbacks and urges treating blockchain infrastructure as an active threat communication channel."
    ],
    "stats": [
      {
        "value": "20+",
        "label": "UNC5342 configuration updates in a few months"
      },
      {
        "value": "~$0.000025",
        "label": "Solana fee per transaction"
      },
      {
        "value": "65,000+",
        "label": "Solana transactions per second vs ~7 for Bitcoin"
      }
    ],
    "recommendations": [
      "Block or monitor outbound requests to public RPC providers (Infura, QuickNode, Tatum) and blockchain nodes where business use does not require them.",
      "Baseline developer activity and flag high-frequency automated eth_call, getTransaction and getSignaturesForAddress calls.",
      "Inspect JSON-RPC payloads for encoded data of unusual length and move from static blocklists to behavior-based detection."
    ],
    "why_it_matters": "Moving C2 onto blockchains strips defenders of a familiar tool, domain blocking and sinkholing, making control of blockchain API access and behavioral detection essential.",
    "source_note": "Summary based on the primary source, the Cisco Talos blog (On The Radar, 18 November 2026, author Chetan Raghuprasad). The piece largely synthesizes previously published research by other companies plus Talos's own observations of UAT-12643."
  }
});
