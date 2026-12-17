RDB.add({
  "id": "2026-12-arxiv-rust-crates-independent-rebuild",
  "vendor": "arxiv",
  "title": "Independent Rebuilding of Rust Crates: An Empirical Study",
  "title_ru": "Можно ли проверить, что пакет на crates.io собран из публичного кода: независимая пересборка 20 000 релизов Rust",
  "url": "https://arxiv.org/abs/2612.21103",
  "pdf_url": "https://arxiv.org/pdf/2612.21103",
  "published": "2026-12-13",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.SE)",
  "authors": "Chenye Ni, Valerio Terragni, Elliott Wen (Оклендский университет), Jens Dietrich (Университет Виктории в Веллингтоне)",
  "confidence": "medium-high",
  "tags": [
    "цепочка поставок ПО",
    "воспроизводимые сборки",
    "Rust",
    "открытый код",
    "измерения"
  ],
  "sectors": [
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1195.001"
  ],
  "tldr": "После бэкдора в XZ Utils, спрятанного только в релизном архиве, исследователи проверили, удаётся ли подтвердить соответствие опубликованных пакетов Rust их публичным исходникам. Инструмент Google OSS-Rebuild побайтно воспроизвёл лишь 10,3% из 20 000 релизов crates.io; 68,6% попыток остановились ещё до сравнения, а 182 релиза содержат файлы или правки, которых нет в репозитории.",
  "summary": "Авторы случайно отобрали 20 000 релизов 17 942 пакетов crates.io (стратифицированно по числу загрузок, 2014–2026), пересобрали их OSS-Rebuild и разобрали каждое расхождение, проверяя гипотезы повторной упаковкой в изменённых условиях. Побайтно совпали 2054 релиза (10,3%). 13 717 прогонов (68,6%) не дошли до сравнения: не удалось найти исходный код или нужный коммит, выбрать подходящий тулчейн или подготовить исторический индекс зависимостей. Из 4229 релизов с расхождениями 1717 отличаются лишь свойствами архива (метки времени) или записанным идентификатором коммита и совпадают после нормализации. Остальные 2512 расходятся из-за условий упаковки: чаще всего версии Cargo (1314 релизов — формат манифеста и lockfile, наличие Cargo.lock, поля .cargo_vcs_info.json), затем разрешения зависимостей и параметров checkout. Подстановка Cargo.lock из опубликованного пакета дала совпадение lockfile для 544 релизов, из них 444 совпали целиком. Для 219 релизов различия объясняются локальной средой публикатора: в 182 опубликованы файлы или изменения, отсутствующие в коммите, в скриптах 32 релизов используется --allow-dirty. Авторы отправили в OSS-Rebuild 50 pull request (28 приняты) и 14 сообщений об ошибках.",
  "key_findings": [
    "Автоматическая независимая пересборка пока подтверждает лишь каждый десятый релиз crates.io — проверка опубликованных артефактов на практике почти не работает.",
    "Главное препятствие — не недетерминизм Cargo, а невозможность восстановить условия публикации: версия Cargo нигде в архиве не записывается.",
    "Cargo упаковывает рабочий каталог публикатора, а не коммит, поэтому неучтённые локальные изменения законно попадают в пакет — ровно тот канал, который использовал бэкдор XZ Utils.",
    "182 релиза из выборки содержат содержимое, которого нет в репозитории; безвредно ли оно, требует отдельного анализа.",
    "Часть расхождений вызвана ошибками эвристик самого OSS-Rebuild; исправления частично уже приняты."
  ],
  "stats": [
    {
      "value": "10,3%",
      "label": "из 20 000 релизов crates.io воспроизведены побайтно"
    },
    {
      "value": "68,6%",
      "label": "прогонов пересборки остановились до сравнения артефактов"
    },
    {
      "value": "1314",
      "label": "релизов с различиями из-за версии Cargo — самая частая причина"
    },
    {
      "value": "182",
      "label": "релиза с файлами или правками, отсутствующими в публичном коммите"
    }
  ],
  "recommendations": [
    "Публикаторам — публиковать из чистого рабочего каталога без --allow-dirty и хранить в репозитории lockfile, использованный при публикации.",
    "Сопровождающим Cargo и crates.io — записывать в архив версию Cargo и сделать результат упаковки зависящим только от включённых файлов.",
    "Пользователям — для критичных зависимостей проверять соответствие пакета исходникам и вручную разбирать файлы, которых нет в репозитории.",
    "Инструментам пересборки — отдельно помечать провалы из-за нехватки публичной информации и показывать, какие именно файлы расходятся."
  ],
  "why_it_matters": "Независимая пересборка — один из немногих способов поймать атаку на цепочку поставок вида XZ Utils, когда вредоносный код есть только в релизном архиве; работа показывает, что для экосистемы Rust этот механизм пока почти не применим, и называет конкретные исправления.",
  "limits": "Препринт без рецензирования. Использована одна зафиксированная версия OSS-Rebuild: доля 10,3% характеризует инструмент, а не принципиальную воспроизводимость crates.io. Прогон останавливается на первом препятствии, поэтому неизвестно, сколько релизов совпало бы после его устранения. Причины некоторых расхождений (локальные изменения) нельзя проверить повторной упаковкой и они оценены по сравнению артефактов и истории репозиториев. Проверяется только исходный архив, а не скомпилированные артефакты; содержимое 182 релизов на вредоносность не анализировалось.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2612.21103v1 от 13.12.2026.",
  "en": {
    "tldr": "After the XZ Utils backdoor, hidden only in a release archive, researchers checked whether published Rust packages can be confirmed to match their public sources. Google's OSS-Rebuild reproduced only 10.3% of 20,000 crates.io releases byte for byte; 68.6% of attempts stopped before comparison, and 182 releases contain files or changes absent from the repository.",
    "summary": "The authors randomly sampled 20,000 releases of 17,942 crates.io packages (stratified by download count, 2014-2026), rebuilt them with OSS-Rebuild and analysed every difference, testing hypotheses by repackaging under adjusted conditions. 2,054 releases (10.3%) matched byte for byte. 13,717 runs (68.6%) never reached comparison: the source code or right commit could not be found, a suitable toolchain could not be selected, or the historical dependency index could not be prepared. Of 4,229 releases with differences, 1,717 differ only in archive properties (timestamps) or the recorded commit identifier and match after normalisation. The remaining 2,512 differ because of packaging conditions: most often the Cargo version (1,314 releases: manifest and lockfile format, presence of Cargo.lock, .cargo_vcs_info.json fields), followed by dependency resolution and checkout settings. Substituting Cargo.lock from the published package produced matching lockfiles for 544 releases, of which 444 matched entirely. For 219 releases differences stem from the publisher's local environment: 182 published files or changes absent from the commit, and release scripts for 32 releases use --allow-dirty. The authors submitted 50 pull requests to OSS-Rebuild (28 merged) and 14 issue reports.",
    "key_findings": [
      "Automated independent rebuilding currently confirms only one in ten crates.io releases, so verifying published artifacts barely works in practice.",
      "The main obstacle is not Cargo non-determinism but the inability to recover publication conditions: the Cargo version is not recorded anywhere in the archive.",
      "Cargo packages the publisher's working directory rather than a commit, so uncommitted local changes legitimately end up in the package, which is exactly the channel the XZ Utils backdoor used.",
      "182 sampled releases contain content absent from the repository; whether it is harmless requires separate analysis.",
      "Some differences are caused by flaws in OSS-Rebuild's own heuristics; fixes have partly been merged already."
    ],
    "stats": [
      {
        "value": "10.3%",
        "label": "of 20,000 crates.io releases reproduced byte for byte"
      },
      {
        "value": "68.6%",
        "label": "of rebuild runs stopped before artifact comparison"
      },
      {
        "value": "1,314",
        "label": "releases with differences caused by the Cargo version, the most common cause"
      },
      {
        "value": "182",
        "label": "releases with files or changes absent from the public commit"
      }
    ],
    "recommendations": [
      "Publishers should publish from a clean working directory without --allow-dirty and keep the lockfile used at publication in the repository.",
      "Cargo and crates.io maintainers should record the Cargo version in the archive and make packaging output depend only on the included files.",
      "Users should verify that critical dependencies match their sources and manually review files that are absent from the repository.",
      "Rebuild tools should flag failures caused by missing public information separately and show exactly which files differ."
    ],
    "why_it_matters": "Independent rebuilding is one of the few ways to catch an XZ Utils-style supply-chain attack where malicious code exists only in the release archive; the work shows this mechanism is barely usable for the Rust ecosystem today and names concrete fixes.",
    "limits": "Non-peer-reviewed preprint. A single fixed version of OSS-Rebuild was used, so the 10.3% figure characterises the tool rather than the inherent reproducibility of crates.io. A run stops at the first obstacle, so it is unknown how many releases would match once it is removed. Some causes (local changes) cannot be tested by repackaging and were judged by comparing artifacts and repository history. Only the source archive is verified, not compiled artifacts; the content of the 182 releases was not analysed for maliciousness.",
    "source_note": "Summary based on the full text of arXiv:2612.21103v1, 13 Dec 2026."
  }
});
