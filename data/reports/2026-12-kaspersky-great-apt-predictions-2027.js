RDB.add({
  "id": "2026-12-kaspersky-great-apt-predictions-2027",
  "vendor": "kaspersky-great",
  "title": "Kaspersky forecasts faster exploits, attacks on AI infrastructure, and anti-AI malware in 2027",
  "title_ru": "Прогноз Kaspersky GReAT по APT на 2027 год: ИИ ускорит взломы, атакующие займутся ИИ-инфраструктурой, а ВПО начнёт сопротивляться ИИ-анализу",
  "url": "https://www.kaspersky.com/about/press-releases/kaspersky-forecasts-faster-exploits-attacks-on-ai-infrastructure-and-anti-ai-malware-in-2027",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-15",
  "type": "forecast",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "tags": [
    "APT",
    "прогнозы",
    "ИИ в атаках",
    "безопасность ИИ-агентов",
    "постквантовая криптография",
    "цепочка поставок ПО"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1190",
    "T1078",
    "T1199"
  ],
  "tldr": "Глобальный центр исследований и анализа угроз «Лаборатории Касперского» (GReAT) опубликовал прогноз по сложным целевым атакам на 2027 год в рамках Kaspersky Security Bulletin 2026. Главный тезис: ИИ сократит время проникновения, но не заменит привычные методы — эксплуатацию публичных сервисов, кражу учётных данных и злоупотребление доверенным доступом.",
  "summary": "По оценке GReAT, после публикации уязвимости патчи, PoC-код и технические разборы всё быстрее превращаются в рабочие эксплойты, а ИИ помогает APT-группам вести разведку, разрабатывать инструменты и подстраивать операции под цель. При этом сами ИИ-системы становятся частью поверхности атаки: злоумышленники могут использовать собственные LLM для операций и анализа украденных данных и искать слабые места в корпоративных чат-ботах, ИИ-агентах, коннекторах моделей и системах поиска (RAG). Ценными целями остаются разработчики, облачные сервисы, сторонние поставщики и подключённые устройства — через них можно получить доверенный доступ к крупным сетям. В числе трендов 2027 года эксперты называют обыденность агентных наступательных фреймворков (при сохранении контроля человека-оператора), внедрение в ВПО и документы промптов и вводящего в заблуждение контента против ИИ-анализа, рост интереса к GPU-кластерам, системам обслуживания моделей и конвейерам данных для ИИ, дробление APT-групп на небольшие команды и превращение перехода на постквантовую криптографию в жёсткий срок. Полный текст прогноза опубликован на лендинге Kaspersky Security Bulletin 2026.",
  "key_findings": [
    "ИИ сократит время от раскрытия уязвимости до рабочего эксплойта: атакующие используют патчи, PoC-код и технические описания.",
    "Агентные наступательные фреймворки станут обычной практикой для разведки, атак на учётные данные и горизонтального перемещения, но управлять операциями по-прежнему будут люди.",
    "ВПО и документы будут всё чаще содержать промпты и ложный контент, чтобы сбивать ИИ-инструменты аналитиков.",
    "GPU-кластеры, системы обслуживания моделей и конвейеры данных для ИИ привлекут больше внимания как хранилища учётных данных и интеллектуальной собственности.",
    "ИИ позволит небольшим командам выполнять работу, для которой раньше требовались крупные группы, — APT-группы могут дробиться.",
    "Переход на постквантовую криптографию из долгосрочного плана превращается в жёсткий срок; тем, у кого ещё есть выбор, советуют сразу переходить на PQC."
  ],
  "stats": [
    {
      "value": "5",
      "label": "ключевых трендов APT-ландшафта на 2027 год по версии GReAT"
    },
    {
      "value": "35+",
      "label": "экспертов в команде GReAT (Европа, Россия, Латинская Америка, Азия, Ближний Восток)"
    }
  ],
  "recommendations": [
    "Сокращать внешнюю поверхность атаки и быстро закрывать уязвимости в публично доступных сервисах.",
    "Применять принцип минимальных привилегий и контролировать подключения третьих сторон.",
    "Ограничить доступ ИИ-инструментов к конфиденциальным данным и запретить им значимые действия без авторизации.",
    "Готовить миграцию на постквантовую криптографию сейчас, чтобы не платить за переход дважды."
  ],
  "why_it_matters": "Ежегодный прогноз GReAT — один из главных ориентиров для планирования защиты от целевых атак; в 2027 году фокус смещается на скорость эксплуатации и на ИИ-инфраструктуру как новую цель.",
  "source_note": "Выжимка по официальному пресс-релизу Kaspersky от 10.12.2026 и русской версии в CNews от 14.12.2026; полный текст на лендинге lp.kaspersky.com/global/ksb2026/apt-predictions подгружается скриптом и из среды не прочитан.",
  "en": {
    "tldr": "Kaspersky's Global Research and Analysis Team (GReAT) published its APT predictions for 2027 as part of Kaspersky Security Bulletin 2026. The key message: AI will shorten intrusion timelines without replacing established methods such as exploiting exposed services, stealing credentials and abusing trusted access.",
    "summary": "According to GReAT, once a vulnerability is public, patches, proof-of-concept code and technical write-ups increasingly turn into working exploits faster, and AI helps APT groups conduct reconnaissance, develop tools and adapt operations to targets. AI systems themselves become part of the attack surface: threat actors may use their own LLMs for operations and analysis of stolen data and probe corporate chatbots, AI agents, model connectors and retrieval systems. Developers, cloud services, third-party providers and connected devices remain valuable targets because they offer trusted access to larger networks. Trends expected in 2027 include routine use of agentic offensive frameworks (with human operators still in charge), prompts and misleading content embedded in malware and documents to influence AI-assisted analysis, growing interest in GPU clusters, model-serving systems and AI data pipelines, APT groups splintering into smaller units, and post-quantum migration turning into a hard deadline. The full forecast is published on the Kaspersky Security Bulletin 2026 landing page.",
    "key_findings": [
      "AI will shorten the time from vulnerability disclosure to working exploit, as attackers use patches, PoC code and technical write-ups.",
      "Agentic offensive frameworks will become routine for reconnaissance, credential attacks and lateral movement, though human operators will still direct operations.",
      "Malware and documents will increasingly contain prompts and misleading content designed to mislead analysts' AI tools.",
      "GPU clusters, model-serving systems and AI data pipelines will attract more attention as stores of credentials and intellectual property.",
      "AI will let small teams do work that once required large groups, so APT groups may splinter.",
      "Post-quantum migration is shifting from a long-term plan to a hard deadline; organisations that still have the choice are advised to move directly to PQC."
    ],
    "stats": [
      {
        "value": "5",
        "label": "key APT landscape trends for 2027 according to GReAT"
      },
      {
        "value": "35+",
        "label": "experts in the GReAT team (Europe, Russia, Latin America, Asia, Middle East)"
      }
    ],
    "recommendations": [
      "Reduce the external attack surface and quickly fix vulnerabilities in exposed services.",
      "Enforce least privilege and monitor third-party connections.",
      "Restrict AI tools' access to sensitive data and prevent them from taking high-impact actions without authorisation.",
      "Prepare post-quantum migration now to avoid paying for the transition twice."
    ],
    "why_it_matters": "GReAT's annual forecast is a key reference for planning defences against targeted attacks; for 2027 the focus shifts to exploitation speed and AI infrastructure as a new target.",
    "source_note": "Summary based on Kaspersky's official press release of 10 Dec 2026 and the Russian version reported by CNews on 14 Dec 2026; the full text on the lp.kaspersky.com/global/ksb2026/apt-predictions landing page is script-rendered and could not be read from the environment."
  }
});
