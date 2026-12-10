RDB.add({
  "id": "2026-12-iru-quarterly-threat-report",
  "vendor": "iru",
  "title": "Iru Quarterly Threat Report: ARTEX and AI frameworks",
  "title_ru": "Квартальный отчёт Iru об угрозах (август–октябрь 2026): ARTEX и ИИ-фреймворки, 45 тыс. CVE за квартал и угрозы для macOS",
  "url": "https://www.iru.com/blog/quarterly-threat-report-december-2026",
  "pdf_url": "",
  "published": "2026-12-07",
  "date_precision": "day",
  "added": "2026-12-10",
  "type": "landscape",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "квартальный обзор",
    "macOS",
    "агентные фреймворки атак",
    "управление уязвимостями",
    "цепочка поставок ПО",
    "ClickFix",
    "OAuth"
  ],
  "sectors": [
    "Все отрасли",
    "ИТ и разработка ПО",
    "Криптовалюта"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [
    "Storm-0940"
  ],
  "malware": [
    "ARTEX",
    "Rustbot",
    "XMRig"
  ],
  "cves": [
    "CVE-2026-65400",
    "CVE-2026-43760",
    "CVE-2026-43777",
    "CVE-2026-109618",
    "CVE-2026-109619"
  ],
  "ttps": [
    "T1110.003",
    "T1195.002",
    "T1098.001",
    "T1098.003",
    "T1552.001",
    "T1204.004",
    "T1190",
    "T1496"
  ],
  "tldr": "Первый квартальный отчёт Iru (бывший Kandji, специализация — macOS) за август–октябрь 2026 года: ИИ ускорил атаки, но не изменил техники; за три месяца опубликовано 45 274 CVE, и лишь 110 (0,24%) попали в каталог KEV CISA. Главные темы — злоупотребление ARTEX и OAuth после компрометации ConnectWise Cloud Backup, ClickFix на macOS, фейковые собеседования КНДР и уязвимости screensharingd.",
  "summary": "Отчёт сочетает собственную телеметрию и исследования Iru по macOS с обзором чужих публикаций (Microsoft, CrowdStrike, Jamf, SANS ISC, NCSC-NL), которые помечены как сторонние. Угрозы: Iru отслеживает пять вариантов ClickFix на macOS (вставка в Terminal, Script Editor, AppleScript-стилеры, бесфайловый стилер с RAT «Meow», кампания Macfinger); фейковые собеседования, приписываемые КНДР, привели к краже у Binance (около 6,34 млрд долларов затронутых активов, около 2,85 млрд заморожено); в цепочке поставок — захват аккаунта мейнтейнера трёх Rust-крейтов с подгрузкой macOS-импланта Rustbot (анализ Iru). Спотлайт угроз — ARTEX: по данным Microsoft, Storm-0940 использовала фреймворк против сотен организаций, путь до привилегированного облачного доступа занимал менее трёх часов, а с украденными учётными данными приложения ConnectWise агенты пытались войти в более чем 2250 арендаторов Microsoft 365. Уязвимости: 45 274 CVE за август–октябрь (12 719, 15 074 и 17 481 по месяцам), из 552 CVE, которые обогащала Iru, 493 ждали анализа NVD или были отложены. Спотлайт — цепочка уязвимостей macOS Screen Sharing: CVE-2026-65400 (CVSS 9,8) даёт pre-auth компрометацию, NCSC-NL сообщал о взломе Mac с открытым портом 5900 и установке майнеров Monero.",
  "key_findings": [
    "ИИ-фреймворки используют те же техники, что и люди, но быстрее и в новых комбинациях; ARTEX позволял Storm-0940 получать привилегированный облачный доступ менее чем за три часа (по данным Microsoft).",
    "Поток CVE растёт быстрее, чем их эксплуатация: из 45 274 CVE за квартал в KEV попали 110 (0,24%), а данные NVD не успевают за раскрытием.",
    "Из 552 CVE, обогащённых Iru, 493 (89%) ожидали анализа NVD или были переведены в статус Deferred.",
    "ClickFix на macOS продолжает мутировать — Iru отслеживает пять вариантов; фейковые собеседования КНДР переходят в рабочие процессы разработчиков.",
    "Уязвимость macOS Screen Sharing CVE-2026-65400 перешла от патча к активной эксплуатации примерно за неделю; публичные эксплойты появились через диффинг патча за часы-дни."
  ],
  "stats": [
    {
      "value": "45 274",
      "label": "CVE опубликовано за август–октябрь 2026 (NVD)"
    },
    {
      "value": "0,24%",
      "label": "из них (110) добавлено в каталог KEV CISA"
    },
    {
      "value": "2250+",
      "label": "арендаторов Microsoft 365, куда ARTEX-агенты пытались войти с украденными данными ConnectWise"
    },
    {
      "value": "493 из 552",
      "label": "CVE, обогащённых Iru, ждали анализа NVD или были отложены"
    }
  ],
  "recommendations": [
    "Пересмотреть приоритизацию уязвимостей: не полагаться только на открытые базы, учитывать периметр, человеческий фактор и пост-эксплуатацию.",
    "Усилить журналирование и контроль идентификации и периметра, включая журналы ОС; искать входы сервисных принципалов и активность Graph с нетипичных источников.",
    "На Mac отключить Screen Sharing и Remote Management через MDM там, где они не нужны, и никогда не открывать TCP 5900 в интернет.",
    "Считать менеджеры пакетов и установщики вектором первичного доступа, а не доверенным каналом."
  ],
  "why_it_matters": "Отчёт полезен парками macOS и командами разработки: он показывает, что ускорение атак за счёт ИИ сочетается с кризисом данных об уязвимостях, и защитникам приходится приоритизировать без опоры на своевременное обогащение NVD.",
  "source_note": "Проверен блог Iru от 07.12.2026. Часть отчёта (ARTEX, ConnectWise, Binance, Screen Sharing) основана на публикациях Microsoft, CrowdStrike, NCSC-NL, Binance и других, что Iru прямо помечает; по ARTEX у Iru нет собственной телеметрии. Собственные данные — анализ Rustbot, исследования macOS и обогащение CVE. Iru — новое имя компании Kandji. Техники MITRE ATT&CK частично размечены в отчёте, остальные сопоставлены редакцией портала.",
  "en": {
    "tldr": "Iru's (formerly Kandji, a macOS specialist) first quarterly threat report covers August-October 2026: AI has sped up attacks but not changed techniques; 45,274 CVEs were published in three months and only 110 (0.24%) entered CISA KEV. Key themes are ARTEX and OAuth abuse after the ConnectWise Cloud Backup compromise, ClickFix on macOS, DPRK fake interviews and screensharingd vulnerabilities.",
    "summary": "The report combines Iru's own macOS telemetry and research with a review of third-party publications (Microsoft, CrowdStrike, Jamf, SANS ISC, NCSC-NL), which are labelled as such. Threats: Iru tracks five ClickFix variants on macOS (Terminal paste, Script Editor, AppleScript stealers, a fileless stealer with the 'Meow' RAT, and the Macfinger campaign); DPRK-attributed fake interviews led to the Binance theft (about USD 6.34 billion in assets impacted, about USD 2.85 billion frozen); in the supply chain, a hijacked maintainer account for three Rust crates delivered the Rustbot macOS implant (Iru analysis). The threat spotlight is ARTEX: according to Microsoft, Storm-0940 used the framework against hundreds of organisations, reaching privileged cloud access in under three hours, and with stolen ConnectWise application credentials agents attempted sign-ins to more than 2,250 Microsoft 365 tenants. Vulnerabilities: 45,274 CVEs in August-October (12,719, 15,074 and 17,481 by month); of 552 CVEs Iru enriched, 493 were awaiting NVD analysis or deferred. The vulnerability spotlight is the macOS Screen Sharing chain: CVE-2026-65400 (CVSS 9.8) enables pre-auth compromise, and NCSC-NL reported Macs with port 5900 exposed being rooted and running Monero miners.",
    "key_findings": [
      "AI frameworks use the same techniques as humans but faster and in new combinations; ARTEX let Storm-0940 reach privileged cloud access in under three hours (per Microsoft).",
      "CVE volume is growing faster than exploitation: of 45,274 CVEs in the quarter, 110 (0.24%) entered KEV, and NVD data cannot keep up with disclosure.",
      "Of 552 CVEs enriched by Iru, 493 (89%) were awaiting NVD analysis or had been deferred.",
      "ClickFix on macOS keeps mutating, with five variants tracked; DPRK fake interviews are moving into developer workflows.",
      "macOS Screen Sharing CVE-2026-65400 went from patch to active exploitation in about a week; public exploits came from patch diffing within hours to days."
    ],
    "stats": [
      {
        "value": "45,274",
        "label": "CVEs published in August-October 2026 (NVD)"
      },
      {
        "value": "0.24%",
        "label": "of them (110) added to CISA KEV"
      },
      {
        "value": "2,250+",
        "label": "Microsoft 365 tenants targeted by ARTEX agents with stolen ConnectWise credentials"
      },
      {
        "value": "493 of 552",
        "label": "CVEs enriched by Iru were awaiting NVD analysis or deferred"
      }
    ],
    "recommendations": [
      "Rethink vulnerability prioritisation: do not rely only on open databases; weigh perimeter, human risk and post-exploitation vectors.",
      "Improve logging and controls for identity and perimeter systems, including OS-level logs; hunt for service-principal sign-ins and Graph activity from unusual sources.",
      "On Macs, disable Screen Sharing and Remote Management via MDM where not needed and never expose TCP 5900 to the internet.",
      "Treat package managers and installers as an initial-access path, not a trusted channel."
    ],
    "why_it_matters": "The report is useful for macOS fleets and development teams: it shows AI-driven acceleration of attacks coinciding with a vulnerability data crisis, forcing defenders to prioritise without timely NVD enrichment.",
    "source_note": "The Iru blog post of 7 December 2026 was reviewed. Parts of the report (ARTEX, ConnectWise, Binance, Screen Sharing) are based on publications by Microsoft, CrowdStrike, NCSC-NL, Binance and others, as Iru explicitly labels; Iru has no first-party telemetry on ARTEX. Its own data are the Rustbot analysis, macOS research and CVE enrichment. Iru is the new name of Kandji. Some MITRE ATT&CK techniques are mapped in the report; the rest were mapped by the portal."
  }
});
