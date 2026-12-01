RDB.add({
  "id": "2026-11-f6-rathat-android-trojan",
  "vendor": "f6",
  "title": "Живая шляпа: злоумышленники тестируют в России новый Android-троян RatHat с ИИ",
  "title_ru": "Живая шляпа: злоумышленники тестируют в России новый Android-троян RatHat с ИИ",
  "url": "https://www.f6.ru/media-center/press-releases/rathat/",
  "pdf_url": "",
  "published": "2026-11-24",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "mobile",
  "lang": "ru",
  "importance": 2,
  "tier": "case",
  "tags": [
    "банковские трояны",
    "Android",
    "ИИ в разработке ВПО",
    "мошенничество",
    "удалённый доступ"
  ],
  "sectors": [
    "Финансы",
    "Частные пользователи"
  ],
  "regions": [
    "Россия",
    "Беларусь",
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "RatHat"
  ],
  "cves": [],
  "ttps": [
    "T1660",
    "T1655.001",
    "T1626.001",
    "T1513",
    "T1417",
    "T1429",
    "T1512",
    "T1630",
    "T1471"
  ],
  "tldr": "F6 проанализировала Android-троян удалённого доступа RatHat, который через API Gemini адаптируется к языку и прошивке устройства и находит элементы интерфейса банковских приложений. В октябре 2026 года F6 Fraud Protection выявила около 10 заражённых устройств в России и Беларуси — злоумышленники, по оценке компании, тестируют троян на местных клиентах банков.",
  "summary": "RatHat, вероятно созданный китайскоязычными разработчиками (первым его описал Zimperium), с сентября 2026 года распространяется через фишинговые сайты; изученный образец выдавал себя за новое приложение соцсети. Троян обращается к модели gemini-2.5-flash-lite, чтобы подстраиваться под разные языки и прошивки и находить нужные элементы в банковских и системных приложениях. За несколько секунд быстрого переключения окон он получает почти все разрешения — камера, микрофон, экран, — крадёт практически любые данные, подменяет реквизиты при переводе, маскируется под другие приложения (например, Google Chrome) или скрывается с рабочего стола, имеет функции обхода антифрода и может сбросить устройство до заводских настроек, чтобы замести следы. В октябре 2026 года F6 Fraud Protection зафиксировала около 10 скомпрометированных устройств в России и Беларуси. F6 напоминает, что NFCGate дошёл от Европы до российских банков за девять месяцев, а SuperCard — менее чем за месяц.",
  "key_findings": [
    "RatHat использует Gemini через API, чтобы адаптироваться к языку и прошивке и находить элементы интерфейса банковских приложений.",
    "Троян за секунды выдаёт себе широкие разрешения за счёт быстрого переключения окон, почти незаметного для пользователя.",
    "Возможна подмена реквизитов платежа в момент перевода и сброс устройства до заводских настроек для удаления следов.",
    "Около 10 заражённых устройств в России и Беларуси в октябре 2026 года указывают на тестирование троянца на местных банковских клиентах.",
    "Время переноса мобильных банковских угроз из Европы в Россию сокращается: NFCGate — 9 месяцев, SuperCard — менее месяца."
  ],
  "stats": [
    {
      "value": "~10",
      "label": "заражённых устройств в России и Беларуси в октябре 2026"
    },
    {
      "value": "gemini-2.5-flash-lite",
      "label": "модель, вызываемая трояном"
    },
    {
      "value": "<1 мес.",
      "label": "путь SuperCard от Италии до первых атак в России"
    }
  ],
  "recommendations": [
    "Устанавливать приложения только из официальных магазинов и не переходить по ссылкам из SMS, мессенджеров и писем для установки «обновлений».",
    "Не выдавать приложениям доступ к специальным возможностям (Accessibility) без понятной причины; при странном поведении устройства отключить сеть и извлечь SIM-карту.",
    "Банкам — детектировать приложения с доступом к Accessibility, активные (в том числе беспроводные) adb-подключения, средства автоматизации и признаки снижения защищённости устройства, использовать поведенческий антифрод."
  ],
  "why_it_matters": "RatHat — пример того, как генеративный ИИ делает мобильные банковские трояны универсальными для любых стран и прошивок, сокращая время их прихода на российский рынок.",
  "source_note": "Выжимка по пресс-релизу F6 от 24.11.2026; подробный технический разбор — в блоге F6 (/blog/rathat/). Троян ранее описывал Zimperium.",
  "en": {
    "title": "Living hat: attackers test the new AI-powered Android trojan RatHat in Russia",
    "tldr": "F6 analysed RatHat, an Android remote access trojan that uses the Gemini API to adapt to the device's language and firmware and to locate interface elements in banking apps. In October 2026 F6 Fraud Protection detected about 10 infected devices in Russia and Belarus; the company believes the attackers are testing the trojan on local bank customers.",
    "summary": "RatHat, probably built by Chinese-speaking developers (Zimperium first described it), has been spread via phishing sites since September 2026; the analysed sample posed as a new social network app. The trojan calls the gemini-2.5-flash-lite model to adapt to different languages and firmware and to find the right elements in banking and system apps. Within seconds of rapid window switching it grants itself almost all permissions (camera, microphone, screen), steals virtually any data, substitutes payment details during transfers, disguises itself as other apps (for example Google Chrome) or hides from the home screen, has anti-fraud evasion features and can factory-reset the device to cover its tracks. In October 2026 F6 Fraud Protection recorded about 10 compromised devices in Russia and Belarus. F6 notes that NFCGate took nine months to travel from Europe to Russian banks, while SuperCard took less than a month.",
    "key_findings": [
      "RatHat uses Gemini via API to adapt to language and firmware and to locate interface elements in banking apps.",
      "The trojan grants itself broad permissions within seconds through rapid window switching that the user barely notices.",
      "It can substitute payment details during a transfer and factory-reset the device to erase traces.",
      "About 10 infected devices in Russia and Belarus in October 2026 suggest the trojan is being tested on local bank customers.",
      "The time it takes mobile banking threats to move from Europe to Russia is shrinking: NFCGate took 9 months, SuperCard less than a month."
    ],
    "stats": [
      {
        "value": "~10",
        "label": "infected devices in Russia and Belarus in October 2026"
      },
      {
        "value": "gemini-2.5-flash-lite",
        "label": "model called by the trojan"
      },
      {
        "value": "<1 month",
        "label": "SuperCard's path from Italy to first attacks in Russia"
      }
    ],
    "recommendations": [
      "Install apps only from official stores and do not follow links in SMS, messengers or emails to install 'updates'.",
      "Do not grant Accessibility access without a clear reason; if the device behaves strangely, disconnect it from the network and remove the SIM card.",
      "Banks should detect apps with Accessibility access, active (including wireless) adb connections, automation tools and signs of weakened device security, and use behavioural anti-fraud."
    ],
    "why_it_matters": "RatHat shows how generative AI makes mobile banking trojans universal across countries and firmware, shortening the time it takes them to reach the Russian market.",
    "source_note": "Summary based on the F6 press release of 24 Nov 2026; a detailed technical analysis is on the F6 blog (/blog/rathat/). The trojan was previously described by Zimperium."
  }
});
