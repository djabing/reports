RDB.add({
  "id": "2026-12-cyolo-ot-patching-paradox",
  "vendor": "cyolo",
  "title": "The OT Patching Paradox: More Risk to Manage, Less Time to Respond",
  "title_ru": "Cyolo: уязвимости OT и сроки подтверждения эксплуатации в CISA KEV",
  "url": "https://www.prnewswire.com/news-releases/exploited-in-days-dangerous-for-years-new-cyolo-research-shows-why-ot-security-cannot-rely-on-patching-alone-302967557.html",
  "pdf_url": "",
  "published": "2026-12-15",
  "date_precision": "day",
  "added": "2026-12-16",
  "type": "ics",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "АСУ ТП",
    "управление уязвимостями",
    "KEV",
    "аутентификация"
  ],
  "sectors": [
    "Промышленность",
    "Критическая инфраструктура"
  ],
  "regions": [
    "Глобально",
    "США"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Cyolo проанализировала 718 добавлений в каталог CISA KEV и 1287 OT-бюллетеней CISA за 2024–2026 годы: отсутствие аутентификации стало самой частой слабостью OT (16,8% бюллетеней в 2026 году против 6,4% в 2024-м), а 60% уязвимостей, раскрытых и добавленных в KEV в 2026 году, попали туда в течение недели.",
  "summary": "Исследование сравнивает периоды с 1 января по 27 ноября 2024, 2025 и 2026 годов. Число добавлений в KEV по всем отраслям выросло на 91% — со 170 до 324, число уникальных уязвимостей в OT-бюллетенях CISA — на 31%. Почти четверть уязвимостей 2026 года попала в KEV в день раскрытия. При этом примерно каждая пятая уязвимость из KEV была публично известна не меньше года (самая старая — 2007 года). В 59% OT-бюллетеней 2026 года есть хотя бы одна уязвимость, эксплуатируемая по сети или смежной сети без привилегий и действий пользователя; отсутствие аутентификации упомянуто в 78 бюллетенях от 63 производителей. Вывод авторов: промышленные системы работают десятилетиями, и полагаться только на патчи нельзя — нужно контролировать, кто и что может достучаться до уязвимых систем.",
  "key_findings": [
    "Доля OT-бюллетеней CISA с отсутствием аутентификации выросла с 6,4% до 16,8% за два года.",
    "60% уязвимостей, раскрытых и добавленных в KEV в 2026 году, попали в каталог в течение недели; почти четверть — в день раскрытия.",
    "Около 20% уязвимостей из KEV были известны не меньше года — старые уязвимости остаются опасными.",
    "В 59% OT-бюллетеней 2026 года есть уязвимость, эксплуатируемая по сети или смежной сети без привилегий и участия пользователя."
  ],
  "stats": [
    {
      "value": "+91%",
      "label": "рост добавлений в CISA KEV: со 170 (2024) до 324 (2026)"
    },
    {
      "value": "16,8%",
      "label": "OT-бюллетеней 2026 года указывают на отсутствие аутентификации"
    },
    {
      "value": "60%",
      "label": "раскрытых и включённых в KEV в 2026 году уязвимостей всех отраслей внесены за неделю"
    },
    {
      "value": "59%",
      "label": "OT-бюллетеней с сетевой/смежной сетевой уязвимостью без привилегий и действий пользователя"
    }
  ],
  "recommendations": [
    "Строить защиту OT на контроле доступа к уязвимым системам, а не только на установке патчей.",
    "Добавлять сильную аутентификацию и управление доступом, независимые от встроенной защиты устройства.",
    "Приоритизировать уязвимости из KEV и учитывать, что эксплуатация может начаться в день раскрытия."
  ],
  "why_it_matters": "Данные показывают сочетание новых и давно известных эксплуатируемых уязвимостей с недостатками аутентификации в OT. Срок внесения в KEV не определяет время начала эксплуатации; при невозможности быстрого патча нужны проверенные компенсирующие меры.",
  "source_note": "Выжимка по пресс-релизу Cyolo на PR Newswire от 15.12.2026; страница отчёта cyolo.io из среды недоступна, восемь рекомендаций отчёта в релизе не перечислены. KEV отражает дату внесения, а не начало эксплуатации; исследование вендора решений удалённого доступа к OT.",
  "en": {
    "tldr": "Cyolo analysed 718 CISA KEV additions and 1,287 CISA OT advisories for 2024-2026: missing authentication became the most cited OT weakness (16.8% of advisories in 2026 vs 6.4% in 2024), and 60% of vulnerabilities disclosed and added to KEV in 2026 were listed within a week.",
    "summary": "The study compares 1 January to 27 November of 2024, 2025 and 2026. KEV additions across all sectors rose 91%, from 170 to 324, and unique vulnerabilities in CISA OT advisories rose 31%. Nearly a quarter of 2026 vulnerabilities were added to KEV on the day of disclosure. Yet about one in five KEV vulnerabilities had been public for at least a year (the oldest dates to 2007). 59% of 2026 OT advisories include at least one vulnerability exploitable over a network or adjacent network without privileges or user interaction; missing authentication appears in 78 advisories from 63 vendors. The authors conclude that industrial systems run for decades and cannot rely on patching alone: organisations must control who and what can reach vulnerable systems.",
    "key_findings": [
      "The share of CISA OT advisories citing missing authentication rose from 6.4% to 16.8% in two years.",
      "60% of vulnerabilities disclosed and added to KEV in 2026 were listed within a week; nearly a quarter on disclosure day.",
      "About 20% of KEV vulnerabilities had been known for at least a year, so old flaws remain dangerous.",
      "59% of 2026 OT advisories include a network- or adjacent-network-exploitable vulnerability requiring no privileges or user interaction."
    ],
    "stats": [
      {
        "value": "+91%",
        "label": "growth in CISA KEV additions: from 170 (2024) to 324 (2026)"
      },
      {
        "value": "16.8%",
        "label": "of 2026 OT advisories cite missing authentication"
      },
      {
        "value": "60%",
        "label": "of vulnerabilities disclosed and listed in KEV in 2026, across all sectors, were listed within a week"
      },
      {
        "value": "59%",
        "label": "of OT advisories include a network/adjacent-network flaw needing no privileges or user action"
      }
    ],
    "recommendations": [
      "Base OT defence on controlling access to vulnerable systems, not just on patching.",
      "Add strong authentication and access control independent of the device's built-in security.",
      "Prioritise KEV vulnerabilities and assume exploitation can start on disclosure day."
    ],
    "why_it_matters": "The data combines newly disclosed and long-known exploited vulnerabilities with OT authentication gaps. Time to KEV listing does not establish when exploitation began; validated compensating controls matter when rapid patching is not feasible.",
    "source_note": "Summary based on Cyolo's PR Newswire release of 15 Dec 2026; the cyolo.io report page was unreachable from the environment and the report's eight recommendations are not listed in the release. KEV reflects listing date, not exploitation start; the research comes from an OT remote access vendor."
  }
});
