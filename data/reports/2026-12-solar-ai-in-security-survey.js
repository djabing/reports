RDB.add({
  "id": "2026-12-solar-ai-in-security-survey",
  "vendor": "solar",
  "title": "«Солар»: 57% представителей бизнеса в РФ сообщили, что их компании разрешают использование публичного ИИ",
  "title_ru": "Solar 4RAYS, опрос 298 специалистов на ZeroNights и SOC Forum 2026: 95% ИБ-специалистов используют нейросети, 57% компаний разрешают публичный ИИ, 18% видят утечки как главный негативный эффект",
  "url": "https://rt-solar.ru/events/news/7392/",
  "pdf_url": "",
  "published": "2026-12-17",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "ai",
  "lang": "ru",
  "importance": 1,
  "tier": "analytics",
  "tags": ["опрос", "ИИ в защите", "публичные нейросети", "теневой ИИ", "утечки данных", "ИИ-агенты"],
  "sectors": ["Кросс-отраслевой"],
  "regions": ["Россия"],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Опрос Solar 4RAYS среди 298 специалистов ИТ и ИБ на ZeroNights и SOC Forum 2026: 57% компаний разрешают сотрудникам публичные нейросети (45% — только с обезличенными данными), 23% полностью запрещают, у 7% правил нет. 95% ИБ-специалистов уже используют ИИ, чаще всего для триажа событий и разбора логов, но 27% не готовы доверить ему действия, влияющие на информационные системы.",
  "summary": "Центр исследования киберугроз Solar 4RAYS опросил 298 технических специалистов и руководителей в сфере ИТ и ИБ на конференциях ZeroNights и SOC Forum 2026; результаты опубликованы двумя частями 15 и 17 декабря. Политики компаний: использование публичных нейросетей разрешено в 57% случаев (45% — только с обезличенными данными, 13% — без ограничений), 12% допускают работу с ИИ в изолированной среде, 23% полностью запрещают публичные ИИ-сервисы, у 7% чётких правил нет. Среди инструментов чаще всего упоминались Claude (25%), ChatGPT (18%), DeepSeek (16%) и Qwen (около 10%); 14% используют ИИ-агентов или MCP, 7% — локальные модели, 5% — корпоративные ИИ-решения. Среди негативных эффектов внедрения ИИ и агентов респонденты назвали утечки данных и нарушение конфиденциальности (18%), усиление киберугроз и новые уязвимости (16%) и проблемы с качеством результатов (14%). Аналитик Solar 4RAYS Никита Прямухин предупреждает, что риск утечек сохраняется даже при регламентах: сотрудник может удалить персональные данные, но оставить в запросе ключи доступа к корпоративным системам, а ИИ-агенты с доступом к системам из-за ошибки или внешнего воздействия могут выгрузить или изменить данные. 95% ИБ-специалистов уже используют нейросети: 42% поручают им триаж событий, обработку логов и разбор технической информации, по 28% — программирование и документацию, 18% — поиск информации и OSINT. Без участия человека 27% не готовы передавать ИИ операции, влияющие на информационные системы (блокировки, изменение настроек защиты, пентест), 19% — конфиденциальную информацию и закрытый код, 18% — углублённое расследование инцидентов, 16% — окончательные решения. Среди представителей бизнеса 55% уже изучают рынок ИБ-решений на базе ИИ, 23% планируют внедрение в ближайшие два года. По оценке «Солара», поток событий ИБ на среднего заказчика за три года вырос в семь раз при неизменном числе аналитиков.",
  "key_findings": [
    "57% компаний разрешают использование публичных нейросетей (45% — только с обезличенными данными), 23% полностью запрещают, у 7% правил нет.",
    "18% респондентов назвали утечки данных и нарушение конфиденциальности главным негативным эффектом внедрения ИИ, 16% — усиление киберугроз и новые уязвимости.",
    "14% используют ИИ-агентов или MCP, что расширяет риск выгрузки или изменения данных агентами при ошибке или внешнем воздействии.",
    "95% ИБ-специалистов используют нейросети; чаще всего (42%) им поручают триаж событий и разбор логов.",
    "27% не готовы без участия человека доверить ИИ действия, влияющие на информационные системы, 16% — окончательные решения по инцидентам."
  ],
  "stats": [
    { "value": "298", "label": "респондентов (ZeroNights и SOC Forum 2026)" },
    { "value": "57%", "label": "компаний разрешают сотрудникам публичные нейросети" },
    { "value": "95%", "label": "ИБ-специалистов уже используют нейросети в работе" },
    { "value": "18%", "label": "назвали утечки данных главным негативным эффектом ИИ" }
  ],
  "recommendations": [
    "Автоматизировать контроль данных, передаваемых в нейросети, включая поиск ключей доступа и секретов в запросах, а не только персональных данных.",
    "Ограничивать права ИИ-агентов с доступом к корпоративным системам и выявлять потенциально опасные запросы и инструкции.",
    "Оставлять за человеком операции, меняющие состояние систем, и окончательные решения по инцидентам, используя ИИ как первую линию обработки событий."
  ],
  "why_it_matters": "Опрос показывает, что публичные нейросети и агенты уже массово вошли в работу российских ИТ- и ИБ-команд, а регламенты не закрывают риск утечек секретов через запросы — это новая поверхность для инсайдерских инцидентов.",
  "source_note": "Выжимка по двум пресс-релизам ГК «Солар» о едином опросе Solar 4RAYS (rt-solar.ru, 15.12.2026 — https://rt-solar.ru/events/news/7381/ и 17.12.2026). Выборка — участники профильных конференций (298 человек), не репрезентативна для всего бизнеса; распределение между техническими и управленческими специалистами и погрешность не раскрыты, в ряде вопросов допускалось несколько ответов. В материалах упоминаются продукты вендора (Solar AI Firewall, Solar JSOC ONE).",
  "en": {
    "title": "Solar: 57% of business representatives in Russia say their companies allow public AI",
    "tldr": "A Solar 4RAYS survey of 298 IT and security professionals at ZeroNights and SOC Forum 2026: 57% of companies allow employees to use public neural networks (45% only with anonymised data), 23% ban them outright, and 7% have no rules. 95% of security specialists already use AI, most often for event triage and log analysis, but 27% are not ready to trust it with actions that affect information systems.",
    "summary": "The Solar 4RAYS cyber threat research centre surveyed 298 technical specialists and managers in IT and security at the ZeroNights and SOC Forum 2026 conferences; results were published in two parts on 15 and 17 December. Company policies: public neural networks are allowed in 57% of cases (45% only with anonymised data, 13% without restrictions), 12% allow AI in an isolated environment, 23% ban public AI services entirely, and 7% have no clear rules. The most frequently mentioned tools were Claude (25%), ChatGPT (18%), DeepSeek (16%) and Qwen (about 10%); 14% use AI agents or MCP, 7% local models and 5% corporate AI solutions. Among the negative effects of adopting AI and agents, respondents named data leaks and breaches of confidentiality (18%), increased cyber threats and new vulnerabilities (16%) and output quality problems (14%). Solar 4RAYS analyst Nikita Pryamukhin warns that leak risk persists even where use is regulated: an employee may remove personal data but leave access keys to corporate systems in a prompt, and AI agents with system access may export or alter data through error or external manipulation. 95% of security specialists already use neural networks: 42% delegate event triage, log processing and technical analysis, 28% each programming and documentation, and 18% information search and OSINT. Without human involvement, 27% are not ready to hand AI operations that affect information systems (blocking, changing security settings, pentesting), 19% confidential information and proprietary code, 18% in-depth incident investigation and 16% final decisions. Among business representatives, 55% are already exploring AI-based security products and 23% plan adoption within two years. Solar estimates that the flow of security events per average customer has grown sevenfold in three years with the same number of analysts.",
    "key_findings": [
      "57% of companies allow public neural networks (45% only with anonymised data), 23% ban them entirely, and 7% have no rules.",
      "18% of respondents named data leaks and breaches of confidentiality as the main negative effect of AI adoption, and 16% increased cyber threats and new vulnerabilities.",
      "14% use AI agents or MCP, widening the risk of agents exporting or altering data through error or external manipulation.",
      "95% of security specialists use neural networks; most often (42%) they delegate event triage and log analysis.",
      "27% are not ready to let AI perform actions that affect information systems without a human, and 16% final incident decisions."
    ],
    "stats": [
      { "value": "298", "label": "respondents (ZeroNights and SOC Forum 2026)" },
      { "value": "57%", "label": "of companies allow employees to use public neural networks" },
      { "value": "95%", "label": "of security specialists already use neural networks at work" },
      { "value": "18%", "label": "named data leaks as the main negative effect of AI" }
    ],
    "recommendations": [
      "Automate control of data sent to neural networks, including detection of access keys and secrets in prompts, not only personal data.",
      "Restrict the permissions of AI agents with access to corporate systems and detect potentially dangerous prompts and instructions.",
      "Keep state-changing operations and final incident decisions with humans, using AI as the first line of event processing."
    ],
    "why_it_matters": "The survey shows that public neural networks and agents are already widely used by Russian IT and security teams, while policies do not close the risk of secrets leaking through prompts - a new surface for insider incidents.",
    "source_note": "Summary based on two Solar group press releases about a single Solar 4RAYS survey (rt-solar.ru, 15 December 2026 - https://rt-solar.ru/events/news/7381/ - and 17 December 2026). The sample consists of attendees of specialist conferences (298 people) and is not representative of business as a whole; the split between technical and managerial respondents and the margin of error are not disclosed, and several answers were allowed for some questions. The materials mention the vendor's products (Solar AI Firewall, Solar JSOC ONE)."
  }
});
