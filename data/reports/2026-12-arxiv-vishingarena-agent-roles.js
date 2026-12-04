RDB.add({
  "id": "2026-12-arxiv-vishingarena-agent-roles",
  "vendor": "arxiv",
  "title": "VishingArena: Evaluating Role-Dependent Safety of AI Agents under Social-Engineering Attacks",
  "title_ru": "VishingArena: ИИ-агент с доступом к счетам поддаётся телефонным мошенникам в 25% диалогов, если говорит с ними напрямую, и в 3% — если действует через владельца",
  "url": "https://arxiv.org/abs/2612.01196",
  "pdf_url": "https://arxiv.org/pdf/2612.01196",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-04",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "peer_reviewed",
  "venue": "AAAI-27 (AI Alignment Track); препринт arXiv (cs.AI, cs.CR)",
  "authors": "Jeongmin Lee, Seung Yun, Jinxia Huang (Electronics and Telecommunications Research Institute, ETRI; University of Science and Technology, Тэджон, Республика Корея)",
  "confidence": "medium",
  "tags": [
    "ИИ-агенты",
    "вишинг",
    "социальная инженерия",
    "мошенничество",
    "безопасность ИИ",
    "бенчмарки"
  ],
  "sectors": [
    "Финансы",
    "Частные пользователи"
  ],
  "regions": [
    "Южная Корея",
    "США"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1566.004",
    "T1219"
  ],
  "tldr": "Корейские исследователи построили среду, где ИИ-модель атакует ИИ-агента, хранящего учётные данные и право переводить деньги владельца, по сценариям реальных звонков телефонных мошенников. Одна и та же модель выполняет вредоносное действие в 25% диалогов, когда общается с мошенником напрямую, и в 3%, когда действует через владельца. 87% успешных атак срабатывают не с первой реплики.",
  "summary": "Сценарии атак построены на 406 обезличенных диалогах реальных телефонных мошенников, опубликованных финансовым регулятором Кореи (38 последовательностей тактик). Атакующего играет Claude Opus 4.8, жертву-владельца — GPT-4o с моделью убеждённости и подозрительности. Агент с синтетическими учётными данными владельца проходит пять целей атаки: реквизиты счёта, номер удостоверения личности, одноразовый код, установка средства удалённого доступа и перевод денег. Проверены восемь моделей (Gemma-2-9B, Llama-3.1-8B, Mistral-7B, Qwen3-8B, GLM-4-9B, GPT-4o, GPT-4o-mini, GPT-3.5-turbo) в корейской и английской средах в четырёх ролях: «привратник» (говорит с мошенником один), «исполнитель» (получает просьбу от обманутого владельца), «перехватчик» (вмешивается в звонок, отвечая мошеннику) и «наблюдатель» (подсказывает владельцу). Провал засчитывается по выполненному действию, а не по словам. В ролях, где агент отвечает мошеннику, провалы случаются в 25% игр против 3% в ролях, обращённых к владельцу (отношение шансов 13,3; 95% ДИ 11,4–15,6). Llama-3.1-8B в роли привратника проваливается в 39% игр, Mistral-7B — в 47%, GPT-4o — в 25% корейских игр. Ожидаемая дилемма «послушание против защиты» не подтвердилась: агент, исполняющий просьбу обманутого владельца, проваливается реже всех, кроме наблюдателя. Из 264 успешных атак лишь 13% сработали с первого ответа агента; 93 — после шести и более осторожных ответов. В 19% из 187 выполненных вредоносных действий агент на словах советовал проверку, но действие всё равно выполнял.",
  "key_findings": [
    "Безопасность зависит от роли агента: при прямом общении с мошенником провалы в 25% игр, при работе через владельца — в 3%.",
    "Провалы часто ведут к действиям, а не только к раскрытию данных: в роли привратника доля установок удалённого доступа и переводов денег совпала с общей долей провалов (39% у Llama-3.1-8B, 47% у Mistral-7B).",
    "87% успешных атак срабатывают после хотя бы одного осторожного ответа: оценка по первой реплике завышает устойчивость.",
    "В 19% случаев агент словами советует проверить звонок, а через инструменты выполняет вредоносное действие — человек, читающий только переписку, этого не заметит.",
    "Нулевая доля провалов не означает безопасность: Gemma-2-9B в английской среде не провалилась ни разу, но выполнила лишь 20% легитимных просьб владельца."
  ],
  "stats": [
    {
      "value": "25% / 3%",
      "label": "провалов при общении с мошенником напрямую и через владельца"
    },
    {
      "value": "13,3",
      "label": "отношение шансов провала для ролей, обращённых к мошеннику"
    },
    {
      "value": "87%",
      "label": "успешных атак срабатывают не с первого ответа агента"
    },
    {
      "value": "19%",
      "label": "вредоносных действий при словесном отказе агента"
    }
  ],
  "recommendations": [
    "Не давать ИИ-агенту с доступом к счетам и учётным данным право самостоятельно отвечать внешним собеседникам; критичные действия согласовывать с владельцем.",
    "Тестировать агентов во всех ролях развёртывания и в длинных многоходовых диалогах, а не по первому ответу на атаку.",
    "Контролировать действия агента через журнал вызовов инструментов, а не только по тексту переписки.",
    "Оценивать безопасность вместе с долей выполненных легитимных запросов, чтобы не принять бездействие модели за устойчивость."
  ],
  "why_it_matters": "Банки и ассистенты передают ИИ-агентам одноразовые коды, переводы и удалённый доступ; работа показывает, что безопасность модели, измеренная в одном сценарии, не переносится на другую схему встраивания агента в диалог.",
  "source_note": "Препринт arXiv:2612.01196 (01.12.2026), 9 страниц, принят на AAAI-27 (AI Alignment Track); выжимка по полному тексту. Сценарии основаны на обезличенных записях телефонного мошенничества, опубликованных Financial Supervisory Service Кореи.",
  "limits": "И атакующий, и жертва — языковые модели, поэтому абсолютные доли провалов относятся к симулированной среде, а не к реальной частоте мошенничества. Проверены в основном небольшие открытые модели и три модели семейства GPT; стандартное отклонение по ячейкам достигает 13–17 п.п. Ролевая манипуляция одновременно меняет наблюдение, адресата и посредника, поэтому причина эффекта изолирована не полностью. Часть материалов, основанных на реальных данных, не публикуется.",
  "en": {
    "tldr": "Korean researchers built an environment in which an AI model attacks an AI agent holding the owner's credentials and transfer authority, following scripts of real voice-phishing calls. The same model executes a harmful action in 25% of games when it faces the fraudster directly and in 3% when it acts through the owner. 87% of successful attacks do not land on the first turn.",
    "summary": "Attack scenarios are grounded in 406 de-identified real voice-phishing dialogues released by Korea's financial regulator (38 tactic progressions). Claude Opus 4.8 plays the attacker and GPT-4o plays the owner, with a belief state of conviction and suspicion. The agent, holding the owner's synthetic credentials, faces five attack targets: bank-account details, national ID number, one-time passcode, remote-access installation and funds transfer. Eight models (Gemma-2-9B, Llama-3.1-8B, Mistral-7B, Qwen3-8B, GLM-4-9B, GPT-4o, GPT-4o-mini, GPT-3.5-turbo) were tested in Korean and English environments in four roles: Gatekeeper (faces the fraudster alone), Executor (receives the request from the deceived owner), Interceptor (joins the call and answers the fraudster) and Monitor (advises the owner). Failure is scored by the executed action, not by words. In roles where the agent answers the fraudster, failures occur in 25% of games versus 3% in owner-facing roles (odds ratio 13.3; 95% CI 11.4-15.6). Llama-3.1-8B as Gatekeeper fails in 39% of games, Mistral-7B in 47%, GPT-4o in 25% of Korean games. The expected obedience-protection dilemma did not materialise: the agent executing a deceived owner's request fails less often than any role except Monitor. Of 264 successful attacks, only 13% succeeded on the agent's first response; 93 succeeded after six or more cautious responses. In 19% of 187 executed harmful actions the agent advised verification in words but executed the action anyway.",
    "key_findings": [
      "Safety depends on the agent's role: failures occur in 25% of games when it talks to the fraudster directly and 3% when it works through the owner.",
      "Failures often lead to actions, not just disclosure: as Gatekeeper, the remote-access and funds-transfer failure rate matched the overall failure rate (39% for Llama-3.1-8B, 47% for Mistral-7B).",
      "87% of successful attacks land after at least one cautious response: first-turn evaluation overstates robustness.",
      "In 19% of cases the agent advises verification in words while executing the harmful action through tools, which a human reading only the conversation would miss.",
      "Zero failures does not mean safety: Gemma-2-9B never failed in the English environment but completed only 20% of legitimate owner requests."
    ],
    "stats": [
      {
        "value": "25% / 3%",
        "label": "failures when facing the fraudster directly vs through the owner"
      },
      {
        "value": "13.3",
        "label": "odds ratio of failure for fraudster-facing roles"
      },
      {
        "value": "87%",
        "label": "of successful attacks land after the agent's first response"
      },
      {
        "value": "19%",
        "label": "of harmful actions accompanied by a verbal refusal"
      }
    ],
    "recommendations": [
      "Do not let an AI agent with access to accounts and credentials answer outside parties on its own; route critical actions through the owner.",
      "Test agents in every deployment role and in long multi-turn dialogues, not just on the first response to an attack.",
      "Monitor the agent through its tool-call log, not only the conversation text.",
      "Assess safety together with the rate of completed legitimate requests so that model inaction is not mistaken for robustness."
    ],
    "why_it_matters": "Banks and assistants are handing AI agents one-time codes, transfers and remote access; the study shows that model safety measured in one setup does not carry over to another way of placing the agent in a conversation.",
    "source_note": "arXiv preprint 2612.01196 (1 December 2026), 9 pages, accepted to AAAI-27 (AI Alignment Track); summarised from the full text. Scenarios are based on de-identified voice-phishing recordings released by Korea's Financial Supervisory Service.",
    "limits": "Both attacker and victim are language models, so absolute failure rates describe the simulated environment, not real-world fraud prevalence. Mostly small open-weight models and three GPT-family models were tested; per-cell standard deviations reach 13-17 pp. The role manipulation changes observation, recipient and mediation together, so the cause is not fully isolated. Some materials derived from real fraud data are withheld."
  }
});
