RDB.add({
  "id": "2026-12-bitdefender-threat-debrief-december",
  "vendor": "bitdefender",
  "title": "Bitdefender Threat Debrief | December 2026",
  "title_ru": "Bitdefender Threat Debrief, декабрь 2026: 1128 жертв вымогателей за ноябрь и новая группа WhiteArmor",
  "url": "https://www.bitdefender.com/en-au/blog/businessinsights/bitdefender-threat-debrief-december-2026",
  "pdf_url": "",
  "published": "2026-12-08",
  "date_precision": "day",
  "added": "2026-12-16",
  "type": "ransomware",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "программы-вымогатели",
    "сайты утечек",
    "инсайдеры",
    "ежемесячный обзор"
  ],
  "sectors": [
    "Здравоохранение",
    "Производство",
    "Транспорт"
  ],
  "regions": [
    "Глобально",
    "Северная Америка",
    "Латинская Америка"
  ],
  "actors": [
    "WhiteArmor",
    "N0n",
    "The Gentlemen",
    "Qilin",
    "INC Ransom",
    "Eclipse",
    "NoName057(16)"
  ],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1078",
    "T1110",
    "T1190",
    "T1567",
    "T1657"
  ],
  "tldr": "По данным сайтов утечек, в ноябре 2026 года вымогатели заявили о 1128 жертвах (без сомнительных заявлений N0n — чуть менее 1100). Главная тема — новая группа WhiteArmor: только кража данных, суммарные требования выкупа более 35 млн долларов и вербовка инсайдеров.",
  "summary": "Ежемесячный обзор Bitdefender за 1–30 ноября объединяет данные сайтов утечек и открытые источники. WhiteArmor появилась в октябре 2026 года, атакует средний и крупный бизнес в Северной и Южной Америке (транспорт, здравоохранение, технологии) и за несколько недель выставила требований более чем на 35 млн долларов. Доступ она получает через украденные и слабые пароли и устаревшие системы, шифровальщик не использует, а через проект «Trojan» вербует инсайдеров с доступом к IAM, VPN, облакам и DevOps; партнёрам предлагает до 95% выручки. В топ-10 семейств — N0n, The Gentlemen, Qilin, INC Ransom и новые PixelLeaks и SoulGroup; заявления N0n выглядят завышенными. Здравоохранение — на втором месте среди отраслей, в производстве жертв стало больше. Также описаны аресты участников сети, связанной с Conti, ребрендинг LostTrust в Eclipse и аудиосообщения группы BYOD.",
  "key_findings": [
    "В ноябре 2026 года на сайтах утечек заявлено 1128 жертв; часть заявлений N0n, вероятно, фиктивна.",
    "WhiteArmor работает без шифрования — только кража данных и вымогательство, суммарные требования превысили 35 млн долларов.",
    "Группа открыто вербует инсайдеров для доступа к IAM, VPN, облакам и DevOps-средам.",
    "Здравоохранение — вторая по числу жертв отрасль; транспорт выпал из топ-10, производство выросло.",
    "LostTrust оказалась предыдущей версией Eclipse — общая C2-инфраструктура подтвердила ребрендинг."
  ],
  "stats": [
    {
      "value": "1128",
      "label": "заявленных жертв вымогателей за ноябрь 2026"
    },
    {
      "value": "35 млн $+",
      "label": "суммарные требования WhiteArmor за несколько недель"
    },
    {
      "value": "40 млн $+",
      "label": "выкупы, собранные сетью, связанной с Conti, участников которой задержали"
    }
  ],
  "recommendations": [
    "Включить MFA для VPN и RDP и ввести строгую парольную политику с ротацией.",
    "Вести инвентаризацию систем и базовые конфигурации, своевременно обновлять устаревшие системы.",
    "Проверять заявления вымогателей о краже данных до принятия решений и мониторить появление своих данных.",
    "Хранить офлайн-копии и регулярно проверять восстановление."
  ],
  "why_it_matters": "Модель «кража без шифрования» и вербовка инсайдеров делают бесполезной ставку только на резервные копии: защищать нужно доступ и сами данные.",
  "source_note": "Ежемесячный обзор Bitdefender (автор — Jade Brown) от 08.12.2026; данные сайтов утечек — заявления преступников, которые Bitdefender не может полностью проверить. Полная региональная разбивка приведена только на графике.",
  "en": {
    "tldr": "Leak-site data show ransomware groups claimed 1,128 victims in November 2026 (just under 1,100 excluding dubious N0n claims). The lead story is the new WhiteArmor group: data theft only, combined ransom demands above $35 million and insider recruitment.",
    "summary": "Bitdefender's monthly debrief for 1-30 November combines leak-site data with open-source reporting. WhiteArmor emerged in October 2026, hits mid-size and large organisations in North and South America (transportation, healthcare, technology) and issued more than $35 million in demands within weeks. It gains access through stolen and weak passwords and outdated systems, uses no encryptor, recruits insiders with IAM, VPN, cloud and DevOps access via its 'Project Trojan', and offers affiliates up to 95% of proceeds. The top 10 families include N0n, The Gentlemen, Qilin, INC Ransom and newcomers PixelLeaks and SoulGroup; N0n's claims appear inflated. Healthcare ranks second among sectors and manufacturing victims increased. The report also covers arrests linked to a Conti-related network, LostTrust being an earlier iteration of Eclipse, and BYOD ransomware's audio messages.",
    "key_findings": [
      "1,128 victims were claimed on leak sites in November 2026; some N0n claims are likely fabricated.",
      "WhiteArmor operates without encryption, relying on data theft and extortion, with combined demands over $35 million.",
      "The group openly recruits insiders for access to IAM, VPN, cloud and DevOps environments.",
      "Healthcare is the second most-hit sector; transportation dropped out of the top 10 while manufacturing grew.",
      "LostTrust turned out to be an earlier version of Eclipse, with shared C2 infrastructure confirming the rebrand."
    ],
    "stats": [
      {
        "value": "1,128",
        "label": "claimed ransomware victims in November 2026"
      },
      {
        "value": "$35M+",
        "label": "combined WhiteArmor demands within several weeks"
      },
      {
        "value": "$40M+",
        "label": "ransom collected by the Conti-linked network whose members were arrested"
      }
    ],
    "recommendations": [
      "Enforce MFA on VPN and RDP and a strong password policy with rotation.",
      "Maintain system inventories and configuration baselines and update legacy systems promptly.",
      "Validate data-theft claims before acting and monitor for your data appearing online.",
      "Keep offline backups and test restores regularly."
    ],
    "why_it_matters": "Theft-without-encryption and insider recruitment make backups alone insufficient: access and the data itself must be protected.",
    "source_note": "Bitdefender monthly debrief by Jade Brown, 8 Dec 2026; leak-site data are criminals' own claims that Bitdefender cannot fully verify. The full regional breakdown is shown only in a chart."
  }
});
