RDB.add({
  "id": "2026-09-google-shinyhunters-peoplesoft",
  "vendor": "google",
  "title": "ShinyHunters Renewed Mass Exploitation Campaign Targeting Oracle PeopleSoft",
  "title_ru": "ShinyHunters возобновила массовую эксплуатацию Oracle PeopleSoft, обходя правила WAF одним закодированным символом",
  "url": "https://cloud.google.com/blog/topics/threat-intelligence/shinyhunters-renewed-mass-exploitation-campaign-targeting-oracle-peoplesoft",
  "pdf_url": "",
  "published": "2026-09-25",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "эксплуатация уязвимостей",
    "веб-приложения",
    "киберпреступность",
    "утечки данных",
    "легитимные инструменты"
  ],
  "sectors": [
    "Образование",
    "ИТ",
    "Здравоохранение",
    "Сельское хозяйство",
    "Транспорт",
    "Госсектор"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Mandiant и GTIG фиксируют новую волну массовой эксплуатации CVE-2026-35273 в Oracle PeopleSoft группой UNC6240 (ShinyHunters): чтобы обойти правила WAF, блокирующие путь /PSEMHUB/, она запрашивает /%50SEMHUB/. Веб-шеллы обнаружены на десятках систем по всему миру в образовании, ИТ, здравоохранении, сельском хозяйстве, транспорте и госсекторе.",
  "summary": "В июне 2026 г. UNC6240 эксплуатировала CVE-2026-35273 как уязвимость нулевого дня (27 мая — 9 июня) преимущественно против вузов; Oracle выпустила внеплановый Security Alert 10 июня. Новая кампания нацелена на тех, кто ограничился правилами WAF без патча: многие WAF сравнивают путь до URL-декодирования, а WebLogic декодирует его и направляет запрос в уязвимый сервлет EMHub. Перед атакой серверы получают 5–15 POST-запросов с сериализованным Java-объектом для проверки уязвимости. Эксплуатация — десериализация Java в /hub: либо серия запросов и запись JSP-веб-шеллов на все узлы за балансировщиком, либо бесфайловое выполнение команд с выводом в HTTP-ответе. Веб-шелл x.jsp принимает команды в hex и работает на Windows и Linux, u.jsp/u2.jsp загружают файлы частями по 150 КБ. На Windows загружался Ple64.exe — троянизированный установщик Light Alloy, подписанный действительным EV-сертификатом, который в три стадии загружает в память бэкдор SIDEEYE на C++ (кража учётных данных браузеров, обратная оболочка и прокси). Также применялись туннель Neo-reGeorg и легитимный MeshAgent с доменами, имитирующими Microsoft. Четверть команд выполнялась от root или SYSTEM. Группа известна кражей данных с последующим вымогательством.",
  "key_findings": [
    "Правила WAF и блокировка по пути не заменяют патч: кодирование одного символа (%50 = P) обходит строковые сигнатуры.",
    "Злоумышленник адаптировался к опубликованным рекомендациям по защите и целенаправленно ищет тех, кто не установил исправление.",
    "Бесфайловый вариант эксплуатации не обнаруживается детектированием по созданию JSP-файлов.",
    "Вредоносный установщик был подписан действительным EV-сертификатом — GTIG запросила его отзыв у Sectigo.",
    "Кампания расширилась с вузов на многие отрасли по всему миру."
  ],
  "stats": [
    {
      "value": "десятки",
      "label": "систем с веб-шеллами по всему миру"
    },
    {
      "value": "5–15",
      "label": "проверочных POST-запросов перед эксплуатацией"
    },
    {
      "value": "1/4",
      "label": "команд выполнена от root или SYSTEM"
    }
  ],
  "actors": [
    "UNC6240",
    "ShinyHunters"
  ],
  "malware": [
    "SIDEEYE",
    "Neo-reGeorg",
    "MeshAgent"
  ],
  "cves": [
    "CVE-2026-35273"
  ],
  "ttps": [
    {
      "id": "T1190",
      "name": "Exploit Public-Facing Application"
    },
    {
      "id": "T1505.003",
      "name": "Server Software Component: Web Shell"
    },
    {
      "id": "T1027",
      "name": "Obfuscated Files or Information"
    },
    {
      "id": "T1553.002",
      "name": "Subvert Trust Controls: Code Signing"
    },
    {
      "id": "T1572",
      "name": "Protocol Tunneling"
    },
    {
      "id": "T1219",
      "name": "Remote Access Tools"
    },
    {
      "id": "T1555.003",
      "name": "Credentials from Password Stores: Credentials from Web Browsers"
    }
  ],
  "recommendations": [
    "Установить исправление Oracle для CVE-2026-35273, отключить EMHub в многосерверных конфигурациях или удалить PSEMHUB в односерверных и закрыть его от интернета.",
    "Блокировать по нормализованному пути и искать в журналах WebLogic запросы к /PSEMHUB/ и любым закодированным вариантам, POST к /hub и обращения к неизвестным .jsp.",
    "Проверить PSEMHUB.war и PORTAL.war на всех узлах на посторонние .jsp, .jspx, .exe, искать неожиданные агенты MeshCentral и процессы cmd.exe//bin/sh, порождённые Java-процессом WebLogic.",
    "При обнаружении веб-шелла считать хост скомпрометированным, ротировать все доступные с уровня PeopleSoft учётные данные и готовиться к вымогательству."
  ],
  "why_it_matters": "PeopleSoft хранит кадровые, зарплатные и студенческие данные, а кампания показывает, как быстро злоумышленники обходят временные компенсирующие меры, если патч не установлен.",
  "source_note": "Выжимка по первоисточнику — публикации Mandiant/Google Threat Intelligence Group от 25.09.2026, продолжение июньского отчёта. Точное число пострадавших не указано («десятки систем»).",
  "en": {
    "tldr": "Mandiant and GTIG report a new wave of mass exploitation of CVE-2026-35273 in Oracle PeopleSoft by UNC6240 (ShinyHunters): to bypass WAF rules blocking /PSEMHUB/, the actor requests /%50SEMHUB/. Web shells were found on dozens of systems worldwide in education, technology, healthcare, agriculture, transportation and government.",
    "summary": "In June 2026 UNC6240 exploited CVE-2026-35273 as a zero-day (27 May - 9 June), mainly against universities; Oracle issued an out-of-band Security Alert on 10 June. The new campaign targets organisations that relied on WAF rules without patching: many WAFs match the path before URL decoding, while WebLogic decodes it and routes the request to the vulnerable EMHub servlet. Before exploitation servers receive 5-15 POST requests with a serialized Java object to verify exploitability. Exploitation abuses Java deserialization in /hub: either a burst of requests writing JSP web shells to every node behind a load balancer, or fileless command execution with output returned in the HTTP response. The x.jsp web shell takes hex-encoded commands and works on Windows and Linux; u.jsp/u2.jsp upload files in 150 KB chunks. On Windows the actor uploaded Ple64.exe, a trojanized Light Alloy installer signed with a valid EV certificate that loads the C++ SIDEEYE backdoor in memory in three stages (browser credential theft, reverse shell and proxy). The Neo-reGeorg tunnel and legitimate MeshAgent with Microsoft-themed domains were also used. A quarter of commands ran as root or SYSTEM. The group is known for data theft followed by extortion.",
    "key_findings": [
      "WAF rules and path blocking are not a substitute for patching: encoding a single character (%50 = P) bypasses string signatures.",
      "The actor adapted to published defensive guidance and specifically targets those who did not patch.",
      "The fileless exploitation method is not caught by detections based on JSP file creation.",
      "The malicious installer was signed with a valid EV certificate; GTIG asked Sectigo to revoke it.",
      "The campaign expanded from universities to many sectors worldwide."
    ],
    "stats": [
      {
        "value": "dozens",
        "label": "systems with web shells worldwide"
      },
      {
        "value": "5-15",
        "label": "verification POST requests before exploitation"
      },
      {
        "value": "1/4",
        "label": "of commands executed as root or SYSTEM"
      }
    ],
    "recommendations": [
      "Apply Oracle's fix for CVE-2026-35273, disable EMHub in multi-server setups or remove PSEMHUB in single-server setups, and keep it off the internet.",
      "Block on the normalised path and search WebLogic logs for /PSEMHUB/ and any encoded variants, POSTs to /hub and requests to unknown .jsp files.",
      "Check PSEMHUB.war and PORTAL.war on every node for unexpected .jsp, .jspx and .exe files, hunt for unexpected MeshCentral agents and cmd.exe or /bin/sh spawned by the WebLogic Java process.",
      "If a web shell is found, treat the host as compromised, rotate all credentials reachable from the PeopleSoft tier and prepare for extortion."
    ],
    "why_it_matters": "PeopleSoft holds HR, payroll and student data, and the campaign shows how quickly attackers bypass temporary compensating controls when the patch is not applied.",
    "source_note": "Summary based on the primary source — Mandiant/Google Threat Intelligence Group post of 25 Sep 2026, a follow-up to the June report. The exact number of victims is not given ('dozens of systems')."
  }
});
