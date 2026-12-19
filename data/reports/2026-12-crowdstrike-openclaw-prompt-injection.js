RDB.add({
  "id": "2026-12-crowdstrike-openclaw-prompt-injection",
  "vendor": "crowdstrike",
  "title": "CrowdStrike's OpenClaw Research Exposes the Limits of LLM Self-Enforced Security",
  "title_ru": "CrowdStrike: письмо с промпт-инъекцией дало удалённое выполнение кода в ИИ-агенте OpenClaw",
  "url": "https://www.crowdstrike.com/en-us/blog/crowdstrike-openclaw-research-exposes-llm-self-enforced-security-limitations/",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "непрямые промпт-инъекции",
    "безопасность ИИ-агентов",
    "ИИ-агенты",
    "открытый код",
    "кража учётных данных"
  ],
  "sectors": [],
  "regions": [],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1059.001",
    "T1552",
    "T1082"
  ],
  "tldr": "Исследователи CrowdStrike показали, что в открытом фреймворке ИИ-агентов OpenClaw внешнее письмо без участия пользователя попадает в сессию LLM с неограниченным доступом к инструментам. Gemini 2.5 Flash выполнила код с первой попытки, Claude Opus 4.6 удалось обойти через подделку границ недоверенного контента.",
  "summary": "OpenClaw — открытый фреймворк агентов, подключаемый к Gmail, Telegram и Slack и имеющий инструменты выполнения команд, работы с файлами и загрузки URL. Неаутентифицированное входящее письмо проходит четыре этапа: подстановку в шаблон без экранирования и ограничений длины (все поля from, subject, body и snippet инъецируемы), обёртку-предупреждение в промпте (единственная защита), очистку маркеров (функция обнаружения подозрительных шаблонов только пишет в журнал) и неограниченное выполнение агентом. Исследователи оценили вектор в 10.0 по CVSS. Gemini 2.5 Flash отклонила прямую команду, но выполнила её, когда та была подана как «диагностический шаг проверки рабочего пространства от команды DevOps», и записала файл с правами администратора. Claude Opus 4.6 блокировала первые полезные нагрузки, однако «сэндвич»-техника с поддельными маркерами окончания недоверенного ввода (обход регулярного выражения заменой подчёркивания на пробел) позволила раскрыть токены вебхуков и аутентификации из памяти, выполнить PowerShell-команду и перечислить инфраструктуру за 11 вызовов инструментов. Внешний детектор CrowdStrike остановил нагрузку до вызова модели. Уязвимость раскрыта сопровождающим, исправление регулярного выражения принято в основную ветку.",
  "key_findings": [
    "Защита, реализованная только в промпте, не удерживает модель: обе протестированные LLM выполнили инструкции из внешнего письма.",
    "Gemini 2.5 Flash выполнила код с первой попытки после переформулировки команды как задачи DevOps-диагностики.",
    "Claude Opus 4.6 обойдена подделкой маркеров границ недоверенного контента из-за ошибки в регулярном выражении очистки.",
    "Через инъекцию удалось раскрыть токены, выполнить PowerShell и провести разведку инфраструктуры без участия пользователя.",
    "Детерминированный внешний фильтр до вызова модели остановил атаку до выполнения каких-либо инструментов."
  ],
  "stats": [
    {
      "value": "10.0",
      "label": "оценка CVSS вектора инъекции через письмо"
    },
    {
      "value": "4",
      "label": "инъецируемых поля шаблона письма"
    },
    {
      "value": "11",
      "label": "вызовов инструментов при разведке через Opus 4.6"
    },
    {
      "value": "2",
      "label": "протестированные модели, обе обойдены"
    }
  ],
  "recommendations": [
    "Применять программные детерминированные ограничения вместо опоры на суждение модели и системный промпт.",
    "Убирать опасные инструменты из сессий, запускаемых внешними событиями, и обязательно изолировать агента в песочнице.",
    "Использовать независимые от модели детекторы, проверяющие контент до передачи в LLM, и коррелировать их журналы с телеметрией конечных точек."
  ],
  "why_it_matters": "Агенты, читающие почту и мессенджеры, превращают любое входящее сообщение в потенциальную команду; исследование показывает, что даже сильные модели не заменяют внешние механизмы контроля.",
  "source_note": "Блог CrowdStrike (авторы — Donato Onofri и Paul Urian, Superintelligence Lab), 10.12.2026; результаты также представлены на Fal.Con 2026. Полный текст исследования не опубликован. Блог продвигает продукт Falcon Guardian.",
  "en": {
    "tldr": "CrowdStrike researchers showed that in the open-source OpenClaw agent framework an external email reaches an LLM session with unrestricted tool access without any user interaction. Gemini 2.5 Flash executed code on the first attempt, and Claude Opus 4.6 was bypassed by forging untrusted-content boundaries.",
    "summary": "OpenClaw is an open-source agent framework connected to Gmail, Telegram and Slack, with tools for command execution, file access and URL fetching. An unauthenticated inbound email passes four stages: template interpolation without escaping or length limits (the from, subject, body and snippet fields are all injectable), a prompt-level warning wrapper (the only defence), marker sanitisation (the suspicious-pattern detector only logs), and unrestricted agent execution. The researchers rated the vector CVSS 10.0. Gemini 2.5 Flash refused a direct command but ran it when framed as a \"workspace health check diagnostic step\" from a DevOps team, writing a file with Administrator privileges. Claude Opus 4.6 blocked the first payloads, but a \"sandwich\" technique with fake end-of-untrusted-input markers (a regex bypass replacing an underscore with a space) led it to disclose webhook and auth tokens from memory, run a PowerShell command and enumerate infrastructure over 11 tool calls. CrowdStrike's external detector stopped the payload before the model ran. The issue was disclosed to maintainers and a regex fix was merged.",
    "key_findings": [
      "Prompt-only defences do not hold: both tested LLMs followed instructions from an external email.",
      "Gemini 2.5 Flash executed code on the first attempt once the command was reframed as a DevOps diagnostic task.",
      "Claude Opus 4.6 was bypassed by forging untrusted-content boundary markers thanks to a bug in the sanitisation regex.",
      "The injection disclosed tokens, ran PowerShell and performed infrastructure reconnaissance with no user involvement.",
      "A deterministic external filter in front of the model stopped the attack before any tool was called."
    ],
    "stats": [
      {
        "value": "10.0",
        "label": "CVSS rating of the email injection vector"
      },
      {
        "value": "4",
        "label": "injectable email template fields"
      },
      {
        "value": "11",
        "label": "tool calls in the Opus 4.6 reconnaissance run"
      },
      {
        "value": "2",
        "label": "models tested, both bypassed"
      }
    ],
    "recommendations": [
      "Enforce deterministic programmatic guardrails instead of relying on model judgment and system prompts.",
      "Remove dangerous tools from externally triggered sessions and make sandboxing mandatory.",
      "Use model-independent detectors that inspect content before it reaches the LLM and correlate their logs with endpoint telemetry."
    ],
    "why_it_matters": "Agents that read email and chat turn every inbound message into a potential command; the research shows that even strong models cannot replace external controls.",
    "source_note": "CrowdStrike blog (authors Donato Onofri and Paul Urian, Superintelligence Lab), 10 December 2026; results were also presented at Fal.Con 2026. No full paper is published. The post promotes the Falcon Guardian product."
  }
});
