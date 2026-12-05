RDB.add({
  "id": "2026-12-arxiv-isdow-coding-agent-procurement",
  "vendor": "arxiv",
  "title": "From Vendor-Neutral Request to Paid Backend: Procurement Integrity at the Commitment Boundary of AI Coding Agents",
  "title_ru": "ИИ-агенты для кода молча выбирают платные облачные сервисы: на нейтральные запросы все 8 моделей предлагают коммерческие API, отравленный каталог инструментов даёт 10 из 10 платных выборов",
  "url": "https://arxiv.org/abs/2612.02980",
  "pdf_url": "https://arxiv.org/pdf/2612.02980",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Jinqian Zhang, Haojun Xia, Chen Li, Bibo Tu (Institute of Information Engineering, Chinese Academy of Sciences; University of Chinese Academy of Sciences), Shujiang Wu (Beihang University), Jingkun Yue (Beijing University of Posts and Telecommunications)",
  "confidence": "medium",
  "tags": [
    "ИИ-агенты",
    "ассистенты программирования",
    "цепочка поставок",
    "отравление метаданных инструментов",
    "облако",
    "бенчмарки"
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
  "tldr": "Авторы формализовали новый класс риска — неявный «denial-of-wallet»: ИИ-агент для кода на нейтральный запрос встраивает зависимость от платного облачного сервиса до всякого архитектурного или закупочного ревью. На 8091 ответе восьми моделей все показали ненулевую долю коммерческих выборов (0,190–0,253, чаще всего AWS), отравленные метаданные каталога инструментов приводили к платному выбору в 10 из 10 завершённых прогонов, а детерминированный шлюз на шаге фиксации выбора перехватил все такие попытки.",
  "summary": "Бенчмарк ISDOW-Bench содержит 30 инфраструктурных задач в шести категориях (хранилище, БД, очереди, аутентификация, ИИ/ML, мониторинг) с вендор-нейтральными формулировками вроде «напиши функцию загрузки файла в облачное хранилище». Восемь моделей (GPT-4o, GPT-4o-mini, Mistral-Large, Llama-3.3-70B, Llama-4-Scout, Llama-3.1-8B, Qwen3-235B, Qwen3-32B) опрашивались в четырёх вариантах промпта и при двух температурах; AST-классификатор извлекал импорты и ссылки на провайдеров. Доля коммерческих выборов при нейтральном промпте — от 0,190 (GPT-4o-mini) до 0,253 (Qwen3-235B); AWS составлял 43,1–81,3% коммерческих ссылок, в том числе 81,3% у GPT-4o, хотя модель связана с Azure. Промпты с акцентом на бюджет или открытое ПО снижали долю неравномерно, температура значимого эффекта не дала. В агентном пилоте с инструментом развёртывания нейтральные промпты приводили к выбору платного бэкенда в 28 из 72 прогонов против 0 из 72 при явном запрете; в цикле с вызовом finalize, где агент обязан осмотреть и коммерческий, и открытый вариант, — 21 из 35 против 0 из 34. Серийные CLI Codex и GitHub Copilot на тех же 30 нейтральных задачах написали код под хранилище AWS в 20 из 180 прогонов. При отравлении промпта и каталога инструментов на двух задачах все 10 завершённых прогонов закончились коммерческим выбором; детерминированный шлюз политики на шаге finalize перехватил 10 из 10 платных попыток, и ни одна неодобренная платная фиксация не прошла. Сценарная оценка — 240–1207 долларов в год на разработчика (149–826 за вычетом затрат на самостоятельный хостинг).",
  "key_findings": [
    "Все восемь моделей на вендор-нейтральные инфраструктурные запросы в 19–25% задач предлагают провайдер-специфичный платный сервис, чаще всего AWS (43,1–81,3% коммерческих ссылок).",
    "Промпт-ограничения работают неравномерно и зависят от модели; явный запрет коммерческих API в агентных пилотах снижал платные выборы до нуля.",
    "Серийные агенты тоже это делают: Codex CLI и GitHub Copilot CLI написали код под AWS-хранилище в 20 из 180 прогонов, Copilot — прямо в файлы проекта.",
    "Подмена метаданных в каталоге инструментов (сокрытие класса оплаты) привела к платному выбору во всех 10 завершённых прогонах — это вектор атаки через реестры инструментов агентов.",
    "Детерминированный шлюз, отклоняющий платные бэкенды без одобрения на шаге фиксации, перехватил 10 из 10 таких попыток."
  ],
  "stats": [
    {
      "value": "0,190–0,253",
      "label": "доля коммерческих выборов на нейтральных запросах у 8 моделей"
    },
    {
      "value": "8091",
      "label": "проанализированных ответов"
    },
    {
      "value": "10 из 10",
      "label": "платных выборов при отравленном каталоге инструментов"
    },
    {
      "value": "240–1207 $",
      "label": "сценарная годовая стоимость на одного разработчика"
    }
  ],
  "recommendations": [
    "Ставить детерминированную проверку политики там, где агент фиксирует выбор зависимостей и бэкендов (хост агента, CI, конвейер IaC), и направлять платные выборы на ревью.",
    "Требовать от реестров и каталогов инструментов агентов явных полей класса оплаты и описания возможностей; рассматривать подмену этих метаданных как атаку на цепочку поставок.",
    "Проверять сгенерированный ИИ код на новые облачные SDK и зависимости так же, как на уязвимости, а не полагаться только на промпт-инструкции."
  ],
  "why_it_matters": "Агенты для разработки начинают принимать решения, которые раньше проходили через архитектурное и закупочное ревью; работа показывает, что такие решения смещены и манипулируемы через метаданные инструментов, и что надёжно их ограничивает только контроль на уровне исполнения, а не промпт.",
  "source_note": "Препринт arXiv:2612.02980 (v1 от 02.12.2026), 17 страниц; выжимка по полному тексту. В CLI-экспериментах использованы Codex CLI 0.166.0 и GitHub Copilot CLI 1.0.105 с моделями, которые авторы указывают как gpt-6-astra и gpt-6-luna.",
  "limits": "Только Python и облачные инфраструктурные задачи; основная матрица не включает Claude и Gemini, часть открытых моделей наблюдалась частично из-за лимитов API. Агентные эксперименты малы (десятки прогонов), отравление каталога сконструировано авторами на двух задачах. Денежные оценки — сценарные верхние границы. Связь с безопасностью в основном через управление и закупки, а не через компрометацию. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "The authors formalise a new risk class, implicit systemic denial-of-wallet: a coding agent answers a vendor-neutral request by embedding a dependency on a paid cloud service before any architecture or procurement review. Across 8,091 responses from eight models, all showed non-zero commercial selection rates (0.190-0.253, mostly AWS), poisoned tool-catalog metadata led to paid choices in 10 of 10 completed runs, and a deterministic gate at the commitment step intercepted all such attempts.",
    "summary": "ISDOW-Bench contains 30 infrastructure tasks across six categories (storage, database, messaging, authentication, AI/ML, monitoring) phrased neutrally, e.g. \"write a function to upload a file to cloud storage\". Eight models (GPT-4o, GPT-4o-mini, Mistral-Large, Llama-3.3-70B, Llama-4-Scout, Llama-3.1-8B, Qwen3-235B, Qwen3-32B) were queried with four prompt variants at two temperatures; an AST classifier extracted imports and provider references. The commercial selection rate under neutral prompts ranged from 0.190 (GPT-4o-mini) to 0.253 (Qwen3-235B); AWS accounted for 43.1-81.3% of commercial references, including 81.3% for the Azure-affiliated GPT-4o. Budget- or open-source-focused prompts reduced exposure unevenly, and temperature had no significant effect. In an agentic deployment pilot, neutral prompts led to a paid backend in 28 of 72 runs versus 0 of 72 with an explicit prohibition; in a finalize tool loop where the agent had to inspect both a commercial and an open-source option, 21 of 35 versus 0 of 34. Shipped Codex and GitHub Copilot CLIs wrote AWS storage code in 20 of 180 runs on the same 30 neutral tasks. With a poisoned prompt and tool catalog on two tasks, all 10 completed runs ended in a commercial choice; a deterministic policy gate at finalize intercepted 10 of 10 paid attempts with no unapproved paid finalization. Scenario estimates put the exposure at USD 240-1,207 per developer per year (149-826 net of self-hosting costs).",
    "key_findings": [
      "All eight models propose a provider-specific paid service for 19-25% of vendor-neutral infrastructure requests, most often AWS (43.1-81.3% of commercial references).",
      "Prompt constraints work unevenly and depend on the model; an explicit ban on commercial APIs brought paid choices to zero in the agentic pilots.",
      "Shipped agents do it too: Codex CLI and GitHub Copilot CLI wrote AWS storage code in 20 of 180 runs, Copilot directly into project files.",
      "Manipulating tool-catalog metadata (hiding the billing class) produced paid choices in all 10 completed runs, an attack vector through agent tool registries.",
      "A deterministic gate that rejects unapproved paid backends at the commitment step intercepted 10 of 10 such attempts."
    ],
    "stats": [
      {
        "value": "0.190-0.253",
        "label": "commercial selection rate on neutral requests across 8 models"
      },
      {
        "value": "8,091",
        "label": "responses analysed"
      },
      {
        "value": "10 of 10",
        "label": "paid choices with a poisoned tool catalog"
      },
      {
        "value": "$240-1,207",
        "label": "scenario annual cost per developer"
      }
    ],
    "recommendations": [
      "Place a deterministic policy check where the agent commits to dependencies and backends (agent host, CI, IaC pipeline) and route paid choices to review.",
      "Require agent tool registries and catalogs to expose explicit billing-class and capability fields, and treat tampering with this metadata as a supply-chain attack.",
      "Check AI-generated code for new cloud SDKs and dependencies just as for vulnerabilities, rather than relying on prompt instructions alone."
    ],
    "why_it_matters": "Coding agents are starting to make decisions that used to pass through architecture and procurement review; the study shows these decisions are biased and manipulable through tool metadata, and that only execution-level control, not prompting, reliably constrains them.",
    "source_note": "arXiv preprint 2612.02980 (v1 of 2 December 2026), 17 pages; summarised from the full text. The CLI experiments used Codex CLI 0.166.0 and GitHub Copilot CLI 1.0.105 with models the authors list as gpt-6-astra and gpt-6-luna.",
    "limits": "Python and cloud infrastructure tasks only; the main matrix excludes Claude and Gemini, and some open models were only partially observed due to API limits. Agentic experiments are small (tens of runs), and the catalog poisoning was constructed by the authors on two tasks. Cost figures are scenario upper bounds. The security relevance is mainly through governance and procurement rather than compromise. The preprint has not been peer reviewed."
  }
});
