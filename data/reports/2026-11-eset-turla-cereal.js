RDB.add({
  "id": "2026-11-eset-turla-cereal",
  "vendor": "eset",
  "title": "Exchange for breakfast: Turla’s Cereal tricks are not for kids",
  "title_ru": "ESET: набор Cereal группы Turla для серверов Microsoft Exchange",
  "url": "https://www.welivesecurity.com/en/eset-research/exchange-for-breakfast-turlas-cereal-tricks-are-not-for-kids/",
  "pdf_url": "https://web-assets.esetstatic.com/blog/en/papers/white-papers/turla-cereal-tricks.pdf",
  "published": "2026-11-10",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "apt",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "APT",
    "кибершпионаж",
    "государственные группировки",
    "почта",
    "бэкдор",
    "бесфайловое ВПО",
    "обход обнаружения",
    "Microsoft Exchange"
  ],
  "sectors": [
    "Госсектор"
  ],
  "regions": [
    "Казахстан",
    "Центральная Азия",
    "Европа"
  ],
  "tldr": "ESET Research описала ранее не документированный модульный .NET-набор Cereal, который работает на серверах Microsoft Exchange и отбирает письма из почтового потока. Набор обнаружен в госорганизациях Казахстана и Румынии; ESET с высокой уверенностью атрибутирует его группе Turla. Внешней C&C-инфраструктуры нет: управляющим узлом служит сам скомпрометированный Exchange.",
  "summary": "Набор Cereal найден 28 ноября 2025 года на Exchange-сервере госорганизации Казахстана; после доработки детектирования ESET выявила его в госорганизации Румынии (компрометация 23 декабря 2025 года), где модуль CerealBox был настроен на письма, отправленные в адреса НАТО и ЕС или полученные с них. Набор состоит из восьми основных компонентов: загрузчик CerealLoader, контейнеры CerealRunner и CerealSprinter, пассивный бэкдор CerealNeuron и его вариант без сетевых функций CerealHermit, инжектор CerealIron, модуль сбора почты CerealBox и вспомогательный CerealMoth. CerealNeuron слушает запросы на путях, похожих на обычный трафик OWA, Autodiscover и ActiveSync, а неверные запросы перенаправляет на правдоподобную страницу ошибки Exchange. Каждая команда доставляется отдельной скомпилированной .NET-программой, что указывает на внутренний фреймворк автоматической сборки. Для скрытности используются Vtable Fixups (нативный код выполняется до .NET-кода), подмена DLL, загружаемых службой WMI, и размещение вредоносных файлов в кеше нативных образов .NET. CerealBox внедряется в процесс EdgeTransport.exe и оборачивает обработчики уже загруженных транспортных агентов, не регистрируя новых; по данным ESET, такая техника ранее не была задокументирована ни для одного семейства ВПО. Атрибуция Turla основана на параллельном использовании компонента, публично связанного с Turla, и концептуальном сходстве со старыми инструментами группы (в частности, Neuron).",
  "key_findings": [
    "Внешних C&C-серверов не обнаружено: пассивный бэкдор CerealNeuron принимает зашифрованные команды через пути вида /owa/, /autodiscover/ и /Microsoft-Server-ActiveSync/ на самом Exchange-сервере жертвы.",
    "CerealBox внедряется в EdgeTransport.exe и перехватывает обработчики существующих транспортных агентов в памяти; новых агентов в конфигурации Exchange не появляется.",
    "CerealBox отбирает письма с вложениями .doc, .docx или .pdf, совпадающие с заданными списками отправителей, получателей, тем или имён вложений; в Румынии фильтр был настроен на адреса НАТО и ЕС.",
    "Команды (выгрузка ящиков через EWS, запросы к Active Directory и WMI, извлечение LSA Secrets, работа с файлами) доставляются как отдельные .NET-программы внутри CerealRunner.",
    "Скрытность обеспечивают Vtable Fixups, подмена ncobjapi.dll и wbemcomn.dll в каталоге wbem и размещение вредоносных файлов в кеше нативных образов .NET (например, Microsoft.Exchange.Search.Mdb.ni.dll).",
    "Резервный бэкдор CerealHermit читает зашифрованные команды из файлов на диске; в части вторжений оба бэкдора развёрнуты одновременно."
  ],
  "stats": [
    {
      "value": "2",
      "label": "скомпрометированные национальные госорганизации (Казахстан и Румыния)"
    },
    {
      "value": "8",
      "label": "основных компонентов набора Cereal"
    },
    {
      "value": "~70%",
      "label": "стран, атакованных Turla с 2022 года, — бывшие советские республики или европейские страны, ранее тесно связанные с СССР (телеметрия ESET)"
    }
  ],
  "actors": [
    "Turla"
  ],
  "malware": [
    "Cereal",
    "CerealLoader",
    "CerealRunner",
    "CerealSprinter",
    "CerealNeuron",
    "CerealHermit",
    "CerealIron",
    "CerealBox",
    "CerealMoth"
  ],
  "cves": [],
  "ttps": [
    "T1505",
    "T1114",
    "T1055",
    "T1574.001",
    "T1620",
    "T1027",
    "T1003.004",
    "T1087.002",
    "T1047",
    "T1036.005",
    "T1071.001",
    "T1070.004"
  ],
  "recommendations": [
    "Проверять процессы Exchange (EdgeTransport.exe, службы поиска) на загрузку неожиданных .NET-сборок и DLL, а не только список зарегистрированных транспортных агентов.",
    "Контролировать целостность каталогов C:\\Windows\\System32\\wbem\\ и кеша нативных образов .NET на серверах Exchange.",
    "Анализировать входящие запросы к путям OWA, Autodiscover и ActiveSync на нетипичные URL и использовать IoC из репозитория ESET на GitHub и технического отчёта.",
    "Учитывать, что отсутствие исходящих соединений с внешними C&C не исключает компрометации внешнего Exchange-сервера."
  ],
  "why_it_matters": "Набор показывает, как Exchange-сервер может одновременно служить точкой сбора почты, внутренним узлом исполнения команд и каналом управления без внешней инфраструктуры, что ограничивает возможности сетевого обнаружения.",
  "source_note": "Выжимка по блогу ESET Research на WeLiveSecurity; полный технический анализ — в white paper ESET. Атрибуция и оценки — ESET.",
  "en": {
    "tldr": "ESET Research describes Cereal, a previously undocumented modular .NET toolset that runs on Microsoft Exchange servers and collects selected messages from the mail flow. It was found at governmental organizations in Kazakhstan and Romania, and ESET attributes it with high confidence to Turla. There is no external C&C infrastructure: the compromised Exchange server itself serves as the control point.",
    "summary": "Cereal was found on November 28th, 2025 on an Exchange server of a governmental organization in Kazakhstan; after tuning detections, ESET found it at a governmental organization in Romania (compromised on December 23rd, 2025), where the CerealBox module was configured to identify emails sent to or received from NATO and EU addresses. The toolset has eight main components: the CerealLoader loader, the CerealRunner and CerealSprinter containers, the passive backdoor CerealNeuron and its non-networked variant CerealHermit, the CerealIron injector, the CerealBox email collection module, and the helper CerealMoth. CerealNeuron listens on paths that resemble ordinary OWA, Autodiscover and ActiveSync traffic and redirects malformed requests to a legitimate-looking Exchange error page. Each command is delivered as a separate compiled .NET program, suggesting an internal framework that automates compilation. Stealth relies on Vtable Fixups (native code runs before any .NET code), hijacking DLLs loaded by the WMI service, and planting malicious files in the .NET native image cache. CerealBox is injected into EdgeTransport.exe and wraps the handlers of already-loaded transport agents without registering new ones; according to ESET, this technique has not previously been documented for any malware family. The Turla attribution is based on the concurrent use of a component publicly linked to Turla and conceptual similarities to older Turla malware such as Neuron.",
    "key_findings": [
      "No external C&C servers were observed: the passive backdoor CerealNeuron accepts encrypted commands via paths such as /owa/, /autodiscover/ and /Microsoft-Server-ActiveSync/ on the victim's own Exchange server.",
      "CerealBox is injected into EdgeTransport.exe and hijacks the handlers of existing transport agents in memory; no new agent appears in the Exchange configuration.",
      "CerealBox selects messages with .doc, .docx or .pdf attachments matching hardcoded lists of senders, recipients, subjects or attachment names; in Romania the filter targeted NATO and EU addresses.",
      "Commands (mailbox retrieval via EWS, Active Directory and WMI queries, LSA Secrets extraction, file operations) are delivered as separate .NET programs inside CerealRunner.",
      "Stealth is achieved through Vtable Fixups, impersonation of ncobjapi.dll and wbemcomn.dll in the wbem folder, and malicious files placed in the .NET native image cache (for example, Microsoft.Exchange.Search.Mdb.ni.dll).",
      "The fallback backdoor CerealHermit reads encrypted commands from files on disk; in some intrusions both backdoors were deployed together."
    ],
    "stats": [
      {
        "value": "2",
        "label": "compromised national governmental organizations (Kazakhstan and Romania)"
      },
      {
        "value": "8",
        "label": "main components of the Cereal toolset"
      },
      {
        "value": "~70%",
        "label": "of countries targeted by Turla since 2022 are former Soviet republics or European countries once closely aligned with the USSR (ESET telemetry)"
      }
    ],
    "recommendations": [
      "Inspect Exchange processes (EdgeTransport.exe, search services) for unexpected .NET assemblies and DLLs, not only the list of registered transport agents.",
      "Monitor the integrity of C:\\Windows\\System32\\wbem\\ and the .NET native image cache on Exchange servers.",
      "Review inbound requests to OWA, Autodiscover and ActiveSync paths for unusual URLs and apply the IoCs from ESET's GitHub repository and white paper.",
      "Keep in mind that the absence of outbound connections to external C&C servers does not rule out compromise of an internet-facing Exchange server."
    ],
    "why_it_matters": "The toolset shows how an Exchange server can act at once as an email collection point, an internal execution hub and a control channel without external infrastructure, which limits network-based detection.",
    "source_note": "Summary of the ESET Research blogpost on WeLiveSecurity; the full technical analysis is in ESET's white paper. Attribution and assessments are ESET's."
  }
});
