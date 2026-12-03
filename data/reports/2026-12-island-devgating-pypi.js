RDB.add({
  "id": "2026-12-island-devgating-pypi",
  "vendor": "island",
  "title": "DevGating: The PyPI Malware That Stays Silent Until It Finds a Developer",
  "title_ru": "Island: кампания DevGating в PyPI прячет нагрузку, пока пакет не окажется в реальной среде разработчика",
  "url": "https://www.island.io/blog/devgating-the-pypi-malware-that-stays-silent-until-it-finds-a-developer",
  "pdf_url": "",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-03",
  "type": "other",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "цепочка поставок",
    "PyPI",
    "Python",
    "обход песочниц"
  ],
  "sectors": [
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "DevGating"
  ],
  "cves": [],
  "ttps": [
    "T1195.002",
    "T1480.001",
    "T1546",
    "T1027"
  ],
  "tldr": "Island исследовала восемь вредоносных PyPI-пакетов в четырёх волнах, четыре пакета ранее не описывались. Вредоносная нагрузка активируется, когда в процессе Python уже загружена определённая зависимость: изолированный импорт в песочнице может её не запустить.",
  "summary": "Работающий почтовый пакет mailreader содержит нагрузку в default.config, а код её загрузки находится в confext от другого аккаунта. Имя загруженного модуля из дерева requests используется как ключ расшифровки. Авторы выделяют восемь слоёв обхода проверок: от разделения цепочки между пакетами до исполнения из памяти в Linux. Файл .pth обеспечивает запуск при старте Python и сохраняется после удаления пакета. В одной ранней волне оператор доставлял RAT; последующие данные C2 изменяемы, поэтому будущую нагрузку предсказать нельзя. Последняя описанная версия mailreader 2.7.2 опубликована 01.12.2026.",
  "key_findings": [
    "Активная кампания с 25.09.2026: четыре волны, восемь пакетов всего, из которых четыре описаны впервые. Это не четыре волны по восемь пакетов.",
    "Ключ берётся из имени уже загруженного модуля requests: авторы выделяют этот источник ключа, а не сам общий приём привязки к окружению.",
    "Восемь слоёв обхода включают разделение нагрузки и загрузчика между двумя пакетами от разных аккаунтов; отдельная проверка каждого может упустить цепочку.",
    "Закрепление через .pth переживает удаление пакета и может затронуть CI-задачи и сервисы того же интерпретатора. Обновление mailreader от 01.12 сохранило вредоносную цепочку."
  ],
  "stats": [
    {
      "value": "4 / 8",
      "label": "волны / всего вредоносных пакетов"
    },
    {
      "value": "8",
      "label": "описанных слоёв обхода проверок"
    },
    {
      "value": "4",
      "label": "пакета, описанных впервые"
    }
  ],
  "recommendations": [
    "Проверять новые пакеты вместе с подтягиваемыми зависимостями; считать pickle-файлы и скомпилированные модули в небольших утилитах кодом.",
    "Отслеживать неожиданные стартовые файлы Python (.pth, sitecustomize) и интерпретаторы, запущенные из памяти.",
    "Запускать тесты пакетов с уже загруженными распространёнными библиотеками, а не в пустом окружении."
  ],
  "why_it_matters": "Показывает, почему проверку зависимостей стоит дополнять анализом их совместного поведения в реалистичном окружении и проверкой оставленного закрепления после удаления пакетов.",
  "source_note": "Проверен полный первоисточник Island от 02.12.2026 (Idan Revivo, Ofek Ronen). Авторы исполнили только Linux-ветку mailreader; поведение Windows/macOS — по коду. colook и basic-crypt анализировались статически с офлайн-расшифровкой; их выполнение и ответы C2 не проверялись. Загрузки не равны заражениям: кто скачал и запускал ли пакет с нужной зависимостью, неизвестно. Четыре волны охватывают восемь пакетов всего. Отдельный PDF не указан.",
  "en": {
    "tldr": "Island investigated eight malicious PyPI packages across four waves, including four previously undisclosed packages. A payload activates when a particular dependency is already loaded in the Python process; isolated sandbox imports can miss it.",
    "summary": "The functional mail library mailreader carries its payload in default.config, while confext from another account loads it. A loaded module name from the requests dependency tree supplies the decryption key. The authors identify eight evasion layers, from splitting the chain across packages to in-memory Linux execution. A .pth file runs at Python startup and survives package removal. An earlier wave delivered a RAT; later C2 data is mutable, so future payloads cannot be predicted. The latest described mailreader version, 2.7.2, was published on 1 December 2026.",
    "key_findings": [
      "Active since 25 September 2026: four waves and eight packages in total, four newly disclosed. This is not four waves of eight packages each.",
      "The key comes from the name of an already loaded requests module: the authors distinguish this key source, not the general concept of environmental keying.",
      "Eight evasion layers include splitting payload and loader between two packages from different accounts; independent package checks can miss the chain.",
      "Persistence via .pth survives uninstall and can affect CI jobs and services using the same interpreter. The 1 December mailreader update retained the malicious execution chain."
    ],
    "stats": [
      {
        "value": "4 / 8",
        "label": "waves / total malicious packages"
      },
      {
        "value": "8",
        "label": "documented evasion layers"
      },
      {
        "value": "4",
        "label": "newly disclosed packages"
      }
    ],
    "recommendations": [
      "Review new packages together with the dependencies they pull in; treat pickle files and compiled modules in small utilities as code.",
      "Watch for unexpected Python startup files (.pth, sitecustomize) and interpreters launched from memory.",
      "Run package tests with common libraries already loaded rather than in an empty environment."
    ],
    "why_it_matters": "Shows why dependency checks should be complemented by combined-behaviour analysis in realistic environments and checks for persistence left after package removal.",
    "source_note": "Full Island primary source reviewed, published 2 December 2026 (Idan Revivo, Ofek Ronen). Only the Linux branch of mailreader was executed; Windows/macOS behaviour is code-derived. colook and basic-crypt were analyzed statically with offline decryption; execution and C2 responses were not tested. Downloads do not establish infections: downloaders and execution with the required dependency are unknown. Four waves cover eight packages total. No standalone PDF is listed."
  }
});
