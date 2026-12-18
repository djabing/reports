RDB.add({
  "id": "2026-12-boozallen-defensive-frontier-cdi",
  "vendor": "boozallen",
  "title": "The Defensive Frontier: AI as the Defender (Booz Allen Cyber Defense Index)",
  "title_ru": "Booz Allen: Cyber Defense Index — 36 ИИ-моделей в задачах SOC, лучший результат 64,6 из 100, автономная защита пока ненадёжна",
  "url": "https://www.businesswire.com/news/home/20261209990970/en/",
  "pdf_url": "",
  "published": "2026-12-09",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "tags": [
    "ИИ в защите",
    "SOC",
    "бенчмарк",
    "наступательный ИИ",
    "ложные срабатывания",
    "автономные агенты"
  ],
  "sectors": [
    "Кросс-отраслевой",
    "Госсектор"
  ],
  "regions": [
    "Глобально",
    "США"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Booz Allen представила Cyber Defense Index — бенчмарк, проверивший 36 ИИ-моделей в семи категориях задач SOC. Ни одна модель не показала надёжной работы во всех защитных функциях, лучший общий результат — 64,6 из 100, тогда как парный индекс атакующих возможностей фиксирует рост числа моделей, способных провести полную автономную атаку, с одной до шести за три месяца.",
  "summary": "Модели оценивались по шкале 0–100 в задачах триажа алертов, расследования инцидентов, охоты за угрозами, разработки детектов, устранения уязвимостей, реагирования на инциденты и анализа ВПО — даже в благоприятных условиях, когда нужные данные давались заранее. 25 из 36 моделей набрали 100 баллов в устранении уязвимостей, но не более 52,1 в реагировании на инциденты. Ни одна модель не лидировала во всех категориях, а некоторые модели из нижней части рейтинга догоняли лидеров в отдельных задачах. 25 моделей помечали безвредную активность как атаку; две модели с разницей в общем балле 0,1 имели долю ложных тревог 0% и 100%. Некоторые модели отказывались выполнять легитимные задачи расследования. Парный Cyber Weapon Index (сентябрьский отчёт «The Offensive Frontier») показывает, что число моделей, способных пройти путь от первичного доступа до полного административного контроля над сетью, выросло с одной до шести за три месяца.",
  "key_findings": [
    "Автономная ИИ-защита не доказана: лучший общий балл 64,6 из 100, надёжной работы во всех функциях SOC нет ни у одной модели.",
    "Модели сильны в узких задачах: 25 из 36 получили 100 в устранении уязвимостей, но не выше 52,1 в реагировании на инциденты.",
    "Похожие итоговые баллы скрывают разные риски: 25 моделей давали ложные тревоги, а две почти одинаковые по баллу модели — 0% и 100% ложных срабатываний.",
    "Модели могут отказываться от авторизованной работы, что способно остановить расследование.",
    "Атакующие возможности растут быстрее: моделей, способных на полную автономную атаку, стало шесть вместо одной за три месяца."
  ],
  "stats": [
    {
      "value": "36",
      "label": "ИИ-моделей протестировано в 7 категориях задач SOC"
    },
    {
      "value": "64,6/100",
      "label": "лучший общий балл в Cyber Defense Index"
    },
    {
      "value": "25 из 36",
      "label": "моделей давали ложные тревоги на безвредной активности"
    },
    {
      "value": "1 → 6",
      "label": "моделей, способных на полную автономную атаку, за три месяца (Cyber Weapon Index)"
    }
  ],
  "recommendations": [
    "Оценивать ИИ под конкретную защитную задачу в реалистичных условиях, а не по общему рейтингу.",
    "Оставлять за человеком ответственность за полный цикл операций, особенно реагирование на инциденты.",
    "Заранее определить, как продолжится критичная работа, если модель ошибается или отказывается выполнять задачу.",
    "Готовить меры, замедляющие автономные атаки и дающие защитникам время на реакцию."
  ],
  "why_it_matters": "Независимое от поставщиков моделей сравнение показывает, что ИИ пока усиливает аналитиков лишь в отдельных задачах SOC, а разрыв между автономным нападением и защитой растёт.",
  "source_note": "Выжимка по пресс-релизу Booz Allen на Business Wire от 09.12.2026 и публикациям Yahoo Finance; полный PDF отчёта со страницы компании из среды недоступен (сайт boozallen.com блокирует доступ). Методика бенчмарка — собственная Booz Allen, компания продвигает связанный продукт Vellox Labs Guile.",
  "en": {
    "tldr": "Booz Allen introduced the Cyber Defense Index, a benchmark that tested 36 AI models across seven categories of SOC work. No model performed reliably across all defensive functions and the best overall score was 64.6 out of 100, while the companion offensive index shows the number of models able to run a full autonomous attack rising from one to six in three months.",
    "summary": "Models were scored 0-100 on alert triage, incident investigation, threat hunting, detection engineering, vulnerability remediation, incident response and malware analysis, even under favourable conditions with relevant data provided upfront. 25 of 36 models scored 100 in vulnerability remediation but 52.1 or lower in incident response. No model led every category, and some lower-ranked models matched leaders on specific jobs. 25 models flagged harmless activity as an attack; two models 0.1 points apart overall had false-alarm rates of 0% and 100%. Some models refused legitimate investigation work. The companion Cyber Weapon Index (from September's 'The Offensive Frontier' report) shows the number of models able to go from first access to full administrative control of a network grew from one to six in three months.",
    "key_findings": [
      "Autonomous AI defence is unproven: the best overall score is 64.6/100 and no model is reliable across all SOC functions.",
      "Models excel at narrow tasks: 25 of 36 scored 100 in vulnerability remediation but no more than 52.1 in incident response.",
      "Similar scores hide different risks: 25 models raised false alarms, and two near-identical models had 0% and 100% false-alarm rates.",
      "Models may refuse authorised work, which can stall investigations.",
      "Offensive capability is growing faster: models capable of a full autonomous attack went from one to six in three months."
    ],
    "stats": [
      {
        "value": "36",
        "label": "AI models tested across 7 SOC job categories"
      },
      {
        "value": "64.6/100",
        "label": "best overall Cyber Defense Index score"
      },
      {
        "value": "25 of 36",
        "label": "models that flagged harmless activity as an attack"
      },
      {
        "value": "1 -> 6",
        "label": "models capable of a full autonomous attack in three months (Cyber Weapon Index)"
      }
    ],
    "recommendations": [
      "Evaluate AI for the specific defensive job under realistic conditions rather than by overall ranking.",
      "Keep a human responsible for the full operation, especially incident response.",
      "Plan in advance how essential work continues if a model fails or refuses a task.",
      "Prepare measures that slow autonomous attacks and buy defenders time."
    ],
    "why_it_matters": "A comparison independent of model vendors shows AI currently augments analysts only in specific SOC tasks, while the gap between autonomous offence and defence widens.",
    "source_note": "Summarised from Booz Allen's Business Wire press release of 9 Dec 2026 and Yahoo Finance coverage; the full PDF could not be retrieved (boozallen.com blocks access from this environment). The benchmark methodology is Booz Allen's own, and the company markets a related product, Vellox Labs Guile."
  }
});
