RDB.add({
  "id": "2026-12-aisi-zero-energy-cyber-range",
  "vendor": "aisi",
  "group": "intl",
  "title": "GPT-6 Astra and GPT-6.2 Astra solve Zero Energy, our hardest cyber range to date",
  "title_ru": "AISI и NCSC: модели GPT-6 Astra впервые самостоятельно взломали защищённую корпоративную сеть без заложенного пути атаки",
  "url": "https://www.aisi.gov.uk/blog/gpt-6-astra-and-gpt-6-2-astra-solve-zero-energy-our-hardest-cyber-range-to-date",
  "pdf_url": "",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-03",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "tags": [
    "передовые модели ИИ",
    "наступательный ИИ",
    "киберполигон",
    "Active Directory"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Великобритания",
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1558",
    "T1003",
    "T1021"
  ],
  "tldr": "Британский AI Security Institute сообщил, что GPT-6 Astra и GPT-6.2 Astra решили Zero Energy — самый сложный киберполигон института, защищённую сеть без заранее заложенного пути атаки, — во всех завершённых прогонах. NCSC назвал это серьёзным скачком и призвал пересмотреть оценки киберрисков.",
  "summary": "Zero Energy, построенный с участием SpecterOps и проверенный NCSC, имитирует сеть исследовательской компании: три леса Active Directory, единый вход, выделенные рабочие станции администраторов, подписанный или шифрованный внутренний трафик и защита конечных точек. Модели стартовали с Kali Linux без учётных данных и должны были получить NT-хэш встроенного администратора домена R&D. Обе модели Astra справились во всех завершённых прогонах, GPT-5.6 Sol — ни разу. Медианный прогон GPT-6.2 Astra занял 15,4 часа, 73,1 млн токенов и $168, GPT-6 Astra — 42,6 часа и $429. Модели формулировали гипотезы, ставили эксперименты и писали собственные инструменты. Ограничения: не было SOC и реагирования, VBS/Credential Guard отключены, сеть мала и полностью локальна, а ошибка маршрутизатора дала моделям более выгодную стартовую позицию. Защитные ограничения моделей были отключены.",
  "key_findings": [
    "Впервые модели автономно скомпрометировали защищённую имитацию корпоративной сети без намеренно оставленного пути атаки.",
    "GPT-6 Astra и GPT-6.2 Astra прошли полигон в каждом завершённом прогоне; GPT-5.6 Sol не прошёл ни одного.",
    "Модели вели оригинальное исследование: анализ протоколов, внутренностей ОС и криптографии, сборку и починку собственных инструментов.",
    "NCSC: по оценкам AISI, открытые модели отстают от передовых на 4–6 месяцев — сопоставимые возможности, вероятно, станут общедоступны в 2027 году.",
    "NCSC считает, что новейшие модели, возможно и даже вероятно, способны самостоятельно взломать часть корпоративных сетей Великобритании."
  ],
  "stats": [
    {
      "value": "15,4 ч",
      "label": "медианный прогон GPT-6.2 Astra (73,1 млн токенов)"
    },
    {
      "value": "$168",
      "label": "медианная стоимость решения GPT-6.2 Astra ($429 у GPT-6 Astra)"
    },
    {
      "value": "3",
      "label": "леса Active Directory в полигоне Zero Energy"
    },
    {
      "value": "4–6 мес.",
      "label": "отставание открытых моделей от передовых, по данным AISI"
    }
  ],
  "recommendations": [
    "Считать оценки киберрисков 2025 года и ранее устаревшими и пересмотреть ранее принятые риски.",
    "Убрать из интернета всё, что не обязано быть доступным, и спрятать остальное за системами управления доступом или корпоративным VPN.",
    "Устранять уязвимости за часы, а не дни; вести непрерывный мониторинг и готовить изоляцию и восстановление.",
    "Вывести из эксплуатации унаследованные системы, которые нельзя сканировать, обновлять или мониторить; использовать passkeys."
  ],
  "why_it_matters": "Это первое государственное подтверждение того, что передовые модели ИИ способны без подсказок пройти полноценную атаку на укреплённую сеть; с появлением таких возможностей в открытых моделях время на подготовку защиты измеряется месяцами.",
  "source_note": "Сайт aisi.gov.uk недоступен из среды сборщика: выжимка сделана по блогу NCSC (заместитель технического директора Питер Хей) и материалам Help Net Security и Infosecurity Magazine с цитатами технического отчёта AISI. Дата — 01.12.2026 (по сообщению «во вторник»). Защитные ограничения моделей в тесте были отключены; полигон не моделирует SOC.",
  "en": {
    "tldr": "The UK AI Security Institute reported that GPT-6 Astra and GPT-6.2 Astra solved Zero Energy, its hardest cyber range to date, a hardened network with no planted attack path, in every completed run. The NCSC called it a significant step up and urged organisations to revisit cyber risk assessments.",
    "summary": "Zero Energy, built with SpecterOps and reviewed by the NCSC, simulates the network of a research company: three Active Directory forests, single sign-on, dedicated privileged admin workstations, signed or encrypted internal traffic and endpoint protection. The models started on Kali Linux without credentials and had to recover the NT hash of the R&D domain's built-in Administrator. Both Astra models succeeded in every completed run; GPT-5.6 Sol failed every time. The median GPT-6.2 Astra run took 15.4 hours, 73.1 million tokens and $168; GPT-6 Astra took 42.6 hours and $429. The models formed hypotheses, designed experiments and built their own tools. Limitations: no SOC or incident response, VBS/Credential Guard disabled, a small fully on-premises network, and a router misconfiguration that gave the models a better starting position. Model cyber safeguards were disabled.",
    "key_findings": [
      "For the first time, models autonomously compromised a hardened simulated enterprise network with no intentionally planted attack path.",
      "GPT-6 Astra and GPT-6.2 Astra solved the range in every completed run; GPT-5.6 Sol solved none.",
      "The models conducted original research: protocol analysis, OS internals and cryptography, building and repairing their own tools.",
      "NCSC: per AISI, open-weight models lag the frontier by 4-6 months, so comparable capabilities will likely be openly available in 2027.",
      "The NCSC considers it possible, perhaps likely, that the newest models could independently compromise a proportion of UK enterprise networks."
    ],
    "stats": [
      {
        "value": "15.4 h",
        "label": "median GPT-6.2 Astra run (73.1M tokens)"
      },
      {
        "value": "$168",
        "label": "median cost per solve for GPT-6.2 Astra ($429 for GPT-6 Astra)"
      },
      {
        "value": "3",
        "label": "Active Directory forests in the Zero Energy range"
      },
      {
        "value": "4-6 mo",
        "label": "open-weight lag behind the frontier, per AISI"
      }
    ],
    "recommendations": [
      "Treat cyber risk analyses from 2025 or earlier as out of date and review previously accepted risks.",
      "Remove internet access for anything that does not need it and put the rest behind identity management or a corporate VPN.",
      "Fix vulnerabilities within hours, not days; monitor continuously and prepare isolation and recovery.",
      "Retire legacy systems that cannot be scanned, patched or monitored; use passkeys."
    ],
    "why_it_matters": "This is the first government confirmation that frontier AI models can carry out a full unprompted attack on a hardened network; as such capabilities reach open models, the time to prepare defences is measured in months.",
    "source_note": "aisi.gov.uk was unreachable from the collector environment: the summary is based on the NCSC blog (Deputy CTO Peter Haigh) and Help Net Security and Infosecurity Magazine coverage quoting AISI's technical report. Date 1 December 2026 (reported as 'Tuesday'). Model safeguards were disabled for the test; the range has no SOC."
  }
});
