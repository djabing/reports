RDB.add({
  "id": "2026-12-sophos-ir-capacity-strain",
  "vendor": "sophos",
  "title": "Cybersecurity's Pandemic Moment: The Growing Strain on Incident Response Capacity",
  "title_ru": "Sophos: нагрузка на реагирование на инциденты растёт — +30% расследований за квартал и следы ИИ в 85% дел",
  "url": "https://www.sophos.com/en-us/blog/cybersecurity-s-pandemic-moment-the-growing-strain-on-incident-response-capacity",
  "pdf_url": "",
  "published": "2026-12-16",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "landscape",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "реагирование на инциденты",
    "ИИ-атаки",
    "NemesIIS",
    "кадровый дефицит",
    "MDR"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2026-142748"
  ],
  "ttps": [],
  "tldr": "Руководители DFIR и MDR Sophos предупреждают о перегрузке отрасли реагирования на инциденты: за квартал команда DFIR получила 80 новых инцидентов (+30% год к году), часы работы респондеров выросли на 63%, а следы использования ИИ атакующими есть в 85% открытых расследований.",
  "summary": "Еженедельный поток инцидентов в MDR примерно удвоился — с ~9 в середине сентября – середине октября до 17,5 в ноябре – начале декабря; одновременно в работе 77 расследований, новые поступают примерно по 1,5 в день. Волна эксплуатации NemesIIS подняла число ежедневных случаев с менее чем 10 до более чем 600 10 декабря и к 13 декабря затронула более 1600 серверов у 1200+ клиентов; как минимум две группировки довели атаки до шифрования. Авторы связывают рост с тем, что ИИ ускоряет поиск уязвимостей и переход от доступа к воздействию, тогда как опытных респондеров не хватает. Наиболее уязвимы организации без собственной экспертизы и без заранее заключённого договора на реагирование.",
  "key_findings": [
    "Число новых DFIR-инцидентов за квартал выросло на 30% год к году, а часы работы респондеров — на 63%.",
    "Признаки использования ИИ атакующими обнаружены в 85% открытых расследований Sophos DFIR.",
    "Еженедельный поток инцидентов MDR удвоился за два месяца осени 2026 года.",
    "Массовые уязвимости вроде NemesIIS резко создают пики нагрузки, которые отрасль с трудом обслуживает."
  ],
  "stats": [
    {
      "value": "+30%",
      "label": "рост числа новых DFIR-инцидентов за квартал год к году (80 инцидентов)"
    },
    {
      "value": "+63%",
      "label": "рост часов работы респондеров"
    },
    {
      "value": "85%",
      "label": "открытых DFIR-расследований со следами использования ИИ"
    },
    {
      "value": "9 → 17,5",
      "label": "инцидентов MDR в неделю (сентябрь–октябрь → ноябрь–декабрь)"
    }
  ],
  "recommendations": [
    "Заранее закрывать экспозицию: регулярные сканирования, пентесты, отключение лишних интернет-сервисов.",
    "Заключить договор на реагирование на инциденты (retainer) до инцидента и знать условия его активации.",
    "Согласовать действия с киберстраховщиком и юристами и отрабатывать сценарии на учениях."
  ],
  "why_it_matters": "Если ускоренные ИИ атаки опережают возможности респондеров, время ожидания помощи становится фактором ущерба; отчёт даёт редкие количественные данные о нагрузке на рынок реагирования.",
  "source_note": "Блог Sophos (Dan Levesque, Mat Gangwer), 16.12.2026; цифры — по данным Sophos DFIR и MDR. Материал содержит элементы продвижения услуг Sophos.",
  "en": {
    "tldr": "Sophos DFIR and MDR leaders warn that incident response capacity is under strain: in one quarter the DFIR team took 80 new incidents (+30% year on year), responder hours rose 63%, and evidence of attacker AI use appears in 85% of open engagements.",
    "summary": "Weekly MDR incident intake roughly doubled, from about 9 in mid-September to mid-October to 17.5 in November to early December; 77 engagements are active at once, with about 1.5 new ones arriving each day. The NemesIIS exploitation wave pushed daily cases from fewer than 10 to more than 600 on 10 December and by 13 December had touched more than 1,600 servers at over 1,200 customers; at least two groups took attacks through to encryption. The authors attribute the rise to AI speeding up vulnerability discovery and the move from access to impact, while experienced responders are scarce. Organisations without in-house expertise or a pre-arranged response contract are the most exposed.",
    "key_findings": [
      "New DFIR incidents per quarter rose 30% year on year and responder hours 63%.",
      "Evidence of attacker AI use was found in 85% of open Sophos DFIR engagements.",
      "Weekly MDR incident intake doubled over two autumn months of 2026.",
      "Mass-exploited flaws such as NemesIIS create sudden load spikes the industry struggles to absorb."
    ],
    "stats": [
      {
        "value": "+30%",
        "label": "year-on-year growth in new DFIR incidents per quarter (80 incidents)"
      },
      {
        "value": "+63%",
        "label": "growth in responder hours delivered"
      },
      {
        "value": "85%",
        "label": "of open DFIR engagements with evidence of AI use"
      },
      {
        "value": "9 → 17.5",
        "label": "MDR incidents per week (Sep-Oct → Nov-Dec)"
      }
    ],
    "recommendations": [
      "Close exposure in advance: regular scans, penetration tests and removal of unneeded internet-facing services.",
      "Sign an incident response retainer before an incident and know its activation terms.",
      "Coordinate with your cyber insurer and legal counsel and rehearse through tabletop exercises."
    ],
    "why_it_matters": "If AI-accelerated attacks outpace responder capacity, waiting time for help becomes a damage factor; the report offers rare quantitative data on load in the response market.",
    "source_note": "Sophos blog (Dan Levesque, Mat Gangwer), 16 Dec 2026; figures from Sophos DFIR and MDR. The piece includes promotion of Sophos services."
  }
});
