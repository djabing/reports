RDB.add({
  "id": "2026-12-arxiv-unity-games-dependencies-silent-fixes",
  "vendor": "arxiv",
  "title": "Keep Me Updated: An Empirical Study of Third-Party Dependencies in Unity Games",
  "title_ru": "Сторонние зависимости в 40 000 Android-играх на Unity: 79,3% игр уязвимы, 170 исправлений Unity вышли без бюллетеней",
  "url": "https://arxiv.org/abs/2612.21120",
  "pdf_url": "https://arxiv.org/pdf/2612.21120",
  "published": "2026-12-13",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.SE)",
  "authors": "Chenye Ni, Elliott Wen (Оклендский университет), Jens Dietrich (Университет Виктории в Веллингтоне)",
  "confidence": "medium-high",
  "tags": [
    "цепочка поставок ПО",
    "Android",
    "игры",
    "скрытые исправления",
    "SBOM",
    "управление уязвимостями",
    "измерения"
  ],
  "sectors": [
    "Игровая индустрия",
    "Потребители"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Исследователи из Новой Зеландии создали GameBOM — инструмент, восстанавливающий дерево зависимостей игры на Unity сразу в четырёх экосистемах (пакеты Unity, C#, Android, C/C++), — и проверили 196 777 версий 40 000 игр из Google Play. Зависимости в среднем отстают на два года, 79,3% игр содержат уже исправленные уязвимости, а 170 исправлений в пакетах Unity вышли без единого бюллетеня безопасности.",
  "summary": "GameBOM извлекает из APK объявления C#, сохранённые IL2CPP, Java-классы и нативные библиотеки и сопоставляет их с графом из 38 млн релизов. Уязвимость считается присутствующей, только если версия старше исправления и сгенерированный языковой моделью PoC срабатывает на скомпилированном коде самой игры (PoC принимается, лишь если он находит дефект до исправления и не находит после). Итоги: на момент выпуска версии игры её зависимостям в медиане 902 дня, они отстают от новейших релизов на 709 дней; 68,4% зависимостей ни разу не обновляются между версиями игры, хотя сама игра выходит раз в 91 день. Проверено 469 дефектов в 79 зависимостях: 299 с публичными бюллетенями и 170 «тихих» в пакетах Unity, из которых лишь 3 названы исправлениями безопасности в журналах изменений. Уязвимы 79,3% игр (69,5% среди игр с менее чем 1000 установок и 83,1% среди игр со 100 млн и более); «тихие» дефекты затрагивают 33,7% игр, а для 10,3% игр они единственные, то есть сканеры по бюллетеням ничего не найдут. У игры в медиане 111 зависимостей, но только 16 добавлены разработчиком напрямую, поэтому обновление всех прямых зависимостей устраняет лишь 45,9% затронутых случаев, и только 13,5% затронутых игр становятся полностью чистыми. Демонстрация: дефект в Netcode for GameObjects (исправлен в более новом релизе пакета, а в журнале изменений описан лишь как возможное падение редактора) позволяет любому игроку одним сообщением с именем обрушить игру хоста и завершить матч для всех; разработчик игры уведомлён.",
  "key_findings": [
    "Игры поставляются со старыми зависимостями и почти не обновляют их: отставание 709 дней в медиане, 68,4% зависимостей не обновляются вовсе.",
    "79,3% из 40 000 игр затронуты хотя бы одним уже исправленным дефектом зависимостей; популярные игры затронуты чаще.",
    "Unity исправляет уязвимости пакетов «тихо»: 170 дефектов без бюллетеней затрагивают треть игр, и сканеры на основе бюллетеней их не видят.",
    "Большинство зависимостей транзитивны, поэтому разработчик игры сам может устранить лишь около половины проблем — остальное зависит от издателей пакетов.",
    "Android-библиотеки, вложенные файлом в пакет Unity (12,7% игр), не видны механизму Google Play, требующему обновлять SDK с критическими проблемами."
  ],
  "stats": [
    {
      "value": "79,3%",
      "label": "игр затронуты хотя бы одним уже исправленным дефектом зависимостей"
    },
    {
      "value": "170",
      "label": "исправленных дефектов в пакетах Unity без бюллетеня безопасности (затрагивают 33,7% игр)"
    },
    {
      "value": "709 дней",
      "label": "медианное отставание зависимостей от новейшего релиза"
    },
    {
      "value": "45,9%",
      "label": "затронутых случаев устраняется обновлением всех прямых зависимостей"
    }
  ],
  "recommendations": [
    "Разработчикам игр — строить полное межэкосистемное SBOM сборки (пакеты Unity, C#, Android, нативный код) и регулярно обновлять пакеты, а не только движок.",
    "Не полагаться только на сканеры по бюллетеням: учитывать исправления из журналов изменений пакетов, которые не помечены как security.",
    "Издателям пакетов и Unity — публиковать бюллетени для исправлений безопасности, обновлять вложенные библиотеки в каждом релизе и выпускать исправления для используемых LTS-версий редактора.",
    "Подключать Android-библиотеки из репозиториев, а не вкладывать файлом, чтобы работали механизмы контроля SDK в Google Play."
  ],
  "why_it_matters": "Мобильные игры — массовое ПО на устройствах пользователей с рекламными, платёжными и сетевыми SDK; работа показывает системный разрыв в цепочке поставок, где уязвимости исправляются без огласки и не доходят до конечных продуктов.",
  "limits": "Препринт без рецензирования. Только Android и только игры, обновлявшиеся в последний год. «Тихие» исправления и PoC генерирует языковая модель (найденные исправления проверены вручную), поэтому 170 дефектов — нижняя оценка; в 13,7% игр с обфускацией Java-кода дефекты Android-библиотек не учитывались. Срабатывание PoC на коде игры не означает практической эксплуатируемости — использование зависимостей в каждой игре не анализировалось. Доля исправлений через обновление (45,9%) — верхняя оценка, совместимость обновлений не проверялась.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2612.21120v1 от 13.12.2026.",
  "en": {
    "tldr": "Researchers from New Zealand built GameBOM, a tool that reconstructs a Unity game's dependency tree across four ecosystems at once (Unity packages, C#, Android, C/C++), and checked 196,777 versions of 40,000 Google Play games. Dependencies lag two years behind on average, 79.3% of games contain already-fixed vulnerabilities, and 170 fixes in Unity packages shipped without any security advisory.",
    "summary": "GameBOM extracts C# declarations retained by IL2CPP, Java classes and native libraries from an APK and matches them against a graph of 38 million releases. A flaw counts as present only if the version predates the fix and a language-model-generated PoC triggers on the game's own compiled code (a PoC is accepted only if it detects the flaw before the fix and not after). Results: when a game version ships, its dependencies are a median 902 days old and 709 days behind their newest releases; 68.4% of dependencies are never updated across game versions, even though the game itself releases every 91 days. 469 flaws in 79 dependencies were tested: 299 with public advisories and 170 silent ones in Unity packages, of which only 3 are named as security fixes in change logs. 79.3% of games are affected (69.5% of games with under 1,000 installs and 83.1% of those with 100 million or more); silent flaws affect 33.7% of games, and for 10.3% they are the only flaws, so advisory-based scanners find nothing. A game has a median of 111 dependencies but only 16 are added directly by its developer, so updating every direct dependency fixes just 45.9% of affected cases, and only 13.5% of affected games become fully clean. Demonstration: a flaw in Netcode for GameObjects (fixed in a newer package release whose change log describes it only as a possible editor crash) lets any player crash the host's game with a single name message and end the match for everyone; the game's developer was notified.",
    "key_findings": [
      "Games ship old dependencies and rarely update them: a median lag of 709 days, and 68.4% of dependencies are never updated.",
      "79.3% of 40,000 games are affected by at least one already-fixed dependency flaw; popular games are affected more often.",
      "Unity fixes package vulnerabilities silently: 170 flaws without advisories affect a third of games, and advisory-based scanners cannot see them.",
      "Most dependencies are transitive, so a game developer alone can fix only about half of the problems; the rest depends on package publishers.",
      "Android libraries bundled as files inside Unity packages (12.7% of games) are invisible to the Google Play mechanism that forces updates of SDKs with critical issues."
    ],
    "stats": [
      {
        "value": "79.3%",
        "label": "of games affected by at least one already-fixed dependency flaw"
      },
      {
        "value": "170",
        "label": "fixed flaws in Unity packages without a security advisory (affecting 33.7% of games)"
      },
      {
        "value": "709 days",
        "label": "median lag of dependencies behind their newest release"
      },
      {
        "value": "45.9%",
        "label": "of affected cases fixed by updating every direct dependency"
      }
    ],
    "recommendations": [
      "Game developers should build a full cross-ecosystem SBOM of the build (Unity packages, C#, Android, native code) and regularly update packages, not just the engine.",
      "Do not rely solely on advisory-based scanners: account for fixes in package change logs that are not labelled as security.",
      "Package publishers and Unity should issue advisories for security fixes, update bundled libraries with every release and ship fixes for the LTS editor versions in use.",
      "Pull Android libraries from repositories rather than bundling them as files, so Google Play SDK controls can work."
    ],
    "why_it_matters": "Mobile games are mass-market software on user devices carrying advertising, payment and networking SDKs; the work exposes a systemic supply-chain gap where vulnerabilities are fixed without disclosure and never reach end products.",
    "limits": "Non-peer-reviewed preprint. Android only, and only games updated within the last year. Silent fixes and PoCs are generated by a language model (reported fixes were checked manually), so the 170 flaws are a lower bound; Android library flaws were not counted in the 13.7% of games with obfuscated Java code. A PoC triggering on game code does not imply practical exploitability, as per-game dependency usage was not analysed. The share fixable by updating (45.9%) is an upper bound, as update compatibility was not tested.",
    "source_note": "Summary based on the full text of arXiv:2612.21120v1, 13 Dec 2026."
  }
});
