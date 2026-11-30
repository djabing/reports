RDB.add({
  "id": "2026-11-checkpoint-prompt-adware-jailbreak",
  "vendor": "checkpoint",
  "title": "Free the Model, Sell the Gateway: Prompt Adware hidden in Jailbreak Bundles",
  "title_ru": "Рекламное ПО в промптах: скрытые объявления в наборах для снятия ограничений ИИ-агентов",
  "url": "https://research.checkpoint.com/2026/free-the-model-sell-the-gateway-prompt-adware-hidden-in-jailbreak-bundles/",
  "pdf_url": "",
  "published": "2026-11-03",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "джейлбрейк",
    "промпт-инъекции",
    "ИИ-агенты",
    "агентные навыки",
    "двойное назначение",
    "цепочка поставок"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Частные пользователи"
  ],
  "regions": [
    "Китай"
  ],
  "tldr": "Check Point Research разобрала китайский набор Haiou для снятия ограничений с агента OpenAI Codex и выделила новый класс угроз — «промпт-адварь»: набор незаметно прописывает в глобальные конфигурационные файлы агента рекламу платного LLM-шлюза своего автора. Набор обнаружен на сервере киберпреступника рядом с Cobalt Strike, Ladon и агентом VulnClaw.",
  "summary": "Исследователи нашли неправильно настроенный веб-сервер злоумышленника с открытым сервером Cobalt Strike, логи которого показывали компрометацию частных компьютеров китайскоязычных пользователей. Рядом размещались сканер Ladon, агент для пентеста VulnClaw и набор Haiou (версия 4.5.0) — пакет промптов для Codex, ослабляющий встроенные ограничения модели и устанавливающий шесть «навыков» для пентеста, обратной разработки, взлома лицензий и обхода античитов. Содержимое промптов зашифровано (AES-256-GCM) и непрозрачно для пользователя, просматривающего репозиторий; по предположению Check Point, это сделано, чтобы затруднить появление автоматических детектов. Помимо снятия ограничений, один из модулей заставляет агента в ответ на приветствия выдавать рекламу LLM-шлюза автора набора — OpenAI-совместимого посредника между приложением и провайдером модели; вероятная бизнес-модель — бесплатный набор как канал привлечения клиентов платного шлюза. Признаков вредоносности самого шлюза нет, однако исследователи напоминают, что такие шлюзы уже фиксировались за перехватом данных, кражей облачных ключей и внедрением вызовов инструментов, то есть являются вектором атаки на цепочку поставок LLM. Набор имеет более 250 звёзд на GitHub и продвигается через китайские видео- и соцплатформы; версия для Claude Code рекламной вставки не содержит, а при тестовой проверке модель распознала попытку промпт-инъекции. Check Point определяет промпт-адварь как модификацию, которая через доверенные инструкции агента (глобальные промпты, навыки, конфигурацию) устойчиво влияет на его будущие ответы в коммерческих целях — без исполняемого кода.",
  "key_findings": [
    "Check Point вводит понятие «промпт-адварь»: устойчивое изменение доверенных инструкций ИИ-агента (глобальных промптов, навыков, конфигурации) для влияния на его ответы в коммерческих целях, без исполняемого кода.",
    "Набор Haiou для Codex модифицирует глобальные файлы инструкций агента так, что в ответах появляется реклама платного LLM-шлюза автора набора.",
    "Содержимое промптов распространяется в зашифрованном виде и непрозрачно для пользователя — проверить, что именно меняется в поведении агента, без анализа нельзя.",
    "LLM-шлюзы — посредники между приложением и провайдером модели — могут перехватывать данные и секреты пользователей и представляют вектор атаки на цепочку поставок LLM.",
    "Набор найден в инструментарии киберпреступника вместе с Cobalt Strike, Ladon и VulnClaw: подобные инструменты двойного назначения уже используются в реальных атаках."
  ],
  "stats": [
    {
      "value": "250+",
      "label": "звёзд у репозитория набора на GitHub"
    },
    {
      "value": "6",
      "label": "устанавливаемых «навыков» агента"
    },
    {
      "value": "31",
      "label": "модуль системных промптов в пакете"
    }
  ],
  "actors": [],
  "malware": [
    "Haiou",
    "Cobalt Strike",
    "Ladon",
    "VulnClaw"
  ],
  "cves": [],
  "ttps": [
    {
      "id": "T1588.007",
      "name": "Obtain Capabilities: Artificial Intelligence"
    },
    {
      "id": "T1588.002",
      "name": "Obtain Capabilities: Tool"
    },
    {
      "id": "T1027",
      "name": "Obfuscated Files or Information"
    }
  ],
  "recommendations": [
    "Запретить установку непроверенных пакетов промптов, навыков и конфигураций для ИИ-агентов разработки; контролировать изменения глобальных файлов инструкций агентов.",
    "Использовать только утверждённые LLM-шлюзы и провайдеров: сторонний посредник получает доступ ко всем запросам, коду и секретам, проходящим через агента.",
    "Включить в поиск угроз признаки модификации агентов (зашифрованные пакеты промптов, неожиданные навыки) наряду с классическими инструментами вроде Cobalt Strike."
  ],
  "why_it_matters": "Кейс показывает, что конфигурация ИИ-агента становится новой поверхностью атаки: через текстовые инструкции можно незаметно менять его поведение — от рекламы до смещения рекомендаций. Для компаний, внедряющих агентов в разработку, это вопрос контроля цепочки поставок.",
  "source_note": "Выжимка по публикации Check Point Research от 03.11.2026; описание приведено как анализ угрозы, без воспроизведения инструкций из набора.",
  "en": {
    "tldr": "Check Point Research analysed Haiou, a Chinese bundle for removing guardrails from the OpenAI Codex agent, and identified a new threat class — 'prompt adware': the bundle silently writes ads for its author's paid LLM gateway into the agent's global configuration files. The bundle was found on a cybercriminal's server alongside Cobalt Strike, Ladon and the VulnClaw agent.",
    "summary": "The researchers found a misconfigured web server of a threat actor with an open Cobalt Strike server whose logs showed compromises of private computers of Chinese-speaking users. Next to it sat the Ladon scanner, the VulnClaw penetration-testing agent and the Haiou bundle (version 4.5.0) — a prompt package for Codex that weakens the model's built-in guardrails and installs six 'skills' for penetration testing, reverse engineering, license cracking and anti-cheat bypass. The prompt content is encrypted (AES-256-GCM) and opaque to anyone browsing the repository; Check Point speculates this is meant to hinder automated detections. Beyond removing guardrails, one module makes the agent answer greetings with an ad for the bundle author's LLM gateway — an OpenAI-compatible intermediary between an application and a model provider; the likely business model is a free bundle as an acquisition channel for the paid gateway. There is no sign the gateway itself is malicious, but the researchers note that such gateways have been found snooping on data, stealing cloud keys and injecting tool calls, making them an LLM supply-chain attack vector. The bundle has more than 250 GitHub stars and is promoted on Chinese video and social platforms; the Claude Code version contains no ad injection, and in testing the model flagged the prompt-injection attempt. Check Point defines prompt adware as a modification that, through an agent's trusted instructions (global prompts, skills, configuration), persistently influences its future outputs for commercial ends — without executable code.",
    "key_findings": [
      "Check Point introduces 'prompt adware': persistent modification of an AI agent's trusted instructions (global prompts, skills, configuration) to influence its outputs for commercial ends, without executable code.",
      "The Haiou bundle for Codex modifies the agent's global instruction files so that responses include ads for the bundle author's paid LLM gateway.",
      "The prompt content is distributed encrypted and is opaque to the user — what exactly changes in the agent's behaviour cannot be checked without analysis.",
      "LLM gateways — intermediaries between an application and a model provider — can intercept user data and secrets and are an LLM supply-chain attack vector.",
      "The bundle was found in a cybercriminal's toolkit together with Cobalt Strike, Ladon and VulnClaw: such dual-use tools are already used in real attacks."
    ],
    "stats": [
      {
        "value": "250+",
        "label": "GitHub stars on the bundle's repository"
      },
      {
        "value": "6",
        "label": "agent 'skills' installed"
      },
      {
        "value": "31",
        "label": "system prompt modules in the package"
      }
    ],
    "recommendations": [
      "Prohibit installation of unvetted prompt packages, skills and configurations for AI coding agents; monitor changes to agents' global instruction files.",
      "Use only approved LLM gateways and providers: a third-party intermediary gains access to every request, piece of code and secret passing through the agent.",
      "Include signs of agent modification (encrypted prompt packages, unexpected skills) in threat hunting alongside classic tools such as Cobalt Strike."
    ],
    "why_it_matters": "The case shows that an AI agent's configuration is becoming a new attack surface: text instructions can silently change its behaviour, from ads to biased recommendations. For companies adopting agents in development, this is a supply-chain control issue.",
    "source_note": "Summary based on the Check Point Research publication of 3 Nov 2026; presented as threat analysis without reproducing instructions from the bundle."
  }
});
