RDB.add({
  "id": "2026-12-microsoft-cyberstrikeai-linux",
  "vendor": "microsoft",
  "title": "Threat actors use AI-assisted framework to target Linux systems",
  "title_ru": "Microsoft: атаки на Linux с использованием ИИ-фреймворка",
  "url": "https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/",
  "pdf_url": "",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-02",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "ИИ в атаках",
    "Linux",
    "веб-шелл",
    "учётные данные",
    "латеральное перемещение"
  ],
  "sectors": [
    "ИТ и телеком",
    "Госсектор",
    "Образование",
    "Ритейл"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1059.004",
    "T1505.003",
    "T1552.001",
    "T1090.001"
  ],
  "tldr": "Microsoft связала атаку на Linux-инфраструктуру интернет-провайдера с консолью CyberStrikeAI: запросы к данным абонентов начались примерно через 7 минут от первой восстановленной команды, PHP-шеллы появились на трёх соседних серверах в течение 13 минут. Ещё семь вторжений имеют похожие паттерны, но не подтверждены как единая кампания или операции того же фреймворка.",
  "summary": "Техническое исследование реальных вторжений опирается на телеметрию конечных устройств: процессы, команды, файлы, обращения к базам данных и отдельные сетевые события. В опорном кейсе провайдера обнаружена связь с управляемым атакующими экземпляром CyberStrikeAI; позднее на этой инфраструктуре появилась модификация ARTEX под именем Hounded. Операция параллельно собирала данные, расширяла доступ и меняла маршруты связи после неудач. Семь дополнительных кейсов демонстрируют сходное именование задач и командные паттерны в других организациях; общий оператор и инфраструктура не установлены.",
  "key_findings": [
    "Примерно через 7 минут после первой восстановленной команды выполнялись запросы к абонентским данным; отсчёт не включает подготовку до первого наблюдаемого события.",
    "В течение 13 минут PHP-шеллы были загружены на три соседних сервера; сбор данных и расширение доступа перекрывались во времени.",
    "При блокировке прямых исходящих соединений атакующие настроили внутренний ретранслятор через доступный узел. Проверки только прямых соединений бинарных файлов с интернетом могут пропустить такую активность.",
    "Ещё семь вторжений имеют похожие паттерны, но их связь с CyberStrikeAI, единым оператором или одной кампанией не подтверждена.",
    "Участие ИИ в оркестрации оценивается Microsoft по совокупности признаков. Полная автономность и выбор моделью каждого действия не доказаны; повторения и ошибки создают дополнительные возможности детектирования."
  ],
  "stats": [
    {
      "value": "~7 мин",
      "label": "до запросов к данным абонентов от первой восстановленной команды"
    },
    {
      "value": "13 мин / 3",
      "label": "окно загрузки PHP-шеллов и число соседних серверов"
    },
    {
      "value": "7",
      "label": "дополнительных вторжений со схожими паттернами, без общей атрибуции"
    }
  ],
  "recommendations": [
    "Коррелировать запуск shell из приложения с чтением секретов, внутренними соединениями и изменениями соседних систем; не ждать доказательства участия ИИ.",
    "Параллельно изолировать хосты, отзывать токены и сессии, заменять ключи и пароли, проверять базы данных и системы идентификации.",
    "Ограничивать права сервисных аккаунтов и доступ приложений к секретам; контролировать внутренние ретрансляторы и изменения crontab, sudoers и authorized_keys."
  ],
  "why_it_matters": "Даёт проверяемые сигналы для защиты Linux и реагирования, когда сбор данных, перемещение и настройка связи идут одновременно. Скорость действий не отменяет наблюдаемости процессов и работы с секретами.",
  "source_note": "Полная открытая публикация Microsoft Security Research от 01.12.2026. Наблюдения реальных вторжений, не лабораторный бенчмарк и не статистика распространённости. Участие ИИ — оценка исследователей; прямое инфраструктурное свидетельство CyberStrikeAI есть только в кейсе провайдера. Тайминги отсчитываются от первой восстановленной команды, а не начала компрометации. Масштаб потери данных и репрезентативность выборки не установлены. Отдельный PDF не указан.",
  "en": {
    "tldr": "Microsoft linked a Linux ISP intrusion to a CyberStrikeAI console: subscriber-data queries began about seven minutes after the first recovered command, and PHP shells reached three peer servers within 13 minutes. Seven additional intrusions share patterns but are not confirmed as one campaign or operations using the same framework.",
    "summary": "This technical analysis of real intrusions uses endpoint telemetry: processes, commands, files, database access and selected network events. The anchor ISP case was linked to an attacker-controlled CyberStrikeAI instance; a modified ARTEX console branded Hounded later appeared on that infrastructure. Collection, lateral expansion and communications adaptation overlapped. Seven additional cases show similar task naming and shell-command patterns across other organizations, without established common infrastructure or operator attribution.",
    "key_findings": [
      "Queries against subscriber records occurred about seven minutes after the first recovered command. This clock excludes preparation before the first observed event.",
      "PHP shells were uploaded to three peer servers within 13 minutes; collection and lateral expansion overlapped.",
      "When direct outbound connections failed, attackers configured an internal relay through a reachable peer. Hunting only for binaries connecting directly to the internet can miss this activity.",
      "Seven additional intrusions share patterns, but links to CyberStrikeAI, one operator or one campaign are not established.",
      "Microsoft assesses AI-assisted orchestration from the combined evidence. Full autonomy and model selection of every action are unproven; repetition and errors provide additional detection opportunities."
    ],
    "stats": [
      {
        "value": "~7 min",
        "label": "to subscriber-data queries from the first recovered command"
      },
      {
        "value": "13 min / 3",
        "label": "PHP shell upload window and number of peer servers"
      },
      {
        "value": "7",
        "label": "additional pattern-similar intrusions without common attribution"
      }
    ],
    "recommendations": [
      "Correlate application-origin shell execution with secret access, internal connections and changes on peer systems; do not wait for proof of AI involvement.",
      "Contain hosts while revoking tokens and sessions, replacing keys and passwords, and reviewing databases and identity systems in parallel.",
      "Limit service-account privileges and application access to secrets; monitor internal relays and changes to crontab, sudoers and authorized_keys."
    ],
    "why_it_matters": "Provides observable Linux defence and response signals when collection, lateral movement and routing changes overlap. Faster activity still leaves process and secret-access evidence.",
    "source_note": "Full open Microsoft Security Research publication dated 1 December 2026. Observations of real intrusions, not a lab benchmark or prevalence estimate. AI involvement is an assessment; direct CyberStrikeAI infrastructure evidence applies only to the ISP case. Timings start at the first recovered command, not initial compromise. Data-loss scale and sample representativeness are not established. No standalone PDF is listed."
  }
});
