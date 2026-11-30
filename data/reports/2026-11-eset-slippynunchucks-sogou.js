RDB.add({
  "id": "2026-11-eset-slippynunchucks-sogou",
  "vendor": "eset",
  "title": "SlippyNunchucks hijacks Sogou Input Method’s brand promotion mechanism to distribute malware",
  "title_ru": "ESET: SlippyNunchucks распространяет DarkVigil через механизм продвижения брендов в Sogou Input Method",
  "url": "https://www.welivesecurity.com/en/eset-research/slippynunchucks-hijacks-sogou-input-methods-brand-promotion-mechanism-to-distribute-malware/",
  "pdf_url": "",
  "published": "2026-11-04",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "apt",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "APT",
    "кибершпионаж",
    "государственные группировки",
    "легитимное ПО",
    "уязвимости",
    "DNS hijacking"
  ],
  "sectors": [
    "Частные пользователи",
    "Кросс-отраслевой"
  ],
  "regions": [
    "Азия",
    "Юго-Восточная Азия",
    "Южная Азия",
    "Ближний Восток"
  ],
  "tldr": "ESET описала операцию связанной с Китаем группы SlippyNunchucks, которая с июля 2026 года подменяет DNS-ответы для небезопасных HTTP-запросов Sogou Input Method и доставляет имплант DarkVigil. Подменяется конфигурация механизма продвижения брендов, после чего штатные процессы IME сами запускают вредоносный код. Tencent исправила проблему в версии 16.10, перейдя на HTTPS.",
  "summary": "ESET отслеживает набор DarkVigil (он же FDMTP) и его оператора SlippyNunchucks с 2025 года; группа активна как минимум с 15 сентября 2023 года и, по оценке ESET, является отдельной связанной с Китаем APT-группой без известных пересечений с Mustang Panda. С 1 июля 2026 года, через три дня после выхода чистой версии QuickFox (ранее скомпрометированной через цепочку поставок), компонент SGTool.exe из Sogou Input Method начал запускать DarkVigil. Запрос к config.pinyin.sogou[.]com/api/brandScd/getBrandScd.php, который получает конфигурацию значков брендовых словарей, в средах жертв разрешался на серверы атакующих и возвращал зашифрованную вредоносную конфигурацию. Она загружала подписанный бинарный файл Adobe под видом SogouComMgr.exe и библиотеку libcef.dll (DarkVigil) для side-loading; запуск обеспечивали штатные механизмы управления компонентами IME, что давало закрепление без отдельного механизма. Точка подмены DNS не установлена: рассматриваются скомпрометированные маршрутизаторы или перехват на уровне провайдера. DarkVigil — модульный .NET-набор с более чем 20 плагинами на базе фреймворка Vigil и TouchSocket, использующий протокол DMTP с обратным RPC. ESET сообщила Tencent о проблеме 11 сентября 2026 года; исправление вышло в версии 16.10, уязвимости присвоен CVE-2026-120422.",
  "key_findings": [
    "Атаки фиксировались против организаций и китайскоязычных пользователей в Гонконге, Таиланде, Японии, Вьетнаме, Омане и Шри-Ланке.",
    "SGTool.exe обращается к 20 эндпоинтам config.pinyin.sogou[.]com по незашифрованному HTTP, хотя хост поддерживает HTTPS с валидным сертификатом.",
    "Вредоносная конфигурация подменяла поля md5 под полезную нагрузку и задавала пути, при которых запуск происходит через SogouComMgr.exe или загрузку компонента BizCenterCom.",
    "Ранее SlippyNunchucks использовала для доставки DarkVigil также QuickFox, QingTalk, MiYunChat, SoftCam и tawk.to.",
    "Плагины DarkVigil хранятся в сжатом виде в реестре (HKCU\\Software\\Microsoft\\IME\\<HWID>) и связываются с C&C через клиент как ретранслятор по DMTP."
  ],
  "stats": [
    {
      "value": "6",
      "label": "стран с зафиксированными жертвами операции"
    },
    {
      "value": "20",
      "label": "HTTP-эндпоинтов config.pinyin.sogou[.]com в SGTool.exe без шифрования"
    },
    {
      "value": ">20",
      "label": "известных плагинов DarkVigil"
    },
    {
      "value": "16.10",
      "label": "версия Sogou Input Method с исправлением (переход на HTTPS)"
    }
  ],
  "actors": [
    "SlippyNunchucks"
  ],
  "malware": [
    "DarkVigil",
    "FDMTP"
  ],
  "cves": [
    "CVE-2026-120422"
  ],
  "ttps": [
    "T1659",
    "T1557",
    "T1574.001",
    "T1036.005",
    "T1112",
    "T1071.001",
    "T1105",
    "T1573",
    "T1041"
  ],
  "recommendations": [
    "Обновить Sogou Input Method для Windows до версии 16.10 или новее.",
    "Проверять конфигурацию DNS на маршрутизаторах и контролировать, на какие адреса разрешаются служебные домены установленного ПО.",
    "Искать в каталоге \\SogouInput\\Components\\ подменённый SogouComMgr.exe и посторонний libcef.dll, использовать IoC из репозитория ESET на GitHub."
  ],
  "why_it_matters": "Кейс показывает, что незашифрованные служебные запросы популярного легитимного ПО позволяют доставлять ВПО без эксплойта и без компрометации самого вендора, если атакующий контролирует разрешение DNS.",
  "source_note": "Выжимка по блогу ESET Research на WeLiveSecurity. Атрибуция и оценки — ESET; анализ протокола DMTP выполнен ESET на образцах 2025 года.",
  "en": {
    "tldr": "ESET describes an operation by the China-aligned group SlippyNunchucks that, since July 2026, has hijacked DNS resolution for insecure HTTP requests made by Sogou Input Method to deliver the DarkVigil implant. The group swaps the configuration of the brand promotion mechanism, so that the IME's own workflows launch the malicious code. Tencent addressed the issue in version 16.10 by moving to HTTPS.",
    "summary": "ESET has tracked the DarkVigil toolset (also known as FDMTP) and its operator SlippyNunchucks since 2025; the group has been active since at least September 15th, 2023 and, in ESET's assessment, is a distinct China-aligned APT group with no known overlaps with Mustang Panda. From July 1st, 2026, three days after QuickFox (previously abused via a supply-chain compromise) released a clean version, the Sogou Input Method component SGTool.exe started launching DarkVigil. A request to config.pinyin.sogou[.]com/api/brandScd/getBrandScd.php, which retrieves the icon configuration for branded cell dictionaries, resolved in victims' environments to attacker servers that returned an encrypted malicious configuration. It downloaded a signed Adobe binary saved as SogouComMgr.exe and a libcef.dll (DarkVigil) for side-loading; execution came from the IME's existing component management workflows, providing persistence without a separate mechanism. Where the DNS manipulation occurs is unknown; possibilities include compromised routers or ISP-level interception. DarkVigil is a modular .NET toolset with more than 20 plugins, built on the Vigil framework and TouchSocket, and uses the DMTP protocol with reverse RPC. ESET reported the issue to Tencent on September 11th, 2026; the fix shipped in version 16.10 and the vulnerability was assigned CVE-2026-120422.",
    "key_findings": [
      "The operation targeted organizations and Chinese-speaking individuals in Hong Kong, Thailand, Japan, Vietnam, Oman and Sri Lanka.",
      "SGTool.exe accesses 20 endpoints on config.pinyin.sogou[.]com over unencrypted HTTP, although the host supports HTTPS with a valid certificate.",
      "The malicious configuration had its md5 fields modified to match the payloads and set paths so that execution occurs via SogouComMgr.exe or the loading of the BizCenterCom component.",
      "SlippyNunchucks has also abused QuickFox, QingTalk, MiYunChat, SoftCam and tawk.to to deploy DarkVigil.",
      "DarkVigil plugins are stored compressed in the registry (HKCU\\Software\\Microsoft\\IME\\<HWID>) and connect to the C&C via the client as a relay over DMTP."
    ],
    "stats": [
      {
        "value": "6",
        "label": "countries with observed victims of the operation"
      },
      {
        "value": "20",
        "label": "config.pinyin.sogou[.]com endpoints accessed by SGTool.exe over plain HTTP"
      },
      {
        "value": ">20",
        "label": "known DarkVigil plugins"
      },
      {
        "value": "16.10",
        "label": "Sogou Input Method version with the fix (migration to HTTPS)"
      }
    ],
    "recommendations": [
      "Update Sogou Input Method for Windows to version 16.10 or later.",
      "Check DNS settings on routers and monitor how service domains of installed software resolve.",
      "Look for a replaced SogouComMgr.exe and an unexpected libcef.dll under \\SogouInput\\Components\\, and apply the IoCs from ESET's GitHub repository."
    ],
    "why_it_matters": "The case shows that unencrypted service requests in popular legitimate software allow malware delivery without an exploit or a compromise of the vendor, as long as the attacker controls DNS resolution.",
    "source_note": "Summary of the ESET Research blogpost on WeLiveSecurity. Attribution and assessments are ESET's; the DMTP protocol analysis was performed by ESET on 2025 samples."
  }
});
