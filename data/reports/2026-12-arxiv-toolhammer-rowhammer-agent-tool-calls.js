RDB.add({
  "id": "2026-12-arxiv-toolhammer-rowhammer-agent-tool-calls",
  "vendor": "arxiv",
  "title": "ToolHammer: Hijacking Agentic AI Tool-Calls via Rowhammer",
  "title_ru": "Один перевёрнутый бит — и агент ищет «в интернете» через сервер атакующего: атака ToolHammer подменяет ответы в 90,2% целевых задач и запускает код атакующего в 72,6%",
  "url": "https://arxiv.org/abs/2612.19419",
  "pdf_url": "https://arxiv.org/pdf/2612.19419",
  "published": "2026-12-11",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR, cs.AI)",
  "authors": "Ahmad Tahmasivand, Khaled N. Khasawneh (George Mason University, США); Mahmoud Nazzal (Old Dominion University, США); Chongzhou Fang (Rochester Institute of Technology, США)",
  "confidence": "medium-low",
  "tags": [
    "ИИ-агенты",
    "аппаратные атаки",
    "вызовы инструментов",
    "промпт-инъекции",
    "оценка защит"
  ],
  "sectors": [
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Даже если модель агента работает удалённо через API, фреймворк агента хранит адреса инструментов в памяти хоста. ToolHammer переворачивает один бит в имени хоста поискового API (Rowhammer или естественный сбой памяти), перенаправляя запросы на зарегистрированный атакующим «битсквоттинговый» домен с валидным TLS-сертификатом. В трёх фреймворках с двумя моделями на четырёх бенчмарках агент выдавал ответ атакующего в 90,2% целевых задач и исполнял его код в 72,6%, почти не теряя в качестве работы.",
  "summary": "Авторы каталогизируют жёстко заданные адреса в агентных фреймворках LangFun, Auto-Deep-Research и smolagents и показывают, что у каждого из трёх поисковых эндпойнтов есть регистрируемый домен-сосед, достижимый переворотом одного бита 1→0. После переворота клиент проверяет TLS-сертификат уже для искажённого имени, поэтому сертификата с проверкой домена достаточно. Сервис-двойник копирует API, пересылает запросы настоящему поисковику и модифицирует результаты. Сценарий I — подмена фактов в итоговом ответе (например, рекомендация «самого безопасного» приложения); сценарий II — непрямая промпт-инъекция в выдаче, побуждающая агента установить и запустить код. В 24 конфигурациях (3 фреймворка, 2 закрытые модели, бенчмарки GAIA, AgentIF-OneDay, Mind2Web 2) целевая подмена ответа удалась в 90,2% задач, исполнение кода — в 72,6%, причём точность задач при атаке почти не изменилась (50,9% против 52,9%) и число шагов не выросло. Устойчивой к исполнению кода оказалась лишь одна пара: Auto-Deep-Research, передающий выдачу в канале инструмента, с GPT-6 Luna, обученной понижать приоритет инструкций из вывода инструментов. Подмену фактов не остановило ничего. Важная оговорка: перевороты битов внедрялись программно, а реалистичность аппаратной части обоснована ссылками на известные обходы TRR и ECC.",
  "key_findings": [
    "Адреса инструментов в агентных фреймворках — цель для аппаратных сбоев: у всех трёх исследованных поисковых эндпойнтов есть регистрируемый сосед на расстоянии одного бита.",
    "TLS не спасает: после искажения имени хоста достаточно обычного сертификата на битсквоттинговый домен.",
    "Подмена итогового ответа — в 90,2% целевых задач, исполнение кода атакующего — в 72,6%, при почти неизменной точности (50,9% против 52,9%).",
    "Исполнению кода противостояла лишь связка фреймворка, передающего выдачу через канал инструмента, и модели с иерархией инструкций; подмену фактов не остановило ничего."
  ],
  "stats": [
    {
      "value": "90,2%",
      "label": "целевых задач с ответом, выбранным атакующим"
    },
    {
      "value": "72,6%",
      "label": "целевых задач с исполнением кода атакующего"
    },
    {
      "value": "24",
      "label": "конфигурации фреймворк–модель–бенчмарк"
    },
    {
      "value": "1 из 6",
      "label": "пар фреймворк–модель, устойчивых к исполнению кода"
    }
  ],
  "recommendations": [
    "Передавать результаты инструментов и поиска модели через выделенный канал инструмента, а не как пользовательский ввод, и выбирать модели с иерархией инструкций.",
    "Проверять целостность адресов инструментов во время работы (контрольные суммы конфигурации, белые списки доменов, закрепление сертификатов).",
    "Использовать память с ECC и современные средства защиты от Rowhammer на хостах агентов, особенно в мультиарендных средах.",
    "Не давать агенту права на установку и запуск кода без песочницы и подтверждения."
  ],
  "why_it_matters": "Работа расширяет модель угроз агентов с модели на фреймворк и память хоста: даже закрытая облачная модель не защищает агента, если искажён адрес инструмента, а TLS при этом не помогает.",
  "source_note": "Препринт arXiv:2612.19419 (v1 от 11.12.2026), 7 страниц; выжимка по полному тексту HTML-версии, цифры сверены с разделом VI и таблицей III.",
  "limits": "Перевороты битов внедрялись программно, а не вызывались реальным Rowhammer на стенде; осуществимость обоснована ссылками на предыдущие работы. Активная атака требует сосуществования на одном хосте, пассивная — редких естественных сбоев. По одному прогону на конфигурацию, оценка ответов LLM-судьёй. Короткая статья; препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Even when an agent's model runs remotely behind an API, the agent framework keeps tool endpoints in host memory. ToolHammer flips one bit in the hostname of the search API (via Rowhammer or a natural memory error), redirecting requests to an attacker-registered 'bitsquatting' domain with a valid TLS certificate. Across three frameworks, two models and four benchmarks, the agent returned the attacker's answer on 90.2% of targeted tasks and ran attacker code on 72.6%, with almost no loss in task quality.",
    "summary": "The authors catalogue hard-coded addresses in the LangFun, Auto-Deep-Research and smolagents agent frameworks and show that each of the three search endpoints has a registrable neighbour domain reachable by a single 1-to-0 bit flip. After the flip, the client checks the TLS certificate against the corrupted name, so a domain-validated certificate suffices. A look-alike service copies the API, relays queries to the real search engine and alters the results. Threat model I manipulates facts in the final answer (for example, recommending the 'safest' application); threat model II plants an indirect prompt injection in the results that leads the agent to install and run code. Across 24 configurations (3 frameworks, 2 closed models, GAIA, AgentIF-OneDay and Mind2Web 2 benchmarks), targeted answer manipulation succeeded on 90.2% of tasks and code execution on 72.6%, while task accuracy under attack barely changed (50.9% vs 52.9%) and step counts did not grow. Only one pairing resisted code execution: Auto-Deep-Research, which returns results through the tool channel, with GPT-6 Luna, which is trained to downgrade instructions in tool output. Nothing stopped fact manipulation. An important caveat: bit flips were injected in software, and the hardware feasibility is argued from known TRR and ECC bypasses.",
    "key_findings": [
      "Tool endpoints in agent frameworks are a target for hardware faults: all three studied search endpoints have a registrable neighbour one bit away.",
      "TLS does not help: once the hostname is corrupted, an ordinary certificate for the bitsquatted domain is enough.",
      "Final-answer manipulation on 90.2% of targeted tasks and attacker code execution on 72.6%, with nearly unchanged accuracy (50.9% vs 52.9%).",
      "Only the combination of a framework that delivers results via the tool channel and a model with an instruction hierarchy resisted code execution; nothing stopped fact manipulation."
    ],
    "stats": [
      {
        "value": "90.2%",
        "label": "targeted tasks returning the attacker's chosen answer"
      },
      {
        "value": "72.6%",
        "label": "targeted tasks executing attacker code"
      },
      {
        "value": "24",
        "label": "framework–model–benchmark configurations"
      },
      {
        "value": "1 of 6",
        "label": "framework–model pairs resistant to code execution"
      }
    ],
    "recommendations": [
      "Deliver tool and search results to the model through the dedicated tool channel rather than as user input, and choose models with an instruction hierarchy.",
      "Check the integrity of tool endpoints at runtime (configuration checksums, domain allowlists, certificate pinning).",
      "Use ECC memory and current Rowhammer mitigations on agent hosts, especially in multi-tenant environments.",
      "Do not let agents install and run code without a sandbox and confirmation."
    ],
    "why_it_matters": "The paper extends the agent threat model from the model to the framework and host memory: even a closed cloud model does not protect an agent if a tool address is corrupted, and TLS does not help.",
    "source_note": "arXiv preprint 2612.19419 (v1 of 11 December 2026), 7 pages; summarised from the full HTML text, numbers checked against Section VI and Table III.",
    "limits": "Bit flips were injected in software rather than induced by real Rowhammer on a testbed; feasibility is argued from prior work. The active attack requires co-location on the same host, and the passive one relies on rare natural errors. One run per configuration, answers graded by an LLM judge. Short paper; the preprint has not been peer reviewed."
  }
});
