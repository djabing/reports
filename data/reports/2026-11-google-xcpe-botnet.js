RDB.add({
  "id": "2026-11-google-xcpe-botnet",
  "vendor": "google",
  "title": "Shutting the Door on the XCPE Botnet",
  "title_ru": "Ликвидация ботнета XCPE: производитель приставок встроил бэкдор в прошивку 1,3 млн устройств",
  "url": "https://cloud.google.com/blog/topics/threat-intelligence/shutting-the-door-on-the-xcpe-botnet",
  "pdf_url": "",
  "published": "2026-11-02",
  "date_precision": "day",
  "added": "2026-11-30",
  "type": "mobile",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "ботнеты",
    "прошивка",
    "цепочка поставок",
    "бэкдор",
    "прокси",
    "мошенничество",
    "Android"
  ],
  "sectors": [
    "Потребители"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Google вместе с партнёрами вывела из строя бэкдор XCPE, превративший более 1,3 млн Android TV-приставок в ботнет. По оценке GTIG с высокой уверенностью, бэкдор намеренно разработал и эксплуатировал производитель Videostrong Technology Co., продавая доступ к устройствам аффилиатам, которые ставили модули рекламного мошенничества и резидентных прокси.",
  "summary": "Бэкдор x.cpe (в части сборок com.oemservice) предустановлен в разделе прошивки, работает с правами android.uid.system и переустанавливается из раздела /oem/ после удаления. Он получает конфигурацию по HTTP с доменов *.anyevonline[.]com, затем держит постоянное соединение MQTT с брокером mqtt.szbboys[.]com и по командам тихо устанавливает APK, отключает Google Play Protect, выполняет shell-команды, снимает экран, вводит нажатия клавиш и проводит сетевую разведку. С конца 2024 г. — возможно, в ответ на меры против BadBox — модули вынесены в отдельный загрузчик com.abc.nexus с антианализом libseccomp_guard.so, а с августа 2026 г. его заменяют дропперы под видом системных приложений, получающие root через перезапуск adbd. Модули аффилиатов превращают приставку в выходной узел резидентных прокси (Linkfog, Jaguar, AppSalt/Honeygain, BWM/IPWeb, GaGaNode, NetNut/Popanet, Traffmonetizer, EarnFM), в инструмент рекламного мошенничества (Fission, HiddenView) или загружают дополнительные бэкдоры (Spirit, Moyu, Bird). Основная масса заражённых устройств — приставки, но встречались и телемедицинские устройства, караоке-системы и цифровые вывески. Google через суд изъяла домены и серверы Videostrong и C2 более десятка семейств модулей — это, по оценке, отрежет ещё не менее 10 млн заражённых устройств, — запретила Videostrong выпускать сертифицированные Android-устройства и изменила проверку целостности прошивок. В операции участвовали Национальное полицейское агентство Японии, Lumen, HUMAN Security, Plume, Synthient и TrendAI.",
  "key_findings": [
    "Вредоносная функциональность заложена самим производителем во множество моделей и брендов на протяжении нескольких лет — это не ошибка и не действия отдельного инсайдера.",
    "Videostrong обходил сертификационные тесты Google, загружая вредоносный код уже после первой загрузки устройства.",
    "Монетизация многоуровневая: на одном устройстве могли работать до трёх SDK резидентных прокси одновременно.",
    "Резидентные прокси-сервисы почти всегда подключают устройства без согласия пользователя, а согласие запрашивают только под давлением политик платформ.",
    "Бэкдоры, рекламное мошенничество и прокси-провайдеры образуют связанную цепочку поставок, которая быстро восстанавливается после разовых ликвидаций."
  ],
  "stats": [
    {
      "value": "1,3 млн+",
      "label": "приставок в ботнете XCPE"
    },
    {
      "value": "10 млн+",
      "label": "дополнительных устройств отрезано изъятием C2 модулей аффилиатов"
    },
    {
      "value": "десяток+",
      "label": "семейств ВПО, чьи C2-домены изъяты"
    }
  ],
  "actors": [
    "Videostrong Technology Co."
  ],
  "malware": [
    "XCPE",
    "Spirit",
    "Moyu",
    "Bird",
    "Fission",
    "HiddenView",
    "Jaguar"
  ],
  "cves": [],
  "ttps": [
    {
      "id": "T1474.003",
      "name": "Supply Chain Compromise: Compromise Software Supply Chain"
    },
    {
      "id": "T1407",
      "name": "Download New Code at Runtime"
    },
    {
      "id": "T1629.003",
      "name": "Impair Defenses: Disable or Modify Tools"
    },
    {
      "id": "T1404",
      "name": "Exploitation for Privilege Escalation"
    },
    {
      "id": "T1513",
      "name": "Screen Capture"
    },
    {
      "id": "T1643",
      "name": "Generate Traffic from Victim"
    },
    {
      "id": "T1437.001",
      "name": "Application Layer Protocol: Web Protocols"
    }
  ],
  "recommendations": [
    "Покупать приставки и другие подключённые устройства только у проверенных производителей из списка партнёров Android TV и следить, чтобы Google Play Protect был включён.",
    "Не устанавливать приложения, предлагающие плату за «неиспользуемый трафик» или «общий доступ к интернету».",
    "Ритейлерам и дистрибьюторам требовать независимого аудита безопасности от ODM-производителей и снимать с продажи устройства уличённых в злоупотреблениях вендоров.",
    "Провайдерам и платформам обмениваться данными о бэкдорах и нелегальных прокси-сетях и отслеживать соединения устройств с известной C2-инфраструктурой."
  ],
  "why_it_matters": "Случай показывает, что угроза может исходить от самого производителя: дешёвые устройства с предустановленным бэкдором становятся инфраструктурой для мошенничества и маскировки чужого трафика через домашние сети.",
  "source_note": "Выжимка по первоисточнику — публикации Google Threat Intelligence Group от 02.11.2026. Оценка роли Videostrong — позиция Google; распределение заражений по странам в отчёте приведено только на карте без цифр.",
  "en": {
    "tldr": "Google and partners dismantled the XCPE backdoor, which had turned more than 1.3 million Android TV set-top boxes into a botnet. GTIG assesses with high confidence that the backdoor was intentionally built and operated by manufacturer Videostrong Technology Co., which sold device access to affiliates who loaded ad-fraud and residential proxy modules.",
    "summary": "The x.cpe backdoor (com.oemservice in some builds) is preloaded in the firmware partition, runs as android.uid.system and reinstalls itself from the /oem/ partition after removal. It fetches configuration over HTTP from *.anyevonline[.]com, then keeps a persistent MQTT connection to the mqtt.szbboys[.]com broker and on command silently installs APKs, disables Google Play Protect, runs shell commands, captures the screen, injects keystrokes and performs network reconnaissance. Since late 2024 — possibly in response to enforcement against BadBox — modules were moved into a separate loader, com.abc.nexus, with the libseccomp_guard.so anti-analysis utility, and since August 2026 it is being replaced by droppers disguised as system apps that gain root by restarting adbd. Affiliate modules turn the box into a residential proxy exit node (Linkfog, Jaguar, AppSalt/Honeygain, BWM/IPWeb, GaGaNode, NetNut/Popanet, Traffmonetizer, EarnFM), an ad-fraud engine (Fission, HiddenView) or load further backdoors (Spirit, Moyu, Bird). Most infected devices are set-top boxes, but telehealth devices, karaoke machines and digital signage were also seen. Google used legal action to take down Videostrong's domains and servers and the C2 of over a dozen module families — expected to sever at least 10 million more infected devices — banned Videostrong from building certified Android devices and changed firmware integrity checks. Japan's National Police Agency, Lumen, HUMAN Security, Plume, Synthient and TrendAI took part.",
    "key_findings": [
      "The malicious functionality was built in by the manufacturer itself across many models and brands over several years — not an oversight or a rogue insider.",
      "Videostrong evaded Google's certification tests by loading malicious code only after the device's first boot.",
      "Monetisation is layered: a single device could run up to three residential proxy SDKs at once.",
      "Residential proxy services almost always enrol devices without user consent and seek consent only when forced by platform policy.",
      "Backdoor operators, ad-fraud rings and proxy providers form an interconnected supply chain that recovers quickly from one-off disruptions."
    ],
    "stats": [
      {
        "value": "1.3 million+",
        "label": "set-top boxes in the XCPE botnet"
      },
      {
        "value": "10 million+",
        "label": "additional devices severed by taking down affiliate module C2"
      },
      {
        "value": "a dozen+",
        "label": "malware families whose C2 domains were taken down"
      }
    ],
    "recommendations": [
      "Buy set-top boxes and other connected devices only from reputable manufacturers on the Android TV partner list and keep Google Play Protect enabled.",
      "Avoid apps that offer payment for 'unused bandwidth' or 'sharing your internet'.",
      "Retailers and distributors should require independent security audits from ODMs and delist manufacturers implicated in supply chain abuse.",
      "ISPs and platforms should share intelligence on backdoors and illicit proxy networks and monitor devices connecting to known C2 infrastructure."
    ],
    "why_it_matters": "The case shows the threat can come from the manufacturer itself: cheap devices with a preinstalled backdoor become infrastructure for fraud and for routing others' traffic through home networks.",
    "source_note": "Summary based on the primary source — Google Threat Intelligence Group post of 2 Nov 2026. The assessment of Videostrong's role is Google's position; the country breakdown of infections is shown only as a map without figures."
  }
});
