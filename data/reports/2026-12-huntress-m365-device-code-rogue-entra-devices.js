RDB.add({
  "id": "2026-12-huntress-m365-device-code-rogue-entra-devices",
  "vendor": "huntress",
  "title": "M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations",
  "title_ru": "Huntress: фишинг с device code привёл к регистрации 468 подложных устройств в Entra ID у 305 организаций",
  "url": "https://www.huntress.com/blog/device-code-phishing-m365-registrations",
  "pdf_url": "",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "phishing",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "фишинг с device code",
    "Microsoft 365",
    "Entra ID",
    "облачная идентификация",
    "кража токенов",
    "резидентные прокси"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "США",
    "Великобритания",
    "Глобально"
  ],
  "tldr": "Huntress описала кампанию фишинга с device code против Microsoft 365: в ноябре 2026 года злоумышленники зарегистрировали 468 подложных Windows-устройств в Entra ID 305 организаций, скомпрометировав 326 учётных записей. Зарегистрированное устройство даёт Primary Refresh Token, который переживает сброс пароля, поэтому доступ сохраняется до удаления устройства.",
  "summary": "Приманка — письмо о «защищённом Adobe соглашении о неразглашении» с брендингом Microsoft и Adobe: жертва вводит код на странице Microsoft и тем самым выдаёт атакующему токены доступа и обновления приложения Microsoft Authentication Broker. Затем скрипт (python-requests) с другого IP обращается к службе регистрации устройств, регистрирует подложное устройство и получает Primary Refresh Token (PRT), с которым злоумышленник заходит в Office, OneDrive, SharePoint и Exchange. Все устройства назывались по шаблону «MH-» плюс 16 шестнадцатеричных символов и сообщали сборку Windows 10.0.19041.928 — значение по умолчанию в открытом инструменте ROADtools (эта версия Windows 10 вышла из поддержки в 2021 году). 46 имён устройств повторялись в разных организациях, одно — в 24 организациях за 10 дней. Фишинговые входы шли через резидентные прокси (DataImpulse, Oxylabs, NodeMaven, IPRoyal и др.) в основном с адресов США и Великобритании, а скриптовая часть — через пять дата-центровых IP, которые сменялись раз в несколько дней: вместе они атаковали 361 учётную запись в 337 организациях (1186 неудачных и 197 успешных входов). Huntress выделяет три связанные операции (A — ROADtools с префиксом MH-, B — с двумя устройствами на жертву, C — инструменты в духе GraphSpy) и не привязывает их к известной группировке; похожую цепочку Microsoft описывала у Storm-2372 в феврале 2025 года. Из 36 организаций с подключённым Microsoft Defender (47 жертв) Defender поднял инцидент по 25 жертвам — примерно через 5 минут после регистрации устройства.",
  "key_findings": [
    "468 подложных устройств в Entra ID, 326 скомпрометированных учётных записей и 305 организаций за ноябрь 2026 года; атаки шли в основном по будням.",
    "Регистрация устройства даёт Primary Refresh Token: он переживает сброс пароля и удовлетворяет политикам условного доступа, требующим зарегистрированное устройство, — без удаления устройства доступ сохраняется.",
    "Все устройства сообщали сборку Windows 10.0.19041.928, зашитую по умолчанию в ROADtools, а имена с префиксом MH- — намеренная модификация инструмента.",
    "Пять дата-центровых IP, сменявшихся по очереди, атаковали 361 учётную запись в 337 организациях: 1186 неудачных и 197 успешных входов.",
    "Defender поднял инцидент по 25 из 47 жертв в организациях, где он был подключён; для поиска всех жертв и удаления устройств понадобились журналы аудита."
  ],
  "stats": [
    {
      "value": "468",
      "label": "подложных устройств в Entra ID"
    },
    {
      "value": "305",
      "label": "затронутых организаций"
    },
    {
      "value": "197",
      "label": "успешных скриптовых входов (из 1383)"
    },
    {
      "value": "~5 мин",
      "label": "от регистрации устройства до инцидента в Defender"
    }
  ],
  "actors": [],
  "malware": [
    "ROADtools",
    "GraphSpy"
  ],
  "cves": [],
  "ttps": [
    "T1566",
    "T1078.004",
    "T1098.005",
    "T1528",
    "T1550.001",
    "T1090.002",
    "T1588.002"
  ],
  "recommendations": [
    "Блокировать аутентификацию по device code политиками условного доступа (Entra ID P1 и выше), а без P1 — включить Security Defaults.",
    "Ограничить круг пользователей, которые могут регистрировать устройства, ввести лимит устройств на пользователя и требовать MFA при регистрации.",
    "Искать в журналах аудита устройства с именами MH- плюс 16 hex-символов или сборками 10.0.19041.928 / 10.0.19045.2006 / 10.0.26100 без аппаратных идентификаторов, а во входах — device code с переходом на python-requests или node.",
    "При реагировании удалять подложное устройство в Entra ID, отзывать сессии и только затем сбрасывать учётные данные: один сброс пароля доступ не прекращает."
  ],
  "why_it_matters": "Кампания показывает, как фишинг с device code превращается в долговременный доступ к Microsoft 365 через регистрацию устройства: стандартная реакция «сменить пароль» здесь не помогает, а подложные устройства нужно искать в журналах аудита Entra ID.",
  "source_note": "Выжимка по первоисточнику — блогу Huntress (3 декабря 2026 года, авторы Andrea Hatcher, Matt Poto, Andrew Schwartz) и пересказу Help Net Security (4 декабря 2026 года). Данные отражают телеметрию клиентов Huntress; атрибуция известной группировке не установлена.",
  "en": {
    "tldr": "Huntress describes a Microsoft 365 device code phishing campaign: in November 2026 attackers registered 468 rogue Windows devices in the Entra ID tenants of 305 organizations, compromising 326 accounts. A registered device yields a Primary Refresh Token that survives password resets, so access persists until the device is deleted.",
    "summary": "The lure is an email about an 'Adobe-protected non-disclosure agreement' with Microsoft and Adobe branding: the victim enters a code on a Microsoft page and thereby hands the attacker access and refresh tokens for the Microsoft Authentication Broker app. A script (python-requests) then calls the device registration service from a different IP, registers a rogue device and obtains a Primary Refresh Token (PRT), which the attacker uses to reach Office, OneDrive, SharePoint and Exchange. All devices were named 'MH-' plus 16 hexadecimal characters and reported Windows build 10.0.19041.928, the default hardcoded in the open-source ROADtools toolkit (that Windows 10 release left servicing in 2021). 46 device names recurred across organizations, one in 24 organizations over 10 days. Phishing sign-ins came through residential proxies (DataImpulse, Oxylabs, NodeMaven, IPRoyal and others), mostly from US and UK addresses, while the scripted part used five datacenter IPs rotated every few days: together they targeted 361 accounts in 337 organizations (1,186 failed and 197 successful sign-ins). Huntress distinguishes three related operations (A, ROADtools with the MH- prefix; B, two devices per victim; C, GraphSpy-like tooling) and does not tie them to a known actor; Microsoft described a similar chain for Storm-2372 in February 2025. Of 36 organizations with Microsoft Defender connected (47 victims), Defender raised an incident for 25 victims, about 5 minutes after device registration.",
    "key_findings": [
      "468 rogue Entra ID devices, 326 compromised accounts and 305 organizations in November 2026; activity ran mostly on weekdays.",
      "Device registration yields a Primary Refresh Token that survives password resets and satisfies Conditional Access policies requiring a registered device; access persists until the device is deleted.",
      "Every device reported Windows build 10.0.19041.928, the ROADtools default, while the MH- naming is a deliberate modification of the tool.",
      "Five datacenter IPs used in sequence targeted 361 accounts in 337 organizations: 1,186 failed and 197 successful sign-ins.",
      "Defender raised incidents for 25 of 47 victims in organizations where it was connected; audit logs were needed to find all victims and delete the devices."
    ],
    "stats": [
      {
        "value": "468",
        "label": "rogue devices in Entra ID"
      },
      {
        "value": "305",
        "label": "affected organizations"
      },
      {
        "value": "197",
        "label": "successful scripted sign-ins (of 1,383)"
      },
      {
        "value": "~5 min",
        "label": "from device registration to Defender incident"
      }
    ],
    "recommendations": [
      "Block device code authentication with Conditional Access (Entra ID P1 or higher); without P1, enable Security Defaults.",
      "Restrict who can register devices, cap devices per user and require MFA for device registration.",
      "Hunt audit logs for devices named MH- plus 16 hex characters or with builds 10.0.19041.928 / 10.0.19045.2006 / 10.0.26100 and no hardware identifiers, and sign-in logs for device code flows pivoting to python-requests or node.",
      "When responding, delete the rogue device in Entra ID, revoke sessions and only then reset credentials: a password reset alone does not end access."
    ],
    "why_it_matters": "The campaign shows how device code phishing turns into durable Microsoft 365 access through device registration: the standard 'change the password' response does not help, and rogue devices have to be found in Entra ID audit logs.",
    "source_note": "Summary based on the primary source, the Huntress blog (3 December 2026, authors Andrea Hatcher, Matt Poto, Andrew Schwartz), and Help Net Security coverage (4 December 2026). Data reflects Huntress customer telemetry; no attribution to a known actor was established."
  }
});
