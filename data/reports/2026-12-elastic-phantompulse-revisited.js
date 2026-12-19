RDB.add({
  "id": "2026-12-elastic-phantompulse-revisited",
  "vendor": "elastic",
  "title": "PHANTOMPULSE revisited: a new resolver and persistent PowerShell",
  "title_ru": "Elastic: PHANTOMPULSE закрыл перехват C2 через блокчейн и получил встроенный PowerShell",
  "url": "https://www.elastic.co/security-labs/threat-command/phantompulse-blockchain-c2-powershell",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "other",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "блокчейн",
    "обфускация",
    "обход детектирования",
    "анализ ВПО",
    "бэкдоры"
  ],
  "sectors": [],
  "regions": [],
  "actors": [],
  "malware": [
    "PHANTOMPULSE",
    "PSBridge"
  ],
  "cves": [],
  "ttps": [
    "T1059.001",
    "T1620",
    "T1055",
    "T1497",
    "T1140",
    "T1027",
    "T1102",
    "T1071.001",
    "T1573"
  ],
  "tldr": "Elastic Security Labs описала обновлённый имплант PHANTOMPULSE: операторы закрыли слабость, позволявшую любому перенаправить C2 одной транзакцией в блокчейне, и добавили выполнение PowerShell внутри собственного процесса без запуска powershell.exe.",
  "summary": "PHANTOMPULSE по-прежнему получает адрес C2 из транзакций в Ethereum, Base и Optimism через API Blockscout, но теперь ключ декодирования выводится HMAC-SHA256 из встроенного 32-байтного секрета и адреса кошелька, а 16-байтный nonce из транзакции задаёт XOR-поток; фиксированный префикс 0x580c, на который опирались охотники за угрозами, исчез. Резолвер проверяет, что отправитель транзакции совпадает с заданным кошельком, — синкхолинг через чужую транзакцию больше невозможен. Встроенная .NET-библиотека PSBridge использует System.Management.Automation внутри процесса импланта и управляется тремя командами (ps_start, ps_exec, ps_stop). Отдельный загрузчик проверяет отладчики, число процессоров и средства анализа, расшифровывает полезную нагрузку из ресурса PE (собственный Base64, XOR, AES-256-CBC) и отображает её в память легитимной DLL (apphelp.dll или propsys.dll). Задержки повторных подключений растут до 5, 15 и 60 минут после 50, 100 и 200 неудачных попыток. Угроза активна; оператор не атрибутирован.",
  "key_findings": [
    "Операторы исправили уязвимость своего C2-резолвера: теперь принимаются только транзакции с заданного кошелька, что закрыло возможность синкхолинга.",
    "Старый индикатор поиска — префикс 0x580c в данных транзакций — больше не работает.",
    "PSBridge выполняет PowerShell внутри процесса импланта, поэтому powershell.exe в телеметрии не появляется.",
    "Загрузчик внедряет полезную нагрузку в память легитимных системных DLL с откатом на VirtualAlloc."
  ],
  "stats": [
    {
      "value": "3",
      "label": "блокчейн-сети для получения C2 (Ethereum, Base, Optimism)"
    },
    {
      "value": "3",
      "label": "команды управления PSBridge"
    },
    {
      "value": "32 байта",
      "label": "встроенный секрет для вывода ключа HMAC-SHA256"
    }
  ],
  "recommendations": [
    "Искать загрузку System.Management.Automation в процессах, не являющихся хостами PowerShell.",
    "Отслеживать файлы psb_*.dll и psb_*.out во временном каталоге и обращения к API Blockscout с рабочих станций, которым они не нужны.",
    "Не полагаться на префикс 0x580c при поиске C2 в данных транзакций; использовать опубликованные хеши, домены и адрес кошелька."
  ],
  "why_it_matters": "Блокчейн как устойчивый канал управления развивается: операторы оперативно закрывают слабости, найденные исследователями, и защитникам приходится переходить на поведенческие детекты.",
  "source_note": "Elastic Security Labs (автор — Salim Bitam), 10.12.2026; продолжение более раннего исследования Elastic. Опубликованы IOC (хеши, домены, кошелёк, транзакции). Техники ATT&CK сопоставлены по описанию поведения.",
  "en": {
    "tldr": "Elastic Security Labs describes an updated PHANTOMPULSE implant: its operators closed the weakness that let anyone redirect C2 with a single blockchain transaction and added in-process PowerShell execution without spawning powershell.exe.",
    "summary": "PHANTOMPULSE still reads its C2 URL from transactions on Ethereum, Base and Optimism via Blockscout APIs, but the decoding key is now derived with HMAC-SHA256 from an embedded 32-byte secret and the wallet address, and a 16-byte nonce from the transaction drives an XOR stream; the fixed 0x580c prefix hunters relied on is gone. The resolver checks that the transaction sender matches the configured wallet, so sinkholing via someone else's transaction no longer works. An embedded .NET library, PSBridge, uses System.Management.Automation inside the implant process and is driven by three commands (ps_start, ps_exec, ps_stop). A separate loader checks for debuggers, processor count and analysis tools, decrypts the payload from a PE resource (custom Base64, XOR, AES-256-CBC) and maps it into the memory of a legitimate DLL (apphelp.dll or propsys.dll). Reconnect delays grow to 5, 15 and 60 minutes after 50, 100 and 200 failures. The threat is active; the operator is not attributed.",
    "key_findings": [
      "The operators fixed their C2 resolver weakness: only transactions from the configured wallet are accepted, closing off sinkholing.",
      "The old hunting indicator - the 0x580c prefix in transaction data - no longer works.",
      "PSBridge runs PowerShell inside the implant process, so powershell.exe never appears in telemetry.",
      "The loader maps the payload into the memory of legitimate system DLLs, falling back to VirtualAlloc."
    ],
    "stats": [
      {
        "value": "3",
        "label": "blockchains used for C2 resolution (Ethereum, Base, Optimism)"
      },
      {
        "value": "3",
        "label": "PSBridge control commands"
      },
      {
        "value": "32 bytes",
        "label": "embedded secret for HMAC-SHA256 key derivation"
      }
    ],
    "recommendations": [
      "Hunt for System.Management.Automation loading in processes that are not PowerShell hosts.",
      "Monitor for psb_*.dll and psb_*.out files in the temp directory and Blockscout API requests from endpoints that do not need them.",
      "Do not rely on the 0x580c prefix when hunting C2 in transaction data; use the published hashes, domains and wallet address."
    ],
    "why_it_matters": "Blockchain as a resilient C2 channel keeps evolving: operators quickly fix weaknesses researchers expose, pushing defenders towards behavioural detection.",
    "source_note": "Elastic Security Labs (author Salim Bitam), 10 December 2026; a follow-up to earlier Elastic research. IOCs (hashes, domains, wallet, transactions) are published. ATT&CK techniques are mapped from the described behaviour."
  }
});
