RDB.add({
  "id": "2026-12-cleafy-walletlink-browser-extension",
  "vendor": "cleafy",
  "title": "Walletlink: a malicious browser extension adapted for Fraud Operations",
  "title_ru": "Cleafy: набор WalletLink — вредоносное расширение Chrome/Edge (man-in-the-browser) подменяет получателя банковских переводов клиентов 14 банковских приложений Италии и Германии",
  "url": "https://www.cleafy.com/cleafy-labs/walletlink-a-malicious-browser-extension-adapted-for-fraud-operations",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "банковское мошенничество",
    "man-in-the-browser",
    "вредоносные расширения",
    "веб-инъекции",
    "ATS",
    "ClickFix"
  ],
  "sectors": [
    "Финансы"
  ],
  "regions": [
    "Италия",
    "Германия",
    "Европа"
  ],
  "tldr": "С конца августа 2026 года Cleafy отслеживает набор веб-инъекций WalletLink с движком автоматических переводов (ATS): вредоносное расширение Chrome/Edge подменяет получателя, а иногда и сумму перевода, который клиент делает сам, и скрывает следы. Цели — 14 банковских приложений в Италии и Германии.",
  "summary": "WalletLink работает по схеме man-in-the-browser: расширение с именем вида «Cloud <случайная строка>» устанавливается в обход Chrome Web Store через злоупотребление корпоративными политиками браузера (ExtensionInstallAllowlist, ExtensionInstallSources), выглядя как развёрнутое администратором, и сопровождается native messaging-хостом, дающим доступ к ОС через PowerShell. Выявлены две цепочки заражения: итальянские фишинговые письма-«счета» с JS-вложением под видом PDF (впервые описана D3Lab в июне 2026 года) и вероятный путь через ClickFix, когда жертву просят вставить команду в окно «Выполнить». Сервис-воркер background.js — «мозг» операции: опрос C2, сбор cookies и OAuth-токенов, перехват HTTPS-ответов через Debugger API, маршрутизация веб-инъекций и выполнение системных команд; отдельный WebSocket-канал даёт оператору живое управление сессией. Инъекции пишутся вручную под каждый банк: тихая подмена получателя с маскировкой последующих экранов, кража учётных данных и социальная инженерия против второго фактора, оверлеи для перехвата одноразовых кодов и блокировка скачивания квитанций и PDF. Набор также обходит ограничения Manifest V3 — не даёт сервис-воркеру засыпать и исполняет команды C2 через встроенный интерпретатор. Число жертв и ущерб Cleafy не раскрывает, атрибуции нет.",
  "key_findings": [
    "Набор нацелен на 14 банковских приложений в Италии и Германии (на момент публикации), для частных и корпоративных клиентов.",
    "Расширение ставится в обход магазина через корпоративные политики Chrome и связано с native messaging-хостом, что даёт выполнение команд в Windows.",
    "Модули ATS подменяют получателя и сумму перевода в легитимной сессии, переписывают последующие экраны и блокируют выгрузку квитанций.",
    "Отдельные модули обходят MFA/SCA: фальшивые оверлеи передают одноразовые коды, жертву вынуждают раскрыть скрытые цифры телефона; WebSocket-канал позволяет оператору управлять сессией вживую.",
    "Злоупотребление механизмами Manifest V3: до 8 таймеров chrome.alarms держат сервис-воркер активным, а команды C2 исполняются встроенным интерпретатором без удалённого кода.",
    "Cleafy называет кампанию заметным сдвигом от фишинга и SIM-свопинга, доминировавших в итальянском онлайн-банкинге: от жертвы нужна только первичная установка."
  ],
  "stats": [
    {
      "value": "14",
      "label": "целевых банковских приложений в Италии и Германии"
    },
    {
      "value": "2",
      "label": "выявленные цепочки заражения"
    },
    {
      "value": "до 8",
      "label": "таймеров для удержания сервис-воркера активным"
    }
  ],
  "actors": [],
  "malware": [
    "WalletLink"
  ],
  "cves": [],
  "ttps": [
    "T1176",
    "T1185",
    "T1566.001",
    "T1204.002",
    "T1204.004",
    "T1059.001",
    "T1056.003",
    "T1657"
  ],
  "recommendations": [
    "Пользователям: проверять наличие незнакомых расширений вида «Cloud…» и их сервис-воркеров (chrome://serviceworker-internals/), сверять реквизиты платежа во втором канале, включить показ расширений файлов в Windows.",
    "При заражении не ограничиваться удалением расширения: переустановить систему и сменить банковские пароли с чистого устройства.",
    "Банкам: дублировать все реквизиты платежа во втором канале подтверждения, требовать SCA при добавлении и изменении получателей, сочетать контроль целостности веб-приложения, поведенческий и транзакционный анализ.",
    "Организациям: контролировать изменения политик установки расширений Chrome/Edge и регистрацию native messaging-хостов."
  ],
  "why_it_matters": "Связка вредоносного расширения, веб-инъекций и ATS позволяет красть деньги в легитимной сессии и обходить SCA без активного участия клиента, что делает привычные антифишинговые меры банков недостаточными.",
  "source_note": "Выжимка по техническому отчёту Cleafy Labs (авторы Джанлука Скотти и Кристиан Де Бласио) от 10 декабря 2026 года, основанному на телеметрии Cleafy и совместном реагировании на инцидент у клиента. Число жертв и ущерб не раскрываются; вторая цепочка заражения реконструирована по артефактам C2 и рассматривается как вероятная.",
  "en": {
    "title": "Walletlink: a malicious browser extension adapted for Fraud Operations",
    "tldr": "Since late August 2026 Cleafy has tracked WalletLink, a web-inject kit with an automatic transfer system (ATS): a malicious Chrome/Edge extension swaps the recipient, and sometimes the amount, of transfers victims make themselves and hides the traces. It targets 14 banking applications in Italy and Germany.",
    "summary": "WalletLink is a man-in-the-browser kit: an extension named \"Cloud <random string>\" is installed outside the Chrome Web Store by abusing browser enterprise policies (ExtensionInstallAllowlist, ExtensionInstallSources) so it looks administrator-deployed, and is paired with a native messaging host that reaches the OS through PowerShell. Two infection chains were found: Italian-language invoice phishing emails with a JavaScript attachment disguised as a PDF (first described by D3Lab in June 2026), and a likely ClickFix route where victims paste a command into the Run dialog. The background.js service worker is the brain of the operation: C2 beaconing, cookie and OAuth token theft, HTTPS response interception via the Debugger API, web-inject routing and system command execution; a separate WebSocket channel gives an operator live control of the session. Injects are hand-built per bank: silent recipient swaps with masking of later screens, credential theft and social engineering against the second factor, overlays relaying one-time codes, and blocking of receipt and PDF downloads. The kit also defeats Manifest V3 restrictions, keeping the service worker alive and executing C2 commands through a built-in interpreter. Cleafy discloses no victim count or losses and makes no attribution.",
    "key_findings": [
      "The kit targets 14 banking applications in Italy and Germany as of publication, for both retail and business customers.",
      "The extension is installed outside the store through Chrome enterprise policies and linked to a native messaging host that executes commands on Windows.",
      "ATS modules swap the recipient and amount in a legitimate session, rewrite later screens and block receipt downloads.",
      "Some modules bypass MFA/SCA: fake overlays relay one-time codes and victims are coaxed into revealing masked phone digits; a WebSocket channel lets an operator drive the session live.",
      "Manifest V3 is abused: up to 8 chrome.alarms keep the service worker alive, and C2 commands run through a built-in interpreter without remote code.",
      "Cleafy calls the campaign a meaningful shift from the phishing and SIM swapping that dominated Italian online banking fraud: the victim only has to install the extension once."
    ],
    "stats": [
      {
        "value": "14",
        "label": "targeted banking apps in Italy and Germany"
      },
      {
        "value": "2",
        "label": "infection chains identified"
      },
      {
        "value": "up to 8",
        "label": "alarms keeping the service worker alive"
      }
    ],
    "recommendations": [
      "Users: look for unfamiliar \"Cloud...\" extensions and their service workers (chrome://serviceworker-internals/), check payment details in a second channel and turn on file extension display in Windows.",
      "If infected, do not just remove the extension: reinstall the system and reset banking passwords from a clean device.",
      "Banks: echo all payment details in a second confirmation channel, require SCA when adding or changing payees, and combine web app integrity, behavioural and transaction risk analysis.",
      "Organisations: monitor changes to Chrome/Edge extension install policies and native messaging host registrations."
    ],
    "why_it_matters": "Combining a malicious extension, web injects and ATS lets attackers steal money inside a legitimate session and bypass SCA without active victim involvement, making banks' usual anti-phishing controls insufficient.",
    "source_note": "Summary of the Cleafy Labs technical report by Gianluca Scotti and Christian De Blasio published on 10 December 2026, based on Cleafy telemetry and joint incident response with a customer. No victim count or losses are disclosed; the second infection chain was reconstructed from C2 artifacts and is considered a potential vector."
  }
});
