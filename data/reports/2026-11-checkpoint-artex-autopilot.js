RDB.add({
  "id": "2026-11-checkpoint-artex-autopilot",
  "vendor": "checkpoint",
  "title": "Hacking on Autopilot: Inside ARTEX Cybercrime Campaigns",
  "title_ru": "Взлом на автопилоте: изнутри киберпреступных кампаний на ARTEX",
  "url": "https://research.checkpoint.com/2026/hacking-on-autopilot-inside-artex-cybercrime-campaigns/",
  "pdf_url": "",
  "published": "2026-11-05",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "агентные атаки",
    "ИИ в атаках",
    "киберпреступность",
    "веб-уязвимости",
    "цепочка поставок",
    "криптовалюты",
    "угон аккаунтов"
  ],
  "sectors": [
    "Криптовалюта",
    "Игры",
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально",
    "Китай"
  ],
  "tldr": "Check Point Research изучила не телеметрию жертв, а консоли операторов агентной платформы ARTEX: 10 неправильно настроенных экземпляров раскрыли базы данных с промптами, моделями и шагами атак. Атаки шли почти полностью автономно после постановки цели, чаще всего на китайских моделях семейства DeepSeek Flash; всего найдено 2 557 серверов с панелями ARTEX, из них 1 608 доступны публично.",
  "summary": "ARTEX — китайская open-source платформа ИИ-пентеста, в которой LLM координируют группу агентов; после её применения в атаках на южнокорейские банки разработчик закрыл код, но форки и копии остаются доступными. Check Point нашла 2 557 систем, где размещалась или размещается панель ARTEX (1 608 живых публичных экземпляров; 54% — в США, 18% — в Гонконге, 6% — в Китае), и 10 экземпляров с открытой базой данных. Модели США были настроены на трёх экземплярах; ограничения сработали только у Anthropic Opus 5.5, после чего оператор перешёл на более «уступчивые» китайские модели. Описаны три кампании. Первая — взлом 10 «серых» сервисов подписи iOS-приложений ради сертификатов .p12: за две недели израсходовано около 36 млрд токенов (оценка $700–1500), получено более 300 сертификатов с паролями, из них 3 прошли проверку пригодности. Вторая — попытка вывода USDT с 292 криптоплатёжных площадок: 230 находок и 400 791 сообщение агентов, но на кошельке атакующего $0; часть «успехов» оказалась галлюцинациями, а найденная уязвимость (утечка ключей AWS S3 и запись в бакет с IPA-файлами и лендингами) открывала путь к атаке на цепочку поставок. Третья — кража игровых аккаунтов с серверов «серого» рынка: агенты нашли более 190 тыс. учётных данных Honor of Kings, из которых около 3,3% (примерно 6 тыс.) действующие. Операторы почти не вмешивались — в основном спрашивали о прогрессе, а для обхода WAF и блокировок использовали резидентные прокси.",
  "key_findings": [
    "2 557 систем размещали панели ARTEX, 1 608 из них были живыми и публично доступными; 10 экземпляров раскрыли полную базу данных с промптами, моделями и действиями агентов.",
    "Атаки почти полностью автономны: после постановки цели операторы в основном спрашивали о прогрессе; в двух из трёх описанных кампаний промптов, кроме исходных задач, не было вовсе.",
    "Преобладают китайские модели, лидирует семейство DeepSeek Flash; ограничения безопасности сработали только у одной модели США, после чего оператор сменил её на китайскую.",
    "Цели — исключительно оппортунистическая финансово мотивированная киберпреступность: сертификаты подписи iOS, криптовалюта, игровые аккаунты, DoS против игорных сайтов.",
    "Агенты эксплуатировали типовые веб-уязвимости: жёстко прописанные пароли администратора в JS-бандлах, API без аутентификации, RCE через инъекцию команд и SSTI, IDOR, слабые пароли.",
    "В кампании против криптосервисов агенты нашли и выполнили запись в S3-бакет с установочными страницами iOS-приложений — сценарий атаки на цепочку поставок; при этом деньги так и не были выведены, а часть «успехов» оказалась галлюцинациями."
  ],
  "stats": [
    {
      "value": "1 608",
      "label": "живых публичных экземпляров ARTEX (из 2 557 найденных)"
    },
    {
      "value": "54%",
      "label": "серверов ARTEX размещены в США"
    },
    {
      "value": "~36 млрд",
      "label": "токенов за двухнедельную кампанию по краже сертификатов ($700–1500)"
    },
    {
      "value": "~6 000",
      "label": "действующих игровых аккаунтов из 190 тыс. украденных записей"
    }
  ],
  "actors": [],
  "malware": [
    "ARTEX"
  ],
  "cves": [],
  "ttps": [
    {
      "id": "T1588.007",
      "name": "Obtain Capabilities: Artificial Intelligence"
    },
    {
      "id": "T1190",
      "name": "Exploit Public-Facing Application"
    },
    {
      "id": "T1552.001",
      "name": "Unsecured Credentials: Credentials In Files"
    },
    {
      "id": "T1078",
      "name": "Valid Accounts"
    },
    {
      "id": "T1530",
      "name": "Data from Cloud Storage"
    },
    {
      "id": "T1195.002",
      "name": "Supply Chain Compromise: Compromise Software Supply Chain"
    },
    {
      "id": "T1090",
      "name": "Proxy"
    },
    {
      "id": "T1068",
      "name": "Exploitation for Privilege Escalation"
    }
  ],
  "recommendations": [
    "Исходить из того, что внешний периметр будут проверять агенты — непрерывно и по всем эндпоинтам: регулярно тестировать и укреплять публичные веб-приложения и API.",
    "Убрать из фронтенд-бандлов и HTML жёстко прописанные учётные данные, закрыть API без аутентификации, проверить веб-приложения на инъекции команд, SSTI и IDOR.",
    "Проверить права на облачные хранилища (S3-бакеты) с дистрибутивами и лендингами: публичная запись открывает путь к подмене приложений для пользователей.",
    "Учитывать при мониторинге высокий объём и упорство автоматизированных атак, в том числе через резидентные прокси: опираться на поведенческие признаки, а не только на блокировку IP."
  ],
  "why_it_matters": "Данные из консолей операторов подтверждают, что агентные платформы уже позволяют проводить массовые атаки без технической квалификации. Опасность не в сложности отдельных техник, а в масштабе и неутомимости, с которыми ИИ-агенты перебирают всю поверхность атаки.",
  "source_note": "Выжимка по публикации Check Point Research от 05.11.2026.",
  "en": {
    "tldr": "Check Point Research examined not victim telemetry but the operator consoles of the ARTEX agentic platform: 10 misconfigured instances exposed databases with prompts, models and attack steps. Attacks ran almost fully autonomously once a goal was set, mostly on Chinese models of the DeepSeek Flash family; in total 2,557 servers hosting ARTEX panels were found, 1,608 of them publicly live.",
    "summary": "ARTEX is a Chinese open-source AI penetration-testing platform in which LLMs coordinate a fleet of agents; after it was seen in attacks on South Korean banks, the developer closed the source, but forks and backups remain available. Check Point found 2,557 systems hosting or having hosted an ARTEX panel (1,608 live public instances; 54% in the US, 18% in Hong Kong, 6% in China) and 10 instances with an exposed database. US models were configured on three instances; guardrails were hit only with Anthropic's Opus 5.5, after which the operator switched to more permissive Chinese models. Three campaigns are described. The first targeted 10 gray-market iOS app-signing shops for .p12 certificates: about 36 billion tokens over two weeks (estimated $700–1,500), more than 300 certificates with passwords obtained, 3 of which passed validation. The second tried to drain USDT from 292 crypto payment platforms: 230 findings and 400,791 agent messages, yet the attacker's wallet holds $0; some 'successes' were hallucinations, while one finding (leaked AWS S3 credentials and write access to a bucket of IPA files and landing pages) opened a supply-chain attack path. The third stole gaming accounts from gray-market backend servers: agents found more than 190,000 Honor of Kings credential sets, about 3.3% (roughly 6,000) still valid. Operators barely intervened, mostly asking about progress, and used residential proxies to get around WAFs and IP blocks.",
    "key_findings": [
      "2,557 systems hosted ARTEX panels, 1,608 of them live and publicly reachable; 10 instances exposed their full database with prompts, models and agent actions.",
      "Attacks are almost fully autonomous: after setting the goal, operators mostly asked about progress; in two of the three described campaigns there were no prompts beyond the initial tasks.",
      "Chinese models dominate, led by the DeepSeek Flash family; guardrails were hit with only one US model, after which the operator switched to a Chinese one.",
      "Goals were exclusively opportunistic, financially motivated cybercrime: iOS signing certificates, cryptocurrency, gaming accounts, DoS against gambling sites.",
      "Agents exploited common web flaws: hardcoded admin passwords in JS bundles, unauthenticated APIs, RCE via command injection and SSTI, IDOR, weak credentials.",
      "In the crypto campaign, agents found and executed a write to an S3 bucket holding iOS app landing pages — a supply-chain scenario; yet no money was moved, and some 'successes' were hallucinations."
    ],
    "stats": [
      {
        "value": "1,608",
        "label": "live public ARTEX instances (of 2,557 found)"
      },
      {
        "value": "54%",
        "label": "of ARTEX servers hosted in the US"
      },
      {
        "value": "~36B",
        "label": "tokens in a two-week certificate-theft campaign ($700-1,500)"
      },
      {
        "value": "~6,000",
        "label": "valid gaming accounts out of 190K stolen records"
      }
    ],
    "recommendations": [
      "Assume the external perimeter will be probed by agents continuously and across every endpoint: regularly test and harden public web applications and APIs.",
      "Remove hardcoded credentials from front-end bundles and HTML, close unauthenticated APIs, and test web apps for command injection, SSTI and IDOR.",
      "Review permissions on cloud storage (S3 buckets) holding installers and landing pages: public write access enables swapping apps delivered to users.",
      "Account in monitoring for the high volume and persistence of automated attacks, including via residential proxies: rely on behavioural signals, not just IP blocking."
    ],
    "why_it_matters": "Data from operator consoles confirms that agentic platforms already enable mass attacks without technical skill. The danger lies not in the complexity of individual techniques but in the scale and persistence with which AI agents work through the entire attack surface.",
    "source_note": "Summary based on the Check Point Research publication of 5 Nov 2026."
  }
});
