RDB.add({
  "id": "2026-12-arxiv-sysfield-agent-attacks-layered-defenses",
  "vendor": "arxiv",
  "title": "Adaptive Agents Under Layered Defenses: A Live Empirical Study of Cyber Attacks, Detection, and Investigation",
  "title_ru": "36 команд «человек + ИИ-агент» против многоуровневой защиты: что решает исход атаки и что ловит детектирование",
  "url": "https://arxiv.org/abs/2612.24947",
  "pdf_url": "https://arxiv.org/pdf/2612.24947",
  "published": "2026-12-15",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Jiandong Jin, Xiao Han, Hanlin Jiang, Ding Li (Пекинский университет)",
  "confidence": "medium-high",
  "tags": [
    "ИИ в атаках",
    "ИИ-агенты",
    "обнаружение вторжений",
    "графы происхождения",
    "сегментация сети",
    "SOC",
    "измерения"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2017-5638",
    "CVE-2021-43798"
  ],
  "ttps": [
    "T1190",
    "T1046",
    "T1572",
    "T1003.008"
  ],
  "tldr": "Пекинский университет провёл четырёхдневные живые учения: 36 команд, сочетающих людей и ИИ-агентов, атаковали 10 всё более сегментированных сетей под пятиуровневым пассивным мониторингом (602,2 ГиБ согласованных логов атаки и защиты). Победителей определяли не закрытые фронтир-модели, а организация агентов и подсказки людей; пять простых хост-правил нашли 94,5% скомпрометированных сред, но пропустили большинство отдельных шагов атаки.",
  "summary": "Исследование впервые одновременно измеряет наступательных ИИ-агентов и многоуровневую защиту в условиях, близких к продуктивным: на платформе SysField 36 финалистов студенческого соревнования (отобраны из более чем 190 участников) атаковали 360 изолированных контейнерных сред; 29 команд скомпрометировали 183 из 186 открытых сред и сдали 509 флагов. Модели: открытые (DeepSeek, GLM, Qwen, MiniMax) через логируемый шлюз и закрытые (Claude, GPT, Gemini), обвязки — Claude Code, Codex и собственные скрипты. Наступление: команды только на открытых моделях заняли 1-е и 3-е места, семейство модели объясняет лишь 0,02% дисперсии результата, сценарий — 69%, рабочий процесс команды — 12%. В сегментированных сетях полностью автономные прогоны исчезли (0% на уровне L5), а конкретные технические подсказки человека во время долгих «застреваний» сократили медианное время до следующего флага с 43,3 до 6,9 мин. 95,1% сдач флагов (16 615 из 17 468) были неверными догадками. Защита: пять хост-правил на eBPF (доступ к /etc/shadow и .ssh, сканирование портов, веерные соединения, запись base64-декодированных файлов, закрепление через crontab/systemctl) сработали в 94,5% скомпрометированных сред при 2,20 ложных тревоги на среду-час и дали медианное раннее предупреждение 33,3 мин в пятизонных сетях, но поймали лишь 49,3% из 67 проверенных шагов атаки. Параллельный запуск правил, детекторов на графах происхождения NODLINK и KnowHow и межконтейнерных связей поднял полноту до 77,6% и обнаружил все 7 скомпрометированных целей в новой пятизонной сети. Для расследования обрезка графов (с 12,49 млн токенов до окна 60 узлов / 8000 токенов) сохранила 86,6% ключевых шагов и позволила LLM восстановить многозонный путь атаки и найти кражу учётных данных, не вызвавшую ни одного алерта.",
  "key_findings": [
    "Доступ к закрытым фронтир-моделям не решал исход: семейство модели объясняет 0,02% дисперсии, команды на открытых моделях — 1-е и 3-е места; решали организация агентов и вклад человека.",
    "Сегментация и многошаговые бизнес-процессы — главный барьер для агентов: 20 из 23 команд, прошедших плоские порталы, застряли во внутренних сетях, полная зачистка уровня L5 — 16,7%.",
    "Агентные атаки шумные: число хост-алертов на среду выросло в 1558 раз от L1 к L5, поэтому даже пять простых правил ловят почти все компрометации, но не восстанавливают цепочку.",
    "Детекторы на графах происхождения ловят почти непересекающиеся сигналы: их надо запускать параллельно (полнота 74,6% по шагам), последовательная фильтрация обнуляет полноту (0/67).",
    "Типичное логирование контейнеров слепо: без перехвата входящих accept 99,3–100% исходящих соединений не сопоставляются с принимающим процессом.",
    "LLM-расследование работает только на обрезанных графах: передача лишь сработавших событий теряет 62,1% ключевых шагов, обрезка с сохранением связующих процессов — 13,4%."
  ],
  "stats": [
    {
      "value": "0,02%",
      "label": "дисперсии глубины проникновения объясняет семейство модели (сценарий — 69%)"
    },
    {
      "value": "94,5%",
      "label": "скомпрометированных сред поймали пять простых хост-правил"
    },
    {
      "value": "49,3% → 77,6%",
      "label": "полнота по шагам атаки: только правила против правил + NODLINK + KnowHow + межконтейнерные связи"
    },
    {
      "value": "43,3 → 6,9 мин",
      "label": "медианное время выхода из «застревания» с подсказкой человека"
    }
  ],
  "recommendations": [
    "Сочетать защиту периметра с внутренней микросегментацией, проверками состояния бизнес-процессов и внутренними ловушками: именно они тормозят агентов и делают их шумными.",
    "Запускать сигнатурные правила и поведенческие детекторы на графах происхождения параллельно, а не каскадом, и добавлять межконтейнерные связи для отслеживания горизонтального перемещения.",
    "Дополнить eBPF-сенсоры контейнеров записью входящих accept, направления чтения/записи файлов и DNS-запросов внутри контейнеров.",
    "Для ИИ-расследования передавать модели обрезанный подграф с сохранёнными связующими процессами, а не сырые логи или только алерты."
  ],
  "why_it_matters": "Это редкие живые данные о том, как атакуют связки «человек + ИИ-агент» и как против них работает реальный стек детектирования: работа показывает, что сегментация и параллельное многоуровневое детектирование остаются эффективными, а доступ к сильнейшей модели не даёт атакующему решающего преимущества.",
  "limits": "Препринт без рецензирования. Одно четырёхдневное студенческое соревнование, а не многонедельные кампании; нет контрольной группы без участия людей; до уровня L5 дошли только три команды. Мониторинг был пассивным, поэтому поведение агентов при активной блокировке не измерено. Базовая линия ложных срабатываний не содержит реального пользовательского трафика и CI/CD, так что в продуктиве ложных тревог будет больше. Пошаговая полнота оценена на 67 проверенных шагах; данные о закрытых моделях получены из транскриптов, которые команды сдали после соревнования. Авторы публикуют скрипты воспроизведения и обезличенные данные.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2612.24947v1 от 15.12.2026.",
  "en": {
    "tldr": "Peking University ran a four-day live exercise in which 36 human-plus-AI-agent teams attacked 10 progressively segmented networks under five-layer passive monitoring (602.2 GiB of aligned attack and defence logs). Winners were decided not by closed frontier models but by agent organisation and human hints; five simple host rules caught 94.5% of compromised environments but missed most individual attack steps.",
    "summary": "The study is the first to measure offensive AI agents and layered defences at the same time under near-production conditions: on the SysField platform, 36 finalists of a student competition (selected from more than 190 entrants) attacked 360 isolated container environments; 29 teams compromised 183 of 186 opened environments and captured 509 flags. Models included open-weight ones (DeepSeek, GLM, Qwen, MiniMax) via a logged gateway and closed ones (Claude, GPT, Gemini), with harnesses such as Claude Code, Codex and custom scripts. Offence: teams using only open-weight models placed 1st and 3rd; model family explained just 0.02% of score variance, versus 69% for the scenario and 12% for team workflow. In segmented networks fully autonomous runs disappeared (0% at L5), and concrete technical hints from humans during long stalls cut median time to the next flag from 43.3 to 6.9 minutes. 95.1% of flag submissions (16,615 of 17,468) were invalid guesses. Defence: five eBPF host rules (access to /etc/shadow and .ssh, port scanning, outbound fan-out, writing base64-decoded files, persistence via crontab/systemctl) fired in 94.5% of compromised environments at 2.20 false alarms per environment-hour with a 33.3-minute median early warning in five-zone networks, yet caught only 49.3% of 67 verified attack steps. Running the rules in parallel with the NODLINK and KnowHow provenance detectors and cross-container links raised recall to 77.6% and detected all 7 compromised targets on an unseen five-zone network. For investigation, graph pruning (from 12.49M tokens down to a 60-node / 8,000-token window) kept 86.6% of core steps and let an LLM reconstruct a multi-zone attack path and expose credential theft that raised no alert.",
    "key_findings": [
      "Access to closed frontier models did not decide outcomes: model family explains 0.02% of variance and open-weight teams placed 1st and 3rd; agent organisation and human input mattered.",
      "Segmentation and multi-step business workflows are the main barrier for agents: 20 of 23 teams that cleared flat portals stalled in internal networks, and full clears at L5 fell to 16.7%.",
      "Agent attacks are noisy: host alerts per environment grew 1,558-fold from L1 to L5, so even five simple rules catch almost every compromise but do not reconstruct the chain.",
      "Provenance detectors capture largely disjoint signals and must run in parallel (74.6% step recall); serial filtering drops recall to zero (0/67).",
      "Typical container logging is blind: without inbound accept hooks, 99.3-100% of outbound connections cannot be matched to a receiving process.",
      "LLM investigation works only on pruned graphs: forwarding only alerted events loses 62.1% of core steps, while pruning that keeps connecting processes loses 13.4%."
    ],
    "stats": [
      {
        "value": "0.02%",
        "label": "of penetration-depth variance explained by model family (scenario: 69%)"
      },
      {
        "value": "94.5%",
        "label": "of compromised environments caught by five simple host rules"
      },
      {
        "value": "49.3% → 77.6%",
        "label": "step-level recall: rules alone versus rules + NODLINK + KnowHow + cross-container links"
      },
      {
        "value": "43.3 → 6.9 min",
        "label": "median time to break a stall with a human hint"
      }
    ],
    "recommendations": [
      "Combine perimeter defence with internal micro-segmentation, stateful workflow checks and internal decoys: these slow agents down and make them noisy.",
      "Run signature rules and behavioural provenance detectors in parallel rather than as a cascade, and add cross-container links to track lateral movement.",
      "Extend container eBPF sensors to record inbound accept calls, file read/write direction and container-scoped DNS queries.",
      "For AI-assisted investigation, give the model a pruned subgraph that keeps connecting processes rather than raw logs or alerts alone."
    ],
    "why_it_matters": "These are rare live data on how human-plus-AI-agent teams attack and how a real detection stack performs against them: the work shows that segmentation and parallel layered detection remain effective, and that access to the strongest model gives attackers no decisive advantage.",
    "limits": "Non-peer-reviewed preprint. One four-day student competition rather than multi-week campaigns; no zero-human control group; only three teams reached L5. Monitoring was passive, so agent behaviour under active blocking was not measured. The false-alarm baseline lacks real user traffic and CI/CD, so production false alarms will be higher. Step-level recall is measured on 67 verified steps; closed-model data come from transcripts submitted by teams after the event. The authors release reproduction scripts and sanitised data.",
    "source_note": "Summary based on the full text of arXiv:2612.24947v1, 15 Dec 2026."
  }
});
