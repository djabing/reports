RDB.add({
  "id": "2026-12-cisco-talos-uat-10147-attack-chain",
  "vendor": "cisco-talos",
  "title": "Countering AI with AI: Reconstructing UAT-10147's observed operational attack chain",
  "title_ru": "Cisco Talos: реконструкция цепочки атак китаеязычной группы UAT-10147 с агентным ИИ — 656 857 целей и десятки подтверждённых взломов",
  "url": "https://blog.talosintelligence.com/countering-ai-with-ai-reconstructing-uat-10147s-observed-operational-attack-chain/",
  "pdf_url": "",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "apt",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "агентный ИИ",
    "ИИ в атаках",
    "n-day уязвимости",
    "WordPress",
    "веб-серверы"
  ],
  "sectors": [
    "Госсектор",
    "Электронная коммерция"
  ],
  "regions": [
    "АТР",
    "Вьетнам",
    "Япония"
  ],
  "tldr": "Talos проанализировал 6360 файлов (около 15 ГБ) с открытого сервера китаеязычной группы UAT-10147, встраивающей агентный ИИ в операции. Группа просканировала 656 857 сетевых целей, отобрала 20 427 приоритетных, но подтверждённых взломов немного: ИИ резко расширил охват и скорость разведки, а не результативность.",
  "summary": "Продолжение августовского отчёта Talos об ИИ-инструментах UAT-10147. Для разбора утечки исследователи сами применили LLM поверх детерминированной предобработки (сжатие до структурированной сводки около 1 МБ). Цепочка включала шесть фаз: массовое сканирование, оппортунистическую эксплуатацию старых уязвимостей (ThinkPHP, Drupal, Log4j, открытые .env и Git, Redis без аутентификации), целевую эксплуатацию свежих n-day (cPanel/WHM CVE-2026-41940, PHP-CGI CVE-2024-4577, CyberPanel), атаки на сайты WordPress японской электронной коммерции и Вьетнама, четырёхэтапную операцию против ArcGIS-сервера вьетнамского госоргана и безуспешную попытку факторизовать ключ RSA-512 (CADO-NFS работал почти 10 дней). Около 209 файлов оценены как созданные ИИ. Talos отмечает, что LLM хорошо справляется с описанием и диагностикой, а прогнозные выводы требуют проверки человеком.",
  "key_findings": [
    "Общее число сетевых целей — 656 857, из них 20 427 отмечены как высокоприоритетные; основная активность — в АТР (Китай, Вьетнам, Малайзия, Тайвань, Япония, Индия, Австралия).",
    "Массовые кампании дают мало результата: CVE-2024-4577 проверена на 200 тыс. записях — код выполнен на 18 системах; CyberPanel CVE-2024-51567 — 13 028 IP, выполнение команд на 24 хостах.",
    "По cPanel/WHM CVE-2026-41940 после десятков тысяч попыток удалённое выполнение команд и смена паролей подтверждены лишь на шести узлах.",
    "В операции против вьетнамского госоргана четыре Python-скрипта для атаки на ArcGIS созданы за 15 минут; через Service Definition-пакеты утекли имена пользователей и сведения об инфраструктуре.",
    "ИИ эффективнее всего в разведке и сборе информации и гораздо слабее — в получении аутентифицированного доступа, закреплении и полной компрометации."
  ],
  "stats": [
    {
      "value": "656 857",
      "label": "сетевых целей в журналах UAT-10147"
    },
    {
      "value": "20 427",
      "label": "высокоприоритетных целей"
    },
    {
      "value": "6360",
      "label": "файлов (≈15 ГБ) проанализировано"
    },
    {
      "value": "≈209",
      "label": "файлов оценены как созданные ИИ"
    }
  ],
  "actors": [
    "UAT-10147"
  ],
  "malware": [],
  "cves": [
    "CVE-2026-41940",
    "CVE-2024-4577",
    "CVE-2024-51567",
    "CVE-2023-21554",
    "CVE-2024-28000",
    "CVE-2024-10924",
    "CVE-2023-6553",
    "CVE-2020-25213",
    "CVE-2023-6063",
    "CVE-2019-15107",
    "CVE-2022-0824"
  ],
  "ttps": [
    "T1595.002",
    "T1190",
    "T1110.003",
    "T1110.001",
    "T1505.003",
    "T1078",
    "T1592"
  ],
  "recommendations": [
    "Срочно закрывать свежие n-day на публичных веб-панелях (cPanel/WHM, CyberPanel, PHP-CGI) и плагины WordPress из списка Talos.",
    "Убрать из интернета служебные интерфейсы (MSMQ, RDP на нестандартных портах, Redis, Spring Boot Actuator), открытые .env и Git-репозитории.",
    "Защищать формы входа от перебора: ограничение попыток, MFA, мониторинг аномалий OAuth2/JWT.",
    "Применять опубликованные правила Snort и IOC из репозитория Cisco-Talos/IOCs; учитывать, что ИИ ускоряет переход от сканирования к эксплуатации."
  ],
  "why_it_matters": "Редкий взгляд «изнутри» на реальную операцию с агентным ИИ: цифры показывают, что ИИ многократно увеличивает масштаб разведки, но базовая гигиена (патчи, закрытые сервисы, защита от перебора) по-прежнему отсекает подавляющее большинство попыток.",
  "source_note": "Выжимка по оригинальной публикации Cisco Talos (Threat Spotlight, автор Joey Chen, 03.12.2026). Атрибуция и оценка участия ИИ — экспертные суждения Talos; сопоставление MITRE ATT&CK сделано редакцией.",
  "en": {
    "tldr": "Talos analysed 6,360 files (about 15 GB) from an exposed server belonging to UAT-10147, a Chinese-speaking group that embeds agentic AI in its operations. The group scanned 656,857 network targets and flagged 20,427 as high-interest, yet confirmed compromises were few: AI dramatically widened reconnaissance breadth and speed rather than success rates.",
    "summary": "A follow-up to Talos's August report on UAT-10147's AI-assisted tooling. To process the leak, researchers applied an LLM on top of deterministic preprocessing (reducing it to a structured summary of about 1 MB). The chain had six phases: internet-scale scanning, opportunistic exploitation of legacy flaws (ThinkPHP, Drupal, Log4j, exposed .env and Git, unauthenticated Redis), focused exploitation of recent n-days (cPanel/WHM CVE-2026-41940, PHP-CGI CVE-2024-4577, CyberPanel), attacks on Japanese e-commerce and Vietnamese WordPress sites, a four-stage operation against a Vietnamese government ArcGIS server, and an unsuccessful attempt to factor an RSA-512 key (CADO-NFS ran for almost 10 days). About 209 files were assessed as AI-created. Talos notes that LLMs do well at descriptive and diagnostic tasks, while predictive conclusions need human review.",
    "key_findings": [
      "Total network targets reached 656,857, with 20,427 marked high-interest; activity concentrated in APAC (China, Vietnam, Malaysia, Taiwan, Japan, India, Australia).",
      "Mass campaigns yielded little: CVE-2024-4577 was tested on 200,000 records with code execution on 18 systems; CyberPanel CVE-2024-51567 on 13,028 IPs with command execution on 24 hosts.",
      "For cPanel/WHM CVE-2026-41940, tens of thousands of attempts produced confirmed remote command execution and password changes on only six endpoints.",
      "In the operation against a Vietnamese government body, four Python scripts targeting ArcGIS were created within 15 minutes; Service Definition packages leaked usernames and infrastructure details.",
      "AI was most effective for reconnaissance and information gathering and far less evident in gaining authenticated access, persistence or full compromise."
    ],
    "stats": [
      {
        "value": "656,857",
        "label": "network targets in UAT-10147 logs"
      },
      {
        "value": "20,427",
        "label": "high-interest targets"
      },
      {
        "value": "6,360",
        "label": "files (~15 GB) analysed"
      },
      {
        "value": "~209",
        "label": "files assessed as AI-created"
      }
    ],
    "recommendations": [
      "Patch recent n-days on public web panels (cPanel/WHM, CyberPanel, PHP-CGI) and the WordPress plugins listed by Talos without delay.",
      "Remove service interfaces from the internet (MSMQ, RDP on non-standard ports, Redis, Spring Boot Actuator), along with exposed .env files and Git repositories.",
      "Protect login forms against brute force: rate limiting, MFA, and monitoring for OAuth2/JWT anomalies.",
      "Deploy the published Snort rules and IOCs from the Cisco-Talos/IOCs repository, bearing in mind that AI shortens the path from scanning to exploitation."
    ],
    "why_it_matters": "A rare inside view of a real operation run with agentic AI: the numbers show AI multiplies reconnaissance scale, while basic hygiene (patching, closed services, brute-force protection) still stops the vast majority of attempts.",
    "source_note": "Summary based on the original Cisco Talos publication (Threat Spotlight by Joey Chen, 3 December 2026). Attribution and assessment of AI involvement are Talos's expert judgements; the MITRE ATT&CK mapping was done by the editors."
  }
});
