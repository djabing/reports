RDB.add({
  "id": "2026-12-unit42-open-vsx-solidity-ethereum-c2",
  "vendor": "unit42",
  "title": "Blockchain-Powered Malware: How 16 Open VSX Extensions Turned Ethereum into C2",
  "title_ru": "Unit 42: 16 вредоносных расширений Open VSX для Solidity использовали смарт-контракт Ethereum как C2",
  "url": "https://unit42.paloaltonetworks.com/open-vsx-solidity-malware-ethereum/",
  "pdf_url": "",
  "published": "2026-12-15",
  "date_precision": "day",
  "added": "2026-12-16",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "цепочка поставок ПО",
    "расширения IDE",
    "блокчейн",
    "тайпсквоттинг",
    "Web3"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Криптовалюты"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "Fiber.Program",
    "SleepyDuck"
  ],
  "cves": [],
  "ttps": [
    "T1195.002",
    "T1036.005",
    "T1547.001",
    "T1543.001",
    "T1102",
    "T1027.003",
    "T1620",
    "T1059.001"
  ],
  "tldr": "Unit 42 разобрала кампанию из 16 расширений Open VSX, выдававших себя за популярные линтеры Solidity и набравших более 200 тыс. установок (вероятно, накрученных). Адрес следующего этапа хранился в смарт-контракте Ethereum, который нельзя снять через хостинг или регистратора.",
  "summary": "Расширения действительно работали как линтеры Solidity, что снижало подозрения разработчиков. Код разрешал child_process и exec по SHA-256-хешам, обходя строковые сигнатуры, и закреплялся на всех платформах: Go-бинарь с LaunchAgent на macOS, systemd user service на Linux, JS-скрипт с ключом Run через cscript.exe на Windows. Windows-вариант читал URL следующего этапа из смарт-контракта Ethereum, получал app.js с PowerShell-скриптом, спрятанным среди ~2,4 МБ мусорных строк, затем скачивал «PNG», на деле JPEG, с закодированной полезной нагрузкой после данных изображения. Финальная .NET-сборка Fiber.Program.dll (11,8 МБ) загружалась только в память. Два расширения сбрасывали Go-импланты, побайтно совпадающие с кампанией SleepyDuck (сентябрь 2026), но прямой связи Unit 42 не доказывает.",
  "key_findings": [
    "Смарт-контракт Ethereum служит неуничтожаемым C2-указателем: оператор меняет адрес полезной нагрузки одной транзакцией.",
    "Обращения идут через легитимные RPC-узлы Ethereum, поэтому их трудно блокировать на периметре.",
    "Число установок (более 200 тыс.) было искусственно накручено — популярность в маркетплейсе не говорит о безопасности.",
    "Цепочка из шести этапов с хешированием API, мусорным кодом, стеганографией в JPEG и загрузкой .NET-сборки в память.",
    "Импланты совпадают с SleepyDuck; приём с блокчейн-C2 ранее использовал GlassWorm (на Solana)."
  ],
  "stats": [
    {
      "value": "16",
      "label": "вредоносных расширений Open VSX"
    },
    {
      "value": "200 000+",
      "label": "установок до удаления (вероятно, накрученных)"
    },
    {
      "value": "9",
      "label": "IP-адресов C2 в индикаторах"
    }
  ],
  "recommendations": [
    "Проверить среды разработки на наличие расширений из списка и удалить их.",
    "Ввести процесс согласования расширений IDE как элемента цепочки поставок.",
    "Мониторить дочерние процессы редакторов кода, новые элементы автозапуска и обращения к RPC-узлам блокчейна с машин разработчиков.",
    "При подозрении на компрометацию считать секреты скомпрометированными и ротировать их."
  ],
  "why_it_matters": "Расширения IDE дают прямой доступ к машинам разработчиков и их секретам, а блокчейн-C2 лишает защитников привычного способа остановить кампанию через блокировку домена.",
  "source_note": "Исследование Unit 42 (Palo Alto Networks) от 15.12.2026, автор — Lotan Sery; расследование начато в апреле 2026, когда расширения уже были удалены из Open VSX.",
  "en": {
    "tldr": "Unit 42 analysed 16 Open VSX extensions impersonating popular Solidity linters that collected over 200,000 installs (likely inflated). The next-stage address was stored in an Ethereum smart contract that cannot be taken down via hosting providers or registrars.",
    "summary": "The extensions really worked as Solidity linters, reducing developer suspicion. The code resolved child_process and exec by SHA-256 hashes to evade string signatures and persisted on every platform: a Go binary with a LaunchAgent on macOS, a systemd user service on Linux, and a JS script launched via cscript.exe from a Run key on Windows. The Windows variant read the next-stage URL from an Ethereum smart contract, fetched app.js hiding PowerShell among about 2.4 MB of junk lines, then downloaded a 'PNG' that was actually a JPEG carrying an encoded payload after the image data. The final .NET assembly Fiber.Program.dll (11.8 MB) was loaded only in memory. Two extensions dropped Go implants byte-identical to the SleepyDuck campaign (September 2026), though Unit 42 does not claim a direct link.",
    "key_findings": [
      "An Ethereum smart contract acts as an untakedownable C2 pointer: the operator changes the payload address with a single transaction.",
      "Lookups go through legitimate Ethereum RPC endpoints, making perimeter blocking difficult.",
      "The 200,000+ installs were artificially inflated, so marketplace popularity is not a safety signal.",
      "A six-stage chain uses API hashing, junk code, JPEG steganography and in-memory .NET loading.",
      "Implants match SleepyDuck; blockchain-based C2 was previously used by GlassWorm (on Solana)."
    ],
    "stats": [
      {
        "value": "16",
        "label": "malicious Open VSX extensions"
      },
      {
        "value": "200,000+",
        "label": "installs before removal (likely inflated)"
      },
      {
        "value": "9",
        "label": "C2 IP addresses in the indicators"
      }
    ],
    "recommendations": [
      "Check developer environments for the listed extensions and remove them.",
      "Introduce an approval process for IDE extensions as part of the supply chain.",
      "Monitor editor child processes, new persistence entries and blockchain RPC traffic from developer machines.",
      "On suspected compromise, treat secrets as exposed and rotate them."
    ],
    "why_it_matters": "IDE extensions give direct access to developer machines and their secrets, and blockchain C2 removes defenders' usual option of stopping a campaign by taking down a domain.",
    "source_note": "Unit 42 (Palo Alto Networks) research, 15 Dec 2026, by Lotan Sery; the investigation began in April 2026, after the extensions had already been removed from Open VSX."
  }
});
