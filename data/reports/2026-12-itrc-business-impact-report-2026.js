RDB.add({
  "id": "2026-12-itrc-business-impact-report-2026",
  "vendor": "itrc",
  "title": "ITRC 2026 Business Impact Report",
  "title_ru": "ITRC: 44% взломанных малых компаний в США подняли цены, 69% получали звонки с клонированным голосом",
  "url": "https://www.idtheftcenter.org/publication/itrc-2026-business-impact-report/",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-11",
  "type": "industry",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": ["опрос", "социальная инженерия", "дипфейки", "теневой ИИ", "ущерб от инцидентов", "passkeys"],
  "sectors": ["Малый и средний бизнес"],
  "regions": ["США"],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": ["T1566", "T1656"],
  "tldr": "Ежегодный опрос американской некоммерческой организации Identity Theft Resource Center (556 владельцев и руководителей компаний до 500 сотрудников). Доля сообщивших об утечке снизилась с 81% до 70%, но 44% пострадавших подняли цены, чтобы покрыть ущерб («киберналог»), 86% вторжений начинались с социальной инженерии, а атаки с ИИ — клоны голоса и дипфейк-видеозвонки — стали массовыми.",
  "summary": "Business Impact Report 2026 основан на опросе 556 владельцев и руководителей американских компаний с численностью менее 500 человек. Об утечке данных за год сообщили 70% (81% в 2025 году), но повторные инциденты не уменьшились: 84% пострадавших пережили два и более, 19% — четыре и более. Социальная инженерия стала причиной 86% вторжений; если фишинг сочетался с технической уязвимостью, чаще случались кража денег (45% против 24%), ущерб от 100 тыс. долларов (44% против 24%) и публикация или вымогательство с украденными данными (26% против 5%). ИИ резко усилил атаки: 69% ответивших получали звонок или голосовое сообщение с клонированным голосом, 63% — персонализированное фишинговое письмо, похожее на сгенерированное ИИ, 46% сталкивались с дипфейк-видеозвонком знакомого человека. Внутренний риск — теневой ИИ: в 63% компаний сотрудники пользуются неутверждёнными инструментами, в 48% вносили в них персональные данные клиентов, в 28% дали им доступ к банковским или платёжным счетам; 86% пострадавших сказали, что один из ИИ-инструментов создал проблему. Финансовые последствия перекладываются на клиентов: 44% пострадавших (28% всех опрошенных) подняли цены; чаще используют резервы (64% против 53%), реже — кредиты (15% против 30%) и увольнения (10% против 22%). Базовые меры работают: при использовании менеджера паролей об утечке сообщили 54% против 76% без него; меньше утечек и у компаний с passkeys, EDR, автообновлениями, аутентификацией почты, MSSP и обучением.",
  "key_findings": [
    "Об утечке сообщили 70% малых компаний (81% годом ранее), но 84% пострадавших пережили два и более инцидента, 19% — четыре и более.",
    "44% пострадавших подняли цены из-за инцидента; среди всех опрошенных — 28%: ущерб превращается в скрытый «киберналог» для потребителей.",
    "86% вторжений — социальная инженерия; сочетание фишинга с технической уязвимостью вдвое чаще ведёт к ущербу от 100 тыс. долларов (44% против 24%).",
    "69% получали звонки с клонированным голосом, 63% — ИИ-фишинг, 46% — дипфейк-видеозвонки от «знакомых».",
    "Теневой ИИ: 63% компаний — неутверждённые инструменты, 48% — ввод персональных данных клиентов, 28% — доступ ИИ к платёжным счетам.",
    "С менеджером паролей утечек меньше: 54% против 76%; но после взлома компании чаще покупают новый инструмент (72%), чем внедряют базовые меры (53%)."
  ],
  "stats": [
    { "value": "44%", "label": "пострадавших МСБ подняли цены после инцидента" },
    { "value": "86%", "label": "вторжений через социальную инженерию" },
    { "value": "69%", "label": "получали звонки с клонированным голосом" },
    { "value": "556", "label": "опрошенных руководителей компаний до 500 сотрудников" }
  ],
  "recommendations": [
    "Внедрить фишингоустойчивую аутентификацию (passkeys) и менеджеры паролей — по данным опроса, они заметно снижают долю утечек.",
    "Ввести процедуры подтверждения платежей и запросов по независимому каналу на случай клонированного голоса и дипфейк-видеозвонков.",
    "Составить перечень разрешённых ИИ-инструментов и запретить ввод персональных данных клиентов и доступ к платёжным счетам в неутверждённых сервисах.",
    "После инцидента сначала закрывать базовые пробелы (обновления, аутентификация почты, обучение), а не только покупать новые продукты."
  ],
  "why_it_matters": "Малый бизнес — самая массовая и наименее защищённая группа; опрос показывает, что ИИ-социальная инженерия уже стала обычной, а ущерб от инцидентов перекладывается на цены для потребителей.",
  "source_note": "Выжимка по публикации Infosecurity Magazine от 10.12.2026 со ссылкой на отчёт ITRC; сайт idtheftcenter.org недоступен из среды запуска, первоисточник не читался. Данные — самоотчёт респондентов, только США; вопросы об ИИ-атаках задавались тем, кто на них ответил.",
  "en": {
    "tldr": "The annual survey by the US non-profit Identity Theft Resource Center (556 owners and leaders of companies with under 500 employees). The share reporting a breach fell from 81% to 70%, but 44% of breached firms raised prices to cover costs (a 'cyber tax'), 86% of intrusions started with social engineering, and AI attacks such as voice clones and deepfake video calls became widespread.",
    "summary": "The 2026 Business Impact Report is based on a survey of 556 owners and leaders of US companies with fewer than 500 employees. 70% reported a data breach in the past year (81% in 2025), but repeat incidents did not decline: 84% of breached firms had two or more and 19% four or more. Social engineering caused 86% of intrusions; when phishing was combined with a technical weakness, financial theft (45% vs 24%), costs of $100,000 or more (44% vs 24%) and publication or extortion with stolen data (26% vs 5%) were more common. AI sharply amplified attacks: 69% of those answering received a call or voicemail with a cloned voice, 63% a personalised phishing message that appeared AI-generated, and 46% encountered a deepfake video call of someone they know. Shadow AI is an internal risk: in 63% of companies employees use unapproved tools, 48% have entered customer personal data into them and 28% have given them access to banking or payment accounts; 86% of breached firms said one of their AI tools caused a problem. Financial consequences are passed on to customers: 44% of breached firms (28% of all respondents) raised prices; use of cash reserves rose (64% vs 53%) while use of credit (15% vs 30%) and layoffs (10% vs 22%) fell. Basics work: 54% of password manager users reported a breach versus 76% without one; firms with passkeys, endpoint protection, automatic updates, email authentication, an MSSP and training also reported fewer breaches.",
    "key_findings": [
      "70% of small businesses reported a breach (81% a year earlier), but 84% of breached firms had two or more incidents and 19% four or more.",
      "44% of breached firms raised prices because of an incident; 28% of all respondents: losses become a hidden 'cyber tax' on consumers.",
      "86% of intrusions were social engineering; phishing combined with a technical weakness nearly doubles the chance of costs of $100,000 or more (44% vs 24%).",
      "69% received cloned-voice calls, 63% AI-generated phishing and 46% deepfake video calls from 'someone they know'.",
      "Shadow AI: 63% of firms use unapproved tools, 48% entered customer personal data, 28% gave AI access to payment accounts.",
      "Password managers mean fewer breaches: 54% vs 76%; yet after a breach firms more often buy a new tool (72%) than adopt basic measures (53%)."
    ],
    "stats": [
      { "value": "44%", "label": "of breached SMBs raised prices after an incident" },
      { "value": "86%", "label": "of intrusions via social engineering" },
      { "value": "69%", "label": "received cloned-voice calls" },
      { "value": "556", "label": "leaders of companies with under 500 employees surveyed" }
    ],
    "recommendations": [
      "Adopt phishing-resistant authentication (passkeys) and password managers - per the survey they noticeably reduce breach rates.",
      "Introduce out-of-band verification for payments and requests to counter cloned voices and deepfake video calls.",
      "Maintain a list of approved AI tools and prohibit entering customer personal data or granting payment account access in unapproved services.",
      "After an incident, close basic gaps first (updates, email authentication, training) rather than only buying new products."
    ],
    "why_it_matters": "Small businesses are the largest and least protected group; the survey shows AI-powered social engineering is now routine and incident losses are being passed on to consumer prices.",
    "source_note": "Summary based on Infosecurity Magazine's article of 10 December 2026 citing the ITRC report; idtheftcenter.org was not reachable from the run environment and the primary source was not read. Data is self-reported, US only; AI attack questions were asked of those who answered them."
  }
});
