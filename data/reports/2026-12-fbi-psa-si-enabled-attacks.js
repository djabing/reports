RDB.add({
  "id": "2026-12-fbi-psa-si-enabled-attacks",
  "vendor": "fbi",
  "title": "Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector (I-120526-PSA)",
  "title_ru": "ФБР (PSA): злоумышленники автоматизируют атаки на госсектор и бизнес США с помощью агентных ИИ-фреймворков — признаки ARTEX, IoC и меры защиты",
  "url": "https://www.ic3.gov/PSA/2026/PSA261205",
  "pdf_url": "",
  "published": "2026-12-05",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "агентные фреймворки атак",
    "наступательный ИИ",
    "ИИ-атаки",
    "подбор паролей",
    "облачная идентификация",
    "поверхность атаки",
    "IoC"
  ],
  "sectors": [
    "Госсектор",
    "Критическая инфраструктура",
    "Правоохранительные органы"
  ],
  "regions": [
    "США",
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "ARTEX"
  ],
  "cves": [],
  "ttps": [
    "T1595",
    "T1596.003",
    "T1110.003",
    "T1078.004",
    "T1098.001",
    "T1552.001"
  ],
  "tldr": "ФБР обновило данные о кампаниях с агентными ИИ-фреймворками («Super Intelligence», в том числе ARTEX), которые с октября 2026 года автоматизируют вторжения от разведки до эксфильтрации против госорганов, правоохранителей и других секторов критической инфраструктуры по всему миру. PSA дополняет FLASH от 13 ноября: приводит признаки ARTEX, более 100 IP-адресов и список срочных мер.",
  "summary": "По данным ФБР, агентная активность отличается высокой скоростью решений, быстрым изменением неудачных запросов и немедленным использованием только что найденных учётных данных. Для ARTEX характерны всплески трафика, автоматизированная разведка, серии запросов к API, строка «artex» в User-Agent (например, «artex-auth-pentest») и именах файлов, а также создание учётных записей за секунды; атакующие могут подменять User-Agent на «authorized» или «security-scan». На инфраструктуре злоумышленников найдены скрипты зондирования ADFS и точек аутентификации, перебор поддоменов по данным Certificate Transparency, сбор метаданных API Oracle HCM, сценарии Playwright для проверки форм входа, тестирование потоков Azure AD / Azure AD B2C и Exchange/EWS, password spraying через прокси. ФБР просит не блокировать IP автоматически, так как облачные адреса переназначаются. Рекомендации исходят из того, что ИИ-атаки быстро связывают мелкие ошибки конфигурации в путь к административному контролю.",
  "key_findings": [
    "С октября 2026 года ИИ-кампании затрагивают организации по всему миру, включая госорганы и правоохранительные структуры.",
    "Агентные атаки отличаются скоростью, быстрой адаптацией неудачных запросов и мгновенным использованием найденных учётных данных.",
    "Типичные цели разведки — ADFS, Azure AD / B2C, Exchange/EWS, API бизнес-приложений и порталы партнёров.",
    "Атакующие перехватывают нечеловеческие учётные записи, сервисные аккаунты и API-токены вместо классического ВПО.",
    "ФБР предупреждает о промпт-инъекциях во внутренние ИИ-инструменты, читающие внешние письма, счета и тикеты."
  ],
  "stats": [
    {
      "value": ">100",
      "label": "IP-адресов инфраструктуры атакующих в PSA"
    },
    {
      "value": "октябрь 2026",
      "label": "начало наблюдаемых ИИ-кампаний"
    },
    {
      "value": "13.11.2026",
      "label": "дата предыдущего FLASH ФБР об ARTEX"
    }
  ],
  "recommendations": [
    "Инвентаризировать все внешние приложения (порталы партнёров, бэкенды мобильных приложений, наследие) и убрать лишнее из интернета; административные интерфейсы — только из доверенных сетей.",
    "Настроить автоматическое выполнение ключевых мер сдерживания (отзыв учётных данных, изоляция систем) с последующей проверкой людьми.",
    "Заменить бессрочные машинные учётные данные короткоживущими токенами с узкими правами и отслеживать добавление учётных данных к приложениям и сервисным принципалам.",
    "Запретить внутренним ИИ-системам, читающим непроверенные внешние данные, проводить платежи и менять записи или настройки без подтверждения человеком."
  ],
  "why_it_matters": "Официальное подтверждение ФБР, что агентные атаки уже идут в масштабе против госсектора и бизнеса, с конкретными признаками для SOC; меры защиты смещаются к машинной скорости реагирования и сокращению внешней поверхности.",
  "source_note": "Public Service Announcement ФБР I-120526-PSA на ic3.gov от 05.12.2026; выжимка по полному тексту. Термин «Super Intelligence (SI)» использован ФБР; IoC требуют проверки перед блокировкой.",
  "en": {
    "tldr": "The FBI updated its reporting on campaigns using agentic AI frameworks ('Super Intelligence', including ARTEX) that since October 2026 have automated intrusions from reconnaissance to exfiltration against government, law enforcement and other critical infrastructure sectors worldwide. The PSA supplements the 13 November FLASH with ARTEX fingerprints, more than 100 IP addresses and a list of immediate actions.",
    "summary": "According to the FBI, agentic activity is marked by fast decisions, rapid modification of failed requests and immediate use of newly discovered credentials. ARTEX traits include traffic bursts, automated reconnaissance, rapid series of API queries, the string 'artex' in User-Agents (e.g. 'artex-auth-pentest') and file names, and account creation within seconds; operators may spoof User-Agents with words like 'authorized' or 'security-scan'. Attacker infrastructure held ADFS and authentication endpoint probing scripts, subdomain enumeration from Certificate Transparency data, Oracle HCM API metadata collection, Playwright scripts for login workflows, Azure AD / Azure AD B2C and Exchange/EWS authentication testing, and proxied password spraying. The FBI advises against automatically blocking the IPs because cloud addresses get reassigned. The recommendations assume AI-driven attacks quickly chain small misconfigurations into administrative control.",
    "key_findings": [
      "Since October 2026, SI-enabled campaigns have hit organisations worldwide, including government and law enforcement.",
      "Agentic attacks are fast, adapt failed requests quickly and use discovered credentials immediately.",
      "Typical reconnaissance targets are ADFS, Azure AD / B2C, Exchange/EWS, business application APIs and partner portals.",
      "Attackers hijack non-human identities, service accounts and API tokens instead of using traditional malware.",
      "The FBI warns of prompt injection into internal AI tools that read external emails, invoices and tickets."
    ],
    "stats": [
      {
        "value": ">100",
        "label": "attacker IP addresses listed in the PSA"
      },
      {
        "value": "October 2026",
        "label": "start of observed SI-enabled campaigns"
      },
      {
        "value": "13 Nov 2026",
        "label": "date of the FBI's earlier ARTEX FLASH"
      }
    ],
    "recommendations": [
      "Inventory every internet-facing application (partner portals, mobile backends, legacy services) and remove unnecessary exposure; restrict admin interfaces to trusted networks.",
      "Configure core containment actions (credential revocation, system isolation) to run automatically, with human review afterwards.",
      "Replace standing machine credentials with short-lived, narrowly scoped tokens and monitor credential additions to applications and service principals.",
      "Bar internal AI systems that read untrusted external data from making payments or changing records or settings without human validation."
    ],
    "why_it_matters": "The FBI officially confirms that agentic attacks are already running at scale against government and business and gives SOCs concrete fingerprints; defence shifts towards machine-speed response and a smaller external attack surface.",
    "source_note": "FBI Public Service Announcement I-120526-PSA on ic3.gov, 5 Dec 2026; summarised from the full text. 'Super Intelligence (SI)' is the FBI's term; IoCs should be vetted before blocking."
  }
});
