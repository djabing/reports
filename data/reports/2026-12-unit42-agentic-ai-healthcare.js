RDB.add({
  "id": "2026-12-unit42-agentic-ai-healthcare",
  "vendor": "unit42",
  "title": "How Agentic AI Is Changing the Healthcare Cyberthreat Landscape",
  "title_ru": "Как агентный ИИ меняет ландшафт киберугроз для здравоохранения",
  "url": "https://unit42.paloaltonetworks.com/agentic-ai-healthcare-landscape/",
  "pdf_url": "",
  "published": "2026-12-09",
  "date_precision": "day",
  "added": "2026-12-10",
  "type": "industry",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "наступательный ИИ",
    "ИИ-агенты",
    "промпт-инъекции",
    "отраслевой обзор",
    "медицинские устройства"
  ],
  "sectors": [
    "Здравоохранение"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1595",
    "T1566",
    "T1078",
    "T1119",
    "T1657"
  ],
  "tldr": "Unit 42 описывает, как ИИ-агенты ускоряют атаки на медицинские организации — от разведки и персонализированного фишинга до сортировки украденных данных для вымогательства — и как внедрение ИИ в клинические процессы расширяет поверхность атаки. Пример: русскоязычный одиночка с помощью ИИ развернул C2-ботнет из восьми компьютеров стоматологической клиники и перенёс его за шесть минут.",
  "summary": "По данным Health-ISAC Health Sector Heartbeat за 3 квартал 2026 года, на здравоохранение пришлось почти 10% инцидентов в секторах критической инфраструктуры против исторических 7,5%. Unit 42 разбирает этапы, на которых ИИ-агенты помогают атакующим: оценка поверхности атаки (устаревшие системы, IoMT, EHR, интеграции с подрядчиками), фишинг под конкретные роли персонала с автоматическим ведением переписки, поиск ценных учётных записей, картирование сети и приоритизация EHR и клинических платформ, классификация массивов данных (PHI, PII) для вымогательства. Кейс: весной 2026 года русскоязычный злоумышленник описал атаку на русском, а ИИ развернул сервер на новом VPS, настроил туннели Cloudflare, управлял ботами и отлаживал связь; живой ботнет был перенесён за шесть минут, а доступ получен к базе системы управления клиникой. Вторая тема — ИИ как цель: исследование июля 2026 года о промпт-инъекциях против систем поддержки хирургических решений показывает, что злоумышленнику достаточно исказить входные данные ИИ, не выводя систему из строя; риск распространяется на биллинг, страховые выплаты и закупки.",
  "key_findings": [
    "Доля здравоохранения в инцидентах критической инфраструктуры в 3 квартале 2026 года выросла почти до 10% против исторических 7,5% (Health-ISAC).",
    "ИИ-агенты позволяют одиночкам без глубокой экспертизы проводить полный цикл атаки — Unit 42 приводит кейс со стоматологической клиникой.",
    "Автоматизация расширяет круг целей на небольшие больницы и медицинские компании и сокращает время на обнаружение.",
    "Встраивание ИИ в клинические и административные процессы создаёт риск манипуляции решениями через промпт-инъекции без нарушения доступности систем."
  ],
  "stats": [
    {
      "value": "~10%",
      "label": "доля здравоохранения в инцидентах критической инфраструктуры, 3 кв. 2026 (Health-ISAC)"
    },
    {
      "value": "7,5%",
      "label": "исторический средний уровень этой доли"
    },
    {
      "value": "8",
      "label": "компьютеров стоматологической клиники под управлением ИИ-ботнета"
    },
    {
      "value": "6 мин",
      "label": "на перенос работающего C2-ботнета с помощью ИИ"
    }
  ],
  "recommendations": [
    "Усилить управление идентификацией, особенно для подрядчиков и временного персонала.",
    "Обеспечить видимость и непрерывный мониторинг связанных систем, включая медицинские IoT-устройства и интеграции EHR.",
    "Проверять входные данные ИИ-систем, ограничивать права агентов и контролировать целостность данных в клинических и административных процессах.",
    "Оперативно обмениваться индикаторами через Health-ISAC и отраслевые альянсы."
  ],
  "why_it_matters": "Медицинские организации с ограниченными ресурсами и сложной экосистемой подрядчиков оказываются в зоне досягаемости атакующих, которым ИИ заменяет опыт, а последствия атак на ИИ в медицине затрагивают безопасность пациентов.",
  "source_note": "Проверена публикация Unit 42 от 09.12.2026. Это аналитическая статья, а не статистический отчёт: доля инцидентов приведена по Health-ISAC, исследование о промпт-инъекциях проводилось в контролируемой среде, а кейс со стоматологической клиникой описан без указания страны и источника данных. Техники MITRE ATT&CK сопоставлены редакцией портала.",
  "en": {
    "tldr": "Unit 42 describes how AI agents accelerate attacks on healthcare organisations, from reconnaissance and tailored phishing to sorting stolen data for extortion, and how embedding AI in clinical workflows expands the attack surface. Example: a Russian-speaking solo actor used AI to deploy a C2 botnet of eight dental clinic computers and migrated it in six minutes.",
    "summary": "According to the Health-ISAC Health Sector Heartbeat for Q3 2026, healthcare accounted for almost 10% of incidents across critical infrastructure sectors, versus a historical 7.5%. Unit 42 walks through the stages where AI agents help attackers: assessing the attack surface (legacy systems, IoMT, EHR, third-party integrations), role-specific phishing with automated follow-up, finding valuable accounts, mapping the network and prioritising EHR and clinical platforms, and classifying data (PHI, PII) for extortion. Case study: in spring 2026 a Russian-speaking actor described the attack in Russian and AI deployed the server on a new VPS, set up Cloudflare tunnels, managed bots and debugged connectivity; the live botnet was migrated in six minutes and access was gained to the practice management database. The second theme is AI as a target: a July 2026 study of prompt injection against surgical decision-support systems shows an attacker only needs to manipulate AI inputs rather than take systems down; the risk extends to billing, insurance claims and procurement.",
    "key_findings": [
      "Healthcare's share of critical infrastructure incidents rose to almost 10% in Q3 2026 versus a historical 7.5% (Health-ISAC).",
      "AI agents let solo actors without deep expertise run a full attack cycle; Unit 42 cites a dental clinic case.",
      "Automation broadens targeting to smaller hospitals and healthcare businesses and compresses detection time.",
      "Embedding AI in clinical and administrative workflows creates a risk of decision manipulation via prompt injection without disrupting availability."
    ],
    "stats": [
      {
        "value": "~10%",
        "label": "healthcare share of critical infrastructure incidents, Q3 2026 (Health-ISAC)"
      },
      {
        "value": "7.5%",
        "label": "historical average of that share"
      },
      {
        "value": "8",
        "label": "dental clinic computers controlled by the AI-run botnet"
      },
      {
        "value": "6 min",
        "label": "to migrate the live C2 botnet with AI"
      }
    ],
    "recommendations": [
      "Strengthen identity management, especially for third parties and contingent staff.",
      "Ensure visibility and continuous monitoring of connected systems, including medical IoT devices and EHR integrations.",
      "Validate AI inputs, limit agent permissions and monitor data integrity in clinical and administrative workflows.",
      "Share indicators quickly through Health-ISAC and industry alliances."
    ],
    "why_it_matters": "Resource-constrained healthcare organisations with complex vendor ecosystems come within reach of attackers for whom AI replaces experience, and attacks on medical AI affect patient safety.",
    "source_note": "The Unit 42 post of 9 December 2026 was reviewed. It is an analytical article rather than a statistical report: the incident share comes from Health-ISAC, the prompt-injection study was done in a controlled environment, and the dental clinic case is described without a country or data source. MITRE ATT&CK techniques were mapped by the portal."
  }
});
