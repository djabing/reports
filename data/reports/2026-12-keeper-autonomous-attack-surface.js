RDB.add({
  "id": "2026-12-keeper-autonomous-attack-surface",
  "vendor": "keeper",
  "title": "The Autonomous Attack Surface: How Ungoverned AI Agents Are Redefining Enterprise Risk",
  "title_ru": "Автономная поверхность атаки: как неконтролируемые ИИ-агенты меняют риски компаний",
  "url": "https://www.keepersecurity.com/blog/2026/12/17/keeper-insight-report-reveals-global-ai-governance-gap-as-autonomous-agents-redefine-enterprise-risk/",
  "pdf_url": "https://www.keeper.io/hubfs/Reports/Keeper-Insight-Report-The-Autonomous-Attack-Surface-EN.pdf",
  "published": "2026-12-17",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "безопасность ИИ",
    "ИИ-агенты",
    "опрос"
  ],
  "sectors": [],
  "regions": [],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Опрос Keeper указывает на пробелы в управлении нечеловеческими идентичностями (NHI), включая ИИ-агентов. Выборка — 307 посетителей конференций, а не репрезентативная оценка компаний мира.",
  "summary": "PDF содержит семь страниц. Методология: RSA — 109 респондентов, Infosecurity Europe — 86, it-sa — 112. Сравнения привязаны к этим выборкам; ответы о NHI и учетных данных не доказывают инциденты именно с ИИ-агентами.",
  "key_findings": [
    "Не управляют ИИ-агентами последовательно как привилегированными идентичностями: 55% в выборке RSA, 73% Infosecurity Europe, 80% it-sa.",
    "Полную видимость NHI заявляют 28%, 15% и 14% соответственно.",
    "Более 81% опрошенных сообщают об отсутствии непрерывного автоматизированного обнаружения и реагирования на поведение NHI.",
    "Об инцидентах с NHI или учетными данными за последние 12 месяцев сообщают 41% выборки RSA, 55% Infosecurity Europe и 35% it-sa. Это самоотчеты, а не проверенные расследования."
  ],
  "stats": [
    {
      "value": "307",
      "label": "респондентов; три конференционные выборки"
    },
    {
      "value": "55–80%",
      "label": "непоследовательный контроль ИИ-агентов как привилегированных идентичностей"
    },
    {
      "value": "14–28%",
      "label": "полная видимость NHI, по ответам участников"
    },
    {
      "value": ">81%",
      "label": "не используют непрерывное автоматизированное обнаружение и реагирование для NHI"
    }
  ],
  "recommendations": [
    "Инвентаризировать сервисные аккаунты, ключи и права агентов; выдавать минимальные полномочия с возможностью отзыва.",
    "Коррелировать действия NHI с журналами доступа и проверять сценарии отзыва прав и остановки сессий."
  ],
  "why_it_matters": "Помогает определить требования к контролю доступа и наблюдаемости агентных процессов. Проценты нельзя переносить на российский рынок без отдельного исследования.",
  "source_note": "Релиз Keeper от 17.12.2026 и полный открытый PDF. Опрос посетителей конференций в 2026 году; национальная репрезентативность и независимая проверка инцидентов не заявлены. Исследование поставщика решений управления доступом; причинная связь между пробелами контроля и инцидентами не установлена.",
  "en": {
    "tldr": "Keeper surveys reveal gaps in non-human identity (NHI) governance, including AI agents. The 307 conference attendees are not a representative sample of global enterprises.",
    "summary": "The seven-page PDF samples RSA (109 respondents), Infosecurity Europe (86) and it-sa (112). NHI or credential incidents do not necessarily involve AI agents.",
    "key_findings": [
      "Inconsistent governance of agents as privileged identities: 55% of the RSA sample, 73% of Infosecurity Europe and 80% of it-sa.",
      "Full NHI visibility: 28%, 15% and 14%, respectively.",
      "Over 81% report no continuous automated detection and response for NHI behavior.",
      "Past-year NHI or credential incidents: 41% of RSA, 55% of Infosecurity Europe and 35% of it-sa respondents; self-reported, not independently investigated."
    ],
    "stats": [
      {
        "value": "307",
        "label": "respondents across three conference samples"
      },
      {
        "value": "55–80%",
        "label": "inconsistent governance of AI agents as privileged identities"
      },
      {
        "value": "14–28%",
        "label": "self-reported full NHI visibility"
      },
      {
        "value": ">81%",
        "label": "no continuous automated detection and response for NHIs"
      }
    ],
    "recommendations": [
      "Inventory service accounts, keys and agent permissions; grant revocable least-privilege access.",
      "Correlate NHI actions with access logs and test revocation and session termination."
    ],
    "why_it_matters": "Informs access and observability requirements for agent workflows; percentages cannot be extrapolated to Russia.",
    "source_note": "December 17, 2026 Keeper announcement and full open PDF. Convenience samples of 2026 conference attendees; no national representativeness or independent incident verification claimed. Access-security vendor research; causation is not established."
  }
});
