RDB.add({
  "id": "2026-11-bizone-nginx2root-russia-exposure",
  "vendor": "bizone",
  "title": "Каждый третий веб‑сервер на nginx в России может быть уязвим для атак",
  "title_ru": "BI.ZONE: каждый третий nginx-сервер в России может быть уязвим к NGINX2Root, первые попытки эксплуатации — через четыре часа после раскрытия",
  "url": "https://bi.zone/news/kazhdyy-tretiy-veb-server-na-nginx-v-rossii-mozhet-byt-uyazvim-dlya-atak/",
  "pdf_url": "",
  "published": "2026-11-20",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "vulnerabilities",
  "lang": "ru",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "веб-серверы",
    "n-day уязвимости",
    "WAF",
    "управление уязвимостями"
  ],
  "sectors": [
    "Кросс-отраслевой",
    "Хостинг"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "По оценке BI.ZONE WAF, каждый третий веб-сервер на nginx в России может быть уязвим к пяти уязвимостям NGINX2Root, раскрытым 18 ноября 2026 года. За первые четыре часа после появления информации BI.ZONE WAF зафиксировал более 30 попыток эксплуатации.",
  "summary": "Пять уязвимостей (CVE-2026-123007, CVE-2026-123633, CVE-2026-123634, CVE-2026-121810, CVE-2026-113425) затрагивают обработку HTTP/2 и HTTP/3, разрешение доменных имён и почтовый прокси nginx; четыре из них — use-after-free, одна — целочисленное переполнение. Каждая оценена в 8,1 по CVSS 3.1 и 9,2 по CVSS 4.0; при успешной эксплуатации возможно удалённое выполнение кода без авторизации с правами рабочего процесса nginx. Публичные эксплойты пока позволяют вызвать отказ в обслуживании, массового удалённого выполнения кода не зафиксировано — для него нужны дополнительные условия в настройках сервера. BI.ZONE подчёркивает, что часть дистрибутивов Linux выпускает исправления без смены номера версии, поэтому проверка версии недостаточна.",
  "key_findings": [
    "До трети веб-серверов на nginx в России, по оценке BI.ZONE WAF, могут быть уязвимы к NGINX2Root.",
    "Более 30 попыток эксплуатации зафиксировано в первые четыре часа после раскрытия.",
    "Пять уязвимостей с оценкой 9,2 по CVSS 4.0 позволяют при определённых настройках выполнить код без авторизации.",
    "Публичные эксплойты пока ограничены отказом в обслуживании; массового RCE не наблюдается."
  ],
  "stats": [
    {
      "value": "1 из 3",
      "label": "nginx-серверов в России потенциально уязвимы"
    },
    {
      "value": "30+",
      "label": "попыток эксплуатации за первые 4 часа"
    },
    {
      "value": "9,2",
      "label": "оценка уязвимостей по CVSS 4.0"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2026-123007",
    "CVE-2026-123633",
    "CVE-2026-123634",
    "CVE-2026-121810",
    "CVE-2026-113425"
  ],
  "ttps": [
    "T1190",
    "T1499.004"
  ],
  "recommendations": [
    "Обновить nginx до версий 1.30.7 (стабильная ветка) или 1.31.9 (основная), проверяя факт исправления, а не только номер версии.",
    "Провести инвентаризацию веб-серверов, включённых модулей (HTTP/2, HTTP/3, почтовый прокси) и доступных из интернета сервисов.",
    "Если обновление невозможно сразу, ограничить доступ к уязвимым компонентам и усилить мониторинг подозрительных запросов."
  ],
  "why_it_matters": "nginx — один из самых распространённых веб-серверов в рунете, и быстрые попытки эксплуатации после раскрытия означают, что окно на установку исправлений измеряется часами.",
  "source_note": "Выжимка по первоисточнику — новости BI.ZONE (20 ноября 2026 года). Оценка доли уязвимых серверов основана на данных BI.ZONE WAF; методика расчёта не раскрывается.",
  "en": {
    "title": "One in three nginx web servers in Russia may be vulnerable to attack",
    "tldr": "BI.ZONE WAF estimates that one in three nginx web servers in Russia may be vulnerable to the five NGINX2Root flaws disclosed on 18 November 2026. In the first four hours after disclosure, BI.ZONE WAF recorded more than 30 exploitation attempts.",
    "summary": "The five vulnerabilities (CVE-2026-123007, CVE-2026-123633, CVE-2026-123634, CVE-2026-121810, CVE-2026-113425) affect nginx HTTP/2 and HTTP/3 handling, domain name resolution and the mail proxy; four are use-after-free bugs and one an integer overflow. Each scores 8.1 on CVSS 3.1 and 9.2 on CVSS 4.0; successful exploitation can allow unauthenticated remote code execution with the privileges of the nginx worker process. Public exploits so far cause denial of service, and no mass remote code execution has been observed, as it requires additional server configuration conditions. BI.ZONE stresses that some Linux distributions ship fixes without changing the version number, so checking the version alone is not enough.",
    "key_findings": [
      "Up to a third of nginx web servers in Russia may be vulnerable to NGINX2Root, according to BI.ZONE WAF.",
      "More than 30 exploitation attempts were recorded in the first four hours after disclosure.",
      "Five vulnerabilities scored 9.2 on CVSS 4.0 can, under certain configurations, allow unauthenticated code execution.",
      "Public exploits are so far limited to denial of service; no mass RCE has been observed."
    ],
    "stats": [
      {
        "value": "1 in 3",
        "label": "nginx servers in Russia potentially vulnerable"
      },
      {
        "value": "30+",
        "label": "exploitation attempts in the first 4 hours"
      },
      {
        "value": "9.2",
        "label": "CVSS 4.0 score of the vulnerabilities"
      }
    ],
    "recommendations": [
      "Update nginx to 1.30.7 (stable) or 1.31.9 (mainline), verifying the fix rather than just the version number.",
      "Inventory web servers, enabled modules (HTTP/2, HTTP/3, mail proxy) and internet-facing services.",
      "If updating immediately is impossible, restrict access to vulnerable components and step up monitoring of suspicious requests."
    ],
    "why_it_matters": "nginx is one of the most widely used web servers on the Russian internet, and rapid exploitation attempts after disclosure mean the patching window is measured in hours.",
    "source_note": "Summary based on the primary source, a BI.ZONE news item (20 November 2026). The estimate of the vulnerable share is based on BI.ZONE WAF data; the methodology is not disclosed."
  }
});
