RDB.add({
  "id": "2026-11-huntress-adversary-tactics-november",
  "vendor": "huntress",
  "title": "Threat View from the Lens of Huntress Adversary Tactics: November 2026",
  "title_ru": "Huntress: обзор тактик атакующих за ноябрь 2026 — червь SCKit через ScreenConnect, фишинг с device code и майнинг через ПО GeoVision",
  "url": "https://www.huntress.com/threat-library/adversary-tactics/november-2026",
  "pdf_url": "",
  "published": "2026-11-30",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "landscape",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "ScreenConnect",
    "MSP",
    "фишинг с device code",
    "криптомайнеры",
    "RMM-инструменты"
  ],
  "sectors": [
    "MSP",
    "Малый и средний бизнес"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Ежемесячный обзор SOC Huntress: червь SCKit через скомпрометированные панели ScreenConnect и уязвимое расширение поразил 288 хостов в 48 организациях в первой волне и 205 хостов в 41 организации во второй. Также — эксплуатация ScreenConnect CVE-2026-84869 против техников MSP, фишинг с device code под видом бронирования Teams и майнинг через ПО камер GeoVision в 13 организациях.",
  "summary": "В разделе «Угрозы в SOC» — фишинг с device code: фальшивый планировщик встреч Teams выдавал код устройства Microsoft за номер бронирования; тысячи гостевых сессий ScreenConnect с «криптобиржевыми» именами (KUCOIN-SRV, LAPTOP-BINANCE), связанных с кампанией CVE-2026-84869; цепочка майнинга 8–10 ноября через службу GeoVision (PowerShell, вмешательство в Defender, Go-загрузчик, XMRig). В «Быстрых реакциях» — цепочки эксплойтов 4EverAble2Shell и Agent2Shell против N-able N-central (в том числе после хотфикса 2026.4 HF2, при включённом Legacy API), эксплуатация ScreenConnect CVE-2026-84869 через загрузку batch-файла гостем (клиенты ниже 26.6.5) и червь SCKit. В мировом обзоре — уязвимости Java4Shell (CVE-2026-114938), NGINX2Shell (CVE-2026-123007, CVE-2026-123633) и эксплуатируемый 0-day Outlook CVE-2026-124194 (утечка NTLMv2-хэшей).",
  "key_findings": [
    "Червь SCKit через скомпрометированные панели ScreenConnect и стороннее расширение: волна 1 — не менее 288 хостов в 48 организациях, волна 2 (13 ноября) — 205 хостов в 41 организации.",
    "ScreenConnect CVE-2026-84869 использовалась против рабочих станций техников MSP: гость отправлял batch-файл, устанавливавший подменённый клиент.",
    "Майнинговая кампания через службы ПО видеонаблюдения GeoVision затронула 13 организаций (8–10 ноября).",
    "Фишинг с device code маскировался под бронирование встречи Teams и вёл жертву на настоящую страницу входа Microsoft.",
    "Для N-able N-central опубликованы цепочки эксплойтов, работавшие и после хотфикса 2026.4 HF2 (при открытом Legacy API)."
  ],
  "stats": [
    {
      "value": "288 хостов / 48 орг.",
      "label": "первая волна червя SCKit"
    },
    {
      "value": "205 хостов / 41 орг.",
      "label": "вторая волна SCKit (13 ноября)"
    },
    {
      "value": "13",
      "label": "организаций с майнингом через ПО GeoVision"
    }
  ],
  "actors": [],
  "malware": [
    "SCKit",
    "XMRig"
  ],
  "cves": [
    "CVE-2026-84869",
    "CVE-2026-114938",
    "CVE-2026-123007",
    "CVE-2026-123633",
    "CVE-2026-124194"
  ],
  "ttps": [
    "T1219",
    "T1190",
    "T1528",
    "T1566.002",
    "T1496.001",
    "T1053.005",
    "T1562.001",
    "T1187"
  ],
  "recommendations": [
    "Обновить клиенты техников ScreenConnect до 26.6.5+, проверить историю сессий, неожиданные расширения и передачи файлов со стороны гостей.",
    "Считать неожиданные запросы device code подозрительными и ограничить device code flow политиками условного доступа.",
    "Убрать из интернета ПО управления камерами и расследовать запуск оболочек и PowerShell службами GeoVision.",
    "Приоритетно поставить ноябрьские обновления Office (CVE-2026-124194) и проверить, включён ли и открыт ли Legacy API в N-able N-central."
  ],
  "why_it_matters": "Обзор показывает, что инструменты удалённого управления MSP стали главным каналом массовых компрометаций: один скомпрометированный ScreenConnect даёт доступ к десяткам клиентов сразу.",
  "source_note": "Выжимка по оригинальной публикации Huntress (30.11.2026). Цифры — по телеметрии и расследованиям SOC Huntress среди её клиентов (в основном малый и средний бизнес через MSP).",
  "en": {
    "tldr": "Huntress's monthly SOC review: the SCKit worm, spread via compromised ScreenConnect panels and a vulnerable extension, hit 288 hosts in 48 organisations in the first wave and 205 hosts in 41 organisations in the second. Also covered: exploitation of ScreenConnect CVE-2026-84869 against MSP technicians, device-code phishing disguised as Teams booking, and cryptomining via GeoVision camera software in 13 organisations.",
    "summary": "Threats seen in the SOC included device-code phishing in which a fake Teams meeting scheduler passed off a Microsoft device code as a booking reference; thousands of ScreenConnect guest sessions with crypto-exchange names (KUCOIN-SRV, LAPTOP-BINANCE) linked to the CVE-2026-84869 campaign; and a mining chain on 8-10 November via a GeoVision service (PowerShell, Defender tampering, a Go loader, XMRig). Rapid responses covered the 4EverAble2Shell and Agent2Shell exploit chains against N-able N-central (including after the 2026.4 HF2 hotfix, where the Legacy API is enabled), exploitation of ScreenConnect CVE-2026-84869 via guest-pushed batch files (clients below 26.6.5) and the SCKit worm. The global section covered Java4Shell (CVE-2026-114938), NGINX2Shell (CVE-2026-123007, CVE-2026-123633) and the exploited Outlook zero-day CVE-2026-124194 (NTLMv2 hash exposure).",
    "key_findings": [
      "The SCKit worm spread through compromised ScreenConnect panels and a third-party extension: wave 1 reached at least 288 hosts in 48 organisations, wave 2 (13 November) 205 hosts in 41 organisations.",
      "ScreenConnect CVE-2026-84869 was used against MSP technician workstations: a guest pushed a batch file that installed a rogue client.",
      "A mining campaign via GeoVision video-surveillance software services affected 13 organisations (8-10 November).",
      "Device-code phishing posed as a Teams meeting booking and sent victims to Microsoft's genuine sign-in page.",
      "Exploit chains were published for N-able N-central that worked even after the 2026.4 HF2 hotfix (with the Legacy API exposed)."
    ],
    "stats": [
      {
        "value": "288 hosts / 48 orgs",
        "label": "first wave of the SCKit worm"
      },
      {
        "value": "205 hosts / 41 orgs",
        "label": "second SCKit wave (13 November)"
      },
      {
        "value": "13",
        "label": "organisations hit by mining via GeoVision software"
      }
    ],
    "recommendations": [
      "Update ScreenConnect technician clients to 26.6.5+ and review session history, unexpected extensions and guest-side file transfers.",
      "Treat unexpected device-code requests as suspicious and restrict device code flow with Conditional Access.",
      "Remove camera-management software from internet exposure and investigate shells or PowerShell launched by GeoVision services.",
      "Prioritise the November Office updates (CVE-2026-124194) and check whether the N-able N-central Legacy API is enabled and exposed."
    ],
    "why_it_matters": "The review shows MSP remote management tools have become the main channel for mass compromise: a single compromised ScreenConnect instance gives access to dozens of customers at once.",
    "source_note": "Summary based on the original Huntress publication (30 November 2026). Figures come from Huntress SOC telemetry and investigations across its customer base (mostly SMBs served via MSPs)."
  }
});
