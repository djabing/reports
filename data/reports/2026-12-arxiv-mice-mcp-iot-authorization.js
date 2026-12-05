RDB.add({
  "id": "2026-12-arxiv-mice-mcp-iot-authorization",
  "vendor": "arxiv",
  "title": "Uncovering Device-Effect Authorization Inconsistencies in MCP-Based IoT Systems",
  "title_ru": "MCP-серверы для IoT: у 22,9% из 1524 репозиториев найдены признаки того, что разрешённый вызов инструмента даёт агенту больше власти над устройством, чем выдано",
  "url": "https://arxiv.org/abs/2612.05686",
  "pdf_url": "https://arxiv.org/pdf/2612.05686",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.SE, cs.CR)",
  "authors": "Boyang Ma, Yue Zhang (Shandong University), Jinku Li (Xidian University; Xi'an Aegiston Technology), Ming Li, Jiasi Weng (Guangzhou University)",
  "confidence": "medium",
  "tags": [
    "MCP",
    "ИИ-агенты",
    "IoT",
    "авторизация",
    "MQTT",
    "умный дом"
  ],
  "sectors": [
    "ИТ и разработка ПО",
    "Промышленность"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1078",
    "T1565"
  ],
  "tldr": "Авторы показали, что разрешение на вызов MCP-инструмента не равно разрешению на его физический эффект: агент может затронуть другое устройство, выполнить иную операцию или сохранить доступ после окончания задачи. Их фреймворк MICE нашёл все 48 заложенных дефектов без ложных срабатываний, а в 1524 реальных репозиториях MCP-серверов для IoT отметил 349 потенциально уязвимых (22,9%).",
  "summary": "MCP-серверы связывают LLM-агентов с Home Assistant, MQTT, BLE, Zigbee, Modbus и OPC UA. Работа вводит понятие несогласованности авторизации эффекта на устройстве трёх типов: по области устройств (вызов затрагивает не то устройство или ресурс), по семантике операции (общий диспетчер позволяет выполнить другую операцию) и по времени жизни (эффект сохраняется после отзыва прав или окончания задачи). MICE восстанавливает путь от инструмента до устройства статически, строит сценарии с изменением состояния политик (отзыв, истечение, смена группы) и независимо проверяет фактический эффект на устройстве. На контрольном наборе из 98 образцов в восьми семействах проблем MICE нашёл все 48 дефектов без ложных срабатываний; один статический анализ дал точность 48,5% и полноту 66,7%, а без сценариев жизненного цикла полнота падала до 62,5%. Из 1616 репозиториев GitHub обработано 1524; 349 (22,9%) отмечены как потенциально уязвимые: 262 — по области устройств, 182 — по времени жизни, 11 — по семантике операции. Чаще всего это шлюзы (32,5% проекта категории) и освещение (29,5%); 85,4% отмеченных репозиториев имеют менее 10 звёзд, но среди популярных (100–999 звёзд) доля выше — 29,3%. Разборы реальных серверов: ble-mcp-server проверяет список разрешённых характеристик BLE при записи характеристик, но не дескрипторов; mcp-hass даёт агенту общий диспетчер сервисов Home Assistant; в mcp-mqtt подписка продолжает собирать данные после окончания окна сбора, а retained-команда доставляется устройству, подключившемуся позже.",
  "key_findings": [
    "Проверка права на вызов инструмента не гарантирует ограничения эффекта на устройстве: возможны воздействие на другое устройство, иную операцию или сохранение доступа после отзыва прав.",
    "349 из 1524 обработанных MCP-репозиториев для IoT (22,9%) имеют признаки несогласованности авторизации; чаще всего — по области устройств (262) и по времени жизни (182).",
    "Только статический анализ ненадёжен (точность 48,5%, полнота 66,7%); нужна проверка фактического эффекта и сценарии отзыва и истечения прав.",
    "В mcp-mqtt данные остаются доступны после окончания запрошенного окна сбора, а сохранённые (retained) команды доходят до устройств, подключившихся позже.",
    "Риск не ограничен малоизвестными проектами: у репозиториев со 100–999 звёздами доля отмеченных — 29,3% против 15,3% у проектов с 10–99 звёздами."
  ],
  "stats": [
    {
      "value": "349 из 1524",
      "label": "MCP-репозиториев для IoT с признаками несогласованной авторизации"
    },
    {
      "value": "48 из 48",
      "label": "заложенных дефектов найдено без ложных срабатываний"
    },
    {
      "value": "75%",
      "label": "отмеченных репозиториев — проблемы области устройств"
    }
  ],
  "recommendations": [
    "Перед подключением ИИ-агентов к устройствам через MCP проверять, что разрешения задаются на уровне конкретных устройств, операций и сроков, а не только инструментов; избегать общих диспетчеров сервисов.",
    "Для MQTT и событийных интерфейсов (BLE-уведомления, OPC UA) явно снимать подписки и запрещать retained-команды от агентов, чтобы эффект заканчивался вместе с задачей.",
    "Тестировать MCP-серверы для IoT динамически — с отзывом и истечением прав и с проверкой фактического состояния устройства, а не только по коду."
  ],
  "why_it_matters": "Агенты всё чаще управляют физическими устройствами — от умного дома до промышленных шлюзов; ошибки авторизации здесь ведут не к утечке текста, а к несанкционированным физическим действиям и долговременному доступу к телеметрии.",
  "source_note": "Препринт arXiv:2612.05686 (v1 от 03.12.2026); выжимка по полному тексту. Репозитории собраны на 29.10.2026; эксперименты — на контролируемых бэкендах, без воздействия на реальные устройства.",
  "limits": "Контрольный набор (98 образцов) построен самими авторами, поэтому 100% точность и полнота относятся к заранее известным типам дефектов. Оценка 349 репозиториев — статическая, по признакам отсутствия политик авторизации, без подтверждения эксплуатируемости в каждом случае; динамически разобраны лишь отдельные примеры. Не указано, сообщались ли проблемы разработчикам. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "The authors show that permission to call an MCP tool is not permission for its physical effect: an agent may affect a different device, perform a different operation or keep access after the task ends. Their MICE framework found all 48 constructed defects with no false positives and flagged 349 of 1,524 real-world MCP IoT server repositories (22.9%) as potentially vulnerable.",
    "summary": "MCP servers connect LLM agents to Home Assistant, MQTT, BLE, Zigbee, Modbus and OPC UA. The paper defines device-effect authorization inconsistency of three kinds: device scope (the call affects a different device or resource), operation semantics (a generic dispatcher allows a different operation) and authorization lifetime (the effect persists after revocation or task end). MICE statically recovers the tool-to-device path, builds stateful scenarios with policy changes (revocation, expiry, group changes) and independently validates the actual device effect. On a controlled benchmark of 98 specimens across eight issue families, MICE found all 48 defects without false positives; static analysis alone reached 48.5% precision and 66.7% recall, and without lifecycle scenarios recall fell to 62.5%. Of 1,616 GitHub repositories, 1,524 were processed and 349 (22.9%) flagged: 262 for device scope, 182 for lifetime and 11 for operation semantics. Gateways (32.5% of the category) and lighting (29.5%) are most affected; 85.4% of flagged repositories have fewer than 10 stars, but popular ones (100-999 stars) show a higher rate of 29.3%. Real-world cases: ble-mcp-server enforces its BLE characteristic allowlist on characteristic writes but not descriptor writes; mcp-hass exposes a generic Home Assistant service dispatcher; in mcp-mqtt the subscription keeps collecting data after the collection window ends, and a retained command reaches a device that connects later.",
    "key_findings": [
      "Authorizing a tool call does not bound its device effect: an agent may act on another device, perform another operation or retain access after revocation.",
      "349 of 1,524 processed MCP IoT repositories (22.9%) show signs of authorization inconsistency, mostly device scope (262) and lifetime (182).",
      "Static analysis alone is unreliable (48.5% precision, 66.7% recall); validating actual effects and exercising revocation and expiry scenarios is needed.",
      "In mcp-mqtt, data remains accessible beyond the requested collection window, and retained commands reach devices that connect later.",
      "The risk is not limited to obscure projects: repositories with 100-999 stars have a 29.3% flagged rate versus 15.3% for those with 10-99 stars."
    ],
    "stats": [
      {
        "value": "349 of 1,524",
        "label": "MCP IoT repositories with signs of inconsistent authorization"
      },
      {
        "value": "48 of 48",
        "label": "constructed defects found with no false positives"
      },
      {
        "value": "75%",
        "label": "of flagged repositories have device-scope issues"
      }
    ],
    "recommendations": [
      "Before connecting AI agents to devices via MCP, ensure permissions are scoped to specific devices, operations and time windows, not just tools; avoid generic service dispatchers.",
      "For MQTT and event-driven interfaces (BLE notifications, OPC UA), explicitly tear down subscriptions and forbid retained commands from agents so effects end with the task.",
      "Test MCP IoT servers dynamically, including revocation and expiry and checking actual device state, not just the code."
    ],
    "why_it_matters": "Agents increasingly control physical devices, from smart homes to industrial gateways; authorization errors here lead not to text leaks but to unauthorized physical actions and long-lived access to telemetry.",
    "source_note": "arXiv preprint 2612.05686 (v1 of 3 December 2026); summarised from the full text. Repositories collected as of 29 October 2026; experiments ran against controlled backends without touching real devices.",
    "limits": "The 98-specimen benchmark was built by the authors, so 100% precision and recall apply to known defect types. The 349-repository estimate is static, based on missing authorization-policy indicators, without confirming exploitability in each case; only selected cases were analysed dynamically. The paper does not state whether issues were reported to developers. The preprint has not been peer reviewed."
  }
});
