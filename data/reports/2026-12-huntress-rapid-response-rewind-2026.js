RDB.add({
  "id": "2026-12-huntress-rapid-response-rewind-2026",
  "vendor": "huntress",
  "title": "Rapid Response Rewind: What We Wrecked in 2026",
  "title_ru": "Huntress: итоги года — крупные инциденты 2026-го в инструментах MSP, периметре, идентификации и цепочке поставок",
  "url": "https://www.huntress.com/blog/2026-rapid-response-rewind",
  "pdf_url": "",
  "published": "2026-12-18",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "landscape",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "годовой отчёт",
    "RMM-инструменты",
    "пограничные устройства",
    "фишинг с device code",
    "цепочка поставок ПО",
    "подбор паролей"
  ],
  "sectors": [
    "ИТ",
    "Образование"
  ],
  "regions": [
    "США"
  ],
  "actors": [],
  "malware": [
    "SCKit",
    "ScreenConnect VBS worm"
  ],
  "cves": [
    "CVE-2026-84869",
    "CVE-2025-26399"
  ],
  "ttps": [
    "T1133",
    "T1190",
    "T1219",
    "T1528",
    "T1110.003",
    "T1195.002",
    "T1199"
  ],
  "tldr": "Huntress подвела итоги своих «быстрых реагирований» (Rapid Response) — масштабных инцидентов, затронувших многих партнёров, в 2026 году. Главные фронты: инструменты MSP и RMM, уязвимости периметра, атаки на идентичности (включая device-code фишинг против сотен организаций) и компрометации поставщиков.",
  "summary": "Rapid Response — межфункциональный режим Huntress для инцидентов, затрагивающих множество клиентских сред. В 2026 году он запускался по четырём направлениям. Инструменты MSP и RMM: повторная эксплуатация Bomgar, злоупотребление учётной записью поддержки N-central (по итогам расследования Huntress получила CVE), черви ScreenConnect (VBS-червь и SCKit), распространявшиеся через доступ технических специалистов, и публикация эксплойта Able2Shell для N-central. Периметр и серверы: SolarWinds Web Help Desk, SonicWall SMA, PaperCut (найден обход экстренного патча), AhsayCBS (PoC сработал против якобы исправленной сборки) и php2shell, по которому эксплуатация не наблюдалась, но потребовалась быстрая проверка утёкших данных. Идентичности: кампания device-code фишинга Railway против сотен организаций, сопоставление утёкшей коллекции учётных данных FortiBleed с телеметрией партнёров, массовый password spraying LSHIY через устаревшие потоки аутентификации в обход MFA и украденный учётный ключ приложения SkyKick/ConnectWise для доступа к нескольким арендаторам. Цепочка поставок: компрометация npm-пакета Axios, инцидент Canvas/Instructure в образовании и утечка через забытую интеграцию Klue, затронувшая в том числе саму Huntress. Прогноз на 2027 год: ИИ-вторжений станет больше, инструменты MSP останутся главной целью, атаки на идентичности продолжат эксплуатировать устаревшую аутентификацию и доверенные приложения.",
  "key_findings": [
    "Инструменты MSP и RMM — самое частое направление масштабных инцидентов: черви ScreenConnect распространялись через доступ технических специалистов.",
    "Патч вендора не всегда завершает историю: для PaperCut найден обход экстренного исправления, для AhsayCBS PoC сработал против «исправленной» сборки.",
    "Атаки на идентичности масштабируются: device-code фишинг Railway затронул сотни организаций, а password spraying LSHIY обходил MFA через устаревшие протоколы.",
    "Компрометации поставщиков (npm-пакет Axios, Canvas/Instructure, Klue) ударили по множеству клиентов сразу, включая саму Huntress."
  ],
  "stats": [
    {
      "value": "17",
      "label": "масштабных реагирований Huntress, перечисленных за 2026 год"
    },
    {
      "value": "4",
      "label": "направления: MSP/RMM, периметр, идентичности, цепочка поставок"
    },
    {
      "value": "сотни",
      "label": "организаций, затронутых device-code фишингом Railway"
    }
  ],
  "recommendations": [
    "Не считать установку патча завершением расследования: проверять признаки эксплуатации и возможные обходы исправления.",
    "Отключать устаревшие потоки аутентификации и контролировать сторонние приложения с доступом к нескольким арендаторам.",
    "Готовить процессы реагирования на праздники и выходные и упрощённый формат для небольших инцидентов."
  ],
  "why_it_matters": "Обзор показывает, что для малого и среднего бизнеса, обслуживаемого MSP, главные массовые риски 2026 года пришли через инструменты удалённого управления, периметр и доверенные интеграции.",
  "source_note": "Блог Huntress (автор — Susannah Matt), 18.12.2026, по эпизоду Tradecraft Tuesday. Точные числа затронутых партнёров и конечных точек не приводятся; количество реагирований подсчитано по перечню в публикации. CVE взяты из ссылок в тексте.",
  "en": {
    "tldr": "Huntress reviewed its 2026 Rapid Responses - large incidents affecting many partners. The main fronts were MSP and RMM tooling, edge vulnerabilities, identity attacks (including device-code phishing against hundreds of organisations) and vendor compromises.",
    "summary": "Rapid Response is Huntress's cross-functional mode for incidents affecting many customer environments. In 2026 it was triggered on four fronts. MSP and RMM tools: renewed Bomgar exploitation, abuse of an N-central vendor support account (the follow-up led to CVEs credited to Huntress), ScreenConnect worms (a VBS worm and SCKit) spreading through technician access, and the public release of the Able2Shell N-central exploit. Edge and servers: SolarWinds Web Help Desk, SonicWall SMA, PaperCut (a bypass of the emergency patch was found), AhsayCBS (a PoC worked against a supposedly patched build) and php2shell, where no exploitation was seen but leaked details required fast validation. Identity: the Railway device-code phishing campaign against hundreds of organisations, matching the exposed FortiBleed credential collection against partner telemetry, the LSHIY password spray abusing legacy authentication to bypass MFA, and a stolen SkyKick/ConnectWise app credential used across multiple tenants. Supply chain: the Axios npm compromise, the Canvas/Instructure incident in education, and the Klue breach via a forgotten integration credential that also affected Huntress itself. For 2027 Huntress expects more AI-assisted intrusions, continued targeting of the MSP toolchain and identity attacks exploiting legacy authentication and trusted apps.",
    "key_findings": [
      "MSP and RMM tooling was the most frequent front for large-scale incidents, with ScreenConnect worms spreading via technician access.",
      "A vendor patch does not always end the story: a PaperCut emergency patch was bypassed and an AhsayCBS PoC worked against a \"patched\" build.",
      "Identity attacks scale: Railway device-code phishing hit hundreds of organisations and the LSHIY spray bypassed MFA via legacy protocols.",
      "Vendor compromises (Axios npm, Canvas/Instructure, Klue) hit many customers at once, including Huntress itself."
    ],
    "stats": [
      {
        "value": "17",
        "label": "large-scale Huntress responses listed for 2026"
      },
      {
        "value": "4",
        "label": "fronts: MSP/RMM, edge, identity, supply chain"
      },
      {
        "value": "hundreds",
        "label": "organisations hit by Railway device-code phishing"
      }
    ],
    "recommendations": [
      "Do not treat a patch as the end of an investigation: check for exploitation and possible patch bypasses.",
      "Disable legacy authentication flows and monitor third-party apps with multi-tenant access.",
      "Prepare response processes for holidays and weekends, plus a lighter format for smaller incidents."
    ],
    "why_it_matters": "The review shows that for MSP-served small and mid-sized businesses the main mass risks of 2026 came through remote management tools, the network edge and trusted integrations.",
    "source_note": "Huntress blog (author Susannah Matt), 18 December 2026, based on a Tradecraft Tuesday episode. Exact partner or endpoint counts are not given; the number of responses was counted from the list in the post. CVEs are taken from links in the text."
  }
});
