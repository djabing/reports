RDB.add({
  "id": "2026-12-unit42-black-october",
  "vendor": "unit42",
  "title": "Black October and This Moment in Cybersecurity",
  "title_ru": "Unit 42: «Чёрный октябрь» — число и сложность инцидентов резко выросли из-за ИИ",
  "url": "https://unit42.paloaltonetworks.com/black-october/",
  "pdf_url": "",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-02",
  "type": "landscape",
  "lang": "en",
  "importance": 3,
  "tier": "analytics",
  "tags": [
    "реагирование на инциденты",
    "агентные атаки",
    "ИИ",
    "кража данных"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [
    "The Com"
  ],
  "malware": [
    "ARTEX",
    "Cairn",
    "CyberStrikeAI"
  ],
  "cves": [],
  "ttps": [],
  "tldr": "По данным реагирования Unit 42, число IR-кейсов в 2026 году растёт более чем на 30% к 2025-му, причём почти весь рост пришёлся на октябрь и ноябрь, а трудозатраты на кейс выросли на 63%. Около двух третей дополнительных часов — инциденты с использованием ИИ атакующими.",
  "summary": "Unit 42 подводит итоги периода, который отрасль назвала «Чёрным октябрём», — серии громких инцидентов на фоне массового применения агентных наступательных фреймворков (ARTEX, Cairn, CyberStrikeAI). Агенты действуют методом проб и ошибок, атакуют разные системы одновременно и генерируют гораздо больше криминалистических данных, что удлиняет расследования. Параллельно растёт число находок уязвимостей: участники Project Glasswing получили почти 38 тыс. находок за семь месяцев, из них лишь две связаны с подтверждённой эксплуатацией. Кейсы кражи данных без шифрования выросли в 3–5 раз, а группы из экосистемы The Com и вишинг на службу поддержки дали более половины трудозатрат по таким кейсам. Unit 42 призывает перейти к автономному сдерживанию.",
  "key_findings": [
    "Число IR-кейсов Unit 42 в 2026 году идёт на рост более чем на 30% к 2025 году; основной вклад дали октябрь и ноябрь.",
    "Часы на один инцидент выросли в среднем на 63%; около двух третей прироста — кейсы с применением ИИ атакующими.",
    "Кейсы кражи данных без шифрования выросли в 3–5 раз; на группы The Com и вишинг службы поддержки пришлось более 50% часов по кейсам кражи данных.",
    "По анализу VulnCheck от 09.11.2026, участники Project Glasswing сделали почти 38 тыс. находок за семь месяцев, но лишь две связаны с эксплуатацией в реальных атаках.",
    "Благодаря собственным агентным инструментам Unit 42 прогнозирует рост числа находок threat hunting и уведомлений клиентов на 190% в 2026 году."
  ],
  "stats": [
    {
      "value": "+30%+",
      "label": "рост числа IR-кейсов в 2026 г. к 2025 г. (прогноз по текущему темпу)"
    },
    {
      "value": "+63%",
      "label": "рост трудозатрат на один инцидент"
    },
    {
      "value": "×3–5",
      "label": "рост кейсов кражи данных без шифрования"
    },
    {
      "value": "~38 тыс.",
      "label": "находок Project Glasswing за 7 месяцев, 2 — с эксплуатацией"
    }
  ],
  "recommendations": [
    "Отказаться от фиксированных циклов патчинга для периметра: патчить сразу или убирать системы из интернета.",
    "Исходить из компрометации учётных записей: FIDO2/фишингоустойчивая MFA, JIT-авторизация для любого перемещения.",
    "Заранее утвердить автоматические действия по сдерживанию без согласования человеком.",
    "Обеспечить глобальный отзыв и ротацию API-ключей и сессионных cookie за 15 минут."
  ],
  "why_it_matters": "Это одно из первых количественных подтверждений от крупной IR-команды, что агентные атаки увеличивают не только число, но и стоимость расследований — а значит, требуют автоматизации реагирования.",
  "source_note": "Блог Unit 42 (Palo Alto Networks) от 01.12.2026. Данные — собственная статистика реагирования на инциденты; рост за 2026 год — экстраполяция на полный год. Данные о Project Glasswing — со ссылкой на анализ VulnCheck. Материал содержит продвижение услуг вендора.",
  "en": {
    "tldr": "According to Unit 42 incident response data, IR cases in 2026 are on pace to grow by more than 30% over 2025, with October and November accounting for almost all of the surge, while hours per case rose 63%. About two-thirds of the extra hours involve attacker use of AI.",
    "summary": "Unit 42 reviews the period the industry dubbed 'Black October', a run of high-profile incidents amid mass use of agentic offensive frameworks (ARTEX, Cairn, CyberStrikeAI). Agents work by trial and error, hit several system types at once and generate far more forensic data, lengthening investigations. Vulnerability findings are also surging: Project Glasswing partners logged nearly 38,000 findings in seven months, only two linked to confirmed exploitation. Data theft without encryption cases rose three to five times, and Com-associated groups and help desk vishing accounted for over half of hours on such cases. Unit 42 calls for a shift to autonomous containment.",
    "key_findings": [
      "Unit 42 IR cases are on pace to grow more than 30% in 2026 versus 2025, driven mainly by October and November.",
      "Hours per incident rose 63% on average; about two-thirds of the increase comes from cases involving attacker use of AI.",
      "Data theft without encryption cases rose three to five times; Com groups and help desk vishing accounted for over 50% of data-theft engagement hours.",
      "Per VulnCheck's 9 November 2026 analysis, Project Glasswing partners made nearly 38,000 findings in seven months, only two linked to in-the-wild exploitation.",
      "Thanks to its own agentic tooling, Unit 42 projects a 190% increase in threat hunt findings and customer notifications in 2026."
    ],
    "stats": [
      {
        "value": "+30%+",
        "label": "growth in IR cases in 2026 vs 2025 (projected at current pace)"
      },
      {
        "value": "+63%",
        "label": "increase in hours per incident"
      },
      {
        "value": "x3-5",
        "label": "growth in data theft without encryption cases"
      },
      {
        "value": "~38K",
        "label": "Project Glasswing findings in 7 months, 2 exploited"
      }
    ],
    "recommendations": [
      "Drop fixed patch cadences for edge systems: patch immediately or take systems off the internet.",
      "Assume identity compromise: FIDO2/phishing-resistant MFA and JIT authorisation for any movement.",
      "Pre-approve well-defined containment actions that run without human sign-off.",
      "Ensure API keys and session cookies can be revoked and rotated globally within 15 minutes."
    ],
    "why_it_matters": "One of the first quantitative confirmations from a major IR team that agentic attacks increase not only the number but also the cost of investigations, which demands automated response.",
    "source_note": "Unit 42 (Palo Alto Networks) blog, 1 December 2026. Data: the team's own incident response statistics; 2026 growth is a full-year projection. Project Glasswing figures are cited from VulnCheck's analysis. The piece includes promotion of vendor services."
  }
});
