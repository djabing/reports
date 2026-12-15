RDB.add({
  "id": "2026-12-f6-fake-fine-pochta-phishing",
  "vendor": "f6",
  "title": "«Вам штраф от госсервиса»: мошенники рассылают электронные письма от имени «Почты России»",
  "title_ru": "F6: целевые фишинговые письма от имени «Почты России» и ФССП с поддельным взысканием и имитацией взлома «Госуслуг»",
  "url": "https://www.f6.ru/media-center/press-releases/fake-fine/",
  "pdf_url": "",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-15",
  "type": "phishing",
  "lang": "ru",
  "importance": 2,
  "tier": "case",
  "tags": [
    "фишинг",
    "социальная инженерия",
    "FakeHack",
    "корпоративная почта",
    "утечки персональных данных"
  ],
  "sectors": [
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
    "T1566.002",
    "T1589",
    "T1656"
  ],
  "tldr": "F6 выявила схему, в которой мошенники рассылают на корпоративную почту письма от имени «Почты России», ФССП и других госструктур с PDF, где указаны реальные ФИО и дата рождения получателя. Ссылка ведёт на фальшивое постановление о взыскании 145 тыс. руб., затем на «уведомление о взломе» аккаунта госсервиса, а на телефон приходят ложные СМС о кредите — чтобы жертва позвонила мошенникам.",
  "summary": "Первые рассылки F6 зафиксировала в середине ноября 2026 года, к 10 декабря система F6 Business Email Protection перехватила около 300 писем: 296 писем пришли с 262 адресов бесплатных почтовых сервисов, в имени отправителя и теме часть букв заменена похожими символами латиницы и других алфавитов. Темы — «[ФИО дата рождения]», «ГосПочта», «Повестка в суд», с 4 декабря — «Информация для [ФИО]» с файлом «Справка [Фамилия И.О.].pdf», с 7 декабря — о продлении подписок «Алиса Плюс» и «Яндекс Плюс». Невидимая ссылка растянута на всю страницу PDF и ведёт на сайт с IP-адресом вместо домена, у каждого письма своя ссылка. Сначала показывается поддельное «Постановление о возбуждении исполнительного производства» (нарисованный штрих-код, ИНН взыскателя 7700000000), затем капча с 6-значным кодом, которая нужна для обхода систем защиты почты, и имитация взлома личного кабинета. «Чат поддержки» предлагает позвонить на «горячую линию МФЦ», а далее возможны сценарии FakeHack — от «декларирования» сбережений до склонения к преступлениям. Письма получали и рядовые сотрудники, и генеральные директора; вероятный источник данных — выгрузка агрегатора ЕГРЮЛ, обогащённая утечками.",
  "key_findings": [
    "Письма персонализированы: в PDF указаны реальные ФИО и дата рождения, а через некоторое время на телефон жертвы приходят ложные СМС о кредите и доверенности.",
    "Капча на фишинговом сайте используется не против ботов, а чтобы обойти автоматический анализ ссылок системами защиты почты.",
    "Почти каждое письмо отправлено с нового ящика: 296 писем с 262 адресов; в именах отправителей используются похожие символы других алфавитов.",
    "Схема FakeHack, ранее нацеленная на пользователей Telegram, перешла на корпоративную почту.",
    "Списки жертв, вероятно, составлены по выгрузке агрегатора ЕГРЮЛ, обогащённой утечками персональных данных."
  ],
  "stats": [
    {
      "value": "~300",
      "label": "фишинговых писем к 10 декабря 2026"
    },
    {
      "value": "262",
      "label": "адреса отправителей для 296 писем"
    },
    {
      "value": "145 тыс. руб.",
      "label": "сумма «долга» в поддельном постановлении"
    }
  ],
  "recommendations": [
    "Предупредить сотрудников и руководителей о письмах «от госорганов» с PDF и требованием позвонить на «горячую линию».",
    "Проверять любые уведомления о взыскании и взломе только через официальные сайты и приложения госсервисов.",
    "Блокировать ссылки на IP-адреса и сервисы nip.io/sslip.io в корпоративной почте.",
    "Проверять в почтовых фильтрах имена отправителей на смешение алфавитов (гомоглифы)."
  ],
  "why_it_matters": "Схема соединяет целевой фишинг на корпоративную почту с телефонным мошенничеством и использует утечки персональных данных, чтобы атаковать в том числе первых лиц компаний.",
  "source_note": "Пресс-релиз F6 от 14.12.2026 (департаменты Threat Intelligence и MXDR); выжимка по полному тексту.",
  "en": {
    "title": "'You have a fine from a government service': fraudsters send emails impersonating Russian Post",
    "tldr": "F6 uncovered a scheme in which fraudsters send emails to corporate addresses impersonating Russian Post, the Federal Bailiff Service and other agencies, with PDFs containing the recipient's real full name and date of birth. The link leads to a fake order to collect a 145,000-rouble debt, then to a 'hacked account' notice for a government services portal, while fake SMS about a loan arrive on the victim's phone so that they call the fraudsters.",
    "summary": "F6 recorded the first mailings in mid-November 2026; by 10 December its Business Email Protection system had intercepted about 300 emails: 296 came from 262 free webmail addresses, with some letters in sender names and subjects replaced by lookalike Latin and other characters. Subjects included '[full name, date of birth]', 'GosPochta', 'Court summons', from 4 December 'Information for [name]' with a 'Certificate [name].pdf' file, and from 7 December renewals of Alice Plus and Yandex Plus subscriptions. An invisible link stretched across the whole PDF page leads to a site with an IP address instead of a domain, unique per email. The victim first sees a fake enforcement order (drawn barcode, creditor tax ID 7700000000), then a 6-digit captcha used to evade email security scanners, and then a simulated account hijack. A 'support chat' urges a call to a 'service centre hotline', after which FakeHack scenarios may follow, from 'declaring' savings to inducement to commit crimes. Both rank-and-file employees and CEOs were targeted; the likely data source is a corporate registry aggregator dump enriched with leaks.",
    "key_findings": [
      "Emails are personalised: PDFs contain real full names and dates of birth, and fake SMS about a loan and power of attorney later reach the victim's phone.",
      "The captcha on the phishing site is used not against bots but to evade automated link analysis by email security systems.",
      "Almost every email comes from a new mailbox: 296 emails from 262 addresses; sender names use lookalike characters from other alphabets.",
      "The FakeHack scheme, previously aimed at Telegram users, has moved to corporate email.",
      "Victim lists were probably built from a corporate registry aggregator dump enriched with personal data leaks."
    ],
    "stats": [
      {
        "value": "~300",
        "label": "phishing emails by 10 Dec 2026"
      },
      {
        "value": "262",
        "label": "sender addresses for 296 emails"
      },
      {
        "value": "145,000 RUB",
        "label": "'debt' in the fake enforcement order"
      }
    ],
    "recommendations": [
      "Warn employees and executives about emails 'from government agencies' with PDFs demanding a call to a 'hotline'.",
      "Verify any debt collection or account hijack notices only via official government service websites and apps.",
      "Block links to raw IP addresses and nip.io/sslip.io in corporate email.",
      "Check sender names for mixed-alphabet homoglyphs in mail filters."
    ],
    "why_it_matters": "The scheme combines targeted phishing of corporate email with phone fraud and uses personal data leaks to target even company executives.",
    "source_note": "F6 press release of 14 Dec 2026 (Threat Intelligence and MXDR departments); summarised from the full text."
  }
});
