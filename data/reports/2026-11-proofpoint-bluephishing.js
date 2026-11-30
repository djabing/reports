RDB.add({
  "id": "2026-11-proofpoint-bluephishing",
  "vendor": "proofpoint",
  "title": "BluePhishing: Initial Access via Third-Party Agent Blueprint Consent",
  "title_ru": "BluePhishing: первоначальный доступ через согласие на сторонний шаблон ИИ-агента",
  "url": "https://www.proofpoint.com/us/blog/threat-insight/BluePhishing-Initial-Access-via-Third-Party-Agent-Blueprint-Consent",
  "pdf_url": "",
  "published": "2026-11-09",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "фишинг",
    "ИИ-агенты",
    "идентификация",
    "облако",
    "социальная инженерия",
    "поверхность атаки"
  ],
  "sectors": [
    "Все отрасли",
    "Облачные сервисы"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Proofpoint описала BluePhishing — развитие фишинга согласий OAuth для Microsoft Entra Agent ID: жертву убеждают дать согласие на вредоносный шаблон агента (agent blueprint), после чего атакующий создаёт в её тенанте агентные идентичности с унаследованными правами. Это исследовательская концепция: атак в реальной среде Proofpoint пока не зафиксировала.",
  "summary": "Microsoft Entra Agent ID расширяет Entra на ИИ-агентов и повторяет модель приложений: шаблон агента (blueprint) аналогичен регистрации приложения, его принципал — сервисному принципалу, а из одного шаблона можно создать до 250 агентных идентичностей. Согласно объявлению MC1506733, с ноября 2026 года обычные пользователи Entra по умолчанию смогут создавать шаблоны агентов. В атаке BluePhishing злоумышленник настраивает в своём тенанте мультитенантный шаблон с секретом клиента, нужными разрешениями, requiredResourceAccess и наследуемыми разрешениями, а затем с помощью социальной инженерии добивается согласия жертвы по ссылке. После согласия в тенанте жертвы появляется принципал шаблона с неотзываемым разрешением AgentIdentity.CreateAsManager; атакующий получает токен приложения, создаёт агентные идентичности (требуется ID «спонсора» — пользователя тенанта жертвы, которого затем можно удалить) и получает их токены для доступа к Microsoft Graph с унаследованными правами — например, User.Read.All и Group.Read.All. Для атаки нужны лишь ID тенанта и объект пользователя, которые не считаются секретными и могут быть выяснены без аутентификации. По сравнению с классическим фишингом согласий риск выше: пользователи охотнее доверяют агентам, контроль согласий для агентов менее зрелый, наследуемые разрешения не видны в портале и Graph, а автономная активность агентов сливается с легитимной. Proofpoint уведомила Microsoft до публикации.",
  "key_findings": [
    "BluePhishing — развитие фишинга согласий OAuth: жертву убеждают дать согласие на вредоносный сторонний шаблон агента Microsoft Entra, что даёт атакующему плацдарм в её тенанте.",
    "После согласия принципал шаблона автоматически получает неотзываемое разрешение AgentIdentity.CreateAsManager и может создавать в тенанте жертвы агентные идентичности.",
    "Один шаблон может породить до 250 агентных идентичностей с унаследованными правами — масштаб компрометации больше, чем у обычного приложения с одним сервисным принципалом.",
    "По документации Microsoft, наследуемые разрешения не видны в портале Entra и через Microsoft Graph и проявляются только в токенах, что затрудняет аудит.",
    "Нужные атакующему данные — ID тенанта и ID пользователя-«спонсора» — не секретны и могут быть получены без аутентификации.",
    "Это исследовательское доказательство концепции: случаев использования техники в реальных атаках Proofpoint пока не выявила."
  ],
  "stats": [
    {
      "value": "250",
      "label": "агентных идентичностей из одного шаблона"
    },
    {
      "value": "ноябрь 2026",
      "label": "пользователи Entra по умолчанию смогут создавать шаблоны агентов"
    },
    {
      "value": "0",
      "label": "случаев использования в реальных атаках на момент публикации"
    }
  ],
  "actors": [],
  "malware": [
    "GraphRunner"
  ],
  "cves": [],
  "ttps": [
    {
      "id": "T1566.002",
      "name": "Phishing: Spearphishing Link"
    },
    {
      "id": "T1528",
      "name": "Steal Application Access Token"
    },
    {
      "id": "T1550.001",
      "name": "Use Alternate Authentication Material: Application Access Token"
    },
    {
      "id": "T1136.003",
      "name": "Create Account: Cloud Account"
    },
    {
      "id": "T1589",
      "name": "Gather Victim Identity Information"
    },
    {
      "id": "T1087.004",
      "name": "Account Discovery: Cloud Account"
    }
  ],
  "recommendations": [
    "Ограничить пользовательское согласие на сторонние приложения и шаблоны агентов в настройках Entra и использовать классификацию разрешений, которые пользователи могут одобрять.",
    "Пересмотреть до вступления изменений MC1506733 в силу, кто в организации может создавать шаблоны агентов и давать согласие на них.",
    "Мониторить в журнале аудита события создания шаблонов и агентных идентичностей (Add application, Add service principal) и блокировать известные вредоносные ID шаблонов.",
    "Применять принцип наименьших привилегий, политики условного доступа и Entra ID Protection для агентов; обучать пользователей рискам согласия на сторонних агентов."
  ],
  "why_it_matters": "Массовое внедрение ИИ-агентов создаёт новый класс идентичностей, механизмы контроля которых пока отстают от модели приложений. BluePhishing показывает, как привычная техника фишинга согласий переносится на агентов и получает больший охват при меньшей заметности.",
  "source_note": "Выжимка по публикации Proofpoint от 09.11.2026; исследовательская концепция, атак в реальной среде не выявлено.",
  "en": {
    "tldr": "Proofpoint described BluePhishing, an evolution of OAuth consent phishing for Microsoft Entra Agent ID: the victim is lured into consenting to a malicious agent blueprint, after which the attacker creates agent identities with inherited permissions in the victim's tenant. It is a research proof of concept: Proofpoint has not yet observed in-the-wild activity.",
    "summary": "Microsoft Entra Agent ID extends Entra to AI agents and mirrors the application model: an agent blueprint is analogous to an app registration, its principal to a service principal, and up to 250 agent identities can be created from one blueprint. Per announcement MC1506733, from November 2026 default Entra users will be able to create agent blueprints. In a BluePhishing attack, the adversary configures in their own tenant a multi-tenant blueprint with a client secret, the desired permissions, requiredResourceAccess and inheritable permissions, then socially engineers the victim into consenting via a link. After consent, a blueprint principal appears in the victim tenant with the non-revocable AgentIdentity.CreateAsManager permission; the attacker obtains an app-only token, creates agent identities (a 'sponsor' — a user in the victim tenant — is required and can be removed afterwards) and acquires their tokens to access Microsoft Graph with inherited rights such as User.Read.All and Group.Read.All. The attack only needs the tenant ID and a user object ID, which are not considered sensitive and can be discovered without authentication. Compared with classic consent phishing the risk is higher: users trust agents more readily, agent consent controls are less mature, inherited permissions are invisible in the portal and Graph, and autonomous agent activity blends in with legitimate use. Proofpoint notified Microsoft before publishing.",
    "key_findings": [
      "BluePhishing evolves OAuth consent phishing: the victim is persuaded to consent to a malicious third-party Microsoft Entra agent blueprint, giving the attacker a foothold in their tenant.",
      "After consent, the blueprint principal automatically receives the non-revocable AgentIdentity.CreateAsManager permission and can create agent identities in the victim tenant.",
      "One blueprint can spawn up to 250 agent identities with inherited permissions — a larger blast radius than a traditional app with a single service principal.",
      "Per Microsoft documentation, inherited permissions are not visible in the Entra portal or via Microsoft Graph and appear only in tokens, hampering audits.",
      "The data the attacker needs — the tenant ID and the sponsor user's ID — is not secret and can be obtained without authentication.",
      "This is a research proof of concept: Proofpoint has not yet identified use of the technique in real attacks."
    ],
    "stats": [
      {
        "value": "250",
        "label": "agent identities from a single blueprint"
      },
      {
        "value": "Nov 2026",
        "label": "default Entra users can create agent blueprints"
      },
      {
        "value": "0",
        "label": "in-the-wild cases at the time of publication"
      }
    ],
    "recommendations": [
      "Restrict user consent to third-party apps and agent blueprints in Entra settings and use permission classifications to limit what users can approve.",
      "Before the MC1506733 change takes effect, review who in the organisation can create and consent to agent blueprints.",
      "Monitor audit logs for blueprint and agent identity creation events (Add application, Add service principal) and block known malicious blueprint IDs.",
      "Apply least privilege, Conditional Access policies and Entra ID Protection for agents; train users on the risks of consenting to third-party agents."
    ],
    "why_it_matters": "Mass adoption of AI agents creates a new class of identities whose controls still lag behind the application model. BluePhishing shows how a familiar consent-phishing technique carries over to agents with greater reach and less visibility.",
    "source_note": "Summary based on the Proofpoint publication of 9 Nov 2026; a research concept, no in-the-wild attacks identified."
  }
});
