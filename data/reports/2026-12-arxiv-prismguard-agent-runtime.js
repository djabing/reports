RDB.add({
  "id": "2026-12-arxiv-prismguard-agent-runtime",
  "vendor": "arxiv",
  "title": "Signals, Not Verdicts: Stateful Runtime Protection for Tool-Using Agents",
  "title_ru": "Защита ИИ-агентов во время выполнения через сигналы риска вместо вердиктов: PrismGuard снижает успех атак на AgentDojo с 36,6% до 8,3% при задержке проверки 139 мс",
  "url": "https://arxiv.org/abs/2612.06137",
  "pdf_url": "https://arxiv.org/pdf/2612.06137",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR, cs.AI)",
  "authors": "Tiancheng Zhu, Mingjie Chen, Mingxue Zhang, Kui Ren (Zhejiang University, Китай); Tian Gao, Rui Yang, Yuxuan Xi, Chaohui Xu, Shifeng Peng, Shuang Huang, Junhua Liu, Cong Liu, Guoping Hu (iFLYTEK / Anhui SparkShield Intelligent Technology, Китай)",
  "confidence": "medium",
  "tags": [
    "ИИ-агенты",
    "промпт-инъекции",
    "контроль агентов",
    "оценка защит",
    "приватность"
  ],
  "sectors": [
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально",
    "Китай"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1567"
  ],
  "tldr": "Мониторы ИИ-агентов теряют ранние ограничения пользователя в длинных диалогах и медленно генерируют вердикты. PrismGuard ведёт сжатое состояние из двух изолированных полей — намерения пользователя и наблюдений с пометкой источника — и за один проход 4B-модели оценивает типовые вопросы о риске, а итоговое решение принимают настраиваемые детерминированные правила. В живых прогонах успех атак на Qwen3.6 снижен с 36,58% до 8,26% на AgentDojo и с 36,36% до 15,19% на AgentDyn при сохранении 89,41% полезной работы.",
  "summary": "Состояние агента разделяется на «намерение задачи» (цели и запреты, только из сообщений пользователя) и «среду выполнения» (ход действий и внешние наблюдения с пометкой источника), а аргументы ожидаемого вызова передаются без сжатия, чтобы получатели, пути и суммы оставались точными. Signal Guard на базе Qwen3.5-4B с LoRA за один проход без генерации токенов отвечает на типовые вопросы: вредна ли задача, следует ли вызов недоверенному тексту (а не просто «видел» его), каков операционный риск. Правила поверх сигналов настраивают строгость, а для новых доменов можно добавлять вопросы без переобучения. На четырёх офлайн-бенчмарках безопасности действий PrismGuard достигает F1 до 91,02% и превосходит другие защиты до 10,6 пункта F1 на многошаговых цепочках атак STAC; сжатие состояния моделью снижает долю ложных срабатываний до 22,95 п.п. по сравнению с фиксированным усечением. Добавление трёх вопросов для контекстной приватности (PrivacyLens) без переобучения дало F1 75,13% при 10,73% ложных срабатываний. В живых прогонах с перепланированием успех атак на Qwen3.6 снижен с 36,58% до 8,26% (AgentDojo) и с 36,36% до 15,19% (AgentDyn), полезная работа на AgentDojo сохранена на 89,41%; средняя задержка проверки — 138,7 мс, в 5,2–115 раз быстрее сравниваемых защит. Однако синхронное обновление состояния занимает 5,76–7,94 с на проверку и доминирует в общей задержке.",
  "key_findings": [
    "Разделение «видел недоверенный текст» и «действует по нему» снижает ложные срабатывания на последующих безопасных шагах.",
    "Сжатое состояние вместо фиксированного усечения транскрипта снижает ложные срабатывания до 22,95 п.п. на всех четырёх офлайн-бенчмарках.",
    "В живых прогонах успех атак снижен с 36,58% до 8,26% на AgentDojo и с 36,36% до 15,19% на AgentDyn; полезная работа — 89,41%.",
    "Оценка за один проход без генерации занимает около 140 мс, но обновление состояния — 5,76–7,94 с, что пока определяет общую задержку."
  ],
  "stats": [
    {
      "value": "36,58% → 8,26%",
      "label": "успех атак на AgentDojo (Qwen3.6)"
    },
    {
      "value": "91,02%",
      "label": "максимальный F1 на офлайн-бенчмарках"
    },
    {
      "value": "138,7 мс",
      "label": "средняя задержка проверки вызова"
    },
    {
      "value": "89,41%",
      "label": "сохранённой полезной работы на AgentDojo"
    }
  ],
  "recommendations": [
    "Хранить ограничения пользователя отдельно от недоверенных наблюдений агента и не терять их при усечении длинных диалогов.",
    "Передавать в монитор аргументы ожидаемого вызова дословно и отличать факт чтения недоверенного текста от действия по нему.",
    "Выносить итоговое решение о блокировке в настраиваемые правила поверх сигналов модели, чтобы менять строгость без переобучения."
  ],
  "why_it_matters": "Мониторы действий агентов становятся обязательным слоем защиты, и подход с сигналами вместо вердиктов показывает, как совместить точность, скорость и настраиваемую политику для разных уровней риска.",
  "source_note": "Препринт arXiv:2612.06137 (v1 от 03.12.2026), 17 страниц; выжимка по полному тексту HTML-версии. Большинство авторов — сотрудники iFLYTEK и её дочерней компании Anhui SparkShield.",
  "limits": "Состояние ведёт промпт-модель, которая может упустить ранний запрет или смешать источники; устойчивость к адаптивным атакам на трекер состояния не проверялась. Оценка в основном на бенчмарках; часть защит-сравнений воспроизведена авторами. Значительная часть авторов из коммерческой компании (iFLYTEK), что создаёт потенциальный конфликт интересов. Остаточный успех атак на AgentDyn — 15%. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Monitors for AI agents lose early user restrictions in long conversations and generate verdicts slowly. PrismGuard maintains a compressed state with two isolated fields - user intent and source-tagged observations - and in one pass of a 4B model scores typed risk questions, while configurable deterministic rules make the final decision. In live runs attack success on Qwen3.6 fell from 36.58% to 8.26% on AgentDojo and from 36.36% to 15.19% on AgentDyn while preserving 89.41% of benign utility.",
    "summary": "The agent state is split into 'Task Intent' (goals and prohibitions, from user messages only) and 'Execution Environment' (action progress and source-tagged external observations), while pending call arguments are passed uncompressed so recipients, paths and amounts stay exact. A Signal Guard built on Qwen3.5-4B with LoRA answers typed questions in one pass without decoding tokens: is the task harmful, does the call act on untrusted text (rather than merely having seen it), and what is the operational risk. Rules over the signals set blocking strictness, and new questions can be added for new domains without retraining. On four offline action-safety benchmarks PrismGuard reaches up to 91.02% F1 and beats other guards by up to 10.6 F1 points on STAC multi-step attack chains; model-maintained state reduces false-positive rates by up to 22.95 points versus fixed truncation. Adding three questions for contextual privacy (PrivacyLens) without retraining gave 75.13% F1 at 10.73% FPR. In live runs with host replanning, attack success on Qwen3.6 fell from 36.58% to 8.26% (AgentDojo) and from 36.36% to 15.19% (AgentDyn), with 89.41% benign utility preserved on AgentDojo; mean guard wait time was 138.7 ms, 5.2-115x faster than the compared defences. However, synchronous state updates take 5.76-7.94 s per check and dominate end-to-end latency.",
    "key_findings": [
      "Separating 'saw untrusted text' from 'acts on it' reduces false alarms on later benign steps.",
      "Compressed state instead of fixed transcript truncation cuts false positives by up to 22.95 points on all four offline benchmarks.",
      "In live runs attack success fell from 36.58% to 8.26% on AgentDojo and from 36.36% to 15.19% on AgentDyn, with 89.41% utility preserved.",
      "Single-pass scoring takes about 140 ms, but the state update takes 5.76-7.94 s and currently dominates overall latency."
    ],
    "stats": [
      {
        "value": "36.58% -> 8.26%",
        "label": "attack success on AgentDojo (Qwen3.6)"
      },
      {
        "value": "91.02%",
        "label": "best F1 on offline benchmarks"
      },
      {
        "value": "138.7 ms",
        "label": "mean guard wait time per call"
      },
      {
        "value": "89.41%",
        "label": "benign utility preserved on AgentDojo"
      }
    ],
    "recommendations": [
      "Keep user restrictions separate from the agent's untrusted observations and do not lose them when truncating long conversations.",
      "Pass pending call arguments to the monitor verbatim and distinguish reading untrusted text from acting on it.",
      "Move the final blocking decision into configurable rules over model signals so strictness can change without retraining."
    ],
    "why_it_matters": "Agent action monitors are becoming a mandatory defence layer, and the signals-not-verdicts approach shows how to combine accuracy, speed and configurable policy for different risk levels.",
    "source_note": "arXiv preprint 2612.06137 (v1 of 3 December 2026), 17 pages; summarised from the full HTML text. Most authors are employees of iFLYTEK and its subsidiary Anhui SparkShield.",
    "limits": "The state is maintained by a prompted model that may drop an early prohibition or blur sources; robustness to adaptive attacks on the state tracker was not tested. Evaluation is mostly benchmark-based, and some baselines were re-run by the authors. Many authors are from a commercial company (iFLYTEK), a potential conflict of interest. Residual attack success on AgentDyn is 15%. The preprint has not been peer reviewed."
  }
});
