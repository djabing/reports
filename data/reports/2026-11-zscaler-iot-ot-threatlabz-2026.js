RDB.add({
  "id": "2026-11-zscaler-iot-ot-threatlabz-2026",
  "vendor": "zscaler",
  "title": "ThreatLabz 2026 Report: Routers, Cameras, and Decade-Old Bugs - Inside the 2026 IoT/OT Threat Increase",
  "title_ru": "Zscaler ThreatLabz: угрозы IoT/OT в 2026 году — роутеры, камеры и уязвимости десятилетней давности",
  "url": "https://www.zscaler.com/blogs/security-research/threatlabz-2026-report-routers-cameras-and-decade-old-bugs-inside-2026-iot",
  "pdf_url": "",
  "published": "2026-11-30",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "ics",
  "lang": "en",
  "importance": 2,
  "tier": "key",
  "tags": [
    "IoT",
    "ботнеты",
    "Mirai",
    "видеонаблюдение",
    "n-day уязвимости",
    "годовой отчёт"
  ],
  "sectors": [
    "Промышленность",
    "Технологии",
    "Финансы",
    "Здравоохранение",
    "Энергетика"
  ],
  "regions": [
    "Глобально",
    "Германия",
    "США",
    "Нидерланды"
  ],
  "actors": [],
  "malware": [
    "Mirai",
    "Mozi",
    "Gafgyt",
    "Kaiji",
    "XorDDoS"
  ],
  "cves": [
    "CVE-2017-6884",
    "CVE-2021-36260",
    "CVE-2020-26919",
    "CVE-2018-10561",
    "CVE-2021-35395",
    "CVE-2022-29303",
    "CVE-2013-3307",
    "CVE-2024-58314"
  ],
  "ttps": [
    "T1190",
    "T1059.004",
    "T1110",
    "T1498"
  ],
  "tldr": "Годовой отчёт Zscaler ThreatLabz по IoT/OT (сентябрь 2025 — август 2026): заблокировано более 7,4 млн вредоносных транзакций с участием IoT-устройств, уникальных транзакций с нагрузкой стало на 53,8% больше. Роутеры и камеры дают более 93% атак на конкретные типы устройств, Mirai — 92,9% нагрузок, а Германия впервые обогнала США как главная цель.",
  "summary": "Отчёт построен на журналах IoT-устройств клиентов облака Zscaler (роутеры, IP-камеры, шлюзы, DVR/NVR, NAS, digital signage, контроллеры доступа). Из атак на конкретные устройства 69,7% пришлось на роутеры, 23,9% — на камеры (рост с 10 322 до 154 015 атак, в основном эксплуатация Hikvision CVE-2021-36260), 4,5% — на IoT-шлюзы. 95,4% попыток — внедрение команд; продолжают эксплуатироваться уязвимости 11–13-летней давности (Linksys CVE-2013-3307, Realtek SDK, D-Link). Самая частая уязвимость в трафике — Zyxel CVE-2017-6884 (25,84%). Германия получила 22,5% активности (+78,8%) — во многом из-за кампании против одного химического производителя, которую вели из Сингапура; доля США упала с 54% до 17,7%. Промышленность и технологии вместе дают более 74% атак, при этом резко выросли атаки на здравоохранение (+2043%), энергетику (+1690%) и финансы (+704%).",
  "key_findings": [
    "Заблокировано более 7,4 млн вредоносных IoT-транзакций; рост уникальных транзакций с нагрузкой — 53,8% год к году.",
    "Mirai — 92,9% нагрузок (5,3 млн атак); за ним следуют Mozi, Gafgyt, Kaiji и XorDDoS.",
    "Роутеры — 69,7% атак на устройства, камеры — 23,9%: атаки на камеры выросли в 15 раз, главным образом через Hikvision CVE-2021-36260.",
    "95,4% эксплуатации — внедрение команд; старейшая используемая уязвимость (Linksys CVE-2013-3307) — 13-летней давности, а уязвимость IP-телефонов ATCOM CVE-2024-58314 начали эксплуатировать сразу после публикации PoC.",
    "Германия (22,5%) обогнала США (17,7%, было 54%) из-за целевой кампании против промышленных и химических компаний; промышленность и технологии — более 74% атак."
  ],
  "stats": [
    {
      "value": "7,4 млн+",
      "label": "заблокированных IoT-транзакций с ВПО"
    },
    {
      "value": "92,9%",
      "label": "нагрузок приходится на Mirai"
    },
    {
      "value": "93%+",
      "label": "атак на устройства — роутеры и камеры"
    },
    {
      "value": "95,4%",
      "label": "попыток эксплуатации — внедрение команд"
    }
  ],
  "recommendations": [
    "Вести инвентаризацию устаревших и неподдерживаемых устройств, выводить их из эксплуатации или изолировать, применяя сегментацию и виртуальный патчинг.",
    "Отделить камеры и регистраторы от критичных сегментов сети и закрыть их интерфейсы управления из интернета; сменить слабые пароли.",
    "Подключать команды физической безопасности, отвечающие за видеонаблюдение, к процессам ИБ.",
    "Не доверять идентичности устройств по умолчанию: контролировать трафик между IoT/OT-сегментами и ограничить каждое устройство необходимыми ресурсами."
  ],
  "why_it_matters": "Рост атак на камеры и перенос фокуса на промышленность Европы показывают, что старые, давно исправленные уязвимости IoT остаются массовым входом в сети производств и инфраструктуры.",
  "source_note": "Блог Zscaler ThreatLabz (авторы Viral Gandhi, Chris Brook), 30.11.2026; данные клиентов облака Zscaler за сентябрь 2025 — август 2026, отражают только трафик этих клиентов. Утверждение отчёта о самом резком росте в финансах расходится с его же таблицей (рост в здравоохранении и энергетике выше).",
  "en": {
    "tldr": "Zscaler ThreatLabz's annual IoT/OT report (September 2025 to August 2026): more than 7.4 million malicious IoT transactions blocked, with unique payload transactions up 53.8%. Routers and cameras account for over 93% of device-targeted attacks, Mirai for 92.9% of payloads, and Germany overtook the US as the top target.",
    "summary": "The report draws on IoT device logs from customers of the Zscaler cloud (routers, IP cameras, gateways, DVR/NVR, NAS, digital signage, access controllers). Of device-targeted attacks, 69.7% hit routers, 23.9% cameras (up from 10,322 to 154,015 attacks, mostly Hikvision CVE-2021-36260 exploitation) and 4.5% IoT gateways. 95.4% of attempts were command injection; 11-13-year-old flaws are still exploited (Linksys CVE-2013-3307, Realtek SDK, D-Link). The most frequent flaw in traffic is Zyxel CVE-2017-6884 (25.84%). Germany received 22.5% of activity (+78.8%), largely due to a campaign from Singapore against a single chemical manufacturer; the US share fell from 54% to 17.7%. Manufacturing and technology together exceed 74% of attacks, while attacks on healthcare (+2043%), energy (+1690%) and finance (+704%) surged.",
    "key_findings": [
      "More than 7.4 million malicious IoT transactions blocked; unique payload transactions up 53.8% year over year.",
      "Mirai accounts for 92.9% of payloads (5.3 million attacks), followed by Mozi, Gafgyt, Kaiji and XorDDoS.",
      "Routers make up 69.7% of device attacks and cameras 23.9%: camera attacks grew 15-fold, mainly via Hikvision CVE-2021-36260.",
      "95.4% of exploitation is command injection; the oldest exploited flaw (Linksys CVE-2013-3307) is 13 years old, while the ATCOM IP phone flaw CVE-2024-58314 was weaponised right after a public PoC.",
      "Germany (22.5%) overtook the US (17.7%, down from 54%) because of a targeted campaign against industrial and chemical firms; manufacturing and technology exceed 74% of attacks."
    ],
    "stats": [
      {
        "value": "7.4M+",
        "label": "blocked IoT malware transactions"
      },
      {
        "value": "92.9%",
        "label": "of payloads are Mirai"
      },
      {
        "value": "93%+",
        "label": "of device attacks hit routers and cameras"
      },
      {
        "value": "95.4%",
        "label": "of exploitation attempts are command injection"
      }
    ],
    "recommendations": [
      "Inventory end-of-life and unsupported devices and retire or isolate them, using segmentation and virtual patching.",
      "Separate cameras and recorders from sensitive segments, remove internet exposure of their management interfaces and replace weak passwords.",
      "Bring physical security teams that run video surveillance into security planning.",
      "Do not trust device identity by default: monitor traffic between IoT/OT segments and limit each device to the resources it needs."
    ],
    "why_it_matters": "Surging camera attacks and the shift toward European manufacturing show that old, long-patched IoT flaws remain a mass entry point into industrial and infrastructure networks.",
    "source_note": "Zscaler ThreatLabz blog (authors Viral Gandhi, Chris Brook), 30 November 2026; based on Zscaler cloud customer data for September 2025 to August 2026, so it reflects only those customers' traffic. The report's claim that finance saw the sharpest rise conflicts with its own table (healthcare and energy grew faster)."
  }
});
