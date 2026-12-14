RDB.add({
  "id": "2026-12-solar-xworm-fake-dlss5",
  "vendor": "solar",
  "title": "«Солар»: хакеры распространяют шпионское ПО под видом технологии улучшения графики в играх DLSS 5",
  "title_ru": "Solar 4RAYS: троян XWorm распространяют под видом установщика NVIDIA DLSS 5 для геймеров",
  "url": "https://rt-solar.ru/events/news/7374/",
  "pdf_url": "",
  "published": "2026-12-11",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "other",
  "lang": "ru",
  "importance": 1,
  "tier": "case",
  "tags": [
    "геймеры",
    "поддельный установщик",
    "RAT",
    "кейлоггер",
    "GitHub",
    "игровые модификации"
  ],
  "sectors": [
    "Частные пользователи"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "Эксперты Solar 4RAYS ГК «Солар» обнаружили архив с поддельным установщиком DLSS 5 — технологии NVIDIA для улучшения графики в играх с помощью ИИ: вместо установки компонентов он скрытно запускает троян удалённого доступа XWorm. Злоумышленники играют на привычке геймеров игнорировать предупреждения антивирусов при установке модификаций.",
  "summary": "В архиве с «установщиком DLSS 5» находился исполняемый .exe-файл; после запуска на экране ничего не происходит, а в системе скрытно активируется XWorm. Это RAT, разные версии которого позволяют выполнять команды, перехватывать нажатия клавиш (в том числе логины и пароли), делать снимки экрана и загружать дополнительное ВПО; под угрозой — учётные записи в игровых и других онлайн-сервисах, переписка и конфиденциальные данные. По наблюдениям Solar 4RAYS, подобное ВПО обычно распространяется через площадки для публикации кода (GitHub, SourceForge), а ссылки на скачивание попадают прямо в поисковую выдачу. Особая опасность в том, что даже легитимные модификаторы графики (ищут установленные игры, скачивают ReShade, изменяют игровые файлы) вызывают срабатывания антивирусов, и геймеры привыкают считать предупреждения ложными. Solar 4RAYS использует такие образцы для разработки правил обнаружения для корпоративных сетей.",
  "key_findings": [
    "Обнаружен архив с поддельным установщиком DLSS 5, внутри — .exe-файл, который вместо установки компонентов скрытно запускает троян XWorm.",
    "XWorm — RAT: выполнение команд, перехват нажатий клавиш (логины и пароли), снимки экрана и загрузка дополнительного ВПО.",
    "Подобное ВПО обычно распространяется через GitHub и SourceForge, а ссылки на скачивание встречаются прямо в поисковой выдаче.",
    "Легитимные модификаторы графики регулярно вызывают срабатывания антивирусов, поэтому геймеры склонны игнорировать предупреждения и при реальном заражении."
  ],
  "stats": [
    {
      "value": "XWorm",
      "label": "RAT, запускаемый поддельным установщиком DLSS 5"
    },
    {
      "value": "GitHub, SourceForge",
      "label": "типичные площадки распространения подобного ВПО"
    }
  ],
  "actors": [],
  "malware": [
    "XWorm"
  ],
  "cves": [],
  "ttps": [
    "T1036",
    "T1204.002",
    "T1608.001",
    "T1608.006",
    "T1056.001",
    "T1113",
    "T1105"
  ],
  "recommendations": [
    "Скачивать ПО для улучшения игровой графики только с официальных сайтов разработчиков; из неофициальных утилит выбирать известные проекты с долгой историей обновлений и активным сообществом.",
    "Не считать размещение программы на GitHub гарантией безопасности, не игнорировать предупреждения антивируса и не отключать защиту ради установки модификаций.",
    "Если подозрительный файл уже запущен — отключить компьютер от интернета, провести полную антивирусную проверку и сменить пароли от важных учётных записей с другого, заведомо безопасного устройства."
  ],
  "why_it_matters": "Кейс показывает, как известный RAT получает новый канал распространения через популярные ИИ-технологии для игр и привычку пользователей к ложным срабатываниям; заражённые домашние ПК, с которых работают и с корпоративными учётными записями, становятся источником утечек.",
  "source_note": "Выжимка по пресс-релизу ГК «Солар» от 11.12.2026 на rt-solar.ru с комментарием аналитика вредоносного ПО Solar 4RAYS Никиты Прямухина; дополнительно сверено с публикацией Anti-Malware.ru. Технический отчёт с индикаторами компрометации и числом заражений не публиковался.",
  "en": {
    "title": "Solar: hackers spread spyware disguised as DLSS 5 game graphics enhancement technology",
    "tldr": "Solar 4RAYS experts at Solar Group found an archive with a fake installer for DLSS 5, NVIDIA's AI-based game graphics technology, that silently launches the XWorm remote access trojan instead of installing anything. The attackers exploit gamers' habit of ignoring antivirus warnings when installing mods.",
    "summary": "The 'DLSS 5 installer' archive contained an .exe file; when launched, nothing appears on screen while XWorm is silently activated. XWorm is a RAT whose versions can run commands, log keystrokes (including logins and passwords), take screenshots and download additional malware, putting gaming and other online accounts, correspondence and confidential data at risk. According to Solar 4RAYS, such malware is usually distributed via code hosting platforms (GitHub, SourceForge), and download links appear directly in search results. The particular danger is that even legitimate graphics modifiers (which search for installed games, download ReShade and modify game files) trigger antivirus alerts, so gamers learn to treat warnings as false positives. Solar 4RAYS uses such samples to build detection rules for corporate networks.",
    "key_findings": [
      "An archive with a fake DLSS 5 installer was found; the .exe inside silently launches the XWorm trojan instead of installing components.",
      "XWorm is a RAT: command execution, keystroke logging (logins and passwords), screenshots and downloading additional malware.",
      "Such malware is usually distributed via GitHub and SourceForge, and download links appear directly in search results.",
      "Legitimate graphics modifiers regularly trigger antivirus alerts, so gamers tend to ignore warnings even during a real infection."
    ],
    "stats": [
      {
        "value": "XWorm",
        "label": "RAT launched by the fake DLSS 5 installer"
      },
      {
        "value": "GitHub, SourceForge",
        "label": "typical distribution platforms for such malware"
      }
    ],
    "recommendations": [
      "Download game graphics software only from developers' official sites; among unofficial tools, prefer well-known projects with a long update history and an active community.",
      "Do not treat hosting on GitHub as a guarantee of safety, do not ignore antivirus warnings and do not disable protection to install mods.",
      "If a suspicious file has already been run, disconnect the computer from the internet, run a full antivirus scan and change passwords for important accounts from another, known-clean device."
    ],
    "why_it_matters": "The case shows how a well-known RAT gains a new distribution channel through popular AI gaming technologies and users' tolerance of false positives; infected home PCs that are also used with work accounts become a source of leaks.",
    "source_note": "Summary based on Solar Group's press release of 11 December 2026 on rt-solar.ru with comments from Solar 4RAYS malware analyst Nikita Pryamukhin, cross-checked with Anti-Malware.ru coverage. No technical report with indicators of compromise or infection counts was published."
  }
});
