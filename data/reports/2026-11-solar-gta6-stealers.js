RDB.add({
  "id": "2026-11-solar-gta6-stealers",
  "vendor": "solar",
  "title": "«Солар»: хакеры крадут пароли и криптокошельки геймеров под видом бесплатной версии GTA VI",
  "title_ru": "«Солар»: хакеры крадут пароли и криптокошельки геймеров под видом бесплатной версии GTA VI",
  "url": "https://rt-solar.ru/events/news/7302/",
  "pdf_url": "",
  "published": "2026-11-20",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "other",
  "lang": "ru",
  "importance": 1,
  "tier": "case",
  "tags": [
    "стилер",
    "инфостилеры",
    "геймеры",
    "социальная инженерия",
    "поддельные приложения",
    "криптовалюты"
  ],
  "sectors": [
    "Потребители"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "WARDEN Stealer",
    "spkvol.dll"
  ],
  "cves": [],
  "ttps": [
    "T1204.002",
    "T1036",
    "T1562.001",
    "T1555",
    "T1567",
    "T1102"
  ],
  "tldr": "Solar 4RAYS обнаружил минимум две кампании, в которых под видом GTA VI распространяются стилеры. В одной ссылка вела через блокнот Google Colab на архив с WARDEN Stealer, в другой — «лаунчер» якобы утёкшей бета-версии загружал стилер, похожий на spkvol.dll, и передавал данные через Discord.",
  "summary": "Злоумышленники используют ажиотаж вокруг ещё не вышедшей на Windows игры Grand Theft Auto VI. В первой кампании баннер «Download GTA 6 Free» и результаты поиска вели на блокнот Google Colab — промежуточную площадку для повышения доверия, — откуда пользователь попадал на сайт «Windows Software Hub» и скачивал ZIP-архив с пометкой «Verified Safe». Инструкция в архиве требовала запустить Gta_6_Exe_File_Download.exe от имени администратора, проигнорировать предупреждение Windows и добавить файл в исключения антивируса; на деле это WARDEN Stealer, крадущий логины, пароли, контактные данные и доступ к криптокошелькам. Во второй кампании сайт предлагал CyberLauncher.zip с «неофициальной бета-версией» от хакера CyberLeek; файл !SETUP.bat загружал ВПО, похожее на стилер spkvol.dll, которое пыталось повысить права, добавить исключение в Microsoft Defender, отключить Smart App Control, собрать сведения о системе и передать их через Discord. Украденные данные, по оценке аналитиков, продаются на теневых площадках или используются для хищения средств.",
  "key_findings": [
    "Выявлено как минимум две кампании, маскирующие стилеры под GTA VI для Windows.",
    "Google Colab использовался как промежуточная площадка, чтобы повысить доверие к ссылке и получить трафик из поиска.",
    "Инструкции в архивах сами просят пользователя запустить файл от администратора, игнорировать предупреждения и добавить его в исключения антивируса.",
    "Второй образец пытался отключить Smart App Control, добавить исключение в Microsoft Defender и выгрузить данные через Discord."
  ],
  "stats": [
    {
      "value": "2",
      "label": "кампании под видом GTA VI"
    },
    {
      "value": "WARDEN Stealer",
      "label": "ВПО в первой кампании"
    }
  ],
  "recommendations": [
    "Скачивать игры и программы только из официальных магазинов и с сайтов разработчиков.",
    "Не запускать неизвестные файлы от имени администратора и не отключать антивирус по инструкции из архива.",
    "Включить двухфакторную аутентификацию для игровых, почтовых и криптовалютных аккаунтов."
  ],
  "why_it_matters": "Громкие релизы — устойчивый повод для массового распространения стилеров; кампании показывают, как злоумышленники используют доверенные сервисы и уговаривают жертву самой отключить защиту.",
  "source_note": "Выжимка по пресс-релизу ГК «Солар» от 20.11.2026 с данными Solar 4RAYS; индикаторы компрометации в релизе не приводятся. Аналогичные приманки под GTA VI описывали и другие исследователи.",
  "en": {
    "title": "Solar: hackers steal gamers' passwords and crypto wallets posing as a free version of GTA VI",
    "tldr": "Solar 4RAYS found at least two campaigns distributing stealers disguised as GTA VI. In one, a link led via a Google Colab notebook to an archive with WARDEN Stealer; in the other, a launcher for an allegedly leaked beta downloaded a stealer resembling spkvol.dll that sent data via Discord.",
    "summary": "Attackers exploit the hype around Grand Theft Auto VI, which has not been released for Windows. In the first campaign a Download GTA 6 Free banner and search results led to a Google Colab notebook, used as an intermediate hop to build trust, and then to a Windows Software Hub site offering a ZIP archive marked Verified Safe. A README told the user to run Gta_6_Exe_File_Download.exe as administrator, ignore the Windows warning and add the file to antivirus exclusions; it was actually WARDEN Stealer, which steals logins, passwords, contact data and crypto wallet access. In the second campaign a site offered CyberLauncher.zip with an unofficial beta attributed to the hacker CyberLeek; the !SETUP.bat file downloaded malware resembling the spkvol.dll stealer, which tried to escalate privileges, add a Microsoft Defender exclusion, disable Smart App Control, collect system information and send it via Discord. Analysts say stolen data is sold on underground markets or used for theft and account takeover.",
    "key_findings": [
      "At least two campaigns disguise stealers as GTA VI for Windows.",
      "Google Colab was used as an intermediate hop to make the link look trustworthy and capture search traffic.",
      "Instructions inside the archives ask the user to run the file as administrator, ignore warnings and add it to antivirus exclusions.",
      "The second sample tried to disable Smart App Control, add a Microsoft Defender exclusion and exfiltrate data via Discord."
    ],
    "stats": [
      {
        "value": "2",
        "label": "campaigns posing as GTA VI"
      },
      {
        "value": "WARDEN Stealer",
        "label": "malware in the first campaign"
      }
    ],
    "recommendations": [
      "Download games and software only from official stores and developer websites.",
      "Do not run unknown files as administrator or disable antivirus because an archive's instructions say so.",
      "Enable two-factor authentication for gaming, email and cryptocurrency accounts."
    ],
    "why_it_matters": "High-profile releases are a reliable lure for mass stealer distribution; these campaigns show attackers abusing trusted services and persuading victims to disable protection themselves.",
    "source_note": "Summary based on the Solar press release of 20 Nov 2026 with Solar 4RAYS data; no indicators of compromise are given in the release. Similar GTA VI lures have also been described by other researchers."
  }
});
