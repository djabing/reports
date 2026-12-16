RDB.add({
  "id": "2026-12-kaspersky-silver-fox-valleyrat-belarus",
  "vendor": "kaspersky-securelist",
  "title": "Tracking Silver Fox in Belarus: from messenger phishing to ValleyRAT",
  "title_ru": "Kaspersky: Silver Fox расширяет географию — фишинг в Telegram и ValleyRAT против организации в Беларуси",
  "url": "https://securelist.com/tr/valleyrat-targets-belarus/122281/",
  "pdf_url": "",
  "published": "2026-12-15",
  "date_precision": "day",
  "added": "2026-12-16",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "фишинг в мессенджерах",
    "DLL sideloading",
    "process hollowing",
    "бэкдоры"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Беларусь",
    "Китай"
  ],
  "actors": [
    "Silver Fox"
  ],
  "malware": [
    "ValleyRAT",
    "Winos 4.0"
  ],
  "cves": [],
  "ttps": [
    "T1566.003",
    "T1204.002",
    "T1059.001",
    "T1574.002",
    "T1547.001",
    "T1055.012",
    "T1027",
    "T1070.001",
    "T1548.002"
  ],
  "tldr": "В октябре 2026 года Kaspersky зафиксировала цепочку заражения ValleyRAT (Winos 4.0) у организации в Беларуси: архив «срочный заказ на закупку.zip» пришёл через Telegram. Атака приписана Silver Fox со средней уверенностью; раньше группа работала по Азии и России.",
  "summary": "Жертва получила в Telegram ZIP-архив с LNK-файлом. Ярлык запускал обфусцированный PowerShell, который скачивал архив Yonhu-55.zip в %APPDATA%\\Adobe и запускал подписанные легитимные программы: chgport.exe (компонент Tonghuashun) подгружал вредоносную LoggerCollector.dll, а vmtoolsd.exe из VMware Tools — gmodule-2.0.dll, прописывавшую автозапуск. LoggerCollector.dll расшифровывала шеллкод BBC.bin (XOR 0x14) и внедряла его в rundll32.exe через process hollowing. Шеллкод скачивал с C2 в Гонконге (порт 8088) следующий этап, который загружал модуль Online (myABC.dll) и основной модуль ValleyRAT (myDCB.dll) — сбор данных о системе, скриншоты, запуск команд, кража учётных данных QQ/TIM, очистка журналов событий и обход UAC. Похожая цепочка найдена на хостах в Китае, но без фишинга через Telegram. Региональных доработок ВПО нет — это готовый инструмент, который легко перенести на другие страны.",
  "key_findings": [
    "Первичный вектор — фишинг через Telegram с русскоязычной приманкой о закупке, а не почта.",
    "Используются две подписанные легитимные программы (компонент Tonghuashun и vmtoolsd.exe из VMware Tools) для подгрузки вредоносных DLL.",
    "Полезная нагрузка не хранится на диске в открытом виде: шеллкод расшифровывается XOR и внедряется в rundll32.exe, модули ValleyRAT хранятся в реестре.",
    "ValleyRAT удаляет данные браузеров и Telegram, очищает журналы Application/Security/System и умеет обходить UAC.",
    "Инфраструктура размещена в Сингапуре, Японии и Гонконге; сервер доставки использовался и в инцидентах за пределами Беларуси."
  ],
  "stats": [
    {
      "value": "4",
      "label": "IP-адреса инфраструктуры доставки и C2 (Сингапур, Япония, Гонконг)"
    },
    {
      "value": "307 214 байт",
      "label": "размер второго этапа, скачиваемого шеллкодом с C2"
    },
    {
      "value": "октябрь 2026",
      "label": "когда обнаружена цепочка заражения"
    }
  ],
  "recommendations": [
    "Ограничить запуск LNK и PowerShell из архивов, полученных через мессенджеры, и обучить сотрудников распознавать такие приманки.",
    "Отслеживать запуск подписанных программ из %APPDATA% и подгрузку ими нетипичных DLL.",
    "Мониторить изменения ключей автозапуска и запуск rundll32.exe без параметров.",
    "Заблокировать индикаторы из отчёта и проверить журналы на их появление."
  ],
  "why_it_matters": "Silver Fox переносит отработанный в Азии набор инструментов на страны СНГ, а мессенджеры становятся основным каналом доставки ВПО для корпоративных пользователей.",
  "source_note": "Исследование Kaspersky на Securelist (раздел Threat Response) от 15.12.2026 и пресс-релиз «Silver Fox expands attack geography with new campaign»; отрасль жертвы не раскрыта.",
  "en": {
    "tldr": "In October 2026 Kaspersky found a ValleyRAT (Winos 4.0) infection chain at an organisation in Belarus, delivered as an 'urgent purchase order' ZIP via Telegram. The attack is attributed to Silver Fox with medium confidence; the group previously targeted Asia and Russia.",
    "summary": "The victim received a ZIP with an LNK file over Telegram. The shortcut ran obfuscated PowerShell that downloaded Yonhu-55.zip into %APPDATA%\\Adobe and launched signed legitimate binaries: chgport.exe (a Tonghuashun component) side-loaded a malicious LoggerCollector.dll, and vmtoolsd.exe from VMware Tools loaded gmodule-2.0.dll, which set up Run-key persistence. LoggerCollector.dll decrypted the BBC.bin shellcode (XOR 0x14) and injected it into rundll32.exe via process hollowing. The shellcode pulled the next stage from a Hong Kong C2 on port 8088, which loaded the Online module (myABC.dll) and the main ValleyRAT module (myDCB.dll): system profiling, screenshots, command execution, QQ/TIM credential theft, event log clearing and UAC bypass. A similar chain was seen on hosts in China without the Telegram lure. The malware has no region-specific changes, suggesting an off-the-shelf toolset that can easily be reused elsewhere.",
    "key_findings": [
      "Initial access was phishing via Telegram with a Russian-language purchase-order lure rather than email.",
      "Two signed legitimate binaries (a Tonghuashun component and vmtoolsd.exe from VMware Tools) were abused to side-load malicious DLLs.",
      "The payload is never stored in clear on disk: shellcode is XOR-decrypted and injected into rundll32.exe, and ValleyRAT modules are stored in the registry.",
      "ValleyRAT deletes browser and Telegram data, clears Application/Security/System logs and can bypass UAC.",
      "Infrastructure sits in Singapore, Japan and Hong Kong; the delivery server was also used in incidents outside Belarus."
    ],
    "stats": [
      {
        "value": "4",
        "label": "delivery and C2 IP addresses (Singapore, Japan, Hong Kong)"
      },
      {
        "value": "307,214 bytes",
        "label": "size of the second stage downloaded by the shellcode"
      },
      {
        "value": "October 2026",
        "label": "when the infection chain was discovered"
      }
    ],
    "recommendations": [
      "Restrict execution of LNK files and PowerShell from archives received via messengers and train staff to spot such lures.",
      "Monitor signed binaries running from %APPDATA% and loading unusual DLLs.",
      "Alert on Run-key changes and rundll32.exe launched without parameters.",
      "Block the indicators from the report and hunt for them in logs."
    ],
    "why_it_matters": "Silver Fox is moving a toolset honed in Asia to CIS countries, and messengers are becoming a primary malware delivery channel for corporate users.",
    "source_note": "Kaspersky research on Securelist (Threat Response section), 15 Dec 2026, and the press release 'Silver Fox expands attack geography with new campaign'; the victim's sector was not disclosed."
  }
});
