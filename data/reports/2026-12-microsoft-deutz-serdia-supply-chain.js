RDB.add({
  "id": "2026-12-microsoft-deutz-serdia-supply-chain",
  "vendor": "microsoft",
  "title": "Agentic offensive framework used in software supply chain attack affecting hundreds",
  "title_ru": "Microsoft: агентный фреймворк атак в компрометации обновлений SerDia (DEUTZ) — более 1000 устройств и сотни компаний",
  "url": "https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/",
  "pdf_url": "",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "цепочка поставок ПО",
    "агентные фреймворки атак",
    "кража учётных данных",
    "ARTEX"
  ],
  "sectors": [
    "Промышленность",
    "Производство"
  ],
  "regions": [
    "Германия",
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "zz9911"
  ],
  "cves": [],
  "ttps": [
    "T1195.002",
    "T1059.005",
    "T1059.001",
    "T1059.003",
    "T1547.001",
    "T1218.011",
    "T1555.003",
    "T1555.004",
    "T1552.001",
    "T1552.004",
    "T1082",
    "T1016",
    "T1005",
    "T1048.002"
  ],
  "tldr": "Microsoft разобрала атаку через сервис обновлений SerDia — ПО диагностики двигателей немецкого производителя DEUTZ: с 2 декабря 2026 года официальный апдейтер раздавал VBScript-сборщики учётных данных, затронув более 1000 устройств в сотнях компаний. С меньшей уверенностью операция связывается с агентным фреймворком атак, производным от ARTEX.",
  "summary": "Скомпрометирован сервис обновлений deutz-diagnose[.]de (основной сайт deutz.com признаков взлома не имел); первыми о проблеме сообщила Field Effect. Первые маяки появились 2 декабря в 19:00 UTC, массовое распространение — с 01:00 UTC 3 декабря. За неполные два часа сборщик zz9911_beacon.vbs перевыпускался семь раз (версии v8–v14), что Microsoft считает признаком управления агентным фреймворком. Сборщики крали пароли и cookie браузеров, данные Windows Credential Manager и DPAPI, ключи SSH, учётные данные AWS и Git, настройки средств удалённого доступа, VPN и почты, а также лицензии SerDia; закрепление — через общую папку автозагрузки и сценарии групповой политики, выгрузка — фрагментами до 100 000 символов. Конкретный актор не назван: ARTEX используют несколько несвязанных группировок.",
  "key_findings": [
    "Атака шла через официальный апдейтер отраслевого ПО, а не через основной сайт производителя.",
    "Семь версий сборщика за два часа указывают на автоматизированную итерацию с помощью агентного фреймворка.",
    "Цель — широкий набор секретов: браузеры, DPAPI, SSH, облачные и Git-учётные данные, VPN и удалённый доступ.",
    "Атрибуция к производному от ARTEX фреймворку дана с невысокой уверенностью; актор не установлен."
  ],
  "stats": [
    {
      "value": ">1000",
      "label": "затронутых устройств"
    },
    {
      "value": "сотни",
      "label": "затронутых организаций"
    },
    {
      "value": "7",
      "label": "версий сборщика менее чем за два часа"
    }
  ],
  "recommendations": [
    "Изолировать затронутые устройства, отключить апдейтер и сохранить артефакты, проверив и те хосты, где запуск не подтверждён.",
    "Удалить закрепление (автозагрузка, C:\\ProgramData\\zz9911probe\\, сценарии GPO) и сменить все доступные с устройств секреты, отозвав сессии и токены.",
    "Ограничить запуск скриптов из пользовательских каталогов через App Control/AppLocker и не хранить пароли в браузерах на специализированных рабочих станциях.",
    "Восстанавливать апдейтер только из проверенного релиза и использовать опубликованные запросы для поиска угроз."
  ],
  "why_it_matters": "Компрометация узкоспециализированного промышленного ПО даёт доступ сразу к сотням предприятий, а агентные фреймворки ускоряют доработку вредоносного кода прямо во время атаки.",
  "source_note": "Блог Microsoft Security (Suriyaraj Natarajan, Geoff McDonald, Caroline Royster) от 14.12.2026; первичное сообщение — Field Effect. Атрибуция к ARTEX-подобному фреймворку — оценка Microsoft с невысокой уверенностью.",
  "en": {
    "tldr": "Microsoft analysed an attack via the update service of SerDia, engine-diagnostics software from German manufacturer DEUTZ: from 2 Dec 2026 the official updater delivered VBScript credential collectors, affecting more than 1,000 devices across hundreds of companies. With lower confidence the operation is linked to an ARTEX-derived agentic offensive framework.",
    "summary": "The update service at deutz-diagnose[.]de was compromised (deutz.com showed no signs of compromise); Field Effect reported it first. First beacons appeared on 2 Dec at 19:00 UTC, with widespread distribution from 01:00 UTC on 3 Dec. In under two hours the zz9911_beacon.vbs collector was re-released seven times (v8 to v14), which Microsoft sees as a sign of an agentic framework driving the operation. The collectors stole browser passwords and cookies, Windows Credential Manager and DPAPI data, SSH keys, AWS and Git credentials, remote-access, VPN and email settings, and SerDia licences; persistence used the all-users Startup folder and Group Policy startup scripts, and exfiltration used chunks of up to 100,000 characters. No specific actor is named because ARTEX is used by several unrelated groups.",
    "key_findings": [
      "The attack used the official updater of industry-specific software, not the manufacturer's main site.",
      "Seven collector versions in two hours point to automated iteration by an agentic framework.",
      "The target was a broad set of secrets: browsers, DPAPI, SSH, cloud and Git credentials, VPN and remote access.",
      "Attribution to an ARTEX-derived framework is low confidence; the actor is unknown."
    ],
    "stats": [
      {
        "value": ">1,000",
        "label": "devices affected"
      },
      {
        "value": "hundreds",
        "label": "organisations affected"
      },
      {
        "value": "7",
        "label": "collector versions in under two hours"
      }
    ],
    "recommendations": [
      "Isolate affected devices, disable the updater and preserve evidence, including hosts where execution is not confirmed.",
      "Remove persistence (Startup folder, C:\\ProgramData\\zz9911probe\\, GPO scripts) and rotate every secret reachable from the devices, revoking sessions and tokens.",
      "Restrict script execution from user-writable paths with App Control/AppLocker and avoid browser-stored passwords on specialised workstations.",
      "Restore the updater only from a validated release and use the published hunting queries."
    ],
    "why_it_matters": "Compromising niche industrial software gives access to hundreds of enterprises at once, and agentic frameworks speed up malware iteration during the attack itself.",
    "source_note": "Microsoft Security blog (Suriyaraj Natarajan, Geoff McDonald, Caroline Royster), 14 Dec 2026; first reported by Field Effect. Attribution to an ARTEX-like framework is Microsoft's low-confidence assessment."
  }
});
