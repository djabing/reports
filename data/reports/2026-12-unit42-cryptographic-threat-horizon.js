RDB.add({
  "id": "2026-12-unit42-cryptographic-threat-horizon",
  "vendor": "unit42",
  "title": "Perspectives on the Cryptographic Threat Horizon",
  "title_ru": "Unit 42: ИИ-криптоанализ, квантовая угроза и агентные атаки — почему нельзя ставить на паузу переход на PQC",
  "url": "https://unit42.paloaltonetworks.com/cryptographic-threat-horizon/",
  "pdf_url": "",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-03",
  "type": "forecast",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "постквантовая криптография",
    "криптоанализ",
    "ИИ",
    "HNDL"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [
    "Lazarus",
    "Salt Typhoon"
  ],
  "malware": [
    "FiveHands",
    "RedAlert",
    "LPEClient",
    "Kyber ransomware"
  ],
  "cves": [],
  "ttps": [
    "T1573",
    "T1486",
    "T1040"
  ],
  "tldr": "Unit 42 разбирает реакцию на опубликованные 30 ноября 2026 года четыре статьи Anthropic по решёточной криптографии, полученные с помощью невыпущенных моделей Claude. Вывод: текущее шифрование не взломано, но ИИ ускоряет криптоанализ, поэтому переход на постквантовую криптографию нельзя откладывать, а ставку стоит делать на гибридные схемы и криптоагильность.",
  "summary": "Лишь одна из четырёх статей описывает атаку — «галактический» квантовый алгоритм против структурированных решёток, лежащих в основе ML-KEM и ML-DSA. По оценке группы CIRG из 21 эксперта, атака требует далеко более 2^1000 квантовых операций и не даёт преимущества на классических компьютерах; три другие статьи укрепляют доводы в пользу неструктурированных решёточных схем. Unit 42 напоминает, что злоумышленники уже используют постквантовое шифрование: FiveHands — NTRUEncrypt с 2021 года (затем RedAlert и PolyVice), Lazarus в операции FlashHole обернул доставку LPEClient в ML-KEM-1024, а с марта 2026 года гибридный CRYSTALS-Kyber применяет шифровальщик Kyber. По данным отчёта Unit 42 по реагированию на инциденты, эксфильтрация в 2026 году происходит вчетверо быстрее, чем в 2025-м, а сбор зашифрованного трафика по схеме «собери сейчас — расшифруй потом» (HNDL) уже идёт.",
  "key_findings": [
    "Слухи о взломе RSA-2048 или криптовалют ИИ-лабораторией ложны: классическое шифрование и веб-трафик пока не затронуты.",
    "Атака из статьи Anthropic против ML-KEM/ML-DSA непрактична — по оценке CIRG, более 2^1000 квантовых операций, — но такой криптоанализ, вероятно, будет улучшаться.",
    "Злоумышленники уже применяют постквантовые алгоритмы: NTRUEncrypt в FiveHands, ML-KEM-1024 у Lazarus, гибридный Kyber в шифровальщике 2026 года.",
    "Постквантовые и гибридные рукопожатия на основе TLS 1.3 исключают расшифровку записанного трафика (PCAP) — детектирование смещается к анализу метаданных рукопожатий.",
    "И Anthropic, и CIRG рекомендуют продолжать переход на PQC без задержек на максимально поддерживаемом уровне стойкости."
  ],
  "stats": [
    {
      "value": "4",
      "label": "статьи Anthropic по решёточной криптографии (30.11.2026)"
    },
    {
      "value": ">2^1000",
      "label": "квантовых операций нужно для атаки, по оценке CIRG"
    },
    {
      "value": "21",
      "label": "эксперт в группе CIRG, проверявшей статьи"
    },
    {
      "value": "4×",
      "label": "быстрее эксфильтрация данных в 2026 году против 2025-го (Unit 42 IR)"
    }
  ],
  "recommendations": [
    "Составить полный реестр криптографии и мест её использования.",
    "Использовать гибридный обмен ключами (например, X25519 + ML-KEM) вместо ставки на один алгоритм.",
    "Перестраивать инфраструктуру под быструю смену алгоритмов и автоматизировать управление ключами и сертификатами.",
    "Отслеживать аномалии TLS ClientHello и неожиданные понижения шифров, даже когда содержимое зашифровано."
  ],
  "why_it_matters": "Сочетание агентных атак, ИИ-ускоренного криптоанализа и квантовых вычислений сжимает окно для защитников; пауза в миграции на PQC лишь продлевает уязвимость к уже идущему сбору трафика.",
  "source_note": "Аналитическая статья Unit 42 (Palo Alto Networks) от 02.12.2026 со ссылками на статьи Anthropic и оценку CIRG; содержит рекламу продуктов Palo Alto Networks, которая в выжимку не включена.",
  "en": {
    "tldr": "Unit 42 examines the reaction to four lattice cryptography papers Anthropic released on 30 November 2026, produced with unreleased Claude models. Conclusion: current encryption is not broken, but AI is accelerating cryptanalysis, so post-quantum migration must not be delayed and organisations should rely on hybrid schemes and crypto agility.",
    "summary": "Only one of the four papers presents an attack: a 'galactic' quantum algorithm against the structured lattices underlying ML-KEM and ML-DSA. The 21-member CIRG group estimates it would need far more than 2^1000 quantum operations and gives no advantage on classical computers; the other three papers strengthen the case for unstructured lattice designs. Unit 42 notes that attackers already use post-quantum encryption: FiveHands has used NTRUEncrypt since 2021 (followed by RedAlert and PolyVice), Lazarus wrapped LPEClient delivery in ML-KEM-1024 during Operation FlashHole, and since March 2026 Kyber ransomware has used hybrid CRYSTALS-Kyber. According to Unit 42 incident response data, exfiltration in 2026 is four times faster than in 2025, and harvest-now-decrypt-later (HNDL) collection is already under way.",
    "key_findings": [
      "Rumours that an AI lab cracked RSA-2048 or cryptocurrencies are false: classical encryption and web traffic remain intact for now.",
      "The attack in Anthropic's paper against ML-KEM/ML-DSA is impractical (over 2^1000 quantum operations per CIRG), but such cryptanalysis will likely improve.",
      "Attackers already use post-quantum algorithms: NTRUEncrypt in FiveHands, ML-KEM-1024 by Lazarus, hybrid Kyber in 2026 ransomware.",
      "Post-quantum and hybrid handshakes built on TLS 1.3 rule out decrypting captured traffic (PCAP), shifting detection to handshake metadata.",
      "Both Anthropic and CIRG recommend continuing PQC migration without delay at the highest strength applications support."
    ],
    "stats": [
      {
        "value": "4",
        "label": "Anthropic lattice cryptography papers (30 Nov 2026)"
      },
      {
        "value": ">2^1000",
        "label": "quantum operations needed for the attack, per CIRG"
      },
      {
        "value": "21",
        "label": "members in the CIRG group that reviewed the papers"
      },
      {
        "value": "4×",
        "label": "faster data exfiltration in 2026 vs 2025 (Unit 42 IR)"
      }
    ],
    "recommendations": [
      "Build a complete inventory of cryptography and where it is used.",
      "Use hybrid key exchange (e.g. X25519 + ML-KEM) instead of betting on a single algorithm.",
      "Re-architect infrastructure for rapid algorithm changes and automate key and certificate management.",
      "Monitor TLS ClientHello anomalies and unexpected cipher downgrades even when payloads are encrypted."
    ],
    "why_it_matters": "The convergence of agentic attacks, AI-accelerated cryptanalysis and quantum computing compresses the defenders' window; pausing PQC migration only prolongs exposure to traffic collection that is already happening.",
    "source_note": "Unit 42 (Palo Alto Networks) analysis of 2 December 2026 citing Anthropic's papers and the CIRG assessment; product promotion for Palo Alto Networks is excluded from the summary."
  }
});
