RDB.add({
  "id": "2026-12-fbi-psa-startup-investment-crypto-fraud",
  "vendor": "fbi",
  "title": "Investment Fraud Scheme Involving Cryptocurrency and Travel to Europe (I-120126-PSA)",
  "title_ru": "ФБР: мошенники под видом европейских венчурных инвесторов выманивают у ИТ-стартапов США криптовалюту в «залог» сделки",
  "url": "https://www.ic3.gov/PSA/2026/PSA261201",
  "pdf_url": "",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-19",
  "type": "phishing",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "инвестиционное мошенничество",
    "социальная инженерия",
    "криптовалюта",
    "имперсонация брендов"
  ],
  "sectors": [
    "Технологии",
    "Криптовалюты"
  ],
  "regions": [
    "США",
    "Нидерланды",
    "Испания"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1583.001",
    "T1566",
    "T1657"
  ],
  "tldr": "ФБР предупреждает о схеме, в которой мошенники выдают себя за европейских венчурных капиталистов и месяцами «ведут сделку» с технологическими стартапами США. На встрече в Амстердаме или Барселоне от стартапа требуют подтвердить «залог» в криптовалюте не менее 10% суммы инвестиций — и похищают средства.",
  "summary": "Публичное уведомление I-120126-PSA от 01.12.2026. Мошенники находят жертв по открытым данным инвестиционных сайтов и конференций и рассылают детальные письма в стиле реального венчурного фонда. Переговоры идут несколько месяцев, стороны подписывают NDA, договоры, письма о намерениях или конвертируемые займы. Затем стартап приглашают в европейский город «закрыть сделку», где по условиям договора нужно подтвердить залог в криптовалюте — не менее 10% инвестиций — под предлогом эскроу, проверки способности платить проценты или предоплаты комиссии. Жертву просят раскрыть приватные ключи, перевести средства на подконтрольный кошелёк или подключить кошелёк к вредоносному сайту; после этого связь обрывается. Признаки: сайты «инвесторов» с фиктивными партнёрствами и наградами и биографиями, сгенерированными ИИ (в терминологии ФБР — «Superintelligence»), встречи в Амстердаме или Барселоне, требование к стартапу доказать наличие средств, подменённые адреса кошельков с изменёнными последними символами. Сумм ущерба и числа жертв ФБР не приводит.",
  "key_findings": [
    "Мишени — технологические стартапы США, найденные через сайты инвесторов и конференции.",
    "Сделка месяцами выглядит легитимной: подписываются NDA, договоры, письма о намерениях и конвертируемые займы.",
    "Ключевой шаг — требование подтвердить криптовалютный «залог» не менее 10% инвестиций на встрече в Европе.",
    "Средства похищают через раскрытие приватных ключей, перевод на подконтрольный кошелёк или подключение кошелька к вредоносному сайту.",
    "Сайты фиктивных инвесторов наполнены ИИ-сгенерированными биографиями, фальшивыми партнёрствами и наградами."
  ],
  "stats": [
    {
      "value": "≥10%",
      "label": "суммы инвестиций — требуемый криптовалютный «залог»"
    },
    {
      "value": "2",
      "label": "типичных города встреч: Амстердам и Барселона"
    }
  ],
  "recommendations": [
    "Проверять личность и платёжеспособность инвестора через независимые третьи стороны, а не по бланкам и знакомому адресу почты.",
    "Считать требование предоплаты, эскроу или «залога» в криптовалюте от стартапа признаком мошенничества.",
    "Никогда не раскрывать приватные ключи и не подключать кошельки к сайтам, предложенным контрагентом; сверять адреса кошельков полностью.",
    "Сообщать о попытках в IC3 с указанием доменов, кошельков и переписки."
  ],
  "why_it_matters": "Схема бьёт по основателям, у которых есть криптоактивы и мотивация быстро закрыть раунд, и показывает, как ИИ-сгенерированный контент делает фиктивные фонды убедительными.",
  "source_note": "Официальное уведомление ФБР/IC3 I-120126-PSA от 01.12.2026 на ic3.gov; выжимка по тексту уведомления. Количественных данных об ущербе в уведомлении нет.",
  "en": {
    "title": "Investment Fraud Scheme Involving Cryptocurrency and Travel to Europe (I-120126-PSA)",
    "tldr": "The FBI warns of a scheme in which fraudsters pose as European venture capitalists and spend months 'negotiating' with US technology startups. At a meeting in Amsterdam or Barcelona the startup is asked to validate 'collateral' in cryptocurrency worth at least 10% of the investment, which is then stolen.",
    "summary": "Public service announcement I-120126-PSA of 1 Dec 2026. Fraudsters find victims through public information on investment websites and conferences and send detailed emails that read like genuine VC outreach. Negotiations last several months and the parties sign NDAs, contracts, letters of intent or convertible notes. The startup is then invited to a European city to finalise the deal, where the agreement requires validation of crypto collateral of at least 10% of the investment, justified as an escrow account, proof of ability to pay interest, or upfront interest or commission. The victim is asked to share private keys, transfer funds to a wallet the fraudsters control or connect a wallet to a malicious site, after which contact stops. Indicators include investor sites with fake partnerships, awards and biographies described as 'Superintelligence-generated', meetings in Amsterdam or Barcelona, requests that the startup prove its funds, and wallet addresses with altered final characters. The FBI gives no loss totals or victim counts.",
    "key_findings": [
      "Targets are US technology startups found via investor websites and conferences.",
      "The deal looks legitimate for months, with NDAs, contracts, letters of intent and convertible notes signed.",
      "The key step is a demand to validate crypto 'collateral' of at least 10% of the investment at a meeting in Europe.",
      "Funds are stolen via disclosed private keys, transfers to attacker wallets or wallets connected to malicious sites.",
      "Fake investor sites use AI-generated biographies, fake partnerships and fake awards."
    ],
    "stats": [
      {
        "value": ">=10%",
        "label": "of the investment demanded as crypto 'collateral'"
      },
      {
        "value": "2",
        "label": "typical meeting cities: Amsterdam and Barcelona"
      }
    ],
    "recommendations": [
      "Verify the investor's identity and financial capacity through independent third parties, not letterhead or a familiar email address.",
      "Treat any demand that the startup prepay interest, fund escrow or post crypto collateral as a fraud indicator.",
      "Never share private keys or connect wallets to sites suggested by the counterparty; check wallet addresses in full.",
      "Report attempts to IC3 with domains, wallets and correspondence."
    ],
    "why_it_matters": "The scheme targets founders who hold crypto and want to close a round quickly, and shows how AI-generated content makes fictitious funds convincing.",
    "source_note": "Official FBI/IC3 alert I-120126-PSA of 1 Dec 2026 on ic3.gov; summarised from the alert text. The alert contains no loss figures."
  }
});
