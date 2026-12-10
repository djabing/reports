RDB.add({
  "id": "2026-12-checkpoint-caspian-raven",
  "vendor": "checkpoint",
  "title": "Caspian Raven Targets Energy and Defense Across the Caucasus",
  "title_ru": "Caspian Raven: шпионская группировка атакует энергетику, оборонку и госорганы Каспийского региона через FortiGate, OWA и легитимные туннели",
  "url": "https://research.checkpoint.com/2026/caspian-raven-targets-energy-and-defense-across-the-caucasus/",
  "pdf_url": "",
  "published": "2026-12-09",
  "date_precision": "day",
  "added": "2026-12-10",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "туннелирование",
    "подбор паролей",
    "целевой фишинг",
    "пограничные устройства",
    "кража данных"
  ],
  "sectors": [
    "Энергетика",
    "Оборона",
    "Госсектор",
    "Авиация"
  ],
  "regions": [
    "Казахстан",
    "Узбекистан",
    "Армения",
    "Грузия",
    "Азербайджан",
    "Турция"
  ],
  "actors": [
    "Caspian Raven"
  ],
  "malware": [
    "Plink",
    "cloudflared",
    "Omnispray"
  ],
  "cves": [],
  "ttps": [
    "T1110.003",
    "T1566.001",
    "T1137.001",
    "T1572",
    "T1133",
    "T1114.002",
    "T1550.002",
    "T1090.003",
    "T1135"
  ],
  "tldr": "Check Point Research описала Caspian Raven — вероятно, государственную шпионскую группировку, которая с апреля 2026 года атакует госорганы, энергетику, оборонку и авиацию Каспийского региона (прежде всего Казахстан и Узбекистан). Цель — выгрузка почты из Microsoft Exchange; доступ через перебор паролей к FortiGate и OWA, целевой фишинг и легитимные туннели Plink и cloudflared.",
  "summary": "Группировка получает первоначальный доступ перебором паролей (Omnispray) к внешним FortiGate, SSL VPN и Outlook Web Access, а также через фишинговые документы. Макрос VBA в одном из них сохраняет копию документа как шаблон в папке автозагрузки Word, перебирает 96 доменов, похожих на новостные сайты, передаёт сведения о системе и ждёт ответа с маркером @--@, после которого исполняет присланный VBA-код; по механизму сохранения и проверки ответа документ похож на шаблоны группировки TAG-110 (пересекается с UAC-0063, которую CERT-UA со средней уверенностью связывает с APT28). Для интерактивного доступа Word запускал Plink с обратным SSH-туннелем, позже ставился cloudflared как служба Windows; в сети велось сканирование SMB. Почту выгружал Python-скрипт на exchangelib через EWS с аутентификацией pass-the-hash. Атакующий проводил соединения через три VPS, часть — с адресов Starlink, геолокированных в Болгарии; активность приходилась на рабочие дни в часовом поясе UTC+3, на VPS найдены признаки русскоязычного оператора. Разведка затрагивала также Пакистан, Бангладеш, Бутан; в августе связанный IP сканировал IP-камеру в Киеве.",
  "key_findings": [
    "Основная цель — сбор почты Microsoft Exchange организаций энергетики, оборонки, авиации и госсектора, прежде всего в Казахстане и Узбекистане.",
    "Первичный доступ — перебор паролей к FortiGate, SSL VPN и OWA, а также фишинг с макросом, закрепляющимся как шаблон Word.",
    "Вместо собственного бэкдора — легитимные инструменты: обратный SSH-туннель через Plink и cloudflared, установленный как служба.",
    "Почта выгружалась через EWS с аутентификацией pass-the-hash; скомпрометированные ящики, вероятно, использовались для дальнейших фишинговых рассылок.",
    "Атрибуция осторожная: сходство с шаблонами TAG-110, русскоязычный хостинг, рабочие часы UTC+3; точное местоположение оператора не установлено."
  ],
  "stats": [
    {
      "value": "6",
      "label": "стран с подтверждёнными целями в Каспийском регионе и Закавказье"
    },
    {
      "value": "96",
      "label": "доменов-«новостных сайтов» в списке C2 макроса"
    },
    {
      "value": "3",
      "label": "VPS-узла в цепочке перед доступом к сети жертвы"
    },
    {
      "value": "апрель 2026",
      "label": "начало отслеживаемой активности"
    }
  ],
  "recommendations": [
    "Включить MFA и защиту от перебора паролей на FortiGate, SSL VPN и OWA, отслеживать массовые неудачные входы.",
    "Обновить Office и блокировать макросы в документах из интернета; контролировать шаблоны в папке автозагрузки Word.",
    "Выявлять запуск Plink из процессов Office и установку cloudflared как службы на рабочих станциях.",
    "Мониторить доступ к Exchange через EWS и NTLM-аутентификацию с нетипичных узлов."
  ],
  "why_it_matters": "Кампания показывает, как шпионская группировка добивается долгосрочного доступа к почте стратегических организаций региона без собственного ВПО — только перебором паролей и легитимными туннелями, что затрудняет обнаружение сигнатурными средствами.",
  "source_note": "Проверена публикация Check Point Research от 09.12.2026 с индикаторами компрометации. Атрибуция — оценка Check Point (вероятно государственная шпионская группировка); связь с TAG-110 основана на сходстве техник. Техники MITRE ATT&CK сопоставлены редакцией портала по описанию.",
  "en": {
    "tldr": "Check Point Research described Caspian Raven, a likely state-aligned espionage actor that since April 2026 has targeted government, energy, defence and aviation organisations in the Caspian region (primarily Kazakhstan and Uzbekistan). Its goal is collecting Microsoft Exchange mail; access comes via password spraying against FortiGate and OWA, spear-phishing and legitimate Plink and cloudflared tunnels.",
    "summary": "The actor gains initial access by password spraying (Omnispray) against internet-facing FortiGate, SSL VPN and Outlook Web Access, and through phishing documents. A VBA macro in one of them saves the document as a template in Word's startup folder, cycles through 96 news-like domains, sends host information and waits for a response with the @--@ marker before executing the supplied VBA code; its persistence and response-checking logic resembles Word templates attributed to TAG-110 (which overlaps with UAC-0063, linked by CERT-UA to APT28 with medium confidence). For interactive access, Word launched Plink with a reverse SSH tunnel, and cloudflared was later installed as a Windows service; SMB scanning was observed in the network. Mail was collected by a Python exchangelib script over EWS using pass-the-hash authentication. The actor routed connections through three VPSs, some from Starlink addresses geolocated to Bulgaria; activity matched weekday working hours in UTC+3, and VPS artefacts suggest a Russian-speaking operator. Reconnaissance also touched Pakistan, Bangladesh and Bhutan; in August a linked IP probed an IP camera in Kyiv.",
    "key_findings": [
      "The main objective is collecting Microsoft Exchange mail from energy, defence, aviation and government organisations, primarily in Kazakhstan and Uzbekistan.",
      "Initial access via password spraying against FortiGate, SSL VPN and OWA, plus phishing with a macro that persists as a Word template.",
      "Instead of a custom backdoor, legitimate tools: a reverse SSH tunnel via Plink and cloudflared installed as a service.",
      "Mail was pulled over EWS using pass-the-hash; compromised mailboxes were likely used for follow-on phishing.",
      "Attribution is cautious: overlap with TAG-110 templates, Russian-speaking hosting, UTC+3 working hours; the operator's location is uncertain."
    ],
    "stats": [
      {
        "value": "6",
        "label": "countries with confirmed targets in the Caspian region and South Caucasus"
      },
      {
        "value": "96",
        "label": "news-like domains in the macro's C2 list"
      },
      {
        "value": "3",
        "label": "VPS hops before reaching a victim network"
      },
      {
        "value": "April 2026",
        "label": "start of tracked activity"
      }
    ],
    "recommendations": [
      "Enforce MFA and password-spraying protection on FortiGate, SSL VPN and OWA, and monitor bursts of failed logons.",
      "Update Office and block macros in internet-sourced documents; monitor templates in Word's startup folder.",
      "Detect Plink launched by Office processes and cloudflared installed as a service on workstations.",
      "Monitor Exchange access over EWS and NTLM authentication from unusual hosts."
    ],
    "why_it_matters": "The campaign shows how an espionage actor gains long-term access to strategic organisations' mail without custom malware, using only password spraying and legitimate tunnels, which makes signature-based detection harder.",
    "source_note": "The Check Point Research post of 9 December 2026 with indicators of compromise was reviewed. Attribution is Check Point's assessment (likely state-aligned espionage actor); the TAG-110 link rests on technique overlap. MITRE ATT&CK techniques were mapped by the portal from the description."
  }
});
