RDB.add({
  "id": "2026-10-f6-apt-groups-ai-russia",
  "vendor": "f6",
  "title": "Гибридный заход: 9 прогосударственных групп атакуют Россию с помощью ИИ",
  "title_ru": "Гибридный заход: 9 прогосударственных групп атакуют Россию с помощью ИИ",
  "url": "https://www.f6.ru/media-center/press-releases/apt-ai/",
  "pdf_url": "",
  "published": "2026-10-27",
  "date_precision": "day",
  "added": "2026-12-01",
  "type": "apt",
  "lang": "ru",
  "importance": 3,
  "tier": "analytics",
  "tags": [
    "ИИ в атаках",
    "кибершпионаж",
    "государственные группировки",
    "промпт-инъекции",
    "ИИ-агенты"
  ],
  "sectors": [
    "Промышленность",
    "Ритейл",
    "Госсектор",
    "ОПК"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [
    "Mythic Likho",
    "HeartlessSoul",
    "GOFFEE",
    "PhantomCore",
    "Rezet",
    "Eagle Werewolf",
    "SkyCloak",
    "AITencShell APT"
  ],
  "malware": [
    "CyberStrikeAI"
  ],
  "cves": [],
  "ttps": [
    "T1566.001",
    "T1059",
    "T1588.007",
    "T1005",
    "T1041"
  ],
  "tldr": "F6 насчитала минимум девять прогосударственных APT-групп, применявших ИИ-инструменты в атаках на российские компании в 2026 году, тогда как в 2025-м такие случаи были единичными. Атаки остаются «гибридными»: ими управляет человек, а ИИ служит рабочим инструментом; полностью автономных атак F6 пока не наблюдала.",
  "summary": "По данным F6 Threat Intelligence, в 2026 году ИИ использовали Mythic Likho, HeartlessSoul, GOFFEE, PhantomCore, Rezet, Eagle Werewolf, SkyCloak, AITencShell APT и ещё одна неатрибутированная активность; в 2025 году были лишь отдельные эпизоды (Rezet в октябре, PseudoSticky в ноябре). Mythic Likho в феврале 2026 года применяла вредоносный скрипт, структура и комментарии которого указывают на генерацию ИИ. На одном из хостов инфраструктуры PhantomCore найден след CyberStrikeAI — открытой платформы для автоматизированного пентеста; группа с 2024 года перешла от уничтожения данных к шифрованию ради выкупа. В октябре 2026 года неизвестные рассылали русскоязычный документ под видом уведомления с промпт-инъекцией, которая поручала ИИ-агенту на устройстве жертвы собрать файлы с определёнными расширениями, сохранить их в каталог, составить список и отправить на сервер атакующих. Цели — промышленность, ритейл, госсектор и военные организации. Контекст: первая публично описанная атака с высокой долей ИИ (GTG-1002, конец 2025 года), атаки TAT26-12 в Мексике; на теневых форумах ChatGPT упоминается более 108 тыс. раз против примерно 25 тыс. у Gemini и Claude Code.",
  "key_findings": [
    "Не менее девяти прогосударственных групп использовали ИИ в атаках на Россию в 2026 году против единичных случаев в 2025-м.",
    "Mythic Likho применяла скрипт, по структуре и комментариям сгенерированный ИИ.",
    "В инфраструктуре PhantomCore найден след ИИ-платформы автоматизированного пентеста CyberStrikeAI.",
    "Зафиксирована промпт-инъекция в документе-приманке, нацеленная на ИИ-агента жертвы: агент должен был собрать и выгрузить файлы.",
    "Полностью автономных ИИ-атак в реальных условиях F6 не наблюдала — они ресурсоёмки; гибридные атаки уже стали практикой APT."
  ],
  "stats": [
    {
      "value": "9",
      "label": "прогосударственных групп с ИИ в атаках на Россию в 2026 году"
    },
    {
      "value": "2",
      "label": "аналогичных случая в 2025 году"
    },
    {
      "value": "108 000+",
      "label": "упоминаний ChatGPT на теневых форумах (против ~25 000 у Gemini и Claude Code)"
    }
  ],
  "recommendations": [
    "Учитывать гибридные ИИ-атаки при построении модели угроз и ландшафта угроз.",
    "Ограничивать права ИИ-агентов на рабочих станциях и не позволять им обрабатывать недоверенные документы с доступом к файлам и сети.",
    "Отслеживать появление инструментов автоматизированного пентеста и аномальные массовые операции с файлами."
  ],
  "why_it_matters": "Отчёт фиксирует переход ИИ из экспериментов в повседневный инструментарий APT-групп, атакующих Россию, и появление нового вектора — промпт-инъекций против ИИ-агентов на устройствах жертв.",
  "source_note": "Выжимка по пресс-релизу F6 от 27.10.2026 с данными F6 Threat Intelligence и отчёта «Ландшафт киберугроз 2025–2026»; как именно ИИ применяли шесть из девяти групп, в релизе не раскрыто.",
  "en": {
    "title": "Hybrid approach: 9 state-sponsored groups attack Russia using AI",
    "tldr": "F6 counted at least nine state-sponsored APT groups that used AI tools in attacks on Russian companies in 2026, whereas such cases were isolated in 2025. The attacks remain hybrid: a human operates them and AI serves as a working tool; F6 has not yet observed fully autonomous attacks.",
    "summary": "According to F6 Threat Intelligence, AI was used in 2026 by Mythic Likho, HeartlessSoul, GOFFEE, PhantomCore, Rezet, Eagle Werewolf, SkyCloak, AITencShell APT and one unattributed activity cluster; in 2025 there were only isolated episodes (Rezet in October, PseudoSticky in November). In February 2026 Mythic Likho used a malicious script whose structure and comments indicate AI generation. A trace of CyberStrikeAI, an open-source automated penetration testing platform, was found on a host in PhantomCore's infrastructure; since 2024 the group has shifted from destroying data to encryption for ransom. In October 2026 unknown actors sent a Russian-language document disguised as a notification that carried a prompt injection instructing an AI agent on the victim's device to collect files with certain extensions, save them to a directory, list them and send them to the attackers' server. Targets are industrial, retail, government and military organisations. Context: the first publicly documented highly AI-assisted attack (GTG-1002, late 2025) and TAT26-12 attacks in Mexico; on underground forums ChatGPT is mentioned more than 108,000 times versus about 25,000 for Gemini and Claude Code.",
    "key_findings": [
      "At least nine state-sponsored groups used AI in attacks on Russia in 2026, compared with isolated cases in 2025.",
      "Mythic Likho used a script that, judging by its structure and comments, was generated by AI.",
      "A trace of the CyberStrikeAI automated penetration testing platform was found in PhantomCore's infrastructure.",
      "A prompt injection in a lure document targeted the victim's AI agent, which was meant to collect and exfiltrate files.",
      "F6 has not observed fully autonomous AI attacks in real conditions, as they are resource-intensive; hybrid attacks are already APT practice."
    ],
    "stats": [
      {
        "value": "9",
        "label": "state-sponsored groups using AI in attacks on Russia in 2026"
      },
      {
        "value": "2",
        "label": "similar cases in 2025"
      },
      {
        "value": "108,000+",
        "label": "mentions of ChatGPT on underground forums (vs ~25,000 for Gemini and Claude Code)"
      }
    ],
    "recommendations": [
      "Factor hybrid AI-assisted attacks into threat models and threat landscape assessments.",
      "Limit the privileges of AI agents on workstations and do not let them process untrusted documents with file and network access.",
      "Watch for automated penetration testing tools and anomalous bulk file operations."
    ],
    "why_it_matters": "The report captures AI moving from experiments into the everyday toolkit of APT groups targeting Russia, and the emergence of a new vector: prompt injections against AI agents on victims' devices.",
    "source_note": "Summary based on the F6 press release of 27 Oct 2026 with data from F6 Threat Intelligence and the 2025-2026 Cyber Threat Landscape report; how six of the nine groups used AI is not disclosed in the release."
  }
});
