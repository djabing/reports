RDB.add({
  "id": "2026-10-kela-silent-ransom-group-chat-leak",
  "vendor": "kela",
  "title": "Silent Ransom Group Chat Leak Analyzed: A Reason for Sleepless Nights",
  "title_ru": "KELA: анализ утечки чатов Silent Ransom Group — вишинг, физический доступ и планы вербовки",
  "url": "https://www.kelacyber.com/blog/silent-ransom-group-chat-leak-analyzed/",
  "pdf_url": "",
  "published": "2026-10-13",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "ransomware",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "вымогательство",
    "вишинг",
    "утечка чатов",
    "RMM-инструменты",
    "инсайдеры"
  ],
  "sectors": [
    "Юридические услуги",
    "Финансы",
    "Страхование",
    "Здравоохранение",
    "Оборона"
  ],
  "regions": [
    "США"
  ],
  "actors": [
    "Silent Ransom Group",
    "Sleepless Threat"
  ],
  "malware": [
    "WinSCP",
    "Rclone"
  ],
  "cves": [],
  "ttps": [
    "T1566.004",
    "T1219",
    "T1567.002",
    "T1657",
    "T1052.001"
  ],
  "tldr": "KELA проанализировала утёкший архив Rocket.Chat группировки Silent Ransom Group (5692 сообщения, август 2025 — сентябрь 2026): вымогательство без шифрования через вишинг от имени ИТ-поддержки, кража данных легитимными инструментами, планы физического доступа и вербовки инсайдеров. Группа заявляла о выкупах на 207 млн долларов, но в блокчейне подтверждено лишь около 3 млн.",
  "summary": "Silent Ransom Group (SRG) активна минимум с 2022 года и специализируется на юридических фирмах США, а также страховании, финансах и здравоохранении. Модель — кража данных и угроза публикации без шифровальщика: операторы звонят сотрудникам под видом службы поддержки, заводят их в сессии Zoom, Teams или Quick Assist и выгружают файлы через WinSCP и Rclone; при неудаче — проникновение на объект под видом ИТ-специалистов с копированием на съёмные носители (по данным ФБР). Переговоры размечены стадиями CHAT, OFFER, CONTRACT и GOLD. В чатах обсуждаются вербовка исполнителей в США, трудоустройство своих людей по поддельным резюме и даже планы вербовки военнослужащих США — список включает 13 военно-морских объектов; успешность этих планов не подтверждена. На отдельном сервере участники готовили бренд Sleepless Threat, чтобы дистанцироваться от SRG. Подлинность архива не верифицирована.",
  "key_findings": [
    "Архив содержит 5692 сообщения и показывает, как группа готовит атаки, ведёт переговоры и планирует новые операции.",
    "Основной вектор — вишинг от имени службы поддержки с последующим удалённым доступом через легитимные инструменты, без вредоносного ПО.",
    "Заявленные выкупы на 207 млн долларов не подтверждаются: связанные кошельки получили около 37 BTC (примерно 3 млн долларов).",
    "Обсуждаются физический доступ, внедрение своих людей через поддельные резюме и вербовка военнослужащих — успех не подтверждён.",
    "Участники готовили новый бренд Sleepless Threat, активность которого замечена в сентябре 2026 года."
  ],
  "stats": [
    {
      "value": "5692",
      "label": "сообщения в утёкшем архиве"
    },
    {
      "value": "$207 млн",
      "label": "заявленных выкупов (не подтверждено)"
    },
    {
      "value": "~$3 млн",
      "label": "поступило на связанные кошельки (37 BTC)"
    },
    {
      "value": "62",
      "label": "уникальных Bitcoin-адреса в чатах"
    }
  ],
  "recommendations": [
    "Жёстко верифицировать обращения ИТ-поддержки, особенно звонки с просьбой начать сеанс удалённого доступа.",
    "Ограничить использование несанкционированных средств удалённого управления и передачи файлов (Quick Assist, WinSCP, Rclone).",
    "Усилить физическую безопасность офисов и контролировать аномальные объёмы исходящих данных."
  ],
  "why_it_matters": "Вымогательство без шифровальщика с опорой на социальную инженерию и инсайдеров трудно обнаружить средствами EDR, а интерес группы к военным объектам выводит её за рамки чисто финансовой преступности.",
  "source_note": "Блог KELA Cyber Intelligence Center, обновлён 13.10.2026; утечка впервые описана публично 07.10.2026. Подлинность архива и заявленные суммы не верифицированы; данные о кошельках — из стороннего блокчейн-анализа.",
  "en": {
    "tldr": "KELA analysed a leaked Rocket.Chat archive of the Silent Ransom Group (5,692 messages, August 2025 to September 2026): encryption-less extortion via help-desk vishing, data theft with legitimate tools, plans for physical access and insider recruitment. The group claimed $207 million in ransoms, but only about $3 million is confirmed on-chain.",
    "summary": "Silent Ransom Group (SRG) has been active since at least 2022 and focuses on US law firms, as well as insurance, finance and healthcare. Its model is data theft and leak threats without ransomware: operators call employees posing as help-desk staff, get them into Zoom, Teams or Quick Assist sessions and exfiltrate files via WinSCP and Rclone; failing that, they enter premises posing as IT staff and copy data to removable media (per the FBI). Negotiations are tagged with CHAT, OFFER, CONTRACT and GOLD stages. The chats discuss recruiting US-based operatives, placing insiders through fabricated CVs and even recruiting US military personnel, with a list of 13 naval installations; success of these plans is unverified. On a separate server, participants prepared the Sleepless Threat brand to distance themselves from SRG. The archive's authenticity is unverified.",
    "key_findings": [
      "The archive holds 5,692 messages and shows how the group prepares attacks, negotiates and plans new operations.",
      "The main vector is help-desk vishing followed by remote access through legitimate tools, without malware.",
      "Claimed ransoms of $207 million are not supported: linked wallets received about 37 BTC (roughly $3 million).",
      "Physical access, placing insiders via fake CVs and recruiting military personnel are discussed; success is unverified.",
      "Participants prepared a new brand, Sleepless Threat, with activity seen in September 2026."
    ],
    "stats": [
      {
        "value": "5,692",
        "label": "messages in the leaked archive"
      },
      {
        "value": "$207M",
        "label": "in claimed ransoms (unverified)"
      },
      {
        "value": "~$3M",
        "label": "received by linked wallets (37 BTC)"
      },
      {
        "value": "62",
        "label": "unique Bitcoin addresses in the chats"
      }
    ],
    "recommendations": [
      "Strictly verify IT support requests, especially calls asking to start a remote access session.",
      "Restrict unauthorised remote management and file transfer tools (Quick Assist, WinSCP, Rclone).",
      "Strengthen physical office security and monitor for anomalous outbound data volumes."
    ],
    "why_it_matters": "Encryption-less extortion built on social engineering and insiders is hard to detect with EDR, and the group's interest in military sites takes it beyond purely financial crime.",
    "source_note": "KELA Cyber Intelligence Center blog, updated 13 October 2026; the leak was first reported publicly on 7 October 2026. Archive authenticity and claimed amounts are unverified; wallet data comes from third-party blockchain analysis."
  }
});
