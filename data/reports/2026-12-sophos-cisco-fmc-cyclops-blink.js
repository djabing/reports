RDB.add({
  "id": "2026-12-sophos-cisco-fmc-cyclops-blink",
  "vendor": "sophos",
  "title": "Additional details on Cisco FMC attacks delivering Cyclops Blink",
  "title_ru": "Sophos: через уязвимости Cisco FMC атакующие внедряют новый вариант Cyclops Blink и двигаются к контроллерам домена",
  "url": "https://www.sophos.com/en-us/blog/additional-details-on-cisco-fmc-attacks-delivering-cyclops-blink",
  "pdf_url": "",
  "published": "2026-12-15",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "пограничные устройства",
    "Cisco FMC",
    "бэкдоры",
    "туннелирование",
    "латеральное перемещение",
    "госгруппировки"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [
    "IRON VIKING (Sandworm)",
    "UAT-11823"
  ],
  "malware": [
    "Cyclops Blink",
    "Chisel",
    "gsocket",
    "gost"
  ],
  "cves": [
    "CVE-2026-20079",
    "CVE-2026-20316"
  ],
  "ttps": [
    "T1190",
    "T1136.001",
    "T1053.003",
    "T1572",
    "T1090",
    "T1003.008",
    "T1021",
    "T1105",
    "T1059.004"
  ],
  "tldr": "Sophos CTU описала инциденты весны 2026 года, в которых через уязвимости Cisco Secure Firewall Management Center (CVE-2026-20079 и CVE-2026-20316) на устройства устанавливался вариант бэкдора Cyclops Blink для x86-64 Linux, а затем атакующие с помощью украденных админских учёток выходили на критичную доменную инфраструктуру.",
  "summary": "CTU с высокой уверенностью считает имплант вариантом Cyclops Blink с расширенными функциями сбора данных; семейство ранее связывали с группой IRON VIKING (Sandworm). В первом случае вредоносные команды с адреса 89.34.96.56 появились через несколько недель после раскрытия уязвимости 3 марта, после чего FMC ежечасно связывался с этим C2; во втором — разведка с того же адреса началась в середине мая, а имплант заработал в начале июня. С FMC атакующие читали /etc/passwd и /etc/shadow, перебирали учётные записи Active Directory, создавали учётную запись ciscoSupport, закреплялись через crontab (gsocket, gost, обратная оболочка netcat) и поднимали туннели Chisel. Sophos не согласна с Cisco Talos, объединившей Cyclops Blink и netcat-оболочку в кластер UAT-11823, и разносит их по разным кластерам; часть активности относится к другим, в том числе криминальным, участникам.",
  "key_findings": [
    "Уязвимые FMC, доступные из интернета, используются как плацдарм для разведки AD и выхода на критичные доменные системы.",
    "Имплант timezone_check — вариант Cyclops Blink для x86-64 Linux с дополнительными функциями сбора разведданных.",
    "Эксплуатация шла спустя недели после раскрытия 3 марта 2026 года, то есть на непропатченных устройствах.",
    "Закрепление — через учётку ciscoSupport и три задания crontab (gsocket, gost, обратная оболочка netcat).",
    "Sophos расходится с атрибуцией Cisco Talos и разделяет активность на несколько кластеров."
  ],
  "stats": [
    {
      "value": "3 марта 2026",
      "label": "раскрытие CVE-2026-20079 в Cisco FMC"
    },
    {
      "value": "1 час",
      "label": "интервал маяков FMC к C2 Cyclops Blink"
    },
    {
      "value": "3",
      "label": "задания crontab для закрепления (gsocket, gost, netcat)"
    }
  ],
  "recommendations": [
    "Найти и пропатчить все FMC, затронутые CVE-2026-20079 и CVE-2026-20316, и убрать их интерфейсы управления из интернета.",
    "Проверить журналы на признаки разведки или латерального перемещения с подозрительных FMC.",
    "Искать неизвестные учётные записи (например, ciscoSupport), задания crontab и туннельные утилиты на устройствах управления."
  ],
  "why_it_matters": "Системы управления межсетевыми экранами становятся точкой входа для госгруппировок: компрометация FMC даёт и закрепление вне EDR, и привилегированный путь к контроллерам домена.",
  "source_note": "Блог Sophos Counter Threat Unit, 15.12.2026. Связь Cyclops Blink с IRON VIKING — по прежним публикациям; атрибуция конкретных инцидентов — оценка Sophos, расходящаяся с Cisco Talos.",
  "en": {
    "tldr": "Sophos CTU describes spring 2026 incidents in which flaws in Cisco Secure Firewall Management Center (CVE-2026-20079 and CVE-2026-20316) were used to install a Cyclops Blink variant for x86-64 Linux, after which attackers used stolen admin accounts to reach critical domain infrastructure.",
    "summary": "CTU assesses with high confidence that the implant is a Cyclops Blink variant with extra intelligence-gathering features; the family has previously been linked to IRON VIKING (Sandworm). In the first case malicious commands from 89.34.96.56 appeared several weeks after the 3 March disclosure, after which the FMC beaconed hourly to that C2; in the second, reconnaissance from the same address began in mid-May and the implant went live in early June. From the FMC the attackers read /etc/passwd and /etc/shadow, enumerated Active Directory accounts, created a ciscoSupport account, persisted via crontab (gsocket, gost, a netcat reverse shell) and set up Chisel tunnels. Sophos disagrees with Cisco Talos, which grouped Cyclops Blink and the netcat shell under UAT-11823, and assigns them to separate clusters; part of the activity belongs to other actors, including criminals.",
    "key_findings": [
      "Vulnerable internet-facing FMCs are used as a foothold for AD reconnaissance and access to critical domain systems.",
      "The timezone_check implant is a Cyclops Blink variant for x86-64 Linux with added intelligence-gathering features.",
      "Exploitation came weeks after the 3 March 2026 disclosure, i.e. on unpatched devices.",
      "Persistence used a ciscoSupport account and three crontab entries (gsocket, gost, a netcat reverse shell).",
      "Sophos departs from Cisco Talos's attribution and splits the activity into several clusters."
    ],
    "stats": [
      {
        "value": "3 Mar 2026",
        "label": "disclosure of CVE-2026-20079 in Cisco FMC"
      },
      {
        "value": "1 hour",
        "label": "FMC beacon interval to the Cyclops Blink C2"
      },
      {
        "value": "3",
        "label": "crontab entries used for persistence (gsocket, gost, netcat)"
      }
    ],
    "recommendations": [
      "Find and patch every FMC affected by CVE-2026-20079 and CVE-2026-20316 and remove management interfaces from the internet.",
      "Review logs for signs of reconnaissance or lateral movement from suspect FMCs.",
      "Hunt for unknown accounts (such as ciscoSupport), crontab entries and tunnelling tools on management appliances."
    ],
    "why_it_matters": "Firewall management systems are becoming an entry point for state actors: compromising an FMC gives both persistence outside EDR and a privileged path to domain controllers.",
    "source_note": "Sophos Counter Threat Unit blog, 15 Dec 2026. The Cyclops Blink link to IRON VIKING comes from earlier reporting; attribution of the specific incidents is Sophos's assessment and differs from Cisco Talos."
  }
});
