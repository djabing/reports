RDB.add({
  "id": "2026-12-arxiv-sharp-behavioural-detection-rules",
  "vendor": "arxiv",
  "title": "Introducing SHARP: Autonomous, Host-Agnostic Behavioural Detection from Raw Endpoint Telemetry",
  "title_ru": "LLM-агенты расследуют заражённый хост и пишут поведенческие правила детектирования: 24 из 28 правил сработали на второй жертве той же кампании, тогда как список IoC почти перестал работать после переименования файлов",
  "url": "https://arxiv.org/abs/2612.28412",
  "pdf_url": "https://arxiv.org/pdf/2612.28412",
  "published": "2026-12-17",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Even Eilertsen, Vasileios Mavroeidis (University of Oslo, Норвегия); Gudmund Grov (Norwegian Defence Research Establishment, FFI, и University of Oslo). Проект Horizon Europe SYNAPSE",
  "confidence": "medium",
  "tags": [
    "ИИ в защите",
    "SOC",
    "детектирование",
    "телеметрия",
    "Sigma",
    "киберразведка",
    "MITRE ATT&CK"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2021-41773",
    "CVE-2021-42013",
    "CVE-2018-16509",
    "CVE-2022-0543"
  ],
  "ttps": [
    "T1071.001",
    "T1059",
    "T1547",
    "T1562"
  ],
  "tldr": "Исследователи Университета Осло и FFI построили SHARP — систему из LLM-агентов, которая без знаний об атаке расследует хост по сырой телеметрии (около 1,2 млн событий) и превращает находки в поведенческие правила Sigma с тегами ATT&CK. Детерминированный фильтр отсеял около двух третей предложенных правил; из 28 прошедших все пережили переименование файлов, 24 сработали на второй жертве кампании DARPA OpTC, 20 — после смены порта C2. Обычный список индикаторов при переименовании терял большую часть совпадений.",
  "summary": "SHARP работает в два этапа. На первом четыре агента (Planner, Query, Analyst, Reviewer) за четыре раунда, не более 12 SQL-запросов, исследуют телеметрию одного хоста. Так как миллион событий не помещается в контекст, детерминированный код заранее сжимает их в граф происхождения, сводку отличий от эталонного «чистого» хоста и описание нормальной активности. Специальная проверка удаляет сущности, которых нет в реальных данных, чтобы отсечь выдумки модели. На втором этапе агент Writer переписывает каждую находку как правило без имён хостов, файлов и адресов. Детерминированный фильтр пропускает правило, только если оно ловит атаку и не срабатывает ни на одном из 48 эталонных чистых хостов. Оценка проводилась на кампании red team DARPA OpTC (Windows) и трёх сценариях ProvSec (Linux: Apache CVE-2021-41773, Ghostscript CVE-2018-16509, Redis CVE-2022-0543). На OpTC 28 уникальных правил, прошедших фильтр, проверили на переименованной копии исходного хоста, второй жертве той же кампании и 50 отложенных чистых хостах. Все 28 сохранили покрытие после переименования, 24 сработали на второй жертве, 20 пережили смену порта C2; 13 правил ни разу не сработали на отложенных хостах, остальные 15 дали 136 событий на 1–6 хостах. Пакет точных индикаторов из того же расследования совпадал с 3294 событиями на исходном хосте, после переименования — с 21, на второй жертве — с 60. Для сравнения взяли 11 публичных правил SigmaHQ, MITRE CAR и OTRF: 9 сработали на атаке, но каждое срабатывало минимум на 23 из 48 чистых хостов, а правило по lsass — на всех 48. Три правила, полученные на уязвимой версии Apache, без изменений сработали и на варианте атаки после неполного патча (CVE-2021-42013). Открытая модель gemma4:e4b на одной потребительской видеокарте выдала правила, сопоставимые по устойчивости, примерно за 5 минут на расследование.",
  "key_findings": [
    "Детерминированный фильтр отклонил около двух третей правил, предложенных LLM; это ключевой барьер против ложных срабатываний.",
    "Из 28 правил, прошедших фильтр, все пережили переименование артефактов, 24 сработали на второй жертве той же кампании, 20 — после смены порта C2.",
    "Пакет точных IoC после переименования файлов упал с 3294 совпадений до 21, а на второй жертве нашёл лишь 60 событий.",
    "11 публичных правил (SigmaHQ, MITRE CAR, OTRF) ловили атаку, но каждое срабатывало минимум на 23 из 48 чистых хостов.",
    "Небольшая открытая модель на одной видеокарте RTX 4090 дала сопоставимую устойчивость правил, так что телеметрия может не покидать периметр."
  ],
  "stats": [
    {
      "value": "24 из 28",
      "label": "правил сработали на второй жертве кампании"
    },
    {
      "value": "3294 → 21",
      "label": "совпадений IoC-пакета до и после переименования файлов"
    },
    {
      "value": "≈2/3",
      "label": "LLM-правил отклонены детерминированным фильтром"
    },
    {
      "value": "≥23 из 48",
      "label": "чистых хостов с ложными срабатываниями у каждого публичного правила"
    }
  ],
  "recommendations": [
    "Обмениваться с партнёрами не только IoC, но и поведенческими правилами с привязкой к ATT&CK, так как индикаторы быстро устаревают после переименования и смены инфраструктуры.",
    "При генерации правил с помощью LLM обязательно прогонять их через детерминированную проверку на атакованном и множестве чистых хостов перед внедрением.",
    "Удалять имена артефактов из описаний находок перед генерацией правил: в эксперименте это подняло долю прошедших фильтр с 5 до 15 из 15.",
    "Перед развёртыванием публичных правил Sigma проверять их на собственной чистой телеметрии и настраивать исключения."
  ],
  "why_it_matters": "Работа показывает практичный путь автоматизации детектирования для SOC: LLM-агенты выполняют рутинное расследование, а детерминированный код отвечает за достоверность. Правила при этом устойчивы к дешёвым изменениям атакующего, которые обесценивают обмен IoC.",
  "source_note": "Препринт arXiv:2612.28412 (v1 от 17.12.2026); выжимка по полному тексту HTML-версии. Работа финансируется ЕС (Horizon Europe SYNAPSE).",
  "limits": "Ранняя проверка осуществимости: по 10 расследований на источник для каждой из пяти моделей, четыре сценария атаки (одна кампания Windows и три эксплойта Linux), ложные срабатывания измерены только на Windows. Правила — одиночные условия, а не цепочки действий; часть содержит эфемерные порты или внутренние диапазоны IP среды. 24 из 50 отложенных хостов частично участвовали в построении эталона. Устойчивость к намеренному обману LLM (подброшенным строкам) не проверялась. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Researchers from the University of Oslo and FFI built SHARP, a system of LLM agents that investigates a host from raw telemetry (about 1.2 million events) with no prior knowledge of the attack and turns findings into ATT&CK-tagged behavioural Sigma rules. A deterministic gate rejected about two-thirds of proposed rules; of the 28 that passed, all survived file renaming, 24 fired on the second victim of a DARPA OpTC campaign and 20 survived a C2 port change. A plain indicator list lost most of its matches after renaming.",
    "summary": "SHARP works in two stages. In the first, four agents (Planner, Query, Analyst, Reviewer) investigate a single host's telemetry over four rounds with at most 12 SQL queries. Because a million events do not fit in context, deterministic code first condenses them into a provenance graph, a summary of differences from a clean reference host and a description of normal activity. A dedicated check removes entities absent from the real data to cut model fabrications. In the second stage a Writer agent rewrites each finding as a rule with no host, file or address names. A deterministic gate admits a rule only if it catches the attack and fires on none of 48 clean gate hosts. Evaluation used the DARPA OpTC red-team campaign (Windows) and three ProvSec scenarios (Linux: Apache CVE-2021-41773, Ghostscript CVE-2018-16509, Redis CVE-2022-0543). On OpTC, 28 distinct gated rules were tested on a renamed copy of the source host, the second victim of the same campaign and 50 held-out clean hosts. All 28 kept coverage after renaming, 24 fired on the second victim, 20 survived a C2 port change; 13 never fired on held-out hosts, the other 15 produced 136 events on one to six hosts each. The exact-indicator package from the same investigation matched 3,294 events on the source host, 21 after renaming and 60 on the second victim. For comparison, 11 public rules from SigmaHQ, MITRE CAR and OTRF were tested: 9 caught the attack, but each fired on at least 23 of the 48 clean hosts, and an lsass rule fired on all 48. Three rules derived from the vulnerable Apache version fired unchanged on the attack variant after an incomplete patch (CVE-2021-42013). The open-weight gemma4:e4b on a single consumer GPU produced rules of comparable durability in about five minutes per investigation.",
    "key_findings": [
      "The deterministic gate rejected about two-thirds of LLM-proposed rules; it is the key barrier against false positives.",
      "Of 28 gated rules, all survived artifact renaming, 24 fired on the second victim of the same campaign and 20 survived a C2 port change.",
      "After file renaming, the exact-IoC package dropped from 3,294 matches to 21 and found only 60 events on the second victim.",
      "Eleven public rules (SigmaHQ, MITRE CAR, OTRF) caught the attack, but each fired on at least 23 of 48 clean hosts.",
      "A small open-weight model on a single RTX 4090 reached comparable rule durability, so telemetry can stay inside the perimeter."
    ],
    "stats": [
      {
        "value": "24 of 28",
        "label": "rules fired on the campaign's second victim"
      },
      {
        "value": "3,294 to 21",
        "label": "IoC package matches before and after file renaming"
      },
      {
        "value": "~2/3",
        "label": "LLM rules rejected by the deterministic gate"
      },
      {
        "value": ">=23 of 48",
        "label": "clean hosts with false positives for each public rule"
      }
    ],
    "recommendations": [
      "Share behavioural, ATT&CK-tagged rules with partners, not only IoCs, since indicators go stale quickly after renaming and infrastructure changes.",
      "When generating rules with LLMs, always run them through a deterministic check against the attacked host and many clean hosts before deployment.",
      "Strip artifact names from finding descriptions before rule generation: in the experiment this raised the gate-pass rate from 5 to 15 of 15.",
      "Test public Sigma rules against your own clean telemetry and tune exclusions before deploying them."
    ],
    "why_it_matters": "The paper shows a practical path to automating SOC detection engineering: LLM agents do the routine investigation while deterministic code guarantees reliability, and the resulting rules withstand cheap attacker changes that make IoC sharing obsolete.",
    "source_note": "arXiv preprint 2612.28412 (v1 of 17 December 2026); summarised from the full HTML text. Funded by the EU (Horizon Europe SYNAPSE).",
    "limits": "Early feasibility study: ten investigations per source for each of five models, four attack scenarios (one Windows campaign and three Linux exploits), false positives measured on Windows only. Rules are single conditions rather than action sequences; some embed ephemeral ports or the environment's internal IP ranges. 24 of the 50 held-out hosts partly contributed to the baseline. Robustness to deliberate manipulation of the LLM (planted strings) was not tested. The preprint has not been peer reviewed."
  }
});
