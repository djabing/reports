RDB.add({
  "id": "2026-10-gis-threat-landscape-q3-2026",
  "vendor": "gis",
  "title": "«Газинформсервис»: количество уязвимостей выросло на 79%, а окно для установки патчей сократилось до одного дня",
  "title_ru": "«Газинформсервис» (ARKTIS и GSOC): ландшафт угроз III квартала 2026 года — 36 971 CVE, эксплойты в день публикации и 17,9 млн атак на ханипоты",
  "url": "https://www.comnews.ru/content/247965/2026-10-20/2026-w43/1018/gazinformservis-kolichestvo-uyazvimostey-vyroslo-79-okno-dlya-ustanovki-patchey-sokratilos-do-odnogo-dnya",
  "pdf_url": "",
  "published": "2026-10-20",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "vulnerabilities",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": ["квартальный обзор", "управление уязвимостями", "ханипоты", "инфраструктура ИИ", "периметр", "KEV"],
  "sectors": ["Кросс-отраслевой"],
  "regions": ["Россия", "Глобально"],
  "actors": ["Head Mare"],
  "malware": [],
  "cves": ["CVE-2026-43499", "CVE-2026-55040", "CVE-2026-63520", "CVE-2026-72530"],
  "ttps": ["T1190", "T1068", "T1611", "T1098.004", "T1195"],
  "tldr": "Квартальный отчёт команд ARKTIS и GSOC «Газинформсервиса»: в III квартале 2026 года в NVD опубликовано 36 971 CVE (+79% к II кварталу), у 32% новых CVE с известной датой PoC эксплойт появился в день публикации или раньше, а из 192 критических уязвимостей в каталог KEV попали лишь 17%. На ханипоты ARKTIS пришлось 17,9 млн атак (+540%), Россия поднялась на третье место среди источников.",
  "summary": "Совместный ежеквартальный отчёт аналитической команды ARKTIS и центра мониторинга GSOC «Газинформсервиса» сопоставляет данные NVD, каталога эксплуатируемых уязвимостей KEV, публичных PoC и собственных ханипотов. За III квартал 2026 года в NVD появилось 36 971 CVE — на 79% больше, чем во II квартале; публичные PoC получили 546 уязвимостей, и у 32% новых CVE с известной датой PoC эксплойт вышел в день публикации или раньше — окно для установки патча сократилось до одного дня. Из 192 критических уязвимостей (CVSS ≥ 9,0) в KEV попали только 17%, а из 46 уязвимостей KEV 14 не считаются критичными по CVSS: авторы делают вывод, что CVSS плохо предсказывает реальную эксплуатацию. В выборке из пяти AI/ML-продуктов (LangFlow, n8n, Open WebUI, LiteLLM, Ollama) найдено 204 уязвимости, 56% из них — высокой или критической опасности; уязвимости шлюзов вроде LiteLLM грозят утечкой ключей провайдеров, ошибки оркестраторов вроде n8n — доступом к внутренним сервисам. В топе атак на периметр заказчиков 9 из 16 позиций занимают CVE 2021 года и старше (Apache HTTP Server, Adobe ColdFusion). Среди значимых уязвимостей квартала — GhostLock (CVE-2026-43499) в ядре Linux, существующая с 2011 года и дающая root и выход из контейнера примерно за 5 секунд, цепочка в SharePoint (CVE-2026-55040 + CVE-2026-63520) с подделкой JWT и RCE без учётных данных, и критическая уязвимость TrueConf Server (CVE-2026-72530), эксплуатацию которой связывают с Head Mare; скомпрометированный сервер может рассылать ВПО сотрудникам внешних организаций. На ханипоты ARKTIS зафиксировано 17,9 млн атак (+540% к II кварталу); основной сценарий — автоматизированный: разведка, скрытие следов, подмена SSH-ключей. Россия поднялась с 6-го на 3-е место по числу атак (2 млн, 11%) после Болгарии и США.",
  "key_findings": [
    "В NVD за квартал опубликовано 36 971 CVE — на 79% больше, чем во II квартале 2026 года.",
    "У 32% новых CVE с известной датой PoC эксплойт появился в день публикации или раньше — на установку патча остаётся около суток.",
    "Из 192 критических уязвимостей (CVSS ≥ 9,0) в каталог KEV попали лишь 17%, а 14 из 46 уязвимостей KEV не критичны по CVSS.",
    "В пяти популярных AI/ML-продуктах найдено 204 уязвимости, 56% — высокой или критической опасности.",
    "9 из 16 позиций в топе атак на периметр заказчиков — CVE 2021 года и старше.",
    "Атак на ханипоты ARKTIS стало 17,9 млн (+540%); Россия поднялась с 6-го на 3-е место среди источников (2 млн атак, 11%)."
  ],
  "stats": [
    { "value": "36 971", "label": "CVE опубликовано в NVD в III квартале 2026 года (+79%)" },
    { "value": "32%", "label": "новых CVE получили эксплойт в день публикации или раньше" },
    { "value": "17%", "label": "критических уязвимостей (CVSS ≥ 9,0) попали в KEV" },
    { "value": "17,9 млн", "label": "атак на ханипоты ARKTIS (+540% к II кварталу)" }
  ],
  "recommendations": [
    "Проверить версии продуктов на периметре (Apache, ColdFusion, Grafana, Confluence, SharePoint) и оперативно установить обновления.",
    "Приоритизировать уязвимости комплексно — по CVSS, наличию PoC и присутствию в KEV, а не только по оценке CVSS.",
    "Сегментировать AI/ML-компоненты, ввести контроль исходящих соединений (egress allowlist) и жёстко ограничить права агентов и инструментов."
  ],
  "why_it_matters": "Отчёт количественно показывает, что время на реакцию сократилось до суток, а CVSS перестаёт быть надёжным ориентиром, и отдельно фиксирует риски AI/ML-инфраструктуры и уязвимостей российского ПО (TrueConf) для отечественных компаний.",
  "source_note": "Выжимка по публикации ComNews (20.10.2026) с данными отчёта «Газинформсервиса»; сайт gaz-is.ru недоступен из среды запуска, полный текст отчёта не изучался. Методика сбора и подсчёта в публикации раскрыта лишь частично; анализ AI/ML основан на выборке из пяти продуктов.",
  "en": {
    "title": "Gazinformservice: vulnerabilities up 79%, patching window shrinks to one day",
    "tldr": "A quarterly report from Gazinformservice's ARKTIS and GSOC teams: 36,971 CVEs were published in NVD in Q3 2026 (+79% on Q2), for 32% of new CVEs with a known PoC date an exploit appeared on or before publication day, and only 17% of 192 critical vulnerabilities made it into the KEV catalogue. ARKTIS honeypots recorded 17.9 million attacks (+540%), and Russia rose to third place among sources.",
    "summary": "The joint quarterly report of Gazinformservice's ARKTIS analytics team and GSOC monitoring centre compares data from NVD, the KEV catalogue of exploited vulnerabilities, public PoCs and the company's own honeypots. In Q3 2026, 36,971 CVEs appeared in NVD, 79% more than in Q2; 546 vulnerabilities received public PoCs, and for 32% of new CVEs with a known PoC date the exploit came out on or before publication day, shrinking the patching window to one day. Only 17% of 192 critical vulnerabilities (CVSS 9.0 or higher) entered KEV, while 14 of 46 KEV vulnerabilities are not critical by CVSS; the authors conclude that CVSS poorly predicts real exploitation. A sample of five AI/ML products (LangFlow, n8n, Open WebUI, LiteLLM, Ollama) had 204 vulnerabilities, 56% of them high or critical; flaws in gateways such as LiteLLM risk leaking provider keys, while errors in orchestrators such as n8n can open access to internal services. In the top attacks on customer perimeters, 9 of 16 entries are CVEs from 2021 or older (Apache HTTP Server, Adobe ColdFusion). Notable vulnerabilities of the quarter include GhostLock (CVE-2026-43499) in the Linux kernel, present since 2011 and giving root and container escape in about 5 seconds; a SharePoint chain (CVE-2026-55040 + CVE-2026-63520) with JWT forgery and RCE without credentials; and a critical TrueConf Server flaw (CVE-2026-72530) whose exploitation is linked to Head Mare, where a compromised server can distribute malware to employees of external organisations. ARKTIS honeypots recorded 17.9 million attacks (+540% on Q2); the main scenario is automated: reconnaissance, covering tracks and replacing SSH keys. Russia rose from 6th to 3rd place by number of attacks (2 million, 11%) after Bulgaria and the US.",
    "key_findings": [
      "36,971 CVEs were published in NVD during the quarter, 79% more than in Q2 2026.",
      "For 32% of new CVEs with a known PoC date the exploit appeared on or before publication day, leaving about a day to patch.",
      "Only 17% of 192 critical vulnerabilities (CVSS 9.0 or higher) entered KEV, while 14 of 46 KEV vulnerabilities are not critical by CVSS.",
      "Five popular AI/ML products had 204 vulnerabilities, 56% of them high or critical.",
      "9 of 16 entries in the top attacks on customer perimeters are CVEs from 2021 or older.",
      "Attacks on ARKTIS honeypots reached 17.9 million (+540%); Russia rose from 6th to 3rd among sources (2 million attacks, 11%)."
    ],
    "stats": [
      { "value": "36,971", "label": "CVEs published in NVD in Q3 2026 (+79%)" },
      { "value": "32%", "label": "of new CVEs had an exploit on or before publication day" },
      { "value": "17%", "label": "of critical vulnerabilities (CVSS 9.0+) entered KEV" },
      { "value": "17.9M", "label": "attacks on ARKTIS honeypots (+540% on Q2)" }
    ],
    "recommendations": [
      "Check product versions on the perimeter (Apache, ColdFusion, Grafana, Confluence, SharePoint) and install updates promptly.",
      "Prioritise vulnerabilities on a combined basis - CVSS, PoC availability and KEV listing - not on CVSS alone.",
      "Segment AI/ML components, introduce outbound connection control (egress allowlist) and tightly restrict the permissions of agents and tools."
    ],
    "why_it_matters": "The report quantifies how response time has shrunk to a day and CVSS is no longer a reliable guide, and separately highlights the risks of AI/ML infrastructure and of vulnerabilities in Russian software (TrueConf) for domestic companies.",
    "source_note": "Summary based on ComNews coverage (20 October 2026) of Gazinformservice's report; gaz-is.ru was not reachable from the run environment and the full report was not reviewed. The collection and counting methodology is only partly disclosed; the AI/ML analysis is based on a sample of five products."
  }
});
