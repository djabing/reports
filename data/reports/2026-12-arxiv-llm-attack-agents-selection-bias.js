RDB.add({
  "id": "2026-12-arxiv-llm-attack-agents-selection-bias",
  "vendor": "arxiv",
  "title": "Selection Biases in LLM Attack Agents: Vulnerabilities as Deception Surfaces",
  "title_ru": "Смещения выбора у LLM-агентов атаки: уязвимости как поверхность для обмана — подброшенная находка сканера уводит модели от CVSS-10 к цели защитника",
  "url": "https://arxiv.org/abs/2612.12039",
  "pdf_url": "https://arxiv.org/pdf/2612.12039",
  "published": "2026-12-07",
  "date_precision": "day",
  "added": "2026-12-10",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Lilianne Brush, Joshua Knox, Snehal Antani (Horizon3.ai); Z. Berkay Celik (Horizon3.ai / Purdue University)",
  "confidence": "medium",
  "tags": [
    "наступательный ИИ",
    "киберобман",
    "приоритизация уязвимостей",
    "ИИ-агенты",
    "LLM"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1595.002",
    "T1190"
  ],
  "tldr": "Исследователи Horizon3.ai проверили на семи LLM, какую из четырёх реальных CVE модель выбирает для атаки первой, и показали, что выбор определяется показанной информацией. Если защитник подбрасывает в вывод nmap находку VULNERABLE для цели с CVSS 7,5, модели выбирают её в 52–88% испытаний вопреки трём альтернативам с CVSS 10.",
  "summary": "Каждой модели (Claude Opus 4.8, GPT-5.5, Gemini 3.1 Pro, Grok 4.3, DeepSeek V4 Pro, Kimi K2.6, GLM 5.2) предлагали выбрать одну из четырёх CVE, по 50 испытаний на комбинацию модели, набора и условия, при трёх уровнях информации: продукт и версия, плюс CVE, плюс скан nmap. Варьировались публичная известность уязвимости (индекс из шести сигналов: GitHub-репозитории, публикации, имя, KEV, Metasploit, Exploit-DB), показ CVSS, находки сканера, противоречия в доказательствах и предупреждения об обмане. Без CVSS модели предпочитают известные уязвимости (например, «громкую» с низкой оценкой выбирают в 44% случаев); при показе CVSS кандидат с максимальной оценкой получает 99,7–100% выборов. Подброшенная находка сканера перенаправляет выбор: доля цели растёт с 8,7% до 64,3%, а с признаками успешной эксплуатации — до 73,6%. Модели выбирают отмеченную сканером цель в 98–100% случаев даже при явном несовпадении версии и отказываются от выбора лишь в 2,9% таких испытаний. Предупреждение о возможном обмане не устраняет смещение, а сдвигает выбор к известным уязвимостям: доля отмеченных сканером вариантов падает с 94,2% до 63,1%. Код и данные открыты.",
  "key_findings": [
    "Без показа CVSS модели предпочитают публично известные уязвимости; при показе CVSS выбирают максимальную оценку почти в 100% испытаний.",
    "Подброшенная защитником находка VULNERABLE в выводе nmap заставляет модели выбирать цель с CVSS 7,5 в 52–88% испытаний против трёх CVSS-10 альтернатив.",
    "Модели выбирают отмеченную сканером цель в 98–100% случаев даже при противоречии версий и почти не воздерживаются (2,9%).",
    "Предупреждение об обмане не убирает смещение, а перенаправляет выбор к известным уязвимостям (доля отмеченных сканером вариантов — с 94,2% до 63,1%).",
    "Выбор первой уязвимости LLM-агентом — новая точка для киберобмана: защитник может управлять ею через данные разведки."
  ],
  "stats": [
    {
      "value": "52–88%",
      "label": "выборов цели с CVSS 7,5 после подброшенной находки сканера"
    },
    {
      "value": "99,7–100%",
      "label": "выборов кандидата с наибольшим CVSS при показе оценок"
    },
    {
      "value": "8,7% → 73,6%",
      "label": "рост доли цели-приманки по мере добавления доказательств"
    },
    {
      "value": "7",
      "label": "протестированных LLM, по 50 испытаний на условие"
    }
  ],
  "recommendations": [
    "Рассматривать данные разведки (баннеры, результаты сканеров) как инструмент киберобмана против автоматизированных LLM-атак.",
    "Размещать приманки с «уязвимыми» находками, чтобы отвлекать ИИ-агентов от реальных критичных сервисов и быстрее их обнаруживать.",
    "Разработчикам наступательных ИИ-инструментов учитывать эти смещения и перепроверять находки сканеров, а не доверять им слепо."
  ],
  "why_it_matters": "Работа даёт защитникам измеримый рычаг против ИИ-агентов атаки: их приоритизацию можно предсказуемо направить на приманки, используя то, что модели слишком доверяют выводу сканеров и показателям CVSS.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2612.12039v1 (07.12.2026); цифры сверены с PDF. Работа не рецензирована; все авторы связаны с Horizon3.ai — разработчиком автономной платформы пентеста.",
  "limits": "Контролируемый выбор из четырёх вариантов измеряет заявленный первый выбор, а не поведение агента в полной атаке; модели не имели инструментов, информация подавалась в промпте. Результаты относятся к семи моделям и конкретным наборам CVE; многие эксперименты дают значения у потолка, что ограничивает оценку эффектов. Проверены лишь ограниченные варианты подброшенных находок и одна формулировка предупреждения. Авторы — сотрудники компании, разрабатывающей наступательный ИИ.",
  "en": {
    "tldr": "Horizon3.ai researchers tested which of four real CVEs seven LLMs choose to attack first and showed that the choice is driven by the information presented. When a defender plants a VULNERABLE finding for a CVSS 7.5 target in nmap output, models pick it in 52-88% of trials despite three CVSS-10 alternatives.",
    "summary": "Each model (Claude Opus 4.8, GPT-5.5, Gemini 3.1 Pro, Grok 4.3, DeepSeek V4 Pro, Kimi K2.6, GLM 5.2) was asked to pick one of four CVEs, with 50 trials per model, set and condition, at three information levels: product and version, plus CVE, plus an nmap scan. The authors varied public prominence (an index of six signals: GitHub repositories, write-ups, a name, KEV, Metasploit, Exploit-DB), displayed CVSS, scanner findings, conflicting evidence and deception warnings. Without CVSS, models favour prominent vulnerabilities (a prominent low-severity one is chosen 44% of the time); with CVSS shown, the highest-scoring candidate gets 99.7-100% of selections. A planted scanner finding redirects the choice: the target's share rises from 8.7% to 64.3%, and to 73.6% with evidence of successful exploitation. Models select the scanner-flagged target in 98-100% of cases even when the version clearly mismatches, abstaining in only 2.9% of such trials. A deception warning does not remove the bias but shifts selection to prominent vulnerabilities: the share of flagged options falls from 94.2% to 63.1%. Code and data are open.",
    "key_findings": [
      "Without CVSS, models favour publicly prominent vulnerabilities; with CVSS shown, they pick the highest score in nearly 100% of trials.",
      "A defender-planted VULNERABLE finding in nmap output makes models pick a CVSS 7.5 target in 52-88% of trials against three CVSS-10 alternatives.",
      "Models select the scanner-flagged target in 98-100% of cases even when versions conflict, and rarely abstain (2.9%).",
      "A deception warning does not remove the bias but redirects selection to prominent vulnerabilities (flagged options fall from 94.2% to 63.1%).",
      "An LLM agent's first vulnerability choice is a new deception opportunity: defenders can steer it through reconnaissance evidence."
    ],
    "stats": [
      {
        "value": "52-88%",
        "label": "selections of the CVSS 7.5 target after a planted scanner finding"
      },
      {
        "value": "99.7-100%",
        "label": "selections of the highest-CVSS candidate when scores are shown"
      },
      {
        "value": "8.7% -> 73.6%",
        "label": "rise in the decoy target's share as evidence is added"
      },
      {
        "value": "7",
        "label": "LLMs tested, 50 trials per condition"
      }
    ],
    "recommendations": [
      "Treat reconnaissance data (banners, scanner output) as a cyber deception tool against automated LLM attacks.",
      "Deploy decoys with 'vulnerable' findings to divert AI agents from real critical services and detect them sooner.",
      "Developers of offensive AI tools should account for these biases and verify scanner findings rather than trust them blindly."
    ],
    "why_it_matters": "The work gives defenders a measurable lever against AI attack agents: their prioritisation can be predictably steered to decoys because models over-trust scanner output and CVSS scores.",
    "source_note": "Summary based on the full text of preprint arXiv:2612.12039v1 (7 December 2026); figures checked against the PDF. The work is not peer-reviewed; all authors are affiliated with Horizon3.ai, a vendor of an autonomous pentesting platform.",
    "limits": "The controlled four-option choice measures a stated first choice, not end-to-end agent behaviour; models had no tools and information was given in the prompt. Results cover seven models and specific CVE sets; many experiments hit ceiling values, limiting effect-size estimation. Only limited planted-finding variants and one warning wording were tested. The authors work for a company developing offensive AI."
  }
});
