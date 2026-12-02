RDB.add({
  "id": "2026-11-groupib-telegram-recruitment",
  "vendor": "groupib",
  "title": "Suspicious recruitment networks on Telegram",
  "title_ru": "Group-IB: сети вербовки в Telegram маскируют задания под обычные объявления о работе",
  "url": "https://www.group-ib.com/blog/telegram-recruitment-campaigns/",
  "pdf_url": "",
  "published": "2026-11-26",
  "date_precision": "day",
  "added": "2026-12-02",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "социальная инженерия",
    "Telegram",
    "вербовка",
    "влияние"
  ],
  "sectors": [
    "Частные пользователи",
    "Госсектор"
  ],
  "regions": [
    "Израиль",
    "Ближний Восток",
    "Великобритания",
    "США"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1585.001",
    "T1566.003"
  ],
  "tldr": "Group-IB отследила 88 аккаунтов Telegram, опубликовавших 3089 вербовочных объявлений в 2024–2026 годах: от безобидных подработок до предложений снимать объекты и поджогов. 41% постов не содержали никаких упоминаний Ирана, что делает мониторинг по «явным» маркерам неэффективным.",
  "summary": "Исследование показывает, как одни и те же аккаунты чередуют открытые призывы, ссылающиеся на якобы иранские спецслужбы, и правдоподобные вакансии — включая выдачу себя за реальную американскую экологическую консалтинговую компанию, которая платит за «отчёты о загрязнениях» с видео и геолокацией. Объявления размещались на иврите, арабском, русском, узбекском и английском в группах соискателей, сиделок и школьников. После начала американской операции против Ирана в конце февраля 2026 года число постов выросло почти в 16 раз. Group-IB видит признаки автоматизации, но самостоятельно не атрибутирует кампании государственному актору.",
  "key_findings": [
    "С августа 2024 по октябрь 2026 года 88 аккаунтов опубликовали 3089 вербовочных постов в Израиле, странах Залива, Великобритании и США.",
    "Одни и те же аккаунты продвигали и открытую вербовку, и «нормальные» подработки, нацеливаясь как минимум на восемь аудиторий.",
    "41% постов не содержали ни упоминания Ирана, ни контактов с иранской символикой.",
    "Между февралём и мартом 2026 года число постов выросло с 91 до 1424 — почти в 16 раз.",
    "Один аккаунт с 27 мая по 7 июля разместил 580 объявлений в 46 группах на четырёх языках; публикации по расписанию указывают на автоматизацию."
  ],
  "stats": [
    {
      "value": "88",
      "label": "аккаунтов, вовлечённых в вербовку"
    },
    {
      "value": "3089",
      "label": "вербовочных постов за 2024–2026 гг."
    },
    {
      "value": "41%",
      "label": "постов без явных иранских маркеров"
    },
    {
      "value": "×16",
      "label": "рост числа постов с февраля по март 2026 г."
    }
  ],
  "recommendations": [
    "Мониторить сообщества не только по явным государственным маркерам, но и по поведенческим признакам: расписание, дубли, смена языков.",
    "Предупреждать сотрудников объектов и молодёжь о «подработках» со съёмкой территорий и передачей геоданных.",
    "Сообщать о подозрительных объявлениях платформе и правоохранительным органам."
  ],
  "why_it_matters": "Показывает, как гибридные операции используют гиг-экономику и мессенджеры для вербовки гражданских исполнителей, а также почему фильтры по ключевым словам их пропускают.",
  "source_note": "Блог Group-IB Threat Intelligence от 26.11.2026. Группа не атрибутирует кампании государству; данные — наблюдение за публичными сообществами Telegram.",
  "en": {
    "tldr": "Group-IB tracked 88 Telegram accounts that published 3,089 recruitment ads in 2024-2026, ranging from harmless gig work to requests to film sites and commit arson. 41% of posts had no reference to Iran at all, making monitoring based on overt markers ineffective.",
    "summary": "The research shows the same accounts alternating overt appeals claiming links to Iranian intelligence with plausible job offers, including impersonating a real US environmental consultancy that pays for 'pollution reports' with video and location. Ads ran in Hebrew, Arabic, Russian, Uzbek and English in groups for job-seekers, caregivers and students. After the US operation against Iran began in late February 2026, posting rose nearly sixteenfold. Group-IB sees signs of automation but does not independently attribute the campaigns to a state actor.",
    "key_findings": [
      "From August 2024 to October 2026, 88 accounts published 3,089 recruitment posts in Israel, the Gulf states, the UK and the US.",
      "The same accounts promoted both overt recruitment and 'normal' gig work, targeting at least eight audiences.",
      "41% of posts contained neither a mention of Iran nor an Iran-branded contact.",
      "Between February and March 2026 posts rose from 91 to 1,424, nearly sixteenfold.",
      "One account posted 580 ads in 46 groups in four languages from 27 May to 7 July; scheduled posting indicates automation."
    ],
    "stats": [
      {
        "value": "88",
        "label": "accounts involved in recruitment"
      },
      {
        "value": "3,089",
        "label": "recruitment posts in 2024-2026"
      },
      {
        "value": "41%",
        "label": "posts without overt Iran markers"
      },
      {
        "value": "x16",
        "label": "increase in posts from February to March 2026"
      }
    ],
    "recommendations": [
      "Monitor communities not only for overt state markers but for behavioural signals: scheduling, duplicates, language switching.",
      "Warn facility staff and young people about 'gigs' involving filming sites or sharing location data.",
      "Report suspicious ads to the platform and law enforcement."
    ],
    "why_it_matters": "Shows how hybrid operations exploit the gig economy and messaging apps to recruit civilian proxies, and why keyword filters miss them.",
    "source_note": "Group-IB Threat Intelligence blog, 26 November 2026. Group-IB does not attribute the campaigns to a state; data comes from monitoring public Telegram communities."
  }
});
