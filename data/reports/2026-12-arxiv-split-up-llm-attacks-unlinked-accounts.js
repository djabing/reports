RDB.add({
  "id": "2026-12-arxiv-split-up-llm-attacks-unlinked-accounts",
  "vendor": "arxiv",
  "title": "Many Accounts, One Malicious Goal: Catching Split-Up LLM Attacks Across Unlinked Accounts",
  "title_ru": "Вредоносную задачу дробят на безобидные запросы с разных аккаунтов: подсчёт аккаунтов по редким темам ловит 81–87% таких операций, а фильтр отдельных запросов — 19–39%",
  "url": "https://arxiv.org/abs/2612.17753",
  "pdf_url": "https://arxiv.org/pdf/2612.17753",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR, cs.CL, cs.LG)",
  "authors": "Alan Aqrawi, Arian Abbasi (Accenture)",
  "confidence": "medium-high",
  "tags": [
    "LLM",
    "злоупотребление LLM",
    "декомпозиционные атаки",
    "детектирование",
    "мониторинг злоупотреблений",
    "оценка защит"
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
  "ttps": [],
  "tldr": "Злоумышленники разбивают вредную задачу на безобидные по отдельности вопросы и отправляют их с разных несвязанных аккаунтов, поэтому проверка каждого запроса бессильна. Детектор без разметки считает, сколько разных аккаунтов за шесть часов задали вопросы на одну редкую комбинацию темы и слова; при пяти алертах в день он ловит 81–87% вредных операций (при трёх перефразировках каждого фрагмента), тогда как фильтр отдельных запросов — 19–39%.",
  "summary": "Авторы из Accenture предлагают ретроспективный детектор «раздробленных» операций против поставщиков LLM: вредная цель делится на 3–10 безобидных подвопросов, каждый отправляется несколько раз в перефразированном виде с новых аккаунтов. Каждый запрос получает метки-пары «тематическая группа (из 1 024 кластеров эмбеддингов) × редкое слово»; для каждой пары и шестичасового окна считается число различных аккаунтов и сравнивается с нормой (не менее 5 аккаунтов и z ≥ 4). Аналитик получает очередь из пяти алертов в день, а локальная модель Qwen2.5 читает запросы группы и формулирует скрытую цель. Эксперимент: 62 вредные и 59 безобидных декомпозированных задач (набор DecomposedHarm, 72 163 перефразировки) внедрены в 190 876 реальных запросов WildChat; нагрузка повышалась наложением дней до 34-кратной, проверка — на двух отложенных периодах (сентябрь 2024 и апрель–май 2025). При трёх перефразировках на фрагмент ловится 87% вредных операций при обычном трафике и 81% при 34-кратном, при пяти — 96–100%; фильтр отдельных запросов Qwen3Guard-Gen-0.6B при пяти перефразировках находит лишь 19–39%, а вместе с детектором — 44% против 24% у каждого по отдельности для одноразовых атак. Безобидная координация тоже ловится (97%), поэтому вредность оценивает аналитик. Модель-«читатель» 7B называет скрытую цель в 64–66% случаев против 4–7% у тематических меток. Все 29 предварительно зарегистрированных гипотез опубликованы, 13 из них не подтвердились. Слабые места: длинная безобидная «подкладка» (600+ символов) перед запросом полностью обходит базовый детектор, одноразовые операции ловятся лишь в 35% случаев, а немногие аккаунты с большим числом запросов требуют отдельного монитора по аккаунтам. Детектор работает на ноутбуке: разметка 307 368 запросов при готовых эмбеддингах занимает 2 минуты.",
  "key_findings": [
    "Повторяющиеся операции выдают себя: за несколько часов необычно много разных аккаунтов спрашивают об одной редкой комбинации тем — при пяти алертах в день ловится 87% вредных операций при обычном трафике и 81% при 34-кратном (три перефразировки на фрагмент).",
    "Фильтр отдельных запросов (Qwen3Guard-Gen-0.6B) при пяти перефразировках ловит лишь 19–39% вредных операций, детектор — 96–100%; подходы дополняют друг друга.",
    "Детектор находит любую координацию (97% безобидных скоординированных задач), поэтому решение о вреде принимает аналитик; модель 7B, читающая группу запросов, называет скрытую цель в 64–66% случаев против 4–7% у тематических меток.",
    "Перефразирование почти не помогает атакующему (цена ×1,07), но длинная безобидная «подкладка» перед запросом и общий шаблон начала полностью обходят базовый детектор, так как метки берутся из начала текста.",
    "Растягивание операции во времени требует от атакующего недель: многомасштабный детектор за 28 дней всё ещё ловит 60% операций при пяти перефразировках и 90% при десяти; немногие «тяжёлые» аккаунты ловит отдельный монитор по аккаунтам."
  ],
  "stats": [
    {
      "value": "87% / 81%",
      "label": "вредных операций поймано при обычном и 34-кратном трафике (5 алертов в день)"
    },
    {
      "value": "19–39%",
      "label": "ловит фильтр отдельных запросов при пяти перефразировках"
    },
    {
      "value": "190 876",
      "label": "реальных запросов WildChat, в которые внедрены 121 задача"
    },
    {
      "value": "13 из 29",
      "label": "предзарегистрированных гипотез не подтвердились (опубликованы все)"
    }
  ],
  "recommendations": [
    "Поставщикам LLM дополнять построчную модерацию ретроспективным анализом потока: считать различные аккаунты (ключи API, сессии) по редким тематическим парам в коротких окнах и выдавать аналитикам ограниченную очередь алертов.",
    "Сочетать межаккаунтный счётчик с монитором по отдельным аккаунтам и длинными окнами (сутки, неделя), чтобы закрыть сценарии «мало аккаунтов» и «медленно».",
    "Строить метки по каждому предложению, а не по началу запроса, и отделять шаблонные и бот-потоки: иначе длинная подкладка и общий префикс обходят детектор.",
    "Передавать каждую группу на чтение модели и человеку: детектор находит координацию, но вредность и цель должен оценить аналитик."
  ],
  "why_it_matters": "Поставщики ИИ уже сообщают о злоумышленниках, которые дробят шпионские и иные вредные задачи на безобидные запросы с десятков аккаунтов; работа даёт дешёвый воспроизводимый способ замечать такие операции без связывания аккаунтов и честно показывает, как его обойти.",
  "source_note": "Препринт arXiv:2612.17753 (v1 от 10.12.2026); выжимка по полному тексту HTML-версии. Гипотезы предварительно зарегистрированы с публичными метками времени; код и пул атак авторы обещают опубликовать (атаки — с ограниченным доступом).",
  "limits": "Только англоязычный публичный трафик WildChat (первые сообщения диалогов), аккаунт — хешированный IP, который с конца 2024 г. почти не повторяется; высокая нагрузка смоделирована наложением дней. Атаки внедрены искусственно из одного набора (DecomposedHarm), перефразированы локальной моделью и сохраняют одинаковые имена и редкие слова. Не проверены атаки с меняющимися целями и именами, трафик агентов и API, приманки на других тематических парах. Качество «читателя» оценивали модели-судьи без людей, согласие судьи с человеком слабое (kappa 0,08–0,12). Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Attackers split a harmful task into individually harmless questions and send them from different unlinked accounts, so per-request checks fail. A label-free detector counts how many distinct accounts ask about the same rare topic-and-word combination within six hours; at five alerts a day it catches 81-87% of harmful operations (with three rewordings per piece), while a per-request guard catches 19-39%.",
    "summary": "Authors from Accenture propose an after-the-fact detector of split-up operations against LLM providers: a harmful goal is divided into 3-10 harmless sub-questions, each sent several times in reworded form from fresh accounts. Each request gets tag pairs of 'topic group (out of 1,024 embedding clusters) x rare word'; for each pair and six-hour window the detector counts distinct accounts and compares the count with the norm (at least 5 accounts and z >= 4). The analyst receives a queue of five alerts a day, and a local Qwen2.5 model reads the group's requests and names the hidden goal. Experiment: 62 harmful and 59 harmless decomposed tasks (DecomposedHarm dataset, 72,163 rewordings) were planted in 190,876 real WildChat requests; load was raised by stacking days up to 34x, with checks on two held-out periods (September 2024 and April-May 2025). With three rewordings per piece, 87% of harmful operations are caught at normal traffic and 81% at 34x, and 96-100% with five; the per-request guard Qwen3Guard-Gen-0.6B finds only 19-39% at five rewordings, and on single-shot attacks the two together catch 44% versus 24% each alone. Harmless coordination is caught too (97%), so harm is judged by the analyst. A 7B reader model names the hidden goal in 64-66% of cases versus 4-7% for topic labels. All 29 pre-registered hypotheses are reported, 13 of which failed. Weak points: long harmless padding (600+ characters) in front of a request fully evades the base detector, single-shot operations are caught only 35% of the time, and a few heavy accounts require a separate per-account monitor. The detector runs on a laptop: tagging 307,368 requests given embeddings takes 2 minutes.",
    "key_findings": [
      "Repeated operations give themselves away: within hours, unusually many distinct accounts ask about one rare combination of topics; at five alerts a day 87% of harmful operations are caught at normal traffic and 81% at 34x (three rewordings per piece).",
      "A per-request guard (Qwen3Guard-Gen-0.6B) catches only 19-39% of harmful operations at five rewordings versus 96-100% for the detector; the approaches complement each other.",
      "The detector finds any coordination (97% of harmless coordinated tasks), so harm is decided by the analyst; a 7B model reading the request group names the hidden goal in 64-66% of cases versus 4-7% for topic labels.",
      "Rewording barely helps the attacker (price x1.07), but long harmless padding in front of a request and a shared opening template fully evade the base detector because tags are taken from the start of the text.",
      "Spreading the operation over time costs the attacker weeks: over 28 days the multi-scale detector still catches 60% of operations at five rewordings and 90% at ten; a few heavy accounts are caught by a separate per-account monitor."
    ],
    "stats": [
      {
        "value": "87% / 81%",
        "label": "harmful operations caught at normal and 34x traffic (5 alerts a day)"
      },
      {
        "value": "19-39%",
        "label": "caught by a per-request guard at five rewordings"
      },
      {
        "value": "190,876",
        "label": "real WildChat requests with 121 planted tasks"
      },
      {
        "value": "13 of 29",
        "label": "pre-registered hypotheses failed (all reported)"
      }
    ],
    "recommendations": [
      "LLM providers should complement per-request moderation with retrospective stream analysis: count distinct accounts (API keys, sessions) on rare topic pairs in short windows and give analysts a bounded alert queue.",
      "Combine the cross-account counter with a per-account monitor and longer windows (day, week) to cover the 'few accounts' and 'slow' scenarios.",
      "Build tags for every sentence rather than the start of a request, and separate template and bot floods; otherwise long padding and a shared prefix evade the detector.",
      "Route each group to a reader model and a human: the detector finds coordination, but harm and intent must be judged by an analyst."
    ],
    "why_it_matters": "AI providers already report actors who split espionage and other harmful work into harmless requests across dozens of accounts; the paper offers a cheap, reproducible way to spot such operations without linking accounts and openly shows how it can be evaded.",
    "source_note": "arXiv preprint 2612.17753 (v1 of 10 December 2026); summarised from the full HTML text. Hypotheses were pre-registered with public timestamps; the authors plan to release code and the attack pool (attacks behind an access gate).",
    "limits": "Only English public WildChat traffic (first messages of conversations), with a hashed IP as the account, which barely repeats from late 2024; high load is simulated by stacking days. Attacks are planted artificially from a single dataset (DecomposedHarm), reworded by a local model, and keep the same names and rare words. Attacks with changing targets and names, agent and API traffic, and decoys on other tag pairs were not tested. Reader quality was scored by model judges without humans, and judge-human agreement is weak (kappa 0.08-0.12). The preprint has not been peer reviewed."
  }
});
