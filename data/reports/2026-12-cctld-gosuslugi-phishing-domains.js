RDB.add({
  "id": "2026-12-cctld-gosuslugi-phishing-domains",
  "vendor": "cctld",
  "group": "ru",
  "title": "Число фишинговых сайтов «Госуслуг» резко выросло",
  "title_ru": "Координационный центр доменов .RU/.РФ («Доменный патруль»): обращений о доменах-двойниках «Госуслуг» за 11 месяцев 2026 года стало в 10,5 раза больше — около 2,4 тыс.",
  "url": "https://www.kommersant.ru/doc/9167440",
  "pdf_url": "",
  "published": "2026-12-11",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "phishing",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "фишинг",
    "Госуслуги",
    "фишинговые домены",
    "социальная инженерия",
    "захват аккаунтов",
    "eSIM",
    "доменные зоны .RU/.РФ"
  ],
  "sectors": [
    "Госсектор",
    "Частные пользователи",
    "Финансы"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "За 11 месяцев 2026 года участники проекта «Доменный патруль» Координационного центра доменов .RU/.РФ направили около 2,4 тыс. обращений о доменах в зонах .RU и .РФ, имитирующих «Госуслуги», — в 10,5 раза больше, чем годом ранее (226). Основные сценарии — фишинг и социальная инженерия ради захвата учётных записей.",
  "summary": "Данные «Доменного патруля» привёл «Коммерсантъ» с комментарием аналитика данных КЦ Евгения Панкова. Злоумышленники рассылают письма якобы от портала, звонят и используют другие каналы, чтобы выманить данные для входа; захваченный аккаунт применяют для оформления кредитов и микрозаймов и действий от имени жертвы в других сервисах. Дополнительным стимулом атак, по словам Панкова, стала обязательная идентификация администраторов российских доменов через «Госуслуги»: она затрудняет работу злоумышленникам и вынуждает искать способы подставной идентификации. Эксперты ИБ-компаний («Кросстех», «Газинформсервис», InfoWatch) отмечают упрощение фишинговых шаблонов: вместо прямой кражи пароля жертве показывают «взлом» аккаунта, утечку данных или подключение чужого устройства и подталкивают связаться с «поддержкой». Захваченные аккаунты организаций используют для массового выпуска eSIM, а компрометация профиля руководителя или главного бухгалтера открывает доступ к профилю юрлица, «Госключу», кабинетам ФНС и ЭДО.",
  "key_findings": [
    "Около 2,4 тыс. обращений о доменах-двойниках «Госуслуг» в зонах .RU и .РФ за 11 месяцев 2026 года против 226 за тот же период 2025 года — рост в 10,5 раза.",
    "Основные сценарии — фишинг и социальная инженерия (поддельные письма от имени портала, звонки) для получения логина и пароля; захваченные аккаунты используют для кредитов, микрозаймов и действий от имени жертвы.",
    "По оценке КЦ, стимулом атак стала обязательная идентификация администраторов российских доменов через «Госуслуги», которая вынуждает злоумышленников искать способы подставной идентификации.",
    "Фишинговые шаблоны упростились: жертве имитируют взлом аккаунта, утечку данных или подключение постороннего устройства, чтобы она сама обратилась к мошенникам под видом поддержки.",
    "Для бизнеса риск — в компрометации аккаунтов руководителей и главных бухгалтеров: доступ к профилю юрлица, «Госключу», кабинетам ФНС, ЭДО, массовый выпуск eSIM и подмена контактов компании."
  ],
  "stats": [
    {
      "value": "~2,4 тыс.",
      "label": "обращений о доменах, имитирующих «Госуслуги», за 11 месяцев 2026 года"
    },
    {
      "value": "226",
      "label": "таких обращений за тот же период 2025 года"
    },
    {
      "value": "×10,5",
      "label": "рост числа обращений год к году"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1583.001",
    "T1566.002",
    "T1598.003",
    "T1078"
  ],
  "recommendations": [
    "Проверять адрес сайта перед вводом данных «Госуслуг» и не переходить по ссылкам из писем и сообщений якобы от портала.",
    "Не звонить по контактам «службы поддержки», указанным на странице с предупреждением о взломе или утечке, — проверять информацию через официальные каналы.",
    "Компаниям — защитить учётные записи руководителей и главных бухгалтеров на «Госуслугах», контролировать выпуск eSIM и изменения контактов организации, отслеживать регистрацию доменов-двойников и направлять обращения о блокировке."
  ],
  "why_it_matters": "«Госуслуги» стали единым цифровым ключом к государственным сервисам, поэтому кратный рост доменов-двойников означает рост рисков захвата аккаунтов и для граждан, и для бизнеса — от мошеннических кредитов до доступа к электронной подписи и налоговым кабинетам.",
  "source_note": "Выжимка по статье «Коммерсанта» от 11.12.2026 (№230, с. 7) с данными проекта «Доменный патруль» и комментарием аналитика данных Координационного центра доменов .RU/.РФ Евгения Панкова; дополнительно сверено с CNews. Сайт cctld.ru из среды недоступен, отдельной публикации КЦ не найдено. Цифры отражают число обращений о доменах, а не число уникальных доменов или пострадавших; разбивки по зонам и данных о блокировках нет.",
  "en": {
    "title": "Number of Gosuslugi phishing sites has risen sharply",
    "tldr": "In the first 11 months of 2026, participants in the Domain Patrol project of the Coordination Center for TLD .RU/.RF filed about 2,400 reports on .RU and .RF domains imitating the Gosuslugi public services portal, 10.5 times more than a year earlier (226). The main scenarios are phishing and social engineering aimed at account takeover.",
    "summary": "Kommersant published the Domain Patrol data with comments from Coordination Center data analyst Evgeny Pankov. Attackers send emails posing as the portal, make phone calls and use other channels to obtain login credentials; hijacked accounts are used to apply for loans and microloans and to act on the victim's behalf in other services. According to Pankov, an additional driver was the mandatory identification of Russian domain administrators via Gosuslugi, which makes attackers' work harder and pushes them to look for ways to pass identification as someone else. Experts from security companies (Crosstech, Gazinformservice, InfoWatch) note simpler phishing templates: instead of stealing the password directly, the victim is shown a fake account hack, data leak or unknown device connection and pushed to contact fake support. Hijacked organisation accounts are used to issue eSIMs in bulk, while compromising the profile of a CEO or chief accountant opens access to the company profile, the Goskey e-signature, tax service accounts and e-document systems.",
    "key_findings": [
      "About 2,400 reports on Gosuslugi lookalike domains in the .RU and .RF zones in 11 months of 2026, versus 226 in the same period of 2025, a 10.5-fold increase.",
      "The main scenarios are phishing and social engineering (fake emails in the portal's name, phone calls) to obtain logins and passwords; hijacked accounts are used for loans, microloans and acting on the victim's behalf.",
      "The Coordination Center sees mandatory identification of Russian domain administrators via Gosuslugi as a driver, pushing attackers to look for ways to pass identification under someone else's name.",
      "Phishing templates have become simpler: victims are shown a fake account hack, data leak or unknown device connection so that they contact the fraudsters posing as support themselves.",
      "For businesses, the risk lies in compromised accounts of CEOs and chief accountants: access to the company profile, Goskey, tax service accounts and e-document systems, bulk eSIM issuance and tampering with company contacts."
    ],
    "stats": [
      {
        "value": "~2,400",
        "label": "reports on domains imitating Gosuslugi in 11 months of 2026"
      },
      {
        "value": "226",
        "label": "such reports in the same period of 2025"
      },
      {
        "value": "x10.5",
        "label": "year-on-year growth in reports"
      }
    ],
    "recommendations": [
      "Check the site address before entering Gosuslugi credentials and do not follow links from emails or messages claiming to come from the portal.",
      "Do not call 'support' contacts shown on pages warning of a hack or leak; verify through official channels.",
      "Companies should protect CEO and chief accountant Gosuslugi accounts, monitor eSIM issuance and changes to company contacts, track lookalike domain registrations and file takedown requests."
    ],
    "why_it_matters": "Gosuslugi has become a single digital key to government services, so a manifold rise in lookalike domains means higher account takeover risks for both citizens and businesses, from fraudulent loans to access to e-signatures and tax accounts.",
    "source_note": "Summary based on a Kommersant article of 11 December 2026 (issue 230, p. 7) citing Domain Patrol project data and comments from Coordination Center for TLD .RU/.RF data analyst Evgeny Pankov, cross-checked with CNews. The cctld.ru site was not reachable from the environment and no separate Coordination Center publication was found. The figures count reports about domains, not unique domains or victims; no breakdown by zone or takedown data was provided."
  }
});
