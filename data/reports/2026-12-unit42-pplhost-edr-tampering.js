RDB.add({
  "id": "2026-12-unit42-pplhost-edr-tampering",
  "vendor": "unit42",
  "title": "Pushing the Boundaries of PPL: EDR Tampering via PPLhost",
  "title_ru": "Unit 42: PPLhost — два новых способа обойти Protected Process Light, снять дамп LSASS и остановить EDR",
  "url": "https://unit42.paloaltonetworks.com/bypassing-windows-ppl-pplhost/",
  "pdf_url": "",
  "published": "2026-12-01",
  "date_precision": "day",
  "added": "2026-12-03",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 1,
  "tier": "case",
  "tags": [
    "Windows",
    "обход EDR",
    "LSASS",
    "кража учётных данных"
  ],
  "sectors": [
    "Все отрасли"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1562.001",
    "T1003.001",
    "T1543.003",
    "T1112",
    "T1574"
  ],
  "tldr": "Unit 42 показала PoC PPLhost: имея права администратора, можно запустить код с уровнем Protected Process Light, снять дамп памяти LSASS и завершить защищённые процессы EDR. Microsoft не считает это уязвимостью, так как нужны права администратора.",
  "summary": "Первая техника, Bring Your Own Vulnerable Service DLL (BYOVSDLL), использует то, что svchost.exe можно запустить как PPL через параметр LaunchProtected. Подменив ServiceDll службы на старую уязвимую библиотеку (tapisrv.dll с публичным эксплойтом use-after-free) и установив подписанный каталог, исследователи выполнили shellcode в PPL-процессе, сняли дамп LSASS и завершили Windows Defender. Вторая техника использует собственную точку входа ServiceMain из любой подписанной DLL; защиту svchost от этого обходят, подсунув старую версию svchost.exe со встроенной подписью. Обе техники работают в пользовательском режиме, без уязвимых драйверов.",
  "key_findings": [
    "PPL не защищает LSASS и EDR от администратора, если тот может менять конфигурацию служб: достаточно LaunchProtected, ServiceDll, ObjectName и RequiredPrivileges.",
    "Даунгрейд службы до уязвимой версии возвращает уже исправленные уязвимости — патчи становятся бесполезными.",
    "Вторая техника скрытнее: не требует даунгрейда службы, но использует старый svchost.exe без защиты от собственного ServiceMain.",
    "Microsoft отнесла находки к ситуации без пересечения границы безопасности — исправлений не будет."
  ],
  "stats": [
    {
      "value": "2",
      "label": "новые техники обхода PPL (BYOVSDLL и Custom Service Routine)"
    },
    {
      "value": "0",
      "label": "уязвимых драйверов нужно — атака целиком в пользовательском режиме"
    }
  ],
  "recommendations": [
    "Включить Credential Guard для защиты учётных данных LSASS.",
    "Отслеживать изменения ServiceDll, LaunchProtected и других критичных параметров служб в реестре.",
    "Искать появление старых версий системных DLL и svchost.exe и установку посторонних каталогов подписи."
  ],
  "why_it_matters": "Многие защитные решения полагаются на PPL как на последний барьер после компрометации администратора; исследование показывает, что этот барьер можно снять штатными механизмами служб Windows.",
  "source_note": "Исследование Unit 42 (Palo Alto Networks) от 01.12.2026; техники продемонстрированы как PoC, использование злоумышленниками не зафиксировано.",
  "en": {
    "tldr": "Unit 42 demonstrated the PPLhost PoC: with administrator rights an attacker can run code at Protected Process Light level, dump LSASS memory and kill protected EDR processes. Microsoft does not treat this as a vulnerability because admin rights are required.",
    "summary": "The first technique, Bring Your Own Vulnerable Service DLL (BYOVSDLL), relies on svchost.exe being launchable as PPL via the LaunchProtected value. By pointing a service's ServiceDll at an old vulnerable library (tapisrv.dll with a public use-after-free exploit) and installing a signed catalog, the researchers ran shellcode inside a PPL process, dumped LSASS and terminated Windows Defender. The second technique uses a custom ServiceMain entry point from any signed DLL; svchost's mitigation against this is bypassed by supplying an older svchost.exe with an embedded signature. Both techniques work in user mode without vulnerable drivers.",
    "key_findings": [
      "PPL does not protect LSASS and EDR from an administrator who can change service configuration: LaunchProtected, ServiceDll, ObjectName and RequiredPrivileges suffice.",
      "Downgrading a service to a vulnerable version reintroduces already patched flaws, making patches ineffective.",
      "The second technique is stealthier: no service downgrade, but an old svchost.exe lacking the custom ServiceMain mitigation.",
      "Microsoft considers the findings not to cross a security servicing boundary, so no fixes are planned."
    ],
    "stats": [
      {
        "value": "2",
        "label": "new PPL bypass techniques (BYOVSDLL and Custom Service Routine)"
      },
      {
        "value": "0",
        "label": "vulnerable drivers needed: the attack runs fully in user mode"
      }
    ],
    "recommendations": [
      "Enable Credential Guard to protect LSASS credentials.",
      "Monitor changes to ServiceDll, LaunchProtected and other critical service registry values.",
      "Hunt for older versions of system DLLs and svchost.exe and installation of unexpected signature catalogs."
    ],
    "why_it_matters": "Many security products rely on PPL as the last barrier after an administrator account is compromised; the research shows this barrier can be removed using built-in Windows service mechanisms.",
    "source_note": "Unit 42 (Palo Alto Networks) research of 1 December 2026; the techniques are demonstrated as a PoC and in-the-wild use has not been observed."
  }
});
