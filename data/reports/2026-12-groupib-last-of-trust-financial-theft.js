RDB.add({
  "id": "2026-12-groupib-last-of-trust-financial-theft",
  "vendor": "groupib",
  "title": "The Last of Trust: How Attackers Turn Trusted Access Into Stolen Money",
  "title_ru": "Group-IB: как доверенный доступ превращается в кражи — почти $7 млрд за шесть недель в финансовом секторе",
  "url": "https://www.group-ib.com/blog/trusted-access-financial-theft/",
  "pdf_url": "",
  "published": "2026-12-11",
  "date_precision": "day",
  "added": "2026-12-17",
  "type": "industry",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "финансовый сектор",
    "подрядчики",
    "брокеры доступа",
    "криптовалюты",
    "цепочка поставок ПО"
  ],
  "sectors": [
    "Финансы",
    "Криптовалюты",
    "Платёжные системы"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [
    "TraderTraitor",
    "Lazarus"
  ],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1199",
    "T1195.002",
    "T1566",
    "T1078",
    "T1550.004",
    "T1657"
  ],
  "tldr": "Group-IB разбирает пять крупных краж осени 2026 года (Binance, Bitget, Bank SinoPac, Crédit Mutuel Arkéa, Western Capital Advisors) — почти $7 млрд примерно за шесть недель — и показывает общий механизм: атакующие получают доверенный доступ через инженеров, подрядчиков, SaaS и платёжные интеграции, а затем выводят деньги через легитимные каналы.",
  "summary": "Обзор опирается на публичные отчёты, заявления регуляторов и собственные данные Group-IB. Крупнейший случай — около $6,3 млрд из горячих кошельков Binance примерно за 20 минут 29 октября (около $3 млрд заморожено), который ФБР связывает с северокорейской TraderTraitor; в Bitget атакующие пробыли не менее 24 дней. Типичные схемы — фальшивые рекрутеры с вредоносными тестовыми заданиями, движение по машинам инженеров к сервисам подписи, злоупотребление доверенными поставщиками и партнёрскими API, внедрение скриптов через сторонний сервис тестирования сайтов (178 организаций, из них 32 финансовые), вишинг для получения SSO. По данным Group-IB, за январь–сентябрь 2026 года на теневых площадках выставлено 1666 предложений доступа к корпоративным сетям, атаки на финсектор выросли с 578 в I квартале до 1687 в III, а на сайтах утечек вымогателей появилась 441 финансовая организация.",
  "key_findings": [
    "Крупные кражи начинаются с легитимного доступа — инженеров, подрядчиков, SaaS и платёжных интеграций, а не с взлома периметра.",
    "Время присутствия до кражи — от 24 дней до 6–8 недель, что даёт окно для обнаружения.",
    "Число атак на финансовый сектор за 2026 год почти утроилось между I и III кварталами.",
    "Рынок доступа растёт: за III квартал 625 предложений, на треть больше, чем кварталом ранее.",
    "Северокорейские группы остаются главным источником крупнейших криптокраж."
  ],
  "stats": [
    {
      "value": "~$7 млрд",
      "label": "похищено в пяти инцидентах примерно за шесть недель"
    },
    {
      "value": "1666",
      "label": "предложений доступа к корпоративным сетям в январе–сентябре 2026"
    },
    {
      "value": "578 → 1687",
      "label": "атак на финсектор: I квартал → III квартал 2026"
    },
    {
      "value": "441",
      "label": "финансовая организация на сайтах утечек вымогателей (январь–сентябрь)"
    }
  ],
  "recommendations": [
    "Инвентаризировать все сервисные учётные записи, ключи API, токены развёртывания и связи с поставщиками, способные инициировать или подписать платёж.",
    "Отслеживать на теневых площадках утечки учётных данных и предложения доступа к своей организации и поставщикам.",
    "Ограничить доверие на платёжном уровне: лимиты получателей и сумм, отдельное одобрение изменений, проверенные «рубильники».",
    "Объединить сигналы кибербезопасности и антифрода и заранее согласовать процедуры заморозки средств с банками и биржами."
  ],
  "why_it_matters": "Отчёт показывает, что в финансовом секторе граница между киберинцидентом и мошенничеством исчезает: доступ к доверенным системам напрямую конвертируется в многомиллиардные потери.",
  "source_note": "Аналитический блог Group-IB (Maria Viderman, Anastasia Tikhonova) от 11.12.2026; данные об инцидентах — из публичных источников и заявлений регуляторов, рыночная статистика — собственные данные Group-IB. Атрибуция Binance — по данным ФБР.",
  "en": {
    "tldr": "Group-IB reviews five major thefts of autumn 2026 (Binance, Bitget, Bank SinoPac, Crédit Mutuel Arkéa, Western Capital Advisors), nearly $7 billion in about six weeks, and shows a common pattern: attackers gain trusted access via engineers, suppliers, SaaS and payment integrations, then move money through legitimate channels.",
    "summary": "The review draws on public reports, regulator statements and Group-IB's own data. The largest case is about $6.3 billion taken from Binance hot wallets in roughly 20 minutes on 29 October (about $3 billion frozen), which the FBI attributes to North Korea's TraderTraitor; at Bitget the attackers were present for at least 24 days. Typical schemes include fake recruiters with malicious coding tests, movement across engineers' machines to signing services, abuse of trusted vendors and partner APIs, script injection through a third-party website testing service (178 organisations, 32 in finance), and vishing for SSO credentials. Group-IB data show 1,666 corporate network access offers on underground markets in January to September 2026, attacks on financial services rising from 578 in Q1 to 1,687 in Q3, and 441 financial organisations posted on ransomware leak sites.",
    "key_findings": [
      "Major thefts start with legitimate access via engineers, suppliers, SaaS and payment integrations rather than perimeter breaches.",
      "Dwell time before theft ranges from 24 days to 6 to 8 weeks, leaving a window for detection.",
      "Attacks on financial services nearly tripled between Q1 and Q3 2026.",
      "The access market is growing: 625 offers in Q3, a third more than the previous quarter.",
      "North Korean groups remain the main source of the largest crypto thefts."
    ],
    "stats": [
      {
        "value": "~$7bn",
        "label": "stolen in five incidents over about six weeks"
      },
      {
        "value": "1,666",
        "label": "corporate network access offers, January to September 2026"
      },
      {
        "value": "578 → 1,687",
        "label": "attacks on financial services, Q1 to Q3 2026"
      },
      {
        "value": "441",
        "label": "financial organisations on ransomware leak sites (January to September)"
      }
    ],
    "recommendations": [
      "Inventory every service account, API key, deployment token and supplier connection that can initiate or sign payments.",
      "Monitor underground markets for leaked credentials and access offers naming your organisation or suppliers.",
      "Limit trust at the payment layer: caps on beneficiaries and amounts, separate approval for changes, tested kill switches.",
      "Fuse cybersecurity and fraud signals and pre-agree fund-freezing procedures with banks and exchanges."
    ],
    "why_it_matters": "The report shows that in finance the line between a cyber incident and fraud is disappearing: access to trusted systems converts directly into multi-billion losses.",
    "source_note": "Group-IB analytical blog by Maria Viderman and Anastasia Tikhonova, 11 Dec 2026; incident data come from public sources and regulator statements, market statistics from Group-IB's own data. The Binance attribution is the FBI's."
  }
});
