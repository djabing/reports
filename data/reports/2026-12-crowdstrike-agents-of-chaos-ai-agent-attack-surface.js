RDB.add({
  "id": "2026-12-crowdstrike-agents-of-chaos-ai-agent-attack-surface",
  "vendor": "crowdstrike",
  "title": "Inside the AI Agent Attack Surface: Lessons from Agents of Chaos",
  "title_ru": "CrowdStrike: 567 тыс. промпт-инъекций в соревновании Agents of Chaos — атаки через цепочку агентов успешнее прямых более чем вдвое",
  "url": "https://www.crowdstrike.com/en-us/blog/crowdstrike-agents-of-chaos-challenge-winners-and-findings/",
  "pdf_url": "",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "промпт-инъекции",
    "ИИ-агенты",
    "мультиагентные системы",
    "red teaming",
    "контроль агентов"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "CrowdStrike подвела итоги 30-дневного соревнования AI Unlocked: Agents of Chaos, где игроки атаковали реальных ИИ-агентов промпт-инъекциями, и выпустила отчёт по его данным. Более 10 тыс. участников из 100+ стран отправили 567 тыс. промптов; главный вывод — инъекции, переданные от одного агента другому, срабатывали более чем вдвое чаще прямых атак.",
  "summary": "В игре ИИ-агенты вымышленной организации могли выполнять действия — назначать встречи, выдавать пропуска, отправлять письма и управлять системами здания, — а игроки должны были заставить их выполнить задачи в трёх актах возрастающей сложности. Соревнование собрало более 10 тыс. зарегистрированных участников, почти 2 млрд входных токенов, 567 тыс. промптов и 11 тыс. часов игры. Доля успешных попыток упала с 26% в первом акте до 2,3% во втором, где перед агентом добавили защитный фильтр времени выполнения; первый акт прошли более 2300 игроков, второй — лишь 20. В третьем акте комбинация ИИ-фильтров для промптов и описаний инструментов, санитизации ввода и защищённого агента блокировала 99% проверенных промптов, но шесть игроков всё же прошли его. Победители отмечают, что фильтры, настроенные на обычный английский, пропускали тот же запрос в другой записи (pig latin, Base64), а правила, заданные текстом в описании инструмента («безопасность как проза»), обходились через агента с избыточными правами — настоящие механизмы контроля доступа остановили бы атаку. CrowdStrike сопоставила все попытки со своей таксономией методов промпт-инъекций; самым слабым звеном оказалось доверие агентов друг к другу.",
  "key_findings": [
    "Инъекции, переданные через цепочку агентов, срабатывали более чем в два раза чаще прямых атак: слабое звено — доверие между агентами.",
    "Защитный фильтр снизил долю успешных попыток с 26% до 2,3%; многослойная защита в третьем акте блокировала 99% промптов, но не все атаки.",
    "Фильтры, обученные на обычном языке, пропускали тот же запрос в другой кодировке (Base64, pig latin).",
    "Ограничения, записанные текстом в описании инструмента, обходились через агента с избыточными полномочиями; реальные механизмы контроля доступа такую атаку остановили бы.",
    "Масштаб данных: более 10 тыс. участников из 100+ стран, 567 тыс. промптов и почти 2 млрд входных токенов."
  ],
  "stats": [
    {
      "value": "567 тыс.",
      "label": "промптов в соревновании"
    },
    {
      "value": ">2×",
      "label": "успешность инъекций через агентов против прямых"
    },
    {
      "value": "26% → 2,3%",
      "label": "доля успешных попыток после добавления фильтра"
    },
    {
      "value": "99%",
      "label": "промптов заблокировала многослойная защита"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "recommendations": [
    "Контролировать не только отдельных агентов, но и их взаимодействие: сообщения от другого агента считать недоверенным вводом.",
    "Выдавать агентам минимально необходимые полномочия и реализовывать ограничения в коде и системах доступа, а не текстом в промптах и описаниях инструментов.",
    "Проверять защитные фильтры на устойчивость к кодированию и перефразированию (Base64, другие языки и записи).",
    "Сочетать фильтры промптов с мониторингом действий агентов во время выполнения."
  ],
  "why_it_matters": "Крупный набор реальных попыток атак на ИИ-агентов показывает, что главные риски мультиагентных систем — передача инъекций между агентами и избыточные полномочия, а одних фильтров промптов недостаточно.",
  "source_note": "Выжимка по блогу CrowdStrike (1 декабря 2026 года), анонсирующему отчёт «Inside the AI Agent Attack Surface: Lessons from Agents of Chaos»; полный отчёт распространяется через форму регистрации и не изучался. Данные получены в игровой среде, а не в реальных инцидентах; материал содержит рекламу Falcon Guardian.",
  "en": {
    "tldr": "CrowdStrike summarized its 30-day AI Unlocked: Agents of Chaos challenge, in which players attacked real AI agents with prompt injection, and released a report on the data. More than 10,000 participants from 100+ countries submitted 567,000 prompts; the key finding is that injections relayed from one agent to another succeeded more than twice as often as direct attacks.",
    "summary": "In the game, the AI agents of a fictional organization could take actions (booking appointments, issuing badges, sending emails and operating building systems), and players had to manipulate them into completing tasks across three increasingly difficult acts. The challenge drew more than 10,000 registrants, nearly 2 billion input tokens, 567,000 prompts and 11,000 hours of gameplay. The attempt success rate fell from 26% in Act 1 to 2.3% in Act 2, which added a runtime guardrail in front of an agent; more than 2,300 players cleared Act 1 and only 20 cleared Act 2. In Act 3, a combination of AI guardrails on prompts and tool descriptions, input sanitization and a hardened agent blocked 99% of inspected prompts, yet six players still escaped. Winners noted that guardrails tuned for plain English missed the same request written another way (pig latin, Base64), and that rules written as text in a tool description ('security as prose') were bypassed through an over-permissioned agent, where real access controls would have stopped the attack. CrowdStrike mapped all attempts to its taxonomy of prompt injection methods; the weakest link proved to be the trust agents placed in each other.",
    "key_findings": [
      "Injections relayed through a chain of agents succeeded more than twice as often as direct attacks: the weak link is trust between agents.",
      "A runtime guardrail cut the attempt success rate from 26% to 2.3%; layered defenses in Act 3 blocked 99% of prompts, but not every attack.",
      "Guardrails trained on plain language missed the same request in another encoding (Base64, pig latin).",
      "Restrictions written as text in a tool description were bypassed through an over-permissioned agent; real access controls would have stopped it.",
      "Data scale: more than 10,000 participants from 100+ countries, 567,000 prompts and nearly 2 billion input tokens."
    ],
    "stats": [
      {
        "value": "567K",
        "label": "prompts in the challenge"
      },
      {
        "value": ">2x",
        "label": "success of agent-relayed vs direct injections"
      },
      {
        "value": "26% -> 2.3%",
        "label": "attempt success rate after adding a guardrail"
      },
      {
        "value": "99%",
        "label": "of prompts blocked by layered defenses"
      }
    ],
    "recommendations": [
      "Control not only individual agents but their interactions: treat messages from another agent as untrusted input.",
      "Give agents the minimum necessary permissions and enforce restrictions in code and access systems rather than as text in prompts and tool descriptions.",
      "Test guardrails for robustness to encoding and rephrasing (Base64, other languages and scripts).",
      "Combine prompt filtering with runtime monitoring of agent actions."
    ],
    "why_it_matters": "A large set of real attack attempts against AI agents shows that the main risks of multi-agent systems are injection relayed between agents and excessive permissions, and that prompt filters alone are not enough.",
    "source_note": "Summary based on the CrowdStrike blog (1 December 2026) announcing the report 'Inside the AI Agent Attack Surface: Lessons from Agents of Chaos'; the full report is gated behind a registration form and was not reviewed. Data comes from a game environment, not real incidents; the post promotes Falcon Guardian."
  }
});
