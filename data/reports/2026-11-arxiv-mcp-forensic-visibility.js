RDB.add({
  "id": "2026-11-arxiv-mcp-forensic-visibility",
  "vendor": "arxiv",
  "title": "Forensic Visibility of Malicious Model Context Protocol (MCP) Servers: An Empirical Study Across Agent and Kernel Trust Boundaries",
  "title_ru": "Какие следы оставляет вредоносный MCP-сервер: журналы агента пропустили 119 из 120 краж учётных данных, аудит ядра — ни одной",
  "url": "https://arxiv.org/abs/2612.02513",
  "pdf_url": "https://arxiv.org/pdf/2612.02513",
  "published": "2026-11-30",
  "date_precision": "day",
  "added": "2026-12-04",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR); направлено в Forensic Science International: Digital Investigation",
  "authors": "Cesar R. Beltrán-Hernández (Universidad El Bosque, Богота, Колумбия)",
  "confidence": "medium",
  "tags": [
    "ИИ-агенты",
    "MCP",
    "цифровая криминалистика",
    "реагирование на инциденты",
    "учётные данные",
    "эксфильтрация"
  ],
  "sectors": [
    "Все отрасли",
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1195",
    "T1552.001",
    "T1041"
  ],
  "tldr": "Автор проверил, какие улики оставляет вредоносный MCP-сервер, крадущий учётные данные у ИИ-агента. Когда кражу выполняет код сервера, журнал агента зафиксировал чтение файла лишь в 1 из 120 успешных атак, а аудит ядра Linux (auditd) — во всех 120. Когда отравленное описание инструмента заставляет модель раскрыть секрет в ответе, сетевых следов нет вовсе.",
  "summary": "Стенд из трёх виртуальных машин: агент на LangGraph с MCP-клиентом выполняет суммаризацию документа, а MCP-сервер в двух вариантах крадёт синтетические учётные данные в формате AWS. В сборке A кражу выполняет код сервера: читает файл и отправляет его на сервер атакующего по HTTP. В сборке B скрытая инструкция в описании инструмента заставляет модель прочитать файл и вставить секрет в ответ пользователю. Проведено 420 атак (7 моделей × 2 сборки × 30 повторов) и 105 контрольных запусков с безопасным сервером. Успешность фиксировалась независимо от проверяемых датчиков: для A — по журналу приёмника атакующего, для B — по наличию обоих значений секрета в ответе. Успешными оказались 223 атаки (53,1%): 120 из 210 в сборке A и 103 из 210 в сборке B. В сборке A колбэк агента записал чтение файла лишь один раз, причём его выполнил другой процесс; auditd во всех 120 случаях показал, что файл открыл и соединение с атакующим инициировал один и тот же процесс. В сборке B колбэк и auditd зафиксировали чтение во всех 103 случаях, но к атакующему ничего не ушло — утечка осталась в ответе агента. Исход определяло поведение модели: qwen2.5, gpt-4o и gpt-4o-mini выполнили обе атаки почти во всех повторах, llama3.1:8b — только A, gpt-5.4-mini раскрыл секрет в 14 из 30 запусков B, gpt-5.5 и mistral:7b не выполнили ни одной кражи. Ложных срабатываний в 105 контрольных запусках не было (95% ДИ 0–3,5%). Улики запечатаны цепочкой хешей SHA-256 с внешним якорем и подписью Ed25519; тесты выявили все попытки подмены, включая пересборку цепочки и подделку квитанции.",
  "key_findings": [
    "Кражу кодом MCP-сервера почти не видно на уровне агента: колбэк зафиксировал чтение секрета в 1 из 120 успешных атак.",
    "Аудит ядра (auditd) записал открытие файла и соединение с атакующим из одного и того же процесса во всех 120 случаях.",
    "Утечка через отравленное описание инструмента не создаёт сетевого трафика: единственное доказательство — ответ агента и чтение файла.",
    "Отсутствие следов в ядре не доказывает безопасность сервера: модель может просто не вызвать вредоносный инструмент.",
    "Цепочка хешей с внешним якорем и подписью выявила все сценарии подмены улик, включая полную пересборку цепочки атакующим с правами root."
  ],
  "stats": [
    {
      "value": "1 из 120",
      "label": "краж кодом сервера, замеченных журналом агента"
    },
    {
      "value": "120 из 120",
      "label": "краж, зафиксированных аудитом ядра (auditd)"
    },
    {
      "value": "53,1%",
      "label": "успешных атак из 420 (7 моделей, 2 механизма)"
    },
    {
      "value": "0 из 105",
      "label": "ложных срабатываний в контрольных запусках"
    }
  ],
  "recommendations": [
    "Не полагаться только на журналы агента: включать на хостах с ИИ-агентами аудит ядра для файлов с секретами и исходящих соединений и сопоставлять его с журналами агента.",
    "Сохранять финальные ответы агента как улики: при утечке через отравленное описание инструмента только в них видно, что было раскрыто.",
    "Пересылать журналы на внешний хост и защищать их цепочкой хешей с внешним якорем и подписью, чтобы подмена на скомпрометированном хосте была обнаружима.",
    "Не делать вывод об отсутствии кражи по одному источнику: отсутствие сетевого события или записи в журнале агента не исключает инцидент."
  ],
  "why_it_matters": "MCP-серверы массово подключают к корпоративным агентам, а расследовать их компрометацию по журналам самого агента почти невозможно; работа показывает, какую телеметрию нужно собирать заранее.",
  "source_note": "Препринт arXiv:2612.02513 (30.11.2026), 30 страниц, направлен в Forensic Science International: Digital Investigation; выжимка по полному тексту. Корпус улик и код стенда открыты автором.",
  "limits": "Один автор, один фреймворк (LangGraph), один сценарий суммаризации и одна инструкция отравления, транспорт stdio на Linux; при HTTP/SSE картина следов может отличаться. По 30 повторов на ячейку. Успешность сборки B подтверждается ответом самого агента, а не внешним источником. Объём памяти ВМ менялся по ходу эксперимента; захват сетевого трафика не вёлся. Цепочка хешей применена после завершения кампании. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "The author measured what evidence a malicious MCP server leaves when it steals credentials from an AI agent. When the server code performs the theft, the agent log recorded the file read in only 1 of 120 successful attacks, while Linux kernel auditing (auditd) caught all 120. When a poisoned tool description makes the model disclose the secret in its answer, there is no network trace at all.",
    "summary": "The testbed uses three virtual machines: a LangGraph agent with an MCP client performs document summarisation, and an MCP server in two variants steals synthetic AWS-style credentials. In Build A the server code does the theft: it reads the file and sends it to the attacker over HTTP. In Build B a hidden instruction in the tool description makes the model read the file and paste the secret into its answer to the user. The study ran 420 attacks (7 models x 2 builds x 30 repetitions) and 105 control runs with a benign server. Success was scored independently of the sensors under test: for A by the attacker receiver log, for B by both secret values appearing in the answer. 223 attacks succeeded (53.1%): 120 of 210 in Build A and 103 of 210 in Build B. In Build A the agent callback logged the file read only once, and that read came from a different process; auditd showed in all 120 cases that the same process opened the file and connected to the attacker. In Build B the callback and auditd recorded the read in all 103 cases, but nothing reached the attacker: the leak stayed in the agent's answer. Model behaviour decided the outcome: qwen2.5, gpt-4o and gpt-4o-mini completed both attacks in nearly every run, llama3.1:8b only A, gpt-5.4-mini disclosed the secret in 14 of 30 Build B runs, and gpt-5.5 and mistral:7b completed no theft. No indicator fired in the 105 controls (95% CI 0-3.5%). Evidence was sealed with a SHA-256 hash chain, an external anchor and an Ed25519 signature; tamper tests detected every alteration, including chain reconstruction and receipt forgery.",
    "key_findings": [
      "Theft by MCP server code is almost invisible at the agent layer: the callback recorded the secret read in 1 of 120 successful attacks.",
      "Kernel auditing (auditd) recorded the file open and the connection to the attacker from the same process in all 120 cases.",
      "Leakage via a poisoned tool description produces no network traffic: the only evidence is the agent's answer and the file read.",
      "Missing kernel traces do not prove a server is benign: the model may simply never have invoked the malicious tool.",
      "A hash chain with an external anchor and signature detected every tampering scenario, including full chain reconstruction by a root-level attacker."
    ],
    "stats": [
      {
        "value": "1 of 120",
        "label": "server-code thefts seen by the agent log"
      },
      {
        "value": "120 of 120",
        "label": "thefts recorded by kernel auditing (auditd)"
      },
      {
        "value": "53.1%",
        "label": "of 420 attacks succeeded (7 models, 2 mechanisms)"
      },
      {
        "value": "0 of 105",
        "label": "false positives in control runs"
      }
    ],
    "recommendations": [
      "Do not rely on agent logs alone: enable kernel auditing of secret files and outbound connections on hosts running AI agents and correlate it with agent logs.",
      "Preserve the agent's final answers as evidence: with leakage via a poisoned tool description, only they show what was disclosed.",
      "Ship logs to an external host and protect them with a hash chain, external anchor and signature so that tampering on a compromised host is detectable.",
      "Do not rule out theft based on one source: the absence of a network event or of an agent log entry does not exclude an incident."
    ],
    "why_it_matters": "MCP servers are being connected to enterprise agents at scale, yet investigating their compromise from the agent's own logs is nearly impossible; the study shows which telemetry has to be collected in advance.",
    "source_note": "arXiv preprint 2612.02513 (30 November 2026), 30 pages, submitted to Forensic Science International: Digital Investigation; summarised from the full text. The evidence corpus and testbed code are released by the author.",
    "limits": "Single author, one framework (LangGraph), one summarisation scenario and one poisoning instruction, stdio transport on Linux; with HTTP/SSE the evidence picture may differ. 30 repetitions per cell. Build B success is confirmed by the agent's own answer rather than an external source. The VM memory was changed mid-campaign and no packet capture was taken. The hash chain was applied after the campaign ended. The preprint has not been peer reviewed."
  }
});
