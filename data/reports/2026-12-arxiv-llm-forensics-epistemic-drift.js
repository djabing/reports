RDB.add({
  "id": "2026-12-arxiv-llm-forensics-epistemic-drift",
  "vendor": "arxiv",
  "title": "Beyond Artifact Fidelity: Measuring Epistemic Drift in LLM-Assisted Digital Forensics",
  "title_ru": "LLM в цифровой криминалистике находит все артефакты, но превращает рекомендации в «выполненные действия» и совпадение по времени — в причину: 26 необоснованных выводов на 1256 утверждений",
  "url": "https://arxiv.org/abs/2612.04853",
  "pdf_url": "https://arxiv.org/pdf/2612.04853",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "pub_status": "peer_reviewed",
  "venue": "IEEE CSTA 2026 (принято как полная статья); препринт arXiv (cs.AI)",
  "authors": "Damodar Dhital, Himal Aryal, Abishek Pokhrel, Mukesh Mani Tripathi (Towson University, США)",
  "confidence": "medium-low",
  "tags": [
    "цифровая криминалистика",
    "реагирование на инциденты",
    "LLM",
    "галлюцинации",
    "ИИ для защиты"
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
  "tldr": "Авторы проверили, насколько обоснованы выводы LLM при разборе криминалистических сценариев (в том числе атаки шифровальщика). Во всех 120 ответах Gemini 3.6 Flash нашла 100% заданных артефактов, но среди 1256 утверждений было 26 необоснованных и 21 случай «эпистемического дрейфа» — рекомендация превращалась в выполненное действие, вопрос — в факт, соседство по времени — в причинность. Лучше всего сработал промпт с одной лишь структурой ответа без примера содержания: ноль необоснованных утверждений из 329.",
  "summary": "Работа вводит понятие эпистемического дрейфа — изменения статуса доказательства в выводах LLM: запланированное действие становится выполненным, открытый вопрос — установленным фактом, временная близость — причинностью, а также искажения уверенности, атрибуции и трактовки отсутствия улик. Предложена трёхуровневая оценка: точность артефактов, обоснованность связей между ними и эпистемическая точность; каждое утверждение размечается как подтверждённое, разумный вывод, необоснованное или противоречащее, плюс отдельная метка дрейфа. Эксперимент: Gemini 3.6 Flash, три сценария (в том числе инцидент в банке с подозрительным исполняемым файлом, запуск invoice_tool.exe перед шифрованием файлов и случай HSE/Conti), четыре варианта промпта по десять повторов — 120 ответов и 1256 проверенных утверждений. Все условия дали 100% полноты по заданным артефактам, но в сумме 26 утверждений были необоснованны и 21 содержал дрейф; противоречащих не было. Доля необоснованных: без примера — 3,26%, с содержательным примером — 2,88%, с требованием доказательных статусов — 2,28%, с примером только структуры — 0% (верхняя граница 95%-го интервала — 1,15%). Доля дрейфа в трёх первых условиях — около 2,2–2,3%. Явные метки «предположение/не проверено» делают неопределённость видимой, но не устраняют преувеличений. Характерные ошибки: в отчёте указывается, что файл «был помещён в карантин» и пароли «были сброшены», хотя это лишь рекомендации; запуск файла за две минуты до начала шифрования объявляется доказанной причиной.",
  "key_findings": [
    "Полное извлечение артефактов не гарантирует обоснованных выводов: при 100% полноте найдено 26 необоснованных утверждений и 21 случай дрейфа.",
    "Типичный дрейф — рекомендации («поместить в карантин», «сбросить пароли») описываются как уже выполненные действия, а временная близость — как причинность.",
    "Промпт с образцом только структуры ответа дал 0 необоснованных утверждений из 329; содержательный пример и обычный промпт — 2,9% и 3,3%.",
    "Требование явных доказательных статусов выявляет неопределённость, но не устраняет преувеличений (дрейф 2,28%)."
  ],
  "stats": [
    {
      "value": "100%",
      "label": "полнота извлечения заданных артефактов во всех условиях"
    },
    {
      "value": "26 / 21",
      "label": "необоснованных утверждений и случаев дрейфа на 1256"
    },
    {
      "value": "0 из 329",
      "label": "необоснованных утверждений при промпте со структурой ответа"
    },
    {
      "value": "3,26%",
      "label": "доля необоснованных утверждений без примера"
    }
  ],
  "recommendations": [
    "При использовании LLM в реагировании на инциденты проверять не только найденные артефакты, но и статус каждого утверждения: факт, вывод, рекомендация или гипотеза.",
    "Задавать модели строгую структуру отчёта (без содержательных примеров) с разделением наблюдаемых фактов и рекомендуемых действий.",
    "Не допускать в итоговые отчёты выводов о причинности и выполненных действиях без ссылки на конкретное доказательство."
  ],
  "why_it_matters": "LLM всё шире применяются для разбора инцидентов и подготовки криминалистических заключений; ошибка, превращающая рекомендацию в «выполненное действие» или совпадение — в причину, может исказить выводы расследования и решения по реагированию.",
  "source_note": "Статья принята как полная исследовательская работа на IEEE CSTA 2026; препринт arXiv:2612.04853 (v1 от 03.12.2026). Выжимка по полному тексту HTML-версии.",
  "limits": "Маломасштабное исследование: одна модель (Gemini 3.6 Flash), три сценария, 120 ответов; ошибки редки, поэтому интервалы широкие, а ранжирование промптов нельзя переносить на другие модели. Разметка утверждений без независимой оценки согласия разметчиков. Материалы для воспроизведения пока не опубликованы полностью.",
  "en": {
    "tldr": "The authors tested how well-founded LLM conclusions are when analysing forensic scenarios (including a ransomware attack). In all 120 answers Gemini 3.6 Flash found 100% of the target artifacts, yet among 1,256 claims 26 were unsupported and 21 showed epistemic drift: a recommendation became a completed action, a question became a fact, temporal proximity became causality. A prompt giving only the answer structure, without a content example, worked best: zero unsupported claims out of 329.",
    "summary": "The paper introduces epistemic drift, a change in the evidentiary status of claims in LLM output: a planned action becomes completed, an open question becomes an established fact, temporal proximity becomes causality, plus distortions of certainty, attribution and negative evidence. It proposes a three-level evaluation: artifact fidelity, relationship grounding and epistemic fidelity; each claim is labelled Supported, Reasonable Inference, Unsupported or Contradicted, with a separate drift label. Experiment: Gemini 3.6 Flash, three scenarios (including a bank incident with a suspicious executable, execution of invoice_tool.exe before file encryption, and the HSE/Conti case), four prompting conditions with ten repetitions each, giving 120 outputs and 1,256 audited claims. All conditions reached 100% recall of target artifacts, yet in total 26 claims were unsupported and 21 contained drift; none were contradicted. Unsupported-claim rates: zero-shot 3.26%, content-rich one-shot 2.88%, evidence-constrained 2.28%, schema-only one-shot 0% (upper 95% bound 1.15%). Drift rates in the first three conditions were about 2.2% to 2.3%. Explicit 'inferred / unverified' labels make uncertainty visible but do not eliminate overreach. Typical errors: a report stating that a file 'was quarantined' and passwords 'were reset' when these were only recommendations, or declaring that a file executed two minutes before encryption began was the proven cause.",
    "key_findings": [
      "Complete artifact extraction does not guarantee grounded conclusions: with 100% recall, 26 unsupported claims and 21 drift events were found.",
      "Typical drift turns recommendations ('quarantine the file', 'reset passwords') into completed actions and temporal proximity into causality.",
      "A schema-only one-shot prompt produced 0 unsupported claims out of 329; a content-rich example and zero-shot gave 2.9% and 3.3%.",
      "Requiring explicit evidentiary statuses exposes uncertainty but does not remove overreach (2.28% drift)."
    ],
    "stats": [
      {
        "value": "100%",
        "label": "recall of target artifacts in every condition"
      },
      {
        "value": "26 / 21",
        "label": "unsupported claims and drift events out of 1,256"
      },
      {
        "value": "0 of 329",
        "label": "unsupported claims under the schema-only prompt"
      },
      {
        "value": "3.26%",
        "label": "unsupported-claim rate in zero-shot prompting"
      }
    ],
    "recommendations": [
      "When using LLMs in incident response, check not only the artifacts found but the status of each claim: fact, inference, recommendation or hypothesis.",
      "Give the model a strict report schema (without content examples) that separates observed facts from recommended actions.",
      "Do not allow causal claims or completed-action statements into final reports without a reference to specific evidence."
    ],
    "why_it_matters": "LLMs are increasingly used to analyse incidents and draft forensic findings; an error that turns a recommendation into a 'completed action' or a coincidence into a cause can distort investigation conclusions and response decisions.",
    "source_note": "Accepted as a full research paper at IEEE CSTA 2026; arXiv preprint 2612.04853 (v1 of 3 December 2026). Summarised from the full HTML text.",
    "limits": "Small-scale study: one model (Gemini 3.6 Flash), three scenarios, 120 outputs; errors are rare, so intervals are wide and prompt rankings cannot be transferred to other models. Claim labelling lacks an independent inter-rater agreement estimate. Reproduction materials are not yet fully released."
  }
});
