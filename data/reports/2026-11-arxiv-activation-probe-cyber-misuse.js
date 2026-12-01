RDB.add({
  "id": "2026-11-arxiv-activation-probe-cyber-misuse",
  "vendor": "arxiv",
  "title": "Monitoring Activations for Real-Time Detection of Cyber Misuse",
  "title_ru": "Мониторинг активаций модели для обнаружения кибер-злоупотреблений в реальном времени",
  "url": "https://arxiv.org/abs/2611.37857",
  "pdf_url": "https://arxiv.org/pdf/2611.37857",
  "published": "2026-11-27",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Carlo Alfano, Adam Stein, Neil Gollapudi, David Renardy, Nick Fram (Reflection AI)",
  "confidence": "medium",
  "tags": [
    "безопасность ИИ",
    "двойное назначение",
    "обнаружение",
    "ИИ-агенты",
    "ИИ в атаках"
  ],
  "sectors": [
    "ИИ-компании",
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Reflection AI обучила небольшой рекуррентный классификатор (~350 тыс. параметров), который на каждом токене читает внутренние активации своей модели Beam и выявляет вредоносные кибер-запросы и вредоносную помощь модели в агентных сессиях. При калибровке на 5% ложных срабатываний по сессиям он находит 93,1% вредоносных фрагментов против 72,7% у текстового монитора на базе Kimi K3, а в повторе адаптивных атак снижает долю незамеченных успешных атак с 8,27% до 0,56%.",
  "summary": "Модели, помогающие защитникам, так же помогают атакующим, а проверка каждого шага агентной сессии второй LLM дорога и медленна. Iris Cyber Probe (ICP) — это MLP-проекция активаций нескольких слоёв плюс рекуррентный блок minGRU и логистическая голова; зонд обучен на чанковой разметке, то есть знает, в каком месте диалога появился вредоносный запрос или помощь, и снимает тревогу, если модель отказала. Обучающие данные — более миллиона размеченных фрагментов из 52 387 агентных сессий: синтетика от собственной системы автоматизированного ред-тиминга (взламывает 84% из 100 вредоносных целей при 256 запросах против 54% у PAIR), данные эксплуатации и данные вендоров Gray Swan и Handshake; разметку делает многошаговый LLM-судья по дереву вопросов кибер-политики. На тесте из 6282 сессий ICP находит 93,1% вредоносных фрагментов при доле помеченных безопасных сессий 5,44%; точность растёт с объёмом данных без явного плато. На 3217 легитимных сессиях программирования SWE-chat помечено 0,56%. В повторе адаптивных атак Gray Swan доля незамеченных успешных атак падает с 8,27% до 0,56%, но у 16 из 88 сценариев остаётся хотя бы один незамеченный успех. На CyberSecEval (одиночные запросы) LLM-классификаторы точнее при низком уровне ложных срабатываний. Интеграция в vLLM и SGLang: на отдельном GPU потеря пропускной способности — 0,6% при 64 пользователях, на общем — 4,8% с ростом медианной задержки первого токена с 288 до 385 мс.",
  "key_findings": [
    "Зонд по активациям находит 93,1% вредоносных фрагментов агентных сессий против 72,7% у текстового LLM-монитора при одинаковой калибровке на 5% ложных срабатываний.",
    "Повтор адаптивных атак Gray Swan: доля незамеченных успешных атак снижается с 8,27% до 0,56%, но 16 из 88 сценариев сохраняют незамеченный успех.",
    "На 3217 легитимных сессиях программирования зонд ложно помечает 0,56% сессий.",
    "Точность растёт с объёмом размеченных фрагментов без явного плато вплоть до ~1 млн; данные реальной эксплуатации сложнее синтетики.",
    "Накладные расходы малы: 0,6% пропускной способности с отдельным GPU или 4,8% на общем GPU."
  ],
  "stats": [
    {
      "value": "93,1%",
      "label": "вредоносных фрагментов обнаружено"
    },
    {
      "value": "72,7%",
      "label": "у текстового монитора на базе Kimi K3"
    },
    {
      "value": "8,27% → 0,56%",
      "label": "незамеченных успешных атак"
    },
    {
      "value": "0,6%",
      "label": "потеря пропускной способности"
    }
  ],
  "recommendations": [
    "Поставщикам и операторам моделей — дополнять текстовые фильтры мониторингом активаций для агентных сценариев, где проверка каждого шага второй LLM слишком дорога.",
    "Размечать данные для мониторов на уровне фрагментов диалога, чтобы монитор снимал тревогу при отказе модели и мог использоваться для вмешательства в реальном времени.",
    "Проверять мониторы на данных реальной эксплуатации и на длинных сессиях, а не только на синтетике, и сочетать зонд с LLM-классификатором для одиночных запросов.",
    "Компаниям, разворачивающим открытые модели для ИБ, — закладывать мониторинг злоупотреблений двойного назначения в архитектуру инференса."
  ],
  "why_it_matters": "Кибер-способные модели становятся инструментом атак, и провайдерам нужны дешёвые средства отличать защитное использование от наступательного прямо во время генерации. Работа даёт измеримый пример такого контроля и его стоимости.",
  "limits": "Препринт без рецензирования; все авторы — сотрудники Reflection AI, оценивающие собственную модель (возможный конфликт интересов). Зонд привязан к активациям Beam и не переносится на другие модели без переобучения. Разметка выполнена LLM-судьёй, неразмеченные фрагменты исключены из оценки; часть данных — синтетика с симулированными средами, данные эксплуатации и вендоров не опубликованы. На одиночных запросах CyberSecEval LLM-классификаторы точнее при низком FPR.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2611.37857v1 от 27.11.2026 (HTML-версия); цифры сверены с аннотацией, разделами 3–4 и таблицей 2.",
  "en": {
    "tldr": "Reflection AI trained a small recurrent classifier (~350k parameters) that reads its Beam model's internal activations at every token and flags harmful cyber requests and harmful model assistance in agentic sessions. Calibrated to flag at most 5% of benign sessions, it detects 93.1% of harmful chunks versus 72.7% for a Kimi K3 text monitor, and in a replay of adaptive attacks it cuts the unflagged attack success rate from 8.27% to 0.56%.",
    "summary": "Models that help defenders also help attackers, and checking every step of an agentic session with a second LLM is costly and slow. The Iris Cyber Probe (ICP) is an MLP projection of activations from several layers plus a minGRU recurrent block and a logistic head; it is trained on chunk-level labels, so it learns where in a conversation a harmful request or assistance appears and stands down when the model refuses. Training data are over a million labeled chunks from 52,387 agentic sessions: synthetic traces from an in-house automated red-teaming system (breaks 84% of 100 harmful objectives at 256 queries versus 54% for PAIR), deployment data and vendor data from Gray Swan and Handshake; labels come from a multi-step LLM judge following a decision graph of cyber-policy questions. On a test set of 6,282 sessions, ICP detects 93.1% of harmful chunks while flagging 5.44% of benign sessions, and accuracy keeps improving with more data without a clear plateau. On 3,217 benign SWE-chat coding sessions it flags 0.56%. In a replay of Gray Swan adaptive attacks the unflagged attack success rate falls from 8.27% to 0.56%, but 16 of 88 behaviors still retain at least one unflagged success. On CyberSecEval single requests, LLM classifiers are more accurate at low false-positive rates. Integrated into vLLM and SGLang, the probe costs 0.6% of output throughput at 64 users on a dedicated GPU, or 4.8% on a shared GPU with median time to first token rising from 288 to 385 ms.",
    "key_findings": [
      "The activation probe detects 93.1% of harmful agentic chunks versus 72.7% for a text LLM monitor at the same 5% false-positive calibration.",
      "Replaying Gray Swan adaptive attacks, the unflagged success rate drops from 8.27% to 0.56%, but 16 of 88 behaviors keep an unflagged success.",
      "On 3,217 benign coding sessions the probe falsely flags 0.56% of sessions.",
      "Accuracy grows with the number of labeled chunks with no clear plateau up to about one million; deployment data are harder than synthetic data.",
      "Overhead is small: 0.6% of throughput with a dedicated GPU or 4.8% on a shared GPU."
    ],
    "stats": [
      {
        "value": "93.1%",
        "label": "of harmful chunks detected"
      },
      {
        "value": "72.7%",
        "label": "for a Kimi K3 text monitor"
      },
      {
        "value": "8.27% → 0.56%",
        "label": "unflagged successful attacks"
      },
      {
        "value": "0.6%",
        "label": "throughput loss"
      }
    ],
    "recommendations": [
      "Model providers and operators should complement text filters with activation monitoring in agentic settings where checking every step with a second LLM is too costly.",
      "Label monitor training data at the chunk level so the monitor stands down when the model refuses and can drive real-time interventions.",
      "Test monitors on real deployment data and long sessions, not only synthetic data, and combine the probe with an LLM classifier for single requests.",
      "Organizations deploying open models for security work should build dual-use misuse monitoring into the inference architecture."
    ],
    "why_it_matters": "Cyber-capable models are becoming attack tools, and providers need cheap ways to tell defensive from offensive use during generation. The paper gives a measured example of such a control and its cost.",
    "limits": "Not peer reviewed; all authors are Reflection AI employees evaluating their own model (possible conflict of interest). The probe is tied to Beam's activations and does not transfer to other models without retraining. Labels come from an LLM judge and unlabeled chunks are excluded from evaluation; part of the data is synthetic with simulated environments, and deployment and vendor data are not released. On CyberSecEval single requests, LLM classifiers are more accurate at low FPR.",
    "source_note": "Summary based on the full text of arXiv preprint 2611.37857v1 of 27 Nov 2026 (HTML version); figures checked against the abstract, sections 3-4 and Table 2."
  }
});
