RDB.add({
  "id": "2026-10-huntress-adversary-tactics-october",
  "vendor": "huntress",
  "title": "Threat View from the Lens of Huntress Adversary Tactics: October 2026",
  "title_ru": "Huntress: обзор тактик атакующих за октябрь 2026 — повтор токенов Microsoft 365 в 79 организациях и злоупотребление учётными данными ConnectWise в 162 тенантах",
  "url": "https://www.huntress.com/threat-library/adversary-tactics/october-2026",
  "pdf_url": "",
  "published": "2026-10-31",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "landscape",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "Microsoft 365",
    "AiTM",
    "повтор токенов",
    "MSP",
    "программы-вымогатели"
  ],
  "sectors": [
    "MSP",
    "Малый и средний бизнес"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "За 10 недель злоумышленники, крадущие сессии через AiTM-прокси и фишинг с device code, выполнили 497 успешных входов в 79 организациях (и более 200 тыс. неудачных) с инфраструктуры 1337 Services GmbH. Также — злоупотребление учётными данными ConnectWise (SkyKick) в 162 тенантах, эксплуатация AhsayCBS и атака Akira через RDP.",
  "summary": "После компрометации операторы регистрировали поддельные устройства Entra (48), подменяли методы MFA и создавали скрытые правила почты. Фальшивый сайт WatchGuard VPN из выдачи Bing собирал адрес VPN-сервера и учётные данные (дважды, через «ошибку» первой отправки) и затем отдавал настоящий подписанный установщик. В инциденте Akira атакующие вошли по RDP, отключили Bitdefender, использовали procdump из C:\\PerfLogs, туннель GOST и Rclone для эксфильтрации. 15 октября украденная учётная запись ConnectWise Cloud Backup дала Graph-токены и несанкционированные входы в 162 тенанта; приложение выдало себе роль глобального администратора (21 октября Microsoft связала это со Storm-0940 и фреймворком ARTEX). Цепочка из двух уязвимостей AhsayCBS давала RCE от SYSTEM, после чего ставились JSP-веб-шеллы и XMRig под видом Edge. Отмечены утечка PHP2Shell (CVE-2026-109618/109619), компрометация релиза LiteLLM 1.107.0 на PyPI и инцидент Railway. Команда ITDR находит регистрацию поддельных устройств примерно в каждом шестом расследованном инциденте.",
  "key_findings": [
    "Кампания повтора токенов Microsoft 365: 497 успешных входов в 79 организациях, более 200 тыс. неудачных попыток, 48 поддельных устройств Entra.",
    "Компрометация учётных данных ConnectWise Cloud Backup привела к несанкционированным входам в 162 тенанта и самоназначению роли глобального администратора.",
    "Фишинговый сайт WatchGuard VPN из поисковой выдачи собирал два набора учётных данных и выдавал легитимный подписанный установщик.",
    "Цепочка уязвимостей AhsayCBS (ПО резервного копирования MSP) давала RCE от SYSTEM с последующей установкой веб-шеллов и майнера.",
    "Регистрация поддельных устройств встречается примерно в каждом шестом инциденте, расследованном командой ITDR."
  ],
  "stats": [
    {
      "value": "497",
      "label": "успешных входов по украденным токенам в 79 организациях"
    },
    {
      "value": "162",
      "label": "тенанта с несанкционированными входами через ConnectWise"
    },
    {
      "value": "48",
      "label": "поддельных устройств Entra"
    },
    {
      "value": "1 из 6",
      "label": "инцидентов ITDR с поддельными устройствами"
    }
  ],
  "actors": [
    "Storm-0940"
  ],
  "malware": [
    "Akira",
    "XMRig",
    "GOST",
    "Rclone"
  ],
  "cves": [
    "CVE-2026-109618",
    "CVE-2026-109619"
  ],
  "ttps": [
    "T1557",
    "T1528",
    "T1550.001",
    "T1098.005",
    "T1564.008",
    "T1021.001",
    "T1562.001",
    "T1567.002",
    "T1505.003"
  ],
  "recommendations": [
    "Применять условный доступ, ограничить device code flow, при компрометации отзывать сессии, удалять незнакомые устройства и методы MFA, проверять правила почты.",
    "Скачивать VPN-клиенты только по закладкам на официальные сайты и считать введённые на подозрительных страницах учётные данные скомпрометированными.",
    "Проверять секреты и сертификаты корпоративных приложений и назначения ролей поставщикам; отключать (не удаляя) затронутые приложения.",
    "Срочно обновить AhsayCBS и ограничить доступ к интерфейсам управления; инвентаризировать и обновить все установки PHP."
  ],
  "why_it_matters": "Обзор фиксирует сдвиг атак малого и среднего бизнеса к идентичностям и доверенным поставщикам: кража токенов и злоупотребление приложениями партнёров обходят MFA и периметр.",
  "source_note": "Выжимка по оригинальной публикации Huntress (31.10.2026). Цифры — по телеметрии и расследованиям SOC Huntress среди её клиентов.",
  "en": {
    "tldr": "Over 10 weeks, attackers stealing sessions through AiTM relays and device-code phishing achieved 497 successful sign-ins across 79 organisations (plus more than 200,000 failed attempts) from 1337 Services GmbH infrastructure. Also covered: ConnectWise (SkyKick) credential abuse across 162 tenants, AhsayCBS exploitation and an Akira attack via RDP.",
    "summary": "After compromise, operators registered rogue Entra devices (48), replaced MFA methods and created hidden inbox rules. A fake WatchGuard VPN site surfaced via Bing harvested the VPN server address and credentials (twice, by rejecting the first submission) and then served a genuine signed installer. In the Akira incident the attackers entered via RDP, disabled Bitdefender, used procdump from C:\\PerfLogs, the GOST tunnel and Rclone for exfiltration. On 15 October a stolen ConnectWise Cloud Backup credential yielded Graph tokens and unauthorised sign-ins to 162 tenants; an application granted itself Global Administrator (on 21 October Microsoft linked this to Storm-0940 and the ARTEX framework). A two-vulnerability AhsayCBS chain gave RCE as SYSTEM, followed by JSP web shells and XMRig disguised as Edge. The review also covers the PHP2Shell leak (CVE-2026-109618/109619), the compromised LiteLLM 1.107.0 release on PyPI and the Railway incident. The ITDR team finds rogue device registration in roughly one in six investigated incidents.",
    "key_findings": [
      "Microsoft 365 token replay campaign: 497 successful sign-ins across 79 organisations, more than 200,000 failed attempts and 48 rogue Entra devices.",
      "A compromised ConnectWise Cloud Backup credential led to unauthorised sign-ins in 162 tenants and self-assigned Global Administrator rights.",
      "A WatchGuard VPN phishing site in search results harvested two sets of credentials and delivered a legitimate signed installer.",
      "An AhsayCBS (MSP backup software) vulnerability chain gave RCE as SYSTEM, followed by web shells and a miner.",
      "Rogue device registration appears in roughly one in six incidents investigated by the ITDR team."
    ],
    "stats": [
      {
        "value": "497",
        "label": "successful sign-ins with stolen tokens across 79 organisations"
      },
      {
        "value": "162",
        "label": "tenants with unauthorised sign-ins via ConnectWise"
      },
      {
        "value": "48",
        "label": "rogue Entra devices"
      },
      {
        "value": "1 in 6",
        "label": "ITDR incidents involving rogue devices"
      }
    ],
    "recommendations": [
      "Use Conditional Access, restrict device code flow and, on compromise, revoke sessions, remove unfamiliar devices and MFA methods and review inbox rules.",
      "Download VPN clients only from bookmarked official sites and treat credentials entered on suspicious pages as compromised.",
      "Review enterprise application secrets and certificates and vendor role assignments; disable (rather than delete) affected applications.",
      "Patch AhsayCBS urgently and restrict management interface access; inventory and patch all PHP installations."
    ],
    "why_it_matters": "The review captures the shift of attacks on SMBs towards identities and trusted vendors: token theft and abuse of partner applications bypass MFA and the perimeter.",
    "source_note": "Summary based on the original Huntress publication (31 October 2026). Figures come from Huntress SOC telemetry and investigations across its customer base."
  }
});
