RDB.add({
  "id": "2026-11-cisa-agentic-offensive-frameworks",
  "vendor": "cisa",
  "group": "intl",
  "title": "Defending Against Malicious Use of Agentic Offensive Frameworks",
  "title_ru": "CISA: защита от злоупотребления агентными наступательными фреймворками (ARTEX, Cairn, PentAGI и др.) — инциденты в федеральных ведомствах и КИИ США",
  "url": "https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks",
  "pdf_url": "",
  "published": "2026-11-30",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "analytics",
  "tags": [
    "агентные атаки",
    "наступательный ИИ",
    "ИИ в атаках",
    "поверхность атаки",
    "обнаружение",
    "реагирование на инциденты"
  ],
  "sectors": [
    "Госсектор",
    "Критическая инфраструктура"
  ],
  "regions": [
    "США"
  ],
  "actors": [],
  "malware": [
    "ARTEX",
    "Cairn",
    "PentAGI",
    "HexStrike AI",
    "CyberStrikeAI"
  ],
  "cves": [],
  "ttps": [
    "T1190",
    "T1133",
    "T1078",
    "T1595",
    "T1562.001",
    "T1041"
  ],
  "tldr": "Агентство кибербезопасности США (CISA) официально подтвердило, что по состоянию на ноябрь 2026 года реагировало на «многочисленные» инциденты с агентными наступательными фреймворками (AOF) — ARTEX, Cairn, PentAGI, HexStrike AI и CyberStrikeAI — в федеральных гражданских ведомствах, органах власти штатов и на объектах критической инфраструктуры. Главный вывод: такие инструменты не меняют тактики и цели атакующих, но резко повышают скорость и масштаб вторжений.",
  "summary": "Алерт CISA от 30.11.2026 подготовлен с участием Канадского центра кибербезопасности и ссылается на FLASH ФБР по ARTEX, предупреждение NCSC Великобритании и публикации Google и Microsoft. Агентные наступательные фреймворки — инструменты на базе больших языковых моделей, изначально созданные для тестирования на проникновение: они превращают цель, сформулированную на естественном языке, в последовательность команд, которые выполняют ИИ-агенты почти без участия человека. CISA подчёркивает, что AOF эксплуатируют те же уязвимости и используют те же техники, что и обычные злоумышленники, поэтому основой защиты остаётся эшелонированная оборона, но окно для реагирования сжимается. Рекомендации разбиты на три блока: сокращение экспозиции (меньше открытых в интернет ресурсов, компенсирующие меры, приоритизация исправлений по риску со ссылкой на директиву BOD 26-04, фишингоустойчивая MFA, минимальные привилегии, сегментация), усиление обнаружения (централизованные и защищённые от изменения журналы в SIEM, контроль всплесков активности, отключения средств защиты и аномального исходящего трафика) и подготовка реагирования (отработанные сценарии для эксплуатации внешних сервисов, компрометации учётных записей, злоупотреблений авторизацией API и утечек учётных данных, заранее назначенные ответственные за сдерживание, навыки сбора журналов, образов дисков и памяти). Число пострадавших ведомств и атрибуцию CISA не раскрывает, индикаторы компрометации в алерте не приводятся.",
  "key_findings": [
    "CISA реагировала на многочисленные инциденты с AOF в федеральных гражданских ведомствах (FCEB), органах власти штатов и местного уровня (SLTT) и в критической инфраструктуре США.",
    "Названы пять фреймворков: ARTEX, Cairn, PentAGI, HexStrike AI и CyberStrikeAI.",
    "AOF не меняют тактики, техники и процедуры атакующих и набор эксплуатируемых уязвимостей — они увеличивают скорость и масштаб вторжений.",
    "Активность AOF заметна по всплескам высокой интенсивности, отключению средств защиты и аномальному исходящему трафику — на это CISA предлагает настроить мониторинг.",
    "Алерт подготовлен совместно с Канадским центром кибербезопасности и опирается на предупреждения ФБР, NCSC Великобритании, Google и Microsoft."
  ],
  "stats": [
    {
      "value": "5",
      "label": "агентных наступательных фреймворков названо в алерте"
    },
    {
      "value": "3",
      "label": "категории пострадавших: федеральные ведомства, власти штатов и местного уровня, КИИ"
    }
  ],
  "recommendations": [
    "Сократить число ресурсов, открытых в интернет, и исправлять уязвимости в порядке реального риска; где ресурс нельзя убрать — применять компенсирующие меры.",
    "Внедрить фишингоустойчивую MFA, минимальные привилегии и сегментацию сети.",
    "Собирать журналы в защищённый от изменения SIEM и настроить оповещения о всплесках активности, отключении средств защиты и аномальном исходящем трафике.",
    "Отработать сценарии реагирования на быстрые атаки через внешние сервисы, учётные записи и API и заранее назначить, кто вправе выполнять сдерживание."
  ],
  "why_it_matters": "Это первое официальное подтверждение CISA, что ИИ-агенты для автоматизированных атак уже применяются против государственных органов и критической инфраструктуры США. Для защитников вывод практический: новых средств защиты не требуется, но базовые меры и реагирование должны срабатывать за часы, а не за дни.",
  "source_note": "Выжимка по официальному алерту CISA от 30.11.2026 (cisa.gov) и обзорам профильных СМИ (SecurityWeek, BleepingComputer). Количество инцидентов, пострадавшие организации и атрибуция в алерте не раскрываются.",
  "en": {
    "tldr": "The US Cybersecurity and Infrastructure Security Agency (CISA) officially confirmed that, as of November 2026, it had responded to \"numerous\" incidents involving agentic offensive frameworks (AOFs) such as ARTEX, Cairn, PentAGI, HexStrike AI and CyberStrikeAI across federal civilian agencies, state and local governments and critical infrastructure. The key message is that these tools do not change attacker tactics or targets but sharply increase the speed and scale of intrusions.",
    "summary": "The CISA alert of 30 November 2026 was prepared with input from the Canadian Centre for Cyber Security and references the FBI FLASH on ARTEX, a UK NCSC warning and Google and Microsoft research. Agentic offensive frameworks are LLM-driven tools originally built for penetration testing: they turn a natural-language objective into a sequence of commands executed by AI agents with little human involvement. CISA stresses that AOFs exploit the same vulnerabilities and use the same techniques as conventional attackers, so defence-in-depth remains the foundation, but the response window is shrinking. Recommendations fall into three areas: reducing exposure (fewer internet-facing assets, compensating controls, risk-based patch prioritisation with reference to BOD 26-04, phishing-resistant MFA, least privilege, segmentation), improving detection (centralised, tamper-protected logs in a SIEM and monitoring for bursts of activity, disabled security tools and anomalous outbound traffic) and preparing incident response (tested playbooks for public-facing exploitation, identity compromise, API authorisation abuse and credential exposure, pre-designated staff authorised to contain, and practised collection of logs, disk images and memory). CISA does not disclose how many agencies were affected or who was responsible, and the alert contains no indicators of compromise.",
    "key_findings": [
      "CISA responded to numerous AOF incidents across federal civilian executive branch (FCEB) agencies, state, local, tribal and territorial (SLTT) governments and US critical infrastructure.",
      "Five frameworks are named: ARTEX, Cairn, PentAGI, HexStrike AI and CyberStrikeAI.",
      "AOFs do not change attacker TTPs or the vulnerabilities they target; they increase the speed and scale of intrusions.",
      "AOF activity shows up as high-volume bursts, disabled security tools and anomalous outbound traffic, which CISA recommends monitoring for.",
      "The alert was produced with the Canadian Centre for Cyber Security and builds on warnings from the FBI, the UK NCSC, Google and Microsoft."
    ],
    "stats": [
      {
        "value": "5",
        "label": "agentic offensive frameworks named in the alert"
      },
      {
        "value": "3",
        "label": "victim categories: federal agencies, state and local governments, critical infrastructure"
      }
    ],
    "recommendations": [
      "Reduce internet-facing assets and patch by actual risk; where an asset cannot be removed, apply compensating controls.",
      "Deploy phishing-resistant MFA, least privilege and network segmentation.",
      "Centralise logs in a tamper-protected SIEM and alert on activity bursts, disabled security tools and anomalous outbound traffic.",
      "Exercise playbooks for fast attacks via public-facing services, identities and APIs, and designate in advance who may carry out containment."
    ],
    "why_it_matters": "This is CISA's first official confirmation that AI agents for automated attacks are already being used against US government bodies and critical infrastructure. The practical takeaway for defenders: no new class of controls is needed, but baseline measures and response have to work within hours rather than days.",
    "source_note": "Summary based on CISA's official alert of 30 November 2026 (cisa.gov) and trade media coverage (SecurityWeek, BleepingComputer). The alert does not disclose incident counts, affected organisations or attribution."
  }
});
