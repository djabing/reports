RDB.add({
  "id": "2026-12-island-devgating-pypi",
  "vendor": "island",
  "title": "DevGating: PyPI malware that stays locked until it reaches a developer",
  "title_ru": "Island: кампания DevGating в PyPI прячет нагрузку, пока пакет не окажется в реальной среде разработчика",
  "url": "https://www.infosecurity-magazine.com/news/devgating-pypi-malware-devs/",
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
  "tldr": "Island описала кампанию в PyPI, где вредоносная нагрузка зашифрована ключом — именем модуля, загруженного в процесс Python жертвы. В песочнице, импортирующей пакет изолированно, такого модуля нет, и вредонос ничего не делает. С 25 сентября прошло четыре волны по восемь пакетов.",
  "summary": "Пакеты — работающие утилиты (одна из них — парсер почты); вредоносная цепочка разделена между двумя пакетами от разных аккаунтов, поэтому ни один не выглядит вредоносным в одиночку. Island насчитала восемь слоёв обхода защит — от код-ревью и функционального тестирования до песочниц, сканирования конечных точек и репутации доменов. После запуска цепочка ставит стартовый хук Python, который переживает удаление пакета, в Linux может исполнять код из памяти и подтягивает следующие этапы с веб-сервиса для разработчиков. Текущая нагрузка — заглушка, но одна из ранних волн доставляла RAT. Хук затрагивает все процессы того же интерпретатора, включая CI-задачи с доступом к коду и облачным секретам. 1 декабря оператор опубликовал обновление одного из пакетов; на 2 декабря пакеты оставались в PyPI.",
  "key_findings": [
    "Ключ расшифровки — имя модуля из уже запущенного процесса жертвы: такой приём привязки к окружению Island ранее не встречала.",
    "Четыре волны по восемь пакетов с 25 сентября 2026 года, четыре из них ранее не описаны; у каждого — не более нескольких сотен загрузок на 16 ноября.",
    "Цепочка разделена между двумя пакетами от разных аккаунтов, чтобы проверка по одному пакету ничего не показала.",
    "Стартовый хук Python сохраняется после удаления пакета и может затронуть CI и другие сервисы с той же установкой Python."
  ],
  "stats": [
    {
      "value": "4×8",
      "label": "волны вредоносных пакетов с 25.09.2026"
    },
    {
      "value": "8",
      "label": "слоёв обхода защитных средств"
    },
    {
      "value": "≤ сотен",
      "label": "загрузок каждого пакета на 16.11.2026"
    }
  ],
  "recommendations": [
    "Проверять новые пакеты вместе с подтягиваемыми зависимостями; считать pickle-файлы и скомпилированные модули в небольших утилитах кодом.",
    "Отслеживать неожиданные стартовые файлы Python (.pth, sitecustomize) и интерпретаторы, запущенные из памяти.",
    "Запускать тесты пакетов с уже загруженными распространёнными библиотеками, а не в пустом окружении."
  ],
  "why_it_matters": "Песочницы и сканеры реестров проверяют пакеты изолированно; привязка нагрузки к окружению разработчика обходит эту модель и угрожает CI-конвейерам и облачным секретам.",
  "source_note": "Сайт island.io недоступен из среды сборщика: выжимка по материалу Infosecurity Magazine от 02.12.2026 с данными исследования Island и комментарием исследователя Офека Ронена. Число реальных заражений не установлено.",
  "en": {
    "tldr": "Island described a PyPI campaign in which the malicious payload is encrypted with a key taken from a module name loaded in the victim's Python process. A sandbox importing the package in isolation lacks that module, so nothing happens. Since 25 September there have been four waves of eight packages.",
    "summary": "The packages are working utilities (one is a mail parser); the malicious chain is split between two packages from separate accounts so neither looks malicious alone. Island counted eight evasion layers, from code review and functional testing to sandboxing, endpoint scanning and domain reputation. Once run, the chain plants a Python startup hook that survives uninstalling the package, can run Python from memory on Linux and fetches later stages from an editable developer web service. The current payload is a placeholder, but an earlier wave delivered a RAT. The hook reaches every process using the same interpreter, including CI jobs with access to source code and cloud secrets. On 1 December the operator published an update to one package; as of 2 December the packages were still on PyPI.",
    "key_findings": [
      "The decryption key is a module name from the victim's already running process, an environment-keying trick Island had not seen before.",
      "Four waves of eight packages since 25 September 2026, four of them previously unreported; each had at most a few hundred downloads as of 16 November.",
      "The chain is split between two packages from different accounts so that checking one package reveals nothing.",
      "The Python startup hook persists after uninstall and can affect CI and other services sharing the same Python installation."
    ],
    "stats": [
      {
        "value": "4x8",
        "label": "waves of malicious packages since 25 Sep 2026"
      },
      {
        "value": "8",
        "label": "layers of security control evasion"
      },
      {
        "value": "hundreds max",
        "label": "downloads per package as of 16 Nov 2026"
      }
    ],
    "recommendations": [
      "Review new packages together with the dependencies they pull in; treat pickle files and compiled modules in small utilities as code.",
      "Watch for unexpected Python startup files (.pth, sitecustomize) and interpreters launched from memory.",
      "Run package tests with common libraries already loaded rather than in an empty environment."
    ],
    "why_it_matters": "Sandboxes and registry scanners check packages in isolation; keying the payload to a developer environment defeats that model and threatens CI pipelines and cloud secrets.",
    "source_note": "island.io was unreachable from the collector environment: summary based on Infosecurity Magazine coverage of 2 December 2026 with Island's research data and comments from researcher Ofek Ronen. The number of real infections is unknown."
  }
});
