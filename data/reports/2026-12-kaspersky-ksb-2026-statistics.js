RDB.add({
  "id": "2026-12-kaspersky-ksb-2026-statistics",
  "vendor": "kaspersky-securelist",
  "title": "Kaspersky Security Bulletin 2026. Statistics",
  "title_ru": "Kaspersky Security Bulletin 2026. Статистика: 522 тыс. новых вредоносных файлов в день и втрое больше атак под видом ИИ-инструментов",
  "url": "https://securelist.com/kaspersky-security-bulletin-2026-statistics/122209/",
  "pdf_url": "",
  "published": "2026-12-08",
  "date_precision": "day",
  "added": "2026-12-09",
  "type": "landscape",
  "lang": "en",
  "importance": 3,
  "tier": "key",
  "tags": [
    "годовой отчёт",
    "ландшафт угроз",
    "телеметрия",
    "ИИ-инструменты",
    "эксплойты",
    "бэкдоры",
    "веб-угрозы"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально",
    "СНГ",
    "Европа",
    "АТР",
    "Африка",
    "Ближний Восток",
    "Латинская Америка"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1203",
    "T1036",
    "T1133",
    "T1189"
  ],
  "tldr": "Годовая статистика Kaspersky за ноябрь 2025 – октябрь 2026 года: решения компании в среднем обнаруживали 522 тыс. новых вредоносных файлов в день (+4,4% к прошлому году). Атак с вредоносным и нежелательным ПО под видом популярных ИИ-инструментов стало втрое больше, детектирований эксплойтов — на 15%, бэкдоров — на 14%.",
  "summary": "Ежегодный статистический выпуск Kaspersky Security Bulletin основан на данных Kaspersky Security Network (обезличенная телеметрия защитных решений) за период с ноября 2025 по октябрь 2026 года. Главная «цифра года» — 522 тыс. новых вредоносных файлов, обнаруживаемых ежедневно, на 4,4% больше, чем годом ранее. Самый быстрорастущий вектор — приманки под видом ИИ-инструментов: число атак с вредоносным и нежелательным ПО, маскирующимся под ChatGPT, Claude, DeepSeek, Gemini, Grok, Cursor, Devin, Manus, LangChain и другие сервисы, утроилось. Глобально детектирования эксплойтов выросли на 15%, бэкдоров — на 14%, причём бэкдоров стало больше во всех регионах. С веб-угрозами столкнулись 22,4% пользователей, с локальными угрозами (включая распространяемые через съёмные носители и в неоткрытом виде) — 29,5%. В региональном разрезе эксплойты сильнее всего выросли в АТР (+35%) и Африке (+26%), бэкдоры — в Африке (+23%) и Латинской Америке (+18%); в СНГ эксплойтов стало больше на 19%, бэкдоров — на 13%, атак на RDP — на 9%. Kaspersky связывает рост эксплойтов с тем, что ИИ резко расширил возможности поиска уязвимостей и автоматизации атак.",
  "key_findings": [
    "В среднем 522 тыс. новых вредоносных файлов в день за период ноябрь 2025 – октябрь 2026 года, на 4,4% больше, чем годом ранее (в 2025 году — около 500 тыс.).",
    "Атак с вредоносным и нежелательным ПО, замаскированным под популярные ИИ-инструменты (ChatGPT, Claude, DeepSeek, Gemini, Grok, Cursor, Devin, Manus, LangChain и др.), стало втрое больше.",
    "Детектирования эксплойтов в мире выросли на 15%, бэкдоров — на 14%; рост бэкдоров отмечен во всех регионах.",
    "С веб-угрозами столкнулись 22,4% пользователей, с локальными угрозами — 29,5%.",
    "Эксплойты сильнее всего выросли в АТР (+35%), Африке (+26%) и СНГ (+19%); бэкдоры — в Африке (+23%), Латинской Америке (+18%), на Ближнем Востоке (+17%) и в Европе (+16%).",
    "В СНГ число атак на RDP выросло на 9%; Kaspersky отмечает, что ИИ упрощает злоумышленникам поиск уязвимостей и масштабирование атак."
  ],
  "stats": [
    {
      "value": "522 тыс.",
      "label": "новых вредоносных файлов в день (+4,4% за год)"
    },
    {
      "value": "×3",
      "label": "рост атак с ПО под видом ИИ-инструментов"
    },
    {
      "value": "+15% / +14%",
      "label": "детектирования эксплойтов / бэкдоров в мире"
    },
    {
      "value": "22,4% / 29,5%",
      "label": "пользователей, атакованных веб- / локальными угрозами"
    }
  ],
  "recommendations": [
    "Своевременно устанавливать обновления на всех устройствах и вести управление уязвимостями с приоритетом на эксплуатируемые.",
    "Не публиковать RDP и другие службы удалённого доступа в интернет без необходимости; защищать их сильными паролями и MFA.",
    "Скачивать ИИ-инструменты и клиенты только из официальных источников; блокировать установку ПО из непроверенных каналов.",
    "Регулярно делать резервные копии, хранить их изолированно от сети и проверять скорость восстановления."
  ],
  "why_it_matters": "Это главный годовой срез телеметрии Kaspersky: он показывает, что ИИ стал и приманкой для массовых атак, и ускорителем эксплуатации уязвимостей, а рост бэкдоров повсеместен.",
  "source_note": "Проверены Securelist от 08.12.2026 (Kaspersky Security Bulletin 2026. Statistics) и официальный пресс-релиз того же дня: https://www.kaspersky.com/about/press-releases/kaspersky-numbers-of-the-year-2026-522000-malicious-files-blocked-daily-and-a-threefold-increase-in-attacks-by-fake-ai-tools (русская версия — на kaspersky.ru). Период — ноябрь 2025 – октябрь 2026 года, данные KSN. Доли атакованных пользователей (22,4% и 29,5%) и региональная разбивка — по пресс-релизу; в текстовой части Securelist, доступной из среды, приведены другие формулировки этих долей, поэтому их стоит сверять с интерактивной версией отчёта. Это телеметрия одного вендора: детектирование не равно успешной компрометации, абсолютный размер выборки не раскрыт.",
  "en": {
    "tldr": "Kaspersky's annual statistics for November 2025 to October 2026: its solutions detected an average of 522,000 new malicious files per day (up 4.4% year on year). Attacks using malicious and unwanted software disguised as popular AI tools tripled, exploit detections rose 15% and backdoor detections 14%.",
    "summary": "The annual statistical edition of the Kaspersky Security Bulletin is based on Kaspersky Security Network data (anonymised telemetry from security solutions) for November 2025 to October 2026. The headline 'number of the year' is 522,000 new malicious files detected daily, 4.4% more than a year earlier. The fastest-growing vector is AI-themed lures: attacks with malicious and unwanted software posing as ChatGPT, Claude, DeepSeek, Gemini, Grok, Cursor, Devin, Manus, LangChain and other services tripled. Globally, exploit detections rose 15% and backdoor detections 14%, with backdoors up in every region. 22.4% of users encountered web threats and 29.5% on-device threats (including those spread via removable media or delivered in non-opened form). Regionally, exploits grew most in APAC (+35%) and Africa (+26%), backdoors in Africa (+23%) and Latin America (+18%); in the CIS exploits rose 19%, backdoors 13% and RDP attacks 9%. Kaspersky links exploit growth to AI greatly expanding the ability to find vulnerabilities and automate attacks.",
    "key_findings": [
      "An average of 522,000 new malicious files per day in November 2025 to October 2026, 4.4% more than a year earlier (about 500,000 in 2025).",
      "Attacks with malicious and unwanted software disguised as popular AI tools (ChatGPT, Claude, DeepSeek, Gemini, Grok, Cursor, Devin, Manus, LangChain and others) tripled.",
      "Global exploit detections rose 15% and backdoor detections 14%; backdoor growth was seen in every region.",
      "22.4% of users encountered web threats and 29.5% on-device threats.",
      "Exploits grew most in APAC (+35%), Africa (+26%) and the CIS (+19%); backdoors in Africa (+23%), Latin America (+18%), the Middle East (+17%) and Europe (+16%).",
      "RDP attacks in the CIS rose 9%; Kaspersky notes that AI makes it easier for attackers to find vulnerabilities and scale attacks."
    ],
    "stats": [
      {
        "value": "522K",
        "label": "new malicious files per day (+4.4% year on year)"
      },
      {
        "value": "x3",
        "label": "growth in attacks with software posing as AI tools"
      },
      {
        "value": "+15% / +14%",
        "label": "global exploit / backdoor detections"
      },
      {
        "value": "22.4% / 29.5%",
        "label": "users attacked by web / on-device threats"
      }
    ],
    "recommendations": [
      "Install updates promptly on all devices and run vulnerability management that prioritises exploited flaws.",
      "Do not expose RDP and other remote access services to the internet unless necessary; protect them with strong passwords and MFA.",
      "Download AI tools and clients only from official sources; block software installation from unverified channels.",
      "Back up data regularly, keep backups isolated from the network and test how fast they can be restored."
    ],
    "why_it_matters": "This is Kaspersky's main annual telemetry snapshot: it shows AI has become both a lure for mass attacks and an accelerator of vulnerability exploitation, while backdoor growth is universal.",
    "source_note": "Securelist dated 8 December 2026 (Kaspersky Security Bulletin 2026. Statistics) and the same-day official press release were reviewed: https://www.kaspersky.com/about/press-releases/kaspersky-numbers-of-the-year-2026-522000-malicious-files-blocked-daily-and-a-threefold-increase-in-attacks-by-fake-ai-tools (Russian version on kaspersky.ru). Period: November 2025 to October 2026, KSN data. The shares of attacked users (22.4% and 29.5%) and the regional breakdown come from the press release; the Securelist text accessible from this environment words these shares differently, so they should be checked against the interactive report. This is single-vendor telemetry: a detection is not a successful compromise and the absolute sample size is not disclosed."
  }
});
