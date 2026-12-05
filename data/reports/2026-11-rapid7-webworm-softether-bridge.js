RDB.add({
  "id": "2026-11-rapid7-webworm-softether-bridge",
  "vendor": "rapid7",
  "title": "Spying on Governments with Zero Lines of Malware: A Custom SoftEther Bridge in Webworm's Toolkit",
  "title_ru": "Rapid7: Webworm шпионит за госорганами Европы через модифицированный SoftEther VPN Bridge — без единой строки вредоносного кода",
  "url": "https://www.rapid7.com/blog/post/tr-spying-on-governments-no-malware-custom-webworms-toolkit-softether-bridge/",
  "pdf_url": "",
  "published": "2026-11-19",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "кибершпионаж",
    "VPN",
    "двойное назначение",
    "обход обнаружения",
    "госсектор"
  ],
  "sectors": [
    "Госсектор"
  ],
  "regions": [
    "Европа"
  ],
  "tldr": "Rapid7 описала модифицированную сборку SoftEther VPN Bridge (под видом «NtMonitor»), которую связанная с Китаем APT-группа Webworm размещает в сетях госорганов, в первую очередь европейских, для долговременного скрытого доступа. Бэкдорных функций нет — инструмент лишь мостит удалённую сеть в локальную; на VirusTotal образец детектировал один вендор.",
  "summary": "Сборка SoftEther 4.44 (build 9807) переименована и снабжена метаданными «Network Monitor Software», архив ресурсов hamcore.se2 встроен в бинарник, конфигурация setting.conf зашифрована собственным RC4-подобным шифром (сигнатура RCEN). HTTP-эндпоинты заменены на /update/alive.cgi и /update/picture.cgi, добавлен собственный PNG-«водяной знак», поэтому штатные клиенты и серверы SoftEther подключиться не могут. Бинарник примерно на 1,5 МБ больше официального. Атрибуция Webworm — средней уверенности, по пересечению с ранее описанными ESET TTP и инфраструктурой в AS 20473 (Vultr). Образец был публичен с января, но к моменту анализа детектировался лишь одним антивирусом. Rapid7 опубликовала скрипт расшифровки конфигурации, IOC и YARA-правила.",
  "key_findings": [
    "Webworm использует легитимный VPN-мост вместо вредоносного ПО: инструмент соединяет удалённую сеть атакующего с локальной сетью жертвы.",
    "Модифицированные эндпоинты и PNG-водяной знак делают сборку несовместимой со штатным SoftEther и затрудняют сигнатурное обнаружение.",
    "Конфигурация шифруется собственным RC4-подобным алгоритмом (сигнатура RCEN), ресурсы встроены в бинарник, чтобы не оставлять файлов на диске.",
    "Образец, публичный с января, на момент анализа детектировал только один антивирусный вендор.",
    "Цели — правительственные организации, прежде всего в Европе; атрибуция — средней уверенности."
  ],
  "stats": [
    {
      "value": "1",
      "label": "антивирус детектировал образец на VirusTotal"
    },
    {
      "value": "≈1,5 МБ",
      "label": "разница в размере с официальной сборкой"
    },
    {
      "value": "9",
      "label": "техник MITRE ATT&CK в отчёте"
    }
  ],
  "actors": [
    "Webworm"
  ],
  "malware": [
    "NtMonitor (SoftEther VPN Bridge)"
  ],
  "cves": [],
  "ttps": [
    "T1587.001",
    "T1027.013",
    "T1140",
    "T1036.005",
    "T1027.005",
    "T1562.004",
    "T1599",
    "T1071",
    "T1090.001"
  ],
  "recommendations": [
    "При наличии TLS-инспекции искать POST-запросы к /update/picture.cgi с Content-Type image/jpeg и телом, начинающимся с характерного PNG-водяного знака.",
    "Применить опубликованные Rapid7 IOC и YARA-правила; искать службу SEVPNBRIDGE и ветки реестра SoftEther на серверах.",
    "Изучить штатное поведение SoftEther и других VPN-инструментов двойного назначения, чтобы замечать отклонения, и контролировать появление несанкционированных VPN-мостов.",
    "Госорганам — приоритизировать такой мониторинг."
  ],
  "why_it_matters": "Кейс показывает, как APT-группы обходятся без вредоносного кода, используя легитимные сетевые инструменты, которые почти не детектируются, — защите нужен контроль поведения и инвентаризация ПО, а не только сигнатуры.",
  "source_note": "Выжимка по оригинальной публикации Rapid7 (автор Milan Spinka, 19.11.2026). Rapid7 указывает идентификатор техники отключения межсетевого экрана как T1686.003; в карточке использован соответствующий ID T1562.004.",
  "en": {
    "tldr": "Rapid7 described a modified SoftEther VPN Bridge build (disguised as 'NtMonitor') that the China-aligned APT group Webworm places in government networks, mainly in Europe, for long-term covert access. It has no backdoor functionality and merely bridges a remote network into the local one; only one vendor on VirusTotal detected the sample.",
    "summary": "The SoftEther 4.44 (build 9807) build is renamed and carries 'Network Monitor Software' metadata, the hamcore.se2 resource archive is embedded in the binary, and the setting.conf configuration is encrypted with a custom RC4-like cipher (RCEN magic). HTTP endpoints were replaced with /update/alive.cgi and /update/picture.cgi and a custom PNG watermark was added, so stock SoftEther clients and servers cannot connect. The binary is about 1.5 MB larger than the official build. Attribution to Webworm is moderate-confidence, based on overlap with TTPs previously reported by ESET and infrastructure in AS 20473 (Vultr). The sample had been public since January but was detected by only one antivirus at analysis time. Rapid7 published a configuration decryption script, IOCs and YARA rules.",
    "key_findings": [
      "Webworm uses a legitimate VPN bridge instead of malware: the tool connects the attacker's remote network to the victim's local network.",
      "Modified endpoints and a PNG watermark make the build incompatible with stock SoftEther and hamper signature detection.",
      "The configuration is encrypted with a custom RC4-like algorithm (RCEN magic) and resources are embedded in the binary to avoid files on disk.",
      "The sample, public since January, was detected by only one antivirus vendor at analysis time.",
      "Targets are government organisations, primarily in Europe; attribution is moderate-confidence."
    ],
    "stats": [
      {
        "value": "1",
        "label": "antivirus vendor detected the sample on VirusTotal"
      },
      {
        "value": "~1.5 MB",
        "label": "size difference from the official build"
      },
      {
        "value": "9",
        "label": "MITRE ATT&CK techniques in the report"
      }
    ],
    "recommendations": [
      "Where TLS inspection is available, look for POST requests to /update/picture.cgi with Content-Type image/jpeg and a body starting with the distinctive PNG watermark.",
      "Apply the IOCs and YARA rules published by Rapid7; hunt for the SEVPNBRIDGE service and SoftEther registry paths on servers.",
      "Learn the native behaviour of SoftEther and other dual-use VPN tools to spot deviations, and watch for unauthorised VPN bridges.",
      "Government defenders should prioritise this monitoring."
    ],
    "why_it_matters": "The case shows how APT groups do without malicious code by using legitimate networking tools that are barely detected, so defence needs behavioural monitoring and software inventory, not just signatures.",
    "source_note": "Summary based on the original Rapid7 publication (by Milan Spinka, 19 November 2026). Rapid7 lists the firewall-tampering technique as T1686.003; the card uses the corresponding ID T1562.004."
  }
});
