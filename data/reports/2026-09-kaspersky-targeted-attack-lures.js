RDB.add({
  "id": "2026-09-kaspersky-targeted-attack-lures",
  "vendor": "kaspersky",
  "title": "Срочный договор, требования по киберзащите и визит делегации: «Лаборатория Касперского» рассказала об актуальных легендах в целевых атаках на организации",
  "title_ru": "Срочный договор, требования по киберзащите и визит делегации: легенды целевых фишинговых атак на организации",
  "url": "https://www.kaspersky.ru/about/press-releases/srochnyj-dogovor-trebovaniya-po-kiberzashite-i-vizit-delegacii-laboratoriya-kasperskogo-rasskazala-ob-aktualnyh-legendah-v-celevyh-atakah-na-organizacii",
  "pdf_url": "",
  "published": "2026-09-28",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "phishing",
  "lang": "ru",
  "importance": 1,
  "tier": "case",
  "tags": [
    "целевой фишинг",
    "социальная инженерия",
    "вредоносные вложения",
    "запароленные архивы"
  ],
  "sectors": [
    "Промышленность",
    "Все отрасли"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1566.001",
    "T1204.002",
    "T1027.013",
    "T1555"
  ],
  "tldr": "Спам-аналитики «Лаборатории Касперского» разобрали три легенды целевых рассылок против российских организаций осенью 2026 года: срочное согласование технического задания, «новые требования по киберзащите» от имени ведомства и визит иностранной делегации на предприятие. Во всех случаях вредоносный файл прячется в запароленном архиве под видом рабочего документа.",
  "summary": "С началом делового сезона злоумышленники рассылают организациям письма, подготовленные под конкретную отрасль, компанию или сотрудника: с реальными названиями организаций, именами, должностями и контактами, актуальной повесткой и пометкой «проверено антивирусом». В первой схеме имитируется переписка по проекту: «главный инженер производства» просит ускорить согласование ТЗ, во вложении — запароленный архив с вредоносным файлом, дающим удалённый доступ к устройству. Во второй письмо якобы от ведомства требует срочно ознакомиться со «служебной запиской» о новых мерах киберзащиты; вложение крадёт сохранённые пароли и другие данные — тема ИБ сама становится приманкой. В третьей сообщается о рабочем визите иностранной делегации на российское предприятие с контактами «технического специалиста»; вредоносный файл собирает сведения о действиях пользователя. Пресс-релиз качественный: число писем, атакованных организаций и названия семейств ВПО не приводятся.",
  "key_findings": [
    "Целевые письма персонализируются под отрасль, компанию и сотрудника: реальные названия организаций, имена, должности, контакты и актуальная повестка.",
    "Вредоносные файлы маскируются под рабочие документы и передаются в запароленных архивах, а в текст добавляются «маркеры доверия» вроде пометки о проверке антивирусом.",
    "Легенда «срочное согласование ТЗ» приводит к установке средства удалённого доступа к устройству.",
    "Письмо о «новых требованиях по киберзащите» от имени ведомства использует тему ИБ как приманку и ведёт к краже сохранённых паролей и данных.",
    "Легенда о визите иностранной делегации на предприятие доставляет шпионский модуль, собирающий сведения о действиях пользователя."
  ],
  "stats": [
    {
      "value": "3",
      "label": "актуальные легенды целевых рассылок, разобранные экспертами"
    }
  ],
  "recommendations": [
    "Проверять неожиданные запросы через другой, заранее известный канал связи с отправителем; не открывать неожиданные вложения и запароленные архивы.",
    "Обучать сотрудников распознаванию целевого фишинга, в том числе писем «от регуляторов» на тему ИБ.",
    "Фильтровать почту на уровне шлюза, своевременно обновлять ПО и иметь план реагирования на инциденты.",
    "Использовать уникальные сложные пароли и менеджеры паролей, не хранить пароли в браузере."
  ],
  "why_it_matters": "Показывает, какие правдоподобные деловые сценарии сейчас используются в целевых атаках на российские организации, и помогает обновить сценарии обучения и фишинговых симуляций.",
  "source_note": "Официальный пресс-релиз «Лаборатории Касперского» от 28.09.2026 (комментарий Анны Лазаричевой, старшего спам-аналитика). Количественных данных, индикаторов компрометации и атрибуции нет; часть рекомендаций — продвижение продуктов вендора.",
  "en": {
    "title": "Urgent contract, cyber-protection requirements and a delegation visit: Kaspersky describes current lures in targeted attacks on organizations",
    "tldr": "Kaspersky spam analysts examined three lures used in targeted mailings against Russian organizations in autumn 2026: urgent approval of a technical specification, 'new cyber-protection requirements' sent in the name of a government agency, and a foreign delegation's visit to a plant. In every case the malicious file hides in a password-protected archive disguised as a work document.",
    "summary": "As the business season starts, attackers send organizations emails tailored to a specific industry, company or employee: real organization names, names, job titles and contacts, current topics and a 'checked by antivirus' note. In the first scheme, project correspondence is imitated: a 'chief production engineer' asks to speed up approval of a technical specification; the attachment is a password-protected archive with a malicious file that gives remote access to the device. In the second, an email supposedly from an agency demands urgent review of an 'internal memo' on new cyber-protection measures; the attachment steals saved passwords and other data, so security itself becomes the bait. In the third, the email announces a working visit by a foreign delegation to a Russian enterprise, with contacts of a 'technical specialist'; the malicious file collects information about the user's activity. The release is qualitative: the number of emails, targeted organizations and malware family names are not given.",
    "key_findings": [
      "Targeted emails are personalized to the industry, company and employee: real organization names, names, job titles, contacts and current topics.",
      "Malicious files are disguised as work documents and delivered in password-protected archives, with 'trust markers' such as a note claiming an antivirus check.",
      "The 'urgent specification approval' lure leads to installation of a remote-access tool on the device.",
      "The 'new cyber-protection requirements' email in the name of an agency uses security as bait and leads to theft of saved passwords and data.",
      "The foreign-delegation-visit lure delivers a spying module that collects information about the user's activity."
    ],
    "stats": [
      {
        "value": "3",
        "label": "current targeted-mailing lures analysed by the experts"
      }
    ],
    "recommendations": [
      "Verify unexpected requests via a different, previously known channel to the sender; do not open unexpected attachments or password-protected archives.",
      "Train employees to recognize spear phishing, including security-themed emails 'from regulators'.",
      "Filter email at the gateway, patch software promptly and maintain an incident response plan.",
      "Use unique strong passwords and password managers; do not store passwords in the browser."
    ],
    "why_it_matters": "Shows which plausible business scenarios are currently used in targeted attacks on Russian organizations and helps update awareness training and phishing simulation scenarios.",
    "source_note": "Official Kaspersky press release dated 28 September 2026 (comment by Anna Lazaricheva, senior spam analyst). No quantitative data, indicators of compromise or attribution; some recommendations promote the vendor's products."
  }
});
