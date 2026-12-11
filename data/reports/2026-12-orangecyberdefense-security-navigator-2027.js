RDB.add({
  "id": "2026-12-orangecyberdefense-security-navigator-2027",
  "vendor": "orangecyberdefense",
  "title": "Security Navigator 2027",
  "title_ru": "Security Navigator 2027: жертв вымогателей за 9 месяцев больше, чем за весь 2025 год, платят реже, а атак, делегированных ИИ, — 18 против одной",
  "url": "https://www.orangecyberdefense.com/global/security-navigator",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-11",
  "type": "landscape",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "tags": ["вымогательство", "программы-вымогатели", "наступательный ИИ", "агентные фреймворки атак", "уязвимости", "годовой отчёт", "социальная инженерия"],
  "sectors": ["Все отрасли", "Промышленность", "Здравоохранение"],
  "regions": ["Глобально", "Европа", "Испания", "Франция"],
  "actors": ["Qilin"],
  "malware": ["ARTEX"],
  "cves": [],
  "ttps": ["T1486", "T1190", "T1078", "T1566"],
  "tldr": "Годовой обзор угроз Orange Cyberdefense по данным собственных SOC, сканирования уязвимостей и мониторинга сайтов утечек. С января по сентябрь 2026 года на сайтах утечек появилось 7515 жертв вымогателей — больше, чем за весь 2025 год (7097), хотя доля платящих в переговорах упала с 50% до менее чем 21%; число атак, где ИИ сам выполняет шаги, выросло с 1 до 18.",
  "summary": "Security Navigator 2027 — девятое ежегодное издание, основанное на детектировании инцидентов в клиентских SOC, данных о уязвимостях и разведке угроз Orange Cyberdefense. Главный сюжет — «парадокс вымогательства»: жертв на сайтах утечек за девять месяцев 2026 года больше, чем за весь 2025-й, а платят гораздо реже (по данным криптомониторинга GuidePoint, с 50% до менее 21%); исследователи объясняют это тем, что неплатящих чаще публикуют, а группировки компенсируют падение доходов числом атак. Активных групп — рекордные 151 (114 в 2025 году, 33 в 2020-м), пять крупнейших дают более 61% жертв, лидер Qilin — 1683 жертвы (+181%). Давление смещается в Европу: 1762 жертвы против 898 (+96%; Испания +121%, Франция +115%, Италия +87%, Германия +63%, Великобритания +43%), доля развивающихся рынков выросла с 10% до 19%, а доля США и Канады упала с 67% до 49%. Отраслевой рост: промышленность — более 70%, здравоохранение — 66%, инфраструктурные отрасли — 65%; МСБ — 48% жертв; атаки шифровальщиков примерно вдвое чаще приходятся на пятницу. В инцидентах SOC 57% приходятся на ненадлежащее использование инструментов (в том числе ИИ) и социальную инженерию; в одном наборе данных до 5% инцидентов — нарушения политик при использовании ИИ-ассистентов программирования. Отчёт вводит классификацию ИИ-атак (направляемые, делегированные, «отвязанные»): делегированных атак за девять месяцев 18 против одной годом ранее, эксплуатаций самих ИИ-систем — 25 против четырёх; по словам авторов, из девяти подтверждённых инцидентов с заметной ролью ИИ в октябре–ноябре шесть связаны с ARTEX. Раскрытых уязвимостей к концу сентября — 70 тыс. против около 49 тыс. за весь 2025 год, доля критических на клиентских системах удвоилась.",
  "key_findings": [
    "7515 жертв вымогателей на сайтах утечек за январь–сентябрь 2026 года — больше, чем за весь 2025 год (7097); при этом доля платящих в переговорах упала с 50% до менее 21%.",
    "Активных группировок — рекордные 151 (114 годом ранее); пять крупнейших дают более 61% жертв, Qilin — 1683 жертвы (+181%).",
    "Европа почти удвоила число жертв (898 → 1762, +96%), сильнее всего — Испания (+121%) и Франция (+115%); доля США и Канады упала с 67% до 49%.",
    "Атак, где ИИ сам принимает решения и выполняет шаги, — 18 за девять месяцев против одной в 2025 году; эксплуатаций ИИ-систем — 25 против четырёх.",
    "57% инцидентов в SOC — ненадлежащее использование инструментов и социальная инженерия; до 5% инцидентов в одном наборе — нарушения политик при работе с ИИ-ассистентами программирования.",
    "Раскрытых уязвимостей к концу сентября — 70 тыс. против ~49 тыс. за весь 2025 год; доля критических на клиентских системах удвоилась."
  ],
  "stats": [
    { "value": "7515", "label": "жертв вымогателей на сайтах утечек за январь–сентябрь 2026 года" },
    { "value": "50% → <21%", "label": "доля жертв, плативших выкуп в переговорах (2025 → 2026)" },
    { "value": "+96%", "label": "рост числа жертв в Европе (898 → 1762)" },
    { "value": "1 → 18", "label": "атак, делегированных ИИ (весь 2025 → январь–сентябрь 2026)" }
  ],
  "recommendations": [
    "Закрывать основные точки входа — открытые приложения, украденные учётные данные и скомпрометированные аккаунты: по данным отчёта, через них идут и атаки с ИИ.",
    "Сокращать время от раскрытия уязвимости до патча: ИИ ускоряет эксплуатацию, а число раскрытий выросло более чем на 50%.",
    "Для ИИ-агентов ограничивать доступ и действия и заранее определять точки, где решение возвращается человеку («cyber by design»).",
    "Готовить реагирование к выходным (атаки чаще в пятницу) и к сценариям подрыва доверия — дезинформации и преувеличенных заявлений об утечках."
  ],
  "why_it_matters": "Один из крупнейших европейских провайдеров MDR фиксирует расхождение числа жертв и выплат и первые количественные данные об атаках, делегированных ИИ, — ориентир для оценки рисков вымогательства в 2027 году, особенно для Европы.",
  "source_note": "Выжимка по официальному пресс-релизу Orange от 10.12.2026 (newsroom.orange.com) и репортажу Infosecurity Magazine с презентации отчёта в Лондоне; полный PDF за формой регистрации не читался. Цифры о росте жертв выше 10 тыс. после закрытия отчёта и об ARTEX — слова исследователей на презентации. Данные о жертвах основаны на сайтах утечек, а не на подтверждённых инцидентах.",
  "en": {
    "tldr": "Orange Cyberdefense's annual threat landscape report based on its own SOC, vulnerability scanning and leak-site monitoring data. From January to September 2026, 7,515 extortion victims appeared on leak sites, more than in all of 2025 (7,097), even though the share paying during negotiations fell from 50% to under 21%; attacks in which AI executes steps itself rose from 1 to 18.",
    "summary": "Security Navigator 2027 is the ninth annual edition, based on incident detections in customer SOCs, vulnerability data and Orange Cyberdefense threat intelligence. The central theme is the 'extortion paradox': more leak-site victims in nine months of 2026 than in all of 2025, yet far fewer payments (per GuidePoint crypto monitoring, down from 50% to under 21%); researchers explain that non-payers are shamed more often and groups compensate for lower income with more attacks. Active groups reached a record 151 (114 in 2025, 33 in 2020); the top five account for over 61% of victims, with leader Qilin at 1,683 victims (+181%). Pressure shifts to Europe: 1,762 victims versus 898 (+96%; Spain +121%, France +115%, Italy +87%, Germany +63%, UK +43%); emerging markets' share rose from 10% to 19%, while the US and Canada fell from 67% to 49%. Sector growth: manufacturing over 70%, healthcare 66%, infrastructure-related sectors 65%; SMBs make up 48% of victims; ransomware attacks are about twice as frequent on Fridays. In SOC incidents, 57% involve misuse of tools (including AI) and social engineering; in one dataset up to 5% of incidents were policy violations with AI coding assistants. The report introduces a taxonomy of AI attacks (directed, delegated, detached): delegated attacks reached 18 in nine months versus one a year earlier, and exploitation of AI systems themselves 25 versus four; according to the authors, six of nine confirmed incidents with a discernible AI role in October-November involved ARTEX. Disclosed vulnerabilities reached 70,000 by end of September versus about 49,000 in all of 2025, and the share of critical ones on customer systems doubled.",
    "key_findings": [
      "7,515 extortion victims on leak sites in January-September 2026, more than in all of 2025 (7,097), while the share paying during negotiations fell from 50% to under 21%.",
      "A record 151 active groups (114 a year earlier); the top five account for over 61% of victims, Qilin for 1,683 (+181%).",
      "Europe almost doubled its victim count (898 -> 1,762, +96%), led by Spain (+121%) and France (+115%); the US and Canada share fell from 67% to 49%.",
      "Attacks in which AI makes decisions and executes steps itself: 18 in nine months versus one in 2025; exploitation of AI systems: 25 versus four.",
      "57% of SOC incidents are tool misuse and social engineering; up to 5% of incidents in one dataset are policy violations involving AI coding assistants.",
      "Disclosed vulnerabilities reached 70,000 by end of September versus about 49,000 in all of 2025; the share of critical ones on customer systems doubled."
    ],
    "stats": [
      { "value": "7,515", "label": "extortion victims on leak sites, January-September 2026" },
      { "value": "50% -> <21%", "label": "share of victims paying during negotiations (2025 -> 2026)" },
      { "value": "+96%", "label": "growth in European victims (898 -> 1,762)" },
      { "value": "1 -> 18", "label": "AI-delegated attacks (full 2025 -> January-September 2026)" }
    ],
    "recommendations": [
      "Close the main entry points - exposed applications, stolen credentials and compromised accounts: per the report, AI-enabled attacks use them too.",
      "Shorten time from disclosure to patch: AI accelerates exploitation and disclosures grew by more than 50%.",
      "For AI agents, restrict access and actions and define in advance where decisions return to a human ('cyber by design').",
      "Prepare response for weekends (attacks peak on Fridays) and for trust-undermining scenarios - disinformation and exaggerated breach claims."
    ],
    "why_it_matters": "One of Europe's largest MDR providers documents a divergence between victim counts and payments plus the first quantitative data on AI-delegated attacks - a benchmark for assessing extortion risk in 2027, especially in Europe.",
    "source_note": "Summary based on Orange's official press release of 10 December 2026 (newsroom.orange.com) and Infosecurity Magazine's coverage of the London launch; the full PDF behind a registration form was not read. The post-cut-off figure of over 10,000 victims and the ARTEX figure are researchers' statements at the launch. Victim data is based on leak sites, not confirmed incidents."
  }
});
