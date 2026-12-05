RDB.add({
  "id": "2026-11-fbi-flash-artex",
  "vendor": "fbi",
  "title": "FLASH-20261113-001: Threat Overview of ARTEX Autonomous Penetration Testing Framework",
  "title_ru": "ФБР (FLASH): ARTEX — агентный ИИ-фреймворк для автономных атак, от разведки до привилегированного доступа менее чем за три часа",
  "url": "https://www.ic3.gov/csa/2026/261113.pdf",
  "pdf_url": "https://www.ic3.gov/csa/2026/261113.pdf",
  "published": "2026-11-13",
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
    "облако",
    "цепочка поставок",
    "учётные данные",
    "поверхность атаки"
  ],
  "sectors": [
    "Финансы",
    "Госсектор",
    "Технологии",
    "Оборона",
    "Энергетика",
    "Здравоохранение",
    "Промышленность",
    "Телеком"
  ],
  "regions": [
    "Глобально",
    "США",
    "Южная Корея"
  ],
  "actors": [
    "Storm-3358"
  ],
  "malware": [
    "ARTEX",
    "ARTEX PRO",
    "WISP",
    "vshell",
    "AdaptixC2",
    "BLOODALCHEMY"
  ],
  "cves": [],
  "ttps": [
    "T1595",
    "T1580",
    "T1526",
    "T1190",
    "T1199",
    "T1195",
    "T1606.002",
    "T1552.001",
    "T1505.003",
    "T1098.001",
    "T1558.003",
    "T1003.006",
    "T1550.003",
    "T1530",
    "T1090.003",
    "T1572"
  ],
  "tldr": "ФБР выпустило FLASH-предупреждение (TLP:CLEAR) об ARTEX — открытом агентном фреймворке на базе больших языковых моделей, который с августа 2026 года злоумышленники используют для автоматизации вторжений от разведки до вывода данных. В отдельных случаях путь от выбора цели до привилегированного доступа занимал менее трёх часов; к началу ноября найдено более 1600 открытых в интернет консолей ARTEX.",
  "summary": "ARTEX — написанная на Go многоагентная платформа для тестирования на проникновение: она превращает цель, сформулированную на естественном языке, в команды для ИИ-агентов и подключается к внешним моделям (Claude, GPT, DeepSeek, GLM, Grok, Kimi). По данным анализа контролируемых злоумышленниками экземпляров, чаще всего используются китайские модели, прежде всего семейство DeepSeek Flash — из-за цены и отсутствия заметных ограничений при «пентест»-формулировках. Инструмент выложен разработчиком в июле 2026 года, набрал 1500–2000 звёзд на GitHub за 10 недель и был удалён 8 октября после сообщений о злоупотреблениях, но продолжает распространяться через форки, архивные копии, локализованные версии и коммерческую ARTEX PRO. Среди кампаний — атаки на финансовые организации Южной Кореи с кражей персональных данных примерно 67 тыс. человек и компрометация цепочки поставок ConnectWise Cloud Backup с попытками входа более чем в 2250 клиентских тенантов. Фреймворк особенно эффективен против периферийных систем — порталов партнёров и поставщиков, мобильных бэкендов, унаследованных сервисов. В приложении — таблица наблюдаемых техник по MITRE ATT&CK (подбор прав облачных учётных данных, эксплуатация неподписанных SAML-утверждений, XXE, SSRF, SQL-инъекций, веб-оболочки, Kerberoasting, DCSync, перебор более 110 тыс. объектов AD), IP-адреса и домены, сетевые и поведенческие индикаторы, а также подробные рекомендации.",
  "key_findings": [
    "С августа 2026 года ARTEX применяют против финансового сектора, госорганов, технологических, оборонных, полупроводниковых, энергетических, медицинских, промышленных, телеком- и юридических компаний.",
    "Отдельные вторжения доходили от выбора цели до привилегированного доступа менее чем за три часа; атаки «шумные», но скорость оставляет мало времени на реакцию.",
    "К началу ноября 2026 года найдено более 1600 открытых в интернет консолей ARTEX; удаление репозитория 8 октября не остановило распространение.",
    "Атакующие экземпляры чаще всего используют китайские модели (DeepSeek Flash); исходящие вызовы к API языковых моделей названы поведенческим индикатором.",
    "Типичные векторы — незащищённые периферийные приложения, утёкшие и захардкоженные учётные данные, доверительные отношения между облачными тенантами и поставщиками."
  ],
  "stats": [
    {
      "value": "< 3 ч",
      "label": "от выбора цели до привилегированного доступа в отдельных вторжениях"
    },
    {
      "value": "1600+",
      "label": "открытых в интернет консолей ARTEX (начало ноября 2026)"
    },
    {
      "value": "~67 тыс.",
      "label": "человек, чьи данные украдены в атаках на финансовые организации Южной Кореи"
    },
    {
      "value": "2250+",
      "label": "клиентских тенантов, в которые пытались войти через цепочку поставок ConnectWise"
    }
  ],
  "recommendations": [
    "Провести инвентаризацию всех открытых в интернет приложений, включая периферийные (порталы партнёров, мобильные бэкенды, унаследованные сервисы), и убрать интерфейсы администрирования за доверенные сети или Zero Trust-доступ.",
    "Применять минимальные привилегии к многотенантным приложениям и согласиям OAuth, отслеживать добавление учётных данных и ролей у сервисных принципалов.",
    "Ограничивать частоту и объём запросов к бизнес-API и порталам, не раскрывать трассировки и ошибки неаутентифицированным пользователям, сканировать репозитории и пайплайны на секреты.",
    "Сохранять журналы Entra ID, Purview и SIEM до начала сдерживания и проверять активность, связанную с ConnectWise, начиная как минимум с 1 октября 2026 года."
  ],
  "why_it_matters": "Это первый официальный документ ФБР с техническими деталями и индикаторами по агентному ИИ-фреймворку для атак: он показывает, что автоматизация вторжений с помощью языковых моделей стала массовой и доступна злоумышленникам с минимальной квалификацией. Таблица техник и поведенческие индикаторы позволяют SOC сразу проверить свою телеметрию.",
  "source_note": "Выжимка по полному тексту FLASH ФБР от 13.11.2026 (PDF на ic3.gov, TLP:CLEAR, 13 страниц). Цифры о кампаниях ФБР приводит со ссылками на исследования CrowdStrike, Microsoft, Zscaler, Censys и других компаний.",
  "en": {
    "tldr": "The FBI issued a FLASH alert (TLP:CLEAR) on ARTEX, an open-source LLM-driven agentic framework that threat actors have used since August 2026 to automate intrusions from reconnaissance to data exfiltration. In some cases the path from targeting to privileged access took under three hours, and more than 1,600 internet-exposed ARTEX consoles were identified by early November.",
    "summary": "ARTEX is a multi-agent penetration testing platform written in Go: it turns an objective described in natural language into commands for AI agents and plugs into external models (Claude, GPT, DeepSeek, GLM, Grok, Kimi). Analysis of attacker-controlled instances shows Chinese models are most prevalent, especially the DeepSeek Flash family, owing to cost and the lack of observable guardrails when tasks are framed as penetration testing. The developer released the tool in July 2026; it gained 1,500-2,000 GitHub stars in 10 weeks and was taken down on 8 October after reports of abuse, but it continues to spread through forks, archived copies, localised versions and a commercial ARTEX PRO. Campaigns include attacks on South Korean financial institutions that exfiltrated personal data of about 67,000 people and a supply chain compromise of ConnectWise Cloud Backup with attempted sign-ins to more than 2,250 downstream tenants. The framework is particularly effective against peripheral systems such as partner and supplier portals, mobile backends and legacy services. Annexes map observed techniques to MITRE ATT&CK (cloud credential permission mapping, unsigned SAML assertion abuse, XXE, SSRF, SQL injection, web shells, Kerberoasting, DCSync, enumeration of more than 110,000 AD objects) and list IP addresses, domains, network and behavioural indicators and detailed recommendations.",
    "key_findings": [
      "Since August 2026 ARTEX has been used against financial services, government, technology, defence, semiconductor, energy, healthcare, manufacturing, telecommunications and legal organisations.",
      "Some intrusions progressed from targeting to privileged access in under three hours; the attacks are noisy, but their speed leaves little time to respond.",
      "More than 1,600 internet-exposed ARTEX consoles were identified by early November 2026; removal of the repository on 8 October did not stop its spread.",
      "Attacker instances most often use Chinese models (DeepSeek Flash); outbound calls to LLM APIs are listed as a behavioural indicator.",
      "Typical vectors are unprotected peripheral applications, leaked and hardcoded credentials, and trust relationships between cloud tenants and suppliers."
    ],
    "stats": [
      {
        "value": "< 3 h",
        "label": "from targeting to privileged access in some intrusions"
      },
      {
        "value": "1,600+",
        "label": "internet-exposed ARTEX consoles (early November 2026)"
      },
      {
        "value": "~67K",
        "label": "people whose data was stolen in attacks on South Korean financial institutions"
      },
      {
        "value": "2,250+",
        "label": "downstream tenants targeted with sign-in attempts via the ConnectWise supply chain"
      }
    ],
    "recommendations": [
      "Inventory all internet-facing applications, including peripheral ones (partner portals, mobile backends, legacy services), and move administrative interfaces behind trusted networks or Zero Trust access.",
      "Apply least privilege to multi-tenant applications and OAuth consent grants, and monitor credential and role additions on service principals.",
      "Rate-limit business APIs and portals, avoid exposing stack traces and errors to unauthenticated users, and scan repositories and pipelines for secrets.",
      "Preserve Entra ID, Purview and SIEM logs before containment and review ConnectWise-related activity from at least 1 October 2026."
    ],
    "why_it_matters": "This is the FBI's first official document with technical detail and indicators on an agentic AI attack framework, showing that LLM-driven intrusion automation has gone mainstream and is accessible to low-skilled actors. The technique table and behavioural indicators let SOC teams check their telemetry right away.",
    "source_note": "Summary based on the full text of the FBI FLASH of 13 November 2026 (PDF on ic3.gov, TLP:CLEAR, 13 pages). Campaign figures are cited by the FBI from research by CrowdStrike, Microsoft, Zscaler, Censys and other companies."
  }
});
