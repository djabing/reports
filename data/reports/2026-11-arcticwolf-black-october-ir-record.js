RDB.add({
  "id": "2026-11-arcticwolf-black-october-ir-record",
  "vendor": "arcticwolf",
  "title": "Incident Response at Machine Speed: What Black October's Record Case Volume Reveals About Today's Threat Landscape",
  "title_ru": "Arctic Wolf: октябрь 2026 года — рекорд по числу обращений в IR, сетевые вторжения выросли на 96%, вымогатели — на 77%",
  "url": "https://arcticwolf.com/resources/blog/incident-response-at-machine-speed-what-black-octobers-record-case-volume-reveals-about-todays-threat-landscape/",
  "pdf_url": "",
  "published": "2026-11-20",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "ransomware",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "реагирование на инциденты",
    "вымогатели",
    "ИИ-вредоносы",
    "статистика",
    "ежемесячный"
  ],
  "sectors": [
    "Юридические услуги",
    "Промышленность",
    "Недвижимость",
    "ИТ и разработка ПО",
    "Финансы"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Октябрь 2026 года стал самым загруженным месяцем в истории команды Arctic Wolf Aurora Incident Response: обращений от организаций, не являющихся клиентами, было на 78% больше среднего, сетевые вторжения выросли на 96%, случаи вымогателей — на 77%. Компания также наблюдала вредоносы, обращающиеся к API LLM во время выполнения.",
  "summary": "Рост почти целиком обеспечили сложные сетевые вторжения: при стабильном числе случаев BEC атаки вымогателей выросли на 77%, «предвымогательские» вторжения — на 55%, сетевые вторжения в целом — на 96%. Основными векторами в расследованиях были социальная инженерия, внешний удалённый доступ и эксплуатация интернет-систем; на фоне раскрытия уязвимостей PHP2Shell и Java4Shell злоумышленники, по оценке Arctic Wolf, используют ИИ для разведки, поиска уязвимостей и создания приманок. Наиболее активными группировками вымогателей в октябре были Akira, Qilin, INC, DragonForce и Settra; больше всего обращений пришло от юридических фирм, промышленности, недвижимости, разработчиков ПО и финансовых организаций. В проанализированных образцах вредоносного ПО компания зафиксировала вызовы API LLM во время исполнения — пока для генерации имён файлов, настройки нагрузки и текстов социальной инженерии, — что ослабляет детектирование, основанное на содержимом диска.",
  "key_findings": [
    "Октябрь 2026 года — рекорд Arctic Wolf по числу IR-обращений: от сторонних организаций на 78% больше среднего месяца.",
    "Сетевые вторжения выросли на 96%, вымогатели — на 77%, предвымогательские случаи — на 55%, тогда как BEC остался стабильным.",
    "Самые активные группировки: Akira, Qilin, INC, DragonForce и Settra.",
    "Часть вредоносов обращается к API LLM во время работы — генерирует имена файлов, подстраивает нагрузку и тексты приманок."
  ],
  "stats": [
    {
      "value": "+78%",
      "label": "IR-обращений к среднему месяцу"
    },
    {
      "value": "+96%",
      "label": "сетевых вторжений"
    },
    {
      "value": "+77%",
      "label": "случаев вымогателей"
    }
  ],
  "actors": [
    "Akira",
    "Qilin",
    "INC",
    "DragonForce",
    "Settra"
  ],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1566",
    "T1133",
    "T1190",
    "T1486"
  ],
  "recommendations": [
    "Инвентаризировать интернет-активы и сокращать ненужную экспозицию, особенно сервисы удалённого доступа.",
    "Отслеживать неожиданные исходящие соединения процессов с платформами LLM и API ИИ.",
    "Регулярно отрабатывать план реагирования на инциденты с понятными путями эскалации."
  ],
  "why_it_matters": "Данные крупной IR-команды подтверждают рост числа серьёзных вторжений осенью 2026 года, совпавший с волной критических уязвимостей и распространением ИИ-инструментов у атакующих.",
  "source_note": "Выжимка по первоисточнику — блогу Arctic Wolf (20 ноября 2026 года). Приводятся относительные изменения без абсолютного числа случаев; статистика касается организаций, не защищённых Arctic Wolf, обратившихся в IR. Материал отражает мнение автора и содержит прогнозные оценки.",
  "en": {
    "tldr": "October 2026 was the busiest month on record for Arctic Wolf's Aurora Incident Response team: cases from non-customers were 78% above the monthly average, network intrusions rose 96% and ransomware cases 77%. The company also observed malware calling LLM APIs during execution.",
    "summary": "Growth came almost entirely from complex network intrusions: with BEC steady, ransomware cases rose 77%, pre-ransomware intrusions 55% and network intrusions overall 96%. The main vectors in investigations were social engineering, external remote access and exploitation of internet-facing systems; amid the PHP2Shell and Java4Shell disclosures, Arctic Wolf assesses that attackers use AI for reconnaissance, vulnerability research and lure creation. The most active ransomware groups in October were Akira, Qilin, INC, DragonForce and Settra; the largest shares of cases came from legal services, manufacturing, real estate, software development and financial services. In analyzed malware samples the company recorded LLM API calls during execution, so far to generate file names, customize payloads and craft social engineering text, which weakens detection based on on-disk content.",
    "key_findings": [
      "October 2026 set Arctic Wolf's IR record: cases from outside organizations were 78% above an average month.",
      "Network intrusions rose 96%, ransomware 77% and pre-ransomware cases 55%, while BEC stayed steady.",
      "The most active groups were Akira, Qilin, INC, DragonForce and Settra.",
      "Some malware calls LLM APIs at runtime to generate file names and tailor payloads and lure text."
    ],
    "stats": [
      {
        "value": "+78%",
        "label": "IR cases vs an average month"
      },
      {
        "value": "+96%",
        "label": "network intrusions"
      },
      {
        "value": "+77%",
        "label": "ransomware cases"
      }
    ],
    "recommendations": [
      "Inventory internet-facing assets and reduce unnecessary exposure, especially remote access services.",
      "Monitor unexpected outbound connections from processes to LLM platforms and AI APIs.",
      "Regularly exercise the incident response plan with clear escalation paths."
    ],
    "why_it_matters": "Data from a large IR team confirms the autumn 2026 rise in serious intrusions, coinciding with a wave of critical vulnerabilities and the spread of AI tools among attackers.",
    "source_note": "Summary based on the primary source, the Arctic Wolf blog (20 November 2026). Only relative changes are given, without absolute case counts; statistics cover organizations not protected by Arctic Wolf that engaged IR. The post reflects the author's views and includes forward-looking statements."
  }
});
