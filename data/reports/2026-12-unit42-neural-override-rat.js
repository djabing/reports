RDB.add({
  "id": "2026-12-unit42-neural-override-rat",
  "vendor": "unit42",
  "title": "Neural Override: The Evolution of a Python RAT That Uses AI to Plan Its Own Attacks and Target SCADA Systems",
  "title_ru": "Unit 42: Neural Override — Python-RAT с кодом ИИ-автопилота и неподтверждённым SCADA-модулем",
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
  "tldr": "Unit 42 разобрала код Neural Override — Python-RAT для Windows с Telegram-управлением и циклом ИИ-планирования раз в 300 секунд. В версии v9 заявлена 61 возможность, но многие функции — заглушки или обращения к LLM; работоспособность отдельного SCADA-модуля не подтверждена.",
  "summary": "Функция autopilot_loop() раз в 300 секунд собирает сведения о хосте и на украинском языке просит модель бесплатного уровня OpenRouter предложить «оптимальный план действий для максимального ущерба»; план исполняется тем же диспетчером, что и ручные команды. Есть локальный запасной вариант на DialoGPT-medium и функция evolve_bot(), которая просит LLM «улучшить» собственный код и перезаписывает себя. Рабочие функции — шифрование файлов (RSA-2048 + AES-256), четыре способа закрепления под именем SystemHelper, кража базы паролей Chrome, отключение Defender, DDoS, майнинг XMRig и сканирование SMB. Около 27 из 61 функции — заглушки, ещё 13 отдают генерацию кода LLM во время работы. Модуль scada_commander.py вызывается, но в дикой природе не найден. Прирост с 19 до 61 возможности менее чем за сутки авторы трактуют как возможный признак ИИ-генерации кода, а не прямое доказательство. Числа возможностей не означают столько же полностью реализованных функций.",
  "key_findings": [
    "В коде автопилота LLM получает состояние системы через OpenRouter и возвращает JSON-план для диспетчера команд. Наличие кода не устанавливает масштаб его применения в реальных атаках.",
    "В исследованной линии сборок число заявленных возможностей выросло с 8 до 61; отдельный PE-файл содержит 92 командных токена. Числа не отражают количество полностью рабочих функций.",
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
  "why_it_matters": "Полезен для построения поведенческих детекций связки Python, Telegram и LLM API. При оценке риска важно различать рабочий вредоносный код, делегирование модели и громкие названия нереализованных функций.",
  "source_note": "Проверена открытая публикация Unit 42 от 02.12.2026: анализ исходного кода и сборок ВПО. Конкретные жертвы и распространённость не установлены; перечень команд не равен проверенным возможностям. Около 27 функций v9 — заглушки, ещё 13 делегируют работу LLM. Модуль scada_commander.py не найден: подтверждены вызовы модуля, а не воздействие на реальные SCADA/ПЛК. ИИ-генерация кода — оценка авторов по косвенным признакам. В тексте говорится о пяти сборках, таблица дополнительно содержит строку регрессии к v3 от 08.08; это расхождение не используется как количественный вывод. Отдельный PDF не указан.",
  "en": {
    "tldr": "Unit 42 analyzed Neural Override code, a Windows Python RAT with Telegram control and a 300-second AI planning loop. Version v9 exposes 61 capabilities, but many are stubs or LLM delegations; a separate SCADA module has not been verified.",
    "summary": "The autopilot_loop() function collects host information every 300 seconds and, in Ukrainian, asks a free-tier OpenRouter model to propose an 'optimal action plan for maximum damage/control'; the plan runs through the same dispatcher as manual commands. There is a local fallback on DialoGPT-medium and an evolve_bot() function that asks the LLM to 'improve' its own code and overwrites itself. Working features include file encryption (RSA-2048 + AES-256), four persistence methods named SystemHelper, theft of the Chrome password database, disabling Defender, DDoS, XMRig mining and SMB scanning. About 27 of 61 functions are stubs and another 13 hand code generation to the LLM at runtime. The scada_commander.py module is invoked but has not been found in the wild. The authors interpret growth from 19 to 61 capabilities in under a day as possible evidence of AI-assisted code generation, not direct proof. Capability counts do not mean equally many fully implemented functions.",
    "key_findings": [
      "In the autopilot code, an LLM receives system state through OpenRouter and returns a JSON plan to the command dispatcher. Code presence does not establish real-world deployment scale.",
      "Across the analyzed build line, advertised capabilities grew from 8 to 61; a separate PE file has 92 command tokens. These counts do not represent fully working features.",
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
    "why_it_matters": "Supports behavioural detections combining Python, Telegram and LLM API activity. Risk assessment should distinguish functional malicious code, model delegation and impressive names for unimplemented features.",
    "source_note": "Open Unit 42 publication dated 2 December 2026 reviewed: analysis of malware source code and builds. Specific victims and prevalence are not established; command lists do not equal verified capabilities. About 27 v9 functions are stubs and another 13 delegate to an LLM. scada_commander.py has not been found: invocations, not effects on real SCADA/PLCs, are confirmed. AI-assisted code generation is an inference from indirect signs. The prose mentions five builds while the table also lists a regression to v3 on 8 August; this discrepancy is not used as a quantitative finding. No standalone PDF is listed."
  }
});
