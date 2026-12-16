RDB.add({
  "id": "2026-12-arxiv-deepfake-hydra-model-takedown",
  "vendor": "arxiv",
  "title": "The Deepfake Hydra: An empirical audit of open-weights deepfake models post-takedown",
  "title_ru": "«Гидра дипфейков»: через год после чистки Civitai 98,9% моделей для дипфейков реальных людей всё ещё доступны в сети",
  "url": "https://arxiv.org/abs/2612.23104",
  "pdf_url": "https://arxiv.org/pdf/2612.23104",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-16",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Will Hawkins, Chris Russell, Brent Mittelstadt (Оксфордский университет)",
  "confidence": "medium-high",
  "tags": [
    "дипфейки",
    "модели с открытыми весами",
    "модерация контента",
    "измерения"
  ],
  "sectors": [
    "Онлайн-платформы",
    "ИИ"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Оксфордские исследователи проследили судьбу 34 439 моделей для генерации изображений конкретных людей, удалённых Civitai в мае 2025 года: 98,9% по-прежнему проиндексированы в сети, а у 83,5% есть побайтно идентичные зеркала, в основном на TensorFiles и Hugging Face. Удаление с одной платформы не убирает модель из экосистемы.",
  "summary": "Авторы взяли модели с тегом Celeb, размещавшиеся на Civitai, проверили их статус через API и с помощью индекса CivArchive (сопоставление по SHA-256) искали копии на других площадках, не скачивая файлы. Civitai удалила 99,3% моделей, но найдено 50 767 зеркал для 29 331 модели, у двух моделей — более 100 копий. На TensorFiles — 28 318 зеркал, на Hugging Face — 21 379, из которых 16 537 (77,4%) живы в 2232 репозиториях. Hugging Face разово удалила 4440 файлов в августе 2025 года после публикации в СМИ, но после этого загружено ещё 2395 зеркал, примерно каждое пятое совпадает с ранее удалённым файлом. Поиск по названию модели на Hugging Face выдаёт зеркало в топ-100 лишь в 4% случаев, то есть контент распространяется вне публичного поиска. Авторы предлагают межплатформенную базу хешей весов с независимым управлением.",
  "key_findings": [
    "Удаление моделей с Civitai почти полное (99,3%), но 98,9% моделей остаются проиндексированными в других местах.",
    "У 83,5% моделей есть побайтно идентичные зеркала; 18,7% подтверждённо можно скачать с Hugging Face.",
    "Точечные удаления не останавливают повторные загрузки: после чистки на Hugging Face появилось ещё 2395 зеркал.",
    "Зеркала сконцентрированы: крупнейший репозиторий Hugging Face держит 33,9% живых моделей.",
    "Сопоставление по хешам — дешёвый способ проверки при загрузке: база занимает около 1 МБ."
  ],
  "stats": [
    {
      "value": "34 439",
      "label": "моделей для дипфейков реальных людей отслежено"
    },
    {
      "value": "98,9%",
      "label": "остаются проиндексированными в сети после удаления с Civitai"
    },
    {
      "value": "50 767",
      "label": "найденных зеркал"
    },
    {
      "value": "16 537",
      "label": "живых зеркал на Hugging Face в 2232 репозиториях"
    }
  ],
  "recommendations": [
    "Создать межплатформенную базу хешей известных весов моделей для дипфейков и проверять загрузки по ней.",
    "Дополнять точные хеши перцептивными для выявления слегка изменённых файлов.",
    "Перейти от реагирования на жалобы к проактивному поиску на платформах хостинга моделей.",
    "Поручить ведение базы независимому органу с прозрачными критериями и порядком обжалования."
  ],
  "why_it_matters": "Модели для дипфейков применяются для травли, мошенничества и имперсонации; исследование показывает, что текущая модерация на уровне одной платформы не работает.",
  "limits": "Препринт. Выборка ограничена моделями Celeb с Civitai на январь 2025 года — реальный масштаб занижен. Частный обмен, облачные диски и мессенджеры не видны, поэтому число зеркал — нижняя граница; точный SHA-256 пропускает изменённые файлы. TensorFiles проверен выборочно (100 ссылок), генерация изображений не тестировалась. Один из авторов во время работы был сотрудником Google DeepMind.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2612.23104v1 от 14.12.2026.",
  "en": {
    "tldr": "Oxford researchers tracked 34,439 models for generating images of specific people that Civitai removed in May 2025: 98.9% remain indexed online and 83.5% have byte-identical mirrors, mostly on TensorFiles and Hugging Face. Removal from one platform does not remove a model from the ecosystem.",
    "summary": "The authors took Celeb-tagged models once hosted on Civitai, checked their status via the API and used the CivArchive index (SHA-256 matching) to find copies elsewhere without downloading files. Civitai removed 99.3% of models, yet 50,767 mirrors were found for 29,331 models, with two models mirrored over 100 times. TensorFiles hosts 28,318 mirrors and Hugging Face 21,379, of which 16,537 (77.4%) are live across 2,232 repositories. Hugging Face removed 4,440 files in August 2025 after a media report, but 2,395 more mirrors were uploaded afterwards, about one in five matching a previously removed file. Searching a model's name on Hugging Face surfaces a mirror in the top 100 only 4% of the time, so distribution happens outside public search. The authors propose a cross-platform hash database of weights under independent governance.",
    "key_findings": [
      "Civitai's removal was almost complete (99.3%), but 98.9% of models remain indexed elsewhere.",
      "83.5% of models have byte-identical mirrors; 18.7% are verifiably downloadable from Hugging Face.",
      "One-off removals do not stop re-uploads: 2,395 more mirrors appeared on Hugging Face after the sweep.",
      "Mirrors are concentrated: the largest Hugging Face repository holds 33.9% of live models.",
      "Hash matching is a cheap upload check: the database is about 1 MB."
    ],
    "stats": [
      {
        "value": "34,439",
        "label": "deepfake models of real people tracked"
      },
      {
        "value": "98.9%",
        "label": "remain indexed online after removal from Civitai"
      },
      {
        "value": "50,767",
        "label": "mirrors identified"
      },
      {
        "value": "16,537",
        "label": "live mirrors on Hugging Face across 2,232 repositories"
      }
    ],
    "recommendations": [
      "Build a cross-platform hash database of known deepfake model weights and check uploads against it.",
      "Complement exact hashes with perceptual hashing to catch slightly altered files.",
      "Move from complaint-driven takedowns to proactive detection on model hosting platforms.",
      "Have an independent body maintain the database with transparent criteria and an appeals process."
    ],
    "why_it_matters": "Deepfake models are used for harassment, fraud and impersonation; the study shows that single-platform moderation does not work.",
    "limits": "Preprint. The sample is limited to Civitai Celeb models as of January 2025, so the true scale is underestimated. Private sharing, cloud drives and messengers are invisible, so mirror counts are lower bounds; exact SHA-256 matching misses altered files. TensorFiles was spot-checked (100 links) and image generation was not tested. One author was employed by Google DeepMind during the work.",
    "source_note": "Summary based on the full text of arXiv:2612.23104v1, 14 Dec 2026."
  }
});
