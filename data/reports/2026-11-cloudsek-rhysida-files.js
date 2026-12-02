RDB.add({
  "id": "2026-11-cloudsek-rhysida-files",
  "vendor": "cloudsek",
  "title": "Caught in 4K: The Rhysida Files",
  "title_ru": "CloudSEK: открытый сервер аффилиата Rhysida показал атаки с ИИ-агентом OpenCode",
  "url": "https://www.cloudsek.com/blog/rhysida-ransomware-ai-assisted-cyberattacks",
  "pdf_url": "",
  "published": "2026-11-29",
  "date_precision": "day",
  "added": "2026-12-02",
  "type": "ransomware",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "программы-вымогатели",
    "ИИ-агенты",
    "открытая директория",
    "инфраструктура атакующих"
  ],
  "sectors": [
    "Образование",
    "Здравоохранение"
  ],
  "regions": [
    "США",
    "Европа",
    "Индия",
    "Бразилия",
    "Индонезия"
  ],
  "actors": [
    "Rhysida"
  ],
  "malware": [
    "Rhysida"
  ],
  "cves": [
    "CVE-2026-72898"
  ],
  "ttps": [
    "T1190",
    "T1110.003",
    "T1078",
    "T1486",
    "T1490",
    "T1071.001"
  ],
  "tldr": "CloudSEK изучила открытый промежуточный сервер аффилиата Rhysida: на нём была вся рабочая среда оператора — собственный C2, инструменты массовой эксплуатации, сборки шифровальщика и украденные данные. Часть операции велась с помощью открытого ИИ-агента OpenCode с файлами «передачи смены» между сессиями.",
  "summary": "Это третий выпуск серии CloudSEK «Caught in 4K» о раскрытой инфраструктуре злоумышленников. Оператор держал промпты для повторного входа и файлы задач, фактов и прогресса по каждому проекту, чтобы каждая новая сессия агента продолжала работу с места остановки. Записи показывают развёртывание или подготовку шифрования в организациях образования и здравоохранения с предварительной атакой на резервные копии. Одна уязвимость Metabase (CVE-2026-72898) дала администраторский доступ к бизнес-базам данных в нескольких странах. Все подтверждённые точки входа — утёкшие учётные данные, пароли по умолчанию или непропатченные приложения; параллельно шли массовая эксплуатация и подбор паролей. Собственный C2 маскирует зашифрованные задания под запросы к обычным веб-ресурсам.",
  "key_findings": [
    "Оператор использовал открытый ИИ-агент OpenCode и вёл структурированные файлы передачи контекста между сессиями агента.",
    "Шифровальщик развёртывался или готовился в организациях образования и здравоохранения; резервные копии атаковались до шифрования.",
    "Уязвимость Metabase CVE-2026-72898 дала администраторский доступ к бизнес-БД в нескольких странах.",
    "Все подтверждённые проникновения — через утёкшие учётные данные, пароли по умолчанию или непропатченные приложения.",
    "Похищены удостоверения личности, банковские реквизиты, учётные данные абонентов, API-токены и сетевая документация; CloudSEK уведомила национальные CERT и жертв до публикации."
  ],
  "stats": [
    {
      "value": "1",
      "label": "уязвимость Metabase открыла доступ к БД в нескольких странах"
    },
    {
      "value": "5",
      "label": "регионов с жертвами: США, Европа, Индия, Бразилия, Индонезия"
    },
    {
      "value": "~300",
      "label": "публичных жертв Rhysida по данным трекеров"
    }
  ],
  "recommendations": [
    "Срочно обновить Metabase и закрыть внешний доступ к аналитическим платформам.",
    "Убрать пароли по умолчанию, отслеживать утечки учётных данных и включить MFA для внешних сервисов.",
    "Изолировать резервные копии и контролировать попытки их удаления до шифрования."
  ],
  "why_it_matters": "Редкий прямой взгляд на «кухню» аффилиата RaaS: ИИ-агент повышает производительность оператора, но точки входа остаются банальными — пароли и непатченные приложения.",
  "source_note": "Блог CloudSEK TRIAD от 29.11.2026, основан на содержимом открытого сервера злоумышленника. Оценка числа жертв Rhysida — по публичным трекерам. Индикаторы компрометации в выжимку не включены.",
  "en": {
    "tldr": "CloudSEK examined an exposed staging server of a Rhysida affiliate holding the operator's whole working environment: custom C2, mass-exploitation tooling, encryptor builds and stolen data. Parts of the operation were run with the open-source AI coding agent OpenCode, using handover files between sessions.",
    "summary": "This is the third entry in CloudSEK's 'Caught in 4K' series on exposed threat actor infrastructure. The operator kept re-entry prompts and per-project task, fact and progress files so each new agent session could resume where the last stopped. Records show ransomware deployed or staged against education and healthcare organisations, with backups targeted before encryption. A single Metabase flaw (CVE-2026-72898) gave administrator access to business databases in multiple countries. Every confirmed foothold came from leaked credentials, default passwords or unpatched applications, alongside mass exploitation and password spraying. The custom C2 disguises encrypted tasking as routine web asset requests.",
    "key_findings": [
      "The operator used the open-source AI agent OpenCode and kept structured context-handover files between agent sessions.",
      "Ransomware was deployed or staged at education and healthcare organisations; backups were attacked before encryption.",
      "Metabase vulnerability CVE-2026-72898 provided administrator access to business databases in several countries.",
      "All confirmed intrusions came via leaked credentials, default passwords or unpatched applications.",
      "Stolen data includes identity documents, banking details, subscriber credentials, API tokens and network documentation; CloudSEK notified national CERTs and victims before publication."
    ],
    "stats": [
      {
        "value": "1",
        "label": "Metabase vulnerability opened database access in several countries"
      },
      {
        "value": "5",
        "label": "victim regions: US, Europe, India, Brazil, Indonesia"
      },
      {
        "value": "~300",
        "label": "public Rhysida victims per trackers"
      }
    ],
    "recommendations": [
      "Patch Metabase urgently and remove external access to analytics platforms.",
      "Eliminate default passwords, monitor credential leaks and enforce MFA on external services.",
      "Isolate backups and monitor attempts to delete them ahead of encryption."
    ],
    "why_it_matters": "A rare direct look inside a RaaS affiliate's operation: an AI agent boosts operator productivity, yet the entry points remain mundane - passwords and unpatched apps.",
    "source_note": "CloudSEK TRIAD blog, 29 November 2026, based on the contents of an exposed attacker server. The Rhysida victim count comes from public trackers. Indicators of compromise are not included in this summary."
  }
});
