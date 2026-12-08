RDB.add({
  "id": "2026-12-crowdstrike-llm-apereo-cas",
  "vendor": "crowdstrike",
  "title": "LLM-Assisted Campaign Against Apereo CAS Demonstrates Iterative AI Capabilities",
  "title_ru": "CrowdStrike: три вторжения в Apereo CAS за пять дней — агентная атака под управлением оператора с LLM",
  "url": "https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/",
  "pdf_url": null,
  "published": "2026-12-07",
  "date_precision": "day",
  "added": "2026-12-08",
  "type": "ai",
  "lang": "en",
  "importance": 3,
  "tier": "case",
  "tags": [
    "агентные атаки",
    "SSO",
    "кража учётных данных",
    "MFA",
    "наступательный ИИ"
  ],
  "sectors": [
    "Транспорт и логистика",
    "Страхование"
  ],
  "regions": [
    "США",
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2026-52910"
  ],
  "ttps": [
    "T1190",
    "T1068",
    "T1611",
    "T1098.004",
    "T1572",
    "T1558.003",
    "T1552.001",
    "T1620",
    "T1070"
  ],
  "tldr": "CrowdStrike Counter Adversary Operations описала три вторжения неизвестного актора в серверы единого входа Apereo CAS с 4 по 9 октября 2026 года: каждое следующее было быстрее и сложнее. Поведение указывает на «агентную атаку под управлением человека» — ИИ-агент генерировал команды под конкретную среду, а оператор менял цели на границах этапов.",
  "summary": "Вероятный вектор — неаутентифицированная инъекция Spring Expression Language (SpEL) в механизме выбора темы CAS, близкая к уязвимости, раскрытой 8 сентября 2026 года (CVE ещё не присвоен, CrowdStrike попросила Apereo его запросить). Первая жертва — логистическая компания в США (4 октября): за ~3 часа выгружен LDAP, перезаписаны пароли четырёх учётных записей, сгенерированы SSO-билеты для шести приложений; попытка эскалации и выхода из контейнера через CVE-2026-52910, вероятно, не удалась. Вторая — международная страховая компания (5 октября): украдено около 9000 TOTP-сидов из базы MFA Oracle, keytab Kerberos, ключи подписи SAML и OAuth/JWT; основная цель достигнута за 10 минут, затем почти 80 команд очистки. Третья — страховая компания в США (9 октября): 74-минутная сессия без C2 и закрепления, обратная разработка проприетарного класса шифрования и рефлективная загрузка его через JShell для расшифровки учётных данных, Kerberoasting шести сервисных учётных записей, извлечение пароля LAPS и закрытого ключа wildcard-сертификата. Команды шли субсекундными пакетами с паузами 5–21 минута на проверку человеком; отказов модели не замечено. С умеренной уверенностью CrowdStrike считает, что использовалась кастомная или дообученная модель без ограничений. Языковые артефакты указывают на турецкоязычного оператора.",
  "key_findings": [
    "Три вторжения за пять дней (4–9 октября 2026 года), каждое быстрее и технически сложнее предыдущего — вероятно, навыки агента накапливались между атаками.",
    "Во втором инциденте примерно за 10 минут похищено около 9000 TOTP-сидов; также украдены ключи подписи SAML и OAuth/JWT, создающие возможность обхода MFA в зависимых системах.",
    "В третьем инциденте агент за минуты разобрал проприетарный класс шифрования жертвы и загрузил его в память через JShell, не записывая файлов на диск.",
    "Для каждого вторжения использовался в основном разный инструментарий: агент генерировал плейбуки под среду, что затрудняет атрибуцию.",
    "По оценке CrowdStrike, порог навыков для таких атак «фактически рухнул»: повторить их может оператор с базовыми наступательными знаниями."
  ],
  "stats": [
    {
      "value": "3",
      "label": "вторжения в Apereo CAS за 5 дней"
    },
    {
      "value": "~9000",
      "label": "TOTP-сидов украдено во втором инциденте"
    },
    {
      "value": "74 мин",
      "label": "длительность третьей сессии без C2 и закрепления"
    },
    {
      "value": "6",
      "label": "сервисных учётных записей подверглись Kerberoasting"
    }
  ],
  "recommendations": [
    "Обновить Apereo CAS до версии 7.3.8.3 или новее и проверить серверы на признаки компрометации за октябрь 2026 года.",
    "Ограничить исходящие соединения с серверов CAS списками разрешённых адресов и отслеживать нетипичные дочерние процессы Java-процесса CAS.",
    "Запускать CAS в минимальных контейнерах; отключить JShell и Python там, где они не нужны.",
    "При компрометации SSO перевыпустить TOTP-сиды, ключи подписи SAML/JWT, keytab и сертификаты, а не только сменить пароли."
  ],
  "why_it_matters": "Один из наиболее подробных разборов реальных вторжений с ИИ-агентом: системы единого входа и MFA становятся приоритетной целью, а скорость атаки сокращает окно реагирования до минут.",
  "source_note": "Блог CrowdStrike (Counter Adversary Operations), 07.12.2026. Атрибуция не установлена; оценка используемой модели — с умеренной уверенностью. Описаны наблюдавшиеся вторжения 4–9 октября, а 7 декабря — дата раскрытия исследования. Первоначальная эксплуатация напрямую не наблюдалась: SpEL-инъекция — вероятный вектор по последующей активности. Использование LLM и развитие возможностей между атаками — оценки исследователей; конкретная модель и оператор не установлены. Около 9000 TOTP-сидов — объекты аутентификации, не число людей. Три случая не определяют распространённость таких атак. Полный отдельный PDF не указан.",
  "en": {
    "tldr": "CrowdStrike Counter Adversary Operations describes three intrusions by an unknown actor into Apereo CAS single sign-on servers between 4 and 9 October 2026, each faster and more complex than the last. The behaviour points to a human-guided agentic attack: an AI agent generated environment-specific commands while an operator changed objectives at phase boundaries.",
    "summary": "The likely vector is an unauthenticated Spring Expression Language (SpEL) injection in CAS theme resolution, closely matching a flaw disclosed on 8 September 2026 (no CVE yet; CrowdStrike asked Apereo to request one). Victim one, a US logistics company (4 October): in about three hours LDAP was dumped, four account passwords were overwritten and SSO tickets were generated for six downstream apps; a privilege escalation and container escape via CVE-2026-52910 likely failed. Victim two, a multinational insurer (5 October): about 9,000 TOTP seeds were stolen from an Oracle MFA database along with Kerberos keytabs, SAML signing keys and OAuth/JWT material; the primary objective took ten minutes, followed by almost 80 cleanup commands. Victim three, a US insurer (9 October): a 74-minute session with no C2 or persistence, reverse-engineering of a proprietary encryption class and reflective loading via JShell to decrypt credentials, Kerberoasting of six service accounts, extraction of a LAPS password and a wildcard TLS private key. Commands came in sub-second bursts separated by 5-21 minute human-review pauses; no model refusals were seen. CrowdStrike assesses with moderate confidence that a custom or fine-tuned unrestricted model was used. Language artefacts suggest a Turkish-speaking operator.",
    "key_findings": [
      "Three intrusions in five days (4-9 October 2026), each faster and more technically complex, suggesting the agent's skills accumulated across attacks.",
      "In the second incident, around 9,000 TOTP seeds were stolen in about ten minutes; SAML and OAuth/JWT signing keys were also taken, creating potential to bypass MFA in dependent systems.",
      "In the third case the agent reverse-engineered the victim's proprietary encryption class within minutes and loaded it in memory via JShell without writing files to disk.",
      "Each intrusion used mostly different tooling as the agent generated environment-specific playbooks, which complicates attribution.",
      "CrowdStrike says the skill barrier for such attacks has effectively collapsed: an operator with a rudimentary offensive mindset could replicate them."
    ],
    "stats": [
      {
        "value": "3",
        "label": "Apereo CAS intrusions in 5 days"
      },
      {
        "value": "~9,000",
        "label": "TOTP seeds stolen in the second case"
      },
      {
        "value": "74 min",
        "label": "third session, with no C2 or persistence"
      },
      {
        "value": "6",
        "label": "service accounts Kerberoasted"
      }
    ],
    "recommendations": [
      "Update Apereo CAS to 7.3.8.3 or later and check servers for signs of compromise during October 2026.",
      "Restrict outbound traffic from CAS servers with egress allowlists and monitor unusual child processes of the CAS Java process.",
      "Run CAS in minimal containers and disable JShell and Python where they are not needed.",
      "After an SSO compromise, reissue TOTP seeds, SAML/JWT signing keys, keytabs and certificates rather than only resetting passwords."
    ],
    "why_it_matters": "One of the most detailed write-ups of real intrusions run by an AI agent: SSO and MFA systems become priority targets and attack speed shrinks the response window to minutes.",
    "source_note": "CrowdStrike blog (Counter Adversary Operations), 7 December 2026. No attribution; the assessment of the model used carries moderate confidence. The observed intrusions occurred on 4–9 October; 7 December is the research disclosure date. Initial exploitation was not directly observed: SpEL injection is a likely vector inferred from subsequent activity. LLM assistance and capability growth between attacks are researcher assessments; no specific model or operator is established. Around 9,000 TOTP seeds are authentication objects, not a people count. Three cases do not establish prevalence. No separate full PDF is listed."
  }
});
