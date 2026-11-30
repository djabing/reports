RDB.add({
  "id": "2026-10-eset-amatera-infostealer",
  "vendor": "eset",
  "title": "Amatera: How the prolific infostealer works and spreads",
  "title_ru": "ESET: как работает и распространяется инфостилер Amatera",
  "url": "https://www.welivesecurity.com/en/malware/amatera-how-prolific-infostealer-works-spreads/",
  "pdf_url": "",
  "published": "2026-10-29",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "инфостилеры",
    "киберпреступность",
    "MaaS",
    "ClickFix",
    "социальная инженерия",
    "учётные данные",
    "криптовалюты"
  ],
  "sectors": [
    "Все отрасли",
    "Частные пользователи"
  ],
  "regions": [
    "Латинская Америка",
    "Глобально"
  ],
  "tldr": "ESET разбирает Amatera — инфостилер для Windows, распространяемый по модели MaaS, который возглавил детекты инфостилеров ESET в Латинской Америке в первом полугодии 2026 года. Amatera крадёт учётные данные, cookie, токены сессий, данные криптокошельков и файлы, а аффилиаты доставляют его разными способами, в первую очередь через ClickFix. Статья показывает, как профессионализировался рынок инфостилеров.",
  "summary": "Amatera (детект Win/PSW.Amatera) написан на C++ и впервые замечен в 2024 году; по сходству кода это, скорее всего, ребрендинг ACR Stealer, который, в свою очередь, Sekoia в мае 2024 года описала как обновлённую версию GrMsk. К концу 2024 года подписка на Amatera стоила 199 долларов в месяц с поддержкой через Telegram. Инфостилер извлекает учётные данные, cookie, историю, данные форм и токены сессий из браузеров, может искать документы, синхронизированные с OneDrive или SharePoint (Microsoft сообщала о росте таких атак на корпоративных клиентов с конца апреля до середины июня 2026 года), а по данным Straiker — подменяет буфер обмена для кражи криптовалюты. Аффилиаты распространяют его через скомпрометированные сайты, рекламу в поисковиках, целевые письма, поддельные документы, SVG-файлы и ClickFix, включая варианты AI-fix (страницы под видом ИИ-сервисов), CrashFix и ConsentFix (кража OAuth-токенов Microsoft). Straiker также обнаружила десятки поддельных страниц установки ИИ- и девелоперских инструментов, продвигаемых через рекламу и SEO-отравление. В Латинской Америке Amatera опередил Formbook, Vidar, Lumma Stealer, SnakeStealer и Rhadamanthys. Детекты ClickFix у ESET выросли более чем на 500% в первом полугодии 2025 года, резко снизились во втором и более чем удвоились в первом полугодии 2026 года.",
  "key_findings": [
    "Amatera продаётся по подписке (MaaS): разработчики поддерживают код, панель и инфраструктуру, а аффилиаты сами выбирают способ доставки.",
    "Код Amatera очень похож на ACR Stealer, что указывает на ребрендинг; ACR Stealer, по данным Sekoia, произошёл от GrMsk.",
    "Ключевой вектор доставки — ClickFix: жертву просят скопировать и выполнить команду под видом исправления ошибки или прохождения CAPTCHA; появились варианты AI-fix, CrashFix и ConsentFix.",
    "Аффилиаты покупают рекламу Google и используют SEO-отравление для поддельных страниц установки ИИ- и девелоперских инструментов.",
    "Смешение личных и рабочих профилей в одном браузере переносит риск на работодателя: украденные сессии могут открыть доступ к корпоративной почте, облаку и репозиториям."
  ],
  "stats": [
    {
      "value": "$199/мес.",
      "label": "стоимость подписки на Amatera к концу 2024 года"
    },
    {
      "value": "№1",
      "label": "место среди детектов инфостилеров ESET в Латинской Америке в I полугодии 2026"
    },
    {
      "value": ">500%",
      "label": "рост детектов ClickFix в I полугодии 2025 по сравнению с предыдущими шестью месяцами"
    },
    {
      "value": ">2×",
      "label": "рост детектов ClickFix в I полугодии 2026 после спада во II полугодии 2025"
    }
  ],
  "actors": [],
  "malware": [
    "Amatera",
    "ACR Stealer",
    "GrMsk"
  ],
  "cves": [],
  "ttps": [
    "T1204.004",
    "T1189",
    "T1583.008",
    "T1566",
    "T1555.003",
    "T1539",
    "T1115",
    "T1005"
  ],
  "recommendations": [
    "Обучать сотрудников: легитимные CAPTCHA, сообщения об ошибках и инструкции по установке не просят вставлять команды в окно «Выполнить», PowerShell или терминал.",
    "Ограничивать использование системных интерпретаторов и бинарных файлов вне обычного контекста и отслеживать PowerShell, Rundll32, WebDAV, необычные задачи планировщика и очистку истории PowerShell.",
    "Использовать устойчивую к фишингу аутентификацию, сокращать время жизни сессий и разделять личные и рабочие профили браузера.",
    "При подтверждённой компрометации с доверенного устройства отзывать сессии, менять пароли и ротировать API-ключи, токены и SSH-учётные данные."
  ],
  "why_it_matters": "Украденные пароли, cookie и токены сохраняют ценность и после очистки устройства, поэтому одна установка инфостилера может привести к мошенничеству или последующему проникновению в организацию.",
  "source_note": "Выжимка по статье ESET на WeLiveSecurity; помимо телеметрии ESET, статья опирается на исследования Sekoia, Microsoft и Straiker.",
  "en": {
    "tldr": "ESET examines Amatera, a Windows infostealer sold as malware-as-a-service that topped ESET's infostealer detections in Latin America in the first half of 2026. Amatera steals credentials, cookies, session tokens, crypto wallet data and files, and affiliates deliver it in many ways, most notably via ClickFix. The article illustrates how the infostealer market has professionalized.",
    "summary": "Amatera (detected as Win/PSW.Amatera) is written in C++ and was first observed in 2024; given code similarities it is very likely a rebrand of ACR Stealer, which Sekoia described in May 2024 as an updated version of GrMsk. By the end of 2024 an Amatera subscription cost $199 a month with support via Telegram. The infostealer extracts browser credentials, cookies, histories, form data and session tokens, can search for documents synced with OneDrive or SharePoint (Microsoft reported a surge in such attacks on enterprise customers between late April and mid-June 2026), and, according to Straiker, manipulates the clipboard to steal cryptocurrency. Affiliates spread it via compromised websites, search engine ads, targeted emails, fake documents, SVG files and ClickFix, including the AI-fix (pages impersonating AI services), CrashFix and ConsentFix (Microsoft OAuth token theft) variants. Straiker also found dozens of fake install pages for AI and developer tools promoted through paid ads and SEO poisoning. In Latin America Amatera ranked ahead of Formbook, Vidar, Lumma Stealer, SnakeStealer and Rhadamanthys. ESET's ClickFix detections rose by more than 500% in the first half of 2025, fell steeply in the second half, and more than doubled in the first half of 2026.",
    "key_findings": [
      "Amatera is sold by subscription (MaaS): developers maintain the code, panel and infrastructure, while affiliates choose their own delivery methods.",
      "Amatera's code closely resembles ACR Stealer, indicating a rebrand; according to Sekoia, ACR Stealer derives from GrMsk.",
      "A key delivery vector is ClickFix, where the victim is asked to copy and run a command to fix an error or pass a CAPTCHA; AI-fix, CrashFix and ConsentFix variants have emerged.",
      "Affiliates buy Google ads and use SEO poisoning for fake install pages of AI and developer tools.",
      "Mixing personal and work profiles in one browser shifts the risk to employers: stolen sessions can open access to corporate email, cloud consoles and code repositories."
    ],
    "stats": [
      {
        "value": "$199/month",
        "label": "Amatera subscription price by the end of 2024"
      },
      {
        "value": "#1",
        "label": "rank among ESET infostealer detections in Latin America in H1 2026"
      },
      {
        "value": ">500%",
        "label": "growth in ClickFix detections in H1 2025 versus the previous six months"
      },
      {
        "value": ">2x",
        "label": "growth in ClickFix detections in H1 2026 after a decline in H2 2025"
      }
    ],
    "recommendations": [
      "Train staff: legitimate CAPTCHAs, error messages and installation guides never ask users to paste commands into the Run dialog, PowerShell or Terminal.",
      "Restrict system interpreters and binaries outside their normal context and monitor PowerShell, Rundll32, WebDAV, unusual scheduled tasks and clearing of PowerShell history.",
      "Use phishing-resistant authentication, keep browser sessions short and separate personal and work browser profiles.",
      "After a confirmed compromise, use a trusted device to revoke sessions, reset passwords and rotate API keys, tokens and SSH credentials."
    ],
    "why_it_matters": "Stolen passwords, cookies and tokens remain valuable even after the device is cleaned, so a single infostealer infection can lead to fraud or a later intrusion into an organization.",
    "source_note": "Summary of the ESET article on WeLiveSecurity; in addition to ESET telemetry, the article draws on research by Sekoia, Microsoft and Straiker."
  }
});
