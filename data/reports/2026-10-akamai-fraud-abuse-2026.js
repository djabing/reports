RDB.add({
  "id": "2026-10-akamai-fraud-abuse-2026",
  "vendor": "akamai",
  "title": "AI-Driven Digital Deception: The Fraud and Abuse Report 2026",
  "title_ru": "Цифровой обман на базе ИИ: отчёт Akamai о мошенничестве и злоупотреблениях 2026",
  "url": "https://www.akamai.com/lp/state-of-the-internet/digital-fraud-abuse-report-2026",
  "pdf_url": "",
  "published": "2026-10-29",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "phishing",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "tags": [
    "мошенничество",
    "фишинг",
    "PhaaS",
    "credential stuffing",
    "захват аккаунтов",
    "боты"
  ],
  "sectors": [
    "Технологии",
    "Финансы",
    "Ритейл"
  ],
  "regions": [
    "Глобально",
    "АТР",
    "Латинская Америка"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1566",
    "T1583.001",
    "T1110.004",
    "T1589.002",
    "T1656"
  ],
  "tldr": "В отчёте серии State of the Internet Akamai фиксирует, что в I квартале 2026 года мошеннические схемы впервые обогнали классический фишинг: детекты выросли примерно с 3,2 до 6,4 млн. Срок жизни фишинговых ресурсов сократился с 48 дней (IV кв. 2025) до 22 дней (II кв. 2026), а 26,6% всех попыток входа относились к высокому и критическому риску.",
  "summary": "Akamai описывает сдвиг от кражи учётных данных к мошенничеству: поддельные магазины, ловушки с «вакансиями» в соцсетях и фальшивые порталы мероприятий растут быстрее фишинга, потому что приносят больше денег. Время жизни фишинговой инфраструктуры сократилось более чем вдвое благодаря PhaaS-китам, массовой регистрации доменов и быстрой ротации, что обесценивает статические блок-листы. В фишинге чаще всего имитируют высокотехнологичные компании (41,6%), финансовые организации (18,9%) и торговлю (8,4%). Высокорискованные попытки входа составили 26,6% от всех, причём 40% такого трафика — запросы проверки учётных записей: злоумышленники заранее проверяют, существуют ли адреса, прежде чем запускать credential stuffing. Торговля даёт 41,1% всех попыток входа и страдает от захвата аккаунтов и злоупотреблений бонусными баллами. По регионам доля высокорискованных входов — 36,4% в АТР и 37,8% в Латинской Америке. Akamai подчёркивает роль ИИ и автоматизации в обходе периметровой защиты и злоупотреблении бизнес-логикой и призывает рассматривать мошенничество как общую задачу ИБ, а не только финансовых подразделений.",
  "key_findings": [
    "Мошеннические схемы впервые обогнали фишинг в I квартале 2026 года: детекты выросли примерно вдвое, с ~3,2 до ~6,4 млн.",
    "Срок жизни фишинговых ресурсов сократился с 48 до 22 дней благодаря PhaaS и быстрой ротации доменов.",
    "26,6% попыток входа — высокого или критического риска; 40% из них — проверка существования учётных записей перед credential stuffing.",
    "Торговля — 41,1% всех попыток входа и главная цель захвата аккаунтов и злоупотребления бонусами.",
    "Самая высокая доля рискованных входов — в Латинской Америке (37,8%) и АТР (36,4%)."
  ],
  "stats": [
    {
      "value": "~6,4 млн",
      "label": "детектов мошеннических схем (против ~3,2 млн)"
    },
    {
      "value": "22 дня",
      "label": "срок жизни фишинга во II кв. 2026 (было 48)"
    },
    {
      "value": "26,6%",
      "label": "попыток входа высокого и критического риска"
    },
    {
      "value": "41,6%",
      "label": "фишинга имитирует высокотехнологичные компании"
    }
  ],
  "recommendations": [
    "Обновить защиту от ботов с учётом атак с использованием ИИ и автоматизации.",
    "Анализировать намерения на всём жизненном цикле аккаунта, чтобы ловить медленный credential stuffing и проверку банковских карт.",
    "Рассматривать мошенничество как общую задачу ИБ, фрода и бизнеса, а не только финансовых подразделений.",
    "Ограничивать распространение атак микросегментацией и принципами Zero Trust."
  ],
  "why_it_matters": "Сокращение срока жизни фишинга и рост мошенничества означают, что блок-листы и разовые проверки при входе больше не работают: нужна поведенческая аналитика по всему жизненному циклу аккаунта.",
  "source_note": "Выжимка по пресс-релизу Akamai от 29.10.2026 и странице отчёта; полный текст отчёта распространяется через регистрационную форму и не изучался. Данные по регионам кроме АТР и Латинской Америки в релизе не приводятся.",
  "en": {
    "tldr": "In its State of the Internet report Akamai finds that in Q1 2026 scams overtook traditional phishing for the first time, with detections roughly doubling from about 3.2 to 6.4 million. Phishing lifespans fell from 48 days (Q4 2025) to 22 days (Q2 2026), and 26.6% of all login attempts were high or critical risk.",
    "summary": "Akamai describes a shift from credential theft to fraud: fake shops, social media recruitment traps and spoofed event portals are growing faster than phishing because they pay more. Phishing infrastructure lifespans more than halved thanks to PhaaS kits, bulk domain registration and fast rotation, which undermines static blocklists. The most impersonated sectors in phishing are high technology (41.6%), financial services (18.9%) and commerce (8.4%). High and critical risk logins made up 26.6% of all attempts, and 40% of that traffic was account verification requests: attackers check whether addresses exist before launching credential stuffing. Commerce accounts for 41.1% of all login attempts and suffers from account takeover and loyalty point abuse. By region, the share of risky logins was 36.4% in APAC and 37.8% in Latin America. Akamai highlights AI and automation in bypassing perimeter defences and abusing business logic, and urges treating fraud as a shared security problem rather than a finance-only issue.",
    "key_findings": [
      "Scams overtook phishing for the first time in Q1 2026: detections roughly doubled from about 3.2 to 6.4 million.",
      "Phishing lifespans fell from 48 to 22 days thanks to PhaaS and fast domain rotation.",
      "26.6% of login attempts were high or critical risk; 40% of them were account verification checks ahead of credential stuffing.",
      "Commerce accounts for 41.1% of all login attempts and is the main target of account takeover and loyalty abuse.",
      "The highest share of risky logins was in Latin America (37.8%) and APAC (36.4%)."
    ],
    "stats": [
      {
        "value": "~6.4M",
        "label": "scam detections (up from ~3.2M)"
      },
      {
        "value": "22 days",
        "label": "phishing lifespan in Q2 2026 (was 48)"
      },
      {
        "value": "26.6%",
        "label": "of login attempts high or critical risk"
      },
      {
        "value": "41.6%",
        "label": "of phishing impersonates high-tech companies"
      }
    ],
    "recommendations": [
      "Upgrade bot defences to account for AI-driven and automated attacks.",
      "Analyse intent across the whole account lifecycle to catch slow credential stuffing and card testing.",
      "Treat fraud as a shared problem for security, fraud and business teams, not just finance.",
      "Limit attack spread with microsegmentation and Zero Trust principles."
    ],
    "why_it_matters": "Shorter phishing lifespans and rising scams mean blocklists and one-off login checks no longer work: behavioural analytics across the account lifecycle is required.",
    "source_note": "Summary based on Akamai's press release of 29 Oct 2026 and the report landing page; the full report is gated and was not reviewed. The release gives no regional figures beyond APAC and Latin America."
  }
});
