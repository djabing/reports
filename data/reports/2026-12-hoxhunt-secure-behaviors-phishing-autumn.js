RDB.add({
  "id": "2026-12-hoxhunt-secure-behaviors-phishing-autumn",
  "vendor": "hoxhunt",
  "title": "Hoxhunt Secure Behaviors Report 2026: autumn phishing surge",
  "title_ru": "Hoxhunt: осенью 2026 г. фишинг в обход фильтров вырос на треть — поддельные CNN и CBS продают «чудо-лекарства», голосовой фишинг +168%",
  "url": "https://www.helpnetsecurity.com/2026/12/11/hoxhunt-recruitment-phishing-scams-report/",
  "pdf_url": "",
  "published": "2026-12-11",
  "date_precision": "day",
  "added": "2026-12-13",
  "type": "phishing",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "фишинг",
    "вишинг",
    "фишинг под рекрутеров",
    "имперсонация брендов",
    "обучение сотрудников"
  ],
  "sectors": [
    "Кросс-отраслевой",
    "Нефть и газ",
    "Госсектор",
    "Образование",
    "Энергетика"
  ],
  "regions": [
    "Глобально",
    "США"
  ],
  "tldr": "По данным Hoxhunt (около 6 млн пользователей), в сентябре 2026 года сотрудники сообщили о вредоносных письмах, прошедших фильтры, на 33% чаще медианы января–августа, в октябре — на 15%. Письма под видом СМИ со ссылками выросли на 92%, фальшивые фармацевтические обещания — на 186%, голосовой фишинг с просьбой перезвонить — на 168%.",
  "summary": "Глобальная кампания выдавала себя за CNN Health и CBS News, продвигая мошеннические лекарства «прорывами в медицине» по единому шаблону с фальшивым видео и красной кнопкой. В середине сентября резко выросли письма о «пропущенной голосовой почте» с просьбой перезвонить — крупнейшая кампания имитировала Comcast Business; телефонный разговор позволяет атакующему выспрашивать данные в реальном времени. Фишинг под рекрутеров вырос на 24% в сентябре и на 43% в октябре и ведёт на поддельные страницы входа; налоговые приманки вернулись перед октябрьским сроком продления деклараций в США. В симуляциях письма, привязанные к дате или событию, на 42% чаще приводили к клику. По модели предприятия на 1000 сотрудников наибольшая экспозиция — в нефтегазе, затем в госсекторе и образовании, затем в коммунальном секторе.",
  "key_findings": [
    "Вредоносные письма в обход фильтров, о которых сообщили сотрудники, в сентябре на 33% выше медианы января–августа, в октябре — на 15%.",
    "Приманки под СМИ со ссылками +92%, фальшивые фармацевтические обещания +186% в сентябре.",
    "Голосовой фишинг с просьбой перезвонить +168%; крупнейшая кампания имитировала Comcast Business.",
    "Фишинг под рекрутеров +24% в сентябре и +43% в октябре; налоговые приманки возвращаются перед сроками подачи.",
    "Письма, привязанные к дате или событию, на 42% чаще приводят к клику в симуляциях."
  ],
  "stats": [
    {
      "value": "+33%",
      "label": "фишинга в обход фильтров в сентябре"
    },
    {
      "value": "+186%",
      "label": "писем с фальшивыми фармацевтическими обещаниями"
    },
    {
      "value": "+168%",
      "label": "голосового фишинга с просьбой перезвонить"
    },
    {
      "value": "~6 млн",
      "label": "пользователей в выборке"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1566.002",
    "T1598",
    "T1656"
  ],
  "recommendations": [
    "Обучать сотрудников распознавать письма под СМИ, «голосовую почту» с просьбой перезвонить и предложения рекрутеров, особенно в периоды найма и налоговых сроков.",
    "Включать в фишинговые симуляции сценарии, привязанные к датам и событиям, и сценарии с переходом на телефон.",
    "Сохранять простой канал сообщения о подозрительных письмах: значительная часть фишинга проходит фильтры и выявляется только сотрудниками."
  ],
  "why_it_matters": "Данные показывают, что заметная доля фишинга обходит почтовые фильтры и атакующие переходят к многоканальным схемам с телефоном, поэтому сотрудники остаются важной линией обнаружения.",
  "source_note": "Выжимка по публикации Help Net Security от 11.12.2026 об отчёте Hoxhunt Secure Behaviors Report 2026; оригинальный отчёт на сайте Hoxhunt найти не удалось. Цифры отражают письма, о которых сообщили сотрудники, а не всю массу фишинга; отраслевые оценки получены моделированием.",
  "en": {
    "tldr": "According to Hoxhunt (about 6 million users), in September 2026 employees reported malicious emails that bypassed filters 33% above the January-August median, and 15% above it in October. Media-brand lures with links rose 92%, fake pharmaceutical claims 186% and callback voicemail phishing 168%.",
    "summary": "A global campaign impersonated CNN Health and CBS News to promote fraudulent medicines as medical breakthroughs, using one template with fake videos and a red button. Mid-September saw a sharp rise in missed-voicemail lures asking recipients to call back, the largest impersonating Comcast Business; a phone call lets attackers extract information in real time. Recruitment-themed phishing rose 24% in September and 43% in October and leads to fake sign-in pages; US tax lures returned before the October extension deadline. In simulations, messages tied to a date or event were 42% more likely to draw a click. Modelling a 1,000-employee workplace, exposure was highest in oil and gas, then government and education, then utilities.",
    "key_findings": [
      "Employee-reported malicious emails that bypassed filters were 33% above the January-August median in September and 15% above it in October.",
      "Media-brand lures with links rose 92% and fake pharmaceutical claims 186% in September.",
      "Callback voicemail phishing rose 168%; the largest campaign impersonated Comcast Business.",
      "Recruitment phishing rose 24% in September and 43% in October; tax lures return before filing deadlines.",
      "Messages tied to a date or event were 42% more likely to draw a click in simulations."
    ],
    "stats": [
      {
        "value": "+33%",
        "label": "filter-bypassing phishing in September"
      },
      {
        "value": "+186%",
        "label": "emails with fake pharmaceutical claims"
      },
      {
        "value": "+168%",
        "label": "callback voicemail phishing"
      },
      {
        "value": "~6M",
        "label": "users in the dataset"
      }
    ],
    "recommendations": [
      "Train staff to recognise media-brand emails, callback voicemail lures and recruiter approaches, especially during hiring and tax deadlines.",
      "Include date- and event-tied scenarios and phone hand-off scenarios in phishing simulations.",
      "Keep a simple way to report suspicious emails, since much phishing bypasses filters and is caught only by employees."
    ],
    "why_it_matters": "The data shows a notable share of phishing bypasses email filters and attackers are moving to multi-channel schemes involving phone calls, so employees remain an important detection layer.",
    "source_note": "Summary based on Help Net Security coverage of 11 December 2026 of the Hoxhunt Secure Behaviors Report 2026; the original report could not be found on Hoxhunt's site. Figures reflect employee-reported emails rather than all phishing, and sector estimates come from modelling."
  }
});
