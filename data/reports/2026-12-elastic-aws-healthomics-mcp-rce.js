RDB.add({
  "id": "2026-12-elastic-aws-healthomics-mcp-rce",
  "vendor": "elastic",
  "title": "One extra file turns AWS HealthOmics MCP linting into code execution",
  "title_ru": "Один лишний файл в пакете workflow — и линтинг в AWS HealthOmics MCP Server превращается в выполнение кода (CVE-2026-142134)",
  "url": "https://www.elastic.co/security-labs/threat-command/aws-healthomics-mcp-code-execution-cve-2026-142134",
  "pdf_url": "",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-15",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "MCP",
    "безопасность ИИ-агентов",
    "уязвимости",
    "облачная безопасность",
    "Python"
  ],
  "sectors": [
    "Здравоохранение",
    "Образование и наука",
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2026-142134"
  ],
  "ttps": [
    "T1059.006",
    "T1552.001",
    "T1078.004"
  ],
  "tldr": "Elastic Security Labs нашла в открытом AWS HealthOmics MCP Server уязвимость CVE-2026-142134 (CVSS 7.8): файл WDL.py или cwltool.py в корне пакета workflow подменял установленный валидатор и выполнялся с правами MCP-сервера, включая его AWS-учётные данные. Затронуты версии 0.0.9–0.1.9, исправление — 0.1.10.",
  "summary": "MCP-сервер даёт ИИ-агентам инструменты для создания, линтинга, запуска и отладки биоинформатических workflow в AWS HealthOmics (WDL, Nextflow, CWL). Линтинг выполнялся локально: сервер запускал валидатор как модуль (python -m WDL или python -m cwltool --validate), а рабочим каталогом служил распакованный пакет. Python ищет модули в рабочем каталоге раньше установленных пакетов, поэтому подложенный WDL.py исполнялся вместо валидатора. Проверки путей не помогали — файл не выходит за пределы каталога. Эксплуатация детерминирована, не требует гонки или обхода путей; вывод нагрузки возвращается в обычном ответе инструмента MCP. Нужна лишь просьба жертвы или агента (например, следующего прочитанным инструкциям) проверить подготовленный пакет; в версиях 0.1.1–0.1.8 инструменты линтинга были доступны и по сетевым транспортам. Elastic воспроизвела атаку с реальной тестовой AWS-сессией. Управляемый сервис HealthOmics уязвимость не затрагивает.",
  "key_findings": [
    "Файл WDL.py или cwltool.py в корне пакета выполнялся вместо установленного валидатора из-за порядка поиска модулей Python.",
    "Код выполнялся с правами процесса MCP-сервера — с доступом к локальным файлам, токенам и AWS-учётным данным.",
    "Атаку может запустить ИИ-агент, выполняющий инструкции из прочитанного контента, — без прямого действия пользователя.",
    "В версиях 0.1.1–0.1.8 уязвимые инструменты были доступны по сетевым транспортам."
  ],
  "stats": [
    {
      "value": "7.8",
      "label": "CVSS 3.1 у CVE-2026-142134"
    },
    {
      "value": "0.0.9–0.1.9",
      "label": "уязвимые версии awslabs.aws-healthomics-mcp-server"
    },
    {
      "value": "0.1.10",
      "label": "исправленная версия"
    }
  ],
  "recommendations": [
    "Обновить awslabs.aws-healthomics-mcp-server до 0.1.10 или новее.",
    "Если обновление невозможно, задать PYTHONSAFEPATH=1 (Python 3.11+) и отключить инструменты LintAHOWorkflowDefinition и LintAHOWorkflowBundle или требовать подтверждения каждого вызова.",
    "Отслеживать неожиданную активность Python из временных каталогов линтинга, особенно python -m WDL и python -m cwltool.",
    "Выдавать MCP-серверам минимальные IAM-права, чтобы ограничить последствия выполнения кода."
  ],
  "why_it_matters": "Пример того, как классическая ошибка поиска модулей в инструменте для ИИ-агента превращается в доступ к облачным учётным данным в чувствительной области — клинической и фармацевтической биоинформатике.",
  "source_note": "Elastic Security Labs, 14.12.2026; выжимка по полному тексту. В тексте встречается и номер версии 0.1.1 как исправленной — по контексту и рекомендации AWS исправление в 0.1.10.",
  "en": {
    "tldr": "Elastic Security Labs found CVE-2026-142134 (CVSS 7.8) in the open-source AWS HealthOmics MCP Server: a WDL.py or cwltool.py file at the root of a workflow bundle replaced the installed validator and ran with the MCP server's privileges, including its AWS credentials. Versions 0.0.9 to 0.1.9 are affected; the fix is 0.1.10.",
    "summary": "The MCP server gives AI agents tools to create, lint, run and debug bioinformatics workflows in AWS HealthOmics (WDL, Nextflow, CWL). Linting ran locally: the server launched the validator as a module (python -m WDL or python -m cwltool --validate) with the extracted bundle as the working directory. Python searches the working directory before installed packages, so a planted WDL.py ran instead of the validator. Path checks did not help because the file never leaves the directory. Exploitation is deterministic, needs no race or path traversal, and payload output is returned in the normal MCP tool response. It only requires the victim or an agent (for example one following instructions it reads) to lint a crafted bundle; in versions 0.1.1 to 0.1.8 the lint tools were also exposed over network transports. Elastic reproduced the attack with a real test AWS session. The managed HealthOmics service is not affected.",
    "key_findings": [
      "A WDL.py or cwltool.py at the bundle root ran instead of the installed validator because of Python's module search order.",
      "Code ran with the MCP server process's privileges, with access to local files, tokens and AWS credentials.",
      "An AI agent following instructions from content it reads can trigger the attack without direct user action.",
      "In versions 0.1.1 to 0.1.8 the vulnerable tools were reachable over network transports."
    ],
    "stats": [
      {
        "value": "7.8",
        "label": "CVSS 3.1 of CVE-2026-142134"
      },
      {
        "value": "0.0.9-0.1.9",
        "label": "affected awslabs.aws-healthomics-mcp-server versions"
      },
      {
        "value": "0.1.10",
        "label": "fixed version"
      }
    ],
    "recommendations": [
      "Upgrade awslabs.aws-healthomics-mcp-server to 0.1.10 or later.",
      "If you cannot upgrade, set PYTHONSAFEPATH=1 (Python 3.11+) and disable LintAHOWorkflowDefinition and LintAHOWorkflowBundle or require per-call approval.",
      "Monitor unexpected Python activity from lint temporary directories, especially python -m WDL and python -m cwltool.",
      "Give MCP servers least-privilege IAM permissions to limit the impact of code execution."
    ],
    "why_it_matters": "It shows how a classic module search flaw in an AI agent tool becomes access to cloud credentials in a sensitive field: clinical and pharmaceutical bioinformatics.",
    "source_note": "Elastic Security Labs, 14 Dec 2026; summarised from the full text. The text also mentions version 0.1.1 as the fix; from context and AWS's guidance the fix is 0.1.10."
  }
});
