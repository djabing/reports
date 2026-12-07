RDB.add({
  "id": "2026-12-rapid7-zimbra-calendar-xss",
  "vendor": "rapid7",
  "title": "Untrusted Email to Browser Authority: Calendar Forgery and Stored XSS in Zimbra (Part 2)",
  "title_ru": "Rapid7: подделка календаря и хранимый XSS в Zimbra — девять уязвимостей, пять без исправлений",
  "url": "https://www.rapid7.com/blog/post/ve-calendar-forgery-and-stored-xss-in-zimbra-part-2/",
  "pdf_url": "",
  "published": "2026-12-02",
  "date_precision": "day",
  "added": "2026-12-07",
  "type": "vulnerabilities",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "веб-почта",
    "XSS",
    "раскрытие уязвимостей",
    "закрепление"
  ],
  "sectors": [
    "Все отрасли",
    "Госсектор"
  ],
  "regions": [
    "Глобально"
  ],
  "actors": [],
  "malware": [],
  "cves": [
    "CVE-2026-93627",
    "CVE-2026-93628",
    "CVE-2026-93629",
    "CVE-2026-93647",
    "CVE-2026-93648",
    "CVE-2026-93641",
    "CVE-2026-93642",
    "CVE-2026-50054",
    "CVE-2026-137843"
  ],
  "ttps": [
    "T1566.001",
    "T1203",
    "T1098",
    "T1114.002",
    "T1114.003",
    "T1656"
  ],
  "tldr": "Вторая часть исследования Rapid7 по Zimbra Collaboration Suite описывает девять уязвимостей: подделку встреч и ответов в календаре, четыре хранимых XSS (CVSS 9.3) и обход делегирования loginAs, который сохраняет доступ к ящику после смены пароля. Пять уязвимостей на момент публикации не имели исправления.",
  "summary": "Всего Rapid7 сообщила о более чем 80 уязвимостях Zimbra и публикует их серией из четырёх частей. Вторая часть показывает, что письмо из недоверенного источника может управлять календарём и браузером жертвы. Поддельные CANCEL/REQUEST изменяют или удаляют встречи без действий пользователя (Zimbra не проверяет, что отправитель — организатор), поддельный REPLY переписывает ответы участников, а при включённом по умолчанию автодобавлении появляются «фантомные встречи» от имени внутренних организаторов. Хранимые XSS в Classic и Modern UI срабатывают при открытии COUNTER-сообщения или принятии общего доступа. Через XSS атакующий выдаёт своей учётной записи право loginAs и читает почту жертвы своими учётными данными даже после сброса пароля; грант не виден в интерфейсе делегатов. В сочетании с SMTP-отправкой из скомпрометированного ящика или уязвимостью подмены из первой части письма проходят DMARC. ZCS 10.1.21 закрывает три XSS, а 10.1.22 (2 декабря) не исправляет проблемы календаря, Scheduler и устаревшего GrantPermission.",
  "key_findings": [
    "Три уязвимости подделки календаря (CVSS 5.3) позволяют отменять и менять встречи, подделывать ответы и создавать фантомные встречи — исправлений нет.",
    "Четыре хранимых XSS с CVSS 9.3 в Classic и Modern UI; три исправлены в ZCS 10.1.21, XSS в Organizer Scheduler — нет.",
    "Право loginAs, выданное через XSS, даёт постоянный доступ к ящику и переживает сброс пароля; обход исправления CVE-2026-50054 через устаревший GrantPermission не закрыт.",
    "Совмещение с отправкой из внутреннего ящика позволяет письмам от имени руководителей или HR проходить DMARC.",
    "Rapid7 нашла в Zimbra более 80 уязвимостей; следующие части (9 и 16 декабря) посвящены выполнению кода на сервере и повышению привилегий."
  ],
  "stats": [
    {
      "value": "80+",
      "label": "уязвимостей Zimbra передано Rapid7"
    },
    {
      "value": "9",
      "label": "уязвимостей во второй части"
    },
    {
      "value": "5",
      "label": "без публичного исправления"
    },
    {
      "value": "9.3",
      "label": "CVSS у четырёх хранимых XSS"
    }
  ],
  "recommendations": [
    "Обновиться минимум до ZCS 10.1.21 и учитывать, что 10.1.22 не закрывает проблемы календаря и делегирования.",
    "Проверить LDAP на гранты loginAs (zmprov -l sa '(zimbraACE=*loginAs)') и правила пересылки Sieve, отозвать неутверждённые — обновление их не удаляет.",
    "Искать HTML-метасимволы в адресах From у COUNTER-сообщений и в полях организатора REQUEST, сверять общие ресурсы с авторитетными записями.",
    "Сохранять письма и MIME-части при расследовании подозрительных изменений календаря и следить за выходом исправлений."
  ],
  "why_it_matters": "Zimbra широко используется госорганами и бизнесом, в том числе в России и СНГ; скрытые гранты делегирования превращают разовую XSS в долговременный доступ к почте, который не снимается сменой пароля.",
  "source_note": "Блог Rapid7 (автор Jonah Burgess), 02.12.2026; вторая из четырёх частей исследования. Сведения о статусе исправлений — по данным Rapid7 на дату публикации.",
  "en": {
    "tldr": "Part two of Rapid7's Zimbra Collaboration Suite research details nine flaws: calendar meeting and reply forgery, four stored XSS bugs (CVSS 9.3) and a loginAs delegation bypass that keeps mailbox access after a password reset. Five had no fix at publication.",
    "summary": "Rapid7 reported more than 80 Zimbra vulnerabilities in total and is publishing them in a four-part series. Part two shows that an untrusted email can control a victim's calendar and browser. Forged CANCEL/REQUEST messages change or delete meetings with no user action (Zimbra does not verify that the sender is the organizer), forged REPLY messages overwrite attendee responses, and with default auto-add 'phantom meetings' appear under internal organizers. Stored XSS in the Classic and Modern UIs fires when a COUNTER message is opened or a share is accepted. Via XSS the attacker grants their own account loginAs rights and reads the victim's mail with their own credentials, even after a password reset; the grant is hidden from the Delegates view. Combined with SMTP submission from a compromised mailbox or the Part 1 impersonation flaw, messages pass DMARC. ZCS 10.1.21 fixes three XSS bugs, while 10.1.22 (2 December) does not fix the calendar, Scheduler or legacy GrantPermission issues.",
    "key_findings": [
      "Three calendar forgery flaws (CVSS 5.3) allow cancelling and altering meetings, forging replies and injecting phantom meetings, with no fix available.",
      "Four stored XSS bugs rated CVSS 9.3 in the Classic and Modern UIs; three are fixed in ZCS 10.1.21, the Organizer Scheduler XSS is not.",
      "A loginAs grant obtained via XSS gives persistent mailbox access that survives password resets; the legacy GrantPermission bypass of the CVE-2026-50054 fix remains open.",
      "Combined with sending from an internal mailbox, messages impersonating executives or HR can pass DMARC.",
      "Rapid7 found more than 80 Zimbra flaws; the next parts (9 and 16 December) cover server-side code execution and privilege escalation."
    ],
    "stats": [
      {
        "value": "80+",
        "label": "Zimbra vulnerabilities reported by Rapid7"
      },
      {
        "value": "9",
        "label": "vulnerabilities in part two"
      },
      {
        "value": "5",
        "label": "without a public fix"
      },
      {
        "value": "9.3",
        "label": "CVSS of four stored XSS bugs"
      }
    ],
    "recommendations": [
      "Upgrade to at least ZCS 10.1.21 and note that 10.1.22 does not fix the calendar and delegation issues.",
      "Query LDAP for loginAs grants (zmprov -l sa '(zimbraACE=*loginAs)') and review Sieve forwarding rules, revoking unapproved entries, since upgrading does not remove them.",
      "Hunt for HTML metacharacters in From addresses of COUNTER messages and REQUEST organizer fields, and reconcile shares against authoritative records.",
      "Preserve messages and MIME parts when investigating suspicious calendar changes and track vendor fixes."
    ],
    "why_it_matters": "Zimbra is widely used by governments and businesses, including in Russia and the CIS; hidden delegation grants turn a one-off XSS into long-term mail access that a password change does not remove.",
    "source_note": "Rapid7 blog (author Jonah Burgess), 2 December 2026; part two of a four-part series. Fix status reflects Rapid7's information at publication."
  }
});
