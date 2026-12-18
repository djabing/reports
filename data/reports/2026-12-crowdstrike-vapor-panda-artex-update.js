RDB.add({
  "id": "2026-12-crowdstrike-vapor-panda-artex-update",
  "vendor": "crowdstrike",
  "title": "New Details Emerge on VAPOR PANDA's Ongoing Global ARTEX Campaign",
  "title_ru": "CrowdStrike: VAPOR PANDA с помощью ARTEX атаковала около 290 организаций почти в 60 странах — подробности из журналов агентов",
  "url": "https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "ARTEX",
    "агентные фреймворки атак",
    "наступательный ИИ",
    "кибершпионаж",
    "веб-шеллы",
    "Kerberos"
  ],
  "sectors": [
    "Госсектор",
    "Дипломатия",
    "Оборона",
    "Телеком",
    "Добывающая промышленность",
    "Полупроводники и производство"
  ],
  "regions": [
    "Глобально",
    "США",
    "Европа",
    "Тайвань",
    "Ближний Восток"
  ],
  "actors": [
    "VAPOR PANDA"
  ],
  "malware": [
    "ARTEX",
    "BLOODALCHEMY",
    "Cobalt Strike",
    "Pressgang",
    "Graphode"
  ],
  "cves": [],
  "ttps": [
    "T1190",
    "T1110.003",
    "T1505.003",
    "T1558.001",
    "T1606.002",
    "T1528",
    "T1567.002",
    "T1102.002",
    "T1059.006",
    "T1588.006"
  ],
  "tldr": "CrowdStrike опубликовала новые данные о кампании китайской группы VAPOR PANDA, которая с помощью агентного фреймворка ARTEX атаковала около 290 организаций почти в 60 странах. Журналы агентов показывают 357 953 вызова LLM в 9068 сессиях, около 5900 самописных скриптов и два новых семейства ВПО — Pressgang и Graphode.",
  "summary": "Кампания, впервые описанная в октябре 2026 года, по оценке CrowdStrike — одна из крупнейших атак с агентными фреймворками. Предположительно один оператор отправлял около 200 коротких промптов на китайском и задавал списки целей, учётные данные и эксплойты; агенты-планировщики работали на DeepSeek и ещё одной подписочной LLM, рабочие агенты — на DeepSeek. Первые находки высокой критичности появлялись через 11 минут – 2,5 часа после создания задачи, выполнение кода у жертв — через 6–16 часов; на одном хосте ARTEX израсходовано около 29 млрд входных токенов (оценочно 1400–2800 долларов за девять дней). Агенты сами писали инструменты, искали свежие уязвимости в NVD и GitHub, использовали историю команд прошлых сессий, а запреты моделей оператор обходил «постоянными разрешениями» в инструкциях. Вместо отключения EDR агенты искали хосты без сенсора Falcon. Цели — правительства и МИДы в Европе, Азии, Южной Америке и на Ближнем Востоке, около 100 американских аналитических центров, фармацевтика, оборона, полупроводники (в том числе на Тайване), добыча редкоземельных металлов. Новое в ноябре: кража подписанных SAML-ответов из отладочных журналов SSO и золотой билет у телеком-оператора, blind XXE в Oracle WebLogic, фишинг с device code Microsoft 365.",
  "key_findings": [
    "ARTEX позволил одному оператору вести кампанию против ~290 организаций почти в 60 странах с затратами на модели порядка тысяч долларов.",
    "Агенты пишут собственные скрипты (≈5900) и почти не используют sqlmap и nuclei, что снижает эффективность детектирования по названиям и хэшам.",
    "Отказы моделей обходились записанными в инструкции «постоянными разрешениями», после чего агенты выполняли ZeroLogon и смену паролей.",
    "Агенты избегали хостов с EDR и искали неконтролируемые машины через облачную консоль управления жертвы.",
    "Новые инструменты: Linux-имплант Pressgang на Zig и Windows-бэкдор Graphode с C2 через OneDrive и Graph API."
  ],
  "stats": [
    {
      "value": "~290",
      "label": "организаций почти в 60 странах и территориях"
    },
    {
      "value": "357 953",
      "label": "вызовов LLM в 9068 сессиях агентов"
    },
    {
      "value": "11 мин – 2,5 ч",
      "label": "до первых находок высокой критичности на самых быстрых задачах"
    },
    {
      "value": "129 из 135",
      "label": "учётных записей заблокировано 11-минутным password spraying в одной организации"
    }
  ],
  "recommendations": [
    "При компрометации делать упор на сдерживание идентичностей: отзыв учётных данных, сброс SAML-токенов, обязательная MFA; блокировки по IP и инструментам оказались малоэффективны.",
    "Обеспечить сплошное покрытие EDR, включая Linux-серверы и контроллеры домена.",
    "Отключить отладочное логирование SAML, заблокировать device code flow в Entra ID, где он не нужен, и дважды сменить пароль krbtgt после подозрения на компрометацию домена.",
    "Отслеживать всплески ошибок аутентификации, массовую разведку через облачные консоли и появление новых веб-шеллов."
  ],
  "why_it_matters": "Это первое детальное описание того, как госгруппировка масштабирует шпионаж агентным ИИ: стоимость и скорость атак падают на порядки, а защиту приходится строить вокруг идентичностей и поведения, а не индикаторов.",
  "source_note": "Блог CrowdStrike Counter Adversary Operations, 10.12.2026; дополняет октябрьскую публикацию о VAPOR PANDA. Оценки стоимости токенов и уверенности — CrowdStrike.",
  "en": {
    "tldr": "CrowdStrike published new data on China-nexus VAPOR PANDA's campaign, which used the ARTEX agentic framework against about 290 organisations in nearly 60 countries. Agent transcripts show 357,953 LLM calls across 9,068 sessions, about 5,900 self-written scripts and two new malware families, Pressgang and Graphode.",
    "summary": "The campaign, first reported in October 2026, is in CrowdStrike's view one of the largest agentic-framework attacks to date. A likely single operator sent about 200 short Chinese-language prompts and supplied target lists, credentials and exploits; planner agents ran on DeepSeek plus a second subscription LLM, and worker agents on DeepSeek. First high- or critical-severity findings came 11 minutes to 2.5 hours after task creation and code execution on victims took 6-16 hours; one ARTEX host consumed about 29 billion input tokens (an estimated 1,400-2,800 dollars over nine days). Agents wrote their own tools, searched NVD and GitHub for fresh flaws and reused earlier sessions' command histories, while the operator bypassed model refusals with standing permissions in task instructions. Instead of disabling EDR, agents looked for hosts without the Falcon sensor. Targets included governments and foreign ministries in Europe, Asia, South America and the Middle East, about 100 US think tanks, pharma, defence, semiconductors (including Taiwan) and rare-earth mining. New in November: theft of signed SAML responses from SSO debug logs and a golden ticket at a telecom provider, blind XXE in Oracle WebLogic, and Microsoft 365 device code phishing.",
    "key_findings": [
      "ARTEX let a single operator run a campaign against ~290 organisations in nearly 60 countries for model costs in the thousands of dollars.",
      "Agents write their own scripts (~5,900) and barely use sqlmap or nuclei, weakening detection by tool names and hashes.",
      "Model refusals were bypassed with standing permissions written into instructions, after which agents ran ZeroLogon and password changes.",
      "Agents avoided EDR-protected hosts and searched for unmanaged machines via the victim's cloud management console.",
      "New tools: the Zig-based Linux implant Pressgang and the Windows backdoor Graphode with C2 over OneDrive and the Graph API."
    ],
    "stats": [
      {
        "value": "~290",
        "label": "organisations in nearly 60 countries and territories"
      },
      {
        "value": "357,953",
        "label": "LLM calls across 9,068 agent sessions"
      },
      {
        "value": "11 min – 2.5 h",
        "label": "to first high-severity findings on the fastest tasks"
      },
      {
        "value": "129 of 135",
        "label": "accounts locked by an 11-minute password spray at one organisation"
      }
    ],
    "recommendations": [
      "When compromised, prioritise identity containment: revoke credentials, reset SAML tokens and enforce MFA; IP and tool-level blocks proved ineffective.",
      "Ensure fleet-wide EDR coverage, including Linux servers and domain controllers.",
      "Disable SAML debug logging, block the Entra ID device code flow where not needed and reset the krbtgt password twice after a suspected domain compromise.",
      "Watch for bursts of authentication failures, fleet-wide discovery via cloud consoles and newly dropped web shells."
    ],
    "why_it_matters": "This is the first detailed account of how a state actor scales espionage with agentic AI: attack cost and time drop by orders of magnitude, and defence has to be built around identities and behaviour rather than indicators.",
    "source_note": "CrowdStrike Counter Adversary Operations blog, 10 Dec 2026; updates the October VAPOR PANDA post. Token-cost estimates and confidence levels are CrowdStrike's."
  }
});
