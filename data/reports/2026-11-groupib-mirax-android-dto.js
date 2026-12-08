RDB.add({
  "id": "2026-11-groupib-mirax-android-dto",
  "vendor": "groupib",
  "title": "From Streaming to Stealing: Mirax and the Rise of Server-side Android Device Takeover in META",
  "title_ru": "Group-IB: Android-троян Mirax — захват устройств клиентов банков Ближнего Востока, Турции и Африки",
  "url": "https://www.group-ib.com/blog/mirax-android-device-takeover-rat/",
  "pdf_url": null,
  "published": "2026-11-05",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "mobile",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "банковские трояны",
    "Android",
    "захват устройства",
    "MaaS",
    "резидентные прокси"
  ],
  "sectors": [
    "Финансы",
    "Частные пользователи"
  ],
  "regions": [
    "Ближний Восток",
    "Африка",
    "Индия"
  ],
  "actors": [],
  "malware": [
    "Mirax"
  ],
  "cves": [],
  "ttps": [
    "T1453",
    "T1417.001",
    "T1417.002",
    "T1636.004",
    "T1517",
    "T1663",
    "T1624.001",
    "T1628.001"
  ],
  "tldr": "Group-IB описала Android-троян Mirax для захвата устройств (DTO): с марта по сентябрь 2026 года им заражены тысячи телефонов клиентов розничных банков в регионе META. Оператор управляет банковской сессией жертвы прямо с её устройства и переводит деньги на счета дропов за рубежом; ущерб оценивается в миллионы долларов.",
  "summary": "Приманка — малоизвестное бесплатное приложение для просмотра видео в Google Play, реклама которого ведёт на дроппер вне магазина (например, «Tiktok 18+»). Полезная нагрузка выдаёт себя за «Google Play Services» с кириллическим гомоглифом в названии и вынуждает выдать права Accessibility Service. Возможности: удалённое управление через Accessibility и VNC, кейлоггинг, перехват SMS и уведомлений, HTML-оверлеи для банковских, криптовалютных, почтовых и соцсетевых приложений, захват PIN/пароля/графического ключа экрана блокировки для автоматической разблокировки, модуль SOCKS5-прокси (с февраля 2026 года), защита от удаления и чёрные полноэкранные оверлеи для сокрытия действий. C2 — два WebSocket-канала (команды и эксфильтрация) с резервным HTTP long-poll и DoH; шаблоны оверлеев и список целей (20+ пакетов, в основном банки и кошельки региона META и несколько криптобирж) приходят с сервера, поэтому статический анализ APK показывает лишь часть функций. Mirax продаётся как MaaS на русскоязычных форумах с декабря 2025 года разработчиком «MiraxBot», только проверенным аффилиатам.",
  "key_findings": [
    "Тысячи заражённых устройств клиентов банков META с марта по сентябрь 2026 года, всплески — в праздники Ид и в конце июля; кампания продолжается.",
    "Мошенничество выполняется в собственной банковской сессии жертвы, что обходит антифрод на основе отпечатка устройства.",
    "Троян захватывает код экрана блокировки и может разблокировать телефон без участия владельца.",
    "Логика атак (оверлеи и список целей) доставляется с сервера под каждое устройство — статический анализ APK недооценивает угрозу.",
    "Mirax распространяется по модели MaaS на русскоязычных форумах с декабря 2025 года и с февраля 2026 года превращает телефоны жертв в резидентные прокси."
  ],
  "stats": [
    {
      "value": "тысячи",
      "label": "заражённых устройств клиентов банков"
    },
    {
      "value": "20+",
      "label": "целевых банковских и криптоприложений"
    },
    {
      "value": "мар.–сент. 2026",
      "label": "период наблюдения кампании"
    },
    {
      "value": "~73",
      "label": "команды C2, выявленные в анализе"
    }
  ],
  "recommendations": [
    "Банкам — ставить затронутые устройства на усиленный мониторинг и задерживать транзакции при признаках удалённого управления или демонстрации экрана.",
    "Связываться с клиентами с заражёнными устройствами и помогать удалить вредоносное приложение; обмениваться индикаторами с другими банками и магазинами приложений.",
    "Пользователям — считать запрос Accessibility Service от приложения, не предназначенного для специальных возможностей, признаком угрозы и не устанавливать приложения по рекламным ссылкам."
  ],
  "why_it_matters": "Серверная модель захвата устройств делает мошенничество неотличимым от действий законного клиента и показывает, куда движутся банковские трояны.",
  "source_note": "Блог Group-IB Fraud Protection (Daria Storozheva, Andrei Loshchev, Bruno Bijelić), 05.11.2026. Оценка ущерба — нижняя граница по подтверждённым случаям; сопоставление ATT&CK в отчёте дано изображениями, ID приведены по описанным техникам.",
  "en": {
    "tldr": "Group-IB describes Mirax, an Android device takeover (DTO) trojan that infected thousands of retail banking customers' phones in the META region between March and September 2026. The operator drives the victim's banking session from their own device and transfers money to mule accounts abroad; losses are estimated in the millions of dollars.",
    "summary": "The lure is a little-known free video streaming app on Google Play whose ads lead to an off-store dropper (for example \"Tiktok 18+\"). The payload poses as \"Google Play Services\" with a Cyrillic homoglyph in the name and coerces victims into granting Accessibility Service. Capabilities: remote control via Accessibility and VNC, keylogging, SMS and notification interception, HTML overlays for banking, crypto, email and social apps, capture of the lock-screen PIN/password/pattern for unattended unlocking, a SOCKS5 proxy module (since February 2026), anti-removal protections and black full-screen overlays to hide activity. C2 uses two WebSocket channels (commands and exfiltration) with an HTTP long-poll fallback and DoH; overlay templates and the target list (20+ packages, mostly META banks and wallets plus a few crypto exchanges) are pushed from the server, so static APK analysis reveals only part of the capability. Mirax has been sold as MaaS on Russian-language forums since December 2025 by the developer \"MiraxBot\", only to vetted affiliates.",
    "key_findings": [
      "Thousands of infected devices of META banking customers from March to September 2026, spiking during Eid holidays and at the end of July; the campaign is ongoing.",
      "Fraud is executed in the victim's own banking session, bypassing device-fingerprint-based anti-fraud.",
      "The trojan captures the lock-screen code and can unlock the phone without the owner.",
      "Attack logic (overlays and target list) is delivered per device from the server, so static APK analysis underestimates the threat.",
      "Mirax has been sold as MaaS on Russian-language forums since December 2025 and since February 2026 turns victims' phones into residential proxies."
    ],
    "stats": [
      {
        "value": "thousands",
        "label": "of infected banking customer devices"
      },
      {
        "value": "20+",
        "label": "targeted banking and crypto apps"
      },
      {
        "value": "Mar-Sep 2026",
        "label": "campaign observation window"
      },
      {
        "value": "~73",
        "label": "C2 commands identified in analysis"
      }
    ],
    "recommendations": [
      "Banks should place affected devices on enhanced monitoring and hold transactions showing remote-control or screen-sharing indicators.",
      "Contact customers with infected devices to help remove the app, and share indicators with other banks and app-store abuse teams.",
      "Users should treat an Accessibility Service request from a non-accessibility app as a red flag and avoid installing apps from ad links."
    ],
    "why_it_matters": "The server-side device takeover model makes fraud indistinguishable from the legitimate customer's actions and shows where banking trojans are heading.",
    "source_note": "Group-IB Fraud Protection blog (Daria Storozheva, Andrei Loshchev, Bruno Bijelic), 5 November 2026. The loss estimate is a floor based on confirmed cases; the report's ATT&CK mapping is published as images, so IDs here reflect the described techniques."
  }
});
