RDB.add({
  "id": "2026-12-solar-aura-industrial-credential-leaks",
  "vendor": "solar",
  "title": "«Солар»: почти каждая вторая утечка в промышленности содержит логины и пароли",
  "title_ru": "Solar AURA: почти половина утёкших корпоративных логинов промышленных компаний — с паролями в открытом виде",
  "url": "https://rt-solar.ru/events/news/7364/",
  "pdf_url": null,
  "published": "2026-12-07",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "industry",
  "lang": "ru",
  "importance": 2,
  "tier": "analytics",
  "tags": [
    "утечки данных",
    "компрометация учётных данных",
    "стилеры",
    "даркнет"
  ],
  "sectors": [
    "Промышленность",
    "Энергетика"
  ],
  "regions": [
    "Россия"
  ],
  "actors": [],
  "malware": [],
  "cves": [],
  "ttps": [
    "T1078",
    "T1589.001",
    "T1555"
  ],
  "tldr": "Центр мониторинга внешних цифровых угроз Solar AURA изучил утечки, связанные с 10 крупными промышленными и энергетическими компаниями России, и нашёл 4514 записей с корпоративными логинами и паролями; для 48% логинов пароль указан в открытом виде. Компрометация учётных записей остаётся одним из главных способов проникновения в промышленность.",
  "summary": "Аналитики искали данные в открытых и теневых источниках, включая даркнет. Из 4514 записей с парами «логин — пароль» 42 также содержали адрес корпоративного доменного ресурса. «Солар» подчёркивает, что наличие учётных данных в утечке не означает, что ими уже воспользовались, а часть паролей может быть устаревшей. Для контекста компания приводит данные 4RAYS: в первом полугодии 2025 года скомпрометированные учётные записи использовались для первоначального проникновения в 40% расследованных случаев в разных отраслях, включая промышленность; в первом квартале 2026 года стилеры составили 35% угроз, зафиксированных сенсорами 4RAYS в промышленности. Эксперты отмечают, что последствия зависят от привилегий учётной записи — при доступе к производственным системам возможна остановка процессов, — и советуют сначала проверять актуальность пароля, а затем ограничивать доступ. В крупных холдингах доступами управляют разные ИТ-команды площадок, и ручная передача сведений о скомпрометированных учётках замедляет реакцию.",
  "key_findings": [
    "В утечках, связанных с 10 крупными промышленными и энергетическими компаниями, найдено 4514 записей с корпоративными логинами и паролями.",
    "Для 48% корпоративных логинов пароль хранился в утечке в открытом виде.",
    "42 записи содержали ещё и адрес корпоративного доменного ресурса — готовую точку входа для атакующего.",
    "По данным 4RAYS, скомпрометированные учётные записи были вектором проникновения в 40% расследований (I полугодие 2025 года), а стилеры — 35% угроз в промышленности в I квартале 2026 года.",
    "Массовая блокировка всех найденных учёток без проверки может нарушить работу: «Солар» рекомендует сначала подтверждать актуальность пароля."
  ],
  "stats": [
    {
      "value": "4514",
      "label": "записей с корпоративными логинами и паролями"
    },
    {
      "value": "48%",
      "label": "логинов — с паролем в открытом виде"
    },
    {
      "value": "40%",
      "label": "расследований 4RAYS: вход через скомпрометированные учётки"
    },
    {
      "value": "35%",
      "label": "угроз в промышленности — стилеры (I кв. 2026)"
    }
  ],
  "recommendations": [
    "Регулярно мониторить утечки учётных данных сотрудников в открытых и теневых источниках.",
    "Проверять актуальность найденных паролей и блокировать или сбрасывать доступ при подтверждённой угрозе, начиная с привилегированных учёток.",
    "Автоматизировать передачу сведений о скомпрометированных учётках командам, управляющим доступом на всех площадках холдинга."
  ],
  "why_it_matters": "Мониторинг утёкших учётных данных полезно связывать с проверкой их актуальности и контролируемым отзывом доступа. Для промышленных холдингов важны передача сигналов между командами площадок и сохранение непрерывности процессов при реагировании.",
  "source_note": "Пресс-релиз ГК «Солар» по данным Solar AURA, 07.12.2026. Период, за который собраны утечки, не указан; данные 4RAYS приведены компанией для контекста. Выборка — десять крупных российских промышленных и энергетических компаний, а не вся промышленность. 48% относится к изученным корпоративным логинам, не к доле всех утечек или предприятий. 4514 записей не равны числу уникальных пользователей; актуальность паролей и успешная эксплуатация не подтверждены. Показатели 40% и 35% относятся к отдельным, более ранним массивам 4RAYS. Отдельный полный PDF не найден.",
  "en": {
    "title": "Solar: almost every second leak in industry contains logins and passwords",
    "tldr": "Solar AURA, the external digital threat monitoring centre, examined leaks tied to 10 large Russian industrial and energy companies and found 4,514 records with corporate logins and passwords; for 48% of the logins the password was in plaintext. Compromised accounts remain one of the main ways into industrial organisations.",
    "summary": "Analysts searched open and underground sources, including the darknet. Of the 4,514 login-password records, 42 also contained the address of a corporate domain resource. Solar stresses that a credential appearing in a leak does not mean it has been used, and some passwords may be outdated. For context the company cites 4RAYS data: in H1 2025 compromised accounts were used for initial access in 40% of investigated cases across industries including manufacturing, and in Q1 2026 stealers made up 35% of threats recorded by 4RAYS sensors in industry. Experts note that the impact depends on account privileges (access to production systems could halt operations) and advise first checking whether a password is still valid, then restricting access. In large holdings different IT teams manage access at different sites, and manual handoffs slow the response.",
    "key_findings": [
      "Leaks tied to 10 large industrial and energy companies contained 4,514 records with corporate logins and passwords.",
      "For 48% of corporate logins the leaked password was in plaintext.",
      "42 records also included a corporate domain resource address, a ready entry point for attackers.",
      "According to 4RAYS, compromised accounts were the intrusion vector in 40% of investigations (H1 2025) and stealers made up 35% of threats in industry in Q1 2026.",
      "Blocking every leaked account without checks can disrupt operations; Solar recommends confirming the password is current first."
    ],
    "stats": [
      {
        "value": "4,514",
        "label": "records with corporate logins and passwords"
      },
      {
        "value": "48%",
        "label": "of logins with plaintext passwords"
      },
      {
        "value": "40%",
        "label": "of 4RAYS investigations began with compromised accounts"
      },
      {
        "value": "35%",
        "label": "of threats in industry were stealers (Q1 2026)"
      }
    ],
    "recommendations": [
      "Continuously monitor open and underground sources for leaked employee credentials.",
      "Verify whether leaked passwords are still valid and block or reset access where the threat is confirmed, starting with privileged accounts.",
      "Automate handoff of compromised-account data to the teams managing access at every site of the holding."
    ],
    "why_it_matters": "Leaked-credential monitoring should connect to validity checks and controlled access revocation. Industrial groups need clear handoffs between site teams and continuity safeguards during response.",
    "source_note": "Solar Group press release based on Solar AURA data, 7 December 2026. The period covered by the leaks is not stated; 4RAYS figures are cited by the company for context. The sample covers ten large Russian industrial and energy companies, not the entire sector. The 48% figure refers to studied corporate logins, not all leaks or companies. The 4,514 records are not a count of unique users; password validity and successful exploitation are not confirmed. The 40% and 35% figures describe separate earlier 4RAYS datasets. No separate full PDF was found."
  }
});
