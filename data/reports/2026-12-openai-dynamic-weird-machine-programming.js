RDB.add({
  "id": "2026-12-openai-dynamic-weird-machine-programming",
  "vendor": "openai",
  "title": "Dynamic Weird Machine Programming",
  "title_ru": "OpenAI: адаптация эксплуатации уязвимости во время атаки",
  "url": "https://openai.com/index/dynamic-weird-machine-programming/",
  "pdf_url": "",
  "published": "2026-12-15",
  "date_precision": "day",
  "added": "2026-12-16",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "безопасность ИИ",
    "управление уязвимостями"
  ],
  "sectors": [],
  "regions": [],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2026-123007"
  ],
  "ttps": [],
  "tldr": "OpenAI описывает лабораторный опыт: модель GPT-6 Cyber адаптировала эксплуатацию уязвимости NGINX HTTP/2 к текущему состоянию сервера, когда жёстко заданный вариант останавливался. Число прогонов не опубликовано; результат не доказывает универсальную успешность реальных атак.",
  "summary": "Исследование Dave Aitel опубликовано 15 декабря 2026 года и описывает проверку эксплуатируемости CVE-2026-123007 совместно с работой по уведомлению F5/NGINX. Модель получала обратную связь от тестовой системы и исходный код NGINX, а не самостоятельно искала неизвестную уязвимость без исходных условий. На нагруженном Rocky Linux сервере авторы сравнили жёстко заданный и адаптивный варианты для одной уязвимости. Основной вывод касается изменчивости оценки эксплуатируемости, а не статистики атак или распространённости новой техники.",
  "key_findings": [
    "В наблюдавшихся лабораторных прогонах на нагруженном Rocky Linux сервере фиксированный вариант прекращал работу, тогда как вариант с GPT-6 Cyber достигал выполнения кода. Абсолютное число прогонов, интервалы неопределённости и репрезентативная выборка целей не приведены.",
    "Модель использовала исходный код и обратную связь от работающего процесса для выбора дальнейших действий. Это адаптация во время эксплуатации, а не только генерация сценария до запуска.",
    "Авторы сообщают о подтверждении раскрытия информации и выполнения кода в тестах на системах с AVX-512 и без него; это не доказательство работоспособности на любых сборках и конфигурациях.",
    "По публикации, F5 выпустила исправления NGINX Open Source в версиях 1.31.9 и 1.30.7. Защитный вывод: прежнюю оценку низкой надёжности эксплуатации следует пересматривать при появлении новых возможностей автоматизации."
  ],
  "stats": [
    {
      "value": "1.31.9",
      "label": "версия NGINX Open Source с исправлением, по публикации"
    },
    {
      "value": "1.30.7",
      "label": "другая версия NGINX Open Source с исправлением"
    }
  ],
  "recommendations": [
    "Проверять применимость официального исправления CVE-2026-123007 к используемым версиям NGINX.",
    "Пересматривать приоритет уязвимостей, если доступные методы повышают надёжность эксплуатации.",
    "Использовать разрешённую проверку эксплуатируемости и многослойные меры защиты, сохраняя ограничения тестовой среды в выводах."
  ],
  "why_it_matters": "Оценка сложности эксплуатации может устареть без изменения самой уязвимости. Исследование полезно для приоритизации исправлений и проверки защитных предположений, но не даёт вероятности атаки на конкретную организацию.",
  "source_note": "Проверен полный открытый HTML OpenAI от 15 декабря 2026 года, автор Dave Aitel. Одно исследование уязвимости в лабораторных условиях; n прогонов, статистическая неопределённость и независимое воспроизведение не опубликованы. Модель получила исходный код и доступ к уже установленным возможностям проверки. Успех во всех наблюдавшихся прогонах не равен универсальной успешности. Отдельный PDF не обнаружен; OpenAI разрабатывает использованную модель.",
  "en": {
    "tldr": "OpenAI describes a laboratory experiment where GPT-6 Cyber adapted exploitation of an NGINX HTTP/2 flaw to live target state while a hardcoded variant stopped. Trial counts are undisclosed; this does not establish universal real-world attack success.",
    "summary": "Dave Aitel published this research on December 15, 2026, describing exploitability testing of CVE-2026-123007 and disclosure coordination with F5/NGINX. The model received target feedback and NGINX source code rather than independently discovering an unknown vulnerability without initial conditions. The authors compared hardcoded and adaptive variants for one vulnerability on a loaded Rocky Linux server. The finding concerns changing exploitability assessments, not attack prevalence or new-technique adoption.",
    "key_findings": [
      "In observed laboratory trials on a loaded Rocky Linux server, the hardcoded variant stopped while the GPT-6 Cyber variant achieved code execution. Absolute trial counts, uncertainty intervals and a representative target sample are not provided.",
      "The model used source code and live-process feedback to select subsequent actions. This is runtime adaptation, beyond generating a script before execution.",
      "The authors report information disclosure and code execution in tests with and without AVX-512 support; this does not establish reliability across arbitrary builds and configurations.",
      "The publication states that F5 shipped NGINX Open Source fixes in versions 1.31.9 and 1.30.7. Defenders should reassess assumptions of unreliable exploitation when automation capabilities change."
    ],
    "stats": [
      {
        "value": "1.31.9",
        "label": "NGINX Open Source fixed version, per the publication"
      },
      {
        "value": "1.30.7",
        "label": "another NGINX Open Source fixed version"
      }
    ],
    "recommendations": [
      "Check applicability of the official CVE-2026-123007 fix to deployed NGINX versions.",
      "Reassess vulnerability priority when available methods improve exploitation reliability.",
      "Use authorized exploitability validation and layered defenses while retaining test-environment limitations in conclusions."
    ],
    "why_it_matters": "An exploitability assessment can become outdated without the vulnerability itself changing. The research informs patch prioritization and validation of defensive assumptions, but does not quantify attack probability for a specific organization.",
    "source_note": "The full open OpenAI HTML dated December 15, 2026, by Dave Aitel was checked. A single-vulnerability laboratory study; trial counts, statistical uncertainty and independent reproduction are not published. The model received source code and already-established testing capabilities. Success in every observed trial is not universal success. No separate PDF was found; OpenAI develops the evaluated model."
  }
});
