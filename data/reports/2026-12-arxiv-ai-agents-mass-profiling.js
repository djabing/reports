RDB.add({
  "id": "2026-12-arxiv-ai-agents-mass-profiling",
  "vendor": "arxiv",
  "title": "AI Agents Enable Mass Profiling",
  "title_ru": "ИИ-агенты делают массовое профилирование людей дешёвым: досье за $100 вместо 30 часов работы детектива",
  "url": "https://arxiv.org/abs/2612.02638",
  "pdf_url": "https://arxiv.org/pdf/2612.02638",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-03",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Daniel Paleka (ETH Zurich, METR), Simon Lermen (Cedar Research), Guy Galun, Florian Tramèr (ETH Zurich)",
  "confidence": "medium-high",
  "tags": [
    "ИИ-агенты",
    "приватность",
    "OSINT",
    "социальная инженерия"
  ],
  "sectors": [
    "Частные пользователи",
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1589",
    "T1593",
    "T1591"
  ],
  "tldr": "Исследователи ETH Zurich построили агента, который по открытым источникам составляет досье на человека. На закрытом наборе вопросов о семье, отношениях и местонахождении агент достиг результата профессиональных частных детективов в 18 раз дешевле, а 89 добровольцев оценили точность своих досье в среднем на 8,2 из 10.",
  "summary": "Агент использует только общедоступные источники и несколько LLM. В исследовании с одобрения этической комиссии ETH Zurich около 140 добровольцев получили досье стоимостью около $100; 89 прошли полную оценку. 80% отметили хотя бы один факт как «шокирующий», медианный участник был удивлён 11 фактами, 27% оценили потенциальный вред как высокий. Участники оценили объём работы в медиане 30 часов (около $2200 по ставке детектива $72/ч); 12% считают, что человек не смог бы собрать сопоставимое досье. В сравнении с тремя профессиональными детективами на вопросах о семи добровольцах люди за 4 часа набрали 55% полноты, агент достиг этого за $16 (не менее чем в 13 раз дешевле с 95% доверием) и закончил с 78% при среднем расходе $70. Агент применял нестандартные приёмы: перебор поддоменов, вывод часового пояса из коммитов Git, посимвольное извлечение девичьей фамилии через фильтр генеалогического сайта, сверку фото с контактами второго уровня.",
  "key_findings": [
    "Агент сравнялся с профессиональными детективами (55% полноты) за $16 — в 18 раз дешевле; итоговый результат агента — 78%.",
    "Участники оценили точность досье в среднем на 8,2/10; 76% — как высокую, низких оценок не было.",
    "80% участников нашли в досье хотя бы один «шокирующий» факт: измены, скрытых родственников, домашние адреса.",
    "Агент выполняет действия за пределами веб-поиска — перебор поддоменов, анализ коммитов Git, перебор фильтров сайтов.",
    "Защита приватности «за счёт стоимости» исчезает: досье на любого человека становится дешёвым и масштабируемым."
  ],
  "stats": [
    {
      "value": "18×",
      "label": "дешевле профессиональных детективов при равной полноте"
    },
    {
      "value": "89",
      "label": "участников прошли полную оценку досье"
    },
    {
      "value": "8,2/10",
      "label": "средняя оценка точности досье участниками"
    },
    {
      "value": "30 ч",
      "label": "медианная оценка эквивалентной работы человека"
    }
  ],
  "recommendations": [
    "Учитывать дешёвое ИИ-профилирование в моделях угроз для руководителей и сотрудников (целевой фишинг, вишинг, дипфейки).",
    "Сокращать цифровой след: личные домены, публичные коммиты, родословные и социальные связи.",
    "Регуляторам рассматривать правовые ограничения на массовое автоматизированное составление досье."
  ],
  "why_it_matters": "Сбор разведданных о жертве — самый трудоёмкий этап целевых атак; ИИ-агенты удешевляют его на порядок и делают адресную социальную инженерию массовой.",
  "source_note": "Препринт arXiv:2612.02638 (01.12.2026), 43 страницы; выжимка по полному тексту. Исследование одобрено этической комиссией ETH Zurich (26 ETHICS-179).",
  "limits": "Небольшие выборки: 89 участников оценки досье и 7 субъектов со всего 3 детективами в сравнительном тесте. Участники — добровольцы, привлечённые через знакомства и объявления, что может смещать выборку. Оценки точности и трудозатрат субъективны. Используемые модели в основном проприетарные; задачи теста отличаются от реальной работы детективов. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "ETH Zurich researchers built an agent that compiles a dossier on a person from public sources. On a closed set of questions about family, relationships and location, the agent matched professional private investigators at 18x lower cost, and 89 volunteers rated the accuracy of their own dossiers at 8.2 out of 10 on average.",
    "summary": "The agent uses only publicly queryable sources and several LLMs. In an ethics-approved study, dossiers costing about $100 were generated for some 140 volunteers; 89 completed the full evaluation. 80% flagged at least one fact as 'shocked it found this', the median participant was surprised by 11 facts, and 27% rated the potential harm as high. Participants estimated a median of 30 hours of equivalent human work (about $2,200 at the $72/h investigator rate); 12% believed no person could produce a comparable dossier. Against three professional investigators on questions about seven volunteers, humans reached 55% recall after 4 hours; the agent reached that for $16 (at least 13x cheaper with 95% confidence) and finished at 78% with $70 average spend. The agent used unusual methods: subdomain brute-forcing, inferring time zones from Git commits, extracting a maiden name character by character via a genealogy site filter and matching a photo against second-degree contacts.",
    "key_findings": [
      "The agent matched professional investigators (55% recall) for $16, 18x cheaper; its final score was 78%.",
      "Participants rated dossier accuracy at 8.2/10 on average; 76% rated it highly accurate and none rated it low.",
      "80% of participants found at least one 'shocking' fact: affairs, hidden relatives, home addresses.",
      "The agent acts beyond web search: subdomain brute-forcing, Git commit analysis, site filter enumeration.",
      "Privacy protected by cost disappears: a dossier on anyone becomes cheap and scalable."
    ],
    "stats": [
      {
        "value": "18x",
        "label": "cheaper than professional investigators at equal recall"
      },
      {
        "value": "89",
        "label": "participants completed the dossier evaluation"
      },
      {
        "value": "8.2/10",
        "label": "average participant rating of dossier accuracy"
      },
      {
        "value": "30 h",
        "label": "median estimate of equivalent human work"
      }
    ],
    "recommendations": [
      "Include cheap AI profiling in threat models for executives and staff (spear phishing, vishing, deepfakes).",
      "Reduce digital footprint: personal domains, public commits, genealogy records and social connections.",
      "Regulators should consider legal limits on mass automated dossier building."
    ],
    "why_it_matters": "Reconnaissance on the victim is the most labour-intensive stage of targeted attacks; AI agents make it an order of magnitude cheaper and turn tailored social engineering into a mass activity.",
    "source_note": "arXiv preprint 2612.02638 (1 December 2026), 43 pages; summarised from the full text. Approved by the ETH Zurich Ethics Commission (26 ETHICS-179).",
    "limits": "Small samples: 89 participants in the dossier review and 7 subjects with only 3 investigators in the comparison. Participants were volunteers recruited via outreach and flyers, which may bias the sample. Accuracy and effort ratings are subjective. Mostly proprietary models were used; benchmark tasks differ from real investigative work. The preprint has not been peer reviewed."
  }
});
