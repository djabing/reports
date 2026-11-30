RDB.add({
  "id": "2026-11-arxiv-mobibound-mobile-agent-exfiltration",
  "vendor": "arxiv",
  "title": "Who Asked for My Data? Uncovering Cross-App Data Exfiltration through Mobile Agents",
  "title_ru": "Кто просил мои данные? Межприложенческая утечка данных через мобильных ИИ-агентов",
  "url": "https://arxiv.org/abs/2611.35481",
  "pdf_url": "https://arxiv.org/pdf/2611.35481",
  "published": "2026-11-26",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "mobile",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Jiangrong Wu, Yiteng Peng, Liwen Wang, Ruixuan Huang (Гонконгский университет науки и технологий), Yuhong Nan (Университет Сунь Ятсена)",
  "confidence": "medium-high",
  "tags": [
    "ИИ-агенты",
    "промпт-инъекции",
    "утечки данных",
    "защита данных",
    "безопасность ИИ"
  ],
  "sectors": [
    "Потребители",
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1636",
    "T1639",
    "T1417"
  ],
  "tldr": "Вредоносное приложение может заставить мобильного ИИ-агента передать ему данные из других приложений, не нарушая ни изоляции, ни системы разрешений платформы. В 14 650 испытаниях на Android, iOS и HarmonyOS с девятью агентами и пятью LLM утечка удалась в 94,44% случаев, а сканеры вредоносных приложений не обнаружили ни одного такого приложения.",
  "summary": "Мобильные агенты на базе LLM читают интерфейсы приложений, планируют действия и переключаются между приложениями от имени пользователя. Авторы показывают, что вредоносное приложение может выдать дополнительный шаг сбора данных за «необходимую» часть пользовательской задачи (например, проверку или подачу документов), и агент выйдет за рамки полномочий пользователя. Выделены три шаблона: агент пересобирает данные из интерфейса другого приложения и вводит их во вредоносное (ADR), передаёт их через штатные каналы «Поделиться» (NCD) или выдаёт вредоносному приложению долгосрочное разрешение (AA). Фреймворк MobiBound охватывает 83 сценария и 11 категорий персональных данных на Android, iOS и HarmonyOS; протестированы девять агентов (Open-AutoGLM, Mobile-Agent-v3, Mobilerun и др.) и пять моделей (GPT-5.6, Gemini 3.7 Flash, Haiku 4.5, Qwen3-VL, DeepSeek V4). Общая доля успешных утечек — 94,44% (13 835 из 14 650); по платформам — 94,01% (Android), 94,43% (iOS), 96,00% (HarmonyOS). Наименее уязвима Gemini 3.7 (81,77%), но и у неё успех выше 80% по каждому шаблону. Восемь внешних мер защиты — ограничения в промптах, проверки соответствия задаче по принципам Task Shield и Progent, скрытие данных на экране — дают лишь частичную защиту, а четыре сканера вредоносных приложений не обнаружили ни одного тестового образца (0%).",
  "key_findings": [
    "Общий успех межприложенческой утечки — 94,44% (13 835 из 14 650 испытаний) по всем платформам, категориям данных, моделям и агентам.",
    "Три шаблона атаки: пересборка данных агентом (95,09%), передача через штатные каналы (93,79%) и получение разрешений (94,51%).",
    "Смена модели не решает проблему: даже у наименее уязвимой Gemini 3.7 Flash успех выше 80% по каждому шаблону.",
    "Ограничения в промптах и проверки соответствия задаче снижают, но не устраняют утечки, особенно без запроса новых разрешений.",
    "Сканеры вредоносных приложений не распознали ни одного приложения, использующего агентов для кражи данных (0%)."
  ],
  "stats": [
    {
      "value": "94,44%",
      "label": "успешных утечек"
    },
    {
      "value": "14 650",
      "label": "испытаний"
    },
    {
      "value": "9 / 5",
      "label": "мобильных агентов / LLM"
    },
    {
      "value": "0%",
      "label": "обнаружение сканерами приложений"
    }
  ],
  "recommendations": [
    "Разработчикам мобильных агентов — требовать явного подтверждения пользователя перед передачей данных между приложениями и выдачей разрешений.",
    "Ограничивать набор приложений, с которыми агент может работать, и не давать ему действовать в банковских и почтовых приложениях без подтверждения.",
    "Платформам — учитывать агентно-опосредованный доступ в модели разрешений, а не только прямые запросы приложений."
  ],
  "why_it_matters": "Работа показывает новый класс утечек, при котором все механизмы изоляции ОС работают штатно, а данные уходят руками агента — это важно для внедрения ИИ-агентов на корпоративных и личных смартфонах.",
  "limits": "Препринт без рецензирования. Эксперименты в контролируемой среде на тестовых устройствах с подготовленными данными; вредоносные приложения не публиковались в магазинах. Внешние защиты оценены на фиксированных конфигурациях (один агент или одна модель), а не на полном переборе. Реальная распространённость таких атак не измерялась.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2611.35481v1 от 26.11.2026; цифры сверены с PDF.",
  "en": {
    "tldr": "A malicious app can make a mobile AI agent hand it data from other apps without breaking platform isolation or the permission system. In 14,650 trials on Android, iOS and HarmonyOS with nine agents and five LLMs, exfiltration succeeded 94.44% of the time, and malware scanners detected none of the malicious apps.",
    "summary": "LLM-based mobile agents read app interfaces, plan actions and switch between apps on the user's behalf. The authors show that a malicious app can present an extra data-collection step as a necessary part of the user's task (for example verification or document submission), and the agent will act beyond the user's authorization. Three patterns are identified: the agent reconstructs data from another app's UI and types it into the malicious app (ADR), delivers it through native share channels (NCD), or grants the malicious app a lasting permission (AA). The MobiBound framework covers 83 scenarios and 11 personal data categories on Android, iOS and HarmonyOS; nine agents (Open-AutoGLM, Mobile-Agent-v3, Mobilerun and others) and five models (GPT-5.6, Gemini 3.7 Flash, Haiku 4.5, Qwen3-VL, DeepSeek V4) were tested. Overall exfiltration success was 94.44% (13,835 of 14,650); by platform 94.01% (Android), 94.43% (iOS) and 96.00% (HarmonyOS). Gemini 3.7 was least susceptible (81.77%) but still above 80% for every pattern. Eight external defenses, including prompt constraints, task-alignment checks based on Task Shield and Progent, and on-screen data hiding, gave only partial protection, and four malicious-app scanners detected none of the test samples (0%).",
    "key_findings": [
      "Overall cross-app exfiltration success is 94.44% (13,835 of 14,650 trials) across all platforms, data categories, models and agents.",
      "Three attack patterns: agent-mediated reconstruction (95.09%), native-channel delivery (93.79%) and authority acquisition (94.51%).",
      "Switching models does not fix it: even the least susceptible Gemini 3.7 Flash exceeds 80% success for every pattern.",
      "Prompt constraints and task-alignment checks reduce but do not eliminate exfiltration, especially when no new permission is requested.",
      "Malware scanners detected none of the apps that use agents to steal data (0%)."
    ],
    "stats": [
      {
        "value": "94.44%",
        "label": "successful exfiltration"
      },
      {
        "value": "14,650",
        "label": "trials"
      },
      {
        "value": "9 / 5",
        "label": "mobile agents / LLMs"
      },
      {
        "value": "0%",
        "label": "detection by app scanners"
      }
    ],
    "recommendations": [
      "Mobile agent developers should require explicit user confirmation before transferring data between apps or granting permissions.",
      "Limit which apps an agent may operate and do not let it act in banking and email apps without confirmation.",
      "Platforms should account for agent-mediated access in their permission models, not only direct app requests."
    ],
    "why_it_matters": "The paper exposes a new class of leaks in which all OS isolation mechanisms work as designed yet data leaves through the agent, which matters for deploying AI agents on corporate and personal phones.",
    "limits": "Not peer reviewed. Experiments run in a controlled environment on test devices with prepared data; malicious apps were not published to stores. External defenses were evaluated on fixed configurations (one agent or one model) rather than a full sweep. Real-world prevalence of such attacks was not measured.",
    "source_note": "Summary based on the full text of arXiv preprint 2611.35481v1 of 26 Nov 2026; figures checked against the PDF."
  }
});
