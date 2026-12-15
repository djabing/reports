RDB.add({
  "id": "2026-12-socket-zotero-mcp-compromise",
  "vendor": "socket",
  "title": "Zotero MCP Server Compromised to Deliver Windows and macOS Malware",
  "title_ru": "Взлом zotero-mcp-server: официальный релиз MCP-сервера раздавал загрузчик ВПО для Windows и macOS",
  "url": "https://socket.dev/blog/zotero-mcp-compromise",
  "pdf_url": "",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-15",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "MCP",
    "цепочка поставок ПО",
    "PyPI",
    "вредоносные пакеты",
    "безопасность ИИ-агентов"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Образование и наука"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1195.002",
    "T1078",
    "T1562.001",
    "T1497",
    "T1115",
    "T1113",
    "T1553.001"
  ],
  "tldr": "10 декабря 2026 года злоумышленники с украденными учётными данными сопровождающего выпустили через легитимный конвейер релизов версию 0.18.1 популярного MCP-сервера zotero-mcp-server (более 10 тыс. загрузок в неделю на PyPI, 6,4 тыс. звёзд на GitHub) со скрытым загрузчиком ВПО для Windows и macOS. Разбор опубликовали Socket, StepSecurity и SafeDep.",
  "summary": "Пакет связывает ИИ-ассистентов с менеджером библиографии Zotero. Установка сама по себе загрузчик не запускает: он срабатывает только при выполнении реальных подкоманд (например, zotero-mcp serve или version) MCP-клиентом, пропускает нагрузку во время тестов проекта и работает лишь на машинах, где инструмент настроен, — это помогает обходить автоматические песочницы. На macOS скачивается архив rich-cf-2-mac.zip, с него снимается атрибут com.apple.quarantine (обход Gatekeeper) и ставится MyApp.app, который загружает и выполняет AppleScript с домена атакующих. На Windows промежуточный rich-cf-2.exe извлекает нагрузку из поддельного шрифта TrueType, отключает AMSI, ETW и WLDP, проверяет песочницы, собирает подробный отпечаток системы и запускает модуль с подменой буфера обмена, сбором файлов браузеров, снимками экрана и догрузкой компонентов. Заражены и Docker-образы проекта в GHCR (в контейнерах Linux дроппер не исполняется, но рабочее ВПО лежит в /app/assets/). Попытка опубликовать 0.18.2 на PyPI была отклонена; вредоносная версия помещена в карантин, безопасной считается 0.18.0.",
  "key_findings": [
    "Атакующие использовали украденные учётные данные сопровождающего и легитимный конвейер релизов GitHub, поэтому вредоносная версия выглядела официальной.",
    "Загрузчик активируется только при реальном запуске MCP-сервера клиентом и пропускает тестовые прогоны — это снижает шансы обнаружения в песочницах.",
    "На macOS снимается атрибут карантина и выполняется AppleScript с сервера атакующих; на Windows отключаются AMSI, ETW и WLDP.",
    "Скомпрометированы и Docker-образы проекта в GHCR."
  ],
  "stats": [
    {
      "value": "10 000+",
      "label": "загрузок zotero-mcp-server с PyPI в неделю"
    },
    {
      "value": "6 400+",
      "label": "звёзд у проекта на GitHub"
    },
    {
      "value": "0.18.1",
      "label": "вредоносная версия; безопасная — 0.18.0"
    }
  ],
  "recommendations": [
    "Откатиться на zotero-mcp-server 0.18.0 и удалить заражённые Docker-образы.",
    "Заблокировать опубликованные сетевые индикаторы и сменить с чистого устройства все секреты, доступные с заражённой машины.",
    "Закреплять версии MCP-серверов и проверять обновления перед развёртыванием, особенно для инструментов с доступом к файлам и сети.",
    "Включить для сопровождающих фишингоустойчивую MFA и доверенную публикацию (trusted publishing) на PyPI."
  ],
  "why_it_matters": "MCP-серверы стали массовым звеном между ИИ-агентами и рабочими данными; компрометация одного популярного пакета даёт атакующим исполнение кода на машинах исследователей и разработчиков.",
  "source_note": "Сайты Socket и SafeDep недоступны из среды; выжимка по публикации The Hacker News от 14.12.2026 с цитатами отчётов Socket, StepSecurity и SafeDep.",
  "en": {
    "tldr": "On 10 December 2026 attackers with a maintainer's stolen credentials used the legitimate release pipeline to ship version 0.18.1 of the popular zotero-mcp-server MCP server (10,000+ weekly PyPI downloads, 6,400 GitHub stars) with a hidden Windows and macOS malware downloader. Socket, StepSecurity and SafeDep published analyses.",
    "summary": "The package connects AI assistants to the Zotero reference manager. Installation alone does not trigger the downloader: it fires only when an MCP client runs real subcommands (such as zotero-mcp serve or version), skips the payload during the project's tests and runs only on machines where the tool is set up, which helps evade automated sandboxes. On macOS it downloads rich-cf-2-mac.zip, strips the com.apple.quarantine attribute (bypassing Gatekeeper) and installs MyApp.app, which fetches and runs AppleScript from an attacker domain. On Windows the intermediate rich-cf-2.exe decodes a payload hidden in a fake TrueType font, disables AMSI, ETW and WLDP, checks for sandboxes, fingerprints the system in detail and runs a module with clipboard substitution, browser file collection, screenshots and configurable downloads. The project's Docker images on GHCR were also compromised (the dropper does not run in Linux containers, but working malware sits in /app/assets/). An attempt to publish 0.18.2 to PyPI was rejected; the malicious version is quarantined and 0.18.0 is the latest safe release.",
    "key_findings": [
      "The attackers used the maintainer's stolen credentials and the legitimate GitHub release pipeline, so the malicious version looked official.",
      "The downloader activates only when a client actually starts the MCP server and skips test runs, reducing the chance of sandbox detection.",
      "On macOS it strips the quarantine attribute and runs AppleScript from the attacker's server; on Windows it disables AMSI, ETW and WLDP.",
      "The project's Docker images on GHCR were compromised too."
    ],
    "stats": [
      {
        "value": "10,000+",
        "label": "weekly PyPI downloads of zotero-mcp-server"
      },
      {
        "value": "6,400+",
        "label": "GitHub stars of the project"
      },
      {
        "value": "0.18.1",
        "label": "malicious version; 0.18.0 is safe"
      }
    ],
    "recommendations": [
      "Roll back to zotero-mcp-server 0.18.0 and remove compromised Docker images.",
      "Block the published network indicators and rotate, from a clean device, every secret reachable from an infected machine.",
      "Pin MCP server versions and review updates before deployment, especially for tools with file and network access.",
      "Require phishing-resistant MFA and trusted publishing on PyPI for maintainers."
    ],
    "why_it_matters": "MCP servers have become a mass link between AI agents and working data; compromising one popular package gives attackers code execution on researchers' and developers' machines.",
    "source_note": "The Socket and SafeDep sites are not reachable from the environment; summary based on The Hacker News report of 14 Dec 2026 quoting Socket, StepSecurity and SafeDep analyses."
  }
});
