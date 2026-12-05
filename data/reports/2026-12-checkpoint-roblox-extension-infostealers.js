RDB.add({
  "id": "2026-12-checkpoint-roblox-extension-infostealers",
  "vendor": "checkpoint",
  "title": "Hidden Infostealers in Browser Extensions: A YouTube Campaign Targeting Roblox Players",
  "title_ru": "Check Point Research: инфостилеры в расширениях Chrome для Roblox — 1075 роликов на YouTube и 3,57 млн просмотров",
  "url": "https://research.checkpoint.com/2026/hidden-infostealers-in-browser-extensions-a-youtube-campaign-targeting-roblox-players/",
  "pdf_url": "",
  "published": "2026-12-04",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "инфостилеры",
    "браузерные расширения",
    "геймеры",
    "YouTube",
    "ClickFix"
  ],
  "sectors": [
    "Потребители",
    "Игровая индустрия"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Check Point нашла кампанию, в которой ролики на YouTube рекламируют «мультиаккаунт»-расширения для Roblox: 1075 видео на 334 каналах набрали 3,57 млн просмотров. Расширения ставятся вручную в обход Chrome Web Store и крадут cookie-сессии (включая ИИ-сервисы), токены Discord, пароли, карты и сид-фразы.",
  "summary": "Ролики ведут на сменяющиеся домены-приманки; 392 видео размещены на каналах, не связанных с играми, что указывает на угон (один владелец потерял аккаунт Google после фишинга «Войти через Google»). Жертва скачивает архив, включает режим разработчика и устанавливает расширение вручную. Часть вариантов просит выполнить PowerShell-команду (в стиле ClickFix) для установки «лаунчера», который обходит ограничение Roblox на один экземпляр и подгружает локальный сборщик cookie CookieDump.exe; есть и отдельный стилер со скриншотами и подменой криптоадресов. Из 62 проанализированных образцов только 14 (22,6%) крадут лишь cookie Roblox. Управление идёт через WebSocket с AES-256 и RSA-обёрткой ключа; C2 умеет читать и писать cookie и выполнять HTTP-запросы от имени сессий жертвы. Все найденные видео переданы Google.",
  "key_findings": [
    "1075 видео на 334 каналах, 3,57 млн просмотров на 23 ноября 2026 года; 392 ролика появились на прежде неигровых каналах — признак возможного угона. Один владелец подтвердил компрометацию.",
    "Из 62 образцов расширений лишь 22,6% ограничиваются cookie Roblox, остальные собирают данные шире.",
    "Похищаются cookie почты, соцсетей, финансовых и ИИ-сервисов (ChatGPT, Claude, Gemini, DeepSeek, Kimi), включая HttpOnly, токены Discord, сессии Telegram Web, пароли, данные карт и OTP, сид-фразы.",
    "Второй этап — PowerShell-команда в стиле ClickFix и нативный лаунчер со скрытой нагрузкой и локальным сборщиком cookie.",
    "C2 позволяет злоумышленнику выполнять запросы от имени сессий жертвы, обходя пароли и MFA."
  ],
  "stats": [
    {
      "value": "1075",
      "label": "видео с ссылками на приманки"
    },
    {
      "value": "3,57 млн",
      "label": "просмотров роликов"
    },
    {
      "value": "334",
      "label": "канала YouTube"
    },
    {
      "value": "22,6%",
      "label": "образцов крадут только cookie Roblox"
    }
  ],
  "actors": [],
  "malware": [
    "CookieDump"
  ],
  "cves": [],
  "ttps": [
    "T1176.001",
    "T1539",
    "T1056.003",
    "T1115",
    "T1059.001",
    "T1204.004",
    "T1573",
    "T1583.001"
  ],
  "recommendations": [
    "Запретить установку расширений вне корпоративного списка и режим разработчика в Chrome через групповые политики.",
    "Обучать пользователей (и детей) не выполнять PowerShell-команды из видео и сайтов и не ставить расширения из архивов.",
    "При подозрении на заражение завершать все активные сессии и перевыпускать токены (Discord, ИИ-сервисы, почта), а не только менять пароли.",
    "Владельцам каналов — защищать аккаунты Google фишингоустойчивой MFA."
  ],
  "why_it_matters": "Кампания показывает, как кража cookie через расширения обходит пароли и MFA, а аккаунты ИИ-сервисов становятся новой ценной целью; заражённые домашние устройства детей и сотрудников могут дать доступ и к рабочим сервисам.",
  "source_note": "Оригинальное техническое исследование Check Point Research (Alexey Bukhteyev, 04.12.2026): анализ 62 образцов расширений и инфраструктуры продвижения. 1075 видео и 3,57 млн просмотров — срез на 23.11.2026, не число установок или жертв; число пострадавших не раскрыто. Для 392 роликов угон канала предполагается по смене тематики, а не подтверждён для каждого канала. Возможности различаются между образцами. Найденный AGENTS.md — косвенный признак помощи ИИ при разработке, не доказательство автономного создания вредоносного ПО. Отдельный PDF не найден; рекомендации и MITRE ATT&CK — редакционные.",
  "en": {
    "tldr": "Check Point found a campaign in which YouTube videos advertise 'multi-account' Roblox extensions: 1,075 videos on 334 channels gathered 3.57 million views. The extensions are sideloaded outside the Chrome Web Store and steal session cookies (including AI services), Discord tokens, passwords, card data and seed phrases.",
    "summary": "The videos lead to rotating lure domains; 392 were on channels unrelated to gaming, indicating hijacking (one owner lost their Google account after a 'Sign in with Google' phishing request). Victims download an archive, enable Developer mode and install the extension manually. Some variants ask the user to run a PowerShell command (ClickFix-style) to install a 'launcher' that bypasses Roblox's single-instance limit and drops a local cookie collector, CookieDump.exe; there is also a standalone stealer with screenshots and crypto clipboard swapping. Of 62 samples analysed, only 14 (22.6%) steal Roblox cookies alone. C2 runs over WebSocket with AES-256 and an RSA-wrapped key; it can read and write cookies and make HTTP requests using the victim's sessions. All identified videos were reported to Google.",
    "key_findings": [
      "1,075 videos on 334 channels with 3.57 million views as of 23 November 2026; 392 videos appeared on previously non-gaming channels, indicating possible hijacking. One owner confirmed compromise.",
      "Of 62 extension samples, only 22.6% limit themselves to Roblox cookies; the rest collect far more.",
      "Stolen data includes cookies for email, social, financial and AI services (ChatGPT, Claude, Gemini, DeepSeek, Kimi), including HttpOnly ones, Discord tokens, Telegram Web sessions, passwords, card and OTP data, and seed phrases.",
      "The second stage uses a ClickFix-style PowerShell command and a native launcher with a hidden payload and a local cookie collector.",
      "C2 lets the attacker issue requests through the victim's sessions, bypassing passwords and MFA."
    ],
    "stats": [
      {
        "value": "1,075",
        "label": "videos linking to lure sites"
      },
      {
        "value": "3.57M",
        "label": "video views"
      },
      {
        "value": "334",
        "label": "YouTube channels"
      },
      {
        "value": "22.6%",
        "label": "of samples steal only Roblox cookies"
      }
    ],
    "recommendations": [
      "Block installation of extensions outside a corporate allow list and disable Chrome Developer mode via group policy.",
      "Teach users (and children) not to run PowerShell commands from videos or websites and not to install extensions from archives.",
      "On suspected infection, terminate all active sessions and reissue tokens (Discord, AI services, email), not just change passwords.",
      "Channel owners should protect Google accounts with phishing-resistant MFA."
    ],
    "why_it_matters": "The campaign shows how extension-based cookie theft bypasses passwords and MFA and that AI service accounts are a valuable new target; infected home devices of children and employees can also expose work services.",
    "source_note": "Original technical research by Check Point Research (Alexey Bukhteyev, 4 December 2026): analysis of 62 extension samples and promotional infrastructure. The 1,075 videos and 3.57 million views are a snapshot as of 23 November 2026, not installations or victims; no victim count is disclosed. Hijacking behind 392 videos is inferred from a topic change, not confirmed for every channel. Capabilities differ between samples. The discovered AGENTS.md is indirect evidence of AI assistance, not proof of autonomous malware creation. No separate PDF was found; recommendations and MITRE ATT&CK mapping are editorial."
  }
});
