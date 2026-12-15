RDB.add({
  "id": "2026-12-arxiv-weak-nonces-ten-billion-signatures",
  "vendor": "arxiv",
  "title": "Harvesting Private Keys at Internet Scale: A Ten Billion Signature Study of Weak Nonces in Digital Signatures",
  "title_ru": "Сбор закрытых ключей в масштабе интернета: анализ 10 млрд подписей ECDSA, Schnorr и EdDSA выявил 410 тыс. ключей, вскрываемых из-за слабых nonce",
  "url": "https://arxiv.org/abs/2612.18307",
  "pdf_url": "https://arxiv.org/pdf/2612.18307",
  "published": "2026-12-11",
  "date_precision": "day",
  "added": "2026-12-15",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "peer_reviewed",
  "venue": "NDSS Symposium 2027 (22–26 марта 2027, Сеул); версия arXiv (cs.CR)",
  "authors": "Samson Umezulike, Sebastian Strasda, Fabian Ising (Fraunhofer SIT / ATHENE, HNFIZ Cybersecurity), Fabian Bäumer, Marcus Brinkmann (Рурский университет Бохума), Sebastian Schinzel (Fraunhofer SIT, Мюнстерский университет прикладных наук), Германия",
  "confidence": "high",
  "tags": [
    "криптография",
    "цифровые подписи",
    "криптовалюты",
    "блокчейн",
    "восстановление ключей"
  ],
  "sectors": [
    "Финансы",
    "Криптовалюты",
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Авторы проанализировали более 10,6 млрд подписей ECDSA, Schnorr (BIP340) и EdDSA из 70 источников — блокчейнов, TLS, SSH и DNSSEC — и восстановили 410 566 закрытых ключей из-за смещённых или повторно использованных nonce. Наибольшие средства (около 6,5 млн долларов) — на 678 ключах Bitcoin Taproot, хотя BIP340 предписывает безопасную генерацию nonce.",
  "summary": "Подписи на эллиптических кривых требуют уникального непредсказуемого nonce на каждую подпись: его повтор или частичная предсказуемость позволяют вычислить закрытый ключ по одним только публичным подписям (через задачу скрытого числа и решётки). Исследователи собрали крупнейший корпус: 9,47 млрд подписей ECDSA (TLS, SSH, DNSSEC, Bitcoin, Ethereum, Solana, Cardano), 309,8 млн подписей BIP340 и 918,7 млн подписей Ed25519, и расширили поиск смещений на внутренние байтовые позиции и временные окна. Итог: 4 880 ключей ECDSA, в том числе 3 ключа TLS, 4 ключа SSH и 707 в основном просроченных ключей DNSSEC у управляемых провайдеров; 678 ключей BIP340 со средствами около 102,8 BTC; 394 567 ключей (779 кошельков) Cardano и 2 876 ключей Solana из-за повторного использования nonce между ключами в одной транзакции, кошельки в основном пусты. Ключевой вывод: повтор nonce между ключами определяется архитектурой подписания, а не схемой, — он возникает там, где один оператор подписывает сразу за много ключей. Авторы публикуют потоковый конвейер анализа и обсуждают трудности ответственного раскрытия в псевдонимных криптовалютах.",
  "key_findings": [
    "Из 10,7 млрд подписей восстановлено 410 566 закрытых ключей, связанных с активами примерно на 6,6 млн долларов.",
    "Даже схемы с детерминированной или ключезависимой генерацией nonce (BIP340, Ed25519) уязвимы на практике из-за ошибок реализаций.",
    "Повтор nonce между ключами возникает там, где один оператор подписывает за многие ключи: консолидации Cardano, плательщики комиссий Solana, управляемые DNSSEC-провайдеры.",
    "В TLS и SSH уязвимых ключей единицы (3 и 4) — проблемы в основном в блокчейн-экосистемах.",
    "Смещение всего в 6 фиксированных бит достаточно для восстановления ключа при 52 подписях на ключ."
  ],
  "stats": [
    {
      "value": "10,7 млрд",
      "label": "проанализированных подписей из 70 источников"
    },
    {
      "value": "410 566",
      "label": "восстановленных закрытых ключей"
    },
    {
      "value": "678",
      "label": "ключей Bitcoin Taproot (BIP340) с ≈102,8 BTC"
    },
    {
      "value": "≈6,6 млн $",
      "label": "средств на уязвимых ключах"
    }
  ],
  "recommendations": [
    "Разработчикам кошельков и подписывающих сервисов проверять реализацию генерации nonce на соответствие RFC 6979 / BIP340 и тестировать на смещения.",
    "Не использовать один nonce при совместном подписании за несколько ключей в одной операции.",
    "Операторам DNSSEC и управляемых сервисов подписи провести аудит генерации nonce и ротацию ключей.",
    "Владельцам средств на потенциально затронутых кошельках переводить активы на новые ключи."
  ],
  "why_it_matters": "Работа показывает, что тихие ошибки генерации nonce продолжают ставить под угрозу реальные активы и инфраструктуру, а стандарты не защищают от некорректных реализаций.",
  "source_note": "Статья принята на NDSS 2027, версия arXiv:2612.18307 (v1 от 11.12.2026); выжимка по HTML-версии полного текста.",
  "limits": "Выводы ограничены собранными источниками и датами среза; для ряда источников (например, Solana) использована выборка, а не полная история. Ищутся только смещения в одном сегменте nonce — многосегментные смещения не охвачены. Оценка средств в долларах привязана к курсу на дату среза. Ответственное раскрытие владельцам псевдонимных кошельков во многих случаях невозможно.",
  "en": {
    "tldr": "The authors analysed over 10.6 billion ECDSA, Schnorr (BIP340) and EdDSA signatures from 70 sources (blockchains, TLS, SSH and DNSSEC) and recovered 410,566 private keys due to biased or reused nonces. Most funds (about 6.5 million USD) sit on 678 Bitcoin Taproot keys, even though BIP340 prescribes safe nonce generation.",
    "summary": "Elliptic curve signatures need a unique, unpredictable nonce per signature: reuse or partial predictability lets an attacker compute the private key from public signatures alone (via the hidden number problem and lattices). The researchers built the largest corpus to date: 9.47 billion ECDSA signatures (TLS, SSH, DNSSEC, Bitcoin, Ethereum, Solana, Cardano), 309.8 million BIP340 signatures and 918.7 million Ed25519 signatures, and extended bias search to internal byte positions and time windows. Results: 4,880 ECDSA keys, including 3 TLS keys, 4 SSH keys and 707 mostly expired DNSSEC keys at managed providers; 678 BIP340 keys holding about 102.8 BTC; and 394,567 Cardano keys (779 wallets) and 2,876 Solana keys from cross-key nonce reuse within a single transaction, with wallets mostly empty. The key insight: cross-key nonce reuse follows the signing architecture rather than the scheme, appearing wherever one operator signs for many keys at once. The authors release a streaming analysis pipeline and discuss the difficulty of responsible disclosure in pseudonymous cryptocurrencies.",
    "key_findings": [
      "From 10.7 billion signatures, 410,566 private keys were recovered, linked to assets worth about 6.6 million USD.",
      "Even schemes with deterministic or key-dependent nonce generation (BIP340, Ed25519) fail in practice because of implementation errors.",
      "Cross-key nonce reuse occurs wherever one operator signs for many keys: Cardano consolidations, Solana fee payers, managed DNSSEC providers.",
      "TLS and SSH have only a handful of vulnerable keys (3 and 4); problems are concentrated in blockchain ecosystems.",
      "A bias of just 6 fixed bits is enough to recover a key given 52 signatures per key."
    ],
    "stats": [
      {
        "value": "10.7 bn",
        "label": "signatures analysed from 70 sources"
      },
      {
        "value": "410,566",
        "label": "private keys recovered"
      },
      {
        "value": "678",
        "label": "Bitcoin Taproot (BIP340) keys holding about 102.8 BTC"
      },
      {
        "value": "~6.6M USD",
        "label": "funds on vulnerable keys"
      }
    ],
    "recommendations": [
      "Wallet and signing service developers should check nonce generation against RFC 6979 / BIP340 and test for biases.",
      "Never share a nonce when co-signing for several keys in one operation.",
      "DNSSEC and managed signing operators should audit nonce generation and rotate keys.",
      "Holders of funds on potentially affected wallets should move assets to new keys."
    ],
    "why_it_matters": "The work shows that silent nonce-generation failures still endanger real assets and infrastructure, and standards do not protect against faulty implementations.",
    "source_note": "Paper accepted at NDSS 2027, arXiv:2612.18307 (v1 of 11 Dec 2026); summarised from the HTML full text.",
    "limits": "Findings are limited to the collected sources and cutoff dates; some sources (e.g. Solana) were sampled rather than fully covered. Only single-segment nonce biases were searched; multi-segment biases are not covered. USD values depend on exchange rates at the cutoff date. Responsible disclosure to pseudonymous wallet owners is often impossible."
  }
});
