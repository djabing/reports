RDB.add({
  "id": "2026-12-huntress-terminalfix-hands-on-keyboard",
  "vendor": "huntress",
  "title": "Verified, Part 1: A TerminalFix Lure to Hands-on-Keyboard Intrusion",
  "title_ru": "Huntress: приманка TerminalFix — от фальшивой проверки Cloudflare до кражи кустов реестра и бокового перемещения за два часа",
  "url": "https://www.huntress.com/blog/terminalfix-lure-hands-on-keyboard-intrusion",
  "pdf_url": "",
  "published": "2026-12-15",
  "date_precision": "day",
  "added": "2026-12-16",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "ClickFix",
    "DLL sideloading",
    "кража учётных данных",
    "латеральное перемещение",
    "pass-the-hash"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "Impacket"
  ],
  "cves": [],
  "ttps": [
    "T1204.004",
    "T1189",
    "T1574.002",
    "T1547.001",
    "T1053.005",
    "T1564.001",
    "T1003.002",
    "T1003.004",
    "T1550.002",
    "T1021.006",
    "T1021.001",
    "T1562.001",
    "T1113"
  ],
  "tldr": "Huntress описала вариант ClickFix, в котором фальшивая проверка Cloudflare на взломанном сайте просит вставить команду в Windows Terminal, а не в окно «Выполнить». За два часа оператор получил права SYSTEM, похитил кусты реестра SAM/SYSTEM/SECURITY и переместился на сервер с хешем локального администратора.",
  "summary": "Цепочка wt.exe → WindowsTerminal.exe → powershell.exe обходит детекты, ищущие PowerShell от explorer.exe; команда сначала проверяла имя домена AD и членство в нём. Затем подписанный коммерческий антишпионский бинарь подгружал вредоносную DLL, закреплялся через ключ Run «snowflake», а второй C2-клиент на Python туннелировал трафик через WebSocket поверх TLS. Через час к хосту подключился оператор: за секунду — разведка домена, восемь UAC-запросов за 40 секунд (один подтверждён), задача планировщика от SYSTEM, выгрузка кустов реестра через RegSaveKey без reg save и их отправка наружу. Через девять минут — вход на сервер по NTLM с хешем локального администратора, попытка Impacket smbexec (Defender удалил его через 18 секунд), затем WinRM и RDP. Папки маскировались под ПО резервного копирования (Commvault, Arcserve, Veritas), Defender отключался политикой. Набор действий типичен для подготовки к шифрованию; атаку остановили до этой стадии.",
  "key_findings": [
    "Перенос ClickFix в Windows Terminal ломает детекты, завязанные на родительский процесс explorer.exe.",
    "От вставки команды до кражи учётных данных сервера и нескольких уровней закрепления прошло около двух часов.",
    "Кусты реестра сняты через скомпилированный на лету C# с RegSaveKey — без командных утилит, которые ловят правила детектирования.",
    "Общий пароль локального администратора позволил переместиться на сервер с одним украденным хешем.",
    "Атакующий маскировал папки под ПО резервного копирования — характерный признак подготовки к шифрованию."
  ],
  "stats": [
    {
      "value": "~2 ч",
      "label": "от вставки команды до бокового перемещения и закрепления"
    },
    {
      "value": "8",
      "label": "UAC-запросов за 40 секунд, один из которых был подтверждён"
    },
    {
      "value": "9 мин",
      "label": "от кражи кустов реестра до входа на сервер"
    }
  ],
  "recommendations": [
    "Обучать пользователей распознавать ClickFix и фальшивые проверки «я не робот».",
    "Детектировать PowerShell с загрузкой из сети, запущенный из безголового conhost, независимо от родителя; рассмотреть блокировку wt.exe для обычных пользователей через AppLocker/WDAC.",
    "Использовать уникальные пароли локальных администраторов (LAPS).",
    "После кражи кустов реестра сбрасывать локальные и сервисные учётные записи, пароль машинной учётной записи и пароли пользователей, входивших на хост."
  ],
  "why_it_matters": "ClickFix продолжает эволюционировать в обход детектов, а путь от одного клика до доступа к серверам занимает считаные часы.",
  "source_note": "Исследование Huntress (James Northey) от 15.12.2026, первая часть из двух; ID техник MITRE ATT&CK сопоставлены редакцией по описанию.",
  "en": {
    "tldr": "Huntress described a ClickFix variant where a fake Cloudflare check on a compromised site asks the user to paste a command into Windows Terminal instead of the Run dialog. Within two hours the operator gained SYSTEM, stole the SAM/SYSTEM/SECURITY hives and moved to a server using the local administrator hash.",
    "summary": "The wt.exe -> WindowsTerminal.exe -> powershell.exe chain evades detections that look for PowerShell spawned by explorer.exe; the command first checked the AD domain name and join status. A signed commercial anti-spyware binary then side-loaded a malicious DLL, persisted via a 'snowflake' Run key, and a second Python C2 client tunnelled traffic over WebSocket over TLS. An operator connected an hour later: domain reconnaissance within a second, eight UAC prompts in 40 seconds (one approved), a SYSTEM scheduled task, and hive dumping via RegSaveKey rather than reg save, followed by upload. Nine minutes later came an NTLM logon to a server with the local admin hash, an Impacket smbexec attempt (removed by Defender after 18 seconds), then WinRM and RDP. Folders were disguised as backup software (Commvault, Arcserve, Veritas) and Defender was disabled via policy. The toolkit matches pre-ransomware staging; the intrusion was contained before that stage.",
    "key_findings": [
      "Moving ClickFix into Windows Terminal breaks detections tied to the explorer.exe parent process.",
      "About two hours passed from the paste to stolen server credentials and multiple persistence layers.",
      "Hives were dumped via on-the-fly compiled C# using RegSaveKey, avoiding command-line tools that detections catch.",
      "A shared local administrator password allowed movement to a server with a single stolen hash.",
      "The attacker disguised folders as backup software, a typical sign of pre-ransomware staging."
    ],
    "stats": [
      {
        "value": "~2 h",
        "label": "from command paste to lateral movement and persistence"
      },
      {
        "value": "8",
        "label": "UAC prompts in 40 seconds, one of which was approved"
      },
      {
        "value": "9 min",
        "label": "from hive theft to server logon"
      }
    ],
    "recommendations": [
      "Train users to recognise ClickFix and fake 'verify you are human' pages.",
      "Detect PowerShell download cradles launched from headless conhost regardless of parent; consider blocking wt.exe for standard users via AppLocker/WDAC.",
      "Use unique local administrator passwords (LAPS).",
      "After hive theft, reset local and service accounts, the machine account password and passwords of users who logged on to the host."
    ],
    "why_it_matters": "ClickFix keeps evolving to evade detections, and the path from one click to server access takes only hours.",
    "source_note": "Huntress research by James Northey, 15 Dec 2026, part one of two; MITRE ATT&CK technique IDs were mapped by the editors from the description."
  }
});
