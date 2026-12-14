RDB.add({
  "id": "2026-12-volexity-stormbamboo-nepal-flood-phishing",
  "vendor": "volexity",
  "title": "StormBamboo Exploits a Disaster in Nepal for Targeted Spear Phishing",
  "title_ru": "Volexity: StormBamboo (Evasive Panda, Daggerfly) использует наводнение в Непале и Тибете для целевого фишинга — загрузчик HEADACHE и Sliver, более 200 целей",
  "url": "https://www.volexity.com/blog/2026/12/10/stormbamboo-exploits-a-disaster-in-nepal-for-targeted-spear-phishing/",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-14",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "целевой фишинг",
    "скомпрометированная инфраструктура",
    "Mark of the Web",
    "DLL sideloading",
    "атака типа watering hole"
  ],
  "sectors": [
    "НКО и гражданское общество",
    "Госсектор",
    "СМИ"
  ],
  "regions": [
    "Непал",
    "Индия",
    "Тайвань",
    "Южная Азия"
  ],
  "tldr": "Через неделю после наводнения в Непале и Тибете 26 августа 2026 года группировка StormBamboo разослала более чем 200 адресатам, в основном тибетским и непальским организациям, письма с просьбой помочь проверить списки погибших. Письма шли со взломанного ящика правительства провинции Багмати, а ссылка вела на архив на взломанном индийском сайте с загрузчиком HEADACHE, который запускает Sliver.",
  "summary": "Volexity отслеживает StormBamboo (ранее StormCloud; пересекается с Evasive Panda, Daggerfly, Bronze Highland) более десяти лет; группа целенаправленно атакует тибетское и другие сообщества, которые власти Китая относят к «пяти ядам». В сентябрьской кампании письма с темами о «срочной гуманитарной проверке» отправлялись со скомпрометированного ящика правительства провинции Багмати, где произошло бедствие, и содержали ссылку на Information on the deceased.tar.gz на взломанном сайте AIIMS Raipur. Внутри tar.gz лежит ZIP с загрузчиком HEADACHE (ранее описан как RoxWrapper): двойная упаковка нужна, чтобы при распаковке Проводником Windows терялась метка Mark of the Web и SmartScreen не предупреждал пользователя. HEADACHE скачивает упакованный Donut шелл-код Sliver с blog.tibetanmonasteries[.]com, который же служит C2. С марта по сентябрь 2026 года Volexity видела ещё пять фишинговых волн с HEADACHE и Sliver: письма от взломанных ящиков индийского ИТ-провайдера и тайваньской больницы, учётных записей Proton Mail под видом Канцелярии Далай-ламы, вредоносный DOCX с OLE-объектом. В июне группа распространяла VShell через поддельный сайт VPN-клиента, а в июле — VShell и Rust-версию NIMPLANT через взломанный сайт тибетского новостного издания. 2026 год — первый, когда Volexity наблюдает у StormBamboo использование Sliver.",
  "key_findings": [
    "Письма о проверке списков погибших отправлены более чем 200 целям со взломанного ящика правительства непальской провинции Багмати.",
    "Вредоносные файлы размещались на взломанных сайтах индийских госорганов, AIIMS Raipur, BSNL и Jaze Networks; доступ к ним группа переиспользует месяцами.",
    "Цепочка tar.gz → ZIP → HEADACHE обходит Mark of the Web; HEADACHE загружает Sliver в память, вероятно, это общий инструмент нескольких китайских операторов.",
    "С марта по сентябрь 2026 года — ещё пять фишинговых кампаний; в одной из них за неделю более 500 целей получили восемь писем.",
    "Арсенал расширен открытыми и коммерческими инструментами: Sliver (впервые у группы), VShell и NIMPLANT; доставка — через поддельный сайт VPN-клиента и взлом тибетского новостного сайта.",
    "Volexity со средней уверенностью считает StormBamboo частью более крупной структуры с несколькими рабочими группами."
  ],
  "stats": [
    {
      "value": ">200",
      "label": "целей в кампании с темой наводнения"
    },
    {
      "value": "5",
      "label": "дополнительных фишинговых волн с HEADACHE и Sliver"
    },
    {
      "value": ">500",
      "label": "целей в кампании конца марта 2026 года"
    }
  ],
  "actors": [
    "StormBamboo",
    "Evasive Panda",
    "Daggerfly"
  ],
  "malware": [
    "HEADACHE",
    "Sliver",
    "VShell",
    "NIMPLANT",
    "MACMA",
    "POCOSTICK"
  ],
  "cves": [],
  "ttps": [
    "T1566.002",
    "T1566.001",
    "T1586.002",
    "T1584.004",
    "T1553.005",
    "T1574.002",
    "T1189",
    "T1204.002"
  ],
  "recommendations": [
    "Включить мониторинг электронной почты с YARA-сканированием вложений и ссылок; использовать опубликованные Volexity индикаторы и сигнатуры.",
    "Относиться с подозрением к срочным письмам на темы бедствий даже от знакомых государственных адресов и проверять запросы по другому каналу.",
    "Блокировать или проверять вложенные архивы (tar.gz, ZIP, RAR) и ярлыки LNK, которые могут обходить Mark of the Web и SmartScreen."
  ],
  "why_it_matters": "Кампания показывает, как группировка сочетает эксплуатацию гуманитарной катастрофы с доверенными взломанными ящиками и сайтами госорганов, что резко повышает успех фишинга против НКО и сообществ.",
  "source_note": "Выжимка по блогу Volexity (авторы Чарли Гарднер и Поль Расканьер) от 10 декабря 2026 года; индикаторы и YARA-правила опубликованы Volexity отдельно. Атрибуция и оценки уверенности — по данным вендора.",
  "en": {
    "title": "StormBamboo Exploits a Disaster in Nepal for Targeted Spear Phishing",
    "tldr": "A week after the 26 August 2026 Nepal-Tibet floods, StormBamboo emailed more than 200 targets, mostly Tibetan and Nepalese organisations, asking for help verifying casualties. The emails came from a compromised Bagmati Provincial Government account and linked to an archive on a compromised Indian website containing the HEADACHE loader, which runs Sliver.",
    "summary": "Volexity has tracked StormBamboo (formerly StormCloud; overlapping with Evasive Panda, Daggerfly and Bronze Highland) for over a decade; the group consistently targets Tibetan and other communities the Chinese government classes as the \"Five Poisons\". In the September campaign, emails with urgent humanitarian verification subjects were sent from a compromised account of the Bagmati provincial government, where the disaster occurred, linking to Information on the deceased.tar.gz on a compromised AIIMS Raipur website. The tar.gz contains a ZIP with the HEADACHE loader (previously described as RoxWrapper); the nesting means Windows Explorer extraction drops the Mark of the Web, so SmartScreen does not warn the user. HEADACHE downloads Donut-packed Sliver shellcode from blog.tibetanmonasteries[.]com, which also serves as C2. Between March and September 2026 Volexity saw five more phishing waves with HEADACHE and Sliver, using compromised accounts of an Indian IT provider and a Taiwanese hospital, Proton Mail accounts impersonating the Office of the Dalai Lama, and a malicious DOCX with an OLE object. In June the group spread VShell via a fake VPN client website, and in July VShell and a Rust variant of NIMPLANT via a compromised Tibetan news website. 2026 is the first year Volexity has seen StormBamboo use Sliver.",
    "key_findings": [
      "Emails about verifying casualties went to more than 200 targets from a compromised account of Nepal's Bagmati provincial government.",
      "Malicious files were hosted on compromised Indian government sites, AIIMS Raipur, BSNL and Jaze Networks; the group reuses such access for months.",
      "The tar.gz to ZIP to HEADACHE chain bypasses Mark of the Web; HEADACHE loads Sliver in memory and is likely shared by several Chinese operators.",
      "Five more phishing campaigns ran from March to September 2026; in one, more than 500 targets received eight emails within a week.",
      "The toolset now includes open-source and commodity tools: Sliver (a first for the group), VShell and NIMPLANT, delivered via a fake VPN client site and a compromised Tibetan news site.",
      "Volexity assesses with medium confidence that StormBamboo is part of a larger organisation with several working groups."
    ],
    "stats": [
      {
        "value": ">200",
        "label": "targets in the flood-themed campaign"
      },
      {
        "value": "5",
        "label": "additional phishing waves with HEADACHE and Sliver"
      },
      {
        "value": ">500",
        "label": "targets in the late March 2026 campaign"
      }
    ],
    "recommendations": [
      "Deploy email monitoring with YARA scanning of attachments and links, and use the indicators and signatures published by Volexity.",
      "Treat urgent disaster-themed emails with suspicion even from familiar government addresses, and verify requests through another channel.",
      "Block or inspect nested archives (tar.gz, ZIP, RAR) and LNK shortcuts that can bypass Mark of the Web and SmartScreen."
    ],
    "why_it_matters": "The campaign shows a group combining exploitation of a humanitarian disaster with trusted compromised government mailboxes and websites, sharply raising phishing success against NGOs and diaspora communities.",
    "source_note": "Summary of the Volexity blog by Charlie Gardner and Paul Rascagneres published on 10 December 2026; indicators and YARA rules are published separately by Volexity. Attribution and confidence levels are the vendor's."
  }
});
