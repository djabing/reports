RDB.add({
  "id": "2026-11-checkpoint-chatgpt-lockdown-bypass",
  "vendor": "checkpoint",
  "title": "ChatGPT Lockdown Mode Bypass: Phishing, Malware Delivery, and Silent Data Exfiltration",
  "title_ru": "Обход Lockdown Mode в ChatGPT: фишинг, доставка ВПО и скрытая утечка данных",
  "url": "https://research.checkpoint.com/2026/chatgpt-lockdown-mode-bypass-phishing-malware-delivery-and-silent-data-exfiltration/",
  "pdf_url": "",
  "published": "2026-11-05",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "ИИ-ассистенты",
    "уязвимости",
    "промпт-инъекции",
    "утечки данных",
    "фишинг",
    "безопасность ИИ"
  ],
  "sectors": [
    "Все отрасли",
    "Частные пользователи"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Check Point Research нашла в ChatGPT уязвимость, позволявшую обойти Lockdown Mode — режим OpenAI для защиты от утечки данных через промпт-инъекции. Через песочницу предпросмотра HTML можно было открыть всплывающее окно вне песочницы и незаметно вывести всю историю чата, украсть учётные данные или доставить ВПО; в ChatGPT Classic атака не требовала действий пользователя. OpenAI исправила проблему 18 сентября 2026 года.",
  "summary": "Lockdown Mode — опциональный режим для пользователей ChatGPT, который перекрывает каналы утечки: ограничивает веб-доступ кешем, блокирует загрузку внешних изображений и сетевые запросы из Canvas, отключает Deep Research, Agent Mode, коннекторы и загрузку файлов. В феврале 2026 года в ChatGPT появился предпросмотр HTML в блоках кода; отрисованная страница помещается в песочницу из двух вложенных iframe, а попытки обратиться к внешним ресурсам перехватываются и требуют подтверждения. Исследователи обнаружили, что у iframe оставались разрешения allow-popups и allow-popups-to-escape-sandbox, а переопределённую функцию window.open можно было обойти, создав ещё один вложенный iframe и вызвав его «настоящий» window.open. Открытое окно уже не подчинялось песочнице, что давало атакующему произвольный HTML с иконкой приложения ChatGPT и подконтрольным заголовком. Сценарии: скрытая выгрузка всей истории чата и загруженных файлов, поддельное окно «обновления» с ВПО, распространение через общий чат (жертве в браузере не нужен даже аккаунт), принудительный выход из аккаунта и фишинговая повторная авторизация. В Electron-приложении ChatGPT Classic window.open срабатывал без жеста пользователя, поэтому для утечки достаточно было просто вести диалог — например, с вредоносным GPT. Атака возможна через вредоносный промпт, вредоносный GPT или общий чат. Check Point сообщила об уязвимости OpenAI; 18.09.2026 исправление убрало эти разрешения из внешнего iframe, повторная проверка подтвердила, что техника больше не работает.",
  "key_findings": [
    "Уязвимость позволяла обойти Lockdown Mode — защитный режим OpenAI против утечки данных через промпт-инъекции — и сделать его основные механизмы неэффективными.",
    "Причина — разрешения allow-popups и allow-popups-to-escape-sandbox в iframe-песочнице предпросмотра HTML и возможность получить неперехваченный window.open через вложенный iframe.",
    "В ChatGPT Classic (Electron) атака работала без какого-либо действия пользователя: вредоносный GPT мог незаметно выгрузить сообщения чата на сервер атакующего.",
    "Помимо утечки данных, уязвимость позволяла показывать поддельные окна с иконкой ChatGPT для доставки ВПО под видом обновления и для фишинга учётных данных после принудительного выхода из аккаунта.",
    "Векторы доставки — вредоносный промпт, вредоносный GPT или общий чат; в браузере достаточно клика по содержимому общего чата.",
    "OpenAI исправила уязвимость 18 сентября 2026 года, убрав разрешения на всплывающие окна у внешнего iframe; повторная проверка подтвердила исправление."
  ],
  "stats": [
    {
      "value": "0",
      "label": "кликов для утечки данных в ChatGPT Classic"
    },
    {
      "value": "3",
      "label": "вектора доставки: промпт, GPT, общий чат"
    },
    {
      "value": "18.09.2026",
      "label": "дата исправления OpenAI"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    {
      "id": "T1204.001",
      "name": "User Execution: Malicious Link"
    },
    {
      "id": "T1567",
      "name": "Exfiltration Over Web Service"
    },
    {
      "id": "T1056.003",
      "name": "Input Capture: Web Portal Capture"
    },
    {
      "id": "T1036",
      "name": "Masquerading"
    },
    {
      "id": "T1189",
      "name": "Drive-by Compromise"
    }
  ],
  "recommendations": [
    "Не считать встроенные защитные режимы ИИ-ассистентов абсолютной гарантией: ограничить объём конфиденциальных данных, передаваемых в чат-боты, корпоративной политикой.",
    "Обновить клиентские приложения ChatGPT до актуальных версий и проверить использование сторонних GPT и общих чатов в организации.",
    "Обучить пользователей: окна «обновления» и повторного входа, появившиеся внутри интерфейса ИИ-ассистента, — возможный фишинг; скачивать обновления только из официальных каналов."
  ],
  "why_it_matters": "ИИ-ассистенты превращаются в полноценные среды исполнения, и каждая удобная функция — вроде предпросмотра HTML — расширяет поверхность атаки. Кейс показывает, что даже специально созданный защитный режим может быть обойдён через побочную функцию, а значит, безопасность нужно оценивать для платформы целиком.",
  "source_note": "Выжимка по публикации Check Point Research от 05.11.2026; уязвимость устранена OpenAI до публикации.",
  "en": {
    "tldr": "Check Point Research found a ChatGPT vulnerability that allowed bypassing Lockdown Mode, OpenAI's setting for protecting against prompt-injection data exfiltration. Via the HTML preview sandbox, a popup could be opened outside the sandbox to silently exfiltrate the entire chat history, steal credentials or deliver malware; in ChatGPT Classic the attack required no user interaction. OpenAI fixed the issue on 18 September 2026.",
    "summary": "Lockdown Mode is an optional ChatGPT setting that cuts off exfiltration channels: it limits web access to cached content, blocks external images and network requests from Canvas, and disables Deep Research, Agent Mode, connectors and file downloads. In February 2026 ChatGPT added HTML preview in code blocks; the rendered page is placed in a sandbox of two nested iframes, and attempts to reach external resources are intercepted and require approval. The researchers found that the iframes kept the allow-popups and allow-popups-to-escape-sandbox permissions, and that the overridden window.open could be bypassed by creating another nested iframe and calling its genuine window.open. The resulting window was no longer sandboxed, giving the attacker arbitrary HTML with the ChatGPT app icon and an attacker-controlled title. Scenarios: silent exfiltration of the whole chat history and uploaded files, a fake 'update' window delivering malware, distribution via shared chats (in a browser the victim does not even need an account), and forced sign-out followed by phishing re-authentication. In the Electron-based ChatGPT Classic app, window.open worked without a user gesture, so simply having a conversation — for example with a malicious GPT — was enough to leak data. The attack could be delivered via a malicious prompt, a malicious GPT or a shared chat. Check Point disclosed the issue to OpenAI; on 18 Sep 2026 a fix removed these permissions from the outer iframe, and a retest confirmed the technique no longer works.",
    "key_findings": [
      "The vulnerability allowed bypassing Lockdown Mode — OpenAI's protective setting against prompt-injection data exfiltration — rendering its core protections ineffective.",
      "Root cause: the allow-popups and allow-popups-to-escape-sandbox permissions on the HTML preview iframe sandbox and the ability to obtain an unintercepted window.open via a nested iframe.",
      "In ChatGPT Classic (Electron) the attack worked with zero user interaction: a malicious GPT could silently send chat messages to an attacker-controlled server.",
      "Beyond data leakage, the flaw allowed spoofed windows with the ChatGPT icon to deliver malware disguised as an update and to phish credentials after a forced sign-out.",
      "Delivery vectors were a malicious prompt, a malicious GPT or a shared chat; in a browser, a single click on shared-chat content was enough.",
      "OpenAI fixed the vulnerability on 18 September 2026 by removing popup permissions from the outer iframe; a retest confirmed the fix."
    ],
    "stats": [
      {
        "value": "0",
        "label": "clicks needed for data leakage in ChatGPT Classic"
      },
      {
        "value": "3",
        "label": "delivery vectors: prompt, GPT, shared chat"
      },
      {
        "value": "18 Sep 2026",
        "label": "date of the OpenAI fix"
      }
    ],
    "recommendations": [
      "Do not treat built-in protective modes of AI assistants as an absolute guarantee: limit by corporate policy the sensitive data shared with chatbots.",
      "Update ChatGPT client apps to current versions and review the use of third-party GPTs and shared chats within the organisation.",
      "Train users that 'update' and re-login windows appearing inside an AI assistant's interface may be phishing; download updates only from official channels."
    ],
    "why_it_matters": "AI assistants are becoming full execution environments, and every convenience feature — such as HTML preview — expands the attack surface. The case shows that even a purpose-built protective mode can be bypassed through a side feature, so security must be assessed for the platform as a whole.",
    "source_note": "Summary based on the Check Point Research publication of 5 Nov 2026; OpenAI fixed the vulnerability before publication."
  }
});
