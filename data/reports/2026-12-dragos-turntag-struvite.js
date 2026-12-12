RDB.add({
  "id": "2026-12-dragos-turntag-struvite",
  "vendor": "dragos",
  "title": "TURNTAG ICS Malware: What Dragos Recommends Asset Owners Look For and Do",
  "title_ru": "TURNTAG — десятое известное ВПО для АСУ ТП: группа STRUVITE изменила уставки и аварийные сигналы примерно на 300 контроллерах Rockwell",
  "url": "https://www.dragos.com/blog/turntag-ics-malware-struvite",
  "pdf_url": "",
  "published": "2026-12-09",
  "date_precision": "day",
  "added": "2026-12-12",
  "type": "ics",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "АСУ ТП",
    "ПЛК",
    "ВПО для АСУ ТП",
    "водоснабжение",
    "доступные из интернета устройства",
    "критическая инфраструктура"
  ],
  "sectors": [
    "Водоснабжение",
    "Нефтегаз",
    "Энергетика",
    "Промышленность"
  ],
  "regions": [
    "США",
    "Глобально"
  ],
  "actors": [
    "STRUVITE"
  ],
  "malware": [
    "TURNTAG"
  ],
  "cves": [],
  "ttps": [
    "T0883",
    "T0836",
    "T0878",
    "T0892",
    "T0846"
  ],
  "tldr": "Dragos раскрыла TURNTAG — десятое известное семейство ВПО для АСУ ТП, которое без эксплойтов и учётных данных переписывает значения тегов в доступных из интернета контроллерах Rockwell Automation. Группа STRUVITE в июле 2026 года применила его примерно к 300 контроллерам CompactLogix; изменённые значения обнаружены примерно на 97% из них.",
  "summary": "Dragos отслеживает активность, позже объединённую под именем STRUVITE, с марта 2026 года. Первая волна 26–27 июля была направлена на доступные из интернета контроллеры MicroLogix 1100 и 1400 водоканалов США: злоумышленники меняли пароли и IP-адреса, и операторы теряли видимость и управление — по данным Dragos, были заблокированы почти 2000 контроллеров более чем в ста коммунальных предприятиях, затронутые системы выявлены как минимум в 12 штатах, CISA и ФБР выпустили предупреждения. Во второй волне 28–31 июля TURNTAG применили против примерно 300 контроллеров CompactLogix. ВПО низкой сложности использует штатные функции промышленного протокола и пишет напрямую в теги контроллера: удлиняет таймеры аварий и неисправностей, выставляет биты обхода, задаёт значения вне допустимых пределов, отключает или перенаправляет уведомления. Сам инструмент и журналы, показывающие автоматизированную масштабную кампанию, Dragos выявила в ноябре. Последствия затронули водоснабжение, нефтегаз, электроэнергетику и производство более чем в двух десятках стран, преимущественно в США: переход на ручное управление, предписания кипятить воду, остановки установок. Цели выбираются по доступности из интернета и географии. Публично часть активности связывали с хактивистской персоной CyberAv3ngers (пересекается с группой BAUXITE по классификации Dragos), но Dragos эту связь не подтверждает и ведёт STRUVITE отдельно. Полный технический анализ доступен только клиентам Dragos.",
  "key_findings": [
    "TURNTAG — десятое известное ВПО для АСУ ТП; ему не нужны эксплойты и учётные данные — достаточно сетевой доступности контроллера.",
    "Вторая волна (28–31 июля 2026) затронула около 300 контроллеров CompactLogix, изменённые значения найдены примерно на 97% из них.",
    "Первая волна (26–27 июля) лишила операторов доступа к почти 2000 контроллеров MicroLogix более чем в ста водоканалах США.",
    "Изменения нацелены на безопасность процесса: таймеры аварий, биты обхода, пределы значений и уведомления.",
    "Dragos не подтверждает связь с CyberAv3ngers и отслеживает STRUVITE как отдельную группу."
  ],
  "stats": [
    {
      "value": "~300",
      "label": "контроллеров CompactLogix во второй волне"
    },
    {
      "value": "~97%",
      "label": "атакованных контроллеров с изменёнными значениями"
    },
    {
      "value": "~2000",
      "label": "контроллеров MicroLogix, к которым операторы потеряли доступ"
    },
    {
      "value": "10-е",
      "label": "известное семейство ВПО для АСУ ТП"
    }
  ],
  "recommendations": [
    "Инвентаризировать контроллеры и выяснить, какие из них доступны из интернета (в том числе через сотовые шлюзы на удалённых объектах), и закрыть такой доступ.",
    "Хранить эталонные значения уставок и тегов, чтобы быстро проверять, менялись ли они.",
    "Отслеживать сессии EtherNet/IP и CIP между контроллерами и внешними адресами.",
    "Отработать процедуры реагирования на инциденты в АСУ ТП и перехода на ручное управление."
  ],
  "why_it_matters": "Атака не требует никакой изощрённости, но бьёт по аварийной защите физических процессов; тысячи доступных из интернета ПЛК на небольших объектах делают такие кампании массовыми.",
  "source_note": "Блог Dragos от 09.12.2026 (автор — Danielle Gauthier); выжимка по полному тексту публичной статьи. Технический отчёт о TURNTAG доступен только клиентам Dragos WorldView/xOT, поэтому детали работы ВПО ограничены публичным описанием.",
  "en": {
    "tldr": "Dragos disclosed TURNTAG, the tenth known ICS malware family, which overwrites tag values in internet-exposed Rockwell Automation controllers without exploits or credentials. In July 2026 the STRUVITE group used it against about 300 CompactLogix controllers; altered values were found on about 97% of them.",
    "summary": "Dragos has tracked activity later unified as STRUVITE since March 2026. The first wave on 26-27 July targeted internet-exposed MicroLogix 1100 and 1400 controllers at US water utilities: the attackers changed passwords and IP addresses, and operators lost visibility and control. Dragos says nearly 2,000 controllers at more than a hundred utilities were locked out, affected systems were identified in at least 12 states, and CISA and the FBI issued alerts. In the second wave on 28-31 July, TURNTAG was used against about 300 CompactLogix controllers. The low-sophistication malware abuses native industrial protocol functions and writes directly to controller tags: it extends alarm and fault timers, forces bypass bits, sets out-of-range limits, and disables or redirects alarm notifications. Dragos identified the tool and logs showing an automated large-scale campaign in November. Impacts spanned water, oil and gas, electric power and manufacturing in more than two dozen countries, mostly the United States, including manual operation, boil water advisories and plant shutdowns. Targets are selected by internet exposure and location. Public reporting linked some of the activity to the CyberAv3ngers hacktivist persona (overlapping with Dragos's BAUXITE), but Dragos has not corroborated this and tracks STRUVITE separately. The full technical analysis is available only to Dragos customers.",
    "key_findings": [
      "TURNTAG is the tenth known ICS malware; it needs no exploits or credentials, only network reachability of the controller.",
      "The second wave (28-31 July 2026) hit about 300 CompactLogix controllers, with altered values found on about 97% of them.",
      "The first wave (26-27 July) locked operators out of nearly 2,000 MicroLogix controllers at more than a hundred US water utilities.",
      "The changes target process safety: alarm timers, bypass bits, value limits and notifications.",
      "Dragos has not corroborated a link to CyberAv3ngers and tracks STRUVITE as a separate group."
    ],
    "stats": [
      {
        "value": "~300",
        "label": "CompactLogix controllers in the second wave"
      },
      {
        "value": "~97%",
        "label": "targeted controllers with altered values"
      },
      {
        "value": "~2,000",
        "label": "MicroLogix controllers operators were locked out of"
      },
      {
        "value": "10th",
        "label": "known ICS malware family"
      }
    ],
    "recommendations": [
      "Inventory controllers, find which are reachable from the internet (including via cellular gateways at remote sites) and remove that exposure.",
      "Keep known-good records of setpoints and tag values to quickly verify whether they changed.",
      "Monitor EtherNet/IP and CIP sessions between controllers and external addresses.",
      "Exercise ICS incident response and manual operation procedures."
    ],
    "why_it_matters": "The attack requires no sophistication yet strikes at the safety layer of physical processes; thousands of internet-exposed PLCs at small sites make such campaigns scalable.",
    "source_note": "Dragos blog of 9 December 2026 (author Danielle Gauthier); summary based on the full public article. The TURNTAG technical report is available only to Dragos customers, so malware details are limited to the public description."
  }
});
