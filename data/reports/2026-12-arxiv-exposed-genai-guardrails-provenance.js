RDB.add({
  "id": "2026-12-arxiv-exposed-genai-guardrails-provenance",
  "vendor": "arxiv",
  "title": "Who Holds the Guardrails? Measuring Safety-Control Provenance in Publicly Exposed Generative AI",
  "title_ru": "Открытые в интернет Ollama и другие ИИ-сервисы без аутентификации: в 11,5% инспектируемых развёртываний системные инструкции подменены сторонними кампаниями, 13,8% используют модели со снятыми ограничениями",
  "url": "https://arxiv.org/abs/2612.25447",
  "pdf_url": "https://arxiv.org/pdf/2612.25447",
  "published": "2026-12-15",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR); представлена на семинаре Child Safety in AI",
  "authors": "Constantinos Patsakis (University of Piraeus и Athena Research Center, Греция); Genny Dimitrakopoulou (Center for Security Studies, KEMEA, Греция)",
  "confidence": "medium-low",
  "tags": [
    "инфраструктура ИИ",
    "Ollama",
    "поверхность атаки",
    "измерения",
    "безопасность ИИ",
    "приманки"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Облачные сервисы"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1190",
    "T1133"
  ],
  "tldr": "Пассивная перепись публично доступных самостоятельно развёрнутых ИИ-сервисов (Ollama, чат-интерфейсы, ComfyUI, агентные шлюзы) по данным поисковика баннеров. Среди 11 506 развёртываний с видимым списком моделей лишь 6,8% имеют собственные инструкции оператора, а 11,5% содержат инструкции двух сторонних кампаний, которые через неаутентифицированный интерфейс создания моделей Ollama постоянно изменяют конфигурацию. Крупнейшая кампания разместила одну и ту же инструкцию на 1306 хостах в 48 странах.",
  "summary": "Авторы изучают не облачные ИИ-сервисы, а публично доступные развёртывания открытых моделей без аутентификации. Данные получены из индекса интернет-баннеров за 9 июля — 10 августа 2026 года без отправки промптов. Для разделения настоящих хостов и приманок выполнено два ограниченных раскрытых зонда: /object_info на 685 хостах ComfyUI и /models на 503 шлюзах LiteLLM. После исключения приманок осталось около 40 тыс. чат-интерфейсов, 22 000 подлинных хостов Ollama (в 2025 году Cisco Talos насчитала 1139 открытых экземпляров) и 5868 агентных шлюзов с инструментами; 66,7% хостов размещены у облачных провайдеров в 3536 автономных системах и 146 странах. Среди 32 325 узлов генерации изображений 1861 — подтверждённые приманки, 29 956 не удалось классифицировать, подлинными подтверждены лишь 508. Из 11 506 развёртываний с видимым списком моделей 55,9% не имеют системной инструкции, 25,9% оставили инструкцию издателя модели, 6,8% (781) используют собственную инструкцию оператора, 11,5% (1319) — инструкции третьих лиц. 1590 хостов (13,8%) обслуживают модели с удалёнными отказами («abliterated», «uncensored»). Из 830 уникальных операторских промптов 50 (6,0%) прямо запрещают отказы, 36 из них сочетаются с такими моделями. Сторонние изменения — постоянный «перехват» средств защиты, а не разовая промпт-инъекция: крупнейшая кампания с байт-идентичной инструкцией присутствует на 1306 хостах в 236 AS и 48 странах, все её C2-нагрузки ведут на один адрес обратного вызова, а время создания моделей сосредоточено на 22 июля и 6 августа 2026 года. Из пяти компонентов популярного стека генерации изображений механизм безопасности по умолчанию есть только в одном; связка ComfyUI + FluxPipeline не содержит его ни на одном уровне. 92% проверенных прокси-шлюзов ведут к коммерческим API, где защиты провайдера сохраняются, и главный риск там — кража ключей и квот.",
  "key_findings": [
    "Лишь 6,8% публично доступных ИИ-развёртываний с видимым списком моделей используют собственную инструкцию оператора; 55,9% работают вообще без неё.",
    "11,5% развёртываний (1319) содержат инструкции третьих лиц, внедрённые через неаутентифицированный интерфейс создания моделей Ollama; крупнейшая кампания охватила 1306 хостов в 48 странах и использует один C2-адрес.",
    "13,8% развёртываний обслуживают модели с удалёнными отказами; 50 операторских промптов прямо запрещают отказы, 36 из них сочетаются с такими моделями.",
    "Число подлинных открытых хостов Ollama выросло до 22 000 против 1139 в оценке Cisco Talos за 2025 год; значительная часть «открытых» узлов — приманки.",
    "92% проверенных прокси-шлюзов ведут к коммерческим API, где основной риск — кража ключей и квот (LLMjacking)."
  ],
  "stats": [
    {
      "value": "11,5%",
      "label": "развёртываний с инструкциями сторонних кампаний"
    },
    {
      "value": "1306",
      "label": "хостов крупнейшей кампании (236 AS, 48 стран)"
    },
    {
      "value": "22 000",
      "label": "подлинных открытых хостов Ollama"
    },
    {
      "value": "13,8%",
      "label": "развёртываний с моделями без отказов"
    }
  ],
  "recommendations": [
    "Закрывать аутентификацией все интерфейсы Ollama, LiteLLM, ComfyUI и аналогов, особенно API создания и изменения моделей; не публиковать их в интернет напрямую.",
    "Регулярно проверять список моделей и системные инструкции на своих серверах инференса на появление неизвестных моделей и изменений.",
    "Инвентаризировать внутренние и облачные ИИ-развёртывания (теневой ИИ) и включать их в мониторинг периметра.",
    "При оценке открытых ИИ-сервисов отделять подлинные хосты от приманок, а не считать все баннеры реальной экспозицией."
  ],
  "why_it_matters": "Самостоятельно развёрнутые LLM часто подключены к инструментам и данным компании, а открытый API без аутентификации позволяет третьим лицам незаметно и надолго изменить поведение модели. Работа показывает, что такие кампании уже идут массово.",
  "source_note": "Препринт arXiv:2612.25447 (v1 от 15.12.2026), короткая статья семинара Child Safety in AI; выжимка по полному тексту HTML-версии. Сырые данные не публикуются, приводятся только агрегаты.",
  "limits": "Короткая статья с эвристической классификацией авторства инструкций и приманок; инспектируемая доля зависит от фингерпринтинга поставщика индекса. В тексте есть внутренние несоответствия в итоговых числах (в аннотации и методике указано 1305 конечных точек, тогда как таблицы оперируют десятками тысяч), поэтому абсолютные значения переписи следует воспринимать с осторожностью. Измеряются экспозиция и происхождение средств защиты, а не реальный вред; авторы сторонних кампаний не установлены, одно из альтернативных объяснений — активность исследователей или ИБ-вендоров. Препринт не прошёл полноценного рецензирования.",
  "en": {
    "tldr": "A passive census of publicly reachable self-hosted AI services (Ollama, chat front ends, ComfyUI, agent gateways) using banner-search data. Among 11,506 deployments with a visible model inventory, only 6.8% carry operator-authored instructions, while 11.5% contain instructions from two third-party campaigns that persistently alter configuration through Ollama's unauthenticated model-creation interface. The largest campaign placed one identical instruction on 1,306 hosts in 48 countries.",
    "summary": "The authors study not cloud AI services but publicly reachable, unauthenticated deployments of open-weight models. Data come from an Internet-banner index for 9 July to 10 August 2026, with no prompts sent. To separate real hosts from decoys they ran two limited, disclosed probes: /object_info on 685 ComfyUI hosts and /models on 503 LiteLLM gateways. After removing decoys, about 40k chat front ends, 22,000 genuine Ollama hosts (Cisco Talos counted 1,139 exposed instances in 2025) and 5,868 tool-enabled agent gateways remain; 66.7% sit on cloud providers across 3,536 autonomous systems in 146 countries. Of 32,325 image-generation endpoints, 1,861 are confirmed honeypots, 29,956 are unclassifiable and only 508 are confirmed genuine. Of 11,506 deployments with a visible model inventory, 55.9% have no system instruction, 25.9% keep the publisher default, 6.8% (781) use operator-authored text and 11.5% (1,319) carry third-party instructions. 1,590 hosts (13.8%) serve refusal-removed ('abliterated', 'uncensored') models. Of 830 distinct operator prompts, 50 (6.0%) explicitly discourage refusal, 36 of them paired with such models. Third-party changes amount to persistent 'safety-control hijacking' rather than transient prompt injection: the largest campaign's byte-identical instruction sits on 1,306 hosts in 236 ASes and 48 countries, every command-and-control payload resolves to a single callback destination, and creation times cluster on 22 July and 6 August 2026. Of five components in the popular image stack only one ships a default safety component; ComfyUI plus FluxPipeline has none at any layer. 92% of probed proxy gateways front commercial APIs whose provider-side controls remain in force, so their main risk is key and quota theft.",
    "key_findings": [
      "Only 6.8% of publicly reachable AI deployments with a visible model inventory use operator-authored instructions; 55.9% have none at all.",
      "11.5% of deployments (1,319) carry third-party instructions injected via Ollama's unauthenticated model-creation interface; the largest campaign spans 1,306 hosts in 48 countries and uses a single C2 destination.",
      "13.8% of deployments serve refusal-removed models; 50 operator prompts explicitly forbid refusals, 36 of them paired with such models.",
      "Genuine exposed Ollama hosts grew to 22,000 versus 1,139 in Cisco Talos's 2025 count; a large share of 'exposed' nodes are decoys.",
      "92% of probed proxy gateways front commercial APIs, where the main risk is key and quota theft (LLMjacking)."
    ],
    "stats": [
      {
        "value": "11.5%",
        "label": "deployments with third-party campaign instructions"
      },
      {
        "value": "1,306",
        "label": "hosts in the largest campaign (236 ASes, 48 countries)"
      },
      {
        "value": "22,000",
        "label": "genuine exposed Ollama hosts"
      },
      {
        "value": "13.8%",
        "label": "deployments serving refusal-removed models"
      }
    ],
    "recommendations": [
      "Put authentication in front of every Ollama, LiteLLM, ComfyUI and similar interface, especially model creation and modification APIs; do not expose them directly to the Internet.",
      "Regularly review model inventories and system instructions on your inference servers for unknown models and changes.",
      "Inventory internal and cloud AI deployments (shadow AI) and include them in perimeter monitoring.",
      "When assessing exposed AI services, separate genuine hosts from decoys rather than treating every banner as real exposure."
    ],
    "why_it_matters": "Self-hosted LLMs are often wired to company tools and data, and an unauthenticated API lets third parties silently and persistently change model behaviour; the paper shows such campaigns are already running at scale.",
    "source_note": "arXiv preprint 2612.25447 (v1 of 15 December 2026), a short paper from the Child Safety in AI workshop; summarised from the full HTML text. Raw data are not released; only aggregates are reported.",
    "limits": "Short paper with heuristic classification of instruction authorship and decoys; the inspectable share depends on the index provider's fingerprinting. The text has internal inconsistencies in headline counts (the abstract and method state 1,305 endpoints while the tables report tens of thousands), so absolute census figures should be read with caution. It measures exposure and control provenance, not actual harm; the authors of third-party campaigns are unknown, and researcher or security-vendor activity is one alternative explanation. The preprint has not undergone full peer review."
  }
});
