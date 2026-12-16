RDB.add({
  "id": "2026-12-arxiv-akvan-decentralized-ai-worm",
  "vendor": "arxiv",
  "title": "Akvan: An AI Worm with no Off Switch --- and No Clear Way to Find One",
  "title_ru": "Akvan: прототип LLM-червя, который распределяет модель по IoT-устройствам и сам пишет новые эксплойты",
  "url": "https://arxiv.org/abs/2612.24445",
  "pdf_url": "https://arxiv.org/pdf/2612.24445",
  "published": "2026-12-15",
  "date_precision": "day",
  "added": "2026-12-16",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Yoel Rodrigues, Nikhilesh Singh, Alessandro Pegoraro, Mohammadreza Rostami, Ahmad-Reza Sadeghi (TU Darmstadt), Marco Arazzi, Antonino Nocera (Университет Павии), Vasisht Duddu (Vector Institute), Gianluca Lax (Университет Реджо-Калабрии), Lichao Wu (Бристольский университет), Alexandra Dmitrienko (Университет Дуйсбурга-Эссена), Phillip Rieger (TU Graz)",
  "confidence": "medium",
  "tags": [
    "ИИ-вредоносы",
    "черви",
    "IoT",
    "автономные агенты",
    "сдерживание инцидентов"
  ],
  "sectors": [
    "IoT",
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Исследователи из TU Darmstadt и партнёров построили в изолированном стенде прототип LLM-червя Akvan, который распределяет инференс 80-миллиардной модели по дешёвым IoT-устройствам, переживает потерю части заражённых узлов и генерирует новые эксплойты после патчей и правил детектирования. Вывод: «рубильник», централизованный инференс и мощное железо больше нельзя считать барьерами.",
  "summary": "Akvan опровергает четыре допущения, на которых держится оптимизм в отношении ИИ-червей: возможность отключить агента, зависимость от централизованного API, потребность в мощных GPU и ограниченность эксплуатационных возможностей. Модель Qwen3-Coder-Next (80 млрд параметров, ~3 млрд активных) разбита по слоям между устройствами: на 30 симулированных узлах класса Raspberry Pi 4 генерация занимает 2,78 с на токен, а результат побайтно совпадает с эталоном. Распределённое LoRA-дообучение на 68 узлах снижало loss с 4,13 до 0,10. В агентных экспериментах (по 20 прогонов) сканирование удалось в 19/20 случаев, закрепление — 20/20, развёртывание — 11/20, адаптация — 11/20; сложная цепочка эксплойтов — 0/20. Эксплойт пишется один раз на тип устройства, после чего заражение идёт без инференса; по данным авторов, эксплойт второго поколения обходил развёрнутое правило детектирования в 78% случаев. Потеря до четырёх средних слоёв не влияла на качество, а неисправные узлы детектировались с AUROC 0,998. Классические меры сдерживания разобраны качественно; полной защитой авторы считают только повсеместное укрепление устройств, что на практике недостижимо.",
  "key_findings": [
    "Инференс большой модели можно распределить по тысячам маломощных IoT-устройств без единой точки отключения.",
    "Червь переживает удаление значительной части узлов и сам восстанавливает качество работы после сбоев.",
    "Эксплойт генерируется один раз на тип устройства, дальше распространение идёт без вызовов модели — это дёшево и быстро.",
    "Адаптация к патчам и правилам детектирования: эксплойт второго поколения обходил правило в 78% случаев.",
    "Сложные многоэтапные цепочки эксплуатации пока не удаются (0 из 20)."
  ],
  "stats": [
    {
      "value": "2,78 с",
      "label": "на токен при разбиении 80B-модели на 30 узлов класса Raspberry Pi 4"
    },
    {
      "value": "20/20",
      "label": "успешных закреплений; сканирование — 19/20, развёртывание — 11/20"
    },
    {
      "value": "78%",
      "label": "случаев обхода правила детектирования эксплойтом второго поколения"
    },
    {
      "value": "0,998",
      "label": "AUROC обнаружения неисправных узлов самим червём"
    }
  ],
  "recommendations": [
    "Не рассчитывать на отключение API или «рубильник» модели как на меру сдерживания автономного ВПО.",
    "Ускорять массовое исправление и укрепление классов IoT-устройств, отключать неподдерживаемые.",
    "Мониторить публичные репозитории моделей и аномальные загрузки весов как ранний индикатор.",
    "Готовить меры для «окна инициализации», пока заражённая сеть ещё не стала самодостаточной."
  ],
  "why_it_matters": "Работа показывает, что автономное ВПО на базе LLM, не зависящее от облачных провайдеров, технически реализуемо уже сейчас, и стратегии защиты IoT и реагирования нужно пересматривать заранее.",
  "limits": "Препринт без рецензирования. Большинство устройств симулировано (контейнеры с ограничением памяти), физических — лишь несколько Raspberry Pi и ESP32; агентные эксперименты — по 20 прогонов в контролируемом стенде. Меры сдерживания оценены качественно, а не экспериментально. Авторы сознательно опустили детали реализации, поэтому воспроизвести результаты нельзя; в тексте есть мелкие несоответствия (число направлений защиты).",
  "source_note": "Выжимка по полному тексту препринта arXiv:2612.24445v1 от 15.12.2026.",
  "en": {
    "tldr": "Researchers from TU Darmstadt and partners built, in an isolated testbed, a prototype LLM worm called Akvan that distributes inference of an 80-billion-parameter model across cheap IoT devices, survives loss of infected nodes and generates new exploits after patches and detection rules. Conclusion: kill switches, centralised inference and powerful hardware can no longer be treated as barriers.",
    "summary": "Akvan challenges four assumptions behind optimism about AI worms: the ability to switch an agent off, dependence on a central API, the need for powerful GPUs and limited exploitation capability. The Qwen3-Coder-Next model (80B parameters, about 3B active) is split by layers across devices: on 30 simulated Raspberry Pi 4-class nodes generation takes 2.78 s per token, with output bit-identical to the reference. Distributed LoRA training across 68 nodes reduced loss from 4.13 to 0.10. In agent experiments (20 runs each), scanning succeeded 19/20, persistence 20/20, deployment 11/20 and adaptation 11/20; a complex exploit chain succeeded 0/20. An exploit is written once per device type, after which infection proceeds without inference; the authors report a second-generation exploit bypassed a deployed detection rule in 78% of cases. Losing up to four middle layers had no quality impact, and faulty nodes were detected with AUROC 0.998. Classic containment measures are assessed qualitatively; the authors see only universal device hardening as a complete defence, which is impractical.",
    "key_findings": [
      "Large-model inference can be spread across thousands of low-power IoT devices with no single point of shutdown.",
      "The worm survives removal of a large share of nodes and restores its own performance after faults.",
      "An exploit is generated once per device type, after which spreading needs no model calls, making it cheap and fast.",
      "It adapts to patches and detection rules: a second-generation exploit bypassed a rule in 78% of cases.",
      "Complex multi-stage exploit chains still fail (0 of 20)."
    ],
    "stats": [
      {
        "value": "2.78 s",
        "label": "per token with an 80B model split across 30 Raspberry Pi 4-class nodes"
      },
      {
        "value": "20/20",
        "label": "successful persistence runs; scanning 19/20, deployment 11/20"
      },
      {
        "value": "78%",
        "label": "of cases where a second-generation exploit bypassed a detection rule"
      },
      {
        "value": "0.998",
        "label": "AUROC of the worm's own faulty-node detection"
      }
    ],
    "recommendations": [
      "Do not rely on API shutdown or a model kill switch to contain autonomous malware.",
      "Speed up mass patching and hardening of IoT device classes and retire unsupported devices.",
      "Monitor public model repositories and anomalous weight downloads as an early indicator.",
      "Prepare measures for the initialisation window before an infected swarm becomes self-sustaining."
    ],
    "why_it_matters": "The work shows that LLM-based autonomous malware independent of cloud providers is technically feasible today, so IoT defence and response strategies need revisiting in advance.",
    "limits": "Non-peer-reviewed preprint. Most devices are simulated (memory-limited containers) with only a few physical Raspberry Pi and ESP32 boards; agent experiments use 20 runs each in a controlled testbed. Containment measures are assessed qualitatively rather than experimentally. The authors deliberately omit implementation details, so results cannot be reproduced; the text has minor inconsistencies (number of defence directions).",
    "source_note": "Summary based on the full text of arXiv:2612.24445v1, 15 Dec 2026."
  }
});
