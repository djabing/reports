RDB.add({
  "id": "2026-11-unit42-com-vishing-heists",
  "vendor": "unit42",
  "title": "Dialing for Data: Inside the Com's High-Profile Heists",
  "title_ru": "Вишинг ради данных: группировки экосистемы Com атакуют финансы, здравоохранение и юристов — два новых кластера и вредоносное расширение «Google Chrome»",
  "url": "https://unit42.paloaltonetworks.com/com-affiliate-vishing-attacks/",
  "pdf_url": "",
  "published": "2026-11-20",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "phishing",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "социальная инженерия",
    "фишинг",
    "вредоносные расширения",
    "угон аккаунтов",
    "утечки данных",
    "облачные сервисы",
    "новые группы"
  ],
  "sectors": [
    "Финансы",
    "Здравоохранение",
    "Юридические услуги",
    "Строительство",
    "Транспорт"
  ],
  "regions": [
    "США",
    "Великобритания",
    "Австралия"
  ],
  "tldr": "Unit 42 описывает волны вишинг-атак группировок, связанных с сообществом Com (включая Bling Libra, она же ShinyHunters), которые с августа 2026 г. заметно ускорились и заканчиваются кражей данных и вымогательством. Выявлены два новых кластера — CL-CRI-1264 (Vortex), нацеленный прежде всего на здравоохранение, и CL-CRI-1274 (Cinder), а также вредоносное расширение браузера, маскирующееся под «Google Chrome».",
  "summary": "Атакующие звонят сотрудникам под видом ИТ-поддержки и направляют их на поддомены, подготовленные под конкретную организацию (например, {company}.mfaregister[.]com), где AiTM-набор (в том числе Doko's Panel) в реальном времени перехватывает учётные данные и подтверждения MFA. Затем злоумышленники за минуты регистрируют собственное MFA-устройство, выкачивают данные Microsoft 365, OneDrive и SharePoint скриптами (python-httpx, python-requests, Microsoft Graph SDK) и рассылают требования выкупа сотрудникам через Teams и почту со ссылкой на сайт переговоров в Tor. CL-CRI-1264 многократно использовал одно устройство Pixel 10a в разных взломанных учётных записях; CL-CRI-1274 обходил повторный запрос Duo MFA, переигрывая токен сессии «оставаться в системе». У кластера CL-CRI-1192 (Helix) найдено расширение «Google Chrome» (версии 1.6.111 и 1.6.112), устанавливаемое вручную через режим разработчика: кейлоггер, кража cookie Microsoft и Google, данных localStorage и IndexedDB, поиск QR-кодов, трансляция веб-камеры и удалённое управление через Chrome DevTools Protocol. По наблюдениям за поддоменами, в сентябре 2026 г. здравоохранение обогнало финансы как главная цель, а доля австралийских организаций выросла с менее 1% до примерно 13% в октябре. Unit 42 связывает отказ от шифрования с желанием ускорить атаку и уйти от внимания правоохранительных органов, отмечая аресты предполагаемых участников Bling Libra.",
  "key_findings": [
    "Типовая цепочка: звонок «из ИТ-поддержки» → персонализированный AiTM-поддомен → перехват пароля и MFA → регистрация своего MFA-устройства → выгрузка данных из облака → вымогательство без шифрования.",
    "Новые кластеры сентября 2026 г.: CL-CRI-1264 (Vortex) с фокусом на здравоохранение и фармацевтику и CL-CRI-1274 (Cinder), переигрывающий токены сессий для обхода Duo MFA; оба пересекаются с UNC6671.",
    "Кластер CL-CRI-1192 (Helix) применяет вредоносное расширение «Google Chrome» с кейлоггером, кражей cookie, трансляцией веб-камеры и удалённым управлением через chrome.debugger.",
    "В сентябре 2026 г. здравоохранение обогнало финансовый сектор как главная цель; Австралия стала второй по числу атакуемых организаций страной после США.",
    "Инфраструктура узнаваема: домены с ключевыми словами sso, mfa, okta, passkey, oskey, зоны .claims и .report, регистраторы NiceNIC и Cnobin, перенаправления через Cloudflare Pages."
  ],
  "stats": [
    {
      "value": "~13%",
      "label": "доля австралийских организаций среди целевых поддоменов в октябре 2026 г. (менее 1% в августе–сентябре)"
    },
    {
      "value": "~2×",
      "label": "во столько раз чаще финансы атаковали, чем здравоохранение, в августе 2026 г. — до смены фокуса"
    },
    {
      "value": "7",
      "label": "отслеживаемых группировок и кластеров экосистемы Com"
    },
    {
      "value": "78%",
      "label": "доля инцидентов вымогательства без шифрования в 2025 г. (по отчёту Unit 42 Global IR Report 2026)"
    }
  ],
  "actors": [
    "Bling Libra",
    "ShinyHunters",
    "CL-CRI-1116",
    "CL-CRI-1147",
    "CL-CRI-1182",
    "CL-CRI-1192",
    "CL-CRI-1264",
    "CL-CRI-1274",
    "UNC6671"
  ],
  "malware": [
    "Doko's Panel"
  ],
  "cves": [],
  "ttps": [
    {
      "id": "T1566.004",
      "name": "Phishing: Spearphishing Voice"
    },
    {
      "id": "T1557",
      "name": "Adversary-in-the-Middle"
    },
    {
      "id": "T1098.005",
      "name": "Account Manipulation: Device Registration"
    },
    {
      "id": "T1550.004",
      "name": "Use Alternate Authentication Material: Web Session Cookie"
    },
    {
      "id": "T1176",
      "name": "Software Extensions"
    },
    {
      "id": "T1530",
      "name": "Data from Cloud Storage"
    },
    {
      "id": "T1567.002",
      "name": "Exfiltration Over Web Service: Exfiltration to Cloud Storage"
    }
  ],
  "recommendations": [
    "Ужесточить процедуры проверки личности при обращениях в службу поддержки и предупредить сотрудников о звонках «из ИТ» с просьбой пройти по ссылке.",
    "Перейти на фишингоустойчивую MFA (FIDO2/passkeys) и оповещать о регистрации новых MFA-устройств.",
    "Ввести разрешённые списки расширений браузера и запретить установку расширений в режиме разработчика.",
    "Обеспечить видимость действий с учётными записями и оповещения о несанкционированной выгрузке данных из облачных сервисов."
  ],
  "why_it_matters": "Вымогательство без шифрования через социальную инженерию обходит классическую MFA и средства защиты конечных точек: достаточно одного убедительного звонка, чтобы за минуты получить доступ к облачной почте и хранилищам с конфиденциальными данными.",
  "source_note": "Выжимка по первоисточнику — публикации Unit 42 (Palo Alto Networks) от 20.11.2026 по данным телеметрии и реагирования на инциденты. Точные числа жертв не приводятся; доли по отраслям и странам основаны на мониторинге поддоменов.",
  "en": {
    "tldr": "Unit 42 describes waves of vishing attacks by Com-affiliated groups (including Bling Libra, aka ShinyHunters) that accelerated markedly from August 2026 and end in data theft and extortion. It reveals two new clusters — CL-CRI-1264 (Vortex), focused mainly on healthcare, and CL-CRI-1274 (Cinder) — plus a malicious browser extension posing as \"Google Chrome\".",
    "summary": "Attackers call employees posing as IT support and direct them to subdomains tailored to each organisation (e.g. {company}.mfaregister[.]com), where an AiTM kit (including Doko's Panel) captures credentials and MFA approvals in real time. Within minutes they enrol their own MFA device, exfiltrate Microsoft 365, OneDrive and SharePoint data with scripts (python-httpx, python-requests, Microsoft Graph SDK) and send extortion messages to staff via Teams and email pointing to a Tor-hosted negotiation site. CL-CRI-1264 repeatedly reused a single Pixel 10a device across compromised accounts; CL-CRI-1274 avoided Duo MFA re-prompts by replaying a \"keep me signed in\" session token. In a CL-CRI-1192 (Helix) investigation Unit 42 found a \"Google Chrome\" extension (versions 1.6.111 and 1.6.112), sideloaded via Developer Mode, that logs keystrokes, steals Microsoft and Google cookies, localStorage and IndexedDB data, scans for QR codes, streams the webcam and provides remote control via the Chrome DevTools Protocol. Subdomain monitoring shows healthcare overtaking financial services as the top target in September 2026, and Australia's share rising from under 1% to about 13% in October. Unit 42 links the move away from encryption to faster intrusions and evading law enforcement, noting reported arrests of suspected Bling Libra members.",
    "key_findings": [
      "Typical chain: an \"IT support\" call → a personalised AiTM subdomain → capture of password and MFA → enrolment of the attacker's MFA device → cloud data exfiltration → extortion without encryption.",
      "New clusters from September 2026: CL-CRI-1264 (Vortex), focused on healthcare and pharma, and CL-CRI-1274 (Cinder), which replays session tokens to bypass Duo MFA; both overlap with UNC6671.",
      "Cluster CL-CRI-1192 (Helix) uses a malicious \"Google Chrome\" extension with keylogging, cookie theft, webcam streaming and remote control via chrome.debugger.",
      "In September 2026 healthcare overtook financial services as the top target; Australia became the second most targeted country after the US.",
      "The infrastructure is recognisable: domains with keywords such as sso, mfa, okta, passkey and oskey, .claims and .report TLDs, NiceNIC and Cnobin registrars, and redirects via Cloudflare Pages."
    ],
    "stats": [
      {
        "value": "~13%",
        "label": "share of Australian organisations among targeted subdomains in October 2026 (under 1% in August–September)"
      },
      {
        "value": "~2×",
        "label": "how much more often financial services were targeted than healthcare in August 2026, before the shift"
      },
      {
        "value": "7",
        "label": "tracked Com-affiliated groups and clusters"
      },
      {
        "value": "78%",
        "label": "share of extortion incidents without encryption in 2025 (per the 2026 Unit 42 Global IR Report)"
      }
    ],
    "recommendations": [
      "Tighten help desk identity verification and warn staff about \"IT\" calls asking them to follow a link.",
      "Move to phishing-resistant MFA (FIDO2/passkeys) and alert on new MFA device registrations.",
      "Enforce browser extension allowlists and block sideloading of extensions via Developer Mode.",
      "Establish visibility into identity actions and alert on unauthorised data exports from cloud services."
    ],
    "why_it_matters": "Encryption-free extortion via social engineering sidesteps classic MFA and endpoint protection: a single convincing phone call can yield access to cloud mail and storage holding sensitive data within minutes.",
    "source_note": "Summary based on the primary source — Unit 42 (Palo Alto Networks) post of 20 Nov 2026, drawing on telemetry and incident response engagements. Exact victim counts are not given; sector and country shares are based on subdomain monitoring."
  }
});
