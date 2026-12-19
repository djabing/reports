RDB.add({
  "id": "2026-12-solar-4rays-forecast-2027",
  "vendor": "solar",
  "title": "Прогнозы развития киберугроз в 2027 году",
  "title_ru": "Solar 4RAYS: проверка прогнозов на 2026 год (13 из 20 сбылись) и 15 прогнозов киберугроз на 2027 год",
  "url": "https://rt-solar.ru/solar-4rays/blog/7370/",
  "pdf_url": "",
  "published": "2026-12-18",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "forecast",
  "lang": "ru",
  "importance": 3,
  "tier": "key",
  "tags": ["прогноз 2027", "ИИ-агенты", "ИИ в атаках", "веб-приложения", "отечественное ПО", "цепочка поставок", "хактивизм", "ClickFix", "теневой ИИ"],
  "sectors": ["Госсектор", "КИИ", "Кросс-отраслевой"],
  "regions": ["Россия"],
  "actors": ["Shedding Zmiy", "TeamPCP", "NGC5081"],
  "malware": ["RFRx003", "WindRelay", "SpyNote", "JADEPUFFER", "ARTEX", "Hexstrike-AI"],
  "cves": [],
  "ttps": ["T1190", "T1195.002", "T1199", "T1204.004", "T1588.005", "T1587.004"],
  "tldr": "Центр исследования киберугроз Solar 4RAYS проверил свои прогнозы на 2026 год (из 20 сбылись 13, частично 4, не подтвердились 3) и дал 15 прогнозов на 2027 год. Главная тема — ИИ: «демократизация» поиска уязвимостей и написания эксплойтов, переход к полностью автоматизированным целевым атакам, атаки на корпоративные и персональные ИИ-агенты; веб-приложения и отечественное ПО останутся главными точками входа.",
  "summary": "Годовой прогнозный материал Solar 4RAYS (ГК «Солар») состоит из двух частей. В ретроспективе 2026 года авторы признают сбывшимися 13 из 20 прогнозов: большинство атрибутированных сложных инцидентов связаны с проукраинскими группировками (в конце ноября найдена волна атак с инструментарием Shedding Zmiy); атрибуция усложнилась — в 2025 году группировку удалось определить в 54% сложных атак, в 2024-м — в 93%, а в 2026-м более половины сложных целевых атак надёжно не атрибутированы; доля атак через подрядчиков снизилась с 24% до примерно 18%; выросли атаки на отечественное ПО и на open source-репозитории (84 заражённые версии пакетов @tanstack/* от TeamPCP, 13 вредоносных NuGet-пакетов в ноябре). Не сбылись прогнозы о фокусе атакующих на Windows 10, о небезопасной десериализации как главном векторе RCE и о новых NFC-троянах. Microsoft за 2026 год закрыла более 2,6 тыс. уязвимостей — примерно втрое больше, чем годом ранее, только в ноябрьском Patch Tuesday — более 1000. Solar JSOC зафиксировал рост атак с ВПО более чем на треть за 9 месяцев. Прогнозы на 2027 год: ИИ позволит людям с базовыми знаниями искать уязвимости и писать эксплойты (в III квартале 2026 года число обнаруженных уязвимостей в России выросло на 28% к II кварталу — с 681 до 874); доля полностью автоматизированных целевых атак вырастет, эксплойты будут создаваться по патчам без публичных PoC, а открытые модели станут ключевым фактором опасности; веб-приложения останутся главным вектором проникновения; почтовые серверы, CMS, СЭД, ВКС и мессенджеры российского производства окажутся в фокусе; объём непроверенного ИИ-кода и Shadow AI расширит поверхность атаки, в том числе через открытые компоненты; хактивизм с физическим ущербом (водоканалы, отопление, охлаждение, энергетика, транспорт) станет регулярным; появятся атаки на корпоративные и персональные ИИ-агенты, массовые персонализированные атаки с агентными системами, ВПО со встроенными ИИ-моделями и сценарий «собери сейчас — расшифруй потом». Ожидается спад ClickFix после мер Microsoft и Apple и развитие защитных технологий против ИИ-атак — ИИ-ханипотов и «обратных» промпт-инъекций.",
  "key_findings": [
    "Из 20 прогнозов на 2026 год сбылись 13, частично — 4, не подтвердились 3 (фокус на Windows 10, десериализация как главный вектор RCE, новые NFC-трояны).",
    "Атрибуция усложнилась: группировку удалось определить в 93% сложных атак 2024 года и в 54% — 2025-го, а в 2026 году более половины сложных целевых атак надёжно не атрибутированы.",
    "Доля атак через подрядчиков снизилась с 24% в 2025 году до примерно 18% в 2026-м, но авторы не считают тренд исчерпанным.",
    "ИИ «демократизирует» атаки: в III квартале 2026 года число обнаруженных уязвимостей в России выросло на 28% к II кварталу (с 681 до 874), в I полугодии — на 59% год к году.",
    "В 2027 году ожидается переход к модели, где ИИ самостоятельно выполняет всю цепочку атаки, а также атаки на корпоративные и персональные ИИ-агенты.",
    "Хактивизм с физическим ущербом для водоснабжения, отопления, охлаждения, энергетики и транспорта, по прогнозу, станет регулярным."
  ],
  "stats": [
    { "value": "13 из 20", "label": "прогнозов на 2026 год сбылись полностью" },
    { "value": "~18%", "label": "доля атак через подрядчиков в 2026 году (24% в 2025-м)" },
    { "value": "+28%", "label": "рост числа обнаруженных уязвимостей в России в III кв. 2026 к II кв. (681 → 874)" },
    { "value": ">2,6 тыс.", "label": "уязвимостей закрыла Microsoft за 2026 год — примерно втрое больше, чем годом ранее" }
  ],
  "recommendations": [
    "Сократить время от публикации уязвимости до её закрытия на периметре: веб-приложения и отечественные почтовые серверы, CMS, СЭД и ВКС — главные точки входа.",
    "Ввести проверку безопасности ИИ-генерированного кода и инвентаризацию приложений, созданных вайб-кодингом и ИИ-агентами вне ИТ-служб.",
    "Ограничивать права корпоративных ИИ-агентов и учитывать сценарии их перехвата управления или остановки в модели угроз.",
    "Операторам КИИ и АСУ ТП готовиться к хактивистским атакам с физическими последствиями и закрывать старые уязвимости в промышленных системах (вывод портала по прогнозам отчёта)."
  ],
  "why_it_matters": "Один из немногих прогнозов, где вендор публично сверяет прошлогодние ожидания с фактами; совмещает данные Solar 4RAYS и Solar JSOC по российским инцидентам и задаёт повестку 2027 года — ИИ в атаках, отечественное ПО и угрозы КИИ.",
  "source_note": "Выжимка по первоисточнику — блогу Solar 4RAYS (rt-solar.ru, 18.12.2026). Отдельного раздела рекомендаций в материале нет: рекомендации сформулированы порталом на основе прогнозов. Часть цифр (ClickFix, HackerOne, Google) в материале приводится по данным третьих сторон.",
  "en": {
    "title": "Cyber threat forecasts for 2027",
    "tldr": "Solar 4RAYS reviewed its 2026 forecasts (13 of 20 came true, 4 partly, 3 did not) and issued 15 forecasts for 2027. AI is the main theme: the democratisation of vulnerability discovery and exploit writing, a shift to fully automated targeted attacks and attacks on corporate and personal AI agents; web applications and Russian-made software will remain the main entry points.",
    "summary": "The annual forecast piece from Solar 4RAYS (Solar group) has two parts. Looking back at 2026, the authors count 13 of 20 forecasts as fulfilled: most attributed complex incidents were linked to pro-Ukrainian groups (a wave of attacks using Shedding Zmiy tooling was found in late November); attribution got harder - a group was identified in 54% of complex attacks in 2025 and 93% in 2024, while in 2026 more than half of complex targeted attacks could not be reliably attributed; the share of attacks via contractors fell from 24% to about 18%; attacks on Russian-made software and on open-source repositories grew (84 infected versions of @tanstack/* packages by TeamPCP, 13 malicious NuGet packages in November). Forecasts about attackers focusing on Windows 10, insecure deserialisation as the main RCE vector and new NFC trojans did not come true. Microsoft fixed more than 2,600 vulnerabilities in 2026, roughly three times as many as a year earlier, including more than 1,000 in November's Patch Tuesday alone. Solar JSOC recorded growth of more than a third in malware-based attacks over nine months. Forecasts for 2027: AI will let people with basic skills find vulnerabilities and write exploits (in Q3 2026 the number of vulnerabilities discovered in Russia grew 28% on Q2, from 681 to 874); the share of fully automated targeted attacks will grow, exploits will be built from patches without public PoCs, and open models will become a key risk factor; web applications will remain the main intrusion vector; Russian-made mail servers, CMS, document management, video conferencing and messengers will be in focus; unreviewed AI code and shadow AI will widen the attack surface, including through open-source components; hacktivism causing physical damage (water, heating, cooling, energy, transport) will become regular; attacks on corporate and personal AI agents, mass personalised attacks by agentic systems, malware with embedded AI models and harvest-now-decrypt-later will emerge. ClickFix is expected to decline after Microsoft and Apple countermeasures, while defences against AI attacks such as AI honeypots and reverse prompt injections will develop.",
    "key_findings": [
      "Of 20 forecasts for 2026, 13 came true, 4 partly and 3 did not (focus on Windows 10, deserialisation as the main RCE vector, new NFC trojans).",
      "Attribution got harder: a group was identified in 93% of complex attacks in 2024 and 54% in 2025, while in 2026 more than half of complex targeted attacks could not be reliably attributed.",
      "The share of attacks via contractors fell from 24% in 2025 to about 18% in 2026, but the authors do not consider the trend exhausted.",
      "AI is democratising attacks: in Q3 2026 the number of vulnerabilities discovered in Russia grew 28% on Q2 (from 681 to 874), and 59% year on year in H1.",
      "In 2027 a shift is expected to a model where AI runs the entire attack chain on its own, along with attacks on corporate and personal AI agents.",
      "Hacktivism causing physical damage to water, heating, cooling, energy and transport systems is forecast to become regular."
    ],
    "stats": [
      { "value": "13 of 20", "label": "2026 forecasts fully came true" },
      { "value": "~18%", "label": "share of attacks via contractors in 2026 (24% in 2025)" },
      { "value": "+28%", "label": "growth in vulnerabilities discovered in Russia, Q3 vs Q2 2026 (681 to 874)" },
      { "value": ">2,600", "label": "vulnerabilities fixed by Microsoft in 2026 - about three times more than a year earlier" }
    ],
    "recommendations": [
      "Shorten the time from vulnerability disclosure to remediation on the perimeter: web applications and Russian-made mail servers, CMS, document management and video conferencing are the main entry points.",
      "Introduce security review of AI-generated code and an inventory of applications built through vibe coding and AI agents outside IT departments.",
      "Restrict the permissions of corporate AI agents and include hijacking or disruption of agents in the threat model.",
      "ICS and critical infrastructure operators should prepare for hacktivist attacks with physical consequences and close old vulnerabilities in industrial systems (portal's conclusion from the report's forecasts)."
    ],
    "why_it_matters": "One of the few forecasts in which a vendor publicly checks last year's expectations against facts; it combines Solar 4RAYS and Solar JSOC data on Russian incidents and sets the 2027 agenda - AI in attacks, Russian-made software and threats to critical infrastructure.",
    "source_note": "Summary based on the primary source, the Solar 4RAYS blog (rt-solar.ru, 18 December 2026). The piece has no separate recommendations section: recommendations were drawn up by the portal from the forecasts. Some figures (ClickFix, HackerOne, Google) are cited from third parties."
  }
});
