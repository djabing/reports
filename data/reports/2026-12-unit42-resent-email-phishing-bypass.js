RDB.add({
  "id": "2026-12-unit42-resent-email-phishing-bypass",
  "vendor": "unit42",
  "title": "The Risk of Consumer-to-Corporate Re-Sent Emails",
  "title_ru": "Unit 42: правила перенаправления с личной почты на рабочую пропускают фишинг — 90% таких писем прошли шлюзы",
  "url": "https://unit42.paloaltonetworks.com/resent-email-phishing-bypass/",
  "pdf_url": "",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "phishing",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "фишинг",
    "безопасность почты",
    "обход защиты",
    "скрытый текст",
    "ИИ-ассистенты"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Unit 42 изучила почтовый трафик 37 организаций, где сотрудники настроили перенаправление (Resent-*) личной почты на рабочий ящик: из более чем 7 тыс. перенаправленных писем 380 содержали скрытый текст, типичный для фишинга, и 90% из них прошли корпоративные почтовые шлюзы. Механизм сохраняет исходные заголовки и подписи DKIM, поэтому SPF, DKIM и DMARC проходят успешно.",
  "summary": "В отличие от обычной пересылки, перенаправление (в Outlook — «Redirect to») не создаёт новое письмо: сервер добавляет заголовки Resent-From/Resent-To, сохраняя исходные From, Subject и подпись DKIM, а SPF проходит благодаря SRS почтового провайдера. В результате фишинг, рассчитанный на частных лиц, приходит в корпоративный ящик через доверенную инфраструктуру крупного публичного провайдера, без пометок о пересылке, а ответ жертвы уходит напрямую атакующему. В 37 организациях менее 6,5% ящиков (270) использовали такое перенаправление; около 15% получающих ящиков (40) были неактивными, включая отключённые более пяти лет назад, а в одном тенанте четыре из восьми таких ящиков были «спящими». Фишинговые письма опирались на «засолку» скрытым текстом: например, письмо под видом Netflix со ссылкой на страницу кражи учётных данных содержало невидимую (visibility: collapse) деловую переписку, сбивающую текстовые и ИИ-классификаторы. Unit 42 предупреждает, что неактивные ящики могут индексироваться ИИ-ассистентами и автоматизациями, и вредоносное содержимое попадёт в корпоративные базы знаний без участия человека.",
  "key_findings": [
    "Из более чем 7 тыс. перенаправленных писем в 37 организациях 380 содержали скрытые фишинговые элементы, и 90% из них прошли корпоративные почтовые шлюзы.",
    "Перенаправление сохраняет исходный From и подпись DKIM, а SPF проходит через SRS — письмо успешно проходит SPF, DKIM и DMARC и выглядит отправленным напрямую.",
    "Перенаправление использовали менее 6,5% ящиков (270), но около 15% получающих ящиков (40) были неактивными, некоторые — более пяти лет.",
    "Скрытый текст (невидимая деловая переписка) обманывает классификаторы, анализирующие текст без учёта визуального рендеринга, включая ИИ-инструменты.",
    "Неактивные ящики, которые индексируют ИИ-ассистенты и автоматизации, могут стать каналом отравления внутренних систем без участия человека."
  ],
  "stats": [
    {
      "value": "90%",
      "label": "фишинговых перенаправленных писем прошли шлюзы"
    },
    {
      "value": "380 из 7000+",
      "label": "перенаправленных писем со скрытыми фишинговыми элементами"
    },
    {
      "value": "~15%",
      "label": "получающих ящиков были неактивными"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1566.002",
    "T1027",
    "T1656",
    "T1114.003"
  ],
  "recommendations": [
    "Выявлять во входящем трафике цепочки с заголовками Resent-* от потребительских доменов на корпоративные адреса и проверять устойчивые потоки с самими сотрудниками.",
    "Удалять неактивные почтовые ящики или блокировать на них внешнюю доставку; исключать отключённые ящики из конвейеров индексации ИИ.",
    "Анализировать скрытые HTML-элементы и визуальный рендеринг писем, а не только извлечённый текст."
  ],
  "why_it_matters": "Личные настройки сотрудников создают неучтённый канал доставки фишинга, который обходит корпоративную почтовую защиту, а распространение ИИ-ассистентов делает даже «мёртвые» ящики точкой входа.",
  "source_note": "Выжимка по первоисточнику — блогу Unit 42 (Palo Alto Networks, 3 декабря 2026 года). Данные — телеметрия Palo Alto Networks по 37 организациям; материал содержит рекламу продуктов Cortex.",
  "en": {
    "tldr": "Unit 42 studied mail traffic in 37 organizations where employees set up redirection (Resent-*) from personal mail to work inboxes: of more than 7,000 re-sent emails, 380 contained hidden text typical of phishing, and 90% of those passed corporate secure email gateways. The mechanism preserves original headers and DKIM signatures, so SPF, DKIM and DMARC all pass.",
    "summary": "Unlike ordinary forwarding, redirection (Outlook's 'Redirect to') does not create a new message: the server prepends Resent-From/Resent-To headers while keeping the original From, Subject and DKIM signature, and SPF passes thanks to the provider's SRS. As a result, consumer-targeted phishing arrives in a corporate inbox via a major public provider's trusted infrastructure, with no forwarding cues, and the victim's reply goes straight to the attacker. In the 37 organizations, fewer than 6.5% of mailboxes (270) used such redirection; about 15% of receiving mailboxes (40) were dormant, including some disabled for over five years, and in one tenant four of eight such mailboxes were inactive. The phishing emails relied on hidden text salting: a Netflix-themed email linking to a credential-harvesting page, for example, contained an invisible (visibility: collapse) business thread that misleads text and AI classifiers. Unit 42 warns that dormant mailboxes may be indexed by AI assistants and automations, letting malicious content reach corporate knowledge bases without human interaction.",
    "key_findings": [
      "Of more than 7,000 re-sent emails across 37 organizations, 380 contained hidden phishing elements and 90% of those passed corporate email gateways.",
      "Redirection preserves the original From and DKIM signature and SPF passes via SRS, so the message clears SPF, DKIM and DMARC and looks directly sent.",
      "Fewer than 6.5% of mailboxes (270) used redirection, but about 15% of receiving mailboxes (40) were dormant, some for more than five years.",
      "Hidden text (an invisible business thread) fools classifiers that analyze extracted text without visual rendering, including AI tools.",
      "Dormant mailboxes indexed by AI assistants and automations can become a channel for poisoning internal systems without any human involvement."
    ],
    "stats": [
      {
        "value": "90%",
        "label": "of re-sent phishing emails passed gateways"
      },
      {
        "value": "380 of 7,000+",
        "label": "re-sent emails with hidden phishing elements"
      },
      {
        "value": "~15%",
        "label": "of receiving mailboxes were dormant"
      }
    ],
    "recommendations": [
      "Identify inbound chains with Resent-* headers from consumer domains to corporate addresses and validate persistent flows with the employees concerned.",
      "Delete dormant mailboxes or block external delivery to them; exclude disabled mailboxes from AI ingestion pipelines.",
      "Inspect hidden HTML elements and rendered visual content, not just extracted text."
    ],
    "why_it_matters": "Employees' personal settings create an untracked phishing delivery channel that bypasses corporate email defenses, and the spread of AI assistants turns even dead mailboxes into an entry point.",
    "source_note": "Summary based on the primary source, the Unit 42 blog (Palo Alto Networks, 3 December 2026). Data is Palo Alto Networks telemetry for 37 organizations; the post includes promotion of Cortex products."
  }
});
