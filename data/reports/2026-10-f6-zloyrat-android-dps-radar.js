RDB.add({
  "id": "2026-10-f6-zloyrat-android-dps-radar",
  "vendor": "f6",
  "title": "Злое комбо: под видом приложения-радара ДПС и наличия бензина распространяют Android-троян ZloyRAT",
  "title_ru": "F6: Android-троян ZloyRAT распространяют под видом радара ДПС и карты наличия бензина — интерес к данным 60+ приложений",
  "url": "https://www.f6.ru/media-center/press-releases/zloyrat/",
  "pdf_url": "",
  "published": "2026-10-26",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "mobile",
  "lang": "ru",
  "importance": 1,
  "tier": "case",
  "tags": [
    "Android",
    "банковские трояны",
    "социальная инженерия",
    "мессенджеры"
  ],
  "sectors": [
    "Потребители",
    "Финансы",
    "Транспорт и логистика"
  ],
  "regions": [
    "Россия"
  ],
  "tldr": "F6 обнаружила дроппер Android-трояна ZloyRAT под видом приложения «ДПС радар. Топливо онлайн», которое рекламируется в чатах водителей, таксистов и курьеров. Троян крадёт контакты, SMS и push-уведомления, отправляет SMS и USSD-команды и интересуется данными более 60 приложений банков, маркетплейсов, госсервисов и Telegram.",
  "summary": "Сайт на домене .online создан 4 октября 2026 года; на нём же раздаются ещё два дроппера — «GosuVPN» (выдаётся за «государственный» VPN) и «Радар БПЛА» (карта атак беспилотников). Злоумышленники объединили две приманки, использовавшиеся раньше по отдельности: радары ДПС (с осени 2025 года) и наличие топлива на АЗС (с лета 2026 года). При запуске троян запрашивает доступ к SMS, контактам и управлению звонками, показывает поддельную страницу легитимного сайта, может звонить на указанный злоумышленниками номер. ZloyRAT впервые выявлен F6 Threat Intelligence в первой половине 2026 года.",
  "key_findings": [
    "Дроппер маскируется под полезное водителям приложение и распространяется через чаты грузоперевозок, такси, доставки и каршеринга.",
    "На том же домене раздаются ещё два дроппера — «GosuVPN» и «Радар БПЛА».",
    "ZloyRAT перехватывает SMS и push-уведомления, крадёт контакты, отправляет SMS и USSD-команды без ведома жертвы.",
    "Троян нацелен на данные более 60 приложений: банков, финансовых сервисов, маркетплейсов, госсервисов и Telegram."
  ],
  "stats": [
    {
      "value": "60+",
      "label": "приложений в списке интересов трояна"
    },
    {
      "value": "3",
      "label": "приложения-дроппера на одном домене"
    }
  ],
  "actors": [],
  "malware": [
    "ZloyRAT"
  ],
  "cves": [],
  "ttps": [
    "T1660",
    "T1636.004",
    "T1636.003",
    "T1517",
    "T1582",
    "T1655.001"
  ],
  "recommendations": [
    "Устанавливать приложения только из официальных магазинов и запретить установку из неизвестных источников.",
    "Не выдавать приложениям доступ к SMS, контактам и звонкам без понятной необходимости.",
    "При установке подозрительного APK — удалить его, проверить разрешения и устройство антивирусом, сменить пароли с другого устройства и проверить банковские операции."
  ],
  "why_it_matters": "Кейс показывает, как злоумышленники быстро превращают актуальные бытовые темы (дефицит топлива, атаки БПЛА, блокировки) в приманки для банковских троянов, нацеленных на массовую аудиторию водителей и курьеров.",
  "source_note": "Выжимка по пресс-релизу F6 (26.10.2026). Число заражённых устройств и образцов в публикации не приводится.",
  "en": {
    "title": "Evil combo: the ZloyRAT Android trojan spreads disguised as a traffic police radar and fuel availability app",
    "tldr": "F6 found a dropper for the ZloyRAT Android trojan disguised as a 'traffic police radar and fuel online' app advertised in chats for drivers, taxi drivers and couriers. The trojan steals contacts, SMS and push notifications, sends SMS and USSD commands and targets data from more than 60 banking, marketplace, government service and Telegram apps.",
    "summary": "The site on a .online domain was created on 4 October 2026; it also distributes two other droppers, 'GosuVPN' (posing as a 'state' VPN) and 'UAV Radar' (a drone attack map). The attackers combined two lures previously used separately: traffic police radars (since autumn 2025) and fuel availability at petrol stations (since summer 2026). On launch the trojan requests access to SMS, contacts and call management, shows a fake page of a legitimate site and can call a number set by the attackers. ZloyRAT was first identified by F6 Threat Intelligence in the first half of 2026.",
    "key_findings": [
      "The dropper poses as a useful app for drivers and spreads via freight, taxi, delivery and car-sharing chats.",
      "The same domain distributes two more droppers, 'GosuVPN' and 'UAV Radar'.",
      "ZloyRAT intercepts SMS and push notifications, steals contacts and sends SMS and USSD commands without the victim's knowledge.",
      "The trojan targets data from more than 60 apps: banks, financial services, marketplaces, government services and Telegram."
    ],
    "stats": [
      {
        "value": "60+",
        "label": "apps on the trojan's target list"
      },
      {
        "value": "3",
        "label": "dropper apps on a single domain"
      }
    ],
    "recommendations": [
      "Install apps only from official stores and block installation from unknown sources.",
      "Do not grant apps access to SMS, contacts and calls without a clear need.",
      "If a suspicious APK was installed, remove it, review permissions, scan the device, change passwords from another device and check bank transactions."
    ],
    "why_it_matters": "The case shows how attackers quickly turn topical everyday issues (fuel shortages, drone attacks, blocking) into lures for banking trojans aimed at a mass audience of drivers and couriers.",
    "source_note": "Summary based on the F6 press release (26 October 2026). The release gives no counts of infected devices or samples."
  }
});
