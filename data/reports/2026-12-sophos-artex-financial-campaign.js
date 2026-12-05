RDB.add({
  "id": "2026-12-sophos-artex-financial-campaign",
  "vendor": "sophos",
  "title": "Access granted: Backstage at an ARTEX financial campaign",
  "title_ru": "Sophos CTU: за кулисами ARTEX-кампании против финсектора — открытый сервер раскрыл атаки на 103 организации",
  "url": "https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign",
  "pdf_url": "",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "агентный ИИ",
    "ARTEX",
    "SQL-инъекции",
    "веб-шеллы",
    "финсектор"
  ],
  "sectors": [
    "Финансы",
    "Платёжные системы",
    "Криптовалюты"
  ],
  "regions": [
    "Юго-Восточная Азия",
    "Ближний Восток",
    "Африка"
  ],
  "tldr": "Sophos CTU нашла открытый сервер операторов агентного фреймворка ARTEX: с 9 октября по 11 ноября 2026 года LLM-агенты атаковали около 100 организаций (103 названы поимённо), 80% из них — финансовые, 75% — платёжные и криптоплатформы. В 114 из 143 задач все цели помечены как достигнутые; атрибуции нет.",
  "summary": "ARTEX направляет LLM-агентов запускать обычные средства разведки и эксплуатации; одновременно выполнялось до 16 задач вторжения. Минимум 14 целей — в Юго-Восточной Азии (не менее семи индонезийских платёжных сервисов, электронных кошельков и цифровых банков), также Таиланд, Вьетнам, Филиппины, Малайзия, Ближний Восток, Южная Азия и Западная Африка. 126 записей задач ставили целью RCE или проверку CVE, 111 — доступ во внутреннюю сеть; 64 запрещали атаковать диапазоны материкового Китая. Атаки в основном использовали старые ошибки конфигурации: слепые SQL-инъекции в MS SQL, связанные серверы, xp_cmdshell, UDF в устаревшем MySQL, секреты в конфигурационных файлах. На сервере также лежал бэкдор AdaptixC2 (msdtc.exe), замеченный у жертв. CTU рассматривает версии госшпионажа, сбора доступов для перепродажи и несанкционированного исследования.",
  "key_findings": [
    "Около 100 целей (103 названы) за период 9 октября — 11 ноября; создание задач распределено на 26 дней, пик — 12 новых целей в день.",
    "80% целей — финансовые услуги, 75% — цифровые активы и платёжные платформы; игорные сервисы попали в список, вероятно, из-за платёжной инфраструктуры.",
    "В 114 из 143 записей задач все поставленные цели отмечены агентом как выполненные (самоотчёт агента).",
    "Типичная цепочка: разведка 30+ поддоменов → слепая SQL-инъекция → выполнение команд через доверенный связанный сервер → веб-шелл в смонтированном каталоге резервных копий.",
    "Собственных имплантов фреймворк не использовал, но на сервере хранился бэкдор AdaptixC2, замеченный у жертв под случайным именем."
  ],
  "stats": [
    {
      "value": "103",
      "label": "организации, названные в данных ARTEX"
    },
    {
      "value": "80%",
      "label": "целей — финансовый сектор"
    },
    {
      "value": "114 из 143",
      "label": "задач с отметкой «все цели достигнуты»"
    },
    {
      "value": "до 16",
      "label": "параллельных задач вторжения"
    }
  ],
  "actors": [],
  "malware": [
    "ARTEX",
    "AdaptixC2"
  ],
  "cves": [],
  "ttps": [
    "T1595.002",
    "T1590",
    "T1190",
    "T1059.003",
    "T1021",
    "T1505.003",
    "T1552.001",
    "T1606",
    "T1550.001"
  ],
  "recommendations": [
    "Отключить xp_cmdshell и пользовательские функции СУБД там, где они не нужны, убрать лишние связанные серверы и права серверного администратора у сервисных учётных записей.",
    "Отслеживать признаки слепых SQL-инъекций (конструкции задержки), включение xp_cmdshell, создание UDF в MySQL и исходящие обратные вызовы с уровня приложений и БД.",
    "Ограничить серверные запросы URL списком разрешённых адресов (защита от SSRF) и найти/сменить секреты в конфигурациях и истории репозиториев.",
    "Включить в управление внешней поверхностью атаки тестовые, заброшенные поддомены и делегирования третьим сторонам."
  ],
  "why_it_matters": "Кейс показывает, что агентные фреймворки позволяют небольшой команде вести десятки параллельных вторжений в финансовые компании, эксплуатируя давно известные ошибки конфигурации, — скорость атак растёт, а окно на устранение слабостей сокращается.",
  "source_note": "Выжимка по оригинальной публикации Sophos Counter Threat Unit (дата публикации 02.12.2026 — по метаданным страницы). Процент выполненных задач — самоотчёт агентов в данных злоумышленников, а не подтверждённые взломы.",
  "en": {
    "tldr": "Sophos CTU found an exposed server run by operators of the ARTEX agentic framework: between 9 October and 11 November 2026 LLM agents targeted about 100 organisations (103 named), 80% of them financial and 75% payment or crypto platforms. In 114 of 143 tasks every goal was marked as met; there is no attribution.",
    "summary": "ARTEX directs LLM agents to run conventional reconnaissance and exploitation tools, with up to 16 intrusion tasks running concurrently. At least 14 targets were in Southeast Asia (including at least seven Indonesian payment, e-wallet and digital banking providers), with others in Thailand, Vietnam, the Philippines, Malaysia, the Middle East, South Asia and West Africa. 126 task records listed RCE or CVE validation as an objective and 111 internal network access; 64 instructed the agent to exclude mainland Chinese IP ranges. The attacks mostly abused old configuration weaknesses: blind SQL injection on MS SQL, linked servers, xp_cmdshell, UDFs on end-of-life MySQL and secrets in configuration files. The server also held an AdaptixC2 backdoor (msdtc.exe) observed on victim systems. CTU weighs state espionage, access brokering and unauthorised research as hypotheses.",
    "key_findings": [
      "About 100 targets (103 named) between 9 October and 11 November; task creation spread over 26 days, peaking at 12 new targets in a day.",
      "80% of targets were financial services and 75% digital-asset or payment platforms; gambling services appear, likely due to their payment infrastructure.",
      "In 114 of 143 task records the agent marked every goal as met (agent self-reporting).",
      "Typical chain: reconnaissance of 30+ subdomains, blind SQL injection, command execution via a trusted linked server, and a web shell in a mounted backup share.",
      "The framework used no custom implants, but the server stored an AdaptixC2 backdoor seen on victims under a random filename."
    ],
    "stats": [
      {
        "value": "103",
        "label": "organisations named in ARTEX data"
      },
      {
        "value": "80%",
        "label": "of targets in financial services"
      },
      {
        "value": "114 of 143",
        "label": "tasks marked with all goals met"
      },
      {
        "value": "up to 16",
        "label": "concurrent intrusion tasks"
      }
    ],
    "recommendations": [
      "Disable xp_cmdshell and database user-defined functions where not needed, remove unneeded linked servers and server-admin rights from service accounts.",
      "Monitor for blind SQL injection (time-delay constructs), xp_cmdshell enablement, MySQL UDF creation and outbound callbacks from application and database tiers.",
      "Restrict server-side URL retrieval to an allow list (SSRF protection) and find and rotate secrets in configuration files and repository history.",
      "Include staging, abandoned subdomains and third-party delegations in external attack surface management."
    ],
    "why_it_matters": "The case shows that agentic frameworks let a small team run dozens of parallel intrusions into financial firms by exploiting long-known configuration weaknesses, so attack speed rises while the window for fixing weaknesses shrinks.",
    "source_note": "Summary based on the original Sophos Counter Threat Unit publication (published 2 December 2026 according to page metadata). The task completion rate is agent self-reporting in attacker data, not confirmed breaches."
  }
});
