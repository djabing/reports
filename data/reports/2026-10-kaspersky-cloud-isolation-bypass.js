RDB.add({
  "id": "2026-10-kaspersky-cloud-isolation-bypass",
  "vendor": "kaspersky-securelist",
  "title": "An insecure neighbor: how a vulnerability chain led to an isolation bypass in cloud infrastructure",
  "title_ru": "Небезопасный сосед: как цепочка уязвимостей привела к обходу изоляции в облачной инфраструктуре",
  "url": "https://securelist.com/cloud-infrastructure-isolation-bypass/121609/",
  "pdf_url": "",
  "published": "2026-10-27",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "облака",
    "пентест",
    "Kubernetes",
    "изоляция арендаторов",
    "SQL-инъекции"
  ],
  "sectors": [
    "Облачные сервисы",
    "ИТ"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "Пентестер Kaspersky Security Services в рамках bug bounty крупного облачного провайдера, начав с прав обычного арендатора управляемого Kubernetes, через цепочку уязвимостей и логических ошибок добрался до сервисов других клиентов и управляющей инфраструктуры SaltStack — то есть полностью обошёл изоляцию арендаторов. Все проблемы исправлены.",
  "summary": "Кейс занял второе место в номинации System Hacking на Russian Pentest Award 2026 и был представлен на SAS 2026 (доклад «Smash the Tenant Boundary»). Модель угроз — внешний атакующий с правами обычного арендатора. Исследователь выбрался с рабочего узла управляемого кластера Kubernetes, проанализировал сервисы управляющего слоя и через Konnectivity получил доступ к хосту, затем повысил привилегии. Оказавшись в overlay-сети провайдера, он скомпрометировал управляемые экземпляры Kafka, получил учётные данные через redis-exporter, захватил кластеры PostgreSQL (Patroni) и через уязвимость Redis RCE смог полностью скомпрометировать сервисы других арендаторов. В инфраструктуре SaltStack актуальной версии нашлась SQL-инъекция в собственном скрипте провайдера; доступ к таблице salt-masters и боевой базе позволил бы за один шаг захватить все ресурсы, включая VDS и S3 (по договорённости атака дальше не развивалась). Дополнительно показана эксплуатация CVE-2026-25243 в Managed Valkey. Облако построено на собственных компонентах, что создало нетривиальную поверхность атаки.",
  "key_findings": [
    "Угрозы облака возникают не только из-за ошибок клиентов: критические уязвимости нашлись во внутренней инфраструктуре самого провайдера.",
    "Цепочка от прав обычного арендатора Kubernetes привела к обходу изоляции и компрометации управляемых сервисов других клиентов (Kafka, Redis, PostgreSQL).",
    "SQL-инъекция в собственном скрипте для актуальной версии SaltStack потенциально давала контроль над всеми ресурсами облака.",
    "В Managed Valkey использовалась уязвимая к CVE-2026-25243 версия (переполнение кучи через команду RESTORE).",
    "Все найденные проблемы исправлены в рамках ответственного раскрытия; провайдер анонимизирован."
  ],
  "stats": [
    {
      "value": "4",
      "label": "этапа атаки: Kubernetes, overlay-сеть, SaltStack, управляемые БД"
    },
    {
      "value": "2-е место",
      "label": "Russian Pentest Award 2026, System Hacking"
    },
    {
      "value": "100%",
      "label": "найденных проблем исправлено провайдером"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2026-25243"
  ],
  "ttps": [
    {
      "id": "T1611",
      "name": "Escape to Host"
    },
    {
      "id": "T1068",
      "name": "Exploitation for Privilege Escalation"
    },
    {
      "id": "T1552",
      "name": "Unsecured Credentials"
    },
    {
      "id": "T1190",
      "name": "Exploit Public-Facing Application"
    },
    {
      "id": "T1210",
      "name": "Exploitation of Remote Services"
    }
  ],
  "recommendations": [
    "Провайдерам — изолировать управляемые сервисы так, чтобы между ними не было сетевой видимости.",
    "Применять строгие политики AppArmor для изоляции процессов сервисов и мониторить потенциально уязвимые сервисы.",
    "Регулярно проводить пентесты собственной облачной инфраструктуры и поддерживать программы bug bounty."
  ],
  "why_it_matters": "Кейс показывает, что изоляция арендаторов в облаке может рухнуть из-за ошибок самого провайдера — это важно для оценки рисков при переносе критичных систем в облака, в том числе российские.",
  "source_note": "Выжимка по первоисточнику — статье Kaspersky Security Services на Securelist от 27.10.2026. Провайдер анонимизирован; исследование проводилось в рамках официальной программы bug bounty.",
  "en": {
    "tldr": "A Kaspersky Security Services pentester, working within a major cloud provider's bug bounty and starting with ordinary tenant rights in managed Kubernetes, chained vulnerabilities and logic flaws to reach other customers' services and the SaltStack management infrastructure — a complete tenant isolation bypass. All issues have been fixed.",
    "summary": "The case won second place in the System Hacking category at Russian Pentest Award 2026 and was presented at SAS 2026 ('Smash the Tenant Boundary'). The threat model was an external attacker with regular tenant privileges. The researcher escaped a managed Kubernetes worker node, analysed control-plane services and reached the host via Konnectivity, then escalated privileges. Inside the provider's overlay network he compromised managed Kafka instances, obtained credentials through redis-exporter, took over PostgreSQL (Patroni) clusters and, using a Redis RCE, could fully compromise other tenants' services. In an up-to-date SaltStack setup, an SQL injection in the provider's own script was found; access to the salt-masters table and the production database would have allowed taking over all resources, including VDS and S3, in one step (by agreement the attack went no further). Exploitation of CVE-2026-25243 in Managed Valkey is also shown. The cloud was built on in-house components, creating a non-trivial attack surface.",
    "key_findings": [
      "Cloud threats do not stem only from customer mistakes: critical vulnerabilities were found in the provider's own internal infrastructure.",
      "A chain starting from ordinary Kubernetes tenant rights led to isolation bypass and compromise of other customers' managed services (Kafka, Redis, PostgreSQL).",
      "An SQL injection in a custom script for an up-to-date SaltStack potentially gave control of all cloud resources.",
      "Managed Valkey ran a version vulnerable to CVE-2026-25243 (heap overflow via the RESTORE command).",
      "All issues were fixed under responsible disclosure; the provider is anonymised."
    ],
    "stats": [
      {
        "value": "4",
        "label": "attack stages: Kubernetes, overlay network, SaltStack, managed databases"
      },
      {
        "value": "2nd place",
        "label": "Russian Pentest Award 2026, System Hacking"
      },
      {
        "value": "100%",
        "label": "of found issues fixed by the provider"
      }
    ],
    "recommendations": [
      "Providers should isolate managed services so there is no network visibility between them.",
      "Apply strict AppArmor policies to isolate service processes and monitor potentially vulnerable services.",
      "Regularly pentest your own cloud infrastructure and maintain bug bounty programmes."
    ],
    "why_it_matters": "The case shows that cloud tenant isolation can collapse because of the provider's own flaws — important when assessing the risk of moving critical systems to the cloud, including Russian providers.",
    "source_note": "Summary based on the primary source — Kaspersky Security Services' Securelist article of 27 Oct 2026. The provider is anonymised; the research was carried out within an official bug bounty programme."
  }
});
