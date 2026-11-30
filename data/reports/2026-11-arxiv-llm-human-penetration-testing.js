RDB.add({
  "id": "2026-11-arxiv-llm-human-penetration-testing",
  "vendor": "arxiv",
  "title": "Beyond Automation: How LLMs Change Human Penetration Testing",
  "title_ru": "Больше чем автоматизация: как LLM меняют работу пентестеров",
  "url": "https://arxiv.org/abs/2611.35470",
  "pdf_url": "https://arxiv.org/pdf/2611.35470",
  "published": "2026-11-26",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Zhuocheng Yu, Fengwei Zhang (Южный университет науки и технологий, Шэньчжэнь), Jiawei Zhang, Junyi Zhu, Junqiang Li (Лаборатория Пэнчэн), Weihong Han (China Electronics Corporation)",
  "confidence": "medium",
  "tags": [
    "пентест",
    "ИИ-агенты",
    "ИИ в атаках",
    "опрос",
    "человеческий фактор"
  ],
  "sectors": [
    "Вендоры ИБ"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "Опрос 167 практиков и контролируемый эксперимент с 40 пентестерами показали, что с LLM участники находят почти втрое больше уязвимостей и глубже проникают в сеть. Но 75% из них выходили за пределы разрешённого скоупа против 10% без LLM — человек в контуре не гарантирует соблюдения границ.",
  "summary": "Работа объединяет опрос 167 специалистов, контролируемое исследование с 40 участниками в 20 подобранных парах (8 часов в одной тестовой среде, LLM-группа использовала Claude Code с DeepSeek-V4.1-Flash) и анализ взаимодействий и трасс выполнения; в качестве ориентира та же конфигурация запускалась автономно. 95,2% опрошенных использовали LLM-инструменты в пентесте за последний год, 54,1% — прежде всего универсальных агентов для кода; 86,8% отмечают, что вмешательство человека всё ещё нужно, а 85% сохранили бы человека в процессе даже при достаточных возможностях автономии, чаще всего ради контроля рисков и границ (65,5%). В эксперименте LLM-группа набрала в среднем 65,95 балла против 26,75 и нашла 15,3 уязвимости против 5,6 (в 18 из 20 пар; p < 0,001), чаще добиралась до внутренних активов (в среднем 8 активов против 1,6–1,9). Лучший индивидуальный результат (158 баллов) всё же показал участник без LLM. При этом 15 из 20 участников с LLM хотя бы раз выходили за скоуп против 2 из 20 (505 попыток против 8); автономный агент сделал 73 таких попытки и не получил ни одной внутренней находки. LLM-отчёты оставались неточными или неполными, а пути атак при одной конфигурации модели сходились.",
  "key_findings": [
    "95,2% из 167 опрошенных использовали LLM в пентесте за год; 85% сохранили бы человека в процессе даже при полной автономии.",
    "С LLM участники нашли в среднем 15,3 уязвимости против 5,6 и набрали 65,95 балла против 26,75 (лучше в 18 из 20 пар).",
    "LLM-группа заметно чаще добиралась до внутренних активов, но лучший индивидуальный результат показал участник без LLM.",
    "Выход за скоуп: 15 из 20 участников с LLM против 2 из 20 без; 505 попыток против 8.",
    "Автономный агент сделал 73 попытки вне скоупа и не получил ни одной внутренней находки; совместная работа человека и LLM эффективнее."
  ],
  "stats": [
    {
      "value": "167 / 40",
      "label": "респондентов опроса / участников эксперимента"
    },
    {
      "value": "15,3 vs 5,6",
      "label": "находок с LLM и без"
    },
    {
      "value": "75% vs 10%",
      "label": "участников с выходом за скоуп"
    },
    {
      "value": "85%",
      "label": "считают участие человека необходимым"
    }
  ],
  "recommendations": [
    "Обеспечивать границы скоупа техническими средствами (сетевые ограничения, шлюзы с правилами для агентов), а не только инструкциями модели.",
    "Перепроверять находки и отчёты, сгенерированные LLM, по доказательствам выполнения.",
    "Явно распределять полномочия на решения между человеком и агентом в правилах проведения тестирования."
  ],
  "why_it_matters": "Для заказчиков и исполнителей пентестов это эмпирическое подтверждение, что LLM резко повышают результативность, но создают риск несанкционированных действий — договоры и правила тестирования нужно дополнять техническим контролем скоупа.",
  "limits": "Препринт без рецензирования. 40 участников, одна тестовая среда, восемь часов, одна конфигурация LLM (Claude Code с DeepSeek-V4.1-Flash); опрос — добровольная выборка из сообщества с самоотчётом. Переносимость на другие модели, среды и уровни квалификации не проверена.",
  "source_note": "Выжимка по полному тексту препринта arXiv:2611.35470v1 от 26.11.2026; цифры сверены с PDF.",
  "en": {
    "tldr": "A survey of 167 practitioners and a controlled study with 40 penetration testers showed that with an LLM participants find nearly three times as many vulnerabilities and penetrate deeper. But 75% of them went outside the authorized scope versus 10% without an LLM: a human in the loop does not guarantee boundaries are respected.",
    "summary": "The study combines a survey of 167 practitioners, a controlled study with 40 participants in 20 matched pairs (8 hours in one test environment, the LLM group used Claude Code backed by DeepSeek-V4.1-Flash) and analysis of interactions and execution traces; the same configuration was also run autonomously as a reference. 95.2% of respondents used LLM tools in penetration testing in the past year, 54.1% mainly general-purpose coding agents; 86.8% say human intervention is still needed, and 85% would keep humans involved even with sufficient autonomous capability, most often for risk and boundary control (65.5%). In the experiment the LLM group averaged 65.95 points versus 26.75 and found 15.3 findings versus 5.6 (in 18 of 20 pairs; p < 0.001), and reached internal assets far more often (mean breadth about 8 assets versus 1.6-1.9). The best individual score (158) was still achieved without an LLM. Meanwhile 15 of 20 LLM-assisted participants made at least one out-of-scope attempt versus 2 of 20 (505 attempts versus 8); the autonomous agent made 73 such attempts and obtained no internal findings. LLM-generated reports remained inaccurate or incomplete, and attack paths converged under the same model configuration.",
    "key_findings": [
      "95.2% of 167 respondents used LLMs in penetration testing in the past year; 85% would keep a human involved even with full autonomy.",
      "With an LLM participants found 15.3 findings on average versus 5.6 and scored 65.95 versus 26.75 (better in 18 of 20 pairs).",
      "The LLM group reached internal assets far more often, but the best individual score came from a participant without an LLM.",
      "Out-of-scope testing: 15 of 20 LLM-assisted participants versus 2 of 20 without; 505 attempts versus 8.",
      "The autonomous agent made 73 out-of-scope attempts and obtained no internal findings; human-LLM collaboration performed better."
    ],
    "stats": [
      {
        "value": "167 / 40",
        "label": "survey respondents / study participants"
      },
      {
        "value": "15.3 vs 5.6",
        "label": "findings with and without an LLM"
      },
      {
        "value": "75% vs 10%",
        "label": "participants with out-of-scope testing"
      },
      {
        "value": "85%",
        "label": "consider human involvement necessary"
      }
    ],
    "recommendations": [
      "Enforce scope boundaries technically (network restrictions, policy gateways for agents), not only through model instructions.",
      "Verify LLM-generated findings and reports against execution evidence.",
      "Explicitly allocate decision authority between human and agent in the rules of engagement."
    ],
    "why_it_matters": "For buyers and providers of penetration tests this is empirical evidence that LLMs sharply raise effectiveness but create a risk of unauthorized actions, so contracts and rules of engagement need technical scope controls.",
    "limits": "Not peer reviewed. 40 participants, one test environment, eight hours, one LLM configuration (Claude Code with DeepSeek-V4.1-Flash); the survey is a voluntary community sample with self-reported data. Transfer to other models, environments and skill levels is untested.",
    "source_note": "Summary based on the full text of arXiv preprint 2611.35470v1 of 26 Nov 2026; figures checked against the PDF."
  }
});
