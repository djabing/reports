RDB.add({
  "id": "2026-11-sekoia-apt29-mobile-watering-holes",
  "vendor": "sekoia",
  "title": "Poisoned Source: APT29 watering holes target mobile devices with n-day exploits",
  "title_ru": "Sekoia: APT29 через «водопои» и компрометацию трекера Plerdy атакует iOS и Android n-day-эксплойтами",
  "url": "https://www.sekoia.com/blog/poisoned-source-apt29-watering-holes-targets-mobile-devices-with-n-day-exploits",
  "pdf_url": "",
  "published": "2026-11-04",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "apt",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "атаки типа watering hole",
    "n-day уязвимости",
    "iOS",
    "Android",
    "цепочка поставок ПО",
    "кража cookie"
  ],
  "sectors": [
    "Оборона",
    "Нефтегаз",
    "Политические партии",
    "Дипломатия"
  ],
  "regions": [
    "Украина",
    "США",
    "Чехия",
    "Болгария",
    "Великобритания"
  ],
  "actors": [
    "APT29"
  ],
  "malware": [
    "UltimateFingerprinter",
    "DarkSword",
    "AndroSnitch"
  ],
  "cves": [
    "CVE-2025-43529",
    "CVE-2024-27834",
    "CVE-2026-20700",
    "CVE-2025-14174",
    "CVE-2025-43510",
    "CVE-2025-43520",
    "CVE-2026-3910",
    "CVE-2025-27038"
  ],
  "ttps": [
    "T1189",
    "T1195",
    "T1557",
    "T1203",
    "T1539",
    "T1082"
  ],
  "tldr": "Sekoia TDR вместе с CERT-UA и Google TAG раскрыла кампанию, которую с умеренной или высокой уверенностью приписывает APT29: внедрённый на взломанные сайты, двойники и в украинский SEO-трекер Plerdy JavaScript снимает 394 параметра отпечатка устройства и отдаёт подходящим iPhone и Android-смартфонам цепочки n-day-эксплойтов для кражи cookie и данных.",
  "summary": "Кампания обнаружена в середине октября 2026 года. Скрипт внедрялся тремя путями: напрямую в шаблоны и JS-библиотеки взломанных сайтов (украинская газодобывающая компания, американская ассоциация химической промышленности, чешское политическое движение, болгарский военный сайт, ресурсы ВСУ), через AiTM-прокси на доменах-двойниках (тематика America250 и отеля рядом с правительственными зданиями Лондона) и через компрометацию трекера a.plerdy.com с 27 августа по 3 сентября 2026 года, который загружали тысячи сайтов. Профилировщик UltimateFingerprinter (2,3 МБ, около 98% мёртвого кода AngularJS — вероятно, против анализа LLM) запускает 61 сборщик и 394 поля, после чего сервер решает, отдавать ли эксплойт. Класс A (iOS 16–17.4) крадёт cookie браузера, класс B (iOS 18.5, набор DarkSword) — сообщения, связку ключей, фото и геолокацию, класс C (Chrome 139–145 на Android) — cookie, историю, пароли и Wi-Fi через AndroSnitch. Все восемь CVE уже исправлены; закрепления нет.",
  "key_findings": [
    "Три вектора доставки: взлом сайтов, AiTM-прокси на доменах-двойниках и компрометация цепочки поставок SEO-трекера Plerdy.",
    "Профилировщик собирает 394 поля через 61 сборщик, а 98% кода — мёртвый AngularJS, вероятно, для затруднения анализа с помощью LLM.",
    "Три цепочки эксплойтов (две для iOS, включая набор DarkSword, и одна для Chrome на Android) используют 8 уже исправленных CVE.",
    "Цели — оборонные, энергетические, политические и дипломатические аудитории в Украине, США, Чехии, Болгарии и Великобритании.",
    "Закрепления на устройстве нет: задача — разовая кража cookie, учётных данных и данных устройства."
  ],
  "stats": [
    {
      "value": "8",
      "label": "исправленных CVE в трёх цепочках эксплойтов"
    },
    {
      "value": "394",
      "label": "поля отпечатка устройства"
    },
    {
      "value": "61",
      "label": "сборщик данных в профилировщике"
    },
    {
      "value": "1 неделя",
      "label": "компрометации трекера Plerdy (27.08–03.09.2026)"
    }
  ],
  "recommendations": [
    "Своевременно обновлять iOS, Android и Chrome: по данным Sekoia, актуальная ОС защищена от всех цепочек кампании.",
    "Владельцам сайтов — контролировать целостность шаблонов и сторонних скриптов (SRI, CSP, мониторинг изменений).",
    "Для групп риска (дипломаты, военные, политики) использовать режимы повышенной защиты мобильных устройств и регулярно завершать веб-сессии."
  ],
  "why_it_matters": "Компрометация популярного трекера даёт атакующим доступ к тысячам сайтов сразу, а использование n-day против мобильных устройств показывает, что отставание с обновлениями телефонов остаётся критичной брешью для групп риска.",
  "source_note": "Блог Sekoia TDR (авторы Amaury Garcon, Felix Aime, Robin Kwiatkowski), 04.11.2026; исследование проведено совместно с CERT-UA и Google TAG. Атрибуция APT29 — умеренная или высокая уверенность по оценке Sekoia. IoC переданы CERT и правоохранительным органам под TLP:AMBER.",
  "en": {
    "tldr": "Sekoia TDR, with CERT-UA and Google TAG, exposed a campaign attributed with moderate to high confidence to APT29: JavaScript injected into compromised sites, look-alike domains and the Ukrainian Plerdy SEO tracker fingerprints 394 device attributes and serves qualifying iPhones and Android phones n-day exploit chains to steal cookies and data.",
    "summary": "The campaign was uncovered in mid-October 2026. The script was injected three ways: directly into templates and JS libraries of compromised sites (a Ukrainian gas producer, a US chemical industry association, a Czech political movement, a Bulgarian military site, Ukrainian army resources), via AiTM proxies on look-alike domains (America250 and a hotel near London government buildings) and via the compromised a.plerdy.com tracker from 27 August to 3 September 2026, loaded by thousands of sites. The UltimateFingerprinter profiler (2.3 MB, about 98% dead AngularJS code, likely to hinder LLM analysis) runs 61 collectors and 394 fields, after which the server decides whether to serve an exploit. Class A (iOS 16 to 17.4) steals browser cookies, class B (iOS 18.5, DarkSword kit) takes messages, Keychain, photos and location, and class C (Chrome 139-145 on Android) steals cookies, history, logins and Wi-Fi passwords via AndroSnitch. All eight CVEs are already patched; no persistence is established.",
    "key_findings": [
      "Three delivery vectors: compromised sites, AiTM proxies on look-alike domains and a supply-chain compromise of the Plerdy SEO tracker.",
      "The profiler collects 394 fields via 61 collectors, and 98% of the code is dead AngularJS, likely to hinder LLM-assisted analysis.",
      "Three exploit chains (two for iOS, including the DarkSword kit, and one for Chrome on Android) use 8 already patched CVEs.",
      "Targets are defence, energy, political and diplomatic audiences in Ukraine, the US, Czechia, Bulgaria and the UK.",
      "There is no on-device persistence: the goal is one-off theft of cookies, credentials and device data."
    ],
    "stats": [
      {
        "value": "8",
        "label": "patched CVEs across three exploit chains"
      },
      {
        "value": "394",
        "label": "device fingerprint fields"
      },
      {
        "value": "61",
        "label": "data collectors in the profiler"
      },
      {
        "value": "1 week",
        "label": "Plerdy tracker compromise (27 Aug to 3 Sep 2026)"
      }
    ],
    "recommendations": [
      "Keep iOS, Android and Chrome up to date: per Sekoia, a current OS is safe from all chains in the campaign.",
      "Site owners should monitor the integrity of templates and third-party scripts (SRI, CSP, change monitoring).",
      "High-risk groups (diplomats, military, politicians) should use enhanced mobile protection modes and regularly terminate web sessions."
    ],
    "why_it_matters": "Compromising a popular tracker gives attackers thousands of sites at once, and the use of n-days against mobile devices shows that lagging phone updates remain a critical gap for high-risk users.",
    "source_note": "Sekoia TDR blog (authors Amaury Garcon, Felix Aime, Robin Kwiatkowski), 4 November 2026; research conducted with CERT-UA and Google TAG. APT29 attribution is Sekoia's moderate-to-high confidence assessment. IoCs were shared with CERTs and law enforcement under TLP:AMBER."
  }
});
