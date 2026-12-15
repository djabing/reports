RDB.add({
  "id": "2026-12-guardio-softseal-m365-spoofing",
  "vendor": "guardio",
  "title": "SoftSeal: Microsoft 365 Flaw Let Attackers Forge Emails from Major Brands",
  "title_ru": "SoftSeal: через Microsoft 365 рассылали десятки миллионов писем от имени 100+ брендов, проходивших SPF, DMARC и ARC",
  "url": "https://guard.io/labs/softseal---microsoft-365-flaw-let-attackers-forge-emails-from-major-brands",
  "pdf_url": "",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-15",
  "type": "phishing",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "фишинг",
    "спуфинг",
    "Microsoft 365",
    "аутентификация почты",
    "DMARC"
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
  "ttps": [
    "T1566",
    "T1656",
    "T1583.006"
  ],
  "tldr": "Guardio описала кампанию SoftSeal: с октября 2026 года злоумышленники через собственный арендатор Microsoft 365 рассылали письма от имени более 100 брендов (GitHub, Cisco, Accenture, Hilton, American Airlines, UBS и др.), которые проходили SPF, DMARC и ARC. По оценке исследователей, отправлены десятки миллионов писем; Microsoft выпустила внеплановое исправление 6 декабря.",
  "summary": "Атакующий создаёт входящий коннектор типа OnPremises, предназначенный для гибридных организаций с собственными почтовыми серверами, и регистрирует арендованный VPS как «свой» сервер. Exchange помечает поступающую с него почту как внутреннюю (FromEntityHeader: HybridOnPrem) и ретранслирует её через исходящую инфраструктуру Microsoft, сохраняя в конверте чужой домен бренда. В письмо добавляется поддельный заголовок с IP из SPF-записи бренда, из-за чего Enhanced Filtering в Exchange Online Protection ставит spf=pass, а получающая сторона (например, Gmail) видит доверенную инфраструктуру Microsoft и пропускает DMARC. Guardio сообщила о проблеме 9 ноября 2026 года; 6 декабря Microsoft выпустила внеплановое исправление для Defender for Office 365, развернула глобальное правило, при котором такие письма не проходят аутентификацию, и приняла меры против использованных арендаторов. По данным Microsoft, доступа к чужим арендаторам и почтовым ящикам не было. Microsoft называет такую ретрансляцию злоупотреблением функцией и говорит о проверке обоснования для подобных коннекторов, однако Guardio воспроизвела проблему на бесплатных пробных арендаторах без ограничений.",
  "key_findings": [
    "Письма от имени 100+ брендов проходили SPF, DMARC и ARC, хотя у брендов аутентификация почты была настроена корректно.",
    "Ключ атаки — входящий коннектор OnPremises: Exchange считает трафик с VPS злоумышленника внутренним и ретранслирует его с чужим доменом в конверте.",
    "Поддельный заголовок с IP из SPF бренда заставлял Enhanced Filtering выставлять spf=pass.",
    "Кампания шла с октября 2026 года; по оценке Guardio — десятки миллионов писем.",
    "Guardio воспроизвела проблему на бесплатных пробных арендаторах без ограничений, о которых говорит Microsoft."
  ],
  "stats": [
    {
      "value": "100+",
      "label": "брендов, от имени которых рассылались письма"
    },
    {
      "value": "десятки млн",
      "label": "полностью аутентифицированных писем (оценка Guardio)"
    },
    {
      "value": "9.11 → 6.12.2026",
      "label": "от сообщения Microsoft до внепланового исправления"
    }
  ],
  "recommendations": [
    "Не считать прохождение SPF/DMARC доказательством подлинности письма: дополнительно анализировать содержимое и ссылки.",
    "Проверить в своём арендаторе Microsoft 365 входящие коннекторы типа OnPremises и их обоснование.",
    "Обучать сотрудников распознавать фишинг от имени известных сервисов даже при «зелёных» проверках почты."
  ],
  "why_it_matters": "Кампания показала, что при слепой зоне в базовой почтовой инфраструктуре корректная настройка SPF и DMARC у брендов не защищает их клиентов от подделки.",
  "source_note": "Сайт Guardio (guard.io) недоступен из среды; выжимка по публикации The Hacker News от 14.12.2026 с цитатами отчёта Guardio и разъяснениям Microsoft (ADV260002, FAQ по входящим коннекторам).",
  "en": {
    "tldr": "Guardio described the SoftSeal campaign: since October 2026 attackers used their own Microsoft 365 tenant to send email on behalf of more than 100 brands (GitHub, Cisco, Accenture, Hilton, American Airlines, UBS and others) that passed SPF, DMARC and ARC. Researchers estimate tens of millions of emails were sent; Microsoft shipped an out-of-band fix on 6 December.",
    "summary": "The attacker creates an inbound connector of type OnPremises, intended for hybrid organisations with their own mail servers, and registers a rented VPS as 'their' server. Exchange stamps mail from it as internal (FromEntityHeader: HybridOnPrem) and relays it through Microsoft's outbound infrastructure while keeping the brand's domain in the envelope sender. A forged header with an IP copied from the brand's SPF record makes Enhanced Filtering in Exchange Online Protection mark spf=pass, and the receiving side (for example Gmail) sees trusted Microsoft infrastructure and passes DMARC. Guardio reported the issue on 9 November 2026; on 6 December Microsoft shipped an out-of-band fix for Defender for Office 365, deployed a global rule making such messages fail authentication, and acted against the tenants involved. Microsoft says there was no access to other tenants or mailboxes. Microsoft calls such relaying a misuse of the feature and says these connectors require a business justification, but Guardio reproduced the issue on free trial tenants without restrictions.",
    "key_findings": [
      "Emails spoofing 100+ brands passed SPF, DMARC and ARC even though the brands had properly configured email authentication.",
      "The key is an OnPremises inbound connector: Exchange treats traffic from the attacker's VPS as internal and relays it with someone else's domain in the envelope.",
      "A forged header with an IP from the brand's SPF record made Enhanced Filtering set spf=pass.",
      "The campaign ran since October 2026; Guardio estimates tens of millions of emails.",
      "Guardio reproduced the issue on free trial tenants without the restrictions Microsoft describes."
    ],
    "stats": [
      {
        "value": "100+",
        "label": "brands impersonated"
      },
      {
        "value": "tens of millions",
        "label": "fully authenticated emails (Guardio estimate)"
      },
      {
        "value": "9 Nov to 6 Dec 2026",
        "label": "from report to Microsoft to out-of-band fix"
      }
    ],
    "recommendations": [
      "Do not treat passing SPF/DMARC as proof of authenticity: also analyse content and links.",
      "Review OnPremises inbound connectors in your Microsoft 365 tenant and their justification.",
      "Train staff to recognise phishing impersonating well-known services even when mail checks are green."
    ],
    "why_it_matters": "The campaign shows that when core mail infrastructure has a blind spot, brands' correct SPF and DMARC setup does not protect their customers from spoofing.",
    "source_note": "Guardio's site (guard.io) is not reachable from the environment; summary based on The Hacker News report of 14 Dec 2026 quoting Guardio's research and Microsoft's guidance (ADV260002, inbound connector FAQ)."
  }
});
