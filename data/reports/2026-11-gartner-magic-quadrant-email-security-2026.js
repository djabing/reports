RDB.add({
  "id": "2026-11-gartner-magic-quadrant-email-security-2026",
  "vendor": "gartner",
  "title": "Magic Quadrant for Email Security",
  "title_ru": "Магический квадрант Gartner по защите электронной почты (2026): лидеры сочетают шлюзы, API-защиту и управление человеческим риском",
  "url": "https://www.gartner.com/en/documents/8660761",
  "pdf_url": "",
  "published": "2026-11-23",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "industry",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "tags": [
    "рынок",
    "почта",
    "фишинг",
    "BEC",
    "социальная инженерия",
    "ИИ-агенты"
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
    "T1566",
    "T1534",
    "T1078.004",
    "T1114.002"
  ],
  "tldr": "Gartner опубликовала Magic Quadrant 2026 года по защите электронной почты (23.11.2026, авторы — Max Taggett, Franz Hinner, Deepak Mishra). Статус Leader публично подтвердили Mimecast, Darktrace, KnowBe4, Abnormal AI и IRONSCALES; по формулировкам Gartner, лидеры сочетают традиционную фильтрацию на шлюзе, API-защиту и управление человеческим риском.",
  "summary": "Квадрант вышел почти через год после издания 2025 года (01.12.2025) и оценивает поставщиков по способности к исполнению и полноте видения. Полный текст доступен только клиентам Gartner; в открытой аннотации перечислены, в частности, Mimecast, Proofpoint, Retarus, RPost, Sophos, Sublime Security, TrendAI и Varonis, но без указания позиций. Из цитат Gartner в материалах поставщиков: лидеры демонстрируют широкое корпоративное внедрение, финансовую устойчивость и развитую защиту от угроз, обеспечивают многоуровневую защиту от сложной социальной инженерии, компрометации деловой переписки (BEC) и захвата учётных записей, а также учитывают новые риски, связанные с ИИ. Mimecast сообщает о статусе Leader третий год подряд, Darktrace — второй год подряд; KnowBe4, Abnormal AI и IRONSCALES также объявили о статусе Leader. Поставщики отмечают как тренд рынка то, что ИИ-агенты читают почту и действуют с учётными данными пользователей, поэтому защита почтового ящика должна распространяться и на них. Остальные позиции без доступа к документу не пересказываются.",
  "key_findings": [
    "Отчёт датирован 23.11.2026; авторы — Max Taggett, Franz Hinner, Deepak Mishra.",
    "Статус Leader публично подтвердили Mimecast (третий год подряд), Darktrace (второй год подряд), KnowBe4, Abnormal AI и IRONSCALES.",
    "По формулировке Gartner, лидеры объединяют фильтрацию на шлюзе, API-обнаружение и управление человеческим риском и защищают от BEC, захвата учётных записей и новых ИИ-рисков.",
    "В открытой аннотации среди оценённых также указаны Proofpoint, Retarus, RPost, Sophos, Sublime Security, TrendAI и Varonis — их позиции публично не раскрыты."
  ],
  "stats": [
    {
      "value": "23.11.2026",
      "label": "дата публикации квадранта"
    },
    {
      "value": "5",
      "label": "поставщиков публично заявили о статусе Leader"
    }
  ],
  "recommendations": [
    "При выборе решения оценивать не только шлюз, но и API-интеграцию с облачной почтой, защиту от BEC и захвата учётных записей и работу с человеческим риском.",
    "Учитывать в требованиях ИИ-агентов, которые обрабатывают почту от имени пользователей, и контроль их действий.",
    "Использовать квадрант для короткого списка, а финалистов тестировать в собственной среде в той конфигурации развёртывания, которая планируется."
  ],
  "why_it_matters": "Почта остаётся главным каналом фишинга и BEC, а рынок её защиты смещается от периметрового шлюза к многоуровневой модели с API-защитой и обучением пользователей. Квадрант — ориентир для заказчиков, пересматривающих почтовую защиту, в том числе с учётом ИИ-агентов в почтовых ящиках.",
  "source_note": "Полный отчёт Gartner платный; выжимка по открытой аннотации на gartner.com, блогу Mimecast от 24.11.2026 и пресс-релизам поставщиков (Darktrace, KnowBe4, Abnormal AI, IRONSCALES). Заявления о позициях — это заявления самих поставщиков.",
  "en": {
    "tldr": "Gartner published its 2026 Magic Quadrant for Email Security (23 November 2026, authors Max Taggett, Franz Hinner and Deepak Mishra). Mimecast, Darktrace, KnowBe4, Abnormal AI and IRONSCALES have publicly confirmed Leader status; in Gartner's words, Leaders combine legacy gateway filtering, API-native detection and human risk management.",
    "summary": "The Magic Quadrant arrives almost a year after the 2025 edition (1 December 2025) and assesses vendors on Ability to Execute and Completeness of Vision. The full text is available only to Gartner clients; the public abstract lists, among others, Mimecast, Proofpoint, Retarus, RPost, Sophos, Sublime Security, TrendAI and Varonis, without their placements. Gartner statements quoted in vendor materials say Leaders demonstrate extensive enterprise adoption, financial strength and advanced threat defence, deliver multilayered protection against complex social engineering, business email compromise (BEC) and account takeover, and address emerging AI risks. Mimecast reports Leader status for the third consecutive year and Darktrace for the second; KnowBe4, Abnormal AI and IRONSCALES have also announced Leader status. Vendors point to a market trend: AI agents now read and act on email using their users' credentials, so mailbox security has to cover them too. Other placements are not reported here without access to the document.",
    "key_findings": [
      "The report is dated 23 November 2026; authors are Max Taggett, Franz Hinner and Deepak Mishra.",
      "Mimecast (third consecutive year), Darktrace (second consecutive year), KnowBe4, Abnormal AI and IRONSCALES have publicly confirmed Leader status.",
      "According to Gartner, Leaders combine gateway filtering, API-native detection and human risk management and protect against BEC, account takeover and emerging AI risks.",
      "The public abstract also lists Proofpoint, Retarus, RPost, Sophos, Sublime Security, TrendAI and Varonis among the vendors assessed; their placements are not public."
    ],
    "stats": [
      {
        "value": "23 Nov 2026",
        "label": "Magic Quadrant publication date"
      },
      {
        "value": "5",
        "label": "vendors publicly announced Leader status"
      }
    ],
    "recommendations": [
      "When selecting a solution, assess not just the gateway but also API integration with cloud email, BEC and account takeover protection, and human risk management.",
      "Include AI agents that process email on behalf of users, and control of their actions, in requirements.",
      "Use the Magic Quadrant for a shortlist and test finalists in your own environment with the deployment model you plan to use."
    ],
    "why_it_matters": "Email remains the main channel for phishing and BEC, and the market for protecting it is shifting from a perimeter gateway to a layered model with API-based protection and user training. The Magic Quadrant is a reference point for buyers revisiting email security, including for AI agents operating in mailboxes.",
    "source_note": "The full Gartner report is paywalled; summary based on the public abstract on gartner.com, Mimecast's blog of 24 November 2026 and vendor press releases (Darktrace, KnowBe4, Abnormal AI, IRONSCALES). Placement claims are the vendors' own statements."
  }
});
