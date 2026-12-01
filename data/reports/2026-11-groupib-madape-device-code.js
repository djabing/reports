RDB.add({
  "id": "2026-11-groupib-madape-device-code",
  "vendor": "groupib",
  "title": "MadApe: The Code That Opens the Door",
  "title_ru": "MadApe: фишинг-кит, крадущий доступ к Microsoft 365 через Device Code",
  "url": "https://www.group-ib.com/blog/madape-microsoft-device-code-phishing-kit/",
  "pdf_url": "",
  "published": "2026-11-25",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "phishing",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "фишинг",
    "фишинг-кит",
    "Microsoft 365",
    "device code",
    "кража токенов",
    "обход MFA"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Израиль",
    "Европа",
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "MadApe"
  ],
  "cves": [],
  "ttps": [
    "T1566.001",
    "T1566.002",
    "T1204.001",
    "T1528",
    "T1583.001",
    "T1656"
  ],
  "tldr": "Group-IB описал ранее неизвестный фишинг-кит MadApe, который не крадёт пароли, а заставляет жертву ввести код на легитимной странице microsoft.com/devicelogin — так оператор получает токены доступа к Microsoft 365, в том числе в обход MFA. Найдено 155 корневых доменов, кит развёрнут на 97 из них.",
  "summary": "Цепочка начинается с письма с PDF, оформленным как уведомление SharePoint; ссылка ведёт на промежуточную страницу (документ или «проверка на человека»), затем на страницу с динамическим device code. Жертва вводит код на настоящем портале Microsoft, а кит опрашивает токен-эндпоинт и получает access- и, где возможно, refresh-токен. Шаблоны имитируют SharePoint, OneDrive, Teams, Adobe Acrobat, DocuSign и страницы входа Microsoft, но используют общие JavaScript-функции и API — это один фреймворк; приманки встречаются минимум на девяти языках, письма на иврите нацелены на получателей в Израиле. От сканеров защищают случайно выбираемые проверки (собственная CAPTCHA, ввод текста, выбор изображений, удержание кнопки) и блокировка инструментов разработчика. Панель оператора «Mad Ape — Login» найдена минимум на пяти доменах, самая ранняя — 19.08.2026 на сервере в Германии. 133 из 154 доменов зарегистрированы через Dynadot, 69% имеют общую с другими секунду создания; кампания продолжает наращивать инфраструктуру. Group-IB не связывает её с известной группировкой и публикует YARA-правила и IoC.",
  "key_findings": [
    "Пароль на фишинговой странице не вводится: аутентификация проходит на инфраструктуре Microsoft, а оператор получает выданные токены.",
    "Шесть тем (SharePoint, OneDrive, Teams, Acrobat, DocuSign, вход Microsoft) — вариации одного фреймворка с общими API.",
    "Приманки минимум на девяти языках, включая иврит, немецкий, португальский, польский, финский и исландский.",
    "Инфраструктура регистрировалась партиями: крупнейшая — 10 доменов в одну секунду 18.08.2026; 86,4% доменов — через Dynadot.",
    "Около половины доменов сентября–октября уже обслуживают кит, остальные выглядят как резерв."
  ],
  "stats": [
    {
      "value": "155",
      "label": "корневых доменов в инфраструктуре"
    },
    {
      "value": "97",
      "label": "доменов с развёрнутыми компонентами кита"
    },
    {
      "value": "86,4%",
      "label": "доменов зарегистрированы через Dynadot"
    },
    {
      "value": "9+",
      "label": "языков приманок"
    }
  ],
  "recommendations": [
    "Проверить в журналах Entra ID входы по Device Code и заблокировать этот поток через Conditional Access там, где он не нужен.",
    "Включить Continuous Access Evaluation и риск-ориентированные политики; при компрометации отзывать сессии и refresh-токены.",
    "Искать после входа регистрацию устройств, правила пересылки, новые OAuth-согласия и массовые загрузки файлов.",
    "Объяснить пользователям, что неожиданная просьба ввести код устройства — признак атаки."
  ],
  "why_it_matters": "Фишинг через Device Code обходит защиту, ориентированную на кражу паролей, и частично MFA; кит превращает эту технику в массовый сервис.",
  "source_note": "Выжимка по публикации Group-IB от 25.11.2026 (авторы Mansour Alhmoud, Faraz Ali). Номера записей бэкенда не равны числу жертв; техники ATT&CK сопоставлены по описанию.",
  "en": {
    "tldr": "Group-IB described the previously undocumented MadApe phishing kit, which steals no passwords but has victims enter a code on the legitimate microsoft.com/devicelogin page, giving the operator Microsoft 365 access tokens, including past MFA. Researchers found 155 root domains, with the kit deployed on 97 of them.",
    "summary": "The chain starts with an email carrying a PDF styled as a SharePoint notice; its link leads to an intermediary page (a document page or a human verification check) and then to a page showing a dynamic device code. The victim enters the code on the real Microsoft portal while the kit polls the token endpoint and receives an access token and, where supported, a refresh token. Templates imitate SharePoint, OneDrive, Teams, Adobe Acrobat, DocuSign and Microsoft sign-in, but share JavaScript functions and APIs, making them one framework; lures appear in at least nine languages, and Hebrew emails target recipients in Israel. Randomly chosen challenges (custom CAPTCHA, text entry, image selection, press-and-hold) and blocked developer tools keep scanners out. The operator panel titled Mad Ape Login was found on at least five domains, the earliest on 19 Aug 2026 on a server in Germany. Dynadot registered 133 of 154 domains, and 69% share an exact creation second with another domain; the campaign keeps adding infrastructure. Group-IB does not link it to a known actor and publishes YARA rules and IoCs.",
    "key_findings": [
      "No password is entered on the phishing page: authentication happens on Microsoft infrastructure and the operator collects the issued tokens.",
      "Six themes (SharePoint, OneDrive, Teams, Acrobat, DocuSign, Microsoft sign-in) are variations of one framework with shared APIs.",
      "Lures exist in at least nine languages, including Hebrew, German, Portuguese, Polish, Finnish and Icelandic.",
      "Infrastructure was registered in batches: the largest was 10 domains in one second on 18 Aug 2026; 86.4% of domains went through Dynadot.",
      "About half of the September and October domains already serve the kit; the rest look like staged reserves."
    ],
    "stats": [
      {
        "value": "155",
        "label": "root domains in the infrastructure"
      },
      {
        "value": "97",
        "label": "domains with deployed kit components"
      },
      {
        "value": "86.4%",
        "label": "of domains registered via Dynadot"
      },
      {
        "value": "9+",
        "label": "lure languages"
      }
    ],
    "recommendations": [
      "Review Entra ID sign-in logs for Device Code authentication and block the flow with Conditional Access where it is not needed.",
      "Enable Continuous Access Evaluation and risk-based policies; on compromise, revoke sessions and refresh tokens.",
      "Hunt post-authentication for device registrations, forwarding rules, new OAuth consents and bulk file downloads.",
      "Teach users that an unexpected request to enter a device code is a sign of attack."
    ],
    "why_it_matters": "Device Code phishing bypasses defences built around password theft and partly MFA; this kit turns the technique into a mass-scale service.",
    "source_note": "Summary based on the Group-IB post of 25 Nov 2026 (authors Mansour Alhmoud, Faraz Ali). Backend record IDs are not victim counts; ATT&CK techniques were mapped from the description."
  }
});
