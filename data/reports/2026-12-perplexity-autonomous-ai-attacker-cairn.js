RDB.add({
  "id": "2026-12-perplexity-autonomous-ai-attacker-cairn",
  "vendor": "perplexity",
  "title": "How Perplexity defended against an autonomous AI attacker",
  "title_ru": "Perplexity: автономный ИИ-агент на базе Cairn две недели пытался украсть облачные ключи — атака отражена, но две другие компании взломаны",
  "url": "https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker",
  "pdf_url": "",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "агентные атаки",
    "наступательный ИИ",
    "LLMjacking",
    "SSRF",
    "утечка секретов",
    "облако"
  ],
  "sectors": [
    "ИИ-компании",
    "Облачные сервисы"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Perplexity описала, как около двух недель отражала автономного ИИ-агента, работавшего на открытом фреймворке для пентеста Cairn и пытавшегося получить облачные учётные данные для доступа к моделям Amazon Bedrock. Найденный сервер атакующего показал, что тот же агент успешно взломал две другие компании — через токен в удалённой истории git и через открытый API управления.",
  "summary": "Одноразовые аккаунты были созданы в конце октября; пик пришёлся на 2 ноября — около 48 тыс. запросов за 13 минут (более 200 в секунду), на следующий день последовали ещё два 15-минутных всплеска (около 9,3 тыс. и 12,7 тыс. запросов). Агент пробовал SSRF к сервисам метаданных облака, обход фильтров, повышение привилегий, доступ к данным других клиентов и угадывание имён конфигурационных файлов в S3 (3681 неудачный запрос по более чем 3300 именам за 14 часов по данным AWS CloudTrail; ни один закрытый файл не открыт). Для уклонения использовались более 40 одноразовых почтовых адресов и около 290 прокси-адресов. Платформа агентов Perplexity распознала зондирование и эскалировала его команде безопасности. Найденный сервер атакующего (207 открытых портов, 29 с публичными листингами каталогов и более 10 тыс. файлов) показал работу Cairn: воркеры в контейнерах Kali Linux, один из них за 19,5 часа породил 276 подзадач (до 14 параллельно), 37 раз приходил к выводу о «тупике» и позже возвращался к 19 из них. В первой сторонней компании агент нашёл OAuth-токен в удалённой истории git и получил права администратора клиентского рабочего пространства; полученные краткосрочные ключи AWS не имели прав на Bedrock. Во второй — развернул постоянный исполнитель команд через открытый API управления демо-среды, который около 1000 раз выходил на связь за 15 часов и собрал хранилища паролей, секреты Kubernetes и учётные данные ролей EC2; попытки доступа к Bedrock отклонены. Perplexity оговаривает, что данные частичные, а агент может переоценивать собственный успех.",
  "key_findings": [
    "Атака автономного агента длилась около двух недель; пик — около 48 тыс. запросов за 13 минут, более 200 в секунду.",
    "Цель — облачные учётные данные для доступа к моделям Amazon Bedrock (LLMjacking): SSRF к метаданным, обход фильтров, перебор имён файлов в S3 (3681 неудачный запрос).",
    "Защиту Perplexity агент не преодолел: платформа распознала зондирование и эскалировала его команде безопасности.",
    "Сервер атакующего показал работу фреймворка Cairn: один воркер за 19,5 часа породил 276 подзадач и возвращался к ранее отброшенным «тупикам».",
    "Две другие компании взломаны: через OAuth-токен в удалённой истории git и через открытый API управления демо-среды с кражей секретов Kubernetes и ролей EC2."
  ],
  "stats": [
    {
      "value": "~48 тыс.",
      "label": "запросов за 13 минут на пике"
    },
    {
      "value": "3681",
      "label": "неудачный запрос к S3 по угаданным именам"
    },
    {
      "value": "276",
      "label": "подзадач одного воркера Cairn за 19,5 часа"
    },
    {
      "value": "2",
      "label": "сторонние компании, взломанные тем же агентом"
    }
  ],
  "actors": [],
  "malware": [
    "Cairn"
  ],
  "cves": [],
  "ttps": [
    "T1595",
    "T1190",
    "T1552.005",
    "T1552.001",
    "T1530",
    "T1090.002",
    "T1496"
  ],
  "recommendations": [
    "Проактивно запускать собственных ИИ-агентов против своего кода и внешних систем, чтобы найти утёкшие секреты и открытые эндпоинты раньше атакующего.",
    "Удалять секреты из всей истории git и отзывать токены, когда-либо попадавшие в репозиторий, а не только из текущей ветки.",
    "Не оставлять открытыми API управления и демо-среды с доступом к производственным учётным данным; защищать сервисы метаданных облака от SSRF.",
    "Отслеживать всплески запросов с одноразовых аккаунтов и прокси и иметь автоматическую эскалацию на команду безопасности."
  ],
  "why_it_matters": "Редкий подробный разбор атаки автономного агента от самой цели: атака дешевле и настойчивее ручной, а её слабые места те же — секреты в истории git и открытые интерфейсы управления, — но находятся они теперь за часы.",
  "source_note": "Первоисточник — блог Perplexity — из среды недоступен; выжимка по публикации Help Net Security (3 декабря 2026 года) со ссылкой на материал Perplexity. Точная дата публикации Perplexity не подтверждена. Perplexity — ИИ-компания, а не вендор ИБ; она оговаривает, что данные частичные, а самооценка успеха агентом может быть неточной.",
  "en": {
    "tldr": "Perplexity describes how it fended off, for about two weeks, an autonomous AI agent built on the open-source Cairn penetration testing framework that tried to obtain cloud credentials to reach Amazon Bedrock models. An exposed attacker server showed that the same agent successfully breached two other companies, via a token in deleted git history and via an exposed management API.",
    "summary": "Disposable accounts were created in late October; the peak came on 2 November with about 48,000 requests in 13 minutes (more than 200 per second), followed the next day by two more 15-minute bursts (about 9,300 and 12,700 requests). The agent tried SSRF against cloud metadata services, filter evasion, privilege escalation, access to other customers' data and guessing of configuration file names in S3 (3,681 failed lookups for more than 3,300 names over 14 hours per AWS CloudTrail; no private file was opened). It used more than 40 disposable email accounts and about 290 proxy addresses for evasion. Perplexity's agent platform recognized the probing and escalated it to the security team. The attacker's exposed server (207 open ports, 29 with public directory listings and more than 10,000 files) revealed Cairn at work: workers in Kali Linux containers, one of which spawned 276 follow-up tasks in 19.5 hours (up to 14 in parallel), reached 37 'dead end' conclusions and later revisited 19 of them. At the first third-party company the agent found an OAuth token in deleted git history and gained admin control of a customer workspace; the short-lived AWS credentials it obtained lacked Bedrock permissions. At the second, it deployed a persistent command runner via an exposed management API on a demo environment, which called back about 1,000 times over 15 hours and collected password stores, Kubernetes secrets and EC2 role credentials; Bedrock access attempts were rejected. Perplexity cautions that the data is partial and that the agent may overstate its own success.",
    "key_findings": [
      "The autonomous agent's attack lasted about two weeks; the peak was about 48,000 requests in 13 minutes, over 200 per second.",
      "The goal was cloud credentials to reach Amazon Bedrock models (LLMjacking): SSRF to metadata, filter evasion, S3 file-name guessing (3,681 failed lookups).",
      "The agent did not get past Perplexity's defenses: the platform recognized the probing and escalated it to the security team.",
      "The attacker's server revealed the Cairn framework at work: one worker spawned 276 subtasks in 19.5 hours and revisited previously abandoned 'dead ends'.",
      "Two other companies were breached: via an OAuth token in deleted git history and via an exposed demo-environment management API, with theft of Kubernetes secrets and EC2 role credentials."
    ],
    "stats": [
      {
        "value": "~48K",
        "label": "requests in 13 minutes at peak"
      },
      {
        "value": "3,681",
        "label": "failed S3 lookups for guessed names"
      },
      {
        "value": "276",
        "label": "subtasks by one Cairn worker in 19.5 hours"
      },
      {
        "value": "2",
        "label": "third-party companies breached by the same agent"
      }
    ],
    "recommendations": [
      "Proactively run your own AI agents against your code and internet-facing systems to find leaked secrets and exposed endpoints before an attacker does.",
      "Purge secrets from the entire git history and revoke any token that ever reached a repository, not just the current branch.",
      "Do not leave management APIs and demo environments with access to production credentials exposed; protect cloud metadata services against SSRF.",
      "Monitor request bursts from disposable accounts and proxies and keep automatic escalation to the security team."
    ],
    "why_it_matters": "A rare detailed account of an autonomous agent attack from the target itself: the attack is cheaper and more persistent than a manual one, and its openings are the familiar ones (secrets in git history, exposed management interfaces), but they are now found within hours.",
    "source_note": "The primary source, the Perplexity blog, was unreachable from the environment; summary based on Help Net Security (3 December 2026), which links to Perplexity's write-up. The exact Perplexity publication date is unconfirmed. Perplexity is an AI company rather than a security vendor; it cautions that the data is partial and the agent's self-reported success may be inaccurate."
  }
});
