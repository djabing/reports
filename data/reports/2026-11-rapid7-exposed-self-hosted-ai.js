RDB.add({
  "id": "2026-11-rapid7-exposed-self-hosted-ai",
  "vendor": "rapid7",
  "title": "Open by Default, Already Occupied: Threat Actors are Renting your Compute",
  "title_ru": "Rapid7: открытые self-hosted ИИ-серверы уже «заняты» — у 55% доступных Ollama-серверов есть следы чужой активности",
  "url": "https://www.rapid7.com/blog/post/tr-self-hosted-ai-renting-compute-exposed-servers/",
  "pdf_url": "",
  "published": "2026-11-18",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "безопасность ИИ",
    "Ollama",
    "LLMjacking",
    "открытые сервисы",
    "теневой ИИ"
  ],
  "sectors": [
    "Все отрасли",
    "Облачные провайдеры"
  ],
  "regions": [
    "Глобально",
    "Германия",
    "Китай",
    "США"
  ],
  "tldr": "Rapid7 просканировала 20 354 IPv4-адреса и нашла 7627 хостов, где API ИИ-сред (почти всегда Ollama) отвечает без аутентификации. На 55% открытых Ollama-серверов есть модели или метки, оставленные посторонними, у 79% подключены облачные модели, которые можно использовать за счёт владельца.",
  "summary": "Снимок сделан 10 ноября 2026 года по семи портам одним неаутентифицированным запросом на сервис, без инференса и записи. После отсева вероятных ханипотов осталось 7714 находок на 7627 хостах; HTTPS — лишь в 0,3% случаев. Около 65% хостов — в облачных и хостинговых сетях, шесть провайдеров (OVHcloud, Hetzner, Contabo, Oracle Cloud, Tencent Cloud, DigitalOcean) дают 42%; по странам лидируют Германия (1306), Китай (1130), США (1097), Франция (549). Наблюдаемые паттерны: загрузка моделей с «сырых» IP:порт (24%) и через бесплатные туннели и одноразовые реестры (22%) — похоже на проверки SSRF; 712 имён моделей содержат IP самого хоста (маркировка инвентаря); на 55 хостах закодированы пути к /etc/shadow, ключам SSH и метаданным облака (техника Probllama, CVE-2024-37032). 28% серверов запускают «расцензуренные» модели. Метки датированы с 10 июня по 3 ноября 2026 года.",
  "key_findings": [
    "7627 хостов с ИИ- или notebook-API без аутентификации из 20 354 просканированных адресов; почти все — Ollama.",
    "На 55% (4209 из 7675) открытых Ollama-серверов есть следы посторонних — модели и метки, оставленные не владельцем.",
    "79% открытых Ollama-хостов имеют облачные (:cloud) модели, через которые посторонние могут тратить платный аккаунт владельца.",
    "На 55 хостах найдены закодированные пути к /etc/shadow, ключам SSH и метаданным облака — попытки эксплуатации по технике Probllama.",
    "Только 0,3% находок обслуживались по HTTPS; 28% серверов запускали «расцензуренные» модели."
  ],
  "stats": [
    {
      "value": "7627",
      "label": "хостов с ИИ-API без аутентификации"
    },
    {
      "value": "55%",
      "label": "открытых Ollama-серверов со следами чужой активности"
    },
    {
      "value": "79%",
      "label": "открытых Ollama-хостов с облачными моделями"
    },
    {
      "value": "0,3%",
      "label": "находок по HTTPS"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2024-37032"
  ],
  "ttps": [
    "T1190",
    "T1496",
    "T1078.004",
    "T1552.005",
    "T1595.002"
  ],
  "recommendations": [
    "Инвентаризировать все ИИ-серверы, включая оплаченные личными картами, проверить списки моделей на чужие артефакты, при обнаружении считать хост скомпрометированным и сменить секреты.",
    "Привязать ИИ-среды к localhost или частным сетям и ставить перед удалённым доступом прокси с аутентификацией.",
    "Ограничить исходящий трафик разрешёнными реестрами моделей и журналировать изменяющие состояние вызовы API (pull, create, copy, push, delete).",
    "Назначить каждому серверу моделей владельца, классификацию данных и срок жизни, включить ИИ-среды в управление экспозицией."
  ],
  "why_it_matters": "Самостоятельно развёрнутые ИИ-среды массово появляются вне контроля ИТ, и злоумышленники уже используют их как бесплатные вычисления, плацдарм для SSRF и путь к облачным ключам.",
  "source_note": "Выжимка по оригинальной публикации Rapid7 (автор Christiaan Beek, 18.11.2026). Ограничения: единичный снимок заранее отобранного списка адресов, а не перепись всего интернета; чужая активность определяется по именам моделей.",
  "en": {
    "tldr": "Rapid7 scanned 20,354 IPv4 addresses and found 7,627 hosts where AI runtime APIs (almost always Ollama) answer without authentication. 55% of exposed Ollama servers carry models or markers left by outsiders, and 79% have cloud models attached that others can use at the owner's expense.",
    "summary": "The snapshot was taken on 10 November 2026 across seven ports with one unauthenticated request per service and no inference or write requests. After filtering likely honeypots, 7,714 findings on 7,627 hosts remained; only 0.3% were served over HTTPS. About 65% of hosts sit in cloud and hosting networks, with six providers (OVHcloud, Hetzner, Contabo, Oracle Cloud, Tencent Cloud, DigitalOcean) accounting for 42%; by country Germany (1,306), China (1,130), the US (1,097) and France (549) lead. Observed patterns: model pulls from raw IP:port addresses (24%) and through free tunnels and throwaway registries (22%), resembling SSRF checks; 712 model names embed the host's own IP (inventory marking); on 55 hosts encoded paths point to /etc/shadow, SSH keys and cloud metadata (the Probllama technique, CVE-2024-37032). 28% of servers run 'uncensored' models. Markers date from 10 June to 3 November 2026.",
    "key_findings": [
      "7,627 hosts with unauthenticated AI or notebook APIs out of 20,354 scanned addresses; almost all are Ollama.",
      "55% (4,209 of 7,675) of exposed Ollama servers show outsider traces: models and markers left by someone other than the owner.",
      "79% of exposed Ollama hosts list cloud (:cloud) models through which outsiders could spend the owner's paid account.",
      "On 55 hosts, encoded paths to /etc/shadow, SSH keys and cloud metadata were found, consistent with Probllama-style exploitation attempts.",
      "Only 0.3% of findings were served over HTTPS; 28% of servers ran 'uncensored' models."
    ],
    "stats": [
      {
        "value": "7,627",
        "label": "hosts with unauthenticated AI APIs"
      },
      {
        "value": "55%",
        "label": "of exposed Ollama servers with outsider activity"
      },
      {
        "value": "79%",
        "label": "of exposed Ollama hosts with cloud models"
      },
      {
        "value": "0.3%",
        "label": "of findings served over HTTPS"
      }
    ],
    "recommendations": [
      "Inventory all AI servers, including those paid for on personal cards, check model lists for foreign artefacts, treat affected hosts as compromised and rotate secrets.",
      "Bind AI runtimes to localhost or private networks and put an authenticating proxy in front of any remote access.",
      "Restrict outbound traffic to approved model registries and log state-changing API calls (pull, create, copy, push, delete).",
      "Assign each model server an owner, data classification and expiry date, and bring AI runtimes into exposure management."
    ],
    "why_it_matters": "Self-hosted AI runtimes are proliferating outside IT control, and attackers already use them as free compute, an SSRF foothold and a path to cloud keys.",
    "source_note": "Summary based on the original Rapid7 publication (by Christiaan Beek, 18 November 2026). Limitations: a single snapshot of a pre-selected address list rather than an internet-wide census; outsider activity is inferred from model names."
  }
});
