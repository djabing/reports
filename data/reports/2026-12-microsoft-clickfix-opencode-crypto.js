RDB.add({
  "id": "2026-12-microsoft-clickfix-opencode-crypto",
  "vendor": "microsoft",
  "title": "ClickFix campaign targets crypto users with AI coding agent",
  "title_ru": "ClickFix-кампания против криптопользователей превращает ИИ-агента программирования OpenCode в исполнителя команд злоумышленника",
  "url": "https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/",
  "pdf_url": "",
  "published": "2026-12-08",
  "date_precision": "day",
  "added": "2026-12-09",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "ClickFix",
    "ИИ-агенты",
    "ассистенты программирования",
    "браузерные расширения",
    "кража учётных данных",
    "социальная инженерия",
    "PowerShell"
  ],
  "sectors": [
    "Криптовалюта",
    "Частные пользователи"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "OpenCode",
    "PDF Viewer (вредоносное расширение)"
  ],
  "cves": [],
  "ttps": [
    "T1204.004",
    "T1059.001",
    "T1176.001",
    "T1053.005",
    "T1553.005",
    "T1036",
    "T1105",
    "T1071.001",
    "T1090",
    "T1539",
    "T1056.003",
    "T1113",
    "T1074.001",
    "T1560.001"
  ],
  "tldr": "Microsoft описала ClickFix-кампанию против пользователей, ищущих курсы криптовалют: поддельная reCAPTCHA заставляет вставить в «Выполнить» команду PowerShell, которая ставит фальшивое расширение «PDF Viewer» и легитимного ИИ-агента программирования OpenCode. Агент в автоматическом режиме получает с C2 задания для каждого устройства — например, собрать системную информацию и cookie браузеров и выгрузить их; задача хранится удалённо, поэтому злоумышленник меняет поведение без обновления вредоносных компонентов.",
  "summary": "Заражение начинается на скомпрометированных сайтах с фальшивой проверкой reCAPTCHA: жертву просят нажать Win+R, Ctrl+V и Enter, и из буфера обмена запускается PowerShell-команда. Она скачивает установщик i.ps1 во временную папку, снимает метку Mark-of-the-Web и запускает его. Установщик закрывает браузеры, через Chrome DevTools Protocol в безголовом режиме и правку Secure Preferences с пересчётом HMAC подсовывает распакованное расширение «PDF Viewer» в Chrome, Edge, Brave и Opera. Расширение читает cookie и историю (до 5000 записей), делает снимки экрана, перехватывает данные форм, убирает заголовки CSP и внедряет удалённый JavaScript. Ключевая особенность — «ИИ-исполнитель»: скрипт run-ai.ps1 запускает OpenCode без участия пользователя с автоматическим одобрением действий и бесплатными моделями, получая задания с C2, а при его недоступности — из репозитория GitHub. Резервный промпт оформлен как «экстренное авторизованное резервное копирование» — вероятно, чтобы модель не отказалась; он собирает системную информацию и базы cookie Chrome и Edge, архивирует их и выгружает. Отдельный промпт для кражи кошельков, сид-фраз и 2FA найден в репозитории, но в Windows-кампании не наблюдался. Закрепление — ежечасная задача планировщика PDFViewerMaintenance, которая переустанавливает компоненты, поэтому удаление одного расширения не помогает.",
  "key_findings": [
    "Легитимный ИИ-агент программирования OpenCode используется как движок исполнения: задания для каждого устройства хранятся на C2, что позволяет менять поведение без обновления установленных компонентов.",
    "Резервный промпт замаскирован под «авторизованное экстренное резервное копирование», что, по оценке Microsoft, снижает вероятность отказа модели; используются бесплатные модели.",
    "Фальшивое расширение «PDF Viewer» не содержит кода просмотра PDF: оно крадёт cookie, историю и данные форм, делает скриншоты и снимает CSP.",
    "Расширение устанавливается в обход защиты браузера — через DevTools Protocol и пересчёт HMAC в Secure Preferences.",
    "Закрепление через ежечасную задачу PDFViewerMaintenance: для очистки нужно удалить расширение, ИИ-исполнитель и задачу."
  ],
  "stats": [
    {
      "value": "5000",
      "label": "записей истории браузера, которые может выгрузить расширение"
    },
    {
      "value": "4",
      "label": "браузера-цели: Chrome, Edge, Brave, Opera"
    },
    {
      "value": "1 ч",
      "label": "интервал переустановки компонентов задачей планировщика"
    },
    {
      "value": "13",
      "label": "индикаторов компрометации в отчёте"
    }
  ],
  "recommendations": [
    "Обучать пользователей: страница проверки, требующая открыть «Выполнить» или PowerShell и вставить команду, — признак атаки; ограничить Win+R и включить журналирование блоков сценариев PowerShell.",
    "Разрешать только утверждённые браузерные расширения, запретить режим разработчика и распакованные расширения политиками; отслеживать запуск браузера с удалённой отладкой.",
    "Управлять ИИ-агентами как исполняемым ПО: блокировать несанкционированную установку и автономные конфигурации с автоодобрением действий.",
    "При подозрении на заражение удалить расширение, ИИ-исполнитель и задачу планировщика, сбросить сессии и сменить учётные данные."
  ],
  "why_it_matters": "Один из первых задокументированных случаев, когда массовая кампания использует легитимного ИИ-агента как удалённо управляемый исполнитель: детект по сигнатурам полезной нагрузки здесь не работает, потому что «вредоносная логика» приходит текстом промпта.",
  "source_note": "Проверен блог Microsoft Security от 08.12.2026 (Sagar Patil, Ric Robielos, Microsoft Security Research) с индикаторами, техниками MITRE ATT&CK и запросами для поиска угроз. Число жертв, дата начала кампании и атрибуция не раскрыты; Microsoft оговаривает, что запросы для поиска не проверены в реальном тенанте. OpenCode — легитимный инструмент, указан в поле ВПО как злоупотребляемый компонент.",
  "en": {
    "tldr": "Microsoft describes a ClickFix campaign aimed at users searching for cryptocurrency prices: a fake reCAPTCHA makes victims paste a PowerShell command into Run, which installs a fake 'PDF Viewer' extension and the legitimate AI coding agent OpenCode. The agent runs unattended and receives per-device tasks from C2, for example collecting system information and browser cookies and uploading them; because tasking is stored remotely, the attacker changes behaviour without updating any malicious components.",
    "summary": "Infection starts on compromised sites with a fake reCAPTCHA check: the victim is told to press Win+R, Ctrl+V and Enter, running a PowerShell command from the clipboard. It downloads the i.ps1 installer to a temp folder, strips Mark-of-the-Web and runs it. The installer closes browsers and, via a headless Chrome DevTools Protocol session and edits to Secure Preferences with recalculated HMACs, side-loads an unpacked 'PDF Viewer' extension into Chrome, Edge, Brave and Opera. The extension reads cookies and history (up to 5,000 entries), captures screenshots and form data, strips CSP headers and injects remote JavaScript. The key feature is an 'AI runner': the run-ai.ps1 script launches OpenCode unattended with automatic approval and free-tier models, fetching tasks from C2 or, if unavailable, from a GitHub repository. The fallback prompt is framed as an 'authorised emergency backup', likely to avoid model refusals; it gathers system information and Chrome and Edge cookie databases, zips and uploads them. A separate prompt for stealing wallets, seed phrases and 2FA was found in the repository but not observed in the Windows campaign. Persistence is an hourly PDFViewerMaintenance scheduled task that reinstalls components, so removing the extension alone does not help.",
    "key_findings": [
      "The legitimate AI coding agent OpenCode serves as the execution engine: per-device tasks are stored on C2, so behaviour changes without updating installed components.",
      "The fallback prompt is disguised as an 'authorised emergency backup', which Microsoft suggests reduces model refusals; free-tier models are used.",
      "The fake 'PDF Viewer' extension contains no PDF code: it steals cookies, history and form data, takes screenshots and strips CSP.",
      "The extension is installed by bypassing browser protections via the DevTools Protocol and recalculated HMACs in Secure Preferences.",
      "Persistence via the hourly PDFViewerMaintenance task: cleanup requires removing the extension, the AI runner and the task."
    ],
    "stats": [
      {
        "value": "5,000",
        "label": "browser history entries the extension can exfiltrate"
      },
      {
        "value": "4",
        "label": "targeted browsers: Chrome, Edge, Brave, Opera"
      },
      {
        "value": "1 h",
        "label": "interval at which the scheduled task reinstalls components"
      },
      {
        "value": "13",
        "label": "indicators of compromise in the report"
      }
    ],
    "recommendations": [
      "Train users that a verification page asking them to open Run or PowerShell and paste a command is an attack; restrict Win+R and enable PowerShell script block logging.",
      "Allow only approved browser extensions, block developer mode and unpacked extensions by policy, and watch for browsers launched with remote debugging.",
      "Govern AI agents as execution software: block unauthorised installs and unattended configurations with auto-approval.",
      "If compromise is suspected, remove the extension, the AI runner and the scheduled task, then revoke sessions and rotate credentials."
    ],
    "why_it_matters": "One of the first documented cases of a mass campaign using a legitimate AI agent as a remotely tasked executor: payload signatures do not help because the 'malicious logic' arrives as prompt text.",
    "source_note": "Microsoft Security blog of 8 December 2026 (Sagar Patil, Ric Robielos, Microsoft Security Research) with indicators, MITRE ATT&CK techniques and hunting queries was reviewed. Victim counts, campaign start date and attribution are not disclosed; Microsoft notes the hunting queries were not validated in a live tenant. OpenCode is a legitimate tool, listed in the malware field as an abused component."
  }
});
