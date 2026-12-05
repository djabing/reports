RDB.add({
  "id": "2026-09-kaspersky-smb-worst-incidents",
  "vendor": "kaspersky",
  "title": "Kaspersky unveils how the worst cyber incidents hit SMBs over the past 12 months",
  "title_ru": "Как самые тяжёлые киберинциденты ударили по МСБ за последние 12 месяцев",
  "url": "https://www.kaspersky.com/about/press-releases/kaspersky-unveils-how-the-worst-cyber-incidents-hit-smbs-over-the-past-12-months",
  "pdf_url": "",
  "published": "2026-09-08",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "industry",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "опрос",
    "инциденты",
    "ущерб",
    "кража данных"
  ],
  "sectors": [
    "МСБ",
    "Кросс-отраслевой"
  ],
  "regions": [
    "Глобально",
    "Россия"
  ],
  "tldr": "Глобальный опрос Kaspersky B2B Market Pulse (1800 интервью в 18 странах, в том числе в России; 616 представителей МСБ): 86% малых и средних компаний за год пережили хотя бы один киберинцидент. Главное последствие самого тяжёлого инцидента — финансовые потери (22%), 16% компаний безвозвратно потеряли данные.",
  "summary": "Опрос ИТ- и ИБ-специалистов компаний до 500 сотрудников показал, что самыми разрушительными угрозами стали фишинг, эксплуатация уязвимостей в ПО, массовое ВПО, программы-вымогатели и атаки на уязвимости ИИ. Финансовые потери после самого тяжёлого инцидента назвали 22% респондентов; почти каждая пятая компания столкнулась с кражей клиентских данных, временным отказом клиентских сервисов (сайты, интернет-магазины), потерей контроля над ИТ-инфраструктурой или нарушением бизнес-процессов. 16% сообщили о безвозвратной потере данных, 13% — о необратимом ущербе корпоративным активам. Атакующие чаще всего целились в данные клиентов (32%), чувствительную внутреннюю информацию (28%), учётные данные сотрудников (25%) и бизнес-стратегию (23%). Чаще всего атакам подвергались ИТ (50%) и ИБ-подразделения (46%), затем бухгалтерия и финансы (24%); в среднем в тяжёлом инциденте одновременно затрагивались три подразделения. Атаки через каналы клиентской поддержки у МСБ встречаются чаще (21%), чем у средних (15%) и крупных компаний (17%). После инцидентов компании прежде всего внедряли мониторинг ИБ (24%), ужесточали требования к третьим сторонам и управление учётными данными (по 23%).",
  "key_findings": [
    "86% компаний МСБ за последний год пережили хотя бы один киберинцидент.",
    "Самые разрушительные угрозы — фишинг, эксплуатация уязвимостей, массовое ВПО, вымогатели и атаки на уязвимости ИИ.",
    "16% компаний безвозвратно потеряли данные, 13% получили необратимый ущерб активам; финансовые потери — у 22%.",
    "Главные цели атакующих — данные клиентов (32%), внутренняя конфиденциальная информация (28%) и учётные данные сотрудников (25%).",
    "Чаще всего атакуют ИТ (50%) и ИБ-подразделения (46%); в тяжёлом инциденте в среднем страдают три подразделения сразу."
  ],
  "stats": [
    {
      "value": "86%",
      "label": "компаний МСБ пережили инцидент за год"
    },
    {
      "value": "22%",
      "label": "понесли финансовые потери от самого тяжёлого инцидента"
    },
    {
      "value": "16%",
      "label": "безвозвратно потеряли данные"
    },
    {
      "value": "50%",
      "label": "тяжёлых атак были направлены на ИТ-подразделение"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    {
      "id": "T1566",
      "name": "Phishing"
    },
    {
      "id": "T1190",
      "name": "Exploit Public-Facing Application"
    },
    {
      "id": "T1486",
      "name": "Data Encrypted for Impact"
    }
  ],
  "recommendations": [
    "Ввести строгий контроль доступа к корпоративным ресурсам и облачным сервисам и оперативно отзывать права при увольнении сотрудников.",
    "Ежедневно делать резервные копии критичных данных на случай атак вымогателей.",
    "Подкреплять технические меры постоянным обучением сотрудников и согласованием установки нового ПО с ИТ.",
    "Использовать защитные решения, соответствующие размеру, бюджету и отрасли компании, включая мониторинг ИБ."
  ],
  "why_it_matters": "МСБ хуже переносит инциденты, чем крупный бизнес: необратимая потеря данных или активов может поставить под угрозу само существование компании; в выборку входит и Россия.",
  "source_note": "Выжимка по пресс-релизу «Лаборатории Касперского» от 08.09.2026. Опрос внутреннего исследовательского центра Kaspersky (B2B Market Pulse): 1800 интервью в 18 странах, включая Россию, из них 616 — представители МСБ. Отдельные данные по России в релизе не приводятся.",
  "en": {
    "tldr": "Kaspersky's global B2B Market Pulse survey (1,800 interviews in 18 countries including Russia; 616 SMB respondents) found 86% of small and medium businesses had at least one cyber incident in the past year. The top consequence of the worst incident was financial loss (22%), and 16% of companies lost data irrecoverably.",
    "summary": "The survey of IT and security professionals at companies with under 500 employees found the most damaging threats were phishing, software exploits, mass malware, ransomware and attacks on AI vulnerabilities. 22% cited financial loss after their worst incident; nearly one in five faced theft of customer data, temporary disruption of client-facing services (websites, online stores), loss of control over IT infrastructure or business process disruption. 16% reported irrecoverable data loss and 13% irreversible damage to corporate assets. Attackers most often targeted client data (32%), sensitive internal information (28%), employee credentials (25%) and business strategy (23%). IT (50%) and IT security teams (46%) were attacked most, followed by accounting and finance (24%); on average three departments were compromised at once in the most severe incidents. Attacks via customer service channels are more common at SMBs (21%) than at mid-market (15%) and large firms (17%). After incidents, companies mainly deployed security monitoring (24%) and tightened third-party compliance requirements and credential management (23% each).",
    "key_findings": [
      "86% of SMBs experienced at least one cyber incident in the past year.",
      "The most damaging threats were phishing, software exploits, mass malware, ransomware and attacks on AI vulnerabilities.",
      "16% of companies lost data irrecoverably and 13% suffered irreversible asset damage; 22% incurred financial loss.",
      "Attackers mainly targeted client data (32%), sensitive internal information (28%) and employee credentials (25%).",
      "IT (50%) and IT security teams (46%) are attacked most; a severe incident hits three departments on average."
    ],
    "stats": [
      {
        "value": "86%",
        "label": "SMBs with an incident in the past year"
      },
      {
        "value": "22%",
        "label": "suffered financial loss from the worst incident"
      },
      {
        "value": "16%",
        "label": "lost data irrecoverably"
      },
      {
        "value": "50%",
        "label": "of severe attacks targeted the IT department"
      }
    ],
    "recommendations": [
      "Enforce strict access control to corporate resources and cloud services and revoke permissions promptly at offboarding.",
      "Back up critical data daily to withstand ransomware.",
      "Support technical controls with continuous staff training and require IT approval for new software.",
      "Use security solutions matched to company size, budget and industry, including security monitoring."
    ],
    "why_it_matters": "SMBs absorb incidents worse than large companies: irrecoverable loss of data or assets can threaten the business itself; Russia is part of the sample.",
    "source_note": "Summary based on Kaspersky's press release of 8 Sep 2026. Survey by Kaspersky's internal research centre (B2B Market Pulse): 1,800 interviews in 18 countries including Russia, 616 of them SMB respondents. The release gives no Russia-specific figures."
  }
});
