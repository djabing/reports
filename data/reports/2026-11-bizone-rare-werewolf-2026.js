RDB.add({
  "id": "2026-11-bizone-rare-werewolf-2026",
  "vendor": "bizone",
  "title": "В 2026 году кибершпионы Rare Werewolf получили доступ к инфраструктуре более 250 организаций",
  "title_ru": "BI.ZONE: Rare Werewolf в 2026 году скомпрометировала более 250 российских организаций и начала писать ВПО с помощью ИИ",
  "url": "https://bi.zone/news/v-2026-godu-kibershpiony-rare-werewolf-poluchili-dostup-k-infrastrukture-bolee-250-organizatsiy/",
  "pdf_url": "",
  "published": "2026-11-30",
  "date_precision": "day",
  "added": "2026-12-03",
  "type": "apt",
  "lang": "ru",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "фишинг",
    "удалённый доступ",
    "ИИ-вредоносы"
  ],
  "sectors": [
    "Промышленность",
    "Госсектор",
    "Транспорт и логистика",
    "Финансы",
    "Энергетика"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [
    "Rare Werewolf"
  ],
  "malware": [
    "AnyDoor"
  ],
  "cves": [],
  "ttps": [
    "T1566.001",
    "T1219",
    "T1555",
    "T1588.007"
  ],
  "tldr": "BI.ZONE Threat Intelligence с начала 2026 года выявила более 500 тыс. фишинговых писем группировки Rare Werewolf; на неё пришлось до 50% всех зафиксированных шпионских атак, а скомпрометирована инфраструктура более 250 организаций. Группа начала использовать генеративный ИИ для разработки собственного ВПО.",
  "summary": "Основные цели — российские промышленные, инженерные и государственные организации, но пострадали также транспорт и логистика, финансы, ИТ, энергетика, наука и образование, ритейл и здравоохранение. Около 70% писем пришлось на февраль, июнь, июль и сентябрь. После фишингового доступа злоумышленники ставят AnyDesk и RustDesk, крадут данные стилерами и применяют вспомогательные инструменты. С помощью генеративного ИИ создан AnyDoor — инструмент с клиентской частью и панелью управления для автоматизации массовых рассылок с доставкой AnyDesk. Ранее кластер, известный как Rare Wolf, распространял майнеры, теперь он сосредоточен на шпионаже.",
  "key_findings": [
    "Более 500 тыс. фишинговых писем Rare Werewolf с начала 2026 года; около 70% — в феврале, июне, июле и сентябре.",
    "На группировку пришлось до 50% всех шпионских атак, зафиксированных BI.ZONE в 2026 году.",
    "Скомпрометирована инфраструктура более 250 организаций, прежде всего промышленных, инженерных и государственных.",
    "С помощью генеративного ИИ разработан AnyDoor — инструмент для массовых рассылок с доставкой AnyDesk.",
    "Кластер сменил мотивацию: от майнинга (Rare Wolf) к кибершпионажу."
  ],
  "stats": [
    {
      "value": "500 тыс.+",
      "label": "фишинговых писем Rare Werewolf в 2026 году"
    },
    {
      "value": "250+",
      "label": "организаций со скомпрометированной инфраструктурой"
    },
    {
      "value": "до 50%",
      "label": "всех шпионских атак года, по данным BI.ZONE"
    },
    {
      "value": "70%",
      "label": "писем пришлось на четыре месяца"
    }
  ],
  "recommendations": [
    "Фильтровать вложения и ссылки во входящей почте и обучать сотрудников распознавать целевой фишинг.",
    "Запретить или контролировать установку AnyDesk, RustDesk и других средств удалённого доступа.",
    "Мониторить признаки работы стилеров и утечки учётных данных."
  ],
  "why_it_matters": "Одна группировка обеспечивает до половины шпионских атак на российские организации и уже применяет ИИ для разработки инструментов — массовый фишинг остаётся главным входом в инфраструктуру промышленности и госсектора.",
  "source_note": "Новость BI.ZONE на bi.zone от 30.11.2026 по данным BI.ZONE Threat Intelligence; технический отчёт с индикаторами в открытом доступе не опубликован.",
  "en": {
    "title": "In 2026, Rare Werewolf cyberspies gained access to the infrastructure of more than 250 organisations",
    "tldr": "Since the start of 2026, BI.ZONE Threat Intelligence has detected more than 500,000 phishing emails from the Rare Werewolf group, which accounted for up to 50% of all espionage attacks recorded and compromised the infrastructure of over 250 organisations. The group has begun using generative AI to develop its own malware.",
    "summary": "Main targets are Russian industrial, engineering and government organisations, but transport and logistics, finance, IT, energy, science and education, retail and healthcare were also hit. About 70% of the emails were sent in February, June, July and September. After phishing access, the attackers install AnyDesk and RustDesk, steal data with stealers and use auxiliary tools. Generative AI was used to build AnyDoor, a tool with a client component and control panel that automates mass mailings delivering AnyDesk. The cluster, previously known as Rare Wolf, used to spread miners and now focuses on espionage.",
    "key_findings": [
      "Over 500,000 Rare Werewolf phishing emails since early 2026; about 70% in February, June, July and September.",
      "The group accounted for up to 50% of all espionage attacks recorded by BI.ZONE in 2026.",
      "The infrastructure of more than 250 organisations was compromised, mainly in industry, engineering and government.",
      "Generative AI was used to develop AnyDoor, a mass-mailing tool delivering AnyDesk.",
      "The cluster has shifted motivation from mining (Rare Wolf) to cyberespionage."
    ],
    "stats": [
      {
        "value": "500K+",
        "label": "Rare Werewolf phishing emails in 2026"
      },
      {
        "value": "250+",
        "label": "organisations with compromised infrastructure"
      },
      {
        "value": "up to 50%",
        "label": "of all espionage attacks this year, per BI.ZONE"
      },
      {
        "value": "70%",
        "label": "of emails sent in four months"
      }
    ],
    "recommendations": [
      "Filter attachments and links in inbound mail and train staff to spot targeted phishing.",
      "Block or control installation of AnyDesk, RustDesk and other remote access tools.",
      "Monitor for stealer activity and credential leaks."
    ],
    "why_it_matters": "A single group drives up to half of espionage attacks on Russian organisations and already uses AI to build tools; mass phishing remains the main way into industrial and government infrastructure.",
    "source_note": "BI.ZONE news item on bi.zone, 30 November 2026, based on BI.ZONE Threat Intelligence data; no public technical report with indicators has been released."
  }
});
