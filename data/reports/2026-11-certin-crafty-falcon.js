RDB.add({
  "id": "2026-11-certin-crafty-falcon",
  "vendor": "certin",
  "group": "intl",
  "title": "CERT-In Advisory CIAD-2026-0058: AI-assisted threat actor CRAFTY FALCON targeting financial sector entities",
  "title_ru": "CERT-In: Crafty Falcon — ИИ-ассистированные атаки на платёжные API финтеха, NBFC и криптобирж Индии",
  "url": "https://www.cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2026-0058",
  "published": "2026-11-04",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "наступательный ИИ",
    "API",
    "финтех",
    "криптовалюты",
    "первоначальный доступ"
  ],
  "sectors": [
    "Финансы",
    "Финтех",
    "Платёжные системы"
  ],
  "regions": [
    "Индия"
  ],
  "actors": [
    "Crafty Falcon"
  ],
  "malware": [
    "ARTEX",
    "PentAGI",
    "Cairn",
    "CyberStrikeAI"
  ],
  "cves": [],
  "ttps": [
    "T1190",
    "T1078",
    "T1552",
    "T1657"
  ],
  "tldr": "Индийский CERT-In (подразделение CSIRT-Fin) выпустил обновлённое предупреждение о группировке Crafty Falcon, которая с помощью общедоступных наступательных ИИ-фреймворков (ARTEX, PentAGI, Cairn, CyberStrikeAI) атакует NBFC, цифровых кредиторов, финтех, платёжных агрегаторов и криптобиржи. Атакующие вызывают собственные платёжные API жертв и повторно атакуют организации после неполной ликвидации последствий.",
  "summary": "Advisory CIAD-2026-0058 от 04.11.2026 обновляет предупреждение от 9 октября (CIAD-2026-0046), разосланное ограниченному кругу. Цели — небанковские финансовые компании (NBFC), платформы цифрового кредитования, финтех, платёжные агрегаторы и провайдеры, операторы кошельков и криптобиржи (VDA). Первичный доступ — открытые в интернет тестовые, UAT и staging-среды, откуда атакующие получают общие с продом учётные данные, токены и сетевые пути; также захардкоженные API-токены и IP-allow-листы, доверяющие сторонним сервисам. Далее Crafty Falcon вызывает платёжные и disbursement-API жертвы с доверенной инфраструктуры, обходя KYC, проверку получателя и лимиты; сначала проводит тестовые переводы около 0,01 доллара, затем — крупные. На криптобиржах похищаются ключи кошельков. Атаки приурочены к праздникам, выходным и окнам слабого мониторинга; организации, получившие прошлые предупреждения, были атакованы повторно из-за неполной ремедиации. CERT-In отмечает быстрые серии функционально идентичных вариантов скриптов, характерные для генерации кода ИИ, и называет кампанию активной и нарастающей. Предупреждение содержит 27 мер и требует не допускать эти наступательные инструменты в корпоративную инфраструктуру. Атрибуция не приводится; CERT-In не утверждает, что все инциденты совершены одной группой.",
  "key_findings": [
    "Crafty Falcon использует четыре общедоступных наступательных ИИ-фреймворка — ARTEX, PentAGI, Cairn и CyberStrikeAI — для полного цикла атаки и быстрой адаптации скриптов.",
    "Первичный доступ — открытые в интернет тестовые и staging-среды с общими с продом учётными данными, захардкоженные API-токены и слишком широкие IP-allow-листы.",
    "Хищение средств идёт через собственные платёжные API жертв с доверенной инфраструктуры в обход KYC и лимитов; сначала — тестовые переводы около 0,01 доллара.",
    "Организации, уже получившие предупреждение в октябре, были атакованы повторно из-за неполной ликвидации последствий; атаки приходятся на праздники и выходные.",
    "Атрибуция не установлена; CERT-In не утверждает, что все описанные инциденты совершены одной группой."
  ],
  "stats": [
    {
      "value": "4",
      "label": "наступательных ИИ-фреймворка в арсенале"
    },
    {
      "value": "27",
      "label": "мер в рекомендациях CERT-In"
    },
    {
      "value": "~$0,01",
      "label": "тестовый перевод перед крупными хищениями"
    }
  ],
  "recommendations": [
    "Убрать из интернета тестовые, UAT и staging-среды и развести учётные данные и токены между тестом и продом.",
    "Включить расширенное журналирование и круглосуточный мониторинг аномалий в платёжных API, включая микропереводы и активность в выходные и праздники.",
    "Ограничить доступ к облачным ресурсам, убрать захардкоженные токены и пересмотреть IP-allow-листы для сторонних сервисов.",
    "Блокировать наступательные ИИ-фреймворки в корпоративной инфраструктуре и доводить ремедиацию после инцидента до конца."
  ],
  "why_it_matters": "Это одно из первых предупреждений национального CERT о финансово мотивированной группировке, систематически использующей наступательные ИИ-фреймворки: скорость атак и повторное заражение после неполной очистки делают стандартные циклы реагирования недостаточными.",
  "source_note": "Advisory CERT-In CIAD-2026-0058 от 04.11.2026. Сайт cert-in.org.in недоступен из среды сборщика, выжимка сделана по публикациям Infosecurity Magazine и The Register (06.11.2026) и разбору Cyble (11.11.2026), цитирующим текст предупреждения; перечень 27 мер в первоисточнике не проверен.",
  "en": {
    "tldr": "India's CERT-In (through its CSIRT-Fin unit) issued an updated advisory on Crafty Falcon, an actor that uses publicly available offensive AI frameworks (ARTEX, PentAGI, Cairn, CyberStrikeAI) against NBFCs, digital lenders, fintechs, payment aggregators and crypto exchanges. The attackers invoke victims' own payment APIs and re-target organisations after incomplete remediation.",
    "summary": "Advisory CIAD-2026-0058 of 4 November 2026 updates a restricted advisory from 9 October (CIAD-2026-0046). Targets are non-banking financial companies (NBFCs), digital lending platforms, fintechs, payment aggregators and service providers, wallet operators and crypto exchanges (VDA providers). Initial access comes through internet-exposed test, UAT and staging environments, where attackers find credentials, tokens and network paths shared with production, as well as hardcoded API tokens and IP allow-lists that trust third-party services. Crafty Falcon then calls the victim's payment and disbursement APIs from trusted infrastructure, bypassing KYC, beneficiary verification and limits; it first makes test transfers of about $0.01 and then larger ones. At crypto exchanges, wallet keys are stolen. Attacks are timed for holidays, weekends and low-monitoring windows; organisations that had received earlier advisories were hit again due to incomplete remediation. CERT-In notes rapid series of functionally identical script variants consistent with AI-generated code and calls the campaign active and escalating. The advisory lists 27 actions and calls for keeping these offensive tools off corporate infrastructure. No attribution is given, and CERT-In does not claim all incidents were carried out by a single actor.",
    "key_findings": [
      "Crafty Falcon uses four publicly available offensive AI frameworks (ARTEX, PentAGI, Cairn and CyberStrikeAI) to run full attack chains and quickly adapt scripts.",
      "Initial access is via internet-exposed test and staging environments sharing credentials with production, hardcoded API tokens and overly broad IP allow-lists.",
      "Funds are stolen through victims' own payment APIs from trusted infrastructure, bypassing KYC and limits, starting with test transfers of about $0.01.",
      "Organisations already warned in October were attacked again because of incomplete remediation; attacks cluster on holidays and weekends.",
      "Attribution is not established; CERT-In does not claim all described incidents were carried out by one group."
    ],
    "stats": [
      {
        "value": "4",
        "label": "offensive AI frameworks in the toolkit"
      },
      {
        "value": "27",
        "label": "actions in CERT-In's recommendations"
      },
      {
        "value": "~$0.01",
        "label": "test transfer before larger thefts"
      }
    ],
    "recommendations": [
      "Remove test, UAT and staging environments from the internet and separate credentials and tokens between test and production.",
      "Enable extended logging and 24x7 anomaly monitoring of payment APIs, including micro-transfers and activity on weekends and holidays.",
      "Restrict access to cloud resources, remove hardcoded tokens and review IP allow-lists for third-party services.",
      "Block offensive AI frameworks on corporate infrastructure and complete post-incident remediation in full."
    ],
    "why_it_matters": "This is one of the first national CERT warnings about a financially motivated actor systematically using offensive AI frameworks: attack speed and re-compromise after incomplete clean-up make standard response cycles insufficient.",
    "source_note": "CERT-In advisory CIAD-2026-0058 of 4 November 2026. The cert-in.org.in site was unreachable from the collector environment; summary based on Infosecurity Magazine and The Register (6 November 2026) and a Cyble analysis (11 November 2026) quoting the advisory; the list of 27 actions was not verified against the original."
  }
});
