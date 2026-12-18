RDB.add({
  "id": "2026-11-forescout-bankweaver-temenos-fabric",
  "vendor": "forescout",
  "title": "BankWeaver Campaign Abuses Digital Banking Middleware to Deploy Web Shells",
  "title_ru": "Forescout: кампания BankWeaver взламывает банковское ПО Temenos Quantum Fabric через анонимный доступ и внедряет веб-шеллы",
  "url": "https://www.forescout.com/blog/bankweaver-campaign-abuses-digital-banking-middleware-to-deploy-web-shells/",
  "pdf_url": "",
  "published": "2026-11-19",
  "date_precision": "day",
  "added": "2026-12-18",
  "type": "other",
  "lang": "en",
  "importance": 2,
  "tier": "case",
  "tags": [
    "ДБО",
    "мисконфигурации",
    "веб-шеллы",
    "резидентные прокси",
    "банковское ПО",
    "Java"
  ],
  "sectors": [
    "Финансы"
  ],
  "regions": [
    "Глобально",
    "Азия",
    "Ближний Восток",
    "Европа"
  ],
  "actors": [],
  "malware": [
    "FabricShell",
    "FabricShadow"
  ],
  "cves": [],
  "ttps": [
    "T1190",
    "T1078",
    "T1505.003",
    "T1059.004",
    "T1105",
    "T1082",
    "T1213.006",
    "T1041",
    "T1571",
    "T1090"
  ],
  "tldr": "Forescout Vedere Labs описала кампанию BankWeaver против промежуточного ПО цифрового банкинга Temenos Quantum Fabric: анонимный токен платформы обменивался на административный без учётных данных, после чего атакующие загружали вредоносные Java-сервисы. Подтверждена компрометация одного финансового учреждения; ещё шесть банков в разных регионах имели ту же уязвимую конфигурацию.",
  "summary": "Корень проблемы — служба аутентификации, настроенная на анонимный, а не приватный доступ и доступная из интернета. Получив права администратора, атакующие через механизм расширений публиковали сервисы: веб-шелл FabricShell (выполнение команд через /bin/sh и SQL-запросов через JDBC, с жёстко прописанными учётными данными PostgreSQL другой жертвы) и FabricShadow (сбор сведений о хосте и выгрузка на C2, с адресом веб-шелла на RHPAM ещё одной жертвы). Взломанные серверы жертв использовались как промежуточные точки для атак на другие организации. Трафик шёл через более чем 30 ротируемых IP, в основном взломанные домашние NAS и маршрутизаторы в Великобритании, связанные с ботнетом; связь ботнета с кампанией ещё изучается. Temenos признала проблему конфигурационной и выпустила обновления и рекомендации. Атрибуции нет.",
  "key_findings": [
    "Уязвимость — в конфигурации: анонимно доступная служба аутентификации позволяла обменять анонимный токен на административный.",
    "Атакующие использовали штатный механизм расширений платформы для публикации веб-шелла и разведывательного модуля.",
    "Взломанные серверы одних жертв служили плацдармом и хостингом для атак на другие организации.",
    "Шесть банков в Азии, на Ближнем Востоке, в Европе и Америке имели ту же экспозицию; их компрометация не подтверждена.",
    "Инфраструктура строилась на взломанных домашних устройствах в Великобритании, связанных с ботнетом."
  ],
  "stats": [
    {
      "value": "1",
      "label": "подтверждённая компрометация финансового учреждения"
    },
    {
      "value": "6",
      "label": "банков с такой же уязвимой конфигурацией"
    },
    {
      "value": ">30",
      "label": "ротируемых IP-адресов в кампании"
    },
    {
      "value": ">150",
      "label": "стран, где работают клиенты Temenos"
    }
  ],
  "recommendations": [
    "Перевести службу аутентификации Fabric в приватный режим и убрать из интернета административные и аутентификационные интерфейсы Spotlight и Fabric.",
    "Отклонять анонимные токены вне предусмотренного потока и проверять авторизацию на уровне сервисов.",
    "Оповещать о публикации сервисов, импорте ZIP/JAR и запуске оболочек процессами Java/Tomcat; ввести запрет исходящего трафика по умолчанию.",
    "При инциденте отозвать сессии и токены, сменить все учётные данные и пересобрать узлы из эталонных образов."
  ],
  "why_it_matters": "Банковское промежуточное ПО, обслуживающее сотни банков, становится целью: одна ошибка конфигурации даёт полный административный доступ к цифровым каналам банка.",
  "source_note": "Блог Forescout Vedere Labs (Sai Molige), 19.11.2026. Компрометация шести банков не подтверждена; часть ссылок на техники ATT&CK в отчёте указана неточно, здесь использованы корректные ID.",
  "en": {
    "tldr": "Forescout Vedere Labs describes the BankWeaver campaign against Temenos Quantum Fabric digital banking middleware: an anonymous platform token could be exchanged for an admin token without credentials, after which attackers uploaded malicious Java services. One financial institution's compromise is confirmed; six more banks in various regions had the same vulnerable configuration.",
    "summary": "The root cause is an authentication service set to anonymous rather than private access and reachable from the internet. With admin rights, the attackers used the extension mechanism to publish services: the FabricShell web shell (command execution via /bin/sh and SQL queries over JDBC, with hardcoded PostgreSQL credentials for another victim) and FabricShadow (host reconnaissance and exfiltration to a C2, containing a web shell URL on yet another victim's RHPAM instance). Compromised victim servers were used as staging points for attacks on other organisations. Traffic came through more than 30 rotating IPs, mostly compromised home NAS units and routers in the UK linked to a botnet; the botnet's relationship to the campaign is still under investigation. Temenos treated the issue as a configuration problem and issued updates and guidance. There is no attribution.",
    "key_findings": [
      "The weakness is configuration: an anonymously accessible authentication service allowed an anonymous token to be exchanged for an admin token.",
      "Attackers used the platform's own extension mechanism to publish a web shell and a reconnaissance module.",
      "Compromised servers of some victims served as staging and hosting for attacks on others.",
      "Six banks in Asia, the Middle East, Europe and the Americas had the same exposure; their compromise is unconfirmed.",
      "The infrastructure relied on compromised UK home devices linked to a botnet."
    ],
    "stats": [
      {
        "value": "1",
        "label": "confirmed compromise of a financial institution"
      },
      {
        "value": "6",
        "label": "banks with the same vulnerable configuration"
      },
      {
        "value": ">30",
        "label": "rotating IP addresses in the campaign"
      },
      {
        "value": ">150",
        "label": "countries where Temenos has clients"
      }
    ],
    "recommendations": [
      "Set the Fabric authentication service to private and remove Spotlight and Fabric admin and authentication interfaces from the internet.",
      "Reject anonymous tokens outside their intended flow and test authorisation at the service layer.",
      "Alert on service publication, ZIP/JAR imports and Java/Tomcat spawning shells; apply default-deny egress.",
      "After an incident, revoke sessions and tokens, rotate all credentials and rebuild nodes from known-good images."
    ],
    "why_it_matters": "Banking middleware serving hundreds of banks is becoming a target: a single configuration error gives full administrative access to a bank's digital channels.",
    "source_note": "Forescout Vedere Labs blog (Sai Molige), 19 Nov 2026. The six banks' compromise is unconfirmed; some ATT&CK links in the report are imprecise, so corrected IDs are used here."
  }
});
