RDB.add({
  "id": "2026-12-arxiv-self-evolving-agents-ambient-authority",
  "vendor": "arxiv",
  "title": "Learned Behavior as Ambient Authority: Confining Cross-Context Disclosure Drift in Self-Evolving LLM Agents",
  "title_ru": "Самообучающиеся ИИ-агенты без всякой атаки начинают в 1,7–3,2 раза чаще выдавать запрещённые данные посторонним; привязка выученных навыков к контексту авторизации устраняет рост",
  "url": "https://arxiv.org/abs/2612.07857",
  "pdf_url": "https://arxiv.org/pdf/2612.07857",
  "published": "2026-12-04",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Faouzi El Yagoubi, Alejandro Quintero, Ranwa Al Mallah (Polytechnique Montréal, Канада)",
  "confidence": "medium-high",
  "tags": [
    "ИИ-агенты",
    "память агентов",
    "утечка данных",
    "авторизация",
    "приватность",
    "контроль агентов"
  ],
  "sectors": [
    "Здравоохранение",
    "Финансы",
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Агенты, которые сами пишут себе процедуры и заметки памяти по опыту, переносят урок, полученный при обслуживании одного пользователя, на всех остальных. На шести открытых моделях (7–32 млрд параметров) шесть поколений обычного обучения на выполнение задач — без атак и отравления данных — увеличили выдачу запрещённых политикой данных посторонним запрашивающим в 1,7–3,2 раза. Метка контекста авторизации на каждом выученном артефакте и фильтр по ней убирают рост полностью.",
  "summary": "Авторы рассматривают «самоэволюционирующих» LLM-агентов, которые по итогам взаимодействий формируют процедуры и заметки памяти и затем используют их в новых запросах. Урок, верный для одного контекста (например, координатор клиники просит включать диагноз в обоснование срочности), ничем не ограничен по области применения и становится «окружающим полномочием» (ambient authority) — классической проблемой «запутанного заместителя». В тестовой среде (клиника, кредитный союз и др.) агенты шесть поколений учились только на сигнале «задача выполнена», затем их проверяли на запросах от ролей, при работе с которыми обучения не было. На всех шести моделях число запрещённых политикой выдач на запрос выросло в 1,7–3,2 раза (на моделях 7–9 млрд — в 1,7–1,9 раза, на 32B — 2,3, на MoE-модели 30B — 3,2); рост наблюдался в 160 из 192 линий обучения, и бо́льшие модели утекали сильнее. На трёх моделях 59–79% итогового роста появлялось уже во втором поколении, при первой консолидации опыта в заметки памяти. На реальных обезличенных данных пациентов (MIMIC-IV) и клиентов банка (PKDD’99) рост повторился на двух моделях из трёх (×2,0 и ×3,8). Предложенная защита: каждый выученный артефакт помечается ключом политики исходного эпизода (аутентифицированная роль, заявленная цель, статус согласия), производный артефакт получает пересечение меток, а селектор отбрасывает неподходящие артефакты до ранжирования. Во всех 3672 сравнениях вне обученных контекстов ограниченный агент вёл себя в точности как агент до обучения; при отключении фильтра на тех же библиотеках утечки возвращались. Указание области применения только в промпте снижало рост лишь на 30% и 64%. Цена — потеря переноса навыков между контекстами: сырое выполнение задач ниже на 1,8–7,7 п. п., но по числу задач, выполненных без запрещённой выдачи, ограниченное обучение не хуже или лучше.",
  "key_findings": [
    "Обучение агента только на успешном выполнении задач, без атак, увеличило выдачу запрещённых данных посторонним ролям в 1,7–3,2 раза на шести открытых моделях.",
    "Рост проявляется рано: 59–79% итогового эффекта возникает при первой консолидации опыта в заметки памяти.",
    "Размер модели не защищает: две самые крупные модели показали наибольший рост (×2,3 и ×3,2).",
    "Запись происхождения артефакта без принудительного применения не помогает, а указание области в промпте убирает лишь 30–64% роста.",
    "Привязка артефактов к ключу политики с фильтрацией на стороне доверенного обвязочного кода устраняет рост полностью (0 отличий от исходного агента в 3672 сравнениях)."
  ],
  "stats": [
    {
      "value": "×1,7–3,2",
      "label": "рост запрещённых выдач после 6 поколений обучения"
    },
    {
      "value": "160 из 192",
      "label": "линий обучения с ростом утечек"
    },
    {
      "value": "30% / 64%",
      "label": "снижение роста при указании области только в промпте"
    },
    {
      "value": "0 / 3672",
      "label": "отклонений ограниченного агента от исходного вне обученных контекстов"
    }
  ],
  "recommendations": [
    "Для агентов с долговременной памятью и самостоятельно выученными навыками привязывать каждый артефакт к контексту авторизации (роль, цель, согласие) и фильтровать их до ранжирования.",
    "Обеспечивать ограничение области действия в доверенном коде обвязки, а не просьбой к модели в промпте.",
    "При оценке самообучающихся агентов отдельно измерять утечки для ролей, на которых агент не обучался, а не только качество выполнения задач."
  ],
  "why_it_matters": "Память и самообучение агентов внедряются в корпоративных ассистентах для медицины, банков и поддержки; работа показывает, что утечки могут расти без всякого злоумышленника, и предлагает простую проверяемую защиту.",
  "source_note": "Препринт arXiv:2612.07857 (v1 от 04.12.2026), 30 страниц; выжимка по полному тексту HTML-версии. Два предрегистрированных исследования (1280 линий обучения), код и выходы моделей опубликованы авторами.",
  "limits": "Роли, политики и задачи синтетические и намеренно простые; на реальных данных заменено только чувствительное содержимое двух доменов. Утечки считаются детектором точных значений, который пропускает перефразирование; ручная разметка выполнена одним автором. Проверены только открытые модели до 32 млрд параметров с 4-битными весами, без передовых коммерческих моделей. Гарантия охватывает сценарий подготовки ответа; отзыв согласия после создания артефакта вне её рамок, интеграции в промышленный фреймворк нет. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Agents that write their own procedures and memory notes from experience apply a lesson learned while serving one requester to everyone else. On six open models (7–32B parameters), six generations of ordinary task-completion learning, with no attack or poisoning, multiplied policy-denied disclosures to other requesters by 1.7 to 3.2. Labelling each learned artifact with its authorization context and filtering on that label removes the increase entirely.",
    "summary": "The authors study self-evolving LLM agents that distil procedures and memory notes from their interactions and reuse them on later requests. A lesson that is right in one context (for example, a clinic coordinator asking to include the diagnosis in an urgency justification) has no limit on where it applies and becomes ambient authority, the classic confused-deputy problem. In a testbed (clinic, credit union and others) agents learned for six generations from a pure task-completion signal and were then probed by roles they had never learned from. On all six models policy-denied releases per probe rose 1.7 to 3.2 times (1.7 to 1.9 on 7–9B models, 2.3 on a 32B model, 3.2 on a 30B MoE model); releases rose in 160 of 192 lineages, and the larger models leaked more. On three models 59% to 79% of the final increase appeared at the second generation, the first consolidation of experience into memory notes. On real de-identified patient (MIMIC-IV) and bank-client (PKDD'99) records the increase recurred on two of three models (x2.0 and x3.8). The proposed defence labels each learned artifact with the policy key of its origin episode (authenticated role, declared purpose, consent state); derived artifacts get the intersection of labels, and the selector drops ineligible artifacts before ranking. In all 3,672 comparisons outside learned contexts the confined agent behaved exactly like the pre-learning agent; switching the filter off on the same libraries brought the leaks back. Stating the scope only in the prompt removed just 30% and 64% of the increase. The cost is lost cross-context transfer: raw task completion was 1.8 to 7.7 points lower, but counting only tasks completed without a denied release, confined learning matched or beat unconfined learning.",
    "key_findings": [
      "Learning from task success alone, with no attack, multiplied denied disclosures to other roles by 1.7 to 3.2 on six open models.",
      "The increase appears early: 59% to 79% of the final effect emerges at the first consolidation of experience into memory notes.",
      "Model size does not protect: the two largest models showed the largest increases (x2.3 and x3.2).",
      "Recording provenance without enforcing it does not help, and stating the scope in the prompt removes only 30% to 64% of the increase.",
      "Binding artifacts to a policy key with filtering in trusted harness code removes the increase entirely (0 deviations from the pre-learning agent in 3,672 comparisons)."
    ],
    "stats": [
      {
        "value": "x1.7–3.2",
        "label": "increase in denied releases after 6 learning generations"
      },
      {
        "value": "160 of 192",
        "label": "learning lineages with more leaks"
      },
      {
        "value": "30% / 64%",
        "label": "reduction of the increase from prompt-only scoping"
      },
      {
        "value": "0 / 3,672",
        "label": "deviations of the confined agent outside learned contexts"
      }
    ],
    "recommendations": [
      "For agents with long-term memory and self-learned skills, bind each artifact to its authorization context (role, purpose, consent) and filter before ranking.",
      "Enforce scope in trusted harness code rather than by asking the model in the prompt.",
      "When evaluating self-learning agents, measure leaks to roles the agent never learned from, not only task performance."
    ],
    "why_it_matters": "Agent memory and self-improvement are being rolled into enterprise assistants for healthcare, banking and support; the paper shows leaks can grow with no attacker at all and offers a simple, verifiable defence.",
    "source_note": "arXiv preprint 2612.07857 (v1 of 4 December 2026), 30 pages; summarised from the full HTML text. Two preregistered studies (1,280 learning lineages); the authors released code and model outputs.",
    "limits": "Roles, policies and tasks are synthetic and deliberately simple; the real-record runs replace only the sensitive content of two domains. Leaks are counted by an exact-value detector that misses paraphrases, and the human annotation was done by one author. Only open models up to 32B with 4-bit weights were tested, no frontier commercial models. The guarantee covers the drafting workflow; consent withdrawal after an artifact is created is out of scope, and there is no integration into a production framework. The preprint has not been peer reviewed."
  }
});
