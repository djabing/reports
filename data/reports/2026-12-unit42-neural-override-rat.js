RDB.add({
  "id": "2026-12-unit42-neural-override-rat",
  "vendor": "unit42",
  "title": "Neural Override: The Evolution of a Python RAT That Uses AI to Plan Its Own Attacks and Target SCADA Systems",
  "title_ru": "Unit 42: Python-RAT Neural Override с ИИ-«автопилотом» планирует атаки сам и готовит модуль для SCADA",
  "url": "https://unit42.paloaltonetworks.com/neural-override-ai-telegram-rat/",
  "pdf_url": "",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-03",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "ИИ-вредоносы",
    "RAT",
    "Telegram",
    "SCADA",
    "шифровальщики"
  ],
  "sectors": [
    "Промышленность",
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "Neural Override"
  ],
  "cves": [],
  "ttps": [
    "T1102",
    "T1547.001",
    "T1053.005",
    "T1486",
    "T1555.003",
    "T1562.001",
    "T1498",
    "T1496"
  ],
  "tldr": "Unit 42 разобрала Neural Override — Python-RAT для Windows с управлением через Telegram и ИИ-«автопилотом»: каждые 5 минут он отправляет данные о системе в LLM через OpenRouter и выполняет предложенный план атаки. За месяц пять сборок выросли с 8 команд до 61 возможности, включая заготовку для атак на SCADA.",
  "summary": "Функция autopilot_loop() раз в 300 секунд собирает сведения о хосте и на украинском языке просит модель бесплатного уровня OpenRouter предложить «оптимальный план действий для максимального ущерба»; план исполняется тем же диспетчером, что и ручные команды. Есть локальный запасной вариант на DialoGPT-medium и функция evolve_bot(), которая просит LLM «улучшить» собственный код и перезаписывает себя. Рабочие функции — шифрование файлов (RSA-2048 + AES-256), четыре способа закрепления под именем SystemHelper, кража базы паролей Chrome, отключение Defender, DDoS, майнинг XMRig и сканирование SMB. Около 27 из 61 функции — заглушки, ещё 13 отдают генерацию кода LLM во время работы. Модуль scada_commander.py вызывается, но в дикой природе не найден. Прирост с 19 до 61 возможности менее чем за сутки указывает на генерацию кода с помощью ИИ.",
  "key_findings": [
    "RAT сам выбирает действия: LLM через OpenRouter получает состояние системы и возвращает JSON-план, который выполняется без участия оператора.",
    "Пять сборок за месяц: от Telegram-бота с 8 командами до фреймворка с 61 возможностью; последняя — исполняемый файл 214 МБ с 92 командами.",
    "Примерно две трети кода — заглушки или функции, целиком делегированные LLM, но шифрование, закрепление, кража паролей и отключение Defender работают.",
    "Вызов python scada_commander.py --command shutdown встроен, но сам модуль для общения с АСУ ТП не обнаружен.",
    "Во всех сборках один токен бота, чат оператора и ключ OpenRouter — учётные данные не менялись ни разу."
  ],
  "stats": [
    {
      "value": "61",
      "label": "возможность в версии v9 (было 8 в первой сборке)"
    },
    {
      "value": "<24 ч",
      "label": "рост с 19 до 61 возможности"
    },
    {
      "value": "300 с",
      "label": "интервал цикла ИИ-автопилота"
    },
    {
      "value": "≈27",
      "label": "функций-заглушек из 61"
    }
  ],
  "recommendations": [
    "Отслеживать хосты, которые одновременно обращаются к api.telegram.org и openrouter.ai, особенно из процессов Python и в сетях рядом с АСУ ТП.",
    "Искать ключ Run, задачи планировщика и службу SystemHelper, указывающие на Python-скрипт.",
    "Добавить в правила поиска строку запуска scada_commander.py в журналах создания процессов."
  ],
  "why_it_matters": "Даже низкоквалифицированный автор с помощью LLM быстро наращивает вредонос до многофункционального фреймворка, а «автопилот» делает атаки возможными без присутствия оператора — включая будущие действия против промышленных систем.",
  "source_note": "Исследование Unit 42 (Palo Alto Networks) от 02.12.2026. Функциональность SCADA-модуля не проверена — образец не найден; конкретные жертвы не установлены.",
  "en": {
    "tldr": "Unit 42 analysed Neural Override, a Python RAT for Windows controlled via Telegram with an AI 'autopilot': every 5 minutes it sends system data to an LLM via OpenRouter and executes the proposed attack plan. Over one month, five builds grew from 8 commands to 61 capabilities, including a hook for SCADA attacks.",
    "summary": "The autopilot_loop() function collects host information every 300 seconds and, in Ukrainian, asks a free-tier OpenRouter model to propose an 'optimal action plan for maximum damage/control'; the plan runs through the same dispatcher as manual commands. There is a local fallback on DialoGPT-medium and an evolve_bot() function that asks the LLM to 'improve' its own code and overwrites itself. Working features include file encryption (RSA-2048 + AES-256), four persistence methods named SystemHelper, theft of the Chrome password database, disabling Defender, DDoS, XMRig mining and SMB scanning. About 27 of 61 functions are stubs and another 13 hand code generation to the LLM at runtime. The scada_commander.py module is invoked but has not been found in the wild. The jump from 19 to 61 capabilities in under a day points to AI-assisted code generation.",
    "key_findings": [
      "The RAT chooses its own actions: an LLM via OpenRouter receives system state and returns a JSON plan executed without the operator.",
      "Five builds in a month: from a Telegram bot with 8 commands to a 61-capability framework; the latest is a 214 MB executable with 92 command tokens.",
      "Roughly two-thirds of the code is stubs or functions fully delegated to the LLM, but encryption, persistence, password theft and Defender tampering work.",
      "A python scada_commander.py --command shutdown call is built in, but the module that talks to ICS has not been found.",
      "All builds share one bot token, operator chat and OpenRouter key; credentials were never rotated."
    ],
    "stats": [
      {
        "value": "61",
        "label": "capabilities in v9 (8 in the first build)"
      },
      {
        "value": "<24 h",
        "label": "growth from 19 to 61 capabilities"
      },
      {
        "value": "300 s",
        "label": "AI autopilot cycle interval"
      },
      {
        "value": "≈27",
        "label": "stub functions out of 61"
      }
    ],
    "recommendations": [
      "Flag hosts that contact both api.telegram.org and openrouter.ai, especially from Python processes and on networks near OT.",
      "Hunt for a Run key, scheduled tasks and a service named SystemHelper pointing to a Python script.",
      "Add the scada_commander.py command line to process-creation hunting rules."
    ],
    "why_it_matters": "Even a low-skilled author can use an LLM to quickly grow malware into a multi-function framework, and the autopilot enables attacks without an operator present, including future actions against industrial systems.",
    "source_note": "Unit 42 (Palo Alto Networks) research published 2 December 2026. The SCADA module's functionality is unverified because no sample was found; specific victims were not identified."
  }
});
