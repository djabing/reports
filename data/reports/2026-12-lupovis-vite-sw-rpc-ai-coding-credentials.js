RDB.add({
  "id": "2026-12-lupovis-vite-sw-rpc-ai-coding-credentials",
  "vendor": "lupovis",
  "title": "Vite /_sw_rpc backdoor targets Claude Code, Codex and Antigravity credentials",
  "title_ru": "Бэкдор /_sw_rpc через уязвимость Vite: атакующие крадут учётные данные ИИ-ассистентов для программирования",
  "url": "https://www.lupovis.io/blog/vite-sw-rpc-backdoor-claude-codex-antigravity",
  "pdf_url": "",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-15",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "эксплуатация уязвимостей",
    "ИИ-ассистенты для разработки",
    "кража учётных данных",
    "среды разработки",
    "KEV"
  ],
  "sectors": [
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "/_sw_rpc",
    "LILITH_VITE_V3"
  ],
  "cves": [
    "CVE-2026-140097"
  ],
  "ttps": [
    "T1190",
    "T1505.003",
    "T1552.001",
    "T1555.001",
    "T1611",
    "T1098.004"
  ],
  "tldr": "Lupovis зафиксировала эксплуатацию критической уязвимости Vite CVE-2026-140097 (CVSS 9.1) на открытых в сеть dev-серверах: имплант /_sw_rpc в первую очередь крадёт логины Claude Code, OpenAI Codex, Antigravity и Gemini CLI, повышает привилегии через Docker-сокет и оставляет SSH-ключ. Имплант найден на 48 адресах в 39 сетях 20 стран.",
  "summary": "Уязвимость затрагивает dev-серверы Vite, доступные по сети (опция --host или server.host). Нагрузка перехватывает методы http/https.Server.prototype.emit в Node.js и исполняет JavaScript из любого POST-запроса к пути, оканчивающемуся на /_sw_rpc, — отдельного C2 нет, результаты возвращаются в ответах на запросы атакующего. Первыми похищаются учётные данные ИИ-инструментов: ~/.claude/.credentials.json, ~/.claude.json и запись «Claude Code-credentials» в связке ключей macOS, токены Codex, OAuth-токены Antigravity и Gemini CLI. Для получения root используется беспарольный sudo, а при его отсутствии — Docker-сокет: запускается привилегированный контейнер, монтируется /etc и правится sudoers. Затем подкладывается SSH-ключ и забирается приватный ключ жертвы. Lupovis наблюдала три версии импланта за семь часов 12 декабря и пять способов доставки (import.meta.glob, виртуальный модуль __vite-optional-peer-dep, чтение файлов вроде /proc/self/environ без исполнения кода, двухступенчатый загрузчик с Base64). Отдельное семейство LILITH_VITE_V3 атаковало сенсоры Lupovis с 15 ноября — на две недели раньше кампании, о которой ранее сообщала VulnCheck. CISA внесла уязвимость в каталог KEV со сроком исправления 14 декабря.",
  "key_findings": [
    "Имплант /_sw_rpc прячет эндпоинт внутри dev-сервера разработчика и работает без C2 — результаты возвращаются в ответах на запросы атакующего.",
    "Первая цель — учётные данные ИИ-ассистентов: Claude Code (включая связку ключей macOS), OpenAI Codex, Antigravity и Gemini CLI.",
    "Повышение привилегий через беспарольный sudo или Docker-сокет, закрепление через SSH-ключ.",
    "Три версии импланта за семь часов 12 декабря и пять методов доставки; родственное семейство LILITH_VITE_V3 активно с 15 ноября.",
    "Имплант обнаружен на 48 адресах в 39 сетях 20 стран; CISA добавила CVE-2026-140097 в KEV."
  ],
  "stats": [
    {
      "value": "9.1",
      "label": "CVSS у CVE-2026-140097"
    },
    {
      "value": "48 / 39 / 20",
      "label": "адресов, сетей и стран с имплантом /_sw_rpc"
    },
    {
      "value": "3",
      "label": "версии импланта за 7 часов 12 декабря 2026"
    },
    {
      "value": "5",
      "label": "методов доставки нагрузки"
    }
  ],
  "recommendations": [
    "Не выставлять dev-серверы Vite в сеть (--host/server.host) и срочно обновить Vite.",
    "При признаках компрометации остановить сервер, удалить ключ атакующего из authorized_keys и заменить ключи.",
    "Отозвать сессии ИИ-инструментов и сменить все секреты, доступные через переменные окружения и конфигурационные файлы.",
    "Ограничить доступ пользователей разработки к Docker-сокету и беспарольному sudo."
  ],
  "why_it_matters": "Учётные данные ИИ-ассистентов для программирования стали отдельной целью: это перепродаваемые подписки и API-квоты, а также доступ к корпоративным репозиториям и облакам.",
  "source_note": "Сайт Lupovis (lupovis.io) недоступен из среды; выжимка по публикации The Hacker News от 14.12.2026 с цитатами отчёта Lupovis и заявлением CEO компании. Дата публикации указана по дате материала СМИ.",
  "en": {
    "tldr": "Lupovis observed exploitation of the critical Vite flaw CVE-2026-140097 (CVSS 9.1) on network-exposed dev servers: the /_sw_rpc implant first steals Claude Code, OpenAI Codex, Antigravity and Gemini CLI logins, escalates via the Docker socket and plants an SSH key. The implant was found on 48 addresses in 39 networks across 20 countries.",
    "summary": "The flaw affects Vite dev servers reachable over the network (the --host or server.host option). The payload patches Node.js http/https.Server.prototype.emit and runs JavaScript from any POST request to a path ending in /_sw_rpc; there is no separate C2, results come back in responses to the attacker's requests. AI tool credentials are stolen first: ~/.claude/.credentials.json, ~/.claude.json and the 'Claude Code-credentials' macOS Keychain item, Codex tokens, and Antigravity and Gemini CLI OAuth tokens. Root is obtained via passwordless sudo or, failing that, the Docker socket: a privileged container mounts /etc and edits sudoers. The implant then plants an SSH key and takes the victim's private key. Lupovis saw three implant versions within seven hours on 12 December and five delivery methods (import.meta.glob, the __vite-optional-peer-dep virtual module, reading files such as /proc/self/environ without code execution, and a two-stage Base64 loader). A separate family, LILITH_VITE_V3, hit Lupovis sensors from 15 November, two weeks before the campaign VulnCheck reported earlier. CISA added the flaw to KEV with a 14 December deadline.",
    "key_findings": [
      "The /_sw_rpc implant hides an endpoint inside the developer's dev server and works without C2, returning results in responses to the attacker's requests.",
      "Its first target is AI coding assistant credentials: Claude Code (including macOS Keychain), OpenAI Codex, Antigravity and Gemini CLI.",
      "Privilege escalation via passwordless sudo or the Docker socket, persistence via an SSH key.",
      "Three implant versions within seven hours on 12 December and five delivery methods; the related LILITH_VITE_V3 family active since 15 November.",
      "The implant was found on 48 addresses in 39 networks across 20 countries; CISA added CVE-2026-140097 to KEV."
    ],
    "stats": [
      {
        "value": "9.1",
        "label": "CVSS of CVE-2026-140097"
      },
      {
        "value": "48 / 39 / 20",
        "label": "addresses, networks and countries with the /_sw_rpc implant"
      },
      {
        "value": "3",
        "label": "implant versions within 7 hours on 12 Dec 2026"
      },
      {
        "value": "5",
        "label": "payload delivery methods"
      }
    ],
    "recommendations": [
      "Do not expose Vite dev servers to the network (--host/server.host) and update Vite urgently.",
      "If compromised, stop the server, remove the attacker's key from authorized_keys and replace keys.",
      "Revoke AI tool sessions and rotate every secret reachable via environment variables or configuration files.",
      "Restrict developer users' access to the Docker socket and passwordless sudo."
    ],
    "why_it_matters": "AI coding assistant credentials have become a target in their own right: they are resellable subscriptions and API quota and often grant access to company repositories and clouds.",
    "source_note": "Lupovis's site (lupovis.io) is not reachable from the environment; summary based on The Hacker News report of 14 Dec 2026 quoting Lupovis's research and its CEO. The publication date follows the media report."
  }
});
