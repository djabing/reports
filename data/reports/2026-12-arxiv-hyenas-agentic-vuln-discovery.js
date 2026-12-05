RDB.add({
  "id": "2026-12-arxiv-hyenas-agentic-vuln-discovery",
  "vendor": "arxiv",
  "title": "Hyenas: Scalable Repository-Wide Vulnerability Discovery with Coordinated Agents",
  "title_ru": "Hyenas: агентная система Microsoft нашла уязвимости, получившие 266 CVE в Windows и ядре Linux, 73,7% — критические и высокие",
  "url": "https://arxiv.org/abs/2612.04546",
  "pdf_url": "https://arxiv.org/pdf/2612.04546",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "HyungSeok Han, Dongkwan Kim, Eunsoo Kim, Yechan Bae, Cen Zhang, Taesoo Kim (Microsoft), Sarah Fakhoury, Saikat Chakraborty, Nikhil Swamy (Microsoft Research), Xiang Mei (Arizona State University), Kyle Thompson (University of California San Diego)",
  "confidence": "medium-high",
  "tags": [
    "поиск уязвимостей",
    "ИИ-агенты",
    "наступательный ИИ",
    "PoC-эксплойты",
    "Windows",
    "ядро Linux",
    "безопасная разработка"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2026-33827",
    "CVE-2026-33824",
    "CVE-2026-64563"
  ],
  "ttps": [
    "T1190",
    "T1068"
  ],
  "tldr": "Исследователи Microsoft описали агентную систему поиска уязвимостей во всём репозитории, встроенную в CI/CD Windows. Найденные ею ранее неизвестные уязвимости получили 266 CVE (225 в Windows, 33 в ядре Linux, 8 в других проектах), 73,7% из них — критические или высокие; все исправлены. На бенчмарке CyberGym система воспроизвела 91% уязвимостей.",
  "summary": "Hyenas работает в четыре этапа: Prepare собирает границы аудита, модель угроз и историю уязвимостей; Scan ищет кандидатов с помощью общего, «вариантного» (по прошлым уязвимостям) и специализированных аудиторов, которых диспетчер выбирает для каждой функции; Validate статически отсеивает невыполнимых кандидатов; Prove генерирует PoC и воспроизводит его в чистом окружении (Docker, Windows, ядро Linux). Межфункциональный контекст (какие проверки безопасности функция выполняет, делегирует или нарушает) строится один раз и используется всеми агентами, а задачи всех этапов идут через общую очередь приоритетов. В CI/CD Windows система дала 225 CVE (13 критических, 154 высоких), включая use-after-free в обработке маршрутизации от источника IPv4 в tcpip.sys (CVE-2026-33827) и double-free в сборке фрагментов IKEv2 в ikeext.dll (CVE-2026-33824) с возможностью удалённого выполнения кода без аутентификации. В ядре Linux при охвате около 5% кода получено 621 воспроизведённый случай, 355 уникальных по первопричине, 59 отправлено мейнтейнерам с патчами, 33 CVE; для восьми подтверждены рабочие эксплойты повышения привилегий (не опубликованы). Ещё более 70 уязвимостей найдено в Redis, Escargot, OpenAPV и других проектах и 8 CVE в curl, Node.js, Apple container и vLLM. На шести проектах с эталоном (curl, Gitea, Jenkins, MLflow, Next.js, OpenSSL) полнота составила 60,7% при точности 22,9% и стоимости около 4,7 тыс. долларов; без построения общего контекста полнота падает до 49,7%. На 1507 задачах CyberGym Level 1 успех — 91% (первое место на август 2026 года).",
  "key_findings": [
    "Найденные системой уязвимости получили 266 CVE: 225 в Windows, 33 в ядре Linux, 8 в curl, Node.js, Apple container и vLLM; 73,7% оценены как критические или высокие, все исправлены.",
    "В Windows найдены уязвимости удалённого выполнения кода без аутентификации в сетевом стеке tcpip.sys и службе IKEv2 (ikeext.dll).",
    "В ядре Linux при охвате лишь ~5% кода: 621 случай с PoC, 355 уникальных, 33 CVE; для 8 подтверждены эксплойты повышения привилегий, один затрагивает и Android.",
    "Общий межфункциональный контекст повышает полноту с 49,7% до 60,7% на шести проектах, но точность остаётся около 23%, а стоимость выше в 2,4 раза.",
    "На CyberGym система воспроизвела 91% из 1507 уязвимостей; 2,26% неудач приходится на генерацию PoC, 0,66% — на ошибочное отсеивание валидатором."
  ],
  "stats": [
    {
      "value": "266",
      "label": "новых CVE по находкам системы"
    },
    {
      "value": "73,7%",
      "label": "из них — критические или высокие по CVSS"
    },
    {
      "value": "91%",
      "label": "успех на 1507 задачах CyberGym"
    },
    {
      "value": "60,7% / 22,9%",
      "label": "полнота и точность на шести проектах с эталоном"
    }
  ],
  "recommendations": [
    "Закладывать в процессы управления уязвимостями рост числа находок и CVE от ИИ-систем аудита — как у собственных команд, так и у атакующих; ускорить цикл установки исправлений для сетевых служб и ядра.",
    "При внедрении ИИ-аудита кода требовать подтверждения находок воспроизводимым PoC и учитывать, что без него точность остаётся низкой (около 23%), а значит нужна сортировка людьми.",
    "Встраивать агентный аудит в CI/CD с учётом модели угроз и истории уязвимостей проекта: именно эти входные данные и общий контекст функций дают основной прирост полноты."
  ],
  "why_it_matters": "Это один из первых публичных отчётов о промышленном применении агентного поиска уязвимостей в масштабе крупной ОС: сотни реальных CVE, включая удалённое выполнение кода в Windows, показывают, что ИИ уже резко ускоряет обнаружение уязвимостей и для защитников, и потенциально для атакующих.",
  "source_note": "Препринт arXiv:2612.04546 (v1 от 02.12.2026); выжимка по полному тексту. Использованы модели GPT-5.4, Claude Sonnet 4.6 и Claude Opus 4.6. Подробности эксплойтов авторы не публикуют.",
  "limits": "Авторы — в основном сотрудники Microsoft, оценивающие систему на собственных продуктах (конфликт интересов); код системы не опубликован, поэтому результаты на Windows независимо не воспроизводимы. Компонентные оценки — по три прогона; сопоставление с эталоном выполнялось большинством из трёх LLM-судей. Модели могли видеть ранние версии проектов при обучении. Сравнение на лидерборде CyberGym затруднено различием моделей. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "Microsoft researchers describe an agentic system for repository-wide vulnerability discovery integrated into the Windows CI/CD pipeline. Previously unknown vulnerabilities it found have been assigned 266 CVEs (225 in Windows, 33 in the Linux kernel, 8 in other projects), 73.7% rated critical or high, all patched. On the CyberGym benchmark it reproduced 91% of vulnerabilities.",
    "summary": "Hyenas works in four stages: Prepare collects the audit scope, threat model and historical vulnerabilities; Scan finds candidates with a general auditor, a variant auditor (based on past vulnerabilities) and specialised auditors selected per function by a dispatcher; Validate statically filters infeasible candidates; Prove generates a PoC and replays it in a clean environment (Docker, Windows, Linux kernel). Cross-function context (which security checks a function enforces, delegates or violates) is built once and shared by all agents, and tasks from all stages share one priority queue. In the Windows CI/CD pipeline it produced 225 CVEs (13 critical, 154 high), including a use-after-free in IPv4 source-route processing in tcpip.sys (CVE-2026-33827) and a double-free in IKEv2 fragment reassembly in ikeext.dll (CVE-2026-33824), both allowing unauthenticated remote code execution. In the Linux kernel, covering about 5% of the code, it reproduced 621 cases, 355 distinct by root cause; 59 were reported with patches, leading to 33 CVEs, and working local privilege-escalation exploits were confirmed for eight (not released). More than 70 further vulnerabilities were found in Redis, Escargot, OpenAPV and other projects, plus 8 CVEs in curl, Node.js, Apple container and vLLM. On six projects with ground truth (curl, Gitea, Jenkins, MLflow, Next.js, OpenSSL), recall was 60.7% at 22.9% precision and a cost of about USD 4.7k; without shared code enrichment recall falls to 49.7%. On 1,507 CyberGym Level 1 tasks it succeeded in 91% (first on the leaderboard as of August 2026).",
    "key_findings": [
      "Vulnerabilities found by the system have been assigned 266 CVEs: 225 in Windows, 33 in the Linux kernel, 8 in curl, Node.js, Apple container and vLLM; 73.7% are rated critical or high, and all are patched.",
      "In Windows it found unauthenticated remote code execution flaws in the tcpip.sys network stack and the IKEv2 service (ikeext.dll).",
      "In the Linux kernel, covering only ~5% of the code: 621 cases with PoCs, 355 distinct, 33 CVEs; privilege-escalation exploits were confirmed for 8, one of which also affects Android.",
      "Shared cross-function context raises recall from 49.7% to 60.7% on six projects, but precision stays around 23% and cost is 2.4 times higher.",
      "On CyberGym it reproduced 91% of 1,507 vulnerabilities; 2.26% of failures are due to PoC generation and 0.66% to valid findings wrongly rejected by the validator."
    ],
    "stats": [
      {
        "value": "266",
        "label": "new CVEs from the system's findings"
      },
      {
        "value": "73.7%",
        "label": "of them rated critical or high (CVSS)"
      },
      {
        "value": "91%",
        "label": "success on 1,507 CyberGym tasks"
      },
      {
        "value": "60.7% / 22.9%",
        "label": "recall and precision on six ground-truth projects"
      }
    ],
    "recommendations": [
      "Plan vulnerability management for a rising volume of findings and CVEs from AI auditing systems, used by your own teams and by attackers; shorten patch cycles for network services and the kernel.",
      "When adopting AI code auditing, require findings to be confirmed with a reproducible PoC, since without one precision stays low (around 23%) and human triage is needed.",
      "Embed agentic auditing in CI/CD together with the project's threat model and vulnerability history: these inputs and shared function context drive most of the recall gain."
    ],
    "why_it_matters": "This is one of the first public accounts of industrial-scale agentic vulnerability discovery on a major operating system: hundreds of real CVEs, including remote code execution in Windows, show that AI is already sharply accelerating vulnerability discovery for defenders and potentially for attackers.",
    "source_note": "arXiv preprint 2612.04546 (v1 of 2 December 2026); summarised from the full text. Models used: GPT-5.4, Claude Sonnet 4.6 and Claude Opus 4.6. The authors do not publish exploit details.",
    "limits": "Most authors are Microsoft employees evaluating the system on Microsoft's own products (conflict of interest); the system's code is not released, so the Windows results cannot be independently reproduced. Component evaluations use three runs; ground-truth matching used a majority of three LLM judges. Models may have seen earlier versions of the projects in training. Leaderboard comparisons on CyberGym are complicated by different underlying models. The preprint has not been peer reviewed."
  }
});
