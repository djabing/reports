RDB.add({
  "id": "2026-12-hackthebox-threatready-insights-2027",
  "vendor": "hackthebox",
  "title": "ThreatReady Insights Report 2027",
  "title_ru": "Hack The Box: ИИ в исследованиях и популярных новых инструментах ИБ",
  "url": "https://www.hackthebox.com/business/reports/threat-ready-2027",
  "pdf_url": "https://www.hackthebox.com/hubfs/Website%20-%20Main/Resources%20Hub/%CE%97%CE%A4%CE%92_ThreatReady%20Insights%20Report.pdf",
  "published": "2026-12-09",
  "date_precision": "day",
  "added": "2026-12-10",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "tags": [
    "безопасность ИИ",
    "исследования ИБ",
    "цепочка поставок",
    "фишинг"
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
  "tldr": "Анализ 6055 публикаций из 646 источников и отдельной выборки GitHub: доля ИИ среди популярных новых наступательных проектов выросла с 21,9% до 50,8%. Это исследовательские тенденции, а не частота реальных атак.",
  "summary": "Корпус охватывает январь–октябрь 2026 года. Среди исследований наступательных техник лидируют компрометация цепочек поставок (14,4%) и фишинг (13,1%). Доля эксплуатации публичных приложений в октябре достигла 22,8% против 8,8% в первом полугодии. В популярных новых защитных проектах GitHub доля ИИ выросла с 9,5% до 26,7%. Прогнозы на 2027 год — сценарные экстраполяции исследовательской активности, не гарантированные исходы.",
  "key_findings": [
    "ИИ фигурирует в 50,8% популярных новых наступательных проектов GitHub против 21,9% годом ранее.",
    "В защитных проектах соответствующая доля выросла с 9,5% до 26,7%.",
    "Компрометация цепочки поставок и фишинг занимают 14,4% и 13,1% исследований наступательных техник.",
    "Эксплуатация публичных приложений достигла 22,8% наступательных исследований в октябре против 8,8% в первом полугодии."
  ],
  "stats": [
    {
      "value": "6055 / 646",
      "label": "публикаций / отобранных источников"
    },
    {
      "value": "50,8%",
      "label": "популярных новых наступательных проектов GitHub связаны с ИИ"
    },
    {
      "value": "26,7%",
      "label": "популярных новых защитных проектов GitHub связаны с ИИ"
    },
    {
      "value": "22,8%",
      "label": "наступательных исследований октября о публичных приложениях"
    }
  ],
  "recommendations": [
    "Проверять защищённость внешних приложений и сред разработки.",
    "Отрабатывать фишинг и компрометацию цепочек поставок в учениях.",
    "Инвентаризировать инструменты и права ИИ-агентов."
  ],
  "why_it_matters": "Помогает выбирать темы обучения и проверок защиты. Популярность инструментов и публикаций полезно сопоставлять с телеметрией и расследованиями, прежде чем оценивать вероятность атаки.",
  "source_note": "Релиз Hack The Box от 09.12.2026 и открытая страница полного анализа с методологией. 6055 публикаций за 01.01–31.10.2026 из 646 отобранных источников; исключены дубли, реклама и новости без технического анализа. GitHub: 1428 наиболее популярных новых проектов 2026 года против 1463 за тот же период 2025 года; ИИ классифицирован по названиям, описаниям и меткам. Проверка 250 публикаций дала согласие 91% по ИИ и 94% по наступательной/защитной направленности. Это не выборка атак; есть смещения источников, популярности и классификации. Прогнозы отделены от наблюдений. Официальная ссылка на PDF (страница указывает 13 страниц) найдена, но PDF недоступен из среды: HTTP 403; выжимка сделана по открытому HTML, не по PDF.",
  "en": {
    "tldr": "Analysis of 6,055 publications from 646 sources plus a separate GitHub sample: AI involvement in popular new offensive projects grew from 21.9% to 50.8%. This measures research trends, not real-world attack frequency.",
    "summary": "The corpus covers January–October 2026. Supply-chain compromise (14.4%) and phishing (13.1%) lead offensive research topics. Public-facing application exploitation reached 22.8% in October, versus 8.8% in H1. AI involvement in popular new defensive GitHub projects grew from 9.5% to 26.7%. The 2027 forecasts extrapolate research activity and are not guaranteed outcomes.",
    "key_findings": [
      "AI features in 50.8% of popular new offensive GitHub projects, versus 21.9% a year earlier.",
      "The corresponding defensive-project share rose from 9.5% to 26.7%.",
      "Supply-chain compromise and phishing account for 14.4% and 13.1% of offensive research.",
      "Public-facing application exploitation reached 22.8% of offensive research in October, versus 8.8% in H1."
    ],
    "stats": [
      {
        "value": "6,055 / 646",
        "label": "publications / curated sources"
      },
      {
        "value": "50.8%",
        "label": "of popular new offensive GitHub projects involve AI"
      },
      {
        "value": "26.7%",
        "label": "of popular new defensive GitHub projects involve AI"
      },
      {
        "value": "22.8%",
        "label": "of October offensive research concerns public-facing applications"
      }
    ],
    "recommendations": [
      "Assess external applications and developer environments.",
      "Exercise phishing and software-supply-chain compromise scenarios.",
      "Inventory AI-agent tools and permissions."
    ],
    "why_it_matters": "Supports training and assessment priorities. Compare publication and tool popularity with telemetry and incident investigations before estimating attack likelihood.",
    "source_note": "Verified the Hack The Box release dated 9 December 2026 and public analysis/methodology page. The corpus covers 6,055 publications from 646 curated sources dated 1 January–31 October 2026; duplicates, marketing and nontechnical news were excluded. GitHub sample: 1,428 popular new 2026 projects versus 1,463 in the same 2025 period; AI classified using names, descriptions and tags. Review of 250 publications found 91% agreement for AI and 94% for offensive/defensive focus. Not an attack sample; source, popularity and classification biases apply. Forecasts are separate from observations. An official PDF link was found (the page states 13 pages), but returned HTTP 403 in this environment; the summary uses public HTML, not the PDF."
  }
});
