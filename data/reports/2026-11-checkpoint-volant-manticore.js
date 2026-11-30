RDB.add({
  "id": "2026-11-checkpoint-volant-manticore",
  "vendor": "checkpoint",
  "title": "Volant Manticore: Flying Under the Radar",
  "title_ru": "Volant Manticore: полёт ниже радаров",
  "url": "https://research.checkpoint.com/2026/volant-manticore-flying-under-the-radar/",
  "pdf_url": "",
  "published": "2026-11-24",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "государственные группировки",
    "новая группа",
    "фишинг",
    "бэкдор",
    "легитимные инструменты",
    "учётные данные"
  ],
  "sectors": [
    "Телеком",
    "Авиация",
    "Критическая инфраструктура",
    "Госсектор",
    "Здравоохранение"
  ],
  "regions": [
    "Европа",
    "Ближний Восток",
    "Саудовская Аравия",
    "Иран"
  ],
  "tldr": "Check Point Research описала ранее неизвестную иранскую группировку Volant Manticore, связанную с MOIS, — по оценке исследователей, первую иранскую группу, для которой Кипр стал основной целью шпионажа. Группа использует новый бэкдор KuboShell с управлением через IPFS и пост-эксплуатационный фреймворк Homa, а с сентября 2026 года резко переключилась на здравоохранение Саудовской Аравии.",
  "summary": "Расследование началось в июле 2026 года с поддельного резюме вымышленной специалистки «Athena Marinou» (сгенерированной ИИ), направленного кипрской авиакомпании, а активность удалось проследить до сентября 2025 года. Ссылка в резюме вела на архив на Catbox с бэкдором KuboShell — 64-битным Windows-имплантом, который использует IPFS и коммерческий pinning-сервис Pinata как канал управления: идентифицирует жертву по MAC-адресу, раз в 60 секунд забирает команды и выполняет их через скрытый PowerShell. KuboShell служит «разведчиком»: после базовой разведки (quser, whoami, ipconfig) операторы разворачивают трёхступенчатый фреймворк Homa (PowerShell-стейджер, PowerShell-загрузчик с XOR-декодированием и JavaScript-бэкдор), клиент которого — переписанный на JavaScript клиент MuddyC2Go группировки MuddyWater. Помимо собственного ВПО группа применяет RMM-инструменты (MeshCentral, NetLock RMM, N-able) и кампании по сбору учётных данных: зарегистрированы домены, имитирующие кипрские телеком-компании и авиакомпании (в том числе поддомен под ADFS-страницу Aegean Airlines), замечен сервис GoPhish. В январе 2026 года, вероятно, атаковалась кипрская госструктура документом MilitaryHeritageProposal.doc с VBA-бэкдором. С сентября 2026 года, на фоне эскалации между Саудовской Аравией и хуситами, группа перешла к массовым рассылкам против саудовских организаций (прежде всего здравоохранения) с признаками спешки: отладочные строки в KuboShell, переиспользование кипрской инфраструктуры, открытый каталог на новом VPS. Утечки из тестовых сред показали как минимум двух операторов, тестирование инструментов против антивирусов и VPN-клиенты Fortinet SSL VPN, что указывает на доступ к сетям жертв через корпоративный удалённый доступ. Check Point с высокой уверенностью относит группу к иранским, со средней — связывает с MOIS и считает её ответвлением бывших операторов MuddyWater.",
  "key_findings": [
    "Volant Manticore — ранее не описанная иранская группа; по оценке Check Point, первая иранская группа, выбравшая Кипр основной целью шпионажа (телеком, авиакомпании, критическая инфраструктура).",
    "Новый бэкдор KuboShell использует IPFS через сервис Pinata как канал управления; он служит первичным плацдармом перед развёртыванием фреймворка Homa.",
    "Третья ступень Homa — JavaScript-реимплементация клиента MuddyC2Go: совпадают формат URI, формат POST-запросов и начальное сообщение «hi»; это позволяет сохранить прежнюю серверную часть.",
    "Инфраструктура совмещает управление RMM (MeshCentral, NetLock RMM) и фишинг учётных данных: домены имитируют кипрских операторов связи и авиакомпании, обнаружен GoPhish.",
    "С сентября 2026 года фокус резко сместился на Саудовскую Аравию, в первую очередь на здравоохранение; рассылки стали массовыми, а развёртывание — поспешным.",
    "Check Point оценивает группу как бывших операторов MuddyWater, работающих отдельным кластером: используется старый, уже выведенный MuddyWater фреймворк, а время активности соответствует рабочим часам Ирана (UTC+3:30)."
  ],
  "stats": [
    {
      "value": "60 с",
      "label": "интервал опроса команд KuboShell через IPFS/Pinata"
    },
    {
      "value": "12",
      "label": "доменов в таблице инфраструктуры, связанной с группой"
    },
    {
      "value": "сентябрь 2025",
      "label": "самая ранняя прослеженная активность"
    },
    {
      "value": "3",
      "label": "ступени фреймворка Homa"
    }
  ],
  "actors": [
    "Volant Manticore",
    "MuddyWater"
  ],
  "malware": [
    "KuboShell",
    "Homa Framework",
    "MuddyC2Go",
    "NetLock RMM",
    "MeshCentral",
    "N-able RMM",
    "GoPhish"
  ],
  "cves": [],
  "ttps": [
    {
      "id": "T1566.002",
      "name": "Phishing: Spearphishing Link"
    },
    {
      "id": "T1204.002",
      "name": "User Execution: Malicious File"
    },
    {
      "id": "T1059.001",
      "name": "Command and Scripting Interpreter: PowerShell"
    },
    {
      "id": "T1059.007",
      "name": "Command and Scripting Interpreter: JavaScript"
    },
    {
      "id": "T1059.005",
      "name": "Command and Scripting Interpreter: Visual Basic"
    },
    {
      "id": "T1102",
      "name": "Web Service"
    },
    {
      "id": "T1219",
      "name": "Remote Access Tools"
    },
    {
      "id": "T1027",
      "name": "Obfuscated Files or Information"
    },
    {
      "id": "T1586.002",
      "name": "Compromise Accounts: Email Accounts"
    },
    {
      "id": "T1133",
      "name": "External Remote Services"
    }
  ],
  "recommendations": [
    "Организациям Кипра и Саудовской Аравии (телеком, авиация, здравоохранение, госсектор) не считать Volant Manticore частью MuddyWater при построении детектов: проверить сигнатуры на KuboShell и Homa и опубликованные индикаторы.",
    "Контролировать установку и сетевую активность RMM-инструментов (NetLock RMM, MeshCentral, N-able), не входящих в утверждённый перечень.",
    "Отслеживать обращения рабочих станций к IPFS-шлюзам и API Pinata и запуск скрытого PowerShell из процессов, маскирующихся под PDF-приложения.",
    "Усилить защиту корпоративного удалённого доступа и почты: MFA, мониторинг входов с новых устройств, обучение распознаванию поддельных резюме и приглашений на семинары."
  ],
  "why_it_matters": "Кейс показывает, как дробится иранская киберэкосистема: отколовшаяся группа совмещает старый инструментарий MuddyWater с новыми имплантами и быстро меняет цели вслед за геополитикой. Защита, привязанная к атрибуции «это MuddyWater», рискует пропустить такую активность.",
  "source_note": "Выжимка по публикации Check Point Research от 24.11.2026; индикаторы компрометации приведены в первоисточнике.",
  "en": {
    "tldr": "Check Point Research has described a previously undocumented Iranian group, Volant Manticore, linked to MOIS — in the researchers' assessment, the first Iranian group to make Cyprus a primary espionage target. The group uses a new IPFS-controlled backdoor, KuboShell, and the Homa post-compromise framework, and in September 2026 abruptly pivoted to Saudi healthcare.",
    "summary": "The investigation began in July 2026 with a fake CV of a fictitious, AI-generated professional, 'Athena Marinou', sent to a Cyprus-based airline; the activity was traced back to September 2025. The CV link led to a Catbox-hosted archive delivering KuboShell, a 64-bit Windows implant that uses IPFS and the commercial pinning service Pinata for command and control: it identifies victims by MAC address, polls for commands every 60 seconds and runs them via hidden PowerShell. KuboShell acts as a guardrail: after basic reconnaissance (quser, whoami, ipconfig) the operators deploy the three-stage Homa Framework (PowerShell stager, XOR-decoding PowerShell loader and a JavaScript backdoor), whose client is a JavaScript reimplementation of MuddyWater's MuddyC2Go client. Beyond custom malware, the group uses RMM tools (MeshCentral, NetLock RMM, N-able) and credential-harvesting campaigns: domains impersonate Cypriot telecoms and airlines (including a subdomain mirroring Aegean Airlines' ADFS page), and a GoPhish service was observed. In January 2026 a likely Cypriot government entity was targeted with MilitaryHeritageProposal.doc carrying a VBA backdoor. From September 2026, amid escalating Saudi–Houthi hostilities, the group shifted to broad phishing against Saudi organisations, mainly healthcare, with signs of haste: debug strings in KuboShell, reused Cyprus-themed infrastructure and an exposed open directory on a new VPS. Leaks from test environments revealed at least two operators, testing of tooling against antivirus products and Fortinet SSL VPN clients, suggesting access to victim networks via enterprise remote access. Check Point assesses with high confidence that the group is Iran-nexus, with medium confidence that it is linked to MOIS, and believes it is a spin-off of former MuddyWater operators.",
    "key_findings": [
      "Volant Manticore is a previously undocumented Iranian group; Check Point believes it is the first Iranian group to make Cyprus a primary espionage target (telecoms, airlines, critical infrastructure).",
      "The new KuboShell backdoor uses IPFS via the Pinata service as its C2 channel and serves as an initial foothold before the Homa Framework is deployed.",
      "Homa's third stage is a JavaScript reimplementation of the MuddyC2Go client: URI pattern, POST format and the initial 'hi' message match, letting the group keep the old server-side component.",
      "The infrastructure combines RMM management (MeshCentral, NetLock RMM) with credential phishing: domains impersonate Cypriot telecom operators and airlines, and GoPhish was observed.",
      "Since September 2026 the focus has shifted abruptly to Saudi Arabia, primarily healthcare; phishing became broad and deployment rushed.",
      "Check Point assesses the group to be former MuddyWater operators running a separate cluster: it relies on an older framework MuddyWater has retired, and operator activity matches Iranian working hours (UTC+3:30)."
    ],
    "stats": [
      {
        "value": "60 s",
        "label": "KuboShell command polling interval via IPFS/Pinata"
      },
      {
        "value": "12",
        "label": "domains in the group's infrastructure table"
      },
      {
        "value": "Sep 2025",
        "label": "earliest traced activity"
      },
      {
        "value": "3",
        "label": "stages of the Homa Framework"
      }
    ],
    "recommendations": [
      "Organisations in Cyprus and Saudi Arabia (telecoms, aviation, healthcare, government) should not treat Volant Manticore as part of MuddyWater when building detections: check coverage for KuboShell and Homa and the published indicators.",
      "Monitor installation and network activity of RMM tools (NetLock RMM, MeshCentral, N-able) that are not on the approved list.",
      "Watch for workstation traffic to IPFS gateways and the Pinata API, and for hidden PowerShell launched by processes masquerading as PDF software.",
      "Harden enterprise remote access and email: MFA, monitoring of sign-ins from new devices, and training to spot fake CVs and seminar invitations."
    ],
    "why_it_matters": "The case shows how Iran's cyber ecosystem keeps splintering: a spin-off group combines old MuddyWater tooling with new implants and quickly retargets in line with geopolitics. Defences anchored on the attribution 'this is MuddyWater' risk missing such activity.",
    "source_note": "Summary based on the Check Point Research publication of 24 Nov 2026; indicators of compromise are listed in the original."
  }
});
