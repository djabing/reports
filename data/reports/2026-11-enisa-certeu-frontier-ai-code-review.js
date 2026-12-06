RDB.add({
  "id": "2026-11-enisa-certeu-frontier-ai-code-review",
  "vendor": "enisa",
  "title": "Joint Advisory on the Use of Frontier AI Models for Code Review",
  "title_ru": "ENISA и CERT-EU проверили 27 кодовых баз институтов ЕС передовыми ИИ-моделями: 95% подтверждённых находок — реальные уязвимости",
  "url": "https://www.enisa.europa.eu/publications/joint-advisory-on-the-use-of-frontier-ai-models-for-code-review",
  "pdf_url": "https://www.enisa.europa.eu/sites/default/files/2026-11/ENISA_CERTEU_JOINTREPORT_Final.pdf",
  "published": "2026-11-12",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "передовые модели ИИ",
    "ИИ в защите",
    "анализ кода",
    "открытый код",
    "раскрытие уязвимостей",
    "ЕС"
  ],
  "sectors": [
    "Госсектор"
  ],
  "regions": [
    "Европа"
  ],
  "tldr": "ENISA вместе с CERT-EU прогнала 27 открытых кодовых баз институтов ЕС через передовые ИИ-модели с киберспособностями (GPT-5.5/5.6 Cyber, GPT-6 Astra, Mythos 5). Модели нашли 220 потенциальных проблем; из 88 уже проверенных владельцами кода 95% оказались реальными, присвоено четыре новых CVE. Вывод: ИИ резко ускоряет поиск уязвимостей, но завышает их критичность, а проверка находок упирается в нехватку экспертов.",
  "summary": "Эксперимент проведён в рамках ключевого действия 4 плана ЕС по кибербезопасности и ИИ. С июня 2026 года ENISA анализировала исходный код приложений, которые развёрнуты в инфраструктуре институтов ЕС или поддерживают сервисы для граждан; живые системы не тестировались, модели не получали сведений о боевом окружении. Использовались универсальные кодовые агенты (Codex с плагином Codex Security, OpenCode) с навыками ENISA Code Auditor и Findings Browser Report, а также специализированная связка Vigilo от CERT-EU: несколько агентов по классам уязвимостей и состязательная проверка каждой находки. Сканирование в августе 2026 года израсходовало около 611,5 млн токенов и обошлось примерно в 6649 евро, или около 132 евро на 10 000 строк кода (доступ к моделям ENISA получила бесплатно). К моменту публикации владельцы кода оценили 40% находок; после их проверки 26% отнесены к высокой критичности, 34% к средней, 29% к низкой и 11% к информационным. Модели систематически завышали критичность: оценку Vigilo владельцы сохранили в 74% случаев, оценку универсальных агентов — в 60%, а изменения в основном были понижениями. Универсальные агенты работали быстрее и дешевле, специализированная связка — дольше, но точнее по критичности. В приложении предложен семишаговый цикл управления уязвимостями с участием ИИ.",
  "key_findings": [
    "На 27 кодовых базах ИИ-модели нашли 220 потенциальных проблем; из 88 находок, проверенных владельцами кода, 95% подтверждены как реальные, присвоено 4 новых CVE.",
    "Без контекста эксплуатации модели склонны завышать критичность: после проверки людьми большинство изменений оценок — понижения.",
    "Специализированная связка CERT-EU Vigilo с состязательной проверкой дала оценки ближе к оценкам владельцев (74% сохранено против 60% у универсальных агентов), но работала дольше и стоила дороже.",
    "Полное сканирование обошлось примерно в 6649 евро и 611,5 млн токенов — около 132 евро на 10 000 строк кода.",
    "Узкое место — проверка: за время эксперимента владельцы успели оценить лишь 40% находок, и нехватка экспертов будет только усиливаться."
  ],
  "stats": [
    {
      "value": "220",
      "label": "потенциальных проблем в 27 кодовых базах"
    },
    {
      "value": "95%",
      "label": "проверенных находок подтверждены как реальные"
    },
    {
      "value": "~132 €",
      "label": "стоимость аудита на 10 000 строк кода"
    },
    {
      "value": "40%",
      "label": "находок успели проверить владельцы кода"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1190"
  ],
  "recommendations": [
    "Запускать ИИ-аудит кода только в изолированной среде с сегментацией сети, контролем доступа и мониторингом: агенты умеют выполнять команды, ставить зависимости и обращаться к внешним сервисам.",
    "Перед отправкой находок владельцам дедуплицировать и по возможности проверять их, явно помечая то, что требует знания боевого окружения; критичность должен подтверждать эксперт.",
    "Сочетать подходы: универсальный кодовый агент с навыком безопасности — для рутинной проверки изменений (pull request), специализированную связку — для глубокого аудита репозитория.",
    "Сообщать о найденном только через каналы скоординированного раскрытия уязвимостей и закладывать время и ресурсы владельцев кода на разбор потока ИИ-находок."
  ],
  "why_it_matters": "Это один из первых публичных отчётов госрегулятора о применении передовых ИИ-моделей к реальному коду с измеренной точностью и стоимостью. Он показывает, что поиск уязвимостей с помощью ИИ уже дёшев и точен, а значит, им пользуются и атакующие, тогда как проверка и исправление остаются ручными и становятся главным ограничением защиты.",
  "source_note": "Выжимка по полному тексту совместного отчёта ENISA и CERT-EU (PDF, 15 страниц, ноябрь 2026); дата публикации — по странице ENISA. Оценки опираются только на 40% находок, которые владельцы кода успели проверить; стоимость ориентировочная, так как доступ к моделям был бесплатным.",
  "en": {
    "tldr": "ENISA, with CERT-EU, ran 27 open-source codebases of EU institutions through frontier AI models with cyber capabilities (GPT-5.5/5.6 Cyber, GPT-6 Astra, Mythos 5). The models flagged 220 potential issues; of the 88 already reviewed by code owners, 95% were real, and four new CVEs were assigned. Conclusion: AI sharply speeds up vulnerability discovery but overrates severity, and validation is bottlenecked by scarce experts.",
    "summary": "The experiment was run under key action 4 of the EU action plan on cybersecurity and AI. Since June 2026 ENISA has reviewed source code of applications deployed in EU institutions' infrastructure or supporting services for citizens; no live systems were tested and the models received no information about production deployments. It used general-purpose coding agents (Codex with the Codex Security plug-in, OpenCode) with ENISA's Code Auditor and Findings Browser Report skills, plus CERT-EU's specialised Vigilo harness, which runs several agents per vulnerability class and an adversarial critique of every finding. The scans in August 2026 consumed about 611.5 million tokens and cost roughly EUR 6,649, or about EUR 132 per 10,000 lines of code (ENISA had free model access). By publication, code owners had assessed 40% of findings; after their review, 26% were rated high, 34% medium, 29% low and 11% informational. The models systematically overrated severity: owners kept Vigilo's rating in 74% of cases and the general-purpose agents' rating in 60%, with most changes being downgrades. General-purpose agents were faster and cheaper; the specialised harness was slower but closer on severity. An annex proposes a seven-step AI-assisted vulnerability management cycle.",
    "key_findings": [
      "Across 27 codebases AI models flagged 220 potential issues; of 88 findings reviewed by code owners, 95% were confirmed as true positives and 4 new CVEs were assigned.",
      "Without deployment context, models tend to overrate severity: after human review most rating changes were downgrades.",
      "CERT-EU's Vigilo harness with adversarial validation produced ratings closer to code owners' (74% kept versus 60% for general-purpose agents), but took longer and cost more.",
      "The full set of scans cost about EUR 6,649 and 611.5 million tokens, roughly EUR 132 per 10,000 lines of code.",
      "Validation is the bottleneck: code owners had assessed only 40% of findings by publication, and the expert shortage will grow."
    ],
    "stats": [
      {
        "value": "220",
        "label": "potential issues in 27 codebases"
      },
      {
        "value": "95%",
        "label": "of reviewed findings confirmed as real"
      },
      {
        "value": "~EUR 132",
        "label": "audit cost per 10,000 lines of code"
      },
      {
        "value": "40%",
        "label": "of findings reviewed by code owners so far"
      }
    ],
    "recommendations": [
      "Run AI code audits only in an isolated environment with network segmentation, access control and monitoring, since agents can execute commands, install dependencies and call remote services.",
      "Deduplicate and, where possible, verify findings before sending them to owners, flag what needs deployment context, and have an expert confirm severity.",
      "Combine approaches: a general-purpose coding agent with a security skill for routine change review (pull requests), and a specialised harness for in-depth repository audits.",
      "Report findings only through coordinated vulnerability disclosure channels, and budget code owners' time and resources to handle the flow of AI findings."
    ],
    "why_it_matters": "This is one of the first public reports by a government agency applying frontier AI models to real code with measured accuracy and cost. It shows AI-driven vulnerability discovery is already cheap and accurate, and therefore available to attackers too, while validation and fixing remain manual and are becoming the main constraint on defence.",
    "source_note": "Summary based on the full text of the joint ENISA and CERT-EU report (PDF, 15 pages, November 2026); publication date from the ENISA page. Assessments rely on only the 40% of findings code owners had reviewed; costs are indicative because model access was free."
  }
});
