RDB.add({
  "id": "2026-12-eset-tzrat-android",
  "vendor": "eset",
  "title": "Silent takeover: New Android malware secretly streams screens",
  "title_ru": "ESET: Android-троян TZRat через беспроводную отладку тайно транслирует экран жертвы",
  "url": "https://www.eset.com/blog/en/research/silent-takeover-new-android-malware-secretly-streams-screens/",
  "pdf_url": "",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-02",
  "type": "mobile",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "Android",
    "банковские трояны",
    "RAT",
    "специальные возможности"
  ],
  "sectors": [
    "Финансы",
    "Частные пользователи"
  ],
  "regions": [
    "Румыния",
    "ОАЭ"
  ],
  "actors": [],
  "malware": [
    "TZRat"
  ],
  "cves": [],
  "ttps": [
    "T1636",
    "T1626",
    "T1513",
    "T1417"
  ],
  "tldr": "ESET обнаружила TZRat — финансово мотивированный Android-троян, который через специальные возможности сам включает беспроводную отладку, сопрягается с собственным устройством по ADB и с помощью легитимного scrcpy транслирует экран без уведомлений. Активность замечена в Румынии и ОАЭ.",
  "summary": "TZRat впервые получен 22 сентября 2026 года; варианты развёрнуты в Румынии (26 сентября и 3 октября) и ОАЭ (27 сентября). Троян маскируется под Chrome, просит включить специальные возможности и под фальшивым экраном обновления автоматизирует включение режима разработчика, беспроводной отладки и самосопряжение по коду. Это даёт права shell (UID 2000): выполнение команд, выдачу себе WRITE_SECURE_SETTINGS, постоянный ADB на порту 5555 с туннелем к C&C и скрытую трансляцию экрана. Троян умеет более 100 команд, кейлоггинг и оверлеи. По строкам и панели управления на китайском ESET со средней уверенностью связывает его с китайскоязычной группой; возможна инфраструктурная связь с iOS-цепочкой DarkSword. В Google Play троян не распространялся.",
  "key_findings": [
    "TZRat злоупотребляет Android Debug Bridge: через специальные возможности включает беспроводную отладку и сопрягает устройство само с собой, получая права shell без запросов пользователю.",
    "Экран транслируется оператору через легитимный scrcpy без значка трансляции и диалога согласия.",
    "Для навигации по меню троян содержит фразы на 38 языках, обрабатывает 80+ языковых вариантов диалогов и 12 версий интерфейсов Android.",
    "ADB переводится в постоянный режим на порту 5555 и туннелируется через C&C — доступ сохраняется после смены Wi-Fi и перезагрузки.",
    "Атрибуция — китайскоязычная группа (средняя уверенность); тот же приём самосопряжения используют ToxicPanda 2.0, RatHat, THost9 и RedHook."
  ],
  "stats": [
    {
      "value": "100+",
      "label": "команд поддерживает TZRat"
    },
    {
      "value": "38",
      "label": "языков во встроенном разговорнике для навигации по настройкам"
    },
    {
      "value": "12",
      "label": "версий интерфейса Android покрыто"
    },
    {
      "value": "2",
      "label": "страны с обнаружениями — Румыния и ОАЭ"
    }
  ],
  "recommendations": [
    "Не устанавливать приложения вне официальных магазинов и проверять запросы на доступ к специальным возможностям.",
    "Корпоративным MDM запрещать режим разработчика и беспроводную отладку на управляемых устройствах.",
    "Проверять список сопряжённых устройств в беспроводной отладке (например, запись tz-admin@android)."
  ],
  "why_it_matters": "Самосопряжение по ADB становится массовым приёмом мобильных банковских троянов: оно обходит системные индикаторы трансляции и даёт привилегии, которых раньше добивались только эксплойтами.",
  "source_note": "Исследование ESET Research, опубликованное 01.12.2026 в блоге eset.com. Способ распространения не установлен; гипотеза об использовании ИИ для навигации по интерфейсу авторами не подтверждена.",
  "en": {
    "tldr": "ESET found TZRat, a financially motivated Android trojan that uses Accessibility Services to enable wireless debugging, pairs the device with itself over ADB and silently streams the screen with the legitimate scrcpy tool. Activity was seen in Romania and the UAE.",
    "summary": "TZRat was first received on 22 September 2026; variants were deployed in Romania (26 September and 3 October) and the UAE (27 September). It impersonates Chrome, asks for Accessibility Services and, behind a fake update overlay, automates enabling developer options, wireless debugging and self-pairing via pairing code. This yields shell privileges (UID 2000): command execution, granting itself WRITE_SECURE_SETTINGS, persistent ADB on port 5555 tunnelled to the C&C and covert screen streaming. The trojan supports over 100 commands, keylogging and overlays. Based on Chinese strings and admin panel, ESET attributes it with medium confidence to a Chinese-speaking group and notes a possible infrastructure overlap with the DarkSword iOS exploit chain. It was never on Google Play.",
    "key_findings": [
      "TZRat abuses Android Debug Bridge: via Accessibility it enables wireless debugging and pairs the device with itself, gaining shell privileges without user prompts.",
      "The screen is streamed to the operator via legitimate scrcpy without a cast icon or consent dialog.",
      "To navigate menus it ships phrases in 38 languages, handles 80+ language variants of dialogs and covers 12 Android UI versions.",
      "ADB is switched to always-on mode on port 5555 and tunnelled through the C&C, so access survives Wi-Fi changes and reboots.",
      "Attribution: a Chinese-speaking group (medium confidence); the same self-pairing trick is used by ToxicPanda 2.0, RatHat, THost9 and RedHook."
    ],
    "stats": [
      {
        "value": "100+",
        "label": "commands supported by TZRat"
      },
      {
        "value": "38",
        "label": "languages in the built-in phrasebook for navigating settings"
      },
      {
        "value": "12",
        "label": "Android UI versions covered"
      },
      {
        "value": "2",
        "label": "countries with detections: Romania and the UAE"
      }
    ],
    "recommendations": [
      "Avoid installing apps outside official stores and scrutinise Accessibility Services requests.",
      "Use corporate MDM to block developer mode and wireless debugging on managed devices.",
      "Check paired devices under wireless debugging (for example, a tz-admin@android entry)."
    ],
    "why_it_matters": "ADB self-pairing is becoming a mainstream technique for mobile banking trojans: it bypasses system casting indicators and grants privileges that previously required exploits.",
    "source_note": "ESET Research publication on the eset.com blog, 1 December 2026. The distribution method is unknown; the authors' hypothesis that AI drives UI navigation is unconfirmed."
  }
});
