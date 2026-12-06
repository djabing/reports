RDB.add({
  "id": "2026-12-apiiro-gitdoor-github-espionage",
  "vendor": "apiiro",
  "title": "GitDoor: two years of espionage orders recovered from GitHub commit history",
  "title_ru": "Apiiro восстановила из истории GitHub более 80 тыс. команд китайскоязычной группировки: GitDoor, 104 репозитория, жертвы в 23 странах",
  "url": "https://apiiro.com/blog/gitdoor",
  "pdf_url": "",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "легитимные сервисы",
    "GitHub",
    "C2 через облачные сервисы",
    "DLL side-loading"
  ],
  "sectors": [
    "Госсектор",
    "Оборона",
    "Политические партии"
  ],
  "regions": [
    "Тайвань",
    "Филиппины",
    "Юго-Восточная Азия",
    "Африка",
    "Центральная Азия",
    "Латинская Америка",
    "Италия"
  ],
  "tldr": "Apiiro проанализировала публичные репозитории GitHub, которые китайскоязычная группировка (Bronze Sandcastle по классификации Sophos) использовала как точки обмена командами для бэкдора GitDoor. Хотя команды удалялись через несколько часов, они сохранились в истории коммитов: исследователи декодировали более 80 тыс. команд за два года из 104 репозиториев и вероятных жертв в 23 странах.",
  "summary": "Кампанию в ноябре впервые описала Kaspersky как Operation ShadowCloud (бэкдоры GitDoor и GraphDoor, злоупотребление GitHub, SharePoint и Ably). Apiiro пошла дальше: GitDoor использует один репозиторий для получения команд и другой для отправки результатов, а операторы удаляли команды, не учитывая, что история коммитов публична. Из 104 найденных репозиториев 92 связаны с машинами жертв; выявлены 494 программы Windows, применявшиеся атакующими, 170 DLL для side-loading и не менее 87 версий импланта GitDoor. Операция была организована по региональным командам со своими аккаунтами GitHub, ретрансляторами и сборками импланта: Тайвань, Филиппины, Юго-Восточная Азия, Африка, Южная и Центральная Азия, Латинская Америка и Италия. Среди целей — крупнейшие политические партии Тайваня, Береговая охрана и Министерство юстиции Филиппин, американский конструктор сайтов, обслуживающий ресурсы под брендом Trump, и министерства ряда стран. Активность продолжилась и после публикации Kaspersky 17 ноября; время работы совпадает с рабочими часами и праздниками материкового Китая. Apiiro оговаривает, что команда сама по себе не доказывает её исполнения, поэтому число жертв — вероятное, а не подтверждённое.",
  "key_findings": [
    "Удалённые операторами команды GitDoor сохранились в публичной истории коммитов GitHub — декодировано более 80 тыс. команд за два года.",
    "104 репозитория, из них 92 связаны с машинами жертв; вероятные жертвы в 23 странах.",
    "Инструментарий: 494 программы Windows, 170 DLL для side-loading и не менее 87 версий GitDoor; на жертвах также стоял второй бэкдор GraphDoor.",
    "Операция разделена на региональные команды (Тайвань, Филиппины, ЮВА, Африка, Южная и Центральная Азия, Латинская Америка и Италия) со своей инфраструктурой.",
    "Активность продолжилась после разоблачения Kaspersky 17 ноября; график работы совпадает с рабочим временем и праздниками материкового Китая."
  ],
  "stats": [
    {
      "value": "80 000+",
      "label": "декодированных команд за два года"
    },
    {
      "value": "104",
      "label": "репозитория GitHub (92 связаны с жертвами)"
    },
    {
      "value": "23",
      "label": "страны с вероятными жертвами"
    },
    {
      "value": "87+",
      "label": "версий импланта GitDoor"
    }
  ],
  "actors": [
    "Bronze Sandcastle"
  ],
  "malware": [
    "GitDoor",
    "GraphDoor"
  ],
  "cves": [],
  "ttps": [
    "T1102.002",
    "T1567.001",
    "T1574.002",
    "T1071.001",
    "T1059.003"
  ],
  "recommendations": [
    "Контролировать обращения рабочих станций и серверов к API GitHub, SharePoint и Ably из нетипичных процессов — легитимные облачные сервисы используются как канал C2.",
    "Искать в инфраструктуре подписанные исполняемые файлы с подложенными DLL (side-loading) и проверять индикаторы из отчётов Kaspersky и Apiiro.",
    "Госорганам в упомянутых регионах проверить сети на следы GitDoor и GraphDoor с учётом того, что кампания продолжается после публичного разоблачения."
  ],
  "why_it_matters": "Пример того, как C2 через легитимные платформы оборачивается против атакующих: публичная история коммитов дала редкую полную картину команд APT-группы, её организационной структуры и масштаба целей.",
  "source_note": "Первоисточник — блог Apiiro (apiiro.com/blog/gitdoor) — из среды отдаётся без текста статьи; выжимка по публикации SecurityWeek (3 декабря 2026 года) со ссылкой на отчёт Apiiro и по публикациям Kaspersky о ShadowCloud. Точная дата публикации Apiiro не подтверждена, указана дата SecurityWeek. Число жертв Apiiro считает вероятным, а не подтверждённым.",
  "en": {
    "tldr": "Apiiro analyzed the public GitHub repositories that a Chinese-speaking group (Bronze Sandcastle in Sophos naming) used as command drop points for the GitDoor backdoor. Although commands were deleted within hours, they survived in commit history: researchers decoded more than 80,000 commands spanning two years from 104 repositories, with likely victims in 23 countries.",
    "summary": "The campaign was first described in November by Kaspersky as Operation ShadowCloud (GitDoor and GraphDoor backdoors, abuse of GitHub, SharePoint and Ably). Apiiro went further: GitDoor uses one repository to receive commands and another to return results, and operators deleted commands without accounting for public commit history. Of 104 repositories found, 92 are linked to victim machines; researchers identified 494 Windows programs used by the attackers, 170 side-loading DLLs and at least 87 versions of the GitDoor implant. The operation was organized into regional teams with their own GitHub accounts, relays and implant builds: Taiwan, the Philippines, Southeast Asia, Africa, South and Central Asia, and Latin America and Italy. Targets included Taiwan's major political parties, the Philippine Coast Guard and Department of Justice, a US website builder serving Trump-branded properties, and ministries in several countries. Activity continued after Kaspersky's 17 November report; working hours match mainland China's office hours and holidays. Apiiro cautions that a command alone does not prove execution, so the victim count is likely rather than confirmed.",
    "key_findings": [
      "GitDoor commands deleted by the operators survived in public GitHub commit history; more than 80,000 commands over two years were decoded.",
      "104 repositories, 92 of them linked to victim machines; likely victims in 23 countries.",
      "Toolset: 494 Windows programs, 170 side-loading DLLs and at least 87 GitDoor versions; victims also carried a second backdoor, GraphDoor.",
      "The operation was split into regional teams (Taiwan, the Philippines, Southeast Asia, Africa, South and Central Asia, Latin America and Italy) with separate infrastructure.",
      "Activity continued after Kaspersky's 17 November exposure; the schedule matches mainland China's working hours and holidays."
    ],
    "stats": [
      {
        "value": "80,000+",
        "label": "commands decoded over two years"
      },
      {
        "value": "104",
        "label": "GitHub repositories (92 linked to victims)"
      },
      {
        "value": "23",
        "label": "countries with likely victims"
      },
      {
        "value": "87+",
        "label": "GitDoor implant versions"
      }
    ],
    "recommendations": [
      "Monitor connections from workstations and servers to the GitHub, SharePoint and Ably APIs by unusual processes: legitimate cloud services serve as the C2 channel.",
      "Hunt for signed executables with planted DLLs (side-loading) and check indicators from the Kaspersky and Apiiro reports.",
      "Government bodies in the named regions should check networks for GitDoor and GraphDoor traces, bearing in mind the campaign continued after public exposure."
    ],
    "why_it_matters": "An example of C2 over legitimate platforms backfiring on attackers: public commit history gave a rare complete view of an APT group's commands, organizational structure and target scope.",
    "source_note": "The primary source, the Apiiro blog (apiiro.com/blog/gitdoor), returns no article text from the environment; summary based on SecurityWeek (3 December 2026), which cites the Apiiro report, and on Kaspersky's ShadowCloud publications. The exact Apiiro publication date is unconfirmed; the SecurityWeek date is used. Apiiro considers the victim count likely rather than confirmed."
  }
});
