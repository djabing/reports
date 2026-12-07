RDB.add({
  "id": "2026-10-sans-cloud-security-survey-2026",
  "vendor": "sans",
  "title": "SANS 2026 Cloud Security Survey Insights",
  "title_ru": "Опрос SANS 2026 по безопасности облаков",
  "url": "https://www.sans.org/white-papers/sans-2026-cloud-security-survey-insights",
  "pdf_url": "",
  "published": "2026-10-20",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "industry",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "опрос",
    "облако",
    "облачная безопасность",
    "мисконфигурации",
    "кража учётных данных",
    "CNAPP",
    "консолидация"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Опрос SANS среди 400 специалистов ИТ и ИБ: 93% организаций держат рабочие нагрузки в облаке, но лишь 40% считают свою стратегию облачной безопасности продвинутой. Главная причина критических облачных инцидентов — ошибки конфигурации (45%), почти вдвое чаще кражи учётных данных (22%).",
  "summary": "Ежегодный опрос SANS (автор — Serge Borso) показывает разрыв между масштабом облачной инфраструктуры и зрелостью её защиты. 51% респондентов работают в средах корпоративного масштаба (2501–10 000 нагрузок, контейнеров или инстансов) или гипермасштаба (более 10 000), 65% используют более одного провайдера, у 73% есть выделенная команда или роль облачной безопасности. При этом 45% описывают стратегию как частично внедрённую, и именно частичное внедрение SANS связывает с инцидентами. Ошибки конфигурации остаются главным источником критических инцидентов, а почти половина организаций закрывает известную критическую брешь дольше суток. Бюджеты растут у 70% (у 28% — значительно, на модернизацию, ИИ и CNAPP), сокращения — лишь у 7%. Инструменты раздроблены: единую CNAPP-платформу использует только 21%, 31% держат отдельные решения для CSPM, CWPP и CIEM, 23% оценивают консолидацию.",
  "key_findings": [
    "93% организаций запускают продуктивные нагрузки в облаке, 65% — у нескольких провайдеров, но лишь 40% называют стратегию облачной безопасности продвинутой или оптимизированной.",
    "Ошибки конфигурации — причина 45% критических облачных инцидентов, кража учётных данных — 22%.",
    "49% организаций нужно больше 24 часов, чтобы закрыть уже известную критическую брешь.",
    "Разрыв зрелости сохраняется при хорошем обеспечении ресурсами: у 73% есть выделенная команда облачной безопасности, у 70% растут бюджеты.",
    "Инструменты фрагментированы: единая CNAPP только у 21%, у 31% — отдельные CSPM, CWPP и CIEM."
  ],
  "stats": [
    {
      "value": "45%",
      "label": "критических облачных инцидентов из-за ошибок конфигурации"
    },
    {
      "value": "40%",
      "label": "считают стратегию облачной безопасности продвинутой"
    },
    {
      "value": "49%",
      "label": "закрывают известную критическую брешь дольше 24 часов"
    },
    {
      "value": "21%",
      "label": "используют единую CNAPP-платформу"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1078.004",
    "T1530"
  ],
  "recommendations": [
    "Встроить автоматические проверки политик в конвейеры инфраструктуры как кода, чтобы ошибки конфигурации не попадали в продуктив.",
    "Сократить разрыв между обнаружением и исправлением: назначить владельцев облачных аккаунтов и целевые сроки закрытия критических брешей в часах.",
    "Консолидировать управление состоянием, защиту нагрузок и контроль прав доступа в единой платформе, чтобы убрать слепые зоны между консолями.",
    "Распространить нулевое доверие за пределы аутентификации: непрерывные контекстные ограничения на то, что пользователи и нагрузки могут делать после входа."
  ],
  "why_it_matters": "Опрос показывает, что главная облачная угроза — не изощрённые атаки, а известные бреши, которые долго остаются открытыми; это прямой ориентир для приоритизации облачной защиты.",
  "source_note": "Полный PDF SANS доступен после регистрации; дата и описание — по странице SANS (опубликовано 20.10.2026), цифры — по публикации Infosecurity Magazine от 22.10.2026 с цитатами автора отчёта.",
  "en": {
    "tldr": "A SANS survey of 400 IT and security professionals: 93% of organisations run production workloads in the cloud, yet only 40% call their cloud security strategy advanced. Misconfiguration is the leading cause of critical cloud incidents (45%), almost twice credential theft (22%).",
    "summary": "SANS's annual survey (author Serge Borso) shows a gap between the scale of cloud estates and the maturity of their protection. 51% of respondents run enterprise-scale (2,501–10,000 workloads, containers or instances) or hyperscale (over 10,000) environments, 65% use more than one provider and 73% have a dedicated cloud security team or role. Yet 45% describe their strategy as only partially implemented, which SANS links to incidents. Misconfiguration remains the top source of critical incidents, and almost half of organisations take more than a day to close a known critical gap. Budgets are rising at 70% (significantly at 28%, for modernisation, AI and CNAPP), with cuts at only 7%. Tooling is fragmented: only 21% run a single CNAPP platform, 31% keep separate CSPM, CWPP and CIEM tools, and 23% are evaluating consolidation.",
    "key_findings": [
      "93% of organisations run production workloads in the cloud and 65% use multiple providers, but only 40% call their cloud security strategy advanced or optimised.",
      "Misconfiguration causes 45% of critical cloud incidents; credential theft 22%.",
      "49% of organisations need more than 24 hours to close a known critical gap.",
      "The maturity gap persists despite good resourcing: 73% have a dedicated cloud security team and 70% are increasing budgets.",
      "Tooling is fragmented: only 21% have a single CNAPP, while 31% keep separate CSPM, CWPP and CIEM tools."
    ],
    "stats": [
      {
        "value": "45%",
        "label": "of critical cloud incidents caused by misconfiguration"
      },
      {
        "value": "40%",
        "label": "rate their cloud security strategy as advanced"
      },
      {
        "value": "49%",
        "label": "take over 24 hours to close a known critical gap"
      },
      {
        "value": "21%",
        "label": "use a single consolidated CNAPP platform"
      }
    ],
    "recommendations": [
      "Build automated policy checks into infrastructure-as-code pipelines so misconfigurations never reach production.",
      "Close the gap between detection and fixing: assign owners to cloud accounts and set remediation targets for critical gaps measured in hours.",
      "Consolidate posture management, workload protection and entitlement management into one platform to remove blind spots between consoles.",
      "Extend zero trust beyond authentication with continuous, context-based limits on what users and workloads can do after login."
    ],
    "why_it_matters": "The survey shows that the main cloud threat is not sophisticated attacks but known gaps left open for too long, which gives a direct steer for prioritising cloud defence.",
    "source_note": "The full SANS PDF requires registration; date and description come from the SANS page (published 20 Oct 2026), figures from Infosecurity Magazine's 22 Oct 2026 coverage quoting the report's author."
  }
});
