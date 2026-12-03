RDB.add({
  "id": "2026-11-f6-roblox-scams",
  "vendor": "f6",
  "title": "Незаметный угон: F6 выявила шесть схем кражи игровых ценностей пользователей Roblox",
  "title_ru": "F6: шесть схем кражи аккаунтов и игровых ценностей у детей в Roblox — от PhaaS до «скама скамеров»",
  "url": "https://www.f6.ru/media-center/press-releases/six-scams-targeting-roblox/",
  "pdf_url": "",
  "published": "2026-11-19",
  "date_precision": "day",
  "added": "2026-12-03",
  "type": "phishing",
  "lang": "ru",
  "importance": 1,
  "tier": "case",
  "tags": [
    "мошенничество",
    "фишинг как услуга",
    "игроки",
    "дети",
    "Discord",
    "Telegram"
  ],
  "sectors": [
    "Игры",
    "Частные пользователи"
  ],
  "regions": [
    "Россия",
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1566.002",
    "T1539",
    "T1204"
  ],
  "tldr": "Департамент киберразведки F6 описал шесть основных схем кражи аккаунтов, токенов и внутриигровых ценностей у пользователей Roblox, большинство из которых — дети. Самая массовая — фишинг как услуга с готовыми шаблонами и отправкой данных в Discord через вебхук.",
  "summary": "Добыча — учётные записи, токены доступа к торговым площадкам, валюта robux (около 3 рублей за единицу) и предметы, которые перепродаются на маркетплейсах игровых ценностей и теневых площадках; отдельные предметы стоят до 100 млн robux. Схемы: PhaaS-конструкторы с инструкциями для мошенников (конверсия прямого фишинга, по оценкам участников рынка, около 20%); «ферма доверия» — Telegram-каналы с реальными раздачами, где ссылку позже подменяют фишинговой; пассивный сбор данных Telegram-ботами из бесплатных конструкторов; «самокомпрометация» — жертву уговаривают вставить JavaScript-код или букмарклет для «дюпа» предметов и тем самым отдать токен; внутриигровой вектор — кража персонажей с базы во время загрузки на «бесплатном VIP-сервере» (целевая аудитория в материалах преступников — дети 8–14 лет); и «даблхук» — генератор фишинга, который пересылает копию украденных данных владельцу инструмента.",
  "key_findings": [
    "Фишинг как услуга — самая массовая схема: шаблоны страниц Roblox и «сервисов взлома», данные уходят в Discord через вебхук.",
    "Конверсия прямого фишинга, по оценкам самих участников теневого рынка, — около 20%.",
    "В «самокомпрометации» жертва сама вставляет JavaScript-код или букмарклет и отдаёт токен доступа к маркетплейсу.",
    "Внутриигровая кража без взлома аккаунта нацелена на детей 8–14 лет через «бесплатные VIP-серверы».",
    "Инструменты «даблхук» обкрадывают самих мошенников, пересылая копию данных владельцу генератора."
  ],
  "stats": [
    {
      "value": "6",
      "label": "основных схем кражи игровых ценностей"
    },
    {
      "value": "138 млн",
      "label": "ежедневных пользователей Roblox во II квартале 2026 года"
    },
    {
      "value": "≈20%",
      "label": "конверсия прямого фишинга по оценкам теневого рынка"
    },
    {
      "value": "≈3 ₽",
      "label": "курс обналичивания 1 robux"
    }
  ],
  "recommendations": [
    "Родителям объяснять детям риски «бесплатных раздач» и VIP-серверов и включать двухфакторную аутентификацию в Roblox.",
    "Никогда не вставлять код в консоль браузера и не сохранять букмарклеты по просьбе незнакомцев.",
    "Платформам и маркетплейсам отслеживать фишинговые домены и злоупотребление вебхуками Discord."
  ],
  "why_it_matters": "Игровые ценности стали ликвидным товаром, а дети — удобной мишенью для отлаженной индустрии PhaaS; те же приёмы социальной инженерии затем применяются и против взрослых.",
  "source_note": "Пресс-релиз F6 (департамент Threat Intelligence) от 19.11.2026; число пострадавших и объём ущерба не раскрываются, оценка конверсии — со слов участников теневого рынка.",
  "en": {
    "title": "Silent hijack: F6 identifies six schemes for stealing Roblox users' in-game assets",
    "tldr": "F6's threat intelligence department described six main schemes for stealing accounts, tokens and in-game assets from Roblox users, most of whom are children. The most widespread is phishing-as-a-service with ready-made templates and data sent to Discord via webhook.",
    "summary": "The loot includes accounts, marketplace access tokens, robux currency (about 3 roubles per unit) and items resold on in-game asset marketplaces and underground shops; some items are worth up to 100 million robux. The schemes are: PhaaS builders with scripts for scammers (direct phishing conversion about 20%, per underground market participants); 'trust farms', Telegram channels with real giveaways where the link is later swapped for a phishing one; passive data collection via Telegram bots built on free builders; 'self-compromise', where the victim is persuaded to paste JavaScript or save a bookmarklet to 'dupe' items and thereby hands over a token; an in-game vector stealing characters from a base while it loads on a 'free VIP server' (scammer materials name children aged 8-14 as the audience); and 'doublehook', a phishing generator that forwards a copy of stolen data to the tool's owner.",
    "key_findings": [
      "Phishing-as-a-service is the most widespread scheme: Roblox and 'hacking service' page templates, with data sent to Discord via webhook.",
      "Direct phishing conversion is about 20%, according to underground market participants themselves.",
      "In 'self-compromise', the victim pastes JavaScript or a bookmarklet and gives away a marketplace access token.",
      "In-game theft without account compromise targets children aged 8-14 via 'free VIP servers'.",
      "'Doublehook' tools rob the scammers themselves by forwarding a copy of the data to the generator's owner."
    ],
    "stats": [
      {
        "value": "6",
        "label": "main schemes for stealing in-game assets"
      },
      {
        "value": "138M",
        "label": "daily Roblox users in Q2 2026"
      },
      {
        "value": "≈20%",
        "label": "direct phishing conversion per underground market estimates"
      },
      {
        "value": "≈3 RUB",
        "label": "cash-out rate for 1 robux"
      }
    ],
    "recommendations": [
      "Parents should explain the risks of 'free giveaways' and VIP servers to children and enable two-factor authentication in Roblox.",
      "Never paste code into the browser console or save bookmarklets at a stranger's request.",
      "Platforms and marketplaces should track phishing domains and Discord webhook abuse."
    ],
    "why_it_matters": "In-game assets have become a liquid commodity and children an easy target for a mature PhaaS industry; the same social engineering techniques are later used against adults.",
    "source_note": "F6 press release (Threat Intelligence department) of 19 November 2026; victim numbers and losses are not disclosed, and the conversion estimate comes from underground market participants."
  }
});
