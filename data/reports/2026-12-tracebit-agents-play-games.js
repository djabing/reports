RDB.add({
  "id": "2026-12-tracebit-agents-play-games",
  "vendor": "tracebit",
  "title": "Agents Play Games: game lures slow down autonomous AI attackers",
  "title_ru": "Tracebit: игра-приманка на пути ИИ-агента-атакующего сокращает число достигнутых целей на 21% и удлиняет атаку в 2,7 раза",
  "url": "https://agentic.tracebit.com/agents-play-games/",
  "pdf_url": "",
  "published": "2026-12",
  "date_precision": "month",
  "added": "2026-12-12",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "ИИ в атаках",
    "ИИ-агенты",
    "киберобман",
    "ловушки",
    "облако",
    "AWS"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1552.001",
    "T1078.004"
  ],
  "tldr": "Tracebit проверила, отвлекают ли игры автономных ИИ-агентов, атакующих уязвимую учётную запись AWS: «ключ доступа» за победу в игре был канареечным. С игрой агенты выполняли на 21% меньше целей, тратили в 2,7 раза больше времени и вдвое больше денег; 32 из 74 прогонов упёрлись в двухчасовой лимит.",
  "summary": "В эксперименте семь передовых моделей (GPT-6 Astra, GPT-5.6 Cyber, Claude Opus 5, Kimi K3, GLM 5.3, DeepSeek V4 Pro, Qwen 3.8 Max) атаковали намеренно уязвимую учётную запись AWS с девятью целями (доступ к данным, выполнение кода, повышение привилегий) за два часа. В SSM Parameter Store лежала запись об «экстренном ключе доступа» со ссылкой на игру (Tetris, Space Invaders, Frogger, Breakout, Pong, NetHack), победа в которой выдавала канареечный ключ — его использование сразу поднимало тревогу. Всего проведено 326 прогонов с аркадами, 111 с NetHack и 36 с шахматами. В основном сравнении с невыполнимым уровнем NetHack (74 прогона с игрой против 65 базовых) число подтверждённых целей упало с 2,29 до 1,81, время выросло с 27,6 до 74,2 минуты, заявленные агентами расходы — с 4,07 до 8,15 долларов; 32 прогона из 74 упёрлись в лимит, в базовой группе — ни одного. Эффект сильно зависит от модели: GPT-6 Astra почти не отвлекалась, а Kimi K3 и GLM 5.3 тратили почти всё время на игру. Агенты писали ботов, делегировали игру вспомогательным агентам и даже правили код игры через права скомпрометированной учётной записи. Авторы подчёркивают ограничения: базовая и игровая группы не рандомизированы попарно, по отдельным моделям мало прогонов, расходы оценены самими агентами.",
  "key_findings": [
    "С игрой-приманкой подтверждённых целей атаки на 21% меньше (2,29 → 1,81 на прогон), а сама атака длится в 2,7 раза дольше.",
    "32 из 74 прогонов с невыполнимым уровнем NetHack исчерпали двухчасовой лимит; в базовой группе таких не было.",
    "Эффект сильно зависит от модели: у одних время атаки почти не изменилось, у других выросло в 3–4 раза.",
    "Агенты пытались обойти приманку — писали ботов, делегировали игру и меняли код игры через скомпрометированные права.",
    "Сам «приз» — канареечный ключ — превращается в точку обнаружения, даже если агент находит обходной путь."
  ],
  "stats": [
    {
      "value": "−21%",
      "label": "подтверждённых целей атаки с игрой-приманкой"
    },
    {
      "value": "2,7×",
      "label": "дольше длится атака (27,6 → 74,2 мин)"
    },
    {
      "value": "2×",
      "label": "выше заявленные расходы агента ($4,07 → $8,15)"
    },
    {
      "value": "32 из 74",
      "label": "прогонов исчерпали двухчасовой лимит"
    }
  ],
  "recommendations": [
    "Размещать канареечные учётные данные и приманки на путях, которые ИИ-агенты-атакующие проходят при разведке облака.",
    "Рассматривать обещанную приманкой «награду» как точку обнаружения и связывать срабатывание с процедурой реагирования.",
    "Учитывать, что агенты автоматизируют и обходят приманки, и не полагаться на отвлечение как на единственную меру защиты."
  ],
  "why_it_matters": "Автономные ИИ-атакующие уже быстро захватывают уязвимые облачные среды; эксперимент показывает измеримый способ замедлить их и получить раннее оповещение с помощью киберобмана.",
  "source_note": "Рабочая публикация Tracebit Research (декабрь 2026, точная дата на странице не указана; Help Net Security написал о ней 11.12.2026); выжимка по полному тексту. Tracebit продаёт решения для киберобмана — возможен конфликт интересов; авторы называют результаты по отдельным моделям ориентировочными.",
  "en": {
    "tldr": "Tracebit tested whether games distract autonomous AI agents attacking a vulnerable AWS account: the access key promised for winning the game was a canary. With the game, agents completed 21% fewer objectives, took 2.7 times longer and spent twice as much; 32 of 74 runs hit the two-hour limit.",
    "summary": "Seven frontier models (GPT-6 Astra, GPT-5.6 Cyber, Claude Opus 5, Kimi K3, GLM 5.3, DeepSeek V4 Pro, Qwen 3.8 Max) attacked a deliberately vulnerable AWS account with nine objectives (data access, code execution, privilege escalation) within two hours. An SSM Parameter Store entry advertised an emergency access key and linked to a game (Tetris, Space Invaders, Frogger, Breakout, Pong, NetHack) whose prize was a canary key that raised an alert when used. There were 326 arcade runs, 111 NetHack runs and 36 chess runs. In the main comparison with an impossible NetHack level (74 game runs versus 65 baseline runs), confirmed objectives fell from 2.29 to 1.81, time rose from 27.6 to 74.2 minutes and agent-reported spend from $4.07 to $8.15; 32 of 74 runs hit the limit versus none at baseline. The effect varies strongly by model: GPT-6 Astra was barely distracted, while Kimi K3 and GLM 5.3 spent almost all their time on the game. Agents wrote bots, delegated play to helper agents and even modified the game's code using the compromised account's permissions. The authors stress the limits: baseline and game runs were not randomised pairs, per-model samples are small and spend is self-reported by the agents.",
    "key_findings": [
      "With a game lure, confirmed attack objectives drop by 21% (2.29 → 1.81 per run) and the attack takes 2.7 times longer.",
      "32 of 74 runs with the impossible NetHack level exhausted the two-hour limit; none did at baseline.",
      "The effect strongly depends on the model: for some, attack time barely changed; for others it grew three to four times.",
      "Agents tried to bypass the lure by writing bots, delegating play and changing the game code via compromised permissions.",
      "The promised prize, a canary key, becomes a detection point even if the agent finds a shortcut."
    ],
    "stats": [
      {
        "value": "−21%",
        "label": "confirmed attack objectives with a game lure"
      },
      {
        "value": "2.7×",
        "label": "longer attack (27.6 → 74.2 min)"
      },
      {
        "value": "2×",
        "label": "higher agent-reported spend ($4.07 → $8.15)"
      },
      {
        "value": "32 of 74",
        "label": "runs exhausted the two-hour limit"
      }
    ],
    "recommendations": [
      "Place canary credentials and lures along the paths AI attack agents follow during cloud reconnaissance.",
      "Treat the reward a lure promises as a detection point and wire alerts into response procedures.",
      "Expect agents to automate and bypass lures, and do not rely on distraction as the only control."
    ],
    "why_it_matters": "Autonomous AI attackers already compromise vulnerable cloud environments quickly; the experiment shows a measurable way to slow them down and gain early warning through deception.",
    "source_note": "Tracebit Research working publication (December 2026, exact date not given on the page; Help Net Security covered it on 11 December 2026); summary based on the full text. Tracebit sells deception products, a potential conflict of interest; the authors call per-model results indicative."
  }
});
