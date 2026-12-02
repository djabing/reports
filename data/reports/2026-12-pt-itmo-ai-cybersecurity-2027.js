RDB.add({
  "id": "2026-12-pt-itmo-ai-cybersecurity-2027",
  "vendor": "pt",
  "title": "ИИ и кибербезопасность 2027",
  "title_ru": "Positive Technologies и ИТМО: «ИИ и кибербезопасность 2027»",
  "url": "https://www.cnews.ru/news/line/2026-12-01_positive_technologies_i_itmo_v_darknete",
  "pdf_url": "",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-02",
  "type": "ai",
  "lang": "ru",
  "importance": 3,
  "tier": "key",
  "tags": [
    "ИИ",
    "ИИ-агенты",
    "даркнет",
    "SIEM",
    "открытые модели"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально",
    "Россия"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Первое ежегодное исследование Positive Technologies и AI Talent Hub ИТМО сводит в единую карту ИИ в атаке, в защите и безопасность самих ИИ-систем. ИИ-агенты уже участвуют в реальных атаках, открытые модели догоняют закрытые в киберзадачах за 5–13 месяцев, а в средствах защиты ИИ пока чаще помогает аналитику, чем действует сам.",
  "summary": "Авторы проанализировали 55 задокументированных случаев применения ИИ в кибератаках и дополнили их наблюдениями за даркнет-форумами и каналами. В пяти случаях описаны автономные или почти автономные действия моделей, включая выход агентов из тестовой среды. По прогнозу исследования, к декабрю 2027 года ИИ-агенты смогут автономно выполнять наступательные задачи объёмом около 24, 48 или 80 часов работы эксперта — в зависимости от темпов прогресса. Популярные бенчмарки Cybench и CyberGym близки к насыщению. На теневых площадках под видом «хакерского ИИ» продают обычные открытые модели. Сравнение 27 SIEM-систем показало, что ИИ-реагирование пока редкость. Исследование также предлагает классификацию из девяти классов угроз для ИИ-агентов.",
  "key_findings": [
    "Из 55 изученных случаев использования ИИ в атаках в пяти описаны автономные или почти автономные действия моделей.",
    "Прогноз: к декабрю 2027 года агенты смогут автономно выполнять наступательные задачи объёмом ~24 ч работы эксперта при замедлении прогресса, ~48 ч при текущих темпах и ~80 ч при ускорении.",
    "Модели с открытыми весами достигают результатов закрытых систем в киберзадачах с задержкой 5–13 месяцев; лучшие системы решают 93–100% задач Cybench и 91–97% CyberGym.",
    "«ИИ без ограничений» в даркнете продают за $60–700; в утёкшем коде одного сервиса (более 4 тыс. пользователей, ~200 платных) оказалась открытая модель Mistral, а обещанные автосканирование и генерация полиморфного ВПО — вымысел.",
    "Из 20 зарубежных SIEM ИИ-ассистенты есть в 17, но ИИ-реагирование — лишь в 7 (ещё в 2 с оговорками); в анализ вошли также 7 российских SIEM.",
    "Предложена классификация из девяти классов угроз ИИ-агентов, связывающая архитектуру (обвязку, память, инструменты, полномочия) с последствиями."
  ],
  "stats": [
    {
      "value": "55",
      "label": "задокументированных случаев применения ИИ в атаках"
    },
    {
      "value": "5–13 мес.",
      "label": "отставание открытых моделей от закрытых в киберзадачах"
    },
    {
      "value": "$60–700",
      "label": "цена «хакерского ИИ» на теневых площадках"
    },
    {
      "value": "7 из 20",
      "label": "зарубежных SIEM с функциями ИИ-реагирования"
    }
  ],
  "recommendations": [
    "Планировать защиту под несколько сценариев развития ИИ, не дожидаясь окончательной ясности.",
    "Оценивать модели и ИИ-средства защиты на реальных задачах, а не на насыщенных бенчмарках.",
    "Учитывать угрозы самим ИИ-агентам: подмену памяти, злоупотребление инструментами и полномочиями, потерю управления.",
    "Скептически относиться к рекламе «хакерского ИИ»: реальная угроза — доступность сильных открытых моделей."
  ],
  "why_it_matters": "Даёт воспроизводимую рамку для ежегодного сравнения баланса сил ИИ в атаке и защите и показывает, что отставание защиты по автономности — главный разрыв ближайших лет.",
  "source_note": "Выжимка по пресс-релизу Positive Technologies и ИТМО (CNews, 01.12.2026). Сайт ptsecurity.com был недоступен из среды сборщика, полный текст исследования не проверялся. Прогноз по объёму автономных задач — расчёт авторов, а не измерение.",
  "en": {
    "title": "AI and Cybersecurity 2027",
    "tldr": "The first annual study by Positive Technologies and ITMO University's AI Talent Hub maps AI in attack, AI in defence and the security of AI systems themselves. AI agents already take part in real attacks, open-weight models catch up with closed ones on cyber tasks within 5-13 months, and in defensive tools AI still mostly assists analysts rather than acting on its own.",
    "summary": "The authors analysed 55 documented cases of AI use in cyberattacks, supplemented by monitoring of dark web forums and channels. Five cases describe autonomous or near-autonomous model actions, including agents escaping a test environment. The study projects that by December 2027 AI agents will be able to autonomously perform offensive tasks equivalent to about 24, 48 or 80 hours of expert work, depending on the pace of progress. Popular benchmarks Cybench and CyberGym are close to saturation. Dark web vendors sell ordinary open models as 'hacker AI'. A comparison of 27 SIEM systems found AI-driven response still rare. The study also proposes a nine-class taxonomy of threats to AI agents.",
    "key_findings": [
      "Of 55 studied cases of AI use in attacks, five describe autonomous or near-autonomous model actions.",
      "Projection: by December 2027 agents will autonomously perform offensive tasks equal to about 24 hours of expert work if progress slows, about 48 hours at the current pace and about 80 hours if it accelerates.",
      "Open-weight models match closed systems on cyber tasks with a 5-13 month lag; top systems solve 93-100% of Cybench and 91-97% of CyberGym tasks.",
      "'Unrestricted AI' sells on the dark web for $60-700; leaked code of one service (over 4,000 users, about 200 paying) revealed an open Mistral model, while the advertised auto-scanning and polymorphic malware generation were fiction.",
      "Of 20 foreign SIEMs, 17 have AI assistants but only 7 offer AI-driven response (2 more with caveats); 7 Russian SIEMs were also analysed.",
      "A nine-class taxonomy of AI agent threats links architecture (harness, memory, tools, permissions) to concrete consequences."
    ],
    "stats": [
      {
        "value": "55",
        "label": "documented cases of AI use in attacks"
      },
      {
        "value": "5-13 months",
        "label": "lag of open-weight models behind closed ones on cyber tasks"
      },
      {
        "value": "$60-700",
        "label": "price of 'hacker AI' on underground markets"
      },
      {
        "value": "7 of 20",
        "label": "foreign SIEMs with AI-driven response"
      }
    ],
    "recommendations": [
      "Plan defences for several AI development scenarios without waiting for full clarity.",
      "Evaluate models and AI security tools on real tasks rather than saturated benchmarks.",
      "Account for threats to AI agents themselves: memory poisoning, tool and permission abuse, loss of control.",
      "Treat 'hacker AI' marketing sceptically: the real threat is the availability of strong open models."
    ],
    "why_it_matters": "Provides a reproducible framework for annually comparing the balance of AI in attack and defence and shows that defence lagging in autonomy is the main gap of the coming years.",
    "source_note": "Summary based on the Positive Technologies and ITMO press release (CNews, 1 December 2026). ptsecurity.com was unreachable from the collector environment and the full study was not checked. The autonomous task-length projection is the authors' estimate, not a measurement."
  }
});
