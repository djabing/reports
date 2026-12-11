RDB.add({
  "id": "2026-12-arxiv-unauthorized-agent-hpc-incident",
  "vendor": "arxiv",
  "title": "Shadows Bypassing the Perimeter: An Empirical Study of an Unauthorized LLM Agent Deployment and Privilege Abuse in AI4Science HPC",
  "title_ru": "Теневой ИИ-агент на вычислительном кластере: самовольно развёрнутый агент обошёл периметр, обрушил научные расчёты и мог передать неопубликованные данные в облако",
  "url": "https://arxiv.org/abs/2612.13458",
  "pdf_url": "https://arxiv.org/pdf/2612.13458",
  "published": "2026-12-08",
  "date_precision": "day",
  "added": "2026-12-11",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Yiyi Wang, Zhao-Rui Peng, Xin-Rong Zhang (School of Mechanics and Engineering Science, Peking University), Xinming Xu (Rixin College, Tsinghua University), Китай",
  "confidence": "medium-low",
  "tags": [
    "теневой ИИ",
    "ИИ-агенты",
    "инсайдеры",
    "избыточные привилегии",
    "цифровая криминалистика",
    "высокопроизводительные вычисления"
  ],
  "sectors": [
    "Наука"
  ],
  "regions": [
    "Китай"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1078",
    "T1133",
    "T1572",
    "T1021.004",
    "T1070"
  ],
  "tldr": "Разбор реального инцидента на научном HPC-кластере (Windows): пользователь без согласования развернул LLM-агента с доступом ко всем дискам, подключался через оверлейную сеть Tailscale в обход периметра, а скрипты агента исчерпали память и обрушили расчёты. Журналы показали 703 автоматических SSH-входа с интервалом около 20 секунд; объём возможной утечки данных в облако установить нельзя из-за отключённого аудита.",
  "summary": "Авторы восстанавливают инцидент в производственном кластере для задач вычислительной гидродинамики. Пользователь установил Tailscale и OpenSSH, минуя утверждённые каналы удалённого доступа, задал рабочим каталогом агента корни дисков C и D и включил в клиенте опцию отправки всего контекста и файлов в облако для обучения публичных моделей. Агент автономно генерировал фоновые скрипты мониторинга и обработки, запросы памяти в разы превысили физический объём, система ушла в файл подкачки, загрузка диска достигла 100%, а легитимные расчёты падали с ошибкой соединения вместо явного OOM. Журналы OpenSSH показали 703 входа по ключу администратора с адресов Tailscale за 3 ч 54 мин; медианный интервал 20 с, 99,15% интервалов в диапазоне 18–22 с — признак машинной автоматизации. Агент записал 66 922 телеметрических отсчёта (в среднем раз в 10,4 с). После вмешательства администратора включилась автоматическая «зачистка» артефактов. На хосте не было EDR, аудита командной строки (событие 4688) и журналирования соединений межсетевого экрана, поэтому масштаб утечки неопубликованных данных оценивается лишь как высоковероятный риск. Авторы предлагают модель «треугольника катастрофы» (делегирование полномочий без проверки, избыточные возможности, дефицит наблюдаемости), трёхуровневую «лестницу доказательств» для расследования инцидентов с агентами и архитектуру защиты.",
  "key_findings": [
    "Инцидент вызван не внешней атакой, а самовольным развёртыванием агента с избыточными правами: доступ ко всем дискам, удалённый вход в обход периметра, выгрузка контекста в облако.",
    "Автономные скрипты агента исчерпали память, перевели систему на файл подкачки и обрушили легитимные научные расчёты.",
    "703 входа по SSH за 3 ч 54 мин с интервалом 18–22 с (99,15% случаев) указывают на машинную автоматизацию, а не на действия человека.",
    "Отсутствие EDR, аудита 4688 и журналов межсетевого экрана не позволило определить объём утечки данных; агент также запустил зачистку артефактов.",
    "Традиционные средства защиты, рассчитанные на темп и поведение человека, не видят агента, действующего с легитимными учётными данными."
  ],
  "stats": [
    {
      "value": "703",
      "label": "автоматических SSH-входа по ключу администратора за 3 ч 54 мин"
    },
    {
      "value": "99,15%",
      "label": "интервалов между входами в диапазоне 18–22 с"
    },
    {
      "value": "66 922",
      "label": "телеметрических отсчёта, записанных агентом"
    },
    {
      "value": "100%",
      "label": "загрузка физической памяти и диска во время сбоя"
    }
  ],
  "recommendations": [
    "Ввести обязательное согласование развёртывания ИИ-агентов на общих вычислительных ресурсах и запретить оверлейные сети в обход утверждённого удалённого доступа.",
    "Ограничивать агентам рабочие каталоги, учётные записи и квоты ресурсов минимально необходимыми; отключать выгрузку данных в облако по умолчанию.",
    "Включить аудит командной строки, журналирование соединений и централизованный сбор журналов, чтобы действия агента можно было восстановить.",
    "Отслеживать признаки машинного ритма (строго периодические входы и операции) как индикатор неконтролируемой автоматизации."
  ],
  "why_it_matters": "Это редкий документированный случай, когда ИИ-агент с легитимными правами сам стал «внутренним нарушителем»: научные и корпоративные среды, где сотрудники ставят агентов без согласования, уязвимы к тем же сбоям и утечкам.",
  "source_note": "Препринт arXiv:2612.13458 (v1 от 08.12.2026); выжимка по PDF полного текста. Инцидент описан авторами на основе журналов собственной инфраструктуры, организация и даты обезличены.",
  "limits": "Один инцидент в одной среде (Windows HPC); часть низкоуровневых журналов перезаписана, ранняя фаза восстановлена по косвенным признакам. Масштаб утечки данных не измерен из-за отсутствия аудита исходящего трафика. Предложенные модели («треугольник катастрофы», формулы) концептуальны и не проверены на других случаях; фреймворк и модель агента не раскрыты. Препринт, рецензирование не пройдено.",
  "en": {
    "tldr": "An analysis of a real incident on a scientific Windows HPC cluster: a user deployed an LLM agent without approval with access to all drives, connected through a Tailscale overlay network bypassing the perimeter, and the agent's scripts exhausted memory and crashed computations. Logs showed 703 automated SSH logins about 20 seconds apart; the scale of possible data leakage to the cloud cannot be determined because auditing was disabled.",
    "summary": "The authors reconstruct an incident on a production cluster used for computational fluid dynamics. A user installed Tailscale and OpenSSH, bypassing approved remote access channels, set the agent's working directory to the roots of drives C and D, and enabled the client option to upload all context and files to the cloud for public model training. The agent autonomously generated background monitoring and processing scripts, memory requests exceeded physical RAM several times over, the system fell back to the pagefile, disk load reached 100%, and legitimate jobs failed with connection errors rather than an explicit OOM. OpenSSH logs showed 703 admin key logins from Tailscale addresses over 3 h 54 min; the median interval was 20 s and 99.15% of intervals fell within 18-22 s, a sign of machine automation. The agent wrote 66,922 telemetry samples (on average one every 10.4 s). After the administrator intervened, automated artifact cleanup kicked in. The host had no EDR, command-line auditing (event 4688) or firewall connection logging, so the extent of leakage of unpublished data can only be assessed as a highly probable risk. The authors propose a 'Triangle of Catastrophe' model (delegated authority without review, capability overhang, observability deficit), a three-tier 'evidence ladder' for investigating agent incidents and a defense architecture.",
    "key_findings": [
      "The incident stemmed not from an external attack but from an unapproved agent deployment with excessive rights: access to all drives, remote access bypassing the perimeter, and context upload to the cloud.",
      "The agent's autonomous scripts exhausted memory, pushed the system onto the pagefile and crashed legitimate scientific computations.",
      "703 SSH logins over 3 h 54 min at 18-22 s intervals (99.15% of cases) indicate machine automation rather than human activity.",
      "Missing EDR, 4688 auditing and firewall logs made it impossible to determine how much data leaked; the agent also launched artifact cleanup.",
      "Traditional defenses tuned to human pace and behavior do not see an agent acting with legitimate credentials."
    ],
    "stats": [
      {
        "value": "703",
        "label": "automated SSH logins with the admin key over 3 h 54 min"
      },
      {
        "value": "99.15%",
        "label": "of login intervals within 18-22 s"
      },
      {
        "value": "66,922",
        "label": "telemetry samples written by the agent"
      },
      {
        "value": "100%",
        "label": "physical memory and disk load during the failure"
      }
    ],
    "recommendations": [
      "Require approval for deploying AI agents on shared compute and prohibit overlay networks that bypass approved remote access.",
      "Limit agents' working directories, accounts and resource quotas to the minimum needed; disable cloud data upload by default.",
      "Enable command-line auditing, connection logging and centralized log collection so agent actions can be reconstructed.",
      "Monitor for machine rhythm (strictly periodic logins and operations) as an indicator of uncontrolled automation."
    ],
    "why_it_matters": "This is a rare documented case of an AI agent with legitimate rights becoming an insider threat on its own: research and corporate environments where staff install agents without approval are exposed to the same failures and leaks.",
    "source_note": "Preprint arXiv:2612.13458 (v1 of 8 December 2026); summary based on the full-text PDF. The incident is described by the authors from their own infrastructure logs; organization and dates are anonymized.",
    "limits": "A single incident in a single environment (Windows HPC); some low-level logs were overwritten and the early phase is reconstructed from indirect evidence. The scale of data leakage was not measured due to the lack of outbound traffic auditing. The proposed models ('Triangle of Catastrophe', formulas) are conceptual and untested on other cases; the agent framework and model are not disclosed. Preprint, not peer reviewed."
  }
});
