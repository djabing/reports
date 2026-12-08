RDB.add({
  "id": "2026-12-nsa-pqc-immediate-actions",
  "vendor": "nsa",
  "group": "intl",
  "title": "Immediate Actions to Push Toward Post-Quantum",
  "title_ru": "АНБ США: немедленные действия по переходу на постквантовую криптографию для систем национальной безопасности",
  "url": "https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF",
  "pdf_url": "https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "постквантовая криптография",
    "криптография",
    "прошивки",
    "регулирование"
  ],
  "sectors": [
    "Госсектор",
    "Оборона"
  ],
  "regions": [
    "США"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "tldr": "АНБ США выпустило Cybersecurity Advisory, требующее от владельцев, операторов и поставщиков систем национальной безопасности (NSS) немедленно ускорить переход на постквантовую криптографию и CNSA 2.0. Поводом стали раскрытые разработчиками передовых ИИ-моделей находки, затрагивающие безопасность части используемых криптосистем, и сбор зашифрованных данных «на будущее».",
  "summary": "Рекомендация адресована владельцам, операторам и поставщикам NSS, поддерживающих военные, государственные и разведывательные функции. АНБ указывает, что компании — разработчики передовых ИИ-систем ответственно раскрыли правительству США недавние находки, влияющие на безопасность некоторых используемых криптосистем, а противники уже собирают зашифрованные данные, чтобы расшифровать их позже. По оценке правительства, приводимой в СМИ, немедленной массовой угрозы существующей криптографии эти находки не создают, но промедление повышает риски и стоимость перехода. Шесть первоочередных действий: инвентаризация криптографических зависимостей (алгоритмы с открытым ключом, подписи, проверка прошивок); приоритет квантово-устойчивым подписям прошивок и аппаратным корням доверия, которые трудно обновить после закупки; требования CNSA 2.0 в закупках и выбор валидированных продуктов; планы перехода для уже развёрнутого оборудования, вплоть до замены; криптографическая гибкость (запас вычислительных ресурсов и памяти под новые алгоритмы); учёт и отчётность по квантово-уязвимым системам. По данным отраслевых СМИ, с 1 января 2027 года CNSA 2.0 требуется для новых закупок NSS. Одновременно ряд технологических компаний выступил с совместным заявлением в поддержку стандартов и рекомендаций правительства США по PQC.",
  "key_findings": [
    "АНБ призывает NSS немедленно ускорить переход на постквантовую криптографию и приоритизировать CNSA 2.0.",
    "Поводом названы раскрытые разработчиками передовых ИИ-систем находки, затрагивающие безопасность части используемых криптосистем, и тактика «собрать сейчас — расшифровать потом».",
    "Особый риск — подписи прошивок и аппаратные корни доверия: без квантово-устойчивой защиты при закупке уязвимость останется на весь срок службы устройства.",
    "Рекомендация содержит шесть первоочередных действий — от инвентаризации криптозависимостей до отчётности по квантово-уязвимым системам.",
    "По данным СМИ, с 1 января 2027 года CNSA 2.0 обязателен для новых закупок NSS."
  ],
  "stats": [
    {
      "value": "6",
      "label": "первоочередных действий в рекомендации"
    },
    {
      "value": "01.01.2027",
      "label": "CNSA 2.0 для новых закупок NSS (по данным СМИ)"
    }
  ],
  "recommendations": [
    "Провести инвентаризацию криптографических зависимостей: алгоритмы с открытым ключом, цифровые подписи, механизмы проверки прошивок.",
    "Включать требования к квантово-устойчивым алгоритмам и криптогибкости в закупки, особенно для прошивок и аппаратных корней доверия.",
    "Подготовить план замены или изоляции оборудования, которое нельзя обновить, и отслеживать квантово-уязвимые системы."
  ],
  "why_it_matters": "Связка «ИИ-находки в криптоанализе + сбор зашифрованного трафика» переводит постквантовую миграцию из долгосрочного плана в текущую задачу; для российских организаций это сигнал ускорить инвентаризацию криптографии и переход на отечественные постквантовые стандарты.",
  "source_note": "Cybersecurity Advisory АНБ (PDF на media.defense.gov, путь файла от 01.12.2026; пресс-релиз 02.12.2026). Сайт media.defense.gov недоступен из среды сборщика; выжимка по публикациям Infosecurity Magazine, The Quantum Insider и Quantum Computing Report (02.12.2026). Перечни действий в СМИ различаются; приведён вариант, совпадающий с пресс-релизом АНБ по The Quantum Insider; сроки CNSA 2.0 по первоисточнику не проверены.",
  "en": {
    "tldr": "The US NSA issued a Cybersecurity Advisory urging owners, operators and vendors of National Security Systems (NSS) to immediately accelerate the transition to post-quantum cryptography and CNSA 2.0. The trigger is discoveries disclosed by frontier AI developers that affect the security of some cryptographic systems in use, plus harvest-now-decrypt-later collection.",
    "summary": "The advisory targets owners, operators and vendors of NSS supporting military, government and intelligence functions. NSA states that frontier AI companies responsibly disclosed to the US government recent discoveries affecting the security of some cryptographic systems currently in use, and that adversaries are already collecting encrypted data to decrypt later. According to the government assessment reported in the media, these discoveries do not pose an immediate, widespread threat to existing cryptography, but delay raises risk and transition costs. The six immediate actions are: inventory cryptographic dependencies (public-key algorithms, signatures, firmware validation); prioritise quantum-resistant firmware signatures and hardware roots of trust, which are hard to update after acquisition; specify CNSA 2.0 in acquisitions and prefer validated products; plan transitions for fielded equipment, including replacement; ensure cryptographic agility (processing and memory headroom for new algorithms); and track and report quantum-vulnerable systems. Trade media report that CNSA 2.0 is required for new NSS acquisitions from 1 January 2027. Several technology companies issued a joint statement supporting US government PQC standards and guidance.",
    "key_findings": [
      "NSA urges NSS to immediately accelerate the move to post-quantum cryptography and prioritise CNSA 2.0.",
      "The stated drivers are discoveries disclosed by frontier AI developers affecting some cryptographic systems in use, and harvest-now-decrypt-later tactics.",
      "Firmware signatures and hardware roots of trust are a particular risk: without quantum-resistant protection at acquisition, the weakness persists for the device's lifetime.",
      "The advisory sets out six immediate actions, from inventorying cryptographic dependencies to reporting on quantum-vulnerable systems.",
      "According to media reports, CNSA 2.0 is mandatory for new NSS acquisitions from 1 January 2027."
    ],
    "stats": [
      {
        "value": "6",
        "label": "immediate actions in the advisory"
      },
      {
        "value": "1 Jan 2027",
        "label": "CNSA 2.0 for new NSS acquisitions (per media)"
      }
    ],
    "recommendations": [
      "Inventory cryptographic dependencies: public-key algorithms, digital signatures and firmware validation mechanisms.",
      "Include quantum-resistant algorithm and crypto-agility requirements in procurement, especially for firmware and hardware roots of trust.",
      "Prepare a plan to replace or isolate equipment that cannot be upgraded, and track quantum-vulnerable systems."
    ],
    "why_it_matters": "The combination of AI-driven cryptanalysis findings and harvested encrypted traffic turns post-quantum migration from a long-term plan into a current task; for Russian organisations it is a signal to speed up cryptographic inventories and adoption of national post-quantum standards.",
    "source_note": "NSA Cybersecurity Advisory (PDF on media.defense.gov, file path dated 1 December 2026; press release 2 December 2026). media.defense.gov was unreachable from the collector environment; summary based on Infosecurity Magazine, The Quantum Insider and Quantum Computing Report (2 December 2026). Media lists of actions differ; the version matching the NSA press release as quoted by The Quantum Insider is used; CNSA 2.0 dates were not verified against the original."
  }
});
