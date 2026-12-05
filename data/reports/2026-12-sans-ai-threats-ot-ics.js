RDB.add({
  "id": "2026-12-sans-ai-threats-ot-ics",
  "vendor": "sans",
  "title": "AI Threats to OT and ICS Security: How Industrial Organizations Are Detecting, Defending Against, and Adopting AI in Operational Technology Environments",
  "title_ru": "SANS: ИИ-угрозы для АСУ ТП — открытые в интернет устройства стали главным растущим вектором (44%), лишь 18% уверены, что заметят ИИ-атаку",
  "url": "https://www.sans.org/white-papers/ai-threats-to-ot-ics-security-how-industrial-organizations-are-detecting-defending-against-adopting-ai-operational-technology-environments",
  "pdf_url": "",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "ics",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "АСУ ТП",
    "ИИ в атаках",
    "поверхность атаки",
    "цепочка поставок",
    "дипфейки",
    "бюджеты ИБ"
  ],
  "sectors": [
    "Промышленность",
    "Энергетика",
    "Критическая инфраструктура"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T0883",
    "T0866",
    "T0847",
    "T0862",
    "T0865",
    "T0846"
  ],
  "tldr": "Опрос SANS о том, как промышленные организации сталкиваются с ИИ-угрозами в АСУ ТП и защищаются от них: открытые в интернет устройства как начальный вектор атаки назвали 44% (33% годом ранее), адаптивное ВПО, уклоняющееся от OT-средств обнаружения, видели 58%, а полностью уверены в способности обнаружить ИИ-атаку лишь 18%.",
  "summary": "Отчёт подготовлен инструктором SANS Майклом Хоффманом при спонсорской поддержке OPSWAT и опубликован 02.12.2026. Главный тезис: ИИ-сканирование сделало «малоизвестные» и слабо защищённые OT-устройства лёгкой находкой, поэтому предположение о безопасности через незаметность больше не работает. Автоматизированное сканирование и эксплуатацию открытых OT-устройств наблюдали 39% респондентов. Растут атаки через доверенные каналы: съёмные носители и переносные устройства назвали 24% (было 15%), компрометацию цепочки поставок — 30% (было 21%); каждый пятый сталкивался с социальной инженерией с дипфейками против персонала объектов, а клонирование голоса облегчает подделку устных согласований изменений. Одновременно ИИ приходит в сами технологические процессы: 37% внедряют или пилотируют ИИ для автоматизации, оптимизации или управления процессами, 26% таких внедрений могут записывать данные или команды обратно в системы управления, ещё 26% не знают, способна ли на это их схема. Доля тех, кто не может назвать свой бюджет на безопасность OT, снизилась с 34% до 20%, у 46% бюджеты ИТ и OT общие; при этом приоритеты сместились от реагирования на инциденты и защиты съёмных носителей, хотя атаки через носители резко выросли.",
  "key_findings": [
    "Открытые в интернет устройства — самый быстрорастущий начальный вектор: 44% против 33% в 2025 году; автоматизированное сканирование и эксплуатацию видели 39%.",
    "Адаптивное ВПО, созданное для уклонения от OT-средств обнаружения, — самая часто упоминаемая угроза (58%); полностью уверены в обнаружении ИИ-атаки лишь 18%, частично — 55%.",
    "Растут атаки через доверенные каналы: съёмные носители 24% (было 15%), цепочка поставок 30% (было 21%); каждый пятый сталкивался с дипфейками против персонала.",
    "37% внедряют ИИ в управление процессами, и в 26% случаев ИИ может отправлять команды в системы управления; ещё 26% не знают, возможно ли это у них.",
    "Бюджеты на защиту съёмных носителей и реагирование сокращаются, несмотря на рост соответствующих атак."
  ],
  "stats": [
    {
      "value": "44%",
      "label": "назвали открытые в интернет устройства начальным вектором атаки (33% в 2025 году)"
    },
    {
      "value": "58%",
      "label": "сталкивались с адаптивным ВПО, уклоняющимся от OT-средств обнаружения"
    },
    {
      "value": "18%",
      "label": "полностью уверены, что их средства OT/АСУ ТП обнаружат ИИ-атаку"
    },
    {
      "value": "26%",
      "label": "внедрений ИИ в OT могут записывать команды в системы управления"
    }
  ],
  "recommendations": [
    "Найти и убрать из прямого доступа из интернета все OT-устройства, не полагаясь на их «незаметность».",
    "Проверять уставки, сгенерированные ИИ, на соответствие пределам оборудования и требовать подтверждения человеком для изменений, влияющих на безопасность.",
    "Документировать, может ли каждое внедрение ИИ (особенно через облачные подключения) передавать команды контроллерам, и назначить ответственного за эту границу.",
    "Не сокращать контроль съёмных носителей, инженерных ноутбуков и носителей подрядчиков, а для устных согласований изменений ввести проверку через независимый канал."
  ],
  "why_it_matters": "Исследование показывает, что ИИ одновременно расширяет атакующие возможности против промышленных сетей и создаёт новые пути воздействия на процессы изнутри — через ИИ-системы с правом записи в АСУ ТП. Для владельцев промышленных объектов это аргумент пересмотреть модель угроз и приоритеты бюджета.",
  "source_note": "Отчёт SANS от 02.12.2026 (спонсор — OPSWAT); полный PDF доступен после регистрации. Выжимка по странице отчёта на sans.org и обзору Help Net Security от 04.12.2026; размер выборки в открытых материалах не указан.",
  "en": {
    "tldr": "A SANS survey of how industrial organisations encounter and defend against AI-enabled threats in ICS/OT: 44% named internet-reachable devices as an initial attack vector (33% a year earlier), 58% had seen adaptive malware built to evade OT detection, and only 18% are very confident they could detect an AI-enabled attack.",
    "summary": "The paper, written by SANS instructor Michael Hoffman and sponsored by OPSWAT, was published on 2 December 2026. Its core argument is that AI-driven scanning has made obscure and poorly hardened OT devices easy to find, so security through obscurity no longer holds. 39% of respondents had observed automated scanning and exploitation of internet-exposed OT devices. Attacks via trusted channels are rising: removable media and transient devices were named by 24% (up from 15%) and supply chain compromise by 30% (up from 21%); one in five had encountered deepfake-assisted social engineering aimed at site personnel, and voice cloning makes it easier to fake verbal approvals of field changes. At the same time AI is entering the processes themselves: 37% are deploying or piloting AI for automation, optimisation or process control, 26% of those deployments can write data or commands back to control systems, and another 26% are unsure whether theirs can. The share unable to name their OT security budget fell from 34% to 20%, and 46% have shared IT/OT budgets; yet priorities have shifted away from incident response and removable media security even though removable media attacks grew sharply.",
    "key_findings": [
      "Internet-reachable devices are the fastest-growing initial vector: 44% versus 33% in 2025; 39% observed automated scanning and exploitation.",
      "Adaptive malware designed to evade OT detection is the most frequently reported threat (58%); only 18% are very confident of detecting an AI-enabled attack and 55% somewhat confident.",
      "Attacks via trusted channels are rising: removable media 24% (up from 15%), supply chain 30% (up from 21%); one in five faced deepfakes targeting staff.",
      "37% are bringing AI into process control, and in 26% of cases the AI can send commands to control systems; another 26% do not know whether theirs can.",
      "Budgets for removable media security and incident response are being cut despite growth in the related attacks."
    ],
    "stats": [
      {
        "value": "44%",
        "label": "named internet-reachable devices as an initial attack vector (33% in 2025)"
      },
      {
        "value": "58%",
        "label": "encountered adaptive malware designed to evade OT detection"
      },
      {
        "value": "18%",
        "label": "are very confident their OT/ICS tools would detect an AI-enabled attack"
      },
      {
        "value": "26%",
        "label": "of OT AI deployments can write commands back to control systems"
      }
    ],
    "recommendations": [
      "Find and remove direct internet exposure of all OT devices rather than relying on their obscurity.",
      "Validate AI-generated setpoints against equipment limits and require human sign-off on safety-related changes.",
      "Document whether each AI deployment (especially via cloud connections) can send commands to controllers and assign an owner for that boundary.",
      "Keep controls on removable media, engineering laptops and vendor media, and verify verbal change approvals through an independent channel."
    ],
    "why_it_matters": "The study shows that AI is both expanding offensive capabilities against industrial networks and creating new paths to influence processes from within, through AI systems with write access to ICS. For industrial operators this is a case for revisiting threat models and budget priorities.",
    "source_note": "SANS paper of 2 December 2026 (sponsored by OPSWAT); the full PDF requires registration. Summary based on the report page on sans.org and Help Net Security coverage of 4 December 2026; the sample size is not stated in public materials."
  }
});
