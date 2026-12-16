RDB.add({
  "id": "2026-12-huntress-aurora-ransomware",
  "vendor": "huntress",
  "title": "Shining The Light on Aurora Ransomware",
  "title_ru": "Huntress: разбор атаки RaaS Aurora на юридическую компанию — VPN, обратный туннель и шифрование сетевых ресурсов",
  "url": "https://www.huntress.com/blog/aurora-ransomware",
  "pdf_url": "",
  "published": "2026-12-14",
  "date_precision": "day",
  "added": "2026-12-16",
  "type": "ransomware",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "программы-вымогатели",
    "RaaS",
    "VPN",
    "удалённый доступ",
    "ESXi"
  ],
  "sectors": [
    "Юриспруденция"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [
    "Aurora"
  ],
  "malware": [
    "Aurora"
  ],
  "cves": [],
  "ttps": [
    "T1133",
    "T1110",
    "T1078",
    "T1572",
    "T1053.005",
    "T1021.006",
    "T1021.001",
    "T1486",
    "T1490",
    "T1567"
  ],
  "tldr": "Huntress расследовала атаку русскоязычного RaaS Aurora (Aur0ra) на юридическую компанию в конце ноября 2026 года: вход через VPN после подбора учётных записей, обратный туннель, WinRM и RDP, затем шифрование сетевых ресурсов с центрального узла. В шифровальщике нашлись режимы для Windows, Linux и ESXi.",
  "summary": "Вторжение началось за три дня до установки агента Huntress, поэтому часть телеметрии отсутствует. Атакующий подбирал пароли к нескольким учётным записям VPN с одного IP, получил доступ, установил обратный туннель WpnAgentManager.exe с закреплением через планировщик задач, управлял хостами через WinRM и RDP и запускал шифровальщик с центральной машины против сетевых папок (расширение .aurora). Для эксфильтрации был подготовлен s5cmd, переименованный в scvhost.exe, но факт выгрузки подтвердить не удалось. В строках шифровальщика есть режимы ESXi и отключения Hyper-V, команды против восстановления и упоминания устройств Wi-SUN, что может указывать на интерес к OT. Записка о выкупе — три предложения, без заявлений о краже данных. Использования ИИ, о котором ранее писала Cloud Security Alliance, в этом инциденте не обнаружено.",
  "key_findings": [
    "Первичный доступ — подбор паролей к VPN без MFA.",
    "Для управления использовались обратный туннель, WinRM и RDP; шифрование запускалось удалённо с одной машины против сетевых ресурсов.",
    "Шифровальщик поддерживает Windows, Linux и ESXi, содержит команды против восстановления и строки, связанные с OT-устройствами Wi-SUN.",
    "Агент EDR, установленный уже после начала вторжения, видит лишь финальную стадию атаки."
  ],
  "stats": [
    {
      "value": "3 дня",
      "label": "длилось вторжение до установки агента Huntress"
    },
    {
      "value": "9",
      "label": "конечных точек сообщили об активности сразу после установки агента"
    }
  ],
  "recommendations": [
    "Включить MFA для VPN и отслеживать серии неудачных входов.",
    "Ограничить и мониторить RDP, WinRM и другие средства удалённого администрирования.",
    "Сократить доступ к общим сетевым папкам и сегментировать сеть.",
    "Держать изолированные и проверенные резервные копии; разворачивать мониторинг до инцидента, а не после."
  ],
  "why_it_matters": "Aurora демонстрирует типовой сценарий атаки на средний бизнес через VPN без MFA, а поддержка ESXi и строки про OT показывают, что даже давние RaaS расширяют спектр целей.",
  "source_note": "Разбор инцидента Huntress (Harlan Carvey, Lindsey O'Donnell-Welch) от 14.12.2026; шифровальщик не запускался в песочнице, поведение частично выведено из строк.",
  "en": {
    "tldr": "Huntress investigated an attack by the Russian-speaking Aurora (Aur0ra) RaaS on a legal-sector firm in late November 2026: VPN access after password guessing, a reverse tunnel, WinRM and RDP, then encryption of network shares from a central host. The encryptor contains Windows, Linux and ESXi modes.",
    "summary": "The intrusion began three days before the Huntress agent was installed, so some telemetry is missing. The attacker tried passwords against several VPN accounts from one IP, gained access, installed the WpnAgentManager.exe reverse tunnel with scheduled-task persistence, used WinRM and RDP, and ran the encryptor from a central machine against network shares (.aurora extension). s5cmd renamed to scvhost.exe was staged for exfiltration, but data theft could not be confirmed. Encryptor strings show ESXi and Hyper-V-related options, recovery-inhibiting commands and references to Wi-SUN devices, possibly hinting at OT interest. The ransom note is three sentences long with no data-theft claims. The AI use previously reported by the Cloud Security Alliance was not observed in this incident.",
    "key_findings": [
      "Initial access was password guessing against VPN without MFA.",
      "A reverse tunnel, WinRM and RDP were used for control; encryption was launched remotely from one machine against network shares.",
      "The encryptor supports Windows, Linux and ESXi and contains recovery-inhibiting commands and strings referencing Wi-SUN OT devices.",
      "An EDR agent installed after the intrusion began sees only the final stage of the attack."
    ],
    "stats": [
      {
        "value": "3 days",
        "label": "intrusion duration before the Huntress agent was installed"
      },
      {
        "value": "9",
        "label": "endpoints reported activity right after agent deployment"
      }
    ],
    "recommendations": [
      "Require MFA for VPN and monitor bursts of failed logins.",
      "Restrict and monitor RDP, WinRM and other remote administration tools.",
      "Limit access to file shares and segment the network.",
      "Keep isolated, tested backups and deploy monitoring before an incident, not after."
    ],
    "why_it_matters": "Aurora shows the typical mid-market attack path via VPN without MFA, while ESXi support and OT-related strings show that even long-running RaaS operations are widening their targets.",
    "source_note": "Huntress incident analysis by Harlan Carvey and Lindsey O'Donnell-Welch, 14 Dec 2026; the encryptor was not run in a sandbox and some behaviour is inferred from strings."
  }
});
