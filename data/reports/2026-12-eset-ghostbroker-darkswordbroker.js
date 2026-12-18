RDB.add({
  "id": "2026-12-eset-ghostbroker-darkswordbroker",
  "vendor": "eset",
  "title": "Trading in trouble: GhostBroker roots Android devices while DarkSwordBroker targets iOS",
  "title_ru": "ESET: мошенническая криптоплатформа AuroraEx раздаёт GhostBroker с root-эксплойтами для Android и iOS-стилер DarkSwordBroker",
  "url": "https://www.eset.com/blog/en/research/trading-trouble-ghostbroker-roots-android-devices-darkswordbroker-targets-ios/",
  "pdf_url": "",
  "published": "2026-12-17",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "mobile",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "мобильные угрозы",
    "Android",
    "iOS",
    "инвестиционное мошенничество",
    "криптокошельки",
    "повышение привилегий",
    "удалённый доступ"
  ],
  "sectors": [
    "Частные пользователи",
    "Криптовалюта"
  ],
  "regions": [
    "Глобально",
    "Китай"
  ],
  "actors": [],
  "malware": [
    "GhostBroker",
    "DarkSwordBroker"
  ],
  "cves": [
    "CVE-2026-43499",
    "CVE-2026-43284",
    "CVE-2025-43520"
  ],
  "ttps": [
    "T1404",
    "T1626.001",
    "T1629.001",
    "T1453",
    "T1513",
    "T1417.002",
    "T1655",
    "T1634.001",
    "T1409",
    "T1646"
  ],
  "tldr": "ESET обнаружила два ранее неизвестных семейства мобильного ВПО, которые с конца октября 2026 года распространяет сайт мошеннической инвестиционной платформы AuroraEx. Android-троян GhostBroker получает root через уязвимости ядра GhostLock и Dirty Frag и даёт операторам удалённое управление, а iOS-приложение DarkSwordBroker под видом VPN крадёт данные Keychain и более 150 криптокошельков.",
  "summary": "AuroraEx работает как минимум с мая 2025 года, требует инвайт-код и принимает USDT в сети TRON; ESET считает её частью схемы «разделки свиней» с признаками exit-скама. В октябре 2026 года операторы объявили о закрытии веб-версии и потребовали установить приложения. GhostBroker содержит 133 профиля эксплойтов для устройств Pixel, Samsung, Xiaomi, vivo, OPPO, OnePlus и других и использует CVE-2026-43499 (GhostLock) — по данным ESET, это первое ВПО для Android, эксплуатирующее GhostLock в реальных атаках — и CVE-2026-43284 (Dirty Frag); обе исправлены в патче Android от 5 ноября 2026 года. Получив временный root, троян включает себе службу специальных возможностей, права администратора устройства и запись экрана, транслирует экран через scrcpy и принимает команды через модифицированный vitRemote. DarkSwordBroker (приложение AuraTunnel) ставится через сайдлоадинг; на iOS 17.0–18.7.1 и 26.0–26.0.1 он использует уязвимость ядра из цепочки DarkSword (CVE-2025-43520), на более новых версиях — публичный PoC обхода песочницы, крадёт Keychain, Apple Notes и контейнеры более 150 кошельков. Инфраструктура размещена в Сингапуре; число жертв неизвестно.",
  "key_findings": [
    "GhostBroker — первое публично описанное ВПО для Android, эксплуатирующее GhostLock (CVE-2026-43499) в реальных атаках; вторая уязвимость — Dirty Frag (CVE-2026-43284).",
    "Root-доступ позволяет трояну без участия пользователя включить службу специальных возможностей, права администратора и захват экрана.",
    "DarkSwordBroker маскируется под рабочий VPN AuraTunnel и выбирает один из трёх путей выполнения в зависимости от модели и версии iOS.",
    "Цель iOS-компонента — кража Keychain, заметок и данных более 150 криптокошельков, включая сид-фразы и приватные ключи.",
    "Платформа работает с 2025 года; ESET видит признаки «разделки свиней» и ориентацию сначала на китайскоязычных пользователей."
  ],
  "stats": [
    {
      "value": "133",
      "label": "профиля эксплойтов для разных Android-устройств в GhostBroker"
    },
    {
      "value": ">150",
      "label": "криптокошельков, данные которых крадёт DarkSwordBroker"
    },
    {
      "value": "5 ноября 2026",
      "label": "уровень патча Android, закрывающий обе уязвимости ядра"
    },
    {
      "value": "15 минут",
      "label": "интервал повторной попытки получить root после перезагрузки"
    }
  ],
  "recommendations": [
    "Установить обновления Android с уровнем патча не ниже 5 ноября 2026 года и актуальные версии iOS.",
    "Не устанавливать приложения из-за пределов официальных магазинов и не пользоваться сайдлоадингом по просьбе «службы поддержки».",
    "Пострадавшим — сменить пароли с доверенного устройства и перевести криптоактивы в новый кошелёк.",
    "С осторожностью относиться к инвестплатформам с инвайт-кодами и давлением на быстрые депозиты."
  ],
  "why_it_matters": "Инвестиционное мошенничество перешло от социальной инженерии к полноценным мобильным эксплойтам: свежие уязвимости ядра Android и цепочки iOS-эксплойтов используются против частных инвесторов, а не только в шпионских операциях.",
  "source_note": "Исследование ESET Research (Lukas Stefanko, Lukáš Kolaja) от 17.12.2026 на сайте ESET; IoC в репозитории eset/malware-ioc. Связь с «разделкой свиней» — оценка ESET.",
  "en": {
    "tldr": "ESET found two previously unknown mobile malware families distributed since late October 2026 from the website of AuroraEx, a fraudulent investment platform. The Android trojan GhostBroker gains root via the GhostLock and Dirty Frag kernel flaws and gives operators remote control, while the iOS app DarkSwordBroker, posing as a VPN, steals Keychain data and data from over 150 crypto wallets.",
    "summary": "AuroraEx has operated since at least May 2025, requires an invitation code and takes USDT on TRON; ESET considers it part of a pig-butchering scheme with exit-scam signs. In October 2026 the operators announced the web version would close and pushed users to install the apps. GhostBroker carries 133 exploit profiles for Pixel, Samsung, Xiaomi, vivo, OPPO, OnePlus and other devices and uses CVE-2026-43499 (GhostLock), which ESET says makes it the first Android malware exploiting GhostLock in the wild, and CVE-2026-43284 (Dirty Frag); both are fixed in the 5 November 2026 Android patch level. With temporary root it silently grants itself accessibility, device-admin and screen-capture rights, mirrors the screen with scrcpy and takes commands through a modified vitRemote. DarkSwordBroker (the AuraTunnel app) is sideloaded; on iOS 17.0-18.7.1 and 26.0-26.0.1 it uses a kernel flaw from the DarkSword chain (CVE-2025-43520), on newer versions a public sandbox-escape PoC, and it steals Keychain, Apple Notes and the containers of over 150 wallets. The infrastructure is in Singapore; the number of victims is unknown.",
    "key_findings": [
      "GhostBroker is the first publicly documented Android malware exploiting GhostLock (CVE-2026-43499) in the wild; the second flaw is Dirty Frag (CVE-2026-43284).",
      "Root lets the trojan enable accessibility, device-admin and screen-capture rights without user interaction.",
      "DarkSwordBroker poses as a working VPN, AuraTunnel, and picks one of three execution paths depending on device model and iOS version.",
      "The iOS component aims to steal Keychain, notes and data from over 150 crypto wallets, including seed phrases and private keys.",
      "The platform has operated since 2025; ESET sees pig-butchering traits and an early focus on Chinese-speaking users."
    ],
    "stats": [
      {
        "value": "133",
        "label": "exploit profiles for different Android devices in GhostBroker"
      },
      {
        "value": ">150",
        "label": "crypto wallets whose data DarkSwordBroker steals"
      },
      {
        "value": "5 Nov 2026",
        "label": "Android patch level that fixes both kernel flaws"
      },
      {
        "value": "15 minutes",
        "label": "interval for re-attempting root after a reboot"
      }
    ],
    "recommendations": [
      "Install Android updates with a patch level of at least 5 November 2026 and current iOS versions.",
      "Do not install apps from outside official stores or sideload at the request of 'customer support'.",
      "Victims should change passwords from a trusted device and move crypto assets to a new wallet.",
      "Be wary of investment platforms that require invitation codes and push for quick deposits."
    ],
    "why_it_matters": "Investment fraud has moved from social engineering to full mobile exploitation: fresh Android kernel flaws and iOS exploit chains are being used against retail investors, not only in espionage operations.",
    "source_note": "ESET Research blog post (Lukas Stefanko, Lukáš Kolaja), 17 Dec 2026; IoCs in the eset/malware-ioc repository. The pig-butchering link is ESET's assessment."
  }
});
