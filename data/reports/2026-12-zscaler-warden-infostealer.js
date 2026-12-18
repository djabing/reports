RDB.add({
  "id": "2026-12-zscaler-warden-infostealer",
  "vendor": "zscaler",
  "title": "Automated C2 Extraction For The Warden Information Stealer",
  "title_ru": "Zscaler ThreatLabz: стилер Warden на Rust меняет обфускацию в каждой сборке — как автоматически извлекать его C2",
  "url": "https://www.zscaler.com/blogs/security-research/automated-c2-extraction-warden-information-stealer",
  "pdf_url": "",
  "published": "2026-12-17",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "other",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "инфостилер",
    "обфускация",
    "анализ ВПО",
    "Rust",
    "вредоносное ПО как услуга",
    "ИИ-вредоносы"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "Warden"
  ],
  "cves": [],
  "ttps": [
    "T1027",
    "T1027.007",
    "T1140",
    "T1497",
    "T1555.003",
    "T1071.001"
  ],
  "tldr": "Zscaler ThreatLabz разобрала Warden — инфостилер на Rust, который с июля 2026 года продаётся на русскоязычных подпольных форумах; по словам автора, при разработке помогали модели Claude. Каждая сборка меняет константы, алфавит и ключи шифрования строк, поэтому ThreatLabz построила парсер конфигурации на сочетании сигнатур, эмуляции Unicorn и промежуточного представления Miasm.",
  "summary": "Функциональность Warden относительно проста, но защита от анализа развивается: мусорные строки и вызовы API, шифрование строк во время выполнения (собственный 64-символьный алфавит, XOR с ключевым потоком ГПСЧ и вариант LZSS с разными константами), обфускация потока управления косвенными переходами и алгебраическое запутывание констант. Ранние образцы использовали один набор символов, новые меняют зерно и набор с каждой сборкой; за время исследования разработчик добавил ещё один XOR-слой для каждой строки, что ThreatLabz считает попыткой помешать автоматическому извлечению IoC. Адреса C2 хранятся четырьмя способами — от массива структур до отдельных функций расшифровки. Метод ThreatLabz сработал на всех образцах, выявленных с конца октября по начало декабря 2026 года. Заявление об использовании Claude приводится как слова автора ВПО.",
  "key_findings": [
    "Warden продаётся на русскоязычных форумах с июля 2026 года; автор утверждает, что использовал Claude при разработке.",
    "Константы и параметры шифрования меняются от сборки к сборке, что ломает YARA-правила и простую эмуляцию.",
    "Разработчик в ходе исследования добавил новый слой XOR, реагируя на автоматизированный анализ.",
    "Надёжное извлечение C2 потребовало сочетания регулярных выражений, эмуляции и анализа на уровне промежуточного представления."
  ],
  "stats": [
    {
      "value": "июль 2026",
      "label": "начало продаж Warden на подпольных форумах"
    },
    {
      "value": "4",
      "label": "способа хранения адресов C2 в разных сборках"
    },
    {
      "value": "3",
      "label": "этапа расшифровки строк (алфавит, XOR, LZSS)"
    }
  ],
  "recommendations": [
    "Аналитикам — сочетать сопоставление шаблонов, эмуляцию и IR-анализ, а не полагаться только на сигнатуры.",
    "Использовать поведенческое детектирование кражи учётных данных браузеров вместо статических сигнатур для полиморфных стилеров."
  ],
  "why_it_matters": "Даже простые стилеры теперь получают пополняемую посборочную обфускацию, в том числе с помощью ИИ, и защитникам приходится автоматизировать извлечение индикаторов.",
  "source_note": "Блог Zscaler ThreatLabz, 17.12.2026. Использование Claude — заявление автора ВПО, не подтверждённое ThreatLabz; отчёт носит преимущественно технический характер.",
  "en": {
    "tldr": "Zscaler ThreatLabz analysed Warden, a Rust infostealer sold on Russian-speaking underground forums since July 2026; its author claims Claude models helped develop it. Every build changes constants, alphabets and string-encryption keys, so ThreatLabz built a configuration parser combining signatures, Unicorn emulation and the Miasm intermediate representation.",
    "summary": "Warden's features are relatively simple, but its anti-analysis keeps evolving: junk strings and API calls, runtime string encryption (a custom 64-character alphabet, XOR with a PRNG keystream and an LZSS variant with build-specific constants), control-flow obfuscation with indirect jumps and algebraic constant obfuscation. Early samples reused one character set, while newer ones change the seed and set with every build; during the research the developer added another per-string XOR layer, which ThreatLabz sees as an attempt to hinder automated IOC extraction. C2 addresses are stored in four ways, from structure arrays to dedicated decryption functions. ThreatLabz's method worked on all samples detected from late October to early December 2026. The Claude claim is reported as the malware author's statement.",
    "key_findings": [
      "Warden has been sold on Russian-speaking forums since July 2026; its author claims to have used Claude in development.",
      "Constants and encryption parameters change from build to build, breaking YARA rules and simple emulation.",
      "During the research the developer added a new XOR layer in response to automated analysis.",
      "Reliable C2 extraction required combining regular expressions, emulation and IR-level analysis."
    ],
    "stats": [
      {
        "value": "July 2026",
        "label": "start of Warden sales on underground forums"
      },
      {
        "value": "4",
        "label": "ways C2 addresses are stored across builds"
      },
      {
        "value": "3",
        "label": "string decryption stages (alphabet, XOR, LZSS)"
      }
    ],
    "recommendations": [
      "Analysts should combine pattern matching, emulation and IR analysis rather than relying on signatures alone.",
      "Use behavioural detection of browser credential theft rather than static signatures for polymorphic stealers."
    ],
    "why_it_matters": "Even simple stealers now get continuously updated per-build obfuscation, including with AI help, forcing defenders to automate indicator extraction.",
    "source_note": "Zscaler ThreatLabz blog, 17 Dec 2026. The use of Claude is the malware author's claim, not confirmed by ThreatLabz; the report is mainly technical."
  }
});
