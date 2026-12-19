RDB.add({
  "id": "2026-12-pt-trending-vulnerabilities-december",
  "vendor": "pt",
  "title": "Декабрьский «В тренде VM»: уязвимость Microsoft Outlook",
  "title_ru": "Positive Technologies, декабрьский «В тренде VM»: эксплуатируемая уязвимость Outlook CVE-2026-124194 с утечкой хеша NTLMv2",
  "url": "https://habr.com/ru/companies/pt/articles/1118318/",
  "pdf_url": "",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "vulnerabilities",
  "lang": "ru",
  "importance": 1,
  "tier": "analytics",
  "tags": ["трендовые уязвимости", "управление уязвимостями", "Microsoft Outlook", "NTLM relay", "KEV"],
  "sectors": ["Кросс-отраслевой"],
  "regions": ["Глобально", "Россия"],
  "actors": [],
  "malware": [],
  "cves": ["CVE-2026-124194"],
  "ttps": ["T1187", "T1566.001", "T1110.002"],
  "tldr": "В декабрьский дайджест трендовых уязвимостей PT ESC вошла одна уязвимость — CVE-2026-124194 в Microsoft Outlook (CVSS 6,5): после открытия специально сформированного письма Outlook без предупреждения обращается к ресурсу атакующего и раскрывает хеш NTLMv2. Microsoft подтвердила эксплуатацию, уязвимость внесена в каталог CISA KEV, PoC опубликован.",
  "summary": "Ежемесячный дайджест «В тренде VM» эксперта PT Expert Security Center Александра Леонова в декабре 2026 года включает одну уязвимость — PT-2026-144078 / CVE-2026-124194 в Microsoft Outlook (Microsoft 365 Apps for Enterprise, Office LTSC 2021 и 2024), исправленную в ноябрьском Patch Tuesday. Это раскрытие хеша NTLMv2 (CWE-356, CVSS 6,5): злоумышленник присылает специально сформированный файл сообщения, и после открытия письма Outlook обращается к контролируемому атакующим сетевому ресурсу без стандартного предупреждения о внешнем содержимом; область предпросмотра вектором не является. Похищенный хеш можно использовать для NTLM relay или подбора пароля, а затем для доступа к переписке и документам, фишинга от имени сотрудника, повышения привилегий, перемещения по сети и закрепления. Microsoft подтвердила использование уязвимости в реальных атаках, CISA добавила её в каталог KEV, в открытом доступе есть PoC. Несмотря на средний балл CVSS, PT относит уязвимость к трендовым из-за подтверждённой эксплуатации и широкой распространённости продукта.",
  "key_findings": [
    "CVE-2026-124194 в Outlook позволяет похитить хеш NTLMv2 после открытия специально сформированного письма без предупреждения о внешнем содержимом.",
    "Уязвимость эксплуатируется в реальных атаках (подтверждение Microsoft), внесена в CISA KEV, публичный PoC доступен.",
    "Хеш NTLMv2 открывает путь к NTLM relay, подбору пароля, доступу к переписке, повышению привилегий и перемещению по сети.",
    "Уязвимость отнесена к трендовым, несмотря на средний балл CVSS 6,5 — решающими стали эксплуатация и распространённость Microsoft 365."
  ],
  "stats": [
    { "value": "1", "label": "трендовая уязвимость в декабрьском дайджесте" },
    { "value": "6,5", "label": "балл CVSS для CVE-2026-124194" }
  ],
  "recommendations": [
    "Установить ноябрьские обновления безопасности Microsoft, закрывающие CVE-2026-124194.",
    "Приоритизировать трендовые и эксплуатируемые уязвимости независимо от среднего балла CVSS.",
    "Ограничить исходящие соединения по SMB/NTLM за пределы организации и защититься от NTLM relay (вывод портала по описанным последствиям)."
  ],
  "why_it_matters": "Пример того, как уязвимость со средним баллом CVSS становится приоритетной из-за подтверждённой эксплуатации: утечка NTLM-хешей через почтовый клиент остаётся практичным начальным вектором для атак на корпоративные сети.",
  "source_note": "Выжимка по первоисточнику — блогу Positive Technologies на Хабре (14.12.2026), автор — Александр Леонов (PT ESC). Сайт ptsecurity.com из среды запуска отвечал ошибкой 503. Рекомендация по ограничению NTLM сформулирована порталом.",
  "en": {
    "title": "December 'Trending in VM': a Microsoft Outlook vulnerability",
    "tldr": "PT ESC's December digest of trending vulnerabilities includes a single vulnerability, CVE-2026-124194 in Microsoft Outlook (CVSS 6.5): after a specially crafted message is opened, Outlook connects to an attacker's resource without warning and leaks the NTLMv2 hash. Microsoft confirmed exploitation, the flaw is in the CISA KEV catalogue and a PoC is public.",
    "summary": "The monthly 'Trending in VM' digest by PT Expert Security Center expert Alexander Leonov for December 2026 includes one vulnerability, PT-2026-144078 / CVE-2026-124194 in Microsoft Outlook (Microsoft 365 Apps for Enterprise, Office LTSC 2021 and 2024), fixed in November's Patch Tuesday. It is an NTLMv2 hash disclosure (CWE-356, CVSS 6.5): the attacker sends a specially crafted message file, and once the message is opened Outlook connects to an attacker-controlled network resource without the standard external content warning; the preview pane is not a vector. The stolen hash can be used for NTLM relay or password cracking, and then for access to mail and documents, phishing on behalf of the employee, privilege escalation, lateral movement and persistence. Microsoft confirmed exploitation in real attacks, CISA added it to the KEV catalogue, and a PoC is publicly available. Despite the medium CVSS score, PT classes the vulnerability as trending because of confirmed exploitation and the product's wide use.",
    "key_findings": [
      "CVE-2026-124194 in Outlook allows theft of the NTLMv2 hash after a specially crafted message is opened, without an external content warning.",
      "The vulnerability is exploited in real attacks (confirmed by Microsoft), listed in CISA KEV, and a public PoC is available.",
      "The NTLMv2 hash opens the way to NTLM relay, password cracking, mailbox access, privilege escalation and lateral movement.",
      "It was classed as trending despite a medium CVSS score of 6.5 - exploitation and the reach of Microsoft 365 were decisive."
    ],
    "stats": [
      { "value": "1", "label": "trending vulnerability in the December digest" },
      { "value": "6.5", "label": "CVSS score of CVE-2026-124194" }
    ],
    "recommendations": [
      "Install Microsoft's November security updates that fix CVE-2026-124194.",
      "Prioritise trending and exploited vulnerabilities regardless of a medium CVSS score.",
      "Restrict outbound SMB/NTLM connections outside the organisation and protect against NTLM relay (portal's conclusion from the described impact)."
    ],
    "why_it_matters": "An example of how a vulnerability with a medium CVSS score becomes a priority because of confirmed exploitation: NTLM hash leakage through a mail client remains a practical initial vector for attacks on corporate networks.",
    "source_note": "Summary based on the primary source, Positive Technologies' Habr blog (14 December 2026), author Alexander Leonov (PT ESC). ptsecurity.com returned a 503 error from the run environment. The recommendation on restricting NTLM was drawn up by the portal."
  }
});
