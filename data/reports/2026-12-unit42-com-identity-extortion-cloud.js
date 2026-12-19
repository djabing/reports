RDB.add({
  "id": "2026-12-unit42-com-identity-extortion-cloud",
  "vendor": "unit42",
  "title": "The Com's Identity-Centric Extortion Operations Are Using Cloud-Enabled Lateral Movement",
  "title_ru": "Unit 42: группировки The Com вымогают через захват личностей и перемещение между AD, облаком и SaaS",
  "url": "https://unit42.paloaltonetworks.com/identity-extortion-cloud-lateral-movement/",
  "pdf_url": "",
  "published": "2026-12-18",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "ransomware",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "вымогательство",
    "кража токенов",
    "облачная идентификация",
    "боковое перемещение",
    "AiTM-фишинг",
    "браузерные расширения"
  ],
  "sectors": [
    "Финансы",
    "Здравоохранение",
    "Технологии",
    "Производство",
    "Юриспруденция"
  ],
  "regions": [
    "Глобально",
    "Северная Америка"
  ],
  "actors": [
    "The Com",
    "CL-CRI-1116 (BlackFile)",
    "CL-CRI-1192 (Helix)",
    "CL-CRI-1147 (Pink)",
    "CL-CRI-1182 (Falcon)",
    "CL-CRI-1264 (Vortex)",
    "CL-CRI-1274 (Cinder)",
    "UNC6671"
  ],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1078.004",
    "T1550.001",
    "T1550.004",
    "T1558.002",
    "T1550.002",
    "T1534",
    "T1556.006",
    "T1098.003",
    "T1176"
  ],
  "tldr": "Unit 42 отслеживает шесть связанных с The Com кластеров и разбирает два вторжения 2026 года через легитимные учётные записи. Первый кейс показывает доступ к OneDrive и SharePoint через облачные роли; второй — кражу данных аутентификации расширением браузера и попытки входа в облако, без подтверждения успешной выгрузки облачных данных.",
  "summary": "Unit 42 фиксирует рост вымогательства, построенного вокруг идентичностей: шесть кластеров (CL-CRI-1116/BlackFile, 1147/Pink, 1192/Helix, 1182/Falcon, 1264/Vortex, 1274/Cinder) связаны с размытым сообществом The Com, частично пересекаются с Bling Libra и с активностью, которую Google отслеживает как UNC6671. Требования выкупа нередко исчисляются миллионами, при этом часть операций обходится без шифровальщика. В первом кейсе (BlackFile, международная инфраструктурная компания) злоумышленники рассылали фишинг на тему passkey, через AiTM-прокси похитили OAuth-токены, затем через три недели использовали Silver Ticket, ещё через неделю — Overpass-the-Hash, а позже — внутренний фишинг. Злоупотребив административными ролями Microsoft 365, они выдали себе доступ к OneDrive и SharePoint ценного сотрудника и выгружали файлы скриптом на python-requests. Во втором кейсе (Helix, медицинская организация в Северной Америке) вредоносно настроенный RMM-инструмент установил расширение Chromium, похищавшее пароли, cookie и токены; затем атакующие по RDP перешли на второй узел и пытались использовать захваченные облачные сессии через коммерческие VPN. Уязвимости платформ при этом не использовались.",
  "key_findings": [
    "Шесть кластеров The Com в 2026 году имеют общие приёмы, но различаются инфраструктурой и инструментами, поэтому отслеживаются раздельно.",
    "Атаки строятся на захвате легитимных идентичностей: кража OAuth-токенов через AiTM, перехват сессий, Silver Ticket и Overpass-the-Hash, регистрация собственных MFA-методов.",
    "В кейсе BlackFile административные роли Microsoft 365 использованы, чтобы выдать себе доступ к OneDrive и SharePoint ценного пользователя, — без эксплуатации уязвимостей.",
    "В кейсе Helix вредоносное расширение Chromium, установленное через RMM, собирало пароли, cookie и токены сессий; через 11 минут после входа на второй узел браузер записал архив расширения.",
    "По данным Unit 42 за 2025 год, слабости в управлении идентичностями сыграли роль в 89% расследований, а техники первичного доступа через идентичности — в 65%."
  ],
  "stats": [
    {
      "value": "6",
      "label": "кластеров The Com, отслеживаемых в 2026 году"
    },
    {
      "value": "89%",
      "label": "расследований Unit 42 за 2025 год со слабостями идентичностей"
    },
    {
      "value": "65%",
      "label": "расследований Unit 42 за 2025 год с первичным доступом через идентичности"
    },
    {
      "value": "~3 недели",
      "label": "от кражи токена до Silver Ticket в кейсе BlackFile"
    }
  ],
  "recommendations": [
    "Ввести белые списки браузерных расширений и запретить их несанкционированную установку.",
    "Внедрить контроль повторного использования украденных токенов и обогащать журналы входа данными о VPN, резидентных прокси и хостингах.",
    "Отслеживать регистрацию новых MFA-методов, особенно из незнакомых сетей, и всплески обращений к файлам SaaS относительно базовой линии пользователя.",
    "Анализировать телеметрию идентичностей, журналы облачного аудита и активность SaaS совместно, а не по отдельности."
  ],
  "why_it_matters": "Кража сессии и злоупотребление облачными правами могут обойти защиту, ориентированную только на шифровальщики. Важна совместная проверка телеметрии конечных точек, учётных записей и SaaS.",
  "source_note": "Блог Unit 42 (Palo Alto Networks) от 18.12.2026; есть индикаторы компрометации (IP-адреса, user-agent, домен C2). Связи с UNC6671 и Bling Libra приводятся по оценке Unit 42. Два разбора реальных вторжений, а не репрезентативная выборка. Во втором кейсе описаны попытки облачной аутентификации, успешная эксфильтрация из облака не подтверждена. Метрики 89% и 65% относятся к расследованиям 2025 года и приведены авторами как исторический контекст.",
  "en": {
    "tldr": "Unit 42 tracks six Com-affiliated clusters and examines two 2026 identity-centric intrusions. The first shows cloud-role abuse granting access to OneDrive and SharePoint; the second shows browser-extension credential theft and attempted cloud authentication, without confirming successful cloud data exfiltration.",
    "summary": "Unit 42 reports a rise in identity-centric extortion: six clusters (CL-CRI-1116/BlackFile, 1147/Pink, 1192/Helix, 1182/Falcon, 1264/Vortex, 1274/Cinder) are tied to the loose online community known as The Com and partly overlap with Bling Libra and with activity Google tracks as UNC6671. Ransom demands often reach millions, and some operations skip ransomware altogether. In the first case (BlackFile, a multinational infrastructure services provider) the attackers sent passkey-themed phishing, stole OAuth tokens through AiTM proxies, used a Silver Ticket about three weeks later, Overpass-the-Hash a week after that and then internal spearphishing. Abusing Microsoft 365 admin roles, they granted themselves access to a high-value user's OneDrive and SharePoint and pulled files with a python-requests script. In the second case (Helix, a North American healthcare organisation) a maliciously configured RMM tool sideloaded a Chromium extension that harvested passwords, cookies and tokens; the attackers then moved to a second workstation over RDP and tried to reuse hijacked cloud sessions via commercial VPNs. No platform vulnerability was exploited.",
    "key_findings": [
      "The six Com clusters active in 2026 share tradecraft but differ in infrastructure and tooling, so they are tracked separately.",
      "Attacks rely on hijacking legitimate identities: AiTM OAuth token theft, session hijacking, Silver Ticket and Overpass-the-Hash, and registering attacker-controlled MFA methods.",
      "In the BlackFile case, Microsoft 365 admin roles were abused to grant access to a high-value user's OneDrive and SharePoint, with no vulnerability exploited.",
      "In the Helix case, a malicious Chromium extension installed via RMM harvested passwords, cookies and session tokens; the browser wrote the extension archive 11 minutes after the attackers logged on to the second host.",
      "In Unit 42's 2025 caseload, identity weaknesses played a role in 89% of investigations and identity-based initial access in 65%."
    ],
    "stats": [
      {
        "value": "6",
        "label": "Com clusters tracked in 2026"
      },
      {
        "value": "89%",
        "label": "Unit 42 2025 cases involving identity weaknesses"
      },
      {
        "value": "65%",
        "label": "Unit 42 2025 cases with identity-based initial access"
      },
      {
        "value": "~3 weeks",
        "label": "from token theft to Silver Ticket in the BlackFile case"
      }
    ],
    "recommendations": [
      "Enforce browser extension allowlists and block unauthorised installs.",
      "Deploy controls against stolen-token reuse and enrich sign-in logs with VPN, residential proxy and hosting intelligence.",
      "Monitor new MFA registrations, especially from unfamiliar networks, and spikes in SaaS file access against each user's baseline.",
      "Analyse identity telemetry, cloud audit logs and SaaS activity together rather than in isolation."
    ],
    "why_it_matters": "Session theft and cloud privilege abuse can evade controls focused solely on ransomware. Endpoint, identity and SaaS telemetry should be evaluated together.",
    "source_note": "Unit 42 (Palo Alto Networks) blog, 18 December 2026; includes IOCs (IP addresses, user agent, C2 domain). Links to UNC6671 and Bling Libra are Unit 42 assessments. Two real-world case studies, not a representative sample. The second describes attempted cloud authentication without confirming successful cloud exfiltration. The 89% and 65% figures refer to 2025 investigations and provide historical context."
  }
});
