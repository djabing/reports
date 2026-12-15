RDB.add({
  "id": "2026-12-unit42-booba-project-healthcare",
  "vendor": "unit42",
  "title": "Booba Project: A New Extortion Group Targeting Healthcare",
  "title_ru": "Booba Project: новая группа вымогателей с упором на здравоохранение — почти 100 жертв за полгода",
  "url": "https://unit42.paloaltonetworks.com/booba-project-extortion/",
  "pdf_url": "",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-15",
  "type": "ransomware",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "шифровальщики",
    "двойное вымогательство",
    "здравоохранение",
    "сегментация IT/OT"
  ],
  "sectors": [
    "Здравоохранение",
    "Госсектор",
    "Образование и наука",
    "Коммунальные услуги"
  ],
  "regions": [
    "США",
    "Канада",
    "Европа"
  ],
  "actors": [
    "Booba Project (CL-CRI-1316)"
  ],
  "malware": [
    "Booba ransomware"
  ],
  "cves": [],
  "ttps": [
    "T1078",
    "T1133",
    "T1021.001",
    "T1047",
    "T1486",
    "T1567"
  ],
  "tldr": "Unit 42 описала кластер CL-CRI-1316 — частную группу вымогателей Booba Project, появившуюся летом 2026 года. К 9 декабря на её сайте утечек числилось 95 жертв (по подсчётам SOCRadar — 114), около 30% — медицинские организации.",
  "summary": "Группа впервые замечена на Tor-сайте утечек в конце июня 2026 года, хотя по уведомлениям об утечках одной из жертв проникновения начались ещё 28 мая. После затишья в августе–сентябре активность резко выросла в октябре. Признаков модели RaaS нет: ни объявлений о наборе партнёров, ни присутствия на форумах или в Telegram — вероятно, закрытая сеть; связи с государствами не выявлено. Схема — двойное вымогательство: кража данных до шифрования (расширение .booba, записка booba.txt в подчёркнуто вежливом «сервисном» тоне), есть Linux-версия, бесплатного дешифратора нет. Около 70% жертв с известной географией — в США, далее Канада, Швейцария, Франция, Германия, Мексика, Великобритания, Россия, Испания, Нидерланды. Помимо здравоохранения (около 30% — медгруппы, больницы, дома престарелых) атакованы более десятка муниципальных органов и коммунальных служб, школьные округа, университет, юрфирмы; ThreatDown в ноябре описала инцидент, когда шифровальщик распространился с водоочистной станции в сеть местной администрации. Первичный доступ — учётные данные из логов инфостилеров, открытый RDP и скомпрометированный VPN; перемещение — RDP и WMI. Анонимизированные кейсы показывают, что сегментация клинических и административных сетей позволила одной медицинской школе сохранить уход за пациентами.",
  "key_findings": [
    "Booba Project выросла от нескольких жертв летом до 95 на сайте утечек к 9 декабря 2026 года (114 по данным SOCRadar).",
    "Около 30% заявленных жертв — медицинские организации; также атакованы муниципалитеты, коммунальные службы, школы и юрфирмы.",
    "Группа не работает по модели RaaS и не присутствует на форумах — вероятна закрытая сеть по приглашениям.",
    "Первичный доступ — учётные данные из логов инфостилеров, открытый RDP и скомпрометированный VPN; перемещение — RDP и WMI.",
    "Бесплатного дешифратора нет; есть версия для Linux."
  ],
  "stats": [
    {
      "value": "95",
      "label": "жертв на сайте утечек на 9 декабря 2026 (114 по SOCRadar)"
    },
    {
      "value": "~30%",
      "label": "жертв — организации здравоохранения"
    },
    {
      "value": "~70%",
      "label": "жертв с известной географией — в США"
    },
    {
      "value": "53 дня",
      "label": "от обнаружения до публикации жертвы на сайте утечек в одном из кейсов"
    }
  ],
  "recommendations": [
    "Жёстко отделить клинические системы и медицинские устройства от административных, академических и биллинговых сетей.",
    "Ввести фишингоустойчивую MFA для VPN и порталов подрядчиков, убрать RDP из интернета и отслеживать утечки корпоративных учётных данных.",
    "Держать изолированные неизменяемые резервные копии для Windows и Linux и регулярно проверять восстановление.",
    "Заранее согласовать с юристами и коммуникациями порядок уведомления регуляторов и пациентов."
  ],
  "why_it_matters": "Новая группа быстро набирает темп и сознательно бьёт по медицине и муниципальным службам с ограниченными бюджетами, где простои опасны для жизни.",
  "source_note": "Unit 42 (Palo Alto Networks), 14.12.2026; выжимка по полному тексту. Счётчики жертв основаны на публичных сайтах утечек и внешних трекерах, кейсы синтезированы из публичных уведомлений.",
  "en": {
    "tldr": "Unit 42 profiled cluster CL-CRI-1316, the private extortion group Booba Project that emerged in summer 2026. By 9 December its leak site listed 95 victims (114 according to SOCRadar), about 30% of them healthcare organisations.",
    "summary": "The group was first seen on a Tor leak site in late June 2026, though breach notifications from one victim indicate intrusions began as early as 28 May. After a quiet August and September, activity surged in October. There are no signs of a RaaS model: no affiliate recruitment, forum or Telegram presence, suggesting an invite-only network; no nation-state links were found. It uses double extortion: data theft before encryption (.booba extension, booba.txt note in a polite 'service' tone); a Linux variant exists and there is no free decryptor. About 70% of geographically identified victims are in the US, followed by Canada, Switzerland, France, Germany, Mexico, the UK, Russia, Spain and the Netherlands. Besides healthcare (around 30%: medical groups, hospitals, senior care), victims include over a dozen municipal bodies and utilities, school districts, a university and law firms; in November ThreatDown described an incident where the ransomware spread from a water treatment plant into a local government network. Initial access relies on infostealer credentials, exposed RDP and compromised VPN; lateral movement uses RDP and WMI. Anonymised cases show that clinical/administrative segmentation allowed one medical school to keep patient care running.",
    "key_findings": [
      "Booba Project grew from a handful of victims in summer to 95 on its leak site by 9 December 2026 (114 per SOCRadar).",
      "About 30% of claimed victims are healthcare organisations; municipalities, utilities, schools and law firms were also hit.",
      "The group does not run a RaaS programme and has no forum presence, suggesting an invite-only network.",
      "Initial access comes from infostealer credentials, exposed RDP and compromised VPN; lateral movement uses RDP and WMI.",
      "There is no free decryptor; a Linux variant exists."
    ],
    "stats": [
      {
        "value": "95",
        "label": "victims on the leak site as of 9 Dec 2026 (114 per SOCRadar)"
      },
      {
        "value": "~30%",
        "label": "of victims are healthcare organisations"
      },
      {
        "value": "~70%",
        "label": "of geographically identified victims are in the US"
      },
      {
        "value": "53 days",
        "label": "from detection to leak-site listing in one case"
      }
    ],
    "recommendations": [
      "Strictly separate clinical systems and medical devices from administrative, academic and billing networks.",
      "Enforce phishing-resistant MFA on VPNs and vendor portals, remove internet-facing RDP and monitor for leaked corporate credentials.",
      "Keep isolated immutable backups for Windows and Linux and test restores regularly.",
      "Agree in advance with legal and communications teams on regulator and patient notification workflows."
    ],
    "why_it_matters": "A new group is gaining momentum fast and deliberately targets healthcare and municipal services with small budgets, where downtime endangers lives.",
    "source_note": "Unit 42 (Palo Alto Networks), 14 Dec 2026; summarised from the full text. Victim counts are based on public leak sites and external trackers; case studies are synthesised from public disclosures."
  }
});
