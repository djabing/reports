RDB.add({
  "id": "2026-12-checkpoint-snowsoul-ransomware",
  "vendor": "checkpoint",
  "title": "SnowSoul Brings Multiple Ransomware Lockers Under a New Extortion Brand",
  "title_ru": "Check Point: SnowSoul — несколько шифровальщиков под новым брендом вымогательства United Legion",
  "url": "https://blog.checkpoint.com/security/snowsoul-brings-multiple-ransomware-lockers-under-a-new-extortion-brand/",
  "pdf_url": "https://l.cyberint.com/hubfs/SnowSoul_From_China-Focused_Forum_Extortion_to_a_Multi-Brand_Operation_v2.pdf",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "ransomware",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "вымогатели",
    "шифровальщики",
    "сайты утечек",
    "постквантовая криптография"
  ],
  "sectors": [
    "Промышленность"
  ],
  "regions": [
    "Китай",
    "Тайвань",
    "Индия",
    "США"
  ],
  "actors": [
    "SnowSoul",
    "United Legion"
  ],
  "malware": [
    "SnowSoul",
    "QingLong",
    "Prince-Ransomware"
  ],
  "cves": [],
  "ttps": [
    "T1486",
    "T1485",
    "T1657",
    "T1190"
  ],
  "tldr": "Check Point Exposure Management описала операцию SnowSoul, которая с сентября 2025 года вымогала деньги у в основном китайских жертв на форумах, а в ноябре 2026 года запустила двуязычный сайт утечек United Legion. Шесть образцов представляют четыре параллельные реализации шифровальщиков, включая сборку QingLong с Kyber768; бескорневой дешифратор не найден.",
  "summary": "Операция начиналась как вымогательство на форумах: нумерованные «дела» с названиями жертв и ссылками на скачивание баз данных и финансовых документов. Сайт United Legion (впервые зафиксирован 4–5 ноября 2026 года) продвигает SnowSoul и QingLong и предлагает аффилиатам 10% комиссии. На сайте 43 записи: 32 с меткой CN, одна CN-TW и 10 других (Индия, США, Финляндия, Бразилия) — это заявления атакующих. Медиана публично названных требований по 16 инцидентам — 2000 долларов, крупнейший сектор — производство и материалы. Шесть образцов: две .NET-сборки SnowSoul, две QingLong с защитой ключа на эллиптических кривых, поздняя QingLong на Kyber768 и Go-сборка на основе открытого Prince-Ransomware. Некоторые сборки уничтожают оригиналы или шифруют выборочные фрагменты; кража данных, обещанная в записках, в образцах не реализована, автоматического бокового перемещения нет. Публикации на форумах указывают на доступ через открытые сервисы, прежде всего базы данных.",
  "key_findings": [
    "SnowSoul, QingLong и United Legion связаны общими идентификаторами жертв, контактами и инфраструктурой.",
    "Шесть образцов — четыре сосуществующие реализации, а не единая линия обновлений; одна сборка QingLong использует постквантовый Kyber768.",
    "43 записи на сайте утечек, 32 из них — китайские жертвы; медиана заявленного выкупа по 16 инцидентам — 2000 долларов.",
    "Некоторые сборки перезаписывают или уничтожают оригиналы, поэтому даже уплата выкупа не гарантирует восстановления; у QingLong v3 неполная очистка ключей в памяти.",
    "Ранее опубликованный дешифратор подходит только к старой сборке и не применим к новым образцам."
  ],
  "stats": [
    {
      "value": "43",
      "label": "записи на сайте утечек United Legion"
    },
    {
      "value": "$2000",
      "label": "медиана заявленного выкупа (16 инцидентов)"
    },
    {
      "value": "6",
      "label": "образцов — 4 реализации шифровальщика"
    },
    {
      "value": "10%",
      "label": "комиссия за привлечение аффилиатов"
    }
  ],
  "recommendations": [
    "При инциденте сохранять зашифрованные файлы, дамп памяти, временные артефакты и файлы .meta — они могут помочь при восстановлении.",
    "Расследовать не только шифровальщик, но и открытые сервисы (особенно СУБД), скомпрометированный доступ и связанную инфраструктуру брендов.",
    "Закрыть из интернета интерфейсы баз данных и проверять их резервные копии на предмет утечки."
  ],
  "why_it_matters": "Небольшие вымогательские операции, ориентированные на Китай, начинают перенимать модель RaaS и постквантовую криптографию, а разрушающие сборки делают восстановление без резервных копий практически невозможным.",
  "source_note": "Блог Check Point Exposure Management (автор Uriel Sigal), 03.12.2026, и полный отчёт в PDF на cyberint.com. Метки стран на сайте утечек — заявления атакующих, независимо не проверены.",
  "en": {
    "tldr": "Check Point Exposure Management describes SnowSoul, an operation that since September 2025 extorted mostly Chinese victims on forums and in November 2026 launched the bilingual United Legion leak site. Six samples represent four parallel locker implementations, including a QingLong build using Kyber768; no keyless decryptor was found.",
    "summary": "The operation started as forum extortion: numbered 'cases' with victim names and download links to database backups and financial records. The United Legion site (first recorded 4-5 November 2026) markets SnowSoul and QingLong and offers affiliates a 10% commission. It lists 43 entries: 32 labelled CN, one CN-TW and 10 others (India, the US, Finland, Brazil), all attacker claims. The median publicly stated demand across 16 incidents is $2,000; manufacturing and materials is the largest sector. The six samples are two SnowSoul .NET builds, two QingLong builds with elliptic-curve key protection, a later QingLong build using Kyber768 and a Go build derived from the open-source Prince-Ransomware. Some builds destroy originals or encrypt selected regions; the data theft threatened in the notes is not implemented and there is no autonomous lateral movement. Forum posts point to access via exposed services, especially databases.",
    "key_findings": [
      "SnowSoul, QingLong and United Legion are linked by shared victim identifiers, contacts and infrastructure.",
      "Six samples are four coexisting implementations rather than one upgrade path; one QingLong build uses post-quantum Kyber768.",
      "43 leak-site entries, 32 of them Chinese victims; the median stated ransom across 16 incidents is $2,000.",
      "Some builds overwrite or destroy originals, so paying does not guarantee recovery; QingLong v3 has incomplete in-memory key cleanup.",
      "A previously published decryptor works only for an older build and does not apply to the new samples."
    ],
    "stats": [
      {
        "value": "43",
        "label": "entries on the United Legion leak site"
      },
      {
        "value": "$2,000",
        "label": "median stated ransom (16 incidents)"
      },
      {
        "value": "6",
        "label": "samples covering 4 locker implementations"
      },
      {
        "value": "10%",
        "label": "affiliate recruitment commission"
      }
    ],
    "recommendations": [
      "During an incident, preserve encrypted files, memory, temporary artefacts and .meta sidecars, as they may aid recovery.",
      "Investigate beyond the encryptor: exposed services (especially databases), compromised access and the infrastructure linking the brands.",
      "Remove internet exposure of database interfaces and check their backups for leakage."
    ],
    "why_it_matters": "Small China-focused extortion crews are adopting the RaaS model and post-quantum cryptography, while destructive builds make recovery without backups nearly impossible.",
    "source_note": "Check Point Exposure Management blog (author Uriel Sigal), 3 December 2026, and the full PDF report on cyberint.com. Leak-site country labels are attacker claims and not independently verified."
  }
});
