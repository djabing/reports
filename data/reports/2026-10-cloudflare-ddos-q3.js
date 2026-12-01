RDB.add({
  "id": "2026-10-cloudflare-ddos-q3",
  "vendor": "cloudflare",
  "title": "Cloudflare DDoS Threat Report 2026 Q3: More swarms, fewer giants",
  "title_ru": "Отчёт Cloudflare о DDoS-угрозах за III квартал 2026 года: больше «роёв», меньше гигантов",
  "url": "https://blog.cloudflare.com/ddos-threat-report-2026-q3/",
  "pdf_url": "",
  "published": "2026-10-29",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "landscape",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "DDoS",
    "ботнеты",
    "IoT",
    "Mirai",
    "квартальный обзор"
  ],
  "sectors": [
    "СМИ",
    "Интернет-сервисы",
    "Игорный бизнес",
    "ИТ"
  ],
  "regions": [
    "Глобально",
    "США",
    "Китай",
    "Индонезия",
    "Канада",
    "Израиль"
  ],
  "actors": [],
  "malware": [
    "Mirai",
    "Aisuru",
    "KimWolf",
    "Dysphoria",
    "Evooo1Bot"
  ],
  "cves": [],
  "ttps": [
    "T1498.001",
    "T1498.002",
    "T1499.002",
    "T1584.005"
  ],
  "tldr": "Cloudflare за III квартал 2026 года отразил 18,2 млн DDoS-атак сетевого уровня (атака каждые 0,44 секунды) и 14,4 трлн вредоносных HTTP-запросов. Число гиперобъёмных атак свыше 1 Тбит/с упало с 805 до 251 после ликвидации крупных IoT-ботнетов, зато короткие «залпы» выросли на 208%: 96% атак длились меньше 10 минут.",
  "summary": "26-й выпуск отчёта Cloudforce One охватывает июль–сентябрь 2026 года. Сетевой уровень — 18,2 млн атак, в среднем около 8 226 в час, 272,6 ПБ отфильтрованного трафика; HTTP-уровень — 14,4 трлн запросов и 95,1 ПБ. Ландшафт смещается от редких сверхмощных атак к множеству коротких и слабых: 96% атак завершились быстрее 10 минут, 98% не превышали 1 Гбит/с, что Cloudflare связывает с booter-сервисами DDoS по найму. Гиперобъёмных атак стало на ~69% меньше — вероятно, из-за ликвидации в начале 2026 года ботнетов Aisuru, KimWolf, JackSkid и Mossad, хотя уже появились новые варианты (Dysphoria, Evooo1Bot). При этом трафик, классифицированный как Mirai, в августе достиг 57,23 ПБ — 46,5% байтов сетевого уровня за квартал; самая длинная атака Mirai длилась 49,7 часа. Векторы сместились: CLDAP-флуд упал на 99,5%, DNS-амплификация выросла на 215%, UDP-флуд — на 122% (до 31,31% атак). Самые атакуемые страны — США и Китай, Индонезия вошла в тройку, Канада поднялась с 16-го на 6-е место, Израиль — на 10-е; среди отраслей лидируют СМИ, а «Интернет» поднялся на 6-е место.",
  "key_findings": [
    "Атаки дробятся: 96% длились меньше 10 минут, 98% — меньше 1 Гбит/с, короткие атаки выросли на 208%.",
    "Гиперобъёмных атак свыше 1 Тбит/с стало 251 против 805 кварталом ранее — эффект ликвидации крупных IoT-ботнетов.",
    "IoT-ботнеты остаются ядром угрозы: трафик Mirai — почти половина байтов сетевого уровня, появляются новые варианты.",
    "CLDAP-рефлексия почти исчезла (−99,5%), а DNS-амплификация (+215%) и UDP-флуд (+122%) резко выросли.",
    "Большинство атак заканчивается раньше, чем аналитик успевает отреагировать, поэтому защита должна быть автоматической."
  ],
  "stats": [
    {
      "value": "18,2 млн",
      "label": "DDoS-атак сетевого уровня за квартал"
    },
    {
      "value": "14,4 трлн",
      "label": "вредоносных HTTP-запросов отражено"
    },
    {
      "value": "251",
      "label": "атака свыше 1 Тбит/с (805 во II квартале)"
    },
    {
      "value": "96%",
      "label": "атак короче 10 минут"
    }
  ],
  "recommendations": [
    "Использовать постоянно включённую автоматическую защиту от DDoS: ручное реагирование не успевает за короткими атаками.",
    "Хостинг- и облачным провайдерам, операторам связи — выявлять и блокировать участвующие в ботнетах узлы по фидам угроз.",
    "Учитывать рост DNS-амплификации и UDP-флуда при настройке фильтрации на периметре."
  ],
  "why_it_matters": "Ликвидация крупных ботнетов снизила число рекордных атак, но не объём угрозы: DDoS сместился в сторону массовых коротких «залпов», которые трудно заметить и невозможно отразить вручную.",
  "source_note": "Выжимка по отчёту Cloudflare (Cloudforce One) от 29.10.2026. Пиковая мощность отдельных атак и разбивка по странам-источникам в отчёте не приводятся; базу сравнения для +208% текст описывает неоднозначно.",
  "en": {
    "tldr": "In Q3 2026 Cloudflare mitigated 18.2 million network-layer DDoS attacks (one every 0.44 seconds) and 14.4 trillion malicious HTTP requests. Hyper-volumetric attacks above 1 Tbps fell from 805 to 251 after major IoT botnet takedowns, while short bursts rose 208%: 96% of attacks lasted under 10 minutes.",
    "summary": "The 26th edition of the Cloudforce One report covers July to September 2026. At the network layer there were 18.2 million attacks, about 8,226 per hour, and 272.6 PB of mitigated traffic; at the HTTP layer 14.4 trillion requests and 95.1 PB. The landscape is shifting from rare giant attacks to many short, small ones: 96% ended in under 10 minutes and 98% stayed below 1 Gbps, which Cloudflare links to booter-style DDoS-for-hire services. Hyper-volumetric attacks dropped by about 69%, probably due to the early-2026 takedowns of the Aisuru, KimWolf, JackSkid and Mossad botnets, although new variants (Dysphoria, Evooo1Bot) have appeared. Mirai-classified traffic still peaked at 57.23 PB in August, 46.5% of Q3 network-layer bytes, and the longest Mirai attack lasted 49.7 hours. Vectors shifted: CLDAP floods fell 99.5%, DNS amplification rose 215% and UDP floods 122% (to 31.31% of attacks). The most attacked locations were the US and China, Indonesia entered the top three, Canada rose from 16th to 6th and Israel to 10th; media remained the most attacked industry, with Internet rising to 6th.",
    "key_findings": [
      "Attacks are fragmenting: 96% lasted under 10 minutes, 98% stayed under 1 Gbps, and short attacks rose 208%.",
      "There were 251 hyper-volumetric attacks above 1 Tbps versus 805 in the previous quarter, reflecting the takedown of large IoT botnets.",
      "IoT botnets remain the core threat: Mirai traffic made up nearly half of network-layer bytes and new variants keep emerging.",
      "CLDAP reflection nearly vanished (-99.5%), while DNS amplification (+215%) and UDP floods (+122%) surged.",
      "Most attacks end before an analyst can respond, so protection must be automated."
    ],
    "stats": [
      {
        "value": "18.2M",
        "label": "network-layer DDoS attacks in the quarter"
      },
      {
        "value": "14.4T",
        "label": "malicious HTTP requests mitigated"
      },
      {
        "value": "251",
        "label": "attacks above 1 Tbps (805 in Q2)"
      },
      {
        "value": "96%",
        "label": "of attacks shorter than 10 minutes"
      }
    ],
    "recommendations": [
      "Use always-on automated DDoS protection: manual response cannot keep up with short attacks.",
      "Hosting and cloud providers and network operators should identify and block botnet nodes using threat feeds.",
      "Account for the rise of DNS amplification and UDP floods when tuning edge filtering."
    ],
    "why_it_matters": "Botnet takedowns reduced record-breaking attacks but not the overall threat: DDoS has shifted to mass short bursts that are hard to spot and impossible to stop manually.",
    "source_note": "Summary based on the Cloudflare (Cloudforce One) report of 29 Oct 2026. The report gives no peak attack size or breakdown by source country; the baseline for the +208% figure is described ambiguously."
  }
});
