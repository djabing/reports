RDB.add({
  "id": "2026-10-solar-ngc5081-idkfa-linux-backdoor",
  "vendor": "solar",
  "title": "«Солар»: фанатеющие от Doom хакеры вернулись в Россию и заговорили на испанском",
  "title_ru": "«Солар»: фанатеющие от Doom хакеры вернулись в Россию и заговорили на испанском",
  "url": "https://rt-solar.ru/events/news/7153/",
  "pdf_url": "",
  "published": "2026-10-27",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "apt",
  "lang": "ru",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "Linux",
    "бэкдор",
    "подрядчики",
    "руткит"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [
    "NGC5081"
  ],
  "malware": [
    "IDFKA (IDKFA)",
    "IDFKA Dropper"
  ],
  "cves": [],
  "ttps": [
    "T1190",
    "T1036.005",
    "T1105",
    "T1014",
    "T1021.004",
    "T1572",
    "T1005",
    "T1199"
  ],
  "tldr": "Solar 4RAYS обнаружил новую версию Linux-бэкдора IDFKA группировки NGC5081 в инфраструктуре крупной российской компании: число команд выросло с 24 до 40, появились сокрытие на уровне ядра и дроппер, позволяющий переживать перезагрузку. Опечатки в сообщениях об ошибках указывают на испаноязычного разработчика.",
  "summary": "NGC5081 — APT-группа, которую Solar 4RAYS пока не связывает ни с регионом, ни с известными группировками. Впервые IDFKA описан в 2025 году: тогда атака шла через подрядчика нескольких российских компаний, бэкдор находился в его инфраструктуре не менее 10 месяцев. Весной 2024 года группа проникла в новую жертву через уязвимый публичный веб-сервис и закрепилась для шпионажа; в июне 2026 года ИБ-команда крупной российской компании нашла на сервере подозрительный файл — новую версию IDFKA, а в мае–июле 2026 года процессы бэкдора выявлены на нескольких десятках систем. Главное изменение — закрепление: раньше бэкдор жил только в памяти и пропадал после перезагрузки, теперь модифицированные легитимные утилиты (IDFKA Dropper) скрыто загружают и перезапускают его с сервера атакующих. Число команд выросло с 24 до 40, сетевых режимов — с 11 до 15, добавлены разведка, файловые операции, управление ВПО и сокрытие процессов, в том числе на уровне ядра. Бэкдор переименован в IDKFA — по чит-коду Doom, на несоответствие в написании которого Solar указывал в 2025 году. Опечатки в английских сообщениях об ошибках указывают на носителя испанского (реже — португальского или французского) языка.",
  "key_findings": [
    "Новая версия IDFKA найдена на нескольких десятках систем крупной российской компании в мае–июле 2026 года.",
    "Группа исправила главный недостаток прошлой версии — отсутствие закрепления — с помощью дропперов на базе модифицированных легитимных утилит.",
    "Команд стало 40 вместо 24, сетевых режимов — 15 вместо 11; добавлено сокрытие процессов на уровне ядра.",
    "Начальный доступ — через уязвимый публичный веб-сервис; ранее группа атаковала через подрядчика.",
    "Языковые артефакты указывают на испаноязычного разработчика; атрибуция к известным группам отсутствует."
  ],
  "stats": [
    {
      "value": "40",
      "label": "команд в новой версии (было 24)"
    },
    {
      "value": "15",
      "label": "сетевых режимов (было 11)"
    },
    {
      "value": "10+ мес.",
      "label": "присутствия бэкдора у подрядчика в кейсе 2025 года"
    }
  ],
  "recommendations": [
    "Мониторить подключения к известным управляющим серверам NGC5081 и применять обновлённые IOC и YARA-правила Solar 4RAYS.",
    "Регулярно проводить оценку компрометации (Compromise Assessment), особенно Linux-серверов.",
    "Закрывать уязвимости публичных веб-сервисов и контролировать целостность системных утилит Linux."
  ],
  "why_it_matters": "Группа учится на публичных отчётах и возвращается с более живучим инструментом: Linux-инфраструктура российских компаний остаётся слабо контролируемой зоной для многолетнего шпионажа.",
  "source_note": "Выжимка по пресс-релизу ГК «Солар» от 27.10.2026 (Solar 4RAYS, SOC Forum 2026); технические детали — в блоге Solar 4RAYS (запись 7144), который отдельно не изучался. Рекомендации частично продвигают продукты вендора.",
  "en": {
    "title": "Solar: Doom-loving hackers returned to Russia and started speaking Spanish",
    "tldr": "Solar 4RAYS found a new version of the NGC5081 group's IDFKA Linux backdoor in the infrastructure of a large Russian company: commands grew from 24 to 40, kernel-level hiding was added, and a dropper now lets it survive reboots. Typos in error messages point to a Spanish-speaking developer.",
    "summary": "NGC5081 is an APT group that Solar 4RAYS has not yet linked to any region or known group. IDFKA was first described in 2025, when the attack went through a contractor of several Russian companies and the backdoor stayed in the contractor's infrastructure for at least 10 months. In spring 2024 the group breached a new victim via a vulnerable public web service and settled in for espionage; in June 2026 the security team of a large Russian company found a suspicious file on a server, a new IDFKA version, and in May-July 2026 backdoor processes were found on several dozen systems. The main change is persistence: previously the backdoor lived only in memory and disappeared after a reboot, but now modified legitimate utilities (IDFKA Dropper) covertly download and relaunch it from the attackers' server. Commands grew from 24 to 40 and network modes from 11 to 15, with new reconnaissance, file operation, malware management and process hiding functions, including at kernel level. The backdoor was renamed IDKFA after the Doom cheat code whose misspelling Solar pointed out in 2025. Typos in English error messages suggest a native Spanish speaker (less likely Portuguese or French).",
    "key_findings": [
      "The new IDFKA version was found on several dozen systems of a large Russian company in May-July 2026.",
      "The group fixed the main weakness of the previous version, lack of persistence, using droppers built from modified legitimate utilities.",
      "There are now 40 commands instead of 24 and 15 network modes instead of 11; kernel-level process hiding was added.",
      "Initial access was via a vulnerable public web service; earlier the group attacked through a contractor.",
      "Language artefacts point to a Spanish-speaking developer; there is no attribution to known groups."
    ],
    "stats": [
      {
        "value": "40",
        "label": "commands in the new version (was 24)"
      },
      {
        "value": "15",
        "label": "network modes (was 11)"
      },
      {
        "value": "10+ months",
        "label": "backdoor presence at the contractor in the 2025 case"
      }
    ],
    "recommendations": [
      "Monitor connections to known NGC5081 C2 servers and apply the updated Solar 4RAYS IOCs and YARA rules.",
      "Run regular compromise assessments, especially of Linux servers.",
      "Patch public web services and monitor the integrity of Linux system utilities."
    ],
    "why_it_matters": "The group learns from public reports and returns with a more resilient tool: the Linux infrastructure of Russian companies remains a poorly monitored zone for multi-year espionage.",
    "source_note": "Summary based on the Solar press release of 27 Oct 2026 (Solar 4RAYS, SOC Forum 2026); technical details are in the Solar 4RAYS blog (post 7144), which was not reviewed separately. Recommendations partly promote the vendor's products."
  }
});
