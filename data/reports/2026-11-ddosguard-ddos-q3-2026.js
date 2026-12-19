RDB.add({
  "id": "2026-11-ddosguard-ddos-q3-2026",
  "vendor": "ddosguard",
  "title": "Собрали собственную статистику по DDoS-атакам за III квартал, проанализировав более 1 млн инцидентов",
  "title_ru": "DDoS-Guard: статистика DDoS-атак за III квартал 2026 года — атака на 1,06 млрд запросов, 914 тыс. L7-атак и всплеск L3–L4 в сентябре",
  "url": "https://habr.com/ru/companies/ddosguard/articles/1102642/",
  "pdf_url": "",
  "published": "2026-11-02",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "landscape",
  "lang": "ru",
  "importance": 1,
  "tier": "analytics",
  "tags": ["DDoS", "ботнеты", "квартальный обзор", "атаки L7"],
  "sectors": ["Образование", "ИТ и телеком", "Развлечения"],
  "regions": ["Россия"],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": ["T1498", "T1499.002", "T1499.003"],
  "tldr": "DDoS-Guard проанализировала более миллиона инцидентов, отражённых в III квартале 2026 года: крупнейшая атака превысила 1,05 млрд запросов (втрое больше максимума II квартала), пиковая интенсивность — 681 330 запросов в секунду, атак уровня L7 — более 914 тыс. Среднее число атак выросло на 60% к I кварталу, а в сентябре атаки L3–L4 подскочили на 160% к августу.",
  "summary": "Квартальная статистика DDoS-Guard основана на более чем миллионе инцидентов, отражённых инфраструктурой компании в июле–сентябре 2026 года. Крупнейшая атака квартала насчитывала 1 058 829 676 запросов — втрое больше самой мощной атаки II квартала и вдвое больше рекорда I квартала; пиковая интенсивность достигла 681 330 запросов в секунду (+50% к предыдущему периоду), а медианное число запросов в одной атаке выросло почти на 50%. Всего отражено более 914 тыс. атак прикладного уровня (L7) — чуть ниже рекорда II квартала, но среднее количество атак на 60% выше, чем в I квартале. В сентябре число атак на сетевом и транспортном уровнях (L3–L4) выросло на 160% к августу, а общее число инцидентов в сентябре на 20% превысило июль и август вместе взятые. Сильнее всего выросли атаки на сайты поиска работы и образовательные порталы (почти +200%), развлекательные ресурсы (+46%) и ИТ-порталы (+42%). Рост компания связывает с активностью крупных ботнетов, распространением уязвимых подключённых устройств и ИИ-инструментами, автоматизирующими их поиск и компрометацию; бизнесу советуют учитывать рост нагрузки как постоянный фактор риска.",
  "key_findings": [
    "Крупнейшая атака квартала — более 1,05 млрд запросов, втрое больше максимума II квартала и вдвое больше рекорда I квартала.",
    "Пиковая интенсивность выросла на 50% — до 681 330 запросов в секунду; медианный объём атаки вырос почти на 50%.",
    "За квартал отражено более 914 тыс. L7-атак; среднее число атак на 60% выше, чем в I квартале.",
    "В сентябре атаки L3–L4 выросли на 160% к августу, а общее число инцидентов превысило июль и август вместе взятые на 20%.",
    "Наибольший рост — у сайтов поиска работы и образовательных порталов (почти +200%), развлекательных ресурсов (+46%) и ИТ-порталов (+42%)."
  ],
  "stats": [
    { "value": "1,06 млрд", "label": "запросов в крупнейшей атаке квартала" },
    { "value": "681 330", "label": "запросов в секунду — пиковая интенсивность (+50%)" },
    { "value": "914 тыс.+", "label": "атак уровня L7 за июль–сентябрь" },
    { "value": "+160%", "label": "рост атак L3–L4 в сентябре к августу" }
  ],
  "recommendations": [
    "Планировать защиту от DDoS как постоянную нагрузку, а не только на случай единичных рекордных атак: растут типичные, а не только пиковые характеристики.",
    "Образовательным, кадровым и развлекательным ресурсам учитывать резкий рост атак на эти категории сайтов при выборе защиты.",
    "Закладывать в защиту как прикладной уровень (L7), так и сетевой и транспортный (L3–L4), где возможны резкие всплески."
  ],
  "why_it_matters": "Данные одного из крупных российских провайдеров защиты от DDoS дополняют годовые итоги других компаний и показывают рост не только рекордных, но и типичных параметров атак, а также смещение интереса атакующих на образование, поиск работы и развлечения.",
  "source_note": "Выжимка по блогу DDoS-Guard на Хабре (02.11.2026) и пресс-релизу на Content-Review.com (15.11.2026); полная аналитика на сайте ddos-guard.ru недоступна из среды запуска. Подробная методика (определения, критерии классификации), данные по странам и длительности атак в доступных материалах не приводятся. Данные отражают только клиентов DDoS-Guard. Рекомендации сформулированы порталом на основе выводов компании.",
  "en": {
    "title": "DDoS-Guard: own DDoS statistics for Q3 2026 based on more than 1 million incidents",
    "tldr": "DDoS-Guard analysed more than a million incidents mitigated in Q3 2026: the largest attack exceeded 1.05 billion requests (three times the Q2 maximum), peak intensity reached 681,330 requests per second, and there were more than 914,000 L7 attacks. The average number of attacks was 60% above Q1, and in September L3-L4 attacks jumped 160% on August.",
    "summary": "DDoS-Guard's quarterly statistics are based on more than a million incidents mitigated by the company's infrastructure in July-September 2026. The largest attack of the quarter comprised 1,058,829,676 requests - three times the most powerful attack of Q2 and twice the Q1 record; peak intensity reached 681,330 requests per second (+50% on the previous period), and the median number of requests per attack grew by almost 50%. In total, more than 914,000 application-layer (L7) attacks were mitigated - slightly below the Q2 record, but the average number of attacks was 60% higher than in Q1. In September, network and transport layer (L3-L4) attacks rose 160% on August, and the total number of incidents in September was 20% higher than July and August combined. The strongest growth was in attacks on job search sites and education portals (almost +200%), entertainment resources (+46%) and IT portals (+42%). The company attributes the growth to large botnet activity, the spread of vulnerable connected devices and AI tools that automate finding and compromising them; it advises businesses to treat rising load as a permanent risk factor.",
    "key_findings": [
      "The largest attack of the quarter exceeded 1.05 billion requests, three times the Q2 maximum and twice the Q1 record.",
      "Peak intensity grew 50% to 681,330 requests per second; median attack volume rose by almost 50%.",
      "More than 914,000 L7 attacks were mitigated in the quarter; the average number of attacks was 60% above Q1.",
      "In September L3-L4 attacks rose 160% on August, and total incidents exceeded July and August combined by 20%.",
      "The strongest growth was for job search sites and education portals (almost +200%), entertainment resources (+46%) and IT portals (+42%)."
    ],
    "stats": [
      { "value": "1.06B", "label": "requests in the largest attack of the quarter" },
      { "value": "681,330", "label": "requests per second - peak intensity (+50%)" },
      { "value": "914K+", "label": "L7 attacks in July-September" },
      { "value": "+160%", "label": "growth in L3-L4 attacks in September vs August" }
    ],
    "recommendations": [
      "Plan DDoS protection for a constant load, not just for one-off record attacks: typical, not only peak, attack parameters are growing.",
      "Education, recruitment and entertainment resources should factor in the sharp growth of attacks on these site categories when choosing protection.",
      "Cover both the application layer (L7) and the network and transport layers (L3-L4), where sharp spikes are possible."
    ],
    "why_it_matters": "Data from one of the large Russian DDoS protection providers complements other companies' annual results and shows growth not only in record but also in typical attack parameters, plus a shift of attacker interest to education, job search and entertainment.",
    "source_note": "Summary based on DDoS-Guard's Habr blog (2 November 2026) and a press release on Content-Review.com (15 November 2026); the full analytics on ddos-guard.ru was not reachable from the run environment. Detailed methodology (definitions, classification criteria), country and duration data are not given in the available materials. Data reflects DDoS-Guard customers only. Recommendations were drawn up by the portal from the company's conclusions."
  }
});
