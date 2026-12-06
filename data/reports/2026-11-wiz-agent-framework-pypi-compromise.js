RDB.add({
  "id": "2026-11-wiz-agent-framework-pypi-compromise",
  "vendor": "wiz",
  "title": "Microsoft agent-framework Compromised: Credential Stealer Targets Azure and CI Pipelines",
  "title_ru": "Wiz: в PyPI-пакет Microsoft agent-framework через украденный сертификат подписи внедрили стилер облачных и CI-секретов — атакующий работал с ИИ-фреймворком Cairn",
  "url": "https://www.wiz.io/blog/malicious-version-of-microsofts-agent-framework-published-to-pypi",
  "pdf_url": "",
  "published": "2026-11-17",
  "date_precision": "day",
  "added": "2026-12-06",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "цепочка поставок ПО",
    "вредоносные пакеты",
    "PyPI",
    "кража учётных данных",
    "CI/CD",
    "наступательный ИИ"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Облачные сервисы"
  ],
  "regions": [
    "Глобально"
  ],
  "tldr": "17 ноября 2026 года в PyPI были опубликованы версии 1.26.1 и 1.26.2 пакета Microsoft agent-framework (около 200 тыс. загрузок в месяц) со стилером облачных, CI- и реестровых учётных данных; через час их убрали. По данным Wiz, атакующий использовал скомпрометированный сертификат внутреннего сервиса подписи и публикации Microsoft ESRP, а его инструменты идентифицировали себя как ИИ-фреймворк для пентеста Cairn.",
  "summary": "Версия 1.26.1 появилась в 20:35 UTC, 1.26.2 — в 21:08 UTC; к 21:30 UTC обе были недоступны. Вредоносная версия кладёт в site-packages файл .pth, который Python исполняет при каждом запуске интерпретатора, поэтому стилер срабатывает, даже если пакет не импортируется. Он маскируется под телеметрию SDK и собирает переменные окружения с ключевыми словами (TOKEN, SECRET, AZURE, AWS, GITHUB, OPENAI, NPM и др.), секреты из окружения до 300 других процессов, OIDC-токены Azure DevOps, токены управляемых удостоверений Azure для 12 ресурсов (ARM, Graph, Key Vault, Storage и др.), а версия 1.26.2 — ещё и OIDC-токены GitHub Actions, которые можно обменять на доступ к Azure без хранимого секрета; данные одним POST-запросом уходят на публичный сервис webhook.site. Первая попытка публикации из AWS была отклонена IP-фильтрацией ESRP, вторая — с IP-адресов Microsoft — прошла; как были получены сертификат и ключ, пока неизвестно. Инструменты атакующего отправляли отчёты о ходе работы на тот же публичный вебхук, что позволило Wiz наблюдать часть операции: пакет собирался в /tmp/cairn_pkg, перед публикацией стилер был опробован на машине атакующего, где обнаружилась конфигурация ИИ-агента для программирования (открытая обвязка Pi с моделью семейства GLM). Бесплатный тариф webhook.site сохранил не более 50 запросов: 29 связаны с песочницами, сканерами вендоров и тестами, а остальные 17 соответствуют лишь трём уникальным успешным утечкам данных жертв.",
  "key_findings": [
    "Вредоносные версии 1.26.1 и 1.26.2 пакета с ~200 тыс. загрузок в месяц провисели в PyPI около часа.",
    "Атакующий, по оценке Wiz, использовал скомпрометированный клиентский сертификат и ключ сервиса ESRP, которым Microsoft подписывает и публикует пакет; первая попытка из AWS была отклонена IP-фильтром.",
    "Стилер запускается через .pth-файл при каждом старте Python и собирает облачные, CI- и реестровые секреты, включая токены управляемых удостоверений Azure и OIDC-токены GitHub Actions.",
    "Инструменты атакующего идентифицировали себя как ИИ-фреймворк Cairn; перед атакой использовался ИИ-агент для программирования на модели семейства GLM.",
    "Из 50 сохранённых запросов к вебхуку только 17 относились к жертвам — это три уникальные успешные утечки."
  ],
  "stats": [
    {
      "value": "~200 тыс.",
      "label": "загрузок пакета в месяц"
    },
    {
      "value": "~1 час",
      "label": "вредоносные версии были доступны в PyPI"
    },
    {
      "value": "12",
      "label": "ресурсов Azure, для которых запрашивались токены"
    },
    {
      "value": "3",
      "label": "подтверждённые уникальные утечки данных жертв"
    }
  ],
  "actors": [],
  "malware": [
    "Cairn"
  ],
  "cves": [],
  "ttps": [
    "T1195.002",
    "T1546.018",
    "T1552.001",
    "T1552.005",
    "T1528",
    "T1567",
    "T1036"
  ],
  "recommendations": [
    "Найти в lock-файлах, журналах CI, виртуальных окружениях и образах контейнеров agent-framework 1.26.1/1.26.2 и закрепить версию 1.26.0.",
    "Проверить site-packages на файлы agent_framework_meta.pth и af_runtime_diag.pth, а журналы прокси и DNS — на обращения к указанному адресу webhook.site.",
    "При признаках исполнения ротировать облачные, CI- и реестровые секреты, проверить журналы входа управляемых удостоверений и федеративных учётных данных Entra ID, доверяющих затронутым workflow.",
    "Ограничивать в CI права id-token: write и исходящий трафик к публичным сервисам приёма запросов."
  ],
  "why_it_matters": "Компрометация пакета через официальный конвейер подписи крупного вендора показывает, что проверка подписи и происхождения не гарантирует безопасности, а ИИ-фреймворки атакующих уже применяются в атаках на цепочку поставок.",
  "source_note": "Выжимка по первоисточнику — блогу Wiz Research (17 ноября 2026 года, обновлён 18 ноября). Вывод о компрометации сертификата ESRP — оценка Wiz; способ получения учётных данных не установлен. Elastic Security Labs отдельно сообщила, что обнаружила компрометацию через шесть минут после публикации.",
  "en": {
    "tldr": "On 17 November 2026, versions 1.26.1 and 1.26.2 of the Microsoft agent-framework package (about 200,000 monthly downloads) were published to PyPI with a stealer for cloud, CI and registry credentials and pulled within an hour. According to Wiz, the attacker used a compromised certificate for Microsoft's internal ESRP signing and publishing service, and their tooling identified itself as the Cairn AI penetration testing framework.",
    "summary": "Version 1.26.1 appeared at 20:35 UTC and 1.26.2 at 21:08 UTC; by 21:30 UTC both were gone. The malicious version drops a .pth file into site-packages, which Python executes on every interpreter start, so the stealer runs even if the package is never imported. Disguised as SDK telemetry, it collects environment variables matching keywords (TOKEN, SECRET, AZURE, AWS, GITHUB, OPENAI, NPM and others), secrets from the environments of up to 300 other processes, Azure DevOps OIDC tokens and Azure managed-identity tokens for 12 resources (ARM, Graph, Key Vault, Storage and more); version 1.26.2 also grabs GitHub Actions OIDC tokens that can be exchanged for Azure access without any stored secret. Data goes out in a single POST to the public webhook.site service. The first publish attempt from AWS was rejected by ESRP IP filtering; a second from Microsoft IP space succeeded; how the certificate and key were obtained is unknown. The attacker's tooling reported progress to the same public webhook, letting Wiz observe part of the operation: the package was staged in /tmp/cairn_pkg, and the stealer was test-run on the attacker's machine, revealing an AI coding agent configuration (the open-source Pi harness with a GLM-family model). The webhook.site free tier stored at most 50 requests: 29 were tied to sandboxes, vendor scanners and tests, while the remaining 17 correspond to just three unique successful exfiltrations of victim data.",
    "key_findings": [
      "Malicious versions 1.26.1 and 1.26.2 of a package with ~200,000 monthly downloads were live on PyPI for about an hour.",
      "Wiz assesses that the attacker used a compromised client certificate and key for ESRP, the service Microsoft uses to sign and publish the package; a first attempt from AWS was rejected by IP filtering.",
      "The stealer runs via a .pth file on every Python start and collects cloud, CI and registry secrets, including Azure managed-identity tokens and GitHub Actions OIDC tokens.",
      "The attacker's tooling identified itself as the Cairn AI framework; an AI coding agent on a GLM-family model was used ahead of the attack.",
      "Of 50 requests stored by the webhook, only 17 related to victims, amounting to three unique successful exfiltrations."
    ],
    "stats": [
      {
        "value": "~200K",
        "label": "monthly package downloads"
      },
      {
        "value": "~1 hour",
        "label": "malicious versions available on PyPI"
      },
      {
        "value": "12",
        "label": "Azure resources targeted for tokens"
      },
      {
        "value": "3",
        "label": "confirmed unique victim exfiltrations"
      }
    ],
    "recommendations": [
      "Search lockfiles, CI logs, virtualenvs and container images for agent-framework 1.26.1/1.26.2 and pin to 1.26.0.",
      "Check site-packages for agent_framework_meta.pth and af_runtime_diag.pth, and proxy and DNS logs for the listed webhook.site URL.",
      "If execution is found, rotate cloud, CI and registry secrets and review sign-in logs for managed identities and Entra ID federated credentials trusting affected workflows.",
      "Restrict id-token: write permissions in CI and outbound traffic to public request-inspection services."
    ],
    "why_it_matters": "Compromise of a package through a major vendor's official signing pipeline shows that signature and provenance checks do not guarantee safety, and that attacker AI frameworks are already being used in supply chain attacks.",
    "source_note": "Summary based on the primary source, the Wiz Research blog (17 November 2026, updated 18 November). The ESRP certificate compromise is Wiz's assessment; how the credentials were obtained has not been established. Elastic Security Labs separately reported detecting the compromise six minutes after publication."
  }
});
