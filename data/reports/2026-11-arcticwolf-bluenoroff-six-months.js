RDB.add({
  "id": "2026-11-arcticwolf-bluenoroff-six-months",
  "vendor": "arcticwolf",
  "title": "Still in the Meeting: BlueNoroff Six Months On",
  "title_ru": "Всё ещё на встрече: BlueNoroff полгода спустя",
  "url": "https://arcticwolf.com/resources/blog/still-in-the-meeting-bluenoroff-six-months-on/",
  "pdf_url": "",
  "published": "2026-11-12",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "дипфейки",
    "социальная инженерия",
    "ClickFix",
    "криптовалюты",
    "КНДР",
    "ИИ в атаках"
  ],
  "sectors": [
    "Криптовалюта",
    "Финансы",
    "Руководители"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [
    "BlueNoroff",
    "Lazarus"
  ],
  "malware": [
    "NovaStream"
  ],
  "cves": [],
  "ttps": [
    "T1566.002",
    "T1204.004",
    "T1059.001",
    "T1059.002",
    "T1656",
    "T1593.001",
    "T1583.001"
  ],
  "tldr": "Arctic Wolf Labs за полгода после апрельского отчёта насчитал 677 потенциальных целей BlueNoroff в 58 странах — 84% из них основатели и топ-менеджеры криптокомпаний и венчурных фондов. Вместо фальшивых видеовстреч группа использует «рабочие» приманки (документы, обновление PDF-просмотрщика, медиаплеер), а дипфейки делает цепочкой генеративных ИИ-сервисов; 349 роликов в медиатеке актора помечены как вероятно изменённые.",
  "summary": "Северокорейская группа BlueNoroff (финансово мотивированная часть Lazarus) сохранила базовую схему — завоевать доверие, создать «техническую проблему» и убедить жертву выполнить «исправление», которое скачивает следующий этап, — но сменила оформление. Теперь это общие финансовые документы, обновление PDF-компонента Chrome, поддельный медиаплеер NovaStream, проверка личности, доступ к аппаратному кошельку и «аудит безопасности». На macOS приманка запускает загрузку AppleScript, на Windows и Linux пользователя просят выполнить команды, после чего показывается окно «Update Complete». Операторы собирают интервью и выступления целей с YouTube и конференций, чтобы воспроизвести их внешность и голос; производство дипфейков перешло от ручного монтажа к цепочке генеративных сервисов, и визуально отличить их от реального видео уже нельзя — Arctic Wolf опирается на анализ происхождения. Число выявленных целей выросло с ~400 в 20 странах до 677 в 58 странах (это подготовленные материалы, а не подтверждённые компрометации). Инфраструктура перешла на согласованный кластер серверов: 98 доменов с высокой уверенностью, 73 из них ранее не публиковались. Полный white paper содержит маппинг ATT&CK, YARA-правила и IoC.",
  "key_findings": [
    "Целевой список вырос до 677 человек в 58 странах; 84% — основатели и руководители высшего звена.",
    "Фальшивые видеовстречи уступили место повседневным бизнес-сценариям, но суть атаки (жертва сама запускает «исправление») не изменилась.",
    "Дипфейки создаются цепочкой генеративных ИИ-сервисов и визуально неотличимы от реальной веб-камеры; 349 роликов помечены как вероятно изменённые.",
    "Найдено 98 доменов инфраструктуры высокой уверенности, 73 из них новые.",
    "Контакты из скомпрометированных аккаунтов используются для выхода на новые цели."
  ],
  "stats": [
    {
      "value": "677",
      "label": "потенциальных целей в 58 странах"
    },
    {
      "value": "84%",
      "label": "целей — основатели и топ-менеджеры"
    },
    {
      "value": "349",
      "label": "видео в медиатеке актора помечены как изменённые"
    },
    {
      "value": "98",
      "label": "доменов высокой уверенности (73 новых)"
    }
  ],
  "recommendations": [
    "Проверять неожиданные приглашения на встречи и запросы верификации по отдельному доверенному каналу.",
    "Считать просьбу установить ПО, выполнить скрипт или команду во время звонка признаком атаки.",
    "Обучить сотрудников распознаванию дипфейков и ClickFix-сценариев.",
    "Усилить аутентификацию и контроль доступа для руководителей и сотрудников, управляющих цифровыми активами."
  ],
  "why_it_matters": "Генеративный ИИ сделал дипфейк-видео неотличимыми на глаз, и проверка подлинности собеседника переходит из области внимательности в область процедур.",
  "source_note": "Выжимка по публикации Arctic Wolf Labs от 12.11.2026; детали (IoC, YARA, маппинг ATT&CK) — в сопровождающем white paper, который не изучался. Число целей — подготовленные злоумышленником материалы, а не подтверждённые взломы.",
  "en": {
    "tldr": "In the six months since its April report, Arctic Wolf Labs counted 677 potential BlueNoroff targets in 58 countries, 84% of them founders and executives at crypto firms and venture funds. Instead of fake video meetings the group now uses business-workflow lures (documents, a PDF viewer update, a media player) and builds deepfakes with a chain of generative AI services; 349 videos in the actor's library were flagged as likely modified.",
    "summary": "North Korea's BlueNoroff (the financially motivated part of Lazarus) kept its core scheme of building trust, creating a technical problem and persuading the victim to run a fix that fetches the next stage, but changed the packaging. Lures now include shared financial documents, a Chrome PDF component update, the fake NovaStream media player, identity verification, hardware wallet access and security audits. On macOS the lure starts an AppleScript download; on Windows and Linux the user is told to run commands, after which an Update Complete dialog appears. Operators collect targets' interviews and talks from YouTube and conferences to reproduce their likeness and voice; deepfake production moved from manual editing to a chain of generative services and can no longer be told apart from real footage by sight, so Arctic Wolf relies on provenance analysis. Identified targets grew from about 400 in 20 countries to 677 in 58 countries (prepared material, not confirmed compromises). Infrastructure moved to a coordinated server cluster: 98 high-confidence domains, 73 of them previously unreported. The full white paper contains ATT&CK mapping, YARA rules and IoCs.",
    "key_findings": [
      "The target list grew to 677 people in 58 countries; 84% are founders and C-suite executives.",
      "Fake video meetings gave way to everyday business scenarios, but the core of the attack (the victim runs the fix) is unchanged.",
      "Deepfakes are produced with a chain of generative AI services and are visually indistinguishable from real webcam footage; 349 videos were flagged as likely modified.",
      "Researchers found 98 high-confidence infrastructure domains, 73 of them new.",
      "Contacts from compromised accounts are used to reach new targets."
    ],
    "stats": [
      {
        "value": "677",
        "label": "potential targets in 58 countries"
      },
      {
        "value": "84%",
        "label": "of targets are founders and C-suite executives"
      },
      {
        "value": "349",
        "label": "videos in the actor's library flagged as modified"
      },
      {
        "value": "98",
        "label": "high-confidence domains (73 new)"
      }
    ],
    "recommendations": [
      "Verify unexpected meeting invitations and verification requests through a separate trusted channel.",
      "Treat any request to install software, run a script or execute a command during a call as a sign of attack.",
      "Train staff to recognise deepfakes and ClickFix scenarios.",
      "Strengthen authentication and access controls for executives and staff who manage digital assets."
    ],
    "why_it_matters": "Generative AI has made deepfake video indistinguishable by eye, so verifying who you are talking to moves from vigilance to procedure.",
    "source_note": "Summary based on the Arctic Wolf Labs post of 12 Nov 2026; details (IoCs, YARA, ATT&CK mapping) are in the accompanying white paper, which was not reviewed. Target counts are material the actor prepared, not confirmed compromises."
  }
});
