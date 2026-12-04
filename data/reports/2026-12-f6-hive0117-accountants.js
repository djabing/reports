RDB.add({
  "id": "2026-12-f6-hive0117-accountants",
  "vendor": "f6",
  "title": "Сезон охоты: киберпреступники еженедельно похищают через атаки на бухгалтеров 80–100 млн рублей",
  "title_ru": "F6: атаки на бухгалтеров приносят преступникам 80–100 млн рублей в неделю; Hive0117 перехватывает SMS через поддельный «Госсертификат»",
  "url": "https://www.f6.ru/media-center/press-releases/hive0117-evolution/",
  "pdf_url": "",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-04",
  "type": "phishing",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "ДБО",
    "банковские трояны",
    "фишинг",
    "RAT",
    "перехват SMS"
  ],
  "sectors": [
    "Финансы",
    "Все отрасли"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [
    "Hive0117"
  ],
  "malware": [
    "Hive0117.SmsStealer"
  ],
  "cves": [],
  "ttps": [
    "T1566.001",
    "T1204.002",
    "T1219",
    "T1056.001",
    "T1090",
    "T1636.004",
    "T1657"
  ],
  "tldr": "F6 оценивает, что в октябре–ноябре 2026 года преступники похищали через атаки на бухгалтеров российских компаний 80–100 млн рублей в неделю при среднем чеке 10–20 млн рублей. С августа группировка Hive0117 обходит SMS-подтверждение платежей: на экране ПК показывает QR-код, через который на телефон бухгалтера ставится Android-стилер под видом «Госсертификата». Пик атак ожидается в последние недели декабря.",
  "summary": "Атака начинается с фишингового письма от имени реальной (иногда скомпрометированной) организации с финансовой приманкой — счёт, акт сверки, задолженность; в архиве лежит троян, чаще RAT, дающий удалённый доступ к системе ДБО. Со второй половины 2026 года злоумышленники также пропускают трафик заражённых ПК через свои прокси-серверы. F6 описывает три сценария: при USB-токене платёж проводится сразу с заражённого компьютера; при SMS-подтверждении прокси подменяет страницу ДБО и показывает QR-код для установки Hive0117.SmsStealer, который становится SMS-приложением по умолчанию и выгружает всю переписку на сервер; если телефон заразить нельзя, бухгалтеру показывают поддельную форму ввода кода, и он подтверждает перевод злоумышленника в параллельной сессии. Деньги выводятся через дропов, добавленных в зарплатные и платёжные реестры, и через банки со слабым антифродом. Частота успешных атак выросла с 1–2 в месяц до почти ежедневных, скомпрометированных устройств может быть несколько тысяч, суммарный ущерб с начала года — несколько миллиардов рублей.",
  "key_findings": [
    "Ущерб от атак на финансовые подразделения — 80–100 млн рублей в неделю, средний чек успешной атаки — 10–20 млн рублей.",
    "Успешные атаки участились с 1–2 в месяц до почти ежедневных; суммарный ущерб с начала 2026 года оценивается в несколько миллиардов рублей.",
    "С августа 2026 года Hive0117 заражает телефоны бухгалтеров через QR-код на экране ПК: стилер под видом «Госсертификата» перехватывает все SMS.",
    "Прокси злоумышленников подменяет страницы ДБО, меняет отображаемый баланс и показывает поддельные формы ввода кода подтверждения.",
    "Деньги выводятся через дропов в платёжных реестрах и через банки со слабым антифродом; в одном случае банк остановил попытку вывода более 20 млн рублей."
  ],
  "stats": [
    {
      "value": "80–100 млн ₽",
      "label": "похищают через атаки на бухгалтеров еженедельно (октябрь–ноябрь 2026)"
    },
    {
      "value": "10–20 млн ₽",
      "label": "средний чек одной успешной атаки"
    },
    {
      "value": "3",
      "label": "сценария обхода защиты ДБО: USB-токен, SMS-стилер, поддельная форма кода"
    }
  ],
  "recommendations": [
    "Работать с ДБО с изолированного рабочего места с ограниченным доступом в интернет и не оставлять токен подписи в USB-порту.",
    "Не открывать архивы и файлы с двойным расширением (.PDF.EXE, .DOC.EXE, .LNK.EXE) от непроверенных отправителей; при подозрении на заражение отключать устройство от сети.",
    "Банкам — применять сессионный и транзакционный антифрод, учитывать наличие на телефоне клиента приложений, читающих SMS, и признаки удалённого подключения в веб-сессии."
  ],
  "why_it_matters": "Атаки на бухгалтерию стали поточными и обходят второй фактор по SMS, а в конце года, когда растёт число платежей, риск для компаний и банков максимален.",
  "source_note": "Пресс-релиз F6 (департаменты Fraud Protection и Threat Intelligence) от 03.12.2026; оценки ущерба — экспертные, без раскрытия методики подсчёта.",
  "en": {
    "title": "Hunting season: cybercriminals steal RUB 80-100 million weekly through attacks on accountants",
    "tldr": "F6 estimates that in October-November 2026 criminals stole RUB 80-100 million per week through attacks on accountants at Russian companies, with an average take of RUB 10-20 million per attack. Since August the Hive0117 group has bypassed SMS payment confirmation by showing a QR code on the PC screen that installs an Android stealer disguised as a 'government certificate' app on the accountant's phone. Attacks are expected to peak in the last weeks of December.",
    "summary": "The attack starts with a phishing email posing as a real (sometimes compromised) organisation with a financial lure such as an invoice, reconciliation statement or debt notice; the archive contains a trojan, most often a RAT, giving remote access to the online banking system. Since the second half of 2026 attackers have also routed infected PCs' traffic through their own proxy servers. F6 describes three scenarios: with a USB token the payment is made directly from the infected computer; with SMS confirmation the proxy alters the banking page and shows a QR code that installs Hive0117.SmsStealer, which becomes the default SMS app and uploads the whole message history to a server; if the phone cannot be infected, the accountant is shown a fake code entry form and unknowingly confirms the attacker's transfer in a parallel session. Money is cashed out via money mules added to payroll and payment batches and via banks with weak anti-fraud. Successful attacks grew from 1-2 a month to almost daily, compromised devices may number several thousand, and total losses since the start of the year are estimated at several billion roubles.",
    "key_findings": [
      "Losses from attacks on finance departments are RUB 80-100 million per week, with an average of RUB 10-20 million per successful attack.",
      "Successful attacks went from 1-2 a month to almost daily; total losses since early 2026 are estimated at several billion roubles.",
      "Since August 2026 Hive0117 has infected accountants' phones via a QR code on the PC screen: a stealer posing as a 'government certificate' app intercepts all SMS.",
      "The attackers' proxy alters online banking pages, changes the displayed balance and shows fake confirmation code forms.",
      "Funds are cashed out via mules in payment batches and banks with weak anti-fraud; in one case a bank stopped an attempt to withdraw more than RUB 20 million."
    ],
    "stats": [
      {
        "value": "RUB 80-100M",
        "label": "stolen weekly through attacks on accountants (October-November 2026)"
      },
      {
        "value": "RUB 10-20M",
        "label": "average take of one successful attack"
      },
      {
        "value": "3",
        "label": "scenarios for bypassing online banking protection: USB token, SMS stealer, fake code form"
      }
    ],
    "recommendations": [
      "Use online banking from an isolated workstation with restricted internet access and do not leave the signing token plugged into a USB port.",
      "Do not open archives or double-extension files (.PDF.EXE, .DOC.EXE, .LNK.EXE) from unverified senders; disconnect a suspected infected device from the network.",
      "Banks should apply session and transaction anti-fraud and account for SMS-reading apps on clients' phones and signs of remote access in web sessions."
    ],
    "why_it_matters": "Attacks on accounting departments have become industrialised and bypass SMS second factors, and the year-end surge in payments makes the risk for companies and banks highest.",
    "source_note": "F6 press release (Fraud Protection and Threat Intelligence departments), 3 December 2026; loss figures are expert estimates without a disclosed methodology."
  }
});
