RDB.add({
  "id": "2026-12-eset-randreaper-uefi-wiper",
  "vendor": "eset",
  "title": "RandReaper: UEFI wiper targets an Israeli company",
  "title_ru": "ESET: UEFI-вайпер RandReaper против израильской компании, связанной с оборонным сектором",
  "url": "https://www.eset.com/blog/en/research/randreaper-uefi-wiper-targets-israeli-company/",
  "pdf_url": "",
  "published": "2026-12-16",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "вайпер",
    "UEFI",
    "буткит",
    "деструктивные атаки"
  ],
  "sectors": [
    "Строительство",
    "Производство",
    "ОПК"
  ],
  "regions": [
    "Израиль",
    "Ближний Восток"
  ],
  "actors": [
    "Rusty Boots"
  ],
  "malware": [
    "RandReaper"
  ],
  "cves": [],
  "ttps": [
    "T1542.003",
    "T1082",
    "T1120",
    "T1491.001",
    "T1561.001",
    "T1561.002"
  ],
  "tldr": "ESET описала RandReaper — написанный на Rust UEFI-вайпер, который в конце марта 2026 года был развёрнут на нескольких машинах израильской строительной и приборостроительной компании, косвенно поддерживающей армию. Активность отнесена к новой группе Rusty Boots, предположительно связанной с Ираном.",
  "summary": "Установщик Outlook_Installer.exe определяет тип прошивки: на системах с legacy BIOS он затирает PhysicalDrive0 нулями и подменяет MBR сообщением, а на UEFI пытается скопировать вайпер uefi_eraser.efi в загрузочные пути EFI System Partition. Из-за ошибки в работе с дескрипторами установщик не находил ESP, и, по оценке ESET, атакующие копировали вайпер вручную. Сам RandReaper проверяет поддержку инструкции RDRAND и перезаписывает случайными данными все блочные устройства, показывая фальшивое сообщение CHKDSK; без RDRAND он не работает. Независимо от результата ставятся обои с текстом на иврите. Вектор первичного доступа неизвестен; вайпер не подписан и должен блокироваться Secure Boot, признаков обхода Secure Boot не найдено. ESET не связывает активность с известными APT, но по целям и характеристикам ВПО считает её проиранской; ошибки в коде указывают на относительно невысокую квалификацию.",
  "key_findings": [
    "RandReaper — UEFI-приложение на Rust, затирающее все блочные устройства случайными данными через RDRAND.",
    "На системах с legacy BIOS установщик затирает диск и подменяет MBR сообщением о разрушении.",
    "Цель — израильская компания, косвенно поддерживающая военные операции; это вписывается в атаки на второстепенных поставщиков оборонного сектора.",
    "Группа Rusty Boots не связана с известными APT, ESET считает её предположительно проиранской.",
    "Вектор доступа и способ запуска без подписи при включённом Secure Boot не установлены."
  ],
  "stats": [
    {
      "value": "март 2026",
      "label": "развёртывание вайпера на нескольких машинах жертвы"
    },
    {
      "value": "2",
      "label": "пути в EFI System Partition, куда установщик пытался записать вайпер"
    },
    {
      "value": "5",
      "label": "техник MITRE ATT&CK в описании ESET"
    }
  ],
  "recommendations": [
    "Включить UEFI Secure Boot везде, где это возможно.",
    "Своевременно обновлять прошивки и выводить из эксплуатации оборудование без поддержки производителя.",
    "Отслеживать неожиданные изменения загрузочной цепочки и EFI System Partition.",
    "Учитывать риск деструктивных атак у поставщиков второго уровня оборонных и критических отраслей."
  ],
  "why_it_matters": "Вайперы на уровне прошивки встречаются редко; случай показывает, что даже малоопытная группа может уничтожить данные на всей сети, а под удар попадают косвенные подрядчики оборонного сектора.",
  "source_note": "Исследование ESET Research (Martin Smolár) от 16.12.2026 на сайте ESET; IoC опубликованы в репозитории eset/malware-ioc. Атрибуция к Ирану — предположительная оценка ESET.",
  "en": {
    "tldr": "ESET describes RandReaper, a Rust UEFI wiper deployed in late March 2026 on several machines of an Israeli construction and device manufacturer that indirectly supports the military. The activity is attributed to a new group, Rusty Boots, suspected to be Iran-aligned.",
    "summary": "The Outlook_Installer.exe installer checks the firmware type: on legacy BIOS systems it overwrites PhysicalDrive0 with zeros and replaces the MBR with a message, while on UEFI it tries to copy the uefi_eraser.efi wiper into EFI System Partition boot paths. A handle bug stopped the installer from finding the ESP, and ESET believes the attackers copied the wiper manually. RandReaper checks for RDRAND support and overwrites all block devices with random data while showing a fake CHKDSK message; without RDRAND it does nothing. A Hebrew-language wallpaper is set regardless of outcome. The initial access vector is unknown; the wiper is unsigned and should be blocked by Secure Boot, and no Secure Boot bypass was found. ESET does not link the activity to a known APT but assesses it as Iran-aligned based on targeting and malware traits; coding mistakes point to a relatively unsophisticated operator.",
    "key_findings": [
      "RandReaper is a Rust UEFI application that overwrites every block device with random data using RDRAND.",
      "On legacy BIOS systems the installer wipes the disk and replaces the MBR with a destruction message.",
      "The victim indirectly supports military operations, fitting a pattern of attacks on secondary defence-sector suppliers.",
      "Rusty Boots is not linked to known APTs; ESET assesses it as suspected Iran-aligned.",
      "The access vector and how the unsigned wiper ran despite Secure Boot remain unknown."
    ],
    "stats": [
      {
        "value": "March 2026",
        "label": "wiper deployed on several victim machines"
      },
      {
        "value": "2",
        "label": "EFI System Partition paths the installer tried to write the wiper to"
      },
      {
        "value": "5",
        "label": "MITRE ATT&CK techniques listed by ESET"
      }
    ],
    "recommendations": [
      "Enable UEFI Secure Boot wherever possible.",
      "Apply firmware updates promptly and retire hardware no longer supported by the vendor.",
      "Monitor for unexpected changes to the boot chain and the EFI System Partition.",
      "Account for destructive-attack risk at second-tier suppliers to defence and critical sectors."
    ],
    "why_it_matters": "Firmware-level wipers are rare; this case shows that even a low-skill group can destroy data across a network, and that indirect defence-sector suppliers are in scope.",
    "source_note": "ESET Research blog post by Martin Smolár, 16 Dec 2026; IoCs in the eset/malware-ioc repository. Iran attribution is ESET's tentative assessment."
  }
});
