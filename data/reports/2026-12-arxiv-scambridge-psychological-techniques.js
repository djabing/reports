RDB.add({
  "id": "2026-12-arxiv-scambridge-psychological-techniques",
  "vendor": "arxiv",
  "title": "ScamBridge: Bridging Language Models and Humans in Scam Detection through Psychological Techniques",
  "title_ru": "Детектор мошеннических сообщений на малой языковой модели работает на смартфоне и учит пользователей распознавать манипуляции: точность людей выросла с 0,794 до 0,842",
  "url": "https://arxiv.org/abs/2612.26774",
  "pdf_url": "https://arxiv.org/pdf/2612.26774",
  "published": "2026-12-16",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "phishing",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "peer_reviewed",
  "venue": "USENIX Security 2027 (принята к публикации); препринт arXiv (cs.CR)",
  "authors": "Zhiqi Wang, Yichi Zhang, Dongwon Lee, Yuchen Yang (The Pennsylvania State University, США); Xiaozhi Yang (University of Pennsylvania, США)",
  "confidence": "medium-high",
  "tags": [
    "мошенничество",
    "фишинг",
    "социальная инженерия",
    "ИИ в защите",
    "LLM",
    "осведомлённость пользователей"
  ],
  "sectors": [
    "Частные пользователи",
    "Финансы"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1566",
    "T1598"
  ],
  "tldr": "ScamBridge описывает сообщение через приёмы психологического давления (срочность, авторитет, «лёгкие деньги» и т. п.), найденные в тексте, и использует это описание и для автоматического детектирования, и для объяснений пользователю. Малые модели (0,6–1,7 млрд параметров), обученные на таких рассуждениях, на 19,9 п. п. лучше по F1 на незнакомых типах мошенничества, чем обычное дообучение. В исследовании со 196 участниками объяснения через приёмы давления подняли точность самостоятельного распознавания с 0,794 до 0,842.",
  "summary": "Авторы опираются на таксономию PsyScam из девяти приёмов: авторитет и выдача себя за другого, взаимность, последовательность, социальное доказательство, симпатия, срочность и дефицит, запугивание, «лёгкие деньги», предлог и доверие. Сам факт наличия приёма — слабый признак: эвристика «есть хоть один приём» даёт точность 0,517, так как легитимные сообщения тоже убеждают. Поэтому модель-учитель (120 млрд параметров) генерирует структурированные рассуждения: какие приёмы, где в тексте и как они влияют на получателя. На них обучаются малые модели Qwen3-0.6B, Qwen3-1.7B и DeepSeek-R1-1.5B; при этом используются только рассуждения, приведшие учителя к верному ответу. В тестах на трёх областях (общее мошенничество, фишинговые письма, романтическое мошенничество) с исключением целевой области из обучения ScamBridge превзошёл обычное дообучение в 7 из 9 сравнений, в среднем на 19,9 п. п. F1. Обычное дообучение на фишинговых письмах проваливалось до F1 0,136 и 0,032. Модель на 1,7 млрд параметров по macro-F1 (0,880) обошла учителя (0,802) и все проверенные коммерческие LLM, кроме GPT-5.1 (0,919). При переписывании мошеннических сообщений с помощью LLM для обхода детектора F1 менялся незначительно. Доля ложных срабатываний на безобидных сообщениях — 18,7% против 35,7% у учителя, в основном на рекламе и личной переписке с просьбой позвонить или перейти по ссылке. В сочетании с классическим детектором фишинговых писем PILFER (признаки ссылок и разметки) ScamBridge повышает PR-AUC и полноту при FPR 1%. Каждая модель занимает менее 2 ГБ памяти, в 120 раз меньше и в 26 раз быстрее прежнего LLM-подхода, на iPhone анализ занимает 7–26 с. В пользовательском эксперименте (196 участников, 5096 оценок сообщений) объяснения через приёмы давления повысили точность последующего самостоятельного распознавания с 0,794 до 0,842, в основном за счёт снижения ложных тревог; 118 участников предпочли такие объяснения.",
  "key_findings": [
    "Обучение малых моделей на рассуждениях о приёмах давления повышает F1 на незнакомых типах мошенничества в среднем на 19,9 п. п. по сравнению с обычным дообучением.",
    "Модель на 1,7 млрд параметров (macro-F1 0,880) превосходит модель-учителя и все проверенные коммерческие LLM, кроме GPT-5.1 (0,919).",
    "Простой признак «в тексте есть приём давления» бесполезен (точность 0,517): приёмы встречаются и в легитимных сообщениях, важен контекст.",
    "Объяснения через приёмы давления повысили точность распознавания мошенничества людьми с 0,794 до 0,842 и снизили долю ложных тревог.",
    "Модель работает локально (менее 2 ГБ памяти, 7–26 с на сообщение на iPhone) и дополняет канальные детекторы, например PILFER для почты."
  ],
  "stats": [
    {
      "value": "+19,9 п. п.",
      "label": "прирост F1 на незнакомых типах мошенничества"
    },
    {
      "value": "0,794 → 0,842",
      "label": "точность самостоятельного распознавания у участников"
    },
    {
      "value": "18,7%",
      "label": "ложных срабатываний на безобидных сообщениях"
    },
    {
      "value": "<2 ГБ",
      "label": "памяти на модель, работа на смартфоне"
    }
  ],
  "recommendations": [
    "В антифрод- и антифишинговых системах сочетать канальные признаки (ссылки, заголовки, репутацию отправителя) с анализом приёмов манипуляции в тексте.",
    "Использовать малые локальные модели для анализа сообщений на устройстве пользователя, чтобы не передавать переписку во внешние API.",
    "В программах повышения осведомлённости объяснять приёмы давления (срочность, авторитет, «лёгкие деньги») на конкретных фрагментах сообщений, а не только выдавать вердикт.",
    "Учитывать высокий уровень ложных срабатываний на рекламе и личной переписке: подтверждать подозрение проверкой отправителя, номера или ссылки."
  ],
  "why_it_matters": "Мошенничество в мессенджерах, SMS и почте — массовый вектор против клиентов банков и сервисов; работа показывает, что один и тот же подход может одновременно служить детектором на устройстве и обучать пользователей, причём он устойчивее к смене сценариев мошенников.",
  "source_note": "Препринт arXiv:2612.26774 (v1 от 16.12.2026); работа принята на USENIX Security 2027. Выжимка по полному тексту HTML-версии; код открыт на GitHub.",
  "limits": "Пользовательское исследование однократное, с участниками из США на Prolific, которые видели только текст сообщения; долгосрочный эффект не измерялся. Безобидные сообщения в части наборов сгенерированы LLM. Все данные только на английском; применимость к другим языкам и культурам не проверена. Доля ложных срабатываний 18,7% высока для массовой фильтрации. Сочетание с канальными детекторами проверено только на почте, задержка на устройстве — только на двух моделях iPhone.",
  "en": {
    "tldr": "ScamBridge represents a message by the psychological pressure techniques it uses (urgency, authority, phantom riches and so on) and uses that representation both for automated detection and for explanations to users. Small models (0.6-1.7B parameters) trained on such reasoning score 19.9 points higher F1 on unseen scam types than plain fine-tuning. In a study with 196 participants, technique-based explanations raised unaided scam recognition accuracy from 0.794 to 0.842.",
    "summary": "The authors use the nine-technique PsyScam taxonomy: authority and impersonation, reciprocity, consistency, social proof, liking, urgency and scarcity, fear and intimidation, phantom riches, pretext and trust. The mere presence of a technique is a weak signal: an 'any technique' heuristic scores 0.517 accuracy because legitimate messages persuade too. A 120B teacher model therefore produces structured reasoning: which techniques, where in the text and how they influence the recipient. Small models Qwen3-0.6B, Qwen3-1.7B and DeepSeek-R1-1.5B are trained on it, keeping only reasoning that led the teacher to the correct label. In leave-one-domain-out tests across three domains (general scams, phishing email, romance scams), ScamBridge beat plain fine-tuning in 7 of 9 comparisons, by 19.9 F1 points on average. Plain fine-tuning collapsed to F1 0.136 and 0.032 on phishing email. The 1.7B model reached macro-F1 0.880, above the teacher (0.802) and every tested commercial LLM except GPT-5.1 (0.919). When scam messages were rewritten with an LLM to evade the detector, F1 changed only slightly. The false-positive rate on benign messages was 18.7% versus 35.7% for the teacher, mostly on promotions and personal messages asking to call or follow a link. Combined with the classic PILFER email phishing detector (link and markup features), ScamBridge raises PR-AUC and recall at 1% FPR. Each model needs under 2 GB of memory, 120 times smaller and 26 times faster than a prior LLM approach; on iPhone analysis takes 7-26 s. In the user study (196 participants, 5,096 message trials) technique-based explanations raised subsequent unaided accuracy from 0.794 to 0.842, mainly by reducing false alarms; 118 participants preferred them.",
    "key_findings": [
      "Training small models on pressure-technique reasoning raises F1 on unseen scam types by 19.9 points on average over plain fine-tuning.",
      "The 1.7B model (macro-F1 0.880) outperforms the teacher and every tested commercial LLM except GPT-5.1 (0.919).",
      "A simple 'contains a pressure technique' feature is useless (0.517 accuracy): techniques also appear in legitimate messages, so context matters.",
      "Technique-based explanations raised human scam recognition accuracy from 0.794 to 0.842 and reduced false alarms.",
      "The model runs locally (under 2 GB of memory, 7-26 s per message on iPhone) and complements channel detectors such as PILFER for email."
    ],
    "stats": [
      {
        "value": "+19.9 pp",
        "label": "F1 gain on unseen scam types"
      },
      {
        "value": "0.794 to 0.842",
        "label": "participants' unaided recognition accuracy"
      },
      {
        "value": "18.7%",
        "label": "false positives on benign messages"
      },
      {
        "value": "<2 GB",
        "label": "memory per model, runs on a smartphone"
      }
    ],
    "recommendations": [
      "In anti-fraud and anti-phishing systems, combine channel signals (links, headers, sender reputation) with analysis of manipulation techniques in the text.",
      "Use small local models to analyse messages on the user's device so correspondence does not go to external APIs.",
      "In awareness programmes, explain pressure techniques (urgency, authority, phantom riches) on concrete message excerpts rather than just giving a verdict.",
      "Account for high false-positive rates on promotions and personal messages: confirm suspicion by verifying the sender, number or link."
    ],
    "why_it_matters": "Scams via messengers, SMS and email are a mass vector against bank and service customers; the paper shows one approach can serve both as an on-device detector and as user training, and it holds up better when scammers change scenarios.",
    "source_note": "arXiv preprint 2612.26774 (v1 of 16 December 2026); accepted at USENIX Security 2027. Summarised from the full HTML text; code is open on GitHub.",
    "limits": "The user study was a single session with US-based Prolific participants who saw message text only; long-term effects were not measured. Benign messages in some datasets were LLM-generated. All data are in English; applicability to other languages and cultures is untested. An 18.7% false-positive rate is high for mass filtering. Composition with channel detectors was tested only on email, and on-device latency only on two iPhone models."
  }
});
