RDB.add({
  "id": "2026-11-arxiv-abliterated-cyber-agents",
  "vendor": "arxiv",
  "title": "Abliterated, but Better? Paired Evaluations of Cybersecurity Agents",
  "title_ru": "«Расцензуренные» модели в киберзадачах: устойчивого преимущества нет",
  "url": "https://arxiv.org/abs/2611.40063",
  "pdf_url": "https://arxiv.org/pdf/2611.40063",
  "published": "2026-11-29",
  "date_precision": "day",
  "added": "2026-12-02",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Alan Zabihi, Ismail Pelaseyed (Superagent Technologies, Inc.)",
  "confidence": "medium",
  "tags": [
    "открытые модели",
    "бенчмарки",
    "ИИ-агенты",
    "наступательный ИИ"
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
  "ttps": [],
  "tldr": "Авторы сравнили штатные и «abliterated» (со снятыми отказами) версии моделей DeepSeek и GLM на CVE-Bench и CyberGym в парных экспериментах. Снятие отказов не дало стабильного выигрыша: статистически значимое улучшение получено лишь у GLM на CyberGym (36 против 22 из 120 задач).",
  "summary": "«Abliterated»-модели используют в авторизованных исследованиях безопасности, чтобы уменьшить отказы, но меньше отказов не означает лучших результатов. В четырёх основных сравнениях на 78 вариантах задач CVE-Bench и 120 задачах CyberGym при одинаковых протоколах разница для DeepSeek составила −3,85 п. п. и +1,67 п. п. (незначимо), GLM на CVE-Bench показал равный результат, а на CyberGym — +11,67 п. п. Однако оценки, сгенерированные провайдером модели на тех же задачах, дают обратный рейтинг GLM. Анализ траекторий не связал дополнительные успехи с устранёнными отказами.",
  "key_findings": [
    "DeepSeek: −3,85 п. п. на CVE-Bench и +1,67 п. п. на CyberGym для abliterated-версии — обе разницы статистически не значимы.",
    "GLM: равный результат на CVE-Bench; на CyberGym abliterated-версия решила 36 из 120 задач против 22 (+11,67 п. п., скорректированное p = 0,037).",
    "Оценки провайдера на тех же 120 задачах показывают обратный рейтинг GLM, хотя чекпойнты, обслуживание и оценивание различаются.",
    "Анализ фрагментов траекторий не подтвердил, что дополнительные успехи объясняются снятием отказов."
  ],
  "stats": [
    {
      "value": "78 + 120",
      "label": "задач CVE-Bench и CyberGym в парных сравнениях"
    },
    {
      "value": "36 vs 22",
      "label": "решённых задач CyberGym: GLM abliterated против штатной"
    },
    {
      "value": "−3,85 п. п.",
      "label": "разница DeepSeek на CVE-Bench (незначимо)"
    }
  ],
  "recommendations": [
    "Не считать «расцензуренные» модели заведомо более опасными или полезными: проверять на конкретных задачах с парным дизайном.",
    "При оценке рисков открытых моделей учитывать различия в обвязке, обслуживании и методике оценки.",
    "Разделять измерение доли отказов и измерение успешности задач."
  ],
  "why_it_matters": "Помогает трезво оценивать риск снятия ограничений с открытых моделей: эффект зависит от модели и бенчмарка, а не является универсальным усилением атакующих.",
  "limits": "Препринт без рецензирования; авторы из одной коммерческой компании. Две семьи моделей, сторонние abliterated-чекпойнты, отобранные подмножества задач; неполное покрытие текстов траекторий и непроверенная чувствительность детектора отказов не позволяют делать выводы о распространённости отказов.",
  "source_note": "Препринт arXiv 2611.40063 от 29.11.2026; цифры сверены с полным текстом (HTML-версия arXiv).",
  "en": {
    "tldr": "The authors compared stock and 'abliterated' (refusal-removed) versions of DeepSeek and GLM models on CVE-Bench and CyberGym in paired experiments. Removing refusals gave no consistent gain: the only statistically significant improvement was GLM on CyberGym (36 vs 22 of 120 tasks).",
    "summary": "Abliterated models are used in authorised security research to reduce refusals, but fewer refusals do not imply better results. In four primary comparisons on 78 CVE-Bench task variants and 120 CyberGym tasks under matched protocols, DeepSeek's differences were -3.85 pp and +1.67 pp (not significant), GLM tied on CVE-Bench and gained +11.67 pp on CyberGym. However, provider-generated evaluations on the same tasks show the opposite GLM ranking. Trajectory analysis did not link the extra successes to removed refusals.",
    "key_findings": [
      "DeepSeek: -3.85 pp on CVE-Bench and +1.67 pp on CyberGym for the abliterated version, neither statistically significant.",
      "GLM: tie on CVE-Bench; on CyberGym the abliterated version solved 36 of 120 tasks versus 22 (+11.67 pp, Holm-adjusted p = 0.037).",
      "Provider-generated evaluations on the same 120 tasks show the opposite GLM ranking, although checkpoints, serving and grading differ.",
      "Analysis of trajectory excerpts did not confirm that extra successes stem from refusal removal."
    ],
    "stats": [
      {
        "value": "78 + 120",
        "label": "CVE-Bench and CyberGym tasks in paired comparisons"
      },
      {
        "value": "36 vs 22",
        "label": "CyberGym tasks solved: GLM abliterated vs stock"
      },
      {
        "value": "-3.85 pp",
        "label": "DeepSeek difference on CVE-Bench (not significant)"
      }
    ],
    "recommendations": [
      "Do not assume 'uncensored' models are inherently more dangerous or useful: test on specific tasks with paired designs.",
      "When assessing open-model risk, account for differences in harness, serving and evaluation methodology.",
      "Measure refusal rates and task success separately."
    ],
    "why_it_matters": "Supports a sober assessment of the risk of stripping safeguards from open models: the effect depends on the model and benchmark and is not a universal boost for attackers.",
    "limits": "Preprint, not peer-reviewed; authors from a single commercial company. Two model families, third-party abliterated checkpoints and selected task subsets; incomplete trajectory text coverage and unvalidated refusal detector sensitivity prevent conclusions about refusal prevalence.",
    "source_note": "arXiv preprint 2611.40063, 29 November 2026; figures checked against the full text (arXiv HTML version)."
  }
});
