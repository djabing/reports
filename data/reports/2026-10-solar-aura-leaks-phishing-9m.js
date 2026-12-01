RDB.add({
  "id": "2026-10-solar-aura-leaks-phishing-9m",
  "vendor": "solar",
  "title": "«Солар»: главными жертвами утечек в 2026 году стали транспорт, доставка и туризм",
  "title_ru": "«Солар»: главными жертвами утечек в 2026 году стали транспорт, доставка и туризм",
  "url": "https://rt-solar.ru/events/news/7152/",
  "pdf_url": "",
  "published": "2026-10-27",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "landscape",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "утечки данных",
    "фишинг",
    "ИИ в атаках",
    "статистика"
  ],
  "sectors": [
    "Транспорт",
    "Логистика",
    "Туризм",
    "Финансы"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1583.001",
    "T1566.002",
    "T1567"
  ],
  "tldr": "Solar AURA насчитал 333 утечки данных российских организаций за январь–сентябрь 2026 года (−42%) с 2,11 млрд строк (−19%); почти 80% объёма пришлось на транспорт, доставку и туризм. Число уникальных фишинговых ресурсов выросло на 25%, а доля доменов в зоне .com подскочила с 7% до 51,5% — компания связывает это с генерацией сайтов ИИ.",
  "summary": "Центр мониторинга внешних цифровых угроз Solar AURA представил на SOC Forum аналитику за девять месяцев 2026 года. Утечек — 333 против 573 годом ранее, опубликовано 2,11 млрд строк (2,61 млрд). Пять крупнейших утечек дали 83% объёма, а крупнейшая — половину. Структура резко сменилась: доля госсектора упала с 84% до менее 1% (14,7 млн строк), транспорт и доставка выросли с 5,7% до 53% (1,12 млрд строк), туризм — с 0 до 25% (523,6 млн), финансы — с 0,2% до 8% (170,2 млн); по словам Александра Вураско, это результат нескольких крупных инцидентов, а не массового переключения атакующих. По фишингу: уникальных ресурсов на 25% больше, медианное время блокировки сократилось с 11,5 до 3,5 часа. Доля зоны .com выросла с 7% до 51,5%, .ru снизилась с 19,5% до 13%, растут .cfd, .online и .site; доля доменов с серийными псевдослучайными префиксами — с 25% до 45%. Solar AURA связывает это с ИИ, позволяющим быстрее регистрировать домены и наполнять сайты, а снижение .ru — с ужесточением требований к идентификации клиентов хостинга.",
  "key_findings": [
    "Число утечек за 9 месяцев сократилось на 42% (333 против 573), объём — на 19% (2,11 млрд строк).",
    "Пять крупнейших утечек дали 83% всего объёма; крупнейшая — 50%.",
    "Транспорт, доставка и туризм дали почти 80% слитых строк, доля госсектора упала с 84% до менее 1%.",
    "Уникальных фишинговых ресурсов стало на 25% больше; медианное время блокировки сократилось на 70% — до 3,5 часа.",
    "Доля фишинговых доменов в .com выросла с 7% до 51,5%, а доменов с серийными псевдослучайными префиксами — с 25% до 45%."
  ],
  "stats": [
    {
      "value": "333",
      "label": "утечки за январь–сентябрь 2026 (−42%)"
    },
    {
      "value": "2,11 млрд",
      "label": "строк в утечках (−19%)"
    },
    {
      "value": "+25%",
      "label": "уникальных фишинговых ресурсов"
    },
    {
      "value": "51,5%",
      "label": "фишинговых доменов в зоне .com (было 7%)"
    }
  ],
  "recommendations": [
    "Мониторить регистрацию доменов, имитирующих бренд, в том числе в зонах .com, .cfd, .online и .site, и оперативно блокировать их.",
    "Учитывать серийные псевдослучайные префиксы в доменных именах как признак массовой автоматизированной генерации фишинга.",
    "Компаниям транспорта, доставки и туризма — пересмотреть защиту клиентских баз и контроль доступа подрядчиков."
  ],
  "why_it_matters": "Статистика показывает, что объём утечек определяется единичными крупными инцидентами, а фишинг уже почти полностью автоматизирован ИИ и мигрирует из зоны .ru в международные домены.",
  "source_note": "Выжимка по пресс-релизу ГК «Солар» от 27.10.2026 с аналитикой Solar AURA за январь–сентябрь 2026 года; типы утёкших данных не указаны. Рекомендации сформулированы по выводам релиза.",
  "en": {
    "title": "Solar: transport, delivery and tourism became the main victims of data leaks in 2026",
    "tldr": "Solar AURA counted 333 data leaks from Russian organisations in January-September 2026 (-42%) with 2.11 billion rows (-19%); almost 80% of the volume came from transport, delivery and tourism. Unique phishing resources grew 25%, and the share of .com domains jumped from 7% to 51.5%, which the company links to AI-generated sites.",
    "summary": "Solar AURA, the external digital threat monitoring centre, presented nine-month 2026 analytics at SOC Forum. There were 333 leaks versus 573 a year earlier, with 2.11 billion rows published (2.61 billion). The five largest leaks made up 83% of the volume and the largest one half. The structure changed sharply: government's share fell from 84% to under 1% (14.7 million rows), transport and delivery rose from 5.7% to 53% (1.12 billion rows), tourism from 0 to 25% (523.6 million) and finance from 0.2% to 8% (170.2 million); according to Alexander Vurasko this reflects a few large incidents rather than a mass shift by attackers. On phishing: unique resources rose 25% and the median blocking time fell from 11.5 to 3.5 hours. The .com zone's share rose from 7% to 51.5%, .ru fell from 19.5% to 13%, and .cfd, .online and .site are growing; the share of domains with serial pseudo-random prefixes rose from 25% to 45%. Solar AURA links this to AI, which lets attackers register domains and fill sites faster, and the decline of .ru to stricter identity requirements for hosting customers.",
    "key_findings": [
      "The number of leaks over 9 months fell 42% (333 vs 573) and the volume 19% (2.11 billion rows).",
      "The five largest leaks accounted for 83% of the total volume; the largest alone for 50%.",
      "Transport, delivery and tourism accounted for almost 80% of leaked rows, while government's share fell from 84% to under 1%.",
      "Unique phishing resources rose 25%; median blocking time fell 70% to 3.5 hours.",
      "The share of phishing domains in .com rose from 7% to 51.5%, and of domains with serial pseudo-random prefixes from 25% to 45%."
    ],
    "stats": [
      {
        "value": "333",
        "label": "leaks in Jan-Sep 2026 (-42%)"
      },
      {
        "value": "2.11B",
        "label": "rows leaked (-19%)"
      },
      {
        "value": "+25%",
        "label": "unique phishing resources"
      },
      {
        "value": "51.5%",
        "label": "phishing domains in the .com zone (was 7%)"
      }
    ],
    "recommendations": [
      "Monitor registrations of brand-impersonating domains, including in .com, .cfd, .online and .site, and block them quickly.",
      "Treat serial pseudo-random prefixes in domain names as a sign of mass automated phishing generation.",
      "Transport, delivery and tourism companies should review the protection of customer databases and contractor access controls."
    ],
    "why_it_matters": "The statistics show that leak volume is driven by a few large incidents, while phishing is now almost fully automated with AI and is migrating from the .ru zone to international domains.",
    "source_note": "Summary based on the Solar press release of 27 Oct 2026 with Solar AURA analytics for January-September 2026; leaked data types are not specified. Recommendations are derived from the release's findings."
  }
});
