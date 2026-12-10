RDB.add({
  "id": "2026-12-bizone-ai-agent-attacks-2026",
  "vendor": "bizone",
  "title": "В 2026 году кибератаки с ИИ-агентами завершались кражей данных за несколько дней",
  "title_ru": "BI.ZONE: в 2026 году атаки с ИИ-агентами доходили до кражи данных за 1–3 дня — по итогам расследований Compromise Assessment и DFIR",
  "url": "https://bi.zone/news/v-2026-godu-kiberataki-s-ii-agentami-zavershalis-krazhey-dannykh-za-neskolko-dney/",
  "pdf_url": "",
  "published": "2026-12-09",
  "date_precision": "day",
  "added": "2026-12-10",
  "type": "ai",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "наступательный ИИ",
    "ИИ-агенты",
    "реагирование на инциденты",
    "эксфильтрация",
    "CI/CD",
    "первоначальный доступ"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1190",
    "T1078",
    "T1552",
    "T1567",
    "T1484.001"
  ],
  "tldr": "По итогам расследований 2026 года BI.ZONE Compromise Assessment и DFIR фиксируют, что во втором полугодии появились атаки, где ИИ-агенты автономно выполняли задачи злоумышленников и доходили до цели за 1–3 дня после первичного доступа вместо недель. Во всех таких атаках целью была кража данных без шифрования.",
  "summary": "В первом полугодии 2026 года преобладали сценарии 2024–2025 годов: в 34% случаев точкой входа был уязвимый сервис или неверно настроенная ERP-система на периметре, далее — разведка, повышение привилегий, захват контроллера домена или консоли антивируса и распространение шифровальщика через KSC или GPO. Во втором полугодии появились атаки, в которых ИИ-агенты автономно выполняли поставленные задачи; целями становились dev- и data-платформы — конвейеры CI/CD, хранилища секретов, системы автоматизации и облачные хранилища. BI.ZONE выделяет три степени участия ИИ: модель генерирует скрипты и утилиты для оператора; агент выполняет отдельные этапы под контролем человека; агент проходит путь от разведки до цели без заметного участия человека. Косвенные признаки агентной атаки — характерные для LLM комментарии в коде, большой объём однотипных артефактов (в одном случае более 7 тыс. файлов во временной директории), несколько действий в секунду с параллельной разведкой и сбором секретов, почти мгновенная смена вектора после шагов защиты. Агенты не делают атаку мгновенной, но сокращают отдельные этапы с дней до часов.",
  "key_findings": [
    "В атаках с ИИ-агентами злоумышленники достигали цели за 1–3 дня после первичного доступа; в классическом сценарии на это уходили недели и месяцы.",
    "Во всех расследованных атаках с ИИ-агентами целью была эксфильтрация данных, а не шифрование или уничтожение.",
    "Агентные атаки нацелены на dev- и data-платформы: CI/CD, хранилища секретов, системы автоматизации, облачные хранилища.",
    "В первом полугодии 34% атак начинались с уязвимого сервиса или неверно настроенной ERP-системы на периметре.",
    "Признаки агентной атаки: LLM-комментарии в скриптах, тысячи однотипных артефактов, несколько действий в секунду, мгновенная смена вектора."
  ],
  "stats": [
    {
      "value": "1–3 дня",
      "label": "от первичного доступа до цели в атаках с ИИ-агентами"
    },
    {
      "value": "34%",
      "label": "атак первого полугодия начинались с уязвимого сервиса или ERP на периметре"
    },
    {
      "value": ">7 тыс.",
      "label": "однотипных файлов во временной директории в одном из расследований"
    },
    {
      "value": "100%",
      "label": "расследованных атак с ИИ-агентами нацелены на кражу данных"
    }
  ],
  "recommendations": [
    "Усилить защиту и мониторинг CI/CD, хранилищ секретов и облачных хранилищ как приоритетных целей агентных атак.",
    "Закрывать уязвимости и мисконфигурации сервисов и ERP-систем на периметре.",
    "Настроить детектирование аномально высокого темпа действий и массового создания однотипных артефактов.",
    "Внедрять ИИ и автоматизацию в мониторинг и реагирование, чтобы сократить время ответа до часов."
  ],
  "why_it_matters": "Это одни из первых данных реагирования на инциденты в России об агентных атаках: окно на обнаружение сокращается до дней, а приоритетными целями становятся платформы разработки и данных.",
  "source_note": "Проверена новость на сайте BI.ZONE от 09.12.2026 (опубликована также CNews). Это пресс-релиз по итогам проектов, а не полный отчёт: число расследований и методика подсчёта долей не раскрыты; на CNews в тексте упоминаются продукты BI.ZONE. Техники MITRE ATT&CK сопоставлены редакцией портала.",
  "en": {
    "title": "In 2026, cyberattacks with AI agents ended in data theft within days",
    "tldr": "Based on its 2026 investigations, BI.ZONE Compromise Assessment and DFIR report that in the second half of the year attacks emerged in which AI agents autonomously carried out attackers' tasks and reached the goal 1-3 days after initial access instead of weeks. In all such attacks the goal was data theft without encryption.",
    "summary": "In the first half of 2026, scenarios typical of 2024-2025 prevailed: in 34% of cases the entry point was a vulnerable service or misconfigured ERP system on the perimeter, followed by reconnaissance, privilege escalation, taking over the domain controller or antivirus console and deploying ransomware via KSC or GPO. In the second half, attacks appeared in which AI agents autonomously performed assigned tasks; targets were dev and data platforms such as CI/CD pipelines, secrets stores, automation systems and cloud storage. BI.ZONE distinguishes three levels of AI involvement: the model generates scripts and tools for an operator; an agent performs individual stages under human control; an agent goes from reconnaissance to the goal without visible human involvement. Indirect signs of an agentic attack include LLM-style comments in code, large volumes of similar artefacts (over 7,000 files in a temp directory in one case), several actions per second with parallel reconnaissance and secret collection, and near-instant changes of vector after defensive steps. Agents do not make attacks instant but shrink individual stages from days to hours.",
    "key_findings": [
      "In attacks with AI agents, attackers reached their goal 1-3 days after initial access; the classic scenario took weeks or months.",
      "In all investigated attacks involving AI agents, the goal was data exfiltration rather than encryption or destruction.",
      "Agentic attacks target dev and data platforms: CI/CD, secrets stores, automation systems and cloud storage.",
      "In the first half of the year, 34% of attacks started with a vulnerable service or misconfigured ERP system on the perimeter.",
      "Signs of an agentic attack: LLM comments in scripts, thousands of similar artefacts, several actions per second and instant vector changes."
    ],
    "stats": [
      {
        "value": "1-3 days",
        "label": "from initial access to goal in attacks with AI agents"
      },
      {
        "value": "34%",
        "label": "of H1 attacks began with a vulnerable service or perimeter ERP"
      },
      {
        "value": ">7K",
        "label": "similar files in a temp directory in one investigation"
      },
      {
        "value": "100%",
        "label": "of investigated AI-agent attacks aimed at data theft"
      }
    ],
    "recommendations": [
      "Strengthen protection and monitoring of CI/CD, secrets stores and cloud storage as priority targets of agentic attacks.",
      "Fix vulnerabilities and misconfigurations in perimeter services and ERP systems.",
      "Detect abnormally high action tempo and mass creation of similar artefacts.",
      "Bring AI and automation into monitoring and response to cut response time to hours."
    ],
    "why_it_matters": "These are among the first incident response data in Russia on agentic attacks: the detection window shrinks to days and development and data platforms become priority targets.",
    "source_note": "The BI.ZONE website news item of 9 December 2026 (also published by CNews) was reviewed. It is a press release summarising projects rather than a full report: the number of investigations and the method behind the shares are not disclosed. MITRE ATT&CK techniques were mapped by the portal."
  }
});
