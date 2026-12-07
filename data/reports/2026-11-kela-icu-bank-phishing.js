RDB.add({
  "id": "2026-11-kela-icu-bank-phishing",
  "vendor": "kela",
  "title": "818 Fake US Banking Sites: Pre-Holiday Phishing Campaign Exposed",
  "title_ru": "KELA: кампания «I See You» — 818 фишинговых сайтов более 170 банков США и оператор, выданный собственными инфостилерами",
  "url": "https://www.kelacyber.com/blog/818-fake-us-banking-sites-pre-holiday-phishing-campaign-exposed/",
  "pdf_url": "https://www.kelacyber.com/resources/research/icu-bank-phishing-report/",
  "published": "2026-11-25",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "phishing",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "фишинг-кит",
    "фишинг как услуга",
    "банки",
    "инфостилеры",
    "кража учётных данных"
  ],
  "sectors": [
    "Финансы"
  ],
  "regions": [
    "США"
  ],
  "actors": [],
  "malware": [
    "Evilginx"
  ],
  "cves": [],
  "ttps": [
    "T1566.002",
    "T1583.001",
    "T1056.003",
    "T1557",
    "T1090.002"
  ],
  "tldr": "KELA раскрыла фишинговую кампанию «I See You» (ICU): 818 доменов, в основном в зоне .icu, имитируют сайты более 170 банков и кредитных союзов США. Через утечку DNS до подключения Cloudflare найден 21 исходный сервер, а одного оператора удалось идентифицировать по данным инфостилеров с его собственных компьютеров.",
  "summary": "Все сайты построены на одном коммерческом фишинг-ките, который продаётся по лицензии: при её истечении показывается страница «Page Expired». Жертвы приходят по SMS или email с ложным предупреждением о подозрительном переводе и вводят пароль дважды; учётные данные уходят в админ-панели и Telegram-ботов. На 25 ноября 2026 года 67 доменов показывали живую страницу входа, 171 — уведомление об истечении лицензии, 424 находились на недоступной инфраструктуре, 156 были мертвы. Большинство целей — региональные и муниципальные банки и кредитные союзы. Исторические DNS и NetFlow позволили найти 21 исходный сервер; один из них связан с оператором, активным минимум с 2020 года. Его машины заражались инфостилерами (2021, 2023, январь 2026), в том числе через взломанную спам-программу; логи показали полный цикл работы, использование Evilginx и локальной ИИ-модели для текстов приманок. Личность передана правоохранителям.",
  "key_findings": [
    "818 фишинговых доменов против клиентов более 170 банков и кредитных союзов США; новые домены регистрировались до середины ноября.",
    "Единый фишинг-кит распространяется по модели лицензий: разработчик продаёт его операторам кампаний.",
    "Cloudflare скрывает серверы, но в первые часы после регистрации домены указывали прямо на исходные серверы — так найден 21 сервер.",
    "Оператора выдали инфостилеры на его же компьютерах: логи показали Evilginx, массовые рассылки и локальную ИИ-модель для генерации приманок.",
    "Связанная кампания «Suspended» в начале ноября использовала 248 живых доменов против 189 финансовых организаций США."
  ],
  "stats": [
    {
      "value": "818",
      "label": "фишинговых доменов кампании ICU"
    },
    {
      "value": "170+",
      "label": "банков и кредитных союзов США под имитацией"
    },
    {
      "value": "21",
      "label": "скрытый исходный сервер раскрыт"
    },
    {
      "value": "67",
      "label": "доменов с живой страницей входа на 25.11.2026"
    }
  ],
  "recommendations": [
    "Банкам — мониторить домены-двойники в дешёвых зонах вроде .icu, включая припаркованные, и направлять жалобы одновременно регистратору и Cloudflare.",
    "Командам ИБ — заблокировать исходные серверы и IoC из публичной версии отчёта и отслеживать админ-панели на свежих доменах .icu.",
    "Перед праздниками напоминать клиентам, что банк не просит подтверждать переводы по ссылке, и входить в банк только через приложение или вручную набранный адрес."
  ],
  "why_it_matters": "Лицензируемые фишинг-киты позволяют небольшой группе масштабировать атаки на сотни мелких банков, у которых мало ресурсов на борьбу с доменами-двойниками; при этом инфостилеры становятся инструментом деанонимизации самих преступников.",
  "source_note": "Блог KELA Cyber Intelligence Center (обновлён 25.11.2026) и публичная редактированная версия отчёта; пересказ Help Net Security от 01.12.2026. Число жертв и ущерб не установлены; контроль над остальными 20 серверами оператором не подтверждён.",
  "en": {
    "tldr": "KELA exposed the 'I See You' (ICU) phishing campaign: 818 domains, mostly on .icu, impersonating more than 170 US banks and credit unions. DNS leaks before Cloudflare was enabled revealed 21 origin servers, and one operator was identified from infostealer data on his own computers.",
    "summary": "All sites use one commercial phishing kit sold under licence; when a licence lapses, a 'Page Expired' notice appears. Victims arrive via SMS or email with a fake unusual-wire alert and enter their password twice; credentials go to admin panels and Telegram bots. As of 25 November 2026, 67 domains served a live login page, 171 showed the licence-expiry notice, 424 sat on unreachable infrastructure and 156 were dead. Most targets are regional and community banks and credit unions. Historical DNS and NetFlow data revealed 21 origin servers; one is tied to an operator active since at least 2020. His machines were infected by infostealers (2021, 2023, January 2026), partly via cracked spam software; the logs exposed his full workflow, use of Evilginx and a local AI model for writing lures. His identity was shared with law enforcement.",
    "key_findings": [
      "818 phishing domains target customers of more than 170 US banks and credit unions; new domains were registered until mid-November.",
      "A single phishing kit is distributed under a licensing model: the developer sells it to campaign operators.",
      "Cloudflare hides the servers, but in the first hours after registration domains pointed directly at origin servers, exposing 21 of them.",
      "The operator was exposed by infostealers on his own machines: logs revealed Evilginx, bulk mailing tools and a local AI model for generating lures.",
      "A related 'Suspended' campaign in early November used 248 live domains against 189 US financial institutions."
    ],
    "stats": [
      {
        "value": "818",
        "label": "phishing domains in the ICU campaign"
      },
      {
        "value": "170+",
        "label": "US banks and credit unions impersonated"
      },
      {
        "value": "21",
        "label": "hidden origin servers uncovered"
      },
      {
        "value": "67",
        "label": "domains serving a live login page on 25 Nov 2026"
      }
    ],
    "recommendations": [
      "Banks should monitor look-alike domains on cheap TLDs such as .icu, including parked ones, and file takedowns with both the registrar and Cloudflare.",
      "Security teams should block the origin servers and IoCs from the public report and watch for admin panels on newly registered .icu domains.",
      "Before the holidays, remind customers that the bank never asks to confirm transfers via a link, and that they should use the app or a typed address."
    ],
    "why_it_matters": "Licensed phishing kits let a small group scale attacks across hundreds of smaller banks with few resources to fight look-alike domains, while infostealers are becoming a tool for unmasking the criminals themselves.",
    "source_note": "KELA Cyber Intelligence Center blog (updated 25 November 2026) and the public redacted report; Help Net Security coverage of 1 December 2026. Victim numbers and losses are unknown; the operator's control of the other 20 servers is unverified."
  }
});
