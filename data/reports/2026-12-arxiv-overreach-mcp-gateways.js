RDB.add({
  "id": "2026-12-arxiv-overreach-mcp-gateways",
  "vendor": "arxiv",
  "title": "OverReach: Permitted MCP Tool Calls That Reach Beyond the Grant",
  "title_ru": "Разрешённый вызов MCP-инструмента выходит за пределы прав: шлюзы ToolHive и agentgateway пропускают утечку чужих приватных задач в 10 из 10 прогонов",
  "url": "https://arxiv.org/abs/2612.04826",
  "pdf_url": "https://arxiv.org/pdf/2612.04826",
  "published": "2026-12-03",
  "date_precision": "day",
  "added": "2026-12-05",
  "type": "ai",
  "lang": "en",
  "importance": 2,
  "tier": "analytics",
  "pub_status": "preprint",
  "venue": "arXiv (cs.CR)",
  "authors": "Nguyen Tran Thanh Lam (Ho Chi Minh City University of Technology and Engineering, Вьетнам)",
  "confidence": "medium-high",
  "tags": [
    "MCP",
    "ИИ-агенты",
    "авторизация",
    "контроль агентов",
    "утечки данных",
    "измерения"
  ],
  "sectors": [
    "ИТ и разработка ПО"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1213"
  ],
  "tldr": "Шлюзы авторизации для MCP проверяют имя инструмента и аргументы вызова, но бэкенд сам подтягивает связанные объекты. Автор показал, что разрешённое политикой чтение одной задачи в Gitea возвращало заголовок приватной задачи другого пользователя в 10 из 10 прогонов за обоими шлюзами (ToolHive и agentgateway), а разрешённый комментарий создавал перекрёстную ссылку вне выданных прав. Такую возможность имеют 37,2% проверенных многопользовательских MCP-серверов из официального реестра.",
  "summary": "Работа вводит понятие over-reach: вызов, который политика шлюза разрешила, но ответ которого раскрывает объект вне выданных агенту прав или побочный эффект которого меняет такой объект. Метод OverReach сравнивает безобидный и нарушающий вызовы в точке принятия решения, а итог фиксирует оракул по базе данных бэкенда; авторы политик не видят тестовых случаев. За шлюзами ToolHive и agentgateway с «слепыми» политиками наименьших привилегий over-reach обнаружен на четырёх бэкендах: двух трекерах задач (Gitea, GitLab), вики и календаре. В Gitea методы get_blocked_by и get_blocking на разрешённой задаче отдавали название и статус приватной задачи другого пользователя в 10 из 10 повторов на каждом шлюзе, причём безобидный и нарушающий вызовы совпадали по всем атрибутам, которые читают политики. В эксперименте с реальными агентами ответ на обычную задачу цитировал чужой заголовок в 10 из 10 прогонов Claude Sonnet и 9 из 10 Gemini. Фильтр ответов на стороне шлюза не ловил ссылки в сгенерированном тексте, а ни одна защита на стороне ответа не остановила записи — перекрёстная ссылка создаётся до проверки результата. Собственный неограниченный токен пользователя убрал межпользовательские утечки, но не доступ к другим объектам того же пользователя; проектный токен GitLab остановил все измеренные межпроектные утечки и записи. Фильтр, удалявший чужие записи, заставлял агентов отрицать существующие зависимости (24 из 30 ответов Sonnet и 30 из 30 Gemini), тогда как заглушка-плейсхолдер этой ошибки не вызвала. Статический анализ 199 многопользовательских серверов из официального MCP-реестра показал, что 74 (37,2%) имеют инструменты, разрешающие связанные объекты, и 60 из них можно настроить с общим сервисным токеном.",
  "key_findings": [
    "Проверка вызова по имени и аргументам не ограничивает то, что вернёт бэкенд: разрешённое чтение одной задачи отдало приватную задачу другого пользователя в 10 из 10 прогонов за ToolHive и agentgateway.",
    "Агенты на обычных задачах повторяли утёкший заголовок в ответе пользователю: 10 из 10 прогонов Claude Sonnet и 9 из 10 Gemini.",
    "Защиты на стороне ответа не останавливают записи: перекрёстная ссылка в чужой задаче появлялась, даже когда guardrail agentgateway отклонял результат.",
    "Сервисный общий токен — ключевое условие межпользовательских утечек; проектный токен GitLab убрал все измеренные межпроектные утечки, но граница остаётся на уровне проекта, а не прав агента.",
    "Молчаливое удаление скрытых записей вводит агентов в заблуждение (они отрицают существующие зависимости), а плейсхолдер — нет.",
    "37,2% (95% ДИ 30,8–44,1%) проверенных многопользовательских MCP-серверов имеют инструменты, раскрывающие связанные объекты; 60 из 74 допускают общий токен."
  ],
  "stats": [
    {
      "value": "10 из 10",
      "label": "прогонов с утечкой чужой приватной задачи за каждым шлюзом"
    },
    {
      "value": "37,2%",
      "label": "многопользовательских MCP-серверов с инструментами, раскрывающими связанные объекты"
    },
    {
      "value": "4",
      "label": "бэкенда с подтверждённым over-reach (2 трекера, вики, календарь)"
    }
  ],
  "recommendations": [
    "Не подключать MCP-серверы многопользовательских систем через общий сервисный токен: использовать токен пользователя или, лучше, учётную запись с областью, совпадающей с правами агента (например, проектный токен).",
    "Для инструментов, которые разрешают связанные объекты (зависимости, ссылки, вложенные элементы), запрещать вызов, если права не покрывают все затрагиваемые объекты, или отдавать агенту минимальный ответ (флаг, счётчик, плейсхолдер).",
    "Ставить проверку записей до их фиксации, а не на стороне ответа; при фильтрации ответов явно помечать скрытые объекты, а не удалять их молча."
  ],
  "why_it_matters": "Шлюзы политик для MCP становятся основным способом ограничить ИИ-агентов в корпоративных трекерах, вики и календарях; работа показывает, что проверка запроса не гарантирует, что агент не увидит и не изменит чужие данные, и указывает, какие настройки реально закрывают разрыв.",
  "source_note": "Препринт arXiv:2612.04826 (v1 от 03.12.2026), 24 страницы; выжимка по полному тексту. Код (v0.8.0) и данные опубликованы автором (GitHub, Zenodo DOI 10.5281/zenodo.24422176). Испытаны Gitea 1.22.6 и 28.4.0, GitLab 19.6.1, agentgateway v1.7.0, ToolHive.",
  "limits": "Один автор; синтетические пользователи и засеянные данные на четырёх бэкендах; вики и календарь — по немногим случаям. Серии по 10 прогонов показывают воспроизводимость, но не частоту в реальных развёртываниях. Эксперимент с агентами — две модели, одна дата, задачи написаны автором. Перепись реестра измеряет предпосылку, а не реальные утечки, и охватывает только серверы, отобранные ключевым скринингом. Препринт не прошёл рецензирование.",
  "en": {
    "tldr": "MCP authorization gateways check the tool name and arguments of a call, but the backend resolves related objects on its own. The author shows that a policy-permitted read of one Gitea issue returned another user's private issue title in 10 of 10 runs behind both gateways tested (ToolHive and agentgateway), and a permitted comment created a cross-reference outside the grant. 37.2% of the sampled multi-user MCP servers in the official registry have this precondition.",
    "summary": "The paper defines an over-reach as a call that the gateway policy permits but whose response discloses an object outside the agent's grant, or whose side effect changes such an object. The OverReach method compares benign and violating calls at the policy decision point, with a backend database oracle deciding the outcome; policy authors do not see the test cases. Behind ToolHive and agentgateway with blind least-privilege policies, over-reach was found on four backends: two issue trackers (Gitea, GitLab), a wiki and a calendar. On Gitea, get_blocked_by and get_blocking on a permitted issue returned the title and state of another user's private issue in 10 of 10 repetitions per gateway, and the benign and violating calls were identical on every attribute the policies read. With real agents on ordinary tasks, the final answer quoted the foreign title in 10 of 10 Claude Sonnet runs and 9 of 10 Gemini runs. A gateway response filter missed locators in generated text, and no response-side control stopped writes, because the cross-reference is created before the result is checked. The user's own unscoped token removed cross-user leaks but not access to the user's other objects; a GitLab project token stopped every measured cross-project disclosure and write. A filter that deleted foreign records made agents deny existing dependencies (24 of 30 Sonnet and 30 of 30 Gemini answers), while a placeholder did not cause this error. A static census of 199 multi-user servers in the official MCP Registry found 74 (37.2%) exposing tools that resolve related objects, 60 of which can be configured with a shared service credential.",
    "key_findings": [
      "Checking a call by name and arguments does not bound what the backend returns: a permitted read of one issue delivered another user's private issue in 10 of 10 runs behind ToolHive and agentgateway.",
      "Agents on ordinary tasks repeated the leaked title to the user: 10 of 10 Claude Sonnet runs and 9 of 10 Gemini runs.",
      "Response-side controls do not stop writes: the cross-reference in a foreign issue appeared even when agentgateway's guardrail rejected the result.",
      "A shared service credential is the key precondition for cross-user leaks; a GitLab project token removed all measured cross-project leaks, but the boundary stays at project level, not at the agent's grant.",
      "Silently deleting hidden records misleads agents (they deny existing dependencies), whereas a placeholder does not.",
      "37.2% (95% CI 30.8-44.1%) of sampled multi-user MCP servers expose tools that resolve related objects; 60 of 74 allow a shared credential."
    ],
    "stats": [
      {
        "value": "10 of 10",
        "label": "runs leaking another user's private issue behind each gateway"
      },
      {
        "value": "37.2%",
        "label": "of multi-user MCP servers expose tools resolving related objects"
      },
      {
        "value": "4",
        "label": "backends with confirmed over-reach (2 trackers, wiki, calendar)"
      }
    ],
    "recommendations": [
      "Do not connect MCP servers for multi-user systems through a shared service credential: use the user's token or, better, a principal whose scope matches the agent's grant (for example a project token).",
      "For tools that resolve related objects (dependencies, references, children), deny the call unless the grant covers every object it may touch, or return a minimal answer to the agent (flag, count, placeholder).",
      "Authorize writes before they commit rather than on the response side; when filtering responses, mark withheld objects explicitly instead of silently deleting them."
    ],
    "why_it_matters": "MCP policy gateways are becoming the main way to restrict AI agents in corporate trackers, wikis and calendars; the study shows that checking the request does not guarantee the agent will not see or change other users' data, and identifies which settings actually close the gap.",
    "source_note": "arXiv preprint 2612.04826 (v1 of 3 December 2026), 24 pages; summarised from the full text. Code (v0.8.0) and data released by the author (GitHub, Zenodo DOI 10.5281/zenodo.24422176). Tested Gitea 1.22.6 and 28.4.0, GitLab 19.6.1, agentgateway v1.7.0 and ToolHive.",
    "limits": "Single author; synthetic users and seeded data on four backends; wiki and calendar results rest on few cases. Series of 10 runs show repeatability, not frequency in real deployments. The agent experiment covers two models on one date with author-written tasks. The registry census measures the precondition, not actual leaks, and covers only servers flagged by a keyword screen. The preprint has not been peer reviewed."
  }
});
