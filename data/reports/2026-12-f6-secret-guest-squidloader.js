RDB.add({
  "id": "2026-12-f6-secret-guest-squidloader",
  "vendor": "f6",
  "title": "Тайный гость: F6 исследовала вредоносную кампанию против российских финансовых организаций",
  "title_ru": "Тайный гость: F6 исследовала вредоносную кампанию против российских финансовых организаций",
  "url": "https://www.f6.ru/blog/secret-guest/",
  "pdf_url": "",
  "published": "2026-12-08",
  "date_precision": "day",
  "added": "2026-12-09",
  "type": "apt",
  "lang": "ru",
  "importance": 2,
  "tier": "case",
  "tags": [
    "фишинг",
    "запароленные архивы",
    "загрузчик",
    "кейлоггер",
    "внедрение в процессы",
    "обфускация",
    "шпионское ПО"
  ],
  "sectors": [
    "Финансы"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [],
  "malware": [
    "SquidLoader",
    "Meterpreter"
  ],
  "cves": [],
  "ttps": [
    "T1566.001",
    "T1204.002",
    "T1027",
    "T1497",
    "T1055",
    "T1071.001",
    "T1056.001",
    "T1113",
    "T1125",
    "T1123"
  ],
  "tldr": "F6 описала кампанию против российских финансовых организаций, которая шла с февраля и непрерывно — с июня по октябрь 2026 года: письма «RE: Документы» с запароленным архивом и тремя .scr-файлами запускали сильно обфусцированный загрузчик (с умеренной уверенностью — SquidLoader). Он внедрялся в системные процессы и подгружал модули: RAT, загрузчик через службу печати и кейлоггер с захватом экрана, камеры и микрофона. Атрибутировать кампанию известной группировке не удалось.",
  "summary": "Департамент F6 Threat Intelligence разобрал цепочку заражения, нацеленную на финансовый сектор России. Первая волна была заблокирована в феврале 2026 года, с июня по октябрь атаки шли постоянно; все письма клиентам F6 перехватила система защиты почты. Письма, по-видимому, отправлялись со скомпрометированных ящиков и имитировали ответ в переписке («RE: Документы»), а пароль к RAR-архиву указывался в тексте. В архиве — три исполняемых .scr-файла с подстрокой «DCIM_000» в имени. Первая стадия — 64-битный загрузчик на C (MinGW-w64) с мёртвым кодом, самомодификацией, непрозрачными предикатами и выравниванием потока управления; он показывает фальшивую ошибку «файл повреждён», а для обхода песочниц ищет исходный архив на диске и завершается, если его нет. F6 с умеренной уверенностью относит его к семейству SquidLoader, ранее описанному Trellix в атаках на финансовые организации Гонконга, Сингапура и Австралии. Далее шелл-код внедряется в RuntimeBroker.exe, dllhost.exe, sihost.exe или taskhostw.exe, а вторая стадия через WinHTTP и прямые системные вызовы скачивает модули с C2: extension.dll (загружает DLL в spoolsv.exe с правами SYSTEM через интерфейс диспетчера печати), server.dll (RAT) и extension8Mb.dll (продвинутый кейлоггер с захватом экрана, камеры и микрофона и туннелированием трафика). В письмах также встречалась полезная нагрузка Meterpreter. Через SSL-сертификаты F6 связала основной C2 с десятками доменов и IP-адресов, зарегистрированных по общему шаблону.",
  "key_findings": [
    "Целевая кампания против финансовых организаций России: первая волна в феврале 2026 года, непрерывные атаки с июня по октябрь.",
    "Вектор — письма «RE: Документы» со скомпрометированных ящиков, запароленный RAR-архив и три .scr-файла с «DCIM_000» в имени.",
    "Загрузчик с тяжёлой обфускацией и антианализом (проверка наличия исходного архива, фальшивая ошибка о повреждении файла) с умеренной уверенностью отнесён к SquidLoader.",
    "Модули с C2: RAT (server.dll), загрузчик с исполнением в spoolsv.exe от SYSTEM через интерфейс печати и кейлоггер с захватом экрана, камеры, микрофона и туннелированием трафика.",
    "Кампанию не удалось связать с известной группировкой; по шаблону регистрации и SSL-сертификатам найдена разветвлённая инфраструктура (более 20 доменов и IP)."
  ],
  "stats": [
    {
      "value": "февр.–окт. 2026",
      "label": "период активности кампании"
    },
    {
      "value": "3",
      "label": ".scr-файла в каждом вредоносном архиве"
    },
    {
      "value": "4",
      "label": "модуля, загружаемых с C2"
    }
  ],
  "recommendations": [
    "Блокировать на почтовом шлюзе запароленные архивы с исполняемыми файлами (.scr, .exe) или отправлять их на детонацию с использованием пароля из письма.",
    "Запретить запуск .scr из пользовательских каталогов и временных папок средствами контроля приложений.",
    "Отслеживать внедрение кода в RuntimeBroker.exe, dllhost.exe, sihost.exe, taskhostw.exe и загрузку сторонних DLL в spoolsv.exe; отключить службу печати там, где она не нужна.",
    "Загрузить индикаторы из отчёта F6 в средства защиты и проверить ретроспективно почту и сетевые журналы с февраля 2026 года."
  ],
  "why_it_matters": "Финансовый сектор России получает целевые атаки с инструментарием, ранее замеченным в Азиатско-Тихоокеанском регионе; кейлоггер с захватом камеры и микрофона указывает на шпионские, а не только финансовые цели.",
  "source_note": "Проверены блог F6 от 08.12.2026 (технический разбор с индикаторами) и пресс-релиз того же дня: https://www.f6.ru/media-center/press-releases/secret-guest/ . Отнесение загрузчика к SquidLoader F6 даёт с умеренной уверенностью; предположение о сходстве второй стадии с IDAT Loader или IcedID не подтверждено. Число атакованных организаций не раскрыто. Техники MITRE ATT&CK в отчёте не размечены — сопоставлены редакцией портала по описанию поведения.",
  "en": {
    "title": "Secret Guest: F6 investigates a malware campaign against Russian financial organisations",
    "tldr": "F6 describes a campaign against Russian financial organisations that began in February and ran continuously from June to October 2026: 'RE: Documents' emails with a password-protected archive and three .scr files launched a heavily obfuscated loader (assessed with moderate confidence as SquidLoader). It injected into system processes and pulled modules: a RAT, a loader abusing the print spooler and a keylogger capturing screen, camera and microphone. The campaign could not be attributed to a known group.",
    "summary": "F6's Threat Intelligence department dissected an infection chain aimed at Russia's financial sector. A first wave was blocked in February 2026, and attacks ran steadily from June to October; F6's email protection intercepted all messages sent to its clients. The emails appear to have been sent from compromised mailboxes and posed as replies in a thread ('RE: Documents'), with the RAR archive password in the body. The archive held three .scr executables whose names contain 'DCIM_000'. The first stage is a 64-bit C loader (MinGW-w64) with dead code, self-modification, opaque predicates and control-flow flattening; it shows a fake 'file is corrupted' error and, to evade sandboxes, searches the disk for the original archive and exits if it is missing. F6 attributes it with moderate confidence to the SquidLoader family, previously described by Trellix in attacks on financial institutions in Hong Kong, Singapore and Australia. Shellcode is then injected into RuntimeBroker.exe, dllhost.exe, sihost.exe or taskhostw.exe, and a second stage uses WinHTTP and direct syscalls to download modules from C2: extension.dll (loads DLLs into spoolsv.exe as SYSTEM via the print spooler interface), server.dll (RAT) and extension8Mb.dll (an advanced keylogger capturing screen, camera and microphone and tunnelling traffic). A Meterpreter payload was also seen in the emails. Through SSL certificates F6 linked the main C2 to dozens of domains and IPs registered to a common pattern.",
    "key_findings": [
      "Targeted campaign against Russian financial organisations: a first wave in February 2026 and continuous attacks from June to October.",
      "Vector: 'RE: Documents' emails from compromised mailboxes, a password-protected RAR archive and three .scr files with 'DCIM_000' in their names.",
      "The heavily obfuscated, anti-analysis loader (checks for the original archive, shows a fake file-corruption error) is attributed with moderate confidence to SquidLoader.",
      "C2 modules: a RAT (server.dll), a loader executing in spoolsv.exe as SYSTEM via the print interface, and a keylogger capturing screen, camera and microphone and tunnelling traffic.",
      "The campaign could not be linked to a known group; registration patterns and SSL certificates revealed extensive infrastructure (more than 20 domains and IPs)."
    ],
    "stats": [
      {
        "value": "Feb-Oct 2026",
        "label": "campaign activity period"
      },
      {
        "value": "3",
        "label": ".scr files in each malicious archive"
      },
      {
        "value": "4",
        "label": "modules downloaded from C2"
      }
    ],
    "recommendations": [
      "Block password-protected archives containing executables (.scr, .exe) at the email gateway or detonate them using the password from the message.",
      "Prevent .scr execution from user and temp folders with application control.",
      "Monitor code injection into RuntimeBroker.exe, dllhost.exe, sihost.exe and taskhostw.exe and third-party DLL loads into spoolsv.exe; disable the print spooler where not needed.",
      "Load the indicators from F6's report into security tools and retro-hunt email and network logs back to February 2026."
    ],
    "why_it_matters": "Russia's financial sector faces targeted attacks with tooling previously seen in Asia-Pacific; a keylogger with camera and microphone capture points to espionage, not only financial, goals.",
    "source_note": "F6's blog post of 8 December 2026 (technical analysis with indicators) and the same-day press release were reviewed: https://www.f6.ru/media-center/press-releases/secret-guest/ . F6 attributes the loader to SquidLoader with moderate confidence; the suggested similarity of the second stage to IDAT Loader or IcedID is unconfirmed. The number of targeted organisations is not disclosed. The report does not map MITRE ATT&CK techniques; the portal mapped them from the described behaviour."
  }
});
