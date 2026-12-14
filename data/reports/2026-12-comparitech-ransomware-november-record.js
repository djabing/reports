RDB.add({
  "id": "2026-12-comparitech-ransomware-november-record",
  "vendor": "comparitech",
  "title": "Ransomware roundup: November 2026",
  "title_ru": "Comparitech: рекордные 1122 заявленные атаки шифровальщиков в ноябре 2026 года, лидер — новая группа N0n",
  "url": "https://www.comparitech.com/news/ransomware-roundup-november-2026/",
  "pdf_url": "",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "ransomware",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "шифровальщики",
    "вымогательство",
    "статистика",
    "сайты утечек",
    "ИИ в атаках"
  ],
  "sectors": [
    "Здравоохранение",
    "Ритейл",
    "Промышленность",
    "Технологии"
  ],
  "regions": [
    "Глобально",
    "США",
    "Великобритания"
  ],
  "tldr": "По подсчёту Comparitech, в ноябре 2026 года группировки-вымогатели заявили о 1122 атаках — это максимум за всё время наблюдений и на 7,4% больше октябрьского рекорда (1040). Подтверждены жертвами пока 74 атаки. Лидером стала новая группа N0n (124 названных жертвы), опередившая The Gentlemen и Qilin.",
  "summary": "Comparitech ведёт ежемесячный учёт заявлений группировок-вымогателей на сайтах утечек и отдельно — атак, подтверждённых самими организациями. В ноябре 2026 года заявлено 1122 атаки против 1040 в октябре, подтверждено 74. Заметно выросли атаки на здравоохранение: на медицинские учреждения — на 8% месяц к месяцу, на компании отрасли без оказания медпомощи — на 41%. N0n, впервые замеченная в сентябре, сделала за месяц 180 публикаций, но назвала жертв лишь в 124 из них: группа сначала анонсирует жертву по отрасли и стране, а через неделю публикует название — например, британского ритейлера Next plc, — чтобы давить на жертву до раскрытия данных. The Gentlemen — второе место (116 атак, −18% к октябрю) и наибольшее число подтверждённых атак; INC — 82 (+183%), Qilin — 78 (−40%). Появились и новые группы: PixelLeaks (43), Soul (29), Aoqin (20), Inception (14), Curious Worm (13). Руководитель исследований данных Comparitech Ребекка Муди связывает быстрый рост N0n с тем, что ИИ позволяет группам ускорять эксплуатацию уязвимостей, поиск утёкших учётных данных и фишинговые рассылки; за первые сутки декабря уже зафиксировано более 120 заявлений.",
  "key_findings": [
    "1122 заявленные атаки в ноябре 2026 года — новый месячный рекорд, +7,4% к октябрю (1040); подтверждены жертвами 74.",
    "Новая группа N0n (с сентября 2026 года) возглавила рейтинг со 124 названными жертвами при 180 публикациях за месяц, обогнав The Gentlemen и Qilin.",
    "N0n сначала анонсирует жертву по отрасли и стране и раскрывает название через неделю, усиливая давление (пример — Next plc).",
    "Далее следуют The Gentlemen (116, −18%; больше всего подтверждённых атак), INC (82, +183%) и Qilin (78, −40%); на рынок вышли PixelLeaks, Soul, Aoqin, Inception и Curious Worm.",
    "Атаки на медицинские учреждения выросли на 8% месяц к месяцу, на прочие компании сферы здравоохранения — на 41%.",
    "Comparitech объясняет ускорение использованием ИИ для эксплуатации уязвимостей, поиска утёкших учётных данных и фишинга."
  ],
  "stats": [
    {
      "value": "1122",
      "label": "заявленные атаки в ноябре 2026 года"
    },
    {
      "value": "+7,4%",
      "label": "к прежнему рекорду октября (1040)"
    },
    {
      "value": "74",
      "label": "атаки подтверждены жертвами"
    },
    {
      "value": "124",
      "label": "названные жертвы N0n — лидера месяца"
    }
  ],
  "actors": [
    "N0n",
    "The Gentlemen",
    "INC",
    "Qilin",
    "PixelLeaks",
    "Soul",
    "Aoqin",
    "Inception",
    "Curious Worm"
  ],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1486",
    "T1657",
    "T1190",
    "T1078",
    "T1566"
  ],
  "recommendations": [
    "Сократить окно эксплуатации: ускорить установку исправлений на внешних сервисах, учитывая, что группировки автоматизируют поиск уязвимостей с помощью ИИ.",
    "Отслеживать утечки корпоративных учётных данных и принудительно менять скомпрометированные пароли, внедрить MFA для удалённого доступа.",
    "Мониторить сайты утечек и анонсы вида «отрасль + страна» как ранний сигнал возможной компрометации своей организации или подрядчиков.",
    "Медицинским организациям и компаниям отрасли — проверить сегментацию и резервные копии с учётом резкого роста атак на сектор."
  ],
  "why_it_matters": "Рекорд по заявленным атакам в двух месяцах подряд и быстрый взлёт новой группы показывают, что барьер входа на рынок вымогательства снижается, а атаки масштабируются быстрее; при этом лишь малая доля заявлений подтверждается, что важно учитывать при оценке статистики.",
  "source_note": "Сайт Comparitech блокирует автоматическую загрузку; выжимка сделана по заметке Infosecurity Magazine от 03.12.2026 с данными и цитатами Comparitech, сверено с фрагментами отчёта в поисковой выдаче. Данные основаны на заявлениях группировок и не все подтверждены жертвами.",
  "en": {
    "tldr": "Comparitech counted 1,122 attacks claimed by ransomware groups in November 2026, the highest monthly total on record and 7.4% above October's record of 1,040. So far 74 have been confirmed by victims. The new group N0n led with 124 named victims, overtaking The Gentlemen and Qilin.",
    "summary": "Comparitech tracks monthly claims posted by ransomware groups on leak sites and, separately, attacks confirmed by the organisations themselves. In November 2026 there were 1,122 claimed attacks versus 1,040 in October, with 74 confirmed. Attacks on healthcare rose notably: up 8% month on month against healthcare providers and 41% against healthcare businesses that do not provide care. N0n, first seen in September, made 180 posts in the month but named victims in only 124: it first teases a victim by industry and country and publishes the name a week later, for example UK retailer Next plc, to pressure victims before disclosure. The Gentlemen came second (116 attacks, down 18% on October) with the most confirmed attacks; INC had 82 (up 183%) and Qilin 78 (down 40%). New groups also appeared: PixelLeaks (43), Soul (29), Aoqin (20), Inception (14) and Curious Worm (13). Comparitech head of data research Rebecca Moody links N0n's rapid rise to AI letting groups speed up vulnerability exploitation, leaked credential discovery and phishing; more than 120 claims were recorded in the first day of December alone.",
    "key_findings": [
      "1,122 claimed attacks in November 2026, a new monthly record and 7.4% above October (1,040); 74 confirmed by victims.",
      "The new group N0n (active since September 2026) topped the ranking with 124 named victims out of 180 posts in the month, overtaking The Gentlemen and Qilin.",
      "N0n first teases a victim by industry and country and reveals the name a week later to increase pressure (example: Next plc).",
      "Next came The Gentlemen (116, down 18%; most confirmed attacks), INC (82, up 183%) and Qilin (78, down 40%); PixelLeaks, Soul, Aoqin, Inception and Curious Worm entered the scene.",
      "Attacks on healthcare providers rose 8% month on month and on other healthcare businesses by 41%.",
      "Comparitech attributes the acceleration to AI being used for vulnerability exploitation, leaked credential discovery and phishing."
    ],
    "stats": [
      {
        "value": "1,122",
        "label": "claimed attacks in November 2026"
      },
      {
        "value": "+7.4%",
        "label": "versus October's previous record (1,040)"
      },
      {
        "value": "74",
        "label": "attacks confirmed by victims"
      },
      {
        "value": "124",
        "label": "named victims of N0n, the month's leader"
      }
    ],
    "recommendations": [
      "Shrink the exploitation window by patching internet-facing services faster, given that groups automate vulnerability discovery with AI.",
      "Monitor for leaked corporate credentials, force resets of compromised passwords and enforce MFA for remote access.",
      "Watch leak sites and 'industry plus country' teasers as an early signal of possible compromise of your organisation or suppliers.",
      "Healthcare providers and businesses should review segmentation and backups given the sharp rise in attacks on the sector."
    ],
    "why_it_matters": "Record claimed attacks two months in a row and the rapid rise of a new group show that the barrier to entry into ransomware is falling and attacks are scaling faster; at the same time only a small share of claims is confirmed, which matters when interpreting the statistics.",
    "source_note": "The Comparitech site blocks automated access; the summary is based on Infosecurity Magazine coverage of 3 December 2026 with Comparitech data and quotes, cross-checked with report excerpts in search results. The data is based on group claims, not all of which are confirmed by victims."
  }
});
