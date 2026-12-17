RDB.add({
  "id": "2026-12-huntress-lorem-ipsum-loader",
  "vendor": "huntress",
  "title": "Verified, Part 2: Inside the Lorem Ipsum Loader",
  "title_ru": "Huntress: загрузчик Lorem Ipsum — подписанный хост, патч в 3 байта и команды C2 в пикселях BMP",
  "url": "https://www.huntress.com/blog/inside-lorem-ipsum-loader",
  "pdf_url": "",
  "published": "2026-12-16",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "other",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "ClickFix",
    "загрузчики",
    "стеганография",
    "обход детектирования"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [
    "Rapid Brigantine"
  ],
  "malware": [
    "Lorem Ipsum"
  ],
  "cves": [],
  "ttps": [
    "T1204.004",
    "T1574.001",
    "T1027",
    "T1140",
    "T1562.001",
    "T1102.001",
    "T1001.002",
    "T1572",
    "T1041"
  ],
  "tldr": "Вторая часть расследования Huntress о вторжении через фальшивую проверку Cloudflare (ClickFix/TerminalFix) разбирает загрузчик Lorem Ipsum: троянизированная DLL подгружается подписанной программой, полезная нагрузка закодирована словами, адреса C2 берутся из профилей на форуме, а команды прячутся в пикселях BMP.",
  "summary": "Архив с подписанной антишпионской программой bin.exe подгружает троянизированную cpulib.dll, где загрузчик размещён в свободной области секции .text, а выполнение перенаправлено изменением трёх байт одной инструкции CALL; затем подменяется слот GetStartupInfoW в IAT. Полезная нагрузка Qx2PYf3KE закодирована словарём из 294 слов и расшифровывается XOR-ключом; второй этап снимает хуки ntdll и читает закодированные шифром Атбаш имена C2 из полей профилей на форуме. Команды приходят в BMP-изображениях, результаты задач уходят POST-запросами; параллельно работает обратный WebSocket-туннель на Python. Сервер доставки отдаёт приманку сканерам без свежего идентификатора сессии. BlueVoyant, впервые описавшая Lorem Ipsum, связывает его с Rapid Brigantine (Vanilla Tempest, Vice Society), чья цепочка ведёт к Rhysida; Huntress эту ветку напрямую не атрибутирует.",
  "key_findings": [
    "Перехват выполнения в подписанном процессе достигается правкой всего 3 байт в легитимной DLL.",
    "Адреса C2 хранятся в профилях форума (dead drop), команды — в пиксельных данных BMP.",
    "Инфраструктура доставки скрывается от сканеров: без идентификатора сессии сервер отдаёт безобидную картинку.",
    "Семейство быстро обновляется: три сборки cpulib за три недели и четыре пары для подгрузки DLL."
  ],
  "stats": [
    {
      "value": "23",
      "label": "домена доставки, у каждого свой IP и сертификат"
    },
    {
      "value": "3 байта",
      "label": "изменение инструкции CALL для перехвата выполнения"
    },
    {
      "value": ">20",
      "label": "задач выполнено на заражённой машине"
    }
  ],
  "recommendations": [
    "Искать системные и вендорские DLL с несовпадающей контрольной суммой PE.",
    "Отслеживать запросы GET /photo/<uuid>.bmp, возвращающие 24-битные изображения.",
    "Проверять подписанные исполняемые файлы Microsoft, запущенные из ProgramData или скрытых каталогов профиля.",
    "Обучать сотрудников не вставлять команды в терминал по просьбе страниц «проверки»."
  ],
  "why_it_matters": "Загрузчик показывает, как ClickFix-приманки ведут к скрытным многоэтапным цепочкам, которые обходят проверку по хешам и сигнатурам, а возможная связь с операторами Rhysida делает их предвестником вымогательства.",
  "source_note": "Блог Huntress (James Northey) от 16.12.2026, вторая часть серии о вторжении TerminalFix. Связь с Rapid Brigantine — по данным BlueVoyant; сектор жертвы не раскрыт.",
  "en": {
    "tldr": "The second part of Huntress's investigation into an intrusion via a fake Cloudflare check (ClickFix/TerminalFix) dissects the Lorem Ipsum loader: a trojanised DLL is side-loaded by a signed program, the payload is word-encoded, C2 addresses come from forum profiles, and commands hide in BMP pixels.",
    "summary": "An archive with the signed anti-spyware program bin.exe side-loads a trojanised cpulib.dll, where a loader stub sits in unused .text space and execution is redirected by a 3-byte change to one CALL instruction; the GetStartupInfoW IAT slot is then hijacked. The Qx2PYf3KE payload is encoded with a 294-word codebook and XOR-decrypted; stage two unhooks ntdll and reads Atbash-encoded C2 names from forum profile fields. Commands arrive in BMP images and task results are sent via POST, while a Python reverse WebSocket tunnel runs in parallel. The delivery server returns a decoy image to scanners without a fresh session ID. BlueVoyant, which first reported Lorem Ipsum, links it to Rapid Brigantine (Vanilla Tempest, Vice Society), whose chain ends in Rhysida; Huntress does not directly attribute this branch.",
    "key_findings": [
      "Execution inside a signed process is hijacked by changing only 3 bytes in a legitimate DLL.",
      "C2 addresses are stored in forum profiles (dead drop) and commands in BMP pixel data.",
      "Delivery infrastructure hides from scanners by serving a harmless image without a session ID.",
      "The family evolves quickly: three cpulib builds in three weeks and four side-loading pairs."
    ],
    "stats": [
      {
        "value": "23",
        "label": "delivery domains, each with its own IP and certificate"
      },
      {
        "value": "3 bytes",
        "label": "CALL instruction change used to hijack execution"
      },
      {
        "value": ">20",
        "label": "tasks executed on the victim machine"
      }
    ],
    "recommendations": [
      "Hunt for system and vendor DLLs with stale PE checksums.",
      "Monitor GET /photo/<uuid>.bmp requests returning 24-bit bitmaps.",
      "Check signed Microsoft executables running from ProgramData or hidden profile folders.",
      "Train staff not to paste commands into a terminal at the request of verification pages."
    ],
    "why_it_matters": "The loader shows how ClickFix lures lead to stealthy multi-stage chains that evade hash and signature checks, and its possible link to Rhysida operators makes it a precursor to ransomware.",
    "source_note": "Huntress blog by James Northey, 16 Dec 2026, part two of a TerminalFix intrusion series. The Rapid Brigantine link comes from BlueVoyant; the victim sector is not disclosed."
  }
});
