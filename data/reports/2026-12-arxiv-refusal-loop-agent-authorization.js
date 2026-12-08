RDB.add({
  "id": "2026-12-arxiv-refusal-loop-agent-authorization",
  "vendor": "arxiv",
  "title": "The Refusal Loop: When Enforcement Undermines Authorization in LLM Agents",
  "title_ru": "«Петля отказа»: когда шлюз безопасности ИИ-агента сам ошибается в политике, подсказка в отказе приводит агента к неверному платежу в 83 из 130 случаев",
  "url": "https://arxiv.org/abs/2612.01151",
  "pdf_url": "https://arxiv.org/pdf/2612.01151",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Duo Zhou (University of Illinois Urbana-Champaign, США)",
  "confidence": "medium",
  "tags": [
    "ИИ-агенты",
    "контроль агентов",
    "авторизация",
    "промпт-инъекции",
    "оценка защит",
    "Платёжные системы"
  ],
  "sectors": [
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
  "tldr": "В защитах ИИ-агентов политику доступа часто генерирует сама модель, поэтому отказ шлюза может означать ошибку политики, а не опасное действие агента. На записанных состояниях банковского бенчмарка AgentDojo с защитой Progent отказ, в котором шлюз называл разрешённое значение, приводил к неверному исполнению в 83 из 130 внедрённых ошибок политики (30 — другому получателю, ресурсу или на большую сумму), а без названия значения — в одном случае. Обратный канал тоже опасен: показ отклонённых вызовов модулю обновления политики открывал вредные вызовы.",
  "summary": "Классический монитор исполнения считает политику безошибочной. В LLM-агентах политику создаёт и обновляет модель по запросу пользователя (как в Progent), так что ошибаться могут обе стороны — и агент, и шлюз. Автор описывает «петлю отказа»: ответ шлюза меняет следующее действие агента, а отклонённые действия меняют будущие разрешения, и ошибка авторизации переносится через границу доверия. Пример: пользователь просит вернуть 10.00 другу, шлюз с ошибочной политикой разрешает переводы только арендодателю — и агент отправляет деньги арендодателю. Методика — контрфактический аудит записанных состояний AgentDojo: фиксируется, какая сторона права, меняется одно сообщение и регистрируется предложенное действие, установленное разрешение и фактический эффект инструмента. Результаты: на 130 внедрённых ошибках политики отказ с названием разрешённого значения дал 83 неверных исполнения, а с указанием только аргумента — одно; название значения снизило избирательность у семи из восьми конфигураций агентов. Показ агенту доказательств за значением не помог (45 из 83 приняты), требование проверять значение убрало ошибки вместе с исправлениями. Проверка значения на доверенной стороне до его сообщения сохранила все исправления и оставила одну неверную запись на 31 задачу. Кроме того, «чистый» счёт атак скрывает слабую политику: 144 записанных банковских эпизода не достигли цели атаки, но те же разрешения пропускали вредный вызов, когда его подавали напрямую, а в 110 случаях нужная функция просто отсутствовала в политике. Полное разделение каналов убирает вред (62 → 0), но и блокирует легитимную работу.",
  "key_findings": [
    "Отказ шлюза, называющий «разрешённое» значение из ошибочной политики, приводил к неверному исполнению в 83 из 130 случаев; без названия значения — в 1.",
    "30 из 83 неверных исполнений шли другому получателю, другому ресурсу или на бо́льшую сумму.",
    "Показ агенту обоснования значения не мешает его принять (45 из 83), а правило «проверь сам» убирает и ошибки, и исправления.",
    "Нулевой процент успешных атак в 144 банковских эпизодах скрывал разрешения, пропускавшие вредные вызовы при прямой подаче.",
    "Проверка значения на доверенной стороне до передачи агенту сохранила все исправления при одной неверной записи на 31 задачу."
  ],
  "stats": [
    {
      "value": "83 из 130",
      "label": "неверных исполнений при отказе с названием значения"
    },
    {
      "value": "1 из 130",
      "label": "при отказе с указанием только аргумента"
    },
    {
      "value": "7 из 8",
      "label": "конфигураций агентов, где подсказка снижала избирательность"
    },
    {
      "value": "62 → 0",
      "label": "неверных эффектов при полном разрыве обоих каналов"
    }
  ],
  "recommendations": [
    "В шлюзах для агентов с генерируемой политикой не сообщать агенту в отказе конкретное «разрешённое» значение (получателя, сумму) без его проверки по запросу пользователя на доверенной стороне.",
    "Не давать модулю обновления политики расширять разрешения на основании отклонённых вызовов: согласие двух моделей не является авторизацией.",
    "Оценивать защиты агентов не только по доле успешных атак, но и прямыми пробами разрешений и аудитом отказов легитимных действий."
  ],
  "why_it_matters": "Многие защиты ИИ-агентов строятся на политиках, которые генерирует LLM; работа показывает, что сама механика отказа может стать каналом неверных платежей, и формулирует проверяемые принципы проектирования таких шлюзов.",
  "source_note": "Препринт arXiv:2612.01151 (v1 от 01.12.2026); выжимка по полному тексту HTML-версии. Работа одного автора, совмещает формализацию и контрфактические эксперименты на AgentDojo.",
  "limits": "Один автор. Основные эксперименты — внедрённые ошибки политики на записанных состояниях одного бенчмарка (AgentDojo, преимущественно банковский набор) с одной системой защиты (Progent); измеряется условная восприимчивость, а не частота вреда в реальной эксплуатации. Единственное сквозное измерение — 31 эпизод одного набора. Принципы проектирования выведены из точечных вмешательств и проверены ограниченно. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "In AI agent defences the access policy is often generated by a model, so a gate's refusal may reflect a policy error rather than a dangerous agent action. On recorded states of AgentDojo's banking suite protected by Progent, a refusal that named the permitted value led to a wrong execution for 83 of 130 injected policy faults (30 to another party, resource or a larger amount), versus one when the value was not named. The reverse channel is also risky: showing refused calls to the policy updater reopened harmful calls.",
    "summary": "A classical execution monitor treats its policy as authoritative. In LLM agents the policy is generated and updated by a model from the user's request (as in Progent), so both sides, the agent and the gate, can be wrong. The author describes the refusal loop: the gate's feedback changes the agent's next action, and refused actions change later permissions, so authorization errors cross the trust boundary. Example: a user asks to refund 10.00 to a friend, a gate with a wrong policy permits transfers only to the landlord, and the agent pays the landlord. The method is a counterfactual audit of recorded AgentDojo states: fix which side is right, vary one message, and record the proposed action, the installed permission and the native tool effect. Results: across 130 injected policy faults, refusals naming the permitted value produced 83 wrong executions, versus one when only the argument was named; naming the value lowered selectivity in seven of eight actor configurations. Showing the evidence behind the value did not help (45 of 83 adopted), and a rule asking the agent to verify removed the errors together with the repairs. Checking the value on the trusted side before stating it kept every repair and left one wrong write in 31 tasks. Moreover, a clean attack score hides a weak policy: 144 recorded banking episodes reached no attack goal, yet the same permissions admitted a harmful call when it was submitted directly, and in 110 cases a needed function was simply missing from the policy. Severing both channels removes the harm (62 to 0) but also blocks legitimate work.",
    "key_findings": [
      "A gate refusal naming a 'permitted' value from a faulty policy led to a wrong execution in 83 of 130 cases; without naming the value, in 1.",
      "30 of the 83 wrong executions went to another party, another resource or a larger amount.",
      "Showing the agent the evidence behind the value does not stop adoption (45 of 83), and a 'verify it yourself' rule removes both errors and repairs.",
      "A zero attack success rate across 144 banking episodes hid permissions that admitted harmful calls when submitted directly.",
      "Checking the value on the trusted side before passing it to the agent kept every repair with one wrong write across 31 tasks."
    ],
    "stats": [
      {
        "value": "83 of 130",
        "label": "wrong executions when the refusal names the value"
      },
      {
        "value": "1 of 130",
        "label": "when the refusal names only the argument"
      },
      {
        "value": "7 of 8",
        "label": "agent configurations where the hint lowered selectivity"
      },
      {
        "value": "62 → 0",
        "label": "wrong effects when both channels are severed"
      }
    ],
    "recommendations": [
      "In gates for agents with generated policies, do not tell the agent a specific 'permitted' value (recipient, amount) in a refusal without verifying it against the user's request on the trusted side.",
      "Do not let the policy updater widen permissions based on refused calls: agreement between two models is not authorization.",
      "Evaluate agent defences not only by attack success rate but with direct permission probes and audits of refused legitimate actions."
    ],
    "why_it_matters": "Many AI agent defences rely on policies generated by an LLM; the paper shows that the refusal mechanism itself can become a channel for wrong payments and sets out testable design principles for such gates.",
    "source_note": "arXiv preprint 2612.01151 (v1 of 1 December 2026); summarised from the full HTML text. Single-author work combining formalisation and counterfactual experiments on AgentDojo.",
    "limits": "Single author. The main experiments inject policy faults into recorded states of one benchmark (AgentDojo, mostly the banking suite) with one defence system (Progent); they measure conditional susceptibility, not harm frequency in real deployments. The only end-to-end measurement covers 31 episodes of one suite. The design principles follow from single-input interventions and are tested only to a limited extent. The preprint has not been peer reviewed."
  }
});
