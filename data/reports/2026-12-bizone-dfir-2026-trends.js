RDB.add({
  "id": "2026-12-bizone-dfir-2026-trends",
  "vendor": "bizone",
  "title": "Уязвимые сервисы, ИИ‑атаки и другие тренды 2026‑го, с которыми мы столкнулись",
  "title_ru": "BI.ZONE DFIR и Compromise Assessment: итоги 2026 года — время присутствия 65 дней, промышленность на первом месте, ИИ-агенты в атаках на cloud-native",
  "url": "https://bi.zone/expertise/insights/uyazvimye-servisy-ii-ataki-i-drugie-trendy-2026-go-s-kotorymi-my-stolknulis/",
  "pdf_url": "",
  "published": "2026-12-17",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "landscape",
  "lang": "ru",
  "importance": 3,
  "tier": "key",
  "tags": [
    "реагирование на инциденты",
    "ИИ-агенты",
    "программы-вымогатели",
    "облачные сервисы",
    "теневые ИТ",
    "туннелирование"
  ],
  "sectors": [
    "Промышленность",
    "ИТ",
    "Госсектор",
    "Авиация",
    "Нефтегаз"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [
    "Feral Wolf",
    "Stray Hyena"
  ],
  "malware": [
    "GenieLocker",
    "LockBit",
    "Babuk",
    "ClearWater",
    "Mythic",
    "Havoc",
    "gsocket",
    "revsocks",
    "MQTTDoor",
    "MatrixDoor"
  ],
  "cves": [],
  "ttps": [
    "T1190",
    "T1110",
    "T1078",
    "T1199",
    "T1021.004",
    "T1572",
    "T1072",
    "T1484.001",
    "T1552.001",
    "T1486",
    "T1485"
  ],
  "tldr": "Команды BI.ZONE DFIR и Compromise Assessment подвели итоги более ста проектов 2026 года: среднее время присутствия атакующего выросло с 42 до 65 дней, промышленность впервые стала лидером по числу расследований (24%), а главным вектором остаются уязвимые сервисы на периметре (32%). Во втором полугодии появились атаки с ИИ-агентами, которые через dev- и дата-платформы доходили до кражи данных за 1–3 дня.",
  "summary": "Годовой обзор основан на завершённых проектах BI.ZONE DFIR и Compromise Assessment (более 100 проектов, больше трети — расследования, средний масштаб около 850 хостов). Первое полугодие продолжило тренды 2024–2025 годов: вход через уязвимый сервис или мисконфигурацию отечественной ERP, повышение прав, доступ к контроллеру домена или консоли антивируса и распространение шифровальщика через задачу сервера управления АВПО или GPO (34% кейсов). Во втором полугодии растёт число атак, где оператор работает в связке с ИИ-агентами, а целями становятся CI/CD, хранилища секретов, дата- и BI-платформы; все такие атаки заканчивались кражей данных, а не шифрованием. Описаны три степени участия ИИ и признаки агентной атаки (характерные комментарии LLM в скриптах, более 7000 однотипных файлов во временной папке, несколько действий в секунду, мгновенная смена вектора). Среди атакующих лидирует финансово мотивированный кластер Feral Wolf (16% расследований); Stray Hyena впервые применила шифровальщик ClearWater. Для закрепления на первое место вышел reverse SSH (22% кейсов против 6% годом ранее), а тяжёлые C2 вроде Mythic и Havoc встречались только как наследие 2025 года — рекорд от закрепления до обнаружения составил 556 дней. Примерно в половине инцидентов точкой входа был актив, о котором служба ИБ не знала, а 21,05% проектов Compromise Assessment переросли в расследования.",
  "key_findings": [
    "Среднее время присутствия злоумышленника выросло до 65 дней (42 дня в 2025 году), восстановление основной функциональности — до 5 дней, полной — до 20 дней.",
    "Промышленность впервые заняла первое место по числу проектов (24%); вектор входа в 32% случаев — уязвимые сервисы на периметре (Confluence, SharePoint, GLPI, MikroTik, Redis), в 11% — мисконфигурации отечественных ERP.",
    "Во втором полугодии зафиксированы атаки с ИИ-агентами, включая полностью агентную: от первого запроса до захвата платформы автоматизации прошло меньше восьми часов, все такие кейсы закончились кражей данных.",
    "В 10% обращений цепочка атаки проходила через CI/CD, контейнерные и дата-платформы или облачные хранилища; секреты в коде позволяли переходить между системами без новых уязвимостей.",
    "Reverse SSH стал основным средством закрепления (22% кейсов), шифровальщик GenieLocker доставлялся через сервер управления АВПО в 13% случаев, вайпы — 5% случаев.",
    "Каждый пятый проект Compromise Assessment без видимых признаков инцидента выявил активную или недавнюю компрометацию."
  ],
  "stats": [
    {
      "value": "65 дней",
      "label": "среднее время присутствия атакующего в 2026 году (42 дня в 2025-м)"
    },
    {
      "value": "24%",
      "label": "доля промышленности среди проектов DFIR и CA"
    },
    {
      "value": "32%",
      "label": "инцидентов начались с уязвимого сервиса на периметре"
    },
    {
      "value": "556 дней",
      "label": "рекорд года от закрепления до обнаружения"
    }
  ],
  "recommendations": [
    "Обеспечить непрерывную инвентаризацию внешнего периметра, включая теневые ИТ, тестовые стенды и опубликованные «на время» сервисы.",
    "Сократить число секретов в конфигурациях, переменных окружения и коде, сегментировать сеть и ограничить доступ с периметровых хостов.",
    "Защитить консоль сервера управления АВПО двухфакторной аутентификацией и недоменными учётными записями, мониторить новые задачи и пакеты.",
    "Пересмотреть планы реагирования под скорость ИИ-атак, автоматизировать первичное реагирование и использовать локальные модели с ручной перепроверкой выводов."
  ],
  "why_it_matters": "Это наиболее полная картина реальных компрометаций в России за 2026 год от одной из крупнейших DFIR-команд: она фиксирует смену модели атак от шифрования через АВПО к быстрой краже данных с участием ИИ-агентов и показывает, что слабое звено — неизвестные службе ИБ активы и секреты в dev-инфраструктуре.",
  "source_note": "Аналитическая статья команд BI.ZONE DFIR и BI.ZONE Compromise Assessment от 17.12.2026 на сайте BI.ZONE; отдельные цифры (24% промышленности, 32% уязвимых сервисов, 10% атак на облачную инфраструктуру, 20% проектов CA) также опубликованы в новостях BI.ZONE от 16 и 17.12.2026. Данные отражают только клиентские проекты BI.ZONE.",
  "en": {
    "title": "Vulnerable services, AI attacks and other 2026 trends we encountered",
    "tldr": "BI.ZONE DFIR and Compromise Assessment reviewed more than a hundred 2026 projects: average attacker dwell time grew from 42 to 65 days, manufacturing became the most investigated industry for the first time (24%), and vulnerable perimeter services remain the main entry vector (32%). In the second half of the year attacks with AI agents appeared that reached data theft via dev and data platforms within 1-3 days.",
    "summary": "The annual review is based on completed BI.ZONE DFIR and Compromise Assessment projects (more than 100, over a third of them incident investigations, about 850 hosts on average). The first half continued 2024-2025 trends: entry through a vulnerable service or a misconfigured Russian ERP, privilege escalation, access to the domain controller or antivirus console, and ransomware pushed via an antivirus management server task or GPO (34% of cases). In the second half there were more attacks in which the operator worked together with AI agents and targeted CI/CD, secret stores, data and BI platforms; all of them ended in data theft rather than encryption. The report describes three levels of AI involvement and signs of an agentic attack (LLM-style comments in scripts, more than 7,000 similar files in a temp directory, several actions per second, near-instant change of vector). The most frequent attacker was the financially motivated Feral Wolf cluster (16% of investigations); Stray Hyena used ClearWater ransomware for the first time. Reverse SSH became the top persistence channel (22% of cases versus 6% a year earlier), while heavy C2 frameworks such as Mythic and Havoc appeared only as 2025 leftovers - the record gap between foothold and detection was 556 days. In roughly half of incidents the entry point was an asset the security team did not know about, and 21.05% of Compromise Assessment projects turned into investigations.",
    "key_findings": [
      "Average attacker dwell time rose to 65 days (42 days in 2025); restoring core functionality took 5 days and full functionality 20 days.",
      "Manufacturing ranked first by number of projects for the first time (24%); 32% of intrusions began with vulnerable perimeter services (Confluence, SharePoint, GLPI, MikroTik, Redis) and 11% with misconfigured Russian ERP systems.",
      "In the second half BI.ZONE saw AI-agent attacks, including a fully agentic one that took under eight hours from the first request to taking over an automation platform; all such cases ended in data theft.",
      "In 10% of engagements the attack chain passed through CI/CD, container or data platforms or cloud storage; secrets stored in code let attackers move between systems without new vulnerabilities.",
      "Reverse SSH became the main persistence tool (22% of cases), GenieLocker ransomware was delivered via the antivirus management server in 13% of cases, and wiping occurred in 5%.",
      "One in five Compromise Assessment projects started without visible signs of an incident uncovered active or recent compromise."
    ],
    "stats": [
      {
        "value": "65 days",
        "label": "average attacker dwell time in 2026 (42 days in 2025)"
      },
      {
        "value": "24%",
        "label": "share of manufacturing among DFIR and CA projects"
      },
      {
        "value": "32%",
        "label": "of incidents started with a vulnerable perimeter service"
      },
      {
        "value": "556 days",
        "label": "record time from foothold to detection this year"
      }
    ],
    "recommendations": [
      "Maintain continuous inventory of the external perimeter, including shadow IT, test environments and services published temporarily.",
      "Reduce secrets kept in configs, environment variables and code, segment the network and restrict access from perimeter hosts.",
      "Protect the antivirus management console with MFA and non-domain accounts, and monitor new tasks and packages.",
      "Revise incident response plans for AI-speed attacks, automate first response and use on-premises models with manual verification of their conclusions."
    ],
    "why_it_matters": "This is one of the most complete pictures of real compromises in Russia in 2026 from a major DFIR team: it documents the shift from ransomware pushed via antivirus consoles to fast AI-assisted data theft and shows that the weak spots are assets unknown to security teams and secrets in dev infrastructure.",
    "source_note": "Analytical article by the BI.ZONE DFIR and Compromise Assessment teams, 17 Dec 2026, on the BI.ZONE website; some figures (24% manufacturing, 32% vulnerable services, 10% cloud infrastructure attacks, 20% of CA projects) were also published in BI.ZONE news items on 16 and 17 Dec 2026. Data reflect BI.ZONE client projects only."
  }
});
