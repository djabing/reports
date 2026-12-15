RDB.add({
  "id": "2026-12-f6-secret-guest-squidloader-finance",
  "vendor": "f6",
  "title": "Тайный гость: F6 исследовала вредоносную кампанию против российских финансовых организаций",
  "title_ru": "«Тайный гость»: F6 описала продолжительную кампанию с SquidLoader против российских финансовых организаций",
  "url": "https://www.f6.ru/media-center/press-releases/secret-guest/",
  "pdf_url": "",
  "published": "2026-12-08",
  "date_precision": "day",
  "added": "2026-12-15",
  "type": "apt",
  "lang": "ru",
  "importance": 2,
  "tier": "case",
  "tags": [
    "фишинг",
    "загрузчики",
    "кейлоггеры",
    "финансовый сектор"
  ],
  "sectors": [
    "Финансы"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [],
  "malware": [
    "SquidLoader"
  ],
  "cves": [],
  "ttps": [
    "T1566.001",
    "T1027",
    "T1497",
    "T1056.001",
    "T1113",
    "T1125",
    "T1123",
    "T1572"
  ],
  "tldr": "F6 Threat Intelligence описала кампанию против российских финансовых организаций, которая шла в феврале и с июня по октябрь 2026 года: письма «RE: Документы» с запароленными архивами, загрузчик (с умеренной уверенностью — SquidLoader) и кейлоггер с захватом камеры, микрофона, экрана и туннелированием трафика. Атрибутировать атаки известным группам не удалось.",
  "summary": "Первую атаку F6 зафиксировала в феврале 2026 года, в июне злоумышленники вернулись и вели кампанию до октября. Письма с темой «RE: Документы», предположительно отправленные со скомпрометированных ящиков, имитировали ответ на переписку и побуждали открыть защищённый паролем архив; в каждом архиве — три исполняемых .scr-файла с подстрокой «DCIM_000» в именах. После запуска пользователь видит ложное сообщение «The file is corrupted», а ВПО продолжает работу. Загрузчик защищён «мёртвым» и спагетти-кодом и проверками против анализа и песочниц; F6 с умеренной уверенностью относит его к SquidLoader, который Trellix ранее связывала с атаками на финансовые организации Гонконга, Сингапура и Австралии. Загрузчик расшифровывает в память шеллкод и кейлоггер с расширенными функциями: захват камеры, микрофона и экрана, туннелирование сетевого трафика. Все рассылки клиентам F6 заблокированы; продолжительность кампании и обширная собственная инфраструктура позволяют ожидать её продолжения и появления нового ВПО.",
  "key_findings": [
    "Кампания против финансовых организаций шла в феврале и с июня по октябрь 2026 года, письма отправлялись, вероятно, со скомпрометированных ящиков.",
    "Вложение — запароленный архив с тремя .scr-файлами «DCIM_000…», запуск показывает ложную ошибку «The file is corrupted».",
    "Загрузчик с умеренной уверенностью определён как SquidLoader, ранее замеченный в атаках на финансы Азиатско-Тихоокеанского региона.",
    "Конечная нагрузка — кейлоггер с захватом камеры, микрофона, экрана и туннелированием трафика.",
    "Атаки не удалось связать с известными группами; F6 ожидает продолжения кампании."
  ],
  "stats": [
    {
      "value": "6",
      "label": "месяцев активности кампании в 2026 году (февраль, июнь–октябрь)"
    },
    {
      "value": "3",
      "label": ".scr-файла в каждом вредоносном архиве"
    }
  ],
  "recommendations": [
    "Блокировать или помещать в песочницу запароленные архивы и исполняемые .scr-вложения в корпоративной почте.",
    "Предупредить сотрудников о письмах-«ответах» с вложениями от знакомых адресов, которые могут быть скомпрометированы.",
    "Использовать опубликованные F6 индикаторы компрометации для поиска следов кампании.",
    "Отслеживать на рабочих станциях несанкционированный доступ к камере и микрофону и сетевые туннели."
  ],
  "why_it_matters": "Нацеленная на финансовый сектор кампания с инструментом, ранее замеченным в Азии, показывает перенос международного ВПО на российские банки и финансовые компании.",
  "source_note": "Пресс-релиз F6 от 08.12.2026; подробности и индикаторы — в блоге F6. Выжимка по полному тексту пресс-релиза.",
  "en": {
    "title": "Secret Guest: F6 investigates a malicious campaign against Russian financial organisations",
    "tldr": "F6 Threat Intelligence described a campaign against Russian financial organisations that ran in February and from June to October 2026: 'RE: Documents' emails with password-protected archives, a loader (assessed with moderate confidence as SquidLoader) and a keylogger capturing camera, microphone and screen and tunnelling traffic. The attacks could not be attributed to known groups.",
    "summary": "F6 recorded the first attack in February 2026; the attackers returned in June and continued until October. Emails with the subject 'RE: Documents', probably sent from compromised mailboxes, posed as replies to earlier correspondence and urged recipients to open a password-protected archive; each archive held three .scr executables with 'DCIM_000' in their names. On launch the user sees a fake 'The file is corrupted' error while the malware keeps running. The loader is protected with dead and spaghetti code and anti-analysis and anti-sandbox checks; F6 assesses with moderate confidence that it is SquidLoader, which Trellix previously linked to attacks on financial organisations in Hong Kong, Singapore and Australia. The loader decrypts shellcode and a keylogger into memory with extended features: camera, microphone and screen capture and network traffic tunnelling. All mailings to F6 customers were blocked; the campaign's duration and extensive own infrastructure suggest it may continue with new malware.",
    "key_findings": [
      "The campaign against financial organisations ran in February and from June to October 2026, with emails likely sent from compromised mailboxes.",
      "The attachment is a password-protected archive with three 'DCIM_000' .scr files; running one shows a fake 'The file is corrupted' error.",
      "The loader is assessed with moderate confidence as SquidLoader, previously seen in attacks on Asia-Pacific finance.",
      "The final payload is a keylogger capturing camera, microphone and screen and tunnelling traffic.",
      "The attacks could not be linked to known groups; F6 expects the campaign to continue."
    ],
    "stats": [
      {
        "value": "6",
        "label": "months of campaign activity in 2026 (February, June to October)"
      },
      {
        "value": "3",
        "label": ".scr files in each malicious archive"
      }
    ],
    "recommendations": [
      "Block or sandbox password-protected archives and .scr attachments in corporate email.",
      "Warn staff about 'reply' emails with attachments from familiar addresses that may be compromised.",
      "Use F6's published indicators of compromise to hunt for traces of the campaign.",
      "Monitor workstations for unauthorised camera and microphone access and network tunnels."
    ],
    "why_it_matters": "A finance-focused campaign using a tool previously seen in Asia shows international malware being turned against Russian banks and financial companies.",
    "source_note": "F6 press release of 8 Dec 2026; details and indicators are in F6's blog. Summarised from the full press release text."
  }
});
