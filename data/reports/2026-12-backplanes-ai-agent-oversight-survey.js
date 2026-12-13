RDB.add({
  "id": "2026-12-backplanes-ai-agent-oversight-survey",
  "vendor": "backplanes",
  "title": "Off the Record: AI agent oversight survey",
  "title_ru": "Backplanes: лишь 7% организаций с ИИ-агентами могут восстановить их действия, остановить агента и определить, кто что сделал",
  "url": "https://www.helpnetsecurity.com/2026/12/10/ai-agent-oversight-issues/",
  "pdf_url": "",
  "published": "2026-12-10",
  "date_precision": "day",
  "added": "2026-12-13",
  "type": "ai",
  "lang": "en",
  "importance": 1,
  "tier": "analytics",
  "tags": [
    "ИИ-агенты",
    "контроль агентов",
    "опрос CISO",
    "теневой ИИ"
  ],
  "sectors": [
    "Кросс-отраслевой"
  ],
  "regions": [
    "США",
    "Канада"
  ],
  "tldr": "Опрос Sapio Research для Backplanes (200 руководителей ИБ и ИТ в США и Канаде, октябрь 2026 г.): только 7% организаций, использующих ИИ-агентов, могут показать, что сделал агент, остановить его посреди задачи и определить, какой агент действовал; 35% не могут ничего из этого. У трети агент за год совершил непреднамеренное действие или обратился к лишним данным.",
  "summary": "Контроль сосредоточен «на входе»: около половины имеют политику допустимого использования, проверяют поставщиков ИИ или ведут списки разрешённых инструментов, но лишь треть журналирует действия агентов и примерно каждая пятая выдаёт каждому агенту отдельную учётную запись. 80% руководителей уверены, что знают обо всех ИИ-инструментах и агентах, но 62% из них не ведут записей действий агентов. Где ИБ участвует до выбора инструментов (четверть организаций), вероятность иметь все три возможности контроля в 4,7 раза выше, а непреднамеренных действий — в 3,6 раза ниже (подгруппа около 50 респондентов, связь корреляционная). 61% используют готовых агентов, которыми управляет вендор; 18% сталкивались с тем, что вендор добавил ИИ-функции без уведомления. Нехватку бюджета назвали барьером лишь 19%.",
  "key_findings": [
    "7% могут наблюдать, остановить и идентифицировать агентов; 35% не могут ничего из этого.",
    "У трети организаций агент за год совершил непреднамеренное действие или получил доступ к данным без необходимости — в пилотах так же часто, как в полном внедрении.",
    "80% уверены, что знают все ИИ-инструменты и агентов, но 62% из них не журналируют действия агентов.",
    "Участие ИБ до выбора инструментов связано с 4,7-кратно большей вероятностью полного контроля (подгруппа ~50 респондентов).",
    "61% используют готовых агентов вендоров; 18% видели, как вендор добавил ИИ-функции без уведомления."
  ],
  "stats": [
    {
      "value": "7%",
      "label": "организаций с полным контролем ИИ-агентов"
    },
    {
      "value": "1/3",
      "label": "столкнулись с непреднамеренными действиями агентов"
    },
    {
      "value": "62%",
      "label": "уверенных в инвентаризации не журналируют действия агентов"
    },
    {
      "value": "200",
      "label": "руководителей ИБ и ИТ в США и Канаде"
    }
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [],
  "recommendations": [
    "Подключать ИБ до выбора ИИ-инструментов и агентов, а не после внедрения.",
    "Журналировать действия агентов после развёртывания и обеспечить возможность остановить агента посреди задачи.",
    "Выдавать каждому агенту отдельную идентичность, чтобы разграничивать их действия; описывать ожидаемое поведение и проверять агентов на соответствие ему."
  ],
  "why_it_matters": "ИИ-агенты уже действуют в продакшене, но большинство организаций не смогут ни расследовать, ни прервать их ошибочные действия — это прямой операционный и регуляторный риск.",
  "source_note": "Выжимка по публикации Help Net Security от 10.12.2026 с комментариями CEO Backplanes Сета Бланка; оригинальный отчёт «Off the Record» найти не удалось. Опрос проводила Sapio Research по заказу Backplanes (вендор средств наблюдения за ИИ-агентами).",
  "en": {
    "tldr": "A Sapio Research survey for Backplanes (200 security and IT leaders in the US and Canada, October 2026): only 7% of organisations using AI agents can show what an agent did, stop it mid-task and tell which agent acted; 35% can do none of these. A third saw an agent take an unintended action or touch data it had no reason to access in the past year.",
    "summary": "Controls concentrate up front: about half have an acceptable use policy, vet AI vendors or keep approved tool lists, but only a third log agent activity and roughly one in five give each agent its own identity. 80% of leaders say they know every AI tool and agent, yet 62% of them keep no record of agent actions. Where security weighs in before tools are chosen (a quarter of organisations), the odds of having all three oversight capabilities are 4.7x higher and unintended actions 3.6x less likely (subgroup of about 50 respondents; correlation only). 61% run vendor-managed pre-built agents, and 18% have seen a vendor add AI features without notice. Only 19% cited lack of budget as a barrier.",
    "key_findings": [
      "7% can observe, stop and identify agents; 35% can do none of these.",
      "A third saw an agent take an unintended action or access unnecessary data in the past year, in pilots as often as in full rollouts.",
      "80% believe they know every AI tool and agent, but 62% of them do not log agent actions.",
      "Security involvement before tool selection is linked to 4.7x higher odds of full oversight (subgroup of ~50 respondents).",
      "61% run vendor-built agents; 18% have seen a vendor add AI features without notice."
    ],
    "stats": [
      {
        "value": "7%",
        "label": "of organisations with full AI agent oversight"
      },
      {
        "value": "1/3",
        "label": "experienced unintended agent actions"
      },
      {
        "value": "62%",
        "label": "of confident leaders do not log agent actions"
      },
      {
        "value": "200",
        "label": "security and IT leaders in the US and Canada"
      }
    ],
    "recommendations": [
      "Involve security before AI tools and agents are chosen, not after deployment.",
      "Log agent actions after deployment and make sure an agent can be stopped mid-task.",
      "Give each agent its own identity to separate their actions; document intended behaviour and check agents against it."
    ],
    "why_it_matters": "AI agents already act in production, yet most organisations could neither investigate nor interrupt their faulty actions, a direct operational and regulatory risk.",
    "source_note": "Summary based on Help Net Security coverage of 10 December 2026 with comments from Backplanes CEO Seth Blank; the original 'Off the Record' report could not be located. Sapio Research ran the survey for Backplanes, a vendor of AI agent observability tools."
  }
});
