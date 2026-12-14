RDB.add({
  "id": "2026-12-unit42-ir-tipping-point",
  "vendor": "unit42",
  "title": "Incident Response at a Tipping Point: Why Agentic Attacks Demand Faster Decisions",
  "title_ru": "Unit 42: реагирование на инциденты на переломе — IR-кейсов в 2026 году больше на 30%, часов на кейс больше на 63%, агентные атаки требуют более быстрых решений",
  "url": "https://unit42.paloaltonetworks.com/incident-response-tipping-point/",
  "pdf_url": "",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "landscape",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "реагирование на инциденты",
    "агентные атаки",
    "агентные фреймворки атак",
    "кража данных",
    "управление уязвимостями",
    "сдерживание инцидентов"
  ],
  "sectors": [],
  "regions": [
    "Глобально"
  ],
  "tldr": "Unit 42 рассчитывает обработать в 2026 году более чем на 30% больше IR-кейсов, чем в 2025-м, причём основной рост пришёлся на октябрь и ноябрь. Часы на кейс выросли на 63%, около двух третей прироста — дела, где атакующие использовали ИИ; кейсы кражи данных без шифрования выросли в 3–5 раз.",
  "summary": "По оценке Unit 42, атакующие достигли переломной точки в освоении агентных фреймворков атак, а открытые модели стали достаточно мощными, чтобы их приводить в действие; общедоступные фреймворки вроде Cairn, ARTEX и CyberStrike AI дают злоумышленникам с низкой и средней квалификацией гораздо больше возможностей. Такие фреймворки действуют методом проб и ошибок, перебирая попытки проникновения, повышения привилегий и перемещения по сети на нескольких типах систем сразу, и порождают гораздо больше событий, артефактов и ложных следов — отсюда рост трудоёмкости расследований. Резко выросла работа по атакам на системы, доступные из интернета (PHP2Shell, уязвимости нулевого дня Citrix NetScaler CVE-2026-88771 и CVE-2026-88772, BeyondTrust CVE-2026-1731, агентное мошенничество в e-commerce). При этом партнёры Project Glasswing за семь месяцев зафиксировали почти 38 тыс. находок, но лишь две связаны с эксплуатацией в реальных атаках — проблема в приоритизации. Группы, связанные с сообществом Com, и вишинг служб поддержки дают более половины часов по делам о краже данных. Unit 42 прогнозирует рост находок threat hunting и уведомлений клиентов на 190% к концу 2026 года благодаря собственным агентным инструментам.",
  "key_findings": [
    "IR-кейсов в 2026 году ожидается более чем на 30% больше, чем в 2025-м; большая часть роста — октябрь и ноябрь.",
    "Часы на кейс выросли на 63%, около двух третей прироста — дела с использованием ИИ атакующими.",
    "Кейсы кражи данных без шифрования выросли в 3–5 раз; Com-группы и вишинг службы поддержки — более половины часов по таким делам.",
    "Почти 38 тыс. находок партнёров Project Glasswing за семь месяцев, но только две связаны с эксплуатацией в реальных атаках (по данным VulnCheck).",
    "Агентные фреймворки атак (Cairn, ARTEX, CyberStrike AI) снижают порог входа и генерируют больше данных для расследования.",
    "Unit 42 прогнозирует рост находок threat hunting и уведомлений клиентов на 190% к концу 2026 года."
  ],
  "stats": [
    {
      "value": ">30%",
      "label": "рост числа IR-кейсов за 2026 год"
    },
    {
      "value": "+63%",
      "label": "часов работы на один кейс"
    },
    {
      "value": "3–5×",
      "label": "рост кейсов кражи данных без шифрования"
    },
    {
      "value": "+190%",
      "label": "находок threat hunting (прогноз)"
    }
  ],
  "actors": [
    "Com"
  ],
  "malware": [],
  "cves": [
    "CVE-2026-88771",
    "CVE-2026-88772",
    "CVE-2026-1731"
  ],
  "ttps": [
    "T1190",
    "T1078",
    "T1566.004",
    "T1567"
  ],
  "recommendations": [
    "Отказаться от статичных циклов патчинга для периферийных систем: обновлять сразу или убирать систему из интернета.",
    "Исходить из компрометации учётных записей: устойчивая к фишингу MFA (FIDO2), условный доступ, JIT-авторизация и повторная MFA при перемещении по сети.",
    "Заранее определить действия по сдерживанию и делегировать полномочия, убрав ручные согласования для типовых мер.",
    "Централизовать управление секретами и машинными идентичностями: цель — отзывать и ротировать любой API-ключ или сессионную cookie в течение 15 минут."
  ],
  "why_it_matters": "Собственная статистика крупной IR-команды показывает, что агентные атаки уже увеличивают и число, и сложность инцидентов, а скорость принятия решений становится столь же важной, как скорость обнаружения.",
  "source_note": "Выжимка по статье Unit 42 (автор Энди Пьяцца) от 1 декабря 2026 года, обновлённой 3 декабря. Показатели — по кейсам Unit 42, часть из них прогнозная на конец 2026 года; данные о Project Glasswing приводятся по анализу VulnCheck от 9 ноября 2026 года. Статья содержит упоминания услуг Palo Alto Networks.",
  "en": {
    "title": "Incident Response at a Tipping Point: Why Agentic Attacks Demand Faster Decisions",
    "tldr": "Unit 42 is on track to handle more than 30% more incident response cases in 2026 than in 2025, with most of the growth in October and November. Hours per case rose 63%, about two-thirds of the extra hours from cases where attackers used AI; data theft cases without encryption are up three to five times.",
    "summary": "Unit 42 says attackers have reached a tipping point in adopting agentic attack frameworks, and today's open-weight models are capable enough to power them; commoditised open-source frameworks such as Cairn, ARTEX and CyberStrike AI give low-to-moderate skilled attackers far more capability. These frameworks work by trial and error, iterating through attempts to break in, escalate privileges and move laterally across several system types at once, producing far more events, forensic data and false starts, which drives up investigation effort. Response work on internet-facing systems rose sharply (PHP2Shell, Citrix NetScaler zero-days CVE-2026-88771 and CVE-2026-88772, BeyondTrust CVE-2026-1731, agentic e-commerce fraud). Meanwhile Project Glasswing partners logged just under 38,000 findings in seven months, but only two are linked to known exploitation in the wild, so prioritisation is the real challenge. Com-affiliated groups and help desk vishing account for more than half of data-theft engagement hours. Unit 42 projects a 190% increase in threat hunt findings and customer notifications by the end of 2026 thanks to its own agentic tooling.",
    "key_findings": [
      "More than 30% more IR cases are expected in 2026 than in 2025; most of the growth came in October and November.",
      "Hours per case rose 63%, with about two-thirds of the extra hours from cases where attackers used AI.",
      "Data theft cases without encryption are up three to five times; Com-affiliated groups and help desk vishing account for over half of those engagement hours.",
      "Project Glasswing partners logged just under 38,000 findings in seven months, but only two are linked to exploitation in the wild (per VulnCheck).",
      "Agentic attack frameworks (Cairn, ARTEX, CyberStrike AI) lower the barrier to entry and generate more data to investigate.",
      "Unit 42 projects a 190% increase in threat hunt findings and customer notifications by the end of 2026."
    ],
    "stats": [
      {
        "value": ">30%",
        "label": "growth in IR cases in 2026"
      },
      {
        "value": "+63%",
        "label": "hours spent per case"
      },
      {
        "value": "3-5x",
        "label": "growth in data theft cases without encryption"
      },
      {
        "value": "+190%",
        "label": "threat hunt findings (projected)"
      }
    ],
    "recommendations": [
      "Retire static patching cycles for edge systems: patch immediately or take the system off the internet.",
      "Assume identity compromise: phishing-resistant MFA (FIDO2), conditional access, just-in-time authorisation and another device-bound MFA approval for lateral or vertical movement.",
      "Predefine containment actions and delegate decision authority in advance, removing human approval gates for well-defined steps.",
      "Centralise governance of secrets and machine identities, aiming to revoke and rotate any API key or session cookie globally within 15 minutes."
    ],
    "why_it_matters": "First-hand case data from a large IR team shows agentic attacks already increasing both the number and complexity of incidents, making decision speed as important as detection speed.",
    "source_note": "Summary of the Unit 42 article by Andy Piazza published on 1 December 2026 and updated on 3 December. Figures come from Unit 42 casework, some projected to the end of 2026; Project Glasswing data is cited from VulnCheck's 9 November 2026 analysis. The article promotes Palo Alto Networks services."
  }
});
