RDB.add({
  "id": "2026-11-unit42-europe-refrigeration-attacks",
  "vendor": "unit42",
  "title": "Turning Up the Heat: Inside the Attacks on Europe's Refrigeration Systems",
  "title_ru": "Атаки на холодильное оборудование в Европе: контроллеры переводили в режим разморозки, в сети найдено более 5000 доступных устройств",
  "url": "https://unit42.paloaltonetworks.com/europes-refrigeration-systems-attacks/",
  "pdf_url": "",
  "published": "2026-11-06",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "ics",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибер-физическая безопасность",
    "АСУ ТП",
    "поверхность атаки",
    "хактивизм",
    "критическая инфраструктура"
  ],
  "sectors": [
    "Ритейл",
    "Здравоохранение"
  ],
  "regions": [
    "Европа",
    "Франция"
  ],
  "tldr": "Неустановленные злоумышленники получили доступ к контроллерам холодильного оборудования и перевели их в режим разморозки: в первой волне 11–12 октября 2026 г. пострадали около 700 супермаркетов во Франции, во второй 1–2 ноября — более 100–115 магазинов как минимум в 10 других европейских странах. По данным Cortex Xpanse, на 5–6 ноября в интернете были доступны более 5000 устройств производителей из рекомендации CERT-FR.",
  "summary": "Обзор Unit 42 опирается на открытые сообщения и собственные данные сканирования. По сообщениям, атакующие поднимали температуру холодильных установок до 50 °C, в ряде случаев это приводило к возгораниям; магазинам пришлось утилизировать испорченные продукты накануне праздничного сезона. Французские власти сообщили, что затронуты и холодильные системы медицинских учреждений, однако свидетельств порчи препаратов крови нет. Вектор первоначального доступа не подтверждён; предполагаются уязвимые версии ПО и заводские учётные данные. Число доступных из интернета устройств во Франции резко сократилось: 1853 в 1–15 октября, 558 в 16–31 октября и 316 в 1–6 ноября — при этом доступность не означает уязвимость. 3 ноября 2026 г. пророссийские хактивистские группы NoName057(16) и Z-Pentest заявили об ответственности, но их заявления не проверены; 5 ноября CISA выпустило предупреждение о возможной эксплуатации через обход аутентификации, внедрение произвольного кода и слабые настройки.",
  "key_findings": [
    "Атака на контроллеры холодильного оборудования имела прямые физические последствия: разморозка, рост температуры до 50 °C, порча продуктов и в отдельных случаях возгорания.",
    "Две волны: около 700 супермаркетов во Франции (11–12 октября) и более 100–115 магазинов как минимум в 10 других европейских странах (1–2 ноября); затронуты и медицинские учреждения.",
    "Более 5000 устройств производителей из рекомендации CERT-FR были доступны из интернета на 5–6 ноября 2026 г.",
    "После первой волны число доступных устройств во Франции сократилось с 1853 до 316 — владельцы начали убирать интерфейсы из интернета.",
    "Вектор доступа не подтверждён; заявления NoName057(16) и Z-Pentest об ответственности не верифицированы."
  ],
  "stats": [
    {
      "value": "~700",
      "label": "супермаркетов во Франции в первой волне (11–12 октября 2026 г.)"
    },
    {
      "value": "5000+",
      "label": "доступных из интернета устройств производителей из рекомендации CERT-FR"
    },
    {
      "value": "1853 → 316",
      "label": "доступных устройств во Франции: 1–15 октября против 1–6 ноября"
    },
    {
      "value": "50 °C",
      "label": "до такой температуры, по сообщениям, разогревали холодильные установки"
    }
  ],
  "actors": [
    "NoName057(16)",
    "Z-Pentest"
  ],
  "malware": [],
  "cves": [],
  "ttps": [
    {
      "id": "T1078.001",
      "name": "Valid Accounts: Default Accounts"
    },
    {
      "id": "T1190",
      "name": "Exploit Public-Facing Application"
    },
    {
      "id": "T0831",
      "name": "Manipulation of Control"
    },
    {
      "id": "T0879",
      "name": "Damage to Property"
    }
  ],
  "recommendations": [
    "Инвентаризировать контроллеры холодильного и другого инженерного оборудования, доступные из интернета, и убрать их интерфейсы управления из публичного доступа.",
    "Сменить заводские учётные данные и обновить прошивки и ПО контроллеров.",
    "Ограничить доступ к контроллерам и контролировать трафик управления для выявления попыток эксплуатации и аномальных изменений настроек."
  ],
  "why_it_matters": "Компрометация простых инженерных контроллеров с заводскими настройками приводит к прямому физическому и финансовому ущербу сетям магазинов и медицинским учреждениям в разгар сезона продаж.",
  "source_note": "Выжимка по первоисточнику — публикации Unit 42 (Palo Alto Networks) от 06.11.2026: обзор открытых сообщений плюс собственные данные Cortex Xpanse. Сведения о температуре, возгораниях и числе магазинов — из открытых источников, на которые ссылается Unit 42.",
  "en": {
    "tldr": "Unidentified attackers gained access to refrigeration controllers and set them to defrost mode: the first wave on 11–12 October 2026 hit about 700 supermarkets in France, and the second on 1–2 November hit over 100–115 stores in at least 10 more European countries. According to Cortex Xpanse, more than 5,000 devices from manufacturers named in the CERT-FR advisory were internet-exposed on 5–6 November.",
    "summary": "Unit 42's overview combines public reporting with its own scanning data. Reportedly the attackers raised refrigeration unit temperatures as high as 50°C, in some cases causing fires; stores had to discard spoiled food ahead of the holiday season. French authorities said refrigeration systems at medical facilities were also affected, though there is no evidence that blood products were spoiled. The initial access vector is unconfirmed; vulnerable software versions and default manufacturer credentials are suspected. The number of internet-exposed devices in France dropped sharply: 1,853 on 1–15 October, 558 on 16–31 October and 316 on 1–6 November — exposure does not necessarily mean vulnerability. On 3 November 2026 the pro-Russian hacktivist groups NoName057(16) and Z-Pentest claimed responsibility, but their claims remain unverified; on 5 November CISA issued an advisory warning of potential exploitation via authentication bypass, arbitrary code injection and weak configurations.",
    "key_findings": [
      "The attack on refrigeration controllers had direct physical consequences: defrosting, temperatures up to 50°C, spoiled food and in some cases fires.",
      "Two waves: about 700 supermarkets in France (11–12 October) and over 100–115 stores in at least 10 other European countries (1–2 November); medical facilities were also affected.",
      "More than 5,000 devices from manufacturers named in the CERT-FR advisory were internet-exposed on 5–6 November 2026.",
      "After the first wave the number of exposed devices in France fell from 1,853 to 316 as owners began removing interfaces from the internet.",
      "The access vector is unconfirmed; claims of responsibility by NoName057(16) and Z-Pentest are unverified."
    ],
    "stats": [
      {
        "value": "~700",
        "label": "supermarkets in France hit in the first wave (11–12 October 2026)"
      },
      {
        "value": "5,000+",
        "label": "internet-exposed devices from manufacturers named in the CERT-FR advisory"
      },
      {
        "value": "1,853 → 316",
        "label": "exposed devices in France: 1–15 October vs 1–6 November"
      },
      {
        "value": "50°C",
        "label": "temperature to which refrigeration units were reportedly raised"
      }
    ],
    "recommendations": [
      "Inventory internet-exposed refrigeration and other building-equipment controllers and remove their management interfaces from public access.",
      "Change default manufacturer credentials and update controller firmware and software.",
      "Restrict access to controllers and monitor control-plane traffic for exploitation attempts and anomalous configuration changes."
    ],
    "why_it_matters": "Compromising simple building-equipment controllers left with default settings causes direct physical and financial damage to retail chains and medical facilities at the peak of the shopping season.",
    "source_note": "Summary based on the primary source — Unit 42 (Palo Alto Networks) post of 6 Nov 2026: an overview of public reporting plus Unit 42's own Cortex Xpanse data. Temperature, fire and store-count details come from public sources cited by Unit 42."
  }
});
