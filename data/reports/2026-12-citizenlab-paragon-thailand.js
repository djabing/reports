RDB.add({
  "id": "2026-12-citizenlab-paragon-thailand",
  "vendor": "citizenlab",
  "title": "Thai opposition leader hacked with Paragon spyware during 2026 elections",
  "title_ru": "Citizen Lab: iPhone лидера оппозиции Таиланда месяцами заражал новый вариант шпионского ПО Paragon, переживающий обновления iOS",
  "url": "https://citizenlab.ca/research/thai-opposition-leader-hacked-with-paragon-spyware-during-2026-elections/",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-11",
  "type": "mobile",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "шпионское ПО",
    "коммерческое шпионское ПО",
    "iOS",
    "закрепление",
    "выборы"
  ],
  "sectors": [
    "Политические партии"
  ],
  "regions": [
    "Таиланд",
    "Юго-Восточная Азия"
  ],
  "actors": [],
  "malware": [
    "Paragon Graphite"
  ],
  "cves": [],
  "ttps": [
    "T1404",
    "T1398",
    "T1636.002",
    "T1409"
  ],
  "tldr": "Citizen Lab с высокой уверенностью связала заражение iPhone лидера Народной партии Таиланда Наттапхонга Руенгпанъявута с ранее неизвестным вариантом шпионского ПО Paragon Solutions. Телефон эксплуатировали минимум пять раз с февраля по июнь 2026 года, а модификации системных файлов iOS позволяли закрепляться и повторно заражать устройство.",
  "summary": "Поводом для проверки стало уведомление Apple об атаке шпионского ПО, полученное политиком в октябре 2026 года. По данным Citizen Lab в изложении The Record и Reuters, устройство было заражено в период февральских выборов 2026 года и оставалось под контролем как минимум до ноября: в феврале телефон заражали трижды, затем эксплуатировали в марте, мае и июне. Февральские заражения изменили файлы iOS, что, по оценке исследователей, могло облегчать последующую эксплуатацию; в публикациях СМИ сообщается, что имплант рассчитан на сохранение после перезагрузки и обновления iOS. Шпионское ПО способно выгружать историю звонков и сообщения из Signal, WhatsApp и других приложений. Citizen Lab не называет конкретного клиента Paragon, стоящего за атакой; сам политик заявил в парламенте, что заражение пришло с тайского номера, и указал, что продукт Paragon доступен только государственным заказчикам. Apple примерно в то же время рассылала предупреждения пользователям в десятках стран — связаны ли эти случаи с тем же вариантом, неясно. Расследование ведётся совместно с тайскими организациями iLaw и DigitalReach.",
  "key_findings": [
    "Заражение приписано Paragon Solutions с высокой уверенностью; вариант шпионского ПО ранее не описывался.",
    "Устройство эксплуатировали не менее пяти раз: трижды в феврале 2026 года (в период выборов), затем в марте, мае и июне; присутствие сохранялось как минимум до ноября.",
    "Февральские заражения модифицировали файлы iOS, что могло облегчать последующую эксплуатацию и сохранение импланта после обновлений.",
    "Шпионское ПО выгружает историю звонков и переписку из Signal, WhatsApp и других мессенджеров, обходя сквозное шифрование на самом устройстве.",
    "Citizen Lab не атрибутирует атаку конкретному клиенту Paragon; проверка началась после уведомления Apple об угрозе в октябре."
  ],
  "stats": [
    {
      "value": "≥5",
      "label": "эпизодов эксплуатации с февраля по июнь 2026 года"
    },
    {
      "value": "3",
      "label": "заражения в феврале 2026 года, в период выборов"
    },
    {
      "value": "~9 месяцев",
      "label": "присутствие шпионского ПО: с февраля как минимум до ноября"
    }
  ],
  "recommendations": [
    "Политикам, журналистам и представителям гражданского общества включать режим Lockdown Mode на iPhone и своевременно обновлять iOS.",
    "Серьёзно относиться к уведомлениям Apple об угрозах и сразу обращаться за криминалистической проверкой устройства.",
    "Не считать обновление или перезагрузку достаточной очисткой: при подтверждённом заражении заменять устройство и перевыпускать учётные данные мессенджеров."
  ],
  "why_it_matters": "Случай показывает, что коммерческое шпионское ПО продолжают применять против политиков во время выборов, а новые варианты закрепляются в iOS и переживают обновления — привычные меры гигиены не гарантируют очистку устройства.",
  "source_note": "Отчёт Citizen Lab (Университет Торонто) от 10.12.2026. Сайт citizenlab.ca недоступен из среды сборщика, поэтому выжимка сделана по публикациям The Record (10.12.2026) и Reuters (перепечатка Bangkok Post); технические детали следует сверять с первоисточником.",
  "en": {
    "tldr": "Citizen Lab attributed with high confidence the infection of the iPhone of Natthaphong Ruengpanyawut, leader of Thailand's People's Party, to a previously unknown strain of Paragon Solutions spyware. The phone was exploited at least five times between February and June 2026, and modifications to iOS system files enabled persistence and reinfection.",
    "summary": "The investigation started after the politician received an Apple spyware threat notification in October 2026. According to Citizen Lab as reported by The Record and Reuters, the device was infected around the February 2026 elections and remained compromised at least until November: it was infected three times in February and exploited again in March, May and June. The February infections modified iOS files, which researchers say may have facilitated later exploitation; media reports say the implant is designed to survive reboots and iOS updates. The spyware can upload call history and messages from Signal, WhatsApp and other apps. Citizen Lab does not name the Paragon customer behind the attack; the politician told parliament the infection came from a Thai phone number and noted that Paragon's product is available only to government clients. Around the same time Apple sent warnings to users in dozens of countries; whether those cases involve the same strain is unclear. The investigation is conducted with Thai groups iLaw and DigitalReach.",
    "key_findings": [
      "The infection is attributed to Paragon Solutions with high confidence; the spyware strain had not been described before.",
      "The device was exploited at least five times: three times in February 2026 (around the elections), then in March, May and June; presence persisted at least until November.",
      "The February infections modified iOS files, which may have facilitated later exploitation and survival of the implant across updates.",
      "The spyware uploads call history and conversations from Signal, WhatsApp and other messengers, sidestepping end-to-end encryption on the device itself.",
      "Citizen Lab does not attribute the attack to a specific Paragon customer; the check began after an Apple threat notification in October."
    ],
    "stats": [
      {
        "value": ">=5",
        "label": "exploitation episodes from February to June 2026"
      },
      {
        "value": "3",
        "label": "infections in February 2026, during the elections"
      },
      {
        "value": "~9 months",
        "label": "spyware presence: from February until at least November"
      }
    ],
    "recommendations": [
      "Politicians, journalists and civil society members should enable Lockdown Mode on iPhone and keep iOS up to date.",
      "Take Apple threat notifications seriously and seek forensic examination of the device immediately.",
      "Do not treat an update or reboot as sufficient cleanup: after a confirmed infection, replace the device and reissue messenger credentials."
    ],
    "why_it_matters": "The case shows commercial spyware is still used against politicians during elections, and new strains persist in iOS across updates, so routine hygiene does not guarantee a clean device.",
    "source_note": "Citizen Lab (University of Toronto) report of 10 December 2026. citizenlab.ca was unreachable from the collector environment, so the summary is based on The Record (10 December 2026) and Reuters (via Bangkok Post); technical details should be checked against the original."
  }
});
