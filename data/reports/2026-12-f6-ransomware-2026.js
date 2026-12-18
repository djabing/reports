RDB.add({
  "id": "2026-12-f6-ransomware-2026",
  "vendor": "f6",
  "title": "Взломать и уничтожить: количество кибератак вымогателей на крупный бизнес в России за год увеличилось на 12%",
  "title_ru": "F6: итоги 2026 года по вымогателям — атак на крупный бизнес на 12% больше, доля диверсий выросла до 20%, общее число атак впервые снизилось на 20%",
  "url": "https://www.f6.ru/media-center/press-releases/ransomware-2026/",
  "pdf_url": "",
  "published": "2026-12-17",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "ransomware",
  "lang": "ru",
  "importance": 3,
  "tier": "key",
  "tags": [
    "программы-вымогатели",
    "вайпер",
    "хактивисты",
    "сайты утечек",
    "постквантовая криптография",
    "вайбкодинг"
  ],
  "sectors": [
    "Производство",
    "ИТ",
    "Ритейл",
    "Здравоохранение",
    "Энергетика",
    "Телеком"
  ],
  "regions": [
    "Россия",
    "СНГ"
  ],
  "actors": [
    "Bearlyfy",
    "THOR/Vantacore",
    "CAS/hacking_cat",
    "Masque",
    "Sent1nel",
    "3119/Aventurine",
    "AyazL0CKER/WestReconquista",
    "Proton/Shinra",
    "C77L",
    "Mimic/Pay2Key",
    "Aur0ra",
    "Хакерський кiт",
    "Ukrainian Cyber Alliance",
    "Belarusian Cyber-Partisans",
    "Silent Crow"
  ],
  "malware": [
    "LockBit 3 Black",
    "Babuk",
    "Sauron"
  ],
  "cves": [],
  "ttps": [
    "T1190",
    "T1486",
    "T1485",
    "T1657"
  ],
  "tldr": "По предварительным итогам F6, в 2026 году общее число атак вымогателей и вайперов на российские компании впервые снизилось — на 20%, но атак на крупный бизнес стало на 12% больше, а доля атак с целью уничтожения инфраструктуры выросла с 15% до 20%. Рекордный первоначальный выкуп — 50 BTC (около 304 млн руб.) — запросила группировка Bearlyfy; проукраинские группы переходят с LockBit 3 Black и Babuk на собственные шифровальщики, написанные с помощью ИИ.",
  "summary": "По данным Лаборатории цифровой криминалистики F6, снижение общего числа атак связано с влиянием геополитики на восточные группировки, массово атаковавшие малый и средний бизнес (атак на МСБ стало на 30% меньше). Проукраинские группы, напротив, выбирают компании с многомиллиардными оборотами: самыми активными были Bearlyfy/ЛАБУБУ (не менее 40 атак), THOR/Vantacore (не менее 22) и CAS/hacking_cat (не менее 10). В 80% инцидентов целью был выкуп, в 20% — диверсия (10% в 2024 году, 15% в 2025-м). Типичные первоначальные требования — от $50 тыс. до $500 тыс., для МСБ — от $3 тыс. до $50 тыс.; платят 8% жертв, иногда добиваясь скидки на 30–50%. В топе отраслей — производство и инжиниринг (20,2%), ИТ (11,2%) и сфера услуг (9,0%); пострадали как минимум три больницы, во втором полугодии прошла волна атак на провайдеров. Выросла доля атак через уязвимости публичных сервисов. В декабре обнаружен вымогатель Sauron с постквантовым алгоритмом ML-KEM. Минимум восемь политически мотивированных групп провели хотя бы одну атаку с шифровальщиком, а сайты утечек (DLS) появились у THOR/Vantacore, AuditTeam, BagIRA, AyazL0CKER/WestReconquista и BlackFL. Подробный годовой отчёт F6 обещает в начале 2027 года.",
  "key_findings": [
    "Общее число атак вымогателей и вайперов на российские компании впервые снизилось — на 20% к 2025 году (после роста на 15% в 2025-м и 44% в 2024-м).",
    "Атак на крупный бизнес стало на 12% больше, на малый и средний — на 30% меньше; самая активная группа — Bearlyfy (не менее 40 атак).",
    "Доля атак с целью разрушения инфраструктуры выросла до 20% (15% в 2025 году, 10% в 2024-м).",
    "Рекорд первоначального выкупа — 50 BTC (около 304 млн руб.) от Bearlyfy; выкуп заплатили 8% атакованных компаний.",
    "Проукраинские группы отказываются от LockBit 3 Black и Babuk в пользу собственных шифровальщиков, созданных с помощью ИИ; появился вымогатель Sauron с постквантовым ML-KEM.",
    "Сайты утечек появились как минимум у пяти групп, атакующих Россию и СНГ, — в конце 2025 года таких ресурсов не было ни у одной."
  ],
  "stats": [
    {
      "value": "+12%",
      "label": "атак вымогателей на крупный бизнес за год"
    },
    {
      "value": "−20%",
      "label": "общее число атак вымогателей и вайперов к 2025 году"
    },
    {
      "value": "20%",
      "label": "доля атак с целью уничтожения инфраструктуры"
    },
    {
      "value": "8%",
      "label": "атакованных компаний заплатили выкуп"
    }
  ],
  "recommendations": [
    "Приоритетно закрывать уязвимости в публично доступных сервисах — их эксплуатация стала более частым вектором первоначального доступа.",
    "Готовиться не только к шифрованию, но и к уничтожению инфраструктуры: изолированные резервные копии и планы восстановления.",
    "Учитывать риск двойного вымогательства и публикации данных на DLS-ресурсах при планировании реагирования."
  ],
  "why_it_matters": "Годовые итоги F6 фиксируют смену профиля угрозы в России: меньше массовых атак на МСБ, больше целевых атак на крупный бизнес с политической мотивацией и разрушительными целями, а ИИ ускоряет создание собственных шифровальщиков.",
  "source_note": "Пресс-релиз F6 от 17.12.2026 с предварительными итогами года (данные Лаборатории цифровой криминалистики и департамента Threat Intelligence F6); подробный отчёт ожидается в начале 2027 года.",
  "en": {
    "title": "Hack and destroy: ransomware attacks on large businesses in Russia rose 12% in a year",
    "tldr": "According to F6's preliminary results, the total number of ransomware and wiper attacks on Russian companies fell for the first time in 2026, by 20%, but attacks on large businesses rose 12% and the share of attacks aimed at destroying infrastructure grew from 15% to 20%. The record initial ransom of 50 BTC (about RUB 304 million) was demanded by Bearlyfy; pro-Ukrainian groups are moving from LockBit 3 Black and Babuk to their own AI-written ransomware.",
    "summary": "According to F6's Digital Forensics Lab, the overall decline reflects the impact of geopolitics on eastern groups that mass-targeted small and medium businesses (attacks on SMBs fell 30%). Pro-Ukrainian groups, by contrast, chose companies with multi-billion turnovers: the most active were Bearlyfy (at least 40 attacks), THOR/Vantacore (at least 22) and CAS/hacking_cat (at least 10). In 80% of incidents the goal was ransom and in 20% sabotage (10% in 2024, 15% in 2025). Typical initial demands were USD 50,000-500,000, or USD 3,000-50,000 for SMBs; 8% of victims paid, sometimes negotiating 30-50% discounts. Top sectors were manufacturing and engineering (20.2%), IT (11.2%) and services (9.0%); at least three hospitals were hit and a wave of attacks on ISPs followed in the second half. The share of attacks via vulnerabilities in public-facing services grew. In December the Sauron ransomware was found using the post-quantum ML-KEM algorithm. At least eight politically motivated groups carried out at least one ransomware attack, and leak sites (DLS) appeared for THOR/Vantacore, AuditTeam, BagIRA, AyazL0CKER/WestReconquista and BlackFL. F6 plans a detailed annual report in early 2027.",
    "key_findings": [
      "The total number of ransomware and wiper attacks on Russian companies fell for the first time, by 20% versus 2025 (after growth of 15% in 2025 and 44% in 2024).",
      "Attacks on large businesses rose 12% while attacks on SMBs fell 30%; the most active group was Bearlyfy (at least 40 attacks).",
      "The share of attacks aimed at destroying infrastructure rose to 20% (15% in 2025, 10% in 2024).",
      "The record initial ransom was 50 BTC (about RUB 304 million) from Bearlyfy; 8% of attacked companies paid.",
      "Pro-Ukrainian groups are abandoning LockBit 3 Black and Babuk for their own AI-built ransomware; the Sauron ransomware uses post-quantum ML-KEM.",
      "Leak sites appeared for at least five groups attacking Russia and the CIS, whereas none had such resources at the end of 2025."
    ],
    "stats": [
      {
        "value": "+12%",
        "label": "ransomware attacks on large businesses year on year"
      },
      {
        "value": "-20%",
        "label": "total ransomware and wiper attacks versus 2025"
      },
      {
        "value": "20%",
        "label": "share of attacks aimed at destroying infrastructure"
      },
      {
        "value": "8%",
        "label": "of attacked companies paid the ransom"
      }
    ],
    "recommendations": [
      "Prioritise patching public-facing services, whose exploitation has become a more frequent initial access vector.",
      "Prepare not only for encryption but for infrastructure destruction: isolated backups and recovery plans.",
      "Factor in double extortion and data publication on leak sites when planning incident response."
    ],
    "why_it_matters": "F6's annual results show a shift in the threat profile in Russia: fewer mass attacks on SMBs and more targeted, politically motivated and destructive attacks on large businesses, with AI speeding up the creation of custom ransomware.",
    "source_note": "F6 press release of 17 Dec 2026 with preliminary annual results (data from F6's Digital Forensics Lab and Threat Intelligence department); a detailed report is expected in early 2027."
  }
});
