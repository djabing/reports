RDB.add({
  "id": "2026-12-threatdown-lunex-stealer-script-chain",
  "vendor": "threatdown",
  "title": "Lunex Stealer adds a new delivery route: a multi-stage JavaScript and PowerShell chain",
  "title_ru": "ThreatDown: Lunex Stealer получил новую скриптовую цепочку доставки без MSI и атакует европейский гостиничный бизнес",
  "url": "https://www.threatdown.com/blog/lunex-stealer/",
  "pdf_url": "",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "инфостилер",
    "вредоносное ПО как услуга",
    "браузерные расширения",
    "блокчейн-C2",
    "криптокошельки",
    "многоэтапная цепочка заражения"
  ],
  "sectors": [
    "Гостиничный бизнес",
    "Туризм"
  ],
  "regions": [
    "Европа"
  ],
  "tldr": "ThreatDown (подразделение Malwarebytes) обнаружила новую цепочку доставки известного инфостилера Lunex, нацеленную в основном на европейский гостиничный бизнес: вместо MSI-установщика — JScript-файл на 22,3 МБ, PowerShell-стейджер, загрузчик, зашифрованная DLL и сам стилер. Вместе с поддельным расширением «Google Translate» и native messaging host стилер превращается в средство удалённого доступа, а адрес C2 читает из смарт-контракта Ethereum.",
  "summary": "Ранее Lunex, описываемый как платформа «вредоносное ПО как услуга», распространялся через взломанные сайты с поддельной проверкой Cloudflare (ClickFix) и MSI-пакетом. В новой цепочке первым идёт JScript на 22,3 МБ и 276 368 строк, из которых 269 506 — мусорные комментарии; реальная логика занимает меньше 50 строк. По оценке ThreatDown, раздувание файла мешает поиску по строкам и выводит его за лимиты размера, которые проверяют почтовые и веб-фильтры. Скрипт расшифровывает (ChaCha20) PowerShell-стейджер и передаёт его PowerShell через именованный канал, не записывая на диск; контроль за msiexec такую цепочку не видит. Стейджер сбрасывает загрузчик printspoolngv.exe (9,7 КБ) и контейнер LXSC с RC4-зашифрованной DLL, которая расшифровывает финальную нагрузку собственным шифром и XPRESS Huffman и внедряет её в легитимный InstallUtil.exe (process hollowing с прямыми системными вызовами). Стилер крадёт пароли, cookie, автозаполнение и карты из семи Chromium-браузеров (включая Яндекс Браузер), 15 расширений-кошельков и 5 десктопных кошельков, данные Telegram, конфигурации FileZilla и WinSCP. Расширение снимает заголовки CSP на всех страницах, а native host com.lunex.explorer даёт оператору доступ к файлам, выполнение команд и управление браузером; расширение продолжает получать команды даже после удаления основного EXE. Начальный вектор, по оценке ThreatDown, — вероятно, целевой фишинг, но это не подтверждено.",
  "key_findings": [
    "Новая цепочка Lunex полностью скриптовая: JScript → PowerShell → загрузчик → DLL → стилер, без MSI, поэтому средства контроля установки пакетов её не видят.",
    "Первая стадия — JScript на 22,3 МБ, где 269 506 из 276 368 строк — мусорные комментарии, а логика занимает менее 50 строк; PowerShell-код передаётся через именованный канал без записи на диск.",
    "Финальная нагрузка внедряется в легитимный .NET-инструмент InstallUtil.exe методом, близким к process hollowing, с прямыми системными вызовами.",
    "Стилер атакует 7 Chromium-браузеров, 15 расширений-кошельков (13 кошельков) и 5 десктопных кошельков, Telegram, FileZilla и WinSCP.",
    "Поддельное расширение «Google Translate» снимает CSP и вместе с native host com.lunex.explorer даёт оператору файловый доступ, выполнение команд и управление браузером.",
    "Адрес C2 берётся из смарт-контракта Ethereum через публичные RPC-узлы, поэтому оператор меняет инфраструктуру без пересборки, а блокировка одного домена не помогает."
  ],
  "stats": [
    {
      "value": "22,3 МБ",
      "label": "размер JScript-дроппера"
    },
    {
      "value": "5",
      "label": "стадий в цепочке заражения"
    },
    {
      "value": "7",
      "label": "Chromium-браузеров под атакой"
    },
    {
      "value": "15 + 5",
      "label": "расширений-кошельков и десктопных кошельков"
    }
  ],
  "actors": [],
  "malware": [
    "Lunex Stealer",
    "ShadowHost"
  ],
  "cves": [],
  "ttps": [
    "T1059.007",
    "T1059.001",
    "T1027",
    "T1055.012",
    "T1218.004",
    "T1176",
    "T1555.003",
    "T1539",
    "T1102.001"
  ],
  "recommendations": [
    "Строить обнаружение на поведении: скриптовый хост (wscript/cscript), запускающий скрытый PowerShell, короткоживущие исполняемые файлы в %LOCALAPPDATA%, новые расширения с native messaging host.",
    "Проверять реестр на native messaging host com.lunex.explorer для Chrome и Edge и неожиданные расширения «Google Translate»; удалять их вместе со стилером.",
    "После очистки сначала убрать расширение и host, затем менять пароли и отзывать сессии — иначе новые пароли могут быть снова перехвачены.",
    "Ограничить запуск файлов .js через Windows Script Host для пользователей, которым он не нужен, и усилить фильтрацию вложений и ссылок на облачные хранилища."
  ],
  "why_it_matters": "Гостиницы хранят много персональных и платёжных данных гостей; модульная цепочка, где каждую стадию можно заменить, и блокчейн-резолвер C2 делают Lunex устойчивым к сигнатурам и блокировкам, а связка расширения и native host оставляет доступ даже после удаления основного файла.",
  "source_note": "Выжимка по техническому разбору ThreatDown (автор — Marco Tagliaferri) от 03.12.2026; сверено с заметкой Infosecurity Magazine, где приведены также комментарии Ontinue и Sectigo. Начальный вектор (целевой фишинг) — предположение ThreatDown.",
  "en": {
    "title": "Lunex Stealer adds a new delivery route: a multi-stage JavaScript and PowerShell chain",
    "tldr": "ThreatDown (the Malwarebytes business unit) found a new delivery chain for the known Lunex infostealer, aimed mainly at European hospitality: instead of an MSI installer, a 22.3MB JScript file, a PowerShell stager, a loader, an encrypted DLL and the stealer itself. Together with a fake 'Google Translate' extension and a native messaging host, the stealer becomes a remote access tool, and it reads its C2 address from an Ethereum smart contract.",
    "summary": "Lunex, described as a malware-as-a-service platform, was previously spread through compromised websites with fake Cloudflare checks (ClickFix) and an MSI package. In the new chain the first stage is a 22.3MB JScript file of 276,368 lines, 269,506 of which are junk comments; the real logic is under 50 lines. ThreatDown believes the bloat defeats string searches and pushes the file above the size limits scanned by email and web filters. The script decrypts (ChaCha20) a PowerShell stager and passes it to PowerShell via a named pipe without writing it to disk; controls watching msiexec never see this chain. The stager drops a 9.7KB loader, printspoolngv.exe, and an LXSC container holding an RC4-encrypted DLL, which decrypts the final payload with a custom cipher and XPRESS Huffman and injects it into the legitimate InstallUtil.exe (process hollowing style with direct syscalls). The stealer takes passwords, cookies, autofill and cards from seven Chromium browsers (including Yandex Browser), 15 wallet extensions and 5 desktop wallets, Telegram data, and FileZilla and WinSCP configurations. The extension strips CSP headers on every page, and the com.lunex.explorer native host gives the operator file access, command execution and browser control; the extension keeps receiving commands even after the main EXE is deleted. ThreatDown assesses spear phishing as a plausible initial vector but has not confirmed it.",
    "key_findings": [
      "The new Lunex chain is script-only: JScript, PowerShell, loader, DLL, stealer, with no MSI, so controls focused on package installation miss it.",
      "The first stage is a 22.3MB JScript file in which 269,506 of 276,368 lines are junk comments and the logic is under 50 lines; PowerShell code is passed through a named pipe without touching disk.",
      "The final payload is injected into the legitimate .NET utility InstallUtil.exe using a process-hollowing-style technique with direct syscalls.",
      "The stealer targets 7 Chromium browsers, 15 wallet extensions (13 wallets) and 5 desktop wallets, Telegram, FileZilla and WinSCP.",
      "A fake 'Google Translate' extension strips CSP and, with the com.lunex.explorer native host, gives the operator file access, command execution and browser control.",
      "The C2 address is read from an Ethereum smart contract via public RPC endpoints, so the operator can move infrastructure without rebuilding and blocking one domain is not enough."
    ],
    "stats": [
      {
        "value": "22.3MB",
        "label": "JScript dropper size"
      },
      {
        "value": "5",
        "label": "stages in the infection chain"
      },
      {
        "value": "7",
        "label": "Chromium browsers targeted"
      },
      {
        "value": "15 + 5",
        "label": "wallet extensions and desktop wallets"
      }
    ],
    "recommendations": [
      "Base detection on behaviour: a script host (wscript/cscript) launching hidden PowerShell, short-lived executables in %LOCALAPPDATA%, new extensions tied to a native messaging host.",
      "Check the registry for the com.lunex.explorer native messaging host for Chrome and Edge and for unexpected 'Google Translate' extensions; remove them together with the stealer.",
      "During cleanup, remove the extension and host first, then reset passwords and revoke sessions; otherwise new passwords may be captured again.",
      "Restrict .js execution via Windows Script Host for users who do not need it and tighten filtering of attachments and cloud storage links."
    ],
    "why_it_matters": "Hotels hold large volumes of guest personal and payment data; a modular chain in which any stage can be swapped and a blockchain-based C2 resolver make Lunex resilient to signatures and takedowns, while the extension and native host pair keeps access even after the main file is deleted.",
    "source_note": "Summary based on the ThreatDown technical write-up by Marco Tagliaferri of 3 December 2026, cross-checked with Infosecurity Magazine coverage, which also quotes Ontinue and Sectigo. The initial vector (spear phishing) is ThreatDown's assessment."
  }
});
