RDB.add({
  "id": "2026-12-checkpoint-fake-adobe-screenconnect",
  "vendor": "checkpoint",
  "title": "A Fake Adobe Update Can Give Attackers a Genuine Remote Connection",
  "title_ru": "Check Point: поддельное обновление Adobe Reader устанавливает легитимный ScreenConnect для удалённого доступа",
  "url": "https://blog.checkpoint.com/security/a-fake-adobe-update-can-give-attackers-a-genuine-remote-connection/",
  "pdf_url": "https://l.cyberint.com/hubfs/No%20Malware%20Required%20RMM%20Abuse%20Report.pdf",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "phishing",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "RMM-инструменты",
    "удалённый доступ",
    "фишинг-кит",
    "обход песочниц",
    "кража учётных данных"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [
    "ScreenConnect"
  ],
  "cves": [],
  "ttps": [
    "T1189",
    "T1204.002",
    "T1219",
    "T1056.003",
    "T1036",
    "T1497"
  ],
  "tldr": "Check Point Exposure Management разобрала кампанию, где страницы под Adobe Reader с «размытым документом» предлагают «обновление», а на деле ставят подлинный подписанный ScreenConnect, подключённый к инстансу атакующих. Тот же фреймворк обслуживает фишинг-кит с 25 шаблонами входа в почтовые сервисы.",
  "summary": "Страницы-приманки показывают размытый документ и сообщение о необходимости обновить Acrobat Reader, скрытый фрейм начинает загрузку ещё до действий пользователя, а поддельный прогресс-бар и окно браузера с адресом Adobe убеждают запустить файл. Исследователи проанализировали 102 исторических хеша: 56 файлов содержали прямые ссылки на установщики ScreenConnect, всего 38 URL на 30 хостах; подтверждено 5 подлинных установщиков. Общий код и конфигурация (закодированное имя хоста) связывают страницы с фишинг-китом, который после первого ввода пароля показывает ошибку и просит ввести его снова, а данные отправляет в Telegram. Инфраструктура фильтрует сканеры, отдельные IP и автоматизированные браузеры, перенаправляя их на страницу обслуживания, и содержит ловушки для зависания песочниц. Главный вывод: валидная подпись RMM-инструмента не доказывает, что подключение санкционировано.",
  "key_findings": [
    "Вредоносная нагрузка не нужна: атакующие распространяют подлинный подписанный установщик ScreenConnect, подключённый к их инстансу.",
    "Из 102 проанализированных файлов 56 содержали прямые ссылки на установщики ScreenConnect — 38 URL на 30 хостах.",
    "Тот же фреймворк обслуживает фишинг-кит с 25 шаблонами входа в почтовые сервисы и эксфильтрацией через Telegram.",
    "Страницы скрываются от сканеров и автоматизированных браузеров и содержат ловушки для исчерпания ресурсов песочниц."
  ],
  "stats": [
    {
      "value": "102",
      "label": "исторических хеша проанализировано"
    },
    {
      "value": "38",
      "label": "URL установщиков на 30 хостах"
    },
    {
      "value": "25",
      "label": "шаблонов входа в фишинг-ките"
    }
  ],
  "recommendations": [
    "Сверять установленные ScreenConnect и другие RMM, их службы и релейные подключения с утверждённым списком.",
    "Коррелировать загрузки в браузере с запуском установщиков и последующими удалёнными подключениями.",
    "При вводе учётных данных на фишинговой странице — сбросить пароль, отозвать сессии и токены и проверить активность учётной записи."
  ],
  "why_it_matters": "Злоупотребление легитимными RMM-инструментами обходит антивирусную логику «подписанное значит безопасное», поэтому контроль разрешённых средств удалённого доступа становится обязательной мерой.",
  "source_note": "Блог Check Point Exposure Management (автор Yehonatan Wiesel), 02.12.2026, и отчёт «No Malware Required: RMM Abuse Report» (PDF на cyberint.com). Страны и отрасли жертв в публикации не указаны.",
  "en": {
    "tldr": "Check Point Exposure Management analysed a campaign where Adobe Reader-themed pages with a 'blurred document' push an 'update' that actually installs a genuine signed ScreenConnect client connected to the attackers' instance. The same framework serves a phishing kit with 25 email provider login templates.",
    "summary": "Lure pages show a blurred document and a message that Acrobat Reader must be updated; a hidden frame starts the download before any interaction, and a fake progress bar and browser window showing an Adobe address persuade the visitor to run the file. Researchers analysed 102 historical hashes: 56 files contained direct ScreenConnect installer links, 38 URLs across 30 hostnames in total; 5 genuine installers were confirmed. Shared code and configuration (an encoded hostname) tie the pages to a phishing kit that shows a wrong-password error after the first attempt to capture a second entry and sends data to Telegram. The infrastructure filters scanners, selected IPs and automated browsers, diverting them to a maintenance page, and includes traps to hang sandboxes. The key lesson: a valid RMM signature does not prove the connection is authorised.",
    "key_findings": [
      "No malware is needed: attackers distribute a genuine signed ScreenConnect installer connected to their instance.",
      "Of 102 analysed files, 56 contained direct ScreenConnect installer links: 38 URLs across 30 hostnames.",
      "The same framework serves a phishing kit with 25 email provider login templates and Telegram exfiltration.",
      "Pages hide from scanners and automated browsers and include resource-exhaustion traps for sandboxes."
    ],
    "stats": [
      {
        "value": "102",
        "label": "historical hashes analysed"
      },
      {
        "value": "38",
        "label": "installer URLs across 30 hosts"
      },
      {
        "value": "25",
        "label": "login templates in the phishing kit"
      }
    ],
    "recommendations": [
      "Check ScreenConnect and other RMM installations, services and relay connections against an approved list.",
      "Correlate browser downloads with installer execution and subsequent remote connections.",
      "If credentials were submitted, reset them, revoke sessions and tokens and review account activity."
    ],
    "why_it_matters": "Abuse of legitimate RMM tools bypasses 'signed means safe' logic, making control over approved remote access tools a mandatory measure.",
    "source_note": "Check Point Exposure Management blog (author Yehonatan Wiesel), 2 December 2026, and the 'No Malware Required: RMM Abuse Report' PDF on cyberint.com. Victim countries and sectors are not specified."
  }
});
